/* ============================================================
   CORE SUBCLASSES (Build-Defining Synergies • Lv 1 / 5 / 10)
   Includes the Necromancer arcane tradition for Wizards.
   ============================================================ */
window.OAKHAVEN.registerSubclasses([
  // Warrior Subclasses
  {
    id: "champion",
    classId: "warrior",
    name: "Champion",
    source: "Core",
    desc: "Peerless duelist built around expanded Critical Hits, bonus-action momentum surges, and lethal finishers.",
    abilities: [
      {
        level: 1, name: "Improved Critical", type: "passive", icon: "⚔️",
        critRange: 11, bonusAtk: 1,
        desc: "Passive: Weapon strikes land Critical Hits on 11+ (2d6) and gain +1 Attack. Land a basic melee strike to parry up to 2 damage from the next melee hit before your turn."
      },
      {
        level: 5, name: "Relentless Surge", type: "active", castingTime: "bonus", icon: "⚡",
        mp: 2, grantMoveFt: 15, selfBuffAtk: { atk: 3, turns: 2 }, restoreLuck: 1,
        epicVfx: "epic_blade_storm",
        desc: "Bonus Action (2 MP): +15ft Movement this turn, +3 Attack (2t), & recover +1 Current Luck."
      },
      {
        level: 10, name: "Executioner's Triumph", type: "active", icon: "🏆",
        mp: 4, oncePerCombat: true, guaranteedCrit: true, executeBonus: true, healDice: "2d6", healStat: "might",
        epicVfx: "epic_execute",
        desc: "Active (4 MP, 1/Combat): Guaranteed Critical strike (2x dmg if target <= 40% HP) & heal 2d6 + Might HP."
      }
    ]
  },
  {
    id: "vanguard",
    classId: "warrior",
    name: "Vanguard",
    source: "Core",
    desc: "Immovable iron fortress that reflects enemy blows, knocks foes back, and shields the entire party.",
    abilities: [
      {
        level: 1, name: "Spiked Bulwark", type: "passive", icon: "🛡️",
        bonusAc: 1, bonusHp: 5, thornsDmg: 3, dmgReduce: 1,
        desc: "Passive: +1 AC, +5 Max HP, -1 DMG Taken, and melee attackers suffer 3 Thorns damage."
      },
      {
        level: 5, name: "Aegis Reflect & Slam", type: "active", icon: "🛡️",
        mp: 5, dmgDice: "1d8", dmgStat: "might", dmgType: "bludgeoning",
        shieldTurns: 2, reflectTurns: 2, pushFt: 10, stunTurns: 1,
        epicVfx: "epic_fortress",
        desc: "Active (5 MP): Slam for 1d8 + Might, push 10ft, STUN (1t), raise +3 AC (2t), & Reflect 50% dmg (2t)."
      },
      {
        level: 10, name: "Unbreakable Bastion", type: "active", icon: "🏰",
        mp: 5, oncePerCombat: true,
        aoe: { radiusSq: 2, selfCentered: true },
        dmgDice: "2d8", dmgStat: "might", dmgType: "bludgeoning",
        partyBuff: { ac: 3, atk: 2, healBase: 10, turns: 3 },
        epicVfx: "epic_quake",
        desc: "Active (5 MP, 1/Combat): Quake nearby foes for 2d8 + Might & rally all allies (+10 HP, +3 AC, +2 ATK, 3t)."
      }
    ]
  },

  // Rogue Subclasses
  {
    id: "shadowblade",
    classId: "rogue",
    name: "Shadowblade",
    source: "Core",
    desc: "Phantom assassin blinking across the battlefield to inflict toxic wounds and shatter weakened prey.",
    abilities: [
      {
        level: 1, name: "Shadow-Lurk", type: "passive", icon: "🗡️",
        critRange: 11, statBonuses: { agility: 1 }, bonusSpeedFt: 5,
        desc: "Passive: +1 Agility, +5ft VTT Speed, and attacks land Critical Hits on 11+ (2d6)."
      },
      {
        level: 5, name: "Phantom Blink-Strike", type: "active", icon: "🌑",
        mp: 3, teleportFt: 25, dmgDice: "2d6", dmgStat: "agility", dmgType: "piercing",
        dot: { dmg: 4, turns: 3, label: "Venom" }, evadeTurns: 2,
        epicVfx: "epic_shadow_assault",
        desc: "Active (3 MP): Teleport up to 25ft, slash adjacent foes for 2d6 + Agility, Poison (4/t, 3t), & +2 AC (2t)."
      },
      {
        level: 10, name: "Deathmark Execution", type: "active", icon: "💀",
        mp: 4, oncePerCombat: true, guaranteedCrit: true, executeBonus: true,
        armorShred: { ac: 3, turns: 3 }, evadeTurns: 3,
        epicVfx: "epic_execute",
        desc: "Active (4 MP, 1/Combat): Guaranteed Critical (2x dmg if target <= 40% HP), shred -3 AC (3t), & +2 AC Veil (3t)."
      }
    ]
  },
  {
    id: "arcane_trickster",
    classId: "rogue",
    name: "Arcane Trickster",
    source: "Core",
    desc: "Cunning spell-thief bending luck, blinking out of danger, stealing mana, and overcharging spells.",
    abilities: [
      {
        level: 1, name: "Legerdemain", type: "active", ooc: true, castingTime: "bonus", icon: "🎭",
        mp: 4, restoreLuck: 1, statBonuses: { arcana: 1 }, goldFindPct: 25,
        epicVfx: "epic_chrono",
        desc: "Passive: +1 Arcana & +25% Gold Find. Bonus Action (4 MP, anytime): Recover +1 Current Luck."
      },
      {
        level: 5, name: "Mirage Swap", type: "active", icon: "✨",
        mp: 2, teleportFt: 25, dmgDice: "1d8", dmgStat: "arcana", dmgType: "psychic",
        restoreMp: 4, chillTurns: 2, evadeTurns: 2,
        epicVfx: "epic_chrono",
        desc: "Active (2 MP): Blink 25ft, blast nearby foe for 1d8 + Arcana (-2 Enemy ATK, 2t), +4 MP, & +2 AC."
      },
      {
        level: 10, name: "Grand Spell-Heist", type: "active", icon: "🔮",
        mp: 4, aoe: { radiusSq: 1, hazard: "psychic", duration: 2, dmgPerTurn: 4, label: "Mind Snare" },
        dmgDice: "2d8", dmgStat: "arcana", dmgType: "psychic",
        restoreMp: 6, empowerNextSpell: true,
        epicVfx: "epic_void_rift",
        desc: "Active (4 MP): Spawn Mind Snare AoE (2d8 + Arcana), siphon +6 MP, & double your next Spell's damage!"
      }
    ]
  },

  // Wizard Subclasses (including Necromancer!)
  {
    id: "pyromancer",
    classId: "arcanist",
    name: "Pyromancer",
    source: "Core",
    desc: "Inferno archmage who blankets the battlemap in burning cinder fields and calls down solar meteors.",
    abilities: [
      {
        level: 1, name: "Heart of Fire", type: "passive", icon: "🔥",
        spellDmgBonus: 2, bonusMp: 2,
        desc: "Passive: +2 Max MP and ALL combat spells deal +2 bonus damage."
      },
      {
        level: 5, name: "Scorched Earth", type: "active", icon: "🔥",
        mp: 4, aoe: { radiusSq: 2, hazard: "fire", duration: 3, dmgPerTurn: 5, label: "Cinder Field" },
        dmgDice: "2d6", dmgStat: "arcana", dmgType: "fire", dot: { dmg: 4, turns: 3, label: "Burning" },
        epicVfx: "epic_dragon_breath",
        desc: "Active (4 MP): Ignites a 3-turn Cinder Field (5 fire/t), deals 2d6 + Arcana dmg & Burns target (4/t)."
      },
      {
        level: 10, name: "Solar Meteor Cataclysm", type: "active", icon: "☄️",
        mp: 6, aoe: { radiusSq: 2, hazard: "fire", duration: 3, dmgPerTurn: 6, label: "Solar Pyre" },
        dmgDice: "3d8", dmgBonus: 2, dmgStat: "arcana", dmgType: "fire", armorShred: { ac: 2, turns: 3 },
        epicVfx: "epic_meteor",
        desc: "Active (6 MP): Drops a Solar Meteor into an AoE Solar Pyre for 3d8 + 2 + Arcana fire dmg & shreds -2 AC (3t)."
      }
    ]
  },
  {
    id: "battlemage",
    classId: "arcanist",
    name: "Battlemage",
    source: "Core",
    desc: "Frontline war-wizard teleporting in steel-warded armor to unleash multi-strikes and gravity shockwaves.",
    abilities: [
      {
        level: 1, name: "Spellblade Plate", type: "passive", icon: "🛡️",
        bonusAc: 2, bonusHp: 4, thornsDmg: 3,
        desc: "Passive: +2 AC, +4 Max HP, and melee attackers take 3 arcane Thorns backlash."
      },
      {
        level: 5, name: "Blink-Blade Flurry", type: "active", icon: "⚡",
        mp: 3, teleportFt: 20, multiStrike: 2, reflectTurns: 2, shieldTurns: 3,
        epicVfx: "epic_blade_storm",
        desc: "Active (3 MP): Teleport 20ft into melee, strike twice, raise +3 AC (3t), & Reflect 50% dmg (2t)."
      },
      {
        level: 10, name: "Gravity Forcewave", type: "active", icon: "✨",
        mp: 5, aoe: { radiusSq: 2, selfCentered: true, hazard: "gravity", duration: 2, dmgPerTurn: 4, label: "Force Well" },
        dmgDice: "2d8", dmgStat: "arcana", dmgType: "force", pushFt: 15, stunTurns: 1, shieldTurns: 4,
        epicVfx: "epic_void_rift",
        desc: "Active (5 MP): Self-AoE Force Well for 2d8 + Arcana, hurl foes back 15ft, STUN (1t), & +3 AC ward (4t)."
      }
    ]
  },
  {
    id: "arcanist_necromancer",
    classId: "arcanist",
    name: "Necromancer",
    source: "Core",
    desc: "Sovereign of grave-runes and bone legions who raises controllable undead thralls, blights earth, and drains life.",
    abilities: [
      {
        level: 1, name: "Raise Bone Thrall", type: "active", icon: "💀",
        mp: 3, summonKey: "skeleton", summonHpBonus: 10, summonDmgBonus: 2, lifesteal: 2,
        epicVfx: "necromancer_raise",
        desc: "Passive: Your summoned allies gain +10 HP & +2 DMG; strikes drain +2 HP. Active (3 MP): Raise a Skeletal Warrior on the battlemap."
      },
      {
        level: 5, name: "Grave-Tide Siphon", type: "active", icon: "☠️",
        mp: 4, aoe: { radiusSq: 2, hazard: "necrotic", duration: 3, dmgPerTurn: 4, label: "Blighted Ground" },
        dmgDice: "2d6", dmgStat: "arcana", dmgType: "necrotic", armorShred: { ac: 2, turns: 3 }, lifeDrainPct: 0.6,
        epicVfx: "necrotic_cataclysm",
        desc: "Active (4 MP): Creates Blighted Ground AoE (3t), deals 2d6 + Arcana necrotic dmg, shreds -2 AC (3t), & drains 60% dmg as HP."
      },
      {
        level: 10, name: "Army of the Lich Lord", type: "active", icon: "👻",
        mp: 6, oncePerCombat: true, summonKey: "spectral_dead", summonCount: 2,
        dmgDice: "3d6", dmgStat: "arcana", dmgType: "necrotic", chillTurns: 3, lifeDrainPct: 0.5,
        epicVfx: "lich_legion",
        desc: "Active (6 MP, 1/Combat): Blasts for 3d6 + Arcana (-2 ATK, 3t), drains 50% dmg as HP, & raises TWO flying Spectral Wraiths!"
      }
    ]
  },

  // Cleric Subclasses
  {
    id: "dawnbringer",
    classId: "cleric",
    name: "Dawnbringer",
    source: "Core",
    desc: "Radiant cathedral beacon empowering all party healing, consecrating holy ground, and shielding companions.",
    abilities: [
      {
        level: 1, name: "Disciple of Life", type: "passive", icon: "☀️",
        healBonus: 4, undeadDmgBonus: 3,
        desc: "Passive: All healing spells & potions restore +4 extra HP; deal +3 DMG vs Undead."
      },
      {
        level: 5, name: "Sanctuary of Dawn", type: "active", ooc: true, icon: "💚",
        mp: 4, partyBuff: { ac: 3, healBase: 10, turns: 3 }, healDice: "2d6", healStat: "spirit",
        epicVfx: "epic_party_rally",
        desc: "Heal yourself for 2d6 + Spirit and restore 10 HP to companions and summons. In battle, you also receive the group heal and everyone gains +3 AC for 3 turns. Costs 4 MP."
      },
      {
        level: 10, name: "Cathedral of Radiance", type: "active", icon: "🌟",
        mp: 5, aoe: { radiusSq: 2, hazard: "radiant", duration: 3, dmgPerTurn: 5, label: "Consecrated Sun" },
        dmgDice: "2d8", dmgStat: "spirit", dmgType: "radiant", undeadDouble: true,
        partyBuff: { healBase: 14, ac: 2, turns: 3 },
        epicVfx: "epic_divine",
        desc: "Active (5 MP): Consecrates AoE Sun Ground (2d8 + Spirit radiant, 2x Undead) & rallies all allies (+14 HP, +2 AC, 3t)."
      }
    ]
  },
  {
    id: "inquisitor",
    classId: "cleric",
    name: "Inquisitor",
    source: "Core",
    desc: "Implacable hunter of monsters and undead who pins foes in radiant chains and shatters armor.",
    abilities: [
      {
        level: 1, name: "Bane of the Wicked", type: "passive", icon: "⚖️",
        undeadDmgBonus: 4, bossDmgBonus: 3, bonusAtk: 1,
        desc: "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Boss enemies."
      },
      {
        level: 5, name: "Chains of Condemnation", type: "active", icon: "⛓️",
        mp: 3, dmgDice: "2d6", dmgStat: "spirit", dmgType: "radiant",
        rootTurns: 2, armorShred: { ac: 3, turns: 3 }, undeadDouble: true,
        epicVfx: "epic_divine",
        desc: "Active (3 MP): Deals 2d6 + Spirit radiant dmg (2x Undead), ROOTS foe (0ft move, 2t), & shreds -3 AC (3t)."
      },
      {
        level: 10, name: "Verdict of Light", type: "active", icon: "⚡",
        mp: 5, guaranteedCrit: true, executeBonus: true, dmgDice: "2d6", dmgStat: "spirit", dmgType: "radiant",
        stunTurns: 1, undeadDouble: true,
        epicVfx: "epic_divine",
        desc: "Active (5 MP): Guaranteed Critical + 2d6 + Spirit radiant dmg (2x Undead & <= 40% HP Execute) & STUNS (1t)."
      }
    ]
  },

  // Ranger Subclasses
  {
    id: "stalker",
    classId: "ranger",
    name: "Beaststalker",
    source: "Core",
    desc: "Pack-bonded frontier hunter fighting alongside timber wolves and hound packs that pin and tear prey.",
    abilities: [
      {
        level: 1, name: "Pack Bond: Timber Wolf", type: "active", icon: "🐺",
        mp: 0, oncePerCombat: true, summonKey: "wolf", summonHpBonus: 10, summonDmgBonus: 2,
        epicVfx: "epic_beast_spirit",
        desc: "Passive: Summoned allies gain +10 HP & +2 DMG. Active (0 MP, 1/Combat): Call a controllable Timber Wolf."
      },
      {
        level: 5, name: "Pinning Twin-Volley", type: "active", icon: "🏹",
        mp: 2, multiStrike: 2, rootTurns: 2, bossDmgBonus: 3,
        epicVfx: "epic_barrage",
        desc: "Passive: +3 DMG vs Bosses. Active (2 MP): Fire two rapid pinning shots that ROOT target (0ft move, 2t)."
      },
      {
        level: 10, name: "Alpha Pack Hunt", type: "active", icon: "🐺",
        mp: 4, oncePerCombat: true, summonKey: "shadow_mastiff", summonCount: 2,
        dmgDice: "2d6", dmgStat: "agility", dmgType: "piercing", partyBuff: { atk: 2, turns: 3 },
        epicVfx: "epic_beast_spirit",
        desc: "Active (4 MP, 1/Combat): Deal 2d6 + Agility, grant party +2 ATK (3t), & summon TWO Shadow Mastiffs!"
      }
    ]
  },
  {
    id: "warden",
    classId: "ranger",
    name: "Wild Warden",
    source: "Core",
    desc: "Old-wood protector who brews remedies, traps enemies in bleeding briar zones, and awakens ironwood treants.",
    abilities: [
      {
        level: 1, name: "Briar & Poultice", type: "active", ooc: true, icon: "🌿",
        mp: 8, craftItem: "health_potion", bonusAc: 1, thornsDmg: 4,
        epicVfx: "epic_nature",
        desc: "Passive: +1 AC & 4 Thorns retaliation. Active (8 MP, anytime): Brew a free Health Potion."
      },
      {
        level: 5, name: "Briar Snare-Field", type: "active", icon: "🌿",
        mp: 5, aoe: { radiusSq: 2, hazard: "web", duration: 3, dmgPerTurn: 3, label: "Razor Briars" },
        dmgDice: "2d6", dmgStat: "spirit", dmgType: "nature", rootTurns: 2, dot: { dmg: 3, turns: 2, label: "Bleeding" },
        epicVfx: "epic_nature",
        desc: "Active (5 MP): Deal 2d6 + Spirit, root for 2 turns and bleed for 3 damage per turn for 2 turns. Briars deal 3 damage per turn for 3 turns."
      },
      {
        level: 10, name: "Awaken Ironwood Treant", type: "active", icon: "🌳",
        mp: 5, summonKey: "forest_defender", shieldTurns: 4, partyBuff: { ac: 2, healBase: 8, turns: 3 },
        epicVfx: "epic_nature",
        desc: "Active (5 MP): Summon an Ironwood Forest Defender, gain +3 AC (4t), & fortify all allies (+8 HP, +2 AC, 3t)."
      }
    ]
  }
]);
