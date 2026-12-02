/* ============================================================
   CHRONICLES OF OAKHAVEN — WALKABLE TOWN INTERIOR MAPS & LIVING NPCs
   Replaces static town menus with walkable 18x12 top-down interior
   maps for all 8 Oakhaven locations, complete with patrolling
   merchants, wandering townsfolk/customers, speech bubbles, and
   walk-up / click-to-talk NPC interactions.
   ============================================================ */
(function (global) {
  "use strict";

  const COLS = 18;
  const ROWS = 12;

  // Helper to build an 18x12 walkable grid from 12 strings:
  // '#' = impassable wall/prop/stall, '.' = walkable floor, 'E' = exit door to Oakhaven
  const INTERIOR_DEFS = {
    market: {
      id: "market",
      name: "Oakhaven Market Courtyard",
      icon: "⚖️",
      floorStyle: "cobble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#......#..#......#",
        "#..##..#..#..##..#",
        "#..##........##..#",
        "#................#",
        "#.......##.......#",
        "#.......##....##.#",
        "#.............##.#",
        "#................#",
        "#..#..........#..#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "stall", x: 1, y: 1, w: 6, h: 3, awning: "#b91c1c", stripe: "#fef3c7", label: "IRONCLAD ARMORY", icon: "⚔️" },
        { type: "stall", x: 11, y: 1, w: 6, h: 3, awning: "#047857", stripe: "#d1fae5", label: "BRAMBLE'S APOTHECARY", icon: "🧪" },
        { type: "stall", x: 13, y: 5, w: 4, h: 4, awning: "#6d28d9", stripe: "#ede9fe", label: "STARWEAVER'S CURIOS", icon: "🔮" },
        { type: "well", x: 8, y: 5, w: 2, h: 2 },
        { type: "crate", x: 3, y: 9 },
        { type: "crate", x: 14, y: 9 }
      ],
      npcs: [
        {
          id: "npc_borin",
          name: "Master Smith Borin",
          role: "Ironclad Armory",
          icon: "⚒️",
          color: "#dc2626",
          accent: "#fca5a5",
          waypoints: [{ x: 2, y: 4 }, { x: 4, y: 4 }, { x: 5, y: 4 }, { x: 1, y: 3 }],
          barks: ["Fine steel, forged in Oakhaven!", "Need armor that holds?", "Step up to the forge-stall!"],
          action: { type: "market", shop: "armory" }
        },
        {
          id: "npc_miri",
          name: "Herbalist Miri Bramble",
          role: "Bramble's Apothecary",
          icon: "🧪",
          color: "#059669",
          accent: "#6ee7b7",
          waypoints: [{ x: 12, y: 4 }, { x: 14, y: 4 }, { x: 15, y: 4 }, { x: 11, y: 3 }],
          barks: ["Fresh draughts & antidotes!", "Don't leave town without potions!", "Wild Thornwood herbs just arrived!"],
          action: { type: "market", shop: "apothecary" }
        },
        {
          id: "npc_orin",
          name: "Arcanist Orin Starweaver",
          role: "Starweaver's Curios",
          icon: "🔮",
          color: "#7c3aed",
          accent: "#c4b5fd",
          waypoints: [{ x: 12, y: 6 }, { x: 12, y: 7 }, { x: 12, y: 8 }, { x: 14, y: 8 }],
          barks: ["Relics of fallen spires!", "Careful—that amulet hums!", "Rare arcane curiosities!"],
          action: { type: "market", shop: "curios" }
        }
      ],
      wanderers: [
        { name: "Town Baker", icon: "🥖", color: "#a16207", stops: [{ x: 3, y: 5 }, { x: 13, y: 5 }, { x: 7, y: 8 }, { x: 11, y: 7 }], barks: ["Two health draughts, please!", "Fine blade there, Borin!", "What a lively morning!"] },
        { name: "Caravan Guard", icon: "🛡️", color: "#475569", stops: [{ x: 5, y: 5 }, { x: 11, y: 6 }, { x: 10, y: 9 }, { x: 2, y: 7 }], barks: ["Need a tougher shield.", "Heard wolves on the trail.", "Got any alchemist bombs?"] },
        { name: "Village Herbalist", icon: "🌿", color: "#15803d", stops: [{ x: 14, y: 5 }, { x: 11, y: 8 }, { x: 6, y: 6 }, { x: 4, y: 8 }], barks: ["Lovely glowcap spores!", "Any moonstone trinkets?", "Good day, Miri!"] },
        { name: "Young Scribe", icon: "📜", color: "#1d4ed8", stops: [{ x: 11, y: 7 }, { x: 4, y: 5 }, { x: 10, y: 4 }, { x: 6, y: 9 }], barks: ["Fascinating rune-work!", "Are those from the Spire?", "Just browsing today!"] }
      ]
    },

    tavern: {
      id: "tavern",
      name: "The Rusty Flagon Tavern",
      icon: "🍺",
      floorStyle: "wood",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#..############..#",
        "#................#",
        "#................#",
        "#..##........##..#",
        "#..##........##..#",
        "#................#",
        "#..##........##..#",
        "#..##........##..#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "hearth", x: 1, y: 0, w: 3, h: 1 },
        { type: "bar", x: 3, y: 1, w: 12, h: 1, label: "THE RUSTY FLAGON BAR" },
        { type: "table", x: 3, y: 4, w: 2, h: 2 },
        { type: "table", x: 13, y: 4, w: 2, h: 2 },
        { type: "table", x: 3, y: 7, w: 2, h: 2 },
        { type: "table", x: 13, y: 7, w: 2, h: 2 },
        { type: "rug", x: 7, y: 4, w: 4, h: 5, color: "#7f1d1d" }
      ],
      npcs: [
        {
          id: "npc_innkeeper",
          name: "Innkeeper Barnaby",
          role: "Rest, Meals & Ale",
          icon: "🍺",
          color: "#d97706",
          accent: "#fde68a",
          waypoints: [{ x: 5, y: 2 }, { x: 8, y: 2 }, { x: 11, y: 2 }, { x: 9, y: 2 }],
          barks: ["Warm beds upstairs!", "Pull up a stool, hero!", "Fresh stew by the hearth!"],
          action: { type: "tavern", mode: "inn" }
        }
      ],
      patronSlots: [
        { x: 5, y: 5 },
        { x: 12, y: 5 },
        { x: 5, y: 8 },
        { x: 12, y: 8 }
      ],
      wanderers: [
        { name: "Tavern Server", icon: "🍻", color: "#b45309", stops: [{ x: 8, y: 3 }, { x: 6, y: 5 }, { x: 11, y: 5 }, { x: 11, y: 8 }, { x: 6, y: 8 }], barks: ["Hot ale coming through!", "Another round?", "Careful, fresh from the keg!"] },
        { name: "Wandering Bard", icon: "🎻", color: "#9333ea", stops: [{ x: 2, y: 3 }, { x: 8, y: 6 }, { x: 15, y: 3 }, { x: 9, y: 9 }], barks: ["♪ A ballad of Oakhaven... ♪", "Any tales from the wilds?", "♪ Raise your flagons high! ♪"] }
      ]
    },

    forge: {
      id: "forge",
      name: "Forge & Arcane Workbench",
      icon: "⚒️",
      floorStyle: "stone",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#..###......###..#",
        "#................#",
        "#...##......##...#",
        "#...##......##...#",
        "#................#",
        "#................#",
        "#..##........##..#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "furnace", x: 3, y: 1, w: 3, h: 1, label: "MASTER FURNACE" },
        { type: "anvil", x: 4, y: 3, w: 2, h: 2, label: "FORGE ANVIL" },
        { type: "workbench", x: 12, y: 3, w: 2, h: 2, label: "ARCANE BENCH" },
        { type: "furnace", x: 12, y: 1, w: 3, h: 1, label: "RUNE KILN" },
        { type: "crate", x: 3, y: 7 },
        { type: "crate", x: 4, y: 7 },
        { type: "crate", x: 13, y: 7 },
        { type: "crate", x: 14, y: 7 }
      ],
      npcs: [
        {
          id: "npc_forgemaster",
          name: "Master Artificer Haldor",
          role: "Forge Weapons & Armor",
          icon: "⚒️",
          color: "#ea580c",
          accent: "#fed7aa",
          waypoints: [{ x: 6, y: 4 }, { x: 4, y: 5 }, { x: 3, y: 4 }, { x: 6, y: 3 }],
          barks: ["Bring me iron & schematics!", "The coals are white-hot!", "Let's forge a legend!"],
          action: { type: "forge", cat: "all" }
        },
        {
          id: "npc_enchanter",
          name: "Runesmith Elara",
          role: "Arcane Workbench & Alchemy",
          icon: "✨",
          color: "#2563eb",
          accent: "#93c5fd",
          waypoints: [{ x: 11, y: 4 }, { x: 13, y: 5 }, { x: 14, y: 4 }, { x: 11, y: 3 }],
          barks: ["Runed shards ready to bind!", "Brew potions & arcane relics!", "Mind the glowing runes!"],
          action: { type: "forge", cat: "consumable" }
        }
      ],
      wanderers: [
        { name: "Forge Apprentice", icon: "🔥", color: "#9a3412", stops: [{ x: 5, y: 6 }, { x: 8, y: 3 }, { x: 10, y: 6 }, { x: 7, y: 8 }], barks: ["Hauling fresh iron ore!", "Pumping the bellows!", "Watch the sparks!"] }
      ]
    },

    guild: {
      id: "guild",
      name: "Adventurer's Guildhall",
      icon: "⚔️",
      floorStyle: "timber",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#..###......###..#",
        "#................#",
        "#..##........##..#",
        "#..##...##...##..#",
        "#.......##.......#",
        "#................#",
        "#..#..........#..#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "rug", x: 7, y: 2, w: 4, h: 9, color: "#991b1b" },
        { type: "table", x: 8, y: 4, w: 2, h: 2, label: "WAR TABLE" },
        { type: "bookshelf", x: 13, y: 3, w: 2, h: 2, label: "ARCANE ARCHIVE" },
        { type: "dummy", x: 3, y: 3, w: 2, h: 2, label: "TRAINING YARD" },
        { type: "bookshelf", x: 3, y: 1, w: 3, h: 1 },
        { type: "bookshelf", x: 12, y: 1, w: 3, h: 1 }
      ],
      npcs: [
        {
          id: "npc_guildmaster",
          name: "Guildmaster Varek",
          role: "Skills, Stats & Subclasses",
          icon: "⚔️",
          color: "#b91c1c",
          accent: "#fca5a5",
          waypoints: [{ x: 6, y: 4 }, { x: 6, y: 5 }, { x: 8, y: 6 }, { x: 5, y: 3 }],
          barks: ["Ready to sharpen your edge?", "Choose your subclass wisely!", "Train hard, survive longer!"],
          action: { type: "guild", focus: "training" }
        },
        {
          id: "npc_archivist",
          name: "Archivist Seraphina",
          role: "Spellbook & Arcane Study",
          icon: "📖",
          color: "#4f46e5",
          accent: "#c7d2fe",
          waypoints: [{ x: 12, y: 4 }, { x: 12, y: 5 }, { x: 11, y: 3 }, { x: 13, y: 6 }],
          barks: ["Prepare your combat spells!", "New scrolls to study?", "Knowledge is the sharpest blade."],
          action: { type: "guild", focus: "spells" }
        }
      ],
      wanderers: [
        { name: "Veteran Ranger", icon: "🏹", color: "#15803d", stops: [{ x: 5, y: 6 }, { x: 10, y: 6 }, { x: 5, y: 8 }, { x: 12, y: 8 }], barks: ["Studying the frontier map.", "Good form at the dummy!", "Safe travels, friend."] },
        { name: "Guild Squire", icon: "🛡️", color: "#64748b", stops: [{ x: 4, y: 6 }, { x: 7, y: 8 }, { x: 11, y: 7 }, { x: 9, y: 2 }], barks: ["Polishing the shields!", "Hoping to earn my crest!", "Guildmaster is watching!"] }
      ]
    },

    stash: {
      id: "stash",
      name: "Oakhaven Vault",
      icon: "🔐",
      floorStyle: "marble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#......####......#",
        "#................#",
        "#...##########...#",
        "#................#",
        "#..#..........#..#",
        "#................#",
        "#..#..........#..#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "vaultdoor", x: 7, y: 1, w: 4, h: 1, label: "IRON VAULT" },
        { type: "bar", x: 4, y: 3, w: 10, h: 1, label: "VAULT TELLER COUNTER" },
        { type: "rug", x: 7, y: 4, w: 4, h: 7, color: "#065f46" },
        { type: "pillar", x: 3, y: 5 },
        { type: "pillar", x: 14, y: 5 },
        { type: "pillar", x: 3, y: 7 },
        { type: "pillar", x: 14, y: 7 }
      ],
      npcs: [
        {
          id: "npc_steward",
          name: "Vault Steward Gareth",
          role: "Gold Vault & Stash Tabs",
          icon: "🔐",
          color: "#059669",
          accent: "#6ee7b7",
          waypoints: [{ x: 7, y: 4 }, { x: 9, y: 4 }, { x: 10, y: 4 }, { x: 8, y: 4 }],
          barks: ["Your treasures are secure.", "Deposit gold before venturing out!", "Unlock extra stash tabs anytime."],
          action: { type: "stash" }
        }
      ],
      wanderers: [
        { name: "Vault Guard", icon: "🛡️", color: "#334155", stops: [{ x: 5, y: 5 }, { x: 5, y: 8 }, { x: 12, y: 8 }, { x: 12, y: 5 }], barks: ["All seals intact.", "Move along, citizen.", "Ironclad security."] }
      ]
    },

    temple: {
      id: "temple",
      name: "Temple of the Dawn",
      icon: "☀️",
      floorStyle: "sanctuary",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#......####......#",
        "#................#",
        "#..#..........#..#",
        "#.......##.......#",
        "#..#..........#..#",
        "#................#",
        "#..#..........#..#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "altar", x: 7, y: 1, w: 4, h: 1, label: "ALTAR OF DAWN" },
        { type: "rug", x: 7, y: 2, w: 4, h: 9, color: "#b45309" },
        { type: "font", x: 8, y: 4, w: 2, h: 1, label: "HEALING FONT" },
        { type: "pillar", x: 3, y: 3 },
        { type: "pillar", x: 14, y: 3 },
        { type: "pillar", x: 3, y: 5 },
        { type: "pillar", x: 14, y: 5 },
        { type: "pillar", x: 3, y: 7 },
        { type: "pillar", x: 14, y: 7 }
      ],
      npcs: [
        {
          id: "npc_cleric",
          name: "High Cleric Aurelia",
          role: "Healing & Dawn Blessings",
          icon: "☀️",
          color: "#eab308",
          accent: "#fef08a",
          waypoints: [{ x: 8, y: 2 }, { x: 9, y: 2 }, { x: 7, y: 2 }, { x: 8, y: 3 }],
          barks: ["May the Dawn mend your wounds.", "Seek a blessing before battle.", "Peace be upon you, traveler."],
          action: { type: "temple" }
        }
      ],
      wanderers: [
        { name: "Dawn Acolyte", icon: "🕯️", color: "#ca8a04", stops: [{ x: 5, y: 4 }, { x: 5, y: 8 }, { x: 12, y: 8 }, { x: 12, y: 4 }], barks: ["Lighting the morning tapers.", "Dawn's light guides us.", "Blessings on your journey."] }
      ]
    },

    square: {
      id: "square",
      name: "Town Square & Quest Board",
      icon: "🏛️",
      floorStyle: "cobble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#......####......#",
        "#................#",
        "#................#",
        "#.......##.......#",
        "#.......##.......#",
        "#................#",
        "#..#..........#..#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "board", x: 7, y: 1, w: 4, h: 1, label: "QUEST NOTICE BOARD" },
        { type: "oak", x: 8, y: 4, w: 2, h: 2, label: "GREAT OAK" },
        { type: "crate", x: 3, y: 7 },
        { type: "crate", x: 14, y: 7 }
      ],
      npcs: [
        {
          id: "npc_questboard",
          name: "Oakhaven Quest Board",
          role: "Active Quests & Bounties",
          icon: "📜",
          color: "#d97706",
          accent: "#fde68a",
          waypoints: [{ x: 8, y: 2 }],
          barks: ["Fresh bounties posted!", "Check your active leads!"],
          action: { type: "square" }
        },
        {
          id: "npc_crier",
          name: "Town Crier Aldous",
          role: "Town News & Leads",
          icon: "📣",
          color: "#2563eb",
          accent: "#bfdbfe",
          waypoints: [{ x: 6, y: 4 }, { x: 6, y: 6 }, { x: 11, y: 6 }, { x: 11, y: 4 }],
          barks: ["Hear ye! New quests posted!", "Visit the Tavern for rumors!", "Oakhaven stands strong!"],
          action: { type: "square" }
        }
      ],
      wanderers: [
        { name: "Townsfolk", icon: "🧑", color: "#57534e", stops: [{ x: 4, y: 3 }, { x: 13, y: 3 }, { x: 12, y: 8 }, { x: 5, y: 8 }], barks: ["Fine shade under the Oak.", "Did you see the new bounty?", "Good morning!"] },
        { name: "Watchman", icon: "⚔️", color: "#475569", stops: [{ x: 3, y: 5 }, { x: 14, y: 5 }, { x: 10, y: 9 }, { x: 7, y: 9 }], barks: ["All quiet on the Square.", "Keep your blade sharp.", "Greetings, adventurer."] }
      ]
    },

    outskirts: {
      id: "outskirts",
      name: "Oakhaven Outskirts Trailhead",
      icon: "🌲",
      floorStyle: "grass",
      spawn: { x: 8, y: 10 },
      grid: [
        "#######....#######",
        "###............###",
        "##..............##",
        "#................#",
        "..................#",
        "..................",
        "#................#",
        "##..............##",
        "###............###",
        "####..........####",
        "#####........#####",
        "########EE########"
      ],
      props: [
        { type: "signpost", x: 8, y: 5, w: 2, h: 1, label: "CROSSROADS" }
      ],
      npcs: [
        {
          id: "npc_thornwood",
          name: "Ranger Kaelen",
          role: "🌲 Thornwood Wilds (3–6 Enc.)",
          icon: "🌲",
          color: "#15803d",
          accent: "#86efac",
          waypoints: [{ x: 2, y: 4 }, { x: 3, y: 5 }, { x: 2, y: 6 }],
          barks: ["Thornwood trails are rich in spores!", "Ready for a forest expedition?"],
          action: { type: "outskirts", zoneId: "thornwood" }
        },
        {
          id: "npc_cliffs",
          name: "Watchman Corvus",
          role: "🌊 Saltfang Coast (3–6 Enc.)",
          icon: "🌊",
          color: "#0284c7",
          accent: "#7dd3fc",
          waypoints: [{ x: 15, y: 4 }, { x: 14, y: 5 }, { x: 15, y: 6 }],
          barks: ["Tide's low along Saltfang Cliffs!", "Sea salt & hidden coves await!"],
          action: { type: "outskirts", zoneId: "cliffs" }
        },
        {
          id: "npc_ruins",
          name: "Lantern Warden Mira",
          role: "🏚️ Old Abbey Moorlands (3–6 Enc.)",
          icon: "🏚️",
          color: "#7e22ce",
          accent: "#d8b4fe",
          waypoints: [{ x: 8, y: 2 }, { x: 9, y: 2 }, { x: 10, y: 2 }],
          barks: ["Fog's thick on the Moorlands.", "Ancient crypts lie north!"],
          action: { type: "outskirts", zoneId: "ruins" }
        },
        {
          id: "npc_signpost",
          name: "Frontier Trail Map",
          role: "Choose Any Expedition",
          icon: "🧭",
          color: "#d97706",
          accent: "#fde68a",
          waypoints: [{ x: 8, y: 6 }],
          barks: ["Pick a trail or wander random!"],
          action: { type: "outskirts" }
        }
      ],
      wanderers: [
        { name: "Frontier Scout", icon: "🏹", color: "#3f6212", stops: [{ x: 5, y: 4 }, { x: 12, y: 4 }, { x: 11, y: 8 }, { x: 6, y: 8 }], barks: ["Spotted fresh tracks north!", "Keep a torch handy.", "Watch the treeline!"] }
      ]
    }
  };

  // Fix row 4 of outskirts to be exact 18 chars
  INTERIOR_DEFS.outskirts.grid[4] = "..................";

  const Interiors = {
    COLS,
    ROWS,
    active: false,
    locationId: null,
    def: null,
    hero: { x: 8, y: 10, rx: 8, ry: 10 },
    walkQueue: [],
    walkTimer: null,
    targetNpcId: null,
    lastInteractedNpcId: null,
    hoverNpcId: null,
    npcs: [],
    wanderers: [],
    lastTickTs: 0,
    hooks: null, // { onExit, onInteract, getHeroToken, getTavernPatrons, sfx, isBlocked }

    init(hooks) {
      this.hooks = hooks || {};
    },

    enter(locationId) {
      const def = INTERIOR_DEFS[locationId];
      if (!def) return false;
      this.stopWalk();
      this.active = true;
      this.locationId = locationId;
      this.def = def;
      this.hero = { x: def.spawn.x, y: def.spawn.y, rx: def.spawn.x, ry: def.spawn.y };
      this.targetNpcId = null;
      this.lastInteractedNpcId = null;
      this.hoverNpcId = null;
      this.lastTickTs = performance.now();

      // Clone interactive NPCs
      const now = performance.now();
      this.npcs = (def.npcs || []).map((n, i) => {
        const start = (n.waypoints && n.waypoints[0]) || { x: 8, y: 5 };
        return {
          ...n,
          x: start.x,
          y: start.y,
          wpIdx: 0,
          speed: 1.45, // tiles per second
          pauseUntil: now + 1200 + i * 700,
          speech: "",
          speechUntil: 0,
          hasLead: false
        };
      });

      // If entering the Tavern, also spawn live Tavern Patrons as interactive NPC tokens!
      if (locationId === "tavern" && this.hooks?.getTavernPatrons) {
        const patrons = this.hooks.getTavernPatrons() || [];
        const slots = def.patronSlots || [];
        patrons.slice(0, slots.length).forEach((p, idx) => {
          const pos = slots[idx];
          this.npcs.push({
            id: `patron_${p.id}`,
            name: p.name,
            role: p.role || "Tavern Patron",
            icon: p.icon || "🗣️",
            color: p.hasNewLead ? "#d97706" : "#64748b",
            accent: p.hasNewLead ? "#fde047" : "#cbd5e1",
            x: pos.x,
            y: pos.y,
            waypoints: [{ x: pos.x, y: pos.y }],
            wpIdx: 0,
            speed: 0,
            pauseUntil: Infinity,
            speech: p.hasNewLead ? "Psst! Got a lead for you!" : "",
            speechUntil: p.hasNewLead ? now + 5000 : 0,
            barks: p.hasNewLead ? ["Have you heard the rumor?", "Step closer, adventurer!"] : ["Cheers, hero!", "Fine ale tonight."],
            hasLead: !!p.hasNewLead,
            action: { type: "tavern", patronId: p.id }
          });
        });
      }

      // Clone wandering townsfolk/customers
      this.wanderers = (def.wanderers || []).map((w, i) => {
        const start = w.stops[i % w.stops.length] || { x: 8, y: 7 };
        return {
          ...w,
          x: start.x,
          y: start.y,
          stopIdx: i % w.stops.length,
          speed: 1.65 + (i % 3) * 0.2,
          pauseUntil: now + 900 + i * 650,
          speech: "",
          speechUntil: 0
        };
      });

      return true;
    },

    exit() {
      const prevId = this.locationId;
      this.stopWalk();
      this.active = false;
      this.locationId = null;
      this.def = null;
      this.npcs = [];
      this.wanderers = [];
      this.targetNpcId = null;
      this.lastInteractedNpcId = null;
      if (this.hooks?.onExit) this.hooks.onExit(prevId);
    },

    isWalkable(x, y) {
      if (!this.def || x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
      const row = this.def.grid[y];
      if (!row || x >= row.length) return false;
      return row[x] !== "#";
    },

    isExit(x, y) {
      if (!this.def || x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
      return this.def.grid[y]?.[x] === "E";
    },

    stopWalk() {
      this.walkQueue = [];
      this.targetNpcId = null;
      if (this.walkTimer) {
        clearTimeout(this.walkTimer);
        this.walkTimer = null;
      }
    },

    findPath(sx, sy, tx, ty) {
      if (!this.isWalkable(tx, ty)) return [];
      if (sx === tx && sy === ty) return [];
      const vis = new Set([`${sx},${sy}`]);
      const q = [[sx, sy, []]];
      const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
      while (q.length) {
        const [cx, cy, path] = q.shift();
        for (const [dx, dy] of dirs) {
          const nx = cx + dx, ny = cy + dy;
          const k = `${nx},${ny}`;
          if (!this.isWalkable(nx, ny) || vis.has(k)) continue;
          const next = [...path, { dx, dy }];
          if (nx === tx && ny === ty) return next;
          vis.add(k);
          q.push([nx, ny, next]);
        }
      }
      return [];
    },

    findNearestWalkableTo(x, y) {
      const rx = Math.round(x), ry = Math.round(y);
      if (this.isWalkable(rx, ry)) return { x: rx, y: ry };
      const candidates = [
        { x: rx, y: ry + 1 }, { x: rx, y: ry - 1 },
        { x: rx - 1, y: ry }, { x: rx + 1, y: ry },
        { x: rx - 1, y: ry + 1 }, { x: rx + 1, y: ry + 1 },
        { x: rx - 1, y: ry - 1 }, { x: rx + 1, y: ry - 1 }
      ];
      let best = null, bestD = Infinity;
      for (const c of candidates) {
        if (!this.isWalkable(c.x, c.y)) continue;
        const d = Math.hypot(c.x - this.hero.x, c.y - this.hero.y);
        if (d < bestD) { bestD = d; best = c; }
      }
      return best;
    },

    findNpcAtPixel(px, py, w, h) {
      const cw = w / COLS, ch = h / ROWS;
      const hitR = Math.min(cw, ch) * 0.72;
      for (const npc of this.npcs) {
        const nx = (npc.x + 0.5) * cw;
        const ny = (npc.y + 0.5) * ch;
        if (Math.hypot(px - nx, py - ny) <= hitR) return npc;
      }
      return null;
    },

    handleHover(clientX, clientY, rect) {
      if (!this.active) return false;
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const npc = this.findNpcAtPixel(px, py, rect.width, rect.height);
      this.hoverNpcId = npc ? npc.id : null;
      return !!npc;
    },

    handleClick(clientX, clientY, rect) {
      if (!this.active || (this.hooks?.isBlocked && this.hooks.isBlocked())) return;
      this.stopWalk();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const npc = this.findNpcAtPixel(px, py, rect.width, rect.height);
      if (npc) {
        // Already adjacent? Interact immediately!
        if (Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= 1.55) {
          this.triggerNpc(npc);
          return;
        }
        const dest = this.findNearestWalkableTo(npc.x, npc.y);
        if (dest) {
          const path = this.findPath(this.hero.x, this.hero.y, dest.x, dest.y);
          if (path.length) {
            this.targetNpcId = npc.id;
            this.walkQueue = path;
            this.stepWalk();
            return;
          }
        }
        // Fallback if standing on same tile
        this.triggerNpc(npc);
        return;
      }

      const tx = Math.floor((px / rect.width) * COLS);
      const ty = Math.floor((py / rect.height) * ROWS);
      if (tx === this.hero.x && ty === this.hero.y) {
        if (this.isExit(tx, ty)) this.exit();
        return;
      }
      const path = this.findPath(this.hero.x, this.hero.y, tx, ty);
      if (path.length) {
        this.lastInteractedNpcId = null;
        this.walkQueue = path;
        this.stepWalk();
      }
    },

    stepWalk() {
      if (!this.active || !this.walkQueue.length || (this.hooks?.isBlocked && this.hooks.isBlocked())) {
        if (this.targetNpcId && !this.walkQueue.length) {
          const npc = this.npcs.find(n => n.id === this.targetNpcId);
          this.targetNpcId = null;
          if (npc) this.triggerNpc(npc);
        }
        this.stopWalk();
        return;
      }
      const step = this.walkQueue.shift();
      const moved = this.moveHero(step.dx, step.dy, true);
      if (!this.active) return; // Exited interior
      if (this.targetNpcId) {
        const target = this.npcs.find(n => n.id === this.targetNpcId);
        if (target && Math.hypot(this.hero.x - target.x, this.hero.y - target.y) <= 1.35) {
          this.stopWalk();
          this.triggerNpc(target);
          return;
        }
      }
      if (moved && this.walkQueue.length && !(this.hooks?.isBlocked && this.hooks.isBlocked())) {
        this.walkTimer = setTimeout(() => this.stepWalk(), 105);
      } else {
        if (this.targetNpcId) {
          const npc = this.npcs.find(n => n.id === this.targetNpcId);
          this.targetNpcId = null;
          if (npc && Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= 1.8) {
            this.triggerNpc(npc);
          }
        }
        this.stopWalk();
      }
    },

    moveHero(dx, dy, fromAutoWalk = false) {
      if (!this.active || (this.hooks?.isBlocked && this.hooks.isBlocked())) return false;
      const nx = this.hero.x + dx;
      const ny = this.hero.y + dy;

      // Check if moving directly toward/onto an interactive NPC!
      const bumpedNpc = this.npcs.find(n => Math.hypot(nx - n.x, ny - n.y) <= 0.85);
      if (bumpedNpc && (!fromAutoWalk || this.targetNpcId === bumpedNpc.id)) {
        this.stopWalk();
        this.triggerNpc(bumpedNpc);
        return false;
      }

      if (!this.isWalkable(nx, ny)) return false;

      this.hero.x = nx;
      this.hero.y = ny;
      if (this.hooks?.sfx) this.hooks.sfx("step");

      // Clear cooldown once hero moves away from previously interacted NPC
      if (this.lastInteractedNpcId) {
        const prev = this.npcs.find(n => n.id === this.lastInteractedNpcId);
        if (!prev || Math.hypot(nx - prev.x, ny - prev.y) > 1.7) {
          this.lastInteractedNpcId = null;
        }
      }

      // Check exit door
      if (this.isExit(nx, ny)) {
        this.exit();
        return true;
      }

      // If walking manually (WASD/Arrows) or strolling near an NPC (within 1.15 tiles), trigger interaction!
      if (!fromAutoWalk) {
        const nearNpc = this.npcs.find(n => n.id !== this.lastInteractedNpcId && Math.hypot(nx - n.x, ny - n.y) <= 1.15);
        if (nearNpc) {
          this.triggerNpc(nearNpc);
        }
      }
      return true;
    },

    interactNearest() {
      if (!this.active) return false;
      let best = null, bestD = 2.0;
      for (const npc of this.npcs) {
        const d = Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y);
        if (d < bestD) { bestD = d; best = npc; }
      }
      if (best) {
        this.triggerNpc(best);
        return true;
      }
      return false;
    },

    triggerNpc(npc) {
      if (!npc || !this.active) return;
      this.lastInteractedNpcId = npc.id;
      const now = performance.now();
      if (npc.barks && npc.barks.length) {
        npc.speech = npc.barks[Math.floor(Math.random() * npc.barks.length)];
        npc.speechUntil = now + 3200;
      }
      if (this.hooks?.onInteract) this.hooks.onInteract(npc);
    },

    updateActors(ts) {
      const dt = Math.min(0.1, Math.max(0.001, (ts - (this.lastTickTs || ts)) / 1000));
      this.lastTickTs = ts;

      // Smooth hero visual interpolation
      const lerp = Math.min(1, dt * 16);
      this.hero.rx += (this.hero.x - this.hero.rx) * lerp;
      this.hero.ry += (this.hero.y - this.hero.ry) * lerp;

      // Update patrolling NPCs around their stalls/stations
      for (const npc of this.npcs) {
        if (!npc.waypoints || npc.waypoints.length <= 1 || npc.speed <= 0) continue;
        // Pause if hero is right next to them or hovering over them
        if (Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= 1.8 || this.hoverNpcId === npc.id) {
          continue;
        }
        if (ts < npc.pauseUntil) continue;
        const target = npc.waypoints[npc.wpIdx % npc.waypoints.length];
        const dx = target.x - npc.x;
        const dy = target.y - npc.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 0.06) {
          npc.x = target.x;
          npc.y = target.y;
          npc.wpIdx = (npc.wpIdx + 1) % npc.waypoints.length;
          npc.pauseUntil = ts + 1800 + Math.random() * 2600;
          // Occasionally bark a greeting when tending their stall
          if (npc.barks && npc.barks.length && Math.random() < 0.35 && ts > npc.speechUntil) {
            npc.speech = npc.barks[Math.floor(Math.random() * npc.barks.length)];
            npc.speechUntil = ts + 2800;
          }
        } else {
          const step = Math.min(dist, npc.speed * dt);
          npc.x += (dx / dist) * step;
          npc.y += (dy / dist) * step;
        }
      }

      // Update wandering townsfolk / customers moving between stalls
      for (const w of this.wanderers) {
        if (!w.stops || !w.stops.length) continue;
        if (ts < w.pauseUntil) continue;
        const target = w.stops[w.stopIdx % w.stops.length];
        const dx = target.x - w.x;
        const dy = target.y - w.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 0.08) {
          w.x = target.x;
          w.y = target.y;
          w.stopIdx = (w.stopIdx + 1) % w.stops.length;
          w.pauseUntil = ts + 2400 + Math.random() * 3200;
          // Chat briefly when pausing by a stall/merchant!
          if (w.barks && w.barks.length && Math.random() < 0.45 && ts > w.speechUntil) {
            w.speech = w.barks[Math.floor(Math.random() * w.barks.length)];
            w.speechUntil = ts + 2600;
            // Make nearby merchant respond occasionally!
            const nearMerch = this.npcs.find(n => Math.hypot(n.x - w.x, n.y - w.y) <= 2.4);
            if (nearMerch && nearMerch.barks?.length && ts > nearMerch.speechUntil) {
              nearMerch.speech = nearMerch.barks[Math.floor(Math.random() * nearMerch.barks.length)];
              nearMerch.speechUntil = ts + 2600;
              nearMerch.pauseUntil = Math.max(nearMerch.pauseUntil, ts + 2200);
            }
          }
        } else {
          const step = Math.min(dist, w.speed * dt);
          w.x += (dx / dist) * step;
          w.y += (dy / dist) * step;
        }
      }
    },

    render(ctx, w, h, ts) {
      if (!this.active || !this.def) return;
      this.updateActors(ts);

      const cw = w / COLS;
      const ch = h / ROWS;
      const pulse = 0.5 + 0.5 * Math.sin(ts / 340);

      // 1. Floor Backdrop by Architectural Style
      this.drawFloor(ctx, w, h, cw, ch, this.def.floorStyle, ts);

      // 2. Walls & Exit Door
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const chTile = this.def.grid[y]?.[x];
          if (chTile === "#") {
            if (this.def.floorStyle === "grass") {
              // Woodland trees / palisade edge
              ctx.fillStyle = "#1a2e18";
              ctx.fillRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
              ctx.fillStyle = "#264322";
              ctx.beginPath();
              ctx.arc((x + 0.5) * cw, (y + 0.5) * ch, Math.min(cw, ch) * 0.46, 0, Math.PI * 2);
              ctx.fill();
            } else {
              // Stone / timber wall perimeter
              const isEdge = (x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1);
              if (isEdge) {
                ctx.fillStyle = "#1c1917";
                ctx.fillRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
                ctx.strokeStyle = "rgba(120, 113, 108, 0.25)";
                ctx.lineWidth = 1;
                ctx.strokeRect(x * cw + 1, y * ch + 1, cw - 2, ch - 2);
              }
            }
          } else if (chTile === "E") {
            ctx.fillStyle = `rgba(217, 119, 6, ${0.28 + 0.18 * pulse})`;
            ctx.fillRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
            ctx.strokeStyle = `rgba(251, 191, 36, ${0.6 + 0.35 * pulse})`;
            ctx.lineWidth = 2;
            ctx.strokeRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
          }
        }
      }

      // Exit label
      ctx.save();
      ctx.font = `700 ${Math.max(10, Math.round(ch * 0.26))}px Cinzel, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fef3c7";
      ctx.shadowColor = "rgba(0,0,0,0.9)";
      ctx.shadowBlur = 4;
      ctx.fillText("🚪 EXIT TO OAKHAVEN", 9 * cw, 11.5 * ch);
      ctx.restore();

      // 3. Architectural Props (Stalls, Tables, Hearth, Anvil, Altar, Great Oak, etc.)
      for (const p of (this.def.props || [])) {
        this.drawProp(ctx, p, cw, ch, ts);
      }

      // 4. Wandering Townsfolk / Customers (smaller ambient tokens)
      for (const wr of this.wanderers) {
        this.drawToken(ctx, wr.x, wr.y, cw, ch, {
          icon: wr.icon,
          color: wr.color,
          accent: "#e7e5e4",
          scale: 0.38,
          label: wr.name,
          sublabel: "",
          isWanderer: true,
          speech: ts < wr.speechUntil ? wr.speech : "",
          ts
        });
      }

      // 5. Interactive NPC / Station Tokens
      for (const npc of this.npcs) {
        const isHover = this.hoverNpcId === npc.id || this.targetNpcId === npc.id;
        this.drawToken(ctx, npc.x, npc.y, cw, ch, {
          icon: npc.icon,
          color: npc.color,
          accent: npc.accent,
          scale: isHover ? 0.50 : 0.45,
          label: npc.name,
          sublabel: npc.role,
          highlight: isHover,
          hasLead: npc.hasLead,
          speech: ts < npc.speechUntil ? npc.speech : "",
          ts
        });
      }

      // 6. Hero Token (smoothly interpolated!)
      const hx = (this.hero.rx + 0.5) * cw;
      const hy = (this.hero.ry + 0.5) * ch;
      const rad = Math.min(cw, ch) * 0.47;
      const bob = Math.sin(ts / 250) * 1.6;

      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.beginPath();
      ctx.ellipse(hx, hy + rad * 0.65, rad * 0.85, rad * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(251, 191, 36, ${0.55 + 0.35 * pulse})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(hx, hy + bob, rad * (1.08 + 0.06 * pulse), 0, Math.PI * 2);
      ctx.stroke();

      const heroIm = this.hooks?.getHeroToken ? this.hooks.getHeroToken() : null;
      if (heroIm && heroIm._ready) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(hx, hy + bob, rad, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(heroIm, hx - rad, hy + bob - rad, rad * 2, rad * 2);
        ctx.restore();
      } else {
        ctx.fillStyle = "#d97706";
        ctx.beginPath();
        ctx.arc(hx, hy + bob, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle header vignette hint
      ctx.save();
      ctx.font = `600 ${Math.max(10, Math.round(ch * 0.22))}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(254, 243, 199, 0.78)";
      ctx.shadowColor = "rgba(0,0,0,0.85)";
      ctx.shadowBlur = 4;
      ctx.fillText("Walk up to or click any NPC token to talk • Walk to the bottom door to return to Oakhaven", w * 0.5, ch * 0.52);
      ctx.restore();
    },

    drawFloor(ctx, w, h, cw, ch, style, ts) {
      if (style === "cobble") {
        ctx.fillStyle = "#3f3b36";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(255,255,255,0.05)";
        ctx.lineWidth = 1;
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            ctx.fillStyle = ((x + y) % 2 === 0) ? "rgba(255,248,235,0.035)" : "rgba(0,0,0,0.04)";
            ctx.fillRect(x * cw, y * ch, cw, ch);
            ctx.strokeRect(x * cw, y * ch, cw, ch);
          }
        }
      } else if (style === "wood") {
        ctx.fillStyle = "#3b2314";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(0,0,0,0.28)";
        ctx.lineWidth = 1;
        for (let y = 0; y < h; y += Math.max(12, ch * 0.33)) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        // Warm hearth glow from top-left
        const g = ctx.createRadialGradient(cw * 2.5, ch * 1.2, 8, cw * 2.5, ch * 1.2, cw * 6.5);
        g.addColorStop(0, `rgba(251, 146, 60, ${0.28 + 0.06 * Math.sin(ts / 140)})`);
        g.addColorStop(1, "rgba(251, 146, 60, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      } else if (style === "stone") {
        ctx.fillStyle = "#292524";
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            ctx.fillStyle = ((x * 3 + y) % 2 === 0) ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.06)";
            ctx.fillRect(x * cw + 1, y * ch + 1, cw - 2, ch - 2);
          }
        }
        // Forge ember glow
        const g = ctx.createRadialGradient(cw * 4.5, ch * 2, 10, cw * 4.5, ch * 2, cw * 5);
        g.addColorStop(0, `rgba(249, 115, 22, ${0.26 + 0.06 * Math.sin(ts / 130)})`);
        g.addColorStop(1, "rgba(249, 115, 22, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      } else if (style === "timber") {
        ctx.fillStyle = "#33261d";
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            ctx.strokeStyle = "rgba(0,0,0,0.18)";
            ctx.strokeRect(x * cw, y * ch, cw, ch);
          }
        }
      } else if (style === "marble") {
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            ctx.fillStyle = ((x + y) % 2 === 0) ? "rgba(226,232,240,0.06)" : "rgba(15,23,42,0.12)";
            ctx.fillRect(x * cw, y * ch, cw, ch);
          }
        }
      } else if (style === "sanctuary") {
        ctx.fillStyle = "#3b352c";
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            ctx.fillStyle = ((x + y) % 2 === 0) ? "rgba(254,243,199,0.06)" : "rgba(0,0,0,0.04)";
            ctx.fillRect(x * cw, y * ch, cw, ch);
          }
        }
        // Golden stained-glass sunbeams
        const g = ctx.createRadialGradient(cw * 9, ch * 2, 12, cw * 9, ch * 4, cw * 7);
        g.addColorStop(0, `rgba(253, 224, 71, ${0.24 + 0.05 * Math.sin(ts / 400)})`);
        g.addColorStop(1, "rgba(253, 224, 71, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      } else {
        // Woodland grass crossroads (Outskirts)
        ctx.fillStyle = "#2d4425";
        ctx.fillRect(0, 0, w, h);
        // Dirt crossroads
        ctx.fillStyle = "#6b553b";
        ctx.fillRect(cw * 7.2, 0, cw * 3.6, h);
        ctx.fillRect(0, ch * 3.8, w, ch * 2.8);
      }
    },

    drawProp(ctx, p, cw, ch, ts) {
      const x = p.x * cw, y = p.y * ch;
      const pw = (p.w || 1) * cw, ph = (p.h || 1) * ch;
      ctx.save();

      if (p.type === "stall") {
        // Shadow
        ctx.fillStyle = "rgba(0,0,0,0.38)";
        ctx.fillRect(x + 6, y + 6, pw, ph);
        // Striped canvas awning roof
        const stripes = 6;
        const sw = pw / stripes;
        for (let i = 0; i < stripes; i++) {
          ctx.fillStyle = i % 2 === 0 ? p.awning : p.stripe;
          ctx.fillRect(x + i * sw, y, sw + 0.5, ph * 0.72);
        }
        // Timber display counter
        ctx.fillStyle = "#5c3a21";
        ctx.fillRect(x + 4, y + ph * 0.72, pw - 8, ph * 0.28);
        ctx.strokeStyle = "#29180d";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, pw, ph);
        // Stall sign
        ctx.fillStyle = "rgba(20, 14, 10, 0.85)";
        ctx.fillRect(x + pw * 0.08, y + ph * 0.22, pw * 0.84, ph * 0.28);
        ctx.font = `700 ${Math.max(9, Math.round(ch * 0.21))}px Cinzel, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#fef3c7";
        ctx.fillText(`${p.icon || ""} ${p.label}`, x + pw * 0.5, y + ph * 0.36);
      } else if (p.type === "well" || p.type === "font") {
        ctx.fillStyle = "#57534e";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5, y + ph * 0.5, Math.min(pw, ph) * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = p.type === "font" ? "#38bdf8" : "#1d4ed8";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5, y + ph * 0.5, Math.min(pw, ph) * 0.30, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "bar" || p.type === "altar" || p.type === "board" || p.type === "vaultdoor") {
        ctx.fillStyle = p.type === "altar" ? "#ca8a04" : p.type === "vaultdoor" ? "#475569" : "#6b3f1f";
        ctx.fillRect(x + 2, y + 3, pw - 4, ph - 6);
        ctx.strokeStyle = p.type === "altar" ? "#fef08a" : "#fbbf24";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 3, pw - 4, ph - 6);
        if (p.label) {
          ctx.font = `700 ${Math.max(9, Math.round(ch * 0.21))}px Cinzel, serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fef3c7";
          ctx.fillText(p.label, x + pw * 0.5, y + ph * 0.5);
        }
      } else if (p.type === "table") {
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5 + 3, y + ph * 0.5 + 4, Math.min(pw, ph) * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#784421";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5, y + ph * 0.5, Math.min(pw, ph) * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#3f200d";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (p.type === "rug") {
        ctx.fillStyle = p.color || "#7f1d1d";
        ctx.globalAlpha = 0.48;
        ctx.fillRect(x, y, pw, ph);
        ctx.globalAlpha = 0.7;
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y + 4, pw - 8, ph - 8);
      } else if (p.type === "hearth" || p.type === "furnace") {
        ctx.fillStyle = "#44403c";
        ctx.fillRect(x, y, pw, ph);
        const glow = 0.65 + 0.3 * Math.sin(ts / 120);
        ctx.fillStyle = `rgba(249, 115, 22, ${glow})`;
        ctx.fillRect(x + pw * 0.18, y + ph * 0.25, pw * 0.64, ph * 0.55);
      } else if (p.type === "anvil" || p.type === "workbench" || p.type === "bookshelf" || p.type === "dummy") {
        ctx.fillStyle = p.type === "workbench" ? "#1e3a8a" : p.type === "anvil" ? "#44403c" : "#5c3a21";
        ctx.fillRect(x + 4, y + 4, pw - 8, ph - 8);
        ctx.strokeStyle = p.type === "workbench" ? "#60a5fa" : "#d97706";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y + 4, pw - 8, ph - 8);
        if (p.label) {
          ctx.font = `700 ${Math.max(8, Math.round(ch * 0.18))}px Cinzel, serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fef3c7";
          ctx.fillText(p.label, x + pw * 0.5, y + ph * 0.5);
        }
      } else if (p.type === "oak") {
        ctx.fillStyle = "rgba(0,0,0,0.38)";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5 + 6, y + ph * 0.5 + 8, Math.min(pw, ph) * 0.62, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#166534";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5, y + ph * 0.5, Math.min(pw, ph) * 0.60, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#22c55e";
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.arc(x + pw * 0.42, y + ph * 0.42, Math.min(pw, ph) * 0.35, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "crate" || p.type === "pillar") {
        ctx.fillStyle = p.type === "pillar" ? "#94a3b8" : "#78350f";
        ctx.fillRect(x + cw * 0.18, y + ch * 0.18, cw * 0.64, ch * 0.64);
        ctx.strokeStyle = p.type === "pillar" ? "#e2e8f0" : "#451a03";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + cw * 0.18, y + ch * 0.18, cw * 0.64, ch * 0.64);
      } else if (p.type === "signpost") {
        ctx.fillStyle = "#78350f";
        ctx.fillRect(x + pw * 0.45, y + ph * 0.1, pw * 0.1, ph * 0.8);
        ctx.fillStyle = "#d97706";
        ctx.fillRect(x + pw * 0.15, y + ph * 0.22, pw * 0.7, ph * 0.3);
      }
      ctx.restore();
    },

    drawToken(ctx, gx, gy, cw, ch, opts) {
      const px = (gx + 0.5) * cw;
      const py = (gy + 0.5) * ch;
      const r = Math.min(cw, ch) * (opts.scale || 0.44);
      const bob = Math.sin(opts.ts / 320 + gx + gy) * 1.4;

      ctx.save();
      // Shadow
      ctx.fillStyle = "rgba(0,0,0,0.42)";
      ctx.beginPath();
      ctx.ellipse(px, py + r * 0.7, r * 0.85, r * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hover / Interactive glow ring
      if (opts.highlight || opts.hasLead) {
        ctx.strokeStyle = opts.hasLead ? "#fde047" : "#fbbf24";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(px, py + bob, r * 1.18, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Token body
      ctx.fillStyle = opts.color || "#475569";
      ctx.beginPath();
      ctx.arc(px, py + bob, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = opts.accent || "#fef3c7";
      ctx.lineWidth = opts.isWanderer ? 1.6 : 2.5;
      ctx.stroke();

      // Icon
      ctx.font = `${Math.round(r * 1.08)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(opts.icon || "🧑", px, py + bob + 1);

      // Quest lead '!' badge
      if (opts.hasLead) {
        ctx.fillStyle = "#eab308";
        ctx.beginPath();
        ctx.arc(px + r * 0.78, py + bob - r * 0.78, r * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#1c1917";
        ctx.font = `900 ${Math.round(r * 0.52)}px Inter, sans-serif`;
        ctx.fillText("!", px + r * 0.78, py + bob - r * 0.75);
      }

      // Nameplate under interactive NPCs
      if (!opts.isWanderer && opts.label) {
        ctx.font = `700 ${Math.max(9, Math.round(ch * 0.19))}px Inter, sans-serif`;
        const tw = ctx.measureText(opts.label).width + 10;
        ctx.fillStyle = "rgba(12, 10, 9, 0.84)";
        ctx.fillRect(px - tw * 0.5, py + r + 3, tw, 15);
        ctx.fillStyle = opts.highlight ? "#fde047" : "#fef3c7";
        ctx.fillText(opts.label, px, py + r + 10.5);
      }

      // Floating Speech Bubble
      if (opts.speech) {
        ctx.font = `600 ${Math.max(9, Math.round(ch * 0.18))}px Inter, sans-serif`;
        const bw = ctx.measureText(opts.speech).width + 14;
        const bx = Math.max(bw * 0.5 + 6, Math.min(cw * COLS - bw * 0.5 - 6, px));
        const by = py - r - 18;
        ctx.fillStyle = "rgba(254, 252, 232, 0.96)";
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx - bw * 0.5, by - 9, bw, 19, 6);
        else ctx.rect(bx - bw * 0.5, by - 9, bw, 19);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#1c1917";
        ctx.fillText(opts.speech, bx, by + 1);
      }

      ctx.restore();
    }
  };

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.Interiors = Interiors;
})(window);
