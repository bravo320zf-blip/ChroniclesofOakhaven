/* ============================================================
   CHRONICLES OF OAKHAVEN — AUTONOMOUS PARTY & TAVERN RECRUITS
   Handles NPC adventurer generation (1-in-5 tavern recruit roll),
   bottom Baldur's Gate / Icewind Dale party portrait bar,
   5-slot Shared Party Pouch, long-press drag-to-portrait equip/use,
   long-press companion equipment sheet, autonomous XP leveling,
   and 50 GP/companion end-of-quest upkeep settlement.
   ============================================================ */
(function (global) {
  "use strict";

  const MAX_COMPANIONS = 5;
  const SHARED_POUCH_SLOTS = 5;
  const COMPANION_INV_SLOTS = 20;
  const UPKEEP_PER_COMPANION = 50;
  const EQUIP_SLOT_SET = new Set(["weapon", "armor", "offhand", "accessory", "cloak"]);
  const BRAM_TIP_COST = 10;
  const RECRUIT_GEAR_TIER_VERSION = 2;
  const SKILL_CHECKS_PER_TRIP = 2;

  const CLASS_STAT_PROFILE = {
    warrior:   { base: { might: 6, agility: 4, arcana: 2, spirit: 3, luck: 3 }, order: ["might", "agility", "spirit", "luck", "arcana"], role: "Vanguard" },
    barbarian: { base: { might: 7, agility: 4, arcana: 1, spirit: 3, luck: 3 }, order: ["might", "agility", "luck", "spirit", "arcana"], role: "Berserker" },
    paladin:   { base: { might: 5, agility: 3, arcana: 2, spirit: 5, luck: 3 }, order: ["might", "spirit", "agility", "luck", "arcana"], role: "Templar" },
    monk:      { base: { might: 4, agility: 6, arcana: 2, spirit: 4, luck: 2 }, order: ["agility", "spirit", "might", "luck", "arcana"], role: "Brawler" },
    rogue:     { base: { might: 3, agility: 6, arcana: 2, spirit: 2, luck: 5 }, order: ["agility", "luck", "might", "spirit", "arcana"], role: "Skirmisher" },
    ranger:    { base: { might: 4, agility: 6, arcana: 2, spirit: 3, luck: 3 }, order: ["agility", "might", "spirit", "luck", "arcana"], role: "Marksman" },
    arcanist:  { base: { might: 2, agility: 3, arcana: 7, spirit: 4, luck: 2 }, order: ["arcana", "spirit", "agility", "luck", "might"], role: "Evoker" },
    sorcerer:  { base: { might: 2, agility: 4, arcana: 6, spirit: 3, luck: 3 }, order: ["arcana", "agility", "spirit", "luck", "might"], role: "Spellweaver" },
    warlock:   { base: { might: 2, agility: 4, arcana: 6, spirit: 4, luck: 2 }, order: ["arcana", "agility", "spirit", "luck", "might"], role: "Hexblade" },
    witch:     { base: { might: 2, agility: 3, arcana: 6, spirit: 4, luck: 3 }, order: ["arcana", "spirit", "luck", "agility", "might"], role: "Hexer" },
    cleric:    { base: { might: 4, agility: 2, arcana: 3, spirit: 6, luck: 3 }, order: ["spirit", "might", "arcana", "luck", "agility"], role: "Healer" },
    druid:     { base: { might: 3, agility: 3, arcana: 4, spirit: 6, luck: 2 }, order: ["spirit", "arcana", "might", "agility", "luck"], role: "Warden" },
    bard:      { base: { might: 2, agility: 5, arcana: 3, spirit: 5, luck: 3 }, order: ["spirit", "agility", "arcana", "luck", "might"], role: "Minstrel" },
    theurge:   { base: { might: 2, agility: 3, arcana: 5, spirit: 6, luck: 2 }, order: ["spirit", "arcana", "agility", "luck", "might"], role: "Mystic" }
  };

  const CASTER_CLASSES = new Set(["arcanist", "sorcerer", "warlock", "witch", "cleric", "druid", "bard", "theurge"]);
  const RANGED_CLASSES = new Set(["arcanist", "sorcerer", "warlock", "witch", "ranger", "bard", "theurge"]);
  const HEALER_CLASSES = new Set(["cleric", "druid", "paladin", "bard", "theurge"]);

  const FIRST_NAMES = [
    "Torvald", "Astrid", "Garrick", "Isolde", "Veyra", "Corvin", "Bramwell", "Seraphina",
    "Dorian", "Kaelen", "Freya", "Theron", "Maren", "Soren", "Lyanna", "Rurik",
    "Vesper", "Aldric", "Nyx", "Caelum", "Yara", "Fenris", "Elara", "Draven",
    "Sigrid", "Gideon", "Tamsin", "Orin", "Sabine", "Halvor", "Brielle", "Leoric"
  ];
  const EPITHETS = [
    "Stonehand", "Ashwind", "Ironbrow", "Dawnstrider", "Duskblade", "Briarborn",
    "Frostveil", "Crowwatch", "Emberheart", "Galewalker", "Blackthorn", "Silverpike",
    "Mosscloak", "Oakhaven", "Redwater", "Starfall", "Hearthsteel", "Grimward"
  ];

  const GENERIC_BARKS = [
    "Ale's warmer than the Crossroads tonight, friend. Pull up a stool if you're resting.",
    "Seen plenty of strange banners along the Margreve road this week. Keep your blade oiled.",
    "I'm only here for a hot meal and dry boots before sunrise.",
    "They say old towers out past the Saltfang Cliffs still hum when the moon rises.",
    "Bram waters the stout less than most innkeepers, I'll give him that much."
  ];
  const RECRUIT_BARKS = [
    "I'm between contracts right now and tired of drinking alone. Looking to fill out a proper company?",
    "Word is you're heading past the town walls. My steel and pack are ready if you've coin for my share.",
    "A lone traveler feeds the wolves. Say the word and inspect my gear — I'll march at your flank.",
    "My last company disbanded at Zobeck. Pay my modest sign-on fee at the inn, and my blade is yours for the road."
  ];

  const PERSONALITY_TRAITS = [
    "Boisterous", "Stoic", "Scholarly", "Witty", "Devout", "Mercenary", "Kindhearted", "Restless"
  ];

  const COMPANION_BUILDS = {
    warrior: [
      { id: "bulwark_tank", name: "Iron Bulwark", icon: "🛡️", statOrder: ["might", "spirit", "agility", "luck", "arcana"], preferredWeapons: /(sword|axe|mace|hammer|flail|spear|halberd)/, preferShield: true, preferArmor: "heavy", preferSpells: /(shield|ward|aegis|mend)/, stance: "guard", blurb: "Anchors the front line with heavy plate, shield, and steadfast defense." },
      { id: "greatsword_slayer", name: "Vanguard Cleaver", icon: "⚔️", statOrder: ["might", "agility", "luck", "spirit", "arcana"], preferredWeapons: /(greatsword|greataxe|maul|halberd|blade|sword)/, preferShield: false, preferArmor: "heavy", preferSpells: /(strike|cleave|smite)/, stance: "aggressive", blurb: "Hunts high-impact blades and raw Might to break enemy lines fast." }
    ],
    barbarian: [
      { id: "blood_reaver", name: "Storm Reaver", icon: "🪓", statOrder: ["might", "agility", "luck", "spirit", "arcana"], preferredWeapons: /(axe|greataxe|maul|hammer|cleaver|sword)/, preferShield: false, preferArmor: "light", preferSpells: /(fury|rage)/, stance: "aggressive", blurb: "Stacks Might and brutal two-handed steel to smash foes first." },
      { id: "warden_fury", name: "Ironhide Brawler", icon: "🐺", statOrder: ["might", "spirit", "agility", "luck", "arcana"], preferredWeapons: /(axe|hammer|spear|club|mace)/, preferShield: true, preferArmor: "heavy", preferSpells: /(mend|ward)/, stance: "balanced", blurb: "Balances fierce strikes with toughness and survivability." }
    ],
    paladin: [
      { id: "dawn_bastion", name: "Dawn Bastion", icon: "☀️", statOrder: ["might", "spirit", "agility", "luck", "arcana"], preferredWeapons: /(sword|mace|hammer|flail|lance)/, preferShield: true, preferArmor: "heavy", preferSpells: /(heal|mend|radiant|sun|smite|holy|bless|shield)/, stance: "guard", blurb: "Guards the Hero with radiant blessings, plate, and shield." },
      { id: "oath_crusader", name: "Radiant Crusader", icon: "⚖️", statOrder: ["might", "spirit", "luck", "agility", "arcana"], preferredWeapons: /(greatsword|hammer|halberd|sword|mace)/, preferShield: false, preferArmor: "heavy", preferSpells: /(smite|sun|holy|flame|light)/, stance: "aggressive", blurb: "Channels Spirit and Might into sacred martial smites." }
    ],
    monk: [
      { id: "wind_striker", name: "Gale Striker", icon: "💨", statOrder: ["agility", "spirit", "might", "luck", "arcana"], preferredWeapons: /(staff|quarterstaff|knuckle|cestus|dagger|spear|club)/, preferShield: false, preferArmor: "light", preferSpells: /(wind|dash|mend|shield)/, stance: "aggressive", blurb: "Relies on high Agility dodge and swift relentless strikes." },
      { id: "lotus_ascetic", name: "Lotus Ascetic", icon: "🪷", statOrder: ["spirit", "agility", "might", "luck", "arcana"], preferredWeapons: /(staff|quarterstaff|spear|mace|dagger)/, preferShield: false, preferArmor: "robe", preferSpells: /(heal|mend|ward|light|serene)/, stance: "balanced", blurb: "Blends inner Spirit discipline with agile evasion." }
    ],
    rogue: [
      { id: "shadow_assassin", name: "Shadow Assassin", icon: "🗡️", statOrder: ["agility", "luck", "might", "spirit", "arcana"], preferredWeapons: /(dagger|shortsword|rapier|dirk|stiletto|blade)/, preferShield: false, preferArmor: "light", preferSpells: /(shadow|veil|poison|step)/, stance: "aggressive", blurb: "Chases critical hits, daggers, and blinding initiative speed." },
      { id: "treasure_duelist", name: "Lucky Duelist", icon: "🎲", statOrder: ["agility", "luck", "spirit", "might", "arcana"], preferredWeapons: /(rapier|shortsword|dagger|crossbow|bow)/, preferShield: false, preferArmor: "light", preferSpells: /(wind|veil|fortune)/, stance: "balanced", blurb: "Stacks Luck and Agility for dodges, crits, and field checks." }
    ],
    ranger: [
      { id: "hawkeye_sniper", name: "Hawkeye Marksman", icon: "🏹", statOrder: ["agility", "might", "luck", "spirit", "arcana"], preferredWeapons: /(bow|longbow|crossbow|shortbow|sling)/, preferShield: false, preferArmor: "light", preferSpells: /(mark|thorn|wind|arrow)/, stance: "ranged", blurb: "Holds the backline with precision bows and high Agility." },
      { id: "thornwood_stalker", name: "Wilds Stalker", icon: "🌲", statOrder: ["agility", "spirit", "might", "luck", "arcana"], preferredWeapons: /(bow|crossbow|spear|shortsword|dagger)/, preferShield: false, preferArmor: "light", preferSpells: /(mend|vine|thorn|nature)/, stance: "balanced", blurb: "Self-reliant frontier tracker balancing ranged and survival craft." }
    ],
    arcanist: [
      { id: "pyro_evoker", name: "Pyromancer Evoker", icon: "🔥", statOrder: ["arcana", "spirit", "agility", "luck", "might"], preferredWeapons: /(staff|wand|rod|orb|grimoire|tome|dagger)/, preferShield: false, preferArmor: "robe", preferSpells: /(fire|flame|ember|pyro|meteor|bolt|blast|arc)/, stance: "ranged", blurb: "Pours everything into Arcana, MP reserves, and destructive spells." },
      { id: "void_scholar", name: "Aether Tactician", icon: "🔮", statOrder: ["arcana", "agility", "spirit", "luck", "might"], preferredWeapons: /(staff|wand|orb|rod|tome)/, preferShield: false, preferArmor: "robe", preferSpells: /(arcane|frost|lightning|shield|ward|bolt)/, stance: "ranged", blurb: "Combines spell power with arcane shields and crisp control." }
    ],
    sorcerer: [
      { id: "storm_blood", name: "Stormborn Weaver", icon: "⚡", statOrder: ["arcana", "agility", "luck", "spirit", "might"], preferredWeapons: /(staff|wand|rod|orb|dagger)/, preferShield: false, preferArmor: "robe", preferSpells: /(lightning|storm|shock|arc|fire|frost|bolt)/, stance: "ranged", blurb: "Channels raw innate Arcana and crit luck into elemental bursts." },
      { id: "starfire_mage", name: "Starfire Channeler", icon: "✨", statOrder: ["arcana", "spirit", "luck", "agility", "might"], preferredWeapons: /(staff|wand|orb|rod|tome)/, preferShield: false, preferArmor: "robe", preferSpells: /(star|radiant|fire|arcane|shield)/, stance: "ranged", blurb: "Prioritizes high max MP and sustained spellcasting." }
    ],
    warlock: [
      { id: "crimson_hexblade", name: "Crimson Hexblade", icon: "🩸", statOrder: ["arcana", "might", "agility", "spirit", "luck"], preferredWeapons: /(blade|sword|dagger|staff|rod|glaive)/, preferShield: false, preferArmor: "light", preferSpells: /(hex|curse|shadow|drain|soul|flame|eldritch)/, stance: "balanced", blurb: "Weaves dark pact curses alongside lethal runed blades." },
      { id: "pact_binder", name: "Abyssal Binder", icon: "🕯️", statOrder: ["arcana", "spirit", "agility", "luck", "might"], preferredWeapons: /(rod|staff|wand|orb|grimoire)/, preferShield: false, preferArmor: "robe", preferSpells: /(shadow|hex|curse|eldritch|bolt|fear)/, stance: "ranged", blurb: "Focuses on debilitating curses and distant eldritch bolts." }
    ],
    witch: [
      { id: "briar_hexer", name: "Briar Hexer", icon: "🌿", statOrder: ["arcana", "spirit", "luck", "agility", "might"], preferredWeapons: /(staff|wand|rod|dagger|orb)/, preferShield: false, preferArmor: "robe", preferSpells: /(hex|curse|poison|thorn|mend|frost)/, stance: "ranged", blurb: "Brews potent potions while weaving hexes and restorative salves." },
      { id: "moon_seer", name: "Moonlight Seer", icon: "🌙", statOrder: ["spirit", "arcana", "luck", "agility", "might"], preferredWeapons: /(staff|wand|orb|tome)/, preferShield: false, preferArmor: "robe", preferSpells: /(moon|light|heal|ward|hex|frost)/, stance: "support", blurb: "Wards allies under silver starlight while chilling enemies." }
    ],
    cleric: [
      { id: "dawnlight_healer", name: "Dawnlight Healer", icon: "🕊️", statOrder: ["spirit", "arcana", "might", "luck", "agility"], preferredWeapons: /(mace|staff|rod|hammer|tome)/, preferShield: true, preferArmor: "heavy", preferSpells: /(heal|mend|radiant|sun|bless|ward|holy|light)/, stance: "support", blurb: "Keeps the whole party standing with Spirit-boosted heals and wards." },
      { id: "battle_templar", name: "Warpriest Templar", icon: "🔨", statOrder: ["spirit", "might", "agility", "arcana", "luck"], preferredWeapons: /(mace|hammer|flail|morningstar|spear)/, preferShield: true, preferArmor: "heavy", preferSpells: /(smite|sun|holy|mend|shield|radiant)/, stance: "guard", blurb: "Steps beside tanks in heavy mail with mace, shield, and prayers." }
    ],
    druid: [
      { id: "grove_keeper", name: "Grove Keeper", icon: "🍃", statOrder: ["spirit", "arcana", "might", "agility", "luck"], preferredWeapons: /(staff|spear|club|scimitar|sickle|rod)/, preferShield: true, preferArmor: "light", preferSpells: /(heal|mend|thorn|vine|earth|storm|nature)/, stance: "support", blurb: "Nurtures allies with living magic and Thornwood remedies." },
      { id: "storm_warden", name: "Tempest Warden", icon: "🌩️", statOrder: ["arcana", "spirit", "agility", "might", "luck"], preferredWeapons: /(staff|spear|scimitar|bow|rod)/, preferShield: false, preferArmor: "light", preferSpells: /(lightning|storm|frost|thorn|wind|vine)/, stance: "ranged", blurb: "Calls down wild lightning and frost from behind the vanguard." }
    ],
    bard: [
      { id: "silver_minstrel", name: "Silver Minstrel", icon: "🎶", statOrder: ["spirit", "agility", "luck", "arcana", "might"], preferredWeapons: /(rapier|sword|dagger|bow|lute|harp|flute|staff)/, preferShield: false, preferArmor: "light", preferSpells: /(song|inspire|mend|heal|charm|light|wind)/, stance: "support", blurb: "Lifts party spirits with inspiring hymns, agility, and lucky strikes." },
      { id: "blade_skald", name: "Dashing Skald", icon: "🎭", statOrder: ["agility", "spirit", "might", "luck", "arcana"], preferredWeapons: /(rapier|shortsword|sword|dagger|spear)/, preferShield: false, preferArmor: "light", preferSpells: /(wind|ward|flame|inspire|strike)/, stance: "balanced", blurb: "Dances through combat with steel and spirited battle verses." }
    ],
    theurge: [
      { id: "celestial_mystic", name: "Celestial Mystic", icon: "🌟", statOrder: ["spirit", "arcana", "agility", "luck", "might"], preferredWeapons: /(staff|wand|orb|rod|tome)/, preferShield: false, preferArmor: "robe", preferSpells: /(heal|mend|sun|light|arcane|ward|star)/, stance: "support", blurb: "Harmonizes Spirit miracles with deep Arcana reserves." },
      { id: "twilight_sage", name: "Twilight Sage", icon: "🌗", statOrder: ["arcana", "spirit", "luck", "agility", "might"], preferredWeapons: /(staff|orb|wand|tome|rod)/, preferShield: false, preferArmor: "robe", preferSpells: /(bolt|arcane|frost|radiant|shadow|mend)/, stance: "ranged", blurb: "Balances versatile offensive spells with backup healing." }
    ]
  };

  function getBuildsForClass(classId) {
    return COMPANION_BUILDS[(classId || "warrior").toLowerCase()] || COMPANION_BUILDS.warrior;
  }

  function resolveCompanionBuild(comp) {
    const list = getBuildsForClass(comp?.classId);
    if (comp?.buildId) {
      const hit = list.find(b => b.id === comp.buildId);
      if (hit) return hit;
    }
    const clsProfile = CLASS_STAT_PROFILE[(comp?.classId || "warrior").toLowerCase()] || CLASS_STAT_PROFILE.warrior;
    return list[0] || {
      id: "generalist",
      name: clsProfile.role || "Adventurer",
      icon: "⚔️",
      statOrder: clsProfile.order,
      preferredWeapons: /(sword|staff|bow|dagger|mace)/,
      preferShield: false,
      preferArmor: "light",
      preferSpells: /./,
      stance: "balanced",
      blurb: "Balances combat readiness and frontier survivability."
    };
  }

  const PURE_MARTIAL_CLASSES = new Set(["warrior", "barbarian", "rogue"]);
  const MANUAL_ARCHETYPE_FIT = {
    Juggernaut: { byClass: { warrior: 8, paladin: 9, barbarian: 6, cleric: 5 }, byBuild: { bulwark_tank: 10, greatsword_slayer: 7, warden_fury: 9, battle_templar: 8 } },
    Vanguard:   { byClass: { warrior: 8, paladin: 9, barbarian: 6, cleric: 5 }, byBuild: { bulwark_tank: 10, greatsword_slayer: 7, warden_fury: 9, battle_templar: 8 } },
    Berserker:  { byClass: { barbarian: 10, warrior: 7, paladin: 5 }, byBuild: { greatsword_slayer: 10, bulwark_tank: 6, oath_crusader: 7 } },
    Marksman:   { byClass: { ranger: 10, rogue: 5 }, byBuild: { treasure_duelist: 7 } },
    Duelist:    { byClass: { rogue: 10, ranger: 6, monk: 7 }, byBuild: { thornwood_stalker: 8, blade_skald: 8, crimson_hexblade: 8 } },
    Skirmisher: { byClass: { rogue: 10, ranger: 6, monk: 7 }, byBuild: { thornwood_stalker: 8, blade_skald: 8, crimson_hexblade: 8 } },
    Reaper:     { byClass: { rogue: 10, ranger: 6, monk: 7 }, byBuild: { thornwood_stalker: 8, blade_skald: 8, crimson_hexblade: 8 } },
    Monk:       { byClass: { monk: 10, rogue: 6 }, byBuild: { warden_fury: 6 } },
    Spellblade: { byClass: { paladin: 9, druid: 7 }, byBuild: { crimson_hexblade: 10, blade_skald: 10, battle_templar: 9, thornwood_stalker: 8, lotus_ascetic: 8 } },
    Tactician:  { byClass: { warrior: 9, paladin: 9, ranger: 8, rogue: 8, bard: 8, monk: 7 }, byBuild: {} }
  };

  function findSpellDef(spellName, ctx) {
    if (!spellName) return null;
    const raw = ctx?.spells || global.OAKHAVEN?.spells || [];
    const arr = Array.isArray(raw) ? raw : Object.values(raw || {});
    return arr.find(s => s && s.name === spellName) || null;
  }

  function findAbilityDef(abilityName, ctx) {
    if (!abilityName) return null;
    const raw = ctx?.abilities || global.OAKHAVEN?.abilities || [];
    const arr = Array.isArray(raw) ? raw : Object.values(raw || {});
    return arr.find(a => a && a.name === abilityName) || null;
  }

  function evaluateScrollFit(comp, spellName, ctx) {
    if (!comp || !spellName) return { fits: false, score: 0, reason: "invalid" };
    const known = Array.isArray(comp.spells) ? comp.spells : [];
    if (known.includes(spellName)) return { fits: false, score: 0, reason: "known" };
    if (known.length >= 6) return { fits: false, score: 0, reason: "full" };

    const cls = (comp.classId || "").toLowerCase();
    if (PURE_MARTIAL_CLASSES.has(cls)) return { fits: false, score: 0, reason: "non_caster" };

    const sp = findSpellDef(spellName, ctx);
    const build = resolveCompanionBuild(comp);
    const spText = `${spellName} ${sp?.desc || ""} ${sp?.dmgType || ""} ${sp?.school || ""}`.toLowerCase();
    const matchesBuild = !!(build?.preferSpells && build.preferSpells.test(spText));
    const isHeal = !!(sp && (sp.healDice || sp.healBase)) || /\b(heal|mend|restore|cleanse|bless|revive)\b/.test(spText);
    const isSupportBuff = !!(sp && (sp.shieldTurns || sp.evadeTurns || sp.reflectTurns || sp.dmgReduceTurns));
    const isSpiritSpell = !!(sp && ((sp.dmgStat || sp.healStat || sp.stat) === "spirit" || /\b(radiant|holy|sun|nature|thorn|vine|song|inspire)\b/.test(spText)));
    const isArcaneDmg = !!(sp && (sp.dmgDice || sp.dmgBase) && (sp.dmgStat || sp.stat || "arcana") === "arcana");

    if (!CASTER_CLASSES.has(cls)) {
      if (known.length >= 4 || (sp?.mp || 1) > 5) return { fits: false, score: 0, reason: "half_caster_cap" };
      if (matchesBuild) return { fits: true, score: 10, reason: "build_match" };
      if (HEALER_CLASSES.has(cls) && isHeal) return { fits: true, score: 7, reason: "healer_match" };
      return { fits: false, score: 0, reason: "off_build" };
    }

    if (matchesBuild) return { fits: true, score: 10, reason: "build_match" };
    if (HEALER_CLASSES.has(cls)) {
      return (isHeal || isSupportBuff || isSpiritSpell)
        ? { fits: true, score: 7, reason: "healer_role" }
        : { fits: false, score: 0, reason: "off_build" };
    }
    if (isHeal) return { fits: false, score: 0, reason: "healer_only" };
    if (isArcaneDmg || isSupportBuff) return { fits: true, score: 5, reason: "arcane_role" };
    return { fits: false, score: 0, reason: "off_build" };
  }

  function evaluateManualFit(comp, abilityName, ctx) {
    if (!comp || !abilityName) return { fits: false, score: 0, reason: "invalid" };
    const known = Array.isArray(comp.abilities) ? comp.abilities : [];
    if (known.includes(abilityName)) return { fits: false, score: 0, reason: "known" };
    if (known.length >= 6) return { fits: false, score: 0, reason: "full" };

    const cls = (comp.classId || "").toLowerCase();
    const build = resolveCompanionBuild(comp);
    if (CASTER_CLASSES.has(cls) && build.preferArmor === "robe") {
      return { fits: false, score: 0, reason: "pure_caster" };
    }

    const ab = findAbilityDef(abilityName, ctx);
    const fitEntry = ab?.archetype ? MANUAL_ARCHETYPE_FIT[ab.archetype] : null;
    let score = 0;
    if (fitEntry) {
      if (fitEntry.byBuild && fitEntry.byBuild[build.id] != null) score = fitEntry.byBuild[build.id];
      else if (fitEntry.byClass && fitEntry.byClass[cls] != null) score = fitEntry.byClass[cls];
    } else if (ab?.dmgStat) {
      if (ab.dmgStat === build.statOrder[0]) score = 7;
      else if (ab.dmgStat === build.statOrder[1]) score = 6;
    }

    if (score > 0 && ab?.dmgStat && ab.dmgStat === build.statOrder[0]) score += 1;
    return score >= 6
      ? { fits: true, score, reason: ab?.archetype || "stat_fit" }
      : { fits: false, score: 0, reason: "off_build" };
  }

  function hasBetterActiveTeammateFor(comp, st, myScore, evalOtherFn) {
    if (!comp || !Array.isArray(st?.party)) return false;
    return st.party.some(other => {
      if (!other || other.id === comp.id || other.downed || (other.hp ?? 1) <= 0) return false;
      const res = evalOtherFn(other);
      return !!(res && res.fits && res.score >= myScore + 3);
    });
  }

  const STANCE_OPTIONS = [
    { id: "balanced", label: "⚖️ Balanced", desc: "Fights smartly based on class & distance" },
    { id: "aggressive", label: "⚔️ Aggressive", desc: "Chases weakest or closest foe relentlessly" },
    { id: "guard", label: "🛡️ Guard Hero", desc: "Focuses foes threatening your main Hero" },
    { id: "support", label: "💚 Support", desc: "Prioritizes healing spells & safe positioning" },
    { id: "ranged", label: "🏹 Hold Range", desc: "Keeps distance and fires spells or ranged bolts" }
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pickRandom(arr) {
    if (!arr || !arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function getItemId(entry) {
    return typeof entry === "string" ? entry : entry?.id;
  }

  function getItemQty(entry) {
    return (typeof entry === "object" && entry) ? Math.max(1, entry.qty || 1) : 1;
  }

  function getCompanionTokenPaths(comp) {
    const raceId = comp?.raceId || "human";
    const classId = comp?.classId || "warrior";
    return {
      primarySrc: `images/tokens/${raceId}_${classId}.png`,
      fallbackSrc: `images/tokens/classes/${classId}.png`
    };
  }

  function getCompanionPassiveTotals(comp, itemsDb) {
    const totals = {
      might: 0, agility: 0, arcana: 0, spirit: 0, luck: 0,
      ac: 0, atk: 0, hp: 0, mp: 0,
      bombDmgBonus: 0, bombChillTurns: 0,
      spellDmgBonus: 0, spellCostReduce: 0, healBonus: 0,
      critRange: 12, lifesteal: 0, thornsDmg: 0,
      undeadDmgBonus: 0, bossDmgBonus: 0, goldFindPct: 0, xpFindPct: 0,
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
      if (p.xpFindPct) totals.xpFindPct += p.xpFindPct;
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
    const lvl = Math.max(1, comp?.level || 1);
    const races = Array.isArray(global.OAKHAVEN?.races) ? global.OAKHAVEN.races : [];
    const race = races.find(r => r && (r.id === comp?.raceId || r.name === comp?.raceName));
    if (race && race.passives) applyModBlock(race.passives);

    const subclasses = Array.isArray(global.OAKHAVEN?.subclasses) ? global.OAKHAVEN.subclasses : [];
    const sub = comp?.subclassId ? subclasses.find(sc => sc && sc.id === comp.subclassId) : null;
    if (sub && Array.isArray(sub.abilities)) {
      sub.abilities.forEach(ab => {
        if (ab && lvl >= (ab.level || 1)) applyModBlock(ab);
      });
    }
    const db = itemsDb || global.OAKHAVEN?.items;
    Object.values(comp?.equipment || {}).forEach(id => {
      const it = id && db ? db[id] : null;
      if (it && it.passives) applyModBlock(it.passives);
    });
    return totals;
  }

  function getCompanionDerived(comp, itemsDb, ignoreForm=false) {
    const M=global.OAKHAVEN?.PersistentMagic,f=ignoreForm?null:M?.form(comp);
    const base = comp?.baseStats || { might: 4, agility: 4, arcana: 3, spirit: 3, luck: 3 };
    const p = getCompanionPassiveTotals(comp, itemsDb);
    const s = {
      might: (base.might || 3) + p.might,
      agility: (base.agility || 3) + p.agility,
      arcana: (base.arcana || 3) + p.arcana,
      spirit: (base.spirit || 3) + p.spirit,
      luck: (base.luck || 3) + p.luck
    };
    let ac = 7 + (comp?.bonusAc || 0) + p.ac;
    let atk = (comp?.bonusAtk || 0) + p.atk;
    let hpB = (comp?.bonusHp || 0) + p.hp;
    let mpB = (comp?.bonusMp || 0) + p.mp;
    const lvl = Math.max(1, comp?.level || 1);
    const db = itemsDb || global.OAKHAVEN?.items;
    Object.values(comp?.equipment || {}).forEach(id => {
      const it = id && db ? db[id] : null;
      if (!it) return;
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
    const learned=M?.learned(comp)||comp?.skills||[], skills=ignoreForm?learned:(M?.skills(comp)||learned);
    if (learned.includes("Athletics")) hpB += 4;
    if (skills.includes("Perception")) atk += 1;
    if (skills.includes("Tinkering")) ac += 1;
    ac += Math.floor(s.agility / 2);
    if ((comp?.shieldTurns || 0) > 0) ac += 3;
    if ((comp?.evadeTurns || 0) > 0) ac += 2;
    atk += Math.max(s.might, s.agility);
    const normalHp = Math.max(10, 14 + s.might * 2 + (lvl - 1) * 4 + hpB);
    const maxHp=f?M.maxHp(normalHp,f):normalHp;
    if(f)ac+=f.ac||0;
    const maxMp = Math.max(2, 4 + s.arcana * 2 + (lvl - 1) * 2 + mpB);
    const initMod = Math.floor((s.agility || 0) / 5) + (skills.includes("Stealth") ? 2 : 0) + (skills.includes("Perception") ? 1 : 0);
    const speed = Math.max(20, 30 + (p.bonusSpeedFt || 0) + (skills.includes("Athletics") ? 5 : 0));
    return { s, ac, atk, maxHp, maxMp, initMod, speed };
  }

  function getCompanionWeaponProfile(comp, itemsDb) {
    const wId = comp?.equipment?.weapon;
    const w = wId && itemsDb ? itemsDb[wId] : null;
    const wName = (w?.name || "").toLowerCase();
    const cls = (comp?.classId || "").toLowerCase();
    const isRangedWeapon = w?.rangeFt >= 25 || /(bow|crossbow|sling|javelin|blowgun|dart|staff|wand|rod|orb|grimoire|tome)/.test(wName);
    const isReachWeapon = /(spear|halberd|pike|glaive|lance|whip|polearm|quarterstaff)/.test(wName);
    const isRangedClass = RANGED_CLASSES.has(cls) || comp?.stance === "ranged" || comp?.stance === "support";
    if (isRangedWeapon || (isRangedClass && !/(sword|axe|mace|hammer|dagger|flail|club|cudgel)/.test(wName))) {
      return { mode: "ranged", rangeFt: w?.rangeFt || 45, meleeReach: 5, name: w?.name || "Arcane Bolt", atkBonus: w?.atk || 0 };
    }
    if (isReachWeapon) {
      return { mode: "reach", rangeFt: 10, meleeReach: 10, name: w?.name || "Reach Weapon", atkBonus: w?.atk || 0 };
    }
    return { mode: "melee", rangeFt: 5, meleeReach: 5, name: w?.name || "Sidearm", atkBonus: w?.atk || 0 };
  }

  function doesEquipmentFitCompanionBuild(comp, itemId, itemsDb) {
    const it = itemsDb?.[itemId];
    if (!comp || !it || !EQUIP_SLOT_SET.has(it.type)) return false;
    const cls = (comp?.classId || "warrior").toLowerCase();
    const build = resolveCompanionBuild(comp);
    const order = build?.statOrder || (CLASS_STAT_PROFILE[cls] || CLASS_STAT_PROFILE.warrior).order;
    const isCasterOrHealer = CASTER_CLASSES.has(cls) || HEALER_CLASSES.has(cls);
    const isPureCaster = CASTER_CLASSES.has(cls) && !HEALER_CLASSES.has(cls) && build.id !== "crimson_hexblade";

    const statKeys = ["might", "agility", "arcana", "spirit", "luck"];
    const presentStats = statKeys.filter(k => (it[k] || 0) > 0);
    const onlyDumpStats = presentStats.length > 0 && presentStats.every(k => k === order[3] || k === order[4]) && !(it.ac || it.atk || it.maxHp);

    if (!isCasterOrHealer && presentStats.length > 0 && presentStats.every(k => k === "arcana") && !(it.ac || it.atk || it.maxHp)) {
      return false;
    }
    if (isPureCaster && presentStats.length > 0 && presentStats.every(k => k === "might") && !(it.ac || it.maxMp)) {
      return false;
    }

    const nm = (it.name || "").toLowerCase();
    if (it.type === "weapon") {
      const isCasterWeapon = /(wand|orb|grimoire|tome|scepter|focus)/.test(nm)
        || (/(staff|rod)/.test(nm) && (it.arcana || 0) > (it.might || 0) && (it.arcana || 0) > (it.agility || 0));
      const isBow = /(bow|longbow|shortbow|crossbow|sling|blowgun|dart|arbalest)/.test(nm)
        || ((it.rangeFt || 0) >= 25 && !isCasterWeapon && !/(staff|rod)/.test(nm));
      const isHeavyMartial = /(greataxe|greatsword|maul|halberd|warhammer|lance|claymore|zweihander|battleaxe|waraxe|cleaver|flail|morningstar|pike|glaive)/.test(nm);
      const isMeleeMartial = isHeavyMartial || /(sword|axe|mace|hammer|spear|blade|club|cudgel)/.test(nm);
      const matchesPref = !!(build.preferredWeapons && build.preferredWeapons.test(nm));

      if (isCasterWeapon && !isCasterOrHealer && !matchesPref) return false;
      if (isBow && !matchesPref && cls !== "ranger") return false;
      if (isHeavyMartial && !matchesPref && (isPureCaster || cls === "rogue" || cls === "monk" || cls === "ranger")) return false;
      if (isMeleeMartial && !matchesPref && isPureCaster) return false;
      if (build.id === "hawkeye_sniper" && !isBow && !matchesPref) return false;
      if (isPureCaster && !isCasterWeapon && !matchesPref && (it.arcana || 0) <= 0 && (it.maxMp || 0) <= 0) return false;
      return !onlyDumpStats;
    }

    if (it.type === "armor") {
      const isHeavy = /(plate|hauberk|cuirass|breastplate|splint|lamellar|brigandine|pauldron|full\s*plate|half\s*plate|scale\s*plate|dread-plate)/.test(nm)
        && !(it.arcana > 0 && isPureCaster)
        && !(it.agility >= 2 && build.preferArmor === "light");
      const isRobe = /(robe|vestment|cassock|silk|raiment|gown|habit)/.test(nm)
        && !(it.might > 0 && build.preferArmor === "heavy");

      if (build.preferArmor === "heavy") {
        if (isRobe) return false;
        if ((it.arcana || 0) > 0 && !(it.might || 0) && !(it.spirit || 0) && !isCasterOrHealer) return false;
        return true;
      }
      if (build.preferArmor === "robe") {
        if (isHeavy) return false;
        if ((it.might || 0) > 0 && !(it.arcana || 0) && !(it.spirit || 0)) return false;
        return true;
      }
      // preferArmor === "light"
      if (isHeavy) return false;
      if (isRobe && !isCasterOrHealer && (it.arcana || 0) > 0 && !(it.agility || 0)) return false;
      return true;
    }

    if (it.type === "offhand") {
      const isShield = /(shield|buckler|aegis|bulwark|pavise|targe)/.test(nm);
      const isFocus = /(tome|orb|focus|grimoire|codex|lantern|candle|chalice|phylactery|censer|censor|mirror|crystal|idol|relic|talisman)/.test(nm);
      if (isShield) {
        if (build.preferShield) return true;
        if (isPureCaster) return false;
        return !["greatsword_slayer", "blood_reaver", "oath_crusader", "hawkeye_sniper", "shadow_assassin"].includes(build.id);
      }
      if (isFocus) {
        if (!isCasterOrHealer) return false;
        if ((it.arcana || 0) > 0 && !(it.spirit || 0) && !(it.ac || 0) && !CASTER_CLASSES.has(cls)) return false;
        return true;
      }
      return !onlyDumpStats;
    }

    // accessory / cloak
    if (!isCasterOrHealer && ((it.maxMp || 0) > 0 || (it.arcana || 0) > 0) && !(it.ac || it.atk || it.maxHp || it.might || it.agility || it.spirit || it.luck)) {
      return false;
    }
    return !onlyDumpStats;
  }

  function scoreEquipmentItem(itemId, comp, itemsDb) {
    const it = itemsDb?.[itemId];
    if (!it) return 0;
    const cls = (comp?.classId || "warrior").toLowerCase();
    const build = resolveCompanionBuild(comp);
    const order = build?.statOrder || (CLASS_STAT_PROFILE[cls] || CLASS_STAT_PROFILE.warrior).order;
    const w0 = order[0], w1 = order[1], w2 = order[2];
    const statWeight = (k) => (k === w0 ? 3.8 : (k === w1 ? 2.6 : (k === w2 ? 1.6 : 1.0)));

    let score = (it.ac || 0) * (build.preferArmor === "heavy" ? 3.5 : 2.8)
      + (it.atk || 0) * 3.1
      + (it.maxHp || 0) * (build.preferArmor === "heavy" ? 0.55 : 0.35)
      + (it.maxMp || 0) * (CASTER_CLASSES.has(cls) ? 0.65 : 0.2);

    score += (it.might || 0) * statWeight("might");
    score += (it.agility || 0) * statWeight("agility");
    score += (it.arcana || 0) * statWeight("arcana");
    score += (it.spirit || 0) * statWeight("spirit");
    score += (it.luck || 0) * statWeight("luck");

    const nm = (it.name || "").toLowerCase();
    if (it.type === "weapon") {
      if (build.preferredWeapons && build.preferredWeapons.test(nm)) score += 4.5;
      else if (CASTER_CLASSES.has(cls) && /(greataxe|maul|greatsword|halberd|warhammer)/.test(nm)) score -= 2.5;
      else if (!CASTER_CLASSES.has(cls) && /(wand|orb|grimoire|tome)/.test(nm)) score -= 2.5;
    } else if (it.type === "offhand") {
      const isShield = /(shield|buckler|aegis|bulwark|pavise)/.test(nm);
      if (build.preferShield && isShield) score += 3.5;
      else if (!build.preferShield && CASTER_CLASSES.has(cls) && /(tome|orb|focus|grimoire|codex|lantern)/.test(nm)) score += 3.5;
      else if (!build.preferShield && isShield && !CASTER_CLASSES.has(cls)) score += 1.0;
    } else if (it.type === "armor") {
      const isHeavy = /(plate|mail|hauberk|cuirass|breastplate|scale|brigandine)/.test(nm);
      const isRobe = /(robe|vestment|shroud|mantle|cassock|silk|weave)/.test(nm);
      if (build.preferArmor === "heavy" && isHeavy) score += 2.5;
      else if (build.preferArmor === "robe" && isRobe) score += 2.5;
      else if (build.preferArmor === "light" && !isHeavy) score += 1.8;
    }
    if (EQUIP_SLOT_SET.has(it.type) && !doesEquipmentFitCompanionBuild(comp, itemId, itemsDb)) {
      score -= 8;
    }
    score += Math.min(5, Math.floor((it.value || 10) / 45));
    return score;
  }

  function recordCompanionActivity(comp, text) {
    if (!comp || !text) return;
    if (!Array.isArray(comp.recentActivity)) comp.recentActivity = [];
    comp.recentActivity.unshift(String(text));
    if (comp.recentActivity.length > 6) comp.recentActivity.length = 6;
  }

  function normalizeCompanion(raw, itemsDb) {
    if (!raw || typeof raw !== "object") return null;
    const classId = raw.classId || "warrior";
    const raceId = raw.raceId || "human";
    raw.id = String(raw.id || `comp_${Date.now()}_${Math.floor(Math.random() * 9999)}`);
    raw.name = String(raw.name || "Sellsword");
    raw.raceId = raceId;
    raw.raceName = raw.raceName || "Human";
    raw.classId = classId;
    raw.className = raw.className || "Warrior";
    raw.level = clamp(parseInt(raw.level, 10) || 1, 1, 20);
    raw.xp = Math.max(0, parseInt(raw.xp, 10) || 0);
    raw.baseStats = {
      might: Math.max(1, raw.baseStats?.might || 4),
      agility: Math.max(1, raw.baseStats?.agility || 4),
      arcana: Math.max(1, raw.baseStats?.arcana || 3),
      spirit: Math.max(1, raw.baseStats?.spirit || 3),
      luck: Math.max(1, raw.baseStats?.luck || 3)
    };
    raw.bonusHp = raw.bonusHp || 0;
    raw.bonusMp = raw.bonusMp || 0;
    raw.bonusAc = raw.bonusAc || 0;
    raw.bonusAtk = raw.bonusAtk || 0;
    raw.equipment = {
      weapon: raw.equipment?.weapon || null,
      armor: raw.equipment?.armor || null,
      offhand: raw.equipment?.offhand || null,
      accessory: raw.equipment?.accessory || null,
      cloak: raw.equipment?.cloak || null
    };
    const rawSkills = Array.isArray(raw.skills) ? raw.skills : [];
    const seenSkills = new Set();
    raw.skills = rawSkills
      .map(sk => (typeof sk === "string" ? sk : sk?.name))
      .filter(skName => {
        if (!skName || seenSkills.has(skName)) return false;
        seenSkills.add(skName);
        return true;
      })
      .slice(0, 5);
    const subclasses = Array.isArray(global.OAKHAVEN?.subclasses) ? global.OAKHAVEN.subclasses : [];
    const matchedSub = raw.subclassId
      ? subclasses.find(sc => sc && sc.id === raw.subclassId)
      : subclasses.find(sc => sc && sc.classId === classId);
    if (matchedSub) {
      raw.subclassId = matchedSub.id;
      raw.subclassName = raw.subclassName || matchedSub.name;
    } else {
      raw.subclassId = raw.subclassId || null;
      raw.subclassName = raw.subclassName || null;
    }
    raw.spells = Array.isArray(raw.spells) ? raw.spells.filter(Boolean).slice(0, 6) : [];
    const buildsForCls = getBuildsForClass(classId);
    let buildHit = raw.buildId ? buildsForCls.find(b => b.id === raw.buildId) : null;
    if (!buildHit) {
      const seedIdx = Math.abs(String(raw.name).split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0)) % buildsForCls.length;
      buildHit = buildsForCls[seedIdx] || buildsForCls[0];
    }
    raw.buildId = buildHit.id;
    raw.buildGoal = {
      id: buildHit.id,
      name: buildHit.name,
      icon: buildHit.icon,
      blurb: buildHit.blurb,
      statOrder: buildHit.statOrder.slice()
    };
    if (!raw.personality || !PERSONALITY_TRAITS.includes(raw.personality)) {
      const pIdx = Math.abs(String(raw.name).split("").reduce((acc, ch, idx) => acc + ch.charCodeAt(0) * (idx + 1), 0)) % PERSONALITY_TRAITS.length;
      raw.personality = PERSONALITY_TRAITS[pIdx];
    }
    raw.gold = (typeof raw.gold === "number" && Number.isFinite(raw.gold))
      ? Math.max(0, Math.floor(raw.gold))
      : Math.round(55 + raw.level * 30);
    raw.inventory = Array.isArray(raw.inventory)
      ? raw.inventory.filter(e => {
          const eid = getItemId(e);
          return eid && (!itemsDb || itemsDb[eid]);
        }).slice(0, COMPANION_INV_SLOTS)
      : [];
    raw.recentActivity = Array.isArray(raw.recentActivity) ? raw.recentActivity.filter(Boolean).slice(0, 6) : [];
    raw.guildStatDrills = Math.max(0, parseInt(raw.guildStatDrills, 10) || 0);
    raw.stance = STANCE_OPTIONS.some(s => s.id === raw.stance)
      ? raw.stance
      : (buildHit.stance || (HEALER_CLASSES.has(classId) ? "support" : (RANGED_CLASSES.has(classId) ? "ranged" : "balanced")));
    raw.dead = !!raw.dead;
    raw.deathCause = raw.deathCause || "";
    raw.downed = !!raw.downed || raw.dead;
    raw.hireCost = Math.max(40, parseInt(raw.hireCost, 10) || 120);
    raw.recruitable = !!raw.recruitable;
    raw.bark = raw.bark || pickRandom(raw.recruitable ? RECRUIT_BARKS : GENERIC_BARKS);
    raw.bio = raw.bio || "";
    raw.gearTierV = raw.gearTierV || 1;
    raw.shieldTurns = raw.shieldTurns || 0;
    raw.evadeTurns = raw.evadeTurns || 0;
    raw.dailyClassAbilityUsed = !!raw.dailyClassAbilityUsed;
    raw.dailyItemCharges = (raw.dailyItemCharges && typeof raw.dailyItemCharges === "object") ? raw.dailyItemCharges : {};
    raw.abilities = Array.isArray(raw.abilities) ? raw.abilities.filter(Boolean) : [];
    raw.abilityCooldowns = raw.abilityCooldowns || {};
    if (raw.townRun && typeof raw.townRun === "object") {
      raw.townRun = {
        ...raw.townRun,
        sellItems: Array.isArray(raw.townRun.sellItems)
          ? raw.townRun.sellItems.filter(it => it && it.id && (!itemsDb || itemsDb[it.id]))
          : [],
        vaultItems: Array.isArray(raw.townRun.vaultItems)
          ? raw.townRun.vaultItems.filter(it => it && it.id && (!itemsDb || itemsDb[it.id]))
          : []
      };
    } else {
      raw.townRun = null;
    }
    const tok = getCompanionTokenPaths(raw);
    raw.portraitSrc = raw.portraitSrc || tok.primarySrc;
    raw.fallbackSrc = raw.fallbackSrc || tok.fallbackSrc;
    const d = getCompanionDerived(raw, itemsDb);
    raw.hp = raw.hp != null ? clamp(raw.hp, 0, d.maxHp) : d.maxHp;
    raw.mp = raw.mp != null ? clamp(raw.mp, 0, d.maxMp) : d.maxMp;
    if (raw.hp <= 0) raw.downed = true;
    return raw;
  }

  function ensurePartyState(st, itemsDb) {
    if (!st || typeof st !== "object") return st;
    const db = itemsDb || global.OAKHAVEN?.items;
    const hasDb = !!(db && Object.keys(db).length > 0);
    if (!Array.isArray(st.party)) st.party = [];
    st.party = st.party
      .map(c => normalizeCompanion(c, db))
      .filter(Boolean)
      .slice(0, MAX_COMPANIONS);
    if (!Array.isArray(st.deadParty)) st.deadParty = [];
    st.deadParty = st.deadParty
      .map(c => normalizeCompanion(c, db))
      .filter(Boolean);
    if (!Array.isArray(st.fallenMemorial)) st.fallenMemorial = [];
    if (!Array.isArray(st.sharedPouch)) st.sharedPouch = [];
    st.sharedPouch = st.sharedPouch.filter(e => {
      const id = getItemId(e);
      return id && (!db || db[id]);
    }).slice(0, SHARED_POUCH_SLOTS);
    if (!Array.isArray(st.tavernAdventurers)) st.tavernAdventurers = [];
    const classesList = Array.isArray(global.OAKHAVEN?.classes) ? global.OAKHAVEN.classes : [];
    st.tavernAdventurers = st.tavernAdventurers
      .map(c => normalizeCompanion(c, db))
      .filter(Boolean)
      .map(c => {
        if (hasDb && (!c.gearTierV || c.gearTierV < RECRUIT_GEAR_TIER_VERSION)) {
          const cls = classesList.find(cl => cl && cl.id === c.classId) || { id: c.classId || "warrior", gear: {} };
          c.equipment = pickLevelGearForClass(cls, c.level, db);
          const gearVal = Object.values(c.equipment).reduce((sum, id) => sum + (db[id]?.value || 0), 0);
          c.hireCost = Math.round(75 + c.level * 80 + Math.min(250, gearVal * 0.35));
          c.gearTierV = RECRUIT_GEAR_TIER_VERSION;
          const nd = getCompanionDerived(c, db);
          c.hp = Math.min(nd.maxHp, c.hp ?? nd.maxHp);
          c.mp = Math.min(nd.maxMp, c.mp ?? nd.maxMp);
        }
        return c;
      });
    if (typeof st.tavernTipRevealed !== "boolean") st.tavernTipRevealed = false;
    if (!st.tripSkillChecksUsed || typeof st.tripSkillChecksUsed !== "object") st.tripSkillChecksUsed = {};
    return st;
  }

  function pickLevelGearForClass(cls, level, itemsDb) {
    const starter = Object.assign({ weapon: null, armor: null, offhand: null, accessory: null, cloak: null }, cls?.gear || {});
    const equipment = { weapon: null, armor: null, offhand: null, accessory: null, cloak: null };
    if (!itemsDb) return Object.assign(equipment, starter);

    const lvl = clamp(parseInt(level, 10) || 1, 1, 20);
    const dummyComp = { classId: cls?.id || "warrior" };
    const getRarity = (it) => String(it?.rarity || "common").toLowerCase();
    const allItems = Object.entries(itemsDb).filter(([, it]) => it && typeof it.value === "number");

    const pickByRarity = (slotType, allowedRarities, maxVal = null) => {
      let pool = allItems.filter(([, it]) =>
        it.type === slotType &&
        allowedRarities.includes(getRarity(it)) &&
        (maxVal == null || it.value <= maxVal)
      );
      if (!pool.length && maxVal != null) {
        pool = allItems.filter(([, it]) => it.type === slotType && allowedRarities.includes(getRarity(it)));
      }
      if (!pool.length) return null;
      pool.sort((a, b) => scoreEquipmentItem(b[0], dummyComp, itemsDb) - scoreEquipmentItem(a[0], dummyComp, itemsDb));
      // Broad upper slice (~60%) keeps class weapons appropriate without picking only min-maxed top items
      const sliceCount = slotType === "weapon" ? Math.max(4, Math.ceil(pool.length * 0.6)) : pool.length;
      const picked = pickRandom(pool.slice(0, Math.min(sliceCount, pool.length)));
      return picked ? picked[0] : null;
    };

    // Determine active slots (weapon & armor always populated; extras scale modestly)
    const activeSlots = ["weapon", "armor"];
    if (starter.offhand || (lvl >= 3 && Math.random() < 0.35)) activeSlots.push("offhand");
    if (starter.cloak || (lvl >= 2 && Math.random() < 0.55)) activeSlots.push("cloak");
    if (starter.accessory || (lvl >= 3 && Math.random() < (lvl >= 7 ? 0.5 : 0.25))) activeSlots.push("accessory");

    // Fill all active slots with modest base gear (Common at Lv 1-3; Common/Uncommon at Lv 4+)
    activeSlots.forEach(slot => {
      const starterId = starter[slot];
      const starterRarity = starterId && itemsDb[starterId] ? getRarity(itemsDb[starterId]) : null;
      if (lvl <= 2 && starterId && starterRarity === "common" && Math.random() < 0.55) {
        equipment[slot] = starterId;
        return;
      }
      if (lvl <= 3) {
        equipment[slot] = pickByRarity(slot, ["common"], 55) || (starterRarity === "common" ? starterId : null);
      } else if (lvl <= 5) {
        const useUncommon = Math.random() < 0.35;
        equipment[slot] = pickByRarity(slot, useUncommon ? ["uncommon"] : ["common"], useUncommon ? 85 : 55)
          || pickByRarity(slot, ["common"]);
      } else {
        const uncommonChance = lvl <= 10 ? 0.5 : 0.78;
        const useUncommon = Math.random() < uncommonChance;
        equipment[slot] = pickByRarity(slot, useUncommon ? ["uncommon"] : ["common"], useUncommon ? 115 : null)
          || pickByRarity(slot, ["common", "uncommon"]);
      }
    });

    // Strict rarity milestones:
    //  Lv <= 5  -> 0 rare, 0 legendary
    //  Lv 6..10 -> 1 rare
    //  Lv 11..15-> 2 rare
    //  Lv 16..20-> 1 legendary + 1 rare
    const upgradePool = activeSlots.slice();
    for (let i = upgradePool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [upgradePool[i], upgradePool[j]] = [upgradePool[j], upgradePool[i]];
    }
    // Prefer putting landmark upgrades on weapon/armor more often when tied
    upgradePool.sort((a, b) => ((a === "weapon" || a === "armor") ? 0 : 1) - ((b === "weapon" || b === "armor") ? 0 : 1) + (Math.random() - 0.5));

    if (lvl > 15) {
      const legSlot = upgradePool[0] || "weapon";
      const rareSlot = upgradePool[1] || (legSlot === "weapon" ? "armor" : "weapon");
      equipment[legSlot] = pickByRarity(legSlot, ["legendary"]) || equipment[legSlot];
      equipment[rareSlot] = pickByRarity(rareSlot, ["rare"]) || equipment[rareSlot];
    } else if (lvl > 10) {
      const rareSlot1 = upgradePool[0] || "weapon";
      const rareSlot2 = upgradePool[1] || (rareSlot1 === "weapon" ? "armor" : "weapon");
      equipment[rareSlot1] = pickByRarity(rareSlot1, ["rare"]) || equipment[rareSlot1];
      equipment[rareSlot2] = pickByRarity(rareSlot2, ["rare"]) || equipment[rareSlot2];
    } else if (lvl > 5) {
      const rareSlot = upgradePool[0] || "weapon";
      equipment[rareSlot] = pickByRarity(rareSlot, ["rare"]) || equipment[rareSlot];
    }

    return equipment;
  }

  function buildRandomAdventurer(targetLevel, recruitable, usedNames, ctx) {
    const races = ctx?.races || global.OAKHAVEN?.races || [];
    const classes = ctx?.classes || global.OAKHAVEN?.classes || [];
    const itemsDb = ctx?.itemsDb || global.OAKHAVEN?.items || {};
    const skillsList = ctx?.skills || global.OAKHAVEN?.skills || ["Athletics", "Perception", "Survival", "Lockpicking", "Arcana"];
    const spellsDb = ctx?.spells || global.OAKHAVEN?.spells || {};

    const race = pickRandom(races) || { id: "human", name: "Human", statBonuses: { luck: 1 }, bonusHp: 2, bonusMp: 0 };
    const cls = pickRandom(classes) || { id: "warrior", name: "Warrior", bonusHp: 4, bonusMp: 0, skills: ["Athletics", "Perception"], spells: ["Mend Wounds"] };
    const profile = CLASS_STAT_PROFILE[cls.id] || CLASS_STAT_PROFILE.warrior;
    const pickedBuild = pickRandom(getBuildsForClass(cls.id)) || resolveCompanionBuild({ classId: cls.id });
    const personality = pickRandom(PERSONALITY_TRAITS) || "Stoic";

    // Pick unique full name
    let name = "Kaelen Ashwind";
    for (let attempt = 0; attempt < 25; attempt++) {
      const candidate = `${pickRandom(FIRST_NAMES)} ${pickRandom(EPITHETS)}`;
      if (!usedNames.has(candidate)) {
        name = candidate;
        break;
      }
    }
    usedNames.add(name);

    const lvl = clamp(targetLevel, 1, 20);
    const stats = { ...profile.base };
    if (race.statBonuses) {
      Object.entries(race.statBonuses).forEach(([k, v]) => {
        if (stats[k] !== undefined) stats[k] += v;
      });
    }
    // Allocate (lvl - 1) level-up points along build priority
    const statOrder = pickedBuild.statOrder || profile.order;
    for (let lv = 2; lv <= lvl; lv++) {
      const pickOrder = (lv % 3 === 0) ? statOrder[1] : (lv % 5 === 0 ? statOrder[2] : statOrder[0]);
      stats[pickOrder] = (stats[pickOrder] || 3) + 1;
    }

    const equipment = pickLevelGearForClass(cls, lvl, itemsDb);
    const skills = (Array.isArray(cls.skills) ? cls.skills : ["Perception"])
      .map(sk => (typeof sk === "string" ? sk : sk?.name))
      .filter(Boolean);
    while (skills.length < Math.min(4, 2 + Math.floor(lvl / 4)) && skillsList.length > skills.length) {
      const sk = pickRandom(skillsList);
      const skName = typeof sk === "string" ? sk : sk?.name;
      if (skName && !skills.includes(skName)) skills.push(skName);
    }
    const allSubclasses = Array.isArray(ctx?.subclasses)
      ? ctx.subclasses
      : (Array.isArray(global.OAKHAVEN?.subclasses) ? global.OAKHAVEN.subclasses : []);
    const availSubs = allSubclasses.filter(sc => sc && sc.classId === cls.id);
    const pickedSub = pickRandom(availSubs) || null;

    const spells = Array.isArray(cls.spells) ? cls.spells.slice() : [];
    const spellEntries = Object.values(spellsDb || {});
    if (spellEntries.length) {
      const desiredSpells = CASTER_CLASSES.has(cls.id) ? Math.min(5, 2 + Math.floor(lvl / 2)) : Math.min(3, 2 + Math.floor(lvl / 5));
      const maxSpellLv = Math.max(1, Math.ceil(lvl / 2));
      const eligibleSpells = spellEntries.filter(sp =>
        sp && sp.name && sp.combat && (sp.spellLevel == null || sp.spellLevel <= maxSpellLv) && !spells.includes(sp.name)
      );
      if (HEALER_CLASSES.has(cls.id) && !spells.includes("Mend Wounds") && spellsDb["Mend Wounds"]) {
        spells.unshift("Mend Wounds");
      }
      let tries = 0;
      while (spells.length < desiredSpells && eligibleSpells.length > 0 && tries < 20) {
        tries++;
        const sp = pickRandom(eligibleSpells);
        if (sp && !spells.includes(sp.name)) {
          if (CASTER_CLASSES.has(cls.id) || (sp.mp || 1) <= 4) spells.push(sp.name);
        }
      }
    }

    const gearVal = Object.values(equipment).reduce((sum, id) => sum + (itemsDb[id]?.value || 0), 0);
    const hireCost = Math.round(75 + lvl * 80 + Math.min(250, gearVal * 0.35));

    const comp = normalizeCompanion({
      id: `adv_${Date.now()}_${Math.floor(Math.random() * 100000)}`,
      name,
      raceId: race.id,
      raceName: race.name,
      classId: cls.id,
      className: cls.name,
      subclassId: pickedSub?.id || null,
      subclassName: pickedSub?.name || null,
      buildId: pickedBuild.id,
      personality,
      stance: pickedBuild.stance,
      gold: Math.round(40 + lvl * 28 + randInt(0, 35)),
      level: lvl,
      xp: 0,
      baseStats: stats,
      bonusHp: (cls.bonusHp || 0) + (race.bonusHp || 0),
      bonusMp: (cls.bonusMp || 0) + (race.bonusMp || 0),
      bonusAc: race.bonusAc || 0,
      equipment,
      skills,
      spells,
      hireCost,
      gearTierV: RECRUIT_GEAR_TIER_VERSION,
      recruitable,
      bark: pickRandom(recruitable ? RECRUIT_BARKS : GENERIC_BARKS),
      bio: `${personality} ${race.name} ${cls.name} (${pickedBuild.name}) traveling the Oakhaven frontier.`
    }, itemsDb);
    return comp;
  }

  function rollTavernAdventurers(st, ctx) {
    if (!st) return [];
    const itemsDb = ctx?.itemsDb || global.OAKHAVEN?.items || {};
    ensurePartyState(st, itemsDb);
    const usedNames = new Set((st.party || []).map(c => c.name));
    const heroLv = Math.max(1, st.level || 1);
    const count = 4;
    const next = [];
    for (let i = 0; i < count; i++) {
      const recruitable = Math.random() < 0.20; // exact 1-in-5 chance per tavern traveler
      const offset = randInt(-1, 1);
      const lvl = clamp(heroLv + offset, 1, 20);
      next.push(buildRandomAdventurer(lvl, recruitable, usedNames, ctx));
    }
    st.tavernAdventurers = next;
    st.tavernTipRevealed = false;
    return next;
  }

  function awardPartyXp(st, amt, itemsDb, callbacks) {
    if (!st || !amt || !Array.isArray(st.party) || st.party.length === 0) return;
    const spellsDb = callbacks?.spellsDb || global.OAKHAVEN?.spells || {};
    const addLog = callbacks?.addLog || (() => {});
    const toast = callbacks?.toast || (() => {});
    const sfx = callbacks?.sfx || (() => {});

    for (const comp of st.party) {
      if (!comp || comp.level >= 20) continue;
      comp.xp = (comp.xp || 0) + amt;
      let needed = comp.level * 100;
      let leveled = false;
      const build = resolveCompanionBuild(comp);
      const statOrder = build?.statOrder || (CLASS_STAT_PROFILE[comp.classId] || CLASS_STAT_PROFILE.warrior).order;
      while (comp.level < 20 && comp.xp >= needed) {
        comp.xp -= needed;
        comp.level++;
        leveled = true;
        const statPick = (comp.level % 3 === 0) ? statOrder[1] : (comp.level % 5 === 0 ? statOrder[2] : statOrder[0]);
        comp.baseStats[statPick] = (comp.baseStats[statPick] || 3) + 1;

        // Learn a new build-aligned spell on odd levels for casters
        if (comp.level % 2 === 1 && CASTER_CLASSES.has(comp.classId)) {
          const maxSpLv = Math.ceil(comp.level / 2);
          const candidates = Object.values(spellsDb).filter(sp =>
            sp && sp.name && sp.combat && (sp.spellLevel == null || sp.spellLevel <= maxSpLv) && !comp.spells.includes(sp.name)
          );
          if (candidates.length && comp.spells.length < 6) {
            const aligned = build?.preferSpells
              ? candidates.filter(sp => build.preferSpells.test(`${sp.name} ${sp.desc || ""}`.toLowerCase()))
              : [];
            const learned = pickRandom(aligned.length ? aligned : candidates);
            if (learned) {
              comp.spells.push(learned.name);
              recordCompanionActivity(comp, `Learned ${learned.name} at Lv.${comp.level}`);
            }
          }
        }

        const d = getCompanionDerived(comp, itemsDb);
        comp.hp = d.maxHp;
        comp.mp = d.maxMp;
        comp.downed = false;

        const statName = statPick.charAt(0).toUpperCase() + statPick.slice(1);
        recordCompanionActivity(comp, `Reached Lv.${comp.level} (+1 ${statName})`);
        toast(`⭐ ${comp.name} reached Lv.${comp.level}! (+1 ${statName}, full HP/MP)`, "gold");
        addLog(`⭐ Companion ${comp.name} leveled up to Lv.${comp.level} (+1 ${statName} toward ${build.name})!`, "gold");
        needed = comp.level * 100;
      }
      if (leveled) sfx("levelUp");
      if (comp.level >= 20) comp.xp = 0;
    }
  }

  function addToCompanionInventory(comp, itemId, qty, itemsDb, isStackableFn, maxStack = 20) {
    if (!comp || !itemId || qty <= 0) return 0;
    if (!Array.isArray(comp.inventory)) comp.inventory = [];
    const it = itemsDb?.[itemId];
    if (!it) return 0;
    const stackable = typeof isStackableFn === "function"
      ? isStackableFn(itemId)
      : (it.type === "material" || it.type === "consumable" || it.type === "bomb");
    let remaining = qty;
    if (stackable) {
      for (let i = 0; i < comp.inventory.length && remaining > 0; i++) {
        if (getItemId(comp.inventory[i]) === itemId) {
          const curQ = getItemQty(comp.inventory[i]);
          if (curQ < maxStack) {
            const addAmt = Math.min(remaining, maxStack - curQ);
            comp.inventory[i] = { id: itemId, qty: curQ + addAmt };
            remaining -= addAmt;
          }
        }
      }
    }
    while (remaining > 0 && comp.inventory.length < COMPANION_INV_SLOTS) {
      if (stackable) {
        const chunk = Math.min(remaining, maxStack);
        comp.inventory.push({ id: itemId, qty: chunk });
        remaining -= chunk;
      } else {
        comp.inventory.push(itemId);
        remaining -= 1;
      }
    }
    return qty - remaining;
  }

  function storeCompanionItem(comp, itemId, qty, st, itemsDb, ctx) {
    const count = Math.max(1, qty || 1);
    if (!comp || !itemId || !itemsDb?.[itemId]) {
      return { addedToComp: 0, addedToPouch: 0, addedToHero: 0, totalAdded: 0, destLabel: "personal pack" };
    }
    const addedToComp = addToCompanionInventory(comp, itemId, count, itemsDb, ctx?.isStackableMaterial);
    let remaining = count - addedToComp;
    let addedToPouch = 0;
    let addedToHero = 0;

    if (remaining > 0 && st) {
      addedToPouch = addToSharedPouch(st, itemId, remaining, itemsDb, ctx?.isStackableMaterial);
      remaining -= addedToPouch;
    }
    if (remaining > 0 && typeof ctx?.awardItemToHero === "function") {
      for (let k = 0; k < remaining; k++) {
        if (ctx.awardItemToHero(itemId)) addedToHero++;
      }
      remaining -= addedToHero;
    }

    const totalAdded = addedToComp + addedToPouch + addedToHero;
    let destLabel = "personal pack";
    if (addedToComp <= 0 && addedToPouch > 0) destLabel = "Shared Pouch (pack full)";
    else if (addedToComp <= 0 && addedToHero > 0) destLabel = "Hero Pack/Vault (pack full)";
    else if (addedToComp > 0 && (addedToPouch > 0 || addedToHero > 0)) destLabel = "personal pack + overflow";

    return { addedToComp, addedToPouch, addedToHero, totalAdded, destLabel };
  }

  function tryAutoEquipCompanionItem(comp, itemId, st, itemsDb, ctx) {
    const it = itemsDb?.[itemId];
    if (!comp || !it || !EQUIP_SLOT_SET.has(it.type)) return { equipped: false };
    const ev = evaluateEquipmentUpgrade(comp, itemId, itemsDb);
    if (!ev.fitsBuild || !ev.isUpgrade) return { equipped: false, ev };

    if (!comp.equipment || typeof comp.equipment !== "object") {
      comp.equipment = { weapon: null, armor: null, offhand: null, accessory: null, cloak: null };
    }
    const prevId = comp.equipment[it.type] || null;
    comp.equipment[it.type] = itemId;
    let prevStore = null;
    if (prevId) {
      prevStore = storeCompanionItem(comp, prevId, 1, st, itemsDb, ctx);
    }
    const cd = getCompanionDerived(comp, itemsDb);
    comp.hp = Math.min(cd.maxHp, comp.hp ?? cd.maxHp);
    comp.mp = Math.min(cd.maxMp, comp.mp ?? cd.maxMp);
    return { equipped: true, slot: it.type, prevId, prevStore, ev };
  }

  function autoEquipCompanionInventory(comp, st, itemsDb, ctx) {
    if (!comp || comp.dead || comp.downed || (comp.hp || 0) <= 0 || !Array.isArray(comp.inventory) || !comp.inventory.length) {
      return false;
    }
    let changed = false;
    let guard = 0;
    while (guard < COMPANION_INV_SLOTS + 2) {
      guard++;
      let best = null;
      comp.inventory.forEach((entry, idx) => {
        const eid = getItemId(entry);
        const it = itemsDb?.[eid];
        if (!it || !EQUIP_SLOT_SET.has(it.type)) return;
        const ev = evaluateEquipmentUpgrade(comp, eid, itemsDb);
        if (!ev.fitsBuild || !ev.isUpgrade) return;
        if (!best || ev.gain > best.ev.gain) {
          best = { idx, eid, it, ev };
        }
      });
      if (!best) break;
      const pulledId = consumeOneFromArray(comp.inventory, best.idx);
      if (!pulledId) break;
      const eqRes = tryAutoEquipCompanionItem(comp, pulledId, st, itemsDb, ctx);
      if (eqRes.equipped) {
        const prevName = eqRes.prevId && itemsDb[eqRes.prevId] ? itemsDb[eqRes.prevId].name : null;
        recordCompanionActivity(comp, `Auto-equipped ${best.it.name}${prevName ? ` (stowed ${prevName})` : ""}`);
        ctx?.addLog?.(`🛡️ ${comp.name} equipped ${best.it.name} from their Personal Pack${prevName ? ` (stowed ${prevName})` : ""}.`, "info");
        changed = true;
      } else {
        storeCompanionItem(comp, pulledId, 1, st, itemsDb, ctx);
        break;
      }
    }
    return changed;
  }

  function isCompanionAway(comp) {
    return !!(comp && comp.townRun);
  }

  function isCompanionAvailable(comp) {
    return !!(comp && !comp.dead && !comp.downed && (comp.hp || 0) > 0 && !comp.townRun);
  }

  const VANGUARD_ROLES = new Set(["warrior", "barbarian", "paladin", "monk"]);
  const HEALER_ROLES = new Set(["cleric", "druid", "paladin", "bard", "theurge"]);
  const ARCANE_ROLES = new Set(["arcanist", "wizard", "sorcerer", "warlock", "witch", "theurge", "druid", "bard"]);
  const SCOUT_ROLES = new Set(["rogue", "ranger", "monk", "bard"]);

  function getActorRoles(actor) {
    if (!actor || typeof actor !== "object") return { vanguard: false, healer: false, arcane: false, scout: false };
    const cid = String(actor.classId || actor.classKey || actor.class || "").toLowerCase();
    const skills = Array.isArray(actor.skills) ? actor.skills : [];
    return {
      vanguard: VANGUARD_ROLES.has(cid),
      healer: HEALER_ROLES.has(cid) || skills.includes("Medicine"),
      arcane: ARCANE_ROLES.has(cid),
      scout: SCOUT_ROLES.has(cid) || skills.includes("Perception") || skills.includes("Stealth") || skills.includes("Survival")
    };
  }

  function computeCompanySynergies(st, itemsDb) {
    const empty = {
      activeCount: 0,
      vanguards: [],
      healers: [],
      arcanes: [],
      scouts: [],
      ironLine: false,
      crossfire: false,
      fieldTriage: false,
      watchfulCompany: false,
      healerBonus: 0,
      healerName: "",
      scoutName: "",
      badges: []
    };
    if (!st) return empty;
    const availComps = Array.isArray(st.party) ? st.party.filter(isCompanionAvailable) : [];
    if (availComps.length === 0) return empty; // Solo heroes earn zero company synergies!

    const activeMembers = [
      { actor: st, name: st.name || "Hero", isHero: true, roles: getActorRoles(st), spirit: Number(st.stats?.spirit ?? st.baseStats?.spirit ?? 2) || 2 },
      ...availComps.map(c => {
        const cd = getCompanionDerived(c, itemsDb || global.OAKHAVEN?.items);
        return {
          actor: c,
          name: c.name || "Ally",
          isHero: false,
          roles: getActorRoles(c),
          spirit: Number(cd?.s?.spirit ?? c.baseStats?.spirit ?? 2) || 2
        };
      })
    ];

    const vanguards = activeMembers.filter(m => m.roles.vanguard);
    const healers = activeMembers.filter(m => m.roles.healer);
    const arcanes = activeMembers.filter(m => m.roles.arcane);
    const scouts = activeMembers.filter(m => m.roles.scout);

    const ironLine = vanguards.length > 0 && healers.length > 0;
    const crossfire = (vanguards.length > 0 || scouts.length > 0) && arcanes.length > 0;
    const fieldTriage = healers.length > 0;
    const watchfulCompany = scouts.length > 0;

    let bestHealerSpirit = 0;
    let healerName = "";
    for (const h of healers) {
      if (h.spirit >= bestHealerSpirit) {
        bestHealerSpirit = h.spirit;
        healerName = h.name.split(" ")[0];
      }
    }
    const healerBonus = fieldTriage ? Math.max(3, Math.min(8, 2 + Math.floor(bestHealerSpirit * 0.75))) : 0;
    const scoutName = scouts.length > 0 ? scouts[0].name.split(" ")[0] : "";

    const badges = [];
    if (ironLine) {
      badges.push({
        id: "ironLine",
        icon: "🛡️",
        label: "Iron Line",
        tip: "Vanguard + Healer Synergy: +1 AC within 10 ft of an ally; once per battle a Vanguard within 15 ft intercepts 35% of a heavy blow."
      });
    }
    if (crossfire) {
      badges.push({
        id: "crossfire",
        icon: "⚡",
        label: "Crossfire",
        tip: "Frontline/Scout + Arcane Synergy: Ranged & spell hits against enemies engaged in melee by a Vanguard/Scout deal +15% dmg (min +2) and shred -1 AC (1t)."
      });
    }
    if (fieldTriage) {
      badges.push({
        id: "fieldTriage",
        icon: "💚",
        label: "Field Triage",
        tip: `Healer Synergy (${healerName}): Downed allies revive at 25% HP on victory, combat heals grant Triage Ward (-2 dmg, 1t), and Short Rest heals +${healerBonus} bonus HP.`
      });
    }
    if (watchfulCompany) {
      badges.push({
        id: "watchfulCompany",
        icon: "👁️",
        label: "Camp Watch",
        tip: `Scout Synergy (${scoutName}): Halves wilderness rest ambush odds (1/10 → 1/20 & 1/4 → 1/8) and grants +2 Initiative + Evade (1t) if ambushed.`
      });
    }

    return {
      activeCount: badges.length,
      vanguards,
      healers,
      arcanes,
      scouts,
      ironLine,
      crossfire,
      fieldTriage,
      watchfulCompany,
      healerBonus,
      healerName,
      scoutName,
      badges
    };
  }

  function collectCompanionCourierDonations(st, courierId, itemsDb, ctx) {
    const sellItems = [];
    const vaultItems = [];
    const summaryLines = [];
    if (!st || !Array.isArray(st.party)) return { sellItems, vaultItems, summaryLines };
    const db = itemsDb || global.OAKHAVEN?.items || {};

    for (const comp of st.party) {
      if (!comp || comp.id === courierId || !isCompanionAvailable(comp)) continue;
      const inv = Array.isArray(comp.inventory) ? comp.inventory : [];
      if (!inv.length) continue;
      const firstName = (comp.name || "Ally").split(" ")[0];
      let keptPotions = 0;
      const compSellNames = [];
      const compVaultNames = [];

      inv.forEach((entry, invIdx) => {
        const eid = getItemId(entry);
        const qty = getItemQty(entry);
        const it = db[eid];
        if (!it) return;

        if (it.type === "material") {
          vaultItems.push({ id: eid, qty, shared: true, ownerId: comp.id, ownerName: firstName, invIdx });
          compVaultNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
          return;
        }
        if (it.type === "consumable" && (it.healHp || it.healMp)) {
          if (keptPotions < 2) { keptPotions++; return; }
          const val = Math.max(1, (it.value || 10) * qty);
          sellItems.push({ id: eid, qty, value: val, ownerId: comp.id, ownerName: firstName, invIdx });
          compSellNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
          return;
        }
        if (it.type === "bomb") return;
        if (EQUIP_SLOT_SET.has(it.type)) {
          const ev = evaluateEquipmentUpgrade(comp, eid, db);
          if (ev.gain >= 2.5) return;
          const val = Math.max(1, (it.value || 10) * qty);
          sellItems.push({ id: eid, qty, value: val, ownerId: comp.id, ownerName: firstName, invIdx });
          compSellNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
          return;
        }
        if (it.type === "spell_scroll" && it.unlocksSpell) {
          const fit = evaluateScrollFit(comp, it.unlocksSpell, ctx);
          if (!fit.fits && ["rare", "very_rare", "legendary", "fabled"].includes(it.rarity)) {
            vaultItems.push({ id: eid, qty, shared: true, ownerId: comp.id, ownerName: firstName, invIdx });
            compVaultNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
          } else if (!fit.fits) {
            const val = Math.max(1, (it.value || 10) * qty);
            sellItems.push({ id: eid, qty, value: val, ownerId: comp.id, ownerName: firstName, invIdx });
            compSellNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
          }
          return;
        }
        if (it.type === "ability_manual" && it.unlocksAbility) {
          const fit = evaluateManualFit(comp, it.unlocksAbility, ctx);
          if (!fit.fits && ["rare", "very_rare", "legendary", "fabled"].includes(it.rarity)) {
            vaultItems.push({ id: eid, qty, shared: true, ownerId: comp.id, ownerName: firstName, invIdx });
            compVaultNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
          } else if (!fit.fits) {
            const val = Math.max(1, (it.value || 10) * qty);
            sellItems.push({ id: eid, qty, value: val, ownerId: comp.id, ownerName: firstName, invIdx });
            compSellNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
          }
          return;
        }
        if (it.type === "valuable" ||
          (it.type === "schematic" && it.unlocksRecipe && (st.unlockedRecipes || []).includes(it.unlocksRecipe)) ||
          it.type === "consumable") {
          const val = Math.max(1, (it.value || 10) * qty);
          sellItems.push({ id: eid, qty, value: val, ownerId: comp.id, ownerName: firstName, invIdx });
          compSellNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
        }
      });

      if (compSellNames.length || compVaultNames.length) {
        const parts = [];
        if (compSellNames.length) parts.push(`Sell: ${compSellNames.slice(0, 2).join(", ")}${compSellNames.length > 2 ? ` +${compSellNames.length - 2}` : ""}`);
        if (compVaultNames.length) parts.push(`Vault: ${compVaultNames.slice(0, 2).join(", ")}${compVaultNames.length > 2 ? ` +${compVaultNames.length - 2}` : ""}`);
        summaryLines.push(`${firstName} → ${parts.join(" • ")}`);
      }
    }

    return { sellItems, vaultItems, summaryLines };
  }

  function splitPartyGold(st, totalGold, ctx) {
    if (!st || !totalGold || totalGold <= 0) return { heroGold: 0, compShare: 0, shares: 1 };
    const living = Array.isArray(st.party)
      ? st.party.filter(c => isCompanionAvailable(c))
      : [];
    if (!living.length) {
      st.gold = Math.max(0, Math.floor((st.gold || 0) + totalGold));
      return { heroGold: totalGold, compShare: 0, shares: 1 };
    }
    const shares = 1 + living.length;
    const compShare = Math.floor(totalGold / shares);
    const heroGold = totalGold - compShare * living.length;
    st.gold = Math.max(0, Math.floor((st.gold || 0) + heroGold));
    if (compShare > 0) {
      for (const comp of living) {
        comp.gold = Math.max(0, Math.floor((comp.gold || 0) + compShare));
      }
      ctx?.addLog?.(`💰 Split ${totalGold} GP (${shares} ways → You +${heroGold} GP, allies +${compShare} GP each).`, "info");
    }
    return { heroGold, compShare, shares };
  }

  function awardPartyGold(st, heroGoldAmt, ctx) {
    return splitPartyGold(st, heroGoldAmt, ctx).compShare;
  }

  function canPlaceInSharedPouch(itemId, itemsDb) {
    const it = itemsDb?.[itemId];
    if (!it) return false;
    return ["consumable", "bomb", "weapon", "armor", "offhand", "cloak", "accessory", "material", "spell_scroll"].includes(it.type);
  }

  function addToSharedPouch(st, itemId, qty, itemsDb, isStackableFn, maxStack = 20) {
    ensurePartyState(st, itemsDb);
    if (!canPlaceInSharedPouch(itemId, itemsDb) || qty <= 0) return 0;
    const stackable = typeof isStackableFn === "function"
      ? isStackableFn(itemId)
      : (itemsDb[itemId]?.type === "material" || itemsDb[itemId]?.type === "consumable" || itemsDb[itemId]?.type === "bomb");
    let remaining = qty;
    if (stackable) {
      for (let i = 0; i < st.sharedPouch.length && remaining > 0; i++) {
        if (getItemId(st.sharedPouch[i]) === itemId) {
          const curQ = getItemQty(st.sharedPouch[i]);
          if (curQ < maxStack) {
            const space = maxStack - curQ;
            const addAmt = Math.min(remaining, space);
            st.sharedPouch[i] = { id: itemId, qty: curQ + addAmt };
            remaining -= addAmt;
          }
        }
      }
    }
    while (remaining > 0 && st.sharedPouch.length < SHARED_POUCH_SLOTS) {
      if (stackable) {
        const chunk = Math.min(remaining, maxStack);
        st.sharedPouch.push({ id: itemId, qty: chunk });
        remaining -= chunk;
      } else {
        st.sharedPouch.push(itemId);
        remaining -= 1;
      }
    }
    return qty - remaining;
  }

  function storeCompanionItem(comp, itemId, qty, st, itemsDb, ctx) {
    const count = Math.max(1, qty || 1);
    if (!comp || !itemId || !itemsDb?.[itemId]) {
      return { addedToComp: 0, addedToPouch: 0, addedToHero: 0, totalAdded: 0, destLabel: "personal pack" };
    }
    const addedToComp = addToCompanionInventory(comp, itemId, count, itemsDb, ctx?.isStackableMaterial);
    let remaining = count - addedToComp;
    let addedToPouch = 0;
    let addedToHero = 0;

    if (remaining > 0 && st) {
      addedToPouch = addToSharedPouch(st, itemId, remaining, itemsDb, ctx?.isStackableMaterial);
      remaining -= addedToPouch;
    }
    if (remaining > 0 && typeof ctx?.awardItemToHero === "function") {
      for (let k = 0; k < remaining; k++) {
        if (ctx.awardItemToHero(itemId)) addedToHero++;
      }
      remaining -= addedToHero;
    }

    const totalAdded = addedToComp + addedToPouch + addedToHero;
    let destLabel = "personal pack";
    if (addedToComp <= 0 && addedToPouch > 0) destLabel = "Shared Pouch (pack full)";
    else if (addedToComp <= 0 && addedToHero > 0) destLabel = "Hero Pack/Vault (pack full)";
    else if (addedToComp > 0 && (addedToPouch > 0 || addedToHero > 0)) destLabel = "personal pack + overflow";

    return { addedToComp, addedToPouch, addedToHero, totalAdded, destLabel };
  }

  function tryAutoEquipCompanionItem(comp, itemId, st, itemsDb, ctx) {
    const it = itemsDb?.[itemId];
    if (!comp || !it || !EQUIP_SLOT_SET.has(it.type)) return { equipped: false };
    const ev = evaluateEquipmentUpgrade(comp, itemId, itemsDb);
    if (!ev.fitsBuild || !ev.isUpgrade) return { equipped: false, ev };

    if (!comp.equipment || typeof comp.equipment !== "object") {
      comp.equipment = { weapon: null, armor: null, offhand: null, accessory: null, cloak: null };
    }
    const prevId = comp.equipment[it.type] || null;
    comp.equipment[it.type] = itemId;
    let prevStore = null;
    if (prevId) {
      prevStore = storeCompanionItem(comp, prevId, 1, st, itemsDb, ctx);
    }
    const cd = getCompanionDerived(comp, itemsDb);
    comp.hp = Math.min(cd.maxHp, comp.hp ?? cd.maxHp);
    comp.mp = Math.min(cd.maxMp, comp.mp ?? cd.maxMp);
    return { equipped: true, slot: it.type, prevId, prevStore, ev };
  }

  function autoEquipCompanionInventory(comp, st, itemsDb, ctx) {
    if (!comp || comp.dead || comp.downed || (comp.hp || 0) <= 0 || !Array.isArray(comp.inventory) || !comp.inventory.length) {
      return false;
    }
    let changed = false;
    let guard = 0;
    while (guard < COMPANION_INV_SLOTS + 2) {
      guard++;
      let best = null;
      comp.inventory.forEach((entry, idx) => {
        const eid = getItemId(entry);
        const it = itemsDb?.[eid];
        if (!it || !EQUIP_SLOT_SET.has(it.type)) return;
        const ev = evaluateEquipmentUpgrade(comp, eid, itemsDb);
        if (!ev.fitsBuild || !ev.isUpgrade) return;
        if (!best || ev.gain > best.ev.gain) {
          best = { idx, eid, it, ev };
        }
      });
      if (!best) break;
      const pulledId = consumeOneFromArray(comp.inventory, best.idx);
      if (!pulledId) break;
      const eqRes = tryAutoEquipCompanionItem(comp, pulledId, st, itemsDb, ctx);
      if (eqRes.equipped) {
        const prevName = eqRes.prevId && itemsDb[eqRes.prevId] ? itemsDb[eqRes.prevId].name : null;
        recordCompanionActivity(comp, `Auto-equipped ${best.it.name}${prevName ? ` (stowed ${prevName})` : ""}`);
        ctx?.addLog?.(`🛡️ ${comp.name} equipped ${best.it.name} from their Personal Pack${prevName ? ` (stowed ${prevName})` : ""}.`, "info");
        changed = true;
      } else {
        storeCompanionItem(comp, pulledId, 1, st, itemsDb, ctx);
        break;
      }
    }
    return changed;
  }

  function consumeOneFromArray(arr, idx) {
    if (!Array.isArray(arr) || idx < 0 || idx >= arr.length) return null;
    const entry = arr[idx];
    const id = getItemId(entry);
    const qty = getItemQty(entry);
    if (qty > 1) arr[idx] = { id, qty: qty - 1 };
    else arr.splice(idx, 1);
    return id;
  }

  function autoUpgradeFromSharedPouch(st, itemsDb, logFn) {
    ensurePartyState(st, itemsDb);
    if (!st.party.length) return false;
    let changed = false;
    if (st.sharedPouch.length) {
      for (let i = 0; i < st.sharedPouch.length; i++) {
        const entry = st.sharedPouch[i];
        const id = getItemId(entry);
        const it = itemsDb?.[id];
        if (!it || !EQUIP_SLOT_SET.has(it.type)) continue;
        let bestComp = null;
        let bestGain = 1.0; // only equip if strictly better for their build
        for (const comp of st.party) {
          if (!comp || comp.dead || comp.downed || comp.hp <= 0) continue;
          const ev = evaluateEquipmentUpgrade(comp, id, itemsDb);
          if (ev.fitsBuild && ev.isUpgrade && ev.gain >= bestGain) {
            bestGain = ev.gain;
            bestComp = comp;
          }
        }
        if (bestComp) {
          const prevId = bestComp.equipment[it.type];
          bestComp.equipment[it.type] = id;
          const qty = getItemQty(entry);
          if (qty > 1) {
            st.sharedPouch[i] = { id, qty: qty - 1 };
            if (prevId && st.sharedPouch.length < SHARED_POUCH_SLOTS) st.sharedPouch.push(prevId);
            else if (prevId) storeCompanionItem(bestComp, prevId, 1, st, itemsDb, null);
          } else {
            if (prevId) st.sharedPouch[i] = prevId;
            else { st.sharedPouch.splice(i, 1); i--; }
          }
          const nd = getCompanionDerived(bestComp, itemsDb);
          bestComp.hp = Math.min(nd.maxHp, bestComp.hp);
          bestComp.mp = Math.min(nd.maxMp, bestComp.mp);
          if (logFn) logFn(`🛡️ ${bestComp.name} equipped ${it.name} from the Shared Party Pouch.`, "info");
          changed = true;
        }
      }
    }
    for (const comp of st.party) {
      if (autoEquipCompanionInventory(comp, st, itemsDb, { addLog: logFn })) {
        changed = true;
      }
    }
    return changed;
  }

  function autoUseSharedPouchInCombat(comp, st, activeCombat, itemsDb, vtt, logFn) {
    if (!comp || !st || comp.dead) return false;
    const d = getCompanionDerived(comp, itemsDb);
    const u = vtt?.state ? (vtt.state.companions || []).find(c => c.id === comp.id) : null;
    const findBestPot = (arr, fn) => {
      let bestIdx = -1, bestVal = 0;
      (arr || []).forEach((entry, idx) => {
        const it = itemsDb?.[getItemId(entry)];
        const val = it?.type === "consumable" ? fn(it) : 0;
        if (val > bestVal) { bestVal = val; bestIdx = idx; }
      });
      return bestIdx;
    };
    const applyConsumableExtras = (it) => {
      const notes = [];
      if (it.healHp) {
        comp.hp = Math.min(d.maxHp, comp.hp + it.healHp);
        notes.push(`+${it.healHp} HP`);
      }
      if (it.healMp) {
        comp.mp = Math.min(d.maxMp, comp.mp + it.healMp);
        notes.push(`+${it.healMp} MP`);
      }
      if (it.selfCleanse && u && (u.poisonedTurns || 0) > 0) {
        u.poisonedTurns = 0;
        notes.push("cleansed DoTs");
      }
      if (it.shieldTurns) {
        comp.shieldTurns = Math.max(comp.shieldTurns || 0, it.shieldTurns);
        notes.push(`+3 AC (${it.shieldTurns}t)`);
      }
      if (it.evadeTurns) {
        comp.evadeTurns = Math.max(comp.evadeTurns || 0, it.evadeTurns);
        notes.push(`Evade (${it.evadeTurns}t)`);
      }
      const atkSpec = it.selfBuffAtk || it.atkBuff;
      if (atkSpec && u) {
        const amt = typeof atkSpec === "object" ? (atkSpec.atk || 2) : atkSpec;
        const turns = typeof atkSpec === "object" ? (atkSpec.turns || 2) : 2;
        u.atkBuff = Math.max(u.atkBuff || 0, amt);
        u.atkBuffTurns = Math.max(u.atkBuffTurns || 0, turns);
        notes.push(`+${amt} ATK (${turns}t)`);
      }
      const drSpec = it.dmgReduceTurns || it.dmgReduce;
      if (drSpec && u) {
        const amt = typeof drSpec === "object" ? (drSpec.amt || 2) : drSpec;
        const turns = typeof drSpec === "object" ? (drSpec.turns || 2) : 2;
        u.dmgReduceTurns = { amt, turns };
        notes.push(`-${amt} DR (${turns}t)`);
      }
      if (it.grantMoveFt && u) {
        const cells = Math.max(1, Math.round(it.grantMoveFt / 5));
        u.moveLeft = (u.moveLeft || 0) + cells;
        notes.push(`+${it.grantMoveFt}ft Move`);
      }
      if (it.empowerNextSpell && u) {
        u.empowerNextSpell = true;
        notes.push("Empower Spell");
      }
      if (u) {
        u.hp = comp.hp;
        u.mp = comp.mp;
      }
      return notes;
    };

    if (activeCombat?.noPotions) return false;

    // Priority 0: Status Cleanse (if poisoned / afflicted with DoTs)
    if (u && (u.poisonedTurns || 0) > 0) {
      let fromSelf = true;
      let clIdx = findBestPot(comp.inventory, it => it.selfCleanse ? (10 + (it.healHp || 0)) : 0);
      if (clIdx === -1) {
        fromSelf = false;
        clIdx = findBestPot(st.sharedPouch, it => it.selfCleanse ? (10 + (it.healHp || 0)) : 0);
      }
      if (clIdx !== -1) {
        const usedId = consumeOneFromArray(fromSelf ? comp.inventory : st.sharedPouch, clIdx);
        const it = itemsDb[usedId];
        const notes = applyConsumableExtras(it);
        if (u) vtt.spawnFloat(u.x, u.y, "🧼 CLEANSED!", "#67e8f9");
        const srcLbl = fromSelf ? "their pack" : "Shared Pouch";
        const line = `🧪 ${comp.name} drinks ${it.name} from ${srcLbl} (${notes.join(", ")})!`;
        if (activeCombat?.log) activeCombat.log.unshift(line);
        if (logFn) logFn(line, "good");
        return true;
      }
    }

    // Priority 1: Emergency Healing Potion (personal pack first, then Shared Pouch) if HP <= 48%
    if (comp.hp > 0 && comp.hp <= Math.ceil(d.maxHp * 0.48)) {
      let fromSelf = true;
      let potIdx = findBestPot(comp.inventory, it => it.healHp || 0);
      if (potIdx === -1) {
        fromSelf = false;
        potIdx = findBestPot(st.sharedPouch, it => it.healHp || 0);
      }
      if (potIdx !== -1) {
        const usedId = consumeOneFromArray(fromSelf ? comp.inventory : st.sharedPouch, potIdx);
        const it = itemsDb[usedId];
        const notes = applyConsumableExtras(it);
        if (u) vtt.spawnFloat(u.x, u.y, `🧪 +${it.healHp} HP`, "#4ade80");
        const srcLbl = fromSelf ? "their pack" : "Shared Pouch";
        const line = `🧪 ${comp.name} drinks ${it.name} from ${srcLbl} (${notes.join(", ")} → ${comp.hp}/${d.maxHp})!`;
        if (activeCombat?.log) activeCombat.log.unshift(line);
        if (logFn) logFn(line, "good");
        return true;
      }
    }

    // Priority 2: Mana potion (personal pack first, then Shared Pouch) if caster/MP-user MP <= 2
    if (comp.mp <= 2 && (CASTER_CLASSES.has(comp.classId) || (comp.spells || []).length > 0)) {
      let fromSelf = true;
      let mpIdx = findBestPot(comp.inventory, it => it.healMp || 0);
      if (mpIdx === -1) {
        fromSelf = false;
        mpIdx = findBestPot(st.sharedPouch, it => it.healMp || 0);
      }
      if (mpIdx !== -1) {
        const usedId = consumeOneFromArray(fromSelf ? comp.inventory : st.sharedPouch, mpIdx);
        const it = itemsDb[usedId];
        const notes = applyConsumableExtras(it);
        if (u) vtt.spawnFloat(u.x, u.y, `🔷 +${it.healMp} MP`, "#38bdf8");
        const srcLbl = fromSelf ? "their pack" : "Shared Pouch";
        const line = `🔷 ${comp.name} drinks ${it.name} from ${srcLbl} (${notes.join(", ")})!`;
        if (activeCombat?.log) activeCombat.log.unshift(line);
        return true;
      }
    }

    // Priority 3: Tactical Buff Elixirs against bosses or tough fights
    const hasActiveBuff = !!(u && ((u.atkBuffTurns || 0) > 0 || u.empowerNextSpell || (comp.shieldTurns || 0) > 0 || (comp.evadeTurns || 0) > 0 || u.dmgReduceTurns));
    const isToughFight = !!(activeCombat?.isBoss || (activeCombat?.maxHp || activeCombat?.hp || 0) >= d.maxHp);
    if (comp.hp > 0 && !hasActiveBuff && isToughFight) {
      const scoreBuff = (it) => {
        let sc = 0;
        if (it.selfBuffAtk || it.atkBuff) sc += 5;
        if (it.shieldTurns) sc += 4;
        if (it.evadeTurns) sc += 4;
        if (it.dmgReduceTurns || it.dmgReduce) sc += 4;
        if (it.empowerNextSpell && (CASTER_CLASSES.has(comp.classId) || (comp.spells || []).length > 0)) sc += 6;
        return sc;
      };
      let fromSelf = true;
      let bufIdx = findBestPot(comp.inventory, scoreBuff);
      if (bufIdx === -1 && activeCombat?.isBoss) {
        fromSelf = false;
        bufIdx = findBestPot(st.sharedPouch, scoreBuff);
      }
      if (bufIdx !== -1) {
        const usedId = consumeOneFromArray(fromSelf ? comp.inventory : st.sharedPouch, bufIdx);
        const it = itemsDb[usedId];
        const notes = applyConsumableExtras(it);
        if (u) vtt.spawnFloat(u.x, u.y, `⚗️ BUFFED!`, "#fbbf24");
        const srcLbl = fromSelf ? "their pack" : "Shared Pouch";
        const line = `⚗️ ${comp.name} quaffs ${it.name} from ${srcLbl} (${notes.join(", ")})!`;
        if (activeCombat?.log) activeCombat.log.unshift(line);
        if (logFn) logFn(line, "info");
        return true;
      }
    }
    return false;
  }

  function giveItemToCompanion(st, srcContainer, srcIdx, targetId, ctx) {
    if (!st) return { ok: false, msg: "No active game." };
    ensurePartyState(st, ctx?.itemsDb);
    const itemsDb = ctx?.itemsDb || global.OAKHAVEN?.items || {};
    const srcArr = srcContainer === "sharedPouch" ? st.sharedPouch : st.backpack;
    if (!Array.isArray(srcArr) || srcIdx < 0 || srcIdx >= srcArr.length) {
      return { ok: false, msg: "Item no longer available." };
    }
    const entry = srcArr[srcIdx];
    const id = getItemId(entry);
    const qty = getItemQty(entry);
    const it = itemsDb[id];
    if (!it) return { ok: false, msg: "Unknown item." };

    const isHero = targetId === "hero";
    const comp = isHero ? null : st.party.find(c => c.id === targetId);
    if (!isHero && !comp) return { ok: false, msg: "Party member not found." };
    if (comp && comp.dead) return { ok: false, msg: `${comp.name} has fallen — resurrect them at the Temple first.` };

    const targetName = isHero ? (st.name || "Hero") : comp.name;

    // 1. Consumable: drink/use immediately!
    if (it.type === "consumable") {
      if (id === "torch") {
        return { ok: false, msg: "Torches are used from your pack to light dungeons or hurl at foes!" };
      }
      if (isHero) {
        const hd = ctx?.getHeroDerived ? ctx.getHeroDerived(st) : { maxHp: 30, maxMp: 12 };
        consumeOneFromArray(srcArr, srcIdx);
        if (it.healHp) st.hp = Math.min(hd.maxHp, st.hp + it.healHp);
        if (it.healMp) st.mp = Math.min(hd.maxMp, st.mp + it.healMp);
        ctx?.sfx?.("potion");
        return { ok: true, msg: `${targetName} used ${it.name}!` };
      }
      const d = getCompanionDerived(comp, itemsDb);
      if (!it.healHp && !it.healMp) {
        return { ok: false, msg: `${it.name} has no effect when given directly.` };
      }
      consumeOneFromArray(srcArr, srcIdx);
      if (comp.downed && (it.healHp || 0) > 0) comp.downed = false;
      if (it.healHp) comp.hp = Math.min(d.maxHp, Math.max(0, comp.hp) + it.healHp);
      if (it.healMp) comp.mp = Math.min(d.maxMp, Math.max(0, comp.mp) + it.healMp);
      if (ctx?.vtt?.state) {
        const u = (ctx.vtt.state.companions || []).find(c => c.id === comp.id);
        if (u) { u.hp = comp.hp; u.mp = comp.mp; u.downed = comp.downed; }
      }
      ctx?.sfx?.("potion");
      return { ok: true, msg: `${comp.name} instantly used ${it.name}! (${comp.hp}/${d.maxHp} HP)` };
    }

    // 2. Equippable Gear: swap onto Hero or Companion!
    if (["weapon", "armor", "offhand", "accessory", "cloak"].includes(it.type)) {
      const targetEquip = isHero ? st.equipment : comp.equipment;
      const prevId = targetEquip[it.type] || null;
      targetEquip[it.type] = id;
      if (qty > 1) {
        srcArr[srcIdx] = { id, qty: qty - 1 };
        if (prevId) {
          if (st.backpack.length < 12) st.backpack.push(prevId);
          else if (st.sharedPouch.length < SHARED_POUCH_SLOTS) st.sharedPouch.push(prevId);
        }
      } else {
        if (prevId) srcArr[srcIdx] = prevId;
        else srcArr.splice(srcIdx, 1);
      }
      if (isHero) {
        const hd = ctx?.getHeroDerived ? ctx.getHeroDerived(st) : { maxHp: st.hp, maxMp: st.mp };
        st.hp = Math.min(hd.maxHp, st.hp);
        st.mp = Math.min(hd.maxMp, st.mp);
      } else {
        const cd = getCompanionDerived(comp, itemsDb);
        comp.hp = Math.min(cd.maxHp, comp.hp);
        comp.mp = Math.min(cd.maxMp, comp.mp);
        recordCompanionActivity(comp, `Equipped ${it.name}`);
      }
      ctx?.sfx?.("equip");
      return { ok: true, msg: `${targetName} equipped ${it.name}${prevId && itemsDb[prevId] ? ` (returned ${itemsDb[prevId].name})` : ""}!` };
    }

    // 3. Spell Scroll: teach to companion!
    if (it.type === "spell_scroll" && it.unlocksSpell && !isHero) {
      if (comp.spells.includes(it.unlocksSpell)) {
        return { ok: false, msg: `${comp.name} already knows ${it.unlocksSpell}.` };
      }
      consumeOneFromArray(srcArr, srcIdx);
      comp.spells.push(it.unlocksSpell);
      recordCompanionActivity(comp, `Learned ${it.unlocksSpell} from ${it.name}`);
      ctx?.sfx?.("scroll");
      return { ok: true, msg: `${comp.name} learned ${it.unlocksSpell} from ${it.name}!` };
    }

    // 3a. Combat Manual: teach martial ability to companion!
    if (it.type === "ability_manual" && it.unlocksAbility && !isHero) {
      if (!Array.isArray(comp.abilities)) comp.abilities = [];
      if (comp.abilities.includes(it.unlocksAbility)) {
        return { ok: false, msg: `${comp.name} already knows ${it.unlocksAbility}.` };
      }
      consumeOneFromArray(srcArr, srcIdx);
      comp.abilities.push(it.unlocksAbility);
      recordCompanionActivity(comp, `Mastered ${it.unlocksAbility} from ${it.name}`);
      ctx?.sfx?.("scroll");
      return { ok: true, msg: `${comp.name} mastered ${it.unlocksAbility} from ${it.name}!` };
    }

    // 3b. Crafting Schematic: unlock account-wide Forge schematic!
    if (it.type === "schematic" && it.unlocksRecipe) {
      if (!Array.isArray(st.unlockedRecipes)) st.unlockedRecipes = [];
      if (st.unlockedRecipes.includes(it.unlocksRecipe)) {
        return { ok: false, msg: `Your company already knows how to craft ${itemsDb[it.unlocksRecipe]?.name || it.name}!` };
      }
      consumeOneFromArray(srcArr, srcIdx);
      st.unlockedRecipes.push(it.unlocksRecipe);
      ctx?.persistVaultChange?.();
      if (comp) recordCompanionActivity(comp, `Studied schematic: ${itemsDb[it.unlocksRecipe]?.name || it.name}`);
      ctx?.sfx?.("scroll");
      return { ok: true, msg: `${targetName} studied ${it.name} — unlocked Forge recipe for the party!` };
    }

    // 4. Bombs / Crafting Materials dragged from Backpack -> place into Shared Pouch!
    if ((it.type === "bomb" || it.type === "material") && srcContainer === "backpack") {
      const added = addToSharedPouch(st, id, qty, itemsDb, ctx?.isStackableMaterial);
      if (added <= 0) return { ok: false, msg: "Shared Party Pouch is full (5/5 slots)!" };
      if (added >= qty) srcArr.splice(srcIdx, 1);
      else srcArr[srcIdx] = { id, qty: qty - added };
      ctx?.sfx?.("click");
      return { ok: true, msg: `Moved ${added}x ${it.name} into the Shared Party Pouch for the party.` };
    }

    return { ok: false, msg: `${targetName} can't use ${it.name} right now.` };
  }

  // ============================================================
  // LONG-PRESS DRAG-TO-PORTRAIT & PORTRAIT BAR RENDERING
  // ============================================================
  let activeDragState = null;

  function clearDragDropHighlights() {
    document.querySelectorAll("[data-party-drop]").forEach(el => {
      el.classList.remove("party-drop-ready", "party-drop-hover");
    });
    const ghost = document.getElementById("party-drag-ghost");
    if (ghost) ghost.classList.add("hidden");
  }

  function bindLongPressDrag(rowEl, cfg) {
    if (!rowEl || rowEl._partyDragBound) return;
    rowEl._partyDragBound = true;
    // Explicit touch-friendly alternative to the same validated drag transfer.
    queueMicrotask(() => {
      if (!rowEl.isConnected || !cfg.ctx?.getState || rowEl.querySelector(".oh-give-controls")) return;
      const stateNow = cfg.ctx.getState();
      const party = (stateNow?.party || []).filter(c => c && !c.townRun);
      if (!party.length) return;
      const controls = document.createElement("div");
      controls.className = "oh-give-controls oh-toolbar";
      const picker = document.createElement("select");
      picker.setAttribute("aria-label", "Give " + cfg.itemName + " to");
      const placeholder = document.createElement("option");
      placeholder.value = ""; placeholder.textContent = "Give to…"; picker.appendChild(placeholder);
      party.forEach(c => {
        const opt = document.createElement("option"); opt.value = c.id; opt.textContent = c.name;
        picker.appendChild(opt);
      });
      const give = document.createElement("button");
      give.type = "button"; give.className = "oh-control"; give.textContent = "Give"; give.disabled = true;
      picker.addEventListener("change", () => { give.disabled = !picker.value; });
      controls.addEventListener("pointerdown", e => e.stopPropagation());
      controls.addEventListener("click", e => e.stopPropagation());
      give.addEventListener("click", e => {
        e.stopPropagation();
        if (!picker.value || !rowEl.isConnected) return;
        const res = giveItemToCompanion(cfg.ctx.getState(), cfg.container, cfg.index, picker.value, cfg.ctx);
        cfg.ctx.toast?.(res.msg, res.ok ? "gold" : "bad");
        if (res.ok) { cfg.ctx.addLog?.(res.msg, "info"); cfg.ctx.onPartyChanged?.(); }
      });
      controls.append(picker, give); rowEl.appendChild(controls);
    });
    let holdTimer = null;
    let startX = 0;
    let startY = 0;
    let suppressNextClick = false;

    const cleanupPending = () => {
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    };

    rowEl.addEventListener("pointerdown", (e) => {
      if (e.button === 2) return;
      if (e.target && e.target.closest("button")) return;
      startX = e.clientX;
      startY = e.clientY;
      suppressNextClick = false;
      cleanupPending();
      holdTimer = setTimeout(() => {
        holdTimer = null;
        suppressNextClick = true;
        activeDragState = {
          srcContainer: cfg.container,
          srcIdx: cfg.index,
          itemId: cfg.itemId,
          itemName: cfg.itemName,
          ctx: cfg.ctx
        };
        const ghost = document.getElementById("party-drag-ghost");
        if (ghost) {
          ghost.textContent = `${cfg.icon || "🎒"} ${cfg.itemName} → Drop on Portrait`;
          ghost.style.left = `${startX + 12}px`;
          ghost.style.top = `${startY - 18}px`;
          ghost.classList.remove("hidden");
        }
        document.querySelectorAll("[data-party-drop]").forEach(el => el.classList.add("party-drop-ready"));
        rowEl.classList.add("opacity-50", "ring-2", "ring-amber-400");
        cfg.ctx?.sfx?.("click");
      }, 340);
    });

    rowEl.addEventListener("pointermove", (e) => {
      if (holdTimer && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
        cleanupPending();
      }
      if (!activeDragState) return;
      const ghost = document.getElementById("party-drag-ghost");
      if (ghost) {
        ghost.style.left = `${e.clientX + 12}px`;
        ghost.style.top = `${e.clientY - 18}px`;
      }
      document.querySelectorAll("[data-party-drop]").forEach(el => el.classList.remove("party-drop-hover"));
      const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-party-drop]");
      if (hit) hit.classList.add("party-drop-hover");
    });

    const finishDrag = (e) => {
      cleanupPending();
      if (!activeDragState) return;
      const drag = activeDragState;
      activeDragState = null;
      rowEl.classList.remove("opacity-50", "ring-2", "ring-amber-400");
      clearDragDropHighlights();
      const hit = e ? document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-party-drop]") : null;
      if (hit && drag.ctx) {
        const targetId = hit.dataset.partyDrop;
        const res = giveItemToCompanion(drag.ctx.getState(), drag.srcContainer, drag.srcIdx, targetId, drag.ctx);
        drag.ctx.toast?.(res.msg, res.ok ? "gold" : "bad");
        if (res.ok) {
          drag.ctx.addLog?.(res.msg, "info");
          drag.ctx.onPartyChanged?.();
        }
      }
    };

    rowEl.addEventListener("pointerup", finishDrag);
    rowEl.addEventListener("pointercancel", () => finishDrag(null));
    rowEl.addEventListener("click", (e) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressNextClick = false;
      }
    }, true);
  }

  // Safety global cleanup if pointer released outside element
  if (typeof window !== "undefined") {
    window.addEventListener("pointermove", (e) => {
      if (!activeDragState) return;
      const ghost = document.getElementById("party-drag-ghost");
      if (ghost) {
        ghost.style.left = `${e.clientX + 12}px`;
        ghost.style.top = `${e.clientY - 18}px`;
      }
      document.querySelectorAll("[data-party-drop]").forEach(el => el.classList.remove("party-drop-hover"));
      const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-party-drop]");
      if (hit) hit.classList.add("party-drop-hover");
    });
    window.addEventListener("pointerup", (e) => {
      if (!activeDragState) return;
      const drag = activeDragState;
      activeDragState = null;
      clearDragDropHighlights();
      document.querySelectorAll("#backpack-grid > div, #shared-pouch-grid > div").forEach(el => {
        el.classList.remove("opacity-50", "ring-2", "ring-amber-400");
      });
      const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-party-drop]");
      if (hit && drag.ctx) {
        const targetId = hit.dataset.partyDrop;
        const res = giveItemToCompanion(drag.ctx.getState(), drag.srcContainer, drag.srcIdx, targetId, drag.ctx);
        drag.ctx.toast?.(res.msg, res.ok ? "gold" : "bad");
        if (res.ok) {
          drag.ctx.addLog?.(res.msg, "info");
          drag.ctx.onPartyChanged?.();
        }
      }
    });
  }

  function collectActorEffects(id, st, comp, activeCombat, vttState) {
    const effects = [];
    const add = (icon, dur, title, cls, img) => effects.push({ icon, dur, title, cls, img: img || null });
    const BUFF_SKY = "bg-sky-950/90 border-sky-500/60 text-sky-200";
    const BUFF_EMERALD = "bg-emerald-950/90 border-emerald-500/60 text-emerald-200";
    const BUFF_AMBER = "bg-amber-950/90 border-amber-500/60 text-amber-200";
    const BUFF_PURPLE = "bg-purple-950/90 border-purple-500/60 text-purple-200";
    const DEBUFF_ROSE = "bg-rose-950/95 border-rose-500/75 text-rose-200";

    if (id === "hero") {
      if ((st.shieldTurns || 0) > 0) add("🛡️", `${st.shieldTurns}t`, `Arcane Ward (+3 AC) — ${st.shieldTurns} turns left`, BUFF_SKY);
      if ((st.evadeTurns || 0) > 0) add("🌑", `${st.evadeTurns}t`, `Shadow Evasion (+2 AC) — ${st.evadeTurns} turns left`, BUFF_PURPLE);
      if (st.blessing === "ac") add("☀️", "Q", "Dawn Blessing: +1 AC (Active until quest ends)", BUFF_EMERALD, global.OAKHAVEN?.UIForge?.asset("icon_leaf.png") || "images/ui/icon_leaf.png");
      else if (st.blessing === "luck") add("🍀", "Q", "Dawn Blessing: +1 Max Luck (Active until quest ends)", BUFF_EMERALD, global.OAKHAVEN?.UIForge?.asset("icon_leaf.png") || "images/ui/icon_leaf.png");
      if (st.innBuff) {
        const bLbl = st.innBuff.charAt(0).toUpperCase() + st.innBuff.slice(1);
        add("🛏️", "Q", `Well-Rested: +1 ${bLbl} (Active until quest ends)`, BUFF_PURPLE, global.OAKHAVEN?.UIForge?.asset("icon_crystal.png") || "images/ui/icon_crystal.png");
      }
      if (activeCombat) {
        if (activeCombat.rageActive) add("🔥", "∞", "Rage Active (2× Damage Dealt / 2× Taken)", DEBUFF_ROSE);
        // Persistent Wild Shape is displayed outside this combat-only block.
        if (activeCombat.nextSpellDouble) add("🔮", "1×", "Arcane Surge (Next Spell deals 2× DMG)", BUFF_SKY);
        if ((activeCombat.overchargeTurns || 0) > 0) add("☄️", `${activeCombat.overchargeTurns}t`, `Metamagic Overcharge (0 MP & +50% Spell DMG, ${activeCombat.overchargeTurns}t)`, BUFF_PURPLE);
        if ((activeCombat.heroAtkBuffTurns || 0) > 0) add(`⚔️+${activeCombat.heroAtkBuff || 2}`, `${activeCombat.heroAtkBuffTurns}t`, `+${activeCombat.heroAtkBuff || 2} Attack Bonus (${activeCombat.heroAtkBuffTurns}t)`, BUFF_AMBER);
        if ((activeCombat.bardAcTurns || 0) > 0) add("🎵", `${activeCombat.bardAcTurns}t`, `Bardic Inspiration (+2 AC, ${activeCombat.bardAcTurns}t)`, BUFF_PURPLE);
        if ((activeCombat.reflectTurns || 0) > 0) add("🪩", `${activeCombat.reflectTurns}t`, `Reflective Barrier (50% hit dmg bounced, ${activeCombat.reflectTurns}t)`, BUFF_SKY);
        if (activeCombat.dmgReduceTurns && activeCombat.dmgReduceTurns.turns > 0) add(`🛡️-${activeCombat.dmgReduceTurns.amt}`, `${activeCombat.dmgReduceTurns.turns}t`, `Braced (-${activeCombat.dmgReduceTurns.amt} Dmg Taken, ${activeCombat.dmgReduceTurns.turns}t)`, BUFF_EMERALD);
        if (activeCombat.counterStance && activeCombat.counterStance.turns > 0) add("🤺", `${activeCombat.counterStance.turns}t`, `Riposte Counter-Stance (Auto-strikes melee attackers, ${activeCombat.counterStance.turns}t)`, BUFF_AMBER);
        if (activeCombat.nextAttackMods) add("⚡", "1×", `Next Attack Empowered (${activeCombat.nextAttackMods.label || "Empowered"})`, BUFF_AMBER);
        if ((activeCombat.tauntTurns || 0) > 0) add("🧲", `${activeCombat.tauntTurns}t`, `Taunting enemies (${activeCombat.tauntTurns}t)`, BUFF_AMBER);
        if (activeCombat.heroDot && (activeCombat.heroDot.turns || 0) > 0) {
          add("☠️", `${activeCombat.heroDot.turns}t`, `${activeCombat.heroDot.label || "Afflicted"} (-${activeCombat.heroDot.dmg} HP/turn, ${activeCombat.heroDot.turns}t)`, DEBUFF_ROSE);
        }
      }
      if (vttState?.hero?.dodging) add("💨", "1t", "Dodging (-3 Enemy ATK until next turn)", BUFF_SKY);
      if (vttState?.hero?.disengaged) add("🦶", "1t", "Disengaged (No Opportunity Attacks this turn)", BUFF_EMERALD);
    } else if (comp) {
      if ((comp.shieldTurns || 0) > 0) add("🛡️", `${comp.shieldTurns}t`, `Arcane Ward (+3 AC) — ${comp.shieldTurns} turns left`, BUFF_SKY);
      if ((comp.evadeTurns || 0) > 0) add("🌑", `${comp.evadeTurns}t`, `Shadow Evasion (+2 AC) — ${comp.evadeTurns} turns left`, BUFF_PURPLE);
      if ((comp.atkBuffTurns || 0) > 0) add(`⚔️+${comp.atkBuff || 2}`, `${comp.atkBuffTurns}t`, `+${comp.atkBuff || 2} Attack Bonus (${comp.atkBuffTurns}t)`, BUFF_AMBER);
      if (comp.dot && (comp.dot.turns || 0) > 0) {
        add("☠️", `${comp.dot.turns}t`, `${comp.dot.label || "Afflicted"} (-${comp.dot.dmg} HP/turn, ${comp.dot.turns}t)`, DEBUFF_ROSE);
      }
      if (comp.downed || (comp.hp || 0) <= 0) {
        add("💀", "Down", `${comp.name} is fallen — resurrect at the Temple of the Dawn`, DEBUFF_ROSE);
      }
    }
    const actor=id==="hero"?st:comp,m=global.OAKHAVEN?.PersistentMagic,shape=m?.form(actor,st);
    if(shape)add(shape.icon,m.remaining(st,actor.wildShape.expiresAt),"Wild Shape: "+shape.name+" • "+shape.desc,BUFF_EMERALD,shape.token);
    return effects;
  }

  let partyBarResizeBound = false;

  function syncPartyBarHeightVar() {
    if (!document?.documentElement) return;
    const bar = document.getElementById("party-hud-bar");
    const isShown = !!(bar && !bar.classList.contains("hidden"));
    const h = isShown ? Math.ceil(bar.getBoundingClientRect().height || 0) : 0;
    document.documentElement.style.setProperty("--party-bar-h", `${h}px`);
    if (bar && !bar.__oakhavenResizeObs && typeof ResizeObserver === "function") {
      try {
        const obs = new ResizeObserver(() => {
          const curShown = !bar.classList.contains("hidden");
          const curH = curShown ? Math.ceil(bar.getBoundingClientRect().height || 0) : 0;
          document.documentElement.style.setProperty("--party-bar-h", `${curH}px`);
        });
        obs.observe(bar);
        bar.__oakhavenResizeObs = obs;
      } catch (_) {}
    }
    if (!partyBarResizeBound && typeof window !== "undefined") {
      partyBarResizeBound = true;
      window.addEventListener("resize", syncPartyBarHeightVar);
    }
  }

  function renderPartyHudBar(st, ctx) {
    const bar = document.getElementById("party-hud-bar");
    const slotsWrap = document.getElementById("party-hud-slots");
    if (!bar || !slotsWrap) return;

    const visible = !!(st && st.name && document.getElementById("main-screen") && !document.getElementById("main-screen").classList.contains("hidden"));
    bar.classList.toggle("hidden", !visible);
    if (document.body) document.body.classList.toggle("party-bar-active", visible);
    if (!visible) {
      syncPartyBarHeightVar();
      return;
    }

    const itemsDb = ctx?.itemsDb || global.OAKHAVEN?.items || {};
    ensurePartyState(st, itemsDb);
    const hd = ctx?.getHeroDerived ? ctx.getHeroDerived(st) : { maxHp: st.hp || 20, maxMp: st.mp || 10 };
    const heroTok = ctx?.getHeroTokenPaths ? ctx.getHeroTokenPaths(st) : getCompanionTokenPaths(st);
    const vttState = ctx?.vttState || global.OAKHAVEN?.VTT?.state || null;
    const activeCombat = ctx?.getActiveCombat ? ctx.getActiveCombat() : (ctx?.activeCombat || null);
    const activeTurnActor = (vttState && Array.isArray(vttState.turnOrder)) ? vttState.turnOrder[vttState.turnIdx] : null;
    const allyTargetMode = (vttState?.targetMode?.type === "ally") ? vttState.targetMode : null;
    const canOverworld = ctx?.canUseOverworldPartyActions
      ? !!ctx.canUseOverworldPartyActions()
      : (st.mode === "town" && !activeCombat && !vttState);
    const hasLivingCompanions = (st.party || []).some(c => isCompanionAvailable(c));
    if (document.body) document.body.classList.toggle("party-actions-visible", visible && canOverworld && hasLivingCompanions);

    slotsWrap.innerHTML = "";
    const synInfo = computeCompanySynergies(st, itemsDb);
    if (synInfo.badges.length > 0) {
      const synRow = document.createElement("div");
      synRow.id = "party-synergy-strip";
      synRow.className = "mx-auto w-max max-w-full flex items-center justify-center gap-1 flex-wrap mb-0.5";
      synRow.innerHTML = synInfo.badges.map(b =>
        `<span class="px-1.5 py-[2px] rounded-full bg-amber-950/85 border border-amber-500/50 text-[9.5px] font-semibold text-amber-200 shadow-sm cursor-help" title="${b.tip.replace(/"/g, "&quot;")}">${b.icon} ${b.label}</span>`
      ).join("");
      slotsWrap.appendChild(synRow);
    }

    const row = document.createElement("div");
    row.id = "party-hud-row";
    row.className = "mx-auto w-max flex items-end justify-center gap-1.5 sm:gap-2.5 py-0.5";
    slotsWrap.appendChild(row);

    const showCheckBadge = !!(st.mode === "adventure" || st.outskirtsExpedition || Object.values(st.tripSkillChecksUsed || {}).some(v => v > 0));

    const buildPortraitCard = ({ id, name, level, hp, maxHp, mp, maxMp, primarySrc, fallbackSrc, isHero, downed, awayRun, initTotal, isActiveTurn, comp }) => {
      const hpPct = maxHp > 0 ? clamp(Math.round((hp / maxHp) * 100), 0, 100) : 0;
      const mpPct = maxMp > 0 ? clamp(Math.round((mp / maxMp) * 100), 0, 100) : 0;
      const checksLeft = ctx?.getTripChecksRemaining
        ? ctx.getTripChecksRemaining(id)
        : Math.max(0, SKILL_CHECKS_PER_TRIP - ((st.tripSkillChecksUsed || {})[id] || 0));
      const chkBadgeCls = checksLeft >= 2
        ? "bg-emerald-950/90 border-emerald-600/60 text-emerald-200"
        : (checksLeft === 1 ? "bg-amber-950/90 border-amber-500/70 text-amber-200" : "bg-rose-950/90 border-rose-600/70 text-rose-200");
      const effects = collectActorEffects(id, st, comp, activeCombat, vttState);
      const isAllyTargetable = !!(allyTargetMode && !downed && !awayRun && (isHero ? allyTargetMode.allowSelf : true));

      const curAbsMin = ctx?.getWorldAbsMinutes ? ctx.getWorldAbsMinutes() : 0;
      const awayDaysLeft = awayRun
        ? Math.max(1, Math.ceil(Math.max(1, (awayRun.returnAbsMinutes || 0) - curAbsMin) / 1440))
        : 0;

      const isHardcoreHero = !!(isHero && st?.hardcore);
      const card = document.createElement("div");
      card.setAttribute("data-party-drop", id);
      card.className = `party-portrait-slot relative flex items-center gap-2 px-2 py-1 rounded-xl border transition select-none cursor-pointer min-w-[132px] sm:min-w-[154px] max-w-[178px] shrink-0 ${
        isAllyTargetable
          ? "bg-emerald-950/90 border-emerald-400 ring-2 ring-emerald-400/90 animate-pulse shadow-lg"
          : isActiveTurn
            ? (isHardcoreHero
              ? "bg-red-950/90 border-amber-400 ring-2 ring-rose-500/80 shadow-lg"
              : "bg-amber-950/90 border-amber-400 ring-2 ring-amber-400/70 shadow-lg")
            : awayRun
              ? "bg-stone-950/95 border-sky-700/60 opacity-65 grayscale"
              : downed
                ? "bg-stone-950/95 border-red-800/70 opacity-75"
                : isHardcoreHero
                  ? "bg-red-950/60 border-rose-500/85 ring-1 ring-amber-400/45 hover:border-amber-400 shadow"
                  : isHero
                    ? "bg-stone-900/95 border-amber-600/70 hover:border-amber-400"
                    : "bg-stone-900/90 border-emerald-700/50 hover:border-emerald-400"
      }`;
      card.title = awayRun
        ? `${comp.name} is on a Town Run to ${awayRun.destName} (returns Day ${awayRun.returnDay}, ~${awayDaysLeft}d left)`
        : isAllyTargetable
          ? `Click to target ${name} with ${allyTargetMode.spellName}!`
          : (isHero
            ? `${isHardcoreHero ? "💀 Hardcore Iron-Will Hero • " : "Hero • "}Tap or Hold to open Character Sheet • Drop items to equip/use`
            : `${comp.name} (Lv.${comp.level} ${comp.className}) • Hold portrait (or right-click) to inspect Equipment & Stance • Drop items to equip/use`);

      const buffsHtml = awayRun
        ? `<span class="party-buff-badge px-1 py-[1px] rounded border border-sky-500/50 bg-sky-950/90 text-[8.5px] font-bold leading-none shrink-0 whitespace-nowrap text-sky-200 inline-flex items-center gap-0.5" data-buff-icon="🏃" data-buff-title="${comp.name} is on a Town Run to ${awayRun.destName} (returns Day ${awayRun.returnDay})">🏃 ${awayRun.destName} (Day ${awayRun.returnDay})</span>`
        : effects.length > 0
          ? effects.map(ef => {
              const safeTitle = String(ef.title || "").replace(/"/g, "&quot;");
              const icoHtml = ef.img
                ? `<img src="${ef.img}" alt="" class="w-3 h-3 object-contain inline-block shrink-0" />`
                : `<span>${ef.icon}</span>`;
              return `<span class="party-buff-badge px-1 py-[1px] rounded border text-[8.5px] sm:text-[9px] font-bold leading-none shrink-0 whitespace-nowrap inline-flex items-center gap-0.5 ${ef.cls}" data-buff-icon="${ef.icon}" data-buff-img="${ef.img || ""}" data-buff-title="${safeTitle}" data-buff-dur="${ef.dur || ""}" title="${safeTitle}">${icoHtml}<span>${ef.dur}</span></span>`;
            }).join("")
          : `<span class="text-[8.5px] text-stone-600 italic leading-none">No effects</span>`;

      card.innerHTML = `
        <div class="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0">
          <img class="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 ${isHardcoreHero ? "border-rose-400 ring-2 ring-amber-400/60" : (isHero ? "border-amber-400" : (awayRun ? "border-sky-500/70" : "border-emerald-400/80"))} ${(downed || awayRun) ? "grayscale brightness-50" : ""}" alt="${name}" />
          <span class="absolute -bottom-1 -left-1 min-w-[18px] h-[18px] px-1 rounded-full ${isHardcoreHero ? "bg-gradient-to-br from-rose-500 to-amber-500 text-stone-950" : (isHero ? "bg-amber-500 text-stone-950" : (awayRun ? "bg-sky-500 text-stone-950" : "bg-emerald-500 text-stone-950"))} border border-stone-950 text-[10px] font-display font-bold flex items-center justify-center leading-none">${level}</span>
          ${initTotal != null ? `<span class="absolute -top-1 -right-1 px-1 rounded bg-stone-950/95 border border-amber-500/60 text-[9px] font-bold text-amber-300 leading-tight" title="Combat Initiative Roll">🎲${initTotal}</span>` : ""}
          ${downed ? `<span class="absolute inset-0 flex items-center justify-center text-base">💀</span>` : (awayRun ? `<span class="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-sky-200 drop-shadow">🏃${awayDaysLeft}d</span>` : "")}
        </div>
        <div class="min-w-0 flex-1 space-y-0.5">
          <div class="flex items-center justify-between gap-1">
            <span class="font-display text-[11px] font-bold ${isHardcoreHero ? "text-rose-200" : (isHero ? "text-amber-200" : (awayRun ? "text-sky-200" : "text-emerald-200"))} truncate">${isHardcoreHero ? "💀 " : ""}${name}</span>
            ${showCheckBadge ? `<span class="px-1 py-0.5 rounded border text-[9px] font-mono font-bold leading-none shrink-0 ${chkBadgeCls}" title="Skill Checks remaining this trip (refreshes when you return to Oakhaven)">🎲${checksLeft}/2</span>` : ""}
          </div>
          <div class="w-full h-1.5 rounded-full bg-stone-950 overflow-hidden border border-stone-800">
            <div class="h-full ${hpPct <= 30 ? "bg-red-500" : "bg-gradient-to-r from-red-700 to-rose-500"} transition-all" style="width:${hpPct}%"></div>
          </div>
          <div class="w-full h-1 rounded-full bg-stone-950 overflow-hidden border border-stone-800">
            <div class="h-full bg-gradient-to-r from-blue-700 to-sky-400 transition-all" style="width:${mpPct}%"></div>
          </div>
          <div class="flex justify-between text-[9px] font-mono text-stone-300 leading-none">
            <span>${hp}/${maxHp}</span>
            <span class="text-sky-300">${mp}/${maxMp}</span>
          </div>
          <div class="flex items-center gap-1 overflow-x-auto no-scrollbar min-h-[15px] pt-0.5">${buffsHtml}</div>
        </div>
      `;
      // Explicit inspection leaves portrait targeting and drag/drop unchanged.
      const inspectButton = document.createElement("button");
      inspectButton.type = "button";
      inspectButton.className = "oh-portrait-inspect";
      inspectButton.textContent = "ⓘ";
      inspectButton.title = "Inspect " + name;
      inspectButton.setAttribute("aria-label", "Inspect " + name);
      inspectButton.addEventListener("pointerdown", e => e.stopPropagation());
      inspectButton.addEventListener("contextmenu", e => e.stopPropagation());
      inspectButton.addEventListener("click", e => {
        e.stopPropagation();
        if (isHero) ctx?.openHeroSheet?.();
        else openCompanionSheet(id, st, ctx);
      });
      card.appendChild(inspectButton);
      card.tabIndex = 0;
      card.setAttribute("aria-label", name + ", HP " + hp + " of " + maxHp);
      card.addEventListener("keydown", e => {
        if (e.target === card && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          card.click();
        }
      });
      const imgEl = card.querySelector("img:not(.w-3)");
      if (ctx?.setImgWithFallback) ctx.setImgWithFallback(imgEl, primarySrc, fallbackSrc);
      else if (imgEl) {
        imgEl.onerror = () => { imgEl.onerror = null; if (fallbackSrc) imgEl.src = fallbackSrc; };
        imgEl.src = primarySrc;
      }

      // Rich instant hover tooltip for buff / status effect icons on character cards
      const showBuffTip = (badge) => {
        const tip = document.getElementById("buff-hover-tooltip");
        if (!tip || !badge) return;
        const bTitle = badge.getAttribute("data-buff-title") || "";
        if (!bTitle) return;
        const bImg = badge.getAttribute("data-buff-img") || "";
        const bIcon = badge.getAttribute("data-buff-icon") || "✨";
        tip.textContent = "";
        const rowWrap = document.createElement("div");
        rowWrap.className = "flex items-center gap-2";
        if (bImg) {
          const im = document.createElement("img");
          im.src = bImg;
          im.alt = "";
          im.className = "w-5 h-5 object-contain shrink-0";
          rowWrap.appendChild(im);
        } else {
          const sp = document.createElement("span");
          sp.className = "text-base leading-none shrink-0";
          sp.textContent = bIcon;
          rowWrap.appendChild(sp);
        }
        const txt = document.createElement("div");
        txt.className = "font-semibold leading-snug text-amber-100";
        txt.textContent = bTitle;
        rowWrap.appendChild(txt);
        tip.appendChild(rowWrap);
        tip.classList.remove("hidden");

        const rect = badge.getBoundingClientRect();
        const tw = tip.offsetWidth || 220;
        const th = tip.offsetHeight || 40;
        const left = Math.max(8, Math.min(window.innerWidth - tw - 8, rect.left + rect.width * 0.5 - tw * 0.5));
        const top = Math.max(8, rect.top - th - 8);
        tip.style.left = `${left}px`;
        tip.style.top = `${top}px`;
      };
      const hideBuffTip = () => {
        const tip = document.getElementById("buff-hover-tooltip");
        if (tip) tip.classList.add("hidden");
      };
      card.querySelectorAll(".party-buff-badge").forEach(badge => {
        badge.addEventListener("mouseenter", () => showBuffTip(badge));
        badge.addEventListener("mouseleave", hideBuffTip);
      });
      card.addEventListener("click", hideBuffTip);

      // Long-press (>=350ms) & right-click on portrait opens equipment/sheet modal
      let pressTimer = null;
      let triggeredLong = false;
      let px0 = 0, py0 = 0;

      card.addEventListener("pointerdown", (e) => {
        if (e.button === 2) return;
        triggeredLong = false;
        px0 = e.clientX;
        py0 = e.clientY;
        if (pressTimer) clearTimeout(pressTimer);
        pressTimer = setTimeout(() => {
          pressTimer = null;
          triggeredLong = true;
          ctx?.sfx?.("click");
          if (isHero) ctx?.openHeroSheet?.();
          else openCompanionSheet(id, st, ctx);
        }, 350);
      });
      card.addEventListener("pointermove", (e) => {
        if (pressTimer && Math.hypot(e.clientX - px0, e.clientY - py0) > 10) {
          clearTimeout(pressTimer);
          pressTimer = null;
        }
      });
      const cancelPress = () => {
        if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
      };
      card.addEventListener("pointerup", cancelPress);
      card.addEventListener("pointercancel", cancelPress);
      card.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        if (isHero) ctx?.openHeroSheet?.();
        else openCompanionSheet(id, st, ctx);
      });
      card.addEventListener("click", () => {
        if (triggeredLong) { triggeredLong = false; return; }
        if (awayRun) {
          ctx?.toast?.(`🏃 ${comp.name} is on a Town Run to ${awayRun.destName} — returns Day ${awayRun.returnDay} (~${awayDaysLeft}d left).`, "info");
          return;
        }
        if (ctx?.onPartyPortraitClick && ctx.onPartyPortraitClick(id)) return;
        if (isHero) ctx?.openHeroSheet?.();
        else ctx?.toast?.(`${comp.name} (${comp.className} Lv.${comp.level}) — Hold portrait to inspect Equipment & Stance`, "info");
      });

      // Native HTML5 Drag-and-Drop target (supports Backpack AND Shared Party Pouch rows!)
      const parseDropPayload = (e) => {
        const activeInfo = ctx?.getDragStackInfo ? ctx.getDragStackInfo() : null;
        if (activeInfo && (activeInfo.container === "backpack" || activeInfo.container === "sharedPouch") && Number.isInteger(activeInfo.index)) {
          return activeInfo;
        }
        try {
          const raw = e?.dataTransfer?.getData("text/plain") || "";
          const sep = raw.lastIndexOf(":");
          if (sep > 0) {
            const container = raw.slice(0, sep);
            const idx = parseInt(raw.slice(sep + 1), 10);
            if ((container === "backpack" || container === "sharedPouch") && Number.isInteger(idx) && idx >= 0) {
              return { container, index: idx };
            }
          }
        } catch (_) {}
        return null;
      };

      card.addEventListener("dragover", (e) => {
        const activeInfo = ctx?.getDragStackInfo ? ctx.getDragStackInfo() : null;
        const hasTextPayload = e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("text/plain");
        const allowed = activeInfo
          ? (activeInfo.container === "backpack" || activeInfo.container === "sharedPouch")
          : hasTextPayload;
        if (!allowed) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
        card.classList.add("party-drop-hover");
      });

      card.addEventListener("dragleave", (e) => {
        if (e.relatedTarget && card.contains(e.relatedTarget)) return;
        card.classList.remove("party-drop-hover");
      });

      card.addEventListener("drop", (e) => {
        clearDragDropHighlights();
        if (awayRun) {
          ctx?.toast?.(`🏃 ${comp.name} is away in ${awayRun.destName} right now.`, "info");
          return;
        }
        const payload = parseDropPayload(e);
        if (!payload) return;
        e.preventDefault();
        e.stopPropagation();
        ctx?.clearDragStackInfo?.();
        const res = giveItemToCompanion(ctx?.getState ? ctx.getState() : st, payload.container, payload.index, id, ctx);
        ctx?.toast?.(res.msg, res.ok ? "gold" : "bad");
        if (res.ok) {
          ctx?.addLog?.(res.msg, "info");
          ctx?.onPartyChanged?.();
        }
      });

      if (!isHero && !downed && !awayRun && canOverworld) {
        const wrap = document.createElement("div");
        wrap.className = "flex flex-col items-stretch gap-0.5 shrink-0";
        const actState = ctx?.getCompanionActionState ? ctx.getCompanionActionState(id) : { mode: "follow", isMoveTargeting: false };
        const isExploring = actState?.mode === "explore";
        const isMoveTargeting = !!actState?.isMoveTargeting;
        const isMoveHold = actState?.mode === "move_hold";
        const allowTownRun = ctx?.isInSettlement ? !ctx.isInSettlement() : false;

        const strip = document.createElement("div");
        strip.className = `grid ${allowTownRun ? "grid-cols-4" : "grid-cols-3"} gap-0.5 w-full`;
        strip.innerHTML = `
          <button type="button" data-party-act="explore" title="Send ${name} out to explore the map" class="px-1 py-0.5 rounded border text-[9px] sm:text-[9.5px] font-bold leading-tight truncate transition ${
            isExploring
              ? "bg-sky-900/95 border-sky-400 text-sky-100 shadow"
              : "bg-stone-900/95 hover:bg-sky-950/90 border-stone-700 hover:border-sky-500/70 text-sky-200/90"
          }">Explore</button>
          <button type="button" data-party-act="move" title="${isMoveTargeting ? "Click or tap any spot on the map to move there (Esc to cancel)" : `Click Move then click anywhere on the map to position ${name}`}" class="px-1 py-0.5 rounded border text-[9px] sm:text-[9.5px] font-bold leading-tight truncate transition ${
            isMoveTargeting
              ? "bg-amber-700/95 border-amber-300 text-amber-50 ring-1 ring-amber-300 animate-pulse shadow"
              : isMoveHold
                ? "bg-amber-950/95 border-amber-500/80 text-amber-200"
                : "bg-stone-900/95 hover:bg-amber-950/90 border-stone-700 hover:border-amber-500/70 text-amber-200/90"
          }">Move</button>
          <button type="button" data-party-act="tome" title="Recall your whole party back into formation around you" class="px-1 py-0.5 rounded border text-[9px] sm:text-[9.5px] font-bold leading-tight truncate transition bg-stone-900/95 hover:bg-emerald-950/90 border-stone-700 hover:border-emerald-500/70 text-emerald-200/90">To Me</button>
          ${allowTownRun ? `<button type="button" data-party-act="townrun" title="Send ${name} to the nearest settlement to sell loot & deposit items in the Vault" class="px-1 py-0.5 rounded border text-[9px] sm:text-[9.5px] font-bold leading-tight truncate transition bg-stone-900/95 hover:bg-sky-950/90 border-sky-600/60 hover:border-sky-400 text-sky-200">Town</button>` : ""}
        `;

        strip.querySelectorAll("button").forEach(btn => {
          btn.addEventListener("pointerdown", (e) => e.stopPropagation());
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const act = btn.getAttribute("data-party-act");
            if (act === "explore") ctx?.onCompanionExplore?.(id);
            else if (act === "move") ctx?.onCompanionMoveToggle?.(id);
            else if (act === "tome") ctx?.onPartyRecallAll?.();
            else if (act === "townrun") ctx?.onCompanionTownRun?.(id);
          });
        });

        wrap.appendChild(strip);
        wrap.appendChild(card);
        return wrap;
      }

      return card;
    };

    // Slot 0: Player Hero
    const heroInitEntry = vttState?.turnOrder?.find(t => t.kind === "hero");
    row.appendChild(buildPortraitCard({
      id: "hero",
      name: st.name || "Hero",
      level: st.level || 1,
      hp: Math.max(0, st.hp || 0),
      maxHp: hd.maxHp || 20,
      mp: Math.max(0, st.mp || 0),
      maxMp: hd.maxMp || 10,
      primarySrc: heroTok.primarySrc,
      fallbackSrc: heroTok.fallbackSrc,
      isHero: true,
      downed: (st.hp || 0) <= 0,
      initTotal: heroInitEntry ? heroInitEntry.total : null,
      isActiveTurn: !!(activeTurnActor && activeTurnActor.kind === "hero")
    }));

    // Slots 1..5: Party Companions
    st.party.forEach(comp => {
      const cd = getCompanionDerived(comp, itemsDb);
      const tok = getCompanionTokenPaths(comp);
      const compUnit = vttState?.companions?.find(u => u.id === comp.id);
      const compInit = vttState?.turnOrder?.find(t => t.kind === "companion" && t.id === comp.id);
      const curHp = compUnit ? compUnit.hp : comp.hp;
      const curMp = compUnit ? compUnit.mp : comp.mp;
      row.appendChild(buildPortraitCard({
        id: comp.id,
        name: comp.name.split(" ")[0],
        level: comp.level || 1,
        hp: Math.max(0, curHp || 0),
        maxHp: cd.maxHp,
        mp: Math.max(0, curMp || 0),
        maxMp: cd.maxMp,
        primarySrc: global.OAKHAVEN?.PersistentMagic?.form(comp,st)?.token || comp.portraitSrc || tok.primarySrc,
        fallbackSrc: comp.fallbackSrc || tok.fallbackSrc,
        isHero: false,
        downed: comp.downed || (curHp || 0) <= 0,
        awayRun: comp.townRun || null,
        initTotal: compInit ? compInit.total : null,
        isActiveTurn: !!(activeTurnActor && activeTurnActor.kind === "companion" && activeTurnActor.id === comp.id),
        comp
      }));
    });

    syncPartyBarHeightVar();
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(syncPartyBarHeightVar);
    }
  }

  // ============================================================
  // SHARED HERO-STYLE SHEET RENDERER (COMPANION & TAVERN RECRUIT)
  // ============================================================
  const SLOT_ICON_FALLBACK = {
    weapon: "⚔️",
    armor: "🛡️",
    offhand: "🔰",
    accessory: "💍",
    cloak: "🧥"
  };

  function renderAdventurerSheetModal(modal, body, char, mode, st, ctx, activeTab = "gear") {
    if (!modal || !body || !char || !st) return;
    const isRecruit = mode === "recruit";
    const itemsDb = ctx?.itemsDb || global.OAKHAVEN?.items || {};
    const spellsList = ctx?.spells || global.OAKHAVEN?.spells || [];
    const classesList = ctx?.classes || global.OAKHAVEN?.classes || [];
    const racesList = ctx?.races || global.OAKHAVEN?.races || [];
    const skillsList = ctx?.skills || global.OAKHAVEN?.skills || [];
    const subclassesList = Array.isArray(ctx?.subclasses)
      ? ctx.subclasses
      : (Array.isArray(global.OAKHAVEN?.subclasses) ? global.OAKHAVEN.subclasses : []);
    const clsHeaderObj = classesList.find(c => c && (c.id === char.classId || c.name === char.className));
    const subHeaderObj = char.subclassId
      ? subclassesList.find(sc => sc && sc.id === char.subclassId)
      : null;
    const subHeaderLabel = subHeaderObj?.name || char.subclassName || "";
    const d = getCompanionDerived(char, itemsDb);
    const tok = getCompanionTokenPaths(char);
    const hpPct = d.maxHp > 0 ? clamp(Math.round(((char.hp ?? d.maxHp) / d.maxHp) * 100), 0, 100) : 0;
    const mpPct = d.maxMp > 0 ? clamp(Math.round(((char.mp ?? d.maxMp) / d.maxMp) * 100), 0, 100) : 0;
    const neededXp = char.level >= 20 ? 1 : char.level * 100;
    const xpPct = char.level >= 20 ? 100 : clamp(Math.round(((char.xp || 0) / neededXp) * 100), 0, 100);
    const townGold = ctx?.getTownGold ? ctx.getTownGold() : (st.gold || 0);
    const effHireCost = ctx?.getEffectiveHireCost ? ctx.getEffectiveHireCost(char.hireCost) : char.hireCost;
    const partyFull = (st.party || []).length >= MAX_COMPANIONS;
    const canAfford = townGold >= effHireCost;
    const closeSheet = () => {
      ctx?.hideItemTooltip?.(true);
      modal.classList.add("hidden");
    };

    body.innerHTML = `
      <!-- Identity & Level Badge (Matches Hero Sheet) -->
      <div class="pb-3 mb-3 border-b border-amber-700/30 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0 flex-1">
            <div class="relative w-12 h-12 shrink-0">
              <img id="npc-sheet-portrait" class="w-12 h-12 rounded-full object-cover shadow-md border border-amber-500/60" alt="${char.name}" />
              <span title="Level ${char.level}" class="absolute -bottom-1.5 -left-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-stone-950 text-[11px] font-display font-bold text-stone-950 flex items-center justify-center shadow-md leading-none">${char.level}</span>
            </div>
            <div class="min-w-0 flex-1 overflow-hidden">
              <h2 id="npc-sheet-name" class="font-display text-lg sm:text-xl font-bold text-amber-200 leading-tight whitespace-nowrap">${char.name}</h2>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <div class="px-2.5 py-1 rounded-lg bg-amber-950/80 border border-amber-500/40 text-xs font-bold text-amber-300 whitespace-nowrap">
              🪙 ${isRecruit ? `${effHireCost} GP` : `${UPKEEP_PER_COMPANION} GP/q`}
            </div>
            <button id="btn-close-npc-sheet" type="button" class="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold">✕</button>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 text-xs leading-snug">
          ${char.raceName ? `<span class="px-2 py-0.5 rounded-md bg-stone-900/90 border border-stone-700/80 text-stone-200 font-medium">${char.raceName}</span>` : ""}
          <span class="px-2 py-0.5 rounded-md bg-amber-950/85 border border-amber-500/50 text-amber-200 font-semibold">${clsHeaderObj?.icon ? `${clsHeaderObj.icon} ` : ""}${char.className || "Adventurer"}</span>
          ${subHeaderLabel ? `<span class="px-2 py-0.5 rounded-md bg-purple-950/85 border border-purple-500/55 text-purple-200 font-semibold">✨ ${subHeaderLabel}</span>` : ""}
        </div>
      </div>

      <!-- HP / MP / XP Bars (Matches Hero Sheet) -->
      <div class="space-y-2 mb-4">
        <div>
          <div class="flex justify-between text-xs mb-0.5"><span class="text-rose-300 font-semibold">HP</span><span class="font-bold">${char.hp ?? d.maxHp} / ${d.maxHp}</span></div>
          <div class="w-full h-2.5 rounded-full bg-stone-950 overflow-hidden border border-stone-800"><div class="h-full bg-gradient-to-r from-red-700 to-rose-500 transition-all" style="width:${hpPct}%"></div></div>
        </div>
        <div>
          <div class="flex justify-between text-xs mb-0.5"><span class="text-sky-300 font-semibold">MP</span><span class="font-bold">${char.mp ?? d.maxMp} / ${d.maxMp}</span></div>
          <div class="w-full h-2.5 rounded-full bg-stone-950 overflow-hidden border border-stone-800"><div class="h-full bg-gradient-to-r from-blue-700 to-sky-400 transition-all" style="width:${mpPct}%"></div></div>
        </div>
        <div>
          <div class="flex justify-between text-[11px] mb-0.5"><span class="text-amber-300 font-semibold">XP ${isRecruit ? "(For Hire)" : "(Auto-Levels Stats)"}</span><span class="text-stone-300">${char.level >= 20 ? "MAX" : `${char.xp || 0} / ${neededXp}`}</span></div>
          <div class="w-full h-1.5 rounded-full bg-stone-950 overflow-hidden border border-stone-800"><div class="h-full bg-amber-400 transition-all" style="width:${xpPct}%"></div></div>
        </div>
      </div>

      <!-- Combat Pills (Matches Hero Sheet 4-Column Row) -->
      <div class="grid grid-cols-4 gap-1.5 mb-3 text-center">
        <div class="p-1.5 rounded-lg bg-stone-950 border border-stone-800"><div class="text-[9px] uppercase text-stone-400">AC</div><div class="font-display text-base font-bold text-amber-300">${d.ac}</div></div>
        <div class="p-1.5 rounded-lg bg-stone-950 border border-stone-800"><div class="text-[9px] uppercase text-stone-400">Attack</div><div class="font-display text-base font-bold text-emerald-400">+${d.atk}</div></div>
        <div class="p-1.5 rounded-lg bg-stone-950 border border-stone-800"><div class="text-[9px] uppercase text-stone-400">Init</div><div class="font-display text-base font-bold text-sky-300">+${d.initMod}</div></div>
        <div class="p-1.5 rounded-lg bg-stone-950 border border-stone-800"><div class="text-[9px] uppercase text-stone-400">Luck</div><div class="font-display text-base font-bold text-purple-300">${d.s.luck}</div></div>
      </div>

      <!-- 5 Core Stats (Exact Hero Sheet Colors & Labels) -->
      <div class="grid grid-cols-5 gap-1.5 mb-4 text-center">
        ${[["might", "STR", "text-rose-300"], ["agility", "DEX", "text-emerald-300"], ["arcana", "INT", "text-sky-300"], ["spirit", "WIS", "text-amber-300"], ["luck", "LCK", "text-purple-300"]].map(([k, lbl, col]) => `
          <div class="p-1.5 rounded-lg bg-stone-950 border border-stone-800">
            <div class="text-[9px] text-stone-400 font-semibold">${lbl}</div>
            <div class="font-display text-sm font-bold ${col}">${d.s[k]}</div>
          </div>
        `).join("")}
      </div>

      <!-- Sheet Tabs (Exact Hero Sheet 3-Tab Switcher) -->
      <div class="grid grid-cols-3 gap-1 p-1 rounded-xl bg-stone-950 border border-stone-800 mb-3 text-xs font-semibold">
        <button type="button" data-npc-tab="gear" class="npc-tab-btn py-1.5 rounded-lg transition ${activeTab === "gear" ? "bg-amber-900/50 text-amber-200" : "text-stone-400 hover:text-stone-200"}">Gear</button>
        <button type="button" data-npc-tab="magic" class="npc-tab-btn py-1.5 rounded-lg transition ${activeTab === "magic" ? "bg-amber-900/50 text-amber-200" : "text-stone-400 hover:text-stone-200"}">Skills / Magic</button>
        <button type="button" data-npc-tab="party" class="npc-tab-btn py-1.5 rounded-lg transition ${activeTab === "party" ? "bg-amber-900/50 text-amber-200" : "text-stone-400 hover:text-stone-200"}">${isRecruit ? "Contract" : "Party"}</button>
      </div>

      <!-- TAB 1: EQUIPPED GEAR & PERSONAL PACK -->
      <div id="npc-tab-gear" class="${activeTab === "gear" ? "" : "hidden"} space-y-4">
        <div>
          <div class="flex items-center justify-between mb-1.5">
            <h4 class="font-display text-[11px] uppercase tracking-wider text-amber-400">Equipped Gear</h4>
            <span class="text-[10px] text-stone-400">Click item to inspect picture &amp; stats</span>
          </div>
          <div id="npc-equip-list" class="space-y-1.5"></div>
        </div>
        ${!isRecruit ? `
          <div class="pt-2 border-t border-amber-700/25 space-y-1.5">
            <div class="flex items-center justify-between">
              <h4 class="font-display text-[11px] uppercase tracking-wider text-emerald-400">Personal Pack (View Only)</h4>
              <span class="text-[10px] text-stone-400">${(char.inventory || []).length} / ${COMPANION_INV_SLOTS} Slots</span>
            </div>
            <div id="npc-modal-inventory-list" class="space-y-1.5 max-h-52 overflow-y-auto pr-1"></div>
          </div>
        ` : ""}
        <div class="p-2.5 rounded-xl bg-stone-950/75 border border-stone-800 text-[11px] text-stone-400">
          ${isRecruit
            ? "💡 Hire this adventurer to equip or trade gear with them via the Shared Party Pouch."
            : "💡 Long-press &amp; drag potions, weapons, armor, or upgrades onto this portrait from your Backpack or Shared Pouch."}
        </div>
      </div>

      <!-- TAB 2: SKILLS & MAGIC (Matches Hero Sheet Sections) -->
      <div id="npc-tab-magic" class="${activeTab === "magic" ? "" : "hidden"} space-y-4">
        <div>
          <h4 class="font-display text-[11px] uppercase tracking-wider text-amber-300 mb-1.5">${char.className || "Class"} • Signature Ability</h4>
          <div id="npc-class-ability" class="space-y-1.5"></div>
        </div>
        <div>
          <h4 class="font-display text-[11px] uppercase tracking-wider text-emerald-300 mb-1.5">Racial Heritage &amp; Traits</h4>
          <div id="npc-racial-traits" class="space-y-1.5"></div>
        </div>
        ${subHeaderLabel ? `
        <div>
          <h4 class="font-display text-[11px] uppercase tracking-wider text-purple-300 mb-1.5">Subclass: ${subHeaderLabel} (Lv. 1 / 5 / 10)</h4>
          <div id="npc-subclass-abilities" class="space-y-1.5"></div>
        </div>
        ` : ""}
        <div>
          <h4 class="font-display text-[11px] uppercase tracking-wider text-teal-300 mb-1.5">Item-Granted Abilities</h4>
          <div id="npc-item-abilities" class="space-y-1.5"></div>
        </div>
        <div>
          <h4 class="font-display text-[11px] uppercase tracking-wider text-amber-400 mb-1.5">Trained Skills (+2 Check Aid)</h4>
          <div id="npc-skills-list" class="space-y-1.5"></div>
        </div>
        <div>
          <h4 class="font-display text-[11px] uppercase tracking-wider text-sky-400 mb-1.5">Known Spells</h4>
          <div id="npc-spells-list" class="space-y-1.5"></div>
        </div>
        <div>
          <h4 class="font-display text-[11px] uppercase tracking-wider text-rose-300 mb-1.5">Martial Abilities</h4>
          <div id="npc-abilities-list" class="space-y-1.5"></div>
        </div>
      </div>

      <!-- TAB 3: CONTRACT / PARTY STANCE (Matches Hero Sheet Tab 3) -->
      <div id="npc-tab-party" class="${activeTab === "party" ? "" : "hidden"} space-y-3 text-xs">
        ${!isRecruit ? `
          <div class="p-2.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-display text-[11px] uppercase tracking-wider text-amber-400 font-bold">Combat AI Stance</span>
              <span class="text-[10px] text-stone-400">Acts autonomously in battle</span>
            </div>
            <div class="flex flex-wrap gap-1.5" id="comp-stance-row">
              ${STANCE_OPTIONS.map(opt => `
                <button type="button" data-stance="${opt.id}" title="${opt.desc}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  char.stance === opt.id
                    ? "bg-emerald-900/80 border-emerald-400 text-emerald-100"
                    : "bg-stone-900 border-stone-700 text-stone-300 hover:border-amber-500/60"
                }">${opt.label}</button>
              `).join("")}
            </div>
          </div>
          <div class="p-2.5 rounded-lg bg-stone-950 border border-stone-800 space-y-1">
            <div class="flex justify-between"><span class="text-stone-400">Quest Upkeep:</span><strong class="text-amber-300">${UPKEEP_PER_COMPANION} GP / quest</strong></div>
            <div class="flex justify-between"><span class="text-stone-400">Progression:</span><strong class="text-emerald-300">Auto-levels stats on level up</strong></div>
            <div class="flex justify-between"><span class="text-stone-400">Tactics:</span><strong class="text-sky-300">AI Controlled + Shared Pouch</strong></div>
          </div>
          <button id="btn-dismiss-companion" type="button" class="w-full py-2 rounded-lg bg-stone-900 hover:bg-red-950/60 border border-red-900/50 text-xs text-red-300 transition">
            Dismiss Companion
          </button>
        ` : `
          <div class="p-2.5 rounded-lg bg-stone-950 border border-stone-800 space-y-1">
            <div class="flex justify-between"><span class="text-stone-400">Sign-On Contract:</span><strong class="text-amber-300">${effHireCost} GP${effHireCost < char.hireCost ? ` <span class="text-[10px] text-emerald-300">(Persuasion -15%)</span>` : ""}</strong></div>
            <div class="flex justify-between"><span class="text-stone-400">Quest Upkeep:</span><strong class="text-amber-200">${UPKEEP_PER_COMPANION} GP / quest</strong></div>
            <div class="flex justify-between"><span class="text-stone-400">Control Mode:</span><strong class="text-emerald-300">Autonomous Party Ally</strong></div>
            <div class="flex justify-between"><span class="text-stone-400">Specialty:</span><strong class="text-sky-300">${char.archetype || char.className}</strong></div>
          </div>
          ${char.bio || char.quote ? `
            <div class="p-2.5 rounded-lg bg-stone-950/80 border border-stone-800 text-[11px] text-stone-300 italic leading-relaxed">
              "${char.bio || char.quote}"
            </div>
          ` : `
            <div class="p-2.5 rounded-lg bg-stone-950/80 border border-stone-800 text-[11px] text-stone-400 leading-relaxed">
              This seasoned ${char.raceName} ${char.className} travels beside you on battle maps and fights autonomously according to their build, auto-allocating stats as they gain XP.
            </div>
          `}
        `}
      </div>

      <!-- Footer -->
      ${isRecruit ? `
        <div class="p-2.5 rounded-xl bg-amber-950/35 border border-amber-600/45 text-xs text-amber-100/90 flex flex-wrap items-center justify-between gap-2 mt-3">
          <span>Sign-on: <strong class="text-amber-300">${effHireCost} GP</strong> + <strong class="text-amber-200">${UPKEEP_PER_COMPANION} GP/quest</strong></span>
          <span class="text-[11px] text-stone-300">Your Gold: <strong class="text-amber-300">${townGold} GP</strong></span>
        </div>
        <div class="flex items-center justify-end gap-2 pt-2 mt-2 border-t border-amber-700/30">
          <button id="btn-decline-recruit" type="button" class="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs text-stone-200 font-semibold">Not Today</button>
          <button id="btn-confirm-hire" type="button" ${(!canAfford || partyFull) ? "disabled" : ""} class="px-5 py-2 rounded-xl text-xs font-display uppercase font-bold shadow ${
            (!canAfford || partyFull) ? "bg-stone-800 text-stone-500 border border-stone-700 cursor-not-allowed" : "btn-gold"
          }">${partyFull ? `Party Full (${MAX_COMPANIONS}/${MAX_COMPANIONS})` : `🤝 Hire (${effHireCost} GP)`}</button>
        </div>
      ` : `
        <div class="flex items-center justify-end gap-2 pt-3 mt-3 border-t border-amber-700/30">
          <button id="btn-done-npc-sheet" type="button" class="px-4 py-1.5 rounded-lg btn-gold text-xs font-display uppercase font-bold">Done</button>
        </div>
      `}
    `;

    // Portrait image with fallback
    const pImg = body.querySelector("#npc-sheet-portrait");
    if (ctx?.setImgWithFallback) ctx.setImgWithFallback(pImg, char.portraitSrc || tok.primarySrc, char.fallbackSrc || tok.fallbackSrc);
    else if (pImg) pImg.src = char.portraitSrc || tok.primarySrc;

    // Auto-shrink name to fit on one line without breaking words
    const fitNpcSheetName = () => {
      const el = body.querySelector("#npc-sheet-name");
      if (!el || el.clientWidth <= 0) return;
      const maxPx = global.innerWidth >= 640 ? 20 : 18;
      const minPx = 9;
      el.style.whiteSpace = "nowrap";
      el.style.fontSize = `${maxPx}px`;
      if (el.scrollWidth > el.clientWidth) {
        let size = Math.max(minPx, Math.floor((maxPx * (el.clientWidth / el.scrollWidth)) * 2) / 2);
        el.style.fontSize = `${size}px`;
        while (el.scrollWidth > el.clientWidth && size > minPx) {
          size = Math.max(minPx, size - 0.5);
          el.style.fontSize = `${size}px`;
        }
      }
    };
    fitNpcSheetName();
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(fitNpcSheetName);

    // Close controls
    body.querySelector("#btn-close-npc-sheet").onclick = closeSheet;
    if (!modal._backdropCloseBound) {
      modal._backdropCloseBound = true;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeSheet();
      });
    }

    // Tab switching
    let curTab = activeTab;
    body.querySelectorAll(".npc-tab-btn").forEach(btn => {
      btn.onclick = () => {
        curTab = btn.dataset.npcTab;
        ctx?.hideItemTooltip?.(true);
        body.querySelector("#npc-tab-gear")?.classList.toggle("hidden", curTab !== "gear");
        body.querySelector("#npc-tab-magic")?.classList.toggle("hidden", curTab !== "magic");
        body.querySelector("#npc-tab-party")?.classList.toggle("hidden", curTab !== "party");
        body.querySelectorAll(".npc-tab-btn").forEach(b => {
          const active = b.dataset.npcTab === curTab;
          b.className = `npc-tab-btn py-1.5 rounded-lg transition ${active ? "bg-amber-900/50 text-amber-200" : "text-stone-400 hover:text-stone-200"}`;
        });
      };
    });

    // Populate 5 Hero-Style Equipment Slots (Icon artwork + Rarity + Compact Stat Chips — NO lore wall of text!)
    const eqWrap = body.querySelector("#npc-equip-list");
    const itemArtMap = global.OAKHAVEN_ITEM_IMAGES || {};
    [["weapon", "Weapon"], ["armor", "Armor"], ["offhand", "Off-Hand"], ["accessory", "Ring/Amulet"], ["cloak", "Cloak/Boots"]].forEach(([slot, label]) => {
      const itemId = char.equipment?.[slot];
      const it = itemId ? itemsDb[itemId] : null;
      const artUrl = itemId ? itemArtMap[itemId] : null;
      const fallbackIcon = (it && it.icon) || SLOT_ICON_FALLBACK[slot] || "🎒";
      const rBadge = (it && ctx?.getRarityBadgeHtml) ? ctx.getRarityBadgeHtml(it.rarity || "common") : "";
      const pills = it && ctx?.collectItemStatPills ? ctx.collectItemStatPills(it) : [];
      const statHtml = pills.length
        ? `<div class="flex flex-wrap gap-1 mt-0.5">${pills.map(p => `<span class="text-[9px] px-1.5 py-0.5 rounded border ${p.cls}">${p.lbl}</span>`).join("")}</div>`
        : `<span class="text-[10px] text-stone-500 block">Click to inspect</span>`;

      const row = document.createElement("div");
      row.className = `flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-xs ${it ? "hover:border-amber-500/60 transition" : ""}`;
      row.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0 flex-1 ${it ? "cursor-pointer" : ""}" ${it ? `data-inspect-slot="${slot}"` : ""}>
          <div class="w-9 h-9 rounded-lg bg-stone-900 border ${it ? "border-amber-700/45" : "border-stone-800"} flex items-center justify-center shrink-0 overflow-hidden">
            ${it && artUrl
              ? `<img src="${artUrl}" alt="${it.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.classList.remove('hidden');" /><span class="hidden text-base">${fallbackIcon}</span>`
              : `<span class="text-base ${it ? "" : "opacity-35"}">${fallbackIcon}</span>`
            }
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[9px] uppercase tracking-wider text-stone-500 font-bold">${label}</span>
              ${rBadge}
            </div>
            <div class="${it ? "text-amber-200 font-semibold" : "text-stone-600 italic"} truncate leading-tight">${it ? it.name : "Empty"}</div>
            ${it ? statHtml : ""}
          </div>
        </div>
        ${(!isRecruit && it) ? `<button type="button" data-unequip class="px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-[10px] text-stone-300 shrink-0">Unequip</button>` : ""}
      `;

      if (it) {
        const clickBox = row.querySelector("[data-inspect-slot]");
        ctx?.bindItemTooltip?.(clickBox, itemId, { slotLabel: `Equipped (${label})` });
        const unBtn = row.querySelector("[data-unequip]");
        if (unBtn) {
          unBtn.onclick = (e) => {
            e.stopPropagation();
            ctx?.hideItemTooltip?.(true);
            let moved = false;
            if (st.backpack.length < 12) { st.backpack.push(itemId); moved = true; }
            else if (st.sharedPouch.length < SHARED_POUCH_SLOTS) { st.sharedPouch.push(itemId); moved = true; }
            if (!moved) return ctx?.toast?.("Both your Backpack and Shared Pouch are full!", "bad");
            char.equipment[slot] = null;
            const nd = getCompanionDerived(char, itemsDb);
            char.hp = Math.min(nd.maxHp, char.hp);
            char.mp = Math.min(nd.maxMp, char.mp);
            ctx?.sfx?.("click");
            ctx?.toast?.(`Took ${it.name} from ${char.name}.`, "info");
            ctx?.onPartyChanged?.();
            renderAdventurerSheetModal(modal, body, char, mode, st, ctx, curTab);
          };
        }
      }
      eqWrap.appendChild(row);
    });

    const modalInvWrap = body.querySelector("#npc-modal-inventory-list");
    if (modalInvWrap) {
      const cInv = Array.isArray(char.inventory) ? char.inventory : [];
      if (!cInv.length) {
        modalInvWrap.innerHTML = `<div class="text-xs text-stone-500 italic p-2 text-center rounded-lg bg-stone-950 border border-stone-800">Personal pack is empty.</div>`;
      } else {
        cInv.forEach(entry => {
          const cid = getItemId(entry);
          const cqty = getItemQty(entry);
          const cit = itemsDb[cid];
          if (!cit) return;
          const artUrl = itemArtMap[cid] || null;
          const fallbackIcon = cit.icon || SLOT_ICON_FALLBACK[cit.type] || "🎒";
          const rBadge = ctx?.getRarityBadgeHtml ? ctx.getRarityBadgeHtml(cit.rarity || "common") : "";
          const qBadge = cqty > 1 ? `<span class="px-1.5 py-0.5 rounded bg-amber-900/80 border border-amber-500/60 text-[10px] font-bold text-amber-200">x${cqty}</span>` : "";
          const iRow = document.createElement("div");
          iRow.className = "flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-stone-950 border border-stone-800 hover:border-amber-500/60 cursor-pointer text-xs transition";
          iRow.innerHTML = `
            <div class="flex items-center gap-2 min-w-0 flex-1">
              <div class="w-7 h-7 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center shrink-0 overflow-hidden">
                ${artUrl
                  ? `<img src="${artUrl}" alt="${cit.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.classList.remove('hidden');" /><span class="hidden text-sm">${fallbackIcon}</span>`
                  : `<span class="text-sm">${fallbackIcon}</span>`}
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-stone-100 font-semibold truncate">${cit.name}</span>
                  ${qBadge}${rBadge}
                </div>
                <div class="text-[10px] text-stone-400">${cit.type === "camping_kit" ? `⛺ ${Math.max(0, typeof entry === "object" && Number.isFinite(entry.durability) ? Math.min(entry.durability, cit.maxDurability || 1) : (cit.maxDurability || 1))}/${cit.maxDurability || 1} safe nights remaining` : (cit.desc || "")}</div>
              </div>
            </div>
            <span class="text-amber-400/80 text-[10px] shrink-0">${(cit.value || 0) * cqty} GP</span>
          `;
          ctx?.bindItemTooltip?.(iRow, cid, { qty: cqty, slotLabel: `${char.name}'s Personal Pack` });
          modalInvWrap.appendChild(iRow);
        });
      }
    }

    // Populate Class Signature Ability & Arcane Flow
    const clsAbWrap = body.querySelector("#npc-class-ability");
    if (clsAbWrap) {
      const clsObj = classesList.find(c => c && (c.id === char.classId || c.name === char.className));
      const cards = [];
      if (clsObj && clsObj.signatureAbility) {
        const sig = clsObj.signatureAbility;
        cards.push(`
          <div class="p-2 rounded-lg border text-xs bg-amber-950/35 border-amber-500/50">
            <div class="flex items-center justify-between gap-1.5 flex-wrap">
              <span class="font-bold text-amber-200">${sig.icon || "⭐"} ${sig.name}</span>
              <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shrink-0 bg-amber-900/80 text-amber-200">${sig.passive ? "Passive" : "Signature"}</span>
            </div>
            <div class="text-[10px] text-stone-300 mt-0.5">${sig.desc || clsObj.desc || ""}</div>${window.OAKHAVEN.Bestiary.previewHtml(sig,{companion:true})}
          </div>
        `);
      }
      if (clsObj && clsObj.mpRegen) {
        cards.push(`
          <div class="p-2 rounded-lg border text-xs bg-sky-950/35 border-sky-500/50">
            <div class="flex items-center justify-between gap-1.5 flex-wrap">
              <span class="font-bold text-sky-300">🔷 Arcane Flow (Spellcaster Passive)</span>
              <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shrink-0 bg-sky-900/80 text-sky-200">Passive</span>
            </div>
            <div class="text-[10px] text-stone-300 mt-0.5">Regenerate +1 MP every turn in combat and between scenes.</div>
          </div>
        `);
      }
      clsAbWrap.innerHTML = cards.length
        ? cards.join("")
        : `<div class="text-xs text-stone-500 italic p-2 rounded-lg bg-stone-950 border border-stone-800">No class signature ability active.</div>`;
    }

    // Populate Racial Heritage & Traits
    const raceWrap = body.querySelector("#npc-racial-traits");
    if (raceWrap) {
      const raceObj = racesList.find(r => r && (r.id === char.raceId || r.name === char.raceName));
      if (!raceObj) {
        raceWrap.innerHTML = `<div class="text-xs text-stone-500 italic p-2 rounded-lg bg-stone-950 border border-stone-800">No racial traits recorded.</div>`;
      } else {
        const bonusBits = [];
        if (raceObj.statBonuses) {
          Object.entries(raceObj.statBonuses).forEach(([k, v]) => {
            if (v) bonusBits.push(`${v > 0 ? "+" : ""}${v} ${k.charAt(0).toUpperCase() + k.slice(1)}`);
          });
        }
        if (raceObj.bonusHp) bonusBits.push(`+${raceObj.bonusHp} HP`);
        if (raceObj.bonusMp) bonusBits.push(`+${raceObj.bonusMp} MP`);
        if (raceObj.bonusAc) bonusBits.push(`+${raceObj.bonusAc} AC`);
        if (raceObj.bonusAtk) bonusBits.push(`+${raceObj.bonusAtk} ATK`);
        raceWrap.innerHTML = `
          <div class="p-2 rounded-lg border text-xs bg-emerald-950/30 border-emerald-500/45">
            <div class="flex items-center justify-between gap-1.5 flex-wrap">
              <span class="font-bold text-emerald-200">${raceObj.icon || "🌿"} ${raceObj.name} Heritage</span>
              ${bonusBits.length ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-900/80 text-emerald-200">${bonusBits.join(" • ")}</span>` : ""}
            </div>
            <div class="text-[10px] text-stone-300 mt-0.5">${raceObj.trait || raceObj.desc || "Innate ancestry bonuses."}</div>
          </div>
        `;
      }
    }

    // Populate Subclass Abilities
    const subAbWrap = body.querySelector("#npc-subclass-abilities");
    if (subAbWrap) {
      const subAbs = Array.isArray(subHeaderObj?.abilities) ? subHeaderObj.abilities : [];
      if (!subAbs.length) {
        subAbWrap.innerHTML = `<div class="text-xs text-stone-500 italic p-2 rounded-lg bg-stone-950 border border-stone-800">${subHeaderLabel ? `${subHeaderLabel} subclass active.` : "No subclass abilities active."}</div>`;
      } else {
        subAbWrap.innerHTML = subAbs.map(ab => {
          const unlocked = (char.level || 1) >= (ab.level || 1);
          return `
            <div class="p-2 rounded-lg border text-xs ${unlocked ? "bg-purple-950/35 border-purple-500/50" : "bg-stone-950 border-stone-800 opacity-60"}">
              <div class="flex items-center justify-between gap-1.5 flex-wrap">
                <span class="font-bold ${unlocked ? "text-purple-200" : "text-stone-400"}">${ab.icon || "✨"} ${ab.name}</span>
                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shrink-0 ${unlocked ? "bg-emerald-900/80 text-emerald-200" : "bg-stone-800 text-stone-400"}">${unlocked ? `Lv.${ab.level}` : `🔒 Lv.${ab.level}`}</span>
              </div>
              <div class="text-[10px] text-stone-400 mt-0.5">${ab.desc || ""}</div>${window.OAKHAVEN.Bestiary.previewHtml(ab,{companion:true})}
            </div>
          `;
        }).join("");
      }
    }

    // Populate Item-Granted Abilities
    const itemAbWrap = body.querySelector("#npc-item-abilities");
    if (itemAbWrap) {
      const itemCards = [];
      Object.values(char.equipment || {}).forEach(eqId => {
        if (!eqId) return;
        const it = itemsDb[eqId];
        if (!it) return;
        if (it.activeAbility) {
          const ab = it.activeAbility;
          const metaParts = [ab.actionType === "bonus" ? "⚡ Bonus" : "Action"];
          if (ab.mp) metaParts.push(`${ab.mp} MP`);
          if (ab.charges > 0) metaParts.push(`${ab.charges} Charges`);
          itemCards.push(`
            <div class="p-2 rounded-lg border text-xs bg-teal-950/35 border-teal-500/50">
              <div class="flex items-center justify-between gap-1.5 flex-wrap">
                <span class="font-bold text-teal-200">${ab.icon || "⚡"} ${ab.name}</span>
                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-stone-900/90 border border-teal-600/40 text-teal-300">${metaParts.join(" • ")}</span>
              </div>
              <div class="text-[10px] text-amber-300/90 font-semibold mt-0.5">🏺 Granted by: ${it.name}</div>
              <div class="text-[10px] text-stone-300 mt-0.5">${ab.desc || "Activated gear ability."}</div>${window.OAKHAVEN.Bestiary.previewHtml(ab,{companion:true})}
            </div>
          `);
        } else if (it.special || it.passive || it.onHit) {
          itemCards.push(`
            <div class="p-2 rounded-lg border text-xs bg-stone-950/90 border-teal-700/40">
              <div class="flex items-center justify-between gap-1.5">
                <span class="font-bold text-teal-200">✨ ${it.name} Trait</span>
                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-stone-800 text-teal-300">Passive</span>
              </div>
              <div class="text-[10px] text-amber-300/90 font-semibold mt-0.5">🏺 Granted by: ${it.name}</div>
              <div class="text-[10px] text-stone-300 mt-0.5">${it.special || it.passive || it.onHit}</div>
            </div>
          `);
        }
      });
      itemAbWrap.innerHTML = itemCards.length
        ? itemCards.join("")
        : `<div class="text-xs text-stone-500 italic p-2 rounded-lg bg-stone-950 border border-stone-800">No enchanted item abilities currently equipped.</div>`;
    }

    // Populate Skills List (Hero-Sheet Card Style)
    const skWrap = body.querySelector("#npc-skills-list");
    if (skWrap) {
      if (!char.skills.length) {
        skWrap.innerHTML = `<div class="text-xs text-stone-500 italic p-2 rounded-lg bg-stone-950 border border-stone-800">No trained skills.</div>`;
      } else {
        skWrap.innerHTML = char.skills.map(sk => {
          const skName = typeof sk === "string" ? sk : (sk?.name || "");
          if (!skName) return "";
          const sObj = Array.isArray(skillsList) ? skillsList.find(x => x && x.name === skName) : null;
          return `
            <div class="p-2 rounded-lg bg-stone-950 border border-stone-800 text-xs">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold text-amber-300">🎯 ${skName}</span>
                <span class="text-[10px] text-emerald-300 font-semibold">+2 Party Check Aid</span>
              </div>
              ${sObj?.desc ? `<div class="text-[10px] text-stone-400 mt-0.5">${sObj.desc}</div>` : ""}
            </div>
          `;
        }).join("");
      }
    }

    // Populate Spells List (Hero-Sheet Card Style)
    const spWrap = body.querySelector("#npc-spells-list");
    if (spWrap) {
      const spArr = Array.isArray(spellsList) ? spellsList : Object.values(spellsList || {});
      if (!char.spells.length) {
        spWrap.innerHTML = `<div class="text-xs text-stone-500 italic p-2 rounded-lg bg-stone-950 border border-stone-800">No spells known.</div>`;
      } else {
        spWrap.innerHTML = char.spells.map(spName => {
          const sp = spArr.find(x => x && x.name === spName);
          return `
            <div class="p-2 rounded-lg border text-xs bg-sky-950/35 border-sky-500/50">
              <div class="flex items-center justify-between gap-1.5">
                <span class="font-bold text-sky-300">${sp?.icon || "✨"} ${spName}${sp?.mp != null ? ` (${sp.mp} MP)` : ""}</span>
                ${sp?.school ? `<span class="text-[10px] text-stone-400">${sp.school}</span>` : ""}
              </div>
              ${sp?.desc ? `<div class="text-[10px] text-stone-300 mt-0.5">${sp.desc}</div>${window.OAKHAVEN.Bestiary.previewHtml(sp,{kind:"spell",companion:true})}` : ""}
            </div>
          `;
        }).join("");
      }
    }

    // Populate Learned Martial Abilities
    const abWrap = body.querySelector("#npc-abilities-list");
    if (abWrap) {
      const abList = Array.isArray(char.abilities) ? char.abilities : [];
      if (!abList.length) {
        abWrap.innerHTML = `<div class="text-xs text-stone-500 italic p-2 rounded-lg bg-stone-950 border border-stone-800">No martial abilities mastered.</div>`;
      } else {
        abWrap.innerHTML = abList.map(abName => {
          const ab = findAbilityDef(abName, ctx);
          return `
            <div class="p-2 rounded-lg border text-xs bg-rose-950/30 border-rose-500/45">
              <div class="flex items-center justify-between gap-1.5">
                <span class="font-bold text-rose-200">${ab?.icon || "💥"} ${abName}${ab?.cooldown != null ? ` (${ab.cooldown}t CD)` : ""}</span>
                ${ab?.archetype ? `<span class="text-[10px] text-amber-300">${ab.archetype}</span>` : ""}
              </div>
              ${ab?.desc ? `<div class="text-[10px] text-stone-300 mt-0.5">${ab.desc}</div>${window.OAKHAVEN.Bestiary.previewHtml(ab,{companion:true})}` : ""}
            </div>
          `;
        }).join("");
      }
    }

    // Mode-specific actions
    if (isRecruit) {
      body.querySelector("#btn-decline-recruit").onclick = closeSheet;
      body.querySelector("#btn-confirm-hire").onclick = () => {
        if (st.party.length >= MAX_COMPANIONS) return ctx?.toast?.("Your party is full!", "bad");
        if ((ctx?.getTownGold ? ctx.getTownGold() : st.gold) < effHireCost) return ctx?.toast?.(`Need ${effHireCost} GP to hire ${char.name}.`, "bad");
        ctx?.spendGold?.(effHireCost);
        char.gold = Math.max(0, Math.floor((char.gold || 0) + effHireCost));
        recordCompanionActivity(char, `Received +${effHireCost} GP sign-on pay`);
        const tIdx = st.tavernAdventurers.findIndex(c => c.id === char.id);
        if (tIdx !== -1) st.tavernAdventurers.splice(tIdx, 1);
        st.party.push(char);
        closeSheet();
        ctx?.sfx?.("victory");
        ctx?.toast?.(`🤝 ${char.name} (Lv.${char.level} ${char.className}) joined your party!`, "gold");
        ctx?.addLog?.(`Hired ${char.name} (Lv.${char.level} ${char.raceName} ${char.className}) for ${effHireCost} GP.`, "gold");
        ctx?.onHired?.(char);
      };
    } else {
      body.querySelectorAll("#comp-stance-row button").forEach(btn => {
        btn.onclick = () => {
          char.stance = btn.dataset.stance;
          ctx?.sfx?.("click");
          ctx?.toast?.(`${char.name} switched to ${btn.textContent} stance.`, "info");
          ctx?.onPartyChanged?.();
          renderAdventurerSheetModal(modal, body, char, mode, st, ctx, curTab);
        };
      });
      body.querySelector("#btn-done-npc-sheet").onclick = closeSheet;
      body.querySelector("#btn-dismiss-companion").onclick = () => {
        const idx = st.party.findIndex(c => c.id === char.id);
        if (idx !== -1) st.party.splice(idx, 1);
        closeSheet();
        ctx?.sfx?.("click");
        ctx?.toast?.(`${char.name} parted ways with your company.`, "info");
        ctx?.addLog?.(`${char.name} left the party.`, "info");
        ctx?.onPartyChanged?.();
      };
    }

    modal.classList.remove("hidden");
  }

  function openCompanionSheet(compId, st, ctx) {
    ensurePartyState(st, ctx?.itemsDb || global.OAKHAVEN?.items || {});
    const comp = st?.party?.find(c => c.id === compId);
    if (!comp) return;
    if (typeof ctx?.openUnifiedNpcSheet === "function") {
      ctx.openUnifiedNpcSheet("companion", comp.id);
      return;
    }
    const modal = document.getElementById("modal-companion-sheet");
    const body = document.getElementById("companion-sheet-body");
    if (!modal || !body || !st) return;
    renderAdventurerSheetModal(modal, body, comp, "companion", st, ctx, "gear");
  }

  function openRecruitInspectModal(travelerId, st, ctx) {
    ensurePartyState(st, ctx?.itemsDb || global.OAKHAVEN?.items || {});
    const cand = st?.tavernAdventurers?.find(c => c.id === travelerId);
    if (!cand) return;
    if (typeof ctx?.openUnifiedNpcSheet === "function") {
      ctx.openUnifiedNpcSheet("recruit", cand.id);
      return;
    }
    const modal = document.getElementById("modal-recruit-inspect");
    const body = document.getElementById("recruit-inspect-body");
    if (!modal || !body || !st) return;
    renderAdventurerSheetModal(modal, body, cand, "recruit", st, ctx, "gear");
  }

  // ============================================================
  // LEGACY QUEST UPKEEP STUBS (50 GP QUEST-END TAX REMOVED)
  // ============================================================
  function settlePartyUpkeep(st) {
    if (st) st.pendingPartyUpkeep = false;
    return { paid: st?.party || [], departed: [], cost: 0 };
  }

  function openPartyUpkeepModal(st) {
    if (st) st.pendingPartyUpkeep = false;
  }

  // ============================================================
  // AUTONOMOUS GOALS, TOWN ERRANDS & LIVING CHAT BUBBLES
  // ============================================================
  const MARKET_SHOP_LIST = [
    { shopId: "armory", npcId: "npc_borin", npcName: "Master Smith Borin" },
    { shopId: "apothecary", npcId: "npc_miri", npcName: "Herbalist Miri" },
    { shopId: "curios", npcId: "npc_orin", npcName: "Arcanist Orin" }
  ];
  const GUILD_SPELL_COST_COMP = 90;
  const GUILD_SKILL_COST_COMP = 85;
  const GUILD_STAT_COST_COMP = 160;
  const TEMPLE_HEAL_COST_COMP = 20;

  function evaluateEquipmentUpgrade(comp, itemId, itemsDb) {
    const it = itemsDb?.[itemId];
    if (!comp || !it || !EQUIP_SLOT_SET.has(it.type)) return { curId: null, curScore: 0, newScore: 0, gain: -999, fitsBuild: false, isUpgrade: false };
    const curId = comp.equipment?.[it.type] || null;
    if (curId === itemId) return { curId, curScore: 0, newScore: 0, gain: -999, fitsBuild: false, isUpgrade: false };
    const fitsBuild = doesEquipmentFitCompanionBuild(comp, itemId, itemsDb);
    const curScore = curId ? scoreEquipmentItem(curId, comp, itemsDb) : -1;
    const newScore = scoreEquipmentItem(itemId, comp, itemsDb);
    const gain = curId ? (newScore - curScore) : (newScore + 5);
    const isUpgrade = fitsBuild && (curId ? newScore > curScore : newScore > 0);
    return { curId, curScore, newScore, gain, fitsBuild, isUpgrade };
  }

  function findBestAffordableShopUpgrade(comp, shops, itemsDb) {
    let best = null;
    for (const sInfo of MARKET_SHOP_LIST) {
      const shop = shops?.[sInfo.shopId];
      if (!shop || !Array.isArray(shop.stock)) continue;
      for (const entry of shop.stock) {
        const it = itemsDb?.[entry?.id];
        if (!it || !EQUIP_SLOT_SET.has(it.type)) continue;
        const ev = evaluateEquipmentUpgrade(comp, entry.id, itemsDb);
        if (ev.gain >= 3.5 && (!best || ev.gain > best.gain)) {
          best = { ...sInfo, entry, item: it, ...ev };
        }
      }
    }
    return best;
  }

  function getCompanionWishlistSummary(comp, st, ctx) {
    if (!comp) return "Ready for adventure";
    const itemsDb = ctx?.itemsDb || global.OAKHAVEN?.items || {};
    const shops = ctx?.shops || global.OAKHAVEN?.shops || {};
    const recipes = ctx?.recipes || global.OAKHAVEN?.recipes || [];
    const gold = comp.gold || 0;

    if (ctx?.getUnlockedVaultEntries) {
      const unlocked = ctx.getUnlockedVaultEntries() || [];
      const vUp = unlocked.find(e => e?.item && evaluateEquipmentUpgrade(comp, e.id, itemsDb).gain >= 3.5);
      if (vUp) return `Eyeing unlocked ${vUp.item.name} in the Vault`;
      const vScroll = unlocked.find(e => e?.item?.type === "spell_scroll" && e.item.unlocksSpell && (() => {
        const fit = evaluateScrollFit(comp, e.item.unlocksSpell, ctx);
        return fit.fits && !hasBetterActiveTeammateFor(comp, st, fit.score, o => evaluateScrollFit(o, e.item.unlocksSpell, ctx));
      })());
      if (vScroll) return `Eyeing unlocked ${vScroll.item.name} in the Vault`;
      const vManual = unlocked.find(e => e?.item?.type === "ability_manual" && e.item.unlocksAbility && (() => {
        const fit = evaluateManualFit(comp, e.item.unlocksAbility, ctx);
        return fit.fits && !hasBetterActiveTeammateFor(comp, st, fit.score, o => evaluateManualFit(o, e.item.unlocksAbility, ctx));
      })());
      if (vManual) return `Eyeing unlocked ${vManual.item.name} in the Vault`;
    }

    if (ctx?.countUnlockedMaterial && Array.isArray(recipes)) {
      const unlockedList = Array.isArray(st?.unlockedRecipes) ? st.unlockedRecipes : [];
      for (const rec of recipes) {
        if (!rec || (rec.requiresSchematic && !unlockedList.includes(rec.result))) continue;
        const it = itemsDb[rec.result];
        if (!it || !EQUIP_SLOT_SET.has(it.type)) continue;
        if (evaluateEquipmentUpgrade(comp, rec.result, itemsDb).gain < 3.5) continue;
        const hasMats = Object.entries(rec.mats || {}).every(([mid, need]) => ctx.countUnlockedMaterial(mid) >= need);
        if (hasMats) {
          if (gold >= (rec.gold || 0)) return `Ready to craft ${it.name} at the Forge!`;
          return `Saving to craft ${it.name} (${gold}/${rec.gold} GP)`;
        }
      }
    }

    const mktBest = findBestAffordableShopUpgrade(comp, shops, itemsDb);
    if (mktBest) {
      if (gold >= mktBest.entry.price) return `Ready to buy ${mktBest.item.name} (${mktBest.entry.price} GP)`;
      return `Saving for ${mktBest.item.name} (${gold}/${mktBest.entry.price} GP)`;
    }

    if (CASTER_CLASSES.has(comp.classId) && (comp.spells || []).length < 6) {
      return gold >= GUILD_SPELL_COST_COMP
        ? "Ready to study a new spell at the Guildhall"
        : `Saving for Guildhall spell study (${gold}/${GUILD_SPELL_COST_COMP} GP)`;
    }
    if (gold >= GUILD_STAT_COST_COMP && (comp.guildStatDrills || 0) < Math.floor((comp.level || 1) / 2) + 1) {
      return "Wants attribute drills at the Guildhall";
    }
    return "Gear tuned for build — ready to delve!";
  }

  function planCompanionBuildingErrand(comp, locationId, st, ctx) {
    if (!comp || !st || comp.downed || comp.hp <= 0) return null;
    const itemsDb = ctx?.itemsDb || global.OAKHAVEN?.items || {};
    const shops = ctx?.shops || global.OAKHAVEN?.shops || {};
    const recipes = ctx?.recipes || global.OAKHAVEN?.recipes || [];
    const build = resolveCompanionBuild(comp);
    const firstName = comp.name.split(" ")[0];

    // 1. MARKET: Sell old/unwanted pack items FIRST, then buy build upgrades / scrolls / potions
    if (locationId === "market") {
      // 1a. Sell non-upgrade gear, valuables, duplicate scrolls/schematics (keep crafting materials for Vault & up to 2 potions)
      const inv = Array.isArray(comp.inventory) ? comp.inventory : [];
      const sellables = [];
      let keptPotions = 0;
      inv.forEach((entry, idx) => {
        const eid = getItemId(entry);
        const qty = getItemQty(entry);
        const it = itemsDb?.[eid];
        if (!it) return;
        if (it.type === "material") return; // saved for Vault Party deposit!
        if (it.type === "consumable" && (it.healHp || it.healMp)) {
          if (keptPotions < 2) { keptPotions++; return; }
        }
        if (it.type === "bomb") return;
        if (EQUIP_SLOT_SET.has(it.type)) {
          const ev = evaluateEquipmentUpgrade(comp, eid, itemsDb);
          if (ev.gain >= 2.5) return; // keep potential upgrade
          sellables.push({ idx, id: eid, qty, item: it });
          return;
        }
        if (it.type === "valuable" ||
          (it.type === "spell_scroll" && it.unlocksSpell && !evaluateScrollFit(comp, it.unlocksSpell, ctx).fits) ||
          (it.type === "ability_manual" && it.unlocksAbility && !evaluateManualFit(comp, it.unlocksAbility, ctx).fits) ||
          (it.type === "schematic" && it.unlocksRecipe && (st.unlockedRecipes || []).includes(it.unlocksRecipe)) ||
          it.type === "consumable") {
          sellables.push({ idx, id: eid, qty, item: it });
        }
      });
      if (sellables.length > 0) {
        const hasGear = sellables.some(s => EQUIP_SLOT_SET.has(s.item.type));
        const npcId = hasGear ? "npc_borin" : "npc_orin";
        const npcLabel = hasGear ? "Master Smith Borin" : "Arcanist Orin";
        const estValue = sellables.reduce((sum, s) => sum + Math.max(1, (s.item.value || 10) * s.qty), 0);
        return {
          kind: "market_sell",
          targetNpcId: npcId,
          targetLabel: npcLabel,
          bubbleWalk: sellables.length === 1 ? `Going to sell ${sellables[0].item.name}.` : `Got ${sellables.length} pack items to sell!`,
          bubbleWork: `What'll you give me for these wares, ${npcLabel.split(" ").pop()}?`,
          npcReply: `Fair steel and fair coin — ${estValue} GP total!`,
          bubbleDone: `Sold gear (+${estValue} GP)!`,
          execute() {
            const curInv = Array.isArray(comp.inventory) ? comp.inventory : [];
            let earned = 0;
            const soldNames = [];
            const sortedIndices = sellables.map(s => s.idx).sort((a, b) => b - a);
            for (const idx of sortedIndices) {
              const entry = curInv[idx];
              if (!entry) continue;
              const eid = getItemId(entry);
              const qty = getItemQty(entry);
              const it = itemsDb?.[eid];
              if (!it) continue;
              const val = Math.max(1, (it.value || 10) * qty);
              earned += val;
              soldNames.push(qty > 1 ? `${qty}x ${it.name}` : it.name);
              curInv.splice(idx, 1);
            }
            if (earned <= 0) return { ok: false, bubble: "Nothing left to sell." };
            comp.gold = Math.max(0, Math.floor((comp.gold || 0) + earned));
            const shortList = soldNames.slice(0, 2).join(", ") + (soldNames.length > 2 ? ` +${soldNames.length - 2} more` : "");
            recordCompanionActivity(comp, `Sold ${shortList} (+${earned} GP)`);
            ctx?.sfx?.("coin");
            ctx?.toast?.(`💰 ${comp.name} sold ${shortList} at ${npcLabel} (+${earned} GP)!`, "gold");
            ctx?.addLog?.(`💰 ${comp.name} sold ${soldNames.join(", ")} at ${npcLabel} for +${earned} GP.`, "info");
            return { ok: true, bubble: `Pocketed +${earned} GP!` };
          }
        };
      }

      let bestGear = null;
      for (const sInfo of MARKET_SHOP_LIST) {
        const shop = shops?.[sInfo.shopId];
        if (!shop || !Array.isArray(shop.stock)) continue;
        for (const entry of shop.stock) {
          const it = itemsDb?.[entry?.id];
          if (!it || !EQUIP_SLOT_SET.has(it.type) || (comp.gold || 0) < (entry.price || 0)) continue;
          const ev = evaluateEquipmentUpgrade(comp, entry.id, itemsDb);
          if (ev.gain >= 3.5 && (!bestGear || ev.gain > bestGear.gain)) {
            bestGear = { ...sInfo, entry, item: it, ...ev };
          }
        }
      }
      if (bestGear) {
        return {
          kind: "market_buy",
          targetNpcId: bestGear.npcId,
          targetLabel: bestGear.npcName,
          bubbleWalk: `Heading over to check ${bestGear.item.name}!`,
          bubbleWork: `${bestGear.entry.price} GP for ${bestGear.item.name}? Fair!`,
          npcReply: `Fine choice, ${firstName}! Built to last.`,
          bubbleDone: `Equipped ${bestGear.item.name}!`,
          execute() {
            const price = bestGear.entry.price || 0;
            if ((comp.gold || 0) < price) return { ok: false, bubble: "Short a few coins after all..." };
            const prevId = comp.equipment[bestGear.item.type] || null;
            comp.gold = Math.max(0, (comp.gold || 0) - price);
            comp.equipment[bestGear.item.type] = bestGear.entry.id;
            if (prevId) addToCompanionInventory(comp, prevId, 1, itemsDb, ctx?.isStackableMaterial);
            const cd = getCompanionDerived(comp, itemsDb);
            comp.hp = Math.min(cd.maxHp, comp.hp);
            comp.mp = Math.min(cd.maxMp, comp.mp);
            recordCompanionActivity(comp, `Bought ${bestGear.item.name} (-${price} GP)`);
            ctx?.sfx?.("coin");
            ctx?.toast?.(`🛍️ ${comp.name} bought & equipped ${bestGear.item.name} (-${price} GP)!`, "gold");
            ctx?.addLog?.(`🛍️ ${comp.name} bought ${bestGear.item.name} at ${bestGear.npcName} for ${price} GP${prevId && itemsDb[prevId] ? ` (${itemsDb[prevId].name} stowed in pack)` : ""}.`, "info");
            return { ok: true, bubble: `Bought ${bestGear.item.name}!` };
          }
        };
      }

      const curiosShop = shops?.curios;
      if (curiosShop && Array.isArray(curiosShop.stock)) {
        let scrollPick = null;
        for (const entry of curiosShop.stock) {
          const it = itemsDb?.[entry?.id];
          if (!it || it.type !== "spell_scroll" || !it.unlocksSpell || (comp.gold || 0) < (entry.price || 0)) continue;
          const fit = evaluateScrollFit(comp, it.unlocksSpell, ctx);
          if (fit.fits && (!scrollPick || fit.score > scrollPick.score)) {
            scrollPick = { entry, item: it, score: fit.score };
          }
        }
        const scrollEntry = scrollPick?.entry;
        if (scrollEntry) {
          const sItem = itemsDb[scrollEntry.id];
          return {
            kind: "market_scroll",
            targetNpcId: "npc_orin",
            targetLabel: "Arcanist Orin",
            bubbleWalk: `Orin! Still got that ${sItem.unlocksSpell} scroll?`,
            bubbleWork: "Let me trace these glyphs...",
            npcReply: "Handle that parchment with care, mage!",
            bubbleDone: `Learned ${sItem.unlocksSpell}!`,
            execute() {
              const price = scrollEntry.price || 0;
              if ((comp.gold || 0) < price || comp.spells.includes(sItem.unlocksSpell)) return { ok: false };
              comp.gold -= price;
              comp.spells.push(sItem.unlocksSpell);
              recordCompanionActivity(comp, `Bought scroll & learned ${sItem.unlocksSpell} (-${price} GP)`);
              ctx?.sfx?.("scroll");
              ctx?.toast?.(`✨ ${comp.name} bought & learned ${sItem.unlocksSpell}!`, "info");
              ctx?.addLog?.(`✨ ${comp.name} bought ${sItem.name} from Orin (-${price} GP) and learned ${sItem.unlocksSpell}.`, "info");
              return { ok: true, bubble: `Mastered ${sItem.unlocksSpell}!` };
            }
          };
        }
      }

      const apoth = shops?.apothecary;
      const pouchHeals = (st.sharedPouch || []).filter(e => (itemsDb?.[getItemId(e)]?.healHp || 0) > 0).length;
      if (apoth && Array.isArray(apoth.stock) && pouchHeals < 2 && (st.sharedPouch || []).length < SHARED_POUCH_SLOTS) {
        const potEntry = apoth.stock.find(entry => {
          const it = itemsDb?.[entry?.id];
          return it?.type === "consumable" && (it.healHp || 0) > 0 && (comp.gold || 0) >= (entry.price || 0);
        });
        if (potEntry) {
          const pItem = itemsDb[potEntry.id];
          return {
            kind: "market_potion",
            targetNpcId: "npc_miri",
            targetLabel: "Herbalist Miri",
            bubbleWalk: "Better pick up a healing draught for the pouch!",
            bubbleWork: "One healing vial for the party pouch, Miri!",
            npcReply: "Fresh Thornwood brew — stay safe out there!",
            bubbleDone: `Tucked ${pItem.name} in Pouch!`,
            execute() {
              const price = potEntry.price || 0;
              if ((comp.gold || 0) < price) return { ok: false };
              const added = addToSharedPouch(st, potEntry.id, 1, itemsDb, ctx?.isStackableMaterial);
              if (added <= 0) return { ok: false };
              comp.gold -= price;
              recordCompanionActivity(comp, `Bought ${pItem.name} for Shared Pouch (-${price} GP)`);
              ctx?.sfx?.("coin");
              ctx?.toast?.(`🧪 ${comp.name} bought ${pItem.name} for the Shared Pouch!`, "good");
              ctx?.addLog?.(`🧪 ${comp.name} bought ${pItem.name} from Miri (-${price} GP) and added it to the Shared Pouch.`, "info");
              return { ok: true, bubble: `${pItem.name} stocked!` };
            }
          };
        }
      }
      return null;
    }

    // 2. FORGE: Strictly uses UNLOCKED Vault + Shared Pouch materials ONLY, deducts real craftCost, and puts old gear in comp.inventory!
    if (locationId === "forge" && ctx?.countUnlockedMaterial && ctx?.consumeUnlockedMaterial) {
      const unlockedRecipes = Array.isArray(st.unlockedRecipes) ? st.unlockedRecipes : [];
      let bestCraft = null;
      for (const rec of recipes) {
        if (!rec || (rec.requiresSchematic && !unlockedRecipes.includes(rec.result))) continue;
        const it = itemsDb?.[rec.result];
        const craftCost = Math.max(15, Number(rec.gold) || 0);
        if (!it || !EQUIP_SLOT_SET.has(it.type) || (comp.gold || 0) < craftCost) continue;
        const hasMats = Object.entries(rec.mats || {}).every(([mid, need]) => ctx.countUnlockedMaterial(mid) >= need);
        if (!hasMats) continue;
        const ev = evaluateEquipmentUpgrade(comp, rec.result, itemsDb);
        if (ev.gain >= 3.5 && (!bestCraft || ev.gain > bestCraft.gain)) {
          bestCraft = { rec, craftCost, item: it, ...ev };
        }
      }
      if (bestCraft) {
        return {
          kind: "forge_craft",
          targetNpcId: "npc_forgemaster",
          targetLabel: "Master Artificer Haldor",
          bubbleWalk: `Found unlocked ore! Time to forge ${bestCraft.item.name} (${bestCraft.craftCost} GP)!`,
          bubbleWork: "*clang* Working the bellows on this piece...",
          npcReply: `Hah! Good steel and clean hammerwork, ${firstName}!`,
          bubbleDone: `Forged ${bestCraft.item.name}!`,
          execute() {
            const rec = bestCraft.rec;
            const craftCost = bestCraft.craftCost;
            if ((comp.gold || 0) < craftCost) return { ok: false, bubble: "Short on coin for the forge fee!" };
            const stillHasMats = Object.entries(rec.mats || {}).every(([mid, need]) => ctx.countUnlockedMaterial(mid) >= need);
            if (!stillHasMats) return { ok: false, bubble: "Those materials were already used!" };
            Object.entries(rec.mats || {}).forEach(([mid, need]) => ctx.consumeUnlockedMaterial(mid, need));
            const prevId = comp.equipment[bestCraft.item.type] || null;
            comp.gold = Math.max(0, (comp.gold || 0) - craftCost);
            comp.equipment[bestCraft.item.type] = rec.result;
            if (prevId) addToCompanionInventory(comp, prevId, 1, itemsDb, ctx?.isStackableMaterial);
            const cd = getCompanionDerived(comp, itemsDb);
            comp.hp = Math.min(cd.maxHp, comp.hp);
            comp.mp = Math.min(cd.maxMp, comp.mp);
            recordCompanionActivity(comp, `Forged ${bestCraft.item.name} (-${craftCost} GP)`);
            ctx?.sfx?.("forge");
            ctx?.toast?.(`⚒️ ${comp.name} forged ${bestCraft.item.name} (-${craftCost} GP)!`, "gold");
            ctx?.addLog?.(`⚒️ ${comp.name} crafted ${bestCraft.item.name} at the Forge (-${craftCost} GP, unlocked party mats${prevId && itemsDb[prevId] ? `, stowed ${itemsDb[prevId].name}` : ""}).`, "gold");
            ctx?.refreshOpenBuildingModal?.();
            return { ok: true, bubble: `Forged ${bestCraft.item.name}!` };
          }
        };
      }

      const pouchSupplies = (st.sharedPouch || []).filter(e => {
        const t = itemsDb?.[getItemId(e)]?.type;
        return t === "consumable" || t === "bomb";
      }).length;
      if (pouchSupplies < 2 && (st.sharedPouch || []).length < SHARED_POUCH_SLOTS) {
        const brewRec = recipes.find(rec => {
          if (!rec || (rec.requiresSchematic && !unlockedRecipes.includes(rec.result))) return false;
          const it = itemsDb?.[rec.result];
          const craftCost = Math.max(10, Number(rec.gold) || 0);
          if (!it || (it.type !== "consumable" && it.type !== "bomb") || (comp.gold || 0) < craftCost) return false;
          return Object.entries(rec.mats || {}).every(([mid, need]) => ctx.countUnlockedMaterial(mid) >= need);
        });
        if (brewRec) {
          const brewItem = itemsDb[brewRec.result];
          const brewCost = Math.max(10, Number(brewRec.gold) || 0);
          return {
            kind: "forge_brew",
            targetNpcId: "npc_enchanter",
            targetLabel: "Runesmith Elara",
            bubbleWalk: `Time to brew ${brewItem.name} (${brewCost} GP)!`,
            bubbleWork: "Decanting and binding the arcane salts...",
            npcReply: "Steady flame, steady pour — well brewed!",
            bubbleDone: `Brewed ${brewItem.name}!`,
            execute() {
              if ((comp.gold || 0) < brewCost) return { ok: false };
              const stillHasMats = Object.entries(brewRec.mats || {}).every(([mid, need]) => ctx.countUnlockedMaterial(mid) >= need);
              if (!stillHasMats) return { ok: false };
              const added = addToSharedPouch(st, brewRec.result, 1, itemsDb, ctx?.isStackableMaterial);
              if (added <= 0) return { ok: false };
              Object.entries(brewRec.mats || {}).forEach(([mid, need]) => ctx.consumeUnlockedMaterial(mid, need));
              comp.gold = Math.max(0, (comp.gold || 0) - brewCost);
              recordCompanionActivity(comp, `Crafted ${brewItem.name} (-${brewCost} GP)`);
              ctx?.sfx?.("potion");
              ctx?.toast?.(`✨ ${comp.name} crafted ${brewItem.name} (-${brewCost} GP) for Shared Pouch!`, "good");
              ctx?.addLog?.(`✨ ${comp.name} crafted ${brewItem.name} (-${brewCost} GP) using unlocked materials & placed it in the Shared Pouch.`, "info");
              ctx?.refreshOpenBuildingModal?.();
              return { ok: true, bubble: `${brewItem.name} ready!` };
            }
          };
        }
      }
      return null;
    }

    // 3. STASH / VAULT: Auto-deposit companion crafting materials to UNLOCKED Vault first, then claim unlocked upgrades!
    if (locationId === "stash") {
      const matEntries = (Array.isArray(comp.inventory) ? comp.inventory : [])
        .map((e, idx) => ({ idx, id: getItemId(e), qty: getItemQty(e), item: itemsDb?.[getItemId(e)] }))
        .filter(m => m.item && m.item.type === "material");
      if (matEntries.length > 0 && ctx?.depositCompanionMaterialToVault) {
        return {
          kind: "vault_deposit_mats",
          targetNpcId: "npc_steward",
          targetLabel: "Vault Steward Gareth",
          bubbleWalk: "Dropping my crafting materials into the Party Vault!",
          bubbleWork: "Logging crafting materials onto the open party shelf...",
          npcReply: `Stored & marked 🔓 Party Shared for everyone, ${firstName}!`,
          bubbleDone: "Materials shared in Vault!",
          execute() {
            const curInv = Array.isArray(comp.inventory) ? comp.inventory : [];
            let totalStored = 0;
            const storedNames = [];
            for (let i = curInv.length - 1; i >= 0; i--) {
              const entry = curInv[i];
              const mid = getItemId(entry);
              const qty = getItemQty(entry);
              const it = itemsDb?.[mid];
              if (!it || it.type !== "material") continue;
              const stored = ctx.depositCompanionMaterialToVault(mid, qty);
              if (stored > 0) {
                totalStored += stored;
                storedNames.push(`${stored}x ${it.name}`);
                if (stored >= qty) curInv.splice(i, 1);
                else curInv[i] = { id: mid, qty: qty - stored };
              }
            }
            if (totalStored <= 0) return { ok: false, bubble: "Vault is full right now!" };
            const summary = storedNames.slice(0, 2).join(", ") + (storedNames.length > 2 ? ` +${storedNames.length - 2} more` : "");
            recordCompanionActivity(comp, `Shared ${summary} in Vault (🔓 Party)`);
            ctx?.sfx?.("coin");
            ctx?.toast?.(`🔓 ${comp.name} stored ${summary} into the Vault (auto-set to Party)!`, "good");
            ctx?.addLog?.(`🔓 ${comp.name} deposited ${storedNames.join(", ")} into the Shared Vault (unlocked for Party crafting).`, "info");
            ctx?.refreshOpenBuildingModal?.();
            return { ok: true, bubble: `Shared ${totalStored} mats!` };
          }
        };
      }
    }

    if (locationId === "stash" && ctx?.getUnlockedVaultEntries && ctx?.takeUnlockedVaultEntry) {
      const unlocked = ctx.getUnlockedVaultEntries() || [];
      let bestVaultGear = null;
      for (const ve of unlocked) {
        if (!ve?.item || !EQUIP_SLOT_SET.has(ve.item.type)) continue;
        const ev = evaluateEquipmentUpgrade(comp, ve.id, itemsDb);
        if (ev.gain >= 3.5 && (!bestVaultGear || ev.gain > bestVaultGear.gain)) {
          bestVaultGear = { ...ve, ...ev };
        }
      }
      if (bestVaultGear) {
        return {
          kind: "vault_equip",
          targetNpcId: "npc_steward",
          targetLabel: "Vault Steward Gareth",
          bubbleWalk: `Gareth! Is that unlocked ${bestVaultGear.item.name} free to claim?`,
          bubbleWork: "Signing the vault ledger...",
          npcReply: `Unlocked by your captain — handle ${bestVaultGear.item.name} well!`,
          bubbleDone: `Claimed ${bestVaultGear.item.name}!`,
          execute() {
            const taken = ctx.takeUnlockedVaultEntry(bestVaultGear.tabIdx, bestVaultGear.idx, 1);
            if (!taken) return { ok: false, bubble: "Already claimed or locked!" };
            const prevId = comp.equipment[bestVaultGear.item.type] || null;
            comp.equipment[bestVaultGear.item.type] = taken.id;
            if (prevId) addToCompanionInventory(comp, prevId, 1, itemsDb, ctx?.isStackableMaterial);
            const cd = getCompanionDerived(comp, itemsDb);
            comp.hp = Math.min(cd.maxHp, comp.hp);
            comp.mp = Math.min(cd.maxMp, comp.mp);
            recordCompanionActivity(comp, `Equipped unlocked ${bestVaultGear.item.name} from Vault`);
            ctx?.sfx?.("equip");
            ctx?.toast?.(`🔓 ${comp.name} equipped unlocked ${bestVaultGear.item.name} from Vault!`, "gold");
            ctx?.addLog?.(`🔓 ${comp.name} took & equipped unlocked ${bestVaultGear.item.name} from the Vault${prevId && itemsDb[prevId] ? ` (${itemsDb[prevId].name} stowed in pack)` : ""}.`, "info");
            ctx?.refreshOpenBuildingModal?.();
            return { ok: true, bubble: `Using ${bestVaultGear.item.name}!` };
          }
        };
      }

      let bestScroll = null;
      for (const ve of unlocked) {
        if (ve?.item?.type !== "spell_scroll" || !ve.item.unlocksSpell) continue;
        const fit = evaluateScrollFit(comp, ve.item.unlocksSpell, ctx);
        if (!fit.fits) continue;
        if (hasBetterActiveTeammateFor(comp, st, fit.score, o => evaluateScrollFit(o, ve.item.unlocksSpell, ctx))) continue;
        if (!bestScroll || fit.score > bestScroll.score) bestScroll = { ve, score: fit.score };
      }
      if (bestScroll) {
        const scrollVe = bestScroll.ve;
        return {
          kind: "vault_scroll",
          targetNpcId: "npc_steward",
          targetLabel: "Vault Steward Gareth",
          bubbleWalk: `Ooh, an unlocked scroll of ${scrollVe.item.unlocksSpell}!`,
          bubbleWork: "Transcribing the unlocked scroll...",
          npcReply: "Mind the ink on the ledger counter!",
          bubbleDone: `Learned ${scrollVe.item.unlocksSpell}!`,
          execute() {
            if (comp.spells.includes(scrollVe.item.unlocksSpell)) return { ok: false };
            const taken = ctx.takeUnlockedVaultEntry(scrollVe.tabIdx, scrollVe.idx, 1);
            if (!taken) return { ok: false };
            comp.spells.push(scrollVe.item.unlocksSpell);
            recordCompanionActivity(comp, `Learned ${scrollVe.item.unlocksSpell} from unlocked Vault scroll`);
            ctx?.sfx?.("scroll");
            ctx?.toast?.(`🔓✨ ${comp.name} learned ${scrollVe.item.unlocksSpell} from unlocked Vault scroll!`, "info");
            ctx?.addLog?.(`🔓✨ ${comp.name} studied unlocked Vault scroll ${scrollVe.item.name} (${scrollVe.item.unlocksSpell}).`, "info");
            ctx?.refreshOpenBuildingModal?.();
            return { ok: true, bubble: `Learned ${scrollVe.item.unlocksSpell}!` };
          }
        };
      }

      let bestManual = null;
      for (const ve of unlocked) {
        if (ve?.item?.type !== "ability_manual" || !ve.item.unlocksAbility) continue;
        const fit = evaluateManualFit(comp, ve.item.unlocksAbility, ctx);
        if (!fit.fits) continue;
        if (hasBetterActiveTeammateFor(comp, st, fit.score, o => evaluateManualFit(o, ve.item.unlocksAbility, ctx))) continue;
        if (!bestManual || fit.score > bestManual.score) bestManual = { ve, score: fit.score };
      }
      if (bestManual) {
        const manualVe = bestManual.ve;
        return {
          kind: "vault_manual",
          targetNpcId: "npc_steward",
          targetLabel: "Vault Steward Gareth",
          bubbleWalk: `That unlocked ${manualVe.item.name} fits my fighting style!`,
          bubbleWork: "Studying the combat manual stances...",
          npcReply: `Train sharp with ${manualVe.item.unlocksAbility}, ${firstName}!`,
          bubbleDone: `Mastered ${manualVe.item.unlocksAbility}!`,
          execute() {
            if (!Array.isArray(comp.abilities)) comp.abilities = [];
            if (comp.abilities.includes(manualVe.item.unlocksAbility)) return { ok: false };
            const taken = ctx.takeUnlockedVaultEntry(manualVe.tabIdx, manualVe.idx, 1);
            if (!taken) return { ok: false };
            comp.abilities.push(manualVe.item.unlocksAbility);
            recordCompanionActivity(comp, `Mastered ${manualVe.item.unlocksAbility} from unlocked Vault manual`);
            ctx?.sfx?.("scroll");
            ctx?.toast?.(`🔓📕 ${comp.name} mastered ${manualVe.item.unlocksAbility} from unlocked Vault manual!`, "good");
            ctx?.addLog?.(`🔓📕 ${comp.name} studied unlocked Vault manual ${manualVe.item.name} (${manualVe.item.unlocksAbility}).`, "info");
            ctx?.refreshOpenBuildingModal?.();
            return { ok: true, bubble: `Mastered ${manualVe.item.unlocksAbility}!` };
          }
        };
      }

      const unlockedRecipes = Array.isArray(st.unlockedRecipes) ? st.unlockedRecipes : [];
      const schemVe = unlocked.find(ve => ve?.item?.type === "schematic" && ve.item.unlocksRecipe && !unlockedRecipes.includes(ve.item.unlocksRecipe));
      if (schemVe) {
        return {
          kind: "vault_schematic",
          targetNpcId: "npc_steward",
          targetLabel: "Vault Steward Gareth",
          bubbleWalk: `That unlocked ${schemVe.item.name} hasn't been studied yet!`,
          bubbleWork: "Copying the forge blueprint for the whole party...",
          npcReply: "A craftsman's eye saves lives in Oakhaven.",
          bubbleDone: "Unlocked Forge Schematic!",
          execute() {
            if (!Array.isArray(st.unlockedRecipes)) st.unlockedRecipes = [];
            if (st.unlockedRecipes.includes(schemVe.item.unlocksRecipe)) return { ok: false };
            const taken = ctx.takeUnlockedVaultEntry(schemVe.tabIdx, schemVe.idx, 1);
            if (!taken) return { ok: false };
            st.unlockedRecipes.push(schemVe.item.unlocksRecipe);
            ctx?.persistVaultChange?.();
            const resName = itemsDb[schemVe.item.unlocksRecipe]?.name || schemVe.item.name;
            recordCompanionActivity(comp, `Unlocked Forge schematic: ${resName}`);
            ctx?.sfx?.("scroll");
            ctx?.toast?.(`📜 ${comp.name} studied unlocked schematic: ${resName}!`, "gold");
            ctx?.addLog?.(`📜 ${comp.name} studied unlocked Vault schematic ${schemVe.item.name}, unlocking ${resName}!`, "gold");
            ctx?.refreshOpenBuildingModal?.();
            return { ok: true, bubble: "Schematic learned!" };
          }
        };
      }
      return null;
    }

    // 4. GUILDHALL
    if (locationId === "guild") {
      const spellsList = ctx?.spells || global.OAKHAVEN?.spells || [];
      const skillsList = ctx?.skills || global.OAKHAVEN?.skills || [];
      if (CASTER_CLASSES.has(comp.classId) && comp.spells.length < 6 && (comp.gold || 0) >= GUILD_SPELL_COST_COMP) {
        const pool = (Array.isArray(spellsList) ? spellsList : Object.values(spellsList)).filter(sp => sp && sp.name && !sp.scrollOnly && !comp.spells.includes(sp.name));
        if (pool.length) {
          const aligned = build?.preferSpells ? pool.filter(sp => build.preferSpells.test(`${sp.name} ${sp.desc || ""}`.toLowerCase())) : [];
          const pickSp = pickRandom(aligned.length ? aligned : pool);
          return {
            kind: "guild_spell",
            targetNpcId: "npc_guild_spells",
            targetLabel: "Archivist Seraphina",
            bubbleWalk: `Seraphina! Ready to study ${pickSp.name}!`,
            bubbleWork: `Practicing incantations for ${pickSp.name}...`,
            npcReply: "Good cadence — hold the final syllable firm!",
            bubbleDone: `Learned ${pickSp.name}!`,
            execute() {
              if ((comp.gold || 0) < GUILD_SPELL_COST_COMP || comp.spells.includes(pickSp.name)) return { ok: false };
              comp.gold -= GUILD_SPELL_COST_COMP;
              comp.spells.push(pickSp.name);
              recordCompanionActivity(comp, `Studied ${pickSp.name} at Guildhall (-${GUILD_SPELL_COST_COMP} GP)`);
              ctx?.sfx?.("scroll");
              ctx?.toast?.(`📖 ${comp.name} trained ${pickSp.name} at the Guildhall!`, "info");
              ctx?.addLog?.(`📖 ${comp.name} paid ${GUILD_SPELL_COST_COMP} GP to learn ${pickSp.name} from Archivist Seraphina.`, "info");
              return { ok: true, bubble: `Learned ${pickSp.name}!` };
            }
          };
        }
      }
      if (comp.skills.length < 5 && (comp.gold || 0) >= GUILD_SKILL_COST_COMP) {
        const pool = (Array.isArray(skillsList) ? skillsList : []).filter(sk => sk && sk.name && !comp.skills.includes(sk.name));
        if (pool.length) {
          const pickSk = pickRandom(pool);
          return {
            kind: "guild_skill",
            targetNpcId: "npc_guild_skills",
            targetLabel: "Ranger-Captain Thorne",
            bubbleWalk: `Thorne! Time to sharpen my ${pickSk.name}!`,
            bubbleWork: `Drilling ${pickSk.name} techniques...`,
            npcReply: "Eyes up, footwork tight — good form!",
            bubbleDone: `Mastered ${pickSk.name}!`,
            execute() {
              if ((comp.gold || 0) < GUILD_SKILL_COST_COMP || comp.skills.includes(pickSk.name)) return { ok: false };
              comp.gold -= GUILD_SKILL_COST_COMP;
              comp.skills.push(pickSk.name);
              recordCompanionActivity(comp, `Mastered ${pickSk.name} (-${GUILD_SKILL_COST_COMP} GP)`);
              ctx?.sfx?.("scroll");
              ctx?.toast?.(`🏹 ${comp.name} mastered ${pickSk.name} at the Guildhall!`, "good");
              ctx?.addLog?.(`🏹 ${comp.name} trained ${pickSk.name} with Thorne (-${GUILD_SKILL_COST_COMP} GP).`, "info");
              return { ok: true, bubble: `Trained ${pickSk.name}!` };
            }
          };
        }
      }
      const drillCap = Math.floor((comp.level || 1) / 2) + 1;
      if ((comp.gold || 0) >= GUILD_STAT_COST_COMP && (comp.guildStatDrills || 0) < drillCap) {
        const topStat = build.statOrder[0] || "might";
        const statLabel = topStat.charAt(0).toUpperCase() + topStat.slice(1);
        return {
          kind: "guild_stat",
          targetNpcId: "npc_guild_stats",
          targetLabel: "Master-at-Arms Varek",
          bubbleWalk: `Varek! Put me through ${statLabel} drills!`,
          bubbleWork: `Sparring hard to push my ${statLabel} higher!`,
          npcReply: "Again! No slouching on the pivot!",
          bubbleDone: `+1 ${statLabel}!`,
          execute() {
            if ((comp.gold || 0) < GUILD_STAT_COST_COMP) return { ok: false };
            comp.gold -= GUILD_STAT_COST_COMP;
            comp.baseStats[topStat] = (comp.baseStats[topStat] || 3) + 1;
            comp.guildStatDrills = (comp.guildStatDrills || 0) + 1;
            const cd = getCompanionDerived(comp, itemsDb);
            comp.hp = Math.min(cd.maxHp, comp.hp + 2);
            recordCompanionActivity(comp, `Trained +1 ${statLabel} at Guildhall (-${GUILD_STAT_COST_COMP} GP)`);
            ctx?.sfx?.("coin");
            ctx?.toast?.(`⚔️ ${comp.name} trained +1 ${statLabel} at the Guildhall!`, "gold");
            ctx?.addLog?.(`⚔️ ${comp.name} completed Varek's ${statLabel} drill (-${GUILD_STAT_COST_COMP} GP, +1 ${statLabel}).`, "gold");
            return { ok: true, bubble: `Stronger already! (+1 ${statLabel})` };
          }
        };
      }
      return null;
    }

    // 5. TEMPLE
    if (locationId === "temple") {
      const cd = getCompanionDerived(comp, itemsDb);
      if ((comp.downed || comp.hp < cd.maxHp) && (comp.gold || 0) >= TEMPLE_HEAL_COST_COMP) {
        return {
          kind: "temple_heal",
          targetNpcId: "npc_cleric",
          targetLabel: "High Cleric Aurelia",
          bubbleWalk: "Need the Dawn's mending before our next march...",
          bubbleWork: "Kneeling beside the Dawn brazier...",
          npcReply: `May the Dawn light mend your spirit, ${firstName}.`,
          bubbleDone: "Good as new!",
          execute() {
            if ((comp.gold || 0) < TEMPLE_HEAL_COST_COMP) return { ok: false };
            comp.gold -= TEMPLE_HEAL_COST_COMP;
            const dNow = getCompanionDerived(comp, itemsDb);
            comp.hp = dNow.maxHp;
            comp.mp = dNow.maxMp;
            comp.downed = false;
            recordCompanionActivity(comp, `Healed at Temple of the Dawn (-${TEMPLE_HEAL_COST_COMP} GP)`);
            ctx?.sfx?.("heal");
            ctx?.toast?.(`☀️ ${comp.name} received Temple healing (-${TEMPLE_HEAL_COST_COMP} GP).`, "good");
            ctx?.addLog?.(`☀️ ${comp.name} paid ${TEMPLE_HEAL_COST_COMP} GP at the Temple to restore full HP/MP.`, "info");
            return { ok: true, bubble: "Restored by the Dawn!" };
          }
        };
      }
      return null;
    }

    return null;
  }

  function pickCompanionChatExchange(comp, locationId, target, st) {
    const firstName = comp ? comp.name.split(" ")[0] : "Companion";
    const build = resolveCompanionBuild(comp);
    const tName = target?.name || "";
    const tShort = tName.split(" ")[0];
    const tKind = target?.kind || "npc";
    const gold = comp?.gold || 0;

    if (tKind === "companion" && tShort) {
      return pickRandom([
        { line: `How's the purse looking, ${tShort}?`, reply: gold > 120 ? "Heavy enough to browse Borin's racks!" : "Always room for another contract." },
        { line: `My ${build.name} training is paying off.`, reply: `Glad to have you at my flank, ${firstName}!` },
        { line: "Think our captain's packing enough healing draughts?", reply: "Check the Shared Pouch before we hit the road!" },
        { line: "After this, first round at the Rusty Flagon's on me!", reply: "Hah! Holding you to that!" }
      ]);
    }

    if (locationId === "tavern") {
      if (target?.id === "npc_innkeeper") {
        return pickRandom([
          { line: "Bram! Pour a flagon of your darkest stout!", reply: `Coming right up, ${firstName}! Drink hearty.` },
          { line: "Any warm stew left in the kettle, Bram?", reply: "Simmering since dawn — pull up a stool!" },
          { line: "Keeping a room warm for our company tonight?", reply: "Fresh straw & bolted shutters, just say when." }
        ]);
      }
      if (target?.id === "npc_tavern_bard") {
        return pickRandom([
          { line: "Play something bold for the Margreve road, Lyra!", reply: "♪ For steel and banner, raise the song! ♪" },
          { line: "Have you heard any new ballads from Zobeck?", reply: "Aye — one of frost giants and sunken bells!" }
        ]);
      }
      return pickRandom([
        { line: `What's the word on the road, ${tShort || "friend"}?`, reply: "Wolves near the Creek — watch your flanks!" },
        { line: "Good fire tonight, isn't it?", reply: `Beats sleeping under Saltfang sleet, ${firstName}!` },
        { line: "Seen any trouble out by the Old Abbey?", reply: "Strange lights past midnight. Keep steel handy." },
        { line: "Cheers to surviving another quest!", reply: "Cheers, traveler! To gold and dry boots!" }
      ]);
    }

    if (locationId === "market") {
      if (target?.id === "npc_borin") {
        return pickRandom([
          { line: "Just admiring the edge on those blades, Borin.", reply: `Oakhaven tempered! Come back with ${firstName}'s gold when ready!` },
          { line: "Got anything heavier coming off the anvil?", reply: "Next caravan brings dwarven mail — check back soon!" }
        ]);
      }
      if (target?.id === "npc_miri") {
        return pickRandom([
          { line: "Smells like crushed sage and sun-petal today, Miri!", reply: "Fresh from Thornwood glades — best tonics in town!" },
          { line: "Just checking potion prices for the next delve.", reply: "Never skimp on healing vials, traveler!" }
        ]);
      }
      if (target?.id === "npc_orin") {
        return pickRandom([
          { line: "That ruby charm nearly buzzed at my belt!", reply: "Keen arcane senses! Careful what you touch." },
          { line: "Any scrolls for a growing build?", reply: "My curio shelf rotates often — browse anytime!" }
        ]);
      }
      return pickRandom([
        { line: "Fine weather for browsing the stalls today.", reply: `Aye, ${firstName}! Heard fresh wares just arrived.` },
        { line: `Keeping busy, ${tShort || "neighbor"}?`, reply: "Haggling for spices before noon!" },
        { line: `Saving up ${gold} GP toward my next upgrade.`, reply: "Smart coin wins long roads!" }
      ]);
    }

    if (locationId === "forge") {
      return pickRandom([
        { line: "Love the heat of the forge — smells like progress!", reply: "Unlock spare ore in the Vault if you want us smithing!" },
        { line: "Can feel the runes humming off that workbench.", reply: "Good craft takes patience and sharp iron!" },
        { line: "Checking if there's unlocked iron to work...", reply: "Stoke the coals when the captain shares materials!" }
      ]);
    }

    if (locationId === "guild") {
      return pickRandom([
        { line: "Time to sharpen technique between contracts.", reply: "Discipline keeps adventurers breathing!" },
        { line: `Drilling for my ${build.name} form!`, reply: "Looking crisp on the footwork!" }
      ]);
    }

    if (locationId === "stash") {
      return pickRandom([
        { line: "Keeping an eye on the captain's vault ledgers.", reply: "Everything's locked tight unless marked for Party!" },
        { line: "Hope we unlock a spare schematic soon!", reply: "All seals intact down here." }
      ]);
    }

    if (locationId === "temple") {
      return pickRandom([
        { line: "Taking a quiet moment by the Dawn brazier.", reply: "May the Dawn steady your step." },
        { line: "Feels peaceful in here after the ruins.", reply: "Walk in light, traveler." }
      ]);
    }

    return pickRandom([
      { line: "Always something happening in Oakhaven!", reply: "Keep sharp out there!" },
      { line: "Ready whenever the captain leads out!", reply: "Safe travels!" }
    ]);
  }

  // ============================================================
  // WOW-STYLE NEED / GREED LOOT ROLLS & RANDOM MATERIAL SHARES
  // ============================================================
  function decideCompanionLootRoll(comp, itemId, st, itemsDb) {
    const it = itemsDb?.[itemId];
    if (!comp || !it) return "greed";
    if (EQUIP_SLOT_SET.has(it.type)) {
      const ev = evaluateEquipmentUpgrade(comp, itemId, itemsDb);
      if (ev.fitsBuild && ev.isUpgrade && ev.gain >= 1.0) return "need";
      return "greed";
    }
    if (it.type === "spell_scroll" && it.unlocksSpell) {
      return evaluateScrollFit(comp, it.unlocksSpell).fits ? "need" : "greed";
    }
    if (it.type === "ability_manual" && it.unlocksAbility) {
      return evaluateManualFit(comp, it.unlocksAbility).fits ? "need" : "greed";
    }
    if (it.type === "schematic" && it.unlocksRecipe) {
      if (!Array.isArray(st?.unlockedRecipes) || !st.unlockedRecipes.includes(it.unlocksRecipe)) {
        return "need";
      }
      return "greed";
    }
    return "greed";
  }

  function resolveNeedGreedRoll(itemId, heroChoice, st, itemsDb, ctx) {
    const it = itemsDb?.[itemId];
    if (!st || !it) return null;
    ensurePartyState(st, itemsDb);
    const living = (st.party || []).filter(c => c && !c.dead && !c.downed && (c.hp || 0) > 0);
    const heroValid = ["need", "greed", "pass"].includes(heroChoice) ? heroChoice : "greed";

    const entries = [
      { id: "hero", name: st.name || "Hero", isHero: true, comp: null, choice: heroValid },
      ...living.map(comp => ({
        id: comp.id,
        name: comp.name.split(" ")[0],
        fullName: comp.name,
        isHero: false,
        comp,
        choice: decideCompanionLootRoll(comp, itemId, st, itemsDb)
      }))
    ];

    const usedRolls = new Set();
    entries.forEach(e => {
      if (e.choice === "pass") {
        e.roll = 0;
        return;
      }
      let r = randInt(1, 100);
      let guard = 0;
      while (usedRolls.has(r) && guard < 120) {
        r = randInt(1, 100);
        guard++;
      }
      usedRolls.add(r);
      e.roll = r;
    });

    const needers = entries.filter(e => e.choice === "need");
    const greeders = entries.filter(e => e.choice === "greed");
    const contenders = needers.length > 0 ? needers : greeders;

    let winner = null;
    if (contenders.length > 0) {
      contenders.sort((a, b) => b.roll - a.roll);
      winner = contenders[0];
    }

    let actionDesc = "Nobody claimed it.";
    if (winner) {
      const choiceLbl = winner.choice === "need" ? "Need" : "Greed";
      if (winner.isHero) {
        ctx?.awardItemToHero?.(itemId);
        actionDesc = `You won (${choiceLbl} ${winner.roll})!`;
      } else {
        const comp = winner.comp;
        if (EQUIP_SLOT_SET.has(it.type)) {
          const eqRes = tryAutoEquipCompanionItem(comp, itemId, st, itemsDb, ctx);
          if (eqRes.equipped) {
            const prevName = eqRes.prevId && itemsDb[eqRes.prevId] ? itemsDb[eqRes.prevId].name : null;
            const prevDest = eqRes.prevStore?.destLabel || "personal pack";
            const prevNote = prevName ? ` (stowed ${prevName} in ${prevDest})` : "";
            recordCompanionActivity(comp, `Won (${choiceLbl}) & equipped ${it.name}${prevName ? ` (stowed ${prevName})` : ""}`);
            actionDesc = `${comp.name} won (${choiceLbl} ${winner.roll}) & equipped it${prevNote}!`;
          } else {
            const stored = storeCompanionItem(comp, itemId, 1, st, itemsDb, ctx);
            recordCompanionActivity(comp, `Won (${choiceLbl}) ${it.name} → ${stored.destLabel}`);
            actionDesc = `${comp.name} won (${choiceLbl} ${winner.roll}) → ${stored.destLabel}`;
          }
        } else if (winner.choice === "need" && it.type === "spell_scroll" && it.unlocksSpell && !comp.spells.includes(it.unlocksSpell)) {
          comp.spells.push(it.unlocksSpell);
          recordCompanionActivity(comp, `Won (Need) & learned ${it.unlocksSpell}`);
          actionDesc = `${comp.name} won (Need ${winner.roll}) & learned ${it.unlocksSpell}!`;
        } else if (winner.choice === "need" && it.type === "ability_manual" && it.unlocksAbility && !(comp.abilities || []).includes(it.unlocksAbility)) {
          if (!Array.isArray(comp.abilities)) comp.abilities = [];
          comp.abilities.push(it.unlocksAbility);
          recordCompanionActivity(comp, `Won (Need) & mastered ${it.unlocksAbility}`);
          actionDesc = `${comp.name} won (Need ${winner.roll}) & mastered ${it.unlocksAbility}!`;
        } else if (winner.choice === "need" && it.type === "schematic" && it.unlocksRecipe) {
          if (!Array.isArray(st.unlockedRecipes)) st.unlockedRecipes = [];
          if (!st.unlockedRecipes.includes(it.unlocksRecipe)) st.unlockedRecipes.push(it.unlocksRecipe);
          ctx?.persistVaultChange?.();
          recordCompanionActivity(comp, `Won (Need) & learned schematic`);
          actionDesc = `${comp.name} won (Need ${winner.roll}) & unlocked Forge schematic!`;
        } else {
          const stored = storeCompanionItem(comp, itemId, 1, st, itemsDb, ctx);
          recordCompanionActivity(comp, `Won (${choiceLbl}) ${it.name} → ${stored.destLabel}`);
          actionDesc = `${comp.name} won (${choiceLbl} ${winner.roll}) → ${stored.destLabel}`;
        }
      }
      ctx?.addLog?.(`🎲 Loot Roll [${it.name}]: ${actionDesc}`, winner.isHero ? "good" : "info");
    }

    return { itemId, item: it, winner, winningChoice: needers.length > 0 ? "need" : "greed", rolls: entries, actionDesc };
  }

  function distributeRandomPartyItem(itemId, st, itemsDb, ctx) {
    const it = itemsDb?.[itemId];
    if (!st || !it) return null;
    ensurePartyState(st, itemsDb);
    const living = (st.party || []).filter(c => c && !c.dead && !c.downed && (c.hp || 0) > 0);
    const recipients = [{ isHero: true, name: st.name || "You", comp: null }, ...living.map(c => ({ isHero: false, name: c.name, comp: c }))];
    const pick = pickRandom(recipients) || recipients[0];
    if (pick.isHero) {
      ctx?.awardItemToHero?.(itemId);
    } else if (EQUIP_SLOT_SET.has(it.type)) {
      const eqRes = tryAutoEquipCompanionItem(pick.comp, itemId, st, itemsDb, ctx);
      if (eqRes.equipped) {
        const prevName = eqRes.prevId && itemsDb[eqRes.prevId] ? itemsDb[eqRes.prevId].name : null;
        recordCompanionActivity(pick.comp, `Found & equipped ${it.name}${prevName ? ` (stowed ${prevName})` : ""}`);
      } else {
        const stored = storeCompanionItem(pick.comp, itemId, 1, st, itemsDb, ctx);
        recordCompanionActivity(pick.comp, `Looted ${it.name} → ${stored.destLabel}`);
      }
    } else {
      const stored = storeCompanionItem(pick.comp, itemId, 1, st, itemsDb, ctx);
      recordCompanionActivity(pick.comp, `Looted ${it.name} → ${stored.destLabel}`);
    }
    return { itemId, item: it, isHero: pick.isHero, winnerName: pick.name };
  }

  let activeLootQueue = [];
  let activeLootBatchResults = [];
  let activeLootOnDoneCallbacks = [];
  let activeLootRenderFn = null;

  function openPartyLootRollModal(st, itemIds, ctx, onDone) {
    const modal = document.getElementById("modal-loot-roll");
    const body = document.getElementById("loot-roll-body");
    const itemsDb = ctx?.itemsDb || global.OAKHAVEN?.items || {};
    const validIds = (itemIds || []).filter(id => id && itemsDb[id]);
    if (!validIds.length) {
      if (typeof onDone === "function") onDone([]);
      return;
    }
    if (!modal || !body) {
      const results = validIds.map(id => resolveNeedGreedRoll(id, "greed", st, itemsDb, ctx));
      ctx?.onPartyChanged?.();
      ctx?.saveSilent?.();
      if (typeof onDone === "function") onDone(results);
      return;
    }

    if (!modal.classList.contains("hidden") && activeLootQueue.length > 0 && typeof activeLootRenderFn === "function") {
      const startIdx = activeLootQueue.length;
      validIds.forEach((id, k) => {
        activeLootQueue.push({ idx: startIdx + k, itemId: id, item: itemsDb[id], resolved: null });
      });
      if (typeof onDone === "function") activeLootOnDoneCallbacks.push(onDone);
      activeLootRenderFn();
      return;
    }

    const slots = validIds.map((id, idx) => ({ idx, itemId: id, item: itemsDb[id], resolved: null }));
    activeLootQueue = slots;
    activeLootBatchResults = [];
    activeLootOnDoneCallbacks = typeof onDone === "function" ? [onDone] : [];

    const renderModal = () => {
      const remainingCount = slots.filter(s => !s.resolved).length;
      body.innerHTML = `
        <div class="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-amber-700/35">
          <div>
            <span class="text-[10px] uppercase tracking-widest text-amber-400 font-bold block">Party Spoils • Need Before Greed</span>
            <h3 class="font-display text-lg font-bold text-amber-200 leading-tight">🎲 Party Loot Roll (${slots.length} Item${slots.length === 1 ? "" : "s"})</h3>
          </div>
          ${remainingCount > 0 ? `<button id="btn-loot-greed-all" type="button" class="px-3 py-1 rounded-lg bg-amber-900/90 hover:bg-amber-800 border border-amber-500/60 text-[11px] font-bold text-amber-100">💰 Greed All (${remainingCount})</button>` : ""}
        </div>

        <div class="space-y-2.5 max-h-[58dvh] overflow-y-auto pr-1" id="loot-roll-list">
          ${slots.map(s => {
            const rBadge = ctx?.getRarityBadgeHtml ? ctx.getRarityBadgeHtml(s.item.rarity) : "";
            if (!s.resolved) {
              return `
                <div class="p-3 rounded-xl bg-stone-950/90 border border-amber-700/40 space-y-2">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <span data-loot-item="${s.itemId}" class="font-display text-sm font-bold text-amber-200">${s.item.name}</span>
                        ${rBadge}
                        <span class="text-[10px] text-amber-400/80">(${s.item.value || 10} GP)</span>
                      </div>
                      <div class="text-[11px] text-stone-400 mt-0.5">${s.item.desc || ""}</div>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    <button type="button" data-roll-slot="${s.idx}" data-roll-choice="need" class="px-3 py-1.5 rounded-lg bg-emerald-900/90 hover:bg-emerald-800 border border-emerald-500/60 text-xs font-bold text-emerald-100">🎲 Need</button>
                    <button type="button" data-roll-slot="${s.idx}" data-roll-choice="greed" class="px-3 py-1.5 rounded-lg bg-amber-900/90 hover:bg-amber-800 border border-amber-500/60 text-xs font-bold text-amber-100">💰 Greed</button>
                    <button type="button" data-roll-slot="${s.idx}" data-roll-choice="pass" class="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-xs text-stone-300">✖ Pass</button>
                  </div>
                </div>
              `;
            }
            const res = s.resolved;
            return `
              <div class="p-3 rounded-xl border space-y-1.5 ${res.winner?.isHero ? "bg-emerald-950/30 border-emerald-500/60" : "bg-stone-950/85 border-stone-700"}">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <div class="flex items-center gap-1.5">
                    <span data-loot-item="${s.itemId}" class="font-display text-sm font-bold text-amber-200 cursor-pointer">${s.item.name}</span>
                    ${rBadge}
                  </div>
                  <span class="text-[11px] font-bold ${res.winner?.isHero ? "text-emerald-300" : "text-sky-300"}">${res.actionDesc}</span>
                </div>
                <div class="flex flex-wrap gap-1.5 text-[10px]">
                  ${res.rolls.map(r => {
                    const isWin = res.winner && res.winner.id === r.id;
                    const chLbl = r.choice === "need" ? "🎲 Need" : (r.choice === "greed" ? "💰 Greed" : "✖ Pass");
                    return `<span class="px-2 py-0.5 rounded border ${
                      isWin ? "bg-amber-950/90 border-amber-400 text-amber-200 font-bold" : "bg-stone-900 border-stone-800 text-stone-400"
                    }">${r.name}: ${chLbl}${r.choice !== "pass" ? ` (${r.roll})` : ""}${isWin ? " ★" : ""}</span>`;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="flex justify-end pt-2 border-t border-amber-700/30">
          <button id="btn-loot-done" type="button" ${remainingCount > 0 ? "disabled" : ""} class="px-5 py-2 rounded-xl text-xs font-display uppercase font-bold ${
            remainingCount === 0 ? "btn-gold shadow" : "bg-stone-800 text-stone-500 border border-stone-700 cursor-not-allowed"
          }">${remainingCount === 0 ? "Collect & Continue" : `Roll Remaining (${remainingCount})`}</button>
        </div>
      `;

      body.querySelectorAll("[data-loot-item]").forEach(el => {
        ctx?.bindItemTooltip?.(el, el.dataset.lootItem, { slotLabel: "Party Spoils" });
      });

      const greedAllBtn = body.querySelector("#btn-loot-greed-all");
      if (greedAllBtn) {
        greedAllBtn.onclick = () => {
          slots.forEach(s => {
            if (!s.resolved) {
              s.resolved = resolveNeedGreedRoll(s.itemId, "greed", st, itemsDb, ctx);
              activeLootBatchResults.push(s.resolved);
            }
          });
          ctx?.sfx?.("dice");
          ctx?.onPartyChanged?.();
          ctx?.saveSilent?.();
          renderModal();
        };
      }

      body.querySelectorAll("[data-roll-slot]").forEach(btn => {
        btn.onclick = () => {
          const idx = parseInt(btn.dataset.rollSlot, 10);
          const choice = btn.dataset.rollChoice;
          const slot = slots[idx];
          if (!slot || slot.resolved) return;
          slot.resolved = resolveNeedGreedRoll(slot.itemId, choice, st, itemsDb, ctx);
          activeLootBatchResults.push(slot.resolved);
          ctx?.sfx?.("dice");
          ctx?.onPartyChanged?.();
          ctx?.saveSilent?.();
          renderModal();
        };
      });

      body.querySelector("#btn-loot-done").onclick = () => {
        modal.classList.add("hidden");
        ctx?.hideItemTooltip?.(true);
        const batch = activeLootBatchResults.splice(0);
        const cbs = activeLootOnDoneCallbacks.splice(0);
        activeLootQueue = [];
        activeLootRenderFn = null;
        ctx?.onPartyChanged?.();
        ctx?.saveSilent?.();
        cbs.forEach(cb => cb(batch));
      };
    };

    activeLootRenderFn = renderModal;
    renderModal();
    modal.classList.remove("hidden");
  }

  // ============================================================
  // COMPANION DEATH, HARDCORE PERMADEATH & TEMPLE RESURRECTION
  // ============================================================
  function getCompanionResurrectCost(comp) {
    const lvl = clamp(parseInt(comp?.level, 10) || 1, 1, 20);
    return Math.max(50, lvl * 75);
  }

  function handleCompanionDeath(st, compId, cause = "Slain in battle", ctx = null) {
    if (!st || !compId) return null;
    ensurePartyState(st, ctx?.itemsDb);
    const idx = (st.party || []).findIndex(c => c && c.id === compId);
    if (idx === -1) return null;
    const comp = st.party[idx];
    st.party.splice(idx, 1);
    comp.hp = 0;
    comp.mp = 0;
    comp.downed = true;
    comp.dead = true;
    comp.deathCause = cause;

    if (st.hardcore) {
      if (!Array.isArray(st.fallenMemorial)) st.fallenMemorial = [];
      st.fallenMemorial.unshift({
        id: comp.id,
        name: comp.name,
        level: comp.level,
        className: comp.className,
        raceName: comp.raceName,
        cause,
        fallenAt: new Date().toLocaleDateString()
      });
      ctx?.sfx?.("death");
      ctx?.toast?.(`💀 [HARDCORE] ${comp.name} died (${cause}) and is gone forever!`, "bad");
      ctx?.addLog?.(`💀 [HARDCORE] ${comp.name} (Lv.${comp.level} ${comp.className}) perished permanently (${cause})!`, "bad");
    } else {
      if (!Array.isArray(st.deadParty)) st.deadParty = [];
      st.deadParty.push(comp);
      const resCost = getCompanionResurrectCost(comp);
      ctx?.sfx?.("death");
      ctx?.toast?.(`💀 ${comp.name} died! Visit the Temple of the Dawn (${resCost} GP) to resurrect them.`, "bad");
      ctx?.addLog?.(`💀 ${comp.name} (Lv.${comp.level} ${comp.className}) died (${cause}). Resurrect at Temple for ${resCost} GP.`, "bad");
    }
    ctx?.onPartyChanged?.();
    return comp;
  }

  function resurrectDeadCompanion(st, compId, ctx) {
    if (!st) return { ok: false, msg: "No active hero." };
    ensurePartyState(st, ctx?.itemsDb);
    if (st.hardcore) return { ok: false, msg: "Hardcore companions cannot be resurrected!" };
    const idx = (st.deadParty || []).findIndex(c => c && c.id === compId);
    if (idx === -1) return { ok: false, msg: "Fallen companion not found." };
    if ((st.party || []).length >= MAX_COMPANIONS) {
      return { ok: false, msg: `Your active party is full (${MAX_COMPANIONS}/${MAX_COMPANIONS}). Dismiss someone first.` };
    }
    const comp = st.deadParty[idx];
    const cost = getCompanionResurrectCost(comp);
    const townGold = ctx?.getTownGold ? ctx.getTownGold() : (st.gold || 0);
    if (townGold < cost) return { ok: false, msg: `Need ${cost} GP to resurrect ${comp.name}.` };

    ctx?.spendGold?.(cost);
    st.deadParty.splice(idx, 1);
    comp.dead = false;
    comp.downed = false;
    const d = getCompanionDerived(comp, ctx?.itemsDb || global.OAKHAVEN?.items || {});
    comp.hp = d.maxHp;
    comp.mp = d.maxMp;
    recordCompanionActivity(comp, `Resurrected at Temple (-${cost} GP)`);
    st.party.push(comp);
    ctx?.sfx?.("heal");
    ctx?.toast?.(`☀️ ${comp.name} has been resurrected at the Temple of the Dawn (-${cost} GP)!`, "gold");
    ctx?.addLog?.(`☀️ Resurrected ${comp.name} (Lv.${comp.level} ${comp.className}) at the Temple for ${cost} GP.`, "gold");
    ctx?.onPartyChanged?.();
    return { ok: true, comp, cost };
  }

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.Party = {
    MAX_COMPANIONS,
    SHARED_POUCH_SLOTS,
    COMPANION_INV_SLOTS,
    UPKEEP_PER_COMPANION,
    BRAM_TIP_COST,
    SKILL_CHECKS_PER_TRIP,
    STANCE_OPTIONS,
    CASTER_CLASSES,
    RANGED_CLASSES,
    HEALER_CLASSES,
    COMPANION_BUILDS,
    PERSONALITY_TRAITS,
    ensurePartyState,
    isCompanionAvailable,
    isCompanionAway,
    getActorRoles,
    computeCompanySynergies,
    collectCompanionCourierDonations,
    normalizeCompanion,
    resolveCompanionBuild,
    evaluateScrollFit,
    evaluateManualFit,
    recordCompanionActivity,
    getCompanionTokenPaths,
    getCompanionPassiveTotals,
    getCompanionDerived,
    getCompanionWeaponProfile,
    doesEquipmentFitCompanionBuild,
    scoreEquipmentItem,
    evaluateEquipmentUpgrade,
    buildRandomAdventurer,
    rollTavernAdventurers,
    awardPartyXp,
    awardPartyGold,
    splitPartyGold,
    canPlaceInSharedPouch,
    addToSharedPouch,
    addToCompanionInventory,
    storeCompanionItem,
    tryAutoEquipCompanionItem,
    autoEquipCompanionInventory,
    consumeOneFromArray,
    autoUpgradeFromSharedPouch,
    autoUseSharedPouchInCombat,
    giveItemToCompanion,
    bindLongPressDrag,
    collectActorEffects,
    renderPartyHudBar,
    openCompanionSheet,
    openRecruitInspectModal,
    settlePartyUpkeep,
    openPartyUpkeepModal,
    getCompanionWishlistSummary,
    planCompanionBuildingErrand,
    pickCompanionChatExchange,
    decideCompanionLootRoll,
    resolveNeedGreedRoll,
    distributeRandomPartyItem,
    openPartyLootRollModal,
    getCompanionResurrectCost,
    handleCompanionDeath,
    resurrectDeadCompanion
  };
})(window);
