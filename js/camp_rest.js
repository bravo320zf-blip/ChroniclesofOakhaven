/* ============================================================
   CHRONICLES OF OAKHAVEN — ON-BATTLEMAP CAMPING & REST ENGINE
   Renders directly on the live Outskirts battlemap (town_interiors.js):
   - Pitches campfire (+ 1 tent per living party member & torches when
     a Camping Kit is used) directly on walkable battlemap tiles
   - Hero & companions walk smoothly around the campfire or into tents
   - Slowly fades the battlemap to black as the party rests
   - Fades in either to:
     (a) Nighttime with monsters rushing camp (ambush!)
     (b) Golden morning with a smoking dead campfire (peaceful wake-up)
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
    if (!src) return null;
    if (typeof Image === "undefined") return null;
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

  function tentSpriteKeyForRarity(rarity) {
    if (rarity === "legendary" || rarity === "fabled") return "tent_grand";
    if (rarity === "rare" || rarity === "very_rare") return "tent_expedition";
    return "tent_basic";
  }

  function tentPaletteForRarity(rarity) {
    if (rarity === "legendary" || rarity === "fabled") {
      return { main: "#4338ca", ridge: "#f59e0b", trim: "#fde68a", roofSide: "#312e81" };
    }
    if (rarity === "rare" || rarity === "very_rare") {
      return { main: "#854d0e", ridge: "#d97706", trim: "#fef08a", roofSide: "#713f12" };
    }
    return { main: "#785838", ridge: "#a8845a", trim: "#57402a", roofSide: "#5e4328" };
  }

  // Strict top-down battlemap-matched procedural fallbacks (used only until images/camp/*.png exist)
  function drawTopDownCampfire(ctx, px, py, u, ts, smokingOnly) {
    ctx.save();
    // Charred pit
    ctx.fillStyle = "rgba(18, 13, 10, 0.85)";
    ctx.beginPath();
    ctx.arc(px, py, u * 0.34, 0, Math.PI * 2);
    ctx.fill();

    // Stone ring (8 top-down cobblestones)
    const stones = ["#57534e", "#78716c", "#44403c", "#6b6661"];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      const sx = px + Math.cos(a) * u * 0.34;
      const sy = py + Math.sin(a) * u * 0.34;
      ctx.fillStyle = stones[i % stones.length];
      ctx.beginPath();
      ctx.ellipse(sx, sy, u * 0.11, u * 0.085, a, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Crossed charred logs
    for (const ang of [0.55, -0.55, 1.55]) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.fillStyle = smokingOnly ? "#292524" : "#4a2c14";
      ctx.fillRect(-u * 0.24, -u * 0.05, u * 0.48, u * 0.10);
      ctx.restore();
    }

    if (smokingOnly) {
      // Glowing dying ember dots in ash center
      ctx.fillStyle = "rgba(168, 162, 158, 0.55)";
      ctx.beginPath();
      ctx.arc(px, py, u * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(234, 88, 12, 0.55)";
      ctx.beginPath();
      ctx.arc(px - u * 0.04, py + u * 0.03, u * 0.04, 0, Math.PI * 2);
      ctx.arc(px + u * 0.06, py - u * 0.02, u * 0.03, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Top-down bright firelight & flame petals
      const f = 0.85 + 0.15 * Math.sin(ts / 90);
      const grad = ctx.createRadialGradient(px, py, 2, px, py, u * 1.9 * f);
      grad.addColorStop(0, "rgba(254, 240, 138, 0.52)");
      grad.addColorStop(0.35, "rgba(251, 146, 60, 0.26)");
      grad.addColorStop(1, "rgba(234, 88, 12, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.9 * f, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.arc(px, py, u * 0.20 * f, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(px + Math.sin(ts / 110) * u * 0.03, py - u * 0.02, u * 0.12 * f, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawTopDownTent(ctx, px, py, u, scale, facingAngle, rarity, litGlow) {
    if (scale <= 0.03) return;
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(scale, scale);
    ctx.rotate(facingAngle || 0);

    const w = u * 1.12;
    const h = u * 0.92;
    const pal = tentPaletteForRarity(rarity);

    // Ground cast shadow
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(-w * 0.52, -h * 0.44, w * 1.08, h * 0.96);

    // Corner guy-ropes & wooden stakes
    ctx.strokeStyle = "#d6d3d1";
    ctx.lineWidth = 1;
    const corners = [[-w * 0.5, -h * 0.46], [w * 0.5, -h * 0.46], [-w * 0.5, h * 0.46], [w * 0.5, h * 0.46]];
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx * 0.85, cy * 0.85);
      ctx.lineTo(cx * 1.15, cy * 1.15);
      ctx.stroke();
      ctx.fillStyle = "#a16207";
      ctx.beginPath();
      ctx.arc(cx * 1.15, cy * 1.15, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Left roof slope (top-down pitched A-frame canvas)
    ctx.fillStyle = pal.main;
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.rect(-w * 0.5, -h * 0.46, w * 0.5, h * 0.92);
    ctx.fill();
    ctx.stroke();

    // Right roof slope (shaded slightly darker)
    ctx.fillStyle = pal.roofSide;
    ctx.beginPath();
    ctx.rect(0, -h * 0.46, w * 0.5, h * 0.92);
    ctx.fill();
    ctx.stroke();

    // Warm interior lantern glow permeating tent roof when occupied
    if (litGlow > 0.02) {
      const lg = ctx.createRadialGradient(0, 0, 2, 0, 0, w * 0.72);
      lg.addColorStop(0, `rgba(253, 224, 71, ${0.42 * litGlow})`);
      lg.addColorStop(0.55, `rgba(251, 146, 60, ${0.22 * litGlow})`);
      lg.addColorStop(1, "rgba(251, 146, 60, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.72, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center ridgepole beam
    ctx.strokeStyle = pal.ridge;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.50);
    ctx.lineTo(0, h * 0.50);
    ctx.stroke();

    // Open entrance flap at bottom (+Y in local rotated space faces campfire)
    ctx.fillStyle = litGlow > 0.05 ? "#fb923c" : "#1c1917";
    ctx.beginPath();
    ctx.moveTo(-w * 0.22, h * 0.46);
    ctx.lineTo(0, h * 0.18);
    ctx.lineTo(w * 0.22, h * 0.46);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawTopDownTorch(ctx, px, py, u, ts, scale) {
    if (scale <= 0.05) return;
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(scale, scale);
    const f = 0.85 + 0.15 * Math.sin(ts / 85 + px);
    const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, u * 0.95 * f);
    grad.addColorStop(0, "rgba(254, 240, 138, 0.48)");
    grad.addColorStop(0.45, "rgba(251, 146, 60, 0.18)");
    grad.addColorStop(1, "rgba(251, 146, 60, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, u * 0.95 * f, 0, Math.PI * 2);
    ctx.fill();

    // Wooden stake post cap
    ctx.fillStyle = "#573b22";
    ctx.beginPath();
    ctx.arc(0, 0, u * 0.11, 0, Math.PI * 2);
    ctx.fill();
    // Bright ember head
    ctx.fillStyle = "#fb923c";
    ctx.beginPath();
    ctx.arc(0, 0, u * 0.09 * f, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(0, 0, u * 0.05 * f, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Pick walkable tiles near anchor without colliding with excluded coordinates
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
    // Fallback if cramped map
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
      usedKit ? 1.5 : 1.0,
      usedKit ? 3.2 : 2.2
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
      const faceAng = Math.atan2(fireTile.y - tgt.y, fireTile.x - tgt.x) - Math.PI / 2;
      actors.push({
        key,
        name: m.name || "Hero",
        startX: sx,
        startY: sy,
        targetX: tgt.x,
        targetY: tgt.y,
        rx: sx,
        ry: sy,
        alpha: 1,
        isMoving: false,
        walkCycle: 0,
        tentAngle: faceAng
      });
    });
    return actors;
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

    // Put campfire on a walkable adjacent tile near the hero
    const fireSpot = pickCampSpots(interiors, hx, hy, 1, avoid, 1, 2)[0] || { x: hx, y: hy };
    const usedKit = !!opts.usedKit;
    const actors = buildActors(interiors, opts.partyMembers, fireSpot, usedKit, avoid);
    const torches = usedKit ? pickCampSpots(interiors, fireSpot.x, fireSpot.y, 4, avoid, 2.2, 4.2) : [];
    const monsters = opts.ambushed
      ? pickAmbushPerimeter(interiors, fireSpot.x, fireSpot.y, clamp(opts.monsterCount || 4, 3, 6))
      : [];

    const durations = {
      pitch: usedKit ? 1500 : 950,
      settle: usedKit ? 2000 : 1500,
      fade_out: 1500,
      dark_hold: 550,
      wake: opts.ambushed ? 2100 : 2100
    };

    const smokePuffs = Array.from({ length: 14 }, (_, i) => ({
      seed: i * 1.37,
      offsetX: ((i % 5) - 2) * 0.08,
      speed: 0.45 + (i % 4) * 0.14
    }));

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
      smokePuffs,
      durations,
      phase: "pitch",
      phaseStartTs: null,
      midpointFired: false,
      propScale: 0.25,
      tentGlow: 0,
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
      smokePuffs: Array.from({ length: 14 }, (_, i) => ({
        seed: i * 1.37,
        offsetX: ((i % 5) - 2) * 0.08,
        speed: 0.45 + (i % 4) * 0.14
      })),
      durations: { wake: 2100 },
      phase: "fade_in_morning",
      phaseStartTs: null,
      midpointFired: true,
      propScale: 1,
      tentGlow: 0,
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
      c.propScale = lerp(0.25, 1, smoothstep(p));
      if (p >= 1) {
        c.phase = "settle";
        c.phaseStartTs = ts;
        c.caption = c.usedKit
          ? "🛌 Party members walk into their tents while firelight warms the night..."
          : "🔥 Companions gather close around the crackling campfire...";
      }
    } else if (c.phase === "settle") {
      const p = clamp(elapsed / c.durations.settle, 0, 1);
      const walkT = smoothstep(clamp(p / 0.80, 0, 1));
      c.actors.forEach((a) => {
        a.rx = lerp(a.startX, a.targetX, walkT);
        a.ry = lerp(a.startY, a.targetY, walkT);
        const moving = walkT < 0.99;
        a.isMoving = moving;
        a.walkCycle = moving ? (p * 18) : 0;
        if (c.usedKit) {
          a.alpha = p > 0.65 ? clamp(1 - (p - 0.65) / 0.30, 0, 1) : 1;
        }
      });
      if (c.usedKit && p > 0.65) {
        c.tentGlow = clamp((p - 0.65) / 0.35, 0, 1);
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
          a.ry = lerp(a.targetY, a.startY, emergeT);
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
          a.ry = lerp(a.targetY, a.startY, emergeT);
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

    // 1. Campfire / Smoking Ashes sprite (with top-down procedural fallback)
    const fireIm = getImg(c.campfireSmokingOnly ? CAMP_SPRITES.campfire_ashes : CAMP_SPRITES.campfire_lit);
    if (fireIm && fireIm._ready && !fireIm._failed) {
      const sz = u * 1.05 * c.propScale;
      if (!c.campfireSmokingOnly) {
        const f = 0.88 + 0.12 * Math.sin(ts / 90);
        const grad = ctx.createRadialGradient(fx, fy, 4, fx, fy, u * 2.1 * f);
        grad.addColorStop(0, "rgba(253, 224, 71, 0.36)");
        grad.addColorStop(0.5, "rgba(251, 146, 60, 0.14)");
        grad.addColorStop(1, "rgba(251, 146, 60, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fx, fy, u * 2.1 * f, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      ctx.translate(fx, fy);
      ctx.drawImage(fireIm, -sz * 0.5, -sz * 0.5, sz, sz);
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(c.propScale, c.propScale);
      ctx.translate(-fx, -fy);
      drawTopDownCampfire(ctx, fx, fy, u, ts, c.campfireSmokingOnly);
      ctx.restore();
    }

    // 2. Perimeter Torches
    if (c.usedKit && c.torches.length) {
      const torchIm = getImg(CAMP_SPRITES.torch_stake);
      for (const t of c.torches) {
        const tx = (t.x + 0.5) * cw;
        const ty = (t.y + 0.5) * ch;
        if (torchIm && torchIm._ready && !torchIm._failed) {
          const sz = u * 0.65 * c.propScale;
          ctx.drawImage(torchIm, tx - sz * 0.5, ty - sz * 0.5, sz, sz);
        } else {
          drawTopDownTorch(ctx, tx, ty, u, ts, c.propScale);
        }
      }
    }
  }

  function drawOverTokens(ctx, w, h, cw, ch, ts) {
    const c = activeCamp;
    if (!c) return;
    const u = Math.min(cw, ch);
    const fx = (c.fireTile.x + 0.5) * cw;
    const fy = (c.fireTile.y + 0.5) * ch;

    // 1. Tents (drawn above tucked-in actors so players visibly enter & disappear inside their tents)
    if (c.usedKit && c.actors.length) {
      const tentIm = getImg(CAMP_SPRITES[tentSpriteKeyForRarity(c.kitRarity)], CAMP_SPRITES.tent_basic);
      for (const a of c.actors) {
        const tx = (a.targetX + 0.5) * cw;
        const ty = (a.targetY + 0.5) * ch;
        if (tentIm && tentIm._ready && !tentIm._failed) {
          if (c.propScale > 0.03) {
            ctx.save();
            ctx.translate(tx, ty);
            ctx.scale(c.propScale, c.propScale);
            ctx.rotate(a.tentAngle || 0);
            if (c.tentGlow > 0.02) {
              const lg = ctx.createRadialGradient(0, 0, 4, 0, 0, u * 0.85);
              lg.addColorStop(0, `rgba(253, 224, 71, ${0.42 * c.tentGlow})`);
              lg.addColorStop(1, "rgba(251, 146, 60, 0)");
              ctx.fillStyle = lg;
              ctx.beginPath();
              ctx.arc(0, 0, u * 0.85, 0, Math.PI * 2);
              ctx.fill();
            }
            const tw = u * 1.25;
            ctx.drawImage(tentIm, -tw * 0.5, -tw * 0.5, tw, tw);
            ctx.restore();
          }
        } else {
          drawTopDownTent(ctx, tx, ty, u, c.propScale, a.tentAngle, c.kitRarity, c.tentGlow);
        }
      }
    }

    // 2. Morning Smoking Ashes / Night Fire Sparks
    if (c.campfireSmokingOnly) {
      ctx.save();
      for (const puff of c.smokePuffs) {
        const loop = ((ts * 0.00045 * puff.speed) + puff.seed) % 1;
        const sx = fx + Math.sin(loop * 5 + puff.seed) * u * 0.16 + puff.offsetX * u;
        const sy = fy - loop * u * 1.25;
        const rad = u * (0.10 + loop * 0.24);
        ctx.fillStyle = `rgba(214, 211, 209, ${(1 - loop) * 0.42})`;
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Night Tint or Warm Dawn Wash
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

    // 4. Ambush Monsters rushing camp at night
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

    // 5. Slow Fade to Black during Rest
    if (c.blackAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(0, 0, 0, ${clamp(c.blackAlpha, 0, 1)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 6. Sleek bottom caption pill over battlemap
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
