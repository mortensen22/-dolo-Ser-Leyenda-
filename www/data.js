window.GAME_DATA = {
  IDOL_RANKS: [
    { name: "Reserva", min: 0 },
    { name: "Titular", min: 15 },
    { name: "Importante", min: 35 },
    { name: "Clave", min: 55 },
    { name: "Ídolo", min: 78 },
    { name: "Leyenda", min: 95 }
  ],

  COMPETITIONS: [
    { id: "COPA_LATINA", name: "Copa Latina", confed: "CSAF", tier: 1, format: "CONMEBOL_47" },
    { id: "COPA_DEL_SUR", name: "Copa del Sur", confed: "CSAF", tier: 2, format: "CONMEBOL_56" },
    { id: "SUPERCOPA_LATINA", name: "Supercopa Latina", confed: "CSAF", tier: 3, format: "TWO_LEGGED_FINAL" },
    { id: "COPA_CAMPEONES_EU", name: "Copa de Campeones Europea", confed: "CEFA", tier: 1, format: "SWISS_LEAGUE_36" },
    { id: "COPA_EUROPA", name: "Copa Europa", confed: "CEFA", tier: 2, format: "SWISS_LEAGUE_36" },
    { id: "COPA_UNION_EU", name: "Copa Unión Europea", confed: "CEFA", tier: 3, format: "SWISS_LEAGUE_36" },
    { id: "SUPERCOPA_CEFA", name: "Supercopa CEFA", confed: "CEFA", tier: 4, format: "SINGLE_FINAL" }
  ],

  LEAGUES: [
    {
      id: "ARG_B",
      name: "Torneo Nacional B (ARG)",
      tier: 2,
      confed: "CSAF",
      format: { type: "ZONAL_2X18", teams: 36, promotions: 2 },
      slots: []
    },
    {
      id: "ARG_A",
      name: "Liga Profesional Argentina",
      tier: 1,
      confed: "CSAF",
      domesticCup: "Copa Federal Argentina",
      format: { type: "APERTURA_CLAUSURA_ZONAL", teams: 30, zones: 2, relegations: 2 },
      slots: [
        { competition: "COPA_LATINA", stage: "GROUP", source: "APERTURA_CHAMPION" },
        { competition: "COPA_LATINA", stage: "GROUP", source: "CLAUSURA_CHAMPION" },
        { competition: "COPA_LATINA", stage: "GROUP", source: "DOMESTIC_CUP_CHAMPION" },
        { competition: "COPA_LATINA", stage: "GROUP", source: "ANNUAL_TABLE", rank: 1 },
        { competition: "COPA_LATINA", stage: "GROUP", source: "ANNUAL_TABLE", rank: 2 },
        { competition: "COPA_LATINA", stage: "PRELIM_2", source: "ANNUAL_TABLE", rank: 3 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 4 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 5 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 6 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 7 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 8 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 9 }
      ]
    },
    {
      id: "BRA_A",
      name: "Serie A Brasileña",
      tier: 1,
      confed: "CSAF",
      domesticCup: "Copa de Brasil",
      format: { type: "ROUND_ROBIN", teams: 20, relegations: 4 },
      slots: [
        { competition: "COPA_LATINA", stage: "GROUP", source: "DOMESTIC_CUP_CHAMPION" },
        { competition: "COPA_LATINA", stage: "GROUP", source: "ANNUAL_TABLE", rank: 1 },
        { competition: "COPA_LATINA", stage: "GROUP", source: "ANNUAL_TABLE", rank: 2 },
        { competition: "COPA_LATINA", stage: "GROUP", source: "ANNUAL_TABLE", rank: 3 },
        { competition: "COPA_LATINA", stage: "GROUP", source: "ANNUAL_TABLE", rank: 4 },
        { competition: "COPA_LATINA", stage: "PRELIM_2", source: "ANNUAL_TABLE", rank: 5 },
        { competition: "COPA_LATINA", stage: "PRELIM_2", source: "ANNUAL_TABLE", rank: 6 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 7 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 8 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 9 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 10 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 11 },
        { competition: "COPA_DEL_SUR", stage: "GROUP", source: "ANNUAL_TABLE", rank: 12 }
      ]
    },
    {
      id: "ITA_A",
      name: "Serie A Italiana",
      tier: 1,
      confed: "CEFA",
      domesticCup: "Copa Italia",
      format: { type: "ROUND_ROBIN", teams: 20, relegations: 3 },
      slots: [
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 1 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 2 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 3 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 4 },
        { competition: "COPA_EUROPA", stage: "LEAGUE_PHASE", source: "DOMESTIC_CUP_CHAMPION" },
        { competition: "COPA_EUROPA", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 5 },
        { competition: "COPA_UNION_EU", stage: "PLAYOFF", source: "ANNUAL_TABLE", rank: 6 }
      ]
    },
    {
      id: "ESP_A",
      name: "Primera División Ibérica",
      tier: 1,
      confed: "CEFA",
      domesticCup: "Copa del Rey Ibérica",
      format: { type: "ROUND_ROBIN", teams: 20, relegations: 3 },
      slots: [
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 1 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 2 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 3 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 4 },
        { competition: "COPA_EUROPA", stage: "LEAGUE_PHASE", source: "DOMESTIC_CUP_CHAMPION" },
        { competition: "COPA_EUROPA", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 5 },
        { competition: "COPA_UNION_EU", stage: "PLAYOFF", source: "ANNUAL_TABLE", rank: 6 }
      ]
    },
    {
      id: "ENG_A",
      name: "Liga Premier Inglesa",
      tier: 1,
      confed: "CEFA",
      domesticCup: "Copa FA Inglesa",
      leagueCup: "Copa de la Liga Inglesa",
      format: { type: "ROUND_ROBIN", teams: 20, relegations: 3 },
      slots: [
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 1 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 2 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 3 },
        { competition: "COPA_CAMPEONES_EU", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 4 },
        { competition: "COPA_EUROPA", stage: "LEAGUE_PHASE", source: "DOMESTIC_CUP_CHAMPION" },
        { competition: "COPA_EUROPA", stage: "LEAGUE_PHASE", source: "ANNUAL_TABLE", rank: 5 },
        { competition: "COPA_UNION_EU", stage: "PLAYOFF", source: "LEAGUE_CUP_CHAMPION" }
      ]
    }
  ],

  CLUBS: [
    // Ascenso / Debut (Torneo Nacional B)
    { id: "ARG_B_ATL", name: "Bohemio Villa Crespo", code: "BVC", league: "ARG_B", tier: 2, rating: 61, repReq: 0, wage: 750, color: "#003399", stripe: "#FFCC00", pattern: "stripes" },
    { id: "ARG_B_NCH", name: "Torito de Mataderos", code: "TDM", league: "ARG_B", tier: 2, rating: 63, repReq: 0, wage: 850, color: "#007A3D", stripe: "#111111", pattern: "stripes" },
    { id: "ARG_B_QUI", name: "Cervecero del Sur", code: "CDS", league: "ARG_B", tier: 2, rating: 65, repReq: 8, wage: 1100, color: "#FFFFFF", stripe: "#002B5C", pattern: "solid" },
    { id: "ARG_B_FCO", name: "Oeste Caballito", code: "OCA", league: "ARG_B", tier: 2, rating: 66, repReq: 10, wage: 1250, color: "#007A3D", stripe: "#FFFFFF", pattern: "solid" },
    { id: "ARG_B_CHA", name: "Funebrero San Martín", code: "FSM", league: "ARG_B", tier: 2, rating: 67, repReq: 12, wage: 1350, color: "#E30613", stripe: "#111111", pattern: "stripes" },
    { id: "ARG_B_SMT", name: "Santo Tucumano", code: "STU", league: "ARG_B", tier: 2, rating: 68, repReq: 15, wage: 1500, color: "#E30613", stripe: "#FFFFFF", pattern: "stripes" },

    // Primera Argentina (30 clubes reales en versión genérica)
    { id: "ARG_EIM", name: "Estudiantes Imperio", code: "EIM", league: "ARG_A", tier: 1, rating: 70, repReq: 18, wage: 1800, color: "#6CABDD", stripe: "#FFFFFF", pattern: "solid" },
    { id: "ARG_DBF", name: "Dep. Bajo Flores", code: "DBF", league: "ARG_A", tier: 1, rating: 70, repReq: 18, wage: 1850, color: "#111111", stripe: "#FFFFFF", pattern: "solid" },
    { id: "ARG_LME", name: "Lobo Mendocino", code: "LME", league: "ARG_A", tier: 1, rating: 70, repReq: 18, wage: 1900, color: "#FFFFFF", stripe: "#111111", pattern: "stripes" },
    { id: "ARG_SBA", name: "Social Barracas", code: "SBA", league: "ARG_A", tier: 1, rating: 71, repReq: 20, wage: 2000, color: "#E30613", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_VJU", name: "Verde de Junín", code: "VJU", league: "ARG_A", tier: 1, rating: 71, repReq: 20, wage: 2050, color: "#007A3D", stripe: "#FFFFFF", pattern: "solid" },
    { id: "ARG_PMP", name: "Puerto Mar del Plata", code: "PMP", league: "ARG_A", tier: 1, rating: 71, repReq: 20, wage: 2100, color: "#007A3D", stripe: "#FFCC00", pattern: "stripes" },
    { id: "ARG_IDP", name: "Independiente del Parque", code: "IDP", league: "ARG_A", tier: 1, rating: 72, repReq: 21, wage: 2200, color: "#002B5C", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_FSE", name: "Ferroviario Santiago", code: "FSE", league: "ARG_A", tier: 1, rating: 72, repReq: 21, wage: 2250, color: "#111111", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_CAS", name: "CA Saavedra", code: "CAS", league: "ARG_A", tier: 1, rating: 73, repReq: 22, wage: 2350, color: "#FFFFFF", stripe: "#5C3A21", pattern: "hoop" },
    { id: "ARG_CAV", name: "CA Victoria", code: "CAV", league: "ARG_A", tier: 1, rating: 73, repReq: 22, wage: 2400, color: "#00338D", stripe: "#E30613", pattern: "hoop" },
    { id: "ARG_CAB", name: "CA Banfield", code: "CAB", league: "ARG_A", tier: 1, rating: 73, repReq: 23, wage: 2450, color: "#007A3D", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_IAC", name: "Instituto Alta Córdoba", code: "IAC", league: "ARG_A", tier: 1, rating: 74, repReq: 24, wage: 2500, color: "#E30613", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_USF", name: "Unión Santafesina", code: "USF", league: "ARG_A", tier: 1, rating: 74, repReq: 24, wage: 2550, color: "#E30613", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_DTU", name: "Decano Tucumano", code: "DTU", league: "ARG_A", tier: 1, rating: 74, repReq: 24, wage: 2600, color: "#6CABDD", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_GDB", name: "Gimnasia del Bosque", code: "GDB", league: "ARG_A", tier: 1, rating: 74, repReq: 25, wage: 2650, color: "#FFFFFF", stripe: "#002B5C", pattern: "hoop" },
    { id: "ARG_CDA", name: "Celeste de Alberdi", code: "CDA", league: "ARG_A", tier: 1, rating: 75, repReq: 26, wage: 2750, color: "#5BC2E7", stripe: "#111111", pattern: "solid" },
    { id: "ARG_RPA", name: "Rosario Parque", code: "RPA", league: "ARG_A", tier: 1, rating: 75, repReq: 27, wage: 2850, color: "#E30613", stripe: "#111111", pattern: "half" },
    { id: "ARG_CPP", name: "CA Parque Patricios", code: "CPP", league: "ARG_A", tier: 1, rating: 76, repReq: 28, wage: 2950, color: "#FFFFFF", stripe: "#E30613", pattern: "solid" },
    { id: "ARG_HDV", name: "Halcones de Varela", code: "HDV", league: "ARG_A", tier: 1, rating: 76, repReq: 28, wage: 3000, color: "#FFCC00", stripe: "#007A3D", pattern: "sash" },
    { id: "ARG_CLS", name: "CA Lanús Sur", code: "CLS", league: "ARG_A", tier: 1, rating: 76, repReq: 29, wage: 3100, color: "#7A1C24", stripe: "#FFFFFF", pattern: "solid" },
    { id: "ARG_RNO", name: "Rosario Norte", code: "RNO", league: "ARG_A", tier: 1, rating: 77, repReq: 30, wage: 3300, color: "#00338D", stripe: "#FFCC00", pattern: "stripes" },
    { id: "ARG_ALP", name: "Asociación La Paternal", code: "ALP", league: "ARG_A", tier: 1, rating: 77, repReq: 31, wage: 3400, color: "#E30613", stripe: "#FFFFFF", pattern: "sash" },
    { id: "ARG_SLB", name: "San Lorenzo de Boedo", code: "SLB", league: "ARG_A", tier: 1, rating: 77, repReq: 32, wage: 3550, color: "#002B5C", stripe: "#D21034", pattern: "stripes" },
    { id: "ARG_DAV", name: "Dep. Avellaneda", code: "DAV", league: "ARG_A", tier: 1, rating: 78, repReq: 34, wage: 3900, color: "#E30613", stripe: "#FFFFFF", pattern: "sash" },
    { id: "ARG_TCO", name: "Talleres de Córdoba", code: "TCO", league: "ARG_A", tier: 1, rating: 79, repReq: 36, wage: 4300, color: "#00205B", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_EPL", name: "Estudiantes Platense", code: "EPL", league: "ARG_A", tier: 1, rating: 80, repReq: 38, wage: 4700, color: "#E30613", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_CAL", name: "CA Liniers", code: "CAL", league: "ARG_A", tier: 1, rating: 80, repReq: 40, wage: 4900, color: "#FFFFFF", stripe: "#003B7A", pattern: "hoop" },
    { id: "ARG_RAC", name: "Racing de Avellaneda", code: "RAC", league: "ARG_A", tier: 1, rating: 81, repReq: 42, wage: 5200, color: "#6CABDD", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ARG_ALB", name: "At. La Boca", code: "ALB", league: "ARG_A", tier: 1, rating: 84, repReq: 55, wage: 8500, color: "#003366", stripe: "#F5B800", pattern: "hoop" },
    { id: "ARG_CAN", name: "CA Núñez", code: "CAN", league: "ARG_A", tier: 1, rating: 84, repReq: 55, wage: 8500, color: "#FFFFFF", stripe: "#E30613", pattern: "sash" },

    // Brasil (Serie A Brasileña)
    { id: "BRA_TRC", name: "Tricolor Carioca", code: "TRC", league: "BRA_A", tier: 1, rating: 81, repReq: 48, wage: 6800, color: "#7A1C24", stripe: "#006437", pattern: "stripes" },
    { id: "BRA_TMB", name: "Tricolor Morumbí", code: "TMB", league: "BRA_A", tier: 1, rating: 82, repReq: 52, wage: 7600, color: "#FFFFFF", stripe: "#E30613", pattern: "hoop" },
    { id: "BRA_AVC", name: "Alvinegro Carioca", code: "AVC", league: "BRA_A", tier: 1, rating: 84, repReq: 57, wage: 9200, color: "#111111", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "BRA_VDP", name: "Verdão Paulista", code: "VDP", league: "BRA_A", tier: 1, rating: 85, repReq: 60, wage: 10500, color: "#006437", stripe: "#FFFFFF", pattern: "solid" },
    { id: "BRA_RNC", name: "Rubro-Negro Carioca", code: "RNC", league: "BRA_A", tier: 1, rating: 86, repReq: 62, wage: 11200, color: "#C8102E", stripe: "#111111", pattern: "hoop" },

    // Italia (Serie A Italiana)
    { id: "ITA_NAP", name: "Nápoles Azurro", code: "NAP", league: "ITA_A", tier: 1, rating: 85, repReq: 65, wage: 13500, color: "#008FD7", stripe: "#FFFFFF", pattern: "solid" },
    { id: "ITA_PIA", name: "Piamonte Blanco", code: "PIA", league: "ITA_A", tier: 1, rating: 87, repReq: 70, wage: 16000, color: "#111111", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ITA_LOM", name: "AC Lombardía", code: "LOM", league: "ITA_A", tier: 1, rating: 88, repReq: 72, wage: 17500, color: "#FB090B", stripe: "#111111", pattern: "stripes" },
    { id: "ITA_INT", name: "Inter Milán", code: "INT", league: "ITA_A", tier: 1, rating: 90, repReq: 77, wage: 20500, color: "#010E80", stripe: "#111111", pattern: "stripes" },

    // España (Primera División Ibérica)
    { id: "ESP_BET", name: "Real Heliopolis", code: "RHE", league: "ESP_A", tier: 1, rating: 82, repReq: 58, wage: 11000, color: "#0BB363", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ESP_ATM", name: "Atlético Madridista", code: "ATM", league: "ESP_A", tier: 1, rating: 88, repReq: 73, wage: 18000, color: "#CB3524", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "ESP_FCC", name: "FC Cataluña", code: "FCC", league: "ESP_A", tier: 1, rating: 91, repReq: 80, wage: 23000, color: "#A50044", stripe: "#004D98", pattern: "stripes" },
    { id: "ESP_RCH", name: "Real Chamartín", code: "RCH", league: "ESP_A", tier: 1, rating: 94, repReq: 85, wage: 28000, color: "#FFFFFF", stripe: "#FEBE10", pattern: "sash" },

    // Inglaterra (Liga Premier Inglesa)
    { id: "ENG_LNB", name: "Londres Blue", code: "LNB", league: "ENG_A", tier: 1, rating: 86, repReq: 68, wage: 16500, color: "#034694", stripe: "#FFFFFF", pattern: "solid" },
    { id: "ENG_LNG", name: "Londres Gunner", code: "LNG", league: "ENG_A", tier: 1, rating: 90, repReq: 78, wage: 21500, color: "#EF0107", stripe: "#FFFFFF", pattern: "solid" },
    { id: "ENG_LVR", name: "Liverpool Reds", code: "LVR", league: "ENG_A", tier: 1, rating: 91, repReq: 81, wage: 23500, color: "#C8102E", stripe: "#00B2A9", pattern: "solid" },
    { id: "ENG_MCZ", name: "Manchester Cityzen", code: "MCZ", league: "ENG_A", tier: 1, rating: 93, repReq: 84, wage: 27000, color: "#6CABDD", stripe: "#FFFFFF", pattern: "solid" }
  ],

  BOOTS: [
    { id: "b1", name: "Clásicos Cuero Negro", price: 600, dur: 10, bonus: { vel: 1 }, desc: "+1 Velocidad", color: "#334155", stripe: "#94a3b8", paid: false },
    { id: "b2", name: "AeroSpeed Celeste", price: 1800, dur: 12, bonus: { vel: 2, tec: 1 }, desc: "+2 Vel, +1 Téc", color: "#0284c7", stripe: "#e0f2fe", paid: false },
    { id: "b3", name: "PowerStrike Fuego", price: 3800, dur: 14, bonus: { pot: 3, tl: 2 }, desc: "+3 Pot, +2 Pel.Parada", color: "#dc2626", stripe: "#fde047", paid: false },
    { id: "b4", name: "Maestro Carbono Pro", price: 7500, dur: 16, bonus: { tec: 3, vis: 3, vel: 2 }, desc: "+3 Téc, +3 Vis, +2 Vel", color: "#111827", stripe: "#22c55e", paid: false },
    { id: "b5", name: "👑 Botines Leyenda Oro 24K", price: 0, realPrice: "$0.99", dur: 25, bonus: { vel: 4, pot: 4, tec: 4, vis: 4, tl: 4 }, desc: "+4 EN TODAS LAS HABILIDADES", color: "#d97706", stripe: "#fef08a", paid: true }
  ],

  LIFESTYLE: [
    { id: "bici", cat: "Movilidad", name: "Bicicleta Urbana", price: 600, life: 5, kind: "bike", color: "#38bdf8" },
    { id: "moto1", cat: "Movilidad", name: "Moto 150cc Calle", price: 2500, life: 10, kind: "moto", color: "#ef4444" },
    { id: "auto1", cat: "Movilidad", name: "Auto Compacto 0km", price: 14000, life: 18, kind: "car", color: "#e2e8f0" },
    { id: "auto2", cat: "Movilidad", name: "Coupé Deportiva V8", price: 52000, life: 30, kind: "supercar", color: "#f59e0b" },
    { id: "depto", cat: "Propiedad", name: "Depto 2 Ambientes", price: 24000, life: 22, kind: "apt", color: "#60a5fa" },
    { id: "casa1", cat: "Propiedad", name: "Casa con Quincho y Pileta", price: 68000, life: 36, kind: "house", color: "#34d399" },
    { id: "mansion", cat: "Propiedad", name: "Mansión con Cancha Propia", price: 185000, life: 52, kind: "mansion", color: "#fbbf24" }
  ],

  AGENTS: [
    { id: "none", name: "Sin Representante", cut: 0, fee: 0, sponsorMult: 1.0, offerBonus: 0, desc: "Negociás solo tus contratos." },
    { id: "basic", name: "Agente Básico", cut: 0.05, fee: 1200, sponsorMult: 1.25, offerBonus: 6, desc: "Comisión 5% • +25% pago sponsors • +6% rep. en ofertas" },
    { id: "pro", name: "Agente Pro Internacional", cut: 0.10, fee: 6500, sponsorMult: 1.60, offerBonus: 14, desc: "Comisión 10% • +60% pago sponsors • Abre puertas en Primera y Brasil" },
    { id: "premium", name: "Agente Élite Mundial", cut: 0.15, fee: 22000, sponsorMult: 2.20, offerBonus: 24, desc: "Comisión 15% • +120% sponsors • Acceso directo a gigantes de Europa" }
  ],

  SPONSORS: [
    { name: "Taller Mecánico Local", fansReq: 15, lifeReq: 0, pay: 320, bonus: 100 },
    { name: "Bebidas Rayo Energy", fansReq: 32, lifeReq: 12, pay: 900, bonus: 250 },
    { name: "Indumentaria TitanSport", fansReq: 52, lifeReq: 30, pay: 2200, bonus: 600 },
    { name: "Aerolíneas Globales", fansReq: 72, lifeReq: 55, pay: 5500, bonus: 1500 },
    { name: "Marca Mundial Élite", fansReq: 88, lifeReq: 80, pay: 13000, bonus: 3500 }
  ],

  artSVG: function (kind, color, stripe, pattern) {
    if (kind === "badge") {
      var c1 = color || "#1e293b";
      var c2 = stripe || "#ffffff";
      var inner = "";
      if (pattern === "stripes") {
        inner = '<rect x="18" y="6" width="8" height="38" fill="' + c2 + '"/>' +
                '<rect x="34" y="6" width="8" height="38" fill="' + c2 + '"/>';
      } else if (pattern === "hoop") {
        inner = '<rect x="8" y="18" width="44" height="12" fill="' + c2 + '"/>';
      } else if (pattern === "sash") {
        inner = '<polygon points="10,8 20,8 50,40 40,40" fill="' + c2 + '"/>';
      } else if (pattern === "half") {
        inner = '<rect x="30" y="6" width="22" height="38" fill="' + c2 + '"/>';
      }
      return '<svg viewBox="0 0 60 60" width="32" height="32">' +
        '<defs><clipPath id="sh"><path d="M10,6 H50 V28 C50,42 30,54 30,54 C30,54 10,42 10,28 Z"/></clipPath></defs>' +
        '<g clip-path="url(#sh)">' +
        '<rect x="8" y="4" width="44" height="52" fill="' + c1 + '"/>' +
        inner +
        '</g>' +
        '<path d="M10,6 H50 V28 C50,42 30,54 30,54 C30,54 10,42 10,28 Z" fill="none" stroke="#cbd5e1" stroke-width="2.5"/></svg>';
    }
    if (kind === "boot") {
      return '<svg viewBox="0 0 80 50" width="64" height="40">' +
        '<path d="M10,34 L24,14 L38,18 L66,28 Q72,32 68,38 L10,38 Z" fill="' + color + '" stroke="#fff" stroke-width="1.5"/>' +
        '<path d="M28,22 L46,35 M36,20 L54,35" stroke="' + (stripe || "#fff") + '" stroke-width="3"/>' +
        '<circle cx="16" cy="41" r="2.5" fill="#cbd5e1"/><circle cx="38" cy="41" r="2.5" fill="#cbd5e1"/><circle cx="60" cy="41" r="2.5" fill="#cbd5e1"/></svg>';
    }
    if (kind === "bike" || kind === "moto") {
      return '<svg viewBox="0 0 80 50" width="64" height="40">' +
        '<circle cx="20" cy="35" r="10" fill="none" stroke="#cbd5e1" stroke-width="3"/>' +
        '<circle cx="60" cy="35" r="10" fill="none" stroke="#cbd5e1" stroke-width="3"/>' +
        '<path d="M20,35 L36,20 L52,20 L60,35 M36,20 L42,35 L20,35" fill="none" stroke="' + color + '" stroke-width="4"/></svg>';
    }
    if (kind === "car" || kind === "supercar") {
      return '<svg viewBox="0 0 80 50" width="64" height="40">' +
        '<path d="M10,32 L18,18 L52,18 L68,28 L72,34 L8,34 Z" fill="' + color + '"/>' +
        '<polygon points="22,20 48,20 56,27 18,27" fill="#0f172a"/>' +
        '<circle cx="22" cy="36" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>' +
        '<circle cx="58" cy="36" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/></svg>';
    }
    return '<svg viewBox="0 0 80 50" width="64" height="40">' +
      '<polygon points="40,6 10,24 70,24" fill="' + color + '"/>' +
      '<rect x="16" y="24" width="48" height="20" fill="#cbd5e1"/>' +
      '<rect x="35" y="31" width="10" height="13" fill="#0f172a"/></svg>';
  }
,
  NATIONAL_TOURNAMENTS: [
    {
      id: "WORLD_CUP",
      name: "Copa del Mundo",
      cycleYears: 4,
      startYear: 2026,
      teamsCount: 48,
      format: "GROUPS_12X4_R32",
      confedSlots: {
        CSAF: { direct: 6, playoff: 1 },
        CEFA: { direct: 16, playoff: 0 },
        CNAC: { direct: 6, playoff: 2 },
        CAFC: { direct: 9, playoff: 1 },
        CASF: { direct: 8, playoff: 1 },
        COFC: { direct: 1, playoff: 1 }
      }
    },
    {
      id: "COPA_CONTINENTAL_AM",
      name: "Copa Continental América",
      cycleYears: 4,
      startYear: 2028,
      teamsCount: 16,
      format: "GROUPS_4X4_QF",
      confedSlots: { CSAF: { direct: 10 }, CNAC: { direct: 6 } }
    },
    {
      id: "COPA_NACIONES_EU",
      name: "Copa de Naciones Europea",
      cycleYears: 4,
      startYear: 2028,
      teamsCount: 24,
      format: "GROUPS_6X4_R16",
      confedSlots: { CEFA: { direct: 24 } }
    },
    {
      id: "COPA_NORTE_CARIBE",
      name: "Copa del Norte y Caribe",
      cycleYears: 2,
      startYear: 2027,
      teamsCount: 16,
      format: "GROUPS_4X4_QF",
      confedSlots: { CNAC: { direct: 16 } }
    },
    {
      id: "COPA_NACIONES_AF",
      name: "Copa de Naciones Africana",
      cycleYears: 2,
      startYear: 2027,
      teamsCount: 24,
      format: "GROUPS_6X4_R16",
      confedSlots: { CAFC: { direct: 24 } }
    },
    {
      id: "COPA_NACIONES_AS",
      name: "Copa de Naciones Asiática",
      cycleYears: 4,
      startYear: 2027,
      teamsCount: 24,
      format: "GROUPS_6X4_R16",
      confedSlots: { CASF: { direct: 24 } }
    },
    {
      id: "SUPERCOPA_INTERCONT",
      name: "Supercopa Intercontinental",
      cycleYears: 4,
      startYear: 2026,
      teamsCount: 2,
      format: "SINGLE_FINAL",
      participants: ["COPA_CONTINENTAL_AM_CHAMPION", "COPA_NACIONES_EU_CHAMPION"]
    }
  ],

  NATIONAL_TEAMS: [
    // CSAF (Sudamérica)
    { id: "NT_ARG", name: "Argentina", code: "ARG", confed: "CSAF", rating: 94, callupReq: 82, color: "#6CABDD", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "NT_BRA", name: "Brasil", code: "BRA", confed: "CSAF", rating: 92, callupReq: 81, color: "#FFDF00", stripe: "#009C3B", pattern: "solid" },
    { id: "NT_URU", name: "Uruguay", code: "URU", confed: "CSAF", rating: 88, callupReq: 78, color: "#5BC2E7", stripe: "#111111", pattern: "solid" },
    { id: "NT_COL", name: "Colombia", code: "COL", confed: "CSAF", rating: 87, callupReq: 77, color: "#FCD116", stripe: "#003893", pattern: "hoop" },
    { id: "NT_ECU", name: "Ecuador", code: "ECU", confed: "CSAF", rating: 83, callupReq: 74, color: "#FFDD00", stripe: "#034EA2", pattern: "hoop" },
    { id: "NT_PAR", name: "Paraguay", code: "PAR", confed: "CSAF", rating: 80, callupReq: 71, color: "#D52B1E", stripe: "#FFFFFF", pattern: "stripes" },
    { id: "NT_VEN", name: "Venezuela", code: "VEN", confed: "CSAF", rating: 79, callupReq: 70, color: "#6F1D32", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_CHI", name: "Chile", code: "CHI", confed: "CSAF", rating: 78, callupReq: 69, color: "#D52B1E", stripe: "#0039A6", pattern: "solid" },
    { id: "NT_PER", name: "Perú", code: "PER", confed: "CSAF", rating: 77, callupReq: 68, color: "#FFFFFF", stripe: "#D91023", pattern: "sash" },
    { id: "NT_BOL", name: "Bolivia", code: "BOL", confed: "CSAF", rating: 74, callupReq: 64, color: "#007A3D", stripe: "#FCD116", pattern: "solid" },

    // CEFA (Europa)
    { id: "NT_ESP", name: "España", code: "ESP", confed: "CEFA", rating: 94, callupReq: 83, color: "#AA151B", stripe: "#F1BF00", pattern: "solid" },
    { id: "NT_FRA", name: "Francia", code: "FRA", confed: "CEFA", rating: 93, callupReq: 83, color: "#002395", stripe: "#ED2939", pattern: "solid" },
    { id: "NT_ENG", name: "Inglaterra", code: "ENG", confed: "CEFA", rating: 92, callupReq: 82, color: "#FFFFFF", stripe: "#002366", pattern: "solid" },
    { id: "NT_GER", name: "Alemania", code: "GER", confed: "CEFA", rating: 91, callupReq: 81, color: "#FFFFFF", stripe: "#111111", pattern: "solid" },
    { id: "NT_POR", name: "Portugal", code: "POR", confed: "CEFA", rating: 90, callupReq: 80, color: "#E42518", stripe: "#006600", pattern: "half" },
    { id: "NT_NED", name: "Países Bajos", code: "NED", confed: "CEFA", rating: 89, callupReq: 79, color: "#F36C21", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_ITA", name: "Italia", code: "ITA", confed: "CEFA", rating: 88, callupReq: 79, color: "#0066CC", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_BEL", name: "Bélgica", code: "BEL", confed: "CEFA", rating: 86, callupReq: 77, color: "#E30613", stripe: "#111111", pattern: "solid" },
    { id: "NT_CRO", name: "Croacia", code: "CRO", confed: "CEFA", rating: 85, callupReq: 76, color: "#FF0000", stripe: "#FFFFFF", pattern: "half" },
    { id: "NT_SUI", name: "Suiza", code: "SUI", confed: "CEFA", rating: 83, callupReq: 74, color: "#D52B1E", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_DEN", name: "Dinamarca", code: "DEN", confed: "CEFA", rating: 83, callupReq: 74, color: "#C60C30", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_AUT", name: "Austria", code: "AUT", confed: "CEFA", rating: 82, callupReq: 73, color: "#ED2939", stripe: "#FFFFFF", pattern: "hoop" },
    { id: "NT_TUR", name: "Turquía", code: "TUR", confed: "CEFA", rating: 82, callupReq: 73, color: "#E30A17", stripe: "#FFFFFF", pattern: "hoop" },
    { id: "NT_NOR", name: "Noruega", code: "NOR", confed: "CEFA", rating: 81, callupReq: 72, color: "#BA0C2F", stripe: "#00205B", pattern: "solid" },
    { id: "NT_POL", name: "Polonia", code: "POL", confed: "CEFA", rating: 80, callupReq: 71, color: "#FFFFFF", stripe: "#DC143C", pattern: "half" },
    { id: "NT_SRB", name: "Serbia", code: "SRB", confed: "CEFA", rating: 80, callupReq: 71, color: "#C6363C", stripe: "#FFFFFF", pattern: "solid" },

    // CNAC (Norte y Centroamérica)
    { id: "NT_USA", name: "Estados Unidos", code: "USA", confed: "CNAC", rating: 82, callupReq: 72, color: "#FFFFFF", stripe: "#002868", pattern: "solid" },
    { id: "NT_MEX", name: "México", code: "MEX", confed: "CNAC", rating: 81, callupReq: 72, color: "#006847", stripe: "#CE1126", pattern: "solid" },
    { id: "NT_CAN", name: "Canadá", code: "CAN", confed: "CNAC", rating: 80, callupReq: 70, color: "#FF0000", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_PAN", name: "Panamá", code: "PAN", confed: "CNAC", rating: 76, callupReq: 66, color: "#DA121A", stripe: "#072357", pattern: "solid" },
    { id: "NT_CRC", name: "Costa Rica", code: "CRC", confed: "CNAC", rating: 76, callupReq: 66, color: "#CE1126", stripe: "#002B7F", pattern: "solid" },
    { id: "NT_JAM", name: "Jamaica", code: "JAM", confed: "CNAC", rating: 75, callupReq: 65, color: "#FED100", stripe: "#009B3A", pattern: "solid" },

    // CAFC (África)
    { id: "NT_MAR", name: "Marruecos", code: "MAR", confed: "CAFC", rating: 85, callupReq: 75, color: "#C1272D", stripe: "#006233", pattern: "solid" },
    { id: "NT_SEN", name: "Senegal", code: "SEN", confed: "CAFC", rating: 83, callupReq: 74, color: "#FFFFFF", stripe: "#00853F", pattern: "solid" },
    { id: "NT_NGA", name: "Nigeria", code: "NGA", confed: "CAFC", rating: 82, callupReq: 73, color: "#008751", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_EGY", name: "Egipto", code: "EGY", confed: "CAFC", rating: 81, callupReq: 72, color: "#CE1126", stripe: "#111111", pattern: "solid" },
    { id: "NT_CIV", name: "Costa de Marfil", code: "CIV", confed: "CAFC", rating: 81, callupReq: 72, color: "#F77F00", stripe: "#009E60", pattern: "solid" },
    { id: "NT_ALG", name: "Argelia", code: "ALG", confed: "CAFC", rating: 80, callupReq: 71, color: "#FFFFFF", stripe: "#006233", pattern: "solid" },
    { id: "NT_CMR", name: "Camerún", code: "CMR", confed: "CAFC", rating: 79, callupReq: 70, color: "#007A5E", stripe: "#CE1126", pattern: "solid" },
    { id: "NT_GHA", name: "Ghana", code: "GHA", confed: "CAFC", rating: 78, callupReq: 69, color: "#FFFFFF", stripe: "#FCD116", pattern: "solid" },
    { id: "NT_TUN", name: "Túnez", code: "TUN", confed: "CAFC", rating: 77, callupReq: 68, color: "#E70013", stripe: "#FFFFFF", pattern: "solid" },

    // CASF (Asia) y COFC (Oceanía)
    { id: "NT_JPN", name: "Japón", code: "JPN", confed: "CASF", rating: 84, callupReq: 74, color: "#000555", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_KOR", name: "Corea del Sur", code: "KOR", confed: "CASF", rating: 83, callupReq: 73, color: "#CD2E3A", stripe: "#111111", pattern: "solid" },
    { id: "NT_IRN", name: "Irán", code: "IRN", confed: "CASF", rating: 80, callupReq: 71, color: "#FFFFFF", stripe: "#DA0000", pattern: "solid" },
    { id: "NT_AUS", name: "Australia", code: "AUS", confed: "CASF", rating: 79, callupReq: 70, color: "#FFCD00", stripe: "#00843D", pattern: "solid" },
    { id: "NT_KSA", name: "Arabia Saudita", code: "KSA", confed: "CASF", rating: 78, callupReq: 69, color: "#006C35", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_QAT", name: "Catar", code: "QAT", confed: "CASF", rating: 76, callupReq: 67, color: "#8A1538", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_UZB", name: "Uzbekistán", code: "UZB", confed: "CASF", rating: 76, callupReq: 67, color: "#0099B5", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_IRQ", name: "Irak", code: "IRQ", confed: "CASF", rating: 75, callupReq: 66, color: "#007A3D", stripe: "#FFFFFF", pattern: "solid" },
    { id: "NT_NZL", name: "Nueva Zelanda", code: "NZL", confed: "COFC", rating: 74, callupReq: 65, color: "#111111", stripe: "#FFFFFF", pattern: "solid" }
  ]
