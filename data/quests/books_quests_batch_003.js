/* ============================================================
   BOOK QUESTS — BATCH 003 (12 Quests)
   Source: Book of Lairs - Revised (Kobold Press) — Lairs 1–12
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. THE RIVERFRONT RAT GANG (10 PAGES • LV 1)
  // ==========================================================
  bk_bol_01_rat_gang: {
    id: "bk_bol_01_rat_gang",
    title: "The Riverfront Rat Gang",
    subtitle: "Abandoned Dockyards & Ratfolk Den",
    difficulty: "Easy",
    recommendedLevel: 1,
    autoDiscover: false,
    discoverySource: "Watch Captain's Quiet Request (Town Square)",
    summary: "Clear the ratfolk gang, wharflings, and sly doppelrat boss Matimer infesting the rotting riverfront dockyards—infiltrate their intact warehouse from the drains or rafters, and recover the Watch Captain's stolen parade helmet discreetly.",
    totalPages: 10,
    pages: {
      1: {
        zone: "Old Dockyards",
        title: "Rotting Upper Walkway",
        safeRetreat: true,
        text: "Pale river-mist curls beneath the sagging cedar piers of Oakhaven's abandoned lower dockyards, where barnacled pilings groan above slow brown water. Somewhere inside these moldering warehouses hides the ratfolk gang that pilfered the Watch Captain's prized parade helmet—and weakened planks creak ominously over gaping drops ahead.",
        choices: [
          { t: "Scan the rotting planks for weak joists and rat-snares before stepping out.", badge: "Perception DC 10", check: { stat: "spirit", skill: "Perception", dc: 10, pass: 2, fail: 2, failDmg: 3, passMsg: "You sidestep every rotted plank and spot the wharflings' ambush ahead (PIER_SCOUTED)!", failMsg: "A damp plank snaps—you crash onto the lower walkway (-3 HP)!" }, onPass: { cw: "PIER_SCOUTED", xp: 15 } },
          { t: "Balance along the sturdy outer mooring-beam silently.", badge: "Stealth DC 10", check: { stat: "agility", skill: "Stealth", dc: 10, pass: 2, fail: 2, passMsg: "You glide silently above the muddy alley without alerting the lookouts (PIER_SCOUTED)!", failMsg: "Your boot scrapes a loose iron cleat, bringing chittering shapes rushing out!" }, onPass: { cw: "PIER_SCOUTED", xp: 15 } },
          { t: "Vault across the warehouse rubble straight into the Rat-Filled Alley.", to: 2 }
        ]
      },
      2: {
        zone: "Rat-Filled Alley",
        title: "Wharfling Ambush",
        text: "Wedged between two collapsed customs sheds, heaps of damp sailcloth and crates suddenly erupt as chittering wharflings and oversized dock-rats swarm out waving rusty shivs!",
        enemy: { name: "Wharflings & Dock Rats", desc: "Scrappy rat-kin scavengers defending their alley.", hp: 16, ac: 10, atk: 3, dmg: 3, abilities: ["poison_spit", "cleave"], resist: ["poison"], vuln: ["fire"], xp: 35, gold: 15, items: rollRandomLoot(["consumable", "material"], 1, "common"), flee: 1, weakCw: ["PIER_SCOUTED"] },
        choices: [
          { t: "Approach the last intact riverside warehouse where lantern-light flickers.", to: 8 }
        ]
      },
      3: {
        zone: "Intact Warehouse",
        title: "Matimer's Hoard",
        text: "Swaying oil lanterns glitter over heaps of stolen brass keys, tarnished silverware, and the Watch Captain's polished parade helmet perched atop a barrel. Dropping nimbly from the shadows steps Matimer—a sly, shape-shifting doppelrat flanked by grinning ratfolk cutpurses!",
        enemy: { name: "Matimer the Doppelrat", desc: "Sly shape-shifting ratfolk gang boss.", hp: 21, ac: 11, atk: 4, dmg: 4, isBoss: true, abilities: ["summon_minion", "poison_spit", "cleave"], resist: ["poison", "psychic"], vuln: ["radiant", "fire"], xp: 55, gold: 40, items: rollRandomLoot(["valuable", "consumable"], 1, "uncommon"), weakCw: ["PIER_SCOUTED", "RAT_BANE", "RAFTER_DROP"] },
        choices: [
          { t: "Claim the Watch Captain's parade helmet and the brass postern gate key.", to: 4, onChoose: { gold: 35, cw: "PARADE_HELM_FOUND", msg: "Recovered the parade helmet and 35 GP in silver trinkets!" } }
        ]
      },
      4: {
        zone: "Lower Pier",
        title: "Guild Whispers",
        text: "Stepping out onto the cool lower pier to catch your breath (+6 HP), you leaf through Matimer's damp ledger: a thieves' guild target list and a heavy brass key to the town's postern gate. Returning the watch helmet without a word to the gossips will earn the captain's lasting trust.",
        onEnter: { healHp: 6, msg: "Cool river air steadies your breath (+6 HP)!" },
        choices: [
          { t: "Slip quietly back to the Town Watch Barracks.", to: 5 }
        ]
      },
      5: {
        zone: "Town Watch Barracks",
        title: "Discreet Return",
        text: "Behind the closed oak door of his office, the Watch Captain exhales in vast relief when you set the engraved parade helmet cleanly on his desk without a whisper to the tavern crowd.",
        choices: [
          { t: "Accept your bounty and walk back past the riverfront.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Docks",
        title: "Quiet Piers",
        text: "With Matimer's gang scattered, honest dockworkers already haul fresh cedar planks down to the riverfront as warm harbor lanterns flicker peacefully across the water.",
        choices: [
          { t: "Conclude the contract!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Bane of the Dockyard Rats",
        text: "The riverfront is rid of Matimer's ratfolk gang, and your discreet professionalism earns lasting respect from the Oakhaven Watch!",
        ending: { type: "true", title: "Dockyard Exterminator", xp: 90, gold: 85, trophy: "Postern Gate Key" },
        choices: []
      },
      8: {
        zone: "Riverside Warehouse Exterior",
        title: "Three Ways Into the Den",
        text: "Warm lantern-glow leaks through the cracked shutters of the last standing warehouse while chittering voices bicker over stolen silver inside. Below the loading platform yawns a mossy River-Drain Grate, and overhead a timber cargo-hoist beam leads straight into the rafters.",
        choices: [
          { t: "Duck beneath the pilings to inspect the River-Drain Grate.", to: 9 },
          { t: "Climb the timber cargo-hoist beam into the Warehouse Rafters.", to: 10 },
          { t: "Push straight through the side door into Matimer's Hoard!", to: 3 }
        ]
      },
      9: {
        zone: "River-Drain Grate",
        title: "Stolen Watch-Locker",
        text: "Tucked inside a dry brick alcove beside the drain sits a pilfered iron Watch supply locker beside an open tin of pungent dockyard rat-bane pepper.",
        choices: [
          { t: "Pick the rusted padlock on the stolen Watch locker.", badge: "Lockpicking / Detect Traps DC 10", check: { stat: "agility", skill: "Lockpicking", dc: 10, pass: 8, fail: 8, failDmg: 2, passMsg: "The latch pops cleanly—you recover 25 GP, a Healing Potion, and stinging rat-bane dust (RAT_BANE)!", failMsg: "A rusted spring pinches your thumb (-2 HP) before you pull back." }, onPass: { cw: "RAT_BANE", gold: 25, items: ["health_potion"] } },
          { t: "Mix the dockyard pepper into a choking pouch with Herbalism.", reqSkill: "Herbalism", badge: "Herbalism", to: 8, onChoose: { cw: "RAT_BANE", items: ["torch"], msg: "Prepared choking rat-bane dust (RAT_BANE) and salvaged a Pitch Torch!" } },
          { t: "Slip back out to the warehouse yard.", to: 8 }
        ]
      },
      10: {
        zone: "Warehouse Rafters",
        title: "Above Matimer's Hoard",
        text: "Creeping along the dusty ceiling beams, you peer down at Matimer's lantern-lit table—and spot a heavy bundled net of lead fishing-weights tied right above the doppelrat boss!",
        choices: [
          { t: "Slash the hemp tie-off to drop the fishing-weight net onto Matimer's crew!", badge: "Agility / Stealth DC 10", check: { stat: "agility", skill: "Stealth", dc: 10, pass: 3, fail: 3, failDmg: 2, passMsg: "CRASH! The heavy net tangles Matimer's cutpurses as you drop cleanly into the fray (RAFTER_DROP)!", failMsg: "Your boot slips on a dusty beam (-2 HP) as you drop down into the warehouse!" }, onPass: { cw: "RAFTER_DROP", xp: 20 } },
          { t: "Climb quietly back down to the warehouse yard.", to: 8 }
        ]
      }
    }
  },

  // ==========================================================
  // 2. LOST HALLS OF EVERFORGE (11 PAGES • LV 2)
  // ==========================================================
  bk_bol_02_everforge: {
    id: "bk_bol_02_everforge",
    title: "Lost Halls of Everforge",
    subtitle: "Dwarven Great Forge & Flame Dragon",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Dwarven Smith Polla (Oakhaven Forge)",
    summary: "Enter the ancient dwarven Halls of Everforge, seek the ancestral blessing of the Presentation Hall, sabotage the fiery bellows-rift, and stop the young flame dragon Igbalneum before its planar ritual consumes the valley.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Hall of Armaments",
        title: "The Soot-Stained Threshold",
        safeRetreat: true,
        text: "At the mouth of the mountain tunnel, dwarven smith Polla grips a wax-sealed jug of consecrated spring water. 'My clan sealed Everforge a century ago,' she mutters, eyes fixed on the acrid orange smoke curling from the upper vents. 'Three nights past, a human scholar named Spencius hired kobold sappers to crack our outer lock—and now something fiery breathes inside.' Beyond the sundered bronze doors, torchlight glints across towering marble carvings of dwarven hammers and shields. Thick soot shows fresh leather bootprints alongside clawed reptilian tracks leading toward the central archway—lined with suspiciously recessed flagstones. To the left, a side arch bears an inlaid hammer-and-crown rune.",
        choices: [
          { t: "Study the recessed flagstones and disarm the kobold dart-plates.", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 3, failDmg: 4, passMsg: "You wedge four spring-loaded dart plates shut before moving into the side hall!", failMsg: "Click! Hidden kobold darts nick your shoulder (-4 HP) and echo down the corridor!" }, onPass: { cw: "DART_DISARMED", xp: 15, msg: "Disabled the kobold dart-plates (+15 XP)!" } },
          { t: "Jammed trigger-wires! Disarm the traps silently and pocket their brass springs.", badge: "Detect Traps", reqSkill: "Detect Traps", to: 2, onChoose: { cw: "DART_DISARMED", gold: 12, xp: 20, msg: "Disarmed the kobold traps silently and salvaged 12 GP of brass springs (+20 XP)!" } },
          { t: "Slip quietly through the hammer-and-crown arch into the Presentation Hall first.", to: 2 }
        ]
      },
      2: {
        zone: "Presentation Hall",
        title: "Thrones of the Everforge Clan",
        text: "Two soot-free granite thrones sit beneath gilded frescoes depicting ancient dwarven runesmiths presenting bright steel to sworn friends of the mountain. An inscription carved in deep Khazad letters reads: 'Let none who bring honest iron kneel in fear; sit as a guest of stone, and the Forge remembers.' Beside the cold hearth stands a carved marble plinth with a half-open smelter's alcove behind it.",
        choices: [
          { t: "Seat yourself respectfully upon the guest throne and swear to defend the hearth.", to: 3, onChoose: { healHp: 8, cw: "EVERFORGE_BLESSED", msg: "A warm golden phantom of an Everforge runesmith lays a gloved hand upon your weapon (+8 HP, Ancestral Blessing)!" } },
          { t: "Examine the marble plinth and the smelter's alcove behind the hearth first.", to: 4 },
          { t: "Leave the silent hall undisturbed and press on toward the Room of Respite.", to: 5 }
        ]
      },
      3: {
        zone: "Presentation Hall",
        title: "The Ancestor's Charge",
        text: "Golden sparks drift from your weapon as the spectral runesmith bows his bearded head. His voice rings like a struck tuning-anvil inside your mind: 'A flame-scaled wyrmling nests upon our Great Anvil, fed by a mortal's reckless rift. Look above the hearth-hall—the upper Bellows Gallery still commands the forge's air-flues.' The phantom fades into the marble, leaving your lungs clear and your grip steady.",
        choices: [
          { t: "Check the smelter's alcove behind the plinth for clues before moving on.", to: 4 },
          { t: "Slip up the hidden soot-stairs toward the Upper Bellows Gallery.", badge: "Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 6, fail: 5, passMsg: "You ghost up the narrow iron stair completely unseen by the kobolds below!", failMsg: "Loose cinders clatter down the stairwell—kobold sentries shriek and charge from the Room of Respite!" } },
          { t: "Stride directly into the Room of Respite to clear the kobold guards.", to: 5 }
        ]
      },
      4: {
        zone: "Smelter's Alcove",
        title: "Spencius's Dropped Ledger",
        text: "Tucked behind the marble plinth beside a dry quenching-trough lies a scorched leather satchel dropped by Sage Spencius in his haste. Inside is a charcoal diagram of the Great Forge: the planar rift feeding Igbalneum relies on two heavy iron counterweight chains in the Upper Bellows Gallery to keep the furnace roaring at white-hot intensity. Beneath the satchel rests a forgotten clan coffer holding twenty gold coins and a heavy bar of mountain iron.",
        onEnter: { cw: "BELLOWS_CLUE", gold: 20, items: ["iron_ore"], xp: 20, msg: "Claimed Spencius's rift diagram (Bellows Clue), 20 GP, and Iron Ore (+20 XP)!" },
        choices: [
          { t: "Follow the diagram's service ladder straight into the Upper Bellows Gallery.", badge: "Bellows Clue", reqCw: "BELLOWS_CLUE", to: 6 },
          { t: "Head into the Room of Respite to confront the kobold patrol directly.", to: 5 }
        ]
      },
      5: {
        zone: "Room of Respite",
        title: "The Kobold Guardpost",
        text: "Crumbled stone benches and overturned pewter flagons litter the dwarves' old break-hall. Eight fanatical kobold sappers with soot-smeared snouts scramble from behind the barricaded tables, brandishing iron pokers and shrieking in jagged Draconic to defend their young flame-lord!",
        enemy: { name: "Everforge Kobold Patrol", desc: "Frenzied kobold sappers loyal to Igbalneum.", hp: 22, ac: 11, atk: 4, dmg: 4, abilities: ["poison_spit", "cleave"], resist: ["fire"], vuln: ["cold"], xp: 45, gold: 25, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["DART_DISARMED"] },
        choices: [
          { t: "Climb the iron service ladder into the Upper Bellows Gallery before entering the Great Forge.", to: 6 },
          { t: "Shove open the massive bronze double doors and march straight into the blazing Great Forge!", to: 7 }
        ]
      },
      6: {
        zone: "Upper Bellows Gallery",
        title: "The Counterweight Chains",
        text: "Heat shimmers like liquid glass along a narrow iron catwalk overlooking the thirty-foot vault of the Great Forge. Far below, the flame wyrmling Igbalneum coils atop the glowing anvil while gray-bearded Sage Spencius chants before a crackling crimson tear in the air. Right beside your boots groan the two massive iron counterweight chains feeding oxygen into the elemental furnace—and a dry hemp rope suspends an ash-filled coal hopper directly over the ritual circle!",
        choices: [
          { t: "Use Spencius's diagram to trip the counterweight release and slam the flue-damper shut!", badge: "Bellows Clue", reqCw: "BELLOWS_CLUE", to: 7, onChoose: { cw: "RIFT_STARVED", xp: 25, msg: "The heavy iron damper slams shut, choking the fire-rift and staggering Igbalneum (+25 XP)!" } },
          { t: "Heave the jammed counterweight lever by sheer muscle to starve the furnace!", badge: "Might DC 11", check: { stat: "might", skill: "Athletics", dc: 11, pass: 7, fail: 7, failDmg: 3, passMsg: "With a screech of iron, the flue-damper crashes down and chokes the crimson rift!", failMsg: "Scalding steam bursts from the vent (-3 HP) as you leap down to the forge floor!" }, onPass: { cw: "RIFT_STARVED", xp: 25, msg: "Starved the planar fire-rift (+25 XP)!" } },
          { t: "Snap the coal-hopper's hemp tether with a Firebolt to douse the ritual circle in blinding soot!", badge: "Firebolt", reqSpell: "Firebolt", to: 7, onChoose: { cw: "RIFT_STARVED", xp: 30, msg: "A cascade of black coal-dust erupts over Igbalneum, blinding the wyrmling and choking the rift (+30 XP)!" } },
          { t: "Drop straight onto the foundry floor to face Igbalneum and Spencius head-on.", to: 7 }
        ]
      },
      7: {
        zone: "The Great Forge",
        title: "Igbalneum & Sage Spencius",
        text: "Under a thirty-foot soot-blackened vault roars an eternal elemental furnace! Sparks cascade like falling stars around the runed Great Anvil, where the young flame dragon Igbalneum coils with ember-bright eyes and a throat full of molten fire. Beside him, elderly Sage Spencius waves a smoking copper censer to widen the shrieking planar rift. 'Foolish interloper!' Spencius cries as Igbalneum spreads its blazing wings. 'Witness a true flame dragon's apotheosis!'",
        enemy: { name: "Igbalneum, Flame Wyrmling", desc: "Smoldering flame dragon attempting a planar transformation.", hp: 32, ac: 12, atk: 5, dmg: 5, isBoss: true, abilities: ["breath", "cleave", "shield_wall"], resist: ["fire"], vuln: ["cold"], xp: 80, gold: 55, items: rollRandomLoot(["material", "valuable"], 1, "rare"), weakCw: ["EVERFORGE_BLESSED", "RIFT_STARVED"] },
        choices: [
          { t: "Corner the trembling Sage Spencius before he can stabilize the fading rift!", to: 8 },
          { t: "Kick the copper censer into the ash-pit and shout for Polla to bring the consecrated water!", to: 9 }
        ]
      },
      8: {
        zone: "The Great Forge",
        title: "The Reckoning of Spencius",
        text: "With Igbalneum vanquished and its cinder-bright scales cooling upon the flagstones, Sage Spencius stumbles backward against the anvil, clutching his singed cloak. 'Wait—spare me!' he gasps, eyes wide with sudden terror as the unstable fire-rift crackles above his head. 'I only wanted to prove the First Flame still burned beneath these mountains! Let me live, and I will unwind the chalk binding-sigils myself and surrender my expedition purse!'",
        choices: [
          { t: "Compel Spencius to reverse his binding-sigils carefully before Polla quenches the anvil.", badge: "Persuasion / Arcana DC 11", check: { stat: "arcana", skill: "Arcana", dc: 11, pass: 9, fail: 9, passMsg: "Under your watchful eye, Spencius erases the anchor-runes and hands over his heavy coin purse!", failMsg: "Spencius fumbles a rune and bolts through a side smoke-vent, dropping a handful of coins behind!" }, onPass: { cw: "SPENCIUS_BOUND", gold: 35, xp: 25, msg: "Spencius safely unwound the ritual and surrendered 35 GP (+25 XP)!" }, onFail: { gold: 15, msg: "Collected 15 GP dropped by the fleeing sage." } },
          { t: "Bind Spencius's wrists for the Oakhaven watch and call Polla in immediately.", to: 9, onChoose: { cw: "SPENCIUS_CAPTURED", xp: 20, msg: "Secured Sage Spencius for the Oakhaven magistrates (+20 XP)!" } }
        ]
      },
      9: {
        zone: "The Great Forge",
        title: "The Quenching Ritual",
        text: "Dwarven smith Polla hurries through the smoke-veiled doors, uncorking her stone jug of consecrated mountain water. Together you pour the cold, shimmering torrent across the incandescent Great Anvil. With a thunderous hiss of silver steam, the crimson tear to the Plane of Fire snaps shut, leaving only the steady, honest warmth of a dwarven hearth. Tears of relief glinting in her eyes, Polla unlocks a soot-free cabinet behind the anvil and lifts out a gleaming hauberk of ancient clan links.",
        onEnter: { items: ["bq_everforge_adamantine"], msg: "Polla gifts you a suit of Everforge Adamantine Chain!" },
        choices: [
          { t: "Help Polla bar the outer vault doors and escort her back down the mountain pass.", to: 10 }
        ]
      },
      10: {
        zone: "Mountain Pass & Oakhaven Forge",
        title: "Heirloom of Stone",
        text: "Crisp pine-scented air greets you beyond the cairn as Polla locks the outer bronze bar with a resonant clang. High above the ridge, only harmless wisps of gray smoke curl from the vents. 'The Everforge will sing with honest hammers again,' she vows. Back at the Oakhaven Forge, even the town's veteran blacksmith halts his bellows to marvel at the flawless adamantine rings draped across your shoulders.",
        choices: [
          { t: "Accept Polla's clan bounty and complete the quest.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Champion of Everforge",
        text: "By quenching Igbalneum's planar ritual before the wyrmling could ascend into a full flame dragon, you spared the valley from wildfire, restored an ancient dwarven sanctuary, and earned the lasting respect of Clan Everforge.",
        ending: { type: "true", title: "Savior of Everforge", xp: 125, gold: 130, trophy: "Everforge Anvil Token" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. DEN OF THE ROTTEN KINGS (8 PAGES • LV 3)
  // ==========================================================
  bk_bol_03_rotten_kings: {
    id: "bk_bol_03_rotten_kings",
    title: "Den of the Rotten Kings",
    subtitle: "Wererat Crime Syndicate & Poisoned Cisterns",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "City Council Emissary (Rusty Flagon Tavern)",
    summary: "Descend fifty feet down a trapped freshwater well into the buried ruins held by King Sketch and his wererat Rotten Kings before they dump narcotic mushroom barrels into the city's water supply.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Freshwater Well",
        title: "The Fifty-Foot Descent",
        safeRetreat: true,
        text: "Beneath a featureless stone pump-house yawns a deep freshwater shaft dropping fifty feet to the buried ruins of the old city. Several stone footholds look suspiciously loose!",
        choices: [
          { t: "Test each handhold carefully as you rappel down the shaft.", badge: "Agility / Perception DC 11", check: { stat: "agility", skill: "Athletics", dc: 11, pass: 2, fail: 2, failDmg: 5, passMsg: "You spot the sabotaged stones and reach the cistern dry and silent!", failMsg: "A rigged stone gives way—you splash hard into the shallow cistern (-5 HP)!" } },
          { t: "Tie off a sturdy rope and slide straight down to the cistern.", to: 2 }
        ]
      },
      2: {
        zone: "Old City Tunnels",
        title: "Rotten Kings Cutthroats",
        text: "Torches spaced thirty feet apart light earthen corridors reeking of damp fungus. Three snarling wererat enforcers block the arched tunnel with silvered daggers!",
        enemy: { name: "Rotten Kings Enforcers", desc: "Sinister wererat gangsters patrolling the cisterns.", hp: 30, ac: 12, atk: 5, dmg: 5, abilities: ["poison_spit", "cleave"], resist: ["poison"], vuln: ["radiant", "fire"], xp: 70, gold: 35, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), flee: 1 },
        choices: [
          { t: "Follow the purple spore glow to the Mushroom Vat Room.", to: 3 }
        ]
      },
      3: {
        zone: "Mushroom Distillery",
        title: "The Enslaved Apothecary",
        text: "Beside bubbling barrels of purple narcotic extract sits the terrified captive apothecary! 'Hurry—if King Sketch hears fighting, he'll tip those casks into the freshwater channel!'",
        choices: [
          { t: "Roll the poisoned barrels safely away from the cistern sluice first!", badge: "Might DC 11", check: { stat: "might", skill: "Athletics", dc: 11, pass: 4, fail: 4, passMsg: "Secured the casks and freed the apothecary—the water supply is safe!", failMsg: "You shove the barrels back just in time, bruising your ribs!" }, onPass: { cw: "WATER_SAVED", healHp: 8, msg: "Saved the city cistern and received a tonic from the apothecary (+8 HP)!" } },
          { t: "Rush straight into King Sketch's private chamber before he can react!", to: 4 }
        ]
      },
      4: {
        zone: "King Sketch's Chamber",
        title: "Lord of the Underbelly",
        text: "Clutching an oak treasure chest beside a three-foot sewer escape tunnel, the scarred wererat lord King Sketch bares his yellow fangs! 'No guard dog takes Sketch's crown!'",
        enemy: { name: "King Sketch, Wererat Lord", desc: "Cunning crime boss of the Rotten Kings.", hp: 38, ac: 13, atk: 6, dmg: 6, isBoss: true, abilities: ["summon_minion", "poison_spit", "cleave"], resist: ["poison", "physical"], vuln: ["radiant", "fire"], xp: 105, gold: 85, items: ["bq_rotten_king_mask"], weakCw: ["WATER_SAVED"] },
        choices: [
          { t: "Block the eastern escape tunnel and seize Sketch's ivory dice and hoard!", to: 5, onChoose: { gold: 55, msg: "Claimed King Sketch's ivory dice and coin hoard (+55 GP)!" } }
        ]
      },
      5: {
        zone: "Cistern Hall",
        title: "Destroying the Stash",
        text: "With the apothecary's help, you neutralize the remaining mushroom beds so the narcotic can never poison the town again.",
        choices: [
          { t: "Escort the freed apothecary back up the well.", to: 6 }
        ]
      },
      6: {
        zone: "City Square",
        title: "Clean Water",
        text: "The city watch seals the hidden wellhouse while the council quietly pays your full contract fee.",
        choices: [
          { t: "Collect your reward.", to: 7 }
        ]
      },
      7: {
        zone: "Tavern Toast",
        title: "Streets Made Safer",
        text: "Without King Sketch's syndicate, the lower wards breathe easier for the first time in a decade.",
        choices: [
          { t: "Finish the adventure.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Breaker of the Rotten Kings",
        text: "The city's water flows pure and the Rotten Kings' decade-long reign is shattered.",
        ending: { type: "true", title: "Scourge of the Rotten Kings", xp: 145, gold: 135, trophy: "King Sketch's Ivory Dice" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. THE CLOCKWORK TOWER (8 PAGES • LV 3)
  // ==========================================================
  bk_bol_04_clockwork_tower: {
    id: "bk_bol_04_clockwork_tower",
    title: "The Clockwork Tower",
    subtitle: "Haunted Gears & Azza Gremlins",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Townsfolk Rumor (Rusty Flagon Tavern)",
    summary: "Investigate the eerie blue flashes atop clockmaker Jenneline Gyre's sixty-foot Clockwork Tower, dodge its guild guardians, and oust the lightning-wielding azza gremlins tampering with the gears.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Clock Tower Base",
        title: "Frozen Hands",
        safeRetreat: true,
        text: "The sixty-foot wooden clock tower looms silently over town, its hands frozen on the wrong hour while crackling blue sparks flicker behind the grimy upper face. A Clockworkers' Guild warning notice is nailed to the western door.",
        choices: [
          { t: "Spot the hidden service panel between the 6 and 7 on the clock face!", badge: "Perception DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 3, fail: 2, passMsg: "You climb straight into the upper gear-chamber, bypassing the ground guards!", failMsg: "The grime hides any secret hatches—you head through the western door." } },
          { t: "Enter through the main western doorway.", to: 2 }
        ]
      },
      2: {
        zone: "Pendulum Hall",
        title: "Clockwork Guardians",
        text: "Two brass-plated Clockwork Guardians left behind by the suspicious Clockworkers' Guild whirr to life, raising ticking bronze halberds!",
        enemy: { name: "Guild Clockwork Guardians", desc: "Wind-up brass sentinels patrolling Gyre's tower.", hp: 32, ac: 13, atk: 5, dmg: 6, abilities: ["shield_wall", "cleave"], resist: ["poison", "psychic"], vuln: ["lightning", "force"], xp: 80, gold: 35, items: rollRandomLoot(["material", "valuable"], 1, "uncommon"), flee: 1 },
        choices: [
          { t: "Climb the iron catwalks into the massive Gear Chamber.", to: 3 }
        ]
      },
      3: {
        zone: "Gears & Driver",
        title: "Crushing Teeth",
        text: "Enormous interlocking bronze cogs groan back into motion as blue arcs leap between the shafts!",
        choices: [
          { t: "Time the rotation of the main drive-gear and dart across!", badge: "Agility DC 12", check: { stat: "agility", skill: "Athletics", dc: 12, pass: 4, fail: 4, failDmg: 5, passMsg: "You leap smoothly onto the belfry stair!", failMsg: "A bronze tooth clips your greave (-5 HP)!" } },
          { t: "Pull the brass emergency brake lever to steady the cogs.", badge: "Arcana / Might DC 11", check: { stat: "arcana", skill: "Arcana", dc: 11, pass: 4, fail: 4, passMsg: "The cogs lock safely—cutting power to the gremlins' trap!", failMsg: "Sparks dance across the lever without slowing the wheels." }, onPass: { cw: "GEARS_LOCKED" } }
        ]
      },
      4: {
        zone: "The Belfry",
        title: "Azza Gremlins of the Spark",
        text: "Perched among disconnected solid-bronze bells, three crackling blue-skinned Azza Gremlins cackle around a jury-rigged lightning projector! 'More toys for the gears!' they hiss, firing jolts of thunder!",
        enemy: { name: "Azza Lightning Gremlins", desc: "Mischievous electrical fey powering a rogue storm device.", hp: 36, ac: 13, atk: 6, dmg: 6, isBoss: true, abilities: ["nova", "summon_minion", "shield_wall"], resist: ["lightning"], vuln: ["cold", "force"], xp: 100, gold: 60, items: ["bq_clockwork_chime"], weakCw: ["GEARS_LOCKED"] },
        choices: [
          { t: "Reconnect the bronze bells and restore Jenneline Gyre's monument!", to: 5 }
        ]
      },
      5: {
        zone: "The Belfry",
        title: "Noon Chimes Again",
        text: "As the last brass linkage clicks home, the great bronze bells boom cleanly across the rooftops—not a vengeful ghost after all, just Gyre's masterwork singing once more!",
        choices: [
          { t: "Inspect Gyre's hidden blueprints before descending.", to: 6 }
        ]
      },
      6: {
        zone: "Clockmaker's Desk",
        title: "Secrets of the Spark",
        text: "Her marginal notes hint the tower was designed to harvest harmless stormlight over decades—a secret the townsfolk cheer to see kept safe.",
        choices: [
          { t: "Step outside to greet the relieved crowd.", to: 7 }
        ]
      },
      7: {
        zone: "Town Square",
        title: "Gratitude of the Townsfolk",
        text: "Delighted that their beloved clock tower is no longer 'haunted,' local merchants pool a generous purse.",
        choices: [
          { t: "Collect your reward!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Keeper of the Clockwork Tower",
        text: "Every hour on the hour, the bronze chimes ring out across town in tribute to your triumph over the azza gremlins.",
        ending: { type: "true", title: "Restorer of Gyre's Clock", xp: 140, gold: 140, trophy: "Golden Escapement Gear" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. DOOM CROAKER'S BRANCHES (10 PAGES • LV 4)
  // ==========================================================
  bk_bol_05_doom_croaker: {
    id: "bk_bol_05_doom_croaker",
    title: "Doom Croaker's Branches",
    subtitle: "Yggdrasil Portal & Icy Lindwurm",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Grutilda the Ratatosk Seer (Oakhaven Outskirts)",
    summary: "Step through a shimmering Yggdrasil portal with chittering ratatosk squirrel-folk, climb the frozen World Tree boughs, parley with or best the coerced ravenfolk scouts, rescue the captive Doom Croaker, and slay the vicious icy Lindwurm.",
    totalPages: 10,
    pages: {
      1: {
        zone: "World Tree Portal",
        title: "Grutilda the Great Seer",
        safeRetreat: true,
        text: "A hooded band of chittering squirrel-folk—ratatosk led by self-proclaimed seer Grutilda—beckons you through a swirling emerald bark-portal onto a colossal, frost-rimed bough of Yggdrasil suspended above a sea of stars!",
        choices: [
          { t: "Question Grutilda closely about her grand 'prophecy' of the ice wyrm.", badge: "Spirit / Perception DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 2, fail: 2, passMsg: "Blushing beneath her hood, she confesses the lindwurm drove them from home—and shares a secret bark-tunnel shortcut (+35 XP)!", failMsg: "Grutilda puffs her cheeks and insists grandly that cosmic fate demands your sword!" }, onPass: { cw: "RATATOSK_SHORTCUT", xp: 35, msg: "Learned the ratatosk bark-tunnel shortcut!" } },
          { t: "Inspect the curling golden sap-bark beside the portal for useful World-Tree supplies.", badge: "Herbalism DC 12", check: { stat: "spirit", skill: "Herbalism", dc: 12, pass: 9, fail: 9, passMsg: "You spot a tucked-away ratatosk supply hollow brimming with warm golden heart-sap!", failMsg: "Frost coats the upper bark, yet you still find the ratatosk's abandoned supply nook." } },
          { t: "Stride boldly along the mossy cosmic branch toward the distant icy hollow.", to: 2 }
        ]
      },
      2: {
        zone: "Frosted Boughs",
        title: "Wings Among the Needles",
        text: "Black-feathered ravenfolk sentries swoop down from the frost-laden evergreen needles with iron spears leveled! Yet their scarred captain hesitates, squawking urgently: 'Forgive us, traveler—the ice wyrm holds our Doom Croaker hostage and swore to freeze her alive if any reach the hollow!'",
        choices: [
          { t: "Lower your weapon and swear a solemn oath to free their Doom Croaker together!", badge: "Persuasion DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 3, fail: 10, passMsg: "Moved by your honor, the ravenfolk lower their spears and pledge to help blind the wyrm from above (+45 XP)!", failMsg: "Too terrified of the lindwurm's wrath, the scouts cry out and lunge forward!" }, onPass: { cw: "RAVENFOLK_ALLIES", xp: 45, msg: "Won the ravenfolk scouts as allies (+45 XP)!" } },
          { t: "Meet their spears head-on and subdue the coerced scouts swiftly!", to: 10 }
        ]
      },
      3: {
        zone: "The Worm Tunnels",
        title: "Bored Into the Bark",
        text: "Narrow gnawed passages riddle the colossal World-Tree branch—too tight for a giant wyrm to squeeze through, offering vital cover against its freezing breath while icy drafts moan from the central hollow ahead.",
        choices: [
          { t: "Use Grutilda's ratatosk side-tunnels to flank the lindwurm's nest unseen!", reqCw: "RATATOSK_SHORTCUT", badge: "RATATOSK_SHORTCUT", to: 4, onChoose: { cw: "WYRM_FLANKED", healHp: 10, msg: "Flanked the nest safely and rested briefly (+10 HP)!" } },
          { t: "Signal your ravenfolk allies to drop burning pine-pitch flares down the chimney-shaft!", reqCw: "RAVENFOLK_ALLIES", badge: "RAVENFOLK_ALLIES", to: 4, onChoose: { cw: "WYRM_BLINDED", xp: 40, msg: "Flaming pitch flares dazzle the ice wyrm from above (+40 XP)!" } },
          { t: "Follow the warm resin-draft through the bark to claim a high ambush ledge.", badge: "Survival / Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 4, fail: 4, failDmg: 5, passMsg: "You slip onto a frost-free root ledge directly above the lindwurm's flank!", failMsg: "Brittle icicles snap underfoot (-5 HP), drawing a furious hiss from the hollow!" }, onPass: { cw: "WYRM_FLANKED" } },
          { t: "Advance directly into the frost-crusted central hollow.", to: 4 }
        ]
      },
      4: {
        zone: "Lindwurm's Hollow",
        title: "The Dread Ice Wyrm",
        text: "Coiled around a gleaming hoard of frost-quartz crystals and an iron-bound cage holding the ravenfolk Doom Croaker, a serpentine, frost-scaled Lindwurm rears up with a bone-chilling roar!",
        enemy: { name: "Yggdrasil Ice Lindwurm", desc: "Wingless frost-breathing drake conquering the World Tree boughs.", hp: 48, ac: 14, atk: 7, dmg: 8, isBoss: true, abilities: ["breath", "seismic_slam", "shield_wall"], resist: ["cold"], vuln: ["fire"], xp: 150, gold: 100, items: ["bq_lindwurm_amulet"], weakCw: ["WYRM_FLANKED", "WYRM_BLINDED", "SAP_WARD"] },
        choices: [
          { t: "Unlock the frosted cage and free the ravenfolk Doom Croaker!", to: 5 }
        ]
      },
      5: {
        zone: "Lindwurm's Hollow",
        title: "Prophecy of the Doom Croaker",
        text: "Stepping free of the broken cage, the wise ravenfolk seer ruffles her silver-tipped feathers and presses warm frost-quartz into your palm while Grutilda's ratatosk pour out of the bark-tunnels cheering wildly!",
        onEnter: { healHp: 12, gold: 50, msg: "Received the Doom Croaker's blessing (+12 HP) and 50 GP in quartz gems!" },
        choices: [
          { t: "Meditate briefly with the Doom Croaker beside the World Tree's glowing heartwood.", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 6, fail: 6, passMsg: "Cosmic sap-light fills your spirit (+6 MP, +40 XP) as the seer whispers an omen of bright fortune!", failMsg: "The cosmic hum fades gently as the seer smiles and wishes you safe roads." }, onPass: { healMp: 6, xp: 40 } },
          { t: "Accept the ratatosk's pledge as guides along the World Tree's portals.", to: 6 }
        ]
      },
      6: {
        zone: "Reclaimed Bough",
        title: "Feast Above the Stars",
        text: "Ratatosk scurry across the sunlit needles hanging brass lanterns and roasting frost-acorns, while ravenfolk and squirrel-folk strike a rare truce in your honor. Grutilda pours a steaming mug of fragrant acorn elixir and escorts you back toward the Portal Root.",
        choices: [
          { t: "Follow Grutilda back to the emerald bark-portal.", to: 7 }
        ]
      },
      7: {
        zone: "Portal Root",
        title: "Return to the Mortal Woods",
        text: "Stepping through the swirling green archway, you emerge back onto solid pine-scented soil on the Oakhaven outskirts. The bark-portal seals behind you with a faint wooden chime, leaving a lasting bond with the folk of Yggdrasil.",
        choices: [
          { t: "Return to Oakhaven with the tale of the World Tree!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Friend of the World Tree",
        text: "Both ratatosk and ravenfolk sing your praise across the cosmic branches of Yggdrasil, and the Doom Croaker's blessing walks beside you on every frontier trail.",
        ending: { type: "true", title: "Slayer of the Frost Lindwurm", xp: 180, gold: 165, trophy: "Frost-Quartz of Yggdrasil" },
        choices: []
      },
      9: {
        zone: "Sap-Grove Cache",
        title: "The Ratatosk Supply Nook",
        text: "Beneath a curled roof of golden bark sits the ratatosk's emergency cache—a shimmering vein of warm World-Tree sap and a tiny puzzle-latched acorn box abandoned when the lindwurm struck.",
        choices: [
          { t: "Draw a phial of warm golden heart-sap to ward yourself against frost!", badge: "Herbalism DC 12", check: { stat: "spirit", skill: "Herbalism", dc: 12, pass: 2, fail: 2, passMsg: "The golden sap warms your blood against the wyrm's breath (+10 HP, +5 MP, +35 XP)!", failMsg: "The resin hardens quickly in the chill air, though you still climb back onto the main bough." }, onPass: { cw: "SAP_WARD", healHp: 10, healMp: 5, xp: 35 } },
          { t: "Solve the clever wooden clasp on the ratatosk's acorn coffer.", badge: "Lockpicking DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 2, fail: 2, passMsg: "Inside gleams 45 GP in traded star-silver coins (+45 GP, +30 XP)!", failMsg: "The spring-latch clicks shut as distant wings rustle in the needles above." }, onPass: { gold: 45, xp: 30 } },
          { t: "Climb back onto the frosted main bough.", to: 2 }
        ]
      },
      10: {
        zone: "Frosted Boughs",
        title: "Coerced Ravenfolk Scouts",
        text: "Torn between honor and dread of the ice wyrm, the black-feathered ravenfolk sentries swoop down from the frosted needles with iron spears flashing!",
        enemy: { name: "Press-Ganged Ravenfolk", desc: "Reluctant ravenfolk warriors forced to serve the lindwurm.", hp: 34, ac: 13, atk: 5, dmg: 6, abilities: ["cleave", "shield_wall"], resist: ["cold"], vuln: ["lightning"], xp: 85, gold: 35, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Spare the fallen scouts, vow to free their Doom Croaker, and enter the Worm Tunnels!", to: 3 }
        ]
      }
    }
  },

  // ==========================================================
  // 6. CASTLE OF SAND (8 PAGES • LV 4)
  // ==========================================================
  bk_bol_06_castle_sand: {
    id: "bk_bol_06_castle_sand",
    title: "Castle of Sand",
    subtitle: "Imsim the Dau & The Illusory Oasis",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Sun-Baked Desert Travelers (Oakhaven Market)",
    summary: "Stumble upon a shimmering desert oasis woven entirely from mirage arcane by Imsim the trickster dau, navigate his strict rules of etiquette, and survive his feud with the captive mirager Naydleh.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Searing Dunes",
        title: "Oasis on the Horizon",
        safeRetreat: true,
        text: "Parched beneath a merciless desert sun, you crest a golden dune and behold a lush, palm-shaded pavilion beside sparkling turquoise water! Birds circle overhead—yet something about the stillness feels too perfect.",
        choices: [
          { t: "Study the shimmering ripples for signs of illusion magic.", badge: "Arcana / Perception DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 2, fail: 2, passMsg: "Mirage arcane! Every palm and marble arch is woven from pure illusion!", failMsg: "The cool breeze and sweet date-scent feel completely real." }, onPass: { cw: "MIRAGE_SEEN", msg: "Pierced the secret of Imsim's Mirage!" } },
          { t: "Approach the shaded pavilion with polite desert greetings.", to: 2 }
        ]
      },
      2: {
        zone: "Illusory Pavilion",
        title: "Host of the Sands",
        text: "A grinning, amber-eyed desert fey—Imsim the dau—welcomes you with chilled figs and warns playfully: 'Enjoy my shade, mortals, but never meddle with the veiled fountain behind the courtyard!'",
        choices: [
          { t: "Investigate the veiled fountain anyway—you hear a trapped voice whispering!", to: 3 },
          { t: "Honor Imsim's hospitality and play a game of riddles with the dau.", badge: "Spirit / Lore DC 12", check: { stat: "spirit", skill: "Persuasion", dc: 12, pass: 3, fail: 3, passMsg: "Delighted by your wit, Imsim lets slip that his rival Naydleh is bound beneath the fountain!", failMsg: "Imsim chuckles slyly and vanishes in a swirl of cinnamon dust." }, onPass: { cw: "IMSIM_PLEASED" } }
        ]
      },
      3: {
        zone: "Veiled Courtyard",
        title: "Naydleh the Captive Mirager",
        text: "Beside the dry gravel pit disguised as a turquoise pool, shimmering heat-fiends—Naydleh the mirager's sand-wraiths—lunge out trying to shatter Imsim's prison and devour passing mortals!",
        enemy: { name: "Naydleh's Sand-Miragers", desc: "Treacherous desert illusion-fiends hungry for travelers' moisture.", hp: 40, ac: 13, atk: 6, dmg: 7, abilities: ["nova", "soul_drain"], resist: ["fire", "psychic"], vuln: ["cold", "radiant"], xp: 105, gold: 50, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Confront Imsim at his barred private den as the illusion flickers!", to: 4 }
        ]
      },
      4: {
        zone: "Imsim's Den",
        title: "Truth Beneath the Sand",
        text: "With a snap of his fingers, Imsim drops the mirage—revealing crumbling sandstone walls, a tiny exquisite rug, a hookah, and rare philosophy volumes! Testing whether you are friend or plunderer, Imsim conjures living sand-blades!",
        enemy: { name: "Imsim the Trickster Dau", desc: "Clever desert fey master of mirage arcane.", hp: 44, ac: 14, atk: 7, dmg: 7, isBoss: true, abilities: ["nova", "summon_minion", "breath"], resist: ["fire", "psychic"], vuln: ["cold", "force"], xp: 135, gold: 80, items: ["bq_imsim_mirage_ring"], weakCw: ["MIRAGE_SEEN", "IMSIM_PLEASED"] },
        choices: [
          { t: "Accept Imsim's laughing truce and trade stories over real dates and water.", to: 5 }
        ]
      },
      5: {
        zone: "Imsim's Den",
        title: "A Trickster's Respect",
        text: "'Splendid sport!' Imsim grins, handing you rare historical volumes and pointing out the true well hidden beneath his rug.",
        onEnter: { healHp: 12, gold: 65, msg: "Rested at the true well (+12 HP) and claimed 65 GP in rare desert tomes!" },
        choices: [
          { t: "Follow Imsim's safe dune-markers back toward the caravan road.", to: 6 }
        ]
      },
      6: {
        zone: "Crescent Road",
        title: "Fading Mirage",
        text: "Looking back once from the ridge, the lush oasis is already gone—replaced by unbroken golden dunes.",
        choices: [
          { t: "Return to Oakhaven with a tale no one will quite believe.", to: 7 }
        ]
      },
      7: {
        zone: "Oakhaven Market",
        title: "Rare Volumes Sold",
        text: "Local scholars eagerly copy your notes from Imsim's desert library.",
        choices: [
          { t: "Finish the adventure.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Master of the Mirage",
        text: "Few mortals outwit a dau in his own desert palace and walk away wealthier for it.",
        ending: { type: "true", title: "Outwitter of the Castle of Sand", xp: 175, gold: 165, trophy: "Imsim's Sand-Glass" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. THE PIRATES' COVE (8 PAGES • LV 5)
  // ==========================================================
  bk_bol_07_pirates_cove: {
    id: "bk_bol_07_pirates_cove",
    title: "The Pirates' Cove",
    subtitle: "Captain Jarzon & The Cult of Shar-Ngolyeth",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Captain Jenny Harken (Oakhaven Docks)",
    summary: "Sail with Captain Jenny Harken to the jungle-fringed sea-cave hideout of the pirate ship Inheritor, rescue first mate Red Bertram, and stop Captain Jarzon's dark sacrifices to Shar-Ngolyeth.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Jungle Cave Maw",
        title: "The Inheritor's Hideout",
        safeRetreat: true,
        text: "Captain Jenny Harken's longboat drops you at a rocky jungle shore where the pirate ship Inheritor hides inside a yawning sea-cave. Flickering firelight and drunken shanties spill from the cavern mouth!",
        choices: [
          { t: "Creep along the wet ledge to catch the lookout cultists off-guard.", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 2, fail: 2, passMsg: "You slip right up behind the singing pirate-acolytes!", failMsg: "A loose shell crunches—the pirates spin with drawn cutlasses!" }, onPass: { cw: "COVE_SURPRISE" } },
          { t: "Storm straight into the cave entrance!", to: 2 }
        ]
      },
      2: {
        zone: "Cave Entrance",
        title: "Jarzon's Cultist Crew",
        text: "Seven of Captain Jarzon's most fanatical pirates—four of them newly initiated acolytes of Shar-Ngolyeth—leap up from the campfire!",
        enemy: { name: "Inheritor Pirate Acolytes", desc: "Sea-cultist buccaneers devoted to That Which Lurks Beneath the Tide.", hp: 42, ac: 13, atk: 6, dmg: 7, abilities: ["cleave", "poison_spit"], resist: ["cold"], vuln: ["lightning", "radiant"], xp: 105, gold: 50, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["COVE_SURPRISE"] },
        choices: [
          { t: "Follow the prisoner cages deeper into the tidal grotto.", to: 3 }
        ]
      },
      3: {
        zone: "Tidal Holding Pens",
        title: "Rescuing Red Bertram",
        text: "Knee-deep in rising seawater, Jenny's first mate Red Bertram and five captured sailors rattle iron bars! 'Hurry—Jarzon's chanting on the Inheritor's deck to raise an island beneath the waves!'",
        onEnter: { cw: "BERTRAM_SAVED", healHp: 10, msg: "Freed Red Bertram and the crew! Bertram patches your wounds (+10 HP)." },
        choices: [
          { t: "Board the anchored pirate ship Inheritor and confront Captain Jarzon!", to: 4 }
        ]
      },
      4: {
        zone: "Deck of the Inheritor",
        title: "Captain Jarzon's Blood-Tide",
        text: "Draped in barnacle-crusted sea-silk atop the quarterdeck, Captain Jarzon raises a glowing obsidian idol! 'Shar-Ngolyeth rises! Your blood will crown the waves!'",
        enemy: { name: "Captain Jarzon of the Inheritor", desc: "Fanatical pirate-priest channeling abyssal tide-magic.", hp: 56, ac: 15, atk: 7, dmg: 8, isBoss: true, abilities: ["soul_drain", "summon_minion", "cleave"], resist: ["cold", "necrotic"], vuln: ["lightning", "radiant"], xp: 170, gold: 120, items: ["bq_inheritor_cutlass"], weakCw: ["BERTRAM_SAVED"] },
        choices: [
          { t: "Plunder the Inheritor's hold before sailing out of the cove!", to: 5, onChoose: { gold: 90, msg: "Looted 90 GP and coastal gems from the Inheritor's hold!" } }
        ]
      },
      5: {
        zone: "Open Sea",
        title: "Reunion Aboard the Second Best",
        text: "Captain Jenny Harken embraces Red Bertram with tears of joy and counts out your full purse—yet a distant rumble beneath the waves hints Jarzon's ritual may already have awakened something deep below...",
        choices: [
          { t: "Sail safely back to harbor.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Harbor",
        title: "Whispers of a Rising Island",
        text: "Sailors whisper of strange fog gathering far out in the shipping lanes—perhaps a omen of the Temple of the Deep Ones.",
        choices: [
          { t: "Accept Jenny Harken's favor and reward.", to: 7 }
        ]
      },
      7: {
        zone: "Harbor Tavern",
        title: "Toast to the Rescuers",
        text: "Free ale flows all night as the rescued crew celebrates their deliverance.",
        choices: [
          { t: "Complete the adventure.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Scourge of the Inheritor",
        text: "Red Bertram and his crew are home safe, and the shipping lanes are free of the Inheritor's terror.",
        ending: { type: "true", title: "Raider of the Pirates' Cove", xp: 210, gold: 200, trophy: "Captain Jarzon's Compass" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. ALL-SEEING EYE (8 PAGES • LV 5)
  // ==========================================================
  bk_bol_08_all_seeing_eye: {
    id: "bk_bol_08_all_seeing_eye",
    title: "All-Seeing Eye",
    subtitle: "Wandering Temple of Goddess Sanvi",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Town Elders (Temple of the Dawn)",
    summary: "Enter the mysterious stone temple of Sanvi that materialized in a flash of blue light outside town, brave its night scorpions and oculo swarms, and earn an audience with caretaker Nimon Velk to heal the blinded townsfolk.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Roadside Grove",
        title: "The Materialized Shrine",
        safeRetreat: true,
        text: "A pitted stone shrine covered in faded carved eyes appeared overnight in a flash of blue lightning. Two curious townsfolk returned blinded—raving of huge insects and hundreds of floating eyes! Two pairs of glass discs gleam on the locked stone door.",
        choices: [
          { t: "Peer steadily into the glass discs to pass Sanvi's threshold test.", badge: "Spirit DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 2, fail: 2, failDmg: 5, passMsg: "Blue light scans your resolve—the stone portal glides open!", failMsg: "Blinding flash sears your eyes (-5 HP) before the door unlocks!" }, onPass: { cw: "SANVI_WORTHY" } },
          { t: "Pry the ancient stone latch open with steel.", to: 2 }
        ]
      },
      2: {
        zone: "Outer Cloister",
        title: "Night Scorpions",
        text: "Shadowy carapace clicks across the mosaic floor as venomous Night Scorpions—the very beasts that poisoned the townsfolk—scuttle out from behind carved eye-pillars!",
        enemy: { name: "Temple Night Scorpions", desc: "Venomous subterranean arachnids guarding Sanvi's halls.", hp: 44, ac: 14, atk: 7, dmg: 7, abilities: ["poison_spit", "cleave"], resist: ["poison"], vuln: ["fire", "cold"], xp: 115, gold: 45, items: rollRandomLoot(["material", "consumable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Press deeper into the Hall of Unblinking Vision.", to: 3 }
        ]
      },
      3: {
        zone: "Hall of Unblinking Vision",
        title: "The Oculo Swarm",
        text: "Hundreds of disembodied, blinking eyeballs drift down from the domed ceiling in a chattering, hypnotic cloud—an Oculo Swarm!",
        enemy: { name: "Sanvi's Oculo Swarm", desc: "Unsettling storm of floating, darting mystic eyes.", hp: 46, ac: 14, atk: 7, dmg: 7, isBoss: true, abilities: ["nova", "soul_drain", "shield_wall"], resist: ["psychic", "arcane"], vuln: ["radiant", "force"], xp: 125, gold: 55, items: rollRandomLoot(["valuable", "consumable"], 1, "rare"), flee: 2 },
        choices: [
          { t: "Step through the curtain of starlight into the Inner Sanctum.", to: 4 }
        ]
      },
      4: {
        zone: "Inner Sanctum",
        title: "Caretaker Nimon Velk",
        text: "Within the serene domed sanctum waits Nimon Velk, last mortal caretaker of Sanvi, goddess of destiny and vision. 'You have endured the trials,' he says softly. 'Ask one truth of the goddess—or ask her mercy for the blinded townsfolk.'",
        onEnter: { items: ["bq_sanvi_lens"], msg: "Received Sanvi's Destiny Lens!" },
        choices: [
          { t: "Ask Sanvi to restore the sight of the two blinded townsfolk!", to: 5, onChoose: { cw: "SIGHT_RESTORED", healHp: 14, msg: "Golden light washes over you (+14 HP)—the townsfolk's vision is restored!" } },
          { t: "Demand a prophecy of hidden treasure for yourself instead.", to: 5, onChoose: { gold: 95, msg: "A vision reveals a buried pouch of 95 GP beneath the grove!" } }
        ]
      },
      5: {
        zone: "Empty Grove",
        title: "The Temple Vanishes",
        text: "With a soft chime of blue light, the stone walls dissolve around you—leaving you standing alone in a quiet meadow with a whispered hint of where Sanvi's shrine will appear next.",
        choices: [
          { t: "Return to town to report the miracle.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Square",
        title: "Gratitude of the Healed",
        text: "The town elders weep with joy as the blinded victims open clear eyes once more and gladly pay the full civic reward.",
        choices: [
          { t: "Accept the town's honors.", to: 7 }
        ]
      },
      7: {
        zone: "Temple of the Dawn",
        title: "A Patient Goddess",
        text: "In your pocket, Sanvi's Destiny Lens pulses gently—the forgotten goddess has marked you as her champion.",
        choices: [
          { t: "Conclude the adventure.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Witness of the All-Seeing Eye",
        text: "You survived the wandering shrine of Sanvi and returned sight to the afflicted.",
        ending: { type: "true", title: "Chosen of the All-Seeing Eye", xp: 215, gold: 210, trophy: "Sapphire Eye of Sanvi" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. THE ALCHEMISTS' GUILDHALL (8 PAGES • LV 6)
  // ==========================================================
  bk_bol_09_alchemists_guild: {
    id: "bk_bol_09_alchemists_guild",
    title: "The Alchemists' Guildhall",
    subtitle: "Stilted Lake Hall & Zaeriez the Rusalka",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Seamstress's Worried Family (Oakhaven Market)",
    summary: "Investigate why curative potions brewed by alchemist Vernor Avilleton are leaving townsfolk listless and enthralled, infiltrate the lakeside Alchemists' Guildhall, and defeat Zaeriez the rusalka and her lake troll.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Guildhall Guardhouse",
        title: "Nervous Veterans",
        safeRetreat: true,
        text: "Half built of fine stone on shore and half perched on wooden stilts sixty feet out over a clear lake, the Alchemists' Guildhall stands shuttered. Hired guards Kewliza and Arleth admit the alchemists have been acting eerily strange lately.",
        choices: [
          { t: "Convince Kewliza and Arleth to let you inspect the tainted potions inside.", badge: "Persuasion DC 12", check: { stat: "spirit", skill: "Persuasion", dc: 12, pass: 2, fail: 2, passMsg: "Relieved someone is looking into it, the veterans unlock the side gate!", failMsg: "You slip past the guardhouse along the lakeside pilings instead." }, onPass: { cw: "GUARD_TRUST" } },
          { t: "Swim quietly beneath the wooden stilts into the lakeside vat-room.", to: 2 }
        ]
      },
      2: {
        zone: "Shoreline Laboratory",
        title: "Enthralled Alchemists",
        text: "Blank-eyed alchemists—including Vernor Avilleton—mechanically drip pale green lake-nectar into healing vials! Blocking the bridge to the stilted lake pavilion lumbers a dripping, moss-covered Lake Troll!",
        enemy: { name: "Zaeriez's Lake Troll", desc: "Regenerating aquatic troll serving as the rusalka's bodyguard.", hp: 54, ac: 14, atk: 8, dmg: 8, abilities: ["seismic_slam", "cleave"], resist: ["cold", "poison"], vuln: ["fire", "acid"], xp: 150, gold: 65, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Cross the timber bridge into the Lakeside Vat Chamber!", to: 3 }
        ]
      },
      3: {
        zone: "Lakeside Vat Chamber",
        title: "Neutralizing the Taint",
        text: "Open vats pull water directly from the deep lake below, ringed with sandboxes meant to smother volatile alchemical fires.",
        choices: [
          { t: "Dump neutralizing salts into the main potion vat to disrupt Zaeriez's charm!", badge: "Arcana / Survival DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 4, fail: 4, passMsg: "The green shimmer dies—weakening Zaeriez's siren magic!", failMsg: "The vat foams violently, alerting the lake fey below!" }, onPass: { cw: "VAT_CLEANSED" } },
          { t: "Ready your weapon at the rim of the central water-well!", to: 4 }
        ]
      },
      4: {
        zone: "Lakeside Vat Chamber",
        title: "Zaeriez the Rusalka",
        text: "Rising gracefully from the central water-vat with streaming emerald hair and a gleaming strand of lake pearls, the wicked rusalka Zaeriez sings a haunting melody as lashing tendrils of water whip across the floor!",
        enemy: { name: "Zaeriez, Lake Rusalka", desc: "Conniving water-fey corrupting the city's potions.", hp: 62, ac: 15, atk: 8, dmg: 9, isBoss: true, abilities: ["soul_drain", "poison_spit", "summon_minion"], resist: ["cold", "poison"], vuln: ["fire", "lightning"], xp: 195, gold: 130, items: ["bq_rusalka_pearls"], weakCw: ["VAT_CLEANSED", "GUARD_TRUST"] },
        choices: [
          { t: "Watch the trance lift from Vernor Avilleton and the surviving alchemists!", to: 5 }
        ]
      },
      5: {
        zone: "Alchemists' Hall",
        title: "Awakening From the Spell",
        text: "Blinking in horror at the tainted vats, Master Vernor quickly brews a restorative counter-draught for the sick seamstress and heals your wounds on the spot!",
        onEnter: { healHp: 15, msg: "Master Vernor restores your health (+15 HP) and brews the seamstress's cure!" },
        choices: [
          { t: "Deliver the antidote to the seamstress's family.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Market",
        title: "Gratitude & Alchemy",
        text: "The seamstress recovers before sundown, and the Alchemists' Guild pays your bounty with a promise of rare future brews.",
        choices: [
          { t: "Accept the guild's reward.", to: 7 }
        ]
      },
      7: {
        zone: "Lakeside Pier",
        title: "Clear Waters",
        text: "Kewliza and Arleth salute as fresh banners rise over the cleansed guildhall.",
        choices: [
          { t: "Complete the adventure.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Savior of the Alchemists' Guild",
        text: "You broke Zaeriez's sinister scheme before the entire town fell under her enchanted potions.",
        ending: { type: "true", title: "Breaker of the Rusalka's Charm", xp: 240, gold: 225, trophy: "Alchemists' Silver Alembic" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. THE HIVE (8 PAGES • LV 6)
  // ==========================================================
  bk_bol_10_the_hive: {
    id: "bk_bol_10_the_hive",
    title: "The Hive",
    subtitle: "Forsaken Hills Termite Mound & Arbeyach Cult",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Townsfolk Searching for Devin Graysmith (Town Square)",
    summary: "Track the abducted blacksmith Devin Graysmith into the flesh-eating termite mounds of the Forsaken Hills and stop three Spawn of Arbeyach from summoning the demonic herald Ia'Affrat.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Forsaken Hills",
        title: "Mounds of Bone",
        safeRetreat: true,
        text: "Sun-bleached bones surround a towering clay termite mound humming with a sickening buzz. Somewhere beneath its hardened chimney, blacksmith Devin Graysmith is bound as the final sacrifice!",
        choices: [
          { t: "Locate the narrow side-tunnel that sees little daytime termite traffic.", badge: "Perception / Survival DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 2, fail: 2, failDmg: 6, passMsg: "You slip into the quiet service tunnel undetected!", failMsg: "Soldier termites ambush you at the chimney rim (-6 HP)!" }, onPass: { cw: "HIVE_STEALTH" } },
          { t: "Hack straight into the fortified clay entrance.", to: 2 }
        ]
      },
      2: {
        zone: "Termite Tunnels",
        title: "Flesh-Eating Swarm",
        text: "Cramped clay passages erupt with chittering Giant Termites and crawling swarms hungry for living meat!",
        enemy: { name: "Carnivorous Termite Swarm", desc: "Voracious giant insects defending the mound.", hp: 50, ac: 14, atk: 7, dmg: 8, abilities: ["poison_spit", "cleave"], resist: ["acid"], vuln: ["fire", "force"], xp: 140, gold: 45, items: rollRandomLoot(["material", "consumable"], 1, "rare"), flee: 1, weakCw: ["HIVE_STEALTH"] },
        choices: [
          { t: "Follow the crimson demonic chanting deeper beneath the mound.", to: 3 }
        ]
      },
      3: {
        zone: "Sacrificial Cavern",
        title: "Devin Graysmith in Chains",
        text: "Beneath a swirling rift at the base of the clay chimney lies blacksmith Devin Graysmith! Three chitinous, insectoid Spawn of Arbeyach chant over a blood circle to summon the demonic herald Ia'Affrat!",
        enemy: { name: "Three Spawn of Arbeyach", desc: "Demonic vermin-fiends completing a catastrophic summoning.", hp: 64, ac: 15, atk: 8, dmg: 9, isBoss: true, abilities: ["summon_minion", "poison_spit", "seismic_slam"], resist: ["poison", "fire"], vuln: ["radiant", "cold"], xp: 205, gold: 135, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare") },
        choices: [
          { t: "Kick apart the blood circle and cut Devin Graysmith free!", to: 4 }
        ]
      },
      4: {
        zone: "Sacrificial Cavern",
        title: "Portal Goes Dormant",
        text: "The buzzing rift snaps shut just as monstrous mandibles begin to push through! Devin gasps in gratitude as you haul him out through the clay tunnels.",
        onEnter: { healHp: 12, msg: "Saved Devin Graysmith and escaped the collapsing mound (+12 HP)!" },
        choices: [
          { t: "Collapse the mound's outer chimney behind you.", to: 5 }
        ]
      },
      5: {
        zone: "Forsaken Hills",
        title: "Fresh Air",
        text: "The remaining termites scatter into the scrubland without the fiends' vermin empathy binding them.",
        choices: [
          { t: "Escort Devin back to town.", to: 6 }
        ]
      },
      6: {
        zone: "Town Forge",
        title: "Honorary Citizen",
        text: "Cheers erupt down the main street as Devin embraces his family—the townsfolk proclaim you an honorary citizen and present a rich purse!",
        choices: [
          { t: "Accept their gratitude and gold.", to: 7 }
        ]
      },
      7: {
        zone: "Town Square",
        title: "A Dormant Warning",
        text: "You note the mound's location for future mages, glad that Ia'Affrat never set foot in the mortal realm.",
        choices: [
          { t: "Complete the adventure.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Bane of the Hive",
        text: "By halting the Spawn of Arbeyach at the final hour, you spared the entire frontier from a demonic locust plague.",
        ending: { type: "true", title: "Crusher of the Hive", xp: 245, gold: 240, trophy: "Amber Termite-Queen Signet" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. TEMPLE OF THE DEEP ONES (8 PAGES • LV 7)
  // ==========================================================
  bk_bol_11_deep_ones: {
    id: "bk_bol_11_deep_ones",
    title: "Temple of the Deep Ones",
    subtitle: "Sunken Island of Shar-Ngolyeth",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Merchant Representative Ricard Baron (Oakhaven Market)",
    summary: "Row through churning fog to the newly risen black-stone island disrupting coastal trade, battle deep ones and their coral drake, and shatter the animated idol of Shar-Ngolyeth before a kraken consumes the sea lanes.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Rocky Shoals",
        title: "Assault on the Rowboat",
        safeRetreat: true,
        text: "Hired by merchant envoy Ricard Baron, you row through choking sea-fog toward a barnacle-clad obsidian island that rose overnight. Suddenly, four amphibian Deep Ones and a circling Coral Drake erupt from the surf!",
        enemy: { name: "Deep Ones & Coral Drake", desc: "Fish-eyed sea cultists and their tamed reef-drake.", hp: 58, ac: 15, atk: 8, dmg: 9, abilities: ["breath", "cleave"], resist: ["cold"], vuln: ["lightning"], xp: 170, gold: 75, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Haul your rowboat onto the black basalt beach and climb toward the Temple Maw.", to: 2 }
        ]
      },
      2: {
        zone: "Basalt Causeway",
        title: "Shadow of the Kraken",
        text: "Enormous tentacles briefly coil beneath the whitewater—an aspect of Shar-Ngolyeth waiting to be fully freed! Hurrying inside the carved sea-temple is your only hope of severing its link.",
        choices: [
          { t: "Study the drowned murals for the idol's weak rune.", badge: "Arcana / Lore DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 3, fail: 3, passMsg: "Destroying the altar's Idolic Deity will banish both Shar-Ngolyeth's aspect and its servants!", failMsg: "The alien glyphs make your head throb." }, onPass: { cw: "IDOL_SECRET" } },
          { t: "Press straight into the Flooded Nave.", to: 3 }
        ]
      },
      3: {
        zone: "Flooded Nave",
        title: "Tide-Priests of the Abyss",
        text: "Waist-deep freezing brine fills the pillared nave where elite Deep One Hybrid Priests chant in bubbling voices!",
        enemy: { name: "Deep One Abyssal Priests", desc: "Hulking amphibious priests channeling freezing surf.", hp: 62, ac: 15, atk: 8, dmg: 9, abilities: ["soul_drain", "nova"], resist: ["cold", "psychic"], vuln: ["lightning", "radiant"], xp: 185, gold: 90, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 2 },
        choices: [
          { t: "Climb the slick altar steps into the Inner Maw!", to: 4 }
        ]
      },
      4: {
        zone: "The Inner Maw",
        title: "Idol of Shar-Ngolyeth",
        text: "Before a pulsating stone Idolic Deity stands the spectral, tide-bound form of Captain Jarzon! 'The oceans shall swallow the dry world!' the living idol booms as both phantom pirate and animated stone deity lunge!",
        enemy: { name: "Idolic Deity of Shar-Ngolyeth", desc: "Living stone avatar of That Which Lurks Beneath the Waves.", hp: 74, ac: 16, atk: 9, dmg: 11, isBoss: true, abilities: ["seismic_slam", "shield_wall", "summon_minion"], resist: ["cold", "physical", "psychic"], vuln: ["lightning", "force"], xp: 255, gold: 175, items: ["bq_deep_ones_trident"], weakCw: ["IDOL_SECRET"] },
        choices: [
          { t: "Cleave the cracked obsidian idol in two!", to: 5 }
        ]
      },
      5: {
        zone: "Black Basalt Shore",
        title: "The Fog Clears",
        text: "As the idol shatters, Jarzon unravels into grey mist and the distant kraken-aspect withers beneath the waves! Blue sky breaks over the shipping lanes once more.",
        choices: [
          { t: "Row out to meet the waiting merchant brig.", to: 6 }
        ]
      },
      6: {
        zone: "Merchant Brig",
        title: "Trade Restored",
        text: "Ricard Baron greets you with cheers and hands over the second half of the trade consortium's gold.",
        choices: [
          { t: "Sail back to Oakhaven.", to: 7 }
        ]
      },
      7: {
        zone: "Oakhaven Market",
        title: "Hero of the Sea Lanes",
        text: "Captains up and down the coast raise their tankards to the breaker of the sunken temple.",
        choices: [
          { t: "Conclude the adventure.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Slayer of the Deep Idol",
        text: "Shar-Ngolyeth's grasp on the mortal coast is broken—for now.",
        ending: { type: "true", title: "Bane of Shar-Ngolyeth", xp: 290, gold: 280, trophy: "Shattered Obsidian Tentacle" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 12. MONUMENT OF THE THUNDERER (8 PAGES • LV 7)
  // ==========================================================
  bk_bol_12_thunderer: {
    id: "bk_bol_12_thunderer",
    title: "Monument of the Thunderer",
    subtitle: "Red Cliff Raiders & Half-Dragon Mage Zahiil",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Caravan Survivors of Siwal (Oakhaven Guildhall)",
    summary: "Cross the churning Green Nuria rapids to the colossal dragon monument of Zulatil the Thunderer, defeat the wyvern-riding Red Cliff Raiders, and stop the cursed half-blue dragon mage Zahiil from consuming a stolen Titan's Divine Spark.",
    totalPages: 8,
    pages: {
      1: {
        zone: "The Green Nuria Rapids",
        title: "Waterfall of the Red Cliffs",
        safeRetreat: true,
        text: "Towering above a thundering waterfall on a river island stands a colossal carved stone dragon—the Monument of Zulatil the Thunderer. Swooping overhead, wyvern-mounted Red Cliff Raiders patrol the chasm!",
        choices: [
          { t: "Swim and rope-line across the swift rapids to the stone island.", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 2, fail: 2, failDmg: 7, passMsg: "You haul yourself onto the slick island rocks cleanly!", failMsg: "Whitewater slams you into jagged stone (-7 HP) before you reach shore!" } },
          { t: "Wait for a cloudbank to slip across the narrow stone aqueduct.", badge: "Stealth DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 2, fail: 2, passMsg: "You evade the circling wyvern riders completely!", failMsg: "A raider spots your movement and dives!" }, onPass: { cw: "WYVERN_EVADED" } }
        ]
      },
      2: {
        zone: "Dragon's Claws Courtyard",
        title: "Red Cliff Wyvern Riders",
        text: "Hardened Nurian ex-mercenaries armed with lances and backed by a snarling tethered Wyvern charge across the sandstone plaza!",
        enemy: { name: "Red Cliff Raiders & Wyvern", desc: "Caravan-raiding mercenaries and their venomous wyvern mount.", hp: 62, ac: 15, atk: 8, dmg: 9, abilities: ["poison_spit", "cleave"], resist: ["poison"], vuln: ["cold", "lightning"], xp: 180, gold: 85, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["WYVERN_EVADED"] },
        choices: [
          { t: "Enter the echoing stone jaws leading into the Monument's sanctum.", to: 3 }
        ]
      },
      3: {
        zone: "Hall of Zulatil",
        title: "Stolen Caravan Plunder",
        text: "Smashed trade crates from Siwal line the carved rib-vaults. A dying raider mutters that Zahiil's first attempt to absorb the glowing Divine Spark cursed him with unstable arcane overload!",
        onEnter: { cw: "ZAHIIL_CURSE_KNOWN", healHp: 12, msg: "Learned of Zahiil's unstable curse (ZAHIIL_CURSE_KNOWN) and found desert potions (+12 HP)!" },
        choices: [
          { t: "Climb the thunder-lit stairwell into the Dragon's Crown!", to: 4 }
        ]
      },
      4: {
        zone: "Crown of the Thunderer",
        title: "Zahiil & The Divine Spark",
        text: "Crowned in crackling blue lightning beside a blinding golden orb hovers Zahiil, the power-hungry Mharoti half-blue dragon mage! 'The Titan's Spark is MINE!' he bellows as arcane thunder shakes the monument!",
        enemy: { name: "Zahiil, Half-Blue Dragon Mage", desc: "Cursed draconic archmage channeling a stolen Titan's Spark.", hp: 78, ac: 16, atk: 9, dmg: 11, isBoss: true, abilities: ["breath", "nova", "shield_wall"], resist: ["lightning", "arcane"], vuln: ["cold", "force"], xp: 265, gold: 185, items: ["bq_thunderer_spark_orb"], weakCw: ["ZAHIIL_CURSE_KNOWN"] },
        choices: [
          { t: "Contain the unstable Divine Spark as Zahiil's curse overwhelms him!", to: 5 }
        ]
      },
      5: {
        zone: "Crown of the Thunderer",
        title: "Thunder Silenced",
        text: "Overwhelmed by the stolen divine power, Zahiil collapses in a burst of sapphire sparks—leaving behind a safe, resonant echo of the Titan's light.",
        choices: [
          { t: "Signal the approaching priest-theurges of Thoth-Hermes across the river.", to: 6 }
        ]
      },
      6: {
        zone: "Red Cliffs Road",
        title: "Shrine of Safe Travel",
        text: "The priest-theurges claim the monument to consecrate a wayshrine for desert travelers, while the surviving raiders scatter to the winds.",
        choices: [
          { t: "Collect the Siwal merchants' caravan reward.", to: 7 }
        ]
      },
      7: {
        zone: "Nurian Tavern",
        title: "Song of the Thunderer",
        text: "Bards strike up a lively ballad celebrating the fall of the Red Cliff Raiders.",
        choices: [
          { t: "Return to Oakhaven.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Tamer of the Red Cliffs",
        text: "The Green Nuria trade roads stand open once more, and the Monument of the Thunderer shines as a beacon for travelers.",
        ending: { type: "true", title: "Victor of the Thunderer's Monument", xp: 295, gold: 285, trophy: "Sapphire Scale of Zahiil" },
        choices: []
      }
    }
  }
});
