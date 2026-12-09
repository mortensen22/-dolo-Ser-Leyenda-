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
