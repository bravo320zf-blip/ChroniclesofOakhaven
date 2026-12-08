/* ============================================================
   CORE RACES
   Add new races by creating another file in data/races/
   and calling window.OAKHAVEN.registerRaces([...]).
   ============================================================ */
window.OAKHAVEN.registerRaces([
  {
    id: "human",
    name: "Human",
    icon: "🧑",
    trait: "Versatile Frontier Spirit: +10% Gold Find, +1 Persuasion & +1 Perception checks.",
    desc: "+1 Luck, +2 Max HP, +15 GP • +10% Gold Find, +1 Persuasion, +1 Perception. Adaptable frontier folk who thrive anywhere.",
    statBonuses: { luck: 1 },
    bonusHp: 2,
    bonusMp: 0,
    bonusAc: 0,
    bonusGold: 15,
    passives: { goldFindPct: 10, skillBonus: { Persuasion: 1, Perception: 1 } }
  },
  {
    id: "elf",
    name: "High Elf",
    icon: "✨",
    trait: "Arcane Birthright: 35ft Speed, +1 Spell DMG, and +2 Arcana checks.",
    desc: "+1 Arcana, +1 Agility, +2 Max MP • +1 Spell DMG, 35ft Speed, +2 Arcana checks. Graceful scholars attuned to ley-line magic.",
    statBonuses: { arcana: 1, agility: 1 },
    bonusHp: 0,
    bonusMp: 2,
    bonusAc: 0,
    bonusGold: 0,
    passives: { spellDmgBonus: 1, skillBonus: { Arcana: 2 } }
  },
  {
    id: "dwarf",
    name: "Mountain Dwarf",
    icon: "⛰️",
    trait: "Stoneblood Fortitude: -1 Damage Taken from all hits and +2 Athletics checks.",
    desc: "+1 Might, +1 Spirit, +4 Max HP • -1 DMG Taken, +2 Athletics checks. Hardy stone-born bulwarks forged in mountain halls.",
    statBonuses: { might: 1, spirit: 1 },
    bonusHp: 4,
    bonusMp: 0,
    bonusAc: 0,
    bonusGold: 0,
    passives: { dmgReduce: 1, skillBonus: { Athletics: 2 } }
  },
  {
    id: "halfling",
    name: "Halfling",
    icon: "🍀",
    trait: "Boundless Fortune: Critical Hits on 11+ (2d6) and +2 Stealth checks.",
    desc: "+1 Agility, +2 Luck, +10 GP • Crit 11+, +2 Stealth checks. Nimble wanderers whose uncanny luck turns disaster aside.",
    statBonuses: { agility: 1, luck: 2 },
    bonusHp: 0,
    bonusMp: 0,
    bonusAc: 0,
    bonusGold: 10,
    passives: { critRange: 11, skillBonus: { Stealth: 2 } }
  },
  {
    id: "half_orc",
    name: "Half-Orc",
    icon: "🪓",
    trait: "Relentless Ferocity: +1 Attack, +2 DMG vs Bosses, and +2 Athletics checks.",
    desc: "+2 Might, +4 Max HP • +1 ATK, +2 DMG vs Bosses, +2 Athletics checks. Fierce frontier champions built to break monstrous foes.",
    statBonuses: { might: 2 },
    bonusHp: 4,
    bonusMp: 0,
    bonusAc: 0,
    bonusGold: 0,
    passives: { bonusAtk: 1, bossDmgBonus: 2, skillBonus: { Athletics: 2 } }
  }
]);
