/* ============================================================
   CHRONICLES OF OAKHAVEN — ANIMATED CAMPFIRE & REST SCENE
   Handles Short Rest & Long Rest sequences:
   - Gathering around crackling campfire
   - Optional Camping Kit pitching 1 tent per party member + perimeter torches,
     with party members walking inside their tents to rest
   - Slow fade to black during rest
   - Either peaceful fade-in to smoky extinguished morning camp OR
     dark night ambush fade-in with monsters surrounding & rushing camp
   ============================================================ */
(function (global) {
  "use strict";

  const imgCache = {};
  function getImg(src, fallback) {
    if (!src) return null;
    const key = src + "|" + (fallback || "");
    if (!imgCache[key]) {
      const im = new Image();
      im.onload = () => { im._ready = true; };
      im.onerror = () => {
        if (fallback && !im._triedFb) {
          im._triedFb = true;
          im.src = fallback;
        } else {
          im._failed = true;
        }
      };
      im.src = src;
      imgCache[key] = im;
    }
    return imgCache[key];
  }

  function lerp(a, b, t) { return a + (b - a) * Math.max(0, Math.min(1, t)); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function drawCircleToken(ctx, x, y, r, im, borderCol, label, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.8, r * 0.85, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#1c1917";
    ctx.fill();

    if (im && im._ready && !im._failed) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r - 1, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(im, x - r, y - r, r * 2, r * 2);
      ctx.restore();
    } else {
      ctx.font = `bold ${Math.round(r)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fde68a";
      ctx.fillText((label || "?")[0].toUpperCase(), x, y);
    }
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    if (label) {
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(0,0,0,0.85)";
      ctx.fillText(label, x + 1, y + r + 14);
      ctx.fillStyle = "#fef3c7";
      ctx.fillText(label, x, y + r + 13);
    }
    ctx.restore();
  }

  function drawTent(ctx, tx, ty, w, h, litGlow = 0) {
    ctx.save();
    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(tx, ty + h * 0.42, w * 0.62, h * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Warm lantern glow from inside when occupant is resting inside
    if (litGlow > 0.02) {
      const grad = ctx.createRadialGradient(tx, ty + h * 0.1, 4, tx, ty + h * 0.1, w * 0.9);
      grad.addColorStop(0, `rgba(251, 191, 36, ${0.45 * litGlow})`);
      grad.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(tx, ty + h * 0.1, w * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Back pitch
    ctx.fillStyle = litGlow > 0.1 ? "#784c24" : "#5a3b20";
    ctx.strokeStyle = "#1c1208";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(tx - w * 0.5, ty + h * 0.38);
    ctx.lineTo(tx, ty - h * 0.46);
    ctx.lineTo(tx + w * 0.5, ty + h * 0.38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner canvas warm tint
    if (litGlow > 0.05) {
      ctx.fillStyle = `rgba(253, 186, 116, ${0.35 * litGlow})`;
      ctx.beginPath();
      ctx.moveTo(tx - w * 0.42, ty + h * 0.36);
      ctx.lineTo(tx, ty - h * 0.4);
      ctx.lineTo(tx + w * 0.42, ty + h * 0.36);
      ctx.closePath();
      ctx.fill();
    }

    // Door flap opening
    ctx.fillStyle = litGlow > 0.1 ? "#fbbf24" : "#1a1109";
    ctx.globalAlpha = litGlow > 0.1 ? clamp(0.28 + 0.45 * litGlow, 0.25, 0.85) : 0.9;
    ctx.beginPath();
    ctx.moveTo(tx - w * 0.16, ty + h * 0.38);
    ctx.lineTo(tx, ty - h * 0.08);
    ctx.lineTo(tx + w * 0.16, ty + h * 0.38);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Ridge pole cap
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx - w * 0.52, ty + h * 0.38);
    ctx.lineTo(tx - w * 0.57, ty + h * 0.43);
    ctx.moveTo(tx + w * 0.52, ty + h * 0.38);
    ctx.lineTo(tx + w * 0.57, ty + h * 0.43);
    ctx.stroke();
    ctx.restore();
  }

  function drawTorchPost(ctx, px, py, now, lit = true) {
    ctx.save();
    ctx.fillStyle = "#5c3b1e";
    ctx.strokeStyle = "#1f1207";
    ctx.lineWidth = 1.5;
    ctx.fillRect(px - 3, py - 24, 6, 30);
    ctx.strokeRect(px - 3, py - 24, 6, 30);
    if (lit) {
      const f = 0.82 + 0.18 * Math.sin(now / 110 + px);
      const r = 42 * f;
      const g = ctx.createRadialGradient(px, py - 28, 2, px, py - 28, r);
      g.addColorStop(0, "rgba(254, 240, 138, 0.72)");
      g.addColorStop(0.45, "rgba(249, 115, 22, 0.26)");
      g.addColorStop(1, "rgba(249, 115, 22, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py - 28, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#fb923c";
      ctx.beginPath();
      ctx.ellipse(px, py - 29, 5.5 * f, 9.5 * f, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.ellipse(px, py - 28, 2.8 * f, 5.5 * f, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCampfire(ctx, fx, fy, now, stateMode = "lit") {
    // stateMode: "lit" | "embers" | "out"
    ctx.save();
    // Stone ring
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const sx = fx + Math.cos(a) * 26;
      const sy = fy + Math.sin(a) * 14;
      ctx.fillStyle = "#57534e";
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(sx, sy, 8, 5.5, a * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Crossed charred logs
    ctx.lineCap = "round";
    ctx.strokeStyle = stateMode === "out" ? "#262320" : "#442815";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(fx - 17, fy + 6);
    ctx.lineTo(fx + 17, fy - 4);
    ctx.moveTo(fx - 15, fy - 4);
    ctx.lineTo(fx + 15, fy + 7);
    ctx.stroke();

    if (stateMode === "lit") {
      const pulse = 0.86 + 0.14 * Math.sin(now / 120);
      const rad = 120 * pulse;
      const grad = ctx.createRadialGradient(fx, fy - 8, 6, fx, fy - 8, rad);
      grad.addColorStop(0, "rgba(253, 224, 71, 0.52)");
      grad.addColorStop(0.42, "rgba(249, 115, 22, 0.22)");
      grad.addColorStop(1, "rgba(249, 115, 22, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(fx, fy - 8, rad, 0, Math.PI * 2);
      ctx.fill();

      // Dancing flames
      for (let k = -1; k <= 1; k++) {
        const sway = Math.sin(now / 95 + k * 2.1) * 4;
        const fh = (26 - Math.abs(k) * 6) * pulse;
        ctx.fillStyle = k === 0 ? "#f97316" : "#ea580c";
        ctx.beginPath();
        ctx.moveTo(fx + k * 8 - 8, fy);
        ctx.quadraticCurveTo(fx + k * 8 + sway, fy - fh * 0.65, fx + k * 6 + sway, fy - fh);
        ctx.quadraticCurveTo(fx + k * 8 + 8, fy - fh * 0.4, fx + k * 8 + 8, fy);
        ctx.fill();
      }
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.ellipse(fx, fy - 7, 7, 11 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rising sparks
      for (let s = 0; s < 6; s++) {
        const t = ((now / 1000 + s * 0.37) % 1.4) / 1.4;
        const px = fx + Math.sin(s * 3.1 + t * 5) * 14;
        const py = fy - 12 - t * 68;
        ctx.fillStyle = `rgba(253, 224, 71, ${1 - t})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.8 * (1 - t * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (stateMode === "embers") {
      const pulse = 0.7 + 0.3 * Math.sin(now / 260);
      const grad = ctx.createRadialGradient(fx, fy, 2, fx, fy, 42);
      grad.addColorStop(0, `rgba(239, 68, 68, ${0.42 * pulse})`);
      grad.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(fx, fy, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(248, 113, 113, ${0.8 * pulse})`;
      ctx.beginPath();
      ctx.ellipse(fx, fy + 1, 11, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // "out" — dead ash & rising morning gray smoke wisps
      ctx.fillStyle = "#57534e";
      ctx.beginPath();
      ctx.ellipse(fx, fy + 2, 14, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      for (let w = 0; w < 7; w++) {
        const t = ((now / 1600 + w * 0.29) % 1.0);
        const sx = fx + Math.sin(t * 6 + w * 1.4) * (10 + t * 14);
        const sy = fy - 6 - t * 82;
        const sr = 5 + t * 14;
        ctx.fillStyle = `rgba(214, 211, 209, ${(1 - t) * 0.36})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawSceneBackdrop(ctx, W, H, isMorning, now) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    if (isMorning) {
      grad.addColorStop(0, "#1e3a5f");
      grad.addColorStop(0.42, "#d97706");
      grad.addColorStop(0.7, "#365314");
      grad.addColorStop(1, "#1c2b14");
    } else {
      grad.addColorStop(0, "#030712");
      grad.addColorStop(0.45, "#0f172a");
      grad.addColorStop(0.68, "#14221a");
      grad.addColorStop(1, "#090f0c");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    if (!isMorning) {
      // Twinkling stars & crescent moon
      ctx.save();
      for (let i = 0; i < 36; i++) {
        const sx = ((i * 197 + 41) % (W - 20)) + 10;
        const sy = ((i * 89 + 17) % Math.round(H * 0.34)) + 8;
        const a = 0.35 + 0.65 * Math.abs(Math.sin(now / 700 + i));
        ctx.fillStyle = `rgba(224, 242, 254, ${a})`;
        ctx.fillRect(sx, sy, i % 3 === 0 ? 2.2 : 1.5, i % 3 === 0 ? 2.2 : 1.5);
      }
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.arc(W - 88, 58, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#080f23";
      ctx.beginPath();
      ctx.arc(W - 81, 53, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      // Warm rising morning sun haze
      const sunGrad = ctx.createRadialGradient(W * 0.5, H * 0.34, 8, W * 0.5, H * 0.34, W * 0.45);
      sunGrad.addColorStop(0, "rgba(254, 240, 138, 0.65)");
      sunGrad.addColorStop(0.4, "rgba(251, 146, 60, 0.22)");
      sunGrad.addColorStop(1, "rgba(251, 146, 60, 0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, W, H * 0.55);
    }

    // Forest tree silhouettes along horizon
    ctx.save();
    ctx.fillStyle = isMorning ? "#1a2e16" : "#060b09";
    ctx.beginPath();
    ctx.moveTo(0, H * 0.44);
    for (let x = 0; x <= W + 40; x += 36) {
      const h = 34 + ((x * 13) % 28);
      ctx.lineTo(x + 18, H * 0.44 - h);
      ctx.lineTo(x + 36, H * 0.44);
    }
    ctx.lineTo(W, H * 0.48);
    ctx.lineTo(0, H * 0.48);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function layoutPartyAndTents(partyMembers, fx, fy) {
    const n = Math.max(1, partyMembers.length);
    const campSpots = [];
    const tentSpots = [];
    const torchSpots = [];
    for (let i = 0; i < n; i++) {
      const spread = n === 1 ? Math.PI * 0.55 : lerp(Math.PI * 0.16, Math.PI * 0.84, i / (n - 1));
      campSpots.push({
        x: fx + Math.cos(spread) * 95,
        y: fy + Math.sin(spread) * 58 + 8
      });
      const tentAng = n === 1 ? Math.PI * 0.22 : lerp(-Math.PI * 0.88, -Math.PI * 0.12, i / (n - 1));
      tentSpots.push({
        x: fx + Math.cos(tentAng) * 195,
        y: fy + Math.sin(tentAng) * 86 - 18
      });
    }
    torchSpots.push(
      { x: fx - 245, y: fy - 18 },
      { x: fx + 245, y: fy - 18 },
      { x: fx - 185, y: fy + 108 },
      { x: fx + 185, y: fy + 108 }
    );
    return { campSpots, tentSpots, torchSpots };
  }

  const CampRest = {
    active: false,

    _showModal(captionText, onSkip) {
      const modal = document.getElementById("modal-camp-rest");
      const cap = document.getElementById("camp-rest-caption");
      const skipBtn = document.getElementById("btn-camp-rest-skip");
      if (!modal) return null;
      modal.classList.remove("hidden");
      if (cap) cap.textContent = captionText || "";
      if (skipBtn) {
        skipBtn.onclick = () => { if (onSkip) onSkip(); };
      }
      return { modal, cap };
    },

    _hideModal() {
      const modal = document.getElementById("modal-camp-rest");
      if (modal) modal.classList.add("hidden");
    },

    playRestSequence(opts = {}) {
      const {
        mode = "long",
        usedKit = false,
        ambushed = false,
        partyMembers = [],
        monsterImg = "",
        monsterName = "Night Stalkers",
        monsterCount = 4,
        onFinish
      } = opts;

      const canvas = document.getElementById("camp-rest-canvas");
      if (!canvas) {
        if (onFinish) onFinish();
        return;
      }

      this.active = true;
      let finished = false;
      let rafId = null;

      const finishNow = () => {
        if (finished) return;
        finished = true;
        if (rafId) cancelAnimationFrame(rafId);
        this.active = false;
        this._hideModal();
        if (onFinish) onFinish();
      };

      const members = partyMembers.length ? partyMembers : [{ name: "Hero", imgSrc: "", fallbackSrc: "" }];
      const ui = this._showModal(
        usedKit
          ? "⛺ Pitching tents & lighting perimeter torches around the campfire..."
          : (mode === "short" ? "🔥 Stopping to catch your breath by the campfire..." : "🔥 Gathering around the campfire under the night sky..."),
        finishNow
      );

      const mImgs = members.map(m => getImg(m.imgSrc, m.fallbackSrc));
      const foeIm = monsterImg ? getImg(monsterImg, "") : null;

      const W = 720, H = 440;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      const fx = W * 0.5, fy = H * 0.62;
      const { campSpots, tentSpots, torchSpots } = layoutPartyAndTents(members, fx, fy);

      const mCount = Math.max(3, Math.min(6, monsterCount || 4));
      const monsterRoutes = [];
      for (let i = 0; i < mCount; i++) {
        const ang = (i / mCount) * Math.PI * 2 + 0.35;
        monsterRoutes.push({
          sx: fx + Math.cos(ang) * 330,
          sy: fy + Math.sin(ang) * 185,
          ex: fx + Math.cos(ang) * 135,
          ey: fy + Math.sin(ang) * 78
        });
      }

      // Timings (ms)
      const GATHER_MS = usedKit ? 2600 : 1850;
      const FADE_OUT_MS = 1150;
      const BLACK_HOLD_MS = 450;
      const REVEAL_MS = ambushed ? 2500 : 2100;
      const TOTAL_MS = GATHER_MS + FADE_OUT_MS + BLACK_HOLD_MS + REVEAL_MS;

      const startTs = performance.now();
      const step = (now) => {
        if (finished) return;
        const el = now - startTs;
        let phase = "gather";
        let blackAlpha = 0;
        let isMorning = false;
        let fireState = "lit";
        let tentGlow = 0;

        if (el < GATHER_MS) {
          phase = "gather";
          const gt = el / GATHER_MS;
          if (usedKit && gt > 0.45) tentGlow = clamp((gt - 0.45) / 0.45, 0, 1);
          if (ui?.cap) {
            ui.cap.textContent = usedKit
              ? (gt > 0.55 ? "⛺ Everyone slips inside their pitched tent as torches crackle..." : "⛺ Pitched tents & lit perimeter torches for a safe night's rest...")
              : (mode === "short" ? "🔥 Catching your breath by the campfire..." : "🔥 Resting around the campfire in the open dark...");
          }
        } else if (el < GATHER_MS + FADE_OUT_MS) {
          phase = "fade_out";
          blackAlpha = (el - GATHER_MS) / FADE_OUT_MS;
          tentGlow = usedKit ? 1 : 0;
        } else if (el < GATHER_MS + FADE_OUT_MS + BLACK_HOLD_MS) {
          phase = "black";
          blackAlpha = 1;
        } else if (el < TOTAL_MS) {
          const rt = (el - (GATHER_MS + FADE_OUT_MS + BLACK_HOLD_MS)) / REVEAL_MS;
          if (ambushed) {
            phase = "ambush";
            isMorning = false;
            fireState = "embers";
            blackAlpha = Math.max(0, 1 - rt * 2.4);
            if (ui?.cap) ui.cap.textContent = `⚠️ NIGHT AMBUSH! ${monsterName} surround your darkened camp!`;
          } else {
            phase = "morning";
            isMorning = true;
            fireState = "out";
            blackAlpha = Math.max(0, 1 - rt * 2.1);
            if (ui?.cap) {
              ui.cap.textContent = mode === "short"
                ? "💨 The embers fade as the party finishes resting and prepares to move on."
                : "🌅 Morning breaks over a smoking campfire — spells, abilities & skills ready!";
            }
          }
        } else {
          finishNow();
          return;
        }

        drawSceneBackdrop(ctx, W, H, isMorning, now);

        // Clearing ground glow
        ctx.save();
        ctx.fillStyle = isMorning ? "rgba(74, 107, 45, 0.25)" : "rgba(30, 20, 12, 0.35)";
        ctx.beginPath();
        ctx.ellipse(fx, fy + 8, 285, 118, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Draw tents + perimeter torches when camping kit used
        if (usedKit) {
          for (const tp of torchSpots) drawTorchPost(ctx, tp.x, tp.y, now, !isMorning);
          for (let i = 0; i < tentSpots.length; i++) {
            drawTent(ctx, tentSpots[i].x, tentSpots[i].y, 74, 52, isMorning ? 0 : tentGlow);
          }
        }

        drawCampfire(ctx, fx, fy, now, fireState);

        // Draw party members
        for (let i = 0; i < members.length; i++) {
          const cs = campSpots[i];
          const tsSpot = tentSpots[i];
          let px = cs.x, py = cs.y, pAlpha = 1;
          if (usedKit && phase === "gather") {
            const gt = el / GATHER_MS;
            if (gt > 0.28) {
              const wt = clamp((gt - 0.28) / 0.52, 0, 1);
              px = lerp(cs.x, tsSpot.x, wt);
              py = lerp(cs.y, tsSpot.y + 10, wt);
              pAlpha = wt > 0.7 ? clamp(1 - (wt - 0.7) / 0.28, 0, 1) : 1;
            }
          } else if (usedKit && phase === "fade_out") {
            pAlpha = 0;
          } else if (usedKit && phase === "morning") {
            const rt = (el - (GATHER_MS + FADE_OUT_MS + BLACK_HOLD_MS)) / REVEAL_MS;
            const wt = clamp(rt / 0.55, 0, 1);
            px = lerp(tsSpot.x, cs.x, wt);
            py = lerp(tsSpot.y + 10, cs.y, wt);
            pAlpha = clamp(rt * 2.8, 0, 1);
          }
          if (pAlpha > 0.02) {
            drawCircleToken(ctx, px, py, 20, mImgs[i], "#fbbf24", members[i].name.split(" ")[0], pAlpha);
          }
        }

        // Draw encircling ambush monsters
        if (phase === "ambush") {
          const rt = (el - (GATHER_MS + FADE_OUT_MS + BLACK_HOLD_MS)) / REVEAL_MS;
          const lunge = clamp(rt / 0.82, 0, 1);
          for (const mr of monsterRoutes) {
            const mx = lerp(mr.sx, mr.ex, lunge);
            const my = lerp(mr.sy, mr.ey, lunge);
            drawCircleToken(ctx, mx, my, 21, foeIm, "#ef4444", "", clamp(rt * 2.5, 0, 1));
          }
          ctx.save();
          ctx.strokeStyle = `rgba(239, 68, 68, ${0.4 + 0.4 * Math.abs(Math.sin(now / 150))})`;
          ctx.lineWidth = 4;
          ctx.strokeRect(4, 4, W - 8, H - 8);
          ctx.restore();
        }

        if (blackAlpha > 0) {
          ctx.fillStyle = `rgba(0, 0, 0, ${clamp(blackAlpha, 0, 1)})`;
          ctx.fillRect(0, 0, W, H);
        }

        rafId = requestAnimationFrame(step);
      };

      rafId = requestAnimationFrame(step);
    },

    playMorningAfterScene(opts = {}) {
      const { partyMembers = [], caption = "", onFinish } = opts;
      const canvas = document.getElementById("camp-rest-canvas");
      if (!canvas) {
        if (onFinish) onFinish();
        return;
      }

      this.active = true;
      let finished = false;
      let rafId = null;
      const finishNow = () => {
        if (finished) return;
        finished = true;
        if (rafId) cancelAnimationFrame(rafId);
        this.active = false;
        this._hideModal();
        if (onFinish) onFinish();
      };

      const members = partyMembers.length ? partyMembers : [{ name: "Hero", imgSrc: "", fallbackSrc: "" }];
      const mImgs = members.map(m => getImg(m.imgSrc, m.fallbackSrc));
      const ui = this._showModal(caption || "🌅 Morning arrives over a smoking campfire — the party readies to resume adventuring!", finishNow);

      const W = 720, H = 440;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      const fx = W * 0.5, fy = H * 0.62;
      const { campSpots } = layoutPartyAndTents(members, fx, fy);
      const TOTAL_MS = 2300;
      const startTs = performance.now();

      const step = (now) => {
        if (finished) return;
        const t = Math.min(1, (now - startTs) / TOTAL_MS);
        const blackAlpha = Math.max(0, 1 - t * 2.1);

        drawSceneBackdrop(ctx, W, H, true, now);
        ctx.save();
        ctx.fillStyle = "rgba(74, 107, 45, 0.25)";
        ctx.beginPath();
        ctx.ellipse(fx, fy + 8, 285, 118, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        drawCampfire(ctx, fx, fy, now, "out");
        for (let i = 0; i < members.length; i++) {
          drawCircleToken(ctx, campSpots[i].x, campSpots[i].y, 20, mImgs[i], "#34d399", members[i].name.split(" ")[0], 1);
        }
        if (blackAlpha > 0) {
          ctx.fillStyle = `rgba(0, 0, 0, ${blackAlpha})`;
          ctx.fillRect(0, 0, W, H);
        }
        if (t >= 1) {
          finishNow();
          return;
        }
        rafId = requestAnimationFrame(step);
      };
      if (ui?.cap && caption) ui.cap.textContent = caption;
      rafId = requestAnimationFrame(step);
    }
  };

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.CampRest = CampRest;
})(window);
