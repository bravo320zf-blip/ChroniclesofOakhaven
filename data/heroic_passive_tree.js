/* ============================================================
   CHRONICLES OF OAKHAVEN — HARDCORE HEROIC PASSIVE SKILL TREE
   121-node Path-of-Exile-inspired constellation passive tree.
   Total Heroic Souls are shared across all Hardcore heroes;
   each Hardcore hero allocates & saves their own independent tree.
   ============================================================ */
(function (global) {
  "use strict";

  const WING_META = {
    origin:  { id: "origin",  name: "Soul Nexus",        color: "#fbbf24", glow: "rgba(251,191,36,0.45)",  label: "Origin" },
    might:   { id: "might",   name: "Crimson Juggernaut", color: "#ef4444", glow: "rgba(239,68,68,0.45)",   label: "Might • Armor • War" },
    shadow:  { id: "shadow",  name: "Emerald Shadow",     color: "#10b981", glow: "rgba(16,185,129,0.45)",  label: "Agility • Crit • Leech" },
    arcana:  { id: "arcana",  name: "Sapphire Arcana",    color: "#38bdf8", glow: "rgba(56,189,248,0.45)",  label: "Arcana • Spells • Mana" },
    dawn:    { id: "dawn",    name: "Golden Dawn",        color: "#f59e0b", glow: "rgba(245,158,11,0.45)",  label: "Spirit • Ward • Faith" },
    fortune: { id: "fortune", name: "Amber Fortune",      color: "#f97316", glow: "rgba(249,115,22,0.45)",  label: "Luck • Fire • Plunder" },
    occult:  { id: "occult",  name: "Violet Occult",      color: "#a855f7", glow: "rgba(168,85,247,0.45)",  label: "Summons • Hex • Wards" }
  };

  function polar(radius, deg) {
    const rad = (deg * Math.PI) / 180;
    return { x: Math.round(radius * Math.cos(rad)), y: Math.round(radius * Math.sin(rad)) };
  }

  // Wing specifications: 20 nodes each (14 small, 4 notable, 2 keystone) + 1 Origin = 121 nodes.
  const WING_SPECS = [
    {
      id: "might",
      baseAngle: -90,
      nodes: {
        root:         { name: "Path of Iron",         tier: "small",    icon: "⚔️", stats: { statBonuses: { might: 1 } } },
        stem:         { name: "Bloodied Grit",        tier: "small",    icon: "❤️", stats: { bonusHp: 4 } },
        fork_l:       { name: "Bulwark Training",     tier: "small",    icon: "🛡️", stats: { bonusAc: 1 } },
        fork_r:       { name: "Brutal Edge",          tier: "small",    icon: "🗡️", stats: { bonusAtk: 1 } },
        core_notable: { name: "Juggernaut's Heart",   tier: "notable",  icon: "🏔️", stats: { statBonuses: { might: 2 }, bonusHp: 8, dmgReduce: 1 } },
        lw_1:         { name: "Tempered Plates",      tier: "small",    icon: "🛡️", stats: { bonusHp: 4, bonusAc: 1 } },
        lw_2:         { name: "Spiked Pauldrons",     tier: "small",    icon: "🌵", stats: { thornsDmg: 2 } },
        lw_3:         { name: "Stone Stance",         tier: "small",    icon: "🪨", stats: { dmgReduce: 1 } },
        lw_notable:   { name: "Bastion of Oak",       tier: "notable",  icon: "🏰", stats: { bonusAc: 2, bonusHp: 8, thornsDmg: 2 } },
        rw_1:         { name: "Heavy Cleaver",        tier: "small",    icon: "🪓", stats: { bonusAtk: 1, statBonuses: { might: 1 } } },
        rw_2:         { name: "Giantslayer Grip",     tier: "small",    icon: "🐉", stats: { bossDmgBonus: 2 } },
        rw_3:         { name: "Athletics Drill",      tier: "small",    icon: "🏃", stats: { skillBonus: { Athletics: 2 }, bonusHp: 3 } },
        rw_notable:   { name: "Warlord's Might",      tier: "notable",  icon: "👑", stats: { statBonuses: { might: 2 }, bonusAtk: 2, bossDmgBonus: 3 } },
        mid_1:        { name: "Ironblood Sinew",      tier: "small",    icon: "💪", stats: { bonusHp: 6 } },
        mid_notable:  { name: "Colossus Vigor",       tier: "notable",  icon: "🗿", stats: { bonusHp: 12, dmgReduce: 1, statBonuses: { might: 1 } } },
        outer_l:      { name: "Unrelenting Guard",    tier: "small",    icon: "🛡️", stats: { bonusAc: 1, thornsDmg: 2 } },
        outer_r:      { name: "Executioner's Poise",  tier: "small",    icon: "⚔️", stats: { bonusAtk: 1, bossDmgBonus: 2 } },
        bridge:       { name: "Gladiator Stride",     tier: "small",    icon: "🥾", stats: { statBonuses: { might: 1, agility: 1 } } },
        ks_a: {
          name: "Iron Reflexes", tier: "keystone", icon: "🏯", keystoneId: "ks_iron_reflexes",
          stats: {},
          upside: "+4 AC & +2 Flat Damage Reduction from fortified stance.",
          downside: "Agility no longer adds AC (⌊Agility/2⌋ & Evade AC bonuses removed)."
        },
        ks_b: {
          name: "Resolute Technique", tier: "keystone", icon: "⚖️", keystoneId: "ks_resolute_technique",
          stats: {},
          upside: "Weapon attacks never miss & gain +2 Attack Bonus.",
          downside: "Your weapon strikes can never deal Critical Hits."
        }
      }
    },
    {
      id: "shadow",
      baseAngle: -30,
      nodes: {
        root:         { name: "Path of Wind",         tier: "small",    icon: "🍃", stats: { statBonuses: { agility: 1 } } },
        stem:         { name: "Quickstep",            tier: "small",    icon: "💨", stats: { bonusSpeedFt: 5 } },
        fork_l:       { name: "Keen Eye",             tier: "small",    icon: "👁️", stats: { bonusAtk: 1 } },
        fork_r:       { name: "Vampiric Nick",        tier: "small",    icon: "🩸", stats: { lifesteal: 1 } },
        core_notable: { name: "Shadowdancer",         tier: "notable",  icon: "🥷", stats: { statBonuses: { agility: 2 }, bonusSpeedFt: 5, bonusAc: 1 } },
        lw_1:         { name: "Silent Footfalls",     tier: "small",    icon: "🐾", stats: { skillBonus: { Stealth: 2 } } },
        lw_2:         { name: "Fleet Reflex",         tier: "small",    icon: "⚡", stats: { bonusAc: 1, bonusSpeedFt: 5 } },
        lw_3:         { name: "Razor Precision",      tier: "small",    icon: "🎯", stats: { critRange: 11 } },
        lw_notable:   { name: "Phantom Stride",       tier: "notable",  icon: "👻", stats: { bonusAc: 2, bonusSpeedFt: 10, skillBonus: { Perception: 2 } } },
        rw_1:         { name: "Bloodletter's Craft",  tier: "small",    icon: "🗡️", stats: { lifesteal: 2 } },
        rw_2:         { name: "Heartseeker Aim",      tier: "small",    icon: "🏹", stats: { bonusAtk: 1, critRange: 11 } },
        rw_3:         { name: "Vital Siphon",         tier: "small",    icon: "🩸", stats: { bonusHp: 4, lifesteal: 1 } },
        rw_notable:   { name: "Nightstalker's Fang",  tier: "notable",  icon: "🦇", stats: { lifesteal: 3, bonusAtk: 2, statBonuses: { agility: 1 } } },
        mid_1:        { name: "Gale Balance",         tier: "small",    icon: "🌬️", stats: { statBonuses: { agility: 1 }, bonusHp: 3 } },
        mid_notable:  { name: "Assassin's Mark",      tier: "notable",  icon: "🔱", stats: { critRange: 10, bonusAtk: 1, statBonuses: { agility: 2 } } },
        outer_l:      { name: "Mirage Veil",          tier: "small",    icon: "🌫️", stats: { bonusAc: 1, bonusSpeedFt: 5 } },
        outer_r:      { name: "Crimson Vein",         tier: "small",    icon: "🩸", stats: { lifesteal: 2, bonusHp: 4 } },
        bridge:       { name: "Spellblade Tempo",     tier: "small",    icon: "✨", stats: { statBonuses: { agility: 1, arcana: 1 } } },
        ks_a: {
          name: "Ghost Dance", tier: "keystone", icon: "🌒", keystoneId: "ks_ghost_dance",
          stats: {},
          upside: "Begin every combat with Evade (2t), +10 ft Speed, & Crit 10+.",
          downside: "Flat Damage Reduction becomes 0 & you suffer -2 Base AC."
        },
        ks_b: {
          name: "Crimson Hunger", tier: "keystone", icon: "🧛", keystoneId: "ks_crimson_hunger",
          stats: {},
          upside: "+4 Lifesteal on weapon hits & 25% of spell damage leeched as HP.",
          downside: "Healing Potions and food heal 50% less HP in battle."
        }
      }
    },
    {
      id: "arcana",
      baseAngle: 30,
      nodes: {
        root:         { name: "Path of Aether",       tier: "small",    icon: "🔮", stats: { statBonuses: { arcana: 1 } } },
        stem:         { name: "Deep Reservoir",       tier: "small",    icon: "💧", stats: { bonusMp: 3 } },
        fork_l:       { name: "Runic Focus",          tier: "small",    icon: "🪄", stats: { spellDmgBonus: 1 } },
        fork_r:       { name: "Mana Conduit",         tier: "small",    icon: "🔷", stats: { mpRegen: 1 } },
        core_notable: { name: "Archmage Insight",     tier: "notable",  icon: "📘", stats: { statBonuses: { arcana: 2 }, spellDmgBonus: 2, bonusMp: 4 } },
        lw_1:         { name: "Searing Glyphs",       tier: "small",    icon: "✨", stats: { spellDmgBonus: 1, bonusMp: 2 } },
        lw_2:         { name: "Sanguine Ink",         tier: "small",    icon: "❤️", stats: { bonusHp: 5 } },
        lw_3:         { name: "Ruinous Chant",        tier: "small",    icon: "💥", stats: { spellDmgBonus: 2 } },
        lw_notable:   { name: "Cataclysmic Weave",    tier: "notable",  icon: "☄️", stats: { spellDmgBonus: 3, bossDmgBonus: 2, bonusHp: 4 } },
        rw_1:         { name: "Thrifty Casting",      tier: "small",    icon: "🪙", stats: { bonusMp: 4 } },
        rw_2:         { name: "Astral Clarity",       tier: "small",    icon: "🌌", stats: { mpRegen: 1, statBonuses: { arcana: 1 } } },
        rw_3:         { name: "Scholar of Lore",      tier: "small",    icon: "📜", stats: { skillBonus: { Lore: 2 }, bonusMp: 2 } },
        rw_notable:   { name: "Font of Eternity",     tier: "notable",  icon: "⛲", stats: { bonusMp: 8, mpRegen: 1, spellCostReduce: 1 } },
        mid_1:        { name: "Leyline Tap",          tier: "small",    icon: "💠", stats: { statBonuses: { arcana: 1 }, spellDmgBonus: 1 } },
        mid_notable:  { name: "Spellweaver Crown",    tier: "notable",  icon: "👑", stats: { statBonuses: { arcana: 2 }, spellDmgBonus: 2, spellCostReduce: 1 } },
        outer_l:      { name: "Scarlet Channeling",   tier: "small",    icon: "🩸", stats: { bonusHp: 6, spellDmgBonus: 1 } },
        outer_r:      { name: "Aether Shielding",     tier: "small",    icon: "🔷", stats: { bonusMp: 5, bonusAc: 1 } },
        bridge:       { name: "Theurgist Bridge",     tier: "small",    icon: "🕯️", stats: { statBonuses: { arcana: 1, spirit: 1 } } },
        ks_a: {
          name: "Blood Magic", tier: "keystone", icon: "🩸", keystoneId: "ks_blood_magic",
          stats: {},
          upside: "Spells cost HP instead of MP (1.5× MP cost), +20 Max HP & +2 Spell Dmg.",
          downside: "Maximum MP is permanently reduced to 0."
        },
        ks_b: {
          name: "Mind Over Matter", tier: "keystone", icon: "🧠", keystoneId: "ks_mind_over_matter",
          stats: {},
          upside: "30% of incoming combat damage is absorbed by MP before HP, +8 Max MP & +1 MP/turn.",
          downside: "-6 Maximum HP."
        }
      }
    },
    {
      id: "dawn",
      baseAngle: 90,
      nodes: {
        root:         { name: "Path of Light",        tier: "small",    icon: "☀️", stats: { statBonuses: { spirit: 1 } } },
        stem:         { name: "Sanctified Mend",      tier: "small",    icon: "💚", stats: { healBonus: 1 } },
        fork_l:       { name: "Aegis Prayer",         tier: "small",    icon: "🛡️", stats: { bonusAc: 1 } },
        fork_r:       { name: "Sunfire Ward",         tier: "small",    icon: "✝️", stats: { undeadDmgBonus: 2 } },
        core_notable: { name: "Dawnbringer Vow",      tier: "notable",  icon: "🌅", stats: { statBonuses: { spirit: 2 }, healBonus: 3, bonusAc: 1 } },
        lw_1:         { name: "Martyr's Patience",    tier: "small",    icon: "🕊️", stats: { bonusHp: 5, dmgReduce: 1 } },
        lw_2:         { name: "Enduring Grace",       tier: "small",    icon: "❤️", stats: { hpRegen: 1 } },
        lw_3:         { name: "Templar Bulwark",      tier: "small",    icon: "🛡️", stats: { bonusAc: 1, bonusHp: 4 } },
        lw_notable:   { name: "Immortal Bastion",     tier: "notable",  icon: "🏛️", stats: { bonusHp: 10, hpRegen: 2, dmgReduce: 1 } },
        rw_1:         { name: "Radiant Litany",       tier: "small",    icon: "📿", stats: { undeadDmgBonus: 3 } },
        rw_2:         { name: "Shepherd's Voice",     tier: "small",    icon: "🗣️", stats: { skillBonus: { Persuasion: 2 }, healBonus: 1 } },
        rw_3:         { name: "Sacred Chalice",       tier: "small",    icon: "🏆", stats: { healBonus: 2, bonusMp: 2 } },
        rw_notable:   { name: "High Cleric's Seal",   tier: "notable",  icon: "🌟", stats: { healBonus: 4, undeadDmgBonus: 4, mpRegen: 1 } },
        mid_1:        { name: "Devoted Soul",         tier: "small",    icon: "✨", stats: { statBonuses: { spirit: 1 }, hpRegen: 1 } },
        mid_notable:  { name: "Beacon of Oakhaven",   tier: "notable",  icon: "🔆", stats: { statBonuses: { spirit: 2 }, bonusHp: 8, healBonus: 3 } },
        outer_l:      { name: "Last Stand Pledge",    tier: "small",    icon: "🛡️", stats: { bonusHp: 6, bonusAc: 1 } },
        outer_r:      { name: "Pious Discipline",     tier: "small",    icon: "☀️", stats: { mpRegen: 1, healBonus: 2 } },
        bridge:       { name: "Pilgrim's Boon",       tier: "small",    icon: "🍀", stats: { statBonuses: { spirit: 1, luck: 1 } } },
        ks_a: {
          name: "Unbroken Vow", tier: "keystone", icon: "🪽", keystoneId: "ks_unbroken_vow",
          stats: {},
          upside: "Once per combat, survive a lethal blow at 20% Max HP (min 6) & gain Shield (2t).",
          downside: "-1 Attack Bonus & -1 Spell Damage."
        },
        ks_b: {
          name: "Zealot's Oath", tier: "keystone", icon: "🕯️", keystoneId: "ks_zealots_oath",
          stats: {},
          upside: "+2 MP/turn in combat, +3 Heal Bonus & +3 Undead Damage.",
          downside: "All Lifesteal is disabled (0 HP drained on hit)."
        }
      }
    },
    {
      id: "fortune",
      baseAngle: 150,
      nodes: {
        root:         { name: "Path of Fortune",      tier: "small",    icon: "🍀", stats: { statBonuses: { luck: 1 } } },
        stem:         { name: "Gilded Coin",          tier: "small",    icon: "🪙", stats: { goldFindPct: 6 } },
        fork_l:       { name: "Powder Kegs",          tier: "small",    icon: "💣", stats: { bombDmgBonus: 2 } },
        fork_r:       { name: "Quick Wit",            tier: "small",    icon: "⭐", stats: { xpFindPct: 5 } },
        core_notable: { name: "Fortune's Favored",    tier: "notable",  icon: "🎰", stats: { statBonuses: { luck: 2 }, goldFindPct: 12, xpFindPct: 8 } },
        lw_1:         { name: "Blast Alchemist",      tier: "small",    icon: "🔥", stats: { bombDmgBonus: 3 } },
        lw_2:         { name: "Tinkerer's Spark",     tier: "small",    icon: "⚙️", stats: { skillBonus: { Tinkering: 2 }, bombDmgBonus: 1 } },
        lw_3:         { name: "Cinder Mastery",       tier: "small",    icon: "🌋", stats: { bossDmgBonus: 2, spellDmgBonus: 1 } },
        lw_notable:   { name: "Pyromancer's Cache",   tier: "notable",  icon: "🧨", stats: { bombDmgBonus: 5, spellDmgBonus: 2, bossDmgBonus: 2 } },
        rw_1:         { name: "Vault Breaker",        tier: "small",    icon: "🗝️", stats: { skillBonus: { Lockpicking: 2 }, goldFindPct: 6 } },
        rw_2:         { name: "Loaded Dice",          tier: "small",    icon: "🎲", stats: { statBonuses: { luck: 1 }, critRange: 11 } },
        rw_3:         { name: "Veteran Savant",       tier: "small",    icon: "📖", stats: { xpFindPct: 6, goldFindPct: 5 } },
        rw_notable:   { name: "Grand Jackpot",        tier: "notable",  icon: "💎", stats: { statBonuses: { luck: 2 }, goldFindPct: 15, xpFindPct: 10 } },
        mid_1:        { name: "Serendipity",          tier: "small",    icon: "🌠", stats: { statBonuses: { luck: 1 }, xpFindPct: 5 } },
        mid_notable:  { name: "Trickster's Crown",    tier: "notable",  icon: "🃏", stats: { statBonuses: { luck: 2 }, critRange: 10, goldFindPct: 10 } },
        outer_l:      { name: "Emberbrand",           tier: "small",    icon: "🔥", stats: { bonusAtk: 1, spellDmgBonus: 1 } },
        outer_r:      { name: "Wager's Edge",         tier: "small",    icon: "🎲", stats: { statBonuses: { luck: 1 }, critRange: 11 } },
        bridge:       { name: "Nomad's Instinct",     tier: "small",    icon: "🧭", stats: { statBonuses: { luck: 1, spirit: 1 } } },
        ks_a: {
          name: "Avatar of Fire", tier: "keystone", icon: "🔥", keystoneId: "ks_avatar_of_fire",
          stats: {},
          upside: "Weapon hits & damaging spells deal +4 Fire dmg & ignite foes (3 dmg/t, 2t); +3 Boss Dmg.",
          downside: "All spells cost +1 extra MP (or +1 HP with Blood Magic)."
        },
        ks_b: {
          name: "Fateweaver's Gambit", tier: "keystone", icon: "🎲", keystoneId: "ks_fateweaver",
          stats: {},
          upside: "+3 Luck, +20% Gold, +15% XP & Critical Hits restore +1 Current Luck.",
          downside: "-8 Maximum HP."
        }
      }
    },
    {
      id: "occult",
      baseAngle: 210,
      nodes: {
        root:         { name: "Path of Spirits",      tier: "small",    icon: "🕯️", stats: { statBonuses: { arcana: 1 } } },
        stem:         { name: "Totem Binding",        tier: "small",    icon: "🐺", stats: { summonHpBonus: 4 } },
        fork_l:       { name: "Pack Fury",            tier: "small",    icon: "🐾", stats: { summonDmgBonus: 1 } },
        fork_r:       { name: "Hexcraft Ward",        tier: "small",    icon: "🟣", stats: { bonusAc: 1 } },
        core_notable: { name: "Spiritspeaker",        tier: "notable",  icon: "🗿", stats: { summonHpBonus: 8, summonDmgBonus: 2, statBonuses: { spirit: 1 } } },
        lw_1:         { name: "Primal Bond",          tier: "small",    icon: "🌿", stats: { summonHpBonus: 5, skillBonus: { Survival: 2 } } },
        lw_2:         { name: "Feral Howl",           tier: "small",    icon: "🦷", stats: { summonDmgBonus: 2 } },
        lw_3:         { name: "Twin Totems",          tier: "small",    icon: "🔥", stats: { summonHpBonus: 5, bonusMp: 2 } },
        lw_notable:   { name: "Packmaster's Banner",  tier: "notable",  icon: "🚩", stats: { summonHpBonus: 12, summonDmgBonus: 3, statBonuses: { arcana: 1 } } },
        rw_1:         { name: "Thorned Sigil",        tier: "small",    icon: "🕸️", stats: { thornsDmg: 2, bonusAc: 1 } },
        rw_2:         { name: "Astral Shell",         tier: "small",    icon: "🔮", stats: { dmgReduce: 1, bonusMp: 2 } },
        rw_3:         { name: "Blightproof Will",     tier: "small",    icon: "🧪", stats: { statBonuses: { spirit: 1 }, skillBonus: { Herbalism: 2 } } },
        rw_notable:   { name: "Veil of Elders",       tier: "notable",  icon: "🛡️", stats: { bonusAc: 2, dmgReduce: 1, statBonuses: { spirit: 2 } } },
        mid_1:        { name: "Soul Resonance",       tier: "small",    icon: "🌀", stats: { summonDmgBonus: 1, spellDmgBonus: 1 } },
        mid_notable:  { name: "Gravecaller Pact",     tier: "notable",  icon: "💀", stats: { summonHpBonus: 8, summonDmgBonus: 2, undeadDmgBonus: 3 } },
        outer_l:      { name: "Ancestral Echo",       tier: "small",    icon: "🐺", stats: { summonHpBonus: 6, summonDmgBonus: 2 } },
        outer_r:      { name: "Ectoplasm Barrier",    tier: "small",    icon: "💎", stats: { bonusAc: 1, thornsDmg: 2 } },
        bridge:       { name: "Warborn Shaman",       tier: "small",    icon: "🪓", stats: { statBonuses: { might: 1, spirit: 1 } } },
        ks_a: {
          name: "Ancestral Bond", tier: "keystone", icon: "🗿", keystoneId: "ks_ancestral_bond",
          stats: {},
          upside: "Summoned allies gain +12 Max HP & +4 Damage; +2 Arcana.",
          downside: "Your direct weapon strikes deal 35% less damage."
        },
        ks_b: {
          name: "Soul Ward", tier: "keystone", icon: "👁️", keystoneId: "ks_soul_ward",
          stats: {},
          upside: "Immune to Poison, Bleed & Burn DoTs on you; +3 AC & +2 Spirit.",
          downside: "-20% Maximum HP."
        }
      }
    }
  ];

  // Polar layout template for the 20 slots in every wing
  const SLOT_LAYOUT = {
    root:         { r: 165,  da:   0 },
    stem:         { r: 280,  da:   0 },
    fork_l:       { r: 395,  da: -11 },
    fork_r:       { r: 395,  da:  11 },
    core_notable: { r: 500,  da:   0 },
    lw_1:         { r: 585,  da: -17 },
    lw_2:         { r: 685,  da: -24 },
    lw_3:         { r: 685,  da: -11 },
    lw_notable:   { r: 780,  da: -17 },
    rw_1:         { r: 585,  da:  17 },
    rw_2:         { r: 685,  da:  11 },
    rw_3:         { r: 685,  da:  24 },
    rw_notable:   { r: 780,  da:  17 },
    mid_1:        { r: 630,  da:   0 },
    mid_notable:  { r: 755,  da:   0 },
    outer_l:      { r: 875,  da: -12 },
    outer_r:      { r: 875,  da:  12 },
    bridge:       { r: 515,  da:  30 },
    ks_a:         { r: 1005, da: -13 },
    ks_b:         { r: 1005, da:  13 }
  };

  function formatStatsText(node) {
    if (!node) return [];
    const lines = [];
    const s = node.stats || {};
    if (s.statBonuses) {
      const labels = { might: "Might", agility: "Agility", arcana: "Arcana", spirit: "Spirit", luck: "Luck" };
      Object.entries(s.statBonuses).forEach(([k, v]) => {
        if (v) lines.push(`${v > 0 ? "+" : ""}${v} ${labels[k] || k}`);
      });
    }
    if (s.bonusHp)         lines.push(`+${s.bonusHp} Max HP`);
    if (s.bonusMp)         lines.push(`+${s.bonusMp} Max MP`);
    if (s.bonusAc)         lines.push(`+${s.bonusAc} AC`);
    if (s.bonusAtk)        lines.push(`+${s.bonusAtk} Attack Bonus`);
    if (s.spellDmgBonus)   lines.push(`+${s.spellDmgBonus} Spell Damage`);
    if (s.spellCostReduce) lines.push(`-${s.spellCostReduce} Spell MP Cost (min 1)`);
    if (s.healBonus)       lines.push(`+${s.healBonus} Healing Bonus`);
    if (s.critRange)       lines.push(`Crit on 2d6 ≥ ${s.critRange}`);
    if (s.lifesteal)       lines.push(`+${s.lifesteal} HP Lifesteal on Hit`);
    if (s.thornsDmg)       lines.push(`+${s.thornsDmg} Melee Thorns Retaliation`);
    if (s.dmgReduce)       lines.push(`-${s.dmgReduce} Incoming Damage Taken`);
    if (s.mpRegen)         lines.push(`+${s.mpRegen} MP/Turn in Combat`);
    if (s.hpRegen)         lines.push(`+${s.hpRegen} HP/Turn in Combat`);
    if (s.bonusSpeedFt)    lines.push(`+${s.bonusSpeedFt} ft Movement Speed`);
    if (s.bossDmgBonus)    lines.push(`+${s.bossDmgBonus} Boss Damage`);
    if (s.undeadDmgBonus)  lines.push(`+${s.undeadDmgBonus} Undead Damage`);
    if (s.bombDmgBonus)    lines.push(`+${s.bombDmgBonus} Bomb Damage`);
    if (s.summonHpBonus)   lines.push(`+${s.summonHpBonus} Summon Max HP`);
    if (s.summonDmgBonus)  lines.push(`+${s.summonDmgBonus} Summon Damage`);
    if (s.goldFindPct)     lines.push(`+${s.goldFindPct}% Gold Found`);
    if (s.xpFindPct)       lines.push(`+${s.xpFindPct}% XP Gained`);
    if (s.skillBonus) {
      Object.entries(s.skillBonus).forEach(([sk, v]) => {
        if (v) lines.push(`+${v} ${sk} Checks`);
      });
    }
    return lines;
  }

  // Build NODES & EDGES
  const NODES = [];
  const NODE_MAP = {};
  const EDGES = [];
  const ADJ = {};

  function addNode(node) {
    NODES.push(node);
    NODE_MAP[node.id] = node;
    ADJ[node.id] = new Set();
  }

  function addEdge(a, b) {
    if (!NODE_MAP[a] || !NODE_MAP[b] || a === b) return;
    if (ADJ[a].has(b)) return;
    ADJ[a].add(b);
    ADJ[b].add(a);
    EDGES.push([a, b]);
  }

  addNode({
    id: "hc_origin",
    name: "Soul Nexus",
    wing: "origin",
    tier: "origin",
    cost: 0,
    x: 0,
    y: 0,
    icon: "🔥",
    stats: {},
    desc: "The eternal hearth of fallen and retired Level 20 Hardcore legends. Every Hardcore hero begins here and weaves their own destiny."
  });

  WING_SPECS.forEach((wing) => {
    Object.entries(wing.nodes).forEach(([slotKey, spec]) => {
      const pos = polar(SLOT_LAYOUT[slotKey].r, wing.baseAngle + SLOT_LAYOUT[slotKey].da);
      const id = spec.keystoneId ? spec.keystoneId : `${wing.id}_${slotKey}`;
      const node = {
        id,
        name: spec.name,
        wing: wing.id,
        tier: spec.tier,
        cost: 1,
        x: pos.x,
        y: pos.y,
        icon: spec.icon,
        stats: spec.stats || {},
        keystoneId: spec.keystoneId || null,
        upside: spec.upside || null,
        downside: spec.downside || null,
        desc: spec.keystoneId
          ? `${spec.upside} Drawback: ${spec.downside}`
          : ""
      };
      node.statLines = formatStatsText(node);
      if (!node.desc) node.desc = node.statLines.join(" • ");
      addNode(node);
    });
  });

  function nid(wing, slotKey) {
    const spec = wing.nodes[slotKey];
    return spec?.keystoneId || `${wing.id}_${slotKey}`;
  }

  WING_SPECS.forEach((w, idx) => {
    const nextW = WING_SPECS[(idx + 1) % WING_SPECS.length];
    const id = (k) => nid(w, k);

    addEdge("hc_origin", id("root"));
    addEdge(id("root"), nid(nextW, "root")); // inner hexagon highway
    addEdge(id("root"), id("stem"));
    addEdge(id("stem"), id("fork_l"));
    addEdge(id("stem"), id("fork_r"));
    addEdge(id("fork_l"), id("fork_r"));
    addEdge(id("fork_l"), id("core_notable"));
    addEdge(id("fork_r"), id("core_notable"));

    // Left wheel cluster
    addEdge(id("fork_l"), id("lw_1"));
    addEdge(id("lw_1"), id("lw_2"));
    addEdge(id("lw_1"), id("lw_3"));
    addEdge(id("lw_2"), id("lw_notable"));
    addEdge(id("lw_3"), id("lw_notable"));

    // Right wheel cluster
    addEdge(id("fork_r"), id("rw_1"));
    addEdge(id("rw_1"), id("rw_2"));
    addEdge(id("rw_1"), id("rw_3"));
    addEdge(id("rw_2"), id("rw_notable"));
    addEdge(id("rw_3"), id("rw_notable"));

    // Center & outer wheel
    addEdge(id("core_notable"), id("mid_1"));
    addEdge(id("mid_1"), id("mid_notable"));
    addEdge(id("lw_3"), id("mid_1"));
    addEdge(id("rw_2"), id("mid_1"));
    addEdge(id("lw_notable"), id("outer_l"));
    addEdge(id("mid_notable"), id("outer_l"));
    addEdge(id("rw_notable"), id("outer_r"));
    addEdge(id("mid_notable"), id("outer_r"));
    addEdge(id("outer_l"), id("outer_r"));

    // Mid-ring highway bridge to adjacent wing
    addEdge(id("fork_r"), id("bridge"));
    addEdge(id("rw_1"), id("bridge"));
    addEdge(id("bridge"), nid(nextW, "fork_l"));
    addEdge(id("bridge"), nid(nextW, "lw_1"));

    // Outer Keystones
    addEdge(id("outer_l"), id("ks_a"));
    addEdge(id("outer_r"), id("ks_b"));
  });

  function getNeighbors(nodeId) {
    return ADJ[nodeId] ? Array.from(ADJ[nodeId]) : [];
  }

  function sanitizeAllocatedNodes(rawIds) {
    const rawSet = new Set(Array.isArray(rawIds) ? rawIds.filter(id => !!NODE_MAP[id]) : []);
    rawSet.add("hc_origin");
    // BFS from hc_origin to keep only the connected component
    const visited = new Set(["hc_origin"]);
    const queue = ["hc_origin"];
    while (queue.length > 0) {
      const cur = queue.shift();
      for (const nb of (ADJ[cur] || [])) {
        if (rawSet.has(nb) && !visited.has(nb)) {
          visited.add(nb);
          queue.push(nb);
        }
      }
    }
    return Array.from(visited);
  }

  function getSpentPoints(allocatedIds) {
    const clean = sanitizeAllocatedNodes(allocatedIds);
    return clean.reduce((sum, id) => sum + (NODE_MAP[id]?.cost || 0), 0);
  }

  function canAllocate(allocatedIds, nodeId, availableSouls) {
    const node = NODE_MAP[nodeId];
    if (!node) return false;
    const cleanSet = new Set(sanitizeAllocatedNodes(allocatedIds));
    if (cleanSet.has(nodeId)) return false;
    if ((availableSouls || 0) < (node.cost || 0)) return false;
    for (const nb of (ADJ[nodeId] || [])) {
      if (cleanSet.has(nb)) return true;
    }
    return false;
  }

  function canRefund(allocatedIds, nodeId) {
    if (!nodeId || nodeId === "hc_origin") return false;
    const clean = sanitizeAllocatedNodes(allocatedIds);
    const remaining = new Set(clean);
    if (!remaining.has(nodeId)) return false;
    remaining.delete(nodeId);
    const visited = new Set(["hc_origin"]);
    const queue = ["hc_origin"];
    while (queue.length > 0) {
      const cur = queue.shift();
      for (const nb of (ADJ[cur] || [])) {
        if (remaining.has(nb) && !visited.has(nb)) {
          visited.add(nb);
          queue.push(nb);
        }
      }
    }
    return visited.size === remaining.size;
  }

  function computeTreeTotals(allocatedIds) {
    const clean = sanitizeAllocatedNodes(allocatedIds);
    const totals = {
      might: 0, agility: 0, arcana: 0, spirit: 0, luck: 0,
      bonusAc: 0, bonusAtk: 0, bonusHp: 0, bonusMp: 0,
      spellDmgBonus: 0, spellCostReduce: 0, healBonus: 0,
      critRange: 12, lifesteal: 0, thornsDmg: 0,
      undeadDmgBonus: 0, bossDmgBonus: 0, goldFindPct: 0, xpFindPct: 0,
      dmgReduce: 0, mpRegen: 0, hpRegen: 0,
      bonusSpeedFt: 0, summonHpBonus: 0, summonDmgBonus: 0, bombDmgBonus: 0,
      skillBonus: {},
      keystones: {},
      allocatedCount: clean.length,
      spentPoints: 0
    };

    clean.forEach((id) => {
      const node = NODE_MAP[id];
      if (!node) return;
      totals.spentPoints += (node.cost || 0);
      if (node.keystoneId) totals.keystones[node.keystoneId] = true;
      const s = node.stats || {};
      if (s.statBonuses) {
        Object.entries(s.statBonuses).forEach(([k, v]) => {
          if (totals[k] !== undefined) totals[k] += (v || 0);
        });
      }
      ["bonusAc", "bonusAtk", "bonusHp", "bonusMp", "spellDmgBonus", "spellCostReduce",
       "healBonus", "lifesteal", "thornsDmg", "undeadDmgBonus", "bossDmgBonus",
       "goldFindPct", "xpFindPct", "dmgReduce", "mpRegen", "hpRegen",
       "bonusSpeedFt", "summonHpBonus", "summonDmgBonus", "bombDmgBonus"
      ].forEach((k) => {
        if (s[k]) totals[k] += s[k];
      });
      if (s.critRange && s.critRange < totals.critRange) totals.critRange = s.critRange;
      if (s.skillBonus) {
        Object.entries(s.skillBonus).forEach(([sk, v]) => {
          totals.skillBonus[sk] = (totals.skillBonus[sk] || 0) + (v || 0);
        });
      }
    });

    // Apply Keystone stat modifiers symmetrically so UI & Engine show identical numbers
    const ks = totals.keystones;
    if (ks.ks_resolute_technique) {
      totals.critRange = 99;
      totals.bonusAtk += 2;
    }
    if (ks.ks_iron_reflexes) {
      totals.bonusAc += 4;
      totals.dmgReduce += 2;
      totals.bonusSpeedFt = Math.min(0, totals.bonusSpeedFt);
    }
    if (ks.ks_ghost_dance) {
      totals.bonusSpeedFt += 10;
      totals.critRange = Math.min(totals.critRange, 10);
      totals.dmgReduce = 0;
      totals.bonusAc -= 2;
    }
    if (ks.ks_crimson_hunger) {
      totals.lifesteal += 4;
    }
    if (ks.ks_blood_magic) {
      totals.bonusHp += 20;
      totals.spellDmgBonus += 2;
    }
    if (ks.ks_mind_over_matter) {
      totals.bonusMp += 8;
      totals.mpRegen += 1;
      totals.bonusHp -= 6;
    }
    if (ks.ks_unbroken_vow) {
      totals.bonusAtk -= 1;
      totals.spellDmgBonus -= 1;
    }
    if (ks.ks_zealots_oath) {
      totals.mpRegen += 2;
      totals.healBonus += 3;
      totals.undeadDmgBonus += 3;
      totals.lifesteal = 0;
    }
    if (ks.ks_avatar_of_fire) {
      totals.bossDmgBonus += 3;
    }
    if (ks.ks_fateweaver) {
      totals.luck += 3;
      totals.goldFindPct += 20;
      totals.xpFindPct += 15;
      totals.bonusHp -= 8;
    }
    if (ks.ks_ancestral_bond) {
      totals.summonHpBonus += 12;
      totals.summonDmgBonus += 4;
      totals.arcana += 2;
    }
    if (ks.ks_soul_ward) {
      totals.bonusAc += 3;
      totals.spirit += 2;
    }

    return totals;
  }

  function validateGraph() {
    const errors = [];
    if (NODES.length < 100) errors.push(`Expected >= 100 nodes, got ${NODES.length}`);
    const seen = new Set();
    NODES.forEach(n => {
      if (seen.has(n.id)) errors.push(`Duplicate node id: ${n.id}`);
      seen.add(n.id);
    });
    if (!NODE_MAP.hc_origin) errors.push("Missing hc_origin");
    const visited = new Set(["hc_origin"]);
    const q = ["hc_origin"];
    while (q.length > 0) {
      const cur = q.shift();
      for (const nb of (ADJ[cur] || [])) {
        if (!visited.has(nb)) {
          visited.add(nb);
          q.push(nb);
        }
      }
    }
    if (visited.size !== NODES.length) {
      errors.push(`Unreachable nodes: ${NODES.length - visited.size}`);
    }
    let minDist = Infinity;
    let closestPair = null;
    for (let i = 0; i < NODES.length; i++) {
      for (let j = i + 1; j < NODES.length; j++) {
        const dx = NODES[i].x - NODES[j].x;
        const dy = NODES[i].y - NODES[j].y;
        const d = Math.hypot(dx, dy);
        if (d < minDist) {
          minDist = d;
          closestPair = [NODES[i].id, NODES[j].id];
        }
      }
    }
    if (minDist < 65) errors.push(`Overlapping nodes ${closestPair?.join(" & ")} (${minDist.toFixed(1)}px)`);
    const tierCounts = { origin: 0, small: 0, notable: 0, keystone: 0 };
    NODES.forEach(n => { tierCounts[n.tier] = (tierCounts[n.tier] || 0) + 1; });
    return {
      ok: errors.length === 0,
      nodeCount: NODES.length,
      edgeCount: EDGES.length,
      tierCounts,
      minPairwiseDist: Math.round(minDist * 10) / 10,
      closestPair,
      errors
    };
  }

  const api = {
    WING_META,
    WING_SPECS,
    NODES,
    NODE_MAP,
    EDGES,
    getNeighbors,
    sanitizeAllocatedNodes,
    getSpentPoints,
    canAllocate,
    canRefund,
    computeTreeTotals,
    validateGraph
  };

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.HeroicTree = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
