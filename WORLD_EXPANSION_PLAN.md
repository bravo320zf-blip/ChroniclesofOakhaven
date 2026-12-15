# Chronicles of Oakhaven — World Expansion Roadmap

A living reference for the multi-phase expansion of Nortaria's world scale, path network, quest entrances, and exploration feel.

---

## Phase 1 — Road Expansion, Spaced Quest Entrances & Atmospheric Exit Light (Implemented)

- **Expanded Inter-Settlement Travel (10–15 Path Maps):**
  - Deterministically expanded road and trail chains between Nortaria's villages, towns, and cities via `data/maps/world_expansion.js` so traveling between settlements spans **10 to 15 path battlemaps** instead of 1–3 maps.
  - Preserved all existing node IDs and `approach_*` border/settlement gate maps so existing hero saves and settlement links remain valid.
- **Spread-Out Quest Entrances & Multi-Map Spur Trails:**
  - Moved Emerald Heartland's 63 quest entrances off `approach_*` gate maps and off consecutive road tiles.
  - Paired North–South crossroads (`west` + `east`) onto spaced-out **4-way countryside crossroads** (`emerald_heartland_crossroads_4way_v1..5.jpg`), and placed single East–West spurs onto spaced **3-way countryside T-junctions** (`emerald_heartland_fork_t_v1..5.jpg` / `full/fork.webp`).
  - Removed mismatched village-house scenes (`full/village.webp`, `full/east.webp`) and straight-bridge images from multi-way countryside trail junctions in `js/nortaria_layouts.js`.
  - Built **1 to 4 battlemap deep side-trails** (`spur_<questId>_<step>`) with natural bends (`full/heartland.webp` / `full/heartland_n.webp`) leading off main roads to hidden quest entrances.
- **Sunlight Edge Highlights (No Destination Label Spoilers):**
  - Removed text/arrow exit boxes from trail & outskirts maps so routes aren't spoiled at a glance.
  - Added warm golden **sunlight beams shining inward from outside the map edge** whenever you hover over an exit or long-press anywhere on an outskirts/trail map.

---

## Phase 2 — Remaining Biome Art & Villages (In Progress)

- **Village & Town Art Overhaul (12 / 18 Remaining — Awaiting Image Quota Reset):**
  - Batch 1 (Emerald Heartland 6/6) complete: `Briarwatch`, `Riverwood`, `Stonebridge`, `Bramblewood`, `Miller's Crossing`, `Emberton`.
  - Batch 2 (Shadowfen & Highland Moors — 6): `Blackwater`, `Bogsend`, `Brahrwatch`, `Cragside`, `Loch Caledon`, `Varad Loch`.
  - Batch 3 (Ironreach, Sylvan Canopy, Mystic Reach & Frostbound Marches — 6): `Ironvein`, `Duskwood`, `Port Mistwater (East)`, `Eldergrove`, `Northwatch Reach (North Bay)`, `Icewind Vale`.
- **Remaining Biome Quest Entrance Battlemaps (Queued with User Art):**
  - Shadowfen Marshes quest entrances (next up).
  - Highland Moors, Ironreach, Sylvan Canopy, Mystic Reach, Frostbound Marches, and Ashlands quest entrances.
  - Wired into spaced junctions + multi-map spur trails in `data/maps/quest_entrances.js`.

---

## Phase 3 — Massive 4× Explorable Wilderness Battlemaps (Queued After Quest Entrances)

- **Target Scale:**
  - Create **massive wilderness battlemaps (`4×` larger than standard `18×12` maps — `36×24` tile grids / 2×2 viewport scaling)** with a smooth hero-centered scrolling camera.
- **Target Density Between Settlements:**
  - Mix **10 to 15 path battlemaps** with **2 to 6 massive wilderness battlemaps** between each Village, Town, and City so long journeys feel truly expansive rather than straight corridors.
- **Graph & Exit Design:**
  - Link massive wilderness battlemaps together with other wilderness battlemaps and road chains at staggered entry edges (north/south/east/west clearings, rivers, ridges, ruins) to break up straight paths.
  - Tuck deep quest-entrance spurs, secret bivouacs, shrines, foraging glades, and ambush clearings off remote corners of wilderness zones.
- **Gameplay Integration:**
  - Camera follow + edge pan + zoom toggle, persistent explored fog/landmarks inside each `36×24` zone, animated biome flora/water/weather, and daylight/nighttime encounter scaling.

---

## Phase 4 — Boat Voyages & The Shattered Isles (9th Biome)

- **Captain-Booked Sea Voyages & Ship Deck Encounters:**
  - Replace overland-style walking over open water on all **4 `sea_lane` routes**:
    - `Pirate Bay (Elderwood Coast) ↔ The Shattered Isles` (primary ferry/smuggler passage from Pirate Bay's docks; remove the overland/lava `Ruined Obsidian Outposts ↔ The Shattered Isles` crossing or lock a secret smuggler's skiff route behind discovery/quest progression)
    - `Greyhaven Port ↔ Loch Caledon`
    - `Loch Caledon ↔ Northport`
  - Add a **Harbor Master / Ship Captain** at port docks to book passage across sea lanes, complete with **Ship Deck encounters** (pirate boarders, sea serpents, storm navigation skill checks, reef hazards, and salvage crates).
- **New 9th Biome — *The Shattered Isles*:**
  - Give **The Shattered Isles** its own dedicated coastal archipelago biome identity instead of Ashlands volcanic lava roads.
  - **Archipelago Path Battlemap Set:** Generate matching `straight_ew`, `straight_ns`, `fork_t`, `crossroads_4way`, and coastal bend maps featuring swaying rope-and-plank bridges spanning turquoise sea channels, tidal sandbars, weathered sea cliffs, driftwood piers, and mossy sea-shrine ruins.
  - **Multi-Islet Exploration:** Land at the Shattered Isles **Landing Cove / Smuggler's Pier** and explore connected island path chains, **4× massive island wilderness battlemaps** (Phase 3), and dedicated nautical, pirate, and sunken-ruin quest entrances.
