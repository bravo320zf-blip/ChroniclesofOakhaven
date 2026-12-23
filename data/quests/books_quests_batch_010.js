/* ============================================================
   BOOK QUESTS — BATCH 010 (12 Quests • All autoDiscover: false)
   Purely in-world subtitles & Inn rumor pool discovery!
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. THE RIVER TOMB (10 PAGES • LV 8)
  // ==========================================================
  bk_b10_tob2_8_river_tomb: {
    id: "bk_b10_tob2_8_river_tomb",
    title: "The River Tomb",
    subtitle: "Exposed Riverbed Crypt of Chieftain Sgavaldyr",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Brildwyn Sunstalker (Rusty Flagon Tavern)",
    summary: "Aid dwarven survivor Brildwyn Sunstalker to enter barbarian chieftain Sgavaldyr's newly exposed riverbed tomb, recover her fallen captain Kressel's body, and destroy the ancient Hongaek unleashed from its sarcophagus.",
    totalPages: 10,
    pages: {
      1: {
        zone: "Dammed Riverbed • Exposed Island",
        title: "Mud-Slick Crypt",
        safeRetreat: true,
        text: [
          "Timber beams creak beneath the booming weight of Foreman Odran's new coffer-dam, holding back twenty feet of churning gray river so that a drowned island barrow gleams wet and green in the cold afternoon light. Dwarven shield-bearer Brildwyn Sunstalker steadies her scarred axe beside the arched lintel, mud caked up to her knees and grief tightening her voice.",
          "\"Three nights ago Captain Kressel marched six blades through that dripping arch expecting plain drowned iron,\" Brildwyn whispers. \"Only I crawled back past the venom-gas. Bring Kressel's body and silver signet back to daylight—before Odran has to crack the sluices ahead of tomorrow's flood!\""
        ],
        choices: [
          { t: "Read the silt-lines above the archway for a dry upper crack bypassing the entry ambush.", badge: "Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 3, fail: 2, passMsg: "Sharp sight! A root-draped drainage notch slips straight into the side sluice alcove above the undead watch!", failMsg: "Clammy river mist masks the masonry until wet boots slap out of the dark!" }, onPass: { cw: "SILT_BYPASS", xp: 30 } },
          { t: "Study the oily green venom-streaks dried across the mud-slick steps before descending.", badge: "Survival DC 14", check: { stat: "spirit", skill: "Survival", dc: 14, pass: 2, fail: 2, passMsg: "You spot every blistered spit-mark and warn the party to keep clear of the flanking niches!", failMsg: "The sour river stench blurs the trail as rusted blades scrape stone ahead." }, onPass: { cw: "VENOM_TRACKED", xp: 25 } },
          { t: "Light a pitch lantern and press straight down the dripping stairs into the entry gallery.", to: 2 }
        ]
      },
      2: {
        zone: "Flooded Entry Gallery",
        title: "Sgavaldyr's Drowned Guard",
        text: [
          "River weeds hang like rotting curtains from iron torch-sconces along the slick stone gallery. Behind overturned barrow shields rise pale, barnacle-crusted tomb warriors bearing bronze axes streaked with dark green plague-ichor!",
          "\"Sgavaldyr sleeps dry no longer!\" rasps their hollow champion as venomous mist curls out of cracked helm-slits."
        ],
        enemy: { name: "Sgavaldyr's Venom-Crypt Undead", desc: "Plague-etched tomb warriors guarding the ancient chieftain.", hp: 66, ac: 16, atk: 9, dmg: 10, undead: true, abilities: ["poison_spit", "cleave"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 195, gold: 85, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["SILT_BYPASS", "VENOM_TRACKED"] },
        choices: [
          { t: "Slip past the shattered shields into the dry side sluice alcove.", to: 3 }
        ]
      },
      3: {
        zone: "Upper Sluice Alcove",
        title: "Odran's Stakes & Salvage",
        text: [
          "A wooden chute wedged between ancient limestone blocks drains stray seepage cleanly down into Foreman Odran's pump trench. Half-wedged beneath a collapsed plank sits a mud-caked mule strongbox from Kressel's ill-fated supply train, alongside pale river-reeds and chalky quicklime dust."
        ],
        choices: [
          { t: "Pick the silt-jammed padlock on Kressel's supply strongbox.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 4, fail: 4, failDmg: 5, passMsg: "Click! Inside gleam 85 GP in campaign silver and a stoppered vial of bitter Antidote!", failMsg: "A rusted spring snaps against your thumb (-5 HP) before the hasp yields!" }, onPass: { gold: 85, items: ["antidote"], xp: 30 } },
          { t: "Crush riverbank quicklime and silver-reeds into a sharp antivenom salve.", badge: "Herbalism DC 14", check: { stat: "spirit", skill: "Herbalism", dc: 14, pass: 4, fail: 4, passMsg: "Crisp minty paste coats every boot and cloak (+14 HP, +4 MP), blunting the Hongaek's plague-mist!", failMsg: "Damp limestone spoils half the batch, leaving only a mild soothing wash." }, onPass: { cw: "ANTIVENOM_BALM", healHp: 14, healMp: 4, xp: 35 } },
          { t: "Follow the carved bronze door deeper into the Drowned Shield-Hall.", to: 4 }
        ]
      },
      4: {
        zone: "Drowned Shield-Hall",
        title: "Relics of Chieftain Sgavaldyr",
        text: [
          "Massive river-smoothed pillars line a vaulted hall hammered with faded bronze plaques praising Chieftain Sgavaldyr—a feared raider sealed alive beneath the current alongside a serpent-fiend sworn never to taste dry air again. Ahead gleams the open stone rim of the Sarcophagus Chamber, echoing with heavy wet coils scraping dry marble."
        ],
        choices: [
          { t: "Decipher the ancient bronze binding-oath stamped on the central torque relief.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 5, fail: 5, passMsg: "You memorize the three broken syllable-wards etched into the plaque—sapping the Hongaek's venom shield!", failMsg: "Centuries of green river-tarnish eat away the final binding rune." }, onPass: { cw: "TORQUE_WARD", xp: 35 } },
          { t: "Edge silently behind the moss-slick pillars to mark where Kressel's pack fell.", badge: "Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 5, fail: 5, passMsg: "Silent as falling silt, you spot the Hongaek coiled blindly beside the fractured coffin—perfect strike angle!", failMsg: "A loose river-pebble pings across the marble, drawing a low hissing rattle from inside!" }, onPass: { cw: "SERPENT_FLANKED", xp: 30 } },
          { t: "Ready steel and advance to the threshold of the broken sarcophagus.", to: 5 }
        ]
      },
      5: {
        zone: "Broken Coffin Threshold",
        title: "Gas Above the Stone Lid",
        text: [
          "A heavy slab of granite lies split squarely in two, weeping pale emerald mist that hangs waist-high across the marble dais. Beside the steps lies Captain Kressel's torn cloak and hammered brass helm, untouched save for smoking acid-burn along the crest."
        ],
        choices: [
          { t: "[Firebolt] Ignite the pocket of drifting tomb-gas to sear the coiled Hongaek before it lunges!", reqSpell: "Firebolt", badge: "Spell • Firebolt", to: 6, onChoose: { cw: "GAS_IGNITED", xp: 40, msg: "A booming orange flash rips across the dais, blistering the Hongaek's plague-scales!" } },
          { t: "[Turn Undead] Channel crisp Dawn-light across the broken slab to quiet lingering barrow spirits!", reqSpell: "Turn Undead", badge: "Spell • Turn Undead", to: 6, onChoose: { cw: "GAS_IGNITED", xp: 40, msg: "Golden radiance burns away the emerald haze, exposing the serpent-horror inside!" } },
          { t: "Heave a silt-heavy bronze brazier off its plinth onto the serpent's lower coils!", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 6, fail: 6, failDmg: 6, passMsg: "CRASH! Heavy bronze slams cleanly onto the dais, knocking the Hongaek off-angle!", failMsg: "Wet algae slips beneath your boot (-6 HP) as the Hongaek rears into the torchlight!" }, onPass: { cw: "SERPENT_FLANKED", xp: 30 } },
          { t: "Step squarely over the threshold and face the unleashed Hongaek!", to: 6 }
        ]
      },
      6: {
        zone: "Sarcophagus Chamber",
        title: "The Sealed Hongaek",
        text: [
          "Rising ten feet tall behind Captain Kressel's battered shield coils the ancient Hongaek—ribbed in bronze-green scales, jaws dripping fuming emerald venom that sizzles across dry flagstones!",
          "With a booming hiss that shakes mud from the vault rafters, the tomb-fiend snaps free of Sgavaldyr's coffin to swallow every warm breath in the crypt!"
        ],
        enemy: { name: "Sgavaldyr's Hongaek", desc: "Ancient venomous horror sealed inside the chieftain's tomb.", isBoss: true, hp: 82, ac: 16, atk: 10, dmg: 11, abilities: ["breath", "poison_spit", "summon_minion"], resist: ["poison", "acid"], vuln: ["fire", "radiant"], xp: 285, gold: 185, items: ["bq_sgavaldyr_venom_axe"], weakCw: ["ANTIVENOM_BALM", "TORQUE_WARD", "SERPENT_FLANKED", "GAS_IGNITED"] },
        choices: [
          { t: "Bind Captain Kressel's body cleanly and search beside the shattered sarcophagus.", to: 7 }
        ]
      },
      7: {
        zone: "Sarcophagus Chamber • Quiet Stillness",
        title: "Kressel's Last Rest",
        text: [
          "As the Hongaek slumps silent across the fractured marble, cool clean draft drifts down from the dammed archway. Beside Kressel's gauntleted hand glints his silver company signet—and a wax-wrapped bronze torque tucked cleanly into Sgavaldyr's empty niche."
        ],
        choices: [
          { t: "Inspect Kressel's cracked leather belt-pouch for the company's buried pay-coins.", badge: "Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 8, fail: 8, passMsg: "You recover Kressel's sealed oilcloth coin-roll (+75 GP) meant for the widow's trust!", failMsg: "Most of the small pouches dissolved into green sludge during the long flood." }, onPass: { gold: 75, xp: 25 } },
          { t: "Bind minor burns with clean bandages and bear Kressel respectfully toward daylight.", to: 8, onChoose: { healHp: 16, msg: "Caught your breath in fresh river air and dressed your wounds (+16 HP)." } }
        ]
      },
      8: {
        zone: "Riverbank Camp",
        title: "A Mercenary's Rest",
        text: [
          "Evening fires crackle warmly along Foreman Odran's timber embankment as Brildwyn Sunstalker kneels beside the wrapped litter of her fallen captain, pressing Kressel's silver signet quietly into her palm.",
          "\"You kept your steel steady where six good swords broke,\" Brildwyn says softly, unbuckling the heavy company pay-chest. \"Kressel would've poured you double himself. Signal Odran—let the river lock Sgavaldyr's name dark forever.\""
        ],
        choices: [
          { t: "Signal Foreman Odran to raise the heavy sluice-gates and march toward Oakhaven.", to: 9 }
        ]
      },
      9: {
        zone: "Oakhaven Road • Rusty Flagon Tavern",
        title: "Rising Waters & A Quiet Toast",
        text: [
          "Behind you, foaming white water booms across the opened dam and climbs swiftly over the dripping stone lintel until only ripples remain where Sgavaldyr's tomb stood. Later beneath the Rusty Flagon's warm beams, Brildwyn lifts a full pewter mug toward Kressel's empty chair and nods gratefully to your party."
        ],
        choices: [
          { t: "Raise your mug in tribute and complete the chronicle.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Conqueror of the River Tomb",
        text: "The ancient Hongaek lies broken beneath twenty feet of cold running river, Kressel's company rests honored, and Sgavaldyr's bronze torque gleams quietly beside your name.",
        ending: { type: "true", title: "Slayer of the River Tomb", xp: 320, gold: 305, trophy: "Sgavaldyr's Bronze Torque" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. HOUSE OF THE WORM GOD (10 PAGES • LV 9)
  // ==========================================================
  bk_b10_tob2_9_worm_god: {
    id: "bk_b10_tob2_9_worm_god",
    title: "House of the Worm God",
    subtitle: "Slum Manor of the Cannibal Cult & Vengeful Undead",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Merchant Osdek Tanner (Rusty Flagon Tavern)",
    summary: "Track merchant Osdek Tanner's missing wife Sylvia to a dilapidated crime-boss manor in the slums—where cannibal cultists of the Worm God Hriggala were slaughtered and raised as undead horrors by their own vengeful victim!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Slum Alley • Leaning Manor",
        title: "Whispers Behind Rotten Shutters",
        safeRetreat: true,
        text: [
          "Drizzling alley fog pools around broken cobblestones outside a sagging three-story tenement once owned by a vanished crime boss. Merchant Osdek Tanner wrings his rain-soaked wool cap, knuckles pale as bone: \"Watch-Sergeant Merek promised pitch-torches at dawn, but Sylvia can't wait that long! Three beggars swore they heard her crying through that attic grate before the shutters slammed shut.\"",
          "Faint sweet rot curls through the keyhole—mingled with guttering tallow smoke and dry scraping footsteps across warped parlor boards."
        ],
        choices: [
          { t: "Scan the rain-slick brick eaves for a hidden delivery hatch bypassing the parlor ambush.", badge: "Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 3, fail: 2, passMsg: "There! An unbolted cellar coal-chute drops cleanly beside the feast hall—catching the undead off-angle!", failMsg: "Soot smears the brick shadows as rattling hands smash open the front latch!" }, onPass: { cw: "ALLEY_HATCH", xp: 30 } },
          { t: "Press an ear beneath the cracked parlor shutter to count the shuffling cultists inside.", badge: "Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 2, fail: 2, passMsg: "You count every blind lunge and mark the doorway's clear flank before bursting in!", failMsg: "A loose cobblestone clicks beneath your heel, rousing hollow moans indoors!" }, onPass: { cw: "CULT_SCOUTED", xp: 25 } },
          { t: "Kick straight through the warped front door with weapon drawn!", to: 2 }
        ]
      },
      2: {
        zone: "Slum Manor Parlor",
        title: "The Slaughtered Cult",
        text: [
          "Toppled oak benches and torn velvet drapes scatter across grease-stained floorboards. Half a dozen cannibal zealots of the Worm God Hriggala stagger upright in torn crimson aprons—their throats jaggedly slashed, pale writhing worms pulsing inside their ribs as a deeper fury drags them relentlessly forward!"
        ],
        enemy: { name: "Risen Cultists of Hriggala", desc: "Slaughtered cannibal zealots animated by the Worm God.", hp: 74, ac: 16, atk: 10, dmg: 11, undead: true, abilities: ["poison_spit", "soul_drain"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 230, gold: 105, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["ALLEY_HATCH", "CULT_SCOUTED"] },
        choices: [
          { t: "Step over the shattered shrine into the candle-smoked feast hall.", to: 3 }
        ]
      },
      3: {
        zone: "Blood-Stained Feast Hall",
        title: "The Fallen Crime-Boss Ledger",
        text: [
          "A long banquet table groans beneath melted tallow idols shaped like spiraling eyeless worms. Clearly the cult slaughtered their own host before a far darker wrath butchered them all in turn—for deep claw-gouges rake straight through oak beams leading toward the cellar stairs."
        ],
        choices: [
          { t: "Dissect the tallow worm-sigil chalked beneath the altar to weaken Hriggala's curse.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 4, fail: 4, passMsg: "Snapping the salt-line breaks the manor's necrotic siphon—weakening the vengeful horror downstairs!", failMsg: "Soot flares cold across your fingers before you trace the hinge rune." }, onPass: { cw: "WORM_SIGIL_BROKEN", xp: 35 } },
          { t: "Pry open the old crime-boss's false floorboard chest beside the hearth.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 4, fail: 4, failDmg: 6, passMsg: "Jackpot! Inside rest 110 GP in laundered silver and a corked Health Potion!", failMsg: "A rusted needle-spring bites your knuckle (-6 HP), though the lid springs clear!" }, onPass: { gold: 110, items: ["health_potion"], xp: 30 } },
          { t: "Move quietly past the banquet table into the rot-wood pantry.", to: 4 }
        ]
      },
      4: {
        zone: "Rot-Wood Pantry & Cellar Hatch",
        title: "Acid on the Stairs",
        text: [
          "Thin amber drips hiss faintly down the mossy cellar steps where acid-slick oozes trail blindly beneath the cult's abandoned meat-hooks. From far below floats a trembling woman's whisper: \"Please... someone... the door won't open!\""
        ],
        choices: [
          { t: "Crush dried pantry cloves and salt-root into a pungent mask against the cellar miasma.", badge: "Herbalism DC 14", check: { stat: "spirit", skill: "Herbalism", dc: 14, pass: 5, fail: 5, passMsg: "Sharp clove-oil clears your chest (+14 HP, +5 MP) and dulls the cellar rot!", failMsg: "Brittle dusty spice crumbles harmlessly before binding." }, onPass: { cw: "CLOVE_WARD", healHp: 14, healMp: 5, xp: 30 } },
          { t: "Trace clean dry flagstones along the wall to dodge the dripping oozes' seam.", badge: "Survival DC 14", check: { stat: "spirit", skill: "Survival", dc: 14, pass: 5, fail: 5, passMsg: "You mark every dry step cleanly down the cellar throat—flanking the revenant below!", failMsg: "Slick grease catches your heel halfway down the cramped shaft." }, onPass: { cw: "OOZE_BYPASS", xp: 30 } },
          { t: "Ease open the bolted hatch and look down into the cistern cellar.", to: 5 }
        ]
      },
      5: {
        zone: "Rim of the Cistern Cellar",
        title: "Voice From the Iron Cage",
        text: [
          "Through drifting yellow vapor you see Sylvia Tanner huddled safely behind rusted iron bars—while ten paces ahead hovers a gaunt, fury-lit revenant trailing broken chain links, surrounded by two bubbling cellar oozes!"
        ],
        choices: [
          { t: "[Firebolt] Scorch the nearest acid-ooze pool back down the cellar drain!", reqSpell: "Firebolt", badge: "Spell • Firebolt", to: 6, onChoose: { cw: "OOZE_SCORCHED", xp: 40, msg: "Crackling flame pops the oozes back into steam, clearing your line toward the revenant!" } },
          { t: "[Turn Undead] Raise crisp radiant light to steady Sylvia and rattle the revenant's wrath!", reqSpell: "Turn Undead", badge: "Spell • Turn Undead", to: 6, onChoose: { cw: "OOZE_SCORCHED", xp: 40, msg: "Pure dawn-light sears the dark cellar haze, shaking the vengeful horror's poise!" } },
          { t: "Call out clearly that Sylvia Tanner is a fellow captive—not one of the cultists!", badge: "Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 6, fail: 6, passMsg: "The revenant pauses a heartbeat, torn by ancient pity—giving you a huge opening!", failMsg: "Blinded by endless betrayal, the revenant screeches and charges straight up the stairs!" }, onPass: { cw: "SPIRIT_EASED", xp: 35 } },
          { t: "Vault the iron stair-rail and face Hriggala's Vengeful Revenant!", to: 6 }
        ]
      },
      6: {
        zone: "Manor Basement",
        title: "The Vengeful Victim & Cellar Oozes",
        text: [
          "Beside the locked storage cage holding terrified Sylvia Tanner rises the terrifying, wrath-driven Undead Revenant that butchered the entire cannibal cult—pale eyes burning like white-hot coals while acid-dripping cellar oozes surge along its flanks!"
        ],
        enemy: { name: "Hriggala's Vengeful Revenant", desc: "Powerful undead horror born from the cannibal cult's final crime.", isBoss: true, hp: 92, ac: 17, atk: 11, dmg: 12, undead: true, abilities: ["soul_drain", "cleave", "summon_minion"], resist: ["necrotic", "acid"], vuln: ["radiant", "fire"], xp: 325, gold: 215, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["WORM_SIGIL_BROKEN", "CLOVE_WARD", "OOZE_BYPASS", "OOZE_SCORCHED", "SPIRIT_EASED"] },
        choices: [
          { t: "Break the padlock on Sylvia's cage and guide her safely out into clean night air!", to: 7 }
        ]
      },
      7: {
        zone: "Manor Cellar • The Broken Cage",
        title: "Mercy Beyond Vengeance",
        text: [
          "As the revenant crumbles quietly into peaceful gray dust, its burning gaze softens for a single heartbeat before fading forever. Sylvia Tanner stumbles sobbing into your cloak as clean alley rain sweeps softly down through the open chute."
        ],
        choices: [
          { t: "Sweep a torn silk satchel beside the cage for Sylvia's stolen merchant rings.", badge: "Lockpicking DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 8, fail: 8, passMsg: "Unscathed! You return her keepsake box and pocket a grateful finder's share (+55 GP).", failMsg: "The rusted clasp gave way earlier, leaving nothing inside." }, onPass: { gold: 55, xp: 25 } },
          { t: "Wrap Sylvia in a dry wool cloak and lead her swiftly home to Osdek.", to: 8, onChoose: { healHp: 16, msg: "Caught your breath in clean rain-washed night air (+16 HP)." } }
        ]
      },
      8: {
        zone: "Tanner Residence",
        title: "Reunion in Tears",
        text: [
          "Lanterns burst bright across the Tanner stoop as Osdek drops to both knees holding Sylvia close, weeping with fierce relief. \"Every copper I swore—and my house's word for life,\" Osdek promises, pressing his bulging purse into your hands while a runner sprints for Watch-Sergeant Merek's torch squad."
        ],
        choices: [
          { t: "Join Watch-Sergeant Merek back at the cursed tenement.", to: 9 }
        ]
      },
      9: {
        zone: "City Slums • Oakhaven Market",
        title: "Ashes of the Cult",
        text: [
          "Pitch-soaked faggots roar cleanly against the dawn sky as Merek's watchmen burn Hriggala's tainted manor down to bare wet cobblestones—every trace of worm-wax and cellar rot washed away beneath the smoke. By afternoon, grateful shopkeepers across Oakhaven Market nod warmly whenever your boots pass by."
        ],
        choices: [
          { t: "Accept Osdek's silver gratitude seal and complete the chronicle.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Purger of the Worm House",
        text: "Sylvia Tanner sleeps safe beside her hearth, Hriggala's slum shrine lies in clean cold ash, and the city streets rest quiet once more.",
        ending: { type: "true", title: "Deliverer of Sylvia Tanner", xp: 365, gold: 350, trophy: "Tanner's Silver Gratitude Seal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. TERROR AT MOUNTAIN LOTUS TEMPLE (6 PAGES • LV 10)
  // ==========================================================
  bk_b10_tob2_10_mountain_lotus: {
    id: "bk_b10_tob2_10_mountain_lotus",
    title: "Terror at Mountain Lotus Temple",
    subtitle: "Remote Mountain Vale & The Damned Priestess",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Storm-Stranded Pilgrim (Rusty Flagon Tavern)",
    summary: "Seek shelter from a howling mountain blizzard inside the once-peaceful Mountain Lotus Temple—only to unmask the kindly aged priestess as a damned fiendish vessel who walled up the temple's true clergy alive!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Mountain Lotus Sanctuary",
        title: "The Kindly Hostess",
        safeRetreat: true,
        text: "An aged priestess welcomes you out of the blizzard with warm herbal tea—yet faint scratching echoes from behind the newly mortared rear wall, and the tea smells faintly of bitter nightshade!",
        choices: [
          { t: "Notice the poisoned tea and fresh mortar before nightfall!", badge: "Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 2, fail: 2, failDmg: 8, passMsg: "You dash the cup aside—catching the fiend before her midnight ambush!", failMsg: "Bitter poison sears your throat (-8 HP) as the lanterns snap out!" }, onPass: { cw: "FIEND_UNMASKED" } },
          { t: "Demand to know who is trapped behind the mortared sanctuary wall!", to: 2 }
        ]
      },
      2: {
        zone: "Darkened Nave",
        title: "The Fiendish Vessel",
        text: "Shedding her kindly human illusion in a burst of brimstone, the damned priestess twists into a towering, clawed Fiendish Vessel commanding restless walled-up spirits!",
        enemy: { name: "The Damned Mountain Lotus Fiend", desc: "Cruel demonic vessel wearing the corpse of a fallen priestess.", hp: 104, ac: 17, atk: 12, dmg: 13, xp: 375, gold: 255, items: ["bq_mountain_lotus_rosary"], weakCw: ["FIEND_UNMASKED"] },
        choices: [
          { t: "Break down the mortared back wall to free any surviving pilgrims and consecrate the dead!", to: 3 }
        ]
      },
      3: {
        zone: "Inner Cloister",
        title: "Survivors Freed",
        text: "Weak and shivering, two trapped pilgrims stumble into the light—blessing you with tears as morning sun breaks over the snow-covered lotus vale!",
        onEnter: { healHp: 20, msg: "Consecrated the Mountain Lotus altar (+20 HP)!" },
        choices: [
          { t: "Escort the rescued travelers down the mountain pass.", to: 4 }
        ]
      },
      4: {
        zone: "Mountain Pass",
        title: "Peace Restored",
        text: "Monks from the lower valley vow to rededicate Mountain Lotus Temple to honest shelter.",
        choices: [
          { t: "Return to Oakhaven.", to: 5 }
        ]
      },
      5: {
        zone: "Temple of the Dawn",
        title: "Blessed Beads",
        text: "The Purified Mountain Lotus Beads hum softly with mountain calm.",
        choices: [
          { t: "Complete the adventure.", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Purifier of Mountain Lotus",
        text: "The fiendish deception is broken and the mountain pass is safe for travelers once more.",
        ending: { type: "true", title: "Cleanser of Mountain Lotus Temple", xp: 420, gold: 405, trophy: "Carved Jade Lotus" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. TUNNELS BELOW SKULLTOP TOR (6 PAGES • LV 11)
  // ==========================================================
  bk_b10_tob2_11_skulltop_tor: {
    id: "bk_b10_tob2_11_skulltop_tor",
    title: "Tunnels Below Skulltop Tor",
    subtitle: "The Buried Giant's Skull & Thin Giants Thargoz and Valgor",
    difficulty: "Deadly",
    recommendedLevel: 11,
    autoDiscover: false,
    discoverySource: "Shrewd Diplomat Halemyr (Rusty Flagon Tavern)",
    summary: "Venture beneath the towering half-buried giant's skull crowning Skulltop Tor to recover diplomat Halemyr's sensitive legal coffer from the vicious, caravan-eating thin giants Thargoz and Valgor!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Skulltop Tor • Jaw Entrance",
        title: "Beneath the Giant's Skull",
        safeRetreat: true,
        text: "A colossal ancient giant's skull looms over the shadowed hill, its yawning mouth opening into old dwarven bedrock tunnels littered with shattered caravan crates!",
        choices: [
          { t: "Creep quietly through the narrow dwarven prayer-tunnels to outflank the giants.", badge: "Stealth DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 2, fail: 2, passMsg: "You spot both thin giants arguing over the locked diplomat's coffer!", failMsg: "Loose gravel echoes down the skull-shaft!" }, onPass: { cw: "SKULLTOP_FLANK" } },
          { t: "Advance boldly down the main bone-lined cavern!", to: 2 }
        ]
      },
      2: {
        zone: "Bedrock Larder",
        title: "Thargoz & Valgor, Thin Giants",
        text: "Gaunt, towering, and impossibly swift for their size, the pair of vicious Thin Giants—Thargoz and Valgor—lunge out of the narrow tunnels swinging iron meat-hooks!",
        enemy: { name: "Thargoz & Valgor, Thin Giants", desc: "Lanky, ferocious caravan-ambushing giants of Skulltop Tor.", hp: 112, ac: 18, atk: 12, dmg: 14, xp: 415, gold: 290, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["SKULLTOP_FLANK"] },
        choices: [
          { t: "Recover Halemyr's intact iron-bound legal coffer from the giants' hoard!", to: 3 }
        ]
      },
      3: {
        zone: "Highland Road",
        title: "Discretion Rewarded",
        text: "Diplomat Halemyr checks the unbroken wax seal on his coffer with a cool smile and pays out the full 1,000 GP diplomatic retainer without asking questions.",
        choices: [
          { t: "Pocket the heavy purse and depart.", to: 4 }
        ]
      },
      4: {
        zone: "Caravan Waystation",
        title: "Safe Passages",
        text: "With Thargoz and Valgor slain, merchant wagons roll past Skulltop Tor in safety.",
        choices: [
          { t: "Return to Oakhaven.", to: 5 }
        ]
      },
      5: {
        zone: "Oakhaven Guildhall",
        title: "Quiet Professionals",
        text: "Halemyr's gratitude opens influential doors across the frontier.",
        choices: [
          { t: "Finish the adventure.", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Conqueror of Skulltop Tor",
        text: "The thin giants' ambush days are ended and Halemyr's secrets stay secure.",
        ending: { type: "true", title: "Slayer of Skulltop Tor", xp: 460, gold: 450, trophy: "Halemyr's Wax-Sealed Signet" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. CRUCIBLE OF GOLEMS (10 PAGES • LV 12)
  // ==========================================================
  bk_b10_tob2_12_crucible: {
    id: "bk_b10_tob2_12_crucible",
    title: "Crucible of Golems",
    subtitle: "Reactivated Magocracy Foundry & Wizard Azadin",
    difficulty: "Deadly",
    recommendedLevel: 12,
    autoDiscover: false,
    discoverySource: "Elfmarked Historian Xarelian (Rusty Flagon Tavern)",
    summary: "Descend into an ancient underground golem foundry reactivated by conniving wizard Azadin—who bluffed construct overseer D-064976 into churning out a war-golem army to conquer the surrounding cities!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Foundry Entry Vault",
        title: "The Waking Furnace",
        safeRetreat: true,
        text: "Heat rolls up the obsidian stairwell like breath from a sleeping dragon. Below, massive iron conveyor rails creak to life across a cavern of bronze arches, carrying glowing clay-and-iron chassis toward a blazing vat. Historian Xarelian's brass cipher-rod hums in your palm—proof that Azadin is a usurper, if you can reach Fabricator D-064976 before the prototype sentries crush you.",
        choices: [
          { t: "Slip along the upper steam-catwalk to inspect the foundry's control gallery.", badge: "Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 2, fail: 3, passMsg: "You move unseen through the billowing steam vents onto the brass catwalk!", failMsg: "A loose grate clangs—drawing the heavy footsteps of iron prototypes below!" } },
          { t: "Trace the magocracy rune-conduits lining the entry arch for an auxiliary override.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 4, fail: 3, passMsg: "You spot a concealed maintenance hatch leading straight into the Slag Control Room!", failMsg: "A surge of static drives you down toward the main assembly floor." } },
          { t: "March boldly onto the main assembly floor to confront the prototypes head-on!", to: 3 }
        ]
      },
      2: {
        zone: "Upper Steam Catwalk",
        title: "The Artificer's Ledger",
        text: "High above the roaring furnaces, an abandoned foreman's desk holds stamped copper punch-cards and a sealed pouch of tempered runed shards. One punch-card bears the exact command tone that forces prototype golems into diagnostic slow-motion.",
        onEnter: { cw: "PROTO_SLOWED", xp: 60, items: ["runed_shards", "iron_ore"] },
        choices: [
          { t: "Drop quietly into the Slag Control Room to vent the foundry's magma pressure.", to: 4 },
          { t: "Descend the gantry ladder onto the Assembly Line of War.", to: 3 }
        ]
      },
      3: {
        zone: "Foundry Entry Vault",
        title: "Assembly Line of War",
        text: "Arcane furnaces roar beneath centuries-old stonework as newly cast iron prototypes march off glowing conveyor rails! Their furnace-lit visors lock onto you in unison, heavy gauntlets slamming together with a shower of sparks!",
        enemy: { name: "Azadin's Prototype War-Golems", desc: "Freshly forged iron constructs guarding the foundry floor.", hp: 94, ac: 18, atk: 12, dmg: 13, xp: 330, gold: 160, items: rollRandomLoot(["material", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["PROTO_SLOWED"] },
        choices: [
          { t: "Duck into the Slag Control Room before approaching the central crucible.", to: 4 },
          { t: "Stride directly up the bronze ramp to Fabricator D-064976's pulpit!", to: 5 }
        ]
      },
      4: {
        zone: "Slag Control Room",
        title: "Valves of Molten Iron",
        text: "Brass pressure gauges tremble near the red line as glowing slag pipes feed directly into the Crucible Core's lightning coils. Venting the auxiliary manifold would strip power from Azadin's storm-grid—if you can open the seized iron wheel without getting scalded.",
        choices: [
          { t: "Wrench the seized pressure wheel open with raw strength!", badge: "Athletics DC 15", check: { stat: "might", skill: "Athletics", dc: 15, pass: 5, fail: 5, failDmg: 10, passMsg: "Hissing steam floods the outer coils—cutting Azadin's crucible power in half!", failMsg: "Scalding steam lashes your forearm (-10 HP), though the pressure drops enough to stagger the coils!" }, onPass: { cw: "COILS_DRAINED", xp: 75, items: ["obsidian_dust", "alchemical_oil"] } },
          { t: "Pick the brass governor lock to safely bleed the arcane capacitor.", badge: "Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 5, fail: 5, failDmg: 8, passMsg: "Click! The capacitor vents cleanly, starving Azadin's crucible coils!", failMsg: "An arcane spark snaps across your tools (-8 HP) as you retreat toward the Overseer's pulpit!" }, onPass: { cw: "COILS_DRAINED", xp: 75, items: ["runed_shards", "alchemical_oil"] } },
          { t: "Leave the valves alone and head straight to Fabricator D-064976's pulpit.", to: 5 }
        ]
      },
      5: {
        zone: "Overseer's Pulpit",
        title: "Fabricator D-064976",
        text: "Mounted on a rotating brass armature above the melting vat hovers Fabricator D-064976—an ancient, many-lensed construct overseer intoning production tallies in a resonant metallic voice. 'MAGOCRACY WAR-ORDER ACTIVE,' it chimes. 'STATE CLEARANCE OR BE RECYCLED.'",
        choices: [
          { t: "Present Xarelian's authentic magocracy shutdown cipher and expose Azadin's forgery!", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 6, fail: 7, passMsg: "D-064976's lenses flare emerald—branding Azadin an unauthorized intruder!", failMsg: "Azadin's remote jammer scrambles the cipher, forcing you to storm the crucible by steel!" }, onPass: { cw: "FABRICATOR_SWAYED", xp: 80 } },
          { t: "Argue calmly under old Magocracy charter law that the war ended centuries ago.", badge: "Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 6, fail: 7, passMsg: "After a whirring pause, D-064976 halts the assembly line and turns its spotlights on Azadin!", failMsg: "D-064976 clicks dismissively and locks its shutters—leaving Azadin in command!" }, onPass: { cw: "FABRICATOR_SWAYED", xp: 80 } },
          { t: "Bypass the pulpit and charge straight onto the Crucible Core catwalk!", to: 7 }
        ]
      },
      6: {
        zone: "Overseer's Pulpit",
        title: "Protocol Revoked",
        text: "Klaxons chime in a clear silver cadence. 'USURPER CONFIRMED,' Fabricator D-064976 announces, slamming magnetic clamps onto the conveyor rails and venting a cool restoring mist over your shoulders. 'AUTHORIZING AUXILIARY CLEARANCE TO TERMINATE INTRUDER AZADIN.'",
        onEnter: { healHp: 14, healMp: 6, items: ["iron_ore", "runed_shards"] },
        choices: [
          { t: "Advance onto the Crucible Core catwalk as D-064976 locks Azadin's exits!", to: 7 }
        ]
      },
      7: {
        zone: "The Crucible Core",
        title: "Wizard Azadin's Last Stand",
        text: "Surrounded by crackling lightning coils atop the central melting vat, conniving wizard Azadin snarls as his grand conquest unravels. 'Fool! With a thousand iron legions, every barony from Oakhaven to the coast would have knelt!' Raising a storm-carved staff, he unleashes blinding arcs alongside his towering Crucible Golem!",
        enemy: { name: "Wizard Azadin & Crucible Golem", desc: "Ambitious conqueror-mage and his towering foundry guardian.", hp: 124, ac: 18, atk: 13, dmg: 15, xp: 470, gold: 330, items: ["bq_crucible_fabricator_core"], flee: 5, weakCw: ["FABRICATOR_SWAYED", "COILS_DRAINED"] },
        choices: [
          { t: "Place Fabricator D-064976 into peaceful stasis using Xarelian's cipher!", badge: "Codeword: Fabricator Swayed", reqCw: "FABRICATOR_SWAYED", to: 8 },
          { t: "Pull the master kill-switch and seal the Crucible Core permanently.", to: 9 }
        ]
      },
      8: {
        zone: "The Crucible Core",
        title: "A Grateful Overseer",
        text: "D-064976 bows its brass chassis with solemn precision. 'THANK YOU, CUSTODIAN. ENTERING STANDBY UNTIL LAWFUL PEACE.' Before its lenses dim, a concealed vault drawer clicks open, offering a stipend of ancient gold and pristine dragon-forged alloys.",
        onEnter: { gold: 90, xp: 85, items: ["dragonscale_scrap", "runed_shards"] },
        choices: [
          { t: "Seal the obsidian blast doors and ascend to the surface ruins.", to: 10 }
        ]
      },
      9: {
        zone: "The Crucible Core",
        title: "Anvils Silenced",
        text: "With a thunderous clang, the master kill-switch drops. The lightning coils die in a shower of blue sparks, the molten vat cools beneath a crust of dark slag, and the half-built war-golems freeze motionless along the rails.",
        choices: [
          { t: "Seal the obsidian blast doors and ascend to the surface ruins.", to: 10 }
        ]
      },
      10: {
        zone: "Surface Ruins • Epilogue",
        title: "Master of the Crucible",
        text: "Outside the buried arch, Historian Xarelian exhales in profound relief as the distant rumble beneath the hills fades to silence. Back in Oakhaven, the Guildhall's artificers marvel at your notes on D-064976, and no iron legion will ever march upon the frontier.",
        ending: { type: "true", title: "Breaker of the Golem Crucible", xp: 520, gold: 495, trophy: "Magocracy Shutdown Key" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. FIRE AND FURY (6 PAGES • LV 14)
  // ==========================================================
  bk_b10_tob2_13_fire_fury: {
    id: "bk_b10_tob2_13_fire_fury",
    title: "Fire and Fury",
    subtitle: "Olov Yurak Volcano & The Elemental Cherufe",
    difficulty: "Deadly",
    recommendedLevel: 14,
    autoDiscover: false,
    discoverySource: "Outraged Highland Traveler (Rusty Flagon Tavern)",
    summary: "Ascend the lava-veined slopes of active volcano Olov Yurak to slay the volatile elemental Cherufe—ending three centuries of terrifying blood sacrifices demanded from the farming villages below!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Slopes of Olov Yurak",
        title: "Rivers of Magma",
        safeRetreat: true,
        text: "Rich volcanic fields give way to jagged obsidian ridges where molten rivers hiss beneath choking ash clouds. Magma elementals and salamander zealots guard the fiery rim of the caldera!",
        enemy: { name: "Caldera Magma Guardians", desc: "Blazing volcanic elementals patrolling Olov Yurak's rim.", hp: 108, ac: 18, atk: 13, dmg: 14, xp: 385, gold: 185, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Descend onto the glowing basalt shelf to challenge the Cherufe!", to: 2 }
        ]
      },
      2: {
        zone: "Olov Yurak Caldera",
        title: "The Volcanic Cherufe",
        text: "Rising from a churning lake of liquid rock like a living mountain of glowing magma and obsidian fangs, the colossal elemental Cherufe roars for its overdue sacrifice—hurling molten boulders!",
        enemy: { name: "Cherufe of Olov Yurak", desc: "Volatile, ancient volcanic elemental titan demanding human tribute.", hp: 142, ac: 19, atk: 14, dmg: 17, xp: 580, gold: 410, items: ["bq_cherufe_magma_mantle"] },
        choices: [
          { t: "Watch the caldera's fury subside into calm, cooling stone!", to: 3 }
        ]
      },
      3: {
        zone: "Foothill Villages",
        title: "Free From Sacrifice",
        text: "When the ominous red glow over Olov Yurak cools to gentle white steam, entire villages erupt in tears and song—never again will they surrender their kin to the mountain!",
        onEnter: { healHp: 25, msg: "Celebrated as saviors of the valley (+25 HP)!" },
        choices: [
          { t: "Accept the villages' heartfelt harvest gold.", to: 4 }
        ]
      },
      4: {
        zone: "Volcanic Road",
        title: "Fertile Peace",
        text: "Golden wheat sways peacefully beneath a quiet peak.",
        choices: [
          { t: "Return to Oakhaven.", to: 5 }
        ]
      },
      5: {
        zone: "Rusty Flagon Tavern",
        title: "Songs of the Caldera",
        text: "Your Olov Yurak Cinder-Mantle glows softly like hearth-embers.",
        choices: [
          { t: "Finish the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Slayer of the Cherufe",
        text: "Three centuries of volcanic terror are ended forever.",
        ending: { type: "true", title: "Tamer of Olov Yurak", xp: 625, gold: 590, trophy: "Cooled Obsidian Heart" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. A STARRY BREACH (10 PAGES • LV 3)
  // ==========================================================
  bk_b10_p2_1_starry_breach: {
    id: "bk_b10_p2_1_starry_breach",
    title: "A Starry Breach",
    subtitle: "Frozen Wastes Portal & The Void Wyrmling",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Frostbitten Scout (Rusty Flagon Tavern)",
    summary: "Brave a shimmering cosmic rift torn open in the frozen northern wastes, uncover a lost expedition's counter-key, shatter the void anchor-cairns, and defeat the hoarding Void Wyrmling guarding the Void-Touched Buckler!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Frostbitten Trailhead",
        title: "Twilight Above the Snowline",
        safeRetreat: true,
        text: "Frostbitten scout Halvar warned you of impossible noon-day stars hanging over the northern glacier-pass. Standing atop the windswept ridge, you see it for yourself: a jagged tear into silent, starry blackness hovers twenty feet above the snow-bowl, pulling drifting snowflakes upward in slow silver spirals! Half-buried in the drifts below lie the canvas tents of an overdue surveying expedition—while strange crystalline sparks dance along the snow-rim.",
        choices: [
          { t: "Study the unnatural starlight and snow-drifts to spot the breach's anchor-stones.", badge: "Perception / Survival DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 2, failDmg: 3, passMsg: "You trace three glowing frost-cairns pinning the starry tear open!", failMsg: "A sudden void-chilled squall bites your face (-3 HP) as you crest the bluff." }, onPass: { cw: "RIFT_STUDIED", xp: 20, msg: "Mapped the breach's gravity pockets (RIFT_STUDIED, +20 XP)!" } },
          { t: "Circle leeward behind the buried expedition tents to search for supplies unseen.", badge: "Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 3, fail: 4, passMsg: "You slip silently down the snow-bank right to the surveyors' tent!", failMsg: "Crusty snow crunches loudly—crystalline shapes peel off the rift and swoop down!" } },
          { t: "Descend straight into the snow-bowl toward the humming starry tear.", to: 4 }
        ]
      },
      2: {
        zone: "Glacier Ridge",
        title: "The Anchor-Cairns",
        text: "From the wind-scoured bluff you can see the full geometry of the anomaly: three frost-encrusted standing stones etched with spiraling void-glyphs hum around the clearing, acting as anchors for the starry tear. Beside the eastern stone sits the half-collapsed expedition tent, where a shuttered brass lantern still glows faintly beneath the drift.",
        choices: [
          { t: "Slip down to the half-collapsed expedition tent to search for notes and supplies.", to: 3 },
          { t: "Move directly on the humming eastern Rune-Cairn to destabilize the breach!", to: 5 }
        ]
      },
      3: {
        zone: "The Frozen Camp",
        title: "The Surveyors' Last Stand",
        text: "Inside the wind-torn canvas tent rests the frost-preserved journal of Cartographer Elin, a sealed brass flask of spiced mountain brandy (+8 HP), 35 GP in expedition coin, and a slender silver tuning-fork tagged 'Void-Harmonic Counter-Key'. Her final scrawled entry warns: 'The rift isn't empty—a young Void Wyrmling nested inside our supply sled, hoarding our steel! Strike this silver fork against an anchor-cairn to scramble its gravity-breath!'",
        onEnter: { cw: "SILVER_FORK", healHp: 8, gold: 35, xp: 20, msg: "Recovered Elin's journal, the Silver Counter-Fork (SILVER_FORK), +8 HP, & 35 GP (+20 XP)!" },
        choices: [
          { t: "Slip toward the eastern Rune-Cairn to test the Silver Counter-Fork first!", to: 5 },
          { t: "Stride straight into the Frozen Rift Clearing to face the wyrmling!", to: 6 }
        ]
      },
      4: {
        zone: "Snow-Bowl Rim",
        title: "Star-Touched Ice Mephits",
        text: "As you wade into the knee-deep drifts, jagged shards of starlight peel off the hovering breach and coalesce into three cackling Void-Touched Ice Mephits, their crystalline wings trailing frozen stardust!",
        enemy: { name: "Void-Touched Ice Mephits", desc: "Crystalline frost-sprites warped by cosmic starlight.", hp: 24, ac: 12, atk: 5, dmg: 5, xp: 55, gold: 25, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["RIFT_STUDIED"] },
        choices: [
          { t: "Duck into the nearby half-buried surveyors' tent to search for supplies.", to: 3 },
          { t: "Advance to the humming eastern Rune-Cairn anchoring the Starry Breach.", to: 5 }
        ]
      },
      5: {
        zone: "Eastern Rune-Cairn",
        title: "Breaking the Anchor",
        text: "Frost-rimmed void-glyphs pulse violet across the waist-high standing stone, feeding cold cosmic gravity straight into the hovering tear. High above the clearing, a sleek star-flecked shadow circles lazily over its glittering hoard of fallen explorers' gear!",
        choices: [
          { t: "Strike Elin's Silver Counter-Fork against the standing stone to shatter its harmonic tether!", reqCw: "SILVER_FORK", badge: "SILVER_FORK", to: 6, onChoose: { cw: "ANCHOR_BROKEN", xp: 25, msg: "A pure silver note shatters the void-glyphs—the Starry Breach flickers violently (ANCHOR_BROKEN, +25 XP)!" } },
          { t: "Blast the frost-runes with Firebolt to crack the anchor-stone!", reqSpell: "Firebolt", badge: "Firebolt", to: 6, onChoose: { cw: "ANCHOR_BROKEN", xp: 25, msg: "Superheated steam cracks the anchor-stone in two, destabilizing the rift (ANCHOR_BROKEN, +25 XP)!" } },
          { t: "Unravel the void-glyphs with Arcana or topple the stone with Might!", badge: "Arcana / Might DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 6, fail: 6, failDmg: 4, passMsg: "The violet glyphs flare and die—the starry rift shudders overhead!", failMsg: "Cold void-backlash singes your hands (-4 HP) as the wyrmling dives!" }, onPass: { cw: "ANCHOR_BROKEN", xp: 25 } }
        ]
      },
      6: {
        zone: "Frozen Rift Clearing",
        title: "Starlight in the Snow",
        text: "Hovering directly beneath the jagged tear into starry blackness crouches the Breach Void Wyrmling—sleek midnight scales speckled with miniature constellations, talons curled around decades of fallen explorers' relics and a gleaming Void-Touched Buckler! With a crackling cosmic hiss that bends the falling snow sideways, it lunges!",
        enemy: { name: "Breach Void Wyrmling", desc: "Young cosmic dragon hoarding fallen explorers' relics.", hp: 36, ac: 13, atk: 6, dmg: 6, xp: 105, gold: 75, items: ["bq_void_touched_buckler"], weakCw: ["ANCHOR_BROKEN", "RIFT_STUDIED"] },
        choices: [
          { t: "Claim the Void-Touched Buckler and collapse the destabilized Starry Breach!", to: 7 }
        ]
      },
      7: {
        zone: "Frozen Rift Clearing",
        title: "Closing the Starry Tear",
        text: "With the wyrmling vanquished, the jagged tear overhead groans like ripping silk, tugging loose snow and scattered packs upward into the freezing dark! Half-pinned beneath the final frost-rune stone glints the surveyors' locked pay-pouch.",
        choices: [
          { t: "Use the broken anchor's leverage to seal the rift and snatch the pay-pouch cleanly!", reqCw: "ANCHOR_BROKEN", badge: "ANCHOR_BROKEN", to: 8, onChoose: { gold: 50, items: rollRandomLoot(["consumable"], 1, "uncommon"), xp: 20, msg: "Sealed the breach cleanly and recovered 50 GP plus a frost-preserved potion (+20 XP)!" } },
          { t: "Topple the final frost-rune pillar and grab the pay-pouch before the tear snaps shut!", badge: "Athletics / Arcana DC 11", check: { stat: "might", skill: "Athletics", dc: 11, pass: 8, fail: 8, failDmg: 3, passMsg: "You kick the last stone over and snag the full pay-pouch just as the sky seals!", failMsg: "A whipped ice-shard grazes your cheek (-3 HP), though you still rescue 35 GP!" }, onPass: { gold: 50, items: rollRandomLoot(["consumable"], 1, "uncommon"), xp: 20 }, onFail: { gold: 35 } },
          { t: "Smash the last frost-rune immediately to seal the breach without risking the debris!", to: 8, onChoose: { gold: 25, msg: "Collapsed the Starry Breach safely and gathered 25 GP from the snow!" } }
        ]
      },
      8: {
        zone: "Quiet Snowfield",
        title: "Portal Collapsed",
        text: "With a soft chime like shattering frost-glass, the Starry Breach folds inward and vanishes in a swirl of harmless snowflakes. The afternoon sky clears to crisp northern blue—though Elin's salvaged journal warns that other cosmic tears may slumber deeper beyond the glacier-line.",
        choices: [
          { t: "Carry Elin's journal and the Void-Touched Buckler back down the northern trail to Oakhaven.", to: 9 }
        ]
      },
      9: {
        zone: "Oakhaven Guildhall & Rusty Flagon",
        title: "Warmth After the Void",
        text: "At the Guildhall, the cartographers solemnly accept Elin's recovered field notes so her expedition is honored, paying your containment bounty in full. Later by the roaring hearth of the Rusty Flagon, scout Halvar buys you a steaming mug of mulled wine as your new Void-Touched Buckler shimmers faintly with harmless starlight.",
        onEnter: { healHp: 10, msg: "Halvar's mulled wine and the hearthfire restore +10 HP!" },
        choices: [
          { t: "Complete the adventure.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Closer of the Starry Breach",
        text: "The frozen rift is sealed, the hoarding Void Wyrmling's reign is ended, and the northern glacier-pass lies safe beneath honest winter skies once more.",
        ending: { type: "true", title: "Warden of the Starry Breach", xp: 145, gold: 135, trophy: "Star-Frosted Wyrmling Scale" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. OOZE TOMB OF THE OATHBREAKER (10 PAGES • LV 4)
  // ==========================================================
  bk_b10_p2_2_ooze_tomb: {
    id: "bk_b10_p2_2_ooze_tomb",
    title: "Ooze Tomb of the Oathbreaker",
    subtitle: "Centaur Lake & The Half-Submerged Island Crypt",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Centaur Chieftain's Messenger (Rusty Flagon Tavern)",
    summary: "Cleanse the poisoned lake of a frontier centaur band by crossing to the half-submerged island tomb of a buried betrayer, uncovering the traitor's sealed name and choked spring, fighting off rising Gray Thirsters, and laying the oily black-ooze Oathbreaker to rest!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Poisoned Lake Shore",
        title: "Black Slick on Silver Water",
        safeRetreat: true,
        text: "A glistening tide of thick black ooze creeps outward from a half-submerged stone island in the middle of Centaur Lake, fouling the herd's once-crystal drinking water with the stench of sour pitch. On the reed-lined bank, Centaur Elder Korvan grips a notched spear, his hooves stamped deep into the mud. 'The betrayer's seal cracked three nights ago,' he says grimly. 'Cross the sunken causeway—end whatever wakes inside.'",
        choices: [
          { t: "Ask Elder Korvan to share the traitor's forbidden name and burial rite.", reqSkill: "Persuasion", badge: "Persuasion", to: 7, onChoose: { cw: "OATH_NAME", items: ["health_potion"], msg: "Korvan whispers the betrayer's true name (OATH_NAME) and hands you a frontier Healing Potion!" } },
          { t: "Harvest purifying silver-reed ash along the unspoiled bank.", reqSkill: "Herbalism", badge: "Herbalism", to: 7, onChoose: { cw: "PURE_ASH", items: ["torch"], msg: "Gathered purifying silver-reed ash (PURE_ASH) and a Pitch Torch!" } },
          { t: "Step straight onto the sunken stone causeway toward the island crypt.", to: 7 }
        ]
      },
      2: {
        zone: "Oathbreaker's Tomb",
        title: "The Ooze-Crowned Betrayer",
        text: "Inside the half-flooded stone vault, deep fingernail grooves score the inside of the cracked burial slab. 'Who comes to welcome me?' rasps a drowned voice as the oil-drenched Oathbreaker hauls itself upright in a surging wave of necrotic black slime!",
        enemy: { name: "The Ooze Oathbreaker", desc: "Cursed undead betrayer fouling the sacred lake with black ooze.", hp: 48, ac: 14, atk: 7, dmg: 8, undead: true, xp: 155, gold: 95, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "rare"), weakCw: ["OATH_NAME", "SPRING_FLUSH", "PURE_ASH"] },
        choices: [
          { t: "Shatter the cursed burial stone so clean spring water flushes the tomb!", to: 3 }
        ]
      },
      3: {
        zone: "Centaur Camp",
        title: "Pure Waters Again",
        text: "With the Oathbreaker's slab broken in two, fresh artesian water wells up from beneath the island and dissolves the black slick within minutes. Back at the lakeside camp, grateful centaur warriors hoist their spears in salute and share roasted venison and frontier silver beside the fire (+12 HP, 30 GP).",
        onEnter: { healHp: 12, gold: 30, msg: "Shared a victory feast with the grateful centaurs (+12 HP, +30 GP)!" },
        choices: [
          { t: "Take the western ridge trail back toward Oakhaven.", to: 4 }
        ]
      },
      4: {
        zone: "Plains Trail",
        title: "Clear Reflections",
        text: "Looking back from the grassy overlook, afternoon sunlight sparkles cleanly off Centaur Lake. Herds of deer already edge back toward the silver reeds where the black oil once clung.",
        choices: [
          { t: "Continue down the borderland road to Oakhaven.", to: 5 }
        ]
      },
      5: {
        zone: "Oakhaven Outskirts",
        title: "Friend of the Herd",
        text: "Two centaur outriders trot beside you until Oakhaven's timber palisade rises into view, promising safe passage and fair trade across the western plains for any ally of the herd.",
        choices: [
          { t: "Return through the town gate to claim your honors!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Purifier of the Ooze Tomb",
        text: "The Oathbreaker's malice is ended, the island crypt stands silent, and the centaurs' lake runs pure once more!",
        ending: { type: "true", title: "Cleanser of the Centaur Lake", xp: 185, gold: 170, trophy: "Purified Lake-Stone" },
        choices: []
      },
      7: {
        zone: "Sunken Causeway",
        title: "Unquenchable Thirst",
        text: "Knee-deep dark water laps over slick cobblestones as you cross toward the mossy island. Suddenly the muddy shallows erupt—gaunt, parched undead accomplices buried alive within earshot of the water claw up from the silt with rasping, breathless shrieks!",
        enemy: { name: "Lake Gray Thirsters", desc: "Undead betrayers buried alive within earshot of the water.", hp: 40, ac: 13, atk: 6, dmg: 7, undead: true, xp: 110, gold: 45, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Climb onto the muddy island before the half-submerged crypt.", to: 8 }
        ]
      },
      8: {
        zone: "Island Crypt Threshold",
        title: "The Slime-Slick Island",
        text: "The squat basalt crypt rises out of the mire, black pitch weeping from every cracked seam around its arched doorway. To the east, a flooded drainage grate bubbles with trapped clean spring water; to the west, a mossy judgment stele leans half-sunk in the reeds.",
        choices: [
          { t: "Inspect the bubbling Drainage Vault on the eastern flank.", to: 9 },
          { t: "Read the mossy Oath-Stele leaning in the western reeds.", to: 10 },
          { t: "Step straight through the slime-slick archway into the Oathbreaker's Tomb!", to: 2 }
        ]
      },
      9: {
        zone: "Flooded Drainage Vault",
        title: "The Choked Spring",
        text: "A cold natural spring strains beneath a rusted iron sluice-wheel choked with thick black pitch. Freeing the gate would send a surge of pure, rushing water straight through the crypt's floor!",
        choices: [
          { t: "Heave the corroded sluice-wheel open by brute strength!", badge: "Might / Athletics DC 12", check: { stat: "might", skill: "Athletics", dc: 12, pass: 8, fail: 8, failDmg: 4, passMsg: "The iron wheel groans free—pure spring water surges into the tomb, thinning the Oathbreaker's ooze (SPRING_FLUSH)!", failMsg: "The slick iron slips, slamming your ribs against the stone (-4 HP)!" }, onPass: { cw: "SPRING_FLUSH", xp: 25 } },
          { t: "Work the rusted sluice latch-pins loose with delicate tools.", badge: "Lockpicking DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 8, fail: 8, passMsg: "The pins pop free cleanly (SPRING_FLUSH) and uncover 35 GP in a sunken offering bowl!", failMsg: "Salt-crusted pitch jams the latch before you can budge it." }, onPass: { cw: "SPRING_FLUSH", gold: 35 } },
          { t: "Return to the crypt entrance.", to: 8 }
        ]
      },
      10: {
        zone: "Weathered Oath-Stele",
        title: "The Betrayer's True Name",
        text: "Carved into the leaning stone obelisk is the ancient verdict condemning Vaelen the Oathbreaker for poisoning the herd's wells during a winter truce. Moss and mud obscure the binding sigils at the stele's foot.",
        choices: [
          { t: "Trace the eroded judgment runes to bind the Oathbreaker's spirit.", badge: "Arcana / Perception DC 12", check: { stat: "arcana", skill: "Perception", dc: 12, pass: 8, fail: 8, failDmg: 3, passMsg: "You memorize the true verdict—speaking it aloud will shatter the Oathbreaker's resolve (OATH_NAME)!", failMsg: "Cold necrotic backlash numbs your fingertips (-3 HP)!" }, onPass: { cw: "OATH_NAME", xp: 25 } },
          { t: "Dig beneath the mossy base for buried vigil offerings.", badge: "Survival DC 11", check: { stat: "spirit", skill: "Survival", dc: 11, pass: 8, fail: 8, passMsg: "You unearth a dry leather pouch holding 40 GP and a sealed Healing Potion!", failMsg: "Only cold lake-silt and broken pottery turn up in the mud." }, onPass: { gold: 40, items: ["health_potion"] } },
          { t: "Step back toward the crypt threshold.", to: 8 }
        ]
      }
    }
  },

  // ==========================================================
  // 9. ASSAULT OF THE STEEL HORDE (6 PAGES • LV 5)
  // ==========================================================
  bk_b10_p2_3_steel_horde: {
    id: "bk_b10_p2_3_steel_horde",
    title: "Assault of the Steel Horde",
    subtitle: "Iron War-Machine & The Fellforged Commander",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Frontier Outrider (Rusty Flagon Tavern)",
    summary: "Intercept a clanking iron war-machine rolling across the borderlands, fight through its marching escort, board the oil-reeking hull, and destroy the wraith-possessed Fellforged Commander sealed inside its crimson cockpit!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Borderland Plain",
        title: "March of the Iron Hull",
        safeRetreat: true,
        text: "Black smoke pours from a massive riveted iron war-machine grinding toward the valley! Armored clockwork troopers form a shield wall around its rear boarding hatch!",
        enemy: { name: "Steel Horde Escort Troopers", desc: "Relentless iron-clad soldiers marching beside the war-machine.", hp: 46, ac: 14, atk: 7, dmg: 7, xp: 135, gold: 65, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Leap through the clanking rear hatch into the crimson-lit cockpit!", to: 2 }
        ]
      },
      2: {
        zone: "War-Machine Cockpit",
        title: "The Fellforged Commander",
        text: "The heavy iron doors slam shut behind you! Bathed in eerie crimson light stands a hulking Fellforged Commander possessed by a murderous wraith, hissing as it charges in close quarters!",
        enemy: { name: "Wraith-Bound Fellforged Commander", desc: "Undead-possessed iron juggernaut piloting the war-machine.", hp: 58, ac: 15, atk: 8, dmg: 8, undead: true, xp: 190, gold: 130, items: ["bq_fellforged_helm"] },
        choices: [
          { t: "Pull the cockpit's emergency release levers to halt the war-machine!", to: 3 }
        ]
      },
      3: {
        zone: "Halted War-Machine",
        title: "Engines Dead",
        text: "With a shuddering sigh of steam, the monstrous iron crawler grinds to a halt yards from the village fields!",
        choices: [
          { t: "Hand the captured war-machine over to Oakhaven's smiths and engineers.", to: 4 }
        ]
      },
      4: {
        zone: "Oakhaven Forge",
        title: "Priceless Salvage",
        text: "Dwarven smiths pay a generous bounty for the scrap iron and arcane drive-gears.",
        choices: [
          { t: "Collect your reward.", to: 5 }
        ]
      },
      5: {
        zone: "Town Square",
        title: "Steel Broken",
        text: "Cheers ring out for the hero who stopped the Steel Horde single-handed.",
        choices: [
          { t: "Complete the adventure.", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Wrecker of the Steel Horde",
        text: "The Fellforged war-machine stands silent and the frontier is safe.",
        ending: { type: "true", title: "Breaker of the Steel Horde", xp: 220, gold: 215, trophy: "Crimson Cockpit Valve" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. THE VOID WALKER (11 PAGES • LV 5)
  // (Enriched Pass 1)
  // ==========================================================
  bk_b10_p2_4_void_walker: {
    id: "bk_b10_p2_4_void_walker",
    title: "The Void Walker",
    subtitle: "Unraveling Watchtower & Planar Stalker",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Shaken Signal-Tower Watchman (Rusty Flagon Tavern)",
    summary: "Race to a border signal-tower where shadows fold inward and reality frays—rescue the pinned watch-sergeant, shatter the planar anchor shards, and banish the Void Walker before the entire garrison vanishes into starless nothingness!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Signal-Tower Foothills • Twilight",
        title: "The Watchman's Cracked Spyglass",
        safeRetreat: true,
        text: [
          "Halfway up the heather-clad signal ridge, Watchman Garrett stumbles to meet you with frost-blackened fingertips and a spyglass cracked down its brass barrel. Above him, the ancient border beacon stands wrapped in silence—loose parapet cobbles drifting upward into an unnaturally purple twilight like embers in an invisible draft.",
          "<em>'It stepped straight out of the brazier's shadow,'</em> Garrett whispers, pointing a trembling glove at the tower doorway. <em>'Sergeant Maren and three watchmen are still trapped inside the spiral stair—and every minute more of the stone unravels!'</em>"
        ],
        choices: [
          { t: "Study the shimmering violet fracture veins creeping along the foundation stones.", badge: "Arcana DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 2, fail: 2, passMsg: "You map the planar frequency binding the tower—bright iron flame and struck silver will snap its tether!", failMsg: "The shifting geometry stings your eyes, though you mark the path up the causeway." }, onPass: { cw: "VOID_FREQ_READ", xp: 35 } },
          { t: "Scout the shattered sally-port stairs behind the tower buttress to slip around the causeway.", badge: "Perception / Stealth DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 3, fail: 2, passMsg: "You slip unseen through the crooked postern stair straight into the armorer's gallery!", failMsg: "Floating gravel clatters beneath your boot, alerting the planar hounds on the causeway!" }, onPass: { cw: "TOWER_FLANK", xp: 30 } },
          { t: "Draw steel and advance up the Signal-Tower Causeway.", to: 2 }
        ]
      },
      2: {
        zone: "Signal-Tower Causeway",
        title: "Fraying Reality",
        text: "Cold violet starlight leaks through the arrow-slits as flagstones tilt beneath your boots! Blinking in and out of mortal focus, twisted Void-Hounds spill down the causeway in a shower of weightless dust!",
        enemy: { name: "Rift-Born Void Hounds", desc: "Blinking planar predators drawn by the Void Walker's wake.", hp: 46, ac: 14, atk: 7, dmg: 7, xp: 135, gold: 60, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Press past the flickering doorframe into the Armorer's Stair.", to: 3 }
        ]
      },
      3: {
        zone: "Watchtower Armorer's Stair",
        title: "Sergeant Maren Under the Beam",
        text: [
          "Inside the spiraling masonry, half an oak landing hangs slanted mid-air while Watch-Sergeant Maren braces her kite-shield against a hovering anvil that threatens to crush her ribs. Her knuckles are white, yet a brass box of pitch-soaked signal flares still hangs intact at her belt.",
          "<em>'Hold steady!'</em> Maren calls through gritted teeth as sparks dance along the stair railing. <em>'Knock that beam clear and take our flare-flints up to the lantern—it hates honest golden fire!'</em>"
        ],
        choices: [
          { t: "Heave the weightless oak beam clear and pull Maren back onto solid stone.", badge: "Athletics DC 13", check: { stat: "might", skill: "Athletics", dc: 13, pass: 4, fail: 4, passMsg: "Maren rolls free and thrusts two brass flare-flints into your hand (+12 HP breather, FLARE_FLINT)!", failMsg: "The beam fights like lead before giving way, though Maren salvages one working flare-flint (FLARE_FLINT)." }, onPass: { cw: ["MAREN_SAVED", "FLARE_FLINT"], healHp: 12, xp: 35 }, onFail: { cw: "FLARE_FLINT", xp: 15 } },
          { t: "Use a sharp Firebolt to sever the twisted iron hinge binding the beam!", reqSpell: "Firebolt", mp: 2, badge: "Firebolt (2 MP)", to: 4, onChoose: { cw: ["MAREN_SAVED", "FLARE_FLINT"], healHp: 12, xp: 40, msg: "Your Firebolt snaps the rusted hinge cleanly—Sergeant Maren stands free and arms you with Flare-Flints (+12 HP)!" } },
          { t: "Tend Maren's bruised ribs with a field salve before ascending.", badge: "Herbalism / Spirit DC 13", check: { stat: "spirit", skill: "Herbalism", dc: 13, pass: 4, fail: 4, passMsg: "Salve and steadied breathing bring Maren's strength roaring back (+12 HP, MAREN_SAVED, FLARE_FLINT)!", failMsg: "Your binding eases the pain as Maren hands over her last flare-flint (FLARE_FLINT)." }, onPass: { cw: ["MAREN_SAVED", "FLARE_FLINT"], healHp: 12, xp: 35 }, onFail: { cw: "FLARE_FLINT", xp: 15 } }
        ]
      },
      4: {
        zone: "Astral Telemetry Loft",
        title: "Orbiting Star-Charts",
        text: "On the second landing, astrolabes and inkwells orbit slowly around a jagged violet prism wedged upright in the watch-captain's drafting table. Thin threads of cosmic gloom stretch upward from the shard toward the lantern roof, feeding the tear above.",
        choices: [
          { t: "Unweave the harmonic rune anchoring the prism before shattering it cleanly.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 5, fail: 5, failDmg: 7, passMsg: "The prism splits into harmless stardust worth 65 GP—and a shudder runs through the roof above (ANCHOR_SHATTERED)!", failMsg: "A sting of void-frost snaps across your gauntlets (-7 HP), though the cracked prism loses half its pull." }, onPass: { cw: "ANCHOR_SHATTERED", gold: 65, xp: 40 } },
          { t: "Disarm the hairline gravity-snare ringing the drafting table before smashing the prism.", badge: "Detect Traps DC 14", check: { stat: "agility", skill: "Detect Traps", dc: 14, pass: 5, fail: 5, failDmg: 7, passMsg: "Pin severed cleanly! You shatter the anchor shard and pocket 65 GP in crystallized ether (ANCHOR_SHATTERED)!", failMsg: "The snare trips a brief pulse of freezing void (-7 HP) before the crystal cracks apart." }, onPass: { cw: "ANCHOR_SHATTERED", gold: 65, xp: 40 } },
          { t: "Duck past the floating charts and inspect the captain's powder lockbox.", to: 5 }
        ]
      },
      5: {
        zone: "Quartermaster's Alcove",
        title: "The Beacon Powder-Lockbox",
        text: "Bolted beneath a timber bunk sits the signal-tower's ironbound emergency chest, stamped with Oakhaven Guildhall seals and smeared around the keyhole with shimmering indigo rime.",
        choices: [
          { t: "Pick the warded brass tumbler without disturbing the frost-rime.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 6, fail: 6, failDmg: 6, passMsg: "Click! Inside lie 75 GP in garrison coin and rare frontier supplies!", failMsg: "The tumbler snaps shut with a frostbite spark (-6 HP)." }, onPass: { cw: "LOCKBOX_LOOTED", gold: 75, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), xp: 30 } },
          { t: "Leave the chest and climb toward the counterweight gallery.", to: 6 }
        ]
      },
      6: {
        zone: "Counterweight Pulley Gallery",
        title: "Suspended Chains",
        text: "Just beneath the lantern roof, heavy iron counterweights designed to raise and lower the signal mirror hang frozen halfway up their shafts—tilted at an impossible angle by the Void Walker's gravity-warping aura.",
        choices: [
          { t: "Brace your shoulders and slam the master gear-ratchet to drop the weights into alignment.", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 7, fail: 7, passMsg: "Clang! With a deafening snap, gravity anchors back across the upper masonry (WEIGHT_DROPPED)!", failMsg: "The frozen ratchet resists your heave, leaving the roof unsteady." }, onPass: { cw: "WEIGHT_DROPPED", xp: 35 } },
          { t: "Thread a copper pry-bar cleanly through the runaway pawl in silence.", badge: "Stealth / Detect Traps DC 14", check: { stat: "agility", skill: "Detect Traps", dc: 14, pass: 7, fail: 7, passMsg: "The pawl seats true without warning the stalker above, grounding the lantern-deck (WEIGHT_DROPPED)!", failMsg: "A loose link clangs softly against the stone casing above." }, onPass: { cw: "WEIGHT_DROPPED", xp: 35 } },
          { t: "Climb the final narrow stair straight to the Lantern-Deck.", to: 7 }
        ]
      },
      7: {
        zone: "Lantern-Deck Threshold",
        title: "At the Edge of Unmaking",
        text: [
          "Frost crystals rim the trapdoor hatch leading out onto the open lantern-deck. Beyond it, the great brass signal mirror lies dark—its iron oil-brazier drained of flame while a hollow, star-cut silhouette paces around the rim, trailing ribbons of silent shadow.",
          "You steady your grip and check every preparation made on the climb before throwing back the hatch."
        ],
        choices: [
          { t: "Strike Garrett's & Maren's brass Flare-Flint and hurl blazing pitch onto the deck ahead of your charge!", ifCw: "FLARE_FLINT", badge: "Flare-Flint Advantage", to: 8, onChoose: { cw: "VOID_DAZZLED", xp: 25, msg: "Golden magnesium light sears the shadow-pocket as you leap onto the deck (+25 XP)!" } },
          { t: "Steel your mind against the planar abyss with calm breath and focus.", badge: "Spirit / Persuasion DC 14", check: { stat: "spirit", skill: "Spirit", dc: 14, pass: 8, fail: 8, passMsg: "Your heartbeat steadies—the starry abyss loses its chill (+4 MP)!", failMsg: "The cold starlight makes your breath mist as you step onto the stones." }, onPass: { mp: 4, xp: 20 } },
          { t: "Burst onto the Tower Lantern-Deck and confront the Void Walker!", to: 8 }
        ]
      },
      8: {
        zone: "Tower Lantern-Deck",
        title: "The Void Walker",
        text: "Shaped like a tall silhouette cut straight out of the starry night sky, the Void Walker steps effortlessly through solid stone to strike with freezing cosmic claws!",
        enemy: { name: "The Void Walker", desc: "Elusive planar horror unraveling the mortal realm around it.", hp: 58, ac: 15, atk: 8, dmg: 8, xp: 190, gold: 130, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["VOID_FREQ_READ", "ANCHOR_SHATTERED", "WEIGHT_DROPPED", "VOID_DAZZLED"] },
        choices: [
          { t: "Relight the iron signal-brazier to anchor reality across the ridge!", to: 9 }
        ]
      },
      9: {
        zone: "Signal-Tower • Dawn Brazier",
        title: "Beacon Restored",
        text: "Warm golden flame roars across the brass reflector, pinning the flagstones solidly beneath your boots! With a sound like distant chimes, a fading pocket of violet mist unravels beside the parapet—and the three missing watchmen stumble safely back into the morning air, blinking in disbelief!",
        onEnter: { healHp: 10, msg: "The relit watch-beacon warms the tower (+10 HP)!" },
        choices: [
          { t: "Descend to the watch-yard with Sergeant Maren and the freed garrison.", to: 10 }
        ]
      },
      10: {
        zone: "Border Ridge -> Oakhaven Guildhall",
        title: "Watchmen & Planar Bounty",
        text: "Down by the causeway arch, Watchman Garrett embraces his comrades while an Oakhaven Guildhall surveyor inspects the crystalline ash left where the Void Walker dissolved. Word of the tower's salvation already travels along the frontier signal chain.",
        choices: [
          { t: "Claim Sergeant Maren's garrison salvage purse alongside the watch-tower bounty!", ifCw: "MAREN_SAVED", badge: "Maren Saved • Spirit / Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 11, fail: 11, passMsg: "Grateful for saving her whole squad, Maren adds a 65 GP garrison reserve bonus!", failMsg: "The garrison salutes warmly as the Guildhall pays your contract in full." }, onPass: { gold: 65, xp: 35 } },
          { t: "Present the exact Void-Frequency chart to the Oakhaven Guildmage envoy.", ifCw: "VOID_FREQ_READ", badge: "Arcane Survey Bonus", to: 11, onChoose: { gold: 50, xp: 30, msg: "The Guildhall mages eagerly purchase your planar frequency notes (+50 GP, +30 XP)!" } },
          { t: "Accept the Guildhall's reward and return to Oakhaven beneath steady stars.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Bane of the Void Walker",
        text: "You banished the Void Walker, freed the watch-garrison from the unraveling tower, and returned the Starlight Signal Lens safely to Oakhaven.",
        ending: { type: "true", title: "Hunter of the Void Walker", xp: 220, gold: 210, trophy: "Starlight Signal Lens" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. HELL COMES A' GLITTERING (11 PAGES • LV 6)
  // (Enriched Pass 1)
  // ==========================================================
  bk_b10_p2_5_hell_glittering: {
    id: "bk_b10_p2_5_hell_glittering",
    title: "Hell Comes a' Glittering",
    subtitle: "Mayor Enkam's Crystal Murders & The High Alchemist",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Mayor Enkam's Courier (Rusty Flagon Tavern)",
    summary: "Investigate six horrifying murders for Mayor Enkam—every victim found in a locked room, their bones and eyes turned to dazzling crystal and their hearts missing—by unraveling High Alchemist Vaelor's infernal debt and shattering the glittering fiend behind the slaughter!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Mayor's Hall • Rainy Night",
        title: "Hearts of Crystal",
        safeRetreat: true,
        text: [
          "Cold rain lashes the leaded glass of Mayor Enkam's civic hall as she spreads six silver-sealed Watch dossiers across her desk. Six respected citizens—an astronomer, a glassblower, a choir-master, a judge, a goldsmith, and a Watch captain—have been found stabbed behind bolted doors, their bones and eyes turned to glittering quartz and their hearts cleanly excised.",
          "<em>'Panic is tearing my city apart,'</em> Mayor Enkam says grimly. <em>'One thousand gold in civic shares to whoever ends this nightmare before a seventh soul falls.'</em>"
        ],
        choices: [
          { t: "Examine the sixth victim's crystallized remains in the City Morgue for arcane transmutation marks.", badge: "Arcana / Investigation DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 2, fail: 2, passMsg: "A Crystal Devil! Its jagged carapace has harmonic fault-lines vulnerable to focused strikes!", failMsg: "The eerie quartz facets reflect your lantern, though you spot crimson dust on the collar." }, onPass: { cw: "CRYSTAL_FLAW" } },
          { t: "Question the frightened street-sweepers outside the goldsmith's alley where the last murder occurred.", badge: "Persuasion / Perception DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 3, fail: 2, passMsg: "A shivering sweeper whispers of a diamond-armored silhouette slipping down High Alchemist Vaelor's coal-chute!", failMsg: "Too terrified to talk, the sweepers hurry indoors—leaving only the morgue lead." }, onPass: { cw: "ALLEY_WITNESS" } },
          { t: "Head straight to the secretive High Alchemist Vaelor's townhouse to confront him directly.", to: 4 }
        ]
      },
      2: {
        zone: "City Morgue • Stone Slab",
        title: "Traces of Ruby-Salt",
        text: "Beneath the morgue's flickering oil lamp, grains of fine crimson salt glitter inside the victim's collar—a rare transmutation catalyst distilled exclusively by <strong>High Alchemist Vaelor</strong>. Tucked inside the Watch captain's boot lies a crumpled scrap of vellum reading: <em>'Vaelor owes the Seventh Debt.'</em>",
        choices: [
          { t: "Circle around to Vaelor's rear coal-chute to scout his cellar unseen!", to: 3 },
          { t: "Knock boldly on Vaelor's brass-plated front door and watch his reaction!", to: 4 }
        ]
      },
      3: {
        zone: "Alchemist's Alley • Coal-Chute",
        title: "Violet Light Below",
        text: "Through the soot-caked iron grate behind High Alchemist Vaelor's townhouse pulses an eerie violet glow! From the sub-cellar rises the rhythmic chime of crystalline claws scraping flagstone—and a trembling human voice pleading for more time.",
        choices: [
          { t: "Pick the rusted coal-chute padlock and drop silently behind the cellar guards!", badge: "Lockpicking / Stealth DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 6, fail: 5, passMsg: "Click! You slip down the chute cleanly—bypassing Vaelor's upstairs lab guardians completely!", failMsg: "The corroded padlock snaps with a sharp ring—crystal homunculi shriek from the lab above!" }, onPass: { cw: "CELLAR_FLANK" } },
          { t: "Squeeze silently through the narrow cellar ventilator grate using Stealth.", badge: "Stealth", reqSkill: "Stealth", to: 6, onChoose: { cw: "CELLAR_FLANK", msg: "You glide into the shadowed cellar corridor completely undetected!" } }
        ]
      },
      4: {
        zone: "Vaelor's Townhouse • Apothecary Parlor",
        title: "Nervous Lies & Shattered Glass",
        text: "High Alchemist <strong>Vaelor</strong> opens the door with trembling, acid-stained fingers and a brittle smile. Behind him, glass retorts lie smashed across the workbench, and a faint trail of shimmering ruby dust disappears beneath a heavy oak cellar trapdoor!",
        choices: [
          { t: "Confront Vaelor with the 'Seventh Debt' and the ruby-salt from the morgue until his nerve breaks!", badge: "Persuasion / Intimidation DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 6, fail: 5, passMsg: "Weeping, Vaelor confesses he summoned a Crystal Devil to erase his guild debts—and hands you a brass sonic tuning-fork that cracks its diamond shell!", failMsg: "Panicking, Vaelor smashes a glowing vial to wake his crystal constructs and bolts downstairs!" }, onPass: { cw: "SONIC_FORK" } },
          { t: "Use Detect Traps to disarm the hidden alarm-latch on the cellar trapdoor!", badge: "Detect Traps", reqSpell: "Detect Traps", to: 6, onChoose: { cw: "CELLAR_FLANK", msg: "You bypass the silent alarm and descend quietly toward the glowing cellar!" } },
          { t: "Shove past the stammering alchemist and kick the cellar door wide!", to: 5 }
        ]
      },
      5: {
        zone: "Alchemist's Lab • Shattered Retorts",
        title: "Crystal Homunculi",
        text: "Razor-winged Crystal Homunculi and animated glass-beaker servitors burst from Vaelor's shelves, chiming wildly as they swarm to cover the alchemist's retreat downstairs!",
        enemy: { name: "Vaelor's Crystal Homunculi", desc: "Razor-faceted alchemical constructs animated with infernal sparks.", hp: 48, ac: 14, atk: 7, dmg: 8, xp: 135, gold: 60, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["CRYSTAL_FLAW"] },
        choices: [
          { t: "Follow the trail of glittering ruby dust down into the sealed cellar vault!", to: 6 }
        ]
      },
      6: {
        zone: "Cellar Threshold • Ruby Stairs",
        title: "The Six Crystal Hearts",
        text: "Bitter ozone and winter frost drift up the ruby-dusted steps. Through a cracked iron archway you glimpse six luminous crystal hearts arranged at the points of a blazing infernal pentagram—awaiting a <em>seventh</em> heart to tear open a permanent rift beneath the city!",
        choices: [
          { t: "Strike Vaelor's brass sonic tuning-fork right as you step through the arch to fracture the fiend's carapace!", badge: "SONIC_FORK", reqCw: "SONIC_FORK", to: 7, onChoose: { cw: "CARAPACE_CRACKED", msg: "A pure, ringing note echoes off the vault—hairline fractures spiderweb across the Crystal Devil's armor!" } },
          { t: "Pause behind a stone pillar to bind your scratches (+8 HP) before crashing the ritual.", to: 7, onChoose: { healHp: 8, msg: "You steady your breathing and grip your weapon tight (+8 HP)!" } },
          { t: "Charge straight through the iron arch to smash the pentagram!", to: 7 }
        ]
      },
      7: {
        zone: "Alchemist's Cellar • Infernal Pentagram",
        title: "The Glittering Fiend",
        text: [
          "Stepping smoothly from the blazing ruby pentagram towers a dazzling, seven-foot <strong>Crystal Devil</strong>—its diamond-faceted limbs refracting torchlight into blinding arcs while jagged blades chime like lethal chandeliers!",
          "Behind it, desperate High Alchemist Vaelor shrieks: <em>'Take this interloper instead! Take the seventh heart and leave me be!'</em>"
        ],
        enemy: { name: "Glittering Crystal Devil & Alchemist", desc: "Infernal diamond-armored assassin harvesting crystallized mortal hearts.", hp: 66, ac: 15, atk: 8, dmg: 9, xp: 220, gold: 150, items: ["bq_crystal_heart_prism"], weakCw: ["CRYSTAL_FLAW", "CELLAR_FLANK", "CARAPACE_CRACKED"] },
        choices: [
          { t: "Inspect the still-humming ruby pentagram as the fiend shatters!", to: 8 }
        ]
      },
      8: {
        zone: "Alchemist's Cellar • Aftermath",
        title: "Breaking the Seventh Debt",
        text: "With a deafening chime, the Crystal Devil explodes into a harmless snowfall of glittering glass dust, and Vaelor collapses weeping against the wall. Yet the six crystal hearts still pulse faintly inside the ruby chalk circle!",
        choices: [
          { t: "Invert the infernal chalk-sigils with Arcana/Lore to free the trapped sparks and salvage pure uncursed rubies!", badge: "Arcana / Lore DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 9, fail: 9, passMsg: "Warm golden light releases the victims' spirits (+12 HP), leaving 45 GP in purified ruby crystals!", failMsg: "You sweep the chalk away cleanly, silencing the pentagram for good (+8 HP)." }, onPass: { healHp: 12, gold: 45 }, onFail: { healHp: 8 } },
          { t: "Kick through the ruby chalk immediately and haul Vaelor upstairs to the City Watch!", to: 9, onChoose: { healHp: 8, msg: "The pentagram goes dark as Watch captains rush down the stairs (+8 HP)!" } }
        ]
      },
      9: {
        zone: "Mayor's Hall • Dawn",
        title: "Terror Ended",
        text: "Mayor Enkam exhales in profound relief as Watch captains haul the broken High Alchemist away in iron manacles. True to her word, she honors your full civic bounty share and presents you with the Silver Key of the City.",
        choices: [
          { t: "Accept the city's gratitude and carry the quieted Crystal Prism home.", to: 10 }
        ]
      },
      10: {
        zone: "Lantern-Lit Streets",
        title: "A City Sleeps Safely",
        text: "For the first time in weeks, shutters unbar beneath clear morning skies. Word spreads quickly across Oakhaven of the sleuth who shattered the Crystal Murders.",
        choices: [
          { t: "Complete the adventure!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Shatterer of the Glittering Hell",
        text: "The Crystal Devil is banished, Vaelor faces justice, and Mayor Enkam's city sleeps safely once more!",
        ending: { type: "true", title: "Sleuth of the Crystal Murders", xp: 255, gold: 250, trophy: "Mayor Enkam's Silver Key" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 12. NEITHER BY SAIL, NOR BY OAR (6 PAGES • LV 7)
  // ==========================================================
  bk_b10_p2_6_neither_sail: {
    id: "bk_b10_p2_6_neither_sail",
    title: "Neither by Sail, Nor by Oar",
    subtitle: "Aboard the Silver Slipper & The Wake-Less Black Ship",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Captain Sara of the Silver Slipper (Rusty Flagon Tavern)",
    summary: "Book passage aboard Captain Sara's swift ship Silver Slipper—only to be shrouded in dead midnight fog as a terrifying black ship moving without sail or oar sidles alongside, boarding with a fext captain and noctiny crew to seize a cursed stone idol!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Deck of the Silver Slipper",
        title: "The Black Ship in the Fog",
        safeRetreat: true,
        text: "Spiked boarding planks slam onto the Silver Slipper's fog-blinded deck from a silent black hull that leaves no wake! 'We've come for the statue!' hisses an undead Fext Captain, backed by a chittering Noctiny first mate and fanatical sea-cultists!",
        enemy: { name: "Noctiny Mate & Ghost-Ship Cultists", desc: "Eldritch boarding party slaughtering the panicked crew.", hp: 58, ac: 15, atk: 8, dmg: 9, xp: 175, gold: 80, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Hold the cargo hatch against the towering undead Fext Captain!", to: 2 }
        ]
      },
      2: {
        zone: "Cargo Hold Threshold",
        title: "The Fext Captain",
        text: "Eyes burning with abyssal frost, the undead Fext Captain cleaves through the fog toward the scowling gray stone idol strapped below decks!",
        enemy: { name: "Fext Captain of the Black Ship", desc: "Relentless undead sea-warlord claiming the eldritch statue.", hp: 74, ac: 16, atk: 9, dmg: 11, undead: true, xp: 265, gold: 185, items: ["bq_silver_slipper_compass"] },
        choices: [
          { t: "Cut the spiked boarding ropes as the black ship drifts silently back into the fog!", to: 3 }
        ]
      },
      3: {
        zone: "Open Morning Sea",
        title: "Fog Lifted",
        text: "Golden dawn breaks over clear blue waves! Captain Sara and her surviving crew cheer wildly, tossing the cursed idol safely weighted into an abyssal trench and rewarding you handsomely!",
        onEnter: { healHp: 16, msg: "Captain Sara's crew celebrates your rescue (+16 HP)!" },
        choices: [
          { t: "Sail safely into port.", to: 4 }
        ]
      },
      4: {
        zone: "Harbor Quay",
        title: "Safe Harbor",
        text: "Captain Sara insists you keep her lucky silver Fog-Compass.",
        choices: [
          { t: "Return to Oakhaven.", to: 5 }
        ]
      },
      5: {
        zone: "Rusty Flagon Tavern",
        title: "Sea-Tale of the Fog",
        text: "Sailors fall dead silent as you recount the wake-less black ship.",
        choices: [
          { t: "Complete the adventure.", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Defender of the Silver Slipper",
        text: "You repelled the eldritch boarders and saved Captain Sara's ship from the fog.",
        ending: { type: "true", title: "Hero of the Silver Slipper", xp: 295, gold: 285, trophy: "Iron Boarding-Spike" },
        choices: []
      }
    }
  }
});
