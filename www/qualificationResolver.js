window.resolveInternationalQualifications = function (
  leagueId,
  seasonResults,
  continentalChampions = {}
) {
  const leagueConfig = window.GAME_DATA.LEAGUES.find((l) => l.id === leagueId);
  if (!leagueConfig || !leagueConfig.slots) return [];

  const qualified = [];
  const assignedClubs = new Set();

  const isAlreadyQualified = (clubId) => assignedClubs.has(clubId);

  const registerQualification = (clubId, competition, stage, via) => {
    if (!clubId || isAlreadyQualified(clubId)) return false;
    assignedClubs.add(clubId);
    qualified.push({ clubId, competition, stage, via });
    return true;
  };

  // 1. Campeones continentales vigentes de esta liga
  const leagueClubIds = new Set(
    window.GAME_DATA.CLUBS.filter((c) => c.league === leagueId).map((c) => c.id)
  );
  for (const [compId, champId] of Object.entries(continentalChampions)) {
    if (champId && leagueClubIds.has(champId)) {
      registerQualification(champId, compId, "GROUP_OR_LEAGUE", "CONTINENTAL_TITLE_HOLDER");
    }
  }

  // 2. Separar cupos por título local vs tabla anual
  const titleSlots = leagueConfig.slots.filter((s) => s.source !== "ANNUAL_TABLE");
  const tableSlots = leagueConfig.slots.filter((s) => s.source === "ANNUAL_TABLE");

  // 3. Asignar cupos por títulos y correr plazas repetidas hacia la tabla anual
  for (const slot of titleSlots) {
    let candidateId = null;
    if (slot.source === "APERTURA_CHAMPION") candidateId = seasonResults.aperturaChampion;
    if (slot.source === "CLAUSURA_CHAMPION") candidateId = seasonResults.clausuraChampion;
    if (slot.source === "DOMESTIC_CUP_CHAMPION") candidateId = seasonResults.domesticCupChampion;
    if (slot.source === "LEAGUE_CUP_CHAMPION") candidateId = seasonResults.leagueCupChampion;

    const assigned = registerQualification(candidateId, slot.competition, slot.stage, slot.source);
    if (!assigned) {
      tableSlots.unshift({
        competition: slot.competition,
        stage: slot.stage,
        source: "ANNUAL_TABLE_CASCADE"
      });
    }
  }

  const priority = {
    COPA_LATINA: 1,
    COPA_CAMPEONES_EU: 1,
    COPA_DEL_SUR: 2,
    COPA_EUROPA: 2,
    COPA_UNION_EU: 3
  };

  tableSlots.sort((a, b) => (priority[a.competition] || 99) - (priority[b.competition] || 99));

  // 4. Rellenar cupos de tabla anual en cascada
  let pointer = 0;
  for (const slot of tableSlots) {
    while (pointer < seasonResults.annualTable.length) {
      const candidateId = seasonResults.annualTable[pointer++];
      if (!isAlreadyQualified(candidateId)) {
        registerQualification(candidateId, slot.competition, slot.stage, slot.source);
        break;
      }
    }
  }

  return qualified;
};
/**
 * 1. Chequea si el jugador es convocado a su Selección Nacional en una Fecha FIFA.
 * @param {Object} player - Objeto del jugador ({ nationalityId, ovr, form, injured })
 * @returns {{ calledUp: boolean, team: Object|null, role: string, reason: string }}
 */
window.checkNationalCallup = function (player) {
  const team = window.GAME_DATA.NATIONAL_TEAMS.find(
    (t) => t.id === player.nationalityId
  );

  if (!team) {
    return { calledUp: false, team: null, role: "NONE", reason: "Selección no encontrada" };
  }

  if (player.injured) {
    return { calledUp: false, team, role: "NONE", reason: "Descartado por lesión" };
  }

  // El buen momento de forma (0 a 100) puede darte hasta +2 puntos extra para entrar por la ventana
  const formBonus = player.form >= 80 ? 2 : player.form >= 65 ? 1 : 0;
  const effectiveOvr = (player.ovr || 60) + formBonus;

  if (effectiveOvr < team.callupReq) {
    return {
      calledUp: false,
      team,
      role: "NONE",
      reason: `Necesitás ${team.callupReq} de media para ser convocado (tenés ${player.ovr})`
    };
  }

  // Definir si va de titular indiscutido o al banco
  const role = effectiveOvr >= team.rating - 2 ? "STARTER" : "BENCH";

  return {
    calledUp: true,
    team,
    role,
    reason: role === "STARTER"
      ? `¡Convocado como TITULAR en ${team.name}!`
      : `¡Convocado al plantel de ${team.name}!`
  };
};

/**
 * 2. Resuelve los 48 clasificados a la Copa del Mundo según cupos reales por confederación
 *    + Repechaje Intercontinental (6 selecciones -> 2 cupos finales).
 * @param {Object} standingsByConfed - { CSAF: ['NT_ARG', ...], CEFA: [...], CNAC: [...], CAFC: [...], CASF: [...], COFC: [...] }
 * @returns {string[]} Array con los 48 IDs de selecciones clasificadas
 */
window.generateWorldCupParticipants = function (standingsByConfed = {}) {
  const wc = window.GAME_DATA.NATIONAL_TOURNAMENTS.find((t) => t.id === "WORLD_CUP");
  const qualified = [];
  const playoffPool = [];

  for (const [confed, slots] of Object.entries(wc.confedSlots)) {
    // Si no pasaste tabla simulada, ordena automáticamente por rating base
    const table = standingsByConfed[confed] ||
      window.GAME_DATA.NATIONAL_TEAMS
        .filter((t) => t.confed === confed)
        .sort((a, b) => b.rating - a.rating)
        .map((t) => t.id);

    // Cupos directos
    const directTeams = table.slice(0, slots.direct);
    qualified.push(...directTeams);

    // Cupos al repechaje intercontinental
    if (slots.playoff > 0) {
      const playoffTeams = table.slice(slots.direct, slots.direct + slots.playoff);
      playoffPool.push(...playoffTeams);
    }
  }

  // Simular Repechaje Intercontinental (los 2 mejores por rating/azar ganan las últimas 2 plazas)
  const playoffWinners = playoffPool
    .map((id) => {
      const team = window.GAME_DATA.NATIONAL_TEAMS.find((t) => t.id === id);
      const score = (team ? team.rating : 70) + (Math.random() * 12 - 6);
      return { id, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((item) => item.id);

  qualified.push(...playoffWinners);
  return qualified.slice(0, 48);
};

/**
 * 3. Devuelve qué torneo internacional de selecciones se disputa en el año actual.
 * @param {number} year - Año actual de la partida (ej: 2026, 2027, 2028)
 * @param {string} confed - Confederación de la selección del jugador ('CSAF', 'CEFA', etc.)
 * @returns {Object} Torneo oficial o Fecha de Eliminatorias
 */
window.getActiveNationalTournament = function (year, confed) {
  // Cada 4 años desde 2026: Copa del Mundo
  if ((year - 2026) % 4 === 0) {
    return window.GAME_DATA.NATIONAL_TOURNAMENTS.find((t) => t.id === "WORLD_CUP");
  }

  // Cada 4 años desde 2028: Copa Continental América / Copa de Naciones Europea
  if ((year - 2028) % 4 === 0) {
    if (confed === "CSAF" || confed === "CNAC") {
      return window.GAME_DATA.NATIONAL_TOURNAMENTS.find((t) => t.id === "COPA_CONTINENTAL_AM");
    }
    if (confed === "CEFA") {
      return window.GAME_DATA.NATIONAL_TOURNAMENTS.find((t) => t.id === "COPA_NACIONES_EU");
    }
  }

  // Torneos bienales (África / Norte y Caribe)
  if (year % 2 === 1) {
    if (confed === "CAFC") {
      return window.GAME_DATA.NATIONAL_TOURNAMENTS.find((t) => t.id === "COPA_NACIONES_AF");
    }
    if (confed === "CNAC") {
      return window.GAME_DATA.NATIONAL_TOURNAMENTS.find((t) => t.id === "COPA_NORTE_CARIBE");
    }
  }

  // Si no hay copa grande ese año, se juegan Eliminatorias
  return {
    id: "QUALIFIERS",
    name: `Eliminatorias (${confed})`,
    format: "LEAGUE_QUALIFIERS"
  };
};
