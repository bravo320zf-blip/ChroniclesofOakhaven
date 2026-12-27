// Animated, interactive, story-driven Random Encounters for Oakhaven Outskirts battlemaps
// 14 animated ambushes + 16 animated discoveries = 30 unique encounters (1-in-6 chance per outskirts battlemap)
(function (global) {
  "use strict";

  const CHANCE = 1 / 3; // 1 in every 3 Outskirts battlemaps during day (living world!)
  const NIGHT_CHANCE = 1 / 2; // Higher attack & encounter likelihood at night!

  const NORTARIA_BIOME_MAP = {
    emerald_heartland: "thornwood",
    sylvan_canopy: "thornwood",
    shadowfen: "ruins",
    highland_moors: "ruins",
    ironreach: "ruins",
    ashlands: "ruins",
    mystic_reach: "cliffs",
    frostbound_marches: "cliffs"
  };

  function getBiomeForMap(mapId, def) {
    if (def && def.zoneId) return def.zoneId;
    if (def && def.nortariaBiome && NORTARIA_BIOME_MAP[def.nortariaBiome]) {
      return NORTARIA_BIOME_MAP[def.nortariaBiome];
    }
    const node = global.OAKHAVEN?.worldMap?.BY_ID?.[mapId];
    if (node?.legacyEncounterBiome) return node.legacyEncounterBiome;
    return NORTARIA_BIOME_MAP[node?.biome] || "thornwood";
  }

  function getNortariaBiomeForMap(mapId, def) {
    if (def && def.nortariaBiome) return def.nortariaBiome;
    const node = global.OAKHAVEN?.worldMap?.BY_ID?.[mapId];
    if (node && node.biome) return node.biome;
    return "emerald_heartland";
  }

  // Concealment DCs tested silently via d20 + 2 when hero/party has the Perception skill
  const SPOT_DCS = {
    abandoned_campfire_satchel: 9,
    mysterious_peddler: 9,
    overturned_apothecary_cart: 10,
    mossy_dawn_shrine: 10,
    wounded_guild_courier: 10,
    goblin_gambling_stump: 11,
    runic_ley_monolith: 11,
    trollkin_raider_scouts: 11,
    fairy_mushroom_ring: 12,
    crumbling_wishing_well: 12,
    washed_up_sea_barrel: 12,
    skeleton_patrol: 12,
    gnoll_hyena_pack: 12,
    buried_wooden_box: 13,
    caged_owlbear_cub: 13,
    highwaymen_toll: 13,
    timber_wolf_pack: 13,
    pirate_pressgang: 13,
    harpy_swoop: 14,
    cultist_tax: 14,
    sunken_knight_remains: 14,
    goblin_surround: 15,
    ghoul_scavengers: 15,
    rogue_automaton: 15,
    whispering_scarecrow: 15,
    marsh_kobold_snare: 16,
    thorn_blight_ambush: 16,
    hollow_oak_stash: 16,
    giant_spider_drop: 17,
    mimic_strongbox: 17,
    night_shadow_stalkers: 16,
    night_bloodmoon_wolves: 15,
    night_camazotz_bats: 15,
    night_wisp_stalkers: 16,
    night_eclipse_fiends: 17,
    night_barrow_hounds: 15,
    night_cutthroat_watch: 15,
    night_dusk_shades: 16,
    night_forest_shadows: 17,
    night_broken_ghasts: 16,
    night_frost_stalker: 16,
    night_dusk_priestess: 17,
    bandit_campfire_watch: 11,
    traveling_road_merchant: 8,
    merchant_bandit_ambush: 10,
    wandering_pilgrim_shrine: 9,
    rival_adventurer_camp: 9,
    escaped_prison_wagon: 10,
    bounty_hunter_patrol: 9,
    alchemist_boiling_kettle: 9,
    dire_wolf_carcass_feast: 12,
    smuggler_lantern_drop: 13,
    tinker_clockwork_stall: 9,
    goblin_tolls_bridge: 11,
    stranded_minstrel_campfire: 8,
    fortune_teller_wagon_camp: 9,
    elderwood_druid_glade: 10,
    witch_bog_fetish_camp: 12,
    smuggler_shipwreck_beacon: 12,
    derailed_dwarven_ore_convoy: 10,
    shattered_ley_rift_study: 12,
    frozen_expedition_sled_shrine: 11,
    sulfur_fumarole_cult_altar: 13
  };

  function scaleStats(lv, tier) {
    const level = Math.max(1, Number(lv) || 1);
    const hard = tier === "hard";
    const easy = tier === "easy";
    const dc = hard ? 11 : easy ? 9 : 10;
    const hp = Math.max(13, Math.round((hard ? 18 : easy ? 12 : 15) + level * (hard ? 4.3 : easy ? 3.2 : 3.8)));
    const ac = Math.min(18, (hard ? 11 : 10) + Math.floor(level / 2));
    const atk = Math.min(13, (hard ? 4 : 3) + Math.floor(level * 0.6));
    const dmg = Math.max(3, Math.round((hard ? 4 : 3) + level * (hard ? 0.95 : easy ? 0.72 : 0.85)));
    const xp = Math.round((hard ? 36 : easy ? 24 : 30) + level * 13);
    const gp = Math.round((hard ? 26 : easy ? 16 : 21) + level * 8);
    return { level, dc, hp, ac, atk, dmg, xp, gp };
  }

  function makeAmbushAdventure(cfg, lv, mapName) {
    const s = scaleStats(lv, cfg.tier || "medium");
    const zone = mapName || "Oakhaven Outskirts";
    const hp = Math.max(12, Math.round(s.hp * (cfg.hpMult || 1)));
    const ac = Math.min(19, s.ac + (cfg.acMod || 0));
    const atk = s.atk + (cfg.atkMod || 0);
    const dmg = Math.max(3, Math.round(s.dmg * (cfg.dmgMult || 1)));
    const xp = Math.round(s.xp * (cfg.xpMult || 1.15));
    const gp = Math.round(s.gp * (cfg.gpMult || 1.05));
    const weakHp = Math.max(8, Math.round(hp * 0.68));
    const parley = cfg.parley || {
      label: `Bark an authoritative challenge to rattle the ${cfg.leaderName}'s pack.`,
      stat: "might",
      skill: "Intimidation",
      dc: s.dc,
      passMsg: "Half the ambushers flinch and scatter into the brush, leaving their leader exposed!",
      failMsg: "They jeer back with weapons raised—no talk will stop this fight!"
    };

    return {
      id: "_wilderness_encounter",
      title: cfg.title,
      subtitle: `${zone} • Outskirts Ambush`,
      difficulty: cfg.tier === "hard" ? "Hard" : "Medium",
      recommendedLevel: s.level,
      isRandomEncounter: true,
      isOutskirtsRandom: true,
      randomEncounterId: cfg.id,
      totalPages: 5,
      pages: {
        1: {
          zone,
          title: cfg.sceneHeading || cfg.title,
          text: `${cfg.intro} ${cfg.leaderName} bares steel at the head of ${cfg.count} raiders: "${cfg.cry}"`,
          choices: [
            { t: `Draw steel and meet ${cfg.enemyName} head-on!`, to: 2 },
            {
              t: parley.label,
              badge: `${parley.skill} DC ${parley.dc}`,
              check: {
                stat: parley.stat,
                skill: parley.skill,
                dc: parley.dc,
                pass: 3,
                fail: 2,
                passMsg: parley.passMsg,
                failMsg: parley.failMsg
              }
            }
          ]
        },
        2: {
          zone,
          title: cfg.enemyName,
          text: cfg.combatText || `${cfg.enemyName} lunges from cover to close the ring around your party!`,
          enemy: {
            name: cfg.enemyName,
            desc: cfg.enemyDesc,
            hp,
            ac,
            atk,
            dmg,
            undead: !!cfg.undead,
            resist: cfg.resist || [],
            vuln: cfg.vuln || [],
            xp,
            gold: gp,
            items: cfg.drops || ["health_potion"],
            flee: 5
          },
          choices: [{ t: "Search the scattered packs and claim their spoils!", to: 4 }]
        },
        3: {
          zone,
          title: `${cfg.enemyName} (Rattled)`,
          text: `${parley.passMsg} Only the cornered ${cfg.leaderName} still stands between you and their stash!`,
          enemy: {
            name: `${cfg.leaderName} (Rattled)`,
            desc: cfg.enemyDesc,
            hp: weakHp,
            ac: Math.max(9, ac - 1),
            atk: Math.max(2, atk - 1),
            dmg: Math.max(3, dmg - 1),
            undead: !!cfg.undead,
            resist: cfg.resist || [],
            vuln: cfg.vuln || [],
            xp,
            gold: Math.round(gp * 1.15),
            items: cfg.drops || ["health_potion"],
            flee: 5
          },
          choices: [{ t: "Gather the loot dropped by the fleeing ambushers!", to: 4 }]
        },
        4: {
          zone,
          title: "Spoils of the Ambush",
          text: cfg.victoryText || "With the ambush broken, your party recovers coin, supplies, and crafting salvage before returning to the trail.",
          onEnter: {
            items: cfg.rewardItems || ["health_potion", cfg.drops?.[0] || "iron_ore"],
            gold: Math.round(gp * 0.65)
          },
          ending: { type: "true", title: `Survived: ${cfg.title}`, xp: Math.round(xp * 0.75), gold: Math.round(gp * 0.4), trophy: "" },
          choices: []
        },
        5: {
          zone,
          title: "Broken Through the Ring",
          text: "Your party slips past the closing circle through dense cover and regroups safely back on the path.",
          ending: { type: "true", title: `Evaded: ${cfg.title}`, xp: Math.round(xp * 0.25), gold: 0, trophy: "" },
          choices: []
        }
      }
    };
  }

  const ENCOUNTERS = [
    // ==================== 14 ANIMATED AMBUSH ENCOUNTERS ====================
    {
      id: "goblin_surround",
      kind: "ambush",
      biomes: ["thornwood", "ruins", "cliffs"],
      icon: "👺",
      title: "Goblin Warren Ambush",
      subtitle: "Skritch's Cutters Spring the Trap",
      tellType: "rustle",
      enemyName: "Skritch's Goblin Ambushers",
      leaderName: "Skritch the Ear-Biter",
      leaderIcon: "👑",
      minionIcon: "👺",
      leaderImg: "images/monsters/encounters/goblin_chief.webp",
      minionImg: "images/monsters/encounters/goblin_ambusher.webp",
      count: 5,
      cry: "SHRIEEEK! SHINY BOOTS! STAB 'EM ALL, BOYS!",
      companionReaction: "Look out—goblins from every bush!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Surrounded in the Brush!",
          intro: "Bent silhouettes with jagged knives scramble out from hollow logs and briars, sealing every lane of retreat around your boots.",
          enemyDesc: "Cunning Thornwood goblin raiders armed with rusty curved daggers and pilfered pouches.",
          combatText: "Skritch hops atop a tree root, shrieking orders as four grin-toothed cutters rush your flank!",
          victoryText: "The surviving goblins bolt into rabbit burrows, leaving behind clinking pouches and a stolen Oakhaven potion crate.",
          drops: ["health_potion", "iron_ore"],
          rewardItems: ["health_potion", "alchemical_oil"],
          parley: {
            label: "Clang steel against your shield and roar a ferocious warning at Skritch.",
            stat: "might",
            skill: "Intimidation",
            dc: 10,
            passMsg: "Three cutters drop their rusty cleavers and dive headfirst into the ferns, leaving Skritch yelping alone!",
            failMsg: "Skritch cackles wildly and points both knives straight at your throat!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "highwaymen_toll",
      kind: "ambush",
      biomes: ["all"],
      icon: "🗡️",
      title: "Red-Scarf Toll Collectors",
      subtitle: "Cutthroats on the High Road",
      tellType: "tracks",
      enemyName: "Black-Tooth Vane's Highwaymen",
      leaderName: "Black-Tooth Vane",
      leaderIcon: "🏴‍☠️",
      minionIcon: "🗡️",
      leaderImg: "images/monsters/encounters/vane.webp",
      minionImg: "images/monsters/encounters/highwayman.webp",
      count: 4,
      cry: "DROP YOUR PURSES OR BLEED ON THE ROAD!",
      companionReaction: "Red-scarf brigands! Cover the rear!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          intro: "Four cloaked brigands step smoothly from behind roadside boulders with drawn crossbows and notched falchions.",
          enemyDesc: "Ex-caravan deserters taxing Oakhaven travelers with cold steel.",
          drops: ["health_potion", "torch"],
          rewardItems: ["health_potion", "iron_ore"],
          parley: {
            label: "Bluff that an Oakhaven Warden patrol is riding fifty paces behind you.",
            stat: "spirit",
            skill: "Persuasion",
            dc: 10,
            passMsg: "Two lookouts curse and sprint uphill, leaving only Vane stubbornly holding the toll!",
            failMsg: "Vane spits on the dirt: 'Nice try—no hooves on that wind!'"
          }
        }, lv, mapName);
      }
    },
    {
      id: "timber_wolf_pack",
      kind: "ambush",
      biomes: ["thornwood", "cliffs"],
      icon: "🐺",
      title: "Frostfang Timber Pack",
      subtitle: "Silver-Coated Stalkers Circle In",
      tellType: "tracks",
      enemyName: "Frostfang Alpha & Pack",
      leaderName: "Ashback Alpha",
      leaderIcon: "🐺",
      minionIcon: "🐾",
      leaderImg: "images/monsters/encounters/frostfang.webp",
      minionImg: "images/monsters/encounters/timber_wolf.webp",
      count: 4,
      cry: "GRRRAAAWWL! *The scarred alpha snaps its jaws!*",
      companionReaction: "Wolves on the flank—keep tight formation!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          intro: "Low growls roll from four corners as silver-pelted timber worgs pad silently from the pines to form a closing ring.",
          enemyDesc: "Lean, battle-scarred ridge wolves hunting in disciplined crescent formation.",
          drops: ["health_potion"],
          rewardItems: ["antidote", "alchemical_oil"],
          parley: {
            label: "Spread dried provisions and lock steady eye-contact to deter the pack.",
            stat: "spirit",
            skill: "Survival",
            dc: 10,
            passMsg: "The younger wolves back off snarling for the scraps, leaving only the proud Ashback Alpha to test your mettle!",
            failMsg: "Too hungry to care for scraps, the pack closes in together!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "marsh_kobold_snare",
      kind: "ambush",
      biomes: ["thornwood", "ruins"],
      icon: "🦎",
      title: "Soot-Snout Kobold Sappers",
      subtitle: "Fire-Pots & Burrow Snares",
      tellType: "glint",
      enemyName: "Spark-Keeper Zik's Sappers",
      leaderName: "Spark-Keeper Zik",
      leaderIcon: "🔥",
      minionIcon: "🦎",
      leaderImg: "images/monsters/encounters/zik.webp",
      minionImg: "images/monsters/encounters/sapper.webp",
      count: 5,
      cry: "YIP-YIP! TRAP SPRUNG! LIGHT THE POTS!",
      companionReaction: "Kobolds with oil-flasks—watch your footing!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          intro: "Hidden turf hatches pop open around your feet as scaled kobold sappers scramble out waving clay pitch-pots and spiked slings.",
          enemyDesc: "Crafty tunnel-kobolds armed with oil bombs and razor-tipped javelins.",
          drops: ["alchemical_oil", "torch"],
          rewardItems: ["alchemical_oil", "health_potion"],
          parley: {
            label: "Spot and kick away their lit fuse-cords before they ignite!",
            stat: "agility",
            skill: "Tinkering",
            dc: 10,
            passMsg: "Two oil-pots roll harmlessly into wet moss! Half the sappers panic and flee into their burrows!",
            failMsg: "Spark-Keeper Zik touches a glowing ember straight to his sling-pot!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "skeleton_patrol",
      kind: "ambush",
      biomes: ["ruins"],
      icon: "💀",
      title: "Risen Abbey Patrol",
      subtitle: "Ancient Sentries Mist-Bound",
      tellType: "mist",
      enemyName: "Banner-Wight Halden & Watchers",
      leaderName: "Banner-Wight Halden",
      leaderIcon: "⚔️",
      minionIcon: "💀",
      leaderImg: "images/monsters/encounters/halden.webp",
      minionImg: "images/monsters/encounters/watcher.webp",
      count: 4,
      cry: "TRESPASSERS! STAND FOR JUDGMENT!",
      companionReaction: "Cold mist—those bones are moving!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          undead: true,
          resist: ["necrotic"],
          vuln: ["radiant"],
          intro: "Pale graveyard fog curls across broken paving stones as armored skeletons march smoothly into a lockstep square around your boots.",
          enemyDesc: "Oath-bound skeletal soldiers wearing rusted Oakhaven border livery.",
          drops: ["bone_dust", "iron_ore"],
          rewardItems: ["bone_dust", "mana_elixir"],
          parley: {
            label: "Recite the Old Warden's Sunset Watchword to stand down the footmen.",
            stat: "arcana",
            skill: "Lore",
            dc: 10,
            passMsg: "Three rusted sentries lower their halberds and crumble back into dust—only the corrupted Banner-Wight refuses release!",
            failMsg: "The Banner-Wight screeches and drives his rusted squad forward!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "thorn_blight_ambush",
      kind: "ambush",
      biomes: ["thornwood"],
      icon: "🌿",
      title: "Bramble-Heart Spriggans",
      subtitle: "Uprooted Guardians of the Deep Glade",
      tellType: "rustle",
      enemyName: "Root-Warden Briarmaw & Blights",
      leaderName: "Root-Warden Briarmaw",
      leaderIcon: "🌳",
      minionIcon: "🌿",
      leaderImg: "images/monsters/source/tov_treant.jpg",
      minionImg: "images/monsters/source/tob2_golem_vine.jpg",
      count: 4,
      cry: "CRACKK! FLESH FEEDS THE ROOTS!",
      companionReaction: "Those thickets aren't swaying with the wind!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          hpMult: 1.08,
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          vuln: ["fire"],
          resist: ["poison"],
          intro: "Gnarled thorn-mounds shudder and heave upright into twisted bark-bodies, boxing your party in behind walls of razor briars.",
          enemyDesc: "Savagely overgrown forest spirits animated by dark sap.",
          drops: ["glowcap_spores", "antidote"],
          rewardItems: ["glowcap_spores", "greater_potion"],
          parley: {
            label: "Splash lamp oil and toss a crackling flint-spark into the outer roots!",
            stat: "agility",
            skill: "Survival",
            dc: 11,
            passMsg: "Smoke and heat drive the lesser vine-kin back, leaving only Briarmaw thrashing forward!",
            failMsg: "Damp moss smothers the spark as wicked thorns lash out!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "trollkin_raider_scouts",
      kind: "ambush",
      biomes: ["thornwood", "cliffs"],
      icon: "🪓",
      title: "Mossback Raider Vanguard",
      subtitle: "Heavy Cleavers From the Ridge",
      tellType: "tracks",
      enemyName: "Krag Iron-Tusk's Raiders",
      leaderName: "Krag Iron-Tusk",
      leaderIcon: "🪓",
      minionIcon: "👹",
      leaderImg: "images/monsters/encounters/krag.webp",
      minionImg: "images/monsters/encounters/troll_raider.webp",
      count: 4,
      cry: "ROOOAR! FRESH TROPHIES FOR THE CLAN!",
      companionReaction: "Trollkin raiders—brace for heavy swings!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          hpMult: 1.1,
          dmgMult: 1.05,
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          vuln: ["fire"],
          intro: "Broad-shouldered moss-skinned raiders drop down boulders with bone-hilted axes, stamping shut every narrow gap.",
          enemyDesc: "Fierce northern trollkin border scouts seeking iron and glory.",
          drops: ["iron_ore", "health_potion"],
          rewardItems: ["iron_ore", "elixir_heroism"],
          parley: {
            label: "Challenge Krag to honor the old Northern Single-Blood duel instead of a pack brawl.",
            stat: "might",
            skill: "Intimidation",
            dc: 11,
            passMsg: "Krag bellows approval, ordering his flankers to fold their arms while he steps forward alone!",
            failMsg: "Krag laughs hoarsely—his scouts want spoils too badly to wait!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "harpy_swoop",
      kind: "ambush",
      biomes: ["cliffs", "ruins"],
      icon: "🪶",
      title: "Saltfang Crag Harpies",
      subtitle: "Shrieking Talons From Overhead",
      tellType: "shadow",
      enemyName: "Screech-Queen Vexa's Flock",
      leaderName: "Screech-Queen Vexa",
      leaderIcon: "🦅",
      minionIcon: "🪶",
      leaderImg: "images/monsters/encounters/vexa.webp",
      minionImg: "images/monsters/encounters/harpy.webp",
      count: 4,
      cry: "KREEE-AAAH! PRETTY SHINIES FOR THE NEST!",
      companionReaction: "Look up! Wings diving from the ledges!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          intro: "Feathered shadows spiral down from jagged overhangs, kicking up grit as four owl-eyed harpies land in a tight circle.",
          enemyDesc: "Razor-taloned crag harpies drawn by metal armor and lantern-light.",
          drops: ["sea_salt", "moonstone_shard"],
          rewardItems: ["moonstone_shard", "health_potion"],
          parley: {
            label: "Fling a shiny brass decoy coin into a nearby thicket to split their flock!",
            stat: "agility",
            skill: "Perception",
            dc: 10,
            passMsg: "Two greedy harpies dive into the brambles fighting over the decoy, leaving Vexa isolated!",
            failMsg: "Vexa shrieks right through your feint—her flock spots the real gold at your belt!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "ghoul_scavengers",
      kind: "ambush",
      biomes: ["ruins"],
      icon: "🧟",
      title: "Grave-Gnawer Scavengers",
      subtitle: "Crawling Horrors in the Rubble",
      tellType: "mist",
      enemyName: "Marrow-Chewer & Ghouls",
      leaderName: "Marrow-Chewer",
      leaderIcon: "🩸",
      minionIcon: "🧟",
      leaderImg: "images/monsters/encounters/marrow_chewer.webp",
      minionImg: "images/monsters/encounters/ghoul.webp",
      count: 4,
      cry: "HSSSS! WARM MARROW ON THE ROAD!",
      companionReaction: "Something crawled out of the flagstones—shields up!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          undead: true,
          resist: ["necrotic"],
          vuln: ["radiant"],
          intro: "Clawed hands haul pale, iron-collared scavengers out from collapsed crypt steps, closing fast with clicking teeth.",
          enemyDesc: "Cunning ash-skinned ghouls lingering near forgotten moorland shrines.",
          drops: ["bone_dust", "shadow_essence"],
          rewardItems: ["antidote", "bone_dust"],
          parley: {
            label: "Hurl a blessed Dawn-candle and salt ring across the stones to break their charge!",
            stat: "spirit",
            skill: "Survival",
            dc: 11,
            passMsg: "Hissing in the sudden sear, the lesser ghouls recoil, leaving only Marrow-Chewer lunging blindly!",
            failMsg: "Wind snuffs the flame before the salt settles—the pack pounces!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "rogue_automaton",
      kind: "ambush",
      biomes: ["ruins", "cliffs"],
      icon: "⚙️",
      title: "Runaway Brass Sentinels",
      subtitle: "Ancient Gears Awoken",
      tellType: "glint",
      enemyName: "Warden-Unit VII & Clockwork Hounds",
      leaderName: "Warden-Unit VII",
      leaderIcon: "⚙️",
      minionIcon: "🤖",
      leaderImg: "images/monsters/source/tob1_clockwork_myrmidon.jpg",
      minionImg: "images/monsters/encounters/clockwork_hound.webp",
      count: 3,
      cry: "INTRUDERS DETECTED! INITIATING PURGE!",
      companionReaction: "Ticking brass—old watch-constructs are locking on!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          acMod: 1,
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          resist: ["poison"],
          vuln: ["lightning"],
          intro: "Steam vents hiss between mossy cobbles as tarnished brass hounds and a tall clockwork myrmidon unfold and encircle your party.",
          enemyDesc: "Pre-collapse guardian automata running corroded patrol directives.",
          drops: ["runed_shards", "iron_ore"],
          rewardItems: ["runed_shards", "iron_ore"],
          parley: {
            label: "Tap the recessed maintenance-key sequence on the outer brass hound's plate!",
            stat: "arcana",
            skill: "Tinkering",
            dc: 11,
            passMsg: "With a crisp chime, both brass hounds lock their knees and power down, leaving Warden-Unit VII alone!",
            failMsg: "Arcane static bites your fingers as Warden-Unit VII spins its halberd!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "cultist_tax",
      kind: "ambush",
      biomes: ["ruins", "thornwood"],
      icon: "🕯️",
      title: "Dusk-Veil Zealots",
      subtitle: "Hooded Robes From the Fog",
      tellType: "mist",
      enemyName: "Cantor Malrik & Zealots",
      leaderName: "Cantor Malrik",
      leaderIcon: "🕯️",
      minionIcon: "🦇",
      leaderImg: "images/monsters/encounters/malrik.webp",
      minionImg: "images/monsters/encounters/zealot.webp",
      count: 4,
      cry: "THE VEIL CLAIMS ITS TITHE IN BLOOD!",
      companionReaction: "Obsidian masks—Dusk-Veil fanatics surrounding us!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          intro: "Black-cowled figures glide from ruined pillars bearing censer-flails and wicked ritual daggers.",
          enemyDesc: "Fanatical Dusk-Veil wanderers preying on solitary travelers beyond Oakhaven's gates.",
          drops: ["shadow_essence", "mana_elixir"],
          rewardItems: ["shadow_essence", "mana_elixir"],
          parley: {
            label: "Expose the flaw in Malrik's Dusk-canticle to break his novices' nerve.",
            stat: "arcana",
            skill: "Lore",
            dc: 10,
            passMsg: "The novices whisper in alarm and scatter through the brush, leaving Cantor Malrik furiously alone!",
            failMsg: "Malrik raises a smoking censer and chants them into frenzy!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "giant_spider_drop",
      kind: "ambush",
      biomes: ["thornwood", "ruins"],
      icon: "🕷️",
      title: "Canopy Silk-Spinners",
      subtitle: "Wait-Webs Above the Trail",
      tellType: "web",
      enemyName: "Gossamer Broodmother & Spinners",
      leaderName: "Gossamer Broodmother",
      leaderIcon: "🕸️",
      minionIcon: "🕷️",
      leaderImg: "images/monsters/encounters/broodmother.webp",
      minionImg: "images/monsters/encounters/spinner.webp",
      count: 4,
      cry: "SKITTER-HISS! *Sticky silk whips taut around you!*",
      companionReaction: "Look above—spiders dropping on silk lines!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          vuln: ["fire"],
          intro: "Thick silver strands snap tight behind you as sleek spiders drop from gnarled limbs to box the road.",
          enemyDesc: "Venomous canopy ambush spiders hunting along the shaded Thornwood verges.",
          drops: ["antidote", "alchemical_oil"],
          rewardItems: ["antidote", "health_potion"],
          parley: {
            label: "Sweep a flaming torch across the anchor strands before the brood settles!",
            stat: "agility",
            skill: "Athletics",
            dc: 10,
            passMsg: "Blazing silk snaps upward—half the lesser spinners recoil into the canopy, leaving only the Broodmother!",
            failMsg: "The Broodmother spits sticky webbing over your boot before you can swing!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "gnoll_hyena_pack",
      kind: "ambush",
      biomes: ["thornwood", "cliffs"],
      icon: "🦴",
      title: "Bone-Laugher Gnoll Pack",
      subtitle: "Cackling Hunters on the Rise",
      tellType: "tracks",
      enemyName: "Snarl-Fang Yeen's Pack",
      leaderName: "Snarl-Fang Yeen",
      leaderIcon: "🦴",
      minionIcon: "🦊",
      leaderImg: "images/monsters/encounters/yeen.webp",
      minionImg: "images/monsters/encounters/gnoll.webp",
      count: 4,
      cry: "HYA-HA-HA! RUN, LITTLE PREY, RUN!",
      companionReaction: "Gnolls encircling us—don't break formation!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          intro: "Bent, hyena-faced marauders lope from tall grass in a cackling pincher ring, snapping hooked spears.",
          enemyDesc: "Relentless pack hunters that roam the hills beyond Oakhaven.",
          drops: ["bone_dust", "health_potion"],
          rewardItems: ["greater_potion", "iron_ore"],
          parley: {
            label: "Drop a ringing flash-charge or booming war-cry to rattle the hyena pack's ears!",
            stat: "might",
            skill: "Intimidation",
            dc: 11,
            passMsg: "Two young pack-runners bolt downhill yelping, leaving Snarl-Fang Yeen baring his teeth alone!",
            failMsg: "They answer your shout with a deafening chorus of war-cackles!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "pirate_pressgang",
      kind: "ambush",
      biomes: ["cliffs"],
      icon: "⚓",
      title: "Ruby Sea Pressgang",
      subtitle: "Corsair Raiders in the Cove",
      tellType: "tracks",
      enemyName: "Bosun Red-Hook's Corsairs",
      leaderName: "Bosun Red-Hook",
      leaderIcon: "🏴‍☠️",
      minionIcon: "⚓",
      leaderImg: "images/monsters/encounters/red_hook.webp",
      minionImg: "images/monsters/encounters/corsair.webp",
      count: 4,
      cry: "OY! NEW HANDS FOR THE OARS—OR SHARK BAIT!",
      companionReaction: "Corsairs out of the sea-spray! Draw steel!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          intro: "Salt-crusted smugglers with boarding axes and gaff-hooks sprint out from behind sea-boulders to cut off the cliff trail.",
          enemyDesc: "Unscrupulous Ruby Sea deck-rats looking for captives and coined silver.",
          drops: ["sea_salt", "health_potion"],
          rewardItems: ["sea_salt", "greater_potion"],
          parley: {
            label: "Drop Harbor-Marshal Oakhaven signet bluff to spook the shore-crew!",
            stat: "spirit",
            skill: "Persuasion",
            dc: 10,
            passMsg: "Three greenhands scramble down toward their skiff, leaving Bosun Red-Hook cursing alone!",
            failMsg: "Red-Hook laughs: 'No harbor cutters brave Saltfang shoals today!'"
          }
        }, lv, mapName);
      }
    },

    // ==================== 16 ANIMATED DISCOVERY / INTERACTIVE ENCOUNTERS ====================
    {
      id: "buried_wooden_box",
      kind: "discovery",
      biomes: ["all"],
      icon: "📦",
      title: "The Half-Buried Wooden Box",
      subtitle: "An Old Stash Sticking Out of Turned Earth",
      propType: "buried_box",
      propLabel: "Half-Buried Box",
      discoverLine: "Whoa—there's a wooden box sticking half out of the dirt!",
      companionCallout: "Hold up! Something's half-buried in the dirt right here!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        const trapDmg = Math.max(3, 3 + Math.floor(s.level * 0.6));
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Roadside Discovery`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 5,
          pages: {
            1: {
              zone,
              title: "Half-Sticking Out of the Dirt",
              safeRetreat: true,
              text: "Between exposed tree roots and freshly scuffed gravel sits a weathered, iron-banded wooden box canted at an angle—nearly half-buried in damp soil. Tarnished brass clasps gleam under dried mud.",
              choices: [
                {
                  t: "Clean the mud from the brass keyhole and pick the lock carefully.",
                  badge: `Lockpicking DC ${s.dc}`,
                  check: {
                    stat: "agility",
                    skill: "Lockpicking",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Two crisp clicks! You disarm a tiny hidden needle-latch and lift the oak lid wide!",
                    failMsg: "TWANG! Your pick slips and trips a rusted spring-needle in the clasp!"
                  }
                },
                {
                  t: "Jam a blade under the lid and heave it out of the earth by sheer strength!",
                  badge: `Athletics DC ${s.dc}`,
                  check: {
                    stat: "might",
                    skill: "Athletics",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "CRACK! The swollen oak lid pops free of its rusted staple, spilling cushioned glass vials!",
                    failMsg: "Wood splinters awkwardly—a rusted catch slices your glove as the box jerks open!"
                  }
                },
                {
                  t: "Inspect the mud, hinges, and false seams before touching the clasp.",
                  badge: `Perception DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Perception",
                    dc: s.dc,
                    pass: 4,
                    fail: 3,
                    passMsg: "Sharp eyes! You bypass the spring-trap AND spot a hollow false bottom beneath the waxed cloth!",
                    failMsg: "As you tip the box over, a rusted latch needle snaps across your thumb!"
                  }
                },
                { t: "Leave the buried box undisturbed and return to the road.", to: 5 }
              ]
            },
            2: {
              zone,
              title: "Potions & Buried Coin",
              text: `Wrapped in oilcloth inside the oak box rest two stoppered Health Potions, a Mana Elixir, and a heavy leather pouch holding ${s.gp} Gold!`,
              onEnter: { items: ["health_potion", "health_potion", "mana_elixir"], gold: s.gp },
              ending: { type: "true", title: "Opened the Half-Buried Box", xp: s.xp, gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Sprung Catch, Intact Stash",
              text: `The sting of the rusted clasp (-${trapDmg} HP) fades as you wrench the lid open—still salvaging a Health Potion, Iron Ore, and ${Math.round(s.gp * 0.7)} Gold inside.`,
              onEnter: { dmg: trapDmg, items: ["health_potion", "iron_ore"], gold: Math.round(s.gp * 0.7) },
              ending: { type: "true", title: "Forced the Buried Box", xp: Math.round(s.xp * 0.8), gold: 0, trophy: "" },
              choices: []
            },
            4: {
              zone,
              title: "The Hidden False Bottom!",
              text: `Beneath the ordinary tray, the hollow bottom holds a Greater Potion, Alchemical Oil, a Health Potion, and ${Math.round(s.gp * 1.45)} Gold in crisp stamped sovereigns!`,
              onEnter: { items: ["greater_potion", "health_potion", "alchemical_oil"], gold: Math.round(s.gp * 1.45) },
              ending: { type: "true", title: "Mastered the Smuggler's Box", xp: Math.round(s.xp * 1.3), gold: Math.round(s.gp * 0.5), trophy: "" },
              choices: []
            },
            5: {
              zone,
              title: "Left Beneath the Roots",
              text: "Some caches are best left sleeping in the mud. Your party steps clear back onto the trail.",
              ending: { type: "true", title: "Passed the Buried Box", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "overturned_apothecary_cart",
      kind: "discovery",
      biomes: ["all"],
      icon: "⚗️",
      title: "Overturned Apothecary Cart",
      subtitle: "Spilled Vials & Shattered Glass",
      propType: "cart",
      propLabel: "Spilled Cart",
      discoverLine: "Look—an apothecary's supply cart toppled off the verge!",
      companionCallout: "Hey! Look at this wrecked apothecary wagon!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Wrecked Wagon`,
          difficulty: "Medium",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 5,
          pages: {
            1: {
              zone,
              title: "Amber Glass in the Mud",
              safeRetreat: true,
              text: "A wooden handcart lies snapped on one axle beside the path, woven baskets of dried herbs and padded alchemist crates spilled through the grass. Something rustles under the torn canvas tarp.",
              choices: [
                {
                  t: "Identify intact reagents and rescue unbroken potions from the straw.",
                  badge: `Alchemy DC ${s.dc}`,
                  check: {
                    stat: "arcana",
                    skill: "Alchemy",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "You carefully lift the safest corked bottles without mixing reactive spills!",
                    failMsg: "You disturb a venom-sac spider nesting under the warm herbal tarp!"
                  }
                },
                {
                  t: "Sort through the spilled root-bundles cleanly by scent and leaf.",
                  badge: `Herbalism DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Herbalism",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "You gather clean antidotes, oil, and unbroken healing draughts!",
                    failMsg: "HISS! A bloated spider bursts from the spilled herb crate!"
                  }
                },
                { t: "Move along quietly without lifting the tarp.", to: 5 }
              ]
            },
            2: {
              zone,
              title: "Salvaged Alchemist Stores",
              text: "Nestled inside straw dividers sit a Health Potion, Antidote, Alchemical Oil, and loose trade coins!",
              onEnter: { items: ["health_potion", "antidote", "alchemical_oil"], gold: s.gp },
              ending: { type: "true", title: "Salvaged the Apothecary Cart", xp: s.xp, gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Crate-Nesting Venom Weaver",
              text: "A fist-thick black spider drops from the spilled straw, jaws dripping acid!",
              enemy: {
                name: "Crate Venom-Weaver",
                desc: "A giant arachnid drawn to warm herbal spills inside the wrecked cart.",
                hp: s.hp, ac: s.ac, atk: s.atk, dmg: s.dmg, vuln: ["fire"],
                xp: s.xp, gold: s.gp, items: ["antidote", "alchemical_oil"], flee: 5
              },
              choices: [{ t: "Gather the remaining unbroken vials inside the crate!", to: 4 }]
            },
            4: {
              zone,
              title: "Saved From the Wreckage",
              text: "With the spider dealt with, you claim a Greater Potion and Alchemical Oil from the padded drawer.",
              onEnter: { items: ["greater_potion", "alchemical_oil"], gold: Math.round(s.gp * 0.6) },
              ending: { type: "true", title: "Cleared the Apothecary Cart", xp: Math.round(s.xp * 1.15), gold: 0, trophy: "" },
              choices: []
            },
            5: {
              zone,
              title: "Broken Spokes Behind",
              text: "You leave the splintered cart to the weeds and stay alert along the road.",
              ending: { type: "true", title: "Passed the Wrecked Cart", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "abandoned_campfire_satchel",
      kind: "discovery",
      biomes: ["all"],
      icon: "🔥",
      title: "Smoldering Wayfarer's Camp",
      subtitle: "Embers Still Warm Beside a Satchel",
      propType: "campfire",
      propLabel: "Smoldering Camp",
      discoverLine: "Smoke's still curling from that fire ring—someone bolted in a hurry.",
      companionCallout: "Over here! That campfire's still warm!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Abandoned Camp`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Fresh Embers & Muddy Bootprints",
              safeRetreat: true,
              text: "Stone-ringed coals glow orange beneath a forgotten tin kettle and a mud-stained leather pack. Fresh tracks scatter into the brush.",
              choices: [
                {
                  t: "Read the bootprints around the fire to see who fled and where they buried supplies.",
                  badge: `Tracking DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Tracking",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "One set of prints stops twice by the ash pile—you uncover a hidden satchel beneath flat slate!",
                    failMsg: "While sifting the cold ashes, a hasty bandit look-out spots your lantern from the ridge!"
                  }
                },
                {
                  t: "Rest briefly by the warm stones and patch travel scrapes.",
                  badge: `Survival DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Survival",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "You tend the coals, warm a kettle broth (+10 HP), and spot a coin-pouch tucked under a log!",
                    failMsg: "Green wood pops loudly, drawing a stray camp-prowler back to investigate!"
                  }
                },
                { t: "Kick dirt over the embers and continue on.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Warm Broth & Forgotten Pack",
              text: "You recover +10 HP by the fire and pocket a Health Potion, Torch, Iron Ore, and stray travel silver.",
              onEnter: { healHp: 10, items: ["health_potion", "torch", "iron_ore"], gold: s.gp },
              ending: { type: "true", title: "Searched the Wayfarer's Camp", xp: s.xp, gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Returning Camp-Prowler",
              text: "A knife-wielding cutpurse darts back into the firelight to reclaim his stolen gear!",
              enemy: {
                name: "Camp Cutpurse",
                desc: "A nervous robber who bolted at your boots and crept back too bold.",
                hp: Math.round(s.hp * 0.9), ac: s.ac, atk: s.atk, dmg: s.dmg,
                xp: s.xp, gold: s.gp, items: ["health_potion"], flee: 4
              },
              choices: [{ t: "Claim the buried satchel under the flat slate!", to: 2 }]
            },
            4: {
              zone,
              title: "Doused Embers",
              text: "With the fire safely covered in loam, your party moves back onto the trail.",
              ending: { type: "true", title: "Left the Campfire", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "mossy_dawn_shrine",
      kind: "discovery",
      biomes: ["thornwood", "ruins"],
      icon: "☀️",
      title: "Mossy Dawn-Stone Shrine",
      subtitle: "Warm Gold Light in Forgotten Stone",
      propType: "shrine",
      propLabel: "Dawn Shrine",
      discoverLine: "Look at the gold glow pulsing in that old Dawn-stone!",
      companionCallout: "Captain, an untouched Dawn-shrine is glowing over here!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Roadside Shrine`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Sunbeams Through Ancient Moss",
              safeRetreat: true,
              text: "An ankle-deep basin surrounds a carved stone Sun-pillar, untouched by shadow. Golden warmth hums faintly along its weathered inscription.",
              choices: [
                {
                  t: "Clear the moss and speak the ancient Dawn Benediction etched around the plinth.",
                  badge: `Lore DC ${s.dc}`,
                  check: {
                    stat: "arcana",
                    skill: "Lore",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Sunlight bursts gently from the carved ring, knitting wounds and filling the basin with a Starlight Vial!",
                    failMsg: "You misread the weathered verse, receiving only a faint soothing warmth."
                  }
                },
                {
                  t: "Place 10 Gold coins upon the dry altar step and bow your head in respect.",
                  cost: 10,
                  badge: "10g Offering",
                  to: 2
                },
                { t: "Bow in passing and return to the road.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Grace of the Frontier Dawn",
              text: "Golden warmth restores +14 HP and +8 MP to your hero, and a luminous Starlight Vial & Elixir of Heroism gleam beside the basin!",
              onEnter: { healHp: 14, healMp: 8, items: ["starlight_vial", "elixir_heroism"] },
              ending: { type: "true", title: "Blessed at the Dawn-Stone", xp: s.xp, gold: 0, trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Faint Amber Spark",
              text: "A gentle pulse restores +6 HP and leaves a single Health Potion behind in the niche.",
              onEnter: { healHp: 6, items: ["health_potion"] },
              ending: { type: "true", title: "Rested at the Dawn-Stone", xp: Math.round(s.xp * 0.7), gold: 0, trophy: "" },
              choices: []
            },
            4: {
              zone,
              title: "Quiet Sunbeams",
              text: "The golden shimmer fades behind your shoulders as the party rejoins the path.",
              ending: { type: "true", title: "Passed the Shrine", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "fairy_mushroom_ring",
      kind: "discovery",
      biomes: ["thornwood"],
      icon: "🍄",
      title: "Luminous Toadstool Ring",
      subtitle: "Humming Turquoise Caps in the Shade",
      propType: "mushrooms",
      propLabel: "Glowcap Ring",
      discoverLine: "Those turquoise mushrooms are humming like tiny bells!",
      companionCallout: "Whoa—check out this glowing toadstool ring!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Thornwood Verge";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Fey Phenomenon`,
          difficulty: "Medium",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Dew-Lit Ring of Bells",
              safeRetreat: true,
              text: "Twenty glowing turquoise mushrooms form an unbroken circle over silvered grass. Faint laughter chimes whenever your footsteps draw close.",
              choices: [
                {
                  t: "Trim only the outer mature caps gently with a clean knife without breaking the ring.",
                  badge: `Herbalism DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Herbalism",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Luminous spores drift harmlessly into your pouch—two clean harvests plus a Mana Elixir!",
                    failMsg: "You snag a root-thread—indignant thorny sprites pop out of the grass!"
                  }
                },
                {
                  t: "Greet the unseen forest folk courteously and offer a cheerful road-ballad.",
                  badge: `Persuasion DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Persuasion",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Invisible applause chimes like glass! Silver coins and luminous vials appear neatly at the ring's center!",
                    failMsg: "A squeaky voice yells 'OFF-KEY!' before thorn-sprites rush out!"
                  }
                },
                { t: "Step around the circle carefully without disturbing a blade of grass.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Moon-Dew Harvest",
              text: `You gather rare Glowcap Spores, a Starlight Vial, a Mana Elixir, and ${s.gp} Gold left nestled in velvet moss.`,
              onEnter: { items: ["glowcap_spores", "starlight_vial", "mana_elixir"], gold: s.gp },
              ending: { type: "true", title: "Honored the Toadstool Ring", xp: s.xp, gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Offended Thorn-Sprites",
              text: "Shrill laughter echoes as spiky moss-clad sprites dive at your knees!",
              enemy: {
                name: "Ring-Guardian Thorn Sprites",
                desc: "Quick, prickly forest sprites fiercely protective of their spore circle.",
                hp: s.hp, ac: s.ac, atk: s.atk, dmg: s.dmg, vuln: ["fire"],
                xp: s.xp, gold: s.gp, items: ["glowcap_spores"], flee: 4
              },
              choices: [{ t: "Gather the remaining glowing spores after they scatter!", to: 2 }]
            },
            4: {
              zone,
              title: "Polite Distance",
              text: "The tiny chimes fade softly behind you as your boots return to dirt.",
              ending: { type: "true", title: "Skirted the Fey Ring", xp: Math.round(s.xp * 0.3), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "caged_owlbear_cub",
      kind: "discovery",
      biomes: ["thornwood", "cliffs"],
      icon: "🦉",
      title: "Poacher's Iron Cage",
      subtitle: "Soft Hoots Inside Rusty Bars",
      propType: "cage",
      propLabel: "Trapped Cage",
      discoverLine: "Easy—there's something trembling inside that iron trap cage!",
      companionCallout: "Listen! Something small is trapped in this poacher cage!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Creature Rescue`,
          difficulty: "Medium",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Wide Amber Eyes Through Rust",
              safeRetreat: true,
              text: "Hidden under cut pine boughs sits a heavy iron poacher cage. Inside, a downy owlbear cub blinks wide amber eyes and hoots softly whenever twigs snap nearby.",
              choices: [
                {
                  t: "Pick the heavy brass padlock quietly before the poachers—or its mother—return.",
                  badge: `Lockpicking DC ${s.dc}`,
                  check: {
                    stat: "agility",
                    skill: "Lockpicking",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "The gate swings wide silently! The cub bounds into the pines—and a huge shadow nudges an old adventurer's pack toward you in gratitude!",
                    failMsg: "CLANK! The snapped chain rings across the ridge—a furious Dire Owlbear Mother bursts through the trees!"
                  }
                },
                {
                  t: "Wrench the bent hinge pin out silently by steady leverage.",
                  badge: `Athletics DC ${s.dc}`,
                  check: {
                    stat: "might",
                    skill: "Athletics",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "With a dull pop, the door falls clear—the mother owlbear watches calmly from the pines and pushes a shiny satchel at your boots!",
                    failMsg: "Iron groans loudly—the panicked cub screeches, bringing its furious mother crashing down!"
                  }
                },
                { t: "Keep clear and let the woods settle.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "A Mother's Quiet Thanks",
              text: `The cub scurries to a towering feathered silhouette in the shadows. Before vanishing, the great beast nudges a torn poacher's pack toward your party: Elixir of Heroism, Health Potion, and ${s.gp} Gold!`,
              onEnter: { items: ["elixir_heroism", "health_potion"], gold: s.gp },
              ending: { type: "true", title: "Freed the Owlbear Cub", xp: Math.round(s.xp * 1.25), gold: Math.round(s.gp * 0.5), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Furious Dire Owlbear",
              text: "Feathers puffed twice her width, the towering mother owlbear charges—and you break the gate mid-clash so her cub escapes while you fight defensively!",
              enemy: {
                name: "Protective Dire Owlbear",
                desc: "A massive feathered forest apex beast defending her alarmed young.",
                hp: Math.round(s.hp * 1.15), ac: s.ac, atk: s.atk, dmg: s.dmg,
                xp: Math.round(s.xp * 1.3), gold: s.gp, items: ["greater_potion"], flee: 4
              },
              choices: [{ t: "Check the poachers' dropped gear beside the empty cage!", to: 2 }]
            },
            4: {
              zone,
              title: "Silent Retreat",
              text: "You back quietly up the trail before anything else investigates the trap.",
              ending: { type: "true", title: "Left the Cage Alone", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "mimic_strongbox",
      kind: "discovery",
      biomes: ["ruins", "cliffs", "thornwood"],
      icon: "🧰",
      title: "Gilded Strongbox in the Weeds",
      subtitle: "Suspiciously Spotless Brass Trim",
      propType: "chest",
      propLabel: "Gilded Chest",
      discoverLine: "Hold on... why is a spotless gold chest sitting right in the mud?",
      companionCallout: "Huh! Somebody dropped a fancy chest right here!",
      build(lv, mapName) {
        const s = scaleStats(lv, "hard");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Suspicious Treasure`,
          difficulty: "Hard",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Too Clean for the Mud",
              safeRetreat: true,
              text: "Unlike anything rusted by frontier rain, a heavy brass-trimmed chest gleams spotless amidst briars. Faint wetness glistens along the crack where the lid meets the base.",
              choices: [
                {
                  t: "Study the hinges and surrounding grass closely before laying a hand on it!",
                  badge: `Perception DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Perception",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Good grief—those brass rivets are blinking eyes! You catch the Roadside Mimic flat-footed AND spot a real pouch hidden behind it!",
                    failMsg: "You lean in too close—SLAP! A sticky violet tongue whips straight out of the keyhole!"
                  }
                },
                { t: "Flip the latch wide and claim the treasure!", to: 3 },
                { t: "Leave the uncanny strongbox right where it sits.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Outsmarted Mimic!",
              text: "Pinned cleanly before it can lunge, the surprised chest-beast shrieks and oozes away into the rocks—leaving behind the Greater Potion, Moonstone Shard, and genuine Gold Pouch caught in its previous meal!",
              onEnter: { items: ["greater_potion", "moonstone_shard"], gold: Math.round(s.gp * 1.25) },
              ending: { type: "true", title: "Outwitted the Roadside Mimic", xp: Math.round(s.xp * 1.3), gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Roadside Mimic!",
              text: "Wooden ribs crack open into rows of jagged ivory teeth as the chest springs off the mud on pseudopod limbs!",
              enemy: {
                name: "Roadside Chest-Mimic",
                desc: "A greedy ambush shapeshifter masquerading as lost merchant coin.",
                hp: s.hp, ac: s.ac, atk: s.atk, dmg: s.dmg, vuln: ["fire"],
                xp: Math.round(s.xp * 1.35), gold: Math.round(s.gp * 1.15), items: ["greater_potion", "moonstone_shard"], flee: 4
              },
              choices: [{ t: "Gather the coins & vials gleaming inside the defeated shapeshifter!", to: 2 }]
            },
            4: {
              zone,
              title: "Wise Caution",
              text: "As you walk away, you could swear the strongbox nudges an inch deeper into the weeds.",
              ending: { type: "true", title: "Avoided the Mimic", xp: Math.round(s.xp * 0.3), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "wounded_guild_courier",
      kind: "discovery",
      biomes: ["all"],
      icon: "📯",
      title: "Wounded Oakhaven Courier",
      subtitle: "Waving From a Fallen Log",
      propType: "npc_campfire",
      propLabel: "Injured Courier",
      npcName: "Wounded Guild Courier",
      npcImg: "images/tokens/human_ranger.png",
      discoverLine: "That's an Oakhaven Guild runner waving for help!",
      companionCallout: "Hey! An Oakhaven messenger's hurt over there!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Roadside Rescue`,
          difficulty: "Medium",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "A Torn Satchel & Arrow-Graze",
              safeRetreat: true,
              text: "\"Thank the Dawn!\" gasps Pip, a young Oakhaven dispatch rider clutching a bandaged shoulder beside a leather post-bag. \"Brigands clipped my boot-strap half a mile back—if you can bind this cleanly, take my spare bounty-coin!\"",
              choices: [
                {
                  t: "Clean the arrow-graze with herbs and splint his shoulder cleanly.",
                  badge: `Herbalism DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Herbalism",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Stanching the wound in moments, Pip grins weakly and presses his Guild pouch and extra Runed Shards into your palm!",
                    failMsg: "Voices shout down the trail—one of the brigand scouts caught up right as you wrap the bandage!"
                  }
                },
                {
                  t: "Listen for his pursuers and hide Pip swiftly off the trail.",
                  badge: `Survival DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Survival",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "You mask his trail with pine needles and escort him past the bend safely—he insists you keep his spare potion and bounty!",
                    failMsg: "A snapped twig gives away your position—a brigand hunter leaps down the bank!"
                  }
                },
                { t: "Share a quick nod and wish him luck on the road.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Guild Gratitude",
              text: `"Oakhaven owes you one, captain!" Pip salutes cheerfully after pressing ${s.gp} Gold, a Health Potion, and Runed Shards into your pack before limping homeward.`,
              onEnter: { items: ["health_potion", "runed_shards"], gold: s.gp },
              ending: { type: "true", title: "Aided the Guild Courier", xp: Math.round(s.xp * 1.15), gold: Math.round(s.gp * 0.5), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Pursuing Road-Stalker",
              text: "\"There's the runner!\" a scarred scout yells, lunging from the weeds while Pip ducks behind a boulder!",
              enemy: {
                name: "Brigand Bounty-Stalker",
                desc: "A ruthless courier-hunter trailing Oakhaven's dispatch bags.",
                hp: s.hp, ac: s.ac, atk: s.atk, dmg: s.dmg,
                xp: s.xp, gold: s.gp, items: ["health_potion"], flee: 4
              },
              choices: [{ t: "Check on Pip once the stalker drops!", to: 2 }]
            },
            4: {
              zone,
              title: "Safe Parting",
              text: "Pip tucks into a hollow log to wait until dark as you move onward.",
              ending: { type: "true", title: "Greeted the Courier", xp: Math.round(s.xp * 0.3), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "mysterious_peddler",
      kind: "discovery",
      biomes: ["all"],
      icon: "🏮",
      title: "Lantern-Draped Peddler",
      subtitle: "Odd Curios Along the Verge",
      propType: "lantern_cart",
      propLabel: "Road Peddler",
      npcName: "Lantern-Draped Peddler",
      npcImg: "images/tokens/merchants/lantern_draped_peddler_1.png",
      discoverLine: "Someone's hung brass lanterns all over a handcart right off the road!",
      companionCallout: "Wait—there's a strange lantern-peddler waving us over!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Wandering Tinker`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Tinkling Bottles & Velvet Parcels",
              safeRetreat: true,
              text: "\"Fine day for oddities!\" chuckles Old Marla beside a handcart festooned with brass lanterns. She lays out two waxed parcels—one genuine alchemist's draught, one dud—and winks: \"Test your eye or bargain fairly!\"",
              choices: [
                {
                  t: "Inspect the wax seals and swirl the vials against lantern-light.",
                  badge: `Perception DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Perception",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "\"Sharp eye!\" Marla beams and wraps the real Greater Potion and Moonstone Shard at no charge for impressing her!",
                    failMsg: "She chuckles gently as you pick the ginger-water sample—still good for a quick refresh (+8 HP) and a chuckle!"
                  }
                },
                {
                  t: "Trade trail stories and charm Marla into sharing her finest travel brew.",
                  badge: `Persuasion DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Persuasion",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Delighted by news from Oakhaven Square, Marla presses a Greater Potion and Alchemical Oil into your hands!",
                    failMsg: "Marla smiles crookedly and hands over a warm spiced tonic (+8 HP) instead."
                  }
                },
                { t: "Tip your hat politely and move down the road.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Peddler's Finest Curio",
              text: "Inside the crimson silk wrapper sit a Greater Potion, a Moonstone Shard, and Alchemical Oil!",
              onEnter: { items: ["greater_potion", "moonstone_shard", "alchemical_oil"], gold: Math.round(s.gp * 0.4) },
              ending: { type: "true", title: "Traded With Old Marla", xp: s.xp, gold: 0, trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Warm Spiced Road-Tea",
              text: "Even her consolation ginger-tonic restores +8 HP and clears your head, along with a Torch for the road ahead.",
              onEnter: { healHp: 8, items: ["torch"] },
              ending: { type: "true", title: "Met the Lantern Peddler", xp: Math.round(s.xp * 0.65), gold: 0, trophy: "" },
              choices: []
            },
            4: {
              zone,
              title: "Jangling Brass Behind",
              text: "Her brass lanterns sway gently like fireflies as you continue onward.",
              ending: { type: "true", title: "Waved to the Peddler", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "sunken_knight_remains",
      kind: "discovery",
      biomes: ["ruins", "thornwood"],
      icon: "🛡️",
      title: "Sunken Knight's Cairn",
      subtitle: "A Gauntleted Fist in the Moss",
      propType: "cairn",
      propLabel: "Knight's Cairn",
      discoverLine: "Look at the rusted shield half-buried in those stones...",
      companionCallout: "Wait—there's an old knight's shield jutting from that cairn!",
      build(lv, mapName) {
        const s = scaleStats(lv, "hard");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Forgotten Grave`,
          difficulty: "Hard",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "An Oath Unfinished",
              safeRetreat: true,
              text: "Beneath a weathered stone cairn sits a corroded silver crest-shield and an engraved pommel. Cold wind murmurs over the grave as faint frost gathers on your armor.",
              choices: [
                {
                  t: "Read the Oakhaven crest-motto aloud and offer the knight honorable release.",
                  badge: `Lore DC ${s.dc}`,
                  check: {
                    stat: "arcana",
                    skill: "Lore",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "A pale knightly figure inclines his helm in gratitude, fading peacefully while his cairn yields gold and sacred oils!",
                    failMsg: "Disturbed without proper rites, iron gauntlets clatter upright—the Restless Cairn-Knight draws his blade!"
                  }
                },
                { t: "Pull the tarnished iron belt-pouch free from the cairn stones.", to: 3 },
                { t: "Stand a moment in silent respect and leave the cairn whole.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Legacy of the Frontier Knight",
              text: `Resting cleanly beneath the split shield are an Elixir of Heroism, Iron Ore, Obsidian Dust, and ${s.gp} Gold in heavy antique sovereigns!`,
              onEnter: { items: ["elixir_heroism", "iron_ore", "obsidian_dust"], gold: s.gp },
              ending: { type: "true", title: "Honored the Fallen Knight", xp: Math.round(s.xp * 1.25), gold: Math.round(s.gp * 0.45), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Restless Cairn-Knight",
              text: "Frost-bound mail clangs up from the earth as a proud, grieving revenant raises his chipped greatsword!",
              enemy: {
                name: "Restless Cairn-Knight",
                desc: "An oath-bound spirit still guarding the old border roads of Oakhaven.",
                hp: s.hp, ac: s.ac, atk: s.atk, dmg: s.dmg, undead: true, resist: ["necrotic"], vuln: ["radiant"],
                xp: Math.round(s.xp * 1.3), gold: s.gp, items: ["iron_ore", "bone_dust"], flee: 4
              },
              choices: [{ t: "Claim the fallen knight's antique war-pouch!", to: 2 }]
            },
            4: {
              zone,
              title: "Peace Among the Stones",
              text: "The cold breeze warms as your party steps respectfully back onto the path.",
              ending: { type: "true", title: "Respected the Cairn", xp: Math.round(s.xp * 0.35), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "crumbling_wishing_well",
      kind: "discovery",
      biomes: ["ruins", "thornwood"],
      icon: "🪣",
      title: "Crumbling Moss-Well",
      subtitle: "Silver Chimes From Deep Below",
      propType: "well",
      propLabel: "Mossy Well",
      discoverLine: "Did you hear water chiming inside that old stone well?",
      companionCallout: "There's a mossy stone well over here—hear that chime?",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Ancient Wellspring`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Coins Gleaming in Clear Spring Water",
              safeRetreat: true,
              text: "Ivy spills over a low moss-covered well beside an ancient foundation. Down in the crystal spring below, sunken silver glints beside a rope-tangled iron bucket.",
              choices: [
                {
                  t: "Haul up the heavy sunken bucket slowly before the damp hemp snaps!",
                  badge: `Athletics DC ${s.dc}`,
                  check: {
                    stat: "might",
                    skill: "Athletics",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Up it comes! The iron pail clanks onto the coping filled with old silver, Moonstone Shard, and sealed oil!",
                    failMsg: "SNAP! The hemp parts with a splash—yet pure spring mist sprays upward, refreshing your stamina (+8 HP)!"
                  }
                },
                {
                  t: "Toss 5 Gold into the spring and trace the Old Wellspring Blessing.",
                  cost: 5,
                  badge: `Lore DC ${s.dc} (5g)`,
                  check: {
                    stat: "arcana",
                    skill: "Lore",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Your coin sinks in turquoise ripples as the well-spirit rises softly, crowning the rim with potions and crystal!",
                    failMsg: "Your coin lands softly; cool spring mist leaves your brow wonderfully refreshed (+8 HP)."
                  }
                },
                { t: "Drink a quick palmful of cool water (+5 HP) and move on.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Wellspring Bounty",
              text: `You gather ${s.gp} Gold in tarnished silver, a Mana Elixir, a Health Potion, and a shimmering Moonstone Shard!`,
              onEnter: { items: ["mana_elixir", "health_potion", "moonstone_shard"], gold: s.gp },
              ending: { type: "true", title: "Claimed the Wellspring Cache", xp: s.xp, gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Cooling Spring Mist",
              text: "Crystal-clean well water restores +8 HP and +5 MP, and you scrape a handful of Sea Salt from the dry stone lip.",
              onEnter: { healHp: 8, healMp: 5, items: ["sea_salt"] },
              ending: { type: "true", title: "Refreshed at the Moss-Well", xp: Math.round(s.xp * 0.65), gold: 0, trophy: "" },
              choices: []
            },
            4: {
              zone,
              title: "Clear Refreshment",
              text: "A quick sip of pure frontier spring water eases your steps (+5 HP) as you set back out.",
              onEnter: { healHp: 5 },
              ending: { type: "true", title: "Drank From the Well", xp: Math.round(s.xp * 0.3), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "hollow_oak_stash",
      kind: "discovery",
      biomes: ["thornwood"],
      icon: "🕳️",
      title: "Smuggler's Hollow Oak",
      subtitle: "Chalk Thief-Marks on Ancient Bark",
      propType: "hollow_tree",
      propLabel: "Hollow Oak",
      discoverLine: "Look at the thief-marks carved beside that dark hollow!",
      companionCallout: "Hey! Someone carved chalk marks by that hollow oak!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Thornwood";
        const snareDmg = Math.max(3, 3 + Math.floor(s.level * 0.6));
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Thief Cache`,
          difficulty: "Medium",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Hooks in the Knot-Hole",
              safeRetreat: true,
              text: "Three slanted chalk lines—the old Border-Runner mark for 'Live Dead-Drop'—sit below a black hollow in an enormous oak. Faint metal wire gleams inside the dark slot.",
              choices: [
                {
                  t: "Slip slender tools inside to unhook the razor-wire snare safely.",
                  badge: `Lockpicking DC ${s.dc}`,
                  check: {
                    stat: "agility",
                    skill: "Lockpicking",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Pinched cleanly aside! Your hand lifts a heavy oiled canvas parcel right out of the hollow!",
                    failMsg: "TWANG! A barbed fish-hook wire snaps across your sleeve before you yank the bag free!"
                  }
                },
                {
                  t: "Probe quietly in the dark bark using thieves' cant spacing.",
                  badge: `Stealth DC ${s.dc}`,
                  check: {
                    stat: "agility",
                    skill: "Stealth",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Deft fingers slide past the trigger-cord and pull out the runner's entire bundle!",
                    failMsg: "The taut cord snaps against your knuckles—still, you hook the strap of the bag!"
                  }
                },
                { t: "Leave the border-runners' tree untouched.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Clean Drop Extraction",
              text: `Wrapped inside greased leather rest Shadow Essence, a Health Potion, Phoenix Tonic, and ${s.gp} Gold!`,
              onEnter: { items: ["shadow_essence", "health_potion", "phoenix_tonic"], gold: s.gp },
              ending: { type: "true", title: "Emptied the Hollow Oak", xp: Math.round(s.xp * 1.15), gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Barbed Wire & Salvage",
              text: `Despite a nasty scratch (-${snareDmg} HP), you drag out Shadow Essence and ${Math.round(s.gp * 0.75)} Gold from the knot-hole.`,
              onEnter: { dmg: snareDmg, items: ["shadow_essence", "health_potion"], gold: Math.round(s.gp * 0.75) },
              ending: { type: "true", title: "Braved the Snared Oak", xp: Math.round(s.xp * 0.9), gold: 0, trophy: "" },
              choices: []
            },
            4: {
              zone,
              title: "Marked Bark",
              text: "Let the smugglers keep their wires. You move along beneath the green canopy.",
              ending: { type: "true", title: "Left the Hollow Oak", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "whispering_scarecrow",
      kind: "discovery",
      biomes: ["thornwood", "ruins"],
      icon: "🎃",
      title: "Tattered Crossroads Scarecrow",
      subtitle: "Lantern Swaying Against the Wind",
      propType: "scarecrow",
      propLabel: "Odd Scarecrow",
      discoverLine: "Wait... why is that scarecrow lantern swaying against the wind?",
      companionCallout: "Hold up—that crossroads scarecrow just twitched!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Eerie Landmark`,
          difficulty: "Medium",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Straw Coat & Brass Lantern",
              safeRetreat: true,
              text: "Bound to a crooked ash post stands a tattered scarecrow wearing an old watchman's coat and cradling a brass oil lantern. Inside its stuffed vest pocket peeks the corner of an Oakhaven wax seal.",
              choices: [
                {
                  t: "Inspect the stitching and lantern handle carefully before pulling the coat open.",
                  badge: `Perception DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Perception",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "You spot a bound blight-twig inside its sleeve and pin it cleanly before extracting the watchman's valuables!",
                    failMsg: "The straw ribs twist violently—a Blight-Straw Effigy rips free of the post!"
                  }
                },
                {
                  t: "Snarl a sharp command and smash the ash post flat before anything animates!",
                  badge: `Intimidation DC ${s.dc}`,
                  check: {
                    stat: "might",
                    skill: "Intimidation",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "One decisive strike drops the lantern intact and spills the watchman's sealed stash into the grass!",
                    failMsg: "Green sap flares inside the straw chest as the Effigy drops down fighting!"
                  }
                },
                { t: "Keep a careful berth around the post.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Watchman's Brass & Runes",
              text: `Beneath the wool coat sit a fine brass Torch, Runed Shards, a Greater Potion, and ${s.gp} Gold.`,
              onEnter: { items: ["torch", "runed_shards", "greater_potion"], gold: s.gp },
              ending: { type: "true", title: "Searched the Crossroads Effigy", xp: s.xp, gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Blight-Straw Effigy",
              text: "Dry reeds hiss as wicked briar-claws burst from the coat sleeves!",
              enemy: {
                name: "Blight-Straw Effigy",
                desc: "A cursed border scarecrow woven around a dark Thornwood sprig.",
                hp: s.hp, ac: s.ac, atk: s.atk, dmg: s.dmg, vuln: ["fire"],
                xp: Math.round(s.xp * 1.25), gold: s.gp, items: ["torch", "runed_shards"], flee: 4
              },
              choices: [{ t: "Retrieve the watchman's stash from the fallen coat!", to: 2 }]
            },
            4: {
              zone,
              title: "Quiet Crossroads",
              text: "The brass lantern clicks once in the mist behind you as you step back onto the trail.",
              ending: { type: "true", title: "Left the Scarecrow", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "washed_up_sea_barrel",
      kind: "discovery",
      biomes: ["cliffs"],
      icon: "🛢️",
      title: "Barnacled Sea-Barrel",
      subtitle: "Wax-Sealed Merchant Cask",
      propType: "barrel",
      propLabel: "Sea-Cask",
      discoverLine: "Look at that wax-sealed merchant barrel wedged in the rocks!",
      companionCallout: "Captain, a sealed cargo cask washed up right over here!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Saltfang Cliffs";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Coastal Salvage`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Pitch, Hoops & Ruby Sea Brine",
              safeRetreat: true,
              text: "Wedged firmly between coastal shale rocks lies a tar-sealed oak ship's barrel stamped with an old Silverharbor Guild anchor. Heavy liquid sloshes behind thick iron hoops.",
              choices: [
                {
                  t: "Tap the swollen oak bung cleanly using smart leverage without shattering glass inside.",
                  badge: `Tinkering DC ${s.dc}`,
                  check: {
                    stat: "arcana",
                    skill: "Tinkering",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "With a crisp pop, the oak head lifts whole—revealing wax-dipped medicine bottles cushioned in cork!",
                    failMsg: "A swollen stave snaps suddenly, pinching your wrist and waking a giant coastal pincer-crab underneath!"
                  }
                },
                {
                  t: "Shoulder the cask up onto flat rock and pry an iron hoop free!",
                  badge: `Athletics DC ${s.dc}`,
                  check: {
                    stat: "might",
                    skill: "Athletics",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "IRON GROANS! You lift off the top intact, uncovering untouched cargo vials and silver!",
                    failMsg: "Heavy kelp gives way beneath the barrel—revealing a snapping Tide-Crusher Crab beneath it!"
                  }
                },
                { t: "Leave the heavy cask wedged in the surf.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Dry Merchant Cargo",
              text: `Nestled in dry cork shavings sit a Greater Potion, Sea Salt, Alchemical Oil, and ${s.gp} Gold in coastal trade coin!`,
              onEnter: { items: ["greater_potion", "sea_salt", "alchemical_oil"], gold: s.gp },
              ending: { type: "true", title: "Salvaged the Sea-Cask", xp: s.xp, gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Shell-Armored Tide-Crusher",
              text: "Spiny slate legs surge out from under the tilted cask as a cliff crab clacks massive pincers!",
              enemy: {
                name: "Rock-Back Tide-Crusher",
                desc: "A jagged-shelled coastal crab sheltering under drifted timber.",
                hp: s.hp, ac: s.ac + 1, atk: s.atk, dmg: s.dmg, vuln: ["lightning"],
                xp: Math.round(s.xp * 1.15), gold: s.gp, items: ["sea_salt"], flee: 4
              },
              choices: [{ t: "Crack open the barrel top and claim the corked cargo!", to: 2 }]
            },
            4: {
              zone,
              title: "Left to the Surf",
              text: "Spray cools your boots as you climb back toward the dry cliff path.",
              ending: { type: "true", title: "Left the Sea-Barrel", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "runic_ley_monolith",
      kind: "discovery",
      biomes: ["ruins", "cliffs"],
      icon: "🔷",
      title: "Humming Ley-Stone Monolith",
      subtitle: "Blue Sparks Along Carved Stone",
      propType: "monolith",
      propLabel: "Ley Monolith",
      discoverLine: "Feel the air humming? That carved pillar is shedding sparks!",
      companionCallout: "Careful—that rune-stone's pulsing with bright blue sparks!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Oakhaven Outskirts";
        const shockDmg = Math.max(3, 3 + Math.floor(s.level * 0.65));
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Arcane Node`,
          difficulty: "Medium",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "Cracked Crystal & Loose Shards",
              safeRetreat: true,
              text: "Azure lightning trails up the spiral grooves of a split boundary stone. Around its base lie loose crystallized shards—still fizzing with unstable arcane static.",
              choices: [
                {
                  t: "Trace the grounding rune sequence cleanly before gathering the crystal shards.",
                  badge: `Lore DC ${s.dc}`,
                  check: {
                    stat: "arcana",
                    skill: "Lore",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "The arcs dim into a soothing indigo hum (+12 MP) as you lift free Runed Shards and a Moonstone cleanly!",
                    failMsg: "ZAP! A sharp blue spark leaps across your knuckles before you pull clear with one crystal shard!"
                  }
                },
                {
                  t: "Ground the brass copper-cap at the stone's foot to discharge static safely.",
                  badge: `Tinkering DC ${s.dc}`,
                  check: {
                    stat: "arcana",
                    skill: "Tinkering",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Clean contact drains the excess current (+12 MP) and frees every loose shard undamaged!",
                    failMsg: "Arcane static bites back sharply before the stone falls quiet!"
                  }
                },
                { t: "Step well clear of the humming monolith.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Harmonized Ley-Harvest",
              text: "Pure spirit resonance restores +12 MP and +6 HP as you pocket Runed Shards, a Moonstone Shard, and a Mana Elixir!",
              onEnter: { healMp: 12, healHp: 6, items: ["runed_shards", "moonstone_shard", "mana_elixir"] },
              ending: { type: "true", title: "Grounded the Ley-Monolith", xp: Math.round(s.xp * 1.15), gold: Math.round(s.gp * 0.3), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Arcane Discharge",
              text: `An angry spark jolts your arm (-${shockDmg} HP) before the pillar dims—still yielding Runed Shards from the soot.`,
              onEnter: { dmg: shockDmg, items: ["runed_shards"] },
              ending: { type: "true", title: "Braved the Ley-Sparks", xp: Math.round(s.xp * 0.8), gold: 0, trophy: "" },
              choices: []
            },
            4: {
              zone,
              title: "Static Behind",
              text: "The hair on your neck settles down as your party puts distance between yourselves and the stone.",
              ending: { type: "true", title: "Bypassed the Monolith", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "goblin_gambling_stump",
      kind: "discovery",
      biomes: ["all"],
      icon: "🎲",
      title: "Goblin Dice-Stump",
      subtitle: "Bone Dice & Forgotten Coin-Pot",
      propType: "stump",
      propLabel: "Dice Stump",
      discoverLine: "Haha—some goblins bolted mid-dice game and left the pot!",
      companionCallout: "Look! Bone dice and a silver pot left right on that stump!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Roadside Humor`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              title: "A Half-Eaten Pie & Tarnished Goblet",
              safeRetreat: true,
              text: "Carved knuckle-bone dice lie frozen mid-roll on a wide flat tree stump beside a dented silver goblet, two clinking coin heaps, and three half-chewed blackberry pies. Whatever spooked the players happened seconds ago.",
              choices: [
                {
                  t: "Check which way the small clawed prints fled so you can scoop the pot cleanly!",
                  badge: `Tracking DC ${s.dc}`,
                  check: {
                    stat: "spirit",
                    skill: "Tracking",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "They sprinted straight south toward the creek! You pocket the entire dice-pot cleanly without a soul noticing!",
                    failMsg: "\"HEY! DAT'S MY BET!\" screeches a bold goblin sneaker springing from behind the stump!"
                  }
                },
                {
                  t: "Slip quietly around the stump to snatch the coin-pot and potions unseen.",
                  badge: `Stealth DC ${s.dc}`,
                  check: {
                    stat: "agility",
                    skill: "Stealth",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "Quick hands clear the stump silently—leaving only the blackberry pie behind for the goblins!",
                    failMsg: "A tin cup clatters off the bark—an angry goblin sore-loser leaps from the ferns!"
                  }
                },
                { t: "Roll the bone dice once for luck and move along.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Winner Takes the Pot",
              text: `The forgotten wager yields ${Math.round(s.gp * 1.2)} Gold in mixed copper and silver, a Health Potion, and Bone Dust!`,
              onEnter: { items: ["health_potion", "bone_dust"], gold: Math.round(s.gp * 1.2) },
              ending: { type: "true", title: "Swept the Goblin Dice-Pot", xp: s.xp, gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Sore-Loser Goblin Gambler",
              text: "Waving a stolen skillet and jagged shiv, a furious goblin bursts back to protect his lucky dice!",
              enemy: {
                name: "Sore-Loser Goblin Gambler",
                desc: "A pint-sized brawler convinced his pair of bone sixes was about to pay out.",
                hp: Math.round(s.hp * 0.9), ac: s.ac, atk: s.atk, dmg: s.dmg,
                xp: s.xp, gold: s.gp, items: ["health_potion", "bone_dust"], flee: 4
              },
              choices: [{ t: "Sweep up the dice-pot and goblet from the stump!", to: 2 }]
            },
            4: {
              zone,
              title: "Double Sixes!",
              text: "Both bone dice tumble up gleaming sixes—lifting your party's spirits (+4 HP, +4 MP) as you walk away grinning.",
              onEnter: { healHp: 4, healMp: 4 },
              ending: { type: "true", title: "Rolled the Goblin Dice", xp: Math.round(s.xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    // ==================== 12 NIGHT-ONLY ATTACK ENCOUNTERS ====================
    {
      id: "night_shadow_stalkers",
      kind: "ambush",
      nightOnly: true,
      biomes: ["all"],
      icon: "🌑",
      title: "Midnight River Shadow Stalkers",
      subtitle: "Living Silhouettes Out of Darkness",
      tellType: "shadow",
      enemyName: "Midnight Shadow Stalkers",
      leaderName: "Umbral Alpha",
      leaderIcon: "🌑",
      minionIcon: "👤",
      leaderImg: "images/monsters/custom/black_river_shadow_stalkers.jpg",
      minionImg: "images/monsters/custom/black_river_shadow_stalkers.jpg",
      count: 4,
      cry: "Only cold ink whispers from your campfire's blind side...",
      companionReaction: "Our shadows are detaching from the stones!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          undead: true,
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Encircled by Living Shadows!",
          intro: "Lantern-light shrinks inward as razor-winged silhouettes slither along the dew-wet grass and rise straight out of the dark.",
          enemyDesc: "Nocturnal umbral predators that hunt exclusively after sundown along quiet roads.",
          combatText: "Four shadow stalkers materialize inside your perimeter with frost-cold claws raised!",
          victoryText: "The stalkers unravel into harmless mist under your steel, leaving crystallized shadow essence behind.",
          drops: ["shadow_essence", "mana_elixir"],
          rewardItems: ["shadow_essence", "camping_kit_uncommon"],
          parley: {
            label: "Hold a burning brand high and scatter glowing embers across the dark.",
            stat: "spirit",
            skill: "Arcana",
            dc: 12,
            passMsg: "Bright embers drive half the shade-pack screeching back into the trees!",
            failMsg: "The shadows swallow the sparks whole and surge forward!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_bloodmoon_wolves",
      kind: "ambush",
      nightOnly: true,
      biomes: ["thornwood", "ruins"],
      icon: "🐺",
      title: "Moon-Crazed Blight Wolf Pack",
      subtitle: "Nocturnal Howlers on the Scent",
      tellType: "rustle",
      enemyName: "Bloodmoon Blight Wolves",
      leaderName: "Moon-Fang Alpha",
      leaderIcon: "🐺",
      minionIcon: "🐾",
      leaderImg: "images/monsters/custom/blight_wolves.jpg",
      minionImg: "images/monsters/custom/blight_wolves.jpg",
      count: 5,
      cry: "GRR-HOOOOWL! Crimson eyes ring the brush in a tightening circle!",
      companionReaction: "Wolves at midnight—they're closing all sides!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Prowling Pack in the Moonlight!",
          intro: "Haunting howls answer one another across the night air until gaunt timber-wolves padded in briar-rot burst from the dark.",
          enemyDesc: "Night-hunting blight wolves bold enough to raid armed camps once the sun sets.",
          combatText: "Moon-Fang Alpha snaps its jaws as starving wolves leap through the darkness!",
          victoryText: "The broken pack flees whimpering into the pines, abandoning a gnawed courier's camp-pack.",
          drops: ["health_potion", "camping_kit_common"],
          rewardItems: ["health_potion", "glowcap_spores"],
          parley: {
            label: "Meet the alpha's yellow gaze and bark a sharp hunter's challenge.",
            stat: "spirit",
            skill: "Survival",
            dc: 11,
            passMsg: "Startled by your nerve, two younger wolves bolt back down the draw!",
            failMsg: "The pack bares bloodstained fangs and charges!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_camazotz_bats",
      kind: "ambush",
      nightOnly: true,
      biomes: ["all"],
      icon: "🦇",
      title: "Camazotz Nightwing Swarm",
      subtitle: "Screaming Wings from the Starless Sky",
      tellType: "wings",
      enemyName: "Camazotz Nightwing Swarm",
      leaderName: "Bloodwing Matriarch",
      leaderIcon: "🦇",
      minionIcon: "🦇",
      leaderImg: "images/monsters/encounters/camazotz_bat_swarm.webp",
      minionImg: "images/monsters/encounters/camazotz_bat_swarm.webp",
      count: 6,
      cry: "SKREEE-CHIK! Leathery wings blot out the stars overhead!",
      companionReaction: "Watch the sky—giant bats diving straight at our necks!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Diving Under the Night Canopy!",
          intro: "A cold gust and high-pitched chittering descend from above as oversized nightwing bats spiral down toward warm blood.",
          enemyDesc: "Subterranean killer bats that leave their caves strictly between dusk and dawn.",
          combatText: "The Bloodwing Matriarch screeches and her swarm swoops down into melee range!",
          victoryText: "Tattered wings scatter across the road, revealing a silver locket tangled in one beast's talons.",
          drops: ["silver_signet", "mana_elixir"],
          rewardItems: ["silver_signet", "health_potion"],
          parley: {
            label: "Crack a torch-spark thunderously against iron to scramble their echo-sense.",
            stat: "agility",
            skill: "Tinkering",
            dc: 11,
            passMsg: "Deafened by the metallic ring, half the swarm reels blindly into the treetops!",
            failMsg: "They bank sharply beneath the sparks and dive!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_wisp_stalkers",
      kind: "ambush",
      nightOnly: true,
      biomes: ["ruins", "thornwood"],
      icon: "🕯️",
      title: "Ash-Bound Wisp Stalkers",
      subtitle: "Deceptive Lanterns on the Midnight Trail",
      tellType: "glow",
      enemyName: "Ash-Bound Wisp Stalkers",
      leaderName: "Cinder-Will Lantern",
      leaderIcon: "🕯️",
      minionIcon: "✨",
      leaderImg: "images/monsters/encounters/ash_bound_wisp_stalkers.webp",
      minionImg: "images/monsters/encounters/ash_bound_wisp_stalkers.webp",
      count: 4,
      cry: "Bobbing pale flames hiss suddenly into searing blue arcs!",
      companionReaction: "Those aren't traveler's lanterns—they're hunting us!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          undead: true,
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Ghost-Lights Close the Trap!",
          intro: "Three distant blue lights drift silently into camp like helpful road-beacons before flaring with freezing corpse-fire.",
          enemyDesc: "Spectral ash-wisps bound to lure weary midnight travelers into ambushes.",
          combatText: "The wisp cluster crackles with necrotic frost and darts straight toward your heart!",
          victoryText: "Their cold flames gutter out, leaving glowing runed shards resting in the scorched turf.",
          drops: ["runed_shards", "mana_elixir"],
          rewardItems: ["runed_shards", "torch"],
          parley: {
            label: "Trace a ward-sigil and command the spectral lights to keep their distance.",
            stat: "arcana",
            skill: "Arcana",
            dc: 12,
            passMsg: "Your ward fractures their ring, dispersing several lesser sparks!",
            failMsg: "The wisps siphon your incantation and whip forward!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_eclipse_fiends",
      kind: "ambush",
      nightOnly: true,
      biomes: ["all"],
      icon: "😈",
      title: "Eclipse Shadow Fiends",
      subtitle: "Horned Stalkers of the Starless Hour",
      tellType: "shadow",
      enemyName: "Eclipse Shadow Fiends",
      leaderName: "Vesper Gore-Horn",
      leaderIcon: "😈",
      minionIcon: "🦇",
      leaderImg: "images/monsters/custom/eclipse_shadow_fiends.jpg",
      minionImg: "images/monsters/custom/eclipse_shadow_fiends.jpg",
      count: 4,
      cry: "\"Sunlight's dead, little mortals—and your camp belongs to the Void!\"",
      companionReaction: "Night-fiends! Keep back to back!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Ambushed by Shadow Fiends!",
          intro: "Brimstone chills the midnight breeze as clawed fiends step out of long shadows cast by dying embers.",
          enemyDesc: "Lower-plane ambushers barred by daylight who cross over once midnight falls.",
          combatText: "Vesper Gore-Horn laughs with black teeth as shadow-imps lunge across your bedrolls!",
          victoryText: "Banished in curling violet smoke, the fiends drop a scorched expedition satchel and mana vials.",
          drops: ["shadow_essence", "camping_kit_rare"],
          rewardItems: ["shadow_essence", "greater_potion"],
          parley: {
            label: "Invoke the Dawn Ward loudly to sear their night-bound senses.",
            stat: "spirit",
            skill: "Lore",
            dc: 13,
            passMsg: "Two lesser imps shriek and dissolve from the sacred resonance!",
            failMsg: "The horned brute sneers through the prayer and rushes in!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_barrow_hounds",
      kind: "ambush",
      nightOnly: true,
      biomes: ["ruins", "cliffs"],
      icon: "💀",
      title: "Cairn-Bound Barrow Hounds",
      subtitle: "Grave-Beasts Prowling After Dark",
      tellType: "bone",
      enemyName: "Cairn Barrow Hounds",
      leaderName: "Marrow-Jaw",
      leaderIcon: "💀",
      minionIcon: "🦴",
      leaderImg: "images/monsters/encounters/cairn_bound_barrow_hounds.webp",
      minionImg: "images/monsters/encounters/cairn_bound_barrow_hounds.webp",
      count: 4,
      cry: "Dry ribs rattle louder than thunder as grave-hounds burst over the ridge!",
      companionReaction: "Skeletal hounds—up from the barrow mounds!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          undead: true,
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Prowlers from an Old Barrow!",
          intro: "Pale moonlight catches hollow eye-sockets and iron collars as undead hounds sprint silently across ancient cairns.",
          enemyDesc: "Nocturnal skeletal guardians that patrol ruined roads until sunrise returns them below ground.",
          combatText: "Marrow-Jaw lowers its horned skull and leads the grave-pack at a dead sprint!",
          victoryText: "Bleached bones collapse into still dust beside an intact iron-buckled supply pouch.",
          drops: ["bone_dust", "health_potion"],
          rewardItems: ["bone_dust", "silver_signet"],
          parley: {
            label: "Hurl a handful of salt crystals into their path with a stern rebuke.",
            stat: "spirit",
            skill: "Perception",
            dc: 11,
            passMsg: "Consecrated salt splinters the flank runners, leaving only Marrow-Jaw!",
            failMsg: "They clear the salt line in a single bone-clattering bound!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_cutthroat_watch",
      kind: "ambush",
      nightOnly: true,
      biomes: ["all"],
      icon: "🗡️",
      title: "Black-Banner Night Cutthroats",
      subtitle: "Smugglers Eliminating Witnesses",
      tellType: "tracks",
      enemyName: "Black-Banner Night Watch",
      leaderName: "Shade-Captain Krell",
      leaderIcon: "🖤",
      minionIcon: "🗡️",
      leaderImg: "images/monsters/custom/black_banner_cutthroats.jpg",
      minionImg: "images/monsters/custom/black_banner_cutthroats.jpg",
      count: 4,
      cry: "\"Bad luck, sleepers—we own this stretch of road till sunup!\"",
      companionReaction: "Hooded bandits in black cloaks—all around us!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Nighttime Highway Raid!",
          intro: "Hooded figures wearing soot-stained cloaks drop from roadside boulders, crossbows leveled straight at your throats.",
          enemyDesc: "Nocturnal cutthroats and night-smugglers who ambush sleepy patrols only under cover of darkness.",
          combatText: "Shade-Captain Krell whistles sharply and four black-banner thugs rush in!",
          victoryText: "Their captain drops a heavy coin purse and a spare bedroll kit as his crew scatters.",
          drops: ["camping_kit_common", "torch"],
          rewardItems: ["camping_kit_uncommon", "alchemist_bomb"],
          parley: {
            label: "Flip your blade coolly and bluff that Oakhaven's night patrol is right behind you.",
            stat: "luck",
            skill: "Persuasion",
            dc: 12,
            passMsg: "Two jittery lookouts bolt for the treeline, leaving Krell outnumbered!",
            failMsg: "Krell spits in the dirt: \"No patrols out this late. Gut 'em!\""
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_dusk_shades",
      kind: "ambush",
      nightOnly: true,
      biomes: ["cliffs", "ruins"],
      icon: "👻",
      title: "Midnight Wailing Shades",
      subtitle: "Frosted Apparitions in the Dark",
      tellType: "mist",
      enemyName: "Midnight Wailing Shades",
      leaderName: "Drowned Banshee",
      leaderIcon: "👻",
      minionIcon: "💨",
      leaderImg: "images/monsters/custom/drowned_thyrdun_shades.jpg",
      minionImg: "images/monsters/custom/drowned_thyrdun_shades.jpg",
      count: 4,
      cry: "A chill breath snuffs half the sparks as pale ghosts close in!",
      companionReaction: "Spirits rising out of the night mist!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          undead: true,
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Haunted by Midnight Mist!",
          intro: "Thick silver fog coils strangely uphill in the dark, carrying frozen wails and reaching spectral hands.",
          enemyDesc: "Restless drowned shades bound to prowl cliffs and fen-roads after sunset.",
          combatText: "Frost-crusted specters phase through the darkness straight at your throat!",
          victoryText: "Morning wind sighs cleanly again as luminous sea-salt and mana vials drop onto the stones.",
          drops: ["sea_salt", "mana_elixir"],
          rewardItems: ["sea_salt", "greater_potion"],
          parley: {
            label: "Speak the old Mariner's Benediction to calm the restless spirits.",
            stat: "spirit",
            skill: "Lore",
            dc: 12,
            passMsg: "Several weeping ghosts bow their heads and fade back into the fog!",
            failMsg: "A piercing shriek shatters the night air as they lunge!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_forest_shadows",
      kind: "ambush",
      nightOnly: true,
      biomes: ["thornwood"],
      icon: "🌲",
      title: "Deepwood Night Lurkers",
      subtitle: "Sylvan Horrors Beneath Starlight",
      tellType: "shadow",
      enemyName: "Deepwood Night Lurkers",
      leaderName: "Thorn-Wraith",
      leaderIcon: "🌲",
      minionIcon: "🌑",
      leaderImg: "images/monsters/custom/caragorn_s_forest_shadows.jpg",
      minionImg: "images/monsters/custom/caragorn_s_forest_shadows.jpg",
      count: 4,
      cry: "Creaking oak-roots twist apart as violet eyes open inside every trunk!",
      companionReaction: "The trees themselves are swarming in the dark!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "The Woods Awaken at Midnight!",
          intro: "No night-bird sings; only whispering shadow-stalks step cleanly out of the ancient oaks.",
          enemyDesc: "Ancient nocturnal wood-spirits fiercely hostile toward fires and trespassers after dark.",
          combatText: "Thorn-Wraith sweeps razor shadow-boughs around your party!",
          victoryText: "Moonlight filters peacefully down again atop rare spores and an abandoned camp bundle.",
          drops: ["glowcap_spores", "camping_kit_uncommon"],
          rewardItems: ["glowcap_spores", "antidote"],
          parley: {
            label: "Cover your flame briefly and offer silent forest-kin respect.",
            stat: "spirit",
            skill: "Survival",
            dc: 12,
            passMsg: "Half the shadowy watchers sink back into the bark in stern truce!",
            failMsg: "Bitter briars whip around your boots!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_broken_ghasts",
      kind: "ambush",
      nightOnly: true,
      biomes: ["ruins", "thornwood"],
      icon: "🧟",
      title: "Night-Stalking Crypt Ghasts",
      subtitle: "Flesh-Eaters Hunting in the Dark",
      tellType: "bone",
      enemyName: "Crypt Ghast Stalkers",
      leaderName: "Pale Rot-Claw",
      leaderIcon: "🧟",
      minionIcon: "💀",
      leaderImg: "images/monsters/custom/broken_vault_ghasts.jpg",
      minionImg: "images/monsters/custom/broken_vault_ghasts.jpg",
      count: 4,
      cry: "Guttural rasps echo from behind three ruins walls as gaunt claws lunge!",
      companionReaction: "Ghasts creeping up in the dark—guard the flanks!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "medium",
          undead: true,
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Nocturnal Ghast Raid!",
          intro: "The rancid chill of open tombs sweeps across the dark road just before crouching ghasts spring onto the path.",
          enemyDesc: "Sunlight-fearing crypt ghasts that roam freely between midnight and dawn.",
          combatText: "Pale Rot-Claw vaults over broken masonry with paralysis-dripping talons!",
          victoryText: "The ghasts crumble beneath your blows, uncovering a sealed expedition pouch.",
          drops: ["bone_dust", "antidote"],
          rewardItems: ["antidote", "jeweled_goblet"],
          parley: {
            label: "Snap an alchemical flare-spark straight at their sun-shy eyes.",
            stat: "agility",
            skill: "Stealth",
            dc: 11,
            passMsg: "Blinded by the flash, two screeching ghasts tumble blindly off the road!",
            failMsg: "They shield their eyes and tackle forward in a frenzy!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_frost_stalker",
      kind: "ambush",
      nightOnly: true,
      biomes: ["cliffs"],
      icon: "❄️",
      title: "Frostfang Night Prowler",
      subtitle: "Apex Predator of the Freezing Night",
      tellType: "beast",
      enemyName: "Frostfang Prowler Pack",
      leaderName: "Frostfang",
      leaderIcon: "❄️",
      minionIcon: "🐺",
      leaderImg: "images/monsters/encounters/frostfang.webp",
      minionImg: "images/monsters/encounters/frostfang.webp",
      count: 3,
      cry: "Frost-clouds billow in the dark as huge saber-jawed beasts drop from the ledge!",
      companionReaction: "Frost-beasts overhead—stay out of those jaws!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Sub-Zero Night Stalker!",
          intro: "Your breath freezes white in an instant while ice-crusted winter prowlers stalk down the midnight crags.",
          enemyDesc: "Ravenous cold-night predators that sleep in ice caves by day and hunt only under the stars.",
          combatText: "Frostfang bellows cold mist and leaps straight toward your party!",
          victoryText: "The mountain night settles into calm hush around gleaming shards and warm pelts.",
          drops: ["runed_shards", "greater_potion"],
          rewardItems: ["runed_shards", "camping_kit_rare"],
          parley: {
            label: "Hurl burning embers into the wind to spook the ridge ambushers.",
            stat: "might",
            skill: "Athletics",
            dc: 12,
            passMsg: "Sparks whip into the beasts' eyes, driving off the lesser ridge-runners!",
            failMsg: "The alpha shakes off the cinders and charges through!"
          }
        }, lv, mapName);
      }
    },
    {
      id: "night_dusk_priestess",
      kind: "ambush",
      nightOnly: true,
      biomes: ["all"],
      icon: "🌙",
      title: "Moon-Coven Night Zealots",
      subtitle: "Midnight Rite Interrupted",
      tellType: "glow",
      enemyName: "Moon-Coven Night Zealots",
      leaderName: "Dusk-Binder Nyra",
      leaderIcon: "🌙",
      minionIcon: "🕯️",
      leaderImg: "images/monsters/custom/dusk_priestess_nyra.jpg",
      minionImg: "images/monsters/custom/dusk_priestess_nyra.jpg",
      count: 4,
      cry: "\"Silver moon claims midnight's trespassers—bind their shadows!\"",
      companionReaction: "Dark-moon zealots closing in around us!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "hard",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Midnight Moon-Coven Ambush!",
          intro: "Violet chanting swells out of nowhere as hooded acolytes in crescent-moon masks encircle your road.",
          enemyDesc: "Fanatical night-cultists conducting secret lunar rituals only during midnight hours.",
          combatText: "Dusk-Binder Nyra raises an orb of lunar flame as acolytes rush in from every side!",
          victoryText: "Their dark circle breaks, leaving lunar runed shards and an enchanted camp kit behind.",
          drops: ["mana_elixir", "runed_shards"],
          rewardItems: ["mana_elixir", "camping_kit_very_rare"],
          parley: {
            label: "Disrupt their lunar cadence with a counter-incantation.",
            stat: "arcana",
            skill: "Arcana",
            dc: 13,
            passMsg: "Half the acolytes stagger back clutching their ringing temples!",
            failMsg: "Nyra snaps her fingers and dark bolts erupt around you!"
          }
        }, lv, mapName);
      }
    },
    // =========================================================================
    // LIVING WORLD ROAD EVENTS (10 NEW BESPOKE ON-MAP ENCOUNTERS)
    // =========================================================================
    {
      id: "bandit_campfire_watch",
      kind: "ambush",
      livingMode: "camp_stealth",
      propType: "bandit_camp",
      survivalDc: 12,
      hoverLabel: "🔥 Bandit Campfire — Sneak or Click to Ambush",
      biomes: ["all"],
      icon: "🔥",
      title: "Bandits by the Campfire",
      subtitle: "Roadside Watch-Camp",
      tellType: "campfire",
      enemyName: "Red-Sash Brigand",
      leaderName: "Cinder-Eye Gareth",
      leaderIcon: "🗡️",
      minionIcon: "🏹",
      leaderImg: "images/monsters/encounters/vane.webp",
      minionImg: "images/monsters/encounters/goblin_chief.webp",
      count: 3,
      cry: "\"INTRUDERS! Kick the coals and take 'em!\"",
      companionReaction: "Bandits around a campfire—stay low or hit 'em hard!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id, title: this.title, tier: "medium",
          enemyName: this.enemyName, leaderName: this.leaderName, cry: this.cry,
          sceneHeading: "Bandits Around the Campfire",
          intro: "Smoke curls from a crackling ring of logs where three brigands roast stolen rations beside a canvas tent.",
          enemyDesc: "Roadside brigands resting beside a hot fire with stolen merchant pouches piled beside them.",
          combatText: "Steel flashes orange in the firelight as Cinder-Eye Gareth kicks over the cookpot and charges!",
          victoryText: "The brigands fall beside their dying fire, leaving a full coin-sack and trail supplies.",
          drops: ["health_potion", "camping_kit_common"],
          rewardItems: ["health_potion", "mana_elixir"]
        }, lv, mapName);
      }
    },
    {
      id: "traveling_road_merchant",
      kind: "discovery",
      livingMode: "road_merchant",
      propType: "merchant_cart",
      dynamicRoad: true,
      merchantName: "Corwin the Road-Peddler",
      merchantImg: "images/tokens/merchants/corwin_1.png",
      hoverLabel: "🛒 Traveling Merchant — Click to Trade",
      biomes: ["all"],
      icon: "🛒",
      title: "Traveling Road Merchant",
      subtitle: "Roadside Caravan Trader",
      discoverLine: "A cheerful peddler rolls a lantern-lit cart down the road!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Traveling Trader`,
          difficulty: "Easy", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 2,
          pages: {
            1: { zone, safeRetreat: true, title: "Corwin's Rolling Cart", text: "Corwin reins in his creaking handcart with a broad grin: \"Fresh tonics, spare camp kits, and road-forged steel!\"", choices: [{ t: "Thank him and continue onward", to: 2 }] },
            2: { zone, title: "Fair Roads Ahead", text: "Corwin tips his hat and rolls cheerfully down the trail, humming an old market tune.", ending: { type: "true", title: "Roadside Encounter", xp: 10, gold: 0, trophy: "" }, choices: [] }
          }
        };
      }
    },
    {
      id: "merchant_bandit_ambush",
      kind: "ambush",
      livingMode: "merchant_ambush",
      propType: "merchant_cart",
      dynamicRoad: true,
      survivalDc: 12,
      merchantName: "Merchant Halric",
      merchantImg: "images/tokens/merchants/halric_1.png",
      hoverLabel: "⚔️ Bandits Attacking a Merchant!",
      biomes: ["all"],
      icon: "⚔️",
      title: "Merchant Ambush on the Road",
      subtitle: "Timed Roadside Rescue",
      enemyName: "Highway Cutthroat",
      leaderName: "Rask the Collector",
      leaderIcon: "🗡️",
      minionIcon: "🔪",
      leaderImg: "images/monsters/encounters/vane.webp",
      minionImg: "images/monsters/encounters/goblin_chief.webp",
      count: 3,
      cry: "\"Hand over the strongbox, old man!\"",
      companionReaction: "They're jumping a merchant—move in fast!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id, title: this.title, tier: "medium",
          enemyName: this.enemyName, leaderName: this.leaderName, cry: this.cry,
          sceneHeading: "Roadside Bandit Ambush!",
          intro: "Steel rings against a merchant's cart wheel as hooded cutthroats surround the terrified trader!",
          enemyDesc: "Ruthless highway cutthroats determined to crack the merchant's iron strongbox.",
          combatText: "Rask snarls and signals his crew to swarm you beside the overturned caravan cart!",
          victoryText: "The road falls quiet once more as the last cutthroat drops into the dust.",
          drops: ["health_potion", "iron_ore"],
          rewardItems: ["health_potion", "camping_kit_uncommon"]
        }, lv, mapName);
      }
    },
    {
      id: "wandering_pilgrim_shrine",
      kind: "discovery",
      livingMode: "living_discovery",
      propType: "pilgrim_shrine",
      npcName: "Sister Elena",
      npcImg: "images/tokens/human_cleric.png",
      hoverLabel: "⛩️ Dawn Pilgrim Shrine",
      biomes: ["all"],
      icon: "⛩️",
      title: "Wandering Pilgrim Shrine",
      subtitle: "Candlelit Wayside Blessing",
      discoverLine: "Warm candlelight flickers around a traveling Dawn pilgrim.",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Wayside Shrine`,
          difficulty: "Easy", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 3,
          pages: {
            1: {
              zone,
              safeRetreat: true,
              title: "Dawn Pilgrim's Rest",
              text: "Sister Elena kneels beside three golden candles set on a mossy stone plinth. \"The road bites deep, travelers. Share a quiet prayer or drop a tithe for the shrine?\"",
              choices: [
                { t: "Accept her healing blessing (Restore HP & MP)", to: 2 },
                { t: "Light a traveler's candle and leave a small offering (Extra blessing & tonic)", to: 3 }
              ]
            },
            2: { zone, title: "Warmth of Dawn", text: "A gentle golden glow mends bruises and steadies your spirit for the road ahead.", onEnter: { healHp: 14, healMp: 8 }, ending: { type: "true", title: "Blessed on the Trail", xp: s.xp, gold: 0, trophy: "" }, choices: [] },
            3: { zone, title: "A Generous Tithe", text: "Elena presses a blessed tonic into your palm: \"May dawn light every turn.\"", onEnter: { healHp: 22, healMp: 12, items: ["health_potion"] }, ending: { type: "true", title: "Shrine Benefactor", xp: Math.round(s.xp * 1.6), gold: 18, trophy: "" }, choices: [] }
          }
        };
      }
    },
    {
      id: "rival_adventurer_camp",
      kind: "discovery",
      livingMode: "living_discovery",
      propType: "npc_campfire",
      npcName: "Warden Talia",
      npcImg: "images/tokens/human_ranger.png",
      hoverLabel: "🏕️ Friendly Adventurer Camp",
      biomes: ["all"],
      icon: "🏕️",
      title: "Rival Adventurer Camp",
      subtitle: "Fellow Travelers by the Fire",
      discoverLine: "Friendly rangers wave us toward their campfire!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Campfire Allies`,
          difficulty: "Easy", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 3,
          pages: {
            1: {
              zone,
              safeRetreat: true,
              title: "Hot Stew & Trail Tales",
              text: "Warden Talia lifts her mug beside a crackling fire. \"Sit a spell! We've got fresh stew, spare bandages, and word on what's prowling ahead.\"",
              choices: [
                { t: "Share rations and rest by the fire (+HP/+MP)", to: 2 },
                { t: "Swap skirmish tips and spar briefly (+XP, Coin & Elixir)", to: 3 }
              ]
            },
            2: { zone, title: "Well Fed & Warmed", text: "You trade stories until the embers dim and leave refreshed.", onEnter: { healHp: 16, healMp: 8 }, ending: { type: "true", title: "Campfire Kinship", xp: s.xp, gold: 10, trophy: "" }, choices: [] },
            3: { zone, title: "Friendly Bout", text: "After a brisk wooden-blade bout, Talia tosses you a spare elixir with a laugh.", onEnter: { items: ["mana_elixir"] }, ending: { type: "true", title: "Sharper Steel", xp: Math.round(s.xp * 1.8), gold: 22, trophy: "" }, choices: [] }
          }
        };
      }
    },
    {
      id: "escaped_prison_wagon",
      kind: "ambush",
      livingMode: "merchant_ambush",
      propType: "prison_wagon",
      dynamicRoad: true,
      survivalDc: 12,
      merchantName: "Sergeant Bramwell",
      merchantImg: "images/tokens/human_warrior.png",
      hoverLabel: "⛓️ Escaped Cutthroats at Prison Wagon!",
      biomes: ["all"],
      icon: "⛓️",
      title: "Broken Prison Wagon",
      subtitle: "Timed Watch Rescue",
      enemyName: "Escaped Cutthroat",
      leaderName: "Maddox the Knave",
      leaderIcon: "⛓️",
      minionIcon: "🔪",
      leaderImg: "images/monsters/encounters/vane.webp",
      minionImg: "images/monsters/encounters/goblin_chief.webp",
      count: 3,
      cry: "\"Break the chains and silence the guard!\"",
      companionReaction: "Prison wagon down—help that guard before it's too late!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id, title: this.title, tier: "medium",
          enemyName: this.enemyName, leaderName: this.leaderName, cry: this.cry,
          sceneHeading: "Prison Wagon Breakout!",
          intro: "Iron bars lie bent beside a splintered wheel as shackled convicts swarm a wounded watch-sergeant!",
          enemyDesc: "Desperate escaped criminals armed with stolen iron chains and jagged shivs.",
          combatText: "Maddox swings a heavy length of manacle-chain and leaps toward you!",
          victoryText: "The escaped convicts yield in the mud as the iron wagon sits quiet once more.",
          drops: ["health_potion", "iron_ore"],
          rewardItems: ["health_potion", "mana_elixir"]
        }, lv, mapName);
      }
    },
    {
      id: "bounty_hunter_patrol",
      kind: "discovery",
      livingMode: "living_discovery",
      propType: "bounty_camp",
      npcName: "Tracker Dorn",
      npcImg: "images/tokens/human_rogue.png",
      hoverLabel: "🧭 Bounty Hunter Camp",
      biomes: ["all"],
      icon: "🧭",
      title: "Bounty Hunter's Camp",
      subtitle: "Tracks & Trail Supplies",
      discoverLine: "A grizzled bounty tracker kneels by an expedition tent.",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Ranger Trackers`,
          difficulty: "Easy", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 3,
          pages: {
            1: {
              zone,
              safeRetreat: true,
              title: "Cold Steel & Fresh Prints",
              text: "Tracker Dorn lays a weathered leather map flat by the tent flap. \"Monster hunters, eh? I've got spare vials and fresh bounty coin if you're heading deeper.\"",
              choices: [
                { t: "Trade trail notes for a spare potion & XP", to: 2 },
                { t: "Claim his unclaimed bounty pouch & camp kit", to: 3 }
              ]
            },
            2: { zone, title: "Marked on the Chart", text: "Dorn sketches the safest ridges on your map and hands you a tonic.", onEnter: { items: ["health_potion"] }, ending: { type: "true", title: "Tracker's Counsel", xp: Math.round(s.xp * 1.5), gold: 16, trophy: "" }, choices: [] },
            3: { zone, title: "Shared Spoils", text: "\"Rather you take this spare camp kit than leave it for the crows.\"", onEnter: { items: ["camping_kit_common"] }, ending: { type: "true", title: "Bounty Split", xp: s.xp, gold: 28, trophy: "" }, choices: [] }
          }
        };
      }
    },
    {
      id: "alchemist_boiling_kettle",
      kind: "discovery",
      livingMode: "living_discovery",
      propType: "cauldron",
      npcName: "Hedge-Alchemist Pip",
      npcImg: "images/tokens/dwarf_arcanist.png",
      hoverLabel: "🧪 Bubbling Alchemy Kettle",
      biomes: ["all"],
      icon: "🧪",
      title: "Alchemist's Boiling Kettle",
      subtitle: "Roadside Brew & Elixirs",
      discoverLine: "Emerald steam rises from a bubbling iron cauldron!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Roadside Alchemy`,
          difficulty: "Easy", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 3,
          pages: {
            1: {
              zone,
              safeRetreat: true,
              title: "Steam & Emerald Bubbles",
              text: "A soot-smudged dwarf stirs a humming kettle over glowing embers. \"Test my wild-root draught—either restores you to fighting trim or tickles your ears!\"",
              choices: [
                { t: "Taste a careful spoonful of the emerald brew", to: 2 },
                { t: "Help bottle the batch for two fresh tonics", to: 3 }
              ]
            },
            2: { zone, title: "Crisp & Invigorating!", text: "Minty warmth floods your limbs, erasing every ache!", onEnter: { healHp: 20, healMp: 12 }, ending: { type: "true", title: "Wild-Root Vigor", xp: Math.round(s.xp * 1.3), gold: 12, trophy: "" }, choices: [] },
            3: { zone, title: "Bottled & Sealed", text: "Pip grins and tucks two freshly corked vials into your pack.", onEnter: { items: ["health_potion", "mana_elixir"] }, ending: { type: "true", title: "Alchemist's Thanks", xp: Math.round(s.xp * 1.4), gold: 18, trophy: "" }, choices: [] }
          }
        };
      }
    },
    {
      id: "dire_wolf_carcass_feast",
      kind: "ambush",
      livingMode: "camp_stealth",
      propType: "wolf_feast",
      survivalDc: 12,
      hoverLabel: "🐺 Feeding Wolf Pack — Sneak Carefully",
      biomes: ["thornwood", "cliffs", "all"],
      icon: "🐺",
      title: "Wolves at the Kill",
      subtitle: "Prowling Pack Encounter",
      enemyName: "Dire Stalker",
      leaderName: "Ash-Jaw Alpha",
      leaderIcon: "🐺",
      minionIcon: "🐺",
      leaderImg: "images/monsters/encounters/frostfang.webp",
      minionImg: "images/monsters/encounters/frostfang.webp",
      count: 3,
      cry: "\"*Grrrrr—SNARL!*\"",
      companionReaction: "Wolves feeding just ahead—don't make a sound!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id, title: this.title, tier: "medium",
          enemyName: this.enemyName, leaderName: this.leaderName, cry: this.cry,
          sceneHeading: "Feeding Wolf Pack!",
          intro: "Three gaunt wolves tear at a fallen stag beside the trail, ears twitching at every breeze.",
          enemyDesc: "Fierce dire wolves fiercely guarding their fresh kill.",
          combatText: "Ash-Jaw Alpha drops low with hackles raised and lunges across the bloodied leaves!",
          victoryText: "The pack scatters into the trees, leaving fine pelts and a hunter's satchel nearby.",
          drops: ["health_potion"],
          rewardItems: ["health_potion", "mana_elixir"]
        }, lv, mapName);
      }
    },
    {
      id: "smuggler_lantern_drop",
      kind: "ambush",
      livingMode: "camp_stealth",
      propType: "smuggler_crates",
      survivalDc: 13,
      hoverLabel: "🕯️ Smuggler Lantern Drop — Sneak or Ambush",
      biomes: ["all"],
      icon: "🕯️",
      title: "Smuggler Lantern Drop",
      subtitle: "Contraband Stash Watch",
      enemyName: "Lantern Smuggler",
      leaderName: "Dock-Boss Vex",
      leaderIcon: "🗡️",
      minionIcon: "🕯️",
      leaderImg: "images/monsters/encounters/vane.webp",
      minionImg: "images/monsters/encounters/goblin_chief.webp",
      count: 3,
      cry: "\"Kill the lantern—no witnesses!\"",
      companionReaction: "Smugglers exchanging crates by lantern-light!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id, title: this.title, tier: "hard",
          enemyName: this.enemyName, leaderName: this.leaderName, cry: this.cry,
          sceneHeading: "Smuggler Contraband Drop!",
          intro: "Hooded couriers crouch beside wax-sealed crates as a brass shutter-lantern blinks twice across the trail.",
          enemyDesc: "Well-paid black-market smugglers carrying contraband steel and coin.",
          combatText: "Dock-Boss Vex kicks the lantern sideways and draws twin curved blades!",
          victoryText: "The smugglers flee empty-handed, leaving their sealed coin-chest behind!",
          drops: ["health_potion", "mana_elixir"],
          rewardItems: ["camping_kit_uncommon", "health_potion"]
        }, lv, mapName);
      }
    },
    {
      id: "tinker_clockwork_stall",
      kind: "discovery",
      livingMode: "living_discovery",
      propType: "tinker_bench",
      npcName: "Brass-Hand Garrick",
      npcImg: "images/tokens/gearforged_arcanist.png",
      hoverLabel: "⚙️ Clockwork Tinker Bench — Inspect",
      biomes: ["all"],
      icon: "⚙️",
      title: "Roadside Clockwork Stall",
      subtitle: "Spinning Gears & Warm Lantern",
      discoverLine: "Brass gears click and hum on a roadside tinker's bench!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Traveling Tinker`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 4,
          pages: {
            1: {
              zone,
              safeRetreat: true,
              title: "Whirring Brass by the Road",
              text: "A riveted gearforged artificer leans over a portable timber bench studded with humming brass cogs and a glowing yellow oil-lamp. \"Spring slipped on my spare field-lantern—lend a steady hand and I'll share what it powers!\"",
              choices: [
                {
                  t: "Help realign the brass mainspring with steady fingers.",
                  badge: `Tinkering DC ${s.dc}`,
                  check: {
                    stat: "arcana",
                    skill: "Tinkering",
                    dc: s.dc,
                    pass: 2,
                    fail: 3,
                    passMsg: "With a crisp chime, every cog locks smoothly into place!",
                    failMsg: "A coiled spring pings free, though Garrick still catches it laughing."
                  }
                },
                { t: "Trade trail stories for spare iron ore and a quick blade-honing.", to: 3 },
                { t: "Wish the tinker safe roads and press onward.", to: 4 }
              ]
            },
            2: {
              zone,
              title: "Precision Tuned!",
              text: "Garrick's optic lens glows bright amber. \"Masterwork timing! Take these runed shards and a fine oil flask for your kit.\"",
              onEnter: { items: ["runed_shards", "alchemical_oil"], gold: Math.round(s.gp * 0.9) },
              ending: { type: "true", title: "Master Tinker's Helper", xp: Math.round(s.xp * 1.5), gold: Math.round(s.gp * 0.4), trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Honed Steel & Salvage",
              text: "Garrick passes a whetstone across your edge and tosses a bundle of Iron Ore and a Health Potion into your pack.",
              onEnter: { items: ["iron_ore", "health_potion"], gold: Math.round(s.gp * 0.5) },
              ending: { type: "true", title: "Roadside Tune-Up", xp: s.xp, gold: 12, trophy: "" },
              choices: []
            },
            4: {
              zone,
              title: "Clicking Into the Distance",
              text: "You leave the tinker happily whistling beside his spinning gears and continue down the road.",
              ending: { type: "true", title: "Passed the Tinker's Bench", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "goblin_tolls_bridge",
      kind: "ambush",
      livingMode: "camp_stealth",
      propType: "goblin_camp",
      survivalDc: 11,
      hoverLabel: "👺 Goblin Toll-Fire — Sneak or Ambush",
      biomes: ["thornwood", "ruins", "all"],
      icon: "👺",
      title: "Goblin Toll-Fire",
      subtitle: "Lantern-Lit Roadblock",
      tellType: "campfire",
      enemyName: "Goblin Toll-Scrapper",
      leaderName: "Toll-Boss Nib",
      leaderIcon: "👑",
      minionIcon: "👺",
      leaderImg: "images/monsters/encounters/goblin_chief.webp",
      minionImg: "images/monsters/encounters/goblin_ambusher.webp",
      count: 4,
      cry: "\"NO SHINY, NO PASS! TOOT THE HORN, BOYS!\"",
      companionReaction: "Goblins set up a toll-fire across the trail—stay low!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id,
          title: this.title,
          tier: "easy",
          enemyName: this.enemyName,
          leaderName: this.leaderName,
          cry: this.cry,
          sceneHeading: "Crooked Toll-Fire on the Trail!",
          intro: "Four grin-toothed goblins huddle beside a spitting campfire and a crooked rope-pole barrier, shaking rusty tin cups for 'king's tax.'",
          enemyDesc: "Cheeky goblin toll-collectors armed with notched cleavers and stolen brass whistles.",
          combatText: "Toll-Boss Nib blows a shrill tin horn and scrambles forward with his scrappers!",
          victoryText: "The toll-crew bolts into the weeds, leaving a sack of mismatched coins and spare potions beside their cookfire.",
          drops: ["health_potion", "iron_ore"],
          rewardItems: ["health_potion", "alchemical_oil"],
          parley: {
            label: "Flash a heavy coin purse while bluffing a royal road-inspector badge!",
            stat: "spirit",
            skill: "Persuasion",
            dc: 10,
            passMsg: "Three scrappers shriek 'INSPECTOR!' and dive into the ferns, leaving Nib trembling alone!",
            failMsg: "Nib bites the air and yells: 'INSPECTORS PAY DOUBLE!'"
          }
        }, lv, mapName);
      }
    },
    {
      id: "stranded_minstrel_campfire",
      kind: "discovery",
      livingMode: "living_discovery",
      propType: "minstrel_camp",
      npcName: "Lyra the Road-Minstrel",
      npcImg: "images/tokens/elf_bard.png",
      hoverLabel: "🎶 Minstrel's Campfire — Listen to a Ballad",
      biomes: ["all"],
      icon: "🎶",
      title: "Stranded Minstrel's Campfire",
      subtitle: "Evening Ballad by the Embers",
      discoverLine: "Sweet lute notes drift from a cozy campfire ahead!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Oakhaven Outskirts";
        return {
          id: "_wilderness_encounter",
          title: this.title,
          subtitle: `${zone} • Roadside Ballad`,
          difficulty: "Easy",
          recommendedLevel: s.level,
          isRandomEncounter: true,
          isOutskirtsRandom: true,
          randomEncounterId: this.id,
          totalPages: 3,
          pages: {
            1: {
              zone,
              safeRetreat: true,
              title: "A Song Beneath the Leaves",
              text: "Beside a warm crackling fire, an elf bard gently tunes a cedar lute while golden notes seem to hang in the air. \"Ah, friendly boots! Sit a spell—a ballad mends sore feet faster than salve, or I can trade a bit of trail rumor for a smile.\"",
              choices: [
                { t: "Rest by the fire and listen to Lyra's healing ballad (+HP & +MP)", to: 2 },
                { t: "Hum along and ask about forgotten caches nearby (+XP, Coin & Elixir)", to: 3 }
              ]
            },
            2: {
              zone,
              title: "Restored by Melody",
              text: "Warm chords rise with the woodsmoke, easing tired shoulders and steadying your mind for the miles ahead.",
              onEnter: { healHp: 18, healMp: 14 },
              ending: { type: "true", title: "Ballad of the Trail", xp: s.xp, gold: 10, trophy: "" },
              choices: []
            },
            3: {
              zone,
              title: "Chorus of Old Coins",
              text: "Delighted by your company, Lyra points out a loose cairn stone packed with traveling silver and hands you a Mana Elixir.",
              onEnter: { items: ["mana_elixir", "health_potion"], gold: Math.round(s.gp * 0.85) },
              ending: { type: "true", title: "Minstrel's Patron", xp: Math.round(s.xp * 1.5), gold: 16, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    // =========================================================================
    // 8 FLAGSHIP BIOME-SPECIFIC MULTI-PROP DIORAMA ENCOUNTERS
    // =========================================================================
    {
      id: "fortune_teller_wagon_camp",
      kind: "discovery",
      livingMode: "living_discovery",
      nortariaBiomes: ["emerald_heartland", "highland_moors"],
      biomes: ["thornwood", "ruins"],
      propType: "tarot_rug",
      extraProps: [
        { propType: "pilgrim_signpost", dx: -0.82, dy: -0.32, scale: 0.76 },
        { propType: "noble_carriage", dx: 0.85, dy: 0.25, scale: 0.80 }
      ],
      npcName: "Madame Vespera",
      npcImg: "images/tokens/human_bard.png",
      hoverLabel: "🔮 Fortune-Teller's Camp — Draw a Card",
      icon: "🔮",
      title: "Madame Vespera's Tarot Camp",
      subtitle: "Velvet Rug & Lantern Crossroads",
      discoverLine: "Lantern light glints off a crimson tarot rug beside a broken gilded carriage wheel!",
      build(lv, mapName) {
        const s = scaleStats(lv, "easy");
        const zone = mapName || "Emerald Heartland";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Crossroads Oracle`,
          difficulty: "Easy", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 4,
          pages: {
            1: {
              zone, safeRetreat: true, title: "Three Cards on Crimson Velvet",
              text: "Beneath a lantern-lit pilgrim post beside a stranded noble wheel, a bright-eyed seer spreads gilded cards around a humming crystal orb. \"Care for a reading, road-walker? The road ahead favors bold hands—or keen eyes.\"",
              choices: [
                {
                  t: "Read the celestial arcana in her crystal orb",
                  badge: `Arcana DC ${s.dc}`,
                  check: { stat: "arcana", skill: "Arcana", dc: s.dc, pass: 2, fail: 3, passMsg: "The orb blazes warm gold!", failMsg: "The mist clouds briefly, yet she smiles kindly." }
                },
                { t: "Ask for a safe fortune and resting charm", to: 3 },
                { t: "Offer a coin and continue down the road", to: 4 }
              ]
            },
            2: {
              zone, title: "The Gilded Star Card",
              text: "\"Fortune shines bright upon your banner!\" Vespera presses a vial of Mana Elixir and bright runed shards into your palm, restoring spirit across the party.",
              onEnter: { healMp: 16, items: ["mana_elixir", "runed_shards"], gold: Math.round(s.gp * 1.1) },
              ending: { type: "true", title: "Oracle's Blessing", xp: Math.round(s.xp * 1.5), gold: 18, trophy: "" },
              choices: []
            },
            3: {
              zone, title: "The Traveler's Lantern",
              text: "She hands you a warm road tonic and advises you where smugglers bury loose coin behind the next bend.",
              onEnter: { healHp: 14, item: "health_potion", gold: Math.round(s.gp * 0.65) },
              ending: { type: "true", title: "Crossroads Reading", xp: s.xp, gold: 10, trophy: "" },
              choices: []
            },
            4: {
              zone, title: "Back on the Road",
              text: "You bid Madame Vespera safe travels beneath her swaying lantern post.",
              ending: { type: "true", title: "Passed the Oracle Camp", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "elderwood_druid_glade",
      kind: "discovery",
      livingMode: "living_discovery",
      nortariaBiomes: ["sylvan_canopy"],
      biomes: ["thornwood"],
      propType: "druid_circle",
      extraProps: [
        { propType: "fairy_pool", dx: 0.86, dy: -0.28, scale: 0.82 },
        { propType: "griffon_nest", dx: -0.84, dy: 0.30, scale: 0.80 }
      ],
      hoverLabel: "🦌 Druid Circle & Fairy Pool — Inspect the Glade",
      icon: "🦌",
      title: "Elderwood Antler Circle",
      subtitle: "Sylvan Sanctuary & Griffon Nest",
      discoverLine: "Wildflowers and pale stag antlers ring a sunlit fairy pool beneath a huge feathered nest!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Sylvan Canopy";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Sylvan Glade`,
          difficulty: "Medium", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 4,
          pages: {
            1: {
              zone, safeRetreat: true, title: "Antlers, Blossoms & Crystal Dew",
              text: "Mossy standing stones laced with ferns and shed stag antlers frame a shimmering teal fairy pool. Nearby sits a massive twig-and-feather nest cradling speckled pale-blue eggs.",
              choices: [
                {
                  t: "Tend the fairy pool's blossoms and harvest glowing herbs",
                  badge: `Herbalism DC ${s.dc}`,
                  check: { stat: "spirit", skill: "Herbalism", dc: s.dc, pass: 2, fail: 3, passMsg: "The glade warms with emerald light!", failMsg: "The fairy pool stays quiet, yet the air still restores you." }
                },
                {
                  t: "Trace the carved druid runes along the antler ring",
                  badge: `Arcana DC ${s.dc}`,
                  check: { stat: "arcana", skill: "Arcana", dc: s.dc, pass: 2, fail: 3, passMsg: "The ancient circle hums in harmony!", failMsg: "Dew flickers off the stones as you step gently back." }
                },
                { t: "Leave the sacred nest undisturbed", to: 4 }
              ]
            },
            2: {
              zone, title: "Blessing of the Elderwood",
              text: "Radiant mist curls from the pool, renewing health and mana across your party and leaving glowcap spores beside a crystal mana elixir!",
              onEnter: { healHp: 22, healMp: 18, items: ["glowcap_spores", "mana_elixir"], gold: Math.round(s.gp * 0.9) },
              ending: { type: "true", title: "Guardian of the Glade", xp: Math.round(s.xp * 1.55), gold: 18, trophy: "" },
              choices: []
            },
            3: {
              zone, title: "Quiet Woodland Grace",
              text: "Though the deeper enchantment slumbers, fresh spring water and stray shed down ease tired shoulders.",
              onEnter: { healHp: 14, item: "health_potion" },
              ending: { type: "true", title: "Rested by the Antler Ring", xp: s.xp, gold: 8, trophy: "" },
              choices: []
            },
            4: {
              zone, title: "Silent Trail",
              text: "Respecting the nesting griffon mother, you step softly back beneath the elderwood canopy.",
              ending: { type: "true", title: "Passed the Sacred Glade", xp: Math.round(s.xp * 0.3), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "witch_bog_fetish_camp",
      kind: "ambush",
      livingMode: "camp_stealth",
      nortariaBiomes: ["shadowfen"],
      biomes: ["ruins"],
      propType: "witch_totem",
      extraProps: [
        { propType: "bog_pit", dx: 0.84, dy: 0.26, scale: 0.84 },
        { propType: "cauldron", dx: -0.78, dy: -0.28, scale: 0.82 }
      ],
      survivalDc: 12,
      hoverLabel: "🦴 Bog-Witch Totem — Sneak or Ambush",
      icon: "🦴",
      title: "Bog-Witch's Fetish Camp",
      subtitle: "Bubbling Mire & Bone Totem",
      tellType: "campfire",
      enemyName: "Fen-Hex Covenite",
      leaderName: "Bog-Hag Morwen",
      leaderIcon: "🧙",
      minionIcon: "🐍",
      leaderImg: "images/monsters/encounters/vane.webp",
      minionImg: "images/monsters/encounters/goblin_chief.webp",
      count: 3,
      cry: "\"Fresh marrow for the emerald pot! Stir it faster, girls!\"",
      companionReaction: "Bone fetishes swaying over a bubbling cauldron—watch your step!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id, title: this.title, tier: "medium",
          enemyName: this.enemyName, leaderName: this.leaderName, cry: this.cry,
          sceneHeading: "Cackling Around the Bog-Gas Kettle!",
          intro: "Hanging driftwood-and-bone fetishes clatter above a bubbling emerald bog pit while hooded covenites feed bitter moss into a cast-iron cauldron.",
          enemyDesc: "Swamp hex-casters wielding jagged bone staves and reeking venom flasks.",
          combatText: "Bog-Hag Morwen splashes boiling emerald brew onto the reeds and lunges!",
          victoryText: "With the coven routed, you skim glowing spores, alchemical oil, and wet pilgrim coin from beside the cauldron.",
          drops: ["glowcap_spores", "alchemical_oil"],
          rewardItems: ["glowcap_spores", "mana_elixir"],
          parley: {
            label: "Offer bright sea-salt as a rare swamp-warding reagent to buy safe passage!",
            stat: "spirit", skill: "Persuasion", dc: 11,
            passMsg: "Morwen's acolytes scramble back in superstitious awe as you scatter glistening salt across the mud!",
            failMsg: "Morwen shrieks: 'SALT?! TAKE THEIR SKIN!'"
          }
        }, lv, mapName);
      }
    },
    {
      id: "smuggler_shipwreck_beacon",
      kind: "ambush",
      livingMode: "camp_stealth",
      nortariaBiomes: ["highland_moors"],
      biomes: ["cliffs", "ruins"],
      propType: "coastal_brazier",
      extraProps: [
        { propType: "shipwreck_ribs", dx: -0.88, dy: 0.28, scale: 0.88 },
        { propType: "treasure_dig", dx: 0.86, dy: -0.26, scale: 0.80 }
      ],
      survivalDc: 12,
      hoverLabel: "🔥 Wreckers' Signal Beacon — Sneak or Ambush",
      icon: "🔥",
      title: "Wreckers' Shipwreck Beacon",
      subtitle: "False Coastal Signal Fire",
      tellType: "campfire",
      enemyName: "Cliffside Wrecker",
      leaderName: "Captain Corvus",
      leaderIcon: "⚓",
      minionIcon: "🗡️",
      leaderImg: "images/monsters/encounters/vane.webp",
      minionImg: "images/monsters/encounters/goblin_chief.webp",
      count: 3,
      cry: "\"Put the lantern back on the hull—no witnesses on the shingle!\"",
      companionReaction: "That stone beacon is luring ships onto those bleached ribs!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id, title: this.title, tier: "medium",
          enemyName: this.enemyName, leaderName: this.leaderName, cry: this.cry,
          sceneHeading: "False Beacon Above the Shipwreck!",
          intro: "Beside a bleached timber wreck and freshly dug sand pit, ruthless Highland wreckers stoke a tarred stone signal brazier to lure merchant hulls ashore.",
          enemyDesc: "Salt-crusted raiders armed with boarding axes and barbed harpoons.",
          combatText: "Captain Corvus kicks blazing driftwood across the stones and leads the charge!",
          victoryText: "With the false beacon extinguished, you haul a brass-bound chest and sea-salt kegs from the freshly dug sand.",
          drops: ["sea_salt", "alchemical_oil"],
          rewardItems: ["sea_salt", "health_potion"],
          parley: {
            label: "Hail them as royal harbor-inspectors ordering a signal check before the cutter arrives!",
            stat: "might", skill: "Intimidation", dc: 12,
            passMsg: "Two lookouts bolt straight down the cliff path while Corvus curses alone beside the pit!",
            failMsg: "Corvus spits into the brazier: 'Ain't no harbor law on this shingle!'"
          }
        }, lv, mapName);
      }
    },
    {
      id: "derailed_dwarven_ore_convoy",
      kind: "discovery",
      livingMode: "living_discovery",
      nortariaBiomes: ["ironreach"],
      biomes: ["ruins"],
      propType: "ore_cart",
      extraProps: [
        { propType: "smith_anvil", dx: 0.84, dy: 0.26, scale: 0.80 },
        { propType: "alpine_cairn", dx: -0.84, dy: -0.30, scale: 0.78 }
      ],
      npcName: "Prospector Brom",
      npcImg: "images/tokens/dwarf_fighter.png",
      hoverLabel: "⛏️ Derailed Ore-Cart — Help Prospector Brom",
      icon: "⛏️",
      title: "Derailed Dwarven Ore-Cart",
      subtitle: "Ironreach Switchback Breakdown",
      discoverLine: "An iron ore-cart lies spilled across splintered ties beside a dwarf's portable anvil!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Ironreach Peaks";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Dwarven Breakdown`,
          difficulty: "Medium", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 4,
          pages: {
            1: {
              zone, safeRetreat: true, title: "Spilled Iron & Bent Rail-Spikes",
              text: "Beside a red-pennant alpine cairn, a sturdy dwarven prospector rubs his bruised shoulder next to a tipped ore-cart and stump anvil. \"Blast the frost-heaved tie! Lend a hand heaving her upright and I'll share the richest iron in the load!\"",
              choices: [
                {
                  t: "Shoulder the rim and heave the heavy cart upright",
                  badge: `Might DC ${s.dc}`,
                  check: { stat: "might", skill: "Athletics", dc: s.dc, pass: 2, fail: 3, passMsg: "With a booming groan, the wheels clank cleanly onto the track!", failMsg: "It slips halfway, though you still shovel half the ore back in!" }
                },
                {
                  t: "Forge a replacement spike on the portable anvil",
                  badge: `Arcana DC ${s.dc}`,
                  check: { stat: "arcana", skill: "Perception", dc: s.dc, pass: 2, fail: 3, passMsg: "Your crisp weld seats the iron axle perfectly!", failMsg: "The tie holds barely long enough for Brom to thank you." }
                },
                { t: "Wish Brom luck and hike onward", to: 4 }
              ]
            },
            2: {
              zone, title: "Back on the Iron Line!",
              text: "\"Ha! Fine muscle!\" Brom splits open a reserve crate, gifting hefty iron ore, runed shards, and gleaming forge-gold!",
              onEnter: { items: ["iron_ore", "runed_shards"], gold: Math.round(s.gp * 1.15) },
              ending: { type: "true", title: "Friend of the Ironreach", xp: Math.round(s.xp * 1.5), gold: 20, trophy: "" },
              choices: []
            },
            3: {
              zone, title: "Partial Salvage",
              text: "Though the cart leans badly, Brom tosses you a lump of Iron Ore and a fresh torch for stopping to help.",
              onEnter: { items: ["iron_ore", "torch"], gold: Math.round(s.gp * 0.55) },
              ending: { type: "true", title: "Switchback Helper", xp: s.xp, gold: 10, trophy: "" },
              choices: []
            },
            4: {
              zone, title: "Echoing Hammer",
              text: "You wave goodbye as Brom's hammer rings steadily against the cold mountain rock behind you.",
              ending: { type: "true", title: "Passed the Ore Convoy", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "shattered_ley_rift_study",
      kind: "discovery",
      livingMode: "living_discovery",
      nortariaBiomes: ["mystic_reach"],
      biomes: ["cliffs", "ruins"],
      propType: "arcane_rift",
      extraProps: [
        { propType: "brass_astrolabe", dx: 0.84, dy: -0.30, scale: 0.80 },
        { propType: "wizard_satchel", dx: -0.82, dy: 0.28, scale: 0.78 },
        { propType: "ley_brazier", dx: 0.0, dy: -0.78, scale: 0.74 }
      ],
      hoverLabel: "🌀 Ley-Rift Anomaly — Stabilize the Tear",
      icon: "🌀",
      title: "Shattered Ley-Rift Study",
      subtitle: "Swirling Tear & Abandoned Astrolabe",
      discoverLine: "Violet lightning crackles out of a marble fissure beside a humming brass astrolabe!",
      build(lv, mapName) {
        const s = scaleStats(lv, "hard");
        const zone = mapName || "Mystic Reach";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Arcane Anomaly`,
          difficulty: "Hard", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 5,
          pages: {
            1: {
              zone, title: "A Singing Tear in the Pavement",
              text: "Cracked flagstones open onto a swirling violet arcane rift flanked by a pale-blue ley brazier, a tarnished brass astrolabe, and an open wizard's satchel spilling glowing scrolls.",
              choices: [
                {
                  t: "Attune the brass astrolabe to seal the ley rift gently",
                  badge: `Arcana DC ${s.dc}`,
                  check: { stat: "arcana", skill: "Arcana", dc: s.dc, pass: 2, fail: 3, passMsg: "The rift folds shut with a crystalline chime!", failMsg: "Violet arcs flare out — coalescing into a Ley-Rift Wraith!" }
                },
                { t: "Snatch the glowing scrolls directly from the satchel", to: 3 },
                { t: "Back carefully away from the humming fissure", to: 5 }
              ]
            },
            2: {
              zone, title: "Harmonic Resonance",
              text: "Stabilizing the rift floods your party with crisp arcane clarity and leaves pure runed shards beside an untouched Mana Elixir!",
              onEnter: { healMp: 24, items: ["runed_shards", "mana_elixir"], gold: Math.round(s.gp * 1.1) },
              ending: { type: "true", title: "Ley-Line Stabilizer", xp: Math.round(s.xp * 1.6), gold: 24, trophy: "" },
              choices: []
            },
            3: {
              zone, title: "Ley-Rift Wraith",
              text: "The swirling fissure screams open as a shimmering violet wraith surges out around the brazier!",
              enemy: { name: "Ley-Rift Wraith", desc: "A crackling remnant of unstable planar energy drawn to spilled spellcraft.", hp: Math.round(s.hp * 1.05), ac: s.ac + 1, atk: s.atk, dmg: s.dmg, xp: s.xp, gold: s.gp, resist: ["lightning"], items: ["runed_shards", "mana_elixir"], flee: 5 },
              choices: [{ t: "Gather the wizard's glowing satchel and shards!", to: 4 }]
            },
            4: {
              zone, title: "Scholar's Prize",
              text: "As the rift dims to harmless dust, you claim the scholar's intact runed shards and silver coin.",
              onEnter: { items: ["runed_shards", "mana_elixir"], gold: Math.round(s.gp * 0.75) },
              ending: { type: "true", title: "Anomaly Cleared", xp: Math.round(s.xp * 1.25), gold: 18, trophy: "" },
              choices: []
            },
            5: {
              zone, title: "Wide Berth",
              text: "Wisdom prevails — you circle well around the crackling flagstones.",
              ending: { type: "true", title: "Avoided the Ley-Rift", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "frozen_expedition_sled_shrine",
      kind: "discovery",
      livingMode: "living_discovery",
      nortariaBiomes: ["frostbound_marches"],
      biomes: ["cliffs"],
      propType: "snow_sled",
      extraProps: [
        { propType: "frost_chest", dx: 0.84, dy: 0.22, scale: 0.80 },
        { propType: "ice_shrine", dx: -0.82, dy: -0.32, scale: 0.82 },
        { propType: "alpine_cairn", dx: 0.05, dy: -0.76, scale: 0.72 }
      ],
      hoverLabel: "❄️ Frozen Sled & Ice-Shrine — Inspect Cache",
      icon: "❄️",
      title: "Frozen Expedition Sled & Shrine",
      subtitle: "Icebound Supply Relic",
      discoverLine: "A fur-lashed snow-sled and frost-encased chest sit silently beside a sapphire glacier shrine!",
      build(lv, mapName) {
        const s = scaleStats(lv, "medium");
        const zone = mapName || "Frostbound Marches";
        return {
          id: "_wilderness_encounter", title: this.title, subtitle: `${zone} • Glacial Wreck`,
          difficulty: "Medium", recommendedLevel: s.level, isRandomEncounter: true, isOutskirtsRandom: true,
          randomEncounterId: this.id, totalPages: 5,
          pages: {
            1: {
              zone, title: "Trapped in Translucent Ice",
              text: "Beneath a windswept trail cairn sits an abandoned wooden sled, its cargo chest half-sealed in jagged sapphire frost beside a glowing carved ice-shrine.",
              choices: [
                {
                  t: "Crack the frost cleanly along the seam and light a warming torch",
                  badge: `Survival DC ${s.dc}`,
                  check: { stat: "spirit", skill: "Survival", dc: s.dc, pass: 2, fail: 3, passMsg: "The ice shell shears away neatly, unlocking the dry chest!", failMsg: "The shrine flashes cold blue — a Frostbound Revenant rises from the drift!" }
                },
                { t: "Smash open the frozen lid with brute force", to: 3 },
                { t: "Leave the frozen shrine undisturbed", to: 5 }
              ]
            },
            2: {
              zone, title: "Dry Arctic Supplies",
              text: "Inside the frost-sealed chest lie a warm flask of alchemical oil, a fresh torch, bright sea-salt, and expedition gold!",
              onEnter: { healHp: 12, items: ["alchemical_oil", "torch"], gold: Math.round(s.gp * 1.1) },
              ending: { type: "true", title: "Glacial Salvager", xp: Math.round(s.xp * 1.45), gold: 18, trophy: "" },
              choices: []
            },
            3: {
              zone, title: "Frostbound Revenant",
              text: "Cold mist explodes from the sapphire shrine as the frozen expedition guard staggers upright!",
              enemy: { name: "Frostbound Revenant", desc: "An oath-bound northern scout preserved inside translucent glacial ice.", hp: Math.round(s.hp * 1.0), ac: s.ac, atk: s.atk, dmg: s.dmg, undead: true, resist: ["cold"], vuln: ["fire"], xp: s.xp, gold: s.gp, items: ["alchemical_oil", "health_potion"], flee: 5 },
              choices: [{ t: "Claim the dry gear lashed to the snow-sled!", to: 4 }]
            },
            4: {
              zone, title: "Sled Cache Recovered",
              text: "With the frozen guardian laid to rest, you recover the expedition's warming oil and coin.",
              onEnter: { items: ["alchemical_oil", "health_potion"], gold: Math.round(s.gp * 0.7) },
              ending: { type: "true", title: "Shrine Cleared", xp: Math.round(s.xp * 1.2), gold: 15, trophy: "" },
              choices: []
            },
            5: {
              zone, title: "Pressing Onward",
              text: "The arctic wind howls across the cairn as you leave the frostbound sled behind.",
              ending: { type: "true", title: "Passed the Frozen Sled", xp: Math.round(s.xp * 0.25), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },
    {
      id: "sulfur_fumarole_cult_altar",
      kind: "ambush",
      livingMode: "camp_stealth",
      nortariaBiomes: ["ashlands"],
      biomes: ["ruins"],
      propType: "fumarole_vent",
      extraProps: [
        { propType: "obsidian_stones", dx: 0.86, dy: -0.26, scale: 0.84 },
        { propType: "cultist_circle", dx: -0.84, dy: 0.28, scale: 0.84 }
      ],
      survivalDc: 13,
      hoverLabel: "🌋 Cinder-Cult Fumarole — Sneak or Ambush",
      icon: "🌋",
      title: "Sulfur Fumarole Cult Altar",
      subtitle: "Smoking Vent & Obsidian Ring",
      tellType: "campfire",
      enemyName: "Cinder-Cult Zealot",
      leaderName: "Pyre-Cantor Vex",
      leaderIcon: "🔥",
      minionIcon: "🕯️",
      leaderImg: "images/monsters/encounters/vane.webp",
      minionImg: "images/monsters/encounters/goblin_chief.webp",
      count: 4,
      cry: "\"Feed the smoking vent! Let their armor melt into offering!\"",
      companionReaction: "Cultists chanting beside a sulfur fumarole and obsidian ring—stay low!",
      build(lv, mapName) {
        return makeAmbushAdventure({
          id: this.id, title: this.title, tier: "hard",
          enemyName: this.enemyName, leaderName: this.leaderName, cry: this.cry,
          sceneHeading: "Blood-Candles Beside the Sulfur Vent!",
          intro: "Red ritual candles ring chalk sigils beside a smoking yellow-rimmed volcanic fumarole and seven humming obsidian stones.",
          enemyDesc: "Ashlands flame-cultists wielding scorched iron censers and jagged obsidian blades.",
          combatText: "Pyre-Cantor Vex whips glowing sulfur sparks off the fumarole edge and charges!",
          victoryText: "With the chanting broken, you collect obsidian dust, alchemical oil, and seared tribute coin beside the obsidian ring.",
          drops: ["obsidian_dust", "alchemical_oil"],
          rewardItems: ["obsidian_dust", "runed_shards"],
          parley: {
            label: "Chant an old Ashlands ash-ward and order them to withdraw from the fissure!",
            stat: "arcana", skill: "Arcana", dc: 12,
            passMsg: "Three zealots stumble backward in awe, leaving only Vex wavering beside the smoking vent!",
            failMsg: "Vex snarls over the hiss of sulfur: 'FALSE TONGUE! BURN THEM!'"
          }
        }, lv, mapName);
      }
    }
  ];

  function isZoneNearTile(zones, x, y) {
    if (!Array.isArray(zones)) return false;
    for (const z of zones) {
      const x1 = typeof z.x1 === "number" ? z.x1 : z.x;
      const y1 = typeof z.y1 === "number" ? z.y1 : z.y;
      const x2 = typeof z.x2 === "number" ? z.x2 : (x1 + (z.w || 1) - 1);
      const y2 = typeof z.y2 === "number" ? z.y2 : (y1 + (z.h || 1) - 1);
      if (typeof x1 === "number" && typeof y1 === "number") {
        if (x >= x1 - 1 && x <= x2 + 1 && y >= y1 - 1 && y <= y2 + 1) {
          return true;
        }
      }
    }
    return false;
  }

  function rollForMap(mapId, def, heroPos, isWalkableFn, seenIds, opts) {
    const o = opts || {};
    const isOutskirts = !!(def && (def.isOutskirts || String(mapId || "").startsWith("outskirts_")));
    if (!mapId || mapId === "outskirts" || !isOutskirts || o.skipRandomRoll) return null;
    const isNight = typeof o.isNight === "boolean"
      ? o.isNight
      : !!global.OAKHAVEN?.getWorldTime?.()?.isNight;
    const chance = isNight ? NIGHT_CHANCE : CHANCE;
    if (!o.force && Math.random() >= chance) return null;
    if (!def || typeof isWalkableFn !== "function") return null;

    const biome = getBiomeForMap(mapId, def);
    const nortariaBiome = getNortariaBiomeForMap(mapId, def);
    const seenSet = new Set(Array.isArray(seenIds) ? seenIds : []);
    let candidates = ENCOUNTERS.filter(e => {
      if (!isNight && e.nightOnly) return false;
      if (Array.isArray(e.nortariaBiomes) && e.nortariaBiomes.length) {
        return e.nortariaBiomes.includes("all") || e.nortariaBiomes.includes(nortariaBiome);
      }
      return e.biomes.includes("all") || e.biomes.includes(biome);
    });
    if (o.kind) candidates = candidates.filter(e => e.kind === o.kind);
    if (isNight && !o.kind && Math.random() < 0.65) {
      const nightPool = candidates.filter(e => e.nightOnly);
      if (nightPool.length) candidates = nightPool;
    }
    if (!candidates.length) candidates = ENCOUNTERS.filter(e => isNight || !e.nightOnly);

    const unseen = candidates.filter(e => !seenSet.has(e.id));
    let pool = unseen.length ? unseen : candidates;
    // Prefer iconic biome-specific encounters ~45% of the time so every region feels distinct
    const biomeSpecific = pool.filter(e => Array.isArray(e.nortariaBiomes) && !e.nortariaBiomes.includes("all") && e.nortariaBiomes.includes(nortariaBiome));
    if (biomeSpecific.length && Math.random() < 0.45) pool = biomeSpecific;
    const entry = pool[Math.floor(Math.random() * pool.length)];
    if (!entry) return null;
    if (entry.dynamicRoad && !o.kind && mapId!=="outskirts" && def.isOutskirts && !def.isSettlement) {
      return rollDynamicRoadEvent(mapId,def,heroPos,isWalkableFn,seenIds,o);
    }

    const hx0 = heroPos && typeof heroPos.x === "number" ? heroPos.x : 9;
    const hy0 = heroPos && typeof heroPos.y === "number" ? heroPos.y : 6;

    const preferredSpots = [];
    const fallbackSpots = [];
    for (let y = 2; y <= 9; y++) {
      for (let x = 2; x <= 15; x++) {
        if (!isWalkableFn(x, y)) continue;
        if (def.grid?.[y]?.[x] === "E") continue;
        if (isZoneNearTile(def.triggerZones, x, y) || isZoneNearTile(def.sceneZones, x, y)) continue;
        const dist = Math.hypot(x - hx0, y - hy0);
        if (dist >= 4.2 && dist <= 11.5) preferredSpots.push({ x, y });
        else if (dist >= 2.8) fallbackSpots.push({ x, y });
      }
    }
    const spotPool = preferredSpots.length ? preferredSpots : fallbackSpots;
    if (!spotPool.length) return null;

    const spot = spotPool[Math.floor(Math.random() * spotPool.length)];
    return {
      id: entry.id,
      entry,
      kind: entry.kind,
      x: spot.x,
      y: spot.y,
      spotDc: entry.spotDc || SPOT_DCS[entry.id] || 12,
      phase: "armed", // "armed" -> "animating" -> "done"
      animStartTs: 0,
      launched: false,
      actors: [],
      triggerRadius: entry.kind === "ambush" ? 1.15 : 0.95,
      triggeredBy: null
    };
  }

  const HUMANOID_CAMP_IDS = new Set([
    "highwaymen_toll", "goblin_surround", "trollkin_raider_scouts", "cultist_tax",
    "gnoll_hyena_pack", "pirate_pressgang", "night_cutthroat_watch", "night_dusk_priestess",
    "bandit_campfire_watch", "smuggler_lantern_drop", "goblin_tolls_bridge"
  ]);
  const DISCOVERY_PROP_MAP = {
    buried_wooden_box: "buried_box",
    overturned_apothecary_cart: "cart",
    abandoned_campfire_satchel: "campfire",
    mossy_dawn_shrine: "shrine",
    fairy_mushroom_ring: "mushrooms",
    caged_owlbear_cub: "cage",
    mimic_strongbox: "chest",
    wounded_guild_courier: "npc_campfire",
    mysterious_peddler: "merchant_cart",
    sunken_knight_remains: "cairn",
    crumbling_wishing_well: "well",
    hollow_oak_stash: "chest",
    whispering_scarecrow: "scarecrow",
    washed_up_sea_barrel: "barrel",
    runic_ley_monolith: "monolith",
    goblin_gambling_stump: "stump"
  };

  const MULTI_PROP_OVERRIDES = {
    highwaymen_toll: {
      propType: "road_barricade",
      extraProps: [
        { propType: "bandit_loot", dx: 0.78, dy: -0.32, scale: 0.78 },
        { propType: "wanted_signpost", dx: -0.82, dy: -0.35, scale: 0.72 }
      ]
    },
    goblin_surround: {
      propType: "goblin_totem",
      extraProps: [{ propType: "battlefield_bonfire", dx: 0.72, dy: 0.30, scale: 0.80 }]
    },
    goblin_tolls_bridge: {
      propType: "road_barricade",
      extraProps: [
        { propType: "goblin_totem", dx: -0.78, dy: -0.34, scale: 0.78 },
        { propType: "campfire", dx: 0.72, dy: 0.30, scale: 0.78 }
      ]
    },
    bandit_campfire_watch: {
      propType: "bandit_camp",
      extraProps: [
        { propType: "bandit_loot", dx: 0.80, dy: 0.24, scale: 0.78 },
        { propType: "wanted_signpost", dx: -0.85, dy: 0.32, scale: 0.72 }
      ]
    },
    marsh_kobold_snare: {
      nortariaBiomes: ["shadowfen", "emerald_heartland", "sylvan_canopy"],
      propType: "snare_net",
      extraProps: [{ propType: "bog_pit", dx: 0.82, dy: -0.30, scale: 0.82 }]
    },
    giant_spider_drop: {
      nortariaBiomes: ["sylvan_canopy", "shadowfen", "emerald_heartland"],
      propType: "spider_web",
      extraProps: [{ propType: "hollow_log", dx: -0.78, dy: 0.34, scale: 0.82 }]
    },
    timber_wolf_pack: {
      nortariaBiomes: ["emerald_heartland", "sylvan_canopy", "frostbound_marches", "highland_moors"],
      propType: "wolf_feast",
      extraProps: [{ propType: "bear_trap", dx: -0.78, dy: 0.28, scale: 0.72 }]
    },
    cultist_tax: {
      propType: "cultist_circle",
      extraProps: [{ propType: "obsidian_stones", dx: 0.82, dy: -0.34, scale: 0.76 }]
    },
    night_dusk_priestess: {
      propType: "cultist_circle",
      extraProps: [{ propType: "obsidian_stones", dx: 0.82, dy: -0.34, scale: 0.76 }]
    },
    pirate_pressgang: {
      nortariaBiomes: ["highland_moors", "mystic_reach"],
      propType: "shipwreck_ribs",
      extraProps: [
        { propType: "treasure_dig", dx: 0.86, dy: 0.26, scale: 0.78 },
        { propType: "barrel", dx: -0.78, dy: 0.30, scale: 0.66 }
      ]
    },
    washed_up_sea_barrel: {
      nortariaBiomes: ["highland_moors", "mystic_reach"],
      propType: "driftwood_raft",
      extraProps: [{ propType: "barrel", dx: 0.76, dy: 0.26, scale: 0.72 }]
    },
    wounded_guild_courier: {
      propType: "courier_satchel",
      extraProps: [{ propType: "burned_wagon", dx: -0.82, dy: -0.26, scale: 0.88 }]
    },
    wandering_pilgrim_shrine: {
      propType: "shrine",
      extraProps: [{ propType: "pilgrim_signpost", dx: -0.78, dy: -0.30, scale: 0.78 }]
    },
    alchemist_boiling_kettle: {
      propType: "cauldron",
      extraProps: [
        { propType: "alembic_stand", dx: 0.78, dy: -0.26, scale: 0.78 },
        { propType: "herb_rack", dx: -0.80, dy: 0.24, scale: 0.78 }
      ]
    },
    stranded_minstrel_campfire: {
      propType: "minstrel_camp",
      extraProps: [{ propType: "bard_blanket", dx: -0.76, dy: 0.28, scale: 0.84 }]
    },
    bounty_hunter_patrol: {
      propType: "bounty_camp",
      extraProps: [
        { propType: "wanted_signpost", dx: 0.82, dy: -0.30, scale: 0.76 },
        { propType: "ranger_target", dx: -0.82, dy: 0.34, scale: 0.80 }
      ]
    },
    sunken_knight_remains: {
      propType: "briar_sword",
      extraProps: [{ propType: "battlefield_bonfire", dx: 0.78, dy: -0.28, scale: 0.76 }]
    },
    hollow_oak_stash: {
      nortariaBiomes: ["emerald_heartland", "sylvan_canopy", "shadowfen"],
      propType: "hollow_log",
      extraProps: [{ propType: "stump", dx: 0.78, dy: 0.26, scale: 0.78 }]
    },
    runic_ley_monolith: {
      nortariaBiomes: ["mystic_reach", "highland_moors", "ironreach"],
      propType: "monolith",
      extraProps: [{ propType: "ley_crystals", dx: 0.78, dy: 0.22, scale: 0.80 }]
    },
    night_frost_stalker: {
      nortariaBiomes: ["frostbound_marches"],
      propType: "ice_shrine",
      extraProps: [{ propType: "snow_sled", dx: -0.84, dy: 0.28, scale: 0.82 }]
    },
    tinker_clockwork_stall: {
      propType: "tinker_bench",
      extraProps: [{ propType: "smith_anvil", dx: 0.80, dy: 0.24, scale: 0.78 }]
    },
    overturned_apothecary_cart: {
      propType: "cart",
      extraProps: [{ propType: "herb_rack", dx: 0.80, dy: -0.26, scale: 0.76 }]
    },
    caged_owlbear_cub: {
      nortariaBiomes: ["emerald_heartland", "sylvan_canopy", "highland_moors"],
      propType: "cage",
      extraProps: [
        { propType: "bear_trap", dx: 0.78, dy: 0.28, scale: 0.72 },
        { propType: "bear_den", dx: -0.82, dy: -0.34, scale: 0.84 }
      ]
    },
    fairy_mushroom_ring: {
      nortariaBiomes: ["emerald_heartland", "sylvan_canopy"],
      propType: "mushrooms",
      extraProps: [{ propType: "fairy_pool", dx: 0.84, dy: -0.28, scale: 0.82 }]
    }
  };

  // Authored encounter compositions. Positions are relative map tiles;
  // visual sizes are defined in LivingEncounters, not in the old sprite offsets.
  const SCENE_PROFILES = {
    goblin_surround: {"mode":"clearing","props":[{"type":"goblin_totem","x":0,"y":0},{"type":"battlefield_bonfire","x":1.12,"y":0.46}]},
    highwaymen_toll: {"mode":"road","props":[{"type":"road_barricade","x":0,"y":0},{"type":"bandit_loot","x":1.21,"y":-0.5},{"type":"wanted_signpost","x":-1.27,"y":-0.54}]},
    timber_wolf_pack: {"mode":"clearing","props":[{"type":"wolf_feast","x":0,"y":0}]},
    marsh_kobold_snare: {"mode":"clearing","props":[{"type":"snare_net","x":0,"y":0},{"type":"bog_pit","x":1.2,"y":-0.5,"biomes":["shadowfen"]}]},
    skeleton_patrol: {"mode":"clearing","props":[]},
    thorn_blight_ambush: {"mode":"clearing","props":[]},
    trollkin_raider_scouts: {"mode":"clearing","props":[{"type":"bandit_camp","x":0,"y":0}]},
    harpy_swoop: {"mode":"clearing","props":[]},
    ghoul_scavengers: {"mode":"clearing","props":[]},
    rogue_automaton: {"mode":"clearing","props":[]},
    cultist_tax: {"mode":"clearing","props":[{"type":"cultist_circle","x":0,"y":0},{"type":"obsidian_stones","x":1.15,"y":-0.75,"biomes":["mystic_reach","ironreach","ashlands","highland_moors"]}]},
    giant_spider_drop: {"mode":"clearing","props":[{"type":"spider_web","x":0,"y":0},{"type":"hollow_log","x":-1.2,"y":-0.5}]},
    gnoll_hyena_pack: {"mode":"clearing","props":[{"type":"bandit_camp","x":0,"y":0}]},
    pirate_pressgang: {"mode":"clearing","props":[{"type":"shipwreck_ribs","x":0,"y":0},{"type":"treasure_dig","x":1.85,"y":0.4},{"type":"barrel","x":-1.55,"y":0.75}]},
    buried_wooden_box: {"mode":"clearing","props":[{"type":"buried_box","x":0,"y":0}]},
    overturned_apothecary_cart: {"mode":"roadside","props":[{"type":"cart","x":0,"y":0},{"type":"herb_rack","x":1.24,"y":-0.4}]},
    abandoned_campfire_satchel: {"mode":"clearing","props":[{"type":"campfire","x":0,"y":0},{"type":"courier_satchel","x":0.7,"y":-0.35}]},
    mossy_dawn_shrine: {"mode":"clearing","props":[{"type":"shrine","x":0,"y":0}]},
    fairy_mushroom_ring: {"mode":"clearing","props":[{"type":"mushrooms","x":0,"y":0},{"type":"fairy_pool","x":1.3,"y":-0.43}]},
    caged_owlbear_cub: {"mode":"clearing","props":[{"type":"cage","x":0,"y":0},{"type":"bear_trap","x":1,"y":-0.7}]},
    mimic_strongbox: {"mode":"clearing","props":[{"type":"chest","x":0,"y":0}]},
    wounded_guild_courier: {"mode":"roadside","props":[{"type":"courier_satchel","x":0,"y":0},{"type":"burned_wagon","x":-1.4,"y":-0.55}]},
    mysterious_peddler: {"mode":"roadside","props":[{"type":"lantern_cart","x":0,"y":0}]},
    sunken_knight_remains: {"mode":"clearing","props":[{"type":"briar_sword","x":0,"y":0}]},
    crumbling_wishing_well: {"mode":"roadside","props":[{"type":"well","x":0,"y":0}]},
    hollow_oak_stash: {"mode":"clearing","props":[{"type":"hollow_log","x":0,"y":0}]},
    whispering_scarecrow: {"mode":"clearing","props":[{"type":"scarecrow","x":0,"y":0}]},
    washed_up_sea_barrel: {"mode":"clearing","props":[{"type":"barrel","x":0,"y":0},{"type":"driftwood_raft","x":-1.3,"y":-0.6}]},
    runic_ley_monolith: {"mode":"clearing","props":[{"type":"monolith","x":0,"y":0},{"type":"ley_crystals","x":1.21,"y":0.34}]},
    goblin_gambling_stump: {"mode":"clearing","props":[{"type":"stump","x":0,"y":0},{"type":"bandit_loot","x":0.9,"y":0.4}]},
    night_shadow_stalkers: {"mode":"clearing","props":[]},
    night_bloodmoon_wolves: {"mode":"clearing","props":[]},
    night_camazotz_bats: {"mode":"clearing","props":[]},
    night_wisp_stalkers: {"mode":"clearing","props":[]},
    night_eclipse_fiends: {"mode":"clearing","props":[]},
    night_barrow_hounds: {"mode":"clearing","props":[{"type":"wolf_feast","x":0,"y":0}]},
    night_cutthroat_watch: {"mode":"clearing","props":[{"type":"bandit_camp","x":0,"y":0}]},
    night_dusk_shades: {"mode":"clearing","props":[]},
    night_forest_shadows: {"mode":"clearing","props":[]},
    night_broken_ghasts: {"mode":"clearing","props":[]},
    night_frost_stalker: {"mode":"clearing","props":[{"type":"ice_shrine","x":0,"y":0},{"type":"snow_sled","x":-1.3,"y":0.43}]},
    night_dusk_priestess: {"mode":"clearing","props":[{"type":"cultist_circle","x":0,"y":0},{"type":"obsidian_stones","x":1.15,"y":-0.75,"biomes":["mystic_reach","ironreach","ashlands","highland_moors"]}]},
    bandit_campfire_watch: {"mode":"roadside","props":[{"type":"bandit_camp","x":0,"y":0},{"type":"bandit_loot","x":1.24,"y":0.37},{"type":"wanted_signpost","x":-1.32,"y":0.5}]},
    traveling_road_merchant: {"mode":"travel","props":[]},
    merchant_bandit_ambush: {"mode":"travel","props":[]},
    wandering_pilgrim_shrine: {"mode":"roadside","props":[{"type":"shrine","x":0,"y":0},{"type":"pilgrim_signpost","x":-1.21,"y":-0.46}]},
    rival_adventurer_camp: {"mode":"clearing","props":[{"type":"npc_campfire","x":0,"y":0}]},
    escaped_prison_wagon: {"mode":"travel","props":[]},
    bounty_hunter_patrol: {"mode":"roadside","props":[{"type":"bounty_camp","x":0,"y":0},{"type":"wanted_signpost","x":1.27,"y":-0.46},{"type":"ranger_target","x":-1.27,"y":0.53}]},
    alchemist_boiling_kettle: {"mode":"roadside","props":[{"type":"cauldron","x":0,"y":0},{"type":"alembic_stand","x":1.21,"y":-0.4},{"type":"herb_rack","x":-1.24,"y":0.37}]},
    dire_wolf_carcass_feast: {"mode":"clearing","props":[{"type":"wolf_feast","x":0,"y":0}]},
    smuggler_lantern_drop: {"mode":"clearing","props":[{"type":"smuggler_crates","x":0,"y":0}]},
    tinker_clockwork_stall: {"mode":"roadside","props":[{"type":"tinker_bench","x":0,"y":0},{"type":"smith_anvil","x":1.24,"y":0.37}]},
    goblin_tolls_bridge: {"mode":"road","props":[{"type":"road_barricade","x":0,"y":0},{"type":"goblin_totem","x":-1.21,"y":-0.53},{"type":"campfire","x":1.12,"y":0.46}]},
    stranded_minstrel_campfire: {"mode":"roadside","props":[{"type":"minstrel_camp","x":0,"y":0},{"type":"bard_blanket","x":-1.18,"y":0.43}]},
    fortune_teller_wagon_camp: {"mode":"roadside","props":[{"type":"tarot_rug","x":0,"y":0},{"type":"noble_carriage","x":-1.65,"y":-0.55},{"type":"pilgrim_signpost","x":1.1,"y":-0.65}]},
    elderwood_druid_glade: {"mode":"clearing","props":[{"type":"druid_circle","x":0,"y":0},{"type":"fairy_pool","x":1.6,"y":-0.65}]},
    witch_bog_fetish_camp: {"mode":"clearing","props":[{"type":"witch_totem","x":0,"y":0},{"type":"cauldron","x":-1.05,"y":0.6},{"type":"bog_pit","x":1.35,"y":-0.65}]},
    smuggler_shipwreck_beacon: {"mode":"clearing","props":[{"type":"coastal_brazier","x":0,"y":0},{"type":"shipwreck_ribs","x":-1.7,"y":-0.65},{"type":"treasure_dig","x":1.15,"y":0.55}]},
    derailed_dwarven_ore_convoy: {"mode":"roadside","props":[{"type":"ore_cart","x":0,"y":0},{"type":"smith_anvil","x":1.25,"y":0.6},{"type":"alpine_cairn","x":-1.35,"y":-0.55}]},
    shattered_ley_rift_study: {"mode":"clearing","props":[{"type":"arcane_rift","x":0,"y":0},{"type":"brass_astrolabe","x":1.3,"y":-0.55},{"type":"wizard_satchel","x":0.85,"y":1.15},{"type":"ley_brazier","x":-1.25,"y":-0.65}]},
    frozen_expedition_sled_shrine: {"mode":"roadside","props":[{"type":"snow_sled","x":0,"y":0},{"type":"frost_chest","x":1.25,"y":0.55},{"type":"ice_shrine","x":-1.4,"y":-0.7},{"type":"alpine_cairn","x":0.3,"y":-1.55}]},
    sulfur_fumarole_cult_altar: {"mode":"clearing","props":[{"type":"fumarole_vent","x":0,"y":0},{"type":"cultist_circle","x":-1.5,"y":0.65},{"type":"obsidian_stones","x":1.15,"y":-0.45}]},
  };

  ENCOUNTERS.forEach((e) => {
    e.spotDc = SPOT_DCS[e.id] || 12;
    const ov = MULTI_PROP_OVERRIDES[e.id];
    if (ov) {
      if (ov.propType) e.propType = ov.propType;
      if (ov.extraProps) e.extraProps = ov.extraProps;
      if (ov.nortariaBiomes) e.nortariaBiomes = ov.nortariaBiomes;
    }
    if (!e.livingMode) {
      e.livingMode = e.kind === "ambush" ? "camp_stealth" : "living_discovery";
    }
    if (!e.propType) {
      if (e.livingMode === "camp_stealth") {
        e.propType = HUMANOID_CAMP_IDS.has(e.id)
          ? (e.id === "goblin_surround" ? "goblin_camp" : "bandit_camp")
          : (e.id.includes("wolf") || e.id.includes("hound") ? "wolf_feast" : "cairn");
      } else {
        e.propType = DISCOVERY_PROP_MAP[e.id] || "chest";
      }
    }
    if (!e.survivalDc && e.livingMode === "camp_stealth") {
      e.survivalDc = Math.max(10, Math.min(15, e.spotDc - 2));
    }
    e.sceneProfile = SCENE_PROFILES[e.id];
    if (!e.hoverLabel) {
      e.hoverLabel = `${e.icon || "⛺"} ${e.title}`;
    }
  });

  // These require a connected road, so keep them out of camp and static rolls.
  function buildPatrol(lv, zone) {
    const bear = this.id === "woodland_bear";
    const s = scaleStats(lv, bear ? "hard" : "medium");
    return {title:this.title, subtitle:zone, recommendedLevel:s.level, difficulty:bear?"Hard":"Medium",
      totalPages:3, pages:{
        1:{zone,title:this.title,text:bear ? "A great bear crashes through the brush and charges!" :
          "Three armed bandits fan out across the road. The leader points at your purse.",
          enemy:{name:this.title,desc:this.discoverLine,hp:s.hp,ac:s.ac,atk:s.atk,dmg:s.dmg,
            roadTokens:this.tokens, xp:s.xp,gold:bear?0:s.gp,items:[],flee:3},
          choices:[{t:"Return to the road",to:2}]},
        2:{zone,title:"Clear road",text:bear?"Birdsong returns to the woods.":"The highway is clear once more.",
          ending:{type:"true",title:this.title+" defeated",xp:0,gold:0,trophy:""},choices:[]},
        3:{zone,title:"Out of sight",text:"You shake off pursuit and slip back onto the path.",
          ending:{type:"true",title:"Escaped",xp:0,gold:0,trophy:""},choices:[]}
      }};
  }

  const travelers = [
    {id:"prison_escort",kind:"discovery",livingMode:"road_merchant",roadRole:"escort",propType:"prison_wagon",
      merchantName:"Watch Captain Elin",merchantImg:"images/tokens/human_paladin.png",
      title:"Prison escort",hoverLabel:"Watch escort - Speak to the guard",discoverLine:"A guard escorts a caged prisoner along the road.",
      barks:["Keep clear of the cage, please.","The magistrate wants this one alive.","Next stop, the courthouse."]},
    {id:"traveling_circus",kind:"discovery",livingMode:"road_merchant",roadRole:"circus",propType:"cart",
      merchantName:"Pip the Ringmaster",merchantImg:"images/tokens/villagers/villager_90.png",
      title:"The Copper Bell Circus",hoverLabel:"Copper Bell Circus - Ask for a ride",discoverLine:"A circus wagon rolls by, bright with pennants.",
      barks:["Room on the back for a few more!","Acrobats, fire eaters and a dancing goat!","Catch a ride to our next show!"]},
    {id:"bandit_patrol",kind:"ambush",livingMode:"road_patrol",title:"Highway Bandits",build:buildPatrol,
      discoverLine:"A bandit patrol is coming down the road.",hoverLabel:"Bandits - stay out of sight",
      tokens:["images/monsters/encounters/frontier_highway_bandits.webp","images/tokens/human_rogue.png","images/tokens/half_orc_warrior.png"]},
    {id:"woodland_bear",kind:"ambush",livingMode:"road_patrol",title:"Great Woodland Bear",build:buildPatrol,
      discoverLine:"A heavy shape pushes through the undergrowth.",hoverLabel:"Great bear - keep your distance",
      tokens:["images/tokens/wildshape/bear.png"]}
  ];

  function rollDynamicRoadEvent(mapId, def, heroPos, isWalkableFn, seenIds, opts) {
    if (!def || !def.isOutskirts || def.isSettlement || mapId === "outskirts") return null;
    const forest = getBiomeForMap(mapId,def) === "thornwood";
    // Peaceful trading is twice as likely as a merchant rescue, including at night.
    const dynamicPool = ENCOUNTERS.filter(e => e.dynamicRoad).concat(
      travelers.filter(e=>forest || e.id!=="woodland_bear"));
    dynamicPool.push(dynamicPool.find(e=>e.id==="traveling_road_merchant"));
    const stories=global.OAKHAVEN?.RoadStories;
    const entry = stories && Math.random()<.5
      ? stories.pick(opts?.metTravelers || [],scaleStats)
      : dynamicPool[Math.floor(Math.random() * dynamicPool.length)];
    return {
      id: entry.id,
      entry,
      kind: entry.kind,
      livingMode: entry.livingMode,
      propType: entry.propType,
      survivalDc: entry.survivalDc || 12,
      x: heroPos?.x ?? 9,
      y: heroPos?.y ?? 5,
      spotDc: entry.spotDc || 9,
      phase: "walking",
      animStartTs: 0,
      launched: false,
      actors: [],
      triggerRadius: 1.15,
      triggeredBy: null,
      isDynamicRoad: true
    };
  }

  function buildEncounterAdventure(encOrEntry, lv, mapName) {
    const entry = encOrEntry?.entry || encOrEntry;
    if (!entry || typeof entry.build !== "function") return null;
    const adv = entry.build(lv || 1, mapName || "Oakhaven Outskirts");
    if (!adv) return null;
    adv.id = "_wilderness_encounter";
    adv.isRandomEncounter = true;
    adv.isOutskirtsRandom = true;
    adv.randomEncounterId = entry.id;
    return adv;
  }

  function rollCampAmbushEncounter(biome = "thornwood", lv = 1, mapName = "Wilderness Camp", isNight = false, nortariaBiome = null) {
    const b = String(biome || "thornwood");
    const nb = nortariaBiome ? String(nortariaBiome) : null;
    const ambushes = ENCOUNTERS.filter(e => e.kind === "ambush");
    const matchesBiome = (e) => {
      if (nb && Array.isArray(e.nortariaBiomes) && e.nortariaBiomes.length) {
        return e.nortariaBiomes.includes("all") || e.nortariaBiomes.includes(nb);
      }
      if (!nb && Array.isArray(e.nortariaBiomes) && e.nortariaBiomes.length && !e.nortariaBiomes.includes("all")) {
        return e.biomes.includes(b) && e.id !== "night_frost_stalker" && e.id !== "sulfur_fumarole_cult_altar" && e.id !== "smuggler_shipwreck_beacon" && e.id !== "witch_bog_fetish_camp";
      }
      return e.biomes.includes("all") || e.biomes.includes(b);
    };
    let pool = isNight
      ? ambushes.filter(e => e.nightOnly && matchesBiome(e))
      : ambushes.filter(e => !e.nightOnly && matchesBiome(e));
    if (!pool.length) pool = isNight ? ambushes.filter(e => e.nightOnly) : ambushes.filter(e => !e.nightOnly);
    if (!pool.length) pool = ambushes;
    const entry = pool[Math.floor(Math.random() * pool.length)];
    const adv = buildEncounterAdventure(entry, lv || 1, mapName || "Wilderness Camp");
    if (adv) {
      adv.isCampAmbush = true;
      adv.isNightAmbush = !!isNight;
    }
    return { entry, adv };
  }

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.OutskirtsEncounters = {
    CHANCE,
    NIGHT_CHANCE,
    LIST: ENCOUNTERS,
    getBiomeForMap,
    getNortariaBiomeForMap,
    rollForMap,
    rollDynamicRoadEvent,
    restoreRoadStory(id,level,zone){
      const stories=global.OAKHAVEN.RoadStories;
      const story=stories?.list.find(s=>s.id===id);
      return story ? buildEncounterAdventure(stories.entry(story,scaleStats),level,zone) : null;
    },
    buildEncounterAdventure,
    rollCampAmbushEncounter
  };
})(window);
