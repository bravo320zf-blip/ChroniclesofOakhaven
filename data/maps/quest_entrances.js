/* ============================================================
   CHRONICLES OF OAKHAVEN — QUEST ENTRANCES & CITY QUEST STARTS
   Auto-generated wiring for 63 Emerald Heartland + 14 Shadowfen Marshes
   + 35 Highland Moors & Western Coast + 26 Ironreach Mountains
   + 22 Sylvan Canopy + 28 Mystic Reach + 15 Frostbound Marches
   + 26 Ashlands & Shattered Isles dungeon entrances (229 total, hidden on
   the World Map until their connecting battlemap is discovered) plus
   45 City, Village & Dock quest-start locations across Nortaria.
   ============================================================ */
(() => {
  "use strict";
  window.OAKHAVEN = window.OAKHAVEN || {};
  const g = window.OAKHAVEN.NORTARIA_WORLD_GRAPH;
  if (!g || !g.nodes) return;
  const nodes = g.nodes;
  const locations = g.locations || (g.locations = []);

  const EMERALD_ENTRANCES = [
  {
    "questId": "bk_b2_dib_1",
    "nodeId": "ent_bk_b2_dib_1",
    "title": "Adventures of Dib I: Impregnable Fortress of Dib",
    "landmarkName": "Oakhaven Trade Road",
    "recommendedLevel": 1,
    "parentNodeId": "nt_oakhaven_west_fork",
    "parentNodeName": "Emerald Heartland — Briarwatch & Stonebridge Fork",
    "dirFromParent": "north",
    "spurLabel": "🪨 Crumbled Stone Track",
    "icon": "🏛️",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b2_dib_1.webp",
    "mapPos": {
      "xPct": 43.78,
      "yPct": 72.24
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland — Briarwatch & Stonebridge Fork and follow the North side-trail toward Oakhaven Trade Road."
  },
  {
    "questId": "bk_b2_cat_and_mouse",
    "nodeId": "ent_bk_b2_cat_and_mouse",
    "title": "Cat and Mouse",
    "landmarkName": "Per-Bastet • River of Sand",
    "recommendedLevel": 1,
    "parentNodeId": "nt_briarwatch_to_riverwood_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Briarwatch → Riverwood 1/1)",
    "dirFromParent": "east",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b2_cat_and_mouse.webp",
    "mapPos": {
      "xPct": 44.63,
      "yPct": 72.63
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Briarwatch → Riverwood 1/1) and follow the East side-trail toward Per-Bastet • River of Sand."
  },
  {
    "questId": "bk_b17_tob3_dromedaries",
    "nodeId": "ent_bk_b17_tob3_dromedaries",
    "title": "Flight of the Dromedaries",
    "landmarkName": "Scorching Dunes • Broken Tether",
    "recommendedLevel": 1,
    "parentNodeId": "nt_stonebridge_south_fork",
    "parentNodeName": "Emerald Heartland — Stonebridge Delta Fork",
    "dirFromParent": "south",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_dromedaries.webp",
    "mapPos": {
      "xPct": 42.49,
      "yPct": 86.31
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland — Stonebridge Delta Fork and follow the South side-trail toward Scorching Dunes • Broken Tether."
  },
  {
    "questId": "bk_b22_fowl_1",
    "nodeId": "ent_bk_b22_fowl_1",
    "title": "Fowl Play I: Trouble in Belcassel",
    "landmarkName": "Belcassel Valley",
    "recommendedLevel": 1,
    "parentNodeId": "nt_oakhaven_village_to_emberton_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Oakhaven Village → Emberton 1/2)",
    "dirFromParent": "north",
    "spurLabel": "🪵 Rutted Country Lane",
    "icon": "🌾",
    "fxTheme": "plains",
    "imgPath": "images/battlemaps/entrances/ent_bk_b22_fowl_1.webp",
    "mapPos": {
      "xPct": 47.12,
      "yPct": 69.08
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Oakhaven Village → Emberton 1/2) and follow the North side-trail toward Belcassel Valley."
  },
  {
    "questId": "bk_b17_tob3_proudheart",
    "nodeId": "ent_bk_b17_tob3_proudheart",
    "title": "Proudheart's Predator Problem",
    "landmarkName": "Proudheart Farm • Moonlit Pasture",
    "recommendedLevel": 1,
    "parentNodeId": "nt_oakhaven_village_to_emberton_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Oakhaven Village → Emberton 1/2)",
    "dirFromParent": "south",
    "spurLabel": "🪵 Rutted Country Lane",
    "icon": "🌾",
    "fxTheme": "plains",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_proudheart.webp",
    "mapPos": {
      "xPct": 47.12,
      "yPct": 73.28
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Oakhaven Village → Emberton 1/2) and follow the South side-trail toward Proudheart Farm • Moonlit Pasture."
  },
  {
    "questId": "bk_bol_01_rat_gang",
    "nodeId": "ent_bk_bol_01_rat_gang",
    "title": "The Riverfront Rat Gang",
    "landmarkName": "Old Dockyards",
    "recommendedLevel": 1,
    "parentNodeId": "nt_oakhaven_village_to_emberton_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Oakhaven Village → Emberton 2/2)",
    "dirFromParent": "north",
    "spurLabel": "🕳️ Dark Hollow Trail",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_01_rat_gang.webp",
    "mapPos": {
      "xPct": 48.78,
      "yPct": 68.38
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Oakhaven Village → Emberton 2/2) and follow the North side-trail toward Old Dockyards."
  },
  {
    "questId": "bk_b20_scorpions_shadow",
    "nodeId": "ent_bk_b20_scorpions_shadow",
    "title": "The Scorpion's Shadow",
    "landmarkName": "Desert Tower Approach",
    "recommendedLevel": 1,
    "parentNodeId": "nt_oakhaven_village_to_emberton_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Oakhaven Village → Emberton 2/2)",
    "dirFromParent": "south",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b20_scorpions_shadow.webp",
    "mapPos": {
      "xPct": 48.78,
      "yPct": 72.58
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Oakhaven Village → Emberton 2/2) and follow the South side-trail toward Desert Tower Approach."
  },
  {
    "questId": "bk_b17_tob3_farmyard",
    "nodeId": "ent_bk_b17_tob3_farmyard",
    "title": "Furor in the Farmyard",
    "landmarkName": "Hundedel Farm • Fortified Fence",
    "recommendedLevel": 2,
    "parentNodeId": "approach_nt_oakhaven_west_fork_poi_briarwatch",
    "parentNodeName": "Briarwatch Approach",
    "dirFromParent": "north",
    "spurLabel": "🪵 Rutted Country Lane",
    "icon": "🌾",
    "fxTheme": "plains",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_farmyard.webp",
    "mapPos": {
      "xPct": 43.23,
      "yPct": 73.56
    },
    "clue": "Head into the Emerald Heartland near Briarwatch Approach and follow the North side-trail toward Hundedel Farm • Fortified Fence."
  },
  {
    "questId": "bk_b13_tenebrous_plain",
    "nodeId": "ent_bk_b13_tenebrous_plain",
    "title": "Hunters of the Tenebrous Plain",
    "landmarkName": "Tenebrous Plain • Banks of the Lethe",
    "recommendedLevel": 2,
    "parentNodeId": "poi_whispering_crypts",
    "parentNodeName": "Whispering Crypts",
    "dirFromParent": "north",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b13_tenebrous_plain.webp",
    "mapPos": {
      "xPct": 51.56,
      "yPct": 64.68
    },
    "clue": "Head into the Emerald Heartland near Whispering Crypts and follow the North side-trail toward Tenebrous Plain • Banks of the Lethe."
  },
  {
    "questId": "bk_b16_marg_honey_queen",
    "nodeId": "ent_bk_b16_marg_honey_queen",
    "title": "The Honey Queen",
    "landmarkName": "Deep Forest • Meadow of Purple Flowers",
    "recommendedLevel": 2,
    "parentNodeId": "approach_nt_oakhaven_west_fork_poi_briarwatch",
    "parentNodeName": "Briarwatch Approach",
    "dirFromParent": "south",
    "spurLabel": "🌿 Overgrown Fairy Trail",
    "icon": "✨",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b16_marg_honey_queen.webp",
    "mapPos": {
      "xPct": 43.23,
      "yPct": 77.76
    },
    "clue": "Head into the Emerald Heartland near Briarwatch Approach and follow the South side-trail toward Deep Forest • Meadow of Purple Flowers."
  },
  {
    "questId": "bk_b24_light_of_memoria",
    "nodeId": "ent_bk_b24_light_of_memoria",
    "title": "The Light of Memoria",
    "landmarkName": "Uprooted Forest Archway",
    "recommendedLevel": 2,
    "parentNodeId": "approach_nt_oakhaven_west_fork_poi_stonebridge",
    "parentNodeName": "Stonebridge Approach",
    "dirFromParent": "east",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b24_light_of_memoria.webp",
    "mapPos": {
      "xPct": 44.35,
      "yPct": 77.56
    },
    "clue": "Head into the Emerald Heartland near Stonebridge Approach and follow the East side-trail toward Uprooted Forest Archway."
  },
  {
    "questId": "bandit_citadel",
    "nodeId": "ent_bandit_citadel",
    "title": "The Ravencrest Bandit Citadel",
    "landmarkName": "Fort Approach • Hilltop Palisade",
    "recommendedLevel": 2,
    "parentNodeId": "approach_nt_oakhaven_west_fork_poi_stonebridge",
    "parentNodeName": "Stonebridge Approach",
    "dirFromParent": "west",
    "spurLabel": "🪨 Crumbled Stone Track",
    "icon": "🏛️",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bandit_citadel.webp",
    "mapPos": {
      "xPct": 40.65,
      "yPct": 77.56
    },
    "clue": "Head into the Emerald Heartland near Stonebridge Approach and follow the West side-trail toward Fort Approach • Hilltop Palisade."
  },
  {
    "questId": "sseth_temple",
    "nodeId": "ent_sseth_temple",
    "title": "The Sunken Temple of Sseth",
    "landmarkName": "Sunken Courtyard",
    "recommendedLevel": 2,
    "parentNodeId": "approach_nt_stonebridge_south_fork_poi_stonebridge",
    "parentNodeName": "Stonebridge Approach",
    "dirFromParent": "east",
    "spurLabel": "🏜️ Ancient Caravan Track",
    "icon": "🏺",
    "fxTheme": "desert",
    "imgPath": "images/battlemaps/entrances/ent_sseth_temple.webp",
    "mapPos": {
      "xPct": 43.7,
      "yPct": 82.49
    },
    "clue": "Head into the Emerald Heartland near Stonebridge Approach and follow the East side-trail toward Sunken Courtyard."
  },
  {
    "questId": "bk_b9_tob2_1_track_thief",
    "nodeId": "ent_bk_b9_tob2_1_track_thief",
    "title": "To Track a Thief",
    "landmarkName": "Kolchak Counting House",
    "recommendedLevel": 2,
    "parentNodeId": "approach_nt_stonebridge_south_fork_poi_stonebridge",
    "parentNodeName": "Stonebridge Approach",
    "dirFromParent": "west",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b9_tob2_1_track_thief.webp",
    "mapPos": {
      "xPct": 40,
      "yPct": 82.49
    },
    "clue": "Head into the Emerald Heartland near Stonebridge Approach and follow the West side-trail toward Kolchak Counting House."
  },
  {
    "questId": "bk_b19_mossbeard_1",
    "nodeId": "ent_bk_b19_mossbeard_1",
    "title": "Trouble at Mossbeard Mill I: Shadows Over Moonbright",
    "landmarkName": "Moonbright Edge",
    "recommendedLevel": 2,
    "parentNodeId": "approach_nt_stonebridge_south_fork_poi_bramblewood",
    "parentNodeName": "Bramblewood Approach",
    "dirFromParent": "north",
    "spurLabel": "🪵 Rutted Country Lane",
    "icon": "🌾",
    "fxTheme": "plains",
    "imgPath": "images/battlemaps/entrances/ent_bk_b19_mossbeard_1.webp",
    "mapPos": {
      "xPct": 40.45,
      "yPct": 82.28
    },
    "clue": "Head into the Emerald Heartland near Bramblewood Approach and follow the North side-trail toward Moonbright Edge."
  },
  {
    "questId": "bk_b21_bramble_king",
    "nodeId": "ent_bk_b21_bramble_king",
    "title": "Wrath of the Bramble King",
    "landmarkName": "Overgrown Tower Base",
    "recommendedLevel": 2,
    "parentNodeId": "approach_nt_stonebridge_south_fork_poi_bramblewood",
    "parentNodeName": "Bramblewood Approach",
    "dirFromParent": "south",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b21_bramble_king.webp",
    "mapPos": {
      "xPct": 40.45,
      "yPct": 86.47
    },
    "clue": "Head into the Emerald Heartland near Bramblewood Approach and follow the South side-trail toward Overgrown Tower Base."
  },
  {
    "questId": "bk_b17_tob3_evil_rises",
    "nodeId": "ent_bk_b17_tob3_evil_rises",
    "title": "Evil Rises",
    "landmarkName": "Amaranth's Bakery • Flour-Dusted Front",
    "recommendedLevel": 3,
    "parentNodeId": "approach_nt_briarwatch_to_riverwood_1_poi_briarwatch",
    "parentNodeName": "Briarwatch Approach",
    "dirFromParent": "east",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_evil_rises.webp",
    "mapPos": {
      "xPct": 44.35,
      "yPct": 74.6
    },
    "clue": "Head into the Emerald Heartland near Briarwatch Approach and follow the East side-trail toward Amaranth's Bakery • Flour-Dusted Front."
  },
  {
    "questId": "bk_b17_tob3_harvest_fangs",
    "nodeId": "ent_bk_b17_tob3_harvest_fangs",
    "title": "Harvest Fangs",
    "landmarkName": "Sycamore Crossing • Withered Fields",
    "recommendedLevel": 3,
    "parentNodeId": "approach_nt_briarwatch_to_riverwood_1_poi_briarwatch",
    "parentNodeName": "Briarwatch Approach",
    "dirFromParent": "west",
    "spurLabel": "🪵 Rutted Country Lane",
    "icon": "🌾",
    "fxTheme": "plains",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_harvest_fangs.webp",
    "mapPos": {
      "xPct": 40.65,
      "yPct": 74.6
    },
    "clue": "Head into the Emerald Heartland near Briarwatch Approach and follow the West side-trail toward Sycamore Crossing • Withered Fields."
  },
  {
    "questId": "ul_midden_flayed",
    "nodeId": "ent_ul_midden_flayed",
    "title": "Midden of the Flayed",
    "landmarkName": "Sinkhole Ledge",
    "recommendedLevel": 3,
    "parentNodeId": "approach_nt_briarwatch_to_brahrwatch_1_poi_briarwatch",
    "parentNodeName": "Briarwatch Approach",
    "dirFromParent": "north",
    "spurLabel": "🪦 Hidden Crypt Path",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_ul_midden_flayed.webp",
    "mapPos": {
      "xPct": 40.69,
      "yPct": 74.91
    },
    "clue": "Head into the Emerald Heartland near Briarwatch Approach and follow the North side-trail toward Sinkhole Ledge."
  },
  {
    "questId": "bk_b14_strange_alchemy",
    "nodeId": "ent_bk_b14_strange_alchemy",
    "title": "Strange Alchemy",
    "landmarkName": "Warped Riverbank • Alchemist's Isle",
    "recommendedLevel": 3,
    "parentNodeId": "approach_nt_briarwatch_to_brahrwatch_1_poi_briarwatch",
    "parentNodeName": "Briarwatch Approach",
    "dirFromParent": "south",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_strange_alchemy.webp",
    "mapPos": {
      "xPct": 40.69,
      "yPct": 79.11
    },
    "clue": "Head into the Emerald Heartland near Briarwatch Approach and follow the South side-trail toward Warped Riverbank • Alchemist's Isle."
  },
  {
    "questId": "bk_b8_prep_3_claret",
    "nodeId": "ent_bk_b8_prep_3_claret",
    "title": "The Claret Wellspring",
    "landmarkName": "The Soundless Vault",
    "recommendedLevel": 3,
    "parentNodeId": "approach_nt_bramblewood_to_brahrwatch_1_poi_bramblewood",
    "parentNodeName": "Bramblewood Approach",
    "dirFromParent": "north",
    "spurLabel": "🪦 Hidden Crypt Path",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b8_prep_3_claret.webp",
    "mapPos": {
      "xPct": 37.28,
      "yPct": 80.96
    },
    "clue": "Head into the Emerald Heartland near Bramblewood Approach and follow the North side-trail toward The Soundless Vault."
  },
  {
    "questId": "bk_b14_anax_apogeion",
    "nodeId": "ent_bk_b14_anax_apogeion",
    "title": "The Lost Temple of Anax Apogeion",
    "landmarkName": "Dunes of the Wastes • Buried Pylon",
    "recommendedLevel": 3,
    "parentNodeId": "approach_nt_bramblewood_to_brahrwatch_1_poi_bramblewood",
    "parentNodeName": "Bramblewood Approach",
    "dirFromParent": "south",
    "spurLabel": "🪦 Hidden Crypt Path",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_anax_apogeion.webp",
    "mapPos": {
      "xPct": 37.28,
      "yPct": 85.16
    },
    "clue": "Head into the Emerald Heartland near Bramblewood Approach and follow the South side-trail toward Dunes of the Wastes • Buried Pylon."
  },
  {
    "questId": "bk_b13_weeper_shadow",
    "nodeId": "ent_bk_b13_weeper_shadow",
    "title": "The Weeper in Shadow",
    "landmarkName": "The Living Wood • Womford Road",
    "recommendedLevel": 3,
    "parentNodeId": "nt_crypts_east_fork",
    "parentNodeName": "Emerald Heartland — Barrow Road Fork",
    "dirFromParent": "north",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b13_weeper_shadow.webp",
    "mapPos": {
      "xPct": 53.04,
      "yPct": 64.51
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland — Barrow Road Fork and follow the North side-trail toward The Living Wood • Womford Road."
  },
  {
    "questId": "bk_pt_03_usurpers_tower",
    "nodeId": "ent_bk_pt_03_usurpers_tower",
    "title": "Usurper's Tower",
    "landmarkName": "Borderland Crag",
    "recommendedLevel": 3,
    "parentNodeId": "nt_briarwatch_to_brahrwatch_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Briarwatch → Brahrwatch 1/2)",
    "dirFromParent": "north",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_pt_03_usurpers_tower.webp",
    "mapPos": {
      "xPct": 38.71,
      "yPct": 74.94
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Briarwatch → Brahrwatch 1/2) and follow the North side-trail toward Borderland Crag."
  },
  {
    "questId": "bk_b16_marg_fang",
    "nodeId": "ent_bk_b16_marg_fang",
    "title": "Challenge of the Fang",
    "landmarkName": "Foggy Trail • Paths of Gamayun",
    "recommendedLevel": 4,
    "parentNodeId": "nt_briarwatch_to_brahrwatch_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Briarwatch → Brahrwatch 1/2)",
    "dirFromParent": "south",
    "spurLabel": "🕳️ Dark Hollow Trail",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_b16_marg_fang.webp",
    "mapPos": {
      "xPct": 38.71,
      "yPct": 79.14
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Briarwatch → Brahrwatch 1/2) and follow the South side-trail toward Foggy Trail • Paths of Gamayun."
  },
  {
    "questId": "bk_b8_ms_2_bridge",
    "nodeId": "ent_bk_b8_ms_2_bridge",
    "title": "Madman at the Bridge",
    "landmarkName": "The Puffing Bridge",
    "recommendedLevel": 4,
    "parentNodeId": "nt_briarwatch_to_riverwood_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Briarwatch → Riverwood 1/1)",
    "dirFromParent": "west",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b8_ms_2_bridge.webp",
    "mapPos": {
      "xPct": 40.93,
      "yPct": 72.63
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Briarwatch → Riverwood 1/1) and follow the West side-trail toward The Puffing Bridge."
  },
  {
    "questId": "bk_b23_wandering_whelp",
    "nodeId": "ent_bk_b23_wandering_whelp",
    "title": "The Wandering Whelp",
    "landmarkName": "Bad Solitz Country Road",
    "recommendedLevel": 4,
    "parentNodeId": "nt_briarwatch_to_brahrwatch_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Briarwatch → Brahrwatch 2/2)",
    "dirFromParent": "north",
    "spurLabel": "🪵 Rutted Country Lane",
    "icon": "🌾",
    "fxTheme": "plains",
    "imgPath": "images/battlemaps/entrances/ent_bk_b23_wandering_whelp.webp",
    "mapPos": {
      "xPct": 36.73,
      "yPct": 74.97
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Briarwatch → Brahrwatch 2/2) and follow the North side-trail toward Bad Solitz Country Road."
  },
  {
    "questId": "bk_b14_vault_god_king",
    "nodeId": "ent_bk_b14_vault_god_king",
    "title": "Vault of the God-King",
    "landmarkName": "Meteor Crater • Twisted Hull",
    "recommendedLevel": 4,
    "parentNodeId": "nt_briarwatch_to_brahrwatch_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Briarwatch → Brahrwatch 2/2)",
    "dirFromParent": "south",
    "spurLabel": "🏜️ Ancient Caravan Track",
    "icon": "🏺",
    "fxTheme": "desert",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_vault_god_king.webp",
    "mapPos": {
      "xPct": 36.73,
      "yPct": 79.17
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Briarwatch → Brahrwatch 2/2) and follow the South side-trail toward Meteor Crater • Twisted Hull."
  },
  {
    "questId": "bk_bol_08_all_seeing_eye",
    "nodeId": "ent_bk_bol_08_all_seeing_eye",
    "title": "All-Seeing Eye",
    "landmarkName": "Roadside Grove",
    "recommendedLevel": 5,
    "parentNodeId": "nt_emberton_to_aethelgard_ruin_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Emberton → Aethelgard Ruin 1/1)",
    "dirFromParent": "north",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_08_all_seeing_eye.webp",
    "mapPos": {
      "xPct": 56.99,
      "yPct": 67.42
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Emberton → Aethelgard Ruin 1/1) and follow the North side-trail toward Roadside Grove."
  },
  {
    "questId": "bk_b14_flaying_star",
    "nodeId": "ent_bk_b14_flaying_star",
    "title": "Crater of the Flaying Star",
    "landmarkName": "Desert Wastes • Crater Rim",
    "recommendedLevel": 5,
    "parentNodeId": "nt_emberton_to_aethelgard_ruin_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Emberton → Aethelgard Ruin 1/1)",
    "dirFromParent": "south",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_flaying_star.webp",
    "mapPos": {
      "xPct": 56.99,
      "yPct": 71.62
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Emberton → Aethelgard Ruin 1/1) and follow the South side-trail toward Desert Wastes • Crater Rim."
  },
  {
    "questId": "bk_b17_tob3_lord_gorgo",
    "nodeId": "ent_bk_b17_tob3_lord_gorgo",
    "title": "Lord Gorgo's Keep",
    "landmarkName": "Lonely Peak • Spiteful Keep Gate",
    "recommendedLevel": 5,
    "parentNodeId": "nt_aethelgard_ruin_to_crown_reach_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Aethelgard Ruin → Crown Reach 1/2)",
    "dirFromParent": "east",
    "spurLabel": "🪨 Crumbled Stone Track",
    "icon": "🏛️",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_lord_gorgo.webp",
    "mapPos": {
      "xPct": 61.23,
      "yPct": 65.92
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Aethelgard Ruin → Crown Reach 1/2) and follow the East side-trail toward Lonely Peak • Spiteful Keep Gate."
  },
  {
    "questId": "bk_b23_savage_oasis",
    "nodeId": "ent_bk_b23_savage_oasis",
    "title": "Raid on the Savage Oasis",
    "landmarkName": "Chasm Rim",
    "recommendedLevel": 5,
    "parentNodeId": "nt_oakhaven_village_to_whispering_crypts_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Oakhaven Village → Whispering Crypts 1/2)",
    "dirFromParent": "east",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b23_savage_oasis.webp",
    "mapPos": {
      "xPct": 48.89,
      "yPct": 69.78
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Oakhaven Village → Whispering Crypts 1/2) and follow the East side-trail toward Chasm Rim."
  },
  {
    "questId": "bk_b25_tangleside",
    "nodeId": "ent_bk_b25_tangleside",
    "title": "Tangleside: Village on the Brink",
    "landmarkName": "Tangleside Thorn-Wall",
    "recommendedLevel": 5,
    "parentNodeId": "nt_aethelgard_ruin_to_crown_reach_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Aethelgard Ruin → Crown Reach 1/2)",
    "dirFromParent": "west",
    "spurLabel": "🌿 Overgrown Fairy Trail",
    "icon": "✨",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b25_tangleside.webp",
    "mapPos": {
      "xPct": 57.52,
      "yPct": 65.92
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Aethelgard Ruin → Crown Reach 1/2) and follow the West side-trail toward Tangleside Thorn-Wall."
  },
  {
    "questId": "bk_b13_paletree_rise",
    "nodeId": "ent_bk_b13_paletree_rise",
    "title": "The Lost Treasure of Paletree Rise",
    "landmarkName": "Whispering Plains • Paletree Rise",
    "recommendedLevel": 5,
    "parentNodeId": "nt_oakhaven_village_to_whispering_crypts_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Oakhaven Village → Whispering Crypts 1/2)",
    "dirFromParent": "west",
    "spurLabel": "🌿 Overgrown Fairy Trail",
    "icon": "✨",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b13_paletree_rise.webp",
    "mapPos": {
      "xPct": 45.19,
      "yPct": 69.78
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Oakhaven Village → Whispering Crypts 1/2) and follow the West side-trail toward Whispering Plains • Paletree Rise."
  },
  {
    "questId": "bk_b14_spiders_eye",
    "nodeId": "ent_bk_b14_spiders_eye",
    "title": "The Spider's Eye",
    "landmarkName": "Wasteland Trade Road • Canyon Mouth",
    "recommendedLevel": 5,
    "parentNodeId": "nt_aethelgard_ruin_to_crown_reach_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Aethelgard Ruin → Crown Reach 2/2)",
    "dirFromParent": "north",
    "spurLabel": "🕳️ Dark Hollow Trail",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_spiders_eye.webp",
    "mapPos": {
      "xPct": 60.22,
      "yPct": 60.81
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Aethelgard Ruin → Crown Reach 2/2) and follow the North side-trail toward Wasteland Trade Road • Canyon Mouth."
  },
  {
    "questId": "bk_b10_p2_4_void_walker",
    "nodeId": "ent_bk_b10_p2_4_void_walker",
    "title": "The Void Walker",
    "landmarkName": "Signal-Tower Foothills • Twilight",
    "recommendedLevel": 5,
    "parentNodeId": "nt_oakhaven_village_to_whispering_crypts_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Oakhaven Village → Whispering Crypts 2/2)",
    "dirFromParent": "east",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b10_p2_4_void_walker.webp",
    "mapPos": {
      "xPct": 50.92,
      "yPct": 68.08
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Oakhaven Village → Whispering Crypts 2/2) and follow the East side-trail toward Signal-Tower Foothills • Twilight."
  },
  {
    "questId": "bk_b2_enigma_1",
    "nodeId": "ent_bk_b2_enigma_1",
    "title": "An Enigma Lost in a Maze I: Occupied Roshgazi",
    "landmarkName": "Ruins of Roshgazi",
    "recommendedLevel": 6,
    "parentNodeId": "nt_aethelgard_ruin_to_crown_reach_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Aethelgard Ruin → Crown Reach 2/2)",
    "dirFromParent": "east",
    "spurLabel": "🪨 Crumbled Stone Track",
    "icon": "🏛️",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b2_enigma_1.webp",
    "mapPos": {
      "xPct": 61.62,
      "yPct": 62.51
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Aethelgard Ruin → Crown Reach 2/2) and follow the East side-trail toward Ruins of Roshgazi."
  },
  {
    "questId": "bk_bol_10_the_hive",
    "nodeId": "ent_bk_bol_10_the_hive",
    "title": "The Hive",
    "landmarkName": "Forsaken Hills",
    "recommendedLevel": 6,
    "parentNodeId": "approach_nt_crypts_east_fork_poi_emberton",
    "parentNodeName": "Emberton Approach",
    "dirFromParent": "east",
    "spurLabel": "🕳️ Dark Hollow Trail",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_10_the_hive.webp",
    "mapPos": {
      "xPct": 53.98,
      "yPct": 67.45
    },
    "clue": "Head into the Emerald Heartland near Emberton Approach and follow the East side-trail toward Forsaken Hills."
  },
  {
    "questId": "bk_b25_river_of_alchemy",
    "nodeId": "ent_bk_b25_river_of_alchemy",
    "title": "The River of Alchemy",
    "landmarkName": "Rainbow Riverbank",
    "recommendedLevel": 6,
    "parentNodeId": "nt_riverwood_to_millers_crossing_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Riverwood → Miller's Crossing 1/1)",
    "dirFromParent": "east",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b25_river_of_alchemy.webp",
    "mapPos": {
      "xPct": 44.58,
      "yPct": 63.58
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Riverwood → Miller's Crossing 1/1) and follow the East side-trail toward Rainbow Riverbank."
  },
  {
    "questId": "bk_b14_shattered_halls",
    "nodeId": "ent_bk_b14_shattered_halls",
    "title": "The Shattered Halls of the Fallen Star",
    "landmarkName": "Crashed Void-Vessel • Shattered Hull",
    "recommendedLevel": 6,
    "parentNodeId": "nt_oakhaven_village_to_whispering_crypts_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Oakhaven Village → Whispering Crypts 2/2)",
    "dirFromParent": "west",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_shattered_halls.webp",
    "mapPos": {
      "xPct": 47.22,
      "yPct": 68.08
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Oakhaven Village → Whispering Crypts 2/2) and follow the West side-trail toward Crashed Void-Vessel • Shattered Hull."
  },
  {
    "questId": "ul_rising_sun",
    "nodeId": "ent_ul_rising_sun",
    "title": "To Greet the Rising Sun",
    "landmarkName": "Western Landing",
    "recommendedLevel": 6,
    "parentNodeId": "nt_riverwood_to_millers_crossing_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Riverwood → Miller's Crossing 1/1)",
    "dirFromParent": "west",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_ul_rising_sun.webp",
    "mapPos": {
      "xPct": 40.88,
      "yPct": 63.58
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Riverwood → Miller's Crossing 1/1) and follow the West side-trail toward Western Landing."
  },
  {
    "questId": "bk_b14_tumultuous_dark",
    "nodeId": "ent_bk_b14_tumultuous_dark",
    "title": "Whispers of the Tumultuous Dark",
    "landmarkName": "Wastes Border • Calviana's Trail",
    "recommendedLevel": 6,
    "parentNodeId": "approach_nt_crypts_east_fork_poi_emberton",
    "parentNodeName": "Emberton Approach",
    "dirFromParent": "west",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_tumultuous_dark.webp",
    "mapPos": {
      "xPct": 50.28,
      "yPct": 67.45
    },
    "clue": "Head into the Emerald Heartland near Emberton Approach and follow the West side-trail toward Wastes Border • Calviana's Trail."
  },
  {
    "questId": "bk_b8_prep_6_horrid_wake",
    "nodeId": "ent_bk_b8_prep_6_horrid_wake",
    "title": "In Its Horrid Wake",
    "landmarkName": "Blackened Trail",
    "recommendedLevel": 7,
    "parentNodeId": "approach_nt_oakhaven_village_to_emberton_2_poi_emberton",
    "parentNodeName": "Emberton Approach",
    "dirFromParent": "north",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b8_prep_6_horrid_wake.webp",
    "mapPos": {
      "xPct": 50.45,
      "yPct": 67.68
    },
    "clue": "Head into the Emerald Heartland near Emberton Approach and follow the North side-trail toward Blackened Trail."
  },
  {
    "questId": "bk_b20_lamassus_secrets",
    "nodeId": "ent_bk_b20_lamassus_secrets",
    "title": "Lamassu's Secrets",
    "landmarkName": "Dam Approach",
    "recommendedLevel": 7,
    "parentNodeId": "approach_nt_oakhaven_village_to_emberton_2_poi_emberton",
    "parentNodeName": "Emberton Approach",
    "dirFromParent": "south",
    "spurLabel": "🏜️ Ancient Caravan Track",
    "icon": "🏺",
    "fxTheme": "desert",
    "imgPath": "images/battlemaps/entrances/ent_bk_b20_lamassus_secrets.webp",
    "mapPos": {
      "xPct": 50.45,
      "yPct": 71.88
    },
    "clue": "Head into the Emerald Heartland near Emberton Approach and follow the South side-trail toward Dam Approach."
  },
  {
    "questId": "bk_bol_12_thunderer",
    "nodeId": "ent_bk_bol_12_thunderer",
    "title": "Monument of the Thunderer",
    "landmarkName": "The Green Nuria Rapids",
    "recommendedLevel": 7,
    "parentNodeId": "nt_riverwood_to_whispering_crypts_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Riverwood → Whispering Crypts 1/2)",
    "dirFromParent": "north",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_12_thunderer.webp",
    "mapPos": {
      "xPct": 47.67,
      "yPct": 65.83
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Riverwood → Whispering Crypts 1/2) and follow the North side-trail toward The Green Nuria Rapids."
  },
  {
    "questId": "bk_b15_portal_hunt",
    "nodeId": "ent_bk_b15_portal_hunt",
    "title": "The Great Portal Hunt",
    "landmarkName": "Everstrife's Maze • First Gate",
    "recommendedLevel": 7,
    "parentNodeId": "approach_nt_emberton_to_aethelgard_ruin_1_poi_emberton",
    "parentNodeName": "Emberton Approach",
    "dirFromParent": "north",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b15_portal_hunt.webp",
    "mapPos": {
      "xPct": 54.55,
      "yPct": 67.2
    },
    "clue": "Head into the Emerald Heartland near Emberton Approach and follow the North side-trail toward Everstrife's Maze • First Gate."
  },
  {
    "questId": "bk_b13_time_twister",
    "nodeId": "ent_bk_b13_time_twister",
    "title": "The Time-Twister's Daughter",
    "landmarkName": "Ruins of Oshragora • Temporal Splinter",
    "recommendedLevel": 7,
    "parentNodeId": "approach_nt_emberton_to_aethelgard_ruin_1_poi_emberton",
    "parentNodeName": "Emberton Approach",
    "dirFromParent": "south",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b13_time_twister.webp",
    "mapPos": {
      "xPct": 54.55,
      "yPct": 71.4
    },
    "clue": "Head into the Emerald Heartland near Emberton Approach and follow the South side-trail toward Ruins of Oshragora • Temporal Splinter."
  },
  {
    "questId": "bk_b8_ms_5_wake_war",
    "nodeId": "ent_bk_b8_ms_5_wake_war",
    "title": "To Wake War",
    "landmarkName": "Western Wastes Mountain Pass",
    "recommendedLevel": 7,
    "parentNodeId": "approach_nt_whispering_crypts_to_crown_reach_1_poi_crown_reach",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "east",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b8_ms_5_wake_war.webp",
    "mapPos": {
      "xPct": 59.75,
      "yPct": 59.19
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the East side-trail toward Western Wastes Mountain Pass."
  },
  {
    "questId": "bk_b9_prep_7_betting",
    "nodeId": "ent_bk_b9_prep_7_betting",
    "title": "A Bad Night for Betting",
    "landmarkName": "Bleak Rock • Lantern-Lit Pit",
    "recommendedLevel": 8,
    "parentNodeId": "approach_nt_whispering_crypts_to_crown_reach_1_poi_crown_reach",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "west",
    "spurLabel": "🪵 Rutted Country Lane",
    "icon": "🌾",
    "fxTheme": "plains",
    "imgPath": "images/battlemaps/entrances/ent_bk_b9_prep_7_betting.webp",
    "mapPos": {
      "xPct": 56.05,
      "yPct": 59.19
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the West side-trail toward Bleak Rock • Lantern-Lit Pit."
  },
  {
    "questId": "bk_b15_dead_and_buried",
    "nodeId": "ent_bk_b15_dead_and_buried",
    "title": "Dead and Buried",
    "landmarkName": "Sunken Temple • Tomb of Despair",
    "recommendedLevel": 8,
    "parentNodeId": "nt_whispering_crypts_to_crown_reach_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Whispering Crypts → Crown Reach 1/1)",
    "dirFromParent": "east",
    "spurLabel": "🪦 Hidden Crypt Path",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b15_dead_and_buried.webp",
    "mapPos": {
      "xPct": 57.1,
      "yPct": 62.7
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Whispering Crypts → Crown Reach 1/1) and follow the East side-trail toward Sunken Temple • Tomb of Despair."
  },
  {
    "questId": "bk_b9_tob2_7_horseshoe_oasis",
    "nodeId": "ent_bk_b9_tob2_7_horseshoe_oasis",
    "title": "Fight for Horseshoe Rock Oasis",
    "landmarkName": "Red Dunes • Rim of Horseshoe Rock",
    "recommendedLevel": 8,
    "parentNodeId": "nt_riverwood_to_whispering_crypts_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Riverwood → Whispering Crypts 1/2)",
    "dirFromParent": "south",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b9_tob2_7_horseshoe_oasis.webp",
    "mapPos": {
      "xPct": 47.67,
      "yPct": 70.03
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Riverwood → Whispering Crypts 1/2) and follow the South side-trail toward Red Dunes • Rim of Horseshoe Rock."
  },
  {
    "questId": "bk_b6_eldritch_6_wind_lords",
    "nodeId": "ent_bk_b6_eldritch_6_wind_lords",
    "title": "Palace of the Wind Lords",
    "landmarkName": "Sky Palace Cloud-Dock",
    "recommendedLevel": 8,
    "parentNodeId": "approach_nt_aethelgard_ruin_to_crown_reach_2_poi_crown_reach",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "north",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b6_eldritch_6_wind_lords.webp",
    "mapPos": {
      "xPct": 60.61,
      "yPct": 57.4
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the North side-trail toward Sky Palace Cloud-Dock."
  },
  {
    "questId": "bk_b13_radiance_lost",
    "nodeId": "ent_bk_b13_radiance_lost",
    "title": "Radiance Lost",
    "landmarkName": "Shadow Realm • Approach to the Sun Palace",
    "recommendedLevel": 8,
    "parentNodeId": "nt_whispering_crypts_to_crown_reach_1",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Whispering Crypts → Crown Reach 1/1)",
    "dirFromParent": "south",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b13_radiance_lost.webp",
    "mapPos": {
      "xPct": 55.7,
      "yPct": 65.2
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Whispering Crypts → Crown Reach 1/1) and follow the South side-trail toward Shadow Realm • Approach to the Sun Palace."
  },
  {
    "questId": "bk_b22_dark_aerie",
    "nodeId": "ent_bk_b22_dark_aerie",
    "title": "The Dark Aerie",
    "landmarkName": "The Red Wastes",
    "recommendedLevel": 8,
    "parentNodeId": "approach_nt_aethelgard_ruin_to_crown_reach_2_poi_crown_reach",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "south",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b22_dark_aerie.webp",
    "mapPos": {
      "xPct": 60.61,
      "yPct": 61.6
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the South side-trail toward The Red Wastes."
  },
  {
    "questId": "bk_pt_08_guildmasters_retreat",
    "nodeId": "ent_bk_pt_08_guildmasters_retreat",
    "title": "The Guildmaster's Retreat",
    "landmarkName": "Harbor Cliffs",
    "recommendedLevel": 8,
    "parentNodeId": "approach_nt_mountain_pass_to_crown_reach_3_poi_crown_reach_04",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "north",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_pt_08_guildmasters_retreat.webp",
    "mapPos": {
      "xPct": 57.91,
      "yPct": 48.76
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the North side-trail toward Harbor Cliffs."
  },
  {
    "questId": "bk_b11_p2_8_tangled_temple",
    "nodeId": "ent_bk_b11_p2_8_tangled_temple",
    "title": "The Tangled Temple",
    "landmarkName": "Overgrown Shrine",
    "recommendedLevel": 8,
    "parentNodeId": "approach_nt_mountain_pass_to_crown_reach_3_poi_crown_reach_04",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "south",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b11_p2_8_tangled_temple.webp",
    "mapPos": {
      "xPct": 57.91,
      "yPct": 52.96
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the South side-trail toward Overgrown Shrine."
  },
  {
    "questId": "bk_b18_tob3_eclipsed_chapel",
    "nodeId": "ent_bk_b18_tob3_eclipsed_chapel",
    "title": "The Eclipsed Chapel",
    "landmarkName": "Abandoned Chapel • Nave of Dust",
    "recommendedLevel": 9,
    "parentNodeId": "approach_nt_crown_reach_to_highpass_keep_1_poi_crown_reach_06",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "east",
    "spurLabel": "🪦 Hidden Crypt Path",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_eclipsed_chapel.webp",
    "mapPos": {
      "xPct": 61.61,
      "yPct": 47.08
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the East side-trail toward Abandoned Chapel • Nave of Dust."
  },
  {
    "questId": "bk_bol_22_fane_serpents",
    "nodeId": "ent_bk_bol_22_fane_serpents",
    "title": "Fane of Serpents",
    "landmarkName": "Titan's Height • Lower Terrace",
    "recommendedLevel": 10,
    "parentNodeId": "nt_riverwood_to_whispering_crypts_2",
    "parentNodeName": "Emerald Heartland & Riverlands — Road (Riverwood → Whispering Crypts 2/2)",
    "dirFromParent": "north",
    "spurLabel": "🌿 Overgrown Fairy Trail",
    "icon": "✨",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_22_fane_serpents.webp",
    "mapPos": {
      "xPct": 49.62,
      "yPct": 65.25
    },
    "clue": "Head into the Emerald Heartland near Emerald Heartland & Riverlands — Road (Riverwood → Whispering Crypts 2/2) and follow the North side-trail toward Titan's Height • Lower Terrace."
  },
  {
    "questId": "bk_b5_king_ill_fortune",
    "nodeId": "ent_bk_b5_king_ill_fortune",
    "title": "King of Ill Fortune",
    "landmarkName": "Western Badlands",
    "recommendedLevel": 10,
    "parentNodeId": "approach_nt_crown_reach_to_highpass_keep_1_poi_crown_reach_06",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "west",
    "spurLabel": "✨ Arcane Ruin Path",
    "icon": "🔮",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b5_king_ill_fortune.webp",
    "mapPos": {
      "xPct": 57.91,
      "yPct": 47.08
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the West side-trail toward Western Badlands."
  },
  {
    "questId": "bk_b15_walking_fortress",
    "nodeId": "ent_bk_b15_walking_fortress",
    "title": "The Fleshwarper's Walking Fortress",
    "landmarkName": "Western Wastelands • Giant Footprints",
    "recommendedLevel": 10,
    "parentNodeId": "approach_nt_crown_reach_to_sylvanor_1_poi_crown_reach_04",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "north",
    "spurLabel": "🪨 Crumbled Stone Track",
    "icon": "🏛️",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b15_walking_fortress.webp",
    "mapPos": {
      "xPct": 62.73,
      "yPct": 49.84
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the North side-trail toward Western Wastelands • Giant Footprints."
  },
  {
    "questId": "bk_b16_marg_vengeful_dragon",
    "nodeId": "ent_bk_b16_marg_vengeful_dragon",
    "title": "The Vengeful Dragon",
    "landmarkName": "Levoča • Beneath the Great Oak",
    "recommendedLevel": 10,
    "parentNodeId": "approach_nt_crown_reach_to_sylvanor_1_poi_crown_reach_04",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "south",
    "spurLabel": "🌊 Waterside Side-Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b16_marg_vengeful_dragon.webp",
    "mapPos": {
      "xPct": 62.73,
      "yPct": 54.04
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the South side-trail toward Levoča • Beneath the Great Oak."
  },
  {
    "questId": "bk_b11_p2_10_black_tears",
    "nodeId": "ent_bk_b11_p2_10_black_tears",
    "title": "Valley of Black Tears",
    "landmarkName": "Trail of Shadows",
    "recommendedLevel": 10,
    "parentNodeId": "approach_nt_crown_reach_to_pirate_bay_east_1_poi_crown_reach_03",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "north",
    "spurLabel": "🌿 Overgrown Side-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b11_p2_10_black_tears.webp",
    "mapPos": {
      "xPct": 63.91,
      "yPct": 52.51
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the North side-trail toward Trail of Shadows."
  },
  {
    "questId": "bk_b10_tob2_11_skulltop_tor",
    "nodeId": "ent_bk_b10_tob2_11_skulltop_tor",
    "title": "Tunnels Below Skulltop Tor",
    "landmarkName": "Skulltop Tor • Jaw Entrance",
    "recommendedLevel": 11,
    "parentNodeId": "approach_nt_crown_reach_to_pirate_bay_east_1_poi_crown_reach_03",
    "parentNodeName": "Crown Reach Approach",
    "dirFromParent": "south",
    "spurLabel": "🪦 Hidden Crypt Path",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b10_tob2_11_skulltop_tor.webp",
    "mapPos": {
      "xPct": 63.91,
      "yPct": 56.71
    },
    "clue": "Head into the Emerald Heartland near Crown Reach Approach and follow the South side-trail toward Skulltop Tor • Jaw Entrance."
  }
];

  const SHADOWFEN_ENTRANCES = [
  {
    "questId": "gloomfen",
    "nodeId": "ent_gloomfen",
    "title": "The Gloomfen Witch-Bog",
    "landmarkName": "Bog Edge • The Sunken Boardwalk",
    "recommendedLevel": 2,
    "spurLabel": "🪵 Sunken Boardwalk Spur",
    "icon": "🪷",
    "fxTheme": "swamp",
    "imgPath": "images/battlemaps/entrances/ent_gloomfen.webp",
    "mapPos": {
      "xPct": 50.5,
      "yPct": 87.2
    }
  },
  {
    "questId": "st_jude",
    "nodeId": "ent_st_jude",
    "title": "The Plague-Catacombs of St. Jude",
    "landmarkName": "Abbey Courtyard • Quarantined Gates",
    "recommendedLevel": 2,
    "spurLabel": "🕯️ Fog-Bound Abbey Track",
    "icon": "⛪",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_st_jude.webp",
    "mapPos": {
      "xPct": 52.1,
      "yPct": 87.0
    }
  },
  {
    "questId": "sunken_lighthouse",
    "nodeId": "ent_sunken_lighthouse",
    "title": "The Sunken Lighthouse of Dreadmoor",
    "landmarkName": "Storm Causeway • Dreadmoor Reef",
    "recommendedLevel": 2,
    "spurLabel": "🌊 Wave-Lashed Causeway",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_sunken_lighthouse.webp",
    "mapPos": {
      "xPct": 53.7,
      "yPct": 87.0
    }
  },
  {
    "questId": "bk_bol_03_rotten_kings",
    "nodeId": "ent_bk_bol_03_rotten_kings",
    "title": "Den of the Rotten Kings",
    "landmarkName": "Freshwater Well • Sunken Pump-House",
    "recommendedLevel": 3,
    "spurLabel": "🕳️ Mossy Cistern Track",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_03_rotten_kings.webp",
    "mapPos": {
      "xPct": 55.4,
      "yPct": 87.0
    }
  },
  {
    "questId": "bk_b9_tob2_2_forsaken_fort",
    "nodeId": "ent_bk_b9_tob2_2_forsaken_fort",
    "title": "The Forsaken Fort",
    "landmarkName": "Grassland Palisade • Forsaken Fort",
    "recommendedLevel": 3,
    "spurLabel": "🧱 Ruined Palisade Trail",
    "icon": "🏰",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b9_tob2_2_forsaken_fort.webp",
    "mapPos": {
      "xPct": 60.1,
      "yPct": 86.8
    }
  },
  {
    "questId": "bk_b14_cry_for_help",
    "nodeId": "ent_bk_b14_cry_for_help",
    "title": "A Cry for Help",
    "landmarkName": "Marshland Road • Ambush Site",
    "recommendedLevel": 4,
    "spurLabel": "🌿 Reedy Ambush Track",
    "icon": "🪷",
    "fxTheme": "swamp",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_cry_for_help.webp",
    "mapPos": {
      "xPct": 61.7,
      "yPct": 86.8
    }
  },
  {
    "questId": "ul_fungal_forgetting",
    "nodeId": "ent_ul_fungal_forgetting",
    "title": "Fungal Forest of Forgetting",
    "landmarkName": "Spore Jungle • Acid-Cap Threshold",
    "recommendedLevel": 5,
    "spurLabel": "🍄 Glowing Spore Path",
    "icon": "🍄",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_ul_fungal_forgetting.webp",
    "mapPos": {
      "xPct": 63.2,
      "yPct": 86.8
    }
  },
  {
    "questId": "bk_b25_ghost_light_marshes",
    "nodeId": "ent_bk_b25_ghost_light_marshes",
    "title": "Ghost Light Marshes",
    "landmarkName": "Edge of Ghost Light Marsh",
    "recommendedLevel": 5,
    "spurLabel": "🕯️ Lantern-Lit Mire Spur",
    "icon": "🕯️",
    "fxTheme": "swamp",
    "imgPath": "images/battlemaps/entrances/ent_bk_b25_ghost_light_marshes.webp",
    "mapPos": {
      "xPct": 64.8,
      "yPct": 86.8
    }
  },
  {
    "questId": "bk_bol_16_umbral_tower",
    "nodeId": "ent_bk_bol_16_umbral_tower",
    "title": "Ruins of the Umbral Tower",
    "landmarkName": "Umbral Forest Road • Shadow Arch",
    "recommendedLevel": 8,
    "spurLabel": "🌲 Tangled Umbral Trail",
    "icon": "🌙",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_16_umbral_tower.webp",
    "mapPos": {
      "xPct": 62.0,
      "yPct": 73.2
    }
  },
  {
    "questId": "bk_bol_19_bloodwood",
    "nodeId": "ent_bk_bol_19_bloodwood",
    "title": "Bloodwood of the Cruor Circle",
    "landmarkName": "Weeping Timberline • Cruor Circle",
    "recommendedLevel": 10,
    "spurLabel": "🩸 Crimson Mire Track",
    "icon": "🩸",
    "fxTheme": "swamp",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_19_bloodwood.webp",
    "mapPos": {
      "xPct": 65.0,
      "yPct": 73.2
    }
  },
  {
    "questId": "bk_b21_shadows_envy",
    "nodeId": "ent_bk_b21_shadows_envy",
    "title": "Shadow's Envy",
    "landmarkName": "Edge of The Blot • Shifting Mire",
    "recommendedLevel": 10,
    "spurLabel": "🌑 Shadow-Mist Causeway",
    "icon": "🌑",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b21_shadows_envy.webp",
    "mapPos": {
      "xPct": 62.8,
      "yPct": 76.4
    }
  },
  {
    "questId": "bk_pt_11_bloodstone_tower",
    "nodeId": "ent_bk_pt_11_bloodstone_tower",
    "title": "Bloodstone Tower",
    "landmarkName": "Morgau Borderland • Bloodstone Monolith",
    "recommendedLevel": 11,
    "spurLabel": "🗼 Bloodstone Flagstone Spur",
    "icon": "🗼",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_pt_11_bloodstone_tower.webp",
    "mapPos": {
      "xPct": 66.0,
      "yPct": 76.4
    }
  },
  {
    "questId": "bk_pt_12_lunar_knight",
    "nodeId": "ent_bk_pt_12_lunar_knight",
    "title": "Court of the Lunar Knight",
    "landmarkName": "The Crescent Gate • Moonlit Dais",
    "recommendedLevel": 12,
    "spurLabel": "✨ Silver-Mist Archway Track",
    "icon": "🌙",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_pt_12_lunar_knight.webp",
    "mapPos": {
      "xPct": 63.6,
      "yPct": 79.5
    }
  },
  {
    "questId": "bk_b5_trollkin_hunt",
    "nodeId": "ent_bk_b5_trollkin_hunt",
    "title": "Trollkin Hunt",
    "landmarkName": "Edge of Red Craw Marsh",
    "recommendedLevel": 12,
    "spurLabel": "🦴 Red Craw Bog Trail",
    "icon": "🪷",
    "fxTheme": "swamp",
    "imgPath": "images/battlemaps/entrances/ent_bk_b5_trollkin_hunt.webp",
    "mapPos": {
      "xPct": 67.2,
      "yPct": 79.5
    }
  }
];

  const HIGHLAND_ENTRANCES = [
  {
    "questId": "bk_pt_01_marblehead",
    "nodeId": "ent_bk_pt_01_marblehead",
    "title": "The Old Marblehead Lighthouse",
    "landmarkName": "Marblehead Point • White Cliffs",
    "recommendedLevel": 1,
    "spurLabel": "🌊 Sea-Mist Cliff Track",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_pt_01_marblehead.webp",
    "mapPos": { "xPct": 13.5, "yPct": 76.5 }
  },
  {
    "questId": "saltfang",
    "nodeId": "ent_saltfang",
    "title": "The Smuggler's Cove of Saltfang",
    "landmarkName": "Coastal Cliffs • Smuggler's Rope-Way",
    "recommendedLevel": 1,
    "spurLabel": "🪨 Tidal Bluff Path",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_saltfang.webp",
    "mapPos": { "xPct": 11.8, "yPct": 72.0 }
  },
  {
    "questId": "bk_b6_eldritch_1_dust_goblins",
    "nodeId": "ent_bk_b6_eldritch_1_dust_goblins",
    "title": "Feycircle I: Pit of the Dust Goblins",
    "landmarkName": "Ruins of Feycircle",
    "recommendedLevel": 2,
    "spurLabel": "🪨 Moorland Standing-Stone Spur",
    "icon": "🌙",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b6_eldritch_1_dust_goblins.webp",
    "mapPos": { "xPct": 27.6, "yPct": 73.8 }
  },
  {
    "questId": "bk_b17_tob3_lonely_cove",
    "nodeId": "ent_bk_b17_tob3_lonely_cove",
    "title": "Salvage at Lonely Cove",
    "landmarkName": "Lonely Cove • Cliffside Rim",
    "recommendedLevel": 2,
    "spurLabel": "🌊 Salt-Spray Cove Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_lonely_cove.webp",
    "mapPos": { "xPct": 19.0, "yPct": 78.2 }
  },
  {
    "questId": "bk_b11_sc_1_ruins",
    "nodeId": "ent_bk_b11_sc_1_ruins",
    "title": "Scarlet Citadel I: The Ruins Above & Gaoler's Crypt",
    "landmarkName": "Scarlet Citadel • Ruins Above",
    "recommendedLevel": 2,
    "spurLabel": "🧱 Crimson Sandstone Track",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b11_sc_1_ruins.webp",
    "mapPos": { "xPct": 31.2, "yPct": 69.5 }
  },
  {
    "questId": "bk_b8_prep_2_pallon",
    "nodeId": "ent_bk_b8_prep_2_pallon",
    "title": "The Vault of Pallon the Pious",
    "landmarkName": "The Witch's Teeth • Sea-Rock Vault",
    "recommendedLevel": 2,
    "spurLabel": "🌊 Sea-Rock Causeway",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b8_prep_2_pallon.webp",
    "mapPos": { "xPct": 9.0, "yPct": 61.5 }
  },
  {
    "questId": "bk_b15_tomb_tiberesh",
    "nodeId": "ent_bk_b15_tomb_tiberesh",
    "title": "Tomb of Tiberesh",
    "landmarkName": "Anu-Asir • Alabaster Staircase",
    "recommendedLevel": 2,
    "spurLabel": "🪦 Sunken Alabaster Track",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b15_tomb_tiberesh.webp",
    "mapPos": { "xPct": 22.8, "yPct": 75.8 }
  },
  {
    "questId": "bk_b20_leeward_shore",
    "nodeId": "ent_bk_b20_leeward_shore",
    "title": "A Leeward Shore",
    "landmarkName": "Crab Island Beach • Standing Stones",
    "recommendedLevel": 3,
    "spurLabel": "🌊 Leeward Cairn Path",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b20_leeward_shore.webp",
    "mapPos": { "xPct": 10.8, "yPct": 60.0 }
  },
  {
    "questId": "ul_camp_sicarius",
    "nodeId": "ent_ul_camp_sicarius",
    "title": "Camp Sicarius",
    "landmarkName": "Canyon Mouth • Sentry Picket",
    "recommendedLevel": 3,
    "spurLabel": "🪨 Narrow Canyon Track",
    "icon": "⛺",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_ul_camp_sicarius.webp",
    "mapPos": { "xPct": 25.2, "yPct": 77.5 }
  },
  {
    "questId": "bk_b2_ravens_call_1",
    "nodeId": "ent_bk_b2_ravens_call_1",
    "title": "The Raven's Call I: Smoke Over Nargenstal",
    "landmarkName": "Coastal Forest Road • Nargenstal",
    "recommendedLevel": 3,
    "spurLabel": "🌲 Pine Ridge Spur",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b2_ravens_call_1.webp",
    "mapPos": { "xPct": 29.8, "yPct": 73.6 }
  },
  {
    "questId": "bk_b14_wastes_sanctum",
    "nodeId": "ent_bk_b14_wastes_sanctum",
    "title": "The Sanctum",
    "landmarkName": "Scorched Wastes • Sunken Threshold",
    "recommendedLevel": 3,
    "spurLabel": "🪨 Ash-Dune Basalt Path",
    "icon": "🏛️",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_wastes_sanctum.webp",
    "mapPos": { "xPct": 25.1, "yPct": 80.5 }
  },
  {
    "questId": "bk_b24_white_worg_accord",
    "nodeId": "ent_bk_b24_white_worg_accord",
    "title": "The White Worg Accord",
    "landmarkName": "Wellenreiter Mooring • Sea Bluffs",
    "recommendedLevel": 3,
    "spurLabel": "⛵ Longship Bluff Trail",
    "icon": "⛵",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b24_white_worg_accord.webp",
    "mapPos": { "xPct": 11.5, "yPct": 54.0 }
  },
  {
    "questId": "ul_cathedral_flames",
    "nodeId": "ent_ul_cathedral_flames",
    "title": "Cathedral of Ten Thousand Flames",
    "landmarkName": "Anointed Narthex • Cathedral of Flames",
    "recommendedLevel": 4,
    "spurLabel": "🕯️ Green-Flame Pilgrimage Path",
    "icon": "🔥",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_ul_cathedral_flames.webp",
    "mapPos": { "xPct": 30.5, "yPct": 67.5 }
  },
  {
    "questId": "ul_closed_throat",
    "nodeId": "ent_ul_closed_throat",
    "title": "Closed Throat Pass",
    "landmarkName": "Closed Throat Pass • Stone Gatehouse",
    "recommendedLevel": 4,
    "spurLabel": "🪨 Jagged Defile Track",
    "icon": "🏰",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_ul_closed_throat.webp",
    "mapPos": { "xPct": 20.8, "yPct": 77.2 }
  },
  {
    "questId": "bk_b14_dust_to_dust",
    "nodeId": "ent_bk_b14_dust_to_dust",
    "title": "Dust to Dust",
    "landmarkName": "Valley of Basalt • Pillars of the Gods",
    "recommendedLevel": 4,
    "spurLabel": "🪨 Basalt Column Spur",
    "icon": "🪨",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b14_dust_to_dust.webp",
    "mapPos": { "xPct": 25.0, "yPct": 82.0 }
  },
  {
    "questId": "bk_b7_nargoth_1",
    "nodeId": "ent_bk_b7_nargoth_1",
    "title": "Hidden Tomb of Nargoth I: Locate the Tomb",
    "landmarkName": "Overgrown Badlands • Star Waystones",
    "recommendedLevel": 4,
    "spurLabel": "✨ Star-Carved Waystone Track",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b7_nargoth_1.webp",
    "mapPos": { "xPct": 22.0, "yPct": 64.5 }
  },
  {
    "questId": "bk_b24_beacon_rock",
    "nodeId": "ent_bk_b24_beacon_rock",
    "title": "Legend of Beacon Rock",
    "landmarkName": "Beacon Rock Cove • Foggy Cliffs",
    "recommendedLevel": 4,
    "spurLabel": "🌫️ Sea-Fog Beacon Track",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b24_beacon_rock.webp",
    "mapPos": { "xPct": 9.2, "yPct": 56.5 }
  },
  {
    "questId": "bk_b10_p2_2_ooze_tomb",
    "nodeId": "ent_bk_b10_p2_2_ooze_tomb",
    "title": "Ooze Tomb of the Oathbreaker",
    "landmarkName": "Poisoned Lake Shore • Centaur Lake",
    "recommendedLevel": 4,
    "spurLabel": "🪨 Tar-Stained Lake Path",
    "icon": "🪦",
    "fxTheme": "swamp",
    "imgPath": "images/battlemaps/entrances/ent_bk_b10_p2_2_ooze_tomb.webp",
    "mapPos": { "xPct": 20.5, "yPct": 59.5 }
  },
  {
    "questId": "bk_b19_clattering_keep",
    "nodeId": "ent_bk_b19_clattering_keep",
    "title": "The Clattering Keep",
    "landmarkName": "Keep Yellete Road • Overgrown Cartway",
    "recommendedLevel": 4,
    "spurLabel": "🦴 Clattering Hill Cartway",
    "icon": "🏰",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b19_clattering_keep.webp",
    "mapPos": { "xPct": 19.2, "yPct": 55.5 }
  },
  {
    "questId": "bk_b19_pride_illyria",
    "nodeId": "ent_bk_b19_pride_illyria",
    "title": "The Pride of Illyria",
    "landmarkName": "Sea-Cliff Tunnel • Low-Tide Arch",
    "recommendedLevel": 4,
    "spurLabel": "🌊 Low-Tide Arch Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b19_pride_illyria.webp",
    "mapPos": { "xPct": 12.8, "yPct": 61.5 }
  },
  {
    "questId": "ul_starlit_chambers",
    "nodeId": "ent_ul_starlit_chambers",
    "title": "The Starlit Chambers",
    "landmarkName": "Tannenbirg Castle Tunnels",
    "recommendedLevel": 4,
    "spurLabel": "🕳️ Hidden Seam Tunnel Track",
    "icon": "✨",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_ul_starlit_chambers.webp",
    "mapPos": { "xPct": 14.5, "yPct": 57.5 }
  },
  {
    "questId": "ul_the_throttle",
    "nodeId": "ent_ul_the_throttle",
    "title": "The Throttle",
    "landmarkName": "Cavern Road • Composite Barricade",
    "recommendedLevel": 4,
    "spurLabel": "🕳️ Glow-Worm Cavern Spur",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_ul_the_throttle.webp",
    "mapPos": { "xPct": 12.2, "yPct": 50.3 }
  },
  {
    "questId": "bk_b20_mad_maze_moon",
    "nodeId": "ent_bk_b20_mad_maze_moon",
    "title": "Mad Maze of the Moon Kingdom",
    "landmarkName": "Hall of Four Frescoes • Moon Maze",
    "recommendedLevel": 5,
    "spurLabel": "🌙 Moon-Ruled Labyrinth Path",
    "icon": "🌙",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b20_mad_maze_moon.webp",
    "mapPos": { "xPct": 14.5, "yPct": 50.4 }
  },
  {
    "questId": "bk_b9_tob2_4_hungry_dead",
    "nodeId": "ent_bk_b9_tob2_4_hungry_dead",
    "title": "Shrine of the Hungry Dead",
    "landmarkName": "Rocky Sea-Islands • Surf Shrine",
    "recommendedLevel": 5,
    "spurLabel": "🌊 Salt-Crusted Shrine Causeway",
    "icon": "🪦",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b9_tob2_4_hungry_dead.webp",
    "mapPos": { "xPct": 10.5, "yPct": 47.0 }
  },
  {
    "questId": "bk_b24_glowing_ossuary",
    "nodeId": "ent_bk_b24_glowing_ossuary",
    "title": "The Glowing Ossuary",
    "landmarkName": "The Glowing Ossuary • Threshold",
    "recommendedLevel": 5,
    "spurLabel": "💀 Pale-Glow Ossuary Track",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b24_glowing_ossuary.webp",
    "mapPos": { "xPct": 20.0, "yPct": 49.4 }
  },
  {
    "questId": "bk_bol_07_pirates_cove",
    "nodeId": "ent_bk_bol_07_pirates_cove",
    "title": "The Pirates' Cove",
    "landmarkName": "Jungle Cave Maw • Inheritor's Hideout",
    "recommendedLevel": 5,
    "spurLabel": "🏴‍☠️ Hidden Cove Cavern Spur",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_07_pirates_cove.webp",
    "mapPos": { "xPct": 12.5, "yPct": 74.5 }
  },
  {
    "questId": "bk_b18_tob3_wrackwater",
    "nodeId": "ent_bk_b18_tob3_wrackwater",
    "title": "Incident at Wrackwater",
    "landmarkName": "Wrackwater Spit • Darkened Beacon",
    "recommendedLevel": 6,
    "spurLabel": "🌫️ Wrackwater Causeway",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_wrackwater.webp",
    "mapPos": { "xPct": 12.0, "yPct": 43.0 }
  },
  {
    "questId": "bk_b7_last_gasp",
    "nodeId": "ent_bk_b7_last_gasp",
    "title": "Last Gasp",
    "landmarkName": "Chilled Dunes • Airless Tomb",
    "recommendedLevel": 6,
    "spurLabel": "🪨 Wind-Scoured Cairn Spur",
    "icon": "🪦",
    "fxTheme": "desert",
    "imgPath": "images/battlemaps/entrances/ent_bk_b7_last_gasp.webp",
    "mapPos": { "xPct": 23.0, "yPct": 48.2 }
  },
  {
    "questId": "bk_b10_p2_6_neither_sail",
    "nodeId": "ent_bk_b10_p2_6_neither_sail",
    "title": "Neither by Sail, Nor by Oar",
    "landmarkName": "Silver Slipper Anchorage • Foggy Quay",
    "recommendedLevel": 7,
    "spurLabel": "🌫️ Black-Ship Fog Pier",
    "icon": "⛵",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b10_p2_6_neither_sail.webp",
    "mapPos": { "xPct": 12.1, "yPct": 48.0 }
  },
  {
    "questId": "bk_b18_tob3_margrave_millard",
    "nodeId": "ent_bk_b18_tob3_margrave_millard",
    "title": "The Monstrous Machinations of Margrave Millard",
    "landmarkName": "Millard Estate • Iron Menagerie Gate",
    "recommendedLevel": 7,
    "spurLabel": "⛓️ Iron Menagerie Gatehouse",
    "icon": "🏰",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_margrave_millard.webp",
    "mapPos": { "xPct": 31.0, "yPct": 45.9 }
  },
  {
    "questId": "bk_bol_14_scorpion_prince",
    "nodeId": "ent_bk_bol_14_scorpion_prince",
    "title": "Tomb of the Scorpion Prince",
    "landmarkName": "Unearthed Monument • Scorpion Tomb",
    "recommendedLevel": 8,
    "spurLabel": "🪨 Unearthed Monument Spur",
    "icon": "🪦",
    "fxTheme": "desert",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_14_scorpion_prince.webp",
    "mapPos": { "xPct": 33.2, "yPct": 45.4 }
  },
  {
    "questId": "bk_bol_17_warlocks_crypt",
    "nodeId": "ent_bk_bol_17_warlocks_crypt",
    "title": "The Warlock's Crypt",
    "landmarkName": "Warlock's Crypt • Three Open Coffins",
    "recommendedLevel": 9,
    "spurLabel": "🕯️ Silver-Tapestry Crypt Trail",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_17_warlocks_crypt.webp",
    "mapPos": { "xPct": 35.5, "yPct": 44.9 }
  },
  {
    "questId": "bk_bol_18_aboleths_grotto",
    "nodeId": "ent_bk_bol_18_aboleths_grotto",
    "title": "The Aboleth's Grotto",
    "landmarkName": "Springwell Grotto • Phosphorescent Cave",
    "recommendedLevel": 10,
    "spurLabel": "🍄 Phosphorescent Moss Track",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_18_aboleths_grotto.webp",
    "mapPos": { "xPct": 37.6, "yPct": 44.4 }
  },
  {
    "questId": "bk_b12_zob_flesh_fails",
    "nodeId": "ent_bk_b12_zob_flesh_fails",
    "title": "Flesh Fails",
    "landmarkName": "Streck Estate • Grand Ballroom",
    "recommendedLevel": 11,
    "spurLabel": "🕯️ Streck Estate Drive",
    "icon": "🏰",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b12_zob_flesh_fails.webp",
    "mapPos": { "xPct": 11.4, "yPct": 45.0 }
  },
  {
    "questId": "bk_bol_23_sky_stairs",
    "nodeId": "ent_bk_bol_23_sky_stairs",
    "title": "Sky Stairs of Beldestan",
    "landmarkName": "Base of Beldestan • Sky Stairs",
    "recommendedLevel": 14,
    "spurLabel": "⛰️ Cloud-Bound Stairway Spur",
    "icon": "✨",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_23_sky_stairs.webp",
    "mapPos": { "xPct": 39.8, "yPct": 43.9 }
  }
];

  const IRONREACH_ENTRANCES = [
  {
    "questId": "bk_b2_spore_lord",
    "nodeId": "ent_bk_b2_spore_lord",
    "title": "Caverns of the Spore Lord",
    "landmarkName": "Hamlet of Hulgig • Spore-Rim",
    "recommendedLevel": 1,
    "spurLabel": "🍄 Damp Foothill Switchback",
    "icon": "🍄",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_b2_spore_lord.webp",
    "mapPos": { "xPct": 42.2, "yPct": 56.1 }
  },
  {
    "questId": "bk_b21_monkey_business",
    "nodeId": "ent_bk_b21_monkey_business",
    "title": "Monkey Business",
    "landmarkName": "Bab-el-Fanban's Pier • Cliff Landing",
    "recommendedLevel": 1,
    "spurLabel": "⚓ Coastal Crag Descent",
    "icon": "⚓",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b21_monkey_business.webp",
    "mapPos": { "xPct": 30.8, "yPct": 37.7 }
  },
  {
    "questId": "bk_b8_prep_1_marrow_mines",
    "nodeId": "ent_bk_b8_prep_1_marrow_mines",
    "title": "The Marrow Mines",
    "landmarkName": "Leviathan Rib-Shaft",
    "recommendedLevel": 1,
    "spurLabel": "🦴 Fossil-Bone Quarry Track",
    "icon": "🦴",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_b8_prep_1_marrow_mines.webp",
    "mapPos": { "xPct": 42.3, "yPct": 54.2 }
  },
  {
    "questId": "ul_bastion_deranged",
    "nodeId": "ent_ul_bastion_deranged",
    "title": "Bastion of the Deranged",
    "landmarkName": "Bastion Gate • Spiked Portcullis",
    "recommendedLevel": 2,
    "spurLabel": "⛓️ Spiked Basalt Trade-Track",
    "icon": "🏰",
    "fxTheme": "dungeon",
    "imgPath": "images/battlemaps/entrances/ent_ul_bastion_deranged.webp",
    "mapPos": { "xPct": 57.0, "yPct": 50.6 }
  },
  {
    "questId": "ul_sanguine_lodge",
    "nodeId": "ent_ul_sanguine_lodge",
    "title": "The Sanguine Lodge",
    "landmarkName": "Pelerin Pass • Fir-Shadowed Lodge",
    "recommendedLevel": 2,
    "spurLabel": "🌲 Pine-Ridge Lodge Lane",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_ul_sanguine_lodge.webp",
    "mapPos": { "xPct": 54.5, "yPct": 49.1 }
  },
  {
    "questId": "bk_b17_tob3_auto_banditry",
    "nodeId": "ent_bk_b17_tob3_auto_banditry",
    "title": "Automated Banditry",
    "landmarkName": "Forest Toll-Road • Oil-Stained Tracks",
    "recommendedLevel": 3,
    "spurLabel": "⚙️ Oil-Stained Toll Spur",
    "icon": "⚙️",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_auto_banditry.webp",
    "mapPos": { "xPct": 52.1, "yPct": 47.6 }
  },
  {
    "questId": "brasshaven",
    "nodeId": "ent_brasshaven",
    "title": "The Clockwork Foundry of Brasshaven",
    "landmarkName": "Brasshaven • Gear-Gate",
    "recommendedLevel": 3,
    "spurLabel": "⚙️ Steam-Vented Rail Switchback",
    "icon": "⚙️",
    "fxTheme": "volcano",
    "imgPath": "images/battlemaps/entrances/ent_brasshaven.webp",
    "mapPos": { "xPct": 46.5, "yPct": 38.1 }
  },
  {
    "questId": "bk_bol_04_clockwork_tower",
    "nodeId": "ent_bk_bol_04_clockwork_tower",
    "title": "The Clockwork Tower",
    "landmarkName": "Clock Tower Base • Frozen Hands",
    "recommendedLevel": 3,
    "spurLabel": "🕰️ Cogwork Watchtower Path",
    "icon": "🕰️",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_04_clockwork_tower.webp",
    "mapPos": { "xPct": 46.1, "yPct": 39.3 }
  },
  {
    "questId": "bk_b17_tob3_safe_sound",
    "nodeId": "ent_bk_b17_tob3_safe_sound",
    "title": "Safe and Sound",
    "landmarkName": "Bay's Burrow • Trade Ridge",
    "recommendedLevel": 4,
    "spurLabel": "🪨 Claw-Marked Ridge Trail",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_safe_sound.webp",
    "mapPos": { "xPct": 49.6, "yPct": 46.1 }
  },
  {
    "questId": "bk_b9_tob2_3_twisted_wreath",
    "nodeId": "ent_bk_b9_tob2_3_twisted_wreath",
    "title": "The Twisted Wreath",
    "landmarkName": "Thorny Maze • Corrupted Obelisk",
    "recommendedLevel": 4,
    "spurLabel": "🌿 Black-Bramble Cairn Trail",
    "icon": "🌿",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b9_tob2_3_twisted_wreath.webp",
    "mapPos": { "xPct": 42.3, "yPct": 52.4 }
  },
  {
    "questId": "bk_b10_p2_3_steel_horde",
    "nodeId": "ent_bk_b10_p2_3_steel_horde",
    "title": "Assault of the Steel Horde",
    "landmarkName": "Borderland Plain • Iron Hull Track",
    "recommendedLevel": 5,
    "spurLabel": "⚔️ Rusted-Track Border Spur",
    "icon": "⚔️",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b10_p2_3_steel_horde.webp",
    "mapPos": { "xPct": 59.7, "yPct": 47.2 }
  },
  {
    "questId": "bk_b5_howling_moon",
    "nodeId": "ent_bk_b5_howling_moon",
    "title": "Caverns of the Howling Moon",
    "landmarkName": "Torchlit Grotto Banquet • Maw",
    "recommendedLevel": 6,
    "spurLabel": "🌙 Howling-Wind Grotto Path",
    "icon": "🌙",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_b5_howling_moon.webp",
    "mapPos": { "xPct": 43.0, "yPct": 47.2 }
  },
  {
    "questId": "bk_pt_06_rough_run",
    "nodeId": "ent_bk_pt_06_rough_run",
    "title": "Respite at Rough Run",
    "landmarkName": "The Rough Run Rapids • Sluice Hall",
    "recommendedLevel": 6,
    "spurLabel": "🌊 Whitewater Gorge Trail",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_pt_06_rough_run.webp",
    "mapPos": { "xPct": 59.4, "yPct": 45.2 }
  },
  {
    "questId": "ul_dwarven_redoubt",
    "nodeId": "ent_ul_dwarven_redoubt",
    "title": "The Last Dwarven Redoubt",
    "landmarkName": "Cavern of Bones • Dwarven Redoubt",
    "recommendedLevel": 6,
    "spurLabel": "⛏️ Runed Basalt Redoubt Path",
    "icon": "⛏️",
    "fxTheme": "dungeon",
    "imgPath": "images/battlemaps/entrances/ent_ul_dwarven_redoubt.webp",
    "mapPos": { "xPct": 45.6, "yPct": 40.6 }
  },
  {
    "questId": "bk_b18_tob3_lost_forge",
    "nodeId": "ent_bk_b18_tob3_lost_forge",
    "title": "The Lost Forge",
    "landmarkName": "Mountain Fort • Dragon-Scarred Gate",
    "recommendedLevel": 6,
    "spurLabel": "🔥 Coal-Smoke Chimney Track",
    "icon": "🔥",
    "fxTheme": "volcano",
    "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_lost_forge.webp",
    "mapPos": { "xPct": 45.2, "yPct": 41.8 }
  },
  {
    "questId": "bk_b9_tob2_5_thyrdun",
    "nodeId": "ent_bk_b9_tob2_5_thyrdun",
    "title": "Tragedy at Thyrdun Outpost",
    "landmarkName": "Thyrdun Minehead • Silent Pumps",
    "recommendedLevel": 6,
    "spurLabel": "⛏️ Ore-Rail Minehead Spur",
    "icon": "⛏️",
    "fxTheme": "dungeon",
    "imgPath": "images/battlemaps/entrances/ent_bk_b9_tob2_5_thyrdun.webp",
    "mapPos": { "xPct": 51.7, "yPct": 37.3 }
  },
  {
    "questId": "bk_b16_marg_blood_thorns",
    "nodeId": "ent_bk_b16_marg_blood_thorns",
    "title": "Blood and Thorns",
    "landmarkName": "Walker's Wood • Shattered Handfasting",
    "recommendedLevel": 7,
    "spurLabel": "🌿 Alpine Thorn-Copse Track",
    "icon": "🌿",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b16_marg_blood_thorns.webp",
    "mapPos": { "xPct": 59.0, "yPct": 43.1 }
  },
  {
    "questId": "bk_bol_11_deep_ones",
    "nodeId": "ent_bk_bol_11_deep_ones",
    "title": "Temple of the Deep Ones",
    "landmarkName": "Rocky Shoals • Tide-Washed Arch",
    "recommendedLevel": 7,
    "spurLabel": "🌊 Salt-Scoured Sea-Stair",
    "icon": "🌊",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_11_deep_ones.webp",
    "mapPos": { "xPct": 32.9, "yPct": 39.7 }
  },
  {
    "questId": "bk_b25_wasteland_drake",
    "nodeId": "ent_bk_b25_wasteland_drake",
    "title": "Maze Caverns of the Wasteland Drake",
    "landmarkName": "Glass-Tunnel Mouth • Fused Mesa",
    "recommendedLevel": 8,
    "spurLabel": "🔥 Vitreous Basalt Rift",
    "icon": "🔥",
    "fxTheme": "volcano",
    "imgPath": "images/battlemaps/entrances/ent_bk_b25_wasteland_drake.webp",
    "mapPos": { "xPct": 39.2, "yPct": 45.7 }
  },
  {
    "questId": "bk_b10_tob2_8_river_tomb",
    "nodeId": "ent_bk_b10_tob2_8_river_tomb",
    "title": "The River Tomb",
    "landmarkName": "Dammed Riverbed • Mud-Slick Crypt",
    "recommendedLevel": 8,
    "spurLabel": "🪦 Sunken Sluice-Tomb Path",
    "icon": "🪦",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b10_tob2_8_river_tomb.webp",
    "mapPos": { "xPct": 43.5, "yPct": 46.1 }
  },
  {
    "questId": "bk_b25_rustspike",
    "nodeId": "ent_bk_b25_rustspike",
    "title": "Rustspike: Castle of the Lord of Ruin",
    "landmarkName": "Base of Rustspike Tor",
    "recommendedLevel": 9,
    "spurLabel": "⚔️ Blade-Studded Tor Switchback",
    "icon": "🏰",
    "fxTheme": "ruins",
    "imgPath": "images/battlemaps/entrances/ent_bk_b25_rustspike.webp",
    "mapPos": { "xPct": 53.4, "yPct": 37.7 }
  },
  {
    "questId": "bk_b6_eldritch_7_undying_tourney",
    "nodeId": "ent_bk_b6_eldritch_7_undying_tourney",
    "title": "The Undying Tournament",
    "landmarkName": "Gonderif Slave Pits • Shackle Gate",
    "recommendedLevel": 9,
    "spurLabel": "⛓️ Pit-Fighters' Basalt Ramp",
    "icon": "⛓️",
    "fxTheme": "dungeon",
    "imgPath": "images/battlemaps/entrances/ent_bk_b6_eldritch_7_undying_tourney.webp",
    "mapPos": { "xPct": 55.0, "yPct": 38.1 }
  },
  {
    "questId": "bk_bol_20_ghoul_outpost",
    "nodeId": "ent_bk_bol_20_ghoul_outpost",
    "title": "Imperial Ghoul Outpost",
    "landmarkName": "Mukgrim Minehead",
    "recommendedLevel": 10,
    "spurLabel": "💀 Bone-Marker Mine Track",
    "icon": "💀",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_20_ghoul_outpost.webp",
    "mapPos": { "xPct": 56.7, "yPct": 38.6 }
  },
  {
    "questId": "bk_b25_vault_god_king",
    "nodeId": "ent_bk_b25_vault_god_king",
    "title": "Vault of the God-King",
    "landmarkName": "Buried Pyramid Entrance • Sun-Gold Gates",
    "recommendedLevel": 11,
    "spurLabel": "🏛️ Wind-Scoured Obelisk Spur",
    "icon": "🏛️",
    "fxTheme": "desert",
    "imgPath": "images/battlemaps/entrances/ent_bk_b25_vault_god_king.webp",
    "mapPos": { "xPct": 37.1, "yPct": 43.7 }
  },
  {
    "questId": "bk_b18_tob3_deep_king",
    "nodeId": "ent_bk_b18_tob3_deep_king",
    "title": "Down in the Dark of The Deep King's Domain",
    "landmarkName": "Deep Underworld • Bioluminescent Grotto",
    "recommendedLevel": 12,
    "spurLabel": "✨ Deep-Chasm Glow-Trail",
    "icon": "🕳️",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_deep_king.webp",
    "mapPos": { "xPct": 44.3, "yPct": 44.1 }
  },
  {
    "questId": "bk_b15_doomed_patrol",
    "nodeId": "ent_bk_b15_doomed_patrol",
    "title": "The Doomed Patrol",
    "landmarkName": "Satarre Badlands • Patrol Markers",
    "recommendedLevel": 15,
    "spurLabel": "🪨 Broken-Cairn Badlands Track",
    "icon": "🪨",
    "fxTheme": "desert",
    "imgPath": "images/battlemaps/entrances/ent_bk_b15_doomed_patrol.webp",
    "mapPos": { "xPct": 35.0, "yPct": 41.7 }
  }
];

  const SYLVAN_ENTRANCES = [
  {
    "questId": "bk_b13_night_messengers",
    "nodeId": "ent_bk_b13_night_messengers",
    "title": "The Night Messengers",
    "landmarkName": "Sable Forest • First Fork",
    "recommendedLevel": 1,
    "spurLabel": "🌙 Courier's Fork Trail",
    "icon": "🌙",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b13_night_messengers.webp",
    "mapPos": { "xPct": 62.5, "yPct": 51.8 }
  },
  {
    "questId": "thornwood",
    "nodeId": "ent_thornwood",
    "title": "The Whispering Barrows of Thornwood",
    "landmarkName": "Thornwood Edge • Twisted Trailhead",
    "recommendedLevel": 1,
    "spurLabel": "🌿 Briar-Choked Barrow Track",
    "icon": "🌿",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_thornwood.webp",
    "mapPos": { "xPct": 63.8, "yPct": 51.2 }
  },
  {
    "questId": "bk_b16_derende_1",
    "nodeId": "ent_bk_b16_derende_1",
    "title": "Derende I: The Fingers of Derende",
    "landmarkName": "Deep Woods • Fingers of Derende",
    "recommendedLevel": 2,
    "spurLabel": "🌲 Violet-Lantern Canopy Trail",
    "icon": "🌲",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b16_derende_1.webp",
    "mapPos": { "xPct": 65.0, "yPct": 50.5 }
  },
  {
    "questId": "bk_pt_02_midnight_tree",
    "nodeId": "ent_bk_pt_02_midnight_tree",
    "title": "The Midnight Tree",
    "landmarkName": "Margreve Edge • The Midnight Tree",
    "recommendedLevel": 2,
    "spurLabel": "🌳 Hollow-Colossus Root Path",
    "icon": "🌳",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_pt_02_midnight_tree.webp",
    "mapPos": { "xPct": 66.3, "yPct": 49.8 }
  },
  {
    "questId": "bk_b12_sea_of_bones",
    "nodeId": "ent_bk_b12_sea_of_bones",
    "title": "Sea of Bones",
    "landmarkName": "The Fey Rose • Edge of Reality",
    "recommendedLevel": 3,
    "spurLabel": "🦴 Bone-Surf Causeway",
    "icon": "🦴",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b12_sea_of_bones.webp",
    "mapPos": { "xPct": 73.0, "yPct": 55.2 }
  },
  {
    "questId": "ul_skullcap_forest",
    "nodeId": "ent_ul_skullcap_forest",
    "title": "Skullcap Forest",
    "landmarkName": "Skullcap Forest • Blue-Lit Canopy",
    "recommendedLevel": 3,
    "spurLabel": "🍄 Blue-Spore Hollow Path",
    "icon": "🍄",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_ul_skullcap_forest.webp",
    "mapPos": { "xPct": 67.5, "yPct": 49.2 }
  },
  {
    "questId": "bk_b16_marg_vengeful_heart",
    "nodeId": "ent_bk_b16_marg_vengeful_heart",
    "title": "The Vengeful Heart",
    "landmarkName": "Hamlet of Incot • Silent Garden",
    "recommendedLevel": 3,
    "spurLabel": "🌿 Silent-Garden Lane",
    "icon": "🌿",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b16_marg_vengeful_heart.webp",
    "mapPos": { "xPct": 64.0, "yPct": 54.6 }
  },
  {
    "questId": "bk_b17_tob3_rainforest",
    "nodeId": "ent_bk_b17_tob3_rainforest",
    "title": "Rainforest Reckoning",
    "landmarkName": "Bukofa Jungle Trail • Canopy Edge",
    "recommendedLevel": 4,
    "spurLabel": "🌿 Dense Vine-Canopy Trail",
    "icon": "🌴",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_rainforest.webp",
    "mapPos": { "xPct": 66.3, "yPct": 54.8 }
  },
  {
    "questId": "bk_b17_tob3_pavilion",
    "nodeId": "ent_bk_b17_tob3_pavilion",
    "title": "The Pavilion of Whispers and Wonderment",
    "landmarkName": "Extraplanar Pavilion • Silk Entry",
    "recommendedLevel": 4,
    "spurLabel": "✨ Silk-Draped Fey Glade",
    "icon": "✨",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b17_tob3_pavilion.webp",
    "mapPos": { "xPct": 70.8, "yPct": 48.4 }
  },
  {
    "questId": "bk_b24_beneath_witchwillow",
    "nodeId": "ent_bk_b24_beneath_witchwillow",
    "title": "Beneath the Witchwillow",
    "landmarkName": "Amberthaud Grove • Witchwillow",
    "recommendedLevel": 5,
    "spurLabel": "🌿 Weeping-Willow Root Spur",
    "icon": "🌳",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b24_beneath_witchwillow.webp",
    "mapPos": { "xPct": 68.5, "yPct": 54.9 }
  },
  {
    "questId": "bk_b24_longest_shadow",
    "nodeId": "ent_bk_b24_longest_shadow",
    "title": "Casting the Longest Shadow",
    "landmarkName": "Shimmer Forest • Shadow Road",
    "recommendedLevel": 5,
    "spurLabel": "🌫️ Smoke-Veiled Shadow Path",
    "icon": "🌫️",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b24_longest_shadow.webp",
    "mapPos": { "xPct": 62.4, "yPct": 42.6 }
  },
  {
    "questId": "bk_b21_illyrian_fleet",
    "nodeId": "ent_bk_b21_illyrian_fleet",
    "title": "Skeletons of the Illyrian Fleet",
    "landmarkName": "Blighted Shoreline • Lost Menalcas",
    "recommendedLevel": 5,
    "spurLabel": "⛵ Wreck-Strewn Cove Track",
    "icon": "⛵",
    "fxTheme": "coast",
    "imgPath": "images/battlemaps/entrances/ent_bk_b21_illyrian_fleet.webp",
    "mapPos": { "xPct": 75.3, "yPct": 55.3 }
  },
  {
    "questId": "bk_b16_marg_griffon_heist",
    "nodeId": "ent_bk_b16_marg_griffon_heist",
    "title": "The Griffon Hatchling Heist",
    "landmarkName": "Muddy Woodland Road • Still Tower",
    "recommendedLevel": 5,
    "spurLabel": "🗼 Rain-Slicked Tower Spur",
    "icon": "🗼",
    "fxTheme": "tower",
    "imgPath": "images/battlemaps/entrances/ent_bk_b16_marg_griffon_heist.webp",
    "mapPos": { "xPct": 60.7, "yPct": 41.2 }
  },
  {
    "questId": "bk_b24_river_king_1",
    "nodeId": "ent_bk_b24_river_king_1",
    "title": "Wrath of the River King I: Riverbend & The Millpond",
    "landmarkName": "Hamlet of Riverbend • Millpond",
    "recommendedLevel": 5,
    "spurLabel": "🌊 Millpond Reed-Path",
    "icon": "🌊",
    "fxTheme": "swamp",
    "imgPath": "images/battlemaps/entrances/ent_bk_b24_river_king_1.webp",
    "mapPos": { "xPct": 70.8, "yPct": 55.0 }
  },
  {
    "questId": "bk_b21_mushroom_queen",
    "nodeId": "ent_bk_b21_mushroom_queen",
    "title": "Pride of the Mushroom Queen",
    "landmarkName": "Fungal Citadel Gate",
    "recommendedLevel": 6,
    "spurLabel": "🍄 Crimson-Cap Citadel Track",
    "icon": "🍄",
    "fxTheme": "cavern",
    "imgPath": "images/battlemaps/entrances/ent_bk_b21_mushroom_queen.webp",
    "mapPos": { "xPct": 72.3, "yPct": 48.3 }
  },
  {
    "questId": "bk_b13_horn_revels",
    "nodeId": "ent_bk_b13_horn_revels",
    "title": "The Horn of Revels",
    "landmarkName": "Court of Wine & Roses • Vineyard",
    "recommendedLevel": 6,
    "spurLabel": "🌹 Overgrown Vineyard Track",
    "icon": "🍷",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b13_horn_revels.webp",
    "mapPos": { "xPct": 64.0, "yPct": 44.1 }
  },
  {
    "questId": "bk_b25_cathedral_black_goat",
    "nodeId": "ent_bk_b25_cathedral_black_goat",
    "title": "Cathedral of the Black Goat",
    "landmarkName": "Blasted Forest Edge • Dark Altar",
    "recommendedLevel": 7,
    "spurLabel": "🕯️ Blighted-Oak Tribute Trail",
    "icon": "🕯️",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b25_cathedral_black_goat.webp",
    "mapPos": { "xPct": 73.1, "yPct": 48.2 }
  },
  {
    "questId": "bk_b5_shadow_toll",
    "nodeId": "ent_bk_b5_shadow_toll",
    "title": "Paying the Shadow Toll",
    "landmarkName": "Dancing Shadow Path",
    "recommendedLevel": 7,
    "spurLabel": "🌑 Shadow-Toll Waystone Spur",
    "icon": "🌑",
    "fxTheme": "crypt",
    "imgPath": "images/battlemaps/entrances/ent_bk_b5_shadow_toll.webp",
    "mapPos": { "xPct": 65.6, "yPct": 45.6 }
  },
  {
    "questId": "bk_b12_dusk_queen",
    "nodeId": "ent_bk_b12_dusk_queen",
    "title": "Shadows of the Dusk Queen",
    "landmarkName": "Forest of Shifting Shadows",
    "recommendedLevel": 8,
    "spurLabel": "🌙 Shifting-Shadow Bough Path",
    "icon": "🌙",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b12_dusk_queen.webp",
    "mapPos": { "xPct": 76.2, "yPct": 47.2 }
  },
  {
    "questId": "bk_bol_15_dark_forest",
    "nodeId": "ent_bk_bol_15_dark_forest",
    "title": "The Dark Forest",
    "landmarkName": "Dark Forest Path • Alseid Glade",
    "recommendedLevel": 8,
    "spurLabel": "🌲 Alseid Whisper-Trail",
    "icon": "🌲",
    "fxTheme": "forest",
    "imgPath": "images/battlemaps/entrances/ent_bk_bol_15_dark_forest.webp",
    "mapPos": { "xPct": 77.8, "yPct": 46.6 }
  },
  {
    "questId": "bk_b16_derende_3",
    "nodeId": "ent_bk_b16_derende_3",
    "title": "Derende III: The Heart of Derende",
    "landmarkName": "Heart of Derende • Pulsing Glade",
    "recommendedLevel": 9,
    "spurLabel": "💚 Heart-Root Sanctum Path",
    "icon": "💚",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b16_derende_3.webp",
    "mapPos": { "xPct": 79.3, "yPct": 46.0 }
  },
  {
    "questId": "bk_b18_tob3_midnight_ride",
    "nodeId": "ent_bk_b18_tob3_midnight_ride",
    "title": "A Midnight Ride",
    "landmarkName": "Moonlit Pastures • Silver Hoofprints",
    "recommendedLevel": 11,
    "spurLabel": "🐎 Silver-Hoofprint Trail",
    "icon": "🐎",
    "fxTheme": "fey",
    "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_midnight_ride.webp",
    "mapPos": { "xPct": 80.9, "yPct": 45.4 }
  }
];

  const MYSTIC_ENTRANCES = [
  { "questId": "bk_b23_gold_and_glory", "nodeId": "ent_bk_b23_gold_and_glory", "title": "Gold and Glory", "landmarkName": "Pioneer Mercenary Camp", "recommendedLevel": 1, "spurLabel": "⚔️ Mercenary Banner Track", "icon": "⚔️", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b23_gold_and_glory.webp", "mapPos": { "xPct": 66.0, "yPct": 34.0 } },
  { "questId": "bk_bol_02_everforge", "nodeId": "ent_bk_bol_02_everforge", "title": "Lost Halls of Everforge", "landmarkName": "Hall of Armaments", "recommendedLevel": 2, "spurLabel": "🔨 Scorched Anvil Path", "icon": "🔨", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_bol_02_everforge.webp", "mapPos": { "xPct": 68.0, "yPct": 35.5 } },
  { "questId": "whispering_mines", "nodeId": "ent_whispering_mines", "title": "The Whispering Salt-Mines", "landmarkName": "Salt-Mine Entry", "recommendedLevel": 2, "spurLabel": "💎 Crystal-Salt Drift", "icon": "💎", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_whispering_mines.webp", "mapPos": { "xPct": 70.0, "yPct": 37.0 } },
  { "questId": "bk_b19_spelldrinker_cavern", "nodeId": "ent_bk_b19_spelldrinker_cavern", "title": "Spelldrinker's Cavern", "landmarkName": "Cavern's Mouth", "recommendedLevel": 3, "spurLabel": "🔮 Mana-Siphon Fissure", "icon": "🔮", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b19_spelldrinker_cavern.webp", "mapPos": { "xPct": 72.0, "yPct": 38.5 } },
  { "questId": "crimson_spire", "nodeId": "ent_crimson_spire", "title": "The Crimson Spire of Vaelen", "landmarkName": "Spire Base", "recommendedLevel": 3, "spurLabel": "🗼 Crimson Ley-Path", "icon": "🗼", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_crimson_spire.webp", "mapPos": { "xPct": 74.0, "yPct": 34.5 } },
  { "questId": "bk_b13_reflections_remembrance", "nodeId": "ent_bk_b13_reflections_remembrance", "title": "Reflections and Remembrance", "landmarkName": "Blackwood Forest • Bitter Cherry Orchard", "recommendedLevel": 4, "spurLabel": "🌸 Bitter-Blossom Path", "icon": "🌸", "fxTheme": "fey", "imgPath": "images/battlemaps/entrances/ent_bk_b13_reflections_remembrance.webp", "mapPos": { "xPct": 76.0, "yPct": 36.0 } },
  { "questId": "bk_b20_queens_desire", "nodeId": "ent_bk_b20_queens_desire", "title": "Storming the Queen's Desire", "landmarkName": "Main Deck • Queen's Desire", "recommendedLevel": 4, "spurLabel": "⚓ Astral Pier Walk", "icon": "⚓", "fxTheme": "coast", "imgPath": "images/battlemaps/entrances/ent_bk_b20_queens_desire.webp", "mapPos": { "xPct": 78.0, "yPct": 38.0 } },
  { "questId": "bk_b25_nichenevin", "nodeId": "ent_bk_b25_nichenevin", "title": "Goblin Town of Nichenevin", "landmarkName": "Nichenevin Scrap-Gate", "recommendedLevel": 4, "spurLabel": "⚙️ Clockwork Scrap Trail", "icon": "⚙️", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b25_nichenevin.webp", "mapPos": { "xPct": 80.0, "yPct": 35.0 } },
  { "questId": "bk_bol_06_castle_sand", "nodeId": "ent_bk_bol_06_castle_sand", "title": "Castle of Sand", "landmarkName": "Searing Dunes", "recommendedLevel": 4, "spurLabel": "🏜️ Glass-Dune Track", "icon": "🏜️", "fxTheme": "desert", "imgPath": "images/battlemaps/entrances/ent_bk_bol_06_castle_sand.webp", "mapPos": { "xPct": 82.0, "yPct": 37.5 } },
  { "questId": "bk_b19_returners_tower", "nodeId": "ent_bk_b19_returners_tower", "title": "The Returners' Tower", "landmarkName": "Tower Base", "recommendedLevel": 5, "spurLabel": "🗼 Star-Ward Stair", "icon": "🗼", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b19_returners_tower.webp", "mapPos": { "xPct": 84.0, "yPct": 33.5 } },
  { "questId": "bk_b22_sunken_library", "nodeId": "ent_bk_b22_sunken_library", "title": "The Sunken Library of Qezzit Qire", "landmarkName": "Upper Lounge", "recommendedLevel": 5, "spurLabel": "📚 Flooded Archive Steps", "icon": "📚", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b22_sunken_library.webp", "mapPos": { "xPct": 67.0, "yPct": 41.5 } },
  { "questId": "bk_b23_adoration_quolo", "nodeId": "ent_bk_b23_adoration_quolo", "title": "The Adoration of Quolo", "landmarkName": "Dawnshore Village", "recommendedLevel": 5, "spurLabel": "🌙 Glimmering Shore Path", "icon": "🌙", "fxTheme": "fey", "imgPath": "images/battlemaps/entrances/ent_bk_b23_adoration_quolo.webp", "mapPos": { "xPct": 69.5, "yPct": 42.5 } },
  { "questId": "bk_pt_05_grimspire", "nodeId": "ent_bk_pt_05_grimspire", "title": "Ruins of Grimspire", "landmarkName": "Therun's Vale Cliff", "recommendedLevel": 5, "spurLabel": "🏛️ Shattered Vale Ridge", "icon": "🏛️", "fxTheme": "crypt", "imgPath": "images/battlemaps/entrances/ent_bk_pt_05_grimspire.webp", "mapPos": { "xPct": 72.0, "yPct": 43.0 } },
  { "questId": "bk_b15_no_one_leaves", "nodeId": "ent_bk_b15_no_one_leaves", "title": "No One Leaves", "landmarkName": "Espolmar Mine • Warped Shaft", "recommendedLevel": 6, "spurLabel": "🕳️ Warped Shaft Descent", "icon": "🕳️", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b15_no_one_leaves.webp", "mapPos": { "xPct": 74.5, "yPct": 41.0 } },
  { "questId": "bk_b15_crystalline_sepulcher", "nodeId": "ent_bk_b15_crystalline_sepulcher", "title": "The Crystalline Sepulcher", "landmarkName": "Mirror Lake • Crystalline Isle", "recommendedLevel": 7, "spurLabel": "💎 Mirror-Shard Causeway", "icon": "💎", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b15_crystalline_sepulcher.webp", "mapPos": { "xPct": 77.0, "yPct": 42.0 } },
  { "questId": "bk_b20_rune_crypt_sianis", "nodeId": "ent_bk_b20_rune_crypt_sianis", "title": "The Rune Crypt of Sianis", "landmarkName": "Disturbed Mourning Chamber", "recommendedLevel": 7, "spurLabel": "💀 Runed Barrow Descent", "icon": "💀", "fxTheme": "crypt", "imgPath": "images/battlemaps/entrances/ent_bk_b20_rune_crypt_sianis.webp", "mapPos": { "xPct": 79.5, "yPct": 43.0 } },
  { "questId": "bk_b23_out_of_phase", "nodeId": "ent_bk_b23_out_of_phase", "title": "Out of Phase", "landmarkName": "Zara's Red-Tent Camp", "recommendedLevel": 7, "spurLabel": "✨ Shimmering Veil Track", "icon": "✨", "fxTheme": "fey", "imgPath": "images/battlemaps/entrances/ent_bk_b23_out_of_phase.webp", "mapPos": { "xPct": 82.0, "yPct": 42.0 } },
  { "questId": "bk_b6_eldritch_5_indigo_star", "nodeId": "ent_bk_b6_eldritch_5_indigo_star", "title": "The Leystone of the Indigo Star", "landmarkName": "Bemmea Glass Gardens", "recommendedLevel": 7, "spurLabel": "⭐ Indigo Ley-Walk", "icon": "⭐", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b6_eldritch_5_indigo_star.webp", "mapPos": { "xPct": 84.5, "yPct": 40.5 } },
  { "questId": "bk_pt_07_solanna_bael", "nodeId": "ent_bk_pt_07_solanna_bael", "title": "Solanna Bael", "landmarkName": "Southern Mountain Ridge", "recommendedLevel": 7, "spurLabel": "☀️ Sun-Ridge Switchback", "icon": "☀️", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_pt_07_solanna_bael.webp", "mapPos": { "xPct": 86.5, "yPct": 39.0 } },
  { "questId": "bk_b15_down_the_gullet", "nodeId": "ent_bk_b15_down_the_gullet", "title": "Down the Gullet", "landmarkName": "Observatory of the Chaos Moon • Shattered Dome", "recommendedLevel": 8, "spurLabel": "🌙 Chaos-Moon Steps", "icon": "🌙", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b15_down_the_gullet.webp", "mapPos": { "xPct": 70.0, "yPct": 48.0 } },
  { "questId": "bk_b11_p2_9_sparking_spire", "nodeId": "ent_bk_b11_p2_9_sparking_spire", "title": "The Sparking Spire", "landmarkName": "Valley Meadow • Spire Threshold", "recommendedLevel": 9, "spurLabel": "⚡ Storm-Glass Approach", "icon": "⚡", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b11_p2_9_sparking_spire.webp", "mapPos": { "xPct": 73.0, "yPct": 49.0 } },
  { "questId": "bk_b25_raw_chaos_portal", "nodeId": "ent_bk_b25_raw_chaos_portal", "title": "The Raw Chaos Portal", "landmarkName": "Rift Perimeter", "recommendedLevel": 9, "spurLabel": "🌀 Unstable Rift Path", "icon": "🌀", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b25_raw_chaos_portal.webp", "mapPos": { "xPct": 76.0, "yPct": 49.5 } },
  { "questId": "bk_pt_09_spire_sun_god", "nodeId": "ent_bk_pt_09_spire_sun_god", "title": "Spire of the Sun God", "landmarkName": "Sun-Bleached Courtyard", "recommendedLevel": 9, "spurLabel": "☀️ Gilded Sun-Road", "icon": "☀️", "fxTheme": "desert", "imgPath": "images/battlemaps/entrances/ent_bk_pt_09_spire_sun_god.webp", "mapPos": { "xPct": 79.0, "yPct": 48.5 } },
  { "questId": "bk_b25_dread_colossus", "nodeId": "ent_bk_b25_dread_colossus", "title": "Nygethuaac, the Dread Colossus", "landmarkName": "Shadow of the Titan", "recommendedLevel": 10, "spurLabel": "🗿 Titan-Shadow Causeway", "icon": "🗿", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b25_dread_colossus.webp", "mapPos": { "xPct": 82.0, "yPct": 47.0 } },
  { "questId": "bk_pt_10_stormcallers_tower", "nodeId": "ent_bk_pt_10_stormcallers_tower", "title": "Stormcaller's Tower", "landmarkName": "Thunderhead Peak", "recommendedLevel": 10, "spurLabel": "⛈️ Thunderhead Ascent", "icon": "⛈️", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_pt_10_stormcallers_tower.webp", "mapPos": { "xPct": 85.0, "yPct": 45.5 } },
  { "questId": "bk_b10_tob2_12_crucible", "nodeId": "ent_bk_b10_tob2_12_crucible", "title": "Crucible of Golems", "landmarkName": "Foundry Entry Vault", "recommendedLevel": 12, "spurLabel": "⚙️ Brass-Crucible Track", "icon": "⚙️", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b10_tob2_12_crucible.webp", "mapPos": { "xPct": 87.5, "yPct": 44.0 } },
  { "questId": "bk_bol_25_triangle_shadows", "nodeId": "ent_bk_bol_25_triangle_shadows", "title": "A Triangle in Shadows", "landmarkName": "The Forest in Shadow", "recommendedLevel": 15, "spurLabel": "🌑 Shadow-Arc Trail", "icon": "🌑", "fxTheme": "fey", "imgPath": "images/battlemaps/entrances/ent_bk_bol_25_triangle_shadows.webp", "mapPos": { "xPct": 89.0, "yPct": 48.0 } },
  { "questId": "bk_b15_worm_king", "nodeId": "ent_bk_b15_worm_king", "title": "City of the Worm King", "landmarkName": "Flint Hills • Gates of the City of Wonders", "recommendedLevel": 20, "spurLabel": "👑 Shattered-Crown Road", "icon": "👑", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b15_worm_king.webp", "mapPos": { "xPct": 88.0, "yPct": 52.0 } }
];

  const FROSTBOUND_ENTRANCES = [
  { "questId": "bk_b20_rime_and_salt", "nodeId": "ent_bk_b20_rime_and_salt", "title": "Bastion of Rime and Salt", "landmarkName": "Binalric Cliff Gate", "recommendedLevel": 2, "spurLabel": "❄️ Salt-Rime Cliff Path", "icon": "❄️", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b20_rime_and_salt.webp", "mapPos": { "xPct": 22.0, "yPct": 16.0 } },
  { "questId": "bk_b21_trollheim_1", "nodeId": "ent_bk_b21_trollheim_1", "title": "Trollheim Chronicles I: The Empty Village", "landmarkName": "Fjellgard Outskirts", "recommendedLevel": 2, "spurLabel": "🪓 Snow-Buried Trail", "icon": "🪓", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b21_trollheim_1.webp", "mapPos": { "xPct": 28.0, "yPct": 14.5 } },
  { "questId": "frostpeak", "nodeId": "ent_frostpeak", "title": "The Frostpeak Ice-Caverns", "landmarkName": "Glacier Mouth", "recommendedLevel": 2, "spurLabel": "🧊 Frostpeak Glacier Track", "icon": "🧊", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_frostpeak.webp", "mapPos": { "xPct": 34.0, "yPct": 13.0 } },
  { "questId": "nf_1_secrets_ice", "nodeId": "ent_nf_1_secrets_ice", "title": "Nightfell I: Secrets in the Ice", "landmarkName": "Northern Lookout", "recommendedLevel": 2, "spurLabel": "🌨️ Pale-Moon Lookout Trail", "icon": "🌨️", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_nf_1_secrets_ice.webp", "mapPos": { "xPct": 40.0, "yPct": 12.0 } },
  { "questId": "amber_sanctuary", "nodeId": "ent_amber_sanctuary", "title": "The Amber Sanctuary of Solis", "landmarkName": "Sun-Dunes", "recommendedLevel": 3, "spurLabel": "☀️ Amber-Glass Trail", "icon": "☀️", "fxTheme": "desert", "imgPath": "images/battlemaps/entrances/ent_amber_sanctuary.webp", "mapPos": { "xPct": 46.0, "yPct": 13.5 } },
  { "questId": "bk_b10_p2_1_starry_breach", "nodeId": "ent_bk_b10_p2_1_starry_breach", "title": "A Starry Breach", "landmarkName": "Frostbitten Trailhead", "recommendedLevel": 3, "spurLabel": "⭐ Star-Frost Drift", "icon": "⭐", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b10_p2_1_starry_breach.webp", "mapPos": { "xPct": 52.0, "yPct": 15.0 } },
  { "questId": "bk_b8_ms_1_crossroads", "nodeId": "ent_bk_b8_ms_1_crossroads", "title": "Murder on the Crossroads", "landmarkName": "House Legora • Snowbound Gatehouse", "recommendedLevel": 3, "spurLabel": "🛷 Sled-Track Gatehouse", "icon": "🛷", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b8_ms_1_crossroads.webp", "mapPos": { "xPct": 58.0, "yPct": 14.0 } },
  { "questId": "bk_b13_pale_roses", "nodeId": "ent_bk_b13_pale_roses", "title": "A Death Among the Pale Roses", "landmarkName": "Court of Pale Roses • Audience Chamber", "recommendedLevel": 4, "spurLabel": "🥀 Pale-Rose Terrace", "icon": "🥀", "fxTheme": "fey", "imgPath": "images/battlemaps/entrances/ent_bk_b13_pale_roses.webp", "mapPos": { "xPct": 64.0, "yPct": 13.0 } },
  { "questId": "bk_bol_05_doom_croaker", "nodeId": "ent_bk_bol_05_doom_croaker", "title": "Doom Croaker's Branches", "landmarkName": "World Tree Portal", "recommendedLevel": 4, "spurLabel": "🌳 Frosted Bough Gate", "icon": "🌳", "fxTheme": "fey", "imgPath": "images/battlemaps/entrances/ent_bk_bol_05_doom_croaker.webp", "mapPos": { "xPct": 70.0, "yPct": 15.0 } },
  { "questId": "bk_b19_seven_steeds", "nodeId": "ent_bk_b19_seven_steeds", "title": "A Night at the Seven Steeds", "landmarkName": "Coaching House Dining Room", "recommendedLevel": 6, "spurLabel": "🐴 Lantern Coach-Road", "icon": "🐴", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b19_seven_steeds.webp", "mapPos": { "xPct": 75.0, "yPct": 16.5 } },
  { "questId": "bk_b8_prep_5_icebound", "nodeId": "ent_bk_b8_prep_5_icebound", "title": "Upon the Icebound Terrace", "landmarkName": "Gorol's Outpost • Northern Trail", "recommendedLevel": 6, "spurLabel": "⛰️ Icebound Switchback", "icon": "⛰️", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b8_prep_5_icebound.webp", "mapPos": { "xPct": 79.0, "yPct": 18.0 } },
  { "questId": "bk_b18_tob3_green_sanctum", "nodeId": "ent_bk_b18_tob3_green_sanctum", "title": "The Green Sanctum", "landmarkName": "Remote Island • Glass Arboretum", "recommendedLevel": 7, "spurLabel": "🌿 Glass-Dome Causeway", "icon": "🌿", "fxTheme": "fey", "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_green_sanctum.webp", "mapPos": { "xPct": 82.0, "yPct": 21.0 } },
  { "questId": "bk_b16_marg_grandmothers_fire", "nodeId": "ent_bk_b16_marg_grandmothers_fire", "title": "Grandmother's Fire", "landmarkName": "Frozen Forest • Cold Hearth", "recommendedLevel": 8, "spurLabel": "🔥 Cold-Hearth Track", "icon": "🔥", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b16_marg_grandmothers_fire.webp", "mapPos": { "xPct": 85.0, "yPct": 23.5 } },
  { "questId": "bk_b5_ice_maiden", "nodeId": "ent_bk_b5_ice_maiden", "title": "Ice Maiden's Kiss", "landmarkName": "Frozen Northern Wastes", "recommendedLevel": 9, "spurLabel": "❄️ Ice-Maiden Drift", "icon": "❄️", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b5_ice_maiden.webp", "mapPos": { "xPct": 87.0, "yPct": 26.0 } },
  { "questId": "bk_b6_frozen_castle", "nodeId": "ent_bk_b6_frozen_castle", "title": "The Frozen Castle", "landmarkName": "Miklos Glacier", "recommendedLevel": 10, "spurLabel": "🏰 Skyreach Glacier Ascent", "icon": "🏰", "fxTheme": "arctic", "imgPath": "images/battlemaps/entrances/ent_bk_b6_frozen_castle.webp", "mapPos": { "xPct": 88.5, "yPct": 29.0 } }
];

  const ASHLANDS_ENTRANCES = [
  { "questId": "malakor", "nodeId": "ent_malakor", "title": "The Sunken Vault of Malakor", "landmarkName": "Outer Crypts", "recommendedLevel": 1, "spurLabel": "💀 Scorched Crypt Stair", "icon": "💀", "fxTheme": "crypt", "imgPath": "images/battlemaps/entrances/ent_malakor.webp", "mapPos": { "xPct": 66.0, "yPct": 64.0 } },
  { "questId": "karak_zul", "nodeId": "ent_karak_zul", "title": "The Ironforge Depths of Karak-Zul", "landmarkName": "Upper Shafts", "recommendedLevel": 2, "spurLabel": "⛏️ Slag-Mine Entrance", "icon": "⛏️", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_karak_zul.webp", "mapPos": { "xPct": 68.0, "yPct": 65.5 } },
  { "questId": "ashen_keep", "nodeId": "ent_ashen_keep", "title": "The Ashen Keep of the Red Baron", "landmarkName": "Scorched Ridge", "recommendedLevel": 3, "spurLabel": "🏰 Cinder-Keep Causeway", "icon": "🏰", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_ashen_keep.webp", "mapPos": { "xPct": 70.0, "yPct": 67.0 } },
  { "questId": "bk_b5_fire_cult", "nodeId": "ent_bk_b5_fire_cult", "title": "Lair of the Fire Cult", "landmarkName": "Freejus Institute", "recommendedLevel": 3, "spurLabel": "🔥 Ember-Vault Alley", "icon": "🔥", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b5_fire_cult.webp", "mapPos": { "xPct": 72.0, "yPct": 68.5 } },
  { "questId": "wyrm_ridge", "nodeId": "ent_wyrm_ridge", "title": "The Scorched Nest of Wyrm Ridge", "landmarkName": "Lower Crags", "recommendedLevel": 3, "spurLabel": "🐉 Wyrm-Scorched Trail", "icon": "🐉", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_wyrm_ridge.webp", "mapPos": { "xPct": 74.0, "yPct": 66.0 } },
  { "questId": "bk_pt_04_ragannis_redoubt", "nodeId": "ent_bk_pt_04_ragannis_redoubt", "title": "Raganni's Redoubt", "landmarkName": "Kephani Salt Flats", "recommendedLevel": 4, "spurLabel": "🏜️ Salt-Flat Approach", "icon": "🏜️", "fxTheme": "desert", "imgPath": "images/battlemaps/entrances/ent_bk_pt_04_ragannis_redoubt.webp", "mapPos": { "xPct": 76.0, "yPct": 64.5 } },
  { "questId": "bk_b18_tob3_perfidious_guru", "nodeId": "ent_bk_b18_tob3_perfidious_guru", "title": "Redoubt of the Perfidious Guru", "landmarkName": "High Peaks • Sanctuary Trail", "recommendedLevel": 5, "spurLabel": "⛰️ Ash-Monastery Steps", "icon": "⛰️", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_perfidious_guru.webp", "mapPos": { "xPct": 78.0, "yPct": 67.0 } },
  { "questId": "bk_b6_eldritch_4_devils_thumb", "nodeId": "ent_bk_b6_eldritch_4_devils_thumb", "title": "Under the Devil's Thumb", "landmarkName": "Highgate Aqueducts • Sunlit Gate", "recommendedLevel": 5, "spurLabel": "🏛️ Aqueduct Archway", "icon": "🏛️", "fxTheme": "desert", "imgPath": "images/battlemaps/entrances/ent_bk_b6_eldritch_4_devils_thumb.webp", "mapPos": { "xPct": 80.0, "yPct": 69.0 } },
  { "questId": "bk_b20_infernal_salt_pits", "nodeId": "ent_bk_b20_infernal_salt_pits", "title": "The Infernal Salt Pits", "landmarkName": "Ghatazi Mining Camp", "recommendedLevel": 6, "spurLabel": "🧂 Brimstone Salt-Road", "icon": "🧂", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b20_infernal_salt_pits.webp", "mapPos": { "xPct": 82.0, "yPct": 70.5 } },
  { "questId": "bk_b21_black_sarcophagus", "nodeId": "ent_bk_b21_black_sarcophagus", "title": "Black Sarcophagus", "landmarkName": "Black Lotus Mesa", "recommendedLevel": 6, "spurLabel": "⚰️ Obsidian Mesa Climb", "icon": "⚰️", "fxTheme": "crypt", "imgPath": "images/battlemaps/entrances/ent_bk_b21_black_sarcophagus.webp", "mapPos": { "xPct": 84.0, "yPct": 72.0 } },
  { "questId": "bk_b22_run_like_hell", "nodeId": "ent_bk_b22_run_like_hell", "title": "Run Like Hell", "landmarkName": "Rosedale Stables", "recommendedLevel": 6, "spurLabel": "🐎 Cinder-Paddock Track", "icon": "🐎", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b22_run_like_hell.webp", "mapPos": { "xPct": 86.0, "yPct": 70.0 } },
  { "questId": "ul_breaching_worm", "nodeId": "ent_ul_breaching_worm", "title": "Breaching Worm Citadel", "landmarkName": "Gullet Gatehouse", "recommendedLevel": 6, "spurLabel": "🐛 Magma-Gullet Path", "icon": "🐛", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_ul_breaching_worm.webp", "mapPos": { "xPct": 67.5, "yPct": 73.5 } },
  { "questId": "bk_b9_tob2_6_crystalline", "nodeId": "ent_bk_b9_tob2_6_crystalline", "title": "Caverns of the Crystalline Monolith", "landmarkName": "Brimstone Gorge • Cave Mouth", "recommendedLevel": 7, "spurLabel": "💎 Brimstone Gorge Trail", "icon": "💎", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b9_tob2_6_crystalline.webp", "mapPos": { "xPct": 70.0, "yPct": 75.0 } },
  { "questId": "bk_b15_tomb_of_mercy", "nodeId": "ent_bk_b15_tomb_of_mercy", "title": "The Tomb of Mercy", "landmarkName": "Crater of Mother Mercy • Acid Rain", "recommendedLevel": 8, "spurLabel": "☢️ Acid-Crater Descent", "icon": "💀", "fxTheme": "crypt", "imgPath": "images/battlemaps/entrances/ent_bk_b15_tomb_of_mercy.webp", "mapPos": { "xPct": 72.5, "yPct": 76.5 } },
  { "questId": "bk_b18_tob3_caldera", "nodeId": "ent_bk_b18_tob3_caldera", "title": "Chaos at the Caldera", "landmarkName": "Mount Magra • Ash-Covered Slopes", "recommendedLevel": 8, "spurLabel": "🌋 Caldera Rim Trail", "icon": "🌋", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b18_tob3_caldera.webp", "mapPos": { "xPct": 75.0, "yPct": 77.5 } },
  { "questId": "bk_b5_swept_away", "nodeId": "ent_bk_b5_swept_away", "title": "Swept Away", "landmarkName": "Obelisk Meadow", "recommendedLevel": 8, "spurLabel": "🗿 Windswept Obelisk Path", "icon": "🗿", "fxTheme": "arcane", "imgPath": "images/battlemaps/entrances/ent_bk_b5_swept_away.webp", "mapPos": { "xPct": 77.5, "yPct": 76.0 } },
  { "questId": "bk_b20_firefalls_ghoss", "nodeId": "ent_bk_b20_firefalls_ghoss", "title": "Firefalls of Ghoss", "landmarkName": "Banner Hall of Ghoss", "recommendedLevel": 9, "spurLabel": "🔥 Magma-Fall Causeway", "icon": "🔥", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b20_firefalls_ghoss.webp", "mapPos": { "xPct": 80.0, "yPct": 78.0 } },
  { "questId": "bk_b22_hallowhall", "nodeId": "ent_bk_b22_hallowhall", "title": "Reclamation of Hallowhall", "landmarkName": "Hallowhall Entrance", "recommendedLevel": 9, "spurLabel": "🛡️ Sunlit Bastion Road", "icon": "🛡️", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b22_hallowhall.webp", "mapPos": { "xPct": 82.5, "yPct": 79.0 } },
  { "questId": "bk_b9_prep_8_burning_crater", "nodeId": "ent_bk_b9_prep_8_burning_crater", "title": "The Burning Crater", "landmarkName": "Rim of the Burning Crater", "recommendedLevel": 9, "spurLabel": "🌋 Ember-Rim Switchback", "icon": "🌋", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b9_prep_8_burning_crater.webp", "mapPos": { "xPct": 85.0, "yPct": 80.0 } },
  { "questId": "bk_b10_tob2_10_mountain_lotus", "nodeId": "ent_bk_b10_tob2_10_mountain_lotus", "title": "Terror at Mountain Lotus Temple", "landmarkName": "Mountain Lotus Sanctuary", "recommendedLevel": 10, "spurLabel": "🪷 Ember-Lotus Steps", "icon": "🪷", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b10_tob2_10_mountain_lotus.webp", "mapPos": { "xPct": 87.0, "yPct": 81.5 } },
  { "questId": "bk_b25_bleakspire", "nodeId": "ent_bk_b25_bleakspire", "title": "Bleakspire: Tower of the Lich King", "landmarkName": "Flinty Valley Approach", "recommendedLevel": 10, "spurLabel": "💀 Bleakspire Ash-Walk", "icon": "💀", "fxTheme": "crypt", "imgPath": "images/battlemaps/entrances/ent_bk_b25_bleakspire.webp", "mapPos": { "xPct": 88.5, "yPct": 78.5 } },
  { "questId": "bk_b9_prep_9_atop_mountain", "nodeId": "ent_bk_b9_prep_9_atop_mountain", "title": "Atop the Mountain", "landmarkName": "Upper Pilgrim Ridge", "recommendedLevel": 10, "spurLabel": "⛰️ Devil-Chain Ridge", "icon": "⛰️", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b9_prep_9_atop_mountain.webp", "mapPos": { "xPct": 89.0, "yPct": 75.0 } },
  { "questId": "bk_b11_p2_11_aganatha", "nodeId": "ent_bk_b11_p2_11_aganatha", "title": "A Shroud for Aganatha", "landmarkName": "Obsidian Reliquary Gate • Moonlit Snow", "recommendedLevel": 11, "spurLabel": "🌑 Obsidian Reliquary Path", "icon": "🌑", "fxTheme": "crypt", "imgPath": "images/battlemaps/entrances/ent_bk_b11_p2_11_aganatha.webp", "mapPos": { "xPct": 86.5, "yPct": 83.0 } },
  { "questId": "bk_b10_tob2_13_fire_fury", "nodeId": "ent_bk_b10_tob2_13_fire_fury", "title": "Fire and Fury", "landmarkName": "Slopes of Olov Yurak", "recommendedLevel": 14, "spurLabel": "🔥 Lava-Slope Trail", "icon": "🔥", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b10_tob2_13_fire_fury.webp", "mapPos": { "xPct": 83.5, "yPct": 84.5 } },
  { "questId": "bk_b9_prep_11_obsidian_pass", "nodeId": "ent_bk_b9_prep_11_obsidian_pass", "title": "The Obsidian Pass", "landmarkName": "The Obsidian Pass • Gorge Rim", "recommendedLevel": 14, "spurLabel": "🌋 Obsidian Gorge Track", "icon": "🌋", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b9_prep_11_obsidian_pass.webp", "mapPos": { "xPct": 80.5, "yPct": 85.0 } },
  { "questId": "bk_b19_seal_rhydaas", "nodeId": "ent_bk_b19_seal_rhydaas", "title": "The Seal of Rhydaas", "landmarkName": "The Dragon's Maw", "recommendedLevel": 16, "spurLabel": "🐉 Dragon's Maw Descent", "icon": "🐉", "fxTheme": "fire", "imgPath": "images/battlemaps/entrances/ent_bk_b19_seal_rhydaas.webp", "mapPos": { "xPct": 77.5, "yPct": 85.5 } }
];

  const CITY_QUEST_STARTS = [
  {
    "questId": "bk_b18_tob3_mother_celeste",
    "title": "The Salons of Mother Celeste",
    "biome": "highland_moors",
    "recommendedLevel": 8,
    "nodeId": "poi_greyhaven_port",
    "districtName": "Greyhaven Port · Harbor Quays",
    "startZone": "Silver Gull Dive-Skiff Mooring",
    "spotLabel": "Silver Gull Dive-Skiff Mooring (The Salons of Mother Celeste)",
    "icon": "⚓",
    "x": 9,
    "y": 6,
    "clue": "Travel to Greyhaven Port · Harbor Quays in Greyhaven Port and look for the Silver Gull Dive-Skiff Mooring to dive into The Salons of Mother Celeste."
  },
  {
    "questId": "bk_b16_marg_hollow",
    "title": "Hollow",
    "biome": "emerald_heartland",
    "recommendedLevel": 1,
    "nodeId": "poi_crown_reach_04",
    "districtName": "Crown Reach · Grand Crown Plaza",
    "startZone": "Village of Levoča • Dusk",
    "spotLabel": "Village of Levoča • Dusk (Hollow)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Grand Crown Plaza in Crown Reach and look for Village of Levoča • Dusk to begin Hollow."
  },
  {
    "questId": "bk_b12_remballo_rogues",
    "title": "Rogues in Remballo",
    "biome": "emerald_heartland",
    "recommendedLevel": 1,
    "nodeId": "poi_crown_reach_04",
    "districtName": "Crown Reach · Grand Crown Plaza",
    "startZone": "Remballo • Dead Fiddler Square",
    "spotLabel": "Remballo • Dead Fiddler Square (Rogues in Remballo)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Grand Crown Plaza in Crown Reach and look for Remballo • Dead Fiddler Square to begin Rogues in Remballo."
  },
  {
    "questId": "bk_b7_eog_1_undercity",
    "title": "Empire of the Ghouls I: Dread Chambers of the Undercity",
    "biome": "highland_moors",
    "recommendedLevel": 2,
    "nodeId": "poi_greyhaven_port_02",
    "districtName": "Greyhaven Port · Sailmakers Row",
    "startZone": "Zobeck • Kobold Ghetto",
    "spotLabel": "Zobeck • Kobold Ghetto (Empire of the Ghouls I: Dread Chambers of the Undercity)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Greyhaven Port · Sailmakers Row in Greyhaven Port and look for Zobeck • Kobold Ghetto to begin Empire of the Ghouls I: Dread Chambers of the Undercity."
  },
  {
    "questId": "bk_b12_zob_everyone_lies",
    "title": "Everyone Lies",
    "biome": "emerald_heartland",
    "recommendedLevel": 2,
    "nodeId": "poi_crown_reach_02",
    "districtName": "Crown Reach · Riverfront Docks",
    "startZone": "Free City • Rain-Slicked Dockside",
    "spotLabel": "Free City • Rain-Slicked Dockside (Everyone Lies)",
    "icon": "⚓",
    "x": 9,
    "y": 6,
    "clue": "Travel to Crown Reach · Riverfront Docks in Crown Reach and look for Free City • Rain-Slicked Dockside to begin Everyone Lies."
  },
  {
    "questId": "bk_b19_bagiennik_game",
    "title": "The Bagiennik Game",
    "biome": "shadowfen",
    "recommendedLevel": 2,
    "nodeId": "poi_bogsend",
    "districtName": "Bogsend",
    "startZone": "Tuwold Village Green",
    "spotLabel": "Tuwold Village Green (The Bagiennik Game)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Bogsend and look for Tuwold Village Green to begin The Bagiennik Game."
  },
  {
    "questId": "bk_b24_death_of_a_mage",
    "title": "Death of a Mage",
    "biome": "ironreach",
    "recommendedLevel": 3,
    "nodeId": "poi_ironhammer_citadel_02",
    "districtName": "Ironhammer Citadel · Magma Forge Terraces",
    "startZone": "Broomskill Alley",
    "spotLabel": "Broomskill Alley (Death of a Mage)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Ironhammer Citadel · Magma Forge Terraces in Ironhammer Citadel and look for Broomskill Alley to begin Death of a Mage."
  },
  {
    "questId": "bk_b17_tob3_four_part",
    "title": "Four-Part Harmony",
    "biome": "ironreach",
    "recommendedLevel": 3,
    "nodeId": "poi_ironhammer_citadel_02",
    "districtName": "Ironhammer Citadel · Magma Forge Terraces",
    "startZone": "Old Bardic College • Echoing Foyer",
    "spotLabel": "Old Bardic College • Echoing Foyer (Four-Part Harmony)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Ironhammer Citadel · Magma Forge Terraces in Ironhammer Citadel and look for Old Bardic College • Echoing Foyer to begin Four-Part Harmony."
  },
  {
    "questId": "bk_b6_grimalkin_1",
    "title": "Grimalkin I: The Beautiful Gnoll",
    "biome": "emerald_heartland",
    "recommendedLevel": 3,
    "nodeId": "poi_crown_reach_03",
    "districtName": "Crown Reach · Guild Artisan Quarter",
    "startZone": "Per-Bastet • Karima's Salon",
    "spotLabel": "Per-Bastet • Karima's Salon (Grimalkin I: The Beautiful Gnoll)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Guild Artisan Quarter in Crown Reach and look for Per-Bastet • Karima's Salon to begin Grimalkin I: The Beautiful Gnoll."
  },
  {
    "questId": "bk_b7_three_little_pigs",
    "title": "Three Little Pigs",
    "biome": "emerald_heartland",
    "recommendedLevel": 3,
    "nodeId": "poi_crown_reach",
    "districtName": "Crown Reach · South Gate Market",
    "startZone": "Per-Bastet • Grand Souk",
    "spotLabel": "Per-Bastet • Grand Souk (Three Little Pigs)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · South Gate Market in Crown Reach and look for Per-Bastet • Grand Souk to begin Three Little Pigs."
  },
  {
    "questId": "bk_b22_pigs_1",
    "title": "Three Little Pigs I: Nulah's Tale",
    "biome": "emerald_heartland",
    "recommendedLevel": 3,
    "nodeId": "poi_crown_reach",
    "districtName": "Crown Reach · South Gate Market",
    "startZone": "Per-Bastet Bazaar",
    "spotLabel": "Per-Bastet Bazaar (Three Little Pigs I: Nulah's Tale)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · South Gate Market in Crown Reach and look for Per-Bastet Bazaar to begin Three Little Pigs I: Nulah's Tale."
  },
  {
    "questId": "bk_b23_drinking_problem",
    "title": "A Drinking Problem",
    "biome": "emerald_heartland",
    "recommendedLevel": 4,
    "nodeId": "poi_briarwatch",
    "districtName": "Briarwatch",
    "startZone": "The Broken Handle Tavern",
    "spotLabel": "The Broken Handle Tavern (A Drinking Problem)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Briarwatch and look for The Broken Handle Tavern to begin A Drinking Problem."
  },
  {
    "questId": "bk_b5_rat_among_us_1",
    "title": "A Rat Among Us I: Wharf of Chittr'k'k",
    "biome": "emerald_heartland",
    "recommendedLevel": 4,
    "nodeId": "poi_crown_reach_02",
    "districtName": "Crown Reach · Riverfront Docks",
    "startZone": "Squalid Wharf",
    "spotLabel": "Squalid Wharf (A Rat Among Us I: Wharf of Chittr'k'k)",
    "icon": "⚓",
    "x": 9,
    "y": 6,
    "clue": "Travel to Crown Reach · Riverfront Docks in Crown Reach and look for Squalid Wharf to begin A Rat Among Us I: Wharf of Chittr'k'k."
  },
  {
    "questId": "bk_b23_lost_and_found",
    "title": "Lost and Found",
    "biome": "ironreach",
    "recommendedLevel": 4,
    "nodeId": "poi_ironhammer_citadel_03",
    "districtName": "Ironhammer Citadel · Deepvault Bazaar",
    "startZone": "Walker Market",
    "spotLabel": "Walker Market (Lost and Found)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Ironhammer Citadel · Deepvault Bazaar in Ironhammer Citadel and look for Walker Market to begin Lost and Found."
  },
  {
    "questId": "bk_b12_zob_rust",
    "title": "Rust",
    "biome": "ironreach",
    "recommendedLevel": 4,
    "nodeId": "poi_ironhammer_citadel_03",
    "districtName": "Ironhammer Citadel · Deepvault Bazaar",
    "startZone": "Lower City • The Tarnish",
    "spotLabel": "Lower City • The Tarnish (Rust)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Ironhammer Citadel · Deepvault Bazaar in Ironhammer Citadel and look for Lower City • The Tarnish to begin Rust."
  },
  {
    "questId": "bk_b8_prep_4_five_corners",
    "title": "The Room with Five Corners",
    "biome": "emerald_heartland",
    "recommendedLevel": 4,
    "nodeId": "poi_crown_reach_04",
    "districtName": "Crown Reach · Grand Crown Plaza",
    "startZone": "Back-Alley Hideout",
    "spotLabel": "Back-Alley Hideout (The Room with Five Corners)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Grand Crown Plaza in Crown Reach and look for Back-Alley Hideout to begin The Room with Five Corners."
  },
  {
    "questId": "bk_b13_big_briar",
    "title": "Big Briar's Blessings",
    "biome": "sylvan_canopy",
    "recommendedLevel": 5,
    "nodeId": "poi_sylvanor",
    "districtName": "Sylvanor · Bough-Arch Gate",
    "startZone": "Village of Leer • Muddy Square",
    "spotLabel": "Village of Leer • Muddy Square (Big Briar's Blessings)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Sylvanor · Bough-Arch Gate in Sylvanor and look for Village of Leer • Muddy Square to begin Big Briar's Blessings."
  },
  {
    "questId": "bk_b2_sister_alkava",
    "title": "Blood Vaults of Sister Alkava",
    "biome": "highland_moors",
    "recommendedLevel": 5,
    "nodeId": "poi_greyhaven_port_04",
    "districtName": "Greyhaven Port · East Gate Plaza",
    "startZone": "Village of Karvolia",
    "spotLabel": "Village of Karvolia (Blood Vaults of Sister Alkava)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Greyhaven Port · East Gate Plaza in Greyhaven Port and look for Village of Karvolia to begin Blood Vaults of Sister Alkava."
  },
  {
    "questId": "bk_b12_sanctuary_belches",
    "title": "Sanctuary of Belches",
    "biome": "frostbound_marches",
    "recommendedLevel": 5,
    "nodeId": "poi_icewind_vale",
    "districtName": "Icewind Vale",
    "startZone": "Village of Olsha • The Icicle Inn",
    "spotLabel": "Village of Olsha • The Icicle Inn (Sanctuary of Belches)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Icewind Vale and look for Village of Olsha • The Icicle Inn to begin Sanctuary of Belches."
  },
  {
    "questId": "bk_b21_smugglers_run",
    "title": "Smuggler's Run",
    "biome": "shadowfen",
    "recommendedLevel": 5,
    "nodeId": "poi_blackwater",
    "districtName": "Blackwater",
    "startZone": "Trombei Back Alley",
    "spotLabel": "Trombei Back Alley (Smuggler's Run)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Blackwater and look for Trombei Back Alley to begin Smuggler's Run."
  },
  {
    "questId": "bk_b12_zob_fish_rose",
    "title": "The Fish and the Rose",
    "biome": "emerald_heartland",
    "recommendedLevel": 5,
    "nodeId": "poi_crown_reach_02",
    "districtName": "Crown Reach · Riverfront Docks",
    "startZone": "Kobold Ghetto • Scaler's Alley",
    "spotLabel": "Kobold Ghetto • Scaler's Alley (The Fish and the Rose)",
    "icon": "⚓",
    "x": 9,
    "y": 6,
    "clue": "Travel to Crown Reach · Riverfront Docks in Crown Reach and look for Kobold Ghetto • Scaler's Alley to begin The Fish and the Rose."
  },
  {
    "questId": "bk_b23_garden_shade_shadows",
    "title": "The Garden of Shade and Shadows",
    "biome": "highland_moors",
    "recommendedLevel": 5,
    "nodeId": "poi_greyhaven_port_04",
    "districtName": "Greyhaven Port · East Gate Plaza",
    "startZone": "Ogrodu Village Square",
    "spotLabel": "Ogrodu Village Square (The Garden of Shade and Shadows)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Greyhaven Port · East Gate Plaza in Greyhaven Port and look for Ogrodu Village Square to begin The Garden of Shade and Shadows."
  },
  {
    "questId": "bk_b8_ms_3_mhalmet",
    "title": "The Mhalmet Heist",
    "biome": "ironreach",
    "recommendedLevel": 5,
    "nodeId": "poi_ironhammer_citadel",
    "districtName": "Ironhammer Citadel · Great Anvil Gate",
    "startZone": "Mhalmet • High-Stakes Casino",
    "spotLabel": "Mhalmet • High-Stakes Casino (The Mhalmet Heist)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Ironhammer Citadel · Great Anvil Gate in Ironhammer Citadel and look for Mhalmet • High-Stakes Casino to begin The Mhalmet Heist."
  },
  {
    "questId": "bk_b16_marg_spider_crone",
    "title": "Gall of the Spider Crone",
    "biome": "emerald_heartland",
    "recommendedLevel": 6,
    "nodeId": "poi_briarwatch",
    "districtName": "Briarwatch",
    "startZone": "Witch's Teat Inn • Thunderstorm",
    "spotLabel": "Witch's Teat Inn • Thunderstorm (Gall of the Spider Crone)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Briarwatch and look for Witch's Teat Inn • Thunderstorm to begin Gall of the Spider Crone."
  },
  {
    "questId": "bk_b10_p2_5_hell_glittering",
    "title": "Hell Comes a' Glittering",
    "biome": "ashlands",
    "recommendedLevel": 6,
    "nodeId": "poi_emberton",
    "districtName": "Emberton",
    "startZone": "Mayor's Hall • Rainy Night",
    "spotLabel": "Mayor's Hall • Rainy Night (Hell Comes a' Glittering)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Emberton and look for Mayor's Hall • Rainy Night to begin Hell Comes a' Glittering."
  },
  {
    "questId": "bk_b20_ill_met_moonlight",
    "title": "Ill-Met By Moonlight",
    "biome": "sylvan_canopy",
    "recommendedLevel": 6,
    "nodeId": "poi_sylvanor",
    "districtName": "Sylvanor · Bough-Arch Gate",
    "startZone": "Moonlit Town Square",
    "spotLabel": "Moonlit Town Square (Ill-Met By Moonlight)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Sylvanor · Bough-Arch Gate in Sylvanor and look for Moonlit Town Square to begin Ill-Met By Moonlight."
  },
  {
    "questId": "bk_b8_ms_4_tomorrows",
    "title": "Raiders of the Chamber of Tomorrows",
    "biome": "sylvan_canopy",
    "recommendedLevel": 6,
    "nodeId": "poi_sylvanor",
    "districtName": "Sylvanor · Bough-Arch Gate",
    "startZone": "Reywald • Aldous-Donner Warehouse",
    "spotLabel": "Reywald • Aldous-Donner Warehouse (Raiders of the Chamber of Tomorrows)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Sylvanor · Bough-Arch Gate in Sylvanor and look for Reywald • Aldous-Donner Warehouse to begin Raiders of the Chamber of Tomorrows."
  },
  {
    "questId": "bk_b23_twelve_goats",
    "title": "Terror at the Twelve Goats Tavern",
    "biome": "ashlands",
    "recommendedLevel": 6,
    "nodeId": "poi_emberton",
    "districtName": "Emberton",
    "startZone": "Twelve Goats Tavern",
    "spotLabel": "Twelve Goats Tavern (Terror at the Twelve Goats Tavern)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Emberton and look for Twelve Goats Tavern to begin Terror at the Twelve Goats Tavern."
  },
  {
    "questId": "bk_bol_09_alchemists_guild",
    "title": "The Alchemists' Guildhall",
    "biome": "emerald_heartland",
    "recommendedLevel": 6,
    "nodeId": "poi_crown_reach_03",
    "districtName": "Crown Reach · Guild Artisan Quarter",
    "startZone": "Guildhall Guardhouse",
    "spotLabel": "Guildhall Guardhouse (The Alchemists' Guildhall)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Guild Artisan Quarter in Crown Reach and look for Guildhall Guardhouse to begin The Alchemists' Guildhall."
  },
  {
    "questId": "bk_b13_silent_rites",
    "title": "The Sodality of Silent Rites",
    "biome": "frostbound_marches",
    "recommendedLevel": 6,
    "nodeId": "poi_northport_02",
    "districtName": "Northport · Fur-Traders Square",
    "startZone": "Corremel • Whispering Quarter",
    "spotLabel": "Corremel • Whispering Quarter (The Sodality of Silent Rites)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Northport · Fur-Traders Square in Northport and look for Corremel • Whispering Quarter to begin The Sodality of Silent Rites."
  },
  {
    "questId": "bk_b13_shades_shadows",
    "title": "Among the Shades and Shadows",
    "biome": "emerald_heartland",
    "recommendedLevel": 7,
    "nodeId": "poi_briarwatch",
    "districtName": "Briarwatch",
    "startZone": "Corremel • The Horn Gate Inn",
    "spotLabel": "Corremel • The Horn Gate Inn (Among the Shades and Shadows)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Briarwatch and look for Corremel • The Horn Gate Inn to begin Among the Shades and Shadows."
  },
  {
    "questId": "bk_b5_shadow_fey_1",
    "title": "Courts of the Shadow Fey I: A Chill in the Air",
    "biome": "frostbound_marches",
    "recommendedLevel": 7,
    "nodeId": "poi_northport_02",
    "districtName": "Northport · Fur-Traders Square",
    "startZone": "Free City of Zobeck",
    "spotLabel": "Free City of Zobeck (Courts of the Shadow Fey I: A Chill in the Air)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Northport · Fur-Traders Square in Northport and look for Free City of Zobeck to begin Courts of the Shadow Fey I: A Chill in the Air."
  },
  {
    "questId": "bk_b11_p2_7_odeum",
    "title": "Dark Night at the Odeum",
    "biome": "sylvan_canopy",
    "recommendedLevel": 7,
    "nodeId": "poi_sylvanor_03",
    "districtName": "Sylvanor · Elder Tree Sanctuary",
    "startZone": "Twilight Odeum",
    "spotLabel": "Twilight Odeum (Dark Night at the Odeum)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Sylvanor · Elder Tree Sanctuary in Sylvanor and look for Twilight Odeum to begin Dark Night at the Odeum."
  },
  {
    "questId": "bk_b23_song_undying",
    "title": "Song Undying",
    "biome": "highland_moors",
    "recommendedLevel": 7,
    "nodeId": "poi_greyhaven_port_02",
    "districtName": "Greyhaven Port · Sailmakers Row",
    "startZone": "Lower Zobeck Alleys",
    "spotLabel": "Lower Zobeck Alleys (Song Undying)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Greyhaven Port · Sailmakers Row in Greyhaven Port and look for Lower Zobeck Alleys to begin Song Undying."
  },
  {
    "questId": "bk_b12_zob_first_lab",
    "title": "The First Lab",
    "biome": "emerald_heartland",
    "recommendedLevel": 7,
    "nodeId": "poi_crown_reach_03",
    "districtName": "Crown Reach · Guild Artisan Quarter",
    "startZone": "Gear District • Sealed Cartways Gate",
    "spotLabel": "Gear District • Sealed Cartways Gate (The First Lab)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Guild Artisan Quarter in Crown Reach and look for Gear District • Sealed Cartways Gate to begin The First Lab."
  },
  {
    "questId": "bk_b13_house_reciprocities",
    "title": "The House of Reciprocities",
    "biome": "sylvan_canopy",
    "recommendedLevel": 7,
    "nodeId": "poi_sylvanor_02",
    "districtName": "Sylvanor · Moonbow Market",
    "startZone": "Crossroads Market • Urshaka's Tent",
    "spotLabel": "Crossroads Market • Urshaka's Tent (The House of Reciprocities)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Sylvanor · Moonbow Market in Sylvanor and look for Crossroads Market • Urshaka's Tent to begin The House of Reciprocities."
  },
  {
    "questId": "bk_b8_ms_6_fallen_star",
    "title": "Blood of a Fallen Star",
    "biome": "ironreach",
    "recommendedLevel": 8,
    "nodeId": "poi_ironhammer_citadel_03",
    "districtName": "Ironhammer Citadel · Deepvault Bazaar",
    "startZone": "Village of Beryksheim",
    "spotLabel": "Village of Beryksheim (Blood of a Fallen Star)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Ironhammer Citadel · Deepvault Bazaar in Ironhammer Citadel and look for Village of Beryksheim to begin Blood of a Fallen Star."
  },
  {
    "questId": "bk_bol_13_reeds_whispers",
    "title": "House of Reeds and Whispers",
    "biome": "shadowfen",
    "recommendedLevel": 8,
    "nodeId": "poi_bogsend",
    "districtName": "Bogsend",
    "startZone": "Hamlet of Farris",
    "spotLabel": "Hamlet of Farris (House of Reeds and Whispers)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Bogsend and look for Hamlet of Farris to begin House of Reeds and Whispers."
  },
  {
    "questId": "bk_b19_red_lenny",
    "title": "Red Lenny's Famous Meat Pies",
    "biome": "ashlands",
    "recommendedLevel": 8,
    "nodeId": "poi_emberton",
    "districtName": "Emberton",
    "startZone": "Tavern Mudroom",
    "spotLabel": "Tavern Mudroom (Red Lenny's Famous Meat Pies)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Emberton and look for Tavern Mudroom to begin Red Lenny's Famous Meat Pies."
  },
  {
    "questId": "bk_b10_tob2_9_worm_god",
    "title": "House of the Worm God",
    "biome": "highland_moors",
    "recommendedLevel": 9,
    "nodeId": "poi_greyhaven_port_02",
    "districtName": "Greyhaven Port · Sailmakers Row",
    "startZone": "Slum Manor Parlor",
    "spotLabel": "Slum Manor Parlor (House of the Worm God)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Greyhaven Port · Sailmakers Row in Greyhaven Port and look for Slum Manor Parlor to begin House of the Worm God."
  },
  {
    "questId": "bk_b12_zob_rebuilding_man",
    "title": "Rebuilding a Good Man",
    "biome": "emerald_heartland",
    "recommendedLevel": 9,
    "nodeId": "poi_crown_reach_04",
    "districtName": "Crown Reach · Grand Crown Plaza",
    "startZone": "Lower City • The Black Lotus",
    "spotLabel": "Lower City • The Black Lotus (Rebuilding a Good Man)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Grand Crown Plaza in Crown Reach and look for Lower City • The Black Lotus to begin Rebuilding a Good Man."
  },
  {
    "questId": "bk_b12_zob_ripper",
    "title": "Ripper",
    "biome": "ashlands",
    "recommendedLevel": 10,
    "nodeId": "poi_emberton",
    "districtName": "Emberton",
    "startZone": "Citadel District • Crime Scene",
    "spotLabel": "Citadel District • Crime Scene (Ripper)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Emberton and look for Citadel District • Crime Scene to begin Ripper."
  },
  {
    "questId": "bk_bol_21_the_cistern",
    "title": "The Cistern",
    "biome": "ironreach",
    "recommendedLevel": 10,
    "nodeId": "poi_ironhammer_citadel",
    "districtName": "Ironhammer Citadel · Great Anvil Gate",
    "startZone": "Unused City Cistern",
    "spotLabel": "Unused City Cistern (The Cistern)",
    "icon": "📜",
    "x": 8,
    "y": 5,
    "clue": "Travel to Ironhammer Citadel · Great Anvil Gate in Ironhammer Citadel and look for Unused City Cistern to begin The Cistern."
  },
  {
    "questId": "bk_b18_tob3_twisted_sanctuary",
    "title": "The Twisted Sanctuary",
    "biome": "emerald_heartland",
    "recommendedLevel": 10,
    "nodeId": "poi_crown_reach_04",
    "districtName": "Crown Reach · Grand Crown Plaza",
    "startZone": "Upscale Quarter • The Veiled Mannequin",
    "spotLabel": "Upscale Quarter • The Veiled Mannequin (The Twisted Sanctuary)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Grand Crown Plaza in Crown Reach and look for Upscale Quarter • The Veiled Mannequin to begin The Twisted Sanctuary."
  },
  {
    "questId": "bk_b9_prep_10_revelers_feet",
    "title": "Under Revelers' Feet",
    "biome": "emerald_heartland",
    "recommendedLevel": 12,
    "nodeId": "poi_crown_reach_04",
    "districtName": "Crown Reach · Grand Crown Plaza",
    "startZone": "Palace Sub-Cellar",
    "spotLabel": "Palace Sub-Cellar (Under Revelers' Feet)",
    "icon": "⚖️",
    "x": 8,
    "y": 5,
    "clue": "Travel to Crown Reach · Grand Crown Plaza in Crown Reach and look for Palace Sub-Cellar to begin Under Revelers' Feet."
  }
];

  const ENTRANCES_BY_QUEST = {};
  const ENTRANCES_BY_NODE = {};
  const CITY_BY_QUEST = {};
  const CITY_BY_NODE = {};

  const OPP = { north: "south", south: "north", east: "west", west: "east" };
  function hashStr(s) {
    let h = 2166136261 >>> 0;
    const str = String(s || "");
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function pickSpurImg(biome, axis, seed, cfg) {
    const ext = cfg.trailExt || "jpg";
    const pool = (axis === "ew") ? (cfg.ewPool || [1, 2, 3, 4, 5]) : (cfg.nsPool || [1, 2, 3, 4, 5]);
    const v = pool[seed % pool.length];
    return `images/interiors/nortaria/trails/${biome}_straight_${axis}_v${v}.${ext}`;
  }

  function linkEdge(aId, dirA, bId, dirB, destLocForA, labelForA, destLocForB, labelForB, spurLabel) {
    const a = nodes[aId];
    const b = nodes[bId];
    const exA = {
      targetId: bId,
      destLocId: destLocForA,
      destLabel: labelForA
    };
    if (dirB !== OPP[dirA]) exA.toDir = dirB;
    if (spurLabel) {
      exA.undiscoveredLabel = spurLabel;
      exA.isQuestEntranceSpur = true;
    }
    const exB = {
      targetId: aId,
      destLocId: destLocForB,
      destLabel: labelForB
    };
    if (dirA !== OPP[dirB]) exB.toDir = dirA;
    a.exits[dirA] = exA;
    b.exits[dirB] = exB;
  }

  const isPureTrail = (n, biome, axisA, axisB) => {
    if (!n || n.biome !== biome || n.nodeType !== "trail" || n.approach || n.isSettlement || n.isQuestEntrance || n.isQuestSpurTrail) return false;
    const ks = Object.keys(n.exits || {});
    return ks.length === 2 && ks.includes(axisA) && ks.includes(axisB);
  };

  function placeBiomeEntrances(entries, cfg) {
    const biome = cfg.biome;
    const ewSlots = [];
    const nsPairSlots = [];
    const visitedEw = new Set();
    const visitedNs = new Set();

    for (const node of Object.values(nodes).sort((a, b) => a.id.localeCompare(b.id))) {
      if (isPureTrail(node, biome, "west", "east") && !visitedEw.has(node.id)) {
        let start = node;
        while (true) {
          const w = nodes[start.exits.west?.targetId];
          if (!isPureTrail(w, biome, "west", "east") || visitedEw.has(w.id)) break;
          start = w;
        }
        const run = [];
        let cur = start;
        while (cur && isPureTrail(cur, biome, "west", "east") && !visitedEw.has(cur.id)) {
          visitedEw.add(cur.id);
          run.push(cur);
          cur = nodes[cur.exits.east?.targetId];
        }
        const stride = cfg.slotStride || 2;
        for (let i = (stride === 1 ? 0 : 1); i < run.length; i += stride) {
          const dir = (cfg.ewSingleDirMode === "north" || cfg.ewSingleDirMode === "south")
            ? cfg.ewSingleDirMode
            : (((i >> 1) % 2 === 0) ? "north" : "south");
          ewSlots.push({ type: "single", node: run[i], dirs: [dir], used: false });
        }
      }
      if (!cfg.ewOnly && isPureTrail(node, biome, "north", "south") && !visitedNs.has(node.id)) {
        let start = node;
        while (true) {
          const no = nodes[start.exits.north?.targetId];
          if (!isPureTrail(no, biome, "north", "south") || visitedNs.has(no.id)) break;
          start = no;
        }
        const run = [];
        let cur = start;
        while (cur && isPureTrail(cur, biome, "north", "south") && !visitedNs.has(cur.id)) {
          visitedNs.add(cur.id);
          run.push(cur);
          cur = nodes[cur.exits.south?.targetId];
        }
        const stride = cfg.slotStride || 2;
        for (let i = (stride === 1 ? 0 : 1); i < run.length; i += stride) {
          if (cfg.nsSlotMode === "single_alternate") {
            const dir = ((i >> 1) % 2 === 0) ? "west" : "east";
            nsPairSlots.push({ type: "single", node: run[i], dirs: [dir], used: false });
          } else if (cfg.nsSlotMode === "single_east" || cfg.nsSlotMode === "single_west") {
            nsPairSlots.push({ type: "single", node: run[i], dirs: [cfg.nsSlotMode === "single_east" ? "east" : "west"], used: false });
          } else {
            nsPairSlots.push({ type: "pair", node: run[i], dirs: ["west", "east"], used: false });
          }
        }
      }
    }

    const slotPool = [...ewSlots, ...nsPairSlots];
    const distSq = (aPos, bPos) => {
      const dx = (aPos?.xPct ?? 50) - (bPos?.xPct ?? 50);
      const dy = (aPos?.yPct ?? 50) - (bPos?.yPct ?? 50);
      return dx * dx + dy * dy;
    };
    const remaining = entries.slice();
    const placements = [];

    while (remaining.length > 0) {
      const ent = remaining.shift();
      let bestSlot = null;
      let bestD = Infinity;
      const singlesLeft = slotPool.filter((s) => !s.used && s.type === "single").length;
      for (const slot of slotPool) {
        if (slot.used) continue;
        if (slot.type === "pair" && remaining.length === 0) continue;
        // Avoid spending the last single slot if it would leave an odd remainder with only pair slots left
        if (slot.type === "single" && singlesLeft === 1 && (remaining.length % 2 === 1)) continue;
        const d = distSq(ent.mapPos, slot.node.mapPos);
        if (d < bestD) {
          bestD = d;
          bestSlot = slot;
        }
      }
      if (!bestSlot) bestSlot = slotPool.find((s) => !s.used);
      if (!bestSlot) break;
      bestSlot.used = true;

      if (bestSlot.type === "single") {
        placements.push({ ent, junction: bestSlot.node, dir: bestSlot.dirs[0] });
      } else if (remaining.length > 0) {
        let partnerIdx = 0;
        let partnerD = Infinity;
        for (let i = 0; i < remaining.length; i++) {
          const d = distSq(remaining[i].mapPos, bestSlot.node.mapPos);
          if (d < partnerD) {
            partnerD = d;
            partnerIdx = i;
          }
        }
        const [partner] = remaining.splice(partnerIdx, 1);
        if ((ent.mapPos?.xPct ?? 50) <= (partner.mapPos?.xPct ?? 50)) {
          placements.push({ ent, junction: bestSlot.node, dir: "west" });
          placements.push({ ent: partner, junction: bestSlot.node, dir: "east" });
        } else {
          placements.push({ ent: partner, junction: bestSlot.node, dir: "west" });
          placements.push({ ent, junction: bestSlot.node, dir: "east" });
        }
      } else {
        placements.push({ ent, junction: bestSlot.node, dir: bestSlot.dirs[0] });
      }
    }

    placements.forEach(({ ent, junction, dir }) => {
      ENTRANCES_BY_QUEST[ent.questId] = ent;
      ENTRANCES_BY_NODE[ent.nodeId] = ent;

      if (!junction || !junction.exits || junction.exits[dir]) {
        console.warn("[QuestEntrances] Slot unavailable:", junction?.id, dir);
        return;
      }

      const h = hashStr(ent.questId);
      const bucket = h % 20;
      const spurLen = bucket < 3 ? 0 : (bucket < 9 ? 1 : (bucket < 16 ? 2 : 3));
      const bendAt = (cfg.allowBend !== false && spurLen >= 2 && ((h >> 4) % 2 === 1)) ? Math.floor(spurLen / 2) : -1;

      ent.parentNodeId = junction.id;
      ent.parentNodeName = junction.name;
      ent.dirFromParent = dir;
      ent.spurDepth = spurLen + 1;
      const dirWord = dir.charAt(0).toUpperCase() + dir.slice(1);
      const depthPhrase = spurLen === 0 ? "just off the road" : `${spurLen + 1} side-trail maps deep`;
      ent.clue = `Head along the ${junction.name} road and branch ${dirWord} (${depthPhrase}) toward ${ent.landmarkName}.`;

      const jx = junction.mapPos?.xPct ?? 50;
      const jy = junction.mapPos?.yPct ?? 50;
      if (cfg.offsetMapPosFromJunction) {
        if (dir === "north") {
          ent.mapPos = { xPct: jx, yPct: +(jy - (1.2 + spurLen * 0.45)).toFixed(2) };
        } else if (dir === "south") {
          ent.mapPos = { xPct: jx, yPct: +(jy + (1.2 + spurLen * 0.45)).toFixed(2) };
        } else if (dir === "west") {
          ent.mapPos = { xPct: +(jx - (1.3 + spurLen * 0.45)).toFixed(2), yPct: jy };
        } else if (dir === "east") {
          ent.mapPos = { xPct: +(jx + (1.3 + spurLen * 0.45)).toFixed(2), yPct: jy };
        }
      }

      let prevId = junction.id;
      let outDir = dir;

      for (let s = 0; s < spurLen; s++) {
        const inDir = OPP[outDir];
        let nextOutDir = outDir;
        if (s === bendAt) {
          const turnPick = (hashStr(ent.questId + "_bend") % 2) === 0;
          nextOutDir = (outDir === "north" || outDir === "south")
            ? (turnPick ? "west" : "east")
            : (turnPick ? "north" : "south");
        }
        const spurId = `spur_${ent.questId}_${s + 1}`;
        const axis = (outDir === "east" || outDir === "west") ? "ew" : "ns";
        const spurImg = pickSpurImg(biome, axis, h + s * 3, cfg);
        const isBend = inDir !== OPP[nextOutDir];
        let spurMapPos;
        if (cfg.offsetMapPosFromJunction) {
          const t = (s + 1) / (spurLen + 1);
          spurMapPos = {
            xPct: +(jx + ((ent.mapPos?.xPct ?? jx) - jx) * t).toFixed(2),
            yPct: +(jy + ((ent.mapPos?.yPct ?? jy) - jy) * t).toFixed(2)
          };
        } else {
          spurMapPos = { ...(junction.mapPos || { xPct: 50, yPct: 50 }) };
        }
        const spurDesc = cfg.spurDescFn
          ? cfg.spurDescFn(ent, isBend)
          : `A secluded footpath winding ${isBend ? "around a wooded bend " : ""}toward ${ent.landmarkName}.`;
        nodes[spurId] = {
          id: spurId,
          nodeType: "trail",
          isQuestSpurTrail: true,
          hiddenUntilDiscovered: true,
          parentLocId: null,
          biome,
          legacyEncounterBiome: cfg.legacyEncounterBiome,
          icon: cfg.spurIcon,
          name: `${ent.landmarkName} — Side Trail (${s + 1}/${spurLen + 1})`,
          desc: spurDesc,
          mapPos: spurMapPos,
          sceneZones: [],
          exits: {},
          img: spurImg,
          targetImg: spurImg,
          fallbackImg: spurImg,
          hasFinalArt: true
        };
        linkEdge(
          prevId,
          outDir,
          spurId,
          inDir,
          ent.nodeId,
          nodes[spurId].name,
          nodes[prevId].parentLocId || prevId,
          nodes[prevId].name || "Return to Trail",
          s === 0 ? ent.spurLabel : null
        );
        prevId = spurId;
        outDir = nextOutDir;
      }

      nodes[ent.nodeId] = {
        id: ent.nodeId,
        questId: ent.questId,
        name: ent.landmarkName,
        desc: "Threshold of " + ent.title + " (Lv. " + ent.recommendedLevel + "+). Walk up to the dungeon portal if this lead is in your Quest Journal.",
        nodeType: "quest_entrance",
        isQuestEntrance: true,
        hiddenUntilDiscovered: true,
        parentLocId: ent.nodeId,
        biome,
        legacyEncounterBiome: cfg.legacyEncounterBiome,
        fxTheme: ent.fxTheme,
        icon: ent.icon,
        img: ent.imgPath,
        targetImg: ent.imgPath,
        fallbackImg: ent.imgPath,
        hasFinalArt: true,
        mapPos: ent.mapPos,
        sceneZones: [],
        exits: {}
      };

      linkEdge(
        prevId,
        outDir,
        ent.nodeId,
        "south",
        ent.nodeId,
        ent.landmarkName,
        nodes[prevId].parentLocId || prevId,
        nodes[prevId].name || "Return to Road",
        spurLen === 0 ? ent.spurLabel : null
      );

      if (cfg.updateJunctionImg) {
        const jDirs = Object.keys(junction.exits || {});
        const ext = cfg.trailExt || "webp";
        const cvMax = cfg.crossroadsVariants ?? 4;
        let jImg = null;
        if (jDirs.length === 4 && cvMax > 0) {
          const cv = (hashStr(junction.id) % cvMax) + 1;
          jImg = `images/interiors/nortaria/trails/${biome}_crossroads_4way_v${cv}.${ext}`;
        } else if (jDirs.length === 3) {
          const branch = jDirs.find((d) => !jDirs.includes(OPP[d]));
          if (branch && (!cfg.allowedForkDirs || cfg.allowedForkDirs.includes(branch))) {
            jImg = `images/interiors/nortaria/trails/${biome}_fork_${branch[0]}_v1.${ext}`;
          }
        }
        if (jImg) {
          junction.img = jImg;
          junction.targetImg = jImg;
          junction.fallbackImg = jImg;
        }
      }

      locations.push({
        id: ent.nodeId,
        name: ent.landmarkName,
        type: "quest_entrance",
        biome,
        hiddenUntilDiscovered: true,
        mapPos: ent.mapPos
      });

      window.OAKHAVEN.questEntrances = window.OAKHAVEN.questEntrances || {};
      window.OAKHAVEN.questEntrances[ent.questId] = {
        nodeId: ent.nodeId,
        imgPath: ent.imgPath,
        landmarkName: ent.landmarkName
      };
    });
  }

  placeBiomeEntrances(EMERALD_ENTRANCES, {
    biome: "emerald_heartland",
    legacyEncounterBiome: "thornwood",
    spurIcon: "🌿",
    trailExt: "jpg",
    ewPool: [1, 2, 5],
    nsPool: [1, 2, 3, 4, 5],
    ewSingleDirMode: "alternate",
    allowBend: true,
    offsetMapPosFromJunction: false
  });

  placeBiomeEntrances(SHADOWFEN_ENTRANCES, {
    biome: "shadowfen",
    legacyEncounterBiome: "ruins",
    spurIcon: "🪷",
    trailExt: "jpg",
    ewPool: [1, 2, 3, 4, 5],
    nsPool: [1, 2, 3, 4, 5],
    ewSingleDirMode: "north",
    allowBend: false,
    offsetMapPosFromJunction: true,
    spurDescFn: (ent) => `A misty plank boardwalk winding through the bog toward ${ent.landmarkName}.`
  });

  placeBiomeEntrances(HIGHLAND_ENTRANCES, {
    biome: "highland_moors",
    legacyEncounterBiome: "ruins",
    spurIcon: "🪨",
    trailExt: "webp",
    ewPool: [1, 2, 3, 4, 5],
    nsPool: [1, 2, 3, 4, 5],
    ewSingleDirMode: "north",
    nsSlotMode: "single_alternate",
    allowBend: false,
    offsetMapPosFromJunction: true,
    updateJunctionImg: true,
    crossroadsVariants: 4,
    spurDescFn: (ent) => `A windswept gravel cairn trail winding across the heather moors toward ${ent.landmarkName}.`
  });

  placeBiomeEntrances(IRONREACH_ENTRANCES, {
    biome: "ironreach",
    legacyEncounterBiome: "ruins",
    spurIcon: "⛰️",
    trailExt: "webp",
    ewPool: [1, 2, 3, 4, 5],
    nsPool: [1, 2, 3, 4, 5],
    ewSingleDirMode: "south",
    nsSlotMode: "single_east",
    allowBend: false,
    offsetMapPosFromJunction: true,
    updateJunctionImg: true,
    crossroadsVariants: 2,
    spurDescFn: (ent) => `A steep granite switchback and iron-bolted mountain track winding toward ${ent.landmarkName}.`
  });

  placeBiomeEntrances(SYLVAN_ENTRANCES, {
    biome: "sylvan_canopy",
    legacyEncounterBiome: "thornwood",
    spurIcon: "🍃",
    trailExt: "webp",
    ewPool: [1, 2, 3, 4, 5],
    nsPool: [1, 2, 3, 4, 5],
    ewSingleDirMode: "alternate",
    nsSlotMode: "pair",
    allowBend: false,
    offsetMapPosFromJunction: true,
    updateJunctionImg: true,
    crossroadsVariants: 1,
    spurDescFn: (ent) => `A moss-cushioned sylvan footpath weaving beneath luminescent boughs toward ${ent.landmarkName}.`
  });

  placeBiomeEntrances(MYSTIC_ENTRANCES, {
    biome: "mystic_reach",
    legacyEncounterBiome: "ruins",
    spurIcon: "✨",
    trailExt: "webp",
    ewPool: [1, 2, 3, 4, 5],
    nsPool: [1, 2, 3, 4, 5],
    ewSingleDirMode: "south",
    nsSlotMode: "single_west",
    slotStride: 1,
    allowBend: false,
    offsetMapPosFromJunction: true,
    updateJunctionImg: true,
    allowedForkDirs: ["south", "west"],
    crossroadsVariants: 0,
    spurDescFn: (ent) => `A ley-lit crystal footpath winding across Mystic Reach toward ${ent.landmarkName}.`
  });

  placeBiomeEntrances(FROSTBOUND_ENTRANCES, {
    biome: "frostbound_marches",
    legacyEncounterBiome: "ruins",
    spurIcon: "❄️",
    trailExt: "webp",
    ewPool: [1, 2, 3, 4, 5],
    nsPool: [1, 2, 3, 4, 5],
    ewSingleDirMode: "north",
    nsSlotMode: "pair",
    allowBend: false,
    offsetMapPosFromJunction: true,
    updateJunctionImg: true,
    allowedForkDirs: ["north"],
    crossroadsVariants: 1,
    spurDescFn: (ent) => `A wind-packed snow track edged with frozen cairns leading toward ${ent.landmarkName}.`
  });

  placeBiomeEntrances(ASHLANDS_ENTRANCES, {
    biome: "ashlands",
    legacyEncounterBiome: "ruins",
    spurIcon: "🌋",
    trailExt: "webp",
    ewPool: [1, 2, 3, 4, 5],
    nsPool: [1, 2, 3, 4, 5],
    ewSingleDirMode: "south",
    ewOnly: true,
    slotStride: 1,
    allowBend: false,
    offsetMapPosFromJunction: true,
    updateJunctionImg: true,
    allowedForkDirs: ["south"],
    crossroadsVariants: 0,
    spurDescFn: (ent) => `A basalt switchback dusted with warm cinder ash winding toward ${ent.landmarkName}.`
  });

  CITY_QUEST_STARTS.forEach((cs) => {
    CITY_BY_QUEST[cs.questId] = cs;
    if (!CITY_BY_NODE[cs.nodeId]) CITY_BY_NODE[cs.nodeId] = [];
    CITY_BY_NODE[cs.nodeId].push(cs);
  });

  const BIOME_DISPLAY = {
    emerald_heartland: "Emerald Heartland",
    shadowfen: "Shadowfen Marshes",
    highland_moors: "Highland Moors",
    ironreach: "Ironreach Peaks",
    sylvan_canopy: "Sylvan Canopy",
    mystic_reach: "Mystic Reach",
    frostbound_marches: "Frostbound Marches",
    ashlands: "The Ashlands"
  };

  const FORK_TELLS_BY_BIOME = {
    emerald_heartland: [
      "moss-draped stone milestone",
      "weathered wooden waypost bound in ivy",
      "split oak standing over stacked fieldstones",
      "old lichen-ringed boundary marker",
      "broken wheel-rut lined with wild thyme"
    ],
    shadowfen: [
      "half-sunken plank sign draped in Spanish moss",
      "tilted cypress post hung with a rusted lantern",
      "cluster of pale reed-cairns above the mud",
      "gnarled mangrove arch marking drier footing",
      "peat-stained stone etched with faded tally marks"
    ],
    highland_moors: [
      "wind-scoured standing stone crowned with heather",
      "dry-stone cairn leaning away from the sea gale",
      "slate shepherd's marker ringed in pale lichen",
      "weathered turf-cut wall with a narrow stile",
      "salt-bleached wooden post overlooking the ridge"
    ],
    ironreach: [
      "chiseled dwarven distance-pillar streaked with rust",
      "iron-banded quarry marker wedged in scree",
      "stacked shale cairn beside an old cart-track",
      "soot-darkened survey stake hammered into bedrock",
      "cracked ore-wain stone set beside the cliff"
    ],
    sylvan_canopy: [
      "silver-barked arch woven from living boughs",
      "lantern-moss ring circling a mossy root-bridge",
      "carved wooden owl-totem tucked beneath ferns",
      "twin white birches tied with faded green ribbon",
      "hollow log marker dusted with glowing pollen"
    ],
    mystic_reach: [
      "humming quartz marker shedding pale sparks",
      "cracked marble obelisk etched with faint glyphs",
      "ring of floating mica chips above a stepping-stone",
      "star-metal survey rod warmed by ley-static",
      "violet-veined standing stone facing the horizon"
    ],
    frostbound_marches: [
      "frost-rimed stone cairn lashed with red cord",
      "rime-caked pine post tilted by winter drifts",
      "ice-sealed lantern hook beside a snowbank",
      "weathered antler marker planted in packed snow",
      "pale slate slab swept clear on its leeward side"
    ],
    ashlands: [
      "charred basalt pillar glowing faintly at its seams",
      "cinder-dusted bronze waymarker warped by heat",
      "cairn of glassy obsidian stones beside the trail",
      "scorched iron brazier-stand cold with gray ash",
      "split lava-stone archway leaking thin steam"
    ]
  };

  const SENSORY_CUES_BY_THEME = {
    cave: "a cool subterranean draft and the distant drip of water",
    crypt: "a sudden grave-chill and the scent of old limestone",
    undead: "hushed silence and a faintly cold mist curling across the stones",
    fire: "a drifting warmth of cinder smoke and dry soot",
    lava: "warm sulfur air and faint glowing embers drifting overhead",
    ash: "a dry wind carrying fine gray ash and iron-hot grit",
    arcane: "a faint violet hum that tingles along your fingers",
    crystal: "soft harmonic ringing and pale starlight motes",
    void: "an eerie stillness where stray motes bend toward the dark",
    swamp: "damp peat air and pale marsh-lights bobbing between reeds",
    poison: "a sharp herbal bitterness and low greenish haze",
    bog: "sucking mire-air, frog-song ceasing, and drifting spore-dust",
    water: "cool mist, damp salt air, and the hush of hidden current",
    coast: "sharp brine spray and gulls banking low off the trail",
    sea: "steady tide-wind and bleached driftwood tucked in the brush",
    snow: "crisp wind-driven spindrift and muffled footfalls",
    ice: "biting frost-air and faint crystalline chimes in the gusts",
    frost: "rime gathering on cloak hems and breath frosting thick",
    forest: "hushed birdsong and dappled fireflies near the turnoff",
    fey: "sweet night-blossom scent and drifting golden pollen",
    sylvan: "luminous leaf-drift and a soft whisper through high boughs"
  };

  function cleanSettlementName(raw) {
    return String(raw || "the nearest town").split("·")[0].trim() || "the nearest town";
  }

  function cleanRoadName(raw) {
    let s = String(raw || "the main road").trim();
    s = s.replace(/\s*\([^)]*\)\s*$/g, "").trim();
    s = s.replace(/\s*[—–-]\s*Road$/i, " Road").trim();
    s = s.replace(/\s+Approach$/i, "").trim();
    if (!s || /^trail$/i.test(s)) return "the main road";
    return s;
  }

  function compassBearing(fromPos, toPos) {
    if (!fromPos || !toPos || typeof fromPos.xPct !== "number" || typeof toPos.xPct !== "number") return "onward";
    const dx = toPos.xPct - fromPos.xPct;
    const dy = toPos.yPct - fromPos.yPct;
    if (Math.hypot(dx, dy) < 0.25) return "near";
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (deg >= -22.5 && deg < 22.5) return "east";
    if (deg >= 22.5 && deg < 67.5) return "southeast";
    if (deg >= 67.5 && deg < 112.5) return "south";
    if (deg >= 112.5 && deg < 157.5) return "southwest";
    if (deg >= 157.5 || deg < -157.5) return "west";
    if (deg >= -157.5 && deg < -112.5) return "northwest";
    if (deg >= -112.5 && deg < -67.5) return "north";
    return "northeast";
  }

  function findNearestSettlement(startNodeId) {
    if (!startNodeId || !nodes[startNodeId]) return null;
    const queue = [{ id: startNodeId, steps: 0 }];
    const visited = new Set([startNodeId]);
    while (queue.length > 0) {
      const cur = queue.shift();
      const nd = nodes[cur.id];
      if (!nd) continue;
      if (cur.steps > 0 && (nd.isSettlement || nd.id === "oakhaven")) {
        return { id: nd.id, name: cleanSettlementName(nd.name), steps: cur.steps, mapPos: nd.mapPos || null };
      }
      if (cur.steps === 0 && (nd.isSettlement || nd.id === "oakhaven")) {
        return { id: nd.id, name: cleanSettlementName(nd.name), steps: 0, mapPos: nd.mapPos || null };
      }
      const exList = Object.values(nd.exits || {});
      for (let i = 0; i < exList.length; i++) {
        const nxtId = exList[i]?.targetId;
        if (!nxtId || visited.has(nxtId)) continue;
        const nxt = nodes[nxtId];
        if (!nxt || nxt.isQuestEntrance || nxt.isQuestSpurTrail) continue;
        visited.add(nxtId);
        queue.push({ id: nxtId, steps: cur.steps + 1 });
      }
    }
    return null;
  }

  function pickSensoryCue(fxTheme, biome, h) {
    const key = String(fxTheme || "").toLowerCase();
    const matchKey = Object.keys(SENSORY_CUES_BY_THEME).find(k => key.includes(k));
    if (matchKey) return SENSORY_CUES_BY_THEME[matchKey];
    const biomeFallback = {
      emerald_heartland: "forest",
      shadowfen: "swamp",
      highland_moors: "coast",
      ironreach: "cave",
      sylvan_canopy: "sylvan",
      mystic_reach: "arcane",
      frostbound_marches: "frost",
      ashlands: "ash"
    };
    return SENSORY_CUES_BY_THEME[biomeFallback[biome]] || (h % 2 === 0 ? "an unnatural hush falling across the undergrowth" : "a subtle shift in the wind carrying faint dust");
  }

  function buildEntranceLayeredClue(ent) {
    const h = hashStr(ent.questId);
    const entNode = nodes[ent.nodeId];
    const parentNode = nodes[ent.parentNodeId];
    const biomeId = ent.biome || entNode?.biome || parentNode?.biome || "emerald_heartland";
    const biomeName = BIOME_DISPLAY[biomeId] || "the frontier";
    const targetPos = ent.mapPos || entNode?.mapPos || parentNode?.mapPos || null;
    const nearest = findNearestSettlement(ent.parentNodeId || ent.nodeId);
    const nearestName = nearest ? nearest.name : "the nearest settlement";
    const bearing = nearest ? compassBearing(nearest.mapPos, targetPos) : "outward";
    const distPhrase = !nearest || nearest.steps <= 2
      ? "a short march"
      : (nearest.steps <= 5 ? "a modest trek" : (nearest.steps <= 9 ? "a long stretch" : "far out"));
    const roadName = cleanRoadName(ent.parentNodeName || parentNode?.name);
    const tells = FORK_TELLS_BY_BIOME[biomeId] || FORK_TELLS_BY_BIOME.emerald_heartland;
    const forkTell = tells[h % tells.length];
    const dirWord = ent.dirFromParent
      ? ent.dirFromParent.charAt(0).toUpperCase() + ent.dirFromParent.slice(1)
      : "off the main trail";
    const depth = ent.spurDepth || 1;
    const depthPhrase = depth <= 1 ? "just off the road" : (depth === 2 ? "a short side-trail in" : "deep down the side-trail");
    const sensoryCue = pickSensoryCue(ent.fxTheme, biomeId, h);
    const landmark = ent.landmarkName || "the hidden threshold";

    const region = bearing === "near"
      ? `In ${biomeName}, close to ${nearestName} along the ${roadName}.`
      : `In ${biomeName}, ${distPhrase} ${bearing} of ${nearestName} along the ${roadName}.`;
    const fork = `Watch for a ${forkTell} where a narrow trail branches ${dirWord} (${depthPhrase}).`;
    const sensory = `You'll know you're close by ${sensoryCue}, leading to ${landmark}.`;
    return {
      region,
      fork,
      sensory,
      summary: `${region} ${fork} ${sensory}`,
      nearestSettlementId: nearest?.id || null,
      nearestSettlementName: nearestName,
      compassFromSettlement: bearing,
      biome: biomeId,
      biomeName,
      dirWord,
      spurDepth: depth
    };
  }

  Object.values(ENTRANCES_BY_QUEST).forEach((ent) => {
    ent.layeredClue = buildEntranceLayeredClue(ent);
    ent.clue = ent.layeredClue.summary;
  });

  CITY_QUEST_STARTS.forEach((cs) => {
    const biomeName = BIOME_DISPLAY[cs.biome] || "the frontier";
    const settlementName = cleanSettlementName(cs.districtName);
    const region = `In ${biomeName}, inside ${settlementName}.`;
    const fork = `Make your way to ${cs.districtName}.`;
    const sensory = `Ask locals or seek out ${cs.startZone} to begin.`;
    cs.layeredClue = {
      region,
      fork,
      sensory,
      summary: `${region} ${fork} ${sensory}`,
      nearestSettlementId: cs.nodeId,
      nearestSettlementName: settlementName,
      compassFromSettlement: "within",
      biomeName,
      dirWord: "",
      spurDepth: 0
    };
    cs.clue = cs.layeredClue.summary;
  });

  function resolveRootQuestId(questId, adventures) {
    let cur = adventures && adventures[questId];
    if (!cur) return questId;
    const seen = new Set([questId]);
    while (cur && cur.reqQuest && adventures[cur.reqQuest] && !seen.has(cur.reqQuest)) {
      seen.add(cur.reqQuest);
      cur = adventures[cur.reqQuest];
    }
    return cur?.id || questId;
  }

  function getLocationForQuest(questId, adventures) {
    const location = getBaseLocation(questId, adventures);
    return window.OAKHAVEN.QuestClues?.describe(location) || location;
  }

  function getBaseLocation(questId, adventures) {
    const rootId = resolveRootQuestId(questId, adventures);
    const ent = ENTRANCES_BY_QUEST[questId] || ENTRANCES_BY_QUEST[rootId];
    if (ent) {
      return {
        kind: "entrance",
        questId,
        rootQuestId: rootId,
        nodeId: ent.nodeId,
        parentNodeId: ent.parentNodeId,
        biome: ent.biome || nodes[ent.nodeId]?.biome || nodes[ent.parentNodeId]?.biome || ent.layeredClue?.biome || null,
        label: ent.landmarkName,
        clue: ent.clue,
        layeredClue: ent.layeredClue,
        fxTheme: ent.fxTheme
      };
    }
    const cs = CITY_BY_QUEST[questId] || CITY_BY_QUEST[rootId];
    if (cs) {
      return {
        kind: "city",
        questId,
        rootQuestId: rootId,
        nodeId: cs.nodeId,
        biome: cs.biome,
        label: cs.districtName,
        clue: cs.clue,
        layeredClue: cs.layeredClue
      };
    }
    return null;
  }

  function getLayeredClue(questId, adventures) {
    const loc = getLocationForQuest(questId, adventures);
    return loc?.layeredClue || null;
  }

  function hasPhysicalLocation(questId, adventures) {
    return !!getLocationForQuest(questId, adventures);
  }

  window.OAKHAVEN.QUEST_LOCATIONS = {
    ENTRANCES: ENTRANCES_BY_QUEST,
    ENTRANCES_BY_NODE,
    CITY_STARTS: CITY_BY_QUEST,
    CITY_BY_NODE,
    resolveRootQuestId,
    getLocationForQuest,
    getLayeredClue,
    hasPhysicalLocation
  };
})();
