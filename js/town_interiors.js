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
        } else im._failed=true;
      };
      im.src = src + (src.includes("interiors/rooms/") ? "?overhead=2" : /interiors\/(settlements\/poi_|streets\/)/.test(src) ? "?living=8" : "");
      imgCache[key] = im;
    }
    return imgCache[key];
  }

  // Sample the actual painted map (including horizontal flips/crops) once.
  // This is a conservative visual suitability hint, not a new movement mask.
  const sceneTerrainCache = new Map();
  function sceneTerrain(def) {
    const im=getImg(def.customBgImg||def.bgImg,def.bgImg);
    if(!im?._ready)return null;
    const key=[im.src,!!def.frame?.flipX,JSON.stringify(def.bgCrop||null)].join("|");
    if(sceneTerrainCache.has(key))return sceneTerrainCache.get(key);
    let score=()=>0;
    try {
      const canvas=document.createElement("canvas");canvas.width=COLS*8;canvas.height=ROWS*8;
      const cx=canvas.getContext("2d",{willReadFrequently:true}),w=canvas.width,h=canvas.height;
      if(def.frame&&def.customBgImg&&im.src.includes(def.customBgImg))global.OAKHAVEN.NortariaLayouts.draw(cx,im,def.frame,w,h);
      else if(def.bgCrop){const c=def.bgCrop;cx.drawImage(im,im.naturalWidth*c.sx,im.naturalHeight*c.sy,im.naturalWidth*c.sw,im.naturalHeight*c.sh,0,0,w,h);}
      else cx.drawImage(im,0,0,w,h);
      const pixels=cx.getImageData(0,0,w,h).data, values=[];
      for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
        let wet=0,dark=0,edges=0;
        for(let dy=0;dy<8;dy++)for(let dx=0;dx<8;dx++){
          const i=((y*8+dy)*w+x*8+dx)*4,r=pixels[i],g=pixels[i+1],b=pixels[i+2],lum=.299*r+.587*g+.114*b;
          if((b>r+20&&g>r+8&&lum<165)||(g>r+14&&b>r+10&&lum<100))wet++;
          if(lum<45)dark++;
          if(dx&&Math.abs(lum-(.299*pixels[i-4]+.587*pixels[i-3]+.114*pixels[i-2]))>45)edges++;
        }
        values.push(wet>=52||dark>=56?8:(wet/64)*3+(dark/64)*3+(edges/64)*1.5);
      }
      score=(x,y)=>values[y*COLS+x]??8;
    }catch(_){/* Canvas unavailable or cross-origin art: use grid/road geometry. */}
    if(sceneTerrainCache.size>=64)sceneTerrainCache.delete(sceneTerrainCache.keys().next().value);
    sceneTerrainCache.set(key,score);return score;
  }

  // 14 distinct rotating Inn Visitors (Innkeeper Bram, Minstrel Lyra, and Tavern Server stay consistent!)
  const INN_VISITOR_POOL = [
    { id: "vis_doran",   name: "Caravan Master Doran",  role: "Merchant Captain",    icon: "🧭", color: "#b45309", accent: "#fde68a", barks: ["Roads north are thick with fog!", "Good wagons are hard to find.", "Oakhaven's ale beats the capital's!"] },
    { id: "vis_sela",    name: "Herbalist Sela",        role: "Thornwood Forager",   icon: "🌿", color: "#15803d", accent: "#86efac", barks: ["Moon-petals bloomed by the brook.", "Watch out for thorn-wolves!", "Care for a sprig of mint?"] },
    { id: "vis_vane",    name: "One-Eyed Corsair Vane", role: "Saltfang Sailor",     icon: "⚓", color: "#0369a1", accent: "#7dd3fc", barks: ["Tide's bringing strange driftwood.", "Never trust a calm reef at dusk.", "Pour another rum, Bram!"] },
    { id: "vis_tovin",   name: "Runescribe Tovin",      role: "Wandering Scholar",   icon: "📜", color: "#4f46e5", accent: "#c7d2fe", barks: ["Old ley-lines hum beneath these hills.", "Found a fragment of an ancient cipher!", "Fascinating stonework in this town."] },
    { id: "vis_brynn",   name: "Tracker Brynn",         role: "Borderland Scout",    icon: "🏹", color: "#166534", accent: "#bbf7d0", barks: ["Fresh tracks past the old abbey.", "Keep your bowstring dry out there.", "Spotted lantern-lights in the pines."] },
    { id: "vis_aldric",  name: "Ser Aldric the Gray",   role: "Retired Knight",      icon: "🛡️", color: "#475569", accent: "#e2e8f0", barks: ["My knees ache when trouble's near.", "Honor first, gold second, young hero.", "Back in my day we fought dragons uphill!"] },
    { id: "vis_pipwick", name: "Tinkerer Pipwick",      role: "Clockwork Peddler",   icon: "⚙️", color: "#0f766e", accent: "#99f6e4", barks: ["Need a brass spring oiled?", "My pocket-compass keeps spinning east!", "Careful—that gear's wound tight!"] },
    { id: "vis_mara",    name: "Fisherwoman Mara",      role: "Coastline Angler",    icon: "🐟", color: "#0284c7", accent: "#bae6fd", barks: ["Something big snapped my nets today!", "Saltfang crabs are getting bolder.", "Best hearthfire on the coast!"] },
    { id: "vis_hal",     name: "Moor-Keeper Hal",       role: "Lantern Tender",      icon: "🕯️", color: "#6b21a8", accent: "#e9d5ff", barks: ["Keep the cairn-lamps lit after sundown.", "The old barrows were restless last night.", "A warm mug chases the moor-chill."] },
    { id: "vis_tor",     name: "Highland Mercenary Tor",role: "Sellsword",           icon: "🪓", color: "#991b1b", accent: "#fca5a5", barks: ["Looking for work that pays in gold!", "Never turn your back on a goblin.", "Cheers to surviving another week!"] },
    { id: "vis_cedric",  name: "Friar Cedric",          role: "Traveling Pilgrim",   icon: "☀️", color: "#ca8a04", accent: "#fef08a", barks: ["Dawn's grace upon your travels.", "The Temple's bells sounded sweet tonight.", "Share bread with strangers, friend."] },
    { id: "vis_krag",    name: "Prospector Krag",       role: "Deep-Delver",         icon: "⛏️", color: "#9a3412", accent: "#fed7aa", barks: ["Struck a vein of iron ore yesterday!", "Dwarven steel never lets you down.", "One more tankard of stout!"] },
    { id: "vis_vespera", name: "Fortune-Teller Vespera",role: "Fey-Touched Mystic",  icon: "🔮", color: "#7e22ce", accent: "#f0abfc", barks: ["Your stars shine bright tonight...", "I see hidden doors in the Outskirts.", "Beware silver smiles in dark halls."] },
    { id: "vis_nibs",    name: "Courier Nibs",          role: "Guild Runner",        icon: "✉️", color: "#047857", accent: "#a7f3d0", barks: ["Just ran twelve miles from the border!", "Fresh bounties went up on the Square!", "My paws are killing me!"] }
  ];

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // 18x12 grids: '#' = wall/counter/obstacle, '.' = walkable, 'E' = exit door to Oakhaven
  const LIVING_TOWN_INTERIORS = new Set(["tavern", "market", "forge", "guild", "stash", "temple", "square"]);

  const INTERIOR_DEFS = {
    tavern: {
      id: "tavern",
      name: "The Rusty Flagon Inn",
      icon: "🍺",
      customBgImg: "images/interiors/town_tavern.jpg",
      bgImg: "images/interiors/town_tavern.jpg",
      floorStyle: "wood",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#......#....###..#",
        "#......#....###..#",
        "#......#.........#",
        "########.........#",
        "#................#",
        "#........##...##.#",
        "#.##.....##......#",
        "#................#",
        "#....##.....##...#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "label_badge", x: 5, y: 4, label: "🍺 BAR COUNTER" }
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
          interactRange: 3.8,
          interactTile: { x: 5, y: 5 },
          waypoints: [{ x: 3, y: 3 }, { x: 5, y: 3 }, { x: 6, y: 3 }, { x: 4, y: 2 }],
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
          waypoints: [{ x: 13, y: 3 }, { x: 14, y: 3 }, { x: 15, y: 4 }],
          barks: ["♪ A ballad of Oakhaven... ♪", "Care for a frontier tale?", "♪ Raise your flagons high! ♪"],
          action: { type: "tavern", mode: "ambient", speaker: "Minstrel Lyra" }
        }
      ],
      // 9 distinct table seats shuffled every visit so Quest Patrons, Travelers & random visitors sit around the room!
      tableSeats: [
        { x: 4, y: 7 },
        { x: 4, y: 9 },
        { x: 8, y: 6 },
        { x: 11, y: 7 },
        { x: 11, y: 9 },
        { x: 13, y: 6 },
        { x: 6, y: 8 },
        { x: 15, y: 7 },
        { x: 2, y: 6 }
      ],
      // Consistent Waitress strolling between bar and tables
      wanderers: [
        { name: "Tavern Waitress", fixedPortrait: true, icon: "🍻", tokenImg: "images/tokens/halfling_bard.png", color: "#b45309", stops: [{ x: 5, y: 5 }, { x: 8, y: 5 }, { x: 12, y: 6 }, { x: 11, y: 8 }, { x: 4, y: 8 }], barks: ["Hot ale coming through!", "Another round?", "Fresh from the keg!"] }
      ]
    },

    market: {
      id: "market",
      name: "Oakhaven Market Courtyard",
      icon: "⚖️",
      customBgImg: "images/interiors/town_market.jpg",
      bgImg: "images/interiors/town_market.jpg",
      floorStyle: "cobble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "##.#####..####...#",
        "##.#####..####...#",
        "##.#####..####...#",
        "##.#####..####...#",
        "#................#",
        "#....##......#####",
        "#....##......#####",
        "#..###.......#####",
        "#..###...........#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "stall", x: 3, y: 1, w: 5, h: 4, awning: "#b91c1c", stripe: "#fef3c7", label: "IRONCLAD ARMORY", icon: "⚔️" },
        { type: "stall", x: 10, y: 1, w: 4, h: 4, awning: "#047857", stripe: "#d1fae5", label: "BRAMBLE'S APOTHECARY", icon: "🧪" },
        { type: "stall", x: 13, y: 6, w: 4, h: 3, awning: "#6d28d9", stripe: "#ede9fe", label: "STARWEAVER'S CURIOS", icon: "🔮" }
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
          waypoints: [{ x: 4, y: 5 }, { x: 5, y: 5 }, { x: 6, y: 5 }, { x: 7, y: 5 }],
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
          waypoints: [{ x: 10, y: 5 }, { x: 11, y: 5 }, { x: 12, y: 5 }, { x: 13, y: 5 }],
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
        { name: "Town Baker", icon: "🥖", tokenImg: "images/tokens/human_bard.png", color: "#a16207", stops: [{ x: 3, y: 5 }, { x: 11, y: 5 }, { x: 8, y: 8 }, { x: 10, y: 7 }], barks: ["Two health draughts, please!", "Fine blade there, Borin!", "What a lively morning!"] },
        { name: "Caravan Guard", icon: "🛡️", tokenImg: "images/tokens/half_orc_warrior.png", color: "#475569", stops: [{ x: 8, y: 5 }, { x: 10, y: 6 }, { x: 9, y: 9 }, { x: 2, y: 7 }], barks: ["Need a tougher shield.", "Heard wolves on the trail.", "Got any alchemist bombs?"] },
        { name: "Village Herbalist", icon: "🌿", tokenImg: "images/tokens/piney_druid.png", color: "#15803d", stops: [{ x: 11, y: 5 }, { x: 10, y: 8 }, { x: 7, y: 6 }, { x: 7, y: 9 }], barks: ["Lovely glowcap spores!", "Any moonstone trinkets?", "Good day, Miri!"] },
        { name: "Young Scribe", icon: "📜", tokenImg: "images/tokens/erina_arcanist.png", color: "#1d4ed8", stops: [{ x: 11, y: 7 }, { x: 4, y: 6 }, { x: 8, y: 3 }, { x: 6, y: 9 }], barks: ["Fascinating rune-work!", "Are those from the Spire?", "Just browsing today!"] }
      ]
    },

    forge: {
      id: "forge",
      name: "Forge & Arcane Workbench",
      icon: "⚒️",
      customBgImg: "images/interiors/town_forge.jpg",
      bgImg: "images/interiors/town_forge.jpg",
      floorStyle: "stone",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#...###....####..#",
        "#...###....####..#",
        "#...###....####..#",
        "#.....##........##",
        "#.....##........##",
        "#...##..........##",
        "#...............##",
        "#...............##",
        "#...............##",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "anvil", x: 4, y: 6, w: 2, h: 1, label: "FORGE ANVIL" },
        { type: "workbench", x: 11, y: 1, w: 4, h: 3, label: "ARCANE BENCH" }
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
          waypoints: [{ x: 3, y: 4 }, { x: 4, y: 5 }, { x: 3, y: 6 }, { x: 5, y: 7 }],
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
          waypoints: [{ x: 11, y: 4 }, { x: 12, y: 4 }, { x: 13, y: 4 }, { x: 14, y: 5 }],
          barks: ["Runed shards ready to bind!", "Brew potions & arcane relics!", "Mind the glowing runes!"],
          action: { type: "forge", cat: "consumable" }
        }
      ],
      wanderers: [
        { name: "Forge Apprentice", fixedPortrait: true, icon: "🔥", tokenImg: "images/tokens/dwarf_barbarian.png", color: "#9a3412", stops: [{ x: 7, y: 6 }, { x: 9, y: 4 }, { x: 10, y: 7 }, { x: 8, y: 9 }], barks: ["Hauling fresh iron ore!", "Pumping the bellows!", "Watch the sparks!"] }
      ]
    },

    guild: {
      id: "guild",
      name: "Adventurer's Guildhall",
      icon: "⚔️",
      customBgImg: "images/interiors/town_guild.jpg",
      bgImg: "images/interiors/town_guild.jpg",
      floorStyle: "timber",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#...........######",
        "###....####.....##",
        "###....####.....##",
        "###...#....#....##",
        "###...........####",
        "###...........####",
        "###...#....#....##",
        "###.............##",
        "###.............##",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "table", x: 7, y: 2, w: 4, h: 2, label: "WAR TABLE" },
        { type: "bookshelf", x: 14, y: 5, w: 2, h: 2, label: "ARCANE ARCHIVE" },
        { type: "dummy", x: 1, y: 2, w: 2, h: 6, label: "TRAINING YARD" }
      ],
      npcs: [
        {
          id: "npc_guild_stats",
          name: "Master-at-Arms Varek",
          role: "Attribute Training",
          icon: "⚔️",
          tokenImg: "images/tokens/human_warrior.png",
          color: "#b91c1c",
          accent: "#fca5a5",
          waypoints: [{ x: 3, y: 4 }, { x: 4, y: 5 }, { x: 3, y: 6 }, { x: 4, y: 7 }],
          barks: ["Sharpen your Might and Agility!", "Discipline wins every duel.", "Ready for attribute drills?"],
          action: { type: "guild", focus: "stats" }
        },
        {
          id: "npc_guild_skills",
          name: "Ranger-Captain Thorne",
          role: "Skill Mastery",
          icon: "🏹",
          tokenImg: "images/tokens/catfolk_ranger.png",
          color: "#15803d",
          accent: "#86efac",
          waypoints: [{ x: 7, y: 4 }, { x: 8, y: 4 }, { x: 9, y: 4 }, { x: 10, y: 4 }],
          barks: ["Master Stealth, Traps, or Survival!", "Sharp instincts keep you alive.", "Let's hone your fieldcraft!"],
          action: { type: "guild", focus: "skills" }
        },
        {
          id: "npc_guild_spells",
          name: "Archivist Seraphina",
          role: "Arcane Spell Study",
          icon: "📖",
          tokenImg: "images/tokens/elf_theurge.png",
          color: "#4f46e5",
          accent: "#c7d2fe",
          waypoints: [{ x: 13, y: 4 }, { x: 13, y: 5 }, { x: 13, y: 6 }, { x: 13, y: 7 }],
          barks: ["Study new combat incantations!", "New scrolls to decipher?", "Knowledge is the sharpest blade."],
          action: { type: "guild", focus: "spells" }
        }
      ],
      wanderers: [
        { name: "Guild Squire", fixedPortrait: true, icon: "🛡️", tokenImg: "images/tokens/human_monk.png", color: "#64748b", stops: [{ x: 5, y: 8 }, { x: 8, y: 8 }, { x: 12, y: 8 }, { x: 8, y: 6 }], barks: ["Polishing the shields!", "Hoping to earn my crest!", "Guildmaster is watching!"] }
      ]
    },

    stash: {
      id: "stash",
      name: "Oakhaven Vault",
      icon: "🔐",
      customBgImg: "images/interiors/town_stash.jpg",
      bgImg: "images/interiors/town_stash.jpg",
      floorStyle: "marble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#####..####..#####",
        "#####..####..#####",
        "#................#",
        "##################",
        "##################",
        "#................#",
        "#................#",
        "#.##..#....#..##.#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "bar", x: 3, y: 4, w: 12, h: 2, label: "VAULT TELLER COUNTER" }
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
          interactRange: 3.8,
          interactTile: { x: 8, y: 6 },
          waypoints: [{ x: 7, y: 3 }, { x: 8, y: 3 }, { x: 9, y: 3 }, { x: 10, y: 3 }],
          barks: ["Your treasures are secure.", "Deposit gold before venturing out!", "Unlock extra stash tabs anytime."],
          action: { type: "stash" }
        }
      ],
      wanderers: [
        { name: "Vault Guard", fixedPortrait: true, icon: "🛡️", tokenImg: "images/tokens/gearforged_paladin.png", color: "#334155", stops: [{ x: 5, y: 6 }, { x: 5, y: 9 }, { x: 12, y: 9 }, { x: 12, y: 6 }], barks: ["All seals intact.", "Move along, citizen.", "Ironclad security."] }
      ]
    },

    temple: {
      id: "temple",
      name: "Temple of the Dawn",
      icon: "☀️",
      customBgImg: "images/interiors/town_temple.jpg",
      bgImg: "images/interiors/town_temple.jpg",
      floorStyle: "sanctuary",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "##################",
        "####..........####",
        "##..............##",
        "##.##.#....#.##.##",
        "##.##...##...##.##",
        "##.##...##...##.##",
        "##.##.#....#.##.##",
        "##..............##",
        "####..........####",
        "########..########",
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
          tokenImg: "images/tokens/kariv_human_cleric.jpg",
          color: "#eab308",
          accent: "#fef08a",
          waypoints: [{ x: 8, y: 3 }, { x: 9, y: 3 }, { x: 7, y: 3 }, { x: 10, y: 3 }],
          barks: ["May the Dawn mend your wounds.", "Seek a blessing before battle.", "Peace be upon you, traveler."],
          action: { type: "temple" }
        }
      ],
      wanderers: [
        { name: "Dawn Acolyte", fixedPortrait: true, icon: "🕯️", tokenImg: "images/tokens/elf_cleric.png", color: "#ca8a04", stops: [{ x: 5, y: 3 }, { x: 5, y: 8 }, { x: 12, y: 8 }, { x: 12, y: 3 }], barks: ["Lighting the morning tapers.", "Dawn's light guides us.", "Blessings on your journey."] }
      ]
    },

    square: {
      id: "square",
      name: "Town Square & World Map",
      icon: "🗺️",
      customBgImg: "images/interiors/town_square.jpg",
      bgImg: "images/interiors/town_square.jpg",
      floorStyle: "cobble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "##.....####.....##",
        "##.....####.....##",
        "##..............##",
        "##.....####.....##",
        "####...####.....##",
        "####...####.....##",
        "####...####.....##",
        "##..............##",
        "##..............##",
        "##..............##",
        "########EE########"
      ],
      props: [
        { type: "board", x: 7, y: 1, w: 4, h: 2, label: "OAKHAVEN WORLD MAP" },
        { type: "oak", x: 7, y: 4, w: 4, h: 4, label: "GREAT OAK" }
      ],
      npcs: [
        {
          id: "npc_questboard",
          name: "Oakhaven World Map",
          role: "Charted Frontier & Landmarks",
          icon: "🗺️",
          color: "#d97706",
          accent: "#fde68a",
          waypoints: [{ x: 8, y: 3 }],
          barks: ["Study the charted frontier!", "Check your Hero Journal for rumors!"],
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
          waypoints: [{ x: 6, y: 3 }, { x: 11, y: 3 }, { x: 11, y: 8 }, { x: 6, y: 8 }],
          barks: ["Hear ye! New quests posted!", "Visit the Tavern for rumors!", "Oakhaven stands strong!"],
          action: { type: "square" }
        }
      ],
      wanderers: [
        { name: "Townsfolk", icon: "🧑", tokenImg: "images/tokens/human_rogue.png", color: "#57534e", stops: [{ x: 4, y: 3 }, { x: 13, y: 3 }, { x: 13, y: 8 }, { x: 5, y: 8 }], barks: ["Fine shade under the Oak.", "Did you see the new bounty?", "Good morning!"] },
        { name: "Watchman", fixedPortrait: true, icon: "⚔️", tokenImg: "images/tokens/human_paladin.png", color: "#475569", stops: [{ x: 5, y: 5 }, { x: 13, y: 5 }, { x: 10, y: 9 }, { x: 7, y: 9 }], barks: ["All quiet on the Square.", "Keep your blade sharp.", "Greetings, adventurer."] }
      ]
    },

    outskirts: {
      id: "outskirts",
      name: "Oakhaven Outskirts Trailhead",
      icon: "🧭",
      isOutskirts: true,
      nodeType: "trailhead",
      nortariaBiome: "emerald_heartland",
      zoneId: "thornwood",
      customBgImg: "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v1.jpg",
      bgImg: "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v1.jpg",
      floorStyle: "grass",
      spawn: { x: 8, y: 10 },
      spawnsByDir: { south: { x: 8, y: 9 }, north: { x: 8, y: 2 }, west: { x: 2, y: 5 }, east: { x: 15, y: 5 } },
      grid: [
        "#######....#######",
        "#######....#######",
        "##..............##",
        "##..............##",
        "..................",
        "..................",
        "..................",
        "##..............##",
        "##..............##",
        "##..............##",
        "#######....#######",
        "#######EEEE#######"
      ],
      props: [],
      npcs: [],
      wanderers: [],
      triggerZones: []
    }
  };

  const NORTARIA_DEFAULT_SPOTS = {
    west: { x1: 0, y1: 4, x2: 1, y2: 6, walkTo: { x: 0, y: 5 }, spawn: { x: 2, y: 5 } },
    east: { x1: 16, y1: 4, x2: 17, y2: 6, walkTo: { x: 17, y: 5 }, spawn: { x: 15, y: 5 } },
    north: { x1: 7, y1: 0, x2: 10, y2: 1, walkTo: { x: 8, y: 0 }, spawn: { x: 8, y: 2 } },
    south: { x1: 7, y1: 10, x2: 10, y2: 11, walkTo: { x: 8, y: 11 }, spawn: { x: 8, y: 9 } }
  };
  function nortariaExitSpot(node, dir) {
    return (node.exitSpots && node.exitSpots[dir]) || NORTARIA_DEFAULT_SPOTS[dir];
  }

  function makeNortariaOutskirtsGrid(node) {
    const exits = node.exits || {};
    const hasNorth = !!exits.north;
    const hasSouth = !!exits.south && exits.south.targetId !== "oakhaven";
    const isTrailhead = node.id === "outskirts";
    const isDeadEnd = !node.district && !node.isQuestEntrance && Object.keys(exits).length === 1;
    const hasWest = !!exits.west;
    const hasEast = !!exits.east;
    const rows = [];
    for (let y = 0; y < ROWS; y++) {
      let row = "";
      for (let x = 0; x < COLS; x++) {
        if (y >= 2 && y <= 9 && x >= 2 && x <= 15) {
          // Keep characters off sheer frame borders on dead-ends; keep trails/bends/entrances open for off-path exploration.
          if (isDeadEnd && ((hasEast && (x < 4 || y < 3 || y > 8)) ||
              (hasSouth && (y < 4 || x < 3 || x > 14)) ||
              (hasNorth && (y > 8 || x < 3 || x > 14)))) {
            row += "#";
            continue;
          }
          if (node.district) {
            const plaza = y >= 4 && y <= 7;
            const avenue = (x === 8 || x === 9) && (y < 4 ? hasNorth : hasSouth);
            row += plaza || avenue ? "." : "#";
            continue;
          }
          if (node.id === "poi_emberton" && x >= 8 && x <= 9 && y >= 4 && y <= 6) {
            row += "#";
            continue;
          }
          row += ".";
          continue;
        }
        if (isTrailhead && y === 11 && x >= 7 && x <= 10) {
          row += "E";
          continue;
        }
        if (isTrailhead && y === 10 && x >= 7 && x <= 10) {
          row += ".";
          continue;
        }
        const inSpot = (dir) => {
          const s = nortariaExitSpot(node, dir);
          return x >= s.x1 && x <= s.x2 && y >= s.y1 && y <= s.y2;
        };
        if ((hasNorth && inSpot("north")) || (hasSouth && inSpot("south")) || (hasWest && inSpot("west")) || (hasEast && inSpot("east"))) {
          row += ".";
          continue;
        }
        row += "#";
      }
      rows.push(row);
    }
    return rows;
  }

  function buildNortariaTriggerZones(node) {
    const exits = node.exits || {};
    const zones = [];
    const zoneId = node.legacyEncounterBiome || "thornwood";
    if (exits.west) {
      zones.push({
        id: "tr_west",
        dir: "west",
        label: `⬅️ ${exits.west.destLabel || "West Road"}`,
        undiscoveredLabel: exits.west.undiscoveredLabel ? `⬅️ ${exits.west.undiscoveredLabel}` : null,
        isQuestEntranceSpur: !!exits.west.isQuestEntranceSpur,
        destLocId: exits.west.destLocId || null,
        x1: nortariaExitSpot(node, "west").x1, y1: nortariaExitSpot(node, "west").y1, x2: nortariaExitSpot(node, "west").x2, y2: nortariaExitSpot(node, "west").y2,
        walkTo: nortariaExitSpot(node, "west").walkTo,
        spawnDir: exits.west.toDir || "east",
        zoneId,
        nortariaBiome: node.biome,
        targetId: exits.west.targetId
      });
    }
    if (exits.east) {
      zones.push({
        id: "tr_east",
        dir: "east",
        label: `➡️ ${exits.east.destLabel || "East Road"}`,
        undiscoveredLabel: exits.east.undiscoveredLabel ? `➡️ ${exits.east.undiscoveredLabel}` : null,
        isQuestEntranceSpur: !!exits.east.isQuestEntranceSpur,
        destLocId: exits.east.destLocId || null,
        x1: nortariaExitSpot(node, "east").x1, y1: nortariaExitSpot(node, "east").y1, x2: nortariaExitSpot(node, "east").x2, y2: nortariaExitSpot(node, "east").y2,
        walkTo: nortariaExitSpot(node, "east").walkTo,
        spawnDir: exits.east.toDir || "west",
        zoneId,
        nortariaBiome: node.biome,
        targetId: exits.east.targetId
      });
    }
    if (exits.north) {
      zones.push({
        id: "tr_north",
        dir: "north",
        label: `⬆️ ${exits.north.destLabel || "North Road"}`,
        undiscoveredLabel: exits.north.undiscoveredLabel ? `⬆️ ${exits.north.undiscoveredLabel}` : null,
        isQuestEntranceSpur: !!exits.north.isQuestEntranceSpur,
        destLocId: exits.north.destLocId || null,
        x1: nortariaExitSpot(node, "north").x1, y1: nortariaExitSpot(node, "north").y1, x2: nortariaExitSpot(node, "north").x2, y2: nortariaExitSpot(node, "north").y2,
        walkTo: nortariaExitSpot(node, "north").walkTo,
        spawnDir: exits.north.toDir || "south",
        zoneId,
        nortariaBiome: node.biome,
        targetId: exits.north.targetId
      });
    }
    if (exits.south && exits.south.targetId !== "oakhaven") {
      zones.push({
        id: "tr_south",
        dir: "south",
        label: `⬇️ ${exits.south.destLabel || "South Road"}`,
        undiscoveredLabel: exits.south.undiscoveredLabel ? `⬇️ ${exits.south.undiscoveredLabel}` : null,
        isQuestEntranceSpur: !!exits.south.isQuestEntranceSpur,
        destLocId: exits.south.destLocId || null,
        x1: nortariaExitSpot(node, "south").x1, y1: nortariaExitSpot(node, "south").y1, x2: nortariaExitSpot(node, "south").x2, y2: nortariaExitSpot(node, "south").y2,
        walkTo: nortariaExitSpot(node, "south").walkTo,
        spawnDir: exits.south.toDir || "north",
        zoneId,
        nortariaBiome: node.biome,
        targetId: exits.south.targetId
      });
    }
    return zones;
  }

  let nortariaInteriorsRegistered = false;
  function registerNortariaGraphInteriors() {
    const graphNodes = global.OAKHAVEN?.worldMap?.GRAPH_NODES || global.OAKHAVEN?.NORTARIA_WORLD_GRAPH?.nodes;
    if (!graphNodes) return false;
    Object.values(graphNodes).forEach((rawNode) => {
      if (!rawNode || !rawNode.id || rawNode.id === "oakhaven") return;
      const art = global.OAKHAVEN.NortariaLayouts.layout(rawNode);
      const node = { ...rawNode, exitSpots: art.exitSpots, bend: art.bend, centeredRoad: art.centeredRoad };
      const isSwamp = node.biome === "shadowfen";
      const isGrass = node.biome === "emerald_heartland" || node.biome === "sylvan_canopy";
      INTERIOR_DEFS[node.id] = {
        id: node.id,
        name: node.name,
        icon: node.icon || "🗺️",
        isOutskirts: true,
        nodeType: node.nodeType,
        graphNode: rawNode,
        isApproach: !!rawNode.approach,
        isQuestEntrance: !!node.isQuestEntrance,
        questId: node.questId || null,
        fxTheme: node.fxTheme || null,
        parentLocId: node.parentLocId || null,
        nortariaBiome: node.biome,
        zoneId: node.legacyEncounterBiome || "thornwood",
        isSettlement: !!node.isSettlement,
        customBgImg: art.frames[0]?.src || art.road,
        frames: art.frames,
        bgImg: node.fallbackImg || node.img,
        floorStyle: isGrass ? "grass" : (isSwamp ? "stone" : "stone"),
        spawn: node.id === "outskirts" ? { x: 8, y: 10 } : (node.isQuestEntrance ? { x: 9, y: 9 } : (art.bend || { x: node.id === "poi_emberton" ? 7 : 8, y: 5 })),
        spawnsByDir: {
          south: nortariaExitSpot(node, "south").spawn,
          north: nortariaExitSpot(node, "north").spawn,
          west: nortariaExitSpot(node, "west").spawn,
          east: nortariaExitSpot(node, "east").spawn
        },
        grid: makeNortariaOutskirtsGrid(node),
        props: [],
        npcs: [],
        wanderers: [],
        encounterRoadBend: art.bend || null,
        triggerZones: buildNortariaTriggerZones(node),
        sceneZones: Array.isArray(node.sceneZones) ? node.sceneZones : []
      };
      if (node.district) global.OAKHAVEN.settlementRooms.register(node, INTERIOR_DEFS);
    });
    registerMassiveWildernessInteriors();
    nortariaInteriorsRegistered = true;
    return true;
  }

  function registerMassiveWildernessInteriors() {
    const mw = global.OAKHAVEN?.MASSIVE_WILDERNESS;
    if (!mw || !Array.isArray(mw.CLUSTERS)) return 0;
    let count = 0;
    mw.CLUSTERS.forEach((cluster) => {
      Object.entries(cluster.quads || {}).forEach(([qKey, q]) => {
        if (!q || !q.id) return;
        const exits = q.exits || {};
        const pseudoNode = {
          id: q.id,
          name: q.name,
          biome: cluster.biome,
          legacyEncounterBiome: cluster.legacyEncounterBiome || "thornwood",
          exits,
          exitSpots: q.exitSpots || {},
          isMassiveWilderness: true
        };
        const tzs = buildNortariaTriggerZones(pseudoNode).map((tz) => {
          const exDef = exits[tz.dir];
          tz.landing = !!q.exitSpots?.[tz.dir]?.landing;
          if (exDef?.external) {
            tz.isMassiveExternalExit = true;
            tz.externalRole = exDef.role || "exitB";
          }
          return tz;
        });
        INTERIOR_DEFS[q.id] = {
          id: q.id,
          name: q.name,
          icon: cluster.icon || "🗺️",
          isOutskirts: true,
          isMassiveWilderness: true,
          massiveClusterId: cluster.id,
          massiveQuadKey: qKey,
          nodeType: "massive",
          nortariaBiome: cluster.biome,
          zoneId: cluster.legacyEncounterBiome || "thornwood",
          fxTheme: cluster.fxTheme || "forest",
          isSettlement: false,
          customBgImg: q.img,
          frames: [{ src: q.img }],
          bgImg: q.img,
          floorStyle: cluster.biome === "emerald_heartland" ? "grass" : "stone",
          spawn: q.spawn || { x: 8, y: 5 },
          spawnsByDir: {
            south: nortariaExitSpot(pseudoNode, "south").spawn,
            north: nortariaExitSpot(pseudoNode, "north").spawn,
            west: nortariaExitSpot(pseudoNode, "west").spawn,
            east: nortariaExitSpot(pseudoNode, "east").spawn
          },
          grid: makeNortariaOutskirtsGrid(pseudoNode),
          props: [],
          npcs: [],
          wanderers: [],
          triggerZones: tzs,
          sceneZones: []
        };
        count++;
      });
    });
    return count;
  }
  registerNortariaGraphInteriors();
  INTERIOR_DEFS.market = global.OAKHAVEN.SettlementMarkets.room(INTERIOR_DEFS.market,global.OAKHAVEN.SettlementMarkets.location("oakhaven_village"));

  const Interiors = {
    COLS,
    ROWS,
    active: false,
    locationId: null,
    def: null,
    hero: { x: 8, y: 10, rx: 8, ry: 10, speech: "", speechUntil: 0, speechVariant: "hero" },
    walkQueue: [],
    walkTimer: null,
    targetNpcId: null,
    targetQuestSpot: null,
    lastInteractedNpcId: null,
    hoverNpcId: null,
    hoverTriggerId: null,
    exitLightUntil: 0,
    _exitGlowAlpha: {},
    npcs: [],
    wanderers: [],
    partyFollowers: [],
    exploringCompIds: new Set(),
    nextPerceptionClueTs: 0,
    dialogueQueue: null,
    heroTrail: [],
    lastInnVisitorIds: [],
    lastTickTs: 0,
    hooks: null,

    resetPerceptionClueTimer(now = performance.now()) {
      this.nextPerceptionClueTs = now + 100000 + Math.random() * 100000;
    },

    cancelDialogueSequence() {
      this.dialogueQueue = null;
      if (this.hero) {
        this.hero.speech = "";
        this.hero.speechUntil = 0;
        this.hero.speechVariant = "hero";
      }
      if (Array.isArray(this.partyFollowers)) {
        for (const f of this.partyFollowers) {
          if (!f) continue;
          f.speech = "";
          f.speechUntil = 0;
        }
      }
    },

    playDialogueSequence(lines, opts = {}) {
      this.cancelDialogueSequence();
      if (!Array.isArray(lines) || !lines.length) return;
      const now = performance.now();
      this.dialogueQueue = {
        lines: lines.filter(l => l && l.text).slice(),
        idx: 0,
        nextAt: now + (opts.initialDelayMs ?? 650),
        currentUntil: 0,
        onDone: typeof opts.onDone === "function" ? opts.onDone : null
      };
      if (!this.dialogueQueue.lines.length) this.dialogueQueue = null;
    },

    updateDialogueSequence(ts) {
      const dq = this.dialogueQueue;
      if (!dq) return;
      if (!this.active || global.OAKHAVEN?.CampRest?.isActive?.() || this.activeRandomEncounter?.phase === "animating") {
        this.cancelDialogueSequence();
        return;
      }
      if (dq.idx >= dq.lines.length) {
        if (ts >= (dq.currentUntil || 0)) {
          const doneCb = dq.onDone;
          this.dialogueQueue = null;
          if (doneCb) doneCb();
        }
        return;
      }
      if (ts < dq.nextAt) return;

      // Clear any lingering bubble from the previous speaker so dialogue reads one beat at a time
      if (this.hero) {
        this.hero.speech = "";
        this.hero.speechUntil = 0;
      }
      for (const f of (this.partyFollowers || [])) {
        if (!f) continue;
        f.speech = "";
        f.speechUntil = 0;
      }

      const line = dq.lines[dq.idx++];
      const dur = Math.max(3000, Math.min(5200, 1900 + String(line.text || "").length * 42));
      const targetFollower = line.speakerId && line.speakerId !== "hero"
        ? (this.partyFollowers || []).find(f => f && !f.downed && f.id === line.speakerId)
        : null;

      if (targetFollower) {
        targetFollower.speech = line.text;
        targetFollower.speechUntil = ts + dur;
      } else {
        this.hero.speech = line.text;
        this.hero.speechUntil = ts + dur;
        this.hero.speechVariant = (!line.speakerId || line.speakerId === "hero") ? "hero" : "party";
      }
      dq.currentUntil = ts + dur;
      dq.nextAt = ts + dur + 340;
    },

    revealExitsWithLight(durationMs = 2400) {
      this.exitLightUntil = performance.now() + durationMs;
    },

    snapWalkableTile(x, y) {
      const gx = Math.max(1, Math.min(COLS - 2, Math.round(x)));
      const gy = Math.max(1, Math.min(ROWS - 2, Math.round(y)));
      if (this.isWalkable(gx, gy)) return { x: gx, y: gy };
      let best = null, bestD = Infinity;
      // Old saves and quest markers may now lie well beyond the edge of a cliff.
      const radius = this.def?.isOutskirts ? Math.max(COLS, ROWS) : 4;
      for (let r = 1; r <= radius && r <= bestD; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const cx = gx + dx, cy = gy + dy;
            if (cx >= 1 && cx <= COLS - 2 && cy >= 1 && cy <= ROWS - 2 && this.isWalkable(cx, cy)) {
              const d = Math.hypot(dx, dy);
              if (d < bestD) { bestD = d; best = { x: cx, y: cy }; }
            }
          }
        }
      }
      return best || { x: this.hero.x, y: this.hero.y };
    },

    getActiveQuestSpots() {
      if (!this.active || !this.def || !this.hooks?.getMapQuestSpots) return [];
      const raw = this.hooks.getMapQuestSpots(this.locationId) || [];
      return raw.map((sp) => {
        const pt = this.snapWalkableTile(sp.x ?? 9, sp.y ?? 3);
        return { ...sp, x: pt.x, y: pt.y };
      });
    },

    getTriggerZoneLabel(tz) {
      if (!tz) return "Trail";
      if (tz.isQuestEntranceSpur && tz.undiscoveredLabel && this.hooks?.isWorldTileDiscovered && !this.hooks.isWorldTileDiscovered(tz.targetId)) {
        return tz.undiscoveredLabel;
      }
      return tz.label || "Trail";
    },

    init(hooks) {
      this.hooks = hooks || {};
      if (!nortariaInteriorsRegistered) registerNortariaGraphInteriors();
    },

    isInn() { return (this.def?.service || this.locationId) === "tavern"; },

    // Resets the cached Inn visitors & table seating (called ONLY on Inn Rest or Quest Completion)
    resetTavernCrowd() {
      if (this.currentInnLayout?.visitorIds?.length) {
        this.lastInnVisitorIds = this.currentInnLayout.visitorIds.slice();
      }
      this.currentInnLayout = null;
      if (this.active && this.isInn()) {
        this.refreshTavernPatrons(true);
      }
    },

    // Spawns live Quest-Giver Patron(s) + 2 Inn Visitors.
    // Keeps the exact same visitors & table seats until forceRotate=true (Inn Rest or Quest Completion)!
    refreshTavernPatrons(forceRotate = false, entering = false) {
      if (!this.active || !this.isInn() || !this.def) return;
      // Keep consistent house staff: Innkeeper Bram, Waitress Mira & Minstrel Lyra
      this.npcs = this.npcs.filter(n => !String(n.id).startsWith("patron_") && !String(n.id).startsWith("vis_") && !String(n.id).startsWith("trav_"));

      const now = performance.now();
      const baseSeats = this.def.tableSeats || [{ x: 4, y: 8 }, { x: 8, y: 8 }, { x: 12, y: 8 }];

      if (forceRotate || !this.currentInnLayout) {
        const prevSet = new Set(this.lastInnVisitorIds || []);
        let freshPool = INN_VISITOR_POOL.filter(v => !prevSet.has(v.id));
        if (freshPool.length < 2) freshPool = INN_VISITOR_POOL.slice();
        const picked = shuffleArray(freshPool).slice(0, 2);
        this.currentInnLayout = {
          seatOrder: shuffleArray(baseSeats),
          visitorIds: picked.map(v => v.id)
        };
        this.lastInnVisitorIds = this.currentInnLayout.visitorIds.slice();
      }

      const seats = this.currentInnLayout.seatOrder;
      let seatIdx = 0;

      // 1. Place live Quest-Giver Patron(s) at their assigned table seat(s)
      const patrons = this.hooks?.getTavernPatrons ? (this.hooks.getTavernPatrons() || []) : [];
      patrons.forEach(p => {
        if (seatIdx >= seats.length) return;
        const pos = seats[seatIdx++];
        this.npcs.push({
          id: `patron_${p.id}`,
          name: p.name,
          role: p.role || "Frontier Traveler",
          icon: p.icon || "🍺",
          color: "#64748b",
          accent: "#cbd5e1",
          x: pos.x,
          y: pos.y,
          waypoints: [{ x: pos.x, y: pos.y }],
          wpIdx: 0,
          speed: 0,
          pauseUntil: Infinity,
          speech: "",
          speechUntil: 0,
          barks: ["Cheers, traveler.", "Fine ale tonight.", "Pull up a stool if you're resting."],
          hasLead: false,
          action: { type: "tavern", mode: "patron", patronId: p.id }
        });
      });

      // 2. Place the current Inn's 2 visiting NPCs at their assigned table seats
      const pickedVisitors = (this.currentInnLayout.visitorIds || [])
        .map(id => INN_VISITOR_POOL.find(v => v.id === id))
        .filter(Boolean);

      pickedVisitors.forEach((v) => {
        if (seatIdx >= seats.length) return;
        const pos = seats[seatIdx++];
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

      // 3. Place the Inn's visiting Travelers (NO visual highlight — talk to them or tip Bram 10 GP!)
      const travelers = this.hooks?.getTavernTravelers ? (this.hooks.getTavernTravelers() || []) : [];
      travelers.forEach(tr => {
        if (seatIdx >= seats.length) return;
        const pos = seats[seatIdx++];
        if (tr.portraitSrc) getImg(tr.portraitSrc, tr.fallbackSrc);
        this.npcs.push({
          id: `trav_${tr.id}`,
          name: tr.name,
          role: `${tr.raceName} ${tr.className}`,
          icon: "🍺",
          tokenImg: tr.portraitSrc,
          fallbackImg: tr.fallbackSrc,
          color: "#64748b",
          accent: "#cbd5e1",
          x: pos.x,
          y: pos.y,
          waypoints: [{ x: pos.x, y: pos.y }],
          wpIdx: 0,
          speed: 0,
          pauseUntil: Infinity,
          speech: "",
          speechUntil: 0,
          barks: [tr.bark || "Pull up a stool, traveler."],
          hasLead: false,
          action: { type: "tavern", mode: "traveler", travelerId: tr.id }
        });
      });
      if (!entering) this.refreshCrowdPortraits();
    },

    refreshCrowdPortraits() {
      const streets = global.OAKHAVEN.Streets;
      if (!streets?.crowdPortraits) return;
      const crowd = [];
      const reserved = [this.hooks?.getHeroToken?.()?.src, ...this.partyFollowers.map(f => f.portraitSrc)];
      // A staff member or traveler can share a class portrait with the player.
      // Keep the original on the actor so it returns when the conflict clears.
      const reserve = actor => {
        if (!actor.tokenImg) return;
        actor.originalTokenImg ??= actor.tokenImg;
        actor.tokenImg = actor.originalTokenImg;
        if (actor.tokenImg.startsWith("images/tokens/") &&
            reserved.some(src => src?.split(/[?#]/)[0].endsWith(actor.tokenImg))) {
          crowd.push(actor);
        } else reserved.push(actor.tokenImg);
      };
      for (const actor of this.wanderers) {
        if (actor.fixedPortrait) reserve(actor);
        else crowd.push(actor);
      }
      for (const npc of this.npcs) {
        if (/^(vis_|patron_)/.test(npc.id)) crowd.push(npc);
        else reserve(npc);
      }
      if (!crowd.length) return;
      const day = global.OAKHAVEN.getWorldTime?.()?.day || 1;
      const ids = this.currentInnLayout?.visitorIds;
      const scene = this.locationId + (this.isInn() && ids ? "/" + ids.join("/") : "");
      const faces = streets.crowdPortraits(scene, day, crowd.length, reserved);
      crowd.forEach((actor, i) => {
        actor.tokenImg = faces[i];
        getImg(actor.tokenImg);
      });
    },

    findFollowerTile(preferredX, preferredY, occupiedSet) {
      const dist = (x, y) => Math.max(Math.abs(x - this.hero.x), Math.abs(y - this.hero.y));
      const valid = (x, y) => {
        const key = `${x},${y}`;
        if (x === this.hero.x && y === this.hero.y) return false;
        if (occupiedSet.has(key)) return false;
        return this.isWalkable(x, y);
      };
      if (preferredX != null && preferredY != null && dist(preferredX, preferredY) >= 1 && dist(preferredX, preferredY) <= 3 && valid(preferredX, preferredY)) {
        return { x: preferredX, y: preferredY };
      }
      // Search ring 1..3 around hero
      const candidates = [];
      for (let r = 1; r <= 3; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            const tx = this.hero.x + dx;
            const ty = this.hero.y + dy;
            const d = dist(tx, ty);
            if (d >= 1 && d <= 3 && valid(tx, ty)) {
              candidates.push({ x: tx, y: ty, d });
            }
          }
        }
      }
      if (candidates.length) {
        candidates.sort((a, b) => a.d - b.d);
        return { x: candidates[0].x, y: candidates[0].y };
      }
      return { x: this.hero.x, y: this.hero.y };
    },

    findFreeAdjacentTile(tx, ty, selfId) {
      const rx = Math.round(tx), ry = Math.round(ty);
      const taken = new Set([`${this.hero.x},${this.hero.y}`]);
      for (const f of (this.partyFollowers || [])) {
        if (!f || f.id === selfId) continue;
        taken.add(`${Math.round(f.destX ?? f.x)},${Math.round(f.destY ?? f.y)}`);
      }
      const candidates = [];
      for (let r = 1; r <= 2; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (dx === 0 && dy === 0) continue;
            const cx = rx + dx, cy = ry + dy;
            if (!this.isWalkable(cx, cy) || taken.has(`${cx},${cy}`)) continue;
            candidates.push({ x: cx, y: cy, d: Math.hypot(dx, dy) });
          }
        }
      }
      if (candidates.length) {
        candidates.sort((a, b) => a.d - b.d);
        return { x: candidates[0].x, y: candidates[0].y };
      }
      if (this.isWalkable(rx, ry)) return { x: rx, y: ry };
      return null;
    },

    findFreeApproachTileForNpc(npc, selfId) {
      if (!npc) return null;
      const taken = new Set([`${this.hero.x},${this.hero.y}`]);
      for (const f of (this.partyFollowers || [])) {
        if (!f || f.id === selfId) continue;
        taken.add(`${Math.round(f.destX ?? f.x)},${Math.round(f.destY ?? f.y)}`);
      }
      if (npc.interactTile && this.isWalkable(npc.interactTile.x, npc.interactTile.y)) {
        const ix = npc.interactTile.x, iy = npc.interactTile.y;
        if (!taken.has(`${ix},${iy}`)) return { x: ix, y: iy };
        return this.findFreeAdjacentTile(ix, iy, selfId) || { x: ix, y: iy };
      }
      return this.findFreeAdjacentTile(npc.x, npc.y, selfId) || this.findApproachTileForNpc(npc);
    },

    isOutskirtsMap() {
      return typeof this.locationId === "string" && this.locationId.startsWith("outskirts");
    },

    getHeroHeading() {
      const prev = this.heroTrail[0];
      if (!prev || (prev.x === this.hero.x && prev.y === this.hero.y)) {
        return { dirX: 0, dirY: 1 };
      }
      return {
        dirX: Math.sign(this.hero.x - prev.x),
        dirY: Math.sign(this.hero.y - prev.y)
      };
    },

    pickOrganicFollowerTile(f, dirX, dirY, occupied, anchor = this.hero) {
      const hx = anchor.x, hy = anchor.y;
      const sideX = -dirY, sideY = dirX;
      const slots = [
        { back: 1, side: -1 },
        { back: 1, side: 1 },
        { back: 2, side: -1 },
        { back: 2, side: 1 },
        { back: 2, side: 0 }
      ];
      const slot = slots[(f.slotIdx || 0) % slots.length];
      const prefX = hx - dirX * slot.back + sideX * slot.side;
      const prefY = hy - dirY * slot.back + sideY * slot.side;
      const directPathTo = (x, y) => {
        const path = this.findPath(hx, hy, x, y);
        if (!path.length) return 0;
        const direct = Math.abs(x - hx) + Math.abs(y - hy);
        return path.length <= direct + 2 ? 2 : 1;
      };

      if (!(prefX === hx && prefY === hy) && !occupied.has(`${prefX},${prefY}`) && this.isWalkable(prefX, prefY) && directPathTo(prefX, prefY) === 2) {
        return { x: prefX, y: prefY };
      }

      // Score each tile once. Stable sorting preserves the old inner-ring
      // tie break, preferring tiles on the same side of any fence/wall/river.
      const candidates = [];
      for (let r = 1; r <= 3; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const x = hx + dx, y = hy + dy;
            if ((x === prefX && y === prefY) || occupied.has(`${x},${y}`)) continue;
            const score = Math.hypot(x - prefX, y - prefY)
              + Math.hypot(x - (f.x ?? hx), y - (f.y ?? hy)) * 0.14;
            candidates.push({ x, y, score });
          }
        }
      }
      candidates.sort((a,b) => a.score - b.score);
      let detourPick = null;
      for (const {x,y} of candidates) {
        if (!this.isWalkable(x,y)) continue;
        const reach = directPathTo(x,y);
        if (reach === 2) return { x, y };
        if (reach === 1 && !detourPick) detourPick = { x, y };
      }
      return detourPick || { x: hx, y: hy };
    },

    syncPartyFollowers() {
      if (!this.active || !this.def) {
        this.partyFollowers = [];
        return;
      }
      const party = this.hooks?.getPartyCompanions ? (this.hooks.getPartyCompanions() || []) : [];
      const isLiving = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      const { dirX, dirY } = this.getHeroHeading();
      const now = performance.now();
      const occupied = new Set([`${this.hero.x},${this.hero.y}`]);
      const baseMicro = [
        { ox: -0.05, oy: -0.03 },
        { ox: 0.05, oy: 0.03 },
        { ox: -0.06, oy: 0.04 },
        { ox: 0.06, oy: -0.04 },
        { ox: 0.0, oy: 0.05 }
      ];
      const next = [];
      party.forEach((comp, idx) => {
        if (!comp) return;
        const prev = this.partyFollowers.find(f => f.id === comp.id);
        const slotIdx = idx % 5;
        const micro = baseMicro[slotIdx];
        const ownerAnchor = (comp.isSummon && comp.ownerId && comp.ownerId !== "hero")
          ? (next.find(p => p.id === comp.ownerId) || this.hero)
          : this.hero;
        const seedF = prev ? { ...prev, slotIdx } : { x: ownerAnchor.x, y: ownerAnchor.y, slotIdx };
        const spot = (prev && isLiving && this.isWalkable(Math.round(prev.x), Math.round(prev.y)))
          ? { x: Math.round(prev.x), y: Math.round(prev.y) }
          : this.pickOrganicFollowerTile(seedF, dirX, dirY, occupied, ownerAnchor);
        occupied.add(`${spot.x},${spot.y}`);
        if (comp.portraitSrc) getImg(comp.portraitSrc, comp.fallbackSrc);
        if (prev && isLiving) {
          prev.name = comp.isSummon?comp.name:comp.name.split(" ")[0];prev.isSummon=!!comp.isSummon;
          prev.ownerId = comp.ownerId || "hero";
          prev.formId = comp.wildShapeFormId || null;
          prev.portraitSrc = comp.portraitSrc;
          prev.fallbackSrc = comp.fallbackSrc;
          prev.downed = !!comp.downed || (comp.hp || 0) <= 0;
          prev.slotIdx = slotIdx;
          next.push(prev);
        } else {
          next.push({
            id: comp.id,
            name: comp.isSummon?comp.name:comp.name.split(" ")[0],isSummon:!!comp.isSummon,
            ownerId: comp.ownerId || "hero",
            formId: comp.wildShapeFormId || null,
            portraitSrc: comp.portraitSrc,
            fallbackSrc: comp.fallbackSrc,
            downed: !!comp.downed || (comp.hp || 0) <= 0,
            slotIdx,
            x: spot.x,
            y: spot.y,
            rx: prev ? prev.rx : spot.x,
            ry: prev ? prev.ry : spot.y,
            destX: spot.x,
            destY: spot.y,
            mode: isLiving&&!comp.isSummon ? "idle" : (!this.def?.isSettlement && this.exploringCompIds.has(comp.id) && !comp.downed && (comp.hp || 0) > 0 ? "explore" : "follow"),
            path: [],
            moveAcc: 0,
            speed: isLiving ? (2.3 + (idx % 3) * 0.25) : 4.4,
            walkCycle: prev ? (prev.walkCycle || 0) : 0,
            isMoving: false,
            curOffX: isLiving ? 0 : micro.ox,
            curOffY: isLiving ? 0 : micro.oy,
            nextExploreAt: now + 220 + idx * 450,
            explorePauseUntil: (!isLiving && !this.def?.isSettlement && this.exploringCompIds.has(comp.id)) ? (now + 180 + idx * 140) : 0,
            nextThinkAt: now + 700 + idx * 750,
            pauseUntil: 0,
            errand: null,
            errandCount: 0,
            targetRef: null,
            lastTargetKey: null,
            replyPending: null,
            speech: "",
            speechUntil: 0
          });
        }
      });
      this.partyFollowers = next;
      this.refreshCrowdPortraits();
    },

    updatePartyFollowers() {
      if (!this.active || !this.partyFollowers.length) return;
      const isLiving = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      // Only ordinary companions use autonomous town routines.
      const { dirX, dirY } = this.getHeroHeading();
      const occupied = new Set([`${this.hero.x},${this.hero.y}`]);
      this.partyFollowers.forEach((f) => {
        if(isLiving&&!f.isSummon){occupied.add(`${f.x},${f.y}`);return;}
        if (f.mode === "explore" || f.mode === "move_hold") {
          occupied.add(`${f.x},${f.y}`);
          return;
        }
        const onTrail = this.def.isOutskirts && !this.def.isSettlement && !this.def.district;
        if (onTrail && Math.hypot(f.x-f.rx,f.y-f.ry) > .08) {
          occupied.add(`${f.x},${f.y}`);
          return;
        }
        const ownerAnchor = (f.isSummon && f.ownerId && f.ownerId !== "hero")
          ? (this.partyFollowers.find(p => p.id === f.ownerId) || this.hero)
          : this.hero;
        const spot = this.pickOrganicFollowerTile(f, dirX, dirY, occupied, ownerAnchor);
        if (onTrail) {
          // Follow a legal route one square at a time; never interpolate a
          // straight line from one side of a river to the other.
          if (spot.x === f.x && spot.y === f.y) { occupied.add(`${f.x},${f.y}`); return; }
          const step=this.findPath(f.x,f.y,spot.x,spot.y)[0];
          if(step){f.x+=step.dx;f.y+=step.dy;}
          occupied.add(`${f.x},${f.y}`);return;
        }
        occupied.add(`${spot.x},${spot.y}`);
        f.x = spot.x;
        f.y = spot.y;
      });
    },

    enter(locationId, opts = {}) {
      if (!nortariaInteriorsRegistered) registerNortariaGraphInteriors();
      let targetLoc = locationId;
      if (!INTERIOR_DEFS[targetLoc] && String(targetLoc || "").startsWith("outskirts_")) {
        targetLoc = "outskirts";
      }
      let def = INTERIOR_DEFS[targetLoc];
      if (!def) return false;
      if(def.marketLocation){
        def=global.OAKHAVEN.SettlementMarkets.visit(def,global.OAKHAVEN.getWorldTime?.()?.day||1);
        global.OAKHAVEN.Society?.envoy(def);
        this.nextMarketChat=0;
      }
      this.stopWalk();
      this.active = true;
      // Keep the street population in place during visits to shops and adjacent districts.
      const cityId=def.city?.id || INTERIOR_DEFS[def.districtId]?.city?.id;
      if (!cityId || this.visitingCity!==cityId) this.cityCrowds=new Map();
      this.visitingCity=cityId;
      this.pan = null;
      this.locationId = targetLoc;
      if(def.city){
        const root=global.OAKHAVEN.Streets.root;
        getImg(root+"civic.webp");
        getImg(root+"frontages.webp");
        for(const zone of def.triggerZones){
          const next=INTERIOR_DEFS[zone.targetId];
          if(next?.city?.id===def.city.id) {
            getImg(next.customBgImg || next.bgImg,next.bgImg);
            for(const building of next.npcs) getImg(building.tokenImg);
          }
        }
      }
      const prevMapSrc = (this.def && this.def.id !== def.id) ? (this.def.customBgImg || this.def.bgImg || null) : null;
      this.def = def;
      this._terrainKey=null;this._terrainMask=null;this._appliedTerrain=null;
      const trailOpts = { ...opts, prevMapSrc };
      const appliedDynamic = this.applyDynamicTrailLayout(def, trailOpts);
      if (!appliedDynamic && def.frames?.length) {
        const resolveFrameSrc = (v) => def.frames[v % def.frames.length]?.src || null;
        const variant = def.frames.length > 1
          ? (this.hooks?.getTrailVariant?.(def.id, { ...trailOpts, resolveSrc: resolveFrameSrc }) || 0)
          : 0;
        def.frame = def.frames[variant % def.frames.length];
        def.customBgImg = def.frame.src;
      }
      let sp = (opts && opts.spawnPos && typeof opts.spawnPos.x === "number")
        ? opts.spawnPos
        : ((opts && opts.spawnDir && def.spawnsByDir && def.spawnsByDir[opts.spawnDir]) || def.spawn);
      if ((def.isOutskirts || def.marketLocation) && def.grid[sp.y]?.[sp.x] !== ".") {
        sp = def.spawn;
      }
      this.hero = { x: sp.x, y: sp.y, rx: sp.x, ry: sp.y, walkCycle: 0, isMoving: false };
      this.targetNpcId = null;
      this.lastInteractedNpcId = null;
      this.hoverNpcId = null;
      this.nextChatter = performance.now()+2000;
      this.hoverTriggerLabel = null;
      this.hoverTriggerId = null;
      this.exitLightUntil = 0;
      this._exitGlowAlpha = {};
      const enterNow = performance.now();
      this.lastTickTs = enterNow;
      this.lastHeroMoveTs = enterNow;
      this.exploreRecalled = false;
      this.activeRandomEncounter = null;
      this.nextDynamicRoadCheckTs = enterNow + 12000;
      // Combat returns rebuild the map but continue the same road visit.
      this.dynamicRoadSpawnedThisVisit = !!opts.roadEventResolved;
      this.targetQuestSpot = null;
      this.cancelDialogueSequence();
      if (!def.isOutskirts || def.isSettlement || def.district || targetLoc === "oakhaven") {
        this.exploringCompIds.clear();
      } else if (this.nextPerceptionClueTs <= 0) {
        this.resetPerceptionClueTimer(enterNow);
      }

      if (def.customBgImg || def.bgImg) getImg(def.customBgImg || def.bgImg, def.bgImg);

      const now = enterNow;
      const resident = def.occupied ? this.hooks?.getResident?.(def.id) : null;
      const occupants = !def.occupied ? def.npcs : resident ? [{...def.npcs[0],
        tokenImg:resident.portraitSrc, fallbackImg:resident.fallbackSrc,
        name:resident.name, role:resident.className}] : [];
      this.npcs = (occupants || []).map((n, i) => {
        if (n.occupied && this.hooks?.hasDeparted?.(n.id)) {
          n = {...n, name:"House", occupied:false};
        }
        if (n.tokenImg) getImg(n.tokenImg);
        const start = (n.waypoints && n.waypoints[0]) || { x: 8, y: 5 };
        return {
          ...n,
          x: start.x,
          y: start.y,
          wpIdx: def.marketLocation ? 1 : 0,
          speed: n.speed != null ? n.speed : 1.35,
          isMoving: false,
          pauseUntil: now + 1200 + i * 700,
          speech: "",
          speechUntil: 0,
          hasLead: false
        };
      });

      if (this.isInn()) {
        this.refreshTavernPatrons(false, true);
      }

      const audio = global.OAKHAVEN_AUDIO;
      if (audio?.interiorMusic) audio.setMusic(audio.interiorMusic(def,locationId));
      if (global.OAKHAVEN_AUDIO?.setAmbience && global.OAKHAVEN_AUDIO?.resolveAmbienceForContext) {
        global.OAKHAVEN_AUDIO.setAmbience(global.OAKHAVEN_AUDIO.resolveAmbienceForContext(def.service || locationId, def.zoneId, def.name));
      }

      this.heroTrail = [];
      this.partyFollowers = [];

      this.sceneSpotChecks = {};
      if (Array.isArray(def.sceneZones) && def.sceneZones.length) {
        for (const sz of def.sceneZones) {
          if (this.hooks?.isSceneCompleted && this.hooks.isSceneCompleted(sz.sceneId)) continue;
          this.sceneSpotChecks[sz.sceneId] = this.rollSilentPerception(sz.spotDc || 12);
        }
      }

      if (def.isOutskirts && !def.isSettlement && targetLoc !== "outskirts" && global.OAKHAVEN?.OutskirtsEncounters) {
        const seenIds = this.hooks?.getSeenOutskirtsEncounters ? this.hooks.getSeenOutskirtsEncounters() : [];
        const rolled = global.OAKHAVEN.OutskirtsEncounters.rollForMap(
          targetLoc,
          def,
          this.hero,
          (x, y) => this.isWalkable(x, y),
          seenIds,
          { skipRandomRoll: !!opts.skipRandomRoll, metTravelers: this.hooks?.getMetTravelers?.(), isNight: !!global.OAKHAVEN?.getWorldTime?.()?.isNight }
        );
        if (rolled) {
          rolled.perceptionCheck = this.rollSilentPerception(rolled.spotDc || 12);
          const le=global.OAKHAVEN?.LivingEncounters;
          const isRoad=rolled.isDynamicRoad || rolled.entry?.dynamicRoad;
          if(le?.initEncounter && (!isRoad||this.terrainPending())){
            // Wait briefly for map art before selecting a stable composition.
            rolled.scenePending=true; rolled.sceneDeadline=now+1800;
          }else if(le?.initEncounter){
            le.initEncounter(rolled,{def,now,hero:this.hero,
              isWalkableFn:(x,y)=>this.isWalkable(x,y),
              findPathFn:(x1,y1,x2,y2)=>this.findPath(x1,y1,x2,y2)});
          }
          if (rolled.phase !== "done") {
            this.activeRandomEncounter = rolled;
            if (isRoad) this.dynamicRoadSpawnedThisVisit = true;
          }
          if (rolled.entry?.leaderImg) getImg(rolled.entry.leaderImg);
          if (rolled.entry?.minionImg) getImg(rolled.entry.minionImg);
          if (rolled.entry?.merchantImg) getImg(rolled.entry.merchantImg);
          if (rolled.entry?.npcImg) getImg(rolled.entry.npcImg);
        }
      }

      this.wanderers = this.cityCrowds.get(targetLoc) || (def.wanderers || []).map((w, i) => {
        if (w.fixedPortrait) getImg(w.tokenImg);
        const first=w.pedestrian || def.marketLocation ? 0 : i % w.stops.length;
        const start = w.stops[first] || { x: 8, y: 7 };
        return {
          ...w,
          x: start.x,
          y: start.y,
          stopIdx: w.pedestrian ? 1 : first,
          speed: 1.55 + (i % 3) * 0.2,
          isMoving: false,
          pauseUntil: def.city ? now + (i * 347 % 1850) : now + 900 + i * 650,
          speech: "",
          speechUntil: 0
        };
      });
      if (def.city) this.cityCrowds.set(targetLoc,this.wanderers);
      if (!def.isOutskirts && !def.isDanger && this.hooks?.getWorldCitizens) {
        const citizens = this.hooks.getWorldCitizens(targetLoc) || [];
        const goalBarks = {
          buying_dinner: "Off to pick up supper before dusk.",
          forging: "Keeping the anvil hot today.",
          delivering: "Carrying fresh stock over to the market.",
          evening_rest: "Nothing beats a warm hearth after work.",
          returning_home: "Just back from the road—time to sell our haul.",
          working: "Busy day keeping the stall stocked."
        };
        for (let i = 0; i < this.wanderers.length && i < citizens.length; i++) {
          const cit = citizens[i], w = this.wanderers[i];
          w.name = cit.name;
          w.role = cit.role;
          w.tokenImg = cit.portrait;
          w.fixedPortrait = true;
          getImg(w.tokenImg);
          const gb = goalBarks[cit.goal] || (cit.goal?.startsWith("delivering_") ? "Delivering a fresh forge order to the market." : null);
          if (gb) w.barks = [gb, ...(w.barks || [])];
        }
      }
      this.syncPartyFollowers();

      this.refreshActiveQuestHint();
      if (this.activeQuestHint && this.lastHintAudioMapId !== targetLoc) {
        this.lastHintAudioMapId = targetLoc;
        global.OAKHAVEN_AUDIO?.playSfx?.("scroll");
      } else if (!this.activeQuestHint) {
        this.lastHintAudioMapId = null;
      }

      return true;
    },

    exit() {
      if (this.def?.districtId) {
        const {districtId,returnTile} = this.def;
        this.enter(districtId, {spawnPos:returnTile,skipRandomRoll:true});
        this.hooks?.onRoomChange?.();
        return;
      }
      const prevId = this.locationId;
      this.stopWalk();
      this.active = false;
      this.locationId = null;
      this.def = null;
      this.npcs = [];
      this.wanderers = [];
      this.partyFollowers = [];
      this.heroTrail = [];
      this.activeRandomEncounter = null;
      this.sceneSpotChecks = {};
      this.targetNpcId = null;
      this.lastInteractedNpcId = null;
      this.cancelDialogueSequence();
      if (global.OAKHAVEN_AUDIO?.setAmbience) {
        global.OAKHAVEN_AUDIO.setAmbience("village");
      }
      if (this.hooks?.onExit) this.hooks.onExit(prevId);
    },

    terrainMask() {
      const def=this.def;
      if(!def?.isOutskirts||def.isSettlement||def.district)return null;
      const src=def.customBgImg||def.bgImg,im=getImg(src,def.bgImg);
      const custom=!!(im?._ready&&def.customBgImg&&im.src.includes(def.customBgImg));
      const M=global.OAKHAVEN.MapTerrain;
      const key=[src,im?.src,!!im?._ready,!!def.frame?.flipX,JSON.stringify(def.bgCrop||null)].join("|");
      if(this._terrainKey!==key){this._terrainKey=key;this._terrainMask=M.fromImage(im,custom?src:(def.bgImg||src),COLS,ROWS,{flip:custom&&!!def.frame?.flipX,crop:!custom?def.bgCrop:null,biome:def.fxTheme||def.zoneId});}
      return this._terrainMask;
    },
    terrainPending() {
      if(!this.def?.isOutskirts||this.def.isSettlement||this.def.district)return false;
      const im=getImg(this.def.customBgImg||this.def.bgImg,this.def.bgImg);
      return !!im&&!im._ready&&!im._failed;
    },
    reconcileTerrain() {
      // Authored tiles work even when local file access prevents canvas sampling.
      const mask=this.terrainMask() || (this.def?.isOutskirts && !this.def.isSettlement && !this.def.district &&
        global.OAKHAVEN.MapTerrain.profile(this.def.customBgImg||this.def.bgImg));
      if(!mask||this._appliedTerrain===mask)return;
      this._appliedTerrain=mask;
      if(!this.isWalkable(this.hero.x,this.hero.y)){
        const safe=this.snapWalkableTile(this.hero.x,this.hero.y);
        this.hero.x=this.hero.rx=safe.x;this.hero.y=this.hero.ry=safe.y;this.stopWalk();
      }
      const isLiving = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      const needsResync = (this.partyFollowers || []).some(f => {
        const fx = Math.round(f.x), fy = Math.round(f.y);
        if (!this.isWalkable(fx, fy)) return true;
        if (isLiving || f.mode === "explore" || f.mode === "move_hold") return false;
        const anchor = (f.isSummon && f.ownerId && f.ownerId !== "hero")
          ? ((this.partyFollowers || []).find(p => p.id === f.ownerId) || this.hero)
          : this.hero;
        const ax = Math.round(anchor.x), ay = Math.round(anchor.y);
        if (fx === ax && fy === ay) return false;
        const path = this.findPath(ax, ay, fx, fy);
        return !path.length || path.length > Math.abs(fx - ax) + Math.abs(fy - ay) + 2;
      });
      if (needsResync) {
        this.partyFollowers = [];
        this.syncPartyFollowers();
      }
    },
    isWalkable(x, y) {
      if (!this.def || x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
      const row = this.def.grid[y];
      if (!row || x >= row.length) return false;
      if(row[x]==="#")return false;
      if(!this.def.isOutskirts||this.def.isSettlement||this.def.district)return true;
      const M=global.OAKHAVEN.MapTerrain,src=this.def.customBgImg||this.def.bgImg;
      const a=M.bridgeTile(src,x,y,COLS,ROWS,!!this.def.frame?.flipX)||M.authored(src,(x+.5)/COLS,(y+.5)/ROWS,!!this.def.frame?.flipX)||this.terrainMask()?.cells[y]?.[x];
      return a!=="wall"&&a!=="water";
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

    canStep(sx,sy,tx,ty) {
      if(!this.isWalkable(tx,ty))return false;
      if(!this.def?.isOutskirts||this.def.isSettlement||this.def.district)return true;
      const def=this.def,src=def.customBgImg||def.bgImg,M=global.OAKHAVEN.MapTerrain;
      const im=getImg(src,def.bgImg),custom=!!(im?._ready&&def.customBgImg&&im.src.includes(def.customBgImg));
      if(M.stepBlocked(custom?src:(im?._ready?def.bgImg||src:src),sx,sy,tx,ty,COLS,ROWS,custom?!!def.frame?.flipX:(!im?._ready&&!!def.frame?.flipX),custom?null:def.bgCrop))return false;
      return true;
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
          if (vis.has(k) || !this.canStep(cx,cy,nx,ny)) continue;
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
        if (npc.lot) {
          if (global.OAKHAVEN.Streets.hit(npc,getImg(npc.tokenImg),px/cw,py/ch)) return npc;
          continue;
        }
        const nx = (npc.x + 0.5) * cw;
        const ny = (npc.y + 0.5) * ch;
        if (Math.hypot(px - nx, py - ny) <= hitR) return npc;
      }
      return null;
    },

    findCompanionAtPixel(px, py, w, h) {
      const cw = w / COLS, ch = h / ROWS;
      const hitR = Math.min(cw, ch) * 0.65;
      for (const f of (this.partyFollowers || [])) {
        const fx = (f.rx + 0.5) * cw;
        const fy = (f.ry + 0.5) * ch;
        if (Math.hypot(px - fx, py - fy) <= hitR) return f;
      }
      return null;
    },

    isTriggerZoneAccessible(tz) {
      if (!tz) return false;
      if(tz.isMassiveExternalExit&&this.hooks?.isMassiveExitAccessible&&!this.hooks.isMassiveExitAccessible(this.locationId,tz))return false;
      if (tz.isQuestEntranceSpur && this.hooks?.isSpurExitVisible) {
        return !!this.hooks.isSpurExitVisible(tz, this.locationId);
      }
      return true;
    },

    applyDynamicTrailLayout(def, opts = {}) {
      if (!def || !def.graphNode || def.nodeType !== "trail" || def.isSettlement || def.district || def.isQuestEntrance || def.isApproach || def.id === "outskirts") {
        return false;
      }
      if (!this.hooks?.isSpurExitVisible && !this.hooks?.getTrailVariant) return false;
      const resolveFn = global.OAKHAVEN?.NortariaLayouts?.resolveDynamicTrail;
      if (typeof resolveFn !== "function") return false;

      const visibleExits = {};
      Object.entries(def.graphNode.exits || {}).forEach(([dir, ex]) => {
        if (!ex) return;
        if (!ex.isQuestEntranceSpur) {
          visibleExits[dir] = ex;
          return;
        }
        const tz = (def.triggerZones || []).find(z => z.dir === dir);
        if (!tz || this.isTriggerZoneAccessible(tz)) {
          visibleExits[dir] = ex;
        }
      });

      const resolveSrc = (v) => resolveFn(def.graphNode, visibleExits, v)?.src || null;
      const variantIdx = this.hooks?.getTrailVariant ? (this.hooks.getTrailVariant(def.id, { ...opts, resolveSrc }) || 0) : 0;
      const resolved = resolveFn(def.graphNode, visibleExits, variantIdx);
      if (!resolved || !resolved.src) return false;

      def.frame = { src: resolved.src, flipX: !!resolved.flipX };
      def.customBgImg = resolved.src;
      const effNode = { ...def.graphNode, exits: visibleExits, exitSpots: resolved.exitSpots };
      def.grid = makeNortariaOutskirtsGrid(effNode);
      def.encounterRoadBend = resolved.bend || null;
      def.encounterRoadExits = Object.entries(resolved.exitSpots||{}).filter(([dir])=>visibleExits[dir]).map(([,p])=>p);
      def.spawnsByDir = {
        south: nortariaExitSpot(effNode, "south").spawn,
        north: nortariaExitSpot(effNode, "north").spawn,
        west: nortariaExitSpot(effNode, "west").spawn,
        east: nortariaExitSpot(effNode, "east").spawn
      };
      getImg(def.customBgImg, def.bgImg);
      if (this.active && this.def === def && this.hero && !this.isWalkable(this.hero.x, this.hero.y)) {
        const safe = this.snapWalkableTile(this.hero.x, this.hero.y);
        this.hero.x = this.hero.rx = safe.x;
        this.hero.y = this.hero.ry = safe.y;
      }
      return true;
    },

    refreshActiveQuestHint() {
      if (!this.active || !this.def?.isOutskirts) {
        this.activeQuestHint = null;
        return;
      }
      this.applyDynamicTrailLayout(this.def, { skipRandomRoll: true });
      this.activeQuestHint = this.hooks?.getActiveQuestExitHint?.(this.locationId) || null;
    },

    findTriggerZoneAtTile(tx, ty) {
      const zones = this.def?.triggerZones;
      if (!Array.isArray(zones) || !zones.length) return null;
      return zones.find(z => this.isTriggerZoneAccessible(z) && tx >= z.x1 && tx <= z.x2 && ty >= z.y1 && ty <= z.y2) || null;
    },

    rollSilentPerception(spotDc = 12) {
      // Store the original roll even when the party lacks Perception.
      // Shifting changes the bonus and range, never grants repeated rerolls.
      return this.evaluateSilentPerception({roll:Math.floor(Math.random()*20)+1,dc:spotDc});
    },

    evaluateSilentPerception(chk) {
      const hasPerception=!!this.hooks?.hasPerceptionSkill?.();
      const roll=chk.roll>0?chk.roll:Math.floor(Math.random()*20)+1;
      const total=roll+(hasPerception?(this.hooks?.perceptionBonus?.()??2):0);
      return {hasPerception,roll,total,dc:chk.dc,passed:hasPerception&&total>=chk.dc};
    },

    refreshPerceptionChecks(){
      if(!this.active)return;
      for(const [id,chk] of Object.entries(this.sceneSpotChecks||{}))this.sceneSpotChecks[id]=this.evaluateSilentPerception(chk);
      const enc=this.activeRandomEncounter;
      if(enc?.perceptionCheck)enc.perceptionCheck=this.evaluateSilentPerception(enc.perceptionCheck);
    },

    isSpotWithinPerceptionRange(gx, gy) {
      const hx = typeof this.hero.rx === "number" ? this.hero.rx : this.hero.x;
      const hy = typeof this.hero.ry === "number" ? this.hero.ry : this.hero.y;
      const hr=this.hooks?.perceptionRange?.("hero")??4;
      if (hr>0&&Math.hypot(hx - gx, hy - gy) <= hr+.05) return true;
      for (const f of (this.partyFollowers || [])) {
        if (!f || f.downed) continue;
        if (this.hooks?.companionHasPerception && !this.hooks.companionHasPerception(f.id)) continue;
        const fx = typeof f.rx === "number" ? f.rx : f.x;
        const fy = typeof f.ry === "number" ? f.ry : f.y;
        const r=this.hooks?.perceptionRange?.(f.id)??4;
        if (r>0&&Math.hypot(fx - gx, fy - gy) <= r+.05) return true;
      }
      return false;
    },

    isSceneZoneSpotted(sz) {
      if (!sz || (this.hooks?.isSceneCompleted && this.hooks.isSceneCompleted(sz.sceneId))) return false;
      const chk = this.sceneSpotChecks?.[sz.sceneId];
      if (!chk?.passed) return false;
      const cx = (sz.x1 + sz.x2) * 0.5;
      const cy = (sz.y1 + sz.y2) * 0.5;
      return this.isSpotWithinPerceptionRange(cx, cy);
    },

    isRandomEncounterSpotted(enc) {
      if (!enc || enc.phase !== "armed") return false;
      if (!enc.perceptionCheck?.passed) return false;
      return this.isSpotWithinPerceptionRange(enc.x, enc.y);
    },

    findSceneZoneAtTile(tx, ty) {
      const zones = this.def?.sceneZones;
      if (!Array.isArray(zones) || !zones.length) return null;
      return zones.find(z => {
        if (this.hooks?.isSceneCompleted && this.hooks.isSceneCompleted(z.sceneId)) return false;
        return tx >= z.x1 && tx <= z.x2 && ty >= z.y1 && ty <= z.y2;
      }) || null;
    },

    triggerSceneZone(sz) {
      if (!sz || !this.active) return;
      this.stopWalk();
      if (this.hooks?.onSceneTrigger) {
        this.hooks.onSceneTrigger(sz, this.locationId, this.hero.x, this.hero.y);
      }
    },

    triggerPathZone(tz) {
      if (!tz || !this.active || !this.isTriggerZoneAccessible(tz)) return;
      this.stopWalk();
      if (!nortariaInteriorsRegistered) registerNortariaGraphInteriors();
      const dir = tz.dir || (tz.id === "tr_north" ? "north" : (tz.id === "tr_south" ? "south" : (tz.id === "tr_west" ? "west" : (tz.id === "tr_east" ? "east" : null))));
      const wm = window.OAKHAVEN?.worldMap;
      const nb = (dir && wm?.getNeighbor) ? wm.getNeighbor(this.locationId, dir) : null;
      let nextId = tz.targetId || (nb ? nb.id : null);
      const opposite={north:"south",south:"north",west:"east",east:"west"};
      let nextSpawnDir = (this.def.isMassiveWilderness&&!tz.isMassiveExternalExit?opposite[dir]:tz.spawnDir) || opposite[dir] || "south";
      const detour = this.hooks?.resolveMassiveTransition?.(this.locationId, nextId, tz);
      if (detour && detour.targetId && INTERIOR_DEFS[detour.targetId]) {
        nextId = detour.targetId;
        if (detour.spawnDir) nextSpawnDir = detour.spawnDir;
      }
      if(tz.isMassiveExternalExit&&!detour)return;
      if (nextId === "oakhaven") {
        this.exit();
        return;
      }
      const nextDef = nextId ? INTERIOR_DEFS[nextId] : null;
      if (!nextDef) return;
      let pan=null;
      const sameMultiMap = (this.def.city && this.def.city.id === nextDef.city?.id) ||
        (this.def.massiveClusterId && this.def.massiveClusterId === nextDef.massiveClusterId);
      if(sameMultiMap && typeof document!=="undefined"
          && !global.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches){
        const frame=document.createElement("canvas");
        frame.width=1536;
        frame.height=1024;
        this.paint(frame.getContext("2d"),frame.width,frame.height,performance.now());
        pan={frame,dir,start:performance.now()};
      }
      const fromMapId = this.locationId;
      this.enter(nextId, { spawnDir: nextSpawnDir, skipRandomRoll: !!nextDef.isMassiveWilderness });
      this.pan=pan;
      if (this.hooks?.onPathTransition) {
        this.hooks.onPathTransition(nextDef, { ...tz, fromMapId, spawnDir: nextSpawnDir });
      }
    },

    handleHover(clientX, clientY, rect) {
      if (!this.active) return false;
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const npc = this.findNpcAtPixel(px, py, rect.width, rect.height);
      this.hoverNpcId = npc ? npc.id : null;
      if (npc) {
        this.hoverTriggerId = null;
        return true;
      }
      const re = this.activeRandomEncounter;
      if (re && re.phase !== "done") {
        const cw = rect.width / COLS, ch = rect.height / ROWS;
        const le = global.OAKHAVEN?.LivingEncounters;
        if (le?.hitTest) {
          const hit = le.hitTest(re, px, py, cw, ch);
          re._hovered = !!hit;
          if (hit) {
            this.hoverTriggerId = null;
            this.hoverTriggerLabel = hit.label;
            return true;
          }
        } else if (this.isRandomEncounterSpotted(re) && Math.hypot(px - (re.x + 0.5) * cw, py - (re.y + 0.5) * ch) <= cw * 0.95) {
          this.hoverTriggerId = null;
          this.hoverTriggerLabel = re.entry?.hoverLabel || `${re.entry?.icon || "⛺"} ${re.entry?.title || "Encounter"}`;
          return true;
        }
      }
      const qSpots = this.getActiveQuestSpots();
      if (qSpots.length) {
        const cw = rect.width / COLS, ch = rect.height / ROWS;
        const hitSpot = qSpots.find(sp => Math.hypot(px - (sp.x + 0.5) * cw, py - (sp.y + 0.5) * ch) <= cw * 0.95);
        if (hitSpot) {
          this.hoverTriggerId = null;
          this.hoverTriggerLabel = hitSpot.label;
          return true;
        }
      }
      const tx = Math.floor((px / rect.width) * COLS);
      const ty = Math.floor((py / rect.height) * ROWS);
      const sz = this.findSceneZoneAtTile(tx, ty);
      if (sz) {
        this.hoverTriggerId = null;
        this.hoverTriggerLabel = `${sz.icon || "🧭"} ${sz.label || "Landmark"}`;
        return true;
      }
      const tz = this.findTriggerZoneAtTile(tx, ty);
      if (tz) {
        this.hoverTriggerId = tz.id;
        this.hoverTriggerLabel = null;
        return true;
      }
      if (this.def.grid?.[ty]?.[tx] === "E") {
        this.hoverTriggerId = "tr_e_exit";
        this.hoverTriggerLabel = null;
        return true;
      }
      if (this.locationId === "outskirts" && ty >= 10 && tx >= 7 && tx <= 10) {
        this.hoverTriggerId = "tr_oakhaven_gate";
        this.hoverTriggerLabel = null;
        return true;
      }
      this.hoverTriggerId = null;
      this.hoverTriggerLabel = null;
      return false;
    },

    handleClick(clientX, clientY, rect) {
      if (this.pan && performance.now()-this.pan.start<360) return;
      if (!this.active || (this.hooks?.isBlocked && this.hooks.isBlocked())) return;
      if (this.activeRandomEncounter?.phase === "animating") return;
      if (global.OAKHAVEN?.CampRest?.isActive?.()) return;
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

      const re = this.activeRandomEncounter;
      if (re && re.phase !== "done") {
        const cw = rect.width / COLS, ch = rect.height / ROWS;
        const le = global.OAKHAVEN?.LivingEncounters;
        if (le?.hitTest && le.handleClick) {
          if (le.hitTest(re, px, py, cw, ch)) {
            if (le.handleClick(re, this, performance.now())) return;
          }
        } else if (re.phase === "armed" && this.isRandomEncounterSpotted(re) && Math.hypot(px - (re.x + 0.5) * cw, py - (re.y + 0.5) * ch) <= cw * 1.1) {
          if (Math.hypot(this.hero.x - re.x, this.hero.y - re.y) <= (re.triggerRadius || 0.95)) {
            this.startRandomEncounterAnimation(re, "hero", performance.now());
            return;
          }
          const path = this.findPath(this.hero.x, this.hero.y, re.x, re.y);
          if (path.length) {
            this.lastInteractedNpcId = null;
            this.walkQueue = path;
            this.stepWalk();
            return;
          }
        }
      }

      const clickedComp = this.findCompanionAtPixel(px, py, rect.width, rect.height);
      if(clickedComp?.isSummon){this.hooks?.onInspectCompanion?.(clickedComp.id);return;}
      if (clickedComp && Math.hypot(this.hero.x - clickedComp.x, this.hero.y - clickedComp.y) <= 2.5) {
        clickedComp.speech = clickedComp.speech && performance.now() < clickedComp.speechUntil
          ? clickedComp.speech
          : "Need me to check my gear, captain?";
        clickedComp.speechUntil = performance.now() + 2600;
        if (this.hooks?.onInspectCompanion) {
          this.hooks.onInspectCompanion(clickedComp.id);
          return;
        }
      }

      const qSpots = this.getActiveQuestSpots();
      if (qSpots.length) {
        const cw = rect.width / COLS, ch = rect.height / ROWS;
        const clickedSpot = qSpots.find(sp => Math.hypot(px - (sp.x + 0.5) * cw, py - (sp.y + 0.5) * ch) <= cw * 1.15);
        if (clickedSpot) {
          if (Math.hypot(this.hero.x - clickedSpot.x, this.hero.y - clickedSpot.y) <= 1.25) {
            this.hooks?.onQuestSpotTrigger?.(clickedSpot, this.locationId, this.hero.x, this.hero.y);
            return;
          }
          const qPath = this.findPath(this.hero.x, this.hero.y, clickedSpot.x, clickedSpot.y);
          if (qPath.length) {
            this.lastInteractedNpcId = null;
            this.targetQuestSpot = clickedSpot;
            this.walkQueue = qPath;
            this.stepWalk();
            return;
          }
        }
      }
      const tx = Math.floor((px / rect.width) * COLS);
      const ty = Math.floor((py / rect.height) * ROWS);
      const sz = this.findSceneZoneAtTile(tx, ty);
      if (sz && sz.walkTo) {
        if (this.findSceneZoneAtTile(this.hero.x, this.hero.y)?.id === sz.id) {
          this.triggerSceneZone(sz);
          return;
        }
        const path = this.findPath(this.hero.x, this.hero.y, sz.walkTo.x, sz.walkTo.y);
        if (path.length) {
          this.lastInteractedNpcId = null;
          this.walkQueue = path;
          this.stepWalk();
          return;
        }
      }
      const tz = this.findTriggerZoneAtTile(tx, ty);
      if (tz && tz.walkTo) {
        if (this.findTriggerZoneAtTile(this.hero.x, this.hero.y)?.id === tz.id) {
          this.triggerPathZone(tz);
          return;
        }
        const path = this.findPath(this.hero.x, this.hero.y, tz.walkTo.x, tz.walkTo.y);
        if (path.length) {
          this.lastInteractedNpcId = null;
          this.walkQueue = path;
          this.stepWalk();
          return;
        }
      }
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
        if (this.targetQuestSpot && !this.walkQueue.length) {
          const sp = this.targetQuestSpot;
          this.targetQuestSpot = null;
          if (Math.hypot(this.hero.x - sp.x, this.hero.y - sp.y) <= 1.35) {
            this.hooks?.onQuestSpotTrigger?.(sp, this.locationId, this.hero.x, this.hero.y);
          }
        }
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
      if (this.targetQuestSpot) {
        const sp = this.targetQuestSpot;
        if (Math.hypot(this.hero.x - sp.x, this.hero.y - sp.y) <= 1.05 || !this.walkQueue.length) {
          this.targetQuestSpot = null;
          this.stopWalk();
          this.hooks?.onQuestSpotTrigger?.(sp, this.locationId, this.hero.x, this.hero.y);
          return;
        }
      }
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
      if (["animating","charging"].includes(this.activeRandomEncounter?.phase)||this.terrainPending()) return false;
      this.reconcileTerrain();
      if (global.OAKHAVEN?.CampRest?.isActive?.()) return false;
      const nx = this.hero.x + dx;
      const ny = this.hero.y + dy;

      const bumpedNpc = this.npcs.find(n => !n.behindCounter && Math.hypot(nx - n.x, ny - n.y) <= 0.85);
      if (bumpedNpc && ((!fromAutoWalk && !this.def.marketLocation) || this.targetNpcId === bumpedNpc.id)) {
        this.stopWalk();
        this.triggerNpc(bumpedNpc);
        return false;
      }

      if (!this.canStep(this.hero.x,this.hero.y,nx,ny)||(dx&&dy&&(!this.canStep(this.hero.x,this.hero.y,this.hero.x+dx,this.hero.y)||!this.canStep(this.hero.x,this.hero.y,this.hero.x,this.hero.y+dy)||!this.canStep(this.hero.x+dx,this.hero.y,nx,ny)||!this.canStep(this.hero.x,this.hero.y+dy,nx,ny)))) {
        if (!fromAutoWalk) {
          const counterNpc = this.npcs.find(n => n.behindCounter && Math.hypot(nx - n.x, ny - n.y) <= 1.85);
          if (counterNpc) {
            this.triggerNpc(counterNpc);
          }
        }
        return false;
      }

      if(global.OAKHAVEN.MapTerrain.profile(this.def.customBgImg||this.def.bgImg)?.bridge
        && (nx===8||nx===9) && ny>=4&&ny<=7
        && global.OAKHAVEN?.LivingEncounters?.guardBridge?.(this.activeRandomEncounter,this,nx,ny,performance.now()))return false;
      this.heroTrail.unshift({ x: this.hero.x, y: this.hero.y });
      if (this.heroTrail.length > 14) this.heroTrail.length = 14;
      this.hero.x = nx;
      this.hero.y = ny;
      this.lastHeroMoveTs = performance.now();
      this.updatePartyFollowers();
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

      const enteredScene = this.findSceneZoneAtTile(nx, ny);
      if (enteredScene) {
        this.triggerSceneZone(enteredScene);
        return true;
      }

      if (!fromAutoWalk) {
        const qSpot = this.getActiveQuestSpots().find(sp => Math.hypot(nx - sp.x, ny - sp.y) <= 0.85);
        if (qSpot) {
          this.stopWalk();
          this.hooks?.onQuestSpotTrigger?.(qSpot, this.locationId, nx, ny);
          return true;
        }
      }

      const enteredZone = this.findTriggerZoneAtTile(nx, ny);
      if (enteredZone) {
        this.triggerPathZone(enteredZone);
        return true;
      }

      if (!fromAutoWalk && !this.def.marketLocation) {
        const nearNpc = this.npcs.find(n => {
          if (n.id === this.lastInteractedNpcId) return false;
          const triggerDist = n.behindCounter ? 2.15 : 1.15;
          return Math.hypot(nx - n.x, ny - n.y) <= triggerDist;
        });
        if (nearNpc) {
          this.triggerNpc(nearNpc);
          return true;
        }
      }
      if (!this.targetNpcId && this.hooks?.onHeroStep?.(this.locationId, nx, ny, this.def)) {
        this.stopWalk();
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
      if (npc.action?.type === "door") {
        this.enter(npc.action.room);
        this.hooks?.onRoomChange?.();
        return;
      }
      this.lastInteractedNpcId = npc.id;
      const now = performance.now();
      if (npc.barks && npc.barks.length) {
        npc.speech = npc.barks[Math.floor(Math.random() * npc.barks.length)];
        npc.speechUntil = now + 3200;
      }
      if (this.hooks?.onInteract) this.hooks.onInteract(npc);
    },

    updateLivingCompanions(ts, dt) {
      if (global.OAKHAVEN?.CampRest?.isActive?.()) return;
      if (!LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId)) return;
      for (const f of (this.partyFollowers || [])) {
        if (!f || f.downed || f.isSummon) continue;
        if (f.mode === "explore" || f.mode === "move_hold" || (f.mode === "follow" && ts < (f.recallUntil || 0))) {
          continue;
        }

        if (f.replyPending && ts >= f.replyPending.at) {
          const rp = f.replyPending;
          f.replyPending = null;
          if (rp.targetKind === "npc" && rp.targetRef) {
            rp.targetRef.speech = rp.text;
            rp.targetRef.speechUntil = ts + 3000;
            rp.targetRef.pauseUntil = Math.max(rp.targetRef.pauseUntil || 0, ts + 2400);
          } else if (rp.targetKind === "wanderer" && rp.targetRef) {
            rp.targetRef.speech = rp.text;
            rp.targetRef.speechUntil = ts + 2800;
            rp.targetRef.pauseUntil = Math.max(rp.targetRef.pauseUntil || 0, ts + 2400);
          } else if (rp.targetKind === "companion" && rp.targetRef) {
            rp.targetRef.speech = rp.text;
            rp.targetRef.speechUntil = ts + 2800;
          }
        }

        if (f.mode === "errand_walk" || f.mode === "social_walk") {
          f.moveAcc = (f.moveAcc || 0) + (f.speed || 2.3) * dt;
          while (f.moveAcc >= 1 && f.path && f.path.length) {
            f.moveAcc -= 1;
            const step = f.path.shift();
            if (step && this.canStep(f.x,f.y,f.x+step.dx,f.y+step.dy)) {
              f.x += step.dx;
              f.y += step.dy;
            }
          }
          if (!f.path || f.path.length === 0) {
            f.moveAcc = 0;
            if (f.mode === "errand_walk" && f.errand) {
              f.mode = "errand_act";
              f.pauseUntil = ts + 1650;
              f.speech = f.errand.bubbleWork || "Taking care of this...";
              f.speechUntil = ts + 2600;
              const npc = this.npcs.find(n => n.id === f.errand.targetNpcId);
              if (npc) {
                npc.pauseUntil = Math.max(npc.pauseUntil || 0, ts + 2600);
                if (f.errand.npcReply) {
                  npc.speech = f.errand.npcReply;
                  npc.speechUntil = ts + 2800;
                }
              }
            } else {
              f.mode = "social_chat";
              f.pauseUntil = ts + 3400 + Math.random() * 2200;
              const chat = this.hooks?.getCompanionChat
                ? this.hooks.getCompanionChat(f.id, this.def.service || this.locationId, f.targetRef)
                : null;
              if (chat?.line) {
                f.speech = chat.line;
                f.speechUntil = ts + 3200;
                if (chat.reply && f.targetRef?.obj) {
                  f.replyPending = {
                    at: ts + 1050,
                    targetKind: f.targetRef.kind,
                    targetRef: f.targetRef.obj,
                    text: chat.reply
                  };
                }
              }
            }
          }
          continue;
        }

        if (f.mode === "errand_act") {
          if (ts >= (f.pauseUntil || 0)) {
            const err = f.errand;
            f.errand = null;
            f.errandCount = (f.errandCount || 0) + 1;
            let res = null;
            try { res = err?.execute ? err.execute() : null; } catch (_) {}
            f.speech = res?.bubble || err?.bubbleDone || "All set!";
            f.speechUntil = ts + 3400;
            if (res?.ok && this.hooks?.onCompanionErrandDone) {
              this.hooks.onCompanionErrandDone(res);
            }
            f.mode = "idle";
            f.nextThinkAt = ts + 2600 + Math.random() * 1400;
          }
          continue;
        }

        if (f.mode === "social_chat") {
          if (ts >= (f.pauseUntil || 0)) {
            f.mode = "idle";
            f.targetRef = null;
            f.nextThinkAt = ts + 1600 + Math.random() * 2200;
          }
          continue;
        }

        // Idle: decide next errand or social conversation!
        if (ts < (f.nextThinkAt || 0)) continue;
        f.nextThinkAt = ts + 2500 + Math.random() * 1500;

        if ((f.errandCount || 0) < 3 && this.hooks?.planCompanionErrand) {
          const errand = this.hooks.planCompanionErrand(f.id, this.def.service || this.locationId);
          if (errand && errand.targetNpcId) {
            // Local shopkeepers handle all counters for their service.
            const targetNpc = this.npcs.find(n => n.id === errand.targetNpcId) || (this.def.service && this.npcs[0]);
            if (targetNpc) errand.targetNpcId = targetNpc.id;
            if (targetNpc) {
              const dest = this.findFreeApproachTileForNpc(targetNpc, f.id);
              if (dest) {
                const path = (dest.x === f.x && dest.y === f.y)
                  ? []
                  : this.findPath(f.x, f.y, dest.x, dest.y);
                if (path.length || (dest.x === f.x && dest.y === f.y)) {
                  f.errand = errand;
                  f.destX = dest.x;
                  f.destY = dest.y;
                  f.path = path;
                  f.moveAcc = 0;
                  f.mode = "errand_walk";
                  f.speech = errand.bubbleWalk || "Be right back!";
                  f.speechUntil = ts + 2600;
                  continue;
                }
              }
            }
          }
        }

        // Otherwise wander to socialize with NPCs, tavern/market crowd, or fellow companions
        const pool = [];
        for (const n of this.npcs) {
          pool.push({ key: `npc:${n.id}`, kind: "npc", id: n.id, name: n.name, obj: n, tx: n.x, ty: n.y, isCounter: !!n.behindCounter });
        }
        for (const w of this.wanderers) {
          pool.push({ key: `w:${w.name}`, kind: "wanderer", id: w.name, name: w.name, obj: w, tx: w.x, ty: w.y });
        }
        for (const peer of (this.partyFollowers || [])) {
          if (peer.id !== f.id) {
            pool.push({ key: `c:${peer.id}`, kind: "companion", id: peer.id, name: peer.name, obj: peer, tx: peer.x, ty: peer.y });
          }
        }
        const filtered = pool.length > 1 ? pool.filter(p => p.key !== f.lastTargetKey) : pool;
        const pick = filtered[Math.floor(Math.random() * filtered.length)];
        if (pick) {
          const dest = pick.isCounter
            ? this.findFreeApproachTileForNpc(pick.obj, f.id)
            : this.findFreeAdjacentTile(pick.tx, pick.ty, f.id);
          if (dest) {
            const path = (dest.x === f.x && dest.y === f.y)
              ? []
              : this.findPath(f.x, f.y, dest.x, dest.y);
            if (path.length || (dest.x === f.x && dest.y === f.y)) {
              f.lastTargetKey = pick.key;
              f.targetRef = pick;
              f.destX = dest.x;
              f.destY = dest.y;
              f.path = path;
              f.moveAcc = 0;
              f.mode = "social_walk";
              if (pick.kind === "wanderer") {
                const arrival = ts + 1000 * path.length / f.speed;
                pick.obj.pauseUntil = Math.max(pick.obj.pauseUntil || 0, arrival + 3800);
              }
            }
          }
        }
      }
    },

    getCompanionMode(compId) {
      const f = (this.partyFollowers || []).find(p => p && p.id === compId);
      return f?.mode || "follow";
    },

    creatureBark(f, kind) {
      const key = `${f?.formId || ""} ${f?.name || ""} ${f?.id || ""}`.toLowerCase();
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      let table;
      if (/wolf|hound|dog|worg|timber/.test(key)) {
        table = {
          explore: ["*sniffs the air*", "*low growl, ears perked*", "*pads forward, nose to the ground*"],
          move: ["*woof!*", "*trots ahead*"],
          arrive: ["*pants, ears alert*", "*low ruff*"],
          recall: ["*yips and bounds back*", "*trots back to heel*"],
          alert: ["*sharp bark!*", "*snarls toward the brush!*"]
        };
      } else if (/wraith|spectral|ghost|shade|spirit|phantom|banshee/.test(key)) {
        table = {
          explore: ["*hollow, drifting sigh...*", "*pale mist curls silently*", "*faint, echoing whisper...*"],
          move: ["*glides through the air...*", "*cold, silent drift*"],
          arrive: ["*hovers in eerie stillness*", "*faint spectral hum...*"],
          recall: ["*drifts back like cold fog*", "*wisps gather silently*"],
          alert: ["*chilling, hollow wail!*", "*mist flares with cold light*"]
        };
      } else if (/skeleton|bone|zombie|ghoul|undead/.test(key)) {
        table = {
          explore: ["*dry bones clatter*", "*hollow rattle...*"],
          move: ["*clack-clack-clack*", "*stiff, rattling march*"],
          arrive: ["*stands still, jaw clicking*", "*bones settle*"],
          recall: ["*rattles back into formation*", "*clattering footsteps*"],
          alert: ["*sharp rattle of bone!*", "*hisses through clenched teeth*"]
        };
      } else if (/owl|raven|crow|hawk|eagle|falcon|bird/.test(key)) {
        table = {
          explore: ["*soft hoot in the breeze*", "*glides silently overhead*", "*tilts head, scanning*"],
          move: ["*flutters onward*", "*wingbeats overhead*"],
          arrive: ["*perches and ruffles feathers*", "*quiet hoot*"],
          recall: ["*swoops back down*", "*soft wingbeats*"],
          alert: ["*sharp screech!*", "*shrill warning cry!*"]
        };
      } else if (/bear|boar/.test(key)) {
        table = {
          explore: ["*heavy snort, sniffing*", "*low, rumbling grunt*", "*lumbering footsteps*"],
          move: ["*gruff huff!*", "*heavy trot*"],
          arrive: ["*huffs and stamps*", "*deep rumble*"],
          recall: ["*lumbers back*", "*low grunt*"],
          alert: ["*thunderous roar!*", "*snorts and bristles!*"]
        };
      } else if (/panther|cat|lynx|lion|tiger|sabre|cougar|leopard/.test(key)) {
        table = {
          explore: ["*silent, stalking prowl*", "*tail flicks, eyes narrowed*", "*low purring rumble*"],
          move: ["*pads silently forward*", "*sleek bound*"],
          arrive: ["*crouches low, tail twitching*", "*quiet hiss*"],
          recall: ["*bounds silently back*", "*soft chuff*"],
          alert: ["*sharp yowl!*", "*snarls, claws bared!*"]
        };
      } else if (/spider|bat|rat|swarm|insect|beetle|scorpion/.test(key)) {
        table = {
          explore: ["*faint skittering...*", "*chitinous clicks*", "*nervous squeak*"],
          move: ["*scuttles ahead*", "*quick skittering*"],
          arrive: ["*crouches, antennae twitching*", "*quiet chitter*"],
          recall: ["*scuttles back*", "*quick chittering*"],
          alert: ["*sharp hiss and clicks!*", "*shrill chittering!*"]
        };
      } else if (/treant|oak|elemental|golem|servitor|construct|stone|fire|water|earth|air|wisp/.test(key)) {
        table = {
          explore: ["*groaning bark and rustling leaves*", "*low elemental hum*", "*heavy stone footsteps*"],
          move: ["*crackle of arcane energy*", "*steady rumble*"],
          arrive: ["*settles with a deep hum*", "*stands like carved stone*"],
          recall: ["*pulses and drifts back*", "*lumbers back to heel*"],
          alert: ["*resonant chime of warning!*", "*surges with arcane crackle!*"]
        };
      } else if (/imp|fiend|nightmare|demon|hellhound|devil/.test(key)) {
        table = {
          explore: ["*sulphurous hiss...*", "*cackles softly*", "*ember-lit snort*"],
          move: ["*flits through shadow*", "*hooves strike sparks*"],
          arrive: ["*smolders quietly*", "*wicked chitter*"],
          recall: ["*snaps back in a curl of smoke*", "*low hiss*"],
          alert: ["*shrill, fiery shriek!*", "*snarls in a burst of sparks!*"]
        };
      } else if (/stag|elk|deer|horse|steed/.test(key)) {
        table = {
          explore: ["*antlers raised, sniffing the wind*", "*soft hoofbeat*", "*alert snort*"],
          move: ["*bounds gracefully*", "*steady trot*"],
          arrive: ["*stamps a hoof*", "*quiet snort*"],
          recall: ["*trots back to your side*", "*gentle whinny*"],
          alert: ["*sharp warning snort!*", "*rears slightly, antlers low!*"]
        };
      } else if (/snake|serpent|viper|drake|wyvern|dragon/.test(key)) {
        table = {
          explore: ["*sibilant hiss...*", "*slithers silently through the grass*", "*forked tongue flicks*"],
          move: ["*glides forward*", "*low hiss*"],
          arrive: ["*coils and watches*", "*quiet hiss*"],
          recall: ["*slithers back*", "*hisses softly*"],
          alert: ["*sharp, menacing hiss!*", "*flares hood with a hiss!*"]
        };
      } else {
        table = {
          explore: ["*sniffs and scans the area*", "*alerts its senses*", "*prowls nearby*"],
          move: ["*moves out*", "*pads forward*"],
          arrive: ["*holds position*", "*waits alertly*"],
          recall: ["*returns to your side*", "*falls back in step*"],
          alert: ["*sharp warning cry!*", "*alerts to danger!*"]
        };
      }
      return pick(table[kind] || table.explore);
    },

    commandExplore(compId) {
      if (!this.active) return { ok: false, reason: "inactive" };
      const f = (this.partyFollowers || []).find(p => p && p.id === compId);
      if (!f || f.downed) return { ok: false, reason: "unavailable" };
      const now = performance.now();
      this.exploreRecalled = false;
      if (f.mode === "explore") {
        f.mode = "follow";
        this.exploringCompIds.delete(compId);
        f.path = [];
        f.moveAcc = 0;
        f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "recall") : "Back on your flank!";
        f.speechUntil = now + 2200;
        return { ok: true, name: f.name, exploring: false };
      }
      f.mode = "explore";
      this.exploringCompIds.add(compId);
      f.errand = null;
      f.targetRef = null;
      f.replyPending = null;
      f.path = [];
      f.moveAcc = 0;
      f.explorePauseUntil = now + 60;
      f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "explore") : "Scouting ahead!";
      f.speechUntil = now + 2400;
      return { ok: true, name: f.name, exploring: true };
    },

    commandMoveTo(compId, tx, ty) {
      if (!this.active) return { ok: false, reason: "inactive" };
      const f = (this.partyFollowers || []).find(p => p && p.id === compId);
      if (!f || f.downed) return { ok: false, reason: "unavailable" };
      const gx = Math.max(1, Math.min(COLS - 2, Math.floor(tx)));
      const gy = Math.max(1, Math.min(ROWS - 2, Math.floor(ty)));
      let dest = null;
      if (this.isWalkable(gx, gy)) {
        dest = { x: gx, y: gy };
      } else {
        let bestDist = Infinity;
        for (let r = 1; r <= 2 && !dest; r++) {
          for (let dy = -r; dy <= r; dy++) {
            for (let dx = -r; dx <= r; dx++) {
              const cx = gx + dx, cy = gy + dy;
              if (this.isWalkable(cx, cy)) {
                const d = Math.hypot(dx, dy);
                if (d < bestDist) {
                  bestDist = d;
                  dest = { x: cx, y: cy };
                }
              }
            }
          }
        }
      }
      if (!dest) return { ok: false, reason: "blocked" };
      const path = (dest.x === f.x && dest.y === f.y) ? [] : this.findPath(f.x, f.y, dest.x, dest.y);
      if (!path.length && !(dest.x === f.x && dest.y === f.y)) {
        return { ok: false, reason: "unreachable" };
      }
      const now = performance.now();
      this.exploreRecalled = false;
      this.exploringCompIds.delete(compId);
      f.mode = "move_hold";
      f.errand = null;
      f.targetRef = null;
      f.replyPending = null;
      f.destX = dest.x;
      f.destY = dest.y;
      f.path = path;
      f.moveAcc = 0;
      f.announceArrive = path.length > 0;
      f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "move") : "Moving there!";
      f.speechUntil = now + 2200;
      return { ok: true, name: f.name, x: dest.x, y: dest.y };
    },

    handleMoveCommandClick(compId, clientX, clientY, rect) {
      if (!this.active || !rect || !rect.width || !rect.height) return { ok: false, reason: "inactive" };
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      if (px < 0 || py < 0 || px > rect.width || py > rect.height) return { ok: false, reason: "outside" };
      const tx = Math.floor((px / rect.width) * COLS);
      const ty = Math.floor((py / rect.height) * ROWS);
      return this.commandMoveTo(compId, tx, ty);
    },

    recallParty() {
      if (!this.active) {
        return { anyRecalled: false, count: 0 };
      }
      const now = performance.now();
      const isLiving = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      this.exploreRecalled = true;
      this.exploringCompIds.clear();
      this.lastHeroMoveTs = now;
      let count = 0;
      let firstLiving = null;
      const { dirX, dirY } = this.getHeroHeading();
      const occupied = new Set([`${this.hero.x},${this.hero.y}`]);
      for (const f of (this.partyFollowers || [])) {
        if (!f) continue;
        if (!firstLiving && !f.downed) firstLiving = f;
        const wasAway = (f.mode === "explore" || f.mode === "move_hold" || f.mode === "errand_walk" || f.mode === "errand_act" || f.mode === "social_walk" || f.mode === "social_chat");
        f.mode = "follow";
        f.errand = null;
        f.targetRef = null;
        f.replyPending = null;
        f.path = [];
        f.moveAcc = 0;
        f.announceArrive = false;
        f.recallUntil = isLiving ? (now + 8000) : 0;
        const ownerAnchor = (f.isSummon && f.ownerId && f.ownerId !== "hero")
          ? (this.partyFollowers.find(p => p.id === f.ownerId) || this.hero)
          : this.hero;
        const spot = this.pickOrganicFollowerTile(f, dirX, dirY, occupied, ownerAnchor);
        occupied.add(`${spot.x},${spot.y}`);
        f.x = spot.x;
        f.y = spot.y;
        f.destX = spot.x;
        f.destY = spot.y;
        if (wasAway) count++;
      }
      if (firstLiving) {
        firstLiving.speech = (firstLiving.isSummon || firstLiving.formId) ? this.creatureBark(firstLiving, "recall") : "Regrouping, captain!";
        firstLiving.speechUntil = now + 2600;
      }
      return { anyRecalled: count > 0, count };
    },

    updateOutskirtsExplorers(ts, dt) {
      if (!this.active) return;
      if (global.OAKHAVEN?.CampRest?.isActive?.()) return;
      if (this.activeRandomEncounter?.phase === "animating") return;
      if (this.hooks?.isBlocked && this.hooks.isBlocked()) return;

      const taken = new Set([`${this.hero.x},${this.hero.y}`]);
      for (const peer of (this.partyFollowers || [])) {
        if (peer) taken.add(`${Math.round(peer.destX ?? peer.x)},${Math.round(peer.destY ?? peer.y)}`);
      }

      const barks = [
        "Checking the brush...",
        "Fresh tracks over here.",
        "Keeping watch on the flank.",
        "Let's scout ahead a pace.",
        "Wind's carrying strange scents...",
        "Hmm, something glinted nearby."
      ];

      (this.partyFollowers || []).forEach((f) => {
        if (!f || f.downed) return;
        if (f.mode === "move_hold") {
          if (f.path && f.path.length) {
            f.moveAcc = (f.moveAcc || 0) + 3.2 * dt;
            while (f.moveAcc >= 1 && f.path.length) {
              f.moveAcc -= 1;
              const step = f.path.shift();
              if (step && this.canStep(f.x,f.y,f.x+step.dx,f.y+step.dy)) {
                f.x += step.dx;
                f.y += step.dy;
              }
            }
            if (!f.path.length) {
              f.moveAcc = 0;
              if (f.announceArrive) {
                f.announceArrive = false;
                f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "arrive") : "In position!";
                f.speechUntil = ts + 2000;
              }
            }
          }
          return;
        }
        if (f.mode !== "explore") return;
        if (f.path && f.path.length) {
          f.moveAcc = (f.moveAcc || 0) + 2.05 * dt;
          while (f.moveAcc >= 1 && f.path.length) {
            f.moveAcc -= 1;
            const step = f.path.shift();
            if (step && this.canStep(f.x,f.y,f.x+step.dx,f.y+step.dy)) {
              f.x += step.dx;
              f.y += step.dy;
            }
          }
          if (!f.path.length) {
            f.moveAcc = 0;
            f.explorePauseUntil = ts + 2400 + Math.random() * 2000;
            if (!this.dialogueQueue && Math.random() < 0.34 && ts > (f.speechUntil || 0)) {
              f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "explore") : barks[Math.floor(Math.random() * barks.length)];
              f.speechUntil = ts + 2600;
            }
          }
          return;
        }

        if (ts < (f.explorePauseUntil || 0)) return;
        f.explorePauseUntil = ts + 2200 + Math.random() * 1800;

        // Pick a safe walkable spot on the map to wander & explore
        const re = this.activeRandomEncounter;
        const candidates = [];
        const nearRe = [];
        for (let y = 2; y <= ROWS - 3; y++) {
          for (let x = 2; x <= COLS - 3; x++) {
            if (!this.isWalkable(x, y) || this.isExit(x, y)) continue;
            if (taken.has(`${x},${y}`)) continue;
            if (this.findTriggerZoneAtTile(x, y) || this.findSceneZoneAtTile(x, y)) continue;
            const dSelf = Math.hypot(x - f.x, y - f.y);
            if (dSelf >= 2.0 && dSelf <= 9.0) {
              candidates.push({ x, y });
              if (re && re.phase === "armed" && Math.hypot(x - re.x, y - re.y) <= 2.2) {
                nearRe.push({ x, y });
              }
            }
          }
        }
        const pickPool = (nearRe.length && Math.random() < 0.28) ? nearRe : candidates;
        if (pickPool.length) {
          const dest = pickPool[Math.floor(Math.random() * pickPool.length)];
          const path = this.findPath(f.x, f.y, dest.x, dest.y);
          if (path.length) {
            taken.add(`${dest.x},${dest.y}`);
            f.destX = dest.x;
            f.destY = dest.y;
            f.path = path;
            f.moveAcc = 0;
          }
        }
      });
    },

    startRandomEncounterAnimation(enc, triggeredBy, ts) {
      if (!enc || enc.phase !== "armed") return;
      this.stopWalk();
      this.cancelDialogueSequence();
      const now = ts || performance.now();
      enc.phase = "animating";
      enc.animStartTs = now;
      enc.triggeredBy = triggeredBy || "hero";
      if (this.hooks?.sfx) {
        this.hooks.sfx(enc.kind === "ambush" ? "sword" : "scroll");
      }

      if (enc.kind === "ambush") {
        const cx = this.hero.x;
        const cy = this.hero.y;
        const n = Math.max(3, Math.min(5, enc.entry?.count || 4));
        const actors = [];
        const baseAngle = Math.atan2(enc.y - cy, enc.x - cx);
        for (let i = 0; i < n; i++) {
          const ang = baseAngle + (i * (Math.PI * 2)) / n;
          const startDist = 4.6 + (i % 2) * 0.9;
          const endDist = i === 0 ? 1.55 : 1.78;
          const sx = Math.max(0.8, Math.min(COLS - 1.8, cx + Math.cos(ang) * startDist));
          const sy = Math.max(0.8, Math.min(ROWS - 1.8, cy + Math.sin(ang) * startDist));
          const tx = Math.max(0.8, Math.min(COLS - 1.8, cx + Math.cos(ang) * endDist));
          const ty = Math.max(0.8, Math.min(ROWS - 1.8, cy + Math.sin(ang) * endDist));
          actors.push({
            isLeader: i === 0,
            name: i === 0 ? (enc.entry.leaderName || "Ambush Leader") : (enc.entry.enemyName || "Raider"),
            icon: i === 0 ? (enc.entry.leaderIcon || enc.entry.icon) : (enc.entry.minionIcon || enc.entry.icon),
            img: i === 0 ? enc.entry.leaderImg : enc.entry.minionImg,
            rx: sx,
            ry: sy,
            tx,
            ty,
            walkCycle: i * 1.1,
            isMoving: true,
            speech: ""
          });
        }
        enc.actors = actors;

        // Party reaction bark
        const alive = (this.partyFollowers || []).filter(f => f && !f.downed);
        if (alive.length && enc.entry?.companionReaction) {
          const nonCreature = alive.find(f => !f.isSummon && !f.formId);
          const speaker = (triggeredBy && typeof triggeredBy === "object" && !triggeredBy.downed)
            ? triggeredBy
            : (nonCreature || alive[0]);
          speaker.speech = (speaker.isSummon || speaker.formId) ? this.creatureBark(speaker, "alert") : enc.entry.companionReaction;
          speaker.speechUntil = now + 1900;
        }
      } else {
        // Discovery prop callout
        const alive = (this.partyFollowers || []).filter(f => f && !f.downed);
        if (alive.length) {
          const nonCreature = alive.find(f => !f.isSummon && !f.formId);
          const speaker = (triggeredBy && typeof triggeredBy === "object" && !triggeredBy.downed)
            ? triggeredBy
            : (nonCreature || alive[0]);
          speaker.speech = (speaker.isSummon || speaker.formId) ? this.creatureBark(speaker, "alert") : (enc.entry?.companionCallout || enc.entry?.discoverLine || "Look what we found!");
          speaker.speechUntil = now + 1800;
        }
      }
    },

    updateRandomEncounter(ts, dt) {
      const enc = this.activeRandomEncounter;
      const le = global.OAKHAVEN?.LivingEncounters;
      if(enc?.scenePending){
        const terrainScore=sceneTerrain(this.def);
        if(this.terrainPending()||(!terrainScore&&ts<enc.sceneDeadline))return;
        enc.scenePending=false;
        le?.initEncounter(enc,{def:this.def,now:ts,hero:this.hero,terrainScore,
          reserved:this.getActiveQuestSpots().map(p=>({x:p.x,y:p.y})),
          isWalkableFn:(x,y)=>this.isWalkable(x,y),
          findPathFn:(x1,y1,x2,y2)=>this.findPath(x1,y1,x2,y2)});
        return;
      }

      // At most one passing group per road visit.
      if (!enc || enc.phase === "done") {
        if (
          this.def?.isOutskirts && !this.def?.isSettlement && this.locationId !== "outskirts" &&
          !this.dynamicRoadSpawnedThisVisit && !this.hooks?.isBlocked?.() &&
          ts >= (this.nextDynamicRoadCheckTs || 0)
        ) {
          this.nextDynamicRoadCheckTs = ts + 14000 + Math.random() * 4000;
          if (Math.random() < 0.28 && global.OAKHAVEN?.OutskirtsEncounters?.rollDynamicRoadEvent) {
            const dyn = global.OAKHAVEN.OutskirtsEncounters.rollDynamicRoadEvent(
              this.locationId,
              this.def,
              this.hero,
              (x, y) => this.isWalkable(x, y),
              this.hooks?.getSeenOutskirtsEncounters ? this.hooks.getSeenOutskirtsEncounters() : [],
              { metTravelers: this.hooks?.getMetTravelers?.(), isNight: !!global.OAKHAVEN?.getWorldTime?.()?.isNight }
            );
            if (dyn && le?.initEncounter) {
              le.initEncounter(dyn, {
                hero: this.hero,
                def: this.def,
                now: ts,
                isWalkableFn: (x, y) => this.isWalkable(x, y),
                findPathFn: (x1, y1, x2, y2) => this.findPath(x1, y1, x2, y2)
              });
              // Announce only a successfully initialized, visible road actor.
              if (dyn.phase !== "walking" || !(dyn.merchantActor || dyn.actors.length) || !dyn.roadPath?.length) return;
              this.activeRandomEncounter = dyn;
              this.dynamicRoadSpawnedThisVisit = true;
              this.hooks?.toast?.(dyn.entry.discoverLine || "Movement down the road ahead!", "info");
            }
          }
        }
        return;
      }

      if (le?.update && enc.liveReady) {
        le.update(enc, this, ts, dt);
        return;
      }

      if (enc.phase === "armed") {
        if (this.hooks?.isBlocked && this.hooks.isBlocked()) return;
        const dHero = Math.hypot(this.hero.x - enc.x, this.hero.y - enc.y);
        if (dHero <= (enc.triggerRadius || 0.95)) {
          this.startRandomEncounterAnimation(enc, "hero", ts);
          return;
        }
        for (const f of (this.partyFollowers || [])) {
          if (!f || f.downed || (f.mode !== "explore" && f.mode !== "move_hold")) continue;
          const dComp = Math.hypot(f.rx - enc.x, f.ry - enc.y);
          if (dComp <= 0.95) {
            this.startRandomEncounterAnimation(enc, f, ts);
            return;
          }
        }
        return;
      }

      if (enc.phase === "animating") {
        const elapsed = ts - (enc.animStartTs || ts);
        if (enc.kind === "ambush") {
          let allArrived = true;
          for (const a of (enc.actors || [])) {
            const dx = a.tx - a.rx;
            const dy = a.ty - a.ry;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.05) {
              allArrived = false;
              a.isMoving = true;
              const step = Math.min(dist, 4.8 * dt);
              a.rx += (dx / dist) * step;
              a.ry += (dy / dist) * step;
              a.walkCycle = (a.walkCycle || 0) + dt * 15;
            } else {
              a.rx = a.tx;
              a.ry = a.ty;
              a.isMoving = false;
              a.walkCycle = 0;
            }
          }
          if ((elapsed >= 850 || allArrived) && enc.actors?.[0] && !enc.actors[0].speech) {
            enc.actors[0].speech = enc.entry?.cry || "AMBUSH! ATTACK!";
          }
          if (elapsed >= 2200 && !enc.launched) {
            enc.launched = true;
            enc.phase = "done";
            if (this.hooks?.onRandomMapEncounter) {
              this.hooks.onRandomMapEncounter(enc, this.locationId, this.hero.x, this.hero.y);
            }
          }
        } else {
          if (elapsed >= 920 && !enc.launched) {
            enc.launched = true;
            enc.phase = "done";
            if (this.hooks?.onRandomMapEncounter) {
              this.hooks.onRandomMapEncounter(enc, this.locationId, this.hero.x, this.hero.y);
            }
          }
        }
      }
    },

    updateActors(ts) {
      const dt = Math.min(0.1, Math.max(0.001, (ts - (this.lastTickTs || ts)) / 1000));
      this.lastTickTs = ts;
      if(this.terrainPending())return;
      this.reconcileTerrain();

      this.updateDialogueSequence(ts);
      this.updateLivingCompanions(ts, dt);
      this.updateOutskirtsExplorers(ts, dt);
      if(this.def.isOutskirts&&!this.def.isSettlement&&!this.def.district&&ts>(this._nextTerrainFollow||0)){
        this._nextTerrainFollow=ts+160;this.updatePartyFollowers();
      }
      this.updateRandomEncounter(ts, dt);

      const hdx = this.hero.x - this.hero.rx;
      const hdy = this.hero.y - this.hero.ry;
      const hDist = Math.hypot(hdx, hdy);
      if (hDist > 0.03) {
        const hStep = Math.min(hDist, 6.2 * dt);
        this.hero.rx += (hdx / hDist) * hStep;
        this.hero.ry += (hdy / hDist) * hStep;
        this.hero.isMoving = true;
        this.hero.walkCycle = (this.hero.walkCycle || 0) + dt * 13.5;
      } else {
        this.hero.rx = this.hero.x;
        this.hero.ry = this.hero.y;
        this.hero.isMoving = false;
        this.hero.walkCycle = 0;
      }

      const isLivingLoc = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      for (const f of (this.partyFollowers || [])) {
        const fdx = f.x - f.rx;
        const fdy = f.y - f.ry;
        const fDist = Math.hypot(fdx, fdy);
        const speed = f.mode === "move_hold"
          ? 3.2
          : f.mode === "explore"
            ? 2.15
            : (isLivingLoc && f.mode !== "follow" ? (f.speed || 2.3) : 4.5);
        if (fDist > 0.035) {
          const fStep = Math.min(fDist, speed * dt);
          f.rx += (fdx / fDist) * fStep;
          f.ry += (fdy / fDist) * fStep;
          f.isMoving = true;
          f.walkCycle = (f.walkCycle || 0) + dt * (f.mode === "explore" ? 9.5 : 12.5);
        } else {
          f.rx = f.x;
          f.ry = f.y;
          f.isMoving = false;
          f.walkCycle = 0;
        }
      }

      for (const npc of this.npcs) {
        if (!npc.waypoints || npc.waypoints.length <= 1 || npc.speed <= 0) {
          npc.isMoving = false;
          continue;
        }
        const pauseForHero=this.def.marketLocation ? this.targetNpcId===npc.id :
          Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= (npc.behindCounter ? 2.4 : 1.8);
        if (pauseForHero || this.hoverNpcId === npc.id) {
          npc.isMoving = false;
          continue;
        }
        if (ts < npc.pauseUntil) {
          npc.isMoving = false;
          continue;
        }
        const target = npc.waypoints[npc.wpIdx % npc.waypoints.length];
        const dx = target.x - npc.x;
        const dy = target.y - npc.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 0.06) {
          npc.x = target.x;
          npc.y = target.y;
          npc.isMoving = false;
          npc.wpIdx = (npc.wpIdx + 1) % npc.waypoints.length;
          npc.pauseUntil = ts + (this.def.marketLocation ? 850+Math.random()*1700 : 1800+Math.random()*2600);
          if (npc.barks && npc.barks.length && Math.random() < 0.35 && ts > npc.speechUntil) {
            npc.speech = npc.barks[Math.floor(Math.random() * npc.barks.length)];
            npc.speechUntil = ts + 2800;
          }
        } else {
          npc.isMoving = true;
          const step = Math.min(dist, npc.speed * dt);
          npc.x += (dx / dist) * step;
          npc.y += (dy / dist) * step;
        }
      }

      for (const w of this.wanderers) {
        if (w.pedestrian) {
          global.OAKHAVEN.Streets.walk(this,w,ts,dt);
          continue;
        }
        if (!w.stops || !w.stops.length) {
          w.isMoving = false;
          continue;
        }
        if (ts < w.pauseUntil) {
          w.isMoving = false;
          continue;
        }
        const target = w.stops[w.stopIdx % w.stops.length];
        // Preserve Oakhaven's stops, pauses and conversations, taking the aisles
        // between them instead of cutting diagonally through furniture.
        let next=target;
        if (this.def.districtId || this.def.marketLocation) {
          if (!w.route) {
            let x=Math.round(w.x), y=Math.round(w.y);
            w.route=this.findPath(x,y,target.x,target.y).map(step=>{
              x+=step.dx; y+=step.dy;
              return {x,y};
            });
          }
          next=w.route[0] || target;
        }
        const dx = next.x - w.x;
        const dy = next.y - w.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 0.08) {
          w.x = next.x;
          w.y = next.y;
          if(w.route?.length) w.route.shift();
          if(w.route?.length) continue;
          w.route=null;
          w.isMoving = false;
          w.stopIdx = (w.stopIdx + 1) % w.stops.length;
          w.pauseUntil = ts + 2400 + Math.random() * 3200;
          if(this.def.marketLocation){
            global.OAKHAVEN.SettlementMarkets.browse(this,w,target,ts);
          } else if (w.barks && w.barks.length && Math.random() < 0.45 && ts > w.speechUntil) {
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
          w.isMoving = true;
          const step = Math.min(dist, w.speed * dt);
          w.x += (dx / dist) * step;
          w.y += (dy / dist) * step;
        }
      }
    },

    render(ctx, w, h, ts) {
      if (!this.active || !this.def) return;
      this.updateActors(ts);
      global.OAKHAVEN?.CampRest?.update?.(this, ts);
      const pan=this.pan;
      if(!pan || ts-pan.start>=360) {
        this.pan=null;
        this.paint(ctx,w,h,ts);
        return;
      }
      const t=Math.max(0,(ts-pan.start)/360);
      const ease=t*t*(3-2*t);
      const dx=pan.dir==="east"?w:pan.dir==="west"?-w:0;
      const dy=pan.dir==="south"?h:pan.dir==="north"?-h:0;
      ctx.save();
      ctx.translate(-dx*ease,-dy*ease);
      ctx.drawImage(pan.frame,0,0,w,h);
      ctx.translate(dx,dy);
      ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();
      this.paint(ctx,w,h,ts);
      ctx.restore();
    },

    paint(ctx,w,h,ts) {
      const cw = w / COLS;
      const ch = h / ROWS;
      const pulse = 0.5 + 0.5 * Math.sin(ts / 340);

      // 1. Custom generated town interior map (falls back cleanly to sourcebook battlemap until generated!)
      const bgIm = getImg(this.def.customBgImg || this.def.bgImg, this.def.bgImg);
      const usingCustom = !!(bgIm && bgIm._ready && this.def.customBgImg && bgIm.src.indexOf(this.def.customBgImg) !== -1);
      if (bgIm && bgIm._ready) {
        if (usingCustom && this.def.frame) {
          global.OAKHAVEN.NortariaLayouts.draw(ctx, bgIm, this.def.frame, w, h);
        } else if (!usingCustom && this.def.bgCrop) {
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
        ctx.fillStyle = usingCustom ? "rgba(12, 10, 9, 0.08)" : "rgba(12, 10, 9, 0.18)";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = this.def.floorStyle === "wood" ? "#3b2314" : this.def.floorStyle === "grass" ? "#2d4425" : "#292524";
        ctx.fillRect(0, 0, w, h);
      }

      // Water is a property of painted art, independent of navigation and
      // settlement flags. Sample the exact same crop/flip as the background.
      const M=global.OAKHAVEN.MapTerrain;
      const fxBiome=this.def.nortariaBiome||this.def.fxTheme||this.def.zoneId||"";
      const waterMask=bgIm?._ready?M.fromImage(bgIm,usingCustom?this.def.customBgImg:this.def.bgImg,COLS,ROWS,{flip:usingCustom&&!!this.def.frame?.flipX,crop:!usingCustom?this.def.bgCrop:null,biome:fxBiome}):null;
      if(waterMask)M.drawWater(ctx,w,h,ts,waterMask);

      if (this.def.illustrated) {
        const streets=global.OAKHAVEN.Streets;
        if (bgIm?._ready && this.def.illustratedWeather) streets.weather(ctx,bgIm,ts,w,h,{skipWater:true});
        for(const door of this.npcs) {
          if(this.hoverNpcId===door.id || this.targetNpcId===door.id) {
            streets.highlight(ctx,door.lot,cw,ch,`${door.icon} ${door.name}`);
          }
        }
        streets.birds(ctx,ts,w,h);
      } else if (this.def.street) {
        const streets = global.OAKHAVEN.Streets;
        if (bgIm?._ready && !this.def.city) streets.weather(ctx,bgIm,ts,w,h,{skipWater:true});
        const tree=this.def.tree;
        if(this.def.city) streets.frontage(ctx,this.def.city,getImg(streets.root+"frontages.webp"),cw,ch);
        if(!this.def.city && !this.def.paintedCenter) streets.sprite(ctx,getImg(tree.src),tree.bounds,cw,ch,false);
        for (const door of this.npcs) {
          const lit=this.hoverNpcId===door.id || this.targetNpcId===door.id;
          streets.sprite(ctx,getImg(door.tokenImg),door.lot,cw,ch,lit);
        }
        if(this.def.city) streets.fixtures(ctx,this.def,getImg(streets.root+"civic.webp"),cw,ch);
        else if(!this.def.paintedCenter) streets.driftingLeaves(ctx,tree,cw,ch,ts);
        streets.birds(ctx,ts,w,h);
      }
      // 1.5 Live Map Environmental Animation Under-Layer (Wilderness Trails & Quest Entrances)
      if (this.def.isOutskirts && (this.def.isQuestEntrance || !this.def.isSettlement) && global.OAKHAVEN?.VttMapFX?.drawUnderTokens) {
        const theme = this.def.fxTheme || (this.def.zoneId === "thornwood" ? "forest" : this.def.zoneId) || "forest";
        global.OAKHAVEN.VttMapFX.drawUnderTokens(ctx, w, h, this.def.customBgImg || this.def.bgImg, theme, ts, null, waterMask);
      }

      // 2. Gather Exit Door Tiles (no yellow squares, door icon, or text — hover/long-press sunlight only)
      let eMinX = 99, eMaxX = -1, eMinY = 99, eMaxY = -1;
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (this.def.grid[y]?.[x] === "E") {
            if (x < eMinX) eMinX = x;
            if (x > eMaxX) eMaxX = x;
            if (y < eMinY) eMinY = y;
            if (y > eMaxY) eMaxY = y;
          }
        }
      }
      const hasTownExitDoor = eMaxX >= eMinX;

      if(this.def.marketLocation)global.OAKHAVEN.SettlementMarkets.ambience(ctx,w,h,ts,this.def.marketLocation);
      // 4. Townsfolk and customers
      const speechQueue = [];
      for (const wr of this.wanderers) {
        const sp = ts < wr.speechUntil ? wr.speech : "";
        this.drawToken(ctx, wr.x, wr.y, cw, ch, {
          icon: wr.icon,
          tokenImg: wr.tokenImg,
          color: wr.color,
          accent: "#e7e5e4",
          scale: this.def.city || this.def.marketLocation ? .34 : .40,
          label: wr.pedestrian ? "" : wr.name,
          isWanderer: true,
          isMoving: !!wr.isMoving,
          ts
        });
        if (sp) speechQueue.push({ gx: wr.x, gy: wr.y, scale: 0.40, text: sp, variant: "npc" });
      }

      // 2b. Warm Sunlight Edge Rays on Hover / Long-Press (no exit name/arrow spoilers)
      if (this.def.isOutskirts || hasTownExitDoor) {
        const exitList = this.def.isOutskirts && Array.isArray(this.def.triggerZones)
          ? this.def.triggerZones.filter(z => this.isTriggerZoneAccessible(z))
          : [];
        if (this.locationId === "outskirts") {
          exitList.push({ id: "tr_oakhaven_gate", dir: "south", x1: 7, y1: 10, x2: 10, y2: 11 });
        } else if (hasTownExitDoor) {
          exitList.push({ id: "tr_e_exit", dir: "south", x1: eMinX, y1: eMinY, x2: eMaxX, y2: eMaxY });
        }
        const revealAll = ts < (this.exitLightUntil || 0);
        const unit = Math.min(cw, ch);
        this._exitGlowAlpha = this._exitGlowAlpha || {};

        exitList.forEach((ex) => {
          const isLit = revealAll || this.hoverTriggerId === ex.id;
          // Some trails end at a landing inside the painting. Mark the actual
          // travel tile instead of illuminating an unreachable edge.
          if (ex.landing) {
            ctx.save();
            ctx.translate((ex.walkTo.x + .5) * cw, (ex.walkTo.y + .5) * ch);
            ctx.rotate({north:0,east:Math.PI/2,south:Math.PI,west:-Math.PI/2}[ex.dir]);
            ctx.fillStyle = "rgba(30,21,12,.78)";
            ctx.strokeStyle = isLit ? "#fff3bc" : "#dfbc76";
            ctx.lineWidth = Math.max(1,unit*.025);
            ctx.beginPath();
            ctx.arc(0,0,unit*.28,0,Math.PI*2);
            ctx.fill();
            ctx.stroke();
            ctx.lineWidth = unit*.055;
            ctx.beginPath();
            ctx.moveTo(-unit*.14,unit*.06);
            ctx.lineTo(0,-unit*.09);
            ctx.lineTo(unit*.14,unit*.06);
            ctx.stroke();
            ctx.restore();
            return;
          }
          const prevA = this._exitGlowAlpha[ex.id] || 0;
          const nextA = isLit
            ? Math.max(prevA + (1 - prevA) * 0.34, 0.48)
            : (prevA * 0.84);
          this._exitGlowAlpha[ex.id] = nextA < 0.01 ? 0 : nextA;
          const a = this._exitGlowAlpha[ex.id];
          if (a <= 0.01) return;

          const spotCx = ((ex.x1 + ex.x2 + 1) * 0.5) * cw;
          const spotCy = ((ex.y1 + ex.y2 + 1) * 0.5) * ch;
          const spanW = Math.max(cw * 2.4, (ex.x2 - ex.x1 + 1) * cw);
          const spanH = Math.max(ch * 2.2, (ex.y2 - ex.y1 + 1) * ch);

          let ox = spotCx, oy = -ch * 0.15, nx = 0, ny = 1, txV = 1, tyV = 0, halfSpan = spanW * 0.55;
          if (ex.dir === "south") {
            ox = spotCx; oy = h + ch * 0.15; nx = 0; ny = -1; txV = 1; tyV = 0; halfSpan = spanW * 0.55;
          } else if (ex.dir === "west") {
            ox = -cw * 0.15; oy = spotCy; nx = 1; ny = 0; txV = 0; tyV = 1; halfSpan = spanH * 0.55;
          } else if (ex.dir === "east") {
            ox = w + cw * 0.15; oy = spotCy; nx = -1; ny = 0; txV = 0; tyV = 1; halfSpan = spanH * 0.55;
          }

          const reach = unit * 3.2;
          ctx.save();
          ctx.globalCompositeOperation = "screen";

          // 1. Soft radial sun-bloom pouring inward from outside the map edge
          const bloom = ctx.createRadialGradient(ox, oy, unit * 0.15, ox, oy, reach);
          bloom.addColorStop(0, `rgba(255, 248, 214, ${(0.72 * a).toFixed(3)})`);
          bloom.addColorStop(0.35, `rgba(253, 214, 110, ${(0.38 * a).toFixed(3)})`);
          bloom.addColorStop(0.72, `rgba(245, 178, 56, ${(0.12 * a).toFixed(3)})`);
          bloom.addColorStop(1, "rgba(245, 178, 56, 0)");
          ctx.fillStyle = bloom;
          ctx.beginPath();
          ctx.arc(ox, oy, reach, 0, Math.PI * 2);
          ctx.fill();

          // 2. Crisp warm rim glow along the outer edge of the exit opening
          const edgeX1 = ox + txV * (-halfSpan), edgeY1 = oy + tyV * (-halfSpan);
          const edgeX2 = ox + txV * halfSpan, edgeY2 = oy + tyV * halfSpan;
          const rim = ctx.createLinearGradient(ox, oy, ox + nx * (unit * 0.85), oy + ny * (unit * 0.85));
          rim.addColorStop(0, `rgba(255, 251, 232, ${(0.88 * a).toFixed(3)})`);
          rim.addColorStop(1, "rgba(253, 224, 120, 0)");
          ctx.fillStyle = rim;
          ctx.beginPath();
          ctx.moveTo(edgeX1, edgeY1);
          ctx.lineTo(edgeX2, edgeY2);
          ctx.lineTo(edgeX2 + nx * (unit * 0.9), edgeY2 + ny * (unit * 0.9));
          ctx.lineTo(edgeX1 + nx * (unit * 0.9), edgeY1 + ny * (unit * 0.9));
          ctx.closePath();
          ctx.fill();

          // 3. Fanning volumetric golden sunbeam shafts
          for (let i = 0; i < 6; i++) {
            const frac = -0.82 + (i / 5) * 1.64;
            const sway = Math.sin(ts * 0.0022 + i * 1.15) * 0.08;
            const bOffset = (frac * 0.65) * halfSpan;
            const tipOffset = (frac * 1.32 + sway) * halfSpan;
            const beamLen = unit * (2.55 + (i % 2) * 0.55 + Math.sin(ts * 0.0026 + i) * 0.16);
            const sHalf = unit * 0.16;
            const eHalf = unit * 0.44;
            const bx = ox + txV * bOffset;
            const by = oy + tyV * bOffset;
            const txP = ox + nx * beamLen + txV * tipOffset;
            const tyP = oy + ny * beamLen + tyV * tipOffset;

            const rayGrad = ctx.createLinearGradient(bx, by, txP, tyP);
            rayGrad.addColorStop(0, `rgba(255, 246, 204, ${(0.44 * a).toFixed(3)})`);
            rayGrad.addColorStop(0.55, `rgba(253, 211, 102, ${(0.18 * a).toFixed(3)})`);
            rayGrad.addColorStop(1, "rgba(253, 211, 102, 0)");
            ctx.fillStyle = rayGrad;
            ctx.beginPath();
            ctx.moveTo(bx - txV * sHalf, by - tyV * sHalf);
            ctx.lineTo(bx + txV * sHalf, by + tyV * sHalf);
            ctx.lineTo(txP + txV * eHalf, tyP + tyV * eHalf);
            ctx.lineTo(txP - txV * eHalf, tyP - tyV * eHalf);
            ctx.closePath();
            ctx.fill();
          }

          // 4. Drifting golden sun-motes along the incoming light
          for (let m = 0; m < 7; m++) {
            const prog = ((ts * 0.00028 + m * 0.143) % 1);
            const spread = (Math.sin(m * 2.3 + ts * 0.0014) * 0.85) * halfSpan;
            const mx = ox + nx * (unit * (0.28 + prog * 2.1)) + txV * spread;
            const my = oy + ny * (unit * (0.28 + prog * 2.1)) + tyV * spread;
            const mAlpha = a * Math.sin(prog * Math.PI) * 0.65;
            ctx.fillStyle = `rgba(255, 249, 218, ${mAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(mx, my, Math.max(1.2, unit * 0.045), 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        });
      }

      // 2c. Diegetic Environmental Breadcrumbs near Active Quest Exit (no arrows or text)
      if (this.def.isOutskirts && this.activeQuestHint?.dir) {
        const hintExit = (this.def.triggerZones || []).find(z => z.dir === this.activeQuestHint.dir && this.isTriggerZoneAccessible(z));
        if (hintExit) {
          const unit = Math.min(cw, ch);
          const spotCx = ((hintExit.x1 + hintExit.x2 + 1) * 0.5) * cw;
          const spotCy = ((hintExit.y1 + hintExit.y2 + 1) * 0.5) * ch;
          let ox = spotCx, oy = ch * 0.12, nx = 0, ny = 1, txV = 1, tyV = 0;
          if (hintExit.dir === "south") { ox = spotCx; oy = h - ch * 0.12; nx = 0; ny = -1; txV = 1; tyV = 0; }
          else if (hintExit.dir === "west") { ox = cw * 0.12; oy = spotCy; nx = 1; ny = 0; txV = 0; tyV = 1; }
          else if (hintExit.dir === "east") { ox = w - cw * 0.12; oy = spotCy; nx = -1; ny = 0; txV = 0; tyV = 1; }

          const themeStr = String(this.activeQuestHint.fxTheme || "forest").toLowerCase();
          const isFire = /fire|lava|ash|volcan|ember/.test(themeStr);
          const isArcane = /arcane|crystal|void|mystic|ley|star/.test(themeStr);
          const isSwamp = /swamp|poison|bog|mire|marsh|shadowfen/.test(themeStr);
          const isFrost = /snow|ice|frost|glacier|blizzard/.test(themeStr);
          const isCrypt = /cave|crypt|undead|ruin|tomb|barrow/.test(themeStr);

          ctx.save();
          if (isFire) {
            for (let i = 0; i < 8; i++) {
              const p = ((ts * 0.00024 + i * 0.125) % 1);
              const drift = Math.sin(ts * 0.0018 + i * 1.9) * unit * 0.72;
              const px = ox + nx * unit * (0.2 + p * 2.35) + txV * drift;
              const py = oy + ny * unit * (0.2 + p * 2.35) + tyV * drift - Math.sin(p * Math.PI) * unit * 0.18;
              const al = Math.sin(p * Math.PI) * 0.56;
              ctx.fillStyle = i % 2 === 0 ? `rgba(251, 146, 60, ${al.toFixed(3)})` : `rgba(253, 224, 71, ${(al * 0.85).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, Math.max(1.5, unit * (0.045 + (i % 3) * 0.015)), 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (isArcane) {
            for (let i = 0; i < 7; i++) {
              const p = ((ts * 0.00019 + i * 0.143) % 1);
              const wave = Math.sin(ts * 0.0015 + i * 2.1) * unit * 0.65;
              const px = ox + nx * unit * (0.25 + p * 2.2) + txV * wave;
              const py = oy + ny * unit * (0.25 + p * 2.2) + tyV * wave;
              const al = Math.sin(p * Math.PI) * 0.52;
              ctx.fillStyle = i % 2 === 0 ? `rgba(192, 132, 252, ${al.toFixed(3)})` : `rgba(103, 232, 249, ${(al * 0.88).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, Math.max(1.4, unit * 0.05), 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (isSwamp) {
            for (let i = 0; i < 6; i++) {
              const p = ((ts * 0.00015 + i * 0.166) % 1);
              const bob = Math.sin(ts * 0.0016 + i * 2.4) * unit * 0.78;
              const px = ox + nx * unit * (0.3 + p * 2.1) + txV * bob;
              const py = oy + ny * unit * (0.3 + p * 2.1) + tyV * bob;
              const al = Math.sin(p * Math.PI) * 0.48;
              const wg = ctx.createRadialGradient(px, py, 0, px, py, unit * 0.19);
              wg.addColorStop(0, `rgba(190, 242, 100, ${al.toFixed(3)})`);
              wg.addColorStop(1, "rgba(134, 239, 172, 0)");
              ctx.fillStyle = wg;
              ctx.beginPath();
              ctx.arc(px, py, unit * 0.19, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (isFrost) {
            for (let i = 0; i < 9; i++) {
              const p = ((ts * 0.00028 + i * 0.111) % 1);
              const drift = Math.sin(ts * 0.0013 + i * 1.7) * unit * 0.9;
              const px = ox + nx * unit * (0.15 + p * 2.45) + txV * drift;
              const py = oy + ny * unit * (0.15 + p * 2.45) + tyV * drift;
              const al = Math.sin(p * Math.PI) * 0.52;
              ctx.fillStyle = `rgba(224, 242, 254, ${al.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, Math.max(1.3, unit * (0.038 + (i % 2) * 0.018)), 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (isCrypt) {
            // Subtle chill mist drifting out + 3 tiny stacked pebble-cairn dots along the trail edge
            for (let i = 0; i < 5; i++) {
              const p = ((ts * 0.00014 + i * 0.2) % 1);
              const drift = Math.sin(ts * 0.0011 + i * 2.2) * unit * 0.65;
              const px = ox + nx * unit * (0.25 + p * 2.0) + txV * drift;
              const py = oy + ny * unit * (0.25 + p * 2.0) + tyV * drift;
              const al = Math.sin(p * Math.PI) * 0.30;
              ctx.fillStyle = `rgba(203, 213, 225, ${al.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, unit * 0.24, 0, Math.PI * 2);
              ctx.fill();
            }
            const cxBase = ox + nx * unit * 0.72 + txV * unit * 0.62;
            const cyBase = oy + ny * unit * 0.72 + tyV * unit * 0.62;
            ctx.fillStyle = "rgba(226, 232, 240, 0.54)";
            [[0, 0, 0.085], [0, -0.09, 0.065], [0, -0.165, 0.045]].forEach(([dx, dy, r]) => {
              ctx.beginPath();
              ctx.arc(cxBase + dx * unit, cyBase + dy * unit, Math.max(1.5, unit * r), 0, Math.PI * 2);
              ctx.fill();
            });
          } else {
            // Forest / Sylvan / Default: gentle firefly/pollen motes + faint pale boot-track dots
            for (let i = 0; i < 6; i++) {
              const p = ((ts * 0.00017 + i * 0.166) % 1);
              const drift = Math.sin(ts * 0.0016 + i * 2.0) * unit * 0.7;
              const px = ox + nx * unit * (0.25 + p * 2.1) + txV * drift;
              const py = oy + ny * unit * (0.25 + p * 2.1) + tyV * drift;
              const al = Math.sin(p * Math.PI) * 0.50;
              ctx.fillStyle = `rgba(254, 240, 138, ${al.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, Math.max(1.3, unit * 0.046), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = "rgba(245, 230, 196, 0.34)";
            for (let step = 0; step < 3; step++) {
              const dist = unit * (0.45 + step * 0.42);
              const side = (step % 2 === 0 ? -1 : 1) * unit * 0.14;
              ctx.beginPath();
              ctx.arc(ox + nx * dist + txV * side, oy + ny * dist + tyV * side, Math.max(1.6, unit * 0.052), 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        }
      }

      // 5. Interactive NPC Tokens (painted circular hero tokens!)
      for (const npc of this.npcs) {
        if (npc.lot) continue;
        const isHover = this.hoverNpcId === npc.id || this.targetNpcId === npc.id;
        const sc = isHover ? 0.52 : 0.46;
        const sp = ts < npc.speechUntil && !(ts<npc.replyAt) ? npc.speech : "";
        this.drawToken(ctx, npc.x, npc.y, cw, ch, {
          icon: npc.icon,
          tokenImg: npc.tokenImg,
          fallbackImg: npc.fallbackImg,
          color: npc.color,
          accent: npc.accent,
          scale: sc,
          label: this.def.marketLocation && !isHover ? npc.role : npc.name,
          sublabel: npc.role,
          highlight: isHover,
          hasLead: npc.hasLead,
          isMoving: !!npc.isMoving,
          ts
        });
        if (sp) speechQueue.push({ gx: npc.x, gy: npc.y, scale: sc, text: sp, variant: "npc" });
      }

      // 5b. Uncompleted One-Time World-Graph Scene Props (bespoke on-map visuals, zero generic sparkles!)
      if (Array.isArray(this.def.sceneZones) && this.def.sceneZones.length) {
        const le = global.OAKHAVEN?.LivingEncounters;
        for (const sz of this.def.sceneZones) {
          if (this.hooks?.isSceneCompleted && this.hooks.isSceneCompleted(sz.sceneId)) continue;
          const sx = ((sz.x1 + sz.x2 + 1) * 0.5) * cw;
          const sy = ((sz.y1 + sz.y2 + 1) * 0.5) * ch;
          const hovered = this.hoverTriggerLabel === `${sz.icon || "🧭"} ${sz.label || "Landmark"}`;
          if (le?.drawSceneZoneProp) {
            le.drawSceneZoneProp(ctx, sz, sx, sy, Math.min(cw, ch), ts, pulse, hovered, w);
          } else {
            this.drawHiddenSparkle(ctx, sx, sy, Math.min(cw, ch), ts, pulse);
          }
        }
      }

      // 5b2. Massive Wilderness POIs (bespoke scenes!) + Quest Entrance & City Quest-Start Beacons
      const qSpots = this.getActiveQuestSpots();
      if (qSpots.length) {
        const le = global.OAKHAVEN?.LivingEncounters;
        qSpots.forEach((sp, sIdx) => {
          const sx = (sp.x + 0.5) * cw;
          const sy = (sp.y + 0.5) * ch;
          const u = Math.min(cw, ch);
          const lit = this.hoverTriggerLabel === sp.label;
          if (sp.kind === "massive_poi" && le?.drawMassivePoiScene) {
            le.drawMassivePoiScene(ctx, sp, sx, sy, u, ts, pulse, lit, w, speechQueue);
            return;
          }
          ctx.save();
          if (sp.ready) {
            const radP = u * (0.62 + 0.14 * pulse);
            const gGrad = ctx.createRadialGradient(sx, sy, u * 0.08, sx, sy, radP);
            gGrad.addColorStop(0, `rgba(253, 224, 71, ${(lit ? 0.62 : 0.45) + 0.2 * pulse})`);
            gGrad.addColorStop(1, "rgba(251, 191, 36, 0)");
            ctx.fillStyle = gGrad;
            ctx.beginPath();
            ctx.arc(sx, sy, radP, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = `rgba(253, 224, 71, ${(0.7 + 0.3 * pulse).toFixed(2)})`;
            ctx.lineWidth = lit ? 2.6 : 1.8;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.arc(sx, sy, u * (0.44 + 0.06 * pulse), 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
            this.drawHiddenSparkle(ctx, sx, sy, u * 0.9, ts + sIdx * 240, pulse);

            ctx.font = `700 ${Math.max(10, Math.round(ch * 0.20))}px Inter, sans-serif`;
            const pillTxt = sp.label.length > 34 ? `${sp.label.slice(0, 32)}…` : sp.label;
            const pw = ctx.measureText(pillTxt).width + 16;
            const ph = 20;
            const pbx = Math.max(pw * 0.5 + 6, Math.min(w - pw * 0.5 - 6, sx));
            const pby = Math.max(16, sy - u * 0.68);
            ctx.fillStyle = lit ? "rgba(120, 53, 15, 0.95)" : "rgba(28, 25, 23, 0.88)";
            ctx.strokeStyle = "rgba(251, 191, 36, 0.88)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(pbx - pw * 0.5, pby - ph * 0.5, pw, ph, 7);
            else ctx.rect(pbx - pw * 0.5, pby - ph * 0.5, pw, ph);
            ctx.fill();
            ctx.stroke();
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#fef08a";
            ctx.fillText(pillTxt, pbx, pby + 0.5);
          } else {
            ctx.strokeStyle = `rgba(168, 162, 158, ${(0.35 + 0.15 * pulse).toFixed(2)})`;
            ctx.lineWidth = 1.4;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(sx, sy, u * 0.36, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        });
      }

      // 5c. Animated Outskirts Random Encounter Prop / Ambush Tell / Surrounding Enemies
      if (this.activeRandomEncounter && this.activeRandomEncounter.phase !== "done") {
        this.drawRandomEncounterLayer(ctx, w, h, cw, ch, ts, pulse, speechQueue);
      }

      // 5.85 On-Battlemap Campfire & Torches (drawn beneath party tokens)
      global.OAKHAVEN?.CampRest?.drawUnderTokens?.(ctx, w, h, cw, ch, ts, pulse);

      // 5.9 Party Companions (Autonomous inside Town buildings, Smooth flanking/exploration in Outskirts!)
      for (const f of (this.partyFollowers || [])) {
        const campOv = global.OAKHAVEN?.CampRest?.getActorOverride?.(f.id);
        if (campOv && (campOv.alpha ?? 1) <= 0.02) continue;
        if (!campOv && f.mode === "move_hold" && f.path && f.path.length && typeof f.destX === "number") {
          const wx = (f.destX + 0.5) * cw;
          const wy = (f.destY + 0.5) * ch;
          ctx.save();
          ctx.strokeStyle = `rgba(251, 191, 36, ${0.45 + 0.35 * pulse})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(wx, wy, Math.min(cw, ch) * (0.28 + 0.08 * pulse), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        const fx = ((campOv ? campOv.rx : (f.rx + (f.curOffX || 0))) + 0.5) * cw;
        const fy = ((campOv ? campOv.ry : (f.ry + (f.curOffY || 0))) + 0.5) * ch;
        const frad = Math.min(cw, ch) * 0.42;
        const fMoving = campOv ? !!campOv.isMoving : !!f.isMoving;
        const fCycle = campOv ? (campOv.walkCycle || 0) : (f.walkCycle || 0);
        const fbob = fMoving ? -Math.abs(Math.sin(fCycle)) * 2.2 : 0;
        ctx.save();
        ctx.globalAlpha = (f.downed ? 0.55 : 1) * (campOv ? (campOv.alpha ?? 1) : 1);
        ctx.fillStyle = "rgba(0,0,0,0.42)";
        ctx.beginPath();
        ctx.ellipse(fx, fy + frad * 0.65, frad * 0.82, frad * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        const fIm = f.portraitSrc ? getImg(f.portraitSrc, f.fallbackSrc) : null;
        if (fIm && fIm._ready) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(fx, fy + fbob, frad, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(fIm, fx - frad, fy + fbob - frad, frad * 2, frad * 2);
          ctx.restore();
        } else {
          ctx.fillStyle = "#065f46";
          ctx.beginPath();
          ctx.arc(fx, fy + fbob, frad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = f.isSummon?"#c4a5fa":f.downed ? "#ef4444" : (f.mode === "move_hold" ? "#f59e0b" : (f.mode === "errand_walk" || f.mode === "errand_act" ? "#fbbf24" : (f.mode === "explore" ? "#38bdf8" : "#34d399")));
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(fx, fy + fbob, frad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = `700 ${Math.max(9, Math.round(ch * 0.16))}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(0,0,0,0.75)";
        ctx.fillText(f.name, fx + 1, fy + frad + 10);
        ctx.fillStyle = f.mode === "move_hold" ? "#fde68a" : (f.mode === "explore" ? "#bae6fd" : "#a7f3d0");
        ctx.fillText(f.name, fx, fy + frad + 9);
        ctx.restore();
        if (!campOv && f.speech && ts < (f.speechUntil || 0)) {
          speechQueue.push({ gx: f.rx + (f.curOffX || 0), gy: f.ry + (f.curOffY || 0), scale: 0.42, text: f.speech, variant: "party" });
        }
      }

      // 6. Hero Token
      const heroCampOv = global.OAKHAVEN?.CampRest?.getActorOverride?.("hero");
      const hx = ((heroCampOv ? heroCampOv.rx : this.hero.rx) + 0.5) * cw;
      const hy = ((heroCampOv ? heroCampOv.ry : this.hero.ry) + 0.5) * ch;
      const rad = Math.min(cw, ch) * 0.48;
      const hMoving = heroCampOv ? !!heroCampOv.isMoving : !!this.hero.isMoving;
      const hCycle = heroCampOv ? (heroCampOv.walkCycle || 0) : (this.hero.walkCycle || 0);
      const bob = hMoving ? -Math.abs(Math.sin(hCycle)) * 2.2 : 0;
      const heroAlpha = heroCampOv ? (heroCampOv.alpha ?? 1) : 1;

      if (heroAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = heroAlpha;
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
        ctx.restore();
      }
      if (!heroCampOv && this.hero.speech && ts < (this.hero.speechUntil || 0)) {
        speechQueue.push({ gx: this.hero.rx, gy: this.hero.ry, scale: 0.48, text: this.hero.speech, variant: this.hero.speechVariant || "hero" });
      }

      // 6.3 Active Quest Perception & Wisdom Clue Bubble Timer (every 100-200s when Perception is present)
      if (this.def?.isOutskirts && !this.dialogueQueue && !global.OAKHAVEN?.CampRest?.isActive?.() && !(this.hooks?.isBlocked?.())) {
        if (this.nextPerceptionClueTs <= 0) {
          this.resetPerceptionClueTimer(ts);
        } else if (ts >= this.nextPerceptionClueTs) {
          this.resetPerceptionClueTimer(ts);
          const clue = this.hooks?.getActiveQuestPerceptionClue?.(this.locationId);
          if (clue && clue.text) {
            if (clue.actorId === "hero") {
              this.hero.speech = clue.text;
              this.hero.speechUntil = ts + 7200;
              speechQueue.push({ gx: this.hero.rx, gy: this.hero.ry, scale: 0.48, text: clue.text, variant: "party" });
            } else {
              const targetF = (this.partyFollowers || []).find(p => p && !p.downed && p.id === clue.actorId);
              if (targetF) {
                targetF.speech = clue.text;
                targetF.speechUntil = ts + 7200;
                speechQueue.push({ gx: targetF.rx + (targetF.curOffX || 0), gy: targetF.ry + (targetF.curOffY || 0), scale: 0.42, text: clue.text, variant: "party" });
              }
            }
          }
        }
      }

      // 6.4 Live Map Environmental Animation Over-Layer (Leaves, Fireflies, Spores, Birds, Mist, Embers)
      const isTownMap = !!(this.def.isSettlement || this.def.district || this.def.illustrated);
      if (this.def.isOutskirts && (this.def.isQuestEntrance || !this.def.isSettlement) && global.OAKHAVEN?.VttMapFX?.drawOverTokens) {
        const fxBiome = this.def.fxTheme || (this.def.zoneId === "thornwood" ? "forest" : this.def.zoneId) || "forest";
        global.OAKHAVEN.VttMapFX.drawOverTokens(ctx, w, h, this.def.customBgImg || this.def.bgImg, fxBiome, ts);
      } else if (isTownMap && global.OAKHAVEN?.VttMapFX?.drawSettlementAtmosphere) {
        global.OAKHAVEN.VttMapFX.drawSettlementAtmosphere(ctx, w, h, this.def, ts, { phase: "underNight" });
      }

      // 6.5 Day/Night Outdoor Atmosphere & Warm Lantern Pool at Night
      if (!global.OAKHAVEN?.CampRest?.isActive?.() && this.def?.isOutskirts && this.def?.weather !== false) {
        const wt = global.OAKHAVEN?.getWorldTime?.();
        if (wt && wt.phase && wt.phase !== "Day") {
          ctx.save();
          if (wt.phase === "Dawn") {
            ctx.fillStyle = "rgba(251, 146, 60, 0.10)";
            ctx.fillRect(0, 0, w, h);
          } else if (wt.phase === "Dusk") {
            ctx.fillStyle = "rgba(194, 65, 12, 0.16)";
            ctx.fillRect(0, 0, w, h);
          } else if (wt.isNight) {
            ctx.fillStyle = "rgba(7, 13, 36, 0.44)";
            ctx.fillRect(0, 0, w, h);
            const lr = Math.min(cw, ch) * 3.1;
            const lg = ctx.createRadialGradient(hx, hy, lr * 0.08, hx, hy, lr);
            lg.addColorStop(0, "rgba(253, 186, 116, 0.22)");
            lg.addColorStop(0.55, "rgba(251, 146, 60, 0.08)");
            lg.addColorStop(1, "rgba(251, 146, 60, 0)");
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(hx, hy, lr, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // 6.6 Glowing fires, forge embers, warm dusk/night lanterns, fireflies & soaring birds above the night tint
      if (isTownMap && global.OAKHAVEN?.VttMapFX?.drawSettlementAtmosphere) {
        global.OAKHAVEN.VttMapFX.drawSettlementAtmosphere(ctx, w, h, this.def, ts, { phase: "overNight" });
      }

      // 7. Overhead Chat Bubbles (drawn above ALL tokens & clamped cleanly to canvas!)
      for (const b of speechQueue) {
        this.drawSpeechBubble(ctx, b.gx, b.gy, cw, ch, b.scale, b.text, b.variant);
      }

      global.OAKHAVEN?.FellowshipScenes?.drawBanter?.(ctx, this.partyFollowers, cw, ch, ts, COLS);

      // 8. On-Battlemap Tent Canopies, Ash Smoke, Night Ambush Monsters, & Fade-to-Black
      global.OAKHAVEN?.CampRest?.drawOverTokens?.(ctx, w, h, cw, ch, ts, pulse);
    },

    drawHiddenSparkle(ctx, px, py, u, ts, pulse) {
      ctx.save();
      const glint = 0.45 + 0.55 * Math.abs(Math.sin(ts / 280));
      const grad = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * 0.58);
      grad.addColorStop(0, `rgba(254, 240, 138, ${0.42 * glint})`);
      grad.addColorStop(0.6, `rgba(250, 204, 21, ${0.16 * pulse})`);
      grad.addColorStop(1, "rgba(250, 204, 21, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.58, 0, Math.PI * 2);
      ctx.fill();

      // 4-point twinkling star sparkle (zero emoji, subtle terrain glint)
      const r = u * (0.19 + 0.08 * glint);
      ctx.fillStyle = `rgba(254, 249, 195, ${0.7 + 0.3 * glint})`;
      ctx.beginPath();
      ctx.moveTo(px, py - r);
      ctx.quadraticCurveTo(px, py, px + r, py);
      ctx.quadraticCurveTo(px, py, px, py + r);
      ctx.quadraticCurveTo(px, py, px - r, py);
      ctx.quadraticCurveTo(px, py, px, py - r);
      ctx.fill();

      // Two smaller orbiting dust glints
      const m1 = 0.5 + 0.5 * Math.sin(ts / 340 + 1.2);
      ctx.fillStyle = `rgba(253, 224, 71, ${0.75 * m1})`;
      ctx.beginPath();
      ctx.arc(px + u * 0.19, py - u * 0.16, u * 0.036 * (0.6 + 0.4 * m1), 0, Math.PI * 2);
      ctx.arc(px - u * 0.17, py + u * 0.15, u * 0.03 * (0.6 + 0.4 * (1 - m1)), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    drawRandomEncounterLayer(ctx, w, h, cw, ch, ts, pulse, speechQueue) {
      const enc = this.activeRandomEncounter;
      if (!enc || enc.scenePending) return;

      const le = global.OAKHAVEN?.LivingEncounters;
      if (le?.render && enc.liveReady) {
        le.render(ctx, enc, w, h, cw, ch, ts, pulse, speechQueue, this);
        return;
      }

      // Fallback while LivingEncounters is unavailable
      if (enc.phase === "armed") {
        if (!this.isRandomEncounterSpotted(enc)) return;
        this.drawHiddenSparkle(ctx, (enc.x + 0.5) * cw, (enc.y + 0.5) * ch, Math.min(cw, ch), ts, pulse);
        return;
      }

      if (enc.kind === "discovery" && enc.phase === "animating") {
        const px = (enc.x + 0.5) * cw;
        const py = (enc.y + 0.5) * ch;
        const u = Math.min(cw, ch);
        const propType = enc.entry?.propType || "chest";
        ctx.save();

        // Warm golden or turquoise discovery aura pulse
        const haloR = u * (0.72 + 0.14 * pulse);
        const isFey = propType === "mushrooms" || propType === "monolith" || propType === "well";
        const glowRgba = isFey ? "56, 189, 248" : "251, 191, 36";
        const grad = ctx.createRadialGradient(px, py, haloR * 0.1, px, py, haloR);
        grad.addColorStop(0, `rgba(${glowRgba}, ${0.32 + 0.2 * pulse})`);
        grad.addColorStop(1, `rgba(${glowRgba}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, haloR, 0, Math.PI * 2);
        ctx.fill();

        const el = Math.min(1, (ts - (enc.animStartTs || ts)) / 850);
        ctx.strokeStyle = `rgba(253, 224, 71, ${(1 - el) * 0.9})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py, u * (0.45 + el * 1.15), 0, Math.PI * 2);
        ctx.stroke();

        // Custom miniature Canvas 2D prop per type
        if (propType === "buried_box") {
          ctx.fillStyle = "#5c4033";
          ctx.beginPath();
          ctx.ellipse(px, py + u * 0.2, u * 0.42, u * 0.19, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.save();
          ctx.translate(px, py - u * 0.04);
          ctx.rotate(-0.42);
          ctx.fillStyle = "#7c4a21";
          ctx.strokeStyle = "#29180a";
          ctx.lineWidth = 1.8;
          ctx.fillRect(-u * 0.26, -u * 0.16, u * 0.52, u * 0.32);
          ctx.strokeRect(-u * 0.26, -u * 0.16, u * 0.52, u * 0.32);
          ctx.fillStyle = "#4b5563";
          ctx.fillRect(-u * 0.18, -u * 0.16, u * 0.06, u * 0.32);
          ctx.fillRect(u * 0.12, -u * 0.16, u * 0.06, u * 0.32);
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(-u * 0.04, -u * 0.02, u * 0.08, u * 0.08);
          ctx.restore();
          ctx.fillStyle = "#3f2a1d";
          ctx.beginPath();
          ctx.ellipse(px + u * 0.06, py + u * 0.19, u * 0.36, u * 0.12, 0.12, 0, Math.PI * 2);
          ctx.fill();
        } else if (propType === "campfire" || propType === "npc_campfire") {
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.fillStyle = "#78716c";
            ctx.beginPath();
            ctx.arc(px + Math.cos(a) * u * 0.24, py + Math.sin(a) * u * 0.18, u * 0.07, 0, Math.PI * 2);
            ctx.fill();
          }
          const flicker = Math.sin(ts / 95) * 0.06;
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.moveTo(px - u * 0.14, py + u * 0.08);
          ctx.quadraticCurveTo(px, py - u * (0.34 + flicker), px + u * 0.14, py + u * 0.08);
          ctx.fill();
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(px, py, u * (0.09 + flicker * 0.3), 0, Math.PI * 2);
          ctx.fill();
        } else if (propType === "mushrooms") {
          for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5 + 0.3;
            const mx = px + Math.cos(a) * u * 0.26;
            const my = py + Math.sin(a) * u * 0.2;
            ctx.fillStyle = "#e0f2fe";
            ctx.fillRect(mx - u * 0.02, my, u * 0.04, u * 0.08);
            ctx.fillStyle = i % 2 === 0 ? "#2dd4bf" : "#38bdf8";
            ctx.beginPath();
            ctx.arc(mx, my, u * 0.085, Math.PI, 0);
            ctx.fill();
          }
        } else if (propType === "shrine" || propType === "monolith") {
          ctx.fillStyle = propType === "shrine" ? "#78716c" : "#334155";
          ctx.strokeStyle = propType === "shrine" ? "#fde047" : "#38bdf8";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(px - u * 0.16, py + u * 0.25);
          ctx.lineTo(px - u * 0.11, py - u * 0.26);
          ctx.lineTo(px, py - u * 0.34);
          ctx.lineTo(px + u * 0.11, py - u * 0.26);
          ctx.lineTo(px + u * 0.16, py + u * 0.25);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (propType === "chest") {
          ctx.fillStyle = "#92400e";
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 2;
          ctx.fillRect(px - u * 0.25, py - u * 0.14, u * 0.5, u * 0.3);
          ctx.strokeRect(px - u * 0.25, py - u * 0.14, u * 0.5, u * 0.3);
          ctx.fillStyle = "#fde047";
          ctx.fillRect(px - u * 0.05, py - u * 0.02, u * 0.1, u * 0.1);
        } else if (propType === "cart" || propType === "lantern_cart") {
          ctx.strokeStyle = "#92400e";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(px - u * 0.12, py + u * 0.08, u * 0.18, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#78350f";
          ctx.fillRect(px - u * 0.26, py - u * 0.16, u * 0.44, u * 0.2);
          ctx.fillStyle = propType === "lantern_cart" ? "#fde047" : "#34d399";
          ctx.beginPath();
          ctx.arc(px + u * 0.22, py - u * 0.1, u * (0.07 + 0.02 * pulse), 0, Math.PI * 2);
          ctx.fill();
        } else if (propType === "well") {
          ctx.fillStyle = "#57534e";
          ctx.beginPath();
          ctx.arc(px, py, u * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#0ea5e9";
          ctx.beginPath();
          ctx.arc(px, py, u * 0.17, 0, Math.PI * 2);
          ctx.fill();
        } else if (propType === "cage") {
          ctx.fillStyle = "rgba(28, 25, 23, 0.85)";
          ctx.strokeStyle = "#78716c";
          ctx.lineWidth = 2;
          ctx.fillRect(px - u * 0.24, py - u * 0.2, u * 0.48, u * 0.38);
          ctx.strokeRect(px - u * 0.24, py - u * 0.2, u * 0.48, u * 0.38);
          for (const bx of [-0.12, 0, 0.12]) {
            ctx.beginPath();
            ctx.moveTo(px + u * bx, py - u * 0.2);
            ctx.lineTo(px + u * bx, py + u * 0.18);
            ctx.stroke();
          }
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(px - u * 0.07, py - u * 0.03, u * 0.04, u * 0.04);
          ctx.fillRect(px + u * 0.03, py - u * 0.03, u * 0.04, u * 0.04);
        } else {
          ctx.fillStyle = "rgba(28, 25, 23, 0.86)";
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, u * 0.26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.font = `${Math.max(12, Math.round(u * 0.44))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(enc.entry?.icon || "✨", px, py + 1);
        }

        const glint = Math.max(0, Math.sin(ts / 380));
        if (glint > 0.3) {
          ctx.fillStyle = `rgba(254, 240, 138, ${glint})`;
          ctx.beginPath();
          ctx.arc(px + u * 0.2, py - u * 0.2, u * 0.055 * glint, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        return;
      }

      // Ambush Animating: crimson danger vignette + rushing surrounding enemy tokens!
      if (enc.phase === "animating" && enc.kind === "ambush") {
        ctx.save();
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.42 + 0.28 * pulse})`;
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.restore();

        for (const a of (enc.actors || [])) {
          const ax = (a.rx + 0.5) * cw;
          const ay = (a.ry + 0.5) * ch;
          const arad = Math.min(cw, ch) * (a.isLeader ? 0.48 : 0.39);
          const abob = a.isMoving ? -Math.abs(Math.sin(a.walkCycle || 0)) * 2.5 : 0;
          ctx.save();
          ctx.fillStyle = "rgba(0,0,0,0.52)";
          ctx.beginPath();
          ctx.ellipse(ax, ay + arad * 0.68, arad * 0.85, arad * 0.36, 0, 0, Math.PI * 2);
          ctx.fill();

          const aIm = a.img ? getImg(a.img) : null;
          if (aIm && aIm._ready) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(ax, ay + abob, arad, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(aIm, ax - arad, ay + abob - arad, arad * 2, arad * 2);
            ctx.restore();
          } else {
            ctx.fillStyle = a.isLeader ? "#991b1b" : "#7f1d1d";
            ctx.beginPath();
            ctx.arc(ax, ay + abob, arad, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = `${Math.round(arad * 1.1)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(a.icon || "👺", ax, ay + abob + 1);
          }

          ctx.strokeStyle = a.isLeader ? "#fbbf24" : "#ef4444";
          ctx.lineWidth = a.isLeader ? 3 : 2.2;
          ctx.beginPath();
          ctx.arc(ax, ay + abob, arad, 0, Math.PI * 2);
          ctx.stroke();

          if (a.isLeader) {
            ctx.font = `${Math.max(10, Math.round(arad * 0.72))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
            ctx.textAlign = "center";
            ctx.fillText("👑", ax, ay + abob - arad - 4);
          }
          ctx.restore();

          if (a.speech) {
            speechQueue.push({ gx: a.rx, gy: a.ry, scale: a.isLeader ? 0.48 : 0.4, text: a.speech, variant: "enemy" });
          }
        }
      }
    },

    drawSpeechBubble(ctx, gx, gy, cw, ch, scale, text, variant, cols = COLS) {
      if (!text) return;
      ctx.save();
      const px = (gx + 0.5) * cw;
      const py = (gy + 0.5) * ch;
      const r = Math.min(cw, ch) * (scale || 0.44);
      const isParty = variant === "party";
      const isHero = variant === "hero";
      const isEnemy = variant === "enemy";
      ctx.font = `${isEnemy ? "800" : "600"} ${Math.max(9, Math.round(ch * (isEnemy ? 0.21 : 0.18)))}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const measure = (s) => (ctx.measureText ? ctx.measureText(s).width : String(s || "").length * 6.2);
      const maxBw = isEnemy ? cw * 8.2 : cw * 7.8;
      const maxTextW = Math.max(90, maxBw - 20);
      const words = String(text).split(/\s+/).filter(Boolean);
      const wrapped = [];
      let cur = "";
      for (const w of words) {
        const cand = cur ? `${cur} ${w}` : w;
        if (measure(cand) <= maxTextW || !cur) {
          cur = cand;
        } else {
          wrapped.push(cur);
          cur = w;
        }
      }
      if (cur) wrapped.push(cur);
      const lines = wrapped.slice(0, 3);
      if (wrapped.length > 3 && lines[2]) {
        lines[2] = lines[2].replace(/[.,;:\s]+$/, "") + "…";
      }

      const maxLineW = lines.reduce((m, l) => Math.max(m, measure(l)), 0);
      const bw = Math.min(maxBw, Math.max(38, maxLineW + 18));
      const lineH = isEnemy ? 15 : 13.5;
      const bh = lines.length === 1 ? (isEnemy ? 23 : 20) : Math.round(lines.length * lineH + 9);
      const bx = Math.max(bw * 0.5 + 6, Math.min(cw * cols - bw * 0.5 - 6, px));
      const by = Math.max(bh * 0.5 + 8, py - r - bh * 0.5 - 10);

      ctx.fillStyle = isEnemy
        ? "rgba(127, 29, 29, 0.96)"
        : isHero
          ? "rgba(255, 251, 235, 0.97)"
          : isParty
            ? "rgba(236, 253, 245, 0.96)"
            : "rgba(254, 252, 232, 0.96)";
      ctx.strokeStyle = isEnemy
        ? "#fbbf24"
        : isHero
          ? "#d97706"
          : isParty
            ? "#059669"
            : "#78350f";
      ctx.lineWidth = isEnemy ? 2.2 : (isHero ? 1.8 : 1.6);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx - bw * 0.5, by - bh * 0.5, bw, bh, 6);
      else ctx.rect(bx - bw * 0.5, by - bh * 0.5, bw, bh);
      ctx.fill();
      ctx.stroke();

      // Little speech pointer triangle
      const tipX = Math.max(bx - bw * 0.35, Math.min(bx + bw * 0.35, px));
      ctx.beginPath();
      ctx.moveTo(tipX - 4, by + bh * 0.5);
      ctx.lineTo(tipX + 4, by + bh * 0.5);
      ctx.lineTo(tipX, by + bh * 0.5 + 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isEnemy
        ? "#fef08a"
        : isHero
          ? "#451a03"
          : isParty
            ? "#064e3b"
            : "#1c1917";
      const startY = by - ((lines.length - 1) * lineH) * 0.5 + 0.5;
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, bx, startY + idx * lineH, bw - 12);
      });
      ctx.restore();
    },

    drawProp(ctx, p, cw, ch) {
      const x = p.x * cw, y = p.y * ch;
      const pw = (p.w || 1) * cw, ph = (p.h || 1) * ch;
      ctx.save();
      if (p.type === "label_badge" || p.type === "stall") {
        // Minimal fantasy gilded wood sign plaque (never blocky, never hides map art!)
        const text = p.type === "stall" ? `${p.icon || ""} ${p.label}` : p.label;
        const cx = p.type === "stall" ? x + pw * 0.5 : x;
        const cy = p.type === "stall" ? y + ph * 0.5 : y + ch * 0.44;
        ctx.font = `700 ${Math.max(10, Math.round(ch * 0.22))}px Cinzel, serif`;
        const tw = ctx.measureText(text).width + 22;
        const th = Math.max(22, ch * 0.52);
        ctx.fillStyle = "rgba(22, 16, 11, 0.88)";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(cx - tw * 0.5, cy - th * 0.5, tw, th, 7);
        else ctx.rect(cx - tw * 0.5, cy - th * 0.5, tw, th);
        ctx.fill();
        ctx.strokeStyle = p.awning || "rgba(212, 166, 86, 0.78)";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#fef3c7";
        ctx.fillText(text, cx, cy + 0.5);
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
      const bob = opts.isMoving ? -Math.abs(Math.sin(opts.ts / 140 + gx + gy)) * 1.8 : 0;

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

      const tokIm = opts.tokenImg ? getImg(opts.tokenImg, opts.fallbackImg) : null;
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
        const limit=this.def.marketLocation && !opts.highlight ? cw*.96 : Infinity;
        const tw = Math.min(ctx.measureText(opts.label).width + 12,limit);
        ctx.fillStyle = "rgba(12, 10, 9, 0.88)";
        ctx.fillRect(px - tw * 0.5, py + r + 3, tw, 16);
        ctx.fillStyle = opts.highlight ? "#fde047" : "#fef3c7";
        if(Number.isFinite(limit))ctx.fillText(opts.label, px, py + r + 11,Math.max(1,limit-5));
        else ctx.fillText(opts.label, px, py + r + 11);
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
