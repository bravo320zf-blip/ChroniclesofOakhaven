/* ============================================================
   CHRONICLES OF OAKHAVEN — BOOK QUESTS BATCH 025 (FINAL BATCH!)
   11 Wastes-Border Adventures (Lv 4 – Lv 11):
   - Bleakspire, Tower of the Lich King (Lv 10)
   - Rustspike, Castle of the Lord of Ruin (Lv 9)
   - Cathedral of the Black Goat (Lv 7)
   - Ghost Light Marshes (Lv 5)
   - Goblin Town of Nichenevin (Lv 4)
   - Tangleside, Chaos Wastes Village (Lv 5)
   - Maze Caverns of the Wasteland Drake (Lv 8)
   - Nygethuaac, the Dread Colossus (Lv 10)
   - Raw Chaos Portal (Lv 9)
   - River of Alchemy (Lv 6)
   - Vault of the God-King (Lv 11)
   All quests use autoDiscover: false (Inn Rumor Pool).
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // 1. BLEAKSPIRE, TOWER OF THE LICH KING (7 PAGES • LV 10)
  bk_b25_bleakspire: {
    id: "bk_b25_bleakspire",
    title: "Bleakspire: Tower of the Lich King",
    subtitle: "The Flinty Hills & The Black Obsidian Spire",
    difficulty: "Very Hard",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Venture into a remote valley of the flinty hills where the ancient Lich King of Bleakspire gathers fallen warlords beneath a lightning-scarred spire!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Flinty Valley Approach",
        title: "Shadow of Bleakspire",
        safeRetreat: true,
        text: "Four hundred years of ash and flint surround the needle-black tower of Bleakspire. Pale violet arcs dance down its iron lightning-rods while skeletal legionnaires patrol the shattered causeway.",
        choices: [
          { t: "Scale the cracked flint-ridge behind the tower to bypass the main gatehouse.", badge: "Stealth / Athletics DC 16", check: { stat: "agility", skill: "Stealth", dc: 16, pass: 2, fail: 2, passMsg: "You drop onto the upper battlement unseen, flanking the spire's guards!", failMsg: "Loose flint clatters down the slope—undead sentinels lock shields!" }, onPass: { cw: "SPIRE_FLANKED" } },
          { t: "March straight across the causeway with steel and ward-light ready!", to: 2 }
        ]
      },
      2: {
        zone: "Bleakspire Gatehouse",
        title: "Ash-Bound Legion",
        text: "Tall skeletal doom-champions in pitted bronze armor march out of the smoking archway, leveling crackling necrotic glaives!",
        enemy: { name: "Bleakspire Doom-Guards", desc: "Ancient undead sentinels bound to the Lich King's iron tower.", hp: 92, ac: 17, atk: 11, dmg: 14, undead: true, xp: 260, gold: 135, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["SPIRE_FLANKED"] },
        choices: [
          { t: "Ascend the spiral gallery toward the Lich King's lightning-crowned sanctum.", to: 3 }
        ]
      },
      3: {
        zone: "Lightning Gallery",
        title: "The Grounding Rods",
        text: "Copper coils channel storm-energy directly into the Lich King's phylactery dais above!",
        onEnter: { healHp: 14, msg: "A forgotten paladin's restorative draught mends +14 HP!" },
        choices: [
          { t: "Sever the copper storm-conduit to drain the Lich King's necrotic shield!", badge: "Arcana / Detect Traps DC 16", check: { stat: "arcana", skill: "Detect Traps", dc: 16, pass: 4, fail: 4, passMsg: "Blue lightning grounds harmlessly into the stone—shattering the Lich King's ward!", failMsg: "An arc singes your cloak as the iron throne doors swing wide!" }, onPass: { cw: "RODS_SEVERED" } },
          { t: "[Turn Undead] Stride straight into the storm-lit throne room!", reqSpell: "Turn Undead", to: 4 }
        ]
      },
      4: {
        zone: "Bleakspire Crown Sanctum",
        title: "The Lich King of Bleakspire",
        text: "Enthroned amid swirling ash and jagged storm-glass sits the Lich King of Bleakspire, raising a crackling scepter of blackened bone!",
        enemy: { name: "Lich King of Bleakspire", desc: "An immortal undead sovereign commanding storm-fire and ash.", hp: 116, ac: 18, atk: 12, dmg: 16, undead: true, xp: 390, gold: 260, items: ["bq_bleakspire_scepter"], weakCw: ["SPIRE_FLANKED", "RODS_SEVERED"] },
        choices: [
          { t: "Shatter the obsidian phylactery altar before the spire collapses!", to: 5 }
        ]
      },
      5: {
        zone: "Crumbling Causeway",
        title: "Out of the Ash",
        text: "As the phylactery cracks, the storm-clouds above Bleakspire part for the first time in centuries.",
        choices: [
          { t: "Salvage the Lich King's gilded war-chest and descend into the valley.", to: 6 }
        ]
      },
      6: {
        zone: "Flinty Hills Overlook",
        title: "A Valley Freed",
        text: "Border scouts cheer from the ridge as Bleakspire's violet beacon goes dark forever.",
        choices: [
          { t: "Return to Oakhaven in triumph.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Fall of Bleakspire",
        text: "The Lich King of Bleakspire is reduced to silent dust, and the flinty hills breathe free once more.",
        ending: { type: "true", title: "Conqueror of Bleakspire", xp: 520, gold: 410, trophy: "Iron Lightning-Crown of Bleakspire" },
        choices: []
      }
    }
  },

  // 2. RUSTSPIKE, CASTLE OF THE LORD OF RUIN (7 PAGES • LV 9)
  bk_b25_rustspike: {
    id: "bk_b25_rustspike",
    title: "Rustspike: Castle of the Lord of Ruin",
    subtitle: "The Iron-Spiked Tor & The Oni Tyrant's Keep",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Storm the rusted iron fortress of Rustspike atop its bleak tor and topple the ferocious oni tyrant known as the Lord of Ruin!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Base of Rustspike Tor",
        title: "Walls of Jagged Iron",
        safeRetreat: true,
        text: "Sheathed in rusting plate and studded with blades taken from fallen foes, Rustspike looms over the blasted plains. The oni warlord inside demands crushing tribute from every border village!",
        choices: [
          { t: "Slip through the rusted drainage grate beneath the iron barbican.", badge: "Lockpicking / Stealth DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 2, fail: 2, passMsg: "The rusted bars give way silently—you catch the courtyard garrison unawares!", failMsg: "Screaming iron alerts the warlord's doom-champions!" }, onPass: { cw: "GRATE_BREACHED" } },
          { t: "Challenge the iron gates openly to draw out the tyrant's vanguard!", to: 2 }
        ]
      },
      2: {
        zone: "Spiked Courtyard",
        title: "Warlord's Vanguard",
        text: "Chaos-scarred mercenaries and horned doom-champions charge across the rusted flagstones!",
        enemy: { name: "Rustspike Doom-Champions", desc: "Brutal spiked-plate enforcers sworn to the Lord of Ruin.", hp: 84, ac: 16, atk: 10, dmg: 13, xp: 235, gold: 120, items: rollRandomLoot(["consumable", "weapon"], 1, "very_rare"), flee: 1, weakCw: ["GRATE_BREACHED"] },
        choices: [
          { t: "Climb the rusted grand stair into the Lord of Ruin's hall.", to: 3 }
        ]
      },
      3: {
        zone: "Trophy Hall of Blades",
        title: "Stolen Banners",
        text: "Rows of captured village shields line the iron pillars beside a locked tribute coffer.",
        onEnter: { healHp: 12, gold: 80, msg: "You liberate +80 GP in village tribute and patch your wounds (+12 HP)!" },
        choices: [
          { t: "Knock over the burning oil-braziers to fill the throne-hall with blinding smoke!", badge: "Strength / Athletics DC 15", check: { stat: "might", skill: "Athletics", dc: 15, pass: 4, fail: 4, passMsg: "Choking smoke blinds the oni tyrant as you burst into the throne room!", failMsg: "The heavy brazier clangs loudly—the Lord of Ruin stands waiting!" }, onPass: { cw: "BRAZIER_SMOKE" } },
          { t: "Kick open the spiked iron doors to the Great Hall!", to: 4 }
        ]
      },
      4: {
        zone: "Throne of Scrap-Iron",
        title: "The Lord of Ruin",
        text: "Towering in crimson skin and jagged iron plate, the ferocious oni tyrant hefts a colossal rusted glaive crackling with frost and ruin!",
        enemy: { name: "The Lord of Ruin", desc: "A colossal oni warlord commanding the iron fortress of Rustspike.", hp: 106, ac: 17, atk: 11, dmg: 15, xp: 350, gold: 230, items: ["bq_rustspike_glaive"], weakCw: ["GRATE_BREACHED", "BRAZIER_SMOKE"] },
        choices: [
          { t: "Lower the tyrant's iron banner and free the captive tribute-bearers.", to: 5 }
        ]
      },
      5: {
        zone: "Rustspike Ramparts",
        title: "Breaking the Tyranny",
        text: "Without their feared oni master, the remaining raiders scatter into the badlands while the freed villagers cheer.",
        choices: [
          { t: "Escort the liberated villagers down from the bleak tor.", to: 6 }
        ]
      },
      6: {
        zone: "Borderland Road",
        title: "Tribute Returned",
        text: "The borderland elders insist you keep a generous champion's bounty from the tyrant's iron vault.",
        choices: [
          { t: "Ride back toward Oakhaven.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Ruin Undone",
        text: "Rustspike stands empty atop its tor, and the border villages sleep free of the Lord of Ruin's shadow.",
        ending: { type: "true", title: "Breaker of Rustspike", xp: 470, gold: 365, trophy: "Iron Horn of the Lord of Ruin" },
        choices: []
      }
    }
  },

  // 3. CATHEDRAL OF THE BLACK GOAT (11 PAGES • LV 7)
  bk_b25_cathedral_black_goat: {
    id: "bk_b25_cathedral_black_goat",
    title: "Cathedral of the Black Goat",
    subtitle: "The Blasted Forest & Mother Speaker Bonabella's Fane",
    difficulty: "Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Infiltrate a half-rebuilt dark cathedral in the Blasted Forest where Mother Speaker Bonabella's cult is tainting village food with cursed 'mother's milk'!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Blasted Forest Edge",
        title: "Tainted Tribute",
        safeRetreat: true,
        text: "Twisted black pines frame a sprawling stone cathedral being rebuilt by fanatical cultists. Borderland herbalist Rowan whispers from the brambles that nearby villages have fallen ill from tainted provisions laced with foul cult brew—and Mother Speaker Bonabella is preparing a grand consecration inside!",
        choices: [
          { t: "Slip past the chanting acolytes into the tainted larder behind the nave.", badge: "Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 2, fail: 3, passMsg: "You overturn the tainted clay vats silently, robbing the cultists of their zeal!", failMsg: "A horned priestess spots your shadow and strikes the iron alarm bell!" }, onPass: { cw: "VATS_DESTROYED" } },
          { t: "Study the timber scaffolding and bell-ropes hanging above the main nave.", badge: "Perception DC 14", check: { stat: "agility", skill: "Perception", dc: 14, pass: 2, fail: 3, passMsg: "You spot a frayed counterweight rope pinned right above the cultists' staging aisle!", failMsg: "Loose masonry clatters from the broken arch—antler-masked zealots rush the doorway!" }, onPass: { cw: "SCAFFOLD_LOOSE" } },
          { t: "March straight through the thorn-draped cathedral doors with steel drawn!", to: 3 }
        ]
      },
      2: {
        zone: "Cloister Shadows",
        title: "Beneath the Broken Arch",
        text: "Smoke from sour tallow candles curls down the mossy cloister while chanting swells inside the half-roofed nave. You hold the upper hand before the cultists know you are here.",
        choices: [
          { t: "Sever the counterweight rope to drop heavy timber scaffolding across the cultists' aisle!", reqCw: "SCAFFOLD_LOOSE", to: 4 },
          { t: "Storm the cathedral nave from the cloister side-door!", to: 3 }
        ]
      },
      3: {
        zone: "Cathedral Nave",
        title: "Cult of the Woods",
        text: "Antler-masked cultists and twisted woodland zealots rush down the mossy aisles waving curved sacrificial sickles!",
        enemy: { name: "Black Goat Cultists", desc: "Fanatical ritualists restoring the dark cathedral in the Blasted Forest.", hp: 66, ac: 15, atk: 8, dmg: 11, resist: ["poison"], vuln: ["fire"], xp: 170, gold: 85, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["VATS_DESTROYED", "SCAFFOLD_LOOSE"] },
        choices: [
          { t: "Slip into the quiet sacristy alcove beside the flickering apse!", to: 4 }
        ]
      },
      4: {
        zone: "Sacristy Alcove",
        title: "Purifying Silverleaf",
        text: "Behind a barred oak vestry door you free a captive village herbalist named Lyra. From her hidden satchel she draws bundles of pure silverleaf—the one herb that neutralizes Bonabella's toxic brew—and brews a quick restorative draft.",
        onEnter: { healHp: 14, msg: "Lyra's pure silverleaf tea restores +14 HP!" },
        choices: [
          { t: "Crush the silverleaf into the main incense brazier to shatter Bonabella's dark trance!", badge: "Herbalism DC 14", check: { stat: "arcana", skill: "Herbalism", dc: 14, pass: 5, fail: 6, passMsg: "Clean white smoke floods the altar—shattering Bonabella's dark ward!", failMsg: "Sour fumes billow back as Bonabella wheels around with eyes blazing!" }, onPass: { cw: "ALTAR_PURGED" } },
          { t: "[Firebolt] Ignite the silverleaf bundles inside the swinging altar censer from cover!", reqSpell: "Firebolt", onPass: { cw: "ALTAR_PURGED" }, to: 5 },
          { t: "Trace a purifying counter-ward across the blackened goat-runes on the threshold.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 5, fail: 6, passMsg: "Pale gold sparks race down the flagstones, cracking Bonabella's profaned circle!", failMsg: "Dark lightning snaps off the stone as Bonabella summons her power!" }, onPass: { cw: "ALTAR_PURGED" } },
          { t: "Step straight into the apse to confront Mother Speaker Bonabella at the stone altar!", to: 6 }
        ]
      },
      5: {
        zone: "Purified Apse",
        title: "Clean White Smoke",
        text: "Fragrant silverleaf smoke rolls across the high altar like morning mist! Bonabella gasps as her profane ward cracks and the foul green glow fades from her braided wool vestments.",
        onEnter: { cw: "ALTAR_PURGED", msg: "Mother Speaker Bonabella's dark ward is shattered!" },
        choices: [
          { t: "Press forward and bring down Mother Speaker Bonabella!", to: 6 }
        ]
      },
      6: {
        zone: "High Altar of the Goat",
        title: "Mother Speaker Bonabella",
        text: "Draped in braided black wool and crowned with twisted ram-horns, Mother Speaker Bonabella calls down eldritch storm-sparks to defend her profane fane!",
        enemy: { name: "Mother Speaker Bonabella", desc: "High priestess of the Blasted Forest's dark cathedral.", isBoss: true, hp: 82, ac: 16, atk: 9, dmg: 13, abilities: ["poison_spit", "summon_minion"], resist: ["poison", "necrotic"], vuln: ["fire", "radiant"], xp: 245, gold: 165, items: ["bq_black_goat_censer"], weakCw: ["VATS_DESTROYED", "ALTAR_PURGED"] },
        choices: [
          { t: "Topple the dark altar and inspect the iron-chained tithe chest beneath!", to: 7 }
        ]
      },
      7: {
        zone: "Toppled High Altar",
        title: "The Cult's Tithe-Coffer",
        text: "With Bonabella defeated, an iron-banded tithe chest sits bolted inside the shattered pedestal—its clasp woven with brittle briar-thorns.",
        choices: [
          { t: "Pick the thorn-warded lock to recover the stolen silver and supplies inside.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 8, fail: 8, failDmg: 8, passMsg: "The clasp clicks open cleanly—yielding 55 GP and a fresh Health Potion!", failMsg: "A poisoned briar-spring nicks your wrist (-8 HP) before the lid flies open." }, onPass: { gold: 55, item: "health_potion" } },
          { t: "Burn the remaining tainted barrels and lead the freed captives out of the cathedral.", to: 8 }
        ]
      },
      8: {
        zone: "Blasted Forest Clearing",
        title: "Clean Air Returns",
        text: "The sickly mist lifts from the shattered cathedral roof as freed laborers and herbalist Lyra hurry down the pine trail toward the border villages.",
        choices: [
          { t: "Deliver the silverleaf antidote herbs to the afflicted border villages.", to: 9 }
        ]
      },
      9: {
        zone: "Border Village Green",
        title: "Grateful Folk",
        text: "Village healers weep with relief as Lyra's silverleaf brew cures every afflicted family before sundown. Elders pool their gratitude into a heavy purse of silver.",
        onEnter: { healMp: 10, msg: "The village's warm gratitude restores your spirit (+10 MP)." },
        choices: [
          { t: "Rest through the night and watch dawn break clean over the Blasted Forest.", to: 10 },
          { t: "Collect your reward and ride back to Oakhaven.", to: 11 }
        ]
      },
      10: {
        zone: "Forest Road at Dawn",
        title: "Rain on the Pines",
        text: "Clean morning rain washes the ash and sour smoke from the dark pines—the Blasted Forest breathes easy once more.",
        choices: [
          { t: "Return to Oakhaven.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Fane Cast Down",
        text: "Mother Speaker Bonabella's cult is scattered, the border villages are cured, and the Blasted Forest's dark cathedral lies silent.",
        ending: { type: "true", title: "Purifier of the Blasted Forest", xp: 345, gold: 255, trophy: "Cleansed Silverleaf Censer" },
        choices: []
      }
    }
  },

  // 4. GHOST LIGHT MARSHES (7 PAGES • LV 5)
  bk_b25_ghost_light_marshes: {
    id: "bk_b25_ghost_light_marshes",
    title: "Ghost Light Marshes",
    subtitle: "Amabel Merryweather's Reed-Shack & The Mire",
    difficulty: "Medium",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Brave the bobbing corpse-lights of the Ghost Light Marshes to unmask the 'wise woman' Amabel Merryweather—a cunning green hag luring travelers into the mire!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Edge of Ghost Light Marsh",
        title: "Fetishes in the Reeds",
        safeRetreat: true,
        text: "Pale lanterns bob over black peat-water where otterfolk whisper of Amabel Merryweather, a 'wise woman' living in a stilt-shack draped with reed fetishes. Yet travelers who visit her porch never return!",
        choices: [
          { t: "Pole a borrowed skiff quietly through the misty reeds to watch her porch unseen.", badge: "Stealth / Perception DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 2, fail: 2, passMsg: "You pierce Amabel's illusion—she's a wicked green hag brewing swamp-hexes!", failMsg: "Your pole splashes loudly—mire-fiends surface around your skiff!" }, onPass: { cw: "HAG_UNMASKED" } },
          { t: "Follow the floating ghost-lights straight toward the wooden shack.", to: 2 }
        ]
      },
      2: {
        zone: "Black Peat Channel",
        title: "Lurkers Beneath the Lilies",
        text: "Bubbling mud erupts beside the reed-banks as clawed mire-fiends lunge toward your boat!",
        enemy: { name: "Ghost-Light Mire Fiends", desc: "Bog-dwelling demons bound to guard the hag's watery approach.", hp: 46, ac: 14, atk: 6, dmg: 8, xp: 110, gold: 55, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["HAG_UNMASKED"] },
        choices: [
          { t: "Tie off at the mossy dock and step onto Amabel's fetish-hung porch.", to: 3 }
        ]
      },
      3: {
        zone: "Swamp Porch",
        title: "Reed Fetishes",
        text: "Dozens of bone-and-reed charms clatter in the damp breeze around the crooked doorway.",
        onEnter: { healHp: 10, msg: "You find a clean otterfolk herb-flask on the dock (+10 HP)!" },
        choices: [
          { t: "Cut down her protective reed-fetishes before kicking open the door!", badge: "Arcana / Survival DC 13", check: { stat: "arcana", skill: "Survival", dc: 13, pass: 4, fail: 4, passMsg: "The charms crumble to wet straw, stripping away Amabel's swamp-wards!", failMsg: "A cursed charm snaps shut—Alerted, Amabel drops her sweet disguise!" }, onPass: { cw: "FETISH_BROKEN" } },
          { t: "Throw open the cabin door and confront Amabel Merryweather!", to: 4 }
        ]
      },
      4: {
        zone: "The Hag's Stilt-Shack",
        title: "Amabel Merryweather",
        text: "Her kindly grandmother illusion melts away in green smoke—revealing a taloned green hag shrieking curses from beside her bubbling cauldron!",
        enemy: { name: "Amabel Merryweather, Green Hag", desc: "A deceitful swamp hag preying on lost wayfarers in the Ghost Light Marshes.", hp: 60, ac: 15, atk: 7, dmg: 10, xp: 170, gold: 115, items: ["bq_ghost_light_lantern"], weakCw: ["HAG_UNMASKED", "FETISH_BROKEN"] },
        choices: [
          { t: "Tip the hag's cauldron and free the trapped swamp-sprites.", to: 5 }
        ]
      },
      5: {
        zone: "Clearing Marsh",
        title: "The Otterfolk's Thanks",
        text: "With Amabel defeated, the deceptive ghost-lights fade and friendly otterfolk guide your skiff swiftly back to dry land.",
        choices: [
          { t: "Accept the otterfolk's salvaged silver pearls.", to: 6 }
        ]
      },
      6: {
        zone: "Marsh Landing",
        title: "Safe Waters",
        text: "The misty causeway stands safe for travelers and fisherfolk once more.",
        choices: [
          { t: "Return to Oakhaven.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "End of the Bog-Hex",
        text: "Amabel Merryweather's reed-shack sits empty, and the Ghost Light Marshes hold no more traps.",
        ending: { type: "true", title: "Bane of the Ghost Light Marsh", xp: 245, gold: 185, trophy: "Otterfolk River-Pearl" },
        choices: []
      }
    }
  },

  // 5. GOBLIN TOWN OF NICHENEVIN (7 PAGES • LV 4)
  bk_b25_nichenevin: {
    id: "bk_b25_nichenevin",
    title: "Goblin Town of Nichenevin",
    subtitle: "The Scrap-Spire Bazaar & Dust-Goblin Warrens",
    difficulty: "Medium",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Infiltrate the chaotic ramshackle bazaar of Nichenevin to recover a stolen border-caravan's relic before the Dust Goblin Archmage auctions it off!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Nichenevin Scrap-Gate",
        title: "Market of Stolen Wonders",
        safeRetreat: true,
        text: "Built from salvaged wagon-wheels, rusted tin, and canvas awnings, Nichenevin buzzes with haggling dust goblins and wild-eyed scrap-tinkers. Somewhere in the central auction tent sits a stolen Oakhaven merchant strongbox!",
        choices: [
          { t: "Bluff your way past the scrap-gate guards as a high-roller buyer!", badge: "Persuasion / Stealth DC 12", check: { stat: "spirit", skill: "Persuasion", dc: 12, pass: 2, fail: 2, passMsg: "The impressed goblins wave you straight toward the VIP auction stalls!", failMsg: "A suspicious goblin yells 'Thief!'—bringing scrap-spears running!" }, onPass: { cw: "VIP_PASS" } },
          { t: "Slip over the canvas roofs straight toward the auction tent!", to: 2 }
        ]
      },
      2: {
        zone: "Tin-Roof Bazaar",
        title: "Chaos Goblin Enforcers",
        text: "Giggling chaos goblins leap off spice-carts swinging jagged scrap-cleavers and hurling smoke-pots!",
        enemy: { name: "Nichenevin Scrap-Guards", desc: "Rowdy dust-goblin enforcers protecting the black-market auction.", hp: 38, ac: 13, atk: 6, dmg: 7, xp: 90, gold: 50, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), flee: 1, weakCw: ["VIP_PASS"] },
        choices: [
          { t: "Duck beneath the crimson velvet flaps of the Archmage's auction pavilion!", to: 3 }
        ]
      },
      3: {
        zone: "Backstage Tent",
        title: "Stolen Merchant Crates",
        text: "Stacked behind the auctioneer's platform are crates stamped with Oakhaven's trade-mark—along with a gleaming brass relic!",
        onEnter: { gold: 35, healHp: 8, msg: "You recover +35 GP and a healing draught from the merchant crate (+8 HP)!" },
        choices: [
          { t: "Swap the auction orb for a painted stone before the Archmage steps onstage!", badge: "Lockpicking / Stealth DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 4, fail: 4, passMsg: "The swap works—throwing the Dust Goblin Archmage into a spluttering rage!", failMsg: "A trip-bell jingles, bringing the Archmage firing wild sparks!" }, onPass: { cw: "ORB_SWAPPED" } },
          { t: "Step straight onto the auction stage and demand the caravan's property!", to: 4 }
        ]
      },
      4: {
        zone: "Grand Auction Ring",
        title: "Dust Goblin Archmage",
        text: "Perched on a pile of mismatched cushions in a tattered velvet robe, the Dust Goblin Archmage cackles and fires erratic bolts of raw wasteland magic!",
        enemy: { name: "Dust Goblin Archmage", desc: "An eccentric goblin spellcaster hoarding stolen arcane wares.", hp: 48, ac: 14, atk: 6, dmg: 9, xp: 140, gold: 90, items: ["bq_nichenevin_spark_wand"], weakCw: ["VIP_PASS", "ORB_SWAPPED"] },
        choices: [
          { t: "Grab the Oakhaven strongbox and dash out before the whole bazaar riots!", to: 5 }
        ]
      },
      5: {
        zone: "Scrap-Road Exit",
        title: "Clean Getaway",
        text: "You vault the scrap-fence as arguing goblins scramble over spilled trinkets behind you.",
        choices: [
          { t: "Return the recovered strongbox to Oakhaven's merchant guild.", to: 6 }
        ]
      },
      6: {
        zone: "Frontier Highway",
        title: "Caravan Restored",
        text: "The relieved merchants pay out your full recovery fee with heartfelt gratitude.",
        choices: [
          { t: "Return to Oakhaven.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Outwitted Nichenevin",
        text: "The stolen caravan goods are home, and Nichenevin's goblins still argue over who robbed whom.",
        ending: { type: "true", title: "Raider of Nichenevin", xp: 195, gold: 160, trophy: "Scrap-King's Tin Gavel" },
        choices: []
      }
    }
  },

  // 6. TANGLESIDE, CHAOS WASTES VILLAGE (11 PAGES • LV 5)
  bk_b25_tangleside: {
    id: "bk_b25_tangleside",
    title: "Tangleside: Village on the Brink",
    subtitle: "The Thorn-Walled Wastes Outpost",
    difficulty: "Medium",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Aid the gritty frontier outpost of Tangleside when a swarm of mutated chaos-trolls and slitherjacks tests its living thorn-barricades!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Tangleside Thorn-Wall",
        title: "Alarm at the Palisade",
        safeRetreat: true,
        text: "Hardy prospectors and wastelanders built Tangleside behind living walls of iron-hard briars woven around sun-bleached timber. Tonight, the iron bell at the east gate clangs wildly as crimson dust-clouds roll across the flats. Warden Harla Ironbriar shouts from the watch-catwalk: mutated wasteland beasts are hurling themselves at the barricades!",
        choices: [
          { t: "Help smith Dren soak the thorn-gate trenches in pitch-oil before the assault!", badge: "Survival DC 13", check: { stat: "arcana", skill: "Survival", dc: 13, pass: 2, fail: 3, passMsg: "Flaming pitch-troughs ignite along the briars, searing the incoming raiders!", failMsg: "No time to finish—slitherjacks leap straight over the briars into the lane!" }, onPass: { cw: "PITCH_GATE" } },
          { t: "Climb the watch-catwalk to read the raiders' flanking routes in the dust.", badge: "Perception DC 13", check: { stat: "agility", skill: "Perception", dc: 13, pass: 2, fail: 3, passMsg: "Through the red haze, you spot a second pack slithering toward the unguarded drainage culvert!", failMsg: "Blowing grit blinds your vantage—the raiders are already breaching the east gate!" }, onPass: { cw: "SCOUT_ANGLES" } },
          { t: "Sprint straight to the breached east gate with steel drawn!", to: 3 }
        ]
      },
      2: {
        zone: "Watch-Catwalk & Trench",
        title: "Edge of the Storm",
        text: "Your quick preparation buys Tangleside precious heartbeats. Smoke curls up from the outer briars as shapes dart through the crimson dust—some scrambling straight at the splintered east gate, others coiling silently toward the low stone drainage culvert behind the livestock pens.",
        choices: [
          { t: "Drop down to the drainage culvert and ambush the flanking pack-alpha!", reqCw: "SCOUT_ANGLES", to: 4 },
          { t: "Hold the burning east gate breach alongside Warden Harla's militia!", to: 3 }
        ]
      },
      3: {
        zone: "East Gate Breach",
        title: "Slitherjack Pack",
        text: "Wirily coiled wasteland slitherjacks whip through the splintered gate timbers, scales hissing against the briars as they snap venom-dripping jaws at the defenders!",
        enemy: { name: "Wasteland Slitherjacks", desc: "Lithe, warp-touched predators raiding Tangleside's livestock and defenders.", hp: 46, ac: 14, atk: 6, dmg: 8, xp: 110, gold: 55, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["PITCH_GATE", "SCOUT_ANGLES"] },
        choices: [
          { t: "Rally the defenders toward the central well as a thunderous roar shakes the timber arch!", to: 5 }
        ]
      },
      4: {
        zone: "Drainage Culvert",
        title: "The Culvert Ambush",
        text: "You catch the raiders completely off-guard in the narrow stone trough! A crested slitherjack pack-alpha recoils from your blade, trapped between the iron grate and your steel.",
        onEnter: { cw: "CULVERT_SEALED", msg: "You slam the iron sluice-grate behind the pack, saving Tangleside's livestock pens!" },
        enemy: { name: "Slitherjack Pack-Alpha", desc: "A scarred, venom-spitting brood leader caught in the narrow culvert.", hp: 42, ac: 14, atk: 6, dmg: 8, xp: 120, gold: 70, items: ["health_potion"], flee: 1, weakCw: ["SCOUT_ANGLES"] },
        choices: [
          { t: "Sprint back to the central well-square as a massive roar shatters the east arch!", to: 5 }
        ]
      },
      5: {
        zone: "Tangleside Well-Square",
        title: "Hold the Center",
        text: "Timber splinters rain across the well-square as a towering, two-headed Chaos Troll shoulders through the east gate! Apothecary Maren darts out from the clinic, binding your scrapes and pressing a volatile brimstone fire-flask into your palm before ducking behind the stone cistern.",
        onEnter: { healHp: 12, msg: "Apothecary Maren patches your wounds (+12 HP) and hands you a brimstone fire-flask!" },
        choices: [
          { t: "[Firebolt] Blast the Chaos Troll's regenerating hide from the well-parapet!", reqSpell: "Firebolt", onPass: { cw: "CHARRED_HIDE" }, to: 6 },
          { t: "Spike Maren's fire-flask with bitter-thorn sap so the flames cling to its hide.", badge: "Herbalism DC 13", check: { stat: "arcana", skill: "Herbalism", dc: 13, pass: 6, fail: 7, passMsg: "Thick green-gold sap turns the flask into clinging alchemical napalm!", failMsg: "The troll charges before you can mix the sap—you hurl the flask raw and brace!" }, onPass: { cw: "CHARRED_HIDE" } },
          { t: "Heave the cracked water-tower winch to drop the heavy oak sluice-beam onto the troll!", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 6, fail: 7, passMsg: "CRACK! The iron-banded oak beam crashes across the troll's shoulders!", failMsg: "The rusted winch jams halfway—the troll lunges straight across the square!" }, onPass: { cw: "SLUICE_DROP" } },
          { t: "Hurl the fire-flask and meet the monster head-on at the burning barricade!", to: 7 }
        ]
      },
      6: {
        zone: "Well-Square Parapet",
        title: "Searing the Warp-Hide",
        text: "Your gambit strikes true! Blistering fire and splintered timber stagger the Chaos Troll mid-charge, blackening its crackling arcane spines and halting its unnatural regeneration before it can reach the militia line.",
        onEnter: { cw: "CHARRED_HIDE", msg: "The Chaos Troll's regenerating hide is seared and weakened!" },
        choices: [
          { t: "Leap down into the burning square to finish the wounded colossus!", to: 7 }
        ]
      },
      7: {
        zone: "Burning Barricade",
        title: "The Chaos Troll",
        text: "Towering above the lantern-lit dust with crackling raw-magic spines jutting from its shoulders, the Mutated Chaos Troll bellows from both jaws and swings an uprooted iron-shod wagon-axle!",
        enemy: { name: "Mutated Chaos Troll", desc: "A monstrous wasteland brute driven into frenzy by border storms.", isBoss: true, hp: 62, ac: 15, atk: 7, dmg: 10, xp: 175, gold: 115, abilities: ["cleave"], vuln: ["fire"], items: ["bq_tangleside_thorn_buckler"], weakCw: ["PITCH_GATE", "CHARRED_HIDE", "SLUICE_DROP"] },
        choices: [
          { t: "Step over the smoking hulk before its storm-warped heart can reignite!", to: 8 }
        ]
      },
      8: {
        zone: "Smoldering Square",
        title: "The Storm-Shard Heart",
        text: "As the Chaos Troll collapses into the dust, a jagged crystal of violet storm-glass pulses violently between its ribs, humming with wild border-magic. Smith Dren raises a heavy iron sledgehammer, waiting for your call.",
        choices: [
          { t: "Carefully siphon and extract the stabilized storm-shard with arcane focus.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 9, fail: 9, passMsg: "You draw the humming storm-shard free intact—Maren gladly pays 40 GP for such a rare reagent!", failMsg: "The crystal fractures harmlessly into sparkling dust before you can claim it." }, onPass: { gold: 40, cw: "SHARD_SAVED" } },
          { t: "Signal Dren to shatter the crystal and bury it under forge-slag.", to: 9 }
        ]
      },
      9: {
        zone: "Tangleside Hearth",
        title: "Toast of the Wastes",
        text: "With the crimson dust blowing out past the mesa, the battered prospectors gather around Dren's forge-fire and raise tin mugs of cactus-ale in your honor. Warden Harla Ironbriar claps your shoulder, pressing a heavy purse of rough wasteland silver into your hand.",
        choices: [
          { t: "Walk the repaired thorn-palisade with Harla at first light.", to: 10 },
          { t: "Rest by the forge-fire and ride back toward Oakhaven at dawn.", to: 11 }
        ]
      },
      10: {
        zone: "East Palisade at Dawn",
        title: "Barricades Mended",
        text: "Sunlight spills over the red flats as Tangleside's carpenters weave fresh iron-briar cuttings across the east arch. Warden Harla pins a hammered bronze Iron-Thorn Medallion to your cloak. 'Anyone who wears that drinks free at the edge of the wastes,' she says with a grin.",
        onEnter: { healMp: 10, msg: "The crisp desert dawn restores your spirit (+10 MP)." },
        choices: [
          { t: "Set out along the west trail back to Oakhaven.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Defender of Tangleside",
        text: "The frontier village of Tangleside endures, its living thorn-wall standing strong against the wild badlands—and tales of the hero who broke the Chaos Troll's siege travel all the way back to Oakhaven's Rusty Flagon.",
        ending: { type: "true", title: "Shield of Tangleside", xp: 245, gold: 190, trophy: "Iron-Thorn Medallion" },
        choices: []
      }
    }
  },

  // 7. MAZE CAVERNS OF THE WASTELAND DRAKE (7 PAGES • LV 8)
  bk_b25_wasteland_drake: {
    id: "bk_b25_wasteland_drake",
    title: "Maze Caverns of the Wasteland Drake",
    subtitle: "The Glass-Fused Tunnels & The Chaos Drake's Hoard",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Navigate a labyrinth of lightning-fused glass tunnels beneath the badlands to slay a marauding Chaos Drake and recover its stolen caravan hoard!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Glass-Tunnel Mouth",
        title: "Echoes in the Labyrinth",
        safeRetreat: true,
        text: "Deep beneath a scorched mesa twists a natural maze of smooth, heat-fused caverns. Winged scales scrape through the side-passages—a savage Chaos Drake has made this labyrinth its hunting den!",
        choices: [
          { t: "Chalk the tunnel forks carefully to avoid the drake's ambush loops.", badge: "Survival / Perception DC 15", check: { stat: "arcana", skill: "Survival", dc: 15, pass: 2, fail: 2, passMsg: "You map the acoustic dead-zones, denying the drake its favorite blind-side!", failMsg: "Echoing tunnels mislead you right into a brood of ruins-drakes!" }, onPass: { cw: "MAZE_MAPPED" } },
          { t: "Follow the heat-shimmer straight into the glowing central cavern.", to: 2 }
        ]
      },
      2: {
        zone: "Vitrified Junction",
        title: "Ruins-Drake Brood",
        text: "Scaled lesser drakes hiss from ledges of melted rock, spitting caustic ash!",
        enemy: { name: "Lesser Ruins-Drakes", desc: "Territorial winged reptiles nesting in the Chaos Drake's outer maze.", hp: 74, ac: 16, atk: 9, dmg: 12, xp: 205, gold: 100, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["MAZE_MAPPED"] },
        choices: [
          { t: "Climb through the crystal-lined vent into the great hoard cavern.", to: 3 }
        ]
      },
      3: {
        zone: "Upper Ledge",
        title: "Stalactite Drop",
        text: "From a narrow glass ledge, you look down on heaps of melted trade-silver and a sleeping Chaos Drake!",
        onEnter: { healHp: 12, msg: "Catching your breath above the den restores +12 HP!" },
        choices: [
          { t: "Pry loose a heavy crystal stalactite right above the Chaos Drake's snout!", badge: "Strength / Athletics DC 15", check: { stat: "might", skill: "Athletics", dc: 15, pass: 4, fail: 4, passMsg: "CRASH! The crystal spire shatters across the drake's scales, staggering it!", failMsg: "Pebbles drop first—the drake snaps awake with a roar of prismatic fire!" }, onPass: { cw: "SPIRE_DROPPED" } },
          { t: "Drop straight onto the hoard floor with steel blazing!", to: 4 }
        ]
      },
      4: {
        zone: "The Vitrified Hoard",
        title: "The Wasteland Chaos Drake",
        text: "Unfurling jagged wings pulsing with shifting arcane colors, the Wasteland Chaos Drake unleashes a torrent of crackling prismatic flame!",
        enemy: { name: "Wasteland Chaos Drake", desc: "An apex chaos-infused drake hoarding borderland treasure.", hp: 94, ac: 17, atk: 10, dmg: 14, xp: 310, gold: 210, items: ["bq_chaos_drake_scale_mail"], weakCw: ["MAZE_MAPPED", "SPIRE_DROPPED"] },
        choices: [
          { t: "Claim the unmelted bullion and climb out of the glass labyrinth.", to: 5 }
        ]
      },
      5: {
        zone: "Mesa Ridge",
        title: "Clear Skies",
        text: "You emerge into cool dusk air with the drake's menace ended forever.",
        choices: [
          { t: "Return the merchant guild's trade-charters and keep your share.", to: 6 }
        ]
      },
      6: {
        zone: "Trade Road",
        title: "Safe Passages",
        text: "Caravan masters breathe easy knowing the badland skies are clear.",
        choices: [
          { t: "Head back to Oakhaven.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Slayer of the Chaos Drake",
        text: "The Maze Caverns lie silent, and the Wasteland Drake's reign of terror is over.",
        ending: { type: "true", title: "Bane of the Chaos Drake", xp: 415, gold: 325, trophy: "Prismatic Drake Fang" },
        choices: []
      }
    }
  },

  // 8. NYGETHUAAC, THE DREAD COLOSSUS (11 PAGES • LV 10)
  bk_b25_dread_colossus: {
    id: "bk_b25_dread_colossus",
    title: "Nygethuaac, the Dread Colossus",
    subtitle: "The Walking Ruin & The Heart-Furnace",
    difficulty: "Very Hard",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Scale the colossal animated titan Nygethuaac as it lumbers toward the borderlands, rescue a stranded artificer in its shoulder belfry, sabotage its aether conduits, and extinguish its arcane Heart-Furnace!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Shadow of the Titan",
        title: "The Walking Mountain",
        safeRetreat: true,
        text: "Earth-shaking footsteps herald Nygethuaac—a towering flesh-and-stone Dread Colossus stitched together by ancient sorcerers and bound in glowing iron chains. Smoke pours from its bronze ribs as it lumbers toward the borderland towns. Only by boarding the titan and extinguishing its internal Heart-Furnace can you halt its march!",
        choices: [
          { t: "Grapple onto the swinging iron ankle-chains and scale straight to the rib-hatch!", badge: "Athletics / Agility DC 16", check: { stat: "agility", skill: "Athletics", dc: 16, pass: 2, fail: 2, passMsg: "You vault smoothly into the chest-vault ahead of the titan's internal defenders!", failMsg: "A shuddering stride slams you against the hull—alerting the internal golems!" }, onPass: { cw: "CLEAN_BOARDING", xp: 40 } },
          { t: "Leap from the granite ridge onto the titan's iron shoulder-belfry where a signal flare flickers.", badge: "Perception / Agility DC 15", check: { stat: "agility", skill: "Perception", dc: 15, pass: 3, fail: 2, passMsg: "You catch the belfry railing cleanly and roll inside beside a stranded scout!", failMsg: "A sudden lurch throws you down a riveted chute straight into the Rib-Cage Gallery!" } },
          { t: "Breach the lower knee-hatch and fight upward through the titan's frame!", to: 2 }
        ]
      },
      2: {
        zone: "Rib-Cage Gallery",
        title: "Colossus Flesh-Golems",
        text: "Inside the pulsing arcane corridors of the giant, stitched flesh-golems and crackling brass repair-drones lumber out of shadowed alcoves to repel boarders!",
        enemy: {
          name: "Dread Colossus Golems",
          desc: "Internal constructs maintaining Nygethuaac's colossal frame.",
          hp: 94, ac: 17, atk: 11, dmg: 14, xp: 265, gold: 140,
          resist: ["poison", "lightning"],
          vuln: ["fire"],
          items: rollRandomLoot(["consumable", "material"], 1, "very_rare"),
          flee: 1,
          weakCw: ["CLEAN_BOARDING", "BELFRY_SCHEMATIC"]
        },
        choices: [
          { t: "Climb into the humming Aether Artery to sabotage the titan's power coils first.", to: 4 },
          { t: "Descend the iron ladder directly onto the roaring Furnace Catwalk!", to: 5 }
        ]
      },
      3: {
        zone: "Shoulder Belfry",
        title: "The Trapped Artificer",
        text: "Wedged inside a brass bell-turret bolted to the titan's collarbone is Garrick, an Oakhaven artificer whose scouting glider snagged on the colossus's chains. Relieved to see you, he presses his inked Heart-Furnace Blueprint and a spare healing potion into your hand.",
        onEnter: { cw: "BELFRY_SCHEMATIC", item: "health_potion", xp: 40, msg: "Garrick hands you the Heart-Furnace Blueprint & a Health Potion (+40 XP)!" },
        choices: [
          { t: "Crawl through Garrick's narrow steam-vent to bypass the golems and reach the Aether Artery.", badge: "Stealth / Agility DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 4, fail: 2, passMsg: "You slip silently through the warm brass ductwork straight into the Aether Artery!", failMsg: "A loose grate clangs open, dropping you right in front of the patrolling golems!" }, onPass: { xp: 40 } },
          { t: "Take the main iron stairwell down into the Rib-Cage Gallery.", to: 2 }
        ]
      },
      4: {
        zone: "Aether Artery",
        title: "The Copper Veins",
        text: "Thick copper conduits thrum with violet lightning along the titan's spine, feeding raw animating current straight into the Heart-Warden waiting below. Breaking the circuit here will drain its shields.",
        choices: [
          { t: "Overload the main transformer coil with Lightning Bolt!", badge: "Spell: Lightning Bolt", reqSpell: "Lightning Bolt", to: 5, effect: { cw: "COILS_DRAINED", xp: 45, msg: "The copper coils blow in a shower of blue sparks—half the Heart-Furnace goes dark (+45 XP)!" } },
          { t: "Unbolt the brass pressure-clamps and pry out the star-copper relay core.", badge: "Detect Traps / Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 5, fail: 5, passMsg: "The relay pops free in your hands (+75 GP) as the conduit loses pressure!", failMsg: "Scalding steam forces you back toward the Furnace Catwalk!" }, onPass: { cw: "COILS_DRAINED", gold: 75, xp: 35 } },
          { t: "Unravel the conduit's runic stabilizers with focused arcane skill.", badge: "Arcana DC 16", check: { stat: "arcana", skill: "Arcana", dc: 16, pass: 5, fail: 5, passMsg: "Violet arcs fade to dull embers—the Heart-Warden's storm-shell collapses!", failMsg: "Static crackles across your cloak as you drop onto the catwalk below!" }, onPass: { cw: "COILS_DRAINED", xp: 40 } }
        ]
      },
      5: {
        zone: "Furnace Catwalk",
        title: "The Arcane Regulator",
        text: "Blinding violet fire roars inside a cathedral-sized bronze rib-cage, pumping raw animating force through thick copper veins while the Heart-Warden stirs on the crucible below!",
        onEnter: { healHp: 14, msg: "A brief breather behind a cooling pipe restores +14 HP!" },
        choices: [
          { t: "Follow Garrick's Blueprint to trip the hidden master purge-valve automatically!", badge: "Requires Blueprint", reqCw: "BELFRY_SCHEMATIC", to: 6, effect: { cw: "VALVE_JAMMED", xp: 45, msg: "The purge-valve locks wide open—blasting away the Heart-Warden's arcane plating (+45 XP)!" } },
          { t: "Jam the master pressure-valve before the Heart-Warden fully activates!", badge: "Lockpicking / Arcana DC 16", check: { stat: "arcana", skill: "Lockpicking", dc: 16, pass: 6, fail: 6, passMsg: "Steam vents violently—draining half the Heart-Warden's arcane armor!", failMsg: "The valve snaps white-hot as the Heart-Warden leaps onto the platform!" }, onPass: { cw: "VALVE_JAMMED", xp: 35 } },
          { t: "Leap straight down into the bronze Heart-Furnace!", to: 6 }
        ]
      },
      6: {
        zone: "The Heart-Furnace",
        title: "Core of Nygethuaac",
        text: "Crowned in crackling blue arcs and tethered to a glowing bronze crystal, Nygethuaac's Heart-Warden—an eldritch core intelligence animating the Dread Colossus—lashes out with lightning-charged tendrils!",
        enemy: {
          name: "Nygethuaac's Heart-Warden",
          desc: "The eldritch core intelligence animating the Dread Colossus.",
          hp: 118, ac: 18, atk: 12, dmg: 16, xp: 395, gold: 265,
          isBoss: true,
          abilities: ["breath", "shield_wall", "summon_minion"],
          resist: ["lightning", "poison"],
          vuln: ["cold", "radiant"],
          items: ["bq_colossus_heart_plate"],
          weakCw: ["CLEAN_BOARDING", "BELFRY_SCHEMATIC", "COILS_DRAINED", "VALVE_JAMMED"]
        },
        choices: [
          { t: "Shatter the bronze heart-crystal and race for the rib-hatch as the titan shudders!", to: 7 }
        ]
      },
      7: {
        zone: "Collapsing Chest-Vault",
        title: "The Leap From the Titan",
        text: "With a deafening metallic sigh, the violet furnace dies and Nygethuaac begins to pitch slowly onto one knee! Loose power-gems rattle across the tilting deck as you sprint for the open rib-hatch.",
        choices: [
          { t: "Snatch a cluster of cooled arcane power-gems before vaulting onto the exterior anchor-chain!", badge: "Agility / Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 8, fail: 9, passMsg: "You scoop gleaming power-gems (+90 GP) and slide cleanly down the iron chain to earth!", failMsg: "A tilting girder sends the gems rolling as you leap safely clear onto the grass!" }, onPass: { gold: 90, xp: 40 } },
          { t: "Ride the exterior anchor-chain smoothly down to the flats before the dust cloud hits.", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 8, fail: 9, passMsg: "You touch down cleanly on the plains and recover a fallen brass power-cell (+45 GP)!", failMsg: "You tumble hard into the highland turf, bruised but triumphant!" }, onPass: { gold: 45, xp: 25 } },
          { t: "Leap clear onto the grassy embankment as the walking mountain kneels forever.", to: 9 }
        ]
      },
      8: {
        zone: "Fallen Titan Plain",
        title: "Salvage of the Vault",
        text: "Dust settles across the wide flats as Nygethuaac locks motionless on one knee—a silent monument of stone and iron. In your pack, the cooled power-gems hum faintly with spent sorcery.",
        choices: [
          { t: "Meet the borderland riders galloping across the plain.", to: 10 }
        ]
      },
      9: {
        zone: "Fallen Titan Plain",
        title: "Silence Across the Flats",
        text: "With a thunderous final groan, Nygethuaac drops to one knee and freezes into a lifeless monument of stone and iron, sparing every village on the horizon.",
        choices: [
          { t: "Walk out to meet the borderland riders approaching through the settling dust.", to: 10 }
        ]
      },
      10: {
        zone: "Borderland Outpost",
        title: "A City Spared",
        text: "Outriders from three border towns gallop across the flats, cheering wildly as they stare up at the motionless titan towering over the prairie.",
        choices: [
          { t: "Claim Garrick's artificer guild bonus after guiding him safely down from the belfry!", badge: "Requires Blueprint", reqCw: "BELFRY_SCHEMATIC", to: 11, effect: { gold: 70, xp: 35, msg: "Garrick rewards you handsomely on behalf of Oakhaven's artificers (+70 GP, +35 XP)!" } },
          { t: "Return to Oakhaven beneath a clear sky.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Titan Felled",
        text: "Nygethuaac stands motionless on the horizon—a permanent testament to your courage, while Oakhaven's bards already compose ballads of the hero who brought down the walking mountain.",
        ending: { type: "true", title: "Feller of the Dread Colossus", xp: 530, gold: 420, trophy: "Cooled Heart-Crystal of Nygethuaac" },
        choices: []
      }
    }
  },

  // 9. RAW CHAOS PORTAL (11 PAGES • LV 9)
  bk_b25_raw_chaos_portal: {
    id: "bk_b25_raw_chaos_portal",
    title: "The Raw Chaos Portal",
    subtitle: "The Swirling Rift & The Void Lord's Anchor",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "A screaming tear of raw planar chaos is warping the borderlands—rally a stranded ward-mage, sabotage the rift's ley-pylons, and seal the Void Lord's anchor before the valley is swallowed!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Rift Perimeter",
        title: "Gravity Unbound",
        safeRetreat: true,
        text: "Granite boulders drift lazily through violet twilight around a screaming tear in the sky, warping the highland plain beneath it. Maddened diabolists and crackling Chaos Orbs spill from the vortex to pry the breach wider, while a faint blue chalk-circle flickers behind a shattered ridge to the east.",
        choices: [
          { t: "Attune your footing to the pulsing ley-waves to move cleanly through the gravity-well.", badge: "Arcana / Athletics DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 2, fail: 2, passMsg: "You ride the arcane current right behind the floating Chaos Orbs!", failMsg: "A gravity jolt pitches you forward straight into the rift's guardians!" }, onPass: { cw: "RIFT_ATTUNED", xp: 30 } },
          { t: "Investigate the flickering blue ward-circle along the eastern ridge first.", badge: "Perception / Survival DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 3, fail: 2, passMsg: "You slip past a drifting boulder and reach a surviving Silver Lantern ward-mage!", failMsg: "A rogue Chaos Orb arcs across the ridge, forcing you straight onto the floating stones!" } },
          { t: "Charge across the hovering boulders straight toward the violet vortex!", to: 2 }
        ]
      },
      2: {
        zone: "Floating Stone Ring",
        title: "Chaos Orbs & Diabolists",
        text: "Crackling spheres of raw prismatic energy and horned diabolists perched on spinning slabs unleash bolts of wild warp-fire across the rift!",
        enemy: {
          name: "Chaos Orbs & Rift Diabolists",
          desc: "Volatile planar entities and cultists guarding the widening Raw Chaos Portal.",
          hp: 84, ac: 16, atk: 10, dmg: 13, xp: 240, gold: 125,
          resist: ["fire", "necrotic"],
          vuln: ["radiant"],
          items: rollRandomLoot(["consumable", "material"], 1, "very_rare"),
          flee: 1,
          weakCw: ["RIFT_ATTUNED", "LANTERN_SIGIL"]
        },
        choices: [
          { t: "Cross the sparking ley-bridge to the Shattered Conduit before confronting the center.", to: 4 },
          { t: "Leap directly onto the obsidian anchor-ring floating at the center of the portal!", to: 5 }
        ]
      },
      3: {
        zone: "Silver Lantern Ward-Camp",
        title: "The Last Anchor-Mage",
        text: "Inside the trembling chalk circle kneels Apprentice Maren, the sole survivor of the Silver Lantern sealing team. Pressing a humming brass Tuning-Sigil and a healing draught into your hand, she points toward a jagged ley-pylon feeding the Void Lord's crown.",
        onEnter: { cw: "LANTERN_SIGIL", item: "health_potion", xp: 30, msg: "Maren entrusts you with the Lantern Tuning-Sigil & a Health Potion (+30 XP)!" },
        choices: [
          { t: "Follow Maren's hidden gravity-eddy to slip past the Chaos Orbs to the Shattered Conduit.", badge: "Stealth / Agility DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 4, fail: 2, passMsg: "You glide silently beneath the spinning slabs straight onto the Shattered Conduit!", failMsg: "A loose flint sparks against the ley-field, drawing the diabolists' gaze!" }, onPass: { xp: 35 } },
          { t: "Draw strength from Maren's spare mana-vial and assault the Floating Stone Ring!", to: 2, effect: { healMp: 4, msg: "Maren's mana-vial restores +4 MP!" } }
        ]
      },
      4: {
        zone: "Shattered Conduit",
        title: "The Tethered Pylon",
        text: "An obsidian obelisk lashed with violet lightning funnels raw planar static straight into the anchor-ring ahead. Disabling it here will strip away the Void Lord's protective storm before the duel begins.",
        choices: [
          { t: "Overload the pylon's star-metal core with Lightning Bolt!", badge: "Spell: Lightning Bolt", reqSpell: "Lightning Bolt", to: 5, effect: { cw: "PYLON_SHATTERED", xp: 40, msg: "The obelisk explodes in a shower of silver sparks, severing the Void Lord's conduit (+40 XP)!" } },
          { t: "Disarm the conduit's runic capacitor and pry loose its star-metal core.", badge: "Lockpicking / Detect Traps DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 5, fail: 5, passMsg: "You pull the glowing capacitor cleanly—the pylon collapses and you pocket the star-metal (+65 GP)!", failMsg: "A wild arc singes your gloves as you leap onto the obsidian ring!" }, onPass: { cw: "PYLON_SHATTERED", gold: 65, xp: 35 } },
          { t: "Unravel the pylon's anchor-glyphs with focused arcane discipline.", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 5, fail: 5, passMsg: "The violet tether snaps cleanly, weakening the entity waiting at the rift's eye!", failMsg: "Chaotic feedback ripples outward as you bound onto the anchor-ring!" }, onPass: { cw: "PYLON_SHATTERED", xp: 35 } }
        ]
      },
      5: {
        zone: "Obsidian Anchor-Ring",
        title: "The Three Seal-Stones",
        text: "Three hovering runestones keep the Raw Chaos Portal pried open above a bottomless violet gulf—and through the eye steps a towering Void Lord wrapped in starless night!",
        onEnter: { healHp: 12, msg: "Pure ley-sparks knit your bruises (+12 HP)!" },
        choices: [
          { t: "Lock Maren's Lantern Tuning-Sigil into the central stone to snap the rift halfway shut!", badge: "Requires Lantern Sigil", reqCw: "LANTERN_SIGIL", to: 6, effect: { cw: "SEAL_INVERTED", xp: 40, msg: "The Tuning-Sigil rings like a cathedral bell—the portal contracts and tears away the Void Lord's planar aura (+40 XP)!" } },
          { t: "Invert the central seal-stone by hand to choke the portal's flow!", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 6, fail: 6, passMsg: "The portal contracts sharply, stripping the Void Lord's planar aura!", failMsg: "Wild magic rebounds as the Void Lord steps fully onto the obsidian ring!" }, onPass: { cw: "SEAL_INVERTED", xp: 30 } },
          { t: "Confront the Void Lord head-on before the breach widens further!", to: 6 }
        ]
      },
      6: {
        zone: "Eye of the Chaos Portal",
        title: "The Void Lord",
        text: "Crowned in starless darkness and wielding a greatsword of condensed antimagic, the Borderland Void Lord roars with the sound of shattering glass as the floating ring trembles beneath your boots!",
        enemy: {
          name: "Borderland Void Lord",
          desc: "An alien planar sovereign attempting to anchor a permanent Chaos Rift.",
          hp: 108, ac: 17, atk: 11, dmg: 15, xp: 355, gold: 235,
          isBoss: true,
          abilities: ["breath", "shield_wall", "summon_minion"],
          resist: ["necrotic", "cold"],
          vuln: ["radiant"],
          items: ["bq_chaos_portal_ring"],
          weakCw: ["RIFT_ATTUNED", "LANTERN_SIGIL", "PYLON_SHATTERED", "SEAL_INVERTED"]
        },
        choices: [
          { t: "Seize the moment to collapse the unanchored Chaos Portal!", to: 7 }
        ]
      },
      7: {
        zone: "Imploding Anchor",
        title: "The Final Seal",
        text: "The Void Lord unravels into howling stardust, yet the severed portal begins pulling loose boulders inward in a deafening vortex. You have only seconds to collapse the ring cleanly!",
        choices: [
          { t: "Channel a steady counter-weave to implode the rift cleanly and crystallize its star-glass.", badge: "Arcana / Spirit DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 8, fail: 9, passMsg: "The vortex folds inward in a silent flash of silver, raining stabilized star-glass across the rim!", failMsg: "You dive clear just as the obsidian ring shatters into harmless dust!" }, onPass: { gold: 75, xp: 35 } },
          { t: "Shatter the central obsidian keystone with a single decisive blow!", badge: "Athletics / Might DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 8, fail: 9, passMsg: "The keystone splits in two—the rift snaps shut and drops a cluster of gleaming void-shards at your feet!", failMsg: "The shockwave tosses you back onto the grass as the portal winks out!" }, onPass: { gold: 50, xp: 25 } },
          { t: "Vault clear of the collapsing ring and let the portal burn itself out.", to: 9 }
        ]
      },
      8: {
        zone: "Settling Crater",
        title: "Star-Glass Harvest",
        text: "Floating stones thump gently back to earth as the violet vortex snaps shut in a harmless flash of silver light. Along the cooled obsidian rim, luminous shards of stabilized star-glass glimmer in the quiet night.",
        choices: [
          { t: "Gather the stabilized star-glass shards and head back across the plain.", to: 10 }
        ]
      },
      9: {
        zone: "Quiet Plain",
        title: "Gravity Restored",
        text: "You roll onto the cool highland turf as the unnatural storm implodes into silence behind you, leaving crisp mountain air and clear starlight over the borderlands.",
        choices: [
          { t: "Check the eastern ridge before setting out for Oakhaven.", to: 10 }
        ]
      },
      10: {
        zone: "Borderland Overlook",
        title: "Sky Clear Once More",
        text: "Where a roaring tear in reality once threatened to swallow the valley, only a quiet ring of blackened glass remains beneath the steady constellations.",
        choices: [
          { t: "Accept Maren's Silver Lantern bounty before escorting her back to Oakhaven.", badge: "Requires Lantern Sigil", reqCw: "LANTERN_SIGIL", to: 11, effect: { gold: 55, xp: 30, msg: "Maren rewards you from the Silver Lantern treasury (+55 GP, +30 XP)!" } },
          { t: "Return to Oakhaven with proof that the Raw Chaos Portal is sealed.", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Rift Sealed",
        text: "The Raw Chaos Portal is closed forever, the Void Lord's anchor lies shattered, and Oakhaven's borderlands rest easy once more beneath an unbroken sky.",
        ending: { type: "true", title: "Sealer of the Chaos Portal", xp: 475, gold: 370, trophy: "Stabilized Void-Anchor Shard" },
        choices: []
      }
    }
  },

  // 10. RIVER OF ALCHEMY (11 PAGES • LV 6)
  bk_b25_river_of_alchemy: {
    id: "bk_b25_river_of_alchemy",
    title: "The River of Alchemy",
    subtitle: "The Glowing Reagent Stream & The Mad Alchemist's Mill",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Trace a rainbow-slick river of glowing alchemical runoff to Master Vessik's riverside distillery, aid the ousted mill-wright, and halt his volatile experiments before they poison Oakhaven's watershed!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Rainbow Riverbank",
        title: "Glowing Waters",
        safeRetreat: true,
        text: "Upstream from Oakhaven's orchard-farms, the mountain river shimmers in unnatural oil-slick bands of gold, crimson, and acid-green, reeking of sulfur and burnt sugar. Through the mist rises a smoking brass-piped watermill belonging to the deranged transmuter Master Vessik, while mutated claws click along the foaming sluice and a half-sunk skiff bobs by the willow weir.",
        choices: [
          { t: "Test the shimmering foam to mix a quick chalk-and-ash neutralizing salve.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 2, fail: 2, passMsg: "Your salve coats your armor against acid-splash and weakens the slime-beasts!", failMsg: "The foam hisses wildly—awakening tentacled river-crabs along the bank!" }, onPass: { cw: "SALVE_MIXED" } },
          { t: "Skirt the reeds silently toward the overturned skiff by the willow weir.", badge: "Stealth / Agility DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 8, fail: 2, passMsg: "You slip past the foaming sluice unseen and reach the willow weir!", failMsg: "Loose river-shale clatters underfoot—giant claws erupt from the mill-race!" } },
          { t: "Follow the smoking brass pipes straight to the alchemical watermill!", to: 2 }
        ]
      },
      2: {
        zone: "Alchemical Sluice",
        title: "Mutated River-Crabs",
        text: "Towering tentacled crabs dripping iridescent sludge scuttle out of the glowing mill-race, their barnacled shells crackling with unstable reagents!",
        enemy: { name: "Alchemical Tentacled Crabs", desc: "River crustaceans mutated by volatile runoff into armored horrors.", hp: 56, ac: 15, atk: 7, dmg: 10, xp: 140, gold: 75, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["SALVE_MIXED"] },
        choices: [
          { t: "Investigate the beached skiff by the willow weir before entering.", to: 8 },
          { t: "Kick open the brass-bolted door of the bubbling distillery!", to: 3 }
        ]
      },
      3: {
        zone: "Glass Alembic Hall",
        title: "The Pressure Valves",
        text: "Inside the thundering mill, giant glass retorts hiss with rainbow steam, pumping shimmering violet liquor straight into the river sluice and up toward the rafters!",
        onEnter: { healHp: 10, msg: "You uncork a pure ruby healing elixir from the cooling rack (+10 HP)!" },
        choices: [
          { t: "Unlock the main brass spillway cleanly with Haldor's Sluice-Key!", reqCw: "SLUICE_KEY", badge: "SLUICE_KEY", to: 4, onChoose: { cw: "VALVES_REVERSED", msg: "The key turns like butter—the retorts drain into lead vats, starving Vessik's abomination!" } },
          { t: "Reverse the main brass spillway by hand to cut off the reagent supply!", badge: "Lockpicking / Agility DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 4, fail: 4, passMsg: "The retorts drain safely into lead vats—starving the wizard's abomination!", failMsg: "A glass pipe shatters—Master Vessik unleashes his prized horror!" }, onPass: { cw: "VALVES_REVERSED" } },
          { t: "Duck into the smoky glass Reagent Vault behind the cooling rack first.", to: 10 },
          { t: "Charge up the iron stairs into the Distillery Loft!", to: 4 }
        ]
      },
      4: {
        zone: "Distillery Loft",
        title: "The Mad Alchemist & Abomination",
        text: "Cackling behind cracked brass goggles, Master Vessik hurls volatile flasks from the catwalk while his stitched, vat-born abomination stomps forward in a cloud of glowing mist! 'My golden river! My masterpiece! You'll dissolve like the rest!'",
        enemy: { name: "Mad Alchemist & Abomination", desc: "A reckless borderland transmuter and his glowing vat-born guardian.", hp: 70, ac: 15, atk: 8, dmg: 12, xp: 205, gold: 135, items: ["bq_alchemy_river_flask"], weakCw: ["SALVE_MIXED", "VALVES_REVERSED"] },
        choices: [
          { t: "Shut down the distillery furnaces and flush the sluice with clean spring water!", to: 5 }
        ]
      },
      5: {
        zone: "Clearing Stream",
        title: "Clear Waters Flow",
        text: "As you crank open the cold-water floodgate, the distillery's furnaces hiss dead in clouds of harmless white steam. Within minutes, the rainbow sheen washes away, leaving crisp mountain water tumbling downstream past the cheering silhouette of the mill-wright.",
        choices: [
          { t: "Present Vessik's gilded ledger and pure reagents to the valley magistrates!", reqCw: "VESSIK_LEDGER", badge: "VESSIK_LEDGER", to: 6, onChoose: { gold: 55, xp: 35, msg: "The magistrates add a 55 GP & 35 XP bonus for Vessik's alchemical ledger!" } },
          { t: "Pack the salvaged pure alchemical reagents and return to the valley farms.", to: 6 },
          { t: "Bottle the last glowing gold-sediment for your own arcane trade before leaving.", to: 11 }
        ]
      },
      6: {
        zone: "River Road",
        title: "Watershed Saved",
        text: "At the stone bridge below the gorge, grateful orchardists, farmers, and millers press mugs of cold cider into your hands and pool a generous silver bounty for saving their crops and wells.",
        choices: [
          { t: "Return to Oakhaven.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Pure Waters Restored",
        text: "The River of Alchemy runs crystal-clear again, trout leap beneath the stone bridge, and Master Vessik's mad distillery lies cold and silent.",
        ending: { type: "true", title: "Cleanser of the Alchemy River", xp: 295, gold: 220, trophy: "Iridescent Alembic Vial" },
        choices: []
      },
      8: {
        zone: "Reedy Weir",
        title: "The Ousted Mill-Wright",
        text: "Crouched behind a stranded cedar skiff is Haldor the Mill-Wright, coughing behind a wet wool kerchief. 'Vessik went off his rocker three moons ago,' he rasps, gesturing at the smoking mill. 'Drove me out with his acid-crabs when I tried to shut his sluice!'",
        choices: [
          { t: "Brew a soothing mint-and-ash lung-tonic for Haldor with Herbalism.", reqSkill: "Herbalism", badge: "Herbalism", to: 9, onChoose: { msg: "Haldor's coughing eases at once—he clasps your forearm in gratitude!" } },
          { t: "Share clean water and haul his waterlogged skiff onto dry gravel.", badge: "Might / Athletics DC 13", check: { stat: "might", skill: "Athletics", dc: 13, pass: 9, fail: 9, failDmg: 4, passMsg: "With a heave you drag the skiff clear of the caustic foam!", failMsg: "Acidspray stings your boot-top (-4 HP) as you drag the skiff ashore!" } },
          { t: "Thank Haldor for the warning and head back toward the Alchemical Sluice.", to: 2 }
        ]
      },
      9: {
        zone: "Reedy Weir",
        title: "Haldor's Master Sluice-Key",
        text: "Haldor catches his breath and presses a heavy brass Master Sluice-Key plus 45 GP in saved mill-wages into your palm. 'That key reverses the main spillway clean—no shattered glass, no boom! And there's a dry maintenance arch behind the waterwheel if you want to slip right past those crabs.' He points you to a cold hillside spring (+12 HP, +4 MP) before heading downriver to warn the farms.",
        onEnter: { cw: "SLUICE_KEY", gold: 45, healHp: 12, healMp: 4, msg: "Gained Haldor's SLUICE_KEY, 45 GP, +12 HP & +4 MP!" },
        choices: [
          { t: "Slip through the dry waterwheel arch straight into the Glass Alembic Hall!", to: 3 },
          { t: "Ambushed the mutated river-crabs at the sluice first for their salvage.", to: 2 }
        ]
      },
      10: {
        zone: "Reagent Vault",
        title: "Vessik's Ledger & Condenser",
        text: "Behind a smoky glass partition sit racks of distilled quicksilver, a brass-bound strongbox holding Vessik's gilded transmutation ledger, and a pressurized reagent-condenser feeding the upper loft.",
        choices: [
          { t: "Disarm the acid-needle latch on the strongbox with Detect Traps.", reqSkill: "Detect Traps", badge: "Detect Traps", to: 4, onChoose: { gold: 65, cw: "VESSIK_LEDGER", msg: "You disarm the needle-trap cleanly—claiming 65 GP and Vessik's gilded ledger!" } },
          { t: "Pop the condenser's brass relief-seal with Firebolt to drain the upper vat!", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 4, onChoose: { cw: "VALVES_REVERSED", msg: "A crisp flare pops the relief-seal, draining Vessik's reagent-vat in a roar of steam!" } },
          { t: "Test Your Luck prying open the ledger-strongbox!", badge: "Test Your Luck", luck: { pass: 4, fail: 4, failDmg: 6, passMsg: "You snag 65 GP and Vessik's gilded ledger without tripping the latch!", failMsg: "An acid-vial cracks across your gauntlet (-6 HP) as you force the lid!", onPass: { gold: 65, cw: "VESSIK_LEDGER" } } },
          { t: "Leave the vault alone and climb to the Distillery Loft.", to: 4 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Alchemist's Salvage",
        text: "You march back to Oakhaven with sealed flasks of rare luminous sediment and purified quicksilver—fetching a princely sum from the market apothecaries while the river clears behind you.",
        ending: { type: "victory", title: "Salvager of the Alchemy Mill", xp: 265, gold: 265, trophy: "Vessik's Brass Alembic" },
        choices: []
      }
    }
  },

  // 11. VAULT OF THE GOD-KING (8 PAGES • LV 11)
  bk_b25_vault_god_king: {
    id: "bk_b25_vault_god_king",
    title: "Vault of the God-King",
    subtitle: "The Buried Golden Pyramid & The Immortal Warden",
    difficulty: "Very Hard",
    recommendedLevel: 11,
    autoDiscover: false,
    discoverySource: "Rusty Flagon Inn Rumor",
    summary: "Shifting wasteland dunes have uncovered the legendary buried Vault of the God-King—brave its clockwork sentinels and claim the crown-relics of a fallen empire!",
    totalPages: 8,
    pages: {
      1: {
        zone: "Buried Pyramid Entrance",
        title: "Gates of Sun-Gold",
        safeRetreat: true,
        text: "Wind-scoured sands part to reveal towering doors of tarnished sun-gold sealed since an age of forgotten empires. Ancient runes warn that only a champion who survives the Warden's trial may enter the God-King's Vault!",
        choices: [
          { t: "Trace the solar alignment glyphs to disarm the outer sun-beam traps!", badge: "Arcana / Detect Traps DC 16", check: { stat: "arcana", skill: "Detect Traps", dc: 16, pass: 2, fail: 2, passMsg: "The golden mirrors fold cleanly aside—silencing the outer sentry turrets!", failMsg: "Blinding beams flash across the sand as golden warden-automatons awaken!" }, onPass: { cw: "TRAPS_DISARMED" } },
          { t: "Heave open the sun-gold doors and descend into the torch-lit vault!", to: 2 }
        ]
      },
      2: {
        zone: "Hall of Sun-Mirrors",
        title: "Automaton Wardens",
        text: "Gleaming bronze warden-robots with sun-forged halberds step smoothly from their niches to bar the inner pyramid!",
        enemy: { name: "God-King's Warden Automatons", desc: "Ancient empire constructs powered by immortal solar crystals.", hp: 98, ac: 18, atk: 11, dmg: 15, xp: 295, gold: 160, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["TRAPS_DISARMED"] },
        choices: [
          { t: "Step through the mirrored archway into the Royal Treasury.", to: 3 }
        ]
      },
      3: {
        zone: "Antechamber of Crowns",
        title: "Offerings of an Empire",
        text: "Golden amphorae and star-sapphire scarabs glitter beneath a vaulted dome—beside a solar prism focusing power onto the inner sarcophagus!",
        onEnter: { healHp: 16, gold: 110, msg: "You claim +110 GP in imperial scarabs and draw warm solar vitality (+16 HP)!" },
        choices: [
          { t: "Tilt the solar prism away from the inner throne before the God-King wakes!", badge: "Strength / Lore DC 16", check: { stat: "might", skill: "Arcana", dc: 16, pass: 4, fail: 4, passMsg: "The beam shifts off-axis—weakening the Immortal God-King's golden shield!", failMsg: "The prism locks fast as the sarcophagus lid explodes in golden fire!" }, onPass: { cw: "PRISM_SHIFTED" } },
          { t: "Stride directly into the God-King's Inner Vault!", to: 4 }
        ]
      },
      4: {
        zone: "Sanctum of the God-King",
        title: "The Immortal God-King",
        text: "Rising from his golden sarcophagus in radiant sun-plate and a blazing khopesh, the ancient God-King declares: 'Prove yourself worthy of an empire's legacy—or turn to ash!'",
        enemy: { name: "The Immortal God-King", desc: "Undying sovereign of a buried wasteland empire wielding solar fury.", hp: 126, ac: 18, atk: 12, dmg: 17, undead: true, xp: 450, gold: 300, items: ["bq_god_king_khopesh"], weakCw: ["TRAPS_DISARMED", "PRISM_SHIFTED"] },
        choices: [
          { t: "Claim the fallen sovereign's royal seal as the vault bows in silent tribute.", to: 5 }
        ]
      },
      5: {
        zone: "The Golden Vault",
        title: "Legacy of the Sands",
        text: "With the Immortal Warden defeated, the golden vault doors unlock cleanly—revealing chests of ancient imperial gold untouched for millennia.",
        choices: [
          { t: "Pack as much imperial treasure as you can carry and ascend toward the sun.", to: 6 }
        ]
      },
      6: {
        zone: "Dune Summit",
        title: "The Sands Close Behind",
        text: "As you crest the sunlit dunes, desert winds sweep gently over the golden doors, hiding the Vault of the God-King once more.",
        choices: [
          { t: "Ride back toward Oakhaven as a living legend.", to: 7 }
        ]
      },
      7: {
        zone: "Oakhaven Gate",
        title: "Triumphant Return",
        text: "Word of the buried Golden Vault spreads like wildfire through the Rusty Flagon!",
        choices: [
          { t: "Complete this legendary expedition.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Heir to the God-King's Vault",
        text: "You have conquered the buried Vault of the God-King and returned with the storied blade of a fallen empire!",
        ending: { type: "true", title: "Conqueror of the God-King's Vault", xp: 580, gold: 480, trophy: "Sun-Gold Seal of the God-King" },
        choices: []
      }
    }
  }
});
