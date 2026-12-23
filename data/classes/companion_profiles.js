/* Recruit generation and class-specific companion builds. */
(function(g){"use strict";const O=g.OAKHAVEN ||= {};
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


O.CompanionProfiles={CLASS_STAT_PROFILE,CASTER_CLASSES,RANGED_CLASSES,HEALER_CLASSES,FIRST_NAMES,EPITHETS,GENERIC_BARKS,RECRUIT_BARKS,PERSONALITY_TRAITS,COMPANION_BUILDS};
})(window);
