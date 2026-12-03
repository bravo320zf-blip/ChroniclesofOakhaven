/* ============================================================
   CHRONICLES OF OAKHAVEN — LIVING WORLD MAP & PIXEL CARTOGRAPHY
   Coordinate-based frontier grid centered on Oakhaven (0, 0) in the
   Crossroads borderlands of Midgard (Margreve edge, Crossroads moors,
   and Ruby Sea coast).
   Renders a crisp, mobile-friendly 16-bit pixel-art overworld map
   directly from TILES — expanding automatically as Phase 5 adds new
   connected Outskirts maps, until replaced by a full painted world map.
   ============================================================ */
(() => {
  "use strict";
  window.OAKHAVEN = window.OAKHAVEN || {};

  const BIOMES = {
    town:      { id: "town",      name: "Oakhaven Haven",          icon: "🏘️", dirHint: "Crossroads Borderland",      color: "#d97706" },
    thornwood: { id: "thornwood", name: "Thornwood Wilds",         icon: "🌲", dirHint: "West — Margreve Edge",       color: "#15803d" },
    ruins:     { id: "ruins",     name: "Old Abbey Moorlands",     icon: "🏚️", dirHint: "North — Crossroads Barrens", color: "#7e22ce" },
    cliffs:    { id: "cliffs",    name: "Saltfang Coast & Cliffs", icon: "🌊", dirHint: "East — Ruby Sea Headlands",  color: "#0284c7" },
    mountains: { id: "mountains", name: "Ironcrag Foothills",      icon: "⛰️", dirHint: "Far North-West Highlands",   color: "#78716c" },
    marsh:     { id: "marsh",     name: "Bloodfen Marshes",        icon: "🪷", dirHint: "South-East Fens",            color: "#0f766e" },
    wastes:    { id: "wastes",    name: "Wasted West Borderlands", icon: "🏜️", dirHint: "Far West Dust-Flats",        color: "#b45309" }
  };

  // Canonical (x, y) world tiles: North is y-1, South is y+1, West is x-1, East is x+1
  const TILES = [
    {
      id: "oakhaven",
      x: 0, y: 0,
      name: "Oakhaven",
      biome: "town",
      art: "village",
      icon: "🏘️",
      img: "images/town_map.jpg",
      alwaysRevealed: true,
      desc: "Your frontier home base on the Crossroads border — Inn, Market, Forge, Vault, Guildhall, and Temple of the Dawn."
    },
    {
      id: "outskirts",
      x: 0, y: -1,
      name: "Outskirts Trailhead",
      biome: "thornwood",
      art: "trailhead",
      icon: "🧭",
      img: "images/interiors/town_outskirts.jpg",
      alwaysRevealed: true,
      desc: "Three frontier roads branch from Oakhaven's north gate: Thornwood (West), Moorlands (North), and Saltfang Coast (East)."
    },
    {
      id: "outskirts_thornwood_bridge",
      x: -1, y: -1,
      name: "Thornwood Creek Crossing",
      biome: "thornwood",
      art: "bridge",
      icon: "🌲",
      img: "images/interiors/outskirts_thornwood_bridge.jpg",
      desc: "A mossy stone bridge spanning a sparkling woodland creek along the western eaves of the Margreve forest."
    },
    {
      id: "outskirts_amber_hollow",
      x: -2, y: -1,
      name: "Golden Amber Hollow",
      biome: "thornwood",
      art: "hollow",
      icon: "🍂",
      img: "images/interiors/outskirts_amber_hollow.jpg",
      landmark: { type: "camp", name: "Wayfarer's Hollow Camp", icon: "🔥", desc: "A sheltered autumn glade where travelers can take a free Short Rest (+35% HP & MP)." },
      desc: "An autumn birch glade with a hollow log, glowing mushrooms, and a quiet turquoise pond."
    },
    {
      id: "outskirts_standing_stones",
      x: 0, y: -2,
      name: "Whispering Waystone Clearing",
      biome: "ruins",
      art: "waystones",
      icon: "🪨",
      img: "images/interiors/outskirts_standing_stones.jpg",
      landmark: { type: "waystone", name: "Ancient Waystone", icon: "🏛️", desc: "A humming ley-rune ring where you can safely bank carried gold to your Oakhaven Vault." },
      desc: "Ancient moss-draped standing stones glowing with faint blue ley-lines in the twilight mist."
    },
    {
      id: "outskirts_abbey_crossroads",
      x: 0, y: -3,
      name: "Old Abbey Ruined Crossroads",
      biome: "ruins",
      art: "abbey",
      icon: "🏚️",
      img: "images/interiors/outskirts_abbey_crossroads.jpg",
      desc: "Crumbling ivy-draped abbey arches surrounding an ancient cobblestone crossroads in the northern heather."
    },
    {
      id: "outskirts_saltfang_cove",
      x: 1, y: -1,
      name: "Saltfang Cliffside Trail",
      biome: "cliffs",
      art: "coast",
      icon: "🌊",
      img: "images/interiors/outskirts_saltfang_cove.jpg",
      desc: "Wind-swept coastal cobblestones overlooking foaming turquoise surf, tide-pools, and driftwood."
    },
    {
      id: "outskirts_watchtower_ridge",
      x: 1, y: -2,
      name: "Sunken Watchtower Pass",
      biome: "cliffs",
      art: "watchtower",
      icon: "🏔️",
      img: "images/interiors/outskirts_watchtower_ridge.jpg",
      landmark: { type: "camp", name: "Highland Watch-Camp", icon: "🔥", desc: "A warm campfire inside a ruined granite watchtower — take a free Short Rest (+35% HP & MP)." },
      desc: "A rugged granite ridge pass built around the circular ruins of an old border watchtower."
    }
  ];

  const BY_ID = {};
  const BY_COORD = {};
  TILES.forEach(t => {
    BY_ID[t.id] = t;
    BY_COORD[`${t.x},${t.y}`] = t;
  });

  function getNeighbor(tileId, dir) {
    const cur = BY_ID[tileId];
    if (!cur) return null;
    const d = { north: [0, -1], south: [0, 1], west: [-1, 0], east: [1, 0] }[dir];
    if (!d) return null;
    return BY_COORD[`${cur.x + d[0]},${cur.y + d[1]}`] || null;
  }

  // Classify any quest into a frontier biome hint based on its setting/title/summary
  function inferQuestBiome(adv) {
    if (!adv) return "thornwood";
    const hay = `${adv.title || ""} ${adv.subtitle || ""} ${adv.summary || ""}`.toLowerCase();
    if (/(coast|sea|harbor|port|ship|sail|pirate|lighthouse|cliff|island|reef|cove|salt|tide|ocean|river|water|marsh|bog|swamp|lake|sahuagin|kraken|crab)/.test(hay)) {
      return "cliffs";
    }
    if (/(crypt|tomb|abbey|ruin|barrow|grave|undead|lich|ghoul|vampire|tower|citadel|keep|castle|vault|dungeon|catacomb|temple|shrine|shadow|void|rift|astral|obsidian|stone|mine|cavern|underworld|moor|clockwork|golem)/.test(hay)) {
      return "ruins";
    }
    return "thornwood";
  }

  /* ============================================================
     16-BIT PROCEDURAL PIXEL-ART OVERWORLD MAP RENDERER
     Draws crisp, touch-friendly pixel art tiles with roads, biomes,
     landmarks, fog-of-war clouds, compass rose, and tap selection.
     ============================================================ */
  function hash2d(x, y, s = 0) {
    let n = (x * 374761393 + y * 668265263 + s * 1442695041) | 0;
    n = (n ^ (n >> 13)) * 1274126177;
    return ((n ^ (n >> 16)) >>> 0) / 4294967296;
  }

  function pxRect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }

  function drawPineTree(ctx, cx, cy, pal = ["#14532d", "#166534", "#22c55e"]) {
    pxRect(ctx, cx - 1, cy + 3, 2, 3, "#5c3a21"); // trunk
    pxRect(ctx, cx - 4, cy + 1, 8, 2, pal[0]);
    pxRect(ctx, cx - 3, cy - 1, 6, 2, pal[1]);
    pxRect(ctx, cx - 2, cy - 3, 4, 2, pal[1]);
    pxRect(ctx, cx - 1, cy - 4, 2, 1, pal[2]);
  }

  function drawAutumnTree(ctx, cx, cy) {
    pxRect(ctx, cx - 1, cy + 2, 2, 4, "#d6d3d1"); // birch trunk
    pxRect(ctx, cx - 4, cy - 2, 8, 4, "#b45309");
    pxRect(ctx, cx - 3, cy - 4, 6, 3, "#d97706");
    pxRect(ctx, cx - 2, cy - 3, 4, 2, "#f59e0b");
    pxRect(ctx, cx - 1, cy - 4, 2, 1, "#fde68a");
  }

  function drawCottage(ctx, cx, cy, roof = "#991b1b", wall = "#e7e5e4") {
    pxRect(ctx, cx - 3, cy, 6, 4, wall);
    pxRect(ctx, cx - 4, cy - 2, 8, 2, roof);
    pxRect(ctx, cx - 3, cy - 3, 6, 1, "#b91c1c");
    pxRect(ctx, cx - 1, cy + 2, 2, 2, "#78350f"); // door
    pxRect(ctx, cx + 1, cy + 1, 1, 1, "#fbbf24"); // warm window
  }

  function drawCampfire(ctx, cx, cy) {
    pxRect(ctx, cx - 3, cy + 2, 6, 1, "#57534e");
    pxRect(ctx, cx - 2, cy + 1, 4, 1, "#78350f");
    pxRect(ctx, cx - 2, cy - 1, 4, 2, "#ea580c");
    pxRect(ctx, cx - 1, cy - 2, 2, 2, "#facc15");
    pxRect(ctx, cx, cy - 3, 1, 1, "#fef08a");
  }

  function drawWaystoneIcon(ctx, cx, cy) {
    pxRect(ctx, cx - 3, cy + 2, 6, 2, "#475569");
    pxRect(ctx, cx - 2, cy - 3, 4, 5, "#64748b");
    pxRect(ctx, cx - 1, cy - 4, 2, 1, "#94a3b8");
    pxRect(ctx, cx - 1, cy - 2, 2, 3, "#38bdf8"); // ley-line rune glow
    pxRect(ctx, cx, cy - 1, 1, 1, "#e0f2fe");
  }

  function drawRoadStubs(ctx, ox, oy, S, tile) {
    const mid = Math.floor(S / 2);
    const dirs = [
      { d: "north", x: ox + mid - 2, y: oy,           w: 4, h: mid + 2 },
      { d: "south", x: ox + mid - 2, y: oy + mid - 2, w: 4, h: S - mid + 2 },
      { d: "west",  x: ox,           y: oy + mid - 2, w: mid + 2, h: 4 },
      { d: "east",  x: ox + mid - 2, y: oy + mid - 2, w: S - mid + 2, h: 4 }
    ];
    dirs.forEach(s => {
      if (getNeighbor(tile.id, s.d)) {
        pxRect(ctx, s.x, s.y, s.w, s.h, "#a8875a");
        // subtle lighter cobble center
        if (s.w > s.h) pxRect(ctx, s.x, s.y + 1, s.w, 2, "#c9a875");
        else pxRect(ctx, s.x + 1, s.y, 2, s.h, "#c9a875");
      }
    });
  }

  function drawDiscoveredTile(ctx, ox, oy, S, tile) {
    const art = tile.art || tile.biome || "thornwood";

    // 1. Base biome ground + pixel dither texture
    let base = "#3f6212", speckle1 = "#4d7c0f", speckle2 = "#365314";
    if (tile.biome === "town")      { base = "#4d7c0f"; speckle1 = "#65a30d"; speckle2 = "#3f6212"; }
    if (tile.biome === "ruins")     { base = "#4b4453"; speckle1 = "#5b5166"; speckle2 = "#3d3745"; }
    if (tile.biome === "cliffs")    { base = "#78716c"; speckle1 = "#a8a29e"; speckle2 = "#57534e"; }
    if (tile.biome === "mountains") { base = "#57534e"; speckle1 = "#78716c"; speckle2 = "#44403c"; }
    if (tile.biome === "marsh")     { base = "#115e59"; speckle1 = "#0f766e"; speckle2 = "#134e4a"; }
    if (tile.biome === "wastes")    { base = "#92400e"; speckle1 = "#b45309"; speckle2 = "#78350f"; }

    pxRect(ctx, ox, oy, S, S, base);
    for (let py = 0; py < S; py += 2) {
      for (let px = 0; px < S; px += 2) {
        const r = hash2d(tile.x * 31 + px, tile.y * 31 + py, 7);
        if (r > 0.78) pxRect(ctx, ox + px, oy + py, 2, 2, speckle1);
        else if (r < 0.18) pxRect(ctx, ox + px, oy + py, 2, 2, speckle2);
      }
    }

    // 2. Special terrain features under roads
    if (art === "coast") {
      // Foaming turquoise Ruby Sea on east half
      pxRect(ctx, ox + 22, oy, S - 22, S, "#0369a1");
      pxRect(ctx, ox + 25, oy, S - 25, S, "#0284c7");
      for (let wy = 2; wy < S; wy += 6) {
        pxRect(ctx, ox + 21 + ((wy >> 1) % 3), oy + wy, 3, 2, "#e0f2fe"); // surf foam
        pxRect(ctx, ox + 29, oy + wy + 2, 5, 1, "#38bdf8"); // wave highlight
      }
      // Sandy cliff edge
      pxRect(ctx, ox + 19, oy, 3, S, "#d6b888");
    } else if (art === "bridge") {
      // Sparkling woodland creek running N-S
      pxRect(ctx, ox + 16, oy, 8, S, "#0284c7");
      pxRect(ctx, ox + 18, oy, 4, S, "#38bdf8");
      for (let wy = 3; wy < S; wy += 7) pxRect(ctx, ox + 19, oy + wy, 2, 2, "#bae6fd");
    } else if (art === "hollow") {
      // Autumn amber turf + turquoise forest pond
      pxRect(ctx, ox + 22, oy + 22, 13, 10, "#0d9488");
      pxRect(ctx, ox + 24, oy + 24, 9, 6, "#2dd4bf");
      pxRect(ctx, ox + 26, oy + 25, 3, 1, "#ccfbf1");
    } else if (art === "watchtower") {
      // Eastern sea cliff edge
      pxRect(ctx, ox + 30, oy, S - 30, S, "#0369a1");
      pxRect(ctx, ox + 28, oy, 2, S, "#cbd5e1");
    }

    // 3. Connected pixel roads between adjacent tiles
    drawRoadStubs(ctx, ox, oy, S, tile);

    // 4. Landmark & terrain sprites on top of ground/roads
    if (art === "village") {
      // Oakhaven palisade ring + cottages + central Great Oak
      pxRect(ctx, ox + 5, oy + 5, S - 10, S - 10, "#a8875a");
      pxRect(ctx, ox + 7, oy + 7, S - 14, S - 14, "#65a30d");
      pxRect(ctx, ox + 16, oy + 14, 8, 12, "#c9a875"); // square plaza
      drawCottage(ctx, ox + 11, oy + 12, "#991b1b");
      drawCottage(ctx, ox + 28, oy + 12, "#1d4ed8");
      drawCottage(ctx, ox + 11, oy + 26, "#b45309");
      drawCottage(ctx, ox + 28, oy + 26, "#7e22ce");
      // Great Oak in center
      pxRect(ctx, ox + 19, oy + 20, 2, 4, "#5c3a21");
      pxRect(ctx, ox + 16, oy + 15, 8, 6, "#15803d");
      pxRect(ctx, ox + 17, oy + 14, 6, 4, "#22c55e");
      pxRect(ctx, ox + 19, oy + 15, 2, 2, "#86efac");
    } else if (art === "trailhead") {
      drawPineTree(ctx, ox + 8, oy + 10);
      drawPineTree(ctx, ox + 31, oy + 10);
      drawPineTree(ctx, ox + 9, oy + 30);
      drawPineTree(ctx, ox + 31, oy + 29);
      // Wooden frontier signpost at crossroads
      pxRect(ctx, ox + 22, oy + 14, 2, 7, "#78350f");
      pxRect(ctx, ox + 19, oy + 14, 7, 2, "#d97706");
      pxRect(ctx, ox + 20, oy + 17, 6, 2, "#f59e0b");
    } else if (art === "bridge") {
      // Stone arch bridge over creek
      pxRect(ctx, ox + 13, oy + 16, 14, 8, "#78716c");
      pxRect(ctx, ox + 14, oy + 17, 12, 6, "#d6d3d1");
      pxRect(ctx, ox + 14, oy + 16, 12, 1, "#57534e");
      pxRect(ctx, ox + 14, oy + 23, 12, 1, "#57534e");
      drawPineTree(ctx, ox + 7, oy + 9);
      drawPineTree(ctx, ox + 8, oy + 30);
      drawPineTree(ctx, ox + 32, oy + 10);
      drawPineTree(ctx, ox + 31, oy + 30);
    } else if (art === "hollow") {
      drawAutumnTree(ctx, ox + 9, oy + 10);
      drawAutumnTree(ctx, ox + 29, oy + 9);
      drawAutumnTree(ctx, ox + 9, oy + 29);
      // Glowing mushrooms
      pxRect(ctx, ox + 16, oy + 29, 2, 2, "#38bdf8");
      pxRect(ctx, ox + 19, oy + 31, 2, 2, "#fbbf24");
    } else if (art === "waystones") {
      // Ring of tall grey monoliths
      const stones = [[10, 11], [29, 11], [9, 27], [30, 27]];
      stones.forEach(([sx, sy]) => {
        pxRect(ctx, ox + sx, oy + sy, 4, 7, "#64748b");
        pxRect(ctx, ox + sx + 1, oy + sy + 1, 2, 4, "#94a3b8");
        pxRect(ctx, ox + sx + 1, oy + sy + 2, 1, 2, "#38bdf8");
      });
    } else if (art === "abbey") {
      // Ruined abbey walls & broken bell-tower
      pxRect(ctx, ox + 7, oy + 7, 10, 8, "#57534e");
      pxRect(ctx, ox + 9, oy + 9, 6, 4, "#292524");
      pxRect(ctx, ox + 25, oy + 8, 8, 10, "#78716c");
      pxRect(ctx, ox + 27, oy + 5, 4, 4, "#a8a29e");
      pxRect(ctx, ox + 26, oy + 11, 2, 3, "#15803d"); // ivy
      pxRect(ctx, ox + 8, oy + 26, 9, 6, "#57534e");
      pxRect(ctx, ox + 25, oy + 27, 8, 5, "#64748b");
    } else if (art === "coast") {
      drawPineTree(ctx, ox + 8, oy + 10);
      drawPineTree(ctx, ox + 9, oy + 29);
      // Driftwood & rocks
      pxRect(ctx, ox + 15, oy + 8, 4, 3, "#57534e");
      pxRect(ctx, ox + 14, oy + 28, 5, 2, "#92400e");
    } else if (art === "watchtower") {
      // Ruined circular stone watchtower
      pxRect(ctx, ox + 10, oy + 8, 12, 12, "#57534e");
      pxRect(ctx, ox + 12, oy + 10, 8, 8, "#a8a29e");
      pxRect(ctx, ox + 14, oy + 12, 4, 4, "#292524");
      pxRect(ctx, ox + 7, oy + 28, 7, 4, "#44403c");
    } else {
      // Generic fallback for future Phase 5 Midgard tiles
      if (tile.biome === "thornwood") {
        drawPineTree(ctx, ox + 9, oy + 10);
        drawPineTree(ctx, ox + 30, oy + 11);
        drawPineTree(ctx, ox + 10, oy + 29);
        drawPineTree(ctx, ox + 29, oy + 29);
      } else if (tile.biome === "mountains") {
        pxRect(ctx, ox + 6, oy + 14, 12, 8, "#78716c");
        pxRect(ctx, ox + 9, oy + 9, 6, 5, "#a8a29e");
        pxRect(ctx, ox + 11, oy + 8, 2, 2, "#f5f5f4");
        pxRect(ctx, ox + 22, oy + 16, 12, 8, "#57534e");
        pxRect(ctx, ox + 25, oy + 11, 6, 5, "#78716c");
      } else {
        pxRect(ctx, ox + 10, oy + 10, 6, 6, speckle1);
        pxRect(ctx, ox + 24, oy + 24, 6, 6, speckle2);
      }
    }

    // 5. Landmark sprite overlay (Campfire or Ancient Waystone)
    if (tile.landmark) {
      if (tile.landmark.type === "camp") {
        drawCampfire(ctx, ox + 19, oy + 20);
      } else if (tile.landmark.type === "waystone") {
        drawWaystoneIcon(ctx, ox + 20, oy + 20);
      }
    }

    // 6. Subtle tile ink border
    ctx.strokeStyle = "rgba(41, 30, 18, 0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(ox + 0.5, oy + 0.5, S - 1, S - 1);
  }

  function drawFogTile(ctx, ox, oy, S, gx, gy) {
    // Aged parchment fog-of-war with pixel clouds and cartographer "?"
    pxRect(ctx, ox, oy, S, S, "#d6c39c");
    pxRect(ctx, ox + 2, oy + 2, S - 4, S - 4, "#c8b287");
    // Pixel cloud puffs
    pxRect(ctx, ox + 7, oy + 12, 12, 6, "#e7d8b9");
    pxRect(ctx, ox + 10, oy + 10, 8, 3, "#f3e8d2");
    pxRect(ctx, ox + 19, oy + 22, 13, 6, "#e7d8b9");
    pxRect(ctx, ox + 22, oy + 20, 8, 3, "#f3e8d2");
    // Subtle "?" pixel glyph in center
    const cx = ox + 18, cy = oy + 14;
    pxRect(ctx, cx, cy, 4, 1, "#785a32");
    pxRect(ctx, cx + 3, cy + 1, 1, 2, "#785a32");
    pxRect(ctx, cx + 1, cy + 3, 2, 1, "#785a32");
    pxRect(ctx, cx + 1, cy + 4, 1, 2, "#785a32");
    pxRect(ctx, cx + 1, cy + 7, 1, 1, "#785a32");
    ctx.strokeStyle = "rgba(120, 90, 50, 0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(ox + 0.5, oy + 0.5, S - 1, S - 1);
  }

  function drawCompassRose(ctx, cx, cy) {
    pxRect(ctx, cx - 1, cy - 8, 2, 16, "#5c3d1e");
    pxRect(ctx, cx - 8, cy - 1, 16, 2, "#5c3d1e");
    pxRect(ctx, cx - 3, cy - 3, 6, 6, "#b45309");
    pxRect(ctx, cx - 1, cy - 1, 2, 2, "#fde68a");
    // North red pointer tip
    pxRect(ctx, cx - 1, cy - 9, 2, 3, "#b91c1c");
    ctx.fillStyle = "#451a03";
    ctx.font = "bold 7px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("N", cx, cy - 13);
    ctx.fillText("S", cx, cy + 13);
    ctx.fillText("W", cx - 13, cy);
    ctx.fillText("E", cx + 13, cy);
  }

  function renderPixelWorldMap(canvas, opts = {}) {
    if (!canvas) return null;
    const discoveredSet = opts.discoveredSet || new Set(["oakhaven", "outskirts"]);
    const selectedId = opts.selectedId || "oakhaven";

    const xs = TILES.map(t => t.x);
    const ys = TILES.map(t => t.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const cols = maxX - minX + 1;
    const rows = maxY - minY + 1;

    const S = 40; // 40x40 logical pixels per tile
    const padX = 24;
    const padTop = 22;
    const padBot = 24;
    const W = cols * S + padX * 2;
    const H = rows * S + padTop + padBot;

    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    // Warm antique parchment background
    pxRect(ctx, 0, 0, W, H, "#dccaa4");
    // Parchment grain & subtle border frame
    for (let py = 0; py < H; py += 4) {
      for (let px = 0; px < W; px += 4) {
        const r = hash2d(px, py, 19);
        if (r > 0.85) pxRect(ctx, px, py, 2, 2, "#d1bc91");
        else if (r < 0.12) pxRect(ctx, px, py, 2, 2, "#e5d7b8");
      }
    }
    // Outer double cartography frame
    ctx.strokeStyle = "#6b4c28";
    ctx.lineWidth = 2;
    ctx.strokeRect(3, 3, W - 6, H - 6);
    ctx.strokeStyle = "#9a7342";
    ctx.lineWidth = 1;
    ctx.strokeRect(6.5, 6.5, W - 13, H - 13);

    // Subtle map title banner at top
    ctx.fillStyle = "#5c3d1e";
    ctx.font = "bold 8px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("MIDGARD FRONTIER • OAKHAVEN", W / 2, 13);

    // Draw every tile in bounding box
    const hitBoxes = [];
    for (let gy = minY; gy <= maxY; gy++) {
      for (let gx = minX; gx <= maxX; gx++) {
        const tile = BY_COORD[`${gx},${gy}`];
        const ox = padX + (gx - minX) * S;
        const oy = padTop + (gy - minY) * S;
        if (!tile) {
          // Decorative parchment frontier sea/contour
          if (gx >= maxX && gy <= -1) {
            // Eastern Ruby Sea tint
            pxRect(ctx, ox, oy, S, S, "#7ba7bc");
            pxRect(ctx, ox + 8, oy + 12, 8, 1, "#b8d4e3");
            pxRect(ctx, ox + 20, oy + 26, 8, 1, "#b8d4e3");
          }
          continue;
        }
        const isDiscovered = !!(tile.alwaysRevealed || discoveredSet.has(tile.id));
        if (isDiscovered) {
          drawDiscoveredTile(ctx, ox, oy, S, tile);
        } else {
          drawFogTile(ctx, ox, oy, S, gx, gy);
        }

        // Golden pixel selection bracket around selected tile
        if (tile.id === selectedId) {
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 2;
          ctx.strokeRect(ox + 1, oy + 1, S - 2, S - 2);
          ctx.strokeStyle = "#fef08a";
          ctx.lineWidth = 1;
          ctx.strokeRect(ox + 3.5, oy + 3.5, S - 7, S - 7);
        }

        hitBoxes.push({ tile, isDiscovered, x: ox, y: oy, w: S, h: S });
      }
    }

    // Compass rose in bottom-left parchment corner
    drawCompassRose(ctx, 18, H - 20);

    // Legend strip along bottom
    ctx.fillStyle = "#5c3d1e";
    ctx.font = "bold 7px monospace";
    ctx.textAlign = "right";
    ctx.fillText("TAP TILE TO INSPECT", W - 10, H - 10);

    return {
      width: W,
      height: H,
      hitTest(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        const lx = ((clientX - rect.left) / rect.width) * W;
        const ly = ((clientY - rect.top) / rect.height) * H;
        return hitBoxes.find(b => lx >= b.x && lx <= b.x + b.w && ly >= b.y && ly <= b.y + b.h) || null;
      }
    };
  }

  /* ============================================================
     ONE-TIME TILE-ASSIGNED SCENE ENCOUNTERS
     Strictly separate from repeatable road-transition encounters.
     Each scene is anchored to a specific scenic spot on its tile,
     triggers at most once per hero (state.completedTileScenes),
     and returns the hero to the exact same tile & (x, y) spot.
     ============================================================ */
  const TILE_SCENES = {
    scene_thornwood_bridge: {
      id: "scene_thornwood_bridge",
      tileId: "outskirts_thornwood_bridge",
      icon: "🌉",
      label: "Mossy Bridge Arch",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(16, Math.round(16 + lv * 4.2));
        const ac = Math.min(18, 10 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(32 + lv * 14);
        const gp = Math.round(24 + lv * 9);
        return {
          id: "_wilderness_encounter",
          title: "The Bridge-Arch Cache",
          subtitle: "Thornwood Creek Crossing • Unique Tile Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_thornwood_bridge",
          totalPages: 4,
          pages: {
            1: {
              zone: "Thornwood Creek Crossing",
              title: "Voices Beneath the Stone Arch",
              safeRetreat: true,
              text: "Peering over the mossy stone parapet of Thornwood Creek Crossing, you spot a banded cedar lockbox wedged between the bridge pilings—and a hunched, moss-backed Bridge-Troll fledgling gnawing fish-bones beside it!",
              choices: [
                { t: "Drop down to the creekbank and drive the Bridge-Troll off the sunken chest!", to: 2 },
                {
                  t: "Toss a handful of dried rations upstream to lure the troll away while you hook the chest.",
                  badge: `Survival / Stealth DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Stealth", dc, pass: 3, fail: 2,
                    passMsg: "The hungry troll splashes upstream after the scent—leaving the cedar lockbox completely unguarded!",
                    failMsg: "Wet moss slips beneath your boot! The troll whips around with a guttural snarl!"
                  }
                },
                { t: "Leave the creekbank undisturbed and step back onto the bridge road.", to: 4 }
              ]
            },
            2: {
              zone: "Thornwood Creek Crossing",
              title: "Moss-Backed Bridge-Troll",
              text: "Hefting a driftwood club dripping with creekweed, the Bridge-Troll lunges across the slick stones!",
              enemy: {
                name: "Moss-Backed Bridge-Troll",
                desc: "A territorial young creek-troll hoarding salvaged traveler chests beneath the stone arch.",
                hp, ac, atk, dmg, vuln: ["fire"], resist: ["cold"],
                xp: Math.round(xp * 1.3), gold: gp, items: ["health_potion"], flee: 4
              },
              choices: [{ t: "Pry open the banded cedar lockbox beneath the arch!", to: 3 }]
            },
            3: {
              zone: "Thornwood Creek Crossing",
              title: "Salvaged River-Chest",
              text: "Inside the waxed cedar box you recover dry frontier silver, a bundle of Glowcap Spores, and a corked Health Potion.",
              onEnter: { items: ["glowcap_spores", "health_potion"], gold: gp },
              ending: { type: "true", title: "Cleared the Mossy Arch", xp: Math.round(xp * 1.25), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Thornwood Creek Crossing",
              title: "Quiet Crossing",
              text: "You step back onto the dry cobblestones of the bridge as the creek murmurs softly below.",
              ending: { type: "true", title: "Left the Bridge Arch", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_amber_hollow: {
      id: "scene_amber_hollow",
      tileId: "outskirts_amber_hollow",
      icon: "🍄",
      label: "Glowing Fairy Ring",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(15, Math.round(15 + lv * 4.0));
        const ac = Math.min(18, 10 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.9));
        const xp = Math.round(32 + lv * 14);
        const gp = Math.round(22 + lv * 8);
        return {
          id: "_wilderness_encounter",
          title: "The Whispering Birch Ring",
          subtitle: "Golden Amber Hollow • Unique Tile Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_amber_hollow",
          totalPages: 4,
          pages: {
            1: {
              zone: "Golden Amber Hollow",
              title: "Lantern-Caps by the Pond",
              safeRetreat: true,
              text: "Beside the turquoise pond in Golden Amber Hollow, bioluminescent toadstools form a perfect ring around a hollow silver-birch stump. Golden amber resin weeps from the bark—guarded by a watchful Briar-Spriggan!",
              choices: [
                {
                  t: "Harvest the luminescent spores carefully without breaking the sacred birch ring.",
                  badge: `Herbalism DC ${dc}`,
                  check: {
                    stat: "arcana", skill: "Herbalism", dc, pass: 3, fail: 2,
                    passMsg: "Recognizing your gentle touch, the Briar-Spriggan bows and offers a vial of pure Margreve amber-dew!",
                    failMsg: "A snapped cap releases stinging pollen—the Briar-Spriggan surges from the stump!"
                  }
                },
                { t: "Draw steel and claim the glowing amber-cache from the Briar-Spriggan!", to: 2 },
                { t: "Step respectfully around the glowing ring and return to the autumn trail.", to: 4 }
              ]
            },
            2: {
              zone: "Golden Amber Hollow",
              title: "Hollow Briar-Spriggan",
              text: "Thorned branches whip outward as the Briar-Spriggan defends its glowing amber stump!",
              enemy: {
                name: "Hollow Briar-Spriggan",
                desc: "A fierce woodland spirit bound to the ancient birch hollow.",
                hp, ac, atk, dmg, vuln: ["fire"], resist: ["poison"],
                xp: Math.round(xp * 1.3), gold: gp, items: ["glowcap_spores"], flee: 4
              },
              choices: [{ t: "Gather the luminous resin and offerings inside the hollow stump!", to: 3 }]
            },
            3: {
              zone: "Golden Amber Hollow",
              title: "Gift of the Amber Glade",
              text: "The warm Margreve resin knits your fatigue (+12 HP) and yields rare Glowcap Spores, a Moonstone Shard, and old fey silver.",
              onEnter: { healHp: 12, items: ["glowcap_spores", "moonstone_shard"], gold: gp },
              ending: { type: "true", title: "Blessed by the Amber Ring", xp: Math.round(xp * 1.25), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Golden Amber Hollow",
              title: "Autumn Stillness",
              text: "Golden birch leaves drift gently across the pond as you step back onto the glade path.",
              ending: { type: "true", title: "Observed the Amber Ring", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_standing_stones: {
      id: "scene_standing_stones",
      tileId: "outskirts_standing_stones",
      icon: "✨",
      label: "Humming Ley-Obelisk",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(16, Math.round(16 + lv * 4.1));
        const ac = Math.min(18, 11 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(34 + lv * 15);
        const gp = Math.round(25 + lv * 9);
        return {
          id: "_wilderness_encounter",
          title: "The Ley-Line Echo",
          subtitle: "Whispering Waystone Clearing • Unique Tile Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_standing_stones",
          totalPages: 4,
          pages: {
            1: {
              zone: "Whispering Waystone Clearing",
              title: "Blue Fire Between the Monoliths",
              safeRetreat: true,
              text: "At the heart of the Whispering Waystone Clearing, cobalt ley-sparks arc between two moss-draped monoliths, illuminating a silvered rune-satchel left by an ancient traveler—while a flickering Ley-Wisp Sentinel orbits the stones!",
              choices: [
                {
                  t: "Trace a harmonizing ley-sigil in the air to calm the orbiting sentinel.",
                  badge: `Arcana DC ${dc}`,
                  check: {
                    stat: "arcana", skill: "Arcana", dc, pass: 3, fail: 2,
                    passMsg: "The monoliths chime in clear harmony! The sentinel dissolves into gentle blue light (+12 MP) and yields the satchel!",
                    failMsg: "A discordant spark snaps back—the Ley-Wisp Sentinel flares and strikes!"
                  }
                },
                { t: "Shatter the sentinel's arcane shell and claim the rune-satchel!", to: 2 },
                { t: "Step back from the humming monoliths before the ley-current surges.", to: 4 }
              ]
            },
            2: {
              zone: "Whispering Waystone Clearing",
              title: "Ley-Wisp Sentinel",
              text: "Crackling rings of cobalt starlight whirl around the sentinel as it unleashes bolts of raw ley-energy!",
              enemy: {
                name: "Ley-Wisp Sentinel",
                desc: "An arcane construct guarding a Midgard ley-line convergence.",
                hp, ac, atk, dmg, resist: ["lightning"], vuln: ["radiant"],
                xp: Math.round(xp * 1.35), gold: gp, items: ["runed_shards"], flee: 4
              },
              choices: [{ t: "Retrieve the silvered rune-satchel from the base of the monolith!", to: 3 }]
            },
            3: {
              zone: "Whispering Waystone Clearing",
              title: "Echoes of the Ley",
              text: "A soothing pulse of ley-energy restores +12 MP as you pocket Runed Shards, Shadow Essence, and minted silver.",
              onEnter: { healMp: 12, items: ["runed_shards", "shadow_essence"], gold: gp },
              ending: { type: "true", title: "Attuned the Waystone Clearing", xp: Math.round(xp * 1.3), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Whispering Waystone Clearing",
              title: "Quiet Monoliths",
              text: "The low thrumming fades behind you as you step back onto the misty moorland trail.",
              ending: { type: "true", title: "Left the Ley-Obelisk", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_abbey_crossroads: {
      id: "scene_abbey_crossroads",
      tileId: "outskirts_abbey_crossroads",
      icon: "🔔",
      label: "Fallen Abbey Bell",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(17, Math.round(17 + lv * 4.3));
        const ac = Math.min(18, 11 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(35 + lv * 15);
        const gp = Math.round(28 + lv * 10);
        return {
          id: "_wilderness_encounter",
          title: "The Sunken Bell-Vault",
          subtitle: "Old Abbey Ruined Crossroads • Unique Tile Scene",
          difficulty: "Hard",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_abbey_crossroads",
          totalPages: 4,
          pages: {
            1: {
              zone: "Old Abbey Ruined Crossroads",
              title: "Beneath the Cracked Bronze Bell",
              safeRetreat: true,
              text: "Half-buried in ivy beside the ruined abbey crossroads lies a massive cracked bronze bell. Through a gap beneath its rim glints an iron-bound reliquary—and the dry rattle of an Abbey Bone-Warden stirring in the weeds!",
              choices: [
                {
                  t: "Pick the reliquary clasp quietly through the bell-gap without ringing the bronze.",
                  badge: `Lockpicking / Detect Traps DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Lockpicking", dc, pass: 3, fail: 2,
                    passMsg: "The rusted latch clicks open silently! You slide the silver offerings free without waking the dead.",
                    failMsg: "Your pick slips against the bronze rim—a hollow toll wakes the Abbey Bone-Warden!"
                  }
                },
                { t: "Heave the bell aside and put the Abbey Bone-Warden to final rest!", to: 2 },
                { t: "Leave the silent bell to the ivy and step back onto the cobblestones.", to: 4 }
              ]
            },
            2: {
              zone: "Old Abbey Ruined Crossroads",
              title: "Abbey Bone-Warden",
              text: "Clad in rusted chainmail beneath a tattered habit, the Abbey Bone-Warden raises a notched iron mace!",
              enemy: {
                name: "Abbey Bone-Warden",
                desc: "An undying bell-keeper bound to the ruined moorland abbey.",
                hp, ac, atk, dmg, undead: true, resist: ["necrotic"], vuln: ["radiant"],
                xp: Math.round(xp * 1.35), gold: gp, items: ["bone_dust"], flee: 4
              },
              choices: [{ t: "Open the iron reliquary beneath the fallen bell!", to: 3 }]
            },
            3: {
              zone: "Old Abbey Ruined Crossroads",
              title: "Reliquary of the Old Abbey",
              text: "Inside the velvet-lined coffer rest sacred silver coins, Bone Dust, Obsidian Dust, and a sealed Health Potion.",
              onEnter: { items: ["bone_dust", "obsidian_dust", "health_potion"], gold: gp },
              ending: { type: "true", title: "Opened the Bell-Vault", xp: Math.round(xp * 1.3), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Old Abbey Ruined Crossroads",
              title: "Silent Archway",
              text: "Wind sighs through the ivy-draped arches as you step back onto the crossroads.",
              ending: { type: "true", title: "Left the Abbey Bell", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_saltfang_cove: {
      id: "scene_saltfang_cove",
      tileId: "outskirts_saltfang_cove",
      icon: "⚓",
      label: "Driftwood Tide-Cache",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(16, Math.round(16 + lv * 4.2));
        const ac = Math.min(18, 11 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(34 + lv * 15);
        const gp = Math.round(28 + lv * 10);
        return {
          id: "_wilderness_encounter",
          title: "The Smuggler's Tide-Cache",
          subtitle: "Saltfang Cliffside Trail • Unique Tile Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_saltfang_cove",
          totalPages: 4,
          pages: {
            1: {
              zone: "Saltfang Cliffside Trail",
              title: "Barnacles & Ruby Sea Silver",
              safeRetreat: true,
              text: "Tucked beneath a bleached driftwood beam beside the foaming Ruby Sea tide-pool sits a tar-sealed smuggler's sea-chest! Foam hisses as an armored Reef-Stalker Matriarch clacks its jagged pincers over the lock.",
              choices: [
                { t: "Wade into the shallow surf and battle the Reef-Stalker Matriarch!", to: 2 },
                {
                  t: "Time the surging wave to haul the tar-sealed chest up onto the cobbles with a rope hook.",
                  badge: `Athletics / Perception DC ${dc}`,
                  check: {
                    stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                    passMsg: "One clean heave rides the swell—you yank the smuggler's chest right out of the beast's reach!",
                    failMsg: "Salt spray blinds your grip as the Reef-Stalker lunges onto the rocks!"
                  }
                },
                { t: "Back away from the slippery tide-pool and return to the cliff path.", to: 4 }
              ]
            },
            2: {
              zone: "Saltfang Cliffside Trail",
              title: "Reef-Stalker Matriarch",
              text: "Chitin gleaming with sea-spray, the Reef-Stalker Matriarch snaps its barnacle-crusted claws!",
              enemy: {
                name: "Reef-Stalker Matriarch",
                desc: "A giant armored tide-pool predator nesting beside smuggler wreckage.",
                hp, ac, atk, dmg, resist: ["cold"], vuln: ["lightning"],
                xp: Math.round(xp * 1.35), gold: gp, items: ["sea_salt"], flee: 4
              },
              choices: [{ t: "Crack the tar seal on the smuggler's sea-chest!", to: 3 }]
            },
            3: {
              zone: "Saltfang Cliffside Trail",
              title: "Ruby Sea Contraband",
              text: "Inside the waterproof chest gleam trade-coins from distant Ruby Sea ports, Sea Salt, and Frost Essence.",
              onEnter: { items: ["sea_salt", "frost_essence"], gold: gp },
              ending: { type: "true", title: "Claimed the Tide-Cache", xp: Math.round(xp * 1.3), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Saltfang Cliffside Trail",
              title: "Salt-Spray Trail",
              text: "Gulls wheel overhead as you step back onto the dry cliffside cobblestones.",
              ending: { type: "true", title: "Left the Tide-Pool", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_watchtower_ridge: {
      id: "scene_watchtower_ridge",
      tileId: "outskirts_watchtower_ridge",
      icon: "🔥",
      label: "Ruined Signal-Brazier",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(16, Math.round(16 + lv * 4.2));
        const ac = Math.min(18, 10 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(34 + lv * 15);
        const gp = Math.round(26 + lv * 9);
        return {
          id: "_wilderness_encounter",
          title: "The Watchtower Signal-Cache",
          subtitle: "Sunken Watchtower Pass • Unique Tile Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_watchtower_ridge",
          totalPages: 4,
          pages: {
            1: {
              zone: "Sunken Watchtower Pass",
              title: "The Crumbling Parapet",
              safeRetreat: true,
              text: "Inside the circular granite ruins of Sunken Watchtower Pass, a rusted iron signal-brazier hides a garrison pay-box beneath its ash-tray—but a keen-eyed Highland Harpy Scout perches on the broken battlements above!",
              choices: [
                {
                  t: "Slip behind the fallen masonry while the harpy scans the valley below.",
                  badge: `Stealth / Perception DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Stealth", dc, pass: 3, fail: 2,
                    passMsg: "Keeping low in the granite shadow, you lift the garrison pay-box cleanly before she notices!",
                    failMsg: "Loose gravel clatters—the Highland Harpy Scout shrieks and dives from the battlements!"
                  }
                },
                { t: "Stand in the open courtyard and drive the Highland Harpy from the ridge!", to: 2 },
                { t: "Leave the ruined battlements undisturbed and step back onto the pass.", to: 4 }
              ]
            },
            2: {
              zone: "Sunken Watchtower Pass",
              title: "Highland Harpy Scout",
              text: "Talons flashing in the highland wind, the Harpy Scout swoops down across the ruined tower!",
              enemy: {
                name: "Highland Harpy Scout",
                desc: "A swift cliff-nesting raider watching the borderland ridge pass.",
                hp, ac, atk, dmg, vuln: ["lightning"],
                xp: Math.round(xp * 1.35), gold: gp, items: ["iron_ore"], flee: 4
              },
              choices: [{ t: "Pull the garrison pay-box from beneath the signal-brazier!", to: 3 }]
            },
            3: {
              zone: "Sunken Watchtower Pass",
              title: "Old Garrison Pay-Box",
              text: "Inside the iron box you find tarnished watch-silver, Iron Ore, Alchemical Oil, and a weathered frontier map note.",
              onEnter: { items: ["iron_ore", "alchemical_oil"], gold: gp },
              ending: { type: "true", title: "Recovered the Garrison Cache", xp: Math.round(xp * 1.3), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Sunken Watchtower Pass",
              title: "Windy Pass",
              text: "Highland wind whistles through the broken stones as you return to the ridge trail.",
              ending: { type: "true", title: "Left the Watchtower Brazier", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    }
  };

  function buildTileSceneEncounter(sceneId, lv = 1) {
    const entry = TILE_SCENES[sceneId];
    if (!entry || typeof entry.build !== "function") return null;
    return entry.build(Math.max(1, Number(lv) || 1));
  }

  window.OAKHAVEN.worldMap = {
    BIOMES,
    TILES,
    BY_ID,
    BY_COORD,
    TILE_SCENES,
    getNeighbor,
    inferQuestBiome,
    renderPixelWorldMap,
    buildTileSceneEncounter
  };
})();
