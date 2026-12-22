// Chronicles of Oakhaven — Option C Connected 2x2 Massive Wilderness Regions
// Batch 1: Emerald Heartland (3 clusters = 12 maps) + Shadowfen Marshes (3 clusters = 12 maps) = 24 maps.
// Every quadrant registers exact hand-measured exitSpots, live VttMapFX profiles, and a handcrafted exploration POI.
(function () {
  window.OAKHAVEN = window.OAKHAVEN || {};
  window.OAKHAVEN.battleMaps = window.OAKHAVEN.battleMaps || {};
  const mapFx = (window.OAKHAVEN.battleMaps.mapFx = window.OAKHAVEN.battleMaps.mapFx || {});

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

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
          spawn: { x: 6, y: 7 },
          exitSpots: { north: spot("north", 4), south: spot("south", 5), east: spot("east", 4) },
          exits: {
            north: ex("mw_eh_kingsford_nw", "Ruined Tollhouse", "south"),
            south: ex(null, "Back to Road", "north", { external: true, role: "entryA" }),
            east: ex("mw_eh_kingsford_se", "Smugglers' Ford", "west")
          },
          poi: {
            id: "poi_eh_kingsford_sw",
            x: 10, y: 5, icon: "🌉", title: "Shattered Viaduct Bridge",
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
          exitSpots: { north: spot("north", 11), east: spot("east", 6), south: spot("south", 11) },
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
          spawn: { x: 6, y: 6 },
          exitSpots: { west: spot("west", 6), south: spot("south", 11) },
          exits: {
            west: ex("mw_sf_blackreed_nw", "Mud-Hillock Camp", "east"),
            south: ex("mw_sf_blackreed_se", "Toadstool Rune-Ring", "north")
          },
          poi: {
            id: "poi_sf_blackreed_ne",
            x: 11, y: 5, icon: "🗿", title: "Tilted Black Basalt Obelisk",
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
          spawn: { x: 7, y: 6 },
          exitSpots: { west: spot("west", 6), north: spot("north", 6), east: spot("east", 7) },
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
          spawn: { x: 7, y: 6 },
          exitSpots: { west: spot("west", 7), north: spot("north", 5), east: spot("east", 7) },
          exits: {
            west: ex("mw_sf_greenflame_sw", "Cyclopean Gateway", "east"),
            north: ex("mw_sf_greenflame_ne", "Marsh Gas Vents", "south"),
            east: ex(null, "Road Onward", "west", { external: true, role: "exitB" })
          },
          poi: {
            id: "poi_sf_greenflame_se",
            x: 9, y: 7, icon: "🟢", title: "Greenflame Vault Lid",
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

  window.OAKHAVEN.MASSIVE_WILDERNESS = {
    CLUSTERS,
    CLUSTERS_BY_BIOME,
    QUADRANTS_BY_ID,
    POIS_BY_QUAD,
    buildPoiAdventure
  };
})();
