// Chronicles of Oakhaven — Live Battlemap Environmental Animation Engine
// Renders subtle, zero-clutter atmospheric motion matched to each battlemap's painted hotspots & theme:
// magma glow + bubbles, flowing water caustics + glints, pulsing crystals, flickering torches,
// swaying forest canopy light, flying birds, blowing desert sand, falling snow, spores, embers & mist.
(function () {
  window.OAKHAVEN = window.OAKHAVEN || {};

  const COLS = 12;
  const ROWS = 8;

  const BIOME_FALLBACK_FX = {
    volcano:  { effects: ["lava", "embers", "torches"], tint: "#f97316" },
    forest:   { effects: ["canopy", "birds", "leaves", "fireflies"], tint: "#84cc16" },
    plains:   { effects: ["canopy", "birds", "leaves", "dust"], tint: "#a3e635" },
    fey:      { effects: ["canopy", "fireflies", "leaves", "crystals"], tint: "#a78bfa" },
    coast:    { effects: ["water", "birds"], tint: "#38bdf8" },
    harbor:   { effects: ["water", "birds", "torches"], tint: "#38bdf8" },
    swamp:    { effects: ["water", "fireflies", "mist", "spores"], tint: "#4ade80" },
    cavern:   { effects: ["crystals", "spores", "mist"], tint: "#c084fc" },
    arctic:   { effects: ["snow", "aurora", "crystals"], tint: "#7dd3fc" },
    desert:   { effects: ["sand", "dust", "torches"], tint: "#fbbf24" },
    crypt:    { effects: ["mist", "torches", "dust"], tint: "#94a3b8" },
    dungeon:  { effects: ["torches", "mist", "dust"], tint: "#fb923c" },
    ruins:    { effects: ["birds", "leaves", "dust"], tint: "#fcd34d" },
    tower:    { effects: ["arcane", "crystals", "torches", "dust"], tint: "#818cf8" },
    city:     { effects: ["birds", "dust", "torches"], tint: "#fde047" },
    rooftops: { effects: ["birds", "mist", "embers"], tint: "#f59e0b" },
    tavern:   { effects: ["torches", "embers", "dust"], tint: "#fb923c" }
  };

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || "default");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    let s = (seed >>> 0) || 1;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexToRgb(hex) {
    const h = String(hex || "#fbbf24").replace("#", "");
    if (h.length !== 6) return { r: 251, g: 191, b: 36 };
    return {
      r: parseInt(h.slice(0, 2), 16) || 0,
      g: parseInt(h.slice(2, 4), 16) || 0,
      b: parseInt(h.slice(4, 6), 16) || 0
    };
  }

  const stateCache = new Map();

  function getProfile(mapUrl, biome) {
    const mf = window.OAKHAVEN?.battleMaps?.mapFx;
    if (mapUrl && mf && mf[mapUrl]) return mf[mapUrl];
    const b = String(biome || "").toLowerCase();
    return BIOME_FALLBACK_FX[b] || BIOME_FALLBACK_FX.forest;
  }

  function buildPool(key, profile, grid) {
    const rng = makeRng(hashStr(key));
    const effects = new Set(profile?.effects || []);
    const waterPts = (profile?.waterPts || []).slice();
    if (Array.isArray(grid) && waterPts.length === 0) {
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if ((grid[y]?.[x] === "W" || grid[y]?.[x] === "water")) waterPts.push([(x + 0.5) / COLS, (y + 0.5) / ROWS]);
        }
      }
    }

    const lavaPts = (profile?.lavaPts || []).slice();
    if (effects.has("lava") && Array.isArray(grid) && lavaPts.length === 0) {
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (grid[y]?.[x] === "#") lavaPts.push([(x + 0.5) / COLS, (y + 0.5) / ROWS]);
        }
      }
    }

    // Pre-generate deterministic particle arrays
    const particles = [];
    const count = effects.has("snow") ? 46 : effects.has("sand") ? 36 : 26;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: rng(),
        y: rng(),
        vx: (rng() - 0.5) * 0.04,
        vy: 0.015 + rng() * 0.04,
        size: 1.5 + rng() * 3.5,
        phase: rng() * Math.PI * 2,
        speed: 0.5 + rng() * 1.4,
        rot: rng() * Math.PI * 2
      });
    }

    const birds = [];
    if (effects.has("birds")) {
      const birdCount = 3 + Math.floor(rng() * 3);
      for (let i = 0; i < birdCount; i++) {
        const dir = rng() > 0.35 ? 1 : -1;
        birds.push({
          dir,
          y0: 0.12 + rng() * 0.72,
          amp: 0.03 + rng() * 0.05,
          speed: 0.045 + rng() * 0.035,
          phase: rng() * 20,
          wingFreq: 5.5 + rng() * 3.5,
          scale: 0.75 + rng() * 0.55
        });
      }
    }

    const mists = [];
    if (effects.has("mist")) {
      for (let i = 0; i < 6; i++) {
        mists.push({
          x0: rng(),
          y0: 0.1 + rng() * 0.8,
          r: 0.18 + rng() * 0.16,
          speed: (0.01 + rng() * 0.015) * (i % 2 === 0 ? 1 : -1),
          phase: rng() * Math.PI * 2,
          alpha: 0.05 + rng() * 0.06
        });
      }
    }

    const fireflies = [];
    if (effects.has("fireflies") || effects.has("spores") || effects.has("arcane")) {
      for (let i = 0; i < 22; i++) {
        fireflies.push({
          bx: 0.06 + rng() * 0.88,
          by: 0.08 + rng() * 0.84,
          rx: 0.02 + rng() * 0.05,
          ry: 0.02 + rng() * 0.04,
          fx: 0.4 + rng() * 0.8,
          fy: 0.5 + rng() * 0.9,
          phase: rng() * Math.PI * 2,
          size: 1.4 + rng() * 2.2
        });
      }
    }

    return { rng, waterPts, lavaPts, particles, birds, mists, fireflies };
  }

  function getPool(mapUrl, biome, profile, grid) {
    const key = `${mapUrl || ("biome:" + biome)}`;
    let entry = stateCache.get(key);
    if (!entry) {
      entry = buildPool(key, profile, grid);
      if (stateCache.size > 80) stateCache.clear();
      stateCache.set(key, entry);
    }
    return entry;
  }

  function drawLava(ctx, W, H, pool, t) {
    const pts = pool.lavaPts;
    if (!pts || !pts.length) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const step = pts.length > 14 ? 2 : 1;
    for (let i = 0; i < pts.length; i += step) {
      const [nx, ny] = pts[i];
      const cx = nx * W, cy = ny * H;
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.9 + i * 1.37);
      const rad = W * (0.055 + pulse * 0.022);
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
      g.addColorStop(0, `rgba(255, 190, 60, ${0.14 + pulse * 0.14})`);
      g.addColorStop(0.55, `rgba(249, 115, 22, ${0.09 + pulse * 0.08})`);
      g.addColorStop(1, "rgba(234, 88, 12, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Popping magma blisters & heat shimmer ripples
    for (let i = 0; i < Math.min(pts.length, 12); i++) {
      const [nx, ny] = pts[i];
      const cyc = ((t * 0.55 + i * 0.41) % 1);
      const bx = nx * W + Math.sin(i * 4.2) * 14;
      const by = ny * H + Math.cos(i * 3.1) * 10 - cyc * 6;
      const br = 3 + cyc * 14;
      ctx.strokeStyle = `rgba(254, 215, 102, ${(1 - cyc) * 0.42})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.stroke();
      if (cyc < 0.35) {
        ctx.fillStyle = `rgba(255, 247, 173, ${(0.35 - cyc) * 0.9})`;
        ctx.beginPath();
        ctx.arc(bx, by, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawWater(ctx, W, H, pool, t, rgb) {
    const pts = pool.waterPts;
    if (!pts || !pts.length) return;
    ctx.save();
    ctx.lineCap = "round";
    const cw = W / COLS, ch = H / ROWS;
    const step = pts.length > 20 ? 2 : 1;
    for (let i = 0; i < pts.length; i += step) {
      const [nx, ny] = pts[i];
      const cx = nx * W, cy = ny * H;
      const drift = Math.sin(t * 1.4 + i * 0.9) * 8;
      const shift = Math.cos(t * 1.1 + i * 1.3) * 4;
      const alpha = 0.14 + 0.10 * Math.sin(t * 2.1 + i * 1.7);

      // Gentle scrolling caustic crest
      ctx.strokeStyle = `rgba(186, 230, 253, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const x0 = cx - cw * 0.30 + drift;
      const y0 = cy + shift;
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x0 + cw * 0.15, y0 - 4, x0 + cw * 0.30, y0);
      ctx.quadraticCurveTo(x0 + cw * 0.45, y0 + 4, x0 + cw * 0.60, y0);
      ctx.stroke();

      // Specular surface glint twinkle
      const glint = Math.max(0, Math.sin(t * 2.8 + i * 2.31));
      if (glint > 0.72) {
        const ga = (glint - 0.72) * 1.6;
        const gx = cx + Math.sin(i * 5.7) * (cw * 0.22);
        const gy = cy + Math.cos(i * 3.9) * (ch * 0.22);
        ctx.fillStyle = `rgba(224, 242, 254, ${Math.min(0.55, ga).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(gx, gy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (rgb) {
      ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.03)`;
      for (let i = 0; i < Math.min(pts.length, 8); i++) {
        const [nx, ny] = pts[i];
        const r = cw * (0.45 + 0.12 * Math.sin(t * 1.5 + i));
        ctx.beginPath();
        ctx.arc(nx * W, ny * H, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawCrystals(ctx, W, H, pts, t, rgb) {
    if (!pts || !pts.length) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const step = pts.length > 14 ? 2 : 1;
    for (let i = 0; i < pts.length; i += step) {
      const [nx, ny] = pts[i];
      const cx = nx * W, cy = ny * H;
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.45);
      const rad = W * (0.045 + pulse * 0.025);
      const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
      g.addColorStop(0, `rgba(${Math.min(255, rgb.r + 45)}, ${Math.min(255, rgb.g + 45)}, ${Math.min(255, rgb.b + 45)}, ${0.14 + pulse * 0.16})`);
      g.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();

      // 4-point prismatic twinkle star at facet peaks
      const flare = Math.pow(Math.max(0, Math.sin(t * 2.7 + i * 2.1)), 4);
      if (flare > 0.15) {
        const sx = cx + Math.sin(i * 4.3) * 14;
        const sy = cy + Math.cos(i * 2.7) * 12;
        const sl = 5 + flare * 9;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(flare * 0.72).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sx - sl, sy); ctx.lineTo(sx + sl, sy);
        ctx.moveTo(sx, sy - sl); ctx.lineTo(sx, sy + sl);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawTorches(ctx, W, H, pts, t, rgb) {
    if (!pts || !pts.length) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const limit = Math.min(pts.length, 10);
    for (let i = 0; i < limit; i++) {
      const [nx, ny] = pts[i];
      const cx = nx * W, cy = ny * H;
      const flicker = 0.85 + 0.15 * Math.sin(t * 9.5 + i * 2.1) * Math.cos(t * 14.3 + i);
      const rad = W * 0.075 * flicker;
      const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
      g.addColorStop(0, `rgba(255, 215, 130, ${(0.18 * flicker).toFixed(3)})`);
      g.addColorStop(0.45, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(0.09 * flicker).toFixed(3)})`);
      g.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCanopy(ctx, W, H, pts, t) {
    ctx.save();
    // Subtle sunbeams / swaying tree light shafts across the clearing
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 3; i++) {
      const sway = Math.sin(t * 0.45 + i * 2.1) * W * 0.035;
      const xTop = W * (0.18 + i * 0.30) + sway;
      const xBot = xTop + W * 0.14 + sway * 0.6;
      const g = ctx.createLinearGradient(xTop, 0, xBot, H);
      g.addColorStop(0, "rgba(254, 240, 138, 0.055)");
      g.addColorStop(0.55, "rgba(254, 243, 199, 0.028)");
      g.addColorStop(1, "rgba(254, 243, 199, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(xTop - 36, 0);
      ctx.lineTo(xTop + 56, 0);
      ctx.lineTo(xBot + 95, H);
      ctx.lineTo(xBot - 45, H);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Gentle breathing canopy shadow ovals over foliage zones
    if (pts && pts.length) {
      ctx.save();
      const step = pts.length > 10 ? 2 : 1;
      for (let i = 0; i < pts.length; i += step) {
        const [nx, ny] = pts[i];
        const dx = Math.sin(t * 0.9 + i * 1.7) * 7;
        const dy = Math.cos(t * 0.7 + i * 1.1) * 4;
        const rx = 28 + Math.sin(t * 0.8 + i) * 5;
        ctx.fillStyle = "rgba(8, 22, 10, 0.09)";
        ctx.beginPath();
        ctx.ellipse(nx * W + dx, ny * H + dy, rx, rx * 0.62, t * 0.12 + i, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawAurora(ctx, W, H, t, rgb) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let b = 0; b < 2; b++) {
      const yOff = H * (0.14 + b * 0.16);
      const grad = ctx.createLinearGradient(0, yOff - 40, W, yOff + 60);
      grad.addColorStop(0, `rgba(52, 211, 153, ${0.04 + b * 0.02})`);
      grad.addColorStop(0.5, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.08)`);
      grad.addColorStop(1, "rgba(167, 139, 250, 0.04)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, yOff);
      for (let x = 0; x <= W; x += W / 10) {
        const wave = Math.sin(x * 0.008 + t * (0.65 + b * 0.25) + b * 2) * 28;
        ctx.lineTo(x, yOff + wave);
      }
      ctx.lineTo(W, yOff + 90);
      ctx.lineTo(0, yOff + 90);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMist(ctx, W, H, pool, t, rgb) {
    const mists = pool.mists;
    if (!mists || !mists.length) return;
    ctx.save();
    for (const m of mists) {
      const x = (((m.x0 + t * m.speed) % 1.3) + 1.3) % 1.3 - 0.15;
      const y = m.y0 + Math.sin(t * 0.35 + m.phase) * 0.03;
      const rad = m.r * W;
      const g = ctx.createRadialGradient(x * W, y * H, 10, x * W, y * H, rad);
      g.addColorStop(0, `rgba(${Math.min(255, rgb.r + 50)}, ${Math.min(255, rgb.g + 50)}, ${Math.min(255, rgb.b + 50)}, ${m.alpha})`);
      g.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x * W, y * H, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBirds(ctx, W, H, pool, t, isCoast) {
    const birds = pool.birds;
    if (!birds || !birds.length) return;
    ctx.save();
    for (const b of birds) {
      const prog = ((t * b.speed + b.phase) % 1.35) - 0.18;
      const nx = b.dir > 0 ? prog : (1 - prog);
      const ny = b.y0 + Math.sin(prog * Math.PI * 2 + b.phase) * b.amp;
      if (nx < -0.08 || nx > 1.08) continue;

      const x = nx * W, y = ny * H;
      const flap = Math.sin(t * b.wingFreq + b.phase);
      const wing = 8.5 * b.scale;
      const lift = flap * 4.5 * b.scale;

      // Soft translucent shadow beneath bird on battlemap floor
      ctx.strokeStyle = "rgba(12, 10, 9, 0.22)";
      ctx.lineWidth = 2.4 * b.scale;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - wing + 10, y + 26 - lift * 0.7);
      ctx.quadraticCurveTo(x - wing * 0.35 + 10, y + 22 + lift * 0.3, x + 10, y + 26);
      ctx.quadraticCurveTo(x + wing * 0.35 + 10, y + 22 + lift * 0.3, x + wing + 10, y + 26 - lift * 0.7);
      ctx.stroke();

      // Bird V-silhouette (gulls light slate-white on coasts, dark woodland birds elsewhere)
      ctx.strokeStyle = isCoast ? "rgba(241, 245, 249, 0.78)" : "rgba(24, 24, 27, 0.74)";
      ctx.lineWidth = 2.2 * b.scale;
      ctx.beginPath();
      ctx.moveTo(x - wing, y - lift);
      ctx.quadraticCurveTo(x - wing * 0.4, y - Math.abs(lift) * 0.4 - 2, x, y);
      ctx.quadraticCurveTo(x + wing * 0.4, y - Math.abs(lift) * 0.4 - 2, x + wing, y - lift);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSand(ctx, W, H, pool, t) {
    ctx.save();
    // Sweeping diagonal wind-blown sand streaks across dunes
    for (let i = 0; i < pool.particles.length; i++) {
      const p = pool.particles[i];
      const prog = ((p.x + t * (0.28 + p.speed * 0.14)) % 1.2) - 0.1;
      const y = ((p.y + t * 0.04 + Math.sin(t * 1.4 + p.phase) * 0.015) % 1);
      const x = prog * W, py = y * H;
      const len = 32 + p.size * 14;
      const alpha = 0.09 + 0.07 * Math.sin(t * 2 + p.phase);
      const g = ctx.createLinearGradient(x, py, x + len, py + 7);
      g.addColorStop(0, "rgba(253, 230, 138, 0)");
      g.addColorStop(0.5, `rgba(252, 211, 77, ${alpha.toFixed(3)})`);
      g.addColorStop(1, "rgba(253, 230, 138, 0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.2 + p.size * 0.35;
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + len, py + 7);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSnow(ctx, W, H, pool, t) {
    ctx.save();
    for (const p of pool.particles) {
      const y = (p.y + t * (0.045 + p.vy * 0.9)) % 1;
      const x = (((p.x + t * 0.03 + Math.sin(t * 1.1 + p.phase) * 0.025) % 1) + 1) % 1;
      const alpha = 0.32 + 0.30 * (p.size / 5);
      ctx.fillStyle = `rgba(240, 249, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x * W, y * H, p.size * 0.72, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawEmbers(ctx, W, H, pool, t) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < pool.particles.length; i++) {
      const p = pool.particles[i];
      let bx = p.x, by = p.y;
      if (pool.lavaPts.length > 0 && i % 2 === 0) {
        const anchor = pool.lavaPts[i % pool.lavaPts.length];
        bx = anchor[0] + Math.sin(p.phase) * 0.06;
        by = anchor[1];
      }
      const life = ((t * (0.22 + p.speed * 0.14) + p.phase) % 1);
      const x = (bx + Math.sin(t * 2.1 + p.phase + life * 4) * 0.025) * W;
      const y = (((by - life * 0.24) % 1 + 1) % 1) * H;
      const alpha = Math.sin(life * Math.PI) * 0.72;
      ctx.fillStyle = i % 3 === 0
        ? `rgba(254, 240, 138, ${alpha.toFixed(3)})`
        : `rgba(251, 146, 60, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, 1.3 + (1 - life) * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLeaves(ctx, W, H, pool, t, profile) {
    const isFey = (profile?.tint || "").toLowerCase().includes("a78bfa") || (profile?.tint || "").toLowerCase().includes("c084fc");
    ctx.save();
    for (let i = 0; i < 16; i++) {
      const p = pool.particles[i % pool.particles.length];
      const y = (p.y + t * (0.024 + p.speed * 0.012)) % 1;
      const x = (((p.x + t * 0.022 + Math.sin(t * 1.4 + p.phase) * 0.03) % 1) + 1) % 1;
      ctx.save();
      ctx.translate(x * W, y * H);
      ctx.rotate(t * (1.2 + p.speed) + p.rot);
      ctx.fillStyle = isFey
        ? "rgba(233, 213, 255, 0.42)"
        : (i % 3 === 0 ? "rgba(217, 119, 6, 0.45)" : "rgba(132, 204, 22, 0.42)");
      ctx.beginPath();
      ctx.ellipse(0, 0, 4.2, 2.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawFirefliesAndSpores(ctx, W, H, pool, t, rgb, mode) {
    const list = pool.fireflies;
    if (!list || !list.length) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < list.length; i++) {
      const f = list[i];
      const driftY = mode === "spores" ? -((t * 0.035 + f.phase) % 0.25) : Math.sin(t * f.fy + f.phase) * f.ry;
      const nx = f.bx + Math.cos(t * f.fx + f.phase) * f.rx;
      const ny = (((f.by + driftY) % 1) + 1) % 1;
      const blink = mode === "fireflies"
        ? Math.pow(0.5 + 0.5 * Math.sin(t * 2.5 + f.phase * 2), 2)
        : 0.45 + 0.45 * Math.sin(t * 1.6 + f.phase);
      const r = f.size * (1.5 + blink);
      ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(0.36 * blink).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(nx * W, ny * H, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.55 * blink).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(nx * W, ny * H, f.size * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawArcane(ctx, W, H, pool, t, rgb, crystalPts) {
    drawFirefliesAndSpores(ctx, W, H, pool, t, rgb, "arcane");
    // Occasional brief crackling energy arc between two arcane/crystal anchors
    const anchors = (crystalPts && crystalPts.length >= 2) ? crystalPts : [[0.35, 0.48], [0.65, 0.48]];
    const slot = Math.floor(t * 0.75);
    const sub = (t * 0.75) - slot;
    if (sub < 0.22 && anchors.length >= 2) {
      const a = anchors[slot % anchors.length];
      const b = anchors[(slot + 1) % anchors.length];
      const x1 = a[0] * W, y1 = a[1] * H, x2 = b[0] * W, y2 = b[1] * H;
      if (Math.hypot(x2 - x1, y2 - y1) < W * 0.55) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = `rgba(${Math.min(255, rgb.r + 80)}, ${Math.min(255, rgb.g + 80)}, 255, ${(0.45 * (1 - sub / 0.22)).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        for (let s = 1; s < 5; s++) {
          const k = s / 5;
          const jx = Math.sin(t * 45 + s * 7.3) * 10;
          const jy = Math.cos(t * 39 + s * 5.1) * 10;
          ctx.lineTo(x1 + (x2 - x1) * k + jx, y1 + (y2 - y1) * k + jy);
        }
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function drawDust(ctx, W, H, pool, t) {
    ctx.save();
    for (let i = 0; i < 18; i++) {
      const p = pool.particles[i % pool.particles.length];
      const x = (((p.x + Math.sin(t * 0.35 + p.phase) * 0.04) % 1) + 1) % 1;
      const y = (((p.y - t * 0.012 + Math.cos(t * 0.4 + p.phase) * 0.02) % 1) + 1) % 1;
      const a = 0.14 + 0.12 * Math.sin(t * 1.8 + p.phase);
      ctx.fillStyle = `rgba(254, 243, 199, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x * W, y * H, 1.3 + p.size * 0.22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  window.OAKHAVEN.VttMapFX = {
    drawUnderTokens(ctx, W, H, mapUrl, biome, now, grid, waterMask=null) {
      if (!ctx || !W || !H) return;
      const profile = getProfile(mapUrl, biome);
      const effects = profile.effects || [];
      const pool = getPool(mapUrl, biome, profile, grid);
      const rgb = hexToRgb(profile.tint);
      const t = (now || 0) * 0.001;

      if (effects.includes("lava"))     drawLava(ctx, W, H, pool, t);
      if ((!waterMask||!waterMask.points.length)&&effects.includes("water")&&!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches&&!window.document?.body?.classList.contains("oh-reduced-motion")){
        // Painted marsh can be brown rather than blue. Fall back to authored
        // water cells and clip the effect to them instead of spilling onto land.
        if(Array.isArray(grid)){
          const rows=grid.length,cols=grid[0].length;
          ctx.save();ctx.beginPath();let any=false;
          for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(grid[y][x]==="water"||grid[y][x]==="W"){
            ctx.rect(x*W/cols,y*H/rows,W/cols,H/rows);any=true;
          }
          if(any){ctx.clip();drawWater(ctx,W,H,pool,t,rgb);}
          ctx.restore();
        }else if(!waterMask)drawWater(ctx,W,H,pool,t,rgb);
      }
      if (effects.includes("aurora"))   drawAurora(ctx, W, H, t, rgb);
      if (effects.includes("crystals")) drawCrystals(ctx, W, H, profile.crystalPts, t, rgb);
      if (effects.includes("torches"))  drawTorches(ctx, W, H, profile.lightPts, t, rgb);
      if (effects.includes("canopy"))   drawCanopy(ctx, W, H, profile.canopyPts, t);
      if (effects.includes("mist"))     drawMist(ctx, W, H, pool, t, rgb);
    },

    drawOverTokens(ctx, W, H, mapUrl, biome, now) {
      if (!ctx || !W || !H) return;
      const profile = getProfile(mapUrl, biome);
      const effects = profile.effects || [];
      const pool = getPool(mapUrl, biome, profile, null);
      const rgb = hexToRgb(profile.tint);
      const t = (now || 0) * 0.001;
      const isCoast = String(mapUrl || "").includes("bm_coast") || biome === "coast" || biome === "harbor";

      if (effects.includes("embers"))    drawEmbers(ctx, W, H, pool, t);
      if (effects.includes("sand"))      drawSand(ctx, W, H, pool, t);
      if (effects.includes("snow"))      drawSnow(ctx, W, H, pool, t);
      if (effects.includes("leaves"))    drawLeaves(ctx, W, H, pool, t, profile);
      if (effects.includes("fireflies")) drawFirefliesAndSpores(ctx, W, H, pool, t, rgb, "fireflies");
      if (effects.includes("spores"))    drawFirefliesAndSpores(ctx, W, H, pool, t, rgb, "spores");
      if (effects.includes("arcane"))    drawArcane(ctx, W, H, pool, t, rgb, profile.crystalPts);
      if (effects.includes("dust"))      drawDust(ctx, W, H, pool, t);
      if (effects.includes("birds"))     drawBirds(ctx, W, H, pool, t, isCoast);
    },

    // Living Towns, Cities & Villages Atmosphere (called in two passes around the Day/Night overlay:
    // "underNight" = drifting cloud shadows, chimney smoke, biome weather, river/harbor glints
    // "overNight"  = flickering forge fires/hearths, warm dusk/night lanterns & windows, fireflies, soaring birds)
    drawSettlementAtmosphere(ctx, W, H, def, now, opts = {}) {
      if (!ctx || !W || !H || !def) return;
      const phase = opts.phase || "both";
      const t = (now || 0) * 0.001;
      const key = "settle:" + (def.id || def.name || "town");
      const seed = hashStr(key);
      const rng = makeRng(seed);
      const wt = opts.worldTime || window.OAKHAVEN?.getWorldTime?.() || null;
      const dayPhase = wt?.phase || "Day";
      const isNight = !!wt?.isNight;
      const isDusk = dayPhase === "Dusk";
      const isDawn = dayPhase === "Dawn";
      const lightBoost = isNight ? 1.0 : (isDusk ? 0.72 : (isDawn ? 0.48 : 0.22));

      const biome = String(def.nortariaBiome || def.zoneId || "emerald_heartland").toLowerCase();
      const idStr = String(def.id || "").toLowerCase();
      const isCoastal = /greyhaven|pirate_bay|loch_caledon|varad_loch|northport|riverwood|blackwater|stonebridge|eldergrove/.test(idStr);
      const isSnow = biome === "frostbound_marches";
      const isAsh = biome === "ashlands";
      const isSwamp = biome === "shadowfen";
      const isSylvan = biome === "sylvan_canopy";
      const isMystic = biome === "mystic_reach";
      const isDarkBirds = isSwamp || isAsh || biome === "highland_moors";

      // Extract roof/hearth anchors from building lots (deterministic)
      const lots = Array.isArray(def.npcs) ? def.npcs.filter(n => n && n.lot && typeof n.lot.cx === "number") : [];
      const chimneys = [];
      const fires = [];
      const lanterns = [];

      lots.forEach((n, idx) => {
        const lot = n.lot;
        const kind = String(n.kind || n.action?.type || "home").toLowerCase();
        const cx = lot.cx / 18;
        const topY = Math.max(0.04, (lot.bottom - lot.h) / 12);
        const midY = Math.max(0.06, Math.min(0.94, (lot.bottom - lot.h * 0.45) / 12));
        const doorY = Math.max(0.08, Math.min(0.96, (lot.bottom - lot.h * 0.12) / 12));
        const roofShift = ((((seed + idx * 13) % 3) - 1) * lot.w * 0.20) / 18;
        const rx = Math.max(0.04, Math.min(0.96, cx + roofShift));
        const ry = Math.max(0.03, Math.min(0.88, topY + (lot.h * 0.16) / 12));

        if (["tavern", "forge", "apothecary", "guild", "resident", "home"].includes(kind)) {
          chimneys.push({ x: rx, y: ry, isForge: kind === "forge", phase: idx * 1.7 + (seed % 7) * 0.3 });
        }
        if (kind === "forge" || kind === "tavern") {
          fires.push({ x: cx, y: doorY, size: kind === "forge" ? 1.15 : 0.85, isForge: kind === "forge", phase: idx * 2.3 });
        }
        lanterns.push({ x: cx, y: doorY, winX: cx - (lot.w * 0.16) / 18, winY: midY, winX2: cx + (lot.w * 0.16) / 18, phase: idx * 1.37 });
      });

      // Fallback anchors if a settlement doesn't have lot metadata
      if (!chimneys.length) {
        for (let i = 0; i < 3; i++) {
          chimneys.push({ x: 0.22 + i * 0.26, y: 0.26 + (i % 2) * 0.12, isForge: i === 1, phase: i * 2.1 });
        }
      }
      if (/emberton|briarwatch/.test(idStr) || def.paintedCenter) {
        fires.push({ x: 0.50, y: 0.50, size: 1.35, isForge: false, isBonfire: true, phase: 0.4 });
      }
      if (!lanterns.length) {
        [[0.26, 0.40], [0.74, 0.40], [0.26, 0.72], [0.74, 0.72]].forEach(([lx, ly], i) => {
          lanterns.push({ x: lx, y: ly, winX: lx, winY: ly - 0.06, winX2: lx + 0.04, phase: i * 1.9 });
        });
      }

      // ---- PASS 1: Under Day/Night Tint (Cloud shadows, water glints, smoke, biome weather) ----
      if (phase === "underNight" || phase === "both") {
        // A. Drifting soft cloud shadows during daytime
        if (!isNight && !isSwamp) {
          ctx.save();
          for (let c = 0; c < 2; c++) {
            const cx = (((t * (0.016 + c * 0.005) + c * 0.52 + (seed % 11) * 0.07) % 1.6) - 0.3) * W;
            const cy = (0.28 + c * 0.42 + Math.sin(t * 0.12 + c) * 0.05) * H;
            const rx = W * (0.26 + c * 0.06);
            const ry = H * (0.14 + c * 0.04);
            const cg = ctx.createRadialGradient(cx, cy, rx * 0.1, cx, cy, rx);
            cg.addColorStop(0, "rgba(15, 23, 42, 0.065)");
            cg.addColorStop(1, "rgba(15, 23, 42, 0)");
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(1, ry / rx);
            ctx.fillStyle = cg;
            ctx.beginPath();
            ctx.arc(0, 0, rx, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.restore();
        }

        // B. Coastal / River / Loch Water Shimmer Glints
        if (isCoastal) {
          ctx.save();
          ctx.globalCompositeOperation = "screen";
          for (let g = 0; g < 12; g++) {
            const gx = (0.05 + rng() * 0.90) * W;
            const gy = (g % 2 === 0 ? (0.04 + rng() * 0.18) : (0.78 + rng() * 0.18)) * H;
            const wave = Math.sin(t * 2.2 + g * 1.4);
            const alpha = Math.max(0, wave) * (isNight ? 0.16 : 0.30);
            if (alpha <= 0.02) continue;
            ctx.strokeStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(gx - 8, gy);
            ctx.quadraticCurveTo(gx, gy - 2, gx + 8, gy);
            ctx.stroke();
          }
          ctx.restore();
        }

        // C. Rising Chimney Smoke Plumes
        ctx.save();
        for (const ch of chimneys) {
          const sx = ch.x * W;
          const sy = ch.y * H;
          const puffCount = ch.isForge ? 9 : 7;
          for (let p = 0; p < puffCount; p++) {
            const life = ((t * (ch.isForge ? 0.24 : 0.18) + p / puffCount + ch.phase * 0.11) % 1);
            const driftX = life * W * 0.048 + Math.sin(t * 1.4 + p + ch.phase) * W * 0.008;
            const riseY = life * H * (ch.isForge ? 0.13 : 0.105);
            const rad = Math.max(3, (W * 0.0055) + life * (W * (ch.isForge ? 0.017 : 0.013)));
            const fade = Math.sin(life * Math.PI);
            const alpha = fade * (ch.isForge ? 0.34 : 0.26) * (isNight ? 0.72 : 1);
            if (alpha <= 0.01) continue;
            const g = ctx.createRadialGradient(sx + driftX, sy - riseY, rad * 0.1, sx + driftX, sy - riseY, rad);
            if (ch.isForge) {
              g.addColorStop(0, `rgba(120, 113, 108, ${alpha.toFixed(3)})`);
              g.addColorStop(1, "rgba(87, 83, 78, 0)");
            } else {
              g.addColorStop(0, `rgba(241, 245, 249, ${alpha.toFixed(3)})`);
              g.addColorStop(1, "rgba(203, 213, 225, 0)");
            }
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(sx + driftX, sy - riseY, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();

        // D. Biome-Matched Settlement Weather Particles
        if (isSnow) {
          ctx.save();
          for (let i = 0; i < 32; i++) {
            const p = { x: rng(), y: rng(), sp: 0.06 + rng() * 0.08, sz: 1.4 + rng() * 2.1, ph: rng() * 10 };
            const y = ((p.y + t * p.sp) % 1) * H;
            const x = (((p.x + Math.sin(t * 0.9 + p.ph) * 0.03 + t * 0.015) % 1) + 1) % 1 * W;
            ctx.fillStyle = "rgba(241, 245, 249, 0.58)";
            ctx.beginPath();
            ctx.arc(x, y, p.sz, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else if (isAsh) {
          ctx.save();
          for (let i = 0; i < 24; i++) {
            const px = rng(), py = rng(), sp = 0.04 + rng() * 0.05, ph = rng() * 8;
            const x = (((px + t * sp * 0.8 + Math.sin(t + ph) * 0.02) % 1) + 1) % 1 * W;
            const y = ((py + t * sp * 0.45) % 1) * H;
            ctx.fillStyle = i % 5 === 0 ? "rgba(251, 146, 60, 0.52)" : "rgba(214, 211, 209, 0.42)";
            ctx.beginPath();
            ctx.arc(x, y, i % 5 === 0 ? 1.8 : 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else if (isSwamp) {
          ctx.save();
          for (let i = 0; i < 5; i++) {
            const mx = (((rng() + t * (0.012 + i * 0.003)) % 1.4) - 0.2) * W;
            const my = (0.16 + i * 0.18 + Math.sin(t * 0.4 + i) * 0.04) * H;
            const mr = W * (0.14 + (i % 2) * 0.06);
            const mg = ctx.createRadialGradient(mx, my, 0, mx, my, mr);
            mg.addColorStop(0, "rgba(187, 247, 208, 0.09)");
            mg.addColorStop(1, "rgba(187, 247, 208, 0)");
            ctx.fillStyle = mg;
            ctx.beginPath();
            ctx.arc(mx, my, mr, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else if (isSylvan) {
          ctx.save();
          for (let i = 0; i < 16; i++) {
            const px = rng(), py = rng(), sp = 0.025 + rng() * 0.02, ph = rng() * 12;
            const x = (((px + t * sp * 0.8 + Math.sin(t * 1.2 + ph) * 0.03) % 1) + 1) % 1 * W;
            const y = ((py + t * sp) % 1) * H;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(t * 2 + ph);
            ctx.fillStyle = i % 2 === 0 ? "rgba(253, 224, 71, 0.45)" : "rgba(134, 239, 172, 0.42)";
            ctx.beginPath();
            ctx.ellipse(0, 0, 3.8, 1.8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.restore();
        } else if (isMystic) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          for (let i = 0; i < 14; i++) {
            const bx = rng(), by = rng(), ph = rng() * 12;
            const x = (bx + Math.sin(t * 0.5 + ph) * 0.02) * W;
            const y = (((by - t * 0.015) % 1) + 1) % 1 * H;
            const blink = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.8 + ph));
            ctx.fillStyle = i % 2 === 0
              ? `rgba(196, 181, 253, ${(0.34 * blink).toFixed(3)})`
              : `rgba(125, 211, 252, ${(0.32 * blink).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.6 + blink * 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else {
          // Gentle daytime golden dust / pollen motes drifting over town streets
          ctx.save();
          for (let i = 0; i < 12; i++) {
            const px = rng(), py = rng(), ph = rng() * 9;
            const x = (((px + t * 0.012 + Math.sin(t * 0.7 + ph) * 0.02) % 1) + 1) % 1 * W;
            const y = (((py - t * 0.008 + Math.cos(t * 0.5 + ph) * 0.02) % 1) + 1) % 1 * H;
            const a = 0.14 + 0.10 * Math.sin(t * 1.6 + ph);
            ctx.fillStyle = `rgba(254, 243, 199, ${a.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // ---- PASS 2: Over Day/Night Tint (Glowing fires, embers, lanterns, warm windows, fireflies, soaring birds) ----
      if (phase === "overNight" || phase === "both") {
        // E. Flickering Forge Hearths & Central Bonfires + Rising Sparks
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (const f of fires) {
          const fx = f.x * W;
          const fy = f.y * H;
          const flick = 0.85 + 0.15 * Math.sin(t * 11 + f.phase) + 0.08 * Math.sin(t * 19.3 + f.phase * 2);
          const rad = W * (f.isBonfire ? 0.075 : 0.052) * f.size * flick;
          const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, rad);
          fg.addColorStop(0, `rgba(254, 240, 138, ${(0.44 * lightBoost * flick).toFixed(3)})`);
          fg.addColorStop(0.45, `rgba(251, 146, 60, ${(0.24 * lightBoost * flick).toFixed(3)})`);
          fg.addColorStop(1, "rgba(234, 88, 12, 0)");
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(fx, fy, rad, 0, Math.PI * 2);
          ctx.fill();

          // Tiny rising embers
          const embCount = f.isBonfire ? 6 : 4;
          for (let e = 0; e < embCount; e++) {
            const life = ((t * (0.45 + e * 0.06) + e * 0.23 + f.phase) % 1);
            const ex = fx + Math.sin(t * 4.2 + e * 2.1 + f.phase) * W * 0.011;
            const ey = fy - life * H * 0.055;
            const ea = Math.sin(life * Math.PI) * (f.isForge || f.isBonfire ? 0.72 : 0.48);
            ctx.fillStyle = e % 2 === 0 ? `rgba(254, 240, 138, ${ea.toFixed(3)})` : `rgba(251, 146, 60, ${ea.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(ex, ey, Math.max(1.2, 2.2 * (1 - life)), 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // F. Warm Dusk / Night Doorway Lanterns & Golden Cottage Window Glints
        if (isNight || isDusk || isDawn) {
          for (const l of lanterns) {
            const sway = 0.90 + 0.10 * Math.sin(t * 4.8 + l.phase);
            const lr = W * 0.032 * sway;
            const lx = l.x * W;
            const ly = l.y * H;
            const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, lr);
            lg.addColorStop(0, `rgba(254, 215, 170, ${(0.36 * lightBoost * sway).toFixed(3)})`);
            lg.addColorStop(1, "rgba(251, 146, 60, 0)");
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(lx, ly, lr, 0, Math.PI * 2);
            ctx.fill();

            // Subtle cozy glowing windowpane spots on roofs/walls
            [[l.winX, l.winY], [l.winX2, l.winY]].forEach(([wx, wy], wi) => {
              const wa = (0.28 + 0.08 * Math.sin(t * 3.1 + l.phase + wi)) * lightBoost;
              const wr = Math.max(3, W * 0.011);
              const wg = ctx.createRadialGradient(wx * W, wy * H, 0.5, wx * W, wy * H, wr);
              wg.addColorStop(0, `rgba(253, 224, 71, ${wa.toFixed(3)})`);
              wg.addColorStop(1, "rgba(245, 158, 11, 0)");
              ctx.fillStyle = wg;
              ctx.beginPath();
              ctx.arc(wx * W, wy * H, wr, 0, Math.PI * 2);
              ctx.fill();
            });
          }

          // G. Dusk/Night Fireflies drifting softly near plazas and gardens
          if (!isSnow && !isAsh) {
            for (let f = 0; f < 10; f++) {
              const fx = (0.08 + rng() * 0.84 + Math.sin(t * 0.55 + f * 1.7) * 0.035) * W;
              const fy = (0.14 + rng() * 0.72 + Math.cos(t * 0.48 + f * 2.1) * 0.035) * H;
              const blink = Math.pow(0.5 + 0.5 * Math.sin(t * 2.6 + f * 1.9), 2);
              if (blink < 0.08) continue;
              ctx.fillStyle = `rgba(253, 224, 71, ${(0.42 * blink * lightBoost).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(fx, fy, 2.2 + blink * 1.6, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.restore();

        // H. Soaring Biome-Matched Birds with Soft Ground Shadows
        ctx.save();
        const birdCount = isCoastal ? 4 : 3;
        const cycleSec = 18 + (seed % 7);
        for (let i = 0; i < birdCount; i++) {
          const dir = (seed + i) % 3 === 0 ? -1 : 1;
          const prog = ((t / cycleSec + i * 0.24 + (seed % 13) * 0.07) % 1.35) - 0.18;
          if (prog < -0.15 || prog > 1.15) continue;
          const bx = (dir > 0 ? prog : 1 - prog) * W;
          const by = (0.16 + ((seed + i * 29) % 58) / 100 + Math.sin(t * 0.75 + i * 1.9) * 0.035) * H;
          const wing = Math.sin(t * (7.2 + (i % 3) * 1.1) + i * 2.3) * 5.2;
          const sc = (0.85 + (i % 3) * 0.16) * Math.max(0.75, W / 1100);

          // Soft ground shadow offset beneath bird
          ctx.save();
          ctx.translate(bx + 18 * sc, by + 34 * sc);
          ctx.scale(dir * sc * 0.9, sc * 0.9);
          ctx.fillStyle = "rgba(15, 12, 10, 0.16)";
          ctx.beginPath();
          ctx.moveTo(-7, wing * 0.65);
          ctx.quadraticCurveTo(-3, -3.2, 0, 0);
          ctx.quadraticCurveTo(3, -3.2, 7, wing * 0.65);
          ctx.lineTo(0, 2.2);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          // Bird silhouette
          ctx.save();
          ctx.translate(bx, by);
          ctx.scale(dir * sc, sc);
          ctx.strokeStyle = isSnow ? "rgba(241, 245, 249, 0.92)"
            : isCoastal ? "rgba(248, 250, 252, 0.88)"
            : isDarkBirds ? "rgba(28, 25, 23, 0.82)"
            : "rgba(56, 44, 34, 0.82)";
          ctx.lineWidth = isSnow || isCoastal ? 2.1 : 1.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-7, wing);
          ctx.quadraticCurveTo(-3.5, -3.4, 0, 0);
          ctx.quadraticCurveTo(3.5, -3.4, 7, wing);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }
    }
  };
})();
