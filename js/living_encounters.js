/* ============================================================
   CHRONICLES OF OAKHAVEN — LIVING WORLD ENCOUNTERS
   Replaces generic map sparkles with unique on-map scenes,
   animated campfires/actors, party-wide Survival checks,
   road-walking Traveling Merchants with live trading, and
   10-second Bandit-vs-Merchant road ambushes (3 outcomes).
   ============================================================ */
(function (global) {
  "use strict";

  const SPRITES = {};
  function getSprite(src) {
    if (!src || typeof Image === "undefined") return null;
    if (!SPRITES[src]) {
      const im = new Image();
      im._ready = false;
      im.onload = () => { im._ready = true; };
      im.onerror = () => { im._failed = true; };
      im.src = src;
      SPRITES[src] = im;
    }
    return SPRITES[src];
  }

  const CAMP_IMG = {
    fire: "images/camp/campfire_lit.png",
    ashes: "images/camp/campfire_ashes.png",
    tent: "images/camp/tent_basic.png",
    tentExp: "images/camp/tent_expedition.png",
    torch: "images/camp/torch_stake.png"
  };

  // Preload lightweight camp sprites in browser
  if (typeof Image !== "undefined") {
    Object.values(CAMP_IMG).forEach(getSprite);
  }

  // Classify any Massive Wilderness POI or world-graph sceneZone into a unique on-map scene
  function inferPropTypeForPoi(obj) {
    if (!obj) return { propType: "cairn", isHostileCamp: false, hasCampfire: false };
    const text = `${obj.id || ""} ${obj.title || ""} ${obj.label || ""} ${obj.icon || ""}`.toLowerCase();
    const hasEnemy = !!obj.enemy;
    let propType = "cairn";
    let hasCampfire = false;
    let isHostileCamp = false;
    let actors = null;

    if (/bandit camp|outlaw|raider|smuggler|cutthroat|brigand|watch camp/.test(text)) {
      propType = /smuggler|alcove/.test(text) ? "smuggler_crates" : "bandit_camp";
      hasCampfire = /camp|fire|🔥/.test(text);
      isHostileCamp = hasEnemy;
      actors = hasEnemy ? [
        { name: obj.enemy?.name || "Outlaw Chief", img: "images/monsters/encounters/vane.webp", icon: "🗡️", isLeader: true },
        { name: "Lookout", img: "images/monsters/encounters/goblin_chief.webp", icon: "🏹", isLeader: false },
        { name: "Scout", img: "images/monsters/encounters/vane.webp", icon: "🔪", isLeader: false }
      ] : null;
    } else if (/tinker|clockwork|anvil|forge|workbench/.test(text)) {
      propType = "tinker_bench";
      isHostileCamp = hasEnemy;
    } else if (/minstrel|bard|lute|harp|ballad|melody/.test(text)) {
      propType = "minstrel_camp";
      hasCampfire = true;
    } else if (/camp|hearth|fire|🔥/.test(text)) {
      propType = "campfire";
      hasCampfire = true;
      isHostileCamp = hasEnemy;
    } else if (/rowboat|boat|skiff|ferry|pier|dock|driftwood|anchor|🚣|⚓/.test(text)) {
      propType = "boat";
      isHostileCamp = hasEnemy;
    } else if (/watermill|mill|gear|cog|wheel|⚙️/.test(text)) {
      propType = "watermill";
      isHostileCamp = hasEnemy;
    } else if (/tollhouse|bridge|viaduct|gate|arch|🌉|🏛/.test(text)) {
      propType = /bridge|viaduct|🌉/.test(text) ? "bridge" : "tollhouse";
      isHostileCamp = hasEnemy;
    } else if (/fountain|spring|well|fishpond|lotus|pool|⛲|🪷/.test(text)) {
      propType = "fountain";
    } else if (/crypt|barrow|tomb|stair|postern|niche|grave|bone|🕯|🗝/.test(text)) {
      propType = /crypt|stair|postern|barrow/.test(text) ? "crypt_stairs" : "cairn";
      isHostileCamp = hasEnemy;
    } else if (/bell|watch-bell|tower|spire|🔔/.test(text)) {
      propType = "bell";
      isHostileCamp = hasEnemy;
    } else if (/shrine|wayshrine|altar|oath-stone|saint|statue|prayer|⛩/.test(text)) {
      propType = "shrine";
    } else if (/obelisk|monolith|ley|rune|standing stone|crystal/.test(text)) {
      propType = "monolith";
    } else if (/mushroom|fung|spore|orchid|herb|grove|fairy|🍄/.test(text)) {
      propType = "mushrooms";
    } else if (/cauldron|alchem|brew|kettle|potion|🧪/.test(text)) {
      propType = "cauldron";
    } else if (/cart|wagon|caravan|merchant|peddler|🛒/.test(text)) {
      propType = "merchant_cart";
    } else if (/cage|prison|shackle/.test(text)) {
      propType = "cage";
    } else if (/chest|crate|barrel|cache|alcove|box|stash|📦/.test(text)) {
      propType = /barrel/.test(text) ? "barrel" : "chest";
    } else if (/scarecrow/.test(text)) {
      propType = "scarecrow";
    } else if (/wolf|hound|beast|den|carcass|feast|🐺/.test(text)) {
      propType = "wolf_feast";
      isHostileCamp = hasEnemy;
      actors = hasEnemy ? [
        { name: obj.enemy?.name || "Alpha Wolf", img: "images/monsters/encounters/frostfang.webp", icon: "🐺", isLeader: true },
        { name: "Pack Runner", img: "images/monsters/encounters/frostfang.webp", icon: "🐺", isLeader: false }
      ] : null;
    } else if (hasEnemy) {
      propType = "cairn";
      isHostileCamp = true;
      actors = [
        { name: obj.enemy?.name || "Warden", img: "images/monsters/encounters/vane.webp", icon: "⚔️", isLeader: true },
        { name: "Sentinel", img: "images/monsters/encounters/goblin_chief.webp", icon: "🛡️", isLeader: false }
      ];
    }

    return {
      propType,
      hasCampfire,
      isHostileCamp,
      survivalDc: obj.dc || 12,
      actors
    };
  }

  function drawMiniToken(ctx, ax, ay, rad, opts, ts) {
    const bob = opts.isMoving ? -Math.abs(Math.sin(opts.walkCycle || ts * 0.012)) * 2.4 : Math.sin(ts * 0.003 + (opts.seed || 0)) * 0.9;
    ctx.save();
    if (opts.downed) {
      ctx.globalAlpha = 0.65;
      ctx.translate(ax, ay + rad * 0.25);
      ctx.rotate(1.15);
      ctx.translate(-ax, -(ay + rad * 0.25));
    }
    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.48)";
    ctx.beginPath();
    ctx.ellipse(ax, ay + rad * 0.68, rad * 0.86, rad * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();

    const im = opts.img ? getSprite(opts.img) : null;
    if (im && im._ready) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(ax, ay + bob, rad, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(im, ax - rad, ay + bob - rad, rad * 2, rad * 2);
      ctx.restore();
    } else {
      ctx.fillStyle = opts.bg || (opts.friendly ? "#1e3a5f" : "#7f1d1d");
      ctx.beginPath();
      ctx.arc(ax, ay + bob, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = `${Math.max(10, Math.round(rad * 1.1))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(opts.icon || (opts.friendly ? "🧑" : "🗡️"), ax, ay + bob + 1);
    }

    ctx.strokeStyle = opts.ring || (opts.friendly ? "#38bdf8" : (opts.isLeader ? "#fbbf24" : "#ef4444"));
    ctx.lineWidth = opts.isLeader ? 2.6 : 2.0;
    ctx.beginPath();
    ctx.arc(ax, ay + bob, rad, 0, Math.PI * 2);
    ctx.stroke();

    if (opts.isLeader && !opts.downed) {
      ctx.font = `${Math.max(9, Math.round(rad * 0.68))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(opts.friendly ? "🛒" : "👑", ax, ay + bob - rad - 3);
    }
    ctx.restore();
  }

  function drawFireGlowAndEmbers(ctx, px, py, u, ts, scale = 1) {
    const fl = 0.88 + 0.12 * Math.sin(ts * 0.011) + 0.05 * Math.sin(ts * 0.027);
    const gr = u * 1.45 * scale * fl;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const g = ctx.createRadialGradient(px, py, u * 0.06, px, py, gr);
    g.addColorStop(0, `rgba(255, 224, 130, ${(0.52 * fl).toFixed(3)})`);
    g.addColorStop(0.45, `rgba(249, 115, 22, ${(0.24 * fl).toFixed(3)})`);
    g.addColorStop(1, "rgba(249, 115, 22, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, gr, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Rising embers
    ctx.save();
    for (let i = 0; i < 4; i++) {
      const p = ((ts * 0.0007 + i * 0.25) % 1);
      const ex = px + Math.sin(ts * 0.004 + i * 2.1) * u * 0.22;
      const ey = py - p * u * 0.9 * scale;
      ctx.fillStyle = `rgba(253, 224, 71, ${((1 - p) * 0.85).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(1.2, u * 0.036 * (1 - p * 0.5)), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLivingProp(ctx, px, py, u, propType, ts, pulse, opts) {
    const o = opts || {};
    ctx.save();
    const pt = String(propType || "cairn");

    if (pt === "bandit_camp" || pt === "goblin_camp" || pt === "raider_camp" || pt === "campfire" || pt === "npc_campfire" || pt === "bounty_camp") {
      // Optional tent beside the campfire
      if (pt !== "campfire") {
        const tentIm = getSprite(pt === "bounty_camp" ? CAMP_IMG.tentExp : CAMP_IMG.tent);
        if (tentIm && tentIm._ready) {
          const tw = u * 0.96, th = u * 0.82;
          ctx.drawImage(tentIm, px - u * 0.95, py - u * 0.68, tw, th);
        } else {
          ctx.fillStyle = pt === "bounty_camp" ? "#334155" : "#92400e";
          ctx.beginPath();
          ctx.moveTo(px - u * 0.72, py - u * 0.1);
          ctx.lineTo(px - u * 0.48, py - u * 0.56);
          ctx.lineTo(px - u * 0.24, py - u * 0.1);
          ctx.closePath();
          ctx.fill();
        }
      }
      drawFireGlowAndEmbers(ctx, px, py, u, ts, 1.0);
      const fireIm = getSprite(CAMP_IMG.fire);
      if (fireIm && fireIm._ready) {
        const fw = u * 0.78, fh = u * 0.78;
        ctx.drawImage(fireIm, px - fw * 0.5, py - fh * 0.54, fw, fh);
      } else {
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          ctx.fillStyle = "#78716c";
          ctx.beginPath();
          ctx.arc(px + Math.cos(a) * u * 0.24, py + Math.sin(a) * u * 0.18, u * 0.075, 0, Math.PI * 2);
          ctx.fill();
        }
        const f = Math.sin(ts * 0.014) * 0.06;
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.moveTo(px - u * 0.16, py + u * 0.08);
        ctx.quadraticCurveTo(px, py - u * (0.36 + f), px + u * 0.16, py + u * 0.08);
        ctx.fill();
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(px, py, u * 0.09, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "merchant_cart" || pt === "lantern_cart" || pt === "cart") {
      // Shadow
      ctx.fillStyle = "rgba(0,0,0,0.42)";
      ctx.beginPath();
      ctx.ellipse(px, py + u * 0.26, u * 0.52, u * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      // Spoked wheels
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = Math.max(2, u * 0.055);
      for (const wx of [-0.28, 0.26]) {
        ctx.beginPath();
        ctx.arc(px + wx * u, py + u * 0.18, u * 0.14, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Wooden wagon bed
      ctx.fillStyle = "#78350f";
      ctx.strokeStyle = "#29180a";
      ctx.lineWidth = 1.6;
      ctx.fillRect(px - u * 0.42, py - u * 0.08, u * 0.84, u * 0.24);
      ctx.strokeRect(px - u * 0.42, py - u * 0.08, u * 0.84, u * 0.24);
      // Canvas arched canopy
      ctx.fillStyle = pt === "cart" ? "#b45309" : "#fef3c7";
      ctx.strokeStyle = "#78350f";
      ctx.beginPath();
      ctx.moveTo(px - u * 0.4, py - u * 0.08);
      ctx.quadraticCurveTo(px, py - u * 0.52, px + u * 0.4, py - u * 0.08);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Swinging lantern
      const sw = Math.sin(ts * 0.005) * u * 0.03;
      const lx = px + u * 0.44 + sw, ly = py - u * 0.04;
      const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, u * 0.38);
      lg.addColorStop(0, "rgba(253, 224, 71, 0.72)");
      lg.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, u * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(lx, ly, u * 0.075, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt === "prison_wagon") {
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath();
      ctx.ellipse(px, py + u * 0.24, u * 0.52, u * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#292524";
      ctx.strokeStyle = "#78716c";
      ctx.lineWidth = 2;
      ctx.fillRect(px - u * 0.42, py - u * 0.28, u * 0.84, u * 0.44);
      ctx.strokeRect(px - u * 0.42, py - u * 0.28, u * 0.84, u * 0.44);
      for (const bx of [-0.26, -0.1, 0.06, 0.22]) {
        ctx.beginPath();
        ctx.moveTo(px + bx * u, py - u * 0.28);
        ctx.lineTo(px + bx * u, py + u * 0.16);
        ctx.stroke();
      }
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 2.4;
      for (const wx of [-0.28, 0.26]) {
        ctx.beginPath();
        ctx.arc(px + wx * u, py + u * 0.19, u * 0.13, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (pt === "cauldron") {
      drawFireGlowAndEmbers(ctx, px, py + u * 0.14, u * 0.65, ts, 0.65);
      // Iron pot
      ctx.fillStyle = "#1c1917";
      ctx.strokeStyle = "#57534e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py + u * 0.02, u * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Bubbling green potion surface
      const bub = 0.78 + 0.22 * Math.sin(ts * 0.008);
      ctx.fillStyle = `rgba(52, 211, 153, ${bub.toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(px, py - u * 0.05, u * 0.21, u * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 3; i++) {
        const bp = ((ts * 0.001 + i * 0.33) % 1);
        ctx.strokeStyle = `rgba(167, 243, 208, ${(1 - bp).toFixed(2)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(px + (i - 1) * u * 0.11, py - u * 0.12 - bp * u * 0.32, u * (0.04 + bp * 0.05), 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (pt === "shrine" || pt === "pilgrim_shrine" || pt === "wayshrine") {
      // Warm sacred halo
      const sg = ctx.createRadialGradient(px, py, u * 0.06, px, py, u * (0.85 + 0.1 * pulse));
      sg.addColorStop(0, "rgba(253, 224, 71, 0.38)");
      sg.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.9, 0, Math.PI * 2);
      ctx.fill();
      // Stone arch plinth
      ctx.fillStyle = "#a8a29e";
      ctx.strokeStyle = "#44403c";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px - u * 0.24, py + u * 0.26);
      ctx.lineTo(px - u * 0.2, py - u * 0.22);
      ctx.lineTo(px, py - u * 0.4);
      ctx.lineTo(px + u * 0.2, py - u * 0.22);
      ctx.lineTo(px + u * 0.24, py + u * 0.26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing candles
      for (const cxOff of [-0.14, 0, 0.14]) {
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(px + cxOff * u, py + u * 0.06 - Math.sin(ts * 0.01 + cxOff * 8) * 1.2, u * 0.045, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "monolith") {
      const mg = ctx.createRadialGradient(px, py, u * 0.05, px, py, u * 0.9);
      mg.addColorStop(0, `rgba(56, 189, 248, ${(0.35 + 0.15 * pulse).toFixed(2)})`);
      mg.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px - u * 0.18, py + u * 0.28);
      ctx.lineTo(px - u * 0.12, py - u * 0.32);
      ctx.lineTo(px, py - u * 0.44);
      ctx.lineTo(px + u * 0.12, py - u * 0.32);
      ctx.lineTo(px + u * 0.18, py + u * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing rune line
      ctx.strokeStyle = `rgba(125, 211, 252, ${(0.6 + 0.4 * pulse).toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(px, py - u * 0.24);
      ctx.lineTo(px, py + u * 0.14);
      ctx.stroke();
    } else if (pt === "mushrooms") {
      const fg = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * 0.72);
      fg.addColorStop(0, `rgba(45, 212, 191, ${(0.32 + 0.14 * pulse).toFixed(2)})`);
      fg.addColorStop(1, "rgba(45, 212, 191, 0)");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.72, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6 + 0.25;
        const mx = px + Math.cos(a) * u * 0.28;
        const my = py + Math.sin(a) * u * 0.22;
        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(mx - u * 0.025, my, u * 0.05, u * 0.09);
        ctx.fillStyle = i % 2 === 0 ? "#2dd4bf" : "#38bdf8";
        ctx.beginPath();
        ctx.arc(mx, my, u * 0.09, Math.PI, 0);
        ctx.fill();
      }
    } else if (pt === "boat") {
      // Water ripple
      const rOff = ((ts * 0.0005) % 1);
      ctx.strokeStyle = `rgba(125, 211, 252, ${((1 - rOff) * 0.6).toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(px, py + u * 0.08, u * (0.4 + rOff * 0.35), u * (0.2 + rOff * 0.15), -0.15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.save();
      ctx.translate(px, py + Math.sin(ts * 0.003) * 1.5);
      ctx.rotate(-0.18);
      ctx.fillStyle = "#78350f";
      ctx.strokeStyle = "#29180a";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-u * 0.42, 0);
      ctx.quadraticCurveTo(0, -u * 0.24, u * 0.42, 0);
      ctx.quadraticCurveTo(0, u * 0.24, -u * 0.42, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#451a03";
      ctx.beginPath();
      ctx.moveTo(-u * 0.12, -u * 0.14); ctx.lineTo(-u * 0.12, u * 0.14);
      ctx.moveTo(u * 0.12, -u * 0.14); ctx.lineTo(u * 0.12, u * 0.14);
      ctx.stroke();
      ctx.restore();
    } else if (pt === "fountain" || pt === "well") {
      ctx.fillStyle = "#78716c";
      ctx.strokeStyle = "#292524";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0ea5e9";
      ctx.beginPath();
      ctx.arc(px, py, u * 0.23, 0, Math.PI * 2);
      ctx.fill();
      const rp = ((ts * 0.001) % 1);
      ctx.strokeStyle = `rgba(224, 242, 254, ${(1 - rp).toFixed(2)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, u * (0.04 + rp * 0.19), 0, Math.PI * 2);
      ctx.stroke();
    } else if (pt === "chest" || pt === "buried_box" || pt === "smuggler_crates") {
      if (pt === "buried_box") {
        ctx.fillStyle = "#5c4033";
        ctx.beginPath();
        ctx.ellipse(px, py + u * 0.2, u * 0.4, u * 0.18, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = pt === "smuggler_crates" ? "#713f12" : "#92400e";
      ctx.strokeStyle = pt === "smuggler_crates" ? "#a16207" : "#fbbf24";
      ctx.lineWidth = 1.8;
      ctx.fillRect(px - u * 0.28, py - u * 0.15, u * 0.56, u * 0.34);
      ctx.strokeRect(px - u * 0.28, py - u * 0.15, u * 0.56, u * 0.34);
      ctx.fillStyle = "#fde047";
      ctx.fillRect(px - u * 0.05, py - u * 0.02, u * 0.1, u * 0.09);
      if (pt === "smuggler_crates") {
        const lg = ctx.createRadialGradient(px + u * 0.3, py - u * 0.14, 1, px + u * 0.3, py - u * 0.14, u * 0.45);
        lg.addColorStop(0, `rgba(251, 191, 36, ${(0.55 + 0.2 * pulse).toFixed(2)})`);
        lg.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(px + u * 0.3, py - u * 0.14, u * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "crypt_stairs" || pt === "cairn") {
      ctx.fillStyle = "#57534e";
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 1.8;
      if (pt === "crypt_stairs") {
        ctx.fillRect(px - u * 0.32, py - u * 0.24, u * 0.64, u * 0.5);
        ctx.strokeRect(px - u * 0.32, py - u * 0.24, u * 0.64, u * 0.5);
        for (let s = 0; s < 4; s++) {
          ctx.fillStyle = `rgba(12, 10, 9, ${(0.35 + s * 0.18).toFixed(2)})`;
          ctx.fillRect(px - u * 0.24, py - u * 0.16 + s * u * 0.1, u * 0.48, u * 0.08);
        }
      } else {
        ctx.beginPath();
        ctx.arc(px, py + u * 0.06, u * 0.26, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      const torchIm = getSprite(CAMP_IMG.torch);
      if (torchIm && torchIm._ready) {
        ctx.drawImage(torchIm, px + u * 0.18, py - u * 0.48, u * 0.36, u * 0.58);
      }
      drawFireGlowAndEmbers(ctx, px + u * 0.36, py - u * 0.22, u * 0.55, ts, 0.52);
    } else if (pt === "wolf_feast") {
      // Bones & dark tuft
      ctx.fillStyle = "rgba(69, 10, 10, 0.48)";
      ctx.beginPath();
      ctx.ellipse(px, py + u * 0.08, u * 0.38, u * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#e7e5e4";
      ctx.lineWidth = Math.max(2, u * 0.06);
      ctx.beginPath();
      ctx.moveTo(px - u * 0.22, py); ctx.lineTo(px + u * 0.18, py + u * 0.14);
      ctx.moveTo(px - u * 0.12, py + u * 0.18); ctx.lineTo(px + u * 0.22, py - u * 0.04);
      ctx.stroke();
    } else if (pt === "cage") {
      ctx.fillStyle = "rgba(28, 25, 23, 0.88)";
      ctx.strokeStyle = "#a8a29e";
      ctx.lineWidth = 2;
      ctx.fillRect(px - u * 0.28, py - u * 0.22, u * 0.56, u * 0.42);
      ctx.strokeRect(px - u * 0.28, py - u * 0.22, u * 0.56, u * 0.42);
      for (const bx of [-0.14, 0, 0.14]) {
        ctx.beginPath();
        ctx.moveTo(px + bx * u, py - u * 0.22);
        ctx.lineTo(px + bx * u, py + u * 0.2);
        ctx.stroke();
      }
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(px - u * 0.07, py - u * 0.02, u * 0.038, 0, Math.PI * 2);
      ctx.arc(px + u * 0.07, py - u * 0.02, u * 0.038, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt === "bell" || pt === "watermill" || pt === "bridge" || pt === "tollhouse") {
      ctx.fillStyle = "#57534e";
      ctx.strokeStyle = "#d6d3d1";
      ctx.lineWidth = 1.6;
      if (pt === "bell") {
        ctx.fillStyle = "#b45309";
        ctx.strokeStyle = "#fde68a";
        ctx.beginPath();
        ctx.moveTo(px - u * 0.22, py + u * 0.2);
        ctx.quadraticCurveTo(px - u * 0.18, py - u * 0.26, px, py - u * 0.3);
        ctx.quadraticCurveTo(px + u * 0.18, py - u * 0.26, px + u * 0.22, py + u * 0.2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pt === "watermill") {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ts * 0.0012);
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, u * 0.3, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * u * 0.32, Math.sin(a) * u * 0.32);
          ctx.stroke();
        }
        ctx.restore();
      } else {
        ctx.fillRect(px - u * 0.34, py - u * 0.2, u * 0.68, u * 0.4);
        ctx.strokeRect(px - u * 0.34, py - u * 0.2, u * 0.68, u * 0.4);
      }
    } else if (pt === "barrel") {
      ctx.fillStyle = "#92400e";
      ctx.strokeStyle = "#29180a";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(px, py, u * 0.22, u * 0.28, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#52525b";
      ctx.beginPath();
      ctx.moveTo(px - u * 0.2, py - u * 0.08); ctx.lineTo(px + u * 0.2, py - u * 0.08);
      ctx.moveTo(px - u * 0.2, py + u * 0.08); ctx.lineTo(px + u * 0.2, py + u * 0.08);
      ctx.stroke();
    } else if (pt === "tinker_bench") {
      // Shadow
      ctx.fillStyle = "rgba(0,0,0,0.42)";
      ctx.beginPath();
      ctx.ellipse(px, py + u * 0.24, u * 0.48, u * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      // Wooden workbench
      ctx.fillStyle = "#78350f";
      ctx.strokeStyle = "#29180a";
      ctx.lineWidth = 1.8;
      ctx.fillRect(px - u * 0.4, py - u * 0.08, u * 0.8, u * 0.28);
      ctx.strokeRect(px - u * 0.4, py - u * 0.08, u * 0.8, u * 0.28);
      // Warm brass workbench lamp glow
      const lg = ctx.createRadialGradient(px + u * 0.24, py - u * 0.22, 1, px + u * 0.24, py - u * 0.22, u * 0.56);
      lg.addColorStop(0, `rgba(253, 224, 71, ${(0.58 + 0.18 * pulse).toFixed(2)})`);
      lg.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(px + u * 0.24, py - u * 0.22, u * 0.56, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(px + u * 0.24, py - u * 0.22, u * 0.065, 0, Math.PI * 2);
      ctx.fill();
      // Rotating brass gears
      for (const [gx, gy, gr, dir] of [[-0.14, -0.18, 0.16, 1], [0.06, -0.26, 0.11, -1.4]]) {
        ctx.save();
        ctx.translate(px + gx * u, py + gy * u);
        ctx.rotate(ts * 0.0014 * dir);
        ctx.fillStyle = "#d97706";
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, u * gr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#451a03";
        ctx.beginPath();
        ctx.arc(0, 0, u * gr * 0.35, 0, Math.PI * 2);
        ctx.fill();
        for (let t = 0; t < 6; t++) {
          const ta = (t * Math.PI) / 3;
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = Math.max(1.5, u * 0.045);
          ctx.beginPath();
          ctx.moveTo(Math.cos(ta) * u * gr * 0.8, Math.sin(ta) * u * gr * 0.8);
          ctx.lineTo(Math.cos(ta) * u * (gr + 0.05), Math.sin(ta) * u * (gr + 0.05));
          ctx.stroke();
        }
        ctx.restore();
      }
    } else if (pt === "minstrel_camp") {
      // Cozy campfire with lute resting nearby & floating musical notes
      drawFireGlowAndEmbers(ctx, px, py, u, ts, 0.92);
      const fireIm = getSprite(CAMP_IMG.fire);
      if (fireIm && fireIm._ready) {
        const fw = u * 0.72, fh = u * 0.72;
        ctx.drawImage(fireIm, px - fw * 0.5, py - fh * 0.52, fw, fh);
      } else {
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.arc(px, py, u * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(px, py, u * 0.075, 0, Math.PI * 2);
        ctx.fill();
      }
      // Resting wooden lute
      ctx.save();
      ctx.translate(px - u * 0.36, py + u * 0.12);
      ctx.rotate(-0.55);
      ctx.fillStyle = "#b45309";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, u * 0.14, u * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(u * 0.12, 0);
      ctx.lineTo(u * 0.32, 0);
      ctx.stroke();
      ctx.restore();
      // Gently rising musical notes
      ctx.save();
      ctx.font = `700 ${Math.max(10, Math.round(u * 0.34))}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < 3; i++) {
        const p = ((ts * 0.00048 + i * 0.33) % 1);
        const nx = px + Math.sin(ts * 0.003 + i * 2.4) * u * 0.28 + (i - 1) * u * 0.14;
        const ny = py - u * 0.15 - p * u * 0.95;
        ctx.fillStyle = `rgba(254, 240, 138, ${((1 - p) * 0.85).toFixed(2)})`;
        ctx.fillText(i % 2 === 0 ? "♪" : "♫", nx, ny);
      }
      ctx.restore();
    } else if (pt === "scarecrow") {
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px, py + u * 0.3); ctx.lineTo(px, py - u * 0.24);
      ctx.moveTo(px - u * 0.28, py - u * 0.08); ctx.lineTo(px + u * 0.28, py - u * 0.08);
      ctx.stroke();
      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.arc(px, py - u * 0.26, u * 0.13, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Fallback distinctive wooden marker post (never a generic star sparkle!)
      ctx.fillStyle = "rgba(28, 25, 23, 0.88)";
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = `${Math.max(12, Math.round(u * 0.44))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(o.icon || "⛺", px, py + 1);
    }

    if (o.hovered) {
      ctx.strokeStyle = "rgba(254, 240, 138, 0.92)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(px, py, u * (0.48 + 0.05 * pulse), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawLabelPill(ctx, cx, y, w, text, borderCol = "rgba(251,191,36,0.88)", textCol = "#fef08a", bgCol = "rgba(20,16,13,0.9)") {
    ctx.save();
    ctx.font = "700 11px Inter, sans-serif";
    const tw = ctx.measureText(text).width + 16;
    const th = 20;
    const bx = Math.max(tw * 0.5 + 6, Math.min(w - tw * 0.5 - 6, cx));
    const by = Math.max(14, y);
    ctx.fillStyle = bgCol;
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(bx - tw * 0.5, by - th * 0.5, tw, th, 7);
    else ctx.rect(bx - tw * 0.5, by - th * 0.5, tw, th);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = textCol;
    ctx.fillText(text, bx, by + 0.5);
    ctx.restore();
  }

  function drawSceneZoneProp(ctx, sz, sx, sy, u, ts, pulse, hovered, mapW) {
    const meta = inferPropTypeForPoi(sz);
    drawLivingProp(ctx, sx, sy, u * 0.92, meta.propType, ts, pulse, { icon: sz.icon, hovered });
    if (hovered) {
      drawLabelPill(ctx, sx, sy - u * 0.72, mapW, `${sz.icon || "🧭"} ${sz.label || "Landmark"}`);
    }
  }

  function drawMassivePoiScene(ctx, sp, sx, sy, u, ts, pulse, hovered, mapW, speechQueue) {
    const poi = sp.poi || sp;
    const meta = inferPropTypeForPoi(poi);
    drawLivingProp(ctx, sx, sy, u * 1.02, meta.propType, ts, pulse, { icon: poi.icon, hovered });

    if (meta.isHostileCamp && Array.isArray(meta.actors)) {
      const r = u * 0.62;
      meta.actors.forEach((a, i) => {
        const ang = (i * Math.PI * 2) / meta.actors.length + ts * 0.0002;
        const ax = sx + Math.cos(ang) * r;
        const ay = sy + Math.sin(ang) * r * 0.78;
        drawMiniToken(ctx, ax, ay, u * (a.isLeader ? 0.34 : 0.28), {
          img: a.img,
          icon: a.icon,
          isLeader: a.isLeader,
          seed: i * 1.7
        }, ts);
      });
    }

    if (hovered || meta.isHostileCamp) {
      const lbl = meta.isHostileCamp
        ? `${poi.icon || "🔥"} ${poi.title}`
        : `${poi.icon || "🧭"} ${poi.title}`;
      drawLabelPill(
        ctx,
        sx,
        sy - u * 0.85,
        mapW,
        lbl,
        meta.isHostileCamp ? "rgba(248,113,113,0.9)" : "rgba(251,191,36,0.88)",
        meta.isHostileCamp ? "#fecaca" : "#fef08a"
      );
    }
    return meta;
  }

  function pickRoadPair(def, isWalkableFn, findPathFn) {
    const zones = Array.isArray(def?.triggerZones) ? def.triggerZones.filter(z => z.walkTo) : [];
    const usable = [];
    for (const z of zones) {
      const wx = z.walkTo.x, wy = z.walkTo.y;
      if (isWalkableFn && isWalkableFn(wx, wy)) usable.push({ dir: z.dir, x: wx, y: wy });
    }
    if (usable.length >= 2) {
      const a = usable[Math.floor(Math.random() * usable.length)];
      const others = usable.filter(u => u.dir !== a.dir);
      const b = others[Math.floor(Math.random() * others.length)];
      const path = findPathFn ? findPathFn(a.x, a.y, b.x, b.y) : [];
      if (path && path.length >= 4) return { start: a, end: b, path };
    }
    // Fallback horizontal walk along middle walkable row
    const pts = [];
    for (let x = 2; x <= 15; x++) {
      for (const y of [5, 6, 4, 7]) {
        if (!isWalkableFn || isWalkableFn(x, y)) { pts.push({ x, y }); break; }
      }
    }
    if (pts.length >= 4) {
      return { start: pts[0], end: pts[pts.length - 1], path: pts };
    }
    return null;
  }

  const MERCHANT_WARES_BARKS = [
    "Potions, camp kits, and road gear!",
    "Fresh steel & remedies—step right up!",
    "Safe travels! Care to browse my cart?",
    "Fair coin, rare finds, straight from town!"
  ];

  const BANDIT_IDLE_BARKS = [
    "Keep the fire low—watch the road.",
    "Hear something in the brush?",
    "Next traveler pays our toll.",
    "Hold your blades ready, lads."
  ];

  function initEncounter(enc, ctx) {
    if (!enc || enc.liveReady) return enc;
    const entry = enc.entry || {};
    const mode = entry.livingMode || (enc.kind === "ambush" ? "camp_stealth" : "living_discovery");
    enc.livingMode = mode;
    enc.propType = entry.propType || (mode === "camp_stealth" ? "bandit_camp" : mode === "road_merchant" || mode === "merchant_ambush" ? "merchant_cart" : "chest");
    enc.survivalDc = entry.survivalDc || Math.max(10, Math.min(16, (enc.spotDc || 12) - 1));
    enc.alertRadius = mode === "merchant_ambush" ? 3.8 : 3.6;
    enc.survivalRolled = false;
    enc.stealthPassed = false;
    enc.playerAmbush = false;
    enc.outcome = null;
    enc.scavengeOnly = false;
    enc.nextBarkTs = (ctx?.now || 0) + 2600;
    enc.actors = [];

    if (mode === "camp_stealth") {
      const n = Math.max(2, Math.min(4, entry.count || 3));
      for (let i = 0; i < n; i++) {
        const ang = (i * Math.PI * 2) / n + 0.4;
        const ox = enc.x + Math.cos(ang) * 0.85;
        const oy = enc.y + Math.sin(ang) * 0.72;
        enc.actors.push({
          isLeader: i === 0,
          name: i === 0 ? (entry.leaderName || "Camp Leader") : (entry.enemyName || "Raider"),
          icon: i === 0 ? (entry.leaderIcon || entry.icon || "🗡️") : (entry.minionIcon || entry.icon || "🏹"),
          img: i === 0 ? (entry.leaderImg || "images/monsters/encounters/vane.webp") : (entry.minionImg || "images/monsters/encounters/goblin_chief.webp"),
          rx: ox, ry: oy, homeX: ox, homeY: oy,
          tx: ox, ty: oy,
          isMoving: false,
          walkCycle: i * 1.3,
          speech: "", speechUntil: 0
        });
      }
      enc.phase = "armed";
    } else if (mode === "road_merchant") {
      const pair = pickRoadPair(ctx?.def, ctx?.isWalkableFn, ctx?.findPathFn);
      if (pair) {
        enc.x = pair.start.x;
        enc.y = pair.start.y;
        enc.roadPath = pair.path;
        enc.pathIdx = 0;
        enc.merchantStopped = false;
        enc.merchantActor = {
          isLeader: true,
          friendly: true,
          name: entry.merchantName || "Traveling Merchant",
          icon: "🛒",
          img: entry.merchantImg || "images/tokens/human_bard.png",
          rx: pair.start.x, ry: pair.start.y,
          cartX: pair.start.x, cartY: pair.start.y,
          isMoving: true, walkCycle: 0,
          speech: MERCHANT_WARES_BARKS[0],
          speechUntil: (ctx?.now || 0) + 3600
        };
        enc.phase = "walking";
      } else {
        enc.phase = "armed";
      }
    } else if (mode === "merchant_ambush") {
      const pair = pickRoadPair(ctx?.def, ctx?.isWalkableFn, ctx?.findPathFn);
      if (pair) {
        const midIdx = Math.max(1, Math.min(pair.path.length - 2, Math.floor(pair.path.length * 0.5)));
        const midPt = pair.path[midIdx];
        enc.x = midPt.x;
        enc.y = midPt.y;
        enc.roadPath = pair.path;
        enc.midIdx = midIdx;
        enc.pathIdx = 0;
        enc.exitTarget = pair.end;
        enc.merchantActor = {
          isLeader: true,
          friendly: true,
          downed: false,
          name: entry.merchantName || (entry.propType === "prison_wagon" ? "Shackled Watch-Guard" : "Traveling Merchant"),
          icon: entry.propType === "prison_wagon" ? "🛡️" : "🛒",
          img: entry.merchantImg || (entry.propType === "prison_wagon" ? "images/tokens/human_warrior.png" : "images/tokens/human_bard.png"),
          rx: pair.start.x, ry: pair.start.y,
          cartX: pair.start.x, cartY: pair.start.y,
          isMoving: true, walkCycle: 0,
          speech: entry.propType === "prison_wagon" ? "Halt! The axle broke—watch the trees!" : "Lovely day on the road...",
          speechUntil: (ctx?.now || 0) + 2800
        };
        enc.phase = "walking";
      } else {
        enc.phase = "armed";
      }
    } else {
      // living_discovery
      if (entry.npcImg) {
        enc.friendlyNpc = {
          friendly: true,
          isLeader: false,
          name: entry.npcName || entry.title,
          icon: entry.icon || "🧑",
          img: entry.npcImg,
          rx: enc.x + 0.55,
          ry: enc.y - 0.12,
          speech: "", speechUntil: 0
        };
      }
      enc.phase = "armed";
    }
    enc.liveReady = true;
    return enc;
  }

  function spawnBanditsAroundTarget(enc, cx, cy, now) {
    const entry = enc.entry || {};
    const n = Math.max(3, Math.min(4, entry.count || 3));
    const actors = [];
    for (let i = 0; i < n; i++) {
      const ang = (i * Math.PI * 2) / n + 0.35;
      const sd = 3.2 + (i % 2) * 0.6;
      const td = 1.05;
      actors.push({
        isLeader: i === 0,
        name: i === 0 ? (entry.leaderName || "Bandit Leader") : (entry.enemyName || "Cutthroat"),
        icon: i === 0 ? (entry.leaderIcon || "🗡️") : "🔪",
        img: i === 0 ? (entry.leaderImg || "images/monsters/encounters/vane.webp") : (entry.minionImg || "images/monsters/encounters/goblin_chief.webp"),
        rx: Math.max(0.8, Math.min(16.2, cx + Math.cos(ang) * sd)),
        ry: Math.max(0.8, Math.min(10.2, cy + Math.sin(ang) * sd)),
        tx: Math.max(0.8, Math.min(16.2, cx + Math.cos(ang) * td)),
        ty: Math.max(0.8, Math.min(10.2, cy + Math.sin(ang) * td)),
        isMoving: true, walkCycle: i * 1.1,
        speech: i === 0 ? (entry.cry || "Hand over the strongbox!") : "",
        speechUntil: now + 3200
      });
    }
    enc.actors = actors;
  }

  function handleSurvivalTrigger(enc, interiors, ts) {
    if (enc.survivalRolled) return false;
    enc.survivalRolled = true;
    const chk = interiors.hooks?.rollPartySurvivalCheck?.(enc.survivalDc || 12);
    if (!chk) return false;
    if (chk.passed) {
      enc.stealthPassed = true;
      interiors.hero.speech = "🌲 Shh—they didn't spot us.";
      interiors.hero.speechUntil = ts + 2600;
      interiors.hooks?.toast?.(`🌲 Party Survival Check passed (DC ${chk.dc})! Every member stayed hidden.`, "good");
      return false;
    }
    // At least one party member failed!
    const failObj = chk.firstFailed;
    const follower = failObj && !failObj.isHero
      ? (interiors.partyFollowers || []).find(f => f && f.id === failObj.id)
      : null;
    if (follower) {
      follower.speech = "Uh oh—snapped a branch! They saw me!";
      follower.speechUntil = ts + 2400;
    } else {
      interiors.hero.speech = "Damn—they spotted us!";
      interiors.hero.speechUntil = ts + 2400;
    }
    interiors.hooks?.toast?.(`⚠️ ${failObj?.name || "Someone"} failed Survival (DC ${chk.dc})! Spotted!`, "bad");
    return true;
  }

  function beginChargeHero(enc, interiors, ts, playerAmbush = false, cryText = null) {
    interiors.stopWalk?.();
    enc.playerAmbush = !!playerAmbush;
    enc.phase = "charging";
    enc.animStartTs = ts;
    interiors.hooks?.sfx?.("sword");
    const cx = interiors.hero.x, cy = interiors.hero.y;
    (enc.actors || []).forEach((a, i) => {
      const ang = (i * Math.PI * 2) / Math.max(1, enc.actors.length);
      a.tx = Math.max(0.8, Math.min(16.2, cx + Math.cos(ang) * (i === 0 ? 1.2 : 1.45)));
      a.ty = Math.max(0.8, Math.min(10.2, cy + Math.sin(ang) * (i === 0 ? 1.2 : 1.45)));
      a.isMoving = true;
      if (i === 0) {
        a.speech = cryText || (playerAmbush ? "WHOA—AMBUSH! TO ARMS!" : (enc.entry?.cry || "INTRUDERS! CHARGE!"));
        a.speechUntil = ts + 2200;
      }
    });
  }

  function launchEncounterNow(enc, interiors) {
    if (enc.launched) return;
    enc.launched = true;
    enc.phase = "done";
    interiors.hooks?.onRandomMapEncounter?.(enc, interiors.locationId, interiors.hero.x, interiors.hero.y);
  }

  function update(enc, interiors, ts, dt) {
    if (!enc || enc.phase === "done") return;
    if (interiors.hooks?.isBlocked?.()) return;
    const mode = enc.livingMode || "living_discovery";
    const hx = typeof interiors.hero.rx === "number" ? interiors.hero.rx : interiors.hero.x;
    const hy = typeof interiors.hero.ry === "number" ? interiors.hero.ry : interiors.hero.y;
    const dHero = Math.hypot(hx - enc.x, hy - enc.y);

    // 1. CAMP STEALTH (bandits around campfire / wolf feast / patrol / smugglers)
    if (mode === "camp_stealth") {
      if (enc.phase === "armed") {
        // Gentle idle pacing around home spot & occasional chatter
        if (ts >= (enc.nextBarkTs || 0) && enc.actors.length) {
          enc.nextBarkTs = ts + 4500 + Math.random() * 2800;
          const sp = enc.actors[Math.floor(Math.random() * enc.actors.length)];
          sp.speech = BANDIT_IDLE_BARKS[Math.floor(Math.random() * BANDIT_IDLE_BARKS.length)];
          sp.speechUntil = ts + 2800;
        }
        // Check proximity for hero or any active companion → Party-Wide Survival Check!
        if (!enc.survivalRolled) {
          let someoneClose = dHero <= (enc.alertRadius || 3.6);
          if (!someoneClose) {
            for (const f of (interiors.partyFollowers || [])) {
              if (f && !f.downed && Math.hypot(f.rx - enc.x, f.ry - enc.y) <= (enc.alertRadius || 3.6)) {
                someoneClose = true;
                break;
              }
            }
          }
          if (someoneClose) {
            const spotted = handleSurvivalTrigger(enc, interiors, ts);
            if (spotted) {
              beginChargeHero(enc, interiors, ts, false);
              return;
            }
          }
        }
        // Direct collision (if hero walks right onto the camp)
        if (dHero <= 1.1) {
          beginChargeHero(enc, interiors, ts, enc.stealthPassed);
          return;
        }
      } else if (enc.phase === "charging") {
        let allArrived = true;
        for (const a of (enc.actors || [])) {
          const dx = a.tx - a.rx, dy = a.ty - a.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.08) {
            allArrived = false;
            const st = Math.min(dist, 5.2 * dt);
            a.rx += (dx / dist) * st;
            a.ry += (dy / dist) * st;
            a.walkCycle = (a.walkCycle || 0) + dt * 15;
          } else {
            a.isMoving = false;
          }
        }
        if (allArrived || (ts - (enc.animStartTs || ts)) >= 1550) {
          launchEncounterNow(enc, interiors);
        }
      }
      return;
    }

    // 2. ROAD MERCHANT (walks the road; click or stop near to trade!)
    if (mode === "road_merchant") {
      const m = enc.merchantActor;
      if (!m) { enc.phase = "done"; return; }
      if (enc.phase === "walking") {
        if (!enc.merchantStopped && enc.roadPath && enc.pathIdx < enc.roadPath.length) {
          const tgt = enc.roadPath[enc.pathIdx];
          const dx = tgt.x - m.rx, dy = tgt.y - m.ry;
          const dist = Math.hypot(dx, dy);
          if (dist <= 0.08) {
            enc.pathIdx++;
          } else {
            const step = Math.min(dist, 1.3 * dt);
            m.rx += (dx / dist) * step;
            m.ry += (dy / dist) * step;
            m.walkCycle = (m.walkCycle || 0) + dt * 9;
            m.isMoving = true;
          }
          // Handcart trails smoothly behind
          const cdx = m.rx - m.cartX, cdy = m.ry - m.cartY;
          const cd = Math.hypot(cdx, cdy);
          if (cd > 0.72) {
            m.cartX += (cdx / cd) * (cd - 0.72);
            m.cartY += (cdy / cd) * (cd - 0.72);
          }
          enc.x = m.rx;
          enc.y = m.ry;
          if (ts >= (enc.nextBarkTs || 0)) {
            enc.nextBarkTs = ts + 4800 + Math.random() * 2500;
            m.speech = MERCHANT_WARES_BARKS[Math.floor(Math.random() * MERCHANT_WARES_BARKS.length)];
            m.speechUntil = ts + 2800;
          }
          if (enc.pathIdx >= enc.roadPath.length) {
            enc.phase = "done";
          }
        }
        // Pause if hero steps right in front of the merchant
        const dM = Math.hypot(hx - m.rx, hy - m.ry);
        if (enc.merchantStopped && dM > 2.8) {
          enc.merchantStopped = false;
          m.isMoving = true;
        }
      }
      return;
    }

    // 3. MERCHANT BANDIT AMBUSH (Live 10s rescue -> 6s looting -> bandits flee!)
    if (mode === "merchant_ambush") {
      const m = enc.merchantActor;
      if (enc.phase === "walking" && m) {
        const tgt = enc.roadPath[enc.pathIdx];
        if (tgt) {
          const dx = tgt.x - m.rx, dy = tgt.y - m.ry;
          const dist = Math.hypot(dx, dy);
          if (dist <= 0.1) enc.pathIdx++;
          else {
            const st = Math.min(dist, 1.55 * dt);
            m.rx += (dx / dist) * st;
            m.ry += (dy / dist) * st;
            m.walkCycle = (m.walkCycle || 0) + dt * 10;
          }
          const cdx = m.rx - m.cartX, cdy = m.ry - m.cartY;
          const cd = Math.hypot(cdx, cdy);
          if (cd > 0.72) {
            m.cartX += (cdx / cd) * (cd - 0.72);
            m.cartY += (cdy / cd) * (cd - 0.72);
          }
          enc.x = m.rx; enc.y = m.ry;
        }
        if (enc.pathIdx >= (enc.midIdx || 2)) {
          enc.phase = "ambush_live";
          enc.ambushStartTs = ts;
          enc.rescueDeadlineTs = ts + 10000;
          enc.x = m.rx; enc.y = m.ry;
          m.isMoving = false;
          m.speech = enc.entry?.propType === "prison_wagon" ? "HELP! ESCAPED CUTTHROATS!" : "HELP! BANDITS! SAVE ME!";
          m.speechUntil = ts + 5200;
          spawnBanditsAroundTarget(enc, m.rx, m.ry, ts);
          interiors.hooks?.sfx?.("sword");
          interiors.hooks?.toast?.(`⏱️ ${enc.entry?.title || "Road Ambush!"} — 10 seconds to step in!`, "info");
        }
      } else if (enc.phase === "ambush_live") {
        // Move bandits in tightly around merchant
        for (const a of (enc.actors || [])) {
          const dx = a.tx - a.rx, dy = a.ty - a.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.08) {
            const st = Math.min(dist, 4.4 * dt);
            a.rx += (dx / dist) * st;
            a.ry += (dy / dist) * st;
            a.walkCycle = (a.walkCycle || 0) + dt * 14;
          } else {
            a.isMoving = false;
          }
        }
        // Outcome 1: hero moves in directly to save the merchant!
        if (dHero <= 2.35) {
          enc.outcome = "rescue";
          beginChargeHero(enc, interiors, ts, true, "A meddler! Kill 'em both!");
          return;
        }
        // Survival check when creeping close (2.35 .. 3.8 tiles)
        if (!enc.survivalRolled && dHero <= (enc.alertRadius || 3.8)) {
          const spotted = handleSurvivalTrigger(enc, interiors, ts);
          if (spotted) {
            enc.outcome = "rescue";
            beginChargeHero(enc, interiors, ts, false, "Spotted a spy in the brush! Charge!");
            return;
          }
        }
        // 10s elapsed -> bandits strike down merchant, enter 6s looting window!
        if (ts >= (enc.rescueDeadlineTs || 0)) {
          enc.phase = "looting";
          enc.lootDeadlineTs = ts + 6000;
          if (m) {
            m.downed = true;
            m.speech = "No... my cargo...";
            m.speechUntil = ts + 2400;
          }
          if (enc.actors?.[0]) {
            enc.actors[0].speech = "Grab the strongbox—let's run!";
            enc.actors[0].speechUntil = ts + 3200;
          }
          interiors.hooks?.sfx?.("hit");
          interiors.hooks?.toast?.("💀 The bandits struck the merchant down! Attack them now to take everything, or stay back.", "bad");
        }
      } else if (enc.phase === "looting") {
        // Outcome 2: Hero attacks bandits during looting to take EVERYTHING
        if (dHero <= 2.35) {
          enc.outcome = "take_all";
          beginChargeHero(enc, interiors, ts, true, "Nobody touches our haul!");
          return;
        }
        if (!enc.survivalRolled && dHero <= (enc.alertRadius || 3.8)) {
          const spotted = handleSurvivalTrigger(enc, interiors, ts);
          if (spotted) {
            enc.outcome = "take_all";
            beginChargeHero(enc, interiors, ts, false, "They saw us looting—get 'em!");
            return;
          }
        }
        // Outcome 3: Stay hidden and let bandits flee safely!
        if (ts >= (enc.lootDeadlineTs || 0)) {
          enc.phase = "fleeing";
          enc.outcome = "flee";
          const ex = enc.exitTarget?.x ?? 17;
          const ey = enc.exitTarget?.y ?? enc.y;
          (enc.actors || []).forEach((a, i) => {
            a.tx = ex;
            a.ty = Math.max(1, Math.min(10, ey + (i - 1) * 0.6));
            a.isMoving = true;
            if (i === 0) {
              a.speech = "Clear out before the watch arrives!";
              a.speechUntil = ts + 2400;
            }
          });
          interiors.hooks?.toast?.("🌲 The bandits fled into the wilds. You and your party stayed safe—check the overturned cart.", "info");
        }
      } else if (enc.phase === "fleeing") {
        let allOut = true;
        for (const a of (enc.actors || [])) {
          const dx = a.tx - a.rx, dy = a.ty - a.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.25) {
            allOut = false;
            const st = Math.min(dist, 4.6 * dt);
            a.rx += (dx / dist) * st;
            a.ry += (dy / dist) * st;
            a.walkCycle = (a.walkCycle || 0) + dt * 14;
          }
        }
        if (allOut) {
          enc.phase = "scavenge";
          enc.scavengeOnly = true;
          enc.actors = [];
        }
      } else if (enc.phase === "charging") {
        let allArrived = true;
        for (const a of (enc.actors || [])) {
          const dx = a.tx - a.rx, dy = a.ty - a.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.08) {
            allArrived = false;
            const st = Math.min(dist, 5.2 * dt);
            a.rx += (dx / dist) * st;
            a.ry += (dy / dist) * st;
            a.walkCycle = (a.walkCycle || 0) + dt * 15;
          } else {
            a.isMoving = false;
          }
        }
        if (allArrived || (ts - (enc.animStartTs || ts)) >= 1500) {
          launchEncounterNow(enc, interiors);
        }
      } else if (enc.phase === "scavenge" && dHero <= 1.05) {
        enc.phase = "done";
        interiors.hooks?.onLivingEventReward?.({
          kind: "scavenge_cart",
          title: "Picked-Over Merchant Cart",
          gold: 12 + Math.floor(Math.random() * 14),
          xp: 12,
          item: "health_potion"
        });
      }
      return;
    }

    // 4. LIVING DISCOVERY (bespoke visible prop/NPC; zero sparkle)
    if (enc.phase === "armed" && dHero <= (enc.triggerRadius || 0.95)) {
      enc.phase = "animating";
      enc.animStartTs = ts;
      interiors.stopWalk?.();
      interiors.hooks?.sfx?.("scroll");
      const alive = (interiors.partyFollowers || []).filter(f => f && !f.downed);
      if (alive.length) {
        alive[0].speech = enc.entry?.companionCallout || enc.entry?.discoverLine || "Look what's up ahead!";
        alive[0].speechUntil = ts + 1700;
      }
    } else if (enc.phase === "animating" && (ts - (enc.animStartTs || ts)) >= 720) {
      launchEncounterNow(enc, interiors);
    }
  }

  function render(ctx, enc, w, h, cw, ch, ts, pulse, speechQueue, interiors) {
    if (!enc || enc.phase === "done") return;
    const u = Math.min(cw, ch);
    const mode = enc.livingMode || "living_discovery";
    const px = (enc.x + 0.5) * cw;
    const py = (enc.y + 0.5) * ch;
    const hx = typeof interiors?.hero?.rx === "number" ? interiors.hero.rx : (interiors?.hero?.x ?? 9);
    const hy = typeof interiors?.hero?.ry === "number" ? interiors.hero.ry : (interiors?.hero?.y ?? 6);
    const dHero = Math.hypot(hx - enc.x, hy - enc.y);
    const isHov = !!enc._hovered;

    // 1. Subtle Survival Awareness Ring for hostile camps / live ambushes
    if ((mode === "camp_stealth" && enc.phase === "armed") || (mode === "merchant_ambush" && (enc.phase === "ambush_live" || enc.phase === "looting"))) {
      if (dHero <= 6.0 || isHov || enc.phase === "ambush_live") {
        const ringR = (enc.alertRadius || 3.6) * u;
        ctx.save();
        ctx.setLineDash([7, 6]);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = enc.stealthPassed
          ? `rgba(74, 222, 128, ${(0.38 + 0.14 * pulse).toFixed(2)})`
          : `rgba(248, 113, 113, ${(0.32 + 0.16 * pulse).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, ringR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // 2. Charging red frame pulse
    if (enc.phase === "charging") {
      ctx.save();
      ctx.strokeStyle = `rgba(220, 38, 38, ${(0.38 + 0.25 * pulse).toFixed(2)})`;
      ctx.lineWidth = 7;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.restore();
    }

    // 3. Render ground prop
    if (mode === "road_merchant" || mode === "merchant_ambush") {
      const m = enc.merchantActor;
      if (m) {
        const cx = (m.cartX + 0.5) * cw, cy = (m.cartY + 0.5) * ch;
        drawLivingProp(ctx, cx, cy, u * 0.92, enc.propType || "merchant_cart", ts, pulse, { hovered: isHov });
        drawMiniToken(ctx, (m.rx + 0.5) * cw, (m.ry + 0.5) * ch, u * 0.42, m, ts);
        if (m.speech && ts < (m.speechUntil || 0)) {
          speechQueue.push({ gx: m.rx, gy: m.ry, scale: 0.44, text: m.speech, variant: "npc" });
        }
      }
    } else {
      drawLivingProp(ctx, px, py, u, enc.propType || "cairn", ts, pulse, { icon: enc.entry?.icon, hovered: isHov });
      if (enc.friendlyNpc) {
        const fn = enc.friendlyNpc;
        drawMiniToken(ctx, (fn.rx + 0.5) * cw, (fn.ry + 0.5) * ch, u * 0.4, fn, ts);
      }
    }

    // 4. Render hostile actors (camps, charging bandits, fleeing bandits)
    for (const a of (enc.actors || [])) {
      const ax = (a.rx + 0.5) * cw, ay = (a.ry + 0.5) * ch;
      drawMiniToken(ctx, ax, ay, u * (a.isLeader ? 0.44 : 0.36), a, ts);
      if (a.speech && ts < (a.speechUntil || 0)) {
        speechQueue.push({ gx: a.rx, gy: a.ry, scale: a.isLeader ? 0.46 : 0.38, text: a.speech, variant: "enemy" });
      }
    }

    // 5. Clash sparks & live 10s countdown bar during merchant_ambush
    if (mode === "merchant_ambush" && enc.phase === "ambush_live") {
      const spk = Math.sin(ts * 0.03);
      if (spk > 0.25) {
        ctx.save();
        ctx.fillStyle = "rgba(254, 240, 138, 0.9)";
        ctx.beginPath();
        ctx.arc(px + Math.cos(ts * 0.02) * u * 0.3, py - u * 0.1 + Math.sin(ts * 0.02) * u * 0.18, u * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const rem = Math.max(0, ((enc.rescueDeadlineTs || ts) - ts) / 1000);
      drawLabelPill(ctx, px, py - u * 1.15, w, `⏱️ Save ${enc.entry?.propType === "prison_wagon" ? "the Guard" : "the Merchant"}! ${rem.toFixed(1)}s`, "#f87171", "#fef08a", "rgba(127,29,29,0.92)");
    } else if (mode === "merchant_ambush" && enc.phase === "looting") {
      const rem = Math.max(0, ((enc.lootDeadlineTs || ts) - ts) / 1000);
      drawLabelPill(ctx, px, py - u * 1.15, w, `💰 Attack Bandits! ${rem.toFixed(1)}s`, "#fbbf24", "#fef08a", "rgba(69,26,3,0.92)");
    } else if (mode === "merchant_ambush" && enc.phase === "scavenge") {
      drawLabelPill(ctx, px, py - u * 0.85, w, "📦 Abandoned Cart — Scavenge");
    } else if (mode === "road_merchant" && enc.phase === "walking") {
      drawLabelPill(ctx, px, py - u * 0.95, w, "🛒 Traveling Merchant — Click to Trade", "#38bdf8", "#e0f2fe", "rgba(12,74,110,0.9)");
    } else if (isHov) {
      const lbl = enc.entry?.hoverLabel || `${enc.entry?.icon || "⛺"} ${enc.entry?.title || "Encounter"}`;
      drawLabelPill(
        ctx, px, py - u * 0.88, w,
        mode === "camp_stealth" && enc.stealthPassed ? `${lbl} (Click to Ambush!)` : lbl,
        mode === "camp_stealth" ? "rgba(248,113,113,0.9)" : "rgba(251,191,36,0.9)"
      );
    }
  }

  function hitTest(enc, px, py, cw, ch) {
    if (!enc || enc.phase === "done" || enc.phase === "charging" || enc.phase === "fleeing") return null;
    const rad = Math.max(cw, ch) * 1.18;
    const pts = [{ x: (enc.x + 0.5) * cw, y: (enc.y + 0.5) * ch }];
    if (enc.merchantActor) {
      pts.push({ x: (enc.merchantActor.rx + 0.5) * cw, y: (enc.merchantActor.ry + 0.5) * ch });
      pts.push({ x: (enc.merchantActor.cartX + 0.5) * cw, y: (enc.merchantActor.cartY + 0.5) * ch });
    }
    for (const p of pts) {
      if (Math.hypot(px - p.x, py - p.y) <= rad) {
        const mode = enc.livingMode || "living_discovery";
        let label = enc.entry?.hoverLabel || `${enc.entry?.icon || "⛺"} ${enc.entry?.title || "Encounter"}`;
        if (mode === "road_merchant") label = "🛒 Traveling Merchant — Click to Trade";
        else if (mode === "merchant_ambush" && enc.phase === "ambush_live") label = "⚔️ Step In to Save the Merchant!";
        else if (mode === "merchant_ambush" && enc.phase === "looting") label = "💰 Attack Bandits & Take Everything!";
        else if (mode === "merchant_ambush" && enc.phase === "scavenge") label = "📦 Scavenge Overturned Cart";
        else if (mode === "camp_stealth" && enc.stealthPassed) label = `🗡️ Ambush ${enc.entry?.title || "Camp"} (Surprise!)`;
        return { label, x: enc.x, y: enc.y };
      }
    }
    return null;
  }

  function handleClick(enc, interiors, ts) {
    if (!enc || enc.phase === "done") return false;
    const mode = enc.livingMode || "living_discovery";
    const hx = interiors.hero.x, hy = interiors.hero.y;
    const dist = Math.hypot(hx - enc.x, hy - enc.y);

    if (mode === "road_merchant" && enc.phase === "walking") {
      if (dist <= 2.1) {
        enc.merchantStopped = true;
        if (enc.merchantActor) {
          enc.merchantActor.isMoving = false;
          enc.merchantActor.speech = "Ho there! Browse my traveling stock!";
          enc.merchantActor.speechUntil = ts + 3200;
        }
        interiors.stopWalk?.();
        interiors.hooks?.openRoadMerchantShop?.(enc, { discount: 0, title: enc.entry?.merchantName || "Traveling Road Merchant" });
        return true;
      }
      const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
      if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      return false;
    }

    if (mode === "merchant_ambush") {
      if (enc.phase === "ambush_live") {
        enc.outcome = "rescue";
        if (dist <= 2.8) { beginChargeHero(enc, interiors, ts, true, "Stay out of this!"); return true; }
        const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
        if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      } else if (enc.phase === "looting") {
        enc.outcome = "take_all";
        if (dist <= 2.8) { beginChargeHero(enc, interiors, ts, true, "They're after the strongbox—attack!"); return true; }
        const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
        if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      } else if (enc.phase === "scavenge") {
        if (dist <= 1.8) {
          enc.phase = "done";
          interiors.hooks?.onLivingEventReward?.({
            kind: "scavenge_cart", title: "Picked-Over Merchant Cart",
            gold: 12 + Math.floor(Math.random() * 14), xp: 12, item: "health_potion"
          });
          return true;
        }
        const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
        if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      }
      return false;
    }

    if (mode === "camp_stealth" && enc.phase === "armed") {
      if (dist <= 2.6 || enc.stealthPassed) {
        beginChargeHero(enc, interiors, ts, enc.stealthPassed);
        return true;
      }
      const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
      if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      return false;
    }

    if (dist <= (enc.triggerRadius || 1.15)) {
      enc.phase = "animating";
      enc.animStartTs = ts;
      interiors.hooks?.sfx?.("scroll");
      return true;
    }
    const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
    if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
    return false;
  }

  // Interactive in-game Traveling Merchant Trade Modal (Buy & Sell on the Road)
  function openTradeModal(cfg) {
    if (typeof document === "undefined") return;
    const { state, itemsDb, stockIds, discount = 0, title = "Traveling Road Merchant", subtitle = "Roadside Caravan Trade", onBuy, onSell, onClose } = cfg || {};
    if (!state || !itemsDb) return;

    const existing = document.getElementById("modal-road-merchant");
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "modal-road-merchant";
    modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3";
    let tab = "buy";

    const buyPrice = (it) => Math.max(1, Math.round((it.value || 10) * (1 - discount)));
    const sellPrice = (it) => Math.max(1, Math.floor((it.value || 6) * 0.55));
    const stock = (stockIds || []).map(id => ({ id, item: itemsDb[id], sold: false })).filter(x => x.item);

    const render = () => {
      const bp = Array.isArray(state.backpack) ? state.backpack : [];
      const rows = tab === "buy"
        ? stock.map((s, idx) => {
            const cost = buyPrice(s.item);
            const canAfford = (state.gold || 0) >= cost && !s.sold;
            return `<div class="flex items-center justify-between gap-2 rounded-lg border border-stone-700 bg-stone-900/80 px-3 py-2">
              <div class="min-w-0">
                <div class="text-sm font-semibold text-amber-200 truncate">${s.item.name}</div>
                <div class="text-[11px] text-stone-400 truncate">${(s.item.desc || s.item.type || "").slice(0, 72)}</div>
              </div>
              <button data-buy="${idx}" ${canAfford ? "" : "disabled"} class="shrink-0 rounded-md px-2.5 py-1 text-xs font-bold border ${canAfford ? "bg-amber-700 hover:bg-amber-600 border-amber-400 text-amber-50" : "bg-stone-800 border-stone-700 text-stone-500 cursor-not-allowed"}">${s.sold ? "Sold" : `🪙 ${cost}g`}</button>
            </div>`;
          }).join("")
        : (bp.length ? bp.map((entry, idx) => {
            const id = typeof entry === "string" ? entry : entry?.id;
            const it = itemsDb[id];
            if (!it) return "";
            const qty = typeof entry === "object" && entry.qty ? entry.qty : 1;
            const val = sellPrice(it);
            return `<div class="flex items-center justify-between gap-2 rounded-lg border border-stone-700 bg-stone-900/80 px-3 py-2">
              <div class="min-w-0">
                <div class="text-sm font-semibold text-stone-100 truncate">${it.name}${qty > 1 ? ` ×${qty}` : ""}</div>
                <div class="text-[11px] text-stone-400 truncate">${it.type || "item"} • ${it.rarity || "common"}</div>
              </div>
              <button data-sell="${idx}" class="shrink-0 rounded-md bg-emerald-800 hover:bg-emerald-700 border border-emerald-500/70 px-2.5 py-1 text-xs font-bold text-emerald-50">Sell 🪙 ${val}g</button>
            </div>`;
          }).join("") : `<div class="text-center text-xs text-stone-500 py-6">Your backpack is empty.</div>`);

      modal.innerHTML = `<div class="w-full max-w-lg rounded-2xl border border-amber-500/50 bg-stone-950 shadow-2xl overflow-hidden">
        <div class="flex items-center justify-between border-b border-stone-800 bg-stone-900 px-4 py-3">
          <div>
            <div class="font-display text-lg font-bold text-amber-300">🛒 ${title}</div>
            <div class="text-xs text-stone-400">${subtitle}${discount > 0 ? ` • <span class="text-emerald-300 font-semibold">${Math.round(discount * 100)}% Rescue Discount!</span>` : ""}</div>
          </div>
          <div class="flex items-center gap-3">
            <span class="rounded-full bg-amber-950/90 border border-amber-500/50 px-2.5 py-0.5 text-xs font-bold text-amber-200">🪙 ${state.gold || 0}g</span>
            <button data-close="1" class="rounded-lg border border-stone-700 bg-stone-800 hover:bg-stone-700 px-2.5 py-1 text-xs font-bold text-stone-200">✕</button>
          </div>
        </div>
        <div class="flex gap-2 border-b border-stone-800 bg-stone-900/60 px-4 py-2">
          <button data-tab="buy" class="px-3 py-1 rounded-md text-xs font-bold border ${tab === "buy" ? "bg-amber-700 border-amber-400 text-amber-50" : "bg-stone-800 border-stone-700 text-stone-300"}">Buy Goods</button>
          <button data-tab="sell" class="px-3 py-1 rounded-md text-xs font-bold border ${tab === "sell" ? "bg-emerald-700 border-emerald-400 text-emerald-50" : "bg-stone-800 border-stone-700 text-stone-300"}">Sell from Pack</button>
        </div>
        <div class="max-h-80 overflow-y-auto p-3 space-y-2">${rows || `<div class="text-center text-xs text-stone-500 py-6">Nothing left for sale.</div>`}</div>
      </div>`;

      modal.querySelector("[data-close]")?.addEventListener("click", () => { modal.remove(); if (onClose) onClose(); });
      modal.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => { tab = btn.dataset.tab; render(); }));
      modal.querySelectorAll("[data-buy]").forEach(btn => btn.addEventListener("click", () => {
        const s = stock[Number(btn.dataset.buy)];
        if (!s || s.sold) return;
        const cost = buyPrice(s.item);
        if ((state.gold || 0) < cost) return;
        if (onBuy && onBuy(s.id, cost, s.item)) { s.sold = true; render(); }
      }));
      modal.querySelectorAll("[data-sell]").forEach(btn => btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.sell);
        if (onSell && onSell(idx)) render();
      }));
    };

    modal.addEventListener("click", (e) => { if (e.target === modal) { modal.remove(); if (onClose) onClose(); } });
    document.body.appendChild(modal);
    render();
  }

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.LivingEncounters = {
    inferPropTypeForPoi,
    drawLivingProp,
    drawSceneZoneProp,
    drawMassivePoiScene,
    initEncounter,
    update,
    render,
    hitTest,
    handleClick,
    openTradeModal
  };
})(window);
