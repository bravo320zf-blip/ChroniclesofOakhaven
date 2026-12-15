/* ============================================================
   CHRONICLES OF OAKHAVEN — ON-BATTLEMAP CAMPING & REST ENGINE
   Renders directly on the live Outskirts battlemap (town_interiors.js):
   - Uses painted top-down sprites in images/camp/*.png
   - Animated burning firelight pools, additive flickering flames,
     rising glowing ember sparks, torchlight flicker, tent lantern spill,
     and dusk-to-night battlemap illumination
   - Hero & companions walk smoothly around the campfire or into their
     upright tents (1 per living party member when a Camping Kit is used)
   - Slow fade to black during rest -> night ambush OR smoking morning ashes
   ============================================================ */
(function (global) {
  "use strict";

  const CAMP_SPRITES = {
    campfire_lit:    "images/camp/campfire_lit.png",
    campfire_ashes:  "images/camp/campfire_ashes.png",
    torch_stake:     "images/camp/torch_stake.png",
    tent_basic:      "images/camp/tent_basic.png",
    tent_expedition: "images/camp/tent_expedition.png",
    tent_grand:      "images/camp/tent_grand.png"
  };

  const imgCache = {};
  function getImg(src, fallback) {
    if (!src || typeof Image === "undefined") return null;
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
  function smoothstep(t) {
    const x = clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  }
  function fireFlicker(ts, seed = 0) {
    return 0.88 + 0.08 * Math.sin(ts * 0.011 + seed) + 0.05 * Math.cos(ts * 0.023 + seed * 1.7);
  }

  function tentSpriteKeyForRarity(rarity) {
    if (rarity === "legendary" || rarity === "fabled") return "tent_grand";
    if (rarity === "rare" || rarity === "very_rare") return "tent_expedition";
    return "tent_basic";
  }

  function tentPaletteForRarity(rarity) {
    if (rarity === "legendary" || rarity === "fabled") {
      return { main: "#4338ca", ridge: "#f59e0b", roofSide: "#312e81" };
    }
    if (rarity === "rare" || rarity === "very_rare") {
      return { main: "#854d0e", ridge: "#d97706", roofSide: "#713f12" };
    }
    return { main: "#785838", ridge: "#a8845a", roofSide: "#5e4328" };
  }

  // Procedural fallbacks only used if a sprite fails to load
  function drawTopDownCampfireFallback(ctx, px, py, u, ts, smokingOnly) {
    ctx.save();
    ctx.fillStyle = "rgba(18, 13, 10, 0.85)";
    ctx.beginPath();
    ctx.arc(px, py, u * 0.36, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      ctx.fillStyle = i % 2 === 0 ? "#57534e" : "#78716c";
      ctx.beginPath();
      ctx.ellipse(px + Math.cos(a) * u * 0.36, py + Math.sin(a) * u * 0.36, u * 0.11, u * 0.085, a, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const ang of [0.55, -0.55, 1.55]) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.fillStyle = smokingOnly ? "#292524" : "#4a2c14";
      ctx.fillRect(-u * 0.24, -u * 0.05, u * 0.48, u * 0.10);
      ctx.restore();
    }
    if (!smokingOnly) {
      const f = fireFlicker(ts, 1.1);
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.arc(px, py, u * 0.20 * f, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(px, py, u * 0.11 * f, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawTopDownTentFallback(ctx, px, py, u, scale, rarity) {
    if (scale <= 0.03) return;
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(scale, scale);
    const w = u * 1.24;
    const h = u * 1.04;
    const pal = tentPaletteForRarity(rarity);
    ctx.fillStyle = pal.main;
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 2;
    ctx.fillRect(-w * 0.5, -h * 0.46, w * 0.5, h * 0.92);
    ctx.strokeRect(-w * 0.5, -h * 0.46, w * 0.5, h * 0.92);
    ctx.fillStyle = pal.roofSide;
    ctx.fillRect(0, -h * 0.46, w * 0.5, h * 0.92);
    ctx.strokeRect(0, -h * 0.46, w * 0.5, h * 0.92);
    ctx.strokeStyle = pal.ridge;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.5);
    ctx.lineTo(0, h * 0.5);
    ctx.stroke();
    ctx.restore();
  }

  // Animated ground firelight bounce (rendered underneath tokens & props)
  function drawFireLightPool(ctx, px, py, radius, flicker, intensity = 1) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const r = radius * flicker;
    const g = ctx.createRadialGradient(px, py, r * 0.05, px, py, r);
    g.addColorStop(0, `rgba(254, 215, 102, ${0.34 * intensity})`);
    g.addColorStop(0.35, `rgba(249, 115, 22, ${0.22 * intensity})`);
    g.addColorStop(0.7, `rgba(194, 65, 12, ${0.09 * intensity})`);
    g.addColorStop(1, "rgba(194, 65, 12, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Animated additive flame tongues & rising glowing embers overlaid on campfire_lit.png
  function drawCampfireFlameAnim(ctx, fx, fy, u, ts, scale, embers) {
    if (scale <= 0.08) return;
    const fl = fireFlicker(ts, 0.7);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    // Warm pulsating flame corona right over logs
    const coreR = u * 0.42 * scale * fl;
    const g = ctx.createRadialGradient(fx, fy - u * 0.04, coreR * 0.08, fx, fy - u * 0.04, coreR);
    g.addColorStop(0, "rgba(254, 249, 195, 0.58)");
    g.addColorStop(0.45, "rgba(251, 146, 60, 0.34)");
    g.addColorStop(1, "rgba(234, 88, 12, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(fx, fy - u * 0.04, coreR, 0, Math.PI * 2);
    ctx.fill();

    // 3 swaying flame tongues dancing above the burning logs
    for (let i = 0; i < 3; i++) {
      const sway = Math.sin(ts * 0.009 + i * 2.1) * u * 0.055;
      const lift = (0.14 + 0.07 * Math.sin(ts * 0.013 + i * 1.4)) * u * scale;
      const fw = u * (0.12 - i * 0.018) * scale;
      const bx = fx + (i - 1) * u * 0.055 * scale;
      const by = fy + u * 0.02 * scale;
      ctx.fillStyle = i === 1 ? "rgba(254, 240, 138, 0.44)" : "rgba(251, 146, 60, 0.34)";
      ctx.beginPath();
      ctx.moveTo(bx - fw, by);
      ctx.quadraticCurveTo(bx + sway * 0.5, by - lift * 0.6, bx + sway, by - lift);
      ctx.quadraticCurveTo(bx + fw * 0.6 + sway * 0.4, by - lift * 0.45, bx + fw, by);
      ctx.closePath();
      ctx.fill();
    }

    // Rising glowing ember sparks
    for (const em of (embers || [])) {
      const loop = ((ts * 0.00072 * em.speed) + em.seed) % 1;
      const ex = fx + em.offX * u + Math.sin(loop * 8 + em.seed * 3) * u * 0.14;
      const ey = fy - u * 0.05 - loop * u * 0.95 * scale;
      const fade = loop < 0.2 ? loop / 0.2 : Math.max(0, 1 - (loop - 0.2) / 0.8);
      const rad = u * (0.028 + 0.015 * Math.sin(ts * 0.02 + em.seed)) * scale;
      ctx.fillStyle = loop < 0.45
        ? `rgba(254, 240, 138, ${0.85 * fade})`
        : `rgba(249, 115, 22, ${0.75 * fade})`;
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(1, rad), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Dying embers pulse + smoke wisps for extinguished campfire_ashes.png
  function drawAshEmberAndSmoke(ctx, fx, fy, u, ts, smokePuffs) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const pulse = 0.55 + 0.45 * Math.sin(ts * 0.0035);
    const eg = ctx.createRadialGradient(fx, fy, 1, fx, fy, u * 0.28);
    eg.addColorStop(0, `rgba(251, 146, 60, ${0.26 * pulse})`);
    eg.addColorStop(0.6, `rgba(220, 38, 38, ${0.14 * pulse})`);
    eg.addColorStop(1, "rgba(220, 38, 38, 0)");
    ctx.fillStyle = eg;
    ctx.beginPath();
    ctx.arc(fx, fy, u * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    for (const puff of (smokePuffs || [])) {
      const loop = ((ts * 0.00042 * puff.speed) + puff.seed) % 1;
      const sx = fx + Math.sin(loop * 5 + puff.seed) * u * 0.18 + puff.offsetX * u;
      const sy = fy - loop * u * 1.35;
      const rad = u * (0.10 + loop * 0.26);
      const alpha = (loop < 0.15 ? loop / 0.15 : 1 - loop) * 0.44;
      ctx.fillStyle = `rgba(214, 211, 209, ${Math.max(0, alpha)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawTorchFlameOverlay(ctx, tx, ty, u, ts, scale, idx) {
    if (scale <= 0.1) return;
    const fl = fireFlicker(ts, idx * 2.3);
    const fy = ty - u * 0.07 * scale;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(tx, fy, 1, tx, fy, u * 0.26 * scale * fl);
    g.addColorStop(0, "rgba(254, 249, 195, 0.58)");
    g.addColorStop(0.5, "rgba(251, 146, 60, 0.30)");
    g.addColorStop(1, "rgba(234, 88, 12, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(tx, fy, u * 0.26 * scale * fl, 0, Math.PI * 2);
    ctx.fill();

    // 3 tiny torch sparks
    for (let k = 0; k < 3; k++) {
      const loop = ((ts * 0.00095) + k * 0.33 + idx * 0.21) % 1;
      const sx = tx + Math.sin(loop * 7 + idx + k) * u * 0.07;
      const sy = fy - loop * u * 0.45 * scale;
      ctx.fillStyle = `rgba(253, 224, 71, ${(1 - loop) * 0.78})`;
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(1, u * 0.02 * scale), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function pickCampSpots(interiors, anchorX, anchorY, countNeeded, avoidSet, minR = 1, maxR = 4) {
    const out = [];
    const candidates = [];
    const cols = 18;
    const rows = 12;
    for (let dy = -maxR; dy <= maxR; dy++) {
      for (let dx = -maxR; dx <= maxR; dx++) {
        const tx = clamp(Math.round(anchorX) + dx, 1, cols - 2);
        const ty = clamp(Math.round(anchorY) + dy, 1, rows - 2);
        const key = `${tx},${ty}`;
        if (avoidSet.has(key)) continue;
        const dist = Math.hypot(tx - anchorX, ty - anchorY);
        if (dist < minR - 0.15 || dist > maxR + 0.5) continue;
        if (interiors && typeof interiors.isWalkable === "function" && !interiors.isWalkable(tx, ty)) continue;
        candidates.push({ x: tx, y: ty, dist, key });
      }
    }
    candidates.sort((a, b) => a.dist - b.dist);
    for (const c of candidates) {
      if (out.length >= countNeeded) break;
      avoidSet.add(c.key);
      out.push({ x: c.x, y: c.y });
    }
    while (out.length < countNeeded) {
      const idx = out.length;
      const angle = (idx / Math.max(1, countNeeded)) * Math.PI * 2;
      const fx = clamp(Math.round(anchorX + Math.cos(angle) * 1.4), 1, 16);
      const fy = clamp(Math.round(anchorY + Math.sin(angle) * 1.4), 1, 10);
      out.push({ x: fx, y: fy });
    }
    return out;
  }

  function pickAmbushPerimeter(interiors, fireX, fireY, countNeeded) {
    const spots = [];
    const seen = new Set();
    for (let i = 0; i < countNeeded; i++) {
      const ang = (i / Math.max(1, countNeeded)) * Math.PI * 2 + 0.35;
      let sx = clamp(Math.round(fireX + Math.cos(ang) * 4.5), 1, 16);
      let sy = clamp(Math.round(fireY + Math.sin(ang) * 3.8), 1, 10);
      if (interiors && typeof interiors.isWalkable === "function" && !interiors.isWalkable(sx, sy)) {
        const fallback = pickCampSpots(interiors, fireX, fireY, 1, seen, 3, 6)[0];
        if (fallback) { sx = fallback.x; sy = fallback.y; }
      }
      spots.push({
        startX: sx,
        startY: sy,
        endX: clamp(Math.round(fireX + Math.cos(ang) * 1.35), 1, 16),
        endY: clamp(Math.round(fireY + Math.sin(ang) * 1.25), 1, 10)
      });
    }
    return spots;
  }

  let activeCamp = null;

  function buildActors(interiors, partyMembers, fireTile, usedKit, avoidSet) {
    const actors = [];
    const hx = interiors?.hero?.rx ?? interiors?.hero?.x ?? 8;
    const hy = interiors?.hero?.ry ?? interiors?.hero?.y ?? 6;
    const followerMap = new Map();
    (interiors?.partyFollowers || []).forEach(f => {
      if (f && !f.downed) followerMap.set(f.id, f);
    });

    const totalMembers = Math.max(1, (partyMembers || []).length);
    const targets = pickCampSpots(
      interiors,
      fireTile.x,
      fireTile.y,
      totalMembers,
      avoidSet,
      usedKit ? 1.65 : 1.0,
      usedKit ? 3.4 : 2.2
    );

    const members = (partyMembers && partyMembers.length)
      ? partyMembers
      : [{ id: "hero", name: "Hero" }];

    members.forEach((m, idx) => {
      const key = idx === 0 ? "hero" : (m.id || `comp_${idx}`);
      const follower = idx > 0 ? followerMap.get(m.id) : null;
      const sx = idx === 0 ? hx : (follower?.rx ?? follower?.x ?? hx);
      const sy = idx === 0 ? hy : (follower?.ry ?? follower?.y ?? hy);
      const tgt = targets[idx] || { x: fireTile.x, y: fireTile.y };
      actors.push({
        key,
        name: m.name || "Hero",
        startX: sx,
        startY: sy,
        targetX: tgt.x,
        targetY: tgt.y,
        enterY: usedKit ? tgt.y + 0.24 : tgt.y,
        rx: sx,
        ry: sy,
        alpha: 1,
        isMoving: false,
        walkCycle: 0
      });
    });
    return actors;
  }

  function makeParticles(count, seedStep = 1.37) {
    return Array.from({ length: count }, (_, i) => ({
      seed: i * seedStep,
      offX: ((i % 5) - 2) * 0.06,
      offsetX: ((i % 5) - 2) * 0.08,
      speed: 0.55 + (i % 4) * 0.16
    }));
  }

  function startOnBattlemap(interiors, opts = {}) {
    if (!interiors || !interiors.active) {
      if (typeof opts.onDarkMidpoint === "function") opts.onDarkMidpoint();
      if (typeof opts.onFinish === "function") opts.onFinish();
      return;
    }

    const hx = Math.round(interiors.hero?.x ?? 8);
    const hy = Math.round(interiors.hero?.y ?? 6);
    const avoid = new Set([`${hx},${hy}`]);

    const fireSpot = pickCampSpots(interiors, hx, hy, 1, avoid, 1, 2)[0] || { x: hx, y: hy };
    const usedKit = !!opts.usedKit;
    const actors = buildActors(interiors, opts.partyMembers, fireSpot, usedKit, avoid);
    const torches = usedKit ? pickCampSpots(interiors, fireSpot.x, fireSpot.y, 4, avoid, 2.2, 4.3) : [];
    const monsters = opts.ambushed
      ? pickAmbushPerimeter(interiors, fireSpot.x, fireSpot.y, clamp(opts.monsterCount || 4, 3, 6))
      : [];

    const durations = {
      pitch: usedKit ? 1550 : 950,
      settle: usedKit ? 2100 : 1550,
      fade_out: 1550,
      dark_hold: 550,
      wake: 2150
    };

    activeCamp = {
      kind: "rest",
      mode: opts.mode || "long",
      usedKit,
      kitRarity: opts.kitRarity || "common",
      ambushed: !!opts.ambushed,
      monsterImg: opts.monsterImg || "",
      monsterName: opts.monsterName || "Night Stalkers",
      fireTile: fireSpot,
      actors,
      torches,
      monsters,
      embers: makeParticles(18, 1.13),
      smokePuffs: makeParticles(14, 1.49),
      durations,
      phase: "pitch",
      phaseStartTs: null,
      midpointFired: false,
      propScale: 0.22,
      tentGlow: 0,
      eveningAlpha: 0,
      blackAlpha: 0,
      nightTintAlpha: 0,
      dawnTintAlpha: 0,
      campfireSmokingOnly: false,
      monsterProgress: 0,
      caption: opts.mode === "long"
        ? (usedKit ? "⛺ Pitching tents and perimeter torches on the battlemap..." : "🔥 Kindling a campfire on the battlemap...")
        : "🔥 Gathering around the campfire to catch your breath...",
      onDarkMidpoint: opts.onDarkMidpoint,
      onFinish: opts.onFinish
    };
  }

  function playMorningAfterOnBattlemap(interiors, opts = {}) {
    if (!interiors || !interiors.active) {
      if (typeof opts.onFinish === "function") opts.onFinish();
      return;
    }
    const hx = Math.round(interiors.hero?.x ?? 8);
    const hy = Math.round(interiors.hero?.y ?? 6);
    const avoid = new Set([`${hx},${hy}`]);
    const fireSpot = pickCampSpots(interiors, hx, hy, 1, avoid, 1, 2)[0] || { x: hx, y: hy };

    activeCamp = {
      kind: "morning_after",
      mode: opts.mode || "long",
      usedKit: false,
      kitRarity: "common",
      ambushed: false,
      fireTile: fireSpot,
      actors: [],
      torches: [],
      monsters: [],
      embers: [],
      smokePuffs: makeParticles(14, 1.49),
      durations: { wake: 2150 },
      phase: "fade_in_morning",
      phaseStartTs: null,
      midpointFired: true,
      propScale: 1,
      tentGlow: 0,
      eveningAlpha: 0,
      blackAlpha: 1,
      nightTintAlpha: 0,
      dawnTintAlpha: 0.14,
      campfireSmokingOnly: true,
      monsterProgress: 0,
      caption: opts.caption || "🌅 Morning fades in over the smoking campfire ashes — the party is rested and ready!",
      onFinish: opts.onFinish
    };
  }

  function update(interiors, ts) {
    const c = activeCamp;
    if (!c) return;
    if (c.phaseStartTs === null) c.phaseStartTs = ts;
    const elapsed = Math.max(0, ts - c.phaseStartTs);

    if (c.phase === "pitch") {
      const p = clamp(elapsed / c.durations.pitch, 0, 1);
      c.propScale = lerp(0.22, 1, smoothstep(p));
      c.eveningAlpha = c.mode === "long" ? lerp(0, 0.18, p) : lerp(0, 0.08, p);
      if (p >= 1) {
        c.phase = "settle";
        c.phaseStartTs = ts;
        c.caption = c.usedKit
          ? "🛌 Party members walk inside their tents as lantern light warms the camp..."
          : "🔥 Companions gather close around the flickering firelight...";
      }
    } else if (c.phase === "settle") {
      const p = clamp(elapsed / c.durations.settle, 0, 1);
      const walkT = smoothstep(clamp(p / 0.78, 0, 1));
      c.eveningAlpha = c.mode === "long" ? lerp(0.18, 0.36, p) : lerp(0.08, 0.18, p);
      c.actors.forEach((a) => {
        a.rx = lerp(a.startX, a.targetX, walkT);
        a.ry = lerp(a.startY, a.enterY, walkT);
        const moving = walkT < 0.98;
        a.isMoving = moving;
        a.walkCycle = moving ? (p * 18) : 0;
        if (c.usedKit) {
          a.alpha = p > 0.62 ? clamp(1 - (p - 0.62) / 0.30, 0, 1) : 1;
        }
      });
      if (c.usedKit && p > 0.60) {
        c.tentGlow = clamp((p - 0.60) / 0.35, 0, 1);
      }
      if (p >= 1) {
        c.phase = "fade_out";
        c.phaseStartTs = ts;
        c.caption = c.mode === "long" ? "🌙 Night settles quietly over the camp..." : "⏳ Resting beside the embers...";
      }
    } else if (c.phase === "fade_out") {
      const p = clamp(elapsed / c.durations.fade_out, 0, 1);
      c.blackAlpha = smoothstep(p);
      if (p >= 1) {
        c.phase = "dark_hold";
        c.phaseStartTs = ts;
        if (!c.midpointFired) {
          c.midpointFired = true;
          if (typeof c.onDarkMidpoint === "function") c.onDarkMidpoint();
        }
      }
    } else if (c.phase === "dark_hold") {
      c.blackAlpha = 1;
      const p = clamp(elapsed / c.durations.dark_hold, 0, 1);
      if (p >= 1) {
        c.phaseStartTs = ts;
        c.eveningAlpha = 0;
        if (c.ambushed) {
          c.phase = "fade_in_ambush";
          c.nightTintAlpha = 0.50;
          c.campfireSmokingOnly = true;
          c.caption = `⚠️ AMBUSH! ${c.monsterName} surround the darkened camp!`;
        } else {
          c.phase = "fade_in_morning";
          c.campfireSmokingOnly = true;
          c.caption = c.mode === "long"
            ? "🌅 Dawn arrives — smoke curls from the dead fire as the party wakes refreshed!"
            : "💨 Smoke drifts from the embers as the party rises, healed and ready!";
        }
      }
    } else if (c.phase === "fade_in_ambush") {
      const p = clamp(elapsed / c.durations.wake, 0, 1);
      c.blackAlpha = clamp(1 - smoothstep(p / 0.55), 0, 1);
      c.nightTintAlpha = 0.50;
      c.tentGlow = Math.max(0, 1 - p * 2.2);
      c.monsterProgress = smoothstep(clamp((p - 0.12) / 0.78, 0, 1));
      if (c.usedKit) {
        const emergeT = smoothstep(clamp((p - 0.15) / 0.55, 0, 1));
        c.actors.forEach((a) => {
          a.alpha = emergeT;
          a.rx = lerp(a.targetX, a.startX, emergeT);
          a.ry = lerp(a.enterY, a.startY, emergeT);
          a.isMoving = emergeT > 0.05 && emergeT < 0.95;
          a.walkCycle = p * 16;
        });
      }
      if (p >= 1) {
        const cb = c.onFinish;
        activeCamp = null;
        if (typeof cb === "function") cb();
      }
    } else if (c.phase === "fade_in_morning") {
      const p = clamp(elapsed / c.durations.wake, 0, 1);
      c.blackAlpha = clamp(1 - smoothstep(p / 0.55), 0, 1);
      c.dawnTintAlpha = lerp(0.14, 0, p);
      c.tentGlow = 0;
      if (c.usedKit) {
        const emergeT = smoothstep(clamp((p - 0.25) / 0.50, 0, 1));
        c.actors.forEach((a) => {
          a.alpha = emergeT;
          a.rx = lerp(a.targetX, a.startX, emergeT);
          a.ry = lerp(a.enterY, a.startY, emergeT);
          a.isMoving = emergeT > 0.05 && emergeT < 0.95;
          a.walkCycle = p * 14;
        });
        c.propScale = p > 0.65 ? clamp(1 - (p - 0.65) / 0.30, 0, 1) : 1;
      }
      if (p >= 1) {
        const cb = c.onFinish;
        activeCamp = null;
        if (typeof cb === "function") cb();
      }
    }
  }

  function getActorOverride(key) {
    const c = activeCamp;
    if (!c || !Array.isArray(c.actors) || c.actors.length === 0) return null;
    return c.actors.find(a => a.key === key) || null;
  }

  function drawUnderTokens(ctx, w, h, cw, ch, ts) {
    const c = activeCamp;
    if (!c) return;
    const u = Math.min(cw, ch);
    const fx = (c.fireTile.x + 0.5) * cw;
    const fy = (c.fireTile.y + 0.5) * ch;

    // 0. Evening twilight darkening before fade-to-black so fire/torchlight pops against terrain
    if (c.eveningAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(6, 11, 30, ${c.eveningAlpha})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 1. Flickering Campfire Ground Light Pool + Sprite
    if (!c.campfireSmokingOnly) {
      drawFireLightPool(ctx, fx, fy, u * 2.55 * c.propScale, fireFlicker(ts, 0.3), 1.0);
    }

    const fireIm = getImg(c.campfireSmokingOnly ? CAMP_SPRITES.campfire_ashes : CAMP_SPRITES.campfire_lit);
    if (fireIm && fireIm._ready && !fireIm._failed) {
      const sz = u * 1.24 * c.propScale;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.drawImage(fireIm, -sz * 0.5, -sz * 0.5, sz, sz);
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(c.propScale, c.propScale);
      ctx.translate(-fx, -fy);
      drawTopDownCampfireFallback(ctx, fx, fy, u, ts, c.campfireSmokingOnly);
      ctx.restore();
    }

    // 2. Perimeter Torch Firelight Pools + Stakes
    if (c.usedKit && c.torches.length) {
      const torchIm = getImg(CAMP_SPRITES.torch_stake);
      c.torches.forEach((t, idx) => {
        const tx = (t.x + 0.5) * cw;
        const ty = (t.y + 0.5) * ch;
        drawFireLightPool(ctx, tx, ty, u * 1.45 * c.propScale, fireFlicker(ts, idx * 1.9), 0.78);
        if (torchIm && torchIm._ready && !torchIm._failed) {
          const sz = u * 0.82 * c.propScale;
          ctx.drawImage(torchIm, tx - sz * 0.5, ty - sz * 0.5, sz, sz);
        }
      });
    }

    // 3. Tent ground contact shadows & warm doorway lantern spill on grass/dirt
    if (c.usedKit && c.actors.length && c.propScale > 0.05) {
      for (const a of c.actors) {
        const tx = (a.targetX + 0.5) * cw;
        const ty = (a.targetY + 0.5) * ch;
        ctx.save();
        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.beginPath();
        ctx.ellipse(tx, ty + u * 0.22 * c.propScale, u * 0.66 * c.propScale, u * 0.44 * c.propScale, 0, 0, Math.PI * 2);
        ctx.fill();
        if (c.tentGlow > 0.02) {
          const doorY = ty + u * 0.42 * c.propScale;
          const lg = ctx.createRadialGradient(tx, doorY, 2, tx, doorY, u * 0.95);
          lg.addColorStop(0, `rgba(253, 224, 71, ${0.46 * c.tentGlow})`);
          lg.addColorStop(0.55, `rgba(251, 146, 60, ${0.22 * c.tentGlow})`);
          lg.addColorStop(1, "rgba(251, 146, 60, 0)");
          ctx.globalCompositeOperation = "lighter";
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(tx, doorY, u * 0.95, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  function drawOverTokens(ctx, w, h, cw, ch, ts) {
    const c = activeCamp;
    if (!c) return;
    const u = Math.min(cw, ch);
    const fx = (c.fireTile.x + 0.5) * cw;
    const fy = (c.fireTile.y + 0.5) * ch;

    // 1. Live Burning Campfire Flame & Ember Sparks OR Morning Dying Embers & Ash Smoke
    if (c.campfireSmokingOnly) {
      drawAshEmberAndSmoke(ctx, fx, fy, u, ts, c.smokePuffs);
    } else {
      drawCampfireFlameAnim(ctx, fx, fy, u, ts, c.propScale, c.embers);
    }

    // 2. Torch Flame Glows & Micro-Sparks
    if (c.usedKit && c.torches.length && !c.campfireSmokingOnly) {
      c.torches.forEach((t, idx) => {
        drawTorchFlameOverlay(ctx, (t.x + 0.5) * cw, (t.y + 0.5) * ch, u, ts, c.propScale, idx);
      });
    }

    // 3. Upright Painted Tents + Interior Lantern Glow (drawn over tucked-in actors)
    if (c.usedKit && c.actors.length && c.propScale > 0.03) {
      const tentIm = getImg(CAMP_SPRITES[tentSpriteKeyForRarity(c.kitRarity)], CAMP_SPRITES.tent_basic);
      for (const a of c.actors) {
        const tx = (a.targetX + 0.5) * cw;
        const ty = (a.targetY + 0.5) * ch;
        if (tentIm && tentIm._ready && !tentIm._failed) {
          const tw = u * 1.48 * c.propScale;
          ctx.drawImage(tentIm, tx - tw * 0.5, ty - tw * 0.5, tw, tw);
        } else {
          drawTopDownTentFallback(ctx, tx, ty, u, c.propScale, c.kitRarity);
        }

        // Warm interior candle-glow radiating through tent fabric while sleeping inside
        if (c.tentGlow > 0.02) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const pulseGlow = c.tentGlow * (0.85 + 0.15 * Math.sin(ts * 0.006 + tx));
          const ig = ctx.createRadialGradient(tx, ty + u * 0.1, 2, tx, ty + u * 0.1, u * 0.68 * c.propScale);
          ig.addColorStop(0, `rgba(253, 224, 71, ${0.32 * pulseGlow})`);
          ig.addColorStop(0.6, `rgba(249, 115, 22, ${0.14 * pulseGlow})`);
          ig.addColorStop(1, "rgba(249, 115, 22, 0)");
          ctx.fillStyle = ig;
          ctx.beginPath();
          ctx.arc(tx, ty + u * 0.1, u * 0.68 * c.propScale, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Astral rune shimmer for Legendary/Fabled Sanctuary Pavilion
        if ((c.kitRarity === "legendary" || c.kitRarity === "fabled") && c.propScale > 0.4) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const shimmer = 0.35 + 0.35 * Math.sin(ts * 0.004 + tx);
          const ag = ctx.createRadialGradient(tx, ty - u * 0.05, 2, tx, ty - u * 0.05, u * 0.60);
          ag.addColorStop(0, `rgba(250, 204, 21, ${0.18 * shimmer})`);
          ag.addColorStop(0.6, `rgba(99, 102, 241, ${0.12 * shimmer})`);
          ag.addColorStop(1, "rgba(99, 102, 241, 0)");
          ctx.fillStyle = ag;
          ctx.beginPath();
          ctx.arc(tx, ty - u * 0.05, u * 0.60, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 4. Night Ambush Tint or Morning Dawn Wash
    if (c.nightTintAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(5, 10, 28, ${c.nightTintAlpha})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    } else if (c.dawnTintAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(251, 191, 36, ${c.dawnTintAlpha})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 5. Ambush Monsters rushing camp at night
    if (c.phase === "fade_in_ambush" && c.monsters.length) {
      const mIm = getImg(c.monsterImg);
      const mr = u * 0.44;
      for (const m of c.monsters) {
        const mx = lerp(m.startX, m.endX, c.monsterProgress) * cw + cw * 0.5;
        const my = lerp(m.startY, m.endY, c.monsterProgress) * ch + ch * 0.5;
        ctx.save();
        ctx.fillStyle = "rgba(0,0,0,0.55)";
        ctx.beginPath();
        ctx.ellipse(mx, my + mr * 0.68, mr * 0.85, mr * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fillStyle = "#450a0a";
        ctx.fill();
        if (mIm && mIm._ready && !mIm._failed) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(mx, my, mr - 1.5, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(mIm, mx - mr, my - mr, mr * 2, mr * 2);
          ctx.restore();
        } else {
          ctx.font = `bold ${Math.round(mr)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fecaca";
          ctx.fillText("👹", mx, my);
        }
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 6. Slow Fade to Black during Rest
    if (c.blackAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(0, 0, 0, ${clamp(c.blackAlpha, 0, 1)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 7. Sleek bottom caption pill over battlemap
    if (c.caption) {
      ctx.save();
      ctx.font = `600 ${Math.max(11, Math.round(ch * 0.23))}px Inter, sans-serif`;
      const padX = 16;
      const boxW = Math.min(w - 24, ctx.measureText(c.caption).width + padX * 2);
      const boxH = 30;
      const bx = (w - boxW) * 0.5;
      const by = h - boxH - 12;
      ctx.fillStyle = c.phase === "fade_in_ambush" ? "rgba(69, 10, 10, 0.90)" : "rgba(12, 10, 9, 0.86)";
      ctx.strokeStyle = c.phase === "fade_in_ambush" ? "rgba(239, 68, 68, 0.85)" : "rgba(217, 119, 6, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, boxW, boxH, 10);
      else ctx.rect(bx, by, boxW, boxH);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = c.phase === "fade_in_ambush" ? "#fecaca" : "#fef3c7";
      ctx.fillText(c.caption, w * 0.5, by + boxH * 0.5 + 0.5, boxW - 14);
      ctx.restore();
    }
  }

  function skipActive() {
    if (!activeCamp) return;
    const c = activeCamp;
    if (!c.midpointFired && typeof c.onDarkMidpoint === "function") {
      c.midpointFired = true;
      c.onDarkMidpoint();
    }
    const cb = c.onFinish;
    activeCamp = null;
    if (typeof cb === "function") cb();
  }

  const api = {
    CAMP_SPRITES,
    startOnBattlemap,
    playMorningAfterOnBattlemap,
    update,
    drawUnderTokens,
    drawOverTokens,
    getActorOverride,
    skipActive,
    isActive: () => !!activeCamp,
    getDebugState: () => activeCamp
  };

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.CampRest = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
