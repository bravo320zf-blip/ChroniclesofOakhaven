// Chronicles of Oakhaven — Option C Connected 2x2 Massive Wilderness Regions
// Batch 1 + Batch 2 + Batch 3 + Batch 4: 7 biomes, 21 clusters, 84 maps (EH 12 + SF 12 + HM 12 + IR 12 + SC 12 + MR 12 + FM 12).
// Every quadrant registers exact hand-measured exitSpots, live VttMapFX profiles, and a handcrafted exploration POI.
(function () {
  window.OAKHAVEN = window.OAKHAVEN || {};
  window.OAKHAVEN.battleMaps = window.OAKHAVEN.battleMaps || {};
  const mapFx = (window.OAKHAVEN.battleMaps.mapFx = window.OAKHAVEN.battleMaps.mapFx || {});

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

  // Travel from the painted path end, with arrivals one step clear of the trigger.
  function landing(x, y, sx, sy) {
    return { landing: true, x1:x, x2:x, y1:y, y2:y, walkTo:{x,y}, spawn:{x:sx,y:sy} };
  }

  function spot(dir, center) {
    if (dir === "north" || dir === "south") {
      const c = clamp(Math.round(center), 2, 15);
      const yEdge = dir === "north" ? 0 : 11;
      const yAdj = dir === "north" ? 1 : 10;
      const ySpawn = dir === "north" ? 2 : 9;
      return {
        x1: clamp(c - 1, 1, 15),
        x2: clamp(c + 1, 2, 16),
        y1: Math.min(yEdge, yAdj),
        y2: Math.max(yEdge, yAdj),
        walkTo: { x: c, y: yEdge },
        spawn: { x: c, y: ySpawn }
      };
    }
    const c = clamp(Math.round(center), 2, 9);
    const xEdge = dir === "west" ? 0 : 17;
    const xAdj = dir === "west" ? 1 : 16;
    const xSpawn = dir === "west" ? 2 : 15;
    return {
      x1: Math.min(xEdge, xAdj),
      x2: Math.max(xEdge, xAdj),
      y1: clamp(c - 1, 1, 9),
      y2: clamp(c + 1, 2, 10),
      walkTo: { x: xEdge, y: c },
      spawn: { x: xSpawn, y: c }
    };
  }

  function ex(targetId, destLabel, toDir, extra) {
    return Object.assign({ targetId, destLabel, toDir }, extra || {});
  }

  const CLUSTERS = [
    // =========================================================================
    // 1. EMERALD HEARTLAND & RIVERLANDS
    // =========================================================================
    {
      id: "eh_millpond",
      name: "Sunlit Millpond Valley",
      biome: "emerald_heartland",
      legacyEncounterBiome: "thornwood",
      fxTheme: "forest",
      icon: "🌾",
      entryA: { quadId: "mw_eh_millpond_nw", dir: "west" },
      exitB: { quadId: "mw_eh_millpond_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_eh_millpond_nw",
          name: "Millpond Valley • Camp Thicket",
          img: "images/battlemaps/massive/emerald_heartland/eh_millpond_nw.webp",
          spawn: { x: 7, y: 5 },
          exitSpots: { west: spot("west", 8), east: spot("east", 5), south: spot("south", 7) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_eh_millpond_ne", "Wayshrine Knoll", "west"),
            south: ex("mw_eh_millpond_sw", "Millpond Shoals", "north")
          },
          poi: {
            id: "poi_eh_millpond_nw",
            x: 4, y: 2, icon: "🔥", title: "Hidden Bandit Camp",
            stat: "spirit", skill: "Survival", dc: 11,
            intro: "Behind the mossy wall lies a cold campfire ring surrounded by mossy logs and an iron-bound supply chest.",
            passText: "You spot the tripwire tucked under dry ferns, disarm it effortlessly, and lift the latch on a stashed scout pouch!",
            failText: "A hidden cord snaps a warning bell — two ragged scouts rush from the brambles to defend their hoard!",
            altLabel: "Pry the chest open quickly",
            gold: 28, xp: 35, item: "health_potion",
            enemy: { name: "Briarwood Outlaw", hp: 22, ac: 12, atk: 4, dmg: 6, xp: 40, gold: 24, biome: "thornwood" }
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#a3e635",
            waterPts: [[0.34, 0.62], [0.41, 0.78], [0.48, 0.92]],
            canopyPts: [[0.14, 0.18], [0.38, 0.18], [0.86, 0.18], [0.14, 0.52]]
          }
        },
        ne: {
          id: "mw_eh_millpond_ne",
          name: "Millpond Valley • Wayshrine Knoll",
          img: "images/battlemaps/massive/emerald_heartland/eh_millpond_ne.webp",
          spawn: { x: 6, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 11), south: spot("south", 8) },
          exits: {
            west: ex("mw_eh_millpond_nw", "Camp Thicket", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_eh_millpond_se", "Watermill Island", "north")
          },
          poi: {
            id: "poi_eh_millpond_ne",
            x: 10, y: 4, icon: "⛩️", title: "Mossy Wayshrine Circle",
            stat: "arcana", skill: "Arcana", dc: 11,
            intro: "Weathered rune pillars encircle a sunlit altar stone warmed by stubby wax candles and offerings of wildflowers.",
            passText: "You trace the faded hearth-sigils cleanly. A warm pulse restores your vigor and leaves a small silver charm at your feet!",
            failText: "The runes dim politely, though a handful of traveler coins glints beneath the moss.",
            altLabel: "Pause for a quiet blessing",
            gold: 22, xp: 38, healPct: 0.35, mpPct: 0.35, item: "mana_elixir"
          },
          fx: {
            effects: ["canopy", "birds", "leaves", "fireflies", "torches"],
            tint: "#fde047",
            lightPts: [[0.56, 0.46], [0.50, 0.44]],
            canopyPts: [[0.16, 0.16], [0.88, 0.18], [0.88, 0.72]]
          }
        },
        sw: {
          id: "mw_eh_millpond_sw",
          name: "Millpond Valley • Reed Pond",
          img: "images/battlemaps/massive/emerald_heartland/eh_millpond_sw.webp",
          spawn: { x: 9, y: 4 },
          exitSpots: { north: spot("north", 11), east: spot("east", 5) },
          exits: {
            north: ex("mw_eh_millpond_nw", "Camp Thicket", "south"),
            east: ex("mw_eh_millpond_se", "Watermill Island", "west")
          },
          poi: {
            id: "poi_eh_millpond_sw",
            x: 10, y: 9, icon: "🚣", title: "Sunken Rowboat & Pier",
            stat: "might", skill: "Perception", dc: 11,
            intro: "A weathered skiff rests half-submerged beside a rotting plank dock. Something brass glints beneath the reed water.",
            passText: "You haul up a sealed watertight courier case wedged beneath the keel — packed with coins and a fine tonic!",
            failText: "The dock planks groan and you slip knee-deep, though you still fish out a few tarnished coins and stir a snapping river beast!",
            altLabel: "Wade out to check the boat",
            gold: 30, xp: 34, item: "health_potion",
            enemy: { name: "Marshland Snapper", hp: 24, ac: 13, atk: 4, dmg: 6, xp: 44, gold: 22, biome: "thornwood" }
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#38bdf8",
            waterPts: [[0.44, 0.06], [0.27, 0.25], [0.36, 0.48], [0.37, 0.72], [0.48, 0.78], [0.56, 0.76]],
            canopyPts: [[0.08, 0.14], [0.38, 0.16], [0.76, 0.16], [0.92, 0.16], [0.14, 0.50], [0.24, 0.88]]
          }
        },
        se: {
          id: "mw_eh_millpond_se",
          name: "Millpond Valley • Watermill Island",
          img: "images/battlemaps/massive/emerald_heartland/eh_millpond_se.webp",
          spawn: { x: 7, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 10), east: spot("east", 4) },
          exits: {
            west: ex("mw_eh_millpond_sw", "Reed Pond", "east"),
            north: ex("mw_eh_millpond_ne", "Wayshrine Knoll", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_eh_millpond_se",
            x: 10, y: 5, icon: "⚙️", title: "Abandoned River Watermill",
            stat: "luck", skill: "Perception", dc: 12,
            intro: "Twin timber footbridges cross foaming whitewater to a broken-roofed stone watermill. The wooden wheel groans lazily in the current.",
            passText: "Behind the loose millstone sits a forgotten miller's strongbox overflowing with old trade silver!",
            failText: "Loose floorboards rattle beneath your boots — bloated river-rats surge out of the dark gear-pit!",
            altLabel: "Search the old millstone pit",
            gold: 36, xp: 40, item: "health_potion",
            enemy: { name: "Giant Mill-Rat Pack", hp: 26, ac: 12, atk: 5, dmg: 6, xp: 48, gold: 28, biome: "thornwood" }
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#84cc16",
            waterPts: [[0.34, 0.58], [0.45, 0.78], [0.62, 0.24], [0.68, 0.46]],
            canopyPts: [[0.14, 0.16], [0.38, 0.14], [0.74, 0.14], [0.88, 0.58]]
          }
        }
      }
    },
    {
      id: "eh_kingsford",
      name: "Old Kingsford Crossing",
      biome: "emerald_heartland",
      legacyEncounterBiome: "thornwood",
      fxTheme: "forest",
      icon: "🌉",
      entryA: { quadId: "mw_eh_kingsford_nw", dir: "west" },
      exitB: { quadId: "mw_eh_kingsford_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_eh_kingsford_nw",
          name: "Old Kingsford • Ruined Tollhouse",
          img: "images/battlemaps/massive/emerald_heartland/eh_kingsford_nw.webp",
          spawn: { x: 6, y: 6 },
          exitSpots: { west: spot("west", 6), east: spot("east", 5), south: spot("south", 6) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_eh_kingsford_ne", "Oath-Stone Ring", "west"),
            south: ex("mw_eh_kingsford_sw", "Shattered Viaduct", "north")
          },
          poi: {
            id: "poi_eh_kingsford_nw",
            x: 9, y: 4, icon: "🏛️", title: "Ruined River Tollhouse",
            stat: "luck", skill: "Perception", dc: 11,
            intro: "The roofless stone cellar and wooden cart-scales of an old kingsroad tollhouse overlook the cerulean river bank.",
            passText: "You pry up a loose hearth-slate inside the cellar and uncover a dusty tin of bridge-toll silver!",
            failText: "The scales creak under your weight — a territorial bandit lurking among the barrels springs out!",
            altLabel: "Rummage through the cellar",
            gold: 30, xp: 36, item: "health_potion",
            enemy: { name: "Kingsroad Cutpurse", hp: 24, ac: 13, atk: 5, dmg: 6, xp: 45, gold: 26, biome: "thornwood" }
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#a3e635",
            waterPts: [[0.38, 0.72], [0.52, 0.86], [0.62, 0.92]],
            canopyPts: [[0.14, 0.16], [0.88, 0.18], [0.88, 0.68]]
          }
        },
        ne: {
          id: "mw_eh_kingsford_ne",
          name: "Old Kingsford • Oath-Stone Ring",
          img: "images/battlemaps/massive/emerald_heartland/eh_kingsford_ne.webp",
          spawn: { x: 6, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 8), south: spot("south", 8) },
          exits: {
            west: ex("mw_eh_kingsford_nw", "Ruined Tollhouse", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_eh_kingsford_se", "Smugglers' Ford", "north")
          },
          poi: {
            id: "poi_eh_kingsford_ne",
            x: 10, y: 4, icon: "🪨", title: "Oath-Stone Ring & Fallen Lantern",
            stat: "arcana", skill: "Arcana", dc: 12,
            intro: "Eight carved standing stones crown the mossy rise around a toppled brass road-lantern carpeted in golden leaves.",
            passText: "You decipher the warder's oath on the pillars — an old frontier boon fills your spirit and reveals a hidden purse!",
            failText: "The stones hum quietly; you pocket a tarnished silver brooch tangled beside the lantern base.",
            altLabel: "Inspect the carved pillar runes",
            gold: 26, xp: 42, healPct: 0.25, mpPct: 0.35, item: "mana_elixir"
          },
          fx: {
            effects: ["canopy", "birds", "leaves", "fireflies"],
            tint: "#fde047",
            canopyPts: [[0.14, 0.16], [0.88, 0.18], [0.88, 0.68]]
          }
        },
        sw: {
          id: "mw_eh_kingsford_sw",
          name: "Old Kingsford • Shattered Viaduct",
          img: "images/battlemaps/massive/emerald_heartland/eh_kingsford_sw.webp",
          spawn: { x: 5, y: 7 },
          exitSpots: { north: spot("north", 3), south: spot("south", 5), east: spot("east", 4) },
          exits: {
            north: ex("mw_eh_kingsford_nw", "Ruined Tollhouse", "south"),
            south: ex(null, "Back to Road", "north", { external: true, role: "entryA" }),
            east: ex("mw_eh_kingsford_se", "Smugglers' Ford", "west")
          },
          poi: {
            id: "poi_eh_kingsford_sw",
            x: 9, y: 4, icon: "🌉", title: "Shattered Viaduct Bridge",
            stat: "agility", skill: "Perception", dc: 12,
            intro: "Whitewater foams violently around the mossy broken piers of a collapsed viaduct right below the arched stone bridge.",
            passText: "Spotting a dry niche in the keystone wall, you fish out an old captain's oilskin satchel intact!",
            failText: "Loose stone slips — a river troll-hound splashes up from beneath the ruined span!",
            altLabel: "Check beneath the broken pier",
            gold: 34, xp: 42, item: "health_potion",
            enemy: { name: "Viaduct River-Stalker", hp: 28, ac: 13, atk: 5, dmg: 7, xp: 52, gold: 30, biome: "thornwood" }
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#38bdf8",
            waterPts: [[0.35, 0.22], [0.56, 0.56], [0.68, 0.72], [0.84, 0.84]],
            canopyPts: [[0.14, 0.16], [0.18, 0.34], [0.88, 0.56]]
          }
        },
        se: {
          id: "mw_eh_kingsford_se",
          name: "Old Kingsford • Smugglers' Ford",
          img: "images/battlemaps/massive/emerald_heartland/eh_kingsford_se.webp",
          spawn: { x: 8, y: 5 },
          exitSpots: { west: spot("west", 5), north: spot("north", 7), east: spot("east", 5) },
          exits: {
            west: ex("mw_eh_kingsford_sw", "Shattered Viaduct", "east"),
            north: ex("mw_eh_kingsford_ne", "Oath-Stone Ring", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_eh_kingsford_se",
            x: 7, y: 9, icon: "📦", title: "Willow Smugglers' Alcove",
            stat: "agility", skill: "Stealth", dc: 11,
            intro: "Stepping stones lead across the clear shallows to canvas-draped contraband crates tucked under weeping willows.",
            passText: "You slip across unseen, lifting a heavy pouch of customs coin and a pair of crisp tonics!",
            failText: "A crate drops onto gravel — a hired smuggler leaps out waving a shortblade!",
            altLabel: "Raid the draped crates",
            gold: 38, xp: 40, item: "health_potion",
            enemy: { name: "Willow Ford Smuggler", hp: 26, ac: 13, atk: 5, dmg: 6, xp: 48, gold: 32, biome: "thornwood" }
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#84cc16",
            waterPts: [[0.22, 0.72], [0.38, 0.66], [0.64, 0.78], [0.84, 0.84]],
            canopyPts: [[0.14, 0.16], [0.26, 0.82], [0.52, 0.78], [0.88, 0.54]]
          }
        }
      }
    },
    {
      id: "eh_sunken_abbey",
      name: "Sunken Abbey Commons",
      biome: "emerald_heartland",
      legacyEncounterBiome: "ruins",
      fxTheme: "ruins",
      icon: "⛪",
      entryA: { quadId: "mw_eh_sunken_abbey_nw", dir: "west" },
      exitB: { quadId: "mw_eh_sunken_abbey_se", dir: "south" },
      quads: {
        nw: {
          id: "mw_eh_sunken_abbey_nw",
          name: "Sunken Abbey • Cloister Garden",
          img: "images/battlemaps/massive/emerald_heartland/eh_sunken_abbey_nw.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), east: spot("east", 5), south: spot("south", 10) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_eh_sunken_abbey_ne", "Crypt Stairway", "west"),
            south: ex("mw_eh_sunken_abbey_sw", "Fallen Bell-Tower", "north")
          },
          poi: {
            id: "poi_eh_sunken_abbey_nw",
            x: 10, y: 5, icon: "⛲", title: "Cloister Fountain & Herb Beds",
            stat: "spirit", skill: "Herbalism", dc: 11,
            intro: "Lavender, sage, and rosemary thrive inside the ruined limestone cloister surrounding a clear mossy fountain.",
            passText: "You gather pristine abbey herbs and drink deeply from the cool basin — restoring your strength and vigor!",
            failText: "Most beds are overgrown, though a cool splash from the fountain leaves you refreshed.",
            altLabel: "Gather herbs & rest briefly",
            gold: 18, xp: 36, healPct: 0.45, mpPct: 0.30, item: "health_potion"
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "dust"],
            tint: "#fcd34d",
            waterPts: [[0.59, 0.49]],
            canopyPts: [[0.12, 0.16], [0.88, 0.16], [0.14, 0.82]]
          }
        },
        ne: {
          id: "mw_eh_sunken_abbey_ne",
          name: "Sunken Abbey • Crypt Stairway",
          img: "images/battlemaps/massive/emerald_heartland/eh_sunken_abbey_ne.webp",
          spawn: { x: 7, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 10), south: spot("south", 8) },
          exits: {
            west: ex("mw_eh_sunken_abbey_nw", "Cloister Garden", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_eh_sunken_abbey_se", "Abbey Fishpond", "north")
          },
          poi: {
            id: "poi_eh_sunken_abbey_ne",
            x: 12, y: 5, icon: "🕯️", title: "Abbey Crypt Stairway",
            stat: "luck", skill: "Perception", dc: 12,
            intro: "Flickering iron torch brackets frame worn stone stairs descending sharply beside toppled headstones.",
            passText: "From the landing niche you recover a tarnished silver reliquary untouched for generations!",
            failText: "Cold air billows upward — a skeletal abbey warden clatters up the stairs with a rusted halberd!",
            altLabel: "Inspect the stair landing",
            gold: 40, xp: 45, item: "mana_elixir",
            enemy: { name: "Abbey Crypt Warden", hp: 30, ac: 13, atk: 5, dmg: 7, xp: 56, gold: 34, biome: "ruins" }
          },
          fx: {
            effects: ["torches", "canopy", "birds", "leaves", "dust"],
            tint: "#fb923c",
            lightPts: [[0.59, 0.40], [0.59, 0.58]],
            canopyPts: [[0.14, 0.16], [0.88, 0.16], [0.88, 0.82]]
          }
        },
        sw: {
          id: "mw_eh_sunken_abbey_sw",
          name: "Sunken Abbey • Fallen Bell-Tower",
          img: "images/battlemaps/massive/emerald_heartland/eh_sunken_abbey_sw.webp",
          spawn: { x: 10, y: 4 },
          exitSpots: { north: spot("north", 10), east: spot("east", 5) },
          exits: {
            north: ex("mw_eh_sunken_abbey_nw", "Cloister Garden", "south"),
            east: ex("mw_eh_sunken_abbey_se", "Abbey Fishpond", "west")
          },
          poi: {
            id: "poi_eh_sunken_abbey_sw",
            x: 9, y: 7, icon: "🔔", title: "Cracked Bronze Bell & Tower Stump",
            stat: "might", skill: "Perception", dc: 12,
            intro: "A colossal verdigris-stained bronze bell lies sideways amidst fallen limestone blocks beside the shattered bell-tower.",
            passText: "Heaving the rotting yoke aside, you discover a monk's velvet offering sack tucked right inside the bell!",
            failText: "The bell clangs loudly across the ruins — startling a pair of ruin-haunting scavengers!",
            altLabel: "Search beneath the bronze bell",
            gold: 36, xp: 40, item: "health_potion",
            enemy: { name: "Bell-Tower Ghoul", hp: 28, ac: 13, atk: 5, dmg: 7, xp: 52, gold: 28, biome: "ruins" }
          },
          fx: {
            effects: ["canopy", "birds", "leaves", "dust"],
            tint: "#fcd34d",
            canopyPts: [[0.14, 0.16], [0.88, 0.16], [0.14, 0.82], [0.88, 0.82]]
          }
        },
        se: {
          id: "mw_eh_sunken_abbey_se",
          name: "Sunken Abbey • Saint's Fishpond",
          img: "images/battlemaps/massive/emerald_heartland/eh_sunken_abbey_se.webp",
          spawn: { x: 8, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 10), south: spot("south", 8) },
          exits: {
            west: ex("mw_eh_sunken_abbey_sw", "Fallen Bell-Tower", "east"),
            north: ex("mw_eh_sunken_abbey_ne", "Crypt Stairway", "south"),
            south: ex(null, "Road Onward", "north", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_eh_sunken_abbey_se",
            x: 11, y: 5, icon: "🪷", title: "Abbey Fishpond & Saint Statue",
            stat: "spirit", skill: "Perception", dc: 11,
            intro: "A serene mossy saint statue watches over a rectangular turquoise fishpond starred with floating white water-lilies.",
            passText: "Bright wishing coins gleam beneath the lily pads, and a gentle calm restores your party's spirit!",
            failText: "The statue stands silent, yet cool droplets and a stray silver piece glinting in the shallows reward your pause.",
            altLabel: "Check the saint's stone basin",
            gold: 28, xp: 36, healPct: 0.30, mpPct: 0.25
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#38bdf8",
            waterPts: [[0.55, 0.48], [0.62, 0.52], [0.69, 0.50], [0.62, 0.58]],
            canopyPts: [[0.08, 0.14], [0.28, 0.10], [0.90, 0.16], [0.14, 0.84], [0.92, 0.86]]
          }
        }
      }
    },

    // =========================================================================
    // 2. SHADOWFEN MARSHES
    // =========================================================================
    {
      id: "sf_lantern_basin",
      name: "Lantern-Causeway Basin",
      biome: "shadowfen",
      legacyEncounterBiome: "swamp",
      fxTheme: "swamp",
      icon: "🏮",
      entryA: { quadId: "mw_sf_lantern_basin_nw", dir: "west" },
      exitB: { quadId: "mw_sf_lantern_basin_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_sf_lantern_basin_nw",
          name: "Lantern Basin • Candle Stump Shrine",
          img: "images/battlemaps/massive/shadowfen/sf_lantern_basin_nw.webp",
          spawn: { x: 7, y: 6 },
          exitSpots: { west: spot("west", 7), east: spot("east", 7), south: spot("south", 11) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_sf_lantern_basin_ne", "Peat-Cutter Camp", "west"),
            south: ex("mw_sf_lantern_basin_sw", "Sunken Cargo Barge", "north")
          },
          poi: {
            id: "poi_sf_lantern_basin_nw",
            x: 11, y: 4, icon: "🕯️", title: "Hollowed Cypress Candle Shrine",
            stat: "spirit", skill: "Arcana", dc: 11,
            intro: "Warm candles ring a colossal hollowed cypress stump on a mossy islet above the glowing bogwater.",
            passText: "You honor the marsh wardens; the amber flame flares gently, granting clarity and a tucked alchemical draught!",
            failText: "The damp wax sputters, though a pouch of salt-rimmed silver sits beside the mossy roots.",
            altLabel: "Inspect the hollow stump",
            gold: 26, xp: 38, healPct: 0.25, mpPct: 0.35, item: "mana_elixir"
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores", "birds"],
            tint: "#4ade80",
            waterPts: [[0.22, 0.44], [0.38, 0.72], [0.78, 0.44], [0.76, 0.78]],
            lightPts: [[0.17, 0.58], [0.30, 0.49], [0.55, 0.28], [0.55, 0.44], [0.69, 0.28], [0.69, 0.44], [0.58, 0.73], [0.67, 0.73]]
          }
        },
        ne: {
          id: "mw_sf_lantern_basin_ne",
          name: "Lantern Basin • Peat-Cutter Camp",
          img: "images/battlemaps/massive/shadowfen/sf_lantern_basin_ne.webp",
          spawn: { x: 8, y: 6 },
          exitSpots: { west: spot("west", 7), north: spot("north", 10), south: spot("south", 11) },
          exits: {
            west: ex("mw_sf_lantern_basin_nw", "Candle Stump Shrine", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_sf_lantern_basin_se", "Lookout Gazebo", "north")
          },
          poi: {
            id: "poi_sf_lantern_basin_ne",
            x: 11, y: 4, icon: "⛏️", title: "Abandoned Peat-Cutter Camp",
            stat: "spirit", skill: "Survival", dc: 11,
            intro: "Stacked dark peat bales, rusted shovels, barrels, and a cold stone fire-ring sit deserted beneath glowing marsh lanterns.",
            passText: "You salvage dry torches, fresh alchemical oil, and a tin of peat-cutters' wages untouched by damp!",
            failText: "Disturbing the peat stacks rouses a mud-slicked mire crawler from beneath the crates!",
            altLabel: "Search the camp crates",
            gold: 30, xp: 38, item: "torch",
            enemy: { name: "Shadowfen Mire-Lurker", hp: 28, ac: 13, atk: 5, dmg: 7, xp: 52, gold: 28, biome: "swamp" }
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores"],
            tint: "#4ade80",
            waterPts: [[0.22, 0.44], [0.38, 0.74], [0.82, 0.46], [0.82, 0.78]],
            lightPts: [[0.17, 0.58], [0.30, 0.49], [0.57, 0.24], [0.65, 0.24], [0.58, 0.73], [0.67, 0.73]]
          }
        },
        sw: {
          id: "mw_sf_lantern_basin_sw",
          name: "Lantern Basin • Sunken Cargo Barge",
          img: "images/battlemaps/massive/shadowfen/sf_lantern_basin_sw.webp",
          spawn: { x: 9, y: 4 },
          exitSpots: { north: spot("north", 9), east: spot("east", 7) },
          exits: {
            north: ex("mw_sf_lantern_basin_nw", "Candle Stump Shrine", "south"),
            east: ex("mw_sf_lantern_basin_se", "Lookout Gazebo", "west")
          },
          poi: {
            id: "poi_sf_lantern_basin_sw",
            x: 8, y: 6, icon: "⛵", title: "Sunken Lantern Cargo Barge",
            stat: "might", skill: "Survival", dc: 12,
            intro: "A listing timber barge rests tangled in reeds beside a rotting dock. A lone warm lantern still gleams above floating crates.",
            passText: "Bracing on the dock pilings, you haul up a pitch-sealed merchant lockbox packed with gold!",
            failText: "The hull cracks beneath your boot — pale swamp ghouls drag themselves up from the murky stern!",
            altLabel: "Haul up the floating cargo",
            gold: 38, xp: 42, item: "health_potion",
            enemy: { name: "Drowned Barge-Hand", hp: 30, ac: 13, atk: 5, dmg: 7, xp: 56, gold: 32, biome: "swamp" }
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores"],
            tint: "#4ade80",
            waterPts: [[0.24, 0.48], [0.28, 0.72], [0.68, 0.34], [0.68, 0.82]],
            lightPts: [[0.45, 0.06], [0.55, 0.06], [0.44, 0.30], [0.56, 0.30], [0.53, 0.48], [0.73, 0.47]]
          }
        },
        se: {
          id: "mw_sf_lantern_basin_se",
          name: "Lantern Basin • Lookout Gazebo",
          img: "images/battlemaps/massive/shadowfen/sf_lantern_basin_se.webp",
          spawn: { x: 8, y: 6 },
          exitSpots: { west: spot("west", 7), north: spot("north", 9), east: spot("east", 6) },
          exits: {
            west: ex("mw_sf_lantern_basin_sw", "Sunken Cargo Barge", "east"),
            north: ex("mw_sf_lantern_basin_ne", "Peat-Cutter Camp", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_sf_lantern_basin_se",
            x: 10, y: 6, icon: "🏮", title: "Hexagonal Marsh Lookout Gazebo",
            stat: "luck", skill: "Perception", dc: 11,
            intro: "Lanterns glow softly around an elevated hexagonal watch-platform lashed with thick ropes and stacked barrels.",
            passText: "Inside the ranger's oil-cloth locker you find spare lanterns, potions, and a tidy route-warden purse!",
            failText: "A loose slat snaps shut on empty tins, though a small healing vial remains tucked in the rafters.",
            altLabel: "Check the lookout locker",
            gold: 28, xp: 38, item: "health_potion"
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores", "birds"],
            tint: "#4ade80",
            waterPts: [[0.22, 0.44], [0.36, 0.78], [0.68, 0.28], [0.78, 0.78]],
            lightPts: [[0.30, 0.46], [0.49, 0.60], [0.68, 0.50], [0.76, 0.52], [0.92, 0.52]]
          }
        }
      }
    },
    {
      id: "sf_blackreed",
      name: "Blackreed Archipelago",
      biome: "shadowfen",
      legacyEncounterBiome: "swamp",
      fxTheme: "swamp",
      icon: "🪷",
      entryA: { quadId: "mw_sf_blackreed_nw", dir: "north" },
      exitB: { quadId: "mw_sf_blackreed_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_sf_blackreed_nw",
          name: "Blackreed • Mud-Hillock Camp",
          img: "images/battlemaps/massive/shadowfen/sf_blackreed_nw.webp",
          spawn: { x: 11, y: 4 },
          exitSpots: { north: landing(11,3,11,4), east: spot("east", 6), south: spot("south", 11) },
          exits: {
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            east: ex("mw_sf_blackreed_ne", "Basalt Obelisk", "west"),
            south: ex("mw_sf_blackreed_sw", "Sunken Boat-Shed", "north")
          },
          poi: {
            id: "poi_sf_blackreed_nw",
            x: 11, y: 4, icon: "🔥", title: "Mud-Hillock Trapper Camp",
            stat: "spirit", skill: "Survival", dc: 11,
            intro: "Drying racks, clay jars, and warm glowing lantern posts surround a cold stone campfire pit high above the flooded marsh.",
            passText: "You gather dried medicinal bog-reeds, coins from a wax-sealed jar, and recover a spare healing draught!",
            failText: "The jars hold murky brine, though a few dry bandages and silver bits remain under the table.",
            altLabel: "Search the drying racks & jars",
            gold: 26, xp: 36, item: "health_potion"
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores"],
            tint: "#4ade80",
            waterPts: [[0.24, 0.44], [0.42, 0.78], [0.82, 0.44], [0.80, 0.78]],
            lightPts: [[0.30, 0.47], [0.57, 0.24], [0.65, 0.24], [0.58, 0.73], [0.67, 0.73]]
          }
        },
        ne: {
          id: "mw_sf_blackreed_ne",
          name: "Blackreed • Tilted Basalt Obelisk",
          img: "images/battlemaps/massive/shadowfen/sf_blackreed_ne.webp",
          spawn: { x: 9, y: 8 },
          exitSpots: { west: landing(8,8,9,8), south: spot("south", 11) },
          exits: {
            west: ex("mw_sf_blackreed_nw", "Mud-Hillock Camp", "east"),
            south: ex("mw_sf_blackreed_se", "Toadstool Rune-Ring", "north")
          },
          poi: {
            id: "poi_sf_blackreed_ne",
            x: 9, y: 7, icon: "🗿", title: "Tilted Black Basalt Obelisk",
            stat: "arcana", skill: "Arcana", dc: 12,
            intro: "A tall rune-etched black monolith leans crookedly out of ringed standing stones in the misty emerald channel.",
            passText: "Translating the drowned cipher unlocks an arcane surge — replenishing mana and yielding a forgotten coin offering!",
            failText: "Your touch ripples the dark water — a mist-woven swamp shade rises to challenge the trespasser!",
            altLabel: "Trace the carved runes",
            gold: 36, xp: 46, mpPct: 0.45, item: "mana_elixir",
            enemy: { name: "Bog-Rune Shade", hp: 30, ac: 13, atk: 5, dmg: 7, xp: 58, gold: 32, biome: "swamp" }
          },
          fx: {
            effects: ["water", "mist", "fireflies", "spores", "arcane"],
            tint: "#4ade80",
            waterPts: [[0.22, 0.44], [0.64, 0.42], [0.82, 0.54], [0.38, 0.80]],
            crystalPts: [[0.62, 0.36], [0.62, 0.48]]
          }
        },
        sw: {
          id: "mw_sf_blackreed_sw",
          name: "Blackreed • Sunken Boat-Shed",
          img: "images/battlemaps/massive/shadowfen/sf_blackreed_sw.webp",
          spawn: { x: 8, y: 6 },
          exitSpots: { north: spot("north", 11), south: spot("south", 3), east: spot("east", 6) },
          exits: {
            north: ex("mw_sf_blackreed_nw", "Mud-Hillock Camp", "south"),
            south: ex(null, "Back to Road", "north", { external: true, role: "entryA" }),
            east: ex("mw_sf_blackreed_se", "Toadstool Rune-Ring", "west")
          },
          poi: {
            id: "poi_sf_blackreed_sw",
            x: 8, y: 5, icon: "⚓", title: "Sunken Timber Boat-Shed",
            stat: "agility", skill: "Perception", dc: 11,
            intro: "Broken pilings, sagging roof slats, and hanging wicker eel-traps stretch above the dark marsh channel.",
            passText: "You pull up a heavy brass-buckled satchel tangled in one of the old eel-traps!",
            failText: "A plank snaps underfoot — startling a venomous bog viper curled inside the rope coils!",
            altLabel: "Inspect the hanging eel-traps",
            gold: 32, xp: 38, item: "health_potion",
            enemy: { name: "Blackreed Viper Brood", hp: 26, ac: 13, atk: 5, dmg: 6, xp: 48, gold: 26, biome: "swamp" }
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores"],
            tint: "#4ade80",
            waterPts: [[0.24, 0.44], [0.48, 0.74], [0.78, 0.36], [0.82, 0.78]],
            lightPts: [[0.29, 0.71], [0.74, 0.50], [0.94, 0.50]]
          }
        },
        se: {
          id: "mw_sf_blackreed_se",
          name: "Blackreed • Toadstool Rune-Ring",
          img: "images/battlemaps/massive/shadowfen/sf_blackreed_se.webp",
          spawn: { x: 10, y: 6 },
          exitSpots: { west: landing(8,7,9,7), north: landing(10,4,10,5), east: spot("east", 7) },
          exits: {
            west: ex("mw_sf_blackreed_sw", "Sunken Boat-Shed", "east"),
            north: ex("mw_sf_blackreed_ne", "Basalt Obelisk", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_sf_blackreed_se",
            x: 11, y: 5, icon: "🍄", title: "Glowing Toadstool Rune-Ring",
            stat: "spirit", skill: "Herbalism", dc: 12,
            intro: "Luminous pale-green toadstools glow vividly around a carved flat stone tablet draped in ancient roots.",
            passText: "You harvest potent glowing spores safely and decipher an old bog-healer's cache tucked beneath the slab!",
            failText: "A puff of sharp spores stings your eyes, yet you still pocket two bright glowcaps and stray coin.",
            altLabel: "Harvest the luminous spores",
            gold: 28, xp: 44, item: "glowcap_spores"
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores"],
            tint: "#86efac",
            waterPts: [[0.26, 0.42], [0.34, 0.76], [0.82, 0.42], [0.78, 0.78]],
            lightPts: [[0.62, 0.45], [0.94, 0.50], [0.94, 0.62]]
          }
        }
      }
    },
    {
      id: "sf_greenflame",
      name: "Greenflame Vault Grounds",
      biome: "shadowfen",
      legacyEncounterBiome: "swamp",
      fxTheme: "swamp",
      icon: "🟢",
      entryA: { quadId: "mw_sf_greenflame_nw", dir: "west" },
      exitB: { quadId: "mw_sf_greenflame_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_sf_greenflame_nw",
          name: "Greenflame • Overturned Wagon",
          img: "images/battlemaps/massive/shadowfen/sf_greenflame_nw.webp",
          spawn: { x: 6, y: 6 },
          exitSpots: { west: spot("west", 7), north: spot("north", 5), east: spot("east", 7), south: spot("south", 10) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            east: ex("mw_sf_greenflame_ne", "Marsh Gas Vents", "west"),
            south: ex("mw_sf_greenflame_sw", "Cyclopean Gateway", "north")
          },
          poi: {
            id: "poi_sf_greenflame_nw",
            x: 11, y: 5, icon: "🛞", title: "Overturned Merchant Wagon",
            stat: "luck", skill: "Perception", dc: 11,
            intro: "Moss wraps the splintered wheels and spilled barrels of an old trader wagon perched on a cypress-root mound.",
            passText: "Under the overturned sideboard rests a dry leather lockbox packed with road-gold and a tonic!",
            failText: "Something hisses from under the broken axle — a hungry fen-hound lunges out!",
            altLabel: "Search the wrecked wagon",
            gold: 34, xp: 38, item: "health_potion",
            enemy: { name: "Fen-Hound Scavenger", hp: 28, ac: 13, atk: 5, dmg: 7, xp: 52, gold: 28, biome: "swamp" }
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores"],
            tint: "#4ade80",
            waterPts: [[0.22, 0.44], [0.38, 0.76], [0.62, 0.22], [0.82, 0.44]],
            lightPts: [[0.17, 0.58], [0.30, 0.47], [0.94, 0.50], [0.94, 0.62]]
          }
        },
        ne: {
          id: "mw_sf_greenflame_ne",
          name: "Greenflame • Marsh Gas Vents",
          img: "images/battlemaps/massive/shadowfen/sf_greenflame_ne.webp",
          spawn: { x: 7, y: 6 },
          exitSpots: { west: spot("west", 7), south: spot("south", 10) },
          exits: {
            west: ex("mw_sf_greenflame_nw", "Overturned Wagon", "east"),
            south: ex("mw_sf_greenflame_se", "Greenflame Vault Lid", "north")
          },
          poi: {
            id: "poi_sf_greenflame_ne",
            x: 11, y: 5, icon: "💨", title: "Bubbling Marsh Gas Vents",
            stat: "arcana", skill: "Survival", dc: 12,
            intro: "Steaming olive vents bubble softly beneath pale swirling mist, rimmed with bright luminous moss.",
            passText: "Carefully staying upwind, you skim gleaming alchemical oil and glowing moss crystals from the vent rims!",
            failText: "A warm belch of swamp gas coughs out — still, you manage to cork a flask of volatile oil!",
            altLabel: "Skim the mineral rims",
            gold: 24, xp: 40, item: "alchemical_oil"
          },
          fx: {
            effects: ["water", "torches", "mist", "spores", "fireflies"],
            tint: "#a3e635",
            waterPts: [[0.22, 0.44], [0.62, 0.45], [0.80, 0.48], [0.36, 0.78]],
            lightPts: [[0.17, 0.58], [0.30, 0.47], [0.62, 0.46]]
          }
        },
        sw: {
          id: "mw_sf_greenflame_sw",
          name: "Greenflame • Cyclopean Gateway",
          img: "images/battlemaps/massive/shadowfen/sf_greenflame_sw.webp",
          spawn: { x: 7, y: 5 },
          exitSpots: { north: spot("north", 5), east: spot("east", 7) },
          exits: {
            north: ex("mw_sf_greenflame_nw", "Overturned Wagon", "south"),
            east: ex("mw_sf_greenflame_se", "Greenflame Vault Lid", "west")
          },
          poi: {
            id: "poi_sf_greenflame_sw",
            x: 7, y: 5, icon: "🏛️", title: "Sunken Cyclopean Gateway",
            stat: "might", skill: "Perception", dc: 12,
            intro: "Moss and glowing emerald fungi cling to an ancient towering stone archway tilted deep into the peat causeway.",
            passText: "Behind a loose carved keystone sits a dry reliquary alcove holding old gilded coins and a scroll!",
            failText: "Stone dust cascades from the arch — a moss-bound stone sentinel stirs beside the pillar!",
            altLabel: "Examine the archway keystone",
            gold: 40, xp: 46, item: "mana_elixir",
            enemy: { name: "Moss-Bound Sentinel", hp: 34, ac: 14, atk: 6, dmg: 7, xp: 62, gold: 34, biome: "swamp" }
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores"],
            tint: "#4ade80",
            waterPts: [[0.22, 0.50], [0.68, 0.28], [0.72, 0.76]],
            lightPts: [[0.29, 0.23], [0.58, 0.49], [0.58, 0.62], [0.94, 0.50]]
          }
        },
        se: {
          id: "mw_sf_greenflame_se",
          name: "Greenflame • Vault Sanctuary",
          img: "images/battlemaps/massive/shadowfen/sf_greenflame_se.webp",
          spawn: { x: 7, y: 5 },
          exitSpots: { west: spot("west", 7), north: landing(5,4,5,5), east: spot("east", 7) },
          exits: {
            west: ex("mw_sf_greenflame_sw", "Cyclopean Gateway", "east"),
            north: ex("mw_sf_greenflame_ne", "Marsh Gas Vents", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_sf_greenflame_se",
            x: 9, y: 4, icon: "🟢", title: "Greenflame Vault Lid",
            stat: "arcana", skill: "Arcana", dc: 13,
            intro: "Four braziers burning pale green encircle an immense circular rune-carved vault lid half-submerged in clear emerald bogwater.",
            passText: "Aligning the outer rune-dial opens a hidden offering drawer overflowing with ancient emerald-era gold & arcane power!",
            failText: "The greenflame braziers flare tall — a guardian wisp-knight coalesces above the ancient seal!",
            altLabel: "Test the ancient vault seal",
            gold: 52, xp: 60, healPct: 0.35, mpPct: 0.45, item: "mana_elixir",
            enemy: { name: "Greenflame Vault Guardian", hp: 38, ac: 14, atk: 6, dmg: 8, xp: 75, gold: 48, biome: "swamp" }
          },
          fx: {
            effects: ["water", "torches", "mist", "fireflies", "spores", "arcane"],
            tint: "#4ade80",
            waterPts: [[0.22, 0.44], [0.50, 0.68], [0.72, 0.34], [0.76, 0.78]],
            lightPts: [[0.50, 0.47], [0.40, 0.66], [0.60, 0.66], [0.50, 0.83], [0.30, 0.47], [0.94, 0.50]],
            crystalPts: [[0.50, 0.47], [0.40, 0.66], [0.60, 0.66], [0.50, 0.83]]
          }
        }
      }
    },

    // =========================================================================
    // 3. HIGHLAND MOORS & COAST
    // =========================================================================
    {
      id: "hm_windscar",
      name: "Windscar Cliffside Headland",
      biome: "highland_moors",
      legacyEncounterBiome: "cliffs",
      fxTheme: "coast",
      icon: "🌊",
      entryA: { quadId: "mw_hm_windscar_nw", dir: "west" },
      exitB: { quadId: "mw_hm_windscar_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_hm_windscar_nw",
          name: "Windscar • Shepherd's Cairns",
          img: "images/battlemaps/massive/highland_moors/hm_windscar_nw.webp",
          spawn: { x: 6, y: 5 },
          exitSpots: { west: spot("west", 4), east: spot("east", 6), south: spot("south", 9) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_hm_windscar_ne", "Coastal Watch-Arch", "west"),
            south: ex("mw_hm_windscar_sw", "Abandoned Bothy", "north")
          },
          poi: {
            id: "poi_hm_windscar_nw",
            x: 9, y: 4, icon: "🪨", title: "Ancient Slate Cairns & Sheepfold",
            stat: "spirit", skill: "Survival", dc: 11,
            intro: "Stacked gray slate cairns and mossy dry-stone sheepfold walls shelter a wind-scoured pocket beneath the crags.",
            passText: "Tucked beneath a dry slate capstone rests a shepherd's tin packed with old coastal coin and warming oil!",
            failText: "Loose slate tumbles down the bank — a hungry moorland crag-stalker springs from the heather!",
            altLabel: "Search beneath the cairn stones",
            gold: 28, xp: 36, item: "alchemical_oil",
            enemy: { name: "Highland Crag-Stalker", hp: 28, ac: 13, atk: 5, dmg: 7, xp: 52, gold: 28, biome: "cliffs" }
          },
          fx: {
            effects: ["birds", "mist", "dust"],
            tint: "#d6d3d1"
          }
        },
        ne: {
          id: "mw_hm_windscar_ne",
          name: "Windscar • Coastal Watch-Arch",
          img: "images/battlemaps/massive/highland_moors/hm_windscar_ne.webp",
          spawn: { x: 6, y: 5 },
          exitSpots: { west: spot("west", 4), north: spot("north", 11), south: spot("south", 8) },
          exits: {
            west: ex("mw_hm_windscar_nw", "Shepherd's Cairns", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_hm_windscar_se", "Shipwreck Tide-Cove", "north")
          },
          poi: {
            id: "poi_hm_windscar_ne",
            x: 12, y: 5, icon: "🏛️", title: "Shattered Coastal Watch-Arch",
            stat: "luck", skill: "Perception", dc: 12,
            intro: "A weathered stone watch-archway stands defiantly atop the sea cliff above foaming slate-blue breakers.",
            passText: "Spotting a loose keystone niche facing the sea, you recover a beacon-keeper's purse and dry salt crystals!",
            failText: "Cold sea-spray blurs your footing, though you still salvage stray silver tucked among the fallen blocks.",
            altLabel: "Inspect the ruined watch-arch",
            gold: 30, xp: 40, item: "sea_salt"
          },
          fx: {
            effects: ["water", "birds", "mist"],
            tint: "#93c5fd",
            waterPts: [[0.84, 0.14], [0.90, 0.34], [0.92, 0.56], [0.92, 0.78], [0.82, 0.90]]
          }
        },
        sw: {
          id: "mw_hm_windscar_sw",
          name: "Windscar • Abandoned Bothy",
          img: "images/battlemaps/massive/highland_moors/hm_windscar_sw.webp",
          spawn: { x: 9, y: 4 },
          exitSpots: { north: spot("north", 9), east: spot("east", 6) },
          exits: {
            north: ex("mw_hm_windscar_nw", "Shepherd's Cairns", "south"),
            east: ex("mw_hm_windscar_se", "Shipwreck Tide-Cove", "west")
          },
          poi: {
            id: "poi_hm_windscar_sw",
            x: 7, y: 6, icon: "🏚️", title: "Abandoned Highland Bothy & Tarn",
            stat: "spirit", skill: "Survival", dc: 11,
            intro: "Roofless dry-stone walls, a cold peat hearth, and soggy wool-crates overlook a calm slate-blue highland tarn.",
            passText: "Inside the chimney shelf sits a sealed traveller's flask and a dry leather pouch of Highland coin!",
            failText: "The damp crates hold little but salt-stained rope, yet the quiet shelter eases your road-weariness.",
            altLabel: "Rummage through the cold hearth",
            gold: 26, xp: 36, healPct: 0.30, item: "health_potion"
          },
          fx: {
            effects: ["water", "birds", "mist"],
            tint: "#94a3b8",
            waterPts: [[0.47, 0.43], [0.49, 0.46]]
          }
        },
        se: {
          id: "mw_hm_windscar_se",
          name: "Windscar • Shipwreck Tide-Cove",
          img: "images/battlemaps/massive/highland_moors/hm_windscar_se.webp",
          spawn: { x: 8, y: 4 },
          exitSpots: { west: spot("west", 4), north: spot("north", 9), east: spot("east", 7) },
          exits: {
            west: ex("mw_hm_windscar_sw", "Abandoned Bothy", "east"),
            north: ex("mw_hm_windscar_ne", "Coastal Watch-Arch", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_hm_windscar_se",
            x: 11, y: 7, icon: "⚓", title: "Shipwreck Cove & Sea-Cave",
            stat: "agility", skill: "Perception", dc: 12,
            intro: "Bleached hull-ribs jut out of foaming turquoise surf beneath a shadowed sea-cave lined with wet driftwood barrels.",
            passText: "You pry open the captain's tarred sea-chest before the next wave rolls in — rich with silver and sea salt!",
            failText: "Boots skid across wet kelp — a sharp-eyed tide-cave smuggler leaps out from behind the barrels!",
            altLabel: "Search the shipwreck ribs",
            gold: 40, xp: 46, item: "sea_salt",
            enemy: { name: "Tide-Cave Smuggler", hp: 32, ac: 13, atk: 5, dmg: 7, xp: 58, gold: 34, biome: "cliffs" }
          },
          fx: {
            effects: ["water", "birds", "mist"],
            tint: "#7dd3fc",
            waterPts: [[0.14, 0.92], [0.36, 0.88], [0.56, 0.84], [0.74, 0.88], [0.90, 0.86]]
          }
        }
      }
    },
    {
      id: "hm_cairnloch",
      name: "Standing Stones of Cairnloch",
      biome: "highland_moors",
      legacyEncounterBiome: "cliffs",
      fxTheme: "coast",
      icon: "🗿",
      entryA: { quadId: "mw_hm_cairnloch_nw", dir: "west" },
      exitB: { quadId: "mw_hm_cairnloch_se", dir: "south" },
      quads: {
        nw: {
          id: "mw_hm_cairnloch_nw",
          name: "Cairnloch • Timber Jetty",
          img: "images/battlemaps/massive/highland_moors/hm_cairnloch_nw.webp",
          spawn: { x: 8, y: 7 },
          exitSpots: { north: spot("north", 4), west: spot("west", 4), east: spot("east", 6), south: spot("south", 9) },
          exits: {
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_hm_cairnloch_ne", "Turf Labyrinth", "west"),
            south: ex("mw_hm_cairnloch_sw", "Standing-Stone Circle", "north")
          },
          poi: {
            id: "poi_hm_cairnloch_nw",
            x: 11, y: 4, icon: "🚣", title: "Cairnloch Jetty & Rowboat",
            stat: "luck", skill: "Perception", dc: 11,
            intro: "A weathered timber jetty juts into the still slate-blue loch with coiled mooring ropes and an empty rowboat bumping the planks.",
            passText: "Beneath the boat's damp bow-bench sits a waxed parcel of silver coins and a fresh tonic!",
            failText: "The oars are splintered and the tackle empty, though a couple of bright coins glint between pebbles.",
            altLabel: "Check the moored rowboat",
            gold: 28, xp: 36, item: "health_potion"
          },
          fx: {
            effects: ["water", "birds", "mist"],
            tint: "#60a5fa",
            waterPts: [[0.46, 0.14], [0.74, 0.14], [0.84, 0.24], [0.68, 0.34]]
          }
        },
        ne: {
          id: "mw_hm_cairnloch_ne",
          name: "Cairnloch • Turf Labyrinth",
          img: "images/battlemaps/massive/highland_moors/hm_cairnloch_ne.webp",
          spawn: { x: 7, y: 6 },
          exitSpots: { west: spot("west", 4), south: spot("south", 8) },
          exits: {
            west: ex("mw_hm_cairnloch_nw", "Timber Jetty", "east"),
            south: ex("mw_hm_cairnloch_se", "Overhang Cart Camp", "north")
          },
          poi: {
            id: "poi_hm_cairnloch_ne",
            x: 11, y: 5, icon: "🌀", title: "Ancient Spiral-Stone Labyrinth",
            stat: "arcana", skill: "Arcana", dc: 12,
            intro: "Concentric low turf-and-slate rings spiral cleanly around a flat rune-etched boulder overlooking the chilly loch cliffs.",
            passText: "Walking the true spiral wakes a faint silver hum — replenishing your spirit and revealing hidden runed shards!",
            failText: "A cold mist rises from the loch edge — a weeping kelpie shade coalesces over the spiral stone!",
            altLabel: "Walk straight to the center boulder",
            gold: 34, xp: 48, mpPct: 0.35, item: "runed_shards",
            enemy: { name: "Loch Kelpie Shade", hp: 32, ac: 13, atk: 5, dmg: 7, xp: 60, gold: 32, biome: "cliffs" }
          },
          fx: {
            effects: ["water", "birds", "mist", "arcane"],
            tint: "#a5b4fc",
            waterPts: [[0.50, 0.08], [0.88, 0.14], [0.94, 0.44], [0.92, 0.72]],
            crystalPts: [[0.62, 0.43]]
          }
        },
        sw: {
          id: "mw_hm_cairnloch_sw",
          name: "Cairnloch • Standing-Stone Circle",
          img: "images/battlemaps/massive/highland_moors/hm_cairnloch_sw.webp",
          spawn: { x: 9, y: 4 },
          exitSpots: { north: spot("north", 9), east: spot("east", 6) },
          exits: {
            north: ex("mw_hm_cairnloch_nw", "Timber Jetty", "south"),
            east: ex("mw_hm_cairnloch_se", "Overhang Cart Camp", "west")
          },
          poi: {
            id: "poi_hm_cairnloch_sw",
            x: 9, y: 6, icon: "🗿", title: "Double Standing-Stone Ring",
            stat: "arcana", skill: "Arcana", dc: 12,
            intro: "Two concentric rings of towering weathered standing stones frame a wildflower-dusted slate altar slab.",
            passText: "Tracing the lichen-covered equinox glyphs draws down calm starlight — restoring HP, MP, and revealing a mana elixir!",
            failText: "The heavy pillars stay silent, yet wild herbs and a glint of traveler silver rest beside the altar.",
            altLabel: "Touch the central altar slab",
            gold: 30, xp: 46, healPct: 0.30, mpPct: 0.40, item: "mana_elixir"
          },
          fx: {
            effects: ["birds", "mist", "arcane", "fireflies"],
            tint: "#c4b5fd",
            crystalPts: [[0.50, 0.50]]
          }
        },
        se: {
          id: "mw_hm_cairnloch_se",
          name: "Cairnloch • Overhang Cart Camp",
          img: "images/battlemaps/massive/highland_moors/hm_cairnloch_se.webp",
          spawn: { x: 9, y: 7 },
          exitSpots: { north: spot("north", 9), west: spot("west", 4), south: spot("south", 9) },
          exits: {
            north: ex("mw_hm_cairnloch_ne", "Turf Labyrinth", "south"),
            west: ex("mw_hm_cairnloch_sw", "Standing-Stone Circle", "east"),
            south: ex(null, "Road Onward", "north", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_hm_cairnloch_se",
            x: 8, y: 5, icon: "🏕️", title: "Granite Overhang Cart Shelter",
            stat: "spirit", skill: "Survival", dc: 11,
            intro: "A broad mossy granite shelf shelters a broken wooden cart, stacked firewood, and a cold campfire ring beside a bubbling burn.",
            passText: "Under dry canvas beside the axle you discover a spare torch, iron ore ingots, and a neat stash of silver!",
            failText: "Damp ashes yield little, though fresh water from the burn lifts your spirits.",
            altLabel: "Search the broken cart",
            gold: 28, xp: 38, healPct: 0.25, item: "torch"
          },
          fx: {
            effects: ["water", "birds", "mist", "fireflies"],
            tint: "#7dd3fc",
            waterPts: [[0.61, 0.34], [0.63, 0.45], [0.56, 0.56], [0.42, 0.59]]
          }
        }
      }
    },
    {
      id: "hm_smugglers_bay",
      name: "Smugglers' Shingle Bay",
      biome: "highland_moors",
      legacyEncounterBiome: "cliffs",
      fxTheme: "coast",
      icon: "⚓",
      entryA: { quadId: "mw_hm_smugglers_bay_sw", dir: "west" },
      exitB: { quadId: "mw_hm_smugglers_bay_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_hm_smugglers_bay_nw",
          name: "Smugglers' Bay • Cliff Winch Yard",
          img: "images/battlemaps/massive/highland_moors/hm_smugglers_bay_nw.webp",
          spawn: { x: 7, y: 5 },
          exitSpots: { west: spot("west", 4), north: spot("north", 11), south: spot("south", 8) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            south: ex("mw_hm_smugglers_bay_sw", "Shingle Alcove", "north")
          },
          poi: {
            id: "poi_hm_smugglers_bay_nw",
            x: 12, y: 6, icon: "🏗️", title: "Cliffside Cargo Winch Crane",
            stat: "might", skill: "Perception", dc: 12,
            intro: "A stout wooden cargo winch with coiled hemp rope and dangling pulley hook juts over the foaming eastern sea cliff.",
            passText: "Cranking the ratchet gently brings up a barnacled sea-crate packed with trade coin and alchemical oil!",
            failText: "The winch chain screeches across iron — alerting a cliff-top lookout skulking beside the shed!",
            altLabel: "Turn the heavy winch wheel",
            gold: 36, xp: 44, item: "alchemical_oil",
            enemy: { name: "Winch-Yard Buccaneer", hp: 32, ac: 13, atk: 5, dmg: 7, xp: 58, gold: 32, biome: "cliffs" }
          },
          fx: {
            effects: ["water", "birds", "mist"],
            tint: "#7dd3fc",
            waterPts: [[0.84, 0.14], [0.90, 0.36], [0.92, 0.62], [0.84, 0.88]]
          }
        },
        ne: {
          id: "mw_hm_smugglers_bay_ne",
          name: "Smugglers' Bay • Sea-Cave Inlet",
          img: "images/battlemaps/massive/highland_moors/hm_smugglers_bay_ne.webp",
          spawn: { x: 7, y: 5 },
          exitSpots: { north: spot("north", 11), south: spot("south", 8) },
          exits: {
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_hm_smugglers_bay_se", "Stone Breakwater", "north")
          },
          poi: {
            id: "poi_hm_smugglers_bay_ne",
            x: 10, y: 6, icon: "🕳️", title: "Barnacled Sea-Cave Inlet",
            stat: "agility", skill: "Stealth", dc: 12,
            intro: "Wet footprints lead straight between iron mooring rings into a shadowed sea-cavern washed by cold foaming tide.",
            passText: "Slipping silently along the dry ledge, you lift a waterproof smuggler's oilskin purse untouched!",
            failText: "A loose stone splashes into the tide-pool — two cutthroats rush out from the cavern gloom!",
            altLabel: "Step into the dark sea-cave",
            gold: 38, xp: 46, item: "sea_salt",
            enemy: { name: "Sea-Cave Cutthroat", hp: 34, ac: 13, atk: 6, dmg: 7, xp: 62, gold: 36, biome: "cliffs" }
          },
          fx: {
            effects: ["water", "birds", "mist"],
            tint: "#60a5fa",
            waterPts: [[0.84, 0.14], [0.90, 0.42], [0.88, 0.72], [0.64, 0.80]]
          }
        },
        sw: {
          id: "mw_hm_smugglers_bay_sw",
          name: "Smugglers' Bay • Shingle Alcove",
          img: "images/battlemaps/massive/highland_moors/hm_smugglers_bay_sw.webp",
          spawn: { x: 10, y: 7 },
          exitSpots: { north: spot("north", 9), west: spot("west", 8), east: spot("east", 7) },
          exits: {
            north: ex("mw_hm_smugglers_bay_nw", "Cliff Winch Yard", "south"),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_hm_smugglers_bay_se", "Stone Breakwater", "west")
          },
          poi: {
            id: "poi_hm_smugglers_bay_sw",
            x: 7, y: 5, icon: "🛢️", title: "Smugglers' Barrel Alcove",
            stat: "luck", skill: "Stealth", dc: 11,
            intro: "Oak barrels, lashed canvas crates, and driftwood oars lie tucked inside a sandy alcove beside a cold stone fire-ring.",
            passText: "You pry the false lid off a spice barrel and scoop out bright foreign coins and a fine healing draught!",
            failText: "Most barrels hold pickled herring, though a neat handful of loose coins turns up beside the fire-ring.",
            altLabel: "Inspect the lashed barrels",
            gold: 30, xp: 38, item: "health_potion"
          },
          fx: {
            effects: ["water", "birds", "mist"],
            tint: "#38bdf8",
            waterPts: [[0.16, 0.90], [0.42, 0.88], [0.68, 0.86], [0.90, 0.86]]
          }
        },
        se: {
          id: "mw_hm_smugglers_bay_se",
          name: "Smugglers' Bay • Stone Breakwater",
          img: "images/battlemaps/massive/highland_moors/hm_smugglers_bay_se.webp",
          spawn: { x: 8, y: 5 },
          exitSpots: { west: spot("west", 8), north: spot("north", 8), east: spot("east", 2) },
          exits: {
            west: ex("mw_hm_smugglers_bay_sw", "Shingle Alcove", "east"),
            north: ex("mw_hm_smugglers_bay_ne", "Sea-Cave Inlet", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_hm_smugglers_bay_se",
            x: 10, y: 7, icon: "⛵", title: "Breakwater Pier & Moored Skiff",
            stat: "luck", skill: "Perception", dc: 11,
            intro: "A crumbling stone breakwater protects calm harbor shallows where coiled nets and a wooden skiff bob beside wet stairs.",
            passText: "Stashed beneath the breakwater's dry cargo tarp sits a sealed pouch of port-silver and sea salt!",
            failText: "Tangled fishing nets yield only damp driftwood, plus a few tarnished coins dropped along the pier.",
            altLabel: "Search the breakwater pier",
            gold: 28, xp: 38, item: "sea_salt"
          },
          fx: {
            effects: ["water", "birds", "mist"],
            tint: "#38bdf8",
            waterPts: [[0.24, 0.90], [0.54, 0.86], [0.74, 0.68], [0.88, 0.84]]
          }
        }
      }
    },

    // =========================================================================
    // 4. IRONREACH PEAKS & CRAGS
    // =========================================================================
    {
      id: "ir_anvilpass",
      name: "Anvilpass Switchbacks",
      biome: "ironreach",
      legacyEncounterBiome: "ruins",
      fxTheme: "mountain",
      icon: "⛏️",
      entryA: { quadId: "mw_ir_anvilpass_nw", dir: "west" },
      exitB: { quadId: "mw_ir_anvilpass_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_ir_anvilpass_nw",
          name: "Anvilpass • Shattered Gate-Arch",
          img: "images/battlemaps/massive/ironreach/ir_anvilpass_nw.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), east: spot("east", 6), south: spot("south", 10) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_ir_anvilpass_ne", "Cliffside Mine Adit", "west"),
            south: ex("mw_ir_anvilpass_sw", "Derailment Ore-Carts", "north")
          },
          poi: {
            id: "poi_ir_anvilpass_nw",
            x: 9, y: 5, icon: "🏛️", title: "Shattered Dwarven Gate-Arch",
            stat: "might", skill: "Perception", dc: 12,
            intro: "Monumental carved dwarven voussoirs lie tumbled across the paved mountain road beneath ancient iron torch-brackets.",
            passText: "From a dry mason's hollow beneath the fallen keystone you pull a pouch of dwarven toll-silver and runed shards!",
            failText: "Shifting rubble clatters loudly — awakening a moss-crusted guardian construct among the stones!",
            altLabel: "Inspect the fallen keystone",
            gold: 38, xp: 48, item: "runed_shards",
            enemy: { name: "Ironreach Stone-Golem", hp: 38, ac: 14, atk: 6, dmg: 8, xp: 70, gold: 38, biome: "ruins" }
          },
          fx: {
            effects: ["birds", "dust", "mist"],
            tint: "#cbd5e1"
          }
        },
        ne: {
          id: "mw_ir_anvilpass_ne",
          name: "Anvilpass • Cliffside Mine Adit",
          img: "images/battlemaps/massive/ironreach/ir_anvilpass_ne.webp",
          spawn: { x: 8, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 11), south: spot("south", 10) },
          exits: {
            west: ex("mw_ir_anvilpass_nw", "Shattered Gate-Arch", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_ir_anvilpass_se", "Signal-Brazier Terrace", "north")
          },
          poi: {
            id: "poi_ir_anvilpass_ne",
            x: 7, y: 3, icon: "⛏️", title: "Timber-Shored Iron Mine Adit",
            stat: "might", skill: "Survival", dc: 12,
            intro: "Twin warm lanterns swing beside heavy timber beams framing a narrow rail-line into a dark cliffside iron adit.",
            passText: "Sorting the ore wheelbarrows uncovers rich high-grade iron ore and a forgotten foreman's pay-tin!",
            failText: "Loose rubble tumbles from the timber roof — a deepvein kobold sapper bolts out swinging a pick!",
            altLabel: "Check the ore wheelbarrows",
            gold: 34, xp: 44, item: "iron_ore",
            enemy: { name: "Deepvein Kobold Sapper", hp: 30, ac: 13, atk: 6, dmg: 7, xp: 58, gold: 32, biome: "ruins" }
          },
          fx: {
            effects: ["torches", "dust", "birds"],
            tint: "#fbbf24",
            lightPts: [[0.35, 0.20], [0.43, 0.16]]
          }
        },
        sw: {
          id: "mw_ir_anvilpass_sw",
          name: "Anvilpass • Derailment Ore-Carts",
          img: "images/battlemaps/massive/ironreach/ir_anvilpass_sw.webp",
          spawn: { x: 11, y: 6 },
          exitSpots: { north: spot("north", 10), east: spot("east", 6) },
          exits: {
            north: ex("mw_ir_anvilpass_nw", "Shattered Gate-Arch", "south"),
            east: ex("mw_ir_anvilpass_se", "Signal-Brazier Terrace", "west")
          },
          poi: {
            id: "poi_ir_anvilpass_sw",
            x: 8, y: 6, icon: "🚃", title: "Tipped Ore-Carts & Collapsed Tunnel",
            stat: "might", skill: "Perception", dc: 12,
            intro: "Two wooden ore-carts sit derailed along rusted narrow-gauge tracks spilling dark ironstone before a collapsed tunnel mouth.",
            passText: "Levering the overturned cart bed reveals raw iron ore ingots and a miner's sealed silver flask!",
            failText: "The rusted axle groans free with little beneath but gravel and a few scattered brass nails.",
            altLabel: "Heave the spilled ore-cart",
            gold: 30, xp: 42, item: "iron_ore"
          },
          fx: {
            effects: ["dust", "birds", "mist"],
            tint: "#94a3b8"
          }
        },
        se: {
          id: "mw_ir_anvilpass_se",
          name: "Anvilpass • Signal-Brazier Terrace",
          img: "images/battlemaps/massive/ironreach/ir_anvilpass_se.webp",
          spawn: { x: 9, y: 5 },
          exitSpots: { west: spot("west", 6), north: spot("north", 9), east: spot("east", 5) },
          exits: {
            west: ex("mw_ir_anvilpass_sw", "Derailment Ore-Carts", "east"),
            north: ex("mw_ir_anvilpass_ne", "Cliffside Mine Adit", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_ir_anvilpass_se",
            x: 9, y: 9, icon: "🔥", title: "Four-Brazier Chasm Lookout",
            stat: "spirit", skill: "Arcana", dc: 12,
            intro: "A circular dwarf-carved balcony hangs straight over a misty abyss, ringed by four glowing bronze signal-braziers.",
            passText: "Warming yourself by the signal embers revives your vigor and reveals a watch-captain's brass pouch & potion!",
            failText: "A fierce updraft scatters sparks across the terrace, yet the hearth-warmth leaves you steadier.",
            altLabel: "Inspect the glowing signal-braziers",
            gold: 32, xp: 46, healPct: 0.30, item: "mana_elixir"
          },
          fx: {
            effects: ["torches", "embers", "mist", "birds"],
            tint: "#fb923c",
            lightPts: [[0.44, 0.64], [0.56, 0.64], [0.44, 0.84], [0.56, 0.84]]
          }
        }
      }
    },
    {
      id: "ir_thunderbridge",
      name: "Thunderbridge Chasm",
      biome: "ironreach",
      legacyEncounterBiome: "ruins",
      fxTheme: "mountain",
      icon: "🌉",
      entryA: { quadId: "mw_ir_thunderbridge_nw", dir: "north" },
      exitB: { quadId: "mw_ir_thunderbridge_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_ir_thunderbridge_nw",
          name: "Thunderbridge • Lion Bridgehead",
          img: "images/battlemaps/massive/ironreach/ir_thunderbridge_nw.webp",
          spawn: { x: 9, y: 4 },
          exitSpots: { north: spot("north", 8), east: spot("east", 5), south: spot("south", 9) },
          exits: {
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            east: ex("mw_ir_thunderbridge_ne", "Cable-Hoist Landing", "west"),
            south: ex("mw_ir_thunderbridge_sw", "Whitewater Arch", "north")
          },
          poi: {
            id: "poi_ir_thunderbridge_nw",
            x: 9, y: 6, icon: "🦁", title: "Stone Lion Bridgehead",
            stat: "luck", skill: "Perception", dc: 12,
            intro: "Twin carved stone lions and glowing iron lanterns guard the broad flagstone entrance onto the misty chasm bridge.",
            passText: "Sliding a brass coin-plate behind the left lion's plinth reveals a bridge-warden's forgotten cache!",
            failText: "The plinth sits cold and solid, though crisp mountain air sharpens your stride.",
            altLabel: "Check beneath the stone lions",
            gold: 30, xp: 40, item: "torch"
          },
          fx: {
            effects: ["torches", "mist", "birds"],
            tint: "#fbbf24",
            lightPts: [[0.43, 0.30], [0.56, 0.25], [0.46, 0.53], [0.54, 0.53]]
          }
        },
        ne: {
          id: "mw_ir_thunderbridge_ne",
          name: "Thunderbridge • Cable-Hoist Landing",
          img: "images/battlemaps/massive/ironreach/ir_thunderbridge_ne.webp",
          spawn: { x: 7, y: 4 },
          exitSpots: { west: spot("west", 5), south: spot("south", 9) },
          exits: {
            west: ex("mw_ir_thunderbridge_nw", "Lion Bridgehead", "east"),
            south: ex("mw_ir_thunderbridge_se", "Overhang Goat-Cave", "north")
          },
          poi: {
            id: "poi_ir_thunderbridge_ne",
            x: 11, y: 5, icon: "⚙️", title: "Chasm Cable-Hoist & Broken Span",
            stat: "agility", skill: "Athletics", dc: 12,
            intro: "Heavy iron pulley ropes stretch cleanly from a wooden winch deck across the abyss toward shattered ancient bridge stubs.",
            passText: "Bracing on the sturdy drum, you reel in a dangling cargo sling packed with silver and iron ore!",
            failText: "The pulley shrieks — startling a fierce rock-harpy roosting beneath the broken span!",
            altLabel: "Reel up the dangling cable-sling",
            gold: 38, xp: 46, item: "iron_ore",
            enemy: { name: "Chasm Rock-Harpy", hp: 34, ac: 14, atk: 6, dmg: 7, xp: 64, gold: 34, biome: "ruins" }
          },
          fx: {
            effects: ["mist", "dust", "birds"],
            tint: "#cbd5e1"
          }
        },
        sw: {
          id: "mw_ir_thunderbridge_sw",
          name: "Thunderbridge • Whitewater Arch",
          img: "images/battlemaps/massive/ironreach/ir_thunderbridge_sw.webp",
          spawn: { x: 9, y: 9 },
          exitSpots: { north: spot("north", 9), west: spot("west", 8), east: landing(12,9,11,9) },
          exits: {
            north: ex("mw_ir_thunderbridge_nw", "Lion Bridgehead", "south"),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_ir_thunderbridge_se", "Overhang Goat-Cave", "west")
          },
          poi: {
            id: "poi_ir_thunderbridge_sw",
            x: 9, y: 5, icon: "🌉", title: "Dwarven Whitewater Arch-Bridge",
            stat: "spirit", skill: "Perception", dc: 12,
            intro: "Warm lanterns line the carved masonry bridge spanning far above foaming turquoise rapids rushing through the rocky gorge.",
            passText: "A carved milestone compartment midway across holds traveler offerings and a crisp healing potion!",
            failText: "Wind whips spray straight up from the gorge, leaving little besides clean alpine mist and stray coin.",
            altLabel: "Inspect the central knot-carving",
            gold: 32, xp: 44, item: "health_potion"
          },
          fx: {
            effects: ["water", "torches", "mist", "birds"],
            tint: "#7dd3fc",
            waterPts: [[0.14, 0.36], [0.30, 0.44], [0.64, 0.44], [0.84, 0.50]],
            lightPts: [[0.46, 0.08], [0.54, 0.08], [0.46, 0.53], [0.54, 0.53]]
          }
        },
        se: {
          id: "mw_ir_thunderbridge_se",
          name: "Thunderbridge • Overhang Goat-Cave",
          img: "images/battlemaps/massive/ironreach/ir_thunderbridge_se.webp",
          spawn: { x: 7, y: 5 },
          exitSpots: { west: spot("west", 5), north: spot("north", 6), east: landing(15,9,14,9) },
          exits: {
            west: ex("mw_ir_thunderbridge_sw", "Whitewater Arch", "east"),
            north: ex("mw_ir_thunderbridge_ne", "Cable-Hoist Landing", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_ir_thunderbridge_se",
            x: 7, y: 4, icon: "🕳️", title: "Cairn-Marked Mountain Cavern",
            stat: "spirit", skill: "Survival", dc: 12,
            intro: "Stacked stone cairns frame a dark cavern mouth tucked beneath massive slate overhangs above the curving switchback.",
            passText: "Behind a dry shelf inside the mouth rests an old courier's tin containing runed shards and silver!",
            failText: "A territorial crag-stalker hisses from the dark overhang, defending its dry stone den!",
            altLabel: "Peer inside the dark cavern",
            gold: 38, xp: 46, item: "runed_shards",
            enemy: { name: "Gorge Shadow-Stalker", hp: 36, ac: 14, atk: 6, dmg: 8, xp: 66, gold: 36, biome: "ruins" }
          },
          fx: {
            effects: ["mist", "dust", "birds"],
            tint: "#94a3b8"
          }
        }
      }
    },
    {
      id: "ir_deepvein",
      name: "Deepvein Rail-Yard Ruins",
      biome: "ironreach",
      legacyEncounterBiome: "ruins",
      fxTheme: "mountain",
      icon: "🚂",
      entryA: { quadId: "mw_ir_deepvein_nw", dir: "west" },
      exitB: { quadId: "mw_ir_deepvein_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_ir_deepvein_nw",
          name: "Deepvein • Twin Mine Portals",
          img: "images/battlemaps/massive/ironreach/ir_deepvein_nw.webp",
          spawn: { x: 8, y: 6 },
          exitSpots: { west: spot("west", 6), east: spot("east", 6), south: spot("south", 9) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_ir_deepvein_ne", "Rail Turntable", "west"),
            south: ex("mw_ir_deepvein_sw", "Ruined Ore Warehouse", "north")
          },
          poi: {
            id: "poi_ir_deepvein_nw",
            x: 11, y: 3, icon: "🚪", title: "Twin Iron-Barred Mine Portals",
            stat: "agility", skill: "Lockpicking", dc: 12,
            intro: "One monumental dwarf portal lies collapsed beneath boulders; its lantern-lit twin stands sealed behind a heavy iron portcullis.",
            passText: "Slipping the rusted gate-pin lets you grab a dusty ore-cart cache of raw iron ore and dwarf coin!",
            failText: "The gate chain snaps tight — drawing a skulking mine-bandit out from behind the timber props!",
            altLabel: "Check the lantern-lit iron gate",
            gold: 38, xp: 46, item: "iron_ore",
            enemy: { name: "Deepvein Rail-Reaver", hp: 34, ac: 14, atk: 6, dmg: 7, xp: 64, gold: 34, biome: "ruins" }
          },
          fx: {
            effects: ["torches", "dust", "birds"],
            tint: "#fbbf24",
            lightPts: [[0.55, 0.25], [0.67, 0.25]]
          }
        },
        ne: {
          id: "mw_ir_deepvein_ne",
          name: "Deepvein • Rail Turntable",
          img: "images/battlemaps/massive/ironreach/ir_deepvein_ne.webp",
          spawn: { x: 6, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 11), south: spot("south", 9) },
          exits: {
            west: ex("mw_ir_deepvein_nw", "Twin Mine Portals", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_ir_deepvein_se", "Cold Slag Smelter", "north")
          },
          poi: {
            id: "poi_ir_deepvein_ne",
            x: 9, y: 6, icon: "🔄", title: "Dwarven Iron Rail Turntable",
            stat: "might", skill: "Perception", dc: 12,
            intro: "A circular timber-and-iron turntable sits ringed by stacked spare rails, oil casks, and softly burning amber lanterns.",
            passText: "Turning the heavy grease-wheel reveals a hidden maintenance cubby holding oil, iron ore, and wages!",
            failText: "The gear-teeth jam solidly, though you still scoop up a useful cask of alchemical oil beside the rails.",
            altLabel: "Crank the iron turntable lever",
            gold: 32, xp: 44, item: "alchemical_oil"
          },
          fx: {
            effects: ["torches", "dust", "birds"],
            tint: "#fbbf24",
            lightPts: [[0.39, 0.40], [0.56, 0.30]]
          }
        },
        sw: {
          id: "mw_ir_deepvein_sw",
          name: "Deepvein • Ruined Ore Warehouse",
          img: "images/battlemaps/massive/ironreach/ir_deepvein_sw.webp",
          spawn: { x: 10, y: 4 },
          exitSpots: { north: spot("north", 9), east: spot("east", 6) },
          exits: {
            north: ex("mw_ir_deepvein_nw", "Twin Mine Portals", "south"),
            east: ex("mw_ir_deepvein_se", "Cold Slag Smelter", "west")
          },
          poi: {
            id: "poi_ir_deepvein_sw",
            x: 9, y: 6, icon: "📦", title: "Ruined Ore Warehouse & Crane Hook",
            stat: "luck", skill: "Perception", dc: 12,
            intro: "A rusted iron swing-crane still overhangs the cracked flagstones and banded supply crates of a roofless dwarven storehouse.",
            passText: "Under a collapsed crate lid rests a tidy leather ledger-box stuffed with coin and a healing draught!",
            failText: "Rotten staves collapse into dust — startling an armored ruin beetle nesting under the flagstones!",
            altLabel: "Rummage beneath the crane hook",
            gold: 36, xp: 46, item: "health_potion",
            enemy: { name: "Armored Slate-Beetle", hp: 36, ac: 15, atk: 6, dmg: 7, xp: 66, gold: 34, biome: "ruins" }
          },
          fx: {
            effects: ["dust", "birds", "mist"],
            tint: "#cbd5e1"
          }
        },
        se: {
          id: "mw_ir_deepvein_se",
          name: "Deepvein • Cold Slag Smelter",
          img: "images/battlemaps/massive/ironreach/ir_deepvein_se.webp",
          spawn: { x: 10, y: 4 },
          exitSpots: { west: spot("west", 6), north: spot("north", 9), east: spot("east", 5) },
          exits: {
            west: ex("mw_ir_deepvein_sw", "Ruined Ore Warehouse", "east"),
            north: ex("mw_ir_deepvein_ne", "Rail Turntable", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_ir_deepvein_se",
            x: 9, y: 6, icon: "⚒️", title: "Cold Smelter & Slag Quench Pool",
            stat: "might", skill: "Arcana", dc: 13,
            intro: "Glassy black slag cools below a ruined stone smelter hearth beside long quenching troughs and a clear cerulean rainwater pool.",
            passText: "Chiseling bright veins along the cold crucible rim yields pure obsidian dust, runed shards, and forge-gold!",
            failText: "Residual heat hisses unexpectedly from the old hearth — a cinder-charged slag construct rises from the trough!",
            altLabel: "Chisel the glassy smelter rim",
            gold: 46, xp: 56, item: "obsidian_dust",
            enemy: { name: "Slag-Forged Sentinel", hp: 40, ac: 15, atk: 7, dmg: 8, xp: 76, gold: 44, biome: "ruins" }
          },
          fx: {
            effects: ["water", "embers", "dust", "birds"],
            tint: "#f59e0b",
            waterPts: [[0.58, 0.74], [0.44, 0.72], [0.64, 0.54]]
          }
        }
      }
    },

    // =========================================================================
    // 5. SYLVAN CANOPY & ELDERWOOD
    // =========================================================================
    {
      id: "sc_rootbasin",
      name: "Sun-Dappled Root Basin",
      biome: "sylvan_canopy",
      legacyEncounterBiome: "thornwood",
      fxTheme: "fey",
      icon: "🌳",
      entryA: { quadId: "mw_sc_rootbasin_nw", dir: "west" },
      exitB: { quadId: "mw_sc_rootbasin_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_sc_rootbasin_nw",
          name: "Root Basin • Brook Spring",
          img: "images/battlemaps/massive/sylvan_canopy/sc_rootbasin_nw.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), east: spot("east", 6), south: spot("south", 9) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_sc_rootbasin_ne", "Birch Owl-Shrine", "west"),
            south: ex("mw_sc_rootbasin_sw", "Braided Root-Arch", "north")
          },
          poi: {
            id: "poi_sc_rootbasin_nw",
            x: 9, y: 6, icon: "💧", title: "Stepped Brook Spring Pool",
            stat: "spirit", skill: "Herbalism", dc: 11,
            intro: "A crystal-clear emerald brook wells up inside a mossy boulder spring ringed by pale blossoms and tangled silver roots.",
            passText: "You gather dewy glowcap spores along the rim and drink the chilled spring water, restoring strength across the party!",
            failText: "The slippery stones slow your foraging, though the cool woodland spring still lifts your spirits.",
            altLabel: "Gather herbs along the spring",
            gold: 26, xp: 38, healPct: 0.35, item: "glowcap_spores"
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#86efac",
            waterPts: [[0.50, 0.50], [0.50, 0.68], [0.50, 0.88]],
            canopyPts: [[0.14, 0.14], [0.46, 0.12], [0.84, 0.16], [0.84, 0.84]]
          }
        },
        ne: {
          id: "mw_sc_rootbasin_ne",
          name: "Root Basin • Birch Owl-Shrine",
          img: "images/battlemaps/massive/sylvan_canopy/sc_rootbasin_ne.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 4), south: spot("south", 9) },
          exits: {
            west: ex("mw_sc_rootbasin_nw", "Brook Spring", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_sc_rootbasin_se", "Mushroom Amphitheater", "north")
          },
          poi: {
            id: "poi_sc_rootbasin_ne",
            x: 9, y: 5, icon: "🦉", title: "Birch-Ringed Stone Owl-Shrine",
            stat: "arcana", skill: "Arcana", dc: 12,
            intro: "Pale white-barked birches cradle a mossy carved owl-shrine bathed in drifting golden pollen and twin stone lanterns.",
            passText: "You align the fallen lantern offering with the shrine glyphs — gentle woodland magic refills your focus and yields a mana elixir!",
            failText: "The stone owl remains quiet, though a few tarnished pilgrim coins glint among the white fallen petals.",
            altLabel: "Inspect the carved owl-shrine",
            gold: 28, xp: 42, mpPct: 0.35, item: "mana_elixir"
          },
          fx: {
            effects: ["canopy", "birds", "leaves", "fireflies", "torches"],
            tint: "#fde047",
            lightPts: [[0.43, 0.44], [0.59, 0.44]],
            canopyPts: [[0.16, 0.14], [0.82, 0.18], [0.86, 0.78]]
          }
        },
        sw: {
          id: "mw_sc_rootbasin_sw",
          name: "Root Basin • Braided Root-Arch",
          img: "images/battlemaps/massive/sylvan_canopy/sc_rootbasin_sw.webp",
          spawn: { x: 6, y: 6 },
          exitSpots: { north: spot("north", 9), west: spot("west", 6), east: spot("east", 6) },
          exits: {
            north: ex("mw_sc_rootbasin_nw", "Brook Spring", "south"),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_sc_rootbasin_se", "Mushroom Amphitheater", "west")
          },
          poi: {
            id: "poi_sc_rootbasin_sw",
            x: 9, y: 6, icon: "🌿", title: "Living Braided Root-Arch Bridge",
            stat: "agility", skill: "Perception", dc: 12,
            intro: "Colossal living braided tree roots arch gracefully across a rushing turquoise brook lined with damp mossy stepping stones.",
            passText: "Tucked inside a dry knot-hollow along the arch rests a ranger's oiled pouch packed with road-gold and a fresh healing potion!",
            failText: "A snap of damp bark echoes beneath the bridge — a thorny root-stalker hound leaps from the ferns!",
            altLabel: "Search the braided root-arch",
            gold: 32, xp: 44, item: "health_potion",
            enemy: { name: "Root-Stalker Briarhound", hp: 30, ac: 13, atk: 5, dmg: 7, xp: 56, gold: 32, biome: "thornwood" }
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#6ee7b7",
            waterPts: [[0.52, 0.16], [0.51, 0.34], [0.50, 0.68], [0.50, 0.88]],
            canopyPts: [[0.14, 0.16], [0.84, 0.18], [0.16, 0.84], [0.86, 0.84]]
          }
        },
        se: {
          id: "mw_sc_rootbasin_se",
          name: "Root Basin • Mushroom Amphitheater",
          img: "images/battlemaps/massive/sylvan_canopy/sc_rootbasin_se.webp",
          spawn: { x: 6, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 9), east: spot("east", 6) },
          exits: {
            west: ex("mw_sc_rootbasin_sw", "Braided Root-Arch", "east"),
            north: ex("mw_sc_rootbasin_ne", "Birch Owl-Shrine", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_sc_rootbasin_se",
            x: 9, y: 7, icon: "🍄", title: "Luminous Mushroom Amphitheater",
            stat: "spirit", skill: "Herbalism", dc: 12,
            intro: "Giant pale-gold and soft-violet mushrooms glow softly inside a shaded hollow encircling a cracked mossy stone altar.",
            passText: "Harvesting gently around the outer ring, you collect vibrant glowcap spores and spot an old herbalist's buried coin tin!",
            failText: "A dense violet spore puff rises from the altar — a towering myconid guardian lurches into the clearing!",
            altLabel: "Harvest the giant glowing caps",
            gold: 34, xp: 48, item: "glowcap_spores",
            enemy: { name: "Spore-Crowned Myconid", hp: 34, ac: 13, atk: 5, dmg: 7, xp: 62, gold: 34, biome: "thornwood" }
          },
          fx: {
            effects: ["canopy", "leaves", "fireflies", "spores", "crystals"],
            tint: "#c084fc",
            crystalPts: [[0.46, 0.56], [0.58, 0.56], [0.52, 0.72]],
            canopyPts: [[0.14, 0.16], [0.84, 0.18], [0.18, 0.86], [0.86, 0.84]]
          }
        }
      }
    },
    {
      id: "sc_silverleaf",
      name: "Silverleaf Ruined Glade",
      biome: "sylvan_canopy",
      legacyEncounterBiome: "thornwood",
      fxTheme: "fey",
      icon: "🌳",
      entryA: { quadId: "mw_sc_silverleaf_nw", dir: "north" },
      exitB: { quadId: "mw_sc_silverleaf_se", dir: "south" },
      quads: {
        nw: {
          id: "mw_sc_silverleaf_nw",
          name: "Silverleaf • Sundial Mosaic",
          img: "images/battlemaps/massive/sylvan_canopy/sc_silverleaf_nw.webp",
          spawn: { x: 6, y: 5 },
          exitSpots: { north: spot("north", 6), east: spot("east", 6), south: spot("south", 8) },
          exits: {
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            east: ex("mw_sc_silverleaf_ne", "Crescent Lily-Pond", "west"),
            south: ex("mw_sc_silverleaf_sw", "Elven Colonnade Dais", "north")
          },
          poi: {
            id: "poi_sc_silverleaf_nw",
            x: 10, y: 5, icon: "☀️", title: "Silver-Birch Elven Sundial",
            stat: "arcana", skill: "Arcana", dc: 12,
            intro: "Moss-inlaid white marble curves around a serene elven sundial mosaic dusted with pale blue wildflowers and silver birch leaves.",
            passText: "Turning the tarnished gnomon into the noon shaft wakes a faint chime — restoring mana and exposing hidden runed shards!",
            failText: "The bronze pointer sticks fast in old moss, leaving only stray silver tucked in the cracked dial ring.",
            altLabel: "Examine the sundial mosaic",
            gold: 28, xp: 44, mpPct: 0.35, item: "runed_shards"
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#93c5fd",
            waterPts: [[0.46, 0.70], [0.50, 0.78]],
            canopyPts: [[0.12, 0.22], [0.86, 0.18], [0.86, 0.80]]
          }
        },
        ne: {
          id: "mw_sc_silverleaf_ne",
          name: "Silverleaf • Crescent Lily-Pond",
          img: "images/battlemaps/massive/sylvan_canopy/sc_silverleaf_ne.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), south: spot("south", 9) },
          exits: {
            west: ex("mw_sc_silverleaf_nw", "Sundial Mosaic", "east"),
            south: ex("mw_sc_silverleaf_se", "Fallen Elven Statue", "north")
          },
          poi: {
            id: "poi_sc_silverleaf_ne",
            x: 10, y: 6, icon: "🪷", title: "Crescent Reflecting Lily-Pond",
            stat: "spirit", skill: "Herbalism", dc: 11,
            intro: "A calm crescent white-stone basin cradles shimmering turquoise water dotted with pale blossoms and submerged carved steps.",
            passText: "Skimming the clear pool edge yields a cooling draught and a sealed alabaster vial bobbing among the reeds!",
            failText: "Only cool petals brush your fingers, yet resting briefly by the serene basin eases your wounds.",
            altLabel: "Search the submerged marble steps",
            gold: 26, xp: 40, healPct: 0.35, item: "health_potion"
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#67e8f9",
            waterPts: [[0.54, 0.48], [0.60, 0.54], [0.58, 0.62]],
            canopyPts: [[0.18, 0.14], [0.84, 0.18], [0.86, 0.82]]
          }
        },
        sw: {
          id: "mw_sc_silverleaf_sw",
          name: "Silverleaf • Elven Colonnade Dais",
          img: "images/battlemaps/massive/sylvan_canopy/sc_silverleaf_sw.webp",
          spawn: { x: 9, y: 4 },
          exitSpots: { north: spot("north", 9), west: spot("west", 8), east: spot("east", 8) },
          exits: {
            north: ex("mw_sc_silverleaf_nw", "Sundial Mosaic", "south"),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_sc_silverleaf_se", "Fallen Elven Statue", "west")
          },
          poi: {
            id: "poi_sc_silverleaf_sw",
            x: 13, y: 8, icon: "🏛️", title: "Sunlit Marble Colonnade Dais",
            stat: "might", skill: "Perception", dc: 12,
            intro: "Pale broken elven arches frame an open circular flagstone dais carpeted in drifting golden leaves and creeping ivy.",
            passText: "Lifting a loose crescent tile reveals a dry mason's cache holding alchemical oil and ancient silver coin!",
            failText: "Carved dust drifts off the broken lintel as a moss-gilded stone guardian animates along the dais rim!",
            altLabel: "Pry up the loose dais tile",
            gold: 36, xp: 48, item: "alchemical_oil",
            enemy: { name: "Moss-Gilded Guardian", hp: 34, ac: 14, atk: 6, dmg: 7, xp: 64, gold: 36, biome: "thornwood" }
          },
          fx: {
            effects: ["canopy", "birds", "leaves", "fireflies"],
            tint: "#fde68a",
            canopyPts: [[0.14, 0.14], [0.84, 0.16], [0.16, 0.86]]
          }
        },
        se: {
          id: "mw_sc_silverleaf_se",
          name: "Silverleaf • Fallen Elven Statue",
          img: "images/battlemaps/massive/sylvan_canopy/sc_silverleaf_se.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 9), south: spot("south", 9) },
          exits: {
            west: ex("mw_sc_silverleaf_sw", "Elven Colonnade Dais", "east"),
            north: ex("mw_sc_silverleaf_ne", "Crescent Lily-Pond", "south"),
            south: ex(null, "Road Onward", "north", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_sc_silverleaf_se",
            x: 10, y: 6, icon: "🗿", title: "Fallen Elven Statue & Dew-Spring",
            stat: "spirit", skill: "Perception", dc: 12,
            intro: "A colossal weathered stone elven figure lies draped in vivid emerald moss and white blossoms beside a small glowing dew-spring.",
            passText: "Cupping water from the spring beneath the statue's carved palm refreshes mind and body — leaving a gleaming mana elixir!",
            failText: "The moss clings stubbornly to the stone, though a peaceful pause by the spring mends tired limbs.",
            altLabel: "Pause beside the glowing dew-spring",
            gold: 30, xp: 46, healPct: 0.30, mpPct: 0.30, item: "mana_elixir"
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#6ee7b7",
            waterPts: [[0.58, 0.58], [0.62, 0.56]],
            canopyPts: [[0.14, 0.16], [0.86, 0.18], [0.88, 0.80]]
          }
        }
      }
    },
    {
      id: "sc_hearttree",
      name: "Hearttree Sanctuary",
      biome: "sylvan_canopy",
      legacyEncounterBiome: "thornwood",
      fxTheme: "fey",
      icon: "🌳",
      entryA: { quadId: "mw_sc_hearttree_nw", dir: "west" },
      exitB: { quadId: "mw_sc_hearttree_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_sc_hearttree_nw",
          name: "Hearttree • Twin Dew-Pools",
          img: "images/battlemaps/massive/sylvan_canopy/sc_hearttree_nw.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), east: spot("east", 6), south: spot("south", 4) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_sc_hearttree_ne", "Petal Root-Vault", "west"),
            south: ex("mw_sc_hearttree_sw", "Hollow Titan Trunk", "north")
          },
          poi: {
            id: "poi_sc_hearttree_nw",
            x: 10, y: 6, icon: "💧", title: "Twin Crescent Dew-Pools",
            stat: "spirit", skill: "Herbalism", dc: 12,
            intro: "Twin crescent stone basins hold radiant golden-green dew beneath white-blossoming boughs flanking the ancient root road.",
            passText: "You draw crystal dew from both basins — renewing health and arcane vigor alongside a pristine mana elixir!",
            failText: "A faint shimmer fades across the stone curb, yet stray silver coins and calm rest remain yours.",
            altLabel: "Drink from the crescent dew-pools",
            gold: 30, xp: 46, healPct: 0.35, mpPct: 0.35, item: "mana_elixir"
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#5eead4",
            waterPts: [[0.54, 0.32], [0.62, 0.36], [0.49, 0.68], [0.55, 0.72]],
            canopyPts: [[0.14, 0.14], [0.84, 0.14], [0.14, 0.86], [0.86, 0.86]]
          }
        },
        ne: {
          id: "mw_sc_hearttree_ne",
          name: "Hearttree • Petal Root-Vault",
          img: "images/battlemaps/massive/sylvan_canopy/sc_hearttree_ne.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), south: spot("south", 9) },
          exits: {
            west: ex("mw_sc_hearttree_nw", "Twin Dew-Pools", "east"),
            south: ex("mw_sc_hearttree_se", "Golden-Root Plaza", "north")
          },
          poi: {
            id: "poi_sc_hearttree_ne",
            x: 11, y: 5, icon: "🌼", title: "Sunlit Root-Vault Petal Ring",
            stat: "luck", skill: "Perception", dc: 12,
            intro: "Arched ancient roots weave a hidden vaulted canopy over glowing white-and-gold blossoms and tiny carved stone offering bowls.",
            passText: "Behind the furthest offering bowl rests a waxed leather bundle packed with luminous glowcap spores and forest gold!",
            failText: "Drifting petals conceal the deeper nook, leaving only a few small coins resting in the bowls.",
            altLabel: "Inspect the stone offering bowls",
            gold: 28, xp: 44, item: "glowcap_spores"
          },
          fx: {
            effects: ["canopy", "birds", "leaves", "fireflies"],
            tint: "#fef08a",
            canopyPts: [[0.14, 0.14], [0.60, 0.22], [0.86, 0.22], [0.86, 0.82]]
          }
        },
        sw: {
          id: "mw_sc_hearttree_sw",
          name: "Hearttree • Hollow Titan Trunk",
          img: "images/battlemaps/massive/sylvan_canopy/sc_hearttree_sw.webp",
          spawn: { x: 5, y: 4 },
          exitSpots: { north: spot("north", 5), south: spot("south", 5), east: spot("east", 8) },
          exits: {
            north: ex("mw_sc_hearttree_nw", "Twin Dew-Pools", "south"),
            south: ex(null, "Back to Road", "north", { external: true, role: "entryA" }),
            east: ex("mw_sc_hearttree_se", "Golden-Root Plaza", "west")
          },
          poi: {
            id: "poi_sc_hearttree_sw",
            x: 10, y: 6, icon: "🪵", title: "Glowing Hollow Titan Heart-Tree",
            stat: "might", skill: "Survival", dc: 13,
            intro: "A fallen titan trunk splits straight across the mossy clearing, its splintered core pulsing gently with warm golden sap-moss.",
            passText: "Scraping clear golden resin inside the hollow trunk yields potent alchemical oil and a tucked amber-era coin pouch!",
            failText: "The amber sap flares brightly as an angered dryad stalker steps smoothly out of the splintered bark!",
            altLabel: "Reach into the glowing hollow trunk",
            gold: 38, xp: 52, item: "alchemical_oil",
            enemy: { name: "Amber-Sap Dryad Stalker", hp: 36, ac: 14, atk: 6, dmg: 8, xp: 68, gold: 38, biome: "thornwood" }
          },
          fx: {
            effects: ["canopy", "birds", "leaves", "fireflies", "torches"],
            tint: "#fbbf24",
            lightPts: [[0.58, 0.54], [0.52, 0.58]],
            canopyPts: [[0.14, 0.18], [0.86, 0.16], [0.16, 0.84], [0.86, 0.88]]
          }
        },
        se: {
          id: "mw_sc_hearttree_se",
          name: "Hearttree • Golden-Root Plaza",
          img: "images/battlemaps/massive/sylvan_canopy/sc_hearttree_se.webp",
          spawn: { x: 5, y: 7 },
          exitSpots: { west: spot("west", 8), north: spot("north", 10), east: spot("east", 7) },
          exits: {
            west: ex("mw_sc_hearttree_sw", "Hollow Titan Trunk", "east"),
            north: ex("mw_sc_hearttree_ne", "Petal Root-Vault", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_sc_hearttree_se",
            x: 10, y: 6, icon: "🏮", title: "Sacred Golden-Root Mosaic Plaza",
            stat: "arcana", skill: "Arcana", dc: 13,
            intro: "Four carved stone pillars crowned with amber glass lanterns surround a sacred golden-root mosaic inlaid into the mossy sanctuary floor.",
            passText: "Harmonizing the four lantern flames bathes the plaza in radiant warmth — restoring HP & MP and revealing glowing runed shards!",
            failText: "The amber glass rings loudly as a towering Elderwood Lantern-Warden coalesces inside the sacred mosaic!",
            altLabel: "Test the four amber lanterns",
            gold: 44, xp: 56, healPct: 0.35, mpPct: 0.40, item: "runed_shards",
            enemy: { name: "Elderwood Lantern-Warden", hp: 38, ac: 14, atk: 6, dmg: 8, xp: 74, gold: 44, biome: "thornwood" }
          },
          fx: {
            effects: ["canopy", "birds", "leaves", "fireflies", "torches"],
            tint: "#fbbf24",
            lightPts: [[0.46, 0.42], [0.68, 0.42], [0.46, 0.72], [0.68, 0.72]],
            canopyPts: [[0.14, 0.14], [0.86, 0.16], [0.16, 0.86], [0.88, 0.86]]
          }
        }
      }
    },

    // =========================================================================
    // 6. MYSTIC REACH & LEYLANDS
    // =========================================================================
    {
      id: "mr_shardfield",
      name: "Shardfield Ley Basin",
      biome: "mystic_reach",
      legacyEncounterBiome: "ruins",
      fxTheme: "tower",
      icon: "✨",
      entryA: { quadId: "mw_mr_shardfield_nw", dir: "west" },
      exitB: { quadId: "mw_mr_shardfield_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_mr_shardfield_nw",
          name: "Shardfield • Scholar's Circle",
          img: "images/battlemaps/massive/mystic_reach/mr_shardfield_nw.webp",
          spawn: { x: 5, y: 4 },
          exitSpots: { west: spot("west", 3), east: spot("east", 6), south: spot("south", 6) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_mr_shardfield_ne", "Levitating Chasm Span", "west"),
            south: ex("mw_mr_shardfield_sw", "Astrolabe Courtyard", "north")
          },
          poi: {
            id: "poi_mr_shardfield_nw",
            x: 10, y: 7, icon: "💠", title: "Arcane Scholar's Rune Circle",
            stat: "arcana", skill: "Arcana", dc: 12,
            intro: "Fallen brass compass rings and inscribed marble tablets surround a shimmering geometric scholar's circle etched along a cyan ley seam.",
            passText: "Aligning the brass rings channels crisp arcane clarity — refilling your mana and unearthing hum-charged runed shards!",
            failText: "A sharp spark nips your glove, though loose silver and a few etched flakes still lie between the marble cracks.",
            altLabel: "Realign the fallen brass rings",
            gold: 30, xp: 46, mpPct: 0.40, item: "runed_shards"
          },
          fx: {
            effects: ["crystals", "arcane", "mist", "dust"],
            tint: "#67e8f9",
            crystalPts: [[0.56, 0.58], [0.42, 0.66], [0.22, 0.24], [0.84, 0.28], [0.84, 0.82]]
          }
        },
        ne: {
          id: "mw_mr_shardfield_ne",
          name: "Shardfield • Levitating Chasm Span",
          img: "images/battlemaps/massive/mystic_reach/mr_shardfield_ne.webp",
          spawn: { x: 4, y: 3 },
          exitSpots: { west: spot("west", 2), south: spot("south", 10) },
          exits: {
            west: ex("mw_mr_shardfield_nw", "Scholar's Circle", "east"),
            south: ex("mw_mr_shardfield_se", "Violet Arcane Spring", "north")
          },
          poi: {
            id: "poi_mr_shardfield_ne",
            x: 9, y: 5, icon: "💎", title: "Levitating Marble Chasm Bridge",
            stat: "agility", skill: "Arcana", dc: 13,
            intro: "Shattered white-marble road slabs hover quietly inches above a radiant cyan ley fissure drifting with luminous dust.",
            passText: "Stepping rhythmically over the hovering slabs, you pluck pure humming runed shards from the radiant fissure edge!",
            failText: "A slab tilts sharply beneath your boot — a shimmering Ley-Rift Shard Elemental rises straight out of the glowing gap!",
            altLabel: "Leap across the hovering slabs",
            gold: 40, xp: 52, item: "runed_shards",
            enemy: { name: "Ley-Rift Shard Elemental", hp: 36, ac: 14, atk: 6, dmg: 8, xp: 70, gold: 40, biome: "ruins" }
          },
          fx: {
            effects: ["crystals", "arcane", "mist", "fireflies"],
            tint: "#38bdf8",
            crystalPts: [[0.50, 0.34], [0.44, 0.56], [0.36, 0.80], [0.16, 0.54], [0.84, 0.34]]
          }
        },
        sw: {
          id: "mw_mr_shardfield_sw",
          name: "Shardfield • Astrolabe Courtyard",
          img: "images/battlemaps/massive/mystic_reach/mr_shardfield_sw.webp",
          spawn: { x: 8, y: 3 },
          exitSpots: { north: spot("north", 8), west: spot("west", 6), south: spot("south", 8), east: spot("east", 6) },
          exits: {
            north: ex("mw_mr_shardfield_nw", "Scholar's Circle", "south"),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            south: ex(null, "Back to Road", "north", { external: true, role: "entryA" }),
            east: ex("mw_mr_shardfield_se", "Violet Arcane Spring", "west")
          },
          poi: {
            id: "poi_mr_shardfield_sw",
            x: 7, y: 6, icon: "🔮", title: "Crystal-Ringed Astrolabe Courtyard",
            stat: "arcana", skill: "Arcana", dc: 13,
            intro: "Six tall violet-and-cyan quartz spires pulse faintly around a sunken carved-marble astrolabe courtyard etched with star lines.",
            passText: "Matching the star lines draws down a gentle blue harmonic — recharging your mana and revealing a gleaming mana elixir!",
            failText: "The six spires hum in sharp discord as an Astral Prism Construct descends to guard the astrolabe!",
            altLabel: "Touch the central star-dial",
            gold: 42, xp: 56, mpPct: 0.45, item: "mana_elixir",
            enemy: { name: "Astral Prism Construct", hp: 38, ac: 15, atk: 6, dmg: 8, xp: 74, gold: 42, biome: "ruins" }
          },
          fx: {
            effects: ["crystals", "arcane", "mist", "dust"],
            tint: "#a78bfa",
            crystalPts: [[0.42, 0.52], [0.14, 0.28], [0.86, 0.28], [0.82, 0.78]]
          }
        },
        se: {
          id: "mw_mr_shardfield_se",
          name: "Shardfield • Violet Arcane Spring",
          img: "images/battlemaps/massive/mystic_reach/mr_shardfield_se.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 7), east: spot("east", 6) },
          exits: {
            west: ex("mw_mr_shardfield_sw", "Astrolabe Courtyard", "east"),
            north: ex("mw_mr_shardfield_ne", "Levitating Chasm Span", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_mr_shardfield_se",
            x: 10, y: 5, icon: "🌸", title: "Violet Arcane Spring Pool",
            stat: "spirit", skill: "Arcana", dc: 12,
            intro: "Luminous blossoms drift calmly across a circular violet-tinted spring pool lined with polished white stone and tiny humming quartz shards.",
            passText: "Dipping a flask into the radiant pool fills it with crisp mana elixir while soothing aches across your entire party!",
            failText: "The shimmering surface ripples away quickly, yet lingering by the tranquil basin still eases road-fatigue.",
            altLabel: "Fill a flask from the violet spring",
            gold: 34, xp: 48, healPct: 0.35, mpPct: 0.45, item: "mana_elixir"
          },
          fx: {
            effects: ["water", "crystals", "arcane", "fireflies"],
            tint: "#c084fc",
            waterPts: [[0.56, 0.42], [0.60, 0.46]],
            crystalPts: [[0.58, 0.44], [0.14, 0.36], [0.84, 0.24], [0.84, 0.84]]
          }
        }
      }
    },
    {
      id: "mr_observatory",
      name: "Shattered Observatory Plateau",
      biome: "mystic_reach",
      legacyEncounterBiome: "ruins",
      fxTheme: "tower",
      icon: "✨",
      entryA: { quadId: "mw_mr_observatory_nw", dir: "west" },
      exitB: { quadId: "mw_mr_observatory_se", dir: "south" },
      quads: {
        nw: {
          id: "mw_mr_observatory_nw",
          name: "Observatory • Telescope Mount",
          img: "images/battlemaps/massive/mystic_reach/mr_observatory_nw.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { north: spot("north", 5), west: spot("west", 6), east: spot("east", 6), south: spot("south", 5) },
          exits: {
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_mr_observatory_ne", "Sapphire Star-Well", "west"),
            south: ex("mw_mr_observatory_sw", "Shattered Astrolabe", "north")
          },
          poi: {
            id: "poi_mr_observatory_nw",
            x: 10, y: 6, icon: "🔭", title: "Giant Celestial Telescope Mount",
            stat: "arcana", skill: "Perception", dc: 12,
            intro: "Broken crystal lens fragments scatter across the curved stone-and-brass plinth of a long-missing celestial telescope.",
            passText: "Sorting beneath the tarnished mounting ring turns up a pristine cluster of runed shards and an astronomer's coin case!",
            failText: "Most shards are clouded by years of wind, yet a few bright coins gleam inside the brass pivot groove.",
            altLabel: "Search the brass telescope ring",
            gold: 34, xp: 48, item: "runed_shards"
          },
          fx: {
            effects: ["crystals", "arcane", "dust", "birds"],
            tint: "#fbbf24",
            crystalPts: [[0.58, 0.50], [0.14, 0.26], [0.86, 0.26], [0.86, 0.80]]
          }
        },
        ne: {
          id: "mw_mr_observatory_ne",
          name: "Observatory • Sapphire Star-Well",
          img: "images/battlemaps/massive/mystic_reach/mr_observatory_ne.webp",
          spawn: { x: 4, y: 6 },
          exitSpots: { west: spot("west", 6), south: spot("south", 12) },
          exits: {
            west: ex("mw_mr_observatory_nw", "Telescope Mount", "east"),
            south: ex("mw_mr_observatory_se", "Fissure Plank Bridge", "north")
          },
          poi: {
            id: "poi_mr_observatory_ne",
            x: 7, y: 6, icon: "🌌", title: "Sapphire Star-Reflecting Well",
            stat: "spirit", skill: "Arcana", dc: 13,
            intro: "Even under bright sky, tiny pinpoints of silver starlight twinkle deep inside this circular stone-rimmed well of dark sapphire water.",
            passText: "Gazing peacefully into the mirrored constellations steadies your spirit — restoring deep mana, health, and a rare elixir!",
            failText: "A drifting cliff breeze scatters the reflected stars, though a sip from the cold stone basin refreshes you.",
            altLabel: "Peer into the star-filled water",
            gold: 36, xp: 52, healPct: 0.30, mpPct: 0.50, item: "mana_elixir"
          },
          fx: {
            effects: ["water", "crystals", "arcane", "mist"],
            tint: "#60a5fa",
            waterPts: [[0.40, 0.48], [0.42, 0.54]],
            crystalPts: [[0.41, 0.50], [0.68, 0.78], [0.82, 0.66], [0.14, 0.28]]
          }
        },
        sw: {
          id: "mw_mr_observatory_sw",
          name: "Observatory • Shattered Astrolabe",
          img: "images/battlemaps/massive/mystic_reach/mr_observatory_sw.webp",
          spawn: { x: 5, y: 3 },
          exitSpots: { north: spot("north", 5), east: landing(12,3,11,3) },
          exits: {
            north: ex("mw_mr_observatory_nw", "Telescope Mount", "south"),
            east: ex("mw_mr_observatory_se", "Fissure Plank Bridge", "west")
          },
          poi: {
            id: "poi_mr_observatory_sw",
            x: 6, y: 6, icon: "⚙️", title: "Shattered Celestial Astrolabe",
            stat: "arcana", skill: "Arcana", dc: 13,
            intro: "Interlocking tarnished brass gear-rings lie cracked across a grand sunken mosaic floor overlooked by fractured quartz spires.",
            passText: "Freeing the jammed outer meridian ring yields glistening obsidian dust and a cache of antique celestial gold!",
            failText: "Rusted teeth grind loudly across stone — awakening a Clockwork Star-Keeper beside the broken dome!",
            altLabel: "Turn the cracked brass meridian ring",
            gold: 44, xp: 58, item: "obsidian_dust",
            enemy: { name: "Clockwork Star-Keeper", hp: 40, ac: 15, atk: 7, dmg: 8, xp: 78, gold: 44, biome: "ruins" }
          },
          fx: {
            effects: ["crystals", "arcane", "mist", "dust"],
            tint: "#38bdf8",
            crystalPts: [[0.42, 0.52], [0.68, 0.56], [0.58, 0.78], [0.14, 0.28]]
          }
        },
        se: {
          id: "mw_mr_observatory_se",
          name: "Observatory • Fissure Plank Bridge",
          img: "images/battlemaps/massive/mystic_reach/mr_observatory_se.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 8), south: spot("south", 6) },
          exits: {
            west: ex("mw_mr_observatory_sw", "Shattered Astrolabe", "east"),
            north: ex("mw_mr_observatory_ne", "Sapphire Star-Well", "south"),
            south: ex(null, "Road Onward", "north", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_mr_observatory_se",
            x: 9, y: 6, icon: "🌉", title: "Bronze-Plank Crystal Fissure",
            stat: "agility", skill: "Perception", dc: 13,
            intro: "Sturdy bronze-bound planks bridge a jagged glowing cyan chasm tearing straight across the ruined marble courtyard.",
            passText: "Spotting a surveyor's strap hooked beneath the far plank, you haul up humming runed shards and heavy silver coin!",
            failText: "A bronze bolt pings sharply down into the chasm — drawing a Rift-Touched Gargoyle off the fractured pillars!",
            altLabel: "Check beneath the bronze plank bridge",
            gold: 42, xp: 56, item: "runed_shards",
            enemy: { name: "Rift-Touched Gargoyle", hp: 38, ac: 14, atk: 6, dmg: 8, xp: 76, gold: 42, biome: "ruins" }
          },
          fx: {
            effects: ["crystals", "arcane", "mist"],
            tint: "#22d3ee",
            crystalPts: [[0.54, 0.42], [0.48, 0.66], [0.44, 0.86], [0.14, 0.28], [0.86, 0.22]]
          }
        }
      }
    },
    {
      id: "mr_mirrorpools",
      name: "Mirrorpool Gardens",
      biome: "mystic_reach",
      legacyEncounterBiome: "ruins",
      fxTheme: "tower",
      icon: "✨",
      entryA: { quadId: "mw_mr_mirrorpools_nw", dir: "north" },
      exitB: { quadId: "mw_mr_mirrorpools_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_mr_mirrorpools_nw",
          name: "Mirrorpools • Garden Gazebo",
          img: "images/battlemaps/massive/mystic_reach/mr_mirrorpools_nw.webp",
          spawn: { x: 4, y: 4 },
          exitSpots: { north: spot("north", 4), east: spot("east", 6), south: spot("south", 4) },
          exits: {
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            east: ex("mw_mr_mirrorpools_ne", "Sky-Mirror Obelisks", "west"),
            south: ex("mw_mr_mirrorpools_sw", "Star-Pool Courtyard", "north")
          },
          poi: {
            id: "poi_mr_mirrorpools_nw",
            x: 9, y: 6, icon: "⛲", title: "Ivy-Wrapped Marble Gazebo",
            stat: "luck", skill: "Perception", dc: 12,
            intro: "Slender ivy-draped marble columns encircle a peaceful garden gazebo floor beside a mirror-clear turquoise reflecting pool.",
            passText: "Resting beneath the pale arches, you spot a forgotten satchel behind a bench stocked with a health potion and port silver!",
            failText: "Fallen blossoms blanket the flagstones, yet the quiet sunlit garden still restores a measure of vitality.",
            altLabel: "Search behind the gazebo columns",
            gold: 30, xp: 44, healPct: 0.30, item: "health_potion"
          },
          fx: {
            effects: ["water", "canopy", "birds", "leaves", "fireflies"],
            tint: "#38bdf8",
            waterPts: [[0.64, 0.42], [0.72, 0.54], [0.64, 0.64], [0.22, 0.88]],
            canopyPts: [[0.14, 0.14], [0.86, 0.14], [0.16, 0.86], [0.86, 0.86]]
          }
        },
        ne: {
          id: "mw_mr_mirrorpools_ne",
          name: "Mirrorpools • Sky-Mirror Obelisks",
          img: "images/battlemaps/massive/mystic_reach/mr_mirrorpools_ne.webp",
          spawn: { x: 4, y: 6 },
          exitSpots: { west: spot("west", 6), south: spot("south", 10) },
          exits: {
            west: ex("mw_mr_mirrorpools_nw", "Garden Gazebo", "east"),
            south: ex("mw_mr_mirrorpools_se", "Silver-Petal Portal Ring", "north")
          },
          poi: {
            id: "poi_mr_mirrorpools_ne",
            x: 11, y: 5, icon: "🔷", title: "Twin Quartz Obelisks & Basin",
            stat: "arcana", skill: "Arcana", dc: 13,
            intro: "Slender humming violet quartz obelisks flank a tranquil sky-mirror basin strewn with floating petals over submerged golden star mosaics.",
            passText: "Tracing the submerged star lines wakes a calm harmonic pulse — refilling your mana and lifting glowing runed shards to the rim!",
            failText: "The basin ripples gently out of tune, leaving only pale petals and a few stray coins glinting in the shallows.",
            altLabel: "Attune the twin quartz obelisks",
            gold: 34, xp: 50, mpPct: 0.45, item: "runed_shards"
          },
          fx: {
            effects: ["water", "crystals", "arcane", "fireflies"],
            tint: "#a78bfa",
            waterPts: [[0.54, 0.48], [0.62, 0.48], [0.68, 0.48], [0.14, 0.22], [0.16, 0.78]],
            crystalPts: [[0.46, 0.34], [0.80, 0.60]]
          }
        },
        sw: {
          id: "mw_mr_mirrorpools_sw",
          name: "Mirrorpools • Star-Pool Courtyard",
          img: "images/battlemaps/massive/mystic_reach/mr_mirrorpools_sw.webp",
          spawn: { x: 4, y: 4 },
          exitSpots: { north: spot("north", 3), west: spot("west", 2), south: spot("south", 5), east: spot("east", 6) },
          exits: {
            north: ex("mw_mr_mirrorpools_nw", "Garden Gazebo", "south"),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            south: ex(null, "Back to Road", "north", { external: true, role: "entryA" }),
            east: ex("mw_mr_mirrorpools_se", "Silver-Petal Portal Ring", "west")
          },
          poi: {
            id: "poi_mr_mirrorpools_sw",
            x: 10, y: 6, icon: "✨", title: "Star-Inlaid Mirror-Pool",
            stat: "spirit", skill: "Arcana", dc: 12,
            intro: "Crisp white stepping stones cross a geometric turquoise pool inlaid with glowing pale-gold star lines and soft floating lantern light.",
            passText: "Walking the stepping stones in harmonic order fills your mind with serene brilliance — restoring HP & MP and leaving a mana elixir!",
            failText: "Cool mist curls around your boots, yet pausing atop the tranquil pool still eases minor wounds.",
            altLabel: "Follow the stepping stones across",
            gold: 34, xp: 48, healPct: 0.35, mpPct: 0.35, item: "mana_elixir"
          },
          fx: {
            effects: ["water", "crystals", "arcane", "fireflies"],
            tint: "#67e8f9",
            waterPts: [[0.54, 0.48], [0.60, 0.56], [0.54, 0.68], [0.80, 0.80]],
            crystalPts: [[0.56, 0.52]]
          }
        },
        se: {
          id: "mw_mr_mirrorpools_se",
          name: "Mirrorpools • Silver-Petal Portal Ring",
          img: "images/battlemaps/massive/mystic_reach/mr_mirrorpools_se.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 10), east: spot("east", 7) },
          exits: {
            west: ex("mw_mr_mirrorpools_sw", "Star-Pool Courtyard", "east"),
            north: ex("mw_mr_mirrorpools_ne", "Sky-Mirror Obelisks", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_mr_mirrorpools_se",
            x: 10, y: 7, icon: "🌀", title: "Sunken Silver-Petal Portal Ring",
            stat: "arcana", skill: "Arcana", dc: 13,
            intro: "Fallen silver petals carpet a sunken dry circular stone portal-ring surrounded by carved chevron runes and four weathered marble benches.",
            passText: "Brushing silver petals clear of the outer chevrons triggers a quiet silver chime — revealing pure runed shards and ancient coins!",
            failText: "The chevron runes flash pale lavender as a sleek Mirror-Glass Automaton rises from the center ring!",
            altLabel: "Clear the silver-petal portal ring",
            gold: 46, xp: 60, item: "runed_shards",
            enemy: { name: "Mirror-Glass Automaton", hp: 40, ac: 15, atk: 7, dmg: 8, xp: 80, gold: 46, biome: "ruins" }
          },
          fx: {
            effects: ["crystals", "arcane", "leaves", "fireflies"],
            tint: "#e9d5ff",
            crystalPts: [[0.58, 0.64], [0.50, 0.64], [0.66, 0.64]]
          }
        }
      }
    },

    // =========================================================================
    // 7. FROSTBOUND MARCHES
    // =========================================================================
    {
      id: "fm_glacier_crack",
      name: "Glacier-Crack Basin",
      biome: "frostbound_marches",
      legacyEncounterBiome: "cliffs",
      fxTheme: "arctic",
      icon: "❄️",
      entryA: { quadId: "mw_fm_glacier_crack_nw", dir: "north" },
      exitB: { quadId: "mw_fm_glacier_crack_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_fm_glacier_crack_nw",
          name: "Glacier-Crack • Standing Rune Stones",
          img: "images/battlemaps/massive/frostbound_marches/fm_glacier_crack_nw.webp",
          spawn: { x: 10, y: 3 },
          exitSpots: { north: spot("north", 10), east: spot("east", 4), south: spot("south", 9) },
          exits: {
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            east: ex("mw_fm_glacier_crack_ne", "Frozen Shipwreck", "west"),
            south: ex("mw_fm_glacier_crack_sw", "Red-Flagged Shelter", "north")
          },
          poi: {
            id: "poi_fm_glacier_crack_nw",
            x: 7, y: 5, icon: "🗿", title: "Snow-Buried Standing Rune Stones",
            stat: "arcana", skill: "Arcana", dc: 12,
            intro: "Wind-scoured standing stones ring a frost-bare slate slab half-buried in sculpted blue-white snowdrifts beside a cracked ice stream.",
            passText: "Brushing frost off the northernmost glyph wakes a gentle sapphire hum — restoring mana and revealing cold-forged runed shards!",
            failText: "The wind steals the echo quickly, though stray traveler silver glints beneath the snow rim.",
            altLabel: "Clear frost from the slate slab",
            gold: 32, xp: 48, mpPct: 0.40, item: "runed_shards"
          },
          fx: {
            effects: ["snow", "aurora", "crystals", "mist"],
            tint: "#7dd3fc",
            crystalPts: [[0.40, 0.44], [0.80, 0.25], [0.76, 0.78]]
          }
        },
        ne: {
          id: "mw_fm_glacier_crack_ne",
          name: "Glacier-Crack • Frozen Shipwreck",
          img: "images/battlemaps/massive/frostbound_marches/fm_glacier_crack_ne.webp",
          spawn: { x: 4, y: 5 },
          exitSpots: { west: spot("west", 5), south: spot("south", 7) },
          exits: {
            west: ex("mw_fm_glacier_crack_nw", "Standing Rune Stones", "east"),
            south: ex("mw_fm_glacier_crack_se", "Sapphire Chasm Bridge", "north")
          },
          poi: {
            id: "poi_fm_glacier_crack_ne",
            x: 10, y: 5, icon: "🚢", title: "Glacier-Bound Ancient Shipwreck",
            stat: "luck", skill: "Perception", dc: 13,
            intro: "The frost-caked wooden prow and broken mast of an ancient hull jut eerily out of translucent sapphire glacial ice beside scattered crates.",
            passText: "Inside the dry frozen hold sits a waxed lantern-oil flask and a sealed sailor's lockbox thick with silver coin!",
            failText: "Ice cracks sharply underfoot — a frost-encrusted corsair spirit drags itself up the tilted deck!",
            altLabel: "Climb onto the frozen deck",
            gold: 42, xp: 56, item: "alchemical_oil",
            enemy: { name: "Rime-Cursed Corsair", hp: 38, ac: 14, atk: 6, dmg: 8, xp: 74, gold: 42, biome: "cliffs" }
          },
          fx: {
            effects: ["snow", "aurora", "crystals", "mist"],
            tint: "#38bdf8",
            crystalPts: [[0.58, 0.42], [0.24, 0.22], [0.82, 0.28], [0.30, 0.72]]
          }
        },
        sw: {
          id: "mw_fm_glacier_crack_sw",
          name: "Glacier-Crack • Red-Flagged Shelter",
          img: "images/battlemaps/massive/frostbound_marches/fm_glacier_crack_sw.webp",
          spawn: { x: 8, y: 4 },
          exitSpots: { north: spot("north", 9), south: spot("south", 7), east: spot("east", 4) },
          exits: {
            north: ex("mw_fm_glacier_crack_nw", "Standing Rune Stones", "south"),
            south: ex(null, "Back to Road", "north", { external: true, role: "entryA" }),
            east: ex("mw_fm_glacier_crack_se", "Sapphire Chasm Bridge", "west")
          },
          poi: {
            id: "poi_fm_glacier_crack_sw",
            x: 11, y: 7, icon: "🚩", title: "Abandoned Traveler Shelter",
            stat: "spirit", skill: "Survival", dc: 12,
            intro: "Snowbanks press against the low stone hearth walls of a roofless traveler shelter marked by a bright weathered red cloth trail-pole.",
            passText: "Stacked neatly behind the windward hearth lies dry tinder, a fresh torch, and a warming flask — restoring party vigor!",
            failText: "Snow has drifted across the firewood pile, though resting out of the biting wind still eases your fatigue.",
            altLabel: "Search beside the cold stone hearth",
            gold: 30, xp: 44, healPct: 0.35, item: "torch"
          },
          fx: {
            effects: ["snow", "aurora", "mist"],
            tint: "#bae6fd"
          }
        },
        se: {
          id: "mw_fm_glacier_crack_se",
          name: "Glacier-Crack • Sapphire Chasm Bridge",
          img: "images/battlemaps/massive/frostbound_marches/fm_glacier_crack_se.webp",
          spawn: { x: 5, y: 4 },
          exitSpots: { west: spot("west", 4), north: spot("north", 6), east: spot("east", 5) },
          exits: {
            west: ex("mw_fm_glacier_crack_sw", "Red-Flagged Shelter", "east"),
            north: ex("mw_fm_glacier_crack_ne", "Frozen Shipwreck", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_fm_glacier_crack_se",
            x: 10, y: 7, icon: "🌉", title: "Sapphire Glacier Chasm Bridge",
            stat: "agility", skill: "Perception", dc: 13,
            intro: "A narrow stone-rimmed timber bridge lined with red trail flags arches high over a radiant sapphire glacial crevasse.",
            passText: "Spotting a surveyor's satchel lashed neatly to the far stake, you recover pure sea-salt crystals and heavy arctic silver!",
            failText: "Frost snaps along the bridge timbers as a jagged Glacial Ice-Stalker leaps out of the chasm shadow!",
            altLabel: "Cross the narrow ice bridge carefully",
            gold: 44, xp: 58, item: "sea_salt",
            enemy: { name: "Glacial Ice-Stalker", hp: 40, ac: 14, atk: 7, dmg: 8, xp: 78, gold: 44, biome: "cliffs" }
          },
          fx: {
            effects: ["snow", "aurora", "crystals", "mist"],
            tint: "#22d3ee",
            crystalPts: [[0.54, 0.22], [0.60, 0.52], [0.46, 0.84]]
          }
        }
      }
    },
    {
      id: "fm_mammoth_hollow",
      name: "Frostpine Mammoth Hollow",
      biome: "frostbound_marches",
      legacyEncounterBiome: "cliffs",
      fxTheme: "arctic",
      icon: "❄️",
      entryA: { quadId: "mw_fm_mammoth_hollow_nw", dir: "west" },
      exitB: { quadId: "mw_fm_mammoth_hollow_se", dir: "south" },
      quads: {
        nw: {
          id: "mw_fm_mammoth_hollow_nw",
          name: "Mammoth Hollow • Windbreak Camp",
          img: "images/battlemaps/massive/frostbound_marches/fm_mammoth_hollow_nw.webp",
          spawn: { x: 4, y: 6 },
          exitSpots: { west: spot("west", 6), east: spot("east", 5), south: spot("south", 9) },
          exits: {
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_fm_mammoth_hollow_ne", "Icicle Cavern", "west"),
            south: ex("mw_fm_mammoth_hollow_sw", "Mammoth Ribcage", "north")
          },
          poi: {
            id: "poi_fm_mammoth_hollow_nw",
            x: 8, y: 4, icon: "⛺", title: "Stone Windbreak Winter Camp",
            stat: "spirit", skill: "Survival", dc: 12,
            intro: "A sheltered stone windbreak ring holds cold hearth ashes, bare tent poles, and frost-dusted chests beside the pine trail.",
            passText: "Under a dry wool tarp inside the windbreak sits a fresh healing potion and a neat leather pouch of northern coin!",
            failText: "The crates hold only frozen rations, yet pausing behind the stone ring warms tired hands.",
            altLabel: "Check the weathered supply chests",
            gold: 30, xp: 44, healPct: 0.30, item: "health_potion"
          },
          fx: {
            effects: ["snow", "aurora", "mist"],
            tint: "#bae6fd"
          }
        },
        ne: {
          id: "mw_fm_mammoth_hollow_ne",
          name: "Mammoth Hollow • Icicle Cavern",
          img: "images/battlemaps/massive/frostbound_marches/fm_mammoth_hollow_ne.webp",
          spawn: { x: 5, y: 5 },
          exitSpots: { west: spot("west", 5), north: spot("north", 15), south: spot("south", 8) },
          exits: {
            west: ex("mw_fm_mammoth_hollow_nw", "Windbreak Camp", "east"),
            north: ex(null, "Road Onward", "south", { external: true, role: "exitB" }),
            south: ex("mw_fm_mammoth_hollow_se", "Geothermal Hot-Spring", "north")
          },
          poi: {
            id: "poi_fm_mammoth_hollow_ne",
            x: 9, y: 3, icon: "🕳️", title: "Icicle-Lined Slate Cavern",
            stat: "agility", skill: "Stealth", dc: 13,
            intro: "Translucent icicles frame a dark arched slate cave mouth overlooking pale frost-ferns and heavy clawed tracks in the snow.",
            passText: "Creeping past the slumbering beast's den ledge, you lift a miner's bundle of rich iron ore and northern silver!",
            failText: "A sharp icicle snaps off the arch — waking a massive Frost-Fang Cave Bear inside the gloom!",
            altLabel: "Slip inside the icy cave mouth",
            gold: 44, xp: 60, item: "iron_ore",
            enemy: { name: "Frost-Fang Cave Bear", hp: 42, ac: 14, atk: 7, dmg: 9, xp: 82, gold: 44, biome: "cliffs" }
          },
          fx: {
            effects: ["snow", "aurora", "crystals", "mist"],
            tint: "#7dd3fc",
            crystalPts: [[0.50, 0.26], [0.44, 0.22], [0.58, 0.24]]
          }
        },
        sw: {
          id: "mw_fm_mammoth_hollow_sw",
          name: "Mammoth Hollow • Mammoth Ribcage",
          img: "images/battlemaps/massive/frostbound_marches/fm_mammoth_hollow_sw.webp",
          spawn: { x: 9, y: 3 },
          exitSpots: { north: spot("north", 9), south: spot("south", 9), east: spot("east", 5) },
          exits: {
            north: ex("mw_fm_mammoth_hollow_nw", "Windbreak Camp", "south"),
            south: ex(null, "Back to Road", "north", { external: true, role: "entryA" }),
            east: ex("mw_fm_mammoth_hollow_se", "Geothermal Hot-Spring", "west")
          },
          poi: {
            id: "poi_fm_mammoth_hollow_sw",
            x: 8, y: 5, icon: "🦴", title: "Colossal Frozen Mammoth Ribcage",
            stat: "might", skill: "Survival", dc: 13,
            intro: "Curving bleached-white ribs and towering ancient tusks arch out of sculpted blue-white snowdrifts beside the bone-ridge trail.",
            passText: "Sheltered inside the giant hollow ribcage rests a hunter's oil flask and a leather purse forgotten in an earlier thaw!",
            failText: "A low growl echoes between the bleached tusks — a sleek Winter-Mane Dire Wolf leaps from the drift!",
            altLabel: "Search beneath the giant ribs",
            gold: 40, xp: 54, item: "alchemical_oil",
            enemy: { name: "Winter-Mane Dire Wolf", hp: 38, ac: 14, atk: 6, dmg: 8, xp: 74, gold: 40, biome: "cliffs" }
          },
          fx: {
            effects: ["snow", "aurora", "mist"],
            tint: "#cbd5e1"
          }
        },
        se: {
          id: "mw_fm_mammoth_hollow_se",
          name: "Mammoth Hollow • Geothermal Hot-Spring",
          img: "images/battlemaps/massive/frostbound_marches/fm_mammoth_hollow_se.webp",
          spawn: { x: 5, y: 5 },
          exitSpots: { west: spot("west", 5), north: spot("north", 8), south: spot("south", 9) },
          exits: {
            west: ex("mw_fm_mammoth_hollow_sw", "Mammoth Ribcage", "east"),
            north: ex("mw_fm_mammoth_hollow_ne", "Icicle Cavern", "south"),
            south: ex(null, "Road Onward", "north", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_fm_mammoth_hollow_se",
            x: 8, y: 5, icon: "♨️", title: "Steaming Turquoise Geothermal Spring",
            stat: "spirit", skill: "Herbalism", dc: 12,
            intro: "Warm turquoise steam curls upward from a miraculously thawed emerald-moss basin framed by wet black basalt against deep winter snow.",
            passText: "Resting beside the mineral-warmed pool restores deep health and mana while yielding a pristine Mana Elixir!",
            failText: "Steam blurs your search among the wet reeds, though the soothing warmth still mends tired limbs.",
            altLabel: "Rest beside the steaming spring",
            gold: 34, xp: 50, healPct: 0.45, mpPct: 0.40, item: "mana_elixir"
          },
          fx: {
            effects: ["water", "snow", "mist", "fireflies"],
            tint: "#5eead4",
            waterPts: [[0.44, 0.42], [0.48, 0.48], [0.42, 0.52]]
          }
        }
      }
    },
    {
      id: "fm_rime_lake",
      name: "Rime-Glass Lake & Rune Islets",
      biome: "frostbound_marches",
      legacyEncounterBiome: "cliffs",
      fxTheme: "arctic",
      icon: "❄️",
      entryA: { quadId: "mw_fm_rime_lake_nw", dir: "west" },
      exitB: { quadId: "mw_fm_rime_lake_se", dir: "east" },
      quads: {
        nw: {
          id: "mw_fm_rime_lake_nw",
          name: "Rime-Glass Lake • Frozen Timber Dock",
          img: "images/battlemaps/massive/frostbound_marches/fm_rime_lake_nw.webp",
          spawn: { x: 4, y: 5 },
          exitSpots: { north: spot("north", 4), west: spot("west", 5), east: spot("east", 5), south: spot("south", 7) },
          exits: {
            north: ex(null, "Back to Road", "south", { external: true, role: "entryA" }),
            west: ex(null, "Back to Road", "east", { external: true, role: "entryA" }),
            east: ex("mw_fm_rime_lake_ne", "Sapphire Glacier Fissure", "west"),
            south: ex("mw_fm_rime_lake_sw", "Rune-Stone Islets", "north")
          },
          poi: {
            id: "poi_fm_rime_lake_nw",
            x: 10, y: 5, icon: "🚣", title: "Frosted Timber Dock & Skiffs",
            stat: "luck", skill: "Perception", dc: 12,
            intro: "Two ice-bound wooden skiffs rock silently beside a frosted timber dock strung with glowing iron lanterns and ice-fishing rope holes.",
            passText: "Inside the dry stern locker of the nearer skiff rests a corked keg of fine sea-salt and a purse of harbor coin!",
            failText: "The fishing ropes are frozen solid, though stray silver glints beside a frost-rimmed lantern post.",
            altLabel: "Inspect the frozen wooden skiffs",
            gold: 34, xp: 48, item: "sea_salt"
          },
          fx: {
            effects: ["snow", "aurora", "crystals", "torches"],
            tint: "#38bdf8",
            lightPts: [[0.42, 0.44], [0.75, 0.43]],
            crystalPts: [[0.58, 0.25], [0.68, 0.72], [0.84, 0.48]]
          }
        },
        ne: {
          id: "mw_fm_rime_lake_ne",
          name: "Rime-Glass Lake • Sapphire Glacier Fissure",
          img: "images/battlemaps/massive/frostbound_marches/fm_rime_lake_ne.webp",
          spawn: { x: 4, y: 5 },
          exitSpots: { west: spot("west", 5), south: spot("south", 9) },
          exits: {
            west: ex("mw_fm_rime_lake_nw", "Frozen Timber Dock", "east"),
            south: ex("mw_fm_rime_lake_se", "Submerged Ice Rune-Ring", "north")
          },
          poi: {
            id: "poi_fm_rime_lake_ne",
            x: 12, y: 3, icon: "💎", title: "Sapphire Glacier Fissure Cave",
            stat: "arcana", skill: "Perception", dc: 13,
            intro: "Radiant sapphire-cyan light pours from a shoreline glacier fissure hung with crisp icicles overlooking a pine-capped lake islet.",
            passText: "Chiseling delicately along the glowing fissure mouth yields bright runed shards and ancient frozen silver!",
            failText: "Crystalline wings flutter inside the blue glow — a Rime-Glass Ice Mephit Pack swirls out!",
            altLabel: "Examine the glowing blue fissure",
            gold: 42, xp: 56, item: "runed_shards",
            enemy: { name: "Rime-Glass Ice Mephit Pack", hp: 38, ac: 14, atk: 6, dmg: 8, xp: 76, gold: 42, biome: "cliffs" }
          },
          fx: {
            effects: ["snow", "aurora", "crystals", "mist"],
            tint: "#22d3ee",
            crystalPts: [[0.68, 0.26], [0.74, 0.22], [0.66, 0.36]]
          }
        },
        sw: {
          id: "mw_fm_rime_lake_sw",
          name: "Rime-Glass Lake • Rune-Stone Islets",
          img: "images/battlemaps/massive/frostbound_marches/fm_rime_lake_sw.webp",
          spawn: { x: 8, y: 3 },
          exitSpots: { north: spot("north", 8), east: spot("east", 6) },
          exits: {
            north: ex("mw_fm_rime_lake_nw", "Frozen Timber Dock", "south"),
            east: ex("mw_fm_rime_lake_se", "Submerged Ice Rune-Ring", "west")
          },
          poi: {
            id: "poi_fm_rime_lake_sw",
            x: 7, y: 6, icon: "🪨", title: "Rune-Stone Snowy Lake Islets",
            stat: "spirit", skill: "Arcana", dc: 12,
            intro: "Thick white ice shelves link rugged snowy lake islets studded with ancient rune-stones, frosted spruce trees, and stacked cairns.",
            passText: "Harmonizing the weathered islet cairns draws down pale arctic shimmer — renewing your mana and yielding a Mana Elixir!",
            failText: "The drifting lake frost silences the cairns quickly, though a few old coins glint beside the center stone.",
            altLabel: "Trace the weathered islet runes",
            gold: 34, xp: 48, mpPct: 0.40, item: "mana_elixir"
          },
          fx: {
            effects: ["snow", "aurora", "crystals", "mist"],
            tint: "#7dd3fc",
            crystalPts: [[0.38, 0.56], [0.62, 0.36], [0.80, 0.52]]
          }
        },
        se: {
          id: "mw_fm_rime_lake_se",
          name: "Rime-Glass Lake • Submerged Ice Rune-Ring",
          img: "images/battlemaps/massive/frostbound_marches/fm_rime_lake_se.webp",
          spawn: { x: 5, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 5), east: spot("east", 6) },
          exits: {
            west: ex("mw_fm_rime_lake_sw", "Rune-Stone Islets", "east"),
            north: ex("mw_fm_rime_lake_ne", "Sapphire Glacier Fissure", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_fm_rime_lake_se",
            x: 11, y: 6, icon: "🔮", title: "Submerged Arcane Ice Rune-Ring",
            stat: "arcana", skill: "Arcana", dc: 14,
            intro: "A giant radiant pale-cyan circular arcane rune-ring glows beneath crystal-clear translucent sapphire lake ice laced with white radial cracks.",
            passText: "Attuning your palm over the glowing center seal fills the party with luminous vigor — restoring HP & MP and lifting pure runed shards!",
            failText: "The deep ice booms beneath your boots as a towering Frost-Runed Lake Sentinel rises above the glowing ring!",
            altLabel: "Channel the submerged ice rune-ring",
            gold: 50, xp: 66, healPct: 0.35, mpPct: 0.50, item: "runed_shards",
            enemy: { name: "Frost-Runed Lake Sentinel", hp: 44, ac: 15, atk: 7, dmg: 9, xp: 88, gold: 50, biome: "cliffs" }
          },
          fx: {
            effects: ["snow", "aurora", "crystals", "arcane"],
            tint: "#22d3ee",
            crystalPts: [[0.60, 0.54], [0.54, 0.54], [0.66, 0.54], [0.60, 0.46], [0.60, 0.62]]
          }
        }
      }
    }
  ];

  const CLUSTERS_BY_BIOME = {};
  const QUADRANTS_BY_ID = {};
  const POIS_BY_QUAD = {};

  CLUSTERS.forEach((cluster) => {
    if (!CLUSTERS_BY_BIOME[cluster.biome]) CLUSTERS_BY_BIOME[cluster.biome] = [];
    CLUSTERS_BY_BIOME[cluster.biome].push(cluster);
    Object.entries(cluster.quads).forEach(([qKey, q]) => {
      q.clusterId = cluster.id;
      q.quadKey = qKey;
      q.biome = cluster.biome;
      q.legacyEncounterBiome = cluster.legacyEncounterBiome;
      q.fxTheme = cluster.fxTheme;
      q.icon = cluster.icon;
      QUADRANTS_BY_ID[q.id] = q;
      if (q.poi) {
        q.poi.zone = cluster.name;
        q.poi.quadName = q.name;
        POIS_BY_QUAD[q.id] = q.poi;
      }
      if (q.fx) mapFx[q.img] = q.fx;
    });
  });

  function scaleEnemy(e, lv) {
    const lvl = Math.max(1, Number(lv) || 1);
    const mult = 1 + (lvl - 1) * 0.22;
    return {
      name: e.name,
      desc: e.desc || "A territorial foe guarding this wilderness landmark.",
      hp: Math.max(18, Math.round(e.hp * mult)),
      ac: Math.min(19, Math.round(e.ac + Math.floor(lvl / 4))),
      atk: Math.min(13, Math.round(e.atk + Math.floor(lvl * 0.55))),
      dmg: Math.max(5, Math.round(e.dmg * (1 + (lvl - 1) * 0.16))),
      xp: Math.round(e.xp + lvl * 14),
      gold: Math.round(e.gold + lvl * 9),
      items: e.items || ["health_potion"],
      flee: 5,
      biome: e.biome || "thornwood"
    };
  }

  function buildPoiAdventure(poi, heroLevel = 1) {
    const lv = Math.max(1, Number(heroLevel) || 1);
    const zone = poi.zone || "Massive Wilderness";
    const baseDc = Math.max(9, Math.min(12, (poi.dc || 11) - 1));
    const bonusGold = Math.round((poi.gold || 25) + lv * 6);
    const bonusXp = Math.round((poi.xp || 35) + lv * 10);
    const failGold = Math.max(6, Math.round(bonusGold * 0.35));
    const failXp = Math.round(bonusXp * 0.5);
    const healHp = poi.healPct ? Math.max(6, Math.round((16 + lv * 5) * poi.healPct)) : 0;
    const healMp = poi.mpPct ? Math.max(4, Math.round((10 + lv * 3) * poi.mpPct)) : 0;
    const passOnEnter = {};
    if (poi.item) passOnEnter.item = poi.item;
    if (healHp) passOnEnter.healHp = healHp;
    if (healMp) passOnEnter.healMp = healMp;

    const hasEnemy = !!poi.enemy;
    const statName = poi.stat || "luck";
    const skillLabel = poi.skill || (statName.charAt(0).toUpperCase() + statName.slice(1));

    const choices = [
      {
        t: `${poi.icon || "✨"} Inspect carefully (${skillLabel})`,
        badge: `${skillLabel} DC ${baseDc}`,
        check: {
          stat: statName,
          skill: poi.skill || undefined,
          dc: baseDc,
          pass: 2,
          fail: hasEnemy ? 3 : 4,
          passMsg: "Your careful approach pays off!",
          failMsg: hasEnemy ? "Your movement disturbs something dangerous!" : "You miss the finer trick, though not all is lost."
        }
      },
      {
        t: poi.altLabel || "Approach boldly and search",
        to: hasEnemy ? 3 : 4
      },
      {
        t: "Step back and leave it alone for now",
        to: 5
      }
    ];

    const pages = {
      1: {
        zone,
        title: poi.title,
        text: poi.intro,
        choices
      },
      2: {
        zone,
        title: "Wilderness Discovery",
        text: poi.passText,
        ...(Object.keys(passOnEnter).length ? { onEnter: passOnEnter } : {}),
        ending: {
          type: "true",
          title: `${poi.title} Explored`,
          xp: bonusXp,
          gold: bonusGold,
          trophy: ""
        },
        choices: []
      },
      4: {
        zone,
        title: "Modest Find",
        text: poi.failText,
        ending: {
          type: "true",
          title: `${poi.title} Checked`,
          xp: failXp,
          gold: failGold,
          trophy: ""
        },
        choices: []
      },
      5: {
        zone,
        title: "Stepping Back",
        text: "You note the landmark carefully and step back onto the wilderness path.",
        ending: {
          type: "true",
          title: "Returned to the Trail",
          xp: 0,
          gold: 0,
          trophy: ""
        },
        choices: []
      }
    };

    if (hasEnemy) {
      pages[3] = {
        zone,
        title: "Wilderness Ambush!",
        text: poi.failText,
        enemy: Object.assign(scaleEnemy(poi.enemy, lv), {
          items: poi.item ? [poi.item] : ["health_potion"],
          flee: 5
        }),
        choices: [{ t: "Claim the spoils from the cleared landmark!", to: 6 }]
      };
      pages[6] = {
        zone,
        title: "Spoils Claimed",
        text: "With the threat defeated, you safely search the landmark and claim its cache before returning to the wilderness trail.",
        ...(poi.item ? { onEnter: { item: poi.item } } : {}),
        ending: {
          type: "true",
          title: `${poi.title} Cleared`,
          xp: Math.round(bonusXp * 0.8),
          gold: Math.round(bonusGold * 0.8),
          trophy: ""
        },
        choices: []
      };
    }

    return {
      id: "_wilderness_encounter",
      isRandomEncounter: true,
      title: poi.title,
      subtitle: `${zone} • Wilderness Discovery`,
      difficulty: "Exploration",
      recommendedLevel: lv,
      totalPages: Object.keys(pages).length,
      pages
    };
  }

  // Bind roads to outward-facing portals on the actual 2x2 artwork.
  const OPPOSITE = {north:"south",south:"north",east:"west",west:"east"};
  const OUTER_SIDES = {nw:["north","west"],ne:["north","east"],sw:["south","west"],se:["south","east"]};
  function portals(cluster,dir) {
    return Object.entries(cluster?.quads||{}).flatMap(([key,q])=>
      (OUTER_SIDES[key]||[]).filter(d=>(!dir||d===dir)&&q.exits?.[d]?.external&&q.exitSpots?.[d]?.spawn)
        .map(d=>({quadId:q.id,dir:d,role:q.exits[d].role})));
  }
  function directionalPair(cluster,fromA,fromB=OPPOSITE[fromA]) {
    if(!OPPOSITE[fromA]||fromB!==OPPOSITE[fromA])return null;
    const a=portals(cluster,OPPOSITE[fromA]),b=portals(cluster,OPPOSITE[fromB]);
    const rank=(p,preferred)=>p.quadId===preferred?.quadId&&p.dir===preferred?.dir?0:1;
    a.sort((x,y)=>rank(x,cluster.entryA)-rank(y,cluster.entryA));
    b.sort((x,y)=>rank(x,cluster.exitB)-rank(y,cluster.exitB));
    for(const pa of a)for(const pb of b)if(pa.quadId!==pb.quadId)return {portalA:pa,portalB:pb};
    return null;
  }
  function bindDirection(cluster,nodeA,nodeB,dirA,dirB=OPPOSITE[dirA]){
    const pair=directionalPair(cluster,dirA,dirB);
    return pair?{clusterId:cluster.id,nodeA,nodeB,returnDirToA:dirA,returnDirToB:dirB,...pair}:null;
  }
  function matchesPortal(p,quadId,dir){return !!p&&p.quadId===quadId&&p.dir===dir;}
  function externalDestination(binding,quadId,dir,legacyRole){
    if(!binding)return null;
    if(binding.portalA&&binding.portalB){
      if(matchesPortal(binding.portalA,quadId,dir))return {targetId:binding.nodeA,spawnDir:binding.returnDirToA};
      if(matchesPortal(binding.portalB,quadId,dir))return {targetId:binding.nodeB,spawnDir:binding.returnDirToB};
      return null;
    }
    // Preserve an escape route for saves already inside a legacy cluster.
    return legacyRole==="entryA"?{targetId:binding.nodeA,spawnDir:binding.returnDirToA||"south"}:{targetId:binding.nodeB,spawnDir:binding.returnDirToB||"north"};
  }

  window.OAKHAVEN.MASSIVE_WILDERNESS = {
    OPPOSITE,portals,directionalPair,bindDirection,externalDestination,
    CLUSTERS,
    CLUSTERS_BY_BIOME,
    QUADRANTS_BY_ID,
    POIS_BY_QUAD,
    buildPoiAdventure
  };
})();
