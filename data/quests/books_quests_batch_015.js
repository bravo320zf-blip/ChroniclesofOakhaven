/* ============================================================
   BOOK QUESTS — BATCH 015 (10 Quests • All autoDiscover: false)
   Purely in-world subtitles & Inn rumor pool discovery.
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. NO ONE LEAVES (10 PAGES • LV 6)
  // ==========================================================
  bk_b15_no_one_leaves: {
    id: "bk_b15_no_one_leaves",
    title: "No One Leaves",
    subtitle: "Espolmar Basalt Mine & Tangleside Raiders",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Espolmar Family Factor (Rusty Flagon Tavern)",
    summary: "Enter the Espolmar basalt-and-iron mine—newly warped into the chaotic Wastes by a freak arcane surge—to rescue missing scion Hirschel Espolmar and Nadia from ruthless Tangleside raiders!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Espolmar Mine • Warped Shaft",
        title: "A Mine Swallowed by Chaos",
        safeRetreat: true,
        text: "A sudden magical surge shifted the lucrative Espolmar Mine straight into the chaotic wasteland! Cracked violet light pulses from the mouth of the ore-cart adit where scion Hirschel Espolmar and his companion Nadia rode out to inspect the shafts and never returned—ambushed by cutthroat raiders from Tangleside.",
        choices: [
          { t: "Scout the ventilation adit along the basalt ridge to slip behind the Tangleside lookouts!", badge: "Agility / Stealth DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 2, fail: 3, failDmg: 6, passMsg: "You drop down the side shaft unseen, gaining the high catwalk above the raiders!", failMsg: "Loose basalt clatters down the chute (-6 HP) as Tangleside raiders raise the alarm!" }, onPass: { cw: "ADIT_FLANK", xp: 25 } },
          { t: "Search the collapsed assay-shed by the headframe for mine maps and spare keys.", badge: "Spirit / Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 2, fail: 3, passMsg: "You recover a crisp drift-map and 35 GP in payroll silver, spotting the upper ventilation shaft!", failMsg: "The shed is stripped bare, leaving only the main lantern-lit tunnel ahead." }, onPass: { cw: "MINE_MAP", gold: 35, xp: 20 } },
          { t: "March straight down the lantern-lit ore-cart tunnel with weapon drawn!", to: 3 }
        ]
      },
      2: {
        zone: "Ventilation Adit • Upper Drift",
        title: "Above the Barricade",
        text: "Creeping along a narrow timber catwalk above the basalt drift, you watch Tangleside raiders sharpening scrap-iron spikes below while a chaos-mutated mine-hound paces the rails. A rusted side-ladder leads directly down toward the old Powder Magazine—bypassing their front barricade!",
        choices: [
          { t: "Climb down the side-ladder into the old Powder Magazine to skirt the raiders.", to: 4 },
          { t: "Drop straight into the Iron Vein Gallery to hit the ambushers from behind!", to: 3 }
        ]
      },
      3: {
        zone: "Espolmar Mine • Iron Vein Gallery",
        title: "Tangleside Ambushers",
        text: "Iron-spiked barricades block the basalt drift as Tangleside raiders and a snarling chaos-mutated mine-hound charge out of the dark!",
        enemy: { name: "Tangleside Raiders & Mine-Hound", desc: "Ruthless wasteland scavengers holding the warped mine.", hp: 54, ac: 15, atk: 7, dmg: 8, xp: 190, gold: 110, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["ADIT_FLANK", "MINE_MAP"] },
        choices: [
          { t: "Investigate the muffled tapping behind the bolted Powder Magazine door.", to: 4 },
          { t: "Push straight into the deep Chaos Sump where Hirschel and Nadia are held!", to: 7 }
        ]
      },
      4: {
        zone: "Old Powder Magazine • Shored-Up Alcove",
        title: "Foreman Halrik's Stash",
        text: "Behind a bolted timber bulkhead huddles Foreman Halrik, an injured Espolmar shift-boss clutching a shuttered lantern. 'Thank the stone!' he breathes. 'Tangleside's War-Boss has Hirschel and Nadia tied beside the Chaos Sump—right under a loaded iron ore-chute! Trip that winch above him and you'll break his hold!'",
        choices: [
          { t: "Pick the corroded padlock on Halrik's blasting-chest and bandage his ribs.", badge: "Agility / Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 5, fail: 7, failDmg: 5, passMsg: "The chest pops open—yielding 45 GP, miner's tonic (+10 HP, +4 MP), and the winch key!", failMsg: "A rusted clasp snaps against your thumb (-5 HP) before raiders' shouts draw you toward the sump!" }, onPass: { cw: "HALRIK_SAVED", gold: 45, hp: 10, mp: 4, xp: 30 } },
          { t: "Trace the violet chaos-veins in the basalt wall to map the sump's arcane fault-line.", badge: "Arcana / Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 5, fail: 7, passMsg: "You pinpoint the exact fracture feeding the War-Boss's axe and slip up to the winch gallery!", failMsg: "The chaotic glow blurs your sight, forcing you down the main drift." }, onPass: { cw: "FAULT_MAPPED", xp: 25 } },
          { t: "Point Halrik toward the surface shaft and hurry straight to the Chaos Sump!", to: 7 }
        ]
      },
      5: {
        zone: "Winch Gallery • Overlooking the Sump",
        title: "The Hanging Ore-Chute",
        text: "From an iron catwalk above the glowing Chaos Sump, you spot the scarred Tangleside War-Boss pacing beneath a loaded basalt ore-bucket—while a jagged violet fissure feeds crackling energy straight into his greataxe!",
        choices: [
          { t: "Release the corroded winch-catch to dump a ton of basalt ore beside the War-Boss!", badge: "Agility / Detect Traps DC 14", check: { stat: "agility", skill: "Detect Traps", dc: 14, pass: 6, fail: 7, failDmg: 7, passMsg: "The rusted pawl snaps free, sending basalt thunder roaring down and netting 50 GP in spilled ore-bars!", failMsg: "The iron lever recoils into your shoulder (-7 HP), alerting the War-Boss below!" }, onPass: { cw: "CHUTE_DROPPED", gold: 50, xp: 35 } },
          { t: "Detonate a dry blasting-charge beside the chaos fissure with Firebolt!", reqSpell: "Firebolt", to: 6 },
          { t: "Climb down the iron ladder to confront the Tangleside War-Boss directly!", to: 7 }
        ]
      },
      6: {
        zone: "Chaos Sump • Shaken Cavern",
        title: "Thunder in the Drift",
        text: "Basalt thunder roars through the cavern as ore cascades down the chute, choking the violet fissure in dust and knocking the Tangleside War-Boss off-stride before he can even raise his greataxe!",
        onEnter: { cw: "CHUTE_DROPPED", xp: 25, msg: "Disrupted the Chaos Sump (CHUTE_DROPPED, +25 XP)!" },
        choices: [
          { t: "Vault onto the sump floor to finish off the rattled Tangleside War-Boss!", to: 7 }
        ]
      },
      7: {
        zone: "Espolmar Mine • The Chaos Sump",
        title: "The Tangleside Boss",
        text: "Beside a shimmering fissure of raw wasteland magic, the scarred Tangleside War-Boss holds Hirschel and Nadia at axe-point, violet sparks dancing along his jagged blade: 'No one leaves Espolmar alive!'",
        enemy: { name: "Tangleside War-Boss", desc: "Chaos-touched raider chieftain wielding a jagged basalt greataxe.", hp: 68, ac: 15, atk: 8, dmg: 9, xp: 265, gold: 170, items: ["bq_espolmar_basalt_maul"], weakCw: ["ADIT_FLANK", "CHUTE_DROPPED", "FAULT_MAPPED"] },
        choices: [
          { t: "Cut Hirschel and Nadia free and escort them back to the surface!", to: 8 }
        ]
      },
      8: {
        zone: "Minehead • Clear Sky",
        title: "Survivors Rescued",
        text: "Emerging into cool mountain air, Hirschel Espolmar clasps your hand in relief while Nadia swiftly bandages your cuts with miner's salve, pledging a generous family bounty in iron-minted gold.",
        onEnter: { healHp: 14, msg: "Nadia bandages your cuts with miner's salve (+14 HP)!" },
        choices: [
          { t: "Meet Foreman Halrik beside the assay-shed before escorting the party home.", reqCw: "HALRIK_SAVED", to: 9 },
          { t: "Escort Hirschel and Nadia safely along the borderland ridge toward Oakhaven.", to: 10 }
        ]
      },
      9: {
        zone: "Minehead • Halrik's Pay-Chest",
        title: "Miners' Debt",
        text: "Foreman Halrik grins from beside the salvaged pay-chest, pressing a heavy leather pouch of Espolmar iron-trade coin into your hands. 'Every shift-crew along the ridge owes you their hide today!'",
        onEnter: { gold: 60, xp: 40, msg: "Foreman Halrik's gratitude grants +60 GP and +40 XP!" },
        choices: [
          { t: "March back along the borderland ridge toward Oakhaven.", to: 10 }
        ]
      },
      10: {
        zone: "Borderland Ridge • Epilogue",
        title: "Rescuer of Espolmar",
        text: "Behind you, the Espolmar Mine stands clear of Tangleside's grip as the chaos-glow fades back into deep stone. At the Rusty Flagon, the Espolmar factor raises a tankard to your name and presses the heavy Espolmar Iron Signet into your palm.",
        ending: { type: "true", title: "Breaker of the Basalt Mine", xp: 295, gold: 275, trophy: "Espolmar Iron Signet" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. THE CRYSTALLINE SEPULCHER (11 PAGES • LV 7)
  // ==========================================================
  bk_b15_crystalline_sepulcher: {
    id: "bk_b15_crystalline_sepulcher",
    title: "The Crystalline Sepulcher",
    subtitle: "The Island Tower of the Mage Wars",
    difficulty: "Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Arcane Salvager (Rusty Flagon Tavern)",
    summary: "Cross a glassy lake to a remote island tower abandoned during the ancient Mage Wars—where runaway arcane experiments crystallized the entire sanctum and its prismatic guardians!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Mirror Lake • Crystalline Isle",
        title: "Spire of Frozen Magic",
        safeRetreat: true,
        text: "Rising from the center of glassy Mirror Lake stands a slender alabaster tower crusted from base to spire in razor-bright magenta crystal. Arcane salvager Bramwell warned you before you launched your skiff: centuries ago the tower's master vanished during the Mage Wars, leaving volatile experiments ticking behind sealed wards that hum across the water like struck glass.",
        choices: [
          { t: "Tap a resonant pitch against the outer crystal archway to crack its prismatic alarm-wards.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 2, fail: 3, passMsg: "A pure chime ripples up the facade, shattering the sentry-wards!", failMsg: "Violet beams snap off the doorway as faceted constructs step from the crystal walls!" }, onPass: { cw: "CRYSTAL_CHIME" } },
          { t: "Scout the half-submerged boathouse arch beneath the tower's eastern pier.", badge: "Perception DC 14", check: { stat: "agility", skill: "Perception", dc: 14, pass: 2, fail: 3, passMsg: "Behind hanging lake-ferns you spot an unsealed service spiral leading straight above the lower stair!", failMsg: "Brittle crystal chimes underfoot, alerting the constructs patrolling the main stair!" }, onPass: { cw: "WATERGATE_FOUND" } },
          { t: "Smash the crystallized front doors and stride boldly onto the foyer stair!", to: 3 }
        ]
      },
      2: {
        zone: "Crystalline Isles • Boathouse Arch",
        title: "Silence in the Quartz",
        text: "Your careful approach keeps the tower's magenta lattice calm, pulsing only with a slow tidal glow. Above you, the lower stair hums with heavy crystal footsteps, while a narrow maintenance shaft rises beside the pier.",
        choices: [
          { t: "Ascend the wet service spiral behind the lake-ferns to bypass the lower stair guardians!", reqCw: "WATERGATE_FOUND", to: 4 },
          { t: "Climb from the boathouse arch to ambush the patrolling constructs on the Prismatic Stair!", to: 3 }
        ]
      },
      3: {
        zone: "Crystalline Tower • Prismatic Stair",
        title: "Faceted Constructs",
        text: "Towering crystal golems and refracted arcane sparks glide down the spiraling alabaster steps, slicing the air with blinding prismatic edges!",
        enemy: { name: "Prismatic Crystal Constructs", desc: "Living quartz-and-magic guardians born from runaway Mage War experiments.", hp: 60, ac: 15, atk: 8, dmg: 9, resist: ["lightning", "poison"], vuln: ["fire"], xp: 230, gold: 135, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["CRYSTAL_CHIME"] },
        choices: [
          { t: "Climb past the shattered quartz shards into the Alchemist's Conservatory!", to: 4 }
        ]
      },
      4: {
        zone: "Mid-Tower • Glass Conservatory",
        title: "Sanctum of Suspended Experiments",
        text: "Rows of crystal-grown bell jars line a quiet circular workshop midway up the spire. A cool mana-condenser still drips pale blue elixir into a silver catch-bowl, while three thick arcane prism-cables feed glowing magenta light straight into the ceiling vault above.",
        onEnter: { healHp: 15, msg: "You sip a cool elixir from the intact condenser (+15 HP)!" },
        choices: [
          { t: "[Firebolt] Superheat the central prism-cable so thermal stress cracks the upper sanctum mirror!", reqSpell: "Firebolt", onPass: { cw: "LENS_CRACKED" }, to: 5 },
          { t: "Uncouple the brass harmonic Dampener clamped around the main conduit.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 5, fail: 6, failDmg: 8, passMsg: "Click! The harmonic clamp releases cleanly, draining power from the Arch-Warden above!", failMsg: "A needle-bolt of stored arcana zaps your fingers (-8 HP) as the vault doors unlock!" }, onPass: { cw: "LENS_CRACKED" } },
          { t: "Reverse the polarity runes etched around the conservatory's focus pedestal.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 5, fail: 6, passMsg: "Violet arcs turn inward—fracturing the Arch-Warden's refracting shield overhead!", failMsg: "The pedestal sparks wildly and slams the upper hatch open!" }, onPass: { cw: "LENS_CRACKED" } },
          { t: "Kick open the crystal hatch and mount the steps straight into the peak sepulcher!", to: 6 }
        ]
      },
      5: {
        zone: "Sepulcher Antechamber",
        title: "Shattered Refraction",
        text: "A deep musical boom shakes the tower! Overhead, hairline fractures spiderweb across the great violet focusing crystal, robbing the Arch-Warden of half its shimmering light before the battle even begins.",
        onEnter: { cw: "LENS_CRACKED", msg: "The Prismatic Arch-Warden's refracting barrier is fractured!" },
        choices: [
          { t: "Step through the cracked doorway into the Crystalline Sepulcher!", to: 6 }
        ]
      },
      6: {
        zone: "Tower Peak • The Crystalline Sepulcher",
        title: "The Heart of Refracted Arcana",
        text: "At the center of the blinding domed chamber hovers a towering Prismatic Arch-Warden, coalesced from centuries of leaking Mage War artifacts and razor quartz!",
        enemy: { name: "Prismatic Arch-Warden", desc: "Sentient crystalline entity commanding beams of pure refracted magic.", isBoss: true, hp: 74, ac: 16, atk: 9, dmg: 10, abilities: ["shield_wall", "breath"], resist: ["lightning", "cold"], vuln: ["fire"], xp: 310, gold: 195, items: ["bq_crystalline_prism_core"], weakCw: ["CRYSTAL_CHIME", "LENS_CRACKED"] },
        choices: [
          { t: "Claim the fallen Prism Core and examine the sealed relic-drawer in the workbench!", to: 7 }
        ]
      },
      7: {
        zone: "Quieted Sepulcher",
        title: "The Master's Lockbox",
        text: "With the Arch-Warden's blinding light extinguished, the tower's workbench reveals a lead-lined drawer bound by a delicate crystal trip-filament.",
        choices: [
          { t: "Snip the crystal trip-filament cleanly and collect the ancient Mage War pouch inside.", badge: "Detect Traps DC 14", check: { stat: "agility", skill: "Detect Traps", dc: 14, pass: 8, fail: 8, failDmg: 8, passMsg: "You disarm the filament and recover 60 GP in Mage War gold plus fresh Runed Shards!", failMsg: "The hair-thin filament snaps with a freezing sting (-8 HP), though the drawer pops open." }, onPass: { gold: 60, item: "runed_shards" } },
          { t: "Leave the sealed drawer alone and carry the stabilized Prism Core down the stairs.", to: 8 }
        ]
      },
      8: {
        zone: "Mirror Lake • Boat Landing",
        title: "Still Waters",
        text: "The blinding magenta glow softens to a gentle lavender gleam across the isle as you stow your Mage War curios in the wooden skiff and push back out onto the mirrored water.",
        onEnter: { healMp: 12, msg: "Pure crystalline harmony clears your mind (+12 MP)!" },
        choices: [
          { t: "Row back to the pebble shore and check your boat moorings.", to: 9 }
        ]
      },
      9: {
        zone: "Lakeshore Road",
        title: "Legacy of the Mage Wars",
        text: "From the lakeshore reeds you glance back once at the spire. No jagged sparks answer the wind now—only soft evening light gleaming on silent quartz.",
        choices: [
          { t: "Camp briefly by the shore before walking back to Oakhaven.", to: 10 },
          { t: "Return directly to Oakhaven with your Mage War spoils.", to: 11 }
        ]
      },
      10: {
        zone: "Oakhaven Gate",
        title: "Bramwell's Salute",
        text: "At the Rusty Flagon, salvager Bramwell whistles low at the steady luster of your salvaged prism, raising his mug to the first adventurer to quiet the island spire in three generations.",
        choices: [
          { t: "Complete the adventure!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Conqueror of the Sepulcher",
        text: "You tamed the Crystalline Sepulcher, silenced its runaway Mage War constructs, and claimed its ancient treasures!",
        ending: { type: "true", title: "Breaker of the Crystal Spire", xp: 345, gold: 300, trophy: "Faceted Mage-War Prism" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. THE GREAT PORTAL HUNT (6 PAGES • LV 7)
  // ==========================================================
  bk_b15_portal_hunt: {
    id: "bk_b15_portal_hunt",
    title: "The Great Portal Hunt",
    subtitle: "Everstrife's Vacated Maze & Shifting Gates",
    difficulty: "Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Planar Cartographer (Rusty Flagon Tavern)",
    summary: "With the feared wasteland dragon Everstrife suddenly vanished, race rival treasure-hunters into the dragon's planar portal-maze to chart its shifting gates and claim the unguarded draconic hoard!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Everstrife's Maze • First Gate",
        title: "A Dragon's Empty Throne",
        safeRetreat: true,
        text: "For decades, the wasteland dragon Everstrife terrorized anyone who neared the ruined Portal Maze. Now Everstrife has vanished—and rival bands of treasure-hunters are pouring through the shimmering gates into a labyrinth full of stray planar beasts!",
        choices: [
          { t: "Read the draconic claw-marks beside the rune-arches to pick the true shortcut to the central vault!", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 2, fail: 2, passMsg: "You step straight through the sapphire arch, beating the rival crew to the core!", failMsg: "A misfiring gate drops you right into a pack of planar rift-stalkers!" }, onPass: { cw: "PORTAL_SHORTCUT" } },
          { t: "Plunge boldly through the crackling obsidian archway!", to: 2 }
        ]
      },
      2: {
        zone: "Portal Maze • Crossroads of Rifts",
        title: "Rival Hunters & Rift-Stalkers",
        text: "Greedy mercenary treasure-hunters clash with phase-shifting planar beasts spilling out of an unsealed archway!",
        enemy: { name: "Rival Portal-Hunters & Rift-Beasts", desc: "Cutthroat competitors and stray planar predators in Everstrife's maze.", hp: 60, ac: 15, atk: 8, dmg: 9, xp: 235, gold: 140, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["PORTAL_SHORTCUT"] },
        choices: [
          { t: "Leap through the golden keystone portal into Everstrife's inner hoard!", to: 3 }
        ]
      },
      3: {
        zone: "Maze Heart • Everstrife's Hoard",
        title: "The Hoard-Warden & Planar Drake",
        text: "Everstrife may be gone, but the dragon left behind a ferocious Wasteland Rift-Drake and animated draconic wards guarding its glittering mounds of planar gold!",
        enemy: { name: "Everstrife's Rift-Drake Warden", desc: "Chaos-breathing drake sworn to guard the vanished dragon's hoard.", hp: 74, ac: 16, atk: 9, dmg: 10, xp: 315, gold: 205, items: ["bq_everstrife_portal_key"], weakCw: ["PORTAL_SHORTCUT"] },
        choices: [
          { t: "Stabilize the keystone portal and claim your share of the dragon's hoard!", to: 4 }
        ]
      },
      4: {
        zone: "Maze Entrance • Dust Plain",
        title: "Winner of the Hunt",
        text: "You emerge into the sunlight laden with planar maps and gold as the rival crews retreat empty-handed.",
        onEnter: { healHp: 15, msg: "A restorative potion from Everstrife's hoard mends your wounds (+15 HP)!" },
        choices: [
          { t: "Deliver the portal charts to the cartographer.", to: 5 }
        ]
      },
      5: {
        zone: "Frontier Camp",
        title: "Gates Charted",
        text: "Your name echoes across the Wastes as champion of the Great Portal Hunt.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Champion of the Portal Hunt",
        text: "You outraced every rival and conquered Everstrife's planar maze!",
        ending: { type: "true", title: "Master of the Shifting Gates", xp: 350, gold: 310, trophy: "Everstrife's Gold Scale" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. DEAD AND BURIED (6 PAGES • LV 8)
  // ==========================================================
  bk_b15_dead_and_buried: {
    id: "bk_b15_dead_and_buried",
    title: "Dead and Buried",
    subtitle: "Children of Tomorrow's Dream & The Horizon Glass",
    difficulty: "Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Aberrant Relic Seeker (Rusty Flagon Tavern)",
    summary: "Delve into the buried desert temple raised by the despairing Children of Tomorrow's Dream to appease dreadwalker Vh'al Zhubbuth, and claim the priceless Horizon Glass of the Aberrant Sextant!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Sunken Temple • Tomb of Despair",
        title: "Offering to a Dreadwalker",
        safeRetreat: true,
        text: "When the dreadwalker Vh'al Zhubbuth crossed the Wastes, a despairing cult—the Children of Tomorrow's Dream—built a subterranean temple above a treasure vault holding a grand offering: the Horizon Glass of the Aberrant Sextant!",
        choices: [
          { t: "Read the weeping basalt reliefs to spot the secret counterweight beneath the offering-bowl!", badge: "Investigation DC 15", check: { stat: "arcana", skill: "Perception", dc: 15, pass: 2, fail: 2, passMsg: "You disarm the suffocating sand-trap and weaken the temple's dread-wards!", failMsg: "The flagstones tilt downward as mummified cultists rise from the burial niches!" }, onPass: { cw: "TOMB_COUNTERWEIGHT" } },
          { t: "Descend the steep obsidian steps straight into the buried vault!", to: 2 }
        ]
      },
      2: {
        zone: "Buried Temple • Hall of Tomorrow's Dream",
        title: "Dreadwalker Cult Undead",
        text: "Bandaged cultists pulsing with alien purple static lurch from their sarcophagi, whispering the dreadwalker's terrible name!",
        enemy: { name: "Children of Tomorrow's Dream", desc: "Void-mummified cultists sworn to guard the buried offering.", hp: 66, ac: 15, atk: 8, dmg: 10, undead: true, xp: 265, gold: 155, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["TOMB_COUNTERWEIGHT"] },
        choices: [
          { t: "Breach the sealed Treasure Vault holding the Horizon Glass!", to: 3 }
        ]
      },
      3: {
        zone: "Treasure Vault • Shrine of Vh'al Zhubbuth",
        title: "Herald of the Dreadwalker",
        text: "Hovering before the gleaming Horizon Glass, a multi-eyed Dreadwalker Herald tears open the air with tendrils of crushing entropy!",
        enemy: { name: "Herald of Vh'al Zhubbuth", desc: "Aberrant temple guardian bound to protect the Horizon Glass.", hp: 82, ac: 16, atk: 9, dmg: 11, xp: 355, gold: 225, items: ["bq_horizon_glass_lens"], weakCw: ["TOMB_COUNTERWEIGHT"] },
        choices: [
          { t: "Lift the Horizon Glass from the altar and ascend before the dunes collapse!", to: 4 }
        ]
      },
      4: {
        zone: "Desert Surface • Clear Noon",
        title: "Unearthed Relic",
        text: "Sunlight glints off the unblemished Horizon Glass as you leave the buried temple behind forever.",
        onEnter: { healHp: 16, msg: "Warm daylight clears the tomb's chill (+16 HP)!" },
        choices: [
          { t: "Claim your bounty in Oakhaven.", to: 5 }
        ]
      },
      5: {
        zone: "Wastes Edge",
        title: "Buried Once More",
        text: "Shifting sands seal the cult's entrance behind you.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Bearer of the Horizon Glass",
        text: "You conquered the buried temple of Vh'al Zhubbuth and claimed the Horizon Glass!",
        ending: { type: "true", title: "Recoverer of the Horizon Glass", xp: 395, gold: 345, trophy: "Seal of Tomorrow's Dream" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. DOWN THE GULLET (6 PAGES • LV 8)
  // ==========================================================
  bk_b15_down_the_gullet: {
    id: "bk_b15_down_the_gullet",
    title: "Down the Gullet",
    subtitle: "Observatory of the Chaos Moon & Soave Dirtscrabbler",
    difficulty: "Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Wealthy Patron Lord Avius (Rusty Flagon Tavern)",
    summary: "Answer Lord Avius's urgent request to find famed arcane archaeologist Soave Dirtscrabbler at the Observatory of the Chaos Moon—a blasted relic of the Mage War between Lich King Svatobor and Aurufina!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Observatory of the Chaos Moon • Shattered Dome",
        title: "Four Hundred Years of Chaos",
        safeRetreat: true,
        text: "Famed archaeologist Soave Dirtscrabbler vanished exploring the Observatory of the Chaos Moon—ground zero of the ancient duel between Lich King Svatobor the Dauntless and sorcerer Aurufina! Below the cracked brass telescope yawns a pulsing chasm nicknamed 'the Gullet'!",
        choices: [
          { t: "Follow Soave's chalked archaeological notes along the brass catwalks to bypass the chaos-storm vents!", badge: "Investigation DC 15", check: { stat: "arcana", skill: "Perception", dc: 15, pass: 2, fail: 2, passMsg: "Soave's notes mark a safe ledge overlooking the Gullet's guardians!", failMsg: "Arcane lightning leaps from the brass gears as warped moon-beasts attack!" }, onPass: { cw: "SOAVE_NOTES" } },
          { t: "Rappel straight down the Gullet toward Soave's flickering lantern-light!", to: 2 }
        ]
      },
      2: {
        zone: "The Gullet • Brass Orrery",
        title: "Chaos-Warped Sentinels",
        text: "Spinning planetary gears hiss as storm-charged undead soldiers from Svatobor's ancient legions lunge across the chasm!",
        enemy: { name: "Svatobor's Chaos-Warped Guard", desc: "Undead Mage-War veterans crackling with Aurufina's storm magic.", hp: 66, ac: 16, atk: 8, dmg: 10, undead: true, xp: 265, gold: 155, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["SOAVE_NOTES"] },
        choices: [
          { t: "Reach the Observatory's sunken lens-chamber where Soave is cornered!", to: 3 }
        ]
      },
      3: {
        zone: "Observatory Core • Chaos Moon Lens",
        title: "The Gullet Horror",
        text: "Crouched behind a cracked telescope lens, archaeologist Soave Dirtscrabbler shouts a warning as a monstrous, spell-devouring Chaos-Moon Maw erupts from the abyss!",
        enemy: { name: "The Chaos-Moon Maw", desc: "Colossal spell-warped horror lurking at the bottom of the Gullet.", hp: 82, ac: 16, atk: 9, dmg: 11, xp: 355, gold: 230, items: ["bq_chaos_moon_astrolabe"], weakCw: ["SOAVE_NOTES"] },
        choices: [
          { t: "Haul Soave and her priceless Mage-War journals back up to the surface!", to: 4 }
        ]
      },
      4: {
        zone: "Lord Avius's Pavilion",
        title: "Archaeologist Returned",
        text: "Overjoyed to see Soave Dirtscrabbler alive and triumphant, Lord Avius pays out a lavish noble reward.",
        onEnter: { healHp: 16, msg: "Lord Avius's physicians restore your vigor (+16 HP)!" },
        choices: [
          { t: "Accept Lord Avius's gold and praise.", to: 5 }
        ]
      },
      5: {
        zone: "Observatory Ridge",
        title: "History Preserved",
        text: "Soave's journals will keep scholars debating the Mage War for decades.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Savior of the Observatory",
        text: "You braved the Gullet and brought Soave Dirtscrabbler safely back to Lord Avius!",
        ending: { type: "true", title: "Delver of the Chaos Moon", xp: 395, gold: 350, trophy: "Soave's Brass Monocle" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. THE FLESHWARPER'S WALKING FORTRESS (6 PAGES • LV 10)
  // ==========================================================
  bk_b15_walking_fortress: {
    id: "bk_b15_walking_fortress",
    title: "The Fleshwarper's Walking Fortress",
    subtitle: "Betrayed Mavrite Pilgrims & The Striding Citadel",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Escaped Mavrite Pilgrim (Rusty Flagon Tavern)",
    summary: "Intercept a betrayed caravan of sixteen Mavrite pilgrims in the Western Wastelands by storming a grotesque, striding fleshwarped siege-fortress and slaying the mad Fleshwarper before the pilgrims are twisted into monsters!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Western Wastelands • Giant Footprints",
        title: "The Striding Bastion",
        safeRetreat: true,
        text: "Tremors shake the red dust as a towering, six-legged fortress of bone, iron, and stitched sinew strides across the Western Wastelands! Inside its iron cages sit sixteen betrayed Mavrite pilgrims who sought the Seat of Mavros—now slated for the Fleshwarper's twisted vats!",
        choices: [
          { t: "Grapple up the rear tendon-leg while the fortress pauses to crush a ridge, bypassing its main barbican!", badge: "Athletics DC 16", check: { stat: "might", skill: "Athletics", dc: 16, pass: 2, fail: 2, passMsg: "You vault into the lower gear-ribs unseen, severing a primary nerve-conduit!", failMsg: "Flesh-turrets spot you scaling the leg and unleash bone-shards!" }, onPass: { cw: "NERVE_SEVERED" } },
          { t: "Charge straight into the lowering jaw-gate of the Walking Fortress!", to: 2 }
        ]
      },
      2: {
        zone: "Walking Fortress • Sinew Barracks",
        title: "Fleshwarped Wardens",
        text: "Hulking, multi-armed stitched brutes and acid-spitting homunculi stampede down the swaying iron corridor to guard the pilgrim pens!",
        enemy: { name: "Fleshwarped Siege-Wardens", desc: "Grotesque multi-limbed guardians stitched together inside the moving keep.", hp: 82, ac: 16, atk: 10, dmg: 12, xp: 345, gold: 205, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["NERVE_SEVERED"] },
        choices: [
          { t: "Smash into the swaying Crucible Spire where the mad Fleshwarper steers the fortress!", to: 3 }
        ]
      },
      3: {
        zone: "Walking Fortress • The Crucible Spire",
        title: "The Grand Fleshwarper",
        text: "Wired into the fortress's beating heart-core with brass surgical arms, the Grand Fleshwarper laughs maniacally: 'The pilgrims wanted to be reforged—I shall make them glorious!'",
        enemy: { name: "The Grand Fleshwarper", desc: "Deranged biomancer commanding a colossal living siege-fortress.", hp: 98, ac: 17, atk: 11, dmg: 13, xp: 455, gold: 285, items: ["bq_fleshwarper_storm_blade"], weakCw: ["NERVE_SEVERED"] },
        choices: [
          { t: "Sever the heart-core to halt the Walking Fortress and unlock the pilgrims' cages!", to: 4 }
        ]
      },
      4: {
        zone: "Western Wastelands • Fallen Colossus",
        title: "Pilgrims Freed",
        text: "With a thunderous groan, the monstrous fortress collapses into stillness! All sixteen Mavrite pilgrims kneel in tearful gratitude, sharing their storm-blessed healing and travel gold.",
        onEnter: { healHp: 18, msg: "Mavrite storm-prayers mend every wound (+18 HP)!" },
        choices: [
          { t: "Escort the pilgrims safely toward the Seat of Mavros.", to: 5 }
        ]
      },
      5: {
        zone: "Pilgrim Trail",
        title: "The Horror Halted",
        text: "No more giant footsteps shake the Western Wastelands.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Toppler of the Walking Fortress",
        text: "You slew the Grand Fleshwarper and saved the Mavrite pilgrims!",
        ending: { type: "true", title: "Breaker of the Living Keep", xp: 490, gold: 440, trophy: "Mavrite Storm-Medallion" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. THE DOOMED PATROL (6 PAGES • LV 15)
  // ==========================================================
  bk_b15_doomed_patrol: {
    id: "bk_b15_doomed_patrol",
    title: "The Doomed Patrol",
    subtitle: "Commander Raftis & Ssileficus the Slumberer",
    difficulty: "Deadly",
    recommendedLevel: 15,
    autoDiscover: false,
    discoverySource: "Wasterider Commander Raftis (Rusty Flagon Tavern)",
    summary: "Ride deep into satarre-contested badlands for Wasterider Commander Raftis to find his vanished frontier patrols—and confront the awakening of the colossal, many-eyed horror Ssileficus the Slumberer!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Satarre Badlands • Patrol Markers",
        title: "Missing Wasteriders",
        safeRetreat: true,
        text: "Pinned down by escalating satarre raids, Wasterider Commander Raftis hires you to track his vanished elite patrols. Out beyond the jagged ridges, you find cracked armor and monstrous slither-tracks leading to the waking lair of <strong>Ssileficus the Slumberer</strong>—a colossal, tentacled, hundred-eyed terror!",
        choices: [
          { t: "Read the Wasteriders' last signal-cairn to uncover the satarre ambush and Ssileficus's blind-spot!", badge: "Survival DC 17", check: { stat: "spirit", skill: "Survival", dc: 17, pass: 2, fail: 2, passMsg: "You recover the patrol's alchemical flash-bombs, blinding Ssileficus's bilious eyes!", failMsg: "Satarre war-horns echo across the canyon as their zealots close in!" }, onPass: { cw: "PATROL_BOMBS" } },
          { t: "Ride straight into the sulfurous rift where the last patrol made its stand!", to: 2 }
        ]
      },
      2: {
        zone: "Sulfurous Rift • Satarre Barricade",
        title: "Satarre Fanatics & Spawn",
        text: "Fierce satarre war-priests chanting to wake the Slumberer unleash armored pincer-spawn across the broken canyon!",
        enemy: { name: "Satarre War-Priests & Pincer-Spawn", desc: "Ruthless wasteland raiders serving the colossal Slumberer.", hp: 112, ac: 18, atk: 13, dmg: 16, xp: 520, gold: 320, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["PATROL_BOMBS"] },
        choices: [
          { t: "Descend into the shaking abyss where Ssileficus the Slumberer uncoils!", to: 3 }
        ]
      },
      3: {
        zone: "Abyssal Maw • Lair of the Slumberer",
        title: "Ssileficus the Slumberer",
        text: "Hundreds of bilious eyes snap open above a circular, jagged maw! Trailing armored tentacles and crushing pincers, Ssileficus the Slumberer surges upward to devour the Wastes!",
        enemy: { name: "Ssileficus the Slumberer", desc: "Colossal spiny-scaled eldritch leviathan of the deep Wastes.", hp: 138, ac: 19, atk: 14, dmg: 18, xp: 710, gold: 440, items: ["bq_ssileficus_carapace_plate"], weakCw: ["PATROL_BOMBS"] },
        choices: [
          { t: "Drive the final blow through Ssileficus's maw and rescue the surviving Wasteriders!", to: 4 }
        ]
      },
      4: {
        zone: "Wasterider Outpost • Dawn",
        title: "The Patrol Avenged",
        text: "Commander Raftis salutes grimly as you return with the rescued scouts and proof of the Slumberer's death, awarding the outpost's highest bounty.",
        onEnter: { healHp: 24, msg: "Wasterider field-medics patch your armor and wounds (+24 HP)!" },
        choices: [
          { t: "Claim the Wasteriders' tribute.", to: 5 }
        ]
      },
      5: {
        zone: "High Badlands",
        title: "The Slumberer Ends",
        text: "With Ssileficus slain, the satarre raids falter across the frontier.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Slayer of the Slumberer",
        text: "You saved the Doomed Patrol and ended the ancient terror of Ssileficus!",
        ending: { type: "true", title: "Bane of Ssileficus", xp: 760, gold: 660, trophy: "Spiny Pincer of the Slumberer" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. CITY OF THE WORM KING (6 PAGES • LV 20 ENDGAME!)
  // ==========================================================
  bk_b15_worm_king: {
    id: "bk_b15_worm_king",
    title: "City of the Worm King",
    subtitle: "The Ley-Line Nexus of the City of Wonders",
    difficulty: "Deadly",
    recommendedLevel: 20,
    autoDiscover: false,
    discoverySource: "Dying Archmage of the Flint Hills (Rusty Flagon Tavern)",
    summary: "Ascend the sweeping flint hills to the legendary, ley-line-crowned ruins of the City of Wonders—now twisted into the empire of the immortal Worm King—for an ultimate max-level showdown to save the realm!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Flint Hills • Gates of the City of Wonders",
        title: "Broken Hanging Gardens",
        safeRetreat: true,
        text: "In the age of legends, the City of Wonders stood atop intersecting ley lines, its hanging gardens blooming eternally. Now colossal pale worms coil through its shattered alabaster spires, and the immortal <strong>Worm King</strong> prepares to invert the ley nexus and swallow the entire world!",
        choices: [
          { t: "Tap the ancient sorcerer-kings' ley-conduits along the aqueducts to turn the nexus fire against the Worm King!", badge: "Arcana DC 19", check: { stat: "arcana", skill: "Arcana", dc: 19, pass: 2, fail: 2, passMsg: "Blazing ley-lightning surges through the aqueducts, searing the Worm King's outer wards!", failMsg: "The corrupted nexus lashes back as titanic worm-behemoths erupt from the gardens!" }, onPass: { cw: "LEY_NEXUS_TAP" } },
          { t: "March up the grand alabaster promenade straight toward the Worm King's throne!", to: 2 }
        ]
      },
      2: {
        zone: "City of Wonders • Sunken Hanging Gardens",
        title: "Leviathans of the Nexus",
        text: "Crashing through petrified flower-terraces, titanic ley-infused Void Worms and undead sorcerer-kings surge to tear you apart!",
        enemy: { name: "Nexus Worm-Behemoths & Undead Lords", desc: "Colossal ley-mutated wyrms guarding the City of Wonders.", hp: 150, ac: 20, atk: 16, dmg: 20, undead: true, xp: 750, gold: 450, items: rollRandomLoot(["consumable", "material"], 1, "legendary"), flee: 1, weakCw: ["LEY_NEXUS_TAP"] },
        choices: [
          { t: "Enter the Crown Spire where the immortal Worm King sits astride the world's ley lines!", to: 3 }
        ]
      },
      3: {
        zone: "Crown Spire • Throne of the Ley Nexus",
        title: "The Immortal Worm King",
        text: "Crowned in writhing arcane fire and towering amid swirling ley-storms, the legendary Worm King speaks with the voice of grinding continents: 'Empires turn to dust—only the Worm endures!'",
        enemy: { name: "The Worm King, Sovereign of Entropy", desc: "Mythic max-level overlord commanding the ruined City of Wonders.", hp: 185, ac: 21, atk: 17, dmg: 22, undead: true, xp: 1000, gold: 650, items: ["bq_worm_king_nexus_crown"], weakCw: ["LEY_NEXUS_TAP"] },
        choices: [
          { t: "Shatter the Worm King's staff and restore the ley-line nexus to pure light!", to: 4 }
        ]
      },
      4: {
        zone: "City of Wonders • Reborn Gardens",
        title: "A Legend Fulfilled",
        text: "As the Worm King dissolves into golden motes, pure springwater erupts from the dry fountains for the first time in a thousand years—and blossoms burst across the flint hills!",
        onEnter: { healHp: 30, msg: "Pure ley-line radiance restores your full heroic vitality (+30 HP)!" },
        choices: [
          { t: "Descend from the City of Wonders as a living legend.", to: 5 }
        ]
      },
      5: {
        zone: "Flint Hills Summit",
        title: "The Realm Saved",
        text: "Bards across every kingdom will sing of the day the Worm King fell.",
        choices: [
          { t: "Complete the ultimate adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Vanquisher of the Worm King",
        text: "You conquered the City of Wonders and slew the immortal Worm King!",
        ending: { type: "true", title: "Sovereign Slayer of the Worm King", xp: 1200, gold: 1000, trophy: "Crown Shard of the Worm King" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. THE TOMB OF MERCY (10 PAGES • LV 8)
  // ==========================================================
  bk_b15_tomb_of_mercy: {
    id: "bk_b15_tomb_of_mercy",
    title: "The Tomb of Mercy",
    subtitle: "Crater of Mother Mercy & The Ark Colossus",
    difficulty: "Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Weeping Augur of Mercy (Rusty Flagon Tavern)",
    summary: "Brave acid rain at the Crater of Mother Mercy, gather Sacred Auguries past the cold-iron gearworks and mummified Angel of Pestilence, free the chained Sacred Vessels, and halt the corrupted Ark Colossus before fiendish blight consumes the world!",
    totalPages: 10,
    pages: {
      1: {
        zone: "Crater of Mother Mercy • Acid Rain",
        title: "Tears of the Colossal Angel",
        safeRetreat: true,
        text: "Roiling storm clouds weep hissing acid rain across a colossal stone angel statue surrounded by bleached titan ribs! Fiendish servants of the Hells are corrupting the Tomb of Mercy to turn the final Ark Colossus into an engine of world-ending pestilence!",
        choices: [
          { t: "Plant the sacred skull-seed in the four-armed angel's dirt mote to receive the Sacred Augury!", badge: "Spirit / Arcana DC 15", check: { stat: "spirit", skill: "Arcana", dc: 15, pass: 2, fail: 2, passMsg: "The mossy skull flowers in silver light and whispers the true Gate, exposing the plague-angel's weakness (+55 XP)!", failMsg: "Acid rain hisses across the altar as a swarm of apocalyptic locusts erupts!" }, onPass: { cw: "SACRED_AUGURY", xp: 55 } },
          { t: "Shelter beneath the bleached titan ribs to search an abandoned pilgrim reliquary.", badge: "Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 7, fail: 7, passMsg: "You spot a silver-bound prayer censer and intact rain-balm tucked inside the bone arch!", failMsg: "Hissing mist blurs your view, yet you still reach the dry hollow beneath the titan ribs." } },
          { t: "Descend beneath the Devil-Mouth bridge to inspect the churning cold-iron gearworks!", badge: "Detect Traps DC 14", check: { stat: "spirit", skill: "Detect Traps", dc: 14, pass: 8, fail: 8, passMsg: "You locate the main drive-cog pumping infernal plague-smoke into the chapel above!", failMsg: "Scalding steam vents across the iron catwalk as you climb into the gear-chamber." } }
        ]
      },
      2: {
        zone: "Devil-Mouth Chapel • Churning Gears",
        title: "Angel of Pestilence",
        text: "Four monstrous cold-iron gears grind in the walls as an exalted Mummified Angel of Pestilence raises her plague-scarab brand and breathes a roaring cloud of locusts across the nave!",
        enemy: { name: "Mummified Angel of Pestilence", desc: "Fallen, plague-branded celestial guarding the devil-mouth bridge.", hp: 66, ac: 16, atk: 8, dmg: 10, undead: true, xp: 265, gold: 155, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["SACRED_AUGURY", "GEARS_JAMMED", "ACID_WARD"] },
        choices: [
          { t: "Advance past the fallen celestial into the echoing Hall of Stolen Vessels.", to: 9 }
        ]
      },
      3: {
        zone: "Sun-Disk Pavilion • The Blight Core",
        title: "The Horned Harbinger & Ark Colossus",
        text: "Two straining columns of locusts part! Out steps a horned harbinger jangling with pestilent totems beside the towering, brimstone-framed Twisted Ark Colossus, wailing skulls glowing fiercely inside its iron chest!",
        enemy: { name: "Twisted Ark Colossus & Harbinger", desc: "Brimstone-corrupted colossus carrying humanity's stolen Sacred Vessels.", hp: 84, ac: 16, atk: 9, dmg: 11, xp: 360, gold: 230, items: ["bq_mercy_iron_nimbus"], weakCw: ["SACRED_AUGURY", "VESSEL_FREED", "SOULS_SOOTHED"] },
        choices: [
          { t: "Step toward the cracked brimstone core to purify the recovered Sacred Vessels!", to: 4 }
        ]
      },
      4: {
        zone: "Sun-Disk Pavilion • Fallen Colossus",
        title: "Quenching the Blight",
        text: "The Twisted Ark Colossus crashes across the carved sun-disk, its infernal furnace fracturing into dying cinders. Three radiant silver Sacred Vessels roll free across the flagstones, still hissed at by curling tendrils of hellish smoke.",
        choices: [
          { t: "Invoke Mother Mercy's silver benediction to cleanse the final blight-embers cleanly!", badge: "Arcana / Spirit DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 5, fail: 5, passMsg: "Pure golden radiance sweeps the pavilion—restoring your reserves and revealing 60 GP in blessed silver (+8 MP, +60 GP, +50 XP)!", failMsg: "The blight hisses defiantly before collapsing into harmless ash." }, onPass: { healMp: 8, gold: 60, xp: 50 } },
          { t: "Pour clean rainwater from the angel's stone basin over the Sacred Vessels to seal their blessing.", to: 5 }
        ]
      },
      5: {
        zone: "Crater Rim • Clearing Skies",
        title: "Mercy Redeemed",
        text: "Overhead, the dark acid clouds part into pure, cool silver rain! The colossal weeping angel statue gleams pale ivory once more as the Augur of Mercy descends the crater rim to lay her blessing upon your brow.",
        onEnter: { healHp: 16, msg: "Pure blessed rain cleanses every wound (+16 HP)!" },
        choices: [
          { t: "Depart the cleansed Crater of Mother Mercy.", to: 6 }
        ]
      },
      6: {
        zone: "Highland Road",
        title: "Humanity Spared",
        text: "Walking back along the rain-washed highland ridge toward Oakhaven, you glance back to see fresh green shoots already uncurling across the crater's blackened rim—the Hells' plague-scheme is broken for an age.",
        choices: [
          { t: "Return to Oakhaven and complete the adventure!", to: 10 }
        ]
      },
      7: {
        zone: "Titan-Rib Reliquary",
        title: "The Fallen Augur's Shelter",
        text: "Beneath a soaring arch of ancient titan bone, a fallen Augur of Mercy left behind a sealed alabaster phial of silver rain-balm and a brass offertory box half-buried in wet ash.",
        choices: [
          { t: "Apply the silver rain-balm to neutralize the crater's acid mist and soothe your burns!", badge: "Herbalism DC 14", check: { stat: "spirit", skill: "Herbalism", dc: 14, pass: 2, fail: 2, passMsg: "The cool silver salve wards off both acid and pestilence (+12 HP, +45 XP)!", failMsg: "Most of the balm has dried, though you still steel yourself for the chapel ahead." }, onPass: { cw: "ACID_WARD", healHp: 12, xp: 45 } },
          { t: "Unlock the fallen augur's brass offertory box.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 2, fail: 2, passMsg: "Inside gleams 75 GP in consecrated temple silver (+75 GP, +40 XP)!", failMsg: "Acid-pitted tumblers jam tight as distant locusts drone from the chapel." }, onPass: { gold: 75, xp: 40 } },
          { t: "Cross the iron-geared bridge into the Devil-Mouth Chapel.", to: 2 }
        ]
      },
      8: {
        zone: "Cold-Iron Gearworks",
        title: "The Infernal Drive-Shaft",
        text: "Below the Devil-Mouth bridge, four colossal cold-iron cogs churn through grease and brimstone, pumping foul yellow plague-smoke straight up into the chapel floor.",
        choices: [
          { t: "Heave a fallen marble column straight into the main iron drive-cog!", badge: "Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 2, fail: 2, failDmg: 7, passMsg: "With a deafening shriek of sheared iron, the plague-vents halt—weakening the fallen angel above (+55 XP)!", failMsg: "Flying iron splinters nick your arm (-7 HP) before the gears shudder onward." }, onPass: { cw: "GEARS_JAMMED", xp: 55 } },
          { t: "Invert the brimstone vent-sigil to flush the chapel with clean celestial air!", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 2, fail: 2, failDmg: 6, passMsg: "Silver wind blasts upward through the grates, choking the plague-smoke (+8 MP, +50 XP)!", failMsg: "Brimstone backwash singes your fingers (-6 HP) as you climb into the chapel." }, onPass: { cw: "GEARS_JAMMED", healMp: 8, xp: 50 } },
          { t: "Climb the iron ladder up into the Devil-Mouth Chapel.", to: 2 }
        ]
      },
      9: {
        zone: "Hall of Stolen Vessels",
        title: "Chained Relics of Mercy",
        text: "Beyond the Devil-Mouth arches, three luminous silver Sacred Vessels hang chained above a pit of sizzling brimstone—feeding stolen celestial strength directly into the lumbering Ark Colossus waiting in the Sun-Disk Pavilion!",
        choices: [
          { t: "Creep along the narrow cornice and unhook the central Sacred Vessel's iron chain!", badge: "Stealth / Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 3, fail: 3, passMsg: "The silver vessel drops safely into your arms—draining the Colossus's stolen power (+12 HP, +55 XP)!", failMsg: "The chain rattles loud as a bell, bringing the Horned Harbinger striding into view!" }, onPass: { cw: "VESSEL_FREED", healHp: 12, xp: 55 } },
          { t: "Recite Mother Mercy's litany aloud to calm the wailing spirits bound inside the vessels!", badge: "Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 3, fail: 3, passMsg: "The wailing turns to a serene chorus—weakening the Harbinger's grip on the Colossus (+8 MP, +50 XP)!", failMsg: "Distant locust-buzz drowns out your chant as the pavilion doors groan open!" }, onPass: { cw: "SOULS_SOOTHED", healMp: 8, xp: 50 } },
          { t: "Stride straight into the Sun-Disk Pavilion to confront the Ark Colossus!", to: 3 }
        ]
      },
      10: {
        zone: "Epilogue",
        title: "Redeemer of the Tomb of Mercy",
        text: "You shattered the fiendish blight, freed the Sacred Vessels of the Ark Colossus, and restored clean skies over Mother Mercy's sanctuary!",
        ending: { type: "true", title: "Champion of Mother Mercy", xp: 400, gold: 350, trophy: "Sacred Vessel Augury Seal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. TOMB OF TIBERESH (6 PAGES • LV 2)
  // ==========================================================
  bk_b15_tomb_tiberesh: {
    id: "bk_b15_tomb_tiberesh",
    title: "Tomb of Tiberesh",
    subtitle: "Sunken Anu-Asir & The Fish-Headed God-King",
    difficulty: "Medium",
    recommendedLevel: 2,
    autoDiscover: false,
    discoverySource: "Golden Falcon Antiquities Agent (Rusty Flagon Tavern)",
    summary: "Sign on with Golden Falcon Antiquities outside the newly unearthed desert city of Anu-Asir, brave the rolling juggernaut and Scarlet Foyer, and face the cursed false god-king Tiberesh!",
    totalPages: 6,
    pages: {
      1: {
        zone: "Anu-Asir • Alabaster Staircase",
        title: "City Beneath the Sand",
        safeRetreat: true,
        text: "Outside Per-Bastet, shifting sands have revealed the mythical submerged city of Anu-Asir—once ruled by the blasphemous sorcerer Tiberesh, depicted in hieroglyphs as a fish-headed god! Golden Falcon Antiquities hires you to descend the sand-choked alabaster stairs and recover Tiberesh's gem-studded rod!",
        choices: [
          { t: "Spot the pressure-plates along the narrow sand-drifted hallway to jam the rolling stone juggernaut trap!", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 2, fail: 2, passMsg: "You wedge the eastern niche, stopping the rolling juggernaut cold!", failMsg: "Stone rumbles behind you as tomb-scorpions and guardians burst from the drifts!" }, onPass: { cw: "JUGGERNAUT_JAMMED" } },
          { t: "Crawl boldly through the sand-choked Hallowed Halls toward the Scarlet Foyer!", to: 2 }
        ]
      },
      2: {
        zone: "Hallowed Halls • The Scarlet Foyer",
        title: "Guardians of Anubis's Columns",
        text: "Beneath two grand alabaster columns of Anubis with cupped hands, giant desert scorpions and sand-preserved tomb guards scuttle across the scarlet flagstones!",
        enemy: { name: "Tomb Guardians & Giant Scorpions", desc: "Venomous desert beasts and ancient sentinels of Anu-Asir.", hp: 26, ac: 12, atk: 5, dmg: 5, xp: 75, gold: 45, items: rollRandomLoot(["consumable", "material"], 1, "common"), flee: 1, weakCw: ["JUGGERNAUT_JAMMED"] },
        choices: [
          { t: "Push open the massive golden doors into the Funerary Sanctum of Tiberesh!", to: 3 }
        ]
      },
      3: {
        zone: "Funerary Complex • Sanctum of Tiberesh",
        title: "Tiberesh, False God-King",
        text: "Wearing an eerie finned angler-fish headdress and wielding a gem-studded hook-rod, the undead false prophet Tiberesh rises from his sunken sarcophagus!",
        enemy: { name: "Tiberesh, False God-King", desc: "Cursed sorcerer-king wearing an angler-fish crown and wielding a hooked rod.", hp: 32, ac: 13, atk: 5, dmg: 6, undead: true, xp: 95, gold: 65, items: ["bq_tiberesh_hooked_rod"], weakCw: ["JUGGERNAUT_JAMMED"] },
        choices: [
          { t: "Claim Tiberesh's relics and return to the Golden Falcon Antiquities camp!", to: 4 }
        ]
      },
      4: {
        zone: "Anu-Asir • Golden Falcon Camp",
        title: "Antiquities Paid in Full",
        text: "Impressed that you returned alive from the cursed funerary complex, the expedition leaders honor their contract in gleaming desert gold.",
        onEnter: { healHp: 8, msg: "Cool dates and spring water restore your strength (+8 HP)!" },
        choices: [
          { t: "Pocket your pay and leave the sand-buried ruins.", to: 5 }
        ]
      },
      5: {
        zone: "Road to Per-Bastet",
        title: "The False God Sleeps",
        text: "The river spirits' ancient curse over Anu-Asir settles into quiet peace.",
        choices: [
          { t: "Complete the adventure!", to: 6 }
        ]
      },
      6: {
        zone: "Epilogue",
        title: "Delver of Anu-Asir",
        text: "You conquered the Tomb of Tiberesh and ended the false god-king's reign!",
        ending: { type: "true", title: "Raider of Anu-Asir", xp: 130, gold: 120, trophy: "Tiberesh's Jeweled Scarab" },
        choices: []
      }
    }
  }
});
