window.GAME_MODES = {
  // =========================================================
  // 1. MOTOR DE PARTIDO 2D (JUGADOR DE CAMPO Y ARQUERO)
  // =========================================================
  playMatch2D: function (opts, onComplete) {
    var isGK = opts.pos === "ARQ";
    var chances = opts.starter ? 4 : 2;
    var step = 0, myGoals = 0, oppGoals = 0, heroPts = 0;

    opts.openModal(
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
      '<span class="pill" id="m2d-min">Min 10\'</span>' +
      '<span class="pill gold" id="m2d-score">' + opts.clubName + ' 0 - 0 ' + opts.rivalName + '</span></div>' +
      '<p class="small" id="m2d-hint" style="margin:4px 0 8px;text-align:center;"></p>' +
      '<canvas id="m2d-canvas" class="game-canvas" width="360" height="420"></canvas>' +
      '<p class="small muted" style="text-align:center;margin:6px 0 0;">' +
      (isGK ? 'Deslizá el dedo hacia donde va la pelota para atajar' : 'Arrastrá desde la pelota hacia el arco (curvá para darle rosca)') + '</p>'
    );

    var cv = document.getElementById("m2d-canvas");
    var ctx = cv.getContext("2d");
    var animId = null;

    function nextTurn() {
      if (step >= chances) {
        cancelAnimationFrame(animId);
        opts.closeModal();
        onComplete({ myGoals: myGoals, oppGoals: oppGoals, heroPts: heroPts });
        return;
      }
      var min = Math.round(14 + step * (74 / chances));
      document.getElementById("m2d-min").textContent = "Min " + min + "'";
      document.getElementById("m2d-score").textContent = opts.clubName + " " + myGoals + " - " + oppGoals + " " + opts.rivalName;

      if (isGK) runKeeperTurn();
      else runStrikerTurn();
    }

    // --- MODO DELANTERO / VOLANTE / DEFENSOR ---
    function runStrikerTurn() {
      var isFreeKick = (step === chances - 1 && Math.random() < 0.45);
      document.getElementById("m2d-hint").textContent = isFreeKick ? "🎯 ¡TIRO LIBRE DIRECTO! Esquivá la barrera" : "⚽ ¡OCASIÓN DE GOL! Apuntá y pateá";

      var ball = { x: 180 + (Math.random() * 80 - 40), y: 340, vx: 0, vy: 0, curve: 0, moving: false };
      var gk = { x: 180, y: 46, dir: Math.random() < 0.5 ? 1 : -1, speed: 1.4 + (opts.rivalRating / 55) };
      var wall = isFreeKick ? { x: ball.x - 32, y: 215, w: 64, h: 14 } : null;
      var drag = null, done = false;

      function getPos(e) {
        var r = cv.getBoundingClientRect();
        var t = e.touches ? e.touches[0] : e;
        return { x: (t.clientX - r.left) * (cv.width / r.width), y: (t.clientY - r.top) * (cv.height / r.height) };
      }

      cv.onpointerdown = function (e) {
        if (ball.moving || done) return;
        drag = { start: getPos(e), curr: getPos(e), mid: getPos(e) };
      };
      cv.onpointermove = function (e) {
        if (!drag || ball.moving) return;
        var p = getPos(e);
        drag.mid = { x: (drag.mid.x + p.x) / 2, y: (drag.mid.y + p.y) / 2 };
        drag.curr = p;
      };
      cv.onpointerup = function () {
        if (!drag || ball.moving || done) return;
        var dx = drag.curr.x - drag.start.x;
        var dy = drag.curr.y - drag.start.y;
        if (dy > -25) { drag = null; return; }
        var pwr = Math.min(11.5, Math.max(6.5, Math.hypot(dx, dy) / 20)) + (opts.skills.pot / 90);
        var ang = Math.atan2(dy, dx);
        ball.vx = Math.cos(ang) * pwr;
        ball.vy = Math.sin(ang) * pwr;
        var bend = (drag.mid.x - (drag.start.x + drag.curr.x) / 2) * 0.0045 * (opts.skills.tec / 65);
        ball.curve = Math.max(-0.16, Math.min(0.16, bend));
        ball.moving = true;
        drag = null;
      };

      function drawPitch() {
        ctx.fillStyle = "#166534";
        ctx.fillRect(0, 0, 360, 420);
        ctx.fillStyle = "#15803d";
        for (var i = 0; i < 420; i += 60) ctx.fillRect(0, i, 360, 30);
        ctx.strokeStyle = "rgba(255,255,255,0.75)";
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 36, 320, 370);
        ctx.strokeRect(85, 36, 190, 95);
        // Arco
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(120, 26, 120, 10);
        ctx.strokeRect(120, 26, 120, 10);
      }

      function loop() {
        drawPitch();
        gk.x += gk.dir * gk.speed;
        if (gk.x > 222 || gk.x < 138) gk.dir *= -1;

        if (wall) {
          ctx.fillStyle = "#ef4444";
          ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
        }

        // Arquero rival
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath(); ctx.arc(gk.x, gk.y, 12, 0, Math.PI * 2); ctx.fill();

        if (drag) {
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(ball.x, ball.y);
          ctx.quadraticCurveTo(drag.mid.x, drag.mid.y, drag.curr.x, drag.curr.y);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        if (ball.moving && !done) {
          ball.vx += ball.curve;
          ball.x += ball.vx;
          ball.y += ball.vy;

          // Choque barrera
          if (wall && ball.y <= wall.y + wall.h && ball.y >= wall.y && ball.x >= wall.x && ball.x <= wall.x + wall.w) {
            done = true;
            setTimeout(function () { step++; nextTurn(); }, 650);
          }
          // Atajada arquero
          if (!done && Math.hypot(ball.x - gk.x, ball.y - gk.y) < 18) {
            done = true;
            setTimeout(function () { step++; nextTurn(); }, 650);
          }
          // Línea de gol
          if (!done && ball.y <= 36) {
            done = true;
            if (ball.x >= 123 && ball.x <= 237) {
              myGoals++;
              heroPts++;
              document.getElementById("m2d-hint").textContent = "⚽ ¡GOOOLAZO!";
            } else {
              document.getElementById("m2d-hint").textContent = "❌ ¡Afuera!";
            }
            setTimeout(function () { step++; nextTurn(); }, 750);
          }
          if (!done && (ball.x < 5 || ball.x > 355 || ball.y > 415)) {
            done = true;
            setTimeout(function () { step++; nextTurn(); }, 550);
          }
        }

        // Pelota
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ball.x, ball.y, 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5; ctx.stroke();

        if (!done) animId = requestAnimationFrame(loop);
      }
      loop();
    }

    // --- MODO ARQUERO (ATAJAR DESLIZANDO) ---
    function runKeeperTurn() {
      document.getElementById("m2d-hint").textContent = "🧤 ¡ATAJÁ EL REMATE! Deslizá hacia el palo";
      var gk = { x: 180, y: 368, targetX: 180 };
      var striker = { x: 110 + Math.random() * 140, y: 110 };
      var aimX = 126 + Math.random() * 108;
      var ball = { x: striker.x, y: striker.y + 12, vx: 0, vy: 0, launched: false };
      var timer = 0, done = false, startX = null;

      cv.onpointerdown = function (e) {
        var r = cv.getBoundingClientRect();
        var t = e.touches ? e.touches[0] : e;
        startX = (t.clientX - r.left) * (cv.width / r.width);
      };
      cv.onpointerup = function (e) {
        if (startX === null || done) return;
        var r = cv.getBoundingClientRect();
        var t = e.changedTouches ? e.changedTouches[0] : e;
        var endX = (t.clientX - r.left) * (cv.width / r.width);
        var diff = endX - startX;
        var reach = 52 + (opts.skills.vel / 5);
        if (Math.abs(diff) < 15) gk.targetX = 180;
        else gk.targetX = diff < 0 ? Math.max(125, 180 - reach) : Math.min(235, 180 + reach);
        startX = null;
      };

      function loop() {
        ctx.fillStyle = "#166534"; ctx.fillRect(0, 0, 360, 420);
        ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, 320, 360);
        ctx.strokeRect(85, 285, 190, 95);
        ctx.fillStyle = "#ffffff"; ctx.fillRect(115, 380, 130, 10);

        timer++;
        if (timer === 38 && !ball.launched) {
          ball.launched = true;
          var spd = 6.2 + (opts.rivalRating / 45);
          var ang = Math.atan2(382 - ball.y, aimX - ball.x);
          ball.vx = Math.cos(ang) * spd;
          ball.vy = Math.sin(ang) * spd;
        }

        gk.x += (gk.targetX - gk.x) * 0.22;

        // Delantero rival
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.arc(striker.x, striker.y, 12, 0, Math.PI * 2); ctx.fill();

        // Vos (Arquero)
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(gk.x, gk.y, 14, 0, Math.PI * 2); ctx.fill();

        if (ball.launched && !done) {
          ball.x += ball.vx;
          ball.y += ball.vy;

          if (Math.hypot(ball.x - gk.x, ball.y - gk.y) < 22) {
            done = true;
            heroPts++;
            document.getElementById("m2d-hint").textContent = "🧤 ¡ATAJADÓN!";
            setTimeout(function () { step++; nextTurn(); }, 750);
          } else if (ball.y >= 380) {
            done = true;
            if (ball.x >= 117 && ball.x <= 243) {
              oppGoals++;
              document.getElementById("m2d-hint").textContent = "❌ Gol del rival";
            } else {
              heroPts++;
              document.getElementById("m2d-hint").textContent = "✅ ¡Se fue afuera!";
            }
            setTimeout(function () { step++; nextTurn(); }, 750);
          }
        }

        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ball.x, ball.y, 8, 0, Math.PI * 2); ctx.fill();
        if (!done) animId = requestAnimationFrame(loop);
      }
      loop();
    }

    nextTurn();
  },

  // =========================================================
  // 2. MINIJUEGO DE ENTRENAMIENTO (PRECISIÓN / REACCIÓN)
  // =========================================================
  playTrainMini: function (skillName, openModal, closeModal, onResult) {
    var hits = 0, round = 0, totalRounds = 3;
    openModal(
      '<h3>🏋️ Entrenando: ' + skillName + '</h3>' +
      '<p class="small muted">Tocá los 3 objetivos iluminados antes de que cambien.</p>' +
      '<div id="tr-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0;"></div>' +
      '<p class="small" id="tr-stat">Aciertos: 0 / 3</p>'
    );

    function nextRound() {
      if (round >= totalRounds) {
        closeModal();
        onResult(hits >= 2 ? 2 : 1);
        return;
      }
      var target = Math.floor(Math.random() * 6);
      var grid = document.getElementById("tr-grid");
      grid.innerHTML = "";
      for (var i = 0; i < 6; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "btn-3d" + (i === target ? " green" : "");
        b.textContent = i === target ? "🎯 ¡YA!" : "•";
        b.setAttribute("data-i", i);
        b.onclick = function () {
          if (parseInt(this.getAttribute("data-i"), 10) === target) hits++;
          round++;
          document.getElementById("tr-stat").textContent = "Aciertos: " + hits + " / 3";
          nextRound();
        };
        grid.appendChild(b);
      }
    }
    nextRound();
  },

  // =========================================================
  // 3. MINIJUEGO DE VÍNCULOS (CONEXIÓN RÁPIDA)
  // =========================================================
  playRelMini: function (whoLabel, openModal, closeModal, onResult) {
    var score = 0, q = 0;
    var prompts = [
      { q: "Charla clave con " + whoLabel + ". Elegí el tono justo:", ok: 1, opts: ["Reprochar en frío", "Escuchar y sumar", "Ignorar el tema"] },
      { q: "Momento de compromiso fuera de cámara:", ok: 0, opts: ["Dar el ejemplo", "Llegar tarde", "Poner excusas"] }
    ];
    openModal('<h3>💬 Actividad con ' + whoLabel + '</h3><div id="rel-box"></div>');

    function renderQ() {
      if (q >= prompts.length) {
        closeModal();
        onResult(score === 2 ? 12 : 6);
        return;
      }
      var cur = prompts[q];
      var box = document.getElementById("rel-box");
      box.innerHTML = '<p class="small">' + cur.q + '</p>' +
        cur.opts.map(function (o, idx) {
          return '<button type="button" class="btn-3d" data-o="' + idx + '">' + o + '</button>';
        }).join("");
      box.querySelectorAll("[data-o]").forEach(function (b) {
        b.onclick = function () {
          if (parseInt(b.getAttribute("data-o"), 10) === cur.ok) score++;
          q++;
          renderQ();
        };
      });
    }
    renderQ();
  },

  // =========================================================
  // 4. MINIJUEGOS DE CASINO (PENALES VIP / CARTAS ALTA-BAJA)
  // =========================================================
  playCasinoMini: function (mode, bet, openModal, closeModal, onFinish) {
    if (mode === "cards") {
      var first = 2 + Math.floor(Math.random() * 11);
      openModal(
        '<h3>🃏 Carta Alta o Baja (Apuesta $' + bet.toLocaleString() + ')</h3>' +
        '<p style="text-align:center;font-size:28px;margin:10px 0;">Carta en mesa: <strong class="gold">' + first + '</strong></p>' +
        '<p class="small muted" style="text-align:center;">¿La próxima carta del mazo será MAYOR o MENOR?</p>' +
        '<button type="button" class="btn-3d green" id="cs-hi">⬆️ MAYOR (Gana $' + (bet * 2).toLocaleString() + ')</button>' +
        '<button type="button" class="btn-3d primary" id="cs-lo">⬇️ MENOR (Gana $' + (bet * 2).toLocaleString() + ')</button>'
      );
      function resolve(guessHi) {
        var next = 2 + Math.floor(Math.random() * 12);
        var win = guessHi ? (next > first) : (next < first);
        closeModal();
        onFinish(win, "Salió el " + next + ".");
      }
      document.getElementById("cs-hi").onclick = function () { resolve(true); };
      document.getElementById("cs-lo").onclick = function () { resolve(false); };
    } else {
      var keeperSpot = Math.floor(Math.random() * 3);
      openModal(
        '<h3>⚽ Penal de Oro (Apuesta $' + bet.toLocaleString() + ')</h3>' +
        '<p class="small muted">Elegí a qué palo patear para duplicar tu apuesta:</p>' +
        '<button type="button" class="btn-3d" data-p="0">⬅️ Palo Izquierdo</button>' +
        '<button type="button" class="btn-3d" data-p="1">⬆️ Fuerte al Medio</button>' +
        '<button type="button" class="btn-3d" data-p="2">➡️ Palo Derecho</button>'
      );
      document.querySelectorAll("[data-p]").forEach(function (b) {
        b.onclick = function () {
          var kick = parseInt(b.getAttribute("data-p"), 10);
          closeModal();
          onFinish(kick !== keeperSpot, kick !== keeperSpot ? "¡Gol al ángulo!" : "¡Te lo atajó el arquero!");
        };
      });
    }
  }
};
