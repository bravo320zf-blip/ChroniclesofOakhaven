/* ============================================================
   CORE SKILLS
   Add new skills by creating another file in data/skills/
   and calling window.OAKHAVEN.registerSkills([...]).
   ============================================================ */
window.OAKHAVEN.registerSkills([
  {
    name: "Lockpicking",
    icon: "🗝️",
    category: "Subterfuge",
    checkDesc: "+2 to Lockpicking skill checks (chests, vaults & sealed doors).",
    desc: "+2 Lockpicking checks • +15% Gold from battles & quests, +15% post-battle bonus treasure chance.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Lockpicking checks" },
      { tag: "Economy", text: "+15% Gold earned from battles & quest endings (party-wide)" },
      { tag: "Loot", text: "15% chance after battle to pry open a bonus treasure drop" }
    ]
  },
  {
    name: "Stealth",
    icon: "🥷",
    category: "Subterfuge",
    checkDesc: "+2 to Stealth skill checks (sneaking, ambushes & shadows).",
    desc: "+2 Stealth checks • 0 damage on Escape, +2 Combat Initiative & +2 Round 1 Ambush DMG.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Stealth checks" },
      { tag: "Combat", text: "+2 Combat Initiative & +2 Ambush DMG on your first Round 1 attack" },
      { tag: "Escape", text: "Flee battles cleanly with 0 parting damage" }
    ]
  },
  {
    name: "Lore",
    icon: "📚",
    category: "Arcane",
    checkDesc: "+2 to Lore skill checks (ancient runes, riddles & arcane history).",
    desc: "+2 Lore checks • +10% XP from battles & quests, and -15% Guildhall Spell Study gold cost.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Lore checks" },
      { tag: "Progression", text: "+10% XP earned from battles & quest endings (party-wide)" },
      { tag: "Town", text: "15% discount on Guildhall Spell Study gold costs" }
    ]
  },
  {
    name: "Athletics",
    icon: "💪",
    category: "Physical",
    checkDesc: "+2 to Athletics skill checks (climbing, swimming & feats of strength).",
    desc: "+2 Athletics checks • +5ft tactical Movement Speed & +4 Max HP.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Athletics checks" },
      { tag: "Combat", text: "+5ft tactical Movement Speed on battlemaps" },
      { tag: "Vitality", text: "+4 Max HP permanently" }
    ]
  },
  {
    name: "Perception",
    icon: "👁️",
    category: "Scouting",
    checkDesc: "+2 to Perception skill checks (traps, secrets & hidden threats).",
    desc: "+2 Perception checks • Spot hidden Outskirts events 4 tiles away, +1 Initiative & +1 Attack.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Perception checks" },
      { tag: "Outskirts", text: "Reveals hidden encounters & map scenes up to 4 tiles away" },
      { tag: "Combat", text: "+1 Combat Initiative & +1 Attack Bonus" }
    ]
  },
  {
    name: "Herbalism",
    icon: "🌿",
    category: "Wilderness",
    checkDesc: "+2 to Herbalism skill checks (foraging, poisons & healing flora).",
    desc: "+2 Herbalism checks • 40% chance to forage bonus herbs on Outskirts maps & +3 HP from Potions/Short Rests.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Herbalism checks" },
      { tag: "Outskirts", text: "40% chance per new Outskirts map to forage Glowcap Spores, Oils, Essences or a Health Potion" },
      { tag: "Recovery", text: "+3 bonus HP healed from Potions & Campfire Short Rests" }
    ]
  },
  {
    name: "Persuasion",
    icon: "🗣️",
    category: "Social",
    checkDesc: "+2 to Persuasion skill checks (parley, bluffing & diplomacy).",
    desc: "+2 Persuasion checks • -10% Shop prices, -15% Hire fees, -20% Temple costs & 5 GP Tavern rumors.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Persuasion checks" },
      { tag: "Town", text: "-10% Market & Merchant buy prices, -20% Temple costs, 50% off Bram's Bar Rumor" },
      { tag: "Party", text: "15% discount on Tavern companion sign-on contract fees" }
    ]
  },
  {
    name: "Tracking",
    icon: "🐾",
    category: "Wilderness",
    checkDesc: "+2 to Tracking skill checks (following trails & navigating wilds).",
    desc: "+2 Tracking checks • 30% chance to harvest extra materials on Outskirts maps & +2 DMG vs. Bosses/Beasts.",
    perks: [
      { tag: "Checks", text: "+2 bonus on Tracking checks" },
      { tag: "Outskirts", text: "30% chance per new Outskirts map to track Ore, Bone Dust, Runed Shards or Dragonscale" },
      { tag: "Combat", text: "+2 bonus DMG against Bosses & Beasts" }
    ]
  }
]);
