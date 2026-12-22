/* ============================================================
   BOOK QUESTS — BATCH 007 (11 Quests • 6-Part Mega-Campaign + 3-Part Trilogy!)
   Sources:
   - Empire of the Ghouls (Chapters I–VI — Complete 6-Part Campaign!)
   - City of Cats: Three Little Pigs (Completes City of Cats!)
   - Hidden Tomb of Nargoth (Parts I–III — Complete 3-Part Series!)
   - Last Gasp (Complete!)
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. EMPIRE OF THE GHOULS I: DREAD CHAMBERS OF THE UNDERCITY (8 PAGES • LV 2)
  // Part 1 of 6
  // ==========================================================
  bk_b7_eog_1_undercity: {
    id: "bk_b7_eog_1_undercity",
    title: "Empire of the Ghouls I: Dread Chambers of the Undercity",
    subtitle: "Empire of the Ghouls (Part 1 of 6) • Zobeck Catacombs & Temple of Marena",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Desperate Kobold & Zobeck Watch (Rusty Flagon Tavern)",
    summary: "Investigate mysterious disappearances beneath Zobeck's Crown Square, treat with the Court of the Kobold King, descend into the Zobeck Catacombs, and disrupt the darakhul cult inside the hidden Temple of Marena.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Zobeck • Kobold Ghetto",
        title: "The Desperate Kobold",
        safeRetreat: true,
        text: "Citizens south of Crown Square have been vanishing into the night, and angry mobs blame the Kobold Ghetto! A trembling kobold runner grabs your sleeve: 'We didn't take them—pale bone-eaters from the cartways did! Please, speak to the Kobold King before the mob burns us!'",
        choices: [
          { t: "Calm the angry mob and win safe passage to the Court of the Kobold King.", badge: "Persuasion DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 2, fail: 2, passMsg: "The crowd stands down—the Kobold King gifts you a map of the Zobeck Catacombs!", failMsg: "You push past the shouting crowd into the cramped ghetto tunnels." }, onPass: { cw: "KOBOLD_MAP" } },
          { t: "Head straight down the iron cartway grates into the Zobeck Catacombs!", to: 2 }
        ]
      },
      2: {
        zone: "Zobeck Catacombs",
        title: "Cartway Stalkers",
        text: "Damp masonry stretches beneath Zobeck's bustling streets. Snarling bone-pale Ghouls and their iron-shod darakhul scout leap out from behind stacked caskets!",
        enemy: { name: "Undercity Ghoul Scouts", desc: "Flesh-hungry ghouls kidnapping Zobeck citizens for the Imperium.", hp: 24, ac: 11, atk: 4, dmg: 4, undead: true, abilities: ["poison_spit", "cleave"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 55, gold: 25, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["KOBOLD_MAP"] },
        choices: [
          { t: "Follow the crimson wax-drippings to the hidden Temple of Marena!", to: 3 }
        ]
      },
      3: {
        zone: "Temple of Marena",
        title: "Red Sisters & Darakhul",
        text: "Beneath a blood-red mosaic of Marena stands a rogue darakhul envoy of High Priest Radomir Marrowblight, inspecting bound Zobeck prisoners! 'The Creed of All Flesh rises—none shall warn the surface!'",
        enemy: { name: "Darakhul Temple Envoy", desc: "Armored ghoul agent forging an alliance beneath Zobeck.", isBoss: true, hp: 32, ac: 12, atk: 5, dmg: 5, undead: true, abilities: ["soul_drain", "summon_minion", "shield_wall"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 85, gold: 55, items: rollRandomLoot(["weapon", "accessory"], 1, "rare"), weakCw: ["KOBOLD_MAP"] },
        choices: [
          { t: "Free the captive Zobeck citizens and seize the darakhul's coded dispatches!", to: 4 }
        ]
      },
      4: {
        zone: "Temple of Marena",
        title: "Whispers of the Clockwork Oracle",
        text: "The dispatches mention a high-priority hunt for exiled Krakovan Archduke Avgost Walerska—and back above ground, Zobeck's patron goddess Rava's Clockwork Oracle awakens calling your name!",
        onEnter: { healHp: 8, msg: "Rescued the captives and caught your breath (+8 HP)!" },
        choices: [
          { t: "Escort the citizens safely back to Crown Square.", to: 5 }
        ]
      },
      5: {
        zone: "Crown Square",
        title: "Kobolds Vindicated",
        text: "With the real culprits exposed, the Kobold Ghetto is spared and Zobeck's guildmasters pay a handsome bounty.",
        choices: [
          { t: "Prepare for Chapter II: The Holy Robes of Sister Adelind!", to: 6 }
        ]
      },
      6: {
        zone: "Temple of Rava",
        title: "Chapter I Complete",
        text: "The brass gears of the Clockwork Oracle click ominously—the Ghoul Imperium's true plot has only begun.",
        choices: [
          { t: "Unlock Chapter II!", to: 7 }
        ]
      },
      7: {
        zone: "Zobeck Square",
        title: "Girding for the Mountains",
        text: "Your pack is stocked for the mountain road to the Ironcrags.",
        choices: [
          { t: "Complete Chapter I!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Shadow Beneath Zobeck",
        text: "You shattered the Undercity cell! <strong>Empire of the Ghouls II: The Holy Robes of Sister Adelind</strong> is now unlocked!",
        ending: { type: "true", title: "Defender of Zobeck (Empire of Ghouls I)", xp: 125, gold: 115, trophy: "Darakhul Cipher-Scroll" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. EMPIRE OF THE GHOULS II: THE HOLY ROBES OF SISTER ADELIND (8 PAGES • LV 4)
  // Part 2 of 6 (Prerequisite: bk_b7_eog_1_undercity)
  // ==========================================================
  bk_b7_eog_2_sister_adelind: {
    id: "bk_b7_eog_2_sister_adelind",
    reqQuest: "bk_b7_eog_1_undercity",
    title: "Empire of the Ghouls II: The Holy Robes of Sister Adelind",
    subtitle: "Empire of the Ghouls (Part 2 of 6) • Ironcrags, Jozht & Castle Orzelbirg",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Unlocks after Empire of the Ghouls I",
    summary: "Heed the Clockwork Oracle of Rava, cross the mountain road through the Black Canton to find exiled Archduke Avgost Walerska, outwit darakhul spymaster Vukas Shroudson, and storm Castle Orzelbirg for the Holy Robes of Sister Adelind!",
    totalPages: 8,
    pages: {
      1: {
        zone: "Ironcrags • Black Canton",
        title: "The Clockwork Oracle's Charge",
        safeRetreat: true,
        text: "Rava's Clockwork Oracle warned that darakhul High Priest Radomir Marrowblight seeks the royal blood of Archduke Avgost Walerska! Crossing the mountain road to the dwarven Black Canton and Free City of Jozht, you learn spymaster Vukas Shroudson's agents are closing in on the Archduke—and the sacred Holy Robes of Sister Adelind inside dread Castle Orzelbirg!",
        choices: [
          { t: "Secure shelter for Archduke Avgost at Jozht's Temple of the Shield Maiden first!", to: 2, onChoose: { cw: "AVGOST_SHELTERED", healHp: 10, msg: "Shielded Archduke Avgost in Jozht and rested (+10 HP)!" } },
          { t: "March straight across the haunted Ruins of Yarosbirg toward Castle Orzelbirg!", to: 2 }
        ]
      },
      2: {
        zone: "Ruins of Yarosbirg",
        title: "Vampire & Ghoul Skirmishers",
        text: "Beneath storm-torn battlements in conquered Krakovar, undead patrols serving Vukas Shroudson ambush you among the shattered stone walls!",
        enemy: { name: "Krakovar Undead Patrol", desc: "Darakhul scouts and vampire thralls hunting royal survivors.", hp: 40, ac: 13, atk: 6, dmg: 7, undead: true, abilities: ["cleave", "soul_drain"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 105, gold: 50, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["AVGOST_SHELTERED"] },
        choices: [
          { t: "Scale the crags to the Dread Fortress of Castle Orzelbirg!", to: 3 }
        ]
      },
      3: {
        zone: "Castle Orzelbirg • Upper Tower",
        title: "Spymaster Vukas Shroudson",
        text: "Inside the towering chapel of Castle Orzelbirg, darakhul spymaster Vukas Shroudson stands over the reliquary holding the Holy Robes of Sister Adelind! 'Avgost's blood will unlock the Hunger God's secret—you are too late!'",
        enemy: { name: "Vukas Shroudson, Darakhul Spymaster", desc: "Cunning undead lieutenant of Radomir Marrowblight.", isBoss: true, hp: 48, ac: 14, atk: 7, dmg: 8, undead: true, abilities: ["poison_spit", "soul_drain", "summon_minion"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 155, gold: 100, items: ["bq_adelind_holy_robes"], weakCw: ["AVGOST_SHELTERED"] },
        choices: [
          { t: "Reclaim the Holy Robes of Sister Adelind and escape Castle Orzelbirg!", to: 4 }
        ]
      },
      4: {
        zone: "Free City of Jozht",
        title: "Omen From the North",
        text: "Delivering the Holy Robes to the Temple of the Shield Maiden strengthens Jozht's wards—yet haunted dwarves arrive from across the Nieder Strait whispering of Ragnarok and an unholy Blood Marriage!",
        choices: [
          { t: "Prepare for Chapter III: The Blood Marriage!", to: 5 }
        ]
      },
      5: {
        zone: "Temple of the Shield Maiden",
        title: "Archduke's Gratitude",
        text: "Archduke Avgost Walerska thanks you solemnly as priests bless your northern voyage.",
        choices: [
          { t: "Unlock Chapter III!", to: 6 }
        ]
      },
      6: {
        zone: "Mountain Road",
        title: "Chapter II Complete",
        text: "Vukas Shroudson is beaten, yet the Creed of All Flesh turns its gaze northward.",
        choices: [
          { t: "Advance to Chapter III!", to: 7 }
        ]
      },
      7: {
        zone: "Harbor of the North",
        title: "Boarding the Longship",
        text: "Cold salt winds fill the sails bound for Huldramose.",
        choices: [
          { t: "Complete Chapter II!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Bearer of Sister Adelind's Robes",
        text: "Castle Orzelbirg's reliquary is reclaimed! <strong>Empire of the Ghouls III: The Blood Marriage</strong> is now unlocked!",
        ending: { type: "true", title: "Champion of Castle Orzelbirg (Empire of Ghouls II)", xp: 185, gold: 170, trophy: "Vukas Shroudson's Signet" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. EMPIRE OF THE GHOULS III: THE BLOOD MARRIAGE (11 PAGES • LV 6)
  // Part 3 of 6 (Prerequisite: bk_b7_eog_2_sister_adelind) (Enriched Pass 1)
  // ==========================================================
  bk_b7_eog_3_blood_marriage: {
    id: "bk_b7_eog_3_blood_marriage",
    reqQuest: "bk_b7_eog_2_sister_adelind",
    title: "Empire of the Ghouls III: The Blood Marriage",
    subtitle: "Part 3 of 6 • Huldramose, Nordheim & The Midnight Temple",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Unlocks after Empire of the Ghouls II",
    summary: "Answer the Spear Maidens' plea in the Northlands, raid the Ragnarok Cultists after the Memorial Feast of Randgrid Ironeyes, brave the Cursed Multitude across Nordheim's glaciers, and shatter the unholy Blood Wedding at the Midnight Temple!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Huldramose • Memorial Hall",
        title: "The Spear Maidens' Plea",
        safeRetreat: true,
        text: [
          "Horn-cups of spiced mead clatter across the long tables of Huldramose as the Spear Maidens honor fallen champion Randgrid Ironeyes. Amid the solemn dirges, Shield-Captain Brynhild unrolls a frost-rimed chart of Nordheim before you.",
          "<em>'Three dark cabals have joined hands,'</em> she warns darkly. <em>'The Creed of All Flesh, the Red Sisters of Marena, and the Night Cauldron of Chernobog gather at the Midnight Temple for a Blood Marriage—binding vampire and ghoul deities to snuff out the northern sun!'</em>"
        ],
        choices: [
          { t: "Raid the Ragnarok Cultists' bonfire camp outside Huldramose first to cut off their tomb-dust supply sleds!", to: 2 },
          { t: "Seek a blessing of consecrated sun-oil from the Spear Maidens' runecaster before sailing north.", badge: "Lore / Persuasion DC 13", check: { stat: "spirit", skill: "Arcana", dc: 13, pass: 3, fail: 3, passMsg: "The runecaster anoints your weapon with gleaming sun-oil (+6 HP) that burns undead flesh!", failMsg: "The gale rises too fast for the full rite—you hurry aboard the longship." }, onPass: { cw: "SUN_OIL", healHp: 6 } },
          { t: "Board a fast longship immediately and race the rising blood-moon to Nordheim!", to: 3 }
        ]
      },
      2: {
        zone: "Outskirts of Huldramose • Bonfire Camp",
        title: "The Ragnarok Supply Sleds",
        text: "Beside a roaring pyre of whale-oil and black iron, hooded Ragnarok Cultists lash sealed amphorae of consecrated tomb-dust onto bone-runner sleds bound for Nordheim. Ruining this shipment will leave the Midnight Temple short-handed!",
        choices: [
          { t: "Slip into the camp, overturn the whale-oil casks, and scatter the cultists in a sudden ambush!", badge: "Stealth / Athletics DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 3, fail: 3, failDmg: 4, passMsg: "Whoosh! The sleds erupt in green flame—you pocket 35 GP in raid-silver and sprint for the docks!", failMsg: "A cult spear grazes your ribs (-4 HP) as you kick over the oil casks, still torching their sleds!" }, onPass: { cw: "RAGNAROK_RAIDED", gold: 35 }, onFail: { cw: "RAGNAROK_RAIDED" } },
          { t: "Ignite the whale-oil casks from the snowy ridge with Firebolt!", badge: "Firebolt", reqSpell: "Firebolt", to: 3, onChoose: { cw: "RAGNAROK_RAIDED", msg: "A booming fireball turns the Ragnarok sleds to ash—Nordheim's garrison will be sorely weakened!" } }
        ]
      },
      3: {
        zone: "Nordheim Coast • Glacier Canyon",
        title: "The Cursed Multitude",
        text: "Your longship grinds onto black volcanic ice beneath a bruised, crimson-rimmed sky. Blocking the narrow glacier canyon to the obsidian arches of the Midnight Temple marches the <strong>Cursed Multitude</strong>—ranks of frost-rimed ghouls and blood-sworn thralls bearing pale bone lanterns!",
        choices: [
          { t: "Scale the jagged ice-chimney above the canyon to bypass the vanguard and reach the Temple's upper parapet!", badge: "Athletics / Stealth DC 14", check: { stat: "agility", skill: "Athletics", dc: 14, pass: 5, fail: 4, passMsg: "You haul yourself onto the obsidian parapet unseen, looking straight down on the wedding altar!", failMsg: "Brittle ice shears beneath your boots—you slide straight into the vanguard's spears!" } },
          { t: "Raise your weapon and carve a path straight through the Cursed Multitude Vanguard!", to: 4 }
        ]
      },
      4: {
        zone: "Glacier Canyon • Frozen Floor",
        title: "March of the Frozen Dead",
        text: "Bitter sleet lashes your cloak as frost-bitten ghoul legionaries and crimson-veiled thralls surge forward with jagged ice-blades!",
        enemy: { name: "Cursed Multitude Vanguard", desc: "Frost-rimed undead legionaries guarding the canyon to the Blood Marriage.", hp: 52, ac: 14, atk: 7, dmg: 8, undead: true, abilities: ["cleave", "shield_wall"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 150, gold: 70, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["RAGNAROK_RAIDED", "SUN_OIL"] },
        choices: [
          { t: "Press through the shattered canyon toward the obsidian doors of the Midnight Temple!", to: 6 }
        ]
      },
      5: {
        zone: "Midnight Temple • Obsidian Parapet",
        title: "Above the Blood-Lit Nave",
        text: "Crouched beside a shattered rose-window high above the temple nave, you peer down at the unholy wedding below. Directly above the blood-moon altar hangs the Night Cauldron Officiant's massive iron eclipse-brazier, suspended by a single rusted chain!",
        choices: [
          { t: "Sever the iron chain so the flaming eclipse-brazier crashes onto the altar before you leap down!", badge: "Lockpicking / Sleight of Hand DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 7, fail: 6, passMsg: "SNAP! The iron brazier plunges into the altar in a shower of sparks, scattering the officiant and staggering the bridal pair!", failMsg: "The chain jams loudly—red-robed sentries point upward as you drop toward the nave doors!" }, onPass: { cw: "BRAZIER_DROPPED" } },
          { t: "Drop quietly into the side vestry to catch your breath (+8 HP) before crashing the ceremony!", to: 6, onChoose: { healHp: 8, msg: "A quiet moment in the vestry steadies your pulse (+8 HP)!" } }
        ]
      },
      6: {
        zone: "Midnight Temple • Crimson Aisle",
        title: "The Unholy Choir",
        text: "Towering obsidian doors groan wide onto a cathedral of black ice. Along both sides of the crimson aisle, Red Sisters of Marena chant a chilling hymn while bone-armored Darakhul knights cross halberds to bar your approach!",
        choices: [
          { t: "Blast the crimson aisle with Turn Undead to scatter the wedding choir before facing the bridal pair!", badge: "Turn Undead", reqSpell: "Turn Undead", to: 7, onChoose: { cw: "CHOIR_BROKEN", msg: "Blinding radiance scatters the chanting choir—leaving the Blood Bride and Groom exposed!" } },
          { t: "Stride boldly down the crimson aisle and shatter the vows with steel!", to: 7 }
        ]
      },
      7: {
        zone: "The Midnight Temple • Altar",
        title: "The Unholy Vows",
        text: [
          "Beneath an eclipsing blood-moon altar stand the pale <strong>Blood Bride of Marena</strong> and the bone-crowned <strong>Darakhul Groom of Vardesain</strong>, clasping clawed hands over a brimming silver eclipse-chalice!",
          "<em>'By fang and hunger, let eternal night begin!'</em> they hiss in unison, wheeling upon you with unholy fury as you crash their wedding!"
        ],
        enemy: { name: "The Blood Bride & Darakhul Groom", desc: "Vampire priestess of Marena and darakhul priest of Vardesain.", isBoss: true, hp: 68, ac: 15, atk: 8, dmg: 10, undead: true, abilities: ["soul_drain", "nova", "summon_minion", "poison_spit"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 225, gold: 155, items: ["bq_spear_maiden_aegis"], weakCw: ["RAGNAROK_RAIDED", "SUN_OIL", "BRAZIER_DROPPED", "CHOIR_BROKEN"] },
        choices: [
          { t: "Approach the violently pulsing eclipse-chalice still burning atop the altar!", to: 8 }
        ]
      },
      8: {
        zone: "Midnight Temple • Breaking the Seal",
        title: "The Eclipse-Chalice",
        text: "Though the Blood Bride and Darakhul Groom crumble to ash and bone, the silver eclipse-chalice shrieks with trapped twilight magic—threatening to lock Nordheim beneath a permanent veil unless shattered properly!",
        choices: [
          { t: "Invert the Night Cauldron's runes with Arcana/Lore before smashing the chalice to reclaim its light!", badge: "Arcana / Lore DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 9, fail: 9, passMsg: "Pure dawn-light bursts outward (+16 HP), and you salvage 40 GP in uncorrupted silver offerings!", failMsg: "The chalice cracks in a flash of cold mist, breaking the eclipse (+10 HP)!" }, onPass: { healHp: 16, gold: 40 }, onFail: { healHp: 10 } },
          { t: "Bring your weapon crashing down to shatter the eclipse-chalice immediately!", to: 9, onChoose: { healHp: 12, msg: "The silver cup splits in two as golden sunlight pierces the black roof (+12 HP)!" } }
        ]
      },
      9: {
        zone: "Nordheim Coast",
        title: "Dawn Breaks Over the Ice",
        text: "Golden northern sunlight floods the glaciers as the unholy union dissolves! Shield-Captain Brynhild and the Spear Maidens raise a thunderous salute of clashing shields—until a breathless courier boat from Jozht scrapes onto the shingle bearing Queen Urzula's black-waxed seal. Terrible news: while you fought in the North, Radomir Marrowblight's spies kidnapped <strong>Archduke Avgost</strong>!",
        choices: [
          { t: "Board the Spear Maidens' swiftest longship and race south across the Nieder Strait!", to: 10 }
        ]
      },
      10: {
        zone: "Nieder Strait • Longship Deck",
        title: "Queen Urzula's Summons",
        text: "Icy spray lashes the dragon-prow as you read Queen Urzula's urgent dispatch by lantern light. All trails from Kariessen lead straight into the cursed <strong>Catacombs of the Ghul King</strong>—and Archduke Avgost's life hangs by a thread.",
        choices: [
          { t: "Make landfall and prepare for Chapter IV: Catacombs of the Ghul King!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Breaker of the Blood Marriage",
        text: "You shattered the unholy alliance of vampire and ghoul and saved the Northlands from eternal night! <strong>Empire of the Ghouls IV: Catacombs of the Ghul King</strong> is now unlocked on your Quest Board!",
        ending: { type: "true", title: "Shatterer of the Blood Wedding (Part 3 of 6)", xp: 260, gold: 245, trophy: "Shattered Eclipse Ring" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. EMPIRE OF THE GHOULS IV: CATACOMBS OF THE GHUL KING (8 PAGES • LV 8)
  // Part 4 of 6 (Prerequisite: bk_b7_eog_3_blood_marriage)
  // ==========================================================
  bk_b7_eog_4_ghul_king: {
    id: "bk_b7_eog_4_ghul_king",
    reqQuest: "bk_b7_eog_3_blood_marriage",
    title: "Empire of the Ghouls IV: Catacombs of the Ghul King",
    subtitle: "Empire of the Ghouls (Part 4 of 6) • Queen Urzula, Siwal & The Ghul King",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Unlocks after Empire of the Ghouls III",
    summary: "Answer deposed Queen Urzula's urgent plea to rescue Archduke Avgost, travel via Shadow Road to desert Siwal, win the Gravebinders' secret of walking unseen among undead, and conquer the Catacombs of the Ghul King!",
    totalPages: 8,
    pages: {
      1: {
        zone: "Siwal • Grand Necropolis",
        title: "Secret of the Gravebinders",
        safeRetreat: true,
        text: "Queen Urzula revealed that Archduke Avgost was taken to Duke Morreto Lichmark's Pure City of Vandekhul! Following dwarven counsel across a Shadow Road to desert Siwal, the secretive Gravebinders agree to teach you how to walk undetected among darakhul—if you first cleanse the restless Catacombs of the Ghul King!",
        choices: [
          { t: "Study the Gravebinders' funeral wards carefully before descending.", badge: "Arcana / Lore DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 2, fail: 2, passMsg: "You master the Gravebinder incantation—undead guardians hesitate before you!", failMsg: "The desert script is dense, yet you press down into the crypt." }, onPass: { cw: "GRAVEBINDER_WARD" } },
          { t: "Descend immediately into the sandstone vaults of the Ghul King!", to: 2 }
        ]
      },
      2: {
        zone: "Catacomb Level 1 & 2",
        title: "Desert Ghuls & Tomb Guardians",
        text: "Shifting sands spill down ancient stairs as howling Southlands Ghuls and gilded jackal-headed mummies surge out of the burial niches!",
        enemy: { name: "Siwal Necropolis Ghuls", desc: "Ancient desert undead haunting the Ghul King's labyrinth.", hp: 66, ac: 16, atk: 9, dmg: 10, undead: true, abilities: ["poison_spit", "cleave"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 195, gold: 95, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["GRAVEBINDER_WARD"] },
        choices: [
          { t: "Descend into the sunken amphitheater known as The Bowl!", to: 3 }
        ]
      },
      3: {
        zone: "The Bowl",
        title: "The Ancient Ghul King",
        text: "Seated atop a bone-inlaid sandstone dais in The Bowl rises the crowned, emerald-eyed Ghul King! 'Living flesh dares tread my necropolis? Join my eternal court!'",
        enemy: { name: "The Ancient Ghul King", desc: "Formidable desert ghoul monarch guarding the secrets of undeath.", isBoss: true, hp: 84, ac: 16, atk: 10, dmg: 11, undead: true, abilities: ["soul_drain", "seismic_slam", "summon_minion", "shield_wall"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 290, gold: 190, items: ["bq_gravebinder_shroud"], weakCw: ["GRAVEBINDER_WARD"] },
        choices: [
          { t: "Claim the Gravebinder Shroud and learn the hidden passage into the Underworld!", to: 4 }
        ]
      },
      4: {
        zone: "Siwal • Hall of Gravebinders",
        title: "Passage to the Fuligin Realm",
        text: "Honoring their pact, the Gravebinders anoint you with their undead-veiling rites and open the deep fissure descending into the Fuligin Realm—the lightless Underworld of the Ghoul Imperium!",
        onEnter: { healHp: 18, msg: "Anointed by the Gravebinders (+18 HP) for the descent into the Underworld!" },
        choices: [
          { t: "Prepare for Chapter V: Into the Fuligin Realm!", to: 5 }
        ]
      },
      5: {
        zone: "Desert Fissure",
        title: "Eyes on Vandekhul",
        text: "Somewhere leagues below lies Duke Morreto's Pure City of Vandekhul.",
        choices: [
          { t: "Unlock Chapter V!", to: 6 }
        ]
      },
      6: {
        zone: "Siwal Gate",
        title: "Chapter IV Complete",
        text: "With the Gravebinder Shroud, you can walk the Ghoul Imperium's roads.",
        choices: [
          { t: "Advance to Chapter V!", to: 7 }
        ]
      },
      7: {
        zone: "Underworld Threshold",
        title: "Into Darkness",
        text: "You light your lantern and step beneath the world.",
        choices: [
          { t: "Complete Chapter IV!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Conqueror of the Ghul King",
        text: "The Gravebinders' secret is yours! <strong>Empire of the Ghouls V: Into the Fuligin Realm</strong> is now unlocked!",
        ending: { type: "true", title: "Master of Siwal's Catacombs (Empire of Ghouls IV)", xp: 325, gold: 310, trophy: "Golden Mask of the Ghul King" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. EMPIRE OF THE GHOULS V: INTO THE FULIGIN REALM (12 PAGES • LV 10)
  // Part 5 of 6 (Prerequisite: bk_b7_eog_4_ghul_king)
  // ==========================================================
  bk_b7_eog_5_fuligin_realm: {
    id: "bk_b7_eog_5_fuligin_realm",
    reqQuest: "bk_b7_eog_4_ghul_king",
    title: "Empire of the Ghouls V: Into the Fuligin Realm",
    subtitle: "Part 5 of 6 • Narosain the Last King & Dragon Graveyard",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Unlocks after Empire of the Ghouls IV",
    summary: "Traverse the dark Pillars of the Underworld past Lillefor and the Pit of All Flesh, forge an uneasy alliance with exiled ghoul lord Narosain the Last King, and wrest his Staff of the Underworld from cave dragon Gondecap in the Dragon Graveyard!",
    totalPages: 12,
    pages: {
      1: {
        zone: "Pillars of the Underworld • Lillefor Edge",
        title: "The Fuligin Realm",
        safeRetreat: true,
        text: "Miles beneath the sunlit surface, colossal luminous fungal pillars hold up the black stone sky of the Fuligin Realm. Past the lantern-strung kobold trade-bridges of Lillefor, the basalt causeway toward the Pure City of Vandekhul is choked by Iron Ghoul checkpoints and mad Derro of the Withered Hand. A hooded kobold courier named Skrik tugs your sleeve: 'Marching on the Pit of All Flesh is suicide! Seek the hidden bone-court of Narosain, the exiled Last King—he hates Duke Morreto and knows a secret tunnel straight beneath Vandekhul!'",
        choices: [
          { t: "Follow Skrik's fungal ledges to the exiled court of Narosain the Last King.", to: 2 },
          { t: "Scout the Withered Hand's chasm checkpoint from the upper stalactites to flank them!", badge: "Stealth / Perception DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 3, fail: 3, failDmg: 8, passMsg: "You slip along the damp stalactites and drop directly behind their bone-barricade!", failMsg: "Loose scree tumbles into the chasm—derro crossbow bolts graze your cloak (-8 HP)!" }, onPass: { cw: "OUTPOST_FLANKED" } },
          { t: "March boldly down the bone-strewn road straight into the Pit of All Flesh outpost!", to: 3 }
        ]
      },
      2: {
        zone: "Narosain's Hidden Court",
        title: "Bargain With the Last King",
        text: "In a sunken amethyst cavern lit by cold blue braziers, exiled ghoul monarch Narosain the Last King sits upon a cracked obsidian throne, his imperial crown tarnished yet his gaze razor-sharp. 'Morreto Lichmark and Marrowblight think themselves gods,' Narosain rasps. 'Break their Withered Hand patrol and wrest my Staff of the Underworld from the blind cave dragon Gondecap in the Dragon Graveyard—and I will place imperial transit seals and the hidden catacomb map to Vandekhul in your hands!'",
        choices: [
          { t: "Accept Narosain's pact and press him for his whisper-map of Gondecap's blind-spots!", badge: "Persuasion / Spirit DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 3, fail: 3, passMsg: "Narosain respects your nerve and sketches the muffled ash-drifts beneath Gondecap's perch!", failMsg: "Narosain merely waves a clawed hand—'Earn my map in dragon-blood first!'" }, onPass: { cw: "DRAGON_BLINDSPOT" }, onChoose: { cw: "LAST_KING_PACT", msg: "Struck an uneasy pact with Narosain the Last King (LAST_KING_PACT)!" } },
          { t: "Seal the bargain in silence and depart for the Pit of All Flesh chasm.", to: 3, onChoose: { cw: "LAST_KING_PACT", msg: "Struck an uneasy pact with Narosain the Last King (LAST_KING_PACT)!" } }
        ]
      },
      3: {
        zone: "Cult of the Withered Hand",
        title: "Derro & Ghoul Patrol",
        text: "Crazed pale Derro cultists waving notched obsidian blades and armored Iron Ghouls spring from behind the bone-barricades guarding the chasm road!",
        enemy: { name: "Withered Hand Derro & Ghouls", desc: "Mad subterranean cultists and darakhul legion scouts.", hp: 82, ac: 16, atk: 11, dmg: 11, undead: true, abilities: ["poison_spit", "nova"], resist: ["necrotic", "psychic"], vuln: ["radiant", "fire"], xp: 255, gold: 125, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["LAST_KING_PACT", "OUTPOST_FLANKED"] },
        choices: [
          { t: "Search the Withered Hand's bone-shrine for stolen imperial dispatches and supplies.", badge: "Perception / Arcana DC 15", check: { stat: "spirit", skill: "Perception", dc: 15, pass: 4, fail: 5, failDmg: 6, passMsg: "Beneath a skull-altar you find Marrowblight's sealed orders and sonic-phosphorus ampoules!", failMsg: "A trapped bone-needle pricks your palm (-6 HP) as you hurry toward the wyrm-rib bridge." } },
          { t: "Cross the bridge of lashed wyrm-ribs into the colossal Dragon Graveyard.", to: 5 }
        ]
      },
      4: {
        zone: "Withered Hand Shrine",
        title: "Marrowblight's Dispatch",
        text: "Amid the derro cultists' offerings you recover 95 GP in darakhul silver and a wax-sealed scroll from High Priest Radomir Marrowblight ordering the cult to keep Gondecap fed so no rival claims Narosain's Staff. Tucked beside it rest two glass ampoules of volatile sonic-phosphorus chalk—built to overwhelm a sound-hunting cave dragon's senses!",
        onEnter: { gold: 95, cw: "PHOSPHORUS_CHALK", msg: "Recovered 95 GP & sonic-phosphorus ampoules (PHOSPHORUS_CHALK)!" },
        choices: [
          { t: "Cross the wyrm-rib bridge into the echoing Dragon Graveyard.", to: 5 }
        ]
      },
      5: {
        zone: "The Dragon Graveyard • Rib-Cathedral",
        title: "Echoes Among Wyrm-Bones",
        text: "Ribcages of ancient wyrms arch like cathedral naves over a canyon of pale ash and glittering scales. Far below, curled around a humming violet-black staff, sleeps Gondecap—a titanic, eyeless subterranean Cave Dragon whose forked tongue tastes every tremor in the stone!",
        choices: [
          { t: "Use Narosain's whisper-map to creep through the muffled ash-drift right into Gondecap's blind-spot!", reqCw: "DRAGON_BLINDSPOT", badge: "DRAGON_BLINDSPOT", to: 6, onChoose: { cw: "DRAGON_AMBUSHED", msg: "You glide silently through the ash-drift and strike Gondecap's throat-scales before it hears you!" } },
          { t: "Hurl Marrowblight's sonic-phosphorus ampoules against the stone ribs to deafen Gondecap's tremorsense!", reqCw: "PHOSPHORUS_CHALK", badge: "PHOSPHORUS_CHALK", to: 6, onChoose: { cw: "DRAGON_AMBUSHED", msg: "BOOM! Blinding sonic-phosphorus shatters Gondecap's subterranean senses!" } },
          { t: "Step lightly across the deep ash-drifts to catch the sleeping cave dragon unawares!", badge: "Stealth / Agility DC 16", check: { stat: "agility", skill: "Stealth", dc: 16, pass: 6, fail: 6, failDmg: 10, passMsg: "You slip beneath a giant femur and seize the opening strike!", failMsg: "A loose dragon-rib clatters—choking cavern dust blasts across you (-10 HP)!" }, onPass: { cw: "DRAGON_AMBUSHED" } },
          { t: "Strike a wyrm-rib with steel and challenge Gondecap openly!", to: 6 }
        ]
      },
      6: {
        zone: "The Dragon Graveyard",
        title: "Gondecap the Cave Dragon",
        text: "Roaring with a thunder that shakes loose stalactites, the ferocious, blind-scaled Cave Dragon Gondecap uncoils from the wyrm-bones—hoarding Narosain's glowing Staff of the Underworld beneath its obsidian talons!",
        enemy: { name: "Gondecap, Underworld Cave Dragon", desc: "Terrifying subterranean dragon guarding the Staff of the Underworld.", isBoss: true, hp: 106, ac: 17, atk: 12, dmg: 14, abilities: ["breath", "seismic_slam", "cleave", "shield_wall"], resist: ["poison", "acid", "necrotic"], vuln: ["radiant", "cold"], xp: 380, gold: 270, items: ["bq_narosain_underworld_staff"], weakCw: ["LAST_KING_PACT", "DRAGON_AMBUSHED"] },
        choices: [
          { t: "Claim the humming Staff of the Underworld and inspect Gondecap's ash-hoard!", to: 7 }
        ]
      },
      7: {
        zone: "Gondecap's Ash-Hoard",
        title: "Spoils of the Graveyard",
        text: "As the mighty cave dragon collapses across the wyrm-bones, the graveyard falls hushed. Half-buried beneath Gondecap's blackened scales glints an iron-bound strongbox from a vanished dwarven expedition.",
        choices: [
          { t: "Pick the rusted dwarven lock on Gondecap's buried strongbox.", reqSkill: "Lockpicking", badge: "Lockpicking", to: 8, onChoose: { gold: 110, msg: "Popped the dwarven expedition box for 110 GP!" } },
          { t: "Force the heavy iron latch with strength or arcane leverage!", badge: "Might / Arcana DC 15", check: { stat: "might", skill: "Arcana", dc: 15, pass: 8, fail: 8, failDmg: 6, passMsg: "The iron clasp snaps cleanly—yielding 110 GP in dwarven bullion!", failMsg: "A corroded needle-trap nicks your thumb (-6 HP) before the lid gives way." }, onPass: { gold: 110 } },
          { t: "Leave the ash-hoard and carry the Staff back to Narosain's hidden court.", to: 8 }
        ]
      },
      8: {
        zone: "Narosain's Hidden Sanctum",
        title: "Gates of the Pure City",
        text: "True to his cold, aristocratic bargain, Narosain the Last King inclines his tarnished crown as you display the Staff of the Underworld—permitting you to wield its power against Morreto Lichmark while handing over imperial transit seals and the hidden catacomb map leading straight beneath the Pure City of Vandekhul!",
        onEnter: { healHp: 22, restoreMp: 8, msg: "Rested at Narosain's court (+22 HP, +8 MP) and received the Vandekhul transit seals!" },
        choices: [
          { t: "Press Narosain for one final edge: the secret password of Emperor Nicoforus's loyalists inside Vandekhul!", badge: "Persuasion / Spirit DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 9, fail: 10, passMsg: "Narosain smiles thinly and shares the loyalist countersign—plus a war-chest purse!", failMsg: "'Find Nicoforus's faithful yourself,' Narosain murmurs, gesturing toward the shadow tunnel." } },
          { t: "Take the transit seals and descend into the Shadow Tunnel toward Vandekhul.", to: 10 }
        ]
      },
      9: {
        zone: "Narosain's Sanctum",
        title: "The Emperor's Loyalist Sign",
        text: "Narosain's lips curl in a razor smile. 'Tell Emperor Nicoforus's loyalists \"The Pale Crown still bleeds,\" and they will open their hidden armories to you. Take this imperial purse as well—every coin buys another blade against Morreto.' He slides 80 GP in stamped darakhul platinum across the stone table.",
        onEnter: { gold: 80, msg: "Narosain gifts 80 GP and the loyalist countersign for Vandekhul!" },
        choices: [
          { t: "Descend into the Shadow Tunnel beneath the Pure City.", to: 10 }
        ]
      },
      10: {
        zone: "Underworld Causeway",
        title: "Spires of White Bone",
        text: "Stepping onto a high basalt gallery, you behold the breathtaking, terrible silhouette of Vandekhul, the Pure City—spires of bleached white bone rising above torchlit canals, crowned at the center by the towering Bone Cathedral where High Priest Radomir Marrowblight's final ritual is about to begin!",
        choices: [
          { t: "Slip through Narosain's secret catacomb grate toward the Bone Cathedral.", to: 11 }
        ]
      },
      11: {
        zone: "Catacomb Gate",
        title: "Threshold of the Finale",
        text: "With Narosain's imperial transit seals tucked inside your cloak and the Staff of the Underworld humming softly in your grip, you unbar the silent iron grate leading into the lower districts of Vandekhul. The fate of the sunlit world above now depends on what happens inside the Bone Cathedral.",
        choices: [
          { t: "Complete Chapter V and unlock the Grand Finale: Chapter VI!", to: 12 }
        ]
      },
      12: {
        zone: "Epilogue",
        title: "Survivor of the Fuligin Realm",
        text: "You braved the Pillars of the Underworld, bargained with Narosain the Last King, and slew the cave dragon Gondecap! <strong>Empire of the Ghouls VI: The Pure City of Vandekhul</strong> is now unlocked!",
        ending: { type: "true", title: "Walker of the Fuligin Realm (Part 5 of 6)", xp: 425, gold: 405, trophy: "Gondecap's Cavern Fang" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. EMPIRE OF THE GHOULS VI: THE PURE CITY OF VANDEKHUL (8 PAGES • LV 12)
  // Part 6 of 6 (Prerequisite: bk_b7_eog_5_fuligin_realm)
  // ==========================================================
  bk_b7_eog_6_vandekhul: {
    id: "bk_b7_eog_6_vandekhul",
    reqQuest: "bk_b7_eog_5_fuligin_realm",
    title: "Empire of the Ghouls VI: The Pure City of Vandekhul",
    subtitle: "Empire of the Ghouls (Part 6 of 6) • Bone Cathedral Finale",
    difficulty: "Deadly",
    recommendedLevel: 12,
    autoDiscover: false,
    discoverySource: "Unlocks after Empire of the Ghouls V",
    summary: "Infiltrate the Pure City of Vandekhul, rally Emperor Nicoforus's loyalists against the coup, storm the Bone Cathedral to rescue Archduke Avgost Walerska, and destroy High Priest Radomir Marrowblight and Duke Morreto Lichmark!",
    totalPages: 8,
    pages: {
      1: {
        zone: "Pure City of Vandekhul",
        title: "The Kingdom of Hunger",
        safeRetreat: true,
        text: "Beneath pale domes of carved bone, Vandekhul hums with fevered darakhul legions! Loyalists to Emperor Nicoforus the Pale whisper that Duke Morreto Lichmark and High Priest Radomir Marrowblight plan to sacrifice Archduke Avgost at the Bone Cathedral tonight to seize the secret of mass-creating darakhul and overthrow the Emperor!",
        choices: [
          { t: "Expose Morreto's coup plot to the Emperor's loyalist officers to spark chaos in the square!", badge: "Persuasion / Spirit DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 2, fail: 2, passMsg: "Civil war erupts in Vandekhul's streets—drawing half of Morreto's guards away from the Cathedral!", failMsg: "The bone-armored loyalists hesitate, leaving you to storm the steps alone." }, onPass: { cw: "IMPERIAL_LOYALISTS" } },
          { t: "Slip straight up the ivory steps into the Bone Cathedral!", to: 2 }
        ]
      },
      2: {
        zone: "Nave of the Bone Cathedral",
        title: "Duke Morreto's Honor Guard",
        text: "Elite Hunger-Knights of Vardesain bar the crimson nave while dark chants shake the rib-vaulted ceiling!",
        enemy: { name: "Vandekhul Hunger-Knights", desc: "Fanatical darakhul paladins of the Hunger God.", hp: 94, ac: 18, atk: 12, dmg: 13, undead: true, abilities: ["cleave", "shield_wall"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 330, gold: 165, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["IMPERIAL_LOYALISTS"] },
        choices: [
          { t: "Burst onto the High Altar before Radomir's knife falls on Archduke Avgost!", to: 3 }
        ]
      },
      3: {
        zone: "High Altar of Vardesain",
        title: "Duke Morreto & Radomir Marrowblight",
        text: "Chained to the bloodstained altar gasps Archduke Avgost Walerska! Turning with blazing crimson eyes stand scheming Duke Morreto Lichmark and High Priest Radomir Marrowblight! 'Surface insects! Your flesh will consecrate the Kingdom of Hunger!'",
        enemy: { name: "Duke Morreto & Radomir Marrowblight", desc: "Mastermind darakhul duke and High Priest of the Hunger God.", isBoss: true, hp: 128, ac: 18, atk: 13, dmg: 16, undead: true, abilities: ["soul_drain", "nova", "summon_minion", "seismic_slam"], resist: ["necrotic", "poison", "cold"], vuln: ["radiant", "fire"], xp: 520, gold: 380, items: ["bq_krakova_royal_signet"], weakCw: ["IMPERIAL_LOYALISTS"] },
        choices: [
          { t: "Topple the altar of Vardesain and carry Archduke Avgost through the surface portal!", to: 4 }
        ]
      },
      4: {
        zone: "Surface Dawn",
        title: "The Kingdom of Hunger Foiled",
        text: "With both traitors slain and the secret of mass-creating darakhul lost forever, the Ghoul Imperium's surface invasion collapses! Archduke Avgost breathes fresh sunlit air for the first time in months.",
        choices: [
          { t: "Escort Archduke Avgost safely back to Queen Urzula!", to: 5 }
        ]
      },
      5: {
        zone: "Court-in-Exile",
        title: "Reunion of Krakova",
        text: "Queen Urzula and Zobeck's council hail you as saviors of the entire Crossroads!",
        choices: [
          { t: "Accept the royal treasury's tribute!", to: 6 }
        ]
      },
      6: {
        zone: "Free City of Zobeck",
        title: "Bells Across Midgard",
        text: "Even the Clockwork Oracle chimes a triumphant chord in honor of your six-chapter odyssey.",
        choices: [
          { t: "Complete Empire of the Ghouls!", to: 7 }
        ]
      },
      7: {
        zone: "Oakhaven Return",
        title: "Legends Immortalized",
        text: "From the Zobeck Catacombs to the Pure City of Vandekhul, your campaign will be sung for centuries.",
        choices: [
          { t: "Claim your epic campaign victory!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Conqueror of the Empire of Ghouls",
        text: "The Kingdom of Hunger is broken, Archduke Avgost lives, and Midgard's surface stands free!",
        ending: { type: "true", title: "Vanquisher of the Ghoul Imperium", xp: 580, gold: 560, trophy: "Shattered Bone Crown of Vandekhul" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. THREE LITTLE PIGS (7 PAGES • LV 3)
  // Source: City of Cats (Completes City of Cats!)
  // ==========================================================
  bk_b7_three_little_pigs: {
    id: "bk_b7_three_little_pigs",
    title: "Three Little Pigs",
    subtitle: "Per-Bastet's Day of Pigs Festival Rescue",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Weeping Merchant Omar-bac-Maheem (Oakhaven Market)",
    summary: "During Per-Bastet's riotous Day of Pigs festival, rescue respected merchant Omar-bac-Maheem's three daughters—Nulah, Armina, and Madgit—who have been cursed into prize hogs before the dusk Night of Pigs hog-roast!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Per-Bastet • Grand Souk",
        title: "Porcine Misery!",
        safeRetreat: true,
        text: "Citizens in colorful pig masks oink merrily through Per-Bastet's Day of Pigs! Suddenly, frantic merchant Omar-bac-Maheem grabs your cloak: a jealous curse has transformed his three daughters—Nulah, Armina, and Madgit—into plump prize pigs and scattered them into the souk pens before tonight's giant hog roast!",
        choices: [
          { t: "Track the cleverest piglet—mathematician Nulah—using clues in the spice-market!", badge: "Perception / Survival DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 2, passMsg: "You spot a curly-haired piglet scratching neat sums in the dust—Nulah found!", failMsg: "Snorting festival crowds nearly trip you up before you spot Nulah!" }, onPass: { cw: "NULAH_FOUND" } },
          { t: "Dash straight for the Wharf District hog-pens!", to: 2 }
        ]
      },
      2: {
        zone: "Wharf District Hog-Pens",
        title: "Greedy Suitor Khangi-Jann's Thugs",
        text: "Hired bruisers working for scheming, corpulent suitor Khangi-Jann try to haul away the poetic red-maned piglet Armina and singing blonde piglet Madgit in a covered cart!",
        enemy: { name: "Khangi-Jann's Souk Bruisers", desc: "Ruffians hired to kidnap Omar's enchanted daughters.", hp: 32, ac: 12, atk: 5, dmg: 6, abilities: ["cleave", "shield_wall"], resist: ["fire"], vuln: ["psychic"], xp: 85, gold: 45, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), flee: 1, weakCw: ["NULAH_FOUND"] },
        choices: [
          { t: "Corner the rogue bazaar hedge-mage holding the polymorph charm!", to: 3 }
        ]
      },
      3: {
        zone: "Alley of the Pork-Roasters",
        title: "Breaking the Pig Curse",
        text: "Beside crackling roasting pits, a cackling street-sorcerer waves a carved ivory pig-wand to keep the daughters transformed until sunset!",
        enemy: { name: "Festival Curse-Weaver", desc: "Treacherous hedge-mage paid to ruin Omar's family.", isBoss: true, hp: 36, ac: 13, atk: 6, dmg: 6, abilities: ["nova", "poison_spit", "soul_drain"], resist: ["psychic", "poison"], vuln: ["fire", "radiant"], xp: 105, gold: 65, items: ["bq_omar_golden_truffle"] },
        choices: [
          { t: "Snap the ivory pig-wand—restoring Nulah, Armina, and Madgit in a puff of pink smoke!", to: 4 }
        ]
      },
      4: {
        zone: "Omar's Courtyard",
        title: "A Joyous Wedding",
        text: "All three daughters laugh in relief as Armina joyfully accepts her true love Mahmud's proposal—right under corpulent Khangi-Jann's scowling nose! Omar insists you attend as guests of honor and pays his full generous reward!",
        onEnter: { healHp: 10, msg: "Feasted as guests of honor at Armina's wedding (+10 HP)!" },
        choices: [
          { t: "Raise a cup to Omar-bac-Maheem's family!", to: 5 }
        ]
      },
      5: {
        zone: "Grand Souk",
        title: "Status in Per-Bastet",
        text: "Your fame across the Everlasting City of the Cat grows brighter than ever.",
        choices: [
          { t: "Return to Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Market",
        title: "A Tale for the Tavern",
        text: "Nobody quite believes the story of rescuing three enchanted pigs—until they see your heavy purse!",
        choices: [
          { t: "Finish the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Hero of the Day of Pigs",
        text: "Omar's daughters are safe, true love won the day, and Per-Bastet salutes your wit.",
        ending: { type: "true", title: "Savior of the Three Little Pigs", xp: 140, gold: 150, trophy: "Gilded Festival Pig-Mask" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. HIDDEN TOMB OF NARGOTH I: LOCATE THE TOMB (7 PAGES • LV 4)
  // Part 1 of 3
  // ==========================================================
  bk_b7_nargoth_1: {
    id: "bk_b7_nargoth_1",
    title: "Hidden Tomb of Nargoth I: Locate the Tomb",
    subtitle: "Hidden Tomb of Nargoth (Part 1 of 3) • Wilderness Search",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Frontier Scholars (Oakhaven Guildhall)",
    summary: "Follow crumbling star-charts into the overgrown badlands to locate the long-lost Hidden Tomb of Nargoth before a sinister void cult unseals its buried sanctum.",
    totalPages: 7,
    pages: {
      1: {
        zone: "Overgrown Badlands",
        title: "Star-Carved Waystones",
        safeRetreat: true,
        text: "Ancient star-carved waystones point toward the forgotten Hidden Tomb of Nargoth—yet fresh bootprints and dark cult banners reveal void-worshippers have already reached the valley!",
        choices: [
          { t: "Decipher the weathered star-waystones to find the secret upper entrance.", badge: "Arcana / Survival DC 12", check: { stat: "spirit", skill: "Survival", dc: 12, pass: 2, fail: 2, passMsg: "You locate the concealed hillside arch ahead of the cult patrol!", failMsg: "Scree slides underfoot, alerting the cult lookouts below!" }, onPass: { cw: "TOMB_FOUND_EARLY" } },
          { t: "Follow the cultists' torch-smoke directly up the ravine.", to: 2 }
        ]
      },
      2: {
        zone: "Ravine Approach",
        title: "Void-Cult Outriders",
        text: "Cloaked void-zealots and tethered dark-hounds block the moss-choked stone doorway!",
        enemy: { name: "Nargoth Void-Cult Scouts", desc: "Fanatical raiders excavating the forgotten tomb.", hp: 38, ac: 13, atk: 6, dmg: 6, abilities: ["nova", "cleave"], resist: ["psychic"], vuln: ["radiant"], xp: 100, gold: 45, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["TOMB_FOUND_EARLY"] },
        choices: [
          { t: "Pry open the heavy star-etched threshold and enter the Upper Level!", to: 3 }
        ]
      },
      3: {
        zone: "Tomb Threshold",
        title: "Echoes Below",
        text: "Cold drafts smelling of ozone and ancient dust rise from the torchlit upper vaults where the cult has set up camp.",
        choices: [
          { t: "Check your gear and prepare for Part 2: Infiltrate the Cult!", to: 4 }
        ]
      },
      4: {
        zone: "Entry Alcove",
        title: "Cult Camp Mapped",
        text: "You sketch the guard rotations from the shadowed balcony.",
        onEnter: { healHp: 8, msg: "Rested briefly in the entry alcove (+8 HP)." },
        choices: [
          { t: "Advance to Part 2!", to: 5 }
        ]
      },
      5: {
        zone: "Upper Landing",
        title: "Part 1 Complete",
        text: "The Hidden Tomb of Nargoth stands open before you.",
        choices: [
          { t: "Unlock Part 2!", to: 6 }
        ]
      },
      6: {
        zone: "Star-Carved Arch",
        title: "Ready to Descend",
        text: "Deep chanting rumbles from beneath the stone floor.",
        choices: [
          { t: "Complete Part 1!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Tomb Discovered",
        text: "You located Nargoth's hidden entrance and broke the outer patrol! <strong>Hidden Tomb of Nargoth II: Infiltrate the Cult</strong> is now unlocked!",
        ending: { type: "true", title: "Finder of Nargoth's Tomb (Part I)", xp: 165, gold: 145, trophy: "Star-Carved Waystone Rubbing" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. HIDDEN TOMB OF NARGOTH II: INFILTRATE THE CULT (11 PAGES • LV 4)
  // Part 2 of 3 (Prerequisite: bk_b7_nargoth_1)
  // ==========================================================
  bk_b7_nargoth_2: {
    id: "bk_b7_nargoth_2",
    reqQuest: "bk_b7_nargoth_1",
    title: "Hidden Tomb of Nargoth II: Infiltrate the Cult",
    subtitle: "Hidden Tomb of Nargoth (Part 2 of 3) • The Upper Level",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Unlocks after Hidden Tomb of Nargoth I",
    summary: "Infiltrate the cult-occupied Upper Level of Nargoth's Tomb, disable ancient mechanical crypt-traps, raid the scribes' alcove and astronomer's reliquary, defeat the Cult Captain, and unlock the great Star-Wheel leading to the Lower Level.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Upper Level • Guardroom",
        title: "The Cult Encampment",
        safeRetreat: true,
        text: "Smoky tallow braziers illuminate a pillared basalt gallery taken over by the Star-Void Cult. Stolen silver censers, rolled beddings, and black banners stitched with eyeless constellations line the walls. Across the central archway, twin ancient pendulum-blade crypt traps tick softly inside recessed stone slots, guarding the approach to the upper vault.",
        choices: [
          { t: "Jam the pendulum-blade counterweights before advancing.", badge: "Lockpicking / Detect Traps DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 8, fail: 8, failDmg: 5, passMsg: "You wedge iron pins into the gears—clearing the approach and exposing the cult's flank (UPPER_TRAPS_CLEARED)!", failMsg: "A rusted crescent blade whistles free and grazes your shoulder (-5 HP)!" }, onPass: { cw: "UPPER_TRAPS_CLEARED", xp: 20 } },
          { t: "Slip along the dark side-cloister to bypass the gallery unseen.", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 9, fail: 11, passMsg: "You glide past the ticking blades straight into the Cult Scribes' Alcove!", failMsg: "A loose flagstone clacks underfoot—cult sentries turn with drawn blades!" } },
          { t: "Time the rhythm of the blades and dash straight into the Pendulum Hall!", to: 8, onChoose: { dmg: 3, msg: "A swinging edge nicks your cloak and arm (-3 HP) as you burst through!" } }
        ]
      },
      2: {
        zone: "Upper Level • Star-Wheel Chamber",
        title: "The Cult Captain",
        text: "Beneath a vaulted ceiling of tarnished brass stars stands the great iron Star-Wheel sealing the spiral stair below. Clad in void-etched lamellar armor, the Cult Captain slams his halberd against the stone floor as fanatical zealots fan out around him. 'None disturb the High Priest's communion! Bleed for the Pale Star!'",
        enemy: { name: "Nargoth Cult Captain & Zealots", desc: "Hardened void-cult defenders holding the upper crypt.", isBoss: true, hp: 44, ac: 14, atk: 7, dmg: 7, abilities: ["cleave", "shield_wall", "nova"], resist: ["psychic", "necrotic"], vuln: ["radiant", "force"], xp: 140, gold: 80, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), weakCw: ["UPPER_TRAPS_CLEARED", "CULT_CIPHER", "STAR_WARD"] },
        choices: [
          { t: "Step over the fallen zealots and seize the great Star-Wheel.", to: 3 }
        ]
      },
      3: {
        zone: "Star-Wheel Landing",
        title: "Turning the Great Wheel",
        text: "Silence settles over the Star-Wheel Chamber save for the crackle of purple-flamed braziers. Inside the Captain's footlocker you find clean linen bandages and tonic vials (+10 HP). Before you stands the massive iron Star-Wheel, its teeth crusted with centuries of mineral salt.",
        onEnter: { healHp: 10, msg: "Bandaged wounds with supplies from the cult camp (+10 HP)!" },
        choices: [
          { t: "Brace your shoulders and heave the rusted Star-Wheel open!", badge: "Might / Athletics DC 11", check: { stat: "might", skill: "Athletics", dc: 11, pass: 4, fail: 4, failDmg: 2, passMsg: "With a thunderous groan of ancient gears, the basalt floor-seal parts cleanly!", failMsg: "The wheel resists, straining your arms (-2 HP) before the latch finally snaps open!" }, onPass: { xp: 20 } },
          { t: "Trace the astronomer-priests' release glyph to disengage the lock.", reqSkill: "Arcana", badge: "Arcana", to: 4, onChoose: { xp: 20, msg: "The silver runes flare softly and the Star-Wheel turns effortlessly!" } }
        ]
      },
      4: {
        zone: "Spiral Descent",
        title: "Whispers of the Void",
        text: "A circular basalt slab grinds aside, unveiling a dizzying spiral staircase plunging into the Lower Level. Pulsing violet starlight washes upward from the depths, and a hollow, rhythmic chant vibrates through your boots. Loose pebbles and dust motes drift lazily upward against gravity as the void rift strains below.",
        choices: [
          { t: "Examine the faint silver carvings spiraling along the stairway wall.", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 5, fail: 6, passMsg: "You spot a concealed astronomer-priest niche beside the warning runes!", failMsg: "The violet glare blurs the ancient lettering; you press onward down the steps." } },
          { t: "Grip your weapon and descend straight toward the Lower Threshold.", to: 6 }
        ]
      },
      5: {
        zone: "Spiral Descent • Star-Glyphs",
        title: "The Astronomers' Warning",
        text: "Chiseled into the curve of the stair in crisp celestial script is the final testimony of Nargoth's builders: the Star-Disk at the tomb's heart was forged to seal a rift between spheres, not open it. Pressing the central star-glyph pops open a tiny stone niche containing a preserved Healing Potion and 30 GP in antique silver.",
        onEnter: { gold: 30, items: ["health_potion"], xp: 25, msg: "Found 30 GP, a Healing Potion, and the astronomers' warning (+25 XP)!" },
        choices: [
          { t: "Descend to the Lower Threshold prepared for the void breach.", to: 6 }
        ]
      },
      6: {
        zone: "Lower Threshold",
        title: "Brink of the Star-Well",
        text: "At the base of the spiral stair, gravity feels light and strange—loose gravel hovers inches above the dark basalt floor. Behind you, the cult's upper garrison lies shattered; ahead, the High Priest's ritual nears its crescendo in the star-warped Lower Level.",
        choices: [
          { t: "Secure the stairhead and prepare for Part 3: Face the Void!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Upper Vault Cleared",
        text: "With the Cult Captain's void-banner torn down and the Star-Wheel unlocked, the cult's grip on the Upper Level is broken! Hidden Tomb of Nargoth III: Face the Void is now unlocked for your final descent into the Lower Level.",
        ending: { type: "true", title: "Breaker of the Upper Crypt (Part II)", xp: 180, gold: 165, trophy: "Cult Captain's Void-Banner" },
        choices: []
      },
      8: {
        zone: "Upper Level • Pendulum Hall",
        title: "The Star-Marked Crossroads",
        text: "You stand in the heart of the Upper Level, where three arched corridors branch beneath a mosaic dome of silver constellations. To the north, candlelight flickers from the Cult Scribes' Alcove; to the east, a sealed bronze reliquary hums with old starlight; straight ahead, armored boots pace before the great Star-Wheel Chamber.",
        choices: [
          { t: "Slip into the Cult Scribes' Alcove to gather intelligence.", to: 9 },
          { t: "Investigate the sealed Astronomer's Reliquary to the east.", to: 10 },
          { t: "Confront the Cult Captain guarding the Star-Wheel Chamber!", to: 2 }
        ]
      },
      9: {
        zone: "Upper Level • Scribes' Alcove",
        title: "Orders of the Pale Star",
        text: "Parchment scrolls, patrol schedules, and stolen temple chalices clutter a long oak table. A robed cult lookout nods half-asleep beside a polished brass alarm bell, while the Captain's tactical guard-cipher lies open right beside his elbow.",
        choices: [
          { t: "Lift the Captain's guard-cipher and silver pouch without waking him.", badge: "Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 8, fail: 11, passMsg: "You snag the guard-cipher (CULT_CIPHER), 35 GP, and a Healing Potion without a sound!", failMsg: "Your sleeve brushes the brass bell—the lookout lunges awake shouting for the patrol!" }, onPass: { cw: "CULT_CIPHER", gold: 35, items: ["health_potion"] } },
          { t: "Decipher the void-ward weak points sketched on the wall chart.", reqSkill: "Arcana", badge: "Arcana", to: 8, onChoose: { cw: "CULT_CIPHER", xp: 25, msg: "You memorize the cult's formation gaps and ward flaws (CULT_CIPHER)!" } },
          { t: "Back out quietly to the Pendulum Hall.", to: 8 }
        ]
      },
      10: {
        zone: "Upper Level • Astronomer's Reliquary",
        title: "The Silver Astrolabe",
        text: "Hidden behind an untouched mosaic curtain sits a quiet chamber of Nargoth's original astronomer-priests. A bronze cabinet sealed with three rotating star-rings glows faintly—crowbar marks show the void-cult tried and failed to pry it open.",
        choices: [
          { t: "Align the rotating bronze constellations to open the reliquary.", badge: "Arcana / Perception DC 12", check: { stat: "arcana", skill: "Perception", dc: 12, pass: 8, fail: 8, failDmg: 4, passMsg: "The star-rings click into harmony—you claim 55 GP, ancient relics, and an Astronomer's Ward (STAR_WARD)!", failMsg: "A silver frost-ward snaps across your fingers (-4 HP)!" }, onPass: { cw: "STAR_WARD", gold: 55, items: rollRandomLoot(["consumable", "valuable"], 1, "rare") } },
          { t: "Bypass the secondary maintenance latch with delicate picks.", reqSkill: "Lockpicking", badge: "Lockpicking", to: 8, onChoose: { cw: "STAR_WARD", gold: 45, msg: "You slip the hidden latch cleanly—gaining 45 GP and an Astronomer's Ward (STAR_WARD)!" } },
          { t: "Leave the ancient cabinet sealed and return to the Pendulum Hall.", to: 8 }
        ]
      },
      11: {
        zone: "Upper Level • Cloister Gallery",
        title: "The Alarmed Patrol",
        text: "The brass bell's ringing echoes off the basalt pillars! Two void-robed Star-Cult Sentries sprint into the cloister with curved blades raised, trying to cut you off before you can reach the Star-Wheel Chamber!",
        enemy: { name: "Star-Cult Cloister Sentries", desc: "Alert void-cult watchmen patrolling the upper galleries.", hp: 30, ac: 13, atk: 5, dmg: 6, abilities: ["poison_spit", "nova"], resist: ["psychic"], vuln: ["radiant"], xp: 85, gold: 45, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 8 },
        choices: [
          { t: "Claim their patrol orders (CULT_CIPHER) and return to the Pendulum Hall.", to: 8, onChoose: { cw: "CULT_CIPHER", msg: "Recovered the cult's patrol cipher from the fallen sentries (CULT_CIPHER)!" } },
          { t: "Press the momentum straight into the Star-Wheel Chamber!", to: 2, onChoose: { cw: "CULT_CIPHER", msg: "You storm the Star-Wheel Chamber with the cult's flank exposed (CULT_CIPHER)!" } }
        ]
      }
    }
  },

  // ==========================================================
  // 10. HIDDEN TOMB OF NARGOTH III: FACE THE VOID (11 PAGES • LV 5)
  // Part 3 of 3 (Prerequisite: bk_b7_nargoth_2)
  // ==========================================================
  bk_b7_nargoth_3: {
    id: "bk_b7_nargoth_3",
    reqQuest: "bk_b7_nargoth_2",
    title: "Hidden Tomb of Nargoth III: Face the Void",
    subtitle: "Hidden Tomb of Nargoth (Part 3 of 3) • Lower Level & Void Breach",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Unlocks after Hidden Tomb of Nargoth II",
    summary: "Enter the star-warped Lower Level of Nargoth's Tomb, uncover the astronomer-priests' forgotten wards, defeat the void-touched High Priest and the emerging cosmic horror, and lock the Star-Disk of Nargoth to seal the breach forever!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Lower Level • Threshold of the Star-Well",
        title: "Where Gravity Forgets",
        safeRetreat: true,
        text: "Descending the spiral stair beneath the shattered upper wards, you step onto a basalt landing where the air hums like a plucked harp string. Dust motes and fist-sized pebbles drift slowly upward toward a vaulted ceiling painted with silver constellations. Farther down the gallery, violet light pulses in time with a chanting voice that makes your teeth ache.",
        choices: [
          { t: "Trace the silver constellation glyphs carved into the entrance arch.", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 2, fail: 4, passMsg: "The glyphs form a harmonic key left by Nargoth's astronomer-priests!", failMsg: "The shifting star-lines blur before your eyes, forcing you onward down the hall." } },
          { t: "Slip quietly into the shadowed side-colonnade to scout around the main nave.", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 3, fail: 4, passMsg: "You glide unseen behind the fallen pillars into a forgotten reliquary.", failMsg: "A loose stone clatters into the dark—echoing straight toward the waiting guardians!" } },
          { t: "Stride directly onto the drifting causeway toward the Hall of Stars.", to: 4 }
        ]
      },
      2: {
        zone: "Astrolabe Alcove",
        title: "Key of the Astronomer-Priests",
        text: "Pressing three aligned star-sigils slides open a recessed niche behind the arch. Inside rests a tarnished brass calibration prism alongside a slate tablet describing how Nargoth's tomb was built as a cage, not a shrine—its constellations tuned to dampen planar rifts. You pocket the prism and memorize the harmonic sequence.",
        onEnter: { cw: "STAR_ALIGNED", xp: 20, items: ["runed_shards", "moonstone_shard"] },
        choices: [
          { t: "Slip through the narrow priests' passage into the Reliquary of the Stargazers.", to: 3 },
          { t: "Step out onto the floating flagstones of the Hall of Stars.", to: 4 }
        ]
      },
      3: {
        zone: "Reliquary of the Stargazers",
        title: "The Silver Ward-Box",
        text: "Rows of dried incense bundles and cracked star-charts line this silent side chamber. Upon a marble lectern sits an octagonal silver ward-box humming with cool protective light, though razor-thin arcane needles guard its clasp.",
        choices: [
          { t: "Carefully disarm the arcane needle-clasp and open the ward-box.", badge: "Detect Traps / Agility DC 13", check: { stat: "agility", skill: "Detect Traps", dc: 13, pass: 5, fail: 4, failDmg: 6, passMsg: "Click! The needles retract harmlessly and cool starlight washes over you.", failMsg: "A needle snaps across your knuckles (-6 HP) and the box seals shut! Footsteps echo from the Hall of Stars." } },
          { t: "Leave the reliquary undisturbed and advance into the Hall of Stars.", to: 4 }
        ]
      },
      4: {
        zone: "Lower Level • Hall of Stars",
        title: "Warped Gravity",
        text: "Chunks of stone drift weightlessly around a howling violet rift above Nargoth's outer nave! Void-warped tomb guardians—ancient warriors clad in star-etched bronze—lumber across the tilting flagstones to shield the chanting cult leader beyond!",
        enemy: { name: "Void-Touched Tomb Guardians", desc: "Star-blighted undead animated by the cracking rift.", hp: 46, ac: 14, atk: 7, dmg: 7, undead: true, abilities: ["shield_wall", "soul_drain"], resist: ["necrotic", "psychic"], vuln: ["radiant", "fire"], xp: 130, gold: 55, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["STAR_ALIGNED"] },
        choices: [
          { t: "Detour through the Shattered Observatory overlooking the sanctum.", to: 6 },
          { t: "Leap across the floating flagstones straight to Nargoth's Sanctum!", to: 7 }
        ]
      },
      5: {
        zone: "Reliquary of the Stargazers",
        title: "Mantle of Quiet Starlight",
        text: "Inside the silver box lies a vial of distilled starlight-ash and an etched moonstone talisman. As you unstopper the vial, a pale silver sheen settles over your cloak, steadying your breath and pushing back the maddening whisper of the Void.",
        onEnter: { cw: "VOID_WARDED", healHp: 8, healMp: 4, items: ["moonstone_shard", "obsidian_dust"] },
        choices: [
          { t: "Advance into the Hall of Stars with the stargazers' ward shining around you.", to: 4 }
        ]
      },
      6: {
        zone: "Shattered Observatory",
        title: "The Anchor Stones",
        text: "Half-suspended above a gulf of drifting masonry, three jagged obsidian focus-stones channel dark violet arcs straight into the sanctum below. A young cult acolyte kneels beside the nearest stone, clutching his ears and weeping as the ceiling groans.",
        choices: [
          { t: "Urge the terrified acolyte to topple the focus-stone and flee before the tomb collapses.", badge: "Persuasion DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 7, fail: 7, failDmg: 5, passMsg: "With a sob of relief, the acolyte kicks the focus-stone into the abyss—weakening the rift!", failMsg: "Madness flashes in his eyes; his lantern bursts in a psychic flash (-5 HP) before he flees into the dark!" }, onPass: { cw: "RIFT_UNANCHORED", xp: 30 } },
          { t: "Heave the jagged obsidian focus-stone off its brass mount yourself!", badge: "Athletics DC 13", check: { stat: "might", skill: "Athletics", dc: 13, pass: 7, fail: 7, failDmg: 5, passMsg: "With a booming crack, the focus-stone shatters and the violet beam flickers out!", failMsg: "Arcane static jolts your arms (-5 HP) as you scramble down toward the sanctum!" }, onPass: { cw: "RIFT_UNANCHORED", xp: 25 } },
          { t: "Leave the stones alone and drop silently into Nargoth's Sanctum.", to: 7 }
        ]
      },
      7: {
        zone: "Nargoth's Sanctum",
        title: "Avatar of the Cracked Void",
        text: "At the heart of the circular sanctum, Nargoth's black sarcophagus hovers three feet off its dais beneath a jagged wound in the sky. As the cult's High Priest raises both arms in ecstatic madness, a many-eyed, tentacled Star-Void Horror tears halfway through the portal! 'Behold the endless dark!' he shrieks as reality bends around you!",
        enemy: { name: "Void High Priest & Star-Horror", desc: "Mad cult leader and emerging planar terror.", isBoss: true, hp: 58, ac: 15, atk: 8, dmg: 8, abilities: ["nova", "soul_drain", "summon_minion", "seismic_slam"], resist: ["necrotic", "psychic", "cold"], vuln: ["radiant", "fire"], xp: 185, gold: 130, items: ["bq_nargoth_void_seal"], flee: 4, weakCw: ["VOID_WARDED", "RIFT_UNANCHORED"] },
        choices: [
          { t: "Align the Star-Disk using the astronomer-priests' harmonic sequence!", badge: "Codeword: Star-Aligned", reqCw: "STAR_ALIGNED", to: 8 },
          { t: "Brace against the howling suction and slam the Star-Disk into Nargoth's sarcophagus!", badge: "Athletics DC 12", check: { stat: "might", skill: "Athletics", dc: 12, pass: 8, fail: 9, failDmg: 6, passMsg: "You drive the disk home squarely into the socket!", failMsg: "Void-wind lashes your cloak (-6 HP), yet your final shove forces the disk into place!" } },
          { t: "Channel arcane force to snap the Star-Disk into the socket and bind the tear!", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 8, fail: 9, failDmg: 6, passMsg: "Silver runes flare in unison, snapping the portal shut cleanly!", failMsg: "Backlash singes your fingertips (-6 HP) as the rift collapses with a thunderclap!" } }
        ]
      },
      8: {
        zone: "Nargoth's Sanctum",
        title: "Harmony of the Spheres",
        text: "The Star-Disk glides into Nargoth's sarcophagus with a clear, bell-like chime. The violet tear folds inward and vanishes without a tremor. Gravity settles like a gentle exhale, and a concealed compartment clicks open at the base of the plinth, revealing a stargazer's cache of silver coins and pure astral shards.",
        onEnter: { gold: 45, xp: 35, items: ["runed_shards", "moonstone_shard"] },
        choices: [
          { t: "Ascend the quiet stairs back toward the badlands sunlight.", to: 10 }
        ]
      },
      9: {
        zone: "Nargoth's Sanctum",
        title: "Gravity Restored",
        text: "With a deafening chime and a shower of cold violet sparks, the tear snaps shut forever! Floating stones clatter harmlessly to the flagstones, and Nargoth's sarcophagus settles back onto its dais in solemn silence.",
        choices: [
          { t: "Catch your breath and ascend back into the badlands sunlight.", to: 10 }
        ]
      },
      10: {
        zone: "Badlands Ridge",
        title: "Tomb Resealed",
        text: "Warm wind greets you atop the sandstone ridge. Using a timber lever, you roll the outer boulder back over the star-carved arch and scatter salt across the lintel so no cult can disturb Nargoth's rest again. Far to the west, the lanterns of Oakhaven twinkle peacefully beneath a clean, steady canopy of stars.",
        choices: [
          { t: "Return to Oakhaven's Guildhall to report the sealed breach and claim your reward.", to: 11 }
        ]
      },
      11: {
        zone: "Oakhaven Guildhall • Epilogue",
        title: "Sealer of Nargoth's Void",
        text: "At the Guildhall, the senior scholars exhale in profound relief as you lay the Starlight Seal upon their table. Word spreads quickly to the Rusty Flagon, where patrons raise their tankards to the hero who tracked down Nargoth's hidden tomb, shattered the void cult, and kept the night skies of Oakhaven unbroken.",
        ending: { type: "true", title: "Warden of Nargoth's Tomb", xp: 225, gold: 220, trophy: "Starlight Seal of Nargoth" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. LAST GASP (7 PAGES • LV 6)
  // Source: Last Gasp.pdf (Southlands Adventure — Complete!)
  // ==========================================================
  bk_b7_last_gasp: {
    id: "bk_b7_last_gasp",
    title: "Last Gasp",
    subtitle: "The Airless Desert Tomb",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Desert Storyteller by the Campfire (Oakhaven Outskirts)",
    summary: "Descend into an ancient Southlands tomb sealed tighter than a pharaoh's lung—where every room drains your breath, cursed sand-mummies guard the vaults, and survival hinges on claiming the Ampoule of Eternal Breath before your last gasp!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Chilled Desert Dunes",
        title: "Unto Your Final Breath",
        safeRetreat: true,
        text: "Guided by a campfire storyteller's tale of untouched treasure, you uncover a sealed bronze hatch in the dunes. The moment you drop inside, a stone slab slams shut overhead—and you feel the stale tomb air growing thin and suffocating!",
        choices: [
          { t: "Pace your breathing calmly and inspect the sandstone ventilation glyphs.", badge: "Spirit / Survival DC 13", check: { stat: "spirit", skill: "Survival", dc: 13, pass: 2, fail: 2, failDmg: 6, passMsg: "You spot a hairline crack feeding fresh desert air—buying precious time!", failMsg: "Your lungs burn (-6 HP) in the heavy, dust-choked gloom!" }, onPass: { cw: "BREATH_PACED" } },
          { t: "Sprint straight down the torchless sandstone corridor!", to: 2 }
        ]
      },
      2: {
        zone: "Hall of Stolen Air",
        title: "Suffocating Guardians",
        text: "Dust-dry Tomb Mummies and howling Sand-Wraiths lunge out from choked alcoves, trying to snuff your lantern and steal your breath!",
        enemy: { name: "Airless Tomb Mummies", desc: "Desiccated undead guardians thriving in the oxygen-starved crypt.", hp: 52, ac: 14, atk: 7, dmg: 8, undead: true, abilities: ["poison_spit", "cleave"], resist: ["necrotic", "poison"], vuln: ["fire", "radiant"], xp: 150, gold: 75, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["BREATH_PACED"] },
        choices: [
          { t: "Press into the Vault of the Final Breath where a cool blue light glows!", to: 3 }
        ]
      },
      3: {
        zone: "Vault of the Final Breath",
        title: "Lord of the Stifled Crypt",
        text: "Guarding the glowing Ampoule of Eternal Breath—and the counterweight wheel that opens the tomb's roof—rises the ancient Breathless Pharaoh, wreathed in choking desert dust!",
        enemy: { name: "The Breathless Pharaoh", desc: "Ancient Southlands undead monarch draining air from his tomb.", isBoss: true, hp: 64, ac: 15, atk: 8, dmg: 9, undead: true, abilities: ["soul_drain", "breath", "summon_minion", "shield_wall"], resist: ["necrotic", "poison", "cold"], vuln: ["fire", "radiant"], xp: 210, gold: 150, items: ["bq_last_gasp_ampoule"], weakCw: ["BREATH_PACED"] },
        choices: [
          { t: "Uncork a breath of cool air from the Ampoule and haul open the roof counterweight!", to: 4 }
        ]
      },
      4: {
        zone: "Moonlit Dunes",
        title: "Sweet Desert Night Air",
        text: "Stone grinds open above you and cool desert night air floods your lungs! You climb out onto the sand clutching gold funerary treasures and the Ampoule of Eternal Breath.",
        onEnter: { healHp: 14, gold: 80, msg: "Escaped the airless tomb (+14 HP, +80 GP desert gold)!" },
        choices: [
          { t: "Return to the caravan campfire with a tale to top the storyteller's!", to: 5 }
        ]
      },
      5: {
        zone: "Caravan Oasis",
        title: "Wonder by the Fire",
        text: "The desert storyteller stares wide-eyed at the glowing Ampoule and buys you spiced tea.",
        choices: [
          { t: "Return to Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Market",
        title: "Southlands Treasure",
        text: "Antiquarians pay handsomely for the tomb's carved alabaster vessels.",
        choices: [
          { t: "Complete the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Survivor of Last Gasp",
        text: "You outlasted the suffocating curse of the Southlands tomb and emerged richer and stronger.",
        ending: { type: "true", title: "Master of the Final Breath", xp: 250, gold: 245, trophy: "Alabaster Wind-Canopic" },
        choices: []
      }
    }
  }
});
