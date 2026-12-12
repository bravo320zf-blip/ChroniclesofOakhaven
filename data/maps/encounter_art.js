// Supplement the generated quest manifest with encounters built at runtime.
(() => {
  const { monsterArt, OutskirtsEncounters } = window.OAKHAVEN;
  const { byName } = monsterArt;
  const portraits = {
    "Starless Slate Gargoyle": "starless_slate_gargoyle",
    "Akyishigal's Chittering Emissaries": "akyishigal_s_chittering_emissaries",
    "Gnawing Thirst Vermin-Servers": "gnawing_thirst_vermin_servers",
    "Wastes Void-Hounds": "wastes_void_hounds",
    "Star-Cult Cloister Sentries": "star_cult_cloister_sentries",
    "Glacial Ice Mephits": "glacial_ice_mephits",
    "Burrowing Hyena Pack": "burrowing_hyena_pack",
    "Crocotta Alpha": "crocotta_alpha",
    "Undead Gala Footmen": "undead_gala_footmen",
    "Goblin Bell-Ringer & Cave Badger": "goblin_bell_ringer_cave_badger",
    "Barn Lookout & Hay-Hound": "barn_lookout_hay_hound",
    "Mother Celeste, the Brine Hag": "mother_celeste_the_brine_hag",
    "Obsidian Magma-Sentinels": "obsidian_magma_sentinels",
    "Hell-Cult Winch-Keeper & Cinder Imp": "hell_cult_winch_keeper_cinder_imp",
    "Slitherjack Pack-Alpha": "slitherjack_pack_alpha",
    "Crate Venom-Weaver": "crate_venom_weaver",
    "Camp Cutpurse": "camp_cutpurse",
    "Ring-Guardian Thorn Sprites": "ring_guardian_thorn_sprites",
    "Protective Dire Owlbear": "protective_dire_owlbear",
    "Roadside Chest-Mimic": "roadside_chest_mimic",
    "Brigand Bounty-Stalker": "brigand_bounty_stalker",
    "Restless Cairn-Knight": "restless_cairn_knight",
    "Blight-Straw Effigy": "blight_straw_effigy",
    "Rock-Back Tide-Crusher": "rock_back_tide_crusher",
    "Sore-Loser Goblin Gambler": "sore_loser_goblin_gambler",
    "Barrow Sentinel": "barrow_sentinel",
    "Colonnade Briar-Spriggan": "colonnade_briar_spriggan",
    "Fen Mire-Warden": "fen_mire_warden",
    "Highland Harpy Scout": "highland_harpy_scout",
    "Loch-Stalker Crab": "loch_stalker_crab",
    "Frontier Highway Bandits": "frontier_highway_bandits",
    "Frontier Poacher": "frontier_poacher",
    "Highway Cutpurses": "highway_cutpurses",
    "Briar-Wolf Pack": "briar_wolf_pack",
    "Moss-Bound Sentinel": "moss_bound_sentinel",
    "Restless Moor-Wisp": "restless_moor_wisp",
    "Frontier Bridge Highwaymen": "frontier_bridge_highwaymen",
    "Scavenger Mire-Hounds": "scavenger_mire_hounds",
    "Soot-Crowned Cinder-Spriggans": "soot_crowned_cinder_spriggans",
    "Ruin-Stalker Goblins": "ruin_stalker_goblins",
    "Frontier Contraband Runners": "frontier_contraband_runners",
    "Moss-Crowned Bell-Wight": "moss_crowned_bell_wight",
    "Wild Crag-Hound Pack": "wild_crag_hound_pack",
    "Sap-Armored Giant Beetle": "sap_armored_giant_beetle",
    "Frost-Spurred Highwaymen": "frost_spurred_highwaymen",
    "Lantern-Wisp Swarm": "lantern_wisp_swarm",
    "Burrowing Shale-Draker": "burrowing_shale_draker",
    "Rune-Woven Gargoyle": "rune_woven_gargoyle",
    "Borderland Poachers": "borderland_poachers",
    "Moorland Bone-Hound Pack": "moorland_bone_hound_pack",
    "Thornwood Amber-Wasps": "thornwood_amber_wasps",
    "Saltfang Tide-Skulkers": "saltfang_tide_skulkers",
    "Ash-Bound Wisp Stalkers": "ash_bound_wisp_stalkers",
    "Grimjaw the Iron-Tusked": "grimjaw_the_iron_tusked",
    "Briar-Stag Hatchlings": "briar_stag_hatchlings",
    "Tide-Mist Harpies": "tide_mist_harpies",
    "Peat-Risen Ghoul-Scavengers": "peat_risen_ghoul_scavengers",
    "Bramble-Back Boars": "bramble_back_boars",
    "Salt-Scale Snap-Drakes": "salt_scale_snap_drakes",
    "Cairn-Bound Barrow Hounds": "cairn_bound_barrow_hounds",
    "Bog-Lurker Drakes": "bog_lurker_drakes",
    "Cinder-Spore Crawlers": "cinder_spore_crawlers",
    "Hollow-Bark Brigands": "hollow_bark_brigands",
    "Saltfang Reef-Stalkers": "saltfang_reef_stalkers",
    "Moorland Bone-Stalkers": "moorland_bone_stalkers",
    "Roadside Ravager": "roadside_ravager",
    "Risen Thrall": "risen_thrall",
    "Reinforcing Minion": "reinforcing_minion",
    "Clockwork Hound": "clockwork_hound",
    "Unknown Creature": "unknown_creature",
  };
  for (const [name, file] of Object.entries(portraits)) {
    byName[name] = `images/monsters/encounters/${file}.webp`;
  }
  byName["Elen Ley-Sentinel"] = "images/monsters/custom/astral_archive_sentinel.jpg";
  byName["Thornwood Timber Wolves"] = "images/monsters/encounters/thornwood_wolf.webp";
  byName["Forresh of Laughing Fire (Grounded)"] = byName["Forresh & Aerie Horrors"];
  byName["The Forgotten (Seared)"] = byName["The Forgotten"];

  const followers = new Map();
  for (const entry of OutskirtsEncounters.LIST) {
    if (!entry.leaderImg) continue;
    for (const name of [entry.enemyName, entry.leaderName, `${entry.leaderName} (Rattled)`]) {
      byName[name] = entry.leaderImg;
      followers.set(name, entry.minionImg);
    }
  }

  monsterArt.forEnemy = (combat, index, extra = false) => {
    if (index > 0 || extra) {
      const follower = followers.get(combat.name);
      if (follower) return follower;
      if (extra) return byName[combat.undead ? "Risen Thrall" : "Reinforcing Minion"];
    }
    return byName[combat.name] || byName[combat.undead ? "Risen Thrall" : "Unknown Creature"];
  };
})();
