/* ============================================================
   CORE ITEMS & SHOPS
   ============================================================ */
window.OAKHAVEN.registerItems({
      // Weapons
      novice_cudgel:   { id:"novice_cudgel", name:"Novice's Cudgel", type:"weapon", rarity:"common", atk:0, value:2, passives:{ healBonus:1, undeadDmgBonus:1 }, activeAbility:{ name:"Humble Blessing", icon:"🪵", charges:1, ooc:true, healBase:4, healStat:"spirit", desc:"1/Day: Offer a quiet temple blessing with the oak club to mend 4 + Spirit HP." }, desc:"Humble temple-blessed oak club (+1 Healing, +1 vs Undead) with Humble Blessing." },
      iron_sword:      { id:"iron_sword", name:"Iron Longsword", type:"weapon", rarity:"common", atk:1, value:18, passives:{ skillBonus:{ Athletics:1 } }, activeAbility:{ name:"Measured Parry-Cut", icon:"⚔️", charges:1, dmgDice:"1d6", dmgStat:"might", dmgType:"slashing", shieldTurns:1, desc:"1/Day: Bind steel cleanly and step into a disciplined cut for 1d6 + Might slashing dmg and +3 AC (1t)." }, desc:"Dependable Oakhaven-forged frontier arming sword (+1 Athletics) with Measured Parry-Cut." },
      steel_dagger:    { id:"steel_dagger", name:"Steel Dagger", type:"weapon", rarity:"common", atk:1, agility:1, value:22, passives:{ critRange:11, skillBonus:{ Stealth:1 } }, activeAbility:{ name:"Quick Feint-Thrust", icon:"🗡️", charges:1, dmgDice:"1d6", dmgStat:"agility", dmgType:"physical", evadeTurns:1, desc:"1/Day: Slip past the foe's guard for 1d6 + Agility dmg and Evade (1t)." }, desc:"Keenly balanced frontier steel dagger (+1 Attack, +1 Agility, Crit 11+, +1 Stealth) with Quick Feint-Thrust." },
      runed_staff:     { id:"runed_staff", name:"Runed Oak Staff", type:"weapon", rarity:"common", atk:1, arcana:1, value:22, passives:{ spellDmgBonus:1, skillBonus:{ Arcana:1 } }, activeAbility:{ name:"Rune Focus-Spark", icon:"🪄", charges:1, mp:1, dmgDice:"1d6", dmgStat:"arcana", dmgType:"arcane", restoreMp:2, desc:"1/Day (1 MP): Channel the carved oak runes for 1d6 + Arcana arcane dmg and reclaim +2 MP." }, desc:"Carved oaken staff etched with focusing runes (+1 Spell Dmg, +1 Arcana) with Rune Focus-Spark." },
      blessed_mace:    { id:"blessed_mace", name:"Blessed Mace", type:"weapon", rarity:"common", atk:1, spirit:1, value:22, passives:{ undeadDmgBonus:2, healBonus:1 }, activeAbility:{ name:"Dawn-Chased Strike", icon:"🔨", charges:1, dmgDice:"1d6", dmgStat:"spirit", dmgType:"radiant", undeadDouble:true, desc:"1/Day: Deliver a temple-blessed blow for 1d6 + Spirit radiant dmg (2x vs Undead)!" }, desc:"Silver-chased temple mace (+2 vs Undead, +1 Healing) with Dawn-Chased Strike." },
      hunting_blade:   { id:"hunting_blade", name:"Hunting Blade", type:"weapon", rarity:"common", atk:1, agility:1, value:20, passives:{ skillBonus:{ Survival:1 } }, activeAbility:{ name:"Hamstring Slash", icon:"🔪", charges:1, dmgDice:"1d6", dmgStat:"agility", dmgType:"physical", dot:{ dmg:2, turns:2, label:"Bleed" }, desc:"1/Day: Quick hunter's cut for 1d6 + Agility dmg and Bleed (2/t, 2t)." }, desc:"Balanced frontier hunting blade favored by Thornwood trackers (+1 Attack, +1 Agility, +1 Survival) with Hamstring Slash." },
      fine_steel_blade:{ id:"fine_steel_blade", name:"Fine Steel Sword", type:"weapon", rarity:"uncommon", atk:2, might:1, value:52, passives:{ critRange:11 }, activeAbility:{ name:"Riposte Thrust", icon:"⚔️", charges:1, dmgDice:"1d8", dmgStat:"might", dmgType:"physical", shieldTurns:1, desc:"1/Day: Parry cleanly with tempered frontier steel, counter-thrusting for 1d8 + Might dmg and +3 AC (1t)." }, desc:"Cleanly tempered frontier arming sword (+2 Attack, +1 Might, Crit 11+) with Riposte Thrust." },
      dwarven_waraxe:  { id:"dwarven_waraxe", name:"Dwarven Waraxe", type:"weapon", rarity:"uncommon", atk:3, might:1, value:85, passives:{ bossDmgBonus:2, skillBonus:{ Athletics:1 } }, activeAbility:{ name:"Beard-Iron Cleave", icon:"🪓", charges:1, dmgDice:"2d6", dmgStat:"might", dmgType:"physical", stunTurns:1, desc:"1/Day: Swing the heavy dwarven battle-blade in a staggering arc for 2d6 + Might dmg and Stun (1t)!" }, desc:"Broad-bearded dwarven steel waraxe balanced for brutal overhead swings (+3 Attack, +1 Might, +2 vs Bosses, +1 Athletics) with Beard-Iron Cleave." },
      venomfang_blade: { id:"venomfang_blade", name:"Venomfang Blade", type:"weapon", rarity:"uncommon", atk:3, agility:1, value:80, passives:{ critRange:11 }, activeAbility:{ name:"Serpent's Sting", icon:"🐍", charges:2, dmgDice:"1d8", dmgStat:"agility", dmgType:"poison", dot:{ dmg:3, turns:3, label:"Venom" }, desc:"2/Day: Slash with the grooved viper-blade for 1d8 + Agility dmg and Venom (3 dmg/t, 3t)!" }, desc:"Green-veined frontier sabre (+Crit) that inflicts lingering poison with Serpent's Sting." },
      ember_staff:     { id:"ember_staff", name:"Staff of Embers", type:"weapon", rarity:"uncommon", atk:2, arcana:2, value:90, passives:{ spellDmgBonus:2, bombDmgBonus:2 }, activeAbility:{ name:"Cinder Lance", icon:"🔥", charges:2, mp:2, dmgDice:"2d6", dmgStat:"arcana", dmgType:"fire", dot:{ dmg:3, turns:2, label:"Burn" }, desc:"2/Day (2 MP): Hurl a crackling ember bolt for 2d6 + Arcana fire dmg and Burn (3/t, 2t)!" }, desc:"Charred ashwood staff crowned with a living coal (+2 Spell Dmg, +2 Bomb Dmg) with Cinder Lance." },
      sunfire_blade:   { id:"sunfire_blade", name:"Sunfire Greatsword", type:"weapon", rarity:"rare", atk:4, spirit:2, value:140, passives:{ undeadDmgBonus:5, critRange:11, healBonus:2 }, activeAbility:{ name:"Solar Flare Cleave", icon:"☀️", charges:2, mp:2, dmgDice:"2d10", dmgStat:"spirit", dmgType:"radiant", undeadDouble:true, dot:{ dmg:4, turns:2, label:"Sunburn" }, desc:"2/Day (2 MP): Sweep in blazing sunfire for 2d10 + Spirit radiant dmg (2x vs Undead) and Sunburn (4/t, 2t)!" }, desc:"Dawn-gold greatsword forged to purge shadow (+4 Attack, +2 Spirit, +5 vs Undead, Crit 11+, +2 Heal) with Solar Flare Cleave." },
      runeforged_axe:  { id:"runeforged_axe", name:"Runeforged Cleaver", type:"weapon", rarity:"rare", atk:4, might:2, value:135, passives:{ critRange:11, bossDmgBonus:3, thornsDmg:2, skillBonus:{ Athletics:2 } }, activeAbility:{ name:"Runic Sundering", icon:"🪓", charges:2, dmgDice:"2d8", dmgStat:"might", dmgType:"force", chillTurns:2, desc:"2/Day: Ignite the forge-etched runes for 2d8 + Might force dmg and stagger the foe (-2 Enemy ATK, 2t)!" }, desc:"Masterwork Oakhaven battle-cleaver inlaid with glowing force-runes (+4 Attack, +2 Might, Crit 11+, +3 vs Bosses, 2 Thorns, +2 Athletics) with Runic Sundering." },
      astral_rod:      { id:"astral_rod", name:"Astral Arch-Rod", type:"weapon", rarity:"rare", atk:3, arcana:3, value:145, passives:{ spellDmgBonus:3, mpRegen:1, skillBonus:{ Arcana:2 } }, activeAbility:{ name:"Starlight Bolt", icon:"🌠", charges:2, mp:2, dmgDice:"2d8", dmgStat:"arcana", dmgType:"arcane", restoreMp:2, desc:"2/Day (2 MP): Focus astral light into a lance dealing 2d8 + Arcana arcane dmg and restoring +2 MP!" }, desc:"Starlight-etched arch-rod (+3 Spell Dmg, +1 MP/turn, +2 Arcana) that channels Starlight Bolt." },
      cutlass_tides:   { id:"cutlass_tides", name:"Cutlass of the Tides", type:"weapon", rarity:"uncommon", atk:3, agility:2, value:95, passives:{ critRange:11, skillBonus:{ Athletics:2 } }, activeAbility:{ name:"Rip-Tide Slash", icon:"🌊", charges:2, dmgDice:"2d6", dmgStat:"agility", dmgType:"cold", chillTurns:1, evadeTurns:1, desc:"2/Day: Whip the salt-tempered sabre in a foaming arc for 2d6 + Agility cold dmg, Chill (1t), and Evade (1t)!" }, desc:"Salt-tempered coastal sabre etched with curling waves (+3 Attack, +2 Agility, Crit 11+, +2 Athletics) with Rip-Tide Slash." },

      // Armor
      scholar_robes:   { id:"scholar_robes", name:"Scholar's Robes", type:"armor", rarity:"common", ac:1, arcana:1, value:20, passives:{ spellDmgBonus:1, skillBonus:{ Arcana:1 } }, activeAbility:{ name:"Inked Ward-Thread", icon:"👘", charges:1, ooc:true, shieldTurns:1, restoreMp:2, desc:"1/Day: Pull focus through the woven academy threads for +3 AC (1t) and +2 MP." }, desc:"Ink-stained academy robes stitched with minor focusing threads (+1 Spell Dmg, +1 Arcana) with Inked Ward-Thread." },
      leather_armor:   { id:"leather_armor", name:"Studded Leather", type:"armor", rarity:"common", ac:2, value:28, passives:{ skillBonus:{ Stealth:1 } }, activeAbility:{ name:"Nimble Sidestep", icon:"🛡️", charges:1, ooc:true, evadeTurns:1, desc:"1/Day: Roll lightly in supple studded leather for Evade (1t)." }, desc:"Supple frontier leather studded with iron rivets (+2 AC, +1 Stealth) with Nimble Sidestep." },
      chainmail:       { id:"chainmail", name:"Chainmail Hauberk", type:"armor", rarity:"uncommon", ac:3, value:65, passives:{ dmgReduce:1 }, activeAbility:{ name:"Steel-Link Brace", icon:"⛓️", charges:1, shieldTurns:1, desc:"1/Day: Angle the riveted rings against an incoming blow for Shield (1t)." }, desc:"+3 AC, -1 Dmg Taken. Riveted frontier chainmail granting Steel-Link Brace." },
      briarweave_mail: { id:"briarweave_mail", name:"Briarweave Jerkin", type:"armor", rarity:"uncommon", ac:3, agility:1, value:75, passives:{ thornsDmg:2, skillBonus:{ Stealth:2, Survival:1 } }, activeAbility:{ name:"Thorn-Bramble Brace", icon:"🌿", charges:2, ooc:true, shieldTurns:2, desc:"2/Day: Tighten the woven Thornwood briars around you for +3 AC (2t)!" }, desc:"Supple Thornwood ranger jerkin laced with living briars (+3 AC, +1 Agility, 2 Thorns, +2 Stealth, +1 Survival) with Thorn-Bramble Brace." },
      dwarven_plate:   { id:"dwarven_plate", name:"Dwarven Plate", type:"armor", rarity:"rare", ac:4, might:1, value:120, passives:{ dmgReduce:2, thornsDmg:2, skillBonus:{ Athletics:1 } }, activeAbility:{ name:"Anvil-Wall Stance", icon:"🛡️", charges:1, shieldTurns:2, desc:"1/Day: Lock your dwarven pauldrons in a stout defensive wall granting Shield (2t)!" }, desc:"+4 AC, +1 Might, -2 Dmg Taken, Thorns 2, +1 Athletics. Riveted mountain-forge plate granting Anvil-Wall Stance." },
      shadow_vestments:{ id:"shadow_vestments", name:"Shadow-Weave Armor", type:"armor", rarity:"rare", ac:4, agility:2, value:130, passives:{ dmgReduce:2, critRange:11, skillBonus:{ Stealth:3, Lockpicking:2 } }, activeAbility:{ name:"Shadow-Weave Veil", icon:"🌑", charges:2, evadeTurns:2, selfBuffAtk:{ atk:2, turns:2 }, desc:"2/Day: Dissolve into woven gloom for Evade (+2 AC, 2t) and +2 ATK (2t)!" }, desc:"Master-tailored midnight-thread leather armor (+4 AC, +2 Agility, -2 Dmg Taken, Crit 11+, +3 Stealth, +2 Lockpicking) with Shadow-Weave Veil." },

      // Offhand
      wooden_shield:   { id:"wooden_shield", name:"Wooden Buckler", type:"offhand", rarity:"common", ac:1, value:14, passives:{ dmgReduce:1 }, activeAbility:{ name:"Oak-Rim Raise", icon:"🛡️", charges:1, ooc:true, shieldTurns:2, desc:"1/Day: Hoist the iron-rimmed oak buckler squarely across your torso for +3 AC (2t)." }, desc:"Iron-rimmed oak buckler (+1 AC, -1 Dmg Taken) with Oak-Rim Raise." },
      apprentice_tome: { id:"apprentice_tome", name:"Apprentice Grimoire", type:"offhand", rarity:"common", arcana:1, maxMp:2, value:25, passives:{ spellDmgBonus:1, skillBonus:{ Arcana:1 } }, activeAbility:{ name:"Marginalia Spark", icon:"📘", charges:1, ooc:true, restoreMp:3, desc:"1/Day: Recite a dog-eared novice mnemonic to recover +3 MP." }, desc:"+1 Arcana, +2 Max MP, +1 Spell Dmg, +1 Arcana. Dog-eared study grimoire granting Marginalia Spark." },
      steel_shield:    { id:"steel_shield", name:"Steel Heater Shield", type:"offhand", rarity:"uncommon", ac:2, value:52, passives:{ dmgReduce:1, skillBonus:{ Athletics:1 } }, activeAbility:{ name:"Steel Brace", icon:"🛡️", charges:1, shieldTurns:2, desc:"1/Day: Lock shoulder behind the tempered heater shield for +3 AC Bulwark (2t)." }, desc:"Tempered steel heater shield forged for frontier line-fighters (+2 AC, -1 Dmg Taken, +1 Athletics) with Steel Brace." },
      sun_buckler:     { id:"sun_buckler", name:"Sun-Forged Buckler", type:"offhand", rarity:"uncommon", ac:2, spirit:1, value:75, passives:{ undeadDmgBonus:3, dmgReduce:1, healBonus:1 }, activeAbility:{ name:"Dawn-Glint Parry", icon:"☀️", charges:2, ooc:true, shieldTurns:2, dmgDice:"1d8", dmgStat:"spirit", dmgType:"radiant", undeadDouble:true, desc:"2/Day: Catch the dawn on polished brass for +3 AC (2t) and 1d8 + Spirit radiant dmg (2x vs Undead)!" }, desc:"Polished temple-brass buckler (+2 AC, +1 Spirit, +3 vs Undead, -1 Dmg Taken, +1 Heal) with Dawn-Glint Parry." },
      aegis_bastion:   { id:"aegis_bastion", name:"Aegis of Oakhaven", type:"offhand", rarity:"rare", ac:3, maxHp:5, value:115, passives:{ dmgReduce:2, thornsDmg:3, healBonus:2, skillBonus:{ Athletics:2 } }, activeAbility:{ name:"Oakhaven Bastion-Guard", icon:"🛡️", charges:2, ooc:true, shieldTurns:3, healDice:"1d8", healStat:"might", desc:"2/Day: Plant the oak-and-iron tower shield for +3 AC Bastion Ward (3t) and rally 1d8 + Might HP!" }, desc:"Master-forged oak-and-iron tower shield bearing Oakhaven's crest (+3 AC, +5 Max HP, -2 Dmg Taken, 3 Thorns, +2 Heal, +2 Athletics) with Oakhaven Bastion-Guard." },

      // Accessory
      lucky_coin:      { id:"lucky_coin", name:"Silver Lucky Coin", type:"accessory", rarity:"common", luck:1, value:28, passives:{ goldFindPct:8 }, activeAbility:{ name:"Heads I Win", icon:"🪙", charges:1, ooc:true, restoreLuck:1, desc:"1/Day: Flip the worn silver coin to steady fate and regain +1 Current Luck!" }, desc:"Worn Oakhaven silver piece that always lands on edge (+8% Gold) with Heads I Win." },
      ring_vitality:   { id:"ring_vitality", name:"Ring of Vitality", type:"accessory", rarity:"uncommon", maxHp:6, ac:1, value:65, passives:{ healBonus:2, dmgReduce:1 }, activeAbility:{ name:"Second Wind", icon:"❤️", charges:1, ooc:true, healDice:"1d8", healBonus:4, desc:"1/Day: Draw on the ruby band's warmth to restore 1d8 + 4 HP!" }, desc:"+6 Max HP, +1 AC, +2 Heal, -1 Dmg Taken. Warm blood-ruby band granting Second Wind." },
      ring_arcana:     { id:"ring_arcana", name:"Ring of Spellweave", type:"accessory", rarity:"uncommon", arcana:2, maxMp:4, value:75, passives:{ spellDmgBonus:2, mpRegen:1, skillBonus:{ Arcana:1 } }, activeAbility:{ name:"Spellweave Conduit", icon:"💍", charges:1, ooc:true, restoreMp:5, desc:"1/Day: Tap the etched sapphire band to restore +5 MP!" }, desc:"+2 Arcana, +4 Max MP, +2 Spell Dmg, +1 MP/turn, +1 Arcana. Sapphire-etched caster's band granting Spellweave Conduit." },
      sunfire_amulet:  { id:"sunfire_amulet", name:"Sunfire Amulet", type:"accessory", rarity:"rare", ac:1, spirit:2, value:110, passives:{ undeadDmgBonus:5, healBonus:2, spellDmgBonus:2 }, activeAbility:{ name:"Sunfire Radiance", icon:"☀️", charges:2, ooc:true, dmgDice:"2d6", dmgStat:"spirit", dmgType:"radiant", undeadDouble:true, healBase:8, desc:"2/Day: Flare solar warmth for 2d6 + Spirit radiant dmg (2× vs Undead) and restore 8 HP!" }, desc:"Sun-forged gold amulet radiating dawn-light (+5 vs Undead, +2 Healing, +2 Spell Dmg) with Sunfire Radiance." },
      warding_signet:  { id:"warding_signet", name:"Runic Warding Ring", type:"accessory", rarity:"uncommon", ac:2, luck:1, value:105, passives:{ dmgReduce:2, mpRegen:1, skillBonus:{ Arcana:1 } }, activeAbility:{ name:"Runic Aegis", icon:"💍", charges:2, shieldTurns:2, restoreMp:2, desc:"2/Day: Ignite the etched ring-runes for +3 AC Bulwark (2t) and +2 MP!" }, desc:"Silver-inlaid forge signet etched with protective runes (+2 AC, +1 Luck, -2 Dmg Taken, +1 MP/turn, +1 Arcana) with Runic Aegis." },

      // Cloak / Boots
      travel_cloak:    { id:"travel_cloak", name:"Traveler's Cloak", type:"cloak", rarity:"common", ac:0, value:8, passives:{ skillBonus:{ Survival:1 } }, activeAbility:{ name:"Road-Dust Whisk", icon:"🧥", charges:1, ooc:true, evadeTurns:1, healBase:3, desc:"1/Day: Snap the weathered frontier cloak to sidestep a blow (Evade 1t) and catch your breath (+3 HP)." }, desc:"Weathered frontier wool cloak (+1 Survival) with Road-Dust Whisk." },
      scout_cloak:     { id:"scout_cloak", name:"Thornwood Cloak", type:"cloak", rarity:"uncommon", ac:1, agility:1, value:50, passives:{ skillBonus:{ Stealth:1, Survival:1 } }, activeAbility:{ name:"Dappled Ambush", icon:"🌿", charges:1, ooc:true, evadeTurns:2, desc:"1/Day: Melt into mottled forest shadows beneath the Thornwood weave for Evade (2t)." }, desc:"Leaf-mottled ranger's cloak woven in Thornwood (+1 AC, +1 Agility, +1 Stealth, +1 Survival) with Dappled Ambush." },
      shadow_boots:    { id:"shadow_boots", name:"Boots of Swiftness", type:"cloak", rarity:"uncommon", ac:1, agility:2, value:78, passives:{ skillBonus:{ Stealth:2, Athletics:1 } }, activeAbility:{ name:"Fleet-Foot Sidestep", icon:"👢", charges:1, evadeTurns:2, desc:"1/Day: Blur across the battlefield in silent strides to Evade incoming strikes (2t)!" }, desc:"Supple stitched leather boots prized by frontier scouts (+2 Stealth, +1 Athletics) with Fleet-Foot Sidestep." },
      sea_coat:        { id:"sea_coat", name:"Saltfang Sea-Coat", type:"cloak", rarity:"uncommon", ac:2, luck:1, value:85, passives:{ dmgReduce:1, goldFindPct:12, skillBonus:{ Survival:2 } }, activeAbility:{ name:"Smuggler's Salt-Guard", icon:"🧥", charges:2, evadeTurns:1, restoreLuck:1, shieldTurns:2, desc:"2/Day: Billow the salt-cured sea-coat to Evade (1t), recover +1 Luck, and gain +3 AC (2t)!" }, desc:"Salt-cured smuggler's greatcoat from Saltfang Cove (-1 Dmg Taken, +12% Gold, +2 Survival) with Smuggler's Salt-Guard." },

      // Consumables
      health_potion:   { id:"health_potion", name:"Health Potion", type:"consumable", rarity:"common", healHp:12, value:16, desc:"Restores 12 HP" },
      greater_potion:  { id:"greater_potion", name:"Greater Health Potion", type:"consumable", rarity:"uncommon", healHp:22, value:34, desc:"Restores 22 HP" },
      mana_elixir:     { id:"mana_elixir", name:"Mana Elixir", type:"consumable", rarity:"common", healMp:7, value:18, desc:"Restores 7 MP" },
      antidote:        { id:"antidote", name:"Bramble Antidote", type:"consumable", rarity:"common", healHp:8, value:14, desc:"Restores 8 HP & clears venom" },
      alchemist_bomb:  { id:"alchemist_bomb", name:"Alchemist's Bomb", type:"bomb", rarity:"uncommon", dmgDice:"2d6", value:22, desc:"Throw in combat for 2d6 fire dmg" },
      torch:           { id:"torch", name:"Pitch Torch", type:"consumable", rarity:"common", healHp:0, value:8, desc:"Quest: Light for +2 to ALL Skill Checks this quest (+4 HP). Combat: Hurl for 6 Fire dmg (2x Undead), Burn (3/t, 3t) & Dazzle (-2 Enemy ATK, 2t)." },

      // Camping Kits (1–6 Durability across Rarities)
      camping_kit_common:    { id:"camping_kit_common",    name:"Canvas Bedroll Kit",         type:"camping_kit", rarity:"common",    icon:"⛺", maxDurability:1, value:25,  desc:"1 Durability. Allows 1 peaceful Long Rest in the wilds without monster ambush (1/use)." },
      camping_kit_uncommon:  { id:"camping_kit_uncommon",  name:"Ranger's Canvas Tent Kit",   type:"camping_kit", rarity:"uncommon",  icon:"⛺", maxDurability:2, value:60,  desc:"2 Durability. Waterproof waxed canvas & ward stakes for 2 safe Long Rests in the wilds." },
      camping_kit_rare:      { id:"camping_kit_rare",      name:"Expedition Pavilion Kit",    type:"camping_kit", rarity:"rare",      icon:"⛺", maxDurability:3, value:120, desc:"3 Durability. Reinforced frontier pavilion & brazier stakes guaranteeing 3 safe Long Rests." },
      camping_kit_very_rare: { id:"camping_kit_very_rare", name:"Runewoven Camp Kit",         type:"camping_kit", rarity:"very_rare", icon:"⛺", maxDurability:4, value:220, desc:"4 Durability. Perimeter alarm-runes shield camp from night stalks for 4 safe Long Rests." },
      camping_kit_legendary: { id:"camping_kit_legendary", name:"Starlight Sanctuary Kit",    type:"camping_kit", rarity:"legendary", icon:"⛺", maxDurability:5, value:380, desc:"5 Durability. Astral-tethered silver canvas creating a serene hidden camp for 5 safe Long Rests." },
      camping_kit_fabled:    { id:"camping_kit_fabled",    name:"Oakhaven Grand Expedition Kit", type:"camping_kit", rarity:"fabled", icon:"⛺", maxDurability:6, value:600, desc:"6 Durability. Masterwork warded pavilion granting 6 undisturbed Long Rests anywhere in Nortaria." },

      // Crafting Materials
      iron_ore:        { id:"iron_ore", name:"Iron Ore", type:"material", rarity:"common", value:12, desc:"Crafting Material (Forge)" },
      shadow_essence:  { id:"shadow_essence", name:"Shadow Essence", type:"material", rarity:"uncommon", value:18, desc:"Crafting Material (Workbench)" },
      glowcap_spores:  { id:"glowcap_spores", name:"Glowcap Spores", type:"material", rarity:"common", value:14, desc:"Crafting Material (Alchemy)" },
      runed_shards:    { id:"runed_shards", name:"Runed Shards", type:"material", rarity:"uncommon", value:20, desc:"Crafting Material (Enchanting)" },
      bone_dust:       { id:"bone_dust", name:"Bone Dust", type:"material", rarity:"common", value:12, desc:"Crafting Material (Alchemy/Wards)" },
      sea_salt:        { id:"sea_salt", name:"Sea Salt Crystals", type:"material", rarity:"common", value:15, desc:"Crafting Material (Alchemy/Forge)" },

      // Valuables (Sell for Gold)
      silver_signet:   { id:"silver_signet", name:"Silver Signet", type:"valuable", rarity:"common", value:28, desc:"Valuable — Sell in Town" },
      jeweled_goblet:  { id:"jeweled_goblet", name:"Jeweled Goblet", type:"valuable", rarity:"uncommon", value:48, desc:"Valuable — Sell in Town" },
      ruby_idol:       { id:"ruby_idol", name:"Ruby Idol", type:"valuable", rarity:"rare", value:70, desc:"Valuable — Sell in Town" },
      pearl_chest:     { id:"pearl_chest", name:"Lustrous Pearl", type:"valuable", rarity:"uncommon", value:55, desc:"Valuable — Sell in Town" },
      golden_censer:   { id:"golden_censer", name:"Golden Censer", type:"valuable", rarity:"rare", value:60, desc:"Valuable — Sell in Town" },
      obsidian_core:   { id:"obsidian_core", name:"Obsidian Core", type:"valuable", rarity:"very_rare", value:95, desc:"Valuable — Sell in Town" }
});

window.OAKHAVEN.registerShops({
      armory: {
        name: "Ironclad Armory",
        npc: "Master Smith Borin",
        quote: "\"Good steel keeps you out of the Temple's resurrection slab!\"",
        stock: [
          { id:"iron_sword", price:22 }, { id:"fine_steel_blade", price:55 }, { id:"dwarven_waraxe", price:105 }, { id:"sunfire_blade", price:175 },
          { id:"leather_armor", price:35 }, { id:"chainmail", price:80 }, { id:"dwarven_plate", price:145 },
          { id:"wooden_shield", price:18 }, { id:"steel_shield", price:58 }, { id:"aegis_bastion", price:145 }
        ]
      },
      apothecary: {
        name: "Bramble's Apothecary",
        npc: "Herbalist Miri Bramble",
        quote: "\"Fresh brews, volatile flasks, and remedies for every crypt-rot!\"",
        stock: [
          { id:"health_potion", price:20 }, { id:"greater_potion", price:42 }, { id:"elixir_heroism", price:54 },
          { id:"mana_elixir", price:22 }, { id:"starlight_vial", price:38 }, { id:"phoenix_tonic", price:72 },
          { id:"antidote", price:18 }, { id:"alchemist_bomb", price:28 }, { id:"torch", price:10 },
          { id:"camping_kit_common", price:30 }, { id:"camping_kit_uncommon", price:75 }, { id:"camping_kit_rare", price:145 }
        ]
      },
      curios: {
        name: "Starweaver's Curios",
        npc: "Arcanist Orin Starweaver",
        quote: "\"Enchanted baubles from fallen spires and sunken tombs.\"",
        stock: [
          { id:"runed_staff", price:28 }, { id:"ember_staff", price:110 }, { id:"apprentice_tome", price:32 },
          { id:"lucky_coin", price:35 }, { id:"ring_vitality", price:80 }, { id:"ring_arcana", price:92 }, { id:"warding_signet", price:130 }, { id:"sunfire_amulet", price:140 },
          { id:"scout_cloak", price:55 }, { id:"shadow_boots", price:95 },
          { id:"camping_kit_very_rare", price:265 }, { id:"camping_kit_legendary", price:450 }, { id:"camping_kit_fabled", price:720 }
        ]
      },
      vexx_dungeon: {
        name: "Vexx's Crypt Stall",
        stock: [
          { id:"health_potion", price:22 }, { id:"greater_potion", price:44 }, { id:"mana_elixir", price:22 },
          { id:"alchemist_bomb", price:30 }, { id:"fine_steel_blade", price:58 }, { id:"steel_shield", price:60 }
        ]
      }
});
