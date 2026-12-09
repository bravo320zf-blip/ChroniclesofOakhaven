/* ============================================================
   CHRONICLES OF OAKHAVEN — CORE GAME ENGINE
   Reads all content dynamically from window.OAKHAVEN.
   ============================================================ */
(() => {
  "use strict";

	// Global Difficulty Tuning (Adjust these multipliers anytime!)
    const DIFFICULTY = {
      enemyHpMult: 1.50,      // +50% Enemy HP across all quests
      enemyAcBonus: 2,        // +2 Enemy AC base (+1 extra every 3 hero levels)
      enemyAtkBonus: 2,       // +2 Enemy Attack base (+1 extra every 2 hero levels)
      enemyDmgMult: 1.40,     // +40% Enemy Damage (+1 flat floor)
      skillDcBonus: 2,        // +2 DC on all Skill Checks (+1 every 3 hero levels)
      hazardDmgMult: 1.45,    // +45% Trap & Failed-Check damage
      bossEnrageThreshold: 0.5 // Bosses (base HP >= 28) enrage below 50% HP (+2 DMG, +1 ATK)
    };

    const DIFFICULTY_MODES = {
      adventurer: {
        id: "adventurer", label: "Adventurer", icon: "🛡️", short: "Story Pace",
        hpMult: 0.80, acMod: -1, atkMod: -1, dmgMult: 0.80, bossCd: 4, rewardMult: 0.85,
        desc: "Relaxed story pace. Foes have -20% HP/DMG and slower specials (85% XP & Gold)."
      },
      veteran: {
        id: "veteran", label: "Veteran", icon: "⚔️", short: "Standard",
        hpMult: 1.00, acMod: 0, atkMod: 0, dmgMult: 1.00, bossCd: 3, rewardMult: 1.00,
        desc: "Balanced tactical challenge. Standard enemy stats and Boss specials every 3 turns (100% XP & Gold)."
      },
      tactician: {
        id: "tactician", label: "Tactician", icon: "🔥", short: "Hard +30%",
        hpMult: 1.35, acMod: 1, atkMod: 2, dmgMult: 1.25, bossCd: 2, rewardMult: 1.30,
        desc: "Harder tactical combat! Foes gain +35% HP, +25% DMG, +2 ATK, +1 AC & faster Boss specials (+30% XP & Gold)."
      },
      nightmare: {
        id: "nightmare", label: "Nightmare", icon: "💀", short: "Brutal +65%",
        hpMult: 1.75, acMod: 2, atkMod: 3, dmgMult: 1.55, bossCd: 2, rewardMult: 1.65,
        desc: "Brutal gauntlet! Foes gain +75% HP, +55% DMG, +3 ATK, +2 AC & lethal Boss specials (+65% XP & Gold)."
      }
    };

    const CHALLENGE_MODIFIERS = [
      { id: "blood_moon", name: "Blood Moon", icon: "🩸", hpMult: 1.35, dmgMult: 1.20, rewardBonus: 0.35, desc: "+35% Enemy HP & +20% DMG → +35% XP & Gold" },
      { id: "armored_elites", name: "Armored Elites", icon: "🛡️", acMod: 2, atkMod: 1, rewardBonus: 0.25, desc: "+2 Enemy AC & +1 ATK → +25% XP & Gold" },
      { id: "iron_will", name: "Iron Will", icon: "🚫", noPotions: true, rewardBonus: 0.30, desc: "No Healing Potions in combat → +30% XP & Gold" },
      { id: "horde_ambush", name: "Horde Ambush", icon: "💀", extraMinions: 1, rewardBonus: 0.30, desc: "+1 Extra Minion per encounter → +30% XP & Gold" },
      { id: "relentless_foes", name: "Relentless Foes", icon: "⚡", bossCdMod: -1, atkMod: 1, rewardBonus: 0.25, desc: "Faster Boss Specials (-1t CD) & +1 ATK → +25% XP & Gold" },
      { id: "glass_cannon", name: "Glass Cannon", icon: "🔥", dmgMult: 1.35, heroDmgMult: 1.35, rewardBonus: 0.25, desc: "Hero & Foes both deal +35% DMG → +25% XP & Gold" },
      { id: "titan_ward", name: "Titan's Ward", icon: "🗿", hpMult: 1.50, acMod: 1, rewardBonus: 0.30, desc: "+50% Enemy HP & +1 AC → +30% XP & Gold" }
    ];

    function getDifficultyCfg(st = state) {
      const id = st?.difficulty || "veteran";
      return DIFFICULTY_MODES[id] || DIFFICULTY_MODES.veteran;
    }

    function getActiveChallengeMods(st = state) {
      const ids = Array.isArray(st?.activeModifiers) ? st.activeModifiers : [];
      return CHALLENGE_MODIFIERS.filter(m => ids.includes(m.id));
    }

    function getCombatScaling(st = state) {
      const mode = getDifficultyCfg(st);
      const mods = getActiveChallengeMods(st);
      let hpMult = mode.hpMult;
      let dmgMult = mode.dmgMult;
      let heroDmgMult = 1.0;
      let acMod = mode.acMod;
      let atkMod = mode.atkMod;
      let bossCd = mode.bossCd;
      let extraMinions = 0;
      let noPotions = false;
      let rewardMult = mode.rewardMult;
      for (const m of mods) {
        if (m.hpMult) hpMult *= m.hpMult;
        if (m.dmgMult) dmgMult *= m.dmgMult;
        if (m.heroDmgMult) heroDmgMult *= m.heroDmgMult;
        if (m.acMod) acMod += m.acMod;
        if (m.atkMod) atkMod += m.atkMod;
        if (m.bossCdMod) bossCd = Math.max(1, bossCd + m.bossCdMod);
        if (m.extraMinions) extraMinions += m.extraMinions;
        if (m.noPotions) noPotions = true;
        if (m.rewardBonus) rewardMult += m.rewardBonus;
      }
      // Dynamic Party Difficulty Scaling (solo stays balanced; multi-hero parties spawn tougher fights & extra monsters)
      const livingParty = Array.isArray(st?.party) ? st.party.filter(c => c && !c.downed && (c.hp || 0) > 0).length : 0;
      if (livingParty > 0) {
        hpMult *= (1 + livingParty * 0.42);
        dmgMult *= (1 + livingParty * 0.12);
        extraMinions += Math.min(4, Math.ceil(livingParty * 0.8));
        if (livingParty >= 3) acMod += 1;
        rewardMult += livingParty * 0.15;
      }
      return { mode, mods, hpMult, dmgMult, heroDmgMult, acMod, atkMod, bossCd, extraMinions, noPotions, rewardMult, partyCount: livingParty };
    }

    function normalizeElemType(raw) {
      if (!raw) return "";
      const t = String(raw).toLowerCase().trim();
      if (t === "frost" || t === "ice") return "cold";
      if (t === "flame" || t === "burning") return "fire";
      if (t === "shock" || t === "thunder") return "lightning";
      if (t === "holy" || t === "light") return "radiant";
      if (t === "shadow" || t === "dark" || t === "death") return "necrotic";
      if (t === "venom" || t === "acid") return "poison";
      return t;
    }

    function inferEnemyTactics(tpl, isBoss) {
      const txt = `${tpl.name || ""} ${tpl.desc || ""}`.toLowerCase();
      const resist = new Set((tpl.resist || []).map(normalizeElemType).filter(Boolean));
      const vuln = new Set((tpl.vuln || []).map(normalizeElemType).filter(Boolean));
      const abilities = Array.isArray(tpl.abilities) ? [...tpl.abilities] : [];

      if (tpl.undead || /(skeleton|zombie|ghoul|wight|wraith|lich|vampire|specter|ghost|mummy|revenant|necromancer)/.test(txt)) {
        resist.add("necrotic"); resist.add("poison");
        vuln.add("radiant");
        if (/(mummy|zombie|ghoul)/.test(txt)) vuln.add("fire");
      }
      if (/(fire|flame|ember|inferno|pyro|magma|hellhound|red dragon|salamander|demon|devil|imp)/.test(txt)) {
        resist.add("fire"); vuln.add("cold");
      }
      if (/(frost|ice|winter|yeti|glacier|white dragon|frozen|snow|cold)/.test(txt)) {
        resist.add("cold"); vuln.add("fire");
      }
      if (/(spider|venom|viper|serpent|ooze|slime|plague|rat|scorpion|toxin)/.test(txt)) {
        resist.add("poison"); vuln.add("fire");
      }
      if (/(golem|construct|automaton|clockwork|gargoyle|animated armor|stone)/.test(txt)) {
        resist.add("poison"); vuln.add("lightning");
      }
      if (/(storm|lightning|tempest|blue dragon|air elemental)/.test(txt)) {
        resist.add("lightning");
      }

      // Ensure no type is both resisted and vulnerable
      for (const r of resist) { if (vuln.has(r)) vuln.delete(r); }

      if (isBoss && abilities.length === 0) {
        if (/(dragon|drake|wyrm|demon|pyro|frost|ice|elemental|mage|sorcerer|lich|warlock|witch)/.test(txt)) {
          abilities.push("breath", "shield_wall");
        } else if (/(spider|serpent|venom|ooze|plague|hag|necromancer|cult|shaman)/.test(txt)) {
          abilities.push("poison_spit", "summon_minion");
        } else if (/(knight|captain|warlord|champion|golem|ogre|troll|giant|minotaur|chief|king|lord)/.test(txt)) {
          abilities.push("cleave", "shield_wall");
        } else {
          abilities.push("cleave", "summon_minion");
        }
      }
      return { resist: [...resist], vuln: [...vuln], abilities };
    }

    function applyElementalMod(rawDmg, dmgType, combat) {
      const elem = normalizeElemType(dmgType);
      if (!elem || !combat) return { dmg: rawDmg, note: "" };
      if (Array.isArray(combat.vuln) && combat.vuln.includes(elem)) {
        return { dmg: Math.max(1, Math.round(rawDmg * 1.5)), note: `💥 Vulnerable to ${elem} (1.5x)!` };
      }
      if (Array.isArray(combat.resist) && combat.resist.includes(elem)) {
        return { dmg: Math.max(1, Math.round(rawDmg * 0.5)), note: `🛡️ Resists ${elem} (0.5x)` };
      }
      return { dmg: rawDmg, note: "" };
    }

  // Pull modular content from window.OAKHAVEN
  const ARCHETYPES = window.OAKHAVEN.classes;
  const RACES = window.OAKHAVEN.races;
  const SUBCLASSES = window.OAKHAVEN.subclasses;
  const SKILLS_LIST = window.OAKHAVEN.skills;
  const SPELLS_LIST = window.OAKHAVEN.spells;
  const ABILITIES_LIST = window.OAKHAVEN.abilities || [];
  const ITEMS_DB = window.OAKHAVEN.items;
  const SHOPS = window.OAKHAVEN.shops;
  const CRAFT_RECIPES = window.OAKHAVEN.recipes;
  const TAVERN_NPCS = window.OAKHAVEN.npcs;
  const ADVENTURES = window.OAKHAVEN.quests;

  // Strip real-world sourcebook names from quest subtitles while preserving in-world locations & Part X of Y labels
  function cleanQuestSubtitle(raw) {
    if (!raw) return "";
    const SOURCE_PREFIXES = [
      "12 Peculiar Towers",
      "Book of Lairs",
      "Creature Codex Lairs",
      "Eldritch Lairs",
      "Midgard Sagas",
      "Midgard Side-Trek",
      "Prepared!",
      "Tome of Beasts 2 Lairs",
      "Tome of Beasts Lairs",
      "Southlands Adventure",
      "Tales of the Valiant",
      "Tyranny of Dragons",
      "City of Cats",
      "Underworld Lairs",
      "Warlock Lairs",
      "Warlock Lair"
    ];
    let s = String(raw).trim();
    for (const src of SOURCE_PREFIXES) {
      const esc = src.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      // e.g. "Book of Lairs (Part 1 of 2) • Foo" -> "Part 1 of 2 • Foo"
      s = s.replace(new RegExp(`^${esc}\\s*\\((Part\\s+\\d+\\s+of\\s+\\d+)\\)\\s*(?:[•\\-–—:]\\s*)?`, "i"), "$1 • ");
      // e.g. "12 Peculiar Towers • Foo" -> "Foo"
      s = s.replace(new RegExp(`^${esc}\\s*(?:[•\\-–—:]\\s*)?`, "i"), "");
    }
    return s.replace(/^\s*[•\-–—:]\s*/, "").replace(/\s*[•\-–—:]\s*$/, "").trim();
  }

  // Automatically place every standalone / Part-1 quest (that has no prerequisite and no
  // dedicated NPC/location trigger) into the Rusty Flagon Inn's rotating rumor patron pool.
  (() => {
    const claimedQuests = new Set(["thornwood", "saltfang", "st_jude", "karak_zul", "crimson_spire"]);
    TAVERN_NPCS.forEach(npc => {
      if (npc.discoverQuest) claimedQuests.add(npc.discoverQuest);
      if (Array.isArray(npc.options)) {
        npc.options.forEach(opt => { if (opt.unlock) claimedQuests.add(opt.unlock); });
      }
    });
    Object.values(ADVENTURES).forEach(adv => {
      if (!adv || adv.reqQuest || claimedQuests.has(adv.id)) return;
      claimedQuests.add(adv.id);
      const rawSrc = (adv.discoverySource || "Frontier Traveler").replace(/\s*\([^)]*\)\s*/g, "").trim();
      const patronName = rawSrc || "Frontier Traveler";
      const lvlTag = adv.recommendedLevel ? `Lv. ${adv.recommendedLevel}+` : "Frontier";
      const cleanSub = cleanQuestSubtitle(adv.subtitle);
      TAVERN_NPCS.push({
        id: `inn_rumor_${adv.id}`,
        name: patronName,
        role: `Tavern Rumor • ${adv.difficulty || "Adventure"} (${lvlTag})`,
        discoverQuest: adv.id,
        greeting: `"You look handy with steel and spell, friend. Have you heard the talk about ${adv.title}? ${adv.summary}"`,
        options: [
          {
            label: `Ask for the trail to ${adv.title}`,
            unlock: adv.id,
            reply: `"I've jotted the rumor for ${adv.title} into your Hero Journal. Explore the matching Outskirts paths to find it—${cleanSub || "danger awaits"}!"`
          },
          {
            label: "Buy them a mug and listen to local gossip",
            reply: `"Much obliged! If you decide to take on ${adv.title}, stop back by and I'll point you straight to the trail."`
          }
        ]
      });
    });
  })();
  const RARITY_META = window.OAKHAVEN.RARITY_META;
  const getRarityBadgeHtml = window.OAKHAVEN.getRarityBadgeHtml;
  const rollRandomLoot = window.OAKHAVEN.rollRandomLoot;
  const rollEncounterVaultDrop = window.OAKHAVEN.rollEncounterVaultDrop;
  const sfx = (name) => window.OAKHAVEN_AUDIO?.playSfx(name);
  const sfxSpell = (dt, isH, isS) => window.OAKHAVEN_AUDIO?.playSpellByType(dt, isH, isS);
  const bgm = (theme) => window.OAKHAVEN_AUDIO?.setMusic(theme);
  const amb = (profileId) => window.OAKHAVEN_AUDIO?.setAmbience?.(profileId);

  function updateHeaderTotals() {
    const subText = "Solo Fantasy Gamebook RPG • Frontier Tales & Rumors";
    const subEl = document.getElementById("header-subtitle");
    if (subEl) subEl.textContent = subText;
    const launchSub = document.getElementById("launch-subtitle");
    if (launchSub) launchSub.textContent = subText;
  }
  updateHeaderTotals();

    /* ------------------------------------------------------------
       4. APPLICATION STATE
       ------------------------------------------------------------ */
    const SAVE_KEY = "chronicles_of_oakhaven_v1";
    const SAVE_SLOTS_KEY = "chronicles_of_oakhaven_slots_v1";
    const SHARED_VAULT_KEY = "chronicles_of_oakhaven_shared_vault_v1";
    const MAX_SAVE_SLOTS = 5;
    let activeSaveSlot = 0;
    const GUILD_STAT_UPGRADE_COSTS = [500, 1000, 1500];
    const GUILD_SKILL_COST = 500;
    const GUILD_MAX_SKILLS = 3;
    const GUILD_SPELL_COST = 500;
    const GUILD_MAX_SPELLS = 2;
    const MAX_PREPARED_SPELLS = 4;
    const GUILD_MAX_ABILITIES = 3;
    const MAX_PREPARED_ABILITIES = 4;

    const defaultArchId = ARCHETYPES[0]?.id || "warrior";
    const defaultRaceId = RACES[0]?.id || "human";
    const defaultSubclassId = SUBCLASSES.find(sc => sc.classId === defaultArchId)?.id || null;
    let creation = {
      archId: defaultArchId,
      raceId: defaultRaceId,
      subclassId: defaultSubclassId,
      pts: 6,
      bonus: { might: 0, agility: 0, arcana: 0, spirit: 0, luck: 0 },
      skills: [...(ARCHETYPES[0]?.skills || ["Athletics", "Perception"])],
      spells: [...(ARCHETYPES[0]?.spells || ["Mend Wounds", "Arcane Shield"])],
      abilities: [...(ARCHETYPES[0]?.abilities || [])],
      difficulty: "veteran",
      hardcore: false
    };
    let state = null;
    let activeCombat = null;
    let currentDistrict = "square";
    let currentShop = "armory";
    let currentSheetTab = "gear";
    let sheetView = { mode: "hero", id: null };
    let activeNpcDialogue = null;
    let buildingModalOpen = false;

    function setSheetTab(tabName) {
      currentSheetTab = tabName || "gear";
      document.querySelectorAll(".sheet-tab-btn").forEach(b => {
        const on = b.dataset.tab === currentSheetTab;
        b.className = `sheet-tab-btn py-1.5 rounded-lg transition ${on ? "bg-amber-900/50 text-amber-200" : "text-stone-400 hover:text-stone-200"}`;
      });
      ["gear", "magic", "quests"].forEach(t => {
        document.getElementById(`tab-${t}`)?.classList.toggle("hidden", t !== currentSheetTab);
      });
    }

    function closeCharacterSheet() {
      hideItemTooltip(true);
      document.getElementById("sheet-sidebar")?.classList.add("hidden");
      sheetView = { mode: "hero", id: null };
    }

    function openUnifiedNpcSheet(mode, id) {
      if (!state) return;
      sheetView = { mode: mode || "companion", id };
      setSheetTab("gear");
      renderSheet();
      document.getElementById("sheet-sidebar")?.classList.remove("hidden");
    }

    /* ------------------------------------------------------------
       4B. INTERACTIVE TOWN MAP GRID (24 COLS x 18 ROWS)
       Legend:
         '.' = Invisible Wall (Impassable)
         '#' = Walkable Dirt / Cobblestone Path
         'T' = Rusty Flagon (tavern)
         'S' = Stash Vault (stash)
         'O' = Outskirts Trail (outskirts)
         'M' = Market Stalls (market)
         'D' = Dawn Temple (temple)
         'F' = Forge & Craft (forge)
         'G' = Guildhall (guild)
         'Q' = Town Square Notice Board (square)
       ------------------------------------------------------------ */
    const MAP_COLS = 24;
    const MAP_ROWS = 18;
    const MAP_IMG_CACHE_KEY = "oakhaven_custom_town_map_v1";
    const TOWN_MAP_LAYOUT = [
      "......................#.", // y=0  (NE Outskirts exit)
      "....................###.", // y=1
      "...................#O#..", // y=2  (Outskirts trailhead)
      "..................###...", // y=3
      ".................###....", // y=4
      "............S...###.....", // y=5  (Stash Vault door)
      "........T...######......", // y=6  (Rusty Flagon porch steps + Vault cobbles)
      ".......#########........", // y=7  (Wide north ring road)
      ".#########....##M.......", // y=8  (West road + East road + Market entrance)
      "......####....##........", // y=9  (Oak Tree at x=10..13 is walled)
      ".......####Q#####.......", // y=10 (Town Square Notice Board under tree)
      ".......##########.......", // y=11 (Wide south ring road bypassing Q & F)
      ".......###.F..###.......", // y=12 (Road to Bridge/Guild + Forge & Craft + Temple road)
      ".....G####.....###......", // y=13 (Guildhall front door + Temple road)
      "......###.......###D....", // y=14 (Bridge approach + Dawn Temple steps)
      ".....###.........###....", // y=15 (Stone Bridge + Temple gate)
      "....###...........##....", // y=16 (South exits)
      "........................"  // y=17
    ];

    const TILE_TO_BUILDING = {
      T: { id: "tavern",    name: "The Rusty Flagon Tavern", icon: "🍺", img: "images/loc_tavern.jpg" },
      S: { id: "stash",     name: "Shared Account Vault",    icon: "🔐", img: "images/loc_stash.jpg" },
      O: { id: "outskirts", name: "Oakhaven Outskirts",      icon: "🌲", img: "images/loc_outskirts.jpg" },
      M: { id: "market",    name: "Market District",         icon: "⚖️", img: "images/loc_market.jpg" },
      D: { id: "temple",    name: "The Temple of the Dawn",  icon: "☀️", img: "images/loc_temple.jpg" },
      F: { id: "forge",     name: "Forge & Arcane Workbench",icon: "⚒️", img: "images/loc_forge.jpg" },
      G: { id: "guild",     name: "Adventurer's Guildhall",  icon: "⚔️", img: "images/loc_guild.jpg" },
      Q: { id: "square",    name: "Town Square & World Map", icon: "🗺️", img: "images/loc_square.jpg" }
    };

    // Invisible building-sized tap/click hitboxes (normalized 0..1) on the Oakhaven village map,
    // sized generously for mobile thumbs while leaving clear walkable roads between every location.
    const TOWN_BUILDING_HITBOXES = [
      { id: "tavern",    tile: "T", door: { x: 8,  y: 6  }, x1: 0.14, y1: 0.12, x2: 0.41, y2: 0.43 },
      { id: "stash",     tile: "S", door: { x: 12, y: 5  }, x1: 0.49, y1: 0.14, x2: 0.63, y2: 0.35 },
      { id: "outskirts", tile: "O", door: { x: 20, y: 2  }, x1: 0.72, y1: 0.06, x2: 0.94, y2: 0.32 },
      { id: "square",    tile: "Q", door: { x: 11, y: 10 }, x1: 0.42, y1: 0.38, x2: 0.57, y2: 0.59 },
      { id: "market",    tile: "M", door: { x: 16, y: 8  }, x1: 0.63, y1: 0.36, x2: 0.83, y2: 0.62 },
      { id: "guild",     tile: "G", door: { x: 5,  y: 13 }, x1: 0.09, y1: 0.48, x2: 0.32, y2: 0.75 },
      { id: "forge",     tile: "F", door: { x: 11, y: 12 }, x1: 0.38, y1: 0.66, x2: 0.62, y2: 0.94 },
      { id: "temple",    tile: "D", door: { x: 19, y: 14 }, x1: 0.73, y1: 0.66, x2: 0.96, y2: 0.95 }
    ];

    function getTownBuildingHitbox(nx, ny) {
      return TOWN_BUILDING_HITBOXES.find(b => nx >= b.x1 && nx <= b.x2 && ny >= b.y1 && ny <= b.y2) || null;
    }

    // Preload all town location interior illustrations for seamless fade transitions
    Object.values(TILE_TO_BUILDING).forEach(b => {
      if (b.img) { const im = new Image(); im.src = b.img; }
    });

    // Round Character Token Image Cache (Single Race+Class token with fallback to Class token)
    const tokenImgCache = {};
    function getTokenImg(primarySrc, fallbackSrc) {
      const key = `${primarySrc}|${fallbackSrc || ""}`;
      if (!tokenImgCache[key]) {
        const im = new Image();
        im._ready = false;
        im.onload = () => { im._ready = true; };
        im.onerror = () => {
          if (fallbackSrc && im.src.indexOf(fallbackSrc) === -1) {
            im.src = fallbackSrc;
          }
        };
        im.src = primarySrc;
        tokenImgCache[key] = im;
      }
      return tokenImgCache[key];
    }

    function getHeroTokenPaths(hero) {
      const raceId = hero?.raceId || "human";
      let classId = hero?.classId;
      if (!classId && hero?.className) {
        const found = ARCHETYPES.find(a => a.name.toLowerCase() === hero.className.toLowerCase() || (hero.className === "Arcanist" && a.id === "arcanist"));
        classId = found ? found.id : "warrior";
      }
      if (!classId) classId = "warrior";
      return {
        primarySrc: `images/tokens/${raceId}_${classId}.png`,
        fallbackSrc: `images/tokens/classes/${classId}.png`
      };
    }

    function setImgWithFallback(imgEl, primarySrc, fallbackSrc) {
      if (!imgEl) return;
      imgEl.onerror = () => {
        imgEl.onerror = null;
        if (fallbackSrc) imgEl.src = fallbackSrc;
      };
      imgEl.src = primarySrc;
    }

    const BUILDING_SPAWN_POS = {
      square:    { x: 11, y: 11 },
      tavern:    { x: 8,  y: 7  },
      stash:     { x: 12, y: 6  },
      outskirts: { x: 18, y: 3  },
      market:    { x: 15, y: 8  },
      temple:    { x: 18, y: 15 },
      forge:     { x: 11, y: 11 },
      guild:     { x: 6,  y: 13 }
    };

    let showGridOverlay = false;
    let mapImage = new Image();
    let mapImageReady = false;
    let walkQueue = [];
    let walkTimer = null;
    let bumpOffset = { x: 0, y: 0 };
    let mapAnimFrame = null;

    function loadTownMapSource(src, isFallbackCheck = false) {
      const img = new Image();
      img.onload = () => {
        mapImage = img;
        mapImageReady = true;
        const hint = document.getElementById("map-fallback-hint");
        if (hint) hint.classList.add("hidden");
      };
      img.onerror = () => {
        if (isFallbackCheck) {
          mapImageReady = false;
          const hint = document.getElementById("map-fallback-hint");
          if (hint) hint.classList.remove("hidden");
        }
      };
      img.src = src;
    }

    // Try cached user-loaded map first, then local filename
    (() => {
      let cached = null;
      try { cached = localStorage.getItem(MAP_IMG_CACHE_KEY); } catch (e) {}
      if (cached) {
        loadTownMapSource(cached, true);
      } else {
        loadTownMapSource("Gemini_Generated_Image_8g96pf8g96pf8g96.jpg", true);
      }
    })();

    /* ------------------------------------------------------------
       5. CORE UTILITIES (DICE, TOASTS, DERIVED STATS, XP & PACK)
       ------------------------------------------------------------ */
    function roll(sides = 6) {
      return Math.floor(Math.random() * sides) + 1;
    }

    function roll2d6() {
      const d1 = roll(6), d2 = roll(6);
      return { d1, d2, total: d1 + d2 };
    }

    function rollDiceSpec(spec) {
      let count = 1, sides = 6;
      if (typeof spec === "string") {
        const m = spec.trim().match(/^(\d+)d(\d+)$/i);
        if (m) { count = parseInt(m[1], 10); sides = parseInt(m[2], 10); }
      } else if (spec && typeof spec === "object") {
        count = spec.count || 1;
        sides = spec.sides || 6;
      }
      const rolls = [];
      let total = 0;
      for (let i = 0; i < count; i++) {
        const r = roll(sides);
        rolls.push(r);
        total += r;
      }
      return { total, rolls, label: `[${rolls.join("+")}]` };
    }

    function ensureHeroProgressionState(target = state) {
      if (!target) return;
      if (!target.guildStatUpgrades || typeof target.guildStatUpgrades !== "object") {
        target.guildStatUpgrades = { might: 0, agility: 0, arcana: 0, spirit: 0, luck: 0 };
      } else {
        ["might", "agility", "arcana", "spirit", "luck"].forEach(k => {
          if (typeof target.guildStatUpgrades[k] !== "number") target.guildStatUpgrades[k] = 0;
        });
      }
      if (typeof target.guildSkillsLearned !== "number") target.guildSkillsLearned = 0;
      if (typeof target.guildSpellsLearned !== "number") target.guildSpellsLearned = 0;
      if (typeof target.guildAbilitiesLearned !== "number") target.guildAbilitiesLearned = 0;
      if (!Array.isArray(target.spells)) target.spells = [];
      if (!Array.isArray(target.preparedSpells)) {
        target.preparedSpells = target.spells.slice(0, MAX_PREPARED_SPELLS);
      } else {
        target.preparedSpells = target.preparedSpells
          .filter((n, idx, arr) => target.spells.includes(n) && arr.indexOf(n) === idx)
          .slice(0, MAX_PREPARED_SPELLS);
      }
      if (!Array.isArray(target.abilities)) target.abilities = [];
      if (!Array.isArray(target.preparedAbilities)) {
        target.preparedAbilities = target.abilities.slice(0, MAX_PREPARED_ABILITIES);
      } else {
        target.preparedAbilities = target.preparedAbilities
          .filter((n, idx, arr) => target.abilities.includes(n) && arr.indexOf(n) === idx)
          .slice(0, MAX_PREPARED_ABILITIES);
      }
    }

    function toast(msg, type = "gold") {
      if (type === "bad") sfx("error");
      const box = document.getElementById("toast-container");
      if (!box) return;
      const el = document.createElement("div");
      const cls = {
        gold: "bg-stone-900 border-amber-500/70 text-amber-200",
        good: "bg-emerald-950 border-emerald-500/70 text-emerald-200",
        bad:  "bg-red-950 border-red-500/70 text-red-200",
        info: "bg-sky-950 border-sky-500/70 text-sky-200"
      };
      el.className = `pointer-events-auto px-3.5 py-2 rounded-xl border shadow-xl text-xs font-medium pop-in ${cls[type] || cls.gold}`;
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => {
        el.style.opacity = "0";
        el.style.transition = "opacity 0.25s ease";
        setTimeout(() => el.remove(), 260);
      }, 3000);
    }

    function addLog(text, type = "normal") {
      if (!state) return;
      state.log.unshift({ text, type });
      if (state.log.length > 45) state.log.pop();
      renderLog();
    }

    const SUBCLASS_LEGACY_ID_MAP = {
      warrior_fighting_style_options: "warrior_ironbreaker",
      ranger_fighting_style_options: "ranger_briar_trapper",
      paladin_fighting_style_options: "paladin_oath_of_dawnwall",
      sorcerer_metamagic_options: "sorcerer_spellweaver_savant",
      witch_hex: "witch_coven_blighted_briar",
      witch_ability_score_improvement: "witch_coven_star_spindle",
      witch_greater_binding: "witch_coven_pale_shroud",
      rogue_the_underfoot: "rogue_underfoot",
      warlock_the_genie_lord: "warlock_genie_lord",
      warlock_the_hunter_in_darkness: "warlock_hunter_in_darkness",
      warlock_the_old_wood: "warlock_old_wood",
      arcanist_necrophagy: "arcanist_necrophage",
      arcanist_school_of_entropy: "arcanist_entropist",
      arcanist_school_of_illumination: "arcanist_illuminator",
      cleric_hunt_domain: "cleric_hunting_domain",
      druid_green_spirit: "druid_circle_of_the_green"
    };

    const MAX_HERO_LEVEL = 20;
    const HC_LEGENDS_KEY = "oakhaven_hc_hall_of_legends_v2";
    const HC_LEGENDS_LEGACY_KEY = "oakhaven_hc_hall_of_legends_v1";

    function getHardcoreTitle(level = 1, bossKills = 0) {
      if (level >= 20) return "Living Legend";
      if (level >= 15 || bossKills >= 8) return "Oakhaven Immortal";
      if (level >= 10 || bossKills >= 4) return "Death-Defier";
      if (level >= 5 || bossKills >= 1) return "Unbroken";
      return "Iron-Blooded";
    }

    function isValidHallLegend(entry) {
      return !!(
        entry &&
        typeof entry === "object" &&
        (entry.level || 0) >= MAX_HERO_LEVEL &&
        (entry.status === "fallen" || entry.status === "retired")
      );
    }

    function loadHardcoreLegends() {
      try {
        localStorage.removeItem(HC_LEGENDS_LEGACY_KEY);
      } catch (_) {}
      try {
        const raw = localStorage.getItem(HC_LEGENDS_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.filter(isValidHallLegend) : [];
      } catch (_) { return []; }
    }

    function getHallOfLegendsBonus() {
      const list = loadHardcoreLegends();
      const count = list.length;
      const stacks = Math.min(3, count);
      return {
        count,
        stacks,
        xpPct: stacks * 0.05,
        goldPct: stacks * 0.05
      };
    }

    function saveHardcoreLegends(arr) {
      const clean = (arr || []).filter(isValidHallLegend).slice(0, 30);
      try {
        localStorage.setItem(HC_LEGENDS_KEY, JSON.stringify(clean));
      } catch (_) {}
      if (window.OAKHAVEN_CLOUD && typeof getSaveSlots === "function" && typeof getSharedVault === "function") {
        window.OAKHAVEN_CLOUD.pushSlotsToCloud(getSaveSlots(), getSharedVault());
      }
    }

    function recordHardcoreLegend(hero, status = "fallen", cause = "") {
      if (!hero || !hero.hardcore) return false;
      if ((hero.level || 1) < MAX_HERO_LEVEL) return false;
      if (status !== "fallen" && status !== "retired") return false;
      const list = loadHardcoreLegends();
      const key = hero.hcLegendId || (hero.hcLegendId = `hc_${Date.now()}_${Math.floor(Math.random() * 9999)}`);
      const title = getHardcoreTitle(hero.level || 1, hero.bossKills || 0);
      const entry = {
        id: key,
        name: hero.name,
        level: hero.level || MAX_HERO_LEVEL,
        title,
        raceName: hero.raceName || "",
        className: hero.className || "",
        subclassName: hero.subclassName || "",
        kills: hero.kills || 0,
        bossKills: hero.bossKills || 0,
        quests: Object.keys(hero.completedQuests || {}).length,
        status,
        cause: cause || (status === "retired" ? "Retired in glory at Level 20" : ""),
        updatedAt: new Date().toLocaleDateString()
      };
      const idx = list.findIndex(e => e && e.id === key);
      if (idx !== -1) list[idx] = entry;
      else list.unshift(entry);
      saveHardcoreLegends(list);
      return true;
    }

    function openHallOfLegendsModal() {
      const modal = document.getElementById("modal-hall-of-legends");
      const body = document.getElementById("hall-of-legends-body");
      if (!modal || !body) return;
      const list = loadHardcoreLegends();
      const bonus = getHallOfLegendsBonus();
      const bonusPct = Math.round(bonus.xpPct * 100);
      list.sort((a, b) => (b.level - a.level) || (b.bossKills - a.bossKills));
      const bonusBanner = `
        <div class="p-3 rounded-xl bg-amber-950/35 border border-amber-500/45 text-xs space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display font-bold text-amber-200">✨ Account Legacy Blessing</span>
            <span class="px-2 py-0.5 rounded-full bg-amber-900/70 border border-amber-500/50 text-[10px] font-bold text-amber-100">${bonus.stacks} / 3 Legends (${bonusPct > 0 ? `+${bonusPct}% XP & +${bonusPct}% Gold` : "Inactive"})</span>
          </div>
          <p class="text-[11px] text-stone-300 leading-snug">Only Hardcore heroes who reach <strong class="text-amber-200">Level 20</strong> and either <strong class="text-emerald-300">Retire</strong> or <strong class="text-rose-300">Fall</strong> are enshrined here. Each Legend grants <strong class="text-amber-200">+5% XP &amp; +5% Gold</strong> across all heroes (max <strong class="text-amber-200">+15%</strong>).</p>
        </div>
      `;
      const entriesHtml = !list.length
        ? `<div class="p-4 rounded-xl bg-stone-950 border border-stone-800 text-center text-xs text-stone-400">No Level 20 Hardcore legends enshrined yet. Reach <strong class="text-amber-200">Level 20</strong> on a <strong class="text-rose-300">💀 Hardcore Mode</strong> hero and <strong class="text-emerald-300">Retire</strong> in glory (or fall in battle at Lv. 20) to earn the permanent account blessing!</div>`
        : list.map(e => {
            const retired = e.status === "retired";
            return `
              <div class="p-3 rounded-xl border ${retired ? "bg-amber-950/25 border-amber-500/60" : "bg-stone-950/95 border-red-900/60"} flex items-start justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="font-display font-bold text-sm ${retired ? "text-amber-200" : "text-stone-300 line-through decoration-rose-500/70"}">${retired ? "👑" : "💀"} ${e.name}</span>
                    <span class="px-1.5 py-0.5 rounded ${retired ? "bg-amber-950 border-amber-500/50 text-amber-200" : "bg-red-950 border-red-500/50 text-rose-200"} border text-[9px] font-bold uppercase">${e.title}</span>
                    <span class="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700 text-[9px] text-amber-300 font-bold">Lv.${e.level}</span>
                  </div>
                  <div class="text-[11px] text-stone-400 mt-0.5">${[e.raceName, e.className, e.subclassName ? `(${e.subclassName})` : ""].filter(Boolean).join(" • ")}</div>
                  ${e.cause ? `<div class="text-[10px] ${retired ? "text-emerald-300/90" : "text-rose-300/90"} italic mt-0.5">${retired ? "Legacy:" : "Epitaph:"} ${e.cause}</div>` : ""}
                </div>
                <div class="text-right text-[10px] text-stone-400 shrink-0 space-y-0.5">
                  <div>🏆 ${e.quests} Quests</div>
                  <div>🐉 ${e.bossKills} Bosses</div>
                  <div class="${retired ? "text-emerald-400 font-semibold" : "text-rose-400 font-semibold"}">${retired ? "Retired" : "Fallen"}</div>
                </div>
              </div>
            `;
          }).join("");
      body.innerHTML = bonusBanner + entriesHtml;
      modal.classList.remove("hidden");
    }

    function retireHardcoreHero(slotIdx = null) {
      const targetIdx = slotIdx === null ? activeSaveSlot : slotIdx;
      const isActive = (slotIdx === null) || (state && activeSaveSlot === slotIdx);
      const slots = getSaveSlots();
      const targetHero = isActive ? state : slots[targetIdx];
      if (!targetHero || !targetHero.hardcore || (targetHero.level || 1) < MAX_HERO_LEVEL) {
        toast(`Only Level ${MAX_HERO_LEVEL} Hardcore heroes can retire to the Hall of Legends.`, "bad");
        return;
      }
      if (!confirm(`Retire "${targetHero.name}" in glory?\n\nThey will be permanently enshrined in the Hall of Legends (granting +5% XP & +5% Gold across all heroes, up to +15%) and removed from Slot ${targetIdx + 1}. Your Shared Vault & recipes stay safe. This cannot be undone.`)) {
        return;
      }
      recordHardcoreLegend(targetHero, "retired", `Retired in glory at Level ${targetHero.level}`);
      slots[targetIdx] = null;
      writeSaveSlots(slots);
      try {
        const legacyRaw = localStorage.getItem(SAVE_KEY);
        if (legacyRaw) {
          const leg = JSON.parse(legacyRaw);
          if (leg && leg.name === targetHero.name && leg.hardcore) localStorage.removeItem(SAVE_KEY);
        }
      } catch (_) {}
      sfx("levelUp");
      toast(`👑 ${targetHero.name} has retired in glory to the Hall of Legends!`, "gold");
      if (isActive) {
        document.getElementById("sheet-sidebar")?.classList.add("hidden");
        document.getElementById("modal-slots")?.classList.add("hidden");
        returnToLaunchScreen();
        openHallOfLegendsModal();
      } else {
        initLaunchScreen();
        renderSlotsModal();
        openHallOfLegendsModal();
      }
    }

    function getEffectiveEnemyAc(c = activeCombat, coverBonus = 0) {
      if (!c) return 10;
      let ac = c.ac || 10;
      if (c.grandHex) ac -= 2;
      if (c.armorShred && c.armorShred.turns > 0) ac -= (c.armorShred.ac || 0);
      return Math.max(7, ac) + (coverBonus || 0);
    }

    function getHeroSubclass(hero) {
      if (!hero || !hero.subclassId) return null;
      const mappedId = SUBCLASS_LEGACY_ID_MAP[hero.subclassId] || hero.subclassId;
      return SUBCLASSES.find(sc => sc.id === mappedId) || null;
    }

    function getUnlockedSubclassAbilities(hero) {
      const sub = getHeroSubclass(hero);
      if (!sub || !Array.isArray(sub.abilities)) return [];
      const lvl = hero.level || 1;
      return sub.abilities.filter(ab => lvl >= (ab.level || 1));
    }

    function getSubclassPassiveTotals(hero) {
      const totals = {
        might: 0, agility: 0, arcana: 0, spirit: 0, luck: 0,
        ac: 0, atk: 0, hp: 0, mp: 0,
        bombDmgBonus: 0, bombChillTurns: 0,
        spellDmgBonus: 0, spellCostReduce: 0, healBonus: 0,
        critRange: 12, lifesteal: 0, thornsDmg: 0,
        undeadDmgBonus: 0, bossDmgBonus: 0, goldFindPct: 0,
        dmgReduce: 0, mpRegen: 0, hpRegen: 0,
        bonusSpeedFt: 0, summonHpBonus: 0, summonDmgBonus: 0,
        skillBonuses: {}
      };
      const applyModBlock = (p) => {
        if (!p || typeof p !== "object") return;
        if (p.statBonuses) {
          Object.entries(p.statBonuses).forEach(([k, v]) => {
            if (totals[k] !== undefined) totals[k] += (v || 0);
          });
        }
        if (p.bonusAc) totals.ac += p.bonusAc;
        if (p.bonusAtk) totals.atk += p.bonusAtk;
        if (p.bonusHp) totals.hp += p.bonusHp;
        if (p.bonusMp) totals.mp += p.bonusMp;
        if (p.bombDmgBonus) totals.bombDmgBonus += p.bombDmgBonus;
        if (p.bombChillTurns) totals.bombChillTurns = Math.max(totals.bombChillTurns, p.bombChillTurns);
        if (p.spellDmgBonus) totals.spellDmgBonus += p.spellDmgBonus;
        if (p.spellCostReduce) totals.spellCostReduce += p.spellCostReduce;
        if (p.healBonus) totals.healBonus += p.healBonus;
        if (p.critRange && p.critRange < totals.critRange) totals.critRange = p.critRange;
        if (p.lifesteal) totals.lifesteal += p.lifesteal;
        if (p.thornsDmg) totals.thornsDmg += p.thornsDmg;
        if (p.undeadDmgBonus) totals.undeadDmgBonus += p.undeadDmgBonus;
        if (p.bossDmgBonus) totals.bossDmgBonus += p.bossDmgBonus;
        if (p.goldFindPct) totals.goldFindPct += p.goldFindPct;
        if (p.dmgReduce) totals.dmgReduce += p.dmgReduce;
        if (p.mpRegen) totals.mpRegen += (typeof p.mpRegen === "number" ? p.mpRegen : 1);
        if (p.hpRegen) totals.hpRegen += (typeof p.hpRegen === "number" ? p.hpRegen : 1);
        if (p.bonusSpeedFt) totals.bonusSpeedFt += p.bonusSpeedFt;
        if (p.summonHpBonus) totals.summonHpBonus += p.summonHpBonus;
        if (p.summonDmgBonus) totals.summonDmgBonus += p.summonDmgBonus;
        if (p.skillBonus) {
          Object.entries(p.skillBonus).forEach(([sk, val]) => {
            totals.skillBonuses[sk] = (totals.skillBonuses[sk] || 0) + (val || 0);
          });
        }
      };

      const raceObj = hero ? RACES.find(r => r && (r.id === hero.raceId || r.name === hero.raceName)) : null;
      if (raceObj && raceObj.passives) applyModBlock(raceObj.passives);

      const unlocked = getUnlockedSubclassAbilities(hero);
      unlocked.forEach(applyModBlock);
      // Merge passive effects from all equipped items
      if (hero && hero.equipment) {
        Object.values(hero.equipment).forEach(itemId => {
          const it = itemId ? ITEMS_DB[itemId] : null;
          if (it && it.passives) applyModBlock(it.passives);
        });
      }
      return totals;
    }

    function getEquippedItemAbilities(hero = state) {
      if (!hero || !hero.equipment) return [];
      const list = [];
      Object.values(hero.equipment).forEach(itemId => {
        const it = itemId ? ITEMS_DB[itemId] : null;
        if (it && it.activeAbility) {
          list.push({ itemId, itemName: it.name, ab: it.activeAbility });
        }
      });
      return list;
    }

    function getEffectiveSpellMp(sp, hero = state) {
      if (!sp) return 0;
      if (activeCombat && activeCombat.overchargeTurns > 0) return 0;
      const subP = getSubclassPassiveTotals(hero);
      return Math.max(1, (sp.mp || 0) - (subP.spellCostReduce || 0));
    }

    function getHeroClassAbility(hero = state) {
      if (!hero) return null;
      const cls = ARCHETYPES.find(a => a.id === hero.archId || a.id === hero.classId || a.name === hero.className);
      return cls?.signatureAbility || null;
    }

    function isSpellcasterClass(hero = state) {
      if (!hero) return false;
      const cls = ARCHETYPES.find(a => a.id === hero.archId || a.id === hero.classId || a.name === hero.className);
      return !!(cls && (cls.mpRegen || (cls.bonusMp || 0) > 0));
    }

    function setCreationTooltipAccent(tip, tone) {
      if (!tip) return;
      tip.classList.remove("border-purple-500/70", "border-emerald-500/70", "border-amber-500/70", "border-teal-500/70", "border-sky-500/70", "border-orange-500/70");
      const cls = tone === "race"
        ? "border-emerald-500/70"
        : tone === "class"
          ? "border-amber-500/70"
          : tone === "skill"
            ? "border-teal-500/70"
            : tone === "spell"
              ? "border-sky-500/70"
              : tone === "ability"
                ? "border-orange-500/70"
                : "border-purple-500/70";
      tip.classList.add(cls);
    }

    function showSkillTooltip(sk, evt) {
      const tip = document.getElementById("subclass-tooltip");
      if (!tip || !sk) return;
      setCreationTooltipAccent(tip, "skill");
      const perks = Array.isArray(sk.perks) ? sk.perks : [];
      const tagColors = {
        Checks: "bg-amber-950 text-amber-300 border-amber-600/60",
        Town: "bg-emerald-950 text-emerald-300 border-emerald-600/60",
        Economy: "bg-amber-950 text-amber-200 border-amber-500/60",
        Party: "bg-emerald-950 text-emerald-200 border-emerald-500/60",
        Outskirts: "bg-teal-950 text-teal-300 border-teal-500/60",
        Combat: "bg-rose-950 text-rose-300 border-rose-500/60",
        Forge: "bg-orange-950 text-orange-300 border-orange-500/60",
        Loot: "bg-purple-950 text-purple-300 border-purple-500/60",
        Escape: "bg-indigo-950 text-indigo-300 border-indigo-500/60",
        Progression: "bg-sky-950 text-sky-300 border-sky-500/60",
        Vitality: "bg-rose-950 text-rose-200 border-rose-500/60",
        Recovery: "bg-emerald-950 text-emerald-300 border-emerald-500/60",
        Defense: "bg-sky-950 text-sky-200 border-sky-500/60"
      };
      tip.innerHTML = `
        <div class="flex items-center justify-between gap-2 border-b border-teal-700/40 pb-1.5">
          <span class="font-display text-sm font-bold text-teal-200">${sk.icon || "🎯"} ${sk.name}</span>
          ${sk.category ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-stone-900 border border-teal-700/50 text-teal-300 uppercase font-bold">${sk.category}</span>` : ""}
        </div>
        ${sk.checkDesc ? `<div class="p-2 rounded-lg bg-stone-900/90 border border-stone-800 text-[11px] text-stone-300 leading-snug"><span class="font-bold text-amber-300">Skill Checks:</span> ${sk.checkDesc}</div>` : ""}
        ${perks.length ? `
          <div class="space-y-1.5">
            <div class="text-[9px] uppercase tracking-wider text-teal-300/85 font-bold">Gameplay Benefits</div>
            ${perks.map(p => `
              <div class="p-1.5 rounded-lg bg-stone-900/80 border border-stone-800 flex items-start gap-1.5">
                <span class="px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase shrink-0 ${tagColors[p.tag] || "bg-stone-900 text-stone-300 border-stone-700"}">${p.tag}</span>
                <span class="text-[11px] text-stone-200 leading-snug">${p.text}</span>
              </div>
            `).join("")}
          </div>
        ` : `<div class="text-[11px] text-stone-300">${sk.desc || ""}</div>`}
      `;
      tip.classList.remove("hidden");
      positionSubclassTooltip(evt);
    }

    function showSpellTooltip(sp, evt) {
      const tip = document.getElementById("subclass-tooltip");
      if (!tip || !sp) return;
      setCreationTooltipAccent(tip, "spell");
      const summary = window.OAKHAVEN?.CombatVFX?.getSpellSummary?.(sp);
      const badges = summary
        ? [
            `<span class="px-1.5 py-0.5 rounded border text-[9px] font-bold ${summary.targetCls}">${summary.targetLabel}</span>`,
            `<span class="px-1.5 py-0.5 rounded border border-stone-700 bg-stone-900 text-stone-300 text-[9px]">${summary.rangeLabel}</span>`,
            `<span class="px-1.5 py-0.5 rounded border border-amber-700/50 bg-amber-950/60 text-amber-200 text-[9px]">${summary.actionLabel}</span>`,
            ...summary.formulaTags.concat(summary.effectTags).slice(0, 4).map(t => `<span class="px-1.5 py-0.5 rounded border border-sky-700/40 bg-sky-950/60 text-sky-200 text-[9px]">${t}</span>`)
          ]
        : [];
      tip.innerHTML = `
        <div class="flex items-center justify-between gap-2 border-b border-sky-700/40 pb-1.5">
          <span class="font-display text-sm font-bold text-sky-200">${sp.icon || "✨"} ${sp.name}</span>
          <span class="text-[10px] px-1.5 py-0.5 rounded bg-sky-950 border border-sky-500/60 text-sky-200 font-bold shrink-0">${sp.mp || 1} MP</span>
        </div>
        ${badges.length ? `<div class="flex flex-wrap gap-1">${badges.join("")}</div>` : ""}
        <div class="p-2 rounded-lg bg-stone-900/90 border border-stone-800 text-[11px] text-stone-200 leading-snug">${sp.desc || ""}</div>
      `;
      tip.classList.remove("hidden");
      positionSubclassTooltip(evt);
    }

    function showAbilityTooltip(ab, evt) {
      const tip = document.getElementById("subclass-tooltip");
      if (!tip || !ab) return;
      setCreationTooltipAccent(tip, "ability");
      const summary = window.OAKHAVEN?.CombatVFX?.getAbilitySummary?.(ab);
      const badges = summary
        ? [
            `<span class="px-1.5 py-0.5 rounded border text-[9px] font-bold ${summary.targetCls}">${summary.targetLabel}</span>`,
            `<span class="px-1.5 py-0.5 rounded border border-stone-700 bg-stone-900 text-stone-300 text-[9px]">${summary.rangeLabel}</span>`,
            `<span class="px-1.5 py-0.5 rounded border border-amber-700/50 bg-amber-950/60 text-amber-200 text-[9px]">${summary.actionLabel}</span>`,
            `<span class="px-1.5 py-0.5 rounded border border-orange-700/50 bg-orange-950/60 text-orange-200 text-[9px]">${summary.archetype}</span>`,
            ...summary.formulaTags.concat(summary.effectTags).slice(0, 4).map(t => `<span class="px-1.5 py-0.5 rounded border border-rose-700/40 bg-rose-950/60 text-rose-200 text-[9px]">${t}</span>`)
          ]
        : [];
      tip.innerHTML = `
        <div class="flex items-center justify-between gap-2 border-b border-orange-700/40 pb-1.5">
          <span class="font-display text-sm font-bold text-orange-200">${ab.icon || "💥"} ${ab.name}</span>
          <span class="text-[10px] px-1.5 py-0.5 rounded bg-orange-950 border border-orange-500/60 text-orange-200 font-bold shrink-0">⏳ ${ab.cooldown || 3}t CD • 0 MP</span>
        </div>
        ${badges.length ? `<div class="flex flex-wrap gap-1">${badges.join("")}</div>` : ""}
        <div class="p-2 rounded-lg bg-stone-900/90 border border-stone-800 text-[11px] text-stone-200 leading-snug">${ab.desc || ""}</div>
      `;
      tip.classList.remove("hidden");
      positionSubclassTooltip(evt);
    }

    function showSubclassTooltip(sc, evt) {
      const tip = document.getElementById("subclass-tooltip");
      if (!tip || !sc) return;
      setCreationTooltipAccent(tip, "subclass");
      const abilities = Array.isArray(sc.abilities) ? sc.abilities : [];
      const lvlBadgeCls = (lv) => lv === 1
        ? "bg-emerald-950 text-emerald-300 border-emerald-500/60"
        : lv === 5
          ? "bg-sky-950 text-sky-300 border-sky-500/60"
          : "bg-amber-950 text-amber-300 border-amber-500/60";
      tip.innerHTML = `
        <div class="flex items-center justify-between gap-2 border-b border-purple-700/40 pb-1.5">
          <span class="font-display text-sm font-bold text-purple-200">${sc.name}</span>
          ${sc.source ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700 text-stone-400 uppercase">${sc.source}</span>` : ""}
        </div>
        <div class="space-y-2">
          ${abilities.map(ab => `
            <div class="p-2 rounded-lg bg-stone-900/90 border border-stone-800">
              <div class="flex items-center justify-between gap-1.5 mb-0.5">
                <span class="font-bold text-amber-200">${ab.icon || "✨"} ${ab.name}</span>
                <span class="px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase shrink-0 ${lvlBadgeCls(ab.level)}">Lv. ${ab.level}</span>
              </div>
              <div class="text-[11px] text-stone-300 leading-snug">${ab.desc}</div>
            </div>
          `).join("")}
        </div>
      `;
      tip.classList.remove("hidden");
      positionSubclassTooltip(evt);
    }

    function showRaceTooltip(race, evt) {
      const tip = document.getElementById("subclass-tooltip");
      if (!tip || !race) return;
      setCreationTooltipAccent(tip, "race");
      const rp = race.passives || {};
      const raceHay = `${race.id || ""} ${race.name || ""}`.toLowerCase();
      let spd = 30;
      if (/dwarf|gnome|halfling|kobold|derro/.test(raceHay)) spd = 25;
      if (/elf|centaur|tabaxi|catfolk|satyr/.test(raceHay)) spd = 35;
      spd += (rp.bonusSpeedFt || 0);

      const statPills = [];
      if (race.statBonuses) {
        const statMeta = {
          might: ["💪", "Might", "bg-rose-950/75 text-rose-200 border-rose-700/50"],
          agility: ["🏃", "Agility", "bg-emerald-950/75 text-emerald-200 border-emerald-700/50"],
          arcana: ["🔮", "Arcana", "bg-sky-950/75 text-sky-200 border-sky-700/50"],
          spirit: ["🌟", "Spirit", "bg-amber-950/75 text-amber-200 border-amber-700/50"],
          luck: ["🍀", "Luck", "bg-purple-950/75 text-purple-200 border-purple-700/50"]
        };
        Object.entries(race.statBonuses).forEach(([k, v]) => {
          if (!v) return;
          const m = statMeta[k] || ["✨", k.charAt(0).toUpperCase() + k.slice(1), "bg-stone-900 text-stone-200 border-stone-700"];
          statPills.push({ lbl: `${m[0]} ${v > 0 ? "+" : ""}${v} ${m[1]}`, cls: m[2] });
        });
      }
      if (race.bonusHp) statPills.push({ lbl: `❤️ ${race.bonusHp > 0 ? "+" : ""}${race.bonusHp} Max HP`, cls: "bg-emerald-950/80 text-emerald-200 border-emerald-600/50" });
      if (race.bonusMp) statPills.push({ lbl: `🔷 ${race.bonusMp > 0 ? "+" : ""}${race.bonusMp} Max MP`, cls: "bg-indigo-950/80 text-indigo-200 border-indigo-600/50" });
      if (race.bonusAc) statPills.push({ lbl: `🛡️ +${race.bonusAc} AC`, cls: "bg-sky-950/80 text-sky-200 border-sky-600/50" });
      if (race.bonusGold) statPills.push({ lbl: `🪙 +${race.bonusGold} Starting Gold`, cls: "bg-amber-950/80 text-amber-200 border-amber-600/50" });

      const passivePills = [];
      if (rp.dmgReduce) passivePills.push(`🛡️ -${rp.dmgReduce} DMG Taken`);
      if (rp.hpRegen) passivePills.push(`❤️ +${rp.hpRegen} HP/turn`);
      if (rp.mpRegen) passivePills.push(`🔷 +${rp.mpRegen} MP/turn`);
      if (rp.lifesteal) passivePills.push(`🩸 +${rp.lifesteal} Drain`);
      if (rp.bonusAtk) passivePills.push(`⚔️ +${rp.bonusAtk} Attack`);
      if (rp.spellDmgBonus) passivePills.push(`🔮 +${rp.spellDmgBonus} Spell DMG`);
      if (rp.healBonus) passivePills.push(`💚 +${rp.healBonus} Healing`);
      if (rp.thornsDmg) passivePills.push(`🌵 ${rp.thornsDmg} Thorns`);
      if (rp.critRange && rp.critRange < 12) passivePills.push(`🎯 Crit on ${rp.critRange}+`);
      if (rp.bossDmgBonus) passivePills.push(`👑 +${rp.bossDmgBonus} vs Bosses`);
      if (rp.undeadDmgBonus) passivePills.push(`💀 +${rp.undeadDmgBonus} vs Undead`);
      if (rp.bombDmgBonus) passivePills.push(`💣 +${rp.bombDmgBonus} Bomb DMG`);
      if (rp.goldFindPct) passivePills.push(`🪙 +${rp.goldFindPct}% Gold`);
      if (rp.bonusSpeedFt) passivePills.push(`🦶 +${rp.bonusSpeedFt}ft Speed`);
      if (rp.skillBonus && typeof rp.skillBonus === "object") {
        Object.entries(rp.skillBonus).forEach(([sk, val]) => {
          if (val) passivePills.push(`🎲 +${val} ${sk}`);
        });
      }

      const traitText = String(race.trait || "");
      const colonIdx = traitText.indexOf(":");
      const traitHtml = colonIdx > 0
        ? `<span class="font-bold text-emerald-300">${traitText.slice(0, colonIdx)}:</span> ${traitText.slice(colonIdx + 1).trim()}`
        : traitText;
      const rawDesc = String(race.desc || "");
      const lorePart = rawDesc.includes("•") ? rawDesc.split("•").slice(1).join("•").trim() : rawDesc;

      tip.innerHTML = `
        <div class="flex items-center justify-between gap-2 border-b border-emerald-700/40 pb-1.5">
          <span class="font-display text-sm font-bold text-emerald-200">${race.icon || "🧬"} ${race.name}</span>
          <span class="text-[10px] px-1.5 py-0.5 rounded bg-stone-900 border border-emerald-700/50 text-emerald-300 font-semibold shrink-0">🦶 ${spd}ft</span>
        </div>
        ${statPills.length ? `
          <div class="flex flex-wrap gap-1">
            ${statPills.map(p => `<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${p.cls}">${p.lbl}</span>`).join("")}
          </div>
        ` : ""}
        ${traitText || lorePart ? `
          <div class="p-2 rounded-lg bg-stone-900/90 border border-stone-800 space-y-1">
            ${traitText ? `<div class="text-[11px] text-stone-200 leading-snug">${traitHtml}</div>` : ""}
            ${lorePart ? `<div class="text-[10px] text-stone-400 leading-snug">${lorePart}</div>` : ""}
          </div>
        ` : ""}
        ${passivePills.length ? `
          <div class="space-y-1">
            <div class="text-[9px] uppercase tracking-wider text-emerald-300/80 font-bold">Racial Passives</div>
            <div class="flex flex-wrap gap-1">
              ${passivePills.map(lbl => `<span class="px-1.5 py-0.5 rounded border bg-emerald-950/60 border-emerald-700/50 text-emerald-200 text-[10px] font-semibold">${lbl}</span>`).join("")}
            </div>
          </div>
        ` : ""}
      `;
      tip.classList.remove("hidden");
      positionSubclassTooltip(evt);
    }

    function showClassTooltip(cls, evt) {
      const tip = document.getElementById("subclass-tooltip");
      if (!tip || !cls) return;
      setCreationTooltipAccent(tip, "class");
      const selRaceId = creation.raceId || "human";
      const tokenSrc = `images/tokens/${selRaceId}_${cls.id}.png`;
      const fallbackSrc = `images/tokens/classes/${cls.id}.png`;
      const subCount = SUBCLASSES.filter(sc => sc.classId === cls.id).length;
      const sig = cls.signatureAbility;

      const pills = [];
      if (cls.bonusHp) {
        const hpCls = cls.bonusHp > 0
          ? "bg-emerald-950/80 text-emerald-200 border-emerald-600/50"
          : "bg-rose-950/80 text-rose-200 border-rose-600/50";
        pills.push({ lbl: `❤️ ${cls.bonusHp > 0 ? "+" : ""}${cls.bonusHp} Max HP`, cls: hpCls });
      }
      if (cls.bonusMp) pills.push({ lbl: `🔷 +${cls.bonusMp} Max MP`, cls: "bg-indigo-950/80 text-indigo-200 border-indigo-600/50" });
      if (cls.bonusAtk) pills.push({ lbl: `⚔️ +${cls.bonusAtk} Attack`, cls: "bg-rose-950/80 text-rose-200 border-rose-600/50" });
      if (cls.bonusLuck) pills.push({ lbl: `🍀 +${cls.bonusLuck} Luck`, cls: "bg-purple-950/80 text-purple-200 border-purple-600/50" });
      if (cls.mpRegen) pills.push({ lbl: `🔷 +1 MP/turn & +1 MP/choice`, cls: "bg-sky-950/80 text-sky-200 border-sky-600/50" });
      if (/monk|barbarian|ranger/i.test(`${cls.id || ""} ${cls.name || ""}`)) {
        pills.push({ lbl: `🦶 +5ft Speed`, cls: "bg-emerald-950/80 text-emerald-200 border-emerald-600/50" });
      }

      const gearNames = cls.gear
        ? Object.values(cls.gear).filter(Boolean).map(id => ITEMS_DB[id]?.name || id)
        : [];
      const skillList = Array.isArray(cls.skills) ? cls.skills : [];
      const spellList = Array.isArray(cls.spells) ? cls.spells : [];

      tip.innerHTML = `
        <div class="flex items-center justify-between gap-2 border-b border-amber-700/40 pb-1.5">
          <div class="flex items-center gap-2 min-w-0">
            <img src="${tokenSrc}" onerror="this.onerror=null;this.src='${fallbackSrc}'" alt="${cls.name}" class="w-7 h-7 rounded-full object-cover border border-amber-500/60 shrink-0" />
            <span class="font-display text-sm font-bold text-amber-200 truncate">${cls.name}</span>
          </div>
          <span class="text-[9px] px-1.5 py-0.5 rounded bg-stone-900 border border-purple-700/50 text-purple-300 font-bold uppercase shrink-0">${subCount} Subclass${subCount === 1 ? "" : "es"}</span>
        </div>
        ${pills.length ? `
          <div class="flex flex-wrap gap-1">
            ${pills.map(p => `<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${p.cls}">${p.lbl}</span>`).join("")}
          </div>
        ` : ""}
        ${cls.desc ? `<div class="text-[11px] text-stone-300 leading-snug">${cls.desc}</div>` : ""}
        ${sig ? `
          <div class="p-2 rounded-lg bg-stone-900/90 border border-amber-700/40">
            <div class="flex items-center justify-between gap-1.5 mb-0.5">
              <span class="font-bold text-amber-200">${sig.icon || "✨"} ${sig.name}</span>
              <div class="flex items-center gap-1 shrink-0">
                ${sig.freeAction ? `<span class="px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase bg-sky-950 text-sky-300 border-sky-500/60">Free Action</span>` : ""}
                <span class="px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase bg-amber-950 text-amber-300 border-amber-500/60">1/Quest</span>
              </div>
            </div>
            <div class="text-[11px] text-stone-300 leading-snug">${sig.desc}</div>
          </div>
        ` : ""}
        ${(gearNames.length || skillList.length || spellList.length) ? `
          <div class="p-2 rounded-lg bg-stone-900/80 border border-stone-800 space-y-1 text-[10px]">
            ${gearNames.length ? `<div><span class="text-stone-400 font-semibold">Starting Gear:</span> <span class="text-stone-200">${gearNames.join(", ")}</span></div>` : ""}
            ${skillList.length ? `<div><span class="text-stone-400 font-semibold">Skills:</span> <span class="text-emerald-300">${skillList.join(", ")}</span></div>` : ""}
            ${spellList.length ? `<div><span class="text-stone-400 font-semibold">Spells:</span> <span class="text-sky-300">${spellList.join(", ")}</span></div>` : ""}
          </div>
        ` : ""}
      `;
      tip.classList.remove("hidden");
      positionSubclassTooltip(evt);
    }

    function positionSubclassTooltip(evt) {
      const tip = document.getElementById("subclass-tooltip");
      if (!tip || tip.classList.contains("hidden") || !evt) return;
      const pad = 14;
      const w = tip.offsetWidth || 320;
      const h = tip.offsetHeight || 220;
      let x = (evt.clientX || 0) + pad;
      let y = (evt.clientY || 0) + pad;
      if (x + w > window.innerWidth - 10) x = Math.max(10, (evt.clientX || 0) - w - pad);
      if (y + h > window.innerHeight - 10) y = Math.max(10, window.innerHeight - h - 10);
      x = Math.max(10, x);
      y = Math.max(10, y);
      tip.style.left = `${x}px`;
      tip.style.top = `${y}px`;
    }

    function hideSubclassTooltip() {
      const tip = document.getElementById("subclass-tooltip");
      if (tip) tip.classList.add("hidden");
    }

    // ---- Floating Item Inspector Tooltip (Hover + Tap) ----
    let itemTooltipPinnedId = null;

    const ITEM_TYPE_META = {
      weapon:       { label: "Weapon",           icon: "⚔️" },
      armor:        { label: "Armor",            icon: "🛡️" },
      offhand:      { label: "Off-Hand",         icon: "🔰" },
      accessory:    { label: "Ring / Amulet",    icon: "💍" },
      cloak:        { label: "Cloak / Boots",    icon: "🧥" },
      consumable:   { label: "Consumable",       icon: "🧪" },
      bomb:         { label: "Throwable / Bomb", icon: "💣" },
      material:     { label: "Crafting Material",icon: "⚒️" },
      schematic:      { label: "Forge Schematic",  icon: "📜" },
      spell_scroll:   { label: "Spell Scroll",     icon: "✨" },
      ability_manual: { label: "Combat Manual",    icon: "📕" },
      valuable:       { label: "Valuable",         icon: "💎" }
    };

    function collectItemStatPills(item) {
      const stats = [];
      if (!item) return stats;
      if (item.atk)          stats.push({ lbl: `⚔️ ${item.atk > 0 ? "+" : ""}${item.atk} Attack`, cls: "bg-rose-950/80 text-rose-200 border-rose-600/50" });
      if (item.ac)           stats.push({ lbl: `🛡️ ${item.ac > 0 ? "+" : ""}${item.ac} AC`, cls: "bg-sky-950/80 text-sky-200 border-sky-600/50" });
      if (item.might)        stats.push({ lbl: `💪 +${item.might} Might`, cls: "bg-rose-950/70 text-rose-200 border-rose-700/40" });
      if (item.agility)      stats.push({ lbl: `🏃 +${item.agility} Agility`, cls: "bg-emerald-950/70 text-emerald-200 border-emerald-700/40" });
      if (item.arcana)       stats.push({ lbl: `🔮 +${item.arcana} Arcana`, cls: "bg-sky-950/70 text-sky-200 border-sky-700/40" });
      if (item.spirit)       stats.push({ lbl: `🌟 +${item.spirit} Spirit`, cls: "bg-amber-950/70 text-amber-200 border-amber-700/40" });
      if (item.luck)         stats.push({ lbl: `🍀 +${item.luck} Luck`, cls: "bg-purple-950/70 text-purple-200 border-purple-700/40" });
      if (item.maxHp)        stats.push({ lbl: `❤️ +${item.maxHp} Max HP`, cls: "bg-emerald-950/80 text-emerald-200 border-emerald-600/50" });
      if (item.maxMp)        stats.push({ lbl: `🔷 +${item.maxMp} Max MP`, cls: "bg-indigo-950/80 text-indigo-200 border-indigo-600/50" });
      if (item.healHp)       stats.push({ lbl: `💚 Restores +${item.healHp} HP`, cls: "bg-emerald-950/80 text-emerald-200 border-emerald-600/50" });
      if (item.healMp)       stats.push({ lbl: `💧 Restores +${item.healMp} MP`, cls: "bg-sky-950/80 text-sky-200 border-sky-600/50" });
      if (item.dmgDice)      stats.push({ lbl: `💥 ${item.dmgDice} Damage`, cls: "bg-orange-950/80 text-orange-200 border-orange-600/50" });
      else if (item.dmg)     stats.push({ lbl: `💥 ${item.dmg} Damage`, cls: "bg-orange-950/80 text-orange-200 border-orange-600/50" });
      return stats;
    }

    function collectItemPassivePills(item) {
      const passivePills = [];
      if (!item || !item.passives) return passivePills;
      const p = item.passives;
      if (p.critRange && p.critRange < 12) passivePills.push(`🎯 Crit on ${p.critRange}+`);
      if (p.lifesteal) passivePills.push(`🩸 +${p.lifesteal} HP Drain on Hit`);
      if (p.thornsDmg) passivePills.push(`🌵 ${p.thornsDmg} Thorns Retaliation`);
      if (p.spellDmgBonus) passivePills.push(`✨ +${p.spellDmgBonus} Spell DMG`);
      if (p.spellCostReduce) passivePills.push(`🔷 -${p.spellCostReduce} Spell MP Cost`);
      if (p.healBonus) passivePills.push(`💚 +${p.healBonus} Healing Bonus`);
      if (p.undeadDmgBonus) passivePills.push(`☀️ +${p.undeadDmgBonus} DMG vs Undead`);
      if (p.bossDmgBonus) passivePills.push(`💀 +${p.bossDmgBonus} DMG vs Bosses`);
      if (p.goldFindPct) passivePills.push(`🪙 +${p.goldFindPct}% Gold Find`);
      if (p.bombDmgBonus) passivePills.push(`💣 +${p.bombDmgBonus} Bomb/Torch DMG`);
      if (p.dmgReduce) passivePills.push(`🛡️ -${p.dmgReduce} Damage Taken`);
      if (p.mpRegen) passivePills.push(`🔷 +${typeof p.mpRegen === "number" ? p.mpRegen : 1} MP/Turn`);
      if (p.skillBonus) {
        Object.entries(p.skillBonus).forEach(([sk, v]) => {
          if (v) passivePills.push(`🎲 +${v} ${sk}`);
        });
      }
      return passivePills;
    }

    function renderItemActiveAbilityBox(ab) {
      if (!ab) return "";
      return `
        <div class="p-2 rounded-lg bg-teal-950/50 border border-teal-500/50 space-y-0.5">
          <div class="flex items-center justify-between gap-1.5">
            <span class="font-bold text-teal-200">${ab.icon || "⚡"} ${ab.name}</span>
            <span class="px-1.5 py-0.5 rounded bg-teal-900/80 text-teal-200 text-[9px] font-bold uppercase shrink-0">
              ${ab.charges ? `${ab.charges}/Quest` : ""}${ab.charges && ab.mp ? " • " : ""}${ab.mp ? `${ab.mp} MP` : (!ab.charges ? "Active" : "")}
            </span>
          </div>
          <div class="text-[10px] text-teal-100/90 leading-snug">${ab.desc}</div>
        </div>`;
    }

    function getItemArtSrc(it) {
      if (!it) return null;
      const itemArtMap = window.OAKHAVEN_ITEM_IMAGES || {};
      return it.img || it.image || it.art || itemArtMap[it.id] || (it.unlocksRecipe ? itemArtMap[it.unlocksRecipe] : null) || null;
    }

    function renderItemThumbHtml(itemOrId, sizeCls = "w-11 h-11", iconCls = "text-lg") {
      const it = typeof itemOrId === "string" ? ITEMS_DB[itemOrId] : itemOrId;
      if (!it) return "";
      const meta = ITEM_TYPE_META[it.type] || { label: (it.type || "Item"), icon: "🎒" };
      const imgSrc = getItemArtSrc(it);
      if (imgSrc) {
        return `<img src="${imgSrc}" alt="${it.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" class="${sizeCls} rounded-lg object-cover border border-amber-500/60 shadow shrink-0 bg-stone-900" /><div style="display:none" class="${sizeCls} rounded-lg bg-stone-900 border border-amber-700/50 items-center justify-center ${iconCls} shrink-0">${meta.icon}</div>`;
      }
      return `<div class="${sizeCls} rounded-lg bg-stone-900 border border-amber-700/50 flex items-center justify-center ${iconCls} shrink-0">${meta.icon}</div>`;
    }

    const EQUIP_COMPARE_SLOTS = ["weapon", "armor", "offhand", "accessory", "cloak"];

    function getCompareEquippedItem(it, opts = {}) {
      if (!it || !EQUIP_COMPARE_SLOTS.includes(it.type)) return null;
      if (!state || !state.equipment) return null;
      if ((opts.slotLabel || "").startsWith("Equipped")) return null;
      const eqId = state.equipment[it.type];
      if (!eqId || !ITEMS_DB[eqId]) return null;
      return ITEMS_DB[eqId];
    }

    function buildStatDeltaStripHtml(newItem, eqItem) {
      if (!newItem || !eqItem) return "";
      const keys = [
        ["atk",     "Attack", "⚔️"],
        ["ac",      "AC",     "🛡️"],
        ["might",   "Might",  "💪"],
        ["agility", "Agility","🏃"],
        ["arcana",  "Arcana", "🔮"],
        ["spirit",  "Spirit", "🌟"],
        ["luck",    "Luck",   "🍀"],
        ["maxHp",   "Max HP", "❤️"],
        ["maxMp",   "Max MP", "🔷"]
      ];
      const diffs = [];
      for (const [k, lbl, icon] of keys) {
        const diff = (Number(newItem[k]) || 0) - (Number(eqItem[k]) || 0);
        if (diff > 0) {
          diffs.push(`<span class="px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/60 text-emerald-300 text-[10px] font-bold">▲ +${diff} ${lbl}</span>`);
        } else if (diff < 0) {
          diffs.push(`<span class="px-1.5 py-0.5 rounded bg-rose-950/90 border border-rose-500/60 text-rose-300 text-[10px] font-bold">▼ ${diff} ${lbl}</span>`);
        }
      }
      if (!diffs.length) {
        return `<div class="px-2 py-1 rounded-lg bg-stone-900/80 border border-stone-700/60 text-[10px] text-stone-400">⚖️ Same base stats as equipped item (compare passives &amp; abilities →)</div>`;
      }
      return `
        <div class="p-2 rounded-lg bg-stone-900/80 border border-amber-700/40 space-y-1">
          <div class="text-[9px] font-bold uppercase tracking-wider text-amber-300/90">⚖️ Stat Change vs. Equipped</div>
          <div class="flex flex-wrap gap-1">${diffs.join("")}</div>
        </div>`;
    }

    function buildSingleItemCardHtml(it, opts = {}) {
      const meta = ITEM_TYPE_META[it.type] || { label: (it.type || "Item"), icon: "🎒" };
      const imgSrc = getItemArtSrc(it);
      const qty = opts.qty || 1;
      const rarityHtml = typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(it.rarity || "common") : "";

      const stats = collectItemStatPills(it);
      if (it.unlocksSpell) stats.push({ lbl: `✨ Teaches: ${it.unlocksSpell}`, cls: "bg-sky-950/80 text-sky-200 border-sky-500/50" });
      if (it.unlocksRecipe) {
        const rName = ITEMS_DB[it.unlocksRecipe]?.name || it.unlocksRecipe;
        stats.push({ lbl: `📜 Unlocks: ${rName}`, cls: "bg-purple-950/80 text-purple-200 border-purple-500/50" });
      }

      const pictureHtml = imgSrc
        ? `<img src="${imgSrc}" alt="${it.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" class="w-14 h-14 rounded-lg object-cover border border-amber-500/60 shadow shrink-0" /><div style="display:none" class="w-11 h-11 rounded-lg bg-stone-900 border border-amber-700/50 items-center justify-center text-xl shrink-0">${meta.icon}</div>`
        : `<div class="w-11 h-11 rounded-lg bg-stone-900 border border-amber-700/50 flex items-center justify-center text-xl shrink-0">${meta.icon}</div>`;

      const priceLine = opts.price != null
        ? `<span>Shop Price: <strong class="text-amber-300">🪙 ${opts.price} GP</strong></span>`
        : `<span>Sell Value: <strong class="text-amber-300">🪙 ${it.value || 0} GP</strong>${qty > 1 ? ` <span class="text-stone-400">(${(it.value || 0) * qty} GP stack)</span>` : ""}</span>`;

      const passivePills = collectItemPassivePills(it);
      const activeBoxHtml = renderItemActiveAbilityBox(it.activeAbility);

      // Detailed Spell Preview for Spell Scrolls
      let spellPreviewHtml = "";
      if (it.unlocksSpell) {
        const sp = SPELLS_LIST.find(s => s.name === it.unlocksSpell);
        if (sp) {
          const alreadyKnown = !!(state && Array.isArray(state.spells) && state.spells.includes(sp.name));
          const summary = window.OAKHAVEN?.CombatVFX?.getSpellSummary?.(sp);
          const spTags = [];
          if (summary) {
            spTags.push({ txt: summary.targetLabel, cls: summary.targetCls });
            spTags.push({ txt: summary.rangeLabel, cls: "bg-stone-900/80 border-stone-600/50 text-stone-200" });
            spTags.push({ txt: summary.actionLabel, cls: "bg-amber-950/80 border-amber-600/50 text-amber-200" });
            summary.formulaTags.forEach(t => spTags.push({ txt: t, cls: "bg-sky-900/60 border-sky-600/40 text-sky-100" }));
            summary.effectTags.forEach(t => spTags.push({ txt: t, cls: "bg-sky-900/60 border-sky-600/40 text-sky-100" }));
          } else {
            const fmtDice = d => typeof d === "string" ? d : (d && d.count && d.sides ? `${d.count}d${d.sides}` : "");
            if (sp.dmgDice) spTags.push({ txt: `💥 ${fmtDice(sp.dmgDice)}`, cls: "bg-sky-900/60 border-sky-600/40 text-sky-100" });
            if (sp.healDice) spTags.push({ txt: `💚 Heal ${fmtDice(sp.healDice)}`, cls: "bg-sky-900/60 border-sky-600/40 text-sky-100" });
          }
          spellPreviewHtml = `
            <div class="p-2.5 rounded-lg bg-sky-950/60 border border-sky-500/50 space-y-1.5">
              <div class="flex items-center justify-between gap-1.5">
                <span class="font-display text-xs font-bold text-sky-200">${sp.icon || "✨"} ${sp.name}</span>
                <div class="flex items-center gap-1 shrink-0">
                  <span class="px-1.5 py-0.5 rounded bg-indigo-900/80 text-indigo-200 text-[9px] font-bold uppercase">🔷 ${sp.mp} MP</span>
                  ${alreadyKnown ? `<span class="px-1.5 py-0.5 rounded bg-emerald-900/80 text-emerald-200 text-[9px] font-bold uppercase">✓ Known</span>` : ""}
                </div>
              </div>
              ${spTags.length ? `<div class="flex flex-wrap gap-1">${spTags.map(t => `<span class="px-1.5 py-0.5 rounded border text-[9px] font-semibold ${t.cls}">${t.txt}</span>`).join("")}</div>` : ""}
              ${sp.desc ? `<div class="text-[10px] text-sky-100/90 leading-snug">${sp.desc}</div>` : ""}
            </div>`;
        }
      }
      if (!spellPreviewHtml && it.unlocksAbility) {
        const ab = ABILITIES_LIST.find(x => x.name === it.unlocksAbility);
        if (ab) {
          const alreadyKnown = !!(state && Array.isArray(state.abilities) && state.abilities.includes(ab.name));
          const summary = window.OAKHAVEN?.CombatVFX?.getAbilitySummary?.(ab);
          const abTags = [];
          if (summary) {
            abTags.push({ txt: summary.targetLabel, cls: summary.targetCls });
            abTags.push({ txt: summary.rangeLabel, cls: "bg-stone-900/80 border-stone-600/50 text-stone-200" });
            abTags.push({ txt: summary.actionLabel, cls: "bg-amber-950/80 border-amber-600/50 text-amber-200" });
            summary.formulaTags.forEach(t => abTags.push({ txt: t, cls: "bg-orange-900/60 border-orange-600/40 text-orange-100" }));
            summary.effectTags.forEach(t => abTags.push({ txt: t, cls: "bg-rose-900/60 border-rose-600/40 text-rose-100" }));
          }
          spellPreviewHtml = `
            <div class="p-2.5 rounded-lg bg-orange-950/60 border border-orange-500/50 space-y-1.5">
              <div class="flex items-center justify-between gap-1.5">
                <span class="font-display text-xs font-bold text-orange-200">${ab.icon || "💥"} ${ab.name}</span>
                <div class="flex items-center gap-1 shrink-0">
                  <span class="px-1.5 py-0.5 rounded bg-orange-900/80 text-orange-200 text-[9px] font-bold uppercase">⏳ ${ab.cooldown || 3}t CD</span>
                  ${alreadyKnown ? `<span class="px-1.5 py-0.5 rounded bg-emerald-900/80 text-emerald-200 text-[9px] font-bold uppercase">✓ Known</span>` : ""}
                </div>
              </div>
              ${abTags.length ? `<div class="flex flex-wrap gap-1">${abTags.map(t => `<span class="px-1.5 py-0.5 rounded border text-[9px] font-semibold ${t.cls}">${t.txt}</span>`).join("")}</div>` : ""}
              ${ab.desc ? `<div class="text-[10px] text-orange-100/90 leading-snug">${ab.desc}</div>` : ""}
            </div>`;
        }
      }

      // Detailed Crafted Item Preview for Forge Schematics
      let recipePreviewHtml = "";
      if (it.unlocksRecipe && ITEMS_DB[it.unlocksRecipe]) {
        const target = ITEMS_DB[it.unlocksRecipe];
        const tMeta = ITEM_TYPE_META[target.type] || { label: (target.type || "Item"), icon: "⚒️" };
        const tRarity = typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(target.rarity || "common") : "";
        const tStats = collectItemStatPills(target);
        const tPassives = collectItemPassivePills(target);
        const tActive = renderItemActiveAbilityBox(target.activeAbility);
        const alreadyUnlocked = !!(state && Array.isArray(state.unlockedRecipes) && state.unlockedRecipes.includes(it.unlocksRecipe));
        const recipe = Array.isArray(CRAFT_RECIPES) ? CRAFT_RECIPES.find(r => r.result === it.unlocksRecipe) : null;
        let craftCostLine = "";
        if (recipe) {
          const matParts = Object.entries(recipe.mats || {}).map(([mId, cnt]) => `${cnt}× ${ITEMS_DB[mId]?.name || mId}`);
          craftCostLine = `<div class="text-[9px] text-amber-200/90 pt-1 border-t border-purple-700/40">⚒️ Forge Cost: <strong>${recipe.gold || 0} GP</strong>${matParts.length ? ` • ${matParts.join(", ")}` : ""}</div>`;
        }
        recipePreviewHtml = `
          <div class="p-2.5 rounded-lg bg-purple-950/50 border border-purple-500/50 space-y-1.5">
            <div class="flex items-center justify-between gap-1.5">
              <span class="font-display text-xs font-bold text-amber-200">${tMeta.icon} ${target.name}</span>
              <div class="flex items-center gap-1 shrink-0">
                ${tRarity}
                ${alreadyUnlocked ? `<span class="px-1.5 py-0.5 rounded bg-emerald-900/80 text-emerald-200 text-[9px] font-bold uppercase">✓ Unlocked</span>` : ""}
              </div>
            </div>
            <div class="text-[9px] uppercase tracking-wider text-purple-300/90 font-semibold">${tMeta.label} • Crafted Result</div>
            ${tStats.length ? `<div class="flex flex-wrap gap-1">${tStats.map(s => `<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${s.cls}">${s.lbl}</span>`).join("")}</div>` : ""}
            ${tPassives.length ? `<div class="flex flex-wrap gap-1">${tPassives.map(p => `<span class="px-1.5 py-0.5 rounded border bg-purple-900/70 border-purple-400/50 text-purple-100 text-[9px] font-semibold">${p}</span>`).join("")}</div>` : ""}
            ${tActive}
            ${target.desc ? `<div class="text-[10px] text-stone-200 leading-snug">${target.desc}</div>` : ""}
            ${craftCostLine}
          </div>`;
      }

      return `
        ${opts.headerBanner || ""}
        <div class="flex items-start gap-2.5 border-b border-amber-700/40 pb-2">
          ${pictureHtml}
          <div class="min-w-0 flex-1">
            <div class="flex items-start justify-between gap-1.5">
              <div class="font-display text-sm font-bold text-amber-200 leading-snug">${it.name}${qty > 1 ? ` <span class="text-amber-400 text-xs">x${qty}</span>` : ""}</div>
              ${opts.showClose ? `<button type="button" id="item-tip-close" class="text-stone-400 hover:text-amber-200 text-xs font-bold px-1 shrink-0" title="Close">✕</button>` : ""}
            </div>
            <div class="flex flex-wrap items-center gap-1.5 mt-1">
              <span class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">${meta.label}</span>
              ${rarityHtml}
              ${it.unique ? `<span class="px-1.5 py-0.5 rounded bg-amber-950/90 border border-amber-500/60 text-[9px] font-bold uppercase text-amber-300">Unique</span>` : ""}
            </div>
          </div>
        </div>
        ${stats.length ? `<div class="flex flex-wrap gap-1.5">${stats.map(s => `<span class="px-2 py-0.5 rounded border text-[11px] font-semibold ${s.cls}">${s.lbl}</span>`).join("")}</div>` : ""}
        ${passivePills.length ? `<div class="flex flex-wrap gap-1.5">${passivePills.map(p => `<span class="px-2 py-0.5 rounded border bg-purple-950/70 border-purple-500/50 text-purple-200 text-[10px] font-semibold">${p}</span>`).join("")}</div>` : ""}
        ${activeBoxHtml}
        ${opts.deltaHtml || ""}
        ${spellPreviewHtml}
        ${recipePreviewHtml}
        ${it.desc ? `<p class="text-[11px] text-stone-200 leading-relaxed">${it.desc}</p>` : ""}
        ${opts.emptySlotHint || ""}
        <div class="flex items-center justify-between gap-2 pt-1.5 border-t border-stone-800 text-[10px] text-stone-400">
          ${priceLine}
          ${opts.slotLabel ? `<span class="uppercase text-stone-500">${opts.slotLabel}</span>` : ""}
        </div>
      `;
    }

    function buildItemTooltipHtml(it, opts = {}) {
      const eqItem = getCompareEquippedItem(it, opts);
      if (eqItem) {
        const meta = ITEM_TYPE_META[it.type] || { label: (it.type || "Item"), icon: "🎒" };
        const leftBanner = `<div class="flex items-center justify-between gap-2 pb-1 mb-1 border-b border-amber-600/30"><span class="text-[10px] font-bold uppercase tracking-wider text-amber-300">🔍 Selected Item</span><span class="text-[9px] uppercase text-stone-400">${opts.slotLabel || meta.label}</span></div>`;
        const rightBanner = `<div class="flex items-center justify-between gap-2 pb-1 mb-1 border-b border-emerald-600/40"><span class="text-[10px] font-bold uppercase tracking-wider text-emerald-300">✓ Currently Wearing</span>${opts.pinned ? `<button type="button" id="item-tip-close" class="text-stone-400 hover:text-amber-200 text-xs font-bold px-1 shrink-0" title="Close">✕</button>` : `<span class="text-[9px] uppercase text-emerald-400/80">${meta.label}</span>`}</div>`;
        const deltaHtml = buildStatDeltaStripHtml(it, eqItem);
        const leftHtml = buildSingleItemCardHtml(it, { ...opts, headerBanner: leftBanner, deltaHtml, showClose: false });
        const rightHtml = buildSingleItemCardHtml(eqItem, { qty: 1, slotLabel: `Equipped (${meta.label})`, headerBanner: rightBanner, showClose: false });
        return `
          <div class="flex flex-col sm:flex-row gap-3 items-stretch">
            <div class="flex-1 min-w-0 space-y-2">${leftHtml}</div>
            <div class="flex-1 min-w-0 space-y-2 pt-2.5 sm:pt-0 sm:pl-3 border-t sm:border-t-0 sm:border-l border-emerald-600/40 bg-emerald-950/15 sm:rounded-r-lg">${rightHtml}</div>
          </div>`;
      }
      let emptySlotHint = "";
      if (EQUIP_COMPARE_SLOTS.includes(it.type) && state && state.equipment && !(opts.slotLabel || "").startsWith("Equipped")) {
        const meta = ITEM_TYPE_META[it.type] || { label: it.type };
        emptySlotHint = `<div class="px-2 py-1 rounded-lg bg-emerald-950/50 border border-emerald-600/40 text-[10px] text-emerald-300 font-semibold">✨ Your ${meta.label} slot is currently empty.</div>`;
      }
      return buildSingleItemCardHtml(it, { ...opts, showClose: !!opts.pinned, emptySlotHint });
    }

    function positionItemTooltip(evtOrRect) {
      const tip = document.getElementById("item-tooltip");
      if (!tip || tip.classList.contains("hidden") || !evtOrRect) return;
      const pad = 14;
      const w = tip.offsetWidth || 320;
      const h = tip.offsetHeight || 180;
      let x, y;
      if (typeof evtOrRect.clientX === "number") {
        x = evtOrRect.clientX + pad;
        y = evtOrRect.clientY + pad;
      } else if (typeof evtOrRect.right === "number") {
        x = evtOrRect.right + 10;
        y = evtOrRect.top;
        if (x + w > window.innerWidth - 10) x = evtOrRect.left - w - 10;
      } else {
        return;
      }
      if (x + w > window.innerWidth - 10) x = Math.max(10, (evtOrRect.clientX || window.innerWidth) - w - pad);
      if (x < 10) x = 10;
      if (y + h > window.innerHeight - 10) y = Math.max(10, window.innerHeight - h - 10);
      if (y < 10) y = 10;
      tip.style.left = `${x}px`;
      tip.style.top = `${y}px`;
    }

    function showItemTooltip(itemId, evtOrEl, opts = {}) {
      const tip = document.getElementById("item-tooltip");
      const it = ITEMS_DB[itemId];
      if (!tip || !it) return;
      const pinned = !!opts.pinned;
      const isComparing = !!getCompareEquippedItem(it, opts);
      tip.classList.toggle("pointer-events-none", !pinned);
      tip.classList.toggle("w-80", !isComparing);
      tip.classList.toggle("max-w-sm", !isComparing);
      tip.classList.toggle("w-[40rem]", isComparing);
      tip.classList.toggle("max-w-[calc(100vw-20px)]", isComparing);
      tip.classList.toggle("max-h-[calc(100vh-20px)]", pinned);
      tip.classList.toggle("overflow-y-auto", pinned);
      tip.innerHTML = buildItemTooltipHtml(it, opts);
      tip.classList.remove("hidden");
      const closeBtn = tip.querySelector("#item-tip-close");
      if (closeBtn) closeBtn.onclick = (e) => { e.stopPropagation(); hideItemTooltip(true); };
      if (evtOrEl && typeof evtOrEl.getBoundingClientRect === "function") {
        positionItemTooltip(evtOrEl.getBoundingClientRect());
      } else {
        positionItemTooltip(evtOrEl);
      }
    }

    function hideItemTooltip(force = false) {
      if (!force && itemTooltipPinnedId) return;
      itemTooltipPinnedId = null;
      const tip = document.getElementById("item-tooltip");
      if (tip) {
        tip.classList.add("hidden");
        tip.classList.add("pointer-events-none");
      }
    }

    function bindItemTooltip(el, itemId, opts = {}) {
      if (!el || !itemId || !ITEMS_DB[itemId]) return;
      el.classList.add("cursor-pointer", "hover:underline", "decoration-amber-400/60", "underline-offset-2");
      if (!el.getAttribute("title")) el.setAttribute("title", "Click to inspect item");
      el.addEventListener("dragstart", () => hideItemTooltip(true));
      el.addEventListener("click", (e) => {
        if (e.target && e.target.closest("button, a, input")) return;
        e.stopPropagation();
        const pinKey = `${itemId}:${opts.qty || 1}:${opts.price ?? ""}:${opts.slotLabel || ""}`;
        if (itemTooltipPinnedId === pinKey) {
          hideItemTooltip(true);
        } else {
          itemTooltipPinnedId = pinKey;
          showItemTooltip(itemId, el, { ...opts, pinned: true });
        }
      });
    }

    document.addEventListener("click", (e) => {
      const tip = document.getElementById("item-tooltip");
      if (!tip || tip.classList.contains("hidden")) return;
      if (tip.contains(e.target)) return;
      hideItemTooltip(true);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const tip = document.getElementById("item-tooltip");
        if (tip && !tip.classList.contains("hidden")) hideItemTooltip(true);
      }
    });

    function hasSkill(ch, skillName) {
      return !!(ch && Array.isArray(ch.skills) && ch.skills.includes(skillName));
    }

    function partyHasSkill(skillName, st = state) {
      if (!st) return false;
      if (hasSkill(st, skillName)) return true;
      return Array.isArray(st.party) && st.party.some(c => c && !c.downed && (c.hp || 0) > 0 && hasSkill(c, skillName));
    }

    function getEffectiveShopBuyPrice(basePrice, itemId, st = state) {
      const raw = Math.max(1, Math.round(Number(basePrice) || 1));
      if (!partyHasSkill("Persuasion", st)) return raw;
      const discounted = Math.max(1, Math.round(raw * 0.90));
      const sellVal = ITEMS_DB[itemId]?.value || 0;
      return sellVal > 0 ? Math.max(sellVal + 1, discounted) : discounted;
    }

    function getEffectiveForgeGold(baseGold, st = state) {
      const raw = Math.max(1, Math.round(Number(baseGold) || 0));
      if (!raw) return 0;
      const pct = Math.min(0.25, (partyHasSkill("Tinkering", st) ? 0.15 : 0) + (partyHasSkill("Intimidation", st) ? 0.10 : 0));
      return pct > 0 ? Math.max(1, Math.round(raw * (1 - pct))) : raw;
    }

    function getEffectiveGuildCost(baseCost, kind = "stat", st = state) {
      const raw = Math.max(1, Math.round(Number(baseCost) || 0));
      const pct = (partyHasSkill("Intimidation", st) ? 0.10 : 0) + (kind === "spell" && partyHasSkill("Lore", st) ? 0.15 : 0);
      return pct > 0 ? Math.max(1, Math.round(raw * (1 - pct))) : raw;
    }

    function getEffectiveTempleCost(baseCost, st = state) {
      const raw = Math.max(1, Math.round(Number(baseCost) || 0));
      return partyHasSkill("Persuasion", st) ? Math.max(1, Math.round(raw * 0.80)) : raw;
    }

    function getEffectiveHireCost(baseCost, st = state) {
      const raw = Math.max(10, Math.round(Number(baseCost) || 10));
      return partyHasSkill("Persuasion", st) ? Math.max(10, Math.round(raw * 0.85)) : raw;
    }

    function getEffectiveInnRestCost(st = state) {
      return partyHasSkill("Survival", st) ? 0 : 10;
    }

    function getEffectiveBramTipCost(st = state) {
      return partyHasSkill("Persuasion", st) ? 5 : 10;
    }

    function getDerived(hero) {
      const s = { ...hero.baseStats };
      const subB = getSubclassPassiveTotals(hero);
      s.might += subB.might;
      s.agility += subB.agility;
      s.arcana += subB.arcana;
      s.spirit += subB.spirit;
      s.luck += subB.luck;
      let ac = 7 + (hero.bonusAc || 0) + subB.ac, atk = (hero.bonusAtk || 0) + subB.atk, hpB = subB.hp, mpB = subB.mp;
      if (hasSkill(hero, "Athletics")) hpB += 4;
      if (hasSkill(hero, "Perception")) atk += 1;
      if (hasSkill(hero, "Tinkering")) ac += 1;
      Object.values(hero.equipment || {}).forEach(id => {
        if (!id || !ITEMS_DB[id]) return;
        const it = ITEMS_DB[id];
        if (it.ac) ac += it.ac;
        if (it.atk) atk += it.atk;
        if (it.might) s.might += it.might;
        if (it.agility) s.agility += it.agility;
        if (it.arcana) s.arcana += it.arcana;
        if (it.spirit) s.spirit += it.spirit;
        if (it.luck) s.luck += it.luck;
        if (it.maxHp) hpB += it.maxHp;
        if (it.maxMp) mpB += it.maxMp;
      });
      if (hero.blessing === "ac") ac += 1;
      if (hero.blessing === "luck") s.luck += 1;
      if (hero.innBuff && s[hero.innBuff] !== undefined) s[hero.innBuff] += 1;
      ac += Math.floor(s.agility / 2);
      if (hero.shieldTurns > 0) ac += 3;
      if (hero.evadeTurns > 0) ac += 2;
      atk += Math.max(s.might, s.agility);
      const lvl = hero.level || 1;
      const maxHp = 14 + s.might * 2 + (lvl - 1) * 4 + (hero.bonusHp || 0) + hpB;
      const maxMp = 4 + s.arcana * 2 + (lvl - 1) * 2 + (hero.bonusMp || 0) + mpB;
      return { s, ac, atk, maxHp, maxMp, maxLuck: s.luck };
    }

    function gainXp(amt) {
      if (!amt || !state) return;
      if (window.OAKHAVEN?.Party?.awardPartyXp) {
        window.OAKHAVEN.Party.awardPartyXp(state, amt, ITEMS_DB, { spellsDb: SPELLS_LIST, addLog, toast, sfx });
      }
      if (state.level >= MAX_HERO_LEVEL) {
        state.level = MAX_HERO_LEVEL;
        state.xp = 0;
        return;
      }
      state.xp += amt;
      let needed = state.level * 100;
      while (state.level < MAX_HERO_LEVEL && state.xp >= needed) {
        state.xp -= needed;
        state.level++;
        state.unspentStatPts++;
        const d = getDerived(state);
        state.hp = d.maxHp;
        state.mp = d.maxMp;
        const maxTag = state.level >= MAX_HERO_LEVEL ? " (MAX LEVEL!)" : "";
        toast(`⭐ LEVEL UP! Reached Level ${state.level}${maxTag}! (+4 Max HP, +2 Max MP, +1 Stat Point)`, "gold");
        sfx("levelUp");
        addLog(`Leveled up to Level ${state.level}${maxTag}!`, "gold");
        const sub = getHeroSubclass(state);
        if (sub && Array.isArray(sub.abilities)) {
          sub.abilities.filter(ab => ab.level === state.level).forEach(ab => {
            toast(`🌟 SUBCLASS ABILITY UNLOCKED (Lv.${state.level}): ${ab.name}!`, "info");
            addLog(`Unlocked ${sub.name} Ability (Lv.${state.level}): ${ab.name} — ${ab.desc}`, "gold");
          });
        }
        if (state.hardcore) {
          if ([5, 10, 15, 20].includes(state.level)) {
            const hcTitle = getHardcoreTitle(state.level, state.bossKills || 0);
            toast(`👑 HARDCORE MILESTONE: You earned the "${hcTitle}" title!`, "gold");
            addLog(`👑 Hardcore Legend Milestone (Lv.${state.level}): "${hcTitle}"!`, "gold");
          }
          if (state.level >= MAX_HERO_LEVEL) {
            toast(`👑 MAX LEVEL! You can now Retire ${state.name} into the Hall of Legends from your Character Sheet or Hero Slots!`, "gold");
            addLog(`👑 ${state.name} reached Level ${MAX_HERO_LEVEL}! Eligible to Retire in glory to the Hall of Legends.`, "gold");
          }
        }
        if (state.level >= MAX_HERO_LEVEL) {
          state.xp = 0;
          break;
        }
        needed = state.level * 100;
      }
    }
	
	const MAX_MAT_STACK = 20;
    let dragStackInfo = null; // { container: "backpack"|"stash", index: number }

    function isStackableMaterial(itemId) {
      const t = ITEMS_DB[itemId]?.type;
      return t === "material" || t === "consumable" || t === "bomb";
    }

    function getEntryId(entry) {
      return typeof entry === "string" ? entry : entry?.id;
    }

    function getEntryQty(entry) {
      return typeof entry === "string" ? 1 : Math.max(1, entry?.qty || 1);
    }

    function makeStackEntry(itemId, qty = 1) {
      return isStackableMaterial(itemId) ? { id: itemId, qty } : itemId;
    }

    function isVaultEntryShared(entry) {
      return !!(entry && typeof entry === "object" && entry.shared === true);
    }

    function makeVaultEntry(itemId, qty = 1, shared = false) {
      const q = Math.max(1, qty || 1);
      if (shared) return { id: itemId, qty: q, shared: true };
      return isStackableMaterial(itemId) ? { id: itemId, qty: q } : itemId;
    }

    function setVaultEntryShared(arr, idx, shared) {
      if (!Array.isArray(arr) || idx < 0 || idx >= arr.length) return false;
      const id = getEntryId(arr[idx]);
      const qty = getEntryQty(arr[idx]);
      if (!id) return false;
      arr[idx] = makeVaultEntry(id, qty, !!shared);
      return true;
    }

    // Safely consumes 1 item from a slot (decrements stack or removes if qty === 1)
    function consumeOneFromSlot(containerKey, index) {
      const arr = state[containerKey];
      const entry = arr[index];
      if (!entry) return null;
      const id = getEntryId(entry);
      const qty = getEntryQty(entry);
      if (qty <= 1) arr.splice(index, 1);
      else arr[index] = { id, qty: qty - 1 };
      return id;
    }
	
	let currentForgeTab = "all";
    let forgeCraftableOnly = false;
    let currentForgeSort = "rarity_desc";

    const VAULT_ITEM_TYPES = [
      { id: "material",     label: "Resources / Materials", icon: "⚒️" },
      { id: "consumable",   label: "Consumables",           icon: "🧪" },
      { id: "bomb",         label: "Bombs & Throwables",    icon: "💣" },
      { id: "weapon",       label: "Weapons",               icon: "⚔️" },
      { id: "armor",        label: "Armor",                 icon: "🛡️" },
      { id: "offhand",      label: "Shields & Off-Hand",    icon: "🔰" },
      { id: "cloak",        label: "Cloaks & Boots",        icon: "🧥" },
      { id: "accessory",    label: "Accessories & Rings",   icon: "💍" },
      { id: "valuable",     label: "Valuables & Treasure",  icon: "💎" },
      { id: "schematic",      label: "Crafting Schematics",   icon: "📜" },
      { id: "spell_scroll",   label: "Spell Scrolls",         icon: "✨" },
      { id: "ability_manual", label: "Combat Manuals",        icon: "📕" }
    ];
    const VAULT_VALID_TYPES = new Set(VAULT_ITEM_TYPES.map(t => t.id));

    const VAULT_TAB_COLORS = {
      amber:   { id: "amber",   label: "Amber",    swatch: "bg-amber-500",   activeCls: "bg-amber-900/70 border-amber-400 text-amber-100 shadow",     idleCls: "bg-stone-950 border-amber-800/60 text-amber-200/80 hover:border-amber-500/70",     panelBorder: "border-amber-600/50",   badgeCls: "bg-amber-950/90 border-amber-600/50 text-amber-200" },
      emerald: { id: "emerald", label: "Emerald",  swatch: "bg-emerald-500", activeCls: "bg-emerald-900/70 border-emerald-400 text-emerald-100 shadow", idleCls: "bg-stone-950 border-emerald-800/60 text-emerald-200/80 hover:border-emerald-500/70", panelBorder: "border-emerald-600/50", badgeCls: "bg-emerald-950/90 border-emerald-600/50 text-emerald-200" },
      sky:     { id: "sky",     label: "Azure",    swatch: "bg-sky-500",     activeCls: "bg-sky-900/70 border-sky-400 text-sky-100 shadow",           idleCls: "bg-stone-950 border-sky-800/60 text-sky-200/80 hover:border-sky-500/70",           panelBorder: "border-sky-600/50",     badgeCls: "bg-sky-950/90 border-sky-600/50 text-sky-200" },
      violet:  { id: "violet",  label: "Amethyst", swatch: "bg-violet-500",  activeCls: "bg-violet-900/70 border-violet-400 text-violet-100 shadow",   idleCls: "bg-stone-950 border-violet-800/60 text-violet-200/80 hover:border-violet-500/70",   panelBorder: "border-violet-600/50",  badgeCls: "bg-violet-950/90 border-violet-600/50 text-violet-200" },
      rose:    { id: "rose",    label: "Crimson",  swatch: "bg-rose-500",    activeCls: "bg-rose-900/70 border-rose-400 text-rose-100 shadow",       idleCls: "bg-stone-950 border-rose-800/60 text-rose-200/80 hover:border-rose-500/70",       panelBorder: "border-rose-600/50",    badgeCls: "bg-rose-950/90 border-rose-600/50 text-rose-200" },
      teal:    { id: "teal",    label: "Teal",     swatch: "bg-teal-500",    activeCls: "bg-teal-900/70 border-teal-400 text-teal-100 shadow",       idleCls: "bg-stone-950 border-teal-800/60 text-teal-200/80 hover:border-teal-500/70",       panelBorder: "border-teal-600/50",    badgeCls: "bg-teal-950/90 border-teal-600/50 text-teal-200" },
      orange:  { id: "orange",  label: "Copper",   swatch: "bg-orange-500",  activeCls: "bg-orange-900/70 border-orange-400 text-orange-100 shadow",   idleCls: "bg-stone-950 border-orange-800/60 text-orange-200/80 hover:border-orange-500/70",   panelBorder: "border-orange-600/50",  badgeCls: "bg-orange-950/90 border-orange-600/50 text-orange-200" },
      stone:   { id: "stone",   label: "Slate",    swatch: "bg-stone-500",   activeCls: "bg-stone-800 border-stone-300 text-stone-100 shadow",       idleCls: "bg-stone-950 border-stone-700 text-stone-300/80 hover:border-stone-500",           panelBorder: "border-stone-600/50",   badgeCls: "bg-stone-900 border-stone-600/50 text-stone-200" }
    };

    function sanitizeVaultTabFilters(filters) {
      if (!Array.isArray(filters)) return [];
      const seen = new Set();
      filters.forEach(f => { if (typeof f === "string" && VAULT_VALID_TYPES.has(f)) seen.add(f); });
      return [...seen];
    }

    // Ensures `state.stashTabs`, `state.vaultCapacity`, and `state.stashTabMeta` exist and stay synced
    function ensureStashTabs(target = state) {
      if (!target) return [];
      if (!Array.isArray(target.stashTabs) || target.stashTabs.length === 0) {
        const legacy = Array.isArray(target.stash) ? target.stash : [];
        target.stashTabs = [legacy];
      }
      target.stashTabs = target.stashTabs.map(t => (Array.isArray(t) ? t : []));

      const hasValidCap = typeof target.vaultCapacity === "number" && target.vaultCapacity >= 20;
      let totalCap = hasValidCap
        ? Math.floor(target.vaultCapacity)
        : Math.max(20, target.stashTabs.length * 20);

      const rawMeta = Array.isArray(target.stashTabMeta) ? target.stashTabMeta : [];
      const nextMeta = [];
      let customSum = 0;

      for (let i = 0; i < target.stashTabs.length; i++) {
        const tabArr = target.stashTabs[i];
        const m = (rawMeta[i] && typeof rawMeta[i] === "object") ? rawMeta[i] : {};
        const color = VAULT_TAB_COLORS[m.color] ? m.color : "amber";
        if (i === 0) {
          nextMeta.push({
            name: (typeof m.name === "string" && m.name.trim()) ? m.name.trim().slice(0, 24) : "General",
            slots: 20, // dynamically computed below
            filters: [], // Tab 0 is always the General fallback
            color,
            isGeneral: true
          });
        } else {
          const minNeeded = Math.max(1, tabArr.length);
          const requestedSlots = (typeof m.slots === "number" && m.slots >= 1) ? Math.floor(m.slots) : Math.max(20, minNeeded);
          const slots = Math.max(minNeeded, requestedSlots);
          customSum += slots;
          nextMeta.push({
            name: (typeof m.name === "string" && m.name.trim()) ? m.name.trim().slice(0, 24) : `Tab ${i + 1}`,
            slots,
            filters: sanitizeVaultTabFilters(m.filters),
            color,
            isGeneral: false
          });
        }
      }

      const minTotal = customSum + target.stashTabs[0].length;
      if (totalCap > 20 && totalCap % 20 !== 0) {
        const legitCap = Math.max(20, Math.floor(totalCap / 20) * 20);
        let overflow = (customSum + target.stashTabs[0].length) - legitCap;
        for (let i = nextMeta.length - 1; i >= 1 && overflow > 0; i--) {
          const used = target.stashTabs[i].length;
          const reducible = Math.max(0, nextMeta[i].slots - used);
          if (reducible <= 0) continue;
          const trim = Math.min(overflow, reducible);
          nextMeta[i].slots -= trim;
          customSum -= trim;
          overflow -= trim;
          if (nextMeta[i].slots <= 0 && used === 0) {
            nextMeta.splice(i, 1);
            target.stashTabs.splice(i, 1);
          }
        }
        totalCap = Math.max(legitCap, customSum + target.stashTabs[0].length);
      } else {
        if (totalCap < minTotal) totalCap = minTotal;
        if (totalCap < 20) totalCap = 20;
      }
      nextMeta[0].slots = Math.max(target.stashTabs[0].length, totalCap - customSum);

      target.vaultCapacity = totalCap;
      target.stashTabMeta = nextMeta;

      if (
        typeof target.activeStashTab !== "number" ||
        target.activeStashTab < 0 ||
        target.activeStashTab >= target.stashTabs.length
      ) {
        target.activeStashTab = 0;
      }
      // Keep legacy pointer synced to Tab 0 (General)
      target.stash = target.stashTabs[0];
      return target.stashTabs;
    }

    // Cost of the next +20 Vault Slots upgrade: 500 -> 1,000 -> 2,000 -> 4,000...
    function getNextVaultSlotUpgradeCost(target = state) {
      ensureStashTabs(target);
      const cap = Math.max(20, Number(target?.vaultCapacity) || 20);
      const upgradesBought = Math.max(0, Math.floor((cap - 20) / 20));
      return 500 * Math.pow(2, upgradesBought);
    }

    function getNextStashTabCost(target = state) {
      return getNextVaultSlotUpgradeCost(target);
    }

    function getTabMeta(tabIdx, target = state) {
      ensureStashTabs(target);
      return target?.stashTabMeta?.[tabIdx] || target?.stashTabMeta?.[0] || { name: "General", slots: 20, filters: [], color: "amber", isGeneral: true };
    }

    function getTabSlotCapacity(tabIdx, target = state) {
      const meta = getTabMeta(tabIdx, target);
      const raw = (typeof meta.slots === "number" && Number.isFinite(meta.slots))
        ? Math.floor(meta.slots)
        : (meta.isGeneral ? 0 : 1);
      return meta.isGeneral ? Math.max(0, raw) : Math.max(1, raw);
    }

    function getGeneralFreeSlots(target = state) {
      const tabs = ensureStashTabs(target);
      const genCap = getTabSlotCapacity(0, target);
      return Math.max(0, genCap - tabs[0].length);
    }

    function formatVaultFilterNames(tabIdx, target = state) {
      const meta = getTabMeta(tabIdx, target);
      if (!meta.filters || !meta.filters.length) return "All Item Types";
      return meta.filters.map(fid => VAULT_ITEM_TYPES.find(t => t.id === fid)?.label || fid).join(", ");
    }

    function doesTabAcceptItem(tabIdx, itemId, target = state) {
      ensureStashTabs(target);
      const it = ITEMS_DB[itemId];
      if (!it) return false;
      const meta = getTabMeta(tabIdx, target);
      if (meta.isGeneral || !Array.isArray(meta.filters) || meta.filters.length === 0) return true;
      return meta.filters.includes(it.type || "valuable");
    }

    // Resolves "backpack", "stash" (active tab), or "stash:<idx>" to its array
    function getContainerArray(containerKey) {
      if (containerKey === "backpack") return state.backpack;
      const tabs = ensureStashTabs();
      if (containerKey === "stash") return tabs[state.activeStashTab];
      if (typeof containerKey === "string" && containerKey.startsWith("stash:")) {
        const idx = parseInt(containerKey.split(":")[1], 10);
        return tabs[idx] || tabs[0];
      }
      return state.backpack;
    }

    function getContainerMaxSlots(containerKey) {
      if (containerKey === "backpack") return 12;
      ensureStashTabs();
      if (typeof containerKey === "string" && containerKey.startsWith("stash:")) {
        const idx = parseInt(containerKey.split(":")[1], 10);
        return getTabSlotCapacity(idx);
      }
      return getTabSlotCapacity(state?.activeStashTab || 0);
    }

    function getContainerLabel(containerKey) {
      if (containerKey === "backpack") return "Backpack";
      if (typeof containerKey === "string" && containerKey.startsWith("stash:")) {
        const idx = parseInt(containerKey.split(":")[1], 10);
        return getTabMeta(idx).name;
      }
      return getTabMeta(state?.activeStashTab || 0).name;
    }

    // Smart deposit routing: matching auto-filtered tabs first, then General/unfiltered tabs only when filtered tabs are full
    function getSmartDepositOrder(itemId, target = state) {
      const tabs = ensureStashTabs(target);
      const it = ITEMS_DB[itemId];
      const filteredMatches = [];
      const unfilteredTabs = [];
      for (let i = 0; i < tabs.length; i++) {
        const meta = target.stashTabMeta[i];
        if (!meta.isGeneral && Array.isArray(meta.filters) && meta.filters.length > 0) {
          if (it && meta.filters.includes(it.type || "valuable")) filteredMatches.push(i);
        } else {
          unfilteredTabs.push(i);
        }
      }
      // Put Tab 0 General right after any unfiltered custom tabs if activeStashTab isn't unfiltered,
      // or prioritize activeStashTab first among unfiltered tabs if it's General/unfiltered
      unfilteredTabs.sort((a, b) => {
        if (a === target.activeStashTab) return -1;
        if (b === target.activeStashTab) return 1;
        return a - b;
      });
      return [...filteredMatches, ...unfilteredTabs];
    }

    function canTabAcceptMore(tabIdx, itemId, target = state) {
      if (!doesTabAcceptItem(tabIdx, itemId, target)) return false;
      const arr = target.stashTabs[tabIdx];
      const cap = getTabSlotCapacity(tabIdx, target);
      if (isStackableMaterial(itemId)) {
        for (const entry of arr) {
          if (getEntryId(entry) === itemId && getEntryQty(entry) < MAX_MAT_STACK) return true;
        }
      }
      return arr.length < cap;
    }

    function getSmartDepositTargetLabel(itemId, target = state) {
      const order = getSmartDepositOrder(itemId, target);
      for (const idx of order) {
        if (canTabAcceptMore(idx, itemId, target)) return getTabMeta(idx, target).name;
      }
      return "Vault Full";
    }

    function addItemToVaultSmart(itemId, qty = 1, shared = false) {
      const tabs = ensureStashTabs();
      if (!ITEMS_DB[itemId] || qty <= 0) return { added: 0, destinations: [] };
      let remaining = qty;
      const destinations = [];
      const order = getSmartDepositOrder(itemId, state);
      for (const tabIdx of order) {
        if (remaining <= 0) break;
        const cap = getTabSlotCapacity(tabIdx, state);
        const added = addItemToContainer(`stash:${tabIdx}`, itemId, remaining, cap, shared);
        if (added > 0) {
          remaining -= added;
          destinations.push({ tabIdx, name: getTabMeta(tabIdx).name, qty: added });
        }
      }
      return { added: qty - remaining, destinations };
    }

    function addItemToAnyStashTab(itemId, qty = 1) {
      return addItemToVaultSmart(itemId, qty).added;
    }

    // Adds `qty` of `itemId` to a container ("backpack" or "stash"), filling
    // existing stacks up to 20 before occupying new slots. Returns qty added.
    // For Vault (`stash`), newly added entries default to Locked (shared=false) and never merge into unlocked stacks.
    function addItemToContainer(containerKey, itemId, qty = 1, maxSlots = null, shared = false) {
      if (!state || !ITEMS_DB[itemId] || qty <= 0) return 0;
      const arr = getContainerArray(containerKey);
      const limit = maxSlots ?? getContainerMaxSlots(containerKey);
      const isStash = String(containerKey).startsWith("stash");
      const wantShared = isStash && !!shared;
      let remaining = qty;

      if (isStackableMaterial(itemId)) {
        for (let i = 0; i < arr.length && remaining > 0; i++) {
          if (getEntryId(arr[i]) === itemId && (!isStash || isVaultEntryShared(arr[i]) === wantShared)) {
            const cur = getEntryQty(arr[i]);
            if (cur < MAX_MAT_STACK) {
              const add = Math.min(remaining, MAX_MAT_STACK - cur);
              arr[i] = isStash ? makeVaultEntry(itemId, cur + add, wantShared) : { id: itemId, qty: cur + add };
              remaining -= add;
            }
          }
        }
        while (remaining > 0 && arr.length < limit) {
          const add = Math.min(remaining, MAX_MAT_STACK);
          arr.push(isStash ? makeVaultEntry(itemId, add, wantShared) : { id: itemId, qty: add });
          remaining -= add;
        }
      } else {
        while (remaining > 0 && arr.length < limit) {
          arr.push(wantShared ? makeVaultEntry(itemId, 1, true) : itemId);
          remaining--;
        }
      }
      return qty - remaining;
    }

    // Compacts loose material strings from older saves into stacks of up to 20 while preserving Vault shared flags
    function compactContainerStacks(arr, maxSlots) {
      if (!Array.isArray(arr)) return [];
      const out = [];
      for (const entry of arr) {
        const id = getEntryId(entry);
        let rem = getEntryQty(entry);
        const sh = isVaultEntryShared(entry);
        if (!id || !ITEMS_DB[id]) continue;
        if (isStackableMaterial(id)) {
          for (let i = 0; i < out.length && rem > 0; i++) {
            if (getEntryId(out[i]) === id && isVaultEntryShared(out[i]) === sh && getEntryQty(out[i]) < MAX_MAT_STACK) {
              const add = Math.min(rem, MAX_MAT_STACK - getEntryQty(out[i]));
              out[i].qty += add;
              rem -= add;
            }
          }
          while (rem > 0 && out.length < maxSlots) {
            const add = Math.min(rem, MAX_MAT_STACK);
            out.push(sh ? { id, qty: add, shared: true } : { id, qty: add });
            rem -= add;
          }
        } else if (out.length < maxSlots) {
          out.push(sh ? { id, qty: 1, shared: true } : id);
        }
      }
      return out;
    }

    // Handles Drag-and-Drop merging (e.g., 5 + 5 = 10) or slot swapping
    function handleStackDrop(srcContainer, srcIdx, dstContainer, dstIdx) {
      if (!state) return;
      if (srcContainer === dstContainer && srcIdx === dstIdx) return;

      const srcArr = getContainerArray(srcContainer);
      const dstArr = getContainerArray(dstContainer);
      const srcEntry = srcArr[srcIdx];
      const dstEntry = dstArr[dstIdx];
      if (!srcEntry || !dstEntry) return;

      const srcId = getEntryId(srcEntry);
      const dstId = getEntryId(dstEntry);
      const srcQty = getEntryQty(srcEntry);
      const dstQty = getEntryQty(dstEntry);
      const srcInStash = String(srcContainer).startsWith("stash");
      const dstInStash = String(dstContainer).startsWith("stash");
      const srcShared = srcInStash && isVaultEntryShared(srcEntry);
      const dstShared = dstInStash && isVaultEntryShared(dstEntry);

      if (dstInStash) {
        const dstTabIdx = dstContainer === "stash"
          ? (state.activeStashTab || 0)
          : parseInt(String(dstContainer).split(":")[1], 10);
        if (!doesTabAcceptItem(dstTabIdx, srcId)) {
          const meta = getTabMeta(dstTabIdx);
          toast(`⛔ "${meta.name}" only accepts: ${formatVaultFilterNames(dstTabIdx)}!`, "bad");
          return;
        }
      }

      if (srcId === dstId && isStackableMaterial(srcId)) {
        const space = MAX_MAT_STACK - dstQty;
        if (space <= 0) {
          toast(`${ITEMS_DB[dstId].name} stack is already full (${MAX_MAT_STACK}/${MAX_MAT_STACK}).`, "info");
          return;
        }
        const moved = Math.min(srcQty, space);
        dstArr[dstIdx] = dstInStash ? makeVaultEntry(dstId, dstQty + moved, dstShared) : { id: dstId, qty: dstQty + moved };
        if (srcQty - moved <= 0) srcArr.splice(srcIdx, 1);
        else srcArr[srcIdx] = srcInStash ? makeVaultEntry(srcId, srcQty - moved, srcShared) : { id: srcId, qty: srcQty - moved };
        toast(`Merged ${ITEMS_DB[dstId].name} into a stack of ${dstQty + moved}!`, "good");
      } else if (srcContainer === dstContainer) {
        srcArr[srcIdx] = dstEntry;
        dstArr[dstIdx] = srcEntry;
      } else {
        // Items moved from Backpack into Vault default Locked (false); between Vault tabs preserve shared state
        const preserveShared = (srcInStash && dstInStash) ? srcShared : false;
        const added = addItemToContainer(dstContainer, srcId, srcQty, null, preserveShared);
        if (added <= 0) {
          toast(`${getContainerLabel(dstContainer)} is full!`, "bad");
          return;
        }
        if (added >= srcQty) srcArr.splice(srcIdx, 1);
        else srcArr[srcIdx] = srcInStash ? makeVaultEntry(srcId, srcQty - added, srcShared) : { id: srcId, qty: srcQty - added };
        toast(`Moved ${added}x ${ITEMS_DB[srcId].name} to ${getContainerLabel(dstContainer)}.`, "info");
      }

      if (srcInStash || dstInStash) {
        persistVaultChange();
      }
      if (buildingModalOpen && (currentDistrict === "stash" || currentDistrict === "forge" || currentDistrict === "market")) {
        renderTown();
      }
      renderSheet();
    }

    // Wires drag-and-drop & right-click stack splitting onto any item row element
    function attachStackInteractions(el, containerKey, index) {
      const arr = getContainerArray(containerKey);
      const entry = arr[index];
      const id = getEntryId(entry);
      const qty = getEntryQty(entry);
      const stackable = isStackableMaterial(id);

      el.setAttribute("draggable", "true");
      if (stackable) {
        el.title = containerKey === "backpack"
          ? "Drag onto a Party Portrait to equip/use, drag to merge/stash, or right-click to split"
          : (qty > 1 ? "Drag onto another stack or Stash Tab • Right-click to split stack" : "Drag onto another stack or Stash Tab to move/merge");
      } else if (containerKey === "backpack") {
        el.title = "Drag onto a Party Portrait to give/equip directly, or drag to Vault";
      }

      el.addEventListener("dragstart", (e) => {
        dragStackInfo = { container: containerKey, index };
        e.dataTransfer.effectAllowed = "move";
        try { e.dataTransfer.setData("text/plain", `${containerKey}:${index}`); } catch (_) {}
        el.classList.add("opacity-50");
        if (containerKey === "backpack" || containerKey === "sharedPouch") {
          document.querySelectorAll("[data-party-drop]").forEach(p => p.classList.add("party-drop-ready"));
        }
      });

      el.addEventListener("dragend", () => {
        dragStackInfo = null;
        el.classList.remove("opacity-50");
        document.querySelectorAll("[data-party-drop]").forEach(p => p.classList.remove("party-drop-ready", "party-drop-hover"));
      });

      el.addEventListener("dragover", (e) => {
        if (!dragStackInfo) return;
        e.preventDefault();
        const srcArr = getContainerArray(dragStackInfo.container);
        const srcEntry = srcArr?.[dragStackInfo.index];
        const canMerge = srcEntry && getEntryId(srcEntry) === id && stackable && qty < MAX_MAT_STACK;
        el.classList.add("ring-2", canMerge ? "ring-emerald-400" : "ring-amber-400/70");
      });

      el.addEventListener("dragleave", () => {
        el.classList.remove("ring-2", "ring-emerald-400", "ring-amber-400/70");
      });

      el.addEventListener("drop", (e) => {
        e.preventDefault();
        el.classList.remove("ring-2", "ring-emerald-400", "ring-amber-400/70");
        if (!dragStackInfo) return;
        const { container, index: srcIdx } = dragStackInfo;
        dragStackInfo = null;
        handleStackDrop(container, srcIdx, containerKey, index);
      });

      el.addEventListener("contextmenu", (e) => {
        if (!stackable || qty <= 1) return;
        e.preventDefault();
        openSplitStackModal(containerKey, index);
      });
    }

    // Custom Split Stack Popup Modal (no browser prompt()!)
    function openSplitStackModal(containerKey, index) {
      const arr = getContainerArray(containerKey);
      const entry = arr[index];
      if (!entry) return;
      const id = getEntryId(entry);
      const qty = getEntryQty(entry);
      const maxSlots = getContainerMaxSlots(containerKey);
      if (qty <= 1) return;

      if (arr.length >= maxSlots) {
        toast(`No free slot in ${getContainerLabel(containerKey)} to hold a split stack!`, "bad");
        return;
      }

      let modal = document.getElementById("modal-split-stack");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "modal-split-stack";
        modal.className = "hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4";
        document.body.appendChild(modal);
      }

      const item = ITEMS_DB[id];
      const maxTake = qty - 1;
      const defVal = Math.max(1, Math.floor(qty / 2));

      modal.innerHTML = `
        <div class="leather-panel rounded-2xl max-w-sm w-full p-5 border-2 border-amber-600/60 shadow-2xl pop-in">
          <div class="flex items-center justify-between border-b border-amber-700/30 pb-2.5 mb-3">
            <h3 class="font-display text-base font-bold text-amber-300">Split Item Stack</h3>
            <button id="split-close-x" class="px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs">✕</button>
          </div>
          <p class="text-xs text-stone-300 mb-3">
            How many <strong class="text-amber-200">${item.name}</strong> do you want to take from this stack of <strong>${qty}</strong>?
          </p>
          <div class="flex items-center gap-3 mb-3">
            <input id="split-range" type="range" min="1" max="${maxTake}" value="${defVal}" class="flex-1 accent-amber-500 cursor-pointer" />
            <input id="split-num" type="number" min="1" max="${maxTake}" value="${defVal}"
              class="w-16 px-2 py-1.5 rounded-lg bg-stone-950 border border-amber-700/50 text-center text-sm font-bold text-amber-200 focus:outline-none focus:border-amber-400" />
          </div>
          <div class="flex items-center justify-between gap-1.5 mb-4 text-[11px]">
            <button data-q="1" class="split-quick flex-1 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200">Take 1</button>
            <button data-q="${Math.max(1, Math.floor(qty / 2))}" class="split-quick flex-1 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200">Half (${Math.max(1, Math.floor(qty / 2))})</button>
            <button data-q="${maxTake}" class="split-quick flex-1 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200">Leave 1</button>
          </div>
          <div class="flex justify-end gap-2">
            <button id="split-cancel" class="px-3.5 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold">Cancel</button>
            <button id="split-confirm" class="px-4 py-2 rounded-lg btn-gold text-xs font-display uppercase">Take Stack</button>
          </div>
        </div>
      `;

      const close = () => modal.classList.add("hidden");
      const rangeEl = modal.querySelector("#split-range");
      const numEl = modal.querySelector("#split-num");

      const syncVal = (v) => {
        const clamped = Math.max(1, Math.min(maxTake, parseInt(v, 10) || 1));
        rangeEl.value = clamped;
        numEl.value = clamped;
      };
      rangeEl.oninput = () => syncVal(rangeEl.value);
      numEl.oninput = () => syncVal(numEl.value);
      modal.querySelectorAll(".split-quick").forEach(b => b.onclick = () => syncVal(b.dataset.q));
      modal.querySelector("#split-close-x").onclick = close;
      modal.querySelector("#split-cancel").onclick = close;
      modal.onclick = (e) => { if (e.target === modal) close(); };

      modal.querySelector("#split-confirm").onclick = () => {
        const take = Math.max(1, Math.min(maxTake, parseInt(numEl.value, 10) || 1));
        const isStash = String(containerKey).startsWith("stash");
        const keepShared = isStash && isVaultEntryShared(entry);
        arr[index] = isStash ? makeVaultEntry(id, qty - take, keepShared) : { id, qty: qty - take };
        arr.push(isStash ? makeVaultEntry(id, take, keepShared) : { id, qty: take });
        if (isStash) persistVaultChange();
        close();
        toast(`Split ${take}x ${item.name} into a new slot.`, "gold");
        if (buildingModalOpen && currentDistrict === "stash") renderTown();
        renderSheet();
      };

      modal.classList.remove("hidden");
      numEl.focus();
      numEl.select();
    }

    function showItemGainedPopup(itemId, qty = 1) {
      const it = ITEMS_DB[itemId];
      const box = document.getElementById("item-gain-popup-container");
      if (!it || !box) return;

      // Keep at most 3 simultaneous popups so screen stays clean
      while (box.children.length >= 3) {
        box.firstElementChild.remove();
      }

      const rarityBadge = typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(it.rarity) : "";
      const qtyTxt = qty > 1 ? `<span class="px-1.5 py-0.5 rounded bg-amber-900/90 border border-amber-400/60 text-[10px] font-bold text-amber-200">×${qty}</span>` : "";
      const card = document.createElement("div");
      card.className = "item-gain-card fantasy-hud-pill rounded-2xl p-2.5 sm:p-3 flex items-center gap-3 shadow-2xl border border-amber-400/70";
      card.innerHTML = `
        ${renderItemThumbHtml(it, "w-12 h-12 sm:w-14 sm:h-14", "text-2xl")}
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5 mb-0.5">
            <span class="text-[9px] uppercase tracking-widest text-amber-400 font-bold">Item Acquired</span>
            ${rarityBadge}
          </div>
          <div class="flex items-center gap-1.5">
            <span class="font-display text-xs sm:text-sm font-bold text-amber-100 truncate">${it.name}</span>
            ${qtyTxt}
          </div>
          <p class="text-[11px] text-stone-300/95 leading-snug line-clamp-2 mt-0.5">${it.desc || ""}</p>
        </div>`;
      box.appendChild(card);

      requestAnimationFrame(() => {
        card.classList.add("show");
      });

      setTimeout(() => {
        card.classList.remove("show");
        card.classList.add("fade-out");
        setTimeout(() => card.remove(), 380);
      }, 3000);
    }

    function canFitItemInBackpack(itemId, qty = 1) {
      if (!state || !ITEMS_DB[itemId]) return false;
      if (state.backpack.length < 12) return true;
      if (isStackableMaterial(itemId)) {
        for (const entry of state.backpack) {
          if (getEntryId(entry) === itemId && getEntryQty(entry) < MAX_MAT_STACK) return true;
        }
      }
      return false;
    }

    let pendingInventoryFullQueue = [];

    function queueInventoryFullItem(itemId, qty = 1) {
      if (!state || !ITEMS_DB[itemId]) return;
      pendingInventoryFullQueue.push({ itemId, qty });
      const modal = document.getElementById("inventory-full-modal");
      if (modal && modal.classList.contains("hidden")) {
        openInventoryFullModal();
      } else {
        renderInventoryFullModal();
      }
    }

    function openInventoryFullModal() {
      const modal = document.getElementById("inventory-full-modal");
      if (!modal || !pendingInventoryFullQueue.length) return;
      renderInventoryFullModal();
      modal.classList.remove("hidden");
      requestAnimationFrame(() => {
        modal.classList.remove("opacity-0");
        modal.classList.add("opacity-100");
      });
    }

    function closeOrAdvanceInventoryFullModal() {
      const modal = document.getElementById("inventory-full-modal");
      if (pendingInventoryFullQueue.length > 0) {
        renderInventoryFullModal();
        return;
      }
      if (!modal) return;
      modal.classList.remove("opacity-100");
      modal.classList.add("opacity-0");
      setTimeout(() => {
        if (pendingInventoryFullQueue.length === 0) {
          modal.classList.add("hidden");
        }
      }, 280);
    }

    function renderInventoryFullModal() {
      const cur = pendingInventoryFullQueue[0];
      if (!cur || !state) return;
      const newIt = ITEMS_DB[cur.itemId];
      if (!newIt) {
        pendingInventoryFullQueue.shift();
        closeOrAdvanceInventoryFullModal();
        return;
      }

      const hasRoom = canFitItemInBackpack(cur.itemId, cur.qty);
      const slotBadge = document.getElementById("inv-full-slot-badge");
      if (slotBadge) {
        slotBadge.textContent = `${state.backpack.length} / 12 Slots`;
        slotBadge.className = `px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 border ${
          hasRoom
            ? "bg-emerald-950/90 border-emerald-500/70 text-emerald-200"
            : "bg-red-950/90 border-red-500/60 text-rose-200"
        }`;
      }

      const qLabel = document.getElementById("inv-full-queue-label");
      if (qLabel) {
        qLabel.textContent = pendingInventoryFullQueue.length > 1
          ? `+${pendingInventoryFullQueue.length - 1} more waiting`
          : "";
      }

      const previewEl = document.getElementById("inv-full-new-item");
      if (previewEl) {
        const rarityBadge = typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(newIt.rarity) : "";
        const qtyTxt = cur.qty > 1 ? `<span class="px-1.5 py-0.5 rounded bg-amber-900/90 border border-amber-400/60 text-[10px] font-bold text-amber-200">×${cur.qty}</span>` : "";
        previewEl.innerHTML = `
          <div class="flex items-center gap-3">
            ${renderItemThumbHtml(newIt, "w-14 h-14", "text-2xl")}
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-display text-sm font-bold text-amber-200">${newIt.name}</span>
                ${qtyTxt}
                ${rarityBadge}
              </div>
              <p class="text-[11px] text-stone-300 leading-snug mt-0.5">${newIt.desc || ""}</p>
              <div class="text-[10px] text-amber-400/80 mt-1">Value: ${newIt.value * cur.qty} GP</div>
            </div>
          </div>`;
      }

      const listEl = document.getElementById("inv-full-backpack-list");
      if (listEl) {
        listEl.innerHTML = "";
        if (!state.backpack.length) {
          listEl.innerHTML = `<div class="text-xs text-emerald-300 italic p-3 text-center">Backpack is empty — you can pick up the item!</div>`;
        } else {
          state.backpack.forEach((entry, idx) => {
            const id = getEntryId(entry);
            const qty = getEntryQty(entry);
            const it = ITEMS_DB[id];
            if (!it) return;
            const usable = it.type === "consumable";
            const isSchematic = it.type === "schematic";
            const isSpellScroll = it.type === "spell_scroll";
            const isAbilityManual = it.type === "ability_manual";
            const rarityBadge = typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(it.rarity) : "";
            const qtyBadge = qty > 1 ? `<span class="px-1.5 py-0.5 rounded bg-amber-900/80 border border-amber-500/60 text-[10px] font-bold text-amber-200">×${qty}</span>` : "";

            const row = document.createElement("div");
            row.className = "flex items-center justify-between gap-2 p-2 rounded-xl bg-stone-950/90 border border-stone-800 text-xs";
            row.innerHTML = `
              <div class="flex items-center gap-2 min-w-0 flex-1">
                ${renderItemThumbHtml(it, "w-9 h-9", "text-base")}
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-stone-100 font-semibold truncate">${it.name}</span>
                    ${qtyBadge}
                    ${rarityBadge}
                  </div>
                  <div class="text-[10px] text-stone-400 truncate">${it.desc || ""}</div>
                </div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                ${usable ? `<button type="button" data-inv-act="use" class="px-2 py-1 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-500/50 text-[10px] font-bold text-emerald-100">Use</button>` : ""}
                ${isSchematic ? `<button type="button" data-inv-act="learn" class="px-2 py-1 rounded-lg bg-purple-900/80 hover:bg-purple-800 border border-purple-500/50 text-[10px] font-bold text-purple-100">Learn</button>` : ""}
                ${isSpellScroll ? `<button type="button" data-inv-act="learn_spell" class="px-2 py-1 rounded-lg bg-sky-900/80 hover:bg-sky-800 border border-sky-500/50 text-[10px] font-bold text-sky-100">Learn</button>` : ""}
                ${isAbilityManual ? `<button type="button" data-inv-act="learn_ability" class="px-2 py-1 rounded-lg bg-orange-900/80 hover:bg-orange-800 border border-orange-500/50 text-[10px] font-bold text-orange-100">Learn</button>` : ""}
                <button type="button" data-inv-act="remove" class="px-2 py-1 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-700/60 text-[10px] font-bold text-rose-200">Remove</button>
              </div>`;

            row.querySelectorAll("[data-inv-act]").forEach(btn => {
              btn.onclick = () => {
                const act = btn.dataset.invAct;
                if (act === "use") {
                  if (id === "torch") {
                    if (state.mode !== "adventure" || !state.activeAdv) {
                      toast("Pitch Torches can only be lit during an adventure!", "info");
                      return;
                    }
                    if (state.activeAdv.torchLit) {
                      toast("Your Pitch Torch is already lit!", "info");
                      return;
                    }
                    consumeOneFromSlot("backpack", idx);
                    const curD = getDerived(state);
                    state.activeAdv.torchLit = true;
                    state.hp = Math.min(curD.maxHp, state.hp + 4);
                    sfx("heal");
                    toast("🔥 Lit Pitch Torch (+2 Skill Checks, +4 HP)!", "gold");
                  } else {
                    consumeOneFromSlot("backpack", idx);
                    const curD = getDerived(state);
                    if (it.healHp) state.hp = Math.min(curD.maxHp, state.hp + it.healHp);
                    if (it.healMp) state.mp = Math.min(curD.maxMp, state.mp + it.healMp);
                    sfx("potion");
                    toast(`Used ${it.name}!`, "good");
                  }
                } else if (act === "learn") {
                  if (!Array.isArray(state.unlockedRecipes)) state.unlockedRecipes = [];
                  if (state.unlockedRecipes.includes(it.unlocksRecipe)) {
                    toast("You already know this recipe! Use Remove to drop it.", "info");
                    return;
                  }
                  state.unlockedRecipes.push(it.unlocksRecipe);
                  state.backpack.splice(idx, 1);
                  sfx("levelup");
                  toast(`📜 Learned recipe: ${it.name}!`, "gold");
                } else if (act === "learn_spell") {
                  ensureHeroProgressionState(state);
                  const spName = it.unlocksSpell;
                  if (state.spells.includes(spName)) {
                    toast(`You already know ${spName}! Use Remove to drop it.`, "info");
                    return;
                  }
                  state.spells.push(spName);
                  state.backpack.splice(idx, 1);
                  sfx("levelup");
                  toast(`✨ Learned spell: ${spName}!`, "gold");
                } else if (act === "learn_ability") {
                  ensureHeroProgressionState(state);
                  const abName = it.unlocksAbility;
                  if (state.abilities.includes(abName)) {
                    toast(`You already know ${abName}! Use Remove to drop it.`, "info");
                    return;
                  }
                  state.abilities.push(abName);
                  if (state.preparedAbilities.length < MAX_PREPARED_ABILITIES) {
                    state.preparedAbilities.push(abName);
                  }
                  state.backpack.splice(idx, 1);
                  sfx("levelup");
                  toast(`💥 Mastered Ability: ${abName}!`, "gold");
                } else if (act === "remove") {
                  state.backpack.splice(idx, 1);
                  toast(`Removed ${it.name} from backpack.`, "info");
                }
                renderSheet();
                if (activeCombat) renderCombatPanel();
                saveToSlot(activeSaveSlot, true);
                renderInventoryFullModal();
              };
            });
            listEl.appendChild(row);
          });
        }
      }

      const pickupBtn = document.getElementById("btn-inv-full-pickup");
      if (pickupBtn) {
        pickupBtn.disabled = !hasRoom;
        pickupBtn.classList.toggle("opacity-40", !hasRoom);
        pickupBtn.classList.toggle("cursor-not-allowed", !hasRoom);
        pickupBtn.onclick = () => {
          if (!canFitItemInBackpack(cur.itemId, cur.qty)) return;
          const added = addItemToContainer("backpack", cur.itemId, cur.qty, 12);
          if (added > 0) {
            pendingInventoryFullQueue.shift();
            sfx("coin");
            showItemGainedPopup(cur.itemId, added);
            addLog(`Picked up ${newIt.name}${added > 1 ? ` ×${added}` : ""}.`, "gold");
            renderSheet();
            if (activeCombat) renderCombatPanel();
            saveToSlot(activeSaveSlot, true);
            closeOrAdvanceInventoryFullModal();
          }
        };
      }

      const leaveBtn = document.getElementById("btn-inv-full-leave");
      if (leaveBtn) {
        leaveBtn.onclick = () => {
          pendingInventoryFullQueue.shift();
          toast(`Left ${newIt.name} behind.`, "info");
          closeOrAdvanceInventoryFullModal();
        };
      }
    }

    function addToPack(itemId, qty = 1, opts = {}) {
      if (!state || !ITEMS_DB[itemId]) return false;
      const added = addItemToContainer("backpack", itemId, qty, 12);
      if (added <= 0) {
        if (opts.silent) {
          toast(`Backpack full (12/12)! Could not carry ${ITEMS_DB[itemId].name}.`, "bad");
        } else {
          queueInventoryFullItem(itemId, qty);
        }
        return false;
      }
      if (!opts.silent) {
        showItemGainedPopup(itemId, added);
      }
      return true;
    }

    function discoverAdventure(advId, sourceNote = "") {
      if (!ADVENTURES[advId]) return;
      if (!state.discoveredQuests.includes(advId)) {
        state.discoveredQuests.push(advId);
        const title = ADVENTURES[advId].title;
        toast(`🗺️ New Adventure Discovered: ${title}!`, "gold");
        addLog(`Discovered adventure: ${title}${sourceNote ? ` (${sourceNote})` : ""}.`, "gold");
      }
    }

    /* ------------------------------------------------------------
       6. CHARACTER CREATION
       ------------------------------------------------------------ */
    function initCreation() {
      // Races
      const raceGrid = document.getElementById("race-grid");
      if (raceGrid) {
        raceGrid.innerHTML = "";
        raceGrid.onmouseleave = () => hideSubclassTooltip();
        RACES.forEach(r => {
          const on = creation.raceId === r.id;
          const b = document.createElement("button");
          b.type = "button";
          b.className = `text-left p-2.5 rounded-xl border transition ${on ? "bg-amber-900/40 border-amber-400 text-amber-100" : "bg-stone-950/70 border-stone-800 text-stone-300 hover:border-emerald-600/60"}`;
          b.innerHTML = `<div class="font-display text-xs font-bold truncate ${on?"text-amber-300":"text-stone-200"}">${r.icon ? `${r.icon} ` : ""}${r.name}</div><div class="text-[10px] text-stone-400 mt-0.5 line-clamp-2">${r.desc}</div>`;
          b.onmouseenter = (e) => { sfx("hover"); showRaceTooltip(r, e); };
          b.onmousemove = (e) => positionSubclassTooltip(e);
          b.onmouseleave = () => hideSubclassTooltip();
          b.onblur = () => hideSubclassTooltip();
          b.onclick = () => {
            creation.raceId = r.id;
            hideSubclassTooltip();
            initCreation();
          };
          raceGrid.appendChild(b);
        });
      }

      // Classes (Archetypes) — dynamically show the selected Race's version of each Class token!
      const archGrid = document.getElementById("archetype-grid");
      archGrid.innerHTML = "";
      archGrid.onmouseleave = () => hideSubclassTooltip();
      const selRaceId = creation.raceId || "human";
      ARCHETYPES.forEach(a => {
        const on = creation.archId === a.id;
        const b = document.createElement("button");
        b.type = "button";
        const sig = a.signatureAbility;
        b.className = `text-left p-2 rounded-xl border transition flex items-center gap-2.5 ${on ? "bg-amber-900/40 border-amber-400 text-amber-100" : "bg-stone-950/70 border-stone-800 text-stone-300 hover:border-amber-700/60"}`;
        b.innerHTML = `<img src="images/tokens/${selRaceId}_${a.id}.png" onerror="this.onerror=null;this.src='images/tokens/classes/${a.id}.png'" alt="${a.name}" class="w-10 h-10 rounded-full object-cover shrink-0 shadow" />
          <div class="min-w-0"><div class="font-display text-xs font-bold truncate ${on?"text-amber-300":"text-stone-200"}">${a.name}</div><div class="text-[10px] text-stone-400 mt-0.5 line-clamp-2">${a.desc}</div>${sig ? `<div class="text-[10px] text-amber-300/90 mt-0.5 truncate font-semibold">${sig.icon} ${sig.name} (1/Quest)</div>` : ""}${a.mpRegen ? `<div class="text-[9px] text-sky-300/90 truncate">🔷 Passive: +1 MP/turn &amp; +1 MP/choice</div>` : ""}</div>`;
        b.onmouseenter = (e) => { sfx("hover"); showClassTooltip(a, e); };
        b.onmousemove = (e) => positionSubclassTooltip(e);
        b.onmouseleave = () => hideSubclassTooltip();
        b.onblur = () => hideSubclassTooltip();
        b.onclick = () => {
          creation.archId = a.id;
          const firstSub = SUBCLASSES.find(sc => sc.classId === a.id);
          creation.subclassId = firstSub ? firstSub.id : null;
          creation.skills = [...a.skills];
          creation.spells = [...a.spells];
          creation.abilities = [...(a.abilities || [])];
          hideSubclassTooltip();
          initCreation();
        };
        archGrid.appendChild(b);
      });

      // Subclasses for selected Class
      const subGrid = document.getElementById("subclass-grid");
      const availSubs = SUBCLASSES.filter(sc => sc.classId === creation.archId);
      if (availSubs.length && !availSubs.some(sc => sc.id === creation.subclassId)) {
        creation.subclassId = availSubs[0].id;
      }
      if (subGrid) {
        subGrid.innerHTML = "";
        subGrid.onmouseleave = () => hideSubclassTooltip();
        if (!availSubs.length) {
          subGrid.innerHTML = `<div class="text-xs text-stone-500 italic">No subclasses registered for this class yet.</div>`;
        } else {
          availSubs.forEach(sc => {
            const on = creation.subclassId === sc.id;
            const b = document.createElement("button");
            b.type = "button";
            b.className = `text-left p-2.5 rounded-xl border transition ${on ? "bg-purple-950/50 border-purple-400 text-purple-100" : "bg-stone-950/70 border-stone-800 text-stone-300 hover:border-purple-700/60"}`;
            const abPreview = Array.isArray(sc.abilities) && sc.abilities[0] ? sc.abilities[0].desc : (sc.desc || "");
            b.innerHTML = `<div class="flex items-center justify-between gap-1"><span class="font-display text-xs font-bold ${on?"text-purple-300":"text-stone-200"}">${sc.name}</span>${sc.source ? `<span class="text-[9px] text-stone-500">${sc.source}</span>` : ""}</div><div class="text-[10px] text-stone-400 mt-0.5 line-clamp-2">${abPreview}</div>`;
            b.onmouseenter = (e) => { sfx("hover"); showSubclassTooltip(sc, e); };
            b.onmousemove = (e) => positionSubclassTooltip(e);
            b.onmouseleave = () => hideSubclassTooltip();
            b.onblur = () => hideSubclassTooltip();
            b.onclick = () => {
              creation.subclassId = sc.id;
              hideSubclassTooltip();
              initCreation();
            };
            subGrid.appendChild(b);
          });
        }
      }

      document.getElementById("points-left").textContent = creation.pts;
      const sb = document.getElementById("stats-builder");
      sb.innerHTML = "";
      const arch = ARCHETYPES.find(x => x.id === creation.archId) || ARCHETYPES[0];
      const race = RACES.find(x => x.id === creation.raceId) || null;
      const sub = SUBCLASSES.find(x => x.id === creation.subclassId) || null;
      const getStatExtra = (k) =>
        (k === "luck" ? (arch.bonusLuck || 0) : 0) +
        (race?.statBonuses?.[k] || 0);
      const subLv1Stats = sub?.abilities?.find(a => a.level === 1)?.statBonuses || {};

      [["might","Might","text-rose-300"],["agility","Agility","text-emerald-300"],["arcana","Arcana","text-sky-300"],["spirit","Spirit","text-amber-300"],["luck","Luck","text-purple-300"]].forEach(([k,lbl,col]) => {
        const extra = getStatExtra(k) + (subLv1Stats[k] || 0);
        const val = 5 + creation.bonus[k] + extra;
        const c = document.createElement("div");
        c.className = "p-2.5 rounded-xl bg-stone-900 border border-stone-800 flex flex-col items-center";
        c.innerHTML = `<span class="text-[11px] font-semibold ${col}">${lbl}${extra ? ` <span class="text-[9px] text-amber-300">(+${extra})</span>` : ""}</span>
          <div class="flex items-center gap-2.5 mt-1.5">
            <button type="button" class="w-7 h-7 rounded bg-stone-800 hover:bg-stone-700 font-bold disabled:opacity-30" ${creation.bonus[k]<=0?"disabled":""}>-</button>
            <span class="font-display text-lg font-bold text-amber-100 w-6 text-center">${val}</span>
            <button type="button" class="w-7 h-7 rounded bg-stone-800 hover:bg-amber-800 font-bold disabled:opacity-30" ${creation.pts<=0?"disabled":""}>+</button>
          </div>`;
        const btns = c.querySelectorAll("button");
        btns[0].onclick = () => { if (creation.bonus[k]>0) { creation.bonus[k]--; creation.pts++; initCreation(); } };
        btns[1].onclick = () => { if (creation.pts>0) { creation.bonus[k]++; creation.pts--; initCreation(); } };
        sb.appendChild(c);
      });

      // Skills
      document.getElementById("skill-counter").textContent = `${creation.skills.length}/2`;
      const skEl = document.getElementById("skills-selector");
      skEl.innerHTML = "";
      skEl.onmouseleave = () => hideSubclassTooltip();
      SKILLS_LIST.forEach(sk => {
        const on = creation.skills.includes(sk.name);
        const b = document.createElement("button");
        b.type = "button";
        b.className = `text-left p-2 rounded-xl border text-xs transition ${on ? "bg-amber-900/35 border-amber-400 text-amber-100" : "bg-stone-900 border-stone-800 text-stone-300 hover:border-teal-600/60"}`;
        b.innerHTML = `<div class="font-bold ${on?"text-amber-300":""}">${on?"✓ ":""}${sk.icon ? `${sk.icon} ` : ""}${sk.name}</div><div class="text-[10px] text-stone-400 line-clamp-2">${sk.desc}</div>`;
        b.onmouseenter = (e) => { sfx("hover"); showSkillTooltip(sk, e); };
        b.onmousemove = (e) => positionSubclassTooltip(e);
        b.onmouseleave = () => hideSubclassTooltip();
        b.onblur = () => hideSubclassTooltip();
        b.onclick = () => {
          hideSubclassTooltip();
          if (on) creation.skills = creation.skills.filter(x => x !== sk.name);
          else if (creation.skills.length < 2) creation.skills.push(sk.name);
          else toast("Deselect a skill first (max 2 starting skills).", "info");
          initCreation();
        };
        skEl.appendChild(b);
      });

      // Spells & Abilities (Pick any 2 combined across Starter Spells and Starter Abilities!)
      if (!Array.isArray(creation.abilities)) creation.abilities = [];
      const totalMagicAndMartial = creation.spells.length + creation.abilities.length;
      document.getElementById("spell-counter").textContent = `${totalMagicAndMartial}/2`;
      const spEl = document.getElementById("spells-selector");
      spEl.innerHTML = "";
      spEl.onmouseleave = () => hideSubclassTooltip();
      SPELLS_LIST.filter(sp => !sp.scrollOnly).forEach(sp => {
        const on = creation.spells.includes(sp.name);
        const b = document.createElement("button");
        b.type = "button";
        b.className = `text-left p-2 rounded-xl border text-xs transition ${on ? "bg-sky-950/60 border-sky-400 text-sky-100" : "bg-stone-900 border-stone-800 text-stone-300 hover:border-sky-600/60"}`;
        b.innerHTML = `<div class="flex justify-between font-bold ${on?"text-sky-300":""}"><span>${on?"✓ ":""}${sp.icon ? `${sp.icon} ` : ""}${sp.name}</span><span class="text-[10px]">${sp.mp} MP</span></div><div class="text-[10px] text-stone-400 line-clamp-2">${sp.desc}</div>`;
        b.onmouseenter = (e) => { sfx("hover"); showSpellTooltip(sp, e); };
        b.onmousemove = (e) => positionSubclassTooltip(e);
        b.onmouseleave = () => hideSubclassTooltip();
        b.onblur = () => hideSubclassTooltip();
        b.onclick = () => {
          hideSubclassTooltip();
          const curTotal = creation.spells.length + creation.abilities.length;
          if (on) creation.spells = creation.spells.filter(x => x !== sp.name);
          else if (curTotal < 2) creation.spells.push(sp.name);
          else toast("Deselect a spell or ability first (max 2 starting choices).", "info");
          initCreation();
        };
        spEl.appendChild(b);
      });

      const abSelEl = document.getElementById("abilities-selector");
      if (abSelEl) {
        abSelEl.innerHTML = "";
        abSelEl.onmouseleave = () => hideSubclassTooltip();
        ABILITIES_LIST.filter(ab => !ab.manualOnly).forEach(ab => {
          const on = creation.abilities.includes(ab.name);
          const b = document.createElement("button");
          b.type = "button";
          b.className = `text-left p-2 rounded-xl border text-xs transition ${on ? "bg-orange-950/65 border-orange-400 text-orange-100" : "bg-stone-900 border-stone-800 text-stone-300 hover:border-orange-600/60"}`;
          b.innerHTML = `<div class="flex justify-between font-bold ${on?"text-orange-300":""}"><span>${on?"✓ ":""}${ab.icon ? `${ab.icon} ` : ""}${ab.name}</span><span class="text-[10px] text-orange-300/90">⏳ ${ab.cooldown || 3}t CD</span></div><div class="text-[10px] text-stone-400 line-clamp-2">${ab.desc}</div>`;
          b.onmouseenter = (e) => { sfx("hover"); showAbilityTooltip(ab, e); };
          b.onmousemove = (e) => positionSubclassTooltip(e);
          b.onmouseleave = () => hideSubclassTooltip();
          b.onblur = () => hideSubclassTooltip();
          b.onclick = () => {
            hideSubclassTooltip();
            const curTotal = creation.spells.length + creation.abilities.length;
            if (on) creation.abilities = creation.abilities.filter(x => x !== ab.name);
            else if (curTotal < 2) creation.abilities.push(ab.name);
            else toast("Deselect a spell or ability first (max 2 starting choices).", "info");
            initCreation();
          };
          abSelEl.appendChild(b);
        });
      }

      // Preview
      const mock = {
        level: 1,
        subclassId: creation.subclassId,
        bonusHp: (arch.bonusHp || 0) + (race?.bonusHp || 0),
        bonusMp: (arch.bonusMp || 0) + (race?.bonusMp || 0),
        bonusAc: (arch.bonusAc || 0) + (race?.bonusAc || 0),
        bonusAtk: (arch.bonusAtk || 0) + (race?.bonusAtk || 0),
        bossKills: 0,
        equipment: { ...arch.gear },
        shieldTurns: 0,
        evadeTurns: 0,
        baseStats: {
          might: 5 + creation.bonus.might + getStatExtra("might"),
          agility: 5 + creation.bonus.agility + getStatExtra("agility"),
          arcana: 5 + creation.bonus.arcana + getStatExtra("arcana"),
          spirit: 5 + creation.bonus.spirit + getStatExtra("spirit"),
          luck: 5 + creation.bonus.luck + getStatExtra("luck")
        }
      };
      const d = getDerived(mock);
      document.getElementById("preview-hp").textContent = d.maxHp;
      document.getElementById("preview-mp").textContent = d.maxMp;
      document.getElementById("preview-ac").textContent = d.ac;
      document.getElementById("preview-atk").textContent = `+${d.atk}`;
      const pht = document.getElementById("preview-hero-token");
      if (pht) {
        const rId = creation.raceId || "human";
        const cId = creation.archId || "warrior";
        setImgWithFallback(pht, `images/tokens/${rId}_${cId}.png`, `images/tokens/classes/${cId}.png`);
      }

      // Refresh inline validation checklist if currently shown
      const valBox = document.getElementById("creation-validation-msg");
      if (valBox && !valBox.classList.contains("hidden")) {
        const missing = getCreationMissingItems();
        if (missing.length === 0) valBox.classList.add("hidden");
        else renderCreationValidation(missing);
      }
    }

    function getCreationMissingItems() {
      const missing = [];
      const nameVal = document.getElementById("char-name").value.trim();
      if (!nameVal) missing.push("Enter a Hero Name.");
      if (creation.pts > 0) missing.push(`Spend all remaining Core Attribute points (${creation.pts} point${creation.pts === 1 ? "" : "s"} left).`);
      if (creation.skills.length < 2) missing.push(`Select ${2 - creation.skills.length} more Starting Skill${2 - creation.skills.length === 1 ? "" : "s"} (${creation.skills.length}/2 selected).`);
      const totalStarterPick = creation.spells.length + (creation.abilities?.length || 0);
      if (totalStarterPick < 2) missing.push(`Select ${2 - totalStarterPick} more Starting Spell or Ability (${totalStarterPick}/2 selected).`);
      return missing;
    }

    function renderCreationValidation(missing) {
      const valBox = document.getElementById("creation-validation-msg");
      if (!valBox) return;
      valBox.innerHTML = `
        <div class="font-display font-bold text-rose-300">⚠️ Finish building your character before entering Oakhaven:</div>
        <ul class="list-disc pl-5 space-y-0.5 text-rose-100/95">
          ${missing.map(m => `<li>${m}</li>`).join("")}
        </ul>
      `;
      valBox.classList.remove("hidden");
    }

    function startNewHero() {
      const missing = getCreationMissingItems();
      if (missing.length > 0) {
        renderCreationValidation(missing);
        toast(missing[0], "bad");
        document.getElementById("creation-validation-msg").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      document.getElementById("creation-validation-msg").classList.add("hidden");

      const arch = ARCHETYPES.find(x => x.id === creation.archId) || ARCHETYPES[0];
      const race = RACES.find(x => x.id === creation.raceId) || null;
      const sub = SUBCLASSES.find(x => x.id === creation.subclassId) || null;
      const getStatExtra = (k) =>
        (k === "luck" ? (arch.bonusLuck || 0) : 0) +
        (race?.statBonuses?.[k] || 0);

      const name = document.getElementById("char-name").value.trim();
      const lvl1Pool = Object.values(ADVENTURES).filter(
        adv => adv && !adv.reqQuest && (adv.recommendedLevel || 1) === 1
      );
      const starterQuest = lvl1Pool.length
        ? lvl1Pool[Math.floor(Math.random() * lvl1Pool.length)].id
        : "malakor";
      const startingQuests = [starterQuest];

      state = {
        name,
        classId: arch.id,
        className: arch.name,
        raceId: race?.id || null,
        raceName: race?.name || "",
        subclassId: sub?.id || null,
        subclassName: sub?.name || "",
        difficulty: creation.difficulty || "veteran",
        activeModifiers: [],
        hardcore: !!creation.hardcore,
        level: 1, xp: 0, unspentStatPts: 0,
        baseStats: {
          might: 5 + creation.bonus.might + getStatExtra("might"),
          agility: 5 + creation.bonus.agility + getStatExtra("agility"),
          arcana: 5 + creation.bonus.arcana + getStatExtra("arcana"),
          spirit: 5 + creation.bonus.spirit + getStatExtra("spirit"),
          luck: 5 + creation.bonus.luck + getStatExtra("luck")
        },
        currentLuck: 5 + creation.bonus.luck + getStatExtra("luck"),
        bonusHp: (arch.bonusHp || 0) + (race?.bonusHp || 0),
        bonusMp: (arch.bonusMp || 0) + (race?.bonusMp || 0),
        bonusAc: (arch.bonusAc || 0) + (race?.bonusAc || 0),
        bonusAtk: (arch.bonusAtk || 0) + (race?.bonusAtk || 0),
        bossKills: 0,
        hp: 0, mp: 0, gold: 35 + (race?.bonusGold || 0),
        skills: [...creation.skills],
        spells: [...creation.spells],
        preparedSpells: [...creation.spells].slice(0, MAX_PREPARED_SPELLS),
        abilities: [...(creation.abilities || [])],
        preparedAbilities: [...(creation.abilities || [])].slice(0, MAX_PREPARED_ABILITIES),
        guildStatUpgrades: { might: 0, agility: 0, arcana: 0, spirit: 0, luck: 0 },
        guildSkillsLearned: 0,
        guildSpellsLearned: 0,
        guildAbilitiesLearned: 0,
        equipment: { ...arch.gear },
        backpack: ["health_potion", "health_potion", "torch"],
        stash: [], vaultGold: 0,
        blessing: null, templeBlessed: false, innBuff: null, innRested: false, shieldTurns: 0, evadeTurns: 0,
        discoveredQuests: startingQuests,
        completedQuests: {},
        questJournal: [], // { advId: trophyName }
        kills: 0, deaths: 0,
        party: [],
        sharedPouch: [],
        tavernAdventurers: [],
        tavernTipRevealed: false,
        pendingPartyUpkeep: false,
        tripSkillChecksUsed: {},
        mode: "town",
        townPos: { x: 11, y: 11 },
        activeAdv: null,
        log: []
      };
      applySharedVaultToState(state);
      window.OAKHAVEN?.Party?.ensurePartyState?.(state, ITEMS_DB);
      const d = getDerived(state);
      state.hp = d.maxHp; state.mp = d.maxMp; state.currentLuck = d.maxLuck;
      rollTavernPatrons();

      state.mode = "town";
      saveToSlot(activeSaveSlot, true);
      addLog(`${state.name} arrives in the frontier town of Oakhaven.`, "gold");
      saveToSlot(activeSaveSlot, true);
      showMainScreen();
      enterTown("square");
    }

    function showMainScreen() {
      document.getElementById("launch-screen")?.classList.add("hidden");
      document.getElementById("creation-screen").classList.add("hidden");
      document.getElementById("main-screen").classList.remove("hidden");
      document.getElementById("btn-save")?.classList.remove("hidden");
      document.getElementById("header-quests-badge")?.classList.remove("hidden");
      document.getElementById("btn-toggle-sheet")?.classList.remove("hidden");
    }

    /* ------------------------------------------------------------
       7. OAKHAVEN INTERACTIVE TOWN MAP & BUILDING POPUPS
       ------------------------------------------------------------ */
    function getMapTile(x, y) {
      if (x < 0 || y < 0 || x >= MAP_COLS || y >= MAP_ROWS) return ".";
      return TOWN_MAP_LAYOUT[y][x] || ".";
    }

    function isTileWalkable(x, y) {
      return getMapTile(x, y) !== ".";
    }

    function enterTownInterior(districtId) {
      const TI = window.OAKHAVEN?.Interiors;
      if (!TI) return openBuildingModal(districtId);
      clearPendingPartyMove(false);
      const info = Object.values(TILE_TO_BUILDING).find(b => b.id === districtId) || TILE_TO_BUILDING.Q;
      currentDistrict = info.id;
      stopAutoWalk();
      townCameraOx = null;
      townCameraManualPan = false;
      sfx("door");
      if (info.id === "tavern") bgm("tavern");
      if (window.OAKHAVEN_AUDIO?.resolveAmbienceForContext) {
        amb(window.OAKHAVEN_AUDIO.resolveAmbienceForContext(info.id));
      }
      if (TI.enter(info.id)) {
        updateMapHud();
        renderPartyBar();
        return true;
      }
      return openBuildingModal(districtId);
    }

    let focusedInteriorNpc = null;

    function openBuildingModal(districtId, opts = {}) {
      const info = Object.values(TILE_TO_BUILDING).find(b => b.id === districtId) || TILE_TO_BUILDING.Q;
      currentDistrict = info.id;
      focusedInteriorNpc = opts.focusNpc || null;
      if (opts.patronId) {
        const pNpc = TAVERN_NPCS.find(n => n.id === opts.patronId);
        activeNpcDialogue = pNpc ? { npcId: pNpc.id, text: pNpc.greeting } : null;
        if (pNpc) {
          window.OAKHAVEN_NARRATOR?.speakAs(pNpc.id, pNpc.greeting, { name: pNpc.name, role: pNpc.role, autoOnly: true });
        }
      } else if (opts.tavernMode === "inn") {
        const bram = TAVERN_NPCS.find(n => n.id === "bram");
        activeNpcDialogue = bram ? { npcId: bram.id, text: bram.greeting } : null;
      } else {
        activeNpcDialogue = null;
      }
      buildingModalOpen = true;
      stopAutoWalk();
      if (window.OAKHAVEN?.Interiors?.active) window.OAKHAVEN.Interiors.stopWalk();
      sfx("door");
      if (info.id === "tavern") bgm("tavern");
      if (window.OAKHAVEN_AUDIO?.resolveAmbienceForContext) {
        amb(window.OAKHAVEN_AUDIO.resolveAmbienceForContext(info.id));
      }

      const modalIcon = opts.focusNpc?.icon || info.icon;
      const modalTitle = opts.focusNpc?.name ? `${opts.focusNpc.name} — ${opts.focusNpc.role || info.name}` : info.name;
      document.getElementById("building-modal-icon").textContent = modalIcon;
      document.getElementById("building-modal-title").textContent = modalTitle;

      // Update interior illustration backdrop & banner
      const bgImg = document.getElementById("building-bg-img");
      const bannerImg = document.getElementById("building-banner-img");
      if (bgImg && info.img) bgImg.src = info.img;
      if (bannerImg && info.img) bannerImg.src = info.img;

      renderActiveBuildingContent();

      // Smooth fade transition: fade out full-screen map, fade in location interior
      const townView = document.getElementById("town-hub-view");
      if (townView) {
        townView.classList.remove("opacity-100");
        townView.classList.add("opacity-0");
      }
      const modal = document.getElementById("modal-building");
      if (modal) {
        modal.classList.remove("opacity-0", "pointer-events-none");
        modal.classList.add("opacity-100", "pointer-events-auto");
      }
    }

    let lastTownAutoSpokenKey = "";

    function closeBuildingModal() {
      window.OAKHAVEN_NARRATOR?.stop(true);
      lastTownAutoSpokenKey = "";
      focusedInteriorNpc = null;
      const wasOpen = buildingModalOpen;
      buildingModalOpen = false;
      const modal = document.getElementById("modal-building");
      if (modal) {
        modal.classList.remove("opacity-100", "pointer-events-auto");
        modal.classList.add("opacity-0", "pointer-events-none");
      }
      const townView = document.getElementById("town-hub-view");
      if (townView) {
        townView.classList.remove("opacity-0");
        townView.classList.add("opacity-100");
      }
      if (wasOpen) {
        sfx("door");
        const inTavernInterior = window.OAKHAVEN?.Interiors?.active && window.OAKHAVEN.Interiors.locationId === "tavern";
        if (inTavernInterior) window.OAKHAVEN.Interiors.refreshTavernPatrons(false);
        if (state && state.mode === "town" && !inTavernInterior) bgm("town");
        if (state && state.mode === "town") {
          const TI = window.OAKHAVEN?.Interiors;
          if (TI?.active && window.OAKHAVEN_AUDIO?.resolveAmbienceForContext) {
            amb(window.OAKHAVEN_AUDIO.resolveAmbienceForContext(TI.locationId, TI.def?.zoneId, TI.def?.name));
          } else {
            amb("village");
          }
        }
      }
      updateMapHud();
    }

    function renderActiveBuildingContent() {
      const box = document.getElementById("town-district-content");
      if (!box) return;
      if (currentDistrict === "square") renderDistrictSquare(box);
      else if (currentDistrict === "tavern") renderDistrictTavern(box);
      else if (currentDistrict === "outskirts") renderDistrictOutskirts(box);
      else if (currentDistrict === "market") renderDistrictMarket(box);
      else if (currentDistrict === "guild") renderDistrictGuild(box);
      else if (currentDistrict === "forge") renderDistrictForge(box);
      else if (currentDistrict === "stash") renderDistrictStash(box);
      else if (currentDistrict === "temple") renderDistrictTemple(box);
    }

    function stopAutoWalk() {
      walkQueue = [];
      if (walkTimer) {
        clearTimeout(walkTimer);
        walkTimer = null;
      }
    }

    function movePlayer(dx, dy) {
      if (!state || state.mode !== "town" || buildingModalOpen) return false;
      if (!state.townPos) state.townPos = { x: 11, y: 11 };

      const nx = state.townPos.x + dx;
      const ny = state.townPos.y + dy;

      if (!isTileWalkable(nx, ny)) {
        // Invisible wall bump feedback
        bumpOffset = { x: dx * 0.25, y: dy * 0.25 };
        setTimeout(() => { bumpOffset = { x: 0, y: 0 }; }, 110);
        return false;
      }

      townHeroTrail.unshift({ x: state.townPos.x, y: state.townPos.y });
      if (townHeroTrail.length > 14) townHeroTrail.length = 14;
      state.townPos = { x: nx, y: ny };
      updateTownPartyFollowers();
      sfx("step");
      updateMapHud();

      const tile = getMapTile(nx, ny);
      if (TILE_TO_BUILDING[tile]) {
        enterTownInterior(TILE_TO_BUILDING[tile].id);
      }
      return true;
    }

    function findPathBFS(sx, sy, tx, ty) {
      if (!isTileWalkable(tx, ty)) return [];
      if (sx === tx && sy === ty) return [];
      const visited = new Set([`${sx},${sy}`]);
      const queue = [[sx, sy, []]];
      const dirs = [[0,-1],[0,1],[-1,0],[1,0]];
      while (queue.length > 0) {
        const [cx, cy, path] = queue.shift();
        for (const [dx, dy] of dirs) {
          const nx = cx + dx, ny = cy + dy;
          const key = `${nx},${ny}`;
          if (!isTileWalkable(nx, ny) || visited.has(key)) continue;
          // Avoid routing through other building triggers unless it is the clicked destination
          const tile = getMapTile(nx, ny);
          const isDest = (nx === tx && ny === ty);
          if (TILE_TO_BUILDING[tile] && !isDest) continue;
          const nextPath = [...path, { dx, dy }];
          if (isDest) return nextPath;
          visited.add(key);
          queue.push([nx, ny, nextPath]);
        }
      }
      return [];
    }

    function walkToTile(tx, ty) {
      if (!state || state.mode !== "town" || buildingModalOpen) return;
      stopAutoWalk();
      if (!state.townPos) state.townPos = { x: 11, y: 11 };

      // If clicking the exact building tile the hero is already standing on, enter its interior
      if (tx === state.townPos.x && ty === state.townPos.y) {
        const t = getMapTile(tx, ty);
        if (TILE_TO_BUILDING[t]) enterTownInterior(TILE_TO_BUILDING[t].id);
        return;
      }

      const path = findPathBFS(state.townPos.x, state.townPos.y, tx, ty);
      if (!path.length) {
        // Visual bump if clicking an impassable area
        toast("That area is off the town path.", "info");
        return;
      }
      walkQueue = path;
      stepWalkQueue();
    }

    function stepWalkQueue() {
      if (!walkQueue.length || buildingModalOpen || !state || state.mode !== "town") {
        stopAutoWalk();
        return;
      }
      const next = walkQueue.shift();
      const moved = movePlayer(next.dx, next.dy);
      if (moved && walkQueue.length && !buildingModalOpen) {
        walkTimer = setTimeout(stepWalkQueue, 120);
      } else {
        stopAutoWalk();
      }
    }

    function ensureWorldTileDiscovered(tileId) {
      if (!state || !tileId) return;
      if (!Array.isArray(state.discoveredWorldTiles)) {
        state.discoveredWorldTiles = ["oakhaven", "outskirts"];
      }
      if (!state.discoveredWorldTiles.includes(tileId)) {
        state.discoveredWorldTiles.push(tileId);
        const tile = window.OAKHAVEN?.worldMap?.BY_ID?.[tileId];
        if (tile) {
          addLog(`Charted new frontier region on the World Map: ${tile.icon} ${tile.name}!`, "gold");
        }
      }
    }

    function useOutskirtsLandmark() {
      const TI = window.OAKHAVEN?.Interiors;
      if (!state || !TI || !TI.active || !TI.def) return;
      const tile = window.OAKHAVEN?.worldMap?.BY_ID?.[TI.def.id];
      const lm = tile?.landmark;
      if (!lm) return;

      if (lm.type === "camp") {
        const exp = state.outskirtsExpedition;
        if (exp && exp.campRestedAt?.[tile.id]) {
          toast("🔥 You have already rested at this campfire on this expedition.", "info");
          return;
        }
        const maxHp = getEffectiveMaxHp();
        const maxMp = getEffectiveMaxMp();
        const herbRestBonus = partyHasSkill("Herbalism") ? 3 : 0;
        const healHp = Math.max(1, Math.round(maxHp * 0.35)) + herbRestBonus;
        const healMp = Math.max(1, Math.round(maxMp * 0.35));
        state.hp = Math.min(maxHp, (state.hp || 0) + healHp);
        state.mp = Math.min(maxMp, (state.mp || 0) + healMp);
        if (exp) {
          exp.campRestedAt = exp.campRestedAt || {};
          exp.campRestedAt[tile.id] = true;
        }
        sfx("heal");
        renderSheet();
        updateMapHud();
        addLog(`Rested at ${lm.name}: recovered +${healHp} HP and +${healMp} MP.`, "good");
        toast(`🔥 Short Rest at ${lm.name}: +${healHp} HP & +${healMp} MP!`, "good");
      } else if (lm.type === "waystone") {
        const carried = Math.max(0, Math.floor(state.gold || 0));
        if (carried <= 0) {
          toast("🏛️ Your coin purse is empty — no gold to send to your Vault.", "info");
          return;
        }
        state.gold = 0;
        state.vaultGold = (state.vaultGold || 0) + carried;
        sfx("coin");
        renderSheet();
        updateMapHud();
        addLog(`Channeled ${carried} GP through the ${lm.name} into your Oakhaven Vault.`, "gold");
        toast(`🏛️ Sent ${carried} GP safely to your Oakhaven Vault!`, "good");
      }
    }

    function updateMapHud() {
      if (!state) return;
      const TI = window.OAKHAVEN?.Interiors;
      const reenterBtn = document.getElementById("btn-reenter-building");
      const landmarkBtn = document.getElementById("btn-outskirts-landmark");
      if (TI && TI.active && TI.def) {
        const exp = state.outskirtsExpedition;
        const isOutskirtsMap = String(TI.def.id || "").startsWith("outskirts");
        const progTxt = (isOutskirtsMap && exp && exp.mode === "trail")
          ? ` • 🗺️ ${exp.mapsVisited || 0}/${exp.maxMaps || 6} • ⚔️ ${exp.encountersDone || 0}/${exp.encountersTarget || 4}`
          : "";
        document.getElementById("map-location-label").textContent = `${TI.def.icon} ${TI.def.name}${progTxt}`;
        document.getElementById("map-coords-label").textContent = `(${TI.hero.x}, ${TI.hero.y})`;
        reenterBtn.classList.remove("hidden");
        reenterBtn.textContent = "← Exit to Oakhaven";

        if (landmarkBtn) {
          const tile = window.OAKHAVEN?.worldMap?.BY_ID?.[TI.def.id];
          const lm = tile?.landmark;
          if (lm && isOutskirtsMap) {
            landmarkBtn.classList.remove("hidden");
            if (lm.type === "camp") {
              const used = !!(exp && exp.campRestedAt?.[tile.id]);
              landmarkBtn.textContent = used ? "🔥 Camp Rested" : "🔥 Short Rest (+35%)";
              landmarkBtn.title = lm.desc;
            } else if (lm.type === "waystone") {
              landmarkBtn.textContent = `🏛️ Bank Gold (${state.gold || 0} GP)`;
              landmarkBtn.title = lm.desc;
            }
          } else {
            landmarkBtn.classList.add("hidden");
          }
        }
        return;
      }
      if (landmarkBtn) landmarkBtn.classList.add("hidden");
      if (!state.townPos) state.townPos = { x: 11, y: 11 };
      const { x, y } = state.townPos;
      const tile = getMapTile(x, y);
      const bldg = TILE_TO_BUILDING[tile];
      document.getElementById("map-location-label").textContent = bldg ? `${bldg.icon} ${bldg.name}` : "Oakhaven Town Path";
      document.getElementById("map-coords-label").textContent = `(${x}, ${y})`;

      if (bldg) {
        reenterBtn.classList.remove("hidden");
        reenterBtn.textContent = `Enter ${bldg.name.split(" ")[0]}`;
      } else {
        reenterBtn.classList.add("hidden");
      }
    }

    function drawFallbackTownMap(ctx, w, h) {
      const cw = w / MAP_COLS;
      const ch = h / MAP_ROWS;

      // Lush grass backdrop
      ctx.fillStyle = "#3a4f2d";
      ctx.fillRect(0, 0, w, h);

      // Stylized river at bottom-left
      ctx.strokeStyle = "#3b768f";
      ctx.lineWidth = cw * 1.9;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.68);
      ctx.quadraticCurveTo(w * 0.25, h * 0.85, w * 0.55, h * 1.05);
      ctx.stroke();

      // Draw walkable dirt/cobblestone paths
      for (let y = 0; y < MAP_ROWS; y++) {
        for (let x = 0; x < MAP_COLS; x++) {
          const t = getMapTile(x, y);
          if (t !== ".") {
            ctx.fillStyle = t === "#" ? "#c8a978" : "#d9b77a";
            ctx.fillRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
          }
        }
      }

      // Central Oak Tree
      ctx.fillStyle = "#2b5e27";
      ctx.beginPath();
      ctx.arc(11.5 * cw, 8.7 * ch, cw * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Stylized Building Footprints & Labels
      const landmarks = [
        { x: 3.5, y: 2.5, w: 5.2, h: 4.0, color: "#7a4a2b", label: "Rusty Flagon" },
        { x: 11.8, y: 2.8, w: 2.6, h: 2.4, color: "#6e7378", label: "Stash Vault" },
        { x: 18.2, y: 2.2, w: 3.2, h: 1.8, color: "#567044", label: "Outskirts" },
        { x: 15.8, y: 6.8, w: 3.5, h: 3.8, color: "#8c3b3b", label: "Market" },
        { x: 18.8, y: 11.8, w: 4.0, h: 3.6, color: "#c2ab7c", label: "Dawn Temple" },
        { x: 9.8, y: 12.2, w: 4.2, h: 3.2, color: "#5e4638", label: "Forge & Craft" },
        { x: 2.8, y: 9.2, w: 4.2, h: 3.4, color: "#6b4f3a", label: "Guildhall" },
        { x: 9.8, y: 9.6, w: 3.4, h: 1.1, color: "rgba(30,22,14,0.7)", label: "Town Square" }
      ];
      landmarks.forEach(l => {
        ctx.fillStyle = l.color;
        ctx.strokeStyle = "#1f160d";
        ctx.lineWidth = 2;
        ctx.fillRect(l.x * cw, l.y * ch, l.w * cw, l.h * ch);
        ctx.strokeRect(l.x * cw, l.y * ch, l.w * cw, l.h * ch);

        ctx.fillStyle = "#fff5dd";
        ctx.font = `bold ${Math.max(10, Math.round(cw * 0.42))}px Cinzel, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(l.label, (l.x + l.w / 2) * cw, (l.y + l.h / 2) * ch);
      });
    }

    let mapCanvasCachedW = 0;
    let mapCanvasCachedH = 0;
    let mapLastDrawTs = 0;
    const MAP_MODAL_IDS = ["modal-menu", "modal-journal", "modal-slots", "modal-rules", "modal-help", "modal-io", "inventory-full-modal", "modal-vault-tab", "modal-companion-sheet", "modal-recruit-inspect", "modal-party-upkeep", "modal-skill-check-picker", "modal-sheet-help", "modal-hall-of-legends"];

    function isAnyBlockingModalOpen() {
      if (buildingModalOpen) return true;
      for (const id of MAP_MODAL_IDS) {
        const el = document.getElementById(id);
        if (el && !el.classList.contains("hidden")) return true;
      }
      return false;
    }

    function invalidateMapCanvasSize() {
      mapCanvasCachedW = 0;
      mapCanvasCachedH = 0;
    }
    window.addEventListener("resize", invalidateMapCanvasSize, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (mapAnimFrame) { cancelAnimationFrame(mapAnimFrame); mapAnimFrame = null; }
      } else if (state && state.mode === "town" && !mapAnimFrame) {
        invalidateMapCanvasSize();
        startMapLoop();
      }
    });

    // ------------------------------------------------------------
    // LIVING TOWN AMBIENT ANIMATIONS (DRAWN ABOVE HERO TOKEN LAYER)
    // ------------------------------------------------------------
    const TOWN_AMBIENT = {
      initialized: false,
      lastTs: 0,
      smoke: [],
      embers: [],
      leaves: [],
      ripples: [],
      birds: [],
      nextBirdTs: 0,
      chimneys: [
        { x: 0.215, y: 0.195, rate: 0.55, size: 1.0, dark: false }, // Rusty Flagon Tavern
        { x: 0.160, y: 0.515, rate: 0.35, size: 0.85, dark: false }, // Guildhall
        { x: 0.558, y: 0.700, rate: 0.95, size: 1.25, dark: true }   // Forge & Craft
      ],
      torches: [
        { x: 0.270, y: 0.768, r: 0.018, phase: 0.0 },  // Bridge NW pillar
        { x: 0.317, y: 0.808, r: 0.018, phase: 1.4 },  // Bridge NE pillar
        { x: 0.175, y: 0.880, r: 0.018, phase: 2.7 },  // Bridge SW pillar
        { x: 0.220, y: 0.918, r: 0.018, phase: 4.1 },  // Bridge SE pillar
        { x: 0.512, y: 0.305, r: 0.014, phase: 0.9 },  // Stash Vault left sconce
        { x: 0.562, y: 0.320, r: 0.014, phase: 3.3 },  // Stash Vault right sconce
        { x: 0.382, y: 0.375, r: 0.016, phase: 5.2 }   // Rusty Flagon porch lantern
      ]
    };

    function initTownAmbient(ts) {
      TOWN_AMBIENT.initialized = true;
      TOWN_AMBIENT.lastTs = ts;
      TOWN_AMBIENT.smoke = [];
      TOWN_AMBIENT.embers = [];
      TOWN_AMBIENT.leaves = [];
      TOWN_AMBIENT.ripples = [];
      TOWN_AMBIENT.birds = [];
      // First bird flock arrives shortly after entering town, then every 20–40s
      TOWN_AMBIENT.nextBirdTs = ts + 5000 + Math.random() * 4000;

      // Seed initial chimney smoke so chimneys are already gently smoking on load
      TOWN_AMBIENT.chimneys.forEach((ch) => {
        for (let i = 0; i < 7; i++) {
          const age = i / 7;
          TOWN_AMBIENT.smoke.push({
            x: ch.x + age * 0.032 + (Math.random() - 0.5) * 0.008,
            y: ch.y - age * 0.085,
            vx: 0.006 + Math.random() * 0.004,
            vy: -(0.014 + Math.random() * 0.007),
            age,
            life: 4.5 + Math.random() * 2.0,
            size: ch.size * (0.007 + Math.random() * 0.004),
            dark: ch.dark,
            sway: Math.random() * Math.PI * 2
          });
        }
      });

      // Seed initial forge embers
      for (let i = 0; i < 14; i++) {
        TOWN_AMBIENT.embers.push({
          x: 0.535 + (Math.random() - 0.5) * 0.022,
          y: 0.840 - Math.random() * 0.055,
          vx: (Math.random() - 0.35) * 0.012,
          vy: -(0.018 + Math.random() * 0.022),
          age: Math.random(),
          life: 1.6 + Math.random() * 1.4,
          size: 1.2 + Math.random() * 1.6,
          twinkle: Math.random() * Math.PI * 2
        });
      }

      // Seed drifting sunlit oak leaves & forest motes
      for (let i = 0; i < 12; i++) {
        TOWN_AMBIENT.leaves.push({
          x: Math.random(),
          y: Math.random(),
          vx: 0.006 + Math.random() * 0.008,
          vy: 0.003 + Math.random() * 0.005,
          phase: Math.random() * Math.PI * 2,
          size: 1.6 + Math.random() * 2.0,
          isLeaf: i < 7
        });
      }

      // Seed river shimmer ripples along the bottom-left stream
      for (let i = 0; i < 14; i++) {
        TOWN_AMBIENT.ripples.push({
          t: Math.random(),
          offset: (Math.random() - 0.5) * 0.032,
          speed: 0.022 + Math.random() * 0.014,
          len: 0.014 + Math.random() * 0.016,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function spawnBirdFlock(ts) {
      const fromLeft = Math.random() < 0.5;
      const startX = fromLeft ? -0.06 : 1.06;
      const startY = 0.08 + Math.random() * 0.55;
      const endY = Math.max(0.06, Math.min(0.75, startY + (Math.random() - 0.5) * 0.32));
      const speed = 0.055 + Math.random() * 0.025; // ~14–19s across map
      const dir = fromLeft ? 1 : -1;
      const vx = dir * speed;
      const vy = ((endY - startY) / (1.12 / speed));
      const count = 2 + Math.floor(Math.random() * 3); // 2 to 4 birds

      for (let i = 0; i < count; i++) {
        const lag = i * 0.028 * -dir;
        const spreadY = (i === 0 ? 0 : (i % 2 === 1 ? -1 : 1) * (0.014 + i * 0.007));
        TOWN_AMBIENT.birds.push({
          x: startX + lag + (Math.random() - 0.5) * 0.01,
          y: startY + spreadY,
          vx: vx * (0.95 + Math.random() * 0.1),
          vy: vy + (Math.random() - 0.5) * 0.004,
          wingPhase: Math.random() * Math.PI * 2,
          wingSpeed: 6.5 + Math.random() * 2.5,
          scale: 0.85 + Math.random() * 0.3
        });
      }
      // Next flock in 20 to 40 seconds
      TOWN_AMBIENT.nextBirdTs = ts + 20000 + Math.random() * 20000;
    }

    function drawTownAmbientEffects(ctx, w, h, ts) {
      if (!TOWN_AMBIENT.initialized) initTownAmbient(ts);
      const dt = Math.min(0.1, Math.max(0.008, (ts - TOWN_AMBIENT.lastTs) / 1000));
      TOWN_AMBIENT.lastTs = ts;
      const tSec = ts / 1000;
      const minDim = Math.min(w, h);

      ctx.save();

      // 1. River water shimmer ripples (flowing under the wooden bridge)
      for (const rp of TOWN_AMBIENT.ripples) {
        rp.t += rp.speed * dt;
        if (rp.t > 1) rp.t -= 1;
        // Quadratic river curve from (0.0, 0.72) through (0.28, 0.88) to (0.60, 1.00)
        const u = rp.t;
        const inv = 1 - u;
        const rx = inv * inv * 0.00 + 2 * inv * u * 0.27 + u * u * 0.60;
        const ry = inv * inv * 0.72 + 2 * inv * u * 0.88 + u * u * 1.00 + rp.offset;
        // Skip drawing over the bridge deck itself (x ~ 0.19..0.30)
        if (rx > 0.185 && rx < 0.305) continue;
        const alpha = Math.sin(u * Math.PI) * (0.28 + 0.18 * Math.sin(tSec * 2.4 + rp.phase));
        if (alpha <= 0.02) continue;
        ctx.strokeStyle = `rgba(224, 247, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(1, minDim * 0.0022);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(rx * w, ry * h);
        ctx.lineTo((rx + rp.len) * w, (ry + rp.len * 0.42) * h);
        ctx.stroke();
      }

      // 2. Forge hearth pulsing fire glow + rising glowing embers
      const fx = 0.535 * w;
      const fy = 0.840 * h;
      const forgePulse = 0.78 + 0.22 * Math.sin(tSec * 6.2) * Math.cos(tSec * 3.7);
      const forgeR = minDim * (0.075 + 0.012 * forgePulse);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, forgeR);
      fg.addColorStop(0, `rgba(255, 220, 110, ${(0.42 * forgePulse).toFixed(3)})`);
      fg.addColorStop(0.4, `rgba(255, 115, 25, ${(0.24 * forgePulse).toFixed(3)})`);
      fg.addColorStop(1, "rgba(255, 70, 0, 0)");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(fx, fy, forgeR, 0, Math.PI * 2);
      ctx.fill();

      // Update & draw rising forge embers (and occasional chimney sparks)
      if (TOWN_AMBIENT.embers.length < 18 && Math.random() < dt * 7) {
        const fromChimney = Math.random() < 0.28;
        TOWN_AMBIENT.embers.push({
          x: (fromChimney ? 0.558 : 0.535) + (Math.random() - 0.5) * 0.018,
          y: fromChimney ? 0.698 : 0.842,
          vx: (fromChimney ? 0.007 : 0.003) + (Math.random() - 0.5) * 0.012,
          vy: -(0.020 + Math.random() * 0.024),
          age: 0,
          life: 1.5 + Math.random() * 1.4,
          size: 1.1 + Math.random() * 1.7,
          twinkle: Math.random() * Math.PI * 2
        });
      }
      for (let i = TOWN_AMBIENT.embers.length - 1; i >= 0; i--) {
        const em = TOWN_AMBIENT.embers[i];
        em.age += dt / em.life;
        if (em.age >= 1) { TOWN_AMBIENT.embers.splice(i, 1); continue; }
        em.x += (em.vx + Math.sin(tSec * 4.5 + em.twinkle) * 0.004) * dt;
        em.y += em.vy * dt;
        const fade = Math.sin(em.age * Math.PI);
        const flicker = 0.65 + 0.35 * Math.sin(tSec * 14 + em.twinkle);
        const a = fade * flicker;
        const r = Math.max(1.0, em.size * (minDim / 720));
        ctx.fillStyle = em.age < 0.4
          ? `rgba(255, 240, 150, ${a.toFixed(3)})`
          : `rgba(255, 120, 30, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(em.x * w, em.y * h, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Flickering bridge torches, vault sconces & tavern lantern
      for (const tc of TOWN_AMBIENT.torches) {
        const fl = 0.72 + 0.28 * Math.sin(tSec * 7.5 + tc.phase) * Math.cos(tSec * 4.3 + tc.phase);
        const tr = minDim * tc.r * (0.9 + 0.2 * fl);
        const tg = ctx.createRadialGradient(tc.x * w, tc.y * h, 0.5, tc.x * w, tc.y * h, tr);
        tg.addColorStop(0, `rgba(255, 235, 160, ${(0.55 * fl).toFixed(3)})`);
        tg.addColorStop(0.45, `rgba(255, 145, 40, ${(0.24 * fl).toFixed(3)})`);
        tg.addColorStop(1, "rgba(255, 100, 10, 0)");
        ctx.fillStyle = tg;
        ctx.beginPath();
        ctx.arc(tc.x * w, tc.y * h, tr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle sunlit golden shimmer on Dawn Temple dome
      const domeGlint = 0.5 + 0.5 * Math.sin(tSec * 1.4);
      const dgR = minDim * 0.045;
      const dg = ctx.createRadialGradient(0.885 * w, 0.672 * h, 1, 0.885 * w, 0.672 * h, dgR);
      dg.addColorStop(0, `rgba(255, 244, 195, ${(0.22 * domeGlint).toFixed(3)})`);
      dg.addColorStop(1, "rgba(255, 215, 100, 0)");
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.arc(0.885 * w, 0.672 * h, dgR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 4. Chimney smoke wisps curling lazily upward with wind drift
      for (const ch of TOWN_AMBIENT.chimneys) {
        if (Math.random() < dt * ch.rate * 2.2) {
          TOWN_AMBIENT.smoke.push({
            x: ch.x + (Math.random() - 0.5) * 0.005,
            y: ch.y,
            vx: 0.0055 + Math.random() * 0.004,
            vy: -(0.013 + Math.random() * 0.007),
            age: 0,
            life: 4.6 + Math.random() * 2.2,
            size: ch.size * (0.0065 + Math.random() * 0.0035),
            dark: ch.dark,
            sway: Math.random() * Math.PI * 2
          });
        }
      }
      for (let i = TOWN_AMBIENT.smoke.length - 1; i >= 0; i--) {
        const sm = TOWN_AMBIENT.smoke[i];
        sm.age += dt / sm.life;
        if (sm.age >= 1) { TOWN_AMBIENT.smoke.splice(i, 1); continue; }
        sm.x += (sm.vx + Math.sin(tSec * 1.4 + sm.sway) * 0.003) * dt;
        sm.y += sm.vy * dt;
        const puffR = (sm.size * (1 + sm.age * 2.8)) * minDim;
        const alpha = Math.sin(sm.age * Math.PI) * (sm.dark ? 0.34 : 0.26);
        const sg = ctx.createRadialGradient(sm.x * w, sm.y * h, puffR * 0.1, sm.x * w, sm.y * h, puffR);
        if (sm.dark) {
          sg.addColorStop(0, `rgba(195, 190, 185, ${alpha.toFixed(3)})`);
          sg.addColorStop(0.55, `rgba(120, 118, 122, ${(alpha * 0.65).toFixed(3)})`);
          sg.addColorStop(1, "rgba(90, 90, 95, 0)");
        } else {
          sg.addColorStop(0, `rgba(242, 240, 232, ${alpha.toFixed(3)})`);
          sg.addColorStop(0.6, `rgba(205, 204, 198, ${(alpha * 0.55).toFixed(3)})`);
          sg.addColorStop(1, "rgba(190, 190, 190, 0)");
        }
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sm.x * w, sm.y * h, puffR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Drifting sunlit leaves & golden forest pollen
      for (const lf of TOWN_AMBIENT.leaves) {
        lf.x += (lf.vx + Math.sin(tSec * 1.1 + lf.phase) * 0.004) * dt;
        lf.y += (lf.vy + Math.cos(tSec * 1.5 + lf.phase) * 0.002) * dt;
        if (lf.x > 1.03) lf.x = -0.03;
        if (lf.y > 1.03) { lf.y = -0.03; lf.x = Math.random(); }
        const lx = lf.x * w;
        const ly = lf.y * h;
        const sc = minDim / 720;
        if (lf.isLeaf) {
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(tSec * 1.2 + lf.phase);
          ctx.fillStyle = "rgba(165, 195, 95, 0.55)";
          ctx.beginPath();
          ctx.ellipse(0, 0, lf.size * 1.3 * sc, lf.size * 0.6 * sc, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          const glow = 0.25 + 0.35 * Math.sin(tSec * 2.2 + lf.phase);
          ctx.fillStyle = `rgba(255, 240, 175, ${glow.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(lx, ly, lf.size * 0.65 * sc, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 6. Soaring birds flying across town every 20–40 seconds
      if (ts >= TOWN_AMBIENT.nextBirdTs && TOWN_AMBIENT.birds.length === 0) {
        spawnBirdFlock(ts);
      }
      for (let i = TOWN_AMBIENT.birds.length - 1; i >= 0; i--) {
        const b = TOWN_AMBIENT.birds[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.wingPhase += b.wingSpeed * dt;
        if (b.x < -0.12 || b.x > 1.12 || b.y < -0.12 || b.y > 1.12) {
          TOWN_AMBIENT.birds.splice(i, 1);
          continue;
        }
        const bx = b.x * w;
        const by = b.y * h;
        const angle = Math.atan2(b.vy * h, b.vx * w);
        const wing = Math.sin(b.wingPhase);
        const span = Math.max(5, 8.5 * b.scale * (minDim / 720));

        // Soft ground shadow offset below bird
        ctx.save();
        ctx.translate(bx + span * 0.9, by + span * 2.6);
        ctx.rotate(angle);
        ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
        ctx.beginPath();
        ctx.ellipse(0, 0, span * 0.55, span * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Bird silhouette with flapping wings
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(angle);
        ctx.strokeStyle = "rgba(28, 22, 18, 0.85)";
        ctx.lineWidth = Math.max(1.3, 1.8 * b.scale * (minDim / 720));
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const tipY = wing * span * 0.65;
        ctx.beginPath();
        ctx.moveTo(-span * 0.35, -span * 0.85 + tipY);
        ctx.quadraticCurveTo(span * 0.1, -span * 0.35 + tipY * 0.4, span * 0.3, 0);
        ctx.quadraticCurveTo(span * 0.1, span * 0.35 - tipY * 0.4, -span * 0.35, span * 0.85 - tipY);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }

    // Responsive Aspect-Locked Town & Interior Camera (prevents stretching on portrait phones like Pixel 9)
    let townCameraMode = "follow"; // "follow" (portrait auto-follow + 1-finger pan) | "fit" (whole map)
    let townCameraOx = null;
    let townCameraManualPan = false;
    let lastTownViewport = { ox: 0, oy: 0, drawW: 1, drawH: 1, isPortrait: false };

    function computeTownViewport(w, h, isInterior) {
      const mapAspect = isInterior
        ? (18 / 12)
        : (mapImageReady && mapImage.naturalWidth && mapImage.naturalHeight
            ? mapImage.naturalWidth / mapImage.naturalHeight
            : (4 / 3));
      const isPortrait = (w / Math.max(1, h)) < 1.05;
      const camBtn = document.getElementById("btn-mobile-cam-mode");
      if (camBtn) {
        camBtn.classList.toggle("hidden", !isPortrait);
        camBtn.textContent = townCameraMode === "follow" ? "🔍 Fit Map" : "🎯 Follow";
      }

      if (isPortrait && townCameraMode === "follow") {
        const drawH = h;
        const drawW = Math.max(w, h * mapAspect);
        const minOx = Math.min(0, w - drawW);
        const TI = window.OAKHAVEN?.Interiors;
        const heroNormX = isInterior && TI?.hero
          ? (TI.hero.rx + 0.5) / (TI.COLS || 18)
          : (((state?.townPos?.x ?? 11) + 0.5) / MAP_COLS);
        const targetOx = Math.max(minOx, Math.min(0, w * 0.5 - heroNormX * drawW));
        if (townCameraOx === null || !Number.isFinite(townCameraOx)) {
          townCameraOx = targetOx;
        } else if (!townCameraManualPan) {
          townCameraOx += (targetOx - townCameraOx) * 0.14;
        }
        townCameraOx = Math.max(minOx, Math.min(0, townCameraOx));
        return { ox: townCameraOx, oy: 0, drawW, drawH, isPortrait: true };
      }

      // Desktop / landscape OR mobile "fit" mode: aspect-locked contain (zero distortion!)
      const scale = Math.min(w / mapAspect, h);
      const drawW = scale * mapAspect;
      const drawH = scale;
      const ox = (w - drawW) * 0.5;
      const oy = (h - drawH) * 0.5;
      townCameraOx = null;
      townCameraManualPan = false;
      return { ox, oy, drawW, drawH, isPortrait };
    }

    let townHeroTrail = [];
    let townPartyFollowers = [];

    const SKILL_CHECKS_PER_TRIP = 2;

    function ensureTripSkillChecks(st = state) {
      if (!st || typeof st !== "object") return {};
      if (!st.tripSkillChecksUsed || typeof st.tripSkillChecksUsed !== "object") {
        st.tripSkillChecksUsed = {};
      }
      return st.tripSkillChecksUsed;
    }

    function getActorTripChecksUsed(actorKey, st = state) {
      const map = ensureTripSkillChecks(st);
      return Math.max(0, parseInt(map[actorKey], 10) || 0);
    }

    function getActorTripChecksRemaining(actorKey, st = state) {
      return Math.max(0, SKILL_CHECKS_PER_TRIP - getActorTripChecksUsed(actorKey, st));
    }

    function consumeActorTripCheck(actorKey, st = state) {
      if (!st || !actorKey) return 0;
      const map = ensureTripSkillChecks(st);
      const cur = Math.max(0, parseInt(map[actorKey], 10) || 0);
      if (cur < SKILL_CHECKS_PER_TRIP) map[actorKey] = cur + 1;
      else map[actorKey] = SKILL_CHECKS_PER_TRIP;
      return getActorTripChecksRemaining(actorKey, st);
    }

    function resetTripSkillChecks(st = state) {
      if (!st) return;
      st.tripSkillChecksUsed = {};
      if (typeof renderPartyBar === "function") renderPartyBar();
    }

    function calc2d6PassPct(mod, dc) {
      let wins = 0;
      for (let d1 = 1; d1 <= 6; d1++) {
        for (let d2 = 1; d2 <= 6; d2++) {
          if (d1 + d2 + mod >= dc) wins++;
        }
      }
      return Math.round((wins / 36) * 100);
    }

    function getSkillCheckPartyRoster() {
      if (!state) return [];
      const PartyMod = window.OAKHAVEN?.Party;
      const roster = [{
        key: "hero",
        isHero: true,
        char: state,
        name: state.name || "Hero",
        level: state.level || 1,
        className: state.className || "Adventurer",
        derived: getDerived(state),
        skills: Array.isArray(state.skills) ? state.skills : [],
        downed: (state.hp || 0) <= 0,
        tok: getHeroTokenPaths(state)
      }];
      (state.party || []).forEach(comp => {
        if (!comp) return;
        const derived = PartyMod?.getCompanionDerived
          ? PartyMod.getCompanionDerived(comp, ITEMS_DB)
          : getDerived(comp);
        const tok = PartyMod?.getCompanionTokenPaths
          ? PartyMod.getCompanionTokenPaths(comp)
          : { primarySrc: comp.portraitSrc, fallbackSrc: comp.fallbackSrc };
        const compSkills = (Array.isArray(comp.skills) ? comp.skills : [])
          .map(sk => (typeof sk === "string" ? sk : sk?.name))
          .filter(Boolean);
        roster.push({
          key: comp.id,
          isHero: false,
          char: comp,
          name: comp.name,
          level: comp.level || 1,
          className: comp.className || "Companion",
          derived,
          skills: compSkills,
          downed: !!comp.downed || (comp.hp || 0) <= 0,
          tok: { primarySrc: comp.portraitSrc || tok.primarySrc, fallbackSrc: comp.fallbackSrc || tok.fallbackSrc }
        });
      });
      return roster;
    }

    function getPartyUiContext() {
      return {
        itemsDb: ITEMS_DB,
        shops: SHOPS,
        recipes: CRAFT_RECIPES,
        races: RACES,
        classes: ARCHETYPES,
        subclasses: SUBCLASSES,
        skills: SKILLS_LIST,
        spells: SPELLS_LIST,
        abilities: ABILITIES_LIST,
        getHeroDerived: getDerived,
        getHeroTokenPaths,
        setImgWithFallback,
        bindItemTooltip,
        hideItemTooltip,
        collectItemStatPills: typeof collectItemStatPills === "function" ? collectItemStatPills : null,
        getRarityBadgeHtml: typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml : null,
        getTownGold,
        getEffectiveHireCost: (cost) => getEffectiveHireCost(cost),
        spendGold: spendGoldWithVault,
        isStackableMaterial,
        getDragStackInfo: () => dragStackInfo,
        clearDragStackInfo: () => { dragStackInfo = null; },
        persistVaultChange,
        getUnlockedVaultEntries,
        countUnlockedMaterial,
        consumeUnlockedMaterial,
        takeUnlockedVaultEntry,
        returnItemToUnlockedVault,
        depositCompanionMaterialToVault: (itemId, qty = 1) => {
          const res = addItemToVaultSmart(itemId, qty, true);
          if (res.added > 0) persistVaultChange();
          return res.added;
        },
        awardItemToHero: (itemId) => {
          if (!itemId || !ITEMS_DB[itemId]) return false;
          if (addToPack(itemId)) return true;
          const res = addItemToVaultSmart(itemId, 1, false);
          if (res.added > 0) { persistVaultChange(); return true; }
          return false;
        },
        refreshOpenBuildingModal: () => { if (buildingModalOpen) renderTown(); },
        getTripChecksRemaining: (actorKey) => getActorTripChecksRemaining(actorKey, state),
        getState: () => state,
        getActiveCombat: () => activeCombat,
        vtt: window.OAKHAVEN?.VTT,
        vttState: window.OAKHAVEN?.VTT?.state,
        onPartyPortraitClick: (actorId) => {
          const v = window.OAKHAVEN?.VTT;
          if (!v || !v.active || !v.state || v.state.targetMode?.type !== "ally") return false;
          const res = v.confirmAllyTargetById?.(actorId);
          if (res?.handled) {
            if (!res.ok && res.msg) toast(res.msg, "bad");
            return true;
          }
          return false;
        },
        openUnifiedNpcSheet,
        openHeroSheet: () => {
          if (!state) return;
          sheetView = { mode: "hero", id: null };
          renderSheet();
          document.getElementById("sheet-sidebar")?.classList.remove("hidden");
        },
        saveSilent: () => { if (state) saveToSlot(activeSaveSlot, true); },
        onPartyChanged: () => {
          syncTownPartyFollowers();
          window.OAKHAVEN?.Interiors?.syncPartyFollowers?.();
          renderSheet();
          renderPartyBar();
          if (currentDistrict === "tavern" && buildingModalOpen) renderTown();
          if (state) saveToSlot(activeSaveSlot, true);
        },
        onHired: () => {
          syncTownPartyFollowers();
          window.OAKHAVEN?.Interiors?.syncPartyFollowers?.();
          if (window.OAKHAVEN?.Interiors?.active && window.OAKHAVEN.Interiors.locationId === "tavern") {
            window.OAKHAVEN.Interiors.refreshTavernPatrons(false);
          }
          renderSheet();
          renderPartyBar();
          if (currentDistrict === "tavern" && buildingModalOpen) renderTown();
        },
        sfx,
        toast,
        addLog,
        canUseOverworldPartyActions: () => !!(state && state.mode === "town" && !activeCombat && !window.OAKHAVEN?.VTT?.active),
        getCompanionActionState: (compId) => {
          const TI = window.OAKHAVEN?.Interiors;
          const mode = (TI && TI.active && typeof TI.getCompanionMode === "function")
            ? TI.getCompanionMode(compId)
            : (townPartyFollowers.find(f => f.id === compId)?.mode || "follow");
          return {
            mode,
            isMoveTargeting: pendingPartyMoveCompId === compId
          };
        },
        onCompanionExplore: (compId) => {
          if (!state || state.mode !== "town" || activeCombat || window.OAKHAVEN?.VTT?.active) return;
          if (buildingModalOpen) closeBuildingModal();
          clearPendingPartyMove(false);
          const TI = window.OAKHAVEN?.Interiors;
          const res = (TI && TI.active && typeof TI.commandExplore === "function")
            ? TI.commandExplore(compId)
            : commandTownCompanionExplore(compId);
          if (res?.ok) {
            sfx("click");
            toast(`🧭 ${res.name} is exploring the area.`, "info");
          }
          renderPartyBar();
        },
        onCompanionMoveToggle: (compId) => {
          if (!state || state.mode !== "town" || activeCombat || window.OAKHAVEN?.VTT?.active) return;
          if (buildingModalOpen) closeBuildingModal();
          if (pendingPartyMoveCompId === compId) {
            clearPendingPartyMove(true);
            sfx("click");
            toast("Cancelled Move order.", "info");
            return;
          }
          const comp = (state.party || []).find(c => c && c.id === compId);
          if (!comp || comp.downed || (comp.hp || 0) <= 0) return;
          pendingPartyMoveCompId = compId;
          if (townCanvasEl) townCanvasEl.style.cursor = "crosshair";
          sfx("click");
          toast(`📍 Click or tap anywhere on the map to move ${comp.name.split(" ")[0]} there.`, "info");
          renderPartyBar();
        },
        onPartyRecallAll: () => {
          if (!state || state.mode !== "town" || activeCombat || window.OAKHAVEN?.VTT?.active) return;
          if (buildingModalOpen) closeBuildingModal();
          clearPendingPartyMove(false);
          const TI = window.OAKHAVEN?.Interiors;
          const res = (TI && TI.active && typeof TI.recallParty === "function")
            ? TI.recallParty()
            : recallTownParty();
          sfx("click");
          toast(res?.anyRecalled
            ? "📣 Party recalled! Companions are regrouping with you."
            : "📣 Party is moving back to formation around you.", "info");
          renderPartyBar();
        }
      };
    }

    let pendingPartyMoveCompId = null;

    function clearPendingPartyMove(rerender = false) {
      const had = !!pendingPartyMoveCompId;
      pendingPartyMoveCompId = null;
      const cv = document.getElementById("town-map-canvas");
      if (cv && cv.style.cursor === "crosshair") cv.style.cursor = "";
      if (rerender && typeof renderPartyBar === "function") renderPartyBar();
      return had;
    }

    function commandTownCompanionExplore(compId) {
      if (!townPartyFollowers.length) syncTownPartyFollowers();
      const f = townPartyFollowers.find(p => p && p.id === compId);
      if (!f || f.downed) return { ok: false };
      const now = performance.now();
      f.mode = "explore";
      f.path = [];
      f.moveAcc = 0;
      f.explorePauseUntil = now + 80;
      f.announceArrive = false;
      f.speech = "Scouting town!";
      f.speechUntil = now + 2400;
      return { ok: true, name: f.name };
    }

    function commandTownCompanionMove(compId, tx, ty) {
      if (!townPartyFollowers.length) syncTownPartyFollowers();
      const f = townPartyFollowers.find(p => p && p.id === compId);
      if (!f || f.downed) return { ok: false, reason: "unavailable" };
      const gx = Math.max(1, Math.min(MAP_COLS - 2, Math.floor(tx)));
      const gy = Math.max(1, Math.min(MAP_ROWS - 2, Math.floor(ty)));
      let dest = null;
      if (isTileWalkable(gx, gy)) {
        dest = { x: gx, y: gy };
      } else {
        let bestD = Infinity;
        for (let r = 1; r <= 2 && !dest; r++) {
          for (let dy = -r; dy <= r; dy++) {
            for (let dx = -r; dx <= r; dx++) {
              const cx = gx + dx, cy = gy + dy;
              if (isTileWalkable(cx, cy)) {
                const d = Math.hypot(dx, dy);
                if (d < bestD) { bestD = d; dest = { x: cx, y: cy }; }
              }
            }
          }
        }
      }
      if (!dest) return { ok: false, reason: "blocked" };
      const path = (dest.x === f.x && dest.y === f.y) ? [] : findPathBFS(f.x, f.y, dest.x, dest.y);
      if (!path.length && !(dest.x === f.x && dest.y === f.y)) {
        return { ok: false, reason: "unreachable" };
      }
      const now = performance.now();
      f.mode = "move_hold";
      f.destX = dest.x;
      f.destY = dest.y;
      f.path = path;
      f.moveAcc = 0;
      f.announceArrive = path.length > 0;
      f.speech = "Moving there!";
      f.speechUntil = now + 2200;
      return { ok: true, name: f.name, x: dest.x, y: dest.y };
    }

    function recallTownParty() {
      if (!state || !townPartyFollowers.length) return { anyRecalled: false, count: 0 };
      const now = performance.now();
      let count = 0;
      let firstLiving = null;
      for (const f of townPartyFollowers) {
        if (!f) continue;
        if (!firstLiving && !f.downed) firstLiving = f;
        if (f.mode === "explore" || f.mode === "move_hold") count++;
        f.mode = "follow";
        f.path = [];
        f.moveAcc = 0;
        f.announceArrive = false;
      }
      updateTownPartyFollowers();
      if (firstLiving) {
        firstLiving.speech = "Regrouping, captain!";
        firstLiving.speechUntil = now + 2600;
      }
      return { anyRecalled: count > 0, count };
    }

    function renderPartyBar() {
      if (window.OAKHAVEN?.Party?.renderPartyHudBar) {
        window.OAKHAVEN.Party.renderPartyHudBar(state, getPartyUiContext());
      }
    }

    function getTownHeroHeading(heroPos) {
      const prev = townHeroTrail[0];
      if (!prev || (prev.x === heroPos.x && prev.y === heroPos.y)) {
        return { dirX: 0, dirY: 1 };
      }
      return {
        dirX: Math.sign(heroPos.x - prev.x),
        dirY: Math.sign(heroPos.y - prev.y)
      };
    }

    function pickOrganicTownFollowerTile(heroPos, f, dirX, dirY, occupied) {
      const sideX = -dirY, sideY = dirX;
      const slots = [
        { back: 1, side: -1 },
        { back: 1, side: 1 },
        { back: 2, side: -1 },
        { back: 2, side: 1 },
        { back: 2, side: 0 }
      ];
      const slot = slots[(f.slotIdx || 0) % slots.length];
      const prefX = heroPos.x - dirX * slot.back + sideX * slot.side;
      const prefY = heroPos.y - dirY * slot.back + sideY * slot.side;

      const distHero = (x, y) => Math.max(Math.abs(x - heroPos.x), Math.abs(y - heroPos.y));
      const ok = (x, y) => !(x === heroPos.x && y === heroPos.y) && !occupied.has(`${x},${y}`) && isTileWalkable(x, y);

      if (ok(prefX, prefY)) return { x: prefX, y: prefY };

      let best = null;
      let bestScore = Infinity;
      for (let r = 1; r <= 3; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            const tx = heroPos.x + dx, ty = heroPos.y + dy;
            const dH = distHero(tx, ty);
            if (dH < 1 || dH > 3 || !ok(tx, ty)) continue;
            const dPref = Math.hypot(tx - prefX, ty - prefY);
            const dPrev = Math.hypot(tx - (f.x ?? heroPos.x), ty - (f.y ?? heroPos.y));
            const score = dPref + dPrev * 0.14;
            if (score < bestScore) {
              bestScore = score;
              best = { x: tx, y: ty };
            }
          }
        }
      }
      return best || { x: heroPos.x, y: heroPos.y };
    }

    function syncTownPartyFollowers() {
      if (!state || !Array.isArray(state.party) || state.party.length === 0) {
        townPartyFollowers = [];
        return;
      }
      const heroPos = state.townPos || { x: 11, y: 11 };
      const { dirX, dirY } = getTownHeroHeading(heroPos);
      const occupied = new Set([`${heroPos.x},${heroPos.y}`]);
      const baseMicro = [
        { ox: -0.05, oy: -0.03 },
        { ox: 0.05, oy: 0.03 },
        { ox: -0.06, oy: 0.04 },
        { ox: 0.06, oy: -0.04 },
        { ox: 0.0, oy: 0.05 }
      ];
      townPartyFollowers = state.party.map((comp, idx) => {
        const prev = townPartyFollowers.find(f => f.id === comp.id);
        const slotIdx = idx % 5;
        const micro = baseMicro[slotIdx];
        const seedF = prev ? { ...prev, slotIdx } : { x: heroPos.x, y: heroPos.y, slotIdx };
        const spot = pickOrganicTownFollowerTile(heroPos, seedF, dirX, dirY, occupied);
        occupied.add(`${spot.x},${spot.y}`);
        return {
          id: comp.id,
          name: comp.name.split(" ")[0],
          portraitSrc: comp.portraitSrc,
          fallbackSrc: comp.fallbackSrc,
          downed: !!comp.downed || (comp.hp || 0) <= 0,
          slotIdx,
          x: prev ? prev.x : spot.x, y: prev ? prev.y : spot.y,
          vx: prev ? prev.vx : spot.x,
          vy: prev ? prev.vy : spot.y,
          mode: prev ? (prev.mode || "follow") : "follow",
          path: prev ? (prev.path || []) : [],
          moveAcc: prev ? (prev.moveAcc || 0) : 0,
          destX: prev ? (prev.destX ?? spot.x) : spot.x,
          destY: prev ? (prev.destY ?? spot.y) : spot.y,
          explorePauseUntil: prev ? (prev.explorePauseUntil || 0) : 0,
          announceArrive: prev ? !!prev.announceArrive : false,
          walkCycle: prev ? (prev.walkCycle || 0) : 0,
          isMoving: false,
          curOffX: micro.ox,
          curOffY: micro.oy,
          speech: prev ? prev.speech : "",
          speechUntil: prev ? (prev.speechUntil || 0) : 0
        };
      });
    }

    function updateTownPartyFollowers() {
      if (!state || !townPartyFollowers.length) return;
      const heroPos = state.townPos || { x: 11, y: 11 };
      const { dirX, dirY } = getTownHeroHeading(heroPos);
      const occupied = new Set([`${heroPos.x},${heroPos.y}`]);
      townPartyFollowers.forEach((f) => {
        if (f.mode === "explore" || f.mode === "move_hold") {
          occupied.add(`${f.x},${f.y}`);
          return;
        }
        const spot = pickOrganicTownFollowerTile(heroPos, f, dirX, dirY, occupied);
        occupied.add(`${spot.x},${spot.y}`);
        f.x = spot.x;
        f.y = spot.y;
      });
    }

    let nextTownPartyChatTs = 0;
    let lastTownFollowersTs = 0;
    let townHeroRender = { rx: null, ry: null, walkCycle: 0, lastTs: 0 };

    function updateTownExplorerCommands(ts, dt) {
      if (!state || !townPartyFollowers.length) return;
      const heroPos = state.townPos || { x: 11, y: 11 };
      const taken = new Set([`${heroPos.x},${heroPos.y}`]);
      for (const peer of townPartyFollowers) {
        if (peer) taken.add(`${Math.round(peer.destX ?? peer.x)},${Math.round(peer.destY ?? peer.y)}`);
      }
      const barks = [
        "Strolling the cobbles...",
        "Checking the market stalls.",
        "Keeping watch around the square.",
        "Lots of bustle in Oakhaven today!"
      ];
      for (const f of townPartyFollowers) {
        if (!f || f.downed) continue;
        if (f.mode === "move_hold") {
          if (f.path && f.path.length) {
            f.moveAcc = (f.moveAcc || 0) + 3.4 * dt;
            while (f.moveAcc >= 1 && f.path.length) {
              f.moveAcc -= 1;
              const step = f.path.shift();
              if (step && isTileWalkable(f.x + step.dx, f.y + step.dy)) {
                f.x += step.dx;
                f.y += step.dy;
              }
            }
            if (!f.path.length) {
              f.moveAcc = 0;
              if (f.announceArrive) {
                f.announceArrive = false;
                f.speech = "In position!";
                f.speechUntil = ts + 2000;
              }
            }
          }
          continue;
        }
        if (f.mode !== "explore") continue;
        if (f.path && f.path.length) {
          f.moveAcc = (f.moveAcc || 0) + 2.1 * dt;
          while (f.moveAcc >= 1 && f.path.length) {
            f.moveAcc -= 1;
            const step = f.path.shift();
            if (step && isTileWalkable(f.x + step.dx, f.y + step.dy)) {
              f.x += step.dx;
              f.y += step.dy;
            }
          }
          if (!f.path.length) {
            f.moveAcc = 0;
            f.explorePauseUntil = ts + 2200 + Math.random() * 1800;
            if (Math.random() < 0.28 && ts > (f.speechUntil || 0)) {
              f.speech = barks[Math.floor(Math.random() * barks.length)];
              f.speechUntil = ts + 2600;
            }
          }
          continue;
        }
        if (ts < (f.explorePauseUntil || 0)) continue;
        f.explorePauseUntil = ts + 2200 + Math.random() * 1800;
        const cands = [];
        for (let y = 2; y <= MAP_ROWS - 3; y++) {
          for (let x = 2; x <= MAP_COLS - 3; x++) {
            if (!isTileWalkable(x, y) || TILE_TO_BUILDING[getMapTile(x, y)]) continue;
            if (taken.has(`${x},${y}`)) continue;
            const dSelf = Math.hypot(x - f.x, y - f.y);
            if (dSelf >= 2.2 && dSelf <= 9.0) cands.push({ x, y });
          }
        }
        if (cands.length) {
          const dest = cands[Math.floor(Math.random() * cands.length)];
          const path = findPathBFS(f.x, f.y, dest.x, dest.y);
          if (path.length) {
            taken.add(`${dest.x},${dest.y}`);
            f.destX = dest.x;
            f.destY = dest.y;
            f.path = path;
            f.moveAcc = 0;
          }
        }
      }
    }

    function drawTownPartyFollowers(ctx, cw, ch, ts) {
      if (!townPartyFollowers.length) return;
      const dt = Math.min(0.1, Math.max(0.001, (ts - (lastTownFollowersTs || ts)) / 1000));
      lastTownFollowersTs = ts;
      const isTownIdleNow = state?.mode === "town" && !buildingModalOpen && !window.OAKHAVEN?.Interiors?.active;
      if (isTownIdleNow) updateTownExplorerCommands(ts, dt);
      if (isTownIdleNow && ts > nextTownPartyChatTs) {
        nextTownPartyChatTs = ts + 7500 + Math.random() * 6500;
        const speaker = townPartyFollowers[Math.floor(Math.random() * townPartyFollowers.length)];
        const comp = speaker ? (state.party || []).find(c => c.id === speaker.id) : null;
        if (speaker && comp) {
          const buildName = comp.buildGoal?.name || comp.className;
          const lines = [
            "Checking Borin's racks next?",
            "Got coin burning a hole in my pouch!",
            `Honing my ${buildName} kit!`,
            "Let's swing by the Rusty Flagon soon.",
            "Unlocked Vault mats at the Forge next?",
            "Ready whenever you lead out, captain!"
          ];
          speaker.speech = lines[Math.floor(Math.random() * lines.length)];
          speaker.speechUntil = ts + 3200;
        }
      }
      for (const f of townPartyFollowers) {
        if (f.mode === "move_hold" && f.path && f.path.length && typeof f.destX === "number") {
          const wx = (f.destX + 0.5) * cw;
          const wy = (f.destY + 0.5) * ch;
          const pulse = 0.5 + 0.5 * Math.sin(ts / 260);
          ctx.save();
          ctx.strokeStyle = `rgba(251, 191, 36, ${0.45 + 0.35 * pulse})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(wx, wy, Math.min(cw, ch) * (0.3 + 0.08 * pulse), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        const fdx = f.x - f.vx;
        const fdy = f.y - f.vy;
        const fDist = Math.hypot(fdx, fdy);
        if (fDist > 12) {
          f.vx = f.x;
          f.vy = f.y;
          f.isMoving = false;
          f.walkCycle = 0;
        } else if (fDist > 0.035) {
          const spd = f.mode === "explore" ? 2.15 : (f.mode === "move_hold" ? 3.5 : 4.8);
          const step = Math.min(fDist, spd * dt);
          f.vx += (fdx / fDist) * step;
          f.vy += (fdy / fDist) * step;
          f.isMoving = true;
          f.walkCycle = (f.walkCycle || 0) + dt * (f.mode === "explore" ? 9.5 : 12.5);
        } else {
          f.vx = f.x;
          f.vy = f.y;
          f.isMoving = false;
          f.walkCycle = 0;
        }
        const fx = (f.vx + 0.5 + (f.curOffX || 0)) * cw;
        const fy = (f.vy + 0.5 + (f.curOffY || 0)) * ch;
        const r = Math.min(cw, ch) * 0.46;
        const bob = f.isMoving ? -Math.abs(Math.sin(f.walkCycle || 0)) * 2.2 : 0;
        ctx.save();
        if (f.downed) ctx.globalAlpha = 0.55;
        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.beginPath();
        ctx.ellipse(fx, fy + r * 0.62, r * 0.85, r * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
        const fIm = f.portraitSrc ? getTokenImg(f.portraitSrc, f.fallbackSrc) : null;
        if (fIm && fIm._ready) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(fx, fy + bob, r, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(fIm, fx - r, fy + bob - r, r * 2, r * 2);
          ctx.restore();
        } else {
          ctx.fillStyle = "#065f46";
          ctx.beginPath();
          ctx.arc(fx, fy + bob, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = f.downed ? "#ef4444" : (f.mode === "move_hold" ? "#f59e0b" : (f.mode === "explore" ? "#38bdf8" : "#34d399"));
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(fx, fy + bob, r, 0, Math.PI * 2);
        ctx.stroke();

        if (f.speech && ts < (f.speechUntil || 0)) {
          ctx.globalAlpha = 1;
          ctx.font = `600 ${Math.max(9, Math.round(ch * 0.28))}px Inter, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const bw = ctx.measureText(f.speech).width + 14;
          const bx = Math.max(bw * 0.5 + 6, Math.min(ctx.canvas.width - bw * 0.5 - 6, fx));
          const by = Math.max(16, fy - r - 15);
          ctx.fillStyle = "rgba(236, 253, 245, 0.96)";
          ctx.strokeStyle = "#059669";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(bx - bw * 0.5, by - 9, bw, 19, 6);
          else ctx.rect(bx - bw * 0.5, by - 9, bw, 19);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#064e3b";
          ctx.fillText(f.speech, bx, by + 1);
        }
        ctx.restore();
      }
    }

    function renderTownMapCanvas(ts = 0) {
      const canvas = document.getElementById("town-map-canvas");
      if (!canvas || !state || state.mode !== "town" || document.hidden) return;
      if (!mapCanvasCachedW || !mapCanvasCachedH) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        mapCanvasCachedW = rect.width;
        mapCanvasCachedH = rect.height;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(mapCanvasCachedW * dpr);
      const targetH = Math.round(mapCanvasCachedH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext("2d");
      ctx.save();
      ctx.scale(dpr, dpr);
      const canvasW = mapCanvasCachedW;
      const canvasH = mapCanvasCachedH;

      // Deep dark stone backdrop behind aspect-locked map frame
      ctx.fillStyle = "#0c0a09";
      ctx.fillRect(0, 0, canvasW, canvasH);

      const isInterior = !!window.OAKHAVEN?.Interiors?.active;
      const vp = computeTownViewport(canvasW, canvasH, isInterior);
      lastTownViewport = vp;

      ctx.save();
      ctx.translate(vp.ox, vp.oy);
      ctx.beginPath();
      ctx.rect(0, 0, vp.drawW, vp.drawH);
      ctx.clip();

      const w = vp.drawW;
      const h = vp.drawH;

      // If inside a walkable Town Interior map, delegate rendering to Interiors!
      if (isInterior) {
        window.OAKHAVEN.Interiors.render(ctx, w, h, ts);
        ctx.restore();
        ctx.restore();
        return;
      }

      const cw = w / MAP_COLS;
      const ch = h / MAP_ROWS;

      // 1. Background Map Image or Procedural Fallback
      if (mapImageReady) {
        ctx.drawImage(mapImage, 0, 0, w, h);
      } else {
        drawFallbackTownMap(ctx, w, h);
      }

      // 2. Optional debug grid overlay (building entry triggers are invisible full-building hitboxes)
      const pulse = 0.55 + 0.35 * Math.sin(ts / 350);
      if (showGridOverlay) {
        for (let y = 0; y < MAP_ROWS; y++) {
          for (let x = 0; x < MAP_COLS; x++) {
            const t = getMapTile(x, y);
            if (t === ".") {
              ctx.fillStyle = "rgba(180, 30, 30, 0.28)";
              ctx.fillRect(x * cw, y * ch, cw, ch);
            } else {
              ctx.fillStyle = t === "#" ? "rgba(255, 240, 190, 0.16)" : "rgba(245, 190, 60, 0.42)";
              ctx.fillRect(x * cw, y * ch, cw, ch);
            }
            ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
            ctx.lineWidth = 0.75;
            ctx.strokeRect(x * cw, y * ch, cw, ch);
          }
        }
      }

      // 2.9 Party Companions Following Hero on Oakhaven Town Map (1-3 tiles behind, no overlap)
      drawTownPartyFollowers(ctx, cw, ch, ts);

      // 3. Hero Round Character Token (Race Token + Class Crest Badge)
      const pos = state.townPos || { x: 11, y: 11 };
      const hdt = Math.min(0.1, Math.max(0.001, (ts - (townHeroRender.lastTs || ts)) / 1000));
      townHeroRender.lastTs = ts;
      if (townHeroRender.rx === null || Math.hypot(pos.x - townHeroRender.rx, pos.y - townHeroRender.ry) > 4.5) {
        townHeroRender.rx = pos.x;
        townHeroRender.ry = pos.y;
        townHeroRender.walkCycle = 0;
      }
      const hdx = pos.x - townHeroRender.rx;
      const hdy = pos.y - townHeroRender.ry;
      const hDist = Math.hypot(hdx, hdy);
      let heroIsMoving = false;
      if (hDist > 0.03) {
        const hStep = Math.min(hDist, 6.2 * hdt);
        townHeroRender.rx += (hdx / hDist) * hStep;
        townHeroRender.ry += (hdy / hDist) * hStep;
        heroIsMoving = true;
        townHeroRender.walkCycle = (townHeroRender.walkCycle || 0) + hdt * 13.5;
      } else {
        townHeroRender.rx = pos.x;
        townHeroRender.ry = pos.y;
        townHeroRender.walkCycle = 0;
      }
      const px = (townHeroRender.rx + 0.5 + bumpOffset.x) * cw;
      const py = (townHeroRender.ry + 0.5 + bumpOffset.y) * ch;
      const radius = Math.min(cw, ch) * 0.56;
      const bob = heroIsMoving ? -Math.abs(Math.sin(townHeroRender.walkCycle || 0)) * 2.2 : 0;

      // Ground shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
      ctx.beginPath();
      ctx.ellipse(px, py + radius * 0.62, radius * 0.88, radius * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pulsing selection halo
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.45 + 0.4 * pulse})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(px, py + bob, radius * (1.08 + 0.08 * pulse), 0, Math.PI * 2);
      ctx.stroke();

      const tokPaths = getHeroTokenPaths(state);
      const heroIm = getTokenImg(tokPaths.primarySrc, tokPaths.fallbackSrc);

      if (heroIm && heroIm._ready) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py + bob, radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(heroIm, px - radius, py + bob - radius, radius * 2, radius * 2);
        ctx.restore();
      } else {
        // Fallback while loading
        const grad = ctx.createRadialGradient(px - radius * 0.3, py + bob - radius * 0.3, 1, px, py + bob, radius);
        grad.addColorStop(0, "#fef08a");
        grad.addColorStop(0.55, "#d97706");
        grad.addColorStop(1, "#7f1d1d");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py + bob, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Living Town Ambient Layer (smoke, forge embers, torches, river ripples, leaves & soaring birds)
      drawTownAmbientEffects(ctx, w, h, ts);

      ctx.restore();
      ctx.restore();
    }

    function startMapLoop() {
      if (mapAnimFrame) cancelAnimationFrame(mapAnimFrame);
      mapLastDrawTs = 0;
      const tick = (ts) => {
        if (!state || state.mode !== "town" || document.hidden) {
          mapAnimFrame = null;
          return;
        }
        // Smooth ~30 FPS living town loop; pauses completely while any modal covers the map
        if (!isAnyBlockingModalOpen() && (ts - mapLastDrawTs >= 33 || mapLastDrawTs === 0)) {
          mapLastDrawTs = ts;
          renderTownMapCanvas(ts);
        }
        mapAnimFrame = requestAnimationFrame(tick);
      };
      mapAnimFrame = requestAnimationFrame(tick);
    }

    function enterTown(district = "square", openModal = false, opts = {}) {
      window.OAKHAVEN_NARRATOR?.stop(true);
      lastNarratedPageKey = "";
      bgm("town");
      amb(district === "outskirts" ? "pack_forest" : "village");
      state.mode = "town";
      state.activeAdv = null;
      activeCombat = null;
      if (!opts?.keepTripChecks && state) {
        resetTripSkillChecks(state);
      }
      currentDistrict = district;
      stopAutoWalk();
      clearPendingPartyMove(false);
      townCameraOx = null;
      townCameraManualPan = false;
      if (window.OAKHAVEN?.Interiors?.active) {
        window.OAKHAVEN.Interiors.stopWalk();
        window.OAKHAVEN.Interiors.active = false;
      }

      if (BUILDING_SPAWN_POS[district]) {
        state.townPos = { ...BUILDING_SPAWN_POS[district] };
      } else if (!state.townPos) {
        state.townPos = { x: 11, y: 11 };
      }

      document.getElementById("town-hub-view").classList.remove("hidden");
      document.getElementById("adventure-view").classList.add("hidden");

      if (openModal) openBuildingModal(district);
      else closeBuildingModal();

      renderTown();
      renderSheet();
      syncTownPartyFollowers();
      renderPartyBar();
      startMapLoop();
      window.OAKHAVEN_NARRATOR?.preloadForTown([...getActiveBoardLeads(), ...getPendingOutskirtsEncounters()]);
      if (state.pendingPartyUpkeep && Array.isArray(state.party) && state.party.length > 0 && window.OAKHAVEN?.Party?.openPartyUpkeepModal) {
        setTimeout(() => {
          if (state && state.mode === "town" && state.pendingPartyUpkeep && state.party?.length > 0) {
            window.OAKHAVEN.Party.openPartyUpkeepModal(state, getPartyUiContext());
          }
        }, 350);
      }
    }

    function renderTown() {
      const blessBadge = document.getElementById("town-blessing-badge");
      const buffParts = [];
      if (state.blessing) {
        buffParts.push(state.blessing === "ac" ? "☀️ Dawn Blessing: +1 AC" : "🍀 Dawn Blessing: +1 Luck");
      }
      if (state.innBuff) {
        const lbl = state.innBuff.charAt(0).toUpperCase() + state.innBuff.slice(1);
        buffParts.push(`🛏️ Well-Rested: +1 ${lbl}`);
      }
      if (buffParts.length) {
        blessBadge.classList.remove("hidden");
        blessBadge.textContent = buffParts.join("  •  ");
      } else {
        blessBadge.classList.add("hidden");
      }

      updateMapHud();
      if (buildingModalOpen) {
        renderActiveBuildingContent();
      }
    }

    function getActiveBoardLeads(target = state) {
      if (!target || !Array.isArray(target.discoveredQuests)) return [];
      return target.discoveredQuests
        .map(id => ADVENTURES[id])
        .filter(adv => adv && !target.completedQuests?.[adv.id] && (!adv.reqQuest || !!target.completedQuests?.[adv.reqQuest]));
    }

    function renderDistrictSquare(box) {
      const activeLeads = getActiveBoardLeads();
      const scaling = getCombatScaling(state);
      const rewardPct = Math.round(scaling.rewardMult * 100);
      const activeModIds = Array.isArray(state.activeModifiers) ? state.activeModifiers : [];
      const wm = window.OAKHAVEN?.worldMap;
      const allTiles = wm?.TILES || [];
      if (!Array.isArray(state.discoveredWorldTiles)) {
        state.discoveredWorldTiles = ["oakhaven", "outskirts"];
      }
      const discoveredSet = new Set(state.discoveredWorldTiles);
      allTiles.forEach(t => { if (t.alwaysRevealed) discoveredSet.add(t.id); });
      const chartedCount = allTiles.filter(t => discoveredSet.has(t.id)).length;

      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display text-xl font-bold text-amber-300">🗺️ Town Square &amp; Frontier World Map</h3>
            <p class="text-xs text-stone-400">Chart the wilds tile by tile from the Outskirts. Read your Hero Journal for quest rumors and explore matching regions to uncover them.</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-1 rounded-full bg-stone-950 border border-amber-700/40 text-[11px] text-amber-200 font-semibold">
              ${scaling.mode.icon} ${scaling.mode.label} &bull; ${rewardPct}% Rewards
            </span>
            <span class="px-2.5 py-1 rounded-full bg-stone-950 border border-emerald-700/50 text-[11px] text-emerald-200 font-semibold">
              🗺️ Charted: ${chartedCount}/${allTiles.length}
            </span>
          </div>
        </div>

        <div class="mb-4 p-2.5 sm:p-3.5 rounded-xl bg-stone-950/90 border border-amber-700/40 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-[11px] text-stone-300 leading-snug">
              <strong class="text-amber-200">🧭 Regions:</strong>
              <span class="text-emerald-300">W: Thornwood</span> &bull;
              <span class="text-purple-300">N: Moorlands</span> &bull;
              <span class="text-sky-300">E: Saltfang Coast</span>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              <button id="btn-worldmap-journal" type="button" class="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-amber-950/80 hover:bg-amber-900 border border-amber-600/50 text-xs font-semibold text-amber-200 transition">
                📓 Journal (${activeLeads.length})
              </button>
              <button id="btn-worldmap-outskirts" type="button" class="flex-1 sm:flex-none px-3 py-1.5 rounded-lg btn-gold font-display text-xs uppercase tracking-wider">
                🌲 Outskirts →
              </button>
            </div>
          </div>

          <div class="rounded-lg overflow-hidden border border-amber-800/60 bg-[#dccaa4] shadow-inner flex justify-center">
            <canvas id="world-map-canvas" class="block w-full max-w-[520px] h-auto max-h-[50vh] cursor-pointer touch-manipulation" style="image-rendering: pixelated; image-rendering: crisp-edges;"></canvas>
          </div>
          <div id="world-map-inspector" class="p-3 rounded-lg bg-stone-900/90 border border-stone-800 text-xs text-stone-300"></div>
        </div>

        <div class="p-3 rounded-xl bg-stone-950/85 border border-amber-700/35">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="font-display text-xs uppercase tracking-wider text-amber-300 font-bold">☠️ Stackable Challenge Modifiers (Optional Risk &amp; Reward)</div>
            <span class="text-[11px] font-semibold ${activeModIds.length ? "text-emerald-300" : "text-stone-400"}">
              ${activeModIds.length ? `${activeModIds.length} Active • Total Payout: ${rewardPct}% XP & GP` : "Toggle any below for extra challenge & loot"}
            </span>
          </div>
          <div id="challenge-mods-bar" class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div>
        </div>
      `;

      // Quick actions: Open Hero Journal or head straight to the Outskirts trailhead
      box.querySelector("#btn-worldmap-journal")?.addEventListener("click", () => {
        sfx("click");
        renderJournalModal();
        document.getElementById("modal-journal")?.classList.remove("hidden");
      });
      box.querySelector("#btn-worldmap-outskirts")?.addEventListener("click", () => {
        sfx("step");
        closeBuildingModal();
        enterTownInterior("outskirts");
      });

      // Render crisp 16-bit Pixel-Art World Map Canvas with tap-to-inspect
      const canvasEl = box.querySelector("#world-map-canvas");
      const inspectorEl = box.querySelector("#world-map-inspector");
      let selectedTileId = "oakhaven";

      const updateInspector = (tile, isDiscovered) => {
        if (!inspectorEl || !tile) return;
        if (isDiscovered) {
          const biome = wm.BIOMES[tile.biome] || wm.BIOMES.thornwood;
          inspectorEl.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-1.5 mb-1">
              <div class="font-display text-sm font-bold text-amber-200">${tile.icon} ${tile.name}</div>
              <span class="px-2 py-0.5 rounded-full bg-stone-950 border border-amber-700/40 text-[10px] text-amber-300 font-semibold">${biome.icon} ${biome.name}</span>
            </div>
            <p class="text-xs text-stone-300 leading-relaxed">${tile.desc}</p>
            ${tile.landmark ? `<div class="mt-2 px-2.5 py-1.5 rounded-lg bg-emerald-950/70 border border-emerald-600/45 text-[11px] text-emerald-200"><strong>${tile.landmark.icon} Landmark — ${tile.landmark.name}:</strong> ${tile.landmark.desc}</div>` : ""}
          `;
        } else {
          inspectorEl.innerHTML = `
            <div class="flex items-center justify-between gap-2 mb-1">
              <div class="font-display text-sm font-bold text-stone-300">🌫️ Uncharted Frontier</div>
              <span class="px-2 py-0.5 rounded-full bg-stone-950 border border-stone-700 text-[10px] text-stone-400">(${tile.x}, ${tile.y})</span>
            </div>
            <p class="text-xs text-stone-400">Shrouded in Fog of War. Venture down the Outskirts paths in this direction to chart this region onto your World Map.</p>
          `;
        }
      };

      if (canvasEl && wm?.renderPixelWorldMap) {
        let mapCtrl = wm.renderPixelWorldMap(canvasEl, { discoveredSet, selectedId: selectedTileId });
        updateInspector(wm.BY_ID[selectedTileId] || allTiles[0], true);

        canvasEl.addEventListener("click", (ev) => {
          if (!mapCtrl) return;
          const hit = mapCtrl.hitTest(ev.clientX, ev.clientY);
          if (!hit) return;
          sfx("click");
          selectedTileId = hit.tile.id;
          mapCtrl = wm.renderPixelWorldMap(canvasEl, { discoveredSet, selectedId: selectedTileId });
          updateInspector(hit.tile, hit.isDiscovered);
        });
      }

      // Challenge Modifiers Bar
      const modBar = box.querySelector("#challenge-mods-bar");
      CHALLENGE_MODIFIERS.forEach(m => {
        const on = activeModIds.includes(m.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `p-2.5 rounded-lg border text-left transition flex items-center justify-between gap-2 ${
          on
            ? "bg-rose-950/80 border-rose-500/75 text-rose-100 shadow-md"
            : "bg-stone-900/80 hover:bg-stone-900 border-stone-700/70 text-stone-300"
        }`;
        btn.innerHTML = `
          <div class="min-w-0">
            <div class="text-xs font-bold ${on ? "text-rose-200" : "text-stone-200"}">${m.icon} ${m.name}</div>
            <div class="text-[10px] ${on ? "text-rose-200/80" : "text-stone-400"} truncate">${m.desc}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0 ${
            on ? "bg-rose-600 text-white" : "bg-stone-800 text-stone-400"
          }">${on ? "ON" : "OFF"}</span>
        `;
        btn.onclick = () => {
          if (!Array.isArray(state.activeModifiers)) state.activeModifiers = [];
          const idx = state.activeModifiers.indexOf(m.id);
          if (idx >= 0) state.activeModifiers.splice(idx, 1);
          else state.activeModifiers.push(m.id);
          sfx("click");
          renderDistrictSquare(box);
        };
        modBar.appendChild(btn);
      });
    }
	
    const BRAM_USELESS_ADVICE = [
      "Never stare a mimic in the hinge unless you intend to blink first.",
      "Always count your boots before and after crossing a bog. Odd numbers mean trouble.",
      "If a dungeon door has three keyholes and no lock, knock politely before kicking it.",
      "Never challenge a dwarf to a staring contest over lukewarm porridge.",
      "Keep your sword drier than your humor; rust ruins steel faster than wit.",
      "Should an owl address you by your middle name, pay your tab and switch inns.",
      "Always smell a healing draught before drinking it—unless it smells like cheese, in which case drink faster.",
      "Never accept directions from a skeleton pointing with two different hands.",
      "A torch burns twice as long if you remember to light the pitch end instead of the handle.",
      "If the goblin drops his dagger and starts knitting, leave the cave at once.",
      "Store your rope in a figure-eight; bandits despise disorganized knots.",
      "Never sharpen a mace—the blacksmiths hate watching it and it ruins the philosophy of the weapon.",
      "If a gargoyle sweats during winter, someone upstairs overcooked the soup.",
      "Whenever two bridges cross the same canyon, pick the one with fewer toothmarks.",
      "Never ask a necromancer what they do on their day off.",
      "If your shadow stands up before you do, finish your ale and walk backward to town.",
      "Keep one pebble in your left boot so you never forget which leg gets tired first.",
      "Never borrow money from an elf who remembers your grandfather's haircut.",
      "Before opening an ancient sarcophagus, rehearse an apology just in case the occupant is merely napping.",
      "If the wolves in Thornwood are walking on their hind legs, cancel your afternoon picnic.",
      "Always buy healing potions from someone with all ten fingers—nine is negotiable, five is a warning.",
      "Never trust an altar that asks you to stand right in the mopped puddle.",
      "When haggling with a merchant, squint slightly at their kneecaps; they will lower prices out of sheer confusion.",
      "A heavy shield blocks arrows best when held between yourself and the archer.",
      "Never roast salted pork over an arcane brazier unless you enjoy purple gravy.",
      "If the road signs start pointing toward yesterday, turn east until lunch.",
      "Always pat the mule twice before entering ruins; mules hold grudges longer than dragons.",
      "If a chest breathes out before you lift the lid, close it and tip the thief extra.",
      "Never polish plate armor with bacon grease in bear country.",
      "Count your arrows in camp; counting them mid-charge builds character but loses teeth.",
      "If a wizard asks you to hold a glowing jar 'for just a second,' leave the parish.",
      "Never insult a tavern goose—geese remember faces and own half the docks.",
      "If the dungeon puddle ripples upward, stop admiring your reflection.",
      "Carry two spoons on every contract: one for stew, and one for digging out when everything goes sideways.",
      "Never whistle near sleeping bats; hum a dignified tune instead.",
      "If an iron lever is labeled 'Do Not Pull,' pull it with someone else's polearm.",
      "Buy good wool socks before buying a cape—frostbite cares nothing for billowing dramatics.",
      "Never sleep under a crooked chandelier in a ruin built by perfectionists.",
      "If your compass spins like a top, either a storm is brewing or you're standing on a magnet.",
      "Never play dice with a halfling who keeps an extra elbow on the table.",
      "If a potion labels itself 'Surprise!' it is rarely a pleasant kind of birthday.",
      "Tie your cloak loose at the collar—nothing humbles a hero faster than being strangled by laundry.",
      "When lost in fog, follow the downhill slope; at worst you will find the river or a very confused goat.",
      "Never name a pack horse after an ex-sweetheart unless you enjoy walking home.",
      "If a crow follows you three miles wearing a tiny brass ring, offer it a breadcrumb and say nothing.",
      "Check under the feather pillow before resting; previous guests sometimes leave caltrops or poetry.",
      "Never forge silverware during a thunderstorm unless you want haunted forks.",
      "If a ghost asks for directions to the nearest library, point toward the bakery and run.",
      "Carry chalk in dungeons: drawing arrows works, drawing polite insults confuses pursuers.",
      "Never trust a bridge named 'Probably Fine' by locals who swim to work.",
      "If the innkeeper polishes the same mug for four hours, he is listening to someone else's secrets.",
      "Always keep five copper pieces in your coat lining—not for bribes, just to confuse pickpockets."
    ];

    function pickBramUselessAdvice(st) {
      if (!st || typeof st !== "object") return BRAM_USELESS_ADVICE[0];
      if (!Array.isArray(st.bramAdviceSeen) || st.bramAdviceSeen.length >= BRAM_USELESS_ADVICE.length) {
        st.bramAdviceSeen = [];
      }
      const seenSet = new Set(st.bramAdviceSeen);
      const pool = [];
      for (let i = 0; i < BRAM_USELESS_ADVICE.length; i++) {
        if (!seenSet.has(i)) pool.push(i);
      }
      const pickIdx = pool.length
        ? pool[Math.floor(Math.random() * pool.length)]
        : Math.floor(Math.random() * BRAM_USELESS_ADVICE.length);
      st.bramAdviceSeen.push(pickIdx);
      return BRAM_USELESS_ADVICE[pickIdx];
    }

    function rollBramTavernTip(st, forcedRoll = null) {
      if (!st) return null;
      const roll = (forcedRoll === 1 || forcedRoll === 2 || forcedRoll === 3)
        ? forcedRoll
        : (Math.floor(Math.random() * 3) + 1);

      if (roll === 1) {
        const recruits = (st.tavernAdventurers || []).filter(t => t && t.recruitable);
        if (recruits.length) {
          const namesHtml = recruits.map(r => `<strong class="text-amber-300">${r.name}</strong>`).join(" and ");
          const spoken = `Between us, ${recruits.map(r => r.name).join(" and ")} ${recruits.length === 1 ? "is" : "are"} looking for a party to join. Look around the tables.`;
          return {
            roll: 1,
            tag: "🎲 D3: 1 • Party Seekers",
            html: `🍺 <strong>Bram whispers:</strong> “Between us, ${namesHtml} ${recruits.length === 1 ? "is" : "are"} looking for an adventuring company. Find them at the tables.”`,
            spoken
          };
        }
        return {
          roll: 1,
          tag: "🎲 D3: 1 • Party Seekers",
          html: `🍺 <strong>Bram whispers:</strong> “Quiet bunch tonight, friend — nobody at the tables is looking to join a party right now. Rest or check back after a quest!”`,
          spoken: "Quiet bunch tonight — nobody at the tables is looking to join a party right now."
        };
      }

      if (roll === 2) {
        const workPatrons = (st.tavernPatrons || [])
          .map(id => TAVERN_NPCS.find(n => n && n.id === id))
          .filter(n => n && n.id !== "bram" && n.discoverQuest && !st.discoveredQuests.includes(n.discoverQuest) && !st.completedQuests[n.discoverQuest]);
        if (workPatrons.length) {
          const namesHtml = workPatrons.map(p => `<strong class="text-emerald-300">${p.name}</strong> (${p.role})`).join(" and ");
          const spoken = `If you're hunting work, go bend the ear of ${workPatrons.map(p => p.name).join(" and ")}. They've got a contract brewing.`;
          return {
            roll: 2,
            tag: "🎲 D3: 2 • Looking for Work",
            html: `📜 <strong>Bram leans in:</strong> “If you want honest coin, go speak with ${namesHtml}. They've got a job waiting for bold steel.”`,
            spoken
          };
        }
        return {
          roll: 2,
          tag: "🎲 D3: 2 • Looking for Work",
          html: `📜 <strong>Bram shrugs:</strong> “All the patrons sitting here already handed out their contracts — or the room's just drinking tonight. Rest or check back after a quest!”`,
          spoken: "All the patrons here already handed out their contracts, or the room is just drinking tonight."
        };
      }

      const advice = pickBramUselessAdvice(st);
      return {
        roll: 3,
        tag: "🎲 D3: 3 • Bram's Wisdom",
        html: `🧙 <strong>Bram taps the bar solemnly:</strong> “${advice}”`,
        spoken: advice
      };
    }

    function rollTavernPatrons() {
      if (!state) return;
      state.bramLastTip = null;
      if (window.OAKHAVEN?.Party?.rollTavernAdventurers) {
        window.OAKHAVEN.Party.rollTavernAdventurers(state, getPartyUiContext());
      }

      // Only include quest-givers whose Part 1 prerequisite (if any) is complete
      const eligible = TAVERN_NPCS.filter(npc =>
        npc.id !== "bram" &&
        (!npc.reqQuest || !!state.completedQuests[npc.reqQuest])
      );

      // Prioritize NPCs offering quests you haven't discovered or completed yet
      const freshLeads = eligible.filter(npc =>
        npc.discoverQuest &&
        !state.discoveredQuests.includes(npc.discoverQuest) &&
        !state.completedQuests[npc.discoverQuest]
      );

      const shuffle = (arr) => {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      };

      // If the hero has NO active quests left on the board, guarantee 1 quest rumor at the Inn.
      // Otherwise roll 0 or 1 rumor patron so quests arrive at a relaxed, unhurried pace.
      const boardIsEmpty = getActiveBoardLeads().length === 0;
      const count = boardIsEmpty
        ? (freshLeads.length > 0 ? 1 : 0)
        : (freshLeads.length > 0 && Math.random() < 0.5 ? 1 : 0);

      if (count === 0) {
        state.tavernPatrons = [];
        return;
      }

      // Gently favor level-appropriate quests (within +2 of hero level) when available
      const heroLv = state.level || 1;
      const levelAppropriate = freshLeads.filter(npc => {
        const adv = ADVENTURES[npc.discoverQuest];
        return adv && (adv.recommendedLevel || 1) <= heroLv + 2;
      });
      const pickPool = shuffle(levelAppropriate.length > 0 ? levelAppropriate : freshLeads);
      state.tavernPatrons = [pickPool[0].id];
    }

    let lastTavernBarkKey = "";
    let lastTavernBarkText = "";

    function getTavernAmbientBark() {
      const done = state.completedQuests || {};
      const doneCount = Object.keys(done).length;
      const key = `${state.name || ""}|${doneCount}|${state.innRested ? 1 : 0}|${state.level || 1}`;
      if (key === lastTavernBarkKey && lastTavernBarkText) return lastTavernBarkText;

      const pool = [
        `A timber-hauler warms his palms by the hearth: "Fog's rolling thick off the Thornwood pines tonight — keep a dry torch in your pack."`,
        `Two off-duty watchmen clack bone dice in the corner, arguing whether Saltfang's tide-caves hide smugglers or sea-beasts.`,
        `Old Bram slides a foaming tankard across the oak bar: "Hearth's hot, stew's thick, and half the frontier's secrets pass through this door."`,
        `A traveling lutist plucks a quiet frontier ballad as rain patters softly against the Rusty Flagon's leaded windows.`,
        `Sparks snap up the stone chimney while a hooded mapmaker traces charcoal lines across a stained frontier chart.`,
        `A silver-haired cartographer taps a cracked brass compass: "The ley-winds shift every new moon—even old frontier trails hide fresh surprises."`,
        `A lantern-maker wipes soot from his spectacles: "Strange bells have been chiming out over the Old Abbey Moorlands—even when there's not a breath of wind."`,
        `An apothecary's runner shakes pine-needles from her cloak: "Fresh silver-dew brambles bloomed along the outskirts this morning—watch for tuskers if you go foraging!"`,
        `A grey-bearded cooper taps a fresh oak cask: "Word from the east road says an old sunken bell-tower cracked open after the last storm—plenty of iron and silver inside for brave hands."`,
        `Two off-duty scouts compare chalk sketches of the frontier: "Take three or four turns down any outskirts trail and you're bound to stumble onto a forgotten dungeon door."`,
        `A young smith's apprentice warms his knuckles by the grate: "Master Haldor's paying top praise for moonstone shards and frost essence—the forge has never burned brighter!"`,
        `A hooded traveler sets a brass lantern beside her mug: "Keep your eyes on the bridge pilings out past Oakhaven—highwaymen love a foggy toll-crossing."`,
        `A grizzled guild initiate rubs his sore shoulder: "Master-at-Arms Varek drills harder than ever—and Ranger-Captain Thorne won't let you leave the hall till you can spot a snare blindfolded!"`,
        `A bright-eyed apprentice mage flips through a dog-eared primer: "Archivist Seraphina opened three new alcoves of spell-scrolls in the Guildhall east wing this morning!"`,
        `A brass-peddler shakes mud from his boots near the hearth: "Watch out for mire-hounds past the mossy waystone circle—nearly lost my whole tool-chest out there!"`,
        `A silver-haired jeweler clinks her pewter cup: "Vault Steward Gareth keeps every lock in Oakhaven Vault polished to a mirror shine—not a single coin's ever gone missing under his watch."`,
        `A weathered herbalist sorts dried bundles beside the fire: "High Cleric Aurelia's healing font at the Temple of the Dawn feels warmer than ever after sunrise."`,
        `A laughing market porter balances two crates on his shoulder: "Borin's steel, Miri's potions, and Orin's glowing trinkets—Oakhaven's courtyard has everything an adventurer could want!"`,
        `An old watch-scout taps his pipe against the hearthstone: "Spotted ruin-stalker goblins stripping the fallen watchtower beacon out past the outskirts—bring a sharp blade if you head that way."`,
        `A traveling chronicler inks a fresh parchment page: "Every blade and relic in the frontier seems to wake with hidden power these days—check your gear closely before a tough fight!"`,
        `A cedar-cutter wipes golden sap from his knuckles: "Found an amber-resin hollow out past the ridge—worth a pouch of silver if you don't wake the armored beetle sleeping inside!"`,
        `A breathless tinker sets a dented copper kettle on the bar: "Lost an axle to crag-hounds two miles north of Oakhaven—thank the Dawn for travelers who still carry sharp steel!"`,
        `A hooded pilgrim warms her cloak beside the embers: "If you hear a cracked bronze bell tolling through the marsh fog, don't follow the sound without an arcane ward ready."`,
        `Waitress Mira sets down a tray of spiced cider with a grin: "New faces drift into the Rusty Flagon every morning after a good night's rest—always worth checking the corner tables!"`,
        `A borderland woodsman sharpens his hatchet by the hearth: "Saw a silver-horned stag clear of poacher snares out by the west ridge—good omen for Oakhaven's trails!"`,
        `A quarryman shakes grey slate dust from his cuffs: "Old quarry lift north of town still has a loaded miner's chest dangling over the pit—if you can get past the shale-draker."`,
        `A cloaked courier warms a cup of mulled wine: "Salt-rimed waystation on the cliff road's got highwaymen squatting in the stalls again—watch for trip-wires by the porch."`,
        `Minstrel Lyra strums a warm hearthside chord: "From sunken dolmens to glowing bog-lanterns, every traveler who sits at Bram's tables brings back a finer ballad!"`,
        `A scarred bounty-hunter taps the crimson wax seals on the square's notice board: "Stack a Blood Moon or Horde Ambush contract if you've got the nerve—the payout's worth every scratch!"`,
        `A veteran caravan guard shivers beside the hearth: "Never underestimate how much ground a true frost giant or adult wyrm commands on the battlefield—keep your spacing!"`,
        `A frontier cartographer unrolls a smudged charcoal sketch on the bar: "Every road you walk beyond Oakhaven's north gate lifts a little more mist off the square's World Map!"`,
        `A dusty ranger warms her boots by the grate: "If you're hauling heavy gold out past the Whispering Waystones, touch the humming rune-ring—sends your coin straight to Oakhaven's Vault."`,
        `A salt-streaked deckhand laughs into his ale: "Saw an iron-plated war-boar they call Grimjaw smash a supply wagon clean in half out past the ridge—good bounty on his tusks!"`,
        `An autumn-cloaked herbalist sets a glowing mushroom cap on the table: "Golden Amber Hollow's got a sheltered campfire where a weary traveler can catch a breath without paying inn-silver."`,
        `A grizzled scout taps his leather journal: "Don't wait for quests to walk up to you—read the rumors in your Hero Journal and follow the matching trails through the wilds!"`
      ];
      if (state.hardcore) {
        pool.push(`A scarred sellsword raises a pewter mug in your direction: "Hardcore blood, eh? One slip beyond the palisade and it's curtains — drink deep while you still draw breath!"`);
      }
      if (done.malakor) {
        pool.push(`An old marsh-trapper leans across the table: "Folks still whisper about Malakor's Sunken Vault—few ever walked back out of that bog with their boots dry!"`);
      }
      if (done.bandit_citadel) {
        pool.push(`A caravan driver hoists a mug toward you: "With Warlord Vane gone from Ravencrest, the east road's finally safe for honest wagons!"`);
      }
      if (done.saltfang) {
        pool.push(`A weathered dockhand grins over his ale: "Since you cleared out Saltfang Cove, the harbor lanterns have burned twice as bright!"`);
      }
      if (done.karak_zul) {
        pool.push(`Two prospectors clink mugs near the fire: "Heard someone braved Karak-Zul and walked back out — Borin's been humming at his forge all week!"`);
      }
      if (done.brasshaven) {
        pool.push(`Pip Cogsworth's soot-smudged apprentice lifts a cider mug by the hearth: "Brasshaven's pistons finally sleep quiet thanks to you—we owe you a round!"`);
      }
      if (done.gloomfen) {
        pool.push(`Herb-Wife Marta grins from a corner booth: "Ever since you shattered Morwenna's marsh-lanterns, the evening mist off Gloomfen smells of sweet cedar again!"`);
      }
      if (done.ashen_keep) {
        pool.push(`Ser Garrick lifts a spiced cider toward you from the corner bench: "Oakhaven's banner still flies clean over Ashen Keep—never thought I'd live to see the Red Baron's fires out!"`);
      }
      if (done.whispering_mines) {
        pool.push(`Foreman Durn laughs beside the hearth: "No more singing quartz keeping my miners awake at night—drinks are on the salt-guild whenever you're in town!"`);
      }
      if (done.wyrm_ridge) {
        pool.push(`A grizzled mountaineer raises his horn of mead toward you: "Clear skies over Wyrm Ridge at last—the mountain shepherds swear the wind itself sings your name!"`);
      }
      if (done.sunken_lighthouse) {
        pool.push(`A coastal pilot claps his mug against the bar: "With the Sunken Lighthouse beacon burning steady again, not a single cargo skiff has kissed the reef!"`);
      }
      if (done.malakor_part2) {
        pool.push(`Grave-Watcher Corvus clinks a silver goblet by the hearth: "Not a single ghost-bell has rung from Malakor's deep necropolis since you shattered Vaelor's crown!"`);
      }
      if (done.thornwood_part2) {
        pool.push(`Elven Ranger Lyra smiles from a quiet booth: "Clean water flows beneath the Heart-Tree again—Thornwood's elders already sing your name in the canopy!"`);
      }
      if ((state.level || 1) >= 7) {
        pool.push(`A hush falls near the hearth as younger sellswords study your scarred gear—word of a frontier legend travels fast in Oakhaven.`);
      }
      if (doneCount >= 5) {
        pool.push(`The hearthside bard tunes a silver string: "Deed after deed—Oakhaven's children already trade tales of your name in the square!"`);
      } else if (doneCount >= 1) {
        pool.push(`Old Bram wipes a mug and nods your way: "Word travels fast down the frontier road, traveler. Good to see a proven blade back by the fire."`);
      }

      lastTavernBarkKey = key;
      lastTavernBarkText = pool[Math.floor(Math.random() * pool.length)];
      return lastTavernBarkText;
    }

    function getShopkeeperGreeting(shopKey, shop) {
      const done = state.completedQuests || {};
      const d = getDerived(state);
      if (shopKey === "armory") {
        if (state.hardcore) return `"No second chances beyond the gates, iron-nerve. Let me check every strap and edge before you head back out."`;
        if (state.difficulty === "tactician" || state.difficulty === "nightmare") return `"Walking the frontier on Tactician or Nightmare steel, eh? Step close—I'll hone that edge twice and check every buckle!"`;
        if (done.karak_zul) return `"That dwarven ore from Karak-Zul still sings on my anvil — you've earned a smith's respect, friend!"`;
        if (done.wyrm_ridge) return `"Cinder-drake scales from Wyrm Ridge? Bring me any scraps you've spared—nothing tempers frontier steel like volcanic ash!"`;
        if (done.brasshaven) return `"Pip sent over a whole crate of salvaged Brasshaven springs—fine temper, too! Need anything reinforced before you head out?"`;
        if (done.ashen_keep) return `"Word of Ashen Keep's fall has every young sellsword asking for crimson-enameled pauldrons! Take first pick of my finest blades."`;
        if (done.bandit_citadel) return `"Since you cleared Ravencrest Citadel, fresh iron bars are rolling into Oakhaven again—pick yourself a proper edge!"`;
        if ((state.level || 1) >= 5) return `"You've got the stance of a seasoned frontier veteran now. Time to trade up to heavier steel!"`;
      }
      if (shopKey === "apothecary") {
        if (Array.isArray(state.activeModifiers) && state.activeModifiers.includes("iron_will")) return `"Swore an Iron Will oath against combat tonics, did you? Smart to still carry salves for the road between fights!"`;
        if (state.hp < d.maxHp) return `"Mercy, you've got fresh road-scrapes on you! Stock up on tonics before those bruises stiffen up."`;
        if (done.gloomfen) return `"Ever since you cleared Gloomfen Bog, my runners bring in the cleanest marsh-lotus petals I've seen in twenty years!"`;
        if (done.sunken_lighthouse) return `"The coastal traders brought fresh sea-kelp and salt-tonic straight past the relit lighthouse—step up and sample the new brews!"`;
        if (done.thornwood_part1) return `"Since you pushed back the Thornwood blight, my herb-pickers finally return with full baskets!"`;
        if ((state.skills || []).includes("Herbalism")) return `"Ah, a fellow hand with roots and poultices! Smell that fresh glowcap tincture — finest batch all season."`;
      }
      if (shopKey === "curios") {
        if (done.crimson_spire) return `"The astral tides have calmed since your venture to the Crimson Spire — my brass astrolabe finally spins true again."`;
        if (done.malakor) return `"The necropolis wards across my counter stopped rattling the very night you broke Malakor's vault—step close and see what's safe to handle now!"`;
        if (done.wyrm_ridge) return `"Ash-glass from Wyrm Ridge? My shelves have been humming ever since you bested that wyrm—come inspect my rarest talismans!"`;
        if (done.whispering_mines) return `"That crystal shard you brought up from the Whispering Salt-Mines still hums softly in my display case! Come see what else I've turned up."`;
        if ((state.arcana || 0) >= 4 || (state.spells || []).length >= 3) return `"A bright arcane resonance follows you in today! Step close — half these charms only wake for a true spellcaster."`;
        if ((d.s?.luck || 0) >= 6) return `"Curious... the silver pendulum behind my counter swings toward you. Fortune favors your steps today, traveler!"`;
      }
      return shop.quote;
    }

    function renderDistrictTavern(box) {
      const focusAct = focusedInteriorNpc?.action?.type === "tavern" ? focusedInteriorNpc.action : null;
      const focusMode = focusAct?.mode || null;

      // 1. Random Ambient Tavern NPC (talkable patron on the inn floor)
      if (focusMode === "ambient") {
        const speaker = focusAct.speaker || focusedInteriorNpc?.name || "Rusty Flagon Patron";
        const bark = getTavernAmbientBark();
        box.innerHTML = `
          <div class="p-4 rounded-xl bg-stone-950/85 border border-amber-600/45 space-y-3 pop-in">
            <div class="flex items-center justify-between gap-2">
              <div class="font-display text-base font-bold text-amber-300">${focusedInteriorNpc?.icon || "🍺"} ${speaker}</div>
              <button id="btn-speak-tavern-bark" type="button" class="px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-amber-950/80 border border-amber-700/40 text-xs text-amber-200 transition">🔊 Speak</button>
            </div>
            <p class="font-story text-base text-amber-100/90 italic leading-relaxed">“${bark}”</p>
            <div class="flex flex-wrap gap-2 pt-1">
              <button id="btn-next-tavern-rumor" type="button" class="px-3.5 py-1.5 rounded-lg bg-stone-900 hover:bg-amber-950/70 border border-amber-700/40 text-xs text-amber-200 transition">🍺 Hear Another Tale</button>
              <button id="btn-done-tavern-chat" type="button" class="px-3.5 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-xs text-stone-300 transition">Step Back to the Inn Floor</button>
            </div>
          </div>
        `;
        box.querySelector("#btn-speak-tavern-bark").onclick = () => window.OAKHAVEN_NARRATOR?.speakAs("tavern_bark", bark, { name: speaker });
        box.querySelector("#btn-next-tavern-rumor").onclick = () => renderDistrictTavern(box);
        box.querySelector("#btn-done-tavern-chat").onclick = () => closeBuildingModal();
        window.OAKHAVEN_NARRATOR?.speakAs("tavern_bark", bark, { name: speaker, autoOnly: true });
        return;
      }

      // 1b. Traveling Patron at Tavern Table (must talk to discover whether they are looking to join!)
      if (focusMode === "traveler" && focusAct.travelerId) {
        window.OAKHAVEN?.Party?.ensurePartyState?.(state, ITEMS_DB);
        const trav = (state.tavernAdventurers || []).find(t => t.id === focusAct.travelerId);
        if (trav) {
          const line = trav.bark || "Pull up a stool, traveler. Long roads ahead.";
          box.innerHTML = `
            <div class="p-4 rounded-xl bg-stone-950/90 border border-amber-600/50 space-y-3 pop-in">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <img id="tavern-trav-portrait" class="w-12 h-12 rounded-full object-cover border-2 border-amber-500/70 shrink-0" alt="${trav.name}" />
                  <div class="min-w-0">
                    <div class="font-display text-lg font-bold text-amber-300 truncate">${trav.name}</div>
                    <div class="text-xs text-stone-400">${trav.raceName} ${trav.className} • Lv.${trav.level}</div>
                  </div>
                </div>
                <button id="btn-speak-trav-bark" type="button" class="px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-amber-950/80 border border-amber-700/40 text-xs text-amber-200 transition shrink-0">🔊 Speak</button>
              </div>
              <p class="font-story text-base text-amber-100/90 italic leading-relaxed">“${line}”</p>
              <div class="flex flex-wrap gap-2 pt-1">
                ${trav.recruitable
                  ? `<button id="btn-inspect-recruit" type="button" class="px-4 py-2 rounded-xl btn-gold text-xs font-display uppercase shadow">🛡️ Inspect Build &amp; Hire (${trav.hireCost} GP)</button>`
                  : `<span class="px-3 py-1.5 rounded-lg bg-stone-900 border border-stone-800 text-xs text-stone-400">Not seeking a company right now.</span>`
                }
                <button id="btn-done-tavern-chat" type="button" class="px-3.5 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-xs text-stone-300 transition">Step Back to the Inn Floor</button>
              </div>
            </div>
          `;
          setImgWithFallback(box.querySelector("#tavern-trav-portrait"), trav.portraitSrc, trav.fallbackSrc);
          box.querySelector("#btn-speak-trav-bark").onclick = () => window.OAKHAVEN_NARRATOR?.speakAs("tavern_bark", line, { name: trav.name });
          box.querySelector("#btn-done-tavern-chat").onclick = () => closeBuildingModal();
          const btnInsp = box.querySelector("#btn-inspect-recruit");
          if (btnInsp) {
            btnInsp.onclick = () => {
              window.OAKHAVEN.Party.openRecruitInspectModal(trav.id, state, getPartyUiContext());
            };
          }
          window.OAKHAVEN_NARRATOR?.speakAs("tavern_bark", line, { name: trav.name, autoOnly: true });
          return;
        }
      }

      // 2. Direct Quest-Giver Patron Token (the NPC token itself replaces the menu button!)
      if (focusMode === "patron" && activeNpcDialogue) {
        const npc = TAVERN_NPCS.find(n => n.id === activeNpcDialogue.npcId);
        if (npc) {
          const hasNewLead = npc.discoverQuest && !state.discoveredQuests.includes(npc.discoverQuest);
          box.innerHTML = `
            <div class="p-4 rounded-xl bg-stone-950/90 border border-amber-500/60 space-y-3 pop-in">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <span class="font-display text-lg font-bold text-amber-300">${npc.name}</span>
                  <span class="text-xs text-stone-400 ml-1.5">— ${npc.role}</span>
                </div>
                <button id="btn-speak-npc" type="button" class="px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-amber-950/80 border border-amber-700/40 text-xs text-amber-200 transition">🔊 Speak</button>
              </div>
              <p class="font-story text-base text-stone-200 leading-relaxed">${activeNpcDialogue.text}</p>
              <div id="npc-options" class="flex flex-wrap gap-2 pt-1"></div>
            </div>
          `;
          box.querySelector("#btn-speak-npc").onclick = () => {
            window.OAKHAVEN_NARRATOR?.speakAs(npc.id, activeNpcDialogue.text, { name: npc.name, role: npc.role });
          };
          const optWrap = box.querySelector("#npc-options");
          npc.options.forEach(opt => {
            const b = document.createElement("button");
            b.className = "px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-amber-950/70 border border-amber-700/50 text-xs text-amber-200 font-semibold transition";
            b.textContent = opt.label;
            b.onclick = () => {
              if (opt.unlock) {
                discoverAdventure(opt.unlock, npc.name);
                window.OAKHAVEN?.Interiors?.refreshTavernPatrons(false);
              }
              activeNpcDialogue = { npcId: npc.id, text: opt.reply };
              window.OAKHAVEN_NARRATOR?.speakAs(npc.id, opt.reply, { name: npc.name, role: npc.role, autoOnly: true });
              renderDistrictTavern(box);
            };
            optWrap.appendChild(b);
          });
          return;
        }
      }

      const alreadyRested = !!(state.innRested || state.innBuff);
      const buffLbl = state.innBuff ? state.innBuff.charAt(0).toUpperCase() + state.innBuff.slice(1) : "";
      const tavernBark = getTavernAmbientBark();
      const hidePatronGrid = focusMode === "inn";
      const innCost = getEffectiveInnRestCost();
      const bramCost = getEffectiveBramTipCost();
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display text-xl font-bold text-amber-300">${hidePatronGrid ? "Innkeeper Bram's Bar Counter" : "The Rusty Flagon Tavern"}</h3>
            <p class="text-xs text-stone-400">${hidePatronGrid ? "Rest for the night to restore HP/MP/Luck and welcome fresh frontier travelers to the tables." : "Hearthfire, warm beds, and frontier rumors from seasoned travelers."}</p>
          </div>
          <button id="btn-inn-rest" ${alreadyRested ? "disabled" : ""} class="px-4 py-2 rounded-xl text-xs font-display uppercase shadow ${alreadyRested ? "bg-stone-800/80 border border-stone-700 text-stone-400 cursor-not-allowed" : "btn-gold"}">
            ${alreadyRested ? `✓ Rested${buffLbl ? ` (+1 ${buffLbl})` : ""} • Quest to Rest Again` : (innCost === 0 ? "🏕️ Rest at Inn (Free • Survival)" : `🛏️ Rest at Inn (${innCost} GP)`)}
          </button>
        </div>
        <div class="mb-3 p-3 rounded-xl bg-stone-950/85 border border-amber-700/40 flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs text-stone-300 min-w-0 flex-1 space-y-1" id="tavern-bram-tip-text">
            ${state.bramLastTip
              ? `<div class="flex flex-wrap items-center gap-1.5">
                   <span class="px-2 py-0.5 rounded bg-stone-900 border border-amber-600/50 text-[10px] font-bold text-amber-300">${state.bramLastTip.tag}</span>
                 </div>
                 <div>${state.bramLastTip.html}</div>`
              : `🍺 <strong>Bram's Bar Rumor:</strong> Travelers come and go every night. Slip Bram ${bramCost} GP for a <strong>1d3 rumor roll</strong> (Party Seekers, Work Leads, or Bram's solemn “wisdom”).`
            }
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${state.bramLastTip ? `<button id="btn-speak-bram-tip" type="button" class="px-2 py-1.5 rounded-lg bg-stone-900 hover:bg-amber-950/80 border border-amber-700/40 text-xs text-amber-200 transition" title="Hear Bram speak his tip">🔊</button>` : ""}
            <button id="btn-bram-tip" type="button" class="px-3 py-1.5 rounded-lg bg-amber-900/90 hover:bg-amber-800 border border-amber-500/60 text-xs font-bold text-amber-100 shrink-0 transition">🪙 ${state.bramLastTip ? `Tip Bram Again (${bramCost} GP)` : `Tip Bram (${bramCost} GP)`}</button>
          </div>
        </div>
        <div class="mb-4 px-3.5 py-2.5 rounded-xl bg-stone-950/70 border border-amber-800/35 text-xs text-amber-100/85 italic font-story leading-relaxed flex items-center justify-between gap-2">
          <span>🔥 ${tavernBark}</span>
          <button id="btn-speak-tavern-bark" type="button" class="shrink-0 px-2 py-1 rounded-lg bg-stone-900 hover:bg-amber-950/80 border border-amber-700/40 text-[11px] not-italic font-sans text-amber-200 transition" title="Hear tavern rumor">🔊</button>
        </div>
        <div id="tavern-dialogue-box" class="${activeNpcDialogue ? "" : "hidden"} mb-4 p-4 rounded-xl bg-stone-950 border border-amber-500/50 space-y-2 pop-in"></div>
        <div id="tavern-npc-grid" class="${hidePatronGrid ? "hidden" : "grid grid-cols-1 sm:grid-cols-2 gap-3"}"></div>
      `;

      const barkBtn = box.querySelector("#btn-speak-tavern-bark");
      if (barkBtn) {
        barkBtn.onclick = () => window.OAKHAVEN_NARRATOR?.speakAs("tavern_bark", tavernBark, { name: "Rusty Flagon Patron" });
      }
      const speakBramBtn = box.querySelector("#btn-speak-bram-tip");
      if (speakBramBtn && state.bramLastTip?.spoken) {
        speakBramBtn.onclick = () => window.OAKHAVEN_NARRATOR?.speakAs("bram", state.bramLastTip.spoken, { name: "Innkeeper Bram", role: "Innkeeper" });
      }
      const bramTipBtn = box.querySelector("#btn-bram-tip");
      if (bramTipBtn) {
        bramTipBtn.onclick = () => {
          const tipCost = getEffectiveBramTipCost();
          if (getTownGold() < tipCost) return toast(`Need ${tipCost} GP to tip Innkeeper Bram!`, "bad");
          if (tipCost > 0) spendGoldWithVault(tipCost);
          state.bramLastTip = rollBramTavernTip(state);
          state.tavernTipRevealed = true;
          sfx("coin");
          if (state.bramLastTip?.spoken) {
            window.OAKHAVEN_NARRATOR?.speakAs("bram", state.bramLastTip.spoken, { name: "Innkeeper Bram", role: "Innkeeper", autoOnly: true });
          }
          toast(`${state.bramLastTip.tag}!`, state.bramLastTip.roll === 3 ? "info" : "gold");
          renderDistrictTavern(box);
          renderSheet();
        };
      }

      box.querySelector("#btn-inn-rest").onclick = () => {
        if (state.innRested || state.innBuff) {
          return toast("You've already rested! Go on a quest before resting at the inn again.", "info");
        }
        const restCost = getEffectiveInnRestCost();
        if (getTownGold() < restCost) return toast(`Need ${restCost} GP for a room at the Rusty Flagon.`, "bad");
        if (restCost > 0) spendGoldWithVault(restCost);
        const statPool = [
          ["might", "Might"],
          ["agility", "Agility"],
          ["arcana", "Arcana"],
          ["spirit", "Spirit"],
          ["luck", "Luck"]
        ];
        const [statKey, statLabel] = statPool[Math.floor(Math.random() * statPool.length)];
        state.innRested = true;
        state.innBuff = statKey;
        const d = getDerived(state);
        state.hp = d.maxHp; state.mp = d.maxMp; state.currentLuck = d.maxLuck;
        rollTavernPatrons(); // Fresh travelers arrive at the Rusty Flagon overnight!
        window.OAKHAVEN?.Interiors?.resetTavernCrowd();
        sfx("heal");
        toast(`Rested! Full HP/MP/Luck & Well-Rested Buff: +1 ${statLabel} for your next adventure!`, "good");
        addLog(`Rested at the Rusty Flagon (${restCost === 0 ? "Free • Survival" : `-${restCost} GP`}) — Well-Rested: +1 ${statLabel} for next adventure.`, "good");
        renderTown();
        renderSheet();
      };

      const dBox = box.querySelector("#tavern-dialogue-box");
      if (activeNpcDialogue) {
        const npc = TAVERN_NPCS.find(n => n.id === activeNpcDialogue.npcId);
        if (npc) {
          dBox.innerHTML = `
            <div class="flex items-center justify-between gap-2">
              <div class="font-display text-sm font-bold text-amber-300">${npc.name} <span class="text-xs text-stone-400 font-normal">— ${npc.role}</span></div>
              <div class="flex items-center gap-2 shrink-0">
                <button id="btn-speak-npc" type="button" class="px-2 py-0.5 rounded-lg bg-stone-900 hover:bg-amber-950/80 border border-amber-700/40 text-[11px] text-amber-200 transition" title="Hear ${npc.name} speak">🔊 Speak</button>
                <button id="btn-close-npc" class="text-xs text-stone-400 hover:text-stone-200">Close ✕</button>
              </div>
            </div>
            <p class="font-story text-base text-stone-200 leading-relaxed">${activeNpcDialogue.text}</p>
            <div id="npc-options" class="flex flex-wrap gap-2 pt-1"></div>
          `;
          dBox.querySelector("#btn-speak-npc").onclick = () => {
            window.OAKHAVEN_NARRATOR?.speakAs(npc.id, activeNpcDialogue.text, { name: npc.name, role: npc.role });
          };
          dBox.querySelector("#btn-close-npc").onclick = () => {
            window.OAKHAVEN_NARRATOR?.stop(true);
            activeNpcDialogue = null;
            renderDistrictTavern(box);
          };
          const optWrap = dBox.querySelector("#npc-options");
          npc.options.forEach(opt => {
            const b = document.createElement("button");
            b.className = "px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-amber-950/70 border border-amber-700/40 text-xs text-amber-200 transition";
            b.textContent = opt.label;
            b.onclick = () => {
              if (opt.unlock) discoverAdventure(opt.unlock, npc.name);
              activeNpcDialogue = { npcId: npc.id, text: opt.reply };
              window.OAKHAVEN_NARRATOR?.speakAs(npc.id, opt.reply, { name: npc.name, role: npc.role, autoOnly: true });
              renderDistrictTavern(box);
            };
            optWrap.appendChild(b);
          });
        }
      }

      if (!Array.isArray(state.tavernPatrons)) {
        rollTavernPatrons();
      } else if (state.tavernPatrons.length > 1) {
        state.tavernPatrons = state.tavernPatrons.slice(0, 1);
      }
      // Safety net: if the Quest Board has no available quests, guarantee 1 fresh lead at the Inn
      if (getActiveBoardLeads().length === 0) {
        const hasFreshPatron = state.tavernPatrons.some(id => {
          const n = TAVERN_NPCS.find(x => x.id === id);
          return n && n.discoverQuest && !state.discoveredQuests.includes(n.discoverQuest) && !state.completedQuests[n.discoverQuest];
        });
        if (!hasFreshPatron) rollTavernPatrons();
      }

      const visibleNpcs = TAVERN_NPCS.filter(npc =>
        npc.id === "bram" ||
        (state.tavernPatrons.includes(npc.id) &&
          (!npc.reqQuest || !!state.completedQuests[npc.reqQuest]))
      );

      const grid = box.querySelector("#tavern-npc-grid");
      visibleNpcs.forEach(npc => {
        const hasNewLead = npc.discoverQuest && !state.discoveredQuests.includes(npc.discoverQuest);
        const c = document.createElement("button");
        c.type = "button";
        c.className = "text-left p-3.5 rounded-xl bg-stone-950/85 hover:bg-stone-900 border border-stone-800 hover:border-amber-600/50 transition";
        c.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="font-display text-sm font-bold text-amber-200">${npc.name}</span>
          </div>
          <div class="text-[11px] text-stone-400 mt-0.5">${npc.role}</div>
        `;
        c.onclick = () => {
          activeNpcDialogue = { npcId: npc.id, text: npc.greeting };
          window.OAKHAVEN_NARRATOR?.speakAs(npc.id, npc.greeting, { name: npc.name, role: npc.role, autoOnly: true });
          renderDistrictTavern(box);
        };
        grid.appendChild(c);
      });
      if (visibleNpcs.length <= 1) {
        const quiet = document.createElement("div");
        quiet.className = "p-3.5 rounded-xl bg-stone-950/60 border border-dashed border-stone-800 text-xs text-stone-400 italic flex items-center";
        quiet.textContent = "A quiet evening at the Rusty Flagon — no travelers have new rumors right now. Complete a quest or rest at the inn to see who wanders in next.";
        grid.appendChild(quiet);
      }
    }

    const WILDERNESS_ZONES = [
      { id: "thornwood", name: "Thornwood Wilds", icon: "🌲", desc: "Misty pine trails, rushing river ravines, herb glades, and hidden forest ruins.", mats: ["glowcap_spores", "runed_shards"], bonusMats: ["alchemical_oil", "moonstone_shard", "iron_ore"], beast: { name: "Thornwood Timber Wolves", desc: "Lean grey frontier wolves hunting along the pine ridge.", undead: false }, themeWords: ["forest", "wood", "grove", "willow", "briar", "fey", "mill", "river", "tree", "beast", "bear", "worg", "thorn"] },
      { id: "cliffs", name: "Saltfang Coast & Cliffs", icon: "🌊", desc: "Sea-sprayed headlands, tidal caves, weathered footbridges, and smuggler coves.", mats: ["sea_salt", "iron_ore"], bonusMats: ["frost_essence", "dragonscale_scrap", "alchemical_oil"], beast: { name: "Saltfang Reef-Stalkers", desc: "Armored tide-pool predators skittering out of coastal caves.", undead: false }, themeWords: ["sea", "coast", "ship", "pirate", "island", "harbor", "cove", "dock", "barge", "beacon", "salt", "kraken", "water", "lake"] },
      { id: "ruins", name: "Old Abbey Moorlands", icon: "🏚️", desc: "Fog-wrapped cairns, crumbling border roads, bandit ambushes, and sunken crypts.", mats: ["bone_dust", "shadow_essence"], bonusMats: ["obsidian_dust", "moonstone_shard", "runed_shards"], beast: { name: "Moorland Bone-Stalkers", desc: "Risen skeletal raiders prowling the fog-shrouded cairns.", undead: true }, themeWords: ["crypt", "tomb", "barrow", "undead", "ossuary", "abbey", "tower", "spire", "citadel", "shadow", "ghoul", "lich", "vampire", "dungeon", "ruin"] }
    ];

    function renderDistrictOutskirts(box) {
      const undiscoveredPool = Object.values(ADVENTURES).filter(
        adv => adv && !adv.isRandomEncounter && !adv.reqQuest && !state.discoveredQuests.includes(adv.id) && !state.completedQuests[adv.id]
      );
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h3 class="font-display text-xl font-bold text-amber-300">The Outskirts — Wilderness Exploration</h3>
          <span class="px-2.5 py-1 rounded-full bg-stone-950 border border-emerald-700/40 text-xs text-emerald-300 font-semibold">
            🗺️ ${undiscoveredPool.length} Undiscovered Trails
          </span>
        </div>
        <p class="text-xs text-stone-400 mb-4">Embark on a 3–6 encounter wilderness expedition beyond Oakhaven's walls — brave random frontier perils, chart the World Map, and follow the trail to a quest from your Hero Journal!</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3" id="outskirts-grid"></div>
        <button id="btn-wander-random" class="w-full py-2.5 rounded-xl bg-stone-950 hover:bg-amber-950/60 border border-amber-600/50 text-xs font-display uppercase tracking-wider text-amber-200 transition">
          🧭 Wander a Random Frontier Trail
        </button>
      `;
      const grid = document.getElementById("outskirts-grid");
      WILDERNESS_ZONES.forEach(z => {
        const allZoneMats = [...(z.mats || []), ...(z.bonusMats || [])];
        const matNames = [...new Set(allZoneMats)].map(m => ITEMS_DB[m]?.name || m).join(" • ");
        const c = document.createElement("div");
        c.className = "p-4 rounded-xl bg-stone-950/85 border border-stone-800 hover:border-amber-700/50 flex flex-col justify-between gap-3 transition";
        c.innerHTML = `
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xl">${z.icon}</span>
              <h4 class="font-display text-sm font-bold text-amber-200">${z.name}</h4>
            </div>
            <p class="text-xs text-stone-400 mt-1.5 leading-relaxed">${z.desc}</p>
            <div class="mt-2.5 text-[10px] text-emerald-300/90">🌿 Common Finds: ${matNames}</div>
          </div>
          <button class="w-full py-2 rounded-lg btn-gold text-xs font-display uppercase tracking-wider">Explore Wilds →</button>
        `;
        c.querySelector("button").onclick = () => startWildernessExpedition(z);
        grid.appendChild(c);
      });
      box.querySelector("#btn-wander-random").onclick = () => {
        const z = WILDERNESS_ZONES[Math.floor(Math.random() * WILDERNESS_ZONES.length)];
        startWildernessExpedition(z);
      };
    }

    function describeDungeonEntranceForQuest(quest, zone) {
      const blob = `${quest.title || ""} ${quest.subtitle || ""} ${quest.summary || ""}`.toLowerCase();
      if (/crypt|tomb|barrow|undead|ossuary|grave|lich|vampire|ghoul|abbey|catacomb|ghost|haunt/.test(blob)) {
        return {
          title: "A Moss-Choked Crypt Archway",
          prose: `Parting a curtain of grey brambles deep in ${zone.name}, you stop short before a sunken archway of cracked limestone. Grave-cold mist curls out between weathered skulls carved into the lintel, and faint lantern-flickers stir in the dark steps below.`
        };
      }
      if (/sea|coast|ship|pirate|island|harbor|cove|dock|barge|beacon|salt|kraken|tide|reef/.test(blob)) {
        return {
          title: "A Tide-Carved Sea-Cave",
          prose: `Following a narrow gull-crowded ledge along ${zone.name}, you discover a jagged sea-cave mouth half-hidden behind crashing surf. Smuggler rope-ladders dangle into the brine-scented gloom, and the echo of distant voices carries up from the dark water.`
        };
      }
      if (/tower|spire|wizard|mage|arcane|clockwork|alchem|crystal|portal|rift|astral|plan/.test(blob)) {
        return {
          title: "A Shimmering Rune-Carved Threshold",
          prose: `Beyond a quiet ridge in ${zone.name}, the air suddenly hums with static and the scent of ozone. Through parting mist rises an ancient, rune-etched stone threshold pulsing with restless arcane light — a gateway leading straight into a perilous mystery.`
        };
      }
      if (/cavern|cave|mine|dwarf|dwarven|underworld|deep|pit|tunnel|mountain|pass|chasm/.test(blob)) {
        return {
          title: "A Sunken Mountain Fissure",
          prose: `Behind a tumbled boulder slide in ${zone.name}, you uncover a yawning subterranean fissure shored up with iron-bolted dwarven timbers. Cold drafts carry the clang of distant metal and the unmistakable hush of an ancient underground lair.`
        };
      }
      if (/fey|forest|willow|wood|grove|river|mill|briar|thorn|garden|hedge|swamp|marsh|oasis/.test(blob)) {
        return {
          title: "A Silver-Barked Woodland Arch",
          prose: `Where the footpath narrows inside ${zone.name}, two ancient silver-barked trees lean together to form a natural living archway. Strange fireflies drift along a mossy track beyond the roots, whispering of wild magic and danger ahead.`
        };
      }
      return {
        title: "A Forgotten Frontier Trailhead",
        prose: `Off the beaten track in ${zone.name}, you stumble upon a weathered wooden signpost half-buried in ferns beside fresh boot-tracks and scorched lantern-glass. The narrow trail winds straight toward a brewing crisis on the frontier.`
      };
    }

    function pickWildernessDungeonQuest(zone) {
      const heroLv = state.level || 1;
      const undiscovered = Object.values(ADVENTURES).filter(
        adv => adv && !adv.isRandomEncounter && !adv.reqQuest && !state.discoveredQuests.includes(adv.id) && !state.completedQuests[adv.id]
      );
      if (undiscovered.length === 0) return null;

      // Prefer quests close to hero's level (<= heroLv + 2)
      const nearLevel = undiscovered.filter(a => (a.recommendedLevel || 1) <= heroLv + 2);
      const pool = nearLevel.length > 0 ? nearLevel : undiscovered;

      // Gently prefer quests whose theme matches the explored region
      const themed = pool.filter(a => {
        const txt = `${a.title || ""} ${a.subtitle || ""} ${a.summary || ""}`.toLowerCase();
        return (zone.themeWords || []).some(w => txt.includes(w));
      });
      const finalPool = themed.length > 0 ? themed : pool;
      return finalPool[Math.floor(Math.random() * finalPool.length)];
    }

    function pickOutskirtsBuilderIndex(totalCount, usedIndices = []) {
      const used = new Set(Array.isArray(usedIndices) ? usedIndices : []);
      const avail = [];
      for (let i = 0; i < totalCount; i++) {
        if (!used.has(i)) avail.push(i);
      }
      const pool = avail.length > 0 ? avail : Array.from({ length: totalCount }, (_, i) => i);
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function buildWildernessEncounter(zone, opts = {}) {
      const lv = Math.max(1, state.level || 1);
      const dc = Math.min(16, 10 + Math.floor(lv / 2));
      const matId = zone.mats[Math.floor(Math.random() * zone.mats.length)];
      const matName = ITEMS_DB[matId]?.name || "Wild Herbs";
      const altMatId = zone.mats.find(m => m !== matId) || matId;
      const altMatName = ITEMS_DB[altMatId]?.name || matName;
      const lootRarity = lv >= 7 ? "rare" : lv >= 4 ? "uncommon" : "common";
      const baseGold = 10 + lv * 6;
      const baseXp = 18 + lv * 10;

      // Guaranteed undiscovered Quest Entrance on the final encounter of an Outskirts expedition (or fallback 25% if called without opts)
      const dungeonQuest = opts.noQuest ? null : pickWildernessDungeonQuest(zone);
      if (dungeonQuest && (opts.forceQuest || (!opts.noQuest && Math.random() < 0.25))) {
        const ent = describeDungeonEntranceForQuest(dungeonQuest, zone);
        const cleanSub = cleanQuestSubtitle(dungeonQuest.subtitle);
        const stepTag = (opts.step && opts.total) ? `Final Encounter (${opts.step}/${opts.total}) • ` : "";
        return {
          id: "_wilderness_encounter",
          isRandomEncounter: true,
          isQuestDiscoveryFinale: true,
          title: `${zone.icon} ${zone.name} — Hidden Entrance`,
          subtitle: `${stepTag}${ent.title}`,
          difficulty: dungeonQuest.difficulty || "Adventure",
          recommendedLevel: dungeonQuest.recommendedLevel || lv,
          totalPages: 1,
          pages: {
            1: {
              zone: zone.name,
              title: ent.title,
              safeRetreat: true,
              text: `${ent.prose}<br/><br/><strong>Discovered Adventure:</strong> ${dungeonQuest.title}${cleanSub ? ` <em>(${cleanSub})</em>` : ""} — <strong>${dungeonQuest.difficulty || "Medium"} (Lv. ${dungeonQuest.recommendedLevel || 1}+)</strong>.<br/>${dungeonQuest.summary}`,
              choices: [
                {
                  t: `⚔️ Step Inside & Begin "${dungeonQuest.title}" Immediately!`,
                  startQuestDirect: dungeonQuest.id,
                  discoverySource: `Discovered in ${zone.name}`
                },
                {
                  t: "🗺️ Record the Lead in Your Hero Journal & Return to Oakhaven",
                  markQuestAndReturn: dungeonQuest.id,
                  discoverySource: `Discovered in ${zone.name}`
                }
              ]
            }
          }
        };
      }

      // Otherwise roll from 8 rich wilderness encounter archetypes
      const encounterBuilders = [
        // 1. Peaceful Walk & Wild Herb Glade
        () => ({
          id: "_wilderness_encounter",
          isRandomEncounter: true,
          title: `${zone.icon} ${zone.name} — Quiet Trail`,
          subtitle: "Wilderness Foraging",
          difficulty: "Peaceful",
          recommendedLevel: lv,
          totalPages: 3,
          pages: {
            1: {
              zone: zone.name,
              title: "A Sunlit Patch of Wild Herbs",
              safeRetreat: true,
              text: `The frontier trail winds peacefully beneath birdsong and shifting light. Just off the mossy path, you spot a thriving cluster of wild ${matName} growing beside a trickling spring — untouched by travelers.`,
              choices: [
                {
                  t: `Carefully harvest the ${matName} roots and spores without bruising them.`,
                  badge: `Survival / Spirit DC ${dc}`,
                  check: {
                    stat: "spirit", skill: "Survival", dc, pass: 2, fail: 3,
                    passMsg: `Your deft harvest yields a double bundle of ${matName}!`,
                    failMsg: `You gather a modest handful of ${matName} before the breeze scatters the rest.`
                  },
                  onPass: { item: matId, gold: Math.round(baseGold * 0.5) }
                },
                {
                  t: "Pause by the cool spring to brew a soothing field poultice and catch your breath.",
                  onChoose: { healHp: 8 + lv * 2, healMp: 3, msg: `Cool spring water and wild herbs restore +${8 + lv * 2} HP and +3 MP!` },
                  to: 3
                },
                {
                  t: "Follow faint deer tracks behind the spring to see what else grows nearby.",
                  badge: `Perception / Luck DC ${dc}`,
                  check: {
                    stat: "luck", skill: "Perception", dc, pass: 2, fail: 3,
                    passMsg: `You discover a mossy waystone hiding ${altMatName} and a few silver coins!`,
                    failMsg: `The tracks fade into thick ferns, though the peaceful walk steadies your nerves.`
                  },
                  onPass: { item: altMatId, gold: baseGold }
                }
              ]
            },
            2: {
              zone: zone.name,
              title: "A Bountiful Walk",
              text: `You tuck your fresh finds safely into your pack and enjoy the quiet road back toward Oakhaven's wooden palisade.`,
              onEnter: { item: matId },
              ending: { type: "true", title: "Bountiful Foraging", xp: baseXp, gold: Math.round(baseGold * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone: zone.name,
              title: "Peaceful Return",
              text: `Refreshed by the open frontier air, you stroll back along the sunlit path toward Oakhaven.`,
              onEnter: { item: matId },
              ending: { type: "true", title: "Quiet Frontier Walk", xp: Math.round(baseXp * 0.7), gold: 0, trophy: "" },
              choices: []
            }
          }
        }),

        // 2. Raging River & Fallen Log Crossing
        () => {
          const slipDmg = Math.max(3, 2 + Math.floor(lv * 1.2));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Raging River`,
            subtitle: "Wilderness Crossing",
            difficulty: "Hazard",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Fallen Log Over the Rapids",
                safeRetreat: true,
                text: `Snowmelt and mountain rain have turned the creek crossing into a foaming torrent! A single moss-slick pine log spans the roaring gorge — and on the far bank gleams an abandoned pack beside a cluster of ${altMatName}.`,
                choices: [
                  {
                    t: "Sprint lightly across the slick fallen log, keeping your balance above the spray!",
                    badge: `Athletics / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Athletics", dc, pass: 2, fail: 3,
                      failDmg: slipDmg,
                      passMsg: "You glide across the slick bark without a single misstep!",
                      failMsg: `Your boot slips on wet moss — icy rapids batter you (-${slipDmg} HP) before you haul yourself onto the far stones!`
                    }
                  },
                  {
                    t: "Test the bark, kick away loose moss, and cross slowly using a sturdy walking-branch.",
                    badge: `Survival / Spirit DC ${dc - 1}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc: Math.max(9, dc - 1), pass: 2, fail: 3,
                      failDmg: Math.max(2, slipDmg - 2),
                      passMsg: "Patience pays off — you pick every foothold cleanly across the torrent!",
                      failMsg: `A chunk of wet bark gives way — you scrape your shins (-${Math.max(2, slipDmg - 2)} HP) scrambling to the bank!`
                    }
                  },
                  {
                    t: "Respect the raging river and follow the safer high-ridge path back to town.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Dry Boots & Far-Bank Spoils",
                text: `Safe on the far bank, you harvest the ${altMatName} and rummage through the weathered pack — recovering dry silver coins and a corked potion!`,
                onEnter: { item: altMatId, gold: baseGold },
                ending: { type: "true", title: "Master of the Crossing", xp: Math.round(baseXp * 1.2), gold: Math.round(baseGold * 0.6), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Soaked, But Across",
                text: `Dripping wet and shivering, you still manage to grab a bundle of ${altMatName} from the bank before taking the dry upper footbridge back toward Oakhaven.`,
                onEnter: { item: altMatId },
                ending: { type: "true", title: "Braved the Torrent", xp: baseXp, gold: Math.round(baseGold * 0.4), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "A Wise Detour",
                text: `You follow the dry pine ridge back toward Oakhaven, spotting a stray patch of ${matName} along the way.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Safe Detour", xp: Math.round(baseXp * 0.6), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 3. Highway Bandit Ambush
        () => ({
          id: "_wilderness_encounter",
          isRandomEncounter: true,
          title: `${zone.icon} ${zone.name} — Bandit Ambush`,
          subtitle: "Highway Brigands",
          difficulty: "Combat",
          recommendedLevel: lv,
          totalPages: 4,
          pages: {
            1: {
              zone: zone.name,
              title: "Steel in the Brush!",
              safeRetreat: true,
              text: `A whistle slices through the quiet air of ${zone.name}! Three scarred frontier brigands step out from behind mossy boulders with notched blades and a strung bow: "Drop your coin-pouch, traveler — nice and slow!"`,
              choices: [
                {
                  t: "Duck into the roadside brush to turn the tables and ambush their flank!",
                  badge: `Stealth / Agility DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Stealth", dc, pass: 2, fail: 2,
                    passMsg: "You circle behind the lookout and strike before they can form a line!",
                    failMsg: "A dry twig snaps — the brigands rush you with weapons raised!"
                  },
                  onPass: { cw: "AMBUSH_TURNED" }
                },
                {
                  t: "Glare coldly at their leader and warn them they picked the wrong adventurer!",
                  badge: `Persuasion / Might DC ${dc + 1}`,
                  check: {
                    stat: "might", skill: "Persuasion", dc: dc + 1, pass: 3, fail: 2,
                    passMsg: "Their leader pales at your steely composure and mutters a hasty retreat, dropping a stolen purse!",
                    failMsg: "The brigands laugh bitterly and lunge forward!"
                  }
                },
                {
                  t: "Draw your weapon and defend yourself!",
                  to: 2
                }
              ]
            },
            2: {
              zone: zone.name,
              title: "Frontier Skirmish",
              text: `The highway brigands close in across the dirt track, slashing wildly to take your pack!`,
              enemy: {
                name: "Frontier Highway Bandits",
                desc: `Desperate road-brigands preying on travelers outside ${zone.name}.`,
                hp: 14 + lv * 7,
                ac: 11 + Math.floor(lv / 2),
                atk: 3 + lv,
                dmg: 4 + Math.floor(lv * 1.1),
                xp: 26 + lv * 14,
                gold: 12 + lv * 8,
                items: rollRandomLoot(["consumable", "valuable", "weapon"], 1, lootRarity),
                flee: 4,
                weakCw: ["AMBUSH_TURNED"]
              },
              choices: [
                { t: "Search the defeated brigands' camp-sack and head back to Oakhaven.", to: 3 }
              ]
            },
            3: {
              zone: zone.name,
              title: "Road Cleared",
              text: `With the brigands routed, the frontier trail is safer for Oakhaven's merchants — and you recover a bundle of stolen supplies!`,
              onEnter: { item: matId },
              ending: { type: "true", title: "Bandit Ambush Repelled", xp: Math.round(baseXp * 1.3), gold: baseGold, trophy: "" },
              choices: []
            },
            4: {
              zone: zone.name,
              title: "Slipped Away",
              text: `You break contact through the treeline and circle safely back toward Oakhaven's gates.`,
              ending: { type: "true", title: "Escaped the Ambush", xp: Math.round(baseXp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        }),

        // 4. Region Beast / Undead Skirmish
        () => ({
          id: "_wilderness_encounter",
          isRandomEncounter: true,
          title: `${zone.icon} ${zone.name} — Wild Predators`,
          subtitle: "Wilderness Skirmish",
          difficulty: "Combat",
          recommendedLevel: lv,
          totalPages: 4,
          pages: {
            1: {
              zone: zone.name,
              title: "Stalked on the Ridge",
              safeRetreat: true,
              text: `A low rattle echoes along the rocky trail in ${zone.name}. Ahead, ${zone.beast.name} emerge from the shadows, blocking the path toward a gleaming vein of ${altMatName}!`,
              choices: [
                {
                  t: "Stand your ground and drive the predators back with steel and spell!",
                  to: 2
                },
                {
                  t: "Creep along the downwind ledge to slip past them and claim the cache unseen.",
                  badge: `Stealth / Agility DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Stealth", dc, pass: 3, fail: 2,
                    passMsg: "You slip silently past the prowlers and snatch the materials untouched!",
                    failMsg: "Loose gravel tumbles down the ridge — they lunge straight at you!"
                  }
                },
                {
                  t: "Back away calmly and return down the safe road to Oakhaven.",
                  to: 4
                }
              ]
            },
            2: {
              zone: zone.name,
              title: zone.beast.name,
              text: `${zone.beast.name} rush down the narrow ridge in a fury of claws and fangs!`,
              enemy: {
                name: zone.beast.name,
                desc: zone.beast.desc,
                hp: 16 + lv * 7,
                ac: 11 + Math.floor(lv / 2),
                atk: 3 + lv,
                dmg: 4 + Math.floor(lv * 1.15),
                undead: !!zone.beast.undead,
                xp: 28 + lv * 15,
                gold: 10 + lv * 6,
                items: rollRandomLoot(["material", "consumable"], 1, lootRarity),
                flee: 4
              },
              choices: [
                { t: `Gather the ${altMatName} along the ridge and return to town.`, to: 3 }
              ]
            },
            3: {
              zone: zone.name,
              title: "Spoils of the Ridge",
              text: `You gather ${altMatName} from the cleared ridge and head back toward Oakhaven.`,
              onEnter: { item: altMatId },
              ending: { type: "true", title: "Cleared the Frontier Ridge", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.6), trophy: "" },
              choices: []
            },
            4: {
              zone: zone.name,
              title: "Cautious Retreat",
              text: `You leave the predators to their territory and stroll safely back to Oakhaven.`,
              ending: { type: "true", title: "Returned Safely", xp: Math.round(baseXp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        }),

        // 5. Abandoned Camp & Wayside Shrine
        () => ({
          id: "_wilderness_encounter",
          isRandomEncounter: true,
          title: `${zone.icon} ${zone.name} — Wayside Camp`,
          subtitle: "Frontier Discovery",
          difficulty: "Discovery",
          recommendedLevel: lv,
          totalPages: 3,
          pages: {
            1: {
              zone: zone.name,
              title: "The Old Wayfarer's Shrine",
              safeRetreat: true,
              text: `In a sheltered hollow of ${zone.name}, you come upon a mossy wayside shrine beside an abandoned prospector's camp. A rusted lockbox peeks out beneath a fallen canvas tarp, while clear rainwater sparkles in the shrine's stone basin.`,
              choices: [
                {
                  t: "Check the tarp for tripwires and pry open the prospector's lockbox.",
                  badge: `Lockpicking / Agility DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Lockpicking", dc, pass: 2, fail: 3,
                    failDmg: 3,
                    passMsg: "Click! Inside lies dry silver coin and a corked Healing Potion!",
                    failMsg: "A rusted needle-spring nicks your thumb (-3 HP) before you pry the lid free!"
                  },
                  onPass: { item: "health_potion", gold: baseGold }
                },
                {
                  t: "Kneel quietly at the wayside shrine and wash the trail-dust from your brow.",
                  onChoose: { healHp: 10 + lv * 2, healMp: 4, msg: `A calm blessing settles over you (+${10 + lv * 2} HP, +4 MP)!` },
                  to: 3
                }
              ]
            },
            2: {
              zone: zone.name,
              title: "Prospector's Hoard",
              text: `You pack away the prospector's salvage and a stray pouch of ${matName} before heading back to Oakhaven.`,
              onEnter: { item: matId },
              ending: { type: "true", title: "Wayside Salvage", xp: baseXp, gold: Math.round(baseGold * 0.5), trophy: "" },
              choices: []
            },
            3: {
              zone: zone.name,
              title: "Quiet Blessing",
              text: `Steadied by the quiet hollow, you gather a handful of ${matName} and return to Oakhaven.`,
              onEnter: { item: matId },
              ending: { type: "true", title: "Rested at the Wayside Shrine", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
              choices: []
            }
          }
        }),

        // 6. Wandering Frontier Peddler
        () => ({
          id: "_wilderness_encounter",
          isRandomEncounter: true,
          title: `${zone.icon} ${zone.name} — Traveling Peddler`,
          subtitle: "Roadside Bargain",
          difficulty: "Encounter",
          recommendedLevel: lv,
          totalPages: 4,
          pages: {
            1: {
              zone: zone.name,
              title: "Barnaby Quill's Tin-Bell Cart",
              safeRetreat: true,
              text: `The cheerful clatter of tin pots and brass bells echoes along the winding track of ${zone.name}. A dappled mule pulls a canvas-topped cart led by Barnaby Quill, a grinning frontier peddler in a patched oilskin coat. "Ho there, road-walker! Care to haggle over field supplies, test your eye on my curiosity tray, or share a mug of spiced cider?"`,
              choices: [
                {
                  t: "Haggle sharply with Barnaby for a road-weary discount on his healing stock.",
                  badge: `Persuasion / Spirit DC ${dc}`,
                  check: {
                    stat: "spirit", skill: "Persuasion", dc, pass: 2, fail: 3,
                    passMsg: "Barnaby roars with laughter at your sharp tongue and tosses in a Health Potion and loose silver!",
                    failMsg: "Barnaby winks and taps his nose: 'Fair try, friend, but a peddler's got to eat!'"
                  },
                  onPass: { item: "health_potion", gold: Math.round(baseGold * 0.5) }
                },
                {
                  t: "Scan his dusty brass curiosity tray for a mispriced treasure he overlooked.",
                  badge: `Perception / Luck DC ${dc + 1}`,
                  check: {
                    stat: "luck", skill: "Perception", dc: dc + 1, pass: 2, fail: 3,
                    passMsg: `Beneath tarnished spoons you spot a pristine bundle of ${altMatName} and a stray silver trade-bar!`,
                    failMsg: "Nothing but bent candlesticks and chipped teacups today — though Barnaby appreciates your company."
                  },
                  onPass: { item: altMatId, gold: baseGold }
                },
                {
                  t: "Sit on the wagon tailboard, sip hot spiced cider, and swap frontier news.",
                  onChoose: { healHp: 8 + lv * 2, healMp: 4, msg: `Spiced cider and good company restore +${8 + lv * 2} HP and +4 MP!` },
                  to: 4
                }
              ]
            },
            2: {
              zone: zone.name,
              title: "A Bargain Well Struck",
              text: `Barnaby tips his waxed cap and hands over a spare pouch of ${matName} for the road before clicking his tongue to start the mule onward.`,
              onEnter: { item: matId },
              ending: { type: "true", title: "Frontier Bargain", xp: Math.round(baseXp * 1.15), gold: Math.round(baseGold * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone: zone.name,
              title: "No Hard Feelings",
              text: `Barnaby chuckles, hands you a complimentary pinch of ${matName} "for next time," and rolls on down the frontier track.`,
              onEnter: { item: matId },
              ending: { type: "true", title: "Met the Road Peddler", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
              choices: []
            },
            4: {
              zone: zone.name,
              title: "Warm Cider on the Trail",
              text: `Warmed by the cider and richer in frontier gossip, you pocket a gifted bundle of ${matName} and stroll back toward Oakhaven.`,
              onEnter: { item: matId },
              ending: { type: "true", title: "Roadside Hospitality", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
              choices: []
            }
          }
        }),

        // 7. Wounded Frontier Scout
        () => {
          const grazeDmg = Math.max(2, 1 + Math.floor(lv * 0.8));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Wounded Scout`,
            subtitle: "Frontier Rescue",
            difficulty: "Rescue",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "A Watch-Cloak Beneath the Boulders",
                safeRetreat: true,
                text: `Tucked beneath a wind-bent boulder in ${zone.name}, a young Oakhaven watch-scout presses a torn cloak against a bleeding shoulder while snapped arrow-shafts litter the mud. "Thank the lanterns... raiders drove me off the ridge! Could you bind this cut or help me back toward the palisade?"`,
                choices: [
                  {
                    t: "Crush wild roadside herbs into a field poultice and bind the scout's shoulder cleanly.",
                    badge: `Herbalism / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 2, fail: 3,
                      passMsg: "Your steady hands stanch the bleeding immediately — the scout rises with renewed color!",
                      failMsg: "The bandage holds well enough to walk, though the march back is slow and tense."
                    }
                  },
                  {
                    t: "Shoulder the scout's pack, brace their arm, and haul them briskly off the ridge.",
                    badge: `Athletics / Might DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 2, fail: 3,
                      passMsg: "You power down the rocky switchback without breaking stride, outpacing any pursuit!",
                      failMsg: "Steep shale slows your footing, yet you stubbornly drag the scout into safe treeline."
                    }
                  },
                  {
                    t: "Keep watch over the ridge-line while they catch their breath, spotting any raiders early.",
                    badge: `Perception / Agility DC ${dc - 1}`,
                    check: {
                      stat: "agility", skill: "Perception", dc: Math.max(9, dc - 1), pass: 2, fail: 4,
                      failDmg: grazeDmg,
                      passMsg: "You spot a flanking patrol in time to slip cleanly down a hidden ravine!",
                      failMsg: `A stray arrow grazes your sleeve (-${grazeDmg} HP) as you pull the scout into the brush!`
                    }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Gratitude of the Watch",
                text: `At Oakhaven's outer lantern-post, the watch-sergeant salutes your bravery and presses a silver bounty purse, a Bramble Antidote, and a fresh satchel of ${altMatName} into your hands!`,
                onEnter: { item: "antidote", gold: baseGold },
                ending: { type: "true", title: "Frontier Rescue", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.6), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Rough March Home",
                text: `Mud-spattered and breathless, you guide the scout safely through Oakhaven's palisade. Before heading to the healer, they insist you take their gathered pouch of ${matName}.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Escorted the Scout", xp: baseXp, gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Dodged the Pursuit",
                text: `You lose the pursuing shadows in thick brambles and bring the scout home by the long river-road, gathering a stray bundle of ${matName} along the bank.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Outran the Raiders", xp: Math.round(baseXp * 0.9), gold: Math.round(baseGold * 0.35), trophy: "" },
                choices: []
              }
            }
          };
        },

        // 8. Ancient Moss-Covered Waystone Riddle
        () => {
          const shockDmg = Math.max(2, 2 + Math.floor(lv * 0.8));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Ancient Waystone`,
            subtitle: "Arcane Mystery",
            difficulty: "Mystery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Obelisk of Three Moons",
                safeRetreat: true,
                text: `In a quiet clearing of ${zone.name}, a leaning obelisk of pale granite rises from a ring of silver-tipped wildflowers. Faint blue runes pulse along its weathered face, framing a recessed stone basin carved with three interlocking crescent moons.`,
                choices: [
                  {
                    t: "Trace the lunar glyphs in sequence and intone the old frontier cadence aloud.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3,
                      failDmg: shockDmg,
                      passMsg: "The runes flare azure — a hidden plinth glides open with a chime like crystal bells!",
                      failMsg: `A discordant spark snaps across your knuckles (-${shockDmg} HP) as the ward flickers out!`
                    }
                  },
                  {
                    t: "Inspect the moss-choked seams beneath the basin for a mechanical counter-latch.",
                    badge: `Detect Traps / Luck DC ${dc}`,
                    check: {
                      stat: "luck", skill: "Detect Traps", dc, pass: 2, fail: 3,
                      failDmg: Math.max(2, shockDmg - 1),
                      passMsg: "Your fingers find a recessed brass peg — clicking it disarms the ward and pops the secret vault!",
                      failMsg: `A frost-ward hisses across your fingers (-${Math.max(2, shockDmg - 1)} HP) before the stone seals shut!`
                    }
                  },
                  {
                    t: "Bow respectfully to the old road-spirits and harvest the wildflower ring untouched.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "The Waystone's Cache",
                text: `Inside the dry stone hollow rests an ancient traveler's offering: a glowing Mana Elixir, tarnished frontier silver, and a preserved bundle of ${altMatName}!`,
                onEnter: { item: "mana_elixir", gold: baseGold },
                ending: { type: "true", title: "Unlocked the Ancient Waystone", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Stung by Old Wards",
                text: `Shaking the tingle from your fingertips, you leave the dormant obelisk behind and collect a handful of ${matName} along the trail back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Braved the Waystone Ward", xp: Math.round(baseXp * 0.85), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Respect for the Old Roads",
                text: `A cool breeze whispers across the clearing as if in quiet approval. You gather fresh ${matName} from the ring of wildflowers and return peacefully to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Keeper of the Old Roads", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 9. Sudden Frontier Tempest
        () => {
          const stormDmg = Math.max(2, 2 + Math.floor(lv * 0.9));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Frontier Tempest`,
            subtitle: "Weather Hazard",
            difficulty: "Hazard",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Squall Over the Ridge",
                safeRetreat: true,
                text: `Iron-grey thunderheads roll fast across ${zone.name}, driving stinging sleet and howling gusts across the trail! A lightning-split pine nearby exposes a gleaming pocket of ${altMatName}, while a low granite overhang offers quick shelter.`,
                choices: [
                  {
                    t: `Sprint across the wind-lashed scree to snatch the exposed ${altMatName} before the squall peaks!`,
                    badge: `Athletics / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Athletics", dc, pass: 2, fail: 3,
                      failDmg: stormDmg,
                      passMsg: `You scoop up the ${altMatName} and dive under cover just as hail hammers the ridge!`,
                      failMsg: `Driving sleet and flying branches batter you (-${stormDmg} HP) as you scramble for shelter!`
                    },
                    onPass: { item: altMatId, gold: Math.round(baseGold * 0.7) }
                  },
                  {
                    t: "Read the wind-break along the cliff to find a dry, hidden smuggler's cave.",
                    badge: `Survival / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc, pass: 2, fail: 3,
                      passMsg: "Tucked behind dry brambles you find a sheltered alcove with a dry Pitch Torch and loose coin!",
                      failMsg: "No cave turns up—you huddle beneath a pine bough until the downpour passes."
                    },
                    onPass: { item: "torch", gold: baseGold }
                  },
                  {
                    t: "Duck beneath the granite overhang, kindle a tiny tinder-fire, and wait out the storm.",
                    onChoose: { healHp: 6 + lv * 2, healMp: 3, msg: `Warm tinder-smoke and dry stone restore +${6 + lv * 2} HP and +3 MP!` },
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Outsmarted the Squall",
                text: `As silver sunbeams break through the parting clouds, you pack your storm-won spoils and a damp bundle of ${matName} before returning to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Weathered the Tempest", xp: Math.round(baseXp * 1.2), gold: Math.round(baseGold * 0.4), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Drenched to the Bone",
                text: `Shivering as the gale finally blows eastward, you still pluck a handful of ${matName} from the rain-washed verge on your walk home.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Survived the Squall", xp: baseXp, gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "After the Rain",
                text: `The air smells crisp with wet pine and ozone as you leave the overhang, gathering fresh ${matName} along the glistening trail back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Sheltered from the Storm", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 10. Overturned Caravan Wagon
        () => {
          const snareDmg = Math.max(2, 1 + Math.floor(lv * 0.7));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Overturned Wagon`,
            subtitle: "Frontier Salvage",
            difficulty: "Discovery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Broken Axle in the Mud",
                safeRetreat: true,
                text: `Half-sunk in a muddy rut along ${zone.name} lies an abandoned merchant supply-wagon with a snapped oak axle. Torn canvas snaps in the breeze, and the heavy driver's box glints beneath the tilted timber frame.`,
                choices: [
                  {
                    t: "Brace your shoulders and heave the heavy wagon-frame aside to open the driver's lockbox!",
                    badge: `Athletics / Might DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 2, fail: 3,
                      passMsg: "With a grunt of effort, the timber shifts—revealing a dry Health Potion and trade silver!",
                      failMsg: "The waterlogged frame refuses to budge, forcing you to settle for loose tailgate scraps."
                    },
                    onPass: { item: "health_potion", gold: baseGold }
                  },
                  {
                    t: "Inspect the mud-caked undercarriage for hidden smuggler compartments and bandit snares.",
                    badge: `Detect Traps / Luck DC ${dc}`,
                    check: {
                      stat: "luck", skill: "Detect Traps", dc, pass: 2, fail: 3,
                      failDmg: snareDmg,
                      passMsg: "You disarm a rusted wire-snare and slide out a hidden drawer holding a Silver Signet!",
                      failMsg: `A bandit's iron snare snaps across your wrist (-${snareDmg} HP) before you wrench free!`
                    },
                    onPass: { item: "silver_signet", gold: Math.round(baseGold * 0.5) }
                  },
                  {
                    t: `Grab a dry sack of ${matName} from the tailgate and slip away before scavengers arrive.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Clean Frontier Salvage",
                text: `You stow the merchant's unclaimed salvage along with a spare bundle of ${matName} and head back toward Oakhaven's gates.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Caravan Salvager", xp: Math.round(baseXp * 1.2), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Empty Pickings",
                text: `Distant crow-calls warn you not to linger—you grab a handful of ${matName} from the roadside and make for Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Scouted the Wreck", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quick Hands, Safe Road",
                text: `You leave the broken wagon to the crows and stroll safely back to Oakhaven with fresh ${matName} tucked in your pack.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Roadside Scavenger", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 11. The Whispering Lantern-Ghost
        () => {
          const chillDmg = Math.max(2, 2 + Math.floor(lv * 0.8));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Lantern-Ghost`,
            subtitle: "Eerie Encounter",
            difficulty: "Mystery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Spectral Courier",
                safeRetreat: true,
                text: `A pale azure lantern bobs silently along the mist-veiled track of ${zone.name}. Beneath its cold glow floats the translucent figure of an old frontier courier, pointing with a gloved hand toward a sunken milestone beside the road.`,
                choices: [
                  {
                    t: "Speak a gentle blessing of the Dawn to release the courier from their long watch.",
                    badge: `Persuasion / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Persuasion", dc, pass: 2, fail: 3,
                      passMsg: "The courier bows in silent gratitude—dissolving into warm motes above a hidden Mana Elixir and silver!",
                      failMsg: "The apparition flickers sadly and drifts away into the mist without a sound."
                    },
                    onPass: { item: "mana_elixir", gold: baseGold }
                  },
                  {
                    t: "Trace the ghost's fading ley-trail with Arcana to uncover what lies buried by the milestone.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3,
                      failDmg: chillDmg,
                      passMsg: `Your arcane sight reveals a dry stone cache packed with ${altMatName} and old frontier coin!`,
                      failMsg: `A wave of grave-cold mist numbs your fingers (-${chillDmg} HP) as the lantern winks out!`
                    },
                    onPass: { item: altMatId, gold: Math.round(baseGold * 1.1) }
                  },
                  {
                    t: `Step respectfully off the road, let the pale lantern pass, and gather ${matName} nearby.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Rest for the Old Courier",
                text: `With the sunken milestone's cache recovered and the mist lifting cleanly from the road, you collect a pouch of ${matName} and return to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Laid the Courier to Rest", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Faded Into Mist",
                text: `Only cold twilight remains along the trail. You gather a bundle of ${matName} and briskly walk back to Oakhaven's warm lanterns.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Crossed a Frontier Ghost", xp: Math.round(baseXp * 0.85), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Passage",
                text: `The azure lantern drifts peacefully over the treeline as you gather fresh ${matName} and return safely to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Respected the Road-Spirits", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 12. The Whispering Herb-Grove
        () => {
          const thornDmg = Math.max(2, 1 + Math.floor(lv * 0.6));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Whispering Herb-Grove`,
            subtitle: "Rare Botanical Find",
            difficulty: "Discovery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Dew-Bright Hollow",
                safeRetreat: true,
                text: `Just off the winding track of ${zone.name}, sunlight pools inside a sheltered hollow thick with silverleaf and pale moon-blossoms. A tiny emerald-winged sprite darts around a mossy stump, guarding the richest cluster.`,
                choices: [
                  {
                    t: "Trim the silverleaf stalks gently with Herbalism so the roots stay whole.",
                    badge: `Herbalism / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 2, fail: 3,
                      passMsg: "The sprite trills approvingly as you harvest pure essences—even nudging a forgotten Health Potion from the moss!",
                      failMsg: "A bruised stem releases bitter sap, sending the sprite darting away into the canopy."
                    },
                    onPass: { item: "health_potion", gold: baseGold }
                  },
                  {
                    t: "Keep still and track where the darting sprite hides its brightest cache.",
                    badge: `Perception / Luck DC ${dc}`,
                    check: {
                      stat: "luck", skill: "Perception", dc, pass: 2, fail: 3,
                      failDmg: thornDmg,
                      passMsg: "Your keen eye spots a hollow knot holding a shimmering Mana Elixir and stray silver coins!",
                      failMsg: `Snagging briars scratch your wrist (-${thornDmg} HP) as the sprite vanishes in a shower of pollen!`
                    },
                    onPass: { item: "mana_elixir", gold: Math.round(baseGold * 0.9) }
                  },
                  {
                    t: `Gather a modest handful of ${matName} from the outer verge and leave the hollow in peace.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Bounty of the Wilds",
                text: `Your satchel smells of sweet wild mint and rain-washed moss as you tuck away fresh ${matName} and stride back toward Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Master Forager", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.4), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Wilted Pickings",
                text: `With the grove quiet again, you collect a spare bundle of ${matName} along the trail and head back to town.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Brushed the Wild Grove", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Respect for the Hollow",
                text: `Leaving the hidden hollow undisturbed, you pocket fresh ${matName} from the verge and walk peacefully home to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Gentle Traveler", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 13. The Riddle of the Moss-Covered Cairn
        () => {
          const sparkDmg = Math.max(2, 2 + Math.floor(lv * 0.7));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Moss-Covered Cairn`,
            subtitle: "Old Frontier Puzzle",
            difficulty: "Mystery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Three Stones and a Chime-Lock",
                safeRetreat: true,
                text: `Where an old surveyor's path crosses ${zone.name}, three moss-draped standing stones ring an iron chime-lock etched with a rising sun, a cresting wave, and a watchman's lantern. Inside the barred niche glints a sealed wayfarer's coffer.`,
                choices: [
                  {
                    t: "Decode the archaic Oakhaven rhyme carved around the chime-lock with Arcana.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3,
                      failDmg: sparkDmg,
                      passMsg: "You tap Lantern, Wave, then Sun—the chime-lock rings true, yielding Alchemical Oil and old coin!",
                      failMsg: `A dissonant ward-spark snaps across your knuckles (-${sparkDmg} HP) as the coffer seals shut!`
                    },
                    onPass: { item: "alchemical_oil", gold: baseGold }
                  },
                  {
                    t: "Feel for the worn brass tumbler pins along the chime-lock's rim.",
                    badge: `Lockpicking / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 2, fail: 3,
                      passMsg: "Your pick clicks the final pin home—revealing a tarnished Silver Signet and frontier silver!",
                      failMsg: "The old mechanism jams tight, refusing to budge any further."
                    },
                    onPass: { item: "silver_signet", gold: Math.round(baseGold * 0.85) }
                  },
                  {
                    t: `Leave the old surveyor's cairn untouched, collect ${matName} nearby, and return to town.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "The Wayfarer's Coffer",
                text: `You close the niche neatly behind you, stow a bundle of ${matName} from the cairn's base, and head back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Solved the Cairn Riddle", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.45), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Silent Stones",
                text: `The cairn keeps its secrets for another day. You gather ${matName} along the road and turn back toward Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Tested the Old Cairn", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Road-Builder's Peace",
                text: `With a respectful nod to Oakhaven's early scouts, you pocket fresh ${matName} and stroll safely home.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Cautious Wayfarer", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 14. The Poacher's Snare-Camp
        () => {
          const poacherHp = 14 + lv * 4;
          const poacherAc = 10 + Math.min(4, Math.floor(lv / 2));
          const poacherAtk = 2 + Math.floor(lv * 0.8);
          const poacherDmg = 3 + Math.floor(lv * 0.7);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Poacher's Snare-Camp`,
            subtitle: "Frontier Ambush",
            difficulty: "Skirmish",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Smoke in the Brush",
                safeRetreat: true,
                text: `Thin grey woodsmoke curls above a brush-choked hollow in ${zone.name}. Peering through the leaves, you spot a scarred frontier poacher sharpening a skinning-knife beside a trapped white-tailed stag—and a stolen Oakhaven supply pack leaning against a log.`,
                choices: [
                  {
                    t: "Creep around the windward brush to cut the snare-rope and snatch the supply pack unseen!",
                    badge: `Stealth / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 2, fail: 3,
                      passMsg: "You slice the rope cleanly—the stag bolts through the camp in a panic, letting you snag the pack and slip away!",
                      failMsg: "A dry twig snaps underfoot! The poacher whirls around with a snarl and draws a heavy hunting blade!"
                    },
                    onPass: { item: "health_potion", gold: baseGold }
                  },
                  {
                    t: "Step into the clearing with weapon drawn and drive the poacher out of Oakhaven's wilds!",
                    to: 3
                  },
                  {
                    t: `Circle wide around the snare-camp, gather ${matName} along the ridge, and head home.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "The Stag Runs Free",
                text: `Leaving the bewildered poacher empty-handed, you claim a fresh bundle of ${matName} along the ridge and carry the recovered supplies back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Outfoxed the Poacher", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Clash at the Snare-Camp",
                text: `'Mind your own business, town-folk!' The poacher kicks embers toward your boots and lunges across the clearing!`,
                enemy: {
                  name: "Frontier Poacher",
                  desc: "Wiry outlaw armed with barbed snares and a heavy hunting knife.",
                  hp: poacherHp,
                  ac: poacherAc,
                  atk: poacherAtk,
                  dmg: poacherDmg,
                  xp: Math.round(baseXp * 1.4),
                  gold: Math.round(baseGold * 1.15),
                  items: [altMatId],
                  flee: 4
                },
                choices: [
                  { t: "Cut the stag's snare free and claim the poacher's camp supplies!", to: 2 }
                ]
              },
              4: {
                zone: zone.name,
                title: "Safe Detour",
                text: `You skirt the hollow quietly, collect fresh ${matName} along the outer ridge, and return safely to Oakhaven's gates.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Avoided Trouble", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 15. The Abandoned Apothecary Cart
        () => {
          const fumeDmg = Math.max(2, 1 + Math.floor(lv * 0.7));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Apothecary Cart`,
            subtitle: "Alchemical Find",
            difficulty: "Discovery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Rattling Vials by the Trail",
                safeRetreat: true,
                text: `Wedged against a wind-felled pine along ${zone.name} sits an overturned apothecary's handcart. Torn oilcloth flaps over rows of stoppered amber vials and a brass-clasped dispatch satchel wedged beneath the seat.`,
                choices: [
                  {
                    t: "Sort the unmarked tinctures by scent and hue with Herbalism.",
                    badge: `Herbalism / Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Herbalism", dc, pass: 2, fail: 3,
                      failDmg: fumeDmg,
                      passMsg: "You separate the true curatives cleanly—claiming a pure Health Potion and a pouch of apothecary silver!",
                      failMsg: `A cracked flask puffs stinging sulfur-vapor across your face (-${fumeDmg} HP) before you step back!`
                    },
                    onPass: { item: "health_potion", gold: baseGold }
                  },
                  {
                    t: "Pick the corroded brass clasp on the dispatch satchel under the seat.",
                    badge: `Lockpicking / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 2, fail: 3,
                      passMsg: "The latch pops open—revealing a corked Mana Elixir and trade coin!",
                      failMsg: "The rusted clasp snaps inside the lock, jamming the satchel shut."
                    },
                    onPass: { item: "mana_elixir", gold: Math.round(baseGold * 0.9) }
                  },
                  {
                    t: `Take a dry sack of ${matName} from the lower tray and leave the fragile glass alone.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Clean Apothecary Salvage",
                text: `With the finest draughts safely padded in your pack alongside fresh ${matName}, you set off down the road toward Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Salvaged the Apothecary Cart", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.45), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Shattered Glass",
                text: `Leaving the broken vials to the wind, you scoop up a spare bundle of ${matName} from the verge and head home.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Checked the Wrecked Cart", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Prudent Forager",
                text: `Better safe than blistered—you tuck away fresh ${matName} and walk briskly back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Cautious Salvager", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 16. The Sunken Bell-Shrine
        () => {
          const healAmt = 6 + lv * 2;
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Sunken Bell-Shrine`,
            subtitle: "Dawn-Watch Relic",
            difficulty: "Mystery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Bronze Wayside Bell",
                safeRetreat: true,
                text: `Half-swallowed by brambles off ${zone.name} stands a weathered stone arch hung with an old Dawn-Watch bronze bell. Warm golden motes drift from the verdigris rim whenever the breeze nudges its clapper.`,
                choices: [
                  {
                    t: "Ring the bronze bell softly and speak a traveler's blessing of the Dawn.",
                    badge: `Persuasion / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Persuasion", dc, pass: 2, fail: 3,
                      passMsg: `A clear golden chime washes away your fatigue (+${healAmt} HP) and reveals a pilgrim's Health Potion!`,
                      failMsg: "Only a dull bronze clank echoes into the brush, leaving the shrine silent."
                    },
                    onPass: { item: "health_potion", gold: Math.round(baseGold * 0.8), healHp: healAmt }
                  },
                  {
                    t: "Inspect the mossy plinth beneath the arch for a hidden pilgrim cache.",
                    badge: `Perception / Luck DC ${dc}`,
                    check: {
                      stat: "luck", skill: "Perception", dc, pass: 2, fail: 3,
                      passMsg: "Behind a loose keystone rests a tarnished Silver Signet and old wayside coin!",
                      failMsg: "You find only damp moss and fallen leaves beneath the arch."
                    },
                    onPass: { item: "silver_signet", gold: Math.round(baseGold * 0.9) }
                  },
                  {
                    t: `Rest quietly beneath the arch, gather ${matName} nearby, and return to town.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Blessing of the Wayside",
                text: `Buoyed by the shrine's quiet warmth, you gather a bundle of ${matName} along the path and stride back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Honored the Bell-Shrine", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.4), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Quiet Stones",
                text: `The old shrine keeps its silence. You collect fresh ${matName} from the verge and head home.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Visited the Wayside Arch", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Peaceful Breather",
                text: `After a brief rest under the mossy arch, you stow fresh ${matName} in your pack and stroll back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Wayfarer's Rest", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 17. The Ambush at the Old Culvert
        () => {
          const cutpurseHp = 15 + lv * 4;
          const cutpurseAc = 10 + Math.min(4, Math.floor(lv / 2));
          const cutpurseAtk = 2 + Math.floor(lv * 0.85);
          const cutpurseDmg = 3 + Math.floor(lv * 0.7);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Old Culvert Ambush`,
            subtitle: "Frontier Skirmish",
            difficulty: "Skirmish",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Trip-Wire Across the Stone Arch",
                safeRetreat: true,
                text: `Where ${zone.name} narrows over a mossy stone drainage-culvert, a faint copper glint catches your eye ankle-high across the dirt. In the alder bushes beyond, two hooded Highway Cutpurses crouch beside a pilfered pack-mule!`,
                choices: [
                  {
                    t: "Spot the wire, loop behind the culvert, and scatter the cutpurses with a sudden shout!",
                    badge: `Detect Traps / Perception DC ${dc}`,
                    check: {
                      stat: "luck", skill: "Detect Traps", dc, pass: 2, fail: 3,
                      passMsg: "Caught completely flat-footed, the cutpurses bolt into the scrub—leaving their coin-purse and Alchemical Oil behind!",
                      failMsg: "Loose gravel slides under your boot! Both cutpurses leap onto the culvert with daggers drawn!"
                    },
                    onPass: { item: "alchemical_oil", gold: baseGold }
                  },
                  {
                    t: "Draw your weapon and charge straight across the stone culvert!",
                    to: 3
                  },
                  {
                    t: `Circle high through the brambles around the culvert, gather ${matName}, and return to Oakhaven.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Road Cleared",
                text: `You untie the nervous pack-mule, point it back toward the farm road, and collect fresh ${matName} on your triumphant walk to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Cleared the Old Culvert", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Daggers on the Culvert",
                text: `'Drop your coin-pouch and walk!' the lead cutpurse hisses, lunging across the mossy stones!`,
                enemy: {
                  name: "Highway Cutpurses",
                  desc: "Desperate road-brigands preying on frontier travelers.",
                  hp: cutpurseHp,
                  ac: cutpurseAc,
                  atk: cutpurseAtk,
                  dmg: cutpurseDmg,
                  xp: Math.round(baseXp * 1.4),
                  gold: Math.round(baseGold * 1.15),
                  items: [altMatId],
                  flee: 4
                },
                choices: [
                  { t: "Free the pilfered pack-mule and claim the brigands' stash!", to: 2 }
                ]
              },
              4: {
                zone: zone.name,
                title: "High-Ridge Bypass",
                text: `You slip around the ambush cleanly, gather fresh ${matName} along the ridge, and return safely to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Dodged a Road Ambush", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 18. The Stranded Timber-Sled
        () => {
          const strainDmg = Math.max(2, 1 + Math.floor(lv * 0.6));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Stranded Timber-Sled`,
            subtitle: "Frontier Rescue",
            difficulty: "Discovery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Mud-Bogged Oxen",
                safeRetreat: true,
                text: `Halfway down a rain-slick verge along ${zone.name}, a heavy Oakhaven timber-sled has skidded into a ditch. Two nervous oxen strain against the yoke while a mud-splattered woodcutter tugs desperately at the rear rope.`,
                choices: [
                  {
                    t: "Brace your boots in the gravel and heave the timber-sled back onto the road!",
                    badge: `Athletics / Might DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 2, fail: 3,
                      failDmg: strainDmg,
                      passMsg: "With a mighty shove the runners bite dry gravel—the grateful woodcutter presses a Health Potion and silver into your hand!",
                      failMsg: `Your boot slips on wet clay, wrenching your shoulder (-${strainDmg} HP) before you step clear.`
                    },
                    onPass: { item: "health_potion", gold: baseGold }
                  },
                  {
                    t: "Step to the oxen's heads, calm their breathing, and guide them out at an angle.",
                    badge: `Survival / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc, pass: 2, fail: 3,
                      passMsg: "The oxen steady at your voice and haul the sled free—the woodcutter shares a Mana Elixir and trade coin!",
                      failMsg: "A sudden gust startles the lead ox, forcing the woodcutter to unhitch and wait for help."
                    },
                    onPass: { item: "mana_elixir", gold: Math.round(baseGold * 0.9) }
                  },
                  {
                    t: `Help unhook the spare harness, accept a bundle of ${matName}, and continue on.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Grateful Timber-Crew",
                text: `Waving his cap in thanks, the woodcutter tosses you a fresh bundle of ${matName} as his sled rumbles smoothly back toward Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Aided the Timber-Crew", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.45), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Bogged Until Dusk",
                text: `Promising to send a spare team from the gate, you gather ${matName} along the road and head back to town.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Lent a Hand on the Trail", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Neighborly Detour",
                text: `With the oxen unhitched and safe, you pocket fresh ${matName} and walk back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Frontier Helper", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 19. The Ring of Singing Toadstools
        () => {
          const sporeDmg = Math.max(2, 2 + Math.floor(lv * 0.65));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Singing Toadstools`,
            subtitle: "Fey Threshold",
            difficulty: "Mystery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Violet Fairy-Ring",
                safeRetreat: true,
                text: `In a hushed clearing off ${zone.name}, a perfect circle of pale violet toadstools hums a soft, hypnotic melody. On a flat mossy capstone at the ring's center glints a scattering of ancient silver coins.`,
                choices: [
                  {
                    t: "Read the fey border-customs woven into the humming spores with Arcana.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3,
                      failDmg: sporeDmg,
                      passMsg: "You answer the ring's cadence with three soft taps—earning a shimmering Mana Elixir and fey silver!",
                      failMsg: `A puff of stinging purple spores bursts across your face (-${sporeDmg} HP) as the melody stops!`
                    },
                    onPass: { item: "mana_elixir", gold: baseGold }
                  },
                  {
                    t: "Step lightly between the outer caps, bow low, and claim a single tribute coin.",
                    badge: `Stealth / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 2, fail: 3,
                      passMsg: "Unseen laughter chimes overhead as you lift a gleaming Silver Signet without bruising a single cap!",
                      failMsg: "Your heel brushes a toadstool—the coins vanish in a flash of green mist!"
                    },
                    onPass: { item: "silver_signet", gold: Math.round(baseGold * 0.85) }
                  },
                  {
                    t: `Admire the singing ring from outside, collect ${matName} nearby, and head home.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Fey Courtesy Repaid",
                text: `A warm breeze carries the scent of wild honey as you tuck away fresh ${matName} and return to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Honored the Fairy-Ring", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.45), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Vanished Glamour",
                text: `The clearing falls silent once more. You gather a bundle of ${matName} along the path and make for town.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Brushed Fey Magic", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Wise Distance",
                text: `Leaving the fey circle untouched, you collect fresh ${matName} from the verge and stroll safely back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Respected the Old Ways", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 20. The Briar-Wolf Pack
        () => {
          const wolfHp = 15 + lv * 4;
          const wolfAc = 10 + Math.min(4, Math.floor(lv / 2));
          const wolfAtk = 2 + Math.floor(lv * 0.85);
          const wolfDmg = 3 + Math.floor(lv * 0.75);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Briar-Wolf Pack`,
            subtitle: "Wilderness Stalkers",
            difficulty: "Skirmish",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Amber Eyes in the Ferns",
                safeRetreat: true,
                text: `Low, rumbling growls vibrate through the bracken along ${zone.name}. Two lean, thorn-matted Briar-Wolves step onto the narrow track, guarding a discarded hunter's pack beside a fallen pine.`,
                choices: [
                  {
                    t: "Stand tall, clang steel, and shout the hungry pack back into the brush!",
                    badge: `Persuasion / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Persuasion", dc, pass: 2, fail: 3,
                      passMsg: "With ears pinned flat, the Briar-Wolves slink away—leaving a dry Health Potion and coin inside the hunter's pack!",
                      failMsg: "The alpha wolf bares its fangs and lunges straight down the track!"
                    },
                    onPass: { item: "health_potion", gold: baseGold }
                  },
                  {
                    t: "Draw steel and meet the snarling Briar-Wolf Pack head-on!",
                    to: 3
                  },
                  {
                    t: `Back away slowly upwind, gather ${matName} along the ridge, and return to Oakhaven.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Trail Secured",
                text: `With the hunter's lost gear recovered and the wolves scattered, you gather fresh ${matName} and march back toward Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Drove Off the Briar-Wolves", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Fangs in the Bracken",
                text: `Thorns scatter from their bristling pelts as the Briar-Wolves leap across the muddy track!`,
                enemy: {
                  name: "Briar-Wolf Pack",
                  desc: "Thorn-matted frontier predators hunting the outskirts.",
                  hp: wolfHp,
                  ac: wolfAc,
                  atk: wolfAtk,
                  dmg: wolfDmg,
                  xp: Math.round(baseXp * 1.4),
                  gold: Math.round(baseGold * 1.1),
                  items: [altMatId],
                  flee: 4
                },
                choices: [
                  { t: "Search the discarded hunter's pack and head back to Oakhaven!", to: 2 }
                ]
              },
              4: {
                zone: zone.name,
                title: "Quiet Retreat",
                text: `You leave the pack to their thicket, collect fresh ${matName} along the outer ridge, and return safely to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Outsmarted the Pack", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 21. The Weathered Waystone Riddle
        () => {
          const zapDmg = Math.max(2, 2 + Math.floor(lv * 0.65));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Weathered Waystone`,
            subtitle: "Ancient Frontier Cipher",
            difficulty: "Mystery",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Three Bronze Rings",
                safeRetreat: true,
                text: `Where two forgotten footpaths cross in ${zone.name}, a moss-draped frontier waystone hums softly. Three rotating bronze rings encircle its shaft, etched with sun, moon, and oak-leaf sigils above a faint seam at the stone's base.`,
                choices: [
                  {
                    t: "Align the celestial rings to solve the ancient waystone's cipher!",
                    badge: `Arcana / Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3, failDmg: zapDmg,
                      passMsg: "The rings lock with a warm chime—revealing a Mana Potion and a pouch of traveler's coin!",
                      failMsg: `A blue spark snaps from the bronze sigils (-${zapDmg} HP) before the stone falls silent.`
                    },
                    onPass: { item: "mana_potion", gold: Math.round(baseGold * 1.1) }
                  },
                  {
                    t: "Probe the hairline seam at the base for a concealed latch and spring-needle.",
                    badge: `Detect Traps / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Detect Traps", dc, pass: 2, fail: 3, failDmg: zapDmg,
                      passMsg: "You disarm the tiny copper spring and pop open a smuggler's stash with a Health Potion and silver!",
                      failMsg: `A rusted ward-needle nicks your thumb (-${zapDmg} HP) as the hidden panel jams shut.`
                    },
                    onPass: { item: "health_potion", gold: Math.round(baseGold * 1.25) }
                  },
                  {
                    t: `Leave the old pillar undisturbed, gather ${matName} along the verge, and return to Oakhaven.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Waystone's Blessing",
                text: `With the frontier cache claimed and the ancient stone humming softly behind you, you gather fresh ${matName} along the trail back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Solved the Waystone Cipher", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.45), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Stung by the Ward",
                text: `Nursing your tingling hand, you salvage fresh ${matName} growing around the waystone's roots and head back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Weathered the Waystone", xp: Math.round(baseXp * 0.9), gold: Math.round(baseGold * 0.35), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Unbroken Silence",
                text: `You respect the old boundary marker, harvest ${matName} beside the footpath, and return safely to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Cautious Wayfarer", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 22. The Sudden Gale & Fallen Peddler
        () => {
          const strainDmg = Math.max(2, 2 + Math.floor(lv * 0.6));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Stranded Lantern-Peddler`,
            subtitle: "Sudden Squall Rescue",
            difficulty: "Hazard",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Storm on the Track",
                safeRetreat: true,
                text: `A fierce gust lashes ${zone.name}, cracking an overhanging bough across the muddy track! Beneath the tangled branches, a drenched lantern-peddler struggles to free his tilted mule-cart before the rain washes out the verge.`,
                choices: [
                  {
                    t: "Brace your shoulders and heave the heavy storm-felled limb clear of the wheel!",
                    badge: `Athletics / Might DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 2, fail: 3, failDmg: strainDmg,
                      passMsg: "With a grunt you roll the limb aside! The grateful peddler presses a Health Potion and reward coin into your hand!",
                      failMsg: `The wet bark slips and bruises your shoulder (-${strainDmg} HP) before you and the peddler pry the wheel free together.`
                    },
                    onPass: { item: "health_potion", gold: Math.round(baseGold * 1.3) }
                  },
                  {
                    t: "Soothe the panicked mule and guide the cart onto firmer high ground.",
                    badge: `Survival / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc, pass: 2, fail: 3, failDmg: strainDmg,
                      passMsg: "The mule steadies under your hand and pulls clear! The peddler gifts you a Mana Potion and grateful silver!",
                      failMsg: `Pelting hail stings your face (-${strainDmg} HP) as you wrestle the bridle clear of the mud.`
                    },
                    onPass: { item: "mana_potion", gold: Math.round(baseGold * 1.15) }
                  },
                  {
                    t: `Wait out the worst of the squall under a rocky ledge, gather wind-shaken ${matName}, and return to Oakhaven.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "A Warm Lantern's Thanks",
                text: `The peddler lights a brass storm-lantern and waves as his cart rolls safely toward town. You gather fresh ${matName} along the rain-washed verge and follow the road back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Rescued the Lantern-Peddler", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Muddy Rescue",
                text: `Bruised and soaked, you still manage to get the cart upright. The peddler shares a few damp silver coins as you collect ${matName} and trudge home to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Braved the Outskirts Squall", xp: Math.round(baseXp * 0.95), gold: Math.round(baseGold * 0.55), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Clearing Skies",
                text: `Once the wind dies down, you gather wind-shaken ${matName} from the verge and return dry to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Waited Out the Squall", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 23. The Moss-Bound Sentinel
        () => {
          const golemHp = 16 + lv * 4;
          const golemAc = 11 + Math.min(4, Math.floor(lv / 2));
          const golemAtk = 2 + Math.floor(lv * 0.85);
          const golemDmg = 3 + Math.floor(lv * 0.8);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Moss-Bound Sentinel`,
            subtitle: "Awakened Boundary Construct",
            difficulty: "Skirmish",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Amber Eye in the Ivy",
                safeRetreat: true,
                text: `Half-buried beside a ruined boundary wall in ${zone.name} crouches a weathered stone sentinel overgrown with ivy. A tarnished bronze reliquary rests between its knees—and as your boots crunch on gravel, a single amber rune flickers awake on its brow!`,
                choices: [
                  {
                    t: "Creep through the tall reeds and lift the bronze reliquary before the construct rises!",
                    badge: `Stealth / Agility DC ${dc + 1}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc: dc + 1, pass: 2, fail: 3,
                      passMsg: "Soft as falling moss, you slip the bronze reliquary free—finding a Mana Potion and old frontier coin inside!",
                      failMsg: "A pebble rolls under your heel! With a grinding roar, the Moss-Bound Sentinel heaves upright!"
                    },
                    onPass: { item: "mana_potion", gold: Math.round(baseGold * 1.35) }
                  },
                  {
                    t: "Ready your weapon and smash the awakening Moss-Bound Sentinel!",
                    to: 3
                  },
                  {
                    t: `Skirt the ruined wall, collect ${matName} from the outer stones, and return to Oakhaven.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Reliquary Claimed",
                text: `With the ancient bronze reliquary secured in your pack, you gather fresh ${matName} along the boundary wall and stride back toward Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Claimed the Boundary Reliquary", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.55), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Grinding Stone",
                text: `Vines snap and stone knuckles thunder as the Moss-Bound Sentinel swings to defend its post!`,
                enemy: {
                  name: "Moss-Bound Sentinel",
                  desc: "Ancient ivy-choked stone guardian of Oakhaven's forgotten borders.",
                  hp: golemHp,
                  ac: golemAc,
                  atk: golemAtk,
                  dmg: golemDmg,
                  xp: Math.round(baseXp * 1.45),
                  gold: Math.round(baseGold * 1.2),
                  items: [altMatId],
                  flee: 4
                },
                choices: [
                  { t: "Open the tarnished bronze reliquary and return to Oakhaven!", to: 2 }
                ]
              },
              4: {
                zone: zone.name,
                title: "Quiet Detour",
                text: `The amber rune fades back to dull stone as you circle wide, gather ${matName} along the ridge, and return safely to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Passed the Old Sentinel", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 24. The Travelling Tinker's Jammed Strongbox
        () => {
          const snapDmg = Math.max(2, 2 + Math.floor(lv * 0.6));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Tinker's Jammed Strongbox`,
            subtitle: "Roadside Campfire Favor",
            difficulty: "Encounter",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "A Stubborn Brass Latch",
                safeRetreat: true,
                text: `Beside a crackling birchwood campfire in ${zone.name} sits a soot-smudged dwarven tinker muttering over a jammed brass strongbox. "My own safety-spring seized!" he grumbles. "Pop it clean without shattering my stock inside, and I'll pay you in silver and a fresh vial!"`,
                choices: [
                  {
                    t: "Work the jammed brass clockwork tumblers carefully with your picks.",
                    badge: `Lockpicking / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 2, fail: 3, failDmg: snapDmg,
                      passMsg: "Click! The lid springs open intact—the delighted tinker hands you a Health Potion and a handful of silver!",
                      failMsg: `The tensioned brass pin snaps against your thumb (-${snapDmg} HP) before the latch finally yields.`
                    },
                    onPass: { item: "health_potion", gold: Math.round(baseGold * 1.25) }
                  },
                  {
                    t: "Trace the tiny dwarven ward-grooves to release the hidden safety catch.",
                    badge: `Detect Traps / Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Detect Traps", dc, pass: 2, fail: 3, failDmg: snapDmg,
                      passMsg: "You slip the hidden detent cleanly! The tinker rewards you with a Mana Potion and grateful coin!",
                      failMsg: `A tiny static spark pops across your knuckles (-${snapDmg} HP) as the lid pops ajar.`
                    },
                    onPass: { item: "mana_potion", gold: Math.round(baseGold * 1.15) }
                  },
                  {
                    t: `Share a warm mug of pine-needle tea, gather ${matName} nearby, and return to Oakhaven.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "A Tinker's Thanks",
                text: `The dwarven tinker packs his clinking wares with a booming laugh and waves you down the trail as you gather fresh ${matName} on your way back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Helped the Roadside Tinker", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.45), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Bruised Knuckles, Open Lid",
                text: `Rubbing your stung fingers, you accept a few apology coins from the sheepish tinker, gather ${matName} along the verge, and head home to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Sprung the Tinker's Box", xp: Math.round(baseXp * 0.9), gold: Math.round(baseGold * 0.45), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Warm Campfire Rest",
                text: `You trade road-news over pine-needle tea, collect ${matName} beyond the clearing, and return refreshed to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Roadside Companionship", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 25. The Sun-Bleached Antler Shrine
        () => {
          const wispHp = 14 + lv * 4;
          const wispAc = 11 + Math.min(4, Math.floor(lv / 2));
          const wispAtk = 2 + Math.floor(lv * 0.9);
          const wispDmg = 3 + Math.floor(lv * 0.75);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Sun-Bleached Antler Shrine`,
            subtitle: "Forgotten Frontier Cairn",
            difficulty: "Skirmish",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Lantern-Light in the Hawthorn",
                safeRetreat: true,
                text: `Beneath a twisted hawthorn in ${zone.name} rises an old frontier shrine of stacked antlers and pale river-stones. A flickering pale-blue Moor-Wisp hovers uneasily above a tarnished copper offering bowl.`,
                choices: [
                  {
                    t: "Right the toppled river-stones and speak a calm traveler's blessing.",
                    badge: `Persuasion / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Persuasion", dc, pass: 2, fail: 3,
                      passMsg: "The blue flame warms to soft gold and fades in peace—leaving a Mana Potion and old silver in the bowl!",
                      failMsg: "The restless Moor-Wisp flares violet and darts straight at your face!"
                    },
                    onPass: { item: "mana_potion", gold: Math.round(baseGold * 1.1) }
                  },
                  {
                    t: "Draw steel and disperse the restless Moor-Wisp!",
                    to: 3
                  },
                  {
                    t: `Bow quietly to the old shrine, gather ${matName} nearby, and return to Oakhaven.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Shrine at Peace",
                text: `A gentle breeze rustles the hawthorn blossoms as you claim the shrine's blessing, gather ${matName}, and follow the footpath back to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Calmed the Frontier Shrine", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Cold Blue Fire",
                text: `Crackling arcs of pale spirit-fire hiss through the hawthorn branches as the Moor-Wisp lunges!`,
                enemy: {
                  name: "Restless Moor-Wisp",
                  desc: "Wandering lantern-spirit haunting an untended frontier cairn.",
                  hp: wispHp,
                  ac: wispAc,
                  atk: wispAtk,
                  dmg: wispDmg,
                  undead: true,
                  xp: Math.round(baseXp * 1.4),
                  gold: Math.round(baseGold * 1.15),
                  items: [altMatId],
                  flee: 4
                },
                choices: [
                  { t: "Gather the offerings from the copper bowl and return to Oakhaven!", to: 2 }
                ]
              },
              4: {
                zone: zone.name,
                title: "Quiet Reverence",
                text: `You leave the old cairn undisturbed, harvest ${matName} along the outer verge, and return safely to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Respected the Old Stones", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 26. The Silver-Dew Bramble Patch
        () => {
          const thornDmg = Math.max(2, 2 + Math.floor(lv * 0.6));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Silver-Dew Bramble Patch`,
            subtitle: "Rare Apothecary Harvest",
            difficulty: "Foraging",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Shimmering Thorns",
                safeRetreat: true,
                text: `Cool mist beads into liquid silver along a dense bramble thicket in ${zone.name}—rare silver-dew buds prized by Oakhaven apothecaries! Fresh tusker tracks score the mud nearby, and razor-sharp vines guard the richest clusters.`,
                choices: [
                  {
                    t: "Trim the delicate silver-dew buds cleanly without snagging the razor-thorns.",
                    badge: `Herbalism / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 2, fail: 3, failDmg: thornDmg,
                      passMsg: "You harvest a pristine bundle—brewing a fresh Health Potion and pocketing apothecary-grade silver-dew!",
                      failMsg: `Springing briars score your forearm (-${thornDmg} HP) as you yank your satchel free.`
                    },
                    onPass: { item: "health_potion", gold: Math.round(baseGold * 1.2) }
                  },
                  {
                    t: "Read the tusker tracks and circle downwind to forage the far bank safely.",
                    badge: `Survival / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Survival", dc, pass: 2, fail: 3, failDmg: thornDmg,
                      passMsg: "Keeping downwind of a browsing boar, you claim a lost traveler's Mana Potion and bright silver-dew!",
                      failMsg: `A startled bristle-boar bursts through the brush, clipping your boot (-${thornDmg} HP) before vanishing!`
                    },
                    onPass: { item: "mana_potion", gold: Math.round(baseGold * 1.15) }
                  },
                  {
                    t: `Clip only the outer sprigs of ${matName} and head safely back to Oakhaven.`,
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Apothecary's Prize",
                text: `Your satchel smells of crisp winter-mint and silver dew as you gather extra ${matName} and stride back toward Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Harvested the Silver-Dew", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Thorn-Scratched Forage",
                text: `Wrapping a strip of linen around your scratches, you still salvage fresh ${matName} from the thicket edge and return to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Braved the Briar Patch", xp: Math.round(baseXp * 0.9), gold: Math.round(baseGold * 0.35), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Careful Gathering",
                text: `You keep clear of the deepest thorns, collect ${matName} along the sunlit edge, and return unscathed to Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Cautious Forager", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 27. The Collapsed Courier's Cart
        () => {
          const foePool = (zone.enemies && zone.enemies.length) ? zone.enemies : [{ name: "Roadside Ravager", desc: "A lean, scarred scavenger.", undead: false }];
          const foe = foePool[0];
          const foeHp = 14 + lv * 5;
          const foeAc = 10 + Math.floor(lv / 2);
          const foeAtk = 2 + Math.floor(lv / 2);
          const foeDmg = 3 + Math.floor(lv * 0.7);
          const strainDmg = Math.max(2, 2 + Math.floor(lv * 0.6));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Collapsed Courier's Cart`,
            subtitle: "Roadside Rescue & Ambush",
            difficulty: "Skirmish",
            recommendedLevel: lv,
            totalPages: 5,
            pages: {
              1: {
                zone: zone.name,
                title: "Splintered Axle",
                safeRetreat: true,
                text: `Around a bend in ${zone.name}, an Oakhaven dispatch cart lies overturned in a muddy ditch. A bruised courier waves frantically from beneath a fallen crate while a prowling ${foe.name} circles the scattered mailbags.`,
                choices: [
                  {
                    t: "Dash forward, heave the heavy oak axle off the courier's boot, and pull them clear.",
                    badge: `Athletics / Might DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 2, fail: 3, failDmg: strainDmg,
                      passMsg: "With a mighty heave you free the courier and drive the scavenger back into the brush!",
                      failMsg: `The splintered axle slips, bruising your shoulder (-${strainDmg} HP) as the ${foe.name} lunges!`
                    },
                    onPass: { item: "health_potion", gold: Math.round(baseGold * 1.4) }
                  },
                  {
                    t: "Slip into the flanking brush and drop a blinding ambush onto the circling predator.",
                    badge: `Stealth / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 2, fail: 3, failDmg: strainDmg,
                      passMsg: "Your sudden strike sends the startled predator fleeing—leaving the courier safe and grateful!",
                      failMsg: `A snapped branch betrays your step (-${strainDmg} HP) and the ${foe.name} wheels to attack!`
                    },
                    onPass: { item: "alchemist_bomb", gold: Math.round(baseGold * 1.3) }
                  },
                  {
                    t: `Draw steel and charge the ${foe.name} head-on to defend the courier!`,
                    to: 3
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Grateful Dispatch",
                text: `The courier presses a wax-sealed pouch of bounty coin and a spare bundle of ${matName} into your palm. "Oakhaven won't forget this," they call as you escort them back toward the town road.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Rescued the Oakhaven Courier", xp: Math.round(baseXp * 1.4), gold: Math.round(baseGold * 0.6), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: `Defending the Cart`,
                text: `The ${foe.name} snarls across the overturned cart, forcing a sharp fight beside the scattered post-bags!`,
                enemy: {
                  name: foe.name,
                  desc: `${foe.desc} Stalking the overturned Oakhaven dispatch cart.`,
                  hp: foeHp,
                  ac: foeAc,
                  atk: foeAtk,
                  dmg: foeDmg,
                  xp: Math.round(baseXp * 1.15),
                  gold: Math.round(baseGold * 0.9),
                  undead: !!foe.undead,
                  items: [matId],
                  flee: 5
                },
                choices: [
                  { t: "Help the courier gather the post-bags and claim their reward.", to: 4 }
                ]
              },
              4: {
                zone: zone.name,
                title: "Road Cleared",
                text: `With the ${foe.name} defeated, you help right the courier's satchel and receive a grateful courier's stipend plus fresh ${matName} for the road back to Oakhaven.`,
                onEnter: { item: "health_potion" },
                ending: { type: "true", title: "Saved the Dispatch", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.8), trophy: "" },
                choices: []
              },
              5: {
                zone: zone.name,
                title: "Tactical Retreat",
                text: `You fall back down the trail toward Oakhaven as the courier scrambles into a hollow tree to wait out the danger.`,
                ending: { type: "true", title: "Escaped the Roadside Ambush", xp: Math.round(baseXp * 0.4), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 28. The Singing Standing Stones
        () => {
          const shockDmg = Math.max(2, 2 + Math.floor(lv * 0.6));
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Singing Standing Stones`,
            subtitle: "Ancient Ley-Line Resonance",
            difficulty: "Exploration",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Discordant Menhirs",
                safeRetreat: true,
                text: `Three tall, moss-etched standing stones rise from a windswept knoll in ${zone.name}. Wind threading their spiral carvings produces an eerie, discordant hum that makes the hairs on your arms lift with static.`,
                choices: [
                  {
                    t: "Trace the carved spirals and harmonize the ley-line resonance with focused will.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3, failDmg: shockDmg,
                      passMsg: "The three stones chime in pure golden harmony—refilling your spirit and revealing a cache of ancient coin!",
                      failMsg: `A snap of stray ley-static jolts your fingertips (-${shockDmg} HP) before the hum fades.`
                    },
                    onPass: { healMp: 10, item: "mana_potion", gold: Math.round(baseGold * 1.35) }
                  },
                  {
                    t: "Inspect the lichen-covered bases for a weathered offerings hollow.",
                    badge: `Perception / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Perception", dc, pass: 2, fail: 3, failDmg: shockDmg,
                      passMsg: "Behind a loose capstone you uncover a dry oilskin pouch of silver and a stoppered vial!",
                      failMsg: `A stinging nest of stone-wasps bursts from the crevice (-${shockDmg} HP) as you reach in!`
                    },
                    onPass: { item: "health_potion", gold: Math.round(baseGold * 1.25) }
                  },
                  {
                    t: "Rest quietly in the lee of the center stone to catch your breath before returning.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Harmonic Blessing",
                text: `Warm clarity lingers in your veins as the standing stones fall peacefully silent. You gather ${matName} growing around the ring and return to Oakhaven.`,
                onEnter: { item: matId, healHp: 6 },
                ending: { type: "true", title: "Attuned the Standing Stones", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Rattled by the Stones",
                text: `Shaking out your stung hand, you still pocket a handful of ${matName} from the knoll and make your way back toward Oakhaven.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Weathered the Ley-Knoll", xp: Math.round(baseXp * 0.85), gold: Math.round(baseGold * 0.3), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Sheltered Rest",
                text: `The ancient stones block the chill wind while you mend your footing (+8 HP) and collect ${matName} along the path back to Oakhaven.`,
                onEnter: { item: matId, healHp: 8 },
                ending: { type: "true", title: "Rested at the Menhirs", xp: Math.round(baseXp * 0.8), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 29. The Fog-Bound Relic Peddler
        () => {
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Fog-Bound Relic Peddler`,
            subtitle: "Wandering Curio Trader",
            difficulty: "Social",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Lantern in the Mist",
                safeRetreat: true,
                text: `Brass bells chime softly through the mist of ${zone.name}. A hooded peddler leading a laden pack-mule raises a warm amber lantern. "Rare oddments and road-tonics for a sharp-eyed traveler—care to strike a bargain before the fog thickens?"`,
                choices: [
                  {
                    t: "Haggle with crisp Oakhaven market savvy for their finest road-supplies.",
                    badge: `Persuasion / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Persuasion", dc, pass: 2, fail: 3,
                      passMsg: "The peddler laughs and hands over a fresh Health Potion plus a finder's fee for local road news!",
                      failMsg: "The peddler drives a stubborn bargain, offering only a polite nod and a pinch of trail herbs."
                    },
                    onPass: { item: "health_potion", gold: Math.round(baseGold * 1.2) }
                  },
                  {
                    t: "Scan the cluttered velvet tray for an overlooked treasure mixed among the trinkets.",
                    badge: `Perception / Luck DC ${dc}`,
                    check: {
                      stat: "luck", skill: "Perception", dc, pass: 2, fail: 3,
                      passMsg: "You spot a genuine alchemist's charge tucked beneath tarnished brass and trade for it on the cheap!",
                      failMsg: "The lantern's glare plays tricks on the tray—nothing stands out beyond ordinary brass buckles."
                    },
                    onPass: { item: "alchemist_bomb", gold: Math.round(baseGold * 1.15) }
                  },
                  {
                    t: "Share safe trail directions to Oakhaven and accept a warm cup of spiced cider.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Shrewd Bargain",
                text: `The peddler tips their wide brim and tosses in extra ${matName} for good measure before mule and lantern vanish back into the mist.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Out-Bargained the Mist Peddler", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Parting Ways in the Fog",
                text: `Though no grand bargain was struck, the peddler gifts you a bundle of ${matName} in thanks for the company before departing.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Met the Mist Peddler", xp: Math.round(baseXp * 0.85), gold: Math.round(baseGold * 0.25), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Warm Cider & Good Cheer",
                text: `The hot spiced cider chases the damp from your bones (+10 HP, +4 MP), and the peddler leaves you a spare Pitch Torch and ${matName} for the walk home.`,
                onEnter: { item: "torch", healHp: 10, healMp: 4 },
                ending: { type: "true", title: "Shared Campfire Cider", xp: Math.round(baseXp * 0.95), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 30. The Sunken Bell-Tower Ruin
        () => {
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Sunken Bell-Tower`,
            subtitle: "Half-Buried Belfry",
            difficulty: "Exploration",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Tilted Belfry",
                safeRetreat: true,
                text: `Half-swallowed by creeping roots in ${zone.name}, a cracked stone bell-tower leans at a dizzy angle. Through the arched belfry window gleams a tarnished bronze bell—and a locked iron strongbox chained to the oak beam beside it.`,
                choices: [
                  {
                    t: "Climb the ivy-draped masonry and pick the strongbox's corroded iron lock.",
                    badge: `Lockpicking / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 2, fail: 3, failDmg: Math.max(3, Math.round(lv * 1.4)),
                      passMsg: "Click! Inside the strongbox wait minted silver coins and a bundle of pristine crafting materials!",
                      failMsg: "A loose stone gives way, scraping your ribs as you scramble down with only loose herbs!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 1.35) }
                  },
                  {
                    t: "Inspect the weathered runes etched around the bronze bell's rim.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3,
                      passMsg: "A gentle tap rings a pure harmonic note that restores your focus (+5 MP) and shakes loose a hidden cache!",
                      failMsg: "The dull clang echoes across the valley without waking any magic."
                    },
                    onPass: { item: altMatId, healMp: 5, gold: Math.round(baseGold * 1.15) }
                  },
                  {
                    t: "Leave the unstable belfry untouched and gather wild supplies along its base.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Spoils of the Belfry",
                text: `Tucking the salvaged cache and fresh ${matName} into your pack, you descend safely from the leaning stonework and continue along the trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Plundered the Sunken Belfry", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.45), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Crumbling Mortar",
                text: `Dust settles around the leaning tower. You salvage a handful of ${matName} from the rubble and press onward.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Escaped the Leaning Belfry", xp: Math.round(baseXp * 0.85), gold: Math.round(baseGold * 0.25), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Belfry Yard",
                text: `Mossy flagstones around the tower yield fresh ${matName} and ${altMatName} with zero risk to your footing.`,
                onEnter: { items: [matId, altMatId] },
                ending: { type: "true", title: "Foraged by the Bell-Tower", xp: Math.round(baseXp * 0.9), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 31. The Iron-Bound Toll Bridge
        () => {
          const foeHp = 16 + lv * 8;
          const foeAc = 10 + Math.floor(lv / 2);
          const foeAtk = 2 + Math.floor(lv * 0.8);
          const foeDmg = 3 + Math.floor(lv * 0.85);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Iron-Bound Toll Bridge`,
            subtitle: "Frontier Ambush",
            difficulty: "Combat",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Blocked Crossing",
                safeRetreat: true,
                text: `Where the trail crosses a steep ravine in ${zone.name}, three grinning frontier highwaymen have chained a fallen pine across the timber footbridge. "Oakhaven's road-tax just went up, friend—coin or steel, your pick!"`,
                choices: [
                  {
                    t: "Draw your weapon and clear the toll-brigands off the bridge!",
                    to: 2
                  },
                  {
                    t: "Bluff boldly that a detachment of Oakhaven's town watch is marching right behind you.",
                    badge: `Persuasion / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Persuasion", dc, pass: 3, fail: 2,
                      passMsg: "Startled by your steady tone, the brigands vault the rail and leave their loot satchel behind!",
                      failMsg: "Their leader snorts in disbelief and levels a notched blade—prepare to fight!"
                    },
                    onPass: { item: matId, gold: Math.round(baseGold * 1.25) }
                  },
                  {
                    t: "Slip beneath the mossy bridge pilings while they argue over dice.",
                    badge: `Stealth / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 4, fail: 2,
                      passMsg: "You edge unseen across the dry stream-bed and snatch a forgotten pack of supplies!",
                      failMsg: "Loose gravel clatters below the planks—the brigands spot you immediately!"
                    },
                    onPass: { items: [matId, altMatId] }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Skirmish on the Timbers",
                text: `Splinters fly from the weathered bridge rails as the frontier highwaymen rush you with notched cutlasses and crossbows!`,
                enemy: {
                  name: "Frontier Bridge Highwaymen",
                  desc: "Opportunistic toll-bandits blocking the ravine crossing.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.2),
                  items: [matId], flee: 4
                },
                choices: [
                  { t: "Cut the chain, claim their stolen pouch, and cross the bridge!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Bridge Reclaimed",
                text: `With the crossing cleared for future travelers, you collect ${altMatName} and a purse of recovered silver from the brigands' stash.`,
                onEnter: { item: altMatId, gold: Math.round(baseGold * 0.5) },
                ending: { type: "true", title: "Cleared the Toll Bridge", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Silent Ravine Detour",
                text: `Emerging cleanly on the far side of the ravine, you tuck away fresh ${matName} and leave the brigands none the wiser.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Slipped Past the Toll Bridge", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 32. The Moonlit Alchemist's Glade
        () => {
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Alchemist's Glade`,
            subtitle: "Forgotten Field-Camp",
            difficulty: "Peaceful",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Stone Mortar Clearing",
                safeRetreat: true,
                text: `Tucked inside a sheltered hollow of ${zone.name}, a mossy stone mortar sits beside a crystal-clear spring ringed with luminous herbs. An old traveling apothecary once brewed field-tonics here, leaving copper distillers and fresh ${matName} thriving along the bank.`,
                choices: [
                  {
                    t: "Grind the fresh wild flora in the stone mortar to brew a restorative draught.",
                    badge: `Herbalism / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 2, fail: 3,
                      passMsg: "The cool emerald brew clarifies cleanly—yielding a fresh Health Potion and rich reagents!",
                      failMsg: "The mixture clouds slightly, though you still salvage plenty of raw herbs."
                    },
                    onPass: { items: ["health_potion", matId] }
                  },
                  {
                    t: "Forage carefully along the spring's rocky rim for rare crafting materials.",
                    badge: `Survival DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc, pass: 2, fail: 3,
                      passMsg: "You uncover a rich vein of reagents tucked beneath the fern roots!",
                      failMsg: "Slippery moss slows your search, though you still gather a tidy bundle."
                    },
                    onPass: { items: [matId, altMatId, "alchemical_oil"] }
                  },
                  {
                    t: "Drink deeply from the cold spring and catch your breath in the quiet glade.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Bountiful Field-Brew",
                text: `Stowing your freshly gathered ${altMatName} and flasks, you leave the stone mortar clean for the next wanderer.`,
                onEnter: { item: altMatId },
                ending: { type: "true", title: "Harvested the Alchemist's Glade", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.35), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Modest Foraging",
                text: `Even without a master brew, the hollow yields a welcome pouch of ${matName} for Oakhaven's forge.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Visited the Alchemist's Glade", xp: Math.round(baseXp * 0.9), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Springwater Renewal",
                text: `The mineral-sweet spring restores your vigor (+12 HP, +5 MP), and you gather ${matName} before stepping back onto the trail.`,
                onEnter: { item: matId, healHp: 12, healMp: 5 },
                ending: { type: "true", title: "Refreshed at the Alchemist's Spring", xp: Math.round(baseXp * 0.95), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 33. The Moss-Grown Waystone Circle
        () => {
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Moss-Grown Waystone Circle`,
            subtitle: "Ancient Solstice Ring",
            difficulty: "Exploration",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Five Leaning Menhirs",
                safeRetreat: true,
                text: `Just off the winding trail through ${zone.name}, five leaning granite menhirs form a quiet ring around a carved stone basin. Rainwater shimmers faintly inside the runes, and clusters of ${matName} sprout thick between the mossy roots.`,
                choices: [
                  {
                    t: "Trace the weathered solstice runes along the central basin to tap its dormant ley-glow.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3, failDmg: 4,
                      passMsg: "The menhirs chime softly—refilling your arcane focus and crystalizing shimmering dust!",
                      failMsg: "A stray ward-spark snaps across your knuckles (-4 HP), though the stones settle quickly."
                    },
                    onPass: { items: [matId, "arcane_dust"], healMp: 6 }
                  },
                  {
                    t: "Check the root-tangled offering niche beneath the northern stone for hidden snares.",
                    badge: `Detect Traps DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Detect Traps", dc, pass: 2, fail: 3, failDmg: 4,
                      passMsg: "You disarm a rusted wire-catch and lift out travelers' silver and bundled reagents!",
                      failMsg: "A weathered snare-wire nicks your wrist (-4 HP) before you pry the niche clear."
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 0.85) }
                  },
                  {
                    t: "Sit quietly inside the warm stone ring to catch your breath before pressing on.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Waystone Boon",
                text: `The ancient circle dims peacefully as you stow your newly gathered ${altMatName} and step back onto the frontier trail.`,
                onEnter: { item: altMatId },
                ending: { type: "true", title: "Unlocked the Waystone Circle", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.4), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Singed Fingers, Full Satchel",
                text: `Shaking off the lingering sting of the ward, you still gather a useful bundle of ${matName} from the ring's edge.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Braved the Waystone Circle", xp: Math.round(baseXp * 0.95), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Solstice Respite",
                text: `Gentle warmth rises from the moss-blanketed flagstones (+10 HP, +4 MP), and you harvest ${matName} before departing.`,
                onEnter: { item: matId, healHp: 10, healMp: 4 },
                ending: { type: "true", title: "Rested at the Waystone Circle", xp: Math.round(baseXp * 0.9), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 34. The Overturned Tinker's Cart
        () => {
          const foeHp = 15 + lv * 8;
          const foeAc = 10 + Math.floor(lv / 2);
          const foeAtk = 2 + Math.floor(lv * 0.8);
          const foeDmg = 3 + Math.floor(lv * 0.8);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Overturned Tinker's Cart`,
            subtitle: "Muddy Trailside Wreck",
            difficulty: "Combat",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Scattered Brass and Snarling Hounds",
                safeRetreat: true,
                text: `Half-buried in a muddy rut of ${zone.name}, a painted peddler's wagon lies tilted on a snapped axle with copper kettles strewn through the weeds. Three gaunt, bristling mire-hounds snarl over a heavy iron tool-chest wedged beneath the splintered floorboards!`,
                choices: [
                  {
                    t: "Draw steel and drive the scavenger mire-hounds away from the wreckage!",
                    to: 2
                  },
                  {
                    t: "Heave the splintered axle aside to drag the iron tool-chest clear before they rush you.",
                    badge: `Athletics / Might DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                      passMsg: "With a thunderous heave you wrench the chest free—startling the hounds straight into the brush!",
                      failMsg: "The muddy timber slips and the pack lunges forward with bared fangs!"
                    },
                    onPass: { items: [matId, "iron_ore"] }
                  },
                  {
                    t: "Circle behind the tilted wheel and pick the brass padlock on the tinker's supply box.",
                    badge: `Lockpicking / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 4, fail: 2,
                      passMsg: "Click! You slip out a pouch of tinker's silver and spare crafting supplies without drawing a growl!",
                      failMsg: "The brass hasp snaps loud as a twig—the mire-hounds whip around and charge!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 1.1) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Pack of Mire-Hounds",
                text: `Mud sprays from clawed paws as the scavenger mire-hounds fan out around the overturned wagon, snapping fiercely!`,
                enemy: {
                  name: "Scavenger Mire-Hounds",
                  desc: "Feral frontier hounds fiercely guarding a wrecked supply cart.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.1),
                  items: [matId, "iron_ore"], flee: 4
                },
                choices: [
                  { t: "Pry open the rescued tool-chest and salvage what the tinker left behind!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Salvaged Tinker's Chest",
                text: `Inside the iron-bound chest you find neatly wrapped ${altMatName}, quality forging iron, and a leather purse stamped with a brass bell.`,
                onEnter: { items: [altMatId, "iron_ore"], gold: Math.round(baseGold * 0.55) },
                ending: { type: "true", title: "Salvaged the Tinker's Cart", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.55), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Swift Trailside Recovery",
                text: `Leaving the snarling pack to the empty kettles, you slip back onto the trail with ${matName} safely packed away.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Looted the Tinker's Box", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 35. The Abandoned Charcoal Kiln
        () => {
          const foeHp = 16 + lv * 8;
          const foeAc = 10 + Math.floor(lv / 2);
          const foeAtk = 2 + Math.floor(lv * 0.85);
          const foeDmg = 3 + Math.floor(lv * 0.85);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Abandoned Charcoal Kiln`,
            subtitle: "Smoldering Brick Dome",
            difficulty: "Exploration",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Blue Smoke Among the Rocks",
                safeRetreat: true,
                text: `Thin ribbons of blue woodsmoke curl from a domed brick charcoal-kiln built against a rocky outcrop in ${zone.name}. No woodsman answers your hail, yet iron tongs, oil flasks, and a heap of glimmering ore sit untouched beside the glowing firebox grate.`,
                choices: [
                  {
                    t: "Scan the ash-dusted ground around the firebox for small claw-tracks or hidden movement.",
                    badge: `Perception DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Perception", dc, pass: 3, fail: 2,
                      passMsg: "You spot two ember-eyed spriggans dozing inside the flue—and quietly liberate the ore and oil flasks before they wake!",
                      failMsg: "Ash puffs out of the firebox as hissing soot-crowned spriggans leap straight at you!"
                    },
                    onPass: { items: [matId, "iron_ore", "alchemical_oil"] }
                  },
                  {
                    t: "Bank the smoldering flue cleanly to cool the kiln and harvest its seasoned supplies.",
                    badge: `Survival DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc, pass: 4, fail: 2,
                      passMsg: "The draft dies cleanly, letting you gather rich reagents and fuel without waking whatever sleeps inside!",
                      failMsg: "A sudden backdraft showers sparks—rousing angry cinder-spriggans from the coals!"
                    },
                    onPass: { items: [matId, altMatId] }
                  },
                  {
                    t: "Hook the iron grate open to see what is glinting inside the glowing coals!",
                    to: 2
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Soot-Crowned Cinder-Spriggans",
                text: `Crackling with red-hot embers, a pair of twisted wooden cinder-spriggans burst out of the kiln mouth brandishing glowing iron pokers!`,
                enemy: {
                  name: "Soot-Crowned Cinder-Spriggans",
                  desc: "Mischievous ember-kin nesting inside an abandoned frontier kiln.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.15),
                  items: [matId, "alchemical_oil"], flee: 4
                },
                choices: [
                  { t: "Rake the cooled coals and claim the kiln's hidden ore and silver!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Treasures of the Hearth-Kiln",
                text: `Amid the cooling charcoal you recover fine ${altMatName}, forged ore-ingots, and a small pouch of scorched silver coins.`,
                onEnter: { item: altMatId, gold: Math.round(baseGold * 0.5) },
                ending: { type: "true", title: "Cleared the Charcoal Kiln", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.5), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Cool Coals, Quiet Trail",
                text: `With the brick kiln safely banked, you pack away fresh ${matName} for Oakhaven's forge and continue down the road.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Harvested the Charcoal Kiln", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 36. The Sunken Cistern Grate
        () => {
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Sunken Cistern Grate`,
            subtitle: "Moss-Ringed Rain Vault",
            difficulty: "Exploration",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Cool Waters Beneath the Roots",
                safeRetreat: true,
                text: `Tucked beside a mossy embankment in ${zone.name}, weathered sandstone arches frame a sunken rainwater cistern. Thick tree roots have pried the iron grate half-open, revealing turquoise springwater, clusters of luminous fungi, and a rusted lockbox wedged on the stone ledge!`,
                choices: [
                  {
                    t: "Hook the rusted iron lockbox off the damp ledge and work its corroded clasp.",
                    badge: `Lockpicking / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 2, fail: 3, failDmg: 4,
                      passMsg: "The corroded latch pops cleanly—yielding silver coins, a moonstone shard, and dry reagents!",
                      failMsg: "A jagged rust-splinter scrapes your palm (-4 HP) before the lid slips back into the silt."
                    },
                    onPass: { items: [matId, "moonstone_shard"], gold: Math.round(baseGold * 0.9) }
                  },
                  {
                    t: "Harvest the glowing cave-fungi and cool wild flora thriving along the damp stone arch.",
                    badge: `Herbalism / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 2, fail: 3,
                      passMsg: "You clip intact luminous spores and fresh frontier reagents without bruising a single cap!",
                      failMsg: "Wet moss slips beneath your boots, though you still gather a decent handful of materials."
                    },
                    onPass: { items: [matId, altMatId, "glowcap_spores"] }
                  },
                  {
                    t: "Fill your waterskin from the clear cistern spring and rest a quiet moment in the shade.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Cistern Salvage",
                text: `Tucking fresh ${altMatName} safely inside your pack, you ease the iron grate back over the quiet spring and return to the road.`,
                onEnter: { item: altMatId },
                ending: { type: "true", title: "Explored the Sunken Cistern", xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 0.4), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Damp Hands, Useful Spoils",
                text: `Wiping cool silt from your sleeves, you still claim a welcome bundle of ${matName} from the archway stones.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Visited the Sunken Cistern", xp: Math.round(baseXp * 0.95), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Cool Spring Respite",
                text: `Crisp rainwater restores your stamina (+12 HP, +4 MP), and you gather ${matName} growing along the sandstone curb before moving on.`,
                onEnter: { item: matId, healHp: 12, healMp: 4 },
                ending: { type: "true", title: "Refreshed at the Sunken Cistern", xp: Math.round(baseXp * 0.95), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 37. The Fallen Watchtower Beacon
        () => {
          const foeHp = 15 + lv * 8;
          const foeAc = 10 + Math.floor(lv / 2);
          const foeAtk = 2 + Math.floor(lv * 0.8);
          const foeDmg = 3 + Math.floor(lv * 0.85);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Fallen Watchtower Beacon`,
            subtitle: "Toppled Signal Knoll",
            difficulty: "Combat",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Scavengers at the Bronze Bowl",
                safeRetreat: true,
                text: `Atop a windswept knoll in ${zone.name} lies a toppled frontier signal-tower, its tarnished bronze fire-bowl glinting amid broken blocks. A noisy band of ruin-stalker goblins is prying silver mirrors off the beacon and dragging away a crate of Oakhaven signal-oil!`,
                choices: [
                  {
                    t: "Charge up the broken masonry and scatter the ruin-stalker goblins!",
                    to: 2
                  },
                  {
                    t: "Scramble onto the leaning stone buttress and topple a loose lintel to panic the scavengers!",
                    badge: `Athletics / Might DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                      passMsg: "The thunderous crash sends the goblins squeaking into the brush—leaving the whole salvage heap behind!",
                      failMsg: "Loose rubble shifts underfoot and the goblins whip around with rusty daggers drawn!"
                    },
                    onPass: { items: [matId, "iron_ore"] }
                  },
                  {
                    t: "Creep behind the overturned bronze fire-bowl and liberate the signal-oil crate unseen.",
                    badge: `Stealth / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 4, fail: 2,
                      passMsg: "You slip the oil flasks and a shiny reflector-pouch right out from under their noses!",
                      failMsg: "A bronze buckle clangs against stone—the goblin lookouts spot you immediately!"
                    },
                    onPass: { items: [matId, "alchemical_oil"], gold: Math.round(baseGold * 1.05) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Ruin-Stalker Goblin Pack",
                text: `Snarling over their pilfered bronze scraps, the ruin-stalker goblins vault across the fallen tower blocks with notched shortswords and slings!`,
                enemy: {
                  name: "Ruin-Stalker Goblins",
                  desc: "Clever frontier scavengers stripping an old watchtower beacon.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.15),
                  items: [matId, "alchemical_oil"], flee: 4
                },
                choices: [
                  { t: "Reclaim Oakhaven's signal supplies and search the fallen beacon-bowl!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Beacon Supplies Reclaimed",
                text: `With the hilltop secured, you salvage intact ${altMatName}, forged iron brackets, and a pouch of tarnished silver coins from the tower rubble.`,
                onEnter: { items: [altMatId, "iron_ore"], gold: Math.round(baseGold * 0.55) },
                ending: { type: "true", title: "Cleared the Watchtower Beacon", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.55), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Hilltop Recovery",
                text: `Slipping back down the grassy knoll untouched, you pack away fresh ${matName} and leave the goblins arguing over empty crates.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Outsmarted the Beacon Goblins", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 38. The Moss-Wrapped Wayfarer's Shrine
        () => {
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Wayfarer's Lantern-Shrine`,
            subtitle: "Ivy-Draped Milestone",
            difficulty: "Peaceful",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Sunlit Offering Step",
                safeRetreat: true,
                text: `Beside a quiet fork in ${zone.name} stands a carved limestone lantern-shrine draped in ivy and faded travelers' ribbons. Warm sunlight pools across the mossy offering dish, and clusters of fresh ${matName} thrive around the plinth.`,
                choices: [
                  {
                    t: "Kindle a pinch of resin inside the stone lantern and trace the carved wayfarer's rune.",
                    badge: `Arcana / Spirit DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 2, fail: 3,
                      passMsg: "A gentle golden flame answers your touch—refilling your arcane focus and crystalizing runed shards!",
                      failMsg: "The damp resin only smokes softly, yet you still gather useful reagents around the base."
                    },
                    onPass: { items: [matId, "runed_shards"], healMp: 6 }
                  },
                  {
                    t: "Check the root-tangled hollow behind the shrine where frontier rangers leave dry caches.",
                    badge: `Survival / Perception DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc, pass: 2, fail: 3,
                      passMsg: "You uncover a dry oilcloth bundle packed with forging iron, silver, and regional materials!",
                      failMsg: "Only empty wrappers remain in the hollow, though fresh herbs grow thick nearby."
                    },
                    onPass: { items: [matId, altMatId, "iron_ore"], gold: Math.round(baseGold * 0.75) }
                  },
                  {
                    t: "Set down your pack on the warm stone step and enjoy a peaceful frontier breather.",
                    to: 4
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Wayfarer's Blessing",
                text: `Tying a fresh ribbon to the ivy-draped stone, you stow ${altMatName} cleanly in your pack and step onward down the trail.`,
                onEnter: { item: altMatId },
                ending: { type: "true", title: "Honored the Wayfarer's Shrine", xp: Math.round(baseXp * 1.2), gold: Math.round(baseGold * 0.35), trophy: "" },
                choices: []
              },
              3: {
                zone: zone.name,
                title: "Modest Trailside Offering",
                text: `Even with the stone lantern cold, the quiet fork yields a welcome pouch of ${matName} for Oakhaven's workbench.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Visited the Wayfarer's Shrine", xp: Math.round(baseXp * 0.9), gold: 0, trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Sunlit Trailside Rest",
                text: `The quiet warmth of the milestone eases every ache (+12 HP, +5 MP), and you gather ${matName} before continuing your expedition.`,
                onEnter: { item: matId, healHp: 12, healMp: 5 },
                ending: { type: "true", title: "Rested at the Wayfarer's Shrine", xp: Math.round(baseXp * 0.95), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },

        // 39. The Sunken Smuggler's Ravine
        () => {
          const foeHp = 16 + lv * 8;
          const foeAc = 10 + Math.floor(lv / 2);
          const foeAtk = 2 + Math.floor(lv * 0.85);
          const foeDmg = 3 + Math.floor(lv * 0.85);
          return {
            id: "_wilderness_encounter",
            isRandomEncounter: true,
            title: `${zone.icon} ${zone.name} — Smuggler's Ravine`,
            subtitle: "Hidden Contraband Cache",
            difficulty: "Combat",
            recommendedLevel: lv,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Lanterns in the Brush Gully",
                safeRetreat: true,
                text: `Down a bramble-screened gully off the trail through ${zone.name}, three waxed supply barrels sit beneath a canvas tarp. Two hooded contraband runners snap up their loaded crossbows the moment they spot your silhouette!`,
                choices: [
                  {
                    t: "Draw your weapon and clear the contraband runners out of the gully!",
                    to: 2
                  },
                  {
                    t: "Spot the copper bell-wire across the gully mouth and step cleanly around their alarm.",
                    badge: `Detect Traps DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Detect Traps", dc, pass: 4, fail: 2,
                      passMsg: "Impressed by your sharp eyes, the smugglers toss you a quiet bribe of trail supplies to keep walking!",
                      failMsg: "The copper wire chimes loudly—the nervous runners loose their bolts immediately!"
                    },
                    onPass: { items: [matId, altMatId] }
                  },
                  {
                    t: "Offer fresh news of Oakhaven's watch patrols in exchange for a share of their salvage crates.",
                    badge: `Persuasion / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Persuasion", dc, pass: 3, fail: 2,
                      passMsg: "Grinning beneath their hoods, the runners trade you oil flasks and silver for the watch schedule!",
                      failMsg: "Their leader scoffs at your story and signals an ambush!"
                    },
                    onPass: { items: [matId, "alchemical_oil"], gold: Math.round(baseGold * 1.1) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Frontier Contraband Runners",
                text: `Shouting harsh curses over the overturned barrels, the contraband runners dart between the rocks with crossbows and boarding blades!`,
                enemy: {
                  name: "Frontier Contraband Runners",
                  desc: "Wary smugglers defending a hidden ravine supply cache.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.2),
                  items: [matId, "alchemical_oil"], flee: 4
                },
                choices: [
                  { t: "Pry open the waxed supply barrels and inspect their hidden haul!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Seized Contraband Crate",
                text: `Inside the waxed barrels wait neatly packed ${altMatName}, a gleaming moonstone shard, and a leather purse of untaxed frontier silver.`,
                onEnter: { items: [altMatId, "moonstone_shard"], gold: Math.round(baseGold * 0.55) },
                ending: { type: "true", title: "Claimed the Smuggler's Ravine", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.55), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Ravine Detour",
                text: `Leaving the smugglers to their hidden gully, you tuck away fresh ${matName} and step smoothly back onto the main trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Bypassed the Smuggler's Ravine", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 40. The Sunken Bell-Cairn (Undead Sentinel / Arcane Rune / Stealth)
        () => {
          const foeHp = Math.round(17 + lv * 7.5);
          const foeAc = Math.min(16, 11 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.85);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Sunken Bell-Cairn`,
            subtitle: "Hollow Toll in the Mist",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Toll of the Cracked Bronze Bell",
                safeRetreat: true,
                text: `Half-buried in wet peat along ${zone.name} juts the mossy archway of an old borderland bell-cairn. A deep, sorrowful chime vibrates through the fog as a tattered Moss-Crowned Bell-Wight tugs the rusted chain, calling restless mist toward the trail!`,
                choices: [
                  {
                    t: "Draw steel and shatter the Moss-Crowned Bell-Wight!",
                    to: 2
                  },
                  {
                    t: "Trace the cracked binding rune on the bell's rim to silence its toll.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 3, fail: 2,
                      passMsg: "Your counter-sigil stills the bronze clapper—the wight dissolves into quiet mist, leaving its reliquary!",
                      failMsg: "The bronze bell booms in fury as the Bell-Wight lunges from the archway!"
                    },
                    onPass: { items: [matId, "moonstone_shard"], gold: Math.round(baseGold * 0.9) }
                  },
                  {
                    t: "Creep past the fog-ringed cairn and lift offerings from the outer niche.",
                    badge: `Stealth DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 4, fail: 2,
                      passMsg: "You slip silently behind the mossy stones and gather fresh supplies before the next chime!",
                      failMsg: "Loose gravel skitters across the flagstones—the Bell-Wight snaps its hollow gaze toward you!"
                    },
                    onPass: { items: [matId, altMatId] }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Moss-Crowned Bell-Wight",
                text: `Rusted chain links whip through the chill air as the Moss-Crowned Bell-Wight surges forward with a freezing moan!`,
                enemy: {
                  name: "Moss-Crowned Bell-Wight",
                  desc: "Restless borderland sentinel bound to a sunken bronze warning bell.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg, undead: true,
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.15),
                  items: [matId, "moonstone_shard"], flee: 4
                },
                choices: [
                  { t: "Inspect the hollow stone pedestal beneath the silenced bell.", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "The Silenced Reliquary",
                text: `With the bell stilled, the fog thins around the cairn. Inside a dry stone recess rest neatly wrapped ${altMatName}, a sealed Healing Potion, and old border-watch silver.`,
                onEnter: { items: [altMatId, "healing_potion"], gold: Math.round(baseGold * 0.6) },
                ending: { type: "true", title: "Silenced the Sunken Bell-Cairn", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.6), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Mist Crossing",
                text: `Leaving the solemn cairn fading in the gray mist behind you, you secure fresh ${matName} and regain the main frontier road.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Skirted the Sunken Bell-Cairn", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 41. The Tinker's Overturned Cart (Beast Rescue / Athletics / Survival)
        () => {
          const foeHp = Math.round(16 + lv * 7);
          const foeAc = Math.min(15, 11 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.85);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.85));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Tinker's Cart`,
            subtitle: "Snapped Axle & Circling Hounds",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Circling Crag-Hounds",
                safeRetreat: true,
                text: `Round a muddy bend in ${zone.name}, a painted brass-tinker's wagon lies tilted on a snapped oak axle! Perched atop the canvas roof waving a copper frying pan, the tinker shouts for help as three wiry Crag-Hounds snap at his spilled supply crates!`,
                choices: [
                  {
                    t: "Charge in and drive off the snarling Crag-Hounds!",
                    to: 2
                  },
                  {
                    t: "Heave the wagon's heavy timber rail upright to shield the tinker and scare the pack!",
                    badge: `Might / Athletics DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                      passMsg: "With a thunderous crack, the righted cart slams down—sending the startled hounds bolting into the brush!",
                      failMsg: "The muddy wheel slips, and the boldest Crag-Hound lunges straight for your boots!"
                    },
                    onPass: { items: [matId, "alchemical_oil"], gold: Math.round(baseGold * 1.1) }
                  },
                  {
                    t: "Hurl dried jerky and a sharp predator whistle to lure the pack away with Survival.",
                    badge: `Survival DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc, pass: 4, fail: 2,
                      passMsg: "The hungry hounds chase the scent down the gully while the grateful tinker tosses you spare gear!",
                      failMsg: "The pack ignores your lure and closes in with bared fangs!"
                    },
                    onPass: { items: [matId, "torch"], gold: Math.round(baseGold * 0.8) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Pack of Crag-Hounds",
                text: `Snapping jaws and brindled fur blur across the spilled brass pots as the Crag-Hounds swarm around the overturned cart!`,
                enemy: {
                  name: "Wild Crag-Hound Pack",
                  desc: "Lean, cunning frontier scavengers emboldened by an easy meal.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.25), gold: Math.round(baseGold * 1.0),
                  items: [matId], flee: 4
                },
                choices: [
                  { t: "Help the tinker climb down and inspect his grateful reward.", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "The Tinker's Gratitude",
                text: `Hopping down with a relieved laugh, the tinker insists on gifting you choice ${altMatName}, a bottle of fine Alchemical Oil, and a jingling purse of road-silver before lashing his spare wheel.`,
                onEnter: { items: [altMatId, "alchemical_oil"], gold: Math.round(baseGold * 0.75) },
                ending: { type: "true", title: "Rescued the Frontier Tinker", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.75), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Clean Road Ahead",
                text: `Waving farewell as the tinker mends his harness, you pocket fresh ${matName} and continue deeper along the frontier path.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Aided the Overturned Cart", xp: Math.round(baseXp * 1.1), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 42. The Amber-Resin Hollow (Giant Beetle / Herbalism / Lockpicking)
        () => {
          const foeHp = Math.round(18 + lv * 7.5);
          const foeAc = Math.min(17, 12 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.85);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Amber-Resin Hollow`,
            subtitle: "Golden Sap & Chitin Guard",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Golden Sap-Hollow",
                safeRetreat: true,
                text: `Tucked beside a wind-carved boulder in ${zone.name} rises a colossal lightning-split cedar dripping warm, glowing amber resin prized by Oakhaven's alchemists. Clicking mandibles echo from the root-hollow—a massive Sap-Armored Giant Beetle guards the gleaming heartwood!`,
                choices: [
                  {
                    t: "Stand your ground and crack the Sap-Armored Giant Beetle's shell!",
                    to: 2
                  },
                  {
                    t: "Tap the outer bark veins gently using Herbalism without waking the beetle.",
                    badge: `Herbalism DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 4, fail: 2,
                      passMsg: "You collect pure golden resin and wild herbs cleanly while the beetle dozes in the warmth!",
                      failMsg: "A brittle bark-plate snaps—the beetle erupts from the hollow with clacking jaws!"
                    },
                    onPass: { items: [matId, "healing_potion"] }
                  },
                  {
                    t: "Pry open an amber-sealed explorer's lockbox wedged between the outer roots.",
                    badge: `Lockpicking DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 3, fail: 2,
                      passMsg: "You slip the resin-stuck latch smoothly—claiming hidden frontier silver and rare supplies!",
                      failMsg: "Your pry-tool scrapes against the root-arch, rousing the armored guardian inside!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 1.05) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Sap-Armored Giant Beetle",
                text: `Amber shards glitter across its thick obsidian carapace as the Giant Beetle charges forward with earth-shaking clicks!`,
                enemy: {
                  name: "Sap-Armored Giant Beetle",
                  desc: "Heavy-shelled woodland titan coated in hardened golden resin.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.1),
                  items: [matId, altMatId], flee: 4
                },
                choices: [
                  { t: "Gather the luminous amber resin and root-hollow spoils!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Heartwood Harvest",
                text: `Inside the warm hollow you harvest pristine ${altMatName}, a gleaming vial of golden resin-oil, and forgotten coins sealed into the amber roots.`,
                onEnter: { items: [altMatId, "alchemical_oil"], gold: Math.round(baseGold * 0.65) },
                ending: { type: "true", title: "Harvested the Amber-Resin Hollow", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.65), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Sweet-Scented Trail",
                text: `With fragrant amber resin and fresh ${matName} stowed safely in your pack, you step quietly back onto the frontier trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Tapped the Amber-Resin Hollow", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 43. The Salt-Rimed Waystation (Bandit Lookout / Detect Traps / Persuasion)
        () => {
          const foeHp = Math.round(16 + lv * 7.5);
          const foeAc = Math.min(16, 11 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.85);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.85));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Salt-Rimed Waystation`,
            subtitle: "Abandoned Courier Post",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Shutters at the Courier Post",
                safeRetreat: true,
                text: `Beside a weathered milestone in ${zone.name} squats an old stone courier waystation with its shutters half-hung. Bootprints mark the damp doorway, and two sharp-eyed Frost-Spurred Highwaymen step out from the stable arch with notched shortbows!`,
                choices: [
                  {
                    t: "Draw steel and drive the highwaymen out of the waystation!",
                    to: 2
                  },
                  {
                    t: "Spot the taut ankle-wire stretched across the porch and spring it back on them!",
                    badge: `Detect Traps DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Detect Traps", dc, pass: 3, fail: 2,
                      passMsg: "You kick the trip-peg loose—snapping their own net-snare overhead and scattering the bandits!",
                      failMsg: "A hidden tin rattle clangs underfoot, bringing the highwaymen rushing out!"
                    },
                    onPass: { items: [matId, "torch"], gold: Math.round(baseGold * 1.0) }
                  },
                  {
                    t: "Claim Oakhaven's heavy watch-patrol is riding ten minutes behind you.",
                    badge: `Persuasion DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Persuasion", dc, pass: 4, fail: 2,
                      passMsg: "Unnerved by your calm confidence, the bandits grab their saddles and bolt—leaving a dropped supply sack!",
                      failMsg: "Their captain laughs coldly and raises his bow!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 0.75) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Waystation Highwaymen",
                text: `Knocking over a cracked mail-bench for cover, the highwaymen loose stinging arrows across the cobbles!`,
                enemy: {
                  name: "Frost-Spurred Highwaymen",
                  desc: "Opportunistic road-bandits squatting in an abandoned courier post.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.2),
                  items: [matId, "torch"], flee: 4
                },
                choices: [
                  { t: "Search the waystation's iron courier box!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Recovered Courier Lockbox",
                text: `Behind the hearth-stone you uncover neatly bundled ${altMatName}, a sealed Healing Potion, and a pouch of unclaimed post-silver.`,
                onEnter: { items: [altMatId, "healing_potion"], gold: Math.round(baseGold * 0.6) },
                ending: { type: "true", title: "Cleared the Salt-Rimed Waystation", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.6), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Milestone Road",
                text: `Stowing fresh ${matName} from the abandoned pack, you leave the waystation silent behind you and press onward.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Passed the Salt-Rimed Waystation", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 44. The Whispering Bog-Lanterns (Lantern-Wisp Swarm / Arcana / Survival)
        () => {
          const foeHp = Math.round(15 + lv * 7);
          const foeAc = Math.min(16, 12 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.9);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.85));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Whispering Bog-Lanterns`,
            subtitle: "Pale Lights Over the Mire",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Lanterns Over Sunken Stone",
                safeRetreat: true,
                text: `Drifting over a half-flooded stone causeway in ${zone.name} bob five pale-blue orbs of shimmering marsh-light. Soft, beckoning whispers rise from the reeds—a hungry Lantern-Wisp Swarm trying to lure travelers off the solid stones!`,
                choices: [
                  {
                    t: "Advance onto the causeway and disperse the Lantern-Wisp Swarm!",
                    to: 2
                  },
                  {
                    t: "Trace the wisps' ley-tether with Arcana to snuff their illusion.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 3, fail: 2,
                      passMsg: "Your crisp counter-ward unravels the swarm into harmless sparks—exposing a gleaming sunken reliquary!",
                      failMsg: "The pale orbs flare blinding white and dart straight toward your eyes!"
                    },
                    onPass: { items: [matId, "moonstone_shard"], gold: Math.round(baseGold * 0.95) }
                  },
                  {
                    t: "Read the firm reed-tufts along the dry ridge to skirt the mire cleanly.",
                    badge: `Survival DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Survival", dc, pass: 4, fail: 2,
                      passMsg: "You pick a dry deer-track around the glowing bog and gather rare wild materials untouched!",
                      failMsg: "Cold mire sucks at your boots as the whispering lights swoop down!"
                    },
                    onPass: { items: [matId, altMatId] }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Lantern-Wisp Swarm",
                text: `Crackling with chill blue static, the Lantern-Wisp Swarm spirals around your shoulders with piercing whispers!`,
                enemy: {
                  name: "Lantern-Wisp Swarm",
                  desc: "Hungry mire-lights feeding on lost wanderers' warmth.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.1),
                  items: [matId, "moonstone_shard"], flee: 4
                },
                choices: [
                  { t: "Gather the luminous offerings resting along the sunken causeway.", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Causeway Offerings",
                text: `With the pale wisps extinguished, you recover dry ${altMatName}, a shimmering Moonstone Shard, and silver coins wedged between the mossy stones.`,
                onEnter: { items: [altMatId, "moonstone_shard"], gold: Math.round(baseGold * 0.65) },
                ending: { type: "true", title: "Banished the Bog-Lanterns", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.65), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Firm Ground Beyond the Mire",
                text: `Leaving the blue lights bobbing harmlessly behind you, you tuck away fresh ${matName} and rejoin the solid trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Bypassed the Bog-Lanterns", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 45. The Collapsed Quarry Lift (Shale-Draker / Athletics / Stealth)
        () => {
          const foeHp = Math.round(18 + lv * 7.5);
          const foeAc = Math.min(17, 12 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.85);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Collapsed Quarry Lift`,
            subtitle: "Silver-Vein Pit & Shale-Draker",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Creaking Timber Crane",
                safeRetreat: true,
                text: `At the rim of an overgrown stone quarry in ${zone.name}, a mossy timber crane dangles an iron-banded miner's chest halfway up a rusted chain. Down on the slate shelf below coils a slate-scaled Burrowing Shale-Draker, hissing softly over the glinting ore!`,
                choices: [
                  {
                    t: "Drop onto the quarry shelf and slay the Burrowing Shale-Draker!",
                    to: 2
                  },
                  {
                    t: "Heave the rusted crane-winch rapidly to hoist the chest clear before it leaps!",
                    badge: `Might / Athletics DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                      passMsg: "With a booming rattle of iron links, you swing the miner's chest safely onto the upper rim!",
                      failMsg: "The rusted ratchet slips with a shriek—drawing the Shale-Draker bounding up the slope!"
                    },
                    onPass: { items: [matId, "alchemical_oil"], gold: Math.round(baseGold * 1.05) }
                  },
                  {
                    t: "Creep along the shaded shale ledge to pluck loose ore without rousing the beast.",
                    badge: `Stealth DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 4, fail: 2,
                      passMsg: "You slip silently along the upper rim and fill your pouch with gleaming frontier materials!",
                      failMsg: "Loose slate clatters into the pit—the Shale-Draker whips around with bared fangs!"
                    },
                    onPass: { items: [matId, altMatId] }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Burrowing Shale-Draker",
                text: `Razor-edged slate scales scrape against the quarry wall as the Burrowing Shale-Draker lunges forward in a cloud of stone dust!`,
                enemy: {
                  name: "Burrowing Shale-Draker",
                  desc: "Armored subterranean lizard guarding a silver-vein quarry pit.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.15),
                  items: [matId, altMatId], flee: 4
                },
                choices: [
                  { t: "Crack open the hoisted iron-banded miner's chest!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "The Quarryman's Chest",
                text: `Inside the weathered miner's chest wait refined ${altMatName}, a flask of Alchemical Oil, and a heavy leather sack of frontier pay-silver.`,
                onEnter: { items: [altMatId, "alchemical_oil"], gold: Math.round(baseGold * 0.7) },
                ending: { type: "true", title: "Claimed the Collapsed Quarry Lift", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.7), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Slate Ridge Escape",
                text: `Tucking fresh ${matName} into your pack, you step quietly back from the quarry rim onto the open trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Skirted the Quarry Lift", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 46. The Sunken Boundary Stone (Rune-Woven Gargoyle / Arcana / Perception)
        () => {
          const foeHp = Math.round(18 + lv * 7.5);
          const foeAc = Math.min(17, 12 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.85);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Sunken Boundary Stone`,
            subtitle: "Ancient Monolith & Stone Watcher",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Humming Monolith",
                safeRetreat: true,
                text: `Half-sunk in a mossy ditch beside ${zone.name} leans an ancient boundary monolith etched with faded gold wards. Crouched motionless atop its lichen-crusted cap, a cracked Rune-Woven Gargoyle turns glowing amber eyes toward you as your boots crunch on the gravel!`,
                choices: [
                  {
                    t: "Draw steel and shatter the Rune-Woven Gargoyle!",
                    to: 2
                  },
                  {
                    t: "Speak the old borderland traveler's greeting to pacify the monolith's ward.",
                    badge: `Arcana DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 3, fail: 2,
                      passMsg: "The gargoyle's amber eyes dim politely, revealing an ancient offering niche beneath the stone!",
                      failMsg: "The stone wings snap wide with a grinding roar as the gargoyle swoops down!"
                    },
                    onPass: { items: [matId, "moonstone_shard"], gold: Math.round(baseGold * 0.95) }
                  },
                  {
                    t: "Spot a loose boundary tile along the ditch edge and slip past its sightline.",
                    badge: `Perception DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Perception", dc, pass: 4, fail: 2,
                      passMsg: "Staying in its stony blind spot, you pry loose hidden frontier supplies and slip quietly away!",
                      failMsg: "Gravel tumbles into the ditch—the gargoyle leaps off the monolith with outstretched claws!"
                    },
                    onPass: { items: [matId, altMatId] }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Rune-Woven Gargoyle",
                text: `Grinding stone claws tear up turf and moss as the Rune-Woven Gargoyle dives across the clearing!`,
                enemy: {
                  name: "Rune-Woven Gargoyle",
                  desc: "Weathered frontier boundary sentinel animated by ancient wards.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.15),
                  items: [matId, "moonstone_shard"], flee: 4
                },
                choices: [
                  { t: "Search the mossy offering niche beneath the monolith!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Monolith Offering Niche",
                text: `Inside the dry stone hollow rest preserved ${altMatName}, a gleaming Moonstone Shard, and antique border-silver left by long-vanished travelers.`,
                onEnter: { items: [altMatId, "moonstone_shard"], gold: Math.round(baseGold * 0.65) },
                ending: { type: "true", title: "Mastered the Boundary Stone", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.65), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Silent Stone Trail",
                text: `Leaving the watching monolith behind in the trees, you stow fresh ${matName} and regain the main path.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Skirted the Boundary Stone", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 47. The Poacher's Snare Clearing (Borderland Poachers / Detect Traps / Herbalism)
        () => {
          const foeHp = Math.round(16 + lv * 7);
          const foeAc = Math.min(16, 11 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.85);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.85));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Poacher's Snare Clearing`,
            subtitle: "Trapped Silver-Horned Stag",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Iron Snares in the Bracken",
                safeRetreat: true,
                text: `In a sun-dappled clearing off ${zone.name}, a proud Silver-Horned Stag strains against a spiked iron foot-snare while two grinning Borderland Poachers step out of the bracken with cocked crossbows!`,
                choices: [
                  {
                    t: "Step between the stag and the poachers with weapon drawn!",
                    to: 2
                  },
                  {
                    t: "Spring the iron foot-snare cleanly so the startled stag charges through their line!",
                    badge: `Detect Traps DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Detect Traps", dc, pass: 3, fail: 2,
                      passMsg: "The jaws pop open—the freed stag bolts straight through the startled poachers, scattering their packs!",
                      failMsg: "The rusted latch sticks as the poachers loose their crossbows!"
                    },
                    onPass: { items: [matId, "healing_potion"], gold: Math.round(baseGold * 0.95) }
                  },
                  {
                    t: "Soothe the stag with wild clover and slip around the clearing using Herbalism.",
                    badge: `Herbalism DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 4, fail: 2,
                      passMsg: "Calmed by your herbs, the stag slips its leather tether and bounds away while you gather fresh wild flora!",
                      failMsg: "Branches crack underfoot—the poachers whirl and aim straight at you!"
                    },
                    onPass: { items: [matId, altMatId] }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Borderland Poachers",
                text: `Cursing at your interference, the Borderland Poachers dart behind mossy stumps with short-swords and iron-tipped bolts!`,
                enemy: {
                  name: "Borderland Poachers",
                  desc: "Ruthless illegal trappers hunting sacred frontier game.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.15),
                  items: [matId, "torch"], flee: 4
                },
                choices: [
                  { t: "Free the Silver-Horned Stag and inspect the poachers' camp sack.", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "The Stag's Gratitude",
                text: `Freed from the iron snare, the Silver-Horned Stag bows its gleaming antlers once before vanishing into the trees. In the poachers' dropped pack you find ${altMatName}, a Healing Potion, and ill-gotten silver.`,
                onEnter: { items: [altMatId, "healing_potion"], gold: Math.round(baseGold * 0.65) },
                ending: { type: "true", title: "Saved the Silver-Horned Stag", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.65), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Bracken Path",
                text: `With the stag safely away and fresh ${matName} tucked in your satchel, you slip smoothly back onto the main road.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Freed the Snared Stag", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 48. The Wind-Carved Dolmen (Bone-Hound Pack / Athletics / Lockpicking)
        () => {
          const foeHp = Math.round(17 + lv * 7.5);
          const foeAc = Math.min(16, 11 + Math.floor(lv / 2));
          const foeAtk = 3 + Math.floor(lv * 0.85);
          const foeDmg = Math.max(4, Math.round(3 + lv * 0.85));
          return {
            id: "_wilderness_encounter",
            title: `${zone.icon} ${zone.name} — Wind-Carved Dolmen`,
            subtitle: "Standing Stones & Bone-Hounds",
            difficulty: "Combat",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Beneath the Grey Megaliths",
                safeRetreat: true,
                text: `Three leaning grey megaliths form a wind-carved dolmen overlooking ${zone.name}, sheltering a brass-bound traveler's coffer beneath the cap-stone. Rattling jaws snap in the shadows—a pack of Moorland Bone-Hounds guards the ancient stones!`,
                choices: [
                  {
                    t: "Charge beneath the megaliths and scatter the Moorland Bone-Hounds!",
                    to: 2
                  },
                  {
                    t: "Vault onto the cap-stone and shove a loose shale-slab down to break their pack!",
                    badge: `Might / Athletics DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                      passMsg: "The crashing shale-slab scatters the bone-hounds in rattling shards, leaving the coffer clear!",
                      failMsg: "You slip on wet lichen—the bone-hounds lunge up the slope with hollow snarls!"
                    },
                    onPass: { items: [matId, "alchemical_oil"], gold: Math.round(baseGold * 1.0) }
                  },
                  {
                    t: "Creep behind the leeward stone and pick the brass traveler's coffer cleanly.",
                    badge: `Lockpicking DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 4, fail: 2,
                      passMsg: "The corroded lock clicks softly open—you lift fresh supplies and slip away unheard!",
                      failMsg: "Your tension-wrench pings against the brass—the bone-hounds whirl with glowing sockets!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 0.7) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Moorland Bone-Hound Pack",
                text: `Bleached ribs clatter across the heather as the Moorland Bone-Hounds circle and snap with cold spectral jaws!`,
                enemy: {
                  name: "Moorland Bone-Hound Pack",
                  desc: "Relentless skeletal hounds bound to an ancient standing-stone cairn.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg, undead: true,
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.1),
                  items: [matId, "alchemical_oil"], flee: 4
                },
                choices: [
                  { t: "Open the brass-bound traveler's coffer beneath the dolmen!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Dolmen Shelter Coffer",
                text: `Inside the dry brass coffer rest neatly wrapped ${altMatName}, a flask of Alchemical Oil, and old frontier silver untouched by the rain.`,
                onEnter: { items: [altMatId, "alchemical_oil"], gold: Math.round(baseGold * 0.65) },
                ending: { type: "true", title: "Cleared the Wind-Carved Dolmen", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.65), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Wind-Swept Ridge",
                text: `Leaving the leaning megaliths behind in the heather, you pocket fresh ${matName} and continue along the trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Looted the Wind-Carved Dolmen", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 49. The Hollowed Elm Apiary (Thornwood Wilds)
        () => {
          const foeHp = Math.max(12, Math.round(13 + lv * 3.8));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.85));
          return {
            id: "_wilderness_encounter",
            title: "The Hollowed Elm Apiary",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Golden Comb in the Split Trunk",
                safeRetreat: true,
                text: `A lightning-split elm towers over a mossy glade in ${zone.name}, its hollow heart packed with dripping golden wild-comb and a tangled hunter's satchel. A deep, vibrating hum rises from the bark—fist-sized Amber-Wasps swarm out to defend their hive!`,
                choices: [
                  { t: "Swat through the buzzing cloud and clear the Amber-Wasp Swarm!", to: 2 },
                  {
                    t: "Smudge dried sage and damp moss beneath the trunk to lull the hive cleanly.",
                    badge: `Herbalism / Survival DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 3, fail: 2,
                      passMsg: "Cool aromatic smoke drifts up the hollow—the Amber-Wasps settle drowsily as you harvest the comb!",
                      failMsg: "A sudden gust scatters the smoke—the furious swarm darts straight for your face!"
                    },
                    onPass: { items: [matId, "health_potion"], gold: Math.round(baseGold * 0.9) }
                  },
                  {
                    t: "Hook the fallen hunter's satchel from the roots with a quiet branch and slip away.",
                    badge: `Stealth / Agility DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 4, fail: 2,
                      passMsg: "You snag the leather strap without jarring a single comb and melt back into the ferns!",
                      failMsg: "Dry bark snaps loudly—dozens of golden stingers erupt from the split elm!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 0.65) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Thornwood Amber-Wasps",
                text: `Translucent wings blur in the dappled light as the Thornwood Amber-Wasps dive in stinging arcs around the hollowed elm!`,
                enemy: {
                  name: "Thornwood Amber-Wasps",
                  desc: "Fierce woodland giant wasps defending a rich golden hive.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  resist: ["poison"], vuln: ["fire"],
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 1.0),
                  items: [matId, "health_potion"], flee: 4
                },
                choices: [
                  { t: "Harvest the golden wild-comb and recover the hunter's satchel!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Bounty of the Hollow Elm",
                text: `Inside the quiet trunk you gather pure restorative honey-comb, fresh ${altMatName}, and a forgotten silver coin-pouch tucked inside the hunter's satchel.`,
                onEnter: { healHp: 8, items: [altMatId, "health_potion"], gold: Math.round(baseGold * 0.6) },
                ending: { type: "true", title: "Harvested the Hollowed Elm", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.6), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Quiet Ferns",
                text: `Leaving the humming elm behind, you stow the recovered ${matName} and press deeper into the wilds.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Outwitted the Elm Hive", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 50. The Barnacle-Encrusted Bell Buoy (Saltfang Coast & Cliffs)
        () => {
          const foeHp = Math.max(12, Math.round(14 + lv * 4.0));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: "The Barnacle-Encrusted Bell Buoy",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Toll of the Low Tide",
                safeRetreat: true,
                text: `Wedged between wet basalt boulders along ${zone.name} lies a cast-bronze harbor bell buoy, its iron cage tangled with drifting chests and kelp. Webbed silhouettes hunch behind the rim—Saltfang Tide-Skulkers prying open a smuggler's strongbox!`,
                choices: [
                  { t: "Rush the tide-pools and drive off the Saltfang Tide-Skulkers!", to: 2 },
                  {
                    t: "Swing a heavy driftwood spar straight into the bronze bell to deafen and scatter them!",
                    badge: `Might / Athletics DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                      passMsg: "A thunderous bronze gong shakes the cove—the Tide-Skulkers dive blindly back into the surf!",
                      failMsg: "Wet kelp twists beneath your boot—the skulkers hiss and leap across the rocks with hooked gaffs!"
                    },
                    onPass: { items: [matId, "alchemical_oil"], gold: Math.round(baseGold * 1.05) }
                  },
                  {
                    t: "Circle the outer reef and crack the washed-up strongbox while they argue over trinkets.",
                    badge: `Lockpicking / Perception DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 4, fail: 2,
                      passMsg: "The salt-caked clasp pops cleanly—you slip away with dry contraband before the tide turns!",
                      failMsg: "The rusted hinge screeches—every webbed head snaps toward your hiding rock!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 0.75) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Saltfang Tide-Skulkers",
                text: `Salt spray flies across the slick boulders as the Saltfang Tide-Skulkers lunge with barnacle-crusted gaffs and barbed nets!`,
                enemy: {
                  name: "Saltfang Tide-Skulkers",
                  desc: "Amphibious coastal scavengers armed with rusted salvage gaffs.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  resist: ["cold"], vuln: ["lightning"],
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.1),
                  items: [matId, "alchemical_oil"], flee: 4
                },
                choices: [
                  { t: "Claim the smuggler's strongbox trapped inside the bronze bell-cage!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Salvage of the Bell Buoy",
                text: `Inside the tar-sealed strongbox rest dry ${altMatName}, a sealed bottle of Alchemical Oil, and stamped harbor silver.`,
                onEnter: { items: [altMatId, "alchemical_oil"], gold: Math.round(baseGold * 0.65) },
                ending: { type: "true", title: "Cleared the Bell Buoy Cove", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.65), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Rising Surf",
                text: `With the bell tolling softly behind you in the incoming tide, you pocket fresh ${matName} and climb back to the cliff trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Salvaged the Bell Buoy", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 51. The Sunken Charcoal Kiln (Old Abbey Moorlands)
        () => {
          const foeHp = Math.max(12, Math.round(14 + lv * 3.9));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: "The Sunken Charcoal Kiln",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Embers Beneath the Turf",
                safeRetreat: true,
                text: `Half-buried in the peat-moss of ${zone.name} sits an old abbey charcoal kiln, pale blue witch-fire flickering through its collapsed brick flue. Swirling cinders rise into gaunt, crackling shapes—Ash-Bound Wisp Stalkers guarding a blackened reliquary tin!`,
                choices: [
                  { t: "Step through the soot-ring and extinguish the Ash-Bound Wisp Stalkers!", to: 2 },
                  {
                    t: "Trace a grounding counter-sigil in the peat to bind the stray witch-fire cleanly.",
                    badge: `Arcana / Spirit DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 3, fail: 2,
                      passMsg: "Your rune drinks the stray embers dry—the wisp stalkers collapse into harmless grey ash!",
                      failMsg: "Blue sparks snap back off the kiln bricks as the angry spirits surge outward!"
                    },
                    onPass: { items: [matId, "torch"], gold: Math.round(baseGold * 1.0) }
                  },
                  {
                    t: "Reach through the rear draft-vent to hook the blackened reliquary tin unseen.",
                    badge: `Stealth / Detect Traps DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 4, fail: 2,
                      passMsg: "You slide the cool iron tin out of the soot without waking the flickering wisps!",
                      failMsg: "A brick tumbles into the firebox—blue flames roar out through the vent!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 0.7) }
                  }
                ]
              },
              2: {
                zone: zone.name,
                title: "Ash-Bound Wisp Stalkers",
                text: `Cinder-cloaked spirits drift silently out of the ruined kiln, hurling icy-blue bolts of ghostly ember-fire!`,
                enemy: {
                  name: "Ash-Bound Wisp Stalkers",
                  desc: "Restless ember-spirits haunting a collapsed moorland charcoal kiln.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg, undead: true,
                  resist: ["necrotic", "fire"], vuln: ["radiant", "cold"],
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.05),
                  items: [matId, "torch"], flee: 4
                },
                choices: [
                  { t: "Pull the blackened reliquary tin from the cooled kiln floor!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Reliquary of the Kiln",
                text: `Inside the soot-sealed tin rest preserved ${altMatName}, a bundle of Pitch Torches, and ancient abbey silver coins.`,
                onEnter: { items: [altMatId, "torch"], gold: Math.round(baseGold * 0.65) },
                ending: { type: "true", title: "Cleansed the Sunken Kiln", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.65), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Peat-Smoke Trail",
                text: `Leaving the dim blue flue behind in the moorland mist, you pack fresh ${matName} and press on.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Salvaged the Sunken Kiln", xp: Math.round(baseXp * 1.05), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 52. Elite Bounty: Grimjaw the Iron-Tusked (Frontier Elite Bounty)
        () => {
          const foeHp = Math.max(22, Math.round(24 + lv * 5.2));
          const foeAc = Math.min(19, 11 + Math.floor(lv / 2));
          const foeAtk = Math.min(13, 4 + Math.floor(lv * 0.7));
          const foeDmg = Math.max(4, Math.round(4 + lv * 1.1));
          const bountyLoot = rollRandomLoot(["weapon", "armor", "accessory"], 1, lv >= 7 ? "very_rare" : "rare");
          return {
            id: "_wilderness_encounter",
            title: "Elite Bounty: Grimjaw the Iron-Tusked",
            subtitle: `${zone.name} • Elite Bounty Contract`,
            difficulty: "Hard",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "The Iron-Shod War-Boar",
                safeRetreat: true,
                text: `Splintered shields and a ragged Oakhaven bounty-bill nailed to a pine mark the hunting ground of Grimjaw the Iron-Tusked—a scarred, iron-plated dire war-boar notorious for wrecking frontier supply wagons across ${zone.name}. Snorting plumes of white steam, the massive beast paws the dirt just ahead!`,
                choices: [
                  { t: "Draw steel and challenge Grimjaw the Iron-Tusked head-on for his bounty!", to: 2 },
                  {
                    t: "Rig a taut timber-snare and scatter pitch-soaked kindling across his charge lane first.",
                    badge: `Survival / Detect Traps DC ${dc + 1}`,
                    check: {
                      stat: "agility", skill: "Survival", dc: dc + 1, pass: 2, fail: 2,
                      passMsg: "Grimjaw's opening charge tangles in your snare and ignites the pitch—cracking his iron barding!",
                      failMsg: "A twig snaps underfoot—Grimjaw wheels around with a furious squeal and charges!"
                    },
                    onPass: { cw: "BOUNTY_SNARED" }
                  },
                  { t: "Give the iron-plated war-boar a wide berth and skirt the ridge quietly.", to: 4 }
                ]
              },
              2: {
                zone: zone.name,
                title: "Grimjaw the Iron-Tusked",
                text: `Lowering twin iron-sheathed tusks, Grimjaw the Iron-Tusked barrels across the clearing like an armored battering ram!`,
                enemy: {
                  name: "Grimjaw the Iron-Tusked",
                  desc: "A notorious frontier Elite Bounty—an iron-barded dire war-boar with razor tusks.",
                  isBoss: true, hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  abilities: ["cleave", "shield_wall"],
                  resist: ["poison"], vuln: ["fire"],
                  weakCw: ["BOUNTY_SNARED"],
                  xp: Math.round(baseXp * 2.0), gold: Math.round(baseGold * 1.8),
                  items: [...bountyLoot, matId], flee: 4
                },
                choices: [
                  { t: "Claim Grimjaw's iron-shod tusk as proof of the bounty and search his smashed wagon-hoard!", to: 3 }
                ]
              },
              3: {
                zone: zone.name,
                title: "Elite Bounty Claimed",
                text: `With Grimjaw felled, you recover an intact frontier lockbox from the splintered merchant crates—packed with silver bounty-marks, ${altMatName}, and a prized relic!`,
                onEnter: { items: [altMatId, "health_potion"], gold: Math.round(baseGold * 1.25) },
                ending: { type: "true", title: "Claimed Grimjaw's Bounty", xp: Math.round(baseXp * 1.9), gold: Math.round(baseGold * 1.25), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Cautious Detour",
                text: `You leave the iron-plated beast to its torn clearing, gathering loose ${matName} along the outer ridge before continuing your trek.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Bypassed Grimjaw's Clearing", xp: Math.round(baseXp * 0.75), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 53. The Moss-Bound Milestone (Thornwood Wilds)
        () => {
          const foeHp = Math.max(14, Math.round(14 + lv * 3.8));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: "The Moss-Bound Milestone",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Antlers in the Ferns",
                safeRetreat: true,
                text: `Beside an overgrown fork in ${zone.name} stands a moss-bound stone milestone etched with ancient forest sigils. Silver coins glint in its carved offering bowl—watched over by a pair of sharp-horned Briar-Stag Hatchlings pawing the damp ferns!`,
                choices: [
                  { t: "Drive the Briar-Stag Hatchlings back into the pines and claim the offering cache!", to: 2 },
                  {
                    t: "Lay fresh wild herbs beside the milestone and bow in the old woodland manner.",
                    badge: `Herbalism / Persuasion DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Herbalism", dc, pass: 3, fail: 2,
                      passMsg: "The young briar-stags lower their thorny crowns and nudge a dew-silvered pouch toward your boots!",
                      failMsg: "You snap a dry twig—both briar-stags snort and lower their thorn-antlers to charge!"
                    },
                    onPass: { items: [matId, "health_potion"], gold: Math.round(baseGold * 0.9) }
                  },
                  { t: "Leave the old milestone undisturbed and follow the outer fern trail.", to: 4 }
                ]
              },
              2: {
                zone: zone.name,
                title: "Briar-Stag Hatchlings",
                text: `Vines whip through the underbrush as the Briar-Stag Hatchlings bound across the mossy clearing!`,
                enemy: {
                  name: "Briar-Stag Hatchlings",
                  desc: "Thorn-crowned woodland beasts guarding an ancient frontier milestone.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  resist: ["poison"], vuln: ["fire"],
                  xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.95),
                  items: [matId, "health_potion"], flee: 4
                },
                choices: [{ t: "Inspect the carved offering bowl at the base of the milestone!", to: 3 }]
              },
              3: {
                zone: zone.name,
                title: "Milestone Offerings",
                text: `Inside the stone hollow rest weathered traveler silver, ${altMatName}, and a sweet draught of woodland sap (+10 HP).`,
                onEnter: { healHp: 10, items: [altMatId], gold: Math.round(baseGold * 0.65) },
                ending: { type: "true", title: "Honored the Moss-Bound Milestone", xp: Math.round(baseXp * 1.3), gold: Math.round(baseGold * 0.65), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Fern-Lined Path",
                text: `You gather stray ${matName} along the mossy verge and press deeper into the frontier.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Passed the Old Milestone", xp: Math.round(baseXp * 0.85), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 54. The Salt-Crusted Signal Lantern (Saltfang Coast & Cliffs)
        () => {
          const foeHp = Math.max(14, Math.round(14 + lv * 3.9));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: "The Salt-Crusted Signal Lantern",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Wings Over the Headland",
                safeRetreat: true,
                text: `A salt-crusted brass storm-lantern swings wildly from a crooked driftwood post overlooking ${zone.name}, a waterproof mariner's oilskin lashed to its iron chain. Overhead, shrieking Tide-Mist Harpies circle the headland cliffs!`,
                choices: [
                  { t: "Brace on the wind-swept rock and bring down the circling Tide-Mist Harpies!", to: 2 },
                  {
                    t: "Dash in beneath a gust of sea-spray to cut the oilskin satchel free unseen.",
                    badge: `Stealth / Athletics DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Stealth", dc, pass: 3, fail: 2,
                      passMsg: "One clean slash severs the salt-stiff cord—you duck under the ledge before the harpies spot you!",
                      failMsg: "The brass lantern clangs loudly against the post—shrieking harpies dive straight at you!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 0.95) }
                  },
                  { t: "Keep low behind the coastal boulders and let the harpies have the headland.", to: 4 }
                ]
              },
              2: {
                zone: zone.name,
                title: "Tide-Mist Harpies",
                text: `Salt-matted wings snap in the gale as the Tide-Mist Harpies rake across the rocks with hooked talons!`,
                enemy: {
                  name: "Tide-Mist Harpies",
                  desc: "Fierce sea-cliff scavengers nesting near coastal beacon posts.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  vuln: ["lightning"],
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.0),
                  items: [matId, "torch"], flee: 4
                },
                choices: [{ t: "Untie the waterproof mariner's oilskin from the lantern chain!", to: 3 }]
              },
              3: {
                zone: zone.name,
                title: "Mariner's Oilskin Satchel",
                text: `Inside the tarred oilskin you find trade-silver from coastal cutters, ${altMatName}, and a spare Pitch Torch.`,
                onEnter: { items: [altMatId, "torch"], gold: Math.round(baseGold * 0.7) },
                ending: { type: "true", title: "Secured the Signal Lantern", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.7), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Windward Ledge",
                text: `You pocket loose ${matName} from the sheltered lee of the boulders and continue down the trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Skirted the Signal Post", xp: Math.round(baseXp * 0.85), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 55. The Sunken Ossuary Cart (Old Abbey Moorlands)
        () => {
          const foeHp = Math.max(15, Math.round(15 + lv * 4.0));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.95));
          return {
            id: "_wilderness_encounter",
            title: "The Sunken Ossuary Cart",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Relics in the Peat",
                safeRetreat: true,
                text: `Half-swallowed by dark heather-peat along ${zone.name} lies an overturned abbey relic-cart, its iron-banded wheels snapped. Pale, mud-caked Peat-Risen Ghoul-Scavengers claw greedily at a sealed silver censer-chest wedged beneath the axle!`,
                choices: [
                  { t: "Charge into the peat hollow and cut down the Peat-Risen Ghoul-Scavengers!", to: 2 },
                  {
                    t: "Invoke a sharp warding sigil over the overturned cart to turn the undead back into the mist.",
                    badge: `Arcana / Spirit DC ${dc}`,
                    check: {
                      stat: "spirit", skill: "Arcana", dc, pass: 3, fail: 2,
                      passMsg: "Golden sparks ripple across the peat—the hissing scavengers recoil and flee into the fog!",
                      failMsg: "The damp moor-mist dulls your ward as the hungry ghouls lunge through the heather!"
                    },
                    onPass: { items: [matId, "health_potion"], gold: Math.round(baseGold * 1.0) }
                  },
                  { t: "Circle wide around the sinking cart and leave the peat hollow behind.", to: 4 }
                ]
              },
              2: {
                zone: zone.name,
                title: "Peat-Risen Ghoul-Scavengers",
                text: `Dripping black bog-mud, the Peat-Risen Ghoul-Scavengers scramble over the broken cart wheels with snapping claws!`,
                enemy: {
                  name: "Peat-Risen Ghoul-Scavengers",
                  desc: "Ravenous moorland undead picking through a sunken abbey relic-cart.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg, undead: true,
                  resist: ["necrotic"], vuln: ["radiant"],
                  xp: Math.round(baseXp * 1.4), gold: Math.round(baseGold * 1.05),
                  items: [matId, "health_potion"], flee: 4
                },
                choices: [{ t: "Wrench the silver censer-chest free from beneath the broken axle!", to: 3 }]
              },
              3: {
                zone: zone.name,
                title: "Abbey Censer-Chest",
                text: `Inside the unbroken iron clasp gleam tarnished abbey silver pieces, ${altMatName}, and a corked Health Potion.`,
                onEnter: { items: [altMatId, "health_potion"], gold: Math.round(baseGold * 0.7) },
                ending: { type: "true", title: "Recovered the Ossuary Cart", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.7), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Heather Ridge",
                text: `You gather fresh ${matName} along the dry stones above the bog and continue on your way.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Bypassed the Peat Hollow", xp: Math.round(baseXp * 0.85), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 56. The Root-Bound Wagon Axle (Thornwood Wilds)
        () => {
          const foeHp = Math.max(14, Math.round(14 + lv * 3.9));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.9));
          return {
            id: "_wilderness_encounter",
            title: "The Root-Bound Wagon Axle",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Snared in the Briar-Ruts",
                safeRetreat: true,
                text: `An abandoned timber-hauler's wagon sits tilted in a muddy rut along ${zone.name}, thick iron-briar roots coiled tight around its spoked wheels. Snorting loudly from the fern-hollow beside the spilled crates, two bristling Bramble-Back Boars guard the scattered cargo!`,
                choices: [
                  { t: "Step into the ruts and drive the Bramble-Back Boars off the spilled wagon!", to: 2 },
                  {
                    t: "Heave the cracked tailgate free and hook the driver's strongbox before the boars charge.",
                    badge: `Athletics / Survival DC ${dc}`,
                    check: {
                      stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                      passMsg: "One clean heave wrenches the oak strongbox loose as you vault safely onto the high bank!",
                      failMsg: "Splintering wood snaps loud—both Bramble-Back Boars lower their tusks and charge!"
                    },
                    onPass: { items: [matId, "health_potion"], gold: Math.round(baseGold * 0.95) }
                  },
                  { t: "Skirt the muddy rut along the dry pine roots and leave the boars to their salvage.", to: 4 }
                ]
              },
              2: {
                zone: zone.name,
                title: "Bramble-Back Boars",
                text: `Thorn-matted hides bristling, the Bramble-Back Boars plow through the mud with flashing tusks!`,
                enemy: {
                  name: "Bramble-Back Boars",
                  desc: "Fierce woodland tuskers nesting beside a wrecked timber wagon.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  resist: ["poison"], vuln: ["fire"],
                  xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 1.0),
                  items: [matId, "health_potion"], flee: 4
                },
                choices: [{ t: "Pry open the timber-hauler's oak strongbox beneath the seat!", to: 3 }]
              },
              3: {
                zone: zone.name,
                title: "Wagoner's Strongbox",
                text: `Inside the dry iron-lined box rest frontier toll-silver, ${altMatName}, and a spare Health Potion.`,
                onEnter: { items: [altMatId, "health_potion"], gold: Math.round(baseGold * 0.7) },
                ending: { type: "true", title: "Salvaged the Root-Bound Wagon", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.7), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "High Pine Bank",
                text: `You pocket stray ${matName} along the pine bank and continue down the trail.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Bypassed the Mired Wagon", xp: Math.round(baseXp * 0.85), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 57. The Barnacle-Locked Sea-Bell (Saltfang Coast & Cliffs)
        () => {
          const foeHp = Math.max(15, Math.round(15 + lv * 3.9));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.95));
          return {
            id: "_wilderness_encounter",
            title: "The Barnacle-Locked Sea-Bell",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Brass in the Tide-Stones",
                safeRetreat: true,
                text: `Wedged between wet basalt boulders along ${zone.name} lies a dented brass salvage diving-bell, its bronze hatch sealed by thick barnacles. Hissing from the foaming tide-crevice behind it, a pair of sleek Salt-Scale Snap-Drakes snap electrified jaws!`,
                choices: [
                  { t: "Stand firm on the wet stone and slay the Salt-Scale Snap-Drakes!", to: 2 },
                  {
                    t: "Slip behind the bell's lee side to pick the corroded bronze hatch quietly.",
                    badge: `Lockpicking / Perception DC ${dc}`,
                    check: {
                      stat: "agility", skill: "Lockpicking", dc, pass: 3, fail: 2,
                      passMsg: "The salt-caked latch gives without a sound—you scoop the diver's waterproof satchel clean!",
                      failMsg: "The heavy bronze hatch clangs against the rock—both Snap-Drakes lunge through the surf!"
                    },
                    onPass: { items: [matId, altMatId], gold: Math.round(baseGold * 1.0) }
                  },
                  { t: "Leave the slick surf-boulders behind and climb back onto the dry cliff road.", to: 4 }
                ]
              },
              2: {
                zone: zone.name,
                title: "Salt-Scale Snap-Drakes",
                text: `Sea-spray hisses off shimmering blue-grey scales as the Salt-Scale Snap-Drakes dart across the tidal rocks!`,
                enemy: {
                  name: "Salt-Scale Snap-Drakes",
                  desc: "Territorial coastal drakes hunting among tide-pool wreckage.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg,
                  resist: ["cold"], vuln: ["lightning"],
                  xp: Math.round(baseXp * 1.4), gold: Math.round(baseGold * 1.0),
                  items: [matId, "torch"], flee: 4
                },
                choices: [{ t: "Wrench open the barnacle-crusted hatch of the diving-bell!", to: 3 }]
              },
              3: {
                zone: zone.name,
                title: "Diver's Salvage Satchel",
                text: `Inside the dry leather pouch you recover minted coastal silver, ${altMatName}, and a Pitch Torch.`,
                onEnter: { items: [altMatId, "torch"], gold: Math.round(baseGold * 0.7) },
                ending: { type: "true", title: "Opened the Sea-Bell", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.7), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Basalt Ledge",
                text: `You gather fresh ${matName} from the spray-washed stones and press onward.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Passed the Sea-Bell", xp: Math.round(baseXp * 0.85), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        },
        // 58. The Cracked Watch-Cairn (Old Abbey Moorlands)
        () => {
          const foeHp = Math.max(15, Math.round(15 + lv * 4.0));
          const foeAc = Math.min(18, 10 + Math.floor(lv / 2));
          const foeAtk = Math.min(12, 3 + Math.floor(lv * 0.65));
          const foeDmg = Math.max(3, Math.round(3 + lv * 0.95));
          return {
            id: "_wilderness_encounter",
            title: "The Cracked Watch-Cairn",
            subtitle: `${zone.name} • Wild Encounter`,
            difficulty: lv >= 6 ? "Hard" : "Medium",
            recommendedLevel: lv,
            isRandomEncounter: true,
            totalPages: 4,
            pages: {
              1: {
                zone: zone.name,
                title: "Blue Sparks in the Heather",
                safeRetreat: true,
                text: `Frost has split an ancient boundary cairn beside ${zone.name}, leaking pale blue ley-sparks across a tarnished bronze reliquary-tube wedged inside. Low growls echo from the fog as two Cairn-Bound Barrow Hounds materialize around the stones!`,
                choices: [
                  { t: "Draw steel and scatter the Cairn-Bound Barrow Hounds back to dust!", to: 2 },
                  {
                    t: "Trace a soothing ley-seal across the split capstone to lay the hounds to rest.",
                    badge: `Arcana / Spirit DC ${dc}`,
                    check: {
                      stat: "arcana", skill: "Arcana", dc, pass: 3, fail: 2,
                      passMsg: "The blue sparks settle into a warm glow—the spectral hounds bow and dissolve into the mist!",
                      failMsg: "A crackle of cold shadow snaps back as the Barrow Hounds leap across the heather!"
                    },
                    onPass: { items: [matId, "health_potion"], gold: Math.round(baseGold * 1.0) }
                  },
                  { t: "Keep a respectful distance from the humming cairn and follow the fog-wrapped road.", to: 4 }
                ]
              },
              2: {
                zone: zone.name,
                title: "Cairn-Bound Barrow Hounds",
                text: `Pale blue fire trails from skeletal ribs as the Cairn-Bound Barrow Hounds lunge out of the moorland fog!`,
                enemy: {
                  name: "Cairn-Bound Barrow Hounds",
                  desc: "Spectral hounds bound to an ancient moorland boundary cairn.",
                  hp: foeHp, ac: foeAc, atk: foeAtk, dmg: foeDmg, undead: true,
                  resist: ["necrotic"], vuln: ["radiant"],
                  xp: Math.round(baseXp * 1.4), gold: Math.round(baseGold * 1.05),
                  items: [matId, "health_potion"], flee: 4
                },
                choices: [{ t: "Pull the tarnished bronze reliquary-tube from the cracked cairn!", to: 3 }]
              },
              3: {
                zone: zone.name,
                title: "Cairn Reliquary-Tube",
                text: `Inside the waxed bronze cylinder rest old abbey silver, ${altMatName}, and a calm pulse of ley-warmth (+10 MP).`,
                onEnter: { healMp: 10, items: [altMatId], gold: Math.round(baseGold * 0.7) },
                ending: { type: "true", title: "Quieted the Watch-Cairn", xp: Math.round(baseXp * 1.35), gold: Math.round(baseGold * 0.7), trophy: "" },
                choices: []
              },
              4: {
                zone: zone.name,
                title: "Misty Verge",
                text: `You collect loose ${matName} along the heather edge and continue down the road.`,
                onEnter: { item: matId },
                ending: { type: "true", title: "Skirted the Watch-Cairn", xp: Math.round(baseXp * 0.85), gold: 0, trophy: "" },
                choices: []
              }
            }
          };
        }
      ];

      // return encounterBuilders[ (marker for scripts/generate_voices.py)
      const pickedIdx = pickOutskirtsBuilderIndex(encounterBuilders.length, opts.usedIndices);
      const pickedEnc = encounterBuilders[pickedIdx]();
      pickedEnc._builderIdx = pickedIdx;
      if (opts.step && opts.total) {
        pickedEnc.subtitle = `Encounter ${opts.step} of ${opts.total} • ${pickedEnc.subtitle || "Wilderness Trail"}`;
      }
      return pickedEnc;
    }

    let pendingOutskirtsEncounters = {};

    function getPendingOutskirtsEncounters() {
      if (!state) return [];
      const curLv = Math.max(1, state.level || 1);
      return WILDERNESS_ZONES.map((z) => {
        const cached = pendingOutskirtsEncounters[z.id];
        if (!cached || cached.recommendedLevel !== curLv || cached.isQuestDiscoveryFinale) {
          pendingOutskirtsEncounters[z.id] = buildWildernessEncounter(z, { noQuest: true });
        }
        return pendingOutskirtsEncounters[z.id];
      });
    }

    function startWildernessExpedition(zone) {
      const curLv = Math.max(1, state.level || 1);
      const total = 3 + Math.floor(Math.random() * 4); // 3 to 6 encounters; last is a random quest not on the board
      const cached = pendingOutskirtsEncounters[zone.id];
      const enc = (cached && cached.recommendedLevel === curLv && !cached.isQuestDiscoveryFinale)
        ? cached
        : buildWildernessEncounter(zone, { noQuest: true });
      delete pendingOutskirtsEncounters[zone.id];
      enc.subtitle = `Encounter 1 of ${total} • ${(enc.subtitle || "Wilderness Trail").replace(/^Encounter \d+ of \d+ • /, "")}`;
      state.outskirtsExpedition = {
        zoneId: zone.id,
        step: 1,
        total,
        usedIndices: enc._builderIdx != null ? [enc._builderIdx] : []
      };
      ADVENTURES._wilderness_encounter = enc;
      addLog(`Set out on a ${total}-encounter expedition into ${zone.name}!`, "gold");
      startAdventure("_wilderness_encounter");
    }

    let outskirtsTransitioning = false;
    function runOutskirtsTransition(opts, onMidpoint) {
      const ov = document.getElementById("outskirts-transition-overlay");
      const ic = document.getElementById("outskirts-transition-icon");
      const ti = document.getElementById("outskirts-transition-title");
      const su = document.getElementById("outskirts-transition-sub");
      if (!ov) {
        if (typeof onMidpoint === "function") onMidpoint();
        return;
      }
      outskirtsTransitioning = true;
      if (ic) ic.textContent = opts?.icon || "⚔️";
      if (ti) ti.textContent = opts?.title || "Encounter Ahead";
      if (su) su.textContent = opts?.subtitle || "Stepping off the frontier path...";
      ov.classList.remove("hidden");
      requestAnimationFrame(() => {
        ov.classList.remove("opacity-0");
        ov.classList.add("opacity-100");
      });
      setTimeout(() => {
        try {
          if (typeof onMidpoint === "function") onMidpoint();
        } finally {
          setTimeout(() => {
            ov.classList.remove("opacity-100");
            ov.classList.add("opacity-0");
            setTimeout(() => {
              ov.classList.add("hidden");
              outskirtsTransitioning = false;
            }, 300);
          }, 180);
        }
      }, 520);
    }

    function launchOutskirtsQuestFinale(zone, exp) {
      if (exp) {
        exp.finaleLaunched = true;
        exp.step = exp.total;
      }

      // Prioritize a random Active Lead from the Hero's Journal (preferring leads matching this biome!)
      const activeLeads = getActiveBoardLeads();
      const wm = window.OAKHAVEN?.worldMap;
      const biomeLeads = wm
        ? activeLeads.filter(adv => wm.inferQuestBiome(adv) === zone.id)
        : [];
      const leadPool = biomeLeads.length > 0 ? biomeLeads : activeLeads;

      if (leadPool.length > 0) {
        const chosen = leadPool[Math.floor(Math.random() * leadPool.length)];
        const biomeInfo = wm?.BIOMES?.[zone.id];
        const cleanSub = cleanQuestSubtitle(chosen.subtitle);
        const enc = {
          id: "_wilderness_encounter",
          title: `Lead Uncovered: ${chosen.title}`,
          subtitle: `${biomeInfo ? `${biomeInfo.icon} ${biomeInfo.name}` : zone.name} • Journal Discovery`,
          difficulty: chosen.difficulty || "Adventure",
          recommendedLevel: chosen.recommendedLevel || state.level || 1,
          totalPages: 1,
          isQuestDiscoveryFinale: true,
          pages: {
            1: {
              zone: zone.name,
              title: chosen.title,
              text: `After pressing deep along the winding paths of ${zone.name}, the landmarks finally match the rumors recorded in your Hero Journal. ${chosen.summary || `A fresh trail opens before you — leading straight toward ${chosen.title}.`} (Recommended Level ${chosen.recommendedLevel || 1}+${cleanSub ? ` • ${cleanSub}` : ""})`,
              choices: [
                {
                  t: `⚔️ Embark on "${chosen.title}" Now →`,
                  startQuestDirect: chosen.id,
                  discoverySource: zone.name
                },
                {
                  t: "🏘️ Mark the Trail & Return to Oakhaven",
                  markQuestAndReturn: chosen.id,
                  discoverySource: zone.name
                }
              ]
            }
          }
        };
        ADVENTURES._wilderness_encounter = enc;
        addLog(`Your exploration of ${zone.name} uncovered the trail to "${chosen.title}" from your Hero Journal!`, "gold");
        runOutskirtsTransition(
          { icon: "🧭", title: "Journal Lead Uncovered!", subtitle: `${chosen.title} • ${zone.name}` },
          () => {
            window.OAKHAVEN.Interiors.active = false;
            startAdventure("_wilderness_encounter");
          }
        );
        return;
      }

      // Fallback when Hero Journal has no active leads: discover a brand-new frontier quest!
      const enc = buildWildernessEncounter(zone, {
        forceQuest: true,
        noQuest: false,
        usedIndices: exp?.usedIndices || [],
        step: exp?.total || 1,
        total: exp?.total || 1
      });
      ADVENTURES._wilderness_encounter = enc;
      addLog(`Your trail through ${zone.name} leads to a brand-new frontier quest!`, "gold");
      runOutskirtsTransition(
        { icon: "🧭", title: "Hidden Quest Discovered!", subtitle: `Exploring ${zone.name}...` },
        () => {
          window.OAKHAVEN.Interiors.active = false;
          startAdventure("_wilderness_encounter");
        }
      );
    }

    function advanceWildernessExpedition() {
      // 1. Returning from a ONE-TIME Tile-Assigned Scene Encounter:
      //    Return the hero right back to the EXACT same tile and (x, y) spot!
      if (state && state.outskirtsReturnSpot) {
        const spot = state.outskirtsReturnSpot;
        state.outskirtsReturnSpot = null;
        runOutskirtsTransition(
          { icon: "🗺️", title: "Returning to the Trail", subtitle: "Stepping back onto the frontier map..." },
          () => {
            enterTown("square", false, { keepTripChecks: true });
            if (window.OAKHAVEN?.Interiors?.enter(spot.mapId, { spawnPos: { x: spot.x, y: spot.y }, skipRandomRoll: !!spot.skipRandomRoll })) {
              updateMapHud();
              toast("✨ Returned to the exact spot where you explored that scene.", "info");
            }
          }
        );
        return;
      }

      const exp = state && state.outskirtsExpedition;
      if (!exp || exp.finaleLaunched) {
        if (state) state.outskirtsExpedition = null;
        return enterTown("outskirts", false);
      }
      const zone = WILDERNESS_ZONES.find(z => z.id === exp.zoneId) || WILDERNESS_ZONES[0];

      // New 3-Path Trail Map Mode: after an encounter, trigger Quest Discovery if 3-6 encounters OR 6 maps reached;
      // otherwise return the hero right onto the next Outskirts path map to keep exploring!
      if (exp.mode === "trail") {
        if ((exp.encountersDone || 0) >= (exp.encountersTarget || 4) || (exp.mapsVisited || 0) >= (exp.maxMaps || 6)) {
          return launchOutskirtsQuestFinale(zone, exp);
        }
        const resumeMapId = exp.currentMapId || "outskirts_thornwood_bridge";
        const resumeDir = exp.spawnDir || "south";
        enterTown("square", false, { keepTripChecks: true });
        if (window.OAKHAVEN?.Interiors?.enter(resumeMapId, { spawnDir: resumeDir })) {
          updateMapHud();
          toast(`🗺️ Back on the trail (${exp.mapsVisited}/${exp.maxMaps} Maps • ${exp.encountersDone}/${exp.encountersTarget} Enc.) — pick your next path!`, "info");
        }
        return;
      }

      if (exp.step >= exp.total) {
        if (state) state.outskirtsExpedition = null;
        return enterTown("outskirts", false);
      }
      exp.step += 1;
      const isFinal = exp.step >= exp.total;
      const enc = buildWildernessEncounter(zone, {
        forceQuest: isFinal,
        noQuest: !isFinal,
        usedIndices: exp.usedIndices,
        step: exp.step,
        total: exp.total
      });
      if (!isFinal && enc._builderIdx != null) {
        if (!Array.isArray(exp.usedIndices)) exp.usedIndices = [];
        exp.usedIndices.push(enc._builderIdx);
      }
      ADVENTURES._wilderness_encounter = enc;
      startAdventure("_wilderness_encounter");
    }

    function renderDistrictMarket(box) {
      const shop = SHOPS[currentShop];
      const shopGreeting = getShopkeeperGreeting(currentShop, shop);
      const isSingleStall = !!(focusedInteriorNpc && focusedInteriorNpc.action?.type === "market");
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 class="font-display text-xl font-bold text-amber-300">${isSingleStall ? shop.name : "Market District"}</h3>
          ${isSingleStall ? "" : `<div class="flex gap-1.5">
            ${["armory","apothecary","curios"].map(k => `<button data-shop="${k}" class="shop-tab px-3 py-1.5 rounded-lg text-xs font-semibold border ${currentShop===k?"bg-amber-900/50 border-amber-400 text-amber-200":"bg-stone-950 border-stone-800 text-stone-400"}">${SHOPS[k].name.split(" ")[0]}</button>`).join("")}
          </div>`}
        </div>
        <div class="p-3 rounded-xl bg-stone-950/70 border border-amber-700/30 mb-4 flex flex-wrap items-center justify-between gap-2">
          <div class="flex-1 min-w-[200px]">
            <div class="font-display text-sm font-bold text-amber-200">${shop.name} — <span class="text-stone-400 font-normal">${shop.npc}</span></div>
            <div class="text-xs text-stone-300 italic">${shopGreeting}</div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button id="btn-speak-shopkeeper" type="button" class="px-2.5 py-1.5 rounded-lg bg-stone-900 hover:bg-amber-950/80 border border-amber-700/40 text-xs text-amber-200 transition" title="Hear ${shop.npc} speak">🔊</button>
            ${currentShop==="armory" && !state.discoveredQuests.includes("karak_zul") ? `<button id="btn-shop-rumor" class="px-3 py-1.5 rounded-lg btn-gold text-xs">Ask about Dwarven Ore</button>` : ""}
            ${currentShop==="curios" && !state.discoveredQuests.includes("crimson_spire") ? `<button id="btn-shop-rumor" class="px-3 py-1.5 rounded-lg btn-gold text-xs">Ask about Arcane Towers</button>` : ""}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><h4 class="font-display text-xs uppercase text-emerald-400 mb-2">Buy Gear &amp; Supplies</h4><div id="mkt-buy" class="space-y-1.5 max-h-72 overflow-y-auto pr-1"></div></div>
          <div><h4 class="font-display text-xs uppercase text-amber-400 mb-2">Sell From Backpack</h4><div id="mkt-sell" class="space-y-1.5 max-h-72 overflow-y-auto pr-1"></div></div>
        </div>
      `;

      const speakShopBtn = box.querySelector("#btn-speak-shopkeeper");
      if (speakShopBtn) {
        speakShopBtn.onclick = () => window.OAKHAVEN_NARRATOR?.speakAs(currentShop, shopGreeting, { name: shop.npc, role: shop.name });
      }
      const shopVisitKey = `market:${currentShop}`;
      if (lastTownAutoSpokenKey !== shopVisitKey) {
        lastTownAutoSpokenKey = shopVisitKey;
        window.OAKHAVEN_NARRATOR?.speakAs(currentShop, shopGreeting, { name: shop.npc, role: shop.name, autoOnly: true });
      }

      box.querySelectorAll(".shop-tab").forEach(b => b.onclick = () => { currentShop = b.dataset.shop; renderDistrictMarket(box); });
      const rumorBtn = box.querySelector("#btn-shop-rumor");
      if (rumorBtn) {
        rumorBtn.onclick = () => {
          if (currentShop === "armory") discoverAdventure("karak_zul", "Master Smith Borin");
          if (currentShop === "curios") discoverAdventure("crimson_spire", "Arcanist Starweaver");
          renderDistrictMarket(box);
        };
      }

      const buyEl = box.querySelector("#mkt-buy");
      shop.stock.forEach(entry => {
        const it = ITEMS_DB[entry.id];
        const effPrice = getEffectiveShopBuyPrice(entry.price, entry.id);
        const ok = getTownGold() >= effPrice && state.backpack.length < 12;
        const r = document.createElement("div");
        r.className = "flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-950 border border-stone-800 text-xs";
        r.innerHTML = `<div><div data-item-name class="font-bold text-amber-200 inline-block">${it.name}</div><div class="text-[10px] text-stone-400">${it.desc}</div></div>
          <button class="px-2.5 py-1 rounded-lg font-bold shrink-0 ${ok?"btn-gold":"bg-stone-800 text-stone-500"}" ${ok?"":"disabled"}>${effPrice} GP${effPrice < entry.price ? " 🗣️" : ""}</button>`;
        r.querySelector("button").onclick = () => {
          if (getTownGold() < effPrice) return toast("Not enough gold!", "bad");
          if (!addToPack(entry.id)) return;
          spendGoldWithVault(effPrice);
          sfx("coin");
          toast(`Bought ${it.name}!`, "gold");
          renderDistrictMarket(box); renderSheet();
        };
        bindItemTooltip(r.querySelector("[data-item-name]"), entry.id, { price: effPrice });
        buyEl.appendChild(r);
      });

      const sellEl = box.querySelector("#mkt-sell");
      if (state.backpack.length === 0) {
        sellEl.innerHTML = `<div class="text-xs text-stone-500 italic p-3 text-center">Backpack empty.</div>`;
      } else {
        state.backpack.forEach((entry, i) => {
          const id = getEntryId(entry);
          const qty = getEntryQty(entry);
          const it = ITEMS_DB[id];
          if (!it) return;
          const r = document.createElement("div");
          r.className = "flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-950 border border-stone-800 text-xs";
          r.innerHTML = `<div><div data-item-name class="font-bold text-stone-200 inline-block">${it.name}${qty > 1 ? ` <span class="text-amber-300">x${qty}</span>` : ""}</div><div class="text-[10px] text-stone-400">${it.desc}</div></div>
            <div class="flex items-center gap-1 shrink-0">
              ${qty > 1 ? `<button data-sell="1" class="px-2 py-1 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-emerald-100 font-bold">Sell 1 (+${it.value}g)</button>` : ""}
              <button data-sell="all" class="px-2.5 py-1 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-100 font-bold">+${it.value * qty} GP</button>
            </div>`;
          r.querySelectorAll("button").forEach(b => b.onclick = () => {
            const sellQty = b.dataset.sell === "1" ? 1 : qty;
            if (sellQty >= qty) state.backpack.splice(i, 1);
            else state.backpack[i] = { id, qty: qty - sellQty };
            state.gold += it.value * sellQty;
            sfx("coin");
            toast(`Sold ${sellQty}x ${it.name} for ${it.value * sellQty} GP!`, "good");
            if (typeof renderDungeonMerchant === "function" && !document.getElementById("modal-dungeon-merchant").classList.contains("hidden")) {
              renderDungeonMerchant();
            } else {
              renderDistrictMarket(box);
            }
            renderSheet();
          });
          bindItemTooltip(r.querySelector("[data-item-name]"), id, { qty });
          sellEl.appendChild(r);
        });
      }
    }

    function renderDistrictGuild(box) {
      ensureHeroProgressionState(state);
      const skillsRem = Math.max(0, GUILD_MAX_SKILLS - state.guildSkillsLearned);
      const spellsRem = Math.max(0, GUILD_MAX_SPELLS - state.guildSpellsLearned);
      const abilitiesRem = Math.max(0, GUILD_MAX_ABILITIES - (state.guildAbilitiesLearned || 0));
      const focus = focusedInteriorNpc?.action?.type === "guild" ? (focusedInteriorNpc.action.focus || "all") : "all";
      const showStats = focus === "all" || focus === "stats";
      const showSkills = focus === "all" || focus === "skills";
      const showSpells = focus === "all" || focus === "spells";
      const showAbilities = focus === "all" || focus === "spells" || focus === "abilities";

      const effSkillCost = getEffectiveGuildCost(GUILD_SKILL_COST, "skill");
      const effSpellCost = getEffectiveGuildCost(GUILD_SPELL_COST, "spell");
      const headerMeta = focus === "stats"
        ? { title: "⚔️ Attribute Training — Master-at-Arms Varek", desc: "Hone your core Attributes through disciplined drills (max 3 upgrades per stat: 500 / 1,000 / 1,500 GP)." }
        : focus === "skills"
        ? { title: "🏹 Skill Mastery — Ranger-Captain Thorne", desc: `Master practical frontier fieldcraft (${effSkillCost} GP each • ${skillsRem}/${GUILD_MAX_SKILLS} Guild trainings remaining).` }
        : focus === "spells"
        ? { title: "📖 Arcane Spell Study — Archivist Seraphina", desc: `Study foundational combat and utility incantations (${effSpellCost} GP each • ${spellsRem}/${GUILD_MAX_SPELLS} remaining). Additional spells can be learned from Rare Spell Scrolls in dungeon loot.` }
        : { title: "The Adventurer's Guildhall", desc: `Spend Gold to train Attributes, master up to ${GUILD_MAX_SKILLS} Skills (${effSkillCost} GP), or study up to ${GUILD_MAX_SPELLS} Spells (${effSpellCost} GP).` };

      box.innerHTML = `
        <h3 class="font-display text-xl font-bold text-amber-300 mb-1">${headerMeta.title}</h3>
        <p class="text-xs text-stone-400 mb-4">${headerMeta.desc}</p>
        <div class="space-y-5">
          ${showStats ? `<div>
            <h4 class="font-display text-xs uppercase text-amber-400 mb-2">Attribute Training (Max 3 Upgrades per Stat)</h4>
            <div id="guild-stats" class="grid grid-cols-2 sm:grid-cols-5 gap-2"></div>
          </div>` : ""}
          ${(showSkills || showSpells) ? `<div class="grid grid-cols-1 ${showSkills && showSpells ? "md:grid-cols-2" : ""} gap-4">
            ${showSkills ? `<div>
              <h4 class="font-display text-xs uppercase text-amber-400 mb-2">Learn New Skills (${effSkillCost} GP &bull; ${skillsRem}/${GUILD_MAX_SKILLS} Left)</h4>
              <div id="guild-skills" class="space-y-1.5"></div>
            </div>` : ""}
            ${showSpells ? `<div>
              <h4 class="font-display text-xs uppercase text-sky-400 mb-2">Learn New Spells (${effSpellCost} GP &bull; ${spellsRem}/${GUILD_MAX_SPELLS} Left)</h4>
              <div id="guild-spells" class="space-y-1.5"></div>
            </div>` : ""}
            ${showAbilities ? `<div>
              <h4 class="font-display text-xs uppercase text-orange-400 mb-2">Martial Techniques (${effSpellCost} GP &bull; ${abilitiesRem}/${GUILD_MAX_ABILITIES} Left)</h4>
              <div id="guild-abilities" class="space-y-1.5"></div>
            </div>` : ""}
          </div>` : ""}
        </div>
      `;

      const gs = box.querySelector("#guild-stats");
      if (gs) [["might","Might"],["agility","Agility"],["arcana","Arcana"],["spirit","Spirit"],["luck","Luck"]].forEach(([k,lbl]) => {
        const val = state.baseStats[k];
        const used = state.guildStatUpgrades[k] || 0;
        const maxUp = GUILD_STAT_UPGRADE_COSTS.length;
        const maxed = used >= maxUp;
        const baseCost = maxed ? null : GUILD_STAT_UPGRADE_COSTS[used];
        const cost = maxed ? null : getEffectiveGuildCost(baseCost, "stat");
        const ok = !maxed && getTownGold() >= cost;
        const c = document.createElement("div");
        c.className = "p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-center";
        c.innerHTML = `<div class="text-xs font-bold text-amber-200">${lbl}: ${val}</div>
          <div class="text-[10px] ${maxed ? "text-emerald-400" : "text-stone-400"} mt-0.5">Trained: ${used}/${maxUp}</div>
          <button class="mt-2 w-full py-1 rounded-lg text-[11px] font-bold ${ok?"btn-gold":"bg-stone-800 text-stone-500"}" ${ok?"":"disabled"}>${maxed ? "Maxed (3/3)" : `+1 (${cost} GP)`}</button>`;
        c.querySelector("button").onclick = () => {
          if (maxed || getTownGold() < cost) return;
          spendGoldWithVault(cost);
          state.baseStats[k]++;
          state.guildStatUpgrades[k] = used + 1;
          if (k === "luck") state.currentLuck++;
          const d = getDerived(state);
          state.hp = Math.min(d.maxHp, state.hp + 2);
          sfx("coin");
          toast(`Trained +1 ${lbl} (${used + 1}/${maxUp})!`, "good");
          renderDistrictGuild(box); renderSheet();
        };
        gs.appendChild(c);
      });

      const gsk = box.querySelector("#guild-skills");
      const unlearnedSkills = SKILLS_LIST.filter(s => !state.skills.includes(s.name));
      if (gsk) {
        if (skillsRem <= 0) {
          gsk.innerHTML = `<div class="p-2.5 rounded-lg bg-stone-950 border border-amber-700/40 text-xs text-amber-300/90 italic">Guild skill training limit reached (${GUILD_MAX_SKILLS}/${GUILD_MAX_SKILLS}).</div>`;
        } else if (!unlearnedSkills.length) {
          gsk.innerHTML = `<div class="text-xs text-emerald-400 italic">All skills mastered!</div>`;
        } else {
          unlearnedSkills.forEach(sk => {
            const ok = getTownGold() >= effSkillCost && skillsRem > 0;
            const r = document.createElement("div");
            r.className = "flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-950 border border-stone-800 hover:border-teal-600/50 text-xs transition";
            r.innerHTML = `<div class="min-w-0"><div class="font-bold text-amber-200">${sk.icon ? `${sk.icon} ` : ""}${sk.name}</div><div class="text-[10px] text-stone-400">${sk.desc}</div></div>
              <button class="px-2.5 py-1 rounded font-bold shrink-0 ${ok?"btn-gold":"bg-stone-800 text-stone-500"}" ${ok?"":"disabled"}>${effSkillCost} GP</button>`;
            r.onmouseenter = (e) => showSkillTooltip(sk, e);
            r.onmousemove = (e) => positionSubclassTooltip(e);
            r.onmouseleave = () => hideSubclassTooltip();
            r.querySelector("button").onclick = () => {
              if (state.guildSkillsLearned >= GUILD_MAX_SKILLS || getTownGold() < effSkillCost) return;
              hideSubclassTooltip();
              spendGoldWithVault(effSkillCost);
              state.skills.push(sk.name);
              state.guildSkillsLearned++;
              sfx("scroll");
              toast(`Mastered Skill: ${sk.name} (${state.guildSkillsLearned}/${GUILD_MAX_SKILLS})!`, "good");
              renderDistrictGuild(box); renderSheet();
            };
            gsk.appendChild(r);
          });
        }
      }

      const gsp = box.querySelector("#guild-spells");
      const unlearnedSpells = SPELLS_LIST.filter(s => !state.spells.includes(s.name) && !s.scrollOnly);
      if (gsp) {
        if (spellsRem <= 0) {
          gsp.innerHTML = `<div class="p-2.5 rounded-lg bg-stone-950 border border-sky-700/40 text-xs text-sky-300/90 italic">Guild spell training limit reached (${GUILD_MAX_SPELLS}/${GUILD_MAX_SPELLS}). Find Rare Spell Scrolls in dungeon loot to learn more spells!</div>`;
        } else if (!unlearnedSpells.length) {
          gsp.innerHTML = `<div class="text-xs text-sky-400 italic">All Guildhall spells learned!</div>`;
        } else {
          unlearnedSpells.forEach(sp => {
            const ok = getTownGold() >= effSpellCost && spellsRem > 0;
            const summary = window.OAKHAVEN?.CombatVFX?.getSpellSummary?.(sp);
            const badgesHtml = summary
              ? `<div class="flex flex-wrap gap-1 mt-1">
                  <span class="px-1.5 py-0.5 rounded border text-[9px] font-bold ${summary.targetCls}">${summary.targetLabel}</span>
                  <span class="px-1.5 py-0.5 rounded border border-stone-700 bg-stone-900 text-stone-300 text-[9px]">${summary.rangeLabel}</span>
                  <span class="px-1.5 py-0.5 rounded border border-amber-700/50 bg-amber-950/60 text-amber-200 text-[9px]">${summary.actionLabel}</span>
                  ${summary.formulaTags.concat(summary.effectTags).slice(0, 3).map(t => `<span class="px-1.5 py-0.5 rounded border border-sky-700/40 bg-sky-950/60 text-sky-200 text-[9px]">${t}</span>`).join("")}
                </div>`
              : "";
            const r = document.createElement("div");
            r.className = "flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-950 border border-stone-800 hover:border-sky-600/50 text-xs transition";
            r.innerHTML = `<div class="min-w-0"><div class="font-bold text-sky-300">${sp.icon || "✨"} ${sp.name} (${sp.mp} MP)</div>${badgesHtml}<div class="text-[10px] text-stone-400 mt-0.5">${sp.desc}</div></div>
              <button class="px-2.5 py-1 rounded font-bold shrink-0 ${ok?"btn-gold":"bg-stone-800 text-stone-500"}" ${ok?"":"disabled"}>${effSpellCost} GP</button>`;
            r.onmouseenter = (e) => showSpellTooltip(sp, e);
            r.onmousemove = (e) => positionSubclassTooltip(e);
            r.onmouseleave = () => hideSubclassTooltip();
            r.querySelector("button").onclick = () => {
              if (state.guildSpellsLearned >= GUILD_MAX_SPELLS || getTownGold() < effSpellCost) return;
              hideSubclassTooltip();
              spendGoldWithVault(effSpellCost);
              state.spells.push(sp.name);
              state.guildSpellsLearned++;
              if (state.preparedSpells.length < MAX_PREPARED_SPELLS && !state.preparedSpells.includes(sp.name)) {
                state.preparedSpells.push(sp.name);
              }
              sfx("scroll");
              toast(`Learned Spell: ${sp.name} (${state.guildSpellsLearned}/${GUILD_MAX_SPELLS})!`, "info");
              renderDistrictGuild(box); renderSheet();
            };
            gsp.appendChild(r);
          });
        }
      }

      const gab = box.querySelector("#guild-abilities");
      const unlearnedAbilities = ABILITIES_LIST.filter(a => !state.abilities.includes(a.name) && !a.manualOnly);
      if (gab) {
        if (abilitiesRem <= 0) {
          gab.innerHTML = `<div class="p-2.5 rounded-lg bg-stone-950 border border-orange-700/40 text-xs text-orange-300/90 italic">Guild technique training limit reached (${GUILD_MAX_ABILITIES}/${GUILD_MAX_ABILITIES}). Find Combat Manuals in dungeon loot to learn 100 more abilities!</div>`;
        } else if (!unlearnedAbilities.length) {
          gab.innerHTML = `<div class="text-xs text-orange-400 italic">All Guildhall martial techniques mastered!</div>`;
        } else {
          unlearnedAbilities.forEach(ab => {
            const ok = getTownGold() >= effSpellCost && abilitiesRem > 0;
            const summary = window.OAKHAVEN?.CombatVFX?.getAbilitySummary?.(ab);
            const badgesHtml = summary
              ? `<div class="flex flex-wrap gap-1 mt-1">
                  <span class="px-1.5 py-0.5 rounded border text-[9px] font-bold ${summary.targetCls}">${summary.targetLabel}</span>
                  <span class="px-1.5 py-0.5 rounded border border-stone-700 bg-stone-900 text-stone-300 text-[9px]">${summary.rangeLabel}</span>
                  <span class="px-1.5 py-0.5 rounded border border-amber-700/50 bg-amber-950/60 text-amber-200 text-[9px]">${summary.actionLabel}</span>
                  ${summary.formulaTags.concat(summary.effectTags).slice(0, 3).map(t => `<span class="px-1.5 py-0.5 rounded border border-orange-700/40 bg-orange-950/60 text-orange-200 text-[9px]">${t}</span>`).join("")}
                </div>`
              : "";
            const r = document.createElement("div");
            r.className = "flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-950 border border-stone-800 hover:border-orange-600/50 text-xs transition";
            r.innerHTML = `<div class="min-w-0"><div class="font-bold text-orange-300">${ab.icon || "💥"} ${ab.name} (⏳ ${ab.cooldown || 3}t CD)</div>${badgesHtml}<div class="text-[10px] text-stone-400 mt-0.5">${ab.desc}</div></div>
              <button class="px-2.5 py-1 rounded font-bold shrink-0 ${ok?"btn-gold":"bg-stone-800 text-stone-500"}" ${ok?"":"disabled"}>${effSpellCost} GP</button>`;
            r.onmouseenter = (e) => showAbilityTooltip(ab, e);
            r.onmousemove = (e) => positionSubclassTooltip(e);
            r.onmouseleave = () => hideSubclassTooltip();
            r.querySelector("button").onclick = () => {
              if ((state.guildAbilitiesLearned || 0) >= GUILD_MAX_ABILITIES || getTownGold() < effSpellCost) return;
              hideSubclassTooltip();
              spendGoldWithVault(effSpellCost);
              state.abilities.push(ab.name);
              state.guildAbilitiesLearned = (state.guildAbilitiesLearned || 0) + 1;
              if (state.preparedAbilities.length < MAX_PREPARED_ABILITIES && !state.preparedAbilities.includes(ab.name)) {
                state.preparedAbilities.push(ab.name);
              }
              sfx("scroll");
              toast(`Mastered Technique: ${ab.name} (${state.guildAbilitiesLearned}/${GUILD_MAX_ABILITIES})!`, "good");
              renderDistrictGuild(box); renderSheet();
            };
            gab.appendChild(r);
          });
        }
      }
    }

    function countMaterial(matId) {
      return countMaterialSplit(matId).total;
    }

    function consumeMaterial(matId, qty) {
      let left = qty;
      const takeFrom = (arr) => {
        let taken = 0;
        for (let i = arr.length - 1; i >= 0 && left > 0; i--) {
          if (getEntryId(arr[i]) !== matId) continue;
          const cur = getEntryQty(arr[i]);
          if (cur <= left) {
            left -= cur;
            taken += cur;
            arr.splice(i, 1);
          } else {
            arr[i] = { id: matId, qty: cur - left };
            taken += left;
            left = 0;
          }
        }
        return taken;
      };
      takeFrom(state.backpack);
      if (Array.isArray(state.sharedPouch)) takeFrom(state.sharedPouch);
      let tookFromVault = 0;
      ensureStashTabs().forEach(tab => { tookFromVault += takeFrom(tab); });
      if (tookFromVault > 0) persistVaultChange();
    }

    // Counts materials across Backpack + Shared Pouch + ALL Vault Tabs (for the Hero)
    function countMaterialSplit(matId) {
      const sum = (arr) => (arr || []).reduce((acc, e) => acc + (getEntryId(e) === matId ? getEntryQty(e) : 0), 0);
      const pack = sum(state.backpack) + sum(state.sharedPouch);
      const vault = ensureStashTabs().reduce((acc, tab) => acc + sum(tab), 0);
      return { pack, vault, total: pack + vault };
    }

    // Companion-Safe Vault Access: strictly exposes ONLY Vault entries explicitly unlocked (`shared: true`) + Shared Pouch
    function getUnlockedVaultEntries() {
      const out = [];
      ensureStashTabs().forEach((tab, tabIdx) => {
        tab.forEach((entry, idx) => {
          if (!isVaultEntryShared(entry)) return;
          const id = getEntryId(entry);
          const item = ITEMS_DB[id];
          if (!id || !item) return;
          out.push({ tabIdx, idx, id, qty: getEntryQty(entry), item });
        });
      });
      return out;
    }

    function countUnlockedMaterial(matId) {
      if (!state) return 0;
      const sumShared = (arr) => (arr || []).reduce((acc, e) => acc + ((isVaultEntryShared(e) && getEntryId(e) === matId) ? getEntryQty(e) : 0), 0);
      const pouchSum = (state.sharedPouch || []).reduce((acc, e) => acc + (getEntryId(e) === matId ? getEntryQty(e) : 0), 0);
      const vaultSum = ensureStashTabs().reduce((acc, tab) => acc + sumShared(tab), 0);
      return pouchSum + vaultSum;
    }

    function consumeUnlockedMaterial(matId, qty) {
      if (!state || qty <= 0) return 0;
      let left = qty;
      if (Array.isArray(state.sharedPouch)) {
        for (let i = state.sharedPouch.length - 1; i >= 0 && left > 0; i--) {
          if (getEntryId(state.sharedPouch[i]) !== matId) continue;
          const cur = getEntryQty(state.sharedPouch[i]);
          if (cur <= left) { left -= cur; state.sharedPouch.splice(i, 1); }
          else { state.sharedPouch[i] = { id: matId, qty: cur - left }; left = 0; }
        }
      }
      let tookVault = 0;
      ensureStashTabs().forEach(tab => {
        for (let i = tab.length - 1; i >= 0 && left > 0; i--) {
          if (!isVaultEntryShared(tab[i]) || getEntryId(tab[i]) !== matId) continue;
          const cur = getEntryQty(tab[i]);
          if (cur <= left) {
            left -= cur;
            tookVault += cur;
            tab.splice(i, 1);
          } else {
            tab[i] = makeVaultEntry(matId, cur - left, true);
            tookVault += left;
            left = 0;
          }
        }
      });
      if (tookVault > 0) persistVaultChange();
      return qty - left;
    }

    function takeUnlockedVaultEntry(tabIdx, idx, qty = 1) {
      const tabs = ensureStashTabs();
      const tab = tabs[tabIdx];
      const entry = tab?.[idx];
      if (!entry || !isVaultEntryShared(entry)) return null;
      const id = getEntryId(entry);
      const cur = getEntryQty(entry);
      const take = Math.min(cur, Math.max(1, qty));
      if (cur <= take) tab.splice(idx, 1);
      else tab[idx] = makeVaultEntry(id, cur - take, true);
      persistVaultChange();
      return { id, qty: take, item: ITEMS_DB[id] };
    }

    function returnItemToUnlockedVault(itemId) {
      if (!itemId || !ITEMS_DB[itemId]) return false;
      const order = getSmartDepositOrder(itemId, state);
      for (const tabIdx of order) {
        const cap = getTabSlotCapacity(tabIdx, state);
        if (addItemToContainer(`stash:${tabIdx}`, itemId, 1, cap, true) > 0) {
          persistVaultChange();
          return true;
        }
      }
      if ((state.sharedPouch || []).length < 5) {
        state.sharedPouch.push(itemId);
        return true;
      }
      if (state.backpack.length < 12) {
        state.backpack.push(itemId);
        return true;
      }
      return false;
    }

    // Spends carried Gold first, then draws any remainder from your Shared Gold Vault
    function getTownGold() {
      return (state?.gold || 0) + (state?.vaultGold || 0);
    }

    function spendGoldWithVault(amount) {
      const fromCarry = Math.min(state.gold, amount);
      state.gold -= fromCarry;
      const fromVault = amount - fromCarry;
      if (fromVault > 0) {
        state.vaultGold = Math.max(0, (state.vaultGold || 0) - fromVault);
        persistVaultChange();
      }
      return { fromCarry, fromVault };
    }

    function renderDistrictForge(box) {
      if (!Array.isArray(state.unlockedRecipes)) state.unlockedRecipes = [];
      const tabs = ensureStashTabs();
      const totalGold = (state.gold || 0) + (state.vaultGold || 0);
      const totalSchemRecipes = CRAFT_RECIPES.filter(r => r.requiresSchematic).length;

      const unlockedList = CRAFT_RECIPES.filter(
        rec => !rec.requiresSchematic || state.unlockedRecipes.includes(rec.result)
      );

      const FORGE_CATEGORIES = [
        { id: "all",        label: "All",               match: () => true },
        { id: "weapon",     label: "⚔️ Weapons",        match: t => t === "weapon" },
        { id: "armor",      label: "🛡️ Armor",          match: t => t === "armor" },
        { id: "offhand",    label: "🔰 Off-Hand",       match: t => t === "offhand" },
        { id: "accessory",  label: "💍 Accessories",    match: t => t === "accessory" },
        { id: "cloak",      label: "🧥 Cloaks",         match: t => t === "cloak" },
        { id: "consumable", label: "🧪 Potions & Bombs",match: t => t === "consumable" || t === "bomb" }
      ];

      const canAffordRecipe = (rec) => {
        const hasSpace = state.backpack.length < 12 || tabs.some(t => t.length < 20);
        if (!hasSpace || totalGold < getEffectiveForgeGold(rec.gold)) return false;
        return Object.entries(rec.mats).every(([mid, need]) => countMaterial(mid) >= need);
      };

      const activeCat = FORGE_CATEGORIES.find(c => c.id === currentForgeTab) || FORGE_CATEGORIES[0];
      const FORGE_RARITY_RANK = { common: 1, uncommon: 2, rare: 3, very_rare: 4, legendary: 5, fabled: 6 };
      const getForgeRarityRank = (item) => {
        const r = (item?.rarity || "").toLowerCase();
        if (FORGE_RARITY_RANK[r]) return FORGE_RARITY_RANK[r];
        const v = item?.value || 0;
        if (v >= 260) return 5;
        if (v >= 160) return 4;
        if (v >= 90) return 3;
        if (v >= 40) return 2;
        return 1;
      };

      const filteredList = unlockedList.filter(rec => {
        const item = ITEMS_DB[rec.result];
        if (!item) return false;
        if (!activeCat.match(item.type)) return false;
        if (forgeCraftableOnly && !canAffordRecipe(rec)) return false;
        return true;
      });

      if (currentForgeSort !== "default") {
        filteredList.sort((a, b) => {
          const ia = ITEMS_DB[a.result];
          const ib = ITEMS_DB[b.result];
          const na = (ia?.name || a.result || "").toLowerCase();
          const nb = (ib?.name || b.result || "").toLowerCase();
          if (currentForgeSort === "alpha_asc") return na.localeCompare(nb);
          if (currentForgeSort === "alpha_desc") return nb.localeCompare(na);
          const ra = getForgeRarityRank(ia);
          const rb = getForgeRarityRank(ib);
          if (currentForgeSort === "rarity_desc") return (rb - ra) || na.localeCompare(nb);
          if (currentForgeSort === "rarity_asc") return (ra - rb) || na.localeCompare(nb);
          return 0;
        });
      }

      const tabButtonsHtml = FORGE_CATEGORIES.map(cat => {
        const count = unlockedList.filter(rec => {
          const item = ITEMS_DB[rec.result];
          return item && cat.match(item.type);
        }).length;
        const on = currentForgeTab === cat.id;
        return `
          <button data-forge-tab="${cat.id}" class="forge-tab-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
            on
              ? "bg-amber-900/60 border-amber-400 text-amber-100 shadow"
              : "bg-stone-950 border-stone-800 text-stone-400 hover:text-amber-200 hover:border-amber-700/50"
          }">
            ${cat.label} <span class="text-[10px] opacity-75">(${count})</span>
          </button>
        `;
      }).join("");

      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 class="font-display text-xl font-bold text-amber-300">The Forge &amp; Arcane Workbench</h3>
            <p class="text-xs text-stone-400">
              Pulls <strong>Materials &amp; Gold</strong> from your Backpack and all <strong>${tabs.length} Vault Tab${tabs.length === 1 ? "" : "s"}</strong>.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-stone-950 border border-amber-700/40 text-xs text-amber-200 font-semibold" title="Carried Gold + Vault Gold">
              🪙 <strong class="text-amber-300">${totalGold} GP</strong>
              <span class="text-[10px] text-stone-400">(${state.gold} + 🔐${state.vaultGold || 0})</span>
            </span>
            <span class="px-3 py-1 rounded-full bg-stone-950 border border-amber-700/40 text-xs text-amber-200 font-semibold">
              Schematics: <strong class="text-amber-400">${state.unlockedRecipes.length}</strong> / ${totalSchemRecipes}
            </span>
          </div>
        </div>

        <!-- Category Tabs + Sort & Craftable-Only Filter -->
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-amber-700/30">
          <div class="flex flex-wrap gap-1.5">${tabButtonsHtml}</div>
          <div class="flex flex-wrap items-center gap-2">
            <label class="flex items-center gap-1.5 text-xs text-amber-200 px-2.5 py-1 rounded-lg bg-stone-950 border border-amber-700/40">
              <span class="text-stone-400">Sort:</span>
              <select id="forge-sort-select" class="bg-stone-950 text-amber-200 text-xs font-semibold outline-none cursor-pointer">
                <option value="rarity_desc" ${currentForgeSort === "rarity_desc" ? "selected" : ""}>Rarity (High → Low)</option>
                <option value="rarity_asc" ${currentForgeSort === "rarity_asc" ? "selected" : ""}>Rarity (Low → High)</option>
                <option value="alpha_asc" ${currentForgeSort === "alpha_asc" ? "selected" : ""}>Name (A → Z)</option>
                <option value="alpha_desc" ${currentForgeSort === "alpha_desc" ? "selected" : ""}>Name (Z → A)</option>
                <option value="default" ${currentForgeSort === "default" ? "selected" : ""}>Default</option>
              </select>
            </label>
            <label class="flex items-center gap-1.5 text-xs text-emerald-300 cursor-pointer select-none px-2.5 py-1 rounded-lg bg-stone-950 border border-stone-800">
              <input id="forge-craftable-toggle" type="checkbox" ${forgeCraftableOnly ? "checked" : ""} class="accent-emerald-500 cursor-pointer" />
              <span>Craftable Only</span>
            </label>
          </div>
        </div>

        <div id="craft-list" class="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[52vh] overflow-y-auto pr-1"></div>
      `;

      box.querySelectorAll(".forge-tab-btn").forEach(btn => {
        btn.onclick = () => {
          currentForgeTab = btn.dataset.forgeTab;
          renderDistrictForge(box);
        };
      });

      const sortEl = box.querySelector("#forge-sort-select");
      if (sortEl) {
        sortEl.onchange = () => {
          currentForgeSort = sortEl.value;
          renderDistrictForge(box);
        };
      }

      const toggleEl = box.querySelector("#forge-craftable-toggle");
      if (toggleEl) {
        toggleEl.onchange = () => {
          forgeCraftableOnly = toggleEl.checked;
          renderDistrictForge(box);
        };
      }

      const list = box.querySelector("#craft-list");
      if (!filteredList.length) {
        list.innerHTML = `<div class="col-span-full text-center text-xs text-stone-500 italic py-8 rounded-xl bg-stone-950/60 border border-stone-800">
          ${forgeCraftableOnly ? "No recipes in this category are currently craftable with your materials & gold." : "No unlocked recipes in this category yet. Find & learn Schematics on adventures!"}
        </div>`;
        return;
      }

      filteredList.forEach(rec => {
        const resItem = ITEMS_DB[rec.result];
        if (!resItem) return;

        const forgeGold = getEffectiveForgeGold(rec.gold);
        const hasSpace = state.backpack.length < 12 || tabs.some(t => t.length < 20);
        let canCraft = totalGold >= forgeGold && hasSpace;

        const matBadges = Object.entries(rec.mats).map(([mid, need]) => {
          const { pack, vault, total } = countMaterialSplit(mid);
          if (total < need) canCraft = false;
          const matItem = ITEMS_DB[mid];
          const matImg = getItemArtSrc(matItem);
          const matThumb = matImg ? `<img src="${matImg}" alt="" loading="lazy" onerror="this.style.display='none'" class="w-4 h-4 rounded object-cover border border-amber-600/40 shrink-0" />` : "";
          const vaultTag = vault > 0 ? ` <span class="text-amber-300/90" title="${pack} in Backpack, ${vault} in Vault">(🔐${vault})</span>` : "";
          return `<span data-mat-id="${mid}" class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] cursor-help ${total >= need ? "bg-emerald-950 text-emerald-300 border border-emerald-700" : "bg-stone-900 text-rose-300 border border-stone-700"}">${matThumb}<span>${matItem?.name || mid}: ${total}/${need}${vaultTag}</span></span>`;
        }).join(" ");

        const c = document.createElement("div");
        c.className = "p-3.5 rounded-xl bg-stone-950/90 border border-amber-700/30 flex flex-col justify-between gap-2.5";
        c.innerHTML = `
          <div>
            <div class="flex items-start gap-2.5 mb-2">
              ${renderItemThumbHtml(resItem, "w-12 h-12", "text-xl")}
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <div data-item-name class="font-display text-sm font-bold text-amber-200 truncate">${resItem.name}</div>
                  ${typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(rec.rarity || resItem.rarity) : ""}
                </div>
                <div class="text-[11px] text-stone-400 mt-0.5 leading-snug">${rec.desc}</div>
              </div>
            </div>
            <div class="flex flex-wrap gap-1">${matBadges}</div>
          </div>
          <button class="w-full py-2 rounded-lg text-xs font-bold ${canCraft ? "btn-gold" : "bg-stone-800 text-stone-500 cursor-not-allowed"}" ${canCraft ? "" : "disabled"}>
            ⚒️ Craft (${forgeGold} GP${forgeGold < rec.gold ? ` • Saved ${rec.gold - forgeGold}` : ""})
          </button>
        `;

        c.querySelector("button").onclick = () => {
          const curTotalGold = (state.gold || 0) + (state.vaultGold || 0);
          const craftGold = getEffectiveForgeGold(rec.gold);
          if (curTotalGold < craftGold) return toast("Not enough Gold (carried + Vault)!", "bad");
          for (const [mid, need] of Object.entries(rec.mats)) {
            if (countMaterial(mid) < need) return toast(`Not enough ${ITEMS_DB[mid]?.name || mid}!`, "bad");
          }

          Object.entries(rec.mats).forEach(([mid, need]) => consumeMaterial(mid, need));

          let sentToVault = false;
          if (addItemToContainer("backpack", rec.result, 1, 12) <= 0) {
            if (addItemToAnyStashTab(rec.result, 1) <= 0) {
              return toast("Both Backpack and all Stash Tabs are full!", "bad");
            }
            sentToVault = true;
          }

          const { fromVault } = spendGoldWithVault(craftGold);
          if (sentToVault) persistVaultChange();
          const notes = [];
          const vaultLabel = state.hardcore ? "Personal Hardcore Vault" : "Shared Vault";
          if (fromVault > 0) notes.push(`drew ${fromVault} GP from ${vaultLabel}`);
          if (sentToVault) notes.push(`sent to ${vaultLabel}`);

          const spentMatIds = Object.keys(rec.mats || {});
          if (spentMatIds.length > 0 && partyHasSkill("Tinkering") && Math.random() < 0.25) {
            const salvageId = spentMatIds[Math.floor(Math.random() * spentMatIds.length)];
            if (addItemToContainer("backpack", salvageId, 1, 12) > 0 || addItemToAnyStashTab(salvageId, 1) > 0) {
              notes.push(`⚙️ Tinkering salvaged 1x ${ITEMS_DB[salvageId]?.name || salvageId}`);
              persistVaultChange();
            }
          }
          if ((resItem.type === "consumable" || resItem.type === "bomb") && partyHasSkill("Alchemy") && Math.random() < 0.25) {
            if (addItemToContainer("backpack", rec.result, 1, 12) > 0 || addItemToAnyStashTab(rec.result, 1) > 0) {
              notes.push(`⚗️ Alchemy brewed +1 bonus ${resItem.name}`);
              persistVaultChange();
            }
          }

          sfx("forge");
          showItemGainedPopup(rec.result, 1);
          toast(`Crafted ${resItem.name}!${notes.length ? ` (${notes.join(", ")})` : ""}`, "good");
          addLog(`Crafted ${resItem.name} at the Forge.`, "gold");
          renderDistrictForge(box);
          renderSheet();
        };

        bindItemTooltip(c.querySelector("[data-item-name]"), rec.result, { slotLabel: "Crafted Result" });
        c.querySelectorAll("[data-mat-id]").forEach(mEl => {
          bindItemTooltip(mEl, mEl.dataset.matId);
        });
        list.appendChild(c);
      });
    }

    let vaultTabModalState = { editIdx: null, box: null, color: "amber", slots: 10, filters: [] };

    function closeVaultTabModal() {
      document.getElementById("modal-vault-tab")?.classList.add("hidden");
    }

    function openVaultTabModal(editIdx, box) {
      const tabs = ensureStashTabs();
      const isEdit = typeof editIdx === "number" && editIdx >= 0 && editIdx < tabs.length;
      const isGeneral = isEdit && editIdx === 0;
      const meta = isEdit ? getTabMeta(editIdx) : { name: "Resources", slots: 0, filters: [], color: "emerald", isGeneral: false };
      const generalFree = getGeneralFreeSlots();
      const tabArr = isEdit ? tabs[editIdx] : [];
      const minSlots = isEdit ? Math.max(1, tabArr.length) : 1;
      const maxSlots = isEdit ? (meta.slots + generalFree) : generalFree;
      const initialSlots = isEdit
        ? meta.slots
        : Math.max(1, Math.min(generalFree, 10));

      if (!isEdit && generalFree < 1) {
        return toast("No free General slots available to allocate! Expand the Vault (+20 Slots) or reduce another tab's slots first.", "bad");
      }

      vaultTabModalState = {
        editIdx: isEdit ? editIdx : null,
        box,
        color: VAULT_TAB_COLORS[meta.color] ? meta.color : "amber",
        slots: initialSlots,
        filters: isGeneral ? [] : sanitizeVaultTabFilters(meta.filters)
      };

      const modal = document.getElementById("modal-vault-tab");
      if (!modal) return;
      const titleEl = document.getElementById("vault-tab-modal-title");
      const nameInput = document.getElementById("vault-tab-name");
      const colorsEl = document.getElementById("vault-tab-colors");
      const slotsSec = document.getElementById("vault-tab-slots-section");
      const genSlotsNote = document.getElementById("vault-tab-general-slots-note");
      const slotsInput = document.getElementById("vault-tab-slots-input");
      const boundsEl = document.getElementById("vault-tab-slots-bounds");
      const poolPrevEl = document.getElementById("vault-tab-pool-preview");
      const filtersSec = document.getElementById("vault-tab-filters-section");
      const filtersGrid = document.getElementById("vault-tab-filters-grid");
      const genFilterNote = document.getElementById("vault-tab-general-filter-note");
      const delBtn = document.getElementById("btn-vault-tab-delete");
      const saveBtn = document.getElementById("btn-vault-tab-save");

      if (titleEl) titleEl.textContent = isEdit ? `⚙️ Configure "${meta.name}"` : "➕ Create New Vault Tab";
      if (nameInput) nameInput.value = isEdit ? meta.name : "";

      const renderColors = () => {
        if (!colorsEl) return;
        colorsEl.innerHTML = "";
        Object.values(VAULT_TAB_COLORS).forEach(c => {
          const picked = vaultTabModalState.color === c.id;
          const b = document.createElement("button");
          b.type = "button";
          b.className = `p-1.5 rounded-lg border flex flex-col items-center gap-1 transition ${
            picked ? "bg-stone-800 border-amber-300 ring-2 ring-amber-400/70" : "bg-stone-950 border-stone-800 hover:border-stone-600"
          }`;
          b.innerHTML = `<span class="w-5 h-5 rounded-full ${c.swatch} border border-black/40 shadow"></span><span class="text-[9px] font-semibold ${picked ? "text-amber-200" : "text-stone-400"}">${c.label}</span>`;
          b.onclick = () => {
            vaultTabModalState.color = c.id;
            renderColors();
          };
          colorsEl.appendChild(b);
        });
      };
      renderColors();

      const updateSlotsPreview = (nextVal) => {
        const clamped = Math.max(minSlots, Math.min(maxSlots, Math.floor(Number(nextVal) || minSlots)));
        vaultTabModalState.slots = clamped;
        if (slotsInput) slotsInput.value = String(clamped);
        const remainingGenFree = isEdit
          ? Math.max(0, generalFree + meta.slots - clamped)
          : Math.max(0, generalFree - clamped);
        const totalGenAfter = tabs[0].length + remainingGenFree;
        if (poolPrevEl) {
          poolPrevEl.textContent = `General Slots After: ${totalGenAfter} (${remainingGenFree} free)`;
          poolPrevEl.className = `text-[11px] font-semibold ${remainingGenFree > 0 ? "text-emerald-300" : "text-amber-300"}`;
        }
      };

      if (isGeneral) {
        slotsSec?.classList.add("hidden");
        if (genSlotsNote) {
          genSlotsNote.classList.remove("hidden");
          genSlotsNote.innerHTML = `<strong>General Tab Capacity:</strong> Holds all unallocated General Slots automatically (currently <strong>${tabs[0].length} / ${meta.slots}</strong> used out of <strong>${state.vaultCapacity}</strong> total Vault Slots). Expand the Vault (+20 Slots) or reduce custom tabs to increase this pool.`;
        }
        filtersSec?.classList.add("hidden");
        genFilterNote?.classList.remove("hidden");
        delBtn?.classList.add("hidden");
      } else {
        slotsSec?.classList.remove("hidden");
        genSlotsNote?.classList.add("hidden");
        filtersSec?.classList.remove("hidden");
        genFilterNote?.classList.add("hidden");
        if (delBtn) delBtn.classList.toggle("hidden", !isEdit);

        if (slotsInput) {
          slotsInput.min = String(minSlots);
          slotsInput.max = String(maxSlots);
          slotsInput.oninput = () => updateSlotsPreview(slotsInput.value);
        }
        if (boundsEl) {
          boundsEl.textContent = isEdit
            ? `Allowed: ${minSlots}–${maxSlots} slots (currently storing ${tabArr.length}; ${generalFree} free in General pool).`
            : `Available to allocate: ${minSlots}–${maxSlots} slots from General pool.`;
        }
        const m5 = document.getElementById("vault-tab-slots-minus5");
        const m1 = document.getElementById("vault-tab-slots-minus1");
        const p1 = document.getElementById("vault-tab-slots-plus1");
        const p5 = document.getElementById("vault-tab-slots-plus5");
        if (m5) m5.onclick = () => updateSlotsPreview(vaultTabModalState.slots - 5);
        if (m1) m1.onclick = () => updateSlotsPreview(vaultTabModalState.slots - 1);
        if (p1) p1.onclick = () => updateSlotsPreview(vaultTabModalState.slots + 1);
        if (p5) p5.onclick = () => updateSlotsPreview(vaultTabModalState.slots + 5);
        updateSlotsPreview(initialSlots);

        const renderFilters = () => {
          if (!filtersGrid) return;
          filtersGrid.innerHTML = "";
          VAULT_ITEM_TYPES.forEach(t => {
            const checked = vaultTabModalState.filters.includes(t.id);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `px-2.5 py-2 rounded-lg border text-left text-xs flex items-center justify-between gap-2 transition ${
              checked
                ? "bg-emerald-950/85 border-emerald-500/80 text-emerald-100 font-semibold"
                : "bg-stone-950/90 border-stone-800 text-stone-300 hover:border-stone-600"
            }`;
            btn.innerHTML = `<span class="truncate">${t.icon} ${t.label}</span><span class="w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0 ${checked ? "bg-emerald-600 border-emerald-400 text-white" : "bg-stone-900 border-stone-700 text-transparent"}">✓</span>`;
            btn.onclick = () => {
              const i = vaultTabModalState.filters.indexOf(t.id);
              if (i >= 0) vaultTabModalState.filters.splice(i, 1);
              else vaultTabModalState.filters.push(t.id);
              renderFilters();
            };
            filtersGrid.appendChild(btn);
          });
        };
        renderFilters();
        const clearBtn = document.getElementById("vault-tab-filters-clear");
        if (clearBtn) {
          clearBtn.onclick = () => {
            vaultTabModalState.filters = [];
            renderFilters();
          };
        }
      }

      const cancelBtn = document.getElementById("btn-vault-tab-cancel");
      const closeBtn = document.getElementById("close-vault-tab");
      if (cancelBtn) cancelBtn.onclick = closeVaultTabModal;
      if (closeBtn) closeBtn.onclick = closeVaultTabModal;
      modal.onclick = (e) => { if (e.target === modal) closeVaultTabModal(); };

      if (delBtn) {
        delBtn.onclick = () => {
          if (!isEdit || isGeneral) return;
          const curTabs = ensureStashTabs();
          const curMeta = state.stashTabMeta;
          const delArr = curTabs[editIdx] || [];
          const delName = curMeta[editIdx]?.name || `Tab ${editIdx + 1}`;
          const returnedSlots = curMeta[editIdx]?.slots || 0;
          // Free the custom tab's slots back into General before moving its items into General (guaranteed to fit)
          curMeta.splice(editIdx, 1);
          curTabs.splice(editIdx, 1);
          ensureStashTabs(state);
          delArr.forEach(entry => {
            const id = getEntryId(entry);
            const qty = getEntryQty(entry);
            if (id && qty > 0) addItemToContainer("stash:0", id, qty, getTabSlotCapacity(0));
          });
          state.activeStashTab = 0;
          persistVaultChange();
          closeVaultTabModal();
          toast(`🗑️ Deleted "${delName}" — ${delArr.length ? `moved ${delArr.length} stack(s) & ` : ""}returned ${returnedSlots} slots to ${getTabMeta(0).name}!`, "info");
          if (vaultTabModalState.box) renderDistrictStash(vaultTabModalState.box);
          renderSheet();
        };
      }

      if (saveBtn) {
        saveBtn.onclick = () => {
          const curTabs = ensureStashTabs();
          const rawName = (nameInput?.value || "").trim().slice(0, 24);
          const fallbackName = isGeneral ? "General" : (isEdit ? `Tab ${editIdx + 1}` : `Tab ${curTabs.length + 1}`);
          const nextName = rawName || fallbackName;
          const nextColor = VAULT_TAB_COLORS[vaultTabModalState.color] ? vaultTabModalState.color : "amber";

          if (isGeneral) {
            state.stashTabMeta[0].name = nextName;
            state.stashTabMeta[0].color = nextColor;
            persistVaultChange();
            closeVaultTabModal();
            toast(`✅ Updated "${nextName}"!`, "good");
            if (vaultTabModalState.box) renderDistrictStash(vaultTabModalState.box);
            renderSheet();
            return;
          }

          const nextFilters = sanitizeVaultTabFilters(vaultTabModalState.filters);
          const liveGeneralFree = getGeneralFreeSlots();
          const liveMinSlots = isEdit ? Math.max(1, curTabs[editIdx].length) : 1;
          const liveMaxSlots = isEdit ? (state.stashTabMeta[editIdx].slots + liveGeneralFree) : liveGeneralFree;
          if (!isEdit && liveGeneralFree < 1) {
            return toast("No free General slots available to allocate! Expand the Vault (+20 Slots) or reduce another tab's slots first.", "bad");
          }
          const nextSlots = Math.max(liveMinSlots, Math.min(liveMaxSlots, Math.floor(Number(slotsInput?.value || vaultTabModalState.slots) || liveMinSlots)));

          if (isEdit) {
            // Check if any existing items inside this tab no longer match nextFilters
            const tabArr = curTabs[editIdx];
            const mismatched = [];
            const kept = [];
            tabArr.forEach(entry => {
              const id = getEntryId(entry);
              const it = ITEMS_DB[id];
              const ok = !nextFilters.length || (it && nextFilters.includes(it.type || "valuable"));
              if (ok) kept.push(entry);
              else mismatched.push(entry);
            });

            if (mismatched.length > 0) {
              // Tentatively check whether General / other matching tabs can absorb mismatched items after slot adjustment
              const newGenCap = Math.max(0, state.stashTabMeta[0].slots + state.stashTabMeta[editIdx].slots - nextSlots);
              const genFreeAfter = Math.max(0, newGenCap - curTabs[0].length);
              if (mismatched.length > genFreeAfter) {
                // Might still fit via stacking or other matching tabs, let's simulate!
                const simArr = curTabs[0].map(e => (e && typeof e === "object" ? { ...e } : e));
                let simFail = false;
                for (const entry of mismatched) {
                  const id = getEntryId(entry);
                  let rem = getEntryQty(entry);
                  if (isStackableMaterial(id)) {
                    for (let k = 0; k < simArr.length && rem > 0; k++) {
                      if (getEntryId(simArr[k]) === id && getEntryQty(simArr[k]) < MAX_MAT_STACK) {
                        const add = Math.min(rem, MAX_MAT_STACK - getEntryQty(simArr[k]));
                        simArr[k] = { id, qty: getEntryQty(simArr[k]) + add };
                        rem -= add;
                      }
                    }
                    while (rem > 0 && simArr.length < newGenCap) {
                      const add = Math.min(rem, MAX_MAT_STACK);
                      simArr.push({ id, qty: add });
                      rem -= add;
                    }
                  } else {
                    while (rem > 0 && simArr.length < newGenCap) {
                      simArr.push(id);
                      rem--;
                    }
                  }
                  if (rem > 0) { simFail = true; break; }
                }
                if (simFail) {
                  return toast(`Cannot filter out ${mismatched.length} existing item(s) — not enough space in ${getTabMeta(0).name}!`, "bad");
                }
              }
            }

            state.stashTabMeta[editIdx].name = nextName;
            state.stashTabMeta[editIdx].color = nextColor;
            state.stashTabMeta[editIdx].slots = nextSlots;
            state.stashTabMeta[editIdx].filters = nextFilters;
            curTabs[editIdx] = kept;
            ensureStashTabs(state);

            // Re-route mismatched items into matching filtered tabs or General
            if (mismatched.length > 0) {
              mismatched.forEach(entry => {
                const id = getEntryId(entry);
                const qty = getEntryQty(entry);
                if (id && qty > 0) addItemToVaultSmart(id, qty);
              });
              toast(`✅ Updated "${nextName}" & moved ${mismatched.length} non-matching stack(s) to General!`, "good");
            } else {
              toast(`✅ Updated "${nextName}" (${nextSlots} slots)!`, "good");
            }
          } else {
            curTabs.push([]);
            state.stashTabMeta.push({
              name: nextName,
              slots: nextSlots,
              filters: nextFilters,
              color: nextColor,
              isGeneral: false
            });
            state.activeStashTab = curTabs.length - 1;
            ensureStashTabs(state);
            toast(`✨ Created tab "${nextName}" with ${nextSlots} slots!`, "gold");
          }

          persistVaultChange();
          closeVaultTabModal();
          if (vaultTabModalState.box) renderDistrictStash(vaultTabModalState.box);
          renderSheet();
        };
      }

      modal.classList.remove("hidden");
    }

    function renderDistrictStash(box) {
      const tabs = ensureStashTabs();
      const activeIdx = state.activeStashTab;
      const activeTabArr = tabs[activeIdx];
      const activeMeta = getTabMeta(activeIdx);
      const activeColor = VAULT_TAB_COLORS[activeMeta.color] || VAULT_TAB_COLORS.amber;
      const activeCap = getTabSlotCapacity(activeIdx);
      const upgradeCost = getNextVaultSlotUpgradeCost();
      const totalGold = (state.gold || 0) + (state.vaultGold || 0);
      const canBuySlots = totalGold >= upgradeCost;
      const totalUsed = tabs.reduce((sum, t) => sum + t.length, 0);
      const totalCap = state.vaultCapacity || 20;
      const generalFree = getGeneralFreeSlots();
      const generalCap = getTabSlotCapacity(0);

      const tabButtonsHtml = tabs.map((tabArr, idx) => {
        const on = idx === activeIdx;
        const meta = getTabMeta(idx);
        const cap = getTabSlotCapacity(idx);
        const col = VAULT_TAB_COLORS[meta.color] || VAULT_TAB_COLORS.amber;
        const filterIcons = (!meta.isGeneral && meta.filters.length)
          ? meta.filters.slice(0, 3).map(fid => VAULT_ITEM_TYPES.find(t => t.id === fid)?.icon || "").join("")
          : (meta.isGeneral ? "🏛️" : "📦");
        return `
          <div class="inline-flex items-stretch rounded-lg border overflow-hidden transition ${on ? col.activeCls : col.idleCls}">
            <button type="button" data-stash-tab="${idx}" class="stash-tab-btn px-2.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition" title="View ${meta.name} (${formatVaultFilterNames(idx)}) • Drop items here to move">
              <span>${filterIcons}</span>
              <span class="truncate max-w-[110px]">${meta.name}</span>
              <span class="text-[10px] opacity-85">(${tabArr.length}/${cap})</span>
            </button>
            <button type="button" data-stash-gear="${idx}" class="stash-gear-btn px-1.5 py-1.5 border-l border-white/10 hover:bg-white/15 text-[11px] opacity-85 hover:opacity-100 transition" title="Configure ${meta.name} (Name, Color, Slots &amp; Filters)">
              ⚙️
            </button>
          </div>
        `;
      }).join("");

      const activeFilterBadgesHtml = activeMeta.isGeneral
        ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border ${activeColor.badgeCls}">🏛️ General Fallback (All Item Types)</span>`
        : (activeMeta.filters.length
          ? activeMeta.filters.map(fid => {
              const info = VAULT_ITEM_TYPES.find(t => t.id === fid);
              return `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border ${activeColor.badgeCls}">${info?.icon || "📦"} ${info?.label || fid}</span>`;
            }).join("")
          : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border ${activeColor.badgeCls}">📦 Unfiltered (Accepts All Types)</span>`);

      const matchingBackpackCount = (!activeMeta.isGeneral && activeMeta.filters.length)
        ? state.backpack.filter(e => {
            const it = ITEMS_DB[getEntryId(e)];
            return it && activeMeta.filters.includes(it.type || "valuable");
          }).length
        : 0;

      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h3 class="font-display text-xl font-bold ${state.hardcore ? "text-rose-300" : "text-amber-300"}">${state.hardcore ? "💀 Hardcore Personal Vault" : "Shared Account Vault"}</h3>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-1 rounded-full bg-stone-950 border ${state.hardcore ? "border-rose-700/50 text-rose-300" : "border-emerald-700/40 text-emerald-300"} text-xs font-semibold">
              Total Stored: ${totalUsed} / ${totalCap}
            </span>
            <span class="px-2.5 py-1 rounded-full bg-stone-950 border border-amber-700/40 text-xs font-semibold text-amber-200">
              General Free: ${generalFree} / ${generalCap}
            </span>
          </div>
        </div>
        <p class="text-xs ${state.hardcore ? "text-rose-300/90" : "text-emerald-300/90"} mb-4">${state.hardcore
          ? `🔒 Private to <strong>${state.name}</strong> only — isolated from the Shared Account Vault. If this Hardcore hero falls in battle, this vault is lost with them!`
          : `🛡️ 100% SAFE from death &amp; shared across ALL standard heroes! Expand total Vault slots (+20), create custom tabs from your General pool, and click ⚙️ to set auto-filters &amp; colors.`}</p>

        <!-- Gold Vault -->
        <div class="p-4 rounded-xl bg-stone-950 border border-amber-600/40 mb-4">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div class="text-sm">Vaulted Gold: <strong class="font-display text-lg text-amber-300">🪙 ${state.vaultGold} GP</strong></div>
            <div class="text-xs text-stone-400">Carried Gold: <strong class="text-amber-200">${state.gold} GP</strong></div>
          </div>
          <div class="flex flex-wrap gap-2 items-center text-xs">
            <span class="text-stone-400 font-semibold">Deposit:</span>
            <button data-dep="10" class="v-dep px-2.5 py-1 rounded bg-emerald-900 hover:bg-emerald-800 text-emerald-100">10</button>
            <button data-dep="50" class="v-dep px-2.5 py-1 rounded bg-emerald-900 hover:bg-emerald-800 text-emerald-100">50</button>
            <button data-dep="all" class="v-dep px-2.5 py-1 rounded bg-emerald-800 hover:bg-emerald-700 text-emerald-50 font-bold">All</button>
            <span class="text-stone-400 font-semibold ml-2">Withdraw:</span>
            <button data-wd="10" class="v-wd px-2.5 py-1 rounded bg-amber-900 hover:bg-amber-800 text-amber-100">10</button>
            <button data-wd="50" class="v-wd px-2.5 py-1 rounded bg-amber-900 hover:bg-amber-800 text-amber-100">50</button>
            <button data-wd="all" class="v-wd px-2.5 py-1 rounded bg-amber-800 hover:bg-amber-700 text-amber-50 font-bold">All</button>
          </div>
        </div>

        <!-- Stash Tab Bar + Expand Slots / Create Tab Actions -->
        <div class="space-y-2.5 pb-3 mb-4 border-b border-amber-700/30">
          <div class="flex flex-wrap items-center gap-1.5">${tabButtonsHtml}</div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button id="btn-create-vault-tab" type="button" class="px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
              generalFree > 0
                ? "bg-emerald-950/90 hover:bg-emerald-900 border-emerald-500/60 text-emerald-200"
                : "bg-stone-900 border-stone-700 text-stone-500 cursor-not-allowed"
            }" ${generalFree > 0 ? "" : "disabled"} title="${generalFree > 0 ? `Allocate slots from your ${generalFree} free General slots into a new custom tab` : "No free General slots left to allocate — Expand Vault (+20 Slots) first"}">
              ➕ New Tab ${generalFree > 0 ? `(${generalFree} free to allocate)` : "(0 free)"}
            </button>
            <button id="btn-unlock-stash-tab" type="button" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              canBuySlots ? "btn-gold shadow" : "bg-stone-900 border border-stone-700 text-stone-500 cursor-not-allowed"
            }" ${canBuySlots ? "" : "disabled"} title="Adds +20 General Vault Slots (${totalCap} → ${totalCap + 20}). Uses Carried + Vaulted Gold (${totalGold} GP total)">
              🔓 +20 Vault Slots (${upgradeCost.toLocaleString()} GP)
            </button>
          </div>
        </div>

        <!-- Active Stash Tab vs Backpack -->
        <div class="mb-3 px-3 py-2 rounded-lg bg-stone-950/75 border border-stone-800 text-[11px] text-stone-300 flex flex-wrap items-center justify-between gap-2">
          <span>🔒 Vault items are locked to your <strong>Hero Only</strong> by default. Click <strong>🔒 Hero</strong> on any item (or unlock a tab) to let companions craft, study scrolls, or equip upgrades from it.</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-3 rounded-xl bg-stone-950/55 border ${activeColor.panelBorder}">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <h4 class="font-display text-xs uppercase text-amber-300 font-bold">${activeMeta.name} (${activeTabArr.length} / ${activeCap})</h4>
              <div class="flex flex-wrap items-center gap-1.5">
                ${activeTabArr.length > 0 ? (() => {
                  const anyLocked = activeTabArr.some(e => !isVaultEntryShared(e));
                  return `<button id="btn-toggle-tab-lock" type="button" class="px-2 py-0.5 rounded border text-[10px] font-bold transition ${
                    anyLocked
                      ? "bg-emerald-950/90 hover:bg-emerald-900 border-emerald-500/60 text-emerald-200"
                      : "bg-stone-900 hover:bg-stone-800 border-stone-600 text-stone-200"
                  }" title="${anyLocked ? "Allow party companions to use all items in this tab" : "Lock all items in this tab to your Hero only"}">${anyLocked ? "🔓 Unlock Tab" : "🔒 Lock Tab"}</button>`;
                })() : ""}
                ${matchingBackpackCount > 0 ? `<button id="btn-deposit-matching" type="button" class="px-2 py-0.5 rounded bg-emerald-900/90 hover:bg-emerald-800 border border-emerald-500/60 text-[10px] font-bold text-emerald-100">📥 Deposit Matching (${matchingBackpackCount})</button>` : ""}
                <button id="btn-edit-active-tab" type="button" class="px-2 py-0.5 rounded bg-stone-900 hover:bg-stone-800 border border-stone-700 text-[10px] font-semibold text-stone-300">⚙️ Edit Tab</button>
              </div>
            </div>
            <div class="flex flex-wrap gap-1 mb-2.5">${activeFilterBadgesHtml}</div>
            <div id="stash-items-list" class="space-y-1.5 max-h-64 overflow-y-auto pr-1"></div>
          </div>
          <div class="p-3 rounded-xl bg-stone-950/55 border border-stone-800">
            <h4 class="font-display text-xs uppercase text-sky-400 font-bold mb-2">Deposit From Backpack (${state.backpack.length} / 12)</h4>
            <div id="stash-pack-list" class="space-y-1.5 max-h-64 overflow-y-auto pr-1"></div>
          </div>
        </div>
      `;

      // Gold Deposit / Withdraw
      box.querySelectorAll(".v-dep").forEach(b => b.onclick = () => {
        const amt = b.dataset.dep === "all" ? state.gold : Math.min(state.gold, parseInt(b.dataset.dep, 10));
        if (amt <= 0) return;
        state.gold -= amt; state.vaultGold += amt;
        persistVaultChange();
        renderDistrictStash(box); renderSheet();
      });
      box.querySelectorAll(".v-wd").forEach(b => b.onclick = () => {
        const amt = b.dataset.wd === "all" ? state.vaultGold : Math.min(state.vaultGold, parseInt(b.dataset.wd, 10));
        if (amt <= 0) return;
        state.vaultGold -= amt; state.gold += amt;
        persistVaultChange();
        renderDistrictStash(box); renderSheet();
      });

      // Stash Tab Switching + Drag-Onto-Tab Transfer (respecting auto-filters & slot caps)
      box.querySelectorAll(".stash-tab-btn").forEach(btn => {
        const targetTabIdx = parseInt(btn.dataset.stashTab, 10);
        btn.onclick = () => {
          state.activeStashTab = targetTabIdx;
          renderDistrictStash(box);
        };
        btn.addEventListener("dragover", (e) => {
          if (!dragStackInfo) return;
          e.preventDefault();
          const srcArr = getContainerArray(dragStackInfo.container);
          const srcId = getEntryId(srcArr?.[dragStackInfo.index]);
          const ok = srcId && doesTabAcceptItem(targetTabIdx, srcId);
          btn.classList.add("ring-2", ok ? "ring-emerald-400" : "ring-rose-500");
        });
        btn.addEventListener("dragleave", () => {
          btn.classList.remove("ring-2", "ring-emerald-400", "ring-rose-500");
        });
        btn.addEventListener("drop", (e) => {
          e.preventDefault();
          btn.classList.remove("ring-2", "ring-emerald-400", "ring-rose-500");
          if (!dragStackInfo) return;
          const { container, index: srcIdx } = dragStackInfo;
          dragStackInfo = null;
          const dstKey = `stash:${targetTabIdx}`;
          if (container === dstKey) return;
          const srcArr = getContainerArray(container);
          const srcEntry = srcArr?.[srcIdx];
          if (!srcEntry) return;
          const id = getEntryId(srcEntry);
          const qty = getEntryQty(srcEntry);
          const targetMeta = getTabMeta(targetTabIdx);
          const targetCap = getTabSlotCapacity(targetTabIdx);
          if (!doesTabAcceptItem(targetTabIdx, id)) {
            return toast(`⛔ "${targetMeta.name}" only accepts: ${formatVaultFilterNames(targetTabIdx)}!`, "bad");
          }
          const added = addItemToContainer(dstKey, id, qty, targetCap, container.startsWith("stash") ? isVaultEntryShared(srcEntry) : false);
          if (added <= 0) return toast(`"${targetMeta.name}" is full (${tabs[targetTabIdx].length}/${targetCap})!`, "bad");
          if (added >= qty) srcArr.splice(srcIdx, 1);
          else srcArr[srcIdx] = container.startsWith("stash") ? makeVaultEntry(id, qty - added, isVaultEntryShared(srcEntry)) : { id, qty: qty - added };
          persistVaultChange();
          toast(`Moved ${added}x ${ITEMS_DB[id].name} → ${targetMeta.name}!`, "good");
          renderDistrictStash(box);
          renderSheet();
        });
      });

      // Gear Icon Buttons + Create New Tab + Edit Active Tab + Tab-wide Lock Toggle
      box.querySelector("#btn-toggle-tab-lock")?.addEventListener("click", () => {
        if (!activeTabArr.length) return;
        const unlockAll = activeTabArr.some(e => !isVaultEntryShared(e));
        for (let i = 0; i < activeTabArr.length; i++) {
          setVaultEntryShared(activeTabArr, i, unlockAll);
        }
        sfx("click");
        persistVaultChange();
        toast(unlockAll ? `🔓 Unlocked all items in "${activeMeta.name}" for party companions!` : `🔒 Locked "${activeMeta.name}" to Hero Only.`, unlockAll ? "good" : "info");
        renderDistrictStash(box);
        renderSheet();
      });
      box.querySelectorAll(".stash-gear-btn").forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.dataset.stashGear, 10);
          sfx("click");
          openVaultTabModal(idx, box);
        };
      });
      box.querySelector("#btn-create-vault-tab")?.addEventListener("click", () => {
        sfx("click");
        openVaultTabModal(null, box);
      });
      box.querySelector("#btn-edit-active-tab")?.addEventListener("click", () => {
        sfx("click");
        openVaultTabModal(activeIdx, box);
      });
      box.querySelector("#btn-deposit-matching")?.addEventListener("click", () => {
        let movedCount = 0;
        for (let i = state.backpack.length - 1; i >= 0; i--) {
          const entry = state.backpack[i];
          const id = getEntryId(entry);
          const qty = getEntryQty(entry);
          const it = ITEMS_DB[id];
          if (!it || !activeMeta.filters.includes(it.type || "valuable")) continue;
          const res = addItemToVaultSmart(id, qty);
          if (res.added > 0) {
            movedCount += res.added;
            if (res.added >= qty) state.backpack.splice(i, 1);
            else state.backpack[i] = { id, qty: qty - res.added };
          }
        }
        if (movedCount <= 0) return toast("Matching vault tabs & General are full!", "bad");
        sfx("coin");
        persistVaultChange();
        toast(`📥 Auto-deposited ${movedCount} matching item(s)!`, "good");
        renderDistrictStash(box); renderSheet();
      });

      // Upgrade Total Vault Slots (+20 General Slots: 500, 1000, 2000, 4000...)
      const unlockBtn = box.querySelector("#btn-unlock-stash-tab");
      if (unlockBtn) {
        unlockBtn.onclick = () => {
          const cost = getNextVaultSlotUpgradeCost();
          const curTotalGold = (state.gold || 0) + (state.vaultGold || 0);
          if (curTotalGold < cost) return toast(`Need ${cost.toLocaleString()} GP to expand Vault (+20 Slots)!`, "bad");
          spendGoldWithVault(cost);
          state.vaultCapacity = (state.vaultCapacity || 20) + 20;
          ensureStashTabs(state);
          persistVaultChange();
          toast(`🔓 Expanded Vault to ${state.vaultCapacity} Total Slots (+20 in ${getTabMeta(0).name})!`, "gold");
          addLog(`Expanded Vault by +20 Slots (${state.vaultCapacity} total) for ${cost.toLocaleString()} GP.`, "gold");
          renderDistrictStash(box);
          renderSheet();
        };
      }

      // Active Stash Tab Items
      const activeContainerKey = `stash:${activeIdx}`;
      const sList = box.querySelector("#stash-items-list");
      if (!activeTabArr.length) {
        sList.innerHTML = `<div class="text-xs text-stone-500 italic p-3 text-center">"${activeMeta.name}" is empty (0/${activeCap} slots used).</div>`;
      } else {
        activeTabArr.forEach((entry, i) => {
          const id = getEntryId(entry);
          const qty = getEntryQty(entry);
          const shared = isVaultEntryShared(entry);
          const it = ITEMS_DB[id];
          if (!it) return;
          const r = document.createElement("div");
          r.className = `flex items-center justify-between gap-2 p-2 rounded-lg text-xs cursor-grab active:cursor-grabbing border ${
            shared ? "bg-emerald-950/20 border-emerald-700/60" : "bg-stone-950 border-stone-800"
          }`;
          r.innerHTML = `<div class="flex items-center gap-2 min-w-0">${renderItemThumbHtml(it, "w-8 h-8", "text-base")}<div class="min-w-0"><div data-item-name class="font-bold text-amber-200 inline-block">${it.name}${qty > 1 ? ` <span class="px-1.5 py-0.5 rounded bg-amber-900/80 text-[10px]">x${qty}</span>` : ""}</div><div class="text-[10px] text-stone-400 truncate">${it.desc}</div></div></div>
            <div class="flex items-center gap-1 shrink-0">
              <button data-act="toggle_lock" type="button" class="px-2 py-1 rounded border text-[10px] font-bold transition ${
                shared
                  ? "bg-emerald-950/90 hover:bg-emerald-900 border-emerald-500/70 text-emerald-200"
                  : "bg-stone-900 hover:bg-stone-800 border-stone-700 text-stone-300"
              }" title="${shared ? "Unlocked for Party (crafting, scrolls & gear) — click to lock to Hero Only" : "Locked to Hero Only — click to unlock for Party"}">${shared ? "🔓 Party" : "🔒 Hero"}</button>
              <button data-act="withdraw" type="button" class="px-2.5 py-1 rounded bg-sky-900 hover:bg-sky-800 text-sky-100 text-[11px]">Withdraw</button>
            </div>`;
          attachStackInteractions(r, activeContainerKey, i);
          bindItemTooltip(r.querySelector("[data-item-name]"), id, { qty, slotLabel: `${activeMeta.name} • ${shared ? "Party Shared" : "Hero Locked"}` });
          r.querySelector('[data-act="toggle_lock"]').onclick = (ev) => {
            ev.stopPropagation();
            setVaultEntryShared(activeTabArr, i, !shared);
            sfx("click");
            persistVaultChange();
            toast(!shared ? `🔓 Unlocked ${it.name} for party companions!` : `🔒 Locked ${it.name} to Hero Only.`, !shared ? "good" : "info");
            renderDistrictStash(box);
          };
          r.querySelector('[data-act="withdraw"]').onclick = () => {
            const added = addItemToContainer("backpack", id, qty, 12);
            if (added <= 0) return toast("Backpack full (12/12)!", "bad");
            if (added >= qty) activeTabArr.splice(i, 1);
            else activeTabArr[i] = makeVaultEntry(id, qty - added, shared);
            persistVaultChange();
            renderDistrictStash(box); renderSheet();
          };
          sList.appendChild(r);
        });
      }

      // Deposit from Backpack using Smart Auto-Filter Routing (matching filtered tab first, then General)
      const pList = box.querySelector("#stash-pack-list");
      if (!state.backpack.length) {
        pList.innerHTML = `<div class="text-xs text-stone-500 italic p-3 text-center">Backpack is empty.</div>`;
      } else {
        state.backpack.forEach((entry, i) => {
          const id = getEntryId(entry);
          const qty = getEntryQty(entry);
          const it = ITEMS_DB[id];
          if (!it) return;
          const destLabel = getSmartDepositTargetLabel(id);
          const r = document.createElement("div");
          r.className = "flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-950 border border-stone-800 text-xs cursor-grab active:cursor-grabbing";
          r.innerHTML = `<div class="flex items-center gap-2 min-w-0">${renderItemThumbHtml(it, "w-8 h-8", "text-base")}<div class="min-w-0"><div data-item-name class="font-bold text-stone-200 inline-block">${it.name}${qty > 1 ? ` <span class="px-1.5 py-0.5 rounded bg-amber-900/80 text-[10px]">x${qty}</span>` : ""}</div><div class="text-[10px] text-stone-400 truncate">${ITEM_TYPE_META[it.type]?.label || it.type || "Item"} &bull; → ${destLabel}</div></div></div>
            <button class="px-2.5 py-1 rounded bg-emerald-900 hover:bg-emerald-800 text-emerald-100 text-[11px] shrink-0">Deposit</button>`;
          attachStackInteractions(r, "backpack", i);
          bindItemTooltip(r.querySelector("[data-item-name]"), id, { qty, slotLabel: "Backpack" });
          r.querySelector("button").onclick = () => {
            const res = addItemToVaultSmart(id, qty);
            if (res.added <= 0) return toast(`Vault is full (${totalUsed}/${totalCap})! Expand Vault (+20 Slots) to store more.`, "bad");
            if (res.added >= qty) state.backpack.splice(i, 1);
            else state.backpack[i] = { id, qty: qty - res.added };
            persistVaultChange();
            const destNames = res.destinations.map(d => d.name).join(" + ");
            toast(`Stored ${res.added}x ${it.name} → ${destNames}`, "good");
            renderDistrictStash(box); renderSheet();
          };
          pList.appendChild(r);
        });
      }
    }
    function renderDistrictTemple(box) {
      const hasStJude = state.discoveredQuests.includes("st_jude");
      const alreadyBlessed = !!(state.templeBlessed || state.blessing);
      const blessDisabledCls = "bg-stone-800/80 border border-stone-700 text-stone-400 cursor-not-allowed";
      const PartyMod = window.OAKHAVEN?.Party;
      if (PartyMod) PartyMod.ensurePartyState(state, ITEMS_DB);
      const deadList = Array.isArray(state.deadParty) ? state.deadParty : [];
      const hcMemorial = Array.isArray(state.fallenMemorial) ? state.fallenMemorial : [];
      const townGoldNow = getTownGold();

      const prayerCost = getEffectiveTempleCost(5);
      const blessCost = getEffectiveTempleCost(25);
      box.innerHTML = `
        <h3 class="font-display text-xl font-bold text-amber-300 mb-1">The Temple of the Dawn</h3>
        <p class="text-xs text-stone-400 mb-4">Sanctuary of healing, blessings, and soul-resurrection. High Priestess Selene tends the golden brazier.</p>

        <div class="p-4 rounded-xl bg-stone-950/80 border border-amber-600/40 mb-4">
          <div class="flex items-center justify-between gap-2">
            <div class="font-display text-sm font-bold text-amber-200">High Priestess Selene</div>
            <button id="btn-speak-selene" type="button" class="px-2 py-0.5 rounded-lg bg-stone-900 hover:bg-amber-950/80 border border-amber-700/40 text-[11px] text-amber-200 transition" title="Hear High Priestess Selene speak">🔊 Speak</button>
          </div>
          <p class="font-story text-base text-stone-200 mt-1 mb-3">
            "May the Dawn guard your steps. Should you fall in the dark, our bells will summon your spirit back to this altar—though whatever gold and gear you carried will be lost."
          </p>
          ${!hasStJude ? `<button id="btn-selene-quest" class="px-4 py-2 rounded-lg btn-gold text-xs">☀️ Ask about the Quarantined Abbey (New Quest)</button>` : `<span class="text-xs text-emerald-400">✓ You have accepted Selene's lead to St. Jude's Catacombs.</span>`}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div class="p-3.5 rounded-xl bg-stone-950 border border-stone-800 flex flex-col justify-between gap-2">
            <div><div class="font-display text-sm font-bold text-emerald-300">Prayer of Mending</div><p class="text-[11px] text-stone-400 mt-1">Restore full HP, MP, and Luck.</p></div>
            <button id="btn-temple-heal" class="w-full py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-100 text-xs font-bold">Pray (${prayerCost} GP)</button>
          </div>
          <div class="p-3.5 rounded-xl bg-stone-950 border border-stone-800 flex flex-col justify-between gap-2">
            <div><div class="font-display text-sm font-bold text-amber-300">Blessing of Aegis</div><p class="text-[11px] text-stone-400 mt-1">Gain +1 AC for your next adventure. (1 blessing between quests)</p></div>
            <button id="btn-bless-ac" ${alreadyBlessed ? "disabled" : ""} class="w-full py-2 rounded-lg text-xs ${alreadyBlessed ? blessDisabledCls : "btn-gold"}">${alreadyBlessed ? (state.blessing === "ac" ? "✓ Blessed (+1 AC) • Quest First" : "Already Blessed • Quest First") : `Bless (${blessCost} GP)`}</button>
          </div>
          <div class="p-3.5 rounded-xl bg-stone-950 border border-stone-800 flex flex-col justify-between gap-2">
            <div><div class="font-display text-sm font-bold text-purple-300">Blessing of Fortune</div><p class="text-[11px] text-stone-400 mt-1">Gain +1 Luck for your next adventure. (1 blessing between quests)</p></div>
            <button id="btn-bless-luck" ${alreadyBlessed ? "disabled" : ""} class="w-full py-2 rounded-lg text-xs ${alreadyBlessed ? blessDisabledCls : "btn-gold"}">${alreadyBlessed ? (state.blessing === "luck" ? "✓ Blessed (+1 Luck) • Quest First" : "Already Blessed • Quest First") : `Bless (${blessCost} GP)`}</button>
          </div>
        </div>

        ${(!state.hardcore && deadList.length > 0) ? `
          <div class="p-4 rounded-xl bg-stone-950/90 border border-rose-700/50 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-display text-sm font-bold text-rose-300">🕯️ Altar of Dawn Resurrection</h4>
              <span class="text-[11px] text-stone-400">Gold Available: <strong class="text-amber-300">${townGoldNow} GP</strong></span>
            </div>
            <p class="text-[11px] text-stone-400">Fallen companions remain lost until revived at this altar (75 GP &times; companion level).</p>
            <div class="space-y-2">
              ${deadList.map(dc => {
                const cost = PartyMod?.getCompanionResurrectCost ? PartyMod.getCompanionResurrectCost(dc) : Math.max(50, (dc.level || 1) * 75);
                const partyFull = (state.party || []).length >= (PartyMod?.MAX_COMPANIONS || 5);
                const canAfford = townGoldNow >= cost && !partyFull;
                return `
                  <div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-stone-900/90 border border-stone-800 text-xs">
                    <div class="min-w-0">
                      <div class="font-bold text-amber-200">${dc.name} <span class="text-stone-400 font-normal">(Lv.${dc.level} ${dc.className})</span></div>
                      <div class="text-[10px] text-rose-300/90">Fallen: ${dc.deathCause || "Slain in battle"}</div>
                    </div>
                    <button type="button" data-res-comp="${dc.id}" ${canAfford ? "" : "disabled"} class="px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 ${
                      canAfford ? "btn-gold" : "bg-stone-800 text-stone-500 border border-stone-700 cursor-not-allowed"
                    }">${partyFull ? "Party Full" : `☀️ Resurrect (${cost} GP)`}</button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        ` : (state.hardcore && hcMemorial.length > 0 ? `
          <div class="p-4 rounded-xl bg-stone-950/90 border border-rose-900/60 space-y-2">
            <h4 class="font-display text-sm font-bold text-rose-400">💀 Hardcore Fallen Memorial</h4>
            <p class="text-[11px] text-stone-400">In Hardcore mode, fallen companions cannot be resurrected.</p>
            <div class="space-y-1">
              ${hcMemorial.map(m => `<div class="text-xs text-stone-300">🪦 <strong class="text-rose-200">${m.name}</strong> (Lv.${m.level} ${m.className}) — <span class="text-stone-400">${m.cause || "Fell in battle"}</span></div>`).join("")}
            </div>
          </div>
        ` : "")}
      `;

      box.querySelectorAll("[data-res-comp]").forEach(btn => {
        btn.onclick = () => {
          const res = PartyMod?.resurrectDeadCompanion?.(state, btn.dataset.resComp, getPartyUiContext());
          if (res && !res.ok && res.msg) toast(res.msg, "bad");
          renderDistrictTemple(box);
          renderSheet();
        };
      });

      const seleneQuote = "May the Dawn guard your steps. Should you fall in the dark, our bells will summon your spirit back to this altar—though whatever gold and gear you carried will be lost.";
      const seleneBtn = box.querySelector("#btn-speak-selene");
      if (seleneBtn) seleneBtn.onclick = () => window.OAKHAVEN_NARRATOR?.speakAs("selene", seleneQuote, { name: "High Priestess Selene", role: "High Priestess" });
      if (lastTownAutoSpokenKey !== "temple:selene") {
        lastTownAutoSpokenKey = "temple:selene";
        window.OAKHAVEN_NARRATOR?.speakAs("selene", seleneQuote, { name: "High Priestess Selene", role: "High Priestess", autoOnly: true });
      }

      const sq = box.querySelector("#btn-selene-quest");
      if (sq) sq.onclick = () => { discoverAdventure("st_jude", "High Priestess Selene"); renderDistrictTemple(box); };

      box.querySelector("#btn-temple-heal").onclick = () => {
        if (getTownGold() < prayerCost) return toast(`Need ${prayerCost} GP for a Temple offering.`, "bad");
        spendGoldWithVault(prayerCost);
        const d = getDerived(state);
        state.hp = d.maxHp; state.mp = d.maxMp; state.currentLuck = d.maxLuck;
        toast("Golden light restores your HP, MP & Luck!", "good");
        renderSheet();
      };
      box.querySelector("#btn-bless-ac").onclick = () => {
        if (state.templeBlessed || state.blessing) {
          return toast("You've already received a Temple blessing! Embark on a quest before receiving another.", "info");
        }
        if (getTownGold() < blessCost) return toast(`Need ${blessCost} GP.`, "bad");
        spendGoldWithVault(blessCost);
        state.blessing = "ac";
        state.templeBlessed = true;
        sfx("heal");
        toast("Blessed with +1 AC for your next adventure!", "gold");
        addLog(`Received Blessing of Aegis (+1 AC) at the Temple of the Dawn (-${blessCost} GP).`, "gold");
        renderDistrictTemple(box); renderTown(); renderSheet();
      };
      box.querySelector("#btn-bless-luck").onclick = () => {
        if (state.templeBlessed || state.blessing) {
          return toast("You've already received a Temple blessing! Embark on a quest before receiving another.", "info");
        }
        if (getTownGold() < blessCost) return toast(`Need ${blessCost} GP.`, "bad");
        spendGoldWithVault(blessCost);
        state.blessing = "luck";
        state.templeBlessed = true;
        state.currentLuck = getDerived(state).maxLuck;
        sfx("heal");
        toast("Blessed with +1 Luck for your next adventure!", "gold");
        addLog(`Received Blessing of Fortune (+1 Luck) at the Temple of the Dawn (-${blessCost} GP).`, "gold");
        renderDistrictTemple(box); renderTown(); renderSheet();
      };
    }

    /* ------------------------------------------------------------
       8. ADVENTURE ENGINE, SKILL CHECKS, COMBAT & DEATH
       ------------------------------------------------------------ */
    function startAdventure(advId) {
      const adv = ADVENTURES[advId];
      if (!adv) return;
      if (state.completedQuests[advId]) {
        return toast("You have already completed this adventure! Check your Hero Journal for its record.", "info");
      }
      window.OAKHAVEN_NARRATOR?.stop(true);
      lastNarratedPageKey = "";
      closeBuildingModal();
      stopAutoWalk();
      state.mode = "adventure";
      if (!adv.isRandomEncounter) {
        state.outskirtsExpedition = null;
        state.innRested = false;
        state.templeBlessed = false;
      }
      state.activeAdv = { id: advId, page: 1, codewords: [], entered: [], defeated: [], dead: false, classAbilityUsed: false, torchLit: false, itemCharges: {}, lootItems: [], lootGold: 0, lootXp: 0 };
      activeCombat = null;
      sfx("quest");
      bgm("adventure");
      if (window.OAKHAVEN_AUDIO?.resolveAmbienceForContext) {
        const expZone = state.outskirtsExpedition?.zoneId || "";
        const hint = `${adv.title || ""} ${adv.subtitle || ""} ${adv.summary || ""}`;
        amb(window.OAKHAVEN_AUDIO.resolveAmbienceForContext(state.outskirtsExpedition?.currentMapId, expZone, hint));
      }
      document.getElementById("town-hub-view").classList.add("hidden");
      document.getElementById("adventure-view").classList.remove("hidden");
      clearPendingPartyMove(true);
      addLog(`Embarked on ${adv.title}!`, "gold");
      goToAdvPage(1);
    }

    function goToAdvPage(pageNum, banner = null) {
      const adv = ADVENTURES[state.activeAdv.id];
      const page = adv.pages[pageNum];
      if (!page) return toast(`Error: Page ${pageNum} missing!`, "bad");

      activeCombat = null;
      state.activeAdv.page = pageNum;
      if (pageNum > 1) sfx("page");

      if (page.onEnter && !state.activeAdv.entered.includes(pageNum)) {
        state.activeAdv.entered.push(pageNum);
        applyAdvEffect(page.onEnter);
      }

      if (state.hp <= 0) {
        triggerDeath();
        return;
      }

      if (page.enemy && !state.activeAdv.defeated.includes(pageNum)) {
        initCombat(page.enemy, pageNum);
      }

      if (page.ending && !state.activeAdv.entered.includes(`end_${pageNum}`)) {
        state.activeAdv.entered.push(`end_${pageNum}`);
        const endScale = getCombatScaling(state).rewardMult || 1;
        const legendBonus = getHallOfLegendsBonus();
        const lockGoldMult = partyHasSkill("Lockpicking") ? 0.15 : 0;
        const loreXpMult = partyHasSkill("Lore") ? 0.10 : 0;
        const hcGoldMult = (state.hardcore ? 1.25 : 1) + legendBonus.goldPct + lockGoldMult;
        const hcXpMult = (state.hardcore ? 1.20 : 1) + legendBonus.xpPct + loreXpMult;
        const endGold = Math.round((page.ending.gold || 0) * endScale * hcGoldMult);
        const endXp = Math.round((page.ending.xp || 0) * endScale * hcXpMult);
        if (endGold > 0) {
          if (window.OAKHAVEN?.Party?.splitPartyGold) {
            window.OAKHAVEN.Party.splitPartyGold(state, endGold, getPartyUiContext());
          } else {
            state.gold += endGold;
          }
        }
        gainXp(endXp);
        const rawEndItems = [];
        if (adv.isRandomEncounter) {
          const expZone = state.outskirtsExpedition
            ? WILDERNESS_ZONES.find(z => z.id === state.outskirtsExpedition.zoneId)
            : WILDERNESS_ZONES.find(z => (adv.title || "").includes(z.name));
          const pool = (expZone && expZone.bonusMats && expZone.bonusMats.length)
            ? expZone.bonusMats
            : (expZone && expZone.mats) || ["iron_ore", "glowcap_spores", "alchemical_oil"];
          const bonusMat = pool[Math.floor(Math.random() * pool.length)];
          if (bonusMat) rawEndItems.push(bonusMat);
        } else {
          const matCount = (adv.recommendedLevel || 1) >= 5 ? 3 : 2;
          const qContext = `${adv.title || ""} ${adv.subtitle || ""} ${adv.summary || ""}`;
          const cacheMats = window.OAKHAVEN?.pickThemedMaterials ? window.OAKHAVEN.pickThemedMaterials(qContext, matCount) : [];
          cacheMats.forEach(mid => { if (mid) rawEndItems.push(mid); });
        }
        const dropRes = handlePartyLootDrops(rawEndItems);
        const bonusMatIds = dropRes.allDropped;
        if (!Array.isArray(state.activeAdv.lootItems)) state.activeAdv.lootItems = [];
        bonusMatIds.forEach(mid => state.activeAdv.lootItems.push(mid));
        if (!adv.isRandomEncounter) {
          state.completedQuests[adv.id] = page.ending.trophy;
          if (!Array.isArray(state.questJournal)) state.questJournal = [];
          if (!state.questJournal.some(e => e.id === adv.id)) {
            state.questJournal.push({
              id: adv.id,
              title: adv.title,
              subtitle: cleanQuestSubtitle(adv.subtitle),
              endingTitle: page.ending.title || "Victory",
              trophy: page.ending.trophy || "",
              xp: (state.activeAdv.lootXp || 0) + (page.ending.xp || 0),
              gold: (state.activeAdv.lootGold || 0) + (page.ending.gold || 0),
              items: [...(state.activeAdv.lootItems || [])],
              completedAt: new Date().toISOString()
            });
          }
          // Automatically unlock any follow-up chapter in a multi-part quest series
          Object.values(ADVENTURES).forEach(nextAdv => {
            if (nextAdv && nextAdv.reqQuest === adv.id && !state.discoveredQuests.includes(nextAdv.id)) {
              discoverAdventure(nextAdv.id, adv.title);
            }
          });
          state.blessing = null;
          state.innBuff = null;
          if (Array.isArray(state.party) && state.party.length > 0) {
            state.pendingPartyUpkeep = true;
          }
          rollTavernPatrons(); // Refreshes Tavern rumors & travelers after completing a quest!
          window.OAKHAVEN?.Interiors?.resetTavernCrowd();
        }
        state.activeAdv.endingBonusMats = bonusMatIds;
        const matNamesStr = bonusMatIds.length ? ` • Resources: ${bonusMatIds.map(id => ITEMS_DB[id]?.name || id).join(", ")}` : "";
        sfx("victory");
        addLog(`Completed ${adv.title}: ${page.ending.title}! (+${page.ending.xp} XP, +${page.ending.gold} GP${matNamesStr})`, "gold");
      }

      renderAdvPage(banner);
      renderSheet();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function handlePartyLootDrops(itemIds, opts = {}) {
      const ids = (itemIds || []).filter(id => id && ITEMS_DB[id]);
      if (!ids.length) return { heroNames: [], randomShares: [], rollIds: [], allDropped: [] };
      const PartyMod = window.OAKHAVEN?.Party;
      const living = Array.isArray(state?.party)
        ? state.party.filter(c => c && !c.dead && !c.downed && (c.hp || 0) > 0)
        : [];
      if (!PartyMod || living.length === 0) {
        const heroNames = [];
        ids.forEach(id => {
          if (addToPack(id) && ITEMS_DB[id]?.name) heroNames.push(ITEMS_DB[id].name);
        });
        return { heroNames, randomShares: [], rollIds: [], allDropped: ids };
      }

      const pCtx = getPartyUiContext();
      const randomShares = [];
      const rollIds = [];
      const heroNames = [];
      ids.forEach(id => {
        const it = ITEMS_DB[id];
        if (!it) return;
        const t = it.type || "valuable";
        if (t === "material" || t === "consumable" || t === "bomb") {
          const share = PartyMod.distributeRandomPartyItem(id, state, ITEMS_DB, pCtx);
          if (share) {
            randomShares.push(`${it.name} → ${share.winnerName}`);
            if (share.isHero) heroNames.push(it.name);
            addLog(`🎒 Party Forage: ${it.name} went to ${share.winnerName}.`, share.isHero ? "good" : "info");
          }
        } else {
          rollIds.push(id);
        }
      });

      if (rollIds.length > 0 && typeof PartyMod.openPartyLootRollModal === "function") {
        setTimeout(() => {
          PartyMod.openPartyLootRollModal(state, rollIds, pCtx, opts.onRollsDone);
        }, opts.delayMs || 180);
      }
      return { heroNames, randomShares, rollIds, allDropped: ids };
    }

    function applyAdvEffect(eff) {
      if (!eff) return;
      const d = getDerived(state);
      if (eff.cw && !state.activeAdv.codewords.includes(eff.cw)) state.activeAdv.codewords.push(eff.cw);
      if (eff.gold) {
        if (window.OAKHAVEN?.Party?.splitPartyGold) {
          window.OAKHAVEN.Party.splitPartyGold(state, eff.gold, getPartyUiContext());
        } else {
          state.gold += eff.gold;
        }
        if (state.activeAdv) state.activeAdv.lootGold = (state.activeAdv.lootGold || 0) + eff.gold;
      }
      if (eff.xp) {
        gainXp(eff.xp);
        if (state.activeAdv) state.activeAdv.lootXp = (state.activeAdv.lootXp || 0) + eff.xp;
      }
      const gainedIds = [];
      if (eff.item) gainedIds.push(eff.item);
      if (Array.isArray(eff.items)) gainedIds.push(...eff.items);
      const dropRes = handlePartyLootDrops(gainedIds);
      if (state.activeAdv && dropRes.allDropped.length) {
        if (!Array.isArray(state.activeAdv.lootItems)) state.activeAdv.lootItems = [];
        dropRes.allDropped.forEach(id => state.activeAdv.lootItems.push(id));
      }
      const gainedSummary = [...dropRes.heroNames, ...dropRes.randomShares.filter(s => !s.endsWith(`→ ${state.name}`))];
      if (gainedSummary.length && !eff.msg) {
        const gainMsg = `⚒️ Obtained: ${gainedSummary.join(", ")}`;
        toast(gainMsg, "good");
        addLog(gainMsg, "good");
      }
      if (eff.healHp) state.hp = Math.min(d.maxHp, state.hp + eff.healHp);
      if (eff.healMp) state.mp = Math.min(d.maxMp, state.mp + eff.healMp);
      if (eff.dmg) state.hp = Math.max(0, state.hp - eff.dmg);
      if (eff.msg) { toast(eff.msg, eff.dmg ? "bad" : "good"); addLog(eff.msg, eff.dmg ? "bad" : "good"); }
    }

    function openSkillCheckPicker(ch, mode = "check") {
      const modal = document.getElementById("modal-skill-check-picker");
      const body = document.getElementById("skill-check-picker-body");
      if (!modal || !body || !state) {
        return executeAdvChoice(ch, null);
      }

      const closePicker = () => modal.classList.add("hidden");
      const roster = getSkillCheckPartyRoster();
      const isCheckMode = mode === "check" && !!ch.check;
      const c = ch.check || {};
      const reqSkillName = ch.reqSkill || c.skill || null;

      if (isCheckMode) {
        const scaledDc = c.dc + DIFFICULTY.skillDcBonus + Math.floor(Math.max(0, (state.level || 1) - 1) / 3);
        const torchBonus = state.activeAdv?.torchLit ? 2 : 0;
        const anyStandingWithChecks = roster.some(a => !a.downed && getActorTripChecksRemaining(a.key) > 0);

        const evaluated = roster.map(actor => {
          const remaining = getActorTripChecksRemaining(actor.key);
          const statVal = actor.derived?.s?.[c.stat] || 0;
          const trained = !!(c.skill && actor.skills.includes(c.skill));
          const skBonus = trained ? 2 : 0;
          const itemSkBonus = (actor.isHero && c.skill) ? (getSubclassPassiveTotals(state).skillBonuses?.[c.skill] || 0) : 0;
          const disabled = actor.downed || (remaining <= 0 && anyStandingWithChecks);
          const fatigued = !actor.downed && remaining <= 0 && !anyStandingWithChecks;
          const fatiguePenalty = fatigued ? -2 : 0;
          const totalMod = statVal + skBonus + itemSkBonus + torchBonus + fatiguePenalty;
          const passPct = calc2d6PassPct(totalMod, scaledDc);
          return { actor, remaining, statVal, trained, skBonus, itemSkBonus, disabled, fatigued, fatiguePenalty, totalMod, passPct };
        });

        let bestKey = null;
        let bestScore = -9999;
        evaluated.forEach(ev => {
          if (ev.disabled) return;
          const score = ev.totalMod * 100 + ev.remaining * 5 + (ev.actor.isHero ? 1 : 0);
          if (score > bestScore) {
            bestScore = score;
            bestKey = ev.actor.key;
          }
        });

        body.innerHTML = `
          <div class="flex items-start justify-between gap-2 pb-2.5 border-b border-amber-700/35">
            <div class="min-w-0">
              <div class="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                ${c.stat.toUpperCase()} Check${c.skill ? ` • ${c.skill}` : ""} • DC ${scaledDc}
              </div>
              <h3 class="font-display text-lg font-bold text-amber-200 leading-tight">Choose Who Attempts This Check</h3>
            </div>
            <button id="btn-close-skill-picker" type="button" class="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold shrink-0">✕</button>
          </div>
          <p class="font-story text-sm text-stone-200 leading-snug bg-stone-950/75 border border-stone-800 rounded-xl p-2.5">${ch.t}</p>
          <div class="px-2.5 py-1.5 rounded-lg bg-stone-950/85 border ${anyStandingWithChecks ? "border-amber-700/40 text-stone-300" : "border-rose-600/60 text-rose-200"} text-[11px] flex items-center justify-between gap-2 flex-wrap">
            <span>${anyStandingWithChecks ? "🎲 Each hero gets <strong>2 checks per trip</strong> until returning to Oakhaven." : "⚠️ All standing heroes have <strong>0/2</strong> checks left — <strong>Fatigued Effort (-2)</strong> active until you return to Oakhaven."}</span>
          </div>
          <div id="skill-picker-list" class="space-y-2"></div>
        `;

        const listEl = body.querySelector("#skill-picker-list");
        evaluated.forEach(ev => {
          const { actor, remaining, statVal, trained, skBonus, itemSkBonus, disabled, fatigued, fatiguePenalty, totalMod, passPct } = ev;
          const isBest = !disabled && actor.key === bestKey;
          const chkBadgeCls = remaining >= 2
            ? "bg-emerald-950 border-emerald-500/60 text-emerald-200"
            : (remaining === 1 ? "bg-amber-950 border-amber-500/60 text-amber-200" : "bg-rose-950 border-rose-600/70 text-rose-200");
          const pctCls = passPct >= 75 ? "text-emerald-300" : (passPct >= 45 ? "text-amber-300" : "text-rose-300");

          const btn = document.createElement("button");
          btn.type = "button";
          btn.disabled = disabled;
          btn.className = `w-full text-left flex items-center justify-between gap-2.5 p-2.5 rounded-xl border transition ${
            disabled
              ? "bg-stone-950/70 border-stone-800/80 opacity-50 cursor-not-allowed"
              : isBest
                ? "bg-amber-950/35 hover:bg-amber-900/40 border-amber-500/70 shadow"
                : "bg-stone-950/90 hover:bg-stone-900 border-stone-700 hover:border-amber-500/60"
          }`;
          btn.innerHTML = `
            <div class="flex items-center gap-2.5 min-w-0 flex-1">
              <img class="w-10 h-10 rounded-full object-cover border ${actor.isHero ? "border-amber-400" : "border-emerald-400/80"} shrink-0" alt="${actor.name}" />
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-display text-sm font-bold ${actor.isHero ? "text-amber-200" : "text-emerald-200"} truncate">${actor.name}</span>
                  ${isBest ? `<span class="px-1.5 py-0.5 rounded bg-amber-900/90 border border-amber-400/60 text-[9px] font-bold text-amber-200 uppercase">★ Best</span>` : ""}
                  ${trained ? `<span class="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-500/50 text-[9px] font-bold text-emerald-300">+2 ${c.skill}</span>` : ""}
                  ${fatigued ? `<span class="px-1.5 py-0.5 rounded bg-rose-950 border border-rose-600/60 text-[9px] font-bold text-rose-200">Fatigued -2</span>` : ""}
                  ${actor.downed ? `<span class="px-1.5 py-0.5 rounded bg-red-950 border border-red-700 text-[9px] font-bold text-red-200">💀 Downed</span>` : ""}
                </div>
                <div class="text-[11px] text-stone-400 mt-0.5 flex flex-wrap gap-x-2 gap-y-0.5">
                  <span>Lv.${actor.level} ${actor.className}</span>
                  <span>• ${c.stat.toUpperCase()} +${statVal}${skBonus ? ` +2` : ""}${itemSkBonus ? ` +${itemSkBonus}` : ""}${torchBonus ? ` +${torchBonus}🔥` : ""}${fatiguePenalty ? ` ${fatiguePenalty}` : ""} = <strong class="text-stone-200">${totalMod >= 0 ? "+" : ""}${totalMod}</strong></span>
                </div>
              </div>
            </div>
            <div class="flex flex-col items-end gap-1 shrink-0">
              <span class="px-1.5 py-0.5 rounded border text-[10px] font-mono font-bold ${chkBadgeCls}">${remaining}/${SKILL_CHECKS_PER_TRIP} Left</span>
              <span class="text-xs font-bold ${pctCls}">${disabled ? (actor.downed ? "Unavailable" : "Out of Checks") : `${passPct}% Pass`}</span>
            </div>
          `;
          setImgWithFallback(btn.querySelector("img"), actor.tok.primarySrc, actor.tok.fallbackSrc);
          if (!disabled) {
            btn.onclick = () => {
              closePicker();
              executeAdvChoice(ch, { actor, fatiguePenalty });
            };
          }
          listEl.appendChild(btn);
        });
      } else {
        const trainedRoster = roster.filter(a => reqSkillName && a.skills.includes(reqSkillName));
        if (!trainedRoster.length) {
          return executeAdvChoice(ch, null);
        }
        const anyTrainedWithChecks = trainedRoster.some(a => !a.downed && getActorTripChecksRemaining(a.key) > 0);

        body.innerHTML = `
          <div class="flex items-start justify-between gap-2 pb-2.5 border-b border-amber-700/35">
            <div class="min-w-0">
              <div class="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                Trained Skill Shortcut • ${reqSkillName}
              </div>
              <h3 class="font-display text-lg font-bold text-amber-200 leading-tight">Choose Trained Specialist</h3>
            </div>
            <button id="btn-close-skill-picker" type="button" class="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold shrink-0">✕</button>
          </div>
          <p class="font-story text-sm text-stone-200 leading-snug bg-stone-950/75 border border-stone-800 rounded-xl p-2.5">${ch.t}</p>
          <div class="px-2.5 py-1.5 rounded-lg bg-stone-950/85 border border-amber-700/40 text-[11px] text-stone-300">
            ${anyTrainedWithChecks
              ? `🎯 Uses <strong>1 trip skill check</strong> for the chosen specialist (refreshes upon returning to Oakhaven).`
              : `⚠️ All trained specialists have <strong>0/2</strong> checks left — you may still force an exhausted attempt.`}
          </div>
          <div id="skill-picker-list" class="space-y-2"></div>
        `;

        const listEl = body.querySelector("#skill-picker-list");
        trainedRoster.forEach(actor => {
          const remaining = getActorTripChecksRemaining(actor.key);
          const disabled = actor.downed || (remaining <= 0 && anyTrainedWithChecks);
          const chkBadgeCls = remaining >= 2
            ? "bg-emerald-950 border-emerald-500/60 text-emerald-200"
            : (remaining === 1 ? "bg-amber-950 border-amber-500/60 text-amber-200" : "bg-rose-950 border-rose-600/70 text-rose-200");

          const btn = document.createElement("button");
          btn.type = "button";
          btn.disabled = disabled;
          btn.className = `w-full text-left flex items-center justify-between gap-2.5 p-2.5 rounded-xl border transition ${
            disabled
              ? "bg-stone-950/70 border-stone-800/80 opacity-50 cursor-not-allowed"
              : "bg-stone-950/90 hover:bg-stone-900 border-amber-600/50 hover:border-amber-400"
          }`;
          btn.innerHTML = `
            <div class="flex items-center gap-2.5 min-w-0 flex-1">
              <img class="w-10 h-10 rounded-full object-cover border ${actor.isHero ? "border-amber-400" : "border-emerald-400/80"} shrink-0" alt="${actor.name}" />
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-display text-sm font-bold ${actor.isHero ? "text-amber-200" : "text-emerald-200"} truncate">${actor.name}</span>
                  <span class="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-500/50 text-[9px] font-bold text-emerald-300">✓ ${reqSkillName}</span>
                  ${actor.downed ? `<span class="px-1.5 py-0.5 rounded bg-red-950 border border-red-700 text-[9px] font-bold text-red-200">💀 Downed</span>` : ""}
                </div>
                <div class="text-[11px] text-stone-400 mt-0.5">Lv.${actor.level} ${actor.className}</div>
              </div>
            </div>
            <div class="flex flex-col items-end gap-1 shrink-0">
              <span class="px-1.5 py-0.5 rounded border text-[10px] font-mono font-bold ${chkBadgeCls}">${remaining}/${SKILL_CHECKS_PER_TRIP} Left</span>
              <span class="text-xs font-bold ${disabled ? "text-rose-300" : "text-emerald-300"}">${disabled ? "Unavailable" : "Auto-Pass"}</span>
            </div>
          `;
          setImgWithFallback(btn.querySelector("img"), actor.tok.primarySrc, actor.tok.fallbackSrc);
          if (!disabled) {
            btn.onclick = () => {
              closePicker();
              const remAfter = consumeActorTripCheck(actor.key);
              addLog(`🎯 ${actor.name} used trained ${reqSkillName}! (${remAfter}/${SKILL_CHECKS_PER_TRIP} trip checks left)`, "good");
              renderPartyBar();
              executeAdvChoice(ch, { actor, skipCheck: true });
            };
          }
          listEl.appendChild(btn);
        });
      }

      body.querySelector("#btn-close-skill-picker").onclick = closePicker;
      if (!modal._backdropBound) {
        modal._backdropBound = true;
        modal.addEventListener("click", (e) => {
          if (e.target === modal) modal.classList.add("hidden");
        });
      }
      modal.classList.remove("hidden");
    }

    function handleAdvChoice(ch) {
      if (ch.mp && state.mp < ch.mp) return toast(`Need ${ch.mp} MP!`, "bad");
      if (ch.check) return openSkillCheckPicker(ch, "check");
      if (ch.reqSkill) return openSkillCheckPicker(ch, "reqSkill");
      executeAdvChoice(ch, null);
    }

    function executeAdvChoice(ch, actorCtx = null) {
      if (ch.mp) {
        if (state.mp < ch.mp) return toast(`Need ${ch.mp} MP!`, "bad");
        state.mp -= ch.mp;
      }
      // Spellcaster passive: regenerate +1 MP per adventure choice made
      if (isSpellcasterClass(state)) {
        const curD = getDerived(state);
        if (state.mp < curD.maxMp) state.mp = Math.min(curD.maxMp, state.mp + 1);
      }
      if (ch.onChoose) {
        applyAdvEffect(ch.onChoose);
        if (state.hp <= 0) return triggerDeath();
      }
      if (ch.check) {
        sfx("dice");
        const c = ch.check;
        const actor = actorCtx?.actor || getSkillCheckPartyRoster()[0];
        const fatiguePenalty = actorCtx?.fatiguePenalty || 0;
        const remAfter = consumeActorTripCheck(actor.key);
        const statVal = actor.derived?.s?.[c.stat] || 0;
        const skBonus = (c.skill && actor.skills.includes(c.skill)) ? 2 : 0;
        const itemSkBonus = (actor.isHero && c.skill) ? (getSubclassPassiveTotals(state).skillBonuses?.[c.skill] || 0) : 0;
        const torchBonus = state.activeAdv?.torchLit ? 2 : 0;
        const scaledDc = c.dc + DIFFICULTY.skillDcBonus + Math.floor(Math.max(0, (state.level || 1) - 1) / 3);
        const r = roll2d6();
        const tot = r.total + statVal + skBonus + itemSkBonus + torchBonus + fatiguePenalty;
        const ok = tot >= scaledDc;
        const actorShort = (actor.name || "Hero").split(" ")[0];
        const desc = `🎲 ${actorShort} • ${c.stat.toUpperCase()} Check: [${r.d1}+${r.d2}]+${statVal}${skBonus?`+${skBonus}(${c.skill})`:""}${itemSkBonus?`+${itemSkBonus}(Relic)`:""}${torchBonus?`+${torchBonus}(🔥Torch)`:""}${fatiguePenalty?`${fatiguePenalty}(Fatigued)`:""}=${tot} vs DC ${scaledDc} (${remAfter}/${SKILL_CHECKS_PER_TRIP} left) — ${ok?"SUCCESS!":"FAILED!"}`;
        addLog(desc, ok ? "good" : "bad");
        renderPartyBar();
        if (ok) {
          if (ch.onPass) applyAdvEffect(ch.onPass);
          renderSheet();
          goToAdvPage(c.pass, { type:"good", text:`${desc} ${c.passMsg||""}` });
        } else {
          if (c.failDmg) {
            const hardDmg = Math.max(c.failDmg + 1, Math.round(c.failDmg * DIFFICULTY.hazardDmgMult));
            if (actor.isHero) {
              state.hp = Math.max(0, state.hp - hardDmg);
              if (state.hp <= 0) return triggerDeath(desc);
            } else if (actor.char) {
              actor.char.hp = Math.max(0, (actor.char.hp ?? 0) - hardDmg);
              if (actor.char.hp <= 0) {
                window.OAKHAVEN?.Party?.handleCompanionDeath?.(state, actor.char.id, desc || "Trap or hazard", getPartyUiContext());
              }
            }
          }
          renderSheet();
          goToAdvPage(c.fail, { type:"bad", text:`${desc} ${c.failMsg||""}` });
        }
        return;
      }
      if (ch.luck) {
        sfx("dice");
        const l = ch.luck;
        const cur = state.currentLuck;
        const r = roll2d6();
        const ok = r.total <= cur;
        state.currentLuck = Math.max(1, state.currentLuck - 1);
        const desc = `🍀 Test Your Luck: [${r.d1}+${r.d2}]=${r.total} vs Luck ${cur} — ${ok?"LUCKY!":"UNLUCKY!"} (Luck -1)`;
        addLog(desc, ok ? "good" : "bad");
        if (ok) {
          if (l.onPass) applyAdvEffect(l.onPass);
          goToAdvPage(l.pass, { type:"good", text:`${desc} ${l.passMsg||""}` });
        } else {
          if (l.failDmg) {
            const hardDmg = Math.max(l.failDmg + 1, Math.round(l.failDmg * DIFFICULTY.hazardDmgMult));
            state.hp = Math.max(0, state.hp - hardDmg);
          }
          if (state.hp <= 0) return triggerDeath(desc);
          goToAdvPage(l.fail, { type:"bad", text:`${desc} ${l.failMsg||""}` });
        }
        return;
      }
      if (ch.startQuestDirect) {
        state.outskirtsExpedition = null;
        discoverAdventure(ch.startQuestDirect, ch.discoverySource || "Wilderness Exploration");
        startAdventure(ch.startQuestDirect);
        return;
      }
      if (ch.markQuestAndReturn) {
        state.outskirtsExpedition = null;
        discoverAdventure(ch.markQuestAndReturn, ch.discoverySource || "Wilderness Exploration");
        enterTown("square", true);
        return;
      }
      if (ch.returnToTown) {
        state.outskirtsExpedition = null;
        enterTown("outskirts", false);
        return;
      }
      goToAdvPage(ch.to);
    }

    function triggerDeath(lastNote = "") {
      window.OAKHAVEN_NARRATOR?.stop(true);
      activeCombat = null;
      if (state) state.outskirtsExpedition = null;
      sfx("death");
      bgm("adventure");
      state.hp = 0;
      state.activeAdv.dead = true;
      if (state.hardcore) {
        const causeStr = lastNote || `Slain in ${ADVENTURES[state.activeAdv.id]?.title || "battle"}`;
        const enshrined = (state.level || 1) >= MAX_HERO_LEVEL && recordHardcoreLegend(state, "fallen", causeStr);
        // Hardcore Permadeath: immediately erase this hero slot (Shared Vault & Crafting Recipes remain 100% intact!)
        const slots = getSaveSlots();
        slots[activeSaveSlot] = null;
        writeSaveSlots(slots);
        try {
          const legacyRaw = localStorage.getItem(SAVE_KEY);
          if (legacyRaw) {
            const leg = JSON.parse(legacyRaw);
            if (leg && leg.name === state.name && leg.hardcore) localStorage.removeItem(SAVE_KEY);
          }
        } catch (_) {}
        addLog(
          enshrined
            ? `💀 HARDCORE PERMADEATH: ${state.name} perished at Level ${state.level} in ${ADVENTURES[state.activeAdv.id].title} and was immortalized in the Hall of Legends!`
            : `💀 HARDCORE PERMADEATH: ${state.name} perished at Level ${state.level || 1} in ${ADVENTURES[state.activeAdv.id].title} (only Level ${MAX_HERO_LEVEL} heroes enter the Hall of Legends).`,
          "bad"
        );
      } else {
        addLog(`💀 ${state.name} perished in ${ADVENTURES[state.activeAdv.id].title}!`, "bad");
      }
      renderAdvPage(lastNote ? { type:"bad", text:lastNote } : null);
      renderSheet();
    }

    function returnToLaunchScreen() {
      window.OAKHAVEN_NARRATOR?.stop(true);
      lastNarratedPageKey = "";
      stopAutoWalk();
      closeBuildingModal();
      activeCombat = null;
      state = null;
      document.getElementById("main-screen")?.classList.add("hidden");
      document.getElementById("creation-screen")?.classList.add("hidden");
      document.getElementById("launch-screen")?.classList.remove("hidden");
      document.getElementById("btn-save")?.classList.add("hidden");
      document.getElementById("header-quests-badge")?.classList.add("hidden");
      document.getElementById("btn-toggle-sheet")?.classList.add("hidden");
      document.getElementById("sheet-sidebar")?.classList.add("hidden");
      renderPartyBar();
      initLaunchScreen();
      bgm("town");
    }

    function resurrectAtTemple() {
      if (state && state.hardcore) {
        toast("Your Hardcore hero and their private Vault have been permanently lost!", "bad");
        returnToLaunchScreen();
        return;
      }
      // CRITICAL DEATH PENALTY: Lose all carried gold, all equipped items, all backpack items!
      state.deaths++;
      state.gold = 0;
      state.equipment = { weapon: "novice_cudgel", armor: null, offhand: null, accessory: null, cloak: null };
      state.backpack = [];
      state.blessing = null;
      state.templeBlessed = false;
      state.innBuff = null;
      state.shieldTurns = 0;
      state.evadeTurns = 0;

      const d = getDerived(state);
      state.hp = d.maxHp;
      state.mp = d.maxMp;
      state.currentLuck = d.maxLuck;

      toast("Awakened at the Temple of the Dawn. Carried gold & gear lost; Stash is safe!", "bad");
      sfx("heal");
      addLog("Resurrected at the Temple of the Dawn (gifted Novice's Cudgel).", "info");
      enterTown("temple", true);
    }

    /* ------------------------------------------------------------
       9. TURN-BASED COMBAT ENGINE
       ------------------------------------------------------------ */
    let activeCombatSessionId = 0;

    function initCombat(tpl, pageNum) {
      activeCombatSessionId++;
      const mySessionId = activeCombatSessionId;
      if (window.OAKHAVEN?.Party) {
        window.OAKHAVEN.Party.ensurePartyState(state, ITEMS_DB);
        window.OAKHAVEN.Party.autoUpgradeFromSharedPouch(state, ITEMS_DB, addLog);
      }
      const heroLvl = Math.max(1, state.level || 1);
      const isBoss = !!tpl.isBoss || (tpl.hp || 15) >= 28;
      const scaling = getCombatScaling(state);
      const tactics = inferEnemyTactics(tpl, isBoss);

      let hp = Math.max(8, Math.round(((tpl.hp || 15) * DIFFICULTY.enemyHpMult + (heroLvl - 1) * 3) * scaling.hpMult));
      let ac = Math.max(9, (tpl.ac || 10) + DIFFICULTY.enemyAcBonus + Math.floor((heroLvl - 1) / 3) + scaling.acMod);
      let atk = (tpl.atk || 3) + DIFFICULTY.enemyAtkBonus + Math.floor((heroLvl - 1) / 2) + scaling.atkMod;
      let dmg = Math.max(2, Math.round(((tpl.dmg || 4) * DIFFICULTY.enemyDmgMult + 1) * scaling.dmgMult));

      const notes = [];
      if (tpl.weakCw) {
        let hits = 0;
        tpl.weakCw.forEach(cw => { if (state.activeAdv.codewords.includes(cw)) hits++; });
        if (hits > 0) {
          hp = Math.max(12, hp - hits * 6);
          ac = Math.max(11, ac - 1);
          notes.push("✨ Your prior preparation weakens this enemy!");
        }
      }
      if (scaling.mode.id !== "veteran" || scaling.mods.length > 0) {
        const modNames = scaling.mods.map(m => `${m.icon}${m.name}`).join(", ");
        notes.push(`${scaling.mode.icon} ${scaling.mode.label} Mode${modNames ? ` • Modifiers: ${modNames}` : ""} (${Math.round(scaling.rewardMult * 100)}% XP & Gold)`);
      }
      if (isBoss) notes.push(`💀 Boss Foe: Enrages below 50% HP & unleashes Special Abilities every ${scaling.bossCd} turns!`);
      if (tactics.resist.length) notes.push(`🛡️ Resists (50%): ${tactics.resist.join(", ")}`);
      if (tactics.vuln.length) notes.push(`💥 Vulnerable (150%): ${tactics.vuln.join(", ")}`);
      if (tpl.undead) notes.push("🌑 Dread Aura: Hits can drain 1 MP!");
      const rattledTurns = (!isBoss && partyHasSkill("Intimidation")) ? 2 : 0;
      if (rattledTurns > 0) notes.push("😠 Intimidation: Foe starts Rattled (-1 ATK, 2t)!");

      bgm("combat");
      activeCombat = {
        ...tpl,
        pageNum,
        hp,
        maxHp: hp,
        ac,
        atk,
        dmg,
        isBoss,
        difficultyId: scaling.mode.id,
        difficultyLabel: scaling.mode.label,
        rewardMult: scaling.rewardMult,
        extraMinions: scaling.extraMinions,
        noPotions: scaling.noPotions,
        heroDmgMult: scaling.heroDmgMult || 1,
        resist: tactics.resist,
        vuln: tactics.vuln,
        abilities: tactics.abilities,
        bossCd: scaling.bossCd,
        bossSpecialCounter: 0,
        bossAbilityIdx: 0,
        bossAcTurns: 0,
        heroDot: null,
        enraged: false,
        chilled: 0,
        rattledTurns,
        ambushUsed: false,
        stunned: 0,
        rooted: 0,
        dot: null,
        summon: null,
        heroAtkBuff: 0,
        heroAtkBuffTurns: 0,
        rageActive: false,
        nextSpellDouble: false,
        overchargeTurns: 0,
        wildShapeActive: false,
        huntersMark: false,
        grandHex: false,
        armorShred: null,
        reflectTurns: 0,
        bardAcTurns: 0,
        abilityCooldowns: {},
        dmgReduceTurns: null,
        counterStance: null,
        nextAttackMods: null,
        markVuln: null,
        tauntTurns: 0,
        usedAbilities: [],
        log: [`⚔ [${scaling.mode.label.toUpperCase()}] Battle begins against ${tpl.name}!`, ...notes]
      };

      if (window.OAKHAVEN?.VTT) {
        const adv = state.activeAdv ? ADVENTURES[state.activeAdv.id] : null;
        const page = adv?.pages?.[pageNum] || null;
        window.OAKHAVEN.VTT.init(activeCombat, state, adv, page, ITEMS_DB, {
          getHeroDerived: () => getDerived(state),
          getHeroTokenPath: () => getHeroTokenPaths(state).primarySrc,
          getActiveCombat: () => activeCombat,
          onClickEnemy: () => {
            if (!activeCombat || activeCombat.victoryPending) return;
            const v = window.OAKHAVEN.VTT;
            if (!v.state || v.state.turn !== "hero") return;
            // If player is controlling a Summoned Ally, make THAT ally attack!
            if (v.state.activeAllyIdx >= 0) {
              combatAllyStrike(v.getActiveUnit());
              return;
            }
            if (v.state.hero.actionUsed) return toast("Action already used! Move, use a Bonus Action, control a Summon, or click End Turn.", "info");
            const dist = v.getDistFt();
            const wp = v.state.weapon;
            if (wp?.mode === "ranged" || dist > (wp?.meleeReach || 5) + v.state.hero.moveLeft) {
              combatRangedStrike(v.getSelectedEnemy());
            } else {
              combatStrike(false);
            }
          },
          onStepExit: () => combatFlee(),
          grantStealthEvade: () => { state.evadeTurns = Math.max(state.evadeTurns, 1); },
          triggerOpportunityAttack: (attacker, allyVictim) => triggerOpportunityAttack(attacker, allyVictim),
          onInitiativeReady: () => stepInitiativeTurn(mySessionId),
          runEnemyTurn: () => endHeroTurn(),
          onStateChange: () => { renderCombatPanel(); renderSheet(); }
        });
      }
      clearPendingPartyMove(true);
    }

    function applyCombatDamage(dmg, targetEnemies = null, opts = {}) {
      if (!activeCombat) return;
      const v = window.OAKHAVEN?.VTT;
      const isHeroActive = (!v?.active || !v?.state || (v.state.turn === "hero" && (v.state.activeAllyIdx ?? -1) < 0)) && !opts?.passive;
      let bonusDmg = 0;
      if (isHeroActive && dmg > 0) {
        const curRound = v?.state?.round || 1;
        if (hasSkill(state, "Stealth") && !activeCombat.ambushUsed && curRound <= 1) {
          activeCombat.ambushUsed = true;
          bonusDmg += 2;
          activeCombat.log?.unshift("🥷 Stealth Ambush: +2 bonus damage on opening strike!");
        }
        if (hasSkill(state, "Tracking")) {
          const isBossOrBeast = !!(activeCombat.isBoss || /wolf|warg|bear|boar|spider|rat|hound|hawk|eagle|snake|serpent|wyvern|basilisk|manticore|beast|stag|owlbear|drake|hydra|scorpion|crab|shark/i.test(`${activeCombat.name || ""} ${activeCombat.desc || ""}`));
          if (isBossOrBeast) bonusDmg += 2;
        }
      }
      const scaledBase = Math.max(0, dmg) + bonusDmg;
      const vulnMult = (!opts?.passive && activeCombat.markVuln && activeCombat.markVuln.turns > 0) ? (1 + (activeCombat.markVuln.pct || 0.25)) : 1;
      const afterVuln = vulnMult > 1 ? Math.round(scaledBase * vulnMult) : scaledBase;
      const finalDmg = (activeCombat.heroDmgMult && activeCombat.heroDmgMult !== 1)
        ? Math.max(1, Math.round(afterVuln * activeCombat.heroDmgMult))
        : afterVuln;
      if (v && v.active && v.state) {
        if (Array.isArray(targetEnemies)) {
          for (const e of targetEnemies) v.applyDamageToEnemy(e, finalDmg, activeCombat);
        } else {
          v.applyDamageToSelected(finalDmg, activeCombat);
        }
      } else {
        activeCombat.hp = Math.max(0, activeCombat.hp - finalDmg);
      }
    }

    function computeBonusVsStatus(obj, targetEnemy = null) {
      if (!obj?.bonusVsStatus || !activeCombat) return 0;
      const b = obj.bonusVsStatus;
      let extra = 0;
      const hasDot = !!(activeCombat.dot && activeCombat.dot.turns > 0);
      const hasShred = !!(activeCombat.armorShred && activeCombat.armorShred.turns > 0);
      const hasStun = !!(activeCombat.stunned > 0 || (targetEnemy?.stunned || 0) > 0);
      const hasRoot = !!(activeCombat.rooted > 0 || (targetEnemy?.rooted || 0) > 0);
      const hasAny = hasDot || hasShred || hasStun || hasRoot || activeCombat.chilled > 0 || activeCombat.rattledTurns > 0 || !!activeCombat.markVuln || !!activeCombat.grandHex || !!activeCombat.huntersMark || activeCombat.tauntTurns > 0;
      if (b.dot && hasDot) extra += b.dot;
      if (b.armorShred && hasShred) extra += b.armorShred;
      if (b.stunned && hasStun) extra += b.stunned;
      if (b.rooted && hasRoot) extra += b.rooted;
      if (b.any && hasAny) extra += b.any;
      return extra;
    }

    function countLivingCombatEnemies() {
      const v = window.OAKHAVEN?.VTT;
      if (v?.active && v.state && Array.isArray(v.state.enemies)) {
        return v.state.enemies.filter(e => e.hp > 0).length;
      }
      return (activeCombat && activeCombat.hp > 0) ? 1 : 0;
    }

    function checkVttSlotReady(slot = "action") {
      const v = window.OAKHAVEN?.VTT;
      if (!v || !v.active || !v.state) return true;
      if (v.state.turn !== "hero") { toast("Wait for your turn in the initiative order!", "info"); return false; }
      if (slot === "bonus") {
        if (v.state.hero.bonusUsed) { toast("Bonus Action already used this turn!", "info"); return false; }
        return true;
      }
      if (v.state.hero.actionUsed) { toast("Action already used this turn! Move, use a Bonus Action, or click ⏭ End Turn.", "info"); return false; }
      return true;
    }

    function consumeVttSlot(slot = "action") {
      const v = window.OAKHAVEN?.VTT;
      if (v && v.active && v.state) {
        if (slot === "bonus") v.state.hero.bonusUsed = true;
        else v.state.hero.actionUsed = true;
      }
    }

    function checkVttActionReady() { return checkVttSlotReady("action"); }
    function consumeVttAction() { consumeVttSlot("action"); }

    // Unified VTT Targeting Router: enforces strict Melee reach, opens Yellow Range targeting for Ranged/AoE/Teleport
    function beginAbilityTargeting(kind, obj, ctx = {}, onExecute) {
      const v = window.OAKHAVEN?.VTT;
      const cVfx = window.OAKHAVEN?.CombatVFX;
      const wp = v?.state?.weapon || {};
      const fullCtx = { ...ctx, weapon: ctx.weapon || wp };
      const tgt = cVfx?.getTargeting ? cVfx.getTargeting(kind, obj, fullCtx) : { mode: "ranged", rangeFt: 45, radiusSq: 0, needsLos: true, badge: "🎯 Range 45ft", hazardType: null };

      if (!v || !v.active || !v.state) {
        onExecute({ target: null, x: 0, y: 0, tiles: [], hitEnemies: null, hitEnemy: true, tgt, los: { blocked: false, halfCover: false }, distFt: 5 });
        return;
      }
      if (v.state.turn !== "hero") { toast("Wait for your turn in the initiative order!", "info"); return; }

      const key = ctx.key || `${kind}:${obj?.id || obj?.name || "act"}`;
      if (v.state.targetMode && v.state.targetMode.key === key) {
        v.cancelTargetMode();
        return;
      }

      if (tgt.mode === "self" || tgt.mode === "summon") {
        onExecute({ target: null, x: v.state.hero.x, y: v.state.hero.y, tiles: [], hitEnemies: [], hitEnemy: false, tgt, los: { blocked: false, halfCover: false }, distFt: 0 });
        return;
      }

      if (tgt.mode === "ally") {
        const livingComps = (v.state.companions || []).filter(c => c.hp > 0);
        const livingAllies = v.getLivingAllies ? v.getLivingAllies() : [];
        const hasAllies = livingComps.length > 0 || livingAllies.length > 0;
        if (!tgt.allowSelf && !hasAllies) {
          toast(`🤝 ${obj?.name || "This spell"} targets an Ally Only — bring a party companion or summon an ally first!`, "bad");
          return;
        }
        if (tgt.allowSelf && !hasAllies) {
          onExecute({ allyTarget: { kind: "hero", id: "hero", unit: v.state.hero }, target: null, x: v.state.hero.x, y: v.state.hero.y, tiles: [], hitEnemies: [], hitEnemy: false, tgt, los: { blocked: false, halfCover: false }, distFt: 0 });
          return;
        }
        v.startTargetMode({
          type: "ally",
          key,
          spellName: obj?.name || "Support Spell",
          rangeFt: tgt.rangeFt || 30,
          allowSelf: !!tgt.allowSelf,
          onConfirm: ({ allyTarget, x, y, distFt: dFt }) => {
            onExecute({ allyTarget, target: null, x, y, tiles: [], hitEnemies: [], hitEnemy: false, tgt, los: { blocked: false, halfCover: false }, distFt: dFt });
          }
        });
        toast(tgt.allowSelf
          ? `💚 ${obj?.name || "Spell"} (${tgt.rangeFt}ft): Click Yourself or an Ally on the map or bottom bar!`
          : `🤝 ${obj?.name || "Spell"} (${tgt.rangeFt}ft): Click an Ally on the map or bottom bar!`, "info");
        return;
      }

      if (tgt.mode === "pbaoe") {
        const tiles = v.getAoeTiles(v.state.hero.x, v.state.hero.y, tgt.radiusSq || 2);
        const hitEnemies = v.getEnemiesInTiles(tiles);
        onExecute({ target: hitEnemies[0] || v.getSelectedEnemy(), x: v.state.hero.x, y: v.state.hero.y, tiles, hitEnemies, hitEnemy: hitEnemies.length > 0, tgt, los: { blocked: false, halfCover: false }, distFt: 0 });
        return;
      }

      if (tgt.mode === "melee") {
        const inReach = v.getEnemiesInRange(tgt.rangeFt || 5, false);
        if (inReach.length === 0) {
          const living = v.getLivingEnemies();
          const minDist = living.length ? Math.min(...living.map(e => v.getUnitDistFt(v.state.hero, e))) : 99;
          v.flashMeleeRange(tgt.rangeFt || 5);
          toast(`⚔️ ${obj?.name || "This skill"} is MELEE only (${tgt.rangeFt || 5} ft reach) — nearest enemy is ${minDist} ft away! Move adjacent first.`, "bad");
          return;
        }
        const sel = v.getSelectedEnemy();
        const chosen = (sel && inReach.includes(sel)) ? sel : (inReach.length === 1 ? inReach[0] : null);
        if (chosen) {
          v.selectEnemy(chosen);
          onExecute({ target: chosen, x: chosen.x, y: chosen.y, tiles: [], hitEnemies: [chosen], hitEnemy: true, tgt, los: { blocked: false, halfCover: false }, distFt: v.getUnitDistFt(v.state.hero, chosen) });
          return;
        }
        v.startTargetMode({
          type: "melee",
          key,
          spellName: obj?.name || "Melee Skill",
          rangeFt: tgt.rangeFt || 5,
          needsLos: false,
          onConfirm: ({ target, x, y, distFt: dFt, los }) => {
            onExecute({ target, x, y, tiles: [], hitEnemies: [target], hitEnemy: true, tgt, los, distFt: dFt });
          }
        });
        toast(`⚔️ ${obj?.name || "Skill"} (${tgt.rangeFt}ft): Click an adjacent foe inside the yellow reach!`, "info");
        return;
      }

      if (tgt.mode === "teleport") {
        v.startTargetMode({
          type: "teleport",
          key,
          spellName: obj?.name || "Teleport",
          rangeFt: tgt.rangeFt || 30,
          onConfirm: ({ x, y }) => {
            onExecute({ target: null, x, y, tiles: [], hitEnemies: [], hitEnemy: false, tgt, los: { blocked: false, halfCover: false }, distFt: 0 });
          }
        });
        toast(`✨ Click a yellow tile within ${tgt.rangeFt}ft to cast ${obj?.name || "Teleport"}!`, "info");
        return;
      }

      if (tgt.mode === "aoe") {
        v.startTargetMode({
          type: "aoe",
          key,
          spellName: obj?.name || "AoE Spell",
          rangeFt: tgt.rangeFt || 30,
          radiusSq: tgt.radiusSq || 1,
          hazardType: tgt.hazardType || null,
          onConfirm: ({ x, y, hitEnemies, hitEnemy, tiles }) => {
            onExecute({ target: hitEnemies[0] || v.getSelectedEnemy(), x, y, tiles, hitEnemies, hitEnemy, tgt, los: { blocked: false, halfCover: false }, distFt: Math.max(Math.abs(v.state.hero.x - x), Math.abs(v.state.hero.y - y)) * 5 });
          }
        });
        toast(`🎯 Click any yellow tile within ${tgt.rangeFt || 30}ft to target ${obj?.name || "AoE"}!`, "info");
        return;
      }

      // Standard Ranged single-target yellow range highlighting
      const inRange = v.getEnemiesInRange(tgt.rangeFt || 45, !!tgt.needsLos);
      v.startTargetMode({
        type: "ranged",
        key,
        spellName: obj?.name || "Ranged Skill",
        rangeFt: tgt.rangeFt || 45,
        needsLos: !!tgt.needsLos,
        onConfirm: ({ target, x, y, distFt: dFt, los }) => {
          onExecute({ target, x, y, tiles: [], hitEnemies: [target], hitEnemy: true, tgt, los, distFt: dFt });
        }
      });
      if (inRange.length === 0) {
        toast(`🎯 ${obj?.name || "Ability"} (${tgt.rangeFt}ft): No enemies in yellow range / Line of Sight — move closer or right-click to cancel.`, "info");
      }
    }

    function isBonusSpell(sp) {
      if (!sp) return false;
      if (sp.castingTime === "bonus") return true;
      if (sp.castingTime === "action") return false;
      return !sp.dmgDice && !sp.dmgBase && !!(sp.shieldTurns || sp.evadeTurns);
    }

    function isBonusAbility(ab) {
      if (!ab) return false;
      if (ab.castingTime === "bonus" || ab.bonusAction === true) return true;
      if (ab.castingTime === "action") return false;
      const isOffensive = !!(ab.dmgDice || ab.dmgBase || ab.multiStrike || ab.guaranteedCrit || ab.stunTurns || ab.armorShred || ab.aoe);
      return !isOffensive;
    }

    function combatAllyStrike(ally) {
      if (!activeCombat || !ally || !ally.isAlly || ally.hp <= 0) return;
      const v = window.OAKHAVEN?.VTT;
      if (!v || !v.active || !v.state) return;
      if (v.state.turn !== "hero" || v.state.moving) return;
      if (ally.actionUsed) return toast(`${ally.name} has already attacked this turn!`, "info");
      const target = v.getSelectedEnemy();
      if (!target || target.hp <= 0) return;

      const dist = v.getUnitDistFt ? v.getUnitDistFt(ally, target) : Math.max(Math.abs(ally.x - target.x), Math.abs(ally.y - target.y)) * 5;
      const maxRange = ally.rangeFt || 5;
      if (dist > maxRange) {
        return toast(`${ally.name} is ${dist}ft away (range ${maxRange}ft) — click a blue tile to move ${ally.name} closer first!`, "bad");
      }

      ally.actionUsed = true;
      const effEnemyAc = getEffectiveEnemyAc(activeCombat);
      const r = roll2d6();
      const tot = r.total + (ally.atk || 5);
      const isCrit = r.total === 12;
      const fxRes = v.playAbilityVfx({
        kind: "subclass",
        obj: { name: ally.name, dmgType: ally.dmgType || "physical" },
        fromUnit: ally,
        toUnit: target,
        targeting: { mode: maxRange > 10 ? "ranged" : "melee", rangeFt: maxRange }
      });

      if (tot >= effEnemyAc || isCrit) {
        const dr = rollDiceSpec(ally.dmgDice || "2d6");
        let dmg = dr.total + (ally.dmgBonus || 2);
        if (ally.undeadDouble && activeCombat.undead) dmg *= 2;
        if (isCrit) dmg = Math.round(dmg * 1.5);
        sfx(isCrit ? "crit" : "sword");
        applyCombatDamage(dmg, [target]);
        v.spawnFloatDelayed(target.x, target.y, `${ally.icon} -${dmg}`, "#6ee7b7", fxRes.impactMs);
        const extras = [];
        if (ally.stunChance && Math.random() < ally.stunChance) {
          activeCombat.stunned = Math.max(activeCombat.stunned, 1);
          extras.push("STUNNED (1t)!");
        }
        if (ally.chillTurns) {
          activeCombat.chilled = Math.max(activeCombat.chilled, ally.chillTurns);
          extras.push(`Chilled (${ally.chillTurns}t)`);
        }
        if (ally.rootTurns) {
          activeCombat.rooted = Math.max(activeCombat.rooted || 0, ally.rootTurns);
          extras.push(`ROOTED (${ally.rootTurns}t)`);
        }
        if (ally.pushFt) {
          const p = v.displaceEnemy(ally.pushFt, false, target);
          if (p > 0) extras.push(`Pushed ${p}ft`);
        }
        if (ally.dot) {
          activeCombat.dot = { dmg: ally.dot.dmg, turns: ally.dot.turns, label: ally.dot.label || ally.name };
          extras.push(`${ally.dot.label} (${ally.dot.dmg}/t)`);
        }
        activeCombat.log.unshift(`${ally.icon} ${ally.name} hits ${target.name} (${tot} vs AC ${effEnemyAc}) for ${dmg} ${ally.dmgType || ""} dmg${extras.length ? ` [${extras.join(", ")}]` : ""}!`);
      } else {
        sfx("miss");
        v.spawnFloat(target.x, target.y, "MISS", "#94a3b8");
        activeCombat.log.unshift(`${ally.icon} ${ally.name} misses ${target.name} (${tot} vs AC ${effEnemyAc})!`);
      }
      if (activeCombat.hp <= 0) return resolveCombatVictory();
      v.updateHud(activeCombat);
      renderCombatPanel();
      renderSheet();
    }

    function triggerOpportunityAttack(attacker = null, allyVictim = null) {
      if (!activeCombat || activeCombat.stunned > 0) return;
      const v = window.OAKHAVEN?.VTT;
      const foe = attacker || v?.getSelectedEnemy?.() || { name: activeCombat.name, dmg: activeCombat.dmg, x: v?.state?.enemy?.x || 0, y: v?.state?.enemy?.y || 0 };
      const d = getDerived(state);
      const subP = getSubclassPassiveTotals(state);
      const targetAc = allyVictim ? (allyVictim.ac || 12) : (d.ac + (activeCombat.wildShapeActive ? 3 : 0) + (activeCombat.bardAcTurns > 0 ? 2 : 0));
      const er = roll2d6();
      const atk = activeCombat.atk - (activeCombat.chilled > 0 ? 2 : 0) - (activeCombat.rattledTurns > 0 ? 1 : 0) - (activeCombat.grandHex ? 3 : 0);
      const tot = er.total + atk;
      if (tot >= targetAc || er.total === 12) {
        let hitDmg = Math.max(1, (foe.dmg || activeCombat.dmg) - (allyVictim ? 0 : (subP.dmgReduce || 0)));
        if (!allyVictim && activeCombat.rageActive) hitDmg *= 2;
        sfx("enemyHit");
        if (allyVictim) {
          allyVictim.hp = Math.max(0, allyVictim.hp - hitDmg);
          activeCombat.log.unshift(`⚠️ OPPORTUNITY ATTACK! ${foe.name} strikes ${allyVictim.name} (${tot} vs AC ${targetAc}) for ${hitDmg} dmg!`);
          if (v?.state) {
            v.spawnAttackFx(foe.x, foe.y, allyVictim.x, allyVictim.y, "#ef4444", false);
            v.spawnFloat(allyVictim.x, allyVictim.y, `OA -${hitDmg}`, "#f87171");
          }
          if (allyVictim.hp <= 0) {
            activeCombat.log.unshift(`💀 ${allyVictim.name} was destroyed!`);
            v?.selectUnit(-1);
          }
        } else {
          state.hp = Math.max(0, state.hp - hitDmg);
          activeCombat.log.unshift(`⚠️ OPPORTUNITY ATTACK! ${foe.name} strikes as you move past (${tot} vs AC ${targetAc}) for ${hitDmg} dmg!`);
          if (v?.state) {
            v.spawnAttackFx(foe.x, foe.y, v.state.hero.x, v.state.hero.y, "#ef4444", false);
            v.spawnFloat(v.state.hero.x, v.state.hero.y, `OA -${hitDmg}`, "#f87171");
          }
          if (state.hp <= 0) {
            v?.stop();
            return triggerDeath(`Struck down by ${foe.name}'s Opportunity Attack!`);
          }
        }
      } else {
        sfx("shield");
        const vx = allyVictim ? allyVictim.x : v?.state?.hero?.x;
        const vy = allyVictim ? allyVictim.y : v?.state?.hero?.y;
        activeCombat.log.unshift(`⚠️ ${foe.name}'s Opportunity Attack misses (${tot} vs AC ${targetAc})!`);
        if (v?.state) v.spawnFloat(vx, vy, "OA MISS", "#cbd5e1");
      }
      renderCombatPanel();
      renderSheet();
    }

    function combatRangedStrike(directTarget = null) {
      if (!activeCombat || activeCombat.victoryPending) return;
      if (!checkVttActionReady()) return;
      const v = window.OAKHAVEN?.VTT;
      const maxRange = v?.state?.weapon?.mode === "ranged" ? (v.state.weapon.rangeFt || 60) : 45;
      const executeRanged = (target, dist, los) => {
        if (!activeCombat || activeCombat.victoryPending) return;
        if (!checkVttActionReady()) return;
        consumeVttAction();
        const d = getDerived(state);
        const subP = getSubclassPassiveTotals(state);
        const effAtk = d.atk + Math.floor((d.s.agility || 0) / 2)
          + (activeCombat.heroAtkBuffTurns > 0 ? activeCombat.heroAtkBuff : 0)
          + (activeCombat.huntersMark ? 3 : 0);
        const hasPerception = (state.skills || []).includes("Perception");
        const coverBonus = los?.halfCover ? (hasPerception ? 1 : 2) : 0;
        const effEnemyAc = getEffectiveEnemyAc(activeCombat, coverBonus);
        const r = roll2d6();
        const tot = r.total + effAtk;
        const nam = activeCombat.nextAttackMods;
        const critThreshold = activeCombat.huntersMark ? Math.min(subP.critRange || 12, 10) : (subP.critRange || 12);
        const isCrit = !!(nam?.guaranteedCrit) || r.total >= critThreshold;

        const wItem = state.equipment?.weapon ? ITEMS_DB[state.equipment.weapon] : null;
        const fxRes = v?.state
          ? v.playAbilityVfx({ kind: "ranged", obj: { name: v.state.weapon?.name || "Ranged Shot", dmgType: "piercing", guaranteedCrit: isCrit }, toUnit: target, ctx: { weapon: v.state.weapon, item: wItem }, targeting: { mode: "ranged", rangeFt: maxRange } })
          : { impactMs: 0 };

        if (tot >= effEnemyAc || isCrit) {
          let dmg = roll(6) + Math.max(1, Math.floor((d.s.agility || 1) / 2) + Math.floor(effAtk / 4));
          if (activeCombat.huntersMark) dmg += 4;
          if (activeCombat.undead && subP.undeadDmgBonus) dmg += subP.undeadDmgBonus;
          if (activeCombat.isBoss && subP.bossDmgBonus) dmg += subP.bossDmgBonus;
          if (nam) {
            if (nam.dmgBonus) dmg += nam.dmgBonus;
            if (nam.dmgMult) dmg = Math.round(dmg * nam.dmgMult);
          }
          if (isCrit) dmg = Math.round(dmg * 1.5);
          sfx(isCrit ? "crit" : "sword");
          applyCombatDamage(dmg, target ? [target] : null);
          const selE = target || v?.getSelectedEnemy?.();
          if (nam) {
            if (nam.armorShred) activeCombat.armorShred = { ac: nam.armorShred.ac || 2, turns: nam.armorShred.turns || 2 };
            if (nam.stunTurns) {
              if (selE && v?.active) selE.stunned = Math.max(selE.stunned || 0, nam.stunTurns);
              else activeCombat.stunned = Math.max(activeCombat.stunned || 0, nam.stunTurns);
            }
            activeCombat.nextAttackMods = null;
          }
          if (v?.state && selE) v.spawnFloatDelayed(selE.x, selE.y, isCrit ? `CRIT -${dmg}!` : `-${dmg}`, isCrit ? "#fde047" : "#fb923c", fxRes.impactMs);
          activeCombat.log.unshift(`🏹 ${nam?.label ? `[${nam.label}] ` : ""}${isCrit ? "CRIT! " : ""}Ranged Shot at ${selE?.name || activeCombat.name} (${dist}ft${coverBonus ? ", Half Cover" : ""}) [${r.d1}+${r.d2}]+${effAtk}=${tot} vs AC ${effEnemyAc} for ${dmg} dmg!`);
        } else {
          if (nam) activeCombat.nextAttackMods = null;
          sfx("miss");
          const selE = target || v?.state?.enemy;
          if (v?.state && selE) v.spawnFloatDelayed(selE.x, selE.y, "MISS", "#94a3b8", fxRes.impactMs);
          activeCombat.log.unshift(`🏹 Ranged Shot missed (${dist}ft${coverBonus ? ", Half Cover +2 AC" : ""}) [${r.d1}+${r.d2}]+${effAtk}=${tot} vs AC ${effEnemyAc}!`);
        }
        combatAfterPlayer(fxRes.impactMs);
      };

      if (directTarget && v?.active && v.state) {
        const dist = v.getUnitDistFt(v.state.hero, directTarget);
        if (dist > maxRange) return toast(`Target is ${dist} ft away (max Ranged Shot: ${maxRange} ft). Move closer first!`, "bad");
        const los = v.getLineOfSightHeroToEnemy();
        if (los.blocked) return toast("Full Cover blocks your Line of Sight! Move to a clear angle.", "bad");
        executeRanged(directTarget, dist, los);
        return;
      }

      beginAbilityTargeting("ranged", { name: v?.state?.weapon?.mode === "ranged" ? (v.state.weapon.name || "Ranged Attack") : "Ranged Attack" }, { key: "core:ranged", weapon: v?.state?.weapon }, ({ target, distFt: tgtDist, los }) => {
        executeRanged(target, tgtDist ?? 20, los || { blocked: false, halfCover: false });
      });
    }

    function combatStrike(lucky = false) {
      if (!activeCombat || activeCombat.victoryPending) return;
      const v = window.OAKHAVEN?.VTT;
      // If controlling a Summoned Ally, Strike commands that Summoned Ally!
      if (v?.active && v.state && v.state.activeAllyIdx >= 0) {
        combatAllyStrike(v.getActiveUnit());
        return;
      }
      if (!checkVttActionReady()) return;
      if (v?.active && v.state) {
        if (v.state.moving) return;
        const wp = v.state.weapon;
        if (wp?.mode === "ranged") {
          combatRangedStrike(v.getSelectedEnemy());
          return;
        } else {
          const reach = wp?.meleeReach || 5;
          const approach = v.tryAutoApproach(reach);
          if (!approach.ok) {
            v.flashMeleeRange(reach);
            return toast(`Out of melee reach (${approach.distFt}ft away, ${approach.moveLeft}ft move left). Move closer, Dash, or use 🏹 Ranged!`, "bad");
          }
          if (approach.path && approach.path.length > 0) {
            activeCombat.log.unshift(`🥾 Advancing ${approach.moved} ft step-by-step into melee reach!`);
            v.walkHeroPath(approach.path, () => {
              if (activeCombat && v.active) executeMeleeStrike(lucky);
            });
            return;
          }
        }
      }
      executeMeleeStrike(lucky);
    }

    function executeMeleeStrike(lucky = false) {
      if (!activeCombat || activeCombat.victoryPending) return;
      const v = window.OAKHAVEN?.VTT;
      const selE = v?.getSelectedEnemy?.();
      consumeVttAction();
      const d = getDerived(state);
      const subP = getSubclassPassiveTotals(state);
      const effAtk = d.atk
        + (activeCombat.heroAtkBuffTurns > 0 ? activeCombat.heroAtkBuff : 0)
        + (activeCombat.huntersMark ? 3 : 0);
      const effEnemyAc = getEffectiveEnemyAc(activeCombat);
      const r = roll2d6();
      let bonus = 0;
      if (lucky) {
        const lr = roll2d6();
        const cur = state.currentLuck;
        state.currentLuck = Math.max(1, state.currentLuck - 1);
        if (lr.total <= cur) { bonus = 4; activeCombat.log.unshift(`🍀 LUCKY HIT! (${lr.total}≤${cur}, Luck -1) +4 dmg!`); }
        else activeCombat.log.unshift(`🍀 Unlucky (${lr.total}>${cur}, Luck -1).`);
      }
      const tot = r.total + effAtk;
      const nam = activeCombat.nextAttackMods;
      const critThreshold = activeCombat.huntersMark ? Math.min(subP.critRange || 12, 10) : (subP.critRange || 12);
      const isCrit = !!(nam?.guaranteedCrit) || r.total >= critThreshold;
      const wItem = state.equipment?.weapon ? ITEMS_DB[state.equipment.weapon] : null;
      const fxRes = (v?.state && selE)
        ? v.playAbilityVfx({ kind: "strike", obj: { name: v.state.weapon?.name || "Melee Strike", dmgType: "physical", guaranteedCrit: isCrit }, toUnit: selE, ctx: { weapon: v.state.weapon, item: wItem } })
        : { impactMs: 0 };
      if (tot >= effEnemyAc || bonus > 0 || isCrit) {
        let dmg = roll(6) + Math.max(1, Math.floor(effAtk / 3)) + bonus;
        if (activeCombat.huntersMark) dmg += 4;
        if (activeCombat.wildShapeActive) dmg += 4;
        if (activeCombat.undead && subP.undeadDmgBonus) dmg += subP.undeadDmgBonus;
        if (activeCombat.isBoss && subP.bossDmgBonus) dmg += subP.bossDmgBonus;
        if (nam) {
          if (nam.dmgBonus) dmg += nam.dmgBonus;
          if (nam.dmgMult) dmg = Math.round(dmg * nam.dmgMult);
        }
        if (isCrit) dmg = Math.round(dmg * 1.5);
        if (activeCombat.rageActive) dmg *= 2;
        sfx(isCrit ? "crit" : "sword");
        applyCombatDamage(dmg, selE ? [selE] : null);
        if (nam) {
          if (nam.armorShred) activeCombat.armorShred = { ac: nam.armorShred.ac || 2, turns: nam.armorShred.turns || 2 };
          if (nam.stunTurns) {
            if (selE && v?.active) selE.stunned = Math.max(selE.stunned || 0, nam.stunTurns);
            else activeCombat.stunned = Math.max(activeCombat.stunned || 0, nam.stunTurns);
          }
          activeCombat.nextAttackMods = null;
        }
        if (v?.state && selE) v.spawnFloatDelayed(selE.x, selE.y, isCrit ? `CRIT -${dmg}!` : `-${dmg}`, isCrit ? "#fde047" : "#f87171", fxRes.impactMs);
        let extra = "";
        if (nam?.label) extra += ` [${nam.label}]`;
        if (activeCombat.rageActive) extra += " [🔥 RAGE 2x!]";
        if (subP.lifesteal > 0) {
          state.hp = Math.min(d.maxHp, state.hp + subP.lifesteal);
          extra += ` (+${subP.lifesteal} HP drained)`;
        }
        activeCombat.log.unshift(`⚔ ${isCrit ? "CRIT! " : ""}Hit ${selE?.name || activeCombat.name} [${r.d1}+${r.d2}]+${effAtk}=${tot} vs AC ${effEnemyAc} for ${dmg} dmg!${extra}`);
      } else {
        if (nam) activeCombat.nextAttackMods = null;
        sfx("miss");
        if (v?.state && selE) v.spawnFloatDelayed(selE.x, selE.y, "MISS", "#94a3b8", fxRes.impactMs);
        activeCombat.log.unshift(`⚔ Missed ${selE?.name || activeCombat.name} [${r.d1}+${r.d2}]+${effAtk}=${tot} vs AC ${effEnemyAc}!`);
      }
      combatAfterPlayer(fxRes.impactMs);
    }

    function combatSpell(name) {
      if (!activeCombat || activeCombat.victoryPending) return;
      ensureHeroProgressionState(state);
      if (!state.preparedSpells.includes(name)) {
        return toast(`${name} is not prepared! Prepare spells in Oakhaven.`, "bad");
      }
      const sp = SPELLS_LIST.find(s => s.name === name);
      const mpCost = getEffectiveSpellMp(sp, state);
      if (!sp || state.mp < mpCost) return toast(`Need ${mpCost} MP!`, "bad");
      const slot = isBonusSpell(sp) ? "bonus" : "action";
      if (!checkVttSlotReady(slot)) return;
      const v = window.OAKHAVEN?.VTT;

      beginAbilityTargeting("spell", sp, { key: `spell:${sp.name}`, weapon: v?.state?.weapon }, (tInfo) => {
        if (!activeCombat || activeCombat.victoryPending) return;
        const freshCost = getEffectiveSpellMp(sp, state);
        if (state.mp < freshCost) return toast(`Need ${freshCost} MP!`, "bad");
        if (!checkVttSlotReady(slot)) return;

        // Summoning Spells
        if (sp.summonKey && v?.active && v.state) {
          consumeVttSlot(slot);
          state.mp -= freshCost;
          sfx("summon");
          const ally = v.spawnAlly(sp.summonKey);
          if (ally) {
            v.playAbilityVfx({ kind: "spell", obj: sp, toUnit: ally, targeting: tInfo.tgt });
            activeCombat.log.unshift(`${ally.icon} [${sp.name}] Summoned ${ally.name} (${ally.hp} HP, AC ${ally.ac}, ${ally.speed}ft) onto the battlemap — click its token to move & attack!`);
            toast(`${ally.icon} Summoned ${ally.name}! Click its token on the map to control it.`, "good");
          }
          v.updateHud(activeCombat);
          renderCombatPanel();
          renderSheet();
          return;
        }

        // Interactive VTT Teleport Spell (with optional landing ambush AoE!)
        if (sp.teleportFt && v?.active && v.state) {
          if (sp.dmgDice || sp.dmgBase || sp.aoe) {
            const landTiles = v.getAoeTiles(tInfo.x, tInfo.y, sp.aoe?.radiusSq || 1);
            const landEnemies = v.getEnemiesInTiles(landTiles);
            activeCombat.log.unshift(`${sp.icon || "✨"} ${sp.name}: Teleported cleanly (no Opportunity Attack)!`);
            executeCombatSpellEffect(sp, freshCost, slot, landEnemies.length > 0, landEnemies, { ...tInfo, tiles: landTiles, hitEnemies: landEnemies, hitEnemy: landEnemies.length > 0 });
            return;
          }
          consumeVttSlot(slot);
          state.mp -= freshCost;
          sfxSpell(sp.dmgType, false, true);
          if (sp.evadeTurns) state.evadeTurns = Math.max(state.evadeTurns, sp.evadeTurns);
          if (sp.shieldTurns) state.shieldTurns = Math.max(state.shieldTurns, sp.shieldTurns);
          activeCombat.log.unshift(`${sp.icon || "✨"} ${sp.name}: Teleported cleanly across the battlefield (no Opportunity Attack)!`);
          combatAfterPlayer(220);
          return;
        }

        // AoE & Self-Centered PBAoE Spells (e.g. Boiling Oil, Acid Gate, Frost Nova)
        let fxImpactMs = 0;
        if (sp.aoe && v?.active && v.state) {
          const isSelfPbaoe = tInfo.tgt.mode === "pbaoe";
          const fxRes = v.playAbilityVfx({
            kind: "spell",
            obj: sp,
            toTile: isSelfPbaoe ? { x: v.state.hero.x, y: v.state.hero.y } : { x: tInfo.x, y: tInfo.y },
            targeting: tInfo.tgt,
            targets: tInfo.hitEnemies
          });
          fxImpactMs = fxRes.impactMs || 0;
          if (!isSelfPbaoe || (sp.aoe.turns > 0 && (sp.aoe.hazardDmg > 0 || sp.aoe.difficult))) {
            v.addHazardZone(tInfo.tiles, sp.aoe, sp.name, sp, fxImpactMs);
          }
          executeCombatSpellEffect(sp, freshCost, slot, tInfo.hitEnemy, tInfo.hitEnemies, { ...tInfo, impactMs: fxImpactMs });
          return;
        }

        const basePrimary = tInfo.target || v?.getSelectedEnemy?.();
        let multiTargets = basePrimary ? [basePrimary] : null;
        if (sp.chainTargets > 0 && basePrimary && v?.getChainEnemies) {
          const extraChain = v.getChainEnemies(basePrimary, sp.chainTargets, sp.chainRangeFt || 15);
          multiTargets = [basePrimary, ...extraChain];
        }
        executeCombatSpellEffect(sp, freshCost, slot, true, multiTargets, tInfo);
      });
    }

    function executeCombatSpellEffect(sp, mpCost, slot, hitEnemy = true, hitEnemies = null, targetInfo = null) {
      const v = window.OAKHAVEN?.VTT;
      consumeVttSlot(slot);
      state.mp -= mpCost;
      const d = getDerived(state);
      const subP = getSubclassPassiveTotals(state);
      const icon = sp.icon || "✨";
      sfxSpell(sp.dmgType, !!(sp.healDice || sp.healBase), !!(sp.shieldTurns || sp.evadeTurns));

      let fxImpactMs = targetInfo?.impactMs || 0;
      const allyTarget = targetInfo?.allyTarget || (v?.state ? { kind: "hero", id: "hero", unit: v.state.hero } : { kind: "hero", id: "hero", unit: null });
      const primaryTarget = targetInfo?.target || (Array.isArray(hitEnemies) ? hitEnemies[0] : v?.getSelectedEnemy?.());
      const vfxToUnit = (targetInfo?.tgt?.mode === "ally" && allyTarget?.unit) ? allyTarget.unit : primaryTarget;
      if (v?.state && (!sp.aoe || sp.teleportFt)) {
        const fxRes = v.playAbilityVfx({
          kind: "spell",
          obj: sp,
          toUnit: vfxToUnit,
          targeting: targetInfo?.tgt,
          targets: Array.isArray(hitEnemies) ? hitEnemies : (vfxToUnit ? [vfxToUnit] : [])
        });
        fxImpactMs = fxRes.impactMs || 0;
      }

      let spellDmgDealt = 0;
      if ((sp.dmgDice || sp.dmgBase) && hitEnemy) {
        const dmgStatKey = sp.dmgStat || sp.stat || "arcana";
        const statVal = d.s[dmgStatKey] || 0;
        const statusBonus = computeBonusVsStatus(sp, primaryTarget);
        const bonus = (sp.dmgBonus || 0) + (sp.dmgBase || 0) + (subP.spellDmgBonus || 0) + statusBonus;
        let rolled = 0;
        let rollText = "";
        if (sp.dmgDice) {
          const dr = rollDiceSpec(sp.dmgDice);
          rolled = dr.total;
          rollText = `${dr.label}${bonus ? `+${bonus}` : ""}+${statVal}`;
        } else {
          rollText = `${bonus}+${statVal}`;
        }
        let dmg = rolled + bonus + statVal;
        if (activeCombat.undead && subP.undeadDmgBonus) dmg += subP.undeadDmgBonus;
        if (activeCombat.isBoss && subP.bossDmgBonus) dmg += subP.bossDmgBonus;
        const doubled = !!(sp.undeadDouble && activeCombat.undead);
        if (doubled) dmg *= 2;
        const mods = [];
        if (statusBonus > 0) mods.push(`💥 Status +${statusBonus}!`);
        if (doubled) mods.push("2x Undead!");
        if (activeCombat.overchargeTurns > 0) {
          dmg = Math.round(dmg * 1.5);
          mods.push("☄️ Overcharge +50%!");
        }
        if (activeCombat.nextSpellDouble) {
          dmg *= 2;
          activeCombat.nextSpellDouble = false;
          mods.push("🔮 Arcane Surge 2x!");
        }
        if (activeCombat.rageActive) {
          dmg *= 2;
          mods.push("🔥 RAGE 2x!");
        }
        const elemRes = applyElementalMod(dmg, sp.dmgType, activeCombat);
        dmg = elemRes.dmg;
        if (elemRes.note) mods.push(elemRes.note);
        spellDmgDealt = dmg * (Array.isArray(hitEnemies) && hitEnemies.length > 0 ? hitEnemies.length : 1);
        applyCombatDamage(dmg, hitEnemies);
        if (v?.state) {
          const targets = Array.isArray(hitEnemies) ? hitEnemies : [v.getSelectedEnemy()].filter(Boolean);
          for (const te of targets) {
            v.spawnFloatDelayed(te.x, te.y, `-${dmg}`, sp.dmgType === "fire" ? "#fde047" : "#7dd3fc", fxImpactMs);
          }
        }
        const typeStr = sp.dmgType ? ` ${sp.dmgType}` : "";
        const hitNote = (Array.isArray(hitEnemies) && hitEnemies.length > 1) ? ` to ${hitEnemies.length} foes!` : "!";
        activeCombat.log.unshift(`${icon} ${sp.name} rolls ${rollText} = ${dmg}${typeStr} dmg${mods.length ? ` (${mods.join(" ")})` : ""}${hitNote}`);
      }

      if (sp.lifeDrainPct && spellDmgDealt > 0) {
        const drainAmt = Math.max(2, Math.round(spellDmgDealt * sp.lifeDrainPct));
        state.hp = Math.min(d.maxHp, state.hp + drainAmt);
        if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🩸 +${drainAmt} HP`, "#4ade80", fxImpactMs + 80);
        activeCombat.log.unshift(`🩸 ${sp.name} siphons +${drainAmt} HP from life-drain!`);
      }

      if (sp.selfCleanse && activeCombat.heroDot) {
        activeCombat.heroDot = null;
        activeCombat.log.unshift(`✨ ${sp.name} cleanses all active Burn/Poison/Bleed effects!`);
      }
      if (sp.grantMoveFt && v?.state) {
        v.state.hero.moveLeft = (v.state.hero.moveLeft || 0) + sp.grantMoveFt;
        v.recomputeHeroReachable();
        v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${sp.grantMoveFt}ft MOVE`, "#38bdf8", 80);
        activeCombat.log.unshift(`💨 ${sp.name} grants +${sp.grantMoveFt}ft movement!`);
      }

      if (sp.healDice || sp.healBase) {
        const healStatKey = sp.healStat || sp.stat || "spirit";
        const statVal = d.s[healStatKey] || 0;
        const bonus = (sp.healBonus || 0) + (sp.healBase || 0) + (subP.healBonus || 0);
        let rolled = 0;
        let rollText = "";
        if (sp.healDice) {
          const hr = rollDiceSpec(sp.healDice);
          rolled = hr.total;
          rollText = `${hr.label}${bonus ? `+${bonus}` : ""}+${statVal}`;
        } else {
          rollText = `${bonus}+${statVal}`;
        }
        const heal = rolled + bonus + statVal;
        const PartyMod = window.OAKHAVEN?.Party;
        if (allyTarget.kind === "companion" && allyTarget.unit) {
          const compUnit = allyTarget.unit;
          const compRef = (state.party || []).find(c => c.id === compUnit.id);
          const compMax = compRef && PartyMod?.getCompanionDerived
            ? PartyMod.getCompanionDerived(compRef, ITEMS_DB).maxHp
            : (compUnit.maxHp || 30);
          const nextHp = Math.min(compMax, (compRef?.hp ?? compUnit.hp) + heal);
          if (compRef) compRef.hp = nextHp;
          compUnit.hp = nextHp;
          if (v?.state) v.spawnFloatDelayed(compUnit.x, compUnit.y, `+${heal} HP`, "#4ade80", fxImpactMs);
          activeCombat.log.unshift(`💚 ${sp.name} heals ${compRef?.name || compUnit.name} (${rollText} = +${heal} HP → ${nextHp}/${compMax})!`);
        } else if (allyTarget.kind === "ally" && allyTarget.unit) {
          const au = allyTarget.unit;
          au.hp = Math.min(au.maxHp || 30, (au.hp || 0) + heal);
          if (v?.state) v.spawnFloatDelayed(au.x, au.y, `+${heal} HP`, "#4ade80", fxImpactMs);
          activeCombat.log.unshift(`💚 ${sp.name} heals ${au.name} (${rollText} = +${heal} HP → ${au.hp}/${au.maxHp})!`);
        } else {
          state.hp = Math.min(d.maxHp, state.hp + heal);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${heal} HP`, "#4ade80", fxImpactMs);
          activeCombat.log.unshift(`💚 ${sp.name} rolls ${rollText} = +${heal} HP restored!`);
        }
      }

      if (sp.chillTurns && hitEnemy) {
        activeCombat.chilled = Math.max(activeCombat.chilled, sp.chillTurns);
        activeCombat.log.unshift(`❄️ ${activeCombat.name} is chilled (-2 Enemy Atk for ${sp.chillTurns} turns)!`);
      }
      if (sp.rootTurns && hitEnemy) {
        activeCombat.rooted = Math.max(activeCombat.rooted || 0, sp.rootTurns);
        activeCombat.log.unshift(`🧊 ${activeCombat.name} is ROOTED in place (0 ft movement for ${sp.rootTurns}t)!`);
      }
      if (sp.dot && hitEnemy) {
        activeCombat.dot = { dmg: sp.dot.dmg, turns: sp.dot.turns, label: sp.dot.label || sp.name };
        activeCombat.log.unshift(`🔥 ${activeCombat.name} suffers ${activeCombat.dot.label} (${sp.dot.dmg} dmg/t, ${sp.dot.turns}t)!`);
      }
      if (sp.stunTurns && hitEnemy) {
        if (v?.active && Array.isArray(hitEnemies) && hitEnemies.length > 0) {
          hitEnemies.forEach(te => { if (te) te.stunned = Math.max(te.stunned || 0, sp.stunTurns); });
        } else {
          activeCombat.stunned = Math.max(activeCombat.stunned, sp.stunTurns);
        }
        activeCombat.log.unshift(`⚡ ${activeCombat.name} is STUNNED (${sp.stunTurns}t)!`);
      }
      if (sp.armorShred && (hitEnemy || sp.rangeFt > 0)) {
        activeCombat.armorShred = { ac: sp.armorShred.ac || 2, turns: sp.armorShred.turns || 2 };
        activeCombat.log.unshift(`🔨 ${sp.name} exposes defenses (-${activeCombat.armorShred.ac} Enemy AC, ${activeCombat.armorShred.turns}t)!`);
      }
      if (sp.selfBuffAtk) {
        activeCombat.heroAtkBuff = Math.max(activeCombat.heroAtkBuff || 0, sp.selfBuffAtk.atk);
        activeCombat.heroAtkBuffTurns = Math.max(activeCombat.heroAtkBuffTurns || 0, sp.selfBuffAtk.turns);
        activeCombat.log.unshift(`⚔️ ${sp.name} grants +${sp.selfBuffAtk.atk} ATK (${sp.selfBuffAtk.turns}t)!`);
      }
      if (sp.reflectTurns) {
        activeCombat.reflectTurns = Math.max(activeCombat.reflectTurns || 0, sp.reflectTurns);
        if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🪩 REFLECT (${sp.reflectTurns}t)`, "#facc15", Math.max(90, fxImpactMs));
        activeCombat.log.unshift(`🪩 ${sp.name} weaves a Reflective Barrier (50% thorns for ${sp.reflectTurns}t)!`);
      }
      if (sp.dmgReduceTurns) {
        activeCombat.dmgReduceTurns = { amt: sp.dmgReduceTurns.amt || 2, turns: sp.dmgReduceTurns.turns || 3 };
        if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🪨 -${activeCombat.dmgReduceTurns.amt} DMG`, "#cbd5e1", Math.max(90, fxImpactMs));
        activeCombat.log.unshift(`🪨 ${sp.name} reduces all incoming damage by ${activeCombat.dmgReduceTurns.amt} (${activeCombat.dmgReduceTurns.turns}t)!`);
      }
      if (sp.pushFt && hitEnemy && v?.active) {
        const targets = Array.isArray(hitEnemies) ? hitEnemies : [v.getSelectedEnemy()].filter(Boolean);
        let maxPushed = 0;
        for (const te of targets) maxPushed = Math.max(maxPushed, v.displaceEnemy(sp.pushFt, false, te));
        if (maxPushed > 0) activeCombat.log.unshift(`💨 ${sp.name} knocks foes back ${maxPushed} ft!`);
      }
      if (sp.pullFt && hitEnemy && v?.active) {
        const targets = Array.isArray(hitEnemies) ? hitEnemies : [v.getSelectedEnemy()].filter(Boolean);
        let maxPulled = 0;
        for (const te of targets) maxPulled = Math.max(maxPulled, v.displaceEnemy(sp.pullFt, true, te));
        if (maxPulled > 0) activeCombat.log.unshift(`🪝 ${sp.name} pulls foes ${maxPulled} ft closer!`);
      }
      if (sp.aoe && !hitEnemy) {
        activeCombat.log.unshift(`${icon} ${sp.name} coats the battlefield in ${sp.aoe.label || sp.name} (${sp.aoe.turns || 3}t)!`);
      }
      if (sp.shieldTurns) {
        if (allyTarget.kind === "companion" && allyTarget.unit) {
          const compRef = (state.party || []).find(c => c.id === allyTarget.unit.id);
          if (compRef) compRef.shieldTurns = Math.max(compRef.shieldTurns || 0, sp.shieldTurns);
          if (v?.state) v.spawnFloatDelayed(allyTarget.unit.x, allyTarget.unit.y, "🛡️ +3 AC", "#93c5fd", Math.max(80, fxImpactMs));
          activeCombat.log.unshift(`🛡️ ${sp.name} grants ${compRef?.name || allyTarget.unit.name} +3 AC for ${sp.shieldTurns} turns!`);
        } else {
          state.shieldTurns = Math.max(state.shieldTurns, sp.shieldTurns);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, "🛡️ +3 AC", "#93c5fd", Math.max(80, fxImpactMs));
          activeCombat.log.unshift(`🛡️ ${sp.name} grants +3 AC for ${sp.shieldTurns} turns!`);
        }
      }
      if (sp.evadeTurns) {
        if (allyTarget.kind === "companion" && allyTarget.unit) {
          const compRef = (state.party || []).find(c => c.id === allyTarget.unit.id);
          if (compRef) compRef.evadeTurns = Math.max(compRef.evadeTurns || 0, sp.evadeTurns);
          if (v?.state) v.spawnFloatDelayed(allyTarget.unit.x, allyTarget.unit.y, "🌑 +2 AC", "#c084fc", Math.max(80, fxImpactMs));
          activeCombat.log.unshift(`🌑 ${sp.name} grants ${compRef?.name || allyTarget.unit.name} +2 AC for ${sp.evadeTurns} turns!`);
        } else {
          state.evadeTurns = Math.max(state.evadeTurns, sp.evadeTurns);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, "🌑 +2 AC", "#c084fc", Math.max(80, fxImpactMs));
          activeCombat.log.unshift(`🌑 ${sp.name} grants +2 AC for ${sp.evadeTurns} turns!`);
        }
      }

      renderPartyBar();
      combatAfterPlayer(fxImpactMs);
    }

    function combatMartialAbility(name) {
      if (!activeCombat || activeCombat.victoryPending) return;
      ensureHeroProgressionState(state);
      if (!state.preparedAbilities.includes(name)) {
        return toast(`${name} is not prepared! Prepare abilities in Oakhaven.`, "bad");
      }
      const ab = ABILITIES_LIST.find(a => a.name === name);
      if (!ab) return;
      const cdLeft = activeCombat.abilityCooldowns?.[ab.name] || 0;
      if (cdLeft > 0) {
        return toast(`⏳ ${ab.name} is on cooldown (${cdLeft} turn${cdLeft === 1 ? "" : "s"} remaining)!`, "info");
      }
      const slot = ab.castingTime === "bonus" ? "bonus" : "action";
      if (!checkVttSlotReady(slot)) return;
      const v = window.OAKHAVEN?.VTT;

      beginAbilityTargeting("ability", ab, { key: `ability:${ab.name}`, weapon: v?.state?.weapon }, (tInfo) => {
        if (!activeCombat || activeCombat.victoryPending) return;
        if ((activeCombat.abilityCooldowns?.[ab.name] || 0) > 0) return;
        if (!checkVttSlotReady(slot)) return;

        let fromTileVfx = null;
        let toTileVfx = null;

        // 1. Pre-damage movement mechanics: Charge, Swap, or Leap Teleport
        if (ab.chargeToTarget && v?.active && v.state && tInfo.target) {
          const chRes = v.chargeHeroToEnemy(tInfo.target, ab.rangeFt || 25);
          if (!chRes.ok) {
            return toast("No open melee space adjacent to that enemy to Charge into!", "bad");
          }
          fromTileVfx = { x: chRes.fromX, y: chRes.fromY };
          toTileVfx = { x: chRes.toX, y: chRes.toY };
          if (ab.aoe) {
            const cTiles = v.getAoeTiles(tInfo.target.x, tInfo.target.y, ab.aoe.radiusSq || 1);
            tInfo.hitEnemies = v.getEnemiesInTiles(cTiles);
            tInfo.hitEnemy = tInfo.hitEnemies.length > 0;
          } else {
            tInfo.hitEnemies = [tInfo.target];
            tInfo.hitEnemy = true;
          }
        } else if (ab.swapWithTarget && v?.active && v.state && tInfo.target) {
          const swRes = v.swapHeroWithUnit(tInfo.target);
          if (swRes.ok) {
            fromTileVfx = { x: swRes.fromX, y: swRes.fromY };
            toTileVfx = { x: swRes.toX, y: swRes.toY };
            tInfo.hitEnemies = [tInfo.target];
            tInfo.hitEnemy = true;
          }
        } else if (ab.teleportFt && v?.active && v.state && tInfo.x !== undefined && tInfo.y !== undefined) {
          toTileVfx = { x: tInfo.x, y: tInfo.y };
          if (ab.aoe || ab.dmgDice || ab.dmgBase) {
            const lTiles = v.getAoeTiles(tInfo.x, tInfo.y, ab.aoe?.radiusSq || 1);
            const lEnemies = v.getEnemiesInTiles(lTiles);
            tInfo.tiles = lTiles;
            tInfo.hitEnemies = lEnemies;
            tInfo.target = lEnemies[0] || null;
            tInfo.hitEnemy = lEnemies.length > 0;
          }
        }

        // Consume Action / Bonus slot & start turn cooldown!
        consumeVttSlot(slot);
        activeCombat.abilityCooldowns = activeCombat.abilityCooldowns || {};
        activeCombat.abilityCooldowns[ab.name] = ab.cooldown || 3;

        const d = getDerived(state);
        const subP = getSubclassPassiveTotals(state);
        const icon = ab.icon || "💥";
        if (ab.stunTurns) sfx("stun");
        else if (ab.guaranteedCrit) sfx("crit");
        else if (ab.dmgDice || ab.multiStrike) sfx("sword");
        else if (ab.healDice || ab.healBase) sfx("heal");
        else sfx("shield");

        // Expand chain ricochet targets if applicable
        let primaryTarget = tInfo.target || (Array.isArray(tInfo.hitEnemies) ? tInfo.hitEnemies[0] : v?.getSelectedEnemy?.());
        let targetList = (Array.isArray(tInfo.hitEnemies) && tInfo.hitEnemies.length > 0)
          ? [...tInfo.hitEnemies]
          : (primaryTarget ? [primaryTarget] : null);
        if (ab.chainTargets > 0 && primaryTarget && v?.getChainEnemies) {
          const extras = v.getChainEnemies(primaryTarget, ab.chainTargets, ab.chainRangeFt || 15);
          targetList = [primaryTarget, ...extras];
        }

        // Play Visual Choreography
        const isSelfPbaoe = tInfo.tgt?.mode === "pbaoe";
        const fxCenterTile = toTileVfx || (tInfo.x !== undefined && (tInfo.tgt?.mode === "aoe" || isSelfPbaoe) ? { x: tInfo.x, y: tInfo.y } : null);
        const fxRes = v?.state
          ? v.playAbilityVfx({
              kind: "ability",
              obj: ab,
              fromTile: fromTileVfx,
              toTile: fxCenterTile,
              toUnit: tInfo.allyTarget?.unit || primaryTarget,
              targeting: tInfo.tgt,
              targets: targetList || []
            })
          : { impactMs: 0 };
        const impMs = fxRes.impactMs || 0;

        // Hazard zone creation
        if (ab.aoe?.hazard && v?.active && v.state && (ab.aoe.turns > 0 && (ab.aoe.hazardDmg > 0 || ab.aoe.difficult))) {
          const zx = ab.aoe.selfCentered ? v.state.hero.x : (fxCenterTile?.x ?? primaryTarget?.x ?? v.state.hero.x);
          const zy = ab.aoe.selfCentered ? v.state.hero.y : (fxCenterTile?.y ?? primaryTarget?.y ?? v.state.hero.y);
          const zTiles = (tInfo.tiles && tInfo.tiles.length > 0 && !ab.aoe.selfCentered) ? tInfo.tiles : v.getAoeTiles(zx, zy, ab.aoe.radiusSq || 1);
          v.addHazardZone(zTiles, { ...ab.aoe, hazardDmg: ab.aoe.hazardDmg || 0, turns: ab.aoe.turns || 2 }, ab.aoe.label || ab.name, ab, impMs);
          activeCombat.log.unshift(`🌋 [${ab.name}] Created ${ab.aoe.label || ab.name} (${ab.aoe.turns}t)!`);
        }

        const prevAliveCount = countLivingCombatEnemies();
        const isExecuteTarget = !!(ab.executeBonus && activeCombat.hp > 0 && activeCombat.hp <= Math.ceil(activeCombat.maxHp * 0.40));
        let totalDmgDealt = 0;

        if (ab.multiStrike) {
          const effAtk = d.atk + (activeCombat.heroAtkBuffTurns > 0 ? activeCombat.heroAtkBuff : 0) + (activeCombat.huntersMark ? 3 : 0);
          const effEnemyAc = getEffectiveEnemyAc(activeCombat);
          let totalDmg = 0, hits = 0;
          for (let k = 0; k < ab.multiStrike; k++) {
            const r = roll2d6();
            if (r.total + effAtk >= effEnemyAc || r.total >= (subP.critRange || 12) || ab.guaranteedCrit) {
              let sd = roll(6) + Math.max(1, Math.floor(effAtk / 3));
              if (r.total >= (subP.critRange || 12) || ab.guaranteedCrit) sd = Math.round(sd * 1.5);
              if (isExecuteTarget) sd *= 2;
              if (activeCombat.rageActive) sd *= 2;
              totalDmg += sd;
              hits++;
            }
          }
          totalDmgDealt += totalDmg;
          applyCombatDamage(totalDmg, targetList);
          if (v?.state && primaryTarget) {
            v.spawnFloatDelayed(primaryTarget.x, primaryTarget.y, totalDmg > 0 ? `${icon} -${totalDmg}` : "MISS", totalDmg > 0 ? "#fb923c" : "#94a3b8", impMs);
          }
          activeCombat.log.unshift(`${icon} [${ab.name}] ${ab.multiStrike} strikes (${hits} hit) for ${totalDmg} dmg! (${ab.cooldown}t CD)`);
        }

        if (ab.dmgDice || ab.dmgBase) {
          const statKey = ab.dmgStat || "might";
          const statVal = d.s[statKey] || 0;
          const statusBonus = computeBonusVsStatus(ab, primaryTarget);
          const bonus = (ab.dmgBonus || 0) + (ab.dmgBase || 0) + statusBonus;
          const dr = ab.dmgDice ? rollDiceSpec(ab.dmgDice) : { total: 0, label: "" };
          let dmg = dr.total + bonus + statVal;
          if (activeCombat.undead && subP.undeadDmgBonus) dmg += subP.undeadDmgBonus;
          if (activeCombat.isBoss && subP.bossDmgBonus) dmg += subP.bossDmgBonus;
          if (ab.undeadDouble && activeCombat.undead) dmg *= 2;
          if (ab.guaranteedCrit) dmg = Math.round(dmg * 1.5);
          if (isExecuteTarget) dmg *= 2;
          if (activeCombat.rageActive) dmg *= 2;
          const elemRes = applyElementalMod(dmg, ab.dmgType, activeCombat);
          dmg = elemRes.dmg;
          const hitMult = (Array.isArray(targetList) && targetList.length > 0) ? targetList.length : 1;
          totalDmgDealt += dmg * hitMult;
          if (hitMult > 0 && (tInfo.hitEnemy || primaryTarget)) {
            applyCombatDamage(dmg, targetList);
            if (v?.state && targetList) {
              targetList.forEach(te => v.spawnFloatDelayed(te.x, te.y, `${ab.guaranteedCrit ? "CRIT " : ""}-${dmg}`, "#fb923c", impMs));
            }
          }
          const mods = [];
          if (statusBonus > 0) mods.push(`💥 +${statusBonus} Status`);
          if (ab.guaranteedCrit) mods.push("🎯 CRIT");
          if (isExecuteTarget) mods.push("💀 EXEC 2x");
          if (elemRes.note) mods.push(elemRes.note);
          const hitStr = (targetList && targetList.length > 1) ? ` to ${targetList.length} foes` : "";
          activeCombat.log.unshift(`${icon} [${ab.name}] ${dr.label}${bonus ? `+${bonus}` : ""}+${statVal} = ${dmg}${ab.dmgType ? ` ${ab.dmgType}` : ""} dmg${hitStr}${mods.length ? ` (${mods.join(" ")})` : ""}! (${ab.cooldown}t CD)`);
        } else if (!ab.multiStrike) {
          activeCombat.log.unshift(`${icon} [${ab.name}] activated! (${ab.cooldown}t Cooldown)`);
        }

        // Healing, Drain, Cleanse, Resources
        if (ab.lifeDrainPct && totalDmgDealt > 0) {
          const drainAmt = Math.max(2, Math.round(totalDmgDealt * ab.lifeDrainPct));
          state.hp = Math.min(d.maxHp, state.hp + drainAmt);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🩸 +${drainAmt} HP`, "#4ade80", impMs + 90);
          activeCombat.log.unshift(`🩸 [${ab.name}] Drained +${drainAmt} HP!`);
        }
        if (ab.healDice || ab.healBase) {
          const statVal = d.s[ab.healStat || "might"] || 0;
          const bonus = (ab.healBonus || 0) + (ab.healBase || 0) + (subP.healBonus || 0);
          const hr = ab.healDice ? rollDiceSpec(ab.healDice) : { total: 0, label: "" };
          const heal = hr.total + bonus + statVal;
          state.hp = Math.min(d.maxHp, state.hp + heal);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `💚 +${heal} HP`, "#4ade80", impMs);
          activeCombat.log.unshift(`💚 [${ab.name}] Restored +${heal} HP!`);
        }
        if (ab.selfCleanse && activeCombat.heroDot) {
          activeCombat.heroDot = null;
          activeCombat.log.unshift(`✨ [${ab.name}] Cleansed active Burn/Poison/Bleed DoTs!`);
        }
        if (ab.restoreMp) {
          state.mp = Math.min(d.maxMp, state.mp + ab.restoreMp);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${ab.restoreMp} MP`, "#38bdf8", 80);
          activeCombat.log.unshift(`🔷 [${ab.name}] Recovered +${ab.restoreMp} MP!`);
        }
        if (ab.empowerNextSpell) {
          activeCombat.nextSpellDouble = true;
          activeCombat.log.unshift(`🔮 [${ab.name}] Next combat Spell deals 2x damage!`);
        }

        // Control & Debuffs on enemies (only if targets were hit or targeted cleanly)
        const didHitFoes = !!(tInfo.hitEnemy || (targetList && targetList.length > 0 && !ab.aoe));
        if (ab.stunTurns && didHitFoes) {
          if (v?.active && Array.isArray(targetList) && targetList.length > 0) {
            targetList.forEach(te => {
              if (te && te.hp > 0) {
                te.stunned = Math.max(te.stunned || 0, ab.stunTurns);
                v.spawnFloatDelayed(te.x, te.y, `⚡ STUN (${ab.stunTurns}t)`, "#fde047", impMs + 40);
              }
            });
          } else {
            activeCombat.stunned = Math.max(activeCombat.stunned || 0, ab.stunTurns);
          }
          activeCombat.log.unshift(`⚡ [${ab.name}] STUNNED target${targetList?.length > 1 ? "s" : ""} for ${ab.stunTurns}t!`);
        }
        if (ab.rootTurns && didHitFoes) {
          if (v?.active && Array.isArray(targetList) && targetList.length > 0) {
            targetList.forEach(te => { if (te) te.rooted = Math.max(te.rooted || 0, ab.rootTurns); });
            if (primaryTarget) v.spawnFloatDelayed(primaryTarget.x, primaryTarget.y, `🧊 ROOTED (${ab.rootTurns}t)`, "#38bdf8", impMs + 50);
          } else {
            activeCombat.rooted = Math.max(activeCombat.rooted || 0, ab.rootTurns);
          }
          activeCombat.log.unshift(`🧊 [${ab.name}] ROOTED foes in place (${ab.rootTurns}t)!`);
        }
        if (ab.chillTurns && didHitFoes) {
          activeCombat.chilled = Math.max(activeCombat.chilled || 0, ab.chillTurns);
          activeCombat.log.unshift(`❄️ [${ab.name}] Weakened foes (-2 Enemy ATK, ${ab.chillTurns}t)!`);
        }
        if (ab.dot && didHitFoes) {
          activeCombat.dot = { dmg: ab.dot.dmg, turns: ab.dot.turns, label: ab.dot.label || ab.name };
          activeCombat.log.unshift(`🩸 [${ab.name}] Applied ${activeCombat.dot.label} (${ab.dot.dmg} dmg/t, ${ab.dot.turns}t)!`);
        }
        if (ab.armorShred && (didHitFoes || ab.rangeFt > 0)) {
          activeCombat.armorShred = { ac: ab.armorShred.ac || 2, turns: ab.armorShred.turns || 2 };
          activeCombat.log.unshift(`🔨 [${ab.name}] Shattered -${activeCombat.armorShred.ac} Enemy AC (${activeCombat.armorShred.turns}t)!`);
        }
        if (ab.markVuln) {
          activeCombat.markVuln = { pct: ab.markVuln.pct || 0.25, turns: ab.markVuln.turns || 2 };
          activeCombat.log.unshift(`🎯 [${ab.name}] Target EXPOSED (+${Math.round(activeCombat.markVuln.pct * 100)}% dmg taken, ${activeCombat.markVuln.turns}t)!`);
        }
        if ((ab.pushFt || ab.pullFt) && didHitFoes && v?.active && targetList) {
          const isPull = !!ab.pullFt;
          const distFt = ab.pullFt || ab.pushFt;
          targetList.forEach(te => { if (te && te.hp > 0) v.displaceEnemy(distFt, isPull, te); });
          activeCombat.log.unshift(`${isPull ? "🪝" : "💨"} [${ab.name}] ${isPull ? "Pulled" : "Knocked"} foes ${distFt}ft!`);
        }

        // Defenses, Stances, Party Auras & Mobility
        if (ab.tauntTurns) {
          activeCombat.tauntTurns = Math.max(activeCombat.tauntTurns || 0, ab.tauntTurns);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🧲 TAUNT (${ab.tauntTurns}t)`, "#fb923c", 90);
          activeCombat.log.unshift(`🧲 [${ab.name}] Enemies are TAUNTED onto you (${ab.tauntTurns}t)!`);
        }
        if (ab.shieldTurns) state.shieldTurns = Math.max(state.shieldTurns || 0, ab.shieldTurns);
        if (ab.evadeTurns) state.evadeTurns = Math.max(state.evadeTurns || 0, ab.evadeTurns);
        if (ab.reflectTurns) {
          activeCombat.reflectTurns = Math.max(activeCombat.reflectTurns || 0, ab.reflectTurns);
          activeCombat.log.unshift(`🪩 [${ab.name}] Reflecting 50% incoming hit dmg (${ab.reflectTurns}t)!`);
        }
        if (ab.dmgReduceTurns) {
          activeCombat.dmgReduceTurns = { amt: ab.dmgReduceTurns.amt || 3, turns: ab.dmgReduceTurns.turns || 2 };
          activeCombat.log.unshift(`🛡️ [${ab.name}] Braced (-${activeCombat.dmgReduceTurns.amt} dmg taken, ${activeCombat.dmgReduceTurns.turns}t)!`);
        }
        if (ab.counterStanceTurns) {
          activeCombat.counterStance = { dmg: ab.counterStanceTurns.dmg || 5, stat: ab.counterStanceTurns.stat || "agility", turns: ab.counterStanceTurns.turns || 2 };
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🤺 RIPOSTE STANCE`, "#fde047", 100);
          activeCombat.log.unshift(`🤺 [${ab.name}] Counter-Stance ready for ${ab.counterStanceTurns.turns}t!`);
        }
        if (ab.nextAttackMods) {
          activeCombat.nextAttackMods = { ...ab.nextAttackMods };
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `⚡ NEXT HIT BUFF`, "#fde047", 100);
          activeCombat.log.unshift(`⚡ [${ab.name}] Next Attack empowered (${ab.nextAttackMods.label || "Empowered"})!`);
        }
        if (ab.selfBuffAtk) {
          activeCombat.heroAtkBuff = Math.max(activeCombat.heroAtkBuff || 0, ab.selfBuffAtk.atk);
          activeCombat.heroAtkBuffTurns = Math.max(activeCombat.heroAtkBuffTurns || 0, ab.selfBuffAtk.turns);
        }
        if (ab.freeDisengage && v?.state) {
          v.state.hero.disengaged = true;
          activeCombat.log.unshift(`🦶 [${ab.name}] Disengaged cleanly (no Opportunity Attacks)!`);
        }
        if (ab.grantMoveFt && v?.state) {
          v.state.hero.moveLeft = (v.state.hero.moveLeft || 0) + ab.grantMoveFt;
          v.recomputeHeroReachable();
          v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${ab.grantMoveFt}ft MOVE`, "#38bdf8", 80);
        }
        if (ab.partyBuff) {
          const pb = ab.partyBuff;
          const pbTurns = pb.turns || 3;
          if (pb.healBase) {
            const pHeal = pb.healBase + (subP.healBonus || 0);
            state.hp = Math.min(d.maxHp, state.hp + pHeal);
            if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${pHeal} HP`, "#4ade80", 90);
          }
          if (pb.ac) state.shieldTurns = Math.max(state.shieldTurns || 0, pbTurns);
          if (pb.atk) {
            activeCombat.heroAtkBuff = Math.max(activeCombat.heroAtkBuff || 0, pb.atk);
            activeCombat.heroAtkBuffTurns = Math.max(activeCombat.heroAtkBuffTurns || 0, pbTurns);
          }
          const PartyMod = window.OAKHAVEN?.Party;
          for (const c of (state.party || [])) {
            if (!c || c.dead || c.downed || c.hp <= 0) continue;
            const cd = PartyMod?.getCompanionDerived ? PartyMod.getCompanionDerived(c, ITEMS_DB) : { maxHp: 30 };
            if (pb.healBase) c.hp = Math.min(cd.maxHp, c.hp + pb.healBase + (subP.healBonus || 0));
            if (pb.ac) c.shieldTurns = Math.max(c.shieldTurns || 0, pbTurns);
            const cu = v?.state?.companions?.find(u => u.id === c.id);
            if (cu) { cu.hp = c.hp; if (pb.healBase) v.spawnFloatDelayed(cu.x, cu.y, `+${pb.healBase} HP`, "#4ade80", 120); }
          }
          for (const al of (v?.state?.allies || [])) {
            if (!al || al.hp <= 0) continue;
            if (pb.healBase) al.hp = Math.min(al.maxHp || al.hp, al.hp + pb.healBase);
            if (pb.ac) al.ac = (al.ac || 12) + 1;
          }
          activeCombat.log.unshift(`📣 [${ab.name}] Party Aura active (${pbTurns}t)!`);
        }

        // Cooldown Reset on Kill!
        if (ab.cooldownResetOnKill && countLivingCombatEnemies() < prevAliveCount) {
          delete activeCombat.abilityCooldowns[ab.name];
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `⚡ COOLDOWN RESET!`, "#fde047", impMs + 110);
          activeCombat.log.unshift(`⚡ [${ab.name}] KILL RESET — Cooldown immediately refreshed!`);
        }

        renderPartyBar();
        combatAfterPlayer(impMs);
      });
    }

    function combatItem(kind) {
      if (!activeCombat || activeCombat.victoryPending) return;
      const v = window.OAKHAVEN?.VTT;
      const subP = getSubclassPassiveTotals(state);
      if (kind === "potion") {
        if (activeCombat.noPotions) {
          return toast("🚫 Iron Will Challenge active — Healing Potions cannot be used in combat!", "bad");
        }
        // 5e 2024 Rule: Drinking a Potion uses your Bonus Action (or Action if Bonus is spent)
        if (v?.active && v.state) {
          if (v.state.turn !== "hero") return toast("Wait for the enemy's turn!", "info");
          if (v.state.hero.bonusUsed && v.state.hero.actionUsed) return toast("Both Bonus Action and Action are already used! Click End Turn.", "info");
        }
        const i = state.backpack.findIndex(e => ITEMS_DB[getEntryId(e)]?.type === "consumable" && (ITEMS_DB[getEntryId(e)]?.healHp || 0) > 0);
        if (i === -1) return toast("No healing potions or foods in backpack!", "bad");
        if (v?.active && v.state) {
          if (!v.state.hero.bonusUsed) v.state.hero.bonusUsed = true;
          else v.state.hero.actionUsed = true;
        }
        const usedId = consumeOneFromSlot("backpack", i);
        const it = ITEMS_DB[usedId];
        const d = getDerived(state);
        const herbBonus = hasSkill(state, "Herbalism") ? 3 : 0;
        const alchHpBonus = hasSkill(state, "Alchemy") ? 3 : 0;
        const alchMpBonus = hasSkill(state, "Alchemy") ? 2 : 0;
        const healAmt = (it.healHp || 0) + (subP.healBonus || 0) + herbBonus + alchHpBonus;
        const mpGainAmt = (it.healMp || 0) + alchMpBonus;
        state.hp = Math.min(d.maxHp, state.hp + healAmt);
        if (mpGainAmt > 0) state.mp = Math.min(d.maxMp, state.mp + mpGainAmt);
        sfx("potion");
        if (v?.state) {
          v.playAbilityVfx({ kind: "potion", obj: it, targeting: { mode: "self", rangeFt: 0 } });
          v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${healAmt} HP`, "#4ade80", 90);
        }
        activeCombat.log.unshift(`🧪 [Bonus Action] Used ${it.name} (+${healAmt} HP${mpGainAmt ? `, +${mpGainAmt} MP` : ""})!`);
        renderCombatPanel();
        renderSheet();
        return;
      } else if (kind === "bomb") {
        if (!checkVttActionReady()) return;
        const i = state.backpack.findIndex(e => ITEMS_DB[getEntryId(e)]?.type === "bomb");
        if (i === -1) return toast("No bombs or throwables in backpack!", "bad");
        const peekId = getEntryId(state.backpack[i]);
        const peekIt = ITEMS_DB[peekId];
        beginAbilityTargeting("bomb", { name: peekIt?.name || "Alchemist Bomb", icon: "💣" }, { key: "item:bomb", weapon: v?.state?.weapon }, ({ target }) => {
          if (!activeCombat || activeCombat.victoryPending) return;
          if (!checkVttActionReady()) return;
          const slotIdx = state.backpack.findIndex(e => ITEMS_DB[getEntryId(e)]?.type === "bomb");
          if (slotIdx === -1) return toast("No bombs or throwables in backpack!", "bad");
          consumeVttAction();
          const usedId = consumeOneFromSlot("backpack", slotIdx);
          const it = ITEMS_DB[usedId];
          const alchBombBonus = hasSkill(state, "Alchemy") ? 3 : 0;
          const diceSpec = it.dmgDice || (usedId === "alchemist_bomb" ? "2d6" : null);
          let rollInfo = "";
          let dmg = 0;
          if (diceSpec) {
            const br = rollDiceSpec(diceSpec);
            dmg = br.total + (subP.bombDmgBonus || 0) + alchBombBonus;
            rollInfo = ` (${br.label}${(subP.bombDmgBonus || alchBombBonus) ? `+${(subP.bombDmgBonus || 0) + alchBombBonus}` : ""})`;
          } else {
            dmg = (it.dmg || 10) + (subP.bombDmgBonus || 0) + alchBombBonus;
          }
          if (activeCombat.rageActive) dmg *= 2;
          sfx("bomb");
          const tgt = target || v?.getSelectedEnemy?.();
          const fxRes = v?.state
            ? v.playAbilityVfx({ kind: "bomb", obj: { ...it, name: it.name || "Alchemist Bomb" }, toUnit: tgt, targeting: { mode: "ranged", rangeFt: 30 } })
            : { impactMs: 0 };
          applyCombatDamage(dmg, tgt ? [tgt] : null);
          if (v?.state && tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `💣 -${dmg}`, "#fb923c", fxRes.impactMs);
          let extra = activeCombat.rageActive ? " [🔥 RAGE 2x!]" : "";
          if (subP.bombChillTurns > 0) {
            activeCombat.chilled = Math.max(activeCombat.chilled, subP.bombChillTurns);
            extra += ` & weakens foe (-2 Atk, ${subP.bombChillTurns}t)`;
          }
          activeCombat.log.unshift(`💣 Threw ${it.name}${rollInfo} at ${tgt?.name || activeCombat.name} for ${dmg} dmg${extra}!`);
          combatAfterPlayer(fxRes.impactMs);
        });
        return;
      } else if (kind === "torch") {
        if (!checkVttActionReady()) return;
        const i = state.backpack.findIndex(e => getEntryId(e) === "torch");
        if (i === -1) return toast("No Pitch Torches in backpack!", "bad");
        beginAbilityTargeting("torch", { name: "Pitch Torch", icon: "🔥" }, { key: "item:torch", weapon: v?.state?.weapon }, ({ target }) => {
          if (!activeCombat || activeCombat.victoryPending) return;
          if (!checkVttActionReady()) return;
          const slotIdx = state.backpack.findIndex(e => getEntryId(e) === "torch");
          if (slotIdx === -1) return toast("No Pitch Torches in backpack!", "bad");
          consumeVttAction();
          consumeOneFromSlot("backpack", slotIdx);
          let dmg = 6 + (subP.bombDmgBonus || 0) + (hasSkill(state, "Alchemy") ? 3 : 0);
          const undeadDouble = !!activeCombat.undead;
          if (undeadDouble) dmg *= 2;
          if (activeCombat.rageActive) dmg *= 2;
          sfx("bomb");
          const tgt = target || v?.getSelectedEnemy?.();
          const fxRes = v?.state
            ? v.playAbilityVfx({ kind: "torch", obj: { name: "Pitch Torch", dmgType: "fire" }, toUnit: tgt, targeting: { mode: "ranged", rangeFt: 25 } })
            : { impactMs: 0 };
          applyCombatDamage(dmg, tgt ? [tgt] : null);
          if (v?.state && tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `🔥 -${dmg}`, "#fbbf24", fxRes.impactMs);
          activeCombat.dot = { dmg: 3, turns: 3, label: "Burning" };
          activeCombat.chilled = Math.max(activeCombat.chilled, 2);
          const mods = [];
          if (undeadDouble) mods.push("2x Undead!");
          if (activeCombat.rageActive) mods.push("🔥 RAGE 2x!");
          activeCombat.log.unshift(`🔥 Hurled Pitch Torch at ${tgt?.name || activeCombat.name} for ${dmg} fire dmg${mods.length ? ` (${mods.join(" ")})` : ""}, igniting foe (3 Burning/t, 3t) & dazzling (-2 Enemy ATK, 2t)!`);
          combatAfterPlayer(fxRes.impactMs);
        });
        return;
      }
      combatAfterPlayer();
    }

    function useOocSubclassAbility(ab) {
      if (!ab || activeCombat) return;
      const cost = ab.mp || 0;
      if (state.mp < cost) return toast(`Need ${cost} MP!`, "bad");
      const d = getDerived(state);
      if (ab.craftItem) {
        if (!addToPack(ab.craftItem, ab.craftQty || 1)) return;
        state.mp -= cost;
        sfx("potion");
        const itemName = ITEMS_DB[ab.craftItem]?.name || ab.craftItem;
        toast(`${ab.icon || "🧪"} ${ab.name}: Crafted ${ab.craftQty || 1}x ${itemName}!`, "good");
        addLog(`${ab.name}: Crafted ${ab.craftQty || 1}x ${itemName} (-${cost} MP).`, "info");
        renderSheet();
        return;
      }
      state.mp -= cost;
      if (ab.healDice || ab.healBase) {
        const statVal = d.s[ab.healStat || "spirit"] || 0;
        const bonus = (ab.healBonus || 0) + (ab.healBase || 0);
        const hr = ab.healDice ? rollDiceSpec(ab.healDice) : { total: 0, label: "" };
        const heal = hr.total + bonus + statVal;
        state.hp = Math.min(d.maxHp, state.hp + heal);
        toast(`${ab.icon || "💚"} ${ab.name} ${hr.label}: +${heal} HP!`, "good");
      }
      if (ab.restoreLuck) {
        state.currentLuck = Math.min(d.maxLuck, state.currentLuck + ab.restoreLuck);
        toast(`${ab.icon || "🍀"} ${ab.name}: +${ab.restoreLuck} Current Luck!`, "good");
      }
      if (ab.shieldTurns) {
        state.shieldTurns = Math.max(state.shieldTurns, ab.shieldTurns);
        toast(`${ab.icon || "🛡️"} ${ab.name}: +3 AC for ${ab.shieldTurns} turns!`, "info");
      }
      renderSheet();
    }

    function combatSubclassAbility(ab, opts = {}) {
      if (!activeCombat || activeCombat.victoryPending || !ab) return;
      if (ab.oncePerCombat && activeCombat.usedAbilities.includes(ab.name)) {
        return toast(`${ab.name} can only be used once per combat!`, "info");
      }
      const cost = ab.mp || 0;
      if (state.mp < cost) return toast(`Need ${cost} MP!`, "bad");
      const slot = isBonusAbility(ab) ? "bonus" : "action";
      if (!checkVttSlotReady(slot)) return;
      const v = window.OAKHAVEN?.VTT;
      const abKind = opts.item ? "item" : "subclass";
      const abKey = opts.itemId ? `item:${opts.itemId}` : `sub:${ab.name}`;
      const abCtx = { key: abKey, weapon: v?.state?.weapon, item: opts.item || null, classId: state.archId || state.classId };

      beginAbilityTargeting(abKind, ab, abCtx, (tInfo) => {
        if (!activeCombat || activeCombat.victoryPending) return;
        if (ab.oncePerCombat && activeCombat.usedAbilities.includes(ab.name)) return;
        if (state.mp < cost) return toast(`Need ${cost} MP!`, "bad");
        if (!checkVttSlotReady(slot)) return;
        if (ab.craftItem && !ab.dmgDice && !ab.healDice && !ab.multiStrike) {
          if (!addToPack(ab.craftItem, ab.craftQty || 1)) return;
        }
        consumeVttSlot(slot);
        state.mp -= cost;
        if (ab.oncePerCombat) activeCombat.usedAbilities.push(ab.name);
        if (opts.onCommit) opts.onCommit();

        const d = getDerived(state);
        const subP = getSubclassPassiveTotals(state);
        const icon = ab.icon || "🌟";
        if (ab.summon) sfx("summon");
        else if (ab.stunTurns) sfx("stun");
        else if (ab.guaranteedCrit) sfx("crit");
        else if (ab.multiStrike) sfx("sword");
        else if (ab.craftItem && !ab.dmgDice) sfx("potion");
        else sfxSpell(ab.dmgType, !!(ab.healDice || ab.healBase), !!(ab.shieldTurns || ab.evadeTurns));

        const allyTarget = tInfo?.allyTarget || null;
        const allyComp = (allyTarget?.kind === "companion") ? (state.party || []).find(c => c.id === allyTarget.id) : null;
        const allyMaxHp = allyComp
          ? (window.OAKHAVEN?.Party?.getCompanionDerived?.(allyComp, ITEMS_DB)?.maxHp || allyTarget?.unit?.maxHp || allyComp.hp || 20)
          : (allyTarget?.unit?.maxHp || d.maxHp);

        // Handle Teleport-and-Strike / Leap abilities
        if (ab.teleportFt && v?.state && tInfo.x !== undefined && tInfo.y !== undefined) {
          const fromPtCopy = { x: v.state.hero.x, y: v.state.hero.y };
          v.state.hero.x = tInfo.x;
          v.state.hero.y = tInfo.y;
          v.state.hero.vx = tInfo.x;
          v.state.hero.vy = tInfo.y;
          v.recomputeHeroReachable();
          activeCombat.log.unshift(`✨ [${ab.name}] Teleported to (${tInfo.x}, ${tInfo.y}) from (${fromPtCopy.x}, ${fromPtCopy.y})!`);
          if (ab.dmgDice || ab.dmgBase || ab.multiStrike || ab.aoe) {
            const landTiles = v.getAoeTiles(tInfo.x, tInfo.y, ab.aoe?.radiusSq || 1);
            const landEnemies = v.getEnemiesInTiles(landTiles);
            if (landEnemies.length > 0) {
              tInfo.hitEnemies = landEnemies;
              tInfo.target = landEnemies[0];
              tInfo.hitEnemy = true;
            }
          }
        }

        const primaryTarget = allyTarget?.unit || tInfo.target || v?.getSelectedEnemy?.();
        const targetList = (Array.isArray(tInfo.hitEnemies) && tInfo.hitEnemies.length > 0)
          ? tInfo.hitEnemies
          : ((tInfo.target || v?.getSelectedEnemy?.()) ? [tInfo.target || v?.getSelectedEnemy?.()] : null);
        const aoeCenter = (tInfo.x !== undefined && (tInfo.tgt?.mode === "aoe" || tInfo.tgt?.mode === "pbaoe" || ab.teleportFt))
          ? { x: tInfo.x, y: tInfo.y }
          : null;
        const fxRes = v?.state
          ? v.playAbilityVfx({
              kind: abKind,
              obj: ab,
              toUnit: primaryTarget,
              toTile: aoeCenter,
              targeting: tInfo.tgt,
              ctx: abCtx,
              targets: targetList || []
            })
          : { impactMs: 0 };
        const impMs = fxRes.impactMs || 0;

        // Spawn persistent animated ground hazard zone if AoE defines hazard
        if (ab.aoe?.hazard && v?.active && v.state && typeof v.addHazardZone === "function") {
          const zx = ab.aoe.selfCentered ? v.state.hero.x : (aoeCenter?.x ?? primaryTarget?.x ?? v.state.hero.x);
          const zy = ab.aoe.selfCentered ? v.state.hero.y : (aoeCenter?.y ?? primaryTarget?.y ?? v.state.hero.y);
          const zRad = ab.aoe.radiusSq || 2;
          const zDur = ab.aoe.duration || ab.aoe.turns || 3;
          const zDmg = ab.aoe.dmgPerTurn || ab.aoe.hazardDmg || 4;
          const zTiles = v.getAoeTiles(zx, zy, zRad);
          v.addHazardZone(zTiles, { ...ab.aoe, hazardDmg: zDmg, turns: zDur }, ab.aoe.label || ab.name, ab, impMs);
          activeCombat.log.unshift(`🌋 [${ab.name}] Created ${ab.aoe.label || ab.name} (${zDmg} ${ab.aoe.hazard}/t, ${zDur}t)!`);
        }

        if (ab.craftItem) {
          const added = (ab.dmgDice || ab.healDice || ab.multiStrike) ? addToPack(ab.craftItem, ab.craftQty || 1) : true;
          if (added) {
            const itemName = ITEMS_DB[ab.craftItem]?.name || ab.craftItem;
            activeCombat.log.unshift(`${icon} [${ab.name}] conjured ${ab.craftQty || 1}x ${itemName} into your pack!`);
          }
        }

        if (ab.grantMoveFt && v?.state) {
          v.state.hero.moveLeft = (v.state.hero.moveLeft || 0) + ab.grantMoveFt;
          v.recomputeHeroReachable();
          v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${ab.grantMoveFt}ft MOVE`, "#38bdf8", 80);
          activeCombat.log.unshift(`💨 [${ab.name}] +${ab.grantMoveFt}ft Movement gained this turn!`);
        }

        const isExecuteTarget = !!(ab.executeBonus && activeCombat.hp > 0 && activeCombat.hp <= Math.ceil(activeCombat.maxHp * 0.40));
        let totalDamageDealt = 0;

        if (ab.multiStrike) {
          const effAtk = d.atk + (activeCombat.heroAtkBuffTurns > 0 ? activeCombat.heroAtkBuff : 0) + (activeCombat.huntersMark ? 3 : 0);
          const effEnemyAc = getEffectiveEnemyAc(activeCombat);
          let totalDmg = 0, hits = 0;
          for (let k = 0; k < ab.multiStrike; k++) {
            const r = roll2d6();
            if (r.total + effAtk >= effEnemyAc || r.total >= (subP.critRange || 12)) {
              let sd = roll(6) + Math.max(1, Math.floor(effAtk / 3));
              if (r.total >= (subP.critRange || 12)) sd = Math.round(sd * 1.5);
              if (isExecuteTarget) sd *= 2;
              if (activeCombat.rageActive) sd *= 2;
              totalDmg += sd;
              hits++;
            }
          }
          totalDamageDealt += totalDmg;
          applyCombatDamage(totalDmg, targetList);
          if (v?.state && primaryTarget) {
            v.spawnFloatDelayed(primaryTarget.x, primaryTarget.y, totalDmg > 0 ? `${icon}${isExecuteTarget ? " EXEC " : " "}-${totalDmg}` : "MISS", totalDmg > 0 ? "#fde047" : "#94a3b8", impMs);
          }
          activeCombat.log.unshift(`${icon} [${ab.name}] unleashed ${ab.multiStrike} strikes (${hits} hit) for ${totalDmg} dmg${isExecuteTarget ? " [💀 EXECUTE 2x!]" : ""}${activeCombat.rageActive ? " [🔥 RAGE 2x!]" : ""}!`);
        }

        if (ab.guaranteedCrit) {
          const effAtk = d.atk + (activeCombat.heroAtkBuffTurns > 0 ? activeCombat.heroAtkBuff : 0) + (activeCombat.huntersMark ? 3 : 0);
          let dmg = Math.round((roll(6) + roll(6) + Math.max(2, Math.floor(effAtk / 2))) * 1.5);
          if (isExecuteTarget) dmg *= 2;
          if (activeCombat.rageActive) dmg *= 2;
          totalDamageDealt += dmg;
          applyCombatDamage(dmg, targetList);
          if (v?.state && primaryTarget) v.spawnFloatDelayed(primaryTarget.x, primaryTarget.y, isExecuteTarget ? `EXEC CRIT -${dmg}!` : `CRIT -${dmg}!`, "#fde047", impMs);
          activeCombat.log.unshift(`${icon} [${ab.name}] CRITICAL STRIKE for ${dmg} dmg${isExecuteTarget ? " [💀 EXECUTE 2x!]" : ""}${activeCombat.rageActive ? " [🔥 RAGE 2x!]" : ""}!`);
        }

        if (ab.dmgDice || ab.dmgBase) {
          const statKey = ab.dmgStat || "might";
          const statVal = d.s[statKey] || 0;
          const bonus = (ab.dmgBonus || 0) + (ab.dmgBase || 0);
          const dr = ab.dmgDice ? rollDiceSpec(ab.dmgDice) : { total: 0, label: "" };
          let dmg = dr.total + bonus + statVal;
          if (activeCombat.undead && subP.undeadDmgBonus) dmg += subP.undeadDmgBonus;
          if (activeCombat.isBoss && subP.bossDmgBonus) dmg += subP.bossDmgBonus;
          const doubled = !!(ab.undeadDouble && activeCombat.undead);
          if (doubled) dmg *= 2;
          if (isExecuteTarget && !ab.guaranteedCrit && !ab.multiStrike) dmg *= 2;
          if (activeCombat.rageActive) dmg *= 2;
          totalDamageDealt += dmg;
          applyCombatDamage(dmg, targetList);
          if (v?.state && targetList) {
            targetList.forEach(te => v.spawnFloatDelayed(te.x, te.y, `-${dmg}`, "#7dd3fc", impMs));
          }
          const typeStr = ab.dmgType ? ` ${ab.dmgType}` : "";
          activeCombat.log.unshift(`${icon} [${ab.name}] rolls ${dr.label}${bonus ? `+${bonus}` : ""}+${statVal} = ${dmg}${typeStr} dmg${doubled ? " (2x Undead!)" : ""}${isExecuteTarget ? " [💀 EXECUTE 2x!]" : ""}${activeCombat.rageActive ? " [🔥 RAGE 2x!]" : ""}!`);
        }

        if (ab.lifeDrainPct && totalDamageDealt > 0) {
          const drainAmt = Math.max(2, Math.round(totalDamageDealt * ab.lifeDrainPct));
          state.hp = Math.min(d.maxHp, state.hp + drainAmt);
          if (v?.state) {
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🩸 +${drainAmt} HP`, "#4ade80", impMs + 90);
            for (const al of (v.state.allies || [])) {
              if (al.hp > 0 && al.hp < al.maxHp) {
                al.hp = Math.min(al.maxHp, al.hp + Math.ceil(drainAmt * 0.5));
                v.spawnFloatDelayed(al.x, al.y, `+${Math.ceil(drainAmt * 0.5)}`, "#4ade80", impMs + 120);
              }
            }
          }
          activeCombat.log.unshift(`🩸 [${ab.name}] Siphoned +${drainAmt} HP from life-drain!`);
        }

        if (ab.healDice || ab.healBase) {
          const statKey = ab.healStat || "spirit";
          const statVal = d.s[statKey] || 0;
          const bonus = (spOrAbHealBonus(ab)) + (subP.healBonus || 0);
          function spOrAbHealBonus(a) { return (a.healBonus || 0) + (a.healBase || 0); }
          const hr = ab.healDice ? rollDiceSpec(ab.healDice) : { total: 0, label: "" };
          const heal = hr.total + bonus + statVal;
          if (allyTarget?.kind === "companion" && allyComp) {
            allyComp.hp = Math.min(allyMaxHp, (allyComp.hp || 0) + heal);
            if (allyTarget.unit) allyTarget.unit.hp = allyComp.hp;
            if (v?.state && allyTarget.unit) v.spawnFloatDelayed(allyTarget.unit.x, allyTarget.unit.y, `+${heal} HP`, "#4ade80", impMs);
            activeCombat.log.unshift(`💚 [${ab.name}] heals ${allyComp.name} for +${heal} HP!`);
          } else if (allyTarget?.kind === "ally" && allyTarget.unit) {
            allyTarget.unit.hp = Math.min(allyTarget.unit.maxHp || heal, (allyTarget.unit.hp || 0) + heal);
            if (v?.state) v.spawnFloatDelayed(allyTarget.unit.x, allyTarget.unit.y, `+${heal} HP`, "#4ade80", impMs);
            activeCombat.log.unshift(`💚 [${ab.name}] heals ${allyTarget.unit.name} for +${heal} HP!`);
          } else {
            state.hp = Math.min(d.maxHp, state.hp + heal);
            if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${heal} HP`, "#4ade80", impMs);
            activeCombat.log.unshift(`💚 [${ab.name}] rolls ${hr.label}${bonus ? `+${bonus}` : ""}+${statVal} = +${heal} HP!`);
          }
        }

        if (ab.partyBuff) {
          const pb = ab.partyBuff;
          const pbTurns = pb.turns || 3;
          if (pb.healBase) {
            const pHeal = pb.healBase + (subP.healBonus || 0);
            state.hp = Math.min(d.maxHp, state.hp + pHeal);
            if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${pHeal} HP`, "#4ade80", 90);
          }
          if (pb.ac) state.shieldTurns = Math.max(state.shieldTurns || 0, pbTurns);
          if (pb.atk) {
            activeCombat.heroAtkBuff = Math.max(activeCombat.heroAtkBuff || 0, pb.atk);
            activeCombat.heroAtkBuffTurns = Math.max(activeCombat.heroAtkBuffTurns || 0, pbTurns);
          }
          const PartyMod = window.OAKHAVEN?.Party;
          for (const c of (state.party || [])) {
            if (!c || c.dead || c.downed || c.hp <= 0) continue;
            const cd = PartyMod?.getCompanionDerived ? PartyMod.getCompanionDerived(c, ITEMS_DB) : { maxHp: 30 };
            if (pb.healBase) c.hp = Math.min(cd.maxHp, c.hp + pb.healBase + (subP.healBonus || 0));
            if (pb.ac) c.shieldTurns = Math.max(c.shieldTurns || 0, pbTurns);
            const cu = v?.state?.companions?.find(u => u.id === c.id);
            if (cu) {
              cu.hp = c.hp;
              if (pb.healBase) v.spawnFloatDelayed(cu.x, cu.y, `+${pb.healBase} HP`, "#4ade80", 120);
              else if (pb.ac) v.spawnFloatDelayed(cu.x, cu.y, `🛡️ +${pb.ac} AC`, "#93c5fd", 120);
            }
          }
          for (const al of (v?.state?.allies || [])) {
            if (!al || al.hp <= 0) continue;
            if (pb.healBase) {
              al.hp = Math.min(al.maxHp || al.hp, al.hp + pb.healBase);
              v.spawnFloatDelayed(al.x, al.y, `+${pb.healBase} HP`, "#4ade80", 130);
            }
            if (pb.ac) al.ac = (al.ac || 12) + 1;
          }
          const bParts = [];
          if (pb.healBase) bParts.push(`+${pb.healBase} HP`);
          if (pb.ac) bParts.push(`+AC (${pbTurns}t)`);
          if (pb.atk) bParts.push(`+${pb.atk} ATK (${pbTurns}t)`);
          activeCombat.log.unshift(`🌟 [${ab.name}] Party Aura: ${bParts.join(", ")} across Hero & all Allies!`);
        }

        if (ab.restoreMp) {
          state.mp = Math.min(d.maxMp, state.mp + ab.restoreMp);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${ab.restoreMp} MP`, "#38bdf8", 80);
          activeCombat.log.unshift(`🔷 [${ab.name}] restored +${ab.restoreMp} MP!`);
        }
        if (ab.empowerNextSpell) {
          activeCombat.nextSpellDouble = true;
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, "🔮 2x NEXT SPELL!", "#c084fc", 100);
          activeCombat.log.unshift(`🔮 [${ab.name}] Your next combat Spell deals DOUBLE damage!`);
        }
        if (ab.restoreLuck) {
          state.currentLuck = Math.min(d.maxLuck, state.currentLuck + ab.restoreLuck);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${ab.restoreLuck} LUCK`, "#fde047", 80);
          activeCombat.log.unshift(`🍀 [${ab.name}] restored +${ab.restoreLuck} Current Luck!`);
        }
        if (ab.dot) {
          activeCombat.dot = { dmg: ab.dot.dmg, turns: ab.dot.turns, label: ab.dot.label || "Afflicted" };
          activeCombat.log.unshift(`☠️ ${activeCombat.name} is ${activeCombat.dot.label} (${ab.dot.dmg} dmg/turn for ${ab.dot.turns}t)!`);
        }
        if (ab.armorShred) {
          activeCombat.armorShred = { ac: ab.armorShred.ac || 2, turns: ab.armorShred.turns || 3 };
          if (v?.state && primaryTarget) v.spawnFloatDelayed(primaryTarget.x, primaryTarget.y, `🔨 -${activeCombat.armorShred.ac} AC`, "#fbbf24", impMs + 60);
          activeCombat.log.unshift(`🔨 [${ab.name}] Shattered enemy armor (-${activeCombat.armorShred.ac} AC for ${activeCombat.armorShred.turns}t)!`);
        }
        if (ab.reflectTurns) {
          activeCombat.reflectTurns = Math.max(activeCombat.reflectTurns || 0, ab.reflectTurns);
          if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🪩 REFLECT (${ab.reflectTurns}t)`, "#facc15", 90);
          activeCombat.log.unshift(`🪩 [${ab.name}] Reflective Barrier bounces 50% incoming dmg back for ${ab.reflectTurns} turns!`);
        }
        if (ab.rootTurns) {
          activeCombat.rooted = Math.max(activeCombat.rooted || 0, ab.rootTurns);
          if (targetList) targetList.forEach(te => { if (te) te.rooted = Math.max(te.rooted || 0, ab.rootTurns); });
          if (v?.state && primaryTarget) v.spawnFloatDelayed(primaryTarget.x, primaryTarget.y, `🧊 ROOTED (${ab.rootTurns}t)`, "#38bdf8", impMs + 70);
          activeCombat.log.unshift(`🧊 [${ab.name}] ${activeCombat.name} is ROOTED (0ft movement, ${ab.rootTurns}t)!`);
        }
        if ((ab.pushFt || ab.pullFt) && v?.active && v.state && typeof v.displaceEnemy === "function" && targetList) {
          const isPull = !!ab.pullFt;
          const distFt = ab.pullFt || ab.pushFt;
          targetList.forEach(te => {
            if (te && te.hp > 0) v.displaceEnemy(distFt, isPull, te);
          });
          activeCombat.log.unshift(`${isPull ? "🧲" : "💨"} [${ab.name}] ${isPull ? "Pulled" : "Hurl"} foes ${distFt}ft!`);
        }
        if (ab.summonKey || ab.summon) {
          const bestiary = window.OAKHAVEN?.summonBestiary || {};
          const tpl = (ab.summonKey && bestiary[ab.summonKey]) ? bestiary[ab.summonKey] : null;
          const sCount = Math.max(1, Math.min(3, ab.summonCount || 1));
          const statScale = Math.floor((d.s[ab.dmgStat || "arcana"] || 0) / 3);
          if (v?.active && v.state) {
            let spawnedCount = 0;
            for (let si = 0; si < sCount; si++) {
              const sCfg = tpl ? {
                ...tpl,
                hp: (tpl.hp || 24) + (subP.summonHpBonus || 0),
                dmgBonus: (tpl.dmgBonus || 2) + (subP.summonDmgBonus || 0) + statScale
              } : {
                name: ab.summon.name,
                icon: ab.summon.icon || "🐾",
                hp: Math.max(18, (ab.summon.dmg || 6) * 4) + (subP.summonHpBonus || 0),
                ac: 13,
                speed: 35,
                atk: Math.max(4, Math.floor((state.level || 1) / 2) + 4),
                dmgDice: "2d6",
                dmgBonus: Math.max(1, Math.floor((ab.summon.dmg || 6) / 2)) + (subP.summonDmgBonus || 0),
                dmgType: "physical",
                rangeFt: 5
              };
              const ally = v.spawnAlly(tpl ? ab.summonKey : null, sCfg);
              if (ally) {
                spawnedCount++;
                v.playAbilityVfx({ kind: abKind, obj: ab, toUnit: ally, targeting: tInfo.tgt });
              }
            }
            if (spawnedCount > 0) {
              const sName = tpl?.name || ab.summon?.name || "Ally";
              activeCombat.log.unshift(`${icon} Summoned ${spawnedCount > 1 ? `${spawnedCount}x ` : ""}${sName} onto the battlemap!`);
            }
          } else {
            const sName = tpl?.name || ab.summon?.name || "Summoned Ally";
            const sDmg = tpl ? (6 + (subP.summonDmgBonus || 0) + statScale) : (ab.summon?.dmg || 6);
            activeCombat.summon = { name: sName, icon: tpl?.icon || ab.summon?.icon || "🐾", dmg: sDmg * sCount, turns: 4 };
            activeCombat.log.unshift(`${activeCombat.summon.icon} Summoned ${sCount > 1 ? `${sCount}x ` : ""}${sName} (${activeCombat.summon.dmg} dmg/turn for 4t)!`);
          }
        }
        if (ab.selfBuffAtk) {
          activeCombat.heroAtkBuff = ab.selfBuffAtk.atk;
          activeCombat.heroAtkBuffTurns = Math.max(activeCombat.heroAtkBuffTurns, ab.selfBuffAtk.turns);
          activeCombat.log.unshift(`🔥 [${ab.name}] grants +${ab.selfBuffAtk.atk} Attack for ${ab.selfBuffAtk.turns} turns!`);
        }
        if (ab.stunTurns) {
          activeCombat.stunned = Math.max(activeCombat.stunned, ab.stunTurns);
          activeCombat.log.unshift(`⚡ ${activeCombat.name} is STUNNED (${ab.stunTurns}t)!`);
        }
        if (ab.chillTurns) {
          activeCombat.chilled = Math.max(activeCombat.chilled, ab.chillTurns);
          activeCombat.log.unshift(`❄️ ${activeCombat.name} weakened (-2 Enemy Atk for ${ab.chillTurns}t)!`);
        }
        if (ab.shieldTurns) {
          if (allyTarget?.kind === "companion" && allyComp) {
            allyComp.shieldTurns = Math.max(allyComp.shieldTurns || 0, ab.shieldTurns);
            if (v?.state && allyTarget.unit) v.spawnFloatDelayed(allyTarget.unit.x, allyTarget.unit.y, "🛡️ +3 AC", "#93c5fd", 80);
            activeCombat.log.unshift(`🛡️ [${ab.name}] grants ${allyComp.name} +3 AC for ${ab.shieldTurns} turns!`);
          } else {
            state.shieldTurns = Math.max(state.shieldTurns, ab.shieldTurns);
            if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, "🛡️ +3 AC", "#93c5fd", 80);
            activeCombat.log.unshift(`🛡️ [${ab.name}] grants +3 AC for ${ab.shieldTurns} turns!`);
          }
        }
        if (ab.evadeTurns) {
          if (allyTarget?.kind === "companion" && allyComp) {
            allyComp.evadeTurns = Math.max(allyComp.evadeTurns || 0, ab.evadeTurns);
            if (v?.state && allyTarget.unit) v.spawnFloatDelayed(allyTarget.unit.x, allyTarget.unit.y, "🌑 +2 AC", "#c084fc", 80);
            activeCombat.log.unshift(`🌑 [${ab.name}] grants ${allyComp.name} +2 AC for ${ab.evadeTurns} turns!`);
          } else {
            state.evadeTurns = Math.max(state.evadeTurns, ab.evadeTurns);
            if (v?.state) v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, "🌑 +2 AC", "#c084fc", 80);
            activeCombat.log.unshift(`🌑 [${ab.name}] grants +2 AC for ${ab.evadeTurns} turns!`);
          }
        }
        combatAfterPlayer(impMs);
      });
    }

    function combatClassAbility(ab) {
      if (!activeCombat || activeCombat.victoryPending || !ab || !state.activeAdv) return;
      if (state.activeAdv.classAbilityUsed) {
        return toast(`${ab.name} can only be used once per quest!`, "info");
      }
      const id = ab.id;
      const v = window.OAKHAVEN?.VTT;
      const needsBonus = id === "rage" || id === "arcane_surge" || id === "metamagic_overcharge" || id === "wild_shape";
      if (needsBonus && v?.active && v.state && v.state.hero.bonusUsed) {
        return toast(`${ab.name} requires your Bonus Action!`, "info");
      }

      const clsCtx = { key: `class:${id}`, weapon: v?.state?.weapon, classId: state.archId || state.classId };
      beginAbilityTargeting("class", ab, clsCtx, (tInfo) => {
        if (!activeCombat || activeCombat.victoryPending || state.activeAdv.classAbilityUsed) return;
        const d = getDerived(state);
        const subP = getSubclassPassiveTotals(state);
        const effAtk = d.atk + (activeCombat.heroAtkBuffTurns > 0 ? activeCombat.heroAtkBuff : 0);
        const effEnemyAc = getEffectiveEnemyAc(activeCombat);

        if (id === "rage") {
          if (v?.active && v.state && v.state.hero.bonusUsed) return toast("Rage requires your Bonus Action!", "info");
          state.activeAdv.classAbilityUsed = true;
          if (v?.state) {
            v.state.hero.bonusUsed = true; v.state.hero.moveLeft += 10; v.recomputeHeroReachable();
            v.playAbilityVfx({ kind: "class", obj: ab, targeting: tInfo.tgt });
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, "🔥 RAGE 2x!", "#f87171", 80);
          }
          activeCombat.rageActive = true;
          sfx("crit");
          activeCombat.log.unshift(`🔥 [RAGE! • Bonus Action] Primal fury erupts (+10ft Fast Movement, 2x Damage Dealt & 2x Taken)!`);
          toast("🔥 RAGE ACTIVE! +10ft Move & 2x Damage!", "gold");
          renderCombatPanel();
          renderSheet();
          return;
        }

        if (id === "arcane_surge") {
          if (v?.active && v.state && v.state.hero.bonusUsed) return toast("Arcane Surge requires your Bonus Action!", "info");
          state.activeAdv.classAbilityUsed = true;
          const mpGain = Math.max(5, Math.ceil(d.maxMp * 0.5));
          state.mp = Math.min(d.maxMp, state.mp + mpGain);
          activeCombat.nextSpellDouble = true;
          sfx("heal");
          if (v?.state) {
            v.state.hero.bonusUsed = true;
            v.playAbilityVfx({ kind: "class", obj: ab, targeting: tInfo.tgt });
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🔮 +${mpGain} MP • 2x`, "#38bdf8", 80);
          }
          activeCombat.log.unshift(`🔮 [ARCANE SURGE! • Bonus Action] Restored +${mpGain} MP! Your next Action Spell deals DOUBLE damage!`);
          toast(`🔮 Arcane Surge! +${mpGain} MP & 2x Next Spell!`, "info");
          renderCombatPanel();
          renderSheet();
          return;
        }

        if (id === "metamagic_overcharge") {
          if (v?.active && v.state && v.state.hero.bonusUsed) return toast("Metamagic Overcharge requires your Bonus Action!", "info");
          state.activeAdv.classAbilityUsed = true;
          if (v?.state) {
            v.state.hero.bonusUsed = true;
            v.playAbilityVfx({ kind: "class", obj: ab, targeting: tInfo.tgt });
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, "☄️ OVERCHARGE!", "#818cf8", 80);
          }
          activeCombat.overchargeTurns = 2;
          sfx("crit");
          activeCombat.log.unshift(`☄️ [METAMAGIC OVERCHARGE! • Bonus Action] For 2 turns, Spells cost 0 MP and deal +50% damage!`);
          toast("☄️ Metamagic Overcharge! 0 MP Spells & +50% Spell DMG (2t)!", "info");
          renderCombatPanel();
          renderSheet();
          return;
        }

        if (id === "wild_shape") {
          if (v?.active && v.state && v.state.hero.bonusUsed) return toast("Wild Shape requires your Bonus Action!", "info");
          state.activeAdv.classAbilityUsed = true;
          const hpGain = Math.max(10, Math.ceil(d.maxHp * 0.4));
          state.hp = Math.min(d.maxHp, state.hp + hpGain);
          activeCombat.wildShapeActive = true;
          sfx("heal");
          if (v?.state) {
            v.state.hero.bonusUsed = true; v.state.hero.moveLeft += 10; v.recomputeHeroReachable();
            v.playAbilityVfx({ kind: "class", obj: ab, targeting: tInfo.tgt });
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `🐻 +${hpGain} HP`, "#34d399", 80);
          }
          activeCombat.log.unshift(`🐻 [WILD SHAPE! • Bonus Action] Dire Bear form (+${hpGain} HP, +3 AC, +4 Strike DMG, +10ft Move)!`);
          toast(`🐻 Wild Shape! +${hpGain} HP, +3 AC, +10ft Move!`, "good");
          renderCombatPanel();
          renderSheet();
          return;
        }

        if (id === "action_surge") {
          state.activeAdv.classAbilityUsed = true;
          if (v?.active && v.state) {
            v.state.hero.actionUsed = false;
            v.state.hero.moveLeft += 15;
            v.recomputeHeroReachable();
            activeCombat.heroAtkBuff = Math.max(activeCombat.heroAtkBuff, 2);
            activeCombat.heroAtkBuffTurns = Math.max(activeCombat.heroAtkBuffTurns, 1);
            sfx("crit");
            v.playAbilityVfx({ kind: "class", obj: ab, targeting: tInfo.tgt });
            v.spawnFloat(v.state.hero.x, v.state.hero.y, "⚔️ ACTION SURGE!", "#fde047");
            activeCombat.log.unshift(`⚔️ [ACTION SURGE! • Free] Action REFRESHED (+15ft Move, +2 ATK this turn) — take a second full Action!`);
            toast("⚔️ ACTION SURGE! Your Action is Ready again (+15ft Move)!", "gold");
            renderCombatPanel();
            renderSheet();
            return;
          }
          const surgeAtk = effAtk + 2;
          let totalDmg = 0, hits = 0;
          for (let k = 0; k < 2; k++) {
            const r = roll2d6();
            const isCrit = r.total >= (subP.critRange || 12);
            if (r.total + surgeAtk >= effEnemyAc || isCrit) {
              let sd = roll(6) + Math.max(1, Math.floor(surgeAtk / 3));
              if (isCrit) sd = Math.round(sd * 1.5);
              totalDmg += sd;
              hits++;
            }
          }
          sfx("sword");
          applyCombatDamage(totalDmg);
          activeCombat.log.unshift(`⚔️ [ACTION SURGE!] Unleashed 2 surging weapon strikes at +${surgeAtk} ATK (${hits}/2 hit) for ${totalDmg} dmg!`);
          combatAfterPlayer();
          return;
        }

        state.activeAdv.classAbilityUsed = true;
        const tgt = tInfo.target || v?.getSelectedEnemy?.();
        let fxRes = { impactMs: 0 };

        if (id === "assassinate") {
          const ox = v?.state?.hero?.x ?? 0, oy = v?.state?.hero?.y ?? 0;
          if (v?.active && v.state && tgt) {
            const blk = v.getBlockedSet(v.state.hero);
            for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]]) {
              const nx = tgt.x + dx, ny = tgt.y + dy;
              if (nx >= 0 && nx < 12 && ny >= 0 && ny < 8 && !blk.has(`${nx},${ny}`) && v.state.grid[ny][nx] !== "wall" && v.state.grid[ny][nx] !== "cover") {
                v.state.hero.x = nx; v.state.hero.y = ny;
                v.state.hero.vx = nx; v.state.hero.vy = ny;
                v.recomputeHeroReachable();
                break;
              }
            }
            fxRes = v.playAbilityVfx({ kind: "class", obj: { ...ab, guaranteedCrit: true }, fromTile: { x: ox, y: oy }, toUnit: tgt, targeting: tInfo.tgt });
            v.state.hero.actionUsed = true;
          }
          const dmg = Math.round((roll(6) + roll(6) + Math.max(2, Math.floor(effAtk / 2))) * 2);
          state.shieldTurns = Math.max(state.shieldTurns, 2);
          sfx("crit");
          applyCombatDamage(dmg, tgt ? [tgt] : null);
          if (v?.state && tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `🗡️ CRIT -${dmg}!`, "#e879f9", fxRes.impactMs);
          activeCombat.log.unshift(`🗡️ [ASSASSINATE!] Shadow-stepped onto ${tgt?.name || activeCombat.name} for ${dmg} CRITICAL dmg & Shadow Veil (+3 AC, 2t)!`);
        } else if (id === "divine_intervention") {
          const heal = Math.max(12, Math.ceil(d.maxHp * 0.5));
          state.hp = Math.min(d.maxHp, state.hp + heal);
          state.shieldTurns = Math.max(state.shieldTurns, 3);
          const dr = rollDiceSpec("2d6");
          let dmg = dr.total + (d.s.spirit || 0);
          if (activeCombat.undead) dmg *= 2;
          sfx("heal");
          if (v?.state) {
            v.state.hero.actionUsed = true;
            fxRes = v.playAbilityVfx({ kind: "class", obj: { ...ab, dmgType: "radiant", healDice: "2d6" }, toUnit: tgt, targeting: tInfo.tgt });
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${heal} HP`, "#4ade80", 90);
            if (tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `☀️ -${dmg}`, "#fde047", fxRes.impactMs);
          }
          applyCombatDamage(dmg, tgt ? [tgt] : null);
          activeCombat.log.unshift(`☀️ [DIVINE INTERVENTION!] Restored +${heal} HP, Sacred Ward (+3 AC, 3t), and blasted ${tgt?.name || activeCombat.name} for ${dmg} radiant dmg${activeCombat.undead ? " (2x Undead!)" : ""}!`);
        } else if (id === "hunters_mark") {
          activeCombat.huntersMark = true;
          const shotAtk = effAtk + 3;
          const dmg = roll(6) + Math.max(2, Math.floor(shotAtk / 3)) + 4;
          sfx("sword");
          if (v?.state) {
            v.state.hero.actionUsed = true;
            fxRes = v.playAbilityVfx({ kind: "class", obj: { ...ab, dmgType: "piercing" }, toUnit: tgt, targeting: tInfo.tgt });
            if (tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `🏹 MARKED -${dmg}`, "#facc15", fxRes.impactMs);
          }
          applyCombatDamage(dmg, tgt ? [tgt] : null);
          activeCombat.log.unshift(`🏹 [HUNTER'S MARK!] Aimed shot strikes ${tgt?.name || activeCombat.name} for ${dmg} dmg! Prey is marked (+3 ATK, +4 DMG, Crit 10+)!`);
        } else if (id === "bardic_inspiration") {
          state.currentLuck = Math.min(d.maxLuck, state.currentLuck + 3);
          activeCombat.heroAtkBuff = Math.max(activeCombat.heroAtkBuff, 3);
          activeCombat.heroAtkBuffTurns = Math.max(activeCombat.heroAtkBuffTurns, 3);
          activeCombat.bardAcTurns = 3;
          activeCombat.chilled = Math.max(activeCombat.chilled, 3);
          sfx("heal");
          if (v?.state) {
            fxRes = v.playAbilityVfx({ kind: "class", obj: ab, targeting: tInfo.tgt });
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, "🎵 INSPIRED!", "#f472b6", 80);
          }
          activeCombat.log.unshift(`🎵 [BARDIC INSPIRATION!] +3 Luck, +3 ATK & +2 AC (3t), and foe rattled (-2 Enemy ATK, 3t)!`);
        } else if (id === "flurry_of_blows") {
          let totalDmg = 0, hits = 0;
          for (let k = 0; k < 3; k++) {
            const r = roll2d6();
            const isCrit = r.total >= (subP.critRange || 12);
            if (r.total + effAtk >= effEnemyAc || isCrit) {
              let sd = roll(6) + Math.max(1, Math.floor(effAtk / 3));
              if (isCrit) sd = Math.round(sd * 1.5);
              totalDmg += sd;
              hits++;
            }
          }
          activeCombat.stunned = Math.max(activeCombat.stunned, 1);
          sfx("stun");
          if (v?.state) {
            v.state.hero.actionUsed = true;
            fxRes = v.playAbilityVfx({ kind: "class", obj: { ...ab, multiStrike: 3, dmgType: "force" }, toUnit: tgt, targeting: tInfo.tgt });
            if (tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `👊 -${totalDmg} • STUN!`, "#fde047", fxRes.impactMs);
          }
          applyCombatDamage(totalDmg, tgt ? [tgt] : null);
          activeCombat.log.unshift(`👊 [FLURRY OF BLOWS!] 3 rapid ki strikes (${hits}/3 hit) on ${tgt?.name || activeCombat.name} for ${totalDmg} dmg & STUNNED (1t)!`);
        } else if (id === "divine_smite") {
          const dr = rollDiceSpec("3d6");
          let dmg = roll(6) + Math.max(1, Math.floor(effAtk / 3)) + dr.total + (d.s.spirit || 0);
          const doubled = !!(activeCombat.undead || activeCombat.isBoss);
          if (doubled) dmg *= 2;
          const heal = Math.max(2, Math.floor(dmg * 0.5));
          state.hp = Math.min(d.maxHp, state.hp + heal);
          sfx("crit");
          if (v?.state) {
            v.state.hero.actionUsed = true;
            fxRes = v.playAbilityVfx({ kind: "class", obj: { ...ab, dmgType: "radiant", healBase: heal }, toUnit: tgt, targeting: tInfo.tgt });
            if (tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `⚡ SMITE -${dmg}!`, "#fde047", fxRes.impactMs);
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${heal} HP`, "#4ade80", fxRes.impactMs + 140);
          }
          applyCombatDamage(dmg, tgt ? [tgt] : null);
          activeCombat.log.unshift(`⚡ [DIVINE SMITE!] Radiant blow deals ${dmg} dmg${doubled ? " (2x vs Undead/Boss!)" : ""} and heals you for +${heal} HP!`);
        } else if (id === "eldritch_pact") {
          const hpCost = Math.min(Math.max(0, state.hp - 1), Math.max(2, Math.floor(state.hp * 0.2)));
          state.hp = Math.max(1, state.hp - hpCost);
          state.mp = d.maxMp;
          const dr = rollDiceSpec("3d6");
          const dmg = dr.total + (d.s.arcana || 0) + (d.s.spirit || 0);
          activeCombat.dot = { dmg: 4, turns: 3, label: "Eldritch Curse" };
          sfx("crit");
          if (v?.state) {
            v.state.hero.actionUsed = true;
            fxRes = v.playAbilityVfx({ kind: "class", obj: { ...ab, dmgType: "necrotic" }, toUnit: tgt, targeting: tInfo.tgt });
            if (tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `👁️ -${dmg} • HEXED`, "#c084fc", fxRes.impactMs);
          }
          applyCombatDamage(dmg, tgt ? [tgt] : null);
          activeCombat.log.unshift(`👁️ [ELDRITCH PACT!] Paid ${hpCost} HP to unleash ${dmg} necrotic dmg, refill 100% MP, and curse ${tgt?.name || activeCombat.name} (4/t, 3t)!`);
        } else if (id === "arcane_divine_convergence") {
          const dr = rollDiceSpec("2d6");
          const hr = rollDiceSpec("2d6");
          const dmg = dr.total + (d.s.arcana || 0) + (d.s.spirit || 0);
          const heal = hr.total + (d.s.spirit || 0);
          state.hp = Math.min(d.maxHp, state.hp + heal);
          state.mp = Math.min(d.maxMp, state.mp + 4);
          sfx("heal");
          if (v?.state) {
            v.state.hero.actionUsed = true;
            fxRes = v.playAbilityVfx({ kind: "class", obj: { ...ab, dmgType: "radiant", healDice: "2d6" }, toUnit: tgt, targeting: tInfo.tgt });
            if (tgt) v.spawnFloatDelayed(tgt.x, tgt.y, `⚖️ -${dmg}`, "#fde047", fxRes.impactMs);
            v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `+${heal} HP • +4 MP`, "#4ade80", fxRes.impactMs + 80);
          }
          applyCombatDamage(dmg, tgt ? [tgt] : null);
          activeCombat.log.unshift(`⚖️ [ARCANE-DIVINE CONVERGENCE!] Dealt ${dmg} radiant-arcane dmg, healed +${heal} HP, and restored +4 MP!`);
        } else if (id === "grand_hex") {
          activeCombat.grandHex = true;
          sfx("stun");
          if (v?.state) {
            v.state.hero.actionUsed = true;
            fxRes = v.playAbilityVfx({ kind: "class", obj: { ...ab, dmgType: "necrotic" }, toUnit: tgt, targeting: tInfo.tgt });
            if (tgt) v.spawnFloatDelayed(tgt.x, tgt.y, "🕯️ GRAND HEX!", "#e879f9", fxRes.impactMs);
          }
          activeCombat.log.unshift(`🕯️ [GRAND HEX!] ${tgt?.name || activeCombat.name} is cursed for the entire combat (-3 ATK, -2 AC, and 4 hex dmg every turn)!`);
        }

        combatAfterPlayer(fxRes.impactMs);
      });
    }

    function useEquippedItemAbility(itemId, ab, isOoc = false) {
      if (!ab) return;
      const chargesMax = ab.charges || 0;
      if (chargesMax > 0 && state.activeAdv) {
        if (!state.activeAdv.itemCharges) state.activeAdv.itemCharges = {};
        const used = state.activeAdv.itemCharges[itemId] || 0;
        if (used >= chargesMax) {
          return toast(`${ab.name} has no charges left this quest (${used}/${chargesMax})!`, "info");
        }
      }
      const cost = ab.mp || 0;
      if (state.mp < cost) return toast(`Need ${cost} MP!`, "bad");
      const commitCharge = () => {
        if (chargesMax > 0 && state.activeAdv) {
          if (!state.activeAdv.itemCharges) state.activeAdv.itemCharges = {};
          state.activeAdv.itemCharges[itemId] = (state.activeAdv.itemCharges[itemId] || 0) + 1;
        }
      };
      if (isOoc) {
        commitCharge();
        useOocSubclassAbility(ab);
      } else {
        combatSubclassAbility(ab, { itemId, item: ITEMS_DB[itemId] || null, onCommit: commitCharge });
      }
    }

    function combatFlee() {
      if (!activeCombat || !activeCombat.flee) return toast("No escape from this battle!", "bad");
      const dest = activeCombat.flee;
      if (!state.skills.includes("Stealth")) {
        const dmg = Math.max(1, activeCombat.dmg - 1);
        state.hp = Math.max(0, state.hp - dmg);
        if (state.hp <= 0) return triggerDeath("Struck down while fleeing!");
      }
      activeCombat = null;
      window.OAKHAVEN?.VTT?.stop();
      sfx("miss");
      bgm("adventure");
      goToAdvPage(dest, { type:"info", text:"You disengaged and fell back." });
    }

    function resolveCombatVictory() {
      const c = activeCombat;
      const subP = getSubclassPassiveTotals(state);
      window.OAKHAVEN?.VTT?.stop();
      state.activeAdv.defeated.push(c.pageNum);
      state.kills++;
      if (c.isBoss) state.bossKills = (state.bossKills || 0) + 1;
      const rMult = c.rewardMult || 1;
      const legendBonus = getHallOfLegendsBonus();
      const lockGoldMult = partyHasSkill("Lockpicking") ? 0.15 : 0;
      const loreXpMult = partyHasSkill("Lore") ? 0.10 : 0;
      const hcGoldMult = (state.hardcore ? 1.25 : 1) + legendBonus.goldPct + lockGoldMult;
      const hcXpMult = (state.hardcore ? 1.20 : 1) + legendBonus.xpPct + loreXpMult;
      const baseGold = Math.round((c.gold || 0) * rMult * hcGoldMult);
      const goldAward = subP.goldFindPct > 0 ? Math.round(baseGold * (1 + subP.goldFindPct / 100)) : baseGold;
      const xpAward = Math.round((c.xp || 25) * rMult * hcXpMult);
      const goldSplit = (goldAward > 0 && window.OAKHAVEN?.Party?.splitPartyGold)
        ? window.OAKHAVEN.Party.splitPartyGold(state, goldAward, getPartyUiContext())
        : { heroGold: goldAward, compShare: 0, shares: 1 };
      if (!window.OAKHAVEN?.Party?.splitPartyGold) state.gold += goldAward;
      gainXp(xpAward);
      if (state.activeAdv) {
        state.activeAdv.lootGold = (state.activeAdv.lootGold || 0) + goldAward;
        state.activeAdv.lootXp = (state.activeAdv.lootXp || 0) + xpAward;
        if (!Array.isArray(state.activeAdv.lootItems)) state.activeAdv.lootItems = [];
      }
      const rawLootIds = [...(c.items || [])];
      if (typeof rollEncounterVaultDrop === "function") {
        const bonusDrop = rollEncounterVaultDrop(c);
        if (bonusDrop) rawLootIds.push(bonusDrop);
        if (state.hardcore && (c.isBoss || Math.random() < 0.5)) {
          const hcDrop = rollEncounterVaultDrop(c);
          if (hcDrop) {
            rawLootIds.push(hcDrop);
            addLog(`💀 Hardcore Fortune uncovered extra loot: ${ITEMS_DB[hcDrop]?.name || hcDrop}!`, "gold");
          }
        }
        if (partyHasSkill("Lockpicking") && Math.random() < 0.15) {
          const lockDrop = rollEncounterVaultDrop(c);
          if (lockDrop) {
            rawLootIds.push(lockDrop);
            addLog(`🗝️ Lockpicking pried open a hidden cache: ${ITEMS_DB[lockDrop]?.name || lockDrop}!`, "gold");
          }
        }
      }
      if (window.OAKHAVEN?.rollEncounterMaterialDrops) {
        const curAdv = state.activeAdv ? ADVENTURES[state.activeAdv.id] : null;
        const advCtx = curAdv ? `${curAdv.title || ""} ${curAdv.subtitle || ""}` : "";
        const matDrops = window.OAKHAVEN.rollEncounterMaterialDrops(c, advCtx);
        matDrops.forEach(mid => { if (mid) rawLootIds.push(mid); });
      }
      const lootRes = handlePartyLootDrops(rawLootIds, { delayMs: 260 });
      lootRes.allDropped.forEach(id => {
        if (state.activeAdv) state.activeAdv.lootItems.push(id);
      });
      if (c.cw && !state.activeAdv.codewords.includes(c.cw)) state.activeAdv.codewords.push(c.cw);
      if (isSpellcasterClass(state)) {
        const vd = getDerived(state);
        if (state.mp < vd.maxMp) state.mp = Math.min(vd.maxMp, state.mp + 1);
      }
      if (Array.isArray(state.party)) {
        state.party.forEach(comp => {
          if (!comp) return;
          comp.shieldTurns = 0;
          comp.evadeTurns = 0;
        });
      }
      if (partyHasSkill("Survival")) {
        const sd = getDerived(state);
        const hGain = Math.max(1, Math.round(sd.maxHp * 0.15));
        const mGain = Math.max(1, Math.round(sd.maxMp * 0.15));
        state.hp = Math.min(sd.maxHp, (state.hp || 0) + hGain);
        state.mp = Math.min(sd.maxMp, (state.mp || 0) + mGain);
        const PartyMod = window.OAKHAVEN?.Party;
        (state.party || []).forEach(comp => {
          if (!comp || comp.downed || (comp.hp || 0) <= 0 || !PartyMod?.getCompanionDerived) return;
          const cd = PartyMod.getCompanionDerived(comp, ITEMS_DB);
          comp.hp = Math.min(cd.maxHp, comp.hp + Math.max(1, Math.round(cd.maxHp * 0.15)));
          comp.mp = Math.min(cd.maxMp, comp.mp + Math.max(1, Math.round(cd.maxMp * 0.15)));
        });
        addLog(`🏕️ Survival Recovery: Party restored +${hGain} HP & +${mGain} MP after battle.`, "good");
      }
      const goldTxt = goldSplit.shares > 1
        ? `+${goldSplit.heroGold} GP hero / +${goldSplit.compShare} GP allies`
        : `+${goldAward} GP`;
      const lootTags = [...lootRes.heroNames, ...lootRes.randomShares];
      if (lootRes.rollIds.length > 0) lootTags.push(`🎲 ${lootRes.rollIds.length} Roll Item${lootRes.rollIds.length === 1 ? "" : "s"}`);
      const msg = `🏆 Defeated ${c.name}! +${xpAward} XP, ${goldTxt}${lootTags.length ? ` • ${lootTags.join(", ")}` : ""}.`;
      sfx("victory");
      bgm("adventure");
      addLog(msg, "good"); toast(msg, "good");
      activeCombat = null;
      renderAdvPage({ type:"good", text:msg });
      renderSheet();
    }

    function combatAfterPlayer(fxDelayMs = 0) {
      if (!activeCombat) return;
      const v = window.OAKHAVEN?.VTT;
      if (v && v.active && v.state) v.syncHpDelta(activeCombat);
      if (activeCombat.hp <= 0) {
        if (v && v.active && v.state && fxDelayMs > 0) {
          if (activeCombat.victoryPending) return;
          activeCombat.victoryPending = true;
          v.updateHud(activeCombat);
          renderCombatPanel();
          renderSheet();
          setTimeout(() => { if (activeCombat) resolveCombatVictory(); }, Math.min(680, fxDelayMs));
          return;
        }
        return resolveCombatVictory();
      }

      // In VTT 5e mode: after an Action, let player finish moving / use Bonus Action / click End Turn
      // (If moveLeft === 0 and bonusUsed, auto-end turn after a short beat for snappy flow!)
      if (v && v.active && v.state) {
        renderCombatPanel();
        renderSheet();
        if (v.state.hero.moveLeft <= 0 && v.state.hero.bonusUsed) {
          setTimeout(() => { if (activeCombat && !activeCombat.victoryPending && v.active && v.state?.turn === "hero") endHeroTurn(); }, Math.max(450, Math.min(650, fxDelayMs + 120)));
        }
        return;
      }
      endHeroTurn();
    }

    function finishCombatRound() {
      if (!activeCombat) return true;
      const v = window.OAKHAVEN?.VTT;
      const subP = getSubclassPassiveTotals(state);

      if (v && v.active && v.state) v.tickZones(activeCombat);
      if (activeCombat.hp > 0 && activeCombat.summon && activeCombat.summon.turns > 0) {
        const sm = activeCombat.summon;
        activeCombat.hp = Math.max(0, activeCombat.hp - sm.dmg);
        if (v?.state) v.spawnFloat(v.state.enemy.x, v.state.enemy.y, `${sm.icon} -${sm.dmg}`, "#c084fc");
        activeCombat.log.unshift(`${sm.icon} ${sm.name} strikes for ${sm.dmg} dmg!`);
        sm.turns--;
        if (sm.turns <= 0) activeCombat.summon = null;
      }
      if (activeCombat.hp > 0 && activeCombat.dot && activeCombat.dot.turns > 0) {
        const dt = activeCombat.dot;
        activeCombat.hp = Math.max(0, activeCombat.hp - dt.dmg);
        if (v?.state) v.spawnFloat(v.state.enemy.x, v.state.enemy.y, `-${dt.dmg}`, "#4ade80");
        activeCombat.log.unshift(`☠️ ${activeCombat.name} suffers ${dt.dmg} ${dt.label} dmg!`);
        dt.turns--;
        if (dt.turns <= 0) activeCombat.dot = null;
      }
      if (activeCombat.hp > 0 && activeCombat.grandHex) {
        activeCombat.hp = Math.max(0, activeCombat.hp - 4);
        activeCombat.log.unshift(`🕯️ Grand Hex sears ${activeCombat.name} for 4 dmg!`);
      }
      if (activeCombat.heroDot && activeCombat.heroDot.turns > 0) {
        const hd = activeCombat.heroDot;
        state.hp = Math.max(0, state.hp - hd.dmg);
        if (v?.state) v.spawnFloat(v.state.hero.x, v.state.hero.y, `☠️ -${hd.dmg}`, "#4ade80");
        activeCombat.log.unshift(`☠️ You suffer ${hd.dmg} ${hd.label} dmg!`);
        hd.turns--;
        if (hd.turns <= 0) activeCombat.heroDot = null;
        if (state.hp <= 0) { v?.stop(); triggerDeath(`Succumbed to ${hd.label}!`); return false; }
      }
      if (activeCombat.bossAcTurns > 0) {
        activeCombat.bossAcTurns--;
        if (activeCombat.bossAcTurns <= 0 && activeCombat.bossAcBonus) {
          activeCombat.ac -= activeCombat.bossAcBonus;
          activeCombat.bossAcBonus = 0;
        }
      }
      if (activeCombat.stunned > 0) activeCombat.stunned--;
      if (activeCombat.chilled > 0) activeCombat.chilled--;
      if (activeCombat.rattledTurns > 0) activeCombat.rattledTurns--;
      if (activeCombat.rooted > 0) activeCombat.rooted--;
      if (activeCombat.heroAtkBuffTurns > 0) activeCombat.heroAtkBuffTurns--;
      if (activeCombat.overchargeTurns > 0) activeCombat.overchargeTurns--;
      if (activeCombat.bardAcTurns > 0) activeCombat.bardAcTurns--;
      if (activeCombat.reflectTurns > 0) activeCombat.reflectTurns--;
      if (activeCombat.tauntTurns > 0) activeCombat.tauntTurns--;
      if (activeCombat.dmgReduceTurns && activeCombat.dmgReduceTurns.turns > 0) {
        activeCombat.dmgReduceTurns.turns--;
        if (activeCombat.dmgReduceTurns.turns <= 0) activeCombat.dmgReduceTurns = null;
      }
      if (activeCombat.counterStance && activeCombat.counterStance.turns > 0) {
        activeCombat.counterStance.turns--;
        if (activeCombat.counterStance.turns <= 0) activeCombat.counterStance = null;
      }
      if (activeCombat.markVuln && activeCombat.markVuln.turns > 0) {
        activeCombat.markVuln.turns--;
        if (activeCombat.markVuln.turns <= 0) activeCombat.markVuln = null;
      }
      if (activeCombat.abilityCooldowns) {
        Object.keys(activeCombat.abilityCooldowns).forEach(k => {
          activeCombat.abilityCooldowns[k]--;
          if (activeCombat.abilityCooldowns[k] <= 0) delete activeCombat.abilityCooldowns[k];
        });
      }
      if (activeCombat.armorShred && activeCombat.armorShred.turns > 0) {
        activeCombat.armorShred.turns--;
        if (activeCombat.armorShred.turns <= 0) activeCombat.armorShred = null;
      }
      if (state.shieldTurns > 0) state.shieldTurns--;
      if (state.evadeTurns > 0) state.evadeTurns--;

      // Boss Enrage check at <= 50% HP
      if (activeCombat.isBoss && !activeCombat.enraged && activeCombat.hp <= Math.floor(activeCombat.maxHp * DIFFICULTY.bossEnrageThreshold)) {
        activeCombat.enraged = true;
        const hardMode = activeCombat.difficultyId === "tactician" || activeCombat.difficultyId === "nightmare";
        const atkGain = hardMode ? 2 : 1;
        const dmgGain = hardMode ? Math.max(2, Math.round(activeCombat.dmg * 0.25)) : 2;
        activeCombat.atk += atkGain;
        activeCombat.dmg += dmgGain;
        if (v?.state) {
          v.spawnFloat(v.state.enemy.x, v.state.enemy.y, "🔥 ENRAGED!", "#ef4444");
          v.spawnRingFx(v.state.enemy.x, v.state.enemy.y, 2, "#ef4444");
        }
        activeCombat.log.unshift(`🔥 ${activeCombat.name} ENRAGES below 50% HP! (+${atkGain} ATK, +${dmgGain} DMG!)`);
      }

      const turnMpRegen = (isSpellcasterClass(state) ? 1 : 0) + (subP.mpRegen || 0);
      if (state.hp > 0 && turnMpRegen > 0) {
        const rd = getDerived(state);
        if (state.mp < rd.maxMp) {
          state.mp = Math.min(rd.maxMp, state.mp + turnMpRegen);
          activeCombat.log.unshift(`🔷 Arcane Flow restores +${turnMpRegen} MP (${state.mp}/${rd.maxMp}).`);
        }
      }
      if (state.hp > 0 && (subP.hpRegen || 0) > 0) {
        const rd = getDerived(state);
        if (state.hp < rd.maxHp) {
          const gainedHp = Math.min(rd.maxHp - state.hp, subP.hpRegen);
          state.hp = Math.min(rd.maxHp, state.hp + subP.hpRegen);
          if (v?.state) v.spawnFloat(v.state.hero.x, v.state.hero.y, `❤️ +${gainedHp}`, "#4ade80");
          activeCombat.log.unshift(`❤️ Regeneration restores +${gainedHp} HP (${state.hp}/${rd.maxHp}).`);
        }
      }
      const Party = window.OAKHAVEN?.Party;
      if (Party && Array.isArray(state.party)) {
        state.party.forEach(c => {
          if (!c || c.downed || (c.hp || 0) <= 0) return;
          if (c.shieldTurns > 0) c.shieldTurns--;
          if (c.evadeTurns > 0) c.evadeTurns--;
          if (Party.CASTER_CLASSES?.has(c.classId)) {
            const cd = Party.getCompanionDerived(c, ITEMS_DB);
            if (c.mp < cd.maxMp) c.mp = Math.min(cd.maxMp, c.mp + 1);
          }
          const cu = v?.state?.companions?.find(u => u.id === c.id);
          if (cu) cu.mp = c.mp;
        });
      }

      if (state.hp <= 0) { v?.stop(); triggerDeath(`Slain by ${activeCombat.name}!`); return false; }
      if (activeCombat.hp <= 0) { resolveCombatVictory(); return false; }
      return true;
    }

    function executeBossSpecialOnFoe(foe) {
      const v = window.OAKHAVEN?.VTT;
      const subP = getSubclassPassiveTotals(state);
      if (!activeCombat || !activeCombat.isBoss || !foe?.isBoss || !Array.isArray(activeCombat.abilities) || activeCombat.abilities.length === 0) return false;
      activeCombat.bossSpecialCounter = (activeCombat.bossSpecialCounter || 0) + 1;
      const cd = Math.max(2, activeCombat.bossCd || 3);
      if (activeCombat.bossSpecialCounter < cd) return false;
      activeCombat.bossSpecialCounter = 0;

      const abRaw = activeCombat.abilities[activeCombat.bossAbilityIdx % activeCombat.abilities.length];
      activeCombat.bossAbilityIdx = (activeCombat.bossAbilityIdx || 0) + 1;
      const ab = typeof abRaw === "string" ? abRaw.toLowerCase() : (abRaw?.type || "cleave");
      const baseDmg = Math.max(3, foe.dmg || activeCombat.dmg);

      if (ab === "shield_wall") {
        if (!activeCombat.bossAcBonus) {
          activeCombat.ac += 3;
          activeCombat.bossAcBonus = 3;
        }
        activeCombat.bossAcTurns = 2;
        sfx("shield");
        if (v?.state) {
          v.playAbilityVfx({ kind: "subclass", obj: { name: "Bulwark", shieldTurns: 2 }, fromUnit: foe, targeting: { mode: "self", rangeFt: 0 } });
          v.spawnFloatDelayed(foe.x, foe.y, "🛡️ +3 AC!", "#fde047", 80);
        }
        activeCombat.log.unshift(`🛡️ [BOSS SPECIAL] ${foe.name} raises a Bulwark (+3 AC for 2 turns)!`);
        return true;
      }
      if (ab === "summon_minion" && v?.active && v.state && typeof v.spawnReinforcement === "function") {
        const spawned = v.spawnReinforcement(foe, activeCombat);
        if (spawned) {
          sfx("summon");
          v.playAbilityVfx({ kind: "spell", obj: { name: "Summon Thrall", summonKey: "thrall", dmgType: "necrotic" }, fromUnit: foe, toUnit: spawned, targeting: { mode: "summon", rangeFt: 10 } });
          activeCombat.log.unshift(`💀 [BOSS SPECIAL] ${foe.name} summons ${spawned.name} (${spawned.hp} HP) onto the battlefield!`);
          return true;
        }
      }
      if (ab === "poison_spit") {
        const spitDmg = Math.max(2, Math.round(baseDmg * 0.75));
        const dotDmg = Math.max(2, Math.round(baseDmg * 0.4));
        state.hp = Math.max(0, state.hp - spitDmg);
        activeCombat.heroDot = { dmg: dotDmg, turns: 2, label: "Venom" };
        sfx("enemyHit");
        if (v?.state) {
          const fx = v.playAbilityVfx({ kind: "spell", obj: { name: "Venom Spit", dmgType: "poison" }, fromUnit: foe, toUnit: v.state.hero, targeting: { mode: "ranged", rangeFt: 45 } });
          v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, `☠️ -${spitDmg} +VENOM`, "#4ade80", fx.impactMs);
        }
        activeCombat.log.unshift(`☠️ [BOSS SPECIAL] ${foe.name} hurls caustic venom for ${spitDmg} dmg & poisons you (${dotDmg}/t, 2t)!`);
        return true;
      }

      const isBreath = (ab === "breath" || ab === "nova");
      const mult = isBreath ? 1.25 : 1.15;
      const finalDmg = Math.max(isBreath ? 4 : 3, Math.round(baseDmg * mult) - (subP.dmgReduce || 0));
      state.hp = Math.max(0, state.hp - finalDmg);
      sfx(isBreath ? "bomb" : "enemyHit");
      if (v?.state) {
        const fxCol = isBreath ? "#f97316" : "#ef4444";
        const fx = v.playAbilityVfx({ kind: "spell", obj: { name: isBreath ? "Elemental Surge" : "Sweeping Cleave", dmgType: isBreath ? "fire" : "slashing", aoe: isBreath ? { selfCentered: true, radiusSq: 2 } : null }, fromUnit: foe, toUnit: v.state.hero, targeting: { mode: isBreath ? "pbaoe" : "melee", rangeFt: 10, radiusSq: 2 } });
        v.spawnFloatDelayed(v.state.hero.x, v.state.hero.y, isBreath ? `🔥 -${finalDmg}!` : `⚔️ CLEAVE -${finalDmg}!`, fxCol, fx.impactMs);
        const splashDmg = Math.max(1, Math.round(finalDmg * (isBreath ? 0.7 : 0.75)));
        for (const ally of (v.state.allies || [])) {
          if (ally.hp > 0) {
            ally.hp = Math.max(0, ally.hp - splashDmg);
            v.spawnFloat(ally.x, ally.y, `-${splashDmg}`, fxCol);
          }
        }
        for (const cu of (v.state.companions || [])) {
          if (cu.hp > 0) {
            cu.hp = Math.max(0, cu.hp - splashDmg);
            v.spawnFloat(cu.x, cu.y, `-${splashDmg}`, fxCol);
            const ref = (state.party || []).find(p => p.id === cu.id);
            if (ref) {
              ref.hp = cu.hp;
              if (ref.hp <= 0) {
                cu.downed = true;
                v.spawnFloat(cu.x, cu.y, "💀 SLAIN!", "#ef4444");
                window.OAKHAVEN?.Party?.handleCompanionDeath?.(state, ref.id, foe.name, getPartyUiContext());
                activeCombat.log.unshift(`💀 ${cu.name} was slain by ${foe.name}!`);
              }
            }
          }
        }
      }
      activeCombat.log.unshift(isBreath
        ? `🔥 [BOSS SPECIAL] ${foe.name} unleashes an Elemental Surge for ${finalDmg} dmg!`
        : `⚔️ [BOSS SPECIAL] ${foe.name} executes a sweeping CLEAVE for ${finalDmg} dmg!`);
      return true;
    }

    function runCompanionAiTurn(compUnit, sessionId) {
      if (!activeCombat || sessionId !== activeCombatSessionId) return;
      const v = window.OAKHAVEN?.VTT;
      const Party = window.OAKHAVEN?.Party;
      const compRef = (state.party || []).find(c => c.id === compUnit.id);
      if (!compRef || compRef.downed || compRef.hp <= 0 || compUnit.hp <= 0) {
        if (v?.state) v.state.turnIdx++;
        return stepInitiativeTurn(sessionId);
      }

      const cd = Party.getCompanionDerived(compRef, ITEMS_DB);
      const wp = Party.getCompanionWeaponProfile(compRef, ITEMS_DB);
      const effEnemyAc = getEffectiveEnemyAc(activeCombat);

      // 1. Auto-drink Shared Pouch healing / mana potion if low
      Party.autoUseSharedPouchInCombat(compRef, state, activeCombat, ITEMS_DB, v, addLog);
      compUnit.hp = compRef.hp;
      compUnit.mp = compRef.mp;

      // 2. Check if Companion should cast a healing spell on Hero or wounded teammate
      const heroD = getDerived(state);
      const healSpells = (compRef.spells || [])
        .map(n => SPELLS_LIST.find(s => s.name === n))
        .filter(sp => sp && (sp.healDice || sp.healBase) && (sp.mp || 1) <= compRef.mp);
      let woundedTarget = null;
      if (state.hp > 0 && state.hp <= Math.ceil(heroD.maxHp * 0.50)) {
        woundedTarget = { kind: "hero", ratio: state.hp / heroD.maxHp };
      }
      for (const ally of (state.party || [])) {
        if (!ally || ally.downed || ally.hp <= 0) continue;
        const ad = Party.getCompanionDerived(ally, ITEMS_DB);
        const r = ally.hp / ad.maxHp;
        if (r <= 0.48 && (!woundedTarget || r < woundedTarget.ratio)) {
          woundedTarget = { kind: "comp", comp: ally, derived: ad, ratio: r };
        }
      }

      if (healSpells.length > 0 && woundedTarget) {
        const sp = healSpells[0];
        const mpCost = sp.mp || 1;
        compRef.mp = Math.max(0, compRef.mp - mpCost);
        compUnit.mp = compRef.mp;
        const statVal = cd.s[sp.healStat || sp.stat || "spirit"] || 0;
        const hr = sp.healDice ? rollDiceSpec(sp.healDice) : { total: 0 };
        const healAmt = Math.max(4, hr.total + (sp.healBonus || 0) + (sp.healBase || 0) + statVal);
        sfx("heal");
        if (woundedTarget.kind === "hero") {
          state.hp = Math.min(heroD.maxHp, state.hp + healAmt);
          if (v?.state) {
            v.spawnAttackFx(compUnit.x, compUnit.y, v.state.hero.x, v.state.hero.y, "#4ade80", true);
            v.spawnFloat(v.state.hero.x, v.state.hero.y, `💚 +${healAmt}`, "#4ade80");
          }
          activeCombat.log.unshift(`💚 ${compRef.name} casts ${sp.name} on you (+${healAmt} HP → ${state.hp}/${heroD.maxHp})!`);
        } else {
          woundedTarget.comp.hp = Math.min(woundedTarget.derived.maxHp, woundedTarget.comp.hp + healAmt);
          const tu = v?.state?.companions?.find(u => u.id === woundedTarget.comp.id);
          if (tu) {
            tu.hp = woundedTarget.comp.hp;
            v.spawnFloat(tu.x, tu.y, `💚 +${healAmt}`, "#4ade80");
          }
          activeCombat.log.unshift(`💚 ${compRef.name} heals ${woundedTarget.comp.name} with ${sp.name} (+${healAmt} HP)!`);
        }
        renderCombatPanel();
        renderSheet();
        setTimeout(() => {
          if (!activeCombat || sessionId !== activeCombatSessionId) return;
          if (v?.state) v.state.turnIdx++;
          stepInitiativeTurn(sessionId);
        }, 480);
        return;
      }

      // 3. Move tactically & strike / cast offensive spell / toss Shared Pouch bomb
      const ai = v.moveCompanionAI(compUnit, activeCombat);
      const target = ai.targetEnemy || v.getSelectedEnemy();
      if (ai.movedFt > 0 && target) {
        activeCombat.log.unshift(`👣 ${compRef.name} ${ai.dashed ? "dashes" : "moves"} ${ai.movedFt} ft toward ${target.name}.`);
      }

      if (ai.canAttack && target && target.hp > 0) {
        const cVfx = window.OAKHAVEN?.CombatVFX;
        const atkSpells = (compRef.spells || [])
          .map(n => SPELLS_LIST.find(s => s.name === n))
          .filter(sp => {
            if (!sp || !sp.combat || !(sp.dmgDice || sp.dmgBase) || (sp.mp || 1) > compRef.mp) return false;
            if (!cVfx?.getTargeting) return true;
            const st = cVfx.getTargeting("spell", sp);
            return ai.distFt <= (st.rangeFt || 45);
          });
        const bombIdx = (v.getLivingEnemies().length >= 2)
          ? (state.sharedPouch || []).findIndex(e => ITEMS_DB[getEntryId(e)]?.type === "bomb")
          : -1;
        const preferSpell = atkSpells.length > 0 && (Party.CASTER_CLASSES?.has(compRef.classId) || ai.distFt > 10 || Math.random() < 0.55);

        if (preferSpell) {
          const sp = atkSpells[Math.floor(Math.random() * atkSpells.length)];
          compRef.mp = Math.max(0, compRef.mp - (sp.mp || 1));
          compUnit.mp = compRef.mp;
          const statVal = cd.s[sp.dmgStat || sp.stat || "arcana"] || 0;
          const dr = sp.dmgDice ? rollDiceSpec(sp.dmgDice) : { total: 0 };
          let dmg = dr.total + (sp.dmgBonus || 0) + (sp.dmgBase || 0) + statVal;
          if (sp.undeadDouble && activeCombat.undead) dmg *= 2;
          const elem = applyElementalMod(dmg, sp.dmgType, activeCombat);
          dmg = elem.dmg;
          sfxSpell(sp.dmgType, false, false);
          const fx = v.playAbilityVfx({ kind: "spell", obj: sp, fromUnit: compUnit, toUnit: target });
          applyCombatDamage(dmg, [target]);
          v.spawnFloatDelayed(target.x, target.y, `-${dmg}`, "#7dd3fc", fx.impactMs);
          if (sp.chillTurns) activeCombat.chilled = Math.max(activeCombat.chilled, sp.chillTurns);
          if (sp.rootTurns) activeCombat.rooted = Math.max(activeCombat.rooted || 0, sp.rootTurns);
          if (sp.stunTurns) activeCombat.stunned = Math.max(activeCombat.stunned, sp.stunTurns);
          activeCombat.log.unshift(`✨ ${compRef.name} casts ${sp.name} on ${target.name} for ${dmg}${sp.dmgType ? ` ${sp.dmgType}` : ""} dmg!`);
        } else if (bombIdx !== -1 && Math.random() < 0.4) {
          const bombId = Party.consumeOneFromArray(state.sharedPouch, bombIdx);
          const bomb = ITEMS_DB[bombId];
          const bDmg = Math.max(6, (bomb?.dmg || 8) + Math.floor((cd.s.agility || 3) / 2));
          const foes = v.getLivingEnemies();
          sfx("bomb");
          const fx = v.playAbilityVfx({ kind: "bomb", obj: { ...bomb, name: bomb?.name || "Bomb" }, fromUnit: compUnit, toUnit: target, targeting: { mode: "ranged", rangeFt: 30 } });
          applyCombatDamage(bDmg, foes);
          foes.forEach(f => v.spawnFloatDelayed(f.x, f.y, `💣 -${bDmg}`, "#fb923c", fx.impactMs));
          activeCombat.log.unshift(`💣 ${compRef.name} hurls a ${bomb?.name || "Bomb"} from Shared Pouch (${bDmg} dmg to ${foes.length} foes)!`);
        } else {
          const r = roll2d6();
          const tot = r.total + cd.atk;
          const isCrit = r.total === 12;
          const wItem = compRef.equipment?.weapon ? ITEMS_DB[compRef.equipment.weapon] : null;
          const fx = v.playAbilityVfx({
            kind: wp.mode === "ranged" ? "ranged" : "strike",
            obj: { name: wItem?.name || (wp.mode === "ranged" ? "Bow Shot" : "Melee Strike"), dmgType: "physical", guaranteedCrit: isCrit },
            fromUnit: compUnit,
            toUnit: target,
            ctx: { weapon: wp, item: wItem }
          });
          if (tot >= effEnemyAc || isCrit) {
            const wAtk = wItem?.atk || 1;
            const statDmg = Math.max(cd.s.might || 0, cd.s.agility || 0);
            let dmg = roll(6) + Math.max(2, Math.floor((statDmg + wAtk) * 0.75));
            if (isCrit) dmg = Math.round(dmg * 1.5);
            sfx(isCrit ? "crit" : "sword");
            applyCombatDamage(dmg, [target]);
            v.spawnFloatDelayed(target.x, target.y, isCrit ? `CRIT -${dmg}!` : `-${dmg}`, "#6ee7b7", fx.impactMs);
            activeCombat.log.unshift(`⚔️ ${compRef.name} ${isCrit ? "CRITS" : "strikes"} ${target.name} (${tot} vs AC ${effEnemyAc}) for ${dmg} dmg!`);
          } else {
            sfx("miss");
            v.spawnFloatDelayed(target.x, target.y, "MISS", "#94a3b8", fx.impactMs);
            activeCombat.log.unshift(`🛡️ ${compRef.name} misses ${target.name} (${tot} vs AC ${effEnemyAc}).`);
          }
        }
      }

      if (activeCombat.hp <= 0) return resolveCombatVictory();
      renderCombatPanel();
      renderSheet();
      setTimeout(() => {
        if (!activeCombat || sessionId !== activeCombatSessionId) return;
        if (v?.state) v.state.turnIdx++;
        stepInitiativeTurn(sessionId);
      }, 480);
    }

    function runSingleEnemyCombatTurn(foe, sessionId) {
      if (!activeCombat || sessionId !== activeCombatSessionId) return;
      const v = window.OAKHAVEN?.VTT;
      const subP = getSubclassPassiveTotals(state);
      const Party = window.OAKHAVEN?.Party;

      if (!foe || foe.hp <= 0) {
        if (v?.state) v.state.turnIdx++;
        return stepInitiativeTurn(sessionId);
      }
      if (activeCombat.stunned > 0 || (foe.stunned || 0) > 0) {
        if ((foe.stunned || 0) > 0) foe.stunned--;
        if (v?.state) v.spawnFloat(foe.x, foe.y, "⚡ STUNNED", "#facc15");
        activeCombat.log.unshift(`⚡ ${foe.name} is STUNNED and loses its turn!`);
        renderCombatPanel();
        setTimeout(() => {
          if (!activeCombat || sessionId !== activeCombatSessionId) return;
          if (v?.state) v.state.turnIdx++;
          stepInitiativeTurn(sessionId);
        }, 320);
        return;
      }

      const ai = (v && v.active && v.state)
        ? v.moveSingleEnemyAI(foe, activeCombat)
        : { canAttack: true, isRanged: false, movedFt: 0, hasHalfCover: false, targetUnit: { kind: "hero", unit: { x: 0, y: 0 } } };
      if (ai.movedFt > 0) {
        activeCombat.log.unshift(`👣 ${foe.name} ${ai.dashed ? "DASHES" : "moves"} ${ai.movedFt} ft!`);
      }

      if (ai.canAttack) {
        const usedBossSpecial = executeBossSpecialOnFoe(foe);
        if (!usedBossSpecial) {
          const tgt = ai.targetUnit || { kind: "hero", unit: v?.state?.hero };
          const er = roll2d6();
          const atk = activeCombat.atk - (activeCombat.chilled > 0 ? 2 : 0) - (activeCombat.rattledTurns > 0 ? 1 : 0) - (activeCombat.grandHex ? 3 : 0);
          const coverBonus = ai.hasHalfCover ? 2 : 0;
          const enemyCrit = er.total === 12;

          if (tgt.kind === "companion" && tgt.unit) {
            const cu = tgt.unit;
            const compRef = (state.party || []).find(p => p.id === cu.id);
            const cd = compRef && Party ? Party.getCompanionDerived(compRef, ITEMS_DB) : { ac: cu.ac || 12 };
            const targetAc = cd.ac + coverBonus;
            const tot = er.total + atk;
            if (v?.state) v.spawnAttackFx(foe.x, foe.y, cu.x, cu.y, ai.isRanged ? "#c084fc" : "#ef4444", ai.isRanged);
            if (tot >= targetAc || enemyCrit) {
              const baseFoeDmg = foe.dmg || activeCombat.dmg;
              const hitDmg = enemyCrit ? Math.round(baseFoeDmg * 1.5) : baseFoeDmg;
              sfx("enemyHit");
              cu.hp = Math.max(0, cu.hp - hitDmg);
              if (compRef) compRef.hp = cu.hp;
              if (v?.state) v.spawnFloat(cu.x, cu.y, enemyCrit ? `CRIT -${hitDmg}!` : `-${hitDmg}`, "#f87171");
              activeCombat.log.unshift(`💥 ${foe.name} strikes ${cu.name} (${tot} vs AC ${targetAc}) for ${hitDmg} dmg!`);
              if (cu.hp <= 0 && compRef) {
                cu.downed = true;
                v.spawnFloat(cu.x, cu.y, "💀 SLAIN!", "#ef4444");
                window.OAKHAVEN?.Party?.handleCompanionDeath?.(state, compRef.id, foe.name, getPartyUiContext());
                activeCombat.log.unshift(
                  state.hardcore
                    ? `💀 [HARDCORE] ${cu.name} was slain by ${foe.name} and lost forever!`
                    : `💀 ${cu.name} was slain by ${foe.name}! Visit the Temple of the Dawn to resurrect them.`
                );
              }
            } else {
              sfx("shield");
              if (v?.state) v.spawnFloat(cu.x, cu.y, "MISS", "#93c5fd");
              activeCombat.log.unshift(`🛡️ ${foe.name} misses ${cu.name} (${tot} vs AC ${targetAc})!`);
            }
          } else if (tgt.kind === "ally" && tgt.unit) {
            const au = tgt.unit;
            const targetAc = (au.ac || 12) + coverBonus;
            const tot = er.total + atk;
            if (v?.state) v.spawnAttackFx(foe.x, foe.y, au.x, au.y, ai.isRanged ? "#c084fc" : "#ef4444", ai.isRanged);
            if (tot >= targetAc || enemyCrit) {
              const baseFoeDmg = foe.dmg || activeCombat.dmg;
              const hitDmg = enemyCrit ? Math.round(baseFoeDmg * 1.5) : baseFoeDmg;
              sfx("enemyHit");
              au.hp = Math.max(0, au.hp - hitDmg);
              if (v?.state) v.spawnFloat(au.x, au.y, `-${hitDmg}`, "#f87171");
              activeCombat.log.unshift(`💥 ${foe.name} hits ${au.name} (${tot} vs AC ${targetAc}) for ${hitDmg} dmg!`);
            } else {
              sfx("shield");
              if (v?.state) v.spawnFloat(au.x, au.y, "MISS", "#93c5fd");
            }
          } else {
            const d = getDerived(state);
            const dodgePen = v?.state?.hero?.dodging ? 3 : 0;
            const heroAc = d.ac + (activeCombat.wildShapeActive ? 3 : 0) + (activeCombat.bardAcTurns > 0 ? 2 : 0) + coverBonus;
            const tot = er.total + atk - dodgePen;
            if (v?.state) v.spawnAttackFx(foe.x, foe.y, v.state.hero.x, v.state.hero.y, ai.isRanged ? "#c084fc" : "#ef4444", ai.isRanged);
            if (tot >= heroAc || enemyCrit) {
              const baseFoeDmg = foe.dmg || activeCombat.dmg;
              let hitDmg = enemyCrit ? Math.round(baseFoeDmg * 1.5) : baseFoeDmg;
              const flatBlock = (subP.dmgReduce || 0) + (activeCombat.dmgReduceTurns?.amt || 0);
              if (flatBlock > 0) hitDmg = Math.max(1, hitDmg - flatBlock);
              if (activeCombat.rageActive) hitDmg *= 2;
              sfx("enemyHit");
              state.hp = Math.max(0, state.hp - hitDmg);
              if (v?.state) v.spawnFloat(v.state.hero.x, v.state.hero.y, enemyCrit ? `CRIT -${hitDmg}!` : `-${hitDmg}`, "#f87171");
              let extra = activeCombat.rageActive ? " [🔥 RAGE 2x Taken!]" : "";
              if (activeCombat.undead && state.mp > 0 && roll(6) >= 4) {
                state.mp = Math.max(0, state.mp - 1);
                extra += " (-1 MP drained!)";
              }
              if (subP.thornsDmg > 0 && !ai.isRanged) {
                const retDmg = activeCombat.rageActive ? subP.thornsDmg * 2 : subP.thornsDmg;
                applyCombatDamage(retDmg, v?.active ? [foe] : null, { passive: true });
                extra += ` [Retaliated ${retDmg} dmg!]`;
              }
              if ((activeCombat.reflectTurns || 0) > 0) {
                const refDmg = Math.max(2, Math.round(hitDmg * 0.5));
                applyCombatDamage(refDmg, v?.active ? [foe] : null, { passive: true });
                if (v?.state) v.spawnFloatDelayed(foe.x, foe.y, `🪩 -${refDmg}`, "#facc15", 90);
                extra += ` [🪩 Reflected ${refDmg} dmg!]`;
              }
              activeCombat.log.unshift(`💥 ${enemyCrit ? "ENEMY CRIT! " : ""}${foe.name} ${ai.isRanged ? "fires" : "hits"} (${tot} vs AC ${heroAc}${coverBonus ? " +Cover" : ""}) for ${hitDmg} dmg!${extra}`);
            } else {
              sfx("shield");
              if (v?.state) v.spawnFloat(v.state.hero.x, v.state.hero.y, dodgePen ? "DODGED!" : "MISS", "#93c5fd");
              activeCombat.log.unshift(`🛡️ ${foe.name} misses (${tot} vs AC ${heroAc}${dodgePen ? ", Dodge" : ""}${coverBonus ? ", Cover" : ""})!`);
            }
            // Riposte / Counter-Stance automatic retaliation on enemy melee attacks
            if (!ai.isRanged && activeCombat.counterStance && activeCombat.counterStance.turns > 0 && state.hp > 0 && foe.hp > 0) {
              const cs = activeCombat.counterStance;
              const counterStat = Math.floor((d.s[cs.stat || "agility"] || 0) / 2);
              const riposteDmg = (cs.dmg || 5) + counterStat;
              applyCombatDamage(riposteDmg, [foe], { passive: true });
              sfx("sword");
              if (v?.state) {
                v.playAbilityVfx({ kind: "ability", obj: { name: "Riposte Counter", dmgType: "slashing", vfx: "melee_slash" }, toUnit: foe, targeting: { mode: "melee", rangeFt: 5 } });
                v.spawnFloatDelayed(foe.x, foe.y, `🤺 RIPOSTE -${riposteDmg}`, "#fde047", 110);
              }
              activeCombat.log.unshift(`🤺 Riposte Counter-Stance slashes ${foe.name} for ${riposteDmg} dmg!`);
              if (v?.active) v.syncHpDelta(activeCombat);
              if (activeCombat.hp <= 0) { resolveCombatVictory(); return; }
            }
          }
        }
      }

      renderCombatPanel();
      renderSheet();
      if (state.hp <= 0) { v?.stop(); return triggerDeath(`Slain by ${foe.name}!`); }
      if (activeCombat.hp <= 0) return resolveCombatVictory();

      setTimeout(() => {
        if (!activeCombat || sessionId !== activeCombatSessionId) return;
        if (v?.state) v.state.turnIdx++;
        stepInitiativeTurn(sessionId);
      }, 380);
    }

    function stepInitiativeTurn(sessionId) {
      if (!activeCombat || sessionId !== activeCombatSessionId) return;
      if (state.hp <= 0) { window.OAKHAVEN?.VTT?.stop(); return triggerDeath(`Slain by ${activeCombat.name}!`); }
      if (activeCombat.hp <= 0) return resolveCombatVictory();

      const v = window.OAKHAVEN?.VTT;
      const vs = v?.state;
      if (!v || !v.active || !vs || !Array.isArray(vs.turnOrder)) return;

      while (true) {
        if (vs.turnIdx >= vs.turnOrder.length) {
          if (!finishCombatRound()) return;
          vs.round++;
          vs.turnIdx = 0;
        }
        const cur = vs.turnOrder[vs.turnIdx];
        if (!cur) { vs.turnIdx++; continue; }

        if (cur.kind === "hero") {
          v.beginHeroTurn(activeCombat, false);
          renderCombatPanel();
          renderSheet();
          return;
        }
        if (cur.kind === "companion") {
          const cu = (vs.companions || []).find(c => c.id === cur.id);
          if (!cu || cu.hp <= 0) { vs.turnIdx++; continue; }
          vs.turn = "companion";
          v.updateHud(activeCombat);
          renderCombatPanel();
          runCompanionAiTurn(cu, sessionId);
          return;
        }
        if (cur.kind === "enemy") {
          const foe = (vs.enemies || []).find(e => e.id === cur.id);
          if (!foe || foe.hp <= 0) { vs.turnIdx++; continue; }
          vs.turn = "enemy";
          v.updateHud(activeCombat);
          renderCombatPanel();
          runSingleEnemyCombatTurn(foe, sessionId);
          return;
        }
        vs.turnIdx++;
      }
    }

    function endHeroTurn() {
      if (!activeCombat) return;
      const v = window.OAKHAVEN?.VTT;
      if (v && v.active && v.state && Array.isArray(v.state.turnOrder)) {
        v.state.hero.actionUsed = true;
        v.state.hero.bonusUsed = true;
        v.state.turnIdx++;
        stepInitiativeTurn(activeCombatSessionId);
        return;
      }
      // Fallback text-combat loop if VTT is ever inactive
      if (!finishCombatRound()) return;
      renderCombatPanel();
      renderSheet();
    }

    let lastNarratedPageKey = "";

    function renderAdvPage(banner = null) {
      const adv = ADVENTURES[state.activeAdv.id];
      const page = adv.pages[state.activeAdv.page];

      document.getElementById("adv-header-meta").textContent = `${adv.title} • ${page.zone}${state.activeAdv?.torchLit ? " • 🔥 Torch Lit (+2 Checks)" : ""}`;
      document.getElementById("adv-page-title").textContent = page.title;
      document.getElementById("adv-page-num").textContent = state.activeAdv.page;
      const pageTotalEl = document.getElementById("adv-page-total");
      if (pageTotalEl) pageTotalEl.textContent = "";

      const bEl = document.getElementById("adv-roll-banner");
      if (banner?.text) {
        const cls = { good:"bg-emerald-950/90 border-emerald-600/70 text-emerald-100", bad:"bg-red-950/90 border-red-600/70 text-red-100", info:"bg-stone-900 border-amber-600/60 text-amber-100" };
        bEl.className = `mb-5 p-3 rounded-xl border text-xs sm:text-sm font-medium pop-in ${cls[banner.type]||cls.info}`;
        bEl.textContent = banner.text;
        bEl.classList.remove("hidden");
      } else bEl.classList.add("hidden");

      const paras = Array.isArray(page.text) ? page.text : [page.text];
      document.getElementById("adv-prose").innerHTML = paras.map(p => `<p>${p}</p>`).join("");
      const dead = state.activeAdv.dead;
      const narrKey = `${adv.id}:${state.activeAdv.page}:${page.title || ""}`;
      if (narrKey !== lastNarratedPageKey) {
        lastNarratedPageKey = narrKey;
        window.OAKHAVEN_NARRATOR?.setPage(page.title, paras, !dead);
      }
      document.getElementById("adv-merchant-box").classList.toggle("hidden", !page.merchant || dead);

      const deathPanel = document.getElementById("adv-death-panel");
      deathPanel.classList.toggle("hidden", !dead);
      if (dead) {
        const dTitle = document.getElementById("death-panel-title");
        const dDesc = document.getElementById("death-panel-desc");
        const dBtn = document.getElementById("btn-resurrect-temple");
        if (state.hardcore) {
          if (dTitle) dTitle.textContent = "💀 Hardcore Hero Fallen — Permadeath";
          if (dDesc) dDesc.innerHTML = `<strong>${state.name}</strong> has perished in battle. This Hardcore hero slot and their private <strong>Hardcore Personal Vault</strong> have been permanently erased.`;
          if (dBtn) dBtn.textContent = "Return to Start Screen →";
        } else {
          if (dTitle) dTitle.textContent = "💀 You Have Fallen in Battle";
          if (dDesc) dDesc.innerHTML = `The bells of the <strong>Temple of the Dawn</strong> summon your soul back to Oakhaven. All carried Gold, equipped Gear, and Backpack items are lost—but everything in your <strong>Shared Account Vault &amp; Crafting Recipes</strong> remains untouched!`;
          if (dBtn) dBtn.textContent = "☀️ Resurrect at the Temple of the Dawn";
        }
      }
      const showCombat = !!(activeCombat && !dead);
      document.getElementById("combat-panel").classList.toggle("hidden", !showCombat);
      document.body.classList.toggle("overflow-hidden", showCombat);
      if (!showCombat) {
        document.getElementById("combat-log-popover")?.classList.add("hidden");
      }
      if (showCombat) renderCombatPanel();

      const endPanel = document.getElementById("adv-ending-panel");
      const chWrap = document.getElementById("adv-choices-wrap");
      if (page.ending && !dead) {
        endPanel.classList.remove("hidden");
        chWrap.classList.add("hidden");
        const exp = adv.isRandomEncounter ? state.outskirtsExpedition : null;
        const isTrailExp = !!(exp && exp.mode === "trail");
        const hasMoreExp = !!(exp && !exp.finaleLaunched && (isTrailExp || exp.step < exp.total));
        const kickerEl = document.getElementById("ending-kicker");
        const primaryBtn = document.getElementById("btn-return-town-victory");
        const earlyReturnBtn = document.getElementById("btn-expedition-return-town");
        if (kickerEl) {
          kickerEl.textContent = isTrailExp
            ? `Outskirts Trail • 🗺️ ${exp.mapsVisited}/${exp.maxMaps} Maps • ⚔️ ${exp.encountersDone}/${exp.encountersTarget} Encounters`
            : (exp ? `Wilderness Expedition • Encounter ${exp.step} of ${exp.total} Complete` : "Adventure Complete");
        }
        document.getElementById("ending-title").textContent = page.ending.title;
        const trophyPart = page.ending.trophy ? `, Trophy: ${page.ending.trophy}` : "";
        const bonusMats = Array.isArray(state.activeAdv?.endingBonusMats) ? state.activeAdv.endingBonusMats : [];
        const matsPart = bonusMats.length ? ` • ⚒️ ${bonusMats.map(id => ITEMS_DB[id]?.name || id).join(", ")}` : "";
        const upkeepDue = (!adv.isRandomEncounter && Array.isArray(state.party) && state.party.length > 0)
          ? ` • 🍺 Inn Upkeep on Return: ${state.party.length * 50} GP`
          : "";
        document.getElementById("ending-rewards-text").textContent = `Rewards Earned: +${page.ending.xp} XP, +${page.ending.gold} GP${trophyPart}${matsPart}${upkeepDue}`;
        if (primaryBtn) {
          if (hasMoreExp && isTrailExp) {
            const readyForQuest = (exp.encountersDone >= exp.encountersTarget || exp.mapsVisited >= exp.maxMaps);
            primaryBtn.textContent = readyForQuest
              ? `✨ Follow the Trail to a New Quest! →`
              : `🗺️ Return to Trail Map & Pick Next Path →`;
          } else if (hasMoreExp) {
            const nextStep = exp.step + 1;
            primaryBtn.textContent = nextStep === exp.total
              ? `🧭 Press On to the Trail's End (Final Encounter ${nextStep}/${exp.total}) →`
              : `🧭 Continue Deeper into the Wilds (Encounter ${nextStep} of ${exp.total}) →`;
          } else {
            primaryBtn.textContent = "Return to Oakhaven →";
          }
        }
        if (earlyReturnBtn) earlyReturnBtn.classList.toggle("hidden", !hasMoreExp);
      } else {
        endPanel.classList.add("hidden");
        chWrap.classList.toggle("hidden", !!activeCombat || dead);
        document.getElementById("btn-retreat-town").classList.toggle("hidden", !page.safeRetreat);
        const list = document.getElementById("adv-choices-list");
        list.innerHTML = "";
        ensureHeroProgressionState(state);
        const roster = getSkillCheckPartyRoster();
        (page.choices || []).forEach(ch => {
          if (ch.reqSkill && !roster.some(a => !a.downed && a.skills.includes(ch.reqSkill))) return;
          if (ch.reqSpell && !state.preparedSpells.includes(ch.reqSpell)) return;
          if (ch.reqCw && !state.activeAdv.codewords.includes(ch.reqCw)) return;
          const sp = !!(ch.reqSkill || ch.reqSpell || ch.reqCw || ch.badge);
          let badgeText = ch.badge || "";
          if (ch.reqSkill && !state.skills.includes(ch.reqSkill)) {
            const trainedNames = roster
              .filter(a => !a.downed && !a.isHero && a.skills.includes(ch.reqSkill))
              .map(a => a.name.split(" ")[0]);
            if (trainedNames.length) {
              badgeText = `${badgeText || ch.reqSkill} • 🤝 ${trainedNames.join("/")}`;
            }
          } else if (ch.check && state.party?.length > 0) {
            badgeText = badgeText ? `${badgeText} • Choose Hero` : "Choose Hero";
          }
          const btn = document.createElement("button");
          btn.className = `w-full text-left px-4 py-3 rounded-xl flex flex-wrap items-center justify-between gap-2 ${sp?"choice-btn choice-btn-special":"choice-btn"}`;
          btn.innerHTML = `<span class="font-story text-base sm:text-lg font-semibold">${ch.t}</span>${badgeText?`<span class="px-2 py-0.5 rounded bg-[#241910] text-amber-300 text-[11px] font-bold">${badgeText}</span>`:""}`;
          btn.onclick = () => handleAdvChoice(ch);
          list.appendChild(btn);
        });
      }
      renderPartyBar();
    }

    function renderCombatPanel() {
      if (!activeCombat) return;
      const vttApi = window.OAKHAVEN?.VTT;
      if (vttApi?.active) vttApi.updateHud(activeCombat);

      const hd = getDerived(state);
      const chHpTxt = document.getElementById("combat-hero-hp-text");
      const chHpBar = document.getElementById("combat-hero-hp-bar");
      const chMpTxt = document.getElementById("combat-hero-mp-text");
      const chMpBar = document.getElementById("combat-hero-mp-bar");
      if (chHpTxt) chHpTxt.textContent = `${state.hp} / ${hd.maxHp}`;
      if (chHpBar) chHpBar.style.width = `${Math.max(0, Math.min(100, Math.round((state.hp / hd.maxHp) * 100)))}%`;
      if (chMpTxt) chMpTxt.textContent = `${state.mp} / ${hd.maxMp}`;
      if (chMpBar) chMpBar.style.width = `${Math.max(0, Math.min(100, Math.round((state.mp / hd.maxMp) * 100)))}%`;

      const targetHudEl = document.getElementById("vtt-target-hud");
      const targetCardEl = document.getElementById("vtt-target-card");
      const targetIconEl = document.getElementById("target-kind-icon");
      const enemyNameEl = document.getElementById("enemy-name");
      const enemyHpTextEl = document.getElementById("enemy-hp-text");
      const enemyHpBarEl = document.getElementById("enemy-hp-bar");
      const combatTagsEl = document.getElementById("combat-tags");

      const hudTarget = (vttApi?.active && vttApi.getHudTarget)
        ? vttApi.getHudTarget()
        : (activeCombat.hp > 0 ? { kind: "enemy", id: "enemy", unit: activeCombat } : null);

      if (!hudTarget || activeCombat.victoryPending) {
        targetHudEl?.classList.add("hidden");
      } else {
        targetHudEl?.classList.remove("hidden");
        const u = hudTarget.unit;
        const isEnemy = hudTarget.kind === "enemy";
        let tName = u.name || activeCombat.name || "Target";
        let tHp = u.hp ?? 0;
        let tMaxHp = Math.max(1, u.maxHp ?? tHp);

        if (hudTarget.kind === "hero") {
          tName = state.name || "Hero";
          tHp = state.hp;
          tMaxHp = Math.max(1, hd.maxHp);
        } else if (hudTarget.kind === "companion") {
          const compObj = (state.party || []).find(c => c.id === hudTarget.id);
          if (compObj) {
            tName = compObj.name || tName;
            tHp = compObj.hp ?? tHp;
            const cd = window.OAKHAVEN?.Party?.getCompanionDerived?.(compObj, ITEMS_DB);
            tMaxHp = Math.max(1, cd?.maxHp || u.maxHp || tHp);
          }
        }

        const hpPct = Math.max(0, Math.min(100, Math.round((tHp / tMaxHp) * 100)));
        if (targetIconEl) {
          targetIconEl.textContent = isEnemy ? "⚔️" : (hudTarget.kind === "hero" ? "🛡️" : "🤝");
        }
        if (enemyNameEl) enemyNameEl.textContent = tName;
        if (enemyHpTextEl) enemyHpTextEl.textContent = `${tHp} / ${tMaxHp}`;
        if (enemyHpBarEl) {
          enemyHpBarEl.style.width = `${hpPct}%`;
          enemyHpBarEl.className = isEnemy
            ? "h-full bg-gradient-to-r from-red-700 to-rose-500 transition-all duration-300"
            : "h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-300";
        }
        if (targetCardEl) {
          targetCardEl.classList.toggle("border-rose-500/45", isEnemy);
          targetCardEl.classList.toggle("border-emerald-500/55", !isEnemy);
        }

        const tags = [];
        if (isEnemy) {
          // Only buffs & debuffs currently affecting the targeted enemy
          if (activeCombat.enraged) tags.push(`<span class="px-1.5 py-0.5 rounded bg-red-950/90 border border-red-500/75 text-[10px] text-red-200 font-bold" title="Enemy Enraged (+DMG)">🔥 Enraged</span>`);
          if (activeCombat.bossAcTurns > 0) tags.push(`<span class="px-1.5 py-0.5 rounded bg-amber-950/90 border border-amber-400/70 text-[10px] text-amber-200 font-bold" title="Bulwark (+3 AC)">🛡️ Bulwark (${activeCombat.bossAcTurns}t)</span>`);
          if (activeCombat.stunned > 0) tags.push(`<span class="px-1.5 py-0.5 rounded bg-yellow-950/90 border border-yellow-500/60 text-[10px] text-yellow-200 font-semibold" title="Stunned — skips turn">⚡ Stunned (${activeCombat.stunned}t)</span>`);
          if ((u.rooted || 0) > 0 || activeCombat.rooted > 0) {
            const rt = Math.max(u.rooted || 0, activeCombat.rooted || 0);
            tags.push(`<span class="px-1.5 py-0.5 rounded bg-cyan-950/90 border border-cyan-400/60 text-[10px] text-cyan-200 font-semibold" title="Rooted — 0ft movement">🧊 Rooted (${rt}t)</span>`);
          }
          if (activeCombat.chilled > 0) tags.push(`<span class="px-1.5 py-0.5 rounded bg-sky-950/90 border border-sky-500/50 text-[10px] text-sky-200 font-semibold" title="-2 Enemy ATK">❄️ Weakened (${activeCombat.chilled}t)</span>`);
          if (activeCombat.rattledTurns > 0) tags.push(`<span class="px-1.5 py-0.5 rounded bg-rose-950/90 border border-rose-500/50 text-[10px] text-rose-200 font-semibold" title="Intimidation: -1 Enemy ATK">😠 Rattled (${activeCombat.rattledTurns}t)</span>`);
          if (activeCombat.dot && activeCombat.dot.turns > 0) tags.push(`<span class="px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/55 text-[10px] text-emerald-200 font-semibold" title="${activeCombat.dot.dmg} damage per turn">☠️ ${activeCombat.dot.label} (${activeCombat.dot.turns}t)</span>`);
          if (activeCombat.huntersMark) tags.push(`<span class="px-1.5 py-0.5 rounded bg-amber-950/90 border border-amber-400/70 text-[10px] text-amber-200 font-semibold" title="Marked (+3 ATK, +4 DMG, Crit 10+)">🏹 Marked</span>`);
          if (activeCombat.grandHex) tags.push(`<span class="px-1.5 py-0.5 rounded bg-fuchsia-950/90 border border-fuchsia-400/70 text-[10px] text-fuchsia-200 font-semibold" title="Grand Hex (-3 ATK, -2 AC, 4/t)">🕯️ Grand Hex</span>`);
          if (activeCombat.armorShred && activeCombat.armorShred.turns > 0) tags.push(`<span class="px-1.5 py-0.5 rounded bg-orange-950/90 border border-orange-400/70 text-[10px] text-orange-200 font-semibold" title="Armor Shredded (-${activeCombat.armorShred.ac} AC)">🔨 -${activeCombat.armorShred.ac} AC (${activeCombat.armorShred.turns}t)</span>`);
          if (activeCombat.markVuln && activeCombat.markVuln.turns > 0) tags.push(`<span class="px-1.5 py-0.5 rounded bg-rose-950/90 border border-rose-400/70 text-[10px] text-rose-200 font-semibold" title="Exposed (+${Math.round(activeCombat.markVuln.pct * 100)}% damage taken)">🎯 +${Math.round(activeCombat.markVuln.pct * 100)}% Dmg (${activeCombat.markVuln.turns}t)</span>`);
          if (activeCombat.tauntTurns > 0) tags.push(`<span class="px-1.5 py-0.5 rounded bg-amber-950/90 border border-amber-400/70 text-[10px] text-amber-200 font-semibold" title="Taunted onto Hero">🧲 Taunted (${activeCombat.tauntTurns}t)</span>`);
        } else if (hudTarget.kind === "hero" || hudTarget.kind === "companion") {
          const compObj = hudTarget.kind === "companion" ? (state.party || []).find(c => c.id === hudTarget.id) : null;
          const effs = window.OAKHAVEN?.Party?.collectActorEffects?.(
            hudTarget.kind === "hero" ? "hero" : hudTarget.id,
            state,
            compObj,
            activeCombat,
            vttApi?.state
          ) || [];
          effs.forEach(ef => {
            tags.push(`<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${ef.cls}" title="${ef.title}">${ef.icon} ${ef.dur}</span>`);
          });
        }
        if (combatTagsEl) combatTagsEl.innerHTML = tags.join("");
      }

      const fleeBtn = document.getElementById("btn-c-flee");
      fleeBtn.disabled = !activeCombat.flee;
      fleeBtn.classList.toggle("opacity-40", !activeCombat.flee);

      const torchBtn = document.getElementById("btn-c-torch");
      let torchCount = 0;
      if (torchBtn) {
        torchCount = state.backpack.reduce((sum, e) => sum + (getEntryId(e) === "torch" ? getEntryQty(e) : 0), 0);
        torchBtn.disabled = torchCount <= 0;
        torchBtn.classList.toggle("opacity-40", torchCount <= 0);
        torchBtn.textContent = torchCount > 0 ? `🔥 Torch (${torchCount})` : "🔥 Torch";
      }

      const vttS = window.OAKHAVEN?.VTT?.active ? window.OAKHAVEN.VTT.state : null;
      const bonusRow = document.getElementById("combat-tab-bonus");
      if (bonusRow) bonusRow.innerHTML = "";
      let bonusCount = 0;

      // Helper to open the Combat Ability Inspect Popup (Right-Click on Desktop / Long-Press on Mobile)
      const inspectModal = document.getElementById("modal-ability-inspect");
      if (inspectModal && !inspectModal._bound) {
        inspectModal._bound = true;
        const closeInspect = () => inspectModal.classList.add("hidden");
        document.getElementById("close-ability-inspect")?.addEventListener("click", closeInspect);
        document.getElementById("close-ability-inspect-btn")?.addEventListener("click", closeInspect);
        inspectModal.addEventListener("click", (e) => { if (e.target === inspectModal) closeInspect(); });
      }
      function openAbilityInspectPopup(info) {
        if (!info || !inspectModal) return;
        const tEl = document.getElementById("ability-inspect-title");
        const sEl = document.getElementById("ability-inspect-source");
        const bEl = document.getElementById("ability-inspect-badges");
        const dEl = document.getElementById("ability-inspect-desc");
        if (tEl) tEl.textContent = info.title || "Ability";
        if (sEl) sEl.textContent = info.source || "";
        if (bEl) {
          bEl.innerHTML = (info.badges || []).map(txt =>
            `<span class="px-2 py-0.5 rounded-md bg-stone-900 border border-amber-600/40 text-[10px] font-semibold text-amber-200">${txt}</span>`
          ).join("");
        }
        if (dEl) dEl.textContent = info.desc || "No additional details.";
        inspectModal.classList.remove("hidden");
      }
      function bindAbilityInspect(el, info) {
        if (!el) return;
        el._inspectInfo = info;
        if (el._inspectBound) return;
        el._inspectBound = true;
        let pressTimer = null;
        let startX = 0, startY = 0;
        const cancelPress = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };
        el.addEventListener("contextmenu", (e) => {
          e.preventDefault();
          e.stopPropagation();
          cancelPress();
          openAbilityInspectPopup(el._inspectInfo);
        });
        el.addEventListener("pointerdown", (e) => {
          if (e.pointerType !== "touch") return;
          startX = e.clientX; startY = e.clientY;
          cancelPress();
          pressTimer = setTimeout(() => {
            pressTimer = null;
            el._suppressNextClick = true;
            setTimeout(() => { el._suppressNextClick = false; }, 450);
            openAbilityInspectPopup(el._inspectInfo);
          }, 420);
        });
        el.addEventListener("pointermove", (e) => {
          if (!pressTimer) return;
          if (Math.abs(e.clientX - startX) > 10 || Math.abs(e.clientY - startY) > 10) cancelPress();
        });
        el.addEventListener("pointerup", cancelPress);
        el.addEventListener("pointercancel", cancelPress);
        el.addEventListener("click", (e) => {
          if (el._suppressNextClick) {
            e.preventDefault();
            e.stopPropagation();
            el._suppressNextClick = false;
          }
        }, true);
      }

      const cVfx = window.OAKHAVEN?.CombatVFX;
      const vttInst = window.OAKHAVEN?.VTT;
      const wpNow = vttS?.weapon || {};
      const heroClsId = state.archId || state.classId;
      const getTgt = (kind, obj, ctx = {}) => cVfx?.getTargeting
        ? cVfx.getTargeting(kind, obj, { weapon: wpNow, classId: heroClsId, ...ctx })
        : { mode: "ranged", rangeFt: 45, radiusSq: 0, needsLos: true, badge: "🎯 Range 45ft" };
      const isMeleeOut = (tgt) => !!(vttS && tgt?.mode === "melee" && vttInst?.getEnemiesInRange && vttInst.getEnemiesInRange(tgt.rangeFt || 5, false).length === 0);
      const bindRangeHover = (el, tgt, btnKey = null) => {
        if (!el) return;
        el._rangeTgt = tgt;
        if (!el._rangeHoverBound) {
          el._rangeHoverBound = true;
          el.addEventListener("mouseenter", () => {
            const v = window.OAKHAVEN?.VTT;
            if (v && el._rangeTgt && el._rangeTgt.mode !== "self") v.setRangePreview(el._rangeTgt);
          });
          el.addEventListener("mouseleave", () => {
            window.OAKHAVEN?.VTT?.clearRangePreview?.();
          });
        }
        if (btnKey && el.classList) {
          el.classList.toggle("ring-2", !!(vttS?.targetMode && vttS.targetMode.key === btnKey));
          el.classList.toggle("ring-yellow-300", !!(vttS?.targetMode && vttS.targetMode.key === btnKey));
        }
      };

      // Bind static combat buttons once for right-click / long-press inspection + hover yellow range previews
      const strikeTgt = getTgt("strike", null);
      const rangedTgt = getTgt("ranged", null);
      const bombTgt = getTgt("bomb", null);
      const torchTgt = getTgt("torch", null);
      const btnStrikeEl = document.getElementById("btn-c-strike");
      const btnRangedEl = document.getElementById("btn-c-ranged");
      const btnLuckEl = document.getElementById("btn-c-luck");
      const btnBombEl = document.getElementById("btn-c-bomb");
      bindRangeHover(btnStrikeEl, strikeTgt, "core:strike");
      bindRangeHover(btnRangedEl, rangedTgt, "core:ranged");
      bindRangeHover(btnLuckEl, strikeTgt, "core:luck");
      bindRangeHover(btnBombEl, bombTgt, "item:bomb");
      bindRangeHover(torchBtn, torchTgt, "item:torch");

      bindAbilityInspect(btnStrikeEl, {
        title: "⚔️ Melee Strike",
        source: "Core Combat Action",
        badges: ["Action", strikeTgt.badge, "Auto-Approach"],
        desc: "Attack the selected enemy with your equipped melee weapon. If you have movement left, your hero automatically steps into melee reach before striking."
      });
      bindAbilityInspect(btnRangedEl, {
        title: "🏹 Ranged Attack",
        source: "Core Combat Action",
        badges: ["Action", rangedTgt.badge, "Line of Sight"],
        desc: "Highlight your weapon's yellow range on the board and click any enemy in range and Line of Sight. Half Cover grants the target +2 AC."
      });
      bindAbilityInspect(btnLuckEl, {
        title: "🍀 Test Your Luck Strike",
        source: "Classic Heroic Action",
        badges: ["Action", strikeTgt.badge, "Costs 1 Luck", "High Risk / Reward"],
        desc: "Spend 1 Current Luck on your strike for a chance to deal devastating extra damage on a lucky roll—or stumble if fortune turns against you."
      });
      bindAbilityInspect(document.getElementById("btn-vtt-dash"), {
        title: "💨 Dash",
        source: "5e Tactical Movement",
        badges: ["Action (Bonus for Rogues)", "Double Speed"],
        desc: "Double your remaining movement speed this turn to close distance, flank, or reach cover. Athletics adds +5 ft extra movement."
      });
      bindAbilityInspect(document.getElementById("btn-vtt-dodge"), {
        title: "🛡️ Dodge",
        source: "5e Tactical Defense",
        badges: ["Action", "Enemy -3 ATK (1t)"],
        desc: "Focus entirely on evasion until your next turn—all enemy attacks against you suffer Disadvantage (-3 ATK)."
      });
      bindAbilityInspect(document.getElementById("btn-vtt-disengage"), {
        title: "🦶 Disengage",
        source: "5e Tactical Movement",
        badges: ["Action (Bonus for Rogues)", "No Opportunity Attacks"],
        desc: "Move safely out of enemy melee reach without provoking Opportunity Attacks this turn. Stealth grants +2 AC Evade."
      });
      bindAbilityInspect(document.getElementById("btn-c-flee"), {
        title: "🏃 Flee",
        source: "Retreat Action",
        badges: ["Ends Combat"],
        desc: "Attempt to disengage and retreat to the previous page if this encounter allows escape. Without Stealth, the foe gets a parting strike."
      });
      bindAbilityInspect(document.getElementById("btn-c-potion"), {
        title: "🧪 Healing Potion",
        source: "Consumable Item",
        badges: ["⚡ Bonus Action", "✨ Self", "Restores HP"],
        desc: "Drink a healing potion or food from your backpack to restore HP immediately using your Bonus Action. Disabled when Iron Will Challenge is active."
      });
      bindAbilityInspect(btnBombEl, {
        title: "💣 Alchemist Bomb",
        source: "Consumable Throwable",
        badges: ["Action", bombTgt.badge, "Explosive Damage"],
        desc: "Hurl a volatile bomb at any enemy in the yellow 30 ft range for guaranteed explosive damage that bypasses Armor Class."
      });
      bindAbilityInspect(torchBtn, {
        title: "🔥 Pitch Torch",
        source: "Consumable Throwable",
        badges: ["Action", torchTgt.badge, "Fire • 2x Undead", "Burn + Dazzle"],
        desc: "Hurl a blazing Pitch Torch within 25 ft for 6 Fire damage (2x vs Undead), igniting the foe for 3 Burning/t (3t) and dazzling them (-2 Enemy ATK, 2t)."
      });

      // Helper to mirror any Bonus Action button into the ⚡ Bonus quick-filter tab
      const addToBonusTray = (label, title, ok, onClick, extraCls = "bg-amber-950/90 hover:bg-amber-900 border-amber-400/70 text-amber-200", inspectInfo = null, rangeTgt = null, btnKey = null) => {
        if (!bonusRow) return;
        bonusCount++;
        const bb = document.createElement("button");
        bb.type = "button";
        const meleeOut = ok && isMeleeOut(rangeTgt);
        bb.className = `shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold border ${ok ? extraCls : "bg-stone-900 border-stone-800 text-stone-500"} ${meleeOut ? "opacity-65" : ""}`;
        bb.disabled = !ok;
        bb.title = meleeOut ? `${title} [Out of Melee Reach]` : title;
        bb.textContent = label;
        bb.onclick = onClick;
        if (inspectInfo) bindAbilityInspect(bb, inspectInfo);
        if (rangeTgt) bindRangeHover(bb, rangeTgt, btnKey);
        bonusRow.appendChild(bb);
      };

      // Potion is always a Bonus Action — mirror into ⚡ Bonus tab if hero carries healing potions
      const potCount = state.backpack.reduce((sum, e) => {
        const it = ITEMS_DB[getEntryId(e)];
        return sum + (it && it.type === "consumable" && (it.heal || it.id?.includes("potion")) ? getEntryQty(e) : 0);
      }, 0);
      if (potCount > 0) {
        const potBtn = document.getElementById("btn-c-potion");
        const potOk = !(vttS && vttS.hero.bonusUsed);
        addToBonusTray(
          `🧪 Potion (${potCount})`,
          "[Bonus Action] Drink a healing potion",
          potOk,
          () => potBtn?.click(),
          "bg-emerald-800 hover:bg-emerald-700 border-emerald-500/60 text-emerald-100",
          {
            title: "🧪 Healing Potion",
            source: "Consumable Item",
            badges: ["⚡ Bonus Action", `${potCount} in Pack`, "Restores HP"],
            desc: "Drink a healing potion or food from your backpack to restore HP immediately using your Bonus Action. Disabled when Iron Will Challenge is active."
          }
        );
      }

      // 1. CLASS & SUBCLASS ABILITIES TAB (#combat-abilities)
      const abRow = document.getElementById("combat-abilities");
      let classAbCount = 0;
      if (abRow) {
        abRow.innerHTML = "";
        const classAb = getHeroClassAbility(state);
        if (classAb) {
          classAbCount++;
          const used = !!state.activeAdv?.classAbilityUsed;
          const clsTgt = getTgt("class", classAb);
          const meleeOut = !used && isMeleeOut(clsTgt);
          const clsKey = `class:${classAb.id}`;
          const b = document.createElement("button");
          b.type = "button";
          b.className = `shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold border shadow-sm ${!used ? "bg-amber-950 hover:bg-amber-900 border-amber-400/80 text-amber-200" : "bg-stone-900 border-stone-800 text-stone-500"} ${meleeOut ? "opacity-65" : ""}`;
          b.disabled = used;
          b.title = `[${clsTgt.badge}] ${classAb.desc}${meleeOut ? " (Move adjacent to enemy!)" : ""}`;
          b.textContent = `${classAb.icon} ${classAb.name} (${used ? "Used" : "1/Quest"})`;
          b.onclick = () => combatClassAbility(classAb);
          bindRangeHover(b, clsTgt, clsKey);
          bindAbilityInspect(b, {
            title: `${classAb.icon} ${classAb.name}`,
            source: "🌟 Class Signature Ability",
            badges: [used ? "Used This Quest" : "Ready (1/Quest)", clsTgt.badge, state.className || "Class"],
            desc: classAb.desc
          });
          abRow.appendChild(b);
        }
        const activeAbs = getUnlockedSubclassAbilities(state).filter(ab => ab.type === "active");
        activeAbs.forEach(ab => {
          classAbCount++;
          const cost = ab.mp || 0;
          const used = ab.oncePerCombat && activeCombat.usedAbilities.includes(ab.name);
          const isBonus = isBonusAbility(ab);
          const slotSpent = vttS ? (isBonus ? vttS.hero.bonusUsed : vttS.hero.actionUsed) : false;
          const ok = !used && !slotSpent && state.mp >= cost;
          const subTgt = getTgt("subclass", ab);
          const meleeOut = ok && isMeleeOut(subTgt);
          const subKey = `sub:${ab.name}`;
          const b = document.createElement("button");
          b.type = "button";
          const colorCls = isBonus
            ? "bg-amber-950/90 hover:bg-amber-900 border-amber-400/70 text-amber-200"
            : "bg-purple-950 hover:bg-purple-900 border-purple-500/60 text-purple-200";
          b.className = `shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold border ${ok ? colorCls : "bg-stone-900 border-stone-800 text-stone-500"} ${meleeOut ? "opacity-65" : ""}`;
          b.disabled = !ok;
          b.title = `[${isBonus ? "Bonus Action" : "Action"} • ${subTgt.badge}] ${ab.desc}${meleeOut ? " (Move adjacent to enemy!)" : ""}`;
          const tag = used ? "Used" : (cost > 0 ? `${cost} MP` : "1/Combat");
          const label = `${ab.icon || "🌟"} ${ab.name} (${isBonus ? "⚡ " : ""}${tag})`;
          b.textContent = label;
          b.onclick = () => combatSubclassAbility(ab);
          bindRangeHover(b, subTgt, subKey);
          const subInspect = {
            title: `${ab.icon || "🌟"} ${ab.name}`,
            source: `🌟 Subclass Ability (${state.subclassName || "Subclass"})`,
            badges: [isBonus ? "⚡ Bonus Action" : "Action", subTgt.badge, cost > 0 ? `${cost} MP` : "0 MP", ab.oncePerCombat ? (used ? "Used (1/Combat)" : "1/Combat") : "Reusable"],
            desc: ab.desc
          };
          bindAbilityInspect(b, subInspect);
          abRow.appendChild(b);
          if (isBonus) addToBonusTray(label, b.title, ok, () => combatSubclassAbility(ab), undefined, subInspect, subTgt, subKey);
        });
        if (classAbCount === 0) {
          abRow.innerHTML = `<span class="shrink-0 whitespace-nowrap text-[11px] text-stone-400/80 italic">No active class skills unlocked yet.</span>`;
        }
      }

      // 2. GEAR & RELIC ACTIVE ABILITIES (inside 🏺 Gear & Items tab alongside Potion / Bomb / Torch)
      const gearRow = document.getElementById("combat-gear-abilities");
      let gearAbCount = 0;
      if (gearRow) {
        gearRow.innerHTML = "";
        getEquippedItemAbilities(state).forEach(({ itemId, itemName, ab }) => {
          gearAbCount++;
          const cost = ab.mp || 0;
          const maxCh = ab.charges || 0;
          const usedCh = (state.activeAdv?.itemCharges?.[itemId]) || 0;
          const leftCh = maxCh > 0 ? Math.max(0, maxCh - usedCh) : null;
          const hasCharge = maxCh <= 0 || leftCh > 0;
          const isBonus = isBonusAbility(ab);
          const slotSpent = vttS ? (isBonus ? vttS.hero.bonusUsed : vttS.hero.actionUsed) : false;
          const ok = hasCharge && !slotSpent && state.mp >= cost;
          const itemTgt = getTgt("item", ab, { item: ITEMS_DB[itemId] || null });
          const meleeOut = ok && isMeleeOut(itemTgt);
          const itemKey = `item:${itemId}`;
          const b = document.createElement("button");
          b.type = "button";
          const colorCls = isBonus
            ? "bg-amber-950/90 hover:bg-amber-900 border-amber-400/70 text-amber-200"
            : "bg-teal-950 hover:bg-teal-900 border-teal-400/70 text-teal-200";
          b.className = `shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold border ${ok ? colorCls : "bg-stone-900 border-stone-800 text-stone-500"} ${meleeOut ? "opacity-65" : ""}`;
          b.disabled = !ok;
          b.title = `[${itemName} • ${isBonus ? "Bonus Action" : "Action"} • ${itemTgt.badge}] ${ab.desc}${meleeOut ? " (Move adjacent to enemy!)" : ""}`;
          const parts = [];
          if (isBonus) parts.push("⚡");
          if (maxCh > 0) parts.push(`${leftCh}/${maxCh}`);
          if (cost > 0) parts.push(`${cost} MP`);
          const label = `${ab.icon || "⚡"} ${ab.name}${parts.length ? ` (${parts.join(" ")})` : ""}`;
          b.textContent = label;
          b.onclick = () => useEquippedItemAbility(itemId, ab, false);
          bindRangeHover(b, itemTgt, itemKey);
          const gearInspect = {
            title: `${ab.icon || "⚡"} ${ab.name}`,
            source: `🏺 Granted by: ${itemName}`,
            badges: [isBonus ? "⚡ Bonus Action" : "Action", itemTgt.badge, cost > 0 ? `${cost} MP` : "0 MP", ...(maxCh > 0 ? [`${leftCh}/${maxCh} Charges`] : [])],
            desc: ab.desc || "Activated ability granted by your equipped item."
          };
          bindAbilityInspect(b, gearInspect);
          gearRow.appendChild(b);
          if (isBonus) addToBonusTray(label, b.title, ok, () => useEquippedItemAbility(itemId, ab, false), undefined, gearInspect, itemTgt, itemKey);
        });
      }

      // 3. PREPARED COMBAT SPELLS TAB (#combat-spells — sorted Bonus-first, then A-Z for fast lookup!)
      const spRow = document.getElementById("combat-spells");
      spRow.innerHTML = "";
      ensureHeroProgressionState(state);
      const combatSpells = state.preparedSpells
        .map(n => SPELLS_LIST.find(s => s.name === n))
        .filter(sp => sp && sp.combat)
        .sort((a, b) => {
          const ab = isBonusSpell(a) ? 0 : 1;
          const bb = isBonusSpell(b) ? 0 : 1;
          if (ab !== bb) return ab - bb;
          return a.name.localeCompare(b.name);
        });
      combatSpells.forEach(sp => {
        const mpCost = getEffectiveSpellMp(sp, state);
        const isBonus = isBonusSpell(sp);
        const slotSpent = vttS ? (isBonus ? vttS.hero.bonusUsed : vttS.hero.actionUsed) : false;
        const ok = !slotSpent && state.mp >= mpCost;
        const spTgt = getTgt("spell", sp);
        const spSum = cVfx?.getSpellSummary ? cVfx.getSpellSummary(sp, { weapon: wpNow }) : null;
        const meleeOut = ok && isMeleeOut(spTgt);
        const spKey = `spell:${sp.name}`;
        const b = document.createElement("button");
        b.type = "button";
        const colorCls = isBonus
          ? "bg-amber-950/90 hover:bg-amber-900 border-amber-400/70 text-amber-200"
          : "bg-sky-950 hover:bg-sky-900 border-sky-500/50 text-sky-200";
        b.className = `shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold border ${ok ? colorCls : "bg-stone-900 border-stone-800 text-stone-500"} ${meleeOut ? "opacity-65" : ""}`;
        b.disabled = !ok;
        b.title = `[${spSum ? `${spSum.targetLabel} • ${spSum.rangeLabel} • ${spSum.actionLabel}` : `${isBonus ? "Bonus Action" : "Action"} • ${spTgt.badge}`}] ${sp.desc || ""}${meleeOut ? " (Move adjacent to enemy!)" : ""}`;
        const label = `${sp.icon || "✨"} ${sp.name} (${isBonus ? "⚡ " : ""}${mpCost} MP)`;
        b.textContent = label;
        b.onclick = () => combatSpell(sp.name);
        bindRangeHover(b, spTgt, spKey);
        const spBadges = spSum
          ? [spSum.targetLabel, spSum.rangeLabel, spSum.actionLabel, `${mpCost} MP`, ...spSum.formulaTags, ...spSum.effectTags]
          : [isBonus ? "⚡ Bonus Action" : "Action", spTgt.badge, `${mpCost} MP`];
        const spInspect = {
          title: `${sp.icon || "✨"} ${sp.name}`,
          source: `✨ Prepared Spell${spSum?.schoolLabel ? ` • ${spSum.schoolLabel}` : (sp.school ? ` • ${sp.school}` : "")}`,
          badges: spBadges,
          desc: sp.desc || "Arcane spell."
        };
        bindAbilityInspect(b, spInspect);
        spRow.appendChild(b);
        if (isBonus) addToBonusTray(label, b.title, ok, () => combatSpell(sp.name), undefined, spInspect, spTgt, spKey);
      });
      if (combatSpells.length === 0) {
        spRow.innerHTML = `<span class="shrink-0 whitespace-nowrap text-[11px] text-stone-400/80 italic">No combat spells prepared (swap spells in Oakhaven).</span>`;
      }

      // 4. PREPARED MARTIAL ABILITIES TAB (#combat-martial-abilities — cooldown-gated & sorted Bonus-first!)
      const mabRow = document.getElementById("combat-martial-abilities");
      const combatAbilities = state.preparedAbilities
        .map(n => ABILITIES_LIST.find(a => a.name === n))
        .filter(ab => ab && ab.combat !== false)
        .sort((a, b) => {
          const ab = a.castingTime === "bonus" ? 0 : 1;
          const bb = b.castingTime === "bonus" ? 0 : 1;
          if (ab !== bb) return ab - bb;
          return a.name.localeCompare(b.name);
        });
      if (mabRow) {
        mabRow.innerHTML = "";
        combatAbilities.forEach(ab => {
          const cdMax = ab.cooldown || 3;
          const cdLeft = activeCombat.abilityCooldowns?.[ab.name] || 0;
          const onCd = cdLeft > 0;
          const isBonus = ab.castingTime === "bonus";
          const slotSpent = vttS ? (isBonus ? vttS.hero.bonusUsed : vttS.hero.actionUsed) : false;
          const ok = !onCd && !slotSpent;
          const abTgt = getTgt("ability", ab);
          const abSum = cVfx?.getAbilitySummary ? cVfx.getAbilitySummary(ab, { weapon: wpNow }) : null;
          const meleeOut = ok && isMeleeOut(abTgt);
          const abKey = `ability:${ab.name}`;
          const b = document.createElement("button");
          b.type = "button";
          const colorCls = isBonus
            ? "bg-amber-950/90 hover:bg-amber-900 border-amber-400/70 text-amber-200"
            : "bg-orange-950/90 hover:bg-orange-900 border-orange-500/60 text-orange-100";
          const disabledCls = "bg-stone-900/90 border-stone-800 text-stone-500 opacity-60 cursor-not-allowed";
          b.className = `shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold border ${ok ? colorCls : disabledCls} ${ok && meleeOut ? "opacity-65" : ""}`;
          b.disabled = !ok;
          const cdStatus = onCd ? `⏳ Cooldown: ${cdLeft}t left` : `CD ${cdMax}t`;
          b.title = `[${abSum ? `${abSum.targetLabel} • ${abSum.rangeLabel} • ${abSum.actionLabel} • ${cdStatus}` : `${isBonus ? "Bonus Action" : "Action"} • ${cdStatus}`}] ${ab.desc || ""}${meleeOut ? " (Move adjacent to enemy!)" : ""}`;
          const label = onCd
            ? `${ab.icon || "💥"} ${ab.name} (⏳ ${cdLeft}t)`
            : `${ab.icon || "💥"} ${ab.name} (${isBonus ? "⚡ " : ""}${cdMax}t CD)`;
          b.textContent = label;
          b.onclick = () => combatMartialAbility(ab.name);
          bindRangeHover(b, abTgt, abKey);
          const abBadges = abSum
            ? [abSum.targetLabel, abSum.rangeLabel, abSum.actionLabel, onCd ? `⏳ On Cooldown (${cdLeft}/${cdMax}t)` : `Ready • ${cdMax}t Cooldown`, ...abSum.formulaTags, ...abSum.effectTags]
            : [isBonus ? "⚡ Bonus Action" : "Action", abTgt.badge, onCd ? `⏳ ${cdLeft}t Cooldown` : `${cdMax}t Cooldown`];
          const abInspect = {
            title: `${ab.icon || "💥"} ${ab.name}`,
            source: `💥 Martial Ability • ${ab.archetype || "Combat Technique"}`,
            badges: abBadges,
            desc: ab.desc || "Cooldown-based martial ability."
          };
          bindAbilityInspect(b, abInspect);
          mabRow.appendChild(b);
          if (isBonus) addToBonusTray(label, b.title, ok, () => combatMartialAbility(ab.name), undefined, abInspect, abTgt, abKey);
        });
        if (combatAbilities.length === 0) {
          mabRow.innerHTML = `<span class="shrink-0 whitespace-nowrap text-[11px] text-stone-400/80 italic">No martial abilities prepared (learn &amp; prepare Combat Manuals in Oakhaven).</span>`;
        }
      }
      if (bonusRow && bonusCount === 0) {
        bonusRow.innerHTML = `<span class="shrink-0 whitespace-nowrap text-[11px] text-stone-400/80 italic">No Bonus Action spells, abilities, potions, or skills available.</span>`;
      }

      // Update category count badges & sync active tab visibility
      const setCnt = (id, n) => {
        const el = document.getElementById(id);
        if (el) el.textContent = n > 0 ? `(${n})` : "";
      };
      setCnt("combat-count-spells", combatSpells.length);
      setCnt("combat-count-abilities", combatAbilities.length);
      setCnt("combat-count-class", classAbCount);
      setCnt("combat-count-items", gearAbCount + (potCount > 0 ? 1 : 0) + (torchCount > 0 ? 1 : 0));
      setCnt("combat-count-bonus", bonusCount);
      applyCombatCategoryTab();

      document.getElementById("combat-log").innerHTML = activeCombat.log.map(l => `<div>${l}</div>`).join("");
      const latestLogEl = document.getElementById("combat-log-latest");
      if (latestLogEl) {
        const latest = activeCombat.log[0] || "Tap a blue tile to move or an enemy to strike.";
        latestLogEl.textContent = latest.replace(/<[^>]+>/g, "");
        latestLogEl.title = latestLogEl.textContent;
      }
      renderPartyBar();
    }

    let activeCombatTab = "combat";
    function applyCombatCategoryTab(tab = null) {
      if (tab) {
        activeCombatTab = tab;
        const tray = document.getElementById("combat-action-tray");
        if (tray) tray.scrollLeft = 0;
      }
      const map = {
        combat: "combat-tab-combat",
        spells: "combat-spells",
        abilities: "combat-martial-abilities",
        class: "combat-abilities",
        items: "combat-tab-items",
        bonus: "combat-tab-bonus"
      };
      Object.entries(map).forEach(([key, elId]) => {
        const el = document.getElementById(elId);
        if (el) el.classList.toggle("hidden", activeCombatTab !== key);
      });
      document.querySelectorAll(".combat-cat-tab").forEach(btn => {
        const isActive = btn.dataset.combatTab === activeCombatTab;
        btn.className = `combat-cat-tab shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-display font-bold border transition whitespace-nowrap ${
          isActive
            ? "bg-amber-900/90 border-amber-400/80 text-amber-100 shadow-sm"
            : "bg-stone-900/75 hover:bg-stone-800/90 border-stone-700/70 text-stone-300 hover:text-amber-200"
        }`;
        if (!btn._combatTabBound) {
          btn._combatTabBound = true;
          btn.addEventListener("click", () => applyCombatCategoryTab(btn.dataset.combatTab));
        }
      });
    }

    /* ------------------------------------------------------------
       10. CHARACTER SHEET SIDEBAR & LOG RENDERERS
       ------------------------------------------------------------ */
    function getCharSpeedFt(ch) {
      const raceStr = `${ch?.raceId || ""} ${ch?.raceName || ""} ${ch?.race || ""}`.toLowerCase();
      const clsStr = `${ch?.archId || ""} ${ch?.classId || ""} ${ch?.className || ""}`.toLowerCase();
      let spd = 30;
      if (/dwarf|gnome|halfling|kobold|derro/.test(raceStr)) spd = 25;
      if (/elf|centaur|tabaxi|catfolk|satyr/.test(raceStr)) spd = 35;
      if (/monk|barbarian|ranger/.test(clsStr)) spd += 5;
      if (hasSkill(ch, "Athletics")) spd += 5;
      if (ch) {
        const subP = getSubclassPassiveTotals(ch);
        spd += (subP.bonusSpeedFt || 0);
      }
      return spd;
    }

    function getCharWeaponRangeLabel(ch) {
      const wId = ch?.equipment?.weapon;
      const w = wId ? ITEMS_DB[wId] : null;
      const hay = `${w?.name || ""} ${w?.desc || ""}`.toLowerCase();
      if ((w?.rangeFt || 0) >= 25 || /bow|crossbow|sling|pistol|musket|rifle|blowgun|dart/.test(hay)) {
        return `${w?.rangeFt || 60} ft Ranged`;
      }
      if (/spear|halberd|pike|glaive|whip|trident|lance|polearm|staff/.test(hay)) {
        return "10 ft Reach";
      }
      return "5 ft Melee";
    }

    function renderSheet() {
      hideItemTooltip(true);
      if (!state) return;
      const _partyMod = window.OAKHAVEN?.Party;
      if (_partyMod) _partyMod.ensurePartyState(state, ITEMS_DB);

      let activeChar = state;
      if (sheetView.mode === "companion") {
        const comp = (state.party || []).find(c => c.id === sheetView.id);
        if (comp) activeChar = comp;
        else sheetView = { mode: "hero", id: null };
      } else if (sheetView.mode === "recruit") {
        const cand = (state.tavernAdventurers || []).find(c => c.id === sheetView.id);
        if (cand) activeChar = cand;
        else sheetView = { mode: "hero", id: null };
      }

      const isHero = sheetView.mode === "hero";
      const isRecruit = sheetView.mode === "recruit";
      const isCompanion = sheetView.mode === "companion";
      const d = isHero ? getDerived(state) : (_partyMod?.getCompanionDerived?.(activeChar, ITEMS_DB) || getDerived(activeChar));

      if (isHero) {
        if (state.hp > d.maxHp) state.hp = d.maxHp;
        if (state.mp > d.maxMp) state.mp = d.maxMp;
        if (state.currentLuck > d.maxLuck) state.currentLuck = d.maxLuck;
      }

      if (isHero && state.level > MAX_HERO_LEVEL) { state.level = MAX_HERO_LEVEL; state.xp = 0; }
      const curLevel = activeChar.level || 1;
      document.getElementById("hdr-completed-count").textContent = Object.keys(state.completedQuests).length;
      document.getElementById("sheet-name").textContent = activeChar.name;
      const racePart = activeChar.raceName ? `${activeChar.raceName} • ` : "";
      const subObj = getHeroSubclass(activeChar);
      const subLabel = subObj?.name || activeChar.subclassName || "";
      const subPart = subLabel ? ` (${subLabel})` : "";
      const hcTag = (isHero && state.hardcore) ? ` • 💀 ${getHardcoreTitle(curLevel, state.bossKills || 0)}` : "";
      document.getElementById("sheet-class").textContent = `${racePart}${activeChar.className}${subPart}${hcTag}`;

      const sht = document.getElementById("sheet-hero-token");
      if (sht) {
        if (isHero) {
          const tokPaths = getHeroTokenPaths(state);
          setImgWithFallback(sht, tokPaths.primarySrc, tokPaths.fallbackSrc);
        } else {
          const tok = _partyMod?.getCompanionTokenPaths ? _partyMod.getCompanionTokenPaths(activeChar) : { primarySrc: activeChar.portraitSrc, fallbackSrc: activeChar.fallbackSrc };
          setImgWithFallback(sht, activeChar.portraitSrc || tok.primarySrc, activeChar.fallbackSrc || tok.fallbackSrc);
        }
      }

      document.getElementById("sheet-level").textContent = curLevel;
      const goldBadge = document.getElementById("sheet-gold-badge");
      if (goldBadge) {
        if (isHero) {
          goldBadge.title = "Hero's Carried Gold";
          goldBadge.innerHTML = `🪙 <span id="sheet-gold">${state.gold}</span> GP`;
        } else if (isRecruit) {
          goldBadge.title = "Sign-On Contract Fee";
          goldBadge.innerHTML = `🪙 <span id="sheet-gold">${activeChar.hireCost}</span> GP`;
        } else {
          goldBadge.title = "Companion's personal gold purse (earned from quests & your pay — never draws from your Vault)";
          goldBadge.innerHTML = `🪙 <span id="sheet-gold">${activeChar.gold ?? 0}</span> GP`;
        }
      }

      const curHp = activeChar.hp ?? d.maxHp;
      const curMp = activeChar.mp ?? d.maxMp;
      document.getElementById("sheet-hp-text").textContent = `${curHp} / ${d.maxHp}`;
      document.getElementById("sheet-hp-bar").style.width = `${Math.max(0, Math.min(100, Math.round((curHp/d.maxHp)*100)))}%`;
      document.getElementById("sheet-mp-text").textContent = `${curMp} / ${d.maxMp}`;
      document.getElementById("sheet-mp-bar").style.width = `${Math.max(0, Math.min(100, Math.round((curMp/d.maxMp)*100)))}%`;
      if (curLevel >= MAX_HERO_LEVEL) {
        document.getElementById("sheet-xp-text").textContent = "MAX LEVEL";
        document.getElementById("sheet-xp-bar").style.width = "100%";
      } else {
        const xpNeed = curLevel * 100;
        const curXp = activeChar.xp || 0;
        document.getElementById("sheet-xp-text").textContent = `${curXp} / ${xpNeed}`;
        document.getElementById("sheet-xp-bar").style.width = `${Math.min(100, Math.round((curXp/xpNeed)*100))}%`;
      }

      const acEl = document.getElementById("sheet-ac");
      const atkEl = document.getElementById("sheet-atk");
      const initEl = document.getElementById("sheet-init");
      const luckEl = document.getElementById("sheet-luck");
      acEl.textContent = d.ac;
      atkEl.textContent = `+${d.atk}`;
      const initMod = Math.floor((d.s.agility || 0) / 5) + (hasSkill(activeChar, "Stealth") ? 2 : 0) + (hasSkill(activeChar, "Perception") ? 1 : 0);
      if (initEl) initEl.textContent = `+${initMod}`;
      luckEl.textContent = isHero ? `${state.currentLuck}/${d.maxLuck}` : `${d.s.luck}/${d.s.luck}`;
      if (acEl.parentElement) acEl.parentElement.title = `Armor Class = 7 base + ${Math.floor((d.s.agility || 0) / 2)} (Agility/2) + Gear/Race/Subclass/Tinkering`;
      if (atkEl.parentElement) atkEl.parentElement.title = `Attack Bonus = max(Might, Agility) (${Math.max(d.s.might || 0, d.s.agility || 0)}) + Gear/Race/Subclass/Perception`;
      if (initEl?.parentElement) initEl.parentElement.title = `Initiative = d20 + floor(Agility/5) + Skill bonuses (+${initMod})`;
      if (luckEl.parentElement) luckEl.parentElement.title = `Current / Max Luck pool (determines Test Your Luck odds & Luck checks)`;

      const retireBanner = document.getElementById("sheet-retire-banner");
      if (retireBanner) {
        retireBanner.classList.toggle("hidden", !isHero || !state.hardcore || curLevel < MAX_HERO_LEVEL);
      }

      const ptsBanner = document.getElementById("stat-points-banner");
      ptsBanner.classList.toggle("hidden", !isHero || state.unspentStatPts <= 0);
      document.getElementById("unspent-pts").textContent = state.unspentStatPts;

      const sRow = document.getElementById("sheet-stats-row");
      sRow.innerHTML = "";
      [
        ["might",   "Might",   "text-rose-300",    "Boosts Max HP (+2/pt), Melee Attack, and Might/Athletics checks"],
        ["agility", "Agility", "text-emerald-300", "Boosts AC (+1 per 2), Initiative (+1 per 5), Ranged/Finesse Attack, and Agility/Stealth/Lockpicking checks"],
        ["arcana",  "Arcana",  "text-sky-300",     "Boosts Max MP (+2/pt), arcane Spell DMG, and Arcana/Lore checks"],
        ["spirit",  "Spirit",  "text-amber-300",   "Boosts Healing/Divine magic and Spirit/Perception/Persuasion/Survival/Herbalism checks"],
        ["luck",    "Luck",    "text-purple-300",  "Sets Max Luck pool, Test Your Luck odds, and Luck checks"]
      ].forEach(([k, lbl, col, desc]) => {
        const baseVal = activeChar.baseStats?.[k] ?? d.s[k];
        const bonusVal = (d.s[k] || 0) - baseVal;
        const subText = bonusVal > 0
          ? `<div class="text-[9px] font-mono text-emerald-300/90 leading-none mt-0.5">${baseVal}+${bonusVal}</div>`
          : (bonusVal < 0
            ? `<div class="text-[9px] font-mono text-rose-300/90 leading-none mt-0.5">${baseVal}${bonusVal}</div>`
            : `<div class="text-[9px] font-mono text-stone-500 leading-none mt-0.5">Base ${baseVal}</div>`);
        const box = document.createElement("div");
        box.className = "px-1 py-1.5 rounded-lg bg-stone-950 border border-stone-800";
        box.title = desc;
        box.innerHTML = `<div class="text-[9px] tracking-tight text-stone-400 font-semibold truncate">${lbl}</div>
          <div class="font-display text-sm font-bold ${col} leading-tight">${d.s[k]}</div>
          ${subText}
          ${isHero && state.unspentStatPts>0 ? `<button class="mt-1 w-full rounded bg-emerald-800 hover:bg-emerald-700 text-[10px] font-bold text-white">+</button>` : ""}`;
        const plus = box.querySelector("button");
        if (plus) plus.onclick = () => {
          state.baseStats[k]++;
          if (k === "luck") state.currentLuck++;
          state.unspentStatPts--;
          toast(`Increased ${lbl} by +1!`, "good");
          renderSheet();
        };
        sRow.appendChild(box);
      });

      // Hidden & Passive Stats Summary
      const passives = getSubclassPassiveTotals(activeChar);
      const hiddenEl = document.getElementById("sheet-hidden-stats");
      if (hiddenEl) {
        const speedFt = getCharSpeedFt(activeChar);
        const critRange = passives.critRange || 12;
        const rangeLbl = getCharWeaponRangeLabel(activeChar);
        const tripLeft = isRecruit ? SKILL_CHECKS_PER_TRIP : getActorTripChecksRemaining(isHero ? "hero" : activeChar.id);
        const mpRegenTotal = (passives.mpRegen || 0) + (isSpellcasterClass(activeChar) ? 1 : 0);

        const bonusChips = [];
        const addChip = (lbl, cls, tip = "") => bonusChips.push(`<span ${tip ? `title="${tip}"` : ""} class="px-1.5 py-0.5 rounded border text-[9px] font-semibold ${cls}">${lbl}</span>`);

        if (passives.dmgReduce > 0)     addChip(`🛡️ -${passives.dmgReduce} DMG Taken`, "bg-sky-950/75 border-sky-600/50 text-sky-200");
        if (passives.lifesteal > 0)     addChip(`🩸 +${passives.lifesteal} Drain/Hit`, "bg-rose-950/75 border-rose-600/50 text-rose-200");
        if (passives.thornsDmg > 0)     addChip(`🌵 ${passives.thornsDmg} Thorns`, "bg-amber-950/75 border-amber-600/50 text-amber-200");
        if (passives.spellDmgBonus > 0) addChip(`✨ +${passives.spellDmgBonus} Spell DMG`, "bg-indigo-950/75 border-indigo-500/50 text-indigo-200");
        if (passives.spellCostReduce > 0) addChip(`🔷 -${passives.spellCostReduce} Spell MP`, "bg-cyan-950/75 border-cyan-600/50 text-cyan-200");
        if (passives.healBonus > 0)     addChip(`💚 +${passives.healBonus} Heal Power`, "bg-emerald-950/75 border-emerald-600/50 text-emerald-200");
        if (mpRegenTotal > 0)           addChip(`🔷 +${mpRegenTotal} MP/Turn`, "bg-sky-950/75 border-sky-500/50 text-sky-200");
        if (passives.hpRegen > 0)       addChip(`❤️ +${passives.hpRegen} HP/Turn`, "bg-rose-950/75 border-rose-500/50 text-rose-200");
        if (passives.bossDmgBonus > 0)  addChip(`💀 +${passives.bossDmgBonus} vs Bosses`, "bg-purple-950/75 border-purple-500/50 text-purple-200");
        if (passives.undeadDmgBonus > 0)addChip(`☀️ +${passives.undeadDmgBonus} vs Undead`, "bg-amber-950/75 border-amber-500/50 text-amber-200");
        if (passives.bombDmgBonus > 0)  addChip(`💣 +${passives.bombDmgBonus} Bomb DMG`, "bg-orange-950/75 border-orange-500/50 text-orange-200");
        if (passives.goldFindPct > 0)   addChip(`🪙 +${passives.goldFindPct}% Gold Find`, "bg-amber-950/75 border-amber-500/50 text-amber-200");

        Object.entries(passives.skillBonuses || {}).forEach(([sk, val]) => {
          if (val) addChip(`🎲 +${val} ${sk}`, "bg-teal-950/75 border-teal-500/50 text-teal-200", `Gear/Relic Skill Check Bonus`);
        });

        if (isHero && state.blessing) {
          addChip(state.blessing === "ac" ? "☀️ Blessing +1 AC" : "🍀 Blessing +1 Luck", "bg-amber-950/80 border-amber-400/60 text-amber-200");
        }
        if (isHero && state.innBuff) {
          const bLbl = state.innBuff.charAt(0).toUpperCase() + state.innBuff.slice(1);
          addChip(`🛏️ Rested +1 ${bLbl}`, "bg-emerald-950/80 border-emerald-500/60 text-emerald-200");
        }

        hiddenEl.innerHTML = `
          <div class="flex items-center justify-between gap-1.5 flex-wrap text-[10px]">
            <span class="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700/80 text-stone-200 font-semibold" title="VTT Tactical Movement Speed">⚡ Speed ${speedFt}ft</span>
            <span class="px-1.5 py-0.5 rounded border font-semibold ${critRange < 12 ? "bg-amber-950/80 border-amber-500/60 text-amber-200" : "bg-stone-900 border-stone-700/80 text-stone-300"}" title="2d6 Critical Hit Threshold">🎯 Crit ${critRange}+</span>
            <span class="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700/80 text-stone-200 font-semibold" title="Equipped Weapon Attack Reach / Range">⚔️ ${rangeLbl}</span>
            <span class="px-1.5 py-0.5 rounded border font-semibold ${tripLeft >= 2 ? "bg-emerald-950/70 border-emerald-600/50 text-emerald-200" : (tripLeft === 1 ? "bg-amber-950/70 border-amber-500/50 text-amber-200" : "bg-rose-950/70 border-rose-600/50 text-rose-200")}" title="Skill Checks remaining per trip away from Oakhaven">🎲 Checks ${tripLeft}/${SKILL_CHECKS_PER_TRIP}</span>
          </div>
          ${bonusChips.length
            ? `<div class="flex flex-wrap gap-1 pt-1 border-t border-stone-800/80">${bonusChips.join("")}</div>`
            : `<div class="text-[10px] text-stone-500 italic">No active gear/trait passive bonuses yet — equip enchanted gear to stack bonuses here.</div>`
          }
        `;
      }

      document.querySelectorAll(".sheet-tab-btn").forEach(b => {
        if (b.dataset.tab === "gear") b.textContent = isRecruit ? "Gear" : "Gear & Pack";
        else if (b.dataset.tab === "magic") b.textContent = "Skills/Magic";
        else if (b.dataset.tab === "quests") b.textContent = isHero ? "Vault/Quests" : (isRecruit ? "Contract" : "Party");
      });

      // Equipment 5 slots (Identical for Hero, Companion, and Recruit)
      const eqEl = document.getElementById("equipment-slots");
      eqEl.innerHTML = "";
      const slotFallbackIcons = { weapon: "⚔️", armor: "🛡️", offhand: "🔰", accessory: "💍", cloak: "🧥" };
      [["weapon","Weapon"],["armor","Armor"],["offhand","Off-Hand"],["accessory","Ring/Amulet"],["cloak","Cloak/Boots"]].forEach(([k,lbl]) => {
        const itemId = activeChar.equipment?.[k];
        const it = itemId ? ITEMS_DB[itemId] : null;
        const imgSrc = (itemId && window.OAKHAVEN_ITEM_IMAGES && window.OAKHAVEN_ITEM_IMAGES[itemId]) || "";
        const fallbackIcon = (it && it.icon) || slotFallbackIcons[k] || "🎒";
        const pills = it && typeof collectItemStatPills === "function" ? collectItemStatPills(it) : [];
        const rarityHtml = it && typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(it.rarity || "common") : "";
        const statHtml = pills.length
          ? `<div class="flex flex-wrap gap-1 mt-0.5">${pills.map(p => `<span class="text-[9px] px-1.5 py-0.5 rounded border ${p.cls}">${p.lbl}</span>`).join("")}</div>`
          : `<span class="text-[10px] text-stone-500 block">Click to inspect</span>`;
        const canUnequip = !!it && (isHero || isCompanion);
        const r = document.createElement("div");
        r.className = `flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-stone-950 border border-stone-800 ${it ? "hover:border-amber-500/60 transition" : ""} text-xs`;
        r.innerHTML = `
          <div ${it ? `data-inspect-slot="${k}"` : ""} class="flex items-center gap-2.5 min-w-0 flex-1 ${it ? "cursor-pointer" : ""}">
            <div class="w-9 h-9 rounded-lg bg-stone-900 border ${it ? "border-amber-700/45" : "border-stone-800"} flex items-center justify-center shrink-0 overflow-hidden">
              ${it && imgSrc
                ? `<img src="${imgSrc}" alt="${it.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.classList.remove('hidden');" /><span class="hidden text-base">${fallbackIcon}</span>`
                : `<span class="text-base ${it ? "" : "opacity-35"}">${fallbackIcon}</span>`}
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[9px] uppercase tracking-wider text-stone-500 font-bold">${lbl}</span>
                ${rarityHtml}
              </div>
              <div class="${it ? "text-amber-200 font-semibold" : "text-stone-600 italic"} truncate leading-tight">${it ? it.name : "Empty"}</div>
              ${it ? statHtml : ""}
            </div>
          </div>
          ${canUnequip ? `<button type="button" class="px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-[10px] text-stone-300 shrink-0">Unequip</button>` : ""}`;
        const u = r.querySelector("button");
        if (u) u.onclick = (e) => {
          e.stopPropagation();
          hideItemTooltip(true);
          if (isHero) {
            if (!addToPack(state.equipment[k], 1, { silent: true })) return;
            state.equipment[k] = null;
            renderSheet();
          } else if (isCompanion) {
            let moved = false;
            if (state.backpack.length < 12) { state.backpack.push(itemId); moved = true; }
            else if (state.sharedPouch.length < (_partyMod?.SHARED_POUCH_SLOTS || 5)) { state.sharedPouch.push(itemId); moved = true; }
            if (!moved) return toast("Both your Backpack and Shared Pouch are full!", "bad");
            activeChar.equipment[k] = null;
            const nd = _partyMod?.getCompanionDerived?.(activeChar, ITEMS_DB);
            if (nd) {
              activeChar.hp = Math.min(nd.maxHp, activeChar.hp);
              activeChar.mp = Math.min(nd.maxMp, activeChar.mp);
            }
            sfx("click");
            toast(`Took ${it.name} from ${activeChar.name}.`, "info");
            getPartyUiContext().onPartyChanged?.();
          }
        };
        const inspectEl = r.querySelector("[data-inspect-slot]");
        if (it && inspectEl) bindItemTooltip(inspectEl, itemId, { slotLabel: `Equipped (${lbl})` });
        eqEl.appendChild(r);
      });

      const invWrap = document.getElementById("sheet-hero-inventory-wrap");
      if (invWrap) invWrap.classList.toggle("hidden", !isHero);
      const npcInvWrap = document.getElementById("sheet-npc-inventory-wrap");
      if (npcInvWrap) {
        npcInvWrap.classList.toggle("hidden", !isCompanion);
        if (isCompanion) {
          const cInv = Array.isArray(activeChar.inventory) ? activeChar.inventory : [];
          const maxInvSlots = _partyMod?.COMPANION_INV_SLOTS || 20;
          const cntEl = document.getElementById("npc-inventory-count");
          const hintEl = document.getElementById("npc-inventory-hint");
          const gridEl = document.getElementById("npc-inventory-grid");
          if (cntEl) cntEl.textContent = `${cInv.length} / ${maxInvSlots} Slots`;
          if (hintEl) {
            const cBuild = _partyMod?.resolveCompanionBuild?.(activeChar);
            hintEl.innerHTML = `${cBuild ? `<span class="text-emerald-300 font-semibold">${cBuild.icon} ${cBuild.name}:</span> ` : ""}Auto-equips upgrades fitting their build &amp; stows swapped gear here. Sells spares in the Market and shares materials in the Vault.`;
          }
          if (gridEl) {
            gridEl.innerHTML = "";
            if (!cInv.length) {
              gridEl.innerHTML = `<div class="text-xs text-stone-500 italic p-2 text-center">Personal pack is empty.</div>`;
            } else {
              cInv.forEach(entry => {
                const cid = getEntryId(entry);
                const cqty = getEntryQty(entry);
                const cit = ITEMS_DB[cid];
                if (!cit) return;
                const rBadge = typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(cit.rarity) : "";
                const qBadge = cqty > 1 ? `<span class="px-1.5 py-0.5 rounded bg-amber-900/80 border border-amber-500/60 text-[10px] font-bold text-amber-200">x${cqty}</span>` : "";
                const cPills = ["weapon", "armor", "offhand", "accessory", "cloak"].includes(cit.type) && typeof collectItemStatPills === "function"
                  ? collectItemStatPills(cit)
                  : [];
                const subHtml = cPills.length
                  ? `<div class="flex flex-wrap gap-1 mt-0.5">${cPills.map(p => `<span class="text-[9px] px-1.5 py-0.5 rounded border ${p.cls}">${p.lbl}</span>`).join("")}</div>`
                  : `<div class="text-[10px] text-stone-400 truncate">${cit.desc || ""}</div>`;
                const row = document.createElement("div");
                row.className = "flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-800 hover:border-amber-500/60 cursor-pointer text-xs transition";
                row.innerHTML = `<div class="flex items-center gap-2 min-w-0 flex-1">${renderItemThumbHtml(cit, "w-7 h-7", "text-sm")}<div class="min-w-0 flex-1"><div class="flex items-center gap-1.5 flex-wrap"><span data-item-name class="text-stone-100 font-semibold truncate">${cit.name}</span>${qBadge}${rBadge}</div>${subHtml}</div></div>
                  <span class="text-amber-400/80 text-[10px] shrink-0">${(cit.value || 0) * cqty} GP</span>`;
                bindItemTooltip(row, cid, { qty: cqty, slotLabel: `${activeChar.name}'s Personal Pack` });
                gridEl.appendChild(row);
              });
            }
          }
        }
      }
      if (isHero) {
      // Backpack 12 slots
      document.getElementById("backpack-count").textContent = `${state.backpack.length} / 12 Slots`;
      const bpEl = document.getElementById("backpack-grid");
      bpEl.innerHTML = "";
      if (!state.backpack.length) bpEl.innerHTML = `<div class="text-xs text-stone-500 italic p-2 text-center">Backpack empty.</div>`;
      else state.backpack.forEach((entry, i) => {
        const id = getEntryId(entry);
        const qty = getEntryQty(entry);
        const it = ITEMS_DB[id];
        if (!it) return;
        const equippable = ["weapon","armor","offhand","accessory","cloak"].includes(it.type);
        const usable = it.type === "consumable";
        const isSchematic = it.type === "schematic";
        const isSpellScroll = it.type === "spell_scroll";
        const isAbilityManual = it.type === "ability_manual";
        const inTown = state.mode === "town";
        const pouchAllowed = window.OAKHAVEN?.Party?.canPlaceInSharedPouch?.(id, ITEMS_DB);
        const rarityBadge = typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(it.rarity) : "";
        const qtyBadge = qty > 1 ? `<span class="px-1.5 py-0.5 rounded bg-amber-900/80 border border-amber-500/60 text-[10px] font-bold text-amber-200">x${qty}</span>` : "";

        const r = document.createElement("div");
        r.className = "flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-xs cursor-grab active:cursor-grabbing transition";
        r.innerHTML = `<div class="min-w-0">
            <div class="flex items-center gap-1.5">
              <span data-item-name class="text-stone-100 font-semibold truncate">${it.name}</span>
              ${qtyBadge}
              <span class="text-amber-400/80 text-[10px]">(${it.value * qty}g)</span>
              ${rarityBadge}
            </div>
            <div class="text-[10px] text-stone-400 truncate">${it.desc}</div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            ${equippable?`<button data-act="eq" class="px-1.5 py-0.5 rounded bg-amber-900/70 hover:bg-amber-800 text-[10px] text-amber-100">Eq</button>`:""}
            ${usable?`<button data-act="use" class="px-1.5 py-0.5 rounded bg-emerald-900/70 hover:bg-emerald-800 text-[10px] text-emerald-100">Use</button>`:""}
            ${isSchematic?`<button data-act="learn" class="px-1.5 py-0.5 rounded bg-purple-900/80 hover:bg-purple-800 text-[10px] text-purple-100 font-bold">📜 Learn</button>`:""}
            ${isSpellScroll?`<button data-act="learn_spell" class="px-1.5 py-0.5 rounded bg-sky-900/80 hover:bg-sky-800 text-[10px] text-sky-100 font-bold">✨ Learn</button>`:""}
            ${isAbilityManual?`<button data-act="learn_ability" class="px-1.5 py-0.5 rounded bg-orange-900/80 hover:bg-orange-800 text-[10px] text-orange-100 font-bold">📕 Learn</button>`:""}
            ${pouchAllowed?`<button data-act="pouch" class="px-1.5 py-0.5 rounded bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-600/50 text-[10px] text-emerald-200" title="Place in Shared 5-Slot Party Pouch">Pouch</button>`:""}
            ${inTown?`<button data-act="stash" class="px-1.5 py-0.5 rounded bg-sky-900/70 hover:bg-sky-800 text-[10px] text-sky-100" title="Deposit to Stash">Vault</button>`:""}
            <button data-act="drop" class="px-1.5 py-0.5 rounded bg-stone-800 hover:bg-red-900 text-[10px] text-stone-400">✕</button>
          </div>`;

        attachStackInteractions(r, "backpack", i);
        bindItemTooltip(r.querySelector("[data-item-name]"), id, { qty, slotLabel: "Backpack" });
        window.OAKHAVEN?.Party?.bindLongPressDrag?.(r, { container: "backpack", index: i, itemId: id, itemName: it.name, icon: "", ctx: getPartyUiContext() });

        r.querySelectorAll("button").forEach(b => b.onclick = () => {
          const act = b.dataset.act;
          if (act === "eq") {
            const prev = state.equipment[it.type];
            state.equipment[it.type] = id;
            state.backpack.splice(i, 1);
            if (prev) state.backpack.push(prev);
            sfx("equip");
            toast(`Equipped ${it.name}!`, "gold");
          } else if (act === "use") {
            if (id === "torch") {
              if (activeCombat) {
                combatItem("torch");
                return;
              }
              if (state.mode !== "adventure" || !state.activeAdv) {
                toast("Save your Pitch Torch for a dungeon! Light it during a quest for +2 to all Skill Checks, or hurl it in combat.", "info");
                return;
              }
              if (state.activeAdv.torchLit) {
                toast("Your Pitch Torch is already lit (+2 to all Skill Checks this quest)!", "info");
                return;
              }
              consumeOneFromSlot("backpack", i);
              const curD = getDerived(state);
              state.activeAdv.torchLit = true;
              state.hp = Math.min(curD.maxHp, state.hp + 4);
              sfx("heal");
              toast("🔥 Lit Pitch Torch! +2 to ALL Skill Checks for this quest (+4 HP warmth)!", "gold");
              addLog("Lit a Pitch Torch (+2 to all Skill Checks for this quest, +4 HP warmth).", "gold");
              renderAdvPage();
              renderSheet();
              return;
            }
            consumeOneFromSlot("backpack", i);
            const curD = getDerived(state);
            if (it.healHp) state.hp = Math.min(curD.maxHp, state.hp + it.healHp);
            if (it.healMp) state.mp = Math.min(curD.maxMp, state.mp + it.healMp);
            sfx("potion");
            toast(`Used ${it.name}!`, "good");
          } else if (act === "learn") {
            if (!Array.isArray(state.unlockedRecipes)) state.unlockedRecipes = [];
            if (state.unlockedRecipes.includes(it.unlocksRecipe)) {
              toast("You already know this recipe! Sell the extra schematic in Town.", "info");
              return;
            }
            state.unlockedRecipes.push(it.unlocksRecipe);
            state.backpack.splice(i, 1);
            persistVaultChange();
            const targetName = ITEMS_DB[it.unlocksRecipe]?.name || it.name;
            sfx("scroll");
            toast(`📜 Unlocked Account-Wide Forge Recipe: ${targetName}!`, "gold");
            addLog(`Learned Forge Schematic (Shared Account-Wide): ${targetName}!`, "gold");
            if (currentDistrict === "forge" && buildingModalOpen) renderTown();
          } else if (act === "learn_spell") {
            ensureHeroProgressionState(state);
            const spellName = it.unlocksSpell;
            if (!spellName) return;
            if (state.spells.includes(spellName)) {
              toast("You already know this spell! Sell the extra scroll in Town.", "info");
              return;
            }
            state.spells.push(spellName);
            if (state.preparedSpells.length < MAX_PREPARED_SPELLS) {
              state.preparedSpells.push(spellName);
            }
            consumeOneFromSlot("backpack", i);
            sfx("scroll");
            toast(`✨ Learned Spell from Scroll: ${spellName}!`, "info");
            addLog(`Learned Spell from Scroll: ${spellName}!`, "gold");
            if (currentDistrict === "guild" && buildingModalOpen) renderTown();
          } else if (act === "learn_ability") {
            ensureHeroProgressionState(state);
            const abName = it.unlocksAbility;
            if (!abName) return;
            if (state.abilities.includes(abName)) {
              toast("You already know this ability! Sell the extra manual in Town.", "info");
              return;
            }
            state.abilities.push(abName);
            if (state.preparedAbilities.length < MAX_PREPARED_ABILITIES) {
              state.preparedAbilities.push(abName);
            }
            consumeOneFromSlot("backpack", i);
            sfx("scroll");
            toast(`💥 Mastered Ability from Manual: ${abName}!`, "good");
            addLog(`Mastered Ability from Combat Manual: ${abName}!`, "gold");
            if (currentDistrict === "guild" && buildingModalOpen) renderTown();
          } else if (act === "pouch") {
            const added = window.OAKHAVEN?.Party?.addToSharedPouch?.(state, id, qty, ITEMS_DB, isStackableMaterial, MAX_MAT_STACK) || 0;
            if (added <= 0) return toast("Shared Party Pouch is full (5 / 5 slots)!", "bad");
            if (added >= qty) state.backpack.splice(i, 1);
            else state.backpack[i] = { id, qty: qty - added };
            sfx("click");
            toast(`Moved ${added}x ${it.name} → Shared Party Pouch`, "good");
          } else if (act === "stash") {
            const res = addItemToVaultSmart(id, qty);
            if (res.added <= 0) return toast(`Vault is full (${state.vaultCapacity || 20} slots)!`, "bad");
            if (res.added >= qty) state.backpack.splice(i, 1);
            else state.backpack[i] = { id, qty: qty - res.added };
            persistVaultChange();
            const destNames = res.destinations.map(d => d.name).join(" + ");
            toast(`Stored ${res.added}x ${it.name} → ${destNames}`, "info");
            if (currentDistrict === "stash") renderTown();
          } else if (act === "drop") {
            state.backpack.splice(i, 1);
          }
          renderSheet();
        });
        bpEl.appendChild(r);
      });

      // Shared Party Pouch (5 Slots)
      const PartyMod = window.OAKHAVEN?.Party;
      if (PartyMod) PartyMod.ensurePartyState(state, ITEMS_DB);
      const pouchArr = Array.isArray(state.sharedPouch) ? state.sharedPouch : [];
      const pouchCnt = document.getElementById("shared-pouch-count");
      const pouchEl = document.getElementById("shared-pouch-grid");
      if (pouchCnt) pouchCnt.textContent = `${pouchArr.length} / ${PartyMod?.SHARED_POUCH_SLOTS || 5} Slots`;
      if (pouchEl) {
        pouchEl.innerHTML = "";
        if (!pouchArr.length) {
          pouchEl.innerHTML = `<div class="text-xs text-stone-500 italic p-2 text-center">Shared Party Pouch empty (5 slots).</div>`;
        } else {
          pouchArr.forEach((entry, pIdx) => {
            const pid = getEntryId(entry);
            const pqty = getEntryQty(entry);
            const pit = ITEMS_DB[pid];
            if (!pit) return;
            const prBadge = typeof getRarityBadgeHtml === "function" ? getRarityBadgeHtml(pit.rarity) : "";
            const pqBadge = pqty > 1 ? `<span class="px-1.5 py-0.5 rounded bg-emerald-900/80 border border-emerald-500/60 text-[10px] font-bold text-emerald-200">x${pqty}</span>` : "";
            const pr = document.createElement("div");
            pr.className = "flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-950 border border-emerald-800/45 text-xs cursor-grab active:cursor-grabbing transition";
            pr.setAttribute("draggable", "true");
            pr.title = "Companions auto-use in battle • Drag directly onto a Party Portrait to use/equip now";
            pr.innerHTML = `<div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span data-item-name class="text-emerald-100 font-semibold truncate">${pit.name}</span>
                  ${pqBadge}
                  <span class="text-amber-400/80 text-[10px]">(${pit.value * pqty}g)</span>
                  ${prBadge}
                </div>
                <div class="text-[10px] text-stone-400 truncate">${pit.desc}</div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button data-act="to_bag" class="px-1.5 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-[10px] text-stone-200" title="Move back to Personal Backpack">→ Bag</button>
                <button data-act="drop_pouch" class="px-1.5 py-0.5 rounded bg-stone-800 hover:bg-red-900 text-[10px] text-stone-400">✕</button>
              </div>`;
            pr.addEventListener("dragstart", (e) => {
              dragStackInfo = { container: "sharedPouch", index: pIdx };
              if (e.dataTransfer) {
                e.dataTransfer.effectAllowed = "move";
                try { e.dataTransfer.setData("text/plain", `sharedPouch:${pIdx}`); } catch (_) {}
              }
              pr.classList.add("opacity-50");
              document.querySelectorAll("[data-party-drop]").forEach(p => p.classList.add("party-drop-ready"));
            });
            pr.addEventListener("dragend", () => {
              dragStackInfo = null;
              pr.classList.remove("opacity-50");
              document.querySelectorAll("[data-party-drop]").forEach(p => p.classList.remove("party-drop-ready", "party-drop-hover"));
            });
            bindItemTooltip(pr.querySelector("[data-item-name]"), pid, { qty: pqty, slotLabel: "Shared Party Pouch" });
            PartyMod?.bindLongPressDrag?.(pr, { container: "sharedPouch", index: pIdx, itemId: pid, itemName: pit.name, icon: "", ctx: getPartyUiContext() });
            pr.querySelectorAll("button").forEach(b => b.onclick = () => {
              if (b.dataset.act === "to_bag") {
                if (!addToPack(pid, pqty)) return;
                state.sharedPouch.splice(pIdx, 1);
                sfx("click");
                toast(`Moved ${pqty}x ${pit.name} → Backpack`, "info");
              } else if (b.dataset.act === "drop_pouch") {
                state.sharedPouch.splice(pIdx, 1);
              }
              renderSheet();
            });
            pouchEl.appendChild(pr);
          });
        }
      }

      }

      // 1. Class Signature Ability (1/Quest) + Spellcaster Passive
      const classAbEl = document.getElementById("sheet-class-ability");
      const classAb = getHeroClassAbility(activeChar);
      if (classAbEl) {
        classAbEl.innerHTML = "";
        if (classAb) {
          const usedThisQuest = isHero && state.mode === "adventure" && !!state.activeAdv?.classAbilityUsed;
          const statusLbl = isHero ? (usedThisQuest ? "Used (1/Quest)" : "Ready (1/Quest)") : (classAb.passive ? "Passive" : "Signature");
          const sigCard = document.createElement("div");
          sigCard.className = `p-2 rounded-lg border text-xs ${usedThisQuest ? "bg-stone-950 border-stone-800 opacity-65" : "bg-amber-950/35 border-amber-500/60"}`;
          sigCard.innerHTML = `
            <div class="flex items-center justify-between gap-1.5">
              <span class="font-bold ${usedThisQuest ? "text-stone-400" : "text-amber-300"}">${classAb.icon || "⭐"} ${classAb.name}</span>
              <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shrink-0 ${usedThisQuest ? "bg-stone-800 text-stone-400" : "bg-amber-900/80 text-amber-200"}">${statusLbl}</span>
            </div>
            <div class="text-[10px] text-stone-300 mt-0.5">${classAb.desc}</div>`;
          classAbEl.appendChild(sigCard);
        }
        if (isSpellcasterClass(activeChar)) {
          const regenCard = document.createElement("div");
          regenCard.className = "p-2 rounded-lg border text-xs bg-sky-950/35 border-sky-500/50";
          regenCard.innerHTML = `
            <div class="flex items-center justify-between gap-1.5">
              <span class="font-bold text-sky-300">🔷 Arcane Flow (Spellcaster Passive)</span>
              <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shrink-0 bg-sky-900/80 text-sky-200">Passive</span>
            </div>
            <div class="text-[10px] text-stone-300 mt-0.5">Regenerate +1 MP every turn in combat and +1 MP for every choice made during an adventure.</div>`;
          classAbEl.appendChild(regenCard);
        }
        if (!classAbEl.children.length) {
          classAbEl.innerHTML = `<div class="text-xs text-stone-500 italic">No class signature ability active.</div>`;
        }
      }

      // 2. Racial Heritage & Traits
      const raceEl = document.getElementById("sheet-racial-traits");
      if (raceEl) {
        raceEl.innerHTML = "";
        const race = RACES.find(r => r.id === activeChar.raceId || r.name === activeChar.raceName);
        if (!race) {
          raceEl.innerHTML = `<div class="text-xs text-stone-500 italic">No racial traits recorded.</div>`;
        } else {
          const bonusBits = [];
          if (race.statBonuses) {
            Object.entries(race.statBonuses).forEach(([k, v]) => {
              if (v) bonusBits.push(`${v > 0 ? "+" : ""}${v} ${k.charAt(0).toUpperCase() + k.slice(1)}`);
            });
          }
          if (race.bonusHp) bonusBits.push(`+${race.bonusHp} HP`);
          if (race.bonusMp) bonusBits.push(`+${race.bonusMp} MP`);
          if (race.bonusAc) bonusBits.push(`+${race.bonusAc} AC`);
          if (race.bonusAtk) bonusBits.push(`+${race.bonusAtk} ATK`);
          const rp = race.passives || {};
          if (rp.dmgReduce) bonusBits.push(`-${rp.dmgReduce} DMG Taken`);
          if (rp.hpRegen) bonusBits.push(`+${rp.hpRegen} HP/t Regen`);
          if (rp.mpRegen) bonusBits.push(`+${rp.mpRegen} MP/t Regen`);
          if (rp.lifesteal) bonusBits.push(`+${rp.lifesteal} Drain/Hit`);
          if (rp.thornsDmg) bonusBits.push(`${rp.thornsDmg} Thorns`);
          if (rp.critRange && rp.critRange < 12) bonusBits.push(`Crit ${rp.critRange}+`);
          if (rp.bonusSpeedFt) bonusBits.push(`+${rp.bonusSpeedFt}ft Speed`);
          if (rp.spellDmgBonus) bonusBits.push(`+${rp.spellDmgBonus} Spell DMG`);
          if (rp.healBonus) bonusBits.push(`+${rp.healBonus} Heal`);
          if (rp.bombDmgBonus) bonusBits.push(`+${rp.bombDmgBonus} Bomb DMG`);
          if (rp.goldFindPct) bonusBits.push(`+${rp.goldFindPct}% Gold`);
          if (rp.bossDmgBonus) bonusBits.push(`+${rp.bossDmgBonus} vs Boss`);
          if (rp.undeadDmgBonus) bonusBits.push(`+${rp.undeadDmgBonus} vs Undead`);
          if (rp.skillBonus) {
            Object.entries(rp.skillBonus).forEach(([sk, v]) => { if (v) bonusBits.push(`+${v} ${sk}`); });
          }
          const card = document.createElement("div");
          card.className = "p-2 rounded-lg border text-xs bg-emerald-950/30 border-emerald-500/45";
          card.innerHTML = `
            <div class="flex items-center justify-between gap-1.5 flex-wrap">
              <span class="font-bold text-emerald-200">${race.icon || "🌿"} ${race.name} Heritage</span>
              ${bonusBits.length ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-900/80 text-emerald-200">${bonusBits.join(" • ")}</span>` : ""}
            </div>
            <div class="text-[10px] text-stone-300 mt-0.5">${race.trait || race.desc || "Innate ancestry bonuses."}</div>`;
          raceEl.appendChild(card);
        }
      }

      // 3. Subclass Abilities (Lv 1 / Lv 5 / Lv 10)
      const subAbEl = document.getElementById("sheet-subclass-abilities");
      if (subAbEl) {
        subAbEl.innerHTML = "";
        const sub = getHeroSubclass(activeChar);
        if (!sub || !Array.isArray(sub.abilities) || !sub.abilities.length) {
          subAbEl.innerHTML = `<div class="text-xs text-stone-500 italic">No subclass abilities active.</div>`;
        } else {
          sub.abilities.forEach(ab => {
            const unlocked = (activeChar.level || 1) >= ab.level;
            const canUseOoc = isHero && unlocked && ab.ooc && !activeCombat;
            const card = document.createElement("div");
            card.className = `p-2 rounded-lg border text-xs ${unlocked ? "bg-purple-950/35 border-purple-500/50" : "bg-stone-950 border-stone-800 opacity-60"}`;
            card.innerHTML = `
              <div class="flex items-center justify-between gap-1.5">
                <span class="font-bold ${unlocked ? "text-purple-200" : "text-stone-400"}">${ab.icon || "✨"} ${ab.name}</span>
                <div class="flex items-center gap-1 shrink-0">
                  <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${unlocked ? "bg-emerald-900/80 text-emerald-200" : "bg-stone-800 text-stone-400"}">${unlocked ? `Lv.${ab.level}` : `🔒 Lv.${ab.level}`}</span>
                  ${canUseOoc ? `<button class="px-2 py-0.5 rounded bg-purple-800 hover:bg-purple-700 text-purple-100 text-[10px] font-bold">Use${ab.mp ? ` (${ab.mp} MP)` : ""}</button>` : ""}
                </div>
              </div>
              <div class="text-[10px] text-stone-400 mt-0.5">${ab.desc}</div>`;
            const useBtn = card.querySelector("button");
            if (useBtn) useBtn.onclick = () => useOocSubclassAbility(ab);
            subAbEl.appendChild(card);
          });
        }
      }

      // 4. Item-Granted Abilities (Active & Passive)
      const itemAbEl = document.getElementById("sheet-item-abilities");
      if (itemAbEl) {
        itemAbEl.innerHTML = "";
        const equippedAbs = getEquippedItemAbilities(activeChar);
        const shownIds = new Set();
        equippedAbs.forEach(({ itemId, itemName, ab }) => {
          shownIds.add(itemId);
          const maxCh = ab.charges || 0;
          const usedCh = isHero ? ((state.activeAdv?.itemCharges?.[itemId]) || 0) : 0;
          const leftCh = maxCh > 0 ? Math.max(0, maxCh - usedCh) : null;
          const isBonus = isBonusAbility(ab);
          const canUseOoc = isHero && !!ab.ooc && !activeCombat && (maxCh <= 0 || leftCh > 0);
          const metaParts = [];
          metaParts.push(isBonus ? "⚡ Bonus" : "Action");
          if (ab.mp) metaParts.push(`${ab.mp} MP`);
          if (maxCh > 0) metaParts.push(isHero ? `${leftCh}/${maxCh} Charges` : `${maxCh} Charges`);
          const card = document.createElement("div");
          card.className = "p-2 rounded-lg border text-xs bg-teal-950/35 border-teal-500/50";
          card.innerHTML = `
            <div class="flex items-center justify-between gap-1.5 flex-wrap">
              <span class="font-bold text-teal-200">${ab.icon || "⚡"} ${ab.name}</span>
              <div class="flex items-center gap-1 shrink-0">
                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-stone-900/90 border border-teal-600/40 text-teal-300">${metaParts.join(" • ")}</span>
                ${canUseOoc ? `<button class="px-2 py-0.5 rounded bg-teal-800 hover:bg-teal-700 text-teal-100 text-[10px] font-bold">Use</button>` : ""}
              </div>
            </div>
            <div class="text-[10px] text-amber-300/90 font-semibold mt-0.5">🏺 Granted by: ${itemName}</div>
            <div class="text-[10px] text-stone-300 mt-0.5">${ab.desc || "Activated gear ability."}</div>`;
          const useBtn = card.querySelector("button");
          if (useBtn) useBtn.onclick = () => useEquippedItemAbility(itemId, ab, true);
          itemAbEl.appendChild(card);
        });
        Object.values(activeChar.equipment || {}).forEach(eqId => {
          if (!eqId || shownIds.has(eqId)) return;
          const it = ITEMS_DB[eqId];
          if (!it || (!it.special && !it.passive && !it.onHit)) return;
          const passiveDesc = it.special || it.passive || it.onHit;
          const card = document.createElement("div");
          card.className = "p-2 rounded-lg border text-xs bg-stone-950/90 border-teal-700/40";
          card.innerHTML = `
            <div class="flex items-center justify-between gap-1.5">
              <span class="font-bold text-teal-200">✨ ${it.name} Trait</span>
              <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-stone-800 text-teal-300">Passive</span>
            </div>
            <div class="text-[10px] text-amber-300/90 font-semibold mt-0.5">🏺 Granted by: ${it.name}</div>
            <div class="text-[10px] text-stone-300 mt-0.5">${passiveDesc}</div>`;
          itemAbEl.appendChild(card);
        });
        if (!itemAbEl.children.length) {
          itemAbEl.innerHTML = `<div class="text-xs text-stone-500 italic">Equip relics or enchanted gear to unlock item-granted abilities here.</div>`;
        }
      }

      // 5. Trained Skills & Item Skill Bonuses & Spells
      const skillNames = (activeChar.skills || [])
        .map(sk => (typeof sk === "string" ? sk : sk?.name))
        .filter(Boolean);
      const gearSkEntries = Object.entries(passives.skillBonuses || {}).filter(([sk, v]) => v && !skillNames.includes(sk));
      const trainedCards = skillNames.map(n => {
        const s = SKILLS_LIST.find(x => x.name === n);
        const gearBonus = passives.skillBonuses?.[n] || 0;
        const gearPill = gearBonus ? `<span class="px-1.5 py-0.5 rounded bg-teal-950 border border-teal-500/50 text-[9px] font-bold text-teal-200">+${gearBonus} Gear</span>` : "";
        const perksHtml = Array.isArray(s?.perks) && s.perks.length
          ? `<div class="mt-1 space-y-0.5">${s.perks.map(p => `<div class="text-[10px] text-stone-300 leading-snug"><span class="text-teal-300 font-semibold">[${p.tag}]</span> ${p.text}</div>`).join("")}</div>`
          : (s?.desc ? `<div class="text-[10px] text-stone-400 mt-0.5">${s.desc}</div>` : "");
        return `<div class="p-2 rounded-lg bg-stone-950 border border-stone-800 text-xs">
          <div class="flex items-center justify-between gap-1.5 flex-wrap">
            <span class="font-bold text-amber-300">${s?.icon ? `${s.icon} ` : ""}${s ? s.name : n}</span>
            <div class="flex items-center gap-1 shrink-0">
              <span class="px-1.5 py-0.5 rounded bg-amber-950/70 border border-amber-700/40 text-[9px] font-semibold text-amber-200">+2 Trained</span>
              ${gearPill}
            </div>
          </div>
          ${perksHtml}
        </div>`;
      });
      const extraGearCards = gearSkEntries.map(([sk, val]) => {
        const s = SKILLS_LIST.find(x => x.name === sk);
        return `<div class="p-2 rounded-lg bg-stone-950/90 border border-teal-700/40 text-xs">
          <div class="flex items-center justify-between gap-1.5 flex-wrap">
            <span class="font-bold text-teal-200">🎲 ${sk}</span>
            <span class="px-1.5 py-0.5 rounded bg-teal-950 border border-teal-500/50 text-[9px] font-bold text-teal-200">+${val} Gear Bonus</span>
          </div>
          ${s?.desc ? `<div class="text-[10px] text-stone-400 mt-0.5">${s.desc}</div>` : ""}
        </div>`;
      });
      document.getElementById("sheet-skills").innerHTML = (!trainedCards.length && !extraGearCards.length)
        ? `<div class="text-xs text-stone-500 italic">No trained skills.</div>`
        : [...trainedCards, ...extraGearCards].join("");

      const renderSpellBadgeRow = (sp) => {
        const sum = window.OAKHAVEN?.CombatVFX?.getSpellSummary?.(sp);
        if (!sum) return "";
        const pills = [
          `<span class="px-1.5 py-0.5 rounded border text-[9px] font-bold ${sum.targetCls}">${sum.targetLabel}</span>`,
          `<span class="px-1.5 py-0.5 rounded border border-stone-700 bg-stone-900 text-stone-300 text-[9px]">${sum.rangeLabel}</span>`,
          `<span class="px-1.5 py-0.5 rounded border border-amber-700/50 bg-amber-950/60 text-amber-200 text-[9px]">${sum.actionLabel}</span>`
        ];
        sum.formulaTags.concat(sum.effectTags).slice(0, 4).forEach(t => {
          pills.push(`<span class="px-1.5 py-0.5 rounded border border-sky-700/40 bg-sky-950/60 text-sky-200 text-[9px]">${t}</span>`);
        });
        if (sum.schoolLabel) {
          pills.push(`<span class="px-1.5 py-0.5 rounded border border-stone-700/70 bg-stone-950 text-stone-400 text-[9px]">${sum.schoolLabel}</span>`);
        }
        return `<div class="flex flex-wrap gap-1 mt-1">${pills.join("")}</div>`;
      };

      const applyOocSpellOnTarget = (sp, targetId) => {
        if (!sp || state.mp < sp.mp) return toast(`Need ${sp?.mp || 0} MP!`, "bad");
        const curD = getDerived(state);
        const PartyMod = window.OAKHAVEN?.Party;
        state.mp -= sp.mp;
        let tgtName = state.name;
        const comp = targetId !== "hero" ? (state.party || []).find(c => c.id === targetId && !c.downed && (c.hp || 0) > 0) : null;
        if (comp) tgtName = comp.name;

        if (sp.healDice || sp.healBase) {
          const statVal = curD.s[sp.healStat || sp.stat || "spirit"] || 0;
          const bonus = (sp.healBonus || 0) + (sp.healBase || 0);
          const dr = sp.healDice ? rollDiceSpec(sp.healDice) : { total: 0, label: "" };
          const h = dr.total + bonus + statVal;
          sfx("heal");
          if (comp) {
            const cMax = PartyMod?.getCompanionDerived ? PartyMod.getCompanionDerived(comp, ITEMS_DB).maxHp : (comp.maxHp || 30);
            comp.hp = Math.min(cMax, (comp.hp || 0) + h);
            toast(`💚 ${sp.name} heals ${comp.name} ${dr.label} (+${h} HP → ${comp.hp}/${cMax})!`, "good");
            addLog(`${sp.name}: Healed ${comp.name} for +${h} HP (${comp.hp}/${cMax}).`, "info");
          } else {
            state.hp = Math.min(curD.maxHp, state.hp + h);
            toast(`💚 ${sp.name} ${dr.label} (+${h} HP)!`, "good");
          }
        }
        if (sp.shieldTurns) {
          sfx("shield");
          if (comp) {
            comp.shieldTurns = Math.max(comp.shieldTurns || 0, sp.shieldTurns);
            toast(`🛡️ ${sp.name} shields ${comp.name} (+3 AC for ${sp.shieldTurns} turns)!`, "info");
          } else {
            state.shieldTurns = Math.max(state.shieldTurns, sp.shieldTurns);
            toast(`🛡️ ${sp.name} (+3 AC for ${sp.shieldTurns} turns)!`, "info");
          }
        }
        if (sp.evadeTurns) {
          sfx("shield");
          if (comp) {
            comp.evadeTurns = Math.max(comp.evadeTurns || 0, sp.evadeTurns);
            toast(`🌑 ${sp.name} wards ${comp.name} (+2 AC for ${sp.evadeTurns} turns)!`, "info");
          } else {
            state.evadeTurns = Math.max(state.evadeTurns, sp.evadeTurns);
            toast(`🌑 ${sp.name} (+2 AC for ${sp.evadeTurns} turns)!`, "info");
          }
        }
        renderSheet();
        renderPartyBar();
      };

      const openOocSpellTargetPicker = (sp) => {
        const modal = document.getElementById("modal-spell-target");
        const listEl = document.getElementById("spell-target-list");
        const titleEl = document.getElementById("spell-target-title");
        const subEl = document.getElementById("spell-target-sub");
        const closeBtn = document.getElementById("close-spell-target");
        if (!modal || !listEl) return applyOocSpellOnTarget(sp, "hero");

        const sum = window.OAKHAVEN?.CombatVFX?.getSpellSummary?.(sp);
        const allowSelf = sum?.targeting ? !!sum.targeting.allowSelf : true;
        const curD = getDerived(state);
        const PartyMod = window.OAKHAVEN?.Party;
        const livingComps = (state.party || []).filter(c => c && !c.downed && (c.hp || 0) > 0);
        if (!allowSelf && livingComps.length === 0) {
          return toast(`🤝 ${sp.name} targets an Ally Only — no living companions in party!`, "bad");
        }
        if (allowSelf && livingComps.length === 0) {
          return applyOocSpellOnTarget(sp, "hero");
        }

        if (titleEl) titleEl.textContent = `${sp.icon || "✨"} Cast ${sp.name} (${sp.mp} MP)`;
        if (subEl) subEl.textContent = allowSelf ? "Choose Yourself or a Party Companion to target:" : "Choose a Party Companion to target (Ally Only):";
        listEl.innerHTML = "";

        const addRow = (id, label, hpTxt, badge) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "w-full p-2.5 rounded-xl bg-stone-950/90 hover:bg-emerald-950/70 border border-stone-700 hover:border-emerald-400 text-left flex items-center justify-between gap-2 transition";
          btn.innerHTML = `<div><div class="font-display text-sm font-bold text-amber-200">${label}</div><div class="text-[11px] text-stone-400">${hpTxt}</div></div><span class="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/50 text-emerald-200 text-[10px] font-bold shrink-0">${badge}</span>`;
          btn.onclick = () => {
            modal.classList.add("hidden");
            applyOocSpellOnTarget(sp, id);
          };
          listEl.appendChild(btn);
        };

        if (allowSelf) {
          addRow("hero", `🛡️ ${state.name} (You)`, `HP ${state.hp}/${curD.maxHp} • AC ${curD.ac}`, "Self");
        }
        livingComps.forEach(comp => {
          const cd = PartyMod?.getCompanionDerived ? PartyMod.getCompanionDerived(comp, ITEMS_DB) : { maxHp: comp.maxHp || 30, ac: 12 };
          addRow(comp.id, `🤝 ${comp.name} (${comp.className})`, `HP ${comp.hp}/${cd.maxHp} • AC ${cd.ac}`, "Ally");
        });

        if (closeBtn) closeBtn.onclick = () => modal.classList.add("hidden");
        modal.onclick = (e) => { if (e.target === modal) modal.classList.add("hidden"); };
        modal.classList.remove("hidden");
      };

      const renderAbilityBadgeRow = (ab) => {
        const sum = window.OAKHAVEN?.CombatVFX?.getAbilitySummary?.(ab);
        if (!sum) return "";
        const pills = [
          `<span class="px-1.5 py-0.5 rounded border text-[9px] font-bold ${sum.targetCls}">${sum.targetLabel}</span>`,
          `<span class="px-1.5 py-0.5 rounded border border-stone-700 bg-stone-900 text-stone-300 text-[9px]">${sum.rangeLabel}</span>`,
          `<span class="px-1.5 py-0.5 rounded border border-amber-700/50 bg-amber-950/60 text-amber-200 text-[9px]">${sum.actionLabel}</span>`
        ];
        sum.formulaTags.concat(sum.effectTags).slice(0, 4).forEach(t => {
          pills.push(`<span class="px-1.5 py-0.5 rounded border border-orange-700/40 bg-orange-950/60 text-orange-200 text-[9px]">${t}</span>`);
        });
        if (sum.archetype) {
          pills.push(`<span class="px-1.5 py-0.5 rounded border border-stone-700/70 bg-stone-950 text-stone-400 text-[9px]">${sum.archetype}</span>`);
        }
        return `<div class="flex flex-wrap gap-1 mt-1">${pills.join("")}</div>`;
      };

      const shAbEl = document.getElementById("sheet-abilities");
      if (shAbEl) {
        shAbEl.innerHTML = "";
        if (isHero) {
          ensureHeroProgressionState(state);
          const inTownAb = state.mode === "town";
          const prepAbHdr = document.createElement("div");
          prepAbHdr.className = "flex items-center justify-between text-[10px] px-2 py-1 rounded-lg bg-stone-950/80 border border-orange-800/40 text-orange-300 mb-1.5";
          prepAbHdr.innerHTML = `<span>Prepared Abilities: <strong>${state.preparedAbilities.length} / ${MAX_PREPARED_ABILITIES}</strong></span>
            <span class="text-stone-400">${inTownAb ? "Swap freely in Town" : "Locked while adventuring"}</span>`;
          shAbEl.appendChild(prepAbHdr);
          if (state.abilities.length === 0) {
            const emp = document.createElement("div");
            emp.className = "text-xs text-stone-500 italic";
            emp.textContent = "No martial abilities learned yet (train at Guildhall or find Combat Manuals in loot).";
            shAbEl.appendChild(emp);
          } else {
            state.abilities.forEach(n => {
              const ab = ABILITIES_LIST.find(x => x.name === n);
              if (!ab) return;
              const isPrepared = state.preparedAbilities.includes(n);
              const cdNow = (activeCombat && activeCombat.abilityCooldowns?.[n]) || 0;
              const r = document.createElement("div");
              r.className = `p-2 rounded-lg border text-xs flex items-center justify-between gap-2 ${isPrepared ? "bg-orange-950/35 border-orange-500/50" : "bg-stone-950 border-stone-800 opacity-75"}`;
              r.innerHTML = `<div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="font-bold ${isPrepared ? "text-orange-300" : "text-stone-300"}">${ab.icon || "💥"} ${ab.name} (⏳ ${ab.cooldown || 3}t CD)</span>
                    ${cdNow > 0 ? `<span class="px-1.5 py-0.5 rounded bg-stone-800 text-stone-300 text-[9px] font-bold uppercase">On CD (${cdNow}t)</span>` : (isPrepared ? `<span class="px-1.5 py-0.5 rounded bg-orange-900/80 text-orange-200 text-[9px] font-bold uppercase">Prepared</span>` : `<span class="px-1.5 py-0.5 rounded bg-stone-800 text-stone-400 text-[9px] uppercase">Unprepared</span>`)}
                  </div>
                  ${renderAbilityBadgeRow(ab)}
                  <div class="text-[10px] text-stone-400 mt-1">${ab.desc}</div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  ${inTownAb ? `<button data-act="prep_ab" class="px-2 py-1 rounded text-[10px] font-bold ${isPrepared ? "bg-stone-800 hover:bg-stone-700 text-stone-300" : "bg-amber-900/70 hover:bg-amber-800 text-amber-100"}">${isPrepared ? "Unprepare" : "Prepare"}</button>` : ""}
                </div>`;
              const pb = r.querySelector('[data-act="prep_ab"]');
              if (pb) pb.onclick = () => {
                if (state.mode !== "town") return toast("You can only change prepared abilities while in Oakhaven!", "bad");
                if (isPrepared) {
                  state.preparedAbilities = state.preparedAbilities.filter(x => x !== n);
                  toast(`Unprepared ${ab.name}.`, "info");
                } else {
                  if (state.preparedAbilities.length >= MAX_PREPARED_ABILITIES) {
                    return toast(`You can only prepare up to ${MAX_PREPARED_ABILITIES} abilities! Unprepare one first.`, "bad");
                  }
                  state.preparedAbilities.push(n);
                  toast(`Prepared ${ab.name}!`, "good");
                }
                renderSheet();
              };
              shAbEl.appendChild(r);
            });
          }
        } else {
          const npcAbs = activeChar.abilities || [];
          if (!npcAbs.length) {
            shAbEl.innerHTML = `<div class="text-xs text-stone-500 italic">No martial abilities learned.</div>`;
          } else {
            npcAbs.forEach(abName => {
              const ab = ABILITIES_LIST.find(x => x.name === abName);
              const r = document.createElement("div");
              r.className = "p-2 rounded-lg border text-xs bg-orange-950/35 border-orange-500/50";
              r.innerHTML = `
                <div class="flex items-center justify-between gap-1.5 flex-wrap">
                  <span class="font-bold text-orange-300">${ab?.icon || "💥"} ${abName}${ab?.cooldown ? ` (⏳ ${ab.cooldown}t CD)` : ""}</span>
                  <span class="px-1.5 py-0.5 rounded bg-orange-900/80 text-orange-200 text-[9px] font-bold uppercase">Known</span>
                </div>
                ${ab ? renderAbilityBadgeRow(ab) : ""}
                ${ab?.desc ? `<div class="text-[10px] text-stone-400 mt-1">${ab.desc}</div>` : ""}`;
              shAbEl.appendChild(r);
            });
          }
        }
      }

      const spEl = document.getElementById("sheet-spells");
      spEl.innerHTML = "";
      if (isHero) {
        ensureHeroProgressionState(state);
        const inTownNow = state.mode === "town";
        const prepHdr = document.createElement("div");
        prepHdr.className = "flex items-center justify-between text-[10px] px-2 py-1 rounded-lg bg-stone-950/80 border border-sky-800/40 text-sky-300 mb-1.5";
        prepHdr.innerHTML = `<span>Prepared Spells: <strong>${state.preparedSpells.length} / ${MAX_PREPARED_SPELLS}</strong></span>
          <span class="text-stone-400">${inTownNow ? "Swap freely in Town" : "Locked while adventuring"}</span>`;
        spEl.appendChild(prepHdr);

        state.spells.forEach(n => {
          const sp = SPELLS_LIST.find(x => x.name === n);
          if (!sp) return;
          const isPrepared = state.preparedSpells.includes(n);
          const r = document.createElement("div");
          r.className = `p-2 rounded-lg border text-xs flex items-center justify-between gap-2 ${isPrepared ? "bg-sky-950/35 border-sky-500/50" : "bg-stone-950 border-stone-800 opacity-75"}`;
          r.innerHTML = `<div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-bold ${isPrepared ? "text-sky-300" : "text-stone-300"}">${sp.icon || "✨"} ${sp.name} (${sp.mp} MP)</span>
                ${isPrepared ? `<span class="px-1.5 py-0.5 rounded bg-sky-900/80 text-sky-200 text-[9px] font-bold uppercase">Prepared</span>` : `<span class="px-1.5 py-0.5 rounded bg-stone-800 text-stone-400 text-[9px] uppercase">Unprepared</span>`}
              </div>
              ${renderSpellBadgeRow(sp)}
              <div class="text-[10px] text-stone-400 mt-1">${sp.desc}</div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${inTownNow ? `<button data-act="prep" class="px-2 py-1 rounded text-[10px] font-bold ${isPrepared ? "bg-stone-800 hover:bg-stone-700 text-stone-300" : "bg-amber-900/70 hover:bg-amber-800 text-amber-100"}">${isPrepared ? "Unprepare" : "Prepare"}</button>` : ""}
              ${sp.ooc && !activeCombat && isPrepared ? `<button data-act="cast" class="px-2 py-1 rounded bg-sky-900 hover:bg-sky-800 text-sky-100 text-[10px] font-bold">Cast</button>` : ""}
            </div>`;

          const pb = r.querySelector('[data-act="prep"]');
          if (pb) pb.onclick = () => {
            if (state.mode !== "town") return toast("You can only change prepared spells while in Oakhaven!", "bad");
            if (isPrepared) {
              state.preparedSpells = state.preparedSpells.filter(x => x !== n);
              toast(`Unprepared ${sp.name}.`, "info");
            } else {
              if (state.preparedSpells.length >= MAX_PREPARED_SPELLS) {
                return toast(`You can only prepare up to ${MAX_PREPARED_SPELLS} spells! Unprepare one first.`, "bad");
              }
              state.preparedSpells.push(n);
              toast(`Prepared ${sp.name}!`, "good");
            }
            renderSheet();
          };

          const cb = r.querySelector('[data-act="cast"]');
          if (cb) cb.onclick = () => {
            if (!state.preparedSpells.includes(n)) return toast(`${sp.name} must be prepared to cast!`, "bad");
            if (state.mp < sp.mp) return toast(`Need ${sp.mp} MP!`, "bad");
            const sum = window.OAKHAVEN?.CombatVFX?.getSpellSummary?.(sp);
            if (sum?.targeting?.mode === "ally") {
              openOocSpellTargetPicker(sp);
            } else {
              applyOocSpellOnTarget(sp, "hero");
            }
          };
          spEl.appendChild(r);
        });
      } else {
        const npcSpells = activeChar.spells || [];
        if (!npcSpells.length) {
          spEl.innerHTML = `<div class="text-xs text-stone-500 italic">No spells known.</div>`;
        } else {
          npcSpells.forEach(spName => {
            const sp = SPELLS_LIST.find(x => x.name === spName);
            const r = document.createElement("div");
            r.className = "p-2 rounded-lg border text-xs bg-sky-950/35 border-sky-500/50";
            r.innerHTML = `
              <div class="flex items-center justify-between gap-1.5 flex-wrap">
                <span class="font-bold text-sky-300">${sp?.icon || "✨"} ${spName}${sp?.mp != null ? ` (${sp.mp} MP)` : ""}</span>
                <span class="px-1.5 py-0.5 rounded bg-sky-900/80 text-sky-200 text-[9px] font-bold uppercase">Known</span>
              </div>
              ${sp ? renderSpellBadgeRow(sp) : ""}
              ${sp?.desc ? `<div class="text-[10px] text-stone-400 mt-1">${sp.desc}</div>` : ""}`;
            spEl.appendChild(r);
          });
        }
      }

      // Tab 3: Hero Vault/Quests vs NPC Contract/Party
      const heroQuestsWrap = document.getElementById("sheet-hero-quests-wrap");
      const npcTab3Wrap = document.getElementById("sheet-npc-tab3-wrap");
      if (heroQuestsWrap) heroQuestsWrap.classList.toggle("hidden", !isHero);
      if (npcTab3Wrap) npcTab3Wrap.classList.toggle("hidden", isHero);

      if (isHero) {
        const cqEl = document.getElementById("sheet-completed-quests");
        const doneEntries = Object.entries(state.completedQuests);
        cqEl.innerHTML = !doneEntries.length ? `<div class="text-stone-500 italic">None completed yet.</div>` :
          doneEntries.map(([id, tr]) => `<div class="text-emerald-300">🏆 ${ADVENTURES[id]?.title} <span class="text-stone-400">(${tr})</span></div>`).join("");

        const cws = state.activeAdv?.codewords || [];
        document.getElementById("sheet-codewords").innerHTML = !cws.length
          ? `<span class="text-xs text-stone-500 italic">None active.</span>`
          : cws.map(w => `<span class="px-2 py-0.5 rounded bg-amber-950 border border-amber-600/40 text-[10px] font-mono text-amber-300">${w}</span>`).join("");

        document.getElementById("sheet-vault-gold").textContent = `${state.vaultGold} GP`;
        const allStashTabs = ensureStashTabs();
        const totalStashed = allStashTabs.reduce((sum, t) => sum + t.length, 0);
        document.getElementById("sheet-vault-items").textContent = `${totalStashed} / ${state.vaultCapacity || 20} (${allStashTabs.length} Tab${allStashTabs.length === 1 ? "" : "s"})`;
        document.getElementById("sheet-kills").textContent = state.kills;
        document.getElementById("sheet-deaths").textContent = state.deaths;
      } else if (npcTab3Wrap) {
        const upkeepCost = _partyMod?.UPKEEP_PER_COMPANION || 50;
        const stanceOpts = _partyMod?.STANCE_OPTIONS || [];
        if (isCompanion) {
          const buildInfo = _partyMod?.resolveCompanionBuild
            ? _partyMod.resolveCompanionBuild(activeChar)
            : (activeChar.buildGoal || { icon: "⚔️", name: activeChar.className, blurb: "" });
          const wishlistText = _partyMod?.getCompanionWishlistSummary
            ? _partyMod.getCompanionWishlistSummary(activeChar, state, getPartyUiContext())
            : "Ready for adventure";
          const recentLog = Array.isArray(activeChar.recentActivity) ? activeChar.recentActivity : [];
          npcTab3Wrap.innerHTML = `
            <div class="p-2.5 rounded-xl bg-stone-950 border border-amber-700/40 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="font-display text-[11px] uppercase tracking-wider text-amber-400 font-bold">${buildInfo.icon || "⚔️"} ${buildInfo.name}</span>
                <span class="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-[10px] text-stone-300">${activeChar.personality || "Stoic"}</span>
              </div>
              ${buildInfo.blurb ? `<div class="text-[11px] text-stone-300">${buildInfo.blurb}</div>` : ""}
              <div class="flex items-center justify-between pt-1 border-t border-stone-800/80 text-xs">
                <span class="text-stone-400">Personal Purse:</span>
                <div class="flex items-center gap-1.5">
                  <strong class="text-amber-300">🪙 ${activeChar.gold ?? 0} GP</strong>
                  <button type="button" data-pay-comp="25" class="px-1.5 py-0.5 rounded bg-amber-950/90 hover:bg-amber-900 border border-amber-600/50 text-[10px] font-bold text-amber-200" title="Give 25 GP from your carried purse">+25</button>
                  <button type="button" data-pay-comp="100" class="px-1.5 py-0.5 rounded bg-amber-950/90 hover:bg-amber-900 border border-amber-600/50 text-[10px] font-bold text-amber-200" title="Give 100 GP from your carried purse">+100</button>
                </div>
              </div>
              <div class="text-[10px] text-stone-400">Earns quest shares &amp; your pay — never draws from your Vault gold.</div>
              <div class="text-[11px] text-emerald-300 bg-emerald-950/30 border border-emerald-800/40 rounded-lg px-2 py-1">
                <span class="text-stone-400">Goal:</span> ${wishlistText}
              </div>
            </div>
            <div class="p-2.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="font-display text-[11px] uppercase tracking-wider text-amber-400 font-bold">Combat AI Stance</span>
                <span class="text-[10px] text-stone-400">Acts autonomously in battle</span>
              </div>
              <div class="flex flex-wrap gap-1.5" id="comp-stance-row">
                ${stanceOpts.map(opt => `
                  <button type="button" data-stance="${opt.id}" title="${opt.desc}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                    activeChar.stance === opt.id
                      ? "bg-emerald-900/80 border-emerald-400 text-emerald-100"
                      : "bg-stone-900 border-stone-700 text-stone-300 hover:border-amber-500/60"
                  }">${opt.label}</button>
                `).join("")}
              </div>
            </div>
            <div class="p-2.5 rounded-lg bg-stone-950 border border-stone-800 space-y-1">
              <div class="font-display text-[10px] uppercase tracking-wider text-stone-400 font-bold">Recent Activity</div>
              ${recentLog.length
                ? recentLog.map(line => `<div class="text-[11px] text-stone-300">• ${line}</div>`).join("")
                : `<div class="text-[11px] text-stone-500 italic">No purchases, crafts, or drills recorded yet. Visit the Market, Forge, Guildhall, or unlock Vault items!</div>`}
            </div>
            <div class="p-2.5 rounded-lg bg-stone-950 border border-stone-800 space-y-1">
              <div class="flex justify-between"><span class="text-stone-400">Quest Upkeep:</span><strong class="text-amber-300">${upkeepCost} GP / quest</strong></div>
              <div class="flex justify-between"><span class="text-stone-400">Town Behavior:</span><strong class="text-emerald-300">Shops, Crafts &amp; Chats on own</strong></div>
              <div class="flex justify-between"><span class="text-stone-400">Battle Gear:</span><strong class="text-sky-300">Auto-uses Shared Pouch &amp; Drops</strong></div>
            </div>
            <button id="btn-dismiss-companion" type="button" class="w-full py-2 rounded-lg bg-stone-900 hover:bg-red-950/60 border border-red-900/50 text-xs text-red-300 transition">
              Dismiss Companion
            </button>
          `;
          npcTab3Wrap.querySelectorAll("[data-pay-comp]").forEach(btn => {
            btn.onclick = () => {
              const amt = parseInt(btn.dataset.payComp, 10) || 0;
              if (amt <= 0) return;
              if ((state.gold || 0) < amt) return toast(`Need ${amt} carried GP to pay ${activeChar.name}!`, "bad");
              state.gold -= amt;
              activeChar.gold = Math.max(0, Math.floor((activeChar.gold || 0) + amt));
              _partyMod?.recordCompanionActivity?.(activeChar, `Paid +${amt} GP by Captain`);
              sfx("coin");
              toast(`🪙 Paid ${activeChar.name} +${amt} GP into their personal purse!`, "gold");
              addLog(`Paid ${activeChar.name} +${amt} GP from carried purse.`, "info");
              getPartyUiContext().onPartyChanged?.();
            };
          });
          npcTab3Wrap.querySelectorAll("#comp-stance-row button").forEach(btn => {
            btn.onclick = () => {
              activeChar.stance = btn.dataset.stance;
              sfx("click");
              toast(`${activeChar.name} switched to ${btn.textContent} stance.`, "info");
              getPartyUiContext().onPartyChanged?.();
            };
          });
          const dismissBtn = npcTab3Wrap.querySelector("#btn-dismiss-companion");
          if (dismissBtn) {
            dismissBtn.onclick = () => {
              const idx = (state.party || []).findIndex(c => c.id === activeChar.id);
              if (idx !== -1) state.party.splice(idx, 1);
              closeCharacterSheet();
              sfx("click");
              toast(`${activeChar.name} parted ways with your company.`, "info");
              addLog(`${activeChar.name} left the party.`, "info");
              getPartyUiContext().onPartyChanged?.();
            };
          }
        } else {
          const specLabel = subLabel || activeChar.archetype || activeChar.className;
          const effHireCost = getEffectiveHireCost(activeChar.hireCost);
          npcTab3Wrap.innerHTML = `
            <div class="p-2.5 rounded-lg bg-stone-950 border border-stone-800 space-y-1">
              <div class="flex justify-between"><span class="text-stone-400">Sign-On Contract:</span><strong class="text-amber-300">${effHireCost} GP${effHireCost < activeChar.hireCost ? ` <span class="text-[10px] text-emerald-300">(Persuasion -15%)</span>` : ""}</strong></div>
              <div class="flex justify-between"><span class="text-stone-400">Quest Upkeep:</span><strong class="text-amber-200">${upkeepCost} GP / quest</strong></div>
              <div class="flex justify-between"><span class="text-stone-400">Control Mode:</span><strong class="text-emerald-300">Autonomous Party Ally</strong></div>
              <div class="flex justify-between"><span class="text-stone-400">Specialty:</span><strong class="text-sky-300">${specLabel}</strong></div>
            </div>
            ${activeChar.bio || activeChar.quote ? `
              <div class="p-2.5 rounded-lg bg-stone-950/80 border border-stone-800 text-[11px] text-stone-300 italic leading-relaxed">
                "${activeChar.bio || activeChar.quote}"
              </div>
            ` : `
              <div class="p-2.5 rounded-lg bg-stone-950/80 border border-stone-800 text-[11px] text-stone-400 leading-relaxed">
                This seasoned ${activeChar.raceName} ${activeChar.className} travels beside you on battle maps and fights autonomously according to their build, auto-allocating stats as they gain XP.
              </div>
            `}
          `;
        }
      }

      // NPC Modal Footer (Hire / Not Today for recruits; Done for companions; hidden for Hero)
      const npcFooter = document.getElementById("sheet-npc-footer");
      if (npcFooter) {
        npcFooter.classList.toggle("hidden", isHero);
        if (isHero) {
          npcFooter.innerHTML = "";
        } else if (isRecruit) {
          const townGold = getTownGold();
          const effHireCost = getEffectiveHireCost(activeChar.hireCost);
          const maxComps = _partyMod?.MAX_COMPANIONS || 5;
          const partyFull = (state.party || []).length >= maxComps;
          const canAfford = townGold >= effHireCost;
          const upkeepCost = _partyMod?.UPKEEP_PER_COMPANION || 50;
          npcFooter.innerHTML = `
            <div class="p-2.5 rounded-xl bg-amber-950/35 border border-amber-600/45 text-xs text-amber-100/90 flex flex-wrap items-center justify-between gap-2">
              <span>Sign-on: <strong class="text-amber-300">${effHireCost} GP</strong> + <strong class="text-amber-200">${upkeepCost} GP/quest</strong></span>
              <span class="text-[11px] text-stone-300">Your Gold: <strong class="text-amber-300">${townGold} GP</strong></span>
            </div>
            <div class="flex items-center justify-end gap-2">
              <button id="btn-decline-recruit" type="button" class="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs text-stone-200 font-semibold">Not Today</button>
              <button id="btn-confirm-hire" type="button" ${(!canAfford || partyFull) ? "disabled" : ""} class="px-5 py-2 rounded-xl text-xs font-display uppercase font-bold shadow ${
                (!canAfford || partyFull) ? "bg-stone-800 text-stone-500 border border-stone-700 cursor-not-allowed" : "btn-gold"
              }">${partyFull ? `Party Full (${maxComps}/${maxComps})` : `🤝 Hire (${effHireCost} GP)`}</button>
            </div>
          `;
          npcFooter.querySelector("#btn-decline-recruit").onclick = closeCharacterSheet;
          npcFooter.querySelector("#btn-confirm-hire").onclick = () => {
            if ((state.party || []).length >= maxComps) return toast("Your party is full!", "bad");
            if (getTownGold() < effHireCost) return toast(`Need ${effHireCost} GP to hire ${activeChar.name}.`, "bad");
            spendGoldWithVault(effHireCost);
            activeChar.gold = Math.max(0, Math.floor((activeChar.gold || 0) + effHireCost));
            _partyMod?.recordCompanionActivity?.(activeChar, `Received +${effHireCost} GP sign-on pay`);
            const tIdx = (state.tavernAdventurers || []).findIndex(c => c.id === activeChar.id);
            if (tIdx !== -1) state.tavernAdventurers.splice(tIdx, 1);
            state.party.push(activeChar);
            closeCharacterSheet();
            sfx("victory");
            toast(`🤝 ${activeChar.name} (Lv.${activeChar.level} ${activeChar.className}) joined your party!`, "gold");
            addLog(`Hired ${activeChar.name} (Lv.${activeChar.level} ${activeChar.raceName} ${activeChar.className}) for ${effHireCost} GP.`, "gold");
            getPartyUiContext().onHired?.(activeChar);
          };
        } else {
          npcFooter.innerHTML = `
            <div class="flex items-center justify-end gap-2">
              <button id="btn-done-npc-sheet" type="button" class="px-4 py-1.5 rounded-lg btn-gold text-xs font-display uppercase font-bold">Done</button>
            </div>
          `;
          npcFooter.querySelector("#btn-done-npc-sheet").onclick = closeCharacterSheet;
        }
      }

      renderPartyBar();
    }

    function renderLog() {
      const el = document.getElementById("adventure-log");
      if (!state?.log.length) {
        el.innerHTML = `<div class="text-stone-500 italic">Chronicle awaits...</div>`;
        return;
      }
      const c = {
        good: "text-emerald-300",
        bad: "text-rose-300",
        gold: "text-amber-300",
        info: "text-sky-300",
        normal: "text-stone-300"
      };
      el.innerHTML = state.log
        .map(entry => `<div class="${c[entry.type] || c.normal}">${entry.text}</div>`)
        .join("");
    }

    /* ------------------------------------------------------------
       11. MID-DUNGEON MERCHANT MODAL (VEXX'S STALL)
       ------------------------------------------------------------ */
    function openDungeonMerchant() {
      document.getElementById("modal-dungeon-merchant").classList.remove("hidden");
      renderDungeonMerchant();
    }

    function renderDungeonMerchant() {
      document.getElementById("dm-gold").textContent = state.gold;

      const buyEl = document.getElementById("dm-buy");
      buyEl.innerHTML = "";
      SHOPS.vexx_dungeon.stock.forEach(entry => {
        const it = ITEMS_DB[entry.id];
        const effPrice = getEffectiveShopBuyPrice(entry.price, entry.id);
        const ok = state.gold >= effPrice && state.backpack.length < 12;
        const r = document.createElement("div");
        r.className = "flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-950 border border-stone-800 text-xs";
        r.innerHTML = `<div><div class="font-bold text-amber-200">${it.name}</div><div class="text-[10px] text-stone-400">${it.desc}</div></div>
          <button class="px-2.5 py-1 rounded-lg font-bold shrink-0 ${ok ? "btn-gold" : "bg-stone-800 text-stone-500"}" ${ok ? "" : "disabled"}>${effPrice} GP${effPrice < entry.price ? " 🗣️" : ""}</button>`;
        r.querySelector("button").onclick = () => {
          if (!addToPack(entry.id)) return;
          state.gold -= effPrice;
          sfx("coin");
          toast(`Bought ${it.name} from Vexx!`, "gold");
          addLog(`Bought ${it.name} from Vexx (-${effPrice} GP).`, "gold");
          renderDungeonMerchant();
          renderSheet();
        };
        buyEl.appendChild(r);
      });

      const sellEl = document.getElementById("dm-sell");
      sellEl.innerHTML = "";
      if (!state.backpack.length) {
        sellEl.innerHTML = `<div class="text-xs text-stone-500 italic p-3 text-center">Backpack empty.</div>`;
      } else {
        state.backpack.forEach((entry, i) => {
          const id = getEntryId(entry);
          const qty = getEntryQty(entry);
          const it = ITEMS_DB[id];
          if (!it) return;
          const r = document.createElement("div");
          r.className = "flex items-center justify-between gap-2 p-2 rounded-lg bg-stone-950 border border-stone-800 text-xs";
          r.innerHTML = `<div><div data-item-name class="font-bold text-stone-200 inline-block">${it.name}${qty > 1 ? ` <span class="text-amber-300">x${qty}</span>` : ""}</div><div class="text-[10px] text-stone-400">${it.desc}</div></div>
            <div class="flex items-center gap-1 shrink-0">
              ${qty > 1 ? `<button data-sell="1" class="px-2 py-1 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-emerald-100 font-bold">Sell 1 (+${it.value}g)</button>` : ""}
              <button data-sell="all" class="px-2.5 py-1 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-100 font-bold">+${it.value * qty} GP</button>
            </div>`;
          r.querySelectorAll("button").forEach(b => b.onclick = () => {
            const sellQty = b.dataset.sell === "1" ? 1 : qty;
            if (sellQty >= qty) state.backpack.splice(i, 1);
            else state.backpack[i] = { id, qty: qty - sellQty };
            state.gold += it.value * sellQty;
            sfx("coin");
            toast(`Sold ${sellQty}x ${it.name} for ${it.value * sellQty} GP!`, "good");
            if (typeof renderDungeonMerchant === "function" && !document.getElementById("modal-dungeon-merchant").classList.contains("hidden")) {
              renderDungeonMerchant();
            } else {
              renderDistrictMarket(box);
            }
            renderSheet();
          });
          bindItemTooltip(r.querySelector("[data-item-name]"), id, { qty });
          sellEl.appendChild(r);
        });
      }
    }

    /* ------------------------------------------------------------
       12. SAVE / LOAD, EXPORT / IMPORT & SCREEN NAVIGATION
       ------------------------------------------------------------ */
    function showCreationScreen() {
      activeCombat = null;
      closeBuildingModal();
      document.getElementById("launch-screen")?.classList.add("hidden");
      document.getElementById("sheet-sidebar")?.classList.add("hidden");
      document.getElementById("main-screen").classList.add("hidden");
      document.getElementById("creation-screen").classList.remove("hidden");
      document.getElementById("btn-save")?.classList.add("hidden");
      document.getElementById("header-quests-badge")?.classList.add("hidden");
      document.getElementById("btn-toggle-sheet")?.classList.add("hidden");
      creation.hardcore = false;
      renderHardcoreToggle();
      renderCreationDifficulty();
      initCreation();
    }

    function getSaveSlots() {
      let slots = [null, null, null, null, null];
      try {
        const raw = localStorage.getItem(SAVE_SLOTS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            for (let i = 0; i < MAX_SAVE_SLOTS; i++) slots[i] = parsed[i] || null;
          }
        } else {
          // One-time migration from legacy single-slot SAVE_KEY into Slot 1
          const legacy = localStorage.getItem(SAVE_KEY);
          if (legacy) {
            const parsedLegacy = JSON.parse(legacy);
            if (parsedLegacy && parsedLegacy.name && parsedLegacy.baseStats) {
              slots[0] = parsedLegacy;
              localStorage.setItem(SAVE_SLOTS_KEY, JSON.stringify(slots));
            }
          }
        }
      } catch (_) {}
      return slots;
    }

    function cloneVaultTabs(tabs) {
      if (!Array.isArray(tabs) || tabs.length === 0) return [[]];
      return tabs.map(tab => (Array.isArray(tab) ? tab.map(e => (e && typeof e === "object" ? { ...e } : e)) : []));
    }

    function cloneVaultTabMeta(metaArr) {
      if (!Array.isArray(metaArr)) return [];
      return metaArr.map(m => {
        const isGen = !!m?.isGeneral;
        const rawSlots = (typeof m?.slots === "number" && Number.isFinite(m.slots))
          ? Math.floor(m.slots)
          : (isGen ? 0 : 20);
        return {
          name: m?.name || (isGen ? "General" : "Tab"),
          slots: isGen ? Math.max(0, rawSlots) : Math.max(1, rawSlots),
          filters: Array.isArray(m?.filters) ? [...m.filters] : [],
          color: m?.color || "amber",
          isGeneral: isGen
        };
      });
    }

    function normalizeSharedVaultData(raw) {
      const tabsRaw = Array.isArray(raw?.stashTabs) && raw.stashTabs.length > 0
        ? raw.stashTabs
        : [Array.isArray(raw?.stash) ? raw.stash : []];
      const metaRaw = Array.isArray(raw?.stashTabMeta) ? raw.stashTabMeta : [];
      const hasValidCap = typeof raw?.vaultCapacity === "number" && raw.vaultCapacity >= 20;
      let totalCap = hasValidCap
        ? Math.floor(raw.vaultCapacity)
        : Math.max(20, tabsRaw.length * 20);

      // Compute per-tab slot caps BEFORE calling compactContainerStacks so >20-slot tabs are never truncated
      const stashTabMeta = [];
      let customSum = 0;
      for (let i = 0; i < tabsRaw.length; i++) {
        const len = Array.isArray(tabsRaw[i]) ? tabsRaw[i].length : 0;
        const m = (metaRaw[i] && typeof metaRaw[i] === "object") ? metaRaw[i] : {};
        const color = VAULT_TAB_COLORS[m.color] ? m.color : "amber";
        if (i === 0) {
          stashTabMeta.push({
            name: (typeof m.name === "string" && m.name.trim()) ? m.name.trim().slice(0, 24) : "General",
            slots: Math.max(20, len),
            filters: [],
            color,
            isGeneral: true
          });
        } else {
          const slots = Math.max(1, len, (typeof m.slots === "number" && m.slots >= 1) ? Math.floor(m.slots) : 20);
          customSum += slots;
          stashTabMeta.push({
            name: (typeof m.name === "string" && m.name.trim()) ? m.name.trim().slice(0, 24) : `Tab ${i + 1}`,
            slots,
            filters: sanitizeVaultTabFilters(m.filters),
            color,
            isGeneral: false
          });
        }
      }
      const tab0Len = Array.isArray(tabsRaw[0]) ? tabsRaw[0].length : 0;
      if (totalCap < customSum + tab0Len) totalCap = customSum + tab0Len;
      if (totalCap < 20) totalCap = 20;
      stashTabMeta[0].slots = Math.max(tab0Len, totalCap - customSum);

      const stashTabs = tabsRaw.map((tab, i) => compactContainerStacks(tab, stashTabMeta[i].slots));
      if (stashTabs.length === 0) stashTabs.push([]);
      const activeTab = typeof raw?.activeStashTab === "number" && raw.activeStashTab >= 0 && raw.activeStashTab < stashTabs.length
        ? raw.activeStashTab
        : 0;
      const recipes = Array.isArray(raw?.unlockedRecipes)
        ? [...new Set(raw.unlockedRecipes.filter(r => typeof r === "string" && r.length > 0))]
        : [];
      return {
        vaultGold: Math.max(0, Number(raw?.vaultGold) || 0),
        vaultCapacity: totalCap,
        stashTabs,
        stashTabMeta,
        activeStashTab: activeTab,
        unlockedRecipes: recipes,
        updatedAt: raw?.updatedAt || new Date().toISOString()
      };
    }

    function addEntryToVaultTabs(tabs, itemId, qty, preferredTabIdx = 0) {
      if (!itemId || !ITEMS_DB[itemId] || qty <= 0) return;
      let rem = qty;
      const tryTab = (tab) => {
        if (isStackableMaterial(itemId)) {
          for (let i = 0; i < tab.length && rem > 0; i++) {
            if (getEntryId(tab[i]) === itemId && getEntryQty(tab[i]) < MAX_MAT_STACK) {
              const add = Math.min(rem, MAX_MAT_STACK - getEntryQty(tab[i]));
              tab[i] = { id: itemId, qty: getEntryQty(tab[i]) + add };
              rem -= add;
            }
          }
          while (rem > 0 && tab.length < 20) {
            const add = Math.min(rem, MAX_MAT_STACK);
            tab.push({ id: itemId, qty: add });
            rem -= add;
          }
        } else {
          while (rem > 0 && tab.length < 20) {
            tab.push(itemId);
            rem--;
          }
        }
      };

      const order = [];
      if (preferredTabIdx >= 0 && preferredTabIdx < tabs.length) order.push(preferredTabIdx);
      for (let i = 0; i < tabs.length; i++) if (i !== preferredTabIdx) order.push(i);
      for (const idx of order) {
        if (rem <= 0) break;
        tryTab(tabs[idx]);
      }
      while (rem > 0) {
        const overflowTab = [];
        tabs.push(overflowTab);
        tryTab(overflowTab);
      }
    }

    function collectRecipesFromSlots(slots) {
      const set = new Set();
      (slots || []).forEach(slot => {
        if (slot && !slot.hardcore && Array.isArray(slot.unlockedRecipes)) {
          slot.unlockedRecipes.forEach(r => { if (typeof r === "string" && r.length > 0) set.add(r); });
        }
      });
      return [...set];
    }

    // One-time migration: merges every existing non-Hardcore hero's individual vault gold, unlocked tabs, items, and crafting recipes into one account-wide Shared Vault without losing anything
    function migrateLegacyVaultsFromSlots(slots) {
      let totalGold = 0;
      let maxTabs = 1;
      (slots || []).forEach(slot => {
        if (!slot || slot.hardcore) return;
        totalGold += Math.max(0, Number(slot.vaultGold) || 0);
        const tabCount = Array.isArray(slot.stashTabs) && slot.stashTabs.length > 0 ? slot.stashTabs.length : 1;
        if (tabCount > maxTabs) maxTabs = tabCount;
      });
      const combinedTabs = Array.from({ length: maxTabs }, () => []);
      (slots || []).forEach(slot => {
        if (!slot || slot.hardcore) return;
        const heroTabs = Array.isArray(slot.stashTabs) && slot.stashTabs.length > 0
          ? slot.stashTabs
          : [Array.isArray(slot.stash) ? slot.stash : []];
        heroTabs.forEach((tab, tabIdx) => {
          (tab || []).forEach(entry => {
            const id = getEntryId(entry);
            const qty = getEntryQty(entry);
            if (id && qty > 0) addEntryToVaultTabs(combinedTabs, id, qty, tabIdx);
          });
        });
      });
      const migrated = normalizeSharedVaultData({
        vaultGold: totalGold,
        vaultCapacity: Math.max(20, combinedTabs.length * 20),
        stashTabs: combinedTabs,
        activeStashTab: 0,
        unlockedRecipes: collectRecipesFromSlots(slots),
        updatedAt: new Date().toISOString()
      });
      try { localStorage.setItem(SHARED_VAULT_KEY, JSON.stringify(migrated)); } catch (_) {}
      return migrated;
    }

    function getSharedVault() {
      const slotRecipes = collectRecipesFromSlots(getSaveSlots());
      try {
        const raw = localStorage.getItem(SHARED_VAULT_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            const existing = Array.isArray(parsed.unlockedRecipes) ? parsed.unlockedRecipes : [];
            const mergedSet = new Set([...existing, ...slotRecipes]);
            const needsSave = !Array.isArray(parsed.unlockedRecipes) || mergedSet.size > existing.length;
            parsed.unlockedRecipes = [...mergedSet];
            if (needsSave) parsed.updatedAt = new Date().toISOString();
            const norm = normalizeSharedVaultData(parsed);
            if (needsSave) {
              try { localStorage.setItem(SHARED_VAULT_KEY, JSON.stringify(norm)); } catch (_) {}
            }
            return norm;
          }
        }
      } catch (_) {}
      return migrateLegacyVaultsFromSlots(getSaveSlots());
    }

    function applySharedVaultToState(target = state) {
      if (!target) return;
      // Hardcore heroes have their own private Vault & Recipes — NEVER inherit or share the account-wide Softcore Vault!
      if (target.hardcore) {
        target.vaultGold = Math.max(0, Number(target.vaultGold) || 0);
        ensureStashTabs(target);
        if (!Array.isArray(target.unlockedRecipes)) target.unlockedRecipes = [];
        return;
      }
      const sv = getSharedVault();
      target.vaultGold = sv.vaultGold;
      target.vaultCapacity = sv.vaultCapacity;
      target.stashTabs = cloneVaultTabs(sv.stashTabs);
      target.stashTabMeta = cloneVaultTabMeta(sv.stashTabMeta);
      target.activeStashTab = Math.min(sv.activeStashTab, target.stashTabs.length - 1);
      ensureStashTabs(target);
      const mergedRecipes = new Set(sv.unlockedRecipes || []);
      let addedNew = false;
      if (Array.isArray(target.unlockedRecipes)) {
        target.unlockedRecipes.forEach(r => {
          if (typeof r === "string" && r.length > 0 && !mergedRecipes.has(r)) {
            mergedRecipes.add(r);
            addedNew = true;
          }
        });
      }
      target.unlockedRecipes = [...mergedRecipes];
      if (addedNew) syncSharedVaultFromState(target);
    }

    function syncSharedVaultFromState(target = state) {
      if (!target) return null;
      // Hardcore heroes keep their private vault inside their own hero save slot without modifying the Shared Account Vault!
      if (target.hardcore) {
        ensureStashTabs(target);
        return getSharedVault();
      }
      const tabs = ensureStashTabs(target);
      const vaultObj = normalizeSharedVaultData({
        vaultGold: target.vaultGold || 0,
        vaultCapacity: target.vaultCapacity || 20,
        stashTabs: cloneVaultTabs(tabs),
        stashTabMeta: cloneVaultTabMeta(target.stashTabMeta),
        activeStashTab: target.activeStashTab || 0,
        unlockedRecipes: Array.isArray(target.unlockedRecipes) ? target.unlockedRecipes : [],
        updatedAt: new Date().toISOString()
      });
      try { localStorage.setItem(SHARED_VAULT_KEY, JSON.stringify(vaultObj)); } catch (_) {}
      return vaultObj;
    }

    // Atomically persists both the Shared Account Vault and the active hero (preventing dupes or lost items when switching heroes)
    function persistVaultChange() {
      if (!state) return;
      syncSharedVaultFromState(state);
      saveToSlot(activeSaveSlot, true);
    }

    function writeSaveSlots(slots, sharedVault = null) {
      localStorage.setItem(SAVE_SLOTS_KEY, JSON.stringify(slots));
      const vaultToPush = sharedVault || getSharedVault();
      if (window.OAKHAVEN_CLOUD) window.OAKHAVEN_CLOUD.pushSlotsToCloud(slots, vaultToPush);
    }

    function saveToSlot(slotIdx, silent = false) {
      if (!state) return;
      const idx = Math.max(0, Math.min(MAX_SAVE_SLOTS - 1, slotIdx));
      try {
        const vaultObj = syncSharedVaultFromState(state);
        const slots = getSaveSlots();
        activeSaveSlot = idx;
        slots[idx] = { ...state, savedAt: new Date().toLocaleString() };
        writeSaveSlots(slots, vaultObj);
        localStorage.setItem(SAVE_KEY, JSON.stringify(slots[idx]));
        if (!silent) {
          sfx("scroll");
          toast(`Saved ${state.name} to Slot ${idx + 1}!`, "good");
        }
      } catch (err) {
        if (!silent) toast("Could not save to LocalStorage.", "bad");
      }
    }

    function loadFromSlot(slotIdx) {
      const slots = getSaveSlots();
      const chosen = slots[slotIdx];
      if (!chosen) return toast(`Slot ${slotIdx + 1} is empty.`, "info");
      try {
        activeSaveSlot = slotIdx;
        applyLoadedState(chosen);
        document.getElementById("modal-slots")?.classList.add("hidden");
        toast(`Loaded ${state.name} (Slot ${slotIdx + 1})!`, "good");
      } catch (err) {
        toast(`Failed to load Slot ${slotIdx + 1}.`, "bad");
      }
    }

    function deleteSlot(slotIdx) {
      const slots = getSaveSlots();
      const target = slots[slotIdx];
      if (!target) return;
      if (!confirm(`Delete "${target.name}" from Slot ${slotIdx + 1}? This cannot be undone.`)) return;
      slots[slotIdx] = null;
      writeSaveSlots(slots);
      toast(`Cleared Slot ${slotIdx + 1}.`, "info");
      initLaunchScreen();
      renderSlotsModal();
    }

    function renderSlotRow(slotData, idx, mode) {
      const row = document.createElement("div");
      const isCurrent = state && activeSaveSlot === idx && mode === "modal";
      if (slotData && slotData.name && slotData.baseStats) {
        const tokPaths = getHeroTokenPaths(slotData);
        const racePart = slotData.raceName ? `${slotData.raceName} ` : "";
        const subPart = slotData.subclassName ? ` (${slotData.subclassName})` : "";
        const doneCount = Object.keys(slotData.completedQuests || {}).length;
        row.className = `p-3 rounded-xl bg-stone-950/90 border ${isCurrent ? "border-emerald-500/70" : "border-amber-700/40"} flex items-center justify-between gap-2.5`;
        row.innerHTML = `
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${tokPaths.primarySrc}" onerror="this.onerror=null;this.src='${tokPaths.fallbackSrc}'" alt="" class="w-11 h-11 rounded-full object-cover shadow shrink-0" />
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-stone-800 text-amber-300">Slot ${idx + 1}</span>
                ${slotData.hardcore ? `<span class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-red-950 text-rose-300 border border-red-600/60">💀 Hardcore</span>` : ""}
                ${isCurrent ? `<span class="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-600/50">Active</span>` : ""}
              </div>
              <div class="font-display text-sm font-bold text-amber-100 truncate mt-0.5">${slotData.name}</div>
              <div class="text-[10px] text-stone-400 truncate">Lv.${slotData.level || 1} ${racePart}${slotData.className || ""}${subPart} • ${doneCount} Quests</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button data-act="load" class="px-2.5 py-1.5 rounded-lg btn-gold text-[11px] font-display uppercase">▶ Play</button>
            ${slotData.hardcore && (slotData.level || 1) >= MAX_HERO_LEVEL ? `<button data-act="retire" class="px-2 py-1.5 rounded-lg bg-amber-950 hover:bg-amber-900 border border-amber-500/60 text-[10px] font-bold text-amber-200" title="Retire Lv. 20 Hero to Hall of Legends">👑 Retire</button>` : ""}
            ${mode === "modal" && state ? `<button data-act="save" class="px-2 py-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 border border-emerald-600/50 text-[10px] font-semibold text-emerald-200">Save</button>` : ""}
            <button data-act="del" class="px-2 py-1.5 rounded-lg bg-stone-800 hover:bg-red-900 text-[10px] text-stone-400 hover:text-red-200" title="Delete Slot">✕</button>
          </div>`;
        row.querySelector('[data-act="load"]').onclick = () => loadFromSlot(idx);
        const rt = row.querySelector('[data-act="retire"]');
        if (rt) rt.onclick = () => retireHardcoreHero(idx);
        const sb = row.querySelector('[data-act="save"]');
        if (sb) sb.onclick = () => { saveToSlot(idx); renderSlotsModal(); };
        row.querySelector('[data-act="del"]').onclick = () => deleteSlot(idx);
      } else {
        row.className = "p-3 rounded-xl bg-stone-950/60 border border-dashed border-stone-700 flex items-center justify-between gap-2.5";
        row.innerHTML = `
          <div class="flex items-center gap-2.5">
            <span class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-stone-800 text-stone-400">Slot ${idx + 1}</span>
            <span class="text-xs text-stone-500 italic">Empty Hero Slot</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${mode === "modal" && state ? `<button data-act="save" class="px-2.5 py-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 border border-emerald-600/50 text-[11px] font-semibold text-emerald-200">💾 Save Here</button>` : ""}
            <button data-act="new" class="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-amber-900/60 border border-amber-600/40 text-[11px] font-semibold text-amber-200">⚔ Create</button>
          </div>`;
        const sb = row.querySelector('[data-act="save"]');
        if (sb) sb.onclick = () => { saveToSlot(idx); renderSlotsModal(); };
        row.querySelector('[data-act="new"]').onclick = () => {
          activeSaveSlot = idx;
          document.getElementById("modal-slots")?.classList.add("hidden");
          showCreationScreen();
        };
      }
      return row;
    }

    function initLaunchScreen() {
      const list = document.getElementById("launch-slots-list");
      if (!list) return;
      list.innerHTML = "";
      const slots = getSaveSlots();
      slots.forEach((slotData, idx) => {
        list.appendChild(renderSlotRow(slotData, idx, "launch"));
      });
    }

    function renderSlotsModal() {
      const list = document.getElementById("modal-slots-list");
      if (!list) return;
      list.innerHTML = "";
      const slots = getSaveSlots();
      slots.forEach((slotData, idx) => {
        list.appendChild(renderSlotRow(slotData, idx, "modal"));
      });
    }

    function openSlotsModal() {
      renderSlotsModal();
      document.getElementById("modal-slots")?.classList.remove("hidden");
    }

    function applyLoadedState(loaded) {
      if (!loaded || !loaded.name || !loaded.baseStats) {
        throw new Error("Invalid save data format.");
      }
      if (!loaded.townPos) loaded.townPos = { x: 11, y: 11 };
      if (!Array.isArray(loaded.discoveredQuests)) {
        const lvl1Pool = Object.values(ADVENTURES).filter(
          adv => adv && !adv.reqQuest && (adv.recommendedLevel || 1) === 1
        );
        loaded.discoveredQuests = [lvl1Pool.length ? lvl1Pool[Math.floor(Math.random() * lvl1Pool.length)].id : "malakor"];
      }
	  loaded.backpack = compactContainerStacks(loaded.backpack || [], 12);
      applySharedVaultToState(loaded);
      if (loaded.subclassId && SUBCLASS_LEGACY_ID_MAP[loaded.subclassId]) {
        loaded.subclassId = SUBCLASS_LEGACY_ID_MAP[loaded.subclassId];
        const mSub = SUBCLASSES.find(sc => sc && sc.id === loaded.subclassId);
        if (mSub) loaded.subclassName = mSub.name;
      }
      ensureHeroProgressionState(loaded);
      window.OAKHAVEN?.Party?.ensurePartyState?.(loaded, ITEMS_DB);
      state = loaded;
      activeCombat = null;
      showMainScreen();
      if (state.mode === "adventure" && state.activeAdv && ADVENTURES[state.activeAdv.id]) {
        closeBuildingModal();
        document.getElementById("town-hub-view").classList.add("hidden");
        document.getElementById("adventure-view").classList.remove("hidden");
        const page = ADVENTURES[state.activeAdv.id].pages[state.activeAdv.page];
        if (page && page.enemy && !state.activeAdv.defeated.includes(state.activeAdv.page) && !state.activeAdv.dead) {
          initCombat(page.enemy, state.activeAdv.page);
        }
        renderAdvPage({ type: "info", text: `Loaded saved chronicle for ${state.name}.` });
      } else {
        enterTown(currentDistrict || "square", false);
      }
      syncTownPartyFollowers();
      renderSheet();
      renderPartyBar();
      renderLog();
    }

    function saveGame() {
      if (!state) return;
      saveToSlot(activeSaveSlot, false);
    }

    function loadGame() {
      openSlotsModal();
    }

    // Event Listeners
    document.getElementById("char-name").addEventListener("input", () => {
      const valBox = document.getElementById("creation-validation-msg");
      if (valBox && !valBox.classList.contains("hidden")) {
        const missing = getCreationMissingItems();
        if (missing.length === 0) valBox.classList.add("hidden");
        else renderCreationValidation(missing);
      }
    });
    function renderCreationDifficulty() {
      const grid = document.getElementById("creation-difficulty-grid");
      const desc = document.getElementById("creation-difficulty-desc");
      const pill = document.getElementById("creation-difficulty-pill");
      if (!grid) return;
      const cur = DIFFICULTY_MODES[creation.difficulty] || DIFFICULTY_MODES.veteran;
      if (desc) desc.textContent = cur.desc;
      if (pill) pill.textContent = `${cur.icon} ${cur.label} (${cur.short})`;
      grid.innerHTML = "";
      Object.values(DIFFICULTY_MODES).forEach(m => {
        const active = m.id === cur.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `p-2.5 rounded-lg border text-left transition ${
          active
            ? "bg-amber-950/90 border-amber-400 text-amber-100 shadow-md"
            : "bg-stone-900/80 hover:bg-stone-900 border-stone-700/70 text-stone-300"
        }`;
        btn.innerHTML = `
          <div class="font-display text-xs font-bold">${m.icon} ${m.label}</div>
          <div class="text-[10px] ${active ? "text-amber-300" : "text-stone-400"}">${m.short}</div>
        `;
        btn.onclick = () => {
          creation.difficulty = m.id;
          sfx("click");
          renderCreationDifficulty();
        };
        grid.appendChild(btn);
      });
    }

    function renderMenuDifficulty() {
      const grid = document.getElementById("menu-difficulty-grid");
      const desc = document.getElementById("menu-difficulty-desc");
      const badge = document.getElementById("menu-difficulty-badge");
      if (!grid) return;
      const curId = state ? (state.difficulty || "veteran") : (creation.difficulty || "veteran");
      const cur = DIFFICULTY_MODES[curId] || DIFFICULTY_MODES.veteran;
      if (desc) desc.textContent = cur.desc;
      if (badge) badge.textContent = `${cur.icon} ${cur.label}`;
      grid.innerHTML = "";
      Object.values(DIFFICULTY_MODES).forEach(m => {
        const active = m.id === cur.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `px-2 py-2 rounded-lg border text-center transition ${
          active
            ? "bg-amber-950/90 border-amber-400 text-amber-100 font-bold shadow"
            : "bg-stone-900 hover:bg-stone-800 border-stone-700 text-stone-300"
        }`;
        btn.innerHTML = `<div class="text-xs leading-tight">${m.icon} ${m.label}</div><div class="text-[9px] opacity-80">${m.short}</div>`;
        btn.onclick = () => {
          if (state) state.difficulty = m.id;
          else creation.difficulty = m.id;
          sfx("click");
          renderMenuDifficulty();
          renderCreationDifficulty();
          if (state && currentDistrict === "square" && buildingModalOpen) {
            const box = document.getElementById("town-district-content");
            if (box) renderDistrictSquare(box);
          }
          toast(`${m.icon} Campaign Difficulty set to ${m.label}!`, "info");
        };
        grid.appendChild(btn);
      });
    }

    function renderHardcoreToggle() {
      const btn = document.getElementById("btn-toggle-hardcore");
      const titleEl = document.getElementById("hardcore-title");
      const descEl = document.getElementById("hardcore-desc");
      const pillEl = document.getElementById("hardcore-pill");
      if (!btn) return;
      if (creation.hardcore) {
        btn.className = "w-full p-3.5 rounded-xl bg-red-950/85 hover:bg-red-950 border-2 border-red-500/80 text-left flex items-center justify-between gap-3 transition shadow-lg";
        if (titleEl) { titleEl.textContent = "Hardcore Mode: ON (Iron-Will Fortune & Permadeath)"; titleEl.className = "font-display text-sm font-bold text-rose-200"; }
        if (descEl) { descEl.textContent = "Rewards: +20% XP, +25% Gold, Boosted Rare/Boss Drops, & Hall of Legends Legacy Bonus at Lv. 20 (Retire or Fall). Risk: Permadeath & Private Vault."; descEl.className = "text-[11px] text-amber-200/90"; }
        if (pillEl) { pillEl.textContent = "💀 Hardcore"; pillEl.className = "px-2.5 py-1 rounded-full bg-red-900 border border-red-400 text-[10px] font-bold uppercase text-rose-100 shrink-0"; }
      } else {
        btn.className = "w-full p-3.5 rounded-xl bg-stone-950/80 hover:bg-stone-900 border border-stone-700/80 text-left flex items-center justify-between gap-3 transition";
        if (titleEl) { titleEl.textContent = "Hardcore Mode: OFF"; titleEl.className = "font-display text-sm font-bold text-stone-200"; }
        if (descEl) { descEl.textContent = "Standard Hero — Fallen heroes resurrect at the Temple. Toggle ON for Hardcore (+20% XP, +25% Gold, Boosted Rare Loot & Lv. 20 Hall of Legends Legacy Bonus)."; descEl.className = "text-[11px] text-stone-400"; }
        if (pillEl) { pillEl.textContent = "Standard"; pillEl.className = "px-2.5 py-1 rounded-full bg-stone-800 border border-stone-600 text-[10px] font-bold uppercase text-stone-300 shrink-0"; }
      }
    }

    document.getElementById("btn-toggle-hardcore")?.addEventListener("click", () => {
      creation.hardcore = !creation.hardcore;
      renderHardcoreToggle();
      renderCreationDifficulty();
    });
    document.getElementById("btn-retire-hc-hero")?.addEventListener("click", () => retireHardcoreHero(null));
    document.getElementById("btn-hall-of-legends-create")?.addEventListener("click", (e) => {
      e.stopPropagation();
      openHallOfLegendsModal();
    });
    document.getElementById("btn-hall-of-legends-menu")?.addEventListener("click", () => {
      document.getElementById("modal-menu")?.classList.add("hidden");
      openHallOfLegendsModal();
    });
    document.getElementById("close-hall-of-legends")?.addEventListener("click", () => {
      document.getElementById("modal-hall-of-legends")?.classList.add("hidden");
    });
    document.getElementById("modal-hall-of-legends")?.addEventListener("click", (e) => {
      if (e.target.id === "modal-hall-of-legends") document.getElementById("modal-hall-of-legends").classList.add("hidden");
    });
    document.getElementById("btn-begin-game").addEventListener("click", startNewHero);
    document.getElementById("btn-save").addEventListener("click", saveGame);
    document.getElementById("btn-load").addEventListener("click", loadGame);

    // Rules Modal
    document.getElementById("btn-rules").addEventListener("click", () => {
      document.getElementById("modal-rules").classList.remove("hidden");
    });
    document.getElementById("close-rules").addEventListener("click", () => {
      document.getElementById("modal-rules").classList.add("hidden");
    });

    // Export / Import Modal
    document.getElementById("btn-io-modal").addEventListener("click", () => {
      document.getElementById("io-textarea").value = state ? JSON.stringify(state) : "";
      document.getElementById("modal-io").classList.remove("hidden");
    });
    document.getElementById("close-io").addEventListener("click", () => {
      document.getElementById("modal-io").classList.add("hidden");
    });
    document.getElementById("btn-io-copy").addEventListener("click", () => {
      const ta = document.getElementById("io-textarea");
      if (!ta.value.trim()) return toast("No active hero save to copy.", "info");
      ta.select();
      try {
        document.execCommand("copy");
        toast("Save JSON copied to clipboard!", "good");
      } catch (err) {
        toast("Select the text and press Ctrl+C to copy.", "info");
      }
    });
    document.getElementById("btn-io-import").addEventListener("click", () => {
      const raw = document.getElementById("io-textarea").value.trim();
      if (!raw) return toast("Paste a saved JSON string first.", "bad");
      try {
        applyLoadedState(JSON.parse(raw));
        document.getElementById("modal-io").classList.add("hidden");
        toast(`Imported ${state.name}!`, "good");
      } catch (err) {
        toast("Invalid JSON save string.", "bad");
      }
    });

    // Dungeon Merchant Modal
    document.getElementById("btn-open-dungeon-merchant").addEventListener("click", openDungeonMerchant);
    document.getElementById("close-dm").addEventListener("click", () => {
      document.getElementById("modal-dungeon-merchant").classList.add("hidden");
    });

    // New Hero Confirmation Modal
    document.getElementById("btn-new-hero").addEventListener("click", () => {
      document.getElementById("modal-confirm-reset").classList.remove("hidden");
    });
    document.getElementById("cancel-reset").addEventListener("click", () => {
      document.getElementById("modal-confirm-reset").classList.add("hidden");
    });
    document.getElementById("confirm-reset").addEventListener("click", () => {
      document.getElementById("modal-confirm-reset").classList.add("hidden");
      showCreationScreen();
    });

    // Combat Controls
    document.getElementById("btn-c-strike").addEventListener("click", () => combatStrike(false));
    document.getElementById("btn-c-luck").addEventListener("click", () => combatStrike(true));
    document.getElementById("btn-c-potion").addEventListener("click", () => combatItem("potion"));
    document.getElementById("btn-c-bomb").addEventListener("click", () => combatItem("bomb"));
    const btnCTorch = document.getElementById("btn-c-torch");
    if (btnCTorch) btnCTorch.addEventListener("click", () => combatItem("torch"));
    document.getElementById("btn-c-flee").addEventListener("click", combatFlee);

    // D&D 5e VTT Tactical Controls
    const btnCRanged = document.getElementById("btn-c-ranged");
    if (btnCRanged) btnCRanged.addEventListener("click", () => combatRangedStrike());
    const btnVttDash = document.getElementById("btn-vtt-dash");
    if (btnVttDash) btnVttDash.addEventListener("click", () => { if (activeCombat && window.OAKHAVEN?.VTT?.doDash(activeCombat)) renderCombatPanel(); });
    const btnVttDodge = document.getElementById("btn-vtt-dodge");
    if (btnVttDodge) btnVttDodge.addEventListener("click", () => { if (activeCombat && window.OAKHAVEN?.VTT?.doDodge(activeCombat)) renderCombatPanel(); });
    const btnVttDis = document.getElementById("btn-vtt-disengage");
    if (btnVttDis) btnVttDis.addEventListener("click", () => { if (activeCombat && window.OAKHAVEN?.VTT?.doDisengage(activeCombat)) renderCombatPanel(); });
    const btnVttEnd = document.getElementById("btn-vtt-end-turn");
    if (btnVttEnd) btnVttEnd.addEventListener("click", () => { if (activeCombat && window.OAKHAVEN?.VTT?.state?.turn === "hero") endHeroTurn(); });
    const btnVttGrid = document.getElementById("btn-vtt-grid");
    if (btnVttGrid) btnVttGrid.addEventListener("click", () => {
      if (window.OAKHAVEN?.VTT) {
        window.OAKHAVEN.VTT.showGrid = !window.OAKHAVEN.VTT.showGrid;
        btnVttGrid.classList.toggle("text-amber-300", window.OAKHAVEN.VTT.showGrid);
      }
    });

    // Adventure Navigation Controls
    document.getElementById("btn-return-town-victory").addEventListener("click", () => {
      const curAdv = state && state.activeAdv ? ADVENTURES[state.activeAdv.id] : null;
      const exp = state && state.outskirtsExpedition;
      if (curAdv && curAdv.isRandomEncounter && exp && !exp.finaleLaunched && (exp.mode === "trail" || exp.step < exp.total)) {
        return advanceWildernessExpedition();
      }
      if (state) state.outskirtsExpedition = null;
      enterTown("square", false);
    });
    const btnExpReturn = document.getElementById("btn-expedition-return-town");
    if (btnExpReturn) {
      btnExpReturn.addEventListener("click", () => {
        if (state) state.outskirtsExpedition = null;
        addLog("Headed back to Oakhaven with your wilderness haul.", "info");
        enterTown("outskirts", false);
      });
    }
    document.getElementById("btn-resurrect-temple").addEventListener("click", resurrectAtTemple);
    document.getElementById("btn-retreat-town").addEventListener("click", () => {
      state.innBuff = null;
      state.outskirtsExpedition = null;
      addLog("Retreated safely back to Oakhaven.", "info");
      enterTown("square", false);
    });

    // Building Popup Modal Controls
    document.getElementById("btn-exit-building-top").addEventListener("click", closeBuildingModal);
    document.getElementById("btn-exit-building-bottom").addEventListener("click", closeBuildingModal);
    document.getElementById("modal-building").addEventListener("click", (e) => {
      if (e.target.id === "modal-building") closeBuildingModal();
    });
    document.getElementById("btn-reenter-building").addEventListener("click", () => {
      if (window.OAKHAVEN?.Interiors?.active) {
        window.OAKHAVEN.Interiors.exit();
        return;
      }
      if (!state || !state.townPos) return;
      const t = getMapTile(state.townPos.x, state.townPos.y);
      if (TILE_TO_BUILDING[t]) enterTownInterior(TILE_TO_BUILDING[t].id);
    });

    // Menu, Journal & Help Modals (Bottom-Center Dock)
    const menuModal = document.getElementById("modal-menu");
    const helpModal = document.getElementById("modal-help");
    const journalModal = document.getElementById("modal-journal");
    const closeMenu = () => menuModal && menuModal.classList.add("hidden");

    function renderJournalModal() {
      const listEl = document.getElementById("journal-list");
      const badgeEl = document.getElementById("journal-count-badge");
      if (!listEl || !state) return;

      const activeLeads = getActiveBoardLeads();
      const wm = window.OAKHAVEN?.worldMap;

      // Combine recorded journal entries with any legacy completedQuests lacking detailed entries
      const recorded = Array.isArray(state.questJournal) ? [...state.questJournal] : [];
      const seen = new Set(recorded.map(e => e.id));
      Object.entries(state.completedQuests || {}).forEach(([advId, trophy]) => {
        if (seen.has(advId)) return;
        const adv = ADVENTURES[advId];
        let endXp = 0, endGold = 0, endTitle = "Completed";
        if (adv && adv.pages) {
          const endPage = Object.values(adv.pages).find(p => p && p.ending);
          if (endPage && endPage.ending) {
            endXp = endPage.ending.xp || 0;
            endGold = endPage.ending.gold || 0;
            endTitle = endPage.ending.title || "Completed";
          }
        }
        recorded.push({
          id: advId,
          title: adv ? adv.title : advId,
          subtitle: adv ? cleanQuestSubtitle(adv.subtitle) : "",
          endingTitle: endTitle,
          trophy: typeof trophy === "string" ? trophy : "",
          xp: endXp,
          gold: endGold,
          items: [],
          completedAt: null
        });
      });

      if (badgeEl) badgeEl.textContent = `${activeLeads.length} Active • ${recorded.length} Completed`;

      listEl.innerHTML = "";

      // Section 1: Active Rumors & Unsolved Leads (Exploration-driven — no teleport button!)
      const leadsHeader = document.createElement("div");
      leadsHeader.className = "flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-amber-700/35";
      leadsHeader.innerHTML = `
        <h4 class="font-display text-sm font-bold uppercase tracking-wider text-amber-300">🧭 Active Rumors &amp; Leads (${activeLeads.length})</h4>
        <span class="text-[10px] text-stone-400">Explore matching Outskirts paths to find these quests</span>
      `;
      listEl.appendChild(leadsHeader);

      if (activeLeads.length === 0) {
        const emptyLeads = document.createElement("div");
        emptyLeads.className = "p-4 rounded-xl bg-stone-950/90 border border-stone-800 text-center space-y-1";
        emptyLeads.innerHTML = `
          <div class="font-display text-xs font-bold text-amber-200">No Active Rumors Recorded</div>
          <p class="text-[11px] text-stone-400">Talk to patrons at the <strong>Rusty Flagon Tavern</strong> or explore the <strong>Outskirts</strong> to uncover new leads.</p>
        `;
        listEl.appendChild(emptyLeads);
      } else {
        activeLeads.forEach(adv => {
          const biomeId = wm ? wm.inferQuestBiome(adv) : "thornwood";
          const biome = wm?.BIOMES?.[biomeId] || { icon: "🌲", name: "Oakhaven Frontier", dirHint: "Outskirts" };
          const cleanSub = cleanQuestSubtitle(adv.subtitle);
          const card = document.createElement("div");
          card.className = "p-3.5 rounded-xl bg-stone-950/90 border border-amber-600/40 space-y-1.5";
          card.innerHTML = `
            <div class="flex items-start justify-between gap-2">
              <div>
                <h5 class="font-display text-sm font-bold text-amber-200 leading-snug">${adv.title}</h5>
                <div class="text-[11px] text-amber-400/80">${cleanSub ? `${cleanSub} &bull; ` : ""}${adv.difficulty} (Lv. ${adv.recommendedLevel}+)</div>
              </div>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 bg-stone-900 border border-emerald-600/45 text-emerald-200">
                ${biome.icon} ${biome.name}
              </span>
            </div>
            <p class="text-xs text-stone-300 leading-relaxed">${adv.summary}</p>
            <div class="text-[10px] text-stone-400 italic pt-0.5">
              🗺️ Rumored Region: <strong class="text-amber-200/90">${biome.dirHint}</strong> — travel down Outskirts trails to uncover this quest.
            </div>
          `;
          listEl.appendChild(card);
        });
      }

      // Section 2: Completed Chronicles
      const doneHeader = document.createElement("div");
      doneHeader.className = "flex flex-wrap items-center justify-between gap-2 pt-3 pb-1 border-b border-stone-800";
      doneHeader.innerHTML = `
        <h4 class="font-display text-sm font-bold uppercase tracking-wider text-emerald-300">🏆 Completed Chronicles (${recorded.length})</h4>
      `;
      listEl.appendChild(doneHeader);

      if (recorded.length === 0) {
        const emptyDone = document.createElement("div");
        emptyDone.className = "p-5 rounded-xl bg-stone-950/90 border border-stone-800 text-center space-y-1";
        emptyDone.innerHTML = `
          <div class="font-display text-xs font-bold text-stone-300">No Completed Chronicles Yet</div>
          <p class="text-[11px] text-stone-400">Your finished adventures, trophies, and earned relics will be chronicled here.</p>
        `;
        listEl.appendChild(emptyDone);
        return;
      }

      recorded.slice().reverse().forEach(entry => {
        const card = document.createElement("div");
        card.className = "p-4 rounded-xl bg-stone-950/90 border border-amber-700/40 space-y-2";
        const itemBadges = (entry.items || []).map(id => {
          const it = ITEMS_DB[id];
          const label = it ? it.name : id;
          return `<span data-journal-item="${id}" class="px-2 py-0.5 rounded bg-stone-900 border border-amber-700/35 text-[11px] text-amber-100 cursor-help">${label}</span>`;
        }).join("");
        const dateStr = entry.completedAt ? new Date(entry.completedAt).toLocaleDateString() : "";
        card.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div>
              <h4 class="font-display text-base font-bold text-amber-200 leading-snug">${entry.title}</h4>
              ${entry.subtitle ? `<div class="text-[11px] text-stone-400">${entry.subtitle}</div>` : ""}
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold shrink-0 bg-emerald-950 text-emerald-300 border border-emerald-600/50">✓ ${entry.endingTitle}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs pt-1">
            ${entry.trophy ? `<span class="px-2.5 py-0.5 rounded-full bg-amber-950/90 border border-amber-500/45 text-amber-200 font-semibold">🏆 ${entry.trophy}</span>` : ""}
            <span class="px-2.5 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-500/40 text-indigo-200 font-semibold">✨ +${entry.xp || 0} XP</span>
            <span class="px-2.5 py-0.5 rounded-full bg-amber-950/70 border border-amber-600/40 text-amber-300 font-semibold">🪙 +${entry.gold || 0} GP</span>
            ${dateStr ? `<span class="text-[10px] text-stone-500 ml-auto">${dateStr}</span>` : ""}
          </div>
          ${itemBadges ? `<div class="pt-1 border-t border-stone-800/80"><div class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1">Loot &amp; Relics Earned</div><div class="flex flex-wrap gap-1.5">${itemBadges}</div></div>` : ""}
        `;
        card.querySelectorAll("[data-journal-item]").forEach(el => {
          bindItemTooltip(el, el.dataset.journalItem);
        });
        listEl.appendChild(card);
      });
    }

    document.getElementById("btn-open-menu")?.addEventListener("click", () => {
      renderMenuDifficulty();
      menuModal.classList.toggle("hidden");
    });
    document.getElementById("close-menu")?.addEventListener("click", closeMenu);
    menuModal?.addEventListener("click", (e) => { if (e.target.id === "modal-menu") closeMenu(); });

    document.getElementById("btn-journal-modal")?.addEventListener("click", () => {
      closeMenu();
      renderJournalModal();
      journalModal?.classList.remove("hidden");
    });
    document.getElementById("close-journal")?.addEventListener("click", () => journalModal?.classList.add("hidden"));
    journalModal?.addEventListener("click", (e) => { if (e.target.id === "modal-journal") journalModal.classList.add("hidden"); });

    document.getElementById("btn-help-modal")?.addEventListener("click", () => {
      closeMenu();
      if (window.OAKHAVEN?.Manual?.open) {
        window.OAKHAVEN.Manual.open("index");
      } else {
        helpModal?.classList.remove("hidden");
      }
    });
    document.getElementById("close-help")?.addEventListener("click", () => helpModal?.classList.add("hidden"));
    helpModal?.addEventListener("click", (e) => { if (e.target.id === "modal-help") helpModal.classList.add("hidden"); });

    ["btn-save", "btn-load", "btn-io-modal", "btn-rules"].forEach(id => {
      document.getElementById(id)?.addEventListener("click", closeMenu);
    });

    if (window.OAKHAVEN?.Manual?.init) {
      window.OAKHAVEN.Manual.init({
        getGridOn: () => showGridOverlay,
        onToggleGrid: () => {
          showGridOverlay = !showGridOverlay;
          return showGridOverlay;
        }
      });
    } else {
      // Fallback Grid Overlay Toggle
      document.getElementById("btn-toggle-grid")?.addEventListener("click", (e) => {
        showGridOverlay = !showGridOverlay;
        e.target.textContent = showGridOverlay ? "Grid: On" : "Grid: Off";
      });
    }

    document.getElementById("btn-outskirts-landmark")?.addEventListener("click", () => {
      useOutskirtsLandmark();
    });

    // Initialize Walkable Town Interiors Engine
    if (window.OAKHAVEN?.Interiors) {
      window.OAKHAVEN.Interiors.init({
        planCompanionErrand: (compId, locationId) => {
          const comp = state?.party?.find(c => c && c.id === compId);
          return comp ? window.OAKHAVEN?.Party?.planCompanionBuildingErrand?.(comp, locationId, state, getPartyUiContext()) : null;
        },
        getCompanionChat: (compId, locationId, target) => {
          const comp = state?.party?.find(c => c && c.id === compId);
          return comp ? window.OAKHAVEN?.Party?.pickCompanionChatExchange?.(comp, locationId, target, state) : null;
        },
        onCompanionErrandDone: () => {
          renderSheet();
          renderPartyBar();
          if (buildingModalOpen) renderTown();
        },
        onInspectCompanion: (compId) => {
          if (compId) openUnifiedNpcSheet("companion", compId);
        },
        onExit: () => {
          sfx("door");
          if (state && state.mode === "town") {
            bgm("town");
            amb("village");
            state.outskirtsExpedition = null;
            resetTripSkillChecks(state);
          }
          clearPendingPartyMove(true);
          updateMapHud();
        },
        onPathTransition: (nextDef, tz) => {
          sfx("step");
          clearPendingPartyMove(true);
          if (nextDef?.id) ensureWorldTileDiscovered(nextDef.id);
          if (!nextDef || nextDef.id === "outskirts") {
            if (state) state.outskirtsExpedition = null;
            updateMapHud();
            toast("🌲 Back at the Oakhaven Outskirts Trailhead", "info");
            return;
          }

          const zone = WILDERNESS_ZONES.find(wz => wz.id === (tz?.zoneId || nextDef.zoneId)) || WILDERNESS_ZONES[0];
          // Initialize a fresh Trail Expedition when stepping out from the Trailhead
          if (!state.outskirtsExpedition || state.outskirtsExpedition.mode !== "trail") {
            const encountersTarget = 3 + Math.floor(Math.random() * 4); // 3 to 6 encounters
            state.outskirtsExpedition = {
              mode: "trail",
              zoneId: zone.id,
              encountersDone: 0,
              encountersTarget,
              mapsVisited: 0,
              maxMaps: 6,
              step: 0,
              total: encountersTarget,
              currentMapId: nextDef.id,
              spawnDir: tz?.spawnDir || "south",
              usedIndices: [],
              finaleLaunched: false
            };
          }

          const exp = state.outskirtsExpedition;
          exp.zoneId = zone.id;
          exp.currentMapId = nextDef.id;
          exp.spawnDir = tz?.spawnDir || "south";

          // 50% Encounter vs 50% Next Path Map — after 3-6 encounters OR 6 path maps (whichever comes first) -> New Quest!
          const rollEncounter = Math.random() < 0.5;
          if (rollEncounter) {
            exp.encountersDone = (exp.encountersDone || 0) + 1;
            exp.step = exp.encountersDone;
            updateMapHud();
            if (exp.encountersDone >= exp.encountersTarget || exp.mapsVisited >= exp.maxMaps) {
              return launchOutskirtsQuestFinale(zone, exp);
            }
            const enc = buildWildernessEncounter(zone, {
              noQuest: true,
              usedIndices: exp.usedIndices,
              step: exp.encountersDone,
              total: exp.encountersTarget
            });
            if (enc._builderIdx != null) exp.usedIndices.push(enc._builderIdx);
            enc.subtitle = `Trail Encounter ${exp.encountersDone} of ${exp.encountersTarget} • ${(enc.subtitle || zone.name).replace(/^Encounter \d+ of \d+ • /, "")}`;
            ADVENTURES._wilderness_encounter = enc;
            runOutskirtsTransition(
              { icon: "⚔️", title: enc.title || "Encounter on the Trail!", subtitle: `${zone.name} • Road Encounter ${exp.encountersDone} of ${exp.encountersTarget}` },
              () => {
                window.OAKHAVEN.Interiors.active = false;
                startAdventure("_wilderness_encounter");
              }
            );
            return;
          }

          // 50% Path Battle Map outcome
          exp.mapsVisited = (exp.mapsVisited || 0) + 1;

          // Outskirts Wilderness Skill Perks (Herbalism forage, Tracking trails, Survival campcraft)
          const trailFinds = [];
          if (partyHasSkill("Herbalism") && Math.random() < 0.40) {
            const herbPool = ["glowcap_spores", "alchemical_oil", "frost_essence", "sea_salt", "health_potion"];
            const herbId = herbPool[Math.floor(Math.random() * herbPool.length)];
            if (ITEMS_DB[herbId] && (addToPack(herbId, 1, { silent: true }) || addItemToAnyStashTab(herbId, 1) > 0)) {
              trailFinds.push(`🌿 Herbalism foraged ${ITEMS_DB[herbId].name}`);
            }
          }
          if (partyHasSkill("Tracking") && Math.random() < 0.30) {
            const trackPool = ["iron_ore", "bone_dust", "shadow_essence", "runed_shards"];
            if ((state.level || 1) >= 10) trackPool.push("dragonscale_scrap");
            const matId = trackPool[Math.floor(Math.random() * trackPool.length)];
            if (ITEMS_DB[matId] && (addToPack(matId, 1, { silent: true }) || addItemToAnyStashTab(matId, 1) > 0)) {
              trailFinds.push(`🐾 Tracking found ${ITEMS_DB[matId].name}`);
            }
          }
          if (partyHasSkill("Survival")) {
            const sd = getDerived(state);
            const hGain = Math.max(1, Math.round(sd.maxHp * 0.15));
            const mGain = Math.max(1, Math.round(sd.maxMp * 0.15));
            if (state.hp < sd.maxHp || state.mp < sd.maxMp) {
              state.hp = Math.min(sd.maxHp, (state.hp || 0) + hGain);
              state.mp = Math.min(sd.maxMp, (state.mp || 0) + mGain);
              trailFinds.push(`🏕️ Survival recovered +${hGain} HP / +${mGain} MP`);
            }
            const PartyMod = window.OAKHAVEN?.Party;
            (state.party || []).forEach(comp => {
              if (!comp || comp.downed || (comp.hp || 0) <= 0 || !PartyMod?.getCompanionDerived) return;
              const cd = PartyMod.getCompanionDerived(comp, ITEMS_DB);
              comp.hp = Math.min(cd.maxHp, comp.hp + Math.max(1, Math.round(cd.maxHp * 0.15)));
              comp.mp = Math.min(cd.maxMp, comp.mp + Math.max(1, Math.round(cd.maxMp * 0.15)));
            });
          }
          if (trailFinds.length) {
            addLog(trailFinds.join(" • "), "good");
            toast(trailFinds.join(" • "), "gold");
            renderSheet();
            renderPartyBar();
          }

          updateMapHud();
          if (exp.mapsVisited >= exp.maxMaps || exp.encountersDone >= exp.encountersTarget) {
            toast(`✨ ${nextDef.icon || "🌲"} ${nextDef.name} (${exp.mapsVisited}/${exp.maxMaps}) — You spot a hidden frontier quest!`, "gold");
            setTimeout(() => {
              if (window.OAKHAVEN?.Interiors?.active && state?.mode === "town") {
                launchOutskirtsQuestFinale(zone, exp);
              }
            }, 450);
            return;
          }
          toast(`${nextDef.icon || "🌲"} ${nextDef.name} (🗺️ ${exp.mapsVisited}/${exp.maxMaps} Maps • ⚔️ ${exp.encountersDone}/${exp.encountersTarget} Enc.)`, "info");
        },
        hasPerceptionSkill: () => {
          if (!state) return false;
          if (Array.isArray(state.skills) && state.skills.includes("Perception")) return true;
          return (state.party || []).some(c => c && !c.downed && (c.hp || 0) > 0 && Array.isArray(c.skills) && c.skills.includes("Perception"));
        },
        companionHasPerception: (compId) => {
          const comp = (state?.party || []).find(c => c && c.id === compId);
          return !!(comp && !comp.downed && (comp.hp || 0) > 0 && Array.isArray(comp.skills) && comp.skills.includes("Perception"));
        },
        getSeenOutskirtsEncounters: () => (state && Array.isArray(state.seenOutskirtsEncounters) ? state.seenOutskirtsEncounters : []),
        onRandomMapEncounter: (enc, mapId, heroX, heroY) => {
          if (!state || !enc) return;
          const adv = window.OAKHAVEN?.OutskirtsEncounters?.buildEncounterAdventure?.(
            enc,
            state.level || 1,
            window.OAKHAVEN?.Interiors?.def?.name || "Oakhaven Outskirts"
          );
          if (!adv) return;
          if (!Array.isArray(state.seenOutskirtsEncounters)) state.seenOutskirtsEncounters = [];
          if (!state.seenOutskirtsEncounters.includes(enc.id)) {
            state.seenOutskirtsEncounters.push(enc.id);
          }
          if (state.seenOutskirtsEncounters.length >= (window.OAKHAVEN?.OutskirtsEncounters?.LIST?.length || 30)) {
            state.seenOutskirtsEncounters = [enc.id];
          }
          state.outskirtsReturnSpot = { mapId, x: heroX, y: heroY, skipRandomRoll: true };
          ADVENTURES._wilderness_encounter = adv;
          sfx(enc.kind === "ambush" ? "sword" : "scroll");
          addLog(`Outskirts encounter: ${enc.entry?.title || adv.title}!`, "gold");
          runOutskirtsTransition(
            {
              icon: enc.entry?.icon || (enc.kind === "ambush" ? "⚔️" : "✨"),
              title: enc.entry?.title || adv.title,
              subtitle: enc.kind === "ambush" ? "Ambush! Prepare for battle!" : (enc.entry?.subtitle || "Outskirts Discovery")
            },
            () => {
              window.OAKHAVEN.Interiors.active = false;
              startAdventure("_wilderness_encounter");
            }
          );
        },
        isSceneCompleted: (sceneId) => !!(state?.completedTileScenes?.[sceneId]),
        onSceneTrigger: (sz, mapId, heroX, heroY) => {
          if (!state || !sz || !sz.sceneId) return;
          if (!state.completedTileScenes || typeof state.completedTileScenes !== "object") {
            state.completedTileScenes = {};
          }
          if (state.completedTileScenes[sz.sceneId]) return; // Strictly one-time per character!
          const enc = window.OAKHAVEN?.worldMap?.buildTileSceneEncounter?.(sz.sceneId, state.level || 1);
          if (!enc) return;

          // Mark completed for this character & record exact return tile + (x, y) coordinates
          state.completedTileScenes[sz.sceneId] = true;
          state.outskirtsReturnSpot = { mapId, x: heroX, y: heroY };
          ADVENTURES._wilderness_encounter = enc;
          sfx("step");
          addLog(`Discovered unique frontier scene: ${enc.title}!`, "gold");
          runOutskirtsTransition(
            { icon: sz.icon || "✨", title: enc.title, subtitle: `${sz.label || "Unique Scene"} • Exploring closer...` },
            () => {
              window.OAKHAVEN.Interiors.active = false;
              startAdventure("_wilderness_encounter");
            }
          );
        },
        onInteract: (npc) => {
          const act = npc.action || {};
          if (act.type === "market") {
            currentShop = act.shop || "armory";
            openBuildingModal("market", { focusNpc: npc });
          } else if (act.type === "tavern") {
            openBuildingModal("tavern", { focusNpc: npc, patronId: act.patronId || null, tavernMode: act.mode || null });
          } else if (act.type === "forge") {
            if (act.cat) currentForgeTab = act.cat;
            openBuildingModal("forge", { focusNpc: npc });
          } else if (act.type === "outskirts") {
            if (act.zoneId) {
              const z = WILDERNESS_ZONES.find(wz => wz.id === act.zoneId);
              if (z) {
                window.OAKHAVEN.Interiors.active = false;
                startWildernessExpedition(z);
                return;
              }
            }
            openBuildingModal("outskirts", { focusNpc: npc });
          } else if (act.type) {
            openBuildingModal(act.type, { focusNpc: npc });
          }
        },
        getHeroToken: () => {
          if (!state) return null;
          const p = getHeroTokenPaths(state);
          return getTokenImg(p.primarySrc, p.fallbackSrc);
        },
        getTavernPatrons: () => {
          if (!state) return [];
          if (!Array.isArray(state.tavernPatrons) || !state.tavernPatrons.length) rollTavernPatrons();
          // Safety net: if Quest Board has no active leads, guarantee a fresh quest-giver patron in the Inn
          if (getActiveBoardLeads().length === 0) {
            const hasFresh = (state.tavernPatrons || []).some(id => {
              const n = TAVERN_NPCS.find(x => x.id === id);
              return n && n.discoverQuest && !state.discoveredQuests.includes(n.discoverQuest) && !state.completedQuests[n.discoverQuest];
            });
            if (!hasFresh) rollTavernPatrons();
          }
          const visible = TAVERN_NPCS.filter(npc =>
            npc.id !== "bram" &&
            (state.tavernPatrons || []).includes(npc.id) &&
            (!npc.reqQuest || !!state.completedQuests[npc.reqQuest])
          );
          return visible.map(p => ({
            id: p.id,
            name: p.name,
            role: p.role || "Frontier Traveler",
            icon: p.icon || "📜",
            hasNewLead: !!(p.discoverQuest && !state.discoveredQuests.includes(p.discoverQuest) && !state.completedQuests[p.discoverQuest])
          }));
        },
        getTavernTravelers: () => {
          if (!state) return [];
          window.OAKHAVEN?.Party?.ensurePartyState?.(state, ITEMS_DB);
          if (!state.tavernAdventurers || state.tavernAdventurers.length === 0) {
            window.OAKHAVEN?.Party?.rollTavernAdventurers?.(state, getPartyUiContext());
          }
          return (state.tavernAdventurers || []).map(t => ({
            id: t.id,
            name: t.name,
            raceName: t.raceName,
            className: t.className,
            portraitSrc: t.portraitSrc,
            fallbackSrc: t.fallbackSrc,
            bark: t.bark
          }));
        },
        getPartyCompanions: () => (state?.party || []),
        sfx,
        isBlocked: () => outskirtsTransitioning || isAnyBlockingModalOpen()
      });
    }

    const townCanvasEl = document.getElementById("town-map-canvas");
    document.getElementById("btn-mobile-cam-mode")?.addEventListener("click", () => {
      townCameraMode = townCameraMode === "follow" ? "fit" : "follow";
      townCameraManualPan = false;
      townCameraOx = null;
      renderTownMapCanvas(performance.now());
    });

    function getTownMapVirtualRect(canvasEl) {
      const rect = canvasEl.getBoundingClientRect();
      const vp = lastTownViewport;
      if (vp && vp.drawW > 1 && vp.drawH > 1) {
        return {
          left: rect.left + vp.ox,
          top: rect.top + vp.oy,
          width: vp.drawW,
          height: vp.drawH
        };
      }
      return rect;
    }

    // 1-Finger Drag-to-Pan on portrait mobile screens (suppresses accidental tap while dragging)
    let townDragActive = false;
    let townDragMoved = false;
    let townDragStartX = 0;
    let townDragStartOx = 0;

    townCanvasEl.addEventListener("pointerdown", (e) => {
      if (!lastTownViewport.isPortrait || townCameraMode !== "follow") return;
      townDragActive = true;
      townDragMoved = false;
      townDragStartX = e.clientX;
      townDragStartOx = lastTownViewport.ox;
    });

    townCanvasEl.addEventListener("pointermove", (e) => {
      if (townDragActive) {
        const dx = e.clientX - townDragStartX;
        if (Math.abs(dx) > 8) {
          townDragMoved = true;
          townCameraManualPan = true;
          const minOx = Math.min(0, mapCanvasCachedW - lastTownViewport.drawW);
          townCameraOx = Math.max(minOx, Math.min(0, townDragStartOx + dx));
        }
        return;
      }
      const mapRect = getTownMapVirtualRect(e.currentTarget);
      if (window.OAKHAVEN?.Interiors?.active) {
        const overNpc = window.OAKHAVEN.Interiors.handleHover(e.clientX, e.clientY, mapRect);
        e.currentTarget.style.cursor = overNpc ? "pointer" : "crosshair";
      } else {
        const nx = (e.clientX - mapRect.left) / mapRect.width;
        const ny = (e.clientY - mapRect.top) / mapRect.height;
        e.currentTarget.style.cursor = (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1 && getTownBuildingHitbox(nx, ny)) ? "pointer" : "crosshair";
      }
    });

    const endTownDrag = () => { townDragActive = false; };
    townCanvasEl.addEventListener("pointerup", endTownDrag);
    townCanvasEl.addEventListener("pointercancel", endTownDrag);

    let lastOutskirtsTap = { ts: 0, x: 0, y: 0 };
    townCanvasEl.addEventListener("click", (e) => {
      if (townDragMoved) {
        townDragMoved = false;
        return;
      }
      townCameraManualPan = false;
      const mapRect = getTownMapVirtualRect(e.currentTarget);
      if (pendingPartyMoveCompId) {
        const moveCompId = pendingPartyMoveCompId;
        clearPendingPartyMove(false);
        let moveRes = null;
        if (window.OAKHAVEN?.Interiors?.active && typeof window.OAKHAVEN.Interiors.handleMoveCommandClick === "function") {
          moveRes = window.OAKHAVEN.Interiors.handleMoveCommandClick(moveCompId, e.clientX, e.clientY, mapRect);
        } else {
          const nxM = (e.clientX - mapRect.left) / mapRect.width;
          const nyM = (e.clientY - mapRect.top) / mapRect.height;
          if (nxM >= 0 && nxM <= 1 && nyM >= 0 && nyM <= 1) {
            moveRes = commandTownCompanionMove(moveCompId, Math.floor(nxM * MAP_COLS), Math.floor(nyM * MAP_ROWS));
          }
        }
        sfx("click");
        if (moveRes?.ok) {
          toast(`📍 Moving ${moveRes.name} to (${moveRes.x}, ${moveRes.y}).`, "info");
        } else {
          toast("Couldn't find a walkable path there.", "bad");
        }
        renderPartyBar();
        return;
      }
      if (window.OAKHAVEN?.Interiors?.active) {
        if (window.OAKHAVEN.Interiors.isOutskirtsMap?.()) {
          const now = performance.now();
          if (now - lastOutskirtsTap.ts <= 360 && Math.hypot(e.clientX - lastOutskirtsTap.x, e.clientY - lastOutskirtsTap.y) <= 44) {
            lastOutskirtsTap = { ts: 0, x: 0, y: 0 };
            window.OAKHAVEN.Interiors.stopWalk();
            const res = window.OAKHAVEN.Interiors.recallParty();
            sfx("click");
            toast(res.anyRecalled
              ? "📣 Party recalled! Companions are regrouping into formation."
              : "📣 Party is already regrouped in formation with you.", "info");
            updateMapHud();
            renderPartyBar();
            return;
          }
          lastOutskirtsTap = { ts: now, x: e.clientX, y: e.clientY };
        }
        window.OAKHAVEN.Interiors.handleClick(e.clientX, e.clientY, mapRect);
        updateMapHud();
        return;
      }
      const nx = (e.clientX - mapRect.left) / mapRect.width;
      const ny = (e.clientY - mapRect.top) / mapRect.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
      const hit = getTownBuildingHitbox(nx, ny);
      if (hit) {
        walkToTile(hit.door.x, hit.door.y);
        return;
      }
      const tx = Math.floor(nx * MAP_COLS);
      const ty = Math.floor(ny * MAP_ROWS);
      walkToTile(tx, ty);
    });

    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "Escape") {
        if (clearPendingPartyMove(true)) {
          e.preventDefault();
          toast("Cancelled Move order.", "info");
          return;
        }
        const hallLegends = document.getElementById("modal-hall-of-legends");
        const sheetHelp = document.getElementById("modal-sheet-help");
        const skillPicker = document.getElementById("modal-skill-check-picker");
        const sheet = document.getElementById("sheet-sidebar");
        if (hallLegends && !hallLegends.classList.contains("hidden")) { hallLegends.classList.add("hidden"); return; }
        if (sheetHelp && !sheetHelp.classList.contains("hidden")) { sheetHelp.classList.add("hidden"); return; }
        if (skillPicker && !skillPicker.classList.contains("hidden")) { skillPicker.classList.add("hidden"); return; }
        if (journalModal && !journalModal.classList.contains("hidden")) { journalModal.classList.add("hidden"); return; }
        if (helpModal && !helpModal.classList.contains("hidden")) { helpModal.classList.add("hidden"); return; }
        if (menuModal && !menuModal.classList.contains("hidden")) { menuModal.classList.add("hidden"); return; }
        if (sheet && !sheet.classList.contains("hidden")) { closeCharacterSheet(); return; }
        if (buildingModalOpen) { e.preventDefault(); closeBuildingModal(); return; }
        if (window.OAKHAVEN?.Interiors?.active) { e.preventDefault(); window.OAKHAVEN.Interiors.exit(); return; }
      }

      if (!state || state.mode !== "town" || buildingModalOpen) return;
      const anyModalOpen = ["modal-hall-of-legends", "modal-sheet-help", "modal-skill-check-picker", "modal-rules", "modal-io", "modal-confirm-reset", "modal-menu", "modal-help", "modal-journal", "sheet-sidebar"].some(
        id => { const el = document.getElementById(id); return el && !el.classList.contains("hidden"); }
      );
      if (anyModalOpen) return;

      const key = e.key.toLowerCase();
      if (window.OAKHAVEN?.Interiors?.active) {
        const TI = window.OAKHAVEN.Interiors;
        if (key === "arrowup" || key === "w")         { e.preventDefault(); TI.stopWalk(); TI.moveHero(0, -1); updateMapHud(); }
        else if (key === "arrowdown" || key === "s")  { e.preventDefault(); TI.stopWalk(); TI.moveHero(0, 1); updateMapHud(); }
        else if (key === "arrowleft" || key === "a")  { e.preventDefault(); TI.stopWalk(); TI.moveHero(-1, 0); updateMapHud(); }
        else if (key === "arrowright" || key === "d") { e.preventDefault(); TI.stopWalk(); TI.moveHero(1, 0); updateMapHud(); }
        else if (key === "r") {
          e.preventDefault();
          TI.stopWalk();
          const res = TI.recallParty();
          sfx("click");
          toast(res.anyRecalled ? "📣 Party recalled to formation!" : "📣 Party is already regrouped with you.", "info");
          updateMapHud();
          renderPartyBar();
        }
        else if (key === "enter" || key === " ")      { e.preventDefault(); TI.interactNearest(); }
        return;
      }

      if (key === "arrowup" || key === "w")    { e.preventDefault(); stopAutoWalk(); movePlayer(0, -1); }
      else if (key === "arrowdown" || key === "s")  { e.preventDefault(); stopAutoWalk(); movePlayer(0, 1); }
      else if (key === "arrowleft" || key === "a")  { e.preventDefault(); stopAutoWalk(); movePlayer(-1, 0); }
      else if (key === "arrowright" || key === "d") { e.preventDefault(); stopAutoWalk(); movePlayer(1, 0); }
      else if (key === "r") {
        e.preventDefault();
        stopAutoWalk();
        const res = recallTownParty();
        sfx("click");
        toast(res.anyRecalled ? "📣 Party recalled to formation!" : "📣 Party is already regrouped with you.", "info");
        renderPartyBar();
      }
      else if (key === "enter" || key === " ") {
        const t = getMapTile(state.townPos.x, state.townPos.y);
        if (TILE_TO_BUILDING[t]) {
          e.preventDefault();
          enterTownInterior(TILE_TO_BUILDING[t].id);
        }
      }
    });

    // Character Sheet Tabs
    document.querySelectorAll(".sheet-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        hideItemTooltip(true);
        setSheetTab(btn.dataset.tab);
      });
    });

    // Character Sheet Modal Toggle (Bottom-Center Dock)
    const sidebar = document.getElementById("sheet-sidebar");
    document.getElementById("btn-toggle-sheet")?.addEventListener("click", () => {
      if (sidebar.classList.contains("hidden") || sheetView.mode !== "hero") {
        sheetView = { mode: "hero", id: null };
        renderSheet();
        sidebar.classList.remove("hidden");
      } else {
        closeCharacterSheet();
      }
    });
    document.getElementById("btn-close-mobile-sheet")?.addEventListener("click", () => {
      closeCharacterSheet();
    });
    sidebar?.addEventListener("click", (e) => {
      if (e.target.id === "sheet-sidebar") closeCharacterSheet();
    });
    const sheetHelpModal = document.getElementById("modal-sheet-help");
    document.getElementById("btn-sheet-help")?.addEventListener("click", () => {
      sheetHelpModal?.classList.remove("hidden");
    });
    document.getElementById("close-sheet-help")?.addEventListener("click", () => sheetHelpModal?.classList.add("hidden"));
    document.getElementById("close-sheet-help-btn")?.addEventListener("click", () => sheetHelpModal?.classList.add("hidden"));
    sheetHelpModal?.addEventListener("click", (e) => { if (e.target.id === "modal-sheet-help") sheetHelpModal.classList.add("hidden"); });

    // Launch Screen & 5-Slot Save Modal Controls
    document.getElementById("btn-launch-new")?.addEventListener("click", () => {
      const slots = getSaveSlots();
      const firstEmpty = slots.findIndex(s => !s);
      activeSaveSlot = firstEmpty >= 0 ? firstEmpty : 0;
      showCreationScreen();
    });
    document.getElementById("btn-launch-import")?.addEventListener("click", () => {
      document.getElementById("io-textarea").value = "";
      document.getElementById("modal-io").classList.remove("hidden");
    });
    const slotsModal = document.getElementById("modal-slots");
    document.getElementById("close-slots")?.addEventListener("click", () => slotsModal?.classList.add("hidden"));
    slotsModal?.addEventListener("click", (e) => { if (e.target.id === "modal-slots") slotsModal.classList.add("hidden"); });

    // Refresh Launch Screen, Slots Modal, and live Shared Account Vault whenever Firebase Cloud Sync pulls data
    if (window.OAKHAVEN_CLOUD) {
      window.OAKHAVEN_CLOUD.onSlotsUpdated(() => {
        initLaunchScreen();
        renderSlotsModal();
        if (state) {
          applySharedVaultToState(state);
          renderSheet();
          if (buildingModalOpen && (currentDistrict === "stash" || currentDistrict === "forge")) {
            renderTown();
          }
        }
      });
    }

    function enableMouseDragScroll(el) {
      if (!el || el._dragScrollBound) return;
      el._dragScrollBound = true;
      let isDown = false;
      let didDrag = false;
      let startX = 0;
      let startScrollLeft = 0;
      let suppressClickUntil = 0;

      el.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        if (e.target?.closest?.('[draggable="true"]')) return;
        if (el.scrollWidth <= el.clientWidth + 1) return;
        isDown = true;
        didDrag = false;
        startX = e.clientX;
        startScrollLeft = el.scrollLeft;
      });

      window.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        const dx = e.clientX - startX;
        if (!didDrag && Math.abs(dx) > 5) {
          didDrag = true;
          el.classList.add("is-dragging");
        }
        if (didDrag) {
          el.scrollLeft = startScrollLeft - dx;
          e.preventDefault();
        }
      });

      const stopDrag = () => {
        if (!isDown) return;
        if (didDrag) suppressClickUntil = performance.now() + 100;
        isDown = false;
        didDrag = false;
        el.classList.remove("is-dragging");
      };
      window.addEventListener("mouseup", stopDrag);
      window.addEventListener("blur", stopDrag);

      el.addEventListener("click", (e) => {
        if (performance.now() < suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);

      el.addEventListener("wheel", (e) => {
        if (el.scrollWidth <= el.clientWidth + 1) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          el.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    }

    document.querySelectorAll(".drag-scroll-x").forEach(enableMouseDragScroll);

    // Initialize Narrator UI, Launch Screen & queue Town Theme music
    window.OAKHAVEN_NARRATOR?.initUI();
    bgm("town");
    initLaunchScreen();
  })();
