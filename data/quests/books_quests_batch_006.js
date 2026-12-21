/* ============================================================
   BOOK QUESTS — BATCH 006 (11 Quests • Two 3-Part Trilogies!)
   Sources:
   - Eldritch Lairs (All 7 unique lairs incl. 3-Part Feycircle/Qorgeth Trilogy — Complete)
   - Frozen Castle (Complete)
   - Grimalkin (3-Part Chained Sequel to Cat & Mouse — Complete)
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. PIT OF THE DUST GOBLINS (7 PAGES • LV 2)
  // Feycircle & Qorgeth Trilogy (Part 1 of 3)
  // ==========================================================
  bk_b6_eldritch_1_dust_goblins: {
    id: "bk_b6_eldritch_1_dust_goblins",
    title: "Feycircle I: Pit of the Dust Goblins",
    subtitle: "Part 1 of 3 • Shaman Sisskuss & Captive Selang",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Feycircle Refugees (Oakhaven Outskirts)",
    summary: "Enter the ruined fairy-ring village of Feycircle, rescue gatekeeper Hana and missing siblings Rennie and Linde from exiled dust goblin shaman Sisskuss, and uncover why their father Petring vanished beneath the town graveyard.",
    totalPages: 7,
    pages: {
      1: {
        zone: "Ruins of Feycircle",
        title: "Hana's Plea",
        safeRetreat: true,
        text: "Refugees fled Feycircle when dust goblins exiled from the Bloody Tusks tribe occupied its ley-line fairy ring. Trapped in her shuttered cottage, loyal gatekeeper Hana whispers that young siblings Rennie and Linde are being held as bargaining chips!",
        choices: [
          { t: "Slip through the overgrown garden walls toward the goblin pit.", badge: "Stealth DC 11", check: { stat: "agility", skill: "Stealth", dc: 11, pass: 2, fail: 2, passMsg: "You evade the goblin sentries and reach the captive selang's cage!", failMsg: "Dust goblin lookouts shriek and loose jagged arrows!" }, onPass: { cw: "FEYCIRCLE_STEALTH" } },
          { t: "March boldly down the village square toward the fairy ring!", to: 2 }
        ]
      },
      2: {
        zone: "The Ley-Line Fairy Ring",
        title: "Bargain With the Captive Selang",
        text: "Bound inside a circle of salt and bone, a sly shadow fey selang hisses: 'Free me from shaman Sisskuss and slaughter these filthy goblins, mortal, and I'll shatter their wards for you!'",
        choices: [
          { t: "Agree cautiously to break Sisskuss's hold over the fairy ring.", to: 3, onChoose: { cw: "SELANG_DEAL", msg: "The fickle selang chuckles and dims the goblin wards!" } },
          { t: "Ignore the fickle fey and charge straight into the Dust Goblin Pit!", to: 3 }
        ]
      },
      3: {
        zone: "Pit of the Dust Goblins",
        title: "Shaman Sisskuss",
        text: "Surrounded by dust-pale goblin cultists waving stolen village silver, shaman Sisskuss raises a shadow-wreathed bone staff over weeping siblings Rennie and Linde!",
        enemy: { name: "Shaman Sisskuss & Dust Goblins", desc: "Shadow-fey venerating dust goblin cultists.", isBoss: true, hp: 28, ac: 12, atk: 5, dmg: 5, abilities: ["poison_spit", "summon_minion", "cleave"], resist: ["poison"], vuln: ["fire", "radiant"], xp: 70, gold: 45, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), weakCw: ["FEYCIRCLE_STEALTH", "SELANG_DEAL"] },
        choices: [
          { t: "Untie Rennie and Linde and escort them back to Hana!", to: 4 }
        ]
      },
      4: {
        zone: "Hana's Cottage",
        title: "A Chilling Clue",
        text: "Reunited with Hana, young Rennie cries out: 'Our father Petring went down a hole beneath the Heroes' Monument in the graveyard—he said he found a way to save the village, but worms came out!'",
        onEnter: { healHp: 8, msg: "Hana binds your wounds (+8 HP) and points you toward the Crypt of Green Shadows!" },
        choices: [
          { t: "Check the graveyard monument and prepare for Part 2!", to: 5 }
        ]
      },
      5: {
        zone: "Feycircle Graveyard",
        title: "The Heroes' Monument",
        text: "Foul worm-tracks burrow straight beneath the stone tomb of three ancient shadow-fey-blessed heroes.",
        choices: [
          { t: "Resupply and unlock Part 2: Crypt of Green Shadows!", to: 6 }
        ]
      },
      6: {
        zone: "Refugee Camp",
        title: "Grateful Survivors",
        text: "Feycircle's refugees cheer as Rennie, Linde, and Hana arrive safely.",
        choices: [
          { t: "Complete Part 1!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Feycircle Cleared of Goblins",
        text: "Shaman Sisskuss is defeated, yet a darker blight lurks beneath the graveyard! <strong>Feycircle II: Crypt of Green Shadows</strong> is now unlocked!",
        ending: { type: "true", title: "Liberator of Feycircle (Part I)", xp: 120, gold: 110, trophy: "Sisskuss's Ley-Bone Staff" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. CRYPT OF GREEN SHADOWS (10 PAGES • LV 4)
  // Feycircle & Qorgeth Trilogy (Part 2 of 3 • Prerequisite: bk_b6_eldritch_1_dust_goblins)
  // ==========================================================
  bk_b6_eldritch_2_green_shadows: {
    id: "bk_b6_eldritch_2_green_shadows",
    reqQuest: "bk_b6_eldritch_1_dust_goblins",
    title: "Feycircle II: Crypt of Green Shadows",
    subtitle: "Part 2 of 3 • Tomb of the Three Heroes",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Unlocks after Feycircle I: Pit of the Dust Goblins",
    summary: "Descend beneath Feycircle's Heroes' Monument to rally the cornered shadow fey tomb-guards, purge Qorgeth's wormhearted cultists defiling the graves of Krythitas, Hassan, and Tymande, and open the secret passage to the Carrion Shrine.",
    totalPages: 10,
    pages: {
      1: {
        zone: "Crypt of Green Shadows",
        title: "Defiled Sanctuary",
        safeRetreat: true,
        text: "Emerald shadow-torches gutter along fluted black pillars beneath the Heroes' Monument. Before you stretches the grand tomb of three ancient champions—elven paladin Krythitas, wizard Hassan, and warlock Tymande Firestorm. Pale writhe-worms of Qorgeth chew through the marble seals while three Shadow Fey tomb-guards hold a splintered barricade in the western gallery!",
        choices: [
          { t: "Call out in formal courtly courtesy to rally the cornered Shadow Fey warriors!", badge: "Persuasion DC 12", check: { stat: "spirit", skill: "Persuasion", dc: 12, pass: 2, fail: 4, passMsg: "The Shadow Fey lower their moon-silver spears and pledge their blades to your side!", failMsg: "Suspicious of mortal motives, the fey hold their barricade while cultists close in!" }, onPass: { cw: "FEY_ALLIES", xp: 25 } },
          { t: "Slip along the moss-veiled side colonnade toward Krythitas's quiet alcove.", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 3, fail: 4, passMsg: "You glide past the wormhearted patrols straight into the paladin's chapel!", failMsg: "Crushed mortar betrays your step—drawing the cultists' pale eyes!" } },
          { t: "Charge straight down the emerald-lit nave toward Hassan's Alcove!", to: 4 }
        ]
      },
      2: {
        zone: "Shadow Fey Barricade",
        title: "Pact of Emerald Silver",
        text: "Captain Vaelis of the Shadow Fey inclines his horned helm. 'The worm-priests burrowed up from beneath the altar an hour past,' he whispers, pressing a vial of shadow-salt and moonstone dust into your hand. 'Our archers will cover your flank while you break their defilers in Hassan's Alcove.'",
        onEnter: { items: ["shadow_essence", "moonstone_shard"], healHp: 6 },
        choices: [
          { t: "Check Krythitas's Paladin Alcove before pressing into Hassan's gallery.", to: 3 },
          { t: "Advance alongside the Shadow Fey archers into Hassan's Alcove!", to: 4 }
        ]
      },
      3: {
        zone: "Krythitas's Alcove",
        title: "The Paladin's Silent Vow",
        text: "A silver-inlaid bas-relief of Krythitas stands untouched by the rot, though a cracked brazier of consecrated herbs lies overturned at his feet. If rekindled with steady hands, the sacred smoke could blister Qorgeth's worms.",
        choices: [
          { t: "Gather the scattered dawn-herbs and rekindle Krythitas's consecrated brazier.", badge: "Herbalism / Spirit DC 12", check: { stat: "spirit", skill: "Herbalism", dc: 12, pass: 5, fail: 4, failDmg: 5, passMsg: "Warm silver smoke curls through the crypt, making the distant worms shriek!", failMsg: "A hidden carrion-spore bursts in your face (-5 HP), driving you out toward Hassan's Alcove!" }, onPass: { cw: "KRYTHITAS_OATH", xp: 30 } },
          { t: "Leave the alcove and strike toward Hassan's Alcove.", to: 4 }
        ]
      },
      4: {
        zone: "Hassan's Alcove",
        title: "Wormhearted Defilers",
        text: "Bloated undead cultists—Wormhearted Suffragans of Qorgeth—hunch around a carved marble bier, prying at wizard Hassan's rune-bound spellbook with corroded iron crowbars! Sensing fresh blood, they whirl with chattering jaws!",
        enemy: { name: "Qorgeth's Wormhearted Raiders", desc: "Necrotic worm-ridden cultists plundering the heroes' crypt.", hp: 40, ac: 13, atk: 6, dmg: 7, undead: true, abilities: ["poison_spit", "soul_drain"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 105, gold: 50, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["FEY_ALLIES", "KRYTHITAS_OATH"] },
        choices: [
          { t: "Inspect Hassan's rescued spellbook for a counter-ward against the crypt's corruption.", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 6, fail: 7, passMsg: "A page of emerald warding sigils leaps into focus—ready to shatter the worm-curse!", failMsg: "The ink shimmers unreadably as green lightning crackles from the central hall!" }, onPass: { cw: "HASSAN_WARD", xp: 30 } },
          { t: "Stride directly into the Hall of the Three Heroes!", to: 7 }
        ]
      },
      5: {
        zone: "Krythitas's Alcove",
        title: "Silver Incense Rising",
        text: "As the consecrated herbs catch flame, a faint phantom salute flickers across Krythitas's marble visor. You scoop a pinch of purified bone-ash and runed shards from the altar tray before turning toward the chanting cultists.",
        onEnter: { items: ["runed_shards", "bone_dust"], healMp: 3 },
        choices: [
          { t: "Advance into Hassan's Alcove with Krythitas's blessing!", to: 4 }
        ]
      },
      6: {
        zone: "Hassan's Alcove",
        title: "Hassan's Counter-Sigil",
        text: "Tracing Hassan's emerald counter-sigil onto your palm sets your weapon humming with clean arcane resonance. Armed with the wizard's own banishing geometry, you step into the central rotunda.",
        onEnter: { healMp: 4, items: ["runed_shards"] },
        choices: [
          { t: "Confront the writhing corruption in the Hall of the Three Heroes!", to: 7 }
        ]
      },
      7: {
        zone: "Hall of the Three Heroes",
        title: "Wrath of Krythitas, Hassan & Tymande",
        text: "Blinded by agony from the invading parasites, the spectral forms of Krythitas, Hassan, and Tymande surge overhead in a storm of emerald lightning—while a colossal, writhing Worm-Avatar erupts from the cracked central dais, puppeting the tomb's ancient wards!",
        enemy: { name: "Cursed Worm-Avatar of the Crypt", desc: "Writhing mass of Qorgeth's carrion worms puppeteering the tomb's wards.", isBoss: true, hp: 46, ac: 14, atk: 7, dmg: 7, undead: true, abilities: ["poison_spit", "seismic_slam", "summon_minion"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 145, gold: 85, items: ["bq_tymande_venom_dagger"], flee: 4, weakCw: ["FEY_ALLIES", "KRYTHITAS_OATH", "HASSAN_WARD"] },
        choices: [
          { t: "Speak the calmed heroes' names and listen to their final warning.", to: 8 }
        ]
      },
      8: {
        zone: "Hall of the Three Heroes",
        title: "Blessing of the Fallen",
        text: "With the last carrion-worm burned to ash, the emerald storm softens into cool starlight. Hassan, Krythitas, and Tymande bow in solemn gratitude, mending your wounds and pointing toward a foul tunnel burrowed beneath their altar: your missing ally Petring is still alive inside the Carrion Shrine of Qorgeth below!",
        onEnter: { healHp: 14, healMp: 4, msg: "The Three Heroes bless your resolve (+14 HP, +4 MP)!" },
        choices: [
          { t: "Examine the twisting worm-passage beneath the altar.", to: 9 }
        ]
      },
      9: {
        zone: "Twisting Worm-Passage",
        title: "Echoes of Decay",
        text: "Cold rot-scented drafts rise from the freshly gnawed tunnel. Far below, rhythmic chanting echoes off damp stone—the Wormhearts are preparing a demonic summoning! Behind you, Captain Vaelis and the Shadow Fey warriors take up watch over the restored crypt, vowing to guard your retreat when you descend.",
        choices: [
          { t: "Mark the hidden stair and prepare for Part 3: Carrion Shrine of Qorgeth!", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Defender of the Green Shadows",
        text: "The Three Heroes rest in peace once more, and the Shadow Fey honor your name as a true friend of Feycircle. <strong>Feycircle III: Carrion Shrine of Qorgeth</strong> is now unlocked on your Quest Board!",
        ending: { type: "true", title: "Champion of the Green Shadows (Part II)", xp: 185, gold: 165, trophy: "Emerald Seal of Hassan" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. CARRION SHRINE OF QORGETH (7 PAGES • LV 6)
  // Feycircle & Qorgeth Trilogy (Part 3 of 3 • Prerequisite: bk_b6_eldritch_2_green_shadows)
  // ==========================================================
  bk_b6_eldritch_3_qorgeth: {
    id: "bk_b6_eldritch_3_qorgeth",
    reqQuest: "bk_b6_eldritch_2_green_shadows",
    title: "Feycircle III: Carrion Shrine of Qorgeth",
    subtitle: "Part 3 of 3 • Petring & The Utterance of Decay",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Unlocks after Feycircle II: Crypt of Green Shadows",
    summary: "Descend into the foul Carrion Shrine of Qorgeth, Demon Lord of Worms, rescue guilt-ridden Petring and his fellow captives, and stop the Wormheart Suffragans from summoning a malakbel demon to speak the Utterance of Certain Decay.",
    totalPages: 7,
    pages: {
      1: {
        zone: "Carrion Shrine Entrance",
        title: "Petring's Guilt",
        safeRetreat: true,
        text: "Chained at the threshold as bait stands Petring—the desperate villager who foolishly invoked Qorgeth hoping to protect his home. 'I've doomed us all!' he sobs. 'The Wormhearts are summoning a malakbel demon in the inner pit!'",
        choices: [
          { t: "Cut Petring free and urge him to fight beside you for his children's sake!", badge: "Persuasion / Spirit DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 2, fail: 2, passMsg: "Tears drying, Petring grabs a rusted mace and reveals the shrine's weak support pillar!", failMsg: "Petring stays behind to untie the weaker prisoners while you charge ahead." }, onPass: { cw: "PETRING_REDEEMED" } },
          { t: "Free the captive nobles Wristsnapper and Nevamira before pushing deeper!", to: 2, onChoose: { gold: 65, msg: "Freed the wealthy prisoners, who promise 65 GP reward!" } }
        ]
      },
      2: {
        zone: "Charnel Gallery",
        title: "Wormheart Suffragans",
        text: "Rotting robes boiling with pale maggots, Qorgeth's Wormheart Suffragans chant in chorus to block the central altar!",
        enemy: { name: "Wormheart Suffragans", desc: "Devoted undead priests of Qorgeth, Prince of Decay.", hp: 52, ac: 14, atk: 7, dmg: 8, undead: true, abilities: ["soul_drain", "poison_spit"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 145, gold: 70, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["PETRING_REDEEMED"] },
        choices: [
          { t: "Storm the Summoning Pit before the Malakbel Demon speaks!", to: 3 }
        ]
      },
      3: {
        zone: "The Summoning Pit",
        title: "The Malakbel of Decay",
        text: "Rising from a rift of writhing shadow-worms hovers a terrifying six-winged Malakbel Demon, drawing breath to speak the Utterance of Certain Decay across Feycircle!",
        enemy: { name: "Malakbel of Certain Decay", desc: "Blazing corrupted demon summoned by Qorgeth's Wormhearts.", isBoss: true, hp: 66, ac: 15, atk: 8, dmg: 9, abilities: ["breath", "poison_spit", "soul_drain", "nova"], resist: ["fire", "necrotic", "poison"], vuln: ["radiant", "cold"], xp: 215, gold: 145, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["PETRING_REDEEMED"] },
        choices: [
          { t: "Collapse the worm-altar and seal Qorgeth's shrine forever!", to: 4 }
        ]
      },
      4: {
        zone: "Feycircle Surface",
        title: "Life Returns to the Fairy Ring",
        text: "Fresh green grass sprouts instantly around the purified fairy ring as the dark blight lifts! Petring embraces Rennie and Linde in tearful relief.",
        onEnter: { healHp: 16, msg: "Feycircle is reborn (+16 HP)!" },
        choices: [
          { t: "Accept the villagers' pooled coin and heirlooms.", to: 5 }
        ]
      },
      5: {
        zone: "Rebuilt Village",
        title: "Gratitude of Feycircle",
        text: "Both villagers and rescued prisoners cheer your triumph over Qorgeth's cult.",
        choices: [
          { t: "Complete the Feycircle Trilogy!", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Road",
        title: "Peace Restored",
        text: "The dead rest quiet and the living rebuild in peace.",
        choices: [
          { t: "Claim your trilogy finale reward!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Cleanser of Qorgeth's Shrine",
        text: "You broke the Demon Lord of Worms' grasp on Feycircle and saved an entire village from decay.",
        ending: { type: "true", title: "Bane of Qorgeth (Trilogy Complete)", xp: 255, gold: 250, trophy: "Purified Fairy-Ring Crown" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. UNDER THE DEVIL'S THUMB (10 PAGES • LV 5)
  // (Enriched Pass 1)
  // ==========================================================
  bk_b6_eldritch_4_devils_thumb: {
    id: "bk_b6_eldritch_4_devils_thumb",
    title: "Under the Devil's Thumb",
    subtitle: "Highgate Sewers, Sister Starkfeather & Lord Vermin",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Agents Spinel & Galena of Highgate (Oakhaven Market)",
    summary: "Enter the plague-shadowed white limestone city of Highgate on the River Nuria, navigate the deadly eight-year contest between Sister Starkfeather and roachling crime-lord Lord Vermin's Umbers, and seize the sacred Shroud of Tiberesh to save dying Etiryp!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Highgate Aqueducts • Sunlit Gate",
        title: "City of Fear",
        safeRetreat: true,
        text: [
          "Gleaming white limestone spires rise above the River Nuria, yet plague-cloths hang from shuttered balconies across Highgate. In a shadowed portico, ravenfolk agents <strong>Spinel and Galena</strong>—sworn to Sister Starkfeather—speak in urgent whispers.",
          "<em>'The eight-year contest of the Five Exalted reaches its climax,'</em> Spinel warns. <em>'Our ally Etiryp dies of the wasting sickness unless you recover the sacred Shroud of Tiberesh from the sunken aqueducts before roachling crime-lord Lord Vermin's Umbers seize it!'</em>"
        ],
        choices: [
          { t: "Trace the dry upper aqueduct ledge to skirt Lord Vermin's corroded sewer-traps.", badge: "Perception / Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 2, fail: 3, failDmg: 5, passMsg: "You slip cleanly past the Umbers' tripwires onto the high dry cistern!", failMsg: "A rusted sewer-snare bruises your ankle (-5 HP) and sends you tumbling toward the Umber checkpoint!" }, onPass: { cw: "SEWER_BYPASS" } },
          { t: "Map every hidden tripwire along the limestone sluice-gate using Detect Traps.", badge: "Detect Traps", reqSpell: "Detect Traps", to: 2, onChoose: { cw: "SEWER_BYPASS", msg: "You spot every wire and climb cleanly to the upper aqueduct valve!" } },
          { t: "Descend straight through the roaring main limestone sluice-gate.", to: 3 }
        ]
      },
      2: {
        zone: "Dry Aqueduct • Sluice Cistern",
        title: "The Bronze Flood-Valve",
        text: "High above the lantern-lit subterranean canal sits a massive bronze flood-valve overlooking the Umbers' checkpoint! Through the grating below, you hear chittering roachling cutthroats sharpening poisoned blades beside bribed Watch captains.",
        choices: [
          { t: "Heave the bronze flood-valve open to wash half the Umber checkpoint straight down the main drain!", badge: "Athletics DC 13", check: { stat: "might", skill: "Athletics", dc: 13, pass: 4, fail: 3, passMsg: "A roaring wall of river water sweeps the Umbers down the canal—leaving a clear path straight to the crypt!", failMsg: "The rusted wheel groans loudly! Roachling lookouts spot you and swarm up the ladders!" }, onPass: { cw: "FLOOD_FLUSHED" } },
          { t: "Drop quietly down the rear ladder to ambush the Umbers from behind!", to: 3 }
        ]
      },
      3: {
        zone: "Subterranean Lairs • Canal Arch",
        title: "The Umbers Ambush",
        text: "Chittering roachling rogues and corrupt city watchmen loyal to Lord Vermin drop from the damp limestone arches with gleaming poisoned daggers!",
        enemy: { name: "Lord Vermin's Umbers", desc: "Subterranean roachling cutthroats serving the newest Exalted.", hp: 44, ac: 14, atk: 7, dmg: 7, abilities: ["poison_spit", "cleave"], resist: ["poison"], vuln: ["fire"], xp: 120, gold: 60, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["SEWER_BYPASS"] },
        choices: [
          { t: "Press deeper along the moss-slick aqueduct toward the Vault of Tiberesh!", to: 4 }
        ]
      },
      4: {
        zone: "Deep Aqueduct • Plague-Bell Archway",
        title: "The Captive Apothecary",
        text: "Before the granite doors of the Vault of Tiberesh hangs a tarnished brass alarm-bell beside a hurried alchemy bench. A trembling, disgraced Highgate apothecary—forced by Lord Vermin to brew plague-fumes for the crypt's hounds—freezes as your lantern hits his spectacles!",
        choices: [
          { t: "Promise the terrified apothecary safe passage to Sister Starkfeather's sanctuary in exchange for his plague-antidote!", badge: "Persuasion DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 5, fail: 5, passMsg: "Tears of relief! He hands you a restorative antidote (+10 HP) that neutralizes the Crypt-Warden's plague-hounds!", failMsg: "Panicking, he tugs the brass alarm-bell once before bolting into the dark!" }, onPass: { cw: "PLAGUE_ANTIDOTE", healHp: 10 } },
          { t: "Slip past the bench with Stealth and lift a flask of plague-antidote undetected.", badge: "Stealth", reqSkill: "Stealth", to: 5, onChoose: { cw: "PLAGUE_ANTIDOTE", healHp: 6, msg: "You pocket a fresh flask of plague-antidote (+6 HP) without waking the alarm!" } },
          { t: "Brush past the bench and shove open the heavy granite doors of the Vault!", to: 5 }
        ]
      },
      5: {
        zone: "Vault of Tiberesh • Inner Crypt",
        title: "Lord Vermin's Champion",
        text: [
          "Draped across an ancient limestone sarcophagus gleams the silver-woven <strong>Shroud of Tiberesh</strong>, radiating a cool, cleansing hush against the damp sewer air.",
          "Blocking the stone steps looms Lord Vermin's carapace-armored <strong>Umber Crypt-Warden</strong> and two foaming plague-hounds! <em>'The eight-year contest belongs to Lord Vermin!'</em> it hisses!"
        ],
        enemy: { name: "Umber Crypt-Warden", desc: "Elite roachling assassin and plague-hounds guarding the Shroud of Tiberesh.", isBoss: true, hp: 54, ac: 15, atk: 7, dmg: 8, abilities: ["poison_spit", "cleave", "summon_minion"], resist: ["poison", "necrotic"], vuln: ["fire", "radiant"], xp: 170, gold: 115, items: ["bq_shroud_of_tiberesh"], weakCw: ["PLAGUE_ANTIDOTE", "FLOOD_FLUSHED"] },
        choices: [
          { t: "Lift the sacred Shroud of Tiberesh from the limestone sarcophagus!", to: 6 }
        ]
      },
      6: {
        zone: "Vault of Tiberesh • Offering Niche",
        title: "The Cedar Coffer",
        text: "As you fold the cool silver Shroud safely into your satchel, a glint behind the sarcophagus catches your eye—a hidden offering-niche holding a sealed cedar coffer heavy with ancient river-minted gold!",
        choices: [
          { t: "Inspect the cedar clasp for a hidden needle-trap before lifting the lid.", badge: "Lockpicking / Perception DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 7, fail: 7, failDmg: 4, passMsg: "You snap the poisoned brass pin harmlessly and pocket 50 GP in ancient river-gold!", failMsg: "A tiny needle pricks your thumb (-4 HP), though you still scoop up 35 GP!" }, onPass: { gold: 50 }, onFail: { gold: 35 } },
          { t: "Leave the tomb-gold untouched and race straight for the surface before Etiryp's fever peaks!", to: 7 }
        ]
      },
      7: {
        zone: "Highgate Rooftops • Desert Noon",
        title: "Umber Lookout Pursuit",
        text: "Emerging from a dry cistern wellhead into blinding desert noon, you spot Lord Vermin's chittering scouts flashing mirror-signals across the white limestone domes! Only a few streets separate you from Sister Starkfeather's sanctuary.",
        choices: [
          { t: "Duck beneath the crowded spice-bazaar awnings to shake the rooftop pursuit cleanly!", badge: "Stealth / Agility DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 8, fail: 8, failDmg: 3, passMsg: "You vanish cleanly through the saffron stalls and reach the sanctuary unharmed!", failMsg: "A sling-stone clips your shoulder (-3 HP) as you vault into Sister Starkfeather's courtyard!" } },
          { t: "Sprint boldly across the high limestone bridges straight to the sanctuary doors!", to: 8 }
        ]
      },
      8: {
        zone: "Sister Starkfeather's Sanctuary",
        title: "Balance of the Five Exalted",
        onEnter: { healHp: 12, msg: "Sister Starkfeather's sanctuary healers tend your wounds (+12 HP)!" },
        text: "Spinel and Galena immediately drape the Shroud of Tiberesh over fever-wracked Etiryp. A cool silver hush washes across his brow as the wasting sickness breaks! Bowing deeply, the ravenfolk agents press a heavy purse and a blessed replica cloak into your hands.",
        choices: [
          { t: "Slip out of Highgate's south gate before Lord Vermin's assassins regroup.", to: 9 }
        ]
      },
      9: {
        zone: "Lotus Trail • Above the River Nuria",
        title: "Desert Wind",
        text: "Behind you, the sun-bleached towers of Highgate gleam above the wide blue waters of the River Nuria. The balance of the Five Exalted holds for now—though Lord Vermin will not soon forget the hero who stole his prize.",
        choices: [
          { t: "Follow the caravan road back to Oakhaven!", to: 10 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Shadow-Walker of Highgate",
        text: "You outsmarted the Umbers beneath Highgate, saved Etiryp, and claimed the Shroud of Tiberesh!",
        ending: { type: "true", title: "Victor Under the Devil's Thumb", xp: 215, gold: 205, trophy: "Limestone Seal of Highgate" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. THE LEYSTONE OF THE INDIGO STAR (11 PAGES • LV 7)
  // ==========================================================
  bk_b6_eldritch_5_indigo_star: {
    id: "bk_b6_eldritch_5_indigo_star",
    title: "The Leystone of the Indigo Star",
    subtitle: "Western Wastes & Void Dragon Ixaranum",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Finnius Kalarex, Agent of Bemmea (Oakhaven Guildhall)",
    summary: "Accept Bemmean agent Finnius Kalarex's ley-line chime, fend off the fanatical Sons of Vael Turog, search the late mage Askalan's glass-dune camp in the blighted Western Wastes, calm the runaway Leystone, and confront the void dragon Ixaranum!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Bemmea Glass Gardens",
        title: "Ambush at the Teleportation Circle",
        safeRetreat: true,
        text: "Beneath the sun-drenched crystal dome of Bemmea's conservatory, Magocracy agent Finnius Kalarex presses a humming indigo ley-line chime into your palm to track the runaway Leystone found by the late mage Askalan. Moments before you step onto the glowing teleportation circle, masked zealots of the Sons of Vael Turog crash straight through the glass roof with crackling wands!",
        onEnter: { items: ["bq_indigo_star_chime"], msg: "Received the Bemmean Ley-Line Chime!" },
        enemy: { name: "Sons of Vael Turog", desc: "Arcane zealots seeking to seize the Leystone's power.", hp: 58, ac: 15, atk: 8, dmg: 9, abilities: ["nova", "shield_wall"], resist: ["psychic", "force"], vuln: ["lightning", "radiant"], xp: 170, gold: 80, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Step onto the humming teleportation circle to reach the Western Wastes!", to: 8 }
        ]
      },
      2: {
        zone: "Western Wastes Ruins",
        title: "The Singing Leystone",
        text: "At the center of the twisted violet glass dunes rises a forty-foot obsidian monolith pulsing with deep indigo starlight. A clear harmonic note vibrates through your ribs—a living cosmic shard, the Indigo Star, is trapped inside the runaway Leystone!",
        choices: [
          { t: "Harmonize your Bemmean chime to calm the Leystone's defensive wards!", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 3, fail: 3, failDmg: 7, passMsg: "The indigo wards part peacefully, weakening the void guardian ahead (LEYSTONE_CALMED)!", failMsg: "Arcane lightning jolts your hands (-7 HP) before the crystal unlocks!" }, onPass: { cw: "LEYSTONE_CALMED", xp: 35 } },
          { t: "Match the monolith's quiet off-beat to slip past the outer resonance unseen.", badge: "Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 3, fail: 3, passMsg: "You glide into the starlit sanctum before Ixaranum senses your step (LEYSTONE_CALMED)!", failMsg: "Glass shards crunch beneath your boots, echoing straight into the sanctum!" }, onPass: { cw: "LEYSTONE_CALMED", xp: 30 } },
          { t: "Step straight into the starlit chamber!", to: 3 }
        ]
      },
      3: {
        zone: "Sanctum of the Indigo Star",
        title: "Ixaranum the Void Dragon",
        text: "Circling the glowing Indigo Star like a moth of living darkness, the young void dragon Ixaranum unfurls wings flecked with cold constellations and unleashes a shattering pulse of cosmic gravity! 'The Star is my feast—begone, servants of Bemmea!'",
        enemy: { name: "Ixaranum, Young Void Dragon", desc: "Star-hungry void dragon claiming the empowered Leystone.", isBoss: true, hp: 76, ac: 16, atk: 9, dmg: 11, abilities: ["breath", "nova", "seismic_slam", "shield_wall"], resist: ["necrotic", "psychic", "cold"], vuln: ["radiant", "force"], xp: 265, gold: 185, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["LEYSTONE_CALMED", "VOID_ANCHOR"] },
        choices: [
          { t: "Set the sentient Indigo Star free into the safe cosmic wilds, disabling the runaway Leystone!", to: 4, onChoose: { cw: "STAR_FREED", healHp: 14, msg: "The Indigo Star pulses gratefully (+14 HP) before drifting safely away!" } },
          { t: "Seal the Indigo Star safely in a containment sphere for the Magocracy of Bemmea.", to: 4, onChoose: { gold: 100, msg: "Secured the Indigo Star for Bemmea's bonus bounty (+100 GP)!" } }
        ]
      },
      4: {
        zone: "Bemmea Glass Gardens",
        title: "Report to Finnius Kalarex",
        text: "Stepping back through the conservatory's teleportation circle, you find Finnius Kalarex overseeing gardeners sweeping shattered dome-glass. He listens intently as you recount Ixaranum's defeat and the quieting of the Western Wastes Leystone.",
        choices: [
          { t: "Accept the Magocracy's generous payment and depart for Oakhaven.", to: 5 }
        ]
      },
      5: {
        zone: "Oakhaven Road",
        title: "Quiet Ley Lines",
        text: "Along the long road east, the ominous violet sheen fades from the western horizon and the metallic static finally lifts from the evening wind.",
        choices: [
          { t: "Present your findings at Oakhaven's Guildhall.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Guildhall",
        title: "Arcane Acclaim",
        text: "Archivist Seraphina and the Guildhall mages gather eagerly around your star-charts and Askalan's surviving notes, marveling at the tale of the sentient Indigo Star.",
        choices: [
          { t: "Claim your guild honors!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Warden of the Indigo Star",
        text: "You ended the Western Wastes Leystone crisis, outmatched the Sons of Vael Turog, and bested the void dragon Ixaranum!",
        ending: { type: "true", title: "Master of the Indigo Leystone", xp: 295, gold: 285, trophy: "Indigo Starlight Prism" },
        choices: []
      },
      8: {
        zone: "Western Wastes • Glass Dunes",
        title: "Ash & Violet Crystal",
        text: "A flash of white fire deposits you atop fused dunes of jagged violet glass under an indigo-streaked sky. Half a mile ahead hums the towering Singing Leystone. To the left rests the collapsed silk tent of the late mage Askalan; to the right, unstable violet static crackles around a cracked frontier waystone.",
        choices: [
          { t: "Search the late mage Askalan's shattered camp for his notes on the void dragon.", to: 9 },
          { t: "Inspect the ley-cracked waystone crackling with indigo static.", to: 10 },
          { t: "March straight across the glass dunes toward the Singing Leystone!", to: 2 }
        ]
      },
      9: {
        zone: "Askalan's Shattered Camp",
        title: "Field Notes of the Indigo Star",
        text: "Half-buried beneath wind-drifted glass beads lies Askalan's scorched field desk, covered in star-charts and gravity-ward diagrams beside a warped iron supply case.",
        choices: [
          { t: "Study Askalan's gravity-anchor diagrams to counter Ixaranum's cosmic pull!", badge: "Arcana / Perception DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 8, fail: 8, failDmg: 5, passMsg: "You memorize Askalan's gravity-counter rune—ready to blunt Ixaranum's void blasts (VOID_ANCHOR)!", failMsg: "Residual ley-static arcs off the desk (-5 HP) before fading!" }, onPass: { cw: "VOID_ANCHOR", xp: 40 } },
          { t: "Pry open Askalan's warped iron supply case.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 8, fail: 8, passMsg: "The bent latch pops open—you recover 75 GP in Bemmean silver and a Healing Potion!", failMsg: "The heat-warped clasp refuses to budge." }, onPass: { gold: 75, items: ["health_potion"] } },
          { t: "Return to the glass dunes.", to: 8 }
        ]
      },
      10: {
        zone: "Ley-Cracked Waystone",
        title: "Static on the Dune Rim",
        text: "Violet sparks dance over a split basalt waystone bleeding runaway mana from the Leystone ahead. Shadowy, star-flecked shapes begin coalescing out of the crackling air!",
        choices: [
          { t: "Ground the waystone's runaway static cleanly with Survival lore.", badge: "Survival / Herbalism DC 14", check: { stat: "spirit", skill: "Survival", dc: 14, pass: 8, fail: 11, passMsg: "You channel the surge into the glass sand—banishing the static and anchoring your footing against void magic (VOID_ANCHOR)!", failMsg: "The violet static snaps into living form—two Wastes Void-Hounds lunge from the sparks!" }, onPass: { cw: "VOID_ANCHOR", xp: 35 } },
          { t: "Draw steel and cut down the coalescing Void-Hounds!", to: 11 },
          { t: "Withdraw quietly back to the glass dunes.", to: 8 }
        ]
      },
      11: {
        zone: "Ley-Cracked Waystone",
        title: "Wastes Void-Hounds",
        text: "Two translucent, star-speckled Wastes Void-Hounds leap out of the crackling violet air with snapping jaws of cold gravity!",
        enemy: { name: "Wastes Void-Hounds", desc: "Mana-warped predatory beasts drawn to the runaway Leystone.", hp: 48, ac: 14, atk: 7, dmg: 8, abilities: ["cleave", "nova"], resist: ["necrotic", "psychic"], vuln: ["radiant"], xp: 145, gold: 65, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 8 },
        choices: [
          { t: "Ground the quieted waystone (VOID_ANCHOR) and return to the dunes.", to: 8, onChoose: { cw: "VOID_ANCHOR", msg: "Anchored your footing against void gravity (VOID_ANCHOR)!" } },
          { t: "Absorb the grounded ward (VOID_ANCHOR) and march straight to the Singing Leystone!", to: 2, onChoose: { cw: "VOID_ANCHOR", msg: "Anchored against void gravity (VOID_ANCHOR) and approached the Leystone!" } }
        ]
      }
    }
  },

  // ==========================================================
  // 6. PALACE OF THE WIND LORDS (7 PAGES • LV 8)
  // ==========================================================
  bk_b6_eldritch_6_wind_lords: {
    id: "bk_b6_eldritch_6_wind_lords",
    title: "Palace of the Wind Lords",
    subtitle: "Flying Sky Palace, Gnoll Archthieves & Djinni Leyla",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Baron Raúl Cazagoza of Capleon (Oakhaven Market)",
    summary: "Board the floating Sky Palace commandeered by gnoll archthief matriarch Odjanbago to recover Baron Cazagoza's prized ivory-white camel, aid crippled air-spirit gearforged Aechatta, and liberate the enslaved djinni Leyla!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Sky Palace Cloud-Dock",
        title: "Aboard the Flying City",
        safeRetreat: true,
        text: "Drifting high above the Seven Cities, the marble Palace of the Wind Lords has been seized by gnoll archthief Odjanbago! Hiding behind a broken column sits Aechatta—a crippled gearforged housing a trapped air spirit—who whispers where Odjanbago holds the enslaved djinni Leyla and Baron Cazagoza's white camel!",
        choices: [
          { t: "Promise Aechatta you'll use a wish to free his air spirit if you liberate Leyla!", to: 2, onChoose: { cw: "AECHATTA_PROMISE", msg: "Aechatta shares the secret breeze-vent straight into the throne gallery!" } },
          { t: "Charge boldly down the cloud-swept colonnade!", to: 2 }
        ]
      },
      2: {
        zone: "Gale Colonnade",
        title: "Gnoll Archthieves",
        text: "Cackling gnoll raiders draped in stolen Capleon silks block the marble stables where Baron Cazagoza's spotless ivory camel stands tethered!",
        enemy: { name: "Odjanbago's Gnoll Archthieves", desc: "Greedy sky-pirate gnolls serving out of fear and avarice.", hp: 64, ac: 15, atk: 8, dmg: 9, abilities: ["cleave", "nova"], resist: ["lightning"], vuln: ["cold"], xp: 190, gold: 95, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["AECHATTA_PROMISE"] },
        choices: [
          { t: "Storm the Wind Throne Hall to confront Archthief Matriarch Odjanbago!", to: 3 }
        ]
      },
      3: {
        zone: "Hall of the Wind Throne",
        title: "Matriarch Odjanbago",
        text: "Lounging atop the floating palace's control throne with golden chains binding the weeping djinni Leyla, Archthief Matriarch Odjanbago snarls as hurricane gusts whirl around her!",
        enemy: { name: "Odjanbago, Gnoll Archthief Matriarch", desc: "Vicious gnoll warlord wielding stolen sky-palace wind magic.", isBoss: true, hp: 82, ac: 16, atk: 10, dmg: 11, abilities: ["cleave", "nova", "shield_wall", "seismic_slam"], resist: ["lightning", "thunder"], vuln: ["cold", "acid"], xp: 285, gold: 195, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["AECHATTA_PROMISE"] },
        choices: [
          { t: "Shatter Leyla's golden chains and ask her to free Aechatta's air spirit as well!", to: 4, onChoose: { items: ["bq_leyla_wind_ring"], healHp: 18, msg: "Stunned by your selflessness, Leyla emancipates Aechatta (+18 HP) and gifts Leyla's Freed-Djinni Band!" } }
        ]
      },
      4: {
        zone: "Sky Palace Cloud-Dock",
        title: "Flight of the Freed Spirits",
        text: "Aechatta's spirit erupts in joyous silver wind, soaring home to the Plane of Air as Leyla gently lowers you and the Baron's prized white camel safely back to Capleon!",
        choices: [
          { t: "Return the ivory camel to Baron Raúl Cazagoza!", to: 5 }
        ]
      },
      5: {
        zone: "Capleon Villa",
        title: "Baron Cazagoza's Bounty",
        text: "Overjoyed to see his beloved white camel unharmed, Baron Cazagoza pays out a princely reward.",
        choices: [
          { t: "Return to Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Skies",
        title: "Ally of the Wind",
        text: "A gentle warm breeze follows your cloak—Leyla's year-and-a-day friendship.",
        choices: [
          { t: "Complete the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Liberator of the Sky Palace",
        text: "Odjanbago's sky-raids are ended, and two ancient spirits of air fly free once more.",
        ending: { type: "true", title: "Champion of the Wind Lords", xp: 320, gold: 310, trophy: "Ivory Camel Medallion" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. THE UNDYING TOURNAMENT (7 PAGES • LV 9)
  // ==========================================================
  bk_b6_eldritch_7_undying_tourney: {
    id: "bk_b6_eldritch_7_undying_tourney",
    title: "The Undying Tournament",
    subtitle: "Gonderif Arena & The Corpse Tearer Legion",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Underworld Rescue Contract (Oakhaven Guildhall)",
    summary: "Infiltrate the brutal Corpse Tearer darakhul gladiator pits of Gonderif, ally with rebel captives Alejandra and mountain dwarf heir Khadamar, thwart treacherous gladiator Deskorma, and break out past the Masked Warden!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Gonderif Slave Pits",
        title: "Spellbinding Shackles",
        safeRetreat: true,
        text: "Beneath the bone-carved stands of Gonderif's Undying Tournament, nine defiant captives wear spellbinding shackles—including Zobeck ex-sergeant Alejandra and Ironcrag dwarf heir Khadamar, whose ruthless sister Deskorma plots his death in the sand!",
        choices: [
          { t: "Unlock Alejandra's and Khadamar's shackles and locate the secret pit escape hatch!", badge: "Lockpicking / Perception DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 2, fail: 2, passMsg: "Freed both allies and spotted the hidden escape tunnel beneath the arena grate!", failMsg: "The arena horn blares before you can pry the grate!" }, onPass: { cw: "PIT_ALLIES" } },
          { t: "Step out onto the bloody sands to incite a duel among the proud Corpse Tearer guards!", to: 2 }
        ]
      },
      2: {
        zone: "The Undying Arena",
        title: "Deskorma & The Corpse Tearers",
        text: "Roaring mithral-armored darakhul legionaries cheer as power-hungry gladiator Deskorma and Corpse Tearer champions rush across the sand!",
        enemy: { name: "Deskorma & Corpse Tearer Champions", desc: "Treacherous dwarf gladiator and mithral-clad darakhul duelists.", hp: 76, ac: 17, atk: 10, dmg: 11, undead: true, abilities: ["cleave", "shield_wall"], resist: ["necrotic", "poison"], vuln: ["radiant", "lightning"], xp: 245, gold: 120, items: ["bq_gonderif_mithral_mail"], flee: 1, weakCw: ["PIT_ALLIES"] },
        choices: [
          { t: "Lead the slave rebellion straight through the Duke's gate against the Masked Warden!", to: 3 }
        ]
      },
      3: {
        zone: "Arena Gatehouse",
        title: "The Masked Warden",
        text: "Blocking the hidden mine-lift out of Gonderif stands the towering Masked Warden and the darakhul duke's elite bodyguard! 'No meat leaves the Undying Tournament alive!'",
        enemy: { name: "The Masked Warden of Gonderif", desc: "Merciless darakhul arena-master wielding bone-cleaving steel.", isBoss: true, hp: 92, ac: 17, atk: 11, dmg: 12, undead: true, abilities: ["cleave", "shield_wall", "soul_drain", "seismic_slam"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 325, gold: 215, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["PIT_ALLIES"] },
        choices: [
          { t: "Escape through the secret pit tunnel with Alejandra and Khadamar!", to: 4 }
        ]
      },
      4: {
        zone: "Ironcrag Surface Exit",
        title: "Daylight at Last",
        text: "Emerging into crisp mountain air, grandmother-mage Alejandra weeps to see the sky again while Khadamar pledges the Ironcrag canton's eternal friendship!",
        onEnter: { healHp: 18, msg: "Alejandra casts a restorative ward (+18 HP) as you reach safety!" },
        choices: [
          { t: "Escort the freed rebels home to Zobeck and the Ironcrags.", to: 5 }
        ]
      },
      5: {
        zone: "Ironcrag Canton",
        title: "Heir Restored",
        text: "Khadamar's clan pays a royal ransom in dwarven gold for delivering their rightful heir.",
        choices: [
          { t: "Return to Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Guildhall",
        title: "Champions of Freedom",
        text: "The tale of the Gonderif Arena breakout inspires every sellsword in the hall.",
        choices: [
          { t: "Finish the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Breaker of the Undying Tournament",
        text: "You shattered the Masked Warden's grip and led Gonderif's bravest captives back to the sun.",
        ending: { type: "true", title: "Champion of the Undying Arena", xp: 365, gold: 350, trophy: "Broken Spellbinding Shackle" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. THE FROZEN CASTLE (11 PAGES • LV 10)
  // ==========================================================
  bk_b6_frozen_castle: {
    id: "bk_b6_frozen_castle",
    title: "The Frozen Castle",
    subtitle: "Crashed Skyreach Castle on Miklos Glacier",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Council of Waterdeep Envoy (Oakhaven Guildhall)",
    summary: "Race across the howling Miklos Glacier to the crashed flying fortress of Skyreach Castle, win the alliance of cloud giant Blagothkus and ice lord Brunvild, awaken the castle's steering spirit, and repel the Cult of the Dragon and white dragon Glazhael!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Miklos Glacier",
        title: "Wreck of Skyreach Castle",
        safeRetreat: true,
        text: "Half-buried in sapphire glacial crevasses lies the tilted flying fortress of Skyreach Castle, its cracked cloudstuff vaults still holding Tiamat's stolen northern hoard. Cloud giant master Blagothkus and his frost-bearded cousin Brunvild, ice lord of Uldoveld, eye you warily from the shattered drawbridge as black dragon-cult banners crest the snow-ridge!",
        choices: [
          { t: "Parley honorably with Blagothkus and Brunvild to forge an alliance against the Dragon Cult!", badge: "Persuasion / Spirit DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 2, fail: 2, passMsg: "Impressed by your fearless resolve, Blagothkus pledges his giants to hold the outer walls beside you!", failMsg: "The proud giants cross their massive arms—demanding proof of your steel before offering full trust." }, onPass: { cw: "GIANT_ALLIES", xp: 60, msg: "Forged an alliance with Blagothkus and Brunvild (+60 XP)!" } },
          { t: "Scout the blizzard-swept glacier ridge to spy on the advancing cult and orc warbands.", badge: "Survival DC 14", check: { stat: "spirit", skill: "Survival", dc: 14, pass: 8, fail: 8, passMsg: "You slip cleanly behind a wall of blue ice-seracs right above the raiders' staging line!", failMsg: "Biting sleet blinds your approach, yet you still reach the ridge overlook above the enemy camp!" } },
          { t: "Enter the tilted Cloud-Steering Tower immediately to inspect the castle's dormant spirit-helm.", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 9, fail: 9, passMsg: "Your arcane senses trace a humming dragon-cult sabotage sigil draining the helm's warmth!", failMsg: "Frost-crusted runes obscure the tower's inner chambers as you push inside." } }
        ]
      },
      2: {
        zone: "Skyreach Drawbridge",
        title: "Council on the Ice",
        text: "War-horns boom across Miklos Glacier as mountain orcs and frost-cloaked cultists surge down the ridge toward the cracked curtain wall. Blagothkus hefts his towering morningstar, gesturing toward both the outer battlements and the glowing frost-spire of the Steering Tower.",
        choices: [
          { t: "Hurry into the Cloud-Steering Tower to restore the castle's protective sky-wards first.", to: 9 },
          { t: "Circle along the glacier ridge to sabotage the raiders' siege sleds before they reach the wall.", to: 8 },
          { t: "Take your stand directly on the tilted battlements of the Outer Bailey!", to: 3 }
        ]
      },
      3: {
        zone: "Skyreach Outer Bailey",
        title: "Orc Raiders & Cult Vanguard",
        text: "Howling mountain orcs and frost-cloaked Cult of the Dragon fanatics swarm over the tilted battlements in a flurry of iron grapples and black-fletched arrows!",
        enemy: { name: "Dragon Cult & Glacier Orcs", desc: "Rival warbands racing to plunder crashed Skyreach Castle.", hp: 82, ac: 16, atk: 11, dmg: 11, abilities: ["cleave", "breath"], resist: ["cold"], vuln: ["fire"], xp: 250, gold: 120, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["GIANT_ALLIES", "AVALANCHE_STRIKE", "HARPOONS_LOST"] },
        choices: [
          { t: "Climb toward the Upper Keep as blinding white wings blot out the blizzard!", to: 4 }
        ]
      },
      4: {
        zone: "Upper Keep Courtyard",
        title: "Shadow Over the Spires",
        text: "As the last raiders tumble from the icy parapet, the howling gale suddenly freezes dead still. High above the cracked cloud-spires, a massive silhouette of pale ivory scales folds its wings and plummets straight toward the courtyard—Glazhael the Cloudchaser has come to reclaim the hoard!",
        choices: [
          { t: "Trigger Esclarotta's awakened sky-wards to sear Glazhael's wings as he lands!", reqCw: "CASTLE_AWAKENED", to: 5, onChoose: { cw: "WARD_BURN", healHp: 12, msg: "Golden sky-wards flare across the courtyard—scorching Glazhael and warming your limbs (+12 HP)!" } },
          { t: "Take cover behind a toppled giant pillar to weather the dragon's opening frost-squall!", badge: "Survival DC 14", check: { stat: "agility", skill: "Survival", dc: 14, pass: 5, fail: 5, failDmg: 8, passMsg: "You brace cleanly behind the carved marble, dodging the first hail of razor ice!", failMsg: "Shattered icicles lash your shoulders (-8 HP) as the white dragon slams down!" }, onPass: { cw: "FROST_COVER", xp: 45 } },
          { t: "Plant your boots in the open snow and meet the white dragon's dive head-on!", to: 5 }
        ]
      },
      5: {
        zone: "Skyreach Upper Keep",
        title: "Glazhael the Cloudchaser",
        text: "Diving through the howling sleet onto the frost-rimed courtyard crashes Glazhael—the ferocious Adult White Dragon leading the Cult of the Dragon's aerial assault, frost-vapor pouring from his jagged maw!",
        enemy: { name: "Glazhael, Adult White Dragon", desc: "Savage frost-breathing dragon determined to reclaim Tiamat's hoard.", isBoss: true, hp: 108, ac: 17, atk: 12, dmg: 14, abilities: ["breath", "seismic_slam", "shield_wall", "cleave"], resist: ["cold"], vuln: ["fire"], xp: 385, gold: 270, items: ["bq_skyreach_frost_greatsword"], weakCw: ["GIANT_ALLIES", "CASTLE_AWAKENED", "WARD_BURN", "FROST_COVER"] },
        choices: [
          { t: "Join Blagothkus at the crystal helm to lift Skyreach Castle back into the clouds!", to: 6 }
        ]
      },
      6: {
        zone: "Cloud-Steering Spire",
        title: "Skyreach Rises Again",
        text: "With Glazhael slain on the flagstones and the surviving cultists scattering across the glacier, Blagothkus lays his scarred hands upon the crystal helm. Groaning like waking thunder, the entire flying fortress tears free of Miklos Glacier as mist swirls around the battlements!",
        choices: [
          { t: "Channel your own arcane focus into the rune-spheres to steady the castle's ascent.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 7, fail: 7, passMsg: "Esclarotta's spirit chimes in gratitude—stabilizing the ascent and refilling your reserves (+8 MP, +50 XP)!", failMsg: "The castle lurches sharply before Blagothkus muscles the helm level." }, onPass: { healMp: 8, xp: 50 } },
          { t: "Help Brunvild secure the Council's coffers inside the cloudstuff vaults as the castle climbs.", to: 7 }
        ]
      },
      7: {
        zone: "Cloudstuff Vaults",
        title: "Tiamat's Hoard Reclaimed",
        text: "High above the blizzard, golden sunlight spills over the drifting ramparts. True to his giant's oath, Blagothkus unlocks the cloudstuff vaults and awards you a king's share of recovered northern gold and warming frost-elixirs for the Council of Waterdeep!",
        onEnter: { healHp: 20, gold: 150, msg: "Skyreach Castle is secured (+20 HP, +150 GP recovered hoard)!" },
        choices: [
          { t: "Descend to the glacier outpost aboard a giant-forged wind-skiff.", to: 10 }
        ]
      },
      8: {
        zone: "Miklos Glacier Ridge",
        title: "The Raiders' Siege Sleds",
        text: "Crouched behind jagged blue seracs, you watch mountain orcs hauling an iron-shod ice-ram toward the south gate while dragon-cultists lash heavy frost-harpoons to a timber sled.",
        choices: [
          { t: "Creep down and sever the sled's anchor-ropes to send the harpoons plunging into a crevasse!", badge: "Stealth / Detect Traps DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 3, fail: 3, failDmg: 7, passMsg: "The sled vanishes into the blue abyss—and you snatch a dropped cultist purse (+65 GP, +55 XP)!", failMsg: "An orc sentry spots your cloak and hurls a jagged ice-axe (-7 HP) as you race back to the wall!" }, onPass: { cw: "HARPOONS_LOST", gold: 65, xp: 55 } },
          { t: "Pry loose a balanced ice-shelf to trigger a controlled snow-slide onto the orc vanguard!", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 3, fail: 3, failDmg: 6, passMsg: "A roaring wave of snow scatters half the orc warband before they even reach the battlements (+55 XP)!", failMsg: "Freezing powder tumbles back across your boots (-6 HP) as the raiders charge!" }, onPass: { cw: "AVALANCHE_STRIKE", xp: 55 } },
          { t: "Fall back swiftly to defend the Outer Bailey wall!", to: 3 }
        ]
      },
      9: {
        zone: "Cloud-Steering Tower",
        title: "Esclarotta's Bound Spirit",
        text: "Inside the ice-rimed spire, pale rune-spheres orbit a fractured crystal steering helm where the spirit of Blagothkus's late wife Esclarotta slumbers. A jagged obsidian cult-sigil has been hammered into the dais, siphoning the castle's warmth—and beside it sits an iron-locked giant supply chest.",
        choices: [
          { t: "Shatter the obsidian sabotage sigil and re-attune Esclarotta's ancient sky-wards!", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 3, fail: 3, failDmg: 7, passMsg: "Warm golden light floods the tower—awakening Skyreach's defensive wards (+10 MP, +65 XP)!", failMsg: "Frost-feedback jolts your hands (-7 HP), though the sigil cracks!" }, onPass: { cw: "CASTLE_AWAKENED", healMp: 10, xp: 65 } },
          { t: "Pick the frosted padlock on the emergency giant-scale supply chest before rushing outside.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 3, fail: 3, passMsg: "Inside wait warming frost-salves and 80 GP in northern silver (+12 HP, +80 GP, +45 XP)!", failMsg: "The frozen tumblers jam tight as war-horns summon you back to the battlements!" }, onPass: { gold: 80, healHp: 12, xp: 45 } },
          { t: "Race back to the Outer Bailey as the siege reaches the wall!", to: 3 }
        ]
      },
      10: {
        zone: "Northern Glacier Outpost",
        title: "Council's Commendation",
        text: "Snow crunches beneath your boots as the wind-skiff touches down beside the lantern-lit tents of the northern outpost. Council of Waterdeep envoys clasp your hands in awe, inspecting Glazhael's frozen fang and tallying the rescued treasury that will never feed Tiamat's war-chest.",
        choices: [
          { t: "Return to Oakhaven's Guildhall with the tale of Skyreach Castle!", to: 11 }
        ]
      },
      11: {
        zone: "Oakhaven Guildhall • Epilogue",
        title: "Victor of the Frozen Castle",
        text: "Back in Oakhaven, bards strike up new ballads of the Frozen Castle and the hero who stood beside cloud giants against a white dragon. Far to the north, Skyreach Castle sails cleanly through the high clouds—denied to the Cult of the Dragon forever.",
        ending: { type: "true", title: "Conqueror of Skyreach Glacier", xp: 430, gold: 410, trophy: "Glazhael's Frozen Fang" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. GRIMALKIN I: THE BEAUTIFUL GNOLL (7 PAGES • LV 3)
  // Grimalkin Trilogy (Part 1 of 3 — Sequel to Cat and Mouse)
  // ==========================================================
  bk_b6_grimalkin_1: {
    id: "bk_b6_grimalkin_1",
    title: "Grimalkin I: The Beautiful Gnoll",
    subtitle: "Grimalkin Trilogy (Part 1 of 3) • Princess Karima & The Mortuary",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Salon Invitation from 'Princess' Karima Gamila (Oakhaven Market)",
    summary: "Return to Per-Bastet at the invitation of cunning gnoll salon-hostess 'Princess' Karima Gamila, investigate the dead Scholar pulled from the River of Sand, and track down werecrocodile Abdul-Haqq's spy Sweet Hasna!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Per-Bastet • Karima's Salon",
        title: "The Beautiful Gnoll",
        safeRetreat: true,
        text: "After the Grimalkin Eye surfaced in Per-Bastet, brilliant gnoll socialite 'Princess' Karima Gamila deduced there must also be a Grimalkin Body! She hires you to inspect a drowned Scholar's corpse at the charnel house—before her bitter enemy, werecrocodile thief-lord Abdul-Haqq, steals the clues!",
        choices: [
          { t: "Examine the Scholar's pockets carefully at the Per-Bastet Mortuary.", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 2, passMsg: "Invisible footprints! Abdul-Haqq's agent Sweet Hasna just slipped out with the Calling Cat and half a rhyming map!", failMsg: "The mortuary reeks of myrrh—you spot fresh scuffle marks toward the alley!" }, onPass: { cw: "HASNA_TRACKED" } },
          { t: "Question the frightened mortuary attendants immediately.", to: 2 }
        ]
      },
      2: {
        zone: "Charnel House Alley",
        title: "Sweet Hasna & The Dogs of Per-Bastet",
        text: "Cornered beneath striped spice-awnings, Abdul-Haqq's jealous henchwoman Sweet Hasna clutches the eerie Calling Cat pendant around her neck while Dogs of Per-Bastet thugs draw curved blades!",
        enemy: { name: "Sweet Hasna & Thieves' Guild Dogs", desc: "Jealous spy and cutthroats of the Dogs of Per-Bastet.", isBoss: true, hp: 32, ac: 12, atk: 5, dmg: 6, abilities: ["cleave", "poison_spit"], resist: ["poison"], vuln: ["radiant"], xp: 85, gold: 45, items: ["bq_calling_cat_charm"], weakCw: ["HASNA_TRACKED"] },
        choices: [
          { t: "Claim Part One of the ancient rhyming map and the Calling Cat!", to: 3 }
        ]
      },
      3: {
        zone: "Per-Bastet Rooftops",
        title: "Watched From Every Shadow",
        text: "As you study the first half of the rhyme ('Walk one hundred and twenty karams from the Way of Bastet bridge...'), Abdul-Haqq's imp spy Sharbit flutters away into the dusk—and eerie undead footsteps echo from the River of Sand!",
        choices: [
          { t: "Prepare for Part 2: The Plot Thickens!", to: 4 }
        ]
      },
      4: {
        zone: "Spice-Market Inn",
        title: "Karima's Cipher",
        text: "Princess Karima smiles knowingly over spiced tea: 'Now three factions hunt us—my rivals, the Dogs, and whatever guards the Growling Sanctuary!'",
        onEnter: { healHp: 8, msg: "Rested at Karima's salon (+8 HP)." },
        choices: [
          { t: "Advance to Part 2!", to: 5 }
        ]
      },
      5: {
        zone: "District of the Cat",
        title: "Half a Riddle",
        text: "Only finding the second half of the rhyme will reveal the buried sanctuary.",
        choices: [
          { t: "Unlock Grimalkin II!", to: 6 }
        ]
      },
      6: {
        zone: "Per-Bastet Twilight",
        title: "Part 1 Complete",
        text: "The Calling Cat hums faintly against your chest.",
        choices: [
          { t: "Complete Part 1!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Caught in the Caper",
        text: "You seized the Calling Cat and the first half of the map! <strong>Grimalkin II: The Plot Thickens</strong> is now unlocked!",
        ending: { type: "true", title: "Investigator of Per-Bastet (Grimalkin I)", xp: 135, gold: 120, trophy: "Scholar's First Rhyme-Scroll" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. GRIMALKIN II: THE PLOT THICKENS (7 PAGES • LV 4)
  // Grimalkin Trilogy (Part 2 of 3 • Prerequisite: bk_b6_grimalkin_1)
  // ==========================================================
  bk_b6_grimalkin_2: {
    id: "bk_b6_grimalkin_2",
    reqQuest: "bk_b6_grimalkin_1",
    title: "Grimalkin II: The Plot Thickens",
    subtitle: "Grimalkin Trilogy (Part 2 of 3) • Abdul-Haqq & Sanctuary Undead",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Unlocks after Grimalkin I: The Beautiful Gnoll",
    summary: "Survive a three-way showdown in Per-Bastet as undead hunters pursue the Calling Cat and werecrocodile crime-lord Abdul-Haqq ambushes you from his wind-chime den—then unite both halves of the rhyming map!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Per-Bastet Night Bazaar",
        title: "Hunters of the Calling Cat",
        safeRetreat: true,
        text: "Drawn straight to the Calling Cat pendant, bandaged feline-masked undead emerge from the dry sand-waves of the River of Sand to punish anyone meddling with the Growling Sanctuary!",
        enemy: { name: "Sanctuary Sand-Undead", desc: "Mummified guardians tracking the Calling Cat charm.", hp: 38, ac: 13, atk: 6, dmg: 6, undead: true, abilities: ["cleave", "soul_drain"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 100, gold: 45, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Track imp spy Sharbit straight to Abdul-Haqq's wind-chime lair!", to: 2 }
        ]
      },
      2: {
        zone: "Abdul-Haqq's Chime-Den",
        title: "The Jealous Werecrocodile",
        text: "Beneath dozens of chiming gold-and-obsidian wind chimes, massive gnoll-werecrocodile Abdul-Haqq lunges out from silk cushions beside a cobalt pitcher and warm crocodile eggs! 'Karima's pets will make a fine supper!'",
        enemy: { name: "Abdul-Haqq & Imp Sharbit", desc: "Cunning gnoll/werecrocodile Dogs-guild boss and his imp spy.", isBoss: true, hp: 46, ac: 14, atk: 7, dmg: 7, abilities: ["poison_spit", "cleave", "summon_minion"], resist: ["fire", "poison"], vuln: ["cold", "radiant"], xp: 150, gold: 95, items: rollRandomLoot(["weapon", "accessory"], 1, "rare") },
        choices: [
          { t: "Seize Part Two of the rhyming text and raid the gold-bound wind chimes!", to: 3, onChoose: { gold: 80, cw: "FULL_RHYME", msg: "United BOTH halves of the rhyme and claimed 80 GP in Per-Bastet curios!" } }
        ]
      },
      3: {
        zone: "Way of Bastet Bridge",
        title: "Measuring the Sand River",
        text: "With both verses combined, the exact coordinates snap into focus: 303 feet northwest upstream of the Way of Bastet bridge, and 46 feet straight down beneath the undulating River of Sand!",
        choices: [
          { t: "Buy stout rope and an iron fixing-stake for the dive into the sand!", to: 4 }
        ]
      },
      4: {
        zone: "Sand-River Bank",
        title: "Ready for the Plunge",
        text: "Princess Karima nods with glittering eyes as you knot the rope around your stake.",
        onEnter: { healHp: 12, msg: "Prepared gear and rested (+12 HP) before the dive!" },
        choices: [
          { t: "Unlock Part 3: The Growling Sanctuary!", to: 5 }
        ]
      },
      5: {
        zone: "Bridge of Bastet",
        title: "Part 2 Complete",
        text: "The hidden entrance waits beneath forty-six feet of flowing dry sand.",
        choices: [
          { t: "Advance to Part 3!", to: 6 }
        ]
      },
      6: {
        zone: "Riverbank Stake",
        title: "Ties Checked",
        text: "Everything is ready for the final chapter.",
        choices: [
          { t: "Complete Part 2!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Riddle Unlocked",
        text: "Abdul-Haqq is beaten and the secret of the Growling Sanctuary is yours! <strong>Grimalkin III: The Growling Sanctuary</strong> is now unlocked!",
        ending: { type: "true", title: "Rival of the Dogs (Grimalkin II)", xp: 185, gold: 170, trophy: "Gold-Inlaid Obsidian Chimes" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. GRIMALKIN III: THE GROWLING SANCTUARY (7 PAGES • LV 5)
  // Grimalkin Trilogy (Part 3 of 3 • Prerequisite: bk_b6_grimalkin_2)
  // ==========================================================
  bk_b6_grimalkin_3: {
    id: "bk_b6_grimalkin_3",
    reqQuest: "bk_b6_grimalkin_2",
    title: "Grimalkin III: The Growling Sanctuary",
    subtitle: "Grimalkin Trilogy (Part 3 of 3) • Beneath the River of Sand",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Unlocks after Grimalkin II: The Plot Thickens",
    summary: "Dive forty-six feet down through the dry waves of the River of Sand into the ancient Growling Sanctuary, defeat its spectral feline guardians, and claim the legendary Grimalkin Idol!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Under the River of Sand",
        title: "The Eye Entrance",
        safeRetreat: true,
        text: "Holding your breath as dry sand surges like water around your cloak, you haul yourself hand-over-hand down the knotted rope forty-six feet until your boots strike a carved stone eye-portal—the Growling Sanctuary!",
        choices: [
          { t: "Hold steady against the sand-current and slip through the stone iris!", badge: "Athletics / Might DC 12", check: { stat: "might", skill: "Athletics", dc: 12, pass: 2, fail: 2, failDmg: 5, passMsg: "You tumble cleanly onto the dry sandstone floor inside!", failMsg: "Crushing sand scrapes your lungs (-5 HP) before you push through!" } },
          { t: "Invoke Bastet's prayer from the rhyme as you enter!", badge: "Spirit DC 12", check: { stat: "spirit", skill: "Arcana", dc: 12, pass: 2, fail: 2, passMsg: "The dry sand parts gently—blessing your entry!", failMsg: "The ancient temple stays silent." }, onPass: { cw: "BASTET_RHYME" } }
        ]
      },
      2: {
        zone: "Hall of Great Cats",
        title: "Spectral Lions & Sand-Mummies",
        text: "Carved basalt statues of lions and leopards shimmer with amber fire—leaping down as spectral feline guardians to protect the bloated idol at the sanctum's heart!",
        enemy: { name: "Growling Sanctuary Guardians", desc: "Ancient spectral lions and mummified cat-priests.", hp: 50, ac: 14, atk: 7, dmg: 8, undead: true, abilities: ["seismic_slam", "soul_drain"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 150, gold: 80, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["BASTET_RHYME"] },
        choices: [
          { t: "Enter the Vault of the Empty Socket!", to: 3 }
        ]
      },
      3: {
        zone: "Sanctum of the Grimalkin",
        title: "The Grimalkin Idol",
        text: "Upon a sandstone pedestal sits the uncanny Grimalkin Idol—a bloated smug-faced cat statue with a single empty, blood-stained eye socket! Rising in golden fury to defend the artifact is the High Keeper of the Sanctuary!",
        enemy: { name: "High Keeper of the Growling Sanctuary", desc: "Feline-masked immortal guardian of the Grimalkin Idol.", isBoss: true, hp: 58, ac: 15, atk: 8, dmg: 8, undead: true, abilities: ["soul_drain", "shield_wall", "nova", "summon_minion"], resist: ["necrotic", "poison"], vuln: ["radiant", "fire"], xp: 185, gold: 130, items: ["bq_grimalkin_idol"], weakCw: ["BASTET_RHYME"] },
        choices: [
          { t: "Secure the Grimalkin Idol and ascend the sand-shaft back to daylight!", to: 4 }
        ]
      },
      4: {
        zone: "Per-Bastet Riverbank",
        title: "Karima's Applause",
        text: "Spitting desert sand onto the embankment, you emerge triumphant with the legendary Grimalkin Idol! Princess Karima bows gracefully, paying a kingly finder's fee for letting her study its lore.",
        choices: [
          { t: "Celebrate the completion of the Grimalkin Trilogy!", to: 5 }
        ]
      },
      5: {
        zone: "Grand Bazaar of Per-Bastet",
        title: "Master of the Cat City",
        text: "From the Perfume District to the River of Sand, whispers of your legendary dive earn awe.",
        choices: [
          { t: "Sail north back to Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Tavern",
        title: "Sand Still in Your Boots",
        text: "Even Oakhaven's tavern cats line up solemnly to purr at your feet.",
        choices: [
          { t: "Complete the Grimalkin Trilogy!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Master of the Growling Sanctuary",
        text: "You solved the ancient rhyme, braved the River of Sand, and claimed the mythic Grimalkin Idol.",
        ending: { type: "true", title: "Conqueror of the Growling Sanctuary", xp: 230, gold: 225, trophy: "Amber Fang of Bastet" },
        choices: []
      }
    }
  }
});
