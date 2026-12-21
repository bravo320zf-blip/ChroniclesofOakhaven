/* ============================================================
   BOOK QUESTS — BATCH 009 (12 Quests)
   Sources:
   - Prepared! A Dozen Adventures (Adventures 8–12 — Complete!)
   - Tome of Beasts 2 Lairs (Lairs 1–7 of 14)
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. A BAD NIGHT FOR BETTING (11 PAGES • LV 8)
  // ==========================================================
  bk_b9_prep_7_betting: {
    id: "bk_b9_prep_7_betting",
    title: "A Bad Night for Betting",
    subtitle: "Bleak Rock & Alchemically Maddened Dogmoles",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Pit-Master of Bleak Rock (Rusty Flagon Tavern)",
    summary: "When an unscrupulous alchemist spikes the fighting dogmoles in frontier village Bleak Rock with a mutagenic rage-brew, contain the burrowing beasts and stop their panicked handlers before the town is torn apart!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Bleak Rock • Lantern-Lit Pit",
        title: "Odds Gone Sour",
        safeRetreat: true,
        text: "Sawdust, cigar-smoke, and shouted wagers fill Bleak Rock's sunken fighting pit as Granitehold miners cheer around the timber rail. Suddenly a reedy stranger in a stained leather apron slips a glowing green vial into the copper watering trough—and vanishes behind the betting-booths! Seconds later, the burly dogmoles roar as emerald veins bulge across their hides and splintering planks fly into the screaming crowd!",
        choices: [
          { t: "Leap onto the railing to herd the panicked spectators through the tavern shutters!", badge: "Athletics / Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 2, fail: 3, passMsg: "You clear the stands safely as Pit-Master Korrin tosses you a weighted iron net-chain!", failMsg: "The crowd stampedes past you as two foaming giant dogmoles lunge over the rail!" }, onPass: { cw: "CROWD_SAVED" } },
          { t: "Trail the stained-apron alchemist along the betting-booth catwalk!", badge: "Perception / Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 4, fail: 3, passMsg: "You slip onto the catwalk above the booths, catching the alchemist red-handed!", failMsg: "A collapsing bench knocks you straight down into the roaring pit!" }, onPass: { cw: "ALCHEMIST_SPOTTED" } },
          { t: "Vault directly into the sawdust pit to meet the raging dogmoles steel-to-steel!", to: 3 }
        ]
      },
      2: {
        zone: "Bleak Rock • Pit Balcony",
        title: "Cleared the Stands",
        text: "You slam the heavy oak tavern shutters behind the last fleeing miners. Breathing hard, Pit-Master Korrin tosses you a coil of weighted iron net-chain from the rafters: 'Use the chain—don't let those maddened beasts burrow under the granary!'",
        onEnter: { xp: 35, msg: "Saving the spectators earns Pit-Master Korrin's respect (+35 XP) and an iron net-chain!" },
        choices: [
          { t: "Drop into the pit with Korrin's weighted chain to contain the raging dogmoles!", to: 3 },
          { t: "Race along the catwalk rafters to cut off the fleeing alchemist!", to: 4 }
        ]
      },
      3: {
        zone: "Bleak Rock • Fighting Pit",
        title: "Mutagenic Mayhem",
        text: "Glowing green saliva drips from snapping jaws as the alchemically supercharged dogmoles churn the sawdust into flying clods and charge straight at you!",
        enemy: { name: "Enraged Giant Dogmoles", desc: "Alchemically supercharged burrowing beasts tearing through Bleak Rock.", hp: 66, ac: 15, atk: 9, dmg: 10, xp: 195, gold: 80, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["CROWD_SAVED"] },
        choices: [
          { t: "Inspect the foaming green watering trough to find a counter-agent before giving chase!", to: 5 },
          { t: "Vault the broken pit wall and chase the shady peddler straight into Bleak Rock Alley!", to: 6 }
        ]
      },
      4: {
        zone: "Betting-Booth Catwalk",
        title: "The Stained-Apron Peddler",
        text: "From the smoky rafters above the overturned betting-tables, you spot the crooked alchemist—a slick-tongued peddler named Vexil—paying off two Granitehold pit-bruisers while loading crimson 'Red-Fury' flasks and a brass wager-box onto a mud-spattered handcart!",
        choices: [
          { t: "Cut the iron lantern-pulley above Vexil's handcart to shatter his spare explosive flasks!", badge: "Agility / Detect Traps DC 14", check: { stat: "agility", skill: "Detect Traps", dc: 14, pass: 6, fail: 6, passMsg: "The heavy brass lantern crashes onto the cart, ruining Vexil's spare bombs and scattering his bruisers!", failMsg: "The rope snags—Vexil spots you and whistles his bruisers into the granary alley!" }, onPass: { cw: "CART_SABOTAGED" } },
          { t: "Drop behind the betting-booth and crack the abandoned brass wager-box!", badge: "Lockpicking / Stealth DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 6, fail: 6, passMsg: "Click! You scoop up +95 GP in unclaimed crooked wagers before pursuing Vexil into the alley!", failMsg: "The lock resists—a bruiser's shout forces you to sprint after them into the alley!" }, onPass: { cw: "WAGER_BOX_LOOTED", gold: 95, xp: 30 } },
          { t: "[Firebolt] Ignite Vexil's spare powder-tray from the rafters and chase them into the alley!", reqSpell: "Firebolt", to: 6 }
        ]
      },
      5: {
        zone: "Pit Watering Trough",
        title: "Bitter Alchemy",
        text: "Thick emerald foam hisses inside the copper trough, reeking of crushed fire-beetle glands and cave-salt. A torn bottle-label floating in the sawdust reveals the rage-brew breaks down instantly on contact with dry lime-ash!",
        onEnter: { healHp: 12, msg: "You grab a clean restorative tonic from Pit-Master Korrin's shed (+12 HP)!" },
        choices: [
          { t: "Haul two buckets of dry lime-ash from the pit-shed to neutralize the mutagen!", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 6, fail: 6, passMsg: "You pack lime-ash charges ready to blind and calm the mutated Alpha Dogmole!", failMsg: "A cracked bucket spills across your boots—no time left, you sprint for the alley!" }, onPass: { cw: "NEUTRALIZER_READY" } },
          { t: "Sprint straight out the back gate into Bleak Rock Alley!", to: 6 }
        ]
      },
      6: {
        zone: "Bleak Rock Alley",
        title: "Cornered Behind the Granary",
        text: "Lanterns sway violently in the narrow mud alley behind Bleak Rock's granary. Vexil backs against a timber wagon clutching glowing crimson vials while his hired Granitehold bruisers unchain a colossal Alpha Dogmole—its stone-shredding claws gouging deep trenches through the cobbles!",
        choices: [
          { t: "Hurl the dry lime-ash straight across the foaming Alpha Dogmole's snout!", reqCw: "NEUTRALIZER_READY", to: 7 },
          { t: "Press the attack while Vexil's bruisers scramble through smoking glass!", reqCw: "CART_SABOTAGED", to: 7 },
          { t: "Cut off Vexil's escape route before the Alpha tunnels through the granary wall!", to: 7 }
        ]
      },
      7: {
        zone: "Granary Mud-Alley",
        title: "The Shady Peddler",
        text: "Backed by his hired Granitehold bruisers and the massive Alpha Dogmole foaming with crimson alchemy, Vexil hurls sputtering vials to cover his escape!",
        enemy: { name: "Alpha Dogmole & Alchemist's Bruisers", desc: "Mutated burrowing juggernaut and desperate pit-handlers.", hp: 82, ac: 16, atk: 10, dmg: 11, xp: 280, gold: 185, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["ALCHEMIST_SPOTTED", "CART_SABOTAGED", "NEUTRALIZER_READY"] },
        choices: [
          { t: "Smash the remaining rage-vials in the icy horse-trough and check the overturned wagon!", to: 8 }
        ]
      },
      8: {
        zone: "Bleak Rock Horse-Trough",
        title: "Cooling the Fury",
        text: "You shatter Vexil's crimson crate beneath the icy water of the horse-trough—emerald steam hisses harmlessly into the night air. Beneath the tilted wagon, three bewildered dogmole pups blink away the last of the alchemical haze and whimper softly.",
        choices: [
          { t: "Soothe the trembling pups with jerky and fresh water so they don't bolt into the mines.", badge: "Survival / Spirit DC 14", check: { stat: "spirit", skill: "Survival", dc: 14, pass: 9, fail: 10, passMsg: "The young dogmoles calm right down and nuzzle your boots—Pit-Master Korrin rewards your kindness (+45 GP, +30 XP)!", failMsg: "Startled by a slamming shutter, the pups scamper safely back into their straw kennel." }, onPass: { cw: "PUPS_CALMED", gold: 45, xp: 30 } },
          { t: "Bind Vexil's wrists tight and march him straight into Bleak Rock Square.", to: 10 }
        ]
      },
      9: {
        zone: "Pit-Master's Kennel",
        title: "Gentle Hands",
        text: "The three dogmole pups curl happily into clean straw, snoozing peacefully. Deeply moved, Pit-Master Korrin swears off blood-pits for good—vowing to train the sturdy beasts as mine-rescue trackers instead—and pours you a steaming mug of dwarven honey-cordial!",
        onEnter: { healHp: 12, msg: "Korrin's grateful toast and mountain cordial restore +12 HP!" },
        choices: [
          { t: "Escort the trussed-up alchemist into Bleak Rock Square.", to: 10 }
        ]
      },
      10: {
        zone: "Bleak Rock Square",
        title: "Order Restored",
        text: "Cellar doors bang open across Bleak Rock as miners, shopkeepers, and visiting Granitehold metal-traders pour into the lantern-lit square. The local reeve claps Vexil in iron manacles while the cheering crowd raises mugs to honest grit winning the night!",
        choices: [
          { t: "Accept Bleak Rock's gratitude and ride back toward Oakhaven.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Savior of Bleak Rock",
        text: "Bleak Rock sleeps soundly beneath a quiet frontier moon, its granary intact, its crooked alchemist behind bars, and its burrowing pups safe from rage-brews.",
        ending: { type: "true", title: "Tamer of Bleak Rock", xp: 315, gold: 295, trophy: "Granitehold Pit-Bell" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. THE BURNING CRATER (6 PAGES • LV 9)
  // Prepared! #9
  // ==========================================================
  bk_b9_prep_8_burning_crater: {
    id: "bk_b9_prep_8_burning_crater",
    title: "The Burning Crater",
    subtitle: "Fire-Giant Hellshot & Toxic Brazier",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Eastern Pass Outpost Scouts (Oakhaven Outskirts)",
    summary: "Investigate a smoking impact crater an hour from the border outpost where fire giants are test-firing arcane 'hellshot' spheres packed with hell hounds and a toxic gas brazier!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Rim of the Burning Crater",
        title: "Choking Smoke & Metal Shards",
        safeRetreat: true,
        text: "An hour east of the border outpost, a twenty-foot-deep smoking crater scars the pine woods. Jagged slabs of fire-giant black iron jut from the blackened earth like shattered eggshell. Scout-Captain Voren points from behind a scorched boulder: at the crater's heart, a brass brazier vents yellow-green poison fog while glowing ember-eyes prowl through the haze!",
        choices: [
          { t: "Circle the upwind ridge to read the thermal drafts and spot the hounds before descending.", badge: "Perception DC 15", check: { stat: "agility", skill: "Perception", dc: 15, pass: 2, fail: 3, passMsg: "From the upwind shelf you map the hounds' pacing and spot a clean firing lane!", failMsg: "Shifting wind carries your scent down the slope—blazing hounds bound straight up the ash bank!" }, onPass: { cw: "UPWIND_VANTAGE" } },
          { t: "Study the impact trajectory and scorched earth to locate the hidden sapper tunnel.", badge: "Survival DC 15", check: { stat: "arcana", skill: "Survival", dc: 15, pass: 2, fail: 3, passMsg: "Beneath a fallen pine you spot a freshly bored ventilation shaft leading right beside the central brazier!", failMsg: "Loose cinder gives way underfoot—you slide straight down into the waiting pack!" }, onPass: { cw: "TUNNEL_SPOTTED" } },
          { t: "Slide straight down the ash-bank into the smoking crater with steel drawn!", to: 3 }
        ]
      },
      2: {
        zone: "Scorched Pine Ledge",
        title: "Above the Hellshot",
        text: "Crouching above the haze, you watch sparks spit from the cracked iron sphere below. Yellow-green vapor pools around the brass brazier while molten paw-prints circle the crater floor.",
        choices: [
          { t: "Slip through the hidden ventilation shaft to bypass the hounds and reach the brass brazier directly!", reqCw: "TUNNEL_SPOTTED", to: 4 },
          { t: "Drop from the upwind ridge to ambush the Hell Hounds before they can rally!", to: 3 }
        ]
      },
      3: {
        zone: "Crater Floor",
        title: "Hellshot Hell Hounds",
        text: "Leaping out of the split iron shell in a swirl of sulfur sparks, a pack of blazing Hell Hounds snaps molten jaws through the choking smoke!",
        enemy: { name: "Hellshot Hell Hounds", desc: "Blazing infernal hounds fired inside a fire-giant arcane cannonball.", hp: 74, ac: 16, atk: 10, dmg: 11, resist: ["fire"], vuln: ["cold"], xp: 230, gold: 105, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["UPWIND_VANTAGE"] },
        choices: [
          { t: "Push through the thinning smoke toward the hissing brass gas-brazier!", to: 4 }
        ]
      },
      4: {
        zone: "Cracked Hellshot Core",
        title: "The Toxic Brass Brazier",
        text: "At the center of the crater squats a heavy, rune-etched brass brazier venting thick yellow-green poison fog down a freshly bored tunnel mouth. Shutting it down will clear the air before you face whoever is waiting below.",
        choices: [
          { t: "[Frost Bolt] Flash-freeze the brass intake valves solid!", reqSpell: "Frost Bolt", onPass: { cw: "GAS_CLEARED" }, to: 5 },
          { t: "Jam the spring-loaded pressure vents cleanly with thieves' tools.", badge: "Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 5, fail: 5, failDmg: 8, passMsg: "The brass vents snap shut cleanly—clearing the choking toxic fog!", failMsg: "Searing gas burns your lungs (-8 HP) before you force the valve closed!" }, onPass: { cw: "GAS_CLEARED" } },
          { t: "Trace a dispelling ward across the giant-forged heat runes.", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 5, fail: 5, failDmg: 8, passMsg: "The glowing runes gutter out and the poison vents seal with a hiss!", failMsg: "Arcane feedback singes your hands (-8 HP) before the brazier dies!" }, onPass: { cw: "GAS_CLEARED" } },
          { t: "Wrench the main iron damper shut by sheer brute strength!", badge: "Athletics DC 15", check: { stat: "might", skill: "Athletics", dc: 15, pass: 5, fail: 5, failDmg: 10, passMsg: "With a groan of heated iron, you slam the damper closed and choke the fumes!", failMsg: "Blistering steam scalds your arms (-10 HP) as you smash the housing!" }, onPass: { cw: "GAS_CLEARED" } }
        ]
      },
      5: {
        zone: "Freshly Bored Sapper Tunnel",
        title: "Beneath the Impact",
        text: "Past the silenced brazier, a wide vitrified tunnel slopes down beneath the pine ridge. A cool subterranean spring trickles across the scorched stone, offering a brief respite while heavy giant footsteps and the clink of brass range-finders echo from the chamber ahead.",
        onEnter: { healHp: 14, msg: "Cooling your burns at the underground seep restores +14 HP!" },
        choices: [
          { t: "Creep forward and rig a short cinder-fuse to the sappers' stacked black-powder kegs!", badge: "Stealth DC 16", check: { stat: "agility", skill: "Stealth", dc: 16, pass: 6, fail: 7, passMsg: "Unseen behind the ore-cart, you touch a spark to the powder kegs and dive for cover!", failMsg: "A salamander sapper spots your silhouette and shouts a warning to the giant!" }, onPass: { cw: "POWDER_RIGGED" } },
          { t: "Stride straight into the spotting chamber before the giant can signal the mountain battery!", to: 7 }
        ]
      },
      6: {
        zone: "Shattered Survey Alcove",
        title: "Blinding Blast",
        text: "BOOM! The rigged black-powder kegs erupt across the survey table, shattering the giant's brass range-finding lenses and scattering his fiery salamander sappers in choking smoke!",
        onEnter: { cw: "POWDER_RIGGED", msg: "The Fire-Giant Artillerist is staggered and his sappers are in disarray!" },
        choices: [
          { t: "Charge through the smoke to finish the Fire-Giant Artillerist!", to: 7 }
        ]
      },
      7: {
        zone: "Subterranean Spotting Chamber",
        title: "Fire-Giant Forward Spotter",
        text: "Towering beneath the soot-blackened vault, a scarred Fire-Giant Artillerist hefts a white-hot iron ramrod as fiery salamander sappers hiss at his heels: 'The mountain guns will flatten your wooden forts by sundown!'",
        enemy: { name: "Fire-Giant Artillerist & Sappers", desc: "Brutal giant siege-engineer testing arcane hellshot weapons for war.", isBoss: true, hp: 92, ac: 17, atk: 11, dmg: 12, abilities: ["cleave", "breath"], resist: ["fire"], vuln: ["cold"], xp: 325, gold: 215, items: ["bq_hellshot_shard_plate"], weakCw: ["GAS_CLEARED", "POWDER_RIGGED"] },
        choices: [
          { t: "Inspect the giant's iron-bound firing ledger and obsidian range-prism!", to: 8 }
        ]
      },
      8: {
        zone: "Giant's War-Map Desk",
        title: "The Ballistic Ledger",
        text: "Sprawled across the heavy basalt desk lie hammered brass sighting plates and an iron-bound ledger etched with fire-giant trajectory runes. If you can read their coordinates, the border garrisons can silence the mountain siege-guns before they ever fire again.",
        choices: [
          { t: "Decipher the giant ballistic runes to copy the mountain battery's exact coordinates.", badge: "Arcana DC 16", check: { stat: "arcana", skill: "Arcana", dc: 16, pass: 9, fail: 9, passMsg: "You crack the giant elevation tables—Commander Halrik awards a 65 GP intelligence bonus!", failMsg: "The dense giant script resists translation, though the physical ledger itself is still priceless proof." }, onPass: { gold: 65, cw: "BATTERY_COORDS" } },
          { t: "Shatter the obsidian sighting prism and haul the iron ledger straight back to the outpost.", to: 9 }
        ]
      },
      9: {
        zone: "Eastern Pass Outpost",
        title: "War Plot Exposed",
        text: "Garrison Commander Halrik pales as you lay the quenched hellshot shrapnel and giant firing ledger across his map table. Within minutes, riders gallop out and watch-beacons flare along the ridge—thanks to your swift raid, the border forts will be ready long before the fire giants march!",
        choices: [
          { t: "Watch the dawn signal-fires from the outpost parapet while the smith cools your salvaged giant-iron.", to: 10 },
          { t: "Accept the garrison's war-chest reward and ride straight back to Oakhaven.", to: 11 }
        ]
      },
      10: {
        zone: "Outpost Parapet at Dawn",
        title: "Clear Skies Over the Pass",
        text: "Gold morning light spills across the quiet eastern pine ridge, no more burning meteors streaking down from the peaks. Your newly tempered Fire-Giant Hellshot Cuirass radiates a steady, comforting warmth as you shoulder your pack for home.",
        onEnter: { healMp: 14, msg: "The crisp mountain dawn steadies your arcane focus (+14 MP)." },
        choices: [
          { t: "Return to Oakhaven along the border road.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Breaker of the Hellshot",
        text: "You neutralized the Burning Crater, silenced the Fire-Giant Artillerist, and thwarted the giants' terror weapon before a single border village could burn.",
        ending: { type: "true", title: "Bane of the Burning Crater", xp: 365, gold: 350, trophy: "Quenched Hellshot Core" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. ATOP THE MOUNTAIN (6 PAGES • LV 10)
  // Prepared! #10 (10 PAGES • LV 10)
  // ==========================================================
  bk_b9_prep_9_atop_mountain: {
    id: "bk_b9_prep_9_atop_mountain",
    title: "Atop the Mountain",
    subtitle: "Fountain of the Planetar & Infernal Ritual",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Canoness Isolde (Temple of the Dawn)",
    summary: "Climb the sacred summit to the Fountain of the Planetar, anoint consecrated silver-ash oil against hellfire, sever the infernal iron pitons, and shatter the Chain Devil's corruption of an awakening celestial guardian!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Upper Pilgrim Ridge",
        title: "Smoke Over the Sanctuary",
        safeRetreat: true,
        text: [
          "Thin mountain wind whips frozen ash past your gauntlets where Canoness Isolde points trembling fingers toward the cloud-crowned peak. \"Our dawn-hermits watched the Fountain of the Planetar go dark at sundown,\" she whispers, pressing a silver prayer-tally into your palm. \"Devils swarm the sacred basin before the celestial guardian can wake.\"",
          "High above the ice-glazed switchbacks, jagged red embers flicker against ancient white marble columns—accompanied by the dry, rhythmic rattle of iron chains striking stone."
        ],
        choices: [
          { t: "Scout the wind-carved Pilgrim Ridge above the main switchback for a high flank approach.", badge: "Perception DC 15", check: { stat: "spirit", skill: "Perception", dc: 15, pass: 2, fail: 3, passMsg: "Behind a snow-choked dawn shrine you spot weathered bell-steps bypassing the main devil pickets!", failMsg: "Screaming mountain gusts shear slate loose beneath your boots, alerting the sentries!" }, onPass: { cw: "RIDGE_FLANK", xp: 40 } },
          { t: "Read the scorched claw-gouges and brimstone drift to map the infernal sentry posts.", badge: "Survival DC 15", check: { stat: "spirit", skill: "Survival", dc: 15, pass: 2, fail: 4, passMsg: "You trace a sheltered stone gully straight to the unguarded Dawn-Bell Alcove!", failMsg: "Rime-slick shale slips underfoot as a spined devil shrieks down from the crag!" }, onPass: { cw: "RIDGE_FLANK", xp: 35 } },
          { t: "Draw steel and stride straight up the frozen steps toward the darkening summit.", to: 4 }
        ]
      },
      2: {
        zone: "Dawn-Bell Alcove",
        title: "Consecrated Silver-Ash Oil",
        text: [
          "Nestled beneath an overhang of golden sun-marble sits an untouched copper vigil-urn filled with consecrated silver-ash oil and frost-preserved star-anise left by temple hermits.",
          "Faint infernal runes hiss and steam whenever stray grains of this silver ash scatter across the rim—promising a biting edge against barbed chains and hellfire."
        ],
        choices: [
          { t: "Bless and infuse the consecrated silver-ash oil cleanly into your weapon-edge and wards.", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 3, fail: 3, passMsg: "Pale dawn-fire shimmers down your blade—the Chain Devil's infernal iron will crack under it!", failMsg: "Half the freezing oil spills onto the stone before the prayer-ward seals." }, onPass: { cw: "DAWN_OIL", xp: 40 } },
          { t: "Prepare a sealed incense censer of silver ash and crushed wintergreen to steady your breath.", badge: "Spirit DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 3, fail: 4, passMsg: "Clear radiant warmth fills your lungs, arming your strike with dawn-sanctified resolve!", failMsg: "Chilling wind scatters the censer sparks toward the outer devil watch." }, onPass: { cw: "DAWN_OIL", xp: 40 } },
          { t: "Take a spare prayer-tally and slip quietly toward the Cloud-Rimmed Approaches.", to: 3 }
        ]
      },
      3: {
        zone: "Cloud-Rimmed Approaches",
        title: "Pickets of the Pit",
        text: "Through swirling sleet at the rim of the sacred terrace, four crouched spined devils sharpen obsidian quills around a crackling brimstone brazier while two bearded devils patrol the marble balustrade.",
        choices: [
          { t: "Ghost along the leeward shadow of the broken colonnade to strike from behind!", badge: "Stealth DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 5, fail: 4, passMsg: "Moving cleanly inside the wind-howl, you bypass the outer patrol and gain the Outer Basin Ring!", failMsg: "A bronze prayer-chime clips your pauldron—crimson eyes snap straight toward you!" }, onPass: { cw: "DEVILS_FLANKED", xp: 45 } },
          { t: "Topple the cracked brimstone brazier down the icy steps to scatter the devil vanguard!", to: 4, onChoose: { cw: "DEVILS_FLANKED", msg: "CRASH! Sliding burning coals bowl through the devil formation, throwing them into disarray!" } }
        ]
      },
      4: {
        zone: "Mountaintop Clearing",
        title: "Infernal Vanguard at the Rim",
        text: [
          "Barbed glaives and whistling spine-volleys erupt from the mist as four spined devils and two bearded devils surge across the frost-slick marble steps to block the sanctuary!",
          "\"The Chain-Master claims heaven's well!\" one horned brute bellows in grating Infernal as heat radiates from his bristling beard."
        ],
        enemy: { name: "Spined & Bearded Devil Guard", desc: "Infernal vanguard blocking the Fountain of the Planetar.", hp: 82, ac: 16, atk: 11, dmg: 11, abilities: ["cleave", "poison_spit"], resist: ["fire", "poison"], vuln: ["cold", "radiant"], xp: 255, gold: 120, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["RIDGE_FLANK", "DEVILS_FLANKED"] },
        choices: [
          { t: "Bind minor burns with snow and Dawn-salve before pressing to the Outer Basin Ring.", to: 5, onChoose: { healHp: 12, msg: "Pure mountain snow and Isolde's dawn-salve steady your strength (+12 HP)." } },
          { t: "Climb over the fallen marble archway toward the Outer Basin Ring.", to: 5 }
        ]
      },
      5: {
        zone: "Outer Basin Ring",
        title: "Chains on the Sun-Marble",
        text: [
          "Around the circular terrace, heavy black hell-iron chains anchored in freshly melted lead wind across pristine flagstones toward the central Fountain of the Planetar—strangling the golden spring where a half-formed winged silhouette stirs in agony.",
          "Beside an overturned offertory pillar lies a heat-sealed silver reliquary box left behind by the slain dawn-keepers."
        ],
        choices: [
          { t: "Pick the warped silver reliquary lock while the Chain Devil's back is turned.", badge: "Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 6, fail: 6, failDmg: 8, passMsg: "Click! Inside gleam consecrated coins (+85 GP) and a warm silver phial!", failMsg: "A scorched infernal needle snaps across your thumb (-8 HP) before the lid pops!" }, onPass: { gold: 85, xp: 35 } },
          { t: "Study the pulsing black chain-pitons to locate their weakest anchor link.", to: 6 }
        ]
      },
      6: {
        zone: "Threshold of the Fountain",
        title: "Breaking the Pitons",
        text: "Thick soot stains the crystal rim of the Fountain of the Planetar where four taut anchor-chains funnel boiling red steam into the golden water. On the throne-pedestal, the Chain Devil turns, whistling softly as dozens of hooked links rise like coiling cobras around its shoulders.",
        choices: [
          { t: "[Turn Undead] Pour blazing radiant power across the anchor-chains to crack the hellfire ward!", reqSpell: "Turn Undead", badge: "Spell • Turn Undead", to: 7, onChoose: { cw: "CHAINS_SEVERED", xp: 55, msg: "Blinding solar radiance shatters two anchor-pitons cleanly, staggering the Chain Devil!" } },
          { t: "[Firebolt] Blast the brittle frost-quenched iron collar anchoring the main chain!", reqSpell: "Firebolt", badge: "Spell • Firebolt", to: 7, onChoose: { cw: "CHAINS_SEVERED", xp: 55, msg: "Thermal shock snaps the main iron collar, tearing half the animated links dead!" } },
          { t: "Shatter the main basalt anchor-piton with a precise heavy strike before charging!", badge: "Athletics DC 16", check: { stat: "might", skill: "Athletics", dc: 16, pass: 7, fail: 7, passMsg: "CRACK! The piton splits clean in two, crippling the Chain Devil's control over the basin!", failMsg: "Barbed links snap tight with a metallic hiss as the Chain Devil wheels to meet you!" }, onPass: { cw: "CHAINS_SEVERED", xp: 45 } },
          { t: "Vault directly across the marble rim to confront the Chain Devil!", to: 7 }
        ]
      },
      7: {
        zone: "Fountain of the Planetar",
        title: "The Chain Devil's Rite",
        text: [
          "Dozens of razor-hooked iron chains whip across the brackish water like thrashing serpents as the towering Chain Devil glares through iron-bound slats, sneering in sibilant triumph!",
          "\"Let heaven's own fountain drown in hellfire!\" it roars, raising both shackled fists as the dark basin boils red!"
        ],
        enemy: { name: "Infernal Chain Devil", desc: "Sadistic fiend commanding animated barbed chains.", isBoss: true, hp: 104, ac: 17, atk: 12, dmg: 13, abilities: ["cleave", "seismic_slam", "summon_minion", "shield_wall"], resist: ["fire", "poison", "cold"], vuln: ["radiant"], xp: 375, gold: 255, items: ["bq_planetar_fountain_chalice"], weakCw: ["DAWN_OIL", "CHAINS_SEVERED"] },
        choices: [
          { t: "Invoke a prayer of restoration to cleanse the brackish waters of the Fountain!", badge: "Spirit DC 15", check: { stat: "spirit", skill: "Arcana", dc: 15, pass: 8, fail: 8, passMsg: "Pure golden light surges through the basin—granting the Planetar's celestial boon (+20 HP)!", failMsg: "The infernal ritual is broken, and crisp mountain rain begins washing the stone clean." }, onPass: { healHp: 20, cw: "PLANETAR_BOON" } },
          { t: "Shatter the last smoking hell-pitons and toss the black iron into the abyss.", to: 8 }
        ]
      },
      8: {
        zone: "Summit Overlook",
        title: "Awakening Dawn-Warmth",
        text: [
          "Gold light blooms cleanly across the crystal basin, melting the foul ash off the marble balustrade as Canoness Isolde and two temple acolytes crest the steps in awe.",
          "At the heart of the fountain, a serene golden plume rises briefly above the clear water before settling in radiant peace—warming the entire mountaintop beneath an unclouded sky."
        ],
        choices: [
          { t: "Descend with Canoness Isolde to report to the Temple of the Dawn.", to: 9 }
        ]
      },
      9: {
        zone: "Temple of the Dawn",
        title: "Hymns of the Peak",
        text: "Bells peel cleanly from the sunlit spires as the temple clergy celebrate your triumph over the infernal host—pressing consecrated gold into your hands while pilgrims whisper of the champion who cleansed the Fountain of the Planetar.",
        choices: [
          { t: "Complete the adventure.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Defender of the Planetar's Fountain",
        text: "The infernal ritual is shattered, the sacred fountain shines pure once more, and the awakening celestial sleeps safely beneath the stars.",
        ending: { type: "true", title: "Purifier of the Summit Fountain", xp: 420, gold: 405, trophy: "Golden Feather of the Planetar" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. UNDER REVELERS' FEET (10 PAGES • LV 12)
  // Prepared! #11
  // ==========================================================
  bk_b9_prep_10_revelers_feet: {
    id: "bk_b9_prep_10_revelers_feet",
    title: "Under Revelers' Feet",
    subtitle: "The Haunted Cellar & Bone Collective",
    difficulty: "Deadly",
    recommendedLevel: 12,
    autoDiscover: false,
    discoverySource: "Steward Halric (Palace Banquet Hall)",
    summary: "While a grand royal banquet dances overhead, descend into the refuse-choked sub-cellars with Steward Halric's secret key, uncover a buried royal purge manifesto, and lay to rest a chittering Bone Collective and its bitter rebel wights!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Banquet Pantry Stairs",
        title: "Clatter Beneath the Harps",
        safeRetreat: true,
        text: [
          "Upstairs behind gilded oak doors, crystal goblets clink and court harps sweep through a bright waltz. Down behind the wine-pantry stairs, white-knuckled Steward Halric thrusts a heavy iron key toward you. \"Something scratched three kitchen boys from under the old drain grate!\" he hisses. \"Keep it quiet—if the royal guests panic, my head rolls first!\"",
          "From below the damp limewashed arches rises the chill, moldy reek of centuries-old refuse—threaded with faint, whispering clicks like dry finger-bones tapping slate."
        ],
        choices: [
          { t: "Trace the cool draft above the pantry dumbwaiter for an unguarded service chute.", badge: "Perception DC 16", check: { stat: "spirit", skill: "Perception", dc: 16, pass: 2, fail: 3, passMsg: "Behind a stack of empty Burgundy casks sits a dry ash-chute dropping straight into the Forgotten Wine-Rack Vault!", failMsg: "Brittle mortar crumbles loud down the dark stair, drawing hollow groans from below!" }, onPass: { cw: "CELLAR_CHUTE", xp: 45 } },
          { t: "Inspect the wet lime-prints and scratched boot-marks to read where the undead patrol.", badge: "Survival DC 16", check: { stat: "spirit", skill: "Survival", dc: 16, pass: 2, fail: 4, passMsg: "You time the sluggish patrol beneath the main drain and slip cleanly into the Forgotten Wine-Rack Vault!", failMsg: "Tarnished tin pans rattle off a stacked rack—something heavy splashes toward the steps!" }, onPass: { cw: "CELLAR_CHUTE", xp: 40 } },
          { t: "Descend the slippery stone stairs straight into the refuse-choked Palace Sub-Cellar.", to: 4 }
        ]
      },
      2: {
        zone: "Forgotten Wine-Rack Vault",
        title: "The Silenced Ledger",
        text: [
          "Rows of dust-blanketed vintage racks seal off an older, bricked-in masonry wall where someone long ago scratched jagged tally-marks and bitter royal names into soft sandstone.",
          "Tucked inside an empty stone bottle-niche rests a brittle wax-sealed vellum manifesto detailing how an earlier queen starved and walled up her surrendered rebel garrison beneath the celebratory banquet floor—names and rank-oaths still legible."
        ],
        choices: [
          { t: "Decode the rebel garrison's forgotten names and final oath.", badge: "Arcana DC 16", check: { stat: "arcana", skill: "Arcana", dc: 16, pass: 3, fail: 3, passMsg: "Knowing the slain soldiers' true names and oath gives you power to command their restless bone-spirits!", failMsg: "Half the faded ink flakes to gray dust before you finish reading." }, onPass: { cw: "REBEL_TRUTH", xp: 45 } },
          { t: "Memorize the regiment crests and rallying words etched beside the brick seam.", badge: "Persuasion / Insight DC 16", check: { stat: "spirit", skill: "Persuasion", dc: 16, pass: 3, fail: 4, passMsg: "You hold every hushed captain's name clear—honoring their memory will stagger the Bone Collective!", failMsg: "Damp rot smears the wax seal before you can decipher the captain's crest." }, onPass: { cw: "REBEL_TRUTH", xp: 45 } },
          { t: "Pocket the sealed manifesto gently and creep into the Refuse-Choked Arches.", to: 3 }
        ]
      },
      3: {
        zone: "Refuse-Choked Arches",
        title: "Hands in the Garbage",
        text: "Above the damp brick vaulting, muffled laughter and stomping boots vibrate through the keystone ceiling. Below, pale skeletal hands protrude motionless from teetering heaps of discarded cellar casks and kitchen refuse.",
        choices: [
          { t: "Creep across the dry stone sill along the north wall to flank the rising wights!", badge: "Stealth DC 16", check: { stat: "agility", skill: "Stealth", dc: 16, pass: 5, fail: 4, passMsg: "You ghost silently past the refuse heaps toward the Bricked-Up Niche without waking the pickets!", failMsg: "Your heel snaps an old bone spur—wights erupt from the mounds in ragged chainmail!" }, onPass: { cw: "WIGHTS_FLANKED", xp: 45 } },
          { t: "Knock over an iron-hooped vinegar hogshead to crush and pin the nearest wight mound!", to: 4, onChoose: { cw: "WIGHTS_FLANKED", msg: "SMASH! The heavy iron-hooped cask splinters right across the rising dead, pinning their flank!" } }
        ]
      },
      4: {
        zone: "Palace Sub-Cellar",
        title: "The Forgotten Garrison Wakes",
        text: [
          "Muffled harp music still drifts down through the stone arches as rotting rebel wights burst from teetering mounds of cellar refuse with notched halberds!",
          "\"Still feasting over our ribs!\" a hollow voice grates from beneath a rusted iron helm as freezing grave-chill rolls across the flooded pavers."
        ],
        enemy: { name: "Cellar Rebel Wights", desc: "Bitter undead soldiers entombed beneath the banquet hall.", hp: 94, ac: 17, atk: 12, dmg: 13, undead: true, abilities: ["soul_drain", "cleave"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 320, gold: 155, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["CELLAR_CHUTE", "WIGHTS_FLANKED"] },
        choices: [
          { t: "Bind icy cuts with pantry brandy and linen before pushing to the Bricked-Up Niche.", to: 5, onChoose: { healHp: 14, msg: "Stinging cellar brandy and dry linen brace you against the chill (+14 HP)." } },
          { t: "Wade past the shattered refuse heaps toward the Bricked-Up Execution Niche.", to: 5 }
        ]
      },
      5: {
        zone: "Bricked-Up Execution Niche",
        title: "Paychest of the Wall",
        text: [
          "Behind collapsed mason-work opens an unplundered storage niche where the walled-up rebel quartermaster once chained an iron strongbox beside rusted rations and tarnished silver trumpets.",
          "Through a cracked arch ahead glimmers a swirling carpet of hundreds of tiny, articulated animal and finger-bones chittering together in eerie unison."
        ],
        choices: [
          { t: "Pick the rusted warded padlock on the rebel quartermaster's iron strongbox.", badge: "Lockpicking DC 16", check: { stat: "agility", skill: "Lockpicking", dc: 16, pass: 6, fail: 6, failDmg: 9, passMsg: "Click! You recover +105 GP in mint-stamped silver and unseal a clean shortcut!", failMsg: "A corroded salt-needle nicks your palm (-9 HP) before you wrench the hasp free!" }, onPass: { gold: 105, xp: 40 } },
          { t: "Creep toward the echoing threshold of the Vault of Forgotten Rebels.", to: 6 }
        ]
      },
      6: {
        zone: "Vault Threshold",
        title: "Chittering Chorus",
        text: "At the center of the flooded inner crypt, thousands of jagged bones flow together like pale spiders, stacking rapidly into a towering, multi-armed Bone Collective whose empty sockets leak gray mist.",
        choices: [
          { t: "[Turn Undead] Flood the flooded crypt with Dawn-radiance to scatter the swarm's cohesion!", reqSpell: "Turn Undead", badge: "Spell • Turn Undead", to: 7, onChoose: { cw: "BONES_CALMED", xp: 60, msg: "Blinding radiance fractures the hivemind's link, sending hundreds of bones clattering dead!" } },
          { t: "[Firebolt] Torch the dry tallow-soaked timbers bracing the central bone-pile!", reqSpell: "Firebolt", badge: "Spell • Firebolt", to: 7, onChoose: { cw: "BONES_CALMED", xp: 60, msg: "Roaring amber fire sweeps the dry crypt beam, scattering the hivemind before it reforms!" } },
          { t: "Speak the walled-up soldiers' oath aloud to fracture their bitter malice!", badge: "Spirit DC 16", check: { stat: "spirit", skill: "Arcana", dc: 16, pass: 7, fail: 7, passMsg: "The chittering pauses—dozens of phantom skulls bow, weakening the Bone Collective's fury!", failMsg: "Only furious clicking answers as the Bone Collective surges forward!" }, onPass: { cw: "BONES_CALMED", xp: 50 } },
          { t: "Charge through the flooded threshold into the Vault of Forgotten Rebels!", to: 7 }
        ]
      },
      7: {
        zone: "Vault of Forgotten Rebels",
        title: "The Bone Collective",
        text: [
          "Swarming together into a whispering, multi-limbed horror of fused rebel ribs and cracked skulls, the Bone Collective drags fresh wights out of the dark water to bar your escape!",
          "\"Remember how the crown feasts on treason's bones!\" a thousand dry jaws hiss together as razor-sharp phalanges lash across the stones!"
        ],
        enemy: { name: "The Rebel Bone Collective", desc: "Unsettling hivemind swarm of vengeful skeletal fragments.", isBoss: true, hp: 122, ac: 18, atk: 13, dmg: 15, undead: true, abilities: ["summon_minion", "soul_drain", "nova", "cleave"], resist: ["necrotic", "piercing", "cold"], vuln: ["radiant", "bludgeoning"], xp: 460, gold: 320, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["REBEL_TRUTH", "BONES_CALMED"] },
        choices: [
          { t: "Say a quiet rite over the still skulls and climb back toward the pantry stairs.", to: 8 }
        ]
      },
      8: {
        zone: "Banquet Antechamber",
        title: "Music Uninterrupted",
        text: [
          "Up above, a brisk reel still echoes off crystal chandeliers as Steward Halric pulls the pantry door ajar and exhales a shaky sigh of profound relief.",
          "Pressing a heavy crimson-velvet coin-purse and the royal banquet's silver seal into your palm, he eyes your dust-streaked cloak nervously—never asking what secrets you read beneath those cellar stones."
        ],
        choices: [
          { t: "Slip quietly out of the palace courtyard into the night air.", to: 9 }
        ]
      },
      9: {
        zone: "Rusty Flagon Tavern",
        title: "Quiet Conscience",
        text: "Bram pours a double amber ale without a word as you wash the lime-dust from your gauntlets beside an honest oak hearth—leaving the court's gilded harps far behind while those whispered rebel truths linger quietly in memory.",
        choices: [
          { t: "Finish the adventure.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Silencer of the Sub-Cellar",
        text: "You laid the haunted sub-cellar to rest without a single royal guest coming to harm, though the forgotten garrison's truth will not soon fade.",
        ending: { type: "true", title: "Vanquisher of the Bone Collective", xp: 515, gold: 485, trophy: "Royal Banquet Silver Seal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. THE OBSIDIAN PASS (12 PAGES • LV 14)
  // ==========================================================
  bk_b9_prep_11_obsidian_pass: {
    id: "bk_b9_prep_11_obsidian_pass",
    title: "The Obsidian Pass",
    subtitle: "The Sacred Grove's Mirror & Aberration Siege",
    difficulty: "Deadly",
    recommendedLevel: 14,
    autoDiscover: false,
    discoverySource: "Elders of the Sacred Grove (Oakhaven Outskirts)",
    summary: "Stand fast in the black-rock gorge of Obsidian Pass to protect an ancient woodland mirror from a once-trusted archmage corrupted by its power—and the terrifying planar aberration marching on the sacred tree!",
    totalPages: 12,
    pages: {
      1: {
        zone: "The Obsidian Pass • Gorge Rim",
        title: "A Friend Turned Covetous",
        safeRetreat: true,
        text: "Towering volcanic-glass cliffs slice through the highlands, funneling the trail onto a single obsidian bridge before the Sacred Grove. Elder Sylvara—wrapped in silver-leaf robes—meets you beside the gnarled root-arch with tears in her eyes. 'For forty winters Archmage Vaeloria helped us guard the World-Mirror nested in the Heart-Tree,' she whispers. 'Now its whispers have poisoned her mind—her Mirror-Sworn soldiers march up the gorge, and something from beyond the stars walks behind their banners!'",
        choices: [
          { t: "Scale the obsidian ledges overhead to rig a volcanic-glass rockslide before the vanguard crosses!", badge: "Survival / Athletics DC 16", check: { stat: "might", skill: "Survival", dc: 16, pass: 2, fail: 2, failDmg: 10, passMsg: "Razor-sharp black scree crashes onto the vanguard's shield-wall, scattering their formation!", failMsg: "Slick volcanic glass slices your palm (-10 HP) as enemy crossbowmen spot you!" }, onPass: { cw: "GORGE_AMBUSH" } },
          { t: "Work with Elder Sylvara to weave ancient druidic root-wards across the obsidian bridge!", badge: "Arcana / Spirit DC 16", check: { stat: "arcana", skill: "Arcana", dc: 16, pass: 2, fail: 2, failDmg: 8, passMsg: "Luminous silver roots erupt across the bridge, ensnaring the vanguard's front rank!", failMsg: "Backlash from the gorge's planar distortion sears your nerves (-8 HP)!" }, onPass: { cw: "GORGE_AMBUSH" } },
          { t: "Slip down the freezing shadow-fissure beneath the glass bridge to scout behind Vaeloria's lines!", badge: "Stealth / Agility DC 17", check: { stat: "agility", skill: "Stealth", dc: 17, pass: 3, fail: 2, failDmg: 10, passMsg: "You ghost silently beneath the marching boots and emerge behind Vaeloria's camp!", failMsg: "A loose obsidian shard rings like a bell—soldiers drop onto your trail (-10 HP)!" } },
          { t: "Stand tall in the center of the Obsidian Bridge and meet the Mirror-Sworn Vanguard head-on!", to: 2 }
        ]
      },
      2: {
        zone: "Obsidian Bridge",
        title: "The Mirror-Sworn Vanguard",
        text: "Clad in mirror-polished half-plate that flashes blindingly against the black basalt, Archmage Vaeloria's elite Mirror-Sworn soldiers lock tower shields across the narrow glass span!",
        enemy: { name: "Mirror-Sworn Vanguard", desc: "Enchanted elite soldiers sent to seize the grove's mirror.", hp: 108, ac: 18, atk: 13, dmg: 14, xp: 380, gold: 185, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["GORGE_AMBUSH"] },
        choices: [
          { t: "Inspect the fallen vanguard captain's shattered visor and sealed march orders first.", badge: "Perception / Arcana DC 16", check: { stat: "spirit", skill: "Perception", dc: 16, pass: 5, fail: 4, passMsg: "You uncover a desperate handwritten warning tucked inside the captain's scroll-case!", failMsg: "Only fractured mirror-dust remains as violet lightning crackles up the gorge." } },
          { t: "Press straight up the gorge crest to confront Archmage Vaeloria!", to: 4 }
        ]
      },
      3: {
        zone: "Shadow-Fissure",
        title: "Behind the Mirror-Sworn Lines",
        text: "Hugging the freezing volcanic crevices beneath the bridge, you slip completely past the marching vanguard and emerge behind Vaeloria's command tent! Inside, you recover 120 GP from a campaign coffer and witness a chilling truth through the tent-flap: Vaeloria isn't commanding the planar aberration—thin violet filaments run from the tearing sky straight into her temples, puppeteering her will!",
        onEnter: { gold: 120, cw: "VAELORIA_TRUTH", msg: "Recovered 120 GP & uncovered the psychic tether controlling Vaeloria (VAELORIA_TRUTH)!" },
        choices: [
          { t: "Step onto the gorge crest and confront Archmage Vaeloria with the truth!", to: 4 }
        ]
      },
      4: {
        zone: "Gorge Crest",
        title: "The Fallen Archmage",
        text: "At the threshold of the Sacred Tree, Archmage Vaeloria stands trembling beneath a spinning halo of fractured mirror-shards, her eyes reflecting twin violet stars. Behind her, the black obsidian cliffs ripple like liquid glass as a colossal, many-eyed silhouette presses against the veil of reality! 'Stand aside, hero!' she cries, her voice echoing doubly. 'The Mirror promised to restore everything we lost—!'",
        choices: [
          { t: "Call out Vaeloria's own hidden warning—shattering the aberration's psychic tether over her mind!", reqCw: "VAELORIA_TRUTH", badge: "VAELORIA_TRUTH", to: 6 },
          { t: "Appeal to her forty winters of friendship with Elder Sylvara and the Sacred Grove!", badge: "Persuasion / Spirit DC 17", check: { stat: "spirit", skill: "Persuasion", dc: 17, pass: 6, fail: 7, failDmg: 10, passMsg: "Vaeloria gasps as her true voice breaks through—shattering the violet glare in her eyes!", failMsg: "The aberration screams through her throat, lashing you with psychic shards (-10 HP)!" } },
          { t: "Blast her floating mirror-halo with Firebolt to sever the planar summoning anchor!", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 7, onChoose: { cw: "RIFT_FRACTURED", msg: "Blazing fire shatters the floating mirror-halo, bleeding the aberration's planar shield!" } },
          { t: "Charge straight past Vaeloria toward the tearing rift before the Sacred Tree!", to: 7 }
        ]
      },
      5: {
        zone: "Obsidian Bridge",
        title: "The Captain's Glass Orders",
        text: "Beneath the vanguard captain's cracked visor lies a silver-etched scroll written in Vaeloria's shaky, desperate hand—frantic marginalia reading 'Do NOT let the Eye open—the Mirror lies!' scribbled over her own formal march orders, alongside 95 GP in campaign pay. She is fighting a psychic compulsion from the aberration itself!",
        onEnter: { gold: 95, cw: "VAELORIA_TRUTH", msg: "Recovered 95 GP & discovered Vaeloria is under psychic compulsion (VAELORIA_TRUTH)!" },
        choices: [
          { t: "Race up the gorge crest to break the aberration's hold on Vaeloria!", to: 4 }
        ]
      },
      6: {
        zone: "Threshold of the Sacred Tree",
        title: "Vaeloria Awakens",
        text: "Tears cut through the ash on Vaeloria's cheeks as the violet glare shatters from her eyes. 'By the Dawn... what have I brought to Sylvara's doorstep?!' Gripping her runed staff with both hands, she drives a blinding golden counter-ward straight into the tearing obsidian rift—cracking the Planar Aberration's defenses and knitting your wounds!",
        onEnter: { healHp: 20, cw: "VAELORIA_ALLY", msg: "Redeemed Archmage Vaeloria (VAELORIA_ALLY)! Her ward heals +20 HP and weakens the aberration!" },
        choices: [
          { t: "Stand beside Vaeloria and face the emerging Planar Mirror-Aberration!", to: 8 }
        ]
      },
      7: {
        zone: "Threshold of the Sacred Tree",
        title: "The Shattering Veil",
        text: "With a sound like ten thousand shattering panes, the obsidian cliffside splits open. Reality folds inside out as the titanic horror drags itself into the Sacred Grove—leaving you one heartbeat to turn the grove's ancient Ward-Glass against its gaze!",
        choices: [
          { t: "Angle the ancient Ward-Glass into the sunbeam piercing the canopy to blind the aberration!", badge: "Arcana / Perception DC 16", check: { stat: "arcana", skill: "Perception", dc: 16, pass: 8, fail: 8, failDmg: 10, passMsg: "Pure highland sunlight refracts across its hundred eyes, searing its cosmic hide!", failMsg: "Warped reflections lash back at your mind (-10 HP) as the monster lunges!" }, onPass: { cw: "RIFT_FRACTURED" } },
          { t: "Brace your weapon and meet the cosmic horror head-on!", to: 8 }
        ]
      },
      8: {
        zone: "Heart of the Sacred Tree",
        title: "The Mirror-Seeker's Aberration",
        text: "Warping the black obsidian cliffs into dizzying, impossible reflections, a titanic, many-eyed Planar Mirror-Aberration surges toward the ancient mirror nested in the Heart-Tree's roots!",
        enemy: { name: "Planar Mirror-Aberration", desc: "Nightmarish cosmic horror unleashed to shatter the grove's defenses.", hp: 138, ac: 19, atk: 14, dmg: 16, xp: 560, gold: 390, items: ["bq_obsidian_grove_mirror"], weakCw: ["VAELORIA_ALLY", "RIFT_FRACTURED"] },
        choices: [
          { t: "Turn the Ward-Glass against the rift and seal the Obsidian Pass!", to: 9 }
        ]
      },
      9: {
        zone: "The Sacred Grove",
        title: "The Mirror Kept Safe",
        text: "With a resonant chime echoing down the canyon, the aberration dissolves into harmless motes of silver light and the black cliffs solidify once more. Elder Sylvara and the grove druids weave fresh emerald wards around the ancient tree, restoring your vigor.",
        onEnter: { healHp: 25, msg: "The Grove Elders restore your vigor (+25 HP)!" },
        choices: [
          { t: "Speak with the redeemed Archmage Vaeloria beneath the Heart-Tree.", reqCw: "VAELORIA_ALLY", badge: "VAELORIA_ALLY", to: 10 },
          { t: "Search the shattered obsidian along the gorge rim for uncorrupted planar crystals.", badge: "Perception / Arcana DC 16", check: { stat: "arcana", skill: "Perception", dc: 16, pass: 11, fail: 11, passMsg: "You gather three resonant starlight-glass prisms worth 130 GP!", failMsg: "The remaining shards crumble to ordinary volcanic dust as the rift closes." }, onPass: { gold: 130 } },
          { t: "Accept the elders' gratitude and depart the Obsidian Pass in triumph.", to: 12 }
        ]
      },
      10: {
        zone: "Heart-Tree Roots",
        title: "Vaeloria's Penance",
        text: "Kneeling before Elder Sylvara, Archmage Vaeloria vows to spend the rest of her years strengthening the grove's wards against the outer planes. Turning to you, she presses a sealed velvet pouch of 150 GP in archmage stipends into your hand: 'You saved my soul as well as this forest. Carry the Ward-Glass with my deepest gratitude.'",
        onEnter: { gold: 150, msg: "Archmage Vaeloria gifts you 150 GP for breaking the aberration's hold!" },
        choices: [
          { t: "Depart the Obsidian Pass and return to Oakhaven!", to: 12 }
        ]
      },
      11: {
        zone: "Highland Trail",
        title: "Starlight Over the Gorge",
        text: "The highland wind blows clean and pine-scented across the black-glass canyon. Behind you, the Sacred Grove shimmers peacefully beneath fresh silver wards as you turn homeward toward Oakhaven.",
        choices: [
          { t: "Complete the adventure!", to: 12 }
        ]
      },
      12: {
        zone: "Epilogue",
        title: "Guardian of Obsidian Pass",
        text: "The sacred mirror remains uncorrupted, the planar rift is sealed, and the elders of the Sacred Grove honor your name for another age!",
        ending: { type: "true", title: "Protector of the Obsidian Mirror", xp: 610, gold: 575, trophy: "Obsidian Grove Shard" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. TO TRACK A THIEF (10 PAGES • LV 2)
  // Tome of Beasts 2 Lairs #1
  // ==========================================================
  bk_b9_tob2_1_track_thief: {
    id: "bk_b9_tob2_1_track_thief",
    title: "To Track a Thief",
    subtitle: "Kolchak Counting House & Greed Swarm",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Merchant Watchman Halrik (Oakhaven Market)",
    summary: "Break into the fire-scarred, boarded-up Kolchak Counting House—once a secret front for Mammon's cult—to stop a sinister valkruung that awakened the vault's deadly Master Coin and Greed Swarm!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Kolchak Counting House",
        title: "Boarded-Up Bank",
        safeRetreat: true,
        text: [
          "Charred cedar planks seal the arched storefront of Maxim Kolchak's abandoned counting house, scorched black since the Mammon cultist's arrest years ago. Beside an overturned iron lantern, Merchant Watchman Halrik shakes an empty leather coin-satchel with ink-stained fingers.",
          "\"Three nights running, silver crowns rolled right out of our strongboxes through cracks in the floorboards!\" Halrik whispers, nodding toward tiny gilded scratches crisscrossing the cellar grate. \"My clerk Mina swore she heard a metallic whisper counting profits behind those boarded-up shutters!\""
        ],
        choices: [
          { t: "Examine the scratched brass grate and loose masonry along the alley wall.", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 3, passMsg: "Behind a loose keystone you find Mina's wedged iron latch—opening a quiet service stair!", failMsg: "Soot smears your gloves as rusty hinges shriek loudly when you pry the alley door open!" }, onPass: { cw: "VAULT_SHORTCUT", xp: 20 } },
          { t: "Pick the scorched padlock on the front teller vestibule without alerting what nests below.", badge: "Lockpicking DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 2, fail: 4, passMsg: "Click! Inside the dusty vestibule, cold drafts betray a hidden hatch behind the oak counter.", failMsg: "The rusted spring snaps loud as a pistol shot—something chittering rises up the cellar stairs!" } },
          { t: "Crowbar the front boards straight off and march into the Counting Hall.", to: 4 }
        ]
      },
      2: {
        zone: "Counting House Vestibule",
        title: "The Clerk's Cipher",
        text: [
          "Dust motes swirl through shafts of amber daylight slanting across burnt mahogany teller cages. Tucked beneath a tipped inkwell sits a half-scorched vault sheet pinned by clerk Mina before the counting house was boarded up—bearing both a brass lever diagram and a chalk sigil of Mammon.",
          "Down beneath the flagstones, dozens of golden coins clink in unison like iron beetles marching in formation."
        ],
        onEnter: { items: ["torch"], msg: "Recovered a dry watchman's Pitch Torch from the teller desk." },
        choices: [
          { t: "Decipher the chalk Mammon sigils etched along the ledger margins to blunt the Master Coin's control.", badge: "Arcana DC 11", check: { stat: "arcana", skill: "Arcana", dc: 11, pass: 3, fail: 4, passMsg: "Mina's cipher names the counter-word that scatters animated coin-swarms!", failMsg: "Ash flakes erase the key runes, and metallic chirps surge up the cellar stairwell!" }, onPass: { cw: "LEDGER_DECODED", xp: 25 } },
          { t: "Slip quietly down the brass service stair toward the Lower Tally Room.", to: 3 }
        ]
      },
      3: {
        zone: "Lower Tally Room",
        title: "Tarnished Ledgers & Coin Wards",
        text: "Rows of soot-blackened iron shelves line a damp brick cellar smelling of candle-wax and copper. Stacked inside an unlocked brass scale pan lie half a dozen stamped ward-tokens forged by old Oakhaven moneychangers to demagnetize cursed mintings.",
        choices: [
          { t: "Pocket the cold-iron ward-tokens and slip silently behind the outer coin-swarm!", badge: "Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 5, fail: 4, passMsg: "Slipping behind stacked bullion crates, you bypass the outer patrol and reach the Shrine Antechamber!", failMsg: "A loose silver crown clatters across the brick floor—waking an orbiting swarm of biting gold!" }, onPass: { cw: "COIN_WARDED", xp: 25 } },
          { t: "Coat your belt and blade in the soot-damp counter-salt before confronting the cellar swarm.", to: 4, onChoose: { cw: "COIN_WARDED", msg: "Cold-iron coin wards hum steadily against your palm!" } }
        ]
      },
      4: {
        zone: "Lower Tally Room",
        title: "Animated Vault-Coin Swarm",
        text: "With a deafening chime like a dropped treasure chest, hundreds of razor-rimmed bronze and gold coins levitate off the flagstones in a whirling golden vortex, lunging straight at your eyes and throat!",
        enemy: { name: "Animated Vault-Coin Swarm", desc: "Chittering vortex of Mammon-cursed currency animated by the Master Coin.", hp: 20, ac: 11, atk: 4, dmg: 4, xp: 45, gold: 30, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), flee: 1, weakCw: ["LEDGER_DECODED"] },
        choices: [
          { t: "Bind a torn linen strip around your knuckles and descend to the Shrine Antechamber.", to: 5, onChoose: { healHp: 6, msg: "Halrik's spare linen bandage steadies your grip (+6 HP)." } },
          { t: "Press straight through the arched vault door into the Shrine Antechamber.", to: 5 }
        ]
      },
      5: {
        zone: "Shrine Antechamber",
        title: "Cursed Salt-Box & Bullion Latch",
        text: "Heavy iron bars frame the circular inner vault of Mammon's counting shrine. Flanking the threshold stand a rusted merchant's strongbox and an overturned brazier still warm with violet ash.",
        choices: [
          { t: "Spring the spring-needle catch on the rusted strongbox without tripping the poison pin.", badge: "Detect Traps / Lockpicking DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 6, fail: 7, failDmg: 5, passMsg: "Inside gleams a pouch of salvaged Oakhaven guild silver and a healing tonic (+40 GP)!", failMsg: "A copper needle pricks your thumb (-5 HP) before the heavy vault door groans open!" }, onPass: { gold: 40, xp: 20 } },
          { t: "Touch Flame to the violet ash-pan with Firebolt to disrupt the shrine's summoning circle!", badge: "Firebolt", reqSpell: "Firebolt", to: 7, onChoose: { cw: "COIN_WARDED", xp: 25, msg: "Violet salt pops like firecrackers, cracking the inner vault's greed-wards!" } },
          { t: "Draw steel and stride cleanly through the circular vault gate!", to: 7 }
        ]
      },
      6: {
        zone: "Strongbox Alcove",
        title: "Merchant's Reserve",
        text: "Wrapped in stamped Oakhaven oilcloth inside the salvaged box sit silver guild bars and an untouched herbal draught (+8 HP, +4 MP).",
        onEnter: { healHp: 8, restoreMp: 4, items: ["alchemical_oil"] },
        choices: [
          { t: "Step through the circular gate into Mammon's Basement Vault!", to: 7 }
        ]
      },
      7: {
        zone: "Mammon's Basement Vault",
        title: "The Valkruung & Greed Swarm",
        text: [
          "Stacked bars of tarnished bullion frame a sunken mosaic of a grasping golden hand. Hissing from atop a gilded pedestal, a sinewy, pale-skinned **Valkruung** brandishes a blazing **Master Coin** between crooked talons—commanding a hurricane of razor-edged sovereigns!",
          "\"Mine by right of ledger and blood!\" the creature rasps, hurling a shimmering arc of cursed coinage across the stone!"
        ],
        enemy: { name: "Valkruung & Greed Swarm", desc: "Lurking planar scavenger commanding a hurricane of biting gold coins.", hp: 30, ac: 12, atk: 5, dmg: 5, isBoss: true, abilities: ["poison_spit", "summon_minion"], xp: 85, gold: 70, items: ["bq_kolchak_master_coin"], weakCw: ["VAULT_SHORTCUT", "LEDGER_DECODED", "COIN_WARDED"] },
        choices: [
          { t: "Snatch the glowing Master Coin off the pedestal and snuff its greed-rune!", to: 8 }
        ]
      },
      8: {
        zone: "Mammon's Basement Vault",
        title: "Silencing the Master Coin",
        text: "The moment your fingers clamp over the warm gold disc, every swirling coin drops like rain across the flagstones with a deafening metallic clatter. Beneath the cracked pedestal lies Maxim Kolchak's final bronze cipher-key and stacked merchant chests waiting to be cataloged.",
        choices: [
          { t: "Catalog the recovered bullion seals carefully by merchant stamp before carrying them upstairs.", badge: "Arcana / Persuasion DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 9, fail: 9, passMsg: "Clerk Mina's grateful guildmasters add a generous finder's purse (+35 GP)!", failMsg: "Halrik's watchmen haul the heavy sacks up to the sunlit cobbles." }, onPass: { gold: 35, xp: 20 } },
          { t: "Pocket the Master Coin safely and haul the recovered coffers back into Oakhaven Market.", to: 9 }
        ]
      },
      9: {
        zone: "Oakhaven Market",
        title: "Safe Strongboxes & Honest Coin",
        text: "Out in crisp morning air beside the market fountain, Watchman Halrik and Clerk Mina tally every returned purse to roaring cheers from bakers, smiths, and apothecaries alike. With Kolchak's Master Coin safely neutralized in your pack, the guild wardens weld the counting house cellar shut with fresh cold-iron bars.",
        choices: [
          { t: "Raise a tankard with Halrik at the Rusty Flagon and record your triumph.", to: 10 }
        ]
      },
      10: {
        zone: "Oakhaven Market • Epilogue",
        title: "Breaker of the Greed Swarm",
        text: "By dusk, Oakhaven's strongboxes rest secure behind blessed iron locks, and Kolchak's tarnished ledger serves only as proof of a dark cult broken. Whenever you turn the purified Master Coin between your knuckles, luck seems to tilt your way.",
        ending: { type: "true", title: "Master of Kolchak's Vault", xp: 130, gold: 125, trophy: "Mammon's Tarnished Ledger" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. THE FORSAKEN FORT (10 PAGES • LV 3)
  // ==========================================================
  bk_b9_tob2_2_forsaken_fort: {
    id: "bk_b9_tob2_2_forsaken_fort",
    title: "The Forsaken Fort",
    subtitle: "Plague Garrison & The Cunning Crocotta",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Plague-Stricken Village Healer (Oakhaven Outskirts)",
    summary: "Investigate the grassland border fort wiped out by a virulent pestilence swarm, outsmart the burrowing tunnels of its new hyena pack, and slay the voice-mimicking Crocotta commanding them!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Grassland Palisade",
        title: "Burrowed Under the Wall",
        safeRetreat: true,
        text: "Barred timber gates guard a hushed, plague-emptied border fort beneath a flat gray sky—yet fresh mounds of red clay mark wide tunnels burrowed right beneath the collapsed barracks wall! Suddenly, a trembling human voice calls out from the courtyard: 'Please... anyone at the gate... I'm hurt by the well!'",
        choices: [
          { t: "Listen closely to the hollow cadence of the cry—could it be a predator's mimicry?", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 4, passMsg: "Trap spotted! No wounded soldier breathes that evenly—you scale the intact gatehouse instead!", failMsg: "Rushing through the breach, you stumble straight into a waiting hyena ambush!" }, onPass: { cw: "MIMIC_SPOTTED", xp: 20 } },
          { t: "Inspect the fresh dirt burrows and skirt around toward the collapsed barracks.", badge: "Survival DC 11", check: { stat: "spirit", skill: "Survival", dc: 11, pass: 3, fail: 4, passMsg: "You read the claw-prints cleanly and slip into the quiet barracks wing!", failMsg: "The soft earth collapses under your boot, alerting the pack inside the yard!" } },
          { t: "Vault straight over the timber palisade into the fort courtyard!", to: 4 }
        ]
      },
      2: {
        zone: "Intact Gatehouse",
        title: "Voice in the Shadows",
        text: "From the weathered timber parapet you peer down across the courtyard—and chill at what you see. Crouched behind the stone well, a gaunt, bone-crushing Crocotta opens its spotted jaws and repeats the dead sentry's plea word for word! Beside the parapet embrasure you salvage a watchman's flask of oil and iron spikes.",
        onEnter: { items: ["alchemical_oil", "iron_ore"] },
        choices: [
          { t: "Slip down the interior ladder into the collapsed barracks first.", to: 3 },
          { t: "Drop into the courtyard with the element of surprise!", to: 4 }
        ]
      },
      3: {
        zone: "Collapsed Barracks",
        title: "The Surgeon's Cabinet",
        text: "Splintered bunks and tarnished brass lanterns litter the shadowed barracks. Against the intact stone chimney stands the garrison surgeon's locked medicine cabinet, though a lazy cloud of black plague-flies drones around the rusted clasp.",
        choices: [
          { t: "Carefully unlatch the cabinet and retrieve the juniper plague-salve.", badge: "Lockpicking / Agility DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 5, fail: 4, failDmg: 4, passMsg: "Click! You snag the clean salve and herbal antidote before the flies scatter!", failMsg: "Biting plague-flies swarm your knuckles (-4 HP), driving you out into the courtyard!" }, onPass: { cw: "PLAGUE_WARDED", xp: 20 } },
          { t: "Leave the buzzing cabinet alone and step out into the courtyard.", to: 4 }
        ]
      },
      4: {
        zone: "Forsaken Courtyard",
        title: "Burrowing Pack",
        text: "Dirt erupts around the central well as mangy, red-eyed hyenas burst from their concealed tunnels, cackling wildly to herd you away from the armory doors!",
        enemy: { name: "Burrowing Hyena Pack", desc: "Clever pack-hunters striking from dug-out courtyard tunnels.", hp: 24, ac: 12, atk: 5, dmg: 5, xp: 55, gold: 25, items: ["bone_dust"], flee: 1, weakCw: ["MIMIC_SPOTTED"] },
        choices: [
          { t: "Descend the cellar steps to burn out the buzzing pestilence-swarm nest first.", to: 6 },
          { t: "Advance straight into the Command Yard where the Crocotta Alpha waits!", to: 7 }
        ]
      },
      5: {
        zone: "Collapsed Barracks",
        title: "Juniper Plague-Salve",
        text: "Uncorking the sharp-scented juniper vinegar, you dab the clean salve across your collar and wrists (+8 HP) and tuck away a fresh antidote and glowcap spores.",
        onEnter: { healHp: 8, items: ["antidote", "glowcap_spores"] },
        choices: [
          { t: "Step out into the forsaken courtyard!", to: 4 }
        ]
      },
      6: {
        zone: "Mess Hall Cellar",
        title: "The Pestilence Nest",
        text: "A humming black hive of virulent plague-flies coats the damp cellar beams beneath the mess hall—the very swarm that broke the garrison. A dry barrel of lamp-oil sits within arm's reach.",
        choices: [
          { t: "Splash lamp-oil across the hive and put it cleanly to the torch!", badge: "Survival / Agility DC 11", check: { stat: "agility", skill: "Survival", dc: 11, pass: 7, fail: 7, failDmg: 5, passMsg: "Whoosh! The pestilence hive turns to harmless ash in seconds!", failMsg: "Stinging flies blister your cheek (-5 HP) before the flames finish the nest!" }, onPass: { cw: "HIVE_BURNED", xp: 25, items: ["alchemical_oil"] } },
          { t: "Back away from the swarm and head up into the Command Yard.", to: 7 }
        ]
      },
      7: {
        zone: "Command Yard",
        title: "The Crocotta's Cackle",
        text: "Emerging from the shadowed armory porch, the massive Crocotta Alpha bares jaws thick enough to snap iron spears. 'Drop your blade, soldier—that's an order!' it barks in the dead captain's voice before lunging across the cobbles!",
        enemy: { name: "Crocotta Alpha", desc: "Cunning voice-mimicking predator commanding the forsaken fort.", hp: 36, ac: 13, atk: 6, dmg: 6, xp: 105, gold: 55, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 4, weakCw: ["MIMIC_SPOTTED", "PLAGUE_WARDED", "HIVE_BURNED"] },
        choices: [
          { t: "Inspect the purified garrison supply locker and Captain's vault!", badge: "Codeword: Hive Burned", reqCw: "HIVE_BURNED", to: 9 },
          { t: "Unlock the sealed Captain's Office to recover the pay-chest and medicines.", to: 8 }
        ]
      },
      8: {
        zone: "Garrison Armory",
        title: "Salvaged Pay-Chest",
        text: "Inside the sealed captain's office rests the fort's untouched pay-chest (55 GP), iron ingots, and crates of clean apothecary salves desperately needed by the nearby village!",
        onEnter: { gold: 55, healHp: 8, items: ["iron_ore"], msg: "Recovered 55 GP and clean apothecary salves (+8 HP)!" },
        choices: [
          { t: "Deliver the medicines back to the village healer and report to Oakhaven.", to: 10 }
        ]
      },
      9: {
        zone: "Garrison Armory",
        title: "Purified Garrison Vault",
        text: "With the pestilence swarm burned cleanly to ash, you unseal both the Captain's pay-chest and the intact iron quartermaster's locker—recovering 80 GP, clean salves (+10 HP), and pristine forge supplies!",
        onEnter: { gold: 80, healHp: 10, xp: 30, items: ["iron_ore", "alchemical_oil"], msg: "Purified the garrison and salvaged 80 GP & clean supplies (+10 HP)!" },
        choices: [
          { t: "Deliver the medicines back to the village healer and report to Oakhaven.", to: 10 }
        ]
      },
      10: {
        zone: "Grassland Village • Epilogue",
        title: "Cleanser of the Forsaken Fort",
        text: "The village healer weeps with relief as you unload the sealed medicine crates, halting the frontier pestilence before another soul is lost. By dawn, Oakhaven militia scouts ride out to reclaim the fort, and the crocotta's deceptive howls are silenced forever.",
        ending: { type: "true", title: "Reclaimer of the Forsaken Fort", xp: 145, gold: 135, trophy: "Crocotta Fang Collar" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. THE TWISTED WREATH (10 PAGES • LV 4)
  // Tome of Beasts 2 Lairs #3
  // ==========================================================
  bk_b9_tob2_3_twisted_wreath: {
    id: "bk_b9_tob2_3_twisted_wreath",
    title: "The Twisted Wreath",
    subtitle: "Corrupted Druidic Obelisk & Vine Golem",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Elder Pilgrim Rowena (Oakhaven Outskirts)",
    summary: "Enter the thorny forest maze of the Twisted Wreath where a reckless summoning ritual killed gentle dryad Ilkarayda, corrupted the grove with necrotic blight, and drove her bonded Vine Golem into a murderous rage!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Outskirts Hedge-Arch",
        title: "Thorns of Blackened Sap",
        safeRetreat: true,
        text: [
          "Twenty-foot walls of interlocking blackthorn arch over an ancient green stone boundary marker, weeping sour purple sap across trampled white wildflowers. Huddled beside a mossy milestone, Elder Pilgrim Rowena wraps a linen tourniquet around her apprentice Corin's thorn-slashed forearm.",
          "\"Three clerics came chanting a planar pact before dawn—they meant to bind fey guardians and tore Ilkarayda's heartwood dryad spirit straight out of her oak!\" Rowena pleads, handing you a sprig of silver willow. \"Now her faithful Vine Golem smashes anyone who enters, and the maze itself turns inward!\""
        ],
        choices: [
          { t: "Read the broken white blossom trail to map the living briar-maze safely.", badge: "Survival DC 12", check: { stat: "spirit", skill: "Survival", dc: 12, pass: 2, fail: 3, passMsg: "Following sunlit pollen grains, you spot a dry hollow-root tunnel skirting the outer briar ambush!", failMsg: "Thickening brambles close behind your boots as angry violet eyes flare in the hedge!" }, onPass: { cw: "BRIAR_PATH", xp: 25 } },
          { t: "Gather silver-willow sap and crushed sweetleaf to brew a necrotic counter-salve.", badge: "Herbalism DC 12", check: { stat: "spirit", skill: "Herbalism", dc: 12, pass: 3, fail: 4, passMsg: "The cool green poultice wards your skin against cursed thorns and restores Corin's flask!", failMsg: "Blighted thorns prick your wrist before you retreat deeper down the hedge-lane!" }, onPass: { cw: "SAP_BALM", xp: 25 } },
          { t: "Hack straight through the outer bramble curtain with drawn steel!", to: 4 }
        ]
      },
      2: {
        zone: "Hollow-Root Byway",
        title: "Whispers in Ilkarayda's Bark",
        text: [
          "Crouching beneath silvered willow roots untouched by the blight, you discover one of the runaway clerics' dropped satchels tangled beside an amber lantern. Inside lies a silvered pruning knife and a torn prayer-sheet bearing the dryad Ilkarayda's true woodland refrain.",
          "\"Speak her grove-name softly when the giant strikes,\" Corin's scribbled margin reads. \"Its heartwood still remembers kindness beneath the curse.\""
        ],
        onEnter: { cw: "DRYAD_MEMORY", items: ["glowcap_spores"], msg: "Learned Ilkarayda's true woodland refrain & salvaged Glowcap Spores!" },
        choices: [
          { t: "Stealth quietly around the briar hedge toward the Inner Lantern Clearing.", to: 3 },
          { t: "Follow the purple rune-glow straight toward the Corrupted Briar-Fey thicket!", to: 4 }
        ]
      },
      3: {
        zone: "Inner Lantern Clearing",
        title: "The Abandoned Summoner's Chalk",
        text: "Beside a toppled stone sundial, jagged chalk triangles glow with lingering necrotic frost around three cracked alabaster bowls. Twisted giggling drifts from the briar-walls just beyond the clearing.",
        choices: [
          { t: "Slip along the sunken creek-bed to bypass the snarling briar-fey sentinels.", badge: "Stealth DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 5, fail: 4, passMsg: "Wading silently beneath overhanging ferns, you emerge untouched beside the Weeping Willow Ring!", failMsg: "Dry brambles snap underfoot—corrupted fey ambush you from the thorny archway!" }, onPass: { cw: "BRIAR_PATH", xp: 30 } },
          { t: "Gather clean spring water from the sundial basin before facing the briar-fey!", to: 4, onChoose: { healHp: 8, msg: "Cool spring water rinses the blight off your brow (+8 HP)." } }
        ]
      },
      4: {
        zone: "Thorny Maze",
        title: "Corrupted Briar-Fey",
        text: "Shrill laughter echoes through the knotted black hedges as warped quicklings and violet-eyed briar-beasts drop from the canopy with sap-stained claws!",
        enemy: { name: "Corrupted Briar-Fey", desc: "Once-gentle woodland creatures warped by the failed ritual.", hp: 38, ac: 13, atk: 6, dmg: 6, xp: 100, gold: 45, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["BRIAR_PATH"] },
        choices: [
          { t: "Bind your thorn-cuts and press onward to the Weeping Willow Ring.", to: 5, onChoose: { healHp: 6, msg: "Silver willow salve cools the thorn-stings (+6 HP)." } },
          { t: "Follow the pulsing purple light straight toward the Weeping Willow Ring.", to: 5 }
        ]
      },
      5: {
        zone: "Weeping Willow Ring",
        title: "Chalk Sigils & Tangled Roots",
        text: "Just outside the central obelisk clearing, dark chalk sigils snake up three ancient cypress trunks, feeding violet necromancy straight down the taproots into the center of the grove. Beside the mossy ring glints a forgotten pilgrim's offering coffer wrapped in clean linen.",
        choices: [
          { t: "Erase the corrupting chalk runes and reverse the ritual polarity cleanly!", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 6, fail: 7, passMsg: "Violet sparks pop cleanly into emerald dew—stripping the Vine Golem of its necrotic armor!", failMsg: "The chalk resists, flaring sharp ash across your palms as the obelisk shakes ahead!" }, onPass: { cw: "SIGILS_BROKEN", xp: 30 } },
          { t: "Heft a fallen granite milestone straight onto the main root-focus stone to shatter it!", badge: "Athletics DC 12", check: { stat: "might", skill: "Athletics", dc: 12, pass: 6, fail: 7, passMsg: "CRACK! The cleft focus stone spills harmless silver dust across the moss!", failMsg: "The thick ironwood root turns your boot aside as heavy footsteps crash ahead!" }, onPass: { cw: "SIGILS_BROKEN", xp: 25 } },
          { t: "Uncork Rowena's Willow Salve, draw your weapon, and stride to the Druidic Obelisk!", to: 7, onChoose: { cw: "SAP_BALM", msg: "Cool herbal salve wards your pulse against the grove's necrotic chill!" } }
        ]
      },
      6: {
        zone: "Pilgrim's Caché",
        title: "Springwater & Golden Mead",
        text: "Behind the shattered focus stone you uncover the pilgrims' untouched cedar box holding a clear dawn-flask (+10 HP, +4 MP) and silver coin offerings (+45 GP).",
        onEnter: { healHp: 10, restoreMp: 4, gold: 45, msg: "Claimed dawn-flask (+10 HP, +4 MP) and +45 GP pilgrim offering!" },
        choices: [
          { t: "Step out before the Druidic Obelisk and face Ilkarayda's grieving guardian!", to: 7 }
        ]
      },
      7: {
        zone: "The Druidic Obelisk",
        title: "Ilkarayda's Grieving Vine Golem",
        text: [
          "At the heart of the circular glade stands dryad Ilkarayda's blackened oak beside a towering rune-carved obelisk. Rising twelve feet tall out of coiled ironwood limbs, the **Enraged Vine Golem** drags thick barbed tendrils weeping violet grief across the flagstones!",
          "With a hollow roar like snapping timber, the colossal construct raises both thorny fists to crush every intruder in its mistress's grove!"
        ],
        enemy: { name: "Enraged Vine Golem", desc: "Massive thorny construct maddened by its dryad's death.", hp: 52, ac: 14, atk: 7, dmg: 8, isBoss: true, abilities: ["seismic_slam", "shield_wall"], resist: ["poison"], vuln: ["fire"], xp: 165, gold: 95, items: ["bq_ilkarayda_vine_band"], weakCw: ["BRIAR_PATH", "SAP_BALM", "SIGILS_BROKEN", "DRYAD_MEMORY"] },
        choices: [
          { t: "Kneel beside the cracked obelisk and mend its mossy heart-glyphs.", to: 8 }
        ]
      },
      8: {
        zone: "Cleansed Obelisk",
        title: "A New Golden Sprout",
        text: "Once the tormented golem sinks quietly back into tangled moss, the last violet sparks unravel from the druidic obelisk. Warm golden light sweeps across Ilkarayda's withered oak—and right through its split heartwood unfurls a luminous golden sapling, ringing the hedges in snowy white blossoms.",
        choices: [
          { t: "Guide Ilkarayda's blossoming vine ring carefully from the glowing root-hollow and cleanse the soil.", badge: "Arcana / Spirit DC 12", check: { stat: "spirit", skill: "Arcana", dc: 12, pass: 9, fail: 9, passMsg: "Emerald mist swirls around your wrist as the obelisk seals in pure spring dew (+3 MP)!", failMsg: "The pure white blossoms gently close around the obelisk as you turn toward the edge." }, onPass: { restoreMp: 3, xp: 20 } },
          { t: "Return through the blooming hedge-arch to bring word to Rowena and Corin.", to: 9 }
        ]
      },
      9: {
        zone: "Forest Edge",
        title: "Pilgrims' Blessing",
        text: "Elder Rowena and young Corin stare in awe as sweet apple-blossom wind sweeps cleanly out of the once-blighted maze. While Rowena binds your cuts with consecrated honey-salve (+14 HP), the thankful pilgrims gather silver offerings and fragrant herbs for your pack.",
        onEnter: { healHp: 14, items: ["alchemical_oil"], msg: "Rowena's consecrated salve restores +14 HP and adds Alchemical Oil!" },
        choices: [
          { t: "Carry Ilkarayda's living band back toward Oakhaven.", to: 10 }
        ]
      },
      10: {
        zone: "Twisted Wreath • Epilogue",
        title: "Healer of the Twisted Wreath",
        text: "By next market day, white flowers crown every arch of the Twisted Wreath, and songbirds nest once more above Ilkarayda's golden sapling. The sacred obelisk stands pure, and Ilkarayda's band still carries the warm scent of spring rain.",
        ending: { type: "true", title: "Purifier of the Twisted Wreath", xp: 195, gold: 175, trophy: "Runed Oak Acorn" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. SHRINE OF THE HUNGRY DEAD (10 PAGES • LV 5)
  // Tome of Beasts 2 Lairs #4
  // ==========================================================
  bk_b9_tob2_4_hungry_dead: {
    id: "bk_b9_tob2_4_hungry_dead",
    title: "Shrine of the Hungry Dead",
    subtitle: "Sea-Cliff Islands & Deathweaver Nafresi",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Skipper Orin (Oakhaven Docks)",
    summary: "Boat across churning surf to twin rocky sea-islands holding a forgotten sea-god's temple—rescue shipwrecked navigator Maren, cleanse the salt-webbed chasm, and break spider-bodied deathweaver Nafresi's pact with ghouls of the Unsated God!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Rocky Sea-Islands",
        title: "Temple in the Surf",
        safeRetreat: true,
        text: [
          "White surf booms against basalt needles where Skipper Orin holds his longboat steady below a salt-crusted stair. \"That's where Maren's coastal trader piled up three nights back,\" Orin growls, pointing his boathook toward torn silver silk fluttering from cracked sea-temple columns.",
          "Through sea-mist rising off the lower plaza float hoarse, rhythmic chants—answered by dry, clicking laughter high in the ceiling shadows above the second isle."
        ],
        choices: [
          { t: "Scout the barnacled surge-ledges along the eastern cliff for a dry flank approach.", badge: "Perception DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 2, fail: 3, passMsg: "Behind a fallen sea-pillar you spot carved prayer steps winding right above the surf-line!", failMsg: "Slick kelp-slime buckles beneath your boots as freezing spray spills down the steps!" }, onPass: { cw: "SURF_PATH", xp: 30 } },
          { t: "Read the tidal wrack and drifted bone-fetishes to pinpoint the ghoul lookouts.", badge: "Survival DC 12", check: { stat: "spirit", skill: "Survival", dc: 12, pass: 2, fail: 4, passMsg: "You chart low-water handholds around an unguarded landing cove clear of their sentry!", failMsg: "A loose gull-scree tumbles down the cliff, echoing straight into the outer shrine!" }, onPass: { cw: "SURF_PATH", xp: 25 } },
          { t: "Vault onto the slick stone pier and march straight up into the Temple in the Surf.", to: 4 }
        ]
      },
      2: {
        zone: "Salt-Crusted Sea-Steps",
        title: "Consecrated Surf-Lamp Oil",
        text: [
          "Wedged in an alcove above the breaking swell sits the wreckage of an old dawn-chapel dory, still carrying copper storm-lanterns filled with thick sea-salt and clove oil.",
          "Frayed strands of silver necrotic silk droop across the steps nearby; when an ember sparks near a strand, the cold silk shrivels instantly in blue flame."
        ],
        choices: [
          { t: "Distill a quick salt-fire anointing glaze over your weapon and flask-wicks.", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 3, fail: 3, passMsg: "Salt-oil flares hot white along your blade—Nafresi's necrotic silk will burn like tinder!", failMsg: "Salt dampness spoils half the flask before it catches cleanly." }, onPass: { cw: "SALT_FLAME", xp: 30 } },
          { t: "Bind oil-soaked sailcloth and crushed sea-clove around a throwing flask.", badge: "Herbalism DC 12", check: { stat: "spirit", skill: "Herbalism", dc: 12, pass: 3, fail: 4, passMsg: "Packed into a tight sea-salt bomb, the oil will blister spider-undead chitin cleanly!", failMsg: "Briny wind snuffs the striker spark, sending a sharp tang of clove toward the shrine!" }, onPass: { cw: "SALT_FLAME", xp: 30 } },
          { t: "Pocket a spare brass lantern and slip quietly toward the Shattered Colonnade.", to: 3 }
        ]
      },
      3: {
        zone: "Shattered Colonnade",
        title: "Webs Over the Surf",
        text: "Cracked marble pillars rim a salt-sprayed courtyard where chanting ghouls circle an overturned bronze tide-bell. Heavy silver silk spans the narrow stone arch connecting the twin sea-stacks ahead.",
        choices: [
          { t: "Ghost behind the barnacle-crusted columns under surf-thunder to reach the Bridge!", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 5, fail: 4, passMsg: "Moving cleanly between breakers, you slip behind the ghouls unseen to the Chasm Bridge!", failMsg: "Your scabbard scrapes dry coral—the Priest of the Unsated God whips around with a hiss!" }, onPass: { cw: "GHOULS_FLANKED", xp: 30 } },
          { t: "Topple the cracked bronze tide-bell onto the wet pavers to scatter the congregation!", to: 4, onChoose: { cw: "GHOULS_FLANKED", msg: "BOOM! Deafening bronze resonance bowls across the plaza, staggering the ghouls!" } }
        ]
      },
      4: {
        zone: "Temple in the Surf",
        title: "Congregation of the Unsated God",
        text: [
          "Snapping yellow teeth and salt-pale claws lunge out from behind broken pews as hunched sea-ghouls and a skull-crowned Priest of the Unsated God surge forward!",
          "\"The Webbed Queen claims the flesh, and we feast on the marrow!\" the gaunt priest rasps, raising a barnacled thigh-bone mace."
        ],
        enemy: { name: "Ghouls of the Unsated God", desc: "Ravenous sea-shrine ghouls and their profane priest.", hp: 46, ac: 14, atk: 7, dmg: 7, undead: true, abilities: ["poison_spit", "cleave"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 135, gold: 65, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["SURF_PATH", "GHOULS_FLANKED"] },
        choices: [
          { t: "Wash the salt-rot from your gauntlets and cross onto the Webbed Chasm Bridge.", to: 5, onChoose: { healHp: 8, msg: "Clean spray and Orin's spiced flask steady your breath (+8 HP)." } },
          { t: "Step swiftly onto the Webbed Chasm Bridge toward the second sea-stack.", to: 5 }
        ]
      },
      5: {
        zone: "Webbed Chasm Bridge",
        title: "Navigator Maren & Anchor Strands",
        text: [
          "Suspended above frothing whirlpools, silver silk cables anchor the far temple vault where spider-bodied Deathweaver Nafresi nests. Halfway across the span, injured navigator Maren struggles beside a padlocked captain's chest.",
          "\"Cut these cold strands with steel or flame before she drops from the vault!\" Maren pleads softly."
        ],
        choices: [
          { t: "Cut Maren free and spring the captain's barnacled brass chest lock.", badge: "Lockpicking DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 6, fail: 7, failDmg: 7, passMsg: "Click! Inside gleam gold doubloons and Maren's dry healing kit (+65 GP)!", failMsg: "A poisoned silk needle snaps across your knuckles (-7 HP) just as the vault shadows stir!" }, onPass: { gold: 65, xp: 30 } },
          { t: "Burn away Nafresi's ceiling anchor-cables with Firebolt!", badge: "Firebolt", reqSpell: "Firebolt", to: 7, onChoose: { cw: "WEBS_BURNED", xp: 30, msg: "Silver silk screams ablaze, tearing Nafresi's ambush perch off the vault ceiling!" } },
          { t: "Channel Turn Undead across the silk bridge to shatter her necrotic tether!", badge: "Turn Undead", reqAbility: "Turn Undead", to: 7, onChoose: { cw: "WEBS_BURNED", xp: 30, msg: "Radiant dawn-fire severs the silver strands—the deathweaver hisses in pain!" } },
          { t: "Tuck Maren behind the stone parapet and advance into the Webbed Sea-Sanctuary!", to: 7 }
        ]
      },
      6: {
        zone: "Tidal Reliquary Cove",
        title: "Maren's Salvaged Locker",
        text: "Inside a dry sanctuary niche behind the bridgehead, Maren wraps linen bandages around your scrapes and presses consecrated sea-salt crystals into your hand (+14 HP, +6 MP).",
        onEnter: { healHp: 14, restoreMp: 6, items: ["sea_salt"] },
        choices: [
          { t: "Cross the cleared span into the Webbed Sea-Sanctuary!", to: 7 }
        ]
      },
      7: {
        zone: "Webbed Sea-Sanctuary",
        title: "Nafresi the Deathweaver",
        text: [
          "Unfolding eight obsidian-tipped spider legs beneath a gaunt elven torso draped in drowned funeral silk, Deathweaver Nafresi glides down a shimmering silver web over a sunken salt-altar!",
          "\"My new flock feeds me well, land-walker—now spin quiet while the tide claims your breath!\""
        ],
        enemy: { name: "Nafresi, Undead Deathweaver", desc: "Cunning necrotic arachnid-horror ruling the sea-cliff ruins.", hp: 56, ac: 15, atk: 8, dmg: 8, undead: true, isBoss: true, abilities: ["poison_spit", "soul_drain", "summon_minion"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 185, gold: 125, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["SALT_FLAME", "WEBS_BURNED", "SURF_PATH"] },
        choices: [
          { t: "Burn away the last necrotic webs, free the remaining sailors, and seize the sea-idol!", to: 8 }
        ]
      },
      8: {
        zone: "Coastal Cove",
        title: "Safe Passage Restored",
        text: [
          "Black smoke curls harmlessly off the sea-stack as Skipper Orin helps Maren and three rescued sailors climb down to the bobbing longboat.",
          "\"Not a strand left unbroken,\" Orin grins, lifting the silver-webbed sea idol you wrested from the altar. \"Half the fishing fleet's been scared out of these channels for months!\""
        ],
        choices: [
          { t: "Row through the clearing surf back toward Oakhaven Docks.", to: 9 }
        ]
      },
      9: {
        zone: "Oakhaven Docks & Rusty Flagon",
        title: "Salt & Victory",
        text: "Word travels swiftly along the harbor piers; grateful merchant captains and Maren's relieved crew crowd the Rusty Flagon with salted tankards and heavy coin purses.",
        choices: [
          { t: "Claim the coastal bounty and log the coast clear.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Bane of the Hungry Dead",
        text: "Seabirds wheel once more over sunlit basalt columns—both Nafresi and the Unsated God's grisly shrine swept clean from the coast.",
        ending: { type: "true", title: "Slayer of Deathweaver Nafresi", xp: 220, gold: 210, trophy: "Silver-Webbed Sea Idol" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. TRAGEDY AT THYRDUN OUTPOST (10 PAGES • LV 6)
  // Tome of Beasts 2 Lairs #5
  // ==========================================================
  bk_b9_tob2_5_thyrdun: {
    id: "bk_b9_tob2_5_thyrdun",
    title: "Tragedy at Thyrdun Outpost",
    subtitle: "Flooded Dwarven Mine & The Overshadow",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Councillor Dain Stonebrow (Oakhaven Forge)",
    summary: "Descend into the newly reopened dwarven colony of Thyrdun—rescue trapped surveyor Ulrik, uncover the lost miners' clan names, and lay to rest a terrifying Overshadow of hopeless, drowned souls birthed by a twenty-year-old dam flood!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Thyrdun Minehead",
        title: "Silent Pumps",
        safeRetreat: true,
        text: [
          "Iron steam-pumps chug steadily beside Thyrdun's freshly mortared tailings dam, yet no miner answers Councillor Dain Stonebrow's lantern signal. Cold river-fog creeps up the adit tasting of rust and river-silt.",
          "\"Twenty winters ago the upper dam burst and swallowed sixty kin in the dark,\" Stonebrow whispers heavily. \"When our reopening crew broke the old seal, phantom coughs and freezing despair drove half of them mad!\""
        ],
        choices: [
          { t: "Inspect the mud-choked pump catwalk and drainage sluices for a dry inspection gallery.", badge: "Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 2, fail: 3, passMsg: "You spot a high maintenance hatch behind the brass governor—leading dry above the flooded track!", failMsg: "Slick slate pitches your heel against rusted iron, ringing loudly down the shaft!" }, onPass: { cw: "DAM_BYPASS", xp: 35 } },
          { t: "Follow Surveyor Ulrik's chalk tally marks along the damp slate timbering.", badge: "Survival DC 13", check: { stat: "spirit", skill: "Survival", dc: 13, pass: 2, fail: 4, passMsg: "Chalk arrows lead cleanly up into the abandoned Pump-House Gallery!", failMsg: "The smeared chalk fades above a sudden drop-off straight into the phantom mist!" }, onPass: { cw: "DAM_BYPASS", xp: 30 } },
          { t: "Drop straight down the rusted iron ladder into the flooded timber shaft.", to: 4 }
        ]
      },
      2: {
        zone: "Pump-House Gallery",
        title: "Foreman Kaelen's Clan Ledger",
        text: [
          "Dry coal-dust blankets brass gauges inside an overlook cabin above the main shaft. Spread open beside a cold forge-brazier rests Foreman Kaelen's oil-soaked ledger listing every miner lost twenty winters ago—each name followed by a dwarven prayer for safe return.",
          "\"An Overshadow feeds on forgotten panic,\" Stonebrow wrote on the flyleaf. \"Speak their true names and kin-honors aloud before it swallows your light.\""
        ],
        choices: [
          { t: "Commit Kaelen's funeral litany and true clan names cleanly to memory.", badge: "Arcana DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 3, fail: 3, passMsg: "The sorrowful magic anchoring the Overshadow loosens the instant its victims are remembered!", failMsg: "Water stains blur two surnames, though half the roll stays clear." }, onPass: { cw: "CLAN_NAMES", xp: 35 } },
          { t: "Copy the twenty lost clan crests onto an iron prayer-plate for the spirits ahead.", badge: "Persuasion / Honor DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 3, fail: 4, passMsg: "Heavy cold around your shoulders eases into solemn stillness—the dead recognize kin-honor!", failMsg: "A cracked gear-spring snaps in the console, drawing phantom wails from below!" }, onPass: { cw: "CLAN_NAMES", xp: 35 } },
          { t: "Carry a lit oil-brazier quietly down toward the Flooded Ore-Cut.", to: 3 }
        ]
      },
      3: {
        zone: "Flooded Ore-Cut",
        title: "Timber Walk Above the Flood",
        text: "Knee-deep icy water mirrors bobbing blue corpse-lights far along the lower ore rails. Overhead, narrow oak scaffold planks run right past rusted lamp-hooks.",
        choices: [
          { t: "Cross softly across the upper oak scaffolding to flank the drowned shade-watch!", badge: "Stealth DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 5, fail: 4, passMsg: "Padding silently across the beams, you bypass the lower phantom patrol to the Bulkhead!", failMsg: "Dry oak groans beneath your boot—pale drowned faces snap upward through the water!" }, onPass: { cw: "SHADES_FLANKED", xp: 30 } },
          { t: "Ignite the hanging dwarven ward-oil lamps to cut the cold dark before engaging!", to: 4, onChoose: { cw: "SHADES_FLANKED", msg: "Amber coal-oil flares cleanly across the water, forcing the shades to recoil!" } }
        ]
      },
      4: {
        zone: "Lower Timber Shaft",
        title: "Drowned Thyrdun Shades",
        text: [
          "Waterlogged wool cloaks and pale hands rise silently through freezing black water as half a dozen Drowned Thyrdun Shades drift forward, gasping phantom pleas for air!",
          "\"Hold the timbers—don't let the sluice give way!\" their hollow chorus sobs as freezing claws reach out to drag you under."
        ],
        enemy: { name: "Drowned Thyrdun Shades", desc: "Restless spirits of colonists lost in the dam collapse.", hp: 50, ac: 14, atk: 7, dmg: 8, undead: true, abilities: ["soul_drain", "cleave"], resist: ["cold", "necrotic"], vuln: ["radiant", "fire"], xp: 145, gold: 65, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["DAM_BYPASS", "SHADES_FLANKED"] },
        choices: [
          { t: "Catch your breath beside the warm steam-pipe and advance to the Tailings Bulkhead.", to: 5, onChoose: { healHp: 9, msg: "Dry steam from the pressure pipe thaws numbed fingers (+9 HP)." } },
          { t: "Push past the iron rail-switches into the Tailings Bulkhead.", to: 5 }
        ]
      },
      5: {
        zone: "Tailings Bulkhead",
        title: "Surveyor Ulrik & Sealed Strongbox",
        text: [
          "Huddled atop an iron valve-wheel beside a double stone seal sits bruised Surveyor Ulrik, gripping a cracked mining lantern with white knuckles.",
          "\"It's right beyond the seam—every nightmare of the flood rolled into one swallowing shadow!\" Ulrik gasps, nodding toward an old paymaster's strongbox chained near his bench."
        ],
        choices: [
          { t: "Spring the paymaster's frozen lockbox so Ulrik can hand over the dwarven emergency cache.", badge: "Lockpicking DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 6, fail: 7, failDmg: 8, passMsg: "Safe! Inside rest clan silver and a warming dwarf-stout tonic (+80 GP)!", failMsg: "Frozen iron snaps against your wrist (-8 HP) just as the inner bulkhead groans open!" }, onPass: { gold: 80, xp: 30 } },
          { t: "Invoke Turn Undead against the weeping dark surging through the bulkhead cracks!", badge: "Turn Undead", reqAbility: "Turn Undead", to: 7, onChoose: { cw: "DREAD_DISPELLED", xp: 35, msg: "Dawn-radiance pours through the seams, tearing back the Overshadow's grip!" } },
          { t: "Sweep Firebolt across the slick coal-gas clinging to the archway ceiling!", badge: "Firebolt", reqSpell: "Firebolt", to: 7, onChoose: { cw: "DREAD_DISPELLED", xp: 35, msg: "Clean flame burns out the clinging grave-mist and jolts the Overshadow inside!" } },
          { t: "Anchor Ulrik safely behind the valve-door and step into the Collapsed Seam!", to: 7 }
        ]
      },
      6: {
        zone: "Dwarven Lantern Vault",
        title: "Ulrik's Lantern Niche",
        text: "Safe behind stone shielding, Ulrik shares spiced cavern-broth and hands you spare forged iron fittings (+16 HP, +6 MP).",
        onEnter: { healHp: 16, restoreMp: 6, items: ["iron_ore"] },
        choices: [
          { t: "Lift the lantern high and enter the Collapsed Seam!", to: 7 }
        ]
      },
      7: {
        zone: "The Collapsed Seam",
        title: "The Overshadow",
        text: [
          "Swallowing your torchlight into crushing, motionless gloom, a colossal amalgam of sixty fearful, drowned souls—The Thyrdun Overshadow—rears out of the mud-slick floor like a tidal wave of grasping silhouettes!",
          "Dozens of sorrowful whispers crash at once against your mind as it lunges to extinguish every spark of hope."
        ],
        enemy: { name: "The Thyrdun Overshadow", desc: "Nightmarish undead abomination born from collective terror.", hp: 64, ac: 15, atk: 8, dmg: 9, undead: true, isBoss: true, abilities: ["soul_drain", "nova", "summon_minion"], resist: ["cold", "necrotic", "psychic"], vuln: ["radiant", "fire"], xp: 215, gold: 140, items: ["bq_thyrdun_miner_pick"], weakCw: ["CLAN_NAMES", "DREAD_DISPELLED", "DAM_BYPASS"] },
        choices: [
          { t: "Speak a solemn prayer of release as the Overshadow dissolves into peaceful golden motes!", to: 8 }
        ]
      },
      8: {
        zone: "Minehead Memorial",
        title: "Rest for the Lost",
        text: [
          "Warm air rushes gently back down the silent shafts as Surveyor Ulrik helps gather sixty tarnished bronze clan medallions from the receding mud.",
          "At the pit mouth, Councillor Dain Stonebrow bows his horned helm low in silence as you lay the medallions across clean velvet—and press the masterwork Thyrdun pick into safe keeping."
        ],
        choices: [
          { t: "Escort Ulrik and the Mining Council back toward Oakhaven Forge.", to: 9 }
        ]
      },
      9: {
        zone: "Oakhaven Forge",
        title: "Honored by Stone",
        text: "Every anvil at Oakhaven Forge rings a single clear bell-tone in salute to the lost kin of Thyrdun while Stonebrow counts out the Mining Council's solemn reward.",
        choices: [
          { t: "Carry their memory back into Oakhaven Square and complete the adventure.", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Liberator of Thyrdun Outpost",
        text: "At long last the tragic Overshadow sleeps in peace, and Thyrdun's deep iron seams reopen beneath steady, fearless lanterns.",
        ending: { type: "true", title: "Rest-Bringer of Thyrdun", xp: 250, gold: 240, trophy: "Thyrdun Clan Medallion" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. CAVERNS OF THE CRYSTALLINE MONOLITH (12 PAGES • LV 7)
  // ==========================================================
  bk_b9_tob2_6_crystalline: {
    id: "bk_b9_tob2_6_crystalline",
    title: "Caverns of the Crystalline Monolith",
    subtitle: "Geothermal Crystal Forest & Alien Gardener",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Arcane Sage Commission (Oakhaven Guildhall)",
    summary: "Venture into dazzling geothermal caves beneath Brimstone Gorge where mineral crystals grow as tall as trees, rescue a missing Guildhall apprentice, harvest priceless singing quartz, and confront the alien entity tending the Crystalline Monolith.",
    totalPages: 12,
    pages: {
      1: {
        zone: "Brimstone Gorge • Cave Mouth",
        title: "Commission of the Singing Quartz",
        safeRetreat: true,
        text: "Guildhall Arcanist Seraphina Vance has hired you to harvest living spell-quartz from a freshly split geothermal rift—and to bring back Apprentice Corin, who vanished down the vents at dawn. Warm rainbow mist curls out past pillars of singing crystal as a low harmonic hum vibrates beneath your boots. From deep inside echo both rhythmic crystal chimes and the faint tap of a hammer.",
        choices: [
          { t: "Read the damp mineral tracks along the lower basalt ledge to trace Apprentice Corin first.", badge: "Spirit / Survival DC 13", check: { stat: "spirit", skill: "Survival", dc: 13, pass: 2, fail: 4, failDmg: 6, passMsg: "You spot scorched boot-prints veering behind a chalcedony overhang and creep toward them safely!", failMsg: "Scalding steam bursts from a hidden fissure (-6 HP), driving you straight into the ringing crystal gallery!" }, onPass: { cw: "CORIN_TRACKED", xp: 30 } },
          { t: "Strike Seraphina's brass tuning fork against the cave-mouth quartz to map harmonic fault-lines.", badge: "Arcana / Arcana DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 3, fail: 4, failDmg: 5, passMsg: "A sympathetic chord echoes down a high acoustic shelf, revealing a structural flaw above the crystal sentries!", failMsg: "Discordant feedback jolts your fingers (-5 HP) and wakes the patrolling guardians below!" }, onPass: { cw: "CHORD_MAPPED", xp: 30 } },
          { t: "Descend straight into the rainbow-lit crystal gallery, steel drawn.", to: 4 }
        ]
      },
      2: {
        zone: "Fumarole Ledge • Collapsed Survey Camp",
        title: "Apprentice Corin's Refuge",
        text: "Behind an overhang of milky chalcedony, you find Apprentice Corin huddled beneath a charred cloak with a scalded wrist and a sputtering oil-lamp. 'Thank the Stars,' he whispers, pressing a cool mineral salve and a chalk cavern sketch into your pack. 'The Crystal Sentinels hunt by harmonic pitch, not sight—and there is an obsidian crawlway behind the eastern grove with a dead prospector's vault and a steam pressure-wheel above the inner sanctum!'",
        onEnter: { cw: "CORIN_SAVED", healHp: 12, mp: 4, xp: 25, msg: "Rescued Apprentice Corin and received his salve and cavern sketch (CORIN_SAVED, +12 HP, +4 MP, +25 XP)!" },
        choices: [
          { t: "Creep through Corin's hidden obsidian crawlway to outflank the Sentinels and inspect the Prospector's Vault.", badge: "Agility / Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 5, fail: 4, failDmg: 7, passMsg: "You ghost silently behind the vibrating pillars into the cool obsidian fissure unseen!", failMsg: "Loose quartz shards chime underfoot (-7 HP), drawing the Crystal Sentinels straight toward you!" }, onPass: { cw: "SENTRY_FLANKED", xp: 35 } },
          { t: "Descend to the Trees of Singing Quartz armed with Corin's warning.", to: 4 }
        ]
      },
      3: {
        zone: "Resonant Gallery • Acoustic Alcove",
        title: "Pitch of the Fault-Line",
        text: "Following Seraphina's tuning fork, you climb into an upper acoustic hollow where three towering amethyst needles hum in sympathy with the deep Monolith. Directly below, faceted Geothermal Crystal Sentinels glide across the misted floor, every joint trembling to the same rigid frequency as these pillars.",
        choices: [
          { t: "Flash-chill the superheated amethyst needles with Frost Bolt so thermal shock fractures the Sentinels below!", reqSpell: "Frost Bolt", to: 6 },
          { t: "Tap the tallest amethyst pillar at the exact counter-pitch to ring-shatter the Sentinels' brittle joints.", badge: "Arcana / Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 6, fail: 4, failDmg: 7, passMsg: "A pure counter-note splits the air, sending visible fractures spiderwebbing down the Sentinels' armor!", failMsg: "The crystal pillar sparks violently (-7 HP) and alerts every guardian in the gallery!" }, onPass: { cw: "QUARTZ_CRACKED", xp: 35 } },
          { t: "Climb straight down into the Singing Quartz grove on your own terms.", to: 4 }
        ]
      },
      4: {
        zone: "Geothermal Crystal Forest",
        title: "Trees of Singing Quartz",
        text: "Steaming mineral vents mist over towering rainbow-prism crystal pillars! As heavy chimes roll across the basalt floor, faceted Geothermal Crystal Sentinels detach from the glowing walls with raised razor-edged quartz blades!",
        enemy: { name: "Geothermal Crystal Sentinels", desc: "Razor-edged living mineral constructs guarding the caverns.", hp: 58, ac: 15, atk: 8, dmg: 9, xp: 175, gold: 90, items: rollRandomLoot(["material", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["CORIN_SAVED", "QUARTZ_CRACKED", "SENTRY_FLANKED"] },
        choices: [
          { t: "Slip through the eastern obsidian fissure toward the Prospector's Vault and steam pressure-wheel.", to: 5 },
          { t: "Search the upper crystal canopy for flawless singing star-quartz nodes before entering the sanctum.", badge: "Spirit / Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 7, fail: 8, failDmg: 5, passMsg: "You spot a pristine vein of resonant star-quartz tucked behind a translucent prism-pane!", failMsg: "Razor-edged crystal splinters slice your glove (-5 HP) as you reach the Sanctum Archway empty-handed." }, onPass: { cw: "PRIME_SAMPLES", gold: 65, xp: 35 } },
          { t: "Advance directly into the Sanctum Archway toward the Crystalline Monolith.", to: 8 }
        ]
      },
      5: {
        zone: "Eastern Obsidian Fissure • Harmonic Spillway",
        title: "Prospector's Vault & Steam-Valve",
        text: "Cool condensation beads down black volcanic glass behind the Singing Quartz trees. Beside a petrified miner rests an iron-clasped sample chest, while overhead an ancient brass geothermal pressure-wheel hisses above the conduit pouring into the Monolith's sanctum.",
        choices: [
          { t: "Pick the heat-seized rune-clasp on the prospector's chest before climbing to the overlook.", badge: "Agility / Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 7, fail: 8, failDmg: 6, passMsg: "The clasp snaps clean! You pocket 95 GP in uncut fire-opals and climb to a hidden prism-pane above the sanctum.", failMsg: "A scorched spring-needle jabs your thumb (-6 HP), forcing you out toward the Sanctum Archway." }, onPass: { cw: "PROSPECTOR_HOARD", gold: 95, xp: 40 } },
          { t: "Superheat the rusted brass pressure-pipe with Firebolt to blow scalding fog straight into the sanctum!", reqSpell: "Firebolt", to: 9 },
          { t: "Wrench open the seized brass pressure-wheel by hand to flood the sanctum with blinding steam.", badge: "Might / Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 9, fail: 8, failDmg: 8, passMsg: "The corroded wheel spins free, blasting a thick curtain of blinding steam over the Monolith sanctum!", failMsg: "Blistering steam vents across your forearm (-8 HP) before the valve jams shut." }, onPass: { cw: "STEAM_BLINDED", xp: 40 } },
          { t: "Follow the fissure out to the Sanctum Archway.", to: 8 }
        ]
      },
      6: {
        zone: "Resonant Gallery • Shattered Harmonics",
        title: "Discordant Shards",
        text: "A bell-clear crack reverberates through the Geothermal Forest as frost and counter-resonance craze the amethyst needles! Chunks of brittle outer quartz sheer off the patrolling Sentinels below, leaving deep glowing fractures across their mineral plates.",
        onEnter: { cw: "QUARTZ_CRACKED", xp: 35, msg: "Thermal and harmonic shockwaves crack the Sentinels' armor (QUARTZ_CRACKED, +35 XP)!" },
        choices: [
          { t: "Drop into the misted gallery to finish the fractured Geothermal Crystal Sentinels!", to: 4 }
        ]
      },
      7: {
        zone: "Geothermal Canopy • Raw Prism Vein",
        title: "Singing Star-Quartz",
        text: "High beneath a crown of rainbow stalactites, you harvest flawless fists of singing star-quartz into Seraphina's padded satchel. Peering down through a paper-thin prism wall into the Monolith's sanctum, you study the Alien Crystal-Tender drifting in slow harmonic arcs, timing every three-beat sweep of its searing light-beams.",
        onEnter: { cw: "MONOLITH_PATTERN", xp: 30, msg: "Mapped the Crystal-Tender's refractive beam cadence (MONOLITH_PATTERN, +30 XP)!" },
        choices: [
          { t: "Climb down to the Sanctum Archway with the timing etched in memory.", to: 8 }
        ]
      },
      8: {
        zone: "Sanctum Archway • Threshold of Refraction",
        title: "The Blinding Curtain",
        text: "At the threshold of the inner sanctum, mirrored tourmaline columns bounce crisscrossing beams of white-hot light around the fifty-foot Crystalline Monolith. One last preparation could disrupt the Alien Crystal-Tender's defenses before battle is joined.",
        choices: [
          { t: "Trace the invisible trip-beams and tilt a focal mirror-pillar out of alignment.", badge: "Agility / Detect Traps DC 15", check: { stat: "agility", skill: "Detect Traps", dc: 15, pass: 9, fail: 10, failDmg: 8, passMsg: "You turn the tourmaline column silently, flooding the sanctum in blinding prism-glare that dazzles the Tender!", failMsg: "A crossing ray grazes your shoulder (-8 HP) as the Guardian wheels straight toward the archway!" }, onPass: { cw: "MIRROR_TILTED", xp: 40 } },
          { t: "Hum Seraphina's pruning cadence as you enter—signaling you seek only fallen shards, not the Monolith's ruin.", badge: "Spirit / Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 10, fail: 10, failDmg: 6, passMsg: "The prism-winged entity pauses in uncertain curiosity, lowering its outer light-wards as you close in!", failMsg: "A harsh dissonant shriek answers your chord (-6 HP) as the Guardian charges!" }, onPass: { cw: "GARDENER_HESITATES", xp: 40 } },
          { t: "Step boldly into the Heart of the Monolith.", to: 10 }
        ]
      },
      9: {
        zone: "Sanctum Overlook • Steam-Clouded Prism",
        title: "Veiled in Scalding Mist",
        text: "White-hot vapor and scattered prism-glare surge across the Monolith chamber, fracturing the deadly laser lattice into harmless floating rainbows! Staggered in metallic chorus, the Guardian of the Crystalline Monolith sweeps blindly through the mist with cracked crystalline wings.",
        onEnter: { cw: "STEAM_BLINDED", xp: 40, msg: "Scattered the sanctum's refractive beams (STEAM_BLINDED, +40 XP)!" },
        choices: [
          { t: "Strike through the mist at the Guardian of the Crystalline Monolith!", to: 10 }
        ]
      },
      10: {
        zone: "Heart of the Monolith",
        title: "The Alien Crystal-Tender",
        text: "Hovering before the towering fifty-foot singing quartz monolith pulses an alien, prism-winged entity that channels searing beams of refracted starlight across the cavern floor!",
        enemy: { name: "Guardian of the Crystalline Monolith", desc: "Alien planar gardener protecting its mineral sanctum.", hp: 74, ac: 16, atk: 9, dmg: 11, xp: 265, gold: 185, items: ["bq_monolith_crystal_lens"], weakCw: ["MONOLITH_PATTERN", "STEAM_BLINDED", "MIRROR_TILTED", "GARDENER_HESITATES"] },
        choices: [
          { t: "Claim the Geothermal Monolith Prism and ascend through the cooling chimney before the vents surge.", to: 11 }
        ]
      },
      11: {
        zone: "Oakhaven Guildhall -> Oakhaven Market",
        title: "Symphony in Quartz",
        text: "Back beneath Oakhaven's slate eaves, Seraphina Vance gasps as the pure singing quartz fills her Guildhall vault with living rainbows. As Apprentice Corin rushes to fetch fresh ledger-seals, the grateful sage invites you to inspect the resonance of your newly claimed Geothermal Monolith Prism—and leaves room for one shrewd Guildhall counter-offer.",
        choices: [
          { t: "Explain the alien gardener's harmonic structure and negotiate a senior researcher's retainer!", badge: "Spirit / Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 12, fail: 12, passMsg: "Impressed by your field notes, Seraphina adds an extra 70 GP Guild retainer to your pouch!", failMsg: "Seraphina smiles warmly and holds firm to the posted Guildhall fee." }, onPass: { gold: 70, xp: 30 } },
          { t: "Collect the agreed Guildhall commission and step out into the evening market.", to: 12 }
        ]
      },
      12: {
        zone: "Epilogue",
        title: "Delver of the Crystalline Monolith",
        text: "Rainbows from your Geothermal Monolith Prism dance across Oakhaven's cobblestones as the Guildhall seals its vault with priceless singing quartz.",
        ending: { type: "true", title: "Harvester of the Crystal Monolith", xp: 295, gold: 285, trophy: "Singing Quartz Spire" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 12. FIGHT FOR HORSESHOE ROCK OASIS (10 PAGES • LV 8)
  // ==========================================================
  bk_b9_tob2_7_horseshoe_oasis: {
    id: "bk_b9_tob2_7_horseshoe_oasis",
    title: "Fight for Horseshoe Rock Oasis",
    subtitle: "Water Scorpions vs. Nesting Kezai",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Parched Desert Caravan Masters (Oakhaven Market)",
    summary: "Reclaim vital Horseshoe Rock Oasis from a ferocious territorial clash between a mated pair of giant subterranean Water Scorpions in the pools and a deadly nesting Kezai in the date palms!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Red Dunes • Rim of Horseshoe Rock",
        title: "Crimson Shallows",
        safeRetreat: true,
        text: "Heat shimmers over the crescent sandstone bluff of Horseshoe Rock, where cool springwater cascades into palm-ringed turquoise pools—now littered with splintered spice-wagons! Down in the shallows, two colossal armored Water Scorpions snap at anything near the bank, while high in the date palms a fiercely nesting Kezai shrieks at the arachnids below. Beside an overturned salt-wagon, a pinned caravan outrider waves desperately for help!",
        choices: [
          { t: "Creep down the sandstone scree to pull the pinned caravan outrider clear first!", badge: "Agility / Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 2, fail: 4, failDmg: 8, passMsg: "You slip unseen behind the overturned wagon and haul the wounded outrider into the shade!", failMsg: "Loose shale clatters down the bluff (-8 HP), drawing the giant Water Scorpions straight out of the shallows!" }, onPass: { cw: "OUTRIDER_SAVED", xp: 35, gold: 55 } },
          { t: "Study the territorial standoff between the pools and the palms to turn the beasts against each other.", badge: "Spirit / Survival DC 14", check: { stat: "spirit", skill: "Survival", dc: 14, pass: 3, fail: 4, passMsg: "You spot the narrow stone spit where one loud bait will spark a clash between both predators!", failMsg: "Before you can plan, chittering pincers surge up the muddy bank toward you!" }, onPass: { cw: "TURF_WAR_READ", xp: 30 } },
          { t: "Charge straight down the wagon-track into the turquoise shallows, steel bared!", to: 4 }
        ]
      },
      2: {
        zone: "Overturned Spice-Wagon • Shade of the Bluff",
        title: "Outrider Tariq's Cache",
        text: "You heave the cracked axle off Outrider Tariq and splash cool water across his parched lips. 'Bless the dunes,' he rasps, pressing a wrapped bundle of dry salt-flares and an herbal poultice into your hands. 'Those scorpions hate dry brine-smoke—and there is a hidden cistern ledge behind the waterfall where you can catch the Kezai from its blind side!'",
        onEnter: { healHp: 12, mp: 4, msg: "Tariq's herbal poultice and canteen restore +12 HP and +4 MP!" },
        choices: [
          { t: "Climb to the sandstone ledge to bait the Water Scorpions and Kezai into clashing first!", to: 3 },
          { t: "Wade directly into the shallows with Tariq's warning fresh in mind!", to: 4 }
        ]
      },
      3: {
        zone: "Horseshoe Rock Rim • The Territorial Bait",
        title: "Claws Against Chitin",
        text: "From a shaded sandstone overhang above both the brood-pools and the high date-fronds, you watch the two apex predators glaring across the narrow stone spit. One sharp provocation will send the Matriarch Kezai diving straight onto the Water Scorpions' pool—wearing both monsters down before you ever cross blades!",
        choices: [
          { t: "Ignite a dry palm-frond beside the brood-pool with Firebolt to spark an immediate turf war!", reqSpell: "Firebolt", to: 5 },
          { t: "Heave a heavy sandstone boulder into the shallow pool to lure the Kezai and Scorpions together!", badge: "Might / Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 5, fail: 4, failDmg: 7, passMsg: "The splash sends the furious Kezai diving straight onto the snapping Water Scorpions!", failMsg: "The boulder splashes short—driving the giant Water Scorpions straight onto your bank (-7 HP)!" }, onPass: { cw: "PREDATORS_BLOODIED", xp: 35 } },
          { t: "Skip the lure and descend directly into the turquoise shallows.", to: 4 }
        ]
      },
      4: {
        zone: "Horseshoe Rock Pools",
        title: "Water Scorpions in the Shallows",
        text: "Foam erupts across the crimson-stained shallows as a mated pair of colossal Water Scorpions surge out of the subterranean spring-cleft, twin pincers clacking like iron shears to defend their brood!",
        enemy: { name: "Mated Giant Water Scorpions", desc: "Armored aquatic arachnids emerged from the subterranean river.", hp: 66, ac: 16, atk: 9, dmg: 10, xp: 195, gold: 85, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["OUTRIDER_SAVED", "PREDATORS_BLOODIED"] },
        choices: [
          { t: "Duck behind the cascading waterfall to check the sunken caravan cistern first.", to: 6 },
          { t: "Look up—shrieking shadows drop from the date palms as the nesting Kezai dives!", to: 7 }
        ]
      },
      5: {
        zone: "Horseshoe Rock Rim • Clash of Predators",
        title: "Blood in the Spring",
        text: "With a deafening shriek, the Matriarch Kezai plunges from the date palms in a blur of talons, raking deep furrows across the Water Scorpions' carapaces before retreating upward in a hail of snapped pincers! Both territorial beasts are winded and bleeding—now is the moment to strike!",
        onEnter: { cw: "PREDATORS_BLOODIED", xp: 30, msg: "Turned the predators against each other (PREDATORS_BLOODIED, +30 XP)!" },
        choices: [
          { t: "Drop into the shallows to finish off the battered Water Scorpions!", to: 4 }
        ]
      },
      6: {
        zone: "Behind the Waterfall • Sunken Cistern",
        title: "The Caravan Strongbox",
        text: "Cool mist veils a carved sandstone recess behind the falls, where fleeing spice-merchants wedged a bronze lockbox before the ambush. Peering upward through the spray, you can clearly map the blind angle beneath the Kezai's woven palm-nest!",
        choices: [
          { t: "Pick the corroded lock on the merchants' strongbox and study the Kezai's dive-path.", badge: "Agility / Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 7, fail: 7, failDmg: 6, passMsg: "You recover 75 GP in stamped trade-bars and spot the Kezai's exact blind spot!", failMsg: "A rusted trap-spring nicks your wrist (-6 HP) as the lid pops open empty." }, onPass: { cw: "NEST_BLINDSPOT", gold: 75, xp: 35 } },
          { t: "Gather wild oasis-mint along the wet moss to steady your lungs before the climb.", badge: "Spirit / Herbalism DC 14", check: { stat: "spirit", skill: "Herbalism", dc: 14, pass: 7, fail: 7, passMsg: "The cool oasis-mint restores your vigor (+14 HP, +5 MP) as you line up the Kezai's blind spot!", failMsg: "The damp moss yields only bitter weeds before screeching wings draw your gaze up." }, onPass: { cw: "NEST_BLINDSPOT", hp: 14, mp: 5, xp: 30 } },
          { t: "Step back into the blazing sun and confront the nesting Kezai!", to: 7 }
        ]
      },
      7: {
        zone: "Date Palm Grove",
        title: "The Nesting Kezai",
        text: "Fiercely guarding its clutch among the sun-drenched fronds, a terrifying Matriarch Oasis Kezai dives out of the blinding glare with flashing claws and scorching desert fury!",
        enemy: { name: "Matriarch Oasis Kezai", desc: "Deadly territorial desert predator claiming the oasis palms.", hp: 80, ac: 16, atk: 10, dmg: 11, xp: 280, gold: 185, items: ["bq_horseshoe_oasis_spear"], weakCw: ["PREDATORS_BLOODIED", "NEST_BLINDSPOT"] },
        choices: [
          { t: "Clear the pools and raise the safe-water banner atop Horseshoe Rock!", to: 8 }
        ]
      },
      8: {
        zone: "Horseshoe Rock Oasis",
        title: "Caravans Saved",
        text: "As the crimson safe-water pennant snaps against the blue sky, parched desert caravans roll gratefully into the shaded grove—splashing cool springwater over dusty faces, filling casks, and pooling a generous desert-gold reward!",
        onEnter: { healHp: 18, msg: "Refreshed by the cool oasis spring (+18 HP)!" },
        choices: [
          { t: "Meet Outrider Tariq beside the newly righted spice-wagon before riding north.", reqCw: "OUTRIDER_SAVED", to: 9 },
          { t: "Ride north along the trade road with the grateful caravan masters.", to: 10 }
        ]
      },
      9: {
        zone: "Horseshoe Rock Oasis • Tariq's Gratitude",
        title: "Salt and Saffron",
        text: "Outrider Tariq limps over with a broad grin, tying a silk-wrapped pouch of saffron coin and a cool desert cordial to your saddle. 'Every caravan on the southern dunes owes you a drink tonight, friend!'",
        onEnter: { gold: 80, xp: 45, msg: "Outrider Tariq's gratitude grants +80 GP and +45 XP!" },
        choices: [
          { t: "Escort the spice-wagons north toward Oakhaven Market.", to: 10 }
        ]
      },
      10: {
        zone: "Oakhaven Market • Epilogue",
        title: "Liberator of Horseshoe Rock",
        text: "Bells ring across Oakhaven Market as the first spice-caravans roll through the gates laden with dates, saffron, and desert silk. The caravan masters press the bronze Desert Palm Caravan Seal into your palm—proclaiming you Champion of Horseshoe Rock Oasis.",
        ending: { type: "true", title: "Champion of Horseshoe Rock Oasis", xp: 320, gold: 305, trophy: "Desert Palm Caravan Seal" },
        choices: []
      }
    }
  }
});
