(function () {
  var SAVE_KEY = "idolo_ser_leyenda_save_v1";
  var HOF_KEY = "idolo_ser_leyenda_hof_v1";
  var mem = {};

  function getStore(k) {
    try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; }
  }
  function setStore(k, v) {
    mem[k] = v;
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  var perks = { sinAds: false, saltear: false, elegirClub: false };

  var CLUBS = [
    { name: "Chascomús Atlético", tier: 2, rating: 60, repReq: 0, wage: 650, rival: "Lezama Unidos" },
    { name: "Lezama Unidos", tier: 2, rating: 61, repReq: 0, wage: 700, rival: "Chascomús Atlético" },
    { name: "Temperley Celeste", tier: 2, rating: 66, repReq: 15, wage: 1300, rival: "Quilmes Cervecero" },
    { name: "Quilmes Cervecero", tier: 2, rating: 67, repReq: 18, wage: 1450, rival: "Temperley Celeste" },
    { name: "Banfield Taladro", tier: 1, rating: 73, repReq: 30, wage: 2600, rival: "Granate del Sur" },
    { name: "La Plata Rojo y Blanco", tier: 1, rating: 78, repReq: 42, wage: 4200, rival: "Tripero Bosque FC" },
    { name: "Avellaneda Academia", tier: 1, rating: 79, repReq: 46, wage: 4600, rival: "Diablo Rojo FC" },
    { name: "Núñez Banda Roja", tier: 1, rating: 84, repReq: 62, wage: 8500, rival: "La Boca Azul y Oro" },
    { name: "La Boca Azul y Oro", tier: 1, rating: 84, repReq: 62, wage: 8500, rival: "Núñez Banda Roja" },
    { name: "Madrid Blanco FC", tier: 1, rating: 92, repReq: 82, wage: 22000, rival: "Cataluña Blaugrana" }
  ];

  var LIFESTYLE_ITEMS = [
    { id: "bici", cat: "Movilidad", name: "Bicicleta Urbana", price: 600, life: 4, maint: 20 },
    { id: "moto1", cat: "Movilidad", name: "Moto 150cc Calle", price: 2400, life: 9, maint: 80 },
    { id: "moto2", cat: "Movilidad", name: "Moto Deportiva 600cc", price: 8500, life: 16, maint: 250 },
    { id: "auto1", cat: "Movilidad", name: "Auto Compacto 0km", price: 16000, life: 22, maint: 450 },
    { id: "auto2", cat: "Movilidad", name: "Coupé Deportiva V8", price: 55000, life: 34, maint: 1400 },
    { id: "depto", cat: "Propiedad", name: "Departamento 2 Ambientes", price: 25000, life: 25, maint: 600 },
    { id: "casa1", cat: "Propiedad", name: "Casa de Barrio con Quincho", price: 65000, life: 38, maint: 1500 },
    { id: "mansion", cat: "Propiedad", name: "Mansión con Cancha Propia", price: 180000, life: 55, maint: 4200 },
    { id: "reloj", cat: "Lujo", name: "Reloj Suizo de Oro", price: 9000, life: 12, maint: 100 },
    { id: "sim", cat: "Lujo", name: "Simulador Pro en Casa", price: 4500, life: 8, maint: 60 }
  ];

  var SPONSORS = [
    { name: "Taller Don Carlos", fansReq: 15, lifeReq: 0, pay: 300, bonus: 100 },
    { name: "Bebidas Energéticas Rayo", fansReq: 35, lifeReq: 15, pay: 850, bonus: 250 },
    { name: "Indumentaria TitanSport", fansReq: 55, lifeReq: 35, pay: 2100, bonus: 600 },
    { name: "Aerolíneas Globales", fansReq: 75, lifeReq: 60, pay: 5200, bonus: 1500 },
    { name: "Marca Mundial Élite", fansReq: 90, lifeReq: 85, pay: 12000, bonus: 3500 }
  ];

  var DILEMMAS = [
    {
      text: "La prensa te pregunta por el planteo defensivo del DT tras empatar.",
      opts: [
        { label: "Bancar al DT a muerte", dt: 10, team: 4, fans: -3, love: 0, cash: 0 },
        { label: "Decir que falta ambición", dt: -12, team: 3, fans: 10, love: 0, cash: 0 },
        { label: "Tirar cassette y no opinar", dt: 2, team: 1, fans: 0, love: 0, cash: 0 }
      ]
    },
    {
      text: "Tu pareja te pide cenar afuera justo la noche previa a un partido clave.",
      opts: [
        { label: "Ir a cenar y volver temprano", dt: -3, team: 0, fans: 0, love: 14, cash: -180, eng: -5 },
        { label: "Quedarte concentrado descansando", dt: 5, team: 2, fans: 0, love: -10, cash: 0, eng: 6 },
        { label: "Mandarle flores y video-llamada", dt: 2, team: 0, fans: 0, love: 6, cash: -90, eng: 2 }
      ]
    },
    {
      text: "Un compañero joven erra un gol hecho y la hinchada lo silba.",
      opts: [
        { label: "Abrazarlo delante de la tribuna", dt: 5, team: 12, fans: 6, love: 0, cash: 0 },
        { label: "Pedirle el cambio al banco", dt: -8, team: -15, fans: 2, love: 0, cash: 0 },
        { label: "Seguir jugando en silencio", dt: 0, team: 0, fans: 0, love: 0, cash: 0 }
      ]
    }
  ];

  var state = null;
  var activeTab = "match";
  var shopSub = "bienes";
  var matchCtx = null;

  function toast(msg, type) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.className = "toast" + (type ? " " + type : "");
    el.classList.remove("hidden");
  }
  function hideToast() { document.getElementById("toast").classList.add("hidden"); }

  function showScreen(id) {
    ["screen-menu", "screen-vip", "screen-hof", "screen-create", "screen-game"].forEach(function (s) {
      document.getElementById(s).classList.add("hidden");
    });
    document.getElementById(id).classList.remove("hidden");
  }

  function openModal(html) {
    document.getElementById("modal-body").innerHTML = html;
    document.getElementById("modal-overlay").classList.remove("hidden");
  }
  function closeModal() {
    document.getElementById("modal-overlay").classList.add("hidden");
  }

  function saveGame() {
    if (!state) return;
    setStore(SAVE_KEY, JSON.stringify({ state: state, perks: perks }));
  }
  function loadSaved() {
    try {
      var raw = getStore(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  // Poblar clubes VIP en creación
  var clubSel = document.getElementById("inp-club");
  CLUBS.forEach(function (c, idx) {
    var o = document.createElement("option");
    o.value = idx;
    o.textContent = c.name + " (Nivel " + c.rating + ")";
    clubSel.appendChild(o);
  });

  function refreshMenu() {
    var saved = loadSaved();
    var btnCont = document.getElementById("btn-continue");
    if (saved && saved.state && saved.state.active) {
      btnCont.classList.remove("hidden");
      btnCont.textContent = "▶️ Continuar: " + saved.state.name + " (Temp. " + saved.state.season + ")";
    } else {
      btnCont.classList.add("hidden");
    }
    document.getElementById("vip-club-wrap").classList.toggle("hidden", !perks.elegirClub);
  }

  // --- NAVEGACIÓN PRINCIPAL ---
  document.getElementById("btn-home").onclick = function () {
    hideToast();
    document.getElementById("top-title").textContent = "ÍDOLO: SER LEYENDA";
    document.getElementById("top-sub").textContent = "Menú Principal";
    refreshMenu();
    showScreen("screen-menu");
  };

  function openVip() {
    hideToast();
    renderVip();
    showScreen("screen-vip");
  }
  document.getElementById("btn-vip-open").onclick = openVip;
  document.getElementById("btn-menu-vip").onclick = openVip;
  document.getElementById("btn-vip-close").onclick = function () {
    if (state && state.active) { showScreen("screen-game"); renderAll(); }
    else { refreshMenu(); showScreen("screen-menu"); }
  };

  function renderVip() {
    var list = [
      { k: "sinAds", txt: "🚫 Cero Publicidad ($1.49)" },
      { k: "saltear", txt: "⚡ Salteo Ilimitado y Ritmo Rápido ($1.99)" },
      { k: "elegirClub", txt: "🎯 Elegir Club en Inicio y Traspasos ($1.99)" }
    ];
    var box = document.getElementById("vip-list");
    box.innerHTML = list.map(function (it) {
      return '<button type="button" class="btn" data-vip="' + it.k + '">' + (perks[it.k] ? "✅ " : "🔒 ") + it.txt + '</button>';
    }).join("") + '<button type="button" class="btn btn-gold" id="btn-vip-all">👑 Pack Leyenda Total ($3.99) — Activar Todo</button>';

    box.querySelectorAll("[data-vip]").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-vip");
        perks[k] = !perks[k];
        saveGame();
        renderVip();
        refreshMenu();
      };
    });
    document.getElementById("btn-vip-all").onclick = function () {
      perks.sinAds = true; perks.saltear = true; perks.elegirClub = true;
      saveGame();
      renderVip();
      refreshMenu();
      toast("👑 ¡Pack Leyenda Total activado!", "gold");
    };
  }

  document.getElementById("btn-new").onclick = function () {
    hideToast();
    refreshMenu();
    showScreen("screen-create");
  };
  document.getElementById("btn-create-back").onclick = function () {
    refreshMenu();
    showScreen("screen-menu");
  };
  document.getElementById("inp-pos").onchange = function () {
    var map = { ARQ: 1, DEF: 2, VOL: 8, DEL: 9 };
    document.getElementById("inp-num").value = map[this.value] || 10;
  };

  document.getElementById("btn-continue").onclick = function () {
    var saved = loadSaved();
    if (!saved || !saved.state) return;
    state = saved.state;
    if (saved.perks) Object.assign(perks, saved.perks);
    showScreen("screen-game");
    renderAll();
  };

  document.getElementById("btn-hof").onclick = function () {
    var hof = JSON.parse(getStore(HOF_KEY) || "[]");
    var el = document.getElementById("hof-list");
    if (!hof.length) {
      el.innerHTML = '<p class="muted small">Todavía no retiraste ninguna leyenda. Completá una carrera para entrar al museo.</p>';
    } else {
      el.innerHTML = hof.map(function (h) {
        return '<div class="line"><strong>#' + h.jersey + ' ' + h.name + '</strong> (' + (h.gender === "F" ? "Fem" : "Masc") + ' • ' + h.pos + ')<br>' +
          '<span class="small gold">Club Ídolo: ' + h.idolClub + ' • Títulos: ' + h.titles + ' • Balones de Oro: ' + h.ballonDors + '</span></div>';
      }).join("");
    }
    showScreen("screen-hof");
  };
  document.getElementById("btn-hof-back").onclick = function () { showScreen("screen-menu"); };

  // --- DEBUTAR ---
  document.getElementById("btn-start").onclick = function () {
    var idx = perks.elegirClub ? parseInt(clubSel.value, 10) : 0;
    var club = CLUBS[idx] || CLUBS[0];
    var jersey = clamp(parseInt(document.getElementById("inp-num").value, 10) || 9, 1, 99);
    var gender = document.getElementById("inp-gender").value;

    state = {
      active: true,
      gender: gender,
      name: (document.getElementById("inp-name").value || "Jugador").trim(),
      country: document.getElementById("inp-country").value,
      pos: document.getElementById("inp-pos").value,
      jersey: jersey,
      age: 17,
      season: 1,
      matchDay: 1,
      totalMatches: 9,
      cash: 1200,
      energy: 95,
      rep: perks.elegirClub ? club.repReq : 12,
      rel: { dt: 65, team: 60, fans: 30, love: 50 },
      skills: { vel: 58, pot: 58, tec: 58, vis: 58, tl: 55 },
      bootsDurability: 10,
      bootsBonus: 0,
      ownedItems: [],
      sponsor: null,
      club: club,
      clubHistory: {}, // { clubName: { seasons, matches, goals, cleanSheets, titles, retiredNumber } }
      trophies: [],    // { name, year, club, jersey }
      seasonLog: [],   // historial año por año
      careerTotals: { matches: 0, goals: 0, assists: 0, cleanSheets: 0, titles: 0, ballonDors: 0, intlCaps: 0 },
      seasonStats: { matches: 0, goals: 0, assists: 0, cleanSheets: 0, ratings: [], titles: 0 },
      freeSkips: 3,
      pace: "ALL"
    };

    ensureClubRecord(club.name);
    if (club.rating >= 76 && [1, 9, 10].includes(jersey) && state.rep < 55) {
      state.rel.dt -= 8;
      toast("La #" + jersey + " tenía dueño pesado en " + club.name + " (-8 Relación DT).", "danger");
    } else {
      toast("¡Debut profesional en " + club.name + " con la #" + jersey + "!", "");
    }

    saveGame();
    activeTab = "match";
    showScreen("screen-game");
    renderAll();
  };

  function calcOVR() {
    var s = state.skills;
    var base = Math.round((s.vel + s.pot + s.tec + s.vis + s.tl) / 5);
    return Math.min(99, base + (state.bootsDurability > 0 ? state.bootsBonus : 0));
  }

  function calcLifestyle() {
    var sum = 0;
    state.ownedItems.forEach(function (id) {
      var it = LIFESTYLE_ITEMS.find(function (x) { return x.id === id; });
      if (it) sum += it.life;
    });
    return Math.min(100, sum);
  }

  function ensureClubRecord(clubName) {
    if (!state.clubHistory[clubName]) {
      state.clubHistory[clubName] = { seasons: 0, matches: 0, goals: 0, cleanSheets: 0, titles: 0, retiredNumber: null };
    }
    return state.clubHistory[clubName];
  }

  function getClubStatus(clubName) {
    var rec = ensureClubRecord(clubName);
    if (rec.retiredNumber) return "Leyenda Eterna (#" + rec.retiredNumber + " Retirada)";
    if (rec.seasons >= 5 || (rec.seasons >= 3 && rec.titles >= 2)) return "Ídolo del Club";
    if (rec.seasons >= 3 && state.rel.fans >= 70) return "Referente / Capitán";
    if (rec.seasons >= 2) return "Jugador Asentado";
    return "Recién Llegado";
  }

  function addTrophy(name, clubOrCountry) {
    state.trophies.push({ name: name, year: state.season, club: clubOrCountry, jersey: state.jersey });
    state.careerTotals.titles++;
    state.seasonStats.titles++;
    var rec = ensureClubRecord(state.club.name);
    rec.titles++;
  }

  // --- ACTUALIZAR HUD ---
  function updateHUD() {
    var ovr = calcOVR();
    document.getElementById("top-title").innerHTML =
      '<span class="jersey">#' + state.jersey + '</span>' + state.name + ' (' + state.age + 'a)';
    document.getElementById("top-sub").textContent =
      state.pos + ' • ' + state.club.name + ' (' + getClubStatus(state.club.name) + ') • Temp. ' + state.season;

    document.getElementById("v-eng").textContent = Math.round(state.energy) + "%";
    document.getElementById("v-cash").textContent = "$" + state.cash.toLocaleString();
    document.getElementById("v-ovr").textContent = ovr;

    document.getElementById("v-dt").textContent = Math.round(state.rel.dt) + "%";
    document.getElementById("b-dt").style.width = state.rel.dt + "%";
    document.getElementById("v-team").textContent = Math.round(state.rel.team) + "%";
    document.getElementById("b-team").style.width = state.rel.team + "%";
    document.getElementById("v-fans").textContent = Math.round(state.rel.fans) + "%";
    document.getElementById("b-fans").style.width = state.rel.fans + "%";
    document.getElementById("v-love").textContent = Math.round(state.rel.love) + "%";
    document.getElementById("b-love").style.width = state.rel.love + "%";
  }

  document.querySelectorAll(".tab").forEach(function (t) {
    t.onclick = function () {
      activeTab = t.getAttribute("data-tab");
      renderAll();
    };
  });

  function renderAll() {
    updateHUD();
    document.querySelectorAll(".tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-tab") === activeTab);
    });
    if (activeTab === "match") renderMatchTab();
    else if (activeTab === "train") renderTrainTab();
    else if (activeTab === "shop") renderShopTab();
    else if (activeTab === "casino") renderCasinoTab();
    else renderCoperoTab();
  }

  // =========================================================
  // TAB 1: PARTIDOS Y TEMPORADA
  // =========================================================
  function renderMatchTab() {
    var box = document.getElementById("tab-content");
    if (state.matchDay > state.totalMatches) {
      openEndOfSeason();
      return;
    }

    var isWorldClub = (state.season % 4 === 0 && state.matchDay === 9);
    var isContFinal = (!isWorldClub && state.matchDay === 9 && state.club.tier === 1);
    var isLeagueFinal = (!isWorldClub && !isContFinal && state.matchDay === 9);
    var isCup = (state.matchDay === 4 || state.matchDay === 7);
    var isIntl = (state.matchDay === 5 && state.rep >= 40);
    var isKey = isWorldClub || isContFinal || isLeagueFinal || isIntl || state.matchDay === 1;

    if ((state.pace === "KEY" && !isKey) || (state.pace === "YEAR" && !isWorldClub && !isContFinal && !isLeagueFinal)) {
      var r = CLUBS[Math.floor(Math.random() * CLUBS.length)];
      simulateQuickMatch(r.name, r.rating, null);
      renderMatchTab();
      return;
    }

    var compName = isWorldClub ? "🌍 FINAL MUNDIAL DE CLUBES"
      : (isContFinal ? (state.gender === "F" ? "🏆 FINAL LIBERTADORES FEMENINA" : "🏆 FINAL COPA CONTINENTAL")
      : (isLeagueFinal ? "🏅 FINAL DE LIGA / ASCENSO"
      : (isIntl ? (state.season % 4 === 0 ? "🌎 MUNDIAL DE SELECCIONES" : "🌎 ELIMINATORIAS / COPA SELECCIÓN")
      : (isCup ? "🏆 COPA NACIONAL" : "⚽ LIGA LOCAL"))));

    var rival = isWorldClub ? { name: "Campeón Europeo Élite", rating: 91 }
      : (isIntl ? { name: "Selección Potencia", rating: 84 }
      : CLUBS.filter(function (c) { return c.name !== state.club.name; })[Math.floor(Math.random() * (CLUBS.length - 1))]);

    var starter = state.rel.dt >= 35;
    var skipTxt = perks.saltear ? "⚡ Saltear Partido (VIP)" : "⏭️ Saltear (" + state.freeSkips + " gratis)";

    box.innerHTML =
      '<div style="display:flex; justify-content:space-between; margin-bottom:8px;">' +
      '<span class="pill">Fecha ' + state.matchDay + '/' + state.totalMatches + '</span>' +
      '<span class="pill gold">' + compName + '</span></div>' +
      '<p>Rival: <strong>' + rival.name + '</strong> (Nivel ' + rival.rating + ')<br>' +
      '<span class="small muted">' + (starter ? "✅ Vas de titular con la #" + state.jersey : "⚠️ Vas al banco (subí relación con el DT)") + '</span><br>' +
      '<span class="small muted">Botines/Guantes: ' + (state.bootsDurability > 0 ? state.bootsDurability + " partidos restantes" : "❌ Gastados (comprá en Tienda)") + '</span></p>' +
      '<button type="button" class="btn btn-primary" id="btn-play">▶️ Jugar Partido</button>' +
      '<button type="button" class="btn" id="btn-skip"' + ((!perks.saltear && state.freeSkips <= 0) ? " disabled" : "") + '>' + skipTxt + '</button>' +
      '<button type="button" class="btn" id="btn-rest">🥤 Descansar / Recuperar Energía (+18%)</button>';

    document.getElementById("btn-play").onclick = function () {
      hideToast();
      startInteractiveMatch(rival.name, rival.rating, compName, isWorldClub || isContFinal || isLeagueFinal || (isIntl && state.season % 4 === 0), isIntl);
    };
    document.getElementById("btn-skip").onclick = function () {
      if (!perks.saltear) state.freeSkips--;
      simulateQuickMatch(rival.name, rival.rating, (isWorldClub || isContFinal || isLeagueFinal) ? compName : null);
      toast("Partido simulado.", "");
      saveGame();
      renderAll();
    };
    document.getElementById("btn-rest").onclick = function () {
      state.energy = clamp(state.energy + 18, 0, 100);
      saveGame();
      updateHUD();
      toast("🥤 Recuperaste +18% de energía.", "");
    };
  }

  function simulateQuickMatch(rivalName, rivalRating, trophyIfWin) {
    var ovr = calcOVR();
    var myG = Math.random() < ((state.club.rating + ovr) / 230) ? (Math.random() < 0.35 ? 2 : 1) : 0;
    var oppG = Math.random() < (rivalRating / 145) ? 1 : 0;
    var rec = ensureClubRecord(state.club.name);
    rec.matches++;
    state.careerTotals.matches++;
    state.seasonStats.matches++;
    if (state.pos !== "ARQ" && myG > 0) { state.seasonStats.goals++; state.careerTotals.goals++; rec.goals++; }
    if (state.pos === "ARQ" && oppG === 0) { state.seasonStats.cleanSheets++; state.careerTotals.cleanSheets++; rec.cleanSheets++; }
    if (trophyIfWin && myG > oppG) {
      addTrophy(trophyIfWin.replace(/^[^\w]+/, ""), state.club.name);
      state.rep = clamp(state.rep + 12, 0, 100);
    }
    state.seasonStats.ratings.push(6.8);
    state.energy = clamp(state.energy - 8, 10, 100);
    payMatchWages(myG > 0 ? 1 : 0);
    if (state.bootsDurability > 0) state.bootsDurability--;
    state.matchDay++;
  }

  function payMatchWages(goalsOrSaves) {
    var spPay = state.sponsor ? (state.sponsor.pay + state.sponsor.bonus * goalsOrSaves) : 0;
    state.cash += state.club.wage + spPay;
  }

  // --- PARTIDO EN ETAPA 1 (En Etapa 2 se reemplaza por el Motor Canvas 2D completo) ---
  function startInteractiveMatch(rivalName, rivalRating, compName, isTitle, isIntl) {
    var ovr = calcOVR();
    var chances =
