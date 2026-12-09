/* ============================================================
   EXPANSION STARTER SPELLS (Tactical Rework — Build-Defining!)
   Every spell registered here also automatically generates a
   Rare Spell Scroll in the general loot table.
   ============================================================ */
window.OAKHAVEN.registerSpells([
  {
    name: "Chain Lightning",
    mp: 4,
    castingTime: "action",
    combat: true,
    ooc: false,
    icon: "⚡",
    rangeFt: 45,
    dmgDice: "2d6",
    dmgBonus: 2,
    dmgStat: "arcana",
    dmgType: "lightning",
    chainTargets: 2,
    chainRangeFt: 15,
    chillTurns: 1,
    desc: "45ft Arcing Bolt: deals 2d6 + 2 + Arcana lightning dmg, CHAINS across up to 2 additional foes within 15ft, and jolts targets (-2 ATK, 1t)."
  },
  {
    name: "Sunburst",
    mp: 5,
    castingTime: "action",
    combat: true,
    ooc: false,
    icon: "🌟",
    rangeFt: 35,
    aoe: { radiusSq: 2, shape: "circle", hazard: "radiant", hazardDmg: 3, turns: 2, difficult: false, label: "Consecrated Sunflare" },
    dmgDice: "2d8",
    dmgStat: "spirit",
    dmgType: "radiant",
    undeadDouble: true,
    stunTurns: 1,
    desc: "35ft Solar Detonation (10ft radius): deals 2d8 + Spirit radiant dmg (2x vs Undead), STUNS foes inside for 1 turn, and leaves a burning Sunflare zone (3 radiant/t, 2t)."
  },
  {
    name: "Vampiric Touch",
    mp: 4,
    castingTime: "action",
    combat: true,
    ooc: false,
    icon: "🩸",
    rangeFt: 5,
    dmgDice: "1d8",
    dmgBonus: 2,
    dmgStat: "arcana",
    dmgType: "necrotic",
    healDice: "1d6",
    healStat: "spirit",
    lifeDrainPct: 0.5,
    dot: { dmg: 3, turns: 2, label: "Withering" },
    chillTurns: 2,
    desc: "Melee Life-Siphon: deals 1d8 + 2 + Arcana necrotic dmg, drains 50% dmg dealt + 1d6 + Spirit HP, and inflicts Withering (3 dmg/t & -2 ATK, 2t)."
  },
  {
    name: "Stone Skin",
    mp: 3,
    castingTime: "bonus",
    combat: true,
    ooc: true,
    icon: "🪨",
    shieldTurns: 4,
    dmgReduceTurns: { amt: 3, turns: 4 },
    desc: "Bonus Action (anytime): hardens flesh into living granite for 4 turns, granting +3 AC AND flat -3 damage taken from every incoming hit."
  }
]);
