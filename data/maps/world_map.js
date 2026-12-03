/* ============================================================
   CHRONICLES OF OAKHAVEN — LIVING WORLD MAP & BIOME GRAPH
   Coordinate-based frontier grid centered on Oakhaven (0, 0).
   Each tile corresponds to a walkable Outskirts map (or settlement)
   with cardinal neighbors, biome classification, and optional landmarks.
   Expanded tile-by-tile by Phase 5 World Map Tile Generation.
   ============================================================ */
(() => {
  "use strict";
  window.OAKHAVEN = window.OAKHAVEN || {};

  const BIOMES = {
    town:      { id: "town",      name: "Oakhaven Haven",       icon: "🏘️", dirHint: "Home Settlement",           color: "#d97706" },
    thornwood: { id: "thornwood", name: "Thornwood Wilds",      icon: "🌲", dirHint: "West of Oakhaven",          color: "#15803d" },
    ruins:     { id: "ruins",     name: "Old Abbey Moorlands",  icon: "🏚️", dirHint: "North of Oakhaven",         color: "#7e22ce" },
    cliffs:    { id: "cliffs",    name: "Saltfang Coast & Cliffs", icon: "🌊", dirHint: "East of Oakhaven",       color: "#0284c7" }
  };

  // Canonical (x, y) world tiles: North is y-1, South is y+1, West is x-1, East is x+1
  const TILES = [
    {
      id: "oakhaven",
      x: 0, y: 0,
      name: "Oakhaven",
      biome: "town",
      icon: "🏘️",
      img: "images/town_map.jpg",
      alwaysRevealed: true,
      desc: "Your frontier home base — Inn, Market, Forge, Vault, Guildhall, and Temple of the Dawn."
    },
    {
      id: "outskirts",
      x: 0, y: -1,
      name: "Outskirts Trailhead",
      biome: "thornwood",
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
      icon: "🌲",
      img: "images/interiors/outskirts_thornwood_bridge.jpg",
      desc: "A mossy stone bridge spanning a sparkling woodland creek deep in the emerald pines."
    },
    {
      id: "outskirts_amber_hollow",
      x: -2, y: -1,
      name: "Golden Amber Hollow",
      biome: "thornwood",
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
      icon: "🪨",
      img: "images/interiors/outskirts_standing_stones.jpg",
      landmark: { type: "waystone", name: "Ancient Waystone", icon: "🏛️", desc: "A humming rune-ring where you can safely bank carried gold to your Oakhaven Vault." },
      desc: "Ancient moss-draped standing stones glowing with faint blue ley-runes in the twilight mist."
    },
    {
      id: "outskirts_abbey_crossroads",
      x: 0, y: -3,
      name: "Old Abbey Ruined Crossroads",
      biome: "ruins",
      icon: "🏚️",
      img: "images/interiors/outskirts_abbey_crossroads.jpg",
      desc: "Crumbling ivy-draped abbey arches surrounding an ancient cobblestone crossroads in the heather."
    },
    {
      id: "outskirts_saltfang_cove",
      x: 1, y: -1,
      name: "Saltfang Cliffside Trail",
      biome: "cliffs",
      icon: "🌊",
      img: "images/interiors/outskirts_saltfang_cove.jpg",
      desc: "Wind-swept coastal cobblestones overlooking foaming turquoise surf, tide-pools, and driftwood."
    },
    {
      id: "outskirts_watchtower_ridge",
      x: 1, y: -2,
      name: "Sunken Watchtower Pass",
      biome: "cliffs",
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

  window.OAKHAVEN.worldMap = {
    BIOMES,
    TILES,
    BY_ID,
    BY_COORD,
    getNeighbor,
    inferQuestBiome
  };
})();
