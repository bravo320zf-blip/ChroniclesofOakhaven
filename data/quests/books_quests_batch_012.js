/* ============================================================
   BOOK QUESTS — BATCH 012 (11 Quests • All autoDiscover: false)
   Purely in-world subtitles & Inn rumor pool discovery.
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. ROGUES IN REMBALLO (11 PAGES • LV 1)
  // ==========================================================
  bk_b12_remballo_rogues: {
    id: "bk_b12_remballo_rogues",
    title: "Rogues in Remballo",
    subtitle: "Dead Fiddler Square & The Four Corners",
    difficulty: "Easy",
    recommendedLevel: 1,
    autoDiscover: false,
    discoverySource: "House Borgandy Courier (Rusty Flagon Tavern)",
    summary: "Slip inside Remballo's charter-barred sanctuary-courtyard of the Four Corners, uncover Feodric Ozzerd's smuggler culvert or Aralt's rooftop eaves, seize the Friendly Men syndicate's cipher ledger, and rescue House Borgandy's missing heir Savario.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Remballo • Dead Fiddler Square",
        title: "The Untouchable Courtyard",
        safeRetreat: true,
        text: "Lantern fog clings to the shuttered bowmakers and leaning gables of Dead Fiddler Square. Ancient Remballo charters forbid the City Watch from crossing the arched threshold of the Four Corners sanctuary—a loophole the northern Friendly Men syndicate has exploited to abduct young Savario of House Borgandy. Beside a shuttered doorway, Borgandy's tight-lipped steward Alessia waits beside hooded guild broker Vesper Corvo, who points toward Feodric Ozzerd's silent dyehouse and the moss-tiled roofs of Aralt's Warehouse.",
        choices: [
          { t: "Pick the rear iron padlock of Feodric Ozzerd's silent dyehouse to trace the smuggler culvert underneath.", badge: "Lockpicking DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 7, fail: 7, passMsg: "Two crisp clicks release the tumblers—you slip quietly down into Ozzerd's hidden smuggler culvert (OZZERD_TUNNEL)!", failMsg: "The rusted bolt snaps loud enough to echo down the alley before giving way into the cellar!" }, onPass: { cw: "OZZERD_TUNNEL", xp: 15 } },
          { t: "Parley with off-duty lamplighter Barto at the corner cistern for his guild-chalked alley pass and watch blindspot.", badge: "Persuasion DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 8, fail: 2, passMsg: "Barto pockets your wink and trades a chalk-marked brass token plus ten forgotten silver pieces for your trouble (BARTO_PASS)!", failMsg: "Barto shrugs nervously and hurries off, leaving you no choice but to scale Aralt's side wall directly." }, onPass: { cw: "BARTO_PASS", gold: 10, xp: 15 } },
          { t: "Slip along the coal-chute behind the Three Bellflower tavern onto Aralt's slate eaves.", reqSkill: "Stealth", badge: "Stealth", to: 8, onChoose: { cw: "ROOF_FLANK", xp: 15, msg: "Unseen above the cobblestones, you crouch along the gabled roof above the courtyard (ROOF_FLANK)!" } },
          { t: "Scale the half-timbered wall of Aralt's Warehouse and drop directly into the Four Corners!", to: 2 }
        ]
      },
      2: {
        zone: "Four Corners • Underground Warehouse",
        title: "Stolen Cloth & Syndicate Blades",
        text: "Bolts of dyed saffron wool, brass-hooped casks of Redport vintage, and iron-bound merchant crates pack a lantern-lit subterranean vault beneath the Four Corners. Two razor-sharp footpads of the encroaching Friendly Men spin around with oiled shortbows and curved boot-daggers!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("friendly_men_cutthroats_azhdf9"), desc: "Northern syndicate thugs encroaching on Remballo's guild turf.", xp: 55, gold: 35, items: rollRandomLoot(["consumable", "material"], 1, "common"), flee: 1, weakCw: ["OZZERD_TUNNEL", "BARTO_PASS", "ROOF_FLANK", "RAFTERS_SMOKED", "BALES_DROPPED", "ALARMS_SNIPPED"] },
        choices: [
          { t: "Slip through the iron-strapped counting door toward the Friendly Men's Ledger Room.", to: 9 },
          { t: "Test the rusted service-grate lock in the cellar drain to reach the inner sanctum overpass.", reqSkill: "Lockpicking", badge: "Lockpicking", to: 10, onChoose: { cw: "GRATE_BYPASS", xp: 15, msg: "Picked the cellar service-grate—bypassing the counting room guards!" } }
        ]
      },
      3: {
        zone: "Four Corners • Inner Sanctum",
        title: "The Syndicate Boss & Missing Heir",
        text: "Lashed with tarred hemp to a salt-stained oak stanchion sits young Savario of House Borgandy, bruised yet defiant. Standing before him beneath a swaying tallow chandelier is the cold-eyed Manas Guild Lieutenant, drawing a gleaming guild-etched shortsword: 'Too slow, Watch-hound—Remballo's vaults belong to the Friendly Men tonight!'",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("manas_guild_lieutenant_c1d35w"), desc: "Fast-handed rogue captain leading the Four Corners heist.", xp: 75, gold: 55, items: ["bq_borgandy_signet_blade"], flee: 10, weakCw: ["OZZERD_TUNNEL", "ROOF_FLANK", "CIPHER_BROKEN", "GRATE_AMBUSH", "CASKS_ROLLED"] },
        choices: [
          { t: "Cut Savario free and inspect the loose stone wall-niche behind the oak pillar!", to: 11 },
          { t: "Slice the ropes and escort Savario straight up the secret cellar stair to House Borgandy!", to: 4 }
        ]
      },
      4: {
        zone: "Borgandy Banking House",
        title: "Gratitude of the Bankers",
        text: "Behind oak doors inlaid with brass scales, Mayor Catherine and Romero Borgandy clasp Savario home in quiet relief. Even Vesper Corvo tips a shadowy finger from across the plaza before melting into the mist. House physicians stitch every cut and pour chilled spiced wine while clerks tally your silver.",
        onEnter: { healHp: 8, msg: "House Borgandy's physicians tend your wounds (+8 HP)!" },
        choices: [
          { t: "Hand Catherine Borgandy the Friendly Men's seized cipher-ledger revealing their inside contact.", reqCw: "LEDGER_SEIZED", badge: "Ledger Bounty", to: 5, onChoose: { gold: 35, xp: 25, msg: "House Borgandy pays a 35 GP finder's bounty for exposing the bribed gatekeeper!" } },
          { t: "Claim your purse of freshly minted silver and step back into the Remballo dusk.", to: 5 }
        ]
      },
      5: {
        zone: "Dead Fiddler Square",
        title: "Order Restored in the Alleys",
        text: "Steady lantern light warms the shuttered bowmakers of Dead Fiddler Square once more. Before dawn, the surviving northern cutthroats abandon their river-barges and flee north across the borderlands—leaving the Four Corners charter intact and House Borgandy deeply in your debt.",
        choices: [
          { t: "Complete the adventure and collect your final honors!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Savior of Remballo",
        text: "You broke the Friendly Men's grip on the Four Corners, recovered Savario Borgandy alive, and earned an enduring friend among Remballo's banking houses!",
        ending: { type: "true", title: "Breaker of the Four Corners", xp: 105, gold: 95, trophy: "House Borgandy Favor Seal" },
        choices: []
      },
      7: {
        zone: "Dead Fiddler • Ozzerd's Culvert",
        title: "Below the Dyehouse Stones",
        text: "Damp brick vaults beneath Feodric Ozzerd's dyehouse smell of crushed indigo and vinegar. Along the drainage channel sits a half-submerged smuggler's slate-box beside an open trough of lamp-oil feeding the warehouse lantern pipes.",
        choices: [
          { t: "Probe the loose culvert masonry for the smuggler's hidden drop-box.", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 2, passMsg: "Behind a false keystone you unearth a guild drop-pouch of 25 GP and a stoppered Healing Potion!", failMsg: "Only soggy dye-cloths line the recess—you move silently onward into the vault." }, onPass: { cw: "SMUGGLER_CACHE", gold: 25, items: ["health_potion"], xp: 15 } },
          { t: "Send a spark of Firebolt along the oil trough to fill the upper rafters with choking smoke!", reqSpell: "Firebolt", badge: "Spell • Firebolt", to: 2, onChoose: { cw: "RAFTERS_SMOKED", xp: 20, msg: "Thick indigo smoke billows up the flue, coughing the lookouts off their perches (RAFTERS_SMOKED)!" } },
          { t: "Creep quietly down the mossy culvert steps into the underground warehouse.", to: 2 }
        ]
      },
      8: {
        zone: "Four Corners • Aralt's Gables",
        title: "Tiles Over the Sanctuary",
        text: "From the damp slate ridge above Aralt's Warehouse, you peer down through a cracked skylight onto hanging wool-bale hoists and copper trip-wires strung quietly across the loft catwalk.",
        choices: [
          { t: "Slash the weighted hoist-rope so heavy wool-bales thunder onto the syndicate sentries below!", badge: "Athletics DC 11", check: { stat: "might", skill: "Athletics", dc: 11, pass: 2, fail: 2, failDmg: 3, passMsg: "CRACK! A bale of dense wool crashes straight through the loft beams onto the thugs below (BALES_DROPPED)!", failMsg: "The rough hemp rope burns your palms (-3 HP) and drops off-target into the empty aisle." }, onPass: { cw: "BALES_DROPPED", xp: 20 } },
          { t: "Unhook the trip-wire chime cords and pocket a loose clay Alchemist's Bomb from the catwalk crate.", reqSkill: "Detect Traps", badge: "Detect Traps", to: 2, onChoose: { cw: "ALARMS_SNIPPED", items: ["alchemist_bomb"], xp: 15, msg: "Silenced the rafter alarms and pocketed an Alchemist's Bomb (ALARMS_SNIPPED)!" } },
          { t: "Drop softly onto the stacked woolen bolts below.", to: 2 }
        ]
      },
      9: {
        zone: "Four Corners • Counting Room",
        title: "The Friendly Men's Ledger",
        text: "A scuffed mahogany counting-desk still smolders with clove pipe-ash. Beneath a brass inkwell sits a cipher-sealed harbor manifest listing the Friendly Men's bribed watch-gate, beside a locked brass strongbox bolted into the floorstone.",
        choices: [
          { t: "Pick the brass counting-box beneath the desk to claim the syndicate's ledger and strongbox coin.", badge: "Lockpicking DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 10, fail: 10, failDmg: 3, passMsg: "Springs unlatch cleanly—you pocket 30 GP, a satchel of Runed Shards, and the incriminating ledger (LEDGER_SEIZED)!", failMsg: "A hidden ink-needle snaps against your thumb (-3 HP) before you wrench back empty-handed as boots echo down the hall." }, onPass: { cw: "LEDGER_SEIZED", gold: 30, items: ["runed_shards"], xp: 20 } },
          { t: "Break the arcane wax cipher on the harbor manifest to pinpoint the lieutenant's blind corridor.", badge: "Arcana DC 11", check: { stat: "arcana", skill: "Arcana", dc: 11, pass: 10, fail: 10, passMsg: "The cipher snaps open—revealing a back service-stair above Manas's chamber (CIPHER_BROKEN)!", failMsg: "The scrambled guild ciphers refuse to yield before boots echo down the hall." }, onPass: { cw: "CIPHER_BROKEN", xp: 20 } },
          { t: "Gather the loose dock receipts and slip down toward the cellar wine-grate.", to: 10 }
        ]
      },
      10: {
        zone: "Four Corners • Cellar Wine-Grate",
        title: "Above the Sanctum Pillar",
        text: "Through an iron cellar drainage grate overlooking the inner sanctum, you spot young Savario tied to the oak stanchion while stacked puncheon casks lean right beside the lieutenant's lantern-lit alcove.",
        choices: [
          { t: "Unlatch the rusted ceiling grate without a whisper and ambush from the shadows above!", badge: "Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 3, fail: 3, passMsg: "Hinges oil-smooth, you drop silently onto the rafters directly behind Manas (GRATE_AMBUSH)!", failMsg: "A rusted hinge squeals loudly, drawing Manas's eyes straight up toward your perch." }, onPass: { cw: "GRATE_AMBUSH", xp: 20 } },
          { t: "Heave the oak chock-beams loose so heavy wine-casks thunder across the sanctum flagstones!", badge: "Athletics DC 11", check: { stat: "might", skill: "Athletics", dc: 11, pass: 3, fail: 3, failDmg: 2, passMsg: "Splintered casks burst across the floor in a blinding crimson wave, knocking Manas off-balance (CASKS_ROLLED)!", failMsg: "An iron hoop tears across your forearm (-2 HP) as the heavy cask jams against the stanchion." }, onPass: { cw: "CASKS_ROLLED", xp: 20 } },
          { t: "Shoulder open the iron-bound sanctum door and confront the Manas Lieutenant head-on!", to: 3 }
        ]
      },
      11: {
        zone: "Four Corners • Sanctum Wall-Niche",
        title: "Savario's Hidden Signet",
        text: "As you saw through the tarred hemp bonds, Savario rubs his bruised wrists and lifts a loose flagstone behind the oak pillar—revealing an apothecary travel-satchel and a velvet-lined strong-pouch the northern thugs overlooked.",
        onEnter: { items: ["health_potion"], msg: "Savario presses a recovered Apothecary satchel into your pack (+1 Health Potion)!" },
        choices: [
          { t: "Question Savario gently about who unlocked the Four Corners postern so Borgandy can pay hush-coin.", badge: "Persuasion DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 4, fail: 4, passMsg: "Savario steadies his breath, names the bribed gate-sergeant, and rewards you with his 30 GP signet purse!", failMsg: "Still rattled by the blade at his throat, Savario urges you up the cellar steps toward home." }, onPass: { gold: 30, xp: 15 } },
          { t: "Pop the brass latch on the silver signet-case wedged behind the mortar.", reqSkill: "Lockpicking", badge: "Lockpicking", to: 4, onChoose: { gold: 25, xp: 15, msg: "Pried open Savario's silver signet-case (+25 GP) before ascending!" } },
          { t: "Escort Savario quickly out through Ozzerd's cellar toward Borgandy Banking House.", to: 4 }
        ]
      }
    }
  },

  // ==========================================================
  // 2. SANCTUARY OF BELCHES (10 PAGES • LV 5)
  // ==========================================================
  bk_b12_sanctuary_belches: {
    id: "bk_b12_sanctuary_belches",
    title: "Sanctuary of Belches",
    subtitle: "Sleepless Olsha & The Howling Alpine Temple",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Exhausted Olsha Trader (Rusty Flagon Tavern)",
    summary: "Answer Mayor Brulle Gioso's desperate plea in the frostbitten town of Olsha: trek past Camp Fraughashar and rime worms, parley with besieged duergar at Ilda's threshold, seal the choking sulfur vents, and silence the maddening dissonant horn echoing from the Sanctuary of Belches!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Village of Olsha • The Icicle Inn",
        title: "A Dreadful Horn in the Peaks",
        safeRetreat: true,
        text: "Every soul in snowbound Olsha stares hollow-eyed into the hearth of the Icicle Inn, exhausted from weeks without sleep. Every few minutes, a dreadful, dissonant bronze horn blasts down from the jagged mountain pass—rattling the frosted shutters and shaking snow off the eaves. Mayor Brulle Gioso clasps your sleeve, begging you to climb past the goblin ridge and silence whatever lurks inside the ancient subterranean temple.",
        choices: [
          { t: "Scout Camp Fraughashar from the ridge to turn the hungry rime worm against Captain Doont's frost goblins!", badge: "Survival DC 13", check: { stat: "spirit", skill: "Survival", dc: 13, pass: 2, fail: 2, passMsg: "You lure the burrowing rime worm straight through the goblin camp, scattering their spears (WORM_AMBUSH)!", failMsg: "Frost-slick scree gives way, alerting both the goblins and the rime worm!" }, onPass: { cw: "WORM_AMBUSH", xp: 25 } },
          { t: "Pack beeswax ear-plugs and soothing mountain-mint tonic before setting out.", reqSkill: "Herbalism", badge: "Herbalism", to: 2, onChoose: { cw: "HORN_WAX", items: ["health_potion"], msg: "Crafted sound-dampening wax (HORN_WAX) and packed a warming Healing Potion!" } },
          { t: "Charge straight up the frozen trail through Camp Fraughashar!", to: 2 }
        ]
      },
      2: {
        zone: "Northern Ridge • Camp Fraughashar",
        title: "Wormsign in the Snowbank",
        text: "Smoke curls from slashed hide tents along the icy ridge as armored fraughashar frost-goblins under Captain Doont clash frantically with a massive, chittering Rime Worm bursting out of the snowdrift!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("rime_worm_fraughashar_raiders_1qywyga"), desc: "Frost-armored subterranean grub and bitter ice-goblins.", xp: 145, gold: 80, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["WORM_AMBUSH"] },
        choices: [
          { t: "Climb past the shattered tents to the temple gate where besieged duergar hold the threshold.", to: 7 }
        ]
      },
      3: {
        zone: "Ilda's Final Rest • Sanctuary of Belches",
        title: "The Foul Shrine & Giant Guardians",
        text: "A choking volcanic stench rolls out of the spiral-carved worship hall as another ear-splitting horn-blast shakes icicles from the dome! Inside the Sanctuary of Belches, a towering runic Thursir giant and bloated flab-giant wardens heave a colossal cursed bronze horn amid belching sulfur vents!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("thursir_giant_horn_wardens_1eptrm4"), desc: "Runic frost-giant wielding a thunderous cursed war-horn.", xp: 205, gold: 135, items: ["bq_belches_rime_horn"], weakCw: ["WORM_AMBUSH", "DUERGAR_ALLY", "VENTS_SEALED", "HORN_WAX"] },
        choices: [
          { t: "Shatter the dissonant brass horn and seal the sulfurous sanctuary!", to: 4 }
        ]
      },
      4: {
        zone: "Olsha Mountain Pass",
        title: "Blessed Silence Returns",
        text: "As the cursed bronze horn splits into jagged halves, crisp, ringing mountain silence settles over the snowfields for the first time in weeks. Foreman Aarne's duergar salute silently with raised picks before slipping back into the deep earth as you descend toward Olsha (+12 HP).",
        onEnter: { healHp: 12, msg: "Pure alpine air restores your strength (+12 HP)!" },
        choices: [
          { t: "Return to Mayor Brulle Gioso at the Icicle Inn!", to: 5 }
        ]
      },
      5: {
        zone: "Olsha • Town Square",
        title: "A Town Finally Sleeps",
        text: "Smoke rises peacefully from Olsha's chimneys under a quiet winter sky. Weeping with relief, Mayor Brulle Gioso presses the town's collected purse into your hands while exhausted villagers raise mugs in a quiet, grateful toast before finally heading to their beds.",
        choices: [
          { t: "Claim Olsha's gratitude and return to Oakhaven!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Silencer of the Mountain Horn",
        text: "The Sanctuary of Belches is quieted, the cursed horn is broken, and Olsha sleeps in peace once more!",
        ending: { type: "true", title: "Silencer of the Sanctuary", xp: 245, gold: 225, trophy: "Cracked Bronze War-Horn" },
        choices: []
      },
      7: {
        zone: "Temple Gate • Ilda's Threshold",
        title: "Duergar Foreman Aarne",
        text: "Behind a hasty barricade of sledges and ice-blocks at the temple archway crouch six gray-skinned duergar miners led by Foreman Aarne, their ears plugged with candle-wax. 'Those bloated surface giants stole the shrine and trapped our lower shaft!' Aarne shouts over the echoing rumble.",
        choices: [
          { t: "Strike a truce with Aarne—pledge to break the horn in exchange for his miners' flank aid!", badge: "Persuasion DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 8, fail: 8, passMsg: "Aarne spits on his palm and shakes—gifting 45 GP in uncut ore and sending two crossbowmen to rattle the giants (DUERGAR_ALLY)!", failMsg: "Aarne scowls distrustfully and waves you through the gate alone." }, onPass: { cw: "DUERGAR_ALLY", gold: 45, xp: 25 } },
          { t: "Put your shoulder to the frost-wedged lintel blocks to clear the duergar's escape tunnel.", badge: "Might / Athletics DC 12", check: { stat: "might", skill: "Athletics", dc: 12, pass: 8, fail: 8, failDmg: 3, passMsg: "The frozen rubble tumbles clear—grateful, Aarne's miners pledge to distract the giant wardens (DUERGAR_ALLY)!", failMsg: "An ice-slab scrapes your shoulder (-3 HP) before you step into the vestibule." }, onPass: { cw: "DUERGAR_ALLY", xp: 25 } },
          { t: "Leave the duergar to their barricade and slip into the Outer Vestibule.", to: 8 }
        ]
      },
      8: {
        zone: "Outer Vestibule",
        title: "Spiral Hall of Steam",
        text: "Yellow-green sulfur fumes curl along the frost-rimmed flagstones inside the temple foyer. To the left, brass flue-dampers hiss inside a cramped Sulfur Vent Gallery; to the right, an untouched rune-carved prayer alcove glints with bronze; ahead, booming footsteps shake the Sanctuary of Belches.",
        choices: [
          { t: "Duck into the Sulfur Vent Gallery to choke the noxious fumes.", to: 9 },
          { t: "Inspect the frost-covered Rune-Carved Alcove to the right.", to: 10 },
          { t: "Storm straight into the Sanctuary of Belches!", to: 3 }
        ]
      },
      9: {
        zone: "Sulfur Vent Gallery",
        title: "Choking Fumes",
        text: "Cracked volcanic flues blast acrid sulfur vapor into the main shrine, clouding the air and feeding the giants' bellows. Half-buried near the wall lies a dropped pilgrim's satchel.",
        choices: [
          { t: "Jam the corroded brass flue-dampers shut!", badge: "Detect Traps / Lockpicking DC 13", check: { stat: "agility", skill: "Detect Traps", dc: 13, pass: 8, fail: 8, failDmg: 5, passMsg: "The dampers slam shut with a hiss—clearing the air and weakening the wardens' grip (VENTS_SEALED)!", failMsg: "A sudden burst of hot sulfur blisters your eyes and lungs (-5 HP)!" }, onPass: { cw: "VENTS_SEALED", xp: 30 } },
          { t: "Slip past the steam-jets to snag the dropped pilgrim's satchel.", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 8, fail: 8, passMsg: "You recover 45 GP and a sealed Healing Potion without disturbing a single vent!", failMsg: "The shifting steam forces you back before you can reach the leather strap." }, onPass: { gold: 45, items: ["health_potion"] } },
          { t: "Retreat to the Outer Vestibule.", to: 8 }
        ]
      },
      10: {
        zone: "Rune-Carved Alcove",
        title: "Ilda's Forgotten Harmony",
        text: "Resting atop a cracked frost-marble lectern lies an ancient bronze tuning-fork beside an alpine hymn carved by the temple's original builders—designed to counter dissonant mountain echoes.",
        choices: [
          { t: "Strike the bronze fork in counter-harmony to fracture the cursed horn's resonance!", badge: "Arcana / Perception DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 8, fail: 8, failDmg: 4, passMsg: "A pure crystalline chime rings down the hall—cracking the cursed horn's power (HORN_WAX)!", failMsg: "The discordant rebound rattles your skull (-4 HP)!" }, onPass: { cw: "HORN_WAX", xp: 30 } },
          { t: "Leave the quiet alcove and return to the Outer Vestibule.", to: 8 }
        ]
      }
    }
  },

  // ==========================================================
  // 3. SEA OF BONES (6 PAGES • LV 3)
  // ==========================================================
  bk_b12_sea_of_bones: {
    id: "bk_b12_sea_of_bones",
    title: "Sea of Bones",
    subtitle: "The Bastion of Dreamsedge & The Void Prison",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Council of the Infinite Eclipse Envoy (Rusty Flagon Tavern)",
    summary: "Sail the Fey Rose across the churning gyre of bone and ooze to deliver Starlight Tincture to the Bastion of Dreamsedge, rescue alchemist Nephrus, and stop Xepothus from freeing the imprisoned World-Eater!",
    totalPages: 6,
    pages: {
      1: {
        zone: "The Fey Rose • Edge of Reality",
        title: "Wave of Bone & Ooze",
        safeRetreat: true,
        text: "A hundred yards from the drifting prison-fortress of Dreamsedge, violet Void lightning cracks beneath its glass dome! A monstrous wave of rattling skeletons and black ooze slams into the Fey Rose as you clutch the precious Starlight Tincture!",
        choices: [
          { t: "Steady the helm and cut cleanly through the bone-surge to beach beside the stone quay!", badge: "Athletics DC 12", check: { stat: "might", skill: "Athletics", dc: 12, pass: 2, fail: 2, passMsg: "You wrench the wheel true—the Fey Rose skims past the worst of the skeletal boarding wave!", failMsg: "Skeletal hands claw over the gunwales as the ship shudders!" }, onPass: { cw: "FEY_ROSE_INTACT" } },
          { t: "Leap onto the stone quay with blade drawn to carve a path into the Bastion!", to: 2 }
        ]
      },
      2: {
        zone: "Bastion of Dreamsedge • Alchemy Wing",
        title: "Rescuing Nephrus & The Font of Nightmares",
        text: "Inside the shattered workshop, renegade Void cultists corner dragonborn alchemist Nephrus! 'Quickly!' he gasps. 'Gather Void Essence from the Font of Nightmares and help me brew the Etheric Sealant before the prison breaks!'",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("void_fanatics_bonewalkers_nxsn0w"), desc: "Renegade cultists and corrupted skeletal wardens.", xp: 95, gold: 55, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["FEY_ROSE_INTACT"] },
        choices: [
          { t: "Escort Nephrus to the Font of Dreams and confront Xepothus beneath the glass dome!", to: 3 }
        ]
      },
      3: {
        zone: "Bastion of Dreamsedge • The Binding Dome",
        title: "Xepothus & The World-Eater's Wake",
        text: "Swirling black entropy roars around the cracked binding sigils! Cult leader Xepothus channels dark lightning alongside shrieking Void Dragon Wyrmlings to shatter the last seal!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("xepothus_void_wyrmlings_1i9v9vx"), desc: "Void-touched fanatic trying to unchain an ancient dragon of entropy.", xp: 135, gold: 90, items: ["bq_starlight_sealant_charm"], weakCw: ["FEY_ROSE_INTACT"] },
        choices: [
          { t: "Pour the Starlight Tincture and Etheric Sealant into the binding circle!", to: 4 }
        ]
      },
      4: {
        zone: "Bastion of Dreamsedge • Glass Dome",
        title: "The Prison Holds",
        text: "Blinding starlight floods the chamber! The World-Eater's roar fades back into sealed slumber, and High Warden Mirasha bows deeply in gratitude.",
        onEnter: { healHp: 10, msg: "Nephrus shares restorative alchemical draughts (+10 HP)!" },
        choices: [
          { t: "Set sail aboard the Fey Rose back to the Council of the Infinite Eclipse!", to: 5 }
        ]
      },
      5: {
        zone: "Council of the Infinite Eclipse",
        title: "Warden's Commendation",
        text: "The arcane council rewards your speed and resolve with gold and rare starlight wards.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Savior of Dreamsedge",
        text: "You sealed the Bastion of Dreamsedge and kept the World-Eater chained in the Void!",
        ending: { type: "true", title: "Warden of the Starlight Seal", xp: 165, gold: 150, trophy: "Vial of Starlight Tincture" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. SHADOWS OF THE DUSK QUEEN (6 PAGES • LV 8)
  // ==========================================================
  bk_b12_dusk_queen: {
    id: "bk_b12_dusk_queen",
    title: "Shadows of the Dusk Queen",
    subtitle: "The Shifting Wood & The Five Mirror Shards",
    difficulty: "Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Sun-Scarred Desert Scholar (Rusty Flagon Tavern)",
    summary: "Enter an ever-shifting forest of twilight shadows, recover the five shattered shards of the Dusk Queen's enchanted mirror from shadow nymphs and wraiths, and confront the awakening Shadow Fey sovereign atop her stone tower!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Forest of Shifting Shadows",
        title: "The Sun King's Broken Prison",
        safeRetreat: true,
        text: "Towering black-barked trees stretch skyward as living shadows twist around your boots. Long ago, the desert Sun King imprisoned his cruel beloved—the Shadow Fey Dusk Queen—by shattering her arcane mirror into five shards scattered across this haunted wood. Now the seal is failing!",
        choices: [
          { t: "Read the faint solar runes along the dark stream to locate the hidden mirror shards without triggering the nymph's lure.", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 2, fail: 2, passMsg: "Solar glints reveal three shards safely—weakening the Dusk Queen's shadow wards!", failMsg: "The dark waters ripple as a luminous Shadow Nymph rises with an eerie laugh!" }, onPass: { cw: "SOLAR_SHARDS" } },
          { t: "Plunge straight toward the glittering mirror shard embedded in the ancient heart-tree!", to: 2 }
        ]
      },
      2: {
        zone: "Twilight Pool & Heart-Tree",
        title: "Shadow Nymph & Mirror Wraiths",
        text: "As you wrench the razor-bright mirror shard from the gnarled bark, cold wraiths pour out of the tree's shadow while a haunting Shadow Nymph weaves blinding twilight illusions from the dark pool!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("shadow_nymph_mirror_wraiths_1g4oeaa"), desc: "Fey water-spirit and necrotic wraiths guarding the shattered mirror.", xp: 265, gold: 150, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["SOLAR_SHARDS"] },
        choices: [
          { t: "Carry the five recovered shards up the winding steps of the Dusk Queen's stone tower!", to: 3 }
        ]
      },
      3: {
        zone: "Dusk Tower • Throne of Twilight",
        title: "The Dusk Queen Awakens",
        text: "Floating amidst a swirling storm of arcane scrolls and velvet shadows, the regal Dusk Queen turns blazing violet eyes upon you. 'You bring me the fragments of my glass—and the scent of the Sun King's betrayal!'",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("the_dusk_queen_1ud9d3i"), desc: "Sovereign Shadow Fey archmage cloaked in twilight wards and ancient magic.", xp: 350, gold: 220, items: ["bq_dusk_queen_mirror_shard"], weakCw: ["SOLAR_SHARDS"] },
        choices: [
          { t: "Reflect the Sun King's lingering light through the five shards to bind her reign forever!", to: 4 }
        ]
      },
      4: {
        zone: "Dusk Tower • Sunlit Spire",
        title: "Dawn Breaks the Shadow Wood",
        text: "Golden shafts of morning sunlight pierce the ancient canopy for the first time in centuries. The Dusk Queen dissolves into drifting silver ash, leaving behind a crown of twilight crystal.",
        onEnter: { healHp: 15, msg: "Warm morning sunlight mends your wounds (+15 HP)!" },
        choices: [
          { t: "Descend from the tower and carry the tale back to Oakhaven!", to: 5 }
        ]
      },
      5: {
        zone: "Edge of the Forest",
        title: "Shadows Lifted",
        text: "The twisting paths straighten beneath clear skies as travelers dare the road once more.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Vanquisher of the Dusk Queen",
        text: "You gathered the five mirror shards and ended the Dusk Queen's dark dominion!",
        ending: { type: "true", title: "Breaker of the Twilight Mirror", xp: 390, gold: 340, trophy: "Shard of the Dusk Mirror" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. EVERYONE LIES (6 PAGES • LV 2)
  // ==========================================================
  bk_b12_zob_everyone_lies: {
    id: "bk_b12_zob_everyone_lies",
    title: "Everyone Lies",
    subtitle: "Free City Alleys • The Missing Tiefling Heir",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Nervous Street Thug Grigori (Rusty Flagon Tavern)",
    summary: "Navigate a tangled noir web across soot-stained alleys as the Spyglass Guild, the Blue House Watch, and the Cloven Nine all hunt for Ilyana—Lord Greymark's secret tiefling daughter!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Free City • Rain-Slicked Dockside",
        title: "Grigori's Desperate Plea",
        safeRetreat: true,
        text: "A bruised street runner named Grigori begs you to find his vanished girlfriend Ilyana before the Blue House Watch or the ruthless Cloven Nine syndicate get to her first. Rumor whispers she is secretly Lord Greymark's illegitimate tiefling daughter!",
        choices: [
          { t: "Bribe Black-Eye the carriage kobold for the true back-alley route to the Silk Scabbard!", badge: "Persuasion DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 2, fail: 2, passMsg: "Black-Eye tips you off to the Cloven Nine's rear watch-post!", failMsg: "Word of your questions leaks straight to the Spyglass Guild!" }, onPass: { cw: "BLACKEYE_TIP" } },
          { t: "March straight into Cloven Nine turf outside the Silk Scabbard!", to: 2 }
        ]
      },
      2: {
        zone: "The Silk Scabbard • Back Alley",
        title: "Cloven Nine Ambush",
        text: "Lantern light glints off brass knuckles and curved blades as Cloven Nine enforcers step out of the fog: 'Walk away from Greymark's girl, stranger, or swim the river in iron boots!'",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("cloven_nine_enforcers_1f48v43"), desc: "Vicious underworld syndicate bruisers guarding the alley.", xp: 75, gold: 45, items: rollRandomLoot(["consumable", "material"], 1, "common"), flee: 1, weakCw: ["BLACKEYE_TIP"] },
        choices: [
          { t: "Track Ilyana's trail to the abandoned riverfront warehouse before Greymark's fixer arrives!", to: 3 }
        ]
      },
      3: {
        zone: "Riverfront Loft • Safe House",
        title: "Lord Greymark's Cleaner",
        text: "Ilyana cowers behind stacked crates as a masked Spyglass assassin moves in to silence the noble scandal permanently! Steel flashes in the dusty loft!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("greymark_s_spyglass_cleaner_zz9ao2"), desc: "Cold-blooded guild assassin hired to erase noble secrets.", xp: 95, gold: 65, items: ["bq_spyglass_noir_cloak"], weakCw: ["BLACKEYE_TIP"] },
        choices: [
          { t: "Smuggle Ilyana safely out of the city under cover of fog!", to: 4 }
        ]
      },
      4: {
        zone: "Lower Docks • Dawn Ferry",
        title: "Out of the Shadows",
        text: "Ilyana presses a pouch of Lord Greymark's hidden hush-gold into your hand before vanishing aboard a river barge with Grigori.",
        onEnter: { healHp: 8, msg: "Safe from the Watch and the gangs (+8 HP)!" },
        choices: [
          { t: "Fade back into the morning crowds.", to: 5 }
        ]
      },
      5: {
        zone: "Free City • Market Square",
        title: "Secrets Kept",
        text: "Both the Blue House Watch and the Cloven Nine leave the alley empty-handed—and wary of your name.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Outwitted the Underworld",
        text: "You outmaneuvered the gangs, the Watch, and a noble house to save Ilyana!",
        ending: { type: "true", title: "Ghost of the Foggy Alleys", xp: 130, gold: 120, trophy: "Greymark Silver Locket" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. RUST (6 PAGES • LV 4)
  // ==========================================================
  bk_b12_zob_rust: {
    id: "bk_b12_zob_rust",
    title: "Rust",
    subtitle: "The Tarnish Markets & The Iron Night-Things",
    difficulty: "Medium",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Shifty Merchant Mister Corpulent (Rusty Flagon Tavern)",
    summary: "Untangle the bitter feud between corrupt Tarnish merchants Mister Corpulent and wererat Master Doldrum, then storm Kaple's abandoned iron workhouse to stop the vengeful clockwork 'night-things'!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Lower City • The Tarnish",
        title: "Two Cowardly Merchants",
        safeRetreat: true,
        text: "Pudgy, scheming Mister Corpulent whispers of hidden treasure inside Kaple's rusted workhouse—if only someone brave would clear out the screeching iron 'night-things' stalking the Tarnish after sundown. Across the street, his sworn rival Master Doldrum watches with twitching, rat-like eyes!",
        choices: [
          { t: "Expose Master Doldrum's wererat spy-ring before entering the workhouse so they can't stab you in the back!", badge: "Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 2, fail: 2, passMsg: "You catch Doldrum's ambushers early and seize their silvered crowbars!", failMsg: "The rival merchant's thugs tail you straight into the iron foundry!" }, onPass: { cw: "SILVER_CROWBARS" } },
          { t: "Break the rusted padlock on Kaple's workhouse and step into the screeching dark!", to: 2 }
        ]
      },
      2: {
        zone: "Kaple's Workhouse • Scrap Yard",
        title: "Wererat Ambush & Clockwork Scraps",
        text: "Master Doldrum's jagged-toothed wererat cutthroats leap from rusted boiler-vats just as animated iron spiders skitter down the chains!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("doldrum_s_wererats_scrap_spiders_17mviqv"), desc: "Treacherous lycanthrope thugs and jagged iron constructs.", xp: 125, gold: 70, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["SILVER_CROWBARS"] },
        choices: [
          { t: "Descend into the main furnace hall where the chief Night-Thing awaits!", to: 3 }
        ]
      },
      3: {
        zone: "Kaple's Workhouse • Furnace Core",
        title: "The Vengeful Night-Thing",
        text: "Red-hot gears grind inside a towering, rusted iron horror stitched together from betrayed gearwork! Its screeching blade-arms swing through clouds of orange oxide dust!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("the_iron_night_thing_1v9pw2d"), desc: "Vengeful clockwork monstrosity hunting its master's betrayers.", xp: 170, gold: 110, items: ["bq_kaple_oxide_gauntlets"], weakCw: ["SILVER_CROWBARS"] },
        choices: [
          { t: "Shut down the foundry core and claim Kaple's hidden strongbox!", to: 4 }
        ]
      },
      4: {
        zone: "The Tarnish • Dawn Market",
        title: "A Quiet Foundry",
        text: "Both Corpulent and Doldrum pale when you march out with the deactivated Night-Thing's core, hastily paying their promised gold rather than cross you.",
        onEnter: { healHp: 10, msg: "Oil and bandages patch up the foundry scratches (+10 HP)!" },
        choices: [
          { t: "Pocket the merchants' coin and leave the Tarnish behind.", to: 5 }
        ]
      },
      5: {
        zone: "Lower City Square",
        title: "No More Screams at Night",
        text: "Lantern-bearers walk the Tarnish without fear once again.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Breaker of the Iron Night-Things",
        text: "You ended the terror of Kaple's workhouse and bested the Tarnish's crooked merchants!",
        ending: { type: "true", title: "Scourge of the Rusted Foundry", xp: 205, gold: 185, trophy: "Rusted Clockwork Heart" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. THE FISH AND THE ROSE (6 PAGES • LV 5)
  // ==========================================================
  bk_b12_zob_fish_rose: {
    id: "bk_b12_zob_fish_rose",
    title: "The Fish and the Rose",
    subtitle: "Kobold Ghetto & Cartways Painting Heist",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Fast-Talking Fixer Ziv the Sly (Rusty Flagon Tavern)",
    summary: "Take Ziv the Sly's lucrative heist to steal a precognitive painting from Lord Greymark—surviving Scaler's Alley in the Kobold Ghetto, Slinger's Ambush Gang, and a Cartways barghest crew!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Kobold Ghetto • Scaler's Alley",
        title: "Easy Money, Real Easy",
        safeRetreat: true,
        text: "Ziv the Sly offers a fat purse to lift a mysterious prophetic painting—'The Fish and the Rose'—right out from under Lord Greymark's nose. The only unguarded route runs through Scaler's Alley and down into the pitch-black Cartways!",
        choices: [
          { t: "Outsmart Slinger's Ambush Gang by tossing spiced jerky to Scaler's giant monitor lizards!", badge: "Stealth DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 2, fail: 2, passMsg: "The lizards scramble after the bait, clearing your sprint into the Cartways hatch!", failMsg: "Slinger's ambushers whistle from the rooftops as the lizards lunge!" }, onPass: { cw: "LIZARD_DISTRACTION" } },
          { t: "Push straight through Scaler's Alley with weapons bared!", to: 2 }
        ]
      },
      2: {
        zone: "The Cartways • Smuggler Tunnels",
        title: "The Barghest Gang",
        text: "Beneath the cobblestone streets, glowing eyes flare in the soot-choked tunnels! A ferocious gang of goblin-shaped Barghests claims toll over the secret cellar stair beneath Greymark's vault!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("cartways_barghest_pack_19wy1cp"), desc: "Shape-shifting fiendish hounds ruling the under-city tunnels.", xp: 150, gold: 85, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["LIZARD_DISTRACTION"] },
        choices: [
          { t: "Crack the cellar vault and lift the precognitive painting before Greymark's guardian strikes!", to: 3 }
        ]
      },
      3: {
        zone: "Greymark Manor • Private Gallery",
        title: "The Living Canvas & Vault Warden",
        text: "Paint ripples across 'The Fish and the Rose', showing flashes of your own next move! Lord Greymark's arcane vault-captain and animated blade-wardens rush in to cut you down!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("greymark_s_vault_warden_pfvn0j"), desc: "Spell-armored house captain protecting the precognitive painting.", xp: 200, gold: 130, items: ["bq_rose_precog_brooch"], weakCw: ["LIZARD_DISTRACTION"] },
        choices: [
          { t: "Roll the enchanted canvas into your tube and vanish through the Cartways to meet Ziv!", to: 4 }
        ]
      },
      4: {
        zone: "The Silk Scabbard • Back Booth",
        title: "Delivering the Prize",
        text: "Beetle the busboy nods you into a shadowed booth where Ziv the Sly and his veiled patron count out heavy stacks of gold sovereigns.",
        onEnter: { healHp: 12, msg: "A stiff drink and clean bandages steady your nerves (+12 HP)!" },
        choices: [
          { t: "Collect your cut and slip into the night.", to: 5 }
        ]
      },
      5: {
        zone: "Free City Rooftops",
        title: "Clean Getaway",
        text: "By morning, Lord Greymark's guards are still scratching their heads over an empty frame.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Master of the Cartways Heist",
        text: "You pulled off the Fish and the Rose heist without leaving a trace!",
        ending: { type: "true", title: "Phantom of the Cartways", xp: 240, gold: 230, trophy: "Ziv's Silver Lockpick" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. THE FIRST LAB (6 PAGES • LV 7)
  // ==========================================================
  bk_b12_zob_first_lab: {
    id: "bk_b12_zob_first_lab",
    title: "The First Lab",
    subtitle: "The Dragged Woman & Kovac's Sealed Cartways",
    difficulty: "Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Guildmaster Orlando's Messenger (Rusty Flagon Tavern)",
    summary: "Bargain with the eerie Dragged Woman for passage into a long-sealed wing of the Cartways, outfight gearforged assassins, and recover inventor Kovac's forbidden diary from the First Lab!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Gear District • Sealed Cartways Gate",
        title: "Buried History of the Revolt",
        safeRetreat: true,
        text: "Eighty years ago, the gearforged helped liberate the Free City—but Guildmaster Orlando whispers that inventor Kovac's stolen diary reveals dark secrets about the very first prototypes! To reach the hidden lab, you must first bargain with the ghostly Dragged Woman of the under-streets.",
        choices: [
          { t: "Offer the Dragged Woman an honest memory of the Revolt to earn safe passage past the clockwork traps!", badge: "History DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 2, fail: 2, passMsg: "The Dragged Woman murmurs the forgotten gear-passphrase, disarming the entry turrets!", failMsg: "She laughs coldly and points you toward the ticking death-corridor!" }, onPass: { cw: "DRAGGED_WOMAN_BOON" } },
          { t: "Force open the rusted bulkhead into Kovac's hidden tunnel!", to: 2 }
        ]
      },
      2: {
        zone: "Hidden Cartways • Prototype Corridor",
        title: "Gearforged Assassins",
        text: "Silent, obsidian-plated gearforged assassins drop from overhead steam pipes—sent to make sure Kovac's secrets never see daylight!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("obsidian_gearforged_assassins_19x4qz5"), desc: "Whisper-quiet clockwork killers armed with spring-loaded blades.", xp: 225, gold: 130, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["DRAGGED_WOMAN_BOON"] },
        choices: [
          { t: "Breach the brass vault door of Kovac's First Lab!", to: 3 }
        ]
      },
      3: {
        zone: "Kovac's First Lab • Soul-Forge",
        title: "The Diary Thief & Prototype Zero",
        text: "Among cracked soul-gems and hissing brass coils, the masked diary thief awakens Kovac's towering, deranged first prototype—an unstable iron juggernaut crackling with blue lightning!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("prototype_zero_the_diary_thief_eia1ba"), desc: "Unstable soul-forged titan defending Kovac's forbidden lab.", xp: 300, gold: 185, items: ["bq_kovac_soul_lens"], weakCw: ["DRAGGED_WOMAN_BOON"] },
        choices: [
          { t: "Seize Kovac's leather-bound diary and seal the soul-forge!", to: 4 }
        ]
      },
      4: {
        zone: "Gearworkers' Guildhall",
        title: "Secrets Safely Kept",
        text: "Guildmaster Orlando exhales sharply as you hand over the intact diary, ensuring public trust in the city's gearforged protectors remains unbroken.",
        onEnter: { healHp: 14, msg: "Guild healers mend your armor and wounds (+14 HP)!" },
        choices: [
          { t: "Accept the Guild's rich reward.", to: 5 }
        ]
      },
      5: {
        zone: "Clockwork Plaza",
        title: "The Gears Turn On",
        text: "Above ground, the great clocktower chimes noon—none the wiser to the ghosts sleeping beneath.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Keeper of the First Lab",
        text: "You recovered Kovac's diary and laid Prototype Zero to rest!",
        ending: { type: "true", title: "Guardian of the First Lab", xp: 340, gold: 295, trophy: "Kovac's Brass Master Key" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. REBUILDING A GOOD MAN (6 PAGES • LV 9)
  // ==========================================================
  bk_b12_zob_rebuilding_man: {
    id: "bk_b12_zob_rebuilding_man",
    title: "Rebuilding a Good Man",
    subtitle: "Midnight Race • Black Lotus to Hommal's Rooftop",
    difficulty: "Deadly",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Steward Michul at the Docks (Rusty Flagon Tavern)",
    summary: "Race against dawn to transfer dying philanthropist Heet Nul's soul into a gearforged body—ambushing foreign thieves at the Black Lotus, grabbing gearsmith Shean Dulak from the Silk Scabbard, and raiding Hommal's botanical rooftop!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Lower City • The Black Lotus",
        title: "One Night Left to Live",
        safeRetreat: true,
        text: "Harbor mist drapes the cobblestones as Steward Michul presses a heavy brass pocketwatch into your hand. Kindly philanthropist Heet Nul will die before sunrise unless three impossible errands finish tonight: recover a stolen gearforged chassis from foreign smugglers at the Black Lotus, haul master gearsmith Shean Dulak out of the Silk Scabbard tavern, and seize rare soul-binding oils from Hommal's guarded botanical gala!",
        choices: [
          { t: "Strike a quiet accord with the Painted Man's doormen at the Black Lotus to corner the chassis-thieves cleanly.", badge: "Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 2, fail: 3, passMsg: "Coin and a nod from the Painted Man open the back courtyard—letting you pack the chassis without tipping off Remmee's spies!", failMsg: "Spies in the smokehouse spot you at the doorway—a shrill whistle alerts greedy grandson Remmee's street crew!" }, onPass: { cw: "PAINTED_MAN_PASS" } },
          { t: "Slip across the slick slate eaves above the Black Lotus crate-yard to drop onto the wagon.", badge: "Stealth DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 2, fail: 3, passMsg: "Lowering from the rafters, you snag the crated brass chassis and vanish down the fog-bound dock alley!", failMsg: "Loose roof tiles clatter into the yard—bells ring down the Silk Scabbard lane!" }, onPass: { cw: "CHASSIS_SECURED" } },
          { t: "Kick in the Black Lotus side door and haul the gearforged body out by force!", to: 3 }
        ]
      },
      2: {
        zone: "The Silk Scabbard • Velvet Parlor",
        title: "The Drunken Gearsmith",
        text: "With the brass chassis stowed in Michul's covered handcart, you slip inside the Silk Scabbard and hoist sleepy master gearsmith Shean Dulak out of a velvet booth before he can order another flagon. Out in the street, lanterns swing wildly—Remmee's hired killers are scouring the corner!",
        choices: [
          { t: "Duck through the tavern's narrow laundry chute to bypass Remmee's alley ambush!", reqCw: "CHASSIS_SECURED", to: 4 },
          { t: "Dash straight out the front doors with Shean Dulak over your shoulder to clear the street!", to: 3 }
        ]
      },
      3: {
        zone: "The Silk Scabbard • Street Chase",
        title: "Remmee's Bully Boys",
        text: "Balancing groggy Shean Dulak against a lamppost, you are boxed in by greedy grandson Remmee's hired street-killers—clanking steel and grinning coldly under the gas-lamps, determined to collect Heet Nul's fortune by sunrise!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("remmee_s_hired_killers_15drwpi"), desc: "Well-paid urban mercenaries sent to ensure Heet Nul dies tonight.", xp: 300, gold: 175, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["PAINTED_MAN_PASS"] },
        choices: [
          { t: "Cut through the fog-shrouded service stairs toward Hommal's rooftop conservatory!", to: 4 }
        ]
      },
      4: {
        zone: "Hommal's Conservatory • Skylight Terrace",
        title: "Glass Above the Midnight City",
        text: "Two hours left till sunrise. High above the marble avenues glows Hommal's glass botanical rooftop—lush with exotic night-blooms and warm sulfur lamps. Shean Dulak splashes cold fountain water over his face and pockets a restorative draught while pointing at two sealed brass valves beside the conservatory dome.",
        onEnter: { healHp: 16, msg: "Shean Dulak shares a sobering tonic on the terrace (+16 HP)!" },
        choices: [
          { t: "[Firebolt] Crisp the carnivorous vine-clusters sprouting beside the central cistern!", reqSpell: "Firebolt", onPass: { cw: "VINES_SCORCHED" }, to: 5 },
          { t: "Cut the fragrant sleep-pollen sacs from the moon-orchids to sedate the rooftop beasts.", badge: "Herbalism DC 15", check: { stat: "arcana", skill: "Herbalism", dc: 15, pass: 5, fail: 6, passMsg: "Pale silver pollen drifts across the planters—wilting the snapping vine horrors!", failMsg: "The orchid pods burst too loud—green tendrils lash down from the rafters!" }, onPass: { cw: "VINES_SCORCHED" } },
          { t: "Jam the conservatory's arcane sprinkler-ward before stepping beneath the glass dome.", badge: "Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 5, fail: 6, passMsg: "Click! The pressure runes go dark, stalling the Conservatory Warden's armor!", failMsg: "Brass pins shear off—alarms chime across the moonlit glasshouse!" }, onPass: { cw: "WARD_STALLED" } },
          { t: "Crash straight through Hommal's moonlit conservatory doors for the golden oils!", to: 6 }
        ]
      },
      5: {
        zone: "Shattered Glasshouse Walk",
        title: "Pollen & Sparks",
        text: "Your sabotage tears straight through the conservatory's defenses! Smoke and silver pollen curl under the glass dome while the towering Conservatory Warden gears down in stuttering fits.",
        onEnter: { cw: "VINES_SCORCHED", msg: "The Conservatory Warden and vine horrors are weakened!" },
        choices: [
          { t: "Rush the botanical plinth to claim the golden soul-binding oils!", to: 6 }
        ]
      },
      6: {
        zone: "Hommal's Botanical Rooftop",
        title: "Guardian of the Glass Conservatory",
        text: "Exotic carnivorous vines whip from crystal planters as Hommal's arcane Conservatory Warden and Remmee's last elite enforcer lunge across the wet flagstones to bar your escape with the golden oils!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("conservatory_warden_vine_horrors_imf0ij"), desc: "Enchanted rooftop guardian and venomous botanical beasts.", xp: 385, gold: 240, items: ["bq_hommal_botanical_vial"], weakCw: ["PAINTED_MAN_PASS", "VINES_SCORCHED", "WARD_STALLED"] },
        choices: [
          { t: "Snatch the sealed golden oil decanter and inspect Hommal's private reagent cabinet!", to: 7 }
        ]
      },
      7: {
        zone: "Rooftop Plinth",
        title: "The Apothecary's Safebox",
        text: "Mounted below the botanical bell-jar sits a velvet-lined reagent cabinet gleaming with amber alchemical oils and minted merchant marks.",
        choices: [
          { t: "Trace the counter-seal cleanly to unlock the bonus reagents without shattering the glass.", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 8, fail: 8, passMsg: "The crystal clasp parts softly—yielding Alchemical Oil and 70 GP in guild notes!", failMsg: "The lock snaps shut tight—there is no time to lose before dawn breaks over the harbor!" }, onPass: { item: "alchemical_oil", gold: 70 } },
          { t: "Vault straight over the balustrade onto the rooftops and race Michul's cart back to the docks!", to: 8 }
        ]
      },
      8: {
        zone: "Docks Warehouse • Five Minutes to Dawn",
        title: "Sparks & Gear-Grease",
        text: "Pale grey light ribs the eastern harbor mist as you burst into the Nul docks office. Steward Michul swings the oil lamps low while Shean Dulak hands you the copper conductor-rod—every heartbeat counts if Heet Nul's fading spirit is to anchor inside the brass chest!",
        choices: [
          { t: "Steady the brass soul-cradle and channel crisp arcane focus into Dulak's binding needles!", badge: "Arcana / Spirit DC 14", check: { stat: "spirit", skill: "Arcana", dc: 14, pass: 9, fail: 9, passMsg: "Warm golden sparks thread smoothly into the gearforged heart (+12 MP)!", failMsg: "The transfer sputters wildly until Shean jams the final copper pin home just in time!" }, onPass: { healMp: 12 } },
          { t: "Brace the shuddering chassis steady while Shean Dulak drives the binding seal shut!", to: 9 }
        ]
      },
      9: {
        zone: "Nul Company Office • Sunrise",
        title: "A Soul Reborn in Brass",
        text: "With three heartbeats to spare, Shean Dulak locks the soul-gem into place! The brass eyelids snap open to reveal eyes glowing warm amber as Heet Nul draws his first ringing metallic breath—and lets out a booming, tear-filled laugh.",
        onEnter: { healHp: 16, msg: "Heet Nul's grateful household tends every scrape (+16 HP)!" },
        choices: [
          { t: "Watch greedy grandson Remmee's crestfallen arrival at the warehouse doors.", to: 10 },
          { t: "Claim your lavish reward and stroll out onto the sunlit docks.", to: 11 }
        ]
      },
      10: {
        zone: "Free City Docks",
        title: "A Good Man Lives On",
        text: "With his inheritance scheme shattered cleanly before the harbor bells chime six, Remmee slinks back into the fog while the reborn Heet Nul opens his charity vaults and presses a gleaming brass pocketwatch into your coat.",
        choices: [
          { t: "Complete the adventure!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Savior of Heet Nul",
        text: "You beat the sunrise across three districts of midnight intrigue and gave a good man a second life in brass and steel!",
        ending: { type: "true", title: "Architect of a Second Life", xp: 430, gold: 380, trophy: "Heet Nul's Brass Pocketwatch" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. RIPPER (6 PAGES • LV 10)
  // ==========================================================
  bk_b12_zob_ripper: {
    id: "bk_b12_zob_ripper",
    title: "Ripper",
    subtitle: "Blood on the River • The Silk Scabbard Stalker",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Terrified River Watchman (Rusty Flagon Tavern)",
    summary: "Hunt a fiendish serial killer stalking the Free City's riverfront, trace every victim's link to the Silk Scabbard, and confront the infernal devil Xazagra before proprietor Tyron becomes the final sacrifice!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Citadel District • Crime Scene",
        title: "The Red Trail",
        safeRetreat: true,
        text: "Panic grips the riverfront—a gladiator, a courtesan, and a Collegium apprentice have all been brutally slain! Divinations point to a single chilling connection: every victim frequented the Silk Scabbard, and its owner Tyron is marked to die tonight!",
        choices: [
          { t: "Trace the brimstone residue on the apprentice's cloak to expose Xazagra's river-cult hideout!", badge: "Investigation DC 16", check: { stat: "arcana", skill: "Perception", dc: 16, pass: 2, fail: 2, passMsg: "Infernal ash leads you straight to the cultists' ambush positions inside the Scabbard!", failMsg: "The killer's mocking sigil flares red as cult blades strike from the crowd!" }, onPass: { cw: "INFERNAL_TRACE" } },
          { t: "Sprint straight to the Silk Scabbard to guard Tyron before midnight!", to: 2 }
        ]
      },
      2: {
        zone: "The Silk Scabbard • Bloodstained Hall",
        title: "Xazagra's Infernal Cultists",
        text: "Shrieks echo through the velvet-draped hall as red-robed river cultists bar the doors, chanting to summon their master's slaughter-blessing!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("infernal_river_cultists_1kkvkh5"), desc: "Fanatical killers serving the devil Xazagra.", xp: 340, gold: 200, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["INFERNAL_TRACE"] },
        choices: [
          { t: "Burst into Tyron's upstairs gallery where the possessed Ripper raises his hell-forged blade!", to: 3 }
        ]
      },
      3: {
        zone: "Silk Scabbard • Upper Gallery",
        title: "Xazagra the Ripper",
        text: "A hollow-eyed river captain splits open in a burst of sulfurous flame as the terrible devil Xazagra manifests in full infernal glory—claws dripping crimson hellfire!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("xazagra_the_infernal_ripper_tppmk1"), desc: "Sadistic devil possessing a river captain to bathe the city in blood.", xp: 450, gold: 280, items: ["bq_xazagra_hell_blade"], weakCw: ["INFERNAL_TRACE"] },
        choices: [
          { t: "Banish Xazagra back to the Nine Hells and pull Tyron to safety!", to: 4 }
        ]
      },
      4: {
        zone: "Riverfront Quay • Dawn",
        title: "The Nightmare Ends",
        text: "With a final shriek, Xazagra's smoking carcass dissolves into brimstone ash. Tyron and the riverfolk weep with relief as the streets fall safe once more.",
        onEnter: { healHp: 18, msg: "Tyron's grateful healers tend your burns and cuts (+18 HP)!" },
        choices: [
          { t: "Claim the city's bounty on the Ripper.", to: 5 }
        ]
      },
      5: {
        zone: "Citadel Square",
        title: "Peace Along the River",
        text: "Bells ring out across the river wards—the Ripper's reign of terror is over.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Banisher of the Ripper",
        text: "You unmasked the Silk Scabbard murders and cast the devil Xazagra back to Hell!",
        ending: { type: "true", title: "Hunter of the Infernal Ripper", xp: 485, gold: 430, trophy: "Xazagra's Charred Horn" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. FLESH FAILS (10 PAGES • LV 11)
  // ==========================================================
  bk_b12_zob_flesh_fails: {
    id: "bk_b12_zob_flesh_fails",
    title: "Flesh Fails",
    subtitle: "Lord Streck's Gala & Konrad's Undead Plot",
    difficulty: "Deadly",
    recommendedLevel: 11,
    autoDiscover: false,
    discoverySource: "Steward Hadlen (Rusty Flagon Tavern)",
    summary: "Impersonate vanished nobleman Lord Streck at a glittering political gala for his steward Hadlen, infiltrate the manor's secret embalming cellars, free the true Lord Streck, and crush Konrad's undead army before it swallows the city!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Streck Estate • Grand Ballroom",
        title: "Playing the Missing Lord",
        safeRetreat: true,
        text: "Crystal chandeliers blaze above a waltzing crowd of silk-clad nobles, yet Steward Hadlen's hands tremble as he straightens your borrowed velvet mantle. Lord Streck vanished two nights ago—and across the marble floor, rival nobleman Konrad glides toward you with two silver goblets of spiced wine and a cold, measuring smile.",
        choices: [
          { t: "Hold court flawlessly in disguise to bait Konrad into revealing his hidden cellar!", badge: "Persuasion DC 16", check: { stat: "spirit", skill: "Persuasion", dc: 16, pass: 7, fail: 7, passMsg: "Konrad slips up over spiced wine, betraying the secret wine-cellar latch (GALA_RUSE)!", failMsg: "Konrad's eyes narrow at your cadence—he signals his silent footmen toward the lower stairs!" }, onPass: { cw: "GALA_RUSE", xp: 60 } },
          { t: "Study Konrad's gloved cuffs and whispered servant signals from behind your goblet.", badge: "Perception DC 15", check: { stat: "spirit", skill: "Perception", dc: 15, pass: 7, fail: 7, passMsg: "You spot pale grave-dust on his velvet hem and trace his courier to the cellar door (GALA_RUSE)!", failMsg: "The glittering crowd masks his movements, though you still spot the cellar stairs." }, onPass: { cw: "GALA_RUSE", xp: 50 } },
          { t: "Slip quietly away from the ballroom toward the manor's forbidden sub-cellars.", to: 7 }
        ]
      },
      2: {
        zone: "Streck Sub-Cellars • Charnel Gallery",
        title: "Konrad's Undead Vanguard",
        text: "Directly beneath the muffled violins of the ballroom stands a vaulted brick gallery packed with silent, waiting death. Plate-armored wights and hulking stitched flesh-golems lock shields in eerie discipline—the secret vanguard meant to seize the city at midnight!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("konrad_s_wights_flesh_golem_1lnxx38"), desc: "Necromantic honor guard protecting the secret charnel lab.", xp: 380, gold: 230, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 7, weakCw: ["GALA_RUSE", "MYRRH_RUINED"] },
        choices: [
          { t: "Kick open the iron sanctum door to confront Konrad beside Linnea's bier!", to: 3 }
        ]
      },
      3: {
        zone: "Necromantic Sanctum • Linnea's Bier",
        title: "Konrad the Necromancer",
        text: "Cold blue braziers ring a pale crystal sarcophagus holding the preserved spirit of Linnea. Rising from beside the bier, mad necromancer Konrad hoists a jagged staff of blackened bone! 'Flesh fails, Streck—only undeath endures! Tonight the whole city learns the truth!'",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("konrad_lord_of_failing_flesh_13d0vua"), desc: "Obsessed noble necromancer commanding an army of the dead.", xp: 510, gold: 320, items: ["bq_konrad_soul_signet"], weakCw: ["GALA_RUSE", "MYRRH_RUINED", "LINNEA_LOCKET"] },
        choices: [
          { t: "Shatter Konrad's bone staff, lay Linnea to peaceful rest, and secure the manor!", to: 4 }
        ]
      },
      4: {
        zone: "Streck Estate • Quiet Courtyard",
        title: "The City Spared",
        text: "As Konrad's staff snaps, the crystal bier dims with a gentle sigh and every waiting undead soldier below collapses into silent dust. Freed and deeply humbled, Lord Streck honors Hadlen's pledge while his estate clerics tend your wounds (+20 HP).",
        onEnter: { healHp: 20, msg: "Streck's private clerics restore your vigor (+20 HP)!" },
        choices: [
          { t: "Depart the estate before morning gossip sweeps the Noble Quarter.", to: 5 }
        ]
      },
      5: {
        zone: "Noble Quarter",
        title: "Crisis Averted",
        text: "Golden dawn breaks over slate roofs and quiet cobbled avenues. Bakers open their shutters and guards change the watch, never guessing how close a silent undead army stood beneath the city's finest ballroom.",
        choices: [
          { t: "Return to Oakhaven with Lord Streck's gratitude!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Shatterer of the Charnel Plot",
        text: "You rescued Lord Streck, granted Linnea peaceful rest, and crushed Konrad's undead conquest before it could begin!",
        ending: { type: "true", title: "Breaker of the Charnel Gala", xp: 545, gold: 490, trophy: "Lord Streck's Ruby Seal" },
        choices: []
      },
      7: {
        zone: "Wine-Cellar Passage",
        title: "Beneath the Violins",
        text: "A hidden brick archway behind the vintage racks opens onto a chill subterranean landing smelling of cold stone and bitter embalming myrrh. To the left, green lantern-light leaks from Konrad's Embalming Room; to the right, muffled knocking echoes from a locked Servants' Holding Cell; ahead, heavy steel doors guard the Charnel Gallery.",
        choices: [
          { t: "Slip into Konrad's Embalming Room to sabotage his necromantic stores.", to: 8 },
          { t: "Investigate the locked Servants' Holding Cell to the right.", to: 9 },
          { t: "Push straight through the steel doors into the Charnel Gallery!", to: 2 }
        ]
      },
      8: {
        zone: "Embalming Room",
        title: "Vials of Black Myrrh",
        text: "Slate worktables gleam with silver scalpels, stitched surgical ledgers, and bubbling glass carboys of black myrrh—the necromantic reagent animating Konrad's undead vanguard.",
        choices: [
          { t: "Neutralize the black-myrrh vats with purifying reagents!", badge: "Herbalism / Arcana DC 16", check: { stat: "arcana", skill: "Herbalism", dc: 16, pass: 7, fail: 7, failDmg: 8, passMsg: "The dark fluid turns chalky and inert—weakening Konrad's creations across the vault (MYRRH_RUINED)!", failMsg: "Caustic embalming fumes sear your eyes and lungs (-8 HP)!" }, onPass: { cw: "MYRRH_RUINED", xp: 70 } },
          { t: "Search Konrad's velvet-lined ledger desk for clues about Linnea.", badge: "Perception DC 15", check: { stat: "spirit", skill: "Perception", dc: 15, pass: 7, fail: 7, passMsg: "You uncover Linnea's silver locket (LINNEA_LOCKET), 110 GP, and a Healing Potion!", failMsg: "Only frantic necromantic sketches clutter the drawers." }, onPass: { cw: "LINNEA_LOCKET", gold: 110, items: ["health_potion"] } },
          { t: "Slip back to the Wine-Cellar Passage.", to: 7 }
        ]
      },
      9: {
        zone: "Servants' Holding Cell",
        title: "The True Lord Streck",
        text: "Peering through a barred iron grate, you spot the real, bruised Lord Streck bound to a chair with silver wire! A faint violet alarm-sigil hums around the cell's lockplate.",
        choices: [
          { t: "Disarm the alarm-sigil and pick the cell lock cleanly!", badge: "Lockpicking / Detect Traps DC 16", check: { stat: "agility", skill: "Lockpicking", dc: 16, pass: 7, fail: 10, failDmg: 8, passMsg: "You free Lord Streck silently—he hands you Linnea's blessed locket (LINNEA_LOCKET) and a Healing Potion before slipping upstairs for the guard!", failMsg: "The violet sigil snaps (-8 HP), summoning liveried undead footmen down the corridor!" }, onPass: { cw: "LINNEA_LOCKET", items: ["health_potion"], xp: 80 } },
          { t: "Wrench the rusted cell-hinge free by sheer strength!", badge: "Might / Athletics DC 16", check: { stat: "might", skill: "Athletics", dc: 16, pass: 2, fail: 10, passMsg: "The door tears free—Streck presses Linnea's locket into your palm (LINNEA_LOCKET) as you charge into the Charnel Gallery!", failMsg: "The iron screeches loud—two undead gala footmen rush in from the shadows!" }, onPass: { cw: "LINNEA_LOCKET", xp: 60 } },
          { t: "Signal Streck to stay quiet until Konrad is defeated.", to: 7 }
        ]
      },
      10: {
        zone: "Holding Cell Alcove",
        title: "Silent Gala Footmen",
        text: "Two pale, red-liveried Undead Gala Footmen glide out of the cellar shadows with concealed silver stilettos to silence any intruder!",
        enemy: { ...window.OAKHAVEN.Bestiary.getEnemy("undead_gala_footmen_1tlffqk"), desc: "Cold-eyed undead servants guarding Konrad's cellar prisoner.", xp: 260, gold: 130, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 7 },
        choices: [
          { t: "Take their iron key, free Lord Streck (LINNEA_LOCKET), and return to the passage.", to: 7, onChoose: { cw: "LINNEA_LOCKET", msg: "Freed Lord Streck and received Linnea's blessed locket (LINNEA_LOCKET)!" } },
          { t: "Free Lord Streck (LINNEA_LOCKET) and charge straight into the Charnel Gallery!", to: 2, onChoose: { cw: "LINNEA_LOCKET", msg: "Freed Lord Streck (LINNEA_LOCKET) and stormed the Charnel Gallery!" } }
        ]
      }
    }
  }
});
