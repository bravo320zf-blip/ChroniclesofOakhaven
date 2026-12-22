/* ============================================================
   BOOK QUESTS — BATCH 008 (12 Quests)
   Sources:
   - Midgard Sagas (All 6 Adventures — Complete!)
   - Prepared! A Dozen Adventures (Adventures 2–7 of 12)
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. MURDER ON THE CROSSROADS (10 PAGES • LV 3)
  // ==========================================================
  bk_b8_ms_1_crossroads: {
    id: "bk_b8_ms_1_crossroads",
    title: "Murder on the Crossroads",
    subtitle: "House Legora Deep-Winter Whodunit",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Sled Driver Vern & Crossroads Captains (Rusty Flagon Tavern)",
    summary: "Ride through Deep Winter snows to House Legora after General Vartan Legora is murdered on the eve of naming his successor—question Captains Rakel, Blademark, Hakar, and Lucia to unmask the traitor!",
    totalPages: 10,
    pages: {
      1: {
        zone: "House Legora • Snowbound Gatehouse",
        title: "A General Slain in Winter",
        safeRetreat: true,
        text: "Bitter pine-scented wind whips across the walled courtyard of House Legora as Sled Driver Vern reins his steaming horses beneath the lantern-lit gatehouse. \"Not a soul left the manor after dusk,\" Vern mutters, stamping frost from his boots. \"Old General Vartan Legora lies dead in his study, and his four captains are half a breath from drawing steel on each other.\" Captain Rakel meets you at the threshold, face drawn tight: \"You arrived after the blade fell. That makes you the only soul inside these walls without a motive—please, find who betrayed our General before the Company tears itself apart.\"",
        choices: [
          { t: "Check the fresh sled tracks and bootprints circling the stableyard fence before entering.", badge: "Perception / Survival DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 2, passMsg: "Sharp eyes! One narrow boot-trail slips from the study window straight toward the servants' gallery and saddle-rack—you mark the secret flank!", failMsg: "Drifting powder has erased most of the tracks beneath the lantern glare." }, onPass: { cw: "PASSAGE_FOUND", xp: 15 } },
          { t: "Step straight inside with Captain Rakel to inspect the locked study.", to: 2 }
        ]
      },
      2: {
        zone: "House Legora • General's Study",
        title: "Cold Hearth & Missing Seal",
        text: "A single iron brazier glows beside General Vartan Legora's oak desk. The iron bolt on the study door lies unbroken, yet the hearth grate smells faintly of sweet, unfamiliar incense. Witnesses murmur outside of Captain Hakar's curved Southlands dagger, Captain Blademark's alchemical powder-tin, and Captain Lucia's mysteriously missing Crossroads Company amulet. \"Read the ashes before the draft steals the truth,\" Rakel whispers from the doorway.",
        choices: [
          { t: "Sift the fireplace ashes and inspect the fatal wound for poison residue and melted metal.", badge: "Perception / Arcana DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 3, fail: 3, passMsg: "Bingo! Traces of Southlands sleep-powder cling to the rim of the General's goblet—and a scorched silver clasp from the missing Company amulet glints beneath the coals!", failMsg: "The chimney draft scatters the fine ash; you will need stronger evidence from the captains' quarters." }, onPass: { cw: "LEGORA_CLUE", xp: 20 } },
          { t: "Question Captain Hakar calmly about the missing Southlands dagger he claims was stolen.", badge: "Persuasion / Spirit DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 3, fail: 3, passMsg: "Hakar meets your eye without flinching: \"I lent my whetstone to the stablehand at vespers—the rack stood empty when I returned.\" His alibi checks out, narrowing the circle of guilt!", failMsg: "Hakar bristles defensively and refuses to speculate on his rival captains." }, onPass: { cw: "HAKAR_CLEARED", xp: 15 } },
          { t: "Slip quietly down the east servants' gallery to inspect the officers' baggage.", to: 3 }
        ]
      },
      3: {
        zone: "House Legora • East Servants' Gallery",
        title: "Powder & Whispered Ledgers",
        text: "Floorboards creak above the manor kitchens as shadows stretch along the linen-hung corridor. Beside a half-open wardrobe belonging to the conspirator's courier, a stained glass vial sits next to a leather satchel tied with fresh Crossroads wax.",
        choices: [
          { t: "Slip past the patrolling mercenary sentry to study the satchel without raising an alarm.", badge: "Agility / Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 4, fail: 4, passMsg: "Silent as falling snow, you learn the traitors' password and position in the Great Hall—they will never see your counter-strike coming!", failMsg: "A loose board groans underfoot, putting the hired sellswords on edge." }, onPass: { cw: "TRAITORS_FLANKED", xp: 20 } },
          { t: "Pick the small brass clasp on the wax-sealed satchel to recover the sleep-powder ledger.", badge: "Lockpicking / Detect Traps DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 4, fail: 4, failDmg: 4, passMsg: "Click! Inside rests a bribed pay-slip, the half-empty sleep-powder vial, and 20 GP in silver coin!", failMsg: "A hidden pin pricks your thumb (-4 HP), though you still pry the ledger free!" }, onPass: { cw: "POWDER_FOUND", gold: 20, xp: 20 } },
          { t: "Head down toward the vaulted wine-cellar where hushed voices echo.", to: 4 }
        ]
      },
      4: {
        zone: "House Legora • Vaulted Wine-Cellar",
        title: "The Bribe Chest",
        text: "Frost coats the iron grate above oak cider casks. Tucked behind a crate of spiced mead rests a padlocked pay-chest stamped with the traitorous officer's private seal—clearly the silver meant to buy silence after dinner.",
        choices: [
          { t: "Crack the padlock and seize the traitors' bribe silver and field tonic.", badge: "Lockpicking DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 5, fail: 5, passMsg: "The tumbler pops cleanly! You pocket 30 GP and an unstoppered vial of warmth (+6 HP).", failMsg: "The rusty lock refuses to budge and time runs short—dinner bells chime overhead!" }, onPass: { gold: 30, hp: 6, xp: 15 } },
          { t: "Ascend the cellar stairs straight into the Great Hall before the conspirators scatter.", to: 5 }
        ]
      },
      5: {
        zone: "House Legora • Great Hall",
        title: "Blades Drawn at Dinner",
        text: "Long pine tables groan beneath untouched winter stews as Captains Rakel, al-Atam, Blademark, Hakar, and Lucia glare across the firelight. \"Enough whispers!\" you call out, laying the truth bare beside the hearth. A chair crashes backward—bribed Crossroads mercenaries throw off their wool cloaks, steel flashing to silence every witness in the manor!",
        enemy: { name: "Traitors of the Crossroads Company", desc: "Bribed veteran sellswords trying to cover up General Legora's murder.", hp: 32, ac: 12, atk: 5, dmg: 6, abilities: ["cleave", "shield_wall"], resist: ["cold"], vuln: ["fire", "psychic"], xp: 85, gold: 45, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), flee: 1, weakCw: ["LEGORA_CLUE", "TRAITORS_FLANKED"] },
        choices: [
          { t: "Vault the overturned table and pursue the mastermind fleeing into the snowbound cloister!", to: 6 }
        ]
      },
      6: {
        zone: "House Legora • Snowy Cloister",
        title: "Flight Through the Drift",
        text: "Lanterns swing wildly as sleet slashes across the covered walkway. Ahead, boots crunch desperately toward a saddled warhorse waiting in the stableyard—the conspirator aims to vanish into the blizzard with the forged inheritance charter!",
        choices: [
          { t: "Take the hidden fence-line shortcut you spotted on arrival to cut off the horse!", reqCw: "PASSAGE_FOUND", to: 7 },
          { t: "Blast the ice-slicked horse trough with Firebolt, sending blinding steam straight into the traitor's path!", reqSpell: "Firebolt", to: 7 },
          { t: "Vault the snowdrift in a flat sprint to tackle the conspirator at the stable gate!", badge: "Might / Athletics DC 12", check: { stat: "might", skill: "Athletics", dc: 12, pass: 7, fail: 7, failDmg: 5, passMsg: "You slam through the drift and trap the conspirator inside the yard with nowhere left to ride!", failMsg: "You slip on black ice beneath the arch (-5 HP), yet still arrive before the horse clears the gate!" }, onPass: { cw: "CONSPIRATOR_CORNERED", xp: 15 } }
        ]
      },
      7: {
        zone: "Manor Stableyard",
        title: "Justice for General Legora",
        text: "Snowflakes hiss against bare steel as the traitorous officer backs against the stable door, clutching the forged inheritance charter in one gloved hand and the poisoned Southlands dagger in the other. \"Vartan was too old to hold the Crossroads!\" the conspirator snarls, eyes wild. \"One stroke and the Company belonged to me—just as your silence buys your grave!\"",
        enemy: { name: "The Crossroads Conspirator", desc: "Ruthless officer who murdered General Legora for command.", isBoss: true, hp: 38, ac: 13, atk: 6, dmg: 6, abilities: ["poison_spit", "cleave", "summon_minion"], resist: ["poison", "cold"], vuln: ["radiant", "fire"], xp: 110, gold: 75, items: ["bq_legora_company_amulet"], weakCw: ["LEGORA_CLUE", "POWDER_FOUND", "CONSPIRATOR_CORNERED"] },
        choices: [
          { t: "Disarm the shattered conspirator and drag them before the loyal captains!", to: 8 }
        ]
      },
      8: {
        zone: "House Legora • Great Hall",
        title: "Honor Preserved",
        text: "By dawn the storm breaks into crisp blue stillness. Captains Rakel, al-Atam, and the cleared officers salute your keen eye and steel as the traitor is bound in iron chains. \"General Legora asked for iron and truth at the Crossroads,\" Rakel says solemnly, pressing a small pouch of silver and a mug of spiced cider into your hands. \"You brought us both.\"",
        onEnter: { hp: 6, gold: 20, msg: "Warmed by spiced cider (+6 HP) and awarded 20 GP loyalist retainer!" },
        choices: [
          { t: "Board Vern's sled for the snowy descent through the pine woods.", to: 9 }
        ]
      },
      9: {
        zone: "Pine-Wood Winter Road",
        title: "A Company Reunited",
        text: "Jingle-bells ring softly through frosted evergreens as Vern cracks his reins toward Oakhaven. \"Word's already flying ahead by courier pigeon,\" the old driver grins over his shoulder. \"Without civil war splitting the Crossroads Company, those mountain passes stay open for honest folk all winter.\"",
        choices: [
          { t: "Ride through Oakhaven's gates and report to the Guildhall.", to: 10 }
        ]
      },
      10: {
        zone: "Oakhaven Guildhall • Epilogue",
        title: "Avenger of House Legora",
        text: "At the Guildhall hearth, heralds pin General Vartan Legora's brass signet beside your name in the ledger. Travelers from every frontier road raise a horn to the keen-eyed sleuth who unmasked a winter murder and kept the Crossroads Company whole.",
        ending: { type: "true", title: "Detective of the Crossroads", xp: 155, gold: 150, trophy: "General Legora's Signet" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. MADMAN AT THE BRIDGE (10 PAGES • LV 4)
  // ==========================================================
  bk_b8_ms_2_bridge: {
    id: "bk_b8_ms_2_bridge",
    title: "Madman at the Bridge",
    subtitle: "The Puffing Bridge & Exploding Boiler",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Harbor Watch Alarm (Town Square)",
    summary: "Race into the steaming Engine House of the great Puffing Bridge before mad gnome saboteur Urgenef, his dire badgers, and hired ogres blow the over-pressurized boiler and split the city in half!",
    totalPages: 10,
    pages: {
      1: {
        zone: "The Puffing Bridge • Harbor Alarm",
        title: "Stuck Open at Dawn",
        safeRetreat: true,
        text: "Screaming iron splits the river mist as the monumental Puffing Bridge jams halfway skyward! Harbor bells clang frantically while Chief Engineer Bramble sprints down the cobbles, soot smudged across his goggles. \"It's Urgenef!\" he gasps, waving a crumpled safety chart. \"The madman wedged the counterweight, locked himself inside the Engine House, and stoked the great boiler past red-line! If that drum bursts, half the riverfront flies into the bay!\"",
        choices: [
          { t: "Scan the soot-stained masonry beneath the pier for a river-level maintenance grate.", badge: "Perception / Survival DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 2, fail: 2, passMsg: "There! A grease-smeared service hatch climbs straight up behind the ogres' catwalk—you can strike their flank!", failMsg: "Swirling river fog blinds the lower arches; you'll have to push through the main door." }, onPass: { cw: "CATWALK_BYPASS", xp: 15 } },
          { t: "Burst straight through the shuddering iron doors of the Engine House!", to: 2 }
        ]
      },
      2: {
        zone: "Engine House • Iron Catwalk",
        title: "Haltopar's Blockade",
        text: "Rivets pop like crossbow bolts inside the deafening turbine hall. Above the churning piston-pits, towering ogre bruiser Haltopar slams a rusted wrench into his palm alongside his hired river-brutes. \"Little gnome pays double for quiet!\" Haltopar bellows over the roaring furnace. \"Nobody touches the shiny boom-kettle!\"",
        enemy: { name: "Haltopar & Bridge Ogres", desc: "Hired muscle paid to keep guards out of the Engine House.", hp: 40, ac: 13, atk: 6, dmg: 7, abilities: ["seismic_slam", "cleave"], resist: ["bludgeoning", "cold"], vuln: ["fire", "psychic"], xp: 105, gold: 55, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["CATWALK_BYPASS"] },
        choices: [
          { t: "Climb the trembling brass ladder into the screeching gear-gallery!", to: 3 }
        ]
      },
      3: {
        zone: "Engine House • Gear-Gallery",
        title: "The Runaway Governor",
        text: "Spinning brass flywheels shower orange sparks through white clouds of steam. A massive pressure-gauge shudders violently past the crimson notch, its glass face webbed with hairline cracks. \"Listen to the pitch of the manifold,\" Bramble's chart notes in the margin, \"bleed the wrong pipe and the floor turns to shrapnel.\"",
        choices: [
          { t: "Read the spinning pressure manifold and mark the safe relief pipe.", badge: "Arcana / Lockpicking DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 4, fail: 4, passMsg: "You spot the cross-threaded bypass valve immediately—memorizing its exact turn pattern gives you a huge edge below!", failMsg: "The needle whips too fast to read cleanly through the scalding mist." }, onPass: { cw: "PRESSURE_READ", xp: 25 } },
          { t: "Squeeze past the piston arms into the sub-deck valve room.", to: 4 }
        ]
      },
      4: {
        zone: "Engine House • Sub-Deck Valve Room",
        title: "Oil Cans & Bribe-Coin",
        text: "Tucked beneath the thumping copper steam-main sits a slick pile of volatile blasting oil cans strapped to an iron pay-chest—clearly Urgenef's emergency rigging in case the boiler failed to burst on its own.",
        choices: [
          { t: "Defuse the ignition strip, shove the oil safely into the sump, and crack the pay-chest.", badge: "Detect Traps / Lockpicking DC 12", check: { stat: "agility", skill: "Detect Traps", dc: 12, pass: 5, fail: 5, failDmg: 5, passMsg: "Clean work! The rigged oil drops harmlessly into the cold river sump, and you pocket 35 GP in stamped bridge silver!", failMsg: "A hot steam hiss scorches your cuff (-5 HP), though you still kick the oil cans clear!" }, onPass: { cw: "OIL_PURGED", gold: 35, xp: 20 } },
          { t: "Duck beneath the roaring pipes and climb toward the boiler gantry.", to: 5 }
        ]
      },
      5: {
        zone: "Engine House • Upper Boiler Gantry",
        title: "Badgers in the Steam",
        text: "Through drifting plumes below, you spot wild-eyed gnome saboteur Urgenef cackling beside the jammed firebox door while armored Dire Badgers pace eagerly around the iron bolts, claws clicking against the rivets.",
        choices: [
          { t: "Trigger a quick puff from the marked relief pipe to blind Urgenef's badgers in mist!", reqCw: "PRESSURE_READ", to: 6 },
          { t: "Edge silently along the dark soot-beam to drop straight behind the mad gnome!", badge: "Agility / Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 6, fail: 6, passMsg: "You slip right past the badgers' noses—catching Urgenef and his beasts completely off-guard!", failMsg: "A loose coal nugget clatters onto the grate, alerting the snarling badgers below." }, onPass: { cw: "BADGERS_FLANKED", xp: 20 } },
          { t: "Drop straight down onto the Boiler Floor with weapon drawn!", to: 6 }
        ]
      },
      6: {
        zone: "Engine House • Boiler Floor",
        title: "Urgenef & The Dire Badgers",
        text: "Scalding vapor blinds the engine room as the great iron boiler swells with a deep metallic groan. \"Higher! Louder! Split the river wide!\" mad gnome saboteur Urgenef shrieks, waving a glowing wrench above the jammed firebox door as his armored Dire Badgers surge forward in a wall of snarling claws and steel plate!",
        enemy: { name: "Urgenef & Dire Badgers", desc: "Crazed gnome saboteur and fierce burrowing beasts.", isBoss: true, hp: 46, ac: 14, atk: 7, dmg: 7, abilities: ["breath", "seismic_slam", "summon_minion"], resist: ["fire", "poison"], vuln: ["cold", "lightning"], xp: 145, gold: 95, items: ["bq_puffing_bridge_wrench"], weakCw: ["PRESSURE_READ", "OIL_PURGED", "BADGERS_FLANKED"] },
        choices: [
          { t: "Leap past the coughing gnome to halt the runaway boiler before it ruptures!", to: 7 }
        ]
      },
      7: {
        zone: "Boiler Floor • Red-Hot Firebox",
        title: "Seconds to Spare",
        text: "Every bolt on the main cylinder glows dull cherry-red as the gauge needle vibrates hard against the pin. You have one heartbeat to bleed the fury out of the Puffing Bridge!",
        choices: [
          { t: "Use your clear read on the manifold to spin the exact relief wheel cleanly!", reqCw: "PRESSURE_READ", to: 8 },
          { t: "Blast the cherry-red cylinder with Frost Nova to quench the runaway steam instantaneously!", reqSpell: "Frost Nova", to: 8 },
          { t: "Use clockwork tools to bleed the steam valve cleanly before it blows!", badge: "Lockpicking / Arcana DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 8, fail: 8, failDmg: 7, passMsg: "HSSSS! Pressure drops safely—the Puffing Bridge lowers intact!", failMsg: "Scalding steam burns your arms (-7 HP) as you force the emergency lever!" } },
          { t: "Wrench open the jammed firebox and douse the coals by brute force!", badge: "Might DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 8, fail: 8, failDmg: 7, passMsg: "You smash the firebox clear and vent the pressure just in time!", failMsg: "Popping rivets bruise your shoulder (-7 HP), yet the boiler cools!" } }
        ]
      },
      8: {
        zone: "Engine House • Quiet Steam",
        title: "Disaster Averted",
        text: "With a majestic, shuddering sigh, the towering Puffing Bridge lowers smoothly back onto its river piers! As gentle mist settles over the cold brass, you recover Urgenef's stashed bribe-sack—a gleaming share of silver coins and three sparkling garnets—just as clockwork watchmen burst through the doors to clap the cackling saboteur in irons.",
        onEnter: { gold: 95, msg: "Claimed 95 GP share from Urgenef's bribe-sack and garnets!" },
        choices: [
          { t: "Hand the bound saboteur over to the bridge wardens and step into the sunlight.", to: 9 }
        ]
      },
      9: {
        zone: "Riverbank Plaza",
        title: "Traffic Resumes",
        text: "Grain carts, dockworkers, and cheering townsfolk surge across the reconnected span without a single life lost. Chief Engineer Bramble pumps your soot-blackened hand: \"Finest emergency bleed I've seen in thirty years of steam! You saved two districts and a masterwork bridge in one morning!\"",
        choices: [
          { t: "Return to Oakhaven with the engineers' honor and bounty.", to: 10 }
        ]
      },
      10: {
        zone: "Oakhaven Forge • Epilogue",
        title: "Savior of the Puffing Bridge",
        text: "Your newly won Clockwork Engineer's Spanner gleams warmly in the Oakhaven forge-light beside the gleaming Brass Pressure-Gauge Medal. Whenever steam-carts rattle across the river, dockside balladeers still sing of the hero who stared down a red-hot boiler and laughed.",
        ending: { type: "true", title: "Hero of the Puffing Bridge", xp: 195, gold: 185, trophy: "Brass Pressure-Gauge Medal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. THE MHALMET HEIST (10 PAGES • LV 5)
  // ==========================================================
  bk_b8_ms_3_mhalmet: {
    id: "bk_b8_ms_3_mhalmet",
    title: "The Mhalmet Heist",
    subtitle: "Four-Day Casino Vault Job & Black Table",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Underground Fixer (Rusty Flagon Tavern)",
    summary: "You have just four days to scout Nadi's heavily fortified Mhalmet casino, recruit an insider, crack the vault, and vanish with the syndicate's cash before the Black Table's enforcers and six clockwork myrmidons arrive at midnight!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Mhalmet • High-Stakes Casino",
        title: "Casing the Floor",
        safeRetreat: true,
        text: "Gilded roulette wheels spin beneath armed balconies at Nadi's notorious casino while cigar smoke curls past bronze chandeliers. Underground Fixer Vesk leans over the velvet rail, tapping a gleaming chip against his knuckles: \"Four days to lift the syndicate's tribute before the Black Table rolls up at midnight with six clockwork myrmidons. Walk in loud and we're river-bait—play it smart and you'll own the coast.\"",
        choices: [
          { t: "Recruit a disgruntled pit-dealer to obtain the vault shift schedule.", badge: "Persuasion / Stealth DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 2, fail: 2, passMsg: "The dealer grins coldly, slips you the vault code, and promises to leave two floor bells unlatched!", failMsg: "The dealer shakes his head nervously—you rely on your own sharp eyes to memorize the guard rotations." }, onPass: { cw: "INSIDER_HELP", xp: 20 } },
          { t: "Slip straight up toward the chandelier catwalks above the counting room.", to: 2 }
        ]
      },
      2: {
        zone: "Mhalmet • Chandelier Catwalks",
        title: "Copper Wires & Blind Spots",
        text: "High above the clamor of dice and laughter, narrow oak planks groan above the casino vault corridor. Fine brass alarm-wires gleam faintly beneath dust beside the hanging lamp-pulleys.",
        choices: [
          { t: "Trace the brass alarm-wires and snip the bell-triggers cleanly.", badge: "Perception / Detect Traps DC 13", check: { stat: "agility", skill: "Detect Traps", dc: 13, pass: 3, fail: 3, passMsg: "Snip, snip! Two silent trip-bells go limp—leaving Nadi's guards half-blind when you drop into the hall!", failMsg: "You hold your hand back from a tensioned wire that might chime the whole gallery." }, onPass: { cw: "ALARMS_CUT", xp: 25 } },
          { t: "Drop softly toward the counting-room side door.", to: 3 }
        ]
      },
      3: {
        zone: "Mhalmet • Counting-Room Side Door",
        title: "The Spare Chip-Tray",
        text: "A velvet curtain hides the small clerk's alcove beside the main vault corridor. Inside sits a lacquered house chip-tray locked with a simple tumbler, stamped with the Black Table's crimson mark.",
        choices: [
          { t: "Pick the clerk's drawer lock and skim the house reserve chips before moving.", badge: "Lockpicking DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 4, fail: 4, passMsg: "Clean lift! You trade a fistful of stamped platinum markers into 45 GP of untraceable coin!", failMsg: "Footsteps echo down the velvet hall—you duck clear before getting caught on the drawer." }, onPass: { cw: "CHIP_STASH", gold: 45, xp: 20 } },
          { t: "Slip past the curtain into the vault corridor.", to: 4 }
        ]
      },
      4: {
        zone: "Casino Vault Corridor",
        title: "Nadi's House Guards",
        text: "Silent lamps pulse ruby along the gilded wall as armored casino enforcers and a ticking bronze sentry rush down the velvet hallway! \"Hold the door!\" the floor captain barks, brass knuckles gleaming beneath the sconces. \"Nobody leaves Mhalmet with Nadi's gold!\"",
        enemy: { name: "Mhalmet Casino Enforcers", desc: "Elite house bouncers protecting Nadi's counting room.", hp: 46, ac: 14, atk: 7, dmg: 7, abilities: ["shield_wall", "cleave"], resist: ["bludgeoning"], vuln: ["psychic", "lightning"], xp: 135, gold: 65, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["INSIDER_HELP", "ALARMS_CUT"] },
        choices: [
          { t: "Spin swiftly toward the massive brass vault door before reinforcements arrive!", to: 5 }
        ]
      },
      5: {
        zone: "Mhalmet • The Brass Vault Door",
        title: "Beating the Midnight Bell",
        text: "Three interlocked tumbler rings glisten on Nadi's steel vault face while distant clock-towers chime three minutes to midnight. Sweat stings your eyes as the clockwork ward ticks steady behind the rivets.",
        choices: [
          { t: "Enter the disgruntled dealer's exact shift cipher to swing the steel wide silently!", reqCw: "INSIDER_HELP", to: 6 },
          { t: "Blast the grease-sealed hinge pins with Firebolt to pop the deadbolt open fast!", reqSpell: "Firebolt", to: 6 },
          { t: "Crack the reinforced vault dial before the midnight bell tolls!", badge: "Lockpicking DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 6, fail: 6, failDmg: 5, passMsg: "Click! The heavy steel door swings open cleanly—gold stacks gleam inside!", failMsg: "A shock-ward jolts your fingertips (-5 HP) before the bolt slides free!" } }
        ]
      },
      6: {
        zone: "Inside Nadi's Vault",
        title: "Mountain of Syndicate Gold",
        text: "Rows of stamped bullion bars and velvet coin-sacks gleam beneath a single crystal globe. Behind the main rack stands a smaller riveted strongbox stamped with the Black Table's private ledger seal.",
        choices: [
          { t: "Inspect the syndicate strongbox for extra blackmail silver and a calming breath.", badge: "Perception / Lockpicking DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 7, fail: 7, passMsg: "Nice haul! You slip 55 GP in loose platinum notes into your satchel and steady your nerves (+8 MP).", failMsg: "Midnight bells boom outside—you grab the main sacks and bolt for the service gate!" }, onPass: { gold: 55, mp: 8, xp: 20 } },
          { t: "Sling the bulging coin-sacks over your shoulder and sprint for the service alley!", to: 7 }
        ]
      },
      7: {
        zone: "Midnight Alleyway",
        title: "The Black Table Arrives!",
        text: "Cool sea-mist hits your face as you burst through the iron service gate—just as a black carriage and six gleaming Clockwork Myrmidons thunder onto the cobbles! Brass blades unfold with an eerie chime as the syndicate collector raises a gloved hand: \"Drop the sacks, thief. The Black Table always collects its debt.\"",
        enemy: { name: "Black Table Myrmidon Squad", desc: "Syndicate collectors and relentless clockwork myrmidons.", isBoss: true, hp: 56, ac: 15, atk: 8, dmg: 8, abilities: ["shield_wall", "nova", "summon_minion"], resist: ["poison", "psychic"], vuln: ["lightning", "acid"], xp: 185, gold: 135, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["INSIDER_HELP", "ALARMS_CUT"] },
        choices: [
          { t: "Vanish over the tiled rooftops into the Mhalmet night with the haul!", to: 8 }
        ]
      },
      8: {
        zone: "Safehouse Cellar",
        title: "Clean Getaway",
        text: "By flickering tallow candle, Fixer Vesk bursts out laughing as glittering stacks of syndicate gold spill onto the oak crate. \"You actually beat the midnight clock!\" he marvels, pouring two tall mugs of spiced rum. \"First round's on Nadi—and half the dockside guards don't even know the vault's empty yet.\"",
        onEnter: { gold: 120, healHp: 12, msg: "Split the vault take (+120 GP) and caught your breath (+12 HP)!" },
        choices: [
          { t: "Slip out of Mhalmet along the misty coastal road before sunrise.", to: 9 }
        ]
      },
      9: {
        zone: "Coastal Road",
        title: "Legend of the Underworld",
        text: "Dawn paints the tide-cliffs amber as merchant wagons roll past unaware. Whispered rumors of the ghost crew that outsmarted Nadi's brass myrmidons travel faster down the coast than your boots.",
        choices: [
          { t: "Carry your heavy purse back to the Rusty Flagon in Oakhaven.", to: 10 }
        ]
      },
      10: {
        zone: "Rusty Flagon Tavern • Epilogue",
        title: "Mastermind of the Mhalmet Heist",
        text: "Deep in a shadowed corner booth of the Rusty Flagon, a single platinum casino chip spins effortlessly between your fingers. You beat the four-day clock, emptied Nadi's vault, and left the Black Table grasping at salt-fog.",
        ending: { type: "true", title: "Master Thief of Mhalmet", xp: 230, gold: 250, trophy: "Black Table Platinum Chip" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. RAIDERS OF THE CHAMBER OF TOMORROWS (11 PAGES • LV 6)
  // ==========================================================
  bk_b8_ms_4_tomorrows: {
    id: "bk_b8_ms_4_tomorrows",
    title: "Raiders of the Chamber of Tomorrows",
    subtitle: "Ruins of Thorn & The Effervescent Flotilla",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Saintmistress Rowanmantle (Oakhaven Guildhall)",
    summary: "Acting for Saintmistress Rowanmantle, thwart scheming ravenfolk Professor Skein Devinshire in an explosive Reywald warehouse, delve into the time-warping Ruins of Thorn for the Celestial Sextant, and race down a raging river in ancient elven boats!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Reywald • Aldous-Donner Warehouse",
        title: "Crates of Blasting Powder",
        safeRetreat: true,
        text: "Tipped off by Saintmistress Rowanmantle, you creep along the salt-scented rafters of an Aldous-Donner waterfront warehouse stacked with ironbound kegs of blasting powder. Below, dapper ravenfolk antiquarian Professor Skein Devinshire taps his silver-headed cane beside a crate holding the shimmering Agua-Sintellus Orb stolen from the Ruins of Thorn—while a rolled parchment chart of the Chamber of Tomorrows lies inches from a sputtering fuse!",
        choices: [
          { t: "Swing down from the cargo crane to snatch the ruins chart before the powder ignites!", badge: "Agility / Athletics DC 13", check: { stat: "agility", skill: "Athletics", dc: 13, pass: 2, fail: 3, failDmg: 6, passMsg: "You snag the silver-inked ruins chart mid-swing as Devinshire curses and bolts for the docks!", failMsg: "A keg erupts in splinters and smoke (-6 HP), forcing you to chase Devinshire straight into the forest!" }, onPass: { cw: "THORN_CHART" } },
          { t: "Drop silently behind the crates to snip the powder fuse and pocket the ruins chart.", badge: "Agility / Detect Traps DC 13", check: { stat: "agility", skill: "Detect Traps", dc: 13, pass: 2, fail: 3, failDmg: 5, passMsg: "You pinch the fuse dead, swipe the ruins chart, and scoop 25 GP from Devinshire's dropped coin-pouch!", failMsg: "Sparks nip your fingers (-5 HP) as the blast blows the dockside shutters wide!" }, onPass: { cw: "THORN_CHART", gold: 25 } },
          { t: "Vault straight through the dockside doors to pursue Professor Devinshire into the Tommierran Forest!", to: 3 }
        ]
      },
      2: {
        zone: "Reywald Waterfront • The Smoldering Dock",
        title: "Chart of the Great Retreat",
        text: "You roll onto the wet cobbles with the Thornish parchment tucked inside your coat as the warehouse shutters blow outward in a plume of sulfurous smoke. Scanning the silver-inked annotations while sprinting for the tree line, you spot an overgrown elven boathouse sluice marked beside the Domed Apex—and a marginal note warning of the chrono-warded wight guarding the Celestial Sextant.",
        reward: { xp: 20 },
        choices: [
          { t: "Follow the silver-inked smuggler's trail straight to the Ruins of Thorn, bypassing the main road.", to: 4 },
          { t: "Cut across the sunken logging road to intercept Devinshire's rearguard scouts.", to: 3 }
        ]
      },
      3: {
        zone: "Tommierran Forest • The Sunken Causeway",
        title: "Devinshire's Rearguard",
        text: "Towering ferns and moss-draped elven mileposts crowd the mist-choked track toward the Ruins of Thorn. Where the mossy flagstones dip into a fern-draped ravine, two of Devinshire's scarred river-mercenaries step out from behind a fallen oak with cocked crossbows and boarding axes!",
        enemy: { name: "Devinshire's River-Mercs", desc: "Hard-eyed Reywald sellswords paid to delay anyone following the Professor.", hp: 42, ac: 14, atk: 7, dmg: 7, abilities: ["poison_spit", "cleave"], resist: ["cold"], vuln: ["fire", "lightning"], xp: 110, gold: 45, items: rollRandomLoot(["consumable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Search the fallen mercenaries' satchels and press on to the Ruins of Thorn.", to: 4 }
        ]
      },
      4: {
        zone: "Ruins of Thorn • The Domed Apex",
        title: "The Time-Warped Threshold",
        text: "Through a curtain of silver ivy rises the Domed Apex of Thorn—an alabaster rotunda where raindrops hang motionless in midair and fallen leaves drift upward in slow spirals. Two passages lead down into the Chamber of Tomorrows: the grand star-carved main archway, lit by pale blue braziers, and a half-flooded elven boathouse sluice echoing with distant whitewater.",
        choices: [
          { t: "Slip into the flooded boathouse sluice to inspect the Effervescent Flotilla first.", to: 5 },
          { t: "Trace the suspended-time runes along the main archway to calm the sentinel's ward.", badge: "Arcana / Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 6, fail: 6, failDmg: 6, passMsg: "The blue braziers dim to a calm silver glow—the guardian's chrono-ward unravels!", failMsg: "A lash of chrono-static snaps from the doorway (-6 HP) as you step inside!" }, onPass: { cw: "TIME_WARD_CALMED", xp: 25 } },
          { t: "Stride straight through the grand archway into the Chamber of Tomorrows.", to: 6 }
        ]
      },
      5: {
        zone: "Ruins of Thorn • The Effervescent Boathouse",
        title: "Vessels of the Great Retreat",
        text: "Three sleek, leaf-shaped skiffs of pale silverwood bob in a luminous underground canal, their hulls fizzing with tiny pearlescent bubbles that keep the timber weightless and unsinkable. Beside the moorings sit a sealed elven provisions chest and a brass limpet mine hastily clamped to the lead skiff's rudder by one of Devinshire's forward divers!",
        choices: [
          { t: "Disarm Devinshire's limpet mine and tune the lead skiff's silverwood rudder for rapid escape.", badge: "Agility / Detect Traps DC 14", check: { stat: "agility", skill: "Detect Traps", dc: 14, pass: 6, fail: 6, failDmg: 7, passMsg: "You pull the firing pin, pocket 40 GP in salvageable alchemical brass, and prime the silverwood rudder!", failMsg: "The percussion cap pops in a shower of sparks (-7 HP), though the enchanted hull holds!" }, onPass: { cw: "SKIFF_TUNED", gold: 40, xp: 30 } },
          { t: "Pry open the elven provisions chest for a draught of starlight cordial.", badge: "Spirit / Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 6, fail: 6, passMsg: "A sealed vial of starlight cordial restores your vigor (+10 HP, +4 MP) alongside 30 GP in ancient silver!", failMsg: "Most of the vials have dried to pale crystal dust, yielding nothing of use." }, onPass: { hp: 10, mp: 4, gold: 30 } },
          { t: "Leave the moorings untouched and climb the wet stairs into the Chamber of Tomorrows.", to: 6 }
        ]
      },
      6: {
        zone: "Ruins of Thorn • Chamber of Tomorrows",
        title: "The Angry Elven Wight",
        text: "Beneath the cracked crystal oculus of the Chamber of Tomorrows, a brass orrery turns in eerie silence. Upon its central plinth gleam the Thornish Nocturnal and the Celestial Sextant—relics forged for the elves' Great Retreat! As your shadow crosses the mosaic floor, frost blooms across the tiles and an armored Elven Wight rises from its watch-throne, blade singing with cold starlight!",
        enemy: { name: "Guardian Wight of Thorn", desc: "Centuries-old elven sentinel defending the secrets of the Great Retreat.", isBoss: true, hp: 54, ac: 14, atk: 8, dmg: 8, undead: true, abilities: ["soul_drain", "shield_wall", "summon_minion"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 155, gold: 80, items: ["bq_celestial_sextant"], flee: 4, weakCw: ["THORN_CHART", "TIME_WARD_CALMED"] },
        choices: [
          { t: "Claim the Celestial Sextant and sprint for the underground canal!", to: 7 }
        ]
      },
      7: {
        zone: "Underground Canal • The Sluice Gate",
        title: "Launching the Effervescent Flotilla",
        text: "The instant you lift the Celestial Sextant, the Chamber's time-ward collapses in a thunderclap! Dust cascades from the dome as Professor Skein Devinshire appears on the upper gallery, feathers bristling, waving his cane at his armored river-barge below. You vault into the lead silverwood skiff just as the ancient sluice groans open onto a roaring subterranean river!",
        choices: [
          { t: "Engage the tuned silverwood rudder to shoot cleanly ahead of Devinshire's grappling lines!", reqCw: "SKIFF_TUNED", to: 8 },
          { t: "Blast the overhanging stalactites above Devinshire's barge with Firebolt to slow his pursuit!", reqSpell: "Firebolt", to: 8 },
          { t: "Heave hard on the steering oar to ride the foaming rapids into the gorge!", badge: "Might / Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 8, fail: 9, failDmg: 7, passMsg: "You wrench the skiff into the fastest current, pulling cleanly ahead into the narrow gorge!", failMsg: "A jagged boulder scrapes the gunwale (-7 HP), letting Devinshire's barge pull right alongside!" }, onPass: { cw: "RIVER_LEAD", xp: 20 } }
        ]
      },
      8: {
        zone: "Raging River Gorge • The Whitewater Drop",
        title: "Gaining the Upper Hand",
        text: "Your silverwood skiff skims effortlessly over boiling foam, pearlescent bubbles cushioning every plummet! Ahead, the gorge narrows beneath a mossy limestone arch—giving you a moment to catch your breath and angle the prow so Devinshire's boarding hooks snag clumsily in the spray.",
        reward: { cw: "RIVER_LEAD", hp: 6 },
        choices: [
          { t: "Brace your footing as Devinshire's barge surges out of the whitewater!", to: 9 }
        ]
      },
      9: {
        zone: "Raging River Gorge • Devil's Chute",
        title: "Professor Devinshire's River Ambush",
        text: "Whitewater rockets your enchanted elven skiff through churning rapids while Professor Skein Devinshire's rival treasure hunters, snapping river-alligators, and sahuagin raiders close from both sides! Iron hooks bite the silverwood rail as Devinshire leaps onto your prow with his cane-sword drawn and the glowing Agua-Sintellus Orb strapped to his sash!",
        enemy: { name: "Prof. Skein Devinshire & Mercs", desc: "Scheming ravenfolk antiquarian wielding a cane-sword alongside his ruthless treasure hunters.", isBoss: true, hp: 64, ac: 15, atk: 8, dmg: 9, abilities: ["nova", "poison_spit", "summon_minion"], resist: ["cold", "psychic"], vuln: ["lightning", "fire"], xp: 215, gold: 150, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["THORN_CHART", "RIVER_LEAD"] },
        choices: [
          { t: "Snatch the Agua-Sintellus Orb as Devinshire dives overboard and ride the storm out to sea!", to: 10 }
        ]
      },
      10: {
        zone: "Sheltered Sea Cove • The Tidal Arch",
        title: "Secret of the Great Retreat",
        text: "As the roaring gorge spills into open salt-spray, the silverwood skiff's ancient fail-safe guides you gently onto the pale sand of a sheltered sea cove. Holding the Celestial Sextant up beside the Agua-Sintellus Orb, you watch faint star-charts shimmer across the wet cliffside: these enchanted vessels were never built for ordinary oceans, but to sail beyond the rim to the mysterious underside of the world!",
        choices: [
          { t: "Return the Agua-Sintellus Orb and your report to Saintmistress Rowanmantle in Reywald.", to: 11 }
        ]
      },
      11: {
        zone: "Reywald Sanctuary • Epilogue",
        title: "Navigator of the Chamber of Tomorrows",
        text: "In the candlelit sanctuary of Yarila and Porevit, Saintmistress Rowanmantle clasps your hands in gratitude as the Agua-Sintellus Orb settles safely into its velvet cradle. She rewards your daring recovery with gold and the blessing of the Twin Deities—and insists you keep the humming Celestial Sextant as a reminder of the hidden horizons you charted.",
        ending: { type: "true", title: "Navigator of the Chamber of Tomorrows", xp: 255, gold: 245, trophy: "Agua-Sintellus Glass Sphere" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. TO WAKE WAR (10 PAGES • LV 7)
  // ==========================================================
  bk_b8_ms_5_wake_war: {
    id: "bk_b8_ms_5_wake_war",
    title: "To Wake War",
    subtitle: "Karbekul Four-Fingers & Ylia, Angel of War",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Order of Mavros Pilgrims (Oakhaven Guildhall)",
    summary: "Venture into the Western Wastes where dust goblin warlord Karbekul Four-Fingers is uniting the tribes to summon what he believes is an elder horror—actually Ylia, an Angel of War! Seize the Great King's Crown and shatter the goblin horde!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Western Wastes • Pilgrim Camp",
        title: "Red Banners on the Ridge",
        safeRetreat: true,
        text: "Warm dust blows off the jagged peaks as Brother Oren of the Order of Mavros grips his iron staff tight. \"Normally those tribes spend half the year stealing each other's goats,\" the weathered priest warns. \"Yet warlord Karbekul Four-Fingers has raised one crimson banner across every clan—and dragged the ancient Great King's Crown up to the Seat of Mavros! He thinks it calls an elder horror. Pray to iron he never learns whose fire truly answers!\"",
        choices: [
          { t: "Scout the wind-scoured crag above the mountain pass to map the goblin outriders.", badge: "Survival / Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 2, fail: 2, passMsg: "Sharp sight! You spot a narrow goat-ledge hovering right above the vanguard's spears—a devastating ambush angle!", failMsg: "Swirling alkali dust blinds the upper cliffs; you press ahead down the main trail." }, onPass: { cw: "RIDGE_FLANK", xp: 25 } },
          { t: "March straight up the dusty mountain pass toward the war-drums!", to: 2 }
        ]
      },
      2: {
        zone: "Western Wastes Mountain Pass",
        title: "The Uniting Tribes",
        text: "Crimson hide pennants snap fiercely in the dry mountain gale. Disciplined lines of ash-painted dust goblins snap their jagged spears across the narrow pass, chanting Karbekul's battle-name in unison!",
        enemy: { name: "Karbekul's Dust Goblin Vanguard", desc: "Unusually disciplined mountain-pass goblin ambushers.", hp: 58, ac: 15, atk: 8, dmg: 9, abilities: ["cleave", "poison_spit"], resist: ["fire", "poison"], vuln: ["cold", "radiant"], xp: 170, gold: 75, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["RIDGE_FLANK"] },
        choices: [
          { t: "Slip past the broken shields toward the red-bannered warcamp!", to: 3 }
        ]
      },
      3: {
        zone: "Red-Banner Warcamp",
        title: "Ash-Drums & Tribute Chest",
        text: "Between low hide tents crouch three huge bronze-hooped war-drums and a stolen caravan pay-chest lashed with goblin rawhide. Shamans beat the drums to keep the rival tribes marching in lockstep.",
        choices: [
          { t: "Creep in to slash the drum-skins and pry open the stolen caravan chest.", badge: "Stealth / Lockpicking DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 4, fail: 4, passMsg: "Silent perfection! The war-drums sag mute, sowing doubt among the clans—and you claim 50 GP from the caravan lockbox!", failMsg: "A barking wolf sends you scrambling up the stone switchbacks before reaching the chest." }, onPass: { cw: "DRUMS_SILENCED", gold: 50, xp: 25 } },
          { t: "Bypass the camp and climb the carved pilgrim switchbacks.", to: 4 }
        ]
      },
      4: {
        zone: "Pilgrim Switchbacks",
        title: "The Broken Tablet of Mavros",
        text: "Half-buried beneath red scree lies an ancient basalt slab inscribed with the Order's old battle-hymn—the exact cadence pilgrims once spoke when kneeling before heavenly champions of war.",
        choices: [
          { t: "Brush the dust from the basalt runes and memorize the sacred cadence.", badge: "Arcana / Spirit DC 13", check: { stat: "spirit", skill: "Arcana", dc: 13, pass: 5, fail: 5, passMsg: "Warm serenity fills your chest (+8 HP)! You understand how to honor War-Angel Ylia if the summoning breaches the sky!", failMsg: "Weathered fractures obscure half the verse, leaving only fragments of the hymn." }, onPass: { cw: "HYMN_LEARNED", healHp: 8, xp: 30 } },
          { t: "Hurry up the trembling steps as golden lightning forks above the peak!", to: 5 }
        ]
      },
      5: {
        zone: "Lower Sanctum Steps",
        title: "The Crimson Smoke",
        text: "Choking scarlet braziers guard the final stone landing before the High Altar of Mavros, whipping ash clouds across the rim as the shamans' chant surges to a fever pitch.",
        choices: [
          { t: "Advance cleanly under cover of the fractured camp morale you caused below!", reqCw: "DRUMS_SILENCED", to: 6 },
          { t: "Blast the blazing blood-brazier with Frost Nova to shatter the choking smoke-wall!", reqSpell: "Frost Nova", to: 6 },
          { t: "Charge straight through the ember-gusts to topple the outer brazier!", badge: "Might / Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 6, fail: 6, failDmg: 6, passMsg: "Iron boots send the bronze bowl crashing off the cliff—breaking the shamans' rhythm!", failMsg: "Searing embers sting your cloak (-6 HP), yet you burst onto the summit!" }, onPass: { cw: "CIRCLE_BROKEN", xp: 20 } }
        ]
      },
      6: {
        zone: "High Altar of Mavros",
        title: "Karbekul Four-Fingers",
        text: "Holding the blazing Great King's Crown aloft amid chanting shamans, Karbekul Four-Fingers throws back his head and cackles: \"Come, beast of ruin! Burn Verrayne and Savoyne to ash!\" Above him, golden-white fire rips open the sky—revealing not an elder horror, but the towering, radiant War-Angel Ylia, eyes stern as forged steel!",
        enemy: { name: "Karbekul Four-Fingers & Shamans", desc: "Ambitious dust goblin warlord trying to bind an Angel of War.", isBoss: true, hp: 72, ac: 16, atk: 9, dmg: 11, abilities: ["breath", "nova", "summon_minion"], resist: ["fire", "force"], vuln: ["cold", "radiant"], xp: 255, gold: 175, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["DRUMS_SILENCED", "CIRCLE_BROKEN"] },
        choices: [
          { t: "Step forward before the descending pillar of radiant fire to face War-Angel Ylia!", to: 7 }
        ]
      },
      7: {
        zone: "Blazing Summit • Seat of Mavros",
        title: "Judgment of the War-Angel",
        text: "The Great King's Crown hums warmly in your hands as Ylia descends on wings of hammered gold. Her voice rings across the peaks like steel meeting anvil: \"A mortal dared bind me with stolen iron. Speak now, champion—why should I spare this mountain?\"",
        choices: [
          { t: "Recite the ancient Mavros battle-hymn and return the Great King's Crown with honor!", reqCw: "HYMN_LEARNED", to: 8, onChoose: { items: ["bq_ylia_war_crown"], cw: "YLIA_BOON", msg: "Ylia bows gravely and gifts you a blessed War-Band!" } },
          { t: "Return the Great King's Crown respectfully to War-Angel Ylia and ask her to break the goblin alliance!", badge: "Persuasion / Spirit DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 8, fail: 8, passMsg: "Honored by your respect, Ylia scatters the goblin horde in infighting and gifts you a blessed War-Band!", failMsg: "Ylia reclaims the crown sternly, yet her blazing departure still shatters Karbekul's alliance!" }, onPass: { items: ["bq_ylia_war_crown"], cw: "YLIA_BOON" } }
        ]
      },
      8: {
        zone: "Seat of Mavros",
        title: "The Horde Dissolves",
        text: "As golden fire climbs back into the heavens, the terrified dust goblin tribes immediately turn to squabbling among themselves and melt back into the wastes—saving Savoyne and Verrayne! Arriving pilgrims of the Order of Mavros bow low and carve your name deep into the sacred Tablet of Legend.",
        onEnter: { healHp: 16, msg: "Blessed at the Seat of Mavros (+16 HP)!" },
        choices: [
          { t: "Descend the reopened pilgrim road toward Verrayne.", to: 9 }
        ]
      },
      9: {
        zone: "Verrayne Road",
        title: "War Averted",
        text: "Border garrisons lower their watch-lanterns with vast relief, cheering as word spreads that the crimson banner has fallen without a frontier town burning.",
        choices: [
          { t: "Return to Oakhaven Guildhall with the pilgrims' honor.", to: 10 }
        ]
      },
      10: {
        zone: "Oakhaven Guildhall • Epilogue",
        title: "Silencer of the War-Horn",
        text: "Veterans raise iron tankards beneath a fresh charcoal rubbing of the Tablet of Legend. You thwarted Karbekul Four-Fingers, spared the borderlands a blood-soaked war, and earned the stern respect of an Angel of War.",
        ending: { type: "true", title: "Champion of the Seat of Mavros", xp: 305, gold: 295, trophy: "Tablet of Legend Rubbing" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. BLOOD OF A FALLEN STAR (7 PAGES • LV 8)
  // ==========================================================
  bk_b8_ms_6_fallen_star: {
    id: "bk_b8_ms_6_fallen_star",
    title: "Blood of a Fallen Star",
    subtitle: "Beryksheim & The Alien Mi-Go Fungus",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Dwarven Envoy from Beryksheim (Oakhaven Forge)",
    summary: "Investigate a glowing meteorite that crashed above the reaver-dwarf village of Beryksheim, free the enslaved townsfolk from an alien fungal infection, and destroy the cosmic Mi-Go hive!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Village of Beryksheim",
        title: "Strange Spores in the Snow",
        safeRetreat: true,
        text: [
          "Three nights ago, a streak of sickly emerald fire split the northern aurora and slammed straight into the granite ridge above Beryksheim. Since dawn, half the village's reaver-dwarves have stood ankle-deep in snow staring blankly at the empty zenith—hair-thin violet tendrils curling slowly from beneath their iron helms.",
          "\"Don't breathe the frost off the crater wind,\" warns Thrain, the scarred dwarven envoy clutching a shuttered forge-lantern. \"My sister Freyda barred the healthy folk inside the longhouse. Up that steaming obsidian scar, something clicks like frozen locusts and sings right behind our teeth.\""
        ],
        choices: [
          { t: "Study the glowing spore-pods along the snowbank to fashion a wet-cloth filter.", badge: "Arcana / Survival DC 14", check: { stat: "arcana", skill: "Survival", dc: 14, pass: 8, fail: 8, failDmg: 7, passMsg: "You bind vinegar-soaked wool across your mouths—muting the invasive spore-hum!", failMsg: "Violet dust swirls inside your guard (-7 HP) as alien clicks echo through your skull!" }, onPass: { cw: "SPORE_MASK", xp: 25 } },
          { t: "Duck into Beryksheim's barred longhouse to question healer Freyda first.", to: 8 },
          { t: "Climb straight for the crater rim's humming metal relay spires.", to: 9 },
          { t: "Charge straight into the glowing fungal cavern inside the crater!", to: 2 }
        ]
      },
      2: {
        zone: "Fungal Crater Cavern",
        title: "Enthralled Reaver-Dwarves",
        text: [
          "Inside the shattered obsidian bowl, the snow turns to warm, slick violet moss weeping luminescence across rib-like rock arches. Thick fungal cords drape overhead like ship-rigging, dripping oily dew that hisses softly against heated stone.",
          "A phalanx of blank-eyed reaver-dwarves shambles out from behind glowing puff-stalks, axes raised in lockstep as translucent-winged insectoid drones hover overhead with clicking brass syringes!"
        ],
        enemy: { name: "Spore-Bound Drones & Fungi", desc: "Alien-infected cavern horrors serving the star-hive.", hp: 66, ac: 16, atk: 9, dmg: 10, abilities: ["poison_spit", "nova"], resist: ["poison", "psychic"], vuln: ["fire", "radiant"], xp: 195, gold: 90, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["SPORE_MASK"] },
        choices: [
          { t: "Storm the pulsating alien brain-chamber at the crater's heart!", to: 3 }
        ]
      },
      3: {
        zone: "Heart of the Fallen Star",
        title: "The Mi-Go Star-Harvesters",
        text: [
          "The deepest vault opens around a jagged shard of star-iron suspended inside pulsing amethyst webbing. Floating brass cylinders hum beside rows of harvested crystals, each emitting a piercing psychic chord that vibrates straight down the ridge into Beryksheim.",
          "Clicking furiously like armored locusts on leathery cosmic wings, two pale-fungal Mi-Go overseers spin toward you—leveling crackling neural agonizers across the shimmering void-lit cavern!"
        ],
        enemy: { name: "Mi-Go Star-Hive Overseers", desc: "Winged alien fungi wielding psychic confusion and neural agonizers.", isBoss: true, hp: 84, ac: 16, atk: 10, dmg: 11, abilities: ["nova", "soul_drain", "summon_minion"], resist: ["cold", "psychic"], vuln: ["fire", "radiant"], xp: 290, gold: 190, items: ["bq_migo_neural_rod"], weakCw: ["SPORE_MASK", "CORE_SCRAMBLED"] },
        choices: [
          { t: "Shatter the pulsating star-core to free every infected dwarf in Beryksheim!", to: 4 }
        ]
      },
      4: {
        zone: "Village of Beryksheim",
        title: "Minds Cleared",
        text: [
          "With one thunderous crack, the amethyst webbing snaps and the star-iron core bleeds out into pale harmless frost. Far down the ridge, violet tendrils wither instantly into drifting gray ash—and scores of dazed reaver-dwarves blink back to themselves, roaring confused relief into the crisp mountain air.",
          "\"You broke a song born beyond the stars!\" bellows Elder Brunn, thrusting steaming bowls of salted barley stew and mulled plum-ale into your hands beside the rekindled village hearth."
        ],
        onEnter: { healHp: 18, msg: "Beryksheim's elders feast you and tend your wounds (+18 HP)!" },
        choices: [
          { t: "Stay for the ceremonial hammering at Beryksheim's Star-Iron Anvil.", to: 10 },
          { t: "Join the miners marching up to seal the northern ridge.", to: 5 }
        ]
      },
      5: {
        zone: "Northern Ridge",
        title: "Crater Sealed",
        text: [
          "Under a crisp, wind-scoured sky free of emerald glare, Beryksheim's sappers pack iron charges deep into the obsidian overhang. One rolling boom drops hundreds of tons of grey granite cleanly across the fungal mouth, burying the alien pit forever beneath stone and drifting snow.",
          "Envoy Thrain clasps your forearm solemnly beside the silent cairn. \"No sky-thing sings in our halls again—not while our hammers ring.\""
        ],
        choices: [
          { t: "Carry the quenched star-iron shard and neural rod back toward Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Forge",
        title: "Midgard Sagas Complete",
        text: [
          "Back beneath the warm golden eaves of Oakhaven Forge, Master Blacksmith Bram adjusts his heavy leather apron and lifts the captured Mi-Go Neural Agonizer carefully with twin iron tongs, peering at its faintly pulsing crystal core through smoked glass.",
          "\"By the anvil's heat—neither dwarven rune nor elven silver shaped this thing,\" Bram whistles softly. \"Best keep it latched tight until someone wise enough asks where it came from.\""
        ],
        choices: [
          { t: "Complete the adventure and claim Beryksheim's honors!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Savior of Beryksheim",
        text: "The alien menace of the Fallen Star lies buried forever beneath northern granite, Beryksheim stands free beneath clean winter stars, and word of your courage echoes across every reaver-dwarf hall from the ridge to Oakhaven.",
        ending: { type: "true", title: "Bane of the Fallen Star", xp: 325, gold: 310, trophy: "Quenched Star-Iron Shard" },
        choices: []
      },
      8: {
        zone: "Beryksheim Longhouse",
        title: "The Sleepless Watchers",
        text: [
          "Heavy oak shutters seal the longhouse against the violet drift, though faint humming still seeps through the chimney flue. Healer Freyda kneels between three entranced miners tied gently to timber benches, dabbing pine-vinegar cloths beneath their brows.",
          "\"They whisper the same cadence every minute—high, clicking, then silence,\" Freyda murmurs tiredly. \"My bitter-bark salve keeps the worst fog off your lungs, if you've a steady hand to blend a second pouch before climbing.\""
        ],
        choices: [
          { t: "Help Freyda distill protective bitter-bark spore masks for the climb.", badge: "Herbalism / Spirit DC 13", check: { stat: "spirit", skill: "Herbalism", dc: 13, pass: 9, fail: 9, passMsg: "Freyda presses crisp vinegar-steeped wraps and a Healing Potion into your pack!", failMsg: "The herbs scorch slightly, though Freyda still hands over a clean cloth veil." }, onPass: { cw: "SPORE_MASK", items: ["health_potion"], xp: 30 } },
          { t: "Follow the rhythm of their murmurs straight up toward the crater rim relay.", to: 9 },
          { t: "March straight into the glowing fungal cavern mouth.", to: 2 }
        ]
      },
      9: {
        zone: "Crater Rim • Relay Sluice",
        title: "The Singing Meteorite",
        text: [
          "Atop the wind-whipped lip of the impact crater, alien hands have bolted wafer-thin copper dishes directly onto frozen granite, piping rhythmic bursts of violet static straight down into the shimmering cavern below. Snow melts in wide geometric circles around each whistling dish.",
          "\"Those relays are keeping the hive linked together,\" Thrain whispers, shielding his eyes from the buzzing glare. \"Snap the harmonic pin cleanly and half their song dies before you even draw steel.\""
        ],
        choices: [
          { t: "Invert the copper dish's crystalline pin to scramble the star-hive's song.", badge: "Arcana / Lockpicking DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 2, fail: 2, failDmg: 5, passMsg: "Sharp blue sparks hiss out across the snow—severing the hive's harmonic relay!", failMsg: "A psychic jolt bites behind your eyes (-5 HP) as the relay chimes louder!" }, onPass: { cw: "CORE_SCRAMBLED", xp: 35 } },
          { t: "Smash the frosted relay frame with sheer force and slide down into the cavern!", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 2, fail: 2, failDmg: 6, passMsg: "Crunching copper collapses into the drift—you drop cleanly onto the fungal floor!", failMsg: "Your boots skid across hot obsidian as icy spores lash your face (-6 HP)!" }, onPass: { cw: "CORE_SCRAMBLED", xp: 30 } },
          { t: "Descend quietly into the glowing fungal crater cavern.", to: 2 }
        ]
      },
      10: {
        zone: "Beryksheim Hearth-Hall",
        title: "The Star-Iron Anvil",
        text: [
          "Sparks cascade like amber snow across Beryksheim's soot-dark smithy as Elder Brunn himself plunges the last cooled fragment of fallen meteor-iron into a trough of glacial water. Steam billows sweetly beneath carved dragon-rafters as the smiths cheer and stamp their heavy boots.",
          "\"Take this hammered shard—and forty silver crowns from our reaver-chest,\" Brunn beams, brushing soot from his braided beard. \"So no tavern keeper from here to Oakhaven doubts you killed a star.\""
        ],
        onEnter: { gold: 40, msg: "Beryksheim's smiths gift you +40 GP in reaver-hall silver!" },
        choices: [
          { t: "March up the northern ridge to watch the miners seal the crater.", to: 5 }
        ]
      }
    }
  },

  // ==========================================================
  // 7. THE MARROW MINES (6 PAGES • LV 1)
  // Prepared! #2
  // ==========================================================
  bk_b8_prep_1_marrow_mines: {
    id: "bk_b8_prep_1_marrow_mines",
    title: "The Marrow Mines",
    subtitle: "Tunnels Inside a Petrified Leviathan",
    difficulty: "Easy",
    recommendedLevel: 1,
    autoDiscover: false,
    discoverySource: "Prospector Torin (Oakhaven Forge)",
    summary: "Explore a bizarre mine carved straight into the colossal petrified bones of a buried ancient leviathan—rescue apprentice Bera's survey notes and clear out the bone-gnawing scavengers haunting its hollow marrow shafts!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Leviathan Rib-Shaft",
        title: "Walls of Fossilized Bone",
        safeRetreat: true,
        text: [
          "Pale ivory ribs forty feet tall arch overhead like a subterranean cathedral where Granitehold miners chipped into a buried colossus. Prospector Torin clutches a fractured oak pick-handle outside the pit mouth, lantern trembling against the frost-damp draft.",
          "\"Granite ended right at that sternum seam,\" Torin breathes, pointing toward yellow-gold marrow glinting down the tunnel. \"My apprentice Bera dropped her chalk map when centipedes the size of hounds poured straight out of the hollow bone!\""
        ],
        choices: [
          { t: "Examine the porous ivory crust along the floor for hollow sinkholes and Torin's side-ledge.", badge: "Perception DC 10", check: { stat: "spirit", skill: "Perception", dc: 10, pass: 2, fail: 3, passMsg: "You spot a hairline marrow fissure and bypass an unstable hollow shelf cleanly!", failMsg: "Your heel crunches through dry bone-pith, spilling loose shale down the outer chute!" }, onPass: { cw: "RIB_SHORTCUT", xp: 20 } },
          { t: "Follow the spilled lantern-oil drips to read where the vermin nest ahead.", badge: "Survival DC 10", check: { stat: "spirit", skill: "Survival", dc: 10, pass: 2, fail: 4, passMsg: "Fresh mandible-scrapes veer east—leaving the high rib-walk open above their swarm!", failMsg: "A sudden burst of dusty spores scatters you straight toward the lower burrow!" }, onPass: { cw: "RIB_SHORTCUT", xp: 15 } },
          { t: "Duck beneath the iron mine-bracing and march boldly down the main Rib-Shaft.", to: 4 }
        ]
      },
      2: {
        zone: "Rib-Gallery Overlook",
        title: "Bera's Survey Chalk-Map",
        text: [
          "High atop a dry collarbone ledge, iron lanterns dangle undisturbed from rusty pitons. Spread neatly beside an unlit brass brazier lies Bera's slate-board covered in white chalk measurements—and a stoppered vial of amber leviathan-resin that catches fire like pitch.",
          "\"Note the cold-burn veins,\" Bera scribbled along the margin. \"Salt-marrow dulls undead bone if flared cleanly in an oiled lamp.\""
        ],
        choices: [
          { t: "Study the rune-like calcification seams to harvest volatile amber marrow-resin.", badge: "Arcana DC 10", check: { stat: "arcana", skill: "Arcana", dc: 10, pass: 3, fail: 3, passMsg: "Golden resin-salt coats your weapon with biting fossil heat!", failMsg: "The brittle amber flakes in your fingers, leaving only faint glowing dust." }, onPass: { cw: "MARROW_RESIN", xp: 20 } },
          { t: "Pry a solid chunk of burning pith loose with a miner's iron crowbar.", badge: "Athletics DC 10", check: { stat: "might", skill: "Athletics", dc: 10, pass: 3, fail: 4, passMsg: "Crack! You wrench free an unbroken brick of radiant fossil-pitch!", failMsg: "The crowbar slips against slick ivory—the clatter echoes straight into the burrow below!" }, onPass: { cw: "MARROW_RESIN", xp: 20 } },
          { t: "Pocket Bera's brass compass and slip quietly down toward the Hollow Cartway.", to: 3 }
        ]
      },
      3: {
        zone: "Hollow Cartway",
        title: "Rusty Rail & Wedge-Rack",
        text: "Split pine sleepers carry an ore-cart half-loaded with shimmering fossil quartz along a curved vertebrae gallery. Beneath an overturned miner's hod lie heavy cold-iron wedges and greased hemp lines.",
        choices: [
          { t: "Creep softly behind the tilted ore-cart to flank the chittering tunnel burrowers!", badge: "Stealth DC 10", check: { stat: "agility", skill: "Stealth", dc: 10, pass: 5, fail: 4, passMsg: "Gliding behind stacked timber props, you slip past the outer brood unseen to the Sternum Gate!", failMsg: "An iron rail-spike pings beneath your boot—waking the hungry scavengers ahead!" }, onPass: { cw: "SCAVENGERS_FLANKED", xp: 20 } },
          { t: "Wedging an iron crowbar under the ore-cart wheel, brace for the Marrow Vein swarm!", to: 4, onChoose: { cw: "SCAVENGERS_FLANKED", msg: "Cold-iron wedges rattle into place—you catch the burrowers off-balance!" } }
        ]
      },
      4: {
        zone: "Hollow Marrow Vein",
        title: "Bone-Gnawing Scavengers",
        text: [
          "Amber pith crystals pulse in the cavern walls just as chitinous subterranean centipedes and sniveling pale tunnel-goblins burst from a split marrow vein!",
          "\"Fresh meat—crunch their boots first!\" shrieks the pack-leader, waving a jagged femur cleaver above clicking mandibles."
        ],
        enemy: { name: "Marrow-Mine Scavengers", desc: "Giant bone-boring centipedes and pale tunnel raiders.", hp: 17, ac: 10, atk: 3, dmg: 3, abilities: ["poison_spit", "cleave"], resist: ["poison", "bludgeoning"], vuln: ["fire", "radiant"], xp: 40, gold: 20, items: rollRandomLoot(["consumable", "material"], 1, "common"), flee: 1, weakCw: ["RIB_SHORTCUT", "SCAVENGERS_FLANKED"] },
        choices: [
          { t: "Clean the stinging ichor with spring-water and advance to the Sternum Antechamber.", to: 5, onChoose: { healHp: 5, msg: "Cool spring-water from Torin's flask steadies your wind (+5 HP)." } },
          { t: "Follow the thick rib-seam straight into the Sternum Antechamber.", to: 5 }
        ]
      },
      5: {
        zone: "Sternum Antechamber",
        title: "Cracked Ribs & Miner's Coffer",
        text: "Twin calcified pillars guard the arched rib-cage leading into the leviathan's ancient heart-chamber. Chained beside the left arch sits a dented brass strongbox dropped during the miners' panicked retreat.",
        choices: [
          { t: "Pick the corroded copper padlock on Torin's forgotten blasting-kit strongbox.", badge: "Lockpicking DC 10", check: { stat: "agility", skill: "Lockpicking", dc: 10, pass: 6, fail: 7, failDmg: 3, passMsg: "Click! Inside gleams salvaged miner's silver and a bracing restorative vial (+35 GP)!", failMsg: "A rusted trap-pin snaps across your thumb (-3 HP) before the heavy vault arch opens!" }, onPass: { gold: 35, xp: 20 } },
          { t: "Hurl Firebolt into the leaking marrow-sap beside the left sternum strut to weaken it!", badge: "Firebolt", reqSpell: "Firebolt", to: 7, onChoose: { cw: "FOSSIL_CRACKED", xp: 20, msg: "Amber resin ignites in a blinding golden flash, splintering the Marrow-Hulk's outer shell!" } },
          { t: "Channel Turn Undead into the humming sternum bones to disrupt the dark necrosis!", badge: "Turn Undead", reqAbility: "Turn Undead", to: 7, onChoose: { cw: "FOSSIL_CRACKED", xp: 20, msg: "Sacred dawn-light washes down the ivory arch, cracking the undead construct's joints!" } },
          { t: "Ready your weapon and step boldly into the Leviathan's Heart-Vault!", to: 7 }
        ]
      },
      6: {
        zone: "Miner's Reserve Alcove",
        title: "Torin's Blasting Cache",
        text: "Wrapped cleanly inside waterproof oilcloth sit forged iron ingots, fresh mining gauze, and a tin of bitter mountain tea (+8 HP, +4 MP).",
        onEnter: { healHp: 8, restoreMp: 4, items: ["iron_ore"] },
        choices: [
          { t: "Lift your lantern high and enter the Leviathan's Heart-Vault!", to: 7 }
        ]
      },
      7: {
        zone: "Leviathan's Heart-Vault",
        title: "Guardian of the Fossil",
        text: [
          "Fused from massive calcified vertebrae and crowned with jagged amber crystals, a hulking Skeletal Marrow-Hulk rises out of the leviathan's cavernous chest-cavity with a hollow, grinding roar!",
          "Every footstep shakes chalky dust from forty-foot ivory ribs as fossilized marrow glows violet inside its ribcage."
        ],
        enemy: { name: "Fossilized Marrow-Hulk", desc: "Lumbering undead construct fused from ancient leviathan bone and amber marrow.", isBoss: true, hp: 22, ac: 11, atk: 4, dmg: 4, undead: true, abilities: ["seismic_slam", "soul_drain", "shield_wall"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 55, gold: 40, items: rollRandomLoot(["valuable", "consumable"], 1, "uncommon"), weakCw: ["MARROW_RESIN", "FOSSIL_CRACKED", "RIB_SHORTCUT"] },
        choices: [
          { t: "Collect the glowing amber marrow-crystals and return Bera's slate to the pit mouth!", to: 8 }
        ]
      },
      8: {
        zone: "Mine Entrance",
        title: "Torin's Relief",
        text: [
          "Torchlight glints off fresh mineral-carts as Torin and apprentice Bera hurry down the entrance slope to meet you. Bera presses her recovered slate to her chest in visible awe as you hand over the jagged leviathan tooth.",
          "\"You saved our whole claim—and mapped the deep vault better than three Guild surveyors!\" Torin laughs, counting out stout silver coin."
        ],
        choices: [
          { t: "Haul the crystal-rich amber marrow crates back toward Oakhaven Forge.", to: 9 }
        ]
      },
      9: {
        zone: "Oakhaven Forge",
        title: "Amber Marrow Reforged",
        text: "At Master Smith Borin's anvil, apothecaries and rune-smiths crowd around the fossilized marrow-crystals—marveling over what forgotten titan must once have slumbered beneath the Ironreach.",
        choices: [
          { t: "Claim your bounty and etch your mark in Oakhaven's records.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Explorer of the Marrow Mines",
        text: "The eerie fossil shafts beneath the ridge hum once more with safe picks and swinging lanterns, your name praised wherever Ironreach delvers gather.",
        ending: { type: "true", title: "Delver of the Marrow Mines", xp: 90, gold: 85, trophy: "Fossilized Leviathan Tooth" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. THE VAULT OF PALLON THE PIOUS (10 PAGES • LV 2)
  // Prepared! #3
  // ==========================================================
  bk_b8_prep_2_pallon: {
    id: "bk_b8_prep_2_pallon",
    title: "The Vault of Pallon the Pious",
    subtitle: "The Witch's Teeth & Reformed Pirate's Crypt",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Grizzled Boatman Joran (Oakhaven Outskirts)",
    summary: "Row past the jagged Witch's Teeth sea-rocks to the hidden tide-door built by reformed pirate captain Pallon the Pious, uncover his confession of penance, rescue his lost seekers, and survive his lawful guardian!",
    totalPages: 10,
    pages: {
      1: {
        zone: "The Witch's Teeth",
        title: "Door on the Sea-Rock",
        safeRetreat: true,
        text: [
          "Surf crashes white around the black basalt fangs known as the Witch's Teeth as Grizzled Boatman Joran steadies his oar beside a barnacled sea-door. \"Three brave fool-delvers rowed out on Tuesday's ebb tide and never signaled shore,\" Joran grunts, squinting up at salt-slick stone steps.",
          "Just past the rusted threshold lies an ancient skeleton clutching a chiseled tablet reading only 'WRONGTEOUS'—pointing a bony finger toward a hairline seam in the wet masonry."
        ],
        choices: [
          { t: "Trace the carved word 'wrongteous' along the lintel to find Pallon's hidden Prayer Room latch.", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 3, passMsg: "Behind a mossy sea-shell relief clicks a dry stone panel—revealing Pallon's secret Prayer Stair!", failMsg: "Kelp slime underfoot hides the catch as cold salt-water pours down the main steps!" }, onPass: { cw: "PALLON_SECRET", xp: 20 } },
          { t: "Work the corroded brass tumbler beside the lower flood-grate with fine picks.", badge: "Lockpicking DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 2, fail: 4, passMsg: "The salt-seized bolt snaps open silently onto the upper dry confessional walk!", failMsg: "The pin shears loud as thunder—clattering metal echoes through the flooded crypt below!" }, onPass: { cw: "PALLON_SECRET", xp: 20 } },
          { t: "Step squarely down the slick tide-stairs with lantern raised.", to: 4 }
        ]
      },
      2: {
        zone: "The Sunken Confessional",
        title: "Carved Plaques of Repentance",
        text: [
          "Above low tidal marks, brass lanterns line a vaulted alcove carved from smooth alabaster. Rows of bronze plaques record Captain Pallon's final testament—sworn years after he burned his black flag and locked away his blood-stained gold until only the lawful or penitent proved worthy.",
          "At the base sits an etched copper psalm-plate: 'Speak not of plunder, speak of debt repaid before the Bronze Judge strikes.'"
        ],
        choices: [
          { t: "Decipher Pallon's nautical cipher and memorize the Pass-Vow of Repentance.", badge: "Arcana DC 11", check: { stat: "arcana", skill: "Arcana", dc: 11, pass: 3, fail: 3, passMsg: "The lawful ward-cadence locks in your memory—Pallon's guardian will hesitate before striking!", failMsg: "Salt corrosion blurs half the bronze couplet into unreadable pitting." }, onPass: { cw: "VOW_LEARNED", xp: 25 } },
          { t: "Test the weight of the sea-weathered altar rail and sound the stone for hollow chambers.", badge: "Persuasion / Insight DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 3, fail: 4, passMsg: "Reading Pallon's true remorse from every word, you deduce the exact chant that stills his golem!", failMsg: "A loose slate drops into the flooded pews below—drawing rattling laughter from the dark!" }, onPass: { cw: "VOW_LEARNED", xp: 25 } },
          { t: "Creep forward along the dry upper gallery toward the Brine-Flooded Nave.", to: 3 }
        ]
      },
      3: {
        zone: "Brine-Flooded Nave",
        title: "Whispering Pew Shadows",
        text: "Knee-deep turquoise seawater reflects flickering candle-glints across sunken oak pews. Tucked inside an empty diver's satchel clinging to a pillar sits a jar of blessed temple brine and coiled silk rope.",
        choices: [
          { t: "Wade silently behind the carved stone baptismal font to flank the drowned pirate watch!", badge: "Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 5, fail: 4, passMsg: "Slipping along the pew-shadows without a ripple, you bypass the mutineer shades to the Vestibule!", failMsg: "Your scabbard taps a floating keg—barnacle-crusted hands lunge up out of the pews!" }, onPass: { cw: "CREW_FLANKED", xp: 20 } },
          { t: "Anoint your blade in the consecrated brine before facing the Prayer Room dead!", to: 4, onChoose: { cw: "CREW_FLANKED", msg: "Blessed salt-sheen catches the lantern light along your edge!" } }
        ]
      },
      4: {
        zone: "The Prayer Room",
        title: "Drowned Pirate Shades",
        text: [
          "Green marsh-rot and clinging sea-kelp shroud a dozen skeletal buccaneers rising from the flooded pews with rusted cutlasses—old mutineers who despised Pallon's pious conversion!",
          "\"The captain locked our silver behind hymns!\" rattles their bosun through seaweed-tangled teeth. \"Take their purses instead!\""
        ],
        enemy: { name: "Pallon's Drowned Crew", desc: "Salt-rotted pirate skeletons guarding the sunken nave.", hp: 24, ac: 11, atk: 4, dmg: 4, undead: true, abilities: ["cleave", "soul_drain"], resist: ["necrotic", "cold"], vuln: ["radiant", "lightning"], xp: 60, gold: 30, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), flee: 1, weakCw: ["PALLON_SECRET", "CREW_FLANKED"] },
        choices: [
          { t: "Catch your breath beside the dry font and step into the Penance Vestibule.", to: 5, onChoose: { healHp: 6, msg: "Consecrated cool water from the stone font restores vigor (+6 HP)." } },
          { t: "Push past the shattered pews into the Penance Vestibule.", to: 5 }
        ]
      },
      5: {
        zone: "Penance Vestibule",
        title: "The Diver's Alcove & Bronze Arch",
        text: "Beside heavy sea-bronze double doors, one of the missing Tuesday divers—bruised explorer Tamsin—huddles on a dry stone plinth beside a locked oak penance-chest.",
        choices: [
          { t: "Pick the salt-crusted padlock on Tamsin's trapped chest while she points out the trip-pin.", badge: "Lockpicking DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 6, fail: 7, failDmg: 5, passMsg: "Safe! Tamsin shares dry rations and salvaged captain's coins (+45 GP)!", failMsg: "A taut bronze spring whips your wrist (-5 HP) just as the inner treasury doors part!" }, onPass: { gold: 45, xp: 20 } },
          { t: "Invoke Turn Undead or chant Pallon's lawful Pass-Vow cleanly through the bronze keyhole!", badge: "Turn Undead", reqAbility: "Turn Undead", to: 7, onChoose: { cw: "SENTINEL_STILLED", xp: 25, msg: "Sacred cadence chimes off sea-bronze—the Vault Sentinel's core runes dim with reverence!" } },
          { t: "Sear the salt-verdigris locks off with Firebolt to seize the initiative inside!", badge: "Firebolt", reqSpell: "Firebolt", to: 7, onChoose: { cw: "SENTINEL_STILLED", xp: 25, msg: "White-hot flame buckles the guardian's anchor plates before it even turns!" } },
          { t: "Escort Tamsin toward the exit stairs and step alone into Pallon's Treasury!", to: 7 }
        ]
      },
      6: {
        zone: "Pallon's Reliquary Niche",
        title: "Saved Diver's Gratitude",
        text: "Safe behind dry stone, Tamsin binds your scrapes with clean bandages and presses sea-blessed salt crystals into your pack (+10 HP, +4 MP).",
        onEnter: { healHp: 10, restoreMp: 4, items: ["sea_salt"] },
        choices: [
          { t: "Stride through the arched sea-bronze portal into Pallon's Treasury!", to: 7 }
        ]
      },
      7: {
        zone: "Pallon's Treasury",
        title: "The Pirate's Final Test",
        text: [
          "Lantern-light gleams across stacked silver bars and a crimson velvet cushion holding Captain Pallon's ceremonial cutlass. Stepping down from its marble plinth, an animated Sea-Bronze Vault Sentinel raises a halberd inscribed with vows of atonement!",
          "\"STAND BEFORE LAW AND RECKONING,\" the bronze helm booms, echoing against the sea-rock ceiling."
        ],
        enemy: { name: "Pallon's Vault Sentinel", desc: "Lawful sea-bronze guardian protecting the reformed pirate captain's hoard.", isBoss: true, hp: 28, ac: 12, atk: 5, dmg: 5, abilities: ["shield_wall", "seismic_slam", "nova"], resist: ["poison", "psychic"], vuln: ["lightning", "fire"], xp: 75, gold: 55, items: ["bq_pallon_pious_cutlass"], weakCw: ["PALLON_SECRET", "VOW_LEARNED", "SENTINEL_STILLED"] },
        choices: [
          { t: "Claim Pallon's Repentant Cutlass and haul the penance-chest up to Joran's skiff!", to: 8 }
        ]
      },
      8: {
        zone: "Open Surf",
        title: "Answer on the Rock",
        text: [
          "Sunlight warms your chilled armor as you help Tamsin aboard the waiting skiff and heave Pallon's iron-banded sea-chest onto the thwarts.",
          "Boatman Joran lets out a low whistle at the carved stone and gilded cutlass. \"Thirty winters sailors argued over the Witch's Teeth—never thought someone'd bring back both the treasure and the missing diver!\""
        ],
        choices: [
          { t: "Row back with the turning tide toward the Oakhaven coast.", to: 9 }
        ]
      },
      9: {
        zone: "Oakhaven Market",
        title: "Pirate Gold & Redeemed Vows",
        text: "Mint-stamped coins from three vanished kingdoms spill across the tavern table as Tamsin raises a mug in your honor and merchants bid eagerly on Pallon's salvaged relics.",
        choices: [
          { t: "Toast your hard-won prize and complete the adventure.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Raider of Pallon's Vault",
        text: "At low tide the Witch's Teeth sit quiet at last—Pallon's final penance paid, his drowned mutineers laid to rest, and his pious blade gleaming at your side.",
        ending: { type: "true", title: "Conqueror of Pallon's Vault", xp: 120, gold: 120, trophy: "Carved 'Wrongteous' Stone" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. THE CLARET WELLSPRING (10 PAGES • LV 3)
  // Prepared! #4
  // ==========================================================
  bk_b8_prep_3_claret: {
    id: "bk_b8_prep_3_claret",
    title: "The Claret Wellspring",
    subtitle: "The Soundless Vault & Keeper's Armor",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Brother Caelum (Temple of the Dawn)",
    summary: "Enter the sunken triangular Soundless Vault where voices die beyond five feet, tune a counter-chime against its silencing runes, defeat the spellcasting mamura piloting the Armor of the Keeper, and quench the crimson Claret Wellspring!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Vault Descent Steps",
        title: "Where Speech Dies",
        safeRetreat: true,
        text: [
          "Cold dew beads along gray limestone where Brother Caelum holds a brass lantern across a narrow sunken stair. \"No echo rises from below,\" the young acolyte mouths silently, beckoning you close enough to whisper. \"Two novice ringers vanished checking the old spring—every voice dies five paces inside the triangular door.\"",
          "Through the open stone archway glows a steady, dark ruby shimmer against fluted obelisks—no wind, no dripping water, only dead pressure against your eardrums."
        ],
        choices: [
          { t: "Examine the cracked acoustic cornice overhead for a bypass ledge.", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 3, passMsg: "A hairline seam leads along the outer dry shelf straight into an untouched masonry alcove!", failMsg: "Your palm brushes wet moss—even falling gravel strikes the floor without a sound." }, onPass: { cw: "SILENT_FLANK", xp: 25 } },
          { t: "Read the old mason chalk marks beside the jamb to spot the safer tunnel.", badge: "Survival DC 11", check: { stat: "spirit", skill: "Survival", dc: 11, pass: 2, fail: 4, passMsg: "You trace the builders' ventilation notches directly to the Acoustic Masonry Alcove!", failMsg: "Worn chalk smears clean off the damp lintel, steering you toward the main hall." }, onPass: { cw: "SILENT_FLANK", xp: 20 } },
          { t: "Use calm hand-signals and step straight through the dead silence.", to: 4 }
        ]
      },
      2: {
        zone: "Acoustic Masonry Alcove",
        title: "The Silver Tuning Chime",
        text: [
          "Tucked behind a weathered limestone baffle lies the vault-builders' dry tool niche: dusty mason wedges, dried sage bundles, and a cracked silver tuning chime that still hums softly in the palm.",
          "Whenever its edge taps marble, a crisp ring briefly punches a tiny clear bubble straight through the heavy smothering hush."
        ],
        choices: [
          { t: "Inscribe the chime's harmonic line to shatter the obelisks' silencing field.", badge: "Arcana DC 11", check: { stat: "arcana", skill: "Arcana", dc: 11, pass: 3, fail: 3, passMsg: "The silver chime resonates bright and steady—weakening the Keeper's arcane armor ahead!", failMsg: "The damping hush swallows half the note before the glyph settles." }, onPass: { cw: "RESONANT_CHIME", xp: 25 } },
          { t: "Wrap the handle in dried sage and pitch-twine so it rings cleanly under pressure.", badge: "Herbalism DC 11", check: { stat: "spirit", skill: "Herbalism", dc: 11, pass: 3, fail: 4, passMsg: "Cleverly damped at the grip, the chime rings with twice the force against silencing wards!", failMsg: "Brittle pitch cracks too soon, muffling the chime's brightest edge." }, onPass: { cw: "RESONANT_CHIME", xp: 25 } },
          { t: "Pocket the silver chime and slip quietly toward the Twin Rune Columns.", to: 3 }
        ]
      },
      3: {
        zone: "Twin Rune Columns",
        title: "Obelisks of the Hush",
        text: "Two carved basalt columns hum with crimson-violet threads spanning the cramped triangular hall. Behind them stands an empty suit of horned plate armor—its helm visor blinking faintly with amber eyes.",
        choices: [
          { t: "Creep behind the shadowed western column to catch the Keeper off-angle!", badge: "Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 5, fail: 4, passMsg: "You ghost silently past both obelisks and slip into the Broken Conduit Passage!", failMsg: "Crimson light snaps onto your boots as the horned armor clanks suddenly to life!" }, onPass: { cw: "SILENT_FLANK", xp: 25 } },
          { t: "Wedge a heavy slate mason-shim under the nearest rune obelisk's plinth!", to: 4, onChoose: { cw: "SILENT_FLANK", msg: "The obelisk tilts silently—flickering out and throwing the Keeper's guardian off balance!" } }
        ]
      },
      4: {
        zone: "Soundless Vault",
        title: "Mamura & Armor of the Keeper",
        text: [
          "Piloting a charging suit of horned plate armor from inside its hollowed ribcage, an eerie spellcasting Mamura unleashes silent violet blasts while crimson light arcs between the carved pillars!",
          "No steel rings, no battle cry escapes—only shockwaves tearing at your chest as the animated helm lowers to ram!"
        ],
        enemy: { name: "Mamura in Keeper's Armor", desc: "Eternal guardian creature wearing animated horned armor.", hp: 34, ac: 13, atk: 5, dmg: 6, abilities: ["shield_wall", "nova"], resist: ["force", "psychic"], vuln: ["lightning", "radiant"], xp: 95, gold: 55, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["SILENT_FLANK", "RESONANT_CHIME"] },
        choices: [
          { t: "Bind minor cuts behind the fallen pillar before entering the Conduit Passage.", to: 5, onChoose: { healHp: 8, msg: "A cool swallow from Caelum's flask steadies your pulse (+8 HP)." } },
          { t: "Step past the shattered horned plate into the Broken Conduit Passage.", to: 5 }
        ]
      },
      5: {
        zone: "Broken Conduit Passage",
        title: "Silent Runoff",
        text: [
          "Thin crimson trickles seep along a carved marble gutter running from the inner sanctuary. Beside a toppled incense brazier sits a tarnished silver reliquary box left locked by the vault's former priest.",
          "Ahead through a low arched door, the ruby shimmer brightens into pulsing liquid light."
        ],
        choices: [
          { t: "Pick the oxidized latch on the priest's silver reliquary box.", badge: "Lockpicking DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 6, fail: 6, failDmg: 4, passMsg: "Click! Inside gleam consecrated coins (+45 GP) beside a dry dawn-cloth!", failMsg: "A rusted ward-pin nicks your thumb (-4 HP) before the latch releases!" }, onPass: { gold: 45, xp: 20 } },
          { t: "Step silently forward to the Threshold of the Claret Font.", to: 6 }
        ]
      },
      6: {
        zone: "Threshold of the Claret Font",
        title: "Rim of Ruby Water",
        text: "At the heart of the sunken chamber, deep crimson water churns noiselessly inside an ancient rune-ringed font—every ripple casting blood-red reflections across the low dome above.",
        choices: [
          { t: "[Turn Undead] Channel crisp Dawn-radiance across the font lip to disrupt the seal!", reqSpell: "Turn Undead", badge: "Spell • Turn Undead", to: 7, onChoose: { cw: "FONT_CRACKED", xp: 35, msg: "White-gold light cracks the crimson runic rim, weakening the water horror within!" } },
          { t: "[Firebolt] Boil the outer runic seam to fracture the silencing glyph!", reqSpell: "Firebolt", badge: "Spell • Firebolt", to: 7, onChoose: { cw: "FONT_CRACKED", xp: 35, msg: "Steam erupts silently as the main glyph splits wide open!" } },
          { t: "Trace and sever the silencing sigil etched along the marble rim.", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 7, fail: 7, passMsg: "The crimson sigil flares and pops—weakening the Claret Elemental before it strikes!", failMsg: "Cold water surges over your wrist as the elemental rises in fury!" }, onPass: { cw: "FONT_CRACKED", xp: 30 } },
          { t: "Draw steel and stride into the Claret Wellspring chamber!", to: 7 }
        ]
      },
      7: {
        zone: "Claret Wellspring",
        title: "Quenching the Crimson Basin",
        text: [
          "Crimson water coils upward into a towering elemental horror—slag-red eddies spinning around a pulsing ruby core!",
          "Slamming noiseless fists against the marble floor, the Claret Wellspring Elemental surges forward to guard its profane font!"
        ],
        enemy: { name: "Claret Wellspring Elemental", desc: "Churning crimson water-horror guarding the ritual font.", isBoss: true, hp: 36, ac: 13, atk: 6, dmg: 6, abilities: ["cleave", "poison_spit", "nova"], resist: ["fire", "poison", "bludgeoning"], vuln: ["cold", "lightning"], xp: 105, gold: 65, items: rollRandomLoot(["weapon", "accessory"], 1, "rare"), weakCw: ["RESONANT_CHIME", "FONT_CRACKED"] },
        choices: [
          { t: "Seal the broken ruby core inside a consecrated glass vial!", to: 8 }
        ]
      },
      8: {
        zone: "Vault Threshold",
        title: "Voices Restored",
        text: [
          "With a sudden musical rush, sound floods back through the vault—dripping water, echoing boots, and the crisp splash of clear mountain spring water flushing the basin clean!",
          "Brother Caelum hurries down the limestone steps beaming in relief, wrapping your bruised knuckles in cool blessed linen (+10 HP)."
        ],
        onEnter: { healHp: 10, msg: "Pure spring water and Caelum's linen bandage restore +10 HP!" },
        choices: [
          { t: "Carry the ruby vial up to the Temple of the Dawn.", to: 9 }
        ]
      },
      9: {
        zone: "Temple of the Dawn",
        title: "Wellspring Blessed",
        text: "Dawn-priests sing soft hymns over the purified water, rewarding your quiet courage with consecrated gold and marking the sunken spring safe for pilgrims once more.",
        choices: [
          { t: "Finish the adventure.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Purifier of the Claret Wellspring",
        text: "The Soundless Vault is broken forever, echoing once again with clean living water.",
        ending: { type: "true", title: "Breaker of the Soundless Vault", xp: 145, gold: 135, trophy: "Ruby Wellspring Vial" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. THE ROOM WITH FIVE CORNERS (10 PAGES • LV 4)
  // Prepared! #5
  // ==========================================================
  bk_b8_prep_4_five_corners: {
    id: "bk_b8_prep_4_five_corners",
    title: "The Room with Five Corners",
    subtitle: "Street Gang Hideout & Planar Portal",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Watch-Sergeant Vane (Town Square)",
    summary: "Raid a cramped tenement smelling of ozone and chalk, track down crates of shimmering white powder, defeat gang boss Emit and an alien emissary of Xlrieh'oc inside an impossible five-cornered room, and claim the diamond-set compass!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Tenement Alley",
        title: "Ozone Behind the Shutters",
        safeRetreat: true,
        text: [
          "Rain beads along Watch-Sergeant Vane's iron pauldrons as he jerks his chin toward a leaning brick tenement down a tight cobbled lane. \"Emit's crew hasn't fenced a single silver spoon all month,\" Vane mutters grimly. \"Nothing but nailed pine crates humming like lightning-glass—and two watchmen who peeked inside came out counting corners wrong!\"",
          "Above the sagging lintel, faint blue-white chalk dust drifts softly down from an unlit attic gable."
        ],
        choices: [
          { t: "Inspect the crooked roof-eave shadows and side alley for a flank entry.", badge: "Perception DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 2, fail: 3, passMsg: "A warped cellar bulkhead drops right beneath Emit's powder storeroom—unwatched!", failMsg: "Your eye catches wrong angles in the brick eaves, sending a sharp prickle behind your brow." }, onPass: { cw: "ALLEY_FLANK", xp: 30 } },
          { t: "Attune your senses to the ozone hum leaking beneath the oak door.", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 2, fail: 4, passMsg: "An extra spatial fold! Someone pinned a fifth corner inside ordinary brick walls!", failMsg: "The crooked resonance twists your balance as heavy boots clump inside." }, onPass: { cw: "FIFTH_ANGLE_SEEN", xp: 30 } },
          { t: "Kick the warped front latch open and storm inside!", to: 4 }
        ]
      },
      2: {
        zone: "Tenement Powder Storeroom",
        title: "Crates of White Powder",
        text: [
          "Stacked beneath sagging beams sit split pine crates overflowing with cold, shimmering white powder—not sugar or flour, for every grain drifts slightly sideways toward the back stairwell.",
          "Chalked across the floorboards is a crisp five-sided diagram marked with unfamiliar astral compass ticks."
        ],
        choices: [
          { t: "Study the five-sided chalk diagram to expose the hidden planar anchor.", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 3, fail: 3, passMsg: "You spot where the fifth angle joins the outer void—giving you a clean strike against Emit's rift!", failMsg: "The impossible lines swim before your eyes before you can copy the hinge-rune." }, onPass: { cw: "FIFTH_ANGLE_SEEN", xp: 30 } },
          { t: "Disarm the salt-glass tripwire beneath the side crate and salvage the coin sack.", badge: "Detect Traps / Lockpicking DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 3, fail: 4, passMsg: "Snip! You silence the alarm-glass cleanly and pocket +40 GP in fence-coin!", failMsg: "Glass shatters sharp against the pine planks, ringing straight upstairs!" }, onPass: { gold: 40, xp: 30 } },
          { t: "Step past the shimmering crates into the Crooked Hallway.", to: 3 }
        ]
      },
      3: {
        zone: "Crooked Hallway",
        title: "Angles That Bend",
        text: "The tenement hallway tilts imperceptibly inward, squeezing shadow against baseboard. Ahead by the back stair crouch glazed-eyed gang enforcers dusting pale powder across iron cudgels.",
        choices: [
          { t: "Slip along the warped skirting shadow to bypass or ambush the gang lookout!", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 5, fail: 4, passMsg: "You glide silently past the muttering enforcers straight to Emit's Back-Room Ledger!", failMsg: "A bent floorboard pops loud—wild eyes snap straight down the crooked hall!" }, onPass: { cw: "THUGS_FLANKED", xp: 30 } },
          { t: "Tip an open powder barrel down the tilted hall to blind the lookout crew!", to: 4, onChoose: { cw: "THUGS_FLANKED", msg: "POOF! Shimmering white dust swallows the landing, coughing enforcers stumbling blind!" } }
        ]
      },
      4: {
        zone: "Back-Alley Hideout",
        title: "Powder-Glazed Enforcers",
        text: [
          "Wide-eyed street toughs rush out of the haze swinging hooked cudgels and coughing clouds of chalky ozone-powder!",
          "\"Emit says nobody leaves counting to five!\" a hoarse bruiser snarls as his blade flickers slightly double in the bent light."
        ],
        enemy: { name: "Powder-Glazed Gang Enforcers", desc: "Planar-addled street thugs guarding Emit's hideout.", hp: 38, ac: 13, atk: 6, dmg: 6, abilities: ["cleave", "poison_spit"], resist: ["psychic"], vuln: ["fire", "radiant"], xp: 105, gold: 55, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["ALLEY_FLANK", "THUGS_FLANKED"] },
        choices: [
          { t: "Brush the stinging dust from your eyes and inspect Emit's Back-Room Ledger.", to: 5, onChoose: { healHp: 8, msg: "A sharp breath of clean alley rain steadies your pulse (+8 HP)." } },
          { t: "Step through the warped back doorframe toward Emit's Back-Room Ledger.", to: 5 }
        ]
      },
      5: {
        zone: "Emit's Back-Room Ledger",
        title: "Five Cardinal Bearings",
        text: [
          "Scattered across a split oak desk lie delivery ledgers bearing compass roses with FIVE needle arms—North, East, South, West, and a jagged violet arrow labeled only *Beyond*.",
          "Under the desk sits a brass-locked strongbox ticking softly in time with the hum beyond the curtain."
        ],
        choices: [
          { t: "Pick the brass-locked strongbox under Emit's skewed desk.", badge: "Lockpicking DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 6, fail: 6, failDmg: 5, passMsg: "Click! You lift +55 GP in untarnished gold before slipping toward the fifth corner!", failMsg: "A static shock bites your picks (-5 HP) before the hasp pops open!" }, onPass: { gold: 55, xp: 25 } },
          { t: "Part the heavy velvet curtain onto the Threshold of the Fifth Corner.", to: 6 }
        ]
      },
      6: {
        zone: "Threshold of the Fifth Corner",
        title: "One Angle Too Many",
        text: "Four ordinary plaster walls impossibly join at FIVE crisp right angles! Inside the extra silver-lined seam hovers gang boss Emit, clutching a dazzling gold-and-diamond compass pulsing softly while pale tentacles uncoil out of the wallpaper.",
        choices: [
          { t: "[Firebolt] Scorch the shimmering chalk hinge anchoring the fifth angle!", reqSpell: "Firebolt", badge: "Spell • Firebolt", to: 7, onChoose: { cw: "RIFT_UNSTABLE", xp: 40, msg: "Roaring fire snaps the planar chalk seam, destabilizing the emissary's footing!" } },
          { t: "[Turn Undead] Flood the impossible corner with crisp radiant light!", reqSpell: "Turn Undead", badge: "Spell • Turn Undead", to: 7, onChoose: { cw: "RIFT_UNSTABLE", xp: 40, msg: "Pure dawn-light blisters the pale tentacles back inside the fifth angle!" } },
          { t: "Scrape through the pulsing chalk seam to disrupt the fifth angle before charging!", badge: "Arcana DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 7, fail: 7, passMsg: "The extra angle shudders and narrows—crippling Xlrieh'oc's aspect!", failMsg: "Cold static throws sparks across your cuff as Emit shouts a warning!" }, onPass: { cw: "RIFT_UNSTABLE", xp: 35 } },
          { t: "Burst straight into the five-cornered room with steel drawn!", to: 7 }
        ]
      },
      7: {
        zone: "The Five-Cornered Room",
        title: "Emit & The Planar Emissary",
        text: [
          "Gang leader Emit raises the spinning gold-and-diamond compass with manic triumph as a tentacled aspect of Xlrieh'oc lunges straight out of the fifth right-angled wall!",
          "\"Count the corners if you dare!\" Emit laughs, his voice echoing oddly from behind your own shoulder!"
        ],
        enemy: { name: "Emit & Aspect of Xlrieh'oc", desc: "Planar-touched street boss and alien portal-horror.", isBoss: true, hp: 46, ac: 14, atk: 7, dmg: 7, abilities: ["nova", "soul_drain", "summon_minion"], resist: ["psychic", "cold"], vuln: ["radiant", "fire"], xp: 145, gold: 90, items: ["bq_fifth_corner_compass"], weakCw: ["FIFTH_ANGLE_SEEN", "RIFT_UNSTABLE"] },
        choices: [
          { t: "Smash the humming powder crates and snap the fifth corner shut!", to: 8 }
        ]
      },
      8: {
        zone: "Normal Tenement",
        title: "Four Corners Again",
        text: [
          "With a sharp breathless pop, the impossible fifth corner folds flat into ordinary damp plaster—spilling crisp blue light and settling into a dusty four-walled storeroom.",
          "At your feet rests Emit's diamond-set compass, its needle spinning softly toward nowhere shown on any mortal map."
        ],
        choices: [
          { t: "Bring the compass and closed-rift report out to Watch-Sergeant Vane.", to: 9 }
        ]
      },
      9: {
        zone: "Watch House & Guildhall",
        title: "A Fifth Direction",
        text: "Watch-Sergeant Vane counts out your full bounty with visible relief that the eerie white powder is gone—while Oakhaven's Guild arcanists gather hushed around the compass needle still pointing softly off the edge of their brass star-charts.",
        choices: [
          { t: "Complete the adventure.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Sealer of the Fifth Corner",
        text: "You closed Xlrieh'oc's back-alley rift before anything worse stepped through.",
        ending: { type: "true", title: "Warden of the Fifth Corner", xp: 180, gold: 170, trophy: "Five-Sided Brass Key" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. UPON THE ICEBOUND TERRACE (10 PAGES • LV 6)
  // ==========================================================
  bk_b8_prep_5_icebound: {
    id: "bk_b8_prep_5_icebound",
    title: "Upon the Icebound Terrace",
    subtitle: "Gorol's Outpost & White Dragon Halicix",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Northern Explorer Vladimir (Rusty Flagon Tavern)",
    summary: "Journey north from Gorol's Outpost to ancient glacial ruins where rogue ice-mage Oithois and his ice mephits have ripped open a planar gate—accidentally dragging furious white dragon Halicix onto the Icebound Terrace!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Gorol's Outpost • Northern Trail",
        title: "The Blue Blizzard",
        safeRetreat: true,
        text: [
          "Three bitter days north of Gorol's Outpost, howling winds scourge the jagged spine of the glacier while unnatural indigo lightning forks upward from the ancient frost-carved pillars of the Icebound Terrace. Explorer Vladimir's tattered crimson trail-pennants snap wildly against the ice-sheet, marking the perilous ascent.",
          "\"Stop right below the lip,\" Vladimir rasped before you left the timber stockade. \"Oithois went mad chasing the Old Frost Gate—now the whole ridge shrieks like shattered glass and nothing living sleeps beneath that sky.\""
        ],
        choices: [
          { t: "Read the wind-packed snow ridges to pick a sheltered leeward approach.", badge: "Survival DC 13", check: { stat: "spirit", skill: "Survival", dc: 13, pass: 7, fail: 7, failDmg: 4, passMsg: "You trace a wind-cut leeward ledge right below the ruins, arriving warm and alert!", failMsg: "Biting sleet lashes your cloak as you slog through waist-deep drifts (-4 HP)!" }, onPass: { cw: "GLACIER_TRAIL", xp: 25 } },
          { t: "Brew warming pine-resin tonic before climbing into the blizzard.", reqSkill: "Herbalism", badge: "Herbalism", to: 7, onChoose: { cw: "GLACIER_TRAIL", items: ["health_potion"], msg: "Warmed your blood against the frost and packed a fresh Healing Potion!" } },
          { t: "Push straight up the wind-whipped glacial steps toward the glowing ruins!", to: 7 }
        ]
      },
      2: {
        zone: "Icebound Terrace",
        title: "Oithois & The Frost Gate",
        text: [
          "Sapphire lightning snaps wildly across the ice-slicked flagstones as rogue conjurer Oithois screams frantic syllables over his collapsing circle, hurling razor-sharp icicle volleys to keep the rift wide.",
          "Above the fractured arch, the furious white dragon Halicix unfurls frost-rimmed wings across the indigo storm—roaring a shattering glacial gale that threatens to hurl mage, gate, and party alike into the chasm below!"
        ],
        enemy: { name: "Oithois & White Dragon Halicix", desc: "Reckless frost-conjurer and enraged white dragon on the glacier.", isBoss: true, hp: 66, ac: 15, atk: 8, dmg: 9, abilities: ["breath", "seismic_slam", "nova"], resist: ["cold", "force"], vuln: ["fire", "lightning"], xp: 215, gold: 145, items: ["bq_halicix_frost_scale"], weakCw: ["HALICIX_PARLEY", "PYLON_SHATTERED", "GLACIER_TRAIL"] },
        choices: [
          { t: "Dive behind a frost-carved pillar as the collapsing gate unleashes one final blizzard blast!", to: 3 }
        ]
      },
      3: {
        zone: "Quiet Glacier",
        title: "Gate Sealed",
        text: [
          "With a crystalline thunderclap loud enough to crack frozen lakes a mile below, the swirling sapphire portal implodes into harmless drifting snow—dragging the exhausted white dragon roaring backward through the sealing rift before the last rune fades dark.",
          "Sudden silence settles across the sun-streaked ridge. Amidst Oithois's shattered iron astrolabe you gather pale northern gems worth 50 GP and catch your breath against a wind-sheltered stone."
        ],
        onEnter: { gold: 50, healHp: 12, msg: "Claimed 50 GP in glacial gems and steadied your vigor (+12 HP)!" },
        choices: [
          { t: "Trek back down the quiet glacier toward Gorol's Outpost.", to: 4 }
        ]
      },
      4: {
        zone: "Gorol's Outpost",
        title: "Warm Fire & Coin",
        text: [
          "Cedar logs roar merrily inside Gorol's timber hall as frost melts slowly from your pauldrons onto clean scrubbed flagstones. Garrison Captain Marek pours thick steaming broth while Explorer Vladimir shakes his head in disbelief over your account of the white wyrm.",
          "\"You saved every caravan north of the river,\" Marek declares, pressing a heavy waxed leather purse into your palm. \"That ridge stays quiet now, thanks to steady steel.\""
        ],
        choices: [
          { t: "Take the southbound sleigh road back to Oakhaven.", to: 5 }
        ]
      },
      5: {
        zone: "Oakhaven Tavern",
        title: "Frost-Touched",
        text: [
          "Back beside the Rusty Flagon's crackling hearth, steaming spiced cider never tasted finer. Every patron leans in closer as you lay Oithois's cracked sapphire gate-rune upon the scarred oak bar, frost still clinging stubbornly to its jagged seams.",
          "\"To the heroes who told a white dragon where to turn his breath!\" Vladimir laughs, lifting his pewter tankard high toward the soot-warmed rafters."
        ],
        choices: [
          { t: "Claim your frontier honors!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Victor of the Icebound Terrace",
        text: "You broke Oithois's planar blizzard, survived the wrath of white dragon Halicix, and sealed the ancient frost gate atop the Icebound Terrace—leaving Gorol's Outpost safe beneath clear winter skies.",
        ending: { type: "true", title: "Hero of the Icebound Terrace", xp: 250, gold: 240, trophy: "Glacial Gate-Rune" },
        choices: []
      },
      7: {
        zone: "Lower Terrace • Frost-Carved Arch",
        title: "Oithois's Ice Mephits",
        text: [
          "At the broken limestone archway guarding the upper terrace, brittle icicles rattle overhead like drawn chimes as three cackling Glacial Ice Mephits tumble down from frost-caked statues.",
          "\"No feet on the master's stairs!\" they shriek in unison, darting sideways on pale crystalline wings to hurl slicing sheets of sleet across your path."
        ],
        enemy: { name: "Glacial Ice Mephits", desc: "Spiteful frost elementals summoned to guard Oithois's gate.", hp: 44, ac: 14, atk: 6, dmg: 7, abilities: ["breath", "nova"], resist: ["cold"], vuln: ["fire", "bludgeoning"], xp: 125, gold: 55, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["GLACIER_TRAIL"] },
        choices: [
          { t: "Climb the final frosted steps to the rim of the Icebound Terrace.", to: 8 }
        ]
      },
      8: {
        zone: "Icebound Terrace Overlook",
        title: "Rift in the Blizzard",
        text: [
          "Beyond the fallen columns, rogue conjurer Oithois chants wildly before a towering blue portal—just as colossal white dragon Halicix rips halfway through the frost-curtain, roaring furiously at the chains of magic dragging him from his glacial lair!",
          "To the west pulses a tall sapphire Anchor Pylon feeding the storm; to the east rests Vladimir's overturned advance scout sled half-buried in packed snow."
        ],
        choices: [
          { t: "Shout to Halicix that Oithois—not you—trapped him, turning the wyrm's fury on the mage!", badge: "Persuasion DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 2, fail: 2, passMsg: "Snarling in sudden recognition, Halicix blasts Oithois's wards with freezing fury before wheeling back!", failMsg: "Blinded by rage, the dragon sweeps freezing gale across everyone on the terrace!" }, onPass: { cw: "HALICIX_PARLEY", xp: 30 } },
          { t: "Slip to the Western Anchor Pylon to disrupt Oithois's planar tether.", to: 9 },
          { t: "Search Vladimir's overturned scout sled buried in the eastern snowdrift.", to: 10 },
          { t: "Charge straight onto the terrace to end Oithois's ritual!", to: 2 }
        ]
      },
      9: {
        zone: "Western Anchor Pylon",
        title: "The Planar Tether",
        text: [
          "A towering basalt obelisk inlaid with humming sapphire veins draws shrieking frozen air straight across the terrace into Oithois's gate, thickening his shimmering frost-wards with every pulse.",
          "Hairline cracks spiderweb across its lower glyph—just wide enough for a steady counter-rune or one crushing blow."
        ],
        choices: [
          { t: "Reverse the sapphire binding glyph with Arcana to starve the frost gate!", badge: "Arcana DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 8, fail: 8, failDmg: 6, passMsg: "The obelisk cracks with a sharp chime—draining Oithois's blizzard wards!", failMsg: "Sub-zero lightning snaps across your knuckles (-6 HP)!" }, onPass: { cw: "PYLON_SHATTERED", xp: 35 } },
          { t: "Smash the sapphire core outright and charge onto the terrace!", badge: "Might / Athletics DC 13", check: { stat: "might", skill: "Athletics", dc: 13, pass: 2, fail: 8, failDmg: 5, passMsg: "Sapphire shards explode across the snow as you bound onto the terrace!", failMsg: "Frost-burn numbs your grip (-5 HP) before you step back!" }, onPass: { cw: "PYLON_SHATTERED", xp: 30 } },
          { t: "Withdraw back to the terrace overlook.", to: 8 }
        ]
      },
      10: {
        zone: "Snowdrift Shelter",
        title: "Vladimir's Lost Sled",
        text: [
          "Half-buried beneath wind-packed snow rests the shattered supply sled of Vladimir's advance scouts, lashed canvas stiff as sheet-iron. Inside the splintered frame sits an iron expedition lockbox rimed thick with pale glacier frost.",
          "The scratched brass tag on the lid still reads 'EMERGENCY — GOROL RIDGE' in neat surveyor's strokes."
        ],
        choices: [
          { t: "Thaw and pick the frozen expedition lockbox.", badge: "Lockpicking / Perception DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 8, fail: 8, failDmg: 2, passMsg: "The iced tumbler pops free—you salvage 60 GP, a Healing Potion, and a Pitch Torch!", failMsg: "Bitter cold nips your fingers (-2 HP) as the frozen lock refuses to budge." }, onPass: { gold: 60, items: ["health_potion", "torch"] } },
          { t: "Return to the terrace overlook.", to: 8 }
        ]
      }
    }
  },

  // ==========================================================
  // 12. IN ITS HORRID WAKE (6 PAGES • LV 7)
  // Prepared! #7
  // ==========================================================
  bk_b8_prep_6_horrid_wake: {
    id: "bk_b8_prep_6_horrid_wake",
    title: "In Its Horrid Wake",
    subtitle: "Blighted Trail of an Abyssal Behemoth",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Ranger-Captain Rowan (Oakhaven Outskirts)",
    summary: "Track a monstrous planar scavenger carving a thirty-foot swath of blackened turf across the Emerald Heartland—rescue wounded rangers, neutralize its spawning slime-pools, and slay the Abyssal Wake-Ravager before it reaches the valley farms.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Blackened Trail",
        title: "Earth Scorched to Ash",
        safeRetreat: true,
        text: [
          "A thirty-foot-wide furrow of blistered oak roots and smoking violet tar slices clean across the grassy borderlands! Beside an overturned ranger supply cart, Tracker Brenna waves you low behind a granite boulder with a bloodstained cloak.",
          "\"Stay clear of the oily puddles!\" Brenna hisses, pointing toward mutated hounds pacing the cindered trench. \"Every drop that beast drips hatches fresh crawlers—and its trail heads straight toward Miller's valley pastures!\""
        ],
        choices: [
          { t: "Read the depth and acid-scorch spacing of the hoof-craters before advancing.", badge: "Survival DC 13", check: { stat: "spirit", skill: "Survival", dc: 13, pass: 2, fail: 2, passMsg: "Its left rear tendon drags heavily—aim for its scorched flank when you close in!", failMsg: "The noxious tar fumes mask the beast's exact stride as you move up." }, onPass: { cw: "STRIDE_STUDIED", xp: 30 } },
          { t: "Creep along the leeward pine ridge to flank the pack guarding the blackened trench.", badge: "Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 3, fail: 2, passMsg: "Moving silently downwind, you bypass the outer scavengers cleanly and drop to the Poisoned Creek!", failMsg: "Cindered twigs snap underfoot—scavengers erupt from the oily trench!" }, onPass: { cw: "SCAVENGERS_FLANKED", xp: 45 } },
          { t: "Draw steel alongside Brenna and clear the Wake-Blighted Scavengers here!", to: 2 }
        ]
      },
      2: {
        zone: "Blackened Trail",
        title: "Wake-Blighted Scavengers",
        text: "Chittering **Carrion Crawlers** and tar-slick hounds burst straight out of the smoking trench with dripping mandibles!",
        enemy: { name: "Wake-Blighted Scavengers", desc: "Mutated beasts spawned from the behemoth's toxic trail.", hp: 58, ac: 15, atk: 8, dmg: 9, abilities: ["poison_spit", "cleave"], resist: ["poison", "acid"], vuln: ["fire", "radiant"], xp: 175, gold: 80, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["STRIDE_STUDIED"] },
        choices: [
          { t: "Gather Brenna's spare quicklime flasks before pushing ahead to the Poisoned Creek.", to: 3, onChoose: { cw: "RANGER_LIME", healHp: 8, msg: "Brenna tosses you quicklime neutralizing powder and bandages (+8 HP)!" } }
        ]
      },
      3: {
        zone: "Poisoned Creek Ford",
        title: "Oil on the Current",
        text: "Down in the shallow creek bed, oily purple ichor pools against a splintered timber dam, threatening to poison downstream wells—while an injured courier wagon lies half-tipped onto the gravel bank.",
        choices: [
          { t: "Gather clean riverbank sweetgrass and crush Brenna's herbs to brew quick field-antitoxins.", badge: "Herbalism DC 14", check: { stat: "spirit", skill: "Herbalism", dc: 14, pass: 4, fail: 4, passMsg: "Crisp green poultices protect your lungs against the abyssal miasma (+14 HP, +4 MP)!", failMsg: "The sour fumes sting your eyes as you salvage what dry herbs remain." }, onPass: { cw: "MIASMA_WARD", healHp: 14, restoreMp: 4 } },
          { t: "Ignite the trapped violet oil slick against the logjam with Firebolt before it reaches the farms!", badge: "Firebolt", reqSpell: "Firebolt", to: 4, onChoose: { cw: "SLICK_BURNED", xp: 45, msg: "A sharp roar of cleansing flame burns the creek pure in three heartbeats!" } },
          { t: "Lever the locked courier chest out from beneath the overturned creekside wagon.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 4, fail: 4, passMsg: "Inside sit silver crown-pieces and an iron flask of cold-spring tonic (+85 GP)!", failMsg: "The rusted clasp snaps—no time to pry further before the ridge shakes." }, onPass: { gold: 85, xp: 30 } },
          { t: "Ford the creek quickly along the stepping stones toward the Ash-Choked Hollow.", to: 4 }
        ]
      },
      4: {
        zone: "Ash-Choked Hollow",
        title: "Nest of Cyst-Sacks",
        text: "Halfway up the rocky shelf, the behemoth paused to shed three pulsing, translucent violet egg-sacks along a limestone overhang! Inside the largest sac thrashes an unhatched planar broodling, while loose boulders teeter directly above the ravine trail below.",
        choices: [
          { t: "Spot the hairline fault in the shale shelf where boulders could drop straight into the ravine below.", badge: "Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 5, fail: 6, passMsg: "One wedge-stone holds three tons of granite poised cleanly over the ravine throat!", failMsg: "Only loose gravel lines the rim before heavy footsteps thunder ahead." }, onPass: { cw: "BOULDER_DROP_READY" } },
          { t: "Splice arcane resonance into the pulsing violet cysts to implode the brood safely.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 6, fail: 6, failDmg: 7, passMsg: "The unstable abyssal frequency shatters all three cyst-sacks in silence (+45 XP)!", failMsg: "Acetic mist bursts across your gauntlets (-7 HP) before the sacs rupture!" }, onPass: { cw: "BROOD_PURGED", xp: 45 } },
          { t: "Crack open the limestone fissure quickly and climb up toward the Overlook Rim.", to: 6 }
        ]
      },
      5: {
        zone: "Overlook Shelf",
        title: "Rigging the Rockslide",
        text: "Using Brenna's iron piton and rope, you wedge the boulder-fault at a hair-trigger angle directly above the Shattered Ravine floor. One tug when the behemoth bellows below will bring the cliff down square on its spine!",
        onEnter: { cw: "RAVINE_TRAP_ARMED", xp: 30, msg: "Hair-trigger rockslide rigged directly above the Shattered Ravine!" },
        choices: [
          { t: "Drop quietly down to the ravine rim above the Shattered Ravine!", to: 6 }
        ]
      },
      6: {
        zone: "Upper Ravine Rim",
        title: "Tracker's Vantage",
        text: "Thick yellow smoke billows up from the Shattered Ravine fifty yards ahead. Through the haze, you see the behemoth smashing boulders as it scents livestock in the valley pastures just beyond the pass.",
        choices: [
          { t: "Shoulder aside a toppled lightning-struck oak to reach the high ravine ledge for a plunging strike.", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 7, fail: 7, passMsg: "Muscles straining, you clear the high ledge—gaining crystal-clear striking height!", failMsg: "Splinters snag your boots, forcing you onto the lower ravine slope." }, onPass: { cw: "HIGH_VANTAGE", xp: 35 } },
          { t: "Steady your shield and charge straight down into the Shattered Ravine!", to: 7 }
        ]
      },
      7: {
        zone: "Shattered Ravine",
        title: "The Abyssal Wake-Ravager",
        text: [
          "Churning topsoil into steaming green-violet sludge, the towering **Abyssal Wake-Ravager** spins its scarred obsidian-plated head toward you with an earth-rattling roar!",
          "Blackened horns drip caustic bile across the fractured rocks—hold the ravine and shatter its planar hide before it breaks through to the valley farms!"
        ],
        enemy: { name: "Abyssal Wake-Ravager", desc: "Colossal planar beast leaving toxic ruin wherever it treads.", hp: 86, ac: 16, atk: 10, dmg: 11, isBoss: true, abilities: ["breath", "cleave", "poison_spit"], resist: ["poison", "acid"], vuln: ["fire", "radiant"], xp: 310, gold: 195, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["STRIDE_STUDIED", "RANGER_LIME", "RAVINE_TRAP_ARMED", "HIGH_VANTAGE", "BROOD_PURGED"] },
        choices: [
          { t: "Scatter quicklime over the pooling bile and pry loose its acid-etched horn!", to: 8 }
        ]
      },
      8: {
        zone: "Shattered Ravine",
        title: "Silence Over the Ridge",
        text: "The monstrous frame collapses with a shudder that cracks the ravine floor. Within moments, the violet steam thins cleanly, revealing bright pasture grass untouched just half a mile below.",
        choices: [
          { t: "Examine a strange crystalline stomach-stone glinting beside the fallen ravager.", badge: "Arcana DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 9, fail: 9, passMsg: "You harvest a stable alchemical rift-crystal (+65 GP, +3 MP)!", failMsg: "The unstable shard crumbles to inert gray sand in your palm." }, onPass: { gold: 65, restoreMp: 3 } },
          { t: "Bind your wounds and climb to the Valley Overlook to signal Brenna and the farmers.", to: 9, onChoose: { healHp: 12, msg: "Caught your breath in the clear valley breeze (+12 HP)!" } }
        ]
      },
      9: {
        zone: "Valley Overlook",
        title: "Pastures Spared",
        text: [
          "Far below the limestone cliff, wooden farmsteads and sheep pastures lie green and whole beneath afternoon sunlight. Tracker Brenna and Ranger-Captain Rowan ride up the ridge trail with a team of local druids carrying cedar saplings and salt-ash.",
          "\"By the Hearth—you cut it off before a single acre burned!\" Rowan salutes sharply. \"The valley elders pooled every silver crown in the bailiff's chest for whichever hunter brought down that horror.\""
        ],
        choices: [
          { t: "Ask Rowan for a ranger supply requisition alongside the bounty for the creek cleanup.", badge: "Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 10, fail: 10, passMsg: "Rowan nods and hands over a sealed ranger bonus pouch (+60 GP)!", failMsg: "Rowan promises fresh mounts whenever you ride past Miller's Crossing." }, onPass: { gold: 60 } },
          { t: "Accept the frontier rangers' thanks and watch the druids bless the scarred ground.", to: 10 }
        ]
      },
      10: {
        zone: "Blackened Trail Restored",
        title: "Salt, Cedar & New Grass",
        text: "Rowan's druids kneel along the rim of the scorched trench, pressing silver-dusted acorns into clean black loam until pale green shoots already stir through the warm earth.",
        choices: [
          { t: "Complete the hunt and claim the Acid-Etched Behemoth Horn.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Stalker of the Horrid Wake",
        text: "The Abyssal Wake-Ravager is slain, the creek runs clear, and the valley harvests stand safe for another season.",
        ending: { type: "true", title: "Slayer of the Wake-Ravager", xp: 325, gold: 280, trophy: "Acid-Etched Behemoth Horn" },
        choices: []
      }
    }
  }
});
