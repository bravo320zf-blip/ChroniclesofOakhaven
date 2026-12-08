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
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Dweomercrafter Munitions",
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
        "dmgStat": "spirit",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Spirit acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Spirit blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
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
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Dragonfire"
        },
        "epicVfx": "epic_dragon_breath",
        "desc": "Active (3 MP): Exhale Dragonfire AoE (2d8 + Arcana fire, 5/t 3t) & ignite foe (4/t)."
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
    "desc": "Avenging templar shattering undead & bosses with armor-cracking radiant judgments and self-healing smites.",
    "abilities": [
      {
        "level": 1,
        "name": "Illuminator Zeal",
        "type": "passive",
        "icon": "⚖️",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "desc": "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Bosses."
      },
      {
        "level": 5,
        "name": "Sanctified Verdict",
        "type": "active",
        "icon": "☀️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "undeadDouble": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "epicVfx": "epic_divine",
        "desc": "Active (3 MP): 2d6 + Arcana radiant (2x Undead), shred -3 Enemy AC (3t), & STUN (1t)!"
      },
      {
        "level": 10,
        "name": "Sovereign Smite",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Guaranteed Crit + 2d6 + Arcana radiant (2x Undead/Execute) healing 50% dmg!"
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
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
    "desc": "Planar binder calling otherworldly fiends & celestial forces while raining high-arcane sigils.",
    "abilities": [
      {
        "level": 1,
        "name": "Wyrdsingers Pact-Rune",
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "empowerNextSpell": true,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe (1d8 + Spirit), 2x next Spell dmg, & summon a ranged Barbed Fiend!"
      },
      {
        "level": 10,
        "name": "Wyrdsingers Sovereign Sigil",
        "type": "active",
        "icon": "🌟",
        "mp": 6,
        "oncePerCombat": true,
        "summonKey": "eldritch_servitor",
        "summonCount": 2,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "arcane",
        "chillTurns": 3,
        "epicVfx": "epic_void_rift",
        "desc": "Active (6 MP, 1/Combat): 3d6 + Spirit blast (-2 ATK 3t) & summon TWO flying Eldritch Servitors!"
      }
    ]
  },
  {
    "id": "cleric_angelic_scribe",
    "classId": "cleric",
    "name": "Angelic Scribe",
    "source": "Divine Domain",
    "desc": "Avenging templar shattering undead & bosses with armor-cracking radiant judgments and self-healing smites.",
    "abilities": [
      {
        "level": 1,
        "name": "Angelic Scribe Zeal",
        "type": "passive",
        "icon": "⚖️",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "desc": "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Bosses."
      },
      {
        "level": 5,
        "name": "Sanctified Verdict",
        "type": "active",
        "icon": "☀️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "epicVfx": "epic_divine",
        "desc": "Active (3 MP): 2d6 + Spirit radiant (2x Undead), shred -3 Enemy AC (3t), & STUN (1t)!"
      },
      {
        "level": 10,
        "name": "Sovereign Smite",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Guaranteed Crit + 2d6 + Spirit radiant (2x Undead/Execute) healing 50% dmg!"
      }
    ]
  },
  {
    "id": "cleric_beer_domain",
    "classId": "cleric",
    "name": "Beer Domain",
    "source": "Divine Domain",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Beer Munitions",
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
        "dmgStat": "spirit",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Spirit acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Spirit blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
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
        "summonKey": "fey_hound",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Cat companion!"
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
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Spirit, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "cleric_dragon_domain",
    "classId": "cleric",
    "name": "Dragon Domain",
    "source": "Divine Domain",
    "desc": "Draconic fury channeling sweeping breath cones, blazing ground zones, and boss-slaying ferocity.",
    "abilities": [
      {
        "level": 1,
        "name": "Dragon Scales",
        "type": "passive",
        "icon": "🐉",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +1 AC, +2 Spell DMG, and +3 DMG vs Boss monsters."
      },
      {
        "level": 5,
        "name": "Dragon Breath",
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Dragonfire"
        },
        "epicVfx": "epic_dragon_breath",
        "desc": "Active (3 MP): Exhale Dragonfire AoE (2d8 + Spirit fire, 5/t 3t) & ignite foe (4/t)."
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "pushFt": 10,
        "partyBuff": {
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP, 1/Combat): Critical strike + 3d6 + Spirit fire, shove 10ft, & party +3 ATK (3t)!"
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
    "desc": "Sanguine Hunger specialist who drains life force on hit, shrouds the earth in crimson mist, and feasts on wounded foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Hunger Thirst",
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
          "label": "Hunger Blight"
        },
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Hunger Blight AoE (2d6 + Spirit necrotic, 4/t 3t) & drain 60% dmg as HP."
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
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.75,
        "epicVfx": "epic_execute",
        "desc": "Active (5 MP, 1/Combat): Critical strike + 2d6 + Spirit necrotic (2x <= 40% HP) draining 75% as HP!"
      }
    ]
  },
  {
    "id": "cleric_hunting_domain",
    "classId": "cleric",
    "name": "Hunting Domain",
    "source": "Divine Domain",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Hunting Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Hunting Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "spirit",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Spirit HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Hunting",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Spirit radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "cleric_justice_domain",
    "classId": "cleric",
    "name": "Justice Domain",
    "source": "Divine Domain",
    "desc": "Glacial & tidal tactician freezing enemy movement solid on slick ice fields while bracing behind frost armor.",
    "abilities": [
      {
        "level": 1,
        "name": "Justice Rime-Guard",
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
    "id": "cleric_lust_domain",
    "classId": "cleric",
    "name": "Lust Domain",
    "source": "Divine Domain",
    "desc": "Avenging templar shattering undead & bosses with armor-cracking radiant judgments and self-healing smites.",
    "abilities": [
      {
        "level": 1,
        "name": "Lust Zeal",
        "type": "passive",
        "icon": "⚖️",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "desc": "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Bosses."
      },
      {
        "level": 5,
        "name": "Sanctified Verdict",
        "type": "active",
        "icon": "☀️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "epicVfx": "epic_divine",
        "desc": "Active (3 MP): 2d6 + Spirit radiant (2x Undead), shred -3 Enemy AC (3t), & STUN (1t)!"
      },
      {
        "level": 10,
        "name": "Sovereign Smite",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Guaranteed Crit + 2d6 + Spirit radiant (2x Undead/Execute) healing 50% dmg!"
      }
    ]
  },
  {
    "id": "cleric_moon_domain",
    "classId": "cleric",
    "name": "Moon Domain",
    "source": "Divine Domain",
    "desc": "Blight-weaver of Moon Domain decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Moon Plague-Mark",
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
        "name": "Call Moon Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Moon Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Moon Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Moon Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "cleric_mountain_domain",
    "classId": "cleric",
    "name": "Mountain Domain",
    "source": "Divine Domain",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Mountain Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "spirit",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Spirit dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Spirit HP!"
      }
    ]
  },
  {
    "id": "cleric_ocean_domain",
    "classId": "cleric",
    "name": "Ocean Domain",
    "source": "Divine Domain",
    "desc": "Glacial & tidal tactician freezing enemy movement solid on slick ice fields while bracing behind frost armor.",
    "abilities": [
      {
        "level": 1,
        "name": "Ocean Rime-Guard",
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
    "id": "cleric_prophecy_domain",
    "classId": "cleric",
    "name": "Prophecy Domain",
    "source": "Divine Domain",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Prophecy Quickstep",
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
        "dmgStat": "spirit",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Spirit force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Spirit temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "cleric_speed_domain",
    "classId": "cleric",
    "name": "Speed Domain",
    "source": "Divine Domain",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Speed Quickstep",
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
        "dmgStat": "spirit",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Spirit force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Spirit temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "cleric_time_domain",
    "classId": "cleric",
    "name": "Time Domain",
    "source": "Divine Domain",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Time Quickstep",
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
        "dmgStat": "spirit",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Spirit force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Spirit temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "druid_circle_of_oaks",
    "classId": "druid",
    "name": "Circle of Oaks",
    "source": "Primal Circle",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Oaks Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "spirit",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Spirit dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Spirit HP!"
      }
    ]
  },
  {
    "id": "druid_circle_of_owls",
    "classId": "druid",
    "name": "Circle of Owls",
    "source": "Primal Circle",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Owls Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "spectral_dead",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Owls companion!"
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
        "name": "Alpha Owls Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Spirit, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "warlock_frozen_one",
    "classId": "warlock",
    "name": "Frozen One",
    "source": "Eldritch Pact",
    "desc": "Blight-weaver of Frozen One decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Frozen One Plague-Mark",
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
        "name": "Call Frozen One Husk",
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
        "name": "Frozen One Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Frozen One Rot"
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
        "desc": "Active (5 MP): Flood area with Frozen One Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "warlock_genie_lord",
    "classId": "warlock",
    "name": "Genie Lord",
    "source": "Eldritch Pact",
    "desc": "Planar binder calling otherworldly fiends & celestial forces while raining high-arcane sigils.",
    "abilities": [
      {
        "level": 1,
        "name": "Genie Lord Pact-Rune",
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
        "name": "Genie Lord Sovereign Sigil",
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
    "id": "ranger_griffon_scout",
    "classId": "ranger",
    "name": "Griffon Scout",
    "source": "Wilds Strider",
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Griffon Scout Static",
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
        "dmgStat": "agility",
        "dmgType": "lightning",
        "pushFt": 15,
        "stunTurns": 1,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Crackling arc deals 2d6 + Agility lightning, hurls foe back 15ft, & STUNS (1t)!"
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
        "dmgStat": "agility",
        "dmgType": "lightning",
        "stunTurns": 1,
        "partyBuff": {
          "atk": 2,
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_storm",
        "desc": "Active (5 MP): Drop Storm Eye AoE (3d6 + 3 + Agility lightning), STUN (1t), & +2 ATK/AC party aura!"
      }
    ]
  },
  {
    "id": "paladin_oath_of_radiance",
    "classId": "paladin",
    "name": "Oath of Radiance",
    "source": "Sacred Oath",
    "desc": "Avenging templar shattering undead & bosses with armor-cracking radiant judgments and self-healing smites.",
    "abilities": [
      {
        "level": 1,
        "name": "Radiance Zeal",
        "type": "passive",
        "icon": "⚖️",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "desc": "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Bosses."
      },
      {
        "level": 5,
        "name": "Sanctified Verdict",
        "type": "active",
        "icon": "☀️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "radiant",
        "undeadDouble": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "epicVfx": "epic_divine",
        "desc": "Active (3 MP): 2d6 + Might radiant (2x Undead), shred -3 Enemy AC (3t), & STUN (1t)!"
      },
      {
        "level": 10,
        "name": "Sovereign Smite",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "radiant",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Guaranteed Crit + 2d6 + Might radiant (2x Undead/Execute) healing 50% dmg!"
      }
    ]
  },
  {
    "id": "sorcerer_boreal",
    "classId": "sorcerer",
    "name": "Boreal",
    "source": "Sorcerous Origin",
    "desc": "Blight-weaver of Boreal decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Boreal Plague-Mark",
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
        "name": "Call Boreal Husk",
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
        "name": "Boreal Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Boreal Rot"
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
        "desc": "Active (5 MP): Flood area with Boreal Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "sorcerer_elemental_essence",
    "classId": "sorcerer",
    "name": "Elemental Essence",
    "source": "Sorcerous Origin",
    "desc": "Blight-weaver of Elemental Essence decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Elemental Essence Plague-Mark",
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
        "name": "Call Elemental Essence Husk",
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
        "name": "Elemental Essence Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Elemental Essence Rot"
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
        "desc": "Active (5 MP): Flood area with Elemental Essence Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "sorcerer_farseer",
    "classId": "sorcerer",
    "name": "Farseer",
    "source": "Sorcerous Origin",
    "desc": "Blight-weaver of Farseer decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Farseer Plague-Mark",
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
        "name": "Call Farseer Husk",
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
        "name": "Farseer Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Farseer Rot"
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
        "desc": "Active (5 MP): Flood area with Farseer Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "sorcerer_serophage",
    "classId": "sorcerer",
    "name": "Serophage",
    "source": "Sorcerous Origin",
    "desc": "Sanguine Serophage specialist who drains life force on hit, shrouds the earth in crimson mist, and feasts on wounded foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Serophage Thirst",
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
          "label": "Serophage Blight"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Serophage Blight AoE (2d6 + Arcana necrotic, 4/t 3t) & drain 60% dmg as HP."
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
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP): Star-pillar for 3d6 + Arcana, STUN (1t), -2 AC (3t), & double next Spell's dmg!"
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
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Hidden Moon Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
    "id": "witch_coven_of_the_roiling_hearth",
    "classId": "witch",
    "name": "Coven of the Roiling Hearth",
    "source": "Witch Coven",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Roiling Hearth Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Roiling Hearth Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "arcana",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Arcana HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Roiling Hearth",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Arcana radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "bard_college_of_cuisine",
    "classId": "bard",
    "name": "College of Cuisine",
    "source": "Bardic College",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Cuisine Munitions",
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
        "dmgStat": "spirit",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Spirit acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Spirit blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "bard_college_of_festivals",
    "classId": "bard",
    "name": "College of Festivals",
    "source": "Bardic College",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Festivals Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Festivals Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "spirit",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Spirit HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Festivals",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Spirit radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "cleric_darkness_domain",
    "classId": "cleric",
    "name": "Darkness Domain",
    "source": "Divine Domain",
    "desc": "Blight-weaver of Darkness Domain decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Darkness Plague-Mark",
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
        "name": "Call Darkness Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Darkness Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Darkness Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Darkness Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "cleric_doom_domain",
    "classId": "cleric",
    "name": "Doom Domain",
    "source": "Divine Domain",
    "desc": "Blight-weaver of Doom Domain decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Doom Plague-Mark",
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
        "name": "Call Doom Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Doom Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Doom Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Doom Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "cleric_labyrinth_domain",
    "classId": "cleric",
    "name": "Labyrinth Domain",
    "source": "Divine Domain",
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Labyrinth Static",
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
    "id": "cleric_pestilent_domain",
    "classId": "cleric",
    "name": "Pestilent Domain",
    "source": "Divine Domain",
    "desc": "Blight-weaver of Pestilent Domain decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Pestilent Plague-Mark",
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
        "name": "Call Pestilent Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Pestilent Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Pestilent Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Pestilent Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "druid_circle_of_scavengers",
    "classId": "druid",
    "name": "Circle of Scavengers",
    "source": "Primal Circle",
    "desc": "Blight-weaver of Circle of Scavengers decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Scavengers Plague-Mark",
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
        "name": "Call Scavengers Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Scavengers Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Scavengers Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Scavengers Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "paladin_oath_of_annihilation",
    "classId": "paladin",
    "name": "Oath of Annihilation",
    "source": "Sacred Oath",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Annihilation Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Annihilation Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "might",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Might HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Annihilation",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Might radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "sorcerer_doomridden",
    "classId": "sorcerer",
    "name": "Doomridden",
    "source": "Sorcerous Origin",
    "desc": "Blight-weaver of Doomridden decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Doomridden Plague-Mark",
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
        "name": "Call Doomridden Husk",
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
        "name": "Doomridden Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Doomridden Rot"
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
        "desc": "Active (5 MP): Flood area with Doomridden Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "warlock_swarm_patron",
    "classId": "warlock",
    "name": "Swarm Patron",
    "source": "Eldritch Pact",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Swarm Patron Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "swarm",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Swarm Patron companion!"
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
        "name": "Alpha Swarm Patron Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "swarm",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Arcana, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "arcanist_doomsayer",
    "classId": "arcanist",
    "name": "Doomsayer",
    "source": "Arcane Tradition",
    "desc": "Blight-weaver of Doomsayer decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Doomsayer Plague-Mark",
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
        "name": "Call Doomsayer Husk",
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
        "name": "Doomsayer Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Doomsayer Rot"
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
        "desc": "Active (5 MP): Flood area with Doomsayer Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "arcanist_fey_mage",
    "classId": "arcanist",
    "name": "Fey Mage",
    "source": "Arcane Tradition",
    "desc": "Blight-weaver of Fey Mage decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Fey Mage Plague-Mark",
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
        "name": "Call Fey Mage Husk",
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
        "name": "Fey Mage Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Fey Mage Rot"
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
        "desc": "Active (5 MP): Flood area with Fey Mage Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "arcanist_vril_caster",
    "classId": "arcanist",
    "name": "Vril Caster",
    "source": "Arcane Tradition",
    "desc": "Cosmic & void manipulator pulling enemies into crushing gravity wells and overloading subsequent spells.",
    "abilities": [
      {
        "level": 1,
        "name": "Vril Caster Resonance",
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
    "id": "barbarian_path_of_the_ancestors",
    "classId": "barbarian",
    "name": "Path of the Ancestors",
    "source": "Primal Path",
    "desc": "Planar binder calling otherworldly fiends & celestial forces while raining high-arcane sigils.",
    "abilities": [
      {
        "level": 1,
        "name": "Ancestors Pact-Rune",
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
        "dmgStat": "might",
        "dmgType": "fire",
        "empowerNextSpell": true,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe (1d8 + Might), 2x next Spell dmg, & summon a ranged Barbed Fiend!"
      },
      {
        "level": 10,
        "name": "Ancestors Sovereign Sigil",
        "type": "active",
        "icon": "🌟",
        "mp": 6,
        "oncePerCombat": true,
        "summonKey": "eldritch_servitor",
        "summonCount": 2,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "arcane",
        "chillTurns": 3,
        "epicVfx": "epic_void_rift",
        "desc": "Active (6 MP, 1/Combat): 3d6 + Might blast (-2 ATK 3t) & summon TWO flying Eldritch Servitors!"
      }
    ]
  },
  {
    "id": "bard_college_of_entropy",
    "classId": "bard",
    "name": "College of Entropy",
    "source": "Bardic College",
    "desc": "Cosmic & void manipulator pulling enemies into crushing gravity wells and overloading subsequent spells.",
    "abilities": [
      {
        "level": 1,
        "name": "Entropy Resonance",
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
        "dmgStat": "spirit",
        "dmgType": "force",
        "pullFt": 15,
        "chillTurns": 2,
        "epicVfx": "epic_void_rift",
        "desc": "Active (3 MP): Drop Void Well AoE (2d6 + Spirit force, 4/t), pull foes 15ft inward, & -2 ATK (2t)."
      },
      {
        "level": 10,
        "name": "Astral Collapse",
        "type": "active",
        "icon": "☄️",
        "mp": 5,
        "dmgDice": "3d8",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_void_rift",
        "desc": "Active (5 MP): Crush target for 3d8 + Spirit force, STUN (1t), -2 AC (3t), & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "bard_greenleaf_college",
    "classId": "bard",
    "name": "Greenleaf College",
    "source": "Bardic College",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Greenleaf College Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "spirit",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Spirit dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Spirit HP!"
      }
    ]
  },
  {
    "id": "warrior_clanking_mercenary",
    "classId": "warrior",
    "name": "Clanking Mercenary",
    "source": "Martial Discipline",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Clanking Mercenary Munitions",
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
        "dmgStat": "might",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Might acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "might",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Might blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "warrior_edjet",
    "classId": "warrior",
    "name": "Edjet",
    "source": "Martial Discipline",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Edjet Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "might",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Might dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Might HP!"
      }
    ]
  },
  {
    "id": "warrior_ghost_knight",
    "classId": "warrior",
    "name": "Ghost Knight",
    "source": "Martial Discipline",
    "desc": "Blight-weaver of Ghost Knight decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Ghost Knight Plague-Mark",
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
        "name": "Call Ghost Knight Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "might",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Might necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Ghost Knight Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Ghost Knight Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Ghost Knight Rot (3d6 + Might necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "warrior_griffon_knight",
    "classId": "warrior",
    "name": "Griffon Knight",
    "source": "Martial Discipline",
    "desc": "Blight-weaver of Griffon Knight decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Griffon Knight Plague-Mark",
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
        "name": "Call Griffon Knight Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "might",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Might necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Griffon Knight Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Griffon Knight Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Griffon Knight Rot (3d6 + Might necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "warrior_shieldbearer",
    "classId": "warrior",
    "name": "Shieldbearer",
    "source": "Martial Discipline",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Shieldbearer Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "might",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Might dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Might HP!"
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
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Thunder Static",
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
        "dmgStat": "might",
        "dmgType": "lightning",
        "pushFt": 15,
        "stunTurns": 1,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Crackling arc deals 2d6 + Might lightning, hurls foe back 15ft, & STUNS (1t)!"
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
        "dmgStat": "might",
        "dmgType": "lightning",
        "stunTurns": 1,
        "partyBuff": {
          "atk": 2,
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_storm",
        "desc": "Active (5 MP): Drop Storm Eye AoE (3d6 + 3 + Might lightning), STUN (1t), & +2 ATK/AC party aura!"
      }
    ]
  },
  {
    "id": "ranger_vampire_slayer",
    "classId": "ranger",
    "name": "Vampire Slayer",
    "source": "Wilds Strider",
    "desc": "Sanguine Vampire Slayer specialist who drains life force on hit, shrouds the earth in crimson mist, and feasts on wounded foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Vampire Slayer Thirst",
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
          "label": "Vampire Slayer Blight"
        },
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Vampire Slayer Blight AoE (2d6 + Agility necrotic, 4/t 3t) & drain 60% dmg as HP."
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
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.75,
        "epicVfx": "epic_execute",
        "desc": "Active (5 MP, 1/Combat): Critical strike + 2d6 + Agility necrotic (2x <= 40% HP) draining 75% as HP!"
      }
    ]
  },
  {
    "id": "ranger_zobecker_scout",
    "classId": "ranger",
    "name": "Zobecker Scout",
    "source": "Wilds Strider",
    "desc": "Blight-weaver of Zobecker Scout decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Zobecker Scout Plague-Mark",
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
        "name": "Call Zobecker Scout Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Agility necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Zobecker Scout Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Zobecker Scout Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Zobecker Scout Rot (3d6 + Agility necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "rogue_duelist",
    "classId": "rogue",
    "name": "Duelist",
    "source": "Guild Craft",
    "desc": "Relentless martial artist weaving bonus-action dashes, critical multi-strikes, and ruthless executes.",
    "abilities": [
      {
        "level": 1,
        "name": "Duelist Stance",
        "type": "passive",
        "icon": "⚔️",
        "critRange": 11,
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: +1 Attack, +5ft Speed, and strikes land Critical Hits on 11+ (2d6)."
      },
      {
        "level": 5,
        "name": "Duelist Rush",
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
        "name": "Duelist Tempest",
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
    "id": "rogue_fixer",
    "classId": "rogue",
    "name": "Fixer",
    "source": "Guild Craft",
    "desc": "Relentless martial artist weaving bonus-action dashes, critical multi-strikes, and ruthless executes.",
    "abilities": [
      {
        "level": 1,
        "name": "Fixer Stance",
        "type": "passive",
        "icon": "⚔️",
        "critRange": 11,
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: +1 Attack, +5ft Speed, and strikes land Critical Hits on 11+ (2d6)."
      },
      {
        "level": 5,
        "name": "Fixer Rush",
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
        "name": "Fixer Tempest",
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
    "id": "rogue_whisper",
    "classId": "rogue",
    "name": "Whisper",
    "source": "Guild Craft",
    "desc": "Gloom-stalker blinking behind enemy lines, shedding agro in shadow veils, and executing marked targets.",
    "abilities": [
      {
        "level": 1,
        "name": "Whisper Guile",
        "type": "passive",
        "icon": "🌑",
        "critRange": 11,
        "goldFindPct": 20,
        "bonusSpeedFt": 5,
        "desc": "Passive: Crit on 11+ (2d6), +5ft Speed, and +20% Gold Find from slain foes."
      },
      {
        "level": 5,
        "name": "Umbral Ambush",
        "type": "active",
        "icon": "🗡️",
        "mp": 3,
        "teleportFt": 25,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "shadow",
        "evadeTurns": 3,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Shadow Bleed"
        },
        "epicVfx": "epic_shadow_assault",
        "desc": "Active (3 MP): Teleport 25ft, slash nearby foes (2d6 + Agility shadow, 4/t Bleed), & +2 AC Veil (3t)."
      },
      {
        "level": 10,
        "name": "Eclipse Execution",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "executeBonus": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "evadeTurns": 3,
        "epicVfx": "epic_execute",
        "desc": "Active (5 MP, 1/Combat): Guaranteed Crit (2x dmg if foe <= 40% HP), shred -3 AC, & +2 AC Veil!"
      }
    ]
  },
  {
    "id": "cleric_apocalypse_domain",
    "classId": "cleric",
    "name": "Apocalypse Domain",
    "source": "Divine Domain",
    "desc": "Blight-weaver of Apocalypse Domain decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Apocalypse Plague-Mark",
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
        "name": "Call Apocalypse Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Apocalypse Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Apocalypse Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Apocalypse Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "cleric_clockwork_domain",
    "classId": "cleric",
    "name": "Clockwork Domain",
    "source": "Divine Domain",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Clockwork Munitions",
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
        "dmgStat": "spirit",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Spirit acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Spirit blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "cleric_travel_domain",
    "classId": "cleric",
    "name": "Travel Domain",
    "source": "Divine Domain",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Travel Quickstep",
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
        "dmgStat": "spirit",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Spirit force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Spirit temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "cleric_void_domain",
    "classId": "cleric",
    "name": "Void Domain",
    "source": "Divine Domain",
    "desc": "Blight-weaver of Void Domain decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Void Plague-Mark",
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
        "name": "Call Void Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Void Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Void Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Void Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "druid_circle_of_the_stones",
    "classId": "druid",
    "name": "Circle of the Stones",
    "source": "Primal Circle",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "the Stones Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "spirit",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Spirit dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Spirit HP!"
      }
    ]
  },
  {
    "id": "sorcerer_mazeborn_bloodline",
    "classId": "sorcerer",
    "name": "Mazeborn Bloodline",
    "source": "Sorcerous Origin",
    "desc": "Sanguine Mazeborn Bloodline specialist who drains life force on hit, shrouds the earth in crimson mist, and feasts on wounded foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Mazeborn Bloodline Thirst",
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
          "label": "Mazeborn Bloodline Blight"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Mazeborn Bloodline Blight AoE (2d6 + Arcana necrotic, 4/t 3t) & drain 60% dmg as HP."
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
    "id": "sorcerer_shadow_bloodline",
    "classId": "sorcerer",
    "name": "Shadow Bloodline",
    "source": "Sorcerous Origin",
    "desc": "Sanguine Shadow Bloodline specialist who drains life force on hit, shrouds the earth in crimson mist, and feasts on wounded foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Shadow Bloodline Thirst",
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
          "label": "Shadow Bloodline Blight"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Shadow Bloodline Blight AoE (2d6 + Arcana necrotic, 4/t 3t) & drain 60% dmg as HP."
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
    "id": "warlock_the_great_machine",
    "classId": "warlock",
    "name": "The Great Machine",
    "source": "Eldritch Pact",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Great Machine Munitions",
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
    "id": "warlock_the_light_eater",
    "classId": "warlock",
    "name": "The Light Eater",
    "source": "Eldritch Pact",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Light Eater Munitions",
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
    "id": "arcanist_angelic_scribe",
    "classId": "arcanist",
    "name": "Angelic Scribe",
    "source": "Arcane Tradition",
    "desc": "Avenging templar shattering undead & bosses with armor-cracking radiant judgments and self-healing smites.",
    "abilities": [
      {
        "level": 1,
        "name": "Angelic Scribe Zeal",
        "type": "passive",
        "icon": "⚖️",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "desc": "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Bosses."
      },
      {
        "level": 5,
        "name": "Sanctified Verdict",
        "type": "active",
        "icon": "☀️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "undeadDouble": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "epicVfx": "epic_divine",
        "desc": "Active (3 MP): 2d6 + Arcana radiant (2x Undead), shred -3 Enemy AC (3t), & STUN (1t)!"
      },
      {
        "level": 10,
        "name": "Sovereign Smite",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "radiant",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Guaranteed Crit + 2d6 + Arcana radiant (2x Undead/Execute) healing 50% dmg!"
      }
    ]
  },
  {
    "id": "arcanist_school_of_clockwork",
    "classId": "arcanist",
    "name": "School of Clockwork",
    "source": "Arcane Tradition",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Clockwork Quickstep",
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
    "id": "arcanist_doom_croaker",
    "classId": "arcanist",
    "name": "Doom Croaker",
    "source": "Arcane Tradition",
    "desc": "Blight-weaver of Doom Croaker decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Doom Croaker Plague-Mark",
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
        "name": "Call Doom Croaker Husk",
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
        "name": "Doom Croaker Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Doom Croaker Rot"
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
        "desc": "Active (5 MP): Flood area with Doom Croaker Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "arcanist_dragon_masks",
    "classId": "arcanist",
    "name": "Dragon Masks",
    "source": "Arcane Tradition",
    "desc": "Draconic fury channeling sweeping breath cones, blazing ground zones, and boss-slaying ferocity.",
    "abilities": [
      {
        "level": 1,
        "name": "Dragon Masks Scales",
        "type": "passive",
        "icon": "🐉",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +1 AC, +2 Spell DMG, and +3 DMG vs Boss monsters."
      },
      {
        "level": 5,
        "name": "Dragon Masks Breath",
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
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Dragonfire"
        },
        "epicVfx": "epic_dragon_breath",
        "desc": "Active (3 MP): Exhale Dragonfire AoE (2d8 + Arcana fire, 5/t 3t) & ignite foe (4/t)."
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
    "id": "arcanist_elven_high_magic",
    "classId": "arcanist",
    "name": "Elven High Magic",
    "source": "Arcane Tradition",
    "desc": "Planar binder calling otherworldly fiends & celestial forces while raining high-arcane sigils.",
    "abilities": [
      {
        "level": 1,
        "name": "Elven High Magic Pact-Rune",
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
        "name": "Elven High Magic Sovereign Sigil",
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
    "id": "arcanist_geomancy",
    "classId": "arcanist",
    "name": "Geomancy",
    "source": "Arcane Tradition",
    "desc": "Cosmic & void manipulator pulling enemies into crushing gravity wells and overloading subsequent spells.",
    "abilities": [
      {
        "level": 1,
        "name": "Geomancy Resonance",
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
    "id": "barbarian_path_of_the_hive_tender",
    "classId": "barbarian",
    "name": "Path of the Hive Tender",
    "source": "Primal Path",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Hive Tender Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "swarm",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Hive Tender companion!"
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
        "name": "Alpha Hive Tender Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "swarm",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Might, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_shadow_chewer",
    "classId": "barbarian",
    "name": "Path of the Shadow Chewer",
    "source": "Primal Path",
    "desc": "Gloom-stalker blinking behind enemy lines, shedding agro in shadow veils, and executing marked targets.",
    "abilities": [
      {
        "level": 1,
        "name": "Shadow Chewer Guile",
        "type": "passive",
        "icon": "🌑",
        "critRange": 11,
        "goldFindPct": 20,
        "bonusSpeedFt": 5,
        "desc": "Passive: Crit on 11+ (2d6), +5ft Speed, and +20% Gold Find from slain foes."
      },
      {
        "level": 5,
        "name": "Umbral Ambush",
        "type": "active",
        "icon": "🗡️",
        "mp": 3,
        "teleportFt": 25,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "shadow",
        "evadeTurns": 3,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Shadow Bleed"
        },
        "epicVfx": "epic_shadow_assault",
        "desc": "Active (3 MP): Teleport 25ft, slash nearby foes (2d6 + Might shadow, 4/t Bleed), & +2 AC Veil (3t)."
      },
      {
        "level": 10,
        "name": "Eclipse Execution",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "executeBonus": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "evadeTurns": 3,
        "epicVfx": "epic_execute",
        "desc": "Active (5 MP, 1/Combat): Guaranteed Crit (2x dmg if foe <= 40% HP), shred -3 AC, & +2 AC Veil!"
      }
    ]
  },
  {
    "id": "druid_circle_of_roses",
    "classId": "druid",
    "name": "Circle of Roses",
    "source": "Primal Circle",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Roses Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "spirit",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Spirit dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Spirit HP!"
      }
    ]
  },
  {
    "id": "ranger_grove_warden",
    "classId": "ranger",
    "name": "Grove Warden",
    "source": "Wilds Strider",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Grove Warden Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "agility",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "agility",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Agility dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Agility HP!"
      }
    ]
  },
  {
    "id": "ranger_spear_of_the_weald",
    "classId": "ranger",
    "name": "Spear of the Weald",
    "source": "Wilds Strider",
    "desc": "Wilderness warden trapping enemies in thorn thickets, brewing remedies, and calling ironwood guardians.",
    "abilities": [
      {
        "level": 1,
        "name": "Spear of the Weald Remedy",
        "type": "active",
        "ooc": true,
        "icon": "🌿",
        "mp": 8,
        "craftItem": "health_potion",
        "hpRegen": 2,
        "thornsDmg": 3,
        "epicVfx": "epic_nature",
        "desc": "Passive: +2 HP/Turn Regen & 3 Thorns. Active (8 MP, anytime): Brew free Health Potion."
      },
      {
        "level": 5,
        "name": "Spear of the Weald Briar-Trap",
        "type": "active",
        "icon": "🌲",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "web",
          "duration": 3,
          "dmgPerTurn": 4,
          "label": "Thorn Tangle"
        },
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "nature",
        "rootTurns": 2,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Thorns"
        },
        "epicVfx": "epic_nature",
        "desc": "Active (3 MP): Grow Thorn Tangle AoE (2d6 + Agility), ROOT (0ft, 2t), & 4/t Bleed (3t)."
      },
      {
        "level": 10,
        "name": "Awaken Spear of the Weald Warden",
        "type": "active",
        "icon": "🌳",
        "mp": 5,
        "summonKey": "forest_defender",
        "shieldTurns": 4,
        "partyBuff": {
          "ac": 2,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_nature",
        "desc": "Active (5 MP): Summon an Ironwood Forest Defender & bless party (+10 HP, +2 AC, 3t)!"
      }
    ]
  },
  {
    "id": "arcanist_courser_mage",
    "classId": "arcanist",
    "name": "Courser Mage",
    "source": "Arcane Tradition",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Courser Mage Quickstep",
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
    "id": "barbarian_path_of_booming_magnificence",
    "classId": "barbarian",
    "name": "Path of Booming Magnificence",
    "source": "Primal Path",
    "desc": "Glacial & tidal tactician freezing enemy movement solid on slick ice fields while bracing behind frost armor.",
    "abilities": [
      {
        "level": 1,
        "name": "Booming Magnificence Rime-Guard",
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
        "dmgStat": "might",
        "dmgType": "frost",
        "rootTurns": 2,
        "chillTurns": 3,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Freeze Permafrost AoE (2d6 + Might cold), ROOT foes (0ft move, 2t), & -2 ATK (3t)."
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
        "dmgStat": "might",
        "dmgType": "frost",
        "shieldTurns": 4,
        "epicVfx": "epic_storm",
        "desc": "Active (6 MP, 1/Combat): Smash for 3d6 + Might frost, +3 AC (4t), & summon a Frost Giant ally!"
      }
    ]
  },
  {
    "id": "barbarian_path_of_hellfire",
    "classId": "barbarian",
    "name": "Path of Hellfire",
    "source": "Primal Path",
    "desc": "Draconic fury channeling sweeping breath cones, blazing ground zones, and boss-slaying ferocity.",
    "abilities": [
      {
        "level": 1,
        "name": "Hellfire Scales",
        "type": "passive",
        "icon": "🐉",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +1 AC, +2 Spell DMG, and +3 DMG vs Boss monsters."
      },
      {
        "level": 5,
        "name": "Hellfire Breath",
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
        "dmgStat": "might",
        "dmgType": "fire",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Dragonfire"
        },
        "epicVfx": "epic_dragon_breath",
        "desc": "Active (3 MP): Exhale Dragonfire AoE (2d8 + Might fire, 5/t 3t) & ignite foe (4/t)."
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
        "dmgStat": "might",
        "dmgType": "fire",
        "pushFt": 10,
        "partyBuff": {
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP, 1/Combat): Critical strike + 3d6 + Might fire, shove 10ft, & party +3 ATK (3t)!"
      }
    ]
  },
  {
    "id": "barbarian_path_of_mistwood",
    "classId": "barbarian",
    "name": "Path of Mistwood",
    "source": "Primal Path",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Mistwood Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "might",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Might dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Might HP!"
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_dragon",
    "classId": "barbarian",
    "name": "Path of the Dragon",
    "source": "Primal Path",
    "desc": "Draconic fury channeling sweeping breath cones, blazing ground zones, and boss-slaying ferocity.",
    "abilities": [
      {
        "level": 1,
        "name": "Dragon Scales",
        "type": "passive",
        "icon": "🐉",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +1 AC, +2 Spell DMG, and +3 DMG vs Boss monsters."
      },
      {
        "level": 5,
        "name": "Dragon Breath",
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
        "dmgStat": "might",
        "dmgType": "fire",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Dragonfire"
        },
        "epicVfx": "epic_dragon_breath",
        "desc": "Active (3 MP): Exhale Dragonfire AoE (2d8 + Might fire, 5/t 3t) & ignite foe (4/t)."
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
        "dmgStat": "might",
        "dmgType": "fire",
        "pushFt": 10,
        "partyBuff": {
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP, 1/Combat): Critical strike + 3d6 + Might fire, shove 10ft, & party +3 ATK (3t)!"
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_herald",
    "classId": "barbarian",
    "name": "Path of the Herald",
    "source": "Primal Path",
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Herald Static",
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
        "dmgStat": "might",
        "dmgType": "lightning",
        "pushFt": 15,
        "stunTurns": 1,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Crackling arc deals 2d6 + Might lightning, hurls foe back 15ft, & STUNS (1t)!"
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
        "dmgStat": "might",
        "dmgType": "lightning",
        "stunTurns": 1,
        "partyBuff": {
          "atk": 2,
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_storm",
        "desc": "Active (5 MP): Drop Storm Eye AoE (3d6 + 3 + Might lightning), STUN (1t), & +2 ATK/AC party aura!"
      }
    ]
  },
  {
    "id": "barbarian_path_of_the_inner_eye",
    "classId": "barbarian",
    "name": "Path of the Inner Eye",
    "source": "Primal Path",
    "desc": "Cosmic & void manipulator pulling enemies into crushing gravity wells and overloading subsequent spells.",
    "abilities": [
      {
        "level": 1,
        "name": "Inner Eye Resonance",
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
        "dmgStat": "might",
        "dmgType": "force",
        "pullFt": 15,
        "chillTurns": 2,
        "epicVfx": "epic_void_rift",
        "desc": "Active (3 MP): Drop Void Well AoE (2d6 + Might force, 4/t), pull foes 15ft inward, & -2 ATK (2t)."
      },
      {
        "level": 10,
        "name": "Astral Collapse",
        "type": "active",
        "icon": "☄️",
        "mp": 5,
        "dmgDice": "3d8",
        "dmgStat": "might",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_void_rift",
        "desc": "Active (5 MP): Crush target for 3d8 + Might force, STUN (1t), -2 AC (3t), & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "barbarian_path_of_thorns",
    "classId": "barbarian",
    "name": "Path of Thorns",
    "source": "Primal Path",
    "desc": "Wilderness warden trapping enemies in thorn thickets, brewing remedies, and calling ironwood guardians.",
    "abilities": [
      {
        "level": 1,
        "name": "Thorns Remedy",
        "type": "active",
        "ooc": true,
        "icon": "🌿",
        "mp": 8,
        "craftItem": "health_potion",
        "hpRegen": 2,
        "thornsDmg": 3,
        "epicVfx": "epic_nature",
        "desc": "Passive: +2 HP/Turn Regen & 3 Thorns. Active (8 MP, anytime): Brew free Health Potion."
      },
      {
        "level": 5,
        "name": "Thorns Briar-Trap",
        "type": "active",
        "icon": "🌲",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "web",
          "duration": 3,
          "dmgPerTurn": 4,
          "label": "Thorn Tangle"
        },
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "nature",
        "rootTurns": 2,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Thorns"
        },
        "epicVfx": "epic_nature",
        "desc": "Active (3 MP): Grow Thorn Tangle AoE (2d6 + Might), ROOT (0ft, 2t), & 4/t Bleed (3t)."
      },
      {
        "level": 10,
        "name": "Awaken Thorns Warden",
        "type": "active",
        "icon": "🌳",
        "mp": 5,
        "summonKey": "forest_defender",
        "shieldTurns": 4,
        "partyBuff": {
          "ac": 2,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_nature",
        "desc": "Active (5 MP): Summon an Ironwood Forest Defender & bless party (+10 HP, +2 AC, 3t)!"
      }
    ]
  },
  {
    "id": "bard_college_of_echoes",
    "classId": "bard",
    "name": "College of Echoes",
    "source": "Bardic College",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Echoes Quickstep",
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
        "dmgStat": "spirit",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Spirit force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Spirit temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "bard_college_of_investigation",
    "classId": "bard",
    "name": "College of Investigation",
    "source": "Bardic College",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Investigation Quickstep",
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
        "dmgStat": "spirit",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Spirit force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Spirit temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "bard_college_of_shadows",
    "classId": "bard",
    "name": "College of Shadows",
    "source": "Bardic College",
    "desc": "Blight-weaver of College of Shadows decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Shadows Plague-Mark",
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
        "name": "Call Shadows Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Shadows Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Shadows Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Shadows Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "bard_college_of_sincerity",
    "classId": "bard",
    "name": "College of Sincerity",
    "source": "Bardic College",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Sincerity Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Sincerity Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "spirit",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Spirit HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Sincerity",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Spirit radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "bard_college_of_tactics",
    "classId": "bard",
    "name": "College of Tactics",
    "source": "Bardic College",
    "desc": "Avenging templar shattering undead & bosses with armor-cracking radiant judgments and self-healing smites.",
    "abilities": [
      {
        "level": 1,
        "name": "Tactics Zeal",
        "type": "passive",
        "icon": "⚖️",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "desc": "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Bosses."
      },
      {
        "level": 5,
        "name": "Sanctified Verdict",
        "type": "active",
        "icon": "☀️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "epicVfx": "epic_divine",
        "desc": "Active (3 MP): 2d6 + Spirit radiant (2x Undead), shred -3 Enemy AC (3t), & STUN (1t)!"
      },
      {
        "level": 10,
        "name": "Sovereign Smite",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Guaranteed Crit + 2d6 + Spirit radiant (2x Undead/Execute) healing 50% dmg!"
      }
    ]
  },
  {
    "id": "bard_college_of_the_cat",
    "classId": "bard",
    "name": "College of the Cat",
    "source": "Bardic College",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon the Cat Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "fey_hound",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable the Cat companion!"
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
        "name": "Alpha the Cat Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Spirit, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "cleric_black_powder_domain",
    "classId": "cleric",
    "name": "Black Powder Domain",
    "source": "Divine Domain",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Black Powder Munitions",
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
        "dmgStat": "spirit",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Spirit acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Spirit blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "cleric_mercy_domain",
    "classId": "cleric",
    "name": "Mercy Domain",
    "source": "Divine Domain",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Mercy Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Mercy Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "spirit",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Spirit HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Mercy",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Spirit radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "cleric_portal_domain",
    "classId": "cleric",
    "name": "Portal Domain",
    "source": "Divine Domain",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Portal Quickstep",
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
        "dmgStat": "spirit",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Spirit force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Spirit temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "cleric_serpent_domain",
    "classId": "cleric",
    "name": "Serpent Domain",
    "source": "Divine Domain",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Serpent Munitions",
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
        "dmgStat": "spirit",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Spirit acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Spirit blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "cleric_shadow_domain",
    "classId": "cleric",
    "name": "Shadow Domain",
    "source": "Divine Domain",
    "desc": "Blight-weaver of Shadow Domain decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Shadow Plague-Mark",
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
        "name": "Call Shadow Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Shadow Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Shadow Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Shadow Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "cleric_vermin_domain",
    "classId": "cleric",
    "name": "Vermin Domain",
    "source": "Divine Domain",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Vermin Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "swarm",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Vermin companion!"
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
        "name": "Alpha Vermin Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "swarm",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Spirit, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "cleric_wind_domain",
    "classId": "cleric",
    "name": "Wind Domain",
    "source": "Divine Domain",
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Wind Static",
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
    "id": "druid_circle_of_ash",
    "classId": "druid",
    "name": "Circle of Ash",
    "source": "Primal Circle",
    "desc": "Blight-weaver of Circle of Ash decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Ash Plague-Mark",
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
        "name": "Call Ash Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Spirit necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Ash Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Ash Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "spirit",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Ash Rot (3d6 + Spirit necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "druid_circle_of_bees",
    "classId": "druid",
    "name": "Circle of Bees",
    "source": "Primal Circle",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Bees Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "swarm",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Bees companion!"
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
        "name": "Alpha Bees Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "swarm",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Spirit, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "druid_circle_of_crystals",
    "classId": "druid",
    "name": "Circle of Crystals",
    "source": "Primal Circle",
    "desc": "Avenging templar shattering undead & bosses with armor-cracking radiant judgments and self-healing smites.",
    "abilities": [
      {
        "level": 1,
        "name": "Crystals Zeal",
        "type": "passive",
        "icon": "⚖️",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "desc": "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Bosses."
      },
      {
        "level": 5,
        "name": "Sanctified Verdict",
        "type": "active",
        "icon": "☀️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "epicVfx": "epic_divine",
        "desc": "Active (3 MP): 2d6 + Spirit radiant (2x Undead), shred -3 Enemy AC (3t), & STUN (1t)!"
      },
      {
        "level": 10,
        "name": "Sovereign Smite",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "spirit",
        "dmgType": "radiant",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Guaranteed Crit + 2d6 + Spirit radiant (2x Undead/Execute) healing 50% dmg!"
      }
    ]
  },
  {
    "id": "druid_circle_of_sand",
    "classId": "druid",
    "name": "Circle of Sand",
    "source": "Primal Circle",
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Sand Static",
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
    "id": "druid_circle_of_the_green",
    "classId": "druid",
    "name": "Circle of the Green",
    "source": "Primal Circle",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "the Green Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "spirit",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "spirit",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Spirit dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Spirit HP!"
      }
    ]
  },
  {
    "id": "druid_circle_of_the_shapeless",
    "classId": "druid",
    "name": "Circle of the Shapeless",
    "source": "Primal Circle",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "the Shapeless Munitions",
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
        "dmgStat": "spirit",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Spirit acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "spirit",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Spirit blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "druid_circle_of_wind",
    "classId": "druid",
    "name": "Circle of Wind",
    "source": "Primal Circle",
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Wind Static",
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
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Buccaneer Munitions",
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
        "dmgStat": "might",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Might acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "might",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Might blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "warrior_chaplain",
    "classId": "warrior",
    "name": "Chaplain",
    "source": "Martial Discipline",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Chaplain Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Chaplain Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "might",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Might HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Chaplain",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Might radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "warrior_legionary",
    "classId": "warrior",
    "name": "Legionary",
    "source": "Martial Discipline",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Legionary Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "might",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Might dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Might HP!"
      }
    ]
  },
  {
    "id": "warrior_pugilist",
    "classId": "warrior",
    "name": "Pugilist",
    "source": "Martial Discipline",
    "desc": "Relentless martial artist weaving bonus-action dashes, critical multi-strikes, and ruthless executes.",
    "abilities": [
      {
        "level": 1,
        "name": "Pugilist Stance",
        "type": "passive",
        "icon": "⚔️",
        "critRange": 11,
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: +1 Attack, +5ft Speed, and strikes land Critical Hits on 11+ (2d6)."
      },
      {
        "level": 5,
        "name": "Pugilist Rush",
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
        "name": "Pugilist Tempest",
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
    "id": "warrior_radiant_pikeman",
    "classId": "warrior",
    "name": "Radiant Pikeman",
    "source": "Martial Discipline",
    "desc": "Avenging templar shattering undead & bosses with armor-cracking radiant judgments and self-healing smites.",
    "abilities": [
      {
        "level": 1,
        "name": "Radiant Pikeman Zeal",
        "type": "passive",
        "icon": "⚖️",
        "undeadDmgBonus": 4,
        "bossDmgBonus": 3,
        "bonusAtk": 1,
        "desc": "Passive: +1 Attack, +4 DMG vs Undead, and +3 DMG vs Bosses."
      },
      {
        "level": 5,
        "name": "Sanctified Verdict",
        "type": "active",
        "icon": "☀️",
        "mp": 3,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "radiant",
        "undeadDouble": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "stunTurns": 1,
        "epicVfx": "epic_divine",
        "desc": "Active (3 MP): 2d6 + Might radiant (2x Undead), shred -3 Enemy AC (3t), & STUN (1t)!"
      },
      {
        "level": 10,
        "name": "Sovereign Smite",
        "type": "active",
        "icon": "⚡",
        "mp": 5,
        "guaranteedCrit": true,
        "executeBonus": true,
        "dmgDice": "2d6",
        "dmgStat": "might",
        "dmgType": "radiant",
        "undeadDouble": true,
        "lifeDrainPct": 0.5,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Guaranteed Crit + 2d6 + Might radiant (2x Undead/Execute) healing 50% dmg!"
      }
    ]
  },
  {
    "id": "warrior_timeblade",
    "classId": "warrior",
    "name": "Timeblade",
    "source": "Martial Discipline",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Timeblade Quickstep",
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
        "dmgStat": "might",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Might force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Might temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "monk_tunnel_watcher",
    "classId": "monk",
    "name": "Tunnel Watcher",
    "source": "Monastic Way",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Tunnel Watcher Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "agility",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "agility",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Agility dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Agility HP!"
      }
    ]
  },
  {
    "id": "monk_way_of_concordant_motion",
    "classId": "monk",
    "name": "Way of Concordant Motion",
    "source": "Monastic Way",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Concordant Motion Quickstep",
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
        "dmgStat": "agility",
        "dmgType": "force",
        "evadeTurns": 3,
        "epicVfx": "epic_chrono",
        "desc": "Active (3 MP): Teleport 25ft, strike adjacent foes for 2d6 + Agility force, & phase (+2 AC, 3t)."
      },
      {
        "level": 10,
        "name": "Paradox Overdrive",
        "type": "active",
        "icon": "🕰️",
        "mp": 5,
        "oncePerCombat": true,
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "force",
        "stunTurns": 1,
        "empowerNextSpell": true,
        "restoreMp": 5,
        "epicVfx": "epic_chrono",
        "desc": "Active (5 MP, 1/Combat): 3d6 + Agility temporal blast, STUN (1t), +5 MP, & 2x next Spell dmg!"
      }
    ]
  },
  {
    "id": "monk_way_of_the_dragon",
    "classId": "monk",
    "name": "Way of the Dragon",
    "source": "Monastic Way",
    "desc": "Draconic fury channeling sweeping breath cones, blazing ground zones, and boss-slaying ferocity.",
    "abilities": [
      {
        "level": 1,
        "name": "Dragon Scales",
        "type": "passive",
        "icon": "🐉",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +1 AC, +2 Spell DMG, and +3 DMG vs Boss monsters."
      },
      {
        "level": 5,
        "name": "Dragon Breath",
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
        "dmgStat": "agility",
        "dmgType": "fire",
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Dragonfire"
        },
        "epicVfx": "epic_dragon_breath",
        "desc": "Active (3 MP): Exhale Dragonfire AoE (2d8 + Agility fire, 5/t 3t) & ignite foe (4/t)."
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
        "dmgStat": "agility",
        "dmgType": "fire",
        "pushFt": 10,
        "partyBuff": {
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP, 1/Combat): Critical strike + 3d6 + Agility fire, shove 10ft, & party +3 ATK (3t)!"
      }
    ]
  },
  {
    "id": "monk_way_of_the_humble_elephant",
    "classId": "monk",
    "name": "Way of the Humble Elephant",
    "source": "Monastic Way",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Humble Elephant Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "agility",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "agility",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Agility dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Agility HP!"
      }
    ]
  },
  {
    "id": "monk_way_of_the_still_waters",
    "classId": "monk",
    "name": "Way of the Still Waters",
    "source": "Monastic Way",
    "desc": "Glacial & tidal tactician freezing enemy movement solid on slick ice fields while bracing behind frost armor.",
    "abilities": [
      {
        "level": 1,
        "name": "Still Waters Rime-Guard",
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
        "dmgStat": "agility",
        "dmgType": "frost",
        "rootTurns": 2,
        "chillTurns": 3,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Freeze Permafrost AoE (2d6 + Agility cold), ROOT foes (0ft move, 2t), & -2 ATK (3t)."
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
        "dmgStat": "agility",
        "dmgType": "frost",
        "shieldTurns": 4,
        "epicVfx": "epic_storm",
        "desc": "Active (6 MP, 1/Combat): Smash for 3d6 + Agility frost, +3 AC (4t), & summon a Frost Giant ally!"
      }
    ]
  },
  {
    "id": "monk_way_of_the_tipsy_monkey",
    "classId": "monk",
    "name": "Way of the Tipsy Monkey",
    "source": "Monastic Way",
    "desc": "Relentless martial artist weaving bonus-action dashes, critical multi-strikes, and ruthless executes.",
    "abilities": [
      {
        "level": 1,
        "name": "Tipsy Monkey Stance",
        "type": "passive",
        "icon": "⚔️",
        "critRange": 11,
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: +1 Attack, +5ft Speed, and strikes land Critical Hits on 11+ (2d6)."
      },
      {
        "level": 5,
        "name": "Tipsy Monkey Rush",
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
        "name": "Tipsy Monkey Tempest",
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
    "id": "monk_way_of_the_unerring_arrow",
    "classId": "monk",
    "name": "Way of the Unerring Arrow",
    "source": "Monastic Way",
    "desc": "Relentless martial artist weaving bonus-action dashes, critical multi-strikes, and ruthless executes.",
    "abilities": [
      {
        "level": 1,
        "name": "Unerring Arrow Stance",
        "type": "passive",
        "icon": "⚔️",
        "critRange": 11,
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: +1 Attack, +5ft Speed, and strikes land Critical Hits on 11+ (2d6)."
      },
      {
        "level": 5,
        "name": "Unerring Arrow Rush",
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
        "name": "Unerring Arrow Tempest",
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
    "id": "monk_way_of_the_wildcat",
    "classId": "monk",
    "name": "Way of the Wildcat",
    "source": "Monastic Way",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Wildcat Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "fey_hound",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Wildcat companion!"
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
        "name": "Alpha Wildcat Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Agility, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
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
        "shieldTurns": 3,
        "partyBuff": {
          "ac": 2,
          "healBase": 6,
          "turns": 3
        },
        "epicVfx": "epic_fortress",
        "desc": "Bonus Action (3 MP): Reflect 50% dmg back (3t), +3 AC (3t), & bless all allies (+6 HP, +2 AC)."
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
        "undeadDouble": true,
        "partyBuff": {
          "ac": 3,
          "healBase": 14,
          "turns": 3
        },
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate Dawnwall AoE (2d8 + Spirit radiant, 2x Undead) & heal party +14 HP (+3 AC)."
      }
    ]
  },
  {
    "id": "paladin_oath_of_justice",
    "classId": "paladin",
    "name": "Oath of Justice",
    "source": "Sacred Oath",
    "desc": "Glacial & tidal tactician freezing enemy movement solid on slick ice fields while bracing behind frost armor.",
    "abilities": [
      {
        "level": 1,
        "name": "Justice Rime-Guard",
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
        "dmgStat": "might",
        "dmgType": "frost",
        "rootTurns": 2,
        "chillTurns": 3,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Freeze Permafrost AoE (2d6 + Might cold), ROOT foes (0ft move, 2t), & -2 ATK (3t)."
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
        "dmgStat": "might",
        "dmgType": "frost",
        "shieldTurns": 4,
        "epicVfx": "epic_storm",
        "desc": "Active (6 MP, 1/Combat): Smash for 3d6 + Might frost, +3 AC (4t), & summon a Frost Giant ally!"
      }
    ]
  },
  {
    "id": "paladin_oath_of_safeguarding",
    "classId": "paladin",
    "name": "Oath of Safeguarding",
    "source": "Sacred Oath",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Safeguarding Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "might",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Might dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Might HP!"
      }
    ]
  },
  {
    "id": "paladin_oath_of_the_elements",
    "classId": "paladin",
    "name": "Oath of the Elements",
    "source": "Sacred Oath",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Elements Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Elements Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "might",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Might HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Elements",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "might",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Might radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "paladin_oath_of_the_guardian",
    "classId": "paladin",
    "name": "Oath of the Guardian",
    "source": "Sacred Oath",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Guardian Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "might",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "might",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Might dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Might HP!"
      }
    ]
  },
  {
    "id": "paladin_oath_of_the_hearth",
    "classId": "paladin",
    "name": "Oath of the Hearth",
    "source": "Sacred Oath",
    "desc": "Master of volatile elements weaving firefields, arcane cost reduction, and multi-elemental cataclysms.",
    "abilities": [
      {
        "level": 1,
        "name": "Hearth Conduit",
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
        "dmgStat": "might",
        "dmgType": "fire",
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (6 MP): Call down Elemental Pyre AoE for 3d8 + Might dmg & shred -2 Enemy AC!"
      }
    ]
  },
  {
    "id": "paladin_oath_of_the_plaguetouched",
    "classId": "paladin",
    "name": "Oath of the Plaguetouched",
    "source": "Sacred Oath",
    "desc": "Blight-weaver of Oath of the Plaguetouched decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Plaguetouched Plague-Mark",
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
        "name": "Call Plaguetouched Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "might",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Might necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Plaguetouched Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Plaguetouched Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "might",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Plaguetouched Rot (3d6 + Might necrotic, -3 AC 3t) & drain 50% as HP!"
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
        "armorShred": {
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_nature",
        "desc": "Active (3 MP): Detonate a Venom Mire (2d6 + Agility + 5 poison/t, 3t) and corrode -2 AC (3t)."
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
    "desc": "Storm-herald shattering enemy formations with lightning arcs, heavy knockbacks, and crackling stuns.",
    "abilities": [
      {
        "level": 1,
        "name": "Beast Trainer Static",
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
        "dmgStat": "agility",
        "dmgType": "lightning",
        "pushFt": 15,
        "stunTurns": 1,
        "epicVfx": "epic_storm",
        "desc": "Active (3 MP): Crackling arc deals 2d6 + Agility lightning, hurls foe back 15ft, & STUNS (1t)!"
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
        "dmgStat": "agility",
        "dmgType": "lightning",
        "stunTurns": 1,
        "partyBuff": {
          "atk": 2,
          "ac": 2,
          "turns": 3
        },
        "epicVfx": "epic_storm",
        "desc": "Active (5 MP): Drop Storm Eye AoE (3d6 + 3 + Agility lightning), STUN (1t), & +2 ATK/AC party aura!"
      }
    ]
  },
  {
    "id": "ranger_gunslinger",
    "classId": "ranger",
    "name": "Gunslinger",
    "source": "Wilds Strider",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Gunslinger Munitions",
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
        "dmgStat": "agility",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Agility acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "agility",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Agility blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "ranger_haunted_warden",
    "classId": "ranger",
    "name": "Haunted Warden",
    "source": "Wilds Strider",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Haunted Warden Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
        "dmgStat": "agility",
        "dmgType": "bludgeoning",
        "pushFt": 15,
        "stunTurns": 1,
        "healDice": "2d6",
        "healStat": "agility",
        "epicVfx": "epic_quake",
        "desc": "Active (5 MP): Self-AoE 2d8 + Agility dmg, knock foes 15ft, STUN (1t), & heal 2d6 + Agility HP!"
      }
    ]
  },
  {
    "id": "ranger_spirit_usher",
    "classId": "ranger",
    "name": "Spirit Usher",
    "source": "Wilds Strider",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Spirit Usher Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "spectral_dead",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Spirit Usher companion!"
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
        "name": "Alpha Spirit Usher Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Agility, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "ranger_snake_speaker",
    "classId": "ranger",
    "name": "Snake Speaker",
    "source": "Wilds Strider",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Snake Speaker Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "wolf",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Snake Speaker companion!"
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
        "name": "Alpha Snake Speaker Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Agility, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "ranger_wasteland_strider",
    "classId": "ranger",
    "name": "Wasteland Strider",
    "source": "Wilds Strider",
    "desc": "Wilderness warden trapping enemies in thorn thickets, brewing remedies, and calling ironwood guardians.",
    "abilities": [
      {
        "level": 1,
        "name": "Wasteland Strider Remedy",
        "type": "active",
        "ooc": true,
        "icon": "🌿",
        "mp": 8,
        "craftItem": "health_potion",
        "hpRegen": 2,
        "thornsDmg": 3,
        "epicVfx": "epic_nature",
        "desc": "Passive: +2 HP/Turn Regen & 3 Thorns. Active (8 MP, anytime): Brew free Health Potion."
      },
      {
        "level": 5,
        "name": "Wasteland Strider Briar-Trap",
        "type": "active",
        "icon": "🌲",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "web",
          "duration": 3,
          "dmgPerTurn": 4,
          "label": "Thorn Tangle"
        },
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "nature",
        "rootTurns": 2,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Thorns"
        },
        "epicVfx": "epic_nature",
        "desc": "Active (3 MP): Grow Thorn Tangle AoE (2d6 + Agility), ROOT (0ft, 2t), & 4/t Bleed (3t)."
      },
      {
        "level": 10,
        "name": "Awaken Wasteland Strider Warden",
        "type": "active",
        "icon": "🌳",
        "mp": 5,
        "summonKey": "forest_defender",
        "shieldTurns": 4,
        "partyBuff": {
          "ac": 2,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_nature",
        "desc": "Active (5 MP): Summon an Ironwood Forest Defender & bless party (+10 HP, +2 AC, 3t)!"
      }
    ]
  },
  {
    "id": "rogue_cat_burglar",
    "classId": "rogue",
    "name": "Cat Burglar",
    "source": "Guild Craft",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Cat Burglar Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "fey_hound",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Cat Burglar companion!"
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
        "name": "Alpha Cat Burglar Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Agility, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "rogue_dawn_blade",
    "classId": "rogue",
    "name": "Dawn Blade",
    "source": "Guild Craft",
    "desc": "Radiant beacon sustaining the entire party with consecrated ground, barrier domes, and restorative hymns.",
    "abilities": [
      {
        "level": 1,
        "name": "Dawn Blade Grace",
        "type": "passive",
        "icon": "☀️",
        "healBonus": 4,
        "undeadDmgBonus": 3,
        "bonusMp": 2,
        "desc": "Passive: +2 Max MP, +4 Heal Power on spells & potions, and +3 DMG vs Undead."
      },
      {
        "level": 5,
        "name": "Dawn Blade Sanctuary",
        "type": "active",
        "ooc": true,
        "icon": "💚",
        "mp": 3,
        "healDice": "2d6",
        "healStat": "agility",
        "partyBuff": {
          "ac": 3,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_party_rally",
        "desc": "Active (3 MP, anytime): Heal 2d6 + Agility HP & fortify every ally (+10 HP, +3 AC, 3t)!"
      },
      {
        "level": 10,
        "name": "Avatar of Dawn Blade",
        "type": "active",
        "icon": "🌟",
        "mp": 5,
        "summonKey": "celestial_avatar",
        "aoe": {
          "radiusSq": 2,
          "hazard": "radiant",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Sacred Sun"
        },
        "dmgDice": "2d8",
        "dmgStat": "agility",
        "dmgType": "radiant",
        "undeadDouble": true,
        "epicVfx": "epic_divine",
        "desc": "Active (5 MP): Consecrate AoE (2d8 + Agility radiant, 2x Undead) & call a flying Celestial Avatar!"
      }
    ]
  },
  {
    "id": "rogue_sapper",
    "classId": "rogue",
    "name": "Sapper",
    "source": "Guild Craft",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Sapper Munitions",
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
        "dmgStat": "agility",
        "dmgType": "acid",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "epicVfx": "epic_meteor",
        "desc": "Active (3 MP): Lob Alchemical Vat AoE (2d6 + Agility acid, 5/t 3t) melting -3 Enemy AC!"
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
        "dmgStat": "agility",
        "dmgType": "fire",
        "pushFt": 15,
        "craftItem": "alchemist_bomb",
        "epicVfx": "epic_meteor",
        "desc": "Active (5 MP): Massive 3d6 + 3 + Agility blast, push 15ft, Scorch AoE (6/t), & forge a free Bomb!"
      }
    ]
  },
  {
    "id": "rogue_smuggler",
    "classId": "rogue",
    "name": "Smuggler",
    "source": "Guild Craft",
    "desc": "Gloom-stalker blinking behind enemy lines, shedding agro in shadow veils, and executing marked targets.",
    "abilities": [
      {
        "level": 1,
        "name": "Smuggler Guile",
        "type": "passive",
        "icon": "🌑",
        "critRange": 11,
        "goldFindPct": 20,
        "bonusSpeedFt": 5,
        "desc": "Passive: Crit on 11+ (2d6), +5ft Speed, and +20% Gold Find from slain foes."
      },
      {
        "level": 5,
        "name": "Umbral Ambush",
        "type": "active",
        "icon": "🗡️",
        "mp": 3,
        "teleportFt": 25,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "shadow",
        "evadeTurns": 3,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Shadow Bleed"
        },
        "epicVfx": "epic_shadow_assault",
        "desc": "Active (3 MP): Teleport 25ft, slash nearby foes (2d6 + Agility shadow, 4/t Bleed), & +2 AC Veil (3t)."
      },
      {
        "level": 10,
        "name": "Eclipse Execution",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "executeBonus": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "evadeTurns": 3,
        "epicVfx": "epic_execute",
        "desc": "Active (5 MP, 1/Combat): Guaranteed Crit (2x dmg if foe <= 40% HP), shred -3 AC, & +2 AC Veil!"
      }
    ]
  },
  {
    "id": "rogue_soulspy",
    "classId": "rogue",
    "name": "Soulspy",
    "source": "Guild Craft",
    "desc": "Blight-weaver of Soulspy decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Soulspy Plague-Mark",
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
        "name": "Call Soulspy Husk",
        "type": "active",
        "icon": "🧟",
        "mp": 4,
        "summonKey": "ghoul",
        "summonHpBonus": 8,
        "dmgDice": "1d8",
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "chillTurns": 2,
        "epicVfx": "necromancer_raise",
        "desc": "Active (4 MP): Blast foe for 1d8 + Agility necrotic (-2 ATK 2t) & raise a paralyzing Risen Ghoul!"
      },
      {
        "level": 10,
        "name": "Soulspy Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Soulspy Rot"
        },
        "dmgDice": "3d6",
        "dmgStat": "agility",
        "dmgType": "necrotic",
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "lifeDrainPct": 0.5,
        "epicVfx": "lich_legion",
        "desc": "Active (5 MP): Flood area with Soulspy Rot (3d6 + Agility necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "rogue_underfoot",
    "classId": "rogue",
    "name": "Underfoot",
    "source": "Guild Craft",
    "desc": "Gloom-stalker blinking behind enemy lines, shedding agro in shadow veils, and executing marked targets.",
    "abilities": [
      {
        "level": 1,
        "name": "Underfoot Guile",
        "type": "passive",
        "icon": "🌑",
        "critRange": 11,
        "goldFindPct": 20,
        "bonusSpeedFt": 5,
        "desc": "Passive: Crit on 11+ (2d6), +5ft Speed, and +20% Gold Find from slain foes."
      },
      {
        "level": 5,
        "name": "Umbral Ambush",
        "type": "active",
        "icon": "🗡️",
        "mp": 3,
        "teleportFt": 25,
        "dmgDice": "2d6",
        "dmgStat": "agility",
        "dmgType": "shadow",
        "evadeTurns": 3,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Shadow Bleed"
        },
        "epicVfx": "epic_shadow_assault",
        "desc": "Active (3 MP): Teleport 25ft, slash nearby foes (2d6 + Agility shadow, 4/t Bleed), & +2 AC Veil (3t)."
      },
      {
        "level": 10,
        "name": "Eclipse Execution",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "oncePerCombat": true,
        "guaranteedCrit": true,
        "executeBonus": true,
        "armorShred": {
          "ac": 3,
          "turns": 3
        },
        "evadeTurns": 3,
        "epicVfx": "epic_execute",
        "desc": "Active (5 MP, 1/Combat): Guaranteed Crit (2x dmg if foe <= 40% HP), shred -3 AC, & +2 AC Veil!"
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
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Black Powder Sorcery Munitions",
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
    "id": "sorcerer_cold_blooded",
    "classId": "sorcerer",
    "name": "Cold-Blooded",
    "source": "Sorcerous Origin",
    "desc": "Sanguine Cold-Blooded specialist who drains life force on hit, shrouds the earth in crimson mist, and feasts on wounded foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Cold-Blooded Thirst",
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
          "label": "Cold-Blooded Blight"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Cold-Blooded Blight AoE (2d6 + Arcana necrotic, 4/t 3t) & drain 60% dmg as HP."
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
    "id": "sorcerer_hungering",
    "classId": "sorcerer",
    "name": "Hungering",
    "source": "Sorcerous Origin",
    "desc": "Sanguine Hungering specialist who drains life force on hit, shrouds the earth in crimson mist, and feasts on wounded foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Hungering Thirst",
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
          "label": "Hungering Blight"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "necrotic",
        "lifeDrainPct": 0.6,
        "epicVfx": "necrotic_cataclysm",
        "desc": "Active (3 MP): Unleash Hungering Blight AoE (2d6 + Arcana necrotic, 4/t 3t) & drain 60% dmg as HP."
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
    "id": "sorcerer_resonant_body",
    "classId": "sorcerer",
    "name": "Resonant Body",
    "source": "Sorcerous Origin",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Resonant Body Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
    "id": "sorcerer_rifthopper",
    "classId": "sorcerer",
    "name": "Rifthopper",
    "source": "Sorcerous Origin",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Rifthopper Quickstep",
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
    "id": "sorcerer_spore_sorcery",
    "classId": "sorcerer",
    "name": "Spore Sorcery",
    "source": "Sorcerous Origin",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Spore Sorcery Munitions",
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
    "id": "sorcerer_wastelander",
    "classId": "sorcerer",
    "name": "Wastelander",
    "source": "Sorcerous Origin",
    "desc": "Wilderness warden trapping enemies in thorn thickets, brewing remedies, and calling ironwood guardians.",
    "abilities": [
      {
        "level": 1,
        "name": "Wastelander Remedy",
        "type": "active",
        "ooc": true,
        "icon": "🌿",
        "mp": 8,
        "craftItem": "health_potion",
        "hpRegen": 2,
        "thornsDmg": 3,
        "epicVfx": "epic_nature",
        "desc": "Passive: +2 HP/Turn Regen & 3 Thorns. Active (8 MP, anytime): Brew free Health Potion."
      },
      {
        "level": 5,
        "name": "Wastelander Briar-Trap",
        "type": "active",
        "icon": "🌲",
        "mp": 3,
        "aoe": {
          "radiusSq": 2,
          "hazard": "web",
          "duration": 3,
          "dmgPerTurn": 4,
          "label": "Thorn Tangle"
        },
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "nature",
        "rootTurns": 2,
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Thorns"
        },
        "epicVfx": "epic_nature",
        "desc": "Active (3 MP): Grow Thorn Tangle AoE (2d6 + Arcana), ROOT (0ft, 2t), & 4/t Bleed (3t)."
      },
      {
        "level": 10,
        "name": "Awaken Wastelander Warden",
        "type": "active",
        "icon": "🌳",
        "mp": 5,
        "summonKey": "forest_defender",
        "shieldTurns": 4,
        "partyBuff": {
          "ac": 2,
          "healBase": 10,
          "turns": 3
        },
        "epicVfx": "epic_nature",
        "desc": "Active (5 MP): Summon an Ironwood Forest Defender & bless party (+10 HP, +2 AC, 3t)!"
      }
    ]
  },
  {
    "id": "warlock_ancient_dragons",
    "classId": "warlock",
    "name": "Ancient Dragons",
    "source": "Eldritch Pact",
    "desc": "Draconic fury channeling sweeping breath cones, blazing ground zones, and boss-slaying ferocity.",
    "abilities": [
      {
        "level": 1,
        "name": "Ancient Dragons Scales",
        "type": "passive",
        "icon": "🐉",
        "bonusAc": 1,
        "spellDmgBonus": 2,
        "bossDmgBonus": 3,
        "desc": "Passive: +1 AC, +2 Spell DMG, and +3 DMG vs Boss monsters."
      },
      {
        "level": 5,
        "name": "Ancient Dragons Breath",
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
        "dot": {
          "dmg": 4,
          "turns": 3,
          "label": "Dragonfire"
        },
        "epicVfx": "epic_dragon_breath",
        "desc": "Active (3 MP): Exhale Dragonfire AoE (2d8 + Arcana fire, 5/t 3t) & ignite foe (4/t)."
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
    "id": "warlock_animal_lords",
    "classId": "warlock",
    "name": "Animal Lords",
    "source": "Eldritch Pact",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Animal Lords Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "wolf",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Animal Lords companion!"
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
        "name": "Alpha Animal Lords Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Arcana, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "warlock_hunter_in_darkness",
    "classId": "warlock",
    "name": "Hunter in Darkness",
    "source": "Eldritch Pact",
    "desc": "Blight-weaver of Hunter in Darkness decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Hunter in Darkness Plague-Mark",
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
        "name": "Call Hunter in Darkness Husk",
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
        "name": "Hunter in Darkness Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Hunter in Darkness Rot"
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
        "desc": "Active (5 MP): Flood area with Hunter in Darkness Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "warlock_old_wood",
    "classId": "warlock",
    "name": "Old Wood",
    "source": "Eldritch Pact",
    "desc": "Armored bastion absorbing punishment, reflecting incoming strikes, and anchoring the squad behind iron walls.",
    "abilities": [
      {
        "level": 1,
        "name": "Old Wood Bulwark",
        "type": "passive",
        "icon": "🛡️",
        "bonusAc": 2,
        "bonusHp": 5,
        "dmgReduce": 2,
        "thornsDmg": 3,
        "desc": "Passive: +2 AC, +5 Max HP, -2 DMG Taken, and 3 melee Thorns backlash."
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
    "id": "warlock_primordial",
    "classId": "warlock",
    "name": "Primordial",
    "source": "Eldritch Pact",
    "desc": "Planar binder calling otherworldly fiends & celestial forces while raining high-arcane sigils.",
    "abilities": [
      {
        "level": 1,
        "name": "Primordial Pact-Rune",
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
        "name": "Primordial Sovereign Sigil",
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
    "id": "warlock_wyrdweaver",
    "classId": "warlock",
    "name": "Wyrdweaver",
    "source": "Eldritch Pact",
    "desc": "Blight-weaver of Wyrdweaver decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Wyrdweaver Plague-Mark",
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
        "name": "Call Wyrdweaver Husk",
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
        "name": "Wyrdweaver Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Wyrdweaver Rot"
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
        "desc": "Active (5 MP): Flood area with Wyrdweaver Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "arcanist_cantrip_adept",
    "classId": "arcanist",
    "name": "Cantrip Adept",
    "source": "Arcane Tradition",
    "desc": "Relentless martial artist weaving bonus-action dashes, critical multi-strikes, and ruthless executes.",
    "abilities": [
      {
        "level": 1,
        "name": "Cantrip Adept Stance",
        "type": "passive",
        "icon": "⚔️",
        "critRange": 11,
        "bonusAtk": 1,
        "bonusSpeedFt": 5,
        "desc": "Passive: +1 Attack, +5ft Speed, and strikes land Critical Hits on 11+ (2d6)."
      },
      {
        "level": 5,
        "name": "Cantrip Adept Rush",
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
        "name": "Cantrip Adept Tempest",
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
    "id": "arcanist_familiar_master",
    "classId": "arcanist",
    "name": "Familiar Master",
    "source": "Arcane Tradition",
    "desc": "Companion-master fighting alongside summoned creatures while rallying the entire pack.",
    "abilities": [
      {
        "level": 1,
        "name": "Summon Familiar Master Ally",
        "type": "active",
        "icon": "🐾",
        "mp": 2,
        "summonKey": "fey_hound",
        "summonHpBonus": 10,
        "summonDmgBonus": 2,
        "epicVfx": "epic_beast_spirit",
        "desc": "Passive: Summoned allies gain +10 HP & +2 DMG. Active (2 MP): Summon a controllable Familiar Master companion!"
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
        "name": "Alpha Familiar Master Stampede",
        "type": "active",
        "icon": "🦁",
        "mp": 5,
        "oncePerCombat": true,
        "summonKey": "shadow_mastiff",
        "summonCount": 2,
        "dmgDice": "2d6",
        "dmgStat": "arcana",
        "dmgType": "piercing",
        "partyBuff": {
          "ac": 2,
          "atk": 3,
          "turns": 3
        },
        "epicVfx": "epic_beast_spirit",
        "desc": "Active (5 MP, 1/Combat): Strike for 2d6 + Arcana, buff party (+3 ATK, +2 AC), & summon TWO elite allies!"
      }
    ]
  },
  {
    "id": "arcanist_gravebinding",
    "classId": "arcanist",
    "name": "Gravebinding",
    "source": "Arcane Tradition",
    "desc": "Blight-weaver of Gravebinding decaying armor in cursed ground and calling risen servitors to overwhelm foes.",
    "abilities": [
      {
        "level": 1,
        "name": "Gravebinding Plague-Mark",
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
        "name": "Call Gravebinding Husk",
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
        "name": "Gravebinding Cataclysm",
        "type": "active",
        "icon": "💀",
        "mp": 5,
        "aoe": {
          "radiusSq": 2,
          "hazard": "necrotic",
          "duration": 3,
          "dmgPerTurn": 5,
          "label": "Gravebinding Rot"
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
        "desc": "Active (5 MP): Flood area with Gravebinding Rot (3d6 + Arcana necrotic, -3 AC 3t) & drain 50% as HP!"
      }
    ]
  },
  {
    "id": "arcanist_school_of_black_powder",
    "classId": "arcanist",
    "name": "School of Black Powder",
    "source": "Arcane Tradition",
    "desc": "Volatile powder & elixir crafter supercharging Alchemist Bombs and drenching arenas in caustic oil.",
    "abilities": [
      {
        "level": 1,
        "name": "Black Powder Munitions",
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
    "id": "arcanist_school_of_liminality",
    "classId": "arcanist",
    "name": "School of Liminality",
    "source": "Arcane Tradition",
    "desc": "Temporal skirmisher manipulating turn tempo, teleporting through rifts, and doubling spell bursts.",
    "abilities": [
      {
        "level": 1,
        "name": "Liminality Quickstep",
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
  }
]);
