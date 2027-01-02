/* ============================================================
   FRONTIER EXPANSION SUBCLASSES (173 Build-Defining Subclasses • Lv 1 / 5 / 10)
   Overhauled with zones, summons, teleports, armor shred, roots,
   reflect shields, party buffs, executes, and custom epic VFX.
   ============================================================ */
window.OAKHAVEN.registerSubclasses([
  {
    "id": "theurge_dweomercrafter",
    "classId": "theurge",
    "name": "Dweomercrafter",
    "source": "Theurgic Rite",
    "desc": "Etch wards that turn blows back on attackers, then bind foes inside a rune that doubles your next spell.",
    "abilities": [
      {
        "level": 1,
        "name": "Inscribed Aegis",
        "type": "passive",
        "icon": "🔮",
        "spellCostReduce": 1,
        "bonusAc": 1,
        "bonusMp": 4,
        "desc": "Passive: spells cost 1 less MP (minimum 1), +1 AC, +4 max MP."
      },
      {
        "level": 5,
        "name": "Seal of Abjuration",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "force",
        "chillTurns": 2,
        "reflectTurns": 2,
        "desc": "Active (3 MP): 2d8 + Spirit force damage, −2 enemy attack for 2 turns, reflect half of incoming damage for 2 turns."
      },
      {
        "level": 10,
        "name": "Runic Overload",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit force damage, root for 2 turns, double next spell damage."
      }
    ]
  },
  {
    "id": "theurge_mystic",
    "classId": "theurge",
    "name": "Mystic",
    "source": "Theurgic Rite",
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Mystic Static",
        "type": "passive",
        "icon": "⚡",
        "thornsDmg": 3,
        "bonusSpeedFt": 5,
        "bonusAtk": 1,
        "desc": "Passive: +5ft Speed, +1 Attack, and melee attackers suffer 3 shock Thorns."
      },
      {
        "level": 5,
        "name": "Thunder-Gale Repulse",
        "type": "active",
        "icon": "🌩️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "lightning",
        "pushFt": 15,
        "stunTurns": 1,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Crackling arc deals 2d6 + Spirit lightning, hurls foe back 15ft, & STUNS (1t)!"
      },
      {
        "level": 10,
        "name": "Sky-Shatter Tempest",
        "type": "active",
        "icon": "⛈️",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "gravity",
          "duration": 2,
          "dmgPerTurn": 5,
          "label": "Storm Eye"
        },
        "dmgDice": "3d6",
        "dmgBonus": 3,
        "dmgStat": "spirit",
        "dmgType": "lightning",
        "stunTurns": 1,
        "partyBuff": {
          "atk": 2,
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_storm",
        "desc": "Active (5 MP): Drop Storm Eye AoE (3d6 + 3 + Spirit lightning), STUN (1t), & +2 ATK/AC party aura!"
      }
    ]
  },
  {
    "id": "arcanist_alkemancer",
    "classId": "arcanist",
    "name": "Alkemancer",
    "source": "Arcane Tradition",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Alkemancer Munitions",
        "type": "active",
        "ooc": true,
        "icon": "💣",
        "mp": 8,
        "craftItem": "alchemist_bomb",
        "bombDmgBonus": 5,
        "bombChillTurns": 2,
        "epicVfx": "epic_barrage",
        "desc": "Passive: Bombs deal +5 DMG & apply -2 Enemy ATK (2t). Active (8 MP, anytime): Craft free Alchemist's Bomb."
      },
      {
        "level": 5,
        "name": "Caustic Pitch Salvo",
        "type": "active",
        "icon": "🧪",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "acid",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Alchemical Vat"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Arcana acid, 5/t 3t) melting -3 Enemy AC!"
      },
      {
        "level": 10,
        "name": "Grand Broadside",
        "type": "active",
        "icon": "💥",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "fire",
          "duration": 3,
          "dmgPerTurn": 6,
          "label": "Powder Scorch"
        },
        "dmgDice": "3d6",
        "dmgBonus": 3,
        "dmgStat": "arcana",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Arcana blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "arcanist_blood_mage",
    "classId": "arcanist",
    "name": "Blood Mage",
    "source": "Arcane Tradition",
    "desc": "Sanguine Blood Mage specialist who drains life force on hit, shrouds the earth in crimson mist, and feasts on wounded foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Blood Mage Thirst",
        "type": "passive",
        "icon": "🩸",
        "lifesteal": 3,
        "bonusHp": 4,
        "bossDmgBonus": 2,
        "desc": "Passive: +4 Max HP, +2 Boss DMG, and strikes drain +3 HP."
      },
      {
        "level": 5,
        "name": "Crimson Miasma",
        "type": "active",
        "icon": "🩸",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 4,
          "label": "Blood Mage Blight"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Blood Mage Blight AoE (2d6 + Arcana necrotic, 4/t 3t) & drain 60% dmg as HP."
      },
      {
        "level": 10,
        "name": "Sanguine Feast",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.75,
        "epicVfx": "epic_execute",
        "desc": "Active (5 MP, 1/Combat): Critical strike + 2d6 + Arcana necrotic (2x <= 40% HP) draining 75% as HP!"
      }
    ]
  },
  {
    "id": "arcanist_dragon_mage",
    "classId": "arcanist",
    "name": "Dragon Mage",
    "source": "Arcane Tradition",
    "desc": "Draconic fury channeling sweeping breath cones, blazing ground zones, and boss-slaying ferocity.",
    "abilities": [
      {
        "level": 1,
        "name": "Dragon Mage Scales",
        "type": "passive",
        "icon": "🐉",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +1 AC, +2 Spell DMG, and +3 DMG vs Boss monsters."
      },
      {
        "level": 5,
        "name": "Dragon Mage Breath",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "fire",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Dragonfire"
        },
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "epicVfx": "epic_dragon_breath",
        "desc": "Active (3 MP): Exhale 2d8 + Arcana fire in a 2-square radius. Gain +2 AC for 2 turns as the flames linger for 3 turns (5 damage per turn).",
        "evadeTurns": 2
      },
      {
        "level": 10,
        "name": "Draconic Apogee",
        "type": "active",
        "icon": "☄️",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "pushFt": 10,
        "partyBuff": {
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP, 1/Combat): Critical strike + 3d6 + Arcana fire, shove 10ft, & party +3 ATK (3t)!"
      }
    ]
  },
  {
    "id": "arcanist_elementalist",
    "classId": "arcanist",
    "name": "Elementalist",
    "source": "Arcane Tradition",
    "desc": "Master of volatile elements weaving firefields, arcane cost reduction, and multi-elemental cataclysms.",
    "abilities": [
      {
        "level": 1,
        "name": "Elementalist Conduit",
        "type": "passive",
        "icon": "☄️",
        "spellDmgBonus": 2,
        "spellCostReduce": 1,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +2 Spell DMG, and Spells cost -1 MP (min 1)."
      },
      {
        "level": 5,
        "name": "Elemental Surge",
        "type": "active",
        "castingTime": "bonus",
        "icon": "🔥",
        "mp": 2,
        "empowerNextSpell": true,
        "restoreMp": 3,
        "shieldTurns": 2,
        "epicVfx": "epic_dragon_breath",
        "desc": "Bonus Action (2 MP): +3 MP, +3 AC ward (2t), & DOUBLE the damage of your next Spell!"
      },
      {
        "level": 10,
        "name": "Cataclysmic Convergence",
        "type": "active",
        "icon": "💥",
        "mp": 6,
        "aoe": {
          "radiusSq": 2,
          "hazard": "fire",
          "duration": 3,
          "dmgPerTurn": 6,
          "label": "Elemental Pyre"
        },
        "dmgDice": "3d8",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (6 MP): Call down Elemental Pyre AoE for 3d8 + Arcana dmg & shred -2 Enemy AC!"
      }
    ]
  },
  {
    "id": "arcanist_entropist",
    "classId": "arcanist",
    "name": "Entropist",
    "source": "Arcane Tradition",
    "desc": "Cosmic & void manipulator pulling enemies into crushing gravity wells and overloading subsequent spells.",
    "abilities": [
      {
        "level": 1,
        "name": "Entropist Resonance",
        "type": "passive",
        "icon": "🌌",
        "spellDmgBonus": 2,
        "bonusMp": 3,
        "mpRegen": 1,
        "desc": "Passive: +3 Max MP, +1 MP/Turn Regen, and +2 Spell DMG."
      },
      {
        "level": 5,
        "name": "Singularity Pull",
        "type": "active",
        "icon": "🕳️",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "gravity",
          "duration": 3,
          "dmgPerTurn": 4,
          "label": "Void Well"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "pullFt": 15,
        "chillTurns": 2,
        "epicVfx": "epic_void_rift",
        "desc": "Active (3 MP): Drop Void Well AoE (2d6 + Arcana force, 4/t), pull foes 15ft inward, & -2 ATK (2t)."
      },
      {
        "level": 10,
        "name": "Astral Collapse",
        "type": "active",
        "icon": "☄️",
        "mp": 5,
        "dmgDice": "3d8",
        "dmgStat": "arcana",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_void_rift",
        "desc": "Active (5 MP): Crush target for 3d8 + Arcana force, STUN (1t), -2 AC (3t), & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "arcanist_illuminator",
    "classId": "arcanist",
    "name": "Illuminator",
    "source": "Arcane Tradition",
    "desc": "Wick of Truth grants +2 spell damage, +4 damage against undead, +4 max MP. Learn Revealing Ray and Beacon of Truth.",
    "abilities": [
      {
        "level": 1,
        "name": "Wick of Truth",
        "type": "passive",
        "icon": "☀",
        "spellDmgBonus": 2,
        "undeadDmgBonus": 4,
        "bonusMp": 4,
        "desc": "Passive: +2 spell damage, +4 damage against undead, +4 max MP."
      },
      {
        "level": 5,
        "name": "Revealing Ray",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "chillTurns": 2,
        "undeadDouble": true,
        "desc": "Active (3 MP): 2d8 + Arcana radiant damage, −2 enemy attack for 2 turns, double damage to undead."
      },
      {
        "level": 10,
        "name": "Beacon of Truth",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "aoe": {
          "radiusSq": 2
        },
        "undeadDouble": true,
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana radiant damage, double damage to undead, double next spell damage."
      }
    ]
  },
  {
    "id": "arcanist_master_of_fiends",
    "classId": "arcanist",
    "name": "Master of Fiends",
    "source": "Arcane Tradition",
    "desc": "Planar binder calling otherworldly fiends & celestial forces while raining high-arcane sigils.",
    "abilities": [
      {
        "level": 1,
        "name": "Master of Fiends Pact-Rune",
        "type": "passive",
        "icon": "👁️",
        "spellDmgBonus": 2,
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "desc": "Passive: +2 Spell DMG and summoned allies gain +10 Max HP & +2 DMG."
      },
      {
        "level": 5,
        "name": "Summon Planar Champion",
        "type": "active",
        "icon": "👹",
        "mp": 4,
        "summonKey": "fiend",
        "dmgDice": "1d8",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "empowerNextSpell": true,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe (1d8 + Arcana), 2x next Spell dmg, & summon a ranged Barbed Fiend!"
      },
      {
        "level": 10,
        "name": "Master of Fiends Sovereign Sigil",
        "type": "active",
        "icon": "🌟",
        "mp": 6,
        "oncePerCombat": true,
        "summonKey": "eldritch_servitor",
        "summonCount": 2,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "arcane",
        "chillTurns": 3,
        "epicVfx": "epic_void_rift",
        "desc": "Active (6 MP, 1/Combat): 3d6 + Arcana blast (-2 ATK 3t) & summon TWO flying Eldritch Servitors!"
      }
    ]
  },
  {
    "id": "arcanist_necrophage",
    "classId": "arcanist",
    "name": "Necrophage",
    "source": "Arcane Tradition",
    "desc": "Blight-weaver of Necrophage decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Necrophage Plague-Mark",
        "type": "active",
        "castingTime": "bonus",
        "icon": "☠️",
        "mp": 2,
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Blighted"
        },
        "lifesteal": 2,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Passive: Strikes drain +2 HP. Bonus Action (2 MP): Afflict foe (-2 AC & 3 Blight/t, 3t)."
      },
      {
        "level": 5,
        "name": "Call Necrophage Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Arcana necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Necrophage Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Necrophage Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Necrophage Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "arcanist_ring_warden",
    "classId": "arcanist",
    "name": "Ring Warden",
    "source": "Arcane Tradition",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Ring Warden Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 1,
        "bonusHp": 5,
        "dmgReduce": 1,
        "desc": "Passive: +1 AC, +5 max HP, +3 max MP and 1 less damage taken.",
        "bonusMp": 3
      },
      {
        "level": 5,
        "name": "Mirror Bastion",
        "type": "active",
        "castingTime": "bonus",
        "icon": "🏰",
        "mp": 3,
        "shieldTurns": 3,
        "reflectTurns": 3,
        "partyBuff": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_fortress",
        "desc": "Bonus Action (3 MP): Raise +3 AC (3t), Reflect 50% incoming dmg (3t), & grant party +2 AC!"
      },
      {
        "level": 10,
        "name": "Bastion Shockwave",
        "type": "active",
        "icon": "💥",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "selfCentered": true
        },
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "arcana",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Arcana dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Arcana HP!"
      }
    ]
  },
  {
    "id": "arcanist_timekeeper",
    "classId": "arcanist",
    "name": "Timekeeper",
    "source": "Arcane Tradition",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Timekeeper Quickstep",
        "type": "active",
        "ooc": true,
        "castingTime": "bonus",
        "icon": "⏳",
        "mp": 3,
        "grantMoveFt": 15,
        "restoreLuck": 1,
        "bonusSpeedFt": 5,
        "epicVfx": "epic_chrono",
        "desc": "Passive: +5ft Speed. Bonus Action (3 MP, anytime): +15ft combat Move & +1 Current Luck."
      },
      {
        "level": 5,
        "name": "Temporal Fold",
        "type": "active",
        "icon": "✨",
        "mp": 3,
        "teleportFt": 25,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Arcana force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Arcana temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "bard_college_of_wyrdsingers",
    "classId": "bard",
    "name": "College of Wyrdsingers",
    "source": "Bardic College",
    "desc": "Threadsong grants summons deal +2 damage, summons gain 10 HP, +4 max MP. Learn Fate Chorus and Wyrd Hunt.",
    "abilities": [
      {
        "level": 1,
        "name": "Threadsong",
        "type": "passive",
        "icon": "✨",
        "summonDmgBonus": 2,
        "summonHpBonus": 10,
        "bonusMp": 4,
        "desc": "Passive: summons deal +2 damage, summons gain 10 HP, +4 max MP."
      },
      {
        "level": 5,
        "name": "Fate Chorus",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "restoreLuck": 1,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Bonus action (3 MP): restore 1 Luck, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Wyrd Hunt",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "fey_hound",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "arcane",
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): summon Fey Spellhound, 2d6 + Spirit arcane damage, double next spell damage."
      }
    ]
  },
  {
    "id": "cleric_angelic_scribe",
    "classId": "cleric",
    "name": "Angelic Scribe",
    "source": "Divine Domain",
    "desc": "Illuminated Manuscript grants +2 spell damage, +3 healing, +4 damage against undead. Learn Ink of Mercy and Edict of Heaven.",
    "abilities": [
      {
        "level": 1,
        "name": "Illuminated Manuscript",
        "type": "passive",
        "icon": "☀",
        "spellDmgBonus": 2,
        "healBonus": 3,
        "undeadDmgBonus": 4,
        "desc": "Passive: +2 spell damage, +3 healing, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Ink of Mercy",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (3 MP): 2d8 + Spirit radiant damage, double damage to undead, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Edict of Heaven",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "aoe": {
          "radiusSq": 2
        },
        "stunTurns": 1,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit radiant damage, stun for 1 turn, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_beer_domain",
    "classId": "cleric",
    "name": "Beer Domain",
    "source": "Divine Domain",
    "desc": "Blessed Malt grants +6 max HP, +3 healing, recover 1 HP per turn. Learn Liquid Courage and Last Round.",
    "abilities": [
      {
        "level": 1,
        "name": "Blessed Malt",
        "type": "passive",
        "icon": "🔨",
        "bonusHp": 6,
        "healBonus": 3,
        "hpRegen": 1,
        "desc": "Passive: +6 max HP, +3 healing, recover 1 HP per turn."
      },
      {
        "level": 5,
        "name": "Liquid Courage",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Bonus action (3 MP): +2 attack for 3 turns, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Last Round",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "aoe": {
          "radiusSq": 2
        },
        "pushFt": 15,
        "evadeTurns": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit bludgeoning damage, push 15 ft, +2 AC for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_cat_domain",
    "classId": "cleric",
    "name": "Cat Domain",
    "source": "Divine Domain",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Cat Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "castingTime": "bonus",
        "summonKey": "fey_cat",
        "dmgStat": "spirit",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Bonus action (2 MP): Summon a Fey Panther. Spirit boosts its starting damage."
      },
      {
        "level": 5,
        "name": "Pack-Hunt Volley",
        "type": "active",
        "icon": "🐺",
        "mp": 3,
        "multiStrike": 2,
        "rootTurns": 2,
        "partyBuff": {
          "atk": 2,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (3 MP): Strike twice, ROOT prey (2t), & grant all allies +2 Attack (3t)!"
      },
      {
        "level": 10,
        "name": "Alpha Cat Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "dusk_lion",
        "summonCount": 1,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, once per combat): Call a Dusk Lion and deal 2d6 + Spirit piercing damage. Drain half the damage as HP and gain +2 AC for 3 turns.",
        "lifeDrainPct": 0.5,
        "evadeTurns": 3
      }
    ]
  },
  {
    "id": "cleric_dragon_domain",
    "classId": "cleric",
    "name": "Dragon Domain",
    "source": "Divine Domain",
    "desc": "Gilded Scales grants +1 AC, return 3 damage on melee hits, +4 damage against undead. Learn Censer of Scales and Divine Descent.",
    "abilities": [
      {
        "level": 1,
        "name": "Gilded Scales",
        "type": "passive",
        "icon": "🔥",
        "bonusAc": 1,
        "thornsDmg": 3,
        "undeadDmgBonus": 4,
        "desc": "Passive: +1 AC, return 3 damage on melee hits, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Censer of Scales",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "fire",
        "shieldTurns": 3,
        "pushFt": 10,
        "desc": "Active (3 MP): 2d8 + Spirit fire damage, +3 AC for 3 turns, push 10 ft."
      },
      {
        "level": 10,
        "name": "Divine Descent",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "celestial_avatar",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "fire",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Divine Descent"
        },
        "desc": "Active (5 MP, once per combat): summon Celestial Avatar, 2d6 + Spirit fire damage, 4 damage per turn for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_frost_domain",
    "classId": "cleric",
    "name": "Frost Domain",
    "source": "Divine Domain",
    "desc": "Glacial & tidal tactician freezing enemy movement solid on slick ice fields while bracing behind frost armor.",
    "abilities": [
      {
        "level": 1,
        "name": "Frost Rime-Guard",
        "type": "passive",
        "icon": "❄️",
        "bonusAc": 1,
        "dmgReduce": 1,
        "chillTurns": 0,
        "thornsDmg": 3,
        "desc": "Passive: +1 AC, -1 DMG Taken, and melee attackers suffer 3 frostbite Thorns."
      },
      {
        "level": 5,
        "name": "Glacial Tomb",
        "type": "active",
        "icon": "🧊",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "frost",
          "duration": 3,
          "dmgPerTurn": 4,
          "label": "Permafrost"
        },
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "frost",
        "rootTurns": 2,
        "chillTurns": 3,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Freeze Permafrost AoE (2d6 + Spirit cold), ROOT foes (0ft move, 2t), & -2 ATK (3t)."
      },
      {
        "level": 10,
        "name": "Colossus of the Ice Sea",
        "type": "active",
        "icon": "🏔️",
        "mp": 6,
        "oncePerCombat": true,
        "summonKey": "giant",
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "frost",
        "shieldTurns": 4,
        "epicVfx": "epic_storm",
        "desc": "Active (6 MP, 1/Combat): Smash for 3d6 + Spirit frost, +3 AC (4t), & summon a Frost Giant ally!"
      }
    ]
  },
  {
    "id": "cleric_hunger_domain",
    "classId": "cleric",
    "name": "Hunger Domain",
    "source": "Divine Domain",
    "desc": "Hollow Vessel grants drain 2 HP on melee hits, +6 max HP, +4 max MP. Learn Gnawing Prayer and Empty the Table.",
    "abilities": [
      {
        "level": 1,
        "name": "Hollow Vessel",
        "type": "passive",
        "icon": "💀",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bonusHp": 6,
        "bonusMp": 4,
        "desc": "Passive: drain 2 HP on melee hits, +6 max HP, +4 max MP."
      },
      {
        "level": 5,
        "name": "Gnawing Prayer",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "pullFt": 10,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d8 + Spirit necrotic damage, pull 10 ft, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Empty the Table",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "aoe": {
          "radiusSq": 2
        },
        "lifeDrainPct": 0.5,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit necrotic damage, heal for half the damage, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "cleric_hunting_domain",
    "classId": "cleric",
    "name": "Hunting Domain",
    "source": "Divine Domain",
    "desc": "Hunter's Tithe grants +1 attack, +3 damage against bosses, +3 healing. Learn Quarry Mark and Feast of the Hunt.",
    "abilities": [
      {
        "level": 1,
        "name": "Hunter's Tithe",
        "type": "passive",
        "icon": "🏹",
        "bonusAtk": 1,
        "bossDmgBonus": 3,
        "healBonus": 3,
        "desc": "Passive: +1 attack, +3 damage against bosses, +3 healing."
      },
      {
        "level": 5,
        "name": "Quarry Mark",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "rootTurns": 2,
        "desc": "Active (3 MP): 2d8 + Spirit piercing damage, −2 enemy AC for 3 turns, root for 2 turns."
      },
      {
        "level": 10,
        "name": "Feast of the Hunt",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "wolf",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "piercing",
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): summon Timber Wolf, 2d6 + Spirit piercing damage, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_justice_domain",
    "classId": "cleric",
    "name": "Justice Domain",
    "source": "Divine Domain",
    "desc": "Weight of Law grants +1 AC, +4 damage against undead, +4 max MP. Learn Writ of Arrest and Scales of Truth.",
    "abilities": [
      {
        "level": 1,
        "name": "Weight of Law",
        "type": "passive",
        "icon": "☀",
        "bonusAc": 1,
        "undeadDmgBonus": 4,
        "bonusMp": 4,
        "desc": "Passive: +1 AC, +4 damage against undead, +4 max MP."
      },
      {
        "level": 5,
        "name": "Writ of Arrest",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "rootTurns": 2,
        "undeadDouble": true,
        "desc": "Active (3 MP): 2d8 + Spirit radiant damage, root for 2 turns, double damage to undead."
      },
      {
        "level": 10,
        "name": "Scales of Truth",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "reflectTurns": 3,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, reflect half of incoming damage for 3 turns, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "cleric_lust_domain",
    "classId": "cleric",
    "name": "Lust Domain",
    "source": "Divine Domain",
    "desc": "Heart's Desire grants +3 healing, drain 2 HP on melee hits, +4 max MP. Learn Beguiling Whisper and Heartstrings.",
    "abilities": [
      {
        "level": 1,
        "name": "Heart's Desire",
        "type": "passive",
        "icon": "🌀",
        "healBonus": 3,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bonusMp": 4,
        "desc": "Passive: +3 healing, drain 2 HP on melee hits, +4 max MP."
      },
      {
        "level": 5,
        "name": "Beguiling Whisper",
        "type": "active",
        "icon": "🌀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "psychic",
        "chillTurns": 2,
        "pullFt": 10,
        "desc": "Active (3 MP): 2d8 + Spirit psychic damage, −2 enemy attack for 2 turns, pull 10 ft."
      },
      {
        "level": 10,
        "name": "Heartstrings",
        "type": "active",
        "icon": "🌀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "psychic",
        "aoe": {
          "radiusSq": 2
        },
        "pullFt": 15,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit psychic damage, pull 15 ft, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_moon_domain",
    "classId": "cleric",
    "name": "Moon Domain",
    "source": "Divine Domain",
    "desc": "Moonlit Trail grants summons gain 10 HP, +4 damage against undead, +4 max MP. Learn Crescent Fang and Eclipse Tide.",
    "abilities": [
      {
        "level": 1,
        "name": "Moonlit Trail",
        "type": "passive",
        "icon": "☀",
        "summonHpBonus": 10,
        "undeadDmgBonus": 4,
        "bonusMp": 4,
        "desc": "Passive: summons gain 10 HP, +4 damage against undead, +4 max MP."
      },
      {
        "level": 5,
        "name": "Crescent Fang",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "wolf",
        "dmgStat": "spirit",
        "dmgDice": "1d6",
        "dmgType": "radiant",
        "undeadDouble": true,
        "desc": "Active (4 MP, once per combat): summon Timber Wolf, 1d6 + Spirit radiant damage, double damage to undead."
      },
      {
        "level": 10,
        "name": "Eclipse Tide",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "aoe": {
          "radiusSq": 2
        },
        "chillTurns": 3,
        "evadeTurns": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit radiant damage, −2 enemy attack for 3 turns, +2 AC for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_mountain_domain",
    "classId": "cleric",
    "name": "Mountain Domain",
    "source": "Divine Domain",
    "desc": "Granite Bones grants +1 AC, take 1 less damage, +6 max HP. Learn Fault Line and Peak of Stone.",
    "abilities": [
      {
        "level": 1,
        "name": "Granite Bones",
        "type": "passive",
        "icon": "🔨",
        "bonusAc": 1,
        "dmgReduce": 1,
        "bonusHp": 6,
        "desc": "Passive: +1 AC, take 1 less damage, +6 max HP."
      },
      {
        "level": 5,
        "name": "Fault Line",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Spirit bludgeoning damage, root for 2 turns."
      },
      {
        "level": 10,
        "name": "Peak of Stone",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "giant",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "bludgeoning",
        "reflectTurns": 3,
        "desc": "Active (5 MP, once per combat): summon Conjured Frost Giant, 2d6 + Spirit bludgeoning damage, reflect half of incoming damage for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_ocean_domain",
    "classId": "cleric",
    "name": "Ocean Domain",
    "source": "Divine Domain",
    "desc": "Saltwater Vow grants +4 max MP, +5 ft speed, +3 healing. Learn Undertow and Breaker Crest.",
    "abilities": [
      {
        "level": 1,
        "name": "Saltwater Vow",
        "type": "passive",
        "icon": "❄",
        "bonusMp": 4,
        "bonusSpeedFt": 5,
        "healBonus": 3,
        "desc": "Passive: +4 max MP, +5 ft speed, +3 healing."
      },
      {
        "level": 5,
        "name": "Undertow",
        "type": "active",
        "icon": "❄",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "frost",
        "aoe": {
          "radiusSq": 2
        },
        "pullFt": 10,
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Spirit frost damage, pull 10 ft, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Breaker Crest",
        "type": "active",
        "icon": "❄",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "frost",
        "aoe": {
          "radiusSq": 2
        },
        "chillTurns": 3,
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit frost damage, −2 enemy attack for 3 turns, push 15 ft."
      }
    ]
  },
  {
    "id": "cleric_prophecy_domain",
    "classId": "cleric",
    "name": "Prophecy Domain",
    "source": "Divine Domain",
    "desc": "Beyond Tomorrow grants spells cost 1 less MP (minimum 1), +5 ft speed, +3 healing. Learn Foreseen Blow and Oracle's Reprieve.",
    "abilities": [
      {
        "level": 1,
        "name": "Beyond Tomorrow",
        "type": "passive",
        "icon": "🌀",
        "spellCostReduce": 1,
        "bonusSpeedFt": 5,
        "healBonus": 3,
        "desc": "Passive: spells cost 1 less MP (minimum 1), +5 ft speed, +3 healing."
      },
      {
        "level": 5,
        "name": "Foreseen Blow",
        "type": "active",
        "icon": "🌀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "psychic",
        "reflectTurns": 2,
        "restoreLuck": 1,
        "desc": "Active (3 MP): 2d8 + Spirit psychic damage, reflect half of incoming damage for 2 turns, restore 1 Luck."
      },
      {
        "level": 10,
        "name": "Oracle's Reprieve",
        "type": "active",
        "icon": "🌀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "psychic",
        "stunTurns": 1,
        "restoreLuck": 1,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit psychic damage, stun for 1 turn, restore 1 Luck, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "cleric_speed_domain",
    "classId": "cleric",
    "name": "Speed Domain",
    "source": "Divine Domain",
    "desc": "Fleet Prayer grants +1 attack, +5 ft speed, recover 1 MP per turn. Learn Quickening and Bolt Beyond Time.",
    "abilities": [
      {
        "level": 1,
        "name": "Fleet Prayer",
        "type": "passive",
        "icon": "⚡",
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "mpRegen": 1,
        "desc": "Passive: +1 attack, +5 ft speed, recover 1 MP per turn."
      },
      {
        "level": 5,
        "name": "Quickening",
        "type": "active",
        "icon": "⚡",
        "mp": 3,
        "multiStrike": 2,
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2 weapon strikes, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Bolt Beyond Time",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "evadeTurns": 3,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, +2 AC for 3 turns, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "cleric_time_domain",
    "classId": "cleric",
    "name": "Time Domain",
    "source": "Divine Domain",
    "desc": "Borrowed Hours grants recover 1 MP per turn, +4 max MP, +1 AC. Learn Stolen Seconds and Clockfall.",
    "abilities": [
      {
        "level": 1,
        "name": "Borrowed Hours",
        "type": "passive",
        "icon": "🔮",
        "mpRegen": 1,
        "bonusMp": 4,
        "bonusAc": 1,
        "desc": "Passive: recover 1 MP per turn, +4 max MP, +1 AC."
      },
      {
        "level": 5,
        "name": "Stolen Seconds",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "force",
        "chillTurns": 2,
        "restoreMp": 2,
        "desc": "Active (3 MP): 2d8 + Spirit force damage, −2 enemy attack for 2 turns, restore 2 MP."
      },
      {
        "level": 10,
        "name": "Clockfall",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "stunTurns": 1,
        "restoreMp": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit force damage, stun for 1 turn, restore 3 MP."
      }
    ]
  },
  {
    "id": "druid_circle_of_oaks",
    "classId": "druid",
    "name": "Circle of Oaks",
    "source": "Primal Circle",
    "desc": "Oakheart grants return 3 damage on melee hits, take 1 less damage, +6 max HP. Learn Deep Roots and Walking Grove.",
    "abilities": [
      {
        "level": 1,
        "name": "Oakheart",
        "type": "passive",
        "icon": "🌿",
        "thornsDmg": 3,
        "dmgReduce": 1,
        "bonusHp": 6,
        "desc": "Passive: return 3 damage on melee hits, take 1 less damage, +6 max HP."
      },
      {
        "level": 5,
        "name": "Deep Roots",
        "type": "active",
        "icon": "🌿",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "nature",
        "rootTurns": 2,
        "reflectTurns": 2,
        "desc": "Active (3 MP): 2d8 + Spirit nature damage, root for 2 turns, reflect half of incoming damage for 2 turns."
      },
      {
        "level": 10,
        "name": "Walking Grove",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "forest_defender",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "nature",
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): summon Forest Defender, 2d6 + Spirit nature damage, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "druid_circle_of_owls",
    "classId": "druid",
    "name": "Circle of Owls",
    "source": "Primal Circle",
    "desc": "Silent Pinions grants critical hits on 11–12, take 1 less damage, +5 ft speed. Learn Owl Dive and Parliament of Talons.",
    "abilities": [
      {
        "level": 1,
        "name": "Silent Pinions",
        "type": "passive",
        "icon": "🏹",
        "critRange": 11,
        "dmgReduce": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: critical hits on 11–12, take 1 less damage, +5 ft speed."
      },
      {
        "level": 5,
        "name": "Owl Dive",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Spirit piercing damage, −2 enemy AC for 3 turns, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Parliament of Talons",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "chillTurns": 3,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, −2 enemy attack for 3 turns, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "warlock_frozen_one",
    "classId": "warlock",
    "name": "Frozen One",
    "source": "Eldritch Pact",
    "desc": "Rimebound Pact grants take 1 less damage, +2 spell damage, +4 max MP. Learn Cold Snap and Last Winter.",
    "abilities": [
      {
        "level": 1,
        "name": "Rimebound Pact",
        "type": "passive",
        "icon": "❄",
        "dmgReduce": 1,
        "spellDmgBonus": 2,
        "bonusMp": 4,
        "desc": "Passive: take 1 less damage, +2 spell damage, +4 max MP."
      },
      {
        "level": 5,
        "name": "Cold Snap",
        "type": "active",
        "icon": "❄",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "frost",
        "rootTurns": 2,
        "chillTurns": 2,
        "desc": "Active (3 MP): 2d8 + Arcana frost damage, root for 2 turns, −2 enemy attack for 2 turns."
      },
      {
        "level": 10,
        "name": "Last Winter",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "spectral_dead",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "frost",
        "rootTurns": 2,
        "desc": "Active (5 MP, once per combat): summon Spectral Wraith, 2d6 + Arcana frost damage, root for 2 turns."
      }
    ]
  },
  {
    "id": "warlock_genie_lord",
    "classId": "warlock",
    "name": "Genie Lord",
    "source": "Eldritch Pact",
    "desc": "Brass Lamp grants +2 spell damage, +4 max MP, +5 ft speed. Learn Bottle the Gale and Palace of Brass.",
    "abilities": [
      {
        "level": 1,
        "name": "Brass Lamp",
        "type": "passive",
        "icon": "🔥",
        "spellDmgBonus": 2,
        "bonusMp": 4,
        "bonusSpeedFt": 5,
        "desc": "Passive: +2 spell damage, +4 max MP, +5 ft speed."
      },
      {
        "level": 5,
        "name": "Bottle the Gale",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "pushFt": 10,
        "restoreMp": 2,
        "desc": "Active (3 MP): 2d8 + Arcana fire damage, push 10 ft, restore 2 MP."
      },
      {
        "level": 10,
        "name": "Palace of Brass",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "fiend",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "fire",
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): summon Conjured Barbed Fiend, 2d6 + Arcana fire damage, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "ranger_griffon_scout",
    "classId": "ranger",
    "name": "Griffon Scout",
    "source": "Wilds Strider",
    "desc": "High Perch grants +5 ft speed, +1 attack, summons deal +2 damage. Learn Swooping Volley and Highland Rescue.",
    "abilities": [
      {
        "level": 1,
        "name": "High Perch",
        "type": "passive",
        "icon": "🏹",
        "bonusSpeedFt": 5,
        "bonusAtk": 1,
        "summonDmgBonus": 2,
        "desc": "Passive: +5 ft speed, +1 attack, summons deal +2 damage."
      },
      {
        "level": 5,
        "name": "Swooping Volley",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "multiStrike": 2,
        "rangeFt": 40,
        "pushFt": 10,
        "desc": "Active (3 MP): 2 weapon strikes, push 10 ft."
      },
      {
        "level": 10,
        "name": "Highland Rescue",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "fey_hound",
        "dmgStat": "agility",
        "dmgDice": "2d6",
        "dmgType": "piercing",
        "grantMoveFt": 15,
        "desc": "Active (5 MP, once per combat): summon Fey Spellhound, 2d6 + Agility piercing damage, gain 15 ft movement this turn."
      }
    ]
  },
  {
    "id": "paladin_oath_of_radiance",
    "classId": "paladin",
    "name": "Oath of Radiance",
    "source": "Sacred Oath",
    "desc": "Morning Watch grants +1 attack, +3 healing, +4 damage against undead. Learn Sunlit Charge and Noonday Judgment.",
    "abilities": [
      {
        "level": 1,
        "name": "Morning Watch",
        "type": "passive",
        "icon": "☀",
        "bonusAtk": 1,
        "healBonus": 3,
        "undeadDmgBonus": 4,
        "desc": "Passive: +1 attack, +3 healing, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Sunlit Charge",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "radiant",
        "undeadDouble": true,
        "teleportFt": 20,
        "shieldTurns": 2,
        "desc": "Blink up to 20 ft. Deal 2d6 + Might radiant damage to adjacent foes (double against undead) and gain +3 AC for 2 turns. Costs 3 MP."
      },
      {
        "level": 10,
        "name": "Noonday Judgment",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "radiant",
        "executeBonus": true,
        "partyBuff": {
          "turns": 3,
          "healBase": 12,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Might radiant damage, double damage at 40% enemy HP or less, heal party for 12 HP, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "sorcerer_boreal",
    "classId": "sorcerer",
    "name": "Boreal",
    "source": "Sorcerous Origin",
    "desc": "Northern Lights grants +1 AC, +2 spell damage, +5 ft speed. Learn Aurora Veil and Polar Night.",
    "abilities": [
      {
        "level": 1,
        "name": "Northern Lights",
        "type": "passive",
        "icon": "❄",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bonusSpeedFt": 5,
        "desc": "Passive: +1 AC, +2 spell damage, +5 ft speed."
      },
      {
        "level": 5,
        "name": "Aurora Veil",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "evadeTurns": 2,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Bonus action (3 MP): +2 AC for 2 turns, ward party for 3 turns."
      },
      {
        "level": 10,
        "name": "Polar Night",
        "type": "active",
        "icon": "❄",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "frost",
        "aoe": {
          "radiusSq": 2
        },
        "chillTurns": 3,
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana frost damage, −2 enemy attack for 3 turns, double next spell damage."
      }
    ]
  },
  {
    "id": "sorcerer_elemental_essence",
    "classId": "sorcerer",
    "name": "Elemental Essence",
    "source": "Sorcerous Origin",
    "desc": "Primal Spark grants +2 spell damage, return 3 damage on melee hits, +4 max MP. Learn Static Mantle and Primal Convergence.",
    "abilities": [
      {
        "level": 1,
        "name": "Primal Spark",
        "type": "passive",
        "icon": "⚡",
        "spellDmgBonus": 2,
        "thornsDmg": 3,
        "bonusMp": 4,
        "desc": "Passive: +2 spell damage, return 3 damage on melee hits, +4 max MP."
      },
      {
        "level": 5,
        "name": "Static Mantle",
        "type": "active",
        "icon": "⚡",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "lightning",
        "shieldTurns": 3,
        "reflectTurns": 2,
        "desc": "Active (3 MP): 2d8 + Arcana lightning damage, +3 AC for 3 turns, reflect half of incoming damage for 2 turns."
      },
      {
        "level": 10,
        "name": "Primal Convergence",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "lightning",
        "aoe": {
          "radiusSq": 2
        },
        "pullFt": 15,
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana lightning damage, pull 15 ft, double next spell damage."
      }
    ]
  },
  {
    "id": "sorcerer_farseer",
    "classId": "sorcerer",
    "name": "Farseer",
    "source": "Sorcerous Origin",
    "desc": "Second Horizon grants recover 1 MP per turn, +5 ft speed, +2 spell damage. Learn Second Sight and Unwritten End.",
    "abilities": [
      {
        "level": 1,
        "name": "Second Horizon",
        "type": "passive",
        "icon": "🌀",
        "mpRegen": 1,
        "bonusSpeedFt": 5,
        "spellDmgBonus": 2,
        "desc": "Passive: recover 1 MP per turn, +5 ft speed, +2 spell damage."
      },
      {
        "level": 5,
        "name": "Second Sight",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "evadeTurns": 2,
        "restoreLuck": 1,
        "desc": "Bonus action (3 MP): +2 AC for 2 turns, restore 1 Luck."
      },
      {
        "level": 10,
        "name": "Unwritten End",
        "type": "active",
        "icon": "🌀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "psychic",
        "stunTurns": 1,
        "restoreLuck": 1,
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): 3d6 + Arcana psychic damage, stun for 1 turn, restore 1 Luck, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "sorcerer_serophage",
    "classId": "sorcerer",
    "name": "Serophage",
    "source": "Sorcerous Origin",
    "desc": "Ruby Pulse grants +3 healing, drain 2 HP on melee hits, +2 spell damage. Learn Scarlet Stitch and Transfusion.",
    "abilities": [
      {
        "level": 1,
        "name": "Ruby Pulse",
        "type": "passive",
        "icon": "💀",
        "healBonus": 3,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "spellDmgBonus": 2,
        "desc": "Passive: +3 healing, drain 2 HP on melee hits, +2 spell damage."
      },
      {
        "level": 5,
        "name": "Scarlet Stitch",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.5,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (3 MP): 2d8 + Arcana necrotic damage, heal for half the damage, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Transfusion",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "aoe": {
          "radiusSq": 2
        },
        "restoreMp": 3,
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana necrotic damage, restore 3 MP, heal for half the damage."
      }
    ]
  },
  {
    "id": "witch_coven_blighted_briar",
    "classId": "witch",
    "name": "Coven of the Blighted Briar",
    "source": "Witch Coven",
    "desc": "Ancient bog-coven choking foes in toxic spore clouds, cursed vines, and armor-melting hexes.",
    "abilities": [
      {
        "level": 1,
        "name": "Thorn-Salve Brew",
        "type": "active",
        "ooc": true,
        "icon": "🧪",
        "mp": 7,
        "craftItem": "antidote",
        "spellDmgBonus": 2,
        "healBonus": 2,
        "epicVfx": "epic_nature",
        "desc": "Passive: +2 Spell DMG & +2 Heal Power. Active (7 MP, anytime): Brew a free Antidote Draught."
      },
      {
        "level": 5,
        "name": "Wither-Briar Hex",
        "type": "active",
        "icon": "🌿",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "poison",
          "duration": 3,
          "dmgPerTurn": 4,
          "label": "Blight Spores"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "poison",
        "rootTurns": 2,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Blight Spores AoE (2d6 + Arcana poison), ROOT (2t), & shred -3 AC (3t)."
      },
      {
        "level": 10,
        "name": "Heart-Rot Cataclysm",
        "type": "active",
        "icon": "☠️",
        "mp": 5,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "dot": {
          "dmg": 6,
          "turns": 3,
          "label": "Hex Rot"
        },
        "chillTurns": 3,
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (5 MP): 3d6 + Arcana necrotic curse, -2 ATK (3t), 6 Rot/t, & drain 60% damage as HP!"
      }
    ]
  },
  {
    "id": "witch_coven_star_spindle",
    "classId": "witch",
    "name": "Coven of the Star-Spindle",
    "source": "Witch Coven",
    "desc": "Astral weavers who twist fate threads, replenish party Luck, and freeze foes between ticks of time.",
    "abilities": [
      {
        "level": 1,
        "name": "Fatespun Thread",
        "type": "active",
        "ooc": true,
        "castingTime": "bonus",
        "icon": "🍀",
        "mp": 4,
        "restoreLuck": 1,
        "statBonuses": {
          "luck": 1,
          "arcana": 1
        },
        "epicVfx": "epic_chrono",
        "desc": "Passive: +1 Arcana & +1 Luck. Bonus Action (4 MP, anytime): Reweave +1 Current Luck."
      },
      {
        "level": 5,
        "name": "Starlight Benediction",
        "type": "active",
        "ooc": true,
        "icon": "🌟",
        "mp": 3,
        "partyBuff": {
          "ac": 2,
          "atk": 2,
          "healBase": 10,
          "turns": 3
        },
        "restoreLuck": 1,
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Bless party (+10 HP, +2 AC, +2 ATK, 3t) & restore +1 Luck."
      },
      {
        "level": 10,
        "name": "Sever the Hourglass",
        "type": "active",
        "icon": "⏳",
        "mp": 5,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, once per combat): Deal 3d6 + Arcana, stun for 1 turn, recover 1 Luck and double your next spell’s damage.",
        "restoreLuck": 1,
        "oncePerCombat": true
      }
    ]
  },
  {
    "id": "witch_coven_pale_shroud",
    "classId": "witch",
    "name": "Coven of the Pale Shroud",
    "source": "Witch Coven",
    "desc": "Spirit-binders commanding flying wraith familiars, mist teleports, and spectral life-tethers.",
    "abilities": [
      {
        "level": 1,
        "name": "Bind Pale Familiar",
        "type": "active",
        "icon": "👻",
        "mp": 3,
        "summonKey": "spectral_dead",
        "summonHpBonus": 8,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "epicVfx": "necromancer_raise",
        "desc": "Passive: Summons gain +8 HP; melee drains +2 HP. Active (3 MP): Summon a flying Spectral Wraith."
      },
      {
        "level": 5,
        "name": "Shroud-Mist Step",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "teleportFt": 25,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "evadeTurns": 3,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_shadow_assault",
        "desc": "Active (3 MP): Teleport 25ft, siphon nearby foes (2d6 + Arcana, 50% HP drain), & +2 AC Veil (3t)."
      },
      {
        "level": 10,
        "name": "Soul-Harvest Wail",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "selfCentered": true,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Wailing Miasma"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 3,
        "lifeDrainPct": 0.6,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Self-AoE Wailing Miasma (3d6 + Spirit necrotic, -2 ATK 3t) draining 60% dmg as HP!"
      }
    ]
  },
  {
    "id": "witch_coven_of_the_hidden_moon",
    "classId": "witch",
    "name": "Coven of the Hidden Moon",
    "source": "Witch Coven",
    "desc": "Veiled Crescent grants +1 AC, +5 ft speed, return 3 damage on melee hits. Learn Lunar Feint and Moonless Hunt.",
    "abilities": [
      {
        "level": 1,
        "name": "Veiled Crescent",
        "type": "passive",
        "icon": "🌑",
        "bonusAc": 1,
        "bonusSpeedFt": 5,
        "thornsDmg": 3,
        "desc": "Passive: +1 AC, +5 ft speed, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Lunar Feint",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "shadow",
        "reflectTurns": 2,
        "evadeTurns": 2,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Arcana shadow damage, reflect half of incoming damage for 2 turns, +2 AC for 2 turns, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Moonless Hunt",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "shadow_mastiff",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "shadow",
        "reflectTurns": 3,
        "desc": "Active (5 MP, once per combat): summon Shadow Mastiff, 2d6 + Arcana shadow damage, reflect half of incoming damage for 3 turns."
      }
    ]
  },
  {
    "id": "witch_coven_of_the_roiling_hearth",
    "classId": "witch",
    "name": "Coven of the Roiling Hearth",
    "source": "Witch Coven",
    "desc": "Banked Embers grants +3 healing, return 3 damage on melee hits, +6 max HP. Learn Ember Poultice and Hearth Circle.",
    "abilities": [
      {
        "level": 1,
        "name": "Banked Embers",
        "type": "passive",
        "icon": "🔥",
        "healBonus": 3,
        "thornsDmg": 3,
        "bonusHp": 6,
        "desc": "Passive: +3 healing, return 3 damage on melee hits, +6 max HP."
      },
      {
        "level": 5,
        "name": "Ember Poultice",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Ember Poultice"
        },
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (3 MP): 2d6 + Arcana fire damage, 3 damage per turn for 3 turns, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Hearth Circle",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "restoreLuck": 1,
        "partyBuff": {
          "turns": 3,
          "healBase": 12,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana fire damage, restore 1 Luck, heal party for 12 HP, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "bard_college_of_cuisine",
    "classId": "bard",
    "name": "College of Cuisine",
    "source": "Bardic College",
    "desc": "Field Kitchen grants +3 healing, +4 max MP, +6 max HP. Learn Pepper Flare and Royal Banquet.",
    "abilities": [
      {
        "level": 1,
        "name": "Field Kitchen",
        "type": "passive",
        "icon": "🔥",
        "healBonus": 3,
        "bonusMp": 4,
        "bonusHp": 6,
        "desc": "Passive: +3 healing, +4 max MP, +6 max HP."
      },
      {
        "level": 5,
        "name": "Pepper Flare",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "chillTurns": 2,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Spirit fire damage, −2 enemy attack for 2 turns."
      },
      {
        "level": 10,
        "name": "Royal Banquet",
        "type": "active",
        "icon": "🛡️",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "bonus",
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "partyBuff": {
          "turns": 3,
          "healBase": 12,
          "ac": 3
        },
        "desc": "Bonus action (5 MP, once per combat): +3 attack for 3 turns, heal party for 12 HP, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "bard_college_of_festivals",
    "classId": "bard",
    "name": "College of Festivals",
    "source": "Bardic College",
    "desc": "Festival Stride grants +3 healing, +5 ft speed, +1 attack. Learn Ribbon Dance and Lantern Parade.",
    "abilities": [
      {
        "level": 1,
        "name": "Festival Stride",
        "type": "passive",
        "icon": "☀",
        "healBonus": 3,
        "bonusSpeedFt": 5,
        "bonusAtk": 1,
        "desc": "Passive: +3 healing, +5 ft speed, +1 attack."
      },
      {
        "level": 5,
        "name": "Ribbon Dance",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "grantMoveFt": 15,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Bonus action (3 MP): gain 15 ft movement this turn, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Lantern Parade",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "aoe": {
          "radiusSq": 2
        },
        "grantMoveFt": 15,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit radiant damage, gain 15 ft movement this turn, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "cleric_darkness_domain",
    "classId": "cleric",
    "name": "Darkness Domain",
    "source": "Divine Domain",
    "desc": "Lightless Path grants drain 2 HP on melee hits, +5 ft speed, +1 AC. Learn Snuff the Wick and Night Procession.",
    "abilities": [
      {
        "level": 1,
        "name": "Lightless Path",
        "type": "passive",
        "icon": "🌑",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bonusSpeedFt": 5,
        "bonusAc": 1,
        "desc": "Passive: drain 2 HP on melee hits, +5 ft speed, +1 AC."
      },
      {
        "level": 5,
        "name": "Snuff the Wick",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "shadow",
        "chillTurns": 2,
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2d8 + Spirit shadow damage, −2 enemy attack for 2 turns, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Night Procession",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "shadow_mastiff",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "shadow",
        "chillTurns": 3,
        "desc": "Active (5 MP, once per combat): summon Shadow Mastiff, 2d6 + Spirit shadow damage, −2 enemy attack for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_doom_domain",
    "classId": "cleric",
    "name": "Doom Domain",
    "source": "Divine Domain",
    "desc": "Black Bell grants +4 damage against undead, +2 spell damage, +3 damage against bosses. Learn Death Knell and Final Toll.",
    "abilities": [
      {
        "level": 1,
        "name": "Black Bell",
        "type": "passive",
        "icon": "💀",
        "undeadDmgBonus": 4,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +4 damage against undead, +2 spell damage, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Death Knell",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Death Knell"
        },
        "desc": "Active (3 MP): 2d6 + Spirit necrotic damage, −2 enemy AC for 3 turns, 3 damage per turn for 3 turns."
      },
      {
        "level": 10,
        "name": "Final Toll",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "aoe": {
          "radiusSq": 2
        },
        "stunTurns": 1,
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit necrotic damage, stun for 1 turn, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "cleric_labyrinth_domain",
    "classId": "cleric",
    "name": "Labyrinth Domain",
    "source": "Divine Domain",
    "desc": "Thread of Escape grants return 3 damage on melee hits, +6 max HP, +4 max MP. Learn Maze Walls and Minotaur's Call.",
    "abilities": [
      {
        "level": 1,
        "name": "Thread of Escape",
        "type": "passive",
        "icon": "🔮",
        "thornsDmg": 3,
        "bonusHp": 6,
        "bonusMp": 4,
        "desc": "Passive: return 3 damage on melee hits, +6 max HP, +4 max MP."
      },
      {
        "level": 5,
        "name": "Maze Walls",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "force",
        "rootTurns": 2,
        "pushFt": 10,
        "desc": "Active (3 MP): 2d8 + Spirit force damage, root for 2 turns, push 10 ft."
      },
      {
        "level": 10,
        "name": "Minotaur's Call",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "giant",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "force",
        "pullFt": 15,
        "desc": "Active (5 MP, once per combat): summon Conjured Frost Giant, 2d6 + Spirit force damage, pull 15 ft."
      }
    ]
  },
  {
    "id": "cleric_pestilent_domain",
    "classId": "cleric",
    "name": "Pestilent Domain",
    "source": "Divine Domain",
    "desc": "Fevered Blood grants +2 spell damage, drain 2 HP on melee hits, recover 1 HP per turn. Learn Fever Bloom and Black Quarantine.",
    "abilities": [
      {
        "level": 1,
        "name": "Fevered Blood",
        "type": "passive",
        "icon": "🧪",
        "spellDmgBonus": 2,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "hpRegen": 1,
        "desc": "Passive: +2 spell damage, drain 2 HP on melee hits, recover 1 HP per turn."
      },
      {
        "level": 5,
        "name": "Fever Bloom",
        "type": "active",
        "icon": "🧪",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "acid",
        "aoe": {
          "radiusSq": 2
        },
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Fever Bloom"
        },
        "chillTurns": 2,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Spirit acid damage, 3 damage per turn for 3 turns, −2 enemy attack for 2 turns."
      },
      {
        "level": 10,
        "name": "Black Quarantine",
        "type": "active",
        "icon": "🧪",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "acid",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit acid damage, root for 2 turns, heal for half the damage."
      }
    ]
  },
  {
    "id": "druid_circle_of_scavengers",
    "classId": "druid",
    "name": "Circle of Scavengers",
    "source": "Primal Circle",
    "desc": "Carrion Instinct grants recover 1 HP per turn, summons gain 10 HP, summons deal +2 damage. Learn Carrion Cloud and Bone Orchard.",
    "abilities": [
      {
        "level": 1,
        "name": "Carrion Instinct",
        "type": "passive",
        "icon": "💀",
        "hpRegen": 1,
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "desc": "Passive: recover 1 HP per turn, summons gain 10 HP, summons deal +2 damage."
      },
      {
        "level": 5,
        "name": "Carrion Cloud",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "swarm",
        "dmgStat": "spirit",
        "dmgDice": "1d6",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.5,
        "desc": "Active (4 MP, once per combat): summon Conjured Swarm, 1d6 + Spirit necrotic damage, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Bone Orchard",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "aoe": {
          "radiusSq": 2
        },
        "executeBonus": true,
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit necrotic damage, double damage at 40% enemy HP or less, heal for half the damage."
      }
    ]
  },
  {
    "id": "paladin_oath_of_annihilation",
    "classId": "paladin",
    "name": "Oath of Annihilation",
    "source": "Sacred Oath",
    "desc": "Ruinous Vow grants +3 damage against bosses, +1 attack, spells cost 1 less MP (minimum 1). Learn Sunder Idol and World's End.",
    "abilities": [
      {
        "level": 1,
        "name": "Ruinous Vow",
        "type": "passive",
        "icon": "🔮",
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "spellCostReduce": 1,
        "desc": "Passive: +3 damage against bosses, +1 attack, spells cost 1 less MP (minimum 1)."
      },
      {
        "level": 5,
        "name": "Sunder Idol",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "guaranteedCrit": true,
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "desc": "Active (3 MP): guaranteed critical strike, −2 enemy AC for 3 turns."
      },
      {
        "level": 10,
        "name": "World's End",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Might force damage, −3 enemy AC for 3 turns, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "sorcerer_doomridden",
    "classId": "sorcerer",
    "name": "Doomridden",
    "source": "Sorcerous Origin",
    "desc": "Ill Omen grants +3 damage against bosses, +2 spell damage, +4 max MP. Learn Omen of Ruin and Ashen Destiny.",
    "abilities": [
      {
        "level": 1,
        "name": "Ill Omen",
        "type": "passive",
        "icon": "💀",
        "bossDmgBonus": 3,
        "spellDmgBonus": 2,
        "bonusMp": 4,
        "desc": "Passive: +3 damage against bosses, +2 spell damage, +4 max MP."
      },
      {
        "level": 5,
        "name": "Omen of Ruin",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "chillTurns": 2,
        "desc": "Active (3 MP): 2d8 + Arcana necrotic damage, −2 enemy AC for 3 turns, −2 enemy attack for 2 turns."
      },
      {
        "level": 10,
        "name": "Ashen Destiny",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "reflectTurns": 3,
        "executeBonus": true,
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 3d6 + Arcana necrotic damage, reflect half of incoming damage for 3 turns, double damage at 40% enemy HP or less, double next spell damage."
      }
    ]
  },
  {
    "id": "warlock_swarm_patron",
    "classId": "warlock",
    "name": "Swarm Patron",
    "source": "Eldritch Pact",
    "desc": "Chitin Pact grants summons deal +2 damage, +2 spell damage, return 3 damage on melee hits. Learn Drone Shield and Devouring Cloud.",
    "abilities": [
      {
        "level": 1,
        "name": "Chitin Pact",
        "type": "passive",
        "icon": "🌿",
        "summonDmgBonus": 2,
        "spellDmgBonus": 2,
        "thornsDmg": 3,
        "desc": "Passive: summons deal +2 damage, +2 spell damage, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Drone Shield",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "swarm",
        "dmgStat": "arcana",
        "shieldTurns": 3,
        "desc": "Active (4 MP, once per combat): summon Conjured Swarm, +3 AC for 3 turns."
      },
      {
        "level": 10,
        "name": "Devouring Cloud",
        "type": "active",
        "icon": "🌿",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "nature",
        "aoe": {
          "radiusSq": 2
        },
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Devouring Cloud"
        },
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana nature damage, 4 damage per turn for 3 turns, heal for half the damage."
      }
    ]
  },
  {
    "id": "arcanist_doomsayer",
    "classId": "arcanist",
    "name": "Doomsayer",
    "source": "Arcane Tradition",
    "desc": "Funeral Rites grants spells cost 1 less MP (minimum 1), +3 damage against bosses, +4 damage against undead. Learn Last Warning and Ninefold Curse.",
    "abilities": [
      {
        "level": 1,
        "name": "Funeral Rites",
        "type": "passive",
        "icon": "💀",
        "spellCostReduce": 1,
        "bossDmgBonus": 3,
        "undeadDmgBonus": 4,
        "desc": "Passive: spells cost 1 less MP (minimum 1), +3 damage against bosses, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Last Warning",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Last Warning"
        },
        "undeadDouble": true,
        "desc": "Active (3 MP): 2d6 + Arcana necrotic damage, 3 damage per turn for 3 turns, double damage to undead."
      },
      {
        "level": 10,
        "name": "Ninefold Curse",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "aoe": {
          "radiusSq": 2
        },
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana necrotic damage, −3 enemy AC for 3 turns, double next spell damage."
      }
    ]
  },
  {
    "id": "arcanist_fey_mage",
    "classId": "arcanist",
    "name": "Fey Mage",
    "source": "Arcane Tradition",
    "desc": "Thistle Magic grants +2 spell damage, +5 ft speed, summons gain 10 HP. Learn Bramble Door and Court of Thorns.",
    "abilities": [
      {
        "level": 1,
        "name": "Thistle Magic",
        "type": "passive",
        "icon": "🌿",
        "spellDmgBonus": 2,
        "bonusSpeedFt": 5,
        "summonHpBonus": 10,
        "desc": "Passive: +2 spell damage, +5 ft speed, summons gain 10 HP."
      },
      {
        "level": 5,
        "name": "Bramble Door",
        "type": "active",
        "icon": "🌿",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "nature",
        "rootTurns": 2,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Arcana nature damage, root for 2 turns, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Court of Thorns",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "fey_hound",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "nature",
        "reflectTurns": 3,
        "desc": "Active (5 MP, once per combat): summon Fey Spellhound, 2d6 + Arcana nature damage, reflect half of incoming damage for 3 turns."
      }
    ]
  },
  {
    "id": "arcanist_vril_caster",
    "classId": "arcanist",
    "name": "Vril Caster",
    "source": "Arcane Tradition",
    "desc": "Living Conduit grants recover 1 MP per turn, +2 spell damage, +6 max HP. Learn Charge Conduit and Vril Cannon.",
    "abilities": [
      {
        "level": 1,
        "name": "Living Conduit",
        "type": "passive",
        "icon": "⚡",
        "mpRegen": 1,
        "spellDmgBonus": 2,
        "bonusHp": 6,
        "desc": "Passive: recover 1 MP per turn, +2 spell damage, +6 max HP."
      },
      {
        "level": 5,
        "name": "Charge Conduit",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "oncePerCombat": true,
        "castingTime": "bonus",
        "restoreMp": 2,
        "empowerNextSpell": true,
        "desc": "Bonus action (3 MP, once per combat): restore 2 MP, double next spell damage."
      },
      {
        "level": 10,
        "name": "Vril Cannon",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "lightning",
        "aoe": {
          "radiusSq": 2
        },
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana lightning damage, −3 enemy AC for 3 turns, push 15 ft."
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_ancestors",
    "classId": "barbarian",
    "name": "Path of the Ancestors",
    "source": "Primal Path",
    "desc": "Kinship grants +6 max HP, summons gain 10 HP, return 3 damage on melee hits. Learn Ancestral Guard and March of Kin.",
    "abilities": [
      {
        "level": 1,
        "name": "Kinship",
        "type": "passive",
        "icon": "🔮",
        "bonusHp": 6,
        "summonHpBonus": 10,
        "thornsDmg": 3,
        "desc": "Passive: +6 max HP, summons gain 10 HP, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Ancestral Guard",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "reflectTurns": 2,
        "grantMoveFt": 15,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Bonus action (3 MP): reflect half of incoming damage for 2 turns, gain 15 ft movement this turn, ward party for 3 turns."
      },
      {
        "level": 10,
        "name": "March of Kin",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "spectral_dead",
        "dmgStat": "might",
        "dmgDice": "2d6",
        "dmgType": "force",
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): summon Spectral Wraith, 2d6 + Might force damage, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "bard_college_of_entropy",
    "classId": "bard",
    "name": "College of Entropy",
    "source": "Bardic College",
    "desc": "Unfinished Cadence grants +5 ft speed, +4 max MP, spells cost 1 less MP (minimum 1). Learn Discordant Chord and Cascade of Chaos.",
    "abilities": [
      {
        "level": 1,
        "name": "Unfinished Cadence",
        "type": "passive",
        "icon": "🔮",
        "bonusSpeedFt": 5,
        "bonusMp": 4,
        "spellCostReduce": 1,
        "desc": "Passive: +5 ft speed, +4 max MP, spells cost 1 less MP (minimum 1)."
      },
      {
        "level": 5,
        "name": "Discordant Chord",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "force",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "restoreLuck": 1,
        "desc": "Active (3 MP): 2d8 + Spirit force damage, −2 enemy AC for 3 turns, restore 1 Luck."
      },
      {
        "level": 10,
        "name": "Cascade of Chaos",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "pushFt": 15,
        "restoreLuck": 1,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit force damage, push 15 ft, restore 1 Luck."
      }
    ]
  },
  {
    "id": "bard_greenleaf_college",
    "classId": "bard",
    "name": "Greenleaf College",
    "source": "Bardic College",
    "desc": "Spring Song grants +3 healing, recover 1 HP per turn, +5 ft speed. Learn Restful Refrain and Briar Ballad.",
    "abilities": [
      {
        "level": 1,
        "name": "Spring Song",
        "type": "passive",
        "icon": "🌿",
        "healBonus": 3,
        "hpRegen": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: +3 healing, recover 1 HP per turn, +5 ft speed."
      },
      {
        "level": 5,
        "name": "Restful Refrain",
        "type": "active",
        "icon": "🌿",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "nature",
        "rootTurns": 2,
        "restoreLuck": 1,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (3 MP): 2d8 + Spirit nature damage, root for 2 turns, restore 1 Luck, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Briar Ballad",
        "type": "active",
        "icon": "🌿",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "nature",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit nature damage, root for 2 turns, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "warrior_clanking_mercenary",
    "classId": "warrior",
    "name": "Clanking Mercenary",
    "source": "Martial Discipline",
    "desc": "Brass Grenades grants +1 attack, +5 bomb damage, take 1 less damage. Thunder charges deal thunder damage and stun for one turn. Learn Boiler Ram and Brass Volley.",
    "abilities": [
      {
        "level": 1,
        "name": "Brass Grenades",
        "type": "active",
        "icon": "🔨",
        "bonusAtk": 1,
        "bombDmgBonus": 5,
        "dmgReduce": 1,
        "desc": "Passive: +1 attack, +5 bomb damage, take 1 less damage. Active (8 MP, anytime): craft an Alchemist’s Bomb. Thunder charges deal thunder damage and stun for one turn.",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "thunder", "stunTurns": 1, "dmgBonus": 1, "dot": null},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Boiler Ram",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "pushFt": 10,
        "desc": "Active (3 MP): 2d8 + Might bludgeoning damage, −2 enemy AC for 3 turns, push 10 ft."
      },
      {
        "level": 10,
        "name": "Brass Volley",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Brass Volley"
        },
        "chillTurns": 3,
        "shieldTurns": 3,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, 4 damage per turn for 3 turns, −2 enemy attack for 3 turns, +3 AC for 3 turns."
      }
    ]
  },
  {
    "id": "warrior_edjet",
    "classId": "warrior",
    "name": "Edjet",
    "source": "Martial Discipline",
    "desc": "Crocodile Mail grants +1 attack, take 1 less damage, +4 damage against undead. Learn Crocodile Grip and Pharaoh's Guard.",
    "abilities": [
      {
        "level": 1,
        "name": "Crocodile Mail",
        "type": "passive",
        "icon": "⚔",
        "bonusAtk": 1,
        "dmgReduce": 1,
        "undeadDmgBonus": 4,
        "desc": "Passive: +1 attack, take 1 less damage, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Crocodile Grip",
        "type": "active",
        "icon": "⚔",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "slashing",
        "rootTurns": 2,
        "pullFt": 10,
        "desc": "Active (3 MP): 2d8 + Might slashing damage, root for 2 turns, pull 10 ft."
      },
      {
        "level": 10,
        "name": "Pharaoh's Guard",
        "type": "active",
        "icon": "⚔",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "undeadDouble": true,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, double damage to undead, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "warrior_ghost_knight",
    "classId": "warrior",
    "name": "Ghost Knight",
    "source": "Martial Discipline",
    "desc": "Spectral Plate grants drain 2 HP on melee hits, +1 AC, +4 damage against undead. Learn Grave Passage and Spectral Squire.",
    "abilities": [
      {
        "level": 1,
        "name": "Spectral Plate",
        "type": "passive",
        "icon": "💀",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bonusAc": 1,
        "undeadDmgBonus": 4,
        "desc": "Passive: drain 2 HP on melee hits, +1 AC, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Grave Passage",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "necrotic",
        "teleportFt": 20,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d6 + Might necrotic damage, blink 20 ft and strike around landing, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Spectral Squire",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "skeleton",
        "dmgStat": "might",
        "dmgDice": "2d6",
        "dmgType": "necrotic",
        "reflectTurns": 3,
        "desc": "Active (5 MP, once per combat): summon Skeletal Warrior, 2d6 + Might necrotic damage, reflect half of incoming damage for 3 turns."
      }
    ]
  },
  {
    "id": "warrior_griffon_knight",
    "classId": "warrior",
    "name": "Griffon Knight",
    "source": "Martial Discipline",
    "desc": "High Saddle grants +5 ft speed, +3 damage against bosses, +6 max HP. Learn Skyhook and Diving Lance.",
    "abilities": [
      {
        "level": 1,
        "name": "High Saddle",
        "type": "passive",
        "icon": "🏹",
        "bonusSpeedFt": 5,
        "bossDmgBonus": 3,
        "bonusHp": 6,
        "desc": "Passive: +5 ft speed, +3 damage against bosses, +6 max HP."
      },
      {
        "level": 5,
        "name": "Skyhook",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "piercing",
        "pullFt": 10,
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2d8 + Might piercing damage, pull 10 ft, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Diving Lance",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "pushFt": 15,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, push 15 ft, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "warrior_shieldbearer",
    "classId": "warrior",
    "name": "Shieldbearer",
    "source": "Martial Discipline",
    "desc": "Braced Stance grants +1 attack, +1 AC, return 3 damage on melee hits. Learn Shield Wall and Hold the Gate.",
    "abilities": [
      {
        "level": 1,
        "name": "Braced Stance",
        "type": "passive",
        "icon": "🔨",
        "bonusAtk": 1,
        "bonusAc": 1,
        "thornsDmg": 3,
        "desc": "Passive: +1 attack, +1 AC, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Shield Wall",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "pushFt": 10,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (3 MP): 2d8 + Might bludgeoning damage, push 10 ft, ward party for 3 turns."
      },
      {
        "level": 10,
        "name": "Hold the Gate",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "stunTurns": 1,
        "reflectTurns": 3,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Might bludgeoning damage, stun for 1 turn, reflect half of incoming damage for 3 turns, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "warrior_sword_dancer",
    "classId": "warrior",
    "name": "Sword-Dancer",
    "source": "Martial Discipline",
    "desc": "Relentless martial artist weaving bonus-action dashes, critical multi-strikes, and ruthless executes.",
    "abilities": [
      {
        "level": 1,
        "name": "Sword-Dancer Stance",
        "type": "passive",
        "icon": "⚔️",
        "critRange": 11,
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: +1 Attack, +5ft Speed, and strikes land Critical Hits on 11+ (2d6)."
      },
      {
        "level": 5,
        "name": "Sword-Dancer Rush",
        "type": "active",
        "castingTime": "bonus",
        "icon": "💨",
        "mp": 2,
        "grantMoveFt": 15,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 2
        },
        "evadeTurns": 2,
        "epicVfx": "epic_blade_storm",
        "desc": "Bonus Action (2 MP): +15ft combat Movement, +3 Attack (2t), & +2 AC Evasion (2t)."
      },
      {
        "level": 10,
        "name": "Sword-Dancer Tempest",
        "type": "active",
        "icon": "⚡",
        "mp": 4,
        "multiStrike": 3,
        "executeBonus": true,
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_execute",
        "desc": "Active (4 MP): Unleash 3 rapid strikes (2x dmg if target <= 40% HP) & shred -2 Enemy AC (3t)!"
      }
    ]
  },
  {
    "id": "paladin_oath_of_thunder",
    "classId": "paladin",
    "name": "Oath of Thunder",
    "source": "Sacred Oath",
    "desc": "Stormforged grants +1 attack, return 3 damage on melee hits, +3 damage against bosses. Learn Storm Hammer and Thunderhead.",
    "abilities": [
      {
        "level": 1,
        "name": "Stormforged",
        "type": "passive",
        "icon": "⚡",
        "bonusAtk": 1,
        "thornsDmg": 3,
        "bossDmgBonus": 3,
        "desc": "Passive: +1 attack, return 3 damage on melee hits, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Storm Hammer",
        "type": "active",
        "icon": "⚡",
        "mp": 4,
        "oncePerCombat": true,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "lightning",
        "stunTurns": 1,
        "pushFt": 10,
        "grantMoveFt": 15,
        "desc": "Active (4 MP, once per combat): 2d6 + Might lightning damage, stun for 1 turn, push 10 ft, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Thunderhead",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "lightning",
        "aoe": {
          "radiusSq": 2
        },
        "stunTurns": 1,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Might lightning damage, stun for 1 turn, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "ranger_vampire_slayer",
    "classId": "ranger",
    "name": "Vampire Slayer",
    "source": "Wilds Strider",
    "desc": "Silver Edge grants +4 damage against undead, critical hits on 11–12, +5 ft speed. Learn Silver Bolts and Stake the Heart.",
    "abilities": [
      {
        "level": 1,
        "name": "Silver Edge",
        "type": "passive",
        "icon": "☀",
        "undeadDmgBonus": 4,
        "critRange": 11,
        "bonusSpeedFt": 5,
        "desc": "Passive: +4 damage against undead, critical hits on 11–12, +5 ft speed."
      },
      {
        "level": 5,
        "name": "Silver Bolts",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "multiStrike": 2,
        "rangeFt": 40,
        "undeadDouble": true,
        "desc": "Active (3 MP): 2 weapon strikes, double damage to undead."
      },
      {
        "level": 10,
        "name": "Stake the Heart",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "executeBonus": true,
        "undeadDouble": true,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, double damage at 40% enemy HP or less, double damage to undead."
      }
    ]
  },
  {
    "id": "ranger_zobecker_scout",
    "classId": "ranger",
    "name": "Zobecker Scout",
    "source": "Wilds Strider",
    "desc": "Rooftop Runner grants +5 ft speed, +6 max HP, +4 max MP. Learn Rooftop Snare and Scout's Signal.",
    "abilities": [
      {
        "level": 1,
        "name": "Rooftop Runner",
        "type": "passive",
        "icon": "🏹",
        "bonusSpeedFt": 5,
        "bonusHp": 6,
        "bonusMp": 4,
        "desc": "Passive: +5 ft speed, +6 max HP, +4 max MP."
      },
      {
        "level": 5,
        "name": "Rooftop Snare",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "rootTurns": 2,
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2d8 + Agility piercing damage, root for 2 turns, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Scout's Signal",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "rangeFt": 40,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, −3 enemy AC for 3 turns, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "rogue_duelist",
    "classId": "rogue",
    "name": "Duelist",
    "source": "Guild Craft",
    "desc": "Measured Footwork grants critical hits on 11–12, +1 attack, +1 AC. Learn Riposte and Point of Honor.",
    "abilities": [
      {
        "level": 1,
        "name": "Measured Footwork",
        "type": "passive",
        "icon": "🏹",
        "critRange": 11,
        "bonusAtk": 1,
        "bonusAc": 1,
        "desc": "Passive: critical hits on 11–12, +1 attack, +1 AC."
      },
      {
        "level": 5,
        "name": "Riposte",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "guaranteedCrit": true,
        "reflectTurns": 2,
        "desc": "Active (3 MP): guaranteed critical strike, reflect half of incoming damage for 2 turns."
      },
      {
        "level": 10,
        "name": "Point of Honor",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "evadeTurns": 3,
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, +2 AC for 3 turns, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "rogue_fixer",
    "classId": "rogue",
    "name": "Fixer",
    "source": "Guild Craft",
    "desc": "Breach Kit grants critical hits on 11–12, +5 bomb damage, +3 healing. Breach charges deal force damage and expose armor (−1 AC for 3 turns). Learn Lockbreaker and Dirty Work.",
    "abilities": [
      {
        "level": 1,
        "name": "Breach Kit",
        "type": "active",
        "icon": "🧪",
        "critRange": 11,
        "bombDmgBonus": 5,
        "healBonus": 3,
        "desc": "Passive: critical hits on 11–12, +5 bomb damage, +3 healing. Active (8 MP, anytime): craft an Alchemist’s Bomb. Breach charges deal force damage and expose armor (−1 AC for 3 turns).",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "force", "armorShred": {"ac": 1, "turns": 3}, "dot": null},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Lockbreaker",
        "type": "active",
        "icon": "🧪",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "acid",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2d8 + Agility acid damage, −2 enemy AC for 3 turns, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Dirty Work",
        "type": "active",
        "icon": "🧪",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Dirty Work"
        },
        "restoreLuck": 1,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, 4 damage per turn for 3 turns, restore 1 Luck."
      }
    ]
  },
  {
    "id": "rogue_whisper",
    "classId": "rogue",
    "name": "Whisper",
    "source": "Guild Craft",
    "desc": "Quiet Hands grants critical hits on 11–12, +4 max MP, drain 2 HP on melee hits. Learn Stolen Voice and Hush Money.",
    "abilities": [
      {
        "level": 1,
        "name": "Quiet Hands",
        "type": "passive",
        "icon": "🌑",
        "critRange": 11,
        "bonusMp": 4,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "desc": "Passive: critical hits on 11–12, +4 max MP, drain 2 HP on melee hits."
      },
      {
        "level": 5,
        "name": "Stolen Voice",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "shadow",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Stolen Voice"
        },
        "chillTurns": 2,
        "restoreMp": 2,
        "desc": "Active (3 MP): 2d6 + Agility shadow damage, 3 damage per turn for 3 turns, −2 enemy attack for 2 turns, restore 2 MP."
      },
      {
        "level": 10,
        "name": "Hush Money",
        "type": "active",
        "icon": "🌑",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "restoreMp": 3,
        "restoreLuck": 1,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, restore 3 MP, restore 1 Luck."
      }
    ]
  },
  {
    "id": "cleric_apocalypse_domain",
    "classId": "cleric",
    "name": "Apocalypse Domain",
    "source": "Divine Domain",
    "desc": "Endless Cinders grants +4 damage against undead, +3 damage against bosses, return 3 damage on melee hits. Learn Falling Stars and End of Days.",
    "abilities": [
      {
        "level": 1,
        "name": "Endless Cinders",
        "type": "passive",
        "icon": "🔥",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "thornsDmg": 3,
        "desc": "Passive: +4 damage against undead, +3 damage against bosses, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Falling Stars",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "undeadDouble": true,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Spirit fire damage, double damage to undead."
      },
      {
        "level": 10,
        "name": "End of Days",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "End of Days"
        },
        "undeadDouble": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit fire damage, 4 damage per turn for 3 turns, double damage to undead."
      }
    ]
  },
  {
    "id": "cleric_clockwork_domain",
    "classId": "cleric",
    "name": "Clockwork Domain",
    "source": "Divine Domain",
    "desc": "Sacred Gearing grants take 1 less damage, +4 max MP, return 3 damage on melee hits. Learn Clockwork Snare and Cathedral Engine.",
    "abilities": [
      {
        "level": 1,
        "name": "Sacred Gearing",
        "type": "passive",
        "icon": "🔮",
        "dmgReduce": 1,
        "bonusMp": 4,
        "thornsDmg": 3,
        "desc": "Passive: take 1 less damage, +4 max MP, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Clockwork Snare",
        "type": "active",
        "icon": "🔮",
        "mp": 4,
        "oncePerCombat": true,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "rootTurns": 2,
        "stunTurns": 1,
        "desc": "Active (4 MP, once per combat): 2d6 + Spirit force damage, root for 2 turns, stun for 1 turn."
      },
      {
        "level": 10,
        "name": "Cathedral Engine",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "eldritch_servitor",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "force",
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): summon Eldritch Servitor, 2d6 + Spirit force damage, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_travel_domain",
    "classId": "cleric",
    "name": "Travel Domain",
    "source": "Divine Domain",
    "desc": "Pilgrim's Sandals grants +5 ft speed, +4 damage against undead, +3 healing. Learn Pilgrim's Road and Cross the Horizon.",
    "abilities": [
      {
        "level": 1,
        "name": "Pilgrim's Sandals",
        "type": "passive",
        "icon": "🔮",
        "bonusSpeedFt": 5,
        "undeadDmgBonus": 4,
        "healBonus": 3,
        "desc": "Passive: +5 ft speed, +4 damage against undead, +3 healing."
      },
      {
        "level": 5,
        "name": "Pilgrim's Road",
        "type": "active",
        "icon": "🛡️",
        "mp": 5,
        "castingTime": "bonus",
        "grantMoveFt": 15,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Bonus action (5 MP): gain 15 ft movement this turn, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Cross the Horizon",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "teleportFt": 25,
        "partyBuff": {
          "turns": 3,
          "healBase": 12,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit force damage, blink 25 ft and strike around landing, heal party for 12 HP, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_void_domain",
    "classId": "cleric",
    "name": "Void Domain",
    "source": "Divine Domain",
    "desc": "Starved Sky grants spells cost 1 less MP (minimum 1), +2 spell damage, drain 2 HP on melee hits. Learn Hollow Star and Event Horizon.",
    "abilities": [
      {
        "level": 1,
        "name": "Starved Sky",
        "type": "passive",
        "icon": "🔮",
        "spellCostReduce": 1,
        "spellDmgBonus": 2,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "desc": "Passive: spells cost 1 less MP (minimum 1), +2 spell damage, drain 2 HP on melee hits."
      },
      {
        "level": 5,
        "name": "Hollow Star",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "force",
        "pullFt": 10,
        "restoreMp": 2,
        "desc": "Active (3 MP): 2d8 + Spirit force damage, pull 10 ft, restore 2 MP."
      },
      {
        "level": 10,
        "name": "Event Horizon",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "stunTurns": 1,
        "pullFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit force damage, stun for 1 turn, pull 15 ft."
      }
    ]
  },
  {
    "id": "druid_circle_of_the_stones",
    "classId": "druid",
    "name": "Circle of the Stones",
    "source": "Primal Circle",
    "desc": "Flint Hide grants take 1 less damage, return 3 damage on melee hits, +3 damage against bosses. Learn Stone Circle and Cairn Awakening.",
    "abilities": [
      {
        "level": 1,
        "name": "Flint Hide",
        "type": "passive",
        "icon": "🔨",
        "dmgReduce": 1,
        "thornsDmg": 3,
        "bossDmgBonus": 3,
        "desc": "Passive: take 1 less damage, return 3 damage on melee hits, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Stone Circle",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "aoe": {
          "radiusSq": 2
        },
        "shieldTurns": 3,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Spirit bludgeoning damage, +3 AC for 3 turns."
      },
      {
        "level": 10,
        "name": "Cairn Awakening",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "reflectTurns": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit bludgeoning damage, root for 2 turns, reflect half of incoming damage for 3 turns."
      }
    ]
  },
  {
    "id": "sorcerer_mazeborn_bloodline",
    "classId": "sorcerer",
    "name": "Mazeborn Bloodline",
    "source": "Sorcerous Origin",
    "desc": "Labyrinthine Heart grants +6 max HP, drain 2 HP on melee hits, return 3 damage on melee hits. Learn Goring Rush and Crimson Labyrinth.",
    "abilities": [
      {
        "level": 1,
        "name": "Labyrinthine Heart",
        "type": "passive",
        "icon": "🏹",
        "bonusHp": 6,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "thornsDmg": 3,
        "desc": "Passive: +6 max HP, drain 2 HP on melee hits, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Goring Rush",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "piercing",
        "pushFt": 10,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Arcana piercing damage, push 10 ft, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Crimson Labyrinth",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "piercing",
        "aoe": {
          "radiusSq": 2
        },
        "pullFt": 15,
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana piercing damage, pull 15 ft, heal for half the damage."
      }
    ]
  },
  {
    "id": "sorcerer_shadow_bloodline",
    "classId": "sorcerer",
    "name": "Shadow Bloodline",
    "source": "Sorcerous Origin",
    "desc": "Umbral Pulse grants drain 2 HP on melee hits, +2 spell damage, +4 max MP. Learn Vein of Night and Blood Eclipse.",
    "abilities": [
      {
        "level": 1,
        "name": "Umbral Pulse",
        "type": "passive",
        "icon": "🌑",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "spellDmgBonus": 2,
        "bonusMp": 4,
        "desc": "Passive: drain 2 HP on melee hits, +2 spell damage, +4 max MP."
      },
      {
        "level": 5,
        "name": "Vein of Night",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "shadow",
        "evadeTurns": 2,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d8 + Arcana shadow damage, +2 AC for 2 turns, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Blood Eclipse",
        "type": "active",
        "icon": "🌑",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "shadow",
        "empowerNextSpell": true,
        "teleportFt": 25,
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): 3d6 + Arcana shadow damage, double next spell damage, blink 25 ft and strike around landing, heal for half the damage."
      }
    ]
  },
  {
    "id": "warlock_the_great_machine",
    "classId": "warlock",
    "name": "The Great Machine",
    "source": "Eldritch Pact",
    "desc": "Iron Covenant grants take 1 less damage, +2 spell damage, summons deal +2 damage. Learn Gear Lock and Factory Reset.",
    "abilities": [
      {
        "level": 1,
        "name": "Iron Covenant",
        "type": "passive",
        "icon": "⚡",
        "dmgReduce": 1,
        "spellDmgBonus": 2,
        "summonDmgBonus": 2,
        "desc": "Passive: take 1 less damage, +2 spell damage, summons deal +2 damage."
      },
      {
        "level": 5,
        "name": "Gear Lock",
        "type": "active",
        "icon": "⚡",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "lightning",
        "rootTurns": 2,
        "restoreMp": 2,
        "desc": "Active (3 MP): 2d8 + Arcana lightning damage, root for 2 turns, restore 2 MP."
      },
      {
        "level": 10,
        "name": "Factory Reset",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "eldritch_servitor",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "lightning",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): summon Eldritch Servitor, 2d6 + Arcana lightning damage, −3 enemy AC for 3 turns."
      }
    ]
  },
  {
    "id": "warlock_the_light_eater",
    "classId": "warlock",
    "name": "The Light Eater",
    "source": "Eldritch Pact",
    "desc": "Sunless Hunger grants drain 2 HP on melee hits, +2 spell damage, +4 damage against undead. Learn Drink the Dawn and Starless Maw.",
    "abilities": [
      {
        "level": 1,
        "name": "Sunless Hunger",
        "type": "passive",
        "icon": "🌑",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "spellDmgBonus": 2,
        "undeadDmgBonus": 4,
        "desc": "Passive: drain 2 HP on melee hits, +2 spell damage, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Drink the Dawn",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "shadow",
        "restoreMp": 2,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d8 + Arcana shadow damage, restore 2 MP, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Starless Maw",
        "type": "active",
        "icon": "🌑",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "shadow",
        "aoe": {
          "radiusSq": 2
        },
        "chillTurns": 3,
        "pullFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana shadow damage, −2 enemy attack for 3 turns, pull 15 ft."
      }
    ]
  },
  {
    "id": "arcanist_angelic_scribe",
    "classId": "arcanist",
    "name": "Angelic Scribe",
    "source": "Arcane Tradition",
    "desc": "Celestial Calligraphy grants spells cost 1 less MP (minimum 1), +4 damage against undead, summons gain 10 HP. Learn Luminous Script and Angelic Concord.",
    "abilities": [
      {
        "level": 1,
        "name": "Celestial Calligraphy",
        "type": "passive",
        "icon": "☀",
        "spellCostReduce": 1,
        "undeadDmgBonus": 4,
        "summonHpBonus": 10,
        "desc": "Passive: spells cost 1 less MP (minimum 1), +4 damage against undead, summons gain 10 HP."
      },
      {
        "level": 5,
        "name": "Luminous Script",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "oncePerCombat": true,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "undeadDouble": true,
        "empowerNextSpell": true,
        "desc": "Active (3 MP, once per combat): 2d8 + Arcana radiant damage, double damage to undead, double next spell damage."
      },
      {
        "level": 10,
        "name": "Angelic Concord",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "celestial_avatar",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "radiant",
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): summon Celestial Avatar, 2d6 + Arcana radiant damage, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "arcanist_school_of_clockwork",
    "classId": "arcanist",
    "name": "School of Clockwork",
    "source": "Arcane Tradition",
    "desc": "Escapement grants recover 1 MP per turn, +4 max MP, return 3 damage on melee hits. Learn Ratchet Bolt and Hourglass Engine.",
    "abilities": [
      {
        "level": 1,
        "name": "Escapement",
        "type": "passive",
        "icon": "🔮",
        "mpRegen": 1,
        "bonusMp": 4,
        "thornsDmg": 3,
        "desc": "Passive: recover 1 MP per turn, +4 max MP, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Ratchet Bolt",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "force",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "restoreMp": 2,
        "desc": "Active (3 MP): 2d8 + Arcana force damage, −2 enemy AC for 3 turns, restore 2 MP."
      },
      {
        "level": 10,
        "name": "Hourglass Engine",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "restoreMp": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana force damage, root for 2 turns, restore 3 MP."
      }
    ]
  },
  {
    "id": "arcanist_doom_croaker",
    "classId": "arcanist",
    "name": "Doom Croaker",
    "source": "Arcane Tradition",
    "desc": "Marsh Venom grants +2 spell damage, return 3 damage on melee hits, drain 2 HP on melee hits. Learn Bog Miasma and Drowning Chorus.",
    "abilities": [
      {
        "level": 1,
        "name": "Marsh Venom",
        "type": "passive",
        "icon": "💀",
        "spellDmgBonus": 2,
        "thornsDmg": 3,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "desc": "Passive: +2 spell damage, return 3 damage on melee hits, drain 2 HP on melee hits."
      },
      {
        "level": 5,
        "name": "Bog Miasma",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Bog Miasma"
        },
        "chillTurns": 2,
        "desc": "Active (3 MP): 2d6 + Arcana necrotic damage, 3 damage per turn for 3 turns, −2 enemy attack for 2 turns."
      },
      {
        "level": 10,
        "name": "Drowning Chorus",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "aoe": {
          "radiusSq": 2
        },
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Drowning Chorus"
        },
        "pullFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana necrotic damage, 4 damage per turn for 3 turns, pull 15 ft."
      }
    ]
  },
  {
    "id": "arcanist_dragon_masks",
    "classId": "arcanist",
    "name": "Dragon Masks",
    "source": "Arcane Tradition",
    "desc": "Scaled Visage grants +1 AC, +2 spell damage, +4 max MP. Learn Mask of Embers and Threefold Visage.",
    "abilities": [
      {
        "level": 1,
        "name": "Scaled Visage",
        "type": "passive",
        "icon": "🔥",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bonusMp": 4,
        "desc": "Passive: +1 AC, +2 spell damage, +4 max MP."
      },
      {
        "level": 5,
        "name": "Mask of Embers",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Mask of Embers"
        },
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2d6 + Arcana fire damage, 3 damage per turn for 3 turns, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Threefold Visage",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "reflectTurns": 3,
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana fire damage, reflect half of incoming damage for 3 turns, double next spell damage."
      }
    ]
  },
  {
    "id": "arcanist_elven_high_magic",
    "classId": "arcanist",
    "name": "Elven High Magic",
    "source": "Arcane Tradition",
    "desc": "Starlit Script grants spells cost 1 less MP (minimum 1), +2 spell damage, +3 healing. Learn Silver Weave and High Conjunction.",
    "abilities": [
      {
        "level": 1,
        "name": "Starlit Script",
        "type": "passive",
        "icon": "✨",
        "spellCostReduce": 1,
        "spellDmgBonus": 2,
        "healBonus": 3,
        "desc": "Passive: spells cost 1 less MP (minimum 1), +2 spell damage, +3 healing."
      },
      {
        "level": 5,
        "name": "Silver Weave",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "oncePerCombat": true,
        "castingTime": "bonus",
        "empowerNextSpell": true,
        "grantMoveFt": 15,
        "desc": "Bonus action (3 MP, once per combat): double next spell damage, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "High Conjunction",
        "type": "active",
        "icon": "✨",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "arcane",
        "aoe": {
          "radiusSq": 2
        },
        "restoreMp": 3,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana arcane damage, restore 3 MP, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "arcanist_geomancy",
    "classId": "arcanist",
    "name": "Geomancy",
    "source": "Arcane Tradition",
    "desc": "Leyline Anchor grants take 1 less damage, +2 spell damage, +6 max HP. Learn Stone Spire and Living Fault.",
    "abilities": [
      {
        "level": 1,
        "name": "Leyline Anchor",
        "type": "passive",
        "icon": "🔨",
        "dmgReduce": 1,
        "spellDmgBonus": 2,
        "bonusHp": 6,
        "desc": "Passive: take 1 less damage, +2 spell damage, +6 max HP."
      },
      {
        "level": 5,
        "name": "Stone Spire",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "bludgeoning",
        "aoe": {
          "radiusSq": 2
        },
        "pushFt": 10,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Arcana bludgeoning damage, push 10 ft."
      },
      {
        "level": 10,
        "name": "Living Fault",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "giant",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "bludgeoning",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): summon Conjured Frost Giant, 2d6 + Arcana bludgeoning damage, −3 enemy AC for 3 turns."
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_hive_tender",
    "classId": "barbarian",
    "name": "Path of the Hive Tender",
    "source": "Primal Path",
    "desc": "Wax Armor grants you +6 max HP and grants summons +16 HP and +2 damage. Hive Call gives you +2 AC while your swarm lives. Learn Honeycomb Prison at level 10.",
    "abilities": [
      {
        "level": 1,
        "name": "Wax Armor",
        "type": "passive",
        "icon": "🌿",
        "summonDmgBonus": 2,
        "bonusHp": 6,
        "summonHpBonus": 16,
        "desc": "Gain +6 max HP. Your summons gain 16 HP and deal +2 damage."
      },
      {
        "level": 5,
        "name": "Hive Call",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "bonus",
        "summonKey": "swarm",
        "dmgStat": "might",
        "grantMoveFt": 15,
        "desc": "Bonus action (4 MP, once per combat): summon Conjured Swarm, gain 15 ft movement this turn. Gain +2 AC while your swarm lives."
      },
      {
        "level": 10,
        "name": "Honeycomb Prison",
        "type": "active",
        "icon": "🌿",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "nature",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Might nature damage, root for 2 turns, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_shadow_chewer",
    "classId": "barbarian",
    "name": "Path of the Shadow Chewer",
    "source": "Primal Path",
    "desc": "Dusk Appetite grants drain 2 HP on melee hits, +5 ft speed, critical hits on 11–12. Learn Gloom Bite and Devour Fear.",
    "abilities": [
      {
        "level": 1,
        "name": "Dusk Appetite",
        "type": "passive",
        "icon": "🌑",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bonusSpeedFt": 5,
        "critRange": 11,
        "desc": "Passive: drain 2 HP on melee hits, +5 ft speed, critical hits on 11–12."
      },
      {
        "level": 5,
        "name": "Gloom Bite",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "multiStrike": 2,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2 weapon strikes, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Devour Fear",
        "type": "active",
        "icon": "🌑",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "evadeTurns": 3,
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, +2 AC for 3 turns, heal for half the damage."
      }
    ]
  },
  {
    "id": "druid_circle_of_roses",
    "classId": "druid",
    "name": "Circle of Roses",
    "source": "Primal Circle",
    "desc": "Thorn Crown grants return 3 damage on melee hits, +3 healing, recover 1 HP per turn. Learn Briar Kiss and Rose Cathedral.",
    "abilities": [
      {
        "level": 1,
        "name": "Thorn Crown",
        "type": "passive",
        "icon": "🏹",
        "thornsDmg": 3,
        "healBonus": 3,
        "hpRegen": 1,
        "desc": "Passive: return 3 damage on melee hits, +3 healing, recover 1 HP per turn."
      },
      {
        "level": 5,
        "name": "Briar Kiss",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Briar Kiss"
        },
        "rootTurns": 2,
        "desc": "Active (3 MP): 2d6 + Spirit piercing damage, 3 damage per turn for 3 turns, root for 2 turns."
      },
      {
        "level": 10,
        "name": "Rose Cathedral",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "aoe": {
          "radiusSq": 2
        },
        "reflectTurns": 3,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit piercing damage, reflect half of incoming damage for 3 turns, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "ranger_grove_warden",
    "classId": "ranger",
    "name": "Grove Warden",
    "source": "Wilds Strider",
    "desc": "Rootbound Pact grants summons gain 10 HP, recover 1 HP per turn, +3 healing. Learn Sapling Guard and Ranger's Refuge.",
    "abilities": [
      {
        "level": 1,
        "name": "Rootbound Pact",
        "type": "passive",
        "icon": "🌿",
        "summonHpBonus": 10,
        "hpRegen": 1,
        "healBonus": 3,
        "desc": "Passive: summons gain 10 HP, recover 1 HP per turn, +3 healing."
      },
      {
        "level": 5,
        "name": "Sapling Guard",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "forest_defender",
        "dmgStat": "agility",
        "desc": "Active (4 MP, once per combat): summon Forest Defender."
      },
      {
        "level": 10,
        "name": "Ranger's Refuge",
        "type": "active",
        "icon": "🛡️",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "bonus",
        "grantMoveFt": 15,
        "partyBuff": {
          "turns": 3,
          "healBase": 12,
          "ac": 3
        },
        "desc": "Bonus action (5 MP, once per combat): gain 15 ft movement this turn, heal party for 12 HP, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "ranger_spear_of_the_weald",
    "classId": "ranger",
    "name": "Spear of the Weald",
    "source": "Wilds Strider",
    "desc": "Barbed Shaft grants +1 attack, return 3 damage on melee hits, recover 1 HP per turn. Learn Barbed Harpoon and Wildwood Phalanx.",
    "abilities": [
      {
        "level": 1,
        "name": "Barbed Shaft",
        "type": "passive",
        "icon": "🏹",
        "bonusAtk": 1,
        "thornsDmg": 3,
        "hpRegen": 1,
        "desc": "Passive: +1 attack, return 3 damage on melee hits, recover 1 HP per turn."
      },
      {
        "level": 5,
        "name": "Barbed Harpoon",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "rootTurns": 2,
        "pullFt": 10,
        "desc": "Active (3 MP): 2d8 + Agility piercing damage, −2 enemy AC for 3 turns, root for 2 turns, pull 10 ft."
      },
      {
        "level": 10,
        "name": "Wildwood Phalanx",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "rangeFt": 40,
        "reflectTurns": 3,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, reflect half of incoming damage for 3 turns, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "arcanist_courser_mage",
    "classId": "arcanist",
    "name": "Courser Mage",
    "source": "Arcane Tradition",
    "desc": "Wind in the Reins grants +5 ft speed, recover 1 MP per turn, +4 max MP. Learn Saddle Slip and Astral Cavalry.",
    "abilities": [
      {
        "level": 1,
        "name": "Wind in the Reins",
        "type": "passive",
        "icon": "🔮",
        "bonusSpeedFt": 5,
        "mpRegen": 1,
        "bonusMp": 4,
        "desc": "Passive: +5 ft speed, recover 1 MP per turn, +4 max MP."
      },
      {
        "level": 5,
        "name": "Saddle Slip",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "grantMoveFt": 15,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Arcana force damage, gain 15 ft movement this turn, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Astral Cavalry",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "nightmare",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "force",
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): summon Conjured Nightmare, 2d6 + Arcana force damage, push 15 ft."
      }
    ]
  },
  {
    "id": "barbarian_path_of_booming_magnificence",
    "classId": "barbarian",
    "name": "Path of Booming Magnificence",
    "source": "Primal Path",
    "desc": "Voice of Kings grants +1 attack, +3 damage against bosses, +6 max HP. Learn Boasting Roar and Resounding Challenge.",
    "abilities": [
      {
        "level": 1,
        "name": "Voice of Kings",
        "type": "passive",
        "icon": "🌩",
        "bonusAtk": 1,
        "bossDmgBonus": 3,
        "bonusHp": 6,
        "desc": "Passive: +1 attack, +3 damage against bosses, +6 max HP."
      },
      {
        "level": 5,
        "name": "Boasting Roar",
        "type": "active",
        "icon": "🌩",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "thunder",
        "aoe": {
          "radiusSq": 2
        },
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Active (3 MP): 2-square radius, 2d6 + Might thunder damage, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Resounding Challenge",
        "type": "active",
        "icon": "🌩",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "stunTurns": 1,
        "chillTurns": 3,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, stun for 1 turn, −2 enemy attack for 3 turns."
      }
    ]
  },
  {
    "id": "barbarian_path_of_hellfire",
    "classId": "barbarian",
    "name": "Path of Hellfire",
    "source": "Primal Path",
    "desc": "Brimstone Veins grants drain 2 HP on melee hits, return 3 damage on melee hits, +3 damage against bosses. Learn Cinder Lash and Infernal Stampede.",
    "abilities": [
      {
        "level": 1,
        "name": "Brimstone Veins",
        "type": "passive",
        "icon": "🔥",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "thornsDmg": 3,
        "bossDmgBonus": 3,
        "desc": "Passive: drain 2 HP on melee hits, return 3 damage on melee hits, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Cinder Lash",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "fire",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Cinder Lash"
        },
        "pullFt": 10,
        "desc": "Active (3 MP): 2d6 + Might fire damage, 3 damage per turn for 3 turns, pull 10 ft."
      },
      {
        "level": 10,
        "name": "Infernal Stampede",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "nightmare",
        "dmgStat": "might",
        "dmgDice": "2d6",
        "dmgType": "fire",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Infernal Stampede"
        },
        "desc": "Active (5 MP, once per combat): summon Conjured Nightmare, 2d6 + Might fire damage, 4 damage per turn for 3 turns."
      }
    ]
  },
  {
    "id": "barbarian_path_of_mistwood",
    "classId": "barbarian",
    "name": "Path of Mistwood",
    "source": "Primal Path",
    "desc": "Mistwalker grants +5 ft speed, +1 AC, take 1 less damage. Learn Fogbound Assault and Vanishing Trail.",
    "abilities": [
      {
        "level": 1,
        "name": "Mistwalker",
        "type": "passive",
        "icon": "🌿",
        "bonusSpeedFt": 5,
        "bonusAc": 1,
        "dmgReduce": 1,
        "desc": "Passive: +5 ft speed, +1 AC, take 1 less damage."
      },
      {
        "level": 5,
        "name": "Fogbound Assault",
        "type": "active",
        "icon": "🌿",
        "mp": 3,
        "multiStrike": 2,
        "chillTurns": 2,
        "desc": "Active (3 MP): 2 weapon strikes, −2 enemy attack for 2 turns."
      },
      {
        "level": 10,
        "name": "Vanishing Trail",
        "type": "active",
        "icon": "🌿",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "nature",
        "rootTurns": 2,
        "teleportFt": 25,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Might nature damage, root for 2 turns, blink 25 ft and strike around landing, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_dragon",
    "classId": "barbarian",
    "name": "Path of the Dragon",
    "source": "Primal Path",
    "desc": "Wyrmblood grants +6 max HP, +3 damage against bosses, return 3 damage on melee hits. Learn Raking Claws and Wyrm Crash.",
    "abilities": [
      {
        "level": 1,
        "name": "Wyrmblood",
        "type": "passive",
        "icon": "🔥",
        "bonusHp": 6,
        "bossDmgBonus": 3,
        "thornsDmg": 3,
        "desc": "Passive: +6 max HP, +3 damage against bosses, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Raking Claws",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "multiStrike": 2,
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Raking Claws"
        },
        "desc": "Active (3 MP): 2 weapon strikes, 3 damage per turn for 3 turns."
      },
      {
        "level": 10,
        "name": "Wyrm Crash",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "fire",
        "stunTurns": 1,
        "pushFt": 15,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3d6 + Might fire damage, stun for 1 turn, push 15 ft, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_herald",
    "classId": "barbarian",
    "name": "Path of the Herald",
    "source": "Primal Path",
    "desc": "Battle Standard grants +5 ft speed, +1 attack, +3 damage against bosses. Learn Herald's Rush and Sky Trumpet.",
    "abilities": [
      {
        "level": 1,
        "name": "Battle Standard",
        "type": "passive",
        "icon": "⚡",
        "bonusSpeedFt": 5,
        "bonusAtk": 1,
        "bossDmgBonus": 3,
        "desc": "Passive: +5 ft speed, +1 attack, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Herald's Rush",
        "type": "active",
        "icon": "⚡",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "lightning",
        "teleportFt": 20,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Active (3 MP): 2d6 + Might lightning damage, blink 20 ft and strike around landing, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Sky Trumpet",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "lightning",
        "aoe": {
          "radiusSq": 2
        },
        "pushFt": 15,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Might lightning damage, push 15 ft, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_inner_eye",
    "classId": "barbarian",
    "name": "Path of the Inner Eye",
    "source": "Primal Path",
    "desc": "Clarity grants critical hits on 11–12, return 3 damage on melee hits, +4 max MP. Learn Mind over Steel and Open the Eye.",
    "abilities": [
      {
        "level": 1,
        "name": "Clarity",
        "type": "passive",
        "icon": "🌀",
        "critRange": 11,
        "thornsDmg": 3,
        "bonusMp": 4,
        "desc": "Passive: critical hits on 11–12, return 3 damage on melee hits, +4 max MP."
      },
      {
        "level": 5,
        "name": "Mind over Steel",
        "type": "active",
        "icon": "🌀",
        "mp": 3,
        "guaranteedCrit": true,
        "evadeTurns": 2,
        "desc": "Active (3 MP): guaranteed critical strike, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Open the Eye",
        "type": "active",
        "icon": "🌀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, −3 enemy AC for 3 turns, stun for 1 turn."
      }
    ]
  },
  {
    "id": "barbarian_path_of_thorns",
    "classId": "barbarian",
    "name": "Path of Thorns",
    "source": "Primal Path",
    "desc": "Briar Skin grants return 3 damage on melee hits, recover 1 HP per turn, +6 max HP. Learn Barbed Hide and Briar Stampede.",
    "abilities": [
      {
        "level": 1,
        "name": "Briar Skin",
        "type": "passive",
        "icon": "🏹",
        "thornsDmg": 3,
        "hpRegen": 1,
        "bonusHp": 6,
        "desc": "Passive: return 3 damage on melee hits, recover 1 HP per turn, +6 max HP."
      },
      {
        "level": 5,
        "name": "Barbed Hide",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "piercing",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Barbed Hide"
        },
        "reflectTurns": 2,
        "desc": "Active (3 MP): 2d6 + Might piercing damage, 3 damage per turn for 3 turns, reflect half of incoming damage for 2 turns."
      },
      {
        "level": 10,
        "name": "Briar Stampede",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "piercing",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Briar Stampede"
        },
        "rootTurns": 2,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3d6 + Might piercing damage, 4 damage per turn for 3 turns, root for 2 turns, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "bard_college_of_echoes",
    "classId": "bard",
    "name": "College of Echoes",
    "source": "Bardic College",
    "desc": "Resonance grants +4 max MP, +3 healing, +2 spell damage. Learn Reprise and Echo Chamber.",
    "abilities": [
      {
        "level": 1,
        "name": "Resonance",
        "type": "passive",
        "icon": "🔮",
        "bonusMp": 4,
        "healBonus": 3,
        "spellDmgBonus": 2,
        "desc": "Passive: +4 max MP, +3 healing, +2 spell damage."
      },
      {
        "level": 5,
        "name": "Reprise",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "restoreMp": 2,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Bonus action (3 MP): restore 2 MP, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Echo Chamber",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "chillTurns": 3,
        "restoreMp": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit force damage, −2 enemy attack for 3 turns, restore 3 MP."
      }
    ]
  },
  {
    "id": "bard_college_of_investigation",
    "classId": "bard",
    "name": "College of Investigation",
    "source": "Bardic College",
    "desc": "Cold Read grants critical hits on 11–12, +5 ft speed, +4 max MP. Learn Expose Clue and Case Closed.",
    "abilities": [
      {
        "level": 1,
        "name": "Cold Read",
        "type": "passive",
        "icon": "🌀",
        "critRange": 11,
        "bonusSpeedFt": 5,
        "bonusMp": 4,
        "desc": "Passive: critical hits on 11–12, +5 ft speed, +4 max MP."
      },
      {
        "level": 5,
        "name": "Expose Clue",
        "type": "active",
        "icon": "🌀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "psychic",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "chillTurns": 2,
        "restoreLuck": 1,
        "desc": "Active (3 MP): 2d8 + Spirit psychic damage, −2 enemy AC for 3 turns, −2 enemy attack for 2 turns, restore 1 Luck."
      },
      {
        "level": 10,
        "name": "Case Closed",
        "type": "active",
        "icon": "🌀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "psychic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "executeBonus": true,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit psychic damage, −3 enemy AC for 3 turns, double damage at 40% enemy HP or less, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "bard_college_of_shadows",
    "classId": "bard",
    "name": "College of Shadows",
    "source": "Bardic College",
    "desc": "Stage Shadow grants drain 2 HP on melee hits, summons gain 10 HP, +5 ft speed. Learn Silhouette Waltz and Shadow Ensemble.",
    "abilities": [
      {
        "level": 1,
        "name": "Stage Shadow",
        "type": "passive",
        "icon": "🌑",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "summonHpBonus": 10,
        "bonusSpeedFt": 5,
        "desc": "Passive: drain 2 HP on melee hits, summons gain 10 HP, +5 ft speed."
      },
      {
        "level": 5,
        "name": "Silhouette Waltz",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "shadow",
        "pullFt": 10,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Spirit shadow damage, pull 10 ft, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Shadow Ensemble",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "spectral_dead",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "shadow",
        "evadeTurns": 3,
        "desc": "Active (5 MP, once per combat): summon Spectral Wraith, 2d6 + Spirit shadow damage, +2 AC for 3 turns."
      }
    ]
  },
  {
    "id": "bard_college_of_sincerity",
    "classId": "bard",
    "name": "College of Sincerity",
    "source": "Bardic College",
    "desc": "Clear Voice grants +3 healing, +1 AC, +4 damage against undead. Learn Honest Verse and Oath of Candor.",
    "abilities": [
      {
        "level": 1,
        "name": "Clear Voice",
        "type": "passive",
        "icon": "☀",
        "healBonus": 3,
        "bonusAc": 1,
        "undeadDmgBonus": 4,
        "desc": "Passive: +3 healing, +1 AC, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Honest Verse",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "chillTurns": 2,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (3 MP): 2d8 + Spirit radiant damage, −2 enemy attack for 2 turns, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Oath of Candor",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 3d8 + Spirit radiant damage, double damage to undead, +3 attack for 3 turns, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "bard_college_of_tactics",
    "classId": "bard",
    "name": "College of Tactics",
    "source": "Bardic College",
    "desc": "War Drums grants +1 attack, +5 ft speed, +4 max MP. Learn Flanking Cue and Grand Strategy.",
    "abilities": [
      {
        "level": 1,
        "name": "War Drums",
        "type": "passive",
        "icon": "🔮",
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "bonusMp": 4,
        "desc": "Passive: +1 attack, +5 ft speed, +4 max MP."
      },
      {
        "level": 5,
        "name": "Flanking Cue",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "force",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Active (3 MP): 2d8 + Spirit force damage, −2 enemy AC for 3 turns, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Grand Strategy",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "restoreLuck": 1,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit force damage, stun for 1 turn, restore 1 Luck, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "bard_college_of_the_cat",
    "classId": "bard",
    "name": "College of the Cat",
    "source": "Bardic College",
    "desc": "Velvet Steps grants critical hits on 11–12, +5 ft speed, summons deal +2 damage. Learn Catstep and Nine Lives.",
    "abilities": [
      {
        "level": 1,
        "name": "Velvet Steps",
        "type": "passive",
        "icon": "⚔",
        "critRange": 11,
        "bonusSpeedFt": 5,
        "summonDmgBonus": 2,
        "desc": "Passive: critical hits on 11–12, +5 ft speed, summons deal +2 damage."
      },
      {
        "level": 5,
        "name": "Catstep",
        "type": "active",
        "icon": "⚔",
        "mp": 3,
        "multiStrike": 2,
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2 weapon strikes, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Nine Lives",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "fey_hound",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "slashing",
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): summon Fey Spellhound, 2d6 + Spirit slashing damage, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "cleric_black_powder_domain",
    "classId": "cleric",
    "name": "Black Powder Domain",
    "source": "Divine Domain",
    "desc": "Temple Arsenal grants +5 bomb damage, +1 attack, +4 damage against undead. Consecrated powder deals radiant damage, doubled against undead. Learn Consecrated Shot and Powder Mass.",
    "abilities": [
      {
        "level": 1,
        "name": "Temple Arsenal",
        "type": "active",
        "icon": "🔥",
        "bombDmgBonus": 5,
        "bonusAtk": 1,
        "undeadDmgBonus": 4,
        "desc": "Passive: +5 bomb damage, +1 attack, +4 damage against undead. Active (8 MP, anytime): craft an Alchemist’s Bomb. Consecrated powder deals radiant damage, doubled against undead.",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "radiant", "undeadDouble": true, "dot": null},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Consecrated Shot",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "fire",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "undeadDouble": true,
        "desc": "Active (3 MP): 2d8 + Spirit fire damage, −2 enemy AC for 3 turns, double damage to undead."
      },
      {
        "level": 10,
        "name": "Powder Mass",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "pushFt": 15,
        "undeadDouble": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit fire damage, push 15 ft, double damage to undead."
      }
    ]
  },
  {
    "id": "cleric_mercy_domain",
    "classId": "cleric",
    "name": "Mercy Domain",
    "source": "Divine Domain",
    "desc": "Gentle Hands grants +3 healing, +1 AC, recover 1 HP per turn. Learn Merciful Stay and Grace Unbound.",
    "abilities": [
      {
        "level": 1,
        "name": "Gentle Hands",
        "type": "passive",
        "icon": "☀",
        "healBonus": 3,
        "bonusAc": 1,
        "hpRegen": 1,
        "desc": "Passive: +3 healing, +1 AC, recover 1 HP per turn."
      },
      {
        "level": 5,
        "name": "Merciful Stay",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "evadeTurns": 2,
        "restoreLuck": 1,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Bonus action (3 MP): +2 AC for 2 turns, restore 1 Luck, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Grace Unbound",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "stunTurns": 1,
        "partyBuff": {
          "turns": 3,
          "healBase": 12,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit radiant damage, stun for 1 turn, heal party for 12 HP, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_portal_domain",
    "classId": "cleric",
    "name": "Portal Domain",
    "source": "Divine Domain",
    "desc": "Door Sense grants +5 ft speed, spells cost 1 less MP (minimum 1), return 3 damage on melee hits. Learn Fold Space and Gate of Exile.",
    "abilities": [
      {
        "level": 1,
        "name": "Door Sense",
        "type": "passive",
        "icon": "🔮",
        "bonusSpeedFt": 5,
        "spellCostReduce": 1,
        "thornsDmg": 3,
        "desc": "Passive: +5 ft speed, spells cost 1 less MP (minimum 1), return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Fold Space",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "restoreMp": 2,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Spirit force damage, restore 2 MP, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Gate of Exile",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "reflectTurns": 3,
        "pullFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit force damage, reflect half of incoming damage for 3 turns, pull 15 ft."
      }
    ]
  },
  {
    "id": "cleric_serpent_domain",
    "classId": "cleric",
    "name": "Serpent Domain",
    "source": "Divine Domain",
    "desc": "Shed Skin grants drain 2 HP on melee hits, critical hits on 11–12, return 3 damage on melee hits. Learn Venom Fang and Serpent Coil.",
    "abilities": [
      {
        "level": 1,
        "name": "Shed Skin",
        "type": "passive",
        "icon": "🧪",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "critRange": 11,
        "thornsDmg": 3,
        "desc": "Passive: drain 2 HP on melee hits, critical hits on 11–12, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Venom Fang",
        "type": "active",
        "icon": "🧪",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "acid",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Venom Fang"
        },
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d6 + Spirit acid damage, 3 damage per turn for 3 turns, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Serpent Coil",
        "type": "active",
        "icon": "🧪",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "acid",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Serpent Coil"
        },
        "rootTurns": 2,
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit acid damage, 4 damage per turn for 3 turns, root for 2 turns, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "cleric_shadow_domain",
    "classId": "cleric",
    "name": "Shadow Domain",
    "source": "Divine Domain",
    "desc": "Dusk Mantle grants +1 AC, +5 ft speed, summons gain 10 HP. Learn Long Shadow and Twilight Pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Dusk Mantle",
        "type": "passive",
        "icon": "🌑",
        "bonusAc": 1,
        "bonusSpeedFt": 5,
        "summonHpBonus": 10,
        "desc": "Passive: +1 AC, +5 ft speed, summons gain 10 HP."
      },
      {
        "level": 5,
        "name": "Long Shadow",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "shadow",
        "rootTurns": 2,
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2d8 + Spirit shadow damage, root for 2 turns, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Twilight Pack",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "shadow_mastiff",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "shadow",
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): summon Shadow Mastiff, 2d6 + Spirit shadow damage, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_vermin_domain",
    "classId": "cleric",
    "name": "Vermin Domain",
    "source": "Divine Domain",
    "desc": "Burrow Pact grants summons deal +2 damage, drain 2 HP on melee hits, return 3 damage on melee hits. Learn Rat Plague and Sewer Tide.",
    "abilities": [
      {
        "level": 1,
        "name": "Burrow Pact",
        "type": "passive",
        "icon": "💀",
        "summonDmgBonus": 2,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "thornsDmg": 3,
        "desc": "Passive: summons deal +2 damage, drain 2 HP on melee hits, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Rat Plague",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "swarm",
        "dmgStat": "spirit",
        "dmgDice": "1d6",
        "dmgType": "necrotic",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Rat Plague"
        },
        "desc": "Active (4 MP, once per combat): summon Conjured Swarm, 1d6 + Spirit necrotic damage, 3 damage per turn for 3 turns."
      },
      {
        "level": 10,
        "name": "Sewer Tide",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "aoe": {
          "radiusSq": 2
        },
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "chillTurns": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit necrotic damage, −3 enemy AC for 3 turns, −2 enemy attack for 3 turns."
      }
    ]
  },
  {
    "id": "cleric_wind_domain",
    "classId": "cleric",
    "name": "Wind Domain",
    "source": "Divine Domain",
    "desc": "Fair Winds grants +5 ft speed, return 3 damage on melee hits, +3 healing. Learn Tailwind and Eye of the Gale.",
    "abilities": [
      {
        "level": 1,
        "name": "Fair Winds",
        "type": "passive",
        "icon": "⚡",
        "bonusSpeedFt": 5,
        "thornsDmg": 3,
        "healBonus": 3,
        "desc": "Passive: +5 ft speed, return 3 damage on melee hits, +3 healing."
      },
      {
        "level": 5,
        "name": "Tailwind",
        "type": "active",
        "icon": "⚡",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "lightning",
        "pushFt": 10,
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2d8 + Spirit lightning damage, push 10 ft, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Eye of the Gale",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "lightning",
        "pullFt": 15,
        "teleportFt": 25,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit lightning damage, pull 15 ft, blink 25 ft and strike around landing, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "druid_circle_of_ash",
    "classId": "druid",
    "name": "Circle of Ash",
    "source": "Primal Circle",
    "desc": "Cinder Seed grants recover 1 HP per turn, return 3 damage on melee hits, +2 spell damage. Learn Smoldering Seed and Phoenix Grove.",
    "abilities": [
      {
        "level": 1,
        "name": "Cinder Seed",
        "type": "passive",
        "icon": "🔥",
        "hpRegen": 1,
        "thornsDmg": 3,
        "spellDmgBonus": 2,
        "desc": "Passive: recover 1 HP per turn, return 3 damage on melee hits, +2 spell damage."
      },
      {
        "level": 5,
        "name": "Smoldering Seed",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "fire",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Smoldering Seed"
        },
        "shieldTurns": 3,
        "desc": "Active (3 MP): 2d6 + Spirit fire damage, 3 damage per turn for 3 turns, +3 AC for 3 turns."
      },
      {
        "level": 10,
        "name": "Phoenix Grove",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Phoenix Grove"
        },
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit fire damage, 4 damage per turn for 3 turns, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "druid_circle_of_bees",
    "classId": "druid",
    "name": "Circle of Bees",
    "source": "Primal Circle",
    "desc": "Royal Jelly grants summons deal +2 damage, summons gain 10 HP, +3 healing. Learn Honey Balm and Queen's Command.",
    "abilities": [
      {
        "level": 1,
        "name": "Royal Jelly",
        "type": "passive",
        "icon": "🏹",
        "summonDmgBonus": 2,
        "summonHpBonus": 10,
        "healBonus": 3,
        "desc": "Passive: summons deal +2 damage, summons gain 10 HP, +3 healing."
      },
      {
        "level": 5,
        "name": "Honey Balm",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "swarm",
        "dmgStat": "spirit",
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (4 MP, once per combat): summon Conjured Swarm, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Queen's Command",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "rootTurns": 2,
        "stunTurns": 1,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit piercing damage, root for 2 turns, stun for 1 turn, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "druid_circle_of_crystals",
    "classId": "druid",
    "name": "Circle of Crystals",
    "source": "Primal Circle",
    "desc": "Crystal Lattice grants take 1 less damage, +1 AC, +2 spell damage. Learn Prism Ward and Shattered Spectrum.",
    "abilities": [
      {
        "level": 1,
        "name": "Crystal Lattice",
        "type": "passive",
        "icon": "☀",
        "dmgReduce": 1,
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "desc": "Passive: take 1 less damage, +1 AC, +2 spell damage."
      },
      {
        "level": 5,
        "name": "Prism Ward",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "reflectTurns": 2,
        "desc": "Active (3 MP): 2d8 + Spirit radiant damage, −2 enemy AC for 3 turns, reflect half of incoming damage for 2 turns."
      },
      {
        "level": 10,
        "name": "Shattered Spectrum",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "aoe": {
          "radiusSq": 2
        },
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "reflectTurns": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit radiant damage, −3 enemy AC for 3 turns, reflect half of incoming damage for 3 turns."
      }
    ]
  },
  {
    "id": "druid_circle_of_sand",
    "classId": "druid",
    "name": "Circle of Sand",
    "source": "Primal Circle",
    "desc": "Dune Stride grants +5 ft speed, take 1 less damage, +6 max HP. Learn Sandblast and Glass Dunes.",
    "abilities": [
      {
        "level": 1,
        "name": "Dune Stride",
        "type": "passive",
        "icon": "🏹",
        "bonusSpeedFt": 5,
        "dmgReduce": 1,
        "bonusHp": 6,
        "desc": "Passive: +5 ft speed, take 1 less damage, +6 max HP."
      },
      {
        "level": 5,
        "name": "Sandblast",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "chillTurns": 2,
        "pushFt": 10,
        "desc": "Active (3 MP): 2d8 + Spirit piercing damage, −2 enemy attack for 2 turns, push 10 ft."
      },
      {
        "level": 10,
        "name": "Glass Dunes",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "aoe": {
          "radiusSq": 2
        },
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "rootTurns": 2,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Spirit piercing damage, −3 enemy AC for 3 turns, root for 2 turns."
      }
    ]
  },
  {
    "id": "druid_circle_of_the_green",
    "classId": "druid",
    "name": "Circle of the Green",
    "source": "Primal Circle",
    "desc": "Green Blood grants recover 1 HP per turn, +1 AC, return 3 damage on melee hits. Learn Canopy Shelter and Verdant Rise.",
    "abilities": [
      {
        "level": 1,
        "name": "Green Blood",
        "type": "passive",
        "icon": "🌿",
        "hpRegen": 1,
        "bonusAc": 1,
        "thornsDmg": 3,
        "desc": "Passive: recover 1 HP per turn, +1 AC, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Canopy Shelter",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "partyBuff": {
          "turns": 3,
          "healBase": 7,
          "ac": 3
        },
        "desc": "Bonus action (3 MP): heal party for 7 HP, ward party for 3 turns."
      },
      {
        "level": 10,
        "name": "Verdant Rise",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "forest_defender",
        "dmgStat": "spirit",
        "dmgDice": "2d6",
        "dmgType": "nature",
        "rootTurns": 2,
        "desc": "Active (5 MP, once per combat): summon Forest Defender, 2d6 + Spirit nature damage, root for 2 turns."
      }
    ]
  },
  {
    "id": "druid_circle_of_the_shapeless",
    "classId": "druid",
    "name": "Circle of the Shapeless",
    "source": "Primal Circle",
    "desc": "Liquid Bones grants drain 2 HP on melee hits, take 1 less damage, +4 max MP. Learn Flowing Form and Consume Shape.",
    "abilities": [
      {
        "level": 1,
        "name": "Liquid Bones",
        "type": "passive",
        "icon": "🧪",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "dmgReduce": 1,
        "bonusMp": 4,
        "desc": "Passive: drain 2 HP on melee hits, take 1 less damage, +4 max MP."
      },
      {
        "level": 5,
        "name": "Flowing Form",
        "type": "active",
        "icon": "🧪",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "acid",
        "pullFt": 10,
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2d8 + Spirit acid damage, pull 10 ft, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Consume Shape",
        "type": "active",
        "icon": "🧪",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "acid",
        "stunTurns": 1,
        "reflectTurns": 3,
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit acid damage, stun for 1 turn, reflect half of incoming damage for 3 turns, heal for half the damage."
      }
    ]
  },
  {
    "id": "druid_circle_of_wind",
    "classId": "druid",
    "name": "Circle of Wind",
    "source": "Primal Circle",
    "desc": "Airborne grants +5 ft speed, +2 spell damage, +3 damage against bosses. Learn Updraft and Cyclone Dance.",
    "abilities": [
      {
        "level": 1,
        "name": "Airborne",
        "type": "passive",
        "icon": "⚡",
        "bonusSpeedFt": 5,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +5 ft speed, +2 spell damage, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Updraft",
        "type": "active",
        "icon": "⚡",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "lightning",
        "pushFt": 10,
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2d8 + Spirit lightning damage, push 10 ft, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Cyclone Dance",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "lightning",
        "chillTurns": 3,
        "pullFt": 15,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3d6 + Spirit lightning damage, −2 enemy attack for 3 turns, pull 15 ft, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "warrior_ironbreaker",
    "classId": "warrior",
    "name": "Ironbreaker",
    "source": "Martial Discipline",
    "desc": "Siege-breaker vanguard who shatters heavy armor with bonus-action sundering blows and seismic leaps.",
    "abilities": [
      {
        "level": 1,
        "name": "Armor-Cracking Blow",
        "type": "active",
        "castingTime": "bonus",
        "icon": "🔨",
        "mp": 2,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "dmgBonus": 2,
        "bonusAtk": 1,
        "epicVfx": "epic_quake",
        "desc": "Passive: +1 Attack. Bonus Action (2 MP): Sunder enemy defenses (-3 Enemy AC for 3 turns)."
      },
      {
        "level": 5,
        "name": "Earthshaker Leap",
        "type": "active",
        "icon": "💥",
        "mp": 3,
        "teleportFt": 25,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "pushFt": 10,
        "stunTurns": 1,
        "epicVfx": "epic_quake",
        "desc": "Active (3 MP): Leap up to 25ft, smash landing area for 2d6 + Might dmg, push 10ft, & STUN (1t)."
      },
      {
        "level": 10,
        "name": "Titan's Avalanche",
        "type": "active",
        "icon": "🏔️",
        "mp": 5,
        "oncePerCombat": true,
        "aoe": {
          "radiusSq": 2,
          "selfCentered": true,
          "hazard": "gravity",
          "duration": 2,
          "dmgPerTurn": 5,
          "label": "Crater Field"
        },
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "armorShred": {
          "ac": 4,
          "turns": 3
        },
        "partyBuff": {
          "atk": 2,
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP, 1/Combat): Shatter ground around you (3d6 + Might, -4 AC 3t) & rally party (+2 ATK, +2 AC, 3t)."
      }
    ]
  },
  {
    "id": "warrior_buccaneer",
    "classId": "warrior",
    "name": "Buccaneer",
    "source": "Martial Discipline",
    "desc": "Boarding Charges grants critical hits on 11–12, +5 bomb damage, +5 ft speed. Chain shot deals piercing damage and pins foes for 2 turns. Learn Boarding Hook and Plunder.",
    "abilities": [
      {
        "level": 1,
        "name": "Boarding Charges",
        "type": "active",
        "icon": "⚔",
        "critRange": 11,
        "bombDmgBonus": 5,
        "bonusSpeedFt": 5,
        "desc": "Passive: critical hits on 11–12, +5 bomb damage, +5 ft speed. Active (8 MP, anytime): craft an Alchemist’s Bomb. Chain shot deals piercing damage and pins foes for 2 turns.",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "piercing", "rootTurns": 2, "dot": null},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Boarding Hook",
        "type": "active",
        "icon": "⚔",
        "mp": 3,
        "multiStrike": 2,
        "pullFt": 10,
        "desc": "Active (3 MP): 2 weapon strikes, pull 10 ft."
      },
      {
        "level": 10,
        "name": "Plunder",
        "type": "active",
        "icon": "⚔",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "restoreLuck": 1,
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, restore 1 Luck, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "warrior_chaplain",
    "classId": "warrior",
    "name": "Chaplain",
    "source": "Martial Discipline",
    "desc": "Field Ministry grants +4 damage against undead, +3 healing, +6 max HP. Learn Field Dressing and Banner of Hope.",
    "abilities": [
      {
        "level": 1,
        "name": "Field Ministry",
        "type": "passive",
        "icon": "☀",
        "undeadDmgBonus": 4,
        "healBonus": 3,
        "bonusHp": 6,
        "desc": "Passive: +4 damage against undead, +3 healing, +6 max HP."
      },
      {
        "level": 5,
        "name": "Field Dressing",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "multiStrike": 2,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (3 MP): 2 weapon strikes, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Banner of Hope",
        "type": "active",
        "icon": "🛡️",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "bonus",
        "reflectTurns": 3,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Bonus action (5 MP, once per combat): reflect half of incoming damage for 3 turns, +3 attack for 3 turns, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "warrior_legionary",
    "classId": "warrior",
    "name": "Legionary",
    "source": "Martial Discipline",
    "desc": "Shield Drill grants +1 attack, +1 AC, +6 max HP. Learn Phalanx Advance and Imperial Volley.",
    "abilities": [
      {
        "level": 1,
        "name": "Shield Drill",
        "type": "passive",
        "icon": "🏹",
        "bonusAtk": 1,
        "bonusAc": 1,
        "bonusHp": 6,
        "desc": "Passive: +1 attack, +1 AC, +6 max HP."
      },
      {
        "level": 5,
        "name": "Phalanx Advance",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "grantMoveFt": 15,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Bonus action (3 MP): gain 15 ft movement this turn, +2 attack for 3 turns, ward party for 3 turns."
      },
      {
        "level": 10,
        "name": "Imperial Volley",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "pushFt": 15,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, push 15 ft, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "warrior_pugilist",
    "classId": "warrior",
    "name": "Pugilist",
    "source": "Martial Discipline",
    "desc": "Iron Knuckles grants +1 attack, drain 2 HP on melee hits, +6 max HP. Learn Body Blows and Knockout.",
    "abilities": [
      {
        "level": 1,
        "name": "Iron Knuckles",
        "type": "passive",
        "icon": "🔨",
        "bonusAtk": 1,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bonusHp": 6,
        "desc": "Passive: +1 attack, drain 2 HP on melee hits, +6 max HP."
      },
      {
        "level": 5,
        "name": "Body Blows",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "multiStrike": 2,
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "desc": "Active (3 MP): 2 weapon strikes, −2 enemy AC for 3 turns."
      },
      {
        "level": 10,
        "name": "Knockout",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "stunTurns": 1,
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, stun for 1 turn, push 15 ft."
      }
    ]
  },
  {
    "id": "warrior_radiant_pikeman",
    "classId": "warrior",
    "name": "Radiant Pikeman",
    "source": "Martial Discipline",
    "desc": "Sunsteel grants +1 attack, +4 damage against undead, return 3 damage on melee hits. Learn Sun Pike and Dawn Formation.",
    "abilities": [
      {
        "level": 1,
        "name": "Sunsteel",
        "type": "passive",
        "icon": "☀",
        "bonusAtk": 1,
        "undeadDmgBonus": 4,
        "thornsDmg": 3,
        "desc": "Passive: +1 attack, +4 damage against undead, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Sun Pike",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "radiant",
        "pushFt": 10,
        "undeadDouble": true,
        "desc": "Active (3 MP): 2d8 + Might radiant damage, push 10 ft, double damage to undead."
      },
      {
        "level": 10,
        "name": "Dawn Formation",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "radiant",
        "aoe": {
          "radiusSq": 2
        },
        "undeadDouble": true,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Might radiant damage, double damage to undead, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "warrior_timeblade",
    "classId": "warrior",
    "name": "Timeblade",
    "source": "Martial Discipline",
    "desc": "Split Second grants +5 ft speed, +4 max MP, +3 damage against bosses. Learn Phase Cut and Lost Minute.",
    "abilities": [
      {
        "level": 1,
        "name": "Split Second",
        "type": "passive",
        "icon": "🔮",
        "bonusSpeedFt": 5,
        "bonusMp": 4,
        "bossDmgBonus": 3,
        "desc": "Passive: +5 ft speed, +4 max MP, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Phase Cut",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "multiStrike": 2,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2 weapon strikes, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Lost Minute",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "stunTurns": 1,
        "restoreMp": 3,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, stun for 1 turn, restore 3 MP."
      }
    ]
  },
  {
    "id": "monk_tunnel_watcher",
    "classId": "monk",
    "name": "Tunnel Watcher",
    "source": "Monastic Way",
    "desc": "Low Stance grants return 3 damage on melee hits, take 1 less damage, +5 ft speed. Learn Low Passage and Cave In.",
    "abilities": [
      {
        "level": 1,
        "name": "Low Stance",
        "type": "passive",
        "icon": "🔨",
        "thornsDmg": 3,
        "dmgReduce": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: return 3 damage on melee hits, take 1 less damage, +5 ft speed."
      },
      {
        "level": 5,
        "name": "Low Passage",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "bludgeoning",
        "reflectTurns": 2,
        "pullFt": 10,
        "desc": "Active (3 MP): 2d8 + Agility bludgeoning damage, reflect half of incoming damage for 2 turns, pull 10 ft."
      },
      {
        "level": 10,
        "name": "Cave In",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "bludgeoning",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Agility bludgeoning damage, root for 2 turns, push 15 ft."
      }
    ]
  },
  {
    "id": "monk_way_of_concordant_motion",
    "classId": "monk",
    "name": "Way of Concordant Motion",
    "source": "Monastic Way",
    "desc": "Flowing Forms grants +1 AC, +5 ft speed, +3 healing, recover 1 MP per turn. Learn Harmony Steps and Twin Currents.",
    "abilities": [
      {
        "level": 1,
        "name": "Flowing Forms",
        "type": "passive",
        "icon": "🔮",
        "bonusSpeedFt": 5,
        "healBonus": 3,
        "mpRegen": 1,
        "bonusAc": 1,
        "desc": "Passive: +1 AC, +5 ft speed, +3 healing, recover 1 MP per turn."
      },
      {
        "level": 5,
        "name": "Harmony Steps",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "evadeTurns": 2,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Bonus action (3 MP): +2 AC for 2 turns, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Twin Currents",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "teleportFt": 25,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, blink 25 ft and strike around landing, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "monk_way_of_the_dragon",
    "classId": "monk",
    "name": "Way of the Dragon",
    "source": "Monastic Way",
    "desc": "Ember Fist grants +3 damage against bosses, critical hits on 11–12, return 3 damage on melee hits. Learn Dragon Palm and Ascending Coil.",
    "abilities": [
      {
        "level": 1,
        "name": "Ember Fist",
        "type": "passive",
        "icon": "🔥",
        "bossDmgBonus": 3,
        "critRange": 11,
        "thornsDmg": 3,
        "desc": "Passive: +3 damage against bosses, critical hits on 11–12, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Dragon Palm",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "fire",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Dragon Palm"
        },
        "pushFt": 10,
        "desc": "Active (3 MP): 2d6 + Agility fire damage, 3 damage per turn for 3 turns, push 10 ft."
      },
      {
        "level": 10,
        "name": "Ascending Coil",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Ascending Coil"
        },
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, 4 damage per turn for 3 turns, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "monk_way_of_the_humble_elephant",
    "classId": "monk",
    "name": "Way of the Humble Elephant",
    "source": "Monastic Way",
    "desc": "Heavy Step grants take 1 less damage, +6 max HP, +3 healing. Learn Gentle Restraint and Elephant March.",
    "abilities": [
      {
        "level": 1,
        "name": "Heavy Step",
        "type": "passive",
        "icon": "🔨",
        "dmgReduce": 1,
        "bonusHp": 6,
        "healBonus": 3,
        "desc": "Passive: take 1 less damage, +6 max HP, +3 healing."
      },
      {
        "level": 5,
        "name": "Gentle Restraint",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "bludgeoning",
        "rootTurns": 2,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (3 MP): 2d8 + Agility bludgeoning damage, root for 2 turns, ward party for 3 turns."
      },
      {
        "level": 10,
        "name": "Elephant March",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "bludgeoning",
        "aoe": {
          "radiusSq": 2
        },
        "pushFt": 15,
        "grantMoveFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Agility bludgeoning damage, push 15 ft, gain 15 ft movement this turn."
      }
    ]
  },
  {
    "id": "monk_way_of_the_still_waters",
    "classId": "monk",
    "name": "Way of the Still Waters",
    "source": "Monastic Way",
    "desc": "Quiet Mind grants +1 AC, +4 max MP, recover 1 HP per turn. Learn Quiet Pool and Waterfall Palm.",
    "abilities": [
      {
        "level": 1,
        "name": "Quiet Mind",
        "type": "passive",
        "icon": "❄",
        "bonusAc": 1,
        "bonusMp": 4,
        "hpRegen": 1,
        "desc": "Passive: +1 AC, +4 max MP, recover 1 HP per turn."
      },
      {
        "level": 5,
        "name": "Quiet Pool",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "reflectTurns": 2,
        "restoreMp": 2,
        "desc": "Bonus action (3 MP): reflect half of incoming damage for 2 turns, restore 2 MP."
      },
      {
        "level": 10,
        "name": "Waterfall Palm",
        "type": "active",
        "icon": "❄",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "frost",
        "stunTurns": 1,
        "pushFt": 15,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 3d6 + Agility frost damage, stun for 1 turn, push 15 ft, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "monk_way_of_the_tipsy_monkey",
    "classId": "monk",
    "name": "Way of the Tipsy Monkey",
    "source": "Monastic Way",
    "desc": "Drunken Sway grants +5 ft speed, +6 max HP, drain 2 HP on melee hits. Learn Stumbling Guard and Wild Tumble.",
    "abilities": [
      {
        "level": 1,
        "name": "Drunken Sway",
        "type": "passive",
        "icon": "🔨",
        "bonusSpeedFt": 5,
        "bonusHp": 6,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "desc": "Passive: +5 ft speed, +6 max HP, drain 2 HP on melee hits."
      },
      {
        "level": 5,
        "name": "Stumbling Guard",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "reflectTurns": 2,
        "evadeTurns": 2,
        "desc": "Bonus action (3 MP): reflect half of incoming damage for 2 turns, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Wild Tumble",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "restoreLuck": 1,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, restore 1 Luck, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "monk_way_of_the_unerring_arrow",
    "classId": "monk",
    "name": "Way of the Unerring Arrow",
    "source": "Monastic Way",
    "desc": "Steady Draw grants critical hits on 11–12, +3 damage against bosses, +5 ft speed. Bow shots ignore half cover. Learn Seeking Shaft and Rain of Arrows.",
    "abilities": [
      {
        "level": 1,
        "name": "Steady Draw",
        "type": "passive",
        "icon": "🏹",
        "critRange": 11,
        "bossDmgBonus": 3,
        "bonusSpeedFt": 5,
        "desc": "Passive: critical hits on 11–12, +3 damage against bosses, +5 ft speed. Bow shots ignore half cover."
      },
      {
        "level": 5,
        "name": "Seeking Shaft",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "guaranteedCrit": true,
        "grantMoveFt": 15,
        "desc": "Active (3 MP): guaranteed critical strike, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Rain of Arrows",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "aoe": {
          "radiusSq": 2
        },
        "executeBonus": true,
        "grantMoveFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Agility piercing damage, double damage at 40% enemy HP or less, gain 15 ft movement this turn."
      }
    ]
  },
  {
    "id": "monk_way_of_the_wildcat",
    "classId": "monk",
    "name": "Way of the Wildcat",
    "source": "Monastic Way",
    "desc": "Feral Rhythm grants critical hits on 11–12, return 3 damage on melee hits, +5 ft speed. Learn Pounce and Rending Fury.",
    "abilities": [
      {
        "level": 1,
        "name": "Feral Rhythm",
        "type": "passive",
        "icon": "⚔",
        "critRange": 11,
        "thornsDmg": 3,
        "bonusSpeedFt": 5,
        "desc": "Passive: critical hits on 11–12, return 3 damage on melee hits, +5 ft speed."
      },
      {
        "level": 5,
        "name": "Pounce",
        "type": "active",
        "icon": "⚔",
        "mp": 3,
        "multiStrike": 2,
        "rootTurns": 2,
        "desc": "Active (3 MP): 2 weapon strikes, root for 2 turns."
      },
      {
        "level": 10,
        "name": "Rending Fury",
        "type": "active",
        "icon": "⚔",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Rending Fury"
        },
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, 4 damage per turn for 3 turns, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "paladin_oath_of_dawnwall",
    "classId": "paladin",
    "name": "Oath of the Dawnwall",
    "source": "Sacred Oath",
    "desc": "Sacred bulwark champion anchoring the front line with reflective solar shields and consecrated bastions.",
    "abilities": [
      {
        "level": 1,
        "name": "Ironwall Vow",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "dmgReduce": 2,
        "undeadDmgBonus": 3,
        "desc": "Passive: +2 AC, -2 DMG Taken from all hits, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Radiant Mirror-Shield",
        "type": "active",
        "castingTime": "bonus",
        "icon": "☀️",
        "mp": 3,
        "reflectTurns": 3,
        "partyBuff": {
          "ac": 3,
          "healBase": 6,
          "turns": 3
        },
        "epicVfx": "epic_fortress",
        "desc": "Bonus action (3 MP): Reflect half of incoming damage for 3 turns and ward the party, healing 6 HP."
      },
      {
        "level": 10,
        "name": "Hallowed Bastion",
        "type": "active",
        "icon": "🏰",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "selfCentered": true,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Dawnwall Ward"
        },
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "partyBuff": {
          "ac": 3,
          "healBase": 14,
          "turns": 3
        },
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP, once per combat): Consecrate nearby ground for 2d8 + Spirit radiant damage and 5 per turn for 3 turns. Push foes 10 ft and ward the party, healing 14 HP.",
        "pushFt": 10,
        "oncePerCombat": true
      }
    ]
  },
  {
    "id": "paladin_oath_of_justice",
    "classId": "paladin",
    "name": "Oath of Justice",
    "source": "Sacred Oath",
    "desc": "Sworn Verdict grants +4 damage against undead, +1 AC, +3 damage against bosses. Learn Binding Sentence and Final Appeal.",
    "abilities": [
      {
        "level": 1,
        "name": "Sworn Verdict",
        "type": "passive",
        "icon": "☀",
        "undeadDmgBonus": 4,
        "bonusAc": 1,
        "bossDmgBonus": 3,
        "desc": "Passive: +4 damage against undead, +1 AC, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Binding Sentence",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "radiant",
        "rootTurns": 2,
        "shieldTurns": 3,
        "desc": "Active (3 MP): 2d8 + Might radiant damage, root for 2 turns, +3 AC for 3 turns."
      },
      {
        "level": 10,
        "name": "Final Appeal",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "executeBonus": true,
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, double damage at 40% enemy HP or less, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "paladin_oath_of_safeguarding",
    "classId": "paladin",
    "name": "Oath of Safeguarding",
    "source": "Sacred Oath",
    "desc": "Vigil grants +1 AC, +3 healing, +6 max HP. Learn Rescue Leap and Shelter the Weak.",
    "abilities": [
      {
        "level": 1,
        "name": "Vigil",
        "type": "passive",
        "icon": "🔮",
        "bonusAc": 1,
        "healBonus": 3,
        "bonusHp": 6,
        "desc": "Passive: +1 AC, +3 healing, +6 max HP."
      },
      {
        "level": 5,
        "name": "Rescue Leap",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "force",
        "grantMoveFt": 15,
        "teleportFt": 20,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (3 MP): 2d6 + Might force damage, gain 15 ft movement this turn, blink 20 ft and strike around landing, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Shelter the Weak",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d8",
        "dmgStat": "might",
        "dmgType": "force",
        "reflectTurns": 3,
        "partyBuff": {
          "turns": 3,
          "healBase": 12,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 3d8 + Might force damage, reflect half of incoming damage for 3 turns, heal party for 12 HP, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "paladin_oath_of_the_elements",
    "classId": "paladin",
    "name": "Oath of the Elements",
    "source": "Sacred Oath",
    "desc": "Storm Temper grants return 3 damage on melee hits, +4 max MP, +1 attack. Learn Storm Brand and Elemental Bastion.",
    "abilities": [
      {
        "level": 1,
        "name": "Storm Temper",
        "type": "passive",
        "icon": "⚡",
        "thornsDmg": 3,
        "bonusMp": 4,
        "bonusAtk": 1,
        "desc": "Passive: return 3 damage on melee hits, +4 max MP, +1 attack."
      },
      {
        "level": 5,
        "name": "Storm Brand",
        "type": "active",
        "icon": "⚡",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "lightning",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Storm Brand"
        },
        "restoreMp": 2,
        "desc": "Active (3 MP): 2d6 + Might lightning damage, 3 damage per turn for 3 turns, restore 2 MP."
      },
      {
        "level": 10,
        "name": "Elemental Bastion",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "lightning",
        "aoe": {
          "radiusSq": 2
        },
        "shieldTurns": 3,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Might lightning damage, +3 AC for 3 turns, ward party for 3 turns."
      }
    ]
  },
  {
    "id": "paladin_oath_of_the_guardian",
    "classId": "paladin",
    "name": "Oath of the Guardian",
    "source": "Sacred Oath",
    "desc": "Bodyguard grants take 1 less damage, +1 AC, +1 attack. Learn Interpose and Last Rampart.",
    "abilities": [
      {
        "level": 1,
        "name": "Bodyguard",
        "type": "passive",
        "icon": "🔨",
        "dmgReduce": 1,
        "bonusAc": 1,
        "bonusAtk": 1,
        "desc": "Passive: take 1 less damage, +1 AC, +1 attack."
      },
      {
        "level": 5,
        "name": "Interpose",
        "type": "active",
        "icon": "🔨",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "teleportFt": 20,
        "partyBuff": {
          "turns": 3,
          "ac": 3
        },
        "desc": "Active (3 MP): 2d6 + Might bludgeoning damage, blink 20 ft and strike around landing, ward party for 3 turns."
      },
      {
        "level": 10,
        "name": "Last Rampart",
        "type": "active",
        "icon": "🔨",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "aoe": {
          "radiusSq": 2
        },
        "reflectTurns": 3,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Might bludgeoning damage, reflect half of incoming damage for 3 turns, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "paladin_oath_of_the_hearth",
    "classId": "paladin",
    "name": "Oath of the Hearth",
    "source": "Sacred Oath",
    "desc": "Hearth Oath grants +3 healing, return 3 damage on melee hits, +4 max MP. Learn Kindled Blade and Hearthfire Oath.",
    "abilities": [
      {
        "level": 1,
        "name": "Hearth Oath",
        "type": "passive",
        "icon": "🔥",
        "healBonus": 3,
        "thornsDmg": 3,
        "bonusMp": 4,
        "desc": "Passive: +3 healing, return 3 damage on melee hits, +4 max MP."
      },
      {
        "level": 5,
        "name": "Kindled Blade",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "fire",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Kindled Blade"
        },
        "undeadDouble": true,
        "partyBuff": {
          "turns": 3,
          "healBase": 7
        },
        "desc": "Active (3 MP): 2d6 + Might fire damage, 3 damage per turn for 3 turns, double damage to undead, heal party for 7 HP."
      },
      {
        "level": 10,
        "name": "Hearthfire Oath",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Might fire damage, +3 attack for 3 turns, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "paladin_oath_of_the_plaguetouched",
    "classId": "paladin",
    "name": "Oath of the Plaguetouched",
    "source": "Sacred Oath",
    "desc": "Rotten Armor grants drain 2 HP on melee hits, take 1 less damage, +3 damage against bosses. Learn Rotting Smite and Plague Host.",
    "abilities": [
      {
        "level": 1,
        "name": "Rotten Armor",
        "type": "passive",
        "icon": "💀",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "dmgReduce": 1,
        "bossDmgBonus": 3,
        "desc": "Passive: drain 2 HP on melee hits, take 1 less damage, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Rotting Smite",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "guaranteedCrit": true,
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Rotting Smite"
        },
        "desc": "Active (3 MP): guaranteed critical strike, 3 damage per turn for 3 turns."
      },
      {
        "level": 10,
        "name": "Plague Host",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "ghoul",
        "dmgStat": "might",
        "dmgDice": "2d6",
        "dmgType": "necrotic",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Plague Host"
        },
        "desc": "Active (5 MP, once per combat): summon Risen Ghoul, 2d6 + Might necrotic damage, 4 damage per turn for 3 turns."
      }
    ]
  },
  {
    "id": "ranger_briar_trapper",
    "classId": "ranger",
    "name": "Briar Trapper",
    "source": "Wilds Strider",
    "desc": "Cunning frontier trapmaster controlling chokepoints with razor caltrops, pitch-traps, and thorn gales.",
    "abilities": [
      {
        "level": 1,
        "name": "Caltrop Snare",
        "type": "active",
        "castingTime": "bonus",
        "icon": "🕸️",
        "mp": 2,
        "aoe": {
          "radiusSq": 1,
          "hazard": "web",
          "duration": 3,
          "dmgPerTurn": 3,
          "label": "Iron Caltrops"
        },
        "rootTurns": 2,
        "dmgType": "piercing",
        "epicVfx": "epic_nature",
        "desc": "Bonus Action (2 MP): Scatter Iron Caltrops AoE (3/t, 3t) and ROOT caught foes (0ft move, 2t)."
      },
      {
        "level": 5,
        "name": "Venomous Pitch-Trap",
        "type": "active",
        "icon": "🧪",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "poison",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Venom Mire"
        },
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "poison",
        "epicVfx": "epic_nature",
        "desc": "Active (3 MP): Draw enemies 10 ft into a venom mire for 2d6 + Agility poison damage and 5 per turn for 3 turns.",
        "pullFt": 10
      },
      {
        "level": 10,
        "name": "Thorn-Gale Barrage",
        "type": "active",
        "icon": "🏹",
        "mp": 4,
        "multiStrike": 3,
        "pushFt": 15,
        "rootTurns": 2,
        "dot": {
          "dmg": 5,
          "turns": 3,
          "label": "Barbed Bleed"
        },
        "epicVfx": "epic_barrage",
        "desc": "Active (4 MP): Loose 3 barbed arrows, hurl target back 15ft, ROOT (2t), & Bleed (5/t, 3t)."
      }
    ]
  },
  {
    "id": "ranger_beast_trainer",
    "classId": "ranger",
    "name": "Beast Trainer",
    "source": "Wilds Strider",
    "desc": "Pack Bond grants summons deal +2 damage, +1 attack, summons gain 10 HP. Learn Whistle and Pack Takedown.",
    "abilities": [
      {
        "level": 1,
        "name": "Pack Bond",
        "type": "passive",
        "icon": "🏹",
        "summonDmgBonus": 2,
        "bonusAtk": 1,
        "summonHpBonus": 10,
        "desc": "Passive: summons deal +2 damage, +1 attack, summons gain 10 HP."
      },
      {
        "level": 5,
        "name": "Whistle",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "wolf",
        "dmgStat": "agility",
        "desc": "Active (4 MP, once per combat): summon Timber Wolf."
      },
      {
        "level": 10,
        "name": "Pack Takedown",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "rangeFt": 40,
        "rootTurns": 2,
        "stunTurns": 1,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, root for 2 turns, stun for 1 turn."
      }
    ]
  },
  {
    "id": "ranger_gunslinger",
    "classId": "ranger",
    "name": "Gunslinger",
    "source": "Wilds Strider",
    "desc": "Quickdraw Powder grants critical hits on 11–12, +3 damage against bosses, +5 bomb damage. Quickdraw charges deal immediate piercing damage (+4) instead of burning. Learn Fan the Hammer and Deadeye.",
    "abilities": [
      {
        "level": 1,
        "name": "Quickdraw Powder",
        "type": "active",
        "icon": "🏹",
        "critRange": 11,
        "bossDmgBonus": 3,
        "bombDmgBonus": 5,
        "desc": "Passive: critical hits on 11–12, +3 damage against bosses, +5 bomb damage. Active (8 MP, anytime): craft an Alchemist’s Bomb. Quickdraw charges deal immediate piercing damage (+4) instead of burning.",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "piercing", "dmgBonus": 8, "dot": null},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Fan the Hammer",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "multiStrike": 2,
        "rangeFt": 40,
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "restoreLuck": 1,
        "desc": "Active (3 MP): 2 weapon strikes, −2 enemy AC for 3 turns, restore 1 Luck."
      },
      {
        "level": 10,
        "name": "Deadeye",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, −3 enemy AC for 3 turns, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "ranger_haunted_warden",
    "classId": "ranger",
    "name": "Haunted Warden",
    "source": "Wilds Strider",
    "desc": "Lantern Watch grants summons gain 10 HP, take 1 less damage, +4 damage against undead. Learn Ghost Lantern and Watchful Dead.",
    "abilities": [
      {
        "level": 1,
        "name": "Lantern Watch",
        "type": "passive",
        "icon": "💀",
        "summonHpBonus": 10,
        "dmgReduce": 1,
        "undeadDmgBonus": 4,
        "desc": "Passive: summons gain 10 HP, take 1 less damage, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Ghost Lantern",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "undeadDouble": true,
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2d8 + Agility necrotic damage, −2 enemy attack for 2 turns, double damage to undead, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Watchful Dead",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "spectral_dead",
        "dmgStat": "agility",
        "dmgDice": "2d6",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): summon Spectral Wraith, 2d6 + Agility necrotic damage, −3 enemy AC for 3 turns."
      }
    ]
  },
  {
    "id": "ranger_spirit_usher",
    "classId": "ranger",
    "name": "Spirit Usher",
    "source": "Wilds Strider",
    "desc": "Last Rites grants summons gain 10 HP, +4 damage against undead, +3 healing. Learn Guide the Fallen and Soul Escort.",
    "abilities": [
      {
        "level": 1,
        "name": "Last Rites",
        "type": "passive",
        "icon": "☀",
        "summonHpBonus": 10,
        "undeadDmgBonus": 4,
        "healBonus": 3,
        "desc": "Passive: summons gain 10 HP, +4 damage against undead, +3 healing."
      },
      {
        "level": 5,
        "name": "Guide the Fallen",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "radiant",
        "restoreLuck": 1,
        "undeadDouble": true,
        "desc": "Active (3 MP): 2d8 + Agility radiant damage, restore 1 Luck, double damage to undead."
      },
      {
        "level": 10,
        "name": "Soul Escort",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "spectral_dead",
        "dmgStat": "agility",
        "dmgDice": "2d6",
        "dmgType": "radiant",
        "partyBuff": {
          "turns": 3,
          "healBase": 12
        },
        "desc": "Active (5 MP, once per combat): summon Spectral Wraith, 2d6 + Agility radiant damage, heal party for 12 HP."
      }
    ]
  },
  {
    "id": "ranger_snake_speaker",
    "classId": "ranger",
    "name": "Snake Speaker",
    "source": "Wilds Strider",
    "desc": "Forked Tongue grants critical hits on 11–12, +6 max HP, drain 2 HP on melee hits. Learn Biting Volley and Hypnotic Coil.",
    "abilities": [
      {
        "level": 1,
        "name": "Forked Tongue",
        "type": "passive",
        "icon": "🧪",
        "critRange": 11,
        "bonusHp": 6,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "desc": "Passive: critical hits on 11–12, +6 max HP, drain 2 HP on melee hits."
      },
      {
        "level": 5,
        "name": "Biting Volley",
        "type": "active",
        "icon": "🧪",
        "mp": 3,
        "multiStrike": 2,
        "rangeFt": 40,
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Biting Volley"
        },
        "chillTurns": 2,
        "desc": "Active (3 MP): 2 weapon strikes, 3 damage per turn for 3 turns, −2 enemy attack for 2 turns."
      },
      {
        "level": 10,
        "name": "Hypnotic Coil",
        "type": "active",
        "icon": "🧪",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "acid",
        "rootTurns": 2,
        "stunTurns": 1,
        "chillTurns": 3,
        "desc": "Active (5 MP, once per combat): 3d6 + Agility acid damage, root for 2 turns, stun for 1 turn, −2 enemy attack for 3 turns."
      }
    ]
  },
  {
    "id": "ranger_wasteland_strider",
    "classId": "ranger",
    "name": "Wasteland Strider",
    "source": "Wilds Strider",
    "desc": "Dustwalker grants +5 ft speed, +3 damage against bosses, recover 1 HP per turn. Learn Dust Snare and Mirage Hunt.",
    "abilities": [
      {
        "level": 1,
        "name": "Dustwalker",
        "type": "passive",
        "icon": "🏹",
        "bonusSpeedFt": 5,
        "bossDmgBonus": 3,
        "hpRegen": 1,
        "desc": "Passive: +5 ft speed, +3 damage against bosses, recover 1 HP per turn."
      },
      {
        "level": 5,
        "name": "Dust Snare",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "rootTurns": 2,
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2d8 + Agility piercing damage, −2 enemy AC for 3 turns, root for 2 turns, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Mirage Hunt",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "wolf",
        "dmgStat": "agility",
        "dmgDice": "2d6",
        "dmgType": "piercing",
        "evadeTurns": 3,
        "desc": "Active (5 MP, once per combat): summon Timber Wolf, 2d6 + Agility piercing damage, +2 AC for 3 turns."
      }
    ]
  },
  {
    "id": "rogue_cat_burglar",
    "classId": "rogue",
    "name": "Cat Burglar",
    "source": "Guild Craft",
    "desc": "Soft Soles grants critical hits on 11–12, +5 ft speed, +6 max HP. Learn Window Entry and Silent Getaway.",
    "abilities": [
      {
        "level": 1,
        "name": "Soft Soles",
        "type": "passive",
        "icon": "⚔",
        "critRange": 11,
        "bonusSpeedFt": 5,
        "bonusHp": 6,
        "desc": "Passive: critical hits on 11–12, +5 ft speed, +6 max HP."
      },
      {
        "level": 5,
        "name": "Window Entry",
        "type": "active",
        "icon": "⚔",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "slashing",
        "restoreLuck": 1,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Agility slashing damage, restore 1 Luck, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Silent Getaway",
        "type": "active",
        "icon": "⚔",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "evadeTurns": 3,
        "grantMoveFt": 15,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, +2 AC for 3 turns, gain 15 ft movement this turn."
      }
    ]
  },
  {
    "id": "rogue_dawn_blade",
    "classId": "rogue",
    "name": "Dawn Blade",
    "source": "Guild Craft",
    "desc": "Sunrise Drill grants +4 damage against undead, critical hits on 11–12, +3 healing. Learn First Light and Daybreak.",
    "abilities": [
      {
        "level": 1,
        "name": "Sunrise Drill",
        "type": "passive",
        "icon": "☀",
        "undeadDmgBonus": 4,
        "critRange": 11,
        "healBonus": 3,
        "desc": "Passive: +4 damage against undead, critical hits on 11–12, +3 healing."
      },
      {
        "level": 5,
        "name": "First Light",
        "type": "active",
        "icon": "☀",
        "mp": 3,
        "multiStrike": 2,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Active (3 MP): 2 weapon strikes, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Daybreak",
        "type": "active",
        "icon": "☀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "undeadDouble": true,
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, double damage to undead, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "rogue_sapper",
    "classId": "rogue",
    "name": "Sapper",
    "source": "Guild Craft",
    "desc": "Siege Kit grants +5 bomb damage, take 1 less damage, +3 damage against bosses. Siege charges deal acid damage and strip 2 AC for 2 turns. Learn Breach Charge and Demolition.",
    "abilities": [
      {
        "level": 1,
        "name": "Siege Kit",
        "type": "active",
        "icon": "🔥",
        "bombDmgBonus": 5,
        "dmgReduce": 1,
        "bossDmgBonus": 3,
        "desc": "Passive: +5 bomb damage, take 1 less damage, +3 damage against bosses. Active (8 MP, anytime): craft an Alchemist’s Bomb. Siege charges deal acid damage and strip 2 AC for 2 turns.",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "acid", "armorShred": {"ac": 2, "turns": 2}, "dot": null},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Breach Charge",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Agility fire damage, −2 enemy AC for 3 turns, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Demolition",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Demolition"
        },
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Agility fire damage, 4 damage per turn for 3 turns, push 15 ft."
      }
    ]
  },
  {
    "id": "rogue_smuggler",
    "classId": "rogue",
    "name": "Smuggler",
    "source": "Guild Craft",
    "desc": "Hidden Powder grants +5 ft speed, +5 bomb damage, +1 AC. Smoke bombs deal poison damage and reduce enemy attack by 2 for 3 turns. Learn Smoke Screen and Contraband Cache.",
    "abilities": [
      {
        "level": 1,
        "name": "Hidden Powder",
        "type": "active",
        "icon": "🌑",
        "bonusSpeedFt": 5,
        "bombDmgBonus": 5,
        "bonusAc": 1,
        "desc": "Passive: +5 ft speed, +5 bomb damage, +1 AC. Active (8 MP, anytime): craft an Alchemist’s Bomb. Smoke bombs deal poison damage and reduce enemy attack by 2 for 3 turns.",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "poison", "chillTurns": 3, "dot": null},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Smoke Screen",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "shadow",
        "aoe": {
          "radiusSq": 2
        },
        "evadeTurns": 2,
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Agility shadow damage, +2 AC for 2 turns, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Contraband Cache",
        "type": "active",
        "icon": "🌑",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "shadow",
        "restoreMp": 3,
        "restoreLuck": 1,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3d6 + Agility shadow damage, restore 3 MP, restore 1 Luck, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "rogue_soulspy",
    "classId": "rogue",
    "name": "Soulspy",
    "source": "Guild Craft",
    "desc": "Stolen Breath grants drain 2 HP on melee hits, +5 ft speed, +4 damage against undead. Learn Soul Tap and Stolen Secrets.",
    "abilities": [
      {
        "level": 1,
        "name": "Stolen Breath",
        "type": "passive",
        "icon": "💀",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bonusSpeedFt": 5,
        "undeadDmgBonus": 4,
        "desc": "Passive: drain 2 HP on melee hits, +5 ft speed, +4 damage against undead."
      },
      {
        "level": 5,
        "name": "Soul Tap",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d8 + Agility necrotic damage, double damage to undead, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Stolen Secrets",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "restoreLuck": 1,
        "teleportFt": 25,
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): 3d6 + Agility necrotic damage, restore 1 Luck, blink 25 ft and strike around landing, heal for half the damage."
      }
    ]
  },
  {
    "id": "rogue_underfoot",
    "classId": "rogue",
    "name": "Underfoot",
    "source": "Guild Craft",
    "desc": "Small Target grants +5 ft speed, critical hits on 11–12, +1 AC. Learn Tripwire and Giant Killer.",
    "abilities": [
      {
        "level": 1,
        "name": "Small Target",
        "type": "passive",
        "icon": "🏹",
        "bonusSpeedFt": 5,
        "critRange": 11,
        "bonusAc": 1,
        "desc": "Passive: +5 ft speed, critical hits on 11–12, +1 AC."
      },
      {
        "level": 5,
        "name": "Tripwire",
        "type": "active",
        "icon": "🏹",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "rootTurns": 2,
        "restoreLuck": 1,
        "grantMoveFt": 15,
        "desc": "Active (3 MP): 2d8 + Agility piercing damage, root for 2 turns, restore 1 Luck, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Giant Killer",
        "type": "active",
        "icon": "🏹",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "executeBonus": true,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): guaranteed critical strike, double damage at 40% enemy HP or less, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "sorcerer_spellweaver_savant",
    "classId": "sorcerer",
    "name": "Spellweaver Savant",
    "source": "Sorcerous Origin",
    "desc": "Arcane prodigy reducing spell costs, chaining free-MP overcharges, and bending mana into singularities.",
    "abilities": [
      {
        "level": 1,
        "name": "Effortless Weaving",
        "type": "passive",
        "icon": "✨",
        "spellCostReduce": 1,
        "bonusMp": 3,
        "mpRegen": 1,
        "desc": "Passive: +3 Max MP, +1 MP/Turn Regen, and all Spells cost -1 MP (min 1 MP)."
      },
      {
        "level": 5,
        "name": "Twin-Weave Surge",
        "type": "active",
        "castingTime": "bonus",
        "icon": "☄️",
        "mp": 2,
        "restoreMp": 4,
        "empowerNextSpell": true,
        "evadeTurns": 2,
        "epicVfx": "epic_chrono",
        "desc": "Bonus Action (2 MP): Restore +4 MP, +2 AC (2t), & DOUBLE the damage of your next Spell!"
      },
      {
        "level": 10,
        "name": "Prismatic Singularity",
        "type": "active",
        "icon": "🌌",
        "mp": 6,
        "aoe": {
          "radiusSq": 2,
          "hazard": "gravity",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Mana Vortex"
        },
        "dmgDice": "3d8",
        "dmgStat": "arcana",
        "dmgType": "force",
        "pullFt": 15,
        "stunTurns": 1,
        "empowerNextSpell": true,
        "epicVfx": "epic_void_rift",
        "desc": "Active (6 MP): Collapse a Mana Vortex (3d8 + Arcana force, pull 15ft, STUN 1t) & double next Spell!"
      }
    ]
  },
  {
    "id": "sorcerer_black_powder_sorcery",
    "classId": "sorcerer",
    "name": "Black Powder Sorcery",
    "source": "Sorcerous Origin",
    "desc": "Volatile Blood grants +5 bomb damage, +2 spell damage, return 3 damage on melee hits. Volatile fire burns for 3 damage each turn for 2 turns. Learn Flash Powder and Detonation.",
    "abilities": [
      {
        "level": 1,
        "name": "Volatile Blood",
        "type": "active",
        "icon": "🔥",
        "bombDmgBonus": 5,
        "spellDmgBonus": 2,
        "thornsDmg": 3,
        "desc": "Passive: +5 bomb damage, +2 spell damage, return 3 damage on melee hits. Active (8 MP, anytime): craft an Alchemist’s Bomb. Volatile fire burns for 3 damage each turn for 2 turns.",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "fire", "dot": {"dmg": 3, "turns": 2, "label": "Volatile Fire"}},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Flash Powder",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "chillTurns": 2,
        "restoreLuck": 1,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Arcana fire damage, −2 enemy attack for 2 turns, restore 1 Luck."
      },
      {
        "level": 10,
        "name": "Detonation",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Detonation"
        },
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana fire damage, 4 damage per turn for 3 turns, double next spell damage."
      }
    ]
  },
  {
    "id": "sorcerer_cold_blooded",
    "classId": "sorcerer",
    "name": "Cold-Blooded",
    "source": "Sorcerous Origin",
    "desc": "Winter Veins grants drain 2 HP on melee hits, take 1 less damage, +1 AC. Learn Cold Veins and Flash Freeze.",
    "abilities": [
      {
        "level": 1,
        "name": "Winter Veins",
        "type": "passive",
        "icon": "❄",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "dmgReduce": 1,
        "bonusAc": 1,
        "desc": "Passive: drain 2 HP on melee hits, take 1 less damage, +1 AC."
      },
      {
        "level": 5,
        "name": "Cold Veins",
        "type": "active",
        "icon": "❄",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "frost",
        "shieldTurns": 3,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d8 + Arcana frost damage, +3 AC for 3 turns, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Flash Freeze",
        "type": "active",
        "icon": "❄",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "frost",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "stunTurns": 1,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana frost damage, root for 2 turns, stun for 1 turn."
      }
    ]
  },
  {
    "id": "sorcerer_hungering",
    "classId": "sorcerer",
    "name": "Hungering",
    "source": "Sorcerous Origin",
    "desc": "Bottomless Hunger grants drain 2 HP on melee hits, +3 damage against bosses, recover 1 HP per turn. Learn Ravenous Bite and Endless Hunger.",
    "abilities": [
      {
        "level": 1,
        "name": "Bottomless Hunger",
        "type": "passive",
        "icon": "💀",
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bossDmgBonus": 3,
        "hpRegen": 1,
        "desc": "Passive: drain 2 HP on melee hits, +3 damage against bosses, recover 1 HP per turn."
      },
      {
        "level": 5,
        "name": "Ravenous Bite",
        "type": "active",
        "icon": "💀",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "executeBonus": true,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d8 + Arcana necrotic damage, double damage at 40% enemy HP or less, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Endless Hunger",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "ghoul",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.5,
        "desc": "Active (5 MP, once per combat): summon Risen Ghoul, 2d6 + Arcana necrotic damage, heal for half the damage."
      }
    ]
  },
  {
    "id": "sorcerer_resonant_body",
    "classId": "sorcerer",
    "name": "Resonant Body",
    "source": "Sorcerous Origin",
    "desc": "Tuning Fork grants take 1 less damage, return 3 damage on melee hits, +2 spell damage. Learn Harmonic Guard and Shatter Note.",
    "abilities": [
      {
        "level": 1,
        "name": "Tuning Fork",
        "type": "passive",
        "icon": "🌩",
        "dmgReduce": 1,
        "thornsDmg": 3,
        "spellDmgBonus": 2,
        "desc": "Passive: take 1 less damage, return 3 damage on melee hits, +2 spell damage."
      },
      {
        "level": 5,
        "name": "Harmonic Guard",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "reflectTurns": 2,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Bonus action (3 MP): reflect half of incoming damage for 2 turns, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Shatter Note",
        "type": "active",
        "icon": "🌩",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "thunder",
        "aoe": {
          "radiusSq": 2
        },
        "reflectTurns": 3,
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana thunder damage, reflect half of incoming damage for 3 turns, push 15 ft."
      }
    ]
  },
  {
    "id": "sorcerer_rifthopper",
    "classId": "sorcerer",
    "name": "Rifthopper",
    "source": "Sorcerous Origin",
    "desc": "Fracture Step grants +5 ft speed, drain 2 HP on melee hits, +2 spell damage. Learn Rift Cut and Between Worlds.",
    "abilities": [
      {
        "level": 1,
        "name": "Fracture Step",
        "type": "passive",
        "icon": "🔮",
        "bonusSpeedFt": 5,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "spellDmgBonus": 2,
        "desc": "Passive: +5 ft speed, drain 2 HP on melee hits, +2 spell damage."
      },
      {
        "level": 5,
        "name": "Rift Cut",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Rift Cut"
        },
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Arcana force damage, 3 damage per turn for 3 turns, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Between Worlds",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "evadeTurns": 3,
        "empowerNextSpell": true,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3d6 + Arcana force damage, +2 AC for 3 turns, double next spell damage, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "sorcerer_spore_sorcery",
    "classId": "sorcerer",
    "name": "Spore Sorcery",
    "source": "Sorcerous Origin",
    "desc": "Fungal Bloom grants +2 spell damage, recover 1 HP per turn, +3 healing. Learn Spore Cloud and Mycelial Web.",
    "abilities": [
      {
        "level": 1,
        "name": "Fungal Bloom",
        "type": "passive",
        "icon": "🌿",
        "spellDmgBonus": 2,
        "hpRegen": 1,
        "healBonus": 3,
        "desc": "Passive: +2 spell damage, recover 1 HP per turn, +3 healing."
      },
      {
        "level": 5,
        "name": "Spore Cloud",
        "type": "active",
        "icon": "🌿",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "nature",
        "aoe": {
          "radiusSq": 2
        },
        "restoreMp": 2,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Arcana nature damage, restore 2 MP, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Mycelial Web",
        "type": "active",
        "icon": "🌿",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "nature",
        "aoe": {
          "radiusSq": 2
        },
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Mycelial Web"
        },
        "rootTurns": 2,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana nature damage, 4 damage per turn for 3 turns, root for 2 turns."
      }
    ]
  },
  {
    "id": "sorcerer_wastelander",
    "classId": "sorcerer",
    "name": "Wastelander",
    "source": "Sorcerous Origin",
    "desc": "Desert Heart grants +5 ft speed, recover 1 HP per turn, +2 spell damage. Learn Mirage Flask and Scorched Path.",
    "abilities": [
      {
        "level": 1,
        "name": "Desert Heart",
        "type": "passive",
        "icon": "🔥",
        "bonusSpeedFt": 5,
        "hpRegen": 1,
        "spellDmgBonus": 2,
        "desc": "Passive: +5 ft speed, recover 1 HP per turn, +2 spell damage."
      },
      {
        "level": 5,
        "name": "Mirage Flask",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "restoreMp": 2,
        "grantMoveFt": 15,
        "desc": "Bonus action (3 MP): restore 2 MP, gain 15 ft movement this turn."
      },
      {
        "level": 10,
        "name": "Scorched Path",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Scorched Path"
        },
        "pushFt": 15,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3d6 + Arcana fire damage, 4 damage per turn for 3 turns, push 15 ft, blink 25 ft and strike around landing."
      }
    ]
  },
  {
    "id": "warlock_ancient_dragons",
    "classId": "warlock",
    "name": "Ancient Dragons",
    "source": "Eldritch Pact",
    "desc": "First Flame grants +3 damage against bosses, +2 spell damage, return 3 damage on melee hits. Learn Ancient Edict and Dragon King's Wrath.",
    "abilities": [
      {
        "level": 1,
        "name": "First Flame",
        "type": "passive",
        "icon": "🔥",
        "bossDmgBonus": 3,
        "spellDmgBonus": 2,
        "thornsDmg": 3,
        "desc": "Passive: +3 damage against bosses, +2 spell damage, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Ancient Edict",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "dot": {
          "dmg": 3,
          "turns": 3,
          "label": "Ancient Edict"
        },
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Active (3 MP): 2d6 + Arcana fire damage, 3 damage per turn for 3 turns, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Dragon King's Wrath",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "stunTurns": 1,
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana fire damage, stun for 1 turn, push 15 ft."
      }
    ]
  },
  {
    "id": "warlock_animal_lords",
    "classId": "warlock",
    "name": "Animal Lords",
    "source": "Eldritch Pact",
    "desc": "Beast Council grants summons deal +2 damage, summons gain 10 HP, +3 damage against bosses. Learn Alpha Call and Wild Dominion.",
    "abilities": [
      {
        "level": 1,
        "name": "Beast Council",
        "type": "passive",
        "icon": "🏹",
        "summonDmgBonus": 2,
        "summonHpBonus": 10,
        "bossDmgBonus": 3,
        "desc": "Passive: summons deal +2 damage, summons gain 10 HP, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Alpha Call",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "wolf",
        "dmgStat": "arcana",
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Active (4 MP, once per combat): summon Timber Wolf, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Wild Dominion",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "forest_defender",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "piercing",
        "selfBuffAtk": {
          "atk": 3,
          "turns": 3
        },
        "desc": "Active (5 MP, once per combat): summon Forest Defender, 2d6 + Arcana piercing damage, +3 attack for 3 turns."
      }
    ]
  },
  {
    "id": "warlock_hunter_in_darkness",
    "classId": "warlock",
    "name": "Hunter in Darkness",
    "source": "Eldritch Pact",
    "desc": "Keen Scent grants critical hits on 11–12, drain 2 HP on melee hits, +3 damage against bosses. Learn Mark Prey and Midnight Pursuit.",
    "abilities": [
      {
        "level": 1,
        "name": "Keen Scent",
        "type": "passive",
        "icon": "🌑",
        "critRange": 11,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "bossDmgBonus": 3,
        "desc": "Passive: critical hits on 11–12, drain 2 HP on melee hits, +3 damage against bosses."
      },
      {
        "level": 5,
        "name": "Mark Prey",
        "type": "active",
        "icon": "🌑",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "shadow",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "evadeTurns": 2,
        "desc": "Active (3 MP): 2d8 + Arcana shadow damage, −2 enemy AC for 3 turns, +2 AC for 2 turns."
      },
      {
        "level": 10,
        "name": "Midnight Pursuit",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "shadow_mastiff",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "shadow",
        "executeBonus": true,
        "desc": "Active (5 MP, once per combat): summon Shadow Mastiff, 2d6 + Arcana shadow damage, double damage at 40% enemy HP or less."
      }
    ]
  },
  {
    "id": "warlock_old_wood",
    "classId": "warlock",
    "name": "Old Wood",
    "source": "Eldritch Pact",
    "desc": "Ancient Bark grants recover 1 HP per turn, take 1 less damage, return 3 damage on melee hits. Learn Heartwood and Ancient Roots.",
    "abilities": [
      {
        "level": 1,
        "name": "Ancient Bark",
        "type": "passive",
        "icon": "🌿",
        "hpRegen": 1,
        "dmgReduce": 1,
        "thornsDmg": 3,
        "desc": "Passive: recover 1 HP per turn, take 1 less damage, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Heartwood",
        "type": "active",
        "icon": "🌿",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "nature",
        "reflectTurns": 2,
        "lifeDrainPct": 0.5,
        "desc": "Active (3 MP): 2d8 + Arcana nature damage, reflect half of incoming damage for 2 turns, heal for half the damage."
      },
      {
        "level": 10,
        "name": "Ancient Roots",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "forest_defender",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "nature",
        "reflectTurns": 3,
        "desc": "Active (5 MP, once per combat): summon Forest Defender, 2d6 + Arcana nature damage, reflect half of incoming damage for 3 turns."
      }
    ]
  },
  {
    "id": "warlock_primordial",
    "classId": "warlock",
    "name": "Primordial",
    "source": "Eldritch Pact",
    "desc": "Raw Creation grants +2 spell damage, +6 max HP, return 3 damage on melee hits. Learn Primal Pulse and Titan Unbound.",
    "abilities": [
      {
        "level": 1,
        "name": "Raw Creation",
        "type": "passive",
        "icon": "🔮",
        "spellDmgBonus": 2,
        "bonusHp": 6,
        "thornsDmg": 3,
        "desc": "Passive: +2 spell damage, +6 max HP, return 3 damage on melee hits."
      },
      {
        "level": 5,
        "name": "Primal Pulse",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "aoe": {
          "radiusSq": 2
        },
        "reflectTurns": 2,
        "desc": "Active (3 MP): 2-square radius, 2d6 + Arcana force damage, reflect half of incoming damage for 2 turns."
      },
      {
        "level": 10,
        "name": "Titan Unbound",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "giant",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "force",
        "pushFt": 15,
        "desc": "Active (5 MP, once per combat): summon Conjured Frost Giant, 2d6 + Arcana force damage, push 15 ft."
      }
    ]
  },
  {
    "id": "warlock_wyrdweaver",
    "classId": "warlock",
    "name": "Wyrdweaver",
    "source": "Eldritch Pact",
    "desc": "Fate Loom grants spells cost 1 less MP (minimum 1), return 3 damage on melee hits, +4 max MP. Learn Knot of Fate and Fate Unraveled.",
    "abilities": [
      {
        "level": 1,
        "name": "Fate Loom",
        "type": "passive",
        "icon": "✨",
        "spellCostReduce": 1,
        "thornsDmg": 3,
        "bonusMp": 4,
        "desc": "Passive: spells cost 1 less MP (minimum 1), return 3 damage on melee hits, +4 max MP."
      },
      {
        "level": 5,
        "name": "Knot of Fate",
        "type": "active",
        "icon": "✨",
        "mp": 3,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "arcane",
        "rootTurns": 2,
        "restoreLuck": 1,
        "desc": "Active (3 MP): 2d8 + Arcana arcane damage, root for 2 turns, restore 1 Luck."
      },
      {
        "level": 10,
        "name": "Fate Unraveled",
        "type": "active",
        "icon": "✨",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "arcane",
        "aoe": {
          "radiusSq": 2
        },
        "stunTurns": 1,
        "restoreLuck": 1,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana arcane damage, stun for 1 turn, restore 1 Luck."
      }
    ]
  },
  {
    "id": "arcanist_cantrip_adept",
    "classId": "arcanist",
    "name": "Cantrip Adept",
    "source": "Arcane Tradition",
    "desc": "Practiced Sparks grants spells cost 1 less MP (minimum 1), +2 spell damage, +1 attack. Learn Quick Glyph and Cantrip Cascade.",
    "abilities": [
      {
        "level": 1,
        "name": "Practiced Sparks",
        "type": "passive",
        "icon": "✨",
        "spellCostReduce": 1,
        "spellDmgBonus": 2,
        "bonusAtk": 1,
        "desc": "Passive: spells cost 1 less MP (minimum 1), +2 spell damage, +1 attack."
      },
      {
        "level": 5,
        "name": "Quick Glyph",
        "type": "active",
        "icon": "🛡️",
        "mp": 3,
        "castingTime": "bonus",
        "restoreMp": 2,
        "grantMoveFt": 15,
        "selfBuffAtk": {
          "atk": 2,
          "turns": 3
        },
        "desc": "Bonus action (3 MP): restore 2 MP, gain 15 ft movement this turn, +2 attack for 3 turns."
      },
      {
        "level": 10,
        "name": "Cantrip Cascade",
        "type": "active",
        "icon": "✨",
        "mp": 5,
        "oncePerCombat": true,
        "multiStrike": 3,
        "rangeFt": 40,
        "restoreMp": 3,
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): 3 weapon strikes, restore 3 MP, double next spell damage."
      }
    ]
  },
  {
    "id": "arcanist_familiar_master",
    "classId": "arcanist",
    "name": "Familiar Master",
    "source": "Arcane Tradition",
    "desc": "Shared Essence grants summons gain 10 HP, summons deal +2 damage, +1 AC. Learn Familiar Bond and Twin Pact.",
    "abilities": [
      {
        "level": 1,
        "name": "Shared Essence",
        "type": "passive",
        "icon": "✨",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "bonusAc": 1,
        "desc": "Passive: summons gain 10 HP, summons deal +2 damage, +1 AC."
      },
      {
        "level": 5,
        "name": "Familiar Bond",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "fey_hound",
        "dmgStat": "arcana",
        "desc": "Active (4 MP, once per combat): summon Fey Spellhound."
      },
      {
        "level": 10,
        "name": "Twin Pact",
        "type": "active",
        "icon": "🐾",
        "mp": 5,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "eldritch_servitor",
        "dmgStat": "arcana",
        "dmgDice": "2d6",
        "dmgType": "arcane",
        "empowerNextSpell": true,
        "desc": "Active (5 MP, once per combat): summon Eldritch Servitor, 2d6 + Arcana arcane damage, double next spell damage."
      }
    ]
  },
  {
    "id": "arcanist_gravebinding",
    "classId": "arcanist",
    "name": "Gravebinding",
    "source": "Arcane Tradition",
    "desc": "Bone Compact grants summons gain 10 HP, +4 damage against undead, drain 2 HP on melee hits. Learn Bone Servant and Grave Seal.",
    "abilities": [
      {
        "level": 1,
        "name": "Bone Compact",
        "type": "passive",
        "icon": "💀",
        "summonHpBonus": 10,
        "undeadDmgBonus": 4,
        "lifesteal": 2,
        "meleeDrainOnly": true,
        "desc": "Passive: summons gain 10 HP, +4 damage against undead, drain 2 HP on melee hits."
      },
      {
        "level": 5,
        "name": "Bone Servant",
        "type": "active",
        "icon": "🐾",
        "mp": 4,
        "oncePerCombat": true,
        "castingTime": "action",
        "summonKey": "skeleton",
        "dmgStat": "arcana",
        "desc": "Active (4 MP, once per combat): summon Skeletal Warrior."
      },
      {
        "level": 10,
        "name": "Grave Seal",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "aoe": {
          "radiusSq": 2
        },
        "rootTurns": 2,
        "undeadDouble": true,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana necrotic damage, root for 2 turns, double damage to undead."
      }
    ]
  },
  {
    "id": "arcanist_school_of_black_powder",
    "classId": "arcanist",
    "name": "School of Black Powder",
    "source": "Arcane Tradition",
    "desc": "Runepowder grants +5 bomb damage, +2 spell damage, +4 max MP. Frost charges deal cold damage, root for 1 turn and reduce attack by 2 for 2 turns. Learn Arcane Cartridge and Meteor Battery.",
    "abilities": [
      {
        "level": 1,
        "name": "Runepowder",
        "type": "active",
        "icon": "🔥",
        "bombDmgBonus": 5,
        "spellDmgBonus": 2,
        "bonusMp": 4,
        "desc": "Passive: +5 bomb damage, +2 spell damage, +4 max MP. Active (8 MP, anytime): craft an Alchemist’s Bomb. Frost charges deal cold damage, root for 1 turn and reduce attack by 2 for 2 turns.",
        "ooc": true,
        "mp": 8,
        "bombMod": {"dmgType": "cold", "rootTurns": 1, "chillTurns": 2, "dot": null},
        "craftItem": "alchemist_bomb"
      },
      {
        "level": 5,
        "name": "Arcane Cartridge",
        "type": "active",
        "icon": "🔥",
        "mp": 3,
        "oncePerCombat": true,
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "empowerNextSpell": true,
        "desc": "Active (3 MP, once per combat): 2d8 + Arcana fire damage, −2 enemy AC for 3 turns, double next spell damage."
      },
      {
        "level": 10,
        "name": "Meteor Battery",
        "type": "active",
        "icon": "🔥",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "fire",
        "aoe": {
          "radiusSq": 2
        },
        "pushFt": 15,
        "restoreMp": 3,
        "desc": "Active (5 MP, once per combat): 2-square radius, 3d6 + Arcana fire damage, push 15 ft, restore 3 MP."
      }
    ]
  },
  {
    "id": "arcanist_school_of_liminality",
    "classId": "arcanist",
    "name": "School of Liminality",
    "source": "Arcane Tradition",
    "desc": "Threshold Lore grants spells cost 1 less MP (minimum 1), +5 ft speed, +1 AC. Learn Threshold Step and Door to Nowhere.",
    "abilities": [
      {
        "level": 1,
        "name": "Threshold Lore",
        "type": "passive",
        "icon": "🔮",
        "spellCostReduce": 1,
        "bonusSpeedFt": 5,
        "bonusAc": 1,
        "desc": "Passive: spells cost 1 less MP (minimum 1), +5 ft speed, +1 AC."
      },
      {
        "level": 5,
        "name": "Threshold Step",
        "type": "active",
        "icon": "🔮",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "chillTurns": 2,
        "teleportFt": 20,
        "desc": "Active (3 MP): 2d6 + Arcana force damage, −2 enemy attack for 2 turns, blink 20 ft and strike around landing."
      },
      {
        "level": 10,
        "name": "Door to Nowhere",
        "type": "active",
        "icon": "🔮",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "arcana",
        "dmgType": "force",
        "pullFt": 15,
        "empowerNextSpell": true,
        "teleportFt": 25,
        "desc": "Active (5 MP, once per combat): 3d6 + Arcana force damage, pull 15 ft, double next spell damage, blink 25 ft and strike around landing."
      }
    ]
  }
]);
