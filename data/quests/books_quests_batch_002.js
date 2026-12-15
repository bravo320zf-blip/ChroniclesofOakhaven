/* ============================================================
   BOOK QUESTS — BATCH 002 (12 Quests • 3 Multi-Part Series)
   Sources:
   - 12 Peculiar Towers (Towers 11–12 — Complete)
   - The Raven's Call (Parts I–II — Complete)
   - Adventures of Dib (Parts I–II — Complete)
   - An Enigma Lost in a Maze (Parts I–III — Complete)
   - Blood Vaults of Sister Alkava (Complete)
   - Cat & Mouse (Complete)
   - Caverns of the Spore Lord (Complete)
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. BLOODSTONE TOWER (8 PAGES • LV 11)
  // ==========================================================
  bk_pt_11_bloodstone_tower: {
    id: "bk_pt_11_bloodstone_tower",
    title: "Bloodstone Tower",
    subtitle: "Citadel of the Nightreaver",
    difficulty: "Deadly",
    recommendedLevel: 11,
    autoDiscover: false,
    discoverySource: "The New Lord Marshal (Oakhaven Guildhall)",
    summary: "Answer the Lord Marshal's desperate warrant and breach the windowless crimson-veined fortress of Bloodstone Tower to destroy the 200-year-old vampire blood mage known as the Nightreaver.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Morgau Borderland",
        title: "The Windowless Monolith",
        safeRetreat: true,
        text: "Built from dark green stone shot through with veins of blood-red mineral, Bloodstone Tower rises without a single window. Its only entrance is a pair of locked, spike-studded iron doors radiating an icy aura of dread.",
        choices: [
          { t: "Pick the heavy warded lock without brushing the iron spikes.", badge: "Lockpicking DC 15", check: { stat: "agility", skill: "Lockpicking", dc: 15, pass: 2, fail: 2, failDmg: 9, passMsg: "The tumblers click cleanly—you slip inside unharmed!", failMsg: "The iron spikes tear your gauntlets (-9 HP) before the bolt yields!" } },
          { t: "Ram the spiked doors with sheer might!", badge: "Might DC 15", check: { stat: "might", skill: "Athletics", dc: 15, pass: 2, fail: 2, failDmg: 10, passMsg: "The rusted hinges snap with a deafening boom!", failMsg: "Spikes bite deep (-10 HP) as you force the iron inward!" } }
        ]
      },
      2: {
        zone: "Entrance Hall",
        title: "Coppery Stains",
        text: "A thick coppery scent hangs in the dark hall. Rust-red stains coat the flagstones, and pale Vampire Spawn servants drop from the vaulted ceiling with bared fangs!",
        enemy: { name: "Bloodstone Vampire Spawn", desc: "Starved thralls guarding the Nightreaver's threshold.", hp: 86, ac: 17, atk: 11, dmg: 11, undead: true, abilities: ["poison_spit", "cleave"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 260, gold: 120, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Inspect the hidden crimson runes beside the spiral staircase.", badge: "Arcana / Perception DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 3, fail: 3, passMsg: "You disrupt a blood-siphon sigil feeding the Nightreaver's vitality!", failMsg: "The dark runes pulse silently as you ascend." }, onPass: { cw: "BLOOD_SIGIL_BROKEN", msg: "Disrupted the Nightreaver's Blood Siphon!" } },
          { t: "Ascend directly to the Hall of Tormented Souls.", to: 3 }
        ]
      },
      3: {
        zone: "Hall of Tormented Souls",
        title: "Wails of Two Centuries",
        text: "Caged spirit-lanterns line the curved walls, trapping the ghosts of the Nightreaver's victims. A swirling Crimson Wraith bursts from a shattered lantern!",
        enemy: { name: "Crimson Blood-Wraith", desc: "Vengeful spirit twisted by blood necromancy.", hp: 90, ac: 17, atk: 11, dmg: 12, undead: true, abilities: ["breath", "cleave"], resist: ["necrotic", "physical"], vuln: ["radiant", "force"], xp: 275, gold: 130, items: rollRandomLoot(["material", "valuable"], 1, "very_rare"), flee: 2 },
        choices: [
          { t: "Shatter the spirit-lanterns to free the trapped souls before climbing.", to: 4, onChoose: { cw: "SOULS_FREED", healHp: 16, msg: "Grateful spirits bless you (+16 HP) before passing on!" } },
          { t: "Press straight up to the Sanguine Laboratory.", to: 4 }
        ]
      },
      4: {
        zone: "Sanguine Laboratory",
        title: "Alchemical Reservoirs",
        text: "Glass alembics and silver syringes surround a slab of polished bloodstone. Among the Nightreaver's relics gleams a wicked bloodstone dagger humming with dark vitality.",
        onEnter: { items: ["bq_nightreaver_fang"], msg: "Claimed the Nightreaver's Bloodstone Dagger!" },
        choices: [
          { t: "Smash the blood vats and ascend to the Nightreaver's Sanctum!", to: 5 }
        ]
      },
      5: {
        zone: "The Blood Sanctum",
        title: "The Nightreaver Awakens",
        text: "Wrapped in a cloak of living crimson mist, the ancient vampire blood mage known as the Nightreaver rises from his obsidian throne! 'The Lord Marshal sends fresh blood to my table,' he purrs, summoning swarms of bats as his Blood Feast magic flares!",
        enemy: { name: "The Nightreaver", desc: "200-year-old vampire blood mage of Bloodstone Tower.", hp: 112, ac: 18, atk: 12, dmg: 14, undead: true, isBoss: true, abilities: ["summon_minion", "breath", "cleave"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 380, gold: 280, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["BLOOD_SIGIL_BROKEN", "SOULS_FREED"] },
        choices: [
          { t: "Drive a stake through the Nightreaver's heart and burn his coffin!", to: 6 }
        ]
      },
      6: {
        zone: "The Blood Sanctum",
        title: "Ashes in the Dark",
        text: "The Nightreaver collapses into swirling black dust. The oppressive chill lifts from the bloodstone walls as the last of his dark enchantments unravels.",
        choices: [
          { t: "Unlock the lower cells and free any surviving captives.", to: 7 }
        ]
      },
      7: {
        zone: "Border Road",
        title: "Return to the Lord Marshal",
        text: "Dawn breaks over the Morgau hills as you escort the freed captives back to civilization, carrying the Nightreaver's shattered signet as proof.",
        choices: [
          { t: "Present the warrant to the Lord Marshal.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "End of a Two-Century Terror",
        text: "The Lord Marshal grants you a hero's pardon, a chest of royal coin, and the undying gratitude of every border village.",
        ending: { type: "true", title: "Slayer of the Nightreaver", xp: 450, gold: 440, trophy: "Nightreaver's Crimson Signet" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. COURT OF THE LUNAR KNIGHT (12 PAGES • LV 12)
  // ==========================================================
  bk_pt_12_lunar_knight: {
    id: "bk_pt_12_lunar_knight",
    title: "Court of the Lunar Knight",
    subtitle: "The Shadow Fey Ivory Tower",
    difficulty: "Deadly",
    recommendedLevel: 12,
    autoDiscover: false,
    discoverySource: "Diviners of the Shadow Blight (Temple of the Dawn)",
    summary: "Pass through the moonlit Crescent Gate into a desolate white pocket plane, enter the impossible Ivory Tower of the banished Lunar Knight, navigate his mirror-galleries and star-hounds, and win his silver spurs and the stolen plague-relic before dawn!",
    totalPages: 12,
    pages: {
      1: {
        zone: "The Crescent Gate",
        title: "Moonrise Over White Plains",
        safeRetreat: true,
        text: "Under the exact waxing crescent of the moon, a shimmering silver arch opens onto endless windswept plains of chalk-white dust. Alone on the pale horizon rises the slender Ivory Tower of the Lunar Knight—banished champion of the exiled Moonlit King.",
        choices: [
          { t: "Observe formal Shadow Fey etiquette and announce your name and errand aloud.", badge: "Spirit / Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 2, fail: 2, passMsg: "Unseen fey trumpeters answer with a respectful silver chime across the plains!", failMsg: "Cold laughter echoes across the white dust as the tower doors swing wide." }, onPass: { cw: "FEY_ETIQUETTE", xp: 45, msg: "Earned FEY_ETIQUETTE in the Lunar Court (+45 XP)!" } },
          { t: "Study the silver moon-dial runes etched along the base of the Crescent Gate.", badge: "Arcana / Perception DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 3, fail: 2, passMsg: "The runes reveal a refracted glass service-gallery hidden behind the tower's main mirrors!", failMsg: "Silver frost clouds the glass before you can read the final cipher." } },
          { t: "Step boldly through the Crescent Gate and march straight for the Ivory Tower.", to: 2 }
        ]
      },
      2: {
        zone: "Ivory Antechamber",
        title: "Warped Dimensions",
        text: "Inside, the Ivory Tower is vastly wider than its slender exterior! Tall starlight mirrors stretch into dizzying infinity, and aristocrats in silver masks step directly out of the glass with drawn rapiers!",
        enemy: {
          name: "Shadow Fey Mirror-Duelists",
          desc: "Aristocratic fey blades sworn to defend the Lunar Knight's threshold.",
          hp: 92, ac: 17, atk: 12, dmg: 12, xp: 290, gold: 140,
          abilities: ["cleave", "shield_wall"],
          resist: ["cold", "necrotic"],
          vuln: ["radiant"],
          items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"),
          flee: 1,
          weakCw: ["FEY_ETIQUETTE", "MIRROR_SIGIL"]
        },
        choices: [
          { t: "Ascend the floating crescent stairs to the Gallery of Eclipses.", to: 4 }
        ]
      },
      3: {
        zone: "Moon-Dial Alcove",
        title: "Silver Refraction",
        text: "Slipping through the moon-dial's folded space, you emerge in a quiet glass corridor behind the Ivory Antechamber's mirrors. On a velvet cushion rests a silver mirror-sigil and a crystalline healing draught left by a long-departed courtier.",
        onEnter: { cw: "MIRROR_SIGIL", item: "health_potion", xp: 45, msg: "Found Silver Mirror-Sigil & a Health Potion (+45 XP)!" },
        choices: [
          { t: "Glide silently behind the mirrored walls to bypass the duelists and reach the Gallery of Eclipses.", badge: "Stealth / Agility DC 16", check: { stat: "agility", skill: "Stealth", dc: 16, pass: 4, fail: 2, passMsg: "Your reflection never wavers—you slip straight past the Mirror-Duelists unseen!", failMsg: "A silver chime betrays your heel—Mirror-Duelists burst through the glass!" }, onPass: { xp: 50 } },
          { t: "Step out into the Ivory Antechamber with the Mirror-Sigil ready to shatter their illusions!", to: 2 }
        ]
      },
      4: {
        zone: "Gallery of Eclipses",
        title: "The Queen's Bargain",
        text: "Woven silver tapestries depict the tragic madness of the Moonlit King and the cold ascent of the Queen of Night and Magic. Beside a cracked alabaster pedestal, a spectral herald extends a chalice of shimmering moon-dew if you swear to fight honorably.",
        choices: [
          { t: "Swear the oath of honorable combat and drink the moon-dew draught.", to: 5, onChoose: { healHp: 22, restoreMp: 8, cw: "LUNAR_OATH", msg: "Silver vigor fills your veins (+22 HP, +8 MP)!" } },
          { t: "Examine the Moonlit King's shattered crest woven into the darkest tapestry first.", badge: "Arcana / Perception DC 15", check: { stat: "arcana", skill: "Perception", dc: 15, pass: 5, fail: 5, passMsg: "You read the Lunar Knight's old vow of service—words that will pierce his pride atop the tower (+50 XP)!", failMsg: "The shifting silver threads blur before your eyes as you ascend." }, onPass: { cw: "CREST_LORE", xp: 50 } },
          { t: "Refuse fey bargains and press straight upward into the Hall of Silver Hounds.", to: 5 }
        ]
      },
      5: {
        zone: "Hall of Silver Hounds",
        title: "The Moonlit Pack",
        text: "Translucent lunar hounds with eyes like burning white stars prowl a marble bridge suspended over a bottomless chasm of drifting silver clouds!",
        enemy: {
          name: "Lunar Star-Hounds",
          desc: "Fey pack-beasts wreathed in blinding moonlight.",
          hp: 96, ac: 18, atk: 12, dmg: 13, xp: 310, gold: 150,
          abilities: ["breath", "poison_spit"],
          resist: ["radiant", "cold"],
          vuln: ["necrotic"],
          items: rollRandomLoot(["material", "valuable"], 1, "very_rare"),
          flee: 4,
          weakCw: ["MIRROR_SIGIL"]
        },
        choices: [
          { t: "Pause by the Star-Bridge Reliquary alcove before ascending to the Ivory Throne.", to: 6 },
          { t: "Climb straight to the Ivory Throne Room at the apex of the tower.", to: 7 }
        ]
      },
      6: {
        zone: "Star-Bridge Reliquary",
        title: "The Silver Censer",
        text: "Tucked beside the final crescent stair sits the Lunar Knight's private vigil altar, bearing a smoking silver censer, a locked velvet coffer, and an ivory plaque honoring fallen squires of the Moonlit Court.",
        choices: [
          { t: "Bow in silent respect before the vigil altar and leave the knight's offerings untouched.", to: 7, effect: { cw: "HONOR_PROVEN", xp: 45, msg: "A warm silver breeze answers your courtesy—the tower's wards soften before you (+45 XP)!" } },
          { t: "Pick the velvet coffer's star-lock and claim the courtly silver inside.", badge: "Lockpicking / Detect Traps DC 16", check: { stat: "agility", skill: "Lockpicking", dc: 16, pass: 7, fail: 7, passMsg: "You slip 95 GP in star-minted silver and a radiant blessing into your pack!", failMsg: "A cold frost-ward snaps shut, stinging your fingers as you climb upward." }, onPass: { cw: "RELIQUARY_BLESSED", gold: 95, xp: 45 } }
        ]
      },
      7: {
        zone: "Court of the Lunar Knight",
        title: "Audience With the Exile",
        text: "Beneath an open dome of silver stars broods the Lunar Knight, clad in gleaming crescent plate. Beside his throne rests the stolen mortal plague-relic—and on his boots gleam his legendary Silver Spurs. 'You seek my spurs for the Queen, or the relic for mortals? Prove your worth on steel!'",
        choices: [
          { t: "Salute cleanly in formal Shadow Fey style and challenge him to a Duel of Honor!", reqCw: "FEY_ETIQUETTE", badge: "FEY_ETIQUETTE", to: 8, onChoose: { cw: "HONOR_DUEL", xp: 50, msg: "The Lunar Knight lowers his visor with deep respect—no ambush tricks (+50 XP)!" } },
          { t: "Speak the Moonlit King's ancient vow of mercy to pierce his exile's bitterness!", reqCw: "CREST_LORE", badge: "CREST_LORE", to: 8, onChoose: { cw: "HONOR_DUEL", xp: 50, msg: "His blade falters a heartbeat at the forgotten oath—his guard opens cleanly (+50 XP)!" } },
          { t: "Draw steel immediately and meet his Flashing Blade Dance!", to: 8 }
        ]
      },
      8: {
        zone: "Court of the Lunar Knight",
        title: "Flashing Blade Dance",
        text: "Radiant moonbeams explode from the Lunar Knight's rapier and parrying dagger as he flashes in silver arcs across the starlit marble floor!",
        enemy: {
          name: "The Lunar Knight",
          desc: "Exiled right hand of the Moonlit King, master of radiant fey bladework.",
          hp: 122, ac: 18, atk: 13, dmg: 15, xp: 430, gold: 320,
          isBoss: true,
          abilities: ["cleave", "shield_wall", "breath"],
          resist: ["radiant", "cold"],
          vuln: ["necrotic"],
          items: ["bq_lunar_knight_spurs"],
          weakCw: ["HONOR_DUEL", "LUNAR_OATH", "HONOR_PROVEN", "RELIQUARY_BLESSED"]
        },
        choices: [
          { t: "Stay your final blow and accept his surrender of the spurs and relic.", to: 9 }
        ]
      },
      9: {
        zone: "Court of the Lunar Knight",
        title: "The Knight's Yielding",
        text: "Dropping gracefully to one knee, the Lunar Knight unbuckles his Silver Spurs and lifts the mortal plague-relic from his throne. 'Tell the Queen—or your mortal healers—that a knight of the Moonlit King still remembers his honor.'",
        choices: [
          { t: "Honor his courtesy and ask for a parting star-gem to aid Oakhaven's temple healers.", badge: "Persuasion / Spirit DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 10, fail: 10, passMsg: "He smiles faintly behind his visor and presses a glowing moonstone purse into your hand (+85 GP, +35 XP)!", failMsg: "He inclines his helmet once and gestures toward the paling eastern sky." }, onPass: { gold: 85, xp: 35 } },
          { t: "Bow in silent respect and race back down toward the Crescent Gate before first light!", to: 10 }
        ]
      },
      10: {
        zone: "The Closing Arch",
        title: "Race Against First Light",
        text: "Pale rose dawn bleeds across the endless white plains as the shimmering Crescent Gate begins to narrow to a sliver of mist!",
        choices: [
          { t: "Sprint full-tilt across the chalk flats and vault cleanly through the closing arch!", badge: "Athletics / Agility DC 15", check: { stat: "agility", skill: "Athletics", dc: 15, pass: 11, fail: 11, passMsg: "You clear the threshold in a single bound as silver dust rains behind your cloak (+40 XP)!", failMsg: "You tumble safely onto damp mortal grass just as the arch winks out!" }, onPass: { xp: 40 } },
          { t: "Dive through the fading silver mist before the mortal realm closes behind you.", to: 11 }
        ]
      },
      11: {
        zone: "Dawn Crossing",
        title: "Return to the Mortal Realm",
        text: "The ivory gate dissolves into cool morning mist as sunrise paints Oakhaven's eastern hills. Both the plague-relic and the Lunar Knight's hard-won respect rest safely in your hands.",
        choices: [
          { t: "Deliver the relic to the Temple of the Dawn and claim your honors.", to: 12 }
        ]
      },
      12: {
        zone: "Epilogue",
        title: "Champion of the Moonlit Court",
        text: "The shadow blight retreats across the frontier, and ballads of your honorable duel atop the Ivory Tower spread through both mortal towns and the distant Courts of the Shadow Fey.",
        ending: { type: "true", title: "Victor of the Lunar Court", xp: 520, gold: 500, trophy: "Ivory Crescent Medallion" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. THE RAVEN'S CALL I: SMOKE OVER NARGENSTAL (8 PAGES • LV 3)
  // Part 1 of 2
  // ==========================================================
  bk_b2_ravens_call_1: {
    id: "bk_b2_ravens_call_1",
    title: "The Raven's Call I: Smoke Over Nargenstal",
    subtitle: "The Raven's Call (Part 1 of 2) • Trollkin Raiders on the Coast",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Escaped Nargenstal Villager (Oakhaven Outskirts)",
    summary: "Answer a desperate plea from the coastal village of Nargenstal, fight through Mossback Reaver scouts and their giant sea crab, and infiltrate the occupied palisade.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Coastal Forest Road",
        title: "Smoke on the Horizon",
        safeRetreat: true,
        text: "Black smoke rises over the pine ridges above the seaside village of Nargenstal. A bloodied villager stumbles into your camp: 'The Mossback Reavers—trollkin, kobolds, and a red-armored ogre—took the whole village as slaves! Please, save my family!'",
        choices: [
          { t: "Hurry down the misty coastal trail toward Nargenstal.", to: 2 },
          { t: "Scout the ridge first to spot raider outposts.", badge: "Perception / Survival DC 11", check: { stat: "spirit", skill: "Survival", dc: 11, pass: 2, fail: 2, passMsg: "You spot Ornfisk's ambush party hiding in the fog ahead!", failMsg: "Thick sea-fog hides everything beyond twenty paces." }, onPass: { cw: "RAIDER_AMBUSH_SPOTTED", msg: "Spotted the mist ambush in advance!" } }
        ]
      },
      2: {
        zone: "Misty Pine Trail",
        title: "A Trollkin in the Mist",
        text: "Snarling out of the coastal fog steps Ornfisk, a hulking Mossback trollkin raider backed by six yipping kobold scouts armed with demonfire flasks!",
        enemy: { name: "Ornfisk & Kobold Scouts", desc: "Mossback trollkin raider and kobold skirmishers.", hp: 30, ac: 12, atk: 5, dmg: 5, abilities: ["poison_spit", "cleave"], resist: ["poison"], vuln: ["fire"], xp: 75, gold: 35, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["RAIDER_AMBUSH_SPOTTED"] },
        choices: [
          { t: "Follow the shoreline toward the palisade of Nargenstal.", to: 3 }
        ]
      },
      3: {
        zone: "Nargenstal Shore",
        title: "Execlactas the Sea King Crab",
        text: "Near the tidal rocks by Valdtor Keep's ruins, trollkin handler Svetvik and four kobold keepers tend a monstrous war-trained giant crab—Execlactas!",
        choices: [
          { t: "Slip past the rocky beach under cover of the palisade wall.", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 5, fail: 4, passMsg: "You evade Svetvik and slip over the ford gate!", failMsg: "Execlactas's eyestalks snap toward you—Svetvik sounds the horn!" } },
          { t: "Strike Svetvik and the giant sea crab to clear the shoreline!", to: 4 }
        ]
      },
      4: {
        zone: "Rocky Beach",
        title: "Claws of the Sea King",
        text: "Svetvik cracks his iron prod as Execlactas the Sea King Crab charges across the wet shingle!",
        enemy: { name: "Svetvik & Execlactas", desc: "Trollkin beast-handler and giant armored sea crab.", hp: 34, ac: 13, atk: 5, dmg: 6, abilities: ["cleave", "shield_wall"], resist: ["cold", "physical"], vuln: ["lightning", "acid"], xp: 85, gold: 45, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Slip through the timber palisade into Nargenstal!", to: 5, onChoose: { cw: "CRAB_SLAIN", msg: "Cleared the shore route!" } }
        ]
      },
      5: {
        zone: "Village of Nargenstal",
        title: "The Burnt Longhouse",
        text: "Inside the palisade, sheep pens stand slaughtered and the village longhouse smolders in ashes. From the Great Barn come muffled cries of bound villagers!",
        choices: [
          { t: "Creep toward the Great Barn to free the captives!", to: 6 },
          { t: "Check the Smokehouse first for supplies and a clean vantage.", to: 6, onChoose: { healHp: 8, msg: "Found dried saltfish and bandages in the smokehouse (+8 HP)." } }
        ]
      },
      6: {
        zone: "The Great Barn",
        title: "Moregoth's Watch",
        text: "Massive trollkin guard Moregoth and a pack of kobold sentries lounge before the barred barn doors, roasting stolen mutton!",
        enemy: { name: "Moregoth & Kobold Guards", desc: "Trollkin jailor and kobold spearmen guarding the captives.", hp: 36, ac: 13, atk: 6, dmg: 6, abilities: ["cleave", "shield_wall"], resist: ["poison"], vuln: ["fire"], xp: 95, gold: 50, items: rollRandomLoot(["weapon", "consumable"], 1, "rare"), flee: 5 },
        choices: [
          { t: "Unbar the barn doors and rally the freed villagers!", to: 7 }
        ]
      },
      7: {
        zone: "The Great Barn",
        title: "Whispered Warning",
        text: "The grateful villagers arm themselves with pitchforks and warn you: 'The Mossback Shaman and the red-armored ogre lord Coalkell hold the Frost Maiden Inn! Night is falling—they'll counterattack soon!'",
        choices: [
          { t: "Fortify the village square and prepare for Part II!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Foothold in Nargenstal",
        text: "You have broken the outer ring of the Mossback Reavers and rescued the captives of the Great Barn. Rest and resupply—<strong>The Raven's Call II: Wrath of Coalkell</strong> is now unlocked!",
        ending: { type: "true", title: "Scout of Nargenstal (Raven's Call I)", xp: 130, gold: 115, trophy: "Mossback Raider Tusk" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. THE RAVEN'S CALL II: WRATH OF COALKELL (8 PAGES • LV 4)
  // Part 2 of 2 (Prerequisite: bk_b2_ravens_call_1)
  // ==========================================================
  bk_b2_ravens_call_2: {
    id: "bk_b2_ravens_call_2",
    reqQuest: "bk_b2_ravens_call_1",
    title: "The Raven's Call II: Wrath of Coalkell",
    subtitle: "The Raven's Call (Part 2 of 2) • Blood Price & The Frost Maiden Inn",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Unlocks after The Raven's Call I",
    summary: "Survive the trollkin night counterattack in Nargenstal, break the Mossback Shaman's dark ritual, and storm the Frost Maiden Inn to bring down the red-armored ogre lord Coalkell.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Nargenstal Square",
        title: "Counterattack by Night",
        safeRetreat: true,
        text: "Under a cold coastal moon, war-horns blare from the Frost Maiden Inn! Screaming trollkin berserkers charge down the muddy lane to retake the Great Barn!",
        enemy: { name: "Mossback Night Reavers", desc: "Ferocious trollkin counterattacking under cover of darkness.", hp: 38, ac: 13, atk: 6, dmg: 6, abilities: ["cleave"], resist: ["poison", "cold"], vuln: ["fire"], xp: 95, gold: 45, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Pursue the routed raiders toward the village dock.", to: 2 }
        ]
      },
      2: {
        zone: "Nargenstal Dock",
        title: "A Dark Visitor",
        text: "By the mist-shrouded pier waits a pale bandit dhampir watching the flames with idle amusement. 'Coalkell's armor has a weak clasp under the left pauldron,' he drawls. 'Give me twenty gold and I'll leave you to your heroism.'",
        choices: [
          { t: "Pay the dhampir's price for the intelligence on Coalkell.", to: 3, onChoose: { cw: "COALKELL_WEAKNESS", msg: "Learned Coalkell's armor flaw (COALKELL_WEAKNESS)!" } },
          { t: "Tell the bloodsucker to get lost and march on the Shaman!", to: 3 }
        ]
      },
      3: {
        zone: "Shepherd's Hill",
        title: "The Blood Price",
        text: "At the edge of the village stands the Mossback Trollkin Shaman, chanting over raven-bone fetishes to summon a storm of blood-ice over the harbor!",
        enemy: { name: "Mossback Trollkin Shaman", desc: "Fierce tribal spellcaster demanding the Blood Price.", hp: 40, ac: 13, atk: 6, dmg: 7, abilities: ["breath", "summon_minion"], resist: ["cold", "necrotic"], vuln: ["fire", "radiant"], xp: 110, gold: 60, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Kick apart the bone-altar and march on the Frost Maiden Inn!", to: 4, onChoose: { healHp: 10, msg: "Broke the Shaman's curse and caught your second wind (+10 HP)!" } }
        ]
      },
      4: {
        zone: "The Frost Maiden Inn",
        title: "Barricaded Doors",
        text: "The sturdy timber Frost Maiden Inn has been turned into Coalkell's war-hall. Kobold archers peer from the upper gables.",
        choices: [
          { t: "Slip in through the cellar bulkhead behind the kitchen.", badge: "Lockpicking / Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 5, fail: 5, failDmg: 5, passMsg: "You emerge behind the taproom bar completely unseen!", failMsg: "A kobold sentry spots you and drops a burning brand (-5 HP)!" } },
          { t: "Kick open the front tavern door with a warcry!", to: 5 }
        ]
      },
      5: {
        zone: "Frost Maiden Common Room",
        title: "The Red-Armored Horror",
        text: "Overturning the oak hearth-table, the towering ogre chieftain Coalkell rises in battered crimson plate! 'Little crows dare peck at Coalkell?! I'll paint the sea red with you!'",
        enemy: { name: "Coalkell the Red-Armored Ogre", desc: "Brutal ogre chieftain of the Mossback Reavers.", hp: 48, ac: 14, atk: 7, dmg: 8, isBoss: true, abilities: ["cleave", "shield_wall", "breath"], resist: ["fire", "physical"], vuln: ["lightning", "cold"], xp: 155, gold: 105, items: ["bq_coalkell_maul"], weakCw: ["COALKELL_WEAKNESS"] },
        choices: [
          { t: "Cast Coalkell's crimson helm into the square to scatter the remaining kobolds!", to: 6 }
        ]
      },
      6: {
        zone: "Nargenstal Harbor",
        title: "Driven Into the Sea",
        text: "Seeing their ogre lord fallen, the surviving Mossback Reavers flee to their longboats and row frantically into the mist.",
        choices: [
          { t: "Join the villagers in raising the hearth-fires of Nargenstal.", to: 7 }
        ]
      },
      7: {
        zone: "Nargenstal",
        title: "The Raven's Gratitude",
        text: "A great black raven circles overhead as the grateful elders present you with their saved silver hoard.",
        choices: [
          { t: "Sail back toward Oakhaven as a hero of the coast.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Savior of Nargenstal",
        text: "The seaside town of Nargenstal begins rebuilding in peace, and your triumph over Coalkell and the Mossback Reavers becomes tavern legend.",
        ending: { type: "true", title: "Breaker of the Mossback Reavers", xp: 185, gold: 170, trophy: "Crimson Horn of Coalkell" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. ADVENTURES OF DIB I: IMPREGNABLE FORTRESS OF DIB (11 PAGES • LV 1)
  // Part 1 of 2 (Enriched Pass 1)
  // ==========================================================
  bk_b2_dib_1: {
    id: "bk_b2_dib_1",
    title: "Adventures of Dib I: Impregnable Fortress of Dib",
    subtitle: "Part 1 of 2 • The Overturned-Wagon Citadel",
    difficulty: "Easy",
    recommendedLevel: 1,
    autoDiscover: false,
    discoverySource: "Irritated Trade-Caravan Master (Oakhaven Market)",
    summary: "Track down the crafty goblin Dib Halfling-Chewer, who has fortified a stolen merchant wagon into an 'impregnable' roadside fortress bristling with ridiculous goblin traps, kidnapped cargo, and blueprints for something far worse.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Oakhaven Trade Road",
        title: "Fortress of Splinters",
        safeRetreat: true,
        text: [
          "At a wooded bend two miles east of Oakhaven, shattered cider casks and gouged wheel-ruts lead off the cobbles into a bramble clearing. Crouched behind a mossy milestone, a bruised halfling teamster named Milo Applecart points a trembling finger ahead.",
          "There sits Master Harlan's stolen freight wagon—flipped on its side and ludicrously fortified with barrel staves, nailed soup pots, sharpened broomsticks, and a crooked bedsheet banner painted in berry juice: <em>'IMPREGNABLE FORTRESS OF DIB!'</em> Taunting goblin giggles and the clatter of tin pots echo from behind the spokes."
        ],
        choices: [
          { t: "Scout the muddy bramble-line for hidden snares and a rear blindspot.", badge: "Perception DC 10", check: { stat: "spirit", skill: "Perception", dc: 10, pass: 2, fail: 3, failDmg: 2, passMsg: "You spot a concealed pit of stinging nettles and trace a quiet path behind the overturned axle!", failMsg: "Your boot plunges straight into a stinging nettle-pit (-2 HP) as goblins whoop from the ramparts!" }, onPass: { cw: "DIB_FLANKED" } },
          { t: "Creep silently through the blackberry ditch to flank the rear axle.", badge: "Stealth", reqSkill: "Stealth", to: 2, onChoose: { cw: "DIB_FLANKED" } },
          { t: "Step onto the road in full view and hail 'General Dib' for a formal parley.", to: 4 }
        ]
      },
      2: {
        zone: "Behind the Overturned Axle",
        title: "The Back-Wheel Blindspot",
        text: "Slipping through the blackberry briars, you reach the blind side of the overturned wagon bed. Through the spokes you spy three pot-helmeted goblin lackeys arguing loudly over a stolen wheel of smoked cheddar. Better still, a taut hemp cord runs right past your elbow up to a huge, buzzing hornet nest perched precariously above their front barricade!",
        choices: [
          { t: "Snip the hornet-nest rope right now so it drops onto the outer guards!", badge: "Lockpicking / Agility DC 10", check: { stat: "agility", skill: "Lockpicking", dc: 10, pass: 5, fail: 3, passMsg: "Twang! The buzzing nest plummets onto the front barricade—sending the shrieking lackeys diving into the creek!", failMsg: "The rope snags and rattles the spokes! The lackeys drop their cheese and scramble toward you!" }, onPass: { cw: "HORNET_CHAOS" } },
          { t: "Vault the axle and ambush the distracted lackeys while their mouths are full of cheddar!", to: 3 }
        ]
      },
      3: {
        zone: "The Wheel-Barricade",
        title: "Goblin Outriders",
        text: "Three scrappy goblin bandits wearing battered soup pots as helmets pop out from behind stacked hay bales! One bangs a copper frying pan like a war-drum while the others hurl rotten turnips and brandish jagged shortswords: 'For General Dib! Get the tall-legs!'",
        enemy: { name: "Dib's Wagon Lackeys", desc: "Scrappy goblin bandits wearing soup-pot helmets and brandishing rusty blades.", hp: 15, ac: 10, atk: 3, dmg: 3, abilities: ["cleave"], resist: ["poison"], vuln: ["fire"], xp: 35, gold: 15, items: rollRandomLoot(["consumable"], 1, "common"), flee: 1, weakCw: ["DIB_FLANKED"] },
        choices: [
          { t: "Vault over the wheel-barricade into the wagon's canvas-draped courtyard.", to: 5 }
        ]
      },
      4: {
        zone: "Front Ramparts",
        title: "Parley with 'General Dib'",
        text: "An oversized copper soup-pot helmet pokes over the splintered wagon rim, followed by two gleaming yellow eyes and a toothy grin. Dib Halfling-Chewer waves a wooden basting spoon like a royal scepter: <em>'Halt, trespasser! You stand before the IMPREGNABLE FORTRESS OF DIB! Pay three cheeses and your boots, or face my siege-turnips!'</em>",
        choices: [
          { t: "Flatter his 'masterwork siegecraft' and challenge him to a solo champion's duel so his lackeys stay back!", badge: "Persuasion DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 6, fail: 3, passMsg: "Puffing out his chest, Dib orders his lackeys aside: 'Ha! Watch Dib duel, you turnip-brains!'", failMsg: "Dib narrows his eyes: 'Suspicious flattery! Pelt the tall-legs, boys!'" }, onPass: { cw: "HONOR_DUEL" } },
          { t: "Hurl a Firebolt to scorch his prized 'IMPREGNABLE' banner clean off its pole!", badge: "Firebolt", reqSpell: "Firebolt", to: 5, onChoose: { cw: "BANNER_BURNED" } },
          { t: "Enough nonsense—charge straight over the wheel-barricade!", to: 3 }
        ]
      },
      5: {
        zone: "Wagon Courtyard",
        title: "Ransacked Cargo & Bramble the Donkey",
        text: "Beneath the patched canvas awning lies Master Harlan's overturned cargo: cracked jars spilling sweet cloves and cinnamon across the grass, half-chewed cheese rinds, and a nervous brown donkey named Bramble tethered tightly to the rear wheel. Beyond a hanging burlap curtain, you hear Dib barking orders inside his inner 'throne room.'",
        choices: [
          { t: "Cut Bramble loose and calm her with a handful of spilled oats before advancing.", to: 6, onChoose: { healHp: 3, cw: "BRAMBLE_SAVED", msg: "Bramble nuzzles your shoulder and trots safely back to Milo (+3 HP breather)!" } },
          { t: "Creep straight up to the burlap curtain leading into Dib's command deck.", to: 6 }
        ]
      },
      6: {
        zone: "Inner Bulkhead",
        title: "The Bee-Hive Booby Trap",
        text: "Parting the burlap curtain, you spot Dib's proudest interior defense: a frayed wire stretched ankle-high across the splintered floorboards, rigged to yank a second angry paper hornet nest down from the wagon ribs!",
        choices: [
          { t: "Stride right past—your earlier hornet sabotage already rattled the whole nest loose!", badge: "Sabotaged", reqCw: "HORNET_CHAOS", to: 7 },
          { t: "Carefully unhook the tripwire and lob the buzzing nest straight onto Dib's throne!", badge: "Lockpicking / Agility DC 10", check: { stat: "agility", skill: "Lockpicking", dc: 10, pass: 7, fail: 7, failDmg: 3, passMsg: "Snip—and toss! Angry hornets swarm straight into Dib's command deck before you even enter!", failMsg: "Snap! The nest drops early and furious hornets sting your neck (-3 HP)!" }, onPass: { cw: "DIB_STUNG" } },
          { t: "Trace the wire with Detect Traps and slip cleanly past the snare.", badge: "Detect Traps", reqSpell: "Detect Traps", to: 7, onChoose: { cw: "DIB_STUNG" } },
          { t: "Tuck your cloak over your face and dive straight under the canvas!", to: 7 }
        ]
      },
      7: {
        zone: "Dib's Command Deck",
        title: "Dib Halfling-Chewer",
        text: [
          "Perched atop a teetering pyramid of stolen Gouda wheels and peppercorn crates stands <strong>Dib Halfling-Chewer</strong> himself, brandishing a notched butcher's cleaver and a heavy iron-rimmed wagon-wheel buckler! Behind him, charcoal blueprints for a far larger, spike-wheeled carriage are pinned to the floorboards with bent forks.",
          "<em>'None breach the Impregnable Fortress of Dib!'</em> he shrieks, hopping down with surprising agility. <em>'Taste steel and wagon-grease!'</em>"
        ],
        enemy: { name: "Dib Halfling-Chewer & Guard", desc: "Ambitious, surprisingly crafty goblin wagon-lord wielding a cleaver and wheel-shield.", hp: 20, ac: 11, atk: 4, dmg: 4, isBoss: true, abilities: ["shield_wall", "cleave"], resist: ["poison"], vuln: ["fire"], xp: 50, gold: 30, items: ["bq_dib_wagon_shield"], weakCw: ["DIB_STUNG", "HONOR_DUEL", "BANNER_BURNED"] },
        choices: [
          { t: "Corner Dib before he can reach the rear floorboards!", to: 8 }
        ]
      },
      8: {
        zone: "Roadside Culvert",
        title: "The Trapdoor & Vow of Vengeance",
        text: "As Dib's wagon-wheel buckler clatters across the planks, the little goblin lets out an indignant squawk, yanks his rolled charcoal blueprints off the wall, and kicks open a grease-slathered trapdoor hidden beneath the cheese crates! Dropping straight into the roadside drainage ditch, he scrambles into the thicket yelling: <em>'This fortress was only a PROTOTYPE, tall-legs! Next time Dib builds one that ROLLS! You haven't seen the last of Dib Halfling-Chewer!'</em>",
        choices: [
          { t: "Search Dib's hastily abandoned crate-desk before hauling the cargo home.", to: 9 },
          { t: "Right the wagon with Milo's help and haul the recovered cargo back to Oakhaven.", to: 10 }
        ]
      },
      9: {
        zone: "Dib's Command Desk",
        title: "The Torn Blueprint",
        onEnter: { gold: 15, msg: "Found 15 GP stashed inside a tin spice-can along with a torn corner of Dib's war-wagon sketch!" },
        text: "Amidst apple cores, pilfered tin spoons, and a dented soup-pot crown, you find a torn corner of Dib's next design: a terrifying double-decker armored carriage bristling with scythe-blades and stolen alchemical fireworks. Tucked inside an empty cinnamon tin sits a pouch of 15 GP Dib pinched from passing peddlers.",
        choices: [
          { t: "Pocket the sketch as a warning and help Milo haul the cargo back to Oakhaven Market.", to: 10 }
        ]
      },
      10: {
        zone: "Oakhaven Market",
        title: "Cargo Restored",
        text: "Master Harlan and Milo Applecart cheer as the righted freight wagon rolls safely back into Oakhaven Market with its spices and cheese crates intact. Harlan laughs heartily at Dib's dented soup-pot crown and counts out your full recovery fee—though his smile fades when you describe the goblin's vow to build a rolling juggernaut.",
        choices: [
          { t: "Collect your reward—and keep an eye on the frontier highway for Dib's return!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Fortress Breached",
        text: "Dib's Impregnable Fortress has fallen and Oakhaven's trade road is safe for now—yet his sworn vengeance looms! <strong>Adventures of Dib II: Dib's Wagon of Doom</strong> is now unlocked on your Quest Board!",
        ending: { type: "true", title: "Wreck-Master of Dib's Fortress", xp: 90, gold: 85, trophy: "Dib's Soup-Pot Crown" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. ADVENTURES OF DIB II: DIB'S WAGON OF DOOM (7 PAGES • LV 2)
  // Part 2 of 2 (Prerequisite: bk_b2_dib_1)
  // ==========================================================
  bk_b2_dib_2: {
    id: "bk_b2_dib_2",
    reqQuest: "bk_b2_dib_1",
    title: "Adventures of Dib II: Dib's Wagon of Doom",
    subtitle: "Adventures of Dib (Part 2 of 2) • Rolling Goblin Juggernaut",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Unlocks after Adventures of Dib I",
    summary: "Dib Halfling-Chewer is back—rolling down the frontier highway in an armored, spike-wheeled mobile war-wagon! Board the Wagon of Doom and end Dib's roadside menace for good.",
    totalPages: 7,
    pages: {
      1: {
        zone: "Frontier Highway",
        title: "That Goblin Again!",
        safeRetreat: true,
        text: "Rattling like a runaway blacksmith shop, a double-decker armored carriage covered in scrap iron, fireworks, and scythe-blades thunders down the road! From the crow's nest shrieks Dib Halfling-Chewer: 'BEHOLD DIB'S WAGON OF DOOM!'",
        choices: [
          { t: "Sprint alongside and leap onto the rear footboard!", badge: "Agility / Athletics DC 11", check: { stat: "agility", skill: "Athletics", dc: 11, pass: 2, fail: 2, failDmg: 4, passMsg: "You vault smoothly onto the rattling tailgate!", failMsg: "A spinning hub-spike grazes your shin (-4 HP) as you haul yourself aboard!" } },
          { t: "Toss a grappling hook onto the upper railing and swing aboard!", to: 2 }
        ]
      },
      2: {
        zone: "Wagon Lower Deck",
        title: "The Firework Crew",
        text: "Inside the rattling wooden belly, goblin sappers light sputtering alchemical rockets aimed out the arrow-slits!",
        enemy: { name: "Dib's Goblin Sappers", desc: "Reckless goblin grenadiers riding the lower deck.", hp: 22, ac: 11, atk: 4, dmg: 4, abilities: ["poison_spit"], resist: ["fire"], vuln: ["cold"], xp: 45, gold: 25, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1 },
        choices: [
          { t: "Sabotage the steering axle before climbing to the roof!", badge: "Might / Lockpicking DC 11", check: { stat: "might", skill: "Athletics", dc: 11, pass: 3, fail: 3, passMsg: "You wedge an iron crowbar into the gear-box—the juggernaut lurches!", failMsg: "The axle shakes too violently to jam." }, onPass: { cw: "AXLE_JAMMED", msg: "Jammed the Wagon of Doom's gears!" } },
          { t: "Climb the ladder straight to the armored roof!", to: 3 }
        ]
      },
      3: {
        zone: "Wagon Roof",
        title: "The Worg Draft-Drivers",
        text: "Two armored goblin whip-masters spur the snarling draft-worgs pulling the juggernaut through the trees!",
        enemy: { name: "Goblin Outrider & Draft-Worg", desc: "Snarling worg beast and goblin driver.", hp: 25, ac: 12, atk: 4, dmg: 5, abilities: ["cleave", "poison_spit"], resist: [], vuln: ["fire"], xp: 55, gold: 30, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), flee: 2 },
        choices: [
          { t: "Climb up to Dib's Iron Crow's Nest!", to: 4 }
        ]
      },
      4: {
        zone: "The Crow's Nest",
        title: "Dib's Final Contraption",
        text: "Wearing goggles and a tin-plate breastplate, Dib Halfling-Chewer cranks a multi-barrel crossbow bolted to the roof! 'This time Dib wins! Taste the Wagon of Doom!'",
        enemy: { name: "Dib, Captain of the Wagon of Doom", desc: "Armored goblin mastermind firing his homemade repeater.", hp: 30, ac: 12, atk: 5, dmg: 5, isBoss: true, abilities: ["shield_wall", "breath", "cleave"], resist: ["fire"], vuln: ["lightning", "acid"], xp: 75, gold: 55, items: rollRandomLoot(["weapon", "accessory"], 1, "rare"), weakCw: ["AXLE_JAMMED"] },
        choices: [
          { t: "Cut the worg harnesses and pull the emergency brake!", to: 5 }
        ]
      },
      5: {
        zone: "Ditch of Doom",
        title: "Crash Landing",
        text: "The Wagon of Doom slews sideways into a soft haystack in a shower of harmless sparks and flying cabbages, pinning a groaning Dib safely beneath his own tin banner.",
        choices: [
          { t: "Tie up Dib and hand him over to the Oakhaven watch.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Gate",
        title: "Peace on the Highway",
        text: "The watch captain shakes her head laughing as Dib insists his next wagon will fly. Merchants gladly pool a handsome bounty for clearing the road.",
        choices: [
          { t: "Collect your reward!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Doom Defeated",
        text: "Trade caravans roll safely along the frontier once more, and children in Oakhaven reenact your wild rooftop duel atop Dib's Wagon of Doom.",
        ending: { type: "true", title: "Nemesis of Dib Halfling-Chewer", xp: 125, gold: 120, trophy: "Brass Hubcap of Doom" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. AN ENIGMA LOST IN A MAZE I: OCCUPIED ROSHGAZI (8 PAGES • LV 6)
  // Part 1 of 3
  // ==========================================================
  bk_b2_enigma_1: {
    id: "bk_b2_enigma_1",
    title: "An Enigma Lost in a Maze I: Occupied Roshgazi",
    subtitle: "Enigma of Roshgazi (Part 1 of 3) • Temple of Hecate & The Enigma",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Minotaur Keepers of the Maze (Oakhaven Guildhall)",
    summary: "Journey to the shattered minotaur capital of Roshgazi in the Southlands, consult the Temple of Hecate, and solve the Enigma guarding the safest entrance to the mad First Labyrinth.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Ruins of Roshgazi",
        title: "City of the Fallen Moon",
        safeRetreat: true,
        text: "Three centuries ago, Mharoti dragons shattered Roshgazi—yet the magical First Labyrinth beneath its streets still lives, now growing dangerously mad. Minotaur keepers have entrusted you with an arcane curative to heal the Heart of Roshgazi before a hungry dragon claims it.",
        choices: [
          { t: "Slip past the Mharoti kobold patrols toward the Temple of Hecate.", badge: "Stealth DC 13", check: { stat: "agility", skill: "Stealth", dc: 13, pass: 2, fail: 2, failDmg: 6, passMsg: "You ghost through the shattered colonnades unseen!", failMsg: "Kobold skirmishers harry you with sling-stones (-6 HP) before you lose them!" } },
          { t: "March boldly down the sun-baked boulevard to the Temple.", to: 2 }
        ]
      },
      2: {
        zone: "Occupied Boulevard",
        title: "Dragonkin Patrol",
        text: "Scaled Mharoti dragonkin soldiers and their kobold trackers block the plaza before the crossroads temple, demanding tribute in the name of their dragon mistress!",
        enemy: { name: "Mharoti Occupation Patrol", desc: "Armored dragonkin legionaries and kobold scouts.", hp: 48, ac: 14, atk: 7, dmg: 7, abilities: ["shield_wall", "cleave"], resist: ["fire"], vuln: ["cold"], xp: 125, gold: 60, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Enter the torchlit sanctuary of the Temple of Hecate.", to: 3 }
        ]
      },
      3: {
        zone: "Temple of Hecate",
        title: "Crossroads of Three Masks",
        text: "Within the three-pillared shrine of Hecate, a blind minotaur oracle hands you a bronze key-tablet. 'The First Labyrinth connects every maze in the world,' she warns. 'Solve the Enigma of the Crossroads to enter near its Heart—and beware the dragon's spies!'",
        onEnter: { healHp: 12, cw: "HECATE_BLESSING", msg: "Received the Oracle's blessing (+12 HP) and the bronze key-tablet!" },
        choices: [
          { t: "Follow the oracle's map to the hidden Enigma Gate.", to: 4 }
        ]
      },
      4: {
        zone: "Sunken Courtyard",
        title: "The Enigma of Roshgazi",
        text: "Three revolving stone rings engraved with bull-horns, crescent moons, and dragon-claws seal the subterranean stair. A riddle asks which symbol first built the walls of Tes-Qamar.",
        choices: [
          { t: "Align the Crescent Moon and Minotaur Horns together!", badge: "Arcana / Lore DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 5, fail: 5, failDmg: 7, passMsg: "The stone rings grind open cleanly, revealing the spiral descent!", failMsg: "A spectral ward-fist batters you (-7 HP) before the stone reluctantly parts!" }, onPass: { cw: "ENIGMA_SOLVED" } },
          { t: "Jam the bronze tablet straight into the central keyhole.", to: 5 }
        ]
      },
      5: {
        zone: "Labyrinth Threshold",
        title: "Rival Treasure Hunters",
        text: "Before you can descend, a band of ruthless dragon-cult mercs leaps from the ruined galleries to steal the curative vial!",
        enemy: { name: "Mharoti Relic-Hunters", desc: "Cutthroat mercenaries hired to seize the Heart of Roshgazi.", hp: 52, ac: 15, atk: 7, dmg: 8, abilities: ["poison_spit", "cleave"], resist: ["fire"], vuln: ["cold"], xp: 140, gold: 75, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 3 },
        choices: [
          { t: "Secure the curative vial and step onto the threshold of the First Labyrinth!", to: 6 }
        ]
      },
      6: {
        zone: "Stair of Whispers",
        title: "The Living Walls",
        text: "Behind you, the stone walls shift with a deep groan—Roshgazi's ancient maze knows you have arrived.",
        choices: [
          { t: "Check your gear and prepare to enter the Four Mazes in Part II.", to: 7 }
        ]
      },
      7: {
        zone: "Threshold Alcove",
        title: "Camp Before the Storm",
        text: "You carve a safe chalk mark beside the bronze archway and study the oracle's parchment for the shifting corridors ahead.",
        choices: [
          { t: "Complete Part I and unlock Part II: The First Labyrinth!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Gate to the World-Maze",
        text: "You have pierced the Mharoti occupation and unlocked the Enigma of Roshgazi! <strong>An Enigma Lost in a Maze II: The First Labyrinth</strong> is now unlocked!",
        ending: { type: "true", title: "Solver of the Roshgazi Enigma (Part I)", xp: 210, gold: 185, trophy: "Hecate's Crossroads Key" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. AN ENIGMA LOST IN A MAZE II: THE FIRST LABYRINTH (12 PAGES • LV 6)
  // Part 2 of 3 (Prerequisite: bk_b2_enigma_1)
  // ==========================================================
  bk_b2_enigma_2: {
    id: "bk_b2_enigma_2",
    reqQuest: "bk_b2_enigma_1",
    title: "An Enigma Lost in a Maze II: The First Labyrinth",
    subtitle: "Enigma of Roshgazi (Part 2 of 3) • The Four Living Mazes",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Unlocks after An Enigma Lost in a Maze I",
    summary: "Survive the four twisted layers of the mad First Labyrinth—The Façade, Streets of Kaptaria, Face of Broken, and Heart of Roshgazi—uncover the minotaur architects' secrets, and administer the curative to the living world-maze.",
    totalPages: 12,
    pages: {
      1: {
        zone: "First Maze: The Façade",
        title: "Hall of False Doors",
        safeRetreat: true,
        text: "Marble corridors fold impossibly back upon themselves, doorways opening onto ceilings and stairwells ending in blank stone. Down the center of the passage grinds a rolling Biting Sphere of Baal, its carved stone jaws clacking hungrily as it picks up speed!",
        choices: [
          { t: "Dive through a narrow side-arch before the biting sphere crushes you!", badge: "Athletics / Agility DC 13", check: { stat: "agility", skill: "Athletics", dc: 13, pass: 2, fail: 2, failDmg: 7, passMsg: "You roll cleanly beneath the low arch into the next corridor!", failMsg: "Stone jaws snap your cloak and shoulder (-7 HP) as you scramble clear!" } },
          { t: "Trace the minotaur builder's chisel-marks along the molding to find the true path.", badge: "Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 2, fail: 2, passMsg: "You spot the safe horned archway leading straight into Kaptaria (+40 XP)!", failMsg: "The labyrinth twists unpredictably around you, dropping you onto phantom cobbles." }, onPass: { cw: "MAZE_ATTUNED", xp: 40 } },
          { t: "Check the flagstones for the sphere's trigger-plate and slip into a hidden wall alcove!", badge: "Detect Traps DC 13", check: { stat: "spirit", skill: "Detect Traps", dc: 13, pass: 10, fail: 2, failDmg: 5, passMsg: "A pivoting marble relief swings inward, revealing an ancient builder's workshop!", failMsg: "The stone sphere clips your heel (-5 HP) as you leap into the Second Maze!" } }
        ]
      },
      2: {
        zone: "Second Maze: Streets of Kaptaria",
        title: "Phantoms of the Tannery",
        text: "Suddenly you stand on phantom cobbled streets pulled from a distant city! Flickering street-lamps cast twisted shadows across brick tanneries as Spectral Fists erupt from the walls alongside maddened Minotaur Shades driven wild by the cracked Heart!",
        enemy: { name: "Maddened Labyrinth Shades", desc: "Lost echoes of ancient minotaur guardians.", hp: 54, ac: 15, atk: 8, dmg: 8, undead: true, xp: 150, gold: 70, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["MAZE_ATTUNED"] },
        choices: [
          { t: "Investigate a softly glowing lantern-shrine tucked inside the phantom tannery alley.", to: 11 },
          { t: "Cross the shimmering archway straight into the Third Maze.", to: 3 }
        ]
      },
      3: {
        zone: "Third Maze: The Face of Broken",
        title: "Breath of Broken",
        text: "Beyond the archway yawns a shattered chasm overlooked by a colossal carved stone face weeping luminous silver dust. Every few heartbeats, its cracked lips part to exhale a roaring gale of petrifying grit across the narrow stone bridge!",
        choices: [
          { t: "Chant the minotaur pilgrim's calming hymn to soothe the weeping colossus!", reqCw: "PILGRIM_HYMN", to: 4, onChoose: { cw: "FACE_CALMED", xp: 45, msg: "The colossal stone face closes its eyes in peace—stalling the storm and calming the gallery ahead (+45 XP)!" } },
          { t: "Time the stone face's breath and sprint across the narrow span!", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 4, fail: 4, failDmg: 8, passMsg: "You clear the chasm just as the petrifying gale roars behind you!", failMsg: "Choking stone-dust scours your lungs (-8 HP) before you reach the far ledge!" } },
          { t: "Channel arcane energy into the weeping runes to quiet the carved visage.", badge: "Arcana DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 4, fail: 4, failDmg: 6, passMsg: "The weeping face stills, granting clear passage and weakening its guardians!", failMsg: "The magic fractures (-6 HP), though the wind briefly dies." }, onPass: { cw: "FACE_CALMED", xp: 35 } }
        ]
      },
      4: {
        zone: "Third Maze: Broken Gallery",
        title: "Guardians of the Crack",
        text: "Crystalline maze-constructs born from the Labyrinth's feverish delirium rise from the shattered mosaic tiles, their faceted limbs humming with discordant light to bar your path!",
        enemy: { name: "Fractured Maze Constructs", desc: "Jagged living stone guardians warped by the Heart's madness.", hp: 56, ac: 15, atk: 8, dmg: 9, xp: 160, gold: 80, items: rollRandomLoot(["valuable", "material"], 1, "very_rare"), flee: 3, weakCw: ["FACE_CALMED", "MAZE_ATTUNED"] },
        choices: [
          { t: "Pause in the silver-lit Resonance Ante-Chamber before opening the doors to the Heart.", to: 12 },
          { t: "Push straight through the towering brass doors into the Heart of Roshgazi!", to: 5 }
        ]
      },
      5: {
        zone: "Fourth Maze: Heart of Roshgazi",
        title: "The Cracked World-Core",
        text: "Inside a vast domed sanctum hovers a giant faceted crystal pulsing like a fevered heart—hairline fractures spilling chaotic starlight across the mosaic floor. Resting on a velvet pedestal beside the dais gleams an ancient wayfinder compass!",
        onEnter: { items: ["bq_roshgazi_compass"], msg: "Recovered the Compass of the First Labyrinth!" },
        choices: [
          { t: "Pour the minotaur keepers' golden curative directly into the cracked crystal heart!", to: 6 }
        ]
      },
      6: {
        zone: "Heart of Roshgazi",
        title: "The Fever Breaks",
        text: "As the golden curative seals the crystal fractures in a chime of silver resonance, a raging manifestation of the maze's three-hundred-year madness tears free as a towering Living Labyrinth Elemental!",
        enemy: { name: "Avatar of the Mad Maze", desc: "Chaotic stone-and-starlight manifestation expelled from the Heart.", hp: 64, ac: 15, atk: 8, dmg: 9, xp: 195, gold: 120, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["MAZE_ATTUNED", "CURATIVE_PRIMED", "PILGRIM_HYMN"] },
        choices: [
          { t: "Watch the Heart of Roshgazi settle into a calm, steady pulse of silver light!", to: 7 }
        ]
      },
      7: {
        zone: "Heart of Roshgazi",
        title: "A Draconic Roar Above",
        text: "The last wild tremors vanish and the four living mazes sigh in relief—yet high above, the vaulted ceiling stones rattle violently! A triumphant, flame-edged draconic roar echoes down the newly opened marble stair: the Mharoti dragon has discovered the clear path to the healed Heart!",
        choices: [
          { t: "Steady your breath and accept the Labyrinth's blessing before ascending.", to: 8 }
        ]
      },
      8: {
        zone: "Healed Sanctum",
        title: "The Maze's Gratitude",
        text: "Warm silver starlight washes out from the mended Heart of Roshgazi, knitting your bruises and illuminating a grand spiral staircase rising directly toward the moonlit amphitheater above.",
        onEnter: { healHp: 15, msg: "The healed Heart of Roshgazi restores your strength (+15 HP)!" },
        choices: [
          { t: "Complete Part II and unlock Part III: Facing the Dragon!", to: 9 }
        ]
      },
      9: {
        zone: "Epilogue",
        title: "Heart Mended",
        text: "The First Labyrinth is cured—now only the hungry Mharoti dragon stands between Roshgazi and freedom! <strong>An Enigma Lost in a Maze III: Facing the Dragon</strong> is now unlocked!",
        ending: { type: "true", title: "Healer of the First Labyrinth (Part II)", xp: 245, gold: 215, trophy: "Silver Shard of Roshgazi" },
        choices: []
      },
      10: {
        zone: "First Maze: Builder's Alcove",
        title: "The Minotaur Architect's Workshop",
        text: "Behind the pivoting relief waits a dust-sealed stone alcove untouched for three centuries. Slate blueprints of the Four Living Mazes lean beside brass plumb-lines and a locked bronze mason's coffer.",
        choices: [
          { t: "Study the slate labyrinth blueprints to memorize the shifting ley-angles.", badge: "Arcana DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 2, fail: 2, passMsg: "The geometry clicks into focus—attuning you to the entire maze (+6 MP, +45 XP)!", failMsg: "The three-dimensional diagrams blur before you slip onward into Kaptaria." }, onPass: { cw: "MAZE_ATTUNED", healMp: 6, xp: 45 } },
          { t: "Pick the corroded clasp on the bronze mason's coffer.", badge: "Lockpicking DC 13", check: { stat: "agility", skill: "Lockpicking", dc: 13, pass: 2, fail: 2, passMsg: "Inside rests 65 GP in stamped Roshgazi silver (+65 GP, +35 XP)!", failMsg: "The rusted latch snaps off, forcing you onward into the Second Maze." }, onPass: { gold: 65, xp: 35 } },
          { t: "Step quietly out into the phantom Streets of Kaptaria.", to: 2 }
        ]
      },
      11: {
        zone: "Second Maze: Tannery Shrine",
        title: "The Lost Minotaur Pilgrim",
        text: "Beneath a brick awning pulled from distant Kaptaria kneels a translucent minotaur pilgrim beside a dry silver basin, murmuring broken verses of a soothing hymn meant for the Face of Broken.",
        choices: [
          { t: "Speak softly to the spirit and help him recall the soothing verses of Roshgazi.", badge: "Persuasion DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 3, fail: 3, passMsg: "The pilgrim smiles, teaching you the calming hymn and blessing your journey (+12 HP, +45 XP)!", failMsg: "The spirit fades gently into mist before the final verse is clear." }, onPass: { cw: "PILGRIM_HYMN", healHp: 12, xp: 45 } },
          { t: "Harvest luminous star-moss from the basin rim to brew a swift restorative draught.", badge: "Herbalism DC 13", check: { stat: "spirit", skill: "Herbalism", dc: 13, pass: 3, fail: 3, passMsg: "The silver-flecked moss restores your vigor (+10 HP, +5 MP, +40 XP)!", failMsg: "The phantom moss crumbles to dust as you step toward the Third Maze." }, onPass: { healHp: 10, healMp: 5, xp: 40 } },
          { t: "Bow to the shrine and cross into the Third Maze.", to: 3 }
        ]
      },
      12: {
        zone: "Fourth Maze: Resonance Ante-Chamber",
        title: "Tuning the Curative",
        text: "Before the tall brass doors of the Heart of Roshgazi, silver ley-threads hum softly along fluted alabaster pillars. Holding the golden curative vial near the pillars makes the liquid shimmer in harmony with the wounded crystal beyond.",
        choices: [
          { t: "Harmonize the curative vial with the silver ley-chime before entering the Heart!", badge: "Arcana / Herbalism DC 13", check: { stat: "arcana", skill: "Arcana", dc: 13, pass: 5, fail: 5, passMsg: "The curative blazes pure gold—primed to sear away the Avatar's madness (+6 MP, +45 XP)!", failMsg: "The hum fades, yet the curative remains intact as you push open the brass doors." }, onPass: { cw: "CURATIVE_PRIMED", healMp: 6, xp: 45 } },
          { t: "Rest a quiet heartbeat against the warm alabaster pillars (+10 HP) before entering.", to: 5, onChoose: { healHp: 10, msg: "Steady silver warmth restores +10 HP before the final chamber!" } }
        ]
      }
    }
  },

  // ==========================================================
  // 9. AN ENIGMA LOST IN A MAZE III: FACING THE DRAGON (7 PAGES • LV 7)
  // Part 3 of 3 (Prerequisite: bk_b2_enigma_2)
  // ==========================================================
  bk_b2_enigma_3: {
    id: "bk_b2_enigma_3",
    reqQuest: "bk_b2_enigma_2",
    title: "An Enigma Lost in a Maze III: Facing the Dragon",
    subtitle: "Enigma of Roshgazi (Part 3 of 3) • Showdown for the Heart",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Unlocks after An Enigma Lost in a Maze II",
    summary: "Defend the newly healed Heart of Roshgazi from the ambitious Mharoti dragon and her kobold legions before she tears the power of the world-maze loose.",
    totalPages: 7,
    pages: {
      1: {
        zone: "Shattered Plaza",
        title: "Wings Over Roshgazi",
        safeRetreat: true,
        text: "Emerging from the healed labyrinth into the moonlit amphitheater of Roshgazi, you face a wall of torch-bearing kobold zealots—and circling above the broken dome is the gleaming Mharoti dragon who covets the Heart!",
        choices: [
          { t: "Use the Compass of the First Labyrinth to summon a protective stone ward!", to: 2, onChoose: { cw: "LABYRINTH_AID", healHp: 12, msg: "The healed maze raises lunar pillars to shield you (+12 HP)!" } },
          { t: "Charge straight into the kobold vanguard!", to: 2 }
        ]
      },
      2: {
        zone: "Moonlit Amphitheater",
        title: "The Kobold Host",
        text: "Fanatical dragon-sworn kobolds and flame-wielding drake-knights rush to pin you down before their mistress lands!",
        enemy: { name: "Mharoti Dragon-Sworn Host", desc: "Zealous kobold archers and armored dragonkin vanguard.", hp: 60, ac: 15, atk: 8, dmg: 9, xp: 175, gold: 90, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Stand your ground as the dragon crashes down onto the marble tiles!", to: 3 }
        ]
      },
      3: {
        zone: "Roshgazi Amphitheater",
        title: "Breath of the Mharoti",
        text: "With a thunderous beat of leathery wings, the ambitious Mharoti dragon alights atop the labyrinth entrance! 'You healed the Heart just in time for me to claim it, little mortal! Kneel or burn!'",
        enemy: { name: "Mharoti Flame-Dragon", desc: "Ambitious young dragon seeking dominion over the First Labyrinth.", hp: 76, ac: 16, atk: 9, dmg: 11, xp: 260, gold: 195, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["LABYRINTH_AID"] },
        choices: [
          { t: "Drive the wounded dragon from the skies of Roshgazi!", to: 4 }
        ]
      },
      4: {
        zone: "Moonlit Amphitheater",
        title: "Flight of the Tyrant",
        text: "Battered and roaring in fury, the Mharoti dragon abandons the plaza and flees toward the desert horizon as her kobold minions scatter!",
        choices: [
          { t: "Meet the emerging Minotaur Keepers at the Temple of Hecate.", to: 5 }
        ]
      },
      5: {
        zone: "Temple of Hecate",
        title: "The Keepers Return",
        text: "The minotaur keepers bow deeply as silver light stabilizes across every maze in Midgard. They open their hidden treasury in honor of your courage.",
        choices: [
          { t: "Claim the gratitude of Tes-Qamar's heirs.", to: 6 }
        ]
      },
      6: {
        zone: "Southlands Road",
        title: "Journey Home",
        text: "Every labyrinth along the trade roads now bends gently to guide your steps safely back to Oakhaven.",
        choices: [
          { t: "Complete the Enigma of Roshgazi saga!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Champion of the First Labyrinth",
        text: "The Heart of Roshgazi beats whole once more, and your name is etched into the bronze pillars of the minotaur keepers forever.",
        ending: { type: "true", title: "Savior of Roshgazi (Enigma Complete)", xp: 300, gold: 290, trophy: "Golden Bull-Seal of Tes-Qamar" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. BLOOD VAULTS OF SISTER ALKAVA (8 PAGES • LV 5)
  // ==========================================================
  bk_b2_sister_alkava: {
    id: "bk_b2_sister_alkava",
    title: "Blood Vaults of Sister Alkava",
    subtitle: "The Red Goddess's Sanguine Crypts",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Elders of Karvolia (Temple of the Dawn)",
    summary: "Investigate why none of the blood-tribute donors from the village of Karvolia returned from the Festival of the Verdant Tower, and descend into the sinister Blood Vaults of Sister Alkava.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Village of Karvolia",
        title: "A Second Tribute Demanded",
        safeRetreat: true,
        text: "The frightened elders of Karvolia beg for your aid: none of the villagers sent to pay the annual blood tribute to Sister Alkava of the Red Goddess ever returned—and now she demands a dozen more! Following the red-lantern trail leads to an iron crypt set into a wooded hill.",
        choices: [
          { t: "Examine the crimson-wax seal on the Blood Vault doors.", badge: "Arcana / Perception DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 2, fail: 2, passMsg: "Necromantic storage magic! Alkava is siphoning power from sacred Blood Cauldrons.", failMsg: "The dark wax smells strongly of iron and incense." }, onPass: { cw: "CAULDRON_LORE", msg: "Learned of Alkava's Blood Cauldrons!" } },
          { t: "Push open the iron doors and descend into the Blood Vaults.", to: 2 }
        ]
      },
      2: {
        zone: "Outer Vault",
        title: "The Blood Pudding",
        text: "Crimson channels run along the vaulted floor toward a bubbling central drain. Suddenly, a glistening, acidic mass of congealed crimson rises from the basin—a Blood Pudding!",
        enemy: { name: "Sanguine Blood Pudding", desc: "Heaving necrotic ooze born from Alkava's experiments.", hp: 42, ac: 13, atk: 6, dmg: 7, xp: 105, gold: 45, items: rollRandomLoot(["material", "consumable"], 1, "rare"), flee: 1 },
        choices: [
          { t: "Advance past the storage alcoves to the Holding Cells.", to: 3 }
        ]
      },
      3: {
        zone: "Holding Cells",
        title: "Blood Zombies",
        text: "Iron cages line the damp corridor—several Karvolia villagers still breathe inside, weak and pale! Guarding the keys shamblers of crimson-drenched undead lurch forward!",
        enemy: { name: "Alkava's Blood Zombies", desc: "Necromantic corpses animated by stolen lifeblood.", hp: 44, ac: 14, atk: 7, dmg: 7, undead: true, xp: 115, gold: 50, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 2 },
        choices: [
          { t: "Unlock the cages and guide the surviving villagers to the stairs!", to: 4, onChoose: { cw: "VILLAGERS_SAVED", healHp: 10, msg: "Freed the surviving Karvolia donors and tended your wounds (+10 HP)!" } }
        ]
      },
      4: {
        zone: "Cauldron Gallery",
        title: "The Sacred Blood Cauldrons",
        text: "Three rune-etched bronze cauldrons bubble with eerie ruby light, funneling raw power into the inner sanctum. Overturning one will severely weaken Sister Alkava!",
        choices: [
          { t: "Heave over the central Blood Cauldron!", badge: "Might DC 13", check: { stat: "might", skill: "Athletics", dc: 13, pass: 5, fail: 5, failDmg: 6, passMsg: "The bronze cauldron crashes down—the ruby runes flicker out!", failMsg: "Scalding necrotic mist burns your forearms (-6 HP) as it tips!" }, onPass: { cw: "CAULDRON_TOPPLES" } },
          { t: "Slip quietly into the Inner Sanctum to surprise Alkava.", to: 5 }
        ]
      },
      5: {
        zone: "Inner Blood Sanctum",
        title: "Sister Alkava of the Red Goddess",
        text: "Intoxicated by the forbidden power she hid from her own priesthood, Sister Alkava floats inches above a crimson altar, eyes glowing ruby! 'You dare interrupt my ascension?! Your veins will fill the next cauldron!'",
        enemy: { name: "Sister Alkava", desc: "Power-drunk blood priestess of the Red Goddess.", hp: 56, ac: 15, atk: 8, dmg: 8, xp: 175, gold: 120, items: ["bq_alkava_chalice"], weakCw: ["CAULDRON_LORE", "CAULDRON_TOPPLES"] },
        choices: [
          { t: "Purify the altar and collapse the profane Blood Vaults.", to: 6 }
        ]
      },
      6: {
        zone: "Wooded Hill",
        title: "Clean Air at Last",
        text: "You emerge into cool evening air carrying the purified silver chalice as the crimson glow inside the crypt dies forever.",
        choices: [
          { t: "Escort the rescued donors back to Karvolia.", to: 7 }
        ]
      },
      7: {
        zone: "Village of Karvolia",
        title: "Tears of Relief",
        text: "Families reunite in the village square, and the elders insist you accept their saved treasury for sparing Karvolia from Alkava's madness.",
        choices: [
          { t: "Return to Oakhaven with honor.", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Breaker of the Blood Vaults",
        text: "Even the Red Goddess's superiors disavow Alkava's rogue experiments, leaving Karvolia safe under your watchful renown.",
        ending: { type: "true", title: "Deliverer of Karvolia", xp: 215, gold: 195, trophy: "Crimson Seal of Karvolia" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. CAT AND MOUSE (8 PAGES • LV 1)
  // ==========================================================
  bk_b2_cat_and_mouse: {
    id: "bk_b2_cat_and_mouse",
    title: "Cat and Mouse",
    subtitle: "Per-Bastet & The Grimalkin Eye",
    difficulty: "Easy",
    recommendedLevel: 1,
    autoDiscover: false,
    discoverySource: "Desert Caravan Messenger (Rusty Flagon Tavern)",
    summary: "Dive into the sun-drenched bazaars of Per-Bastet, the Everlasting City of the Cat, where catfolk thief Mistress Henna Mjelidi and a sly gnoll merchant both hunt the legendary Grimalkin Eye.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Per-Bastet • River of Sand",
        title: "New Friends in the Bazaar",
        safeRetreat: true,
        text: "Through the glittering heart of Per-Bastet flows the dry River of Sand before plunging into the vast Pit. Rumor whispers a priceless 'sand-touched' artifact—the Grimalkin Eye, capable of fascinating any cat—just washed ashore! Both catfolk thief Mistress Henna Mjelidi and a grinning gnoll spice-merchant offer you coin to fetch it first.",
        choices: [
          { t: "Hear out Mistress Henna Mjelidi's streetwise lead.", to: 2, onChoose: { cw: "HENNA_LEAD", msg: "Henna points you toward the Perfume District's spice-alleys!" } },
          { t: "Accept the gnoll merchant's map to the Perfume District.", to: 2, onChoose: { cw: "GNOLL_LEAD", gold: 15, msg: "The gnoll slips you 15 GP advance coin!" } }
        ]
      },
      2: {
        zone: "The Perfume District",
        title: "Alley of Saffron & Claws",
        text: "Head-spinning scents of myrrh and rosewater fill the winding awnings. Suddenly, a gang of rival alley-thugs corners you beside a fountain of sleeping temple cats!",
        enemy: { name: "Perfume District Cutpurses", desc: "Nimble street thieves hunting the Grimalkin Eye.", hp: 16, ac: 10, atk: 3, dmg: 3, xp: 35, gold: 20, items: rollRandomLoot(["consumable", "valuable"], 1, "common"), flee: 1 },
        choices: [
          { t: "Follow the trail of sand-touched footprints toward the Pit's rim.", to: 3 }
        ]
      },
      3: {
        zone: "Edge of the Pit",
        title: "The Sand-Touched Cache",
        text: "Down a crumbling sandstone terrace overlooking the swirling Pit, an amber gem shaped like a cat's slit-pupil glints inside a broken clay amphora—surrounded by mesmerized feral alley-cats!",
        choices: [
          { t: "Offer dried fish and calm words to soothe the enchanted cats.", badge: "Spirit / Survival DC 10", check: { stat: "spirit", skill: "Survival", dc: 10, pass: 4, fail: 4, failDmg: 3, passMsg: "The cats purr and part politely as you lift the Grimalkin Eye!", failMsg: "Hissing claws scratch your wrists (-3 HP) as you snatch the amber gem!" } },
          { t: "Vault swiftly over the amphora and snag the Eye!", badge: "Agility DC 10", check: { stat: "agility", skill: "Athletics", dc: 10, pass: 4, fail: 4, failDmg: 3, passMsg: "Clean grab—not a single scratch!", failMsg: "Loose sand slides underfoot (-3 HP) as you grab the gem!" } }
        ]
      },
      4: {
        zone: "Rooftop Awning",
        title: "Three Sides to Every Story",
        text: "The moment the Grimalkin Eye touches your palm, both Mistress Henna's crew and the gnoll merchant's hyena-handlers leap onto the bazaar rooftops demanding you hand it over!",
        enemy: { name: "Gnoll Enforcer & Hyena", desc: "Treacherous gnoll bruiser trying to seize the relic.", hp: 20, ac: 11, atk: 4, dmg: 4, xp: 50, gold: 30, items: ["bq_grimalkin_eye"] },
        choices: [
          { t: "Return the Grimalkin Eye's guardianship to Bastet's temple priests (keep its blessing).", to: 5, onChoose: { cw: "BASTET_BLESSED", msg: "The priests of Bastet reward your honor with gold and a charm!" } },
          { t: "Strike a clever deal with Mistress Henna to split the finder's fee.", to: 5, onChoose: { gold: 35, msg: "Henna laughs in delight and shares 35 GP!" } }
        ]
      },
      5: {
        zone: "Temple of Bastet",
        title: "Purr of the Everlasting City",
        text: "Temple bells chime across the sunlit domes as order returns to the Perfume District. Every alley cat in sight dips its head as you pass.",
        choices: [
          { t: "Celebrate with chilled date-wine in the grand bazaar.", to: 6 }
        ]
      },
      6: {
        zone: "Grand Bazaar",
        title: "Sand-Touched Luck",
        text: "Caravan masters admire your deft handling of Per-Bastet's intrigue and offer free passage back north.",
        choices: [
          { t: "Collect your reward and depart Per-Bastet.", to: 7 }
        ]
      },
      7: {
        zone: "Nuria Caravan",
        title: "Tales of the Cat City",
        text: "You ride home with jingling coin and the lingering luck of the River of Sand.",
        choices: [
          { t: "Finish the adventure!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Friend of Per-Bastet",
        text: "Whether praised by Bastet's priests or toasted by Mistress Henna, your clever game of Cat and Mouse earns lasting fame.",
        ending: { type: "true", title: "Cunning of Per-Bastet", xp: 95, gold: 90, trophy: "Golden Cat Scarab" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 12. CAVERNS OF THE SPORE LORD (11 PAGES • LV 1)
  // ==========================================================
  bk_b2_spore_lord: {
    id: "bk_b2_spore_lord",
    title: "Caverns of the Spore Lord",
    subtitle: "Hulgig & Subterranean Bellgrove",
    difficulty: "Easy",
    recommendedLevel: 1,
    autoDiscover: false,
    discoverySource: "Hulgig Longhouse Runner (Oakhaven Outskirts)",
    summary: "Save the spore-stricken hamlet of Hulgig, aid Elder Maren, descend into the glowing underground caverns of the mycolid village of Bellgrove, and cure or defeat the infected Spore Lord Enok in the Fungal Garden.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Hamlet of Hulgig",
        title: "The Quiet Village",
        safeRetreat: true,
        text: "An eerie, damp hush hangs over the timber hamlet of Hulgig. Violet puffballs sprout along every fencepost, and shambling husks crusted in glowing fungi—Sporeborn—lurch out of the twilight mist toward the barricaded village longhouse!",
        enemy: { name: "Hulgig Sporeborn", desc: "Fungal-infected husks wandering the hamlet.", hp: 16, ac: 10, atk: 3, dmg: 3, xp: 35, gold: 15, items: rollRandomLoot(["consumable", "material"], 1, "common"), flee: 1 },
        choices: [
          { t: "Knock at the barricaded Hulgig Longhouse to speak with Elder Maren first.", to: 9 },
          { t: "Follow the glowing violet spore-trail straight down into the limestone caverns.", to: 2 }
        ]
      },
      2: {
        zone: "Trapped Cavern",
        title: "Dusstan's Folly",
        text: "Descending into the damp limestone tunnels beneath Hulgig, you spot an old swinging log-trap and a concealed pit-cover left behind by paranoid explorers, with a rotting leather pack dangling from a stalagmite.",
        choices: [
          { t: "Disarm Dusstan's swinging log-tripwire with Detect Traps and claim his pack!", reqSkill: "Detect Traps", badge: "Detect Traps", to: 3, onChoose: { gold: 20, msg: "You unhook the tripwire cleanly and recover 20 GP from Dusstan's pack!" } },
          { t: "Spot and jam the false pit-cover with an iron spike.", badge: "Perception DC 10", check: { stat: "spirit", skill: "Perception", dc: 10, pass: 3, fail: 3, failDmg: 3, passMsg: "You wedge the pit shut and cross safely!", failMsg: "The false floor gives way—you drop ten feet (-3 HP) before climbing out!" } },
          { t: "Skirt carefully along the glowing mushroom ledge toward Bellgrove.", to: 3 }
        ]
      },
      3: {
        zone: "Bellgrove Cavern",
        title: "The Barricaded Mycolids",
        text: "Behind a woven palisade of glowing fungal-wood stands Bellgrove, home of peaceful mushroom-folk called mycolids! Their elders explain through warm, chime-like spore-telepathy that their beloved leader, Enok, succumbed to the aggressive violet contagion and sealed themselves inside the Fungal Garden to spare the village.",
        onEnter: { healHp: 8, cw: "BELLGROVE_ALLY", items: ["bq_spore_lord_cap"], msg: "The Bellgrove mycolids heal your wounds (+8 HP) and gift you a Bellgrove Mycolid Charm!" },
        choices: [
          { t: "Ask the elders about the quiet upper alcove called Hero's Rest.", to: 10 },
          { t: "Navigate the Gloomy Waterway directly toward the Fungal Garden.", to: 4 }
        ]
      },
      4: {
        zone: "Gloomy Waterway",
        title: "Subterranean Ambush",
        text: "Phosphorescent ripples shimmer across a dark underground stream as contagion-maddened Cave Beetles and Sporeborn guards burst from the mossy fungal banks!",
        enemy: { name: "Waterway Sporeborn & Beetles", desc: "Contagion-maddened cavern scavengers.", hp: 18, ac: 11, atk: 3, dmg: 3, xp: 40, gold: 20, items: rollRandomLoot(["material", "consumable"], 1, "uncommon"), flee: 3 },
        choices: [
          { t: "Slip up to the quiet Hero's Rest alcove before facing Enok.", to: 10 },
          { t: "Clear the fallen rubble and step straight into the Fungal Garden.", to: 5 }
        ]
      },
      5: {
        zone: "The Fungal Garden",
        title: "Enok, The Spore Lord",
        text: "Towering bioluminescent toadstools illuminate the vaulted garden like stained glass. At its center stands Enok—swollen with virulent violet spores, weeping telepathically even as the contagion forces their massive limbs to strike! 'End this blight... save Bellgrove!'",
        enemy: { name: "Enok, Corrupted Spore Lord", desc: "Infected mycolid leader wracked by the virulent fungal blight.", hp: 23, ac: 11, atk: 4, dmg: 4, xp: 60, gold: 40, items: rollRandomLoot(["consumable", "valuable"], 1, "uncommon"), weakCw: ["BELLGROVE_ALLY", "SPORE_CURE"] },
        choices: [
          { t: "Scatter your pure blue Antidote Mist over Enok's roots so the Spore Lord survives!", reqCw: "SPORE_CURE", badge: "SPORE_CURE", to: 6, onChoose: { gold: 25, xp: 25, msg: "The violet crust flakes away harmlessly—Enok rises healed as Bellgrove cheers (+25 GP, +25 XP)!" } },
          { t: "Burn away the virulent violet core so the clean spores can regrow!", to: 6 },
          { t: "Harvest the rare glowing royal-cap clusters for Oakhaven's apothecaries before leaving.", to: 11 }
        ]
      },
      6: {
        zone: "Bellgrove Cavern",
        title: "The Contagion Breaks",
        text: "With the blighted core cleansed, the aggressive violet spores dissolve into harmless golden dust. Above ground, the survivors of Hulgig fling open their shutters and cheer as the purple haze lifts from their fields.",
        choices: [
          { t: "Accept the joint gratitude of Bellgrove and Hulgig.", to: 7 }
        ]
      },
      7: {
        zone: "Hulgig Longhouse",
        title: "A New Alliance",
        text: "Beneath warm hearthlight, Elder Maren and the mycolid elders of Bellgrove clasp hands—pledging mutual trade of lantern-caps and surface grain beneath the hills.",
        choices: [
          { t: "Return to Oakhaven with your reward!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Cleanser of the Spore Caverns",
        text: "Both surface-dwellers and underground mycolids honor your mercy and courage in saving Hulgig and Bellgrove.",
        ending: { type: "true", title: "Savior of Bellgrove", xp: 100, gold: 95, trophy: "Luminous Bellgrove Spore-Crystal" },
        choices: []
      },
      9: {
        zone: "Hulgig Longhouse",
        title: "Elder Maren's Lime-Ash",
        text: "Inside the barred timber longhouse, Elder Maren ladles hot broth for a dozen frightened villagers. 'Our old well-stone cracked three nights ago and that violet fog crept up from the deep cavern!' she whispers, pressing a cloth pouch of slaked lime-ash and 15 GP into your palm. 'Lime-ash burns the bad blight without harming clean mushroom-folk!'",
        onEnter: { cw: "LIME_ASH", healHp: 6, gold: 15, msg: "Elder Maren shares warm broth (+6 HP), 15 GP, and slaked LIME_ASH!" },
        choices: [
          { t: "Descend into the damp limestone tunnels beneath Hulgig.", to: 2 }
        ]
      },
      10: {
        zone: "Hero's Rest",
        title: "The Quiet Moss-Alcove",
        text: "High above the dark waterway sits Hero's Rest, a serene limestone grotto lit by pure blue lantern-caps where ancient Bellgrove scouts left stone bowls beside a clear drip-pool.",
        choices: [
          { t: "Blend Elder Maren's lime-ash with clean blue spores into an Antidote Mist!", reqCw: "LIME_ASH", badge: "LIME_ASH", to: 5, onChoose: { cw: "SPORE_CURE", healMp: 4, msg: "You mix a glowing blue Antidote Mist (+4 MP) and take the dry upper ledge straight to the Fungal Garden!" } },
          { t: "Distill a clean spore-salve from the blue lantern-caps with Herbalism.", reqSkill: "Herbalism", badge: "Herbalism", to: 5, onChoose: { cw: "SPORE_CURE", healHp: 6, msg: "Your pure spore-salve steadies your lungs (+6 HP) as you follow the upper ledge to Enok!" } },
          { t: "Sear back the creeping violet mold along the upper ledge with Firebolt!", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 5, onChoose: { cw: "SPORE_CURE", msg: "The blighted vines shrivel back, clearing a dry path straight into the Fungal Garden!" } },
          { t: "Drop down to the Gloomy Waterway to clear out the scavengers first.", to: 4 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Cavern Harvester",
        text: "With the blight ended, you emerge from the caves carrying a full basket of prized luminescent royal-caps—fetching a handsome purse from Oakhaven's apothecaries!",
        ending: { type: "victory", title: "Harvester of the Deep Caverns", xp: 85, gold: 125, trophy: "Violet Spore-Lantern" },
        choices: []
      }
    }
  }
});
