/* ============================================================
   CHRONICLES OF OAKHAVEN — WALKABLE TOWN INTERIOR MAPS & LIVING NPCs
   Walkable 18x12 top-down interior maps for all 8 Oakhaven locations
   with painted hero-portrait NPC tokens, patrolling shopkeepers,
   behind-the-counter Innkeeper & Vault Steward, randomized Inn
   table seating with rotating unique visitors, and wandering townsfolk.
   ============================================================ */
(function (global) {
  "use strict";

  const COLS = 18;
  const ROWS = 12;

  // Image cache for interior backgrounds & NPC portrait tokens
  const imgCache = {};
  function getImg(src, fallbackSrc) {
    if (!src) return null;
    const key = `${src}|${fallbackSrc || ""}`;
    if (!imgCache[key]) {
      const im = new Image();
      im._ready = false;
      im.onload = () => { im._ready = true; };
      im.onerror = () => {
        if (fallbackSrc && im.src.indexOf(fallbackSrc) === -1) {
          im.src = fallbackSrc;
        }
      };
      im.src = src;
      imgCache[key] = im;
    }
    return imgCache[key];
  }

  // Pool of painted hero portrait tokens for dynamic Quest-Giver Patrons (hashed by patron ID)
  const PATRON_TOKEN_POOL = [
    "images/tokens/elf_ranger.png",
    "images/tokens/dwarf_cleric.png",
    "images/tokens/catfolk_rogue.png",
    "images/tokens/ravenfolk_warlock.png",
    "images/tokens/bearfolk_barbarian.png",
    "images/tokens/shadow_fey_arcanist.png",
    "images/tokens/human_paladin.png",
    "images/tokens/half_orc_warrior.png",
    "images/tokens/halfling_rogue.png",
    "images/tokens/midgard_elf_sorcerer.png",
    "images/tokens/dhampir_warlock.png",
    "images/tokens/alseid_druid.png",
    "images/tokens/gearforged_warrior.png",
    "images/tokens/minotaur_barbarian.png",
    "images/tokens/ratfolk_rogue.png",
    "images/tokens/drow_witch.png"
  ];

  // 14 distinct rotating Inn Visitors (Innkeeper Bram, Minstrel Lyra, and Tavern Server stay consistent!)
  const INN_VISITOR_POOL = [
    { id: "vis_doran",   name: "Caravan Master Doran",  role: "Merchant Captain",    icon: "🧭", tokenImg: "images/tokens/human_warrior.png",         color: "#b45309", accent: "#fde68a", barks: ["Roads north are thick with fog!", "Good wagons are hard to find.", "Oakhaven's ale beats the capital's!"] },
    { id: "vis_sela",    name: "Herbalist Sela",        role: "Thornwood Forager",   icon: "🌿", tokenImg: "images/tokens/alseid_druid.png",          color: "#15803d", accent: "#86efac", barks: ["Moon-petals bloomed by the brook.", "Watch out for thorn-wolves!", "Care for a sprig of mint?"] },
    { id: "vis_vane",    name: "One-Eyed Corsair Vane", role: "Saltfang Sailor",     icon: "⚓", tokenImg: "images/tokens/half_orc_rogue.png",        color: "#0369a1", accent: "#7dd3fc", barks: ["Tide's bringing strange driftwood.", "Never trust a calm reef at dusk.", "Pour another rum, Bram!"] },
    { id: "vis_tovin",   name: "Runescribe Tovin",      role: "Wandering Scholar",   icon: "📜", tokenImg: "images/tokens/midgard_elf_arcanist.png",  color: "#4f46e5", accent: "#c7d2fe", barks: ["Old ley-lines hum beneath these hills.", "Found a fragment of an ancient cipher!", "Fascinating stonework in this town."] },
    { id: "vis_brynn",   name: "Tracker Brynn",         role: "Borderland Scout",    icon: "🏹", tokenImg: "images/tokens/elf_ranger.png",            color: "#166534", accent: "#bbf7d0", barks: ["Fresh tracks past the old abbey.", "Keep your bowstring dry out there.", "Spotted lantern-lights in the pines."] },
    { id: "vis_aldric",  name: "Ser Aldric the Gray",   role: "Retired Knight",      icon: "🛡️", tokenImg: "images/tokens/human_paladin.png",         color: "#475569", accent: "#e2e8f0", barks: ["My knees ache when trouble's near.", "Honor first, gold second, young hero.", "Back in my day we fought dragons uphill!"] },
    { id: "vis_pipwick", name: "Tinkerer Pipwick",      role: "Clockwork Peddler",   icon: "⚙️", tokenImg: "images/tokens/gearforged_arcanist.png",   color: "#0f766e", accent: "#99f6e4", barks: ["Need a brass spring oiled?", "My pocket-compass keeps spinning east!", "Careful—that gear's wound tight!"] },
    { id: "vis_mara",    name: "Fisherwoman Mara",      role: "Coastline Angler",    icon: "🐟", tokenImg: "images/tokens/halfling_ranger.png",       color: "#0284c7", accent: "#bae6fd", barks: ["Something big snapped my nets today!", "Saltfang crabs are getting bolder.", "Best hearthfire on the coast!"] },
    { id: "vis_hal",     name: "Moor-Keeper Hal",       role: "Lantern Tender",      icon: "🕯️", tokenImg: "images/tokens/dhampir_cleric.png",        color: "#6b21a8", accent: "#e9d5ff", barks: ["Keep the cairn-lamps lit after sundown.", "The old barrows were restless last night.", "A warm mug chases the moor-chill."] },
    { id: "vis_tor",     name: "Highland Mercenary Tor",role: "Sellsword",           icon: "🪓", tokenImg: "images/tokens/bearfolk_warrior.png",      color: "#991b1b", accent: "#fca5a5", barks: ["Looking for work that pays in gold!", "Never turn your back on a goblin.", "Cheers to surviving another week!"] },
    { id: "vis_cedric",  name: "Friar Cedric",          role: "Traveling Pilgrim",   icon: "☀️", tokenImg: "images/tokens/human_theurge.png",         color: "#ca8a04", accent: "#fef08a", barks: ["Dawn's grace upon your travels.", "The Temple's bells sounded sweet tonight.", "Share bread with strangers, friend."] },
    { id: "vis_krag",    name: "Prospector Krag",       role: "Deep-Delver",         icon: "⛏️", tokenImg: "images/tokens/midgard_dwarf_warrior.png", color: "#9a3412", accent: "#fed7aa", barks: ["Struck a vein of iron ore yesterday!", "Dwarven steel never lets you down.", "One more tankard of stout!"] },
    { id: "vis_vespera", name: "Fortune-Teller Vespera",role: "Fey-Touched Mystic",  icon: "🔮", tokenImg: "images/tokens/shadow_fey_witch.png",      color: "#7e22ce", accent: "#f0abfc", barks: ["Your stars shine bright tonight...", "I see hidden doors in the Outskirts.", "Beware silver smiles in dark halls."] },
    { id: "vis_nibs",    name: "Courier Nibs",          role: "Guild Runner",        icon: "✉️", tokenImg: "images/tokens/catfolk_rogue.png",         color: "#047857", accent: "#a7f3d0", barks: ["Just ran twelve miles from the border!", "Fresh bounties went up on the Square!", "My paws are killing me!"] }
  ];

  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // 18x12 grids: '#' = wall/counter/obstacle, '.' = walkable, 'E' = exit door to Oakhaven
  const INTERIOR_DEFS = {
    tavern: {
      id: "tavern",
      name: "The Rusty Flagon Inn",
      icon: "🍺",
      customBgImg: "images/interiors/town_tavern.jpg",
      bgImg: "images/battlemaps/source/biome_city.jpg",
      bgCrop: { sx: 0.0, sy: 0.45, sw: 0.44, sh: 0.39 },
      floorStyle: "wood",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#.........########",
        "##########.......#",
        "#................#",
        "#................#",
        "#................#",
        "#..##..##..##..#.#",
        "#..##..##..##..#.#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "label_badge", x: 5, y: 2, label: "🍺 BAR COUNTER" }
      ],
      // Consistent Inn staff: Innkeeper Bram (behind bar) & Minstrel Lyra (house bard)
      npcs: [
        {
          id: "npc_innkeeper",
          name: "Innkeeper Bram",
          role: "Rest, Meals & Ale",
          icon: "🍺",
          tokenImg: "images/tokens/dwarf_bard.png",
          color: "#d97706",
          accent: "#fde68a",
          behindCounter: true,
          interactRange: 2.6,
          interactTile: { x: 5, y: 3 },
          waypoints: [{ x: 3, y: 1 }, { x: 5, y: 1 }, { x: 7, y: 1 }, { x: 4, y: 1 }],
          barks: ["Warm beds upstairs!", "Step up to the bar, hero!", "Fresh stew by the hearth!"],
          action: { type: "tavern", mode: "inn" }
        },
        {
          id: "npc_tavern_bard",
          name: "Minstrel Lyra",
          role: "House Bard",
          icon: "🎻",
          tokenImg: "images/tokens/elf_bard.png",
          color: "#9333ea",
          accent: "#e9d5ff",
          waypoints: [{ x: 15, y: 3 }, { x: 14, y: 4 }, { x: 15, y: 4 }],
          barks: ["♪ A ballad of Oakhaven... ♪", "Care for a frontier tale?", "♪ Raise your flagons high! ♪"],
          action: { type: "tavern", mode: "ambient", speaker: "Minstrel Lyra" }
        }
      ],
      // 6 distinct table seats shuffled every visit so Quest Patrons & random visitors sit at different tables!
      tableSeats: [
        { x: 2, y: 5 },
        { x: 6, y: 5 },
        { x: 10, y: 5 },
        { x: 4, y: 8 },
        { x: 8, y: 8 },
        { x: 12, y: 8 }
      ],
      // Consistent Waitress strolling between bar and tables
      wanderers: [
        { name: "Tavern Waitress", icon: "🍻", tokenImg: "images/tokens/halfling_bard.png", color: "#b45309", stops: [{ x: 6, y: 3 }, { x: 5, y: 5 }, { x: 10, y: 5 }, { x: 10, y: 9 }, { x: 4, y: 9 }], barks: ["Hot ale coming through!", "Another round?", "Fresh from the keg!"] }
      ]
    },

    market: {
      id: "market",
      name: "Oakhaven Market Courtyard",
      icon: "⚖️",
      customBgImg: "images/interiors/town_market.jpg",
      bgImg: "images/battlemaps/source/biome_city.jpg",
      floorStyle: "cobble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#......#..#......#",
        "#..##..#..#..##..#",
        "#..##........##..#",
        "#................#",
        "#................#",
        "#.............##.#",
        "#.............##.#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "stall", x: 1, y: 1, w: 6, h: 3, awning: "#b91c1c", stripe: "#fef3c7", label: "IRONCLAD ARMORY", icon: "⚔️" },
        { type: "stall", x: 11, y: 1, w: 6, h: 3, awning: "#047857", stripe: "#d1fae5", label: "BRAMBLE'S APOTHECARY", icon: "🧪" },
        { type: "stall", x: 13, y: 5, w: 4, h: 4, awning: "#6d28d9", stripe: "#ede9fe", label: "STARWEAVER'S CURIOS", icon: "🔮" }
      ],
      npcs: [
        {
          id: "npc_borin",
          name: "Master Smith Borin",
          role: "Ironclad Armory",
          icon: "⚒️",
          tokenImg: "images/tokens/dwarf_warrior.png",
          color: "#dc2626",
          accent: "#fca5a5",
          waypoints: [{ x: 2, y: 4 }, { x: 4, y: 4 }, { x: 5, y: 4 }, { x: 1, y: 4 }],
          barks: ["Fine steel, forged in Oakhaven!", "Need armor that holds?", "Step up to the armory!"],
          action: { type: "market", shop: "armory" }
        },
        {
          id: "npc_miri",
          name: "Herbalist Miri Bramble",
          role: "Bramble's Apothecary",
          icon: "🧪",
          tokenImg: "images/tokens/halfling_druid.png",
          color: "#059669",
          accent: "#6ee7b7",
          waypoints: [{ x: 12, y: 4 }, { x: 14, y: 4 }, { x: 15, y: 4 }, { x: 11, y: 4 }],
          barks: ["Fresh draughts & antidotes!", "Don't leave town without potions!", "Wild Thornwood herbs just arrived!"],
          action: { type: "market", shop: "apothecary" }
        },
        {
          id: "npc_orin",
          name: "Arcanist Orin Starweaver",
          role: "Starweaver's Curios",
          icon: "🔮",
          tokenImg: "images/tokens/elf_arcanist.png",
          color: "#7c3aed",
          accent: "#c4b5fd",
          waypoints: [{ x: 12, y: 6 }, { x: 12, y: 7 }, { x: 12, y: 8 }, { x: 12, y: 5 }],
          barks: ["Relics of fallen spires!", "Careful—that amulet hums!", "Rare arcane curiosities!"],
          action: { type: "market", shop: "curios" }
        }
      ],
      wanderers: [
        { name: "Town Baker", icon: "🥖", tokenImg: "images/tokens/human_bard.png", color: "#a16207", stops: [{ x: 3, y: 5 }, { x: 13, y: 5 }, { x: 7, y: 8 }, { x: 11, y: 7 }], barks: ["Two health draughts, please!", "Fine blade there, Borin!", "What a lively morning!"] },
        { name: "Caravan Guard", icon: "🛡️", tokenImg: "images/tokens/half_orc_warrior.png", color: "#475569", stops: [{ x: 5, y: 5 }, { x: 11, y: 6 }, { x: 10, y: 9 }, { x: 2, y: 7 }], barks: ["Need a tougher shield.", "Heard wolves on the trail.", "Got any alchemist bombs?"] },
        { name: "Village Herbalist", icon: "🌿", tokenImg: "images/tokens/piney_druid.png", color: "#15803d", stops: [{ x: 14, y: 5 }, { x: 11, y: 8 }, { x: 6, y: 6 }, { x: 4, y: 8 }], barks: ["Lovely glowcap spores!", "Any moonstone trinkets?", "Good day, Miri!"] },
        { name: "Young Scribe", icon: "📜", tokenImg: "images/tokens/erina_arcanist.png", color: "#1d4ed8", stops: [{ x: 11, y: 7 }, { x: 4, y: 5 }, { x: 10, y: 4 }, { x: 6, y: 9 }], barks: ["Fascinating rune-work!", "Are those from the Spire?", "Just browsing today!"] }
      ]
    },

    forge: {
      id: "forge",
      name: "Forge & Arcane Workbench",
      icon: "⚒️",
      customBgImg: "images/interiors/town_forge.jpg",
      bgImg: "images/battlemaps/source/bol_everforge.jpg",
      floorStyle: "stone",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#................#",
        "#................#",
        "#...##......##...#",
        "#...##......##...#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "anvil", x: 4, y: 3, w: 2, h: 2, label: "FORGE ANVIL" },
        { type: "workbench", x: 12, y: 3, w: 2, h: 2, label: "ARCANE BENCH" }
      ],
      npcs: [
        {
          id: "npc_forgemaster",
          name: "Master Artificer Haldor",
          role: "Forge Weapons & Armor",
          icon: "⚒️",
          tokenImg: "images/tokens/midgard_dwarf_paladin.png",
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
          tokenImg: "images/tokens/midgard_elf_arcanist.png",
          color: "#2563eb",
          accent: "#93c5fd",
          waypoints: [{ x: 11, y: 4 }, { x: 13, y: 5 }, { x: 14, y: 4 }, { x: 11, y: 3 }],
          barks: ["Runed shards ready to bind!", "Brew potions & arcane relics!", "Mind the glowing runes!"],
          action: { type: "forge", cat: "consumable" }
        }
      ],
      wanderers: [
        { name: "Forge Apprentice", icon: "🔥", tokenImg: "images/tokens/dwarf_barbarian.png", color: "#9a3412", stops: [{ x: 5, y: 6 }, { x: 8, y: 3 }, { x: 10, y: 6 }, { x: 7, y: 8 }], barks: ["Hauling fresh iron ore!", "Pumping the bellows!", "Watch the sparks!"] }
      ]
    },

    guild: {
      id: "guild",
      name: "Adventurer's Guildhall",
      icon: "⚔️",
      customBgImg: "images/interiors/town_guild.jpg",
      bgImg: "images/battlemaps/source/sc_scriptorium.jpg",
      floorStyle: "timber",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#................#",
        "#................#",
        "#..##........##..#",
        "#..##...##...##..#",
        "#.......##.......#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "table", x: 8, y: 4, w: 2, h: 2, label: "WAR TABLE" },
        { type: "bookshelf", x: 13, y: 3, w: 2, h: 2, label: "ARCANE ARCHIVE" },
        { type: "dummy", x: 3, y: 3, w: 2, h: 2, label: "TRAINING YARD" }
      ],
      npcs: [
        {
          id: "npc_guildmaster",
          name: "Guildmaster Varek",
          role: "Skills, Stats & Subclasses",
          icon: "⚔️",
          tokenImg: "images/tokens/human_warrior.png",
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
          tokenImg: "images/tokens/elf_theurge.png",
          color: "#4f46e5",
          accent: "#c7d2fe",
          waypoints: [{ x: 12, y: 4 }, { x: 12, y: 5 }, { x: 11, y: 3 }, { x: 13, y: 6 }],
          barks: ["Prepare your combat spells!", "New scrolls to study?", "Knowledge is the sharpest blade."],
          action: { type: "guild", focus: "spells" }
        }
      ],
      wanderers: [
        { name: "Veteran Ranger", icon: "🏹", tokenImg: "images/tokens/catfolk_ranger.png", color: "#15803d", stops: [{ x: 5, y: 6 }, { x: 10, y: 6 }, { x: 5, y: 8 }, { x: 12, y: 8 }], barks: ["Studying the frontier map.", "Good form at the dummy!", "Safe travels, friend."] },
        { name: "Guild Squire", icon: "🛡️", tokenImg: "images/tokens/human_monk.png", color: "#64748b", stops: [{ x: 4, y: 6 }, { x: 7, y: 8 }, { x: 11, y: 7 }, { x: 9, y: 2 }], barks: ["Polishing the shields!", "Hoping to earn my crest!", "Guildmaster is watching!"] }
      ]
    },

    stash: {
      id: "stash",
      name: "Oakhaven Vault",
      icon: "🔐",
      customBgImg: "images/interiors/town_stash.jpg",
      bgImg: "images/battlemaps/source/sc_dwarven_barracks.jpg",
      floorStyle: "marble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#................#",
        "#................#",
        "#...##########...#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "bar", x: 4, y: 3, w: 10, h: 1, label: "VAULT TELLER COUNTER" }
      ],
      npcs: [
        {
          id: "npc_steward",
          name: "Vault Steward Gareth",
          role: "Gold Vault & Stash Tabs",
          icon: "🔐",
          tokenImg: "images/tokens/dwarf_cleric.png",
          color: "#059669",
          accent: "#6ee7b7",
          behindCounter: true,
          interactRange: 2.6,
          interactTile: { x: 8, y: 4 },
          waypoints: [{ x: 7, y: 2 }, { x: 9, y: 2 }, { x: 10, y: 2 }, { x: 8, y: 2 }],
          barks: ["Your treasures are secure.", "Deposit gold before venturing out!", "Unlock extra stash tabs anytime."],
          action: { type: "stash" }
        }
      ],
      wanderers: [
        { name: "Vault Guard", icon: "🛡️", tokenImg: "images/tokens/gearforged_paladin.png", color: "#334155", stops: [{ x: 5, y: 5 }, { x: 5, y: 8 }, { x: 12, y: 8 }, { x: 12, y: 5 }], barks: ["All seals intact.", "Move along, citizen.", "Ironclad security."] }
      ]
    },

    temple: {
      id: "temple",
      name: "Temple of the Dawn",
      icon: "☀️",
      customBgImg: "images/interiors/town_temple.jpg",
      bgImg: "images/battlemaps/source/pt_solanna_bael.jpg",
      floorStyle: "sanctuary",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#......####......#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "altar", x: 7, y: 1, w: 4, h: 1, label: "ALTAR OF DAWN" }
      ],
      npcs: [
        {
          id: "npc_cleric",
          name: "High Cleric Aurelia",
          role: "Healing & Dawn Blessings",
          icon: "☀️",
          tokenImg: "images/tokens/human_cleric.png",
          color: "#eab308",
          accent: "#fef08a",
          waypoints: [{ x: 8, y: 3 }, { x: 9, y: 3 }, { x: 7, y: 3 }, { x: 8, y: 4 }],
          barks: ["May the Dawn mend your wounds.", "Seek a blessing before battle.", "Peace be upon you, traveler."],
          action: { type: "temple" }
        }
      ],
      wanderers: [
        { name: "Dawn Acolyte", icon: "🕯️", tokenImg: "images/tokens/elf_cleric.png", color: "#ca8a04", stops: [{ x: 5, y: 4 }, { x: 5, y: 8 }, { x: 12, y: 8 }, { x: 12, y: 4 }], barks: ["Lighting the morning tapers.", "Dawn's light guides us.", "Blessings on your journey."] }
      ]
    },

    square: {
      id: "square",
      name: "Town Square & Quest Board",
      icon: "🏛️",
      customBgImg: "images/interiors/town_square.jpg",
      bgImg: "images/battlemaps/source/biome_plains.jpg",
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
        "#................#",
        "#................#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "board", x: 7, y: 1, w: 4, h: 1, label: "QUEST NOTICE BOARD" },
        { type: "oak", x: 8, y: 4, w: 2, h: 2, label: "GREAT OAK" }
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
          tokenImg: "images/tokens/halfling_bard.png",
          color: "#2563eb",
          accent: "#bfdbfe",
          waypoints: [{ x: 6, y: 4 }, { x: 6, y: 6 }, { x: 11, y: 6 }, { x: 11, y: 4 }],
          barks: ["Hear ye! New quests posted!", "Visit the Tavern for rumors!", "Oakhaven stands strong!"],
          action: { type: "square" }
        }
      ],
      wanderers: [
        { name: "Townsfolk", icon: "🧑", tokenImg: "images/tokens/human_rogue.png", color: "#57534e", stops: [{ x: 4, y: 3 }, { x: 13, y: 3 }, { x: 12, y: 8 }, { x: 5, y: 8 }], barks: ["Fine shade under the Oak.", "Did you see the new bounty?", "Good morning!"] },
        { name: "Watchman", icon: "⚔️", tokenImg: "images/tokens/human_paladin.png", color: "#475569", stops: [{ x: 3, y: 5 }, { x: 14, y: 5 }, { x: 10, y: 9 }, { x: 7, y: 9 }], barks: ["All quiet on the Square.", "Keep your blade sharp.", "Greetings, adventurer."] }
      ]
    },

    outskirts: {
      id: "outskirts",
      name: "Oakhaven Outskirts Trailhead",
      icon: "🌲",
      customBgImg: "images/interiors/town_outskirts.jpg",
      bgImg: "images/battlemaps/source/biome_forest.jpg",
      floorStyle: "grass",
      spawn: { x: 8, y: 10 },
      grid: [
        "#######....#######",
        "###............###",
        "##..............##",
        "#................#",
        "..................",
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
          tokenImg: "images/tokens/elf_ranger.png",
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
          tokenImg: "images/tokens/ravenfolk_ranger.png",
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
          tokenImg: "images/tokens/dhampir_paladin.png",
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
        { name: "Frontier Scout", icon: "🏹", tokenImg: "images/tokens/centaur_ranger.png", color: "#3f6212", stops: [{ x: 5, y: 4 }, { x: 12, y: 4 }, { x: 11, y: 8 }, { x: 6, y: 8 }], barks: ["Spotted fresh tracks north!", "Keep a torch handy.", "Watch the treeline!"] }
      ]
    }
  };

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
    lastInnVisitorIds: [],
    lastTickTs: 0,
    hooks: null,

    init(hooks) {
      this.hooks = hooks || {};
    },

    // Spawns live Quest-Giver Patron(s) + 2 fresh random Inn Visitors at DIFFERENT shuffled tables every time!
    refreshTavernPatrons(rotateVisitors = true) {
      if (!this.active || this.locationId !== "tavern" || !this.def) return;
      // Keep consistent house staff: Innkeeper Bram & Minstrel Lyra
      this.npcs = this.npcs.filter(n => !String(n.id).startsWith("patron_") && !String(n.id).startsWith("vis_"));

      const now = performance.now();
      const seats = shuffleArray(this.def.tableSeats || [{ x: 4, y: 8 }, { x: 8, y: 8 }, { x: 12, y: 8 }]);
      let seatIdx = 0;

      // 1. Place live Quest-Giver Patron(s) at random table seat(s)
      const patrons = this.hooks?.getTavernPatrons ? (this.hooks.getTavernPatrons() || []) : [];
      patrons.forEach(p => {
        if (seatIdx >= seats.length) return;
        const pos = seats[seatIdx++];
        const tokImg = PATRON_TOKEN_POOL[hashStr(String(p.id || p.name)) % PATRON_TOKEN_POOL.length];
        getImg(tokImg);
        this.npcs.push({
          id: `patron_${p.id}`,
          name: p.name,
          role: p.role || "Frontier Traveler",
          icon: p.icon || "📜",
          tokenImg: tokImg,
          color: p.hasNewLead ? "#d97706" : "#64748b",
          accent: p.hasNewLead ? "#fde047" : "#cbd5e1",
          x: pos.x,
          y: pos.y,
          waypoints: [{ x: pos.x, y: pos.y }],
          wpIdx: 0,
          speed: 0,
          pauseUntil: Infinity,
          speech: p.hasNewLead ? "Psst! Got a quest lead!" : "",
          speechUntil: p.hasNewLead ? now + 5500 : 0,
          barks: p.hasNewLead ? ["Have you heard the rumor?", "Step closer, adventurer!"] : ["Cheers, hero!", "Fine ale tonight."],
          hasLead: !!p.hasNewLead,
          action: { type: "tavern", mode: "patron", patronId: p.id }
        });
      });

      // 2. Pick 2 brand-new random visiting Inn NPCs (never repeating the previous visit's visitors!)
      const prevSet = new Set(this.lastInnVisitorIds || []);
      let freshPool = INN_VISITOR_POOL.filter(v => !prevSet.has(v.id));
      if (freshPool.length < 2) freshPool = INN_VISITOR_POOL.slice();
      const picked = shuffleArray(freshPool).slice(0, 2);
      if (rotateVisitors) this.lastInnVisitorIds = picked.map(v => v.id);

      picked.forEach((v, idx) => {
        if (seatIdx >= seats.length) return;
        const pos = seats[seatIdx++];
        if (v.tokenImg) getImg(v.tokenImg);
        this.npcs.push({
          ...v,
          x: pos.x,
          y: pos.y,
          waypoints: [{ x: pos.x, y: pos.y }],
          wpIdx: 0,
          speed: 0,
          pauseUntil: Infinity,
          speech: "",
          speechUntil: 0,
          hasLead: false,
          action: { type: "tavern", mode: "ambient", speaker: v.name }
        });
      });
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

      if (def.customBgImg || def.bgImg) getImg(def.customBgImg || def.bgImg, def.bgImg);

      const now = performance.now();
      this.npcs = (def.npcs || []).map((n, i) => {
        if (n.tokenImg) getImg(n.tokenImg);
        const start = (n.waypoints && n.waypoints[0]) || { x: 8, y: 5 };
        return {
          ...n,
          x: start.x,
          y: start.y,
          wpIdx: 0,
          speed: n.speed != null ? n.speed : 1.35,
          pauseUntil: now + 1200 + i * 700,
          speech: "",
          speechUntil: 0,
          hasLead: false
        };
      });

      if (locationId === "tavern") {
        this.refreshTavernPatrons(true);
      }

      this.wanderers = (def.wanderers || []).map((w, i) => {
        if (w.tokenImg) getImg(w.tokenImg);
        const start = w.stops[i % w.stops.length] || { x: 8, y: 7 };
        return {
          ...w,
          x: start.x,
          y: start.y,
          stopIdx: i % w.stops.length,
          speed: 1.55 + (i % 3) * 0.2,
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

    findApproachTileForNpc(npc) {
      if (npc.interactTile && this.isWalkable(npc.interactTile.x, npc.interactTile.y)) {
        return { x: npc.interactTile.x, y: npc.interactTile.y };
      }
      const rx = Math.round(npc.x), ry = Math.round(npc.y);
      if (!npc.behindCounter && this.isWalkable(rx, ry)) return { x: rx, y: ry };
      const candidates = [
        { x: rx, y: ry + 2 }, { x: rx, y: ry + 1 }, { x: rx, y: ry - 1 },
        { x: rx - 1, y: ry }, { x: rx + 1, y: ry },
        { x: rx - 1, y: ry + 1 }, { x: rx + 1, y: ry + 1 }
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
      const hitR = Math.min(cw, ch) * 0.78;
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
        const reach = npc.interactRange || 1.55;
        if (Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= reach) {
          this.triggerNpc(npc);
          return;
        }
        const dest = this.findApproachTileForNpc(npc);
        if (dest) {
          const path = this.findPath(this.hero.x, this.hero.y, dest.x, dest.y);
          if (path.length) {
            this.targetNpcId = npc.id;
            this.walkQueue = path;
            this.stepWalk();
            return;
          }
        }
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
      if (!this.active) return;
      if (this.targetNpcId) {
        const target = this.npcs.find(n => n.id === this.targetNpcId);
        const reach = target?.interactRange || 1.35;
        if (target && Math.hypot(this.hero.x - target.x, this.hero.y - target.y) <= reach) {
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
          const reach = (npc?.interactRange || 1.8) + 0.5;
          if (npc && Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= reach) {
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

      const bumpedNpc = this.npcs.find(n => !n.behindCounter && Math.hypot(nx - n.x, ny - n.y) <= 0.85);
      if (bumpedNpc && (!fromAutoWalk || this.targetNpcId === bumpedNpc.id)) {
        this.stopWalk();
        this.triggerNpc(bumpedNpc);
        return false;
      }

      if (!this.isWalkable(nx, ny)) {
        if (!fromAutoWalk) {
          const counterNpc = this.npcs.find(n => n.behindCounter && Math.hypot(nx - n.x, ny - n.y) <= 1.85);
          if (counterNpc) {
            this.triggerNpc(counterNpc);
          }
        }
        return false;
      }

      this.hero.x = nx;
      this.hero.y = ny;
      if (this.hooks?.sfx) this.hooks.sfx("step");

      if (this.lastInteractedNpcId) {
        const prev = this.npcs.find(n => n.id === this.lastInteractedNpcId);
        const clearDist = (prev?.interactRange || 1.6) + 0.4;
        if (!prev || Math.hypot(nx - prev.x, ny - prev.y) > clearDist) {
          this.lastInteractedNpcId = null;
        }
      }

      if (this.isExit(nx, ny)) {
        this.exit();
        return true;
      }

      if (!fromAutoWalk) {
        const nearNpc = this.npcs.find(n => {
          if (n.id === this.lastInteractedNpcId) return false;
          const triggerDist = n.behindCounter ? 2.15 : 1.15;
          return Math.hypot(nx - n.x, ny - n.y) <= triggerDist;
        });
        if (nearNpc) {
          this.triggerNpc(nearNpc);
        }
      }
      return true;
    },

    interactNearest() {
      if (!this.active) return false;
      let best = null, bestD = 2.7;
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

      const lerp = Math.min(1, dt * 16);
      this.hero.rx += (this.hero.x - this.hero.rx) * lerp;
      this.hero.ry += (this.hero.y - this.hero.ry) * lerp;

      for (const npc of this.npcs) {
        if (!npc.waypoints || npc.waypoints.length <= 1 || npc.speed <= 0) continue;
        if (Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= (npc.behindCounter ? 2.4 : 1.8) || this.hoverNpcId === npc.id) {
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
          if (w.barks && w.barks.length && Math.random() < 0.45 && ts > w.speechUntil) {
            w.speech = w.barks[Math.floor(Math.random() * w.barks.length)];
            w.speechUntil = ts + 2600;
            const nearMerch = this.npcs.find(n => Math.hypot(n.x - w.x, n.y - w.y) <= 2.6);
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

      // 1. Custom generated town interior map (falls back cleanly to sourcebook battlemap until generated!)
      const bgIm = getImg(this.def.customBgImg || this.def.bgImg, this.def.bgImg);
      const usingCustom = !!(bgIm && bgIm._ready && this.def.customBgImg && bgIm.src.indexOf(this.def.customBgImg) !== -1);
      if (bgIm && bgIm._ready) {
        if (!usingCustom && this.def.bgCrop) {
          const c = this.def.bgCrop;
          ctx.drawImage(
            bgIm,
            bgIm.naturalWidth * c.sx,
            bgIm.naturalHeight * c.sy,
            bgIm.naturalWidth * c.sw,
            bgIm.naturalHeight * c.sh,
            0, 0, w, h
          );
        } else {
          ctx.drawImage(bgIm, 0, 0, w, h);
        }
        ctx.fillStyle = "rgba(12, 10, 9, 0.18)";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = this.def.floorStyle === "wood" ? "#3b2314" : this.def.floorStyle === "grass" ? "#2d4425" : "#292524";
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Exit Door Glow
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (this.def.grid[y]?.[x] === "E") {
            ctx.fillStyle = `rgba(217, 119, 6, ${0.38 + 0.22 * pulse})`;
            ctx.fillRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
            ctx.strokeStyle = `rgba(251, 191, 36, ${0.75 + 0.25 * pulse})`;
            ctx.lineWidth = 2.5;
            ctx.strokeRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
          }
        }
      }

      ctx.save();
      ctx.font = `700 ${Math.max(10, Math.round(ch * 0.26))}px Cinzel, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fef3c7";
      ctx.shadowColor = "rgba(0,0,0,0.95)";
      ctx.shadowBlur = 5;
      ctx.fillText("🚪 EXIT TO OAKHAVEN", 9 * cw, 11.5 * ch);
      ctx.restore();

      // 3. Architectural Overlays (shown on fallback maps; custom generated maps draw their own props!)
      if (!usingCustom) {
        for (const p of (this.def.props || [])) {
          this.drawProp(ctx, p, cw, ch, ts);
        }
      }

      // 4. Wandering Townsfolk / Customers (painted circular hero tokens!)
      for (const wr of this.wanderers) {
        this.drawToken(ctx, wr.x, wr.y, cw, ch, {
          icon: wr.icon,
          tokenImg: wr.tokenImg,
          color: wr.color,
          accent: "#e7e5e4",
          scale: 0.40,
          label: wr.name,
          isWanderer: true,
          speech: ts < wr.speechUntil ? wr.speech : "",
          ts
        });
      }

      // 5. Interactive NPC Tokens (painted circular hero tokens!)
      for (const npc of this.npcs) {
        const isHover = this.hoverNpcId === npc.id || this.targetNpcId === npc.id;
        this.drawToken(ctx, npc.x, npc.y, cw, ch, {
          icon: npc.icon,
          tokenImg: npc.tokenImg,
          color: npc.color,
          accent: npc.accent,
          scale: isHover ? 0.52 : 0.46,
          label: npc.name,
          sublabel: npc.role,
          highlight: isHover,
          hasLead: npc.hasLead,
          speech: ts < npc.speechUntil ? npc.speech : "",
          ts
        });
      }

      // 6. Hero Token
      const hx = (this.hero.rx + 0.5) * cw;
      const hy = (this.hero.ry + 0.5) * ch;
      const rad = Math.min(cw, ch) * 0.48;
      const bob = Math.sin(ts / 250) * 1.6;

      ctx.fillStyle = "rgba(0,0,0,0.48)";
      ctx.beginPath();
      ctx.ellipse(hx, hy + rad * 0.65, rad * 0.85, rad * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(251, 191, 36, ${0.55 + 0.35 * pulse})`;
      ctx.lineWidth = 2.8;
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

      // Top instruction banner
      ctx.save();
      ctx.fillStyle = "rgba(12, 10, 9, 0.68)";
      ctx.fillRect(w * 0.16, 4, w * 0.68, Math.max(20, ch * 0.42));
      ctx.font = `600 ${Math.max(10, Math.round(ch * 0.21))}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fef3c7";
      ctx.fillText("Walk up to or click any NPC token to talk • Walk to the bottom door to exit to Oakhaven", w * 0.5, 4 + Math.max(10, ch * 0.21));
      ctx.restore();
    },

    drawProp(ctx, p, cw, ch) {
      const x = p.x * cw, y = p.y * ch;
      const pw = (p.w || 1) * cw, ph = (p.h || 1) * ch;
      ctx.save();
      if (p.type === "label_badge") {
        ctx.font = `700 ${Math.max(9, Math.round(ch * 0.20))}px Cinzel, serif`;
        const tw = ctx.measureText(p.label).width + 16;
        ctx.fillStyle = "rgba(20, 14, 10, 0.82)";
        ctx.fillRect(x - tw * 0.5, y + ch * 0.2, tw, ch * 0.48);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.6)";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x - tw * 0.5, y + ch * 0.2, tw, ch * 0.48);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#fde68a";
        ctx.fillText(p.label, x, y + ch * 0.44);
      } else if (p.type === "stall") {
        ctx.fillStyle = "rgba(0,0,0,0.42)";
        ctx.fillRect(x + 5, y + 5, pw, ph);
        const stripes = 6;
        const sw = pw / stripes;
        for (let i = 0; i < stripes; i++) {
          ctx.fillStyle = i % 2 === 0 ? p.awning : p.stripe;
          ctx.fillRect(x + i * sw, y, sw + 0.5, ph * 0.72);
        }
        ctx.fillStyle = "#5c3a21";
        ctx.fillRect(x + 4, y + ph * 0.72, pw - 8, ph * 0.28);
        ctx.strokeStyle = "#29180d";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, pw, ph);
        ctx.fillStyle = "rgba(20, 14, 10, 0.88)";
        ctx.fillRect(x + pw * 0.06, y + ph * 0.22, pw * 0.88, ph * 0.28);
        ctx.font = `700 ${Math.max(9, Math.round(ch * 0.20))}px Cinzel, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#fef3c7";
        ctx.fillText(`${p.icon || ""} ${p.label}`, x + pw * 0.5, y + ph * 0.36);
      } else if (p.type === "bar" || p.type === "altar" || p.type === "board") {
        ctx.fillStyle = p.type === "altar" ? "rgba(202, 138, 4, 0.85)" : "rgba(92, 52, 24, 0.9)";
        ctx.fillRect(x + 2, y + 3, pw - 4, ph - 6);
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 3, pw - 4, ph - 6);
        if (p.label) {
          ctx.font = `700 ${Math.max(9, Math.round(ch * 0.20))}px Cinzel, serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fef3c7";
          ctx.fillText(p.label, x + pw * 0.5, y + ph * 0.5);
        }
      } else if (p.type === "table") {
        ctx.fillStyle = "rgba(120, 68, 33, 0.92)";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5, y + ph * 0.5, Math.min(pw, ph) * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (p.type === "anvil" || p.type === "workbench" || p.type === "bookshelf" || p.type === "dummy") {
        ctx.fillStyle = p.type === "workbench" ? "rgba(30, 58, 138, 0.88)" : "rgba(68, 64, 60, 0.9)";
        ctx.fillRect(x + 4, y + 4, pw - 8, ph - 8);
        ctx.strokeStyle = p.type === "workbench" ? "#60a5fa" : "#f59e0b";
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
        ctx.fillStyle = "rgba(22, 101, 52, 0.9)";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5, y + ph * 0.5, Math.min(pw, ph) * 0.58, 0, Math.PI * 2);
        ctx.fill();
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
      const r = Math.min(cw, ch) * (opts.scale || 0.45);
      const bob = Math.sin(opts.ts / 320 + gx + gy) * 1.4;

      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.beginPath();
      ctx.ellipse(px, py + r * 0.72, r * 0.88, r * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      if (opts.highlight || opts.hasLead) {
        ctx.strokeStyle = opts.hasLead ? "#fde047" : "#fbbf24";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py + bob, r * 1.18, 0, Math.PI * 2);
        ctx.stroke();
      }

      const tokIm = opts.tokenImg ? getImg(opts.tokenImg) : null;
      if (tokIm && tokIm._ready) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py + bob, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(tokIm, px - r, py + bob - r, r * 2, r * 2);
        ctx.restore();
        ctx.strokeStyle = opts.accent || "#fef3c7";
        ctx.lineWidth = opts.isWanderer ? 1.8 : 2.8;
        ctx.beginPath();
        ctx.arc(px, py + bob, r, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = opts.color || "#475569";
        ctx.beginPath();
        ctx.arc(px, py + bob, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = opts.accent || "#fef3c7";
        ctx.lineWidth = opts.isWanderer ? 1.6 : 2.6;
        ctx.stroke();
        ctx.font = `${Math.round(r * 1.08)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(opts.icon || "🧑", px, py + bob + 1);
      }

      if (opts.hasLead) {
        ctx.fillStyle = "#eab308";
        ctx.beginPath();
        ctx.arc(px + r * 0.8, py + bob - r * 0.8, r * 0.38, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#1c1917";
        ctx.font = `900 ${Math.round(r * 0.54)}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("!", px + r * 0.8, py + bob - r * 0.76);
      }

      if (!opts.isWanderer && opts.label) {
        ctx.font = `700 ${Math.max(9, Math.round(ch * 0.19))}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const tw = ctx.measureText(opts.label).width + 12;
        ctx.fillStyle = "rgba(12, 10, 9, 0.88)";
        ctx.fillRect(px - tw * 0.5, py + r + 3, tw, 16);
        ctx.fillStyle = opts.highlight ? "#fde047" : "#fef3c7";
        ctx.fillText(opts.label, px, py + r + 11);
      }

      if (opts.speech) {
        ctx.font = `600 ${Math.max(9, Math.round(ch * 0.18))}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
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
