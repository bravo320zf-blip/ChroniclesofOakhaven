/* ============================================================
   EXPANSION SKILLS
   ============================================================ */
window.OAKHAVEN.registerSkills([
  {
    name: "Alchemy",
    icon: "⚗️",
    category: "Craft",
    checkDesc: "+2 to Alchemy skill checks (brewing, elixirs & volatile hazards).",
    desc: "+2 Alchemy checks • +3 Bomb/Torch DMG, +3 HP/+2 MP from Potions & 25% double-brew at Forge.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Alchemy checks" },
      { tag: "Combat", text: "+3 Bomb & Torch DMG; Potions restore an extra +3 HP & +2 MP" },
      { tag: "Forge", text: "25% chance when crafting Potions or Bombs to brew an extra copy free" }
    ]
  },
  {
    name: "Survival",
    icon: "🏕️",
    category: "Wilderness",
    checkDesc: "+2 to Survival skill checks (blizzards, bogs & harsh terrain).",
    desc: "+2 Survival checks • Free Inn Rest at the Rusty Flagon & +15% HP/MP recovery after battles and trails.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Survival checks" },
      { tag: "Town", text: "Free Inn Rest (0 GP) at the Rusty Flagon Tavern" },
      { tag: "Outskirts", text: "Recover 15% Max HP & MP after winning a battle or reaching a new Outskirts map" }
    ]
  },
  {
    name: "Tinkering",
    icon: "⚙️",
    category: "Craft",
    checkDesc: "+2 to Tinkering skill checks (clockwork traps, gears & mechanisms).",
    desc: "+2 Tinkering checks • -15% Forge gold cost, 25% material refund on craft & +1 AC.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Tinkering checks" },
      { tag: "Forge", text: "-15% Forge crafting gold cost & 25% chance to salvage 1 material when crafting" },
      { tag: "Defense", text: "+1 Armor Class from finely tuned gear" }
    ]
  },
  {
    name: "Intimidation",
    icon: "😠",
    category: "Social",
    checkDesc: "+2 to Intimidation skill checks (coercion, threats & breaking morale).",
    desc: "+2 Intimidation checks • -10% Guildhall & Forge fees; non-boss foes start battles Rattled (-1 ATK, 2t).",
    perks: [
      { tag: "Checks", text: "+2 bonus on Intimidation checks" },
      { tag: "Town", text: "10% discount on Guildhall training fees and Forge crafting gold costs" },
      { tag: "Combat", text: "Non-boss foes start combat Rattled (-1 Enemy ATK for 2 turns)" }
    ]
  }
]);
