window.GAME_DATA = {
  IDOL_RANKS: [
    { name: "Reserva", min: 0 },
    { name: "Titular", min: 15 },
    { name: "Importante", min: 35 },
    { name: "Clave", min: 55 },
    { name: "Ídolo", min: 78 },
    { name: "Leyenda", min: 95 }
  ],

  LEAGUES: [
    { id: "ARG_B", name: "Primera Nacional (ARG)", tier: 2 },
    { id: "ARG_A", name: "Liga Profesional (ARG)", tier: 1 },
    { id: "BRA_A", name: "Brasileirão Série A", tier: 1 },
    { id: "ITA_A", name: "Serie A (Italia)", tier: 1 },
    { id: "ESP_A", name: "LaLiga (España)", tier: 1 },
    { id: "ENG_A", name: "Premier League (Inglaterra)", tier: 1 }
  ],

  CLUBS: [
    // Ascenso / Debut
    { name: "Atlanta", league: "ARG_B", tier: 2, rating: 61, repReq: 0, wage: 750 },
    { name: "Nueva Chicago", league: "ARG_B", tier: 2, rating: 63, repReq: 0, wage: 850 },
    { name: "Quilmes", league: "ARG_B", tier: 2, rating: 65, repReq: 8, wage: 1100 },
    { name: "Ferro Carril Oeste", league: "ARG_B", tier: 2, rating: 66, repReq: 10, wage: 1250 },
    { name: "Chacarita Juniors", league: "ARG_B", tier: 2, rating: 67, repReq: 12, wage: 1350 },
    { name: "San Martín (T)", league: "ARG_B", tier: 2, rating: 68, repReq: 15, wage: 1500 },

    // Primera Argentina
    { name: "Lanús", league: "ARG_A", tier: 1, rating: 74, repReq: 25, wage: 2800 },
    { name: "San Lorenzo", league: "ARG_A", tier: 1, rating: 76, repReq: 30, wage: 3400 },
    { name: "Independiente", league: "ARG_A", tier: 1, rating: 77, repReq: 34, wage: 3900 },
    { name: "Estudiantes LP", league: "ARG_A", tier: 1, rating: 79, repReq: 38, wage: 4600 },
    { name: "Racing Club", league: "ARG_A", tier: 1, rating: 80, repReq: 42, wage: 5100 },
    { name: "River Plate", league: "ARG_A", tier: 1, rating: 84, repReq: 55, wage: 8500 },
    { name: "Boca Juniors", league: "ARG_A", tier: 1, rating: 84, repReq: 55, wage: 8500 },

    // Brasil
    { name: "Fluminense", league: "BRA_A", tier: 1, rating: 81, repReq: 48, wage: 6800 },
    { name: "São Paulo", league: "BRA_A", tier: 1, rating: 82, repReq: 52, wage: 7600 },
    { name: "Palmeiras", league: "BRA_A", tier: 1, rating: 85, repReq: 60, wage: 10500 },
    { name: "Flamengo", league: "BRA_A", tier: 1, rating: 86, repReq: 62, wage: 11200 },

    // Italia
    { name: "Napoli", league: "ITA_A", tier: 1, rating: 85, repReq: 65, wage: 13500 },
    { name: "Juventus", league: "ITA_A", tier: 1, rating: 87, repReq: 70, wage: 16000 },
    { name: "AC Milan", league: "ITA_A", tier: 1, rating: 88, repReq: 72, wage: 17500 },
    { name: "Inter de Milán", league: "ITA_A", tier: 1, rating: 90, repReq: 77, wage: 20500 },

    // España
    { name: "Real Betis", league: "ESP_A", tier: 1, rating: 82, repReq: 58, wage: 11000 },
    { name: "Atlético de Madrid", league: "ESP_A", tier: 1, rating: 88, repReq: 73, wage: 18000 },
    { name: "FC Barcelona", league: "ESP_A", tier: 1, rating: 91, repReq: 80, wage: 23000 },
    { name: "Real Madrid", league: "ESP_A", tier: 1, rating: 94, repReq: 85, wage: 28000 },

    // Inglaterra
    { name: "Chelsea", league: "ENG_A", tier: 1, rating: 86, repReq: 68, wage: 16500 },
    { name: "Arsenal", league: "ENG_A", tier: 1, rating: 90, repReq: 78, wage: 21500 },
    { name: "Liverpool", league: "ENG_A", tier: 1, rating: 91, repReq: 81, wage: 23500 },
    { name: "Manchester City", league: "ENG_A", tier: 1, rating: 93, repReq: 84, wage: 27000 }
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

  artSVG: function (kind, color, stripe) {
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
};
