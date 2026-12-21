/* ============================================================
   BOOK QUESTS — BATCH 005 (13 Quests • 4-Act Campaign + 9 Lairs)
   Sources:
   - Courts of the Shadow Fey (Acts I–IV — Complete 4-Part Series)
   - Creature Codex Lairs (All 9 Lairs incl. 2-Part A Rat Among Us — Complete)
   ============================================================ */
window.OAKHAVEN.registerQuests({
  // ==========================================================
  // 1. COURTS OF THE SHADOW FEY I: A CHILL IN THE AIR (8 PAGES • LV 7)
  // Part 1 of 4
  // ==========================================================
  bk_b5_shadow_fey_1: {
    id: "bk_b5_shadow_fey_1",
    title: "Courts of the Shadow Fey I: A Chill in the Air",
    subtitle: "Courts of the Shadow Fey (Part 1 of 4) • Zobeck & The Niflheim Road",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Free City Council of Zobeck (Oakhaven Guildhall)",
    summary: "When the Winter Court declares House Stross's ancient pact void and claims the Free City of Zobeck, track the Shadow Fey's hidden ambassador, defeat Thuvis Cloudshadow on the Niflheim Road, and shatter the Moebius shadowstone to reach the Shadow Realm.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Free City of Zobeck",
        title: "The Assassination",
        safeRetreat: true,
        text: "An unnatural frost blankets Zobeck as a Shadow Fey envoy declares the merchant council illegitimate: 'With House Stross gone, the city reverts to the Moonlit King and Queen of Night and Magic!' Moments later, black-clad fey assassins strike the council hall!",
        enemy: { name: "Shadow Fey Envoy's Assassins", desc: "Aristocratic elven killers delivering the Winter Court's ultimatum.", hp: 58, ac: 15, atk: 8, dmg: 9, abilities: ["cleave", "poison_spit"], resist: ["cold", "necrotic"], vuln: ["radiant", "fire"], xp: 170, gold: 80, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Track the Hidden Ambassador's trail through the chill city streets.", to: 2 }
        ]
      },
      2: {
        zone: "Clockwork Quarter",
        title: "Seeking the Hidden Ambassador",
        text: "Whispering informants point toward an abandoned cellar where the Shadow Fey maintain a concealed Shadow Road gateway—guarded by baying umbral hounds!",
        choices: [
          { t: "Decode the chalk shadow-sigils on the cellar archway.", badge: "Arcana / Perception DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 3, fail: 3, passMsg: "You learn the Shadow Road ritual phrase and spot the ambush ahead!", failMsg: "Frosty shadows coil around the stones without yielding their secret." }, onPass: { cw: "SHADOW_ROAD_RITE" } },
          { t: "Force open the frost-rimmed door and face the Dogs at the Door.", to: 3 }
        ]
      },
      3: {
        zone: "The Niflheim Shadow Road",
        title: "Thuvis Cloudshadow & The Darkstone Sculptor",
        text: "Stepping through the planar veil onto the twisting Niflheim Shadow Road, you find the way sealed in a topological loop by Thuvis Cloudshadow, a Darkstone Sculptor, and brutal Shadowrock Renders!",
        enemy: { name: "Thuvis Cloudshadow & Darkstone Sculptor", desc: "Shadow fey ambusher and stone-shaping planar guardian.", isBoss: true, hp: 74, ac: 16, atk: 9, dmg: 11, abilities: ["shield_wall", "seismic_slam", "soul_drain"], resist: ["cold", "necrotic"], vuln: ["radiant", "lightning"], xp: 255, gold: 165, items: ["bq_sarastra_cameo"], weakCw: ["SHADOW_ROAD_RITE"] },
        choices: [
          { t: "Smash the twisted Moebius shadowstone to break the road's prison!", to: 4 }
        ]
      },
      4: {
        zone: "The Niflheim Road",
        title: "Path to the Shadow Courts",
        text: "The Moebius stone shatters in violet sparks, uncoiling the endless road straight toward the glittering spires of the Shadow Courts! In your hand gleams a priceless mithral-and-onyx cameo of Queen Sarastra.",
        choices: [
          { t: "Step through the silver mist into the Invisible Courts.", to: 5 }
        ]
      },
      5: {
        zone: "Border of Shadow",
        title: "A Fey Welcome",
        text: "Lantern-lit pavilions drift above a dark sea of pines. Here, Status is sharper than any blade—you must win prestige among the nobles to save Zobeck.",
        choices: [
          { t: "Prepare for Act II: The Invisible Courts!", to: 6 }
        ]
      },
      6: {
        zone: "Court Outskirts",
        title: "Council's Hope",
        text: "You tuck Zobeck's diplomatic charter safely inside your coat.",
        choices: [
          { t: "Rest briefly at the edge of the Shadow Road.", to: 7, onChoose: { healHp: 12, msg: "Caught your breath at the planar threshold (+12 HP)." } }
        ]
      },
      7: {
        zone: "Threshold of Night",
        title: "Act I Complete",
        text: "The Invisible Courts await your arrival.",
        choices: [
          { t: "Complete Act I and unlock Act II!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Into the Shadow Realm",
        text: "You have broken the blockade on the Niflheim Road! <strong>Courts of the Shadow Fey II: The Invisible Courts</strong> is now unlocked!",
        ending: { type: "true", title: "Envoy of Zobeck (Act I)", xp: 285, gold: 260, trophy: "Moebius Shadowstone Shard" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 2. COURTS OF THE SHADOW FEY II: THE INVISIBLE COURTS (8 PAGES • LV 8)
  // Part 2 of 4 (Prerequisite: bk_b5_shadow_fey_1)
  // ==========================================================
  bk_b5_shadow_fey_2: {
    id: "bk_b5_shadow_fey_2",
    reqQuest: "bk_b5_shadow_fey_1",
    title: "Courts of the Shadow Fey II: The Invisible Courts",
    subtitle: "Courts of the Shadow Fey (Part 2 of 4) • Status, Duels & Lords of Light",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Unlocks after Courts of the Shadow Fey I",
    summary: "Climb the treacherous social ladder of the Shadow Courts, resist a succubus's courtly seduction, best arrogant Baron Suvid in a formal duel, and earn the Lords of Light's glowing Lantern Dragonette.",
    totalPages: 8,
    pages: {
      1: {
        zone: "Pavilion of Whispers",
        title: "Elitism as Weaponry",
        safeRetreat: true,
        text: "Masked fey courtiers sneer at mortal envoys until you present Queen Sarastra's mithral cameo! Instantly, whispers ripple through the ballroom—and a velvet-clad courtesan invites you to a private balcony while Baron Suvid glares jealously.",
        choices: [
          { t: "See through the courtesan's demonic glamour before drinking her wine!", badge: "Spirit / Perception DC 14", check: { stat: "spirit", skill: "Perception", dc: 14, pass: 2, fail: 2, failDmg: 8, passMsg: "A succubus spy! Exposing her publicly sends your Court Status soaring!", failMsg: "Her draining kiss saps your vigor (-8 HP) before you shove her back!" }, onPass: { cw: "SUCCUBUS_EXPOSED" } },
          { t: "Decline the wine politely and seek audience with the Lords of Light.", to: 2 }
        ]
      },
      2: {
        zone: "Bridge of Moons",
        title: "Baron Suvid's Duel",
        text: "Outraged by a mortal rising in Status, arrogant Baron Suvid slaps his silver glove across the marble balustrade! 'Defend your insolence at blade's point, creature of clay!'",
        enemy: { name: "Baron Suvid of the Shadow Court", desc: "Haughty shadow fey duelist defending aristocratic pride.", hp: 74, ac: 16, atk: 9, dmg: 10, abilities: ["cleave", "shield_wall"], resist: ["cold", "necrotic"], vuln: ["radiant", "fire"], xp: 240, gold: 135, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["SUCCUBUS_EXPOSED"] },
        choices: [
          { t: "Accept the courtiers' stunned applause and climb the Tower of the Lords of Light!", to: 3 }
        ]
      },
      3: {
        zone: "Tower of the Lords of Light",
        title: "Trial of True Sight",
        text: "Within the luminous spire, the enigmatic Lords of Light test whether a mortal can bear unblinking truth amid courtly illusion—and summon a shimmering Astral Sentinel to weigh your resolve!",
        enemy: { name: "Lords of Light Trial-Keeper", desc: "Radiant fey construct testing applicants for high Status.", isBoss: true, hp: 78, ac: 16, atk: 10, dmg: 11, abilities: ["nova", "shield_wall", "seismic_slam"], resist: ["radiant", "force"], vuln: ["necrotic", "lightning"], xp: 270, gold: 160, items: ["bq_lantern_dragonette"] },
        choices: [
          { t: "Receive the glowing halo of dim light and your Lantern Dragonette!", to: 4 }
        ]
      },
      4: {
        zone: "Grand Pavilion",
        title: "Honored Among the Fey",
        text: "A miniature glowing Lantern Dragonette perches proudly on your shoulder as courtiers part before you. A sealed black-wax invitation arrives: Her Majesty Queen Sarastra requests a worthy gift—the mythic Firebird!",
        onEnter: { healHp: 16, msg: "Your Status soars (+16 HP) and the Queen's invitation arrives!" },
        choices: [
          { t: "Prepare for Act III: The Honored Guests!", to: 5 }
        ]
      },
      5: {
        zone: "Shadow Gardens",
        title: "Whispers of the Black Prince",
        text: "From the dark hedges, the envious Black Prince warns you not to upstage him before his mother the Queen.",
        choices: [
          { t: "Hold your head high as an Honored Guest.", to: 6 }
        ]
      },
      6: {
        zone: "Guest Pavilion",
        title: "Akyishigal's Shadow",
        text: "Even the servants of Akyishigal, Demon Lord of Roaches, now watch your every step.",
        choices: [
          { t: "Complete Act II and unlock Act III!", to: 7 }
        ]
      },
      7: {
        zone: "Court Promenade",
        title: "Act II Complete",
        text: "The royal hunt for the Firebird awaits.",
        choices: [
          { t: "Advance to Act III!", to: 8 }
        ]
      },
      8: {
        zone: "Epilogue",
        title: "Rising Star of the Shadow Courts",
        text: "You have mastered the deadly etiquette of the Invisible Courts! <strong>Courts of the Shadow Fey III: The Honored Guests</strong> is now unlocked!",
        ending: { type: "true", title: "Favored of the Lords of Light (Act II)", xp: 320, gold: 300, trophy: "Baron Suvid's Silver Glove" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 3. COURTS OF THE SHADOW FEY III: THE HONORED GUESTS (11 PAGES • LV 9)
  // Part 3 of 4 (Prerequisite: bk_b5_shadow_fey_2)
  // ==========================================================
  bk_b5_shadow_fey_3: {
    id: "bk_b5_shadow_fey_3",
    reqQuest: "bk_b5_shadow_fey_2",
    title: "Courts of the Shadow Fey III: The Honored Guests",
    subtitle: "Courts of the Shadow Fey (Part 3 of 4) • The Firebird & The Black Prince",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Unlocks after Courts of the Shadow Fey II",
    summary: "Venture into the twilight woods to claim a gleaming plume of the mythic Firebird for Queen Sarastra, outwit the jealous Black Prince's raven assassins on the Bridge of Night, defy Akyishigal's emissaries at the Well of Night, and win royal passage to the Spiral Maze!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Twilight Hunting Grounds",
        title: "Trail of Golden Embers",
        safeRetreat: true,
        text: "Glowing embers drift like slow snow through the black pines of the Shadow Realm where the mythic Firebird nests. Winning its favor will secure an immediate royal audience with Queen Sarastra—yet dark raven-shapes already wheel overhead, carrying word to the jealous Black Prince.",
        choices: [
          { t: "Approach the golden nest peacefully with soft music and your Lantern Dragonette's glow.", badge: "Spirit / Survival DC 14", check: { stat: "spirit", skill: "Survival", dc: 14, pass: 2, fail: 2, failDmg: 6, passMsg: "Enchanted by your Lantern Dragonette, the Firebird bows its blazing crest and gifts a radiant plume willingly!", failMsg: "Startled sparks singe your cloak (-6 HP) as the Firebird wheels into the upper boughs!" }, onPass: { cw: "FIREBIRD_BLESSED", xp: 40 } },
          { t: "Shadow the circling raven-scouts through the silver-birch canopy to uncover their trap.", badge: "Stealth / Perception DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 3, fail: 2, passMsg: "You slip beneath the roosting ravens and overhear the Black Prince's ambush plans!", failMsg: "A dry twig snaps underfoot, scattering the ravens toward the Bridge of Night!" }, onPass: { cw: "PRINCE_AMBUSH_KNOWN", xp: 35 } },
          { t: "Push swiftly through the thorny shadow-brambles straight to the Ember Glade.", to: 2 }
        ]
      },
      2: {
        zone: "The Ember Glade",
        title: "The Firebird's Gift",
        text: "In a clearing carpeted with warm silver ash stands a weeping willow lit from within by a single golden plume. The mythic Firebird watches you with eyes like molten amber, weighing whether you came as a hunter or an honored guest.",
        choices: [
          { t: "Accept the Firebird's warm blessing and scout the watch-arch above the Bridge of Night.", badge: "Requires Firebird Blessing", reqCw: "FIREBIRD_BLESSED", to: 3, effect: { healHp: 10, xp: 30, msg: "The Firebird's golden warmth knits your wounds (+10 HP, +30 XP)!" } },
          { t: "Resonate with the glade's embers using Firebolt to coax a gleaming plume from the boughs!", badge: "Spell: Firebolt", reqSpell: "Firebolt", to: 4, effect: { cw: "FIREBIRD_BLESSED", xp: 35, msg: "Your spark dances harmlessly with the Firebird's tail—it drops a radiant plume cleanly into your hand (+35 XP)!" } },
          { t: "Retrieve a fallen radiant plume cleanly before the embers cool.", badge: "Agility / Herbalism DC 14", check: { stat: "agility", skill: "Herbalism", dc: 14, pass: 4, fail: 4, failDmg: 5, passMsg: "You wrap the incandescent plume in dew-moss without a single burn!", failMsg: "The ember-quill scorches your palm (-5 HP) before you tuck it safely away!" }, onPass: { cw: "FIREBIRD_BLESSED", xp: 25 } }
        ]
      },
      3: {
        zone: "Raven's Roost",
        title: "The Black Prince's Snare",
        text: "Perched beneath the obsidian watch-arch overlooking the Bridge of Night, black-feathered assassins are stringing razor-thin silver alarm cords along the balustrade. Below them paces the Black Prince himself, his hand resting on a frost-dark rapier.",
        choices: [
          { t: "Sever the assassins' silver alarm cords and loosen their grappling hooks before descending.", badge: "Detect Traps / Lockpicking DC 14", check: { stat: "agility", skill: "Detect Traps", dc: 14, pass: 4, fail: 4, passMsg: "Their ambush-rigging collapses into the chasm—and you pocket 45 GP in courtly silver pins!", failMsg: "A silver wire twangs in the dark, alerting the ravens below!" }, onPass: { cw: "BRIDGE_SABOTAGED", gold: 45, xp: 35 } },
          { t: "Descend to the Bridge of Night forewarned and ready for the Black Prince's strike!", to: 4, effect: { cw: "PRINCE_AMBUSH_KNOWN" } }
        ]
      },
      4: {
        zone: "The Bridge of Night",
        title: "The Black Prince's Rage",
        text: "Midway across the star-spanned Bridge of Night, a double company of black-feathered Raven Assassins drops from the mist—led personally by the furious Black Prince! 'That gift for my mother was MINE!' he snarls, leveling his dusk-forged blade!",
        enemy: {
          name: "The Black Prince & Raven Assassins",
          desc: "Treacherous royal shadow-prince and his winged killers.",
          hp: 90, ac: 17, atk: 11, dmg: 12, xp: 315, gold: 210,
          isBoss: true,
          abilities: ["cleave", "shield_wall", "summon_minion", "soul_drain"],
          resist: ["necrotic", "cold"],
          vuln: ["radiant"],
          items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"),
          weakCw: ["FIREBIRD_BLESSED", "PRINCE_AMBUSH_KNOWN", "BRIDGE_SABOTAGED"]
        },
        choices: [
          { t: "Stride past the humbled prince straight into Queen Sarastra's Throne Hall!", to: 5 }
        ]
      },
      5: {
        zone: "Throne of Night and Magic",
        title: "Audience With Queen Sarastra",
        text: "Seated beneath a canopy of living stars, Her Majesty Sarastra smiles coldly as you present the glowing Firebird plume. 'Bold mortals,' she purrs, letting golden sparks dance along her fingertips. 'If you wish Zobeck's charter honored, seek my estranged husband—the Moonlit King—within the Spiral Maze!'",
        onEnter: { healHp: 18, restoreMp: 8, msg: "Queen Sarastra grants royal passage to the Spiral Maze (+18 HP, +8 MP)!" },
        choices: [
          { t: "Invoke ancient shadow-court etiquette to request a sealed royal writ of safe conduct.", badge: "Persuasion / Arcana DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 6, fail: 6, passMsg: "Amused by your poise, the Queen presses her silver signet into a wax writ and tosses you a courtly purse (+65 GP, +40 XP)!", failMsg: "Sarastra merely laughs softly and waves you toward the western terrace." }, onPass: { cw: "ROYAL_WRIT", gold: 65, xp: 40 } },
          { t: "Bow deeply, accept the Queen's pass, and depart for the Well of Night.", to: 6 }
        ]
      },
      6: {
        zone: "Well of Night",
        title: "Akyishigal's Whisper",
        text: "Along the shadowed colonnade beside the Well of Night, chittering roach-demons crawl from a cracked grate and hiss a tempting bargain from their master Akyishigal: bring him the Moonlit King's Orb of Rule instead of the Queen, and he will shower you in abyssal gold.",
        choices: [
          { t: "Flash Queen Sarastra's sealed royal writ to banish the fiends back into the well!", badge: "Requires Royal Writ", reqCw: "ROYAL_WRIT", to: 8, effect: { cw: "REFUSED_ROACH_LORD", xp: 45, msg: "The Queen's silver seal flares like cold starlight—the roach-demons shriek and scatter (+45 XP)!" } },
          { t: "Refuse the demon lord's corruption and purge his chittering emissaries from the well!", to: 7 },
          { t: "Keep your counsel quiet and march swiftly past the well toward the Spiral Maze.", to: 8 }
        ]
      },
      7: {
        zone: "Rim of the Well",
        title: "Emissaries of the Roach Lord",
        text: "Hissing with wounded pride, armored carapaces erupt from the Well of Night as Akyishigal's emissaries lunge to silence you before you reach the Spiral Maze!",
        enemy: {
          name: "Akyishigal's Chittering Emissaries",
          desc: "Carapace-armored roach-fiends serving the subterranean demon lord of decay.",
          hp: 68, ac: 16, atk: 9, dmg: 11, xp: 210, gold: 130,
          abilities: ["poison_spit", "cleave"],
          resist: ["poison", "necrotic"],
          vuln: ["fire", "radiant"],
          items: rollRandomLoot(["consumable", "material"], 1, "very_rare"),
          flee: 8
        },
        choices: [
          { t: "Wipe dark ichor from your blade and continue to the Pavilion of Silver Mirrors.", to: 8, effect: { cw: "REFUSED_ROACH_LORD" } }
        ]
      },
      8: {
        zone: "Pavilion of Silver Mirrors",
        title: "The Starlight Herald",
        text: "Before the frost-rimmed outer arch of the Spiral Maze waits the blind Starlight Herald, draped in tarnished constellations. 'Few mortals walk out of the Queen's hall with her favor,' he murmurs. 'Fewer still understand what truly waits atop the Moonlit King's tower.'",
        choices: [
          { t: "Press the Herald for wisdom on the Maze's guardians and the Winter Court's secret.", badge: "Persuasion / Perception DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 9, fail: 9, passMsg: "He whispers of an ancient Eye Golem patrolling the inner ring and a hidden root-vault beneath the frost-hedges (+40 XP)!", failMsg: "The Herald offers only a cryptic riddle before stepping aside." }, onPass: { cw: "MAZE_SECRET", xp: 40 } },
          { t: "Accept a cup of star-chilled silver cordial to steady your nerves before the final act.", to: 9, effect: { healHp: 12, restoreMp: 4, msg: "Starlight cordial restores +12 HP and +4 MP!" } }
        ]
      },
      9: {
        zone: "Gates of the Spiral Maze",
        title: "The King's Exile",
        text: "Towering black hedges frosted with rime twist upward around a lonely moonlit spire. Silver ward-chimes hang motionless above the iron gate, waiting for Queen Sarastra's pass.",
        choices: [
          { t: "Study the silver ward-chimes to attune your senses to the Maze's illusions.", badge: "Arcana / Perception DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 10, fail: 10, passMsg: "You memorize the chime's harmonic key—no mirror-glamour will easily fool you inside (+35 XP)!", failMsg: "The chimes ring softly as the iron gate swings inward." }, onPass: { xp: 35 } },
          { t: "Present Queen Sarastra's pass and step across the frost-rimmed threshold.", to: 10 }
        ]
      },
      10: {
        zone: "Threshold of the Winter Court",
        title: "The Lantern's Promise",
        text: "Your Lantern Dragonette flares bright gold against the dark briars ahead, casting long dancing shadows down the labyrinth's first corridor. High above the frost-crowned hedges, a single pale light burns inside the Moonlit King's tower.",
        choices: [
          { t: "Complete Act III and claim your royal honors!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Honored Guest of the Queen",
        text: "You outshone the Black Prince on the Bridge of Night, resisted Akyishigal's whispers, and won Queen Sarastra's royal pass! Courts of the Shadow Fey IV: Royal Audiences and Treachery is now unlocked!",
        ending: { type: "true", title: "Champion of the Bridge of Night (Act III)", xp: 360, gold: 340, trophy: "Radiant Firebird Plume" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 4. COURTS OF THE SHADOW FEY IV: ROYAL AUDIENCES AND TREACHERY (11 PAGES • LV 10)
  // Part 4 of 4 (Prerequisite: bk_b5_shadow_fey_3)
  // ==========================================================
  bk_b5_shadow_fey_4: {
    id: "bk_b5_shadow_fey_4",
    reqQuest: "bk_b5_shadow_fey_3",
    title: "Courts of the Shadow Fey IV: Royal Audiences and Treachery",
    subtitle: "Courts of the Shadow Fey (Part 4 of 4) • The Spiral Maze & Moonlit King",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Unlocks after Courts of the Shadow Fey III",
    summary: "Brave the black-thorn Spiral Maze, uncover the infernal pact behind the Winter Court's treachery, destroy the ancient Eye Golem, confront the mad Moonlit King atop his tower, seize the Orb of Rule, and secure Zobeck's freedom from Queen Sarastra!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Threshold of the Spiral Maze",
        title: "Briars of the Winter Court",
        safeRetreat: true,
        text: "Beyond Queen Sarastra's crystal pavilion yawns the frost-rimmed Spiral Maze guarding the exiled Moonlit King's tower. Whispering silver mirrors gleam between black-thorn hedges, and your Lantern Dragonette hovers nervously beside your shoulder as distant howling echoes from the dark spire ahead.",
        choices: [
          { t: "Study the whispering mirrors along the outer ring to read the maze's true turnings.", badge: "Perception DC 15", check: { stat: "spirit", skill: "Perception", dc: 15, pass: 2, fail: 2, passMsg: "The mirrors betray the blind angles of the sentinel ahead—granting you a clear flank (+60 XP)!", failMsg: "Mocking reflections laugh as the black-thorn corridor closes behind you." }, onPass: { cw: "SPIRAL_MAPPED", xp: 60 } },
          { t: "Crawl beneath the frost-bound thorn-roots to slip into a forgotten courtly reliquary.", badge: "Stealth DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 9, fail: 2, failDmg: 7, passMsg: "You glide beneath the silver ward-chimes into a silent root-vault untouched for decades!", failMsg: "Black thorns snag your cloak (-7 HP), flushing you straight into the central maze!" } },
          { t: "Disarm the silver-wire soul-snares strung across the marble threshold.", badge: "Detect Traps DC 15", check: { stat: "spirit", skill: "Detect Traps", dc: 15, pass: 2, fail: 2, failDmg: 7, passMsg: "You sever the chilled trip-wires and pocket 70 GP in courtly silver charms (+70 GP, +55 XP)!", failMsg: "A frost-wire snaps across your boots (-7 HP), alerting the guardians deeper in the maze!" }, onPass: { cw: "SNARES_CLEARED", gold: 70, xp: 55 } }
        ]
      },
      2: {
        zone: "The Spiral Maze",
        title: "The Ancient Eye Golem",
        text: "Deep within the twisting black-thorn Spiral Maze, a towering, multi-eyed stone Eye Golem pivots silently toward you as prowling Shadow Beasts leap from the hedges to block the spiral steps to the Moonlit King's tower!",
        enemy: { name: "Ancient Eye Golem & Shadow Beasts", desc: "Lethal arcane sentinel guarding the Moonlit King's exile.", hp: 86, ac: 17, atk: 11, dmg: 12, abilities: ["nova", "shield_wall"], resist: ["psychic", "necrotic"], vuln: ["lightning", "radiant"], xp: 270, gold: 135, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["SPIRAL_MAPPED", "SNARES_CLEARED"] },
        choices: [
          { t: "Ascend the frost-slick spiral stair toward the Moonlit King's throne room!", to: 3 }
        ]
      },
      3: {
        zone: "Tower of the Moonlit King • Whispering Gallery",
        title: "Treachery on the Stair",
        text: "Halfway up the moonlit spire, hushed velvet voices drift from a curtained balcony: two Winter Court nobles loyal to the King's infernal advisors plot to drop the crystal portcullis behind you the moment you step before the throne.",
        choices: [
          { t: "Flash Queen Sarastra's silver warrant and demand the nobles stand down by fey law!", badge: "Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 4, fail: 4, passMsg: "Bound by ancient etiquette, the courtiers bow and withdraw—leaving the throne undefended (+55 XP)!", failMsg: "The nobles sneer and hurry upward to warn their mad monarch!" }, onPass: { cw: "COURT_SWAYED", xp: 55 } },
          { t: "Slip quietly past the whispering gallery to catch the Moonlit King off-guard!", badge: "Stealth DC 15", check: { stat: "agility", skill: "Stealth", dc: 15, pass: 4, fail: 4, passMsg: "You reach the throne arch unheard, catching the Moonlit King mid-boast (+55 XP)!", failMsg: "A frost-crystal chimes beneath your boot, announcing your arrival to the hall!" }, onPass: { cw: "THRONE_SURPRISE", xp: 55 } },
          { t: "Stride boldly up the grand marble stair with weapon drawn!", to: 4 }
        ]
      },
      4: {
        zone: "Tower of the Moonlit King",
        title: "Madness on the Throne",
        text: "Surrounded by whispering devils and clutching the glowing Orb of Rule, the wild-eyed Moonlit King laughs bitterly from his jagged ice throne: 'Zobeck is MINE by ancient blood! Mortals dare bargain with winter? Take their heads!'",
        enemy: { name: "The Moonlit King & Court Devils", desc: "Unpredictable ruler of the Winter Court backed by infernal allies.", isBoss: true, hp: 108, ac: 18, atk: 12, dmg: 14, abilities: ["nova", "summon_minion", "shield_wall", "soul_drain"], resist: ["cold", "necrotic", "fire"], vuln: ["radiant"], xp: 390, gold: 280, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["DEVIL_NAME", "COURT_SWAYED", "THRONE_SURPRISE"] },
        choices: [
          { t: "Seize the glowing Orb of Rule before the tower lanterns go dark!", to: 5 }
        ]
      },
      5: {
        zone: "Darkened Spiral Maze",
        title: "The Orb of Rule",
        text: "Every lantern in the spire extinguishes at once as hundreds of shadow-beasts howl outside! Cradling the pulsing Orb of Rule sends a surge of cold sovereignty through your palms—momentarily bending the living maze to your command.",
        choices: [
          { t: "Channel your arcane will through the Orb to part the black-thorn hedges cleanly!", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 6, fail: 6, passMsg: "Silver light rolls down the maze, calming the beasts and restoring your strength (+15 HP, +50 XP)!", failMsg: "The thorns shudder back just long enough for you to sprint clear of the howling pack!" }, onPass: { healHp: 15, xp: 50 } },
          { t: "Raise the Orb high and march straight back to Queen Sarastra's Night Court!", to: 6 }
        ]
      },
      6: {
        zone: "Queen Sarastra's Court",
        title: "The Royal Bargain",
        text: "Silver chandeliers blaze across Queen Sarastra's obsidian throne room as every courtier falls silent. Rising in regal poise, the Queen extends a gloved hand toward the Orb of Rule—acknowledging that a mortal has achieved what her entire court could not.",
        choices: [
          { t: "Present the Orb and bind Queen Sarastra to an eternal pact of free passage as well as Zobeck's freedom!", badge: "Persuasion DC 15", check: { stat: "spirit", skill: "Persuasion", dc: 15, pass: 7, fail: 7, passMsg: "Amused by your razor-sharp diplomacy, Queen Sarastra adds extra courtly silver to your reward (+185 GP, +60 XP)!", failMsg: "She smiles coolly, honoring the exact letter of Zobeck's charter (+140 GP)." }, onPass: { items: ["bq_orb_of_rule_shard"], gold: 185, xp: 60, msg: "Queen Sarastra honors your expanded bargain (+185 GP & Signet of the Free City Charter)!" }, onFail: { items: ["bq_orb_of_rule_shard"], gold: 140, msg: "Queen Sarastra honors her bargain (+140 GP & Signet of the Free City Charter)!" } },
          { t: "Deliver the Orb of Rule cleanly in exchange for Zobeck's permanent freedom!", to: 7, onChoose: { items: ["bq_orb_of_rule_shard"], gold: 140, msg: "Queen Sarastra honors her bargain (+140 GP & Signet of the Free City Charter)!" } }
        ]
      },
      7: {
        zone: "Queen Sarastra's Court",
        title: "The Returning Mortals",
        text: "True to her royal word, Queen Sarastra solidifies her throne with the Orb of Rule, signs the eternal renunciation of Zobeck in shimmering silver ink, and opens a golden shadow-road straight back to the mortal dawn!",
        choices: [
          { t: "Stride back into the warm morning sunlight of Zobeck!", to: 8 }
        ]
      },
      8: {
        zone: "Free City of Zobeck",
        title: "The Chill Lifts",
        text: "Unnatural winter frost melts from the clocktower spires and cobblestones as the Free City Council raises celebratory banners across the plaza, hailing your impossible diplomatic and martial triumph!",
        onEnter: { healHp: 20, msg: "Zobeck's healers and council feast restore your vigor (+20 HP)!" },
        choices: [
          { t: "Accept the grand commendation of the Free City and set out for Oakhaven.", to: 10 }
        ]
      },
      9: {
        zone: "Thorn-Root Reliquary",
        title: "The Fallen Envoy's Secret",
        text: "Tucked beneath the twisted roots lies a frost-rimed stone alcove where one of Queen Sarastra's earlier envoys perished—still clutching an infernal pact-scroll detailing the devils' bargain with the Moonlit King, beside a locked silver dispatch-case.",
        choices: [
          { t: "Decipher the infernal pact-scroll to learn the true-name ward against the King's devils!", badge: "Arcana DC 15", check: { stat: "arcana", skill: "Arcana", dc: 15, pass: 2, fail: 2, passMsg: "The binding syllables burn bright in your memory—ready to shatter the devils' guard (+10 MP, +65 XP)!", failMsg: "The brimstone ink crumbles to ash before you slip back into the maze." }, onPass: { cw: "DEVIL_NAME", healMp: 10, xp: 65 } },
          { t: "Pick the frosted clasp on the envoy's silver dispatch-case.", badge: "Lockpicking DC 14", check: { stat: "agility", skill: "Lockpicking", dc: 14, pass: 2, fail: 2, passMsg: "Inside wait restorative fey cordials and 85 GP in royal coin (+12 HP, +85 GP, +45 XP)!", failMsg: "The frozen spring snaps shut as footsteps echo beyond the roots." }, onPass: { gold: 85, healHp: 12, xp: 45 } },
          { t: "Climb back up into the central court of the Spiral Maze.", to: 2 }
        ]
      },
      10: {
        zone: "Oakhaven Return",
        title: "Legends of Two Realms",
        text: "Your Lantern Dragonette spirals joyfully above your shoulder as you ride back through Oakhaven's wooden gates. Word of your triumph has already outpaced you—celebrated alike in the mortal councils of Zobeck and the glittering halls of the Shadow Fey.",
        choices: [
          { t: "Claim your grand campaign victory!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Savior of Zobeck",
        text: "The Courts of the Shadow Fey have bowed to mortal courage, Queen Sarastra holds the Orb of Rule in peace, and the Free City stands free forever!",
        ending: { type: "true", title: "Master of the Shadow Courts", xp: 450, gold: 430, trophy: "Crown of the Winter Pact" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 5. LAIR OF THE FIRE CULT (10 PAGES • LV 3)
  // ==========================================================
  bk_b5_fire_cult: {
    id: "bk_b5_fire_cult",
    title: "Lair of the Fire Cult",
    subtitle: "Freejus Institute & Agnibarra Orbs",
    difficulty: "Medium",
    recommendedLevel: 3,
    autoDiscover: false,
    discoverySource: "Merchant Solly Steffard (Oakhaven Market)",
    summary: "Check on Solly Steffard's son Jessop at Dr. Ezra Freejus's asylum, uncover the fiendish deception behind the doctor's fiery madness, defeat the trickster imp Shemoto, and extinguish the orbs summoning destructive agnibarras.",
    totalPages: 10,
    pages: {
      1: {
        zone: "Freejus Institute",
        title: "The Locked Basement",
        safeRetreat: true,
        text: "Wealthy merchant Solly Steffard hired you to check on her son Jessop inside Dr. Ezra Freejus's quiet hillside asylum. Inside the whitewashed reception hall, pale nurses huddle away from the cellar stairs—whispering that Dr. Freejus locked herself below with Jessop three days ago, and acrid brimstone smoke now curls beneath the iron-bound oak door!",
        choices: [
          { t: "Question the shaken head nurse gently about what changed Dr. Freejus.", badge: "Persuasion DC 11", check: { stat: "spirit", skill: "Persuasion", dc: 11, pass: 2, fail: 4, passMsg: "Lowering her voice, Nurse Maris reveals the secret of the doctor's tiny winged 'familiar'!", failMsg: "Too terrified to speak, the nurses scatter as a burst of heat rattles the cellar latch!" }, onPass: { cw: "IMP_EXPOSED", xp: 20 } },
          { t: "Pick the basement lock quietly to surprise whatever lurks below.", badge: "Lockpicking DC 11", check: { stat: "agility", skill: "Lockpicking", dc: 11, pass: 4, fail: 4, passMsg: "Click! You slip down the stone stairs unseen!", failMsg: "The lock snaps loudly, alerting the fire cultists below!" }, onPass: { cw: "CELLAR_SURPRISE" } },
          { t: "Duck into the Institute's apothecary dispensary to look for fire remedies first.", to: 3 },
          { t: "Kick open the smoking basement door and charge down the stairs!", to: 4 }
        ]
      },
      2: {
        zone: "Freejus Institute • Nurses' Alcove",
        title: "A Fiend in the Shadows",
        text: "Nurse Maris presses a brass cellar key and a flask of alchemical oil into your palm. 'Dr. Freejus was the kindest healer in the shire until a horned, chattering little imp named Shemoto crept through her window,' she whispers. 'It convinced her that cleansing fire cures every sorrow. Break its spell over her!'",
        onEnter: { items: ["alchemical_oil"] },
        choices: [
          { t: "Stop by the dispensary for cooling salves before heading below.", to: 3 },
          { t: "Unlock the cellar door quietly and descend into the smoke.", to: 4 }
        ]
      },
      3: {
        zone: "Institute Dispensary",
        title: "Shelves of Ash and Glass",
        text: "Soot coats rows of labeled tincture jars in the dispensary. Behind a latched cabinet door glints a jar of frost-essence ointment that could shield you from leaping embers, though several volatile flasks teeter beside it.",
        choices: [
          { t: "Carefully blend a cooling frost-salve from the dispensary cabinet.", badge: "Herbalism / Spirit DC 11", check: { stat: "spirit", skill: "Herbalism", dc: 11, pass: 5, fail: 4, failDmg: 4, passMsg: "You whip up a brisk blue salve that chills the air around your cloak!", failMsg: "A fragile vial slips and splashes bitter caustic fluid across your hand (-4 HP) as shouting erupts from the cellar!" }, onPass: { cw: "FLAME_SALVED", xp: 20 } },
          { t: "Leave the jars untouched and descend into the asylum cellar.", to: 4 }
        ]
      },
      4: {
        zone: "Asylum Cellar",
        title: "Scorched Cultists & Agnibarras",
        text: "Heat blasts your face as you reach the vaulted stone cellar! Cackling fiery bird-like sprites—Agnibarras—burst in a shower of sparks from glowing iron braziers alongside soot-streaked fire-cult orderlies waving branding pokers!",
        enemy: { name: "Fire Cultists & Agnibarras", desc: "Pyromantic zealots and destructive fire-creatures.", hp: 30, ac: 12, atk: 5, dmg: 5, abilities: ["breath", "cleave"], resist: ["fire"], vuln: ["cold"], xp: 75, gold: 35, items: rollRandomLoot(["consumable", "material"], 1, "uncommon"), flee: 1, weakCw: ["CELLAR_SURPRISE", "FLAME_SALVED"] },
        choices: [
          { t: "Inspect Dr. Freejus's scorched study alcove off the cellar corridor.", to: 6 },
          { t: "Burst straight into the inner ritual chamber where Jessop is tied!", to: 7 }
        ]
      },
      5: {
        zone: "Institute Dispensary",
        title: "Cool Blue Salve",
        text: "Daubing the chilled frost-salve across your gauntlets and cloak leaves a crisp, protective sheen that shrugs off radiant heat. You pocket the spare frost essence and descend the cellar steps.",
        onEnter: { healHp: 6, items: ["frost_essence", "alchemical_oil"] },
        choices: [
          { t: "Step down into the smoking asylum cellar!", to: 4 }
        ]
      },
      6: {
        zone: "Dr. Freejus's Scorched Study",
        title: "The Cistern Pipe",
        text: "Charred patient ledgers scatter across a blackened desk—proving Dr. Freejus spent years healing frontier folk before Shemoto's whispers broke her mind. Overhead runs a heavy copper rainwater pipe feeding directly above the ritual chamber's braziers.",
        choices: [
          { t: "Inspect the rusted valve wheel and prime the overhead rainwater cistern!", badge: "Perception DC 11", check: { stat: "spirit", skill: "Perception", dc: 11, pass: 7, fail: 7, passMsg: "With a groaning hiss, cold water surges through the ceiling grates—steaming the ritual chamber!", failMsg: "The corroded valve jams tight, forcing you to storm the chamber at once!" }, onPass: { cw: "CISTERN_PRIMED", xp: 25 } },
          { t: "Leave the pipe and charge into the inner ritual chamber!", to: 7 }
        ]
      },
      7: {
        zone: "Inner Ritual Chamber",
        title: "Dr. Freejus & Imp Shemoto",
        text: "Before two blazing summoning orbs stands wild-eyed Dr. Ezra Freejus—egged on by the grinning, leathery-winged imp Shemoto perched on a candelabrum! 'Burn away the sorrow, Doctor! Open the gate!' the fiend cackles, while Jessop Steffard struggles frantically against his ropes behind the altar!",
        enemy: { name: "Dr. Ezra Freejus & Imp Shemoto", desc: "Pyromaniac healer and the manipulative imp behind the fire orbs.", isBoss: true, hp: 38, ac: 13, atk: 6, dmg: 6, abilities: ["breath", "nova", "summon_minion"], resist: ["fire", "poison"], vuln: ["cold", "radiant"], xp: 110, gold: 70, items: ["bq_freejus_ember_orb"], flee: 4, weakCw: ["IMP_EXPOSED", "CISTERN_PRIMED"] },
        choices: [
          { t: "Break Shemoto's fiendish binding circle to free Dr. Freejus from the imp's madness!", badge: "Codeword: Imp Exposed", reqCw: "IMP_EXPOSED", to: 8 },
          { t: "Extinguish both blazing fire orbs and untie Jessop Steffard!", to: 9 }
        ]
      },
      8: {
        zone: "Inner Ritual Chamber",
        title: "Awakening from Ash",
        text: "As Shemoto dissolves in a shriek of sulfur and you scuff away its hidden sigil, the fevered glaze vanishes from Ezra Freejus's eyes. Weeping in horror at what she nearly wrought, she helps you untie Jessop and presses her private healer's strongbox into your hands in gratitude.",
        onEnter: { healHp: 12, gold: 80, xp: 30, items: ["frost_essence", "obsidian_dust"], msg: "Freed Dr. Freejus from Shemoto's glamour (+12 HP, +80 GP)!" },
        choices: [
          { t: "Escort Jessop safely home to Solly Steffard.", to: 10 }
        ]
      },
      9: {
        zone: "Asylum Courtyard",
        title: "Flames Quenched",
        text: "As Shemoto falls, both summoning orbs blink out in a rush of cool steam—stopping the flow of agnibarras before the town can burn! You untie a shaken Jessop Steffard and recover Dr. Freejus's satchel of coin and restorative tonics.",
        onEnter: { healHp: 10, gold: 60, msg: "Saved Jessop Steffard and recovered 60 GP & healing tonic (+10 HP)!" },
        choices: [
          { t: "Escort Jessop safely home to Solly Steffard.", to: 10 }
        ]
      },
      10: {
        zone: "Steffard Estate • Epilogue",
        title: "Extinguisher of the Fire Cult",
        text: "Solly Steffard weeps with relief as Jessop runs into her arms, rewarding you richly for saving both her son and Oakhaven from the fiend's flames. By morning, healers from the Temple of the Dawn take charge of the Institute to restore its peaceful halls.",
        ending: { type: "true", title: "Quencher of the Fire Cult", xp: 145, gold: 140, trophy: "Dr. Freejus's Scorched Journal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 6. A RAT AMONG US I: WHARF OF CHITTR'K'K (7 PAGES • LV 4)
  // Part 1 of 2
  // ==========================================================
  bk_b5_rat_among_us_1: {
    id: "bk_b5_rat_among_us_1",
    title: "A Rat Among Us I: Wharf of Chittr'k'k",
    subtitle: "A Rat Among Us (Part 1 of 2) • Ratfolk Warlock Jeeb Kraatuhl",
    difficulty: "Medium-Hard",
    recommendedLevel: 4,
    autoDiscover: false,
    discoverySource: "Watch Informant Treniece (Rusty Flagon Tavern)",
    summary: "Infiltrate the vermin-choked wharf shrines of Chittr'k'k, Demon Lord of Rats, defeat ratfolk warlock Jeeb Kraatuhl and her familiar Fleabit, and uncover the secret cellar tunnel leading to the Gnawing Thirst Inn.",
    totalPages: 7,
    pages: {
      1: {
        zone: "Squalid Wharf",
        title: "Shrines of the Rat Lord",
        safeRetreat: true,
        text: "Rats pour from every cellar grate along the docks! Watch informant Treniece points you to an abandoned wharf warehouse where ratfolk warlock Jeeb Kraatuhl whips cultists of Chittr'k'k into a frenzy.",
        choices: [
          { t: "Slip through the damp refuse-alley into the back cellar.", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 2, fail: 2, passMsg: "You catch the ratfolk cultists mid-chant!", failMsg: "Scurrying wharf-rats squeak a loud warning!" }, onPass: { cw: "WHARF_STEALTH" } },
          { t: "Kick open the rotting warehouse doors!", to: 2 }
        ]
      },
      2: {
        zone: "Vermin Warehouse",
        title: "Chittr'k'k's Zealot Pack",
        text: "Gnawing ratfolk fanatics and diseased swarm-rats surge out from behind barrels of spoiled grain!",
        enemy: { name: "Cultists of Chittr'k'k", desc: "Fanatical ratfolk spreading filth through the wharf.", hp: 36, ac: 13, atk: 6, dmg: 6, abilities: ["poison_spit", "cleave"], resist: ["poison"], vuln: ["fire", "radiant"], xp: 90, gold: 40, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["WHARF_STEALTH"] },
        choices: [
          { t: "Push into the inner wharf shrine to confront Jeeb Kraatuhl!", to: 3 }
        ]
      },
      3: {
        zone: "Wharf Shrine",
        title: "Jeeb Kraatuhl & Fleabit",
        text: "Atop a crude altar of gnawed bones stands ratfolk warlock Jeeb Kraatuhl with her eerie kuunganisha familiar Fleabit perched on her shoulder! 'The city will rot for Chittr'k'k!' she screeches!",
        enemy: { name: "Jeeb Kraatuhl & Fleabit", desc: "Cunning ratfolk warlock empowered by the Demon Lord of Rats.", isBoss: true, hp: 44, ac: 14, atk: 7, dmg: 7, abilities: ["poison_spit", "soul_drain", "summon_minion"], resist: ["poison", "necrotic"], vuln: ["radiant", "fire"], xp: 135, gold: 80, items: rollRandomLoot(["weapon", "accessory"], 1, "rare") },
        choices: [
          { t: "Search beneath the floorboards and discover the secret tunnel!", to: 4 }
        ]
      },
      4: {
        zone: "Hidden Cellar Tunnel",
        title: "One Spoke of a Larger Wheel",
        text: "A freshly dug tunnel beneath the wharf leads directly under the wealthy residential quarter—toward a front called the Gnawing Thirst Inn where a rattok demon holds court!",
        choices: [
          { t: "Report the tunnel to Treniece and prepare for Part Two!", to: 5 }
        ]
      },
      5: {
        zone: "Docks Watchpost",
        title: "Treniece's Warning",
        text: "Treniece pledges guard backup if things get hairy inside the Gnawing Thirst Inn.",
        choices: [
          { t: "Resupply and unlock Part Two!", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Tavern",
        title: "Part One Complete",
        text: "The wharf shrine is crushed, but the demon Rathsys still lurks uptown.",
        choices: [
          { t: "Complete Part One!", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Breaker of the Wharf Shrine",
        text: "Jeeb Kraatuhl's wharf staging ground is cleared! <strong>A Rat Among Us II: The Gnawing Thirst</strong> is now unlocked!",
        ending: { type: "true", title: "Scourge of the Rat Wharf (Part I)", xp: 170, gold: 155, trophy: "Jeeb's Bone Charm" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 7. A RAT AMONG US II: THE GNAWING THIRST (11 PAGES • LV 5)
  // Part 2 of 2 (Prerequisite: bk_b5_rat_among_us_1)
  // ==========================================================
  bk_b5_rat_among_us_2: {
    id: "bk_b5_rat_among_us_2",
    reqQuest: "bk_b5_rat_among_us_1",
    title: "A Rat Among Us II: The Gnawing Thirst",
    subtitle: "A Rat Among Us (Part 2 of 2) • Rattok Demon Rathsys & The Rat King",
    difficulty: "Hard",
    recommendedLevel: 5,
    autoDiscover: false,
    discoverySource: "Unlocks after A Rat Among Us I",
    summary: "Follow Jeeb Kraatuhl's secret tunnel beneath the wealthy quarter to the Gnawing Thirst Inn, unravel the tainted vintage enthralling the city's merchants, coordinate with Watch-Informant Treniece, and vanquish the rattok demon Rathsys and a surging Abyssal Rat King.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Tunnel to the Gnawing Thirst",
        title: "Beneath Wealthy Streets",
        safeRetreat: true,
        text: "Emerging from Jeeb Kraatuhl's clay-shored tunnel beneath the flagstones of the residential quarter, you smell mulled spice-wine mixed with rank abyssal musk drifting down through oak floorboards. Overhead stands the upscale Gnawing Thirst Inn, where bloated chittering hymns rise from a velvet-draped sanctum—the rattok demon Rathsys is enthralling wealthy merchants right under the Watch's nose!",
        choices: [
          { t: "Slip out the coal-chute to search the ivy courtyard pit where Rathsys buries his spoils.", badge: "Perception DC 12", check: { stat: "spirit", skill: "Perception", dc: 12, pass: 2, fail: 2, passMsg: "Beneath loose slate and ivy you unearth a warded Cloak of Protection before a single sentry notices!", failMsg: "Shifting gravel clatters against the courtyard wall, drawing angry chittering from the inn's back door!" }, onPass: { items: ["bq_rathsys_cloak"], cw: "CLOAK_FOUND", msg: "Found the Gnawing Thirst Cloak of Protection!" } },
          { t: "Creep into the adjoining wine cellar to inspect the casks supplying the taproom.", badge: "Stealth DC 12", check: { stat: "agility", skill: "Stealth", dc: 12, pass: 8, fail: 8, failDmg: 5, passMsg: "You glide past a pair of dozing ratfolk cellarmen completely unseen!", failMsg: "A loose bottle shatters underfoot and a snarling cellar-rat nips your ankle (-5 HP) before darting away!" } },
          { t: "Tap the iron storm-grate to signal Watch-Informant Treniece waiting in the street alley.", badge: "Persuasion DC 12", check: { stat: "spirit", skill: "Persuasion", dc: 12, pass: 9, fail: 9, passMsg: "Treniece answers your signal instantly and marshals her lantern-guards around the inn's exits!", failMsg: "Only two watchmen can reach the grate in time, yet Treniece vows to hold the front doors!" }, onPass: { cw: "WATCH_CORDON", healHp: 8, xp: 40, msg: "Treniece's watchmen sealed the alley exits (+8 HP, +40 XP)!" } },
          { t: "Heave open the cellar trapdoor and storm straight into the Gnawing Thirst's sanctum!", to: 4 }
        ]
      },
      2: {
        zone: "Ivy Courtyard",
        title: "The Demon's Stash Pit",
        text: "Moonlight spills over a walled flagstone courtyard choked with winter ivy and overturned ale barrels. Beside a fresh trench of black soil, a narrow cellar hatch leads down to the inn's wine vaults, while warm lantern-glow leaks through the tall stained-glass doors of the taproom.",
        choices: [
          { t: "Drop quietly through the hatch into the wine cellar to cut off Rathsys's supplies.", to: 8 },
          { t: "Slip through the side garden door into the taproom.", to: 3 },
          { t: "Crash straight through the rear sanctum shutters to confront Rathsys!", to: 4 }
        ]
      },
      3: {
        zone: "Gnawing Thirst Taproom",
        title: "The Enthralled Patrons",
        text: "Brass chandeliers and velvet booths disguise a creeping nightmare: a dozen wealthy merchants sit stiffly with half-empty goblets, their eyes glassy as they sway to a low chittering drone from behind the crimson sanctum curtains. Hooded ratfolk servers with silver trays and concealed cleavers patrol the aisles.",
        choices: [
          { t: "The broken cellar sigil snaps the merchants free—lead them past the panicked servers to the sanctum!", reqCw: "TAINT_PURGED", to: 4, onChoose: { cw: "PATRONS_SAVED", xp: 50, msg: "The enthralled merchants regain their wits and flee safely (+50 XP)!" } },
          { t: "Knock the poisoned goblets from the tables and urge the dazed burghers toward the street doors!", badge: "Persuasion DC 13", check: { stat: "spirit", skill: "Persuasion", dc: 13, pass: 4, fail: 10, passMsg: "Your steady voice cuts through the abyssal fog—the merchants bolt for the exit before the servers can react!", failMsg: "The hooded servers hiss and draw butcher-knives from beneath their aprons!" }, onPass: { cw: "PATRONS_SAVED", xp: 45 } },
          { t: "Engage the hooded ratfolk servers to clear the taproom floor!", to: 10 }
        ]
      },
      4: {
        zone: "Gnawing Thirst Sanctum",
        title: "Rathsys the Rattok Demon",
        text: "Behind a gleaming jade rat idol perched on a velvet-draped dais towers Rathsys—a hunched, fanged Rattok Demon clad in stolen silk robes and reeking of abyssal filth. 'Jeeb failed at the docks, little meddler,' Rathsys rasps, yellow talons dripping green venom, 'yet Chittr'k'k already owns this quarter's purses and throats!'",
        enemy: { name: "Rathsys, Rattok Demon", desc: "Vile rat-demon corrupting the city's merchant elite.", hp: 50, ac: 14, atk: 7, dmg: 8, abilities: ["poison_spit", "soul_drain"], resist: ["poison", "fire"], vuln: ["radiant", "cold"], xp: 145, gold: 85, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["TAINT_PURGED", "CLOAK_FOUND"] },
        choices: [
          { t: "Brace yourself as Rathsys's dying shriek splits the oak wainscoting!", to: 5 }
        ]
      },
      5: {
        zone: "Gnawing Thirst Cellar",
        title: "The Abyssal Rat King",
        text: "As Rathsys collapses in steaming black ichor, his final curse yanks hundreds of possessed rats out of the rafters and cellar grates. Their tails knot into a writhing, chittering cyclone—a monstrous Abyssal Rat King lunging across the splintered floorboards just as Treniece's watchmen hammer on the bolted street doors!",
        enemy: { name: "Abyssal Rat King", desc: "Tangled hive-mind horror of dozens of possessed rats.", isBoss: true, hp: 52, ac: 14, atk: 7, dmg: 8, abilities: ["summon_minion", "poison_spit", "cleave"], resist: ["poison", "necrotic"], vuln: ["fire", "radiant"], xp: 165, gold: 100, items: rollRandomLoot(["weapon", "accessory"], 1, "very_rare"), weakCw: ["WATCH_CORDON", "TAINT_PURGED"] },
        choices: [
          { t: "Approach the pulsing jade rat idol on the dais as the watchmen break down the doors.", to: 6 }
        ]
      },
      6: {
        zone: "Shattered Sanctum",
        title: "The Jade Idol of Chittr'k'k",
        text: "The last twisted rats scatter into ash. Watch-Informant Treniece strides through the splintered doorway at the head of her lantern-bearing squad, eyeing the foot-tall jade rat idol gleaming amid spilled coin. Even in silence, a faint green mist curls from its carved incisors.",
        choices: [
          { t: "Crack the idol's abyssal core with a counter-ward before handing the inert jade to the Watch.", badge: "Arcana DC 12", check: { stat: "arcana", skill: "Arcana", dc: 12, pass: 7, fail: 7, failDmg: 5, passMsg: "The green mist vanishes in a chime of silver light—the idol is rendered completely harmless!", failMsg: "A last spark of abyssal spite nips your fingers (-5 HP) before the ward collapses!" }, onPass: { cw: "IDOL_PURIFIED", gold: 110, xp: 45, msg: "Purified the jade idol and claimed your 110 GP bounty share (+45 XP)!" }, onFail: { gold: 110, msg: "Claimed 110 GP share from the courtyard hoard and bounty!" } },
          { t: "Wrap the idol in salted canvas and turn both the sanctum and hoard over to Treniece's watch!", to: 7, onChoose: { gold: 110, msg: "Claimed 110 GP share from the jade idol and courtyard hoard!" } }
        ]
      },
      7: {
        zone: "Residential Quarter",
        title: "Gratitude of the Watch",
        text: "Lantern-light washes over the cobbled street as city guards nail heavy iron bands across the doors of the Gnawing Thirst Inn. Shaken merchants wrap themselves in wool cloaks, blinking free of the demon's stupor while Treniece clasps your forearm in a firm salute. 'First Jeeb's wharf shrine, now Rathsys himself—you spared the whole district from Chittr'k'k's rot.'",
        onEnter: { healHp: 12, msg: "Watch healers tend your scratches on the lantern-lit cobbles (+12 HP)!" },
        choices: [
          { t: "Return to Oakhaven and share a well-earned tankard at the Rusty Flagon.", to: 11 }
        ]
      },
      8: {
        zone: "Inn Wine Cellar",
        title: "The Tainted Vintage",
        text: "Rows of prized oak vintages line the damp stone vault, yet every spigot weeps pale green abyssal ichor into crystal decanters. Carved into the keystone above the racks sits a pulsing rat-skull rune feeding the compulsion upstairs, and tucked beside it rests a brass-bound strongbox holding Rathsys's blackmail ledger.",
        choices: [
          { t: "Scour the keystone rune with silver-salt to purge the tainted vintage.", badge: "Herbalism / Arcana DC 12", check: { stat: "arcana", skill: "Herbalism", dc: 12, pass: 3, fail: 3, failDmg: 5, passMsg: "The green ichor turns to harmless vinegar—breaking Rathsys's hold on the taproom and weakening his ritual!", failMsg: "Sour fumes sting your lungs (-5 HP), though you still smudge the rune enough to dull its glow!" }, onPass: { cw: "TAINT_PURGED", healMp: 6, xp: 45, msg: "Tainted vintage purged (+6 MP, +45 XP)!" } },
          { t: "Disarm the needle-trap on Rathsys's brass strongbox and seize the blackmail ledger.", badge: "Lockpicking / Detect Traps DC 12", check: { stat: "agility", skill: "Lockpicking", dc: 12, pass: 3, fail: 3, failDmg: 6, passMsg: "Click! You pocket 55 GP in blackmail silver and secure the merchants' ledger for Treniece!", failMsg: "A poisoned latch-needle grazes your thumb (-6 HP), though you wrench the box open anyway!" }, onPass: { cw: "LEDGER_SEIZED", gold: 55, xp: 35, msg: "Recovered 55 GP and the blackmail ledger (+35 XP)!" } },
          { t: "Climb the kitchen dumbwaiter shaft straight into Rathsys's inner sanctum!", to: 4 }
        ]
      },
      9: {
        zone: "Alley Storm-Grate",
        title: "Treniece's Watch Cordon",
        text: "Through the rusted iron bars, Watch-Informant Treniece crouches in a rain-stained cloak with four grim watchmen clutching iron-shod staves and lime-sacks. You pass up Jeeb Kraatuhl's tunnel sketch and agree on a sharp whistle signal the moment the sanctum breaks open.",
        choices: [
          { t: "Slip into the inn's wine cellar to sabotage Rathsys's poisoned casks first.", to: 8 },
          { t: "Check the walled courtyard pit before entering the inn.", to: 2 },
          { t: "Head straight into the taproom to evacuate the enthralled merchants.", to: 3 }
        ]
      },
      10: {
        zone: "Gnawing Thirst Taproom",
        title: "Vermin-Servers of the Cult",
        text: "Tossing aside their silver wine-trays, three snarling ratfolk cultists vault over the mahogany bar with wicked carving cleavers, shrieking prayers to Chittr'k'k!",
        enemy: { name: "Gnawing Thirst Vermin-Servers", desc: "Fanatical ratfolk cultists disguised as upscale inn staff.", hp: 40, ac: 13, atk: 6, dmg: 7, abilities: ["poison_spit", "cleave"], resist: ["poison"], vuln: ["fire", "radiant"], xp: 105, gold: 45, items: rollRandomLoot(["consumable", "material"], 1, "rare"), flee: 1, weakCw: ["WATCH_CORDON"] },
        choices: [
          { t: "Pull back the crimson velvet curtains and face Rathsys in the sanctum!", to: 4 }
        ]
      },
      11: {
        zone: "Rusty Flagon Inn • Epilogue",
        title: "Bane of Chittr'k'k's Cult",
        text: "Back in Oakhaven, Innkeeper Bram slides a foaming tankard of honey-stout across the oak bar on the house while patrons cheer the news from the city. Both Jeeb Kraatuhl and the rattok demon Rathsys are vanquished, the tainted casks are shattered, and the Demon Lord of Rats has lost his foothold in the realm.",
        ending: { type: "true", title: "Slayer of the Rat King (Part II)", xp: 220, gold: 210, trophy: "Jade Rat Idol of Chittr'k'k" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 8. CAVERNS OF THE HOWLING MOON (7 PAGES • LV 6)
  // ==========================================================
  bk_b5_howling_moon: {
    id: "bk_b5_howling_moon",
    title: "Caverns of the Howling Moon",
    subtitle: "Matriarch Lamia Meziwah's Full-Moon Feast",
    difficulty: "Hard",
    recommendedLevel: 6,
    autoDiscover: false,
    discoverySource: "Merchant Consortium Invitation (Oakhaven Market)",
    summary: "Accept an exclusive full-moon invitation to a lavish underground merchant festival—only to discover the consortium's secret leader is the serpentine lamia Meziwah, who hunts rival guests during her monthly madness!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Torchlit Grotto Banquet",
        title: "Festival of the Senses",
        safeRetreat: true,
        text: "Velvet tapestries, stolen statuary, and spiced wine transform a limestone cavern into a decadent banquet hall! As the full moon rises above the sinkhole, the music turns wild—and veiled guards lock the iron gates behind the guests!",
        choices: [
          { t: "Refuse the drugged wine and spot the serpentine silhouette behind the silk curtain!", badge: "Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 2, fail: 2, failDmg: 6, passMsg: "A serpentine lamia! You warn the innocent merchants just in time!", failMsg: "Spiced fumes cloud your head (-6 HP) as the banquet turns violent!" }, onPass: { cw: "WINE_REFUSED" } },
          { t: "Draw steel immediately to defend the trapped merchants!", to: 2 }
        ]
      },
      2: {
        zone: "Banquet Cavern",
        title: "Meziwah's Revel-Guards",
        text: "Crazed masked cultists and glowing cavern-fungi guardians surge through the overturned feast tables!",
        enemy: { name: "Howling Moon Cultists", desc: "Hedonistic mercenaries serving Meziwah's blood-feast.", hp: 50, ac: 14, atk: 7, dmg: 8, abilities: ["cleave", "soul_drain"], resist: ["psychic"], vuln: ["radiant", "fire"], xp: 140, gold: 65, items: rollRandomLoot(["consumable", "valuable"], 1, "rare"), flee: 1, weakCw: ["WINE_REFUSED"] },
        choices: [
          { t: "Confront the consortium's true leader beneath the moonlit sinkhole!", to: 3 }
        ]
      },
      3: {
        zone: "Moonlit Sinkhole",
        title: "Meziwah, Serpentine Lamia",
        text: "Slithering out from behind silk curtains, matriarch serpentine lamia Meziwah flashes hypnotic golden eyes! 'How rude to interrupt my full-moon hunt—you will make fine trophies!'",
        enemy: { name: "Meziwah, Matriarch Lamia", desc: "Cunning serpentine lamia ruling a secret merchant empire.", isBoss: true, hp: 64, ac: 15, atk: 8, dmg: 9, abilities: ["soul_drain", "poison_spit", "nova"], resist: ["poison", "psychic"], vuln: ["radiant", "cold"], xp: 205, gold: 140, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["WINE_REFUSED"] },
        choices: [
          { t: "Unlock the cavern gates and lead the shaken honest merchants to safety!", to: 4 }
        ]
      },
      4: {
        zone: "Side Grotto",
        title: "Stolen Art Returned",
        text: "Rather than looting the innocent guests, you return Meziwah's stolen paintings to their rightful noble owners—earning vast gratitude and honest gold!",
        onEnter: { healHp: 12, gold: 75, msg: "Grateful merchants reward your integrity (+75 GP, +12 HP)!" },
        choices: [
          { t: "Escort the survivors back to town.", to: 5 }
        ]
      },
      5: {
        zone: "Oakhaven Market",
        title: "Consortium Reformed",
        text: "Freed from Meziwah's sinister shadow, honest merchants rebuild the trade guild cleanly.",
        choices: [
          { t: "Collect your reward.", to: 6 }
        ]
      },
      6: {
        zone: "Guildhall",
        title: "Friends in High Places",
        text: "Word of your cool head at the Howling Moon spreads across every merchant house.",
        choices: [
          { t: "Finish the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Breaker of the Moon Feast",
        text: "Meziwah's bloody full-moon hunts are ended forever.",
        ending: { type: "true", title: "Survivor of the Howling Moon", xp: 245, gold: 235, trophy: "Golden Serpent Mask" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 9. PAYING THE SHADOW TOLL (7 PAGES • LV 7)
  // ==========================================================
  bk_b5_shadow_toll: {
    id: "bk_b5_shadow_toll",
    title: "Paying the Shadow Toll",
    subtitle: "Hurkl's Shadow Goblins & Spy Jaffmin",
    difficulty: "Very Hard",
    recommendedLevel: 7,
    autoDiscover: false,
    discoverySource: "Local Sheriff's Bounty (Town Square)",
    summary: "Pursue escaped shadow fey spy Jaffmin onto the Dancing Shadow Path and capture her alive while outfighting shadow goblin boss Hurkl, his Wand of Fireballs, and his loyal shadhavar mount!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Dancing Shadow Path",
        title: "Toll of the Shadow Goblins",
        safeRetreat: true,
        text: "Tracking escaped shadow fey pattern dancer Jaffmin between two shadow roads, you walk into a wooded clearing blocked by grinning shadow goblins demanding a 'shadow toll!' Behind them crouches Hurkl waving a stolen Wand of Fireballs beside a horned black shadhavar steed!",
        choices: [
          { t: "Spot Hurkl's hidden ambushers in the dark ferns first.", badge: "Perception DC 13", check: { stat: "spirit", skill: "Perception", dc: 13, pass: 2, fail: 2, passMsg: "You spot Jaffmin slipping toward the shadow road—and cut off her escape!", failMsg: "Fireball sparks crackle as Hurkl cackles from a mossy boulder!" }, onPass: { cw: "JAFFMIN_CORNERED" } },
          { t: "Refuse the shadow toll and charge Hurkl's bandit camp!", to: 2 }
        ]
      },
      2: {
        zone: "Shadow Road Camp",
        title: "Hurkl & The Shadhavar",
        text: "Hurkl triggers a scorching burst from his looted wand while his devoted antlered Shadhavar mount charges through the mist!",
        enemy: { name: "Hurkl & Loyal Shadhavar", desc: "Empowered shadow goblin bandit and his fierce equine shadow-steed.", hp: 62, ac: 15, atk: 8, dmg: 9, abilities: ["cleave", "soul_drain"], resist: ["necrotic", "cold"], vuln: ["radiant", "fire"], xp: 185, gold: 100, items: ["bq_hurkl_fire_wand"], flee: 1, weakCw: ["JAFFMIN_CORNERED"] },
        choices: [
          { t: "Intercept pattern dancer Jaffmin before she leaps into the shadow road!", to: 3 }
        ]
      },
      3: {
        zone: "Threshold of Shadow",
        title: "Capturing Jaffmin Alive",
        text: "Whirling in dazzling illusory ribbons, shadow fey spy Jaffmin darts between the trees trying to slip back to her fey lords!",
        enemy: { name: "Jaffmin, Shadow Fey Pattern Dancer", desc: "Elusive fey spy wanted alive for 500 GP.", isBoss: true, hp: 68, ac: 16, atk: 9, dmg: 10, abilities: ["nova", "cleave", "shield_wall"], resist: ["cold", "necrotic"], vuln: ["radiant", "fire"], xp: 230, gold: 130, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), weakCw: ["JAFFMIN_CORNERED"] },
        choices: [
          { t: "Bind Jaffmin alive and uncover Hurkl's boulder treasure trove!", to: 4, onChoose: { gold: 115, healHp: 12, msg: "Captured Jaffmin alive and looted Hurkl's hidden boulder cache (+115 GP, +12 HP)!" } }
        ]
      },
      4: {
        zone: "Sheriff's Office",
        title: "Bounty Collected",
        text: "The sheriff grins broadly as Jaffmin is led to the iron-warded cells and counts out your full bounty!",
        choices: [
          { t: "Take your leave—and stay alert for vengeful shadow fey.", to: 5 }
        ]
      },
      5: {
        zone: "Forest Road",
        title: "No More Toll",
        text: "Travelers along the wooded border no longer fear Hurkl's fiery ambushes.",
        choices: [
          { t: "Return to Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Guildhall",
        title: "Spy's Secrets",
        text: "Interrogators uncover vital intelligence on shadow road movements thanks to your live capture.",
        choices: [
          { t: "Complete the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Toll-Breaker of the Shadow Path",
        text: "Hurkl's reign of roadside fireballs is over and Jaffmin's espionage is foiled.",
        ending: { type: "true", title: "Breaker of the Shadow Toll", xp: 290, gold: 280, trophy: "Sheriff's Iron Warrant" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 10. SWEPT AWAY (11 PAGES • LV 8)
  // ==========================================================
  bk_b5_swept_away: {
    id: "bk_b5_swept_away",
    title: "Swept Away",
    subtitle: "Obelisk of a Thousand Runes & Wind's Harp Devil",
    difficulty: "Very Hard",
    recommendedLevel: 8,
    autoDiscover: false,
    discoverySource: "Frightened Townsfolk (Town Square)",
    summary: "Race to the hundred-foot lucky Obelisk of a Thousand Runes outside town, silence the fiendish echo-pylon with Stone-Keeper Corwin's help, and slay the eerie Wind's Harp Devil before it topples the protective monolith.",
    totalPages: 11,
    pages: {
      1: {
        zone: "Obelisk Meadow",
        title: "The Hundred-Foot Monolith",
        safeRetreat: true,
        text: "For generations, townsfolk climbed painted festival ladders to touch the high lucky runes carved into the hundred-foot granite Obelisk of a Thousand Runes. Today, gale-force gusts flatten the clover and howling, disharmonic chords shake the meadow—at the monolith's base, a gaunt, string-limbed Wind's Harp Devil saws furiously at the stone while Stone-Keeper Corwin waves frantically from behind an overturned apple cart!",
        choices: [
          { t: "Scale a swaying festival ladder to touch a high lucky rune before engaging!", badge: "Athletics / Agility DC 14", check: { stat: "agility", skill: "Athletics", dc: 14, pass: 2, fail: 2, passMsg: "Ancient fortune surges through your veins—blessing your strikes!", failMsg: "Howling wind blows you back from the sheer granite." }, onPass: { cw: "OBELISK_LUCK", healHp: 10 } },
          { t: "Duck behind the overturned apple cart to hear Stone-Keeper Corwin's warning.", to: 8 },
          { t: "Plug your ears against the discordant music and charge straight in!", to: 2 }
        ]
      },
      2: {
        zone: "Base of the Obelisk",
        title: "Infernal Wind-Servants",
        text: "Screaming dust-devils and barbed lesser fiends swirl around the vibrating granite base, flinging razor-edged pebbles from the churning turf!",
        enemy: { name: "Infernal Gale-Imps", desc: "Lesser fiends helping undermine the ancient ward-stone.", hp: 64, ac: 15, atk: 8, dmg: 9, abilities: ["poison_spit", "nova"], resist: ["fire", "poison"], vuln: ["cold", "radiant"], xp: 185, gold: 80, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["OBELISK_LUCK", "PYLON_SILENCED"] },
        choices: [
          { t: "Circle up to the East Knoll to smash the humming brass echo-pylon first.", to: 9 },
          { t: "Confront the Wind's Harp Devil before the monolith cracks!", to: 3 }
        ]
      },
      3: {
        zone: "Cracked Foundation",
        title: "The Wind's Harp Devil",
        text: "Strumming razor-sharp wind-strings stretched taut across its gaunt infernal frame, the Wind's Harp Devil turns hollow brass eyes on you and unleashes a deafening symphony designed to shatter both granite and bone!",
        enemy: { name: "Wind's Harp Devil", desc: "Bizarre musical fiend sent to topple the protective obelisk.", isBoss: true, hp: 82, ac: 16, atk: 10, dmg: 11, abilities: ["nova", "seismic_slam", "summon_minion"], resist: ["fire", "poison"], vuln: ["cold", "radiant"], xp: 280, gold: 180, items: ["bq_obelisk_rune_charm"], weakCw: ["OBELISK_LUCK", "PYLON_SILENCED"] },
        choices: [
          { t: "Stabilize the rune-stone and claim the devil's sinister invasion map!", to: 4 }
        ]
      },
      4: {
        zone: "Obelisk Meadow",
        title: "The Monolith Stands",
        text: "With a final, snapping twang, the discordant shrieking ceases and warm amber light ripples back up the granite shaft. Though cracked at the base, the Obelisk of a Thousand Runes stands upright—and Stone-Keeper Corwin hurries over with bronze clamps and mortar.",
        choices: [
          { t: "Help Corwin clamp the cracked base and deliver the invasion map to the Guildhall!", reqCw: "PYLON_SILENCED", badge: "PYLON_SILENCED", to: 5, onChoose: { gold: 65, xp: 40, msg: "Corwin and the guild wardens add a 65 GP & 40 XP bonus for preserving the monolith!" } },
          { t: "Return to town with the devil's map and good news.", to: 5 },
          { t: "Keep the devil's rare infernal harp-wire and auction the ciphered map privately.", to: 11 }
        ]
      },
      5: {
        zone: "Town Square",
        title: "Fortune Preserved",
        text: "Grateful merchants, festival-wrights, and young couples pour into the square cheering as word spreads that the lucky obelisk stands unbroken once more.",
        choices: [
          { t: "Accept the town's reward and visit the Guildhall.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Guildhall",
        title: "Mysterious Master",
        text: "Guild scholars unroll the devil's brimstone-inked invasion map across the oak table, tracing frontier passes stamped with an unfamiliar horned seal—forewarning Oakhaven of whoever wanted the obelisk felled.",
        choices: [
          { t: "Finish the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Guardian of the Thousand Runes",
        text: "The Obelisk of a Thousand Runes endures, its warm amber ward shines over the valley, and its ancient luck walks with you.",
        ending: { type: "true", title: "Defender of the Lucky Obelisk", xp: 315, gold: 295, trophy: "Snapped Infernal Harp-String" },
        choices: []
      },
      8: {
        zone: "Meadow Verge",
        title: "Stone-Keeper Corwin's Warning",
        text: "Old Corwin crouches behind the splintered apple cart, clutching a heavy brass tuning-fork and a jar of beeswax. 'That string-legged fiend isn't brute-forcing the stone—it's hunting the harmonic seam!' he shouts over the gale. 'It drove a brass echo-pylon into the east knoll to double its chord! Silence that pylon and its strings will go flat!'",
        choices: [
          { t: "Study Corwin's rune-rubbings and harmonic chart with Arcana.", badge: "Arcana DC 14", check: { stat: "arcana", skill: "Arcana", dc: 14, pass: 9, fail: 9, failDmg: 5, passMsg: "You spot the counter-pitch immediately and sprint for the east knoll!", failMsg: "A stray sonic ripple rings your ears (-5 HP) as you reach the east knoll!" } },
          { t: "Creep along the hawthorn hedgerow to flank the east knoll unseen.", badge: "Stealth / Agility DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 9, fail: 2, passMsg: "You slip cleanly behind the screeching wind-imps to the east knoll!", failMsg: "A gust whips your cloak—barbed gale-imps swoop straight at you!" } },
          { t: "Thank Corwin and charge straight toward the obelisk base.", to: 2 }
        ]
      },
      9: {
        zone: "East Knoll",
        title: "The Brass Echo-Pylon",
        text: "A crooked infernal brass pylon driven deep into the hillside vibrates like a struck anvil, amplifying the devil's chords into bone-rattling shockwaves! Beside it lies an overturned meadow festival offering-box.",
        onEnter: { gold: 55, healHp: 12, healMp: 4, msg: "Secured 55 GP from the offering-box and caught your breath behind the knoll (+12 HP, +4 MP)!" },
        choices: [
          { t: "Shatter the brass echo-pylon with Firebolt!", reqSpell: "Firebolt", mp: 3, badge: "Firebolt (3 MP)", to: 10, onChoose: { cw: "PYLON_SILENCED", msg: "Molten brass snaps in half—the howling harmonics collapse into a ragged hiss!" } },
          { t: "Wedge Corwin's tuning-fork into the pylon's resonance slot with Detect Traps.", reqSkill: "Detect Traps", badge: "Detect Traps", to: 10, onChoose: { cw: "PYLON_SILENCED", msg: "A crisp counter-chime cancels the infernal resonance cleanly!" } },
          { t: "Wrench the vibrating pylon out of the turf with raw strength!", badge: "Might / Athletics DC 14", check: { stat: "might", skill: "Athletics", dc: 14, pass: 10, fail: 2, failDmg: 6, passMsg: "With a mighty heave you snap the brass shaft clean at the root!", failMsg: "Screaming brass blisters your palms (-6 HP) and draws the gale-imps!" }, onPass: { cw: "PYLON_SILENCED" } },
          { t: "Leave the pylon and drop down to the Base of the Obelisk.", to: 2 }
        ]
      },
      10: {
        zone: "East Knoll",
        title: "The Hedgerow Flank",
        text: "With the echo-pylon silenced, the swirling gale-imps spin in blind confusion below—opening a clean breach along the low stone wall straight toward the Wind's Harp Devil!",
        choices: [
          { t: "Vault the stone wall straight to the Cracked Foundation while the devil is off-key!", to: 3 },
          { t: "Drop down on the disoriented Infernal Gale-Imps first for their spoils.", to: 2 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Broker of Infernal Strings",
        text: "The obelisk still stands over Oakhaven, while your private sale of the devil's resonant harp-wire and ciphered parchment fills your coin-purse to bursting!",
        ending: { type: "victory", title: "Silencer of the Gale", xp: 285, gold: 345, trophy: "Brass Echo-Shard" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 11. ICE MAIDEN'S KISS (7 PAGES • LV 9)
  // ==========================================================
  bk_b5_ice_maiden: {
    id: "bk_b5_ice_maiden",
    title: "Ice Maiden's Kiss",
    subtitle: "Mother Rime & Reborn Ice Maiden Bruffa",
    difficulty: "Very Hard",
    recommendedLevel: 9,
    autoDiscover: false,
    discoverySource: "Northern Fishing Village Elders (Oakhaven Outskirts)",
    summary: "Brave the frozen wastes north of the fishing village to rescue three stolen children—Dove, Kallik, and Jermini—from snow hag Mother Rime, and appeal to the lingering humanity of reborn ice maiden Bruffa!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Frozen Northern Wastes",
        title: "Tracks in the Ice",
        safeRetreat: true,
        text: "The villagers thought 'kind Mother Rime' was a friend—until she vanished into the tundra with three children: Dove, Kallik, and Jermini! Outside her glacial cavern lurk frost-bitten ghouls wearing village mementos.",
        enemy: { name: "Glacial Cairn Ghouls", desc: "Frozen undead guarding Mother Rime's ice-caves.", hp: 70, ac: 16, atk: 9, dmg: 10, undead: true, abilities: ["soul_drain", "cleave"], resist: ["cold", "necrotic"], vuln: ["fire", "radiant"], xp: 210, gold: 85, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1 },
        choices: [
          { t: "Gather the village mementos as proof of Mother Rime's cruelty and enter the cave.", to: 2, onChoose: { cw: "VILLAGE_MEMENTOS", msg: "Collected proof of Mother Rime's crimes!" } }
        ]
      },
      2: {
        zone: "Crystal Nursery",
        title: "Bruffa's Humanity",
        text: "Before the caged children stands Bruffa—the village girl Mother Rime stole a year ago and rebirthed as a radiant Ice Maiden! Tears freeze on her cheeks as she hesitates between Mother Rime's orders and her lost humanity.",
        choices: [
          { t: "Show Bruffa the village mementos and plead for Dove, Kallik, and Jermini!", reqCw: "VILLAGE_MEMENTOS", badge: "VILLAGE_MEMENTOS", to: 3, onChoose: { cw: "BRUFFA_REDEEMED", items: ["bq_bruffa_frost_pendant"], healHp: 14, msg: "Bruffa turns against Mother Rime, blessing you (+14 HP) and gifting Bruffa's Thawed Tear!" } },
          { t: "Appeal earnestly to Bruffa's memories of her fisherfolk family.", badge: "Persuasion DC 14", check: { stat: "spirit", skill: "Persuasion", dc: 14, pass: 3, fail: 3, passMsg: "Bruffa lowers her frost-spear and stands beside you!", failMsg: "Mother Rime's harsh shriek drowns out your plea!" }, onPass: { cw: "BRUFFA_REDEEMED", items: ["bq_bruffa_frost_pendant"] } }
        ]
      },
      3: {
        zone: "Glacial Cavern",
        title: "Mother Rime & The Ursa Polari",
        text: "Shrieking in fury, snow hag Mother Rime unleashes her hulking monstrous Ursa Polari bear-guardian to freeze you solid before she can turn the three children into more beasts!",
        enemy: { name: "Mother Rime & Ursa Polari", desc: "Wicked snow hag and her monstrous polar-bear abomination.", isBoss: true, hp: 92, ac: 17, atk: 11, dmg: 12, abilities: ["seismic_slam", "breath", "soul_drain", "summon_minion"], resist: ["cold", "necrotic"], vuln: ["fire", "radiant"], xp: 320, gold: 210, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["BRUFFA_REDEEMED"] },
        choices: [
          { t: "Wrap Dove, Kallik, and Jermini in warm furs and guide Bruffa home!", to: 4 }
        ]
      },
      4: {
        zone: "Northern Fishing Village",
        title: "Homecoming in the Snow",
        text: "Tears of joy thaw the winter chill as all three children reunite with their families—and Bruffa's parents embrace their changed, gentle daughter.",
        choices: [
          { t: "Accept the grateful village's saved silver.", to: 5 }
        ]
      },
      5: {
        zone: "Frozen Coast",
        title: "A Safe Winter",
        text: "With Mother Rime destroyed, the fishing village no longer fears the northern blizzards.",
        choices: [
          { t: "Return to Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Rusty Flagon Tavern",
        title: "Warmth by the Fire",
        text: "Even hardened adventurers raise a glass to the redemption of Bruffa.",
        choices: [
          { t: "Complete the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Heart of the Winter Wastes",
        text: "Mother Rime's icy tyranny is shattered, and four young souls are saved.",
        ending: { type: "true", title: "Redeemer of the Ice Maiden", xp: 360, gold: 345, trophy: "Mother Rime's Frost-Crystal" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 12. KING OF ILL FORTUNE (7 PAGES • LV 10)
  // ==========================================================
  bk_b5_king_ill_fortune: {
    id: "bk_b5_king_ill_fortune",
    title: "King of Ill Fortune",
    subtitle: "Tower of Ill Fortune & Kobold King Qalqat",
    difficulty: "Deadly",
    recommendedLevel: 10,
    autoDiscover: false,
    discoverySource: "Wanted Poster for Brustival (Town Square)",
    summary: "Ride into the western badlands to the explosion-scarred Tower of Ill Fortune, outmaneuver rival dragonborn bounty hunters, defeat kobold King Qalqat, and capture fugitive war chaplain Brustival alive!",
    totalPages: 7,
    pages: {
      1: {
        zone: "Western Badlands",
        title: "The Blasted Tower",
        safeRetreat: true,
        text: "A century ago a wizard's failed experiment blew the roof off the Tower of Ill Fortune. Now kobold King Qalqat gathers a miniature realm inside—advised by wanted fugitive dragonborn war chaplain Brustival, worth 500 GP alive!",
        choices: [
          { t: "Scout the rival dragonborn bounty hunters of the Order of the Coarse Pennant.", badge: "Stealth / Perception DC 14", check: { stat: "agility", skill: "Stealth", dc: 14, pass: 2, fail: 2, passMsg: "You beat the rival bounty hunters to the tower's side breach!", failMsg: "You trade brief blows with the Order's scouts before reaching the door!" }, onPass: { cw: "FIRST_IN_TOWER" } },
          { t: "March boldly up to King Qalqat's kobold gatehouse!", to: 2 }
        ]
      },
      2: {
        zone: "Cursed Courtyard",
        title: "Kobold Royal Guard",
        text: "Dozens of jittery kobold spearmen and dragon-shield zealots scramble behind overturned masonry under strange wild-magic sparks!",
        enemy: { name: "King Qalqat's Kobold Guard", desc: "Trap-happy kobold fanatics defending their self-proclaimed monarch.", hp: 78, ac: 16, atk: 10, dmg: 11, abilities: ["shield_wall", "poison_spit"], resist: ["fire"], vuln: ["cold", "force"], xp: 240, gold: 110, items: rollRandomLoot(["consumable", "valuable"], 1, "very_rare"), flee: 1, weakCw: ["FIRST_IN_TOWER"] },
        choices: [
          { t: "Storm the cracked throne room atop the Tower of Ill Fortune!", to: 3 }
        ]
      },
      3: {
        zone: "Shattered Throne Room",
        title: "King Qalqat & Chaplain Brustival",
        text: "Waving a fear-wand from a makeshift throne sits gilded Kobold King Qalqat, flanked by fierce dragonborn war chaplain Brustival! 'Heretics and bounty dogs alike shall fall!' Brustival roars!",
        enemy: { name: "King Qalqat & War Chaplain Brustival", desc: "Cunning kobold monarch and wanted dragonborn zealot.", isBoss: true, hp: 102, ac: 17, atk: 12, dmg: 13, abilities: ["breath", "shield_wall", "summon_minion", "cleave"], resist: ["fire", "lightning"], vuln: ["cold", "force"], xp: 360, gold: 250, items: ["bq_qalqat_free_ring"], weakCw: ["FIRST_IN_TOWER"] },
        choices: [
          { t: "Spare King Qalqat in exchange for his crown, scepter, and Ring of Free Action—and bind Brustival alive!", to: 4, onChoose: { gold: 150, msg: "Secured Brustival alive and claimed Qalqat's crown & scepter (+150 GP)!" } }
        ]
      },
      4: {
        zone: "Badlands Road",
        title: "Live Delivery",
        text: "The cowardly kobolds scatter into the rocks as you march the bound war chaplain safely back to the sheriff.",
        choices: [
          { t: "Turn Brustival over to the local authorities.", to: 5 }
        ]
      },
      5: {
        zone: "Sheriff's Keep",
        title: "Full 500 GP Reward",
        text: "Delighted to have Brustival alive for questioning about the wider conspiracy, the sheriff pays the full bounty!",
        choices: [
          { t: "Return to Oakhaven.", to: 6 }
        ]
      },
      6: {
        zone: "Oakhaven Guildhall",
        title: "Pilgrims Safe",
        text: "Travelers and clerics can walk the western roads in peace once more.",
        choices: [
          { t: "Complete the adventure.", to: 7 }
        ]
      },
      7: {
        zone: "Epilogue",
        title: "Victor of Ill Fortune",
        text: "You outsmarted rival hunters, humbled a kobold king, and brought Brustival to justice alive.",
        ending: { type: "true", title: "Bane of the Tower of Ill Fortune", xp: 415, gold: 410, trophy: "King Qalqat's Gilded Scepter" },
        choices: []
      }
    }
  },

  // ==========================================================
  // 13. TROLLKIN HUNT (11 PAGES • LV 12)
  // ==========================================================
  bk_b5_trollkin_hunt: {
    id: "bk_b5_trollkin_hunt",
    title: "Trollkin Hunt",
    subtitle: "Red Craw Marsh & The Venom Maw Hydra",
    difficulty: "Deadly",
    recommendedLevel: 12,
    autoDiscover: false,
    discoverySource: "Patient Village Elder (Oakhaven Outskirts)",
    summary: "Prevent a bloody war between the crayfish-harvesting village and the Red Craw Marsh trollkin clan by hunting down the true culprit slaughtering both sides: a monstrous Venom Maw Hydra and its swamp worshippers!",
    totalPages: 11,
    pages: {
      1: {
        zone: "Edge of Red Craw Marsh",
        title: "A Broken Truce",
        safeRetreat: true,
        text: "Bitter smoke rises over the stilt-houses of Red Craw Village as angry crayfish-harvesters sharpen boar-spears—three fishermen and two trollkin scouts have turned up dead in the mist-choked fen! At the edge of the first cypress clearing, you kneel beside a fallen trollkin warrior and his gleaming rune-etched battleaxe: the wounds across his mail aren't human steel at all, but sizzling, corrosive hydra-acid!",
        choices: [
          { t: "Fold the fallen trollkin's hands over his battleaxe untouched and follow the acid-burned reeds!", to: 2, onChoose: { cw: "HONORED_TROLLKIN", msg: "You honored the fallen warrior's weapon—earning the Red Craw clan's respect!" } },
          { t: "Examine the acidic scorch-marks and webbed clawprints to learn the predator's habits.", badge: "Survival / Spirit DC 16", check: { stat: "spirit", skill: "Survival", dc: 16, pass: 3, fail: 2, passMsg: "Five-headed hydra tracks—and you spot a dry cypress root-walk bypassing the cultists' ambush!", failMsg: "Sizzling marsh-gas stings your eyes, forcing you straight into the sunken fen!" }, onPass: { cw: "HYDRA_STUDIED" } },
          { t: "Follow the massive webbed tracks straight into the sunken crayfish fen.", to: 2 }
        ]
      },
      2: {
        zone: "Sunken Crayfish Fen",
        title: "Hydra Worshippers",
        text: "Half-submerged bone totems rattle in the reeds as fanatical swamp-cultists draped in shed hydra-scales—backed by spitting marsh-drakes—surge out of the crimson water to defend their 'Five-Headed Mother'!",
        enemy: { name: "Venom Maw Marsh Cultists", desc: "Twisted swamp zealots and venomous marsh-drakes serving the hydra.", hp: 92, ac: 17, atk: 12, dmg: 13, abilities: ["poison_spit", "cleave"], resist: ["poison", "acid"], vuln: ["fire", "radiant"], xp: 315, gold: 150, items: rollRandomLoot(["consumable", "material"], 1, "very_rare"), flee: 1, weakCw: ["HYDRA_STUDIED"] },
        choices: [
          { t: "Search the cultists' sunken offering-shrine before approaching the hydra's pool.", to: 4 },
          { t: "Wade straight through the steaming crimson bog toward the Venom Maw's lair!", to: 5 }
        ]
      },
      3: {
        zone: "Cypress Root-Walk",
        title: "Above the Ambush",
        text: "Moving silently along the knotted cypress roots above the reed-beds, you watch the hydra-cultists' patrol slog harmlessly beneath you—and spot a trapped village crayfish-skiff tangled in the branches, still holding a dry apothecary's antidote kit!",
        onEnter: { healHp: 15, xp: 45, cw: "ANTIDOTE_READY", msg: "Bypassed the ambush (+45 XP), recovered marsh antidotes (+15 HP) & gained ANTIDOTE_READY!" },
        choices: [
          { t: "Inspect the cultists' sunken offering-shrine on the far bank.", to: 4 },
          { t: "Drop quietly along the ridge overlooking the Venom Maw Hydra's black pool!", to: 5 }
        ]
      },
      4: {
        zone: "Sunken Offering-Shrine",
        title: "The Acid-Censers",
        text: "Beneath a mossy skull-arch, three iron braziers burn green pitch-sap meant to call the hydra to feed—beside a waterlogged chest of silver coins stolen from both villagers and trollkin!",
        choices: [
          { t: "Smash the iron lock and douse the green summoning braziers in bog-water!", badge: "Lockpicking / Detect Traps DC 16", check: { stat: "agility", skill: "Lockpicking", dc: 16, pass: 5, fail: 5, passMsg: "You recover +120 GP in stolen tribute and choke the hydra's frenzy-fumes!", failMsg: "The latch snaps with a splash—acidic mist rolls across the pool ahead!" }, onPass: { cw: "SHRINE_DOUSED", gold: 120, xp: 35 } },
          { t: "[Firebolt] Ignite the cult's spare oil-pitch barrels to sear the marsh-reeds ahead!", reqSpell: "Firebolt", to: 5, onChoose: { cw: "REEDS_TORCHED", msg: "Roaring fire clears the bog-mist and singes the hydra's lair!" } },
          { t: "Leave the cursed shrine alone and press toward the hydra's black pool.", to: 5 }
        ]
      },
      5: {
        zone: "Heart of Red Craw Marsh",
        title: "The Venom Maw Hydra",
        text: "The black marsh pool boils like a cauldron! Five towering, emerald-scaled serpentine heads erupt from the water in a deafening chorus of hisses, dripping sizzling venom that melts cypress trunks to ash!",
        enemy: { name: "Venom Maw Hydra", desc: "Terrifying five-headed acid-spitting swamp titan.", isBoss: true, hp: 120, ac: 18, atk: 13, dmg: 15, abilities: ["poison_spit", "breath", "seismic_slam", "cleave"], resist: ["acid", "poison"], vuln: ["fire", "cold"], xp: 450, gold: 310, items: rollRandomLoot(["weapon", "armor", "accessory"], 1, "very_rare"), weakCw: ["HYDRA_STUDIED", "ANTIDOTE_READY", "SHRINE_DOUSED", "REEDS_TORCHED"] },
        choices: [
          { t: "Carve a venom-dripping fang as proof as heavy footsteps splash through the fog!", to: 6 }
        ]
      },
      6: {
        zone: "Red Craw Clearing",
        title: "Blades in the Fog",
        text: "Four towering, scarred Trollkin Reavers emerge from the cypress mist with war-axes raised—grief and fury burning in their amber eyes as they spot you standing over the steaming swamp-titan!",
        choices: [
          { t: "Point calmly to the slain five-headed hydra and their fallen brother's untouched axe.", reqCw: "HONORED_TROLLKIN", to: 7 },
          { t: "Hold up the Venom Maw Hydra's severed fang and speak plainly for peace between both peoples.", badge: "Persuasion / Spirit DC 16", check: { stat: "spirit", skill: "Persuasion", dc: 16, pass: 7, fail: 8, passMsg: "The reaver chieftain nods slowly, lowering his notched axe in solemn respect!", failMsg: "Bitter with grief, the reavers demand a brief test of honor before trusting any outsider!" } }
        ]
      },
      7: {
        zone: "Red Craw Clearing",
        title: "Honor of the Red Craw Clan",
        text: "Seeing the monstrous Venom Maw Hydra dead at your feet—and their fallen kinsman's battleaxe left respectfully untouched—the four Trollkin Reavers strike their shields in salute! Their chieftain steps forward and presses the storied Red Craw Peacekeeper Axe into your hands.",
        onEnter: { items: ["bq_red_craw_battleaxe"], healHp: 20, msg: "The Trollkin Reavers honor your integrity (+20 HP) and gift the Red Craw Peacekeeper Axe!" },
        choices: [
          { t: "Escort the trollkin envoy back to Red Craw Village to renew the crayfish truce.", to: 9 }
        ]
      },
      8: {
        zone: "Red Craw Clearing",
        title: "A Somber Truce",
        text: "After a tense standoff over the steaming hydra carcass, the reaver chieftain grudgingly accepts the evidence of the acid-scars and agrees to parley—still pressing the Red Craw Peacekeeper Axe into your keeping as blood-price for slaying the beast.",
        onEnter: { items: ["bq_red_craw_battleaxe"], healHp: 12, msg: "The reaver chieftain grants you the Red Craw Peacekeeper Axe (+12 HP)!" },
        choices: [
          { t: "Lead the watchful trollkin envoy back to the village elder.", to: 9 }
        ]
      },
      9: {
        zone: "Marshside Village",
        title: "Feast of Red Crayfish",
        text: "At dusk, nervous villagers lower their spears as you stride into the square beside the trollkin envoy carrying the hydra's acid-scarred fang. By midnight, both peoples are laughing around a roaring cedar bonfire, sharing spiced red crayfish and renewing their harvest pact for another generation!",
        choices: [
          { t: "Accept the joint reward of both communities before dawn breaks.", to: 10 }
        ]
      },
      10: {
        zone: "Oakhaven Return",
        title: "Peacemaker of the Marsh",
        text: "Word of your deed outruns you down the frontier road—bards at the Rusty Flagon already sing of the hero who slew the five-headed terror and turned a marshland blood-feud into a feast.",
        choices: [
          { t: "Complete the adventure!", to: 11 }
        ]
      },
      11: {
        zone: "Epilogue",
        title: "Savior of Red Craw Marsh",
        text: "A needless war was averted, the Venom Maw Hydra is slain, and lasting peace endures across Red Craw Marsh.",
        ending: { type: "true", title: "Peacemaker of Red Craw Marsh", xp: 510, gold: 480, trophy: "Venom Maw Hydra Fang" },
        choices: []
      }
    }
  }
});
