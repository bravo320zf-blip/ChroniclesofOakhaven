/* ============================================================
   BOOK QUESTS — BATCH 011 (12 Quests • All autoDiscover: false)
   Includes the Complete 7-Part Chained SCARLET CITADEL Campaign!
   Purely in-world subtitles & Inn rumor pool discovery.
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. SCARLET CITADEL I: THE RUINS ABOVE & GAOLER'S CRYPT (11 PAGES • LV 2)
  // Part 1 of 7
  // ==========================================================
  bk_b11_sc_1_ruins: {
    id: "bk_b11_sc_1_ruins",
    title: "Scarlet Citadel I: The Ruins Above & Gaoler's Crypt",
    subtitle: "Part 1 of 7 • Redtower, The Gaoler & Holzanger Crypts",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Frightened Redtower Townsfolk (Rusty Flagon Tavern)",
    summary: "Answer Redtower's plea to breach the ruined hilltop fortress of the Scarlet Citadel, descend into the Holzanger family crypts, aid a hiding herbalist, and defeat the infamous bogeyman Gaoler and his crimson ogre Scar!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Scarlet Citadel • Ruins Above",
        title: "Smashed Gateway",
        safeRetreat: true,
        text: "Atop a wind-whipped hill above Redtower rise the shattered crimson-sandstone walls of House Holzanger's Scarlet Citadel. Smashed oak gates lie splintered along the main archway leading down into the castle's old fallback bunkers—lair of the dreaded kidnapper known as 'the Gaoler'—while a rusted cellar-grate hides beneath the collapsed buttery to the west.",
        choices: [
          { t: "Scout the collapsed outbuildings for a hidden staircase past the trip-bells.", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 2, passMsg: "You spot a concealed entry past the Gaoler's brass trip-bells!", failMsg: "Overgrown brambles force you down the main underkeep stair." }, onPass: { cw: "CRYPT_SNEAK" } },
          { t: "Pick the rusted cellar-grate beneath the ruined buttery to enter the crypts!", badge: "Lockpicking / Agility DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 8, fail: 2, passMsg: "The old iron hinge yields without a squeak—you drop into the Holzanger crypts!", failMsg: "The rusted bolt snaps loud—forcing you toward the main cellblock stairs!" } },
          { t: "Descend boldly into Level 1: Dungeon and Crypts!", to: 2 }
        ]
      },
      2: {
        zone: "Level 1 • Shrine of Charun & Cells",
        title: "Ushulx & The Crimson Ogre Scar",
        text: "Flickering tallow lamps reveal iron torture racks and a grim Shrine of Charun. Charging out of Cell 109 lumbers Scar—the Gaoler's tusked crimson ogre assistant—swinging a meat-cleaver while blood cultist Ushulx bargains desperately from behind the bars!",
        enemy: { name: "Scar the Crimson Ogre & Guards", desc: "Tusked crimson brute enforcing the Gaoler's dungeons.", hp: 28, ac: 12, atk: 5, dmg: 5, xp: 70, gold: 40, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["CRYPT_SNEAK", "POPPY_DRAUGHT", "CHARUN_WARD"] },
        choices: [
          { t: "Duck into the smoky Guard Pantry to cut the alarm bells and check the strongbox.", to: 10 },
          { t: "Confront the infamous Gaoler inside his iron-barred bedchamber!", to: 3 }
        ]
      },
      3: {
        zone: "Level 1 • Gaoler's Chamber",
        title: "The Bogeyman of Redtower",
        text: "Rattling heavy iron manacles and a wicked flensing hook, the terrifying Gaoler steps from the shadows beside the descending stairs to the Alchemist's Furnace! 'Fresh guests for the oubliette! Redtower never learns!'",
        enemy: { name: "The Gaoler of Scarlet Citadel", desc: "Notorious torturer and kidnapper feared across Redtower.", hp: 32, ac: 12, atk: 5, dmg: 5, xp: 85, gold: 60, items: ["bq_gaoler_iron_keys"], weakCw: ["CRYPT_SNEAK", "OGRE_DRUGGED", "CHARUN_WARD"] },
        choices: [
          { t: "Unlock the cells to free the Redtower captives and uncover the stairs to Level 2!", to: 4 }
        ]
      },
      4: {
        zone: "Holzanger Ancestral Shrine",
        title: "Whispers of Gellert the Gruesome",
        text: "Freed prisoners huddle around the restored torch-sconces, whispering that the Gaoler was merely a surface watchdog—far deeper below lurks Gellert the Gruesome, last scion of House Holzanger, tampering with Void magic and ancient ley lines!",
        onEnter: { healHp: 8, msg: "Freed the Redtower captives and caught your breath (+8 HP)!" },
        choices: [
          { t: "Escort Veda and all the freed captives safely back down to Redtower!", reqCw: "POPPY_DRAUGHT", badge: "POPPY_DRAUGHT", to: 5, onChoose: { gold: 30, xp: 25, msg: "Veda's grateful kin add a 30 GP & 25 XP rescue bonus!" } },
          { t: "Escort the survivors back to Redtower and prepare for Level 2!", to: 5 },
          { t: "Pry tarnished silver heraldry plates from the Holzanger crypts before leaving.", to: 11 }
        ]
      },
      5: {
        zone: "Village of Redtower",
        title: "Redtower's Relief",
        text: "Lanterns flare across the village green as relieved Redtower families cheer the end of the Gaoler's reign of terror and press their saved silver into your palm.",
        choices: [
          { t: "Look back toward the hill and unlock Part 2: Arcane Scriptorium & Alchemist's Furnace!", to: 6 }
        ]
      },
      6: {
        zone: "Citadel Hill",
        title: "Stairs Going Deeper",
        text: "Even from the village edge, curls of strange, acrid green smoke drift up from the second level far beneath the shattered keep.",
        choices: [
          { t: "Complete Part 1!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Dungeon & Crypts Cleared",
        text: "The Gaoler is fallen! <strong>Scarlet Citadel II: Arcane Scriptorium & Alchemist's Furnace</strong> is now unlocked on your Quest Board!",
        ending: { type: "true", title: "Breaker of the Gaoler's Crypt (Part 1 of 7)", xp: 125, gold: 115, trophy: "The Gaoler's Iron Manacles" },
        choices: []
      },
      8: {
        zone: "Level 1 • Holzanger Family Crypts",
        title: "The Whispering Ossuary",
        text: "Beneath the buttery lies the dusty Holzanger ancestral vault—lined with tarnished stone coffins and a defiled bronze Shrine of Charun. Behind a cracked sarcophagus crouches Veda, a missing Redtower herbalist clutching a dark glass phial!",
        choices: [
          { t: "Speak gently to coax Veda out of hiding and hear what she's learned.", badge: "Persuasion / Spirit DC 10", check: { stat: "spirit", skill: "Persuasion", dc: 10, pass: 9, fail: 9, passMsg: "Veda breathes a sigh of relief and steps into the torchlight!", failMsg: "Startled at first, she recognizes your Oakhaven cloak and waves you closer." } },
          { t: "Consecrate the defiled bronze Shrine of Charun with Turn Undead!", reqSpell: "Turn Undead", mp: 4, badge: "Turn Undead (4 MP)", to: 9, onChoose: { cw: "CHARUN_WARD", msg: "Warm bronze light cleanses the crypt—blessing your blade against the Gaoler's brood!" } },
          { t: "Slip straight through the crypt arch into the Cellblock.", to: 2 }
        ]
      },
      9: {
        zone: "Level 1 • Holzanger Family Crypts",
        title: "Veda's Sleep-Draught",
        text: "Veda presses 25 GP and her vial of concentrated Poppy-Oil Sleep-Draught into your hand, sharing a clean bandage and mint cordial (+6 HP, +3 MP). 'Scar the crimson ogre drinks straight from the wine-cask in the Guard Pantry—lace his jug and he'll snore like a felled oak!'",
        onEnter: { cw: "POPPY_DRAUGHT", gold: 25, healHp: 6, healMp: 3, msg: "Aided Veda (+25 GP, +6 HP, +3 MP) and gained POPPY_DRAUGHT!" },
        choices: [
          { t: "Creep into the Guard Pantry to lace Scar's wine-cask!", to: 10 },
          { t: "Step straight into the Cellblock to confront Scar and the guards.", to: 2 }
        ]
      },
      10: {
        zone: "Level 1 • Guard Pantry",
        title: "The Ogre's Wine-Cask & Iron Ledger",
        text: "In a smoky service pantry between the cellblock and the Gaoler's bedchamber sits Scar's tapped wine-cask, a bundle of brass alarm-wires, and a trapped iron pay-chest.",
        choices: [
          { t: "Pour Veda's Poppy-Oil into Scar's wine-cask and wait a quiet minute!", reqCw: "POPPY_DRAUGHT", badge: "POPPY_DRAUGHT", to: 3, onChoose: { cw: "OGRE_DRUGGED", msg: "Thunderous snoring echoes from Cell 109—you slip straight past Scar to the Gaoler's Chamber!" } },
          { t: "Disarm the razor-wire on the iron pay-chest and snip the alarm bells!", reqSkill: "Detect Traps", badge: "Detect Traps", to: 3, onChoose: { gold: 35, cw: "CRYPT_SNEAK", msg: "You claim 35 GP cleanly and silence the Gaoler's warning bells!" } },
          { t: "Touch off the stacked oil-lamps with Firebolt to fill the hall with smoke!", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 3, onChoose: { cw: "CRYPT_SNEAK", msg: "Thick smoke billows through the corridor, ruining the Gaoler's ambush!" } },
          { t: "Enter the Cellblock to take on Scar head-on for his loot.", to: 2 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Raider of the Gaoler's Crypt",
        text: "The Gaoler is slain, Redtower's captives are free, and your satchel clinks with tarnished Holzanger silver! <strong>Scarlet Citadel II: Arcane Scriptorium & Alchemist's Furnace</strong> is now unlocked on your Quest Board!",
        ending: { type: "victory", title: "Raider of the Gaoler's Crypt (Part 1 of 7)", xp: 105, gold: 150, trophy: "Holzanger Silver Signet" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. SCARLET CITADEL II: SCRIPTORIUM & ALCHEMIST'S FURNACE (7 PAGES • LV 3)
  // Part 2 of 7 (Prerequisite: bk_b11_sc_1_ruins)
  // ==========================================================
  bk_b11_sc_2_scriptorium: {
    id: "bk_b11_sc_2_scriptorium",
    reqQuest: "bk_b11_sc_1_ruins",
    title: "Scarlet Citadel II: Scriptorium & Alchemist's Furnace",
    subtitle: "Part 2 of 7 • Danaska Maksilov's Oozes & Cagoth-ze",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Unlocks after Scarlet Citadel I",
    summary: "Descend to Level 2 of the Scarlet Citadel, slip past raiding dust goblins, smash alchemist Danaska Maksilov's bubbling ooze-essence incubators, and defeat Gellert's lieutenant Cagoth-ze beside the Time Construct!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Level 2 • Alchemist's Furnace",
        title: "Ooze Incubators & Dust Goblins",
        safeRetreat: true,
        text: "Hissing glass vats of glowing acidic plasma line the Alchemist's Furnace! Sneaky dust goblin raiders offer to trade their ancient dungeon map if you distract alchemist Danaska Maksilov's intelligent oozes!",
        choices: [
          { t: "Strike a quick truce with the dust goblins for their map of the Scriptorium!", badge: "Persuasion DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 2, fail: 2, passMsg: "The goblins point out the ooze-baffle bypass straight to Cagoth-ze!", failMsg: "The jittery goblins bolt into the shadows as Maksilov's oozes surge!" }, onPass: { cw: "GOBLIN_PLAN" } },
          { t: "Smash the glass ooze-plasma tanks and fight straight through!", to: 2 }
        ]
      },
      2: {
        zone: "Level 2 • Ooze Essence Extractor",
        title: "Danaska Maksilov & Super-Oozes",
        text: "Drenched in glowing reagents, obsessed alchemist Danaska Maksilov unleashes her alchemically supercharged, intelligent Acid Oozes across the furnace floor!",
        enemy: { name: "Danaska Maksilov & Acid Oozes", desc: "Mad alchemist and her hyper-corrosive distilled oozes.", hp: 34, ac: 12, atk: 5, dmg: 6, xp: 90, gold: 50, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["GOBLIN_PLAN"] },
        choices: [
          { t: "Cross the shimmering Time Tributary into the Arcane Scriptorium!", to: 3 }
        ]
      },
      3: {
        zone: "Level 2 • Arcane Scriptorium",
        title: "Cagoth-ze & The Time Construct",
        text: "Beside a hovering brass Time Construct bending the citadel's ley lines stands Cagoth-ze, Gellert's formidable arcane lieutenant! 'You dare disturb the master's research?!'",
        enemy: { name: "Cagoth-ze, Lieutenant of Gellert", desc: "Powerful spellcaster harnessing the Scriptorium's Time Construct.", hp: 40, ac: 13, atk: 6, dmg: 6, xp: 115, gold: 80, items: ["bq_time_construct_gear"], weakCw: ["GOBLIN_PLAN"] },
        choices: [
          { t: "Stabilize the Time Construct and unbar the spiral stair descending to Level 3!", to: 4 }
        ]
      },
      4: {
        zone: "Restored Scriptorium",
        title: "Way to the Dwarven Barracks",
        text: "Old dwarven blueprints on the scribes' desks reveal an entire subterranean fortress level excavated 150 years ago directly beneath your boots!",
        onEnter: { healHp: 10, msg: "Claimed healing draughts from Maksilov's bench (+10 HP)!" },
        choices: [
          { t: "Prepare for Part 3: The Dwarven Barracks!", to: 5 }
        ]
      },
      5: {
        zone: "Level 2 Stairwell",
        title: "Drums Below",
        text: "Deep, guttural war-drums echo up from the dwarven halls below.",
        choices: [
          { t: "Unlock Part 3!", to: 6 }
        ]
      },
      6: {
        zone: "Redtower Camp",
        title: "Part 2 Complete",
        text: "Cagoth-ze's hold over the upper levels is shattered.",
        choices: [
          { t: "Complete Part 2!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Master of the Scriptorium",
        text: "Level 2 is cleared! <strong>Scarlet Citadel III: The Dwarven Barracks</strong> is now unlocked!",
        ending: { type: "true", title: "Breaker of the Scriptorium (Part 2 of 7)", xp: 155, gold: 145, trophy: "Maksilov's Ooze Vial" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. SCARLET CITADEL III: THE DWARVEN BARRACKS (12 PAGES • LV 5)
  // Part 3 of 7 (Prerequisite: bk_b11_sc_2_scriptorium)
  // ==========================================================
  bk_b11_sc_3_barracks: {
    id: "bk_b11_sc_3_barracks",
    reqQuest: "bk_b11_sc_2_scriptorium",
    title: "Scarlet Citadel III: The Dwarven Barracks",
    subtitle: "Part 3 of 7 • Trollkin Garrison & The Clacking Caverns",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Unlocks after Scarlet Citadel II",
    summary: "Fight through the grand subterranean barracks carved by dwarven mercenary ring-mages 150 years ago, rescue a captive Redtower scout, break the occupying Trollkin warband, and survive the terrifying insectoid Swarm of the Clacking Caverns!",
    totalPages: 12,
    pages: {
      1: {
        zone: "Level 3 • Stairwell Landing",
        title: "Halls of Gerhardt's Mercenaries",
        safeRetreat: true,
        text: "Descending the spiral stairs from Maksilov's Scriptorium, you step onto a broad balcony carved by dwarven ring-mage mercenaries 150 years ago. Monumental basalt pillars bear ancient runic rings—now smeared with ochre trollkin war-paint. Below in the sunken mess hall, hulking Trollkin Raiders bang heavy spears against iron shields around a smoky spit-fire, guarding the barricaded archways. To your left, a cracked dwarven service duct hums with faint blue light; to your right, a shadowed rafter gallery overlooks the mess hall.",
        choices: [
          { t: "Creep along the shadowed upper gallery to drop behind the trollkin shield-wall!", badge: "Stealth / Agility DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 2, fail: 2, failDmg: 4, passMsg: "You slip along the dusty rafters and drop straight behind their shields!", failMsg: "A loose flagstone clatters—trollkin spears jab upward (-4 HP) as you leap down!" }, onPass: { cw: "RAIDER_FLANKED" } },
          { t: "Pick the rusted dwarven latch on the humming service duct to slip directly into the Ring-Mage Forge.", reqSkill: "Lockpicking", badge: "Lockpicking", to: 3, onChoose: { msg: "The dwarven bolt clicks open—you bypass the mess hall straight into the forgotten forge!" } },
          { t: "Trace the defaced ring-mage runes on the pillar to trigger an ancient dwarven ward-chime!", badge: "Arcana / Perception DC 12", check: { stat: "arcana", skill: "Perception", dc: 12, pass: 2, fail: 2, failDmg: 3, passMsg: "A resonant dwarven chime rings through the stone, staggering the raiders!", failMsg: "Cracked rune-dust sparks across your fingers (-3 HP) as the raiders spot you!" }, onPass: { cw: "RAIDER_FLANKED" } },
          { t: "Charge straight down the carved steps into the Trollkin shield-wall!", to: 2 }
        ]
      },
      2: {
        zone: "Level 3 • Sunken Mess Hall",
        title: "The Barracks Trollkin Warband",
        text: "Bellowing harsh war-cries in Gellert's name, disciplined Trollkin Raiders lock iron shields across the hearth-lit mess hall and surge forward with hooked spears!",
        enemy: { name: "Barracks Trollkin Warband", desc: "Disciplined trollkin mercenaries holding Level 3 for Gellert.", hp: 48, ac: 14, atk: 7, dmg: 7, xp: 140, gold: 70, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["RAIDER_FLANKED"] },
        choices: [
          { t: "Explore the ancient Dwarven Ring-Mage Forge to the north.", to: 3 },
          { t: "Search the Trollkin Sergeants' Quarters to the west.", to: 4 },
          { t: "Advance straight into the echoing breach of the Clacking Caverns.", to: 5 }
        ]
      },
      3: {
        zone: "Level 3 • Ring-Mage Forge",
        title: "The Runed Anvil of Gerhardt",
        text: "Cold blue rune-light flickers over a cracked dwarven anvil and locked tool-racks. An open apprentice ledger describes how the dwarven ring-mages once drove back the chitinous horrors of the Clacking Caverns using a high-pitched Cold-Iron Resonance Bell—still hanging untouched in the forge alcove! Beside it rests a brass-banded dwarven strongbox sealed with a shimmering abjuration glyph.",
        choices: [
          { t: "Claim the Cold-Iron Resonance Bell and move on before patrolling guards return.", to: 6, onChoose: { cw: "RESONANCE_BELL", msg: "You wrap the Cold-Iron Resonance Bell in cloth—ready to shatter insectoid morale (RESONANCE_BELL)!" } },
          { t: "Dispel the glyph on the dwarven strongbox to claim both the bell and the guild cache!", badge: "Arcana / Perception DC 13", check: { stat: "arcana", skill: "Perception", dc: 13, pass: 6, fail: 6, failDmg: 4, passMsg: "The abjuration glyph dissolves cleanly—you pocket 45 GP and the Cold-Iron Resonance Bell!", failMsg: "The ward snaps with cold lightning (-4 HP), though you still snatch the Resonance Bell!" }, onPass: { gold: 45 }, onChoose: { cw: "RESONANCE_BELL" } },
          { t: "Shatter the rune-lock with Firebolt and seize the forge cache!", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 6, onChoose: { cw: "RESONANCE_BELL", gold: 45, msg: "Firebolt cracks the ward-seal! You claim 45 GP and the Cold-Iron Resonance Bell!" } }
        ]
      },
      4: {
        zone: "Level 3 • Sergeants' Quarters",
        title: "Gellert's Garrison Orders",
        text: "Pelt-draped bunks and splintered dwarven footlockers litter the officers' barracks. Pinned to a butcher's table with a notched dagger are fresh orders bearing Gellert's wax seal: 'Hold Shaft 317 at all costs. If delvers breach Maksilov's Scriptorium, let the Clacking Swarm strip their bones.' Beneath a heavy cot, you spot a bound and gagged Redtower scout—Mira—widening her eyes in relief as she sees you!",
        choices: [
          { t: "Cut Scout Mira free and share a quick breather while she briefs you on Shaft 317.", to: 7, onChoose: { cw: "MIRA_SCOUT", healHp: 8, msg: "Freed Scout Mira (MIRA_SCOUT)! She tends your bruises (+8 HP) and reveals a hidden ledge over Shaft 317!" } },
          { t: "Free Mira and pry open the trollkin officers' iron pay-chest before moving out.", to: 7, onChoose: { cw: "MIRA_SCOUT", gold: 35, msg: "Freed Scout Mira (MIRA_SCOUT) and seized 35 GP from the garrison pay-chest!" } }
        ]
      },
      5: {
        zone: "Level 3 • Clacking Caverns Breach",
        title: "Chitin in the Dark",
        text: "Ancient dwarven stonework ends abruptly in a jagged natural cavern where wet stalactites drip into black pools. Ahead, the armored Trollkin Garrison Chief stands before the iron winch of Shaft 317, flanked by roaring pitch-braziers that barely hold back a surging tide of clicking, blade-limbed subterranean Swarm horrors!",
        choices: [
          { t: "Strike the Cold-Iron Resonance Bell to convulse the chitinous swarm and shatter the chief's line!", reqCw: "RESONANCE_BELL", badge: "RESONANCE_BELL", to: 8, onChoose: { cw: "SWARM_DISRUPTED", msg: "BONG! The cold-iron chime sends the chitinous swarm recoiling in agony and staggers the Trollkin Chief!" } },
          { t: "Follow Scout Mira's plan: topple the pitch-braziers onto the trollkin flank!", reqCw: "MIRA_SCOUT", badge: "MIRA_SCOUT", to: 8, onChoose: { cw: "CHIEF_AMBUSHED", msg: "Blazing pitch floods the cavern floor, scorching the chief's formation before the fight even begins!" } },
          { t: "Hurl Firebolt straight into the pitch-pots beside the Trollkin Chief!", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 8, onChoose: { cw: "CHIEF_AMBUSHED", msg: "The pitch-pots detonate in a roaring plume of flame, scattering the swarm and blistering the chief!" } },
          { t: "Crawl through the damp stalactite shadows to ambush the chief before the swarm closes in!", badge: "Stealth / Agility DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 8, fail: 8, failDmg: 4, passMsg: "You slip behind a wet calcite pillar and strike the chief's flank unseen!", failMsg: "A skittering crawler slashes your boot (-4 HP) as the alarm erupts!" }, onPass: { cw: "CHIEF_AMBUSHED" } },
          { t: "Charge headlong across the stone bridge into the Trollkin Chief and the Swarm!", to: 8 }
        ]
      },
      6: {
        zone: "Level 3 • Ring-Mage Gallery",
        title: "The Forgotten Armory",
        text: "Stepping out of the forge with the Cold-Iron Resonance Bell wrapped at your belt, you catch your breath beside an intact rack of dwarven oil-lanterns and dry linen bandages. Muffled thumps echo from the Sergeants' Quarters to the west, while the rhythmic clicking of the Clacking Caverns rattles from the eastern breach.",
        onEnter: { healHp: 10, msg: "Rested briefly in the Ring-Mage Gallery (+10 HP)." },
        choices: [
          { t: "Check the Sergeants' Quarters to the west for captives or Gellert's orders.", to: 4 },
          { t: "Advance east into the echoing Clacking Caverns breach.", to: 5 }
        ]
      },
      7: {
        zone: "Level 3 • Maintenance Overlook",
        title: "Mira's Recon of Shaft 317",
        text: "Scout Mira leads you along a narrow dwarven maintenance ledge overlooking the jagged eastern breach. Below, torchlight glints off the Trollkin Garrison Chief's horned iron helm beside an eighty-foot rope-ladder winch—while glossy black carapaces rustle in the fissures behind his men. 'He uses those burning pitch-pots to keep the Clacking Swarm pinned,' Mira whispers. 'Kick them over and the cavern will erupt in chaos!'",
        choices: [
          { t: "Descend to the Clacking Caverns breach with Mira's tactical edge.", to: 5 },
          { t: "Swing north into the Dwarven Ring-Mage Forge first to check for old relics.", to: 3 }
        ]
      },
      8: {
        zone: "Level 3 • Clacking Caverns",
        title: "The Swarm & Trollkin Chief",
        text: "Deafening chitinous clicking echoes through the stalactite hall as the towering Trollkin Garrison Chief hefts a serrated halberd and the skittering subterranean Swarm surges across the wet basalt toward Shaft 317!",
        enemy: { name: "Trollkin Chief & Cavern Swarm", desc: "Brutal warband commander and skittering underground horrors.", hp: 58, ac: 15, atk: 8, dmg: 8, xp: 190, gold: 130, items: ["bq_dwarven_ring_mage_band"], weakCw: ["SWARM_DISRUPTED", "CHIEF_AMBUSHED"] },
        choices: [
          { t: "Secure the iron winch of Shaft 317 and inspect the dwarven armory locker.", to: 9 }
        ]
      },
      9: {
        zone: "Level 3 • Dwarven Armory Vault",
        title: "Journals of the Ring-Mages",
        text: "With the Garrison Chief defeated and the surviving swarm driven back into the deep fissures, you pry open the quartermaster's iron locker beside the winch. Inside rest restorative tonics, fresh climbing pitons, and a weathered leather journal left by the last dwarven ring-mage commander. Its final entry warns that Level 4—the Bat Caverns—is locked in a bitter three-way stalemate between feral cavern stalkers, scheming shadow-dwellers, and Gellert's Diabolist cult.",
        onEnter: { healHp: 14, msg: "Secured the dwarven barracks armory (+14 HP) and recovered the Ring-Mage Journal!" },
        choices: [
          { t: "Search the journal's hollow binding for hidden dwarven guild coin before moving to the shaft.", badge: "Perception / Arcana DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 10, fail: 10, passMsg: "Inside the stitched leather lining you uncover 30 GP in antique dwarven trade-rings!", failMsg: "Only brittle parchment maps remain, though their notes on Level 4 are priceless." }, onPass: { gold: 30 } },
          { t: "Rig the eighty-foot rope ladder over Shaft 317 and peer into the abyss.", to: 10 }
        ]
      },
      10: {
        zone: "Shaft 317",
        title: "Eighty Feet Into Darkness",
        text: "You test the hemp-and-iron rungs of the eighty-foot rope ladder anchored to the dwarven winch. Cold, sulfur-tainted updrafts rise from the pitch-black abyss below, carrying the leathery flutter of hundreds of wings and the distant crackle of infernal fire. Retreating back up this ladder under fire will be impossible—every knot must hold.",
        choices: [
          { t: "Signal Scout Mira to hold the upper winch and keep your retreat line to Redtower secure.", reqCw: "MIRA_SCOUT", badge: "MIRA_SCOUT", to: 11 },
          { t: "Double-knot your climbing harness, light a fresh lantern, and seal the barracks behind you.", to: 12 }
        ]
      },
      11: {
        zone: "Shaft 317",
        title: "Mira's Watch at the Winch",
        text: "Scout Mira braces her heavy crossbow across the dwarven barricade and gives you a crisp salute. 'I'll send word back to Redtower that Level 3 is cleared and keep this winch guarded for your return. Take my spare coin-pouch—you've earned it ten times over!' She tosses you a clinking purse of 35 GP as you step to the rim of the shaft.",
        onEnter: { gold: 35, msg: "Scout Mira rewards you with 35 GP and secures the upper winch!" },
        choices: [
          { t: "Complete Part 3 and prepare for the descent into the Bat Caverns!", to: 12 }
        ]
      },
      12: {
        zone: "Epilogue",
        title: "Conqueror of the Barracks",
        text: "The Dwarven Barracks of Level 3 stand liberated from Gellert's trollkin mercenaries, the ancient ring-mage seal rests safely in your pack, and the eighty-foot rope ladder into the echoing abyss awaits. <strong>Scarlet Citadel IV: Bat Caverns & The Diabolist</strong> is now unlocked!",
        ending: { type: "true", title: "Victor of the Dwarven Barracks (Part 3 of 7)", xp: 225, gold: 215, trophy: "Dwarven Ring-Mage Seal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. SCARLET CITADEL IV: BAT CAVERNS & THE DIABOLIST (7 PAGES • LV 6)
  // Part 4 of 7 (Prerequisite: bk_b11_sc_3_barracks)
  // ==========================================================
  bk_b11_sc_4_bat_caverns: {
    id: "bk_b11_sc_4_bat_caverns",
    reqQuest: "bk_b11_sc_3_barracks",
    title: "Scarlet Citadel IV: Bat Caverns & The Diabolist",
    subtitle: "Part 4 of 7 • Three Rival Factions & Infernal Vaults",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Unlocks after Scarlet Citadel III",
    summary: "Descend the eighty-foot rope ladder into the echoing Bat Caverns of Level 4, play three ruthless underworld factions against each other, and overthrow Gellert's Diabolist guarding the stairs to the Black River!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Level 4 • Bat Caverns",
        title: "Balance of Power",
        safeRetreat: true,
        text: "Stepping off the eighty-foot rope ladder into towering stalactite halls, you hear chittering echoes from the ceiling and low voices across the chasm. Three rival factions—feral cavern stalkers, scheming shadow-dwellers led by broker Vexis, and Gellert's Diabolist cult—hold a razor-thin stalemate over Level 4!",
        choices: [
          { t: "Parley with shadow-broker Vexis to turn the underworld factions against Gellert's cult.", badge: "Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 2, fail: 3, passMsg: "Vexis grins sharply and signals his raiders—chaos erupts across the Bat Caverns, drawing the Diabolist's guards away!", failMsg: "Vexis laughs coldly and snaps his fingers—winged bat-horrors shriek your position across the cavern!" }, onPass: { cw: "FACTIONS_DIVIDED" } },
          { t: "Creep along the stalactite ledge to drop a glowing sulfur-lantern into the stalkers' nest.", badge: "Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 2, fail: 3, passMsg: "The lantern shatters! Screaming cavern stalkers stampede straight into the cultists' barricades!", failMsg: "Loose gravel rattles down the ledge—dire-bats and imps immediately swoop toward your torchlight!" }, onPass: { cw: "FACTIONS_DIVIDED" } },
          { t: "Advance straight through the guano-slick gallery with steel drawn!", to: 3 }
        ]
      },
      2: {
        zone: "Level 4 • Stalactite Overlook",
        title: "The Stalemate Breaks",
        text: "Brimstone flares and echoing battle-cries erupt across the distant chasms as the rival cavern factions collide, stripping the Diabolist's outer approaches of reinforcements. A narrow side-fissure winds quietly past the main gallery.",
        choices: [
          { t: "Slip through the quiet side-fissure to bypass the dire-bats and reach the Infernal Ante-Vault!", reqCw: "FACTIONS_DIVIDED", to: 4 },
          { t: "Cut through the distracted Guano Gallery sentries to seize their supplies first!", to: 3 }
        ]
      },
      3: {
        zone: "Level 4 • Guano Gallery",
        title: "Winged Cavern Predators",
        text: "Monstrous cave-bats and bound infernal imps dive out of the darkness around the sulfur-lit stalagmites, talons and barbed tails flashing!",
        enemy: { name: "Cavern Dire-Bats & Imps", desc: "Screaming winged guardians patrolling the Diabolist's halls.", hp: 54, ac: 15, atk: 8, dmg: 8, resist: ["fire"], vuln: ["cold"], xp: 160, gold: 75, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["FACTIONS_DIVIDED"] },
        choices: [
          { t: "Press onward to the iron-banded doors of the Infernal Ante-Vault!", to: 4 }
        ]
      },
      4: {
        zone: "Level 4 • Infernal Ante-Vault",
        title: "Conduits of Brimstone",
        text: "Outside the Diabolist's sanctum stands a brass-bound reliquary cabinet beside a rack of cool alchemical ward-tonics. Glowing brimstone channels run beneath the floorboards straight into the summoning circle beyond.",
        onEnter: { healHp: 14, msg: "You uncork a cool ward-tonic from the ante-vault (+14 HP)!" },
        choices: [
          { t: "[Frost Bolt] Flash-freeze the glowing brimstone conduit feeding the summoning circle!", reqSpell: "Frost Bolt", onPass: { cw: "CIRCLE_CRACKED" }, to: 5 },
          { t: "Pick the warded reliquary cabinet to read the Barbed Devil's true binding-name.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 5, fail: 6, failDmg: 8, passMsg: "Inside lies the Diabolist's binding scroll—you memorize the Barbed Devil's true name!", failMsg: "A brimstone needle pricks your thumb (-8 HP) and triggers the sanctum alarm!" }, onPass: { cw: "DEVIL_NAME" } },
          { t: "Disrupt the chalk pentagram's outer ley-anchor etched across the threshold.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 5, fail: 6, passMsg: "Violet sparks recoil inward—cracking the Diabolist's infernal wards!", failMsg: "The ward snaps shut as the iron sanctum doors fly open!" }, onPass: { cw: "CIRCLE_CRACKED" } },
          { t: "Kick open the iron-studded sanctum doors and storm the circle immediately!", to: 6 }
        ]
      },
      5: {
        zone: "Sanctum Threshold",
        title: "Fractured Binding",
        text: "Your sabotage ripples across the sanctum floor in a flash of violet sparks! The Diabolist curses as his brimstone wards gutter and his bound Barbed Devil snarls against its weakening chains.",
        onEnter: { cw: "CIRCLE_CRACKED", msg: "The Diabolist's infernal wards and Barbed Devil are weakened!" },
        choices: [
          { t: "Charge into the flickering circle before Gellert's Diabolist can restore the binding!", to: 6 }
        ]
      },
      6: {
        zone: "Level 4 • Diabolist's Sanctum",
        title: "The Citadel Diabolist",
        text: "Wreathed in hellfire beside a towering Barbed Devil stands Gellert's loyal Diabolist, sworn to bar all intruders from descending to the Black River! 'None reach the master's river alive!'",
        enemy: { name: "Gellert's Diabolist & Barbed Devil", desc: "Infernal summoner and fiendish bodyguard holding Level 4.", isBoss: true, hp: 68, ac: 15, atk: 8, dmg: 9, abilities: ["breath", "summon_minion"], resist: ["fire"], vuln: ["cold", "radiant"], xp: 225, gold: 155, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["FACTIONS_DIVIDED", "DEVIL_NAME", "CIRCLE_CRACKED"] },
        choices: [
          { t: "Banish the Barbed Devil's remnants and inspect the sanctum's iron strongbox!", to: 7 }
        ]
      },
      7: {
        zone: "Quenched Summoning Circle",
        title: "The Cult's Dispatch Coffer",
        text: "Beside the cooling chalk pentagram sits an iron-chained dispatch coffer stamped with Gellert's crimson seal, its lid humming faintly with residual flame.",
        choices: [
          { t: "Disarm the flame-sigil on the clasp and claim the cult's treasury inside.", badge: "Detect Traps DC 14", check: { stat: "agility", skill: "Detect Traps", dc: 14, pass: 8, fail: 8, failDmg: 8, passMsg: "You scrape the wax seal clean—recovering 55 GP and a fresh Health Potion!", failMsg: "A burst of cinder singes your gauntlets (-8 HP) before the latch pops open." }, onPass: { gold: 55, item: "health_potion" } },
          { t: "Leave the scorched coffer and unlock the wet stone stairs descending to Level 5.", to: 8 }
        ]
      },
      8: {
        zone: "Stair to Level 5",
        title: "Murmur of Dark Waters",
        text: "With the Diabolist's blockade broken, you unbar the heavy iron floor-grate. Cold, ley-charged air rises from the oldest level of the Scarlet Citadel—where the mysterious subterranean Black River flows!",
        choices: [
          { t: "Hold your lantern over the wet stairwell to scout the glowing waters below.", to: 9 },
          { t: "Mark the unlocked stair and ascend back to Oakhaven to prepare for Part 5.", to: 11 }
        ]
      },
      9: {
        zone: "Deep Threshold Overlook",
        title: "Lanterns Above the River",
        text: "Strange violet ripples pulse far below across an obsidian dock, carrying the hum of intersecting shadow roads and ancient ley lines. The cool draft clears the brimstone from your lungs.",
        onEnter: { healMp: 10, msg: "The crisp subterranean ley-breeze restores +10 MP." },
        choices: [
          { t: "Chart the dark landing and prepare for Part 5: The Black River!", to: 10 }
        ]
      },
      10: {
        zone: "Ascent to the Surface",
        title: "Path to the Deepest Halls",
        text: "Climbing back up the eighty-foot rope ladder past the quieted Bat Caverns, you carry the Diabolist's brimstone seal as proof that Level 4 has fallen.",
        choices: [
          { t: "Complete Part 4 and unlock Scarlet Citadel V: The Black River!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Master of the Bat Caverns",
        text: "Level 4 is conquered! Scarlet Citadel V: The Black River is now unlocked in your Hero Journal!",
        ending: { type: "true", title: "Bane of the Diabolist (Part 4 of 7)", xp: 260, gold: 245, trophy: "Brimstone Summoning Seal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. SCARLET CITADEL V: THE BLACK RIVER (7 PAGES • LV 8)
  // Part 5 of 7 (Prerequisite: bk_b11_sc_4_bat_caverns)
  // ==========================================================
  bk_b11_sc_5_black_river: {
    id: "bk_b11_sc_5_black_river",
    reqQuest: "bk_b11_sc_4_bat_caverns",
    title: "Scarlet Citadel V: The Black River",
    subtitle: "Part 5 of 7 • Shadow Currents & The Horror in the Pool",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Unlocks after Scarlet Citadel IV",
    summary: "Enter the oldest level of the Scarlet Citadel where the paradoxical Black River flows along intersecting shadow roads and ley lines—and slay the eldritch Horror in the Pool guarding the descent to the Howling Halls!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Level 5 • Banks of the Black River",
        title: "The Reversing Current",
        safeRetreat: true,
        text: "A glossy subterranean river flows silently through ancient obsidian docks—then abruptly reverses its current in a pulse of blue ley-line magic! Shadow-fey river-stalkers emerge from the dark mist!",
        enemy: { name: "Black River Shadow-Stalkers", desc: "Planar river-beasts drawn to the shadow road's overlap.", hp: 66, ac: 16, atk: 9, dmg: 10, xp: 200, gold: 95, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Cross the ley-lit ferry stone toward the deep Pool at the far bend!", to: 2 }
        ]
      },
      2: {
        zone: "Level 5 • The Deep Pool",
        title: "Horror in the Pool",
        text: "Boiling up from the confluence of water, shadow road, and ley energy rises an ancient, tentacled eldritch Horror in the Pool that Gellert uses to guard the stair to Level 6!",
        enemy: { name: "The Horror in the Pool", desc: "Abyssal shadow-river monstrosity guarding the lowest stairs.", hp: 84, ac: 16, atk: 10, dmg: 11, xp: 295, gold: 195, items: ["bq_black_river_oar_staff"] },
        choices: [
          { t: "Step through the screaming wind-gate descending into Level 6: The Howling Halls!", to: 3 }
        ]
      },
      3: {
        zone: "Threshold of the Howling Halls",
        title: "Roar of the Vacuum",
        text: "A gale blasts past your cloak, pulling air down toward the deepest chamber of the citadel—where a Sphere of Annihilation feeds Gellert's Void research!",
        onEnter: { healHp: 18, msg: "Attuned to the ley current (+18 HP)!" },
        choices: [
          { t: "Prepare for Part 6: The Howling Halls!", to: 4 }
        ]
      },
      4: {
        zone: "Black River Quay",
        title: "Part 5 Complete",
        text: "The Black River's ancient terror is vanquished.",
        choices: [
          { t: "Unlock Part 6!", to: 5 }
        ]
      },
      5: {
        zone: "Obsidian Pier",
        title: "Steadying Your Boots",
        text: "Only the Howling Halls and Gellert himself remain.",
        choices: [
          { t: "Advance to Part 6!", to: 6 }
        ]
      },
      6: {
        zone: "Wind-Gate",
        title: "Gale Rising",
        text: "You brace your shield against the pull of the abyss.",
        choices: [
          { t: "Complete Part 5!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Navigator of the Black River",
        text: "Level 5 is cleared! <strong>Scarlet Citadel VI: The Howling Halls</strong> is now unlocked!",
        ending: { type: "true", title: "Conqueror of the Black River (Part 5 of 7)", xp: 330, gold: 315, trophy: "Ley-Line River Pearl" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. SCARLET CITADEL VI: THE HOWLING HALLS (7 PAGES • LV 9)
  // Part 6 of 7 (Prerequisite: bk_b11_sc_5_black_river)
  // ==========================================================
  bk_b11_sc_6_howling_halls: {
    id: "bk_b11_sc_6_howling_halls",
    reqQuest: "bk_b11_sc_5_black_river",
    title: "Scarlet Citadel VI: The Howling Halls",
    subtitle: "Part 6 of 7 • Vacuum Cyclones & Sphere of Annihilation",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Unlocks after Scarlet Citadel V",
    summary: "Endure howling vacuum winds torn through Level 6 by a floating Sphere of Annihilation, survive elemental maelstroms, and smash the Void Sentinels sealing Gellert the Gruesome's inner sanctum!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Level 6 • The Howling Halls",
        title: "Pull of the Sphere",
        safeRetreat: true,
        text: "Screaming cyclones tear loose stones down the carved corridors toward Area 610, where a pitch-black Sphere of Annihilation devours the very air! You must anchor yourself against the vacuum while elemental storm-horrors strike!",
        choices: [
          { t: "Brace against the howling vacuum wind and slip into the Abandoned Refuge!", badge: "Might / Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 2, fail: 2, failDmg: 8, passMsg: "You slam the wind-baffle door shut—calming the gale in the outer hall!", failMsg: "Flying stone shards batter you (-8 HP) before you reach cover!" }, onPass: { cw: "WIND_BAFFLED" } },
          { t: "Charge straight through the elemental maelstrom!", to: 2 }
        ]
      },
      2: {
        zone: "Level 6 • Chamber of the Sphere",
        title: "Void-Storm Sentinels",
        text: "Crackling Void Elementals and twisted ley-constructs rise around the humming black Sphere to shred anyone approaching Gellert's sanctuary!",
        enemy: { name: "Howling Hall Void Sentinels", desc: "Elemental maelstrom horrors fueled by intersecting ley lines.", hp: 92, ac: 17, atk: 11, dmg: 12, xp: 330, gold: 215, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["WIND_BAFFLED"] },
        choices: [
          { t: "Unseal the obsidian doors to Gellert the Gruesome's Inner Sanctum!", to: 3 }
        ]
      },
      3: {
        zone: "Area 611 • Abandoned Refuge",
        title: "Calm Before the Finale",
        text: "Within the sole sheltered alcove of the Howling Halls, you catch a precious breath—beyond the next door waits the legendary sorcerer himself!",
        onEnter: { healHp: 20, restoreMp: 8, msg: "Rested in the Abandoned Refuge (+20 HP, +8 MP)!" },
        choices: [
          { t: "Prepare for the Grand Finale: Part 7 — Gellert the Gruesome!", to: 4 }
        ]
      },
      4: {
        zone: "Sanctum Doors",
        title: "Part 6 Complete",
        text: "Every lieutenant and guardian of the Scarlet Citadel has fallen.",
        choices: [
          { t: "Unlock Part 7!", to: 5 }
        ]
      },
      5: {
        zone: "Ley Nexus",
        title: "Void Hum",
        text: "Your weapons vibrate with the raw power of the deep earth.",
        choices: [
          { t: "Advance to Part 7!", to: 6 }
        ]
      },
      6: {
        zone: "Obsidian Threshold",
        title: "Final Confrontation",
        text: "House Holzanger's dark legacy ends tonight.",
        choices: [
          { t: "Complete Part 6!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Survivor of the Howling Halls",
        text: "You braved the Sphere of Annihilation! <strong>Scarlet Citadel VII: Gellert the Gruesome</strong> is now unlocked!",
        ending: { type: "true", title: "Walker of the Howling Halls (Part 6 of 7)", xp: 375, gold: 355, trophy: "Wind-Carved Ley Crystal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. SCARLET CITADEL VII: GELLERT THE GRUESOME (7 PAGES • LV 10)
  // Part 7 of 7 (Prerequisite: bk_b11_sc_6_howling_halls)
  // ==========================================================
  bk_b11_sc_7_gellert: {
    id: "bk_b11_sc_7_gellert",
    reqQuest: "bk_b11_sc_6_howling_halls",
    title: "Scarlet Citadel VII: Gellert the Gruesome",
    subtitle: "Part 7 of 7 • The Void Nexus & Final Showdown",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Unlocks after Scarlet Citadel VI",
    summary: "Confront the unifying villain of the entire Scarlet Citadel—Gellert the Gruesome, last scion of House Holzanger—at the blinding intersection of Void magic and ley energy, and end his shadow over Redtower forever!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Gellert's Void Sanctum",
        title: "Scion of House Holzanger",
        safeRetreat: true,
        text: "Floating amid crisscrossing rivers of violet ley light stands the gaunt, terrifying master of the Scarlet Citadel—Gellert the Gruesome! 'You slew my Gaoler, broke my Scriptorium, and crossed my Black River? Then behold the majesty of the Void itself!'",
        choices: [
          { t: "Disrupt his ley-line focus crystal before he unleashes his grand Void spell!", badge: "Arcana / Agility DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 2, fail: 2, failDmg: 9, passMsg: "Crack! The focus crystal splinters—robbing Gellert of his ley-shield!", failMsg: "Void lightning sears you (-9 HP) as Gellert laughs!" }, onPass: { cw: "LEY_BROKEN" } },
          { t: "Charge straight through the violet storm at Gellert the Gruesome!", to: 2 }
        ]
      },
      2: {
        zone: "The Void Nexus",
        title: "Battle for the Scarlet Citadel",
        text: "Channeling screaming spheres of Void energy and undead guardians of House Holzanger, Gellert the Gruesome fights with centuries of cold malice!",
        enemy: { name: "Gellert the Gruesome", desc: "Legendary Void-sorcerer and master of the Scarlet Citadel.", hp: 114, ac: 18, atk: 12, dmg: 14, xp: 430, gold: 320, items: ["bq_gellert_void_grimoire"], weakCw: ["LEY_BROKEN"] },
        choices: [
          { t: "Shatter Gellert's Void lectern and seal the deep ley nexus forever!", to: 3 }
        ]
      },
      3: {
        zone: "The Quiet Nexus",
        title: "End of a Dark Legacy",
        text: "With Gellert the Gruesome vanquished, the howling vacuum winds die away and the oppressive dread lifts from every stone of the seven-level mega-dungeon!",
        choices: [
          { t: "Ascend in triumph back to the sunlit hills of Redtower!", to: 4 }
        ]
      },
      4: {
        zone: "Village of Redtower",
        title: "Heroes of the Scarlet Citadel",
        text: "Bells ring wildly across Redtower as townsfolk hoist you onto their shoulders—the shadow that loomed over their hill for generations is gone!",
        choices: [
          { t: "Accept the town's grand tribute and royal commendation.", to: 5 }
        ]
      },
      5: {
        zone: "Oakhaven Guildhall",
        title: "Seven Levels Conquered",
        text: "Your complete conquest of the Scarlet Citadel is recorded in gold ink at the Guildhall.",
        choices: [
          { t: "Celebrate your mythic campaign victory!", to: 6 }
        ]
      },
      6: {
        zone: "Rusty Flagon Tavern",
        title: "Legends of the Frontier",
        text: "Every patron raises a tankard to the conqueror of Gellert the Gruesome.",
        choices: [
          { t: "Complete the Scarlet Citadel saga!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Conqueror of the Scarlet Citadel",
        text: "From the Ruins Above to the Howling Halls, you mastered all seven levels of the Scarlet Citadel!",
        ending: { type: "true", title: "Slayer of Gellert the Gruesome (7/7 Complete)", xp: 485, gold: 475, trophy: "Shattered Crown of House Holzanger" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. DARK NIGHT AT THE ODEUM (6 PAGES • LV 7)
  // ==========================================================
  bk_b11_p2_7_odeum: {
    id: "bk_b11_p2_7_odeum",
    title: "Dark Night at the Odeum",
    subtitle: "Fey Theater of Crones & The Herald of Darkness",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Shaken Theater Patron (Rusty Flagon Tavern)",
    summary: "Attend an eerie midnight performance at a twilight Odeum where three prophetic crones recite your darkest secrets aloud—before the impossibly tall, dreadful Herald of Darkness steps onto the stage!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Twilight Odeum",
        title: "Act Two: The Crones' Verses",
        safeRetreat: true,
        text: "Beneath velvet shadows, three cackling crones onstage suddenly turn directly toward you—reciting private memories no mortal stranger could ever know! Then the curtains part for an impossibly tall, dreadful elven figure: the Herald of Darkness!",
        choices: [
          { t: "Steel your mind against her enchanting, melancholy song!", badge: "Spirit DC 14", check: { stat: "spirit", skill: "Arcana", dc: 14, pass: 2, fail: 2, failDmg: 7, passMsg: "You resist her dreadful melody and leap straight onto the stage!", failMsg: "Sorrowful dread chills your marrow (-7 HP) as her priests close in!" }, onPass: { cw: "SONG_RESISTED" } },
          { t: "Vault over the orchestra pit with weapon drawn!", to: 2 }
        ]
      },
      2: {
        zone: "Odeum Stage",
        title: "The Herald of Darkness",
        text: "As the fey audience writhes in dark ecstasy, the Herald of Darkness and her three shadow-priests unleash waves of blinding gloom across the footlights!",
        enemy: { name: "Herald of Darkness & Priests", desc: "Dreadful fey master of ceremonies and her shadow-clergy.", hp: 74, ac: 16, atk: 9, dmg: 11, xp: 265, gold: 180, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["SONG_RESISTED"] },
        choices: [
          { t: "Shatter the shadow-lanterns to break the Odeum's spell over the mortal guests!", to: 3 }
        ]
      },
      3: {
        zone: "Empty Theater",
        title: "Curtain Call",
        text: "The dreadful stage dissolves into morning mist, freeing the stunned mortal audience—who reward you handsomely for snapping them out of the fey trance.",
        choices: [
          { t: "Return to Oakhaven.", to: 4 }
        ]
      },
      4: {
        zone: "Oakhaven Square",
        title: "Playbill of Ash",
        text: "Only a single silver theater mask remains in your pack as proof of the night.",
        choices: [
          { t: "Collect your reward.", to: 5 }
        ]
      },
      5: {
        zone: "Rusty Flagon Tavern",
        title: "Cheerful Music",
        text: "A lively tavern lute has never sounded sweeter.",
        choices: [
          { t: "Finish the adventure.", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Breaker of the Dark Odeum",
        text: "You defied the Herald of Darkness and saved the theater's captive audience.",
        ending: { type: "true", title: "Encore of the Odeum", xp: 295, gold: 280, trophy: "Silver Mask of the Odeum" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. THE TANGLED TEMPLE (6 PAGES • LV 8)
  // ==========================================================
  bk_b11_p2_8_tangled_temple: {
    id: "bk_b11_p2_8_tangled_temple",
    title: "The Tangled Temple",
    subtitle: "Root-Choked Ruins & The Vine Troll Skeleton",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Excavation Leader Halvar (Rusty Flagon Tavern)",
    summary: "Enter a root-strangled Emerald Heartland temple where sentient ceiling vines conceal an awakened Vine Troll Skeleton—rescue trapped scholar Mirella, sever its necrotic root-hearts, and claim the glyph-carved Staff of the Python.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Overgrown Shrine",
        title: "Eyes in the Ceiling Tangle",
        safeRetreat: true,
        text: [
          "Thick ironwood roots burst clean through lichen-crusted glyph stone above toppled funerary columns. Outside the threshold, Excavation Leader Halvar nurses a bruised shoulder beside a shattered lantern cage.",
          "\"It wasn't a cave-in,\" Halvar rasps, gesturing toward the damp stone arch. \"The ceiling itself dropped nooses around our poles—then an emerald-ribbed skeleton rose right out of the taproots! Assistant Mirella is still pinned inside the Narthex!\""
        ],
        choices: [
          { t: "Trace the pulsating root-veins to spot hidden snare-tendrils before stepping under the arch.", badge: "Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 2, fail: 2, failDmg: 6, passMsg: "You spot the amber sap-nodes feeding the canopy snares and slip neatly beneath the archway!", failMsg: "Whip-like root-tendrils snap down across your shoulders (-6 HP) as you cross the threshold!" }, onPass: { cw: "TANGLE_SPOTTED" } },
          { t: "Study the carved serpent-glyphs beside the lintel to deduce the temple's necrotic seal.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 2, fail: 2, passMsg: "The glyphs name a three-heart root-ritual powering the guardian—knowledge that will expose its core!", failMsg: "Moss obscures half the runes before shadows stir within." }, onPass: { cw: "PYTHON_GLYPHS_READ", xp: 35 } },
          { t: "Hack through the creeping hanging vines and press straight into the Sunken Narthex.", to: 2 }
        ]
      },
      2: {
        zone: "Sunken Narthex",
        title: "Mirella's Lantern Light",
        text: [
          "Faint emerald phosphorescence clings to the cracked mosaics of the Narthex floor. Half-coiled beneath a fallen sandstone pillar sits Junior Scholar Mirella, keeping clutching creepers at bay with a sputtering vial of quicklime.",
          "\"Careful—the outer sentry stalks this hall!\" Mirella whispers. \"The big bone-troll draws sap straight up through the central pillar roots!\""
        ],
        choices: [
          { t: "Pry the fallen limestone beam off Mirella's satchel and pour oil over the creeping shoots.", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 3, fail: 4, passMsg: "With a sharp heave you free Mirella cleanly—she hands you a vial of caustic root-bane (+12 HP breather)!", failMsg: "Stone chips grate—the noise brings a Vine-Choked Sentinel lunging down from the rafters!" }, onPass: { cw: "MIRELLA_SAVED", healHp: 12, restoreMp: 4 } },
          { t: "Slip along the shadow-draped colonnade behind the creeping moss to bypass the Narthex sentry.", badge: "Stealth DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 5, fail: 4, passMsg: "You glide past the rustling root-warden unseen and slip into the Ossuary Vestibule!", failMsg: "Dry seed-pods crack underfoot—the Vine-Choked Sentinel crashes down to block your path!" }, onPass: { cw: "SENTRY_FLANKED", xp: 45 } },
          { t: "Step forward to cut down whatever guards the Narthex before searching further.", to: 4 }
        ]
      },
      3: {
        zone: "Sunken Narthex",
        title: "The Archivist's Satchel",
        text: "Freed from the stone pinning her cloak, Mirella unhooks a brass flask of consecrated cedar oil from her belt. \"Rub this across your blade or staff,\" she urges, nodding toward the deeper stairwell. \"And look behind the altar on the lower terrace—the old priests kept a gilded offering chest locked with a serpent catch.\"",
        onEnter: { cw: "CEDAR_OIL", msg: "Mirella gifts you Sacred Cedar Oil—burning through undead root-bone!" },
        choices: [
          { t: "Escort Mirella back toward the archway and descend toward the Ossuary Vestibule.", to: 5 }
        ]
      },
      4: {
        zone: "Sunken Narthex",
        title: "Vine-Choked Temple Sentinel",
        text: "\"Crack-snap!\" An ancient temple guard's bones, bound tightly in thorny emerald creepers, drops from the chandelier rafters with raised stone halberd!",
        enemy: { name: "Vine-Choked Sentinel", desc: "Skeletal temple warden animated by parasitic heartwood roots.", hp: 66, ac: 15, atk: 9, dmg: 9, undead: true, abilities: ["cleave", "poison_spit"], resist: ["necrotic", "poison"], vuln: ["fire", "radiant"], xp: 185, gold: 95, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["TANGLE_SPOTTED"] },
        choices: [
          { t: "Check on Mirella before descending toward the Ossuary Vestibule.", to: 5, onChoose: { healHp: 8, msg: "Mirella binds a bandage around your forearm (+8 HP) before retreating outside." } },
          { t: "Press immediately deeper into the Ossuary Vestibule.", to: 5 }
        ]
      },
      5: {
        zone: "Ossuary Vestibule",
        title: "The Serpent Coffer & Taproot Conduits",
        text: "Thick ebony taproots snake down the center of the Ossuary Vestibule toward the grand double doors of the Sanctum. Beside a shattered stone serpent statue gleams an intact gilded offertory coffer—and beside it, two bulging sap-heart nodes pulsing with violet necromancy.",
        choices: [
          { t: "Pick the coiled serpent-catch on the gilded offertory coffer before the guards notice.", badge: "Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 6, fail: 7, failDmg: 6, passMsg: "Click! Inside gleam ancient gold torcs and a sapphire seal (+105 GP, +35 XP)!", failMsg: "A venom-needle pricks your thumb (-6 HP) as the lid jams shut!" }, onPass: { gold: 105, xp: 35, cw: "URNS_CLAIMED" } },
          { t: "Blast the bulging violet sap-heart nodes cleanly apart with Firebolt!", badge: "Firebolt", reqSpell: "Firebolt", to: 7, onChoose: { cw: "TAPROOT_BURNED", xp: 50, msg: "Fire scorches the pulsing taproots—the Sanctum roar ahead weakens noticeably!" } },
          { t: "Channel radiant faith into the ossuary urns with Turn Undead to starve the root-curse.", badge: "Turn Undead", reqSkill: "Turn Undead", to: 7, onChoose: { cw: "ROOTS_CONSECRATED", restoreMp: 5, msg: "Consecrated light withers the black sap along the hall (+5 MP)!" } },
          { t: "Heft a heavy bronze brazier straight onto the main taproot conduit to crush it.", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 7, fail: 7, passMsg: "CRUNCH! The shattered conduit sprays dull ash, stripping the guardian of its canopy anchor!", failMsg: "The taproot flexes like iron—you press onward into the Gallery." }, onPass: { cw: "TAPROOT_CRUSHED" } }
        ]
      },
      6: {
        zone: "Ossuary Vault",
        title: "Relics of the Serpentine Priesthood",
        text: "Wrapped in rotted emerald silk inside the coffer lie gilded arm-rings and a crystal phial of forest nectar (+10 HP, +4 MP).",
        onEnter: { healHp: 10, restoreMp: 4 },
        choices: [
          { t: "Turn back to the main taproot corridor and sever the necrotic conduits before entering the Sanctum.", to: 7 }
        ]
      },
      7: {
        zone: "Canopy Gallery",
        title: "The Suspended Chandelier Bridge",
        text: "Before the Sanctum doors, the stone bridge has collapsed into a deep root-filled pit, crossed only by fallen cedar beams braided in iron-hard tendrils. Overhead, faint whispering rises from woven bone wind-chimes rigged to alert the Sanctum below.",
        choices: [
          { t: "Disarm the bone-chime tripwires along the cedar beam without waking the chamber ahead.", badge: "Detect Traps DC 15", check: { stat: "arcana", skill: "Detect Traps", dc: 15, pass: 8, fail: 8, passMsg: "Snip—three bone-chimes fall silently into your palm, leaving the guardian wholly unaware!", failMsg: "A single dry knuckle-bone clacks against the beam—echoing deep into the Sanctum!" }, onPass: { cw: "CHIMES_SILENCED", xp: 40 } },
          { t: "Search the damp ledge crevices for rare medicinal cavern moss before crossing.", badge: "Herbalism DC 14", check: { stat: "spirit", skill: "Herbalism", dc: 14, pass: 8, fail: 8, passMsg: "Silverroot fronds ease your aches (+14 HP) and clear the haze from your mind!", failMsg: "Only brittle dead lichen clings to the slick limestone." }, onPass: { healHp: 14 } },
          { t: "Sprint across the braided beam straight into the Root-Choked Sanctum!", to: 8 }
        ]
      },
      8: {
        zone: "Root-Choked Sanctum",
        title: "The Awakened Vine Troll Skeleton",
        text: [
          "Across a circular sunken floor ribbed in golden inlays hangs a cathedral-sized canopy of thrashing vines. Dropping down from the rafters with shattering impact lands the **Awakened Vine Troll Skeleton**—massive pale troll bones lashed together by pulsing emerald tendrils, gripping a carved **Staff of the Python** like a war-maul!",
          "Hollow sockets blaze violet as the towering skeleton snaps its jaw and whips its barbed ceiling roots across the flagstones!"
        ],
        enemy: { name: "Awakened Vine Troll Skeleton", desc: "Colossal root-bound undead troll skeleton commanding the temple canopy.", hp: 92, ac: 16, atk: 10, dmg: 12, undead: true, isBoss: true, abilities: ["cleave", "poison_spit", "summon_minion"], resist: ["necrotic", "poison"], vuln: ["fire", "radiant"], xp: 340, gold: 210, items: ["bq_tangled_python_staff"], weakCw: ["TANGLE_SPOTTED", "PYTHON_GLYPHS_READ", "CEDAR_OIL", "TAPROOT_BURNED", "ROOTS_CONSECRATED", "TAPROOT_CRUSHED", "CHIMES_SILENCED"] },
        choices: [
          { t: "Lift the fallen serpent staff and inspect the cracked crystal pedestal beneath the canopy.", to: 9 }
        ]
      },
      9: {
        zone: "Sanctum Heart",
        title: "Sunlight Through the Torn Canopy",
        text: "As the last violet spark dies in the troll's skull, the tangled ceiling vines wither cleanly and pull back—letting warm Emerald Heartland sunlight pour across gilded funerary urns and the glyphs etched along the **Staff of the Python**.",
        choices: [
          { t: "Attune briefly to the sun-warmed ley pedestal at the center of the freed sanctuary.", to: 10, onChoose: { healHp: 15, restoreMp: 6, msg: "Pure woodland sunlight restores +15 HP and +6 MP!" } },
          { t: "Pack the intact gilded urns gently for Halvar's excavation crew and head outside.", to: 10, onChoose: { gold: 45, msg: "Careful crating preserves extra gilded filigree (+45 GP)!" } }
        ]
      },
      10: {
        zone: "Overgrown Shrine Courtyard",
        title: "Halvar & Mirella's Expedition Report",
        text: [
          "Sunlight warms the cracked steps outside where Halvar and Mirella wait beside the mule cart. Mirella's eyes widen as she records the serpent-glyph rubbings and examines the intact urns.",
          "\"You saved my apprentice, broke the taproot curse, and cleared the oldest serpent shrine in the borderlands!\" Halvar cheers, counting heavy crown-coins into a velvet purse. \"The Guild will hear of this from Oakhaven to Crown Reach!\""
        ],
        choices: [
          { t: "Negotiate a scholarly finder's fee for the glyph-rubbings as well as the bounty.", badge: "Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 11, fail: 11, passMsg: "Halvar laughs warmly and adds a bonus pouch of expedition gold (+65 GP)!", failMsg: "Halvar promises first refusal on their next dig map as you shake hands." }, onPass: { gold: 65 } },
          { t: "Accept the scholars' gratitude and step back onto the sunlit trail.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Conqueror of the Tangled Temple",
        text: "The Vine Troll Skeleton's roots have turned to harmless dust, warm sunlight dries the mossy sanctuary floor, and the carved Staff of the Python hums quietly at your side.",
        ending: { type: "true", title: "Master of the Tangled Temple", xp: 340, gold: 280, trophy: "Gilded Temple Urn" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. THE SPARKING SPIRE (12 PAGES • LV 9)
  // ==========================================================
  bk_b11_p2_9_sparking_spire: {
    id: "bk_b11_p2_9_sparking_spire",
    title: "The Sparking Spire",
    subtitle: "Lightning-Charged Tower & Runaway Storm Construct",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Alarmed Valley Artificer (Rusty Flagon Tavern)",
    summary: "Climb an abandoned arcane lightning-spire whose cracked storm-capacitors have awakened a rampaging Storm-Colossus threatening to fry the surrounding valley, rescue a missing artificer apprentice, and ground the tower's runaway charge.",
    totalPages: 12,
    pages: {
      1: {
        zone: "Valley Meadow • Spire Threshold",
        title: "The Crackling Horizon",
        safeRetreat: true,
        text: "Artificer Master Brevik grips the brim of his scorched leather cap as jagged blue arcs leap between the copper ribs of the hilltop tower above. 'My apprentice Tarin ran inside an hour ago to throw the lower shunts before the Storm-Colossus fries every roof in the valley!' Static prickles across your cloak while whistling wind carries the metallic hum of animated brass drones climbing the lower stairwell.",
        choices: [
          { t: "Read the damp meadow grass around the tower plinth for Apprentice Tarin's boot-prints.", badge: "Spirit / Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 2, fail: 4, failDmg: 7, passMsg: "You spot Tarin's chalk arrows pointing toward an insulated storm-drain hatch behind the tower!", failMsg: "A stray ground-arc snaps across your boots (-7 HP) as you hurry through the main copper doors!" }, onPass: { cw: "HATCH_SPOTTED", xp: 35 } },
          { t: "Trace the pulsing blue corona along the outer copper grounding ribs for an overloaded junction.", badge: "Arcana / Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 3, fail: 4, failDmg: 6, passMsg: "You pinpoint the swollen outer shunt shed draining power toward the lower landings!", failMsg: "Stinging feedback jolts your fingertips (-6 HP) and draws the tower's sentries toward the main door!" }, onPass: { cw: "ARC_READ", xp: 35 } },
          { t: "Force open the copper double-doors and ascend the crackling stairs, weapon ready.", to: 4 }
        ]
      },
      2: {
        zone: "Storm-Drain Undervault • Insulated Conduit",
        title: "Apprentice Tarin's Refuge",
        text: "Inside a dry slate culvert lined with glazed ceramic rings, you find Apprentice Tarin wedged behind an insulated crate with a charred sleeve and a rubber-wrapped copper pry-bar. 'Thank the forge,' he breathes, handing over a tin of conductive grounding paste and pointing up a narrow maintenance ladder. 'That shaft bypasses the front landing, and there's a locked parts vault midway up beside the main busbar!'",
        onEnter: { cw: "TARIN_RESCUED", healHp: 14, mp: 5, xp: 30, msg: "Rescued Apprentice Tarin and received grounding paste (TARIN_RESCUED, +14 HP, +5 MP, +30 XP)!" },
        choices: [
          { t: "Scale Tarin's silent maintenance ladder to drop behind the Spark-Drones and inspect the upper vault.", badge: "Agility / Stealth DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 5, fail: 4, failDmg: 8, passMsg: "You climb past the humming copper plates unseen and slip into the mid-spire workshop!", failMsg: "A loose rung clangs against the copper casing (-8 HP), alerting the Spark-Drones below!" }, onPass: { cw: "DRONES_FLANKED", xp: 40 } },
          { t: "Step out onto the Crackling Copper Stairs armed with Tarin's warning.", to: 4 }
        ]
      },
      3: {
        zone: "Outer Grounding Shed • Copper Shunt Bank",
        title: "Overloaded Knife-Switches",
        text: "Beneath a low slate awning, three massive bronze knife-switches vibrate furiously above a steaming trough of oil-coolant. Thick copper cables feed straight into the tower's lower landings—grounding this bank would bleed half the rogue voltage out of the sentinel drones waiting inside.",
        choices: [
          { t: "Chill the boiling coolant trough with Frost Bolt so the copper shunts seat cleanly into the earth!", reqSpell: "Frost Bolt", mp: 3, badge: "Frost Bolt (3 MP)", to: 6, onChoose: { cw: "COILS_DRAINED", xp: 40 } },
          { t: "Heave the heavy bronze grounding lever down by hand against the surging magnetic pull.", badge: "Might / Athletics DC 15", check: { stat: "might", skill: "Athletics", dc: 15, pass: 6, fail: 4, failDmg: 8, passMsg: "With a deafening clank, the knife-switches lock into the earth-bar and drain the lower stairs!", failMsg: "White-blue sparks bite across your gauntlets (-8 HP) as the lever springs back!" }, onPass: { cw: "COILS_DRAINED", xp: 40 } },
          { t: "Leave the shed and charge through the main copper doors.", to: 4 }
        ]
      },
      4: {
        zone: "Base of the Sparking Spire",
        title: "Crackling Copper Stairs",
        text: "Blue arcs dance across copper stair-rails as rogue storm-sparks animate hovering brass sentinel-drones on the lower landings!",
        enemy: { name: "Spire Spark-Drones", desc: "Overcharged copper constructs jolting intruders.", hp: 74, ac: 16, atk: 10, dmg: 11, xp: 235, gold: 105, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["COILS_DRAINED", "DRONES_FLANKED", "GROUND_SHUNTED"] },
        choices: [
          { t: "Slip through the service door into the Artificer's Storage Vault.", to: 5 },
          { t: "Harvest intact storm-tempered copper coils from the downed drones before climbing higher.", badge: "Spirit / Survival DC 15", check: { stat: "spirit", skill: "Survival", dc: 15, pass: 7, fail: 8, failDmg: 6, passMsg: "You unspool 80 GP of pristine storm-copper and climb to a barometer overlook above the crown!", failMsg: "Residual capacitor charge snaps your knuckles (-6 HP) as you hurry up toward the Apex Threshold." }, onPass: { cw: "COILS_SALVAGED", gold: 80, xp: 40 } },
          { t: "Ascend the spiral copper stairwell straight toward the Apex Threshold.", to: 8 }
        ]
      },
      5: {
        zone: "Mid-Spire Workshop • Busbar Shaft",
        title: "The Artificer's Storage Vault",
        text: "Shelves of neatly coiled copper wire, brass volt-meters, and thick rubber aprons line the quiet workshop behind the stairwell. Beside a magnetized iron parts chest, two thick insulated induction cables snake straight upward toward the Apex Capacitor.",
        choices: [
          { t: "Pick the magnetized tumbler lock on the master parts chest before heading up.", badge: "Agility / Lockpicking DC 16", check: { stat: "agility", skill: "Lockpicking", dc: 16, pass: 7, fail: 8, failDmg: 7, passMsg: "The brass pins click free! You pocket 110 GP in storm-etched silver plates and slip up to the barometer gallery.", failMsg: "A magnetic snap pinches your pick (-7 HP), forcing you up the main spiral stair." }, onPass: { cw: "VAULT_CRACKED", gold: 110, xp: 45 } },
          { t: "Ignite the wax-sealed oil capacitors along the busbar with Firebolt to choke the Apex rings in soot!", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 9, onChoose: { cw: "CONDUCTORS_CUT", xp: 45 } },
          { t: "Trace and unclip the twin brass induction leads feeding the upper lightning rings.", badge: "Agility / Detect Traps DC 15", check: { stat: "agility", skill: "Detect Traps", dc: 15, pass: 9, fail: 8, failDmg: 9, passMsg: "You pull both safety pins clean, starving the Colossus's spinning outer rings of half their surge!", failMsg: "An uninsulated return wire whips your arm (-9 HP) as alarms screech above!" }, onPass: { cw: "CONDUCTORS_CUT", xp: 45 } },
          { t: "Climb the workshop ladder toward the Apex Threshold.", to: 8 }
        ]
      },
      6: {
        zone: "Lower Landings • Grounded Arc",
        title: "Drained Voltage",
        text: "A deep metallic hum drops half an octave as the valley ground-shunt drinks the stray charge out of the stairwell! Cracks spiderweb across the Spark-Drones' glass capacitors, leaving them sluggish and sparking unevenly as you enter the tower.",
        onEnter: { cw: "GROUND_SHUNTED", xp: 35, msg: "Grounded the lower stairwell, weakening the Spire Spark-Drones (GROUND_SHUNTED, +35 XP)!" },
        choices: [
          { t: "Press onto the Crackling Copper Stairs before the drones recover!", to: 4 }
        ]
      },
      7: {
        zone: "Glass-Domed Instrument Gallery",
        title: "Cadence of the Arc-Rings",
        text: "Through rain-streaked glass beneath the spire's crown, you watch the Overcharged Storm-Colossus pace inside its spinning copper halo. Every third beat, its chest core dims for a split-second as the outer rings discharge skyward—an exact window to strike between thunderbolts.",
        onEnter: { cw: "APEX_ROUTED", xp: 35, msg: "Timed the Storm-Colossus's three-beat discharge window (APEX_ROUTED, +35 XP)!" },
        choices: [
          { t: "Step onto the wind-whipped Apex Threshold with the rhythm locked in mind.", to: 8 }
        ]
      },
      8: {
        zone: "Apex Threshold • Gale Parapet",
        title: "The Crown's Edge",
        text: "Howling valley winds lash the copper parapet right outside the open-air Apex Capacitor. Blue lightning crackles off the handrails, and a heavy braided regulator cable anchors the nearest spinning ring just within arm's reach.",
        choices: [
          { t: "Sever the braided copper regulator cable feeding the outer lightning ring.", badge: "Agility / Detect Traps DC 16", check: { stat: "agility", skill: "Detect Traps", dc: 16, pass: 9, fail: 10, failDmg: 9, passMsg: "The cable parts in a shower of violet sparks, buckling one of the Storm-Colossus's spinning rings!", failMsg: "Arc-flash grazes your shoulder (-9 HP) as the Colossus pivots toward the parapet!" }, onPass: { cw: "BREAKER_ARMED", xp: 45 } },
          { t: "Reverse the polarity rune etched into the parapet lightning rod to bleed off the Colossus's static shield.", badge: "Arcana / Arcana DC 16", check: { stat: "arcana", skill: "Arcana", dc: 16, pass: 10, fail: 10, failDmg: 8, passMsg: "The parapet rod drinks a bright ribbon of blue arc-light straight off the Colossus's plating!", failMsg: "Backlash crackles across your focus (-8 HP) as the giant steps forward!" }, onPass: { cw: "STATIC_BLED", xp: 45 } },
          { t: "Charge straight onto the Apex Capacitor deck!", to: 10 }
        ]
      },
      9: {
        zone: "Apex Catwalk • Shorted Arc-Rings",
        title: "Broken Crown Rings",
        text: "Thick oily soot and severed induction current send two of the Apex Capacitor's spinning copper rings grinding off-axis in a shower of golden sparks! Staggered by the sudden voltage drop, the Overcharged Storm-Colossus turns slowly with sputtering arc-blades.",
        onEnter: { cw: "STATIC_BLED", xp: 40, msg: "Shorted the Apex Capacitor rings, weakening the Storm-Colossus (STATIC_BLED, +40 XP)!" },
        choices: [
          { t: "Strike through the sparks at the Overcharged Storm-Colossus!", to: 10 }
        ]
      },
      10: {
        zone: "Apex Capacitor",
        title: "The Runaway Storm-Colossus",
        text: "Surrounded by spinning copper rings shooting thunderbolts into the storm clouds stands a towering, overcharged Storm-Colossus!",
        enemy: { name: "Overcharged Storm-Colossus", desc: "Massive lightning-infused construct on the verge of overload.", hp: 92, ac: 17, atk: 11, dmg: 12, xp: 330, gold: 215, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["APEX_ROUTED", "CONDUCTORS_CUT", "BREAKER_ARMED", "STATIC_BLED"] },
        choices: [
          { t: "Throw the main grounding breaker to bleed the lingering lightning harmlessly into the valley bedrock!", to: 11 }
        ]
      },
      11: {
        zone: "Valley Meadow -> Oakhaven Forge",
        title: "Static Cleared",
        text: "The blinding arcs vanish from the spire's crown as grateful villagers and artificers cheer across the valley below. Master Brevik meets you at the base—wide-eyed at the pristine Copper Lightning Rod and storm-tempered coils resting in your pack.",
        choices: [
          { t: "Present Apprentice Tarin safely and claim the full rescue-and-salvage guild bounty!", ifCw: "TARIN_RESCUED", badge: "Tarin Saved • Spirit / Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 12, fail: 12, passMsg: "Overjoyed to see Tarin unharmed, Brevik adds an extra 85 GP gratitude purse to your reward!", failMsg: "Tarin waves gratefully as Brevik pays the full posted artificer contract." }, onPass: { gold: 85, xp: 40 } },
          { t: "Negotiate a hazard-pay premium at Oakhaven Forge for the pure storm-tempered copper.", badge: "Spirit / Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 12, fail: 12, passMsg: "Bram's forge apprentices eagerly match your price, adding 65 GP for the storm-copper coils!", failMsg: "The forge pays the standard contract rate for the salvaged coils." }, onPass: { gold: 65, xp: 30 } },
          { t: "Accept the valley's reward and return to Oakhaven beneath quiet skies.", to: 12 }
        ]
      },
      12: {
        zone: "Epilogue",
        title: "Grounder of the Sparking Spire",
        text: "The runaway storm construct is shut down, the valley clouds clear, and your hair finally settles as Oakhaven's smiths welcome the salvaged Copper Lightning Rod.",
        ending: { type: "true", title: "Tamer of the Sparking Spire", xp: 365, gold: 350, trophy: "Copper Lightning Rod" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. VALLEY OF BLACK TEARS (6 PAGES • LV 10)
  // ==========================================================
  bk_b11_p2_10_black_tears: {
    id: "bk_b11_p2_10_black_tears",
    title: "Valley of Black Tears",
    subtitle: "Trail of Shadows & Lurinax, Master of Visions",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Haunted Seer (Rusty Flagon Tavern)",
    summary: "Brave the dead wood where even the stones weep, survive the gibbering mouthers and the painted Ocular Sigil, and defeat the wicked oracular spirit naga Lurinax, Master of Visions!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Trail of Shadows",
        title: "Weeping Stones",
        safeRetreat: true,
        text: "Through a dead forest whose shadows dredge up bitter memories, black droplets weep down canyon walls toward the bone-strewn lair of evil oracle Lurinax—who divined the season the world will end!",
        enemy: { name: "Eyes of Lurinax (Gibbering Mouthers)", desc: "Maddening multi-eyed horrors babbling forbidden prophecies.", hp: 82, ac: 16, atk: 11, dmg: 11, xp: 255, gold: 120, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Step onto the painted Ocular Sigil to confront Lurinax himself!", to: 2 }
        ]
      },
      2: {
        zone: "Meditation Mound of Bones",
        title: "Lurinax, Master of Visions",
        text: "Coiled atop splintered bones beside arcane tomes rises a colossal spectral serpent with a bearded old man's head and shadowy arms—the wicked spirit naga Lurinax! The floor's glowing Ocular Sigil flares with impending doom!",
        enemy: { name: "Lurinax, Oracular Spirit Naga", desc: "Centuries-old serpent oracle guarding end-of-days prophecies.", hp: 104, ac: 17, atk: 12, dmg: 13, xp: 380, gold: 265, items: ["bq_lurinax_ocular_charm"] },
        choices: [
          { t: "Scatter Lurinax's dark ritual mortar and free the trapped souls of his victims!", to: 3 }
        ]
      },
      3: {
        zone: "Quiet Valley",
        title: "The Stones Stop Weeping",
        text: "As Lurinax falls, the maddening winds die down and sunlit mist replaces the suffocating gloom.",
        choices: [
          { t: "Recover the fallen victims' heirlooms and depart the valley.", to: 4 }
        ]
      },
      4: {
        zone: "Oakhaven Guildhall",
        title: "Dark Prophecy Contained",
        text: "Wise scholars reward you generously for keeping Lurinax's doom-lore out of cultist hands.",
        choices: [
          { t: "Return to town.", to: 5 }
        ]
      },
      5: {
        zone: "Rusty Flagon Tavern",
        title: "Clear Mind",
        text: "Your Ocular Prism gleams quietly—free of maddening whispers.",
        choices: [
          { t: "Complete the adventure.", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Vanquisher of Lurinax",
        text: "The Valley of Black Tears rests silent and Lurinax's dark visions are ended.",
        ending: { type: "true", title: "Silencer of Black Tears", xp: 420, gold: 410, trophy: "Lurinax's Calendar Astrolabe" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 12. A SHROUD FOR AGANATHA (12 PAGES • LV 11)
  // (Enriched Pass 1)
  // ==========================================================
  bk_b11_p2_11_aganatha: {
    id: "bk_b11_p2_11_aganatha",
    title: "A Shroud for Aganatha",
    subtitle: "The Cursed Reliquary & Restless Shadow-Queen",
    difficulty: "Deadly",
    recommendedLevel: 11,
    autoDiscover: false,
    discoverySource: "Weeping Funerary Priest (Rusty Flagon Tavern)",
    summary: "Enter a frost-rimmed obsidian reliquary high in the northern pass where the unburied spirit of ancient shadow-queen Aganatha raises ghostly legions—rescue Sister Lenore, quiet the sorrowful rime-chimes, and drape the consecrated shroud to lay the queen to final rest!",
    totalPages: 12,
    pages: {
      1: {
        zone: "Obsidian Reliquary Gate • Moonlit Snow",
        title: "The Unburied Queen's Threshold",
        safeRetreat: true,
        text: [
          "Hoarfrost clings to the basalt lion-gates guarding Aganatha's high reliquary as Brother Corvus, a shivering Dawn-priest from Oakhaven's temple, unclasps a cedar reliquary box. Inside rests a folded length of silver-threaded funeral linen, faintly warm to the touch beneath the biting mountain wind.",
          "<em>'When tomb-robbers broke her seal three nights ago, Queen Aganatha awoke thinking her child was stolen again,'</em> Corvus whispers, pressing the blessed linen against his chest. <em>'My acolyte Lenore ran inside to ring the bells of peace—and never returned. Lay the shroud gently, if you can, and bring Lenore home.'</em>"
        ],
        choices: [
          { t: "Read the weathered dawn-wards and frost-seals carved around the obsidian arch.", badge: "Arcana / Spirit DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 2, fail: 2, passMsg: "You trace the ancient royal oath—Aganatha's crown binds her only so long as the reliquary chimes ring out of tune!", failMsg: "Rime blurs the elder script, though the cold draft draws you toward the colonnade." }, onPass: { cw: "SEAL_READ", xp: 45 } },
          { t: "Pick your footing silently along the drifted snowbank beside the outer columns.", badge: "Stealth / Survival DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 3, fail: 2, passMsg: "You slip unseen past the patrolling spectral knights straight into the frozen ossuary alcove!", failMsg: "Frozen gravel crunches under your heel—the phantom honor guard pivots in unison!" }, onPass: { cw: "GUARD_FLANKED", xp: 45 } },
          { t: "Step beneath the basalt arch into the Court of the Unburied.", to: 2 }
        ]
      },
      2: {
        zone: "Obsidian Reliquary • Outer Colonnade",
        title: "Court of the Unburied",
        text: "Silver cobwebs drape frozen marble columns where Aganatha's spectral honor guard patrols in silent lockstep, their frost-rimmed halberds raised in eternal vigil!",
        enemy: { name: "Aganatha's Spectral Honor Guard", desc: "Frost-wreathed phantom knights defending their restless queen.", hp: 88, ac: 17, atk: 11, dmg: 12, undead: true, xp: 295, gold: 145, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Follow the faint lantern glow toward the Frozen Ossuary Alcove.", to: 3 }
        ]
      },
      3: {
        zone: "Frozen Ossuary Alcove",
        title: "Sister Lenore Behind Frost-Bars",
        text: [
          "Thick icicles bar an ironwork ossuary grate where young acolyte Sister Lenore huddles beside a dying bronze censer, clutching a bruised wrist and an intact flask of consecrated myrrh-oil.",
          "<em>'Thank the Dawn!'</em> Lenore gasps through chattering teeth. <em>'Her sorrow isn't wrath—it's grief! If you quiet the cracked silver rime-chimes and speak her daughter Elara's name at her cenotaph, the queen will hear reason beneath the shadow!'</em>"
        ],
        choices: [
          { t: "Melt the frost-welded lock cleanly with a narrow Firebolt.", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 4, onChoose: { cw: ["LENORE_SAVED", "MYRRH_OIL"], healHp: 14, xp: 45, msg: "Your Firebolt melts the ice lock without waking the crypt—Lenore steps free and shares consecrated Myrrh-Oil (+14 HP)!" } },
          { t: "Slip slender picks into the frost-caked padlock before turning the grate.", badge: "Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 4, fail: 4, failDmg: 8, passMsg: "Click! Lenore slips free and presses her blessed Myrrh-Oil into your palm (+14 HP, LENORE_SAVED)!", failMsg: "Numbed fingers snap the pick with a frost-sting (-8 HP), though Lenore squeezes past as the bar bends." }, onPass: { cw: ["LENORE_SAVED", "MYRRH_OIL"], healHp: 14, xp: 45 } },
          { t: "Wrench the frozen iron gate apart by sheer shoulder strength.", badge: "Might / Athletics DC 15", check: { stat: "might", skill: "Athletics", dc: 15, pass: 4, fail: 4, failDmg: 8, passMsg: "With a sharp crack of splintered ice, the gate swings wide—Lenore hands you her Myrrh-Oil (+14 HP)!", failMsg: "The frozen iron bites deep into your gauntlets (-8 HP) before finally tearing loose." }, onPass: { cw: ["LENORE_SAVED", "MYRRH_OIL"], healHp: 14, xp: 45 } }
        ]
      },
      4: {
        zone: "Gallery of Rime-Chimes",
        title: "Sorrow in Silver Resonance",
        text: "Rows of silver funerary chimes hang from the vaulted ribs above a black mirror pool, shivering without wind. Each discordant note echoes down into the throne-crypt below, feeding the shadow-frost coiled around Queen Aganatha's crown.",
        choices: [
          { t: "Step silently along the gallery catwalk and wrap heavy linen around the three cracked chimes.", badge: "Stealth / Detect Traps DC 15", check: { stat: "agility", skill: "Detect Traps", dc: 15, pass: 5, fail: 5, passMsg: "The discordant wail ceases at once—distant frost recedes along the crypt walls (CHIMES_QUIETED)!", failMsg: "One bell rings sharply before you muffle it, sending echoes down the stairs." }, onPass: { cw: "CHIMES_QUIETED", xp: 45 } },
          { t: "Re-tune the intact chimes using temple harmonic wards.", badge: "Arcana / Spirit DC 15", check: { stat: "spirit", skill: "Arcana", dc: 15, pass: 5, fail: 5, passMsg: "Clear, gentle Dawn-chords ring through the stone, softening Aganatha's grief (CHIMES_QUIETED)!", failMsg: "The heavy frost dampens the harmony, leaving the shadows restless." }, onPass: { cw: "CHIMES_QUIETED", xp: 40 } },
          { t: "Bypass the bell gallery toward the Sealed Queen's Coffer.", to: 5 }
        ]
      },
      5: {
        zone: "Sunken Marble Alcove",
        title: "The Queen's Dowry Coffer",
        text: "Beside a dry basin stands an obsidian chest inlaid with pearl lotus petals—untouched by the recent tomb-robbers, yet rimmed with a hairline silver needle trap along its clasp.",
        choices: [
          { t: "Disarm the needle trap and lift the pearl-inlaid clasp cleanly.", badge: "Detect Traps / Lockpicking DC 16", check: { stat: "agility", skill: "Lockpicking", dc: 16, pass: 6, fail: 6, failDmg: 9, passMsg: "You recover 95 GP in ancient mint-coins and fine funerary treasure without disturbing the royal dust!", failMsg: "A pale chill needle pricks your wrist (-9 HP) as the lid springs shut." }, onPass: { cw: "COFFER_LOOTED", gold: 95, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), xp: 35 } },
          { t: "Leave the royal dowry undisturbed and proceed to the Cenotaph.", to: 6 }
        ]
      },
      6: {
        zone: "Cenotaph of Princess Elara",
        title: "The Royal Chronicler's Shade",
        text: [
          "At the heart of the inner corridor stands a small white-marble cenotaph carved with a sleeping child holding a lily. Beside it kneels a translucent scribe-shade in frost-stiffened robes, furiously inscribing the same forgotten lines onto blank stone.",
          "<em>'Speak slowly,'</em> the chronicler's hollow voice whispers. <em>'Who remembers why Aganatha waited at the gate?'</em>"
        ],
        choices: [
          { t: "Speak gently to the shade and promise that Elara's name will be honored in Oakhaven's temple.", badge: "Persuasion / Spirit DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 7, fail: 7, passMsg: "Tears of silver dust fall onto the marble; the scribe teaches you the Queen's true Lullaby-Vow (VOW_SPOKEN, +45 XP)!", failMsg: "The chronicler fades silently, leaving only the cold scent of winter lilies." }, onPass: { cw: "VOW_SPOKEN", xp: 45 } },
          { t: "Cast Turn Undead softly to grant the trapped chronicler quiet release.", reqAbility: "Turn Undead", badge: "Turn Undead", to: 7, onChoose: { cw: "VOW_SPOKEN", xp: 45, msg: "Warm Dawn-light releases the loyal chronicler, leaving Elara's carved silver vow glowing on the plinth (VOW_SPOKEN)!" } },
          { t: "Bow briefly and continue down the steps toward the Braziers of Mourning.", to: 7 }
        ]
      },
      7: {
        zone: "Hall of Extinguished Braziers",
        title: "Braziers of Mourning",
        text: "Two tall iron tripods flank the bronze doors to Aganatha's throne-crypt, choked with black soot and frozen tallow. Beneath them, carved reliefs show mourners carrying warm amber torches into winter twilight.",
        choices: [
          { t: "Ignite both mourning braziers using consecrated Myrrh-Oil and steady spark!", ifCw: "MYRRH_OIL", badge: "Myrrh-Oil Sabotage", to: 8, onChoose: { cw: "BRAZIERS_LIT", xp: 45, msg: "Golden myrrh-flame sweeps through the dark doorway, thinning the Queen's freezing shadow-shroud (BRAZIERS_LIT, +45 XP)!" } },
          { t: "Kindle the frozen tallow cleanly with Firebolt!", reqSpell: "Firebolt", mp: 2, badge: "Firebolt (2 MP)", to: 8, onChoose: { cw: "BRAZIERS_LIT", xp: 40, msg: "Blazing fire surges from both iron tripods, melting the shadow-frost along the crypt arch (BRAZIERS_LIT)!" } },
          { t: "Scrape away the rime and coax dry tinder into flame.", badge: "Survival / Herbalism DC 15", check: { stat: "spirit", skill: "Survival", dc: 15, pass: 8, fail: 8, passMsg: "Bright amber flame catches and drives back the biting gloom (BRAZIERS_LIT)!", failMsg: "The damp tallow sputters out in thin smoke." }, onPass: { cw: "BRAZIERS_LIT", xp: 35 } }
        ]
      },
      8: {
        zone: "Throne-Crypt Doors",
        title: "The Crown's Lament",
        text: [
          "Beyond the tall bronze leaves, centuries of winter sorrow press against the metal like a restless tide. Within waits Queen Aganatha—still believing no dawn will ever come again.",
          "With Corvus's silver funeral shroud held ready, you steady your breath and push open the final doors."
        ],
        choices: [
          { t: "Call Elara's name softly across the threshold as you enter.", ifCw: "VOW_SPOKEN", badge: "Vow Spoken", to: 9, onChoose: { mp: 5, msg: "A shudder of recognition runs through the shadow-frost, steadying your spirit (+5 MP)!" } },
          { t: "Step across the threshold into Aganatha's Throne-Crypt!", to: 9 }
        ]
      },
      9: {
        zone: "Throne-Crypt of Aganatha",
        title: "The Restless Shadow-Queen",
        text: "Crowned in swirling shadow-frost, the towering phantom Queen Aganatha shrieks in centuries-old sorrow as necrotic lightning arcs across the crypt!",
        enemy: { name: "Queen Aganatha, Shadow-Wraith", desc: "Mighty undead sovereign trapped between life and rest.", hp: 112, ac: 18, atk: 12, dmg: 14, undead: true, xp: 420, gold: 295, items: ["bq_aganatha_shroud"], weakCw: ["GUARD_FLANKED", "CHIMES_QUIETED", "VOW_SPOKEN", "BRAZIERS_LIT"] },
        choices: [
          { t: "Drape the consecrated silver shroud gently over her sarcophagus to grant her eternal peace!", to: 10 }
        ]
      },
      10: {
        zone: "Peaceful Reliquary",
        title: "A Crown Laid Down",
        text: [
          "The shadow-frost melts into gentle silver dew across the marble floor as Queen Aganatha sinks slowly to one knee beside her sarcophagus. For one quiet heartbeat her spectral crown lifts—and in the clearing mist, her dark eyes reflect only warm, grateful calm.",
          "<em>'Remember my child in the light,'</em> she murmurs softly before dissolving into drifting golden motes."
        ],
        onEnter: { healHp: 20, msg: "Aganatha's peaceful departure restores your spirit (+20 HP)!" },
        choices: [
          { t: "Speak a final Dawn-prayer for Aganatha and Elara before leaving.", badge: "Spirit / Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 11, fail: 11, passMsg: "A lingering breeze of silver light fills your focus (+6 MP, +45 XP)!", failMsg: "The tomb settles into warm, unbroken silence." }, onPass: { mp: 6, xp: 45 } },
          { t: "Gather Corvus's reliquary box and return down the mountain to the temple.", to: 11 }
        ]
      },
      11: {
        zone: "Temple of the Dawn • Oakhaven",
        title: "Rite Fulfilled",
        text: "Beneath Oakhaven's stained-glass rose window, Brother Corvus clasps his hands as the temple bells toll a gentle evening requiem—free at last of the mountain's haunting lament.",
        choices: [
          { t: "Present Sister Lenore safely alongside the news of Aganatha's peace!", ifCw: "LENORE_SAVED", badge: "Lenore Saved • Spirit / Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 12, fail: 12, passMsg: "Tears of relief fill Brother Corvus's eyes—the clergy bestows an extra 90 GP gratitude purse!", failMsg: "Lenore hugs the elder priest warmly as the temple pays your full consecrated bounty." }, onPass: { gold: 90, xp: 45 } },
          { t: "Accept the temple's consecrated gold and return to Oakhaven Square.", to: 12 }
        ]
      },
      12: {
        zone: "Epilogue",
        title: "Rest-Bringer for Aganatha",
        text: "Queen Aganatha sleeps in unbroken peace beside the memory of her daughter, Sister Lenore walks safely among the Dawn-clergy, and the northern reliquary troubles the living no more.",
        ending: { type: "true", title: "Bearer of Aganatha's Shroud", xp: 465, gold: 450, trophy: "Silver Funerary Diadem" },
        choices: []
      }
    }
  }
});
