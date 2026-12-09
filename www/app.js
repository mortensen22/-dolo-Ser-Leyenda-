(function () {
  var D = window.GAME_DATA;
  var G = window.GAME_MODES;
  var SAVE_KEY = "idolo_leyenda_v10_save";
  var HOF_KEY = "idolo_leyenda_v10_hof";
  var mem = {};

  function getStore(k) { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } }
  function setStore(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch (e) {} }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  var perks = { sinAds: false, saltear: false, elegirClub: false, restVip: false, goldenBoots: false };
  var state = null;
  var activeTab = "match";
  var shopSub = "botines";
  var vitrinaSub = "trofeos";
  var statFilter = "ALL";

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
  function closeModal() { document.getElementById("modal-overlay").classList.add("hidden"); }

  function saveGame() { if (state) setStore(SAVE_KEY, JSON.stringify({ state: state, perks: perks })); }
  function loadSaved() { try { var r = getStore(SAVE_KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; } }

  var clubSel = document.getElementById("inp-club");
  D.CLUBS.forEach(function (c, idx) {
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
    } else btnCont.classList.add("hidden");
    document.getElementById("vip-club-wrap").classList.toggle("hidden", !perks.elegirClub);
  }

  document.getElementById("btn-home").onclick = function () {
    hideToast();
    document.getElementById("top-title").textContent = "ÍDOLO: SER LEYENDA";
    document.getElementById("top-sub").textContent = "Carrera Futbolística";
    refreshMenu();
    showScreen("screen-menu");
  };

  function openVip() { hideToast(); renderVip(); showScreen("screen-vip"); }
  document.getElementById("btn-vip-open").onclick = openVip;
  document.getElementById("btn-menu-vip").onclick = openVip;
  document.getElementById("btn-vip-close").onclick = function () {
    if (state && state.active) { showScreen("screen-game"); renderAll(); }
    else { refreshMenu(); showScreen("screen-menu"); }
  };

  function renderVip() {
    var items = [
      { k: "restVip", txt: "🛌 Descanso VIP (1 vez por partido) ($0.99)" },
      { k: "saltear", txt: "⚡ Salteo Ilimitado de Partidos ($1.99)" },
      { k: "elegirClub", txt: "🎯 Elegir Club Inicial y Destinos ($1.99)" },
      { k: "sinAds", txt: "🚫 Eliminar Publicidad ($1.49)" }
    ];
    var box = document.getElementById("vip-list");
    box.innerHTML = items.map(function (it) {
      return '<button type="button" class="btn-3d" data-vip="' + it.k + '">' + (perks[it.k] ? "✅ " : "🔒 ") + it.txt + '</button>';
    }).join("") + '<button type="button" class="btn-3d gold" id="btn-vip-all">👑 Pack Leyenda Total ($3.99) — Activar Todo</button>';

    box.querySelectorAll("[data-vip]").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-vip");
        perks[k] = !perks[k];
        saveGame(); renderVip(); refreshMenu();
      };
    });
    document.getElementById("btn-vip-all").onclick = function () {
      perks.sinAds = perks.saltear = perks.elegirClub = perks.restVip = true;
      saveGame(); renderVip(); refreshMenu();
      toast("👑 ¡Pack Leyenda Total activado!", "gold");
    };
  }

  document.getElementById("btn-new").onclick = function () { hideToast(); refreshMenu(); showScreen("screen-create"); };
  document.getElementById("btn-create-back").onclick = function () { refreshMenu(); showScreen("screen-menu"); };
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
    el.innerHTML = hof.length
      ? hof.map(function (h) {
          return '<div class="line"><strong>#' + h.jersey + ' ' + h.name + '</strong> (' + h.pos + ')<br>' +
            '<span class="small gold">Ídolo en: ' + h.idolClub + ' • Títulos: ' + h.titles + ' • Valor Máx: ' + h.maxVal + '</span></div>';
        }).join("")
      : '<p class="muted small">Aún no hay leyendas retiradas.</p>';
    showScreen("screen-hof");
  };
  document.getElementById("btn-hof-back").onclick = function () { showScreen("screen-menu"); };

  document.getElementById("btn-start").onclick = function () {
    var idx = perks.elegirClub ? parseInt(clubSel.value, 10) : Math.floor(Math.random() * 3);
    var club = D.CLUBS[idx] || D.CLUBS[0];
    var jersey = clamp(parseInt(document.getElementById("inp-num").value, 10) || 9, 1, 99);

    state = {
      active: true,
      gender: document.getElementById("inp-gender").value,
      name: (document.getElementById("inp-name").value || "Jugador").trim(),
      country: document.getElementById("inp-country").value,
      pos: document.getElementById("inp-pos").value,
      jersey: jersey,
      age: 17,
      season: 1,
      matchDay: 1,
      totalMatches: 8,
      cash: 1200,
      energy: 100,
      rep: perks.elegirClub ? club.repReq : 10,
      rel: { dt: 55, team: 60, fans: 25, love: 50 },
      skills: { vel: 58, pot: 58, tec: 58, vis: 58, tl: 56 },
      boots: { id: "b1", name: "Clásicos Cuero Negro", dur: 10, bonus: { vel: 1 } },
      ownedItems: [],
      agentId: "none",
      sponsor: null,
      club: club,
      idolPoints: 8,
      matchLimits: { trains: 0, relDone: false, vipRestDone: false },
      trophies: [],
      records: [], // { season, club, matches, goals, assists, cleanSheets, titles }
      freeSkips: 3
    };

    ensureSeasonRecord();
    saveGame();
    activeTab = "match";
    showScreen("screen-game");
    renderAll();
    toast("✍️ ¡Debut profesional en " + club.name + " con la #" + jersey + "!", "");
  };

  function getEffectiveSkills() {
    var res = Object.assign({}, state.skills);
    if (state.boots && state.boots.dur > 0 && state.boots.bonus) {
      Object.keys(state.boots.bonus).forEach(function (k) {
        res[k] = Math.min(99, res[k] + state.boots.bonus[k]);
      });
    }
    return res;
  }

  function calcOVR() {
    var s = getEffectiveSkills();
    return Math.round((s.vel + s.pot + s.tec + s.vis + s.tl) / 5);
  }

  function calcMarketValue() {
    var ovr = calcOVR();
    var ageFactor = state.age <= 24 ? 1.35 : (state.age <= 29 ? 1.15 : (state.age <= 33 ? 0.75 : 0.4));
    var base = Math.pow(Math.max(1, ovr - 50), 2.35) * 4500 * ageFactor * (1 + state.rep / 120);
    if (base >= 1000000) return "$" + (base / 1000000).toFixed(1) + "M";
    return "$" + Math.round(base / 1000) + "K";
  }

  function getIdolStatus() {
    var pts = clamp(state.idolPoints, 0, 100);
    var cur = D.IDOL_RANKS[0];
    var idx = 0;
    D.IDOL_RANKS.forEach(function (r, i) { if (pts >= r.min) { cur = r; idx = i; } });
    return { name: cur.name, step: idx + 1, pts: Math.round(pts) };
  }

  function calcLifestyle() {
    var sum = 0;
    state.ownedItems.forEach(function (id) {
      var it = D.LIFESTYLE.find(function (x) { return x.id === id; });
      if (it) sum += it.life;
    });
    return Math.min(100, sum);
  }

  function getAgent() { return D.AGENTS.find(function (a) { return a.id === state.agentId; }) || D.AGENTS[0]; }

  function ensureSeasonRecord() {
    var rec = state.records.find(function (r) { return r.season === state.season && r.club === state.club.name; });
    if (!rec) {
      rec = { season: state.season, club: state.club.name, matches: 0, goals: 0, assists: 0, cleanSheets: 0, titles: 0 };
      state.records.push(rec);
    }
    return rec;
  }

  function updateHUD() {
    var idol = getIdolStatus();
    document.getElementById("top-title").innerHTML =
      '<span class="jersey">#' + state.jersey + '</span>' + state.name + ' (' + state.age + 'a)';
    document.getElementById("top-sub").textContent =
      state.pos + ' • ' + state.club.name + ' • Temp. ' + state.season;

    document.getElementById("v-eng").textContent = Math.round(state.energy) + "%";
    document.getElementById("v-cash").textContent = "$" + state.cash.toLocaleString();
    document.getElementById("v-ovr").textContent = calcOVR();
    document.getElementById("v-val").textContent = calcMarketValue();

    document.getElementById("v-idol-rank").textContent = idol.name;
    document.getElementById("v-idol-pts").textContent = idol.pts + " / 100 pts";
    var stepsHtml = "";
    for (var i = 1; i <= 6; i++) stepsHtml += '<div class="idol-seg' + (i <= idol.step ? " on" : "") + '"></div>';
    document.getElementById("idol-steps").innerHTML = stepsHtml;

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
    t.onclick = function () { activeTab = t.getAttribute("data-tab"); renderAll(); };
  });

  function renderAll() {
    updateHUD();
    document.querySelectorAll(".tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-tab") === activeTab);
    });
    if (activeTab === "match") renderMatchTab();
    else if (activeTab === "train") renderTrainTab();
    else if (activeTab === "rel") renderRelTab();
    else if (activeTab === "shop") renderShopTab();
    else if (activeTab === "casino") renderCasinoTab();
    else renderVitrinaTab();
  }

  // =========================================================
  // 1. PARTIDOS Y ENERGÍA
  // =========================================================
  function renderMatchTab() {
    var box = document.getElementById("tab-content");
    if (state.matchDay > state.totalMatches) { openEndOfSeason(); return; }

    var isFinal = state.matchDay === state.totalMatches;
    var isCup = state.matchDay === 4 || state.matchDay === 6;
    var comp = isFinal ? (state.club.tier === 1 ? "🏆 FINAL COPA CONTINENTAL" : "🏅 FINAL POR EL ASCENSO")
      : (isCup ? "🏆 COPA NACIONAL" : "⚽ LIGA OFICIAL");

    var rivals = D.CLUBS.filter(function (c) { return c.name !== state.club.name; });
    var rival = rivals[Math.floor(Math.random() * rivals.length)];
    var idol = getIdolStatus();
    var starter = idol.step >= 2 || state.rel.dt >= 40;

    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;margin-bottom:8px;">' +
      '<span class="pill">Fecha ' + state.matchDay + '/' + state.totalMatches + '</span>' +
      '<span class="pill gold">' + comp + '</span></div>' +
      '<p>Rival: <strong>' + rival.name + '</strong> (Nivel ' + rival.rating + ')<br>' +
      '<span class="small muted">' + (starter ? "✅ Titular confirmado con la #" + state.jersey : "⚠️ Suplente (subí vínculo con DT o estatus)") + '</span><br>' +
      '<span class="small muted">Botines: ' + (state.boots && state.boots.dur > 0 ? state.boots.name + " (" + state.boots.dur + " part.)" : "❌ Sin botines activos") + '</span></p>' +
      '<button type="button" class="btn-3d green" id="btn-play">⚽ Jugar Partido 2D</button>' +
      '<button type="button" class="btn-3d" id="btn-skip"' + ((!perks.saltear && state.freeSkips <= 0) ? " disabled" : "") + '>' +
      (perks.saltear ? "⚡ Simular Partido (VIP)" : "⏭️ Simular (" + state.freeSkips + " gratis)") + '</button>' +
      '<div class="line"><span class="small gold">⚡ Recuperar Energía antes del partido</span>' +
      '<button type="button" class="btn-3d" id="btn-rest-vip"' + ((!perks.restVip || state.matchLimits.vipRestDone) ? " disabled" : "") + '>' +
      (perks.restVip ? (state.matchLimits.vipRestDone ? "✅ Descanso VIP usado este partido" : "🛌 Descanso VIP (+35% Energía • 1/partido)") : "🔒 Descanso VIP (Activá en Tienda VIP)") + '</button>' +
      '<button type="button" class="btn-3d primary" id="btn-drink-cash">🥤 Bebida Energética Pro ($350 → +30% Energía)</button>' +
      '<button type="button" class="btn-3d gold" id="btn-drink-100">⚡ Bebida Ultra 100% ($0.10 → Energía al 100%)</button></div>';

    document.getElementById("btn-play").onclick = function () {
      hideToast();
      G.playMatch2D({
        pos: state.pos,
        starter: starter,
        clubName: state.club.name,
        rivalName: rival.name,
        rivalRating: rival.rating,
        skills: getEffectiveSkills(),
        openModal: openModal,
        closeModal: closeModal
      }, function (res) {
        applyMatchResult(rival.name, comp, isFinal, res.myGoals, res.oppGoals, res.heroPts);
      });
    };

    document.getElementById("btn-skip").onclick = function () {
      if (!perks.saltear) state.freeSkips--;
      var myG = Math.random() < 0.55 ? 1 : 0;
      var oppG = Math.random() < 0.45 ? 1 : 0;
      applyMatchResult(rival.name, comp, isFinal, myG, oppG, myG > 0 ? 1 : 0);
    };

    document.getElementById("btn-rest-vip").onclick = function () {
      state.energy = clamp(state.energy + 35, 0, 100);
      state.matchLimits.vipRestDone = true;
      saveGame(); renderAll();
      toast("🛌 Descanso VIP aplicado (+35% energía).", "");
    };

    document.getElementById("btn-drink-cash").onclick = function () {
      if (state.cash < 350) { toast("❌ Necesitás $350.", "danger"); return; }
      state.cash -= 350;
      state.energy = clamp(state.energy + 30, 0, 100);
      saveGame(); renderAll();
      toast("🥤 Tomaste bebida energética (+30%).", "");
    };

    document.getElementById("btn-drink-100").onclick = function () {
      state.energy = 100;
      saveGame(); renderAll();
      toast("⚡ ¡Energía restaurada al 100% ($0.10)!", "gold");
    };
  }

  function applyMatchResult(rivalName, comp, isFinal, myGoals, oppGoals, heroPts) {
    if (isFinal && myGoals === oppGoals) {
      if (Math.random() < 0.55) myGoals++; else oppGoals++;
    }
    var rec = ensureSeasonRecord();
    rec.matches++;
    if (state.pos !== "ARQ") rec.goals += myGoals;
    else if (oppGoals === 0) rec.cleanSheets++;

    var won = myGoals > oppGoals;
    if (won) {
      state.rel.dt = clamp(state.rel.dt + 4, 0, 100);
      state.rel.fans = clamp(state.rel.fans + 5, 0, 100);
      state.idolPoints = clamp(state.idolPoints + 4 + heroPts * 2, 0, 100);
      state.rep = clamp(state.rep + 4, 0, 100);
      if (isFinal) {
        rec.titles++;
        state.trophies.push({ name: comp.replace(/^[^\w]+/, ""), season: state.season, club: state.club.name });
        state.idolPoints = clamp(state.idolPoints + 12, 0, 100);
        toast("🏆 ¡CAMPEÓN! Ganaste " + comp, "gold");
      } else {
        toast("🎉 Victoria " + myGoals + "-" + oppGoals + " ante " + rivalName, "");
      }
    } else {
      state.rel.dt = clamp(state.rel.dt - 2, 0, 100);
      state.idolPoints = clamp(state.idolPoints + heroPts * 2 - 1, 0, 100);
      toast("Resultado final: " + myGoals + "-" + oppGoals + " vs " + rivalName, "danger");
    }

    var ag = getAgent();
    var spPay = state.sponsor ? Math.round((state.sponsor.pay + state.sponsor.bonus * heroPts) * ag.sponsorMult) : 0;
    var gross = state.club.wage + spPay;
    var net = Math.round(gross * (1 - ag.cut));
    state.cash += net;

    state.energy = clamp(state.energy - 16, 5, 100);
    if (state.boots && state.boots.dur > 0) state.boots.dur--;
    state.matchDay++;
    state.matchLimits = { trains: 0, relDone: false, vipRestDone: false };
    saveGame();
    renderAll();
  }

  // =========================================================
  // 2. ENTRENAR (MINIJUEGO POR HABILIDAD, 33% ENERGÍA, MÁX 2/PARTIDO)
  // =========================================================
  function renderTrainTab() {
    var box = document.getElementById("tab-content");
    var eff = getEffectiveSkills();
    var left = 2 - state.matchLimits.trains;
    var list = [
      { k: "vel", n: "⚡ Velocidad y Reflejos" },
      { k: "pot", n: "💥 Potencia de Disparo" },
      { k: "tec", n: "🎯 Técnica y Rosca" },
      { k: "vis", n: "🧠 Visión y Colocación" },
      { k: "tl", n: "📐 Pelota Parada" }
    ];

    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;margin-bottom:6px;">' +
      '<span class="pill">Sesiones disp.: ' + left + ' / 2</span>' +
      '<span class="pill gold">Costo: 33% Energía</span></div>' +
      list.map(function (s) {
        var bonusTxt = eff[s.k] > state.skills[s.k] ? ' <span class="gold">(+' + (eff[s.k] - state.skills[s.k]) + ' botines)</span>' : '';
        return '<button type="button" class="btn-3d" data-sk="' + s.k + '" data-sn="' + s.n + '"' + (left <= 0 ? " disabled" : "") + '>' +
          s.n + ': <strong>' + state.skills[s.k] + '</strong>' + bonusTxt + '</button>';
      }).join("");

    box.querySelectorAll("[data-sk]").forEach(function (b) {
      b.onclick = function () {
        if (state.matchLimits.trains >= 2) { toast("⚠️ Máximo 2 entrenamientos por partido.", "danger"); return; }
        if (state.energy < 33) { toast("⚠️ Necesitás al menos 33% de energía.", "danger"); return; }
        var k = b.getAttribute("data-sk");
        var sn = b.getAttribute("data-sn");
        G.playTrainMini(sn, openModal, closeModal, function (gain) {
          state.skills[k] = Math.min(99, state.skills[k] + gain);
          state.energy = clamp(state.energy - 33, 0, 100);
          state.matchLimits.trains++;
          saveGame(); renderAll();
          toast("💪 +" + gain + " en " + sn + "!", "");
        });
      };
    });
  }

  // =========================================================
  // 3. VÍNCULOS (MINIJUEGO PARA LOS 4 STATUS, MÁX 1 POR PARTIDO)
  // =========================================================
  function renderRelTab() {
    var box = document.getElementById("tab-content");
    var done = state.matchLimits.relDone;
    var targets = [
      { k: "dt", n: "👔 Charla Táctica con el DT" },
      { k: "team", n: "🤝 Asado con el Plantel" },
      { k: "fans", n: "📣 Firma de Autógrafos con Hinchada" },
      { k: "love", n: "❤️ Salida Romántica con Pareja" }
    ];
    box.innerHTML =
      '<p class="small muted">Mejorá un vínculo mediante minijuego (límite: <strong>1 por partido</strong>).</p>' +
      targets.map(function (t) {
        return '<button type="button" class="btn-3d' + (done ? "" : " primary") + '" data-rel="' + t.k + '" data-rn="' + t.n + '"' + (done ? " disabled" : "") + '>' +
          (done ? "✅ Ya realizaste actividad este partido" : t.n) + '</button>';
      }).join("");

    box.querySelectorAll("[data-rel]").forEach(function (b) {
      b.onclick = function () {
        if (state.matchLimits.relDone) return;
        var k = b.getAttribute("data-rel");
        var rn = b.getAttribute("data-rn");
        G.playRelMini(rn, openModal, closeModal, function (pts) {
          state.rel[k] = clamp(state.rel[k] + pts, 0, 100);
          if (k === "fans" || k === "dt") state.idolPoints = clamp(state.idolPoints + 2, 0, 100);
          state.matchLimits.relDone = true;
          saveGame(); renderAll();
          toast("💬 Vínculo mejorado (+" + pts + "%).", "");
        });
      };
    });
  }

  // =========================================================
  // 4. TIENDA (BOTINES CON FOTOS/SKILLS, BIENES, AGENTES Y SPONSORS)
  // =========================================================
  function renderShopTab() {
    var box = document.getElementById("tab-content");
    var life = calcLifestyle();
    var ag = getAgent();
    var html =
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;">' +
      '<button type="button" class="tab' + (shopSub === "botines" ? " active" : "") + '" id="s-bot">👟 Botines</button>' +
      '<button type="button" class="tab' + (shopSub === "bienes" ? " active" : "") + '" id="s-bie">🏠 Bienes</button>' +
      '<button type="button" class="tab' + (shopSub === "agente" ? " active" : "") + '" id="s-age">💼 Agente</button>' +
      '<button type="button" class="tab' + (shopSub === "sponsor" ? " active" : "") + '" id="s-spo">🤝 Marca</button></div>';

    if (shopSub === "botines") {
      html += D.BOOTS.map(function (bt) {
        var active = state.boots && state.boots.id === bt.id && state.boots.dur > 0;
        var btnLbl = active ? "✅ Equipados (" + state.boots.dur + "p)" : (bt.paid ? "👑 Comprar (" + bt.realPrice + ")" : "🛒 $" + bt.price.toLocaleString());
        return '<div class="item-card">' +
          '<div class="item-art">' + D.artSVG("boot", bt.color, bt.stripe) + '</div>' +
          '<div class="item-info"><strong>' + bt.name + '</strong><br><span class="gold">' + bt.desc + '</span> • ' + bt.dur + ' part.' +
          '<button type="button" class="btn-3d mini' + (bt.paid ? " gold" : " primary") + '" data-bt="' + bt.id + '">' + btnLbl + '</button></div></div>';
      }).join("");
    } else if (shopSub === "bienes") {
      html += '<p class="small muted">Nivel de Vida actual: <strong class="gold">' + life + '%</strong></p>' +
        D.LIFESTYLE.map(function (it) {
          var owned = state.ownedItems.includes(it.id);
          return '<div class="item-card">' +
            '<div class="item-art">' + D.artSVG(it.kind, it.color) + '</div>' +
            '<div class="item-info"><strong>' + it.name + '</strong><br><span class="muted">+' + it.life + '% Vida</span>' +
            '<button type="button" class="btn-3d mini" data-buy="' + it.id + '"' + (owned ? " disabled" : "") + '>' +
            (owned ? "✅ Comprado" : "🛒 $" + it.price.toLocaleString()) + '</button></div></div>';
        }).join("");
    } else if (shopSub === "agente") {
      html += '<p class="small muted">Agente actual: <strong class="gold">' + ag.name + '</strong></p>' +
        D.AGENTS.map(function (a) {
          var cur = state.agentId === a.id;
          return '<div class="line"><strong>' + a.name + '</strong><br><span class="small muted">' + a.desc + '</span>' +
            '<button type="button" class="btn-3d' + (cur ? " green" : "") + '" data-ag="' + a.id + '"' + (cur ? " disabled" : "") + '>' +
            (cur ? "✅ Contratado" : "✍️ Contratar ($" + a.fee.toLocaleString() + ")") + '</button></div>';
        }).join("");
    } else {
      html += '<p class="small muted">Sponsor: <strong>' + (state.sponsor ? state.sponsor.name : "Ninguno") + '</strong> (Bono Agente: x' + ag.sponsorMult + ')</p>' +
        D.SPONSORS.map(function (sp, idx) {
          var ok = state.rel.fans >= sp.fansReq && life >= sp.lifeReq;
          return '<button type="button" class="btn-3d" data-sp="' + idx + '"' + (!ok ? " disabled" : "") + '>' +
            (ok ? "✍️ " : "🔒 ") + sp.name + ' (+$' + Math.round(sp.pay * ag.sponsorMult) + '/part • Req: ' + sp.fansReq + '% Hinchada, ' + sp.lifeReq + '% Vida)</button>';
        }).join("");
    }

    box.innerHTML = html;
    document.getElementById("s-bot").onclick = function () { shopSub = "botines"; renderShopTab(); };
    document.getElementById("s-bie").onclick = function () { shopSub = "bienes"; renderShopTab(); };
    document.getElementById("s-age").onclick = function () { shopSub = "agente"; renderShopTab(); };
    document.getElementById("s-spo").onclick = function () { shopSub = "sponsor"; renderShopTab(); };

    box.querySelectorAll("[data-bt]").forEach(function (b) {
      b.onclick = function () {
        var bt = D.BOOTS.find(function (x) { return x.id === b.getAttribute("data-bt"); });
        if (!bt) return;
        if (!bt.paid && state.cash < bt.price) { toast("❌ No te alcanza la plata.", "danger"); return; }
        if (!bt.paid) state.cash -= bt.price;
        state.boots = { id: bt.id, name: bt.name, dur: bt.dur, bonus: bt.bonus };
        saveGame(); renderAll();
        toast("👟 Equipaste: " + bt.name, "gold");
      };
    });

    box.querySelectorAll("[data-buy]").forEach(function (b) {
      b.onclick = function () {
        var it = D.LIFESTYLE.find(function (x) { return x.id === b.getAttribute("data-buy"); });
        if (!it || state.cash < it.price) { toast("❌ No te alcanza.", "danger"); return; }
        state.cash -= it.price;
        state.ownedItems.push(it.id);
        state.rel.love = clamp(state.rel.love + 8, 0, 100);
        saveGame(); renderAll();
        toast("🎉 Adquiriste: " + it.name, "gold");
      };
    });

    box.querySelectorAll("[data-ag]").forEach(function (b) {
      b.onclick = function () {
        var a = D.AGENTS.find(function (x) { return x.id === b.getAttribute("data-ag"); });
        if (!a || state.cash < a.fee) { toast("❌ Necesitás $" + a.fee.toLocaleString(), "danger"); return; }
        state.cash -= a.fee;
        state.agentId = a.id;
        saveGame(); renderAll();
        toast("💼 Contrataste a " + a.name, "gold");
      };
    });

    box.querySelectorAll("[data-sp]").forEach(function (b) {
      b.onclick = function () {
        state.sponsor = D.SPONSORS[parseInt(b.getAttribute("data-sp"), 10)];
        saveGame(); renderAll();
        toast("🤝 Nuevo sponsor: " + state.sponsor.name, "gold");
      };
    });
  }

  // =========================================================
  // 5. CASINO CON MINIJUEGOS JUGABLES
  // =========================================================
  function renderCasinoTab() {
    var box = document.getElementById("tab-content");
    box.innerHTML =
      '<p class="small muted">Elegí una mesa para jugar el desafío y duplicar tu apuesta:</p>' +
      '<button type="button" class="btn-3d primary" data-cm="cards" data-bet="500">🃏 Mesa Carta Mayor/Menor ($500)</button>' +
      '<button type="button" class="btn-3d green" data-cm="penalty" data-bet="1500">⚽ Desafío Penal de Oro ($1.500)</button>' +
      '<button type="button" class="btn-3d gold" data-cm="cards" data-bet="5000">💎 Mesa High Roller Cartas ($5.000)</button>';

    box.querySelectorAll("[data-cm]").forEach(function (b) {
      b.onclick = function () {
        var bet = parseInt(b.getAttribute("data-bet"), 10);
        if (state.cash < bet) { toast("❌ No tenés saldo suficiente.", "danger"); return; }
        G.playCasinoMini(b.getAttribute("data-cm"), bet, openModal, closeModal, function (win, detail) {
          if (win) {
            state.cash += bet;
            toast("💰 ¡GANASTE +$" + bet.toLocaleString() + "! (" + detail + ")", "gold");
          } else {
            state.cash -= bet;
            state.rel.love = clamp(state.rel.love - 4, 0, 100);
            toast("📉 Perdiste $" + bet.toLocaleString() + " (" + detail + ")", "danger");
          }
          saveGame(); updateHUD();
        });
      };
    });
  }

  // =========================================================
  // 6. VITRINA (2 SOLAPAS: TROFEOS Y ESTADÍSTICAS POR CLUB/AÑO/GENERAL)
  // =========================================================
  function renderVitrinaTab() {
    var box = document.getElementById("tab-content");
    var html =
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px;">' +
      '<button type="button" class="tab' + (vitrinaSub === "trofeos" ? " active" : "") + '" id="v-tro">🏆 Trofeos (' + state.trophies.length + ')</button>' +
      '<button type="button" class="tab' + (vitrinaSub === "stats" ? " active" : "") + '" id="v-sta">📊 Estadísticas</button></div>';

    if (vitrinaSub === "trofeos") {
      html += state.trophies.length
        ? state.trophies.map(function (t) {
            return '<div class="line">🏆 <strong>' + t.name + '</strong><br><span class="small gold">Temporada ' + t.season + ' • ' + t.club + '</span></div>';
          }).join("")
        : '<p class="small muted">Todavía no levantaste copas oficiales.</p>';
    } else {
      var clubs = [];
      state.records.forEach(function (r) { if (!clubs.includes(r.club)) clubs.push(r.club); });

      html += '<select id="sel-stat-filter" class="inp-3d" style="margin-bottom:8px;">' +
        '<option value="ALL"' + (statFilter === "ALL" ? " selected" : "") + '>🌐 Carrera Completa (General)</option>' +
        clubs.map(function (c) {
          return '<option value="CLUB:' + c + '"' + (statFilter === "CLUB:" + c ? " selected" : "") + '>🏟️ Club: ' + c + '</option>';
        }).join("") +
        state.records.map(function (r) {
          var key = "YEAR:" + r.season;
          return '<option value="' + key + '"' + (statFilter === key ? " selected" : "") + '>📅 Año / Temp. ' + r.season + ' (' + r.club + ')</option>';
        }).join("") + '</select>';

      var filtered = state.records.filter(function (r) {
        if (statFilter === "ALL") return true;
        if (statFilter.indexOf("CLUB:") === 0) return r.club === statFilter.slice(5);
        if (statFilter.indexOf("YEAR:") === 0) return r.season === parseInt(statFilter.slice(5), 10);
        return true;
      });

      var tot = { m: 0, g: 0, cs: 0, t: 0 };
      filtered.forEach(function (r) { tot.m += r.matches; tot.g += r.goals; tot.cs += r.cleanSheets; tot.t += r.titles; });

      html += '<div class="line">' +
        '<p class="small">⚽ Partidos jugados: <strong>' + tot.m + '</strong></p>' +
        '<p class="small">🥅 Goles convertidos: <strong>' + tot.g + '</strong></p>' +
        '<p class="small">🧤 Vallas invictas: <strong>' + tot.cs + '</strong></p>' +
        '<p class="small">🏆 Títulos ganados: <strong class="gold">' + tot.t + '</strong></p>' +
        '<p class="small">💎 Valor de mercado: <strong class="gold">' + calcMarketValue() + '</strong></p></div>';
    }

    if (state.age >= 33) {
      html += '<button type="button" class="btn-3d danger" id="btn-retire">🏁 Retirarse como Leyenda</button>';
    }

    box.innerHTML = html;
    document.getElementById("v-tro").onclick = function () { vitrinaSub = "trofeos"; renderVitrinaTab(); };
    document.getElementById("v-sta").onclick = function () { vitrinaSub = "stats"; renderVitrinaTab(); };
    if (document.getElementById("sel-stat-filter")) {
      document.getElementById("sel-stat-filter").onchange = function () { statFilter = this.value; renderVitrinaTab(); };
    }
    if (document.getElementById("btn-retire")) {
      document.getElementById("btn-retire").onclick = retirePlayer;
    }
  }

  // =========================================================
  // FIN DE TEMPORADA Y OFERTAS (CON BONO DE REPRESENTANTE)
  // =========================================================
  function openEndOfSeason() {
    var ag = getAgent();
    var effRep = state.rep + ag.offerBonus;
    var offers = D.CLUBS.filter(function (c) {
      return c.name !== state.club.name && (perks.elegirClub || effRep >= c.repReq);
    }).slice(-4);

    openModal(
      '<h3>📅 Fin de Temporada ' + state.season + ' (' + state.age + ' años)</h3>' +
      '<p class="small">Valor de ficha: <strong class="gold">' + calcMarketValue() + '</strong> • Estatus: <strong>' + getIdolStatus().name + '</strong></p>' +
      '<button type="button" class="btn-3d green" id="btn-stay">✍️ Renovar en ' + state.club.name + '</button>' +
      offers.map(function (c, i) {
        return '<button type="button" class="btn-3d" data-of="' + i + '">✈️ Fichar por ' + c.name + ' ($' + c.wage.toLocaleString() + '/part)</button>';
      }).join("")
    );

    function advance(newClub) {
      if (newClub) {
        state.club = newClub;
        state.idolPoints = 15;
      } else {
        state.idolPoints = clamp(state.idolPoints + 8, 0, 100);
      }
      state.age++;
      state.season++;
      state.matchDay = 1;
      state.freeSkips = 3;
      state.energy = 100;
      state.matchLimits = { trains: 0, relDone: false, vipRestDone: false };
      ensureSeasonRecord();
      closeModal();
      saveGame();
      renderAll();
    }

    document.getElementById("btn-stay").onclick = function () { advance(null); };
    document.querySelectorAll("[data-of]").forEach(function (b) {
      b.onclick = function () { advance(offers[parseInt(b.getAttribute("data-of"), 10)]); };
    });
  }

  function retirePlayer() {
    var hof = JSON.parse(getStore(HOF_KEY) || "[]");
    hof.unshift({
      name: state.name,
      pos: state.pos,
      jersey: state.jersey,
      idolClub: state.club.name,
      titles: state.trophies.length,
      maxVal: calcMarketValue()
    });
    setStore(HOF_KEY, JSON.stringify(hof));
    state.active = false;
    saveGame();
    document.getElementById("btn-hof").click();
  }

  refreshMenu();
})();
