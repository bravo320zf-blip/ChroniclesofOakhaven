/* ============================================================
   CHRONICLES OF OAKHAVEN — CENTRAL CREATURE BESTIARY
   Authentic 5e / Kobold Press stat blocks for player-controlled
   VTT summoned ally tokens (HP, AC, Speed, ATK, DMG, Special, Art)
   ============================================================ */
window.OAKHAVEN = window.OAKHAVEN || {};
window.OAKHAVEN.summonBestiary = {
  ghoul: {
    name: "Risen Ghoul",
    icon: "🧟",
    artPath: "images/monsters/source/tov_ghoul.jpg",
    hp: 22, ac: 12, speed: 30, atk: 4, dmgDice: "2d4", dmgBonus: 2, dmgType: "slashing",
    rangeFt: 5, stunChance: 0.25,
    desc: "Undead ghoul with Paralyzing Claws (25% Stun 1t)."
  },
  skeleton: {
    name: "Skeletal Warrior",
    icon: "💀",
    artPath: "images/monsters/source/tov_skeletons.jpg",
    hp: 26, ac: 13, speed: 30, atk: 5, dmgDice: "1d8", dmgBonus: 3, dmgType: "physical",
    rangeFt: 5,
    desc: "Armored undead skeleton armed with rusted shortsword."
  },
  shadow_mastiff: {
    name: "Shadow Mastiff",
    icon: "🐺",
    artPath: "images/monsters/source/tov_hell_hound.jpg",
    hp: 33, ac: 12, speed: 40, atk: 5, dmgDice: "2d6", dmgBonus: 3, dmgType: "piercing",
    rangeFt: 5, chillTurns: 2,
    desc: "Swift shadow-plane hound whose terrifying bay weakens foes (-2 ATK, 2t)."
  },
  fey_hound: {
    name: "Fey Spellhound",
    icon: "🦊",
    artPath: "images/tokens/wildshape/wolf.png",
    hp: 28, ac: 13, speed: 40, atk: 5, dmgDice: "2d6", dmgBonus: 2, dmgType: "arcane",
    rangeFt: 5,
    desc: "Agile fey-touched hound with arcane-infused fangs."
  },
  nightmare: {
    name: "Conjured Nightmare",
    icon: "🔥",
    artPath: "images/monsters/source/tov_nightmare.jpg",
    hp: 48, ac: 13, speed: 45, atk: 6, dmgDice: "2d8", dmgBonus: 4, dmgType: "fire",
    rangeFt: 5, dot: { dmg: 4, turns: 2, label: "Hellfire Hooves" },
    desc: "Blazing fiendish steed whose fiery hooves ignite foes (4 fire/t, 2t)."
  },
  forest_defender: {
    name: "Forest Defender",
    icon: "🌳",
    artPath: "images/monsters/source/tov_treant.jpg",
    hp: 42, ac: 15, speed: 25, atk: 6, dmgDice: "2d6", dmgBonus: 4, dmgType: "physical",
    rangeFt: 5, rootTurns: 1,
    desc: "Animated ironwood guardian whose slam roots foes in place (0ft move, 1t)."
  },
  spectral_dead: {
    name: "Spectral Wraith",
    icon: "👻",
    artPath: "images/monsters/source/tov_ghost.jpg",
    hp: 34, ac: 13, speed: 35, atk: 5, dmgDice: "2d8", dmgBonus: 3, dmgType: "necrotic",
    rangeFt: 5, flies: true, chillTurns: 2,
    desc: "Incorporeal spirit that glides over water & terrain, chilling foes (-2 ATK, 2t)."
  },
  fiend: {
    name: "Conjured Barbed Fiend",
    icon: "👹",
    artPath: "images/monsters/source/tov_devil_barbed.jpg",
    hp: 46, ac: 15, speed: 30, atk: 6, dmgDice: "2d8", dmgBonus: 3, dmgType: "fire",
    rangeFt: 45,
    desc: "Infernal warrior capable of hurling searing flame up to 45ft."
  },
  giant: {
    name: "Conjured Frost Giant",
    icon: "🗿",
    artPath: "images/monsters/source/tov_giant_frost.jpg",
    hp: 64, ac: 15, speed: 35, atk: 7, dmgDice: "3d8", dmgBonus: 4, dmgType: "physical",
    rangeFt: 10, pushFt: 10,
    desc: "Towering giant with 10ft reach whose greataxe shoves foes back 10ft."
  },
  swarm: {
    name: "Conjured Swarm",
    icon: "🪲",
    artPath: "images/monsters/source/tob1_bone_swarm.jpg",
    hp: 24, ac: 12, speed: 30, atk: 4, dmgDice: "2d4", dmgBonus: 2, dmgType: "piercing",
    rangeFt: 5, chillTurns: 1,
    desc: "Seething swarm of biting vermin that distracts foes (-2 ATK, 1t)."
  },
  celestial_avatar: {
    name: "Celestial Avatar",
    icon: "🌟",
    artPath: "images/monsters/source/cc_angels.jpg",
    hp: 54, ac: 16, speed: 40, atk: 7, dmgDice: "2d8", dmgBonus: 4, dmgType: "radiant",
    rangeFt: 45, flies: true, undeadDouble: true,
    desc: "Radiant celestial champion that flies freely and deals 2x radiant dmg vs Undead."
  },
  eldritch_servitor: {
    name: "Eldritch Servitor",
    icon: "👁️",
    artPath: "images/monsters/source/cc_void.jpg",
    hp: 38, ac: 14, speed: 30, atk: 6, dmgDice: "2d6", dmgBonus: 3, dmgType: "necrotic",
    rangeFt: 45, flies: true,
    desc: "Void-born servitor firing necrotic bolts up to 45ft."
  },
  wolf: {
    name: "Timber Wolf",
    icon: "🐺",
    artPath: "images/tokens/wildshape/wolf.png",
    hp: 24, ac: 13, speed: 40, atk: 5, dmgDice: "2d4", dmgBonus: 3, dmgType: "piercing",
    rangeFt: 5,
    desc: "Loyal pack-hunter with swift 40ft speed."
  }
};


/* Shared summon profile resolver and preview. */
(function installBestiary(O, customSummons) {
  "use strict";
  // Canonical profiles. The older summonBestiary property is retained as an alias
  // so sourcebook content, external tooling and existing save data continue to work.
  const summons = O.summonBestiary;
  const keyFor = ab => ab?.summonKey || (ab?.summon ? "custom:" + (ab.summon.name || "ally") : null);
  function customProfile(raw, level=1) {
    return {
      name: raw.name, icon: raw.icon || "🐾", artPath: raw.artPath || null,
      hp: Math.max(18,(raw.dmg || 6)*4), ac:13, speed:35,
      atk: Math.max(4,Math.floor((level || 1)/2)+4), dmgDice:"2d6",
      dmgBonus:Math.max(1,Math.floor((raw.dmg || 6)/2)),
      dmgType:"physical", rangeFt:5, legacyDmg:raw.dmg || 6, custom:true
    };
  }
  function getSummon(key, level=1, legacy=null) {
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(summons,key)) return {...summons[key]};
    const raw = customSummons[key] || legacy;
    return raw ? customProfile(raw,level) : null;
  }
  function resolve(ab, {kind="ability", level=1, stats={}, bonuses={}}={}) {
    const base=getSummon(keyFor(ab),level,ab?.summon);
    if(!base) return null;
    return {...base,
      hp:base.hp+(bonuses.summonHpBonus || 0),
      dmgBonus:base.dmgBonus+(bonuses.summonDmgBonus || 0)+(kind==="spell" || base.custom ? 0 : Math.floor((stats[ab.dmgStat || "arcana"] || 0)/3))
    };
  }
  const count=(ab,kind="ability",companion=false)=>kind==="spell"?1:Math.max(1,Math.min(companion?2:3,ab?.summonCount||1));
  const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const signed=x=>x>=0?"+"+x:String(x);
  function previewHtml(ab, opts={}) {
    const key=keyFor(ab);
    if(!key)return "";
    const kind=opts.kind||"ability", profile=resolve(ab,{...opts,kind});
    if(!profile)return '<span class="oh-ui-summon-card">Summoned creature profile unavailable: '+esc(key)+'</span>';
    const rule=O.PersistentMagic?.rule(key), size=O.monsterSizes?.summons?.[key]?.size || "Medium";
    const effects=[];
    if(profile.flies)effects.push("Flying");
    if(profile.stunChance)effects.push(Math.round(profile.stunChance*100)+"% stun chance");
    if(profile.chillTurns)effects.push("Weakens attack for "+profile.chillTurns+" turn(s)");
    if(profile.rootTurns)effects.push("Roots for "+profile.rootTurns+" turn(s)");
    if(profile.pushFt)effects.push("Pushes "+profile.pushFt+" ft");
    if(profile.undeadDouble)effects.push("Double damage against undead");
    if(profile.dot)effects.push((profile.dot.label||"Damage over time")+": "+profile.dot.dmg+" damage/turn, "+profile.dot.turns+" turns");
    const stats=[["HP",profile.hp],["AC",profile.ac],["Move",profile.speed+" ft"],["Attack",signed(profile.atk)],["Damage",profile.dmgDice+signed(profile.dmgBonus)],["Range",profile.rangeFt+" ft"]];
    const notes=[];
    if(!opts.bonuses)notes.push("Base stats; caster summon HP/damage bonuses apply.");
    if(!opts.stats && kind!=="spell" && !profile.custom)notes.push("Damage also gains floor("+ (ab.dmgStat||"arcana") +"/3).");
    if(!opts.level && profile.custom)notes.push("Attack scales with caster level.");
    const n=count(ab,kind,!!opts.companion);
    return '<span class="oh-ui-summon-card"><span class="oh-ui-summon-heading">'+
      (profile.artPath?'<img alt="" loading="lazy" src="'+esc(profile.artPath)+'" class="oh-ui-summon-art">':'')+
      '<span><strong>'+esc(profile.name)+(n>1?' ×'+n:'')+'</strong><small>'+esc(size+' · '+profile.dmgType+' damage · player controlled')+'</small></span></span>'+
      '<span class="oh-ui-summon-stats">'+stats.map(([label,value])=>'<span><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong></span>').join("")+'</span>'+
      (rule?'<span class="oh-ui-summon-note">'+esc(rule[1]+" in-game day(s) · "+rule[0]+" summon limit")+'</span>':'')+
      (effects.length?'<span class="oh-ui-summon-note">'+esc(effects.join(" · "))+'</span>':'')+
      (profile.desc?'<span class="oh-ui-summon-note">'+esc(profile.desc)+'</span>':'')+
      (notes.length?'<span class="oh-ui-summon-note oh-ui-summon-scaling">'+esc(notes.join(" "))+'</span>':'')+'</span>';
  }
  O.Bestiary={summons,customSummons,keyFor,getSummon,resolve,count,previewHtml};
})(window.OAKHAVEN, {
  "custom:Umbral Chord-Wraith": {
    "name": "Umbral Chord-Wraith",
    "artPath": "images/monsters/encounters/umbral_chord_wraith.webp",
    "icon": "👻",
    "dmg": 8,
    "turns": 3
  },
  "custom:Lantern Dragonette": {
    "name": "Lantern Dragonette",
    "artPath": "images/monsters/encounters/lantern_dragonette.webp",
    "icon": "🐉",
    "dmg": 6,
    "turns": 3
  },
  "custom:Temple Constrictor Python": {
    "name": "Temple Constrictor Python",
    "artPath": "images/monsters/encounters/temple_constrictor_python.webp",
    "icon": "🐍",
    "dmg": 7,
    "turns": 3
  },
  "custom:Moonlit Spirit Bear": {
    "name": "Moonlit Spirit Bear",
    "artPath": "images/monsters/encounters/moonlit_spirit_bear.webp",
    "icon": "🐻",
    "dmg": 6,
    "turns": 3
  },
  "custom:Derende Briar-Warden": {
    "name": "Derende Briar-Warden",
    "artPath": "images/monsters/encounters/derende_briar_warden.webp",
    "icon": "🌳",
    "dmg": 8,
    "turns": 3
  },
  "custom:Barnyard Dragonette": {
    "name": "Barnyard Dragonette",
    "artPath": "images/monsters/encounters/barnyard_dragonette.webp",
    "icon": "🐉",
    "dmg": 6,
    "turns": 3
  },
  "custom:Loyal Capybear": {
    "name": "Loyal Capybear",
    "artPath": "images/tokens/wildshape/capybear.png",
    "icon": "🐻",
    "dmg": 6,
    "turns": 3
  },
  "custom:Spectral Dire Wolf": {
    "name": "Spectral Dire Wolf",
    "artPath": "images/monsters/encounters/spectral_dire_wolf.webp",
    "icon": "🐺",
    "dmg": 5,
    "turns": 3
  },
  "custom:Arcane Viper": {
    "name": "Arcane Viper",
    "artPath": "images/monsters/encounters/arcane_viper.webp",
    "icon": "🐍",
    "dmg": 6,
    "turns": 3
  },
  "custom:Abyssal Tentacles": {
    "name": "Abyssal Tentacles",
    "artPath": "images/monsters/encounters/abyssal_tentacles.webp",
    "icon": "🐙",
    "dmg": 6,
    "turns": 3
  },
  "custom:Camazotz Bat Swarm": {
    "name": "Camazotz Bat Swarm",
    "artPath": "images/monsters/encounters/camazotz_bat_swarm.webp",
    "icon": "🦇",
    "dmg": 8,
    "turns": 4
  },
  "custom:Treant Sapling": {
    "name": "Treant Sapling",
    "artPath": "images/monsters/encounters/treant_sapling.webp",
    "icon": "🌳",
    "dmg": 7,
    "turns": 3
  },
  "custom:Umbral Tendrils": {
    "name": "Umbral Tendrils",
    "artPath": "images/monsters/encounters/umbral_tendrils.webp",
    "icon": "🌑",
    "dmg": 8,
    "turns": 3
  },
  "custom:Iron Sphere": {
    "name": "Iron Sphere",
    "artPath": "images/monsters/encounters/iron_sphere.webp",
    "icon": "⚙️",
    "dmg": 8,
    "turns": 3
  },
  "custom:Hyperborean Shade": {
    "name": "Hyperborean Shade",
    "artPath": "images/monsters/encounters/hyperborean_shade.webp",
    "icon": "💀",
    "dmg": 8,
    "turns": 3
  },
  "custom:Golden Griffon": {
    "name": "Golden Griffon",
    "artPath": "images/monsters/encounters/golden_griffon.webp",
    "icon": "🦅",
    "dmg": 10,
    "turns": 4
  },
  "custom:Oak Heart Treant": {
    "name": "Oak Heart Treant",
    "artPath": "images/monsters/encounters/oak_heart_treant.webp",
    "icon": "🌳",
    "dmg": 9,
    "turns": 4
  },
  "custom:Fabled Winter Alpha": {
    "name": "Fabled Winter Alpha",
    "artPath": "images/monsters/encounters/fabled_winter_alpha.webp",
    "icon": "🐺",
    "dmg": 9,
    "turns": 4
  }
});

/* Hostile creature profiles: encounter rewards, narrative, and scaling stay with the encounter. */
window.OAKHAVEN.Bestiary.enemies = Object.create(null);
window.OAKHAVEN.Bestiary.getEnemy = function(id) {
  const profile = this.enemies[id];
  if (!profile) throw new Error("Unknown bestiary enemy: " + id);
  return JSON.parse(JSON.stringify(profile));
};
Object.assign(window.OAKHAVEN.Bestiary.enemies, {
  "marblehead_cliff_crabs_1vsnpxx": {
    "ac": 10,
    "atk": 3,
    "dmg": 3,
    "hp": 16,
    "name": "Marblehead Cliff Crabs",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "sea_cave_bat_swarm_17fnd80": {
    "ac": 11,
    "atk": 3,
    "dmg": 3,
    "hp": 18,
    "name": "Sea-Cave Bat Swarm",
    "vuln": [
      "fire",
      "lightning"
    ]
  },
  "aberrant_tide_acolyte_bp54ys": {
    "abilities": [
      "poison_spit"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 22,
    "isBoss": true,
    "name": "Aberrant Tide Acolyte",
    "resist": [
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "greengloss_ravenfolk_scouts_1kttril": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 22,
    "name": "Greengloss Ravenfolk Scouts",
    "vuln": [
      "lightning"
    ]
  },
  "greengloss_jailor_1xals0r": {
    "abilities": [
      "shield_wall"
    ],
    "ac": 12,
    "atk": 4,
    "dmg": 4,
    "hp": 24,
    "name": "Greengloss Jailor"
  },
  "greengloss_cutthroats_3258z4": {
    "abilities": [
      "cleave"
    ],
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 26,
    "name": "Greengloss Cutthroats"
  },
  "greengloss_chieftain_zhfklb": {
    "abilities": [
      "cleave",
      "summon_minion"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 5,
    "hp": 30,
    "isBoss": true,
    "name": "Greengloss Chieftain",
    "vuln": [
      "lightning"
    ]
  },
  "greengloss_giant_ravens_sbkomb": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Greengloss Giant Ravens",
    "vuln": [
      "lightning",
      "fire"
    ]
  },
  "gragmir_s_goblinoid_raiders_ykp6f3": {
    "abilities": [
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Gragmir's Goblinoid Raiders"
  },
  "skorg_goblin_witchdoctor_o6bnzi": {
    "abilities": [
      "poison_spit"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Skorg, Goblin Witchdoctor",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "gragmir_the_clever_ogre_15n349j": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "isBoss": true,
    "name": "Gragmir the Clever Ogre",
    "resist": [
      "cold"
    ],
    "vuln": [
      "fire"
    ]
  },
  "sandstone_arcane_sentinels_bn0mxa": {
    "abilities": [
      "shield_wall"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 36,
    "name": "Sandstone Arcane Sentinels",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "bound_desert_mephits_6nbsh3": {
    "abilities": [
      "breath"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 34,
    "name": "Bound Desert Mephits",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "bastet_temple_zealots_4e0n3s": {
    "abilities": [
      "cleave"
    ],
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "name": "Bastet Temple Zealots",
    "resist": [
      "fire"
    ]
  },
  "asenath_risen_raganni_dnhi5d": {
    "abilities": [
      "summon_minion",
      "breath"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "isBoss": true,
    "name": "Asenath & Risen Raganni",
    "resist": [
      "necrotic",
      "fire"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "grimspire_phase_spiders_1vho3bb": {
    "abilities": [
      "poison_spit"
    ],
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Grimspire Phase Spiders",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire",
      "lightning"
    ]
  },
  "ethereal_brood_hunters_hv6uih": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 44,
    "name": "Ethereal Brood Hunters",
    "resist": [
      "poison",
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "phase_spider_matriarch_t59x2g": {
    "abilities": [
      "poison_spit",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "isBoss": true,
    "name": "Phase Spider Matriarch",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "rough_run_tower_guards_c1pbvt": {
    "abilities": [
      "shield_wall"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Rough Run Tower Guards",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "the_marauder_twins_m1500w": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 62,
    "isBoss": true,
    "name": "The Marauder Twins",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning",
      "fire"
    ]
  },
  "possessed_elven_pillar_far6dh": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 56,
    "name": "Possessed Elven Pillar",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "schism_echo_wardens_fyz67j": {
    "abilities": [
      "cleave"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Schism Echo Wardens",
    "resist": [
      "cold",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "astral_archive_sentinel_1fjzidj": {
    "abilities": [
      "cleave",
      "shield_wall",
      "breath"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 70,
    "isBoss": true,
    "name": "Astral Archive Sentinel",
    "resist": [
      "radiant",
      "poison"
    ],
    "vuln": [
      "necrotic"
    ]
  },
  "windward_guild_assassins_t9x5ux": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "name": "Windward Guild Assassins",
    "resist": [
      "poison"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "clockwork_vault_hounds_kiibnc": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 9,
    "hp": 66,
    "name": "Clockwork Vault Hounds",
    "resist": [
      "poison",
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "guildmaster_jerron_vaine_myg8qk": {
    "abilities": [
      "cleave",
      "poison_spit",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 10,
    "hp": 78,
    "isBoss": true,
    "name": "Guildmaster Jerron Vaine",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "cinder_wraith_invaders_10dwgc3": {
    "abilities": [
      "breath"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 72,
    "name": "Cinder-Wraith Invaders",
    "resist": [
      "fire",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "eclipse_shadow_fiends_btgq9h": {
    "abilities": [
      "cleave",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 10,
    "hp": 76,
    "name": "Eclipse Shadow-Fiends",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "the_gilded_apostate_1j1xgo": {
    "abilities": [
      "cleave",
      "breath",
      "summon_minion"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 90,
    "isBoss": true,
    "name": "The Gilded Apostate",
    "resist": [
      "fire",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "stormcaller_temple_guards_76ii3h": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "name": "Stormcaller Temple Guards"
  },
  "tempest_lightning_elementals_gthxd0": {
    "ac": 17,
    "atk": 11,
    "dmg": 11,
    "hp": 86,
    "name": "Tempest Lightning Elementals"
  },
  "high_stormcaller_of_the_peak_x8xnl3": {
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 104,
    "name": "High Stormcaller of the Peak"
  },
  "bloodstone_vampire_spawn_1yh2liv": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 11,
    "hp": 86,
    "name": "Bloodstone Vampire Spawn",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "crimson_blood_wraith_xpxohp": {
    "abilities": [
      "breath",
      "cleave"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 90,
    "name": "Crimson Blood-Wraith",
    "resist": [
      "necrotic",
      "physical"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "force"
    ]
  },
  "the_nightreaver_1sxbiho": {
    "abilities": [
      "summon_minion",
      "breath",
      "cleave"
    ],
    "ac": 18,
    "atk": 12,
    "dmg": 14,
    "hp": 112,
    "isBoss": true,
    "name": "The Nightreaver",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "shadow_fey_mirror_duelists_1gq5059": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 12,
    "hp": 92,
    "name": "Shadow Fey Mirror-Duelists",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "lunar_star_hounds_1u0cn9f": {
    "abilities": [
      "breath",
      "poison_spit"
    ],
    "ac": 18,
    "atk": 12,
    "dmg": 13,
    "hp": 96,
    "name": "Lunar Star-Hounds",
    "resist": [
      "radiant",
      "cold"
    ],
    "vuln": [
      "necrotic"
    ]
  },
  "the_lunar_knight_9ev98i": {
    "abilities": [
      "cleave",
      "shield_wall",
      "breath"
    ],
    "ac": 18,
    "atk": 13,
    "dmg": 15,
    "hp": 122,
    "isBoss": true,
    "name": "The Lunar Knight",
    "resist": [
      "radiant",
      "cold"
    ],
    "vuln": [
      "necrotic"
    ]
  },
  "ornfisk_kobold_scouts_7qjzrg": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 30,
    "name": "Ornfisk & Kobold Scouts",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "svetvik_execlactas_xdxtw8": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Svetvik & Execlactas",
    "resist": [
      "cold",
      "physical"
    ],
    "vuln": [
      "lightning",
      "acid"
    ]
  },
  "moregoth_kobold_guards_thsqti": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "name": "Moregoth & Kobold Guards",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "mossback_night_reavers_14k9yzx": {
    "abilities": [
      "cleave"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "name": "Mossback Night Reavers",
    "resist": [
      "poison",
      "cold"
    ],
    "vuln": [
      "fire"
    ]
  },
  "mossback_trollkin_shaman_1r9c78c": {
    "abilities": [
      "breath",
      "summon_minion"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Mossback Trollkin Shaman",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "coalkell_the_red_armored_ogre_fu7wcc": {
    "abilities": [
      "cleave",
      "shield_wall",
      "breath"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "isBoss": true,
    "name": "Coalkell the Red-Armored Ogre",
    "resist": [
      "fire",
      "physical"
    ],
    "vuln": [
      "lightning",
      "cold"
    ]
  },
  "dib_s_wagon_lackeys_133ltbv": {
    "abilities": [
      "cleave"
    ],
    "ac": 10,
    "atk": 3,
    "dmg": 3,
    "hp": 15,
    "name": "Dib's Wagon Lackeys",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "dib_halfling_chewer_guard_26gcns": {
    "abilities": [
      "shield_wall",
      "cleave"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "isBoss": true,
    "name": "Dib Halfling-Chewer & Guard",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "dib_s_goblin_sappers_170y7oo": {
    "abilities": [
      "poison_spit"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 22,
    "name": "Dib's Goblin Sappers",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "goblin_outrider_draft_worg_vttjer": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 25,
    "name": "Goblin Outrider & Draft-Worg",
    "resist": [],
    "vuln": [
      "fire"
    ]
  },
  "dib_captain_of_the_wagon_of_doom_12d0leu": {
    "abilities": [
      "shield_wall",
      "breath",
      "cleave"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 30,
    "isBoss": true,
    "name": "Dib, Captain of the Wagon of Doom",
    "resist": [
      "fire"
    ],
    "vuln": [
      "lightning",
      "acid"
    ]
  },
  "mharoti_occupation_patrol_1us1mc7": {
    "abilities": [
      "shield_wall",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 48,
    "name": "Mharoti Occupation Patrol",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "mharoti_relic_hunters_1nq1mkr": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "name": "Mharoti Relic-Hunters",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "maddened_labyrinth_shades_xe1yhb": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "name": "Maddened Labyrinth Shades",
    "undead": true
  },
  "fractured_maze_constructs_n9zett": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 56,
    "name": "Fractured Maze Constructs"
  },
  "avatar_of_the_mad_maze_1c3s9an": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "name": "Avatar of the Mad Maze"
  },
  "mharoti_dragon_sworn_host_1pt1gtc": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Mharoti Dragon-Sworn Host"
  },
  "mharoti_flame_dragon_13yje6s": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 76,
    "name": "Mharoti Flame-Dragon"
  },
  "sanguine_blood_pudding_29mho6": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 42,
    "name": "Sanguine Blood Pudding"
  },
  "alkava_s_blood_zombies_2a4ad7": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 44,
    "name": "Alkava's Blood Zombies",
    "undead": true
  },
  "sister_alkava_1557cwb": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 56,
    "name": "Sister Alkava"
  },
  "perfume_district_cutpurses_1sklj24": {
    "ac": 10,
    "atk": 3,
    "dmg": 3,
    "hp": 16,
    "name": "Perfume District Cutpurses"
  },
  "gnoll_enforcer_hyena_er5kaf": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Gnoll Enforcer & Hyena"
  },
  "hulgig_sporeborn_vuyz7y": {
    "ac": 10,
    "atk": 3,
    "dmg": 3,
    "hp": 16,
    "name": "Hulgig Sporeborn"
  },
  "waterway_sporeborn_beetles_uwjd1v": {
    "ac": 11,
    "atk": 3,
    "dmg": 3,
    "hp": 18,
    "name": "Waterway Sporeborn & Beetles"
  },
  "enok_corrupted_spore_lord_p3zoie": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 23,
    "name": "Enok, Corrupted Spore Lord"
  },
  "wharflings_dock_rats_zoyuye": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 10,
    "atk": 3,
    "dmg": 3,
    "hp": 16,
    "name": "Wharflings & Dock Rats",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "matimer_the_doppelrat_yh9ftz": {
    "abilities": [
      "summon_minion",
      "poison_spit",
      "cleave"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 21,
    "isBoss": true,
    "name": "Matimer the Doppelrat",
    "resist": [
      "poison",
      "psychic"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "everforge_kobold_patrol_1e3gv42": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 22,
    "name": "Everforge Kobold Patrol",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "igbalneum_flame_wyrmling_mejcbs": {
    "abilities": [
      "breath",
      "cleave",
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 32,
    "isBoss": true,
    "name": "Igbalneum, Flame Wyrmling",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "rotten_kings_enforcers_vgws7e": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 30,
    "name": "Rotten Kings Enforcers",
    "resist": [
      "poison"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "king_sketch_wererat_lord_1icd2vy": {
    "abilities": [
      "summon_minion",
      "poison_spit",
      "cleave"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "isBoss": true,
    "name": "King Sketch, Wererat Lord",
    "resist": [
      "poison",
      "physical"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "guild_clockwork_guardians_5zf53p": {
    "abilities": [
      "shield_wall",
      "cleave"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Guild Clockwork Guardians",
    "resist": [
      "poison",
      "psychic"
    ],
    "vuln": [
      "lightning",
      "force"
    ]
  },
  "azza_lightning_gremlins_1k8uwp9": {
    "abilities": [
      "nova",
      "summon_minion",
      "shield_wall"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "isBoss": true,
    "name": "Azza Lightning Gremlins",
    "resist": [
      "lightning"
    ],
    "vuln": [
      "cold",
      "force"
    ]
  },
  "yggdrasil_ice_lindwurm_1k27a5i": {
    "abilities": [
      "breath",
      "seismic_slam",
      "shield_wall"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "isBoss": true,
    "name": "Yggdrasil Ice Lindwurm",
    "resist": [
      "cold"
    ],
    "vuln": [
      "fire"
    ]
  },
  "press_ganged_ravenfolk_6un7q1": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Press-Ganged Ravenfolk",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "naydleh_s_sand_miragers_xjbumc": {
    "abilities": [
      "nova",
      "soul_drain"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Naydleh's Sand-Miragers",
    "resist": [
      "fire",
      "psychic"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "imsim_the_trickster_dau_2m4bk6": {
    "abilities": [
      "nova",
      "summon_minion",
      "breath"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 44,
    "isBoss": true,
    "name": "Imsim the Trickster Dau",
    "resist": [
      "fire",
      "psychic"
    ],
    "vuln": [
      "cold",
      "force"
    ]
  },
  "inheritor_pirate_acolytes_c7m1hl": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 42,
    "name": "Inheritor Pirate Acolytes",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning",
      "radiant"
    ]
  },
  "captain_jarzon_of_the_inheritor_xxp8z4": {
    "abilities": [
      "soul_drain",
      "summon_minion",
      "cleave"
    ],
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 56,
    "isBoss": true,
    "name": "Captain Jarzon of the Inheritor",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "lightning",
      "radiant"
    ]
  },
  "temple_night_scorpions_1q5cczw": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 44,
    "name": "Temple Night Scorpions",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire",
      "cold"
    ]
  },
  "sanvi_s_oculo_swarm_l44ku7": {
    "abilities": [
      "nova",
      "soul_drain",
      "shield_wall"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "isBoss": true,
    "name": "Sanvi's Oculo Swarm",
    "resist": [
      "psychic",
      "arcane"
    ],
    "vuln": [
      "radiant",
      "force"
    ]
  },
  "zaeriez_s_lake_troll_19x5d6j": {
    "abilities": [
      "seismic_slam",
      "cleave"
    ],
    "ac": 14,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "name": "Zaeriez's Lake Troll",
    "resist": [
      "cold",
      "poison"
    ],
    "vuln": [
      "fire",
      "acid"
    ]
  },
  "zaeriez_lake_rusalka_704hl0": {
    "abilities": [
      "soul_drain",
      "poison_spit",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 62,
    "isBoss": true,
    "name": "Zaeriez, Lake Rusalka",
    "resist": [
      "cold",
      "poison"
    ],
    "vuln": [
      "fire",
      "lightning"
    ]
  },
  "carnivorous_termite_swarm_rka2yi": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 50,
    "name": "Carnivorous Termite Swarm",
    "resist": [
      "acid"
    ],
    "vuln": [
      "fire",
      "force"
    ]
  },
  "three_spawn_of_arbeyach_l1gn": {
    "abilities": [
      "summon_minion",
      "poison_spit",
      "seismic_slam"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "isBoss": true,
    "name": "Three Spawn of Arbeyach",
    "resist": [
      "poison",
      "fire"
    ],
    "vuln": [
      "radiant",
      "cold"
    ]
  },
  "deep_ones_coral_drake_1vku2eo": {
    "abilities": [
      "breath",
      "cleave"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Deep Ones & Coral Drake",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "deep_one_abyssal_priests_s12plt": {
    "abilities": [
      "soul_drain",
      "nova"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 62,
    "name": "Deep One Abyssal Priests",
    "resist": [
      "cold",
      "psychic"
    ],
    "vuln": [
      "lightning",
      "radiant"
    ]
  },
  "idolic_deity_of_shar_ngolyeth_15hsa0s": {
    "abilities": [
      "seismic_slam",
      "shield_wall",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 74,
    "isBoss": true,
    "name": "Idolic Deity of Shar-Ngolyeth",
    "resist": [
      "cold",
      "physical",
      "psychic"
    ],
    "vuln": [
      "lightning",
      "force"
    ]
  },
  "red_cliff_raiders_wyvern_12e7vhj": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 62,
    "name": "Red Cliff Raiders & Wyvern",
    "resist": [
      "poison"
    ],
    "vuln": [
      "cold",
      "lightning"
    ]
  },
  "zahiil_half_blue_dragon_mage_jk1syi": {
    "abilities": [
      "breath",
      "nova",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 78,
    "isBoss": true,
    "name": "Zahiil, Half-Blue Dragon Mage",
    "resist": [
      "lightning",
      "arcane"
    ],
    "vuln": [
      "cold",
      "force"
    ]
  },
  "blood_reed_guardians_ge6ijp": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "name": "Blood-Reed Guardians",
    "resist": [
      "poison",
      "bludgeoning"
    ],
    "vuln": [
      "fire",
      "slashing"
    ]
  },
  "liori_ijith_red_hag_sisters_5ak23p": {
    "abilities": [
      "soul_drain",
      "poison_spit",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 78,
    "isBoss": true,
    "name": "Liori & Ijith, Red Hag Sisters",
    "resist": [
      "necrotic",
      "poison"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "scorpion_tomb_guardians_18amv6n": {
    "abilities": [
      "poison_spit",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 66,
    "name": "Scorpion Tomb Guardians",
    "resist": [
      "poison",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "the_scorpion_prince_1tb3d9j": {
    "abilities": [
      "poison_spit",
      "soul_drain",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 80,
    "isBoss": true,
    "name": "The Scorpion Prince",
    "resist": [
      "poison",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "dark_forest_giant_spiders_k604lr": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 62,
    "name": "Dark Forest Giant Spiders",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "twin_elder_shadow_drakes_1yglltm": {
    "abilities": [
      "breath",
      "cleave",
      "nova"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "isBoss": true,
    "name": "Twin Elder Shadow Drakes",
    "resist": [
      "necrotic",
      "cold"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "shadow_fey_outriders_1lzqjmx": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 64,
    "name": "Shadow Fey Outriders",
    "resist": [
      "necrotic"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "shadow_fey_huntress_hound_1p8gwze": {
    "abilities": [
      "soul_drain",
      "summon_minion",
      "cleave"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "isBoss": true,
    "name": "Shadow Fey Huntress & Hound",
    "resist": [
      "necrotic",
      "cold"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "noctiny_crypt_servants_1eje0a": {
    "abilities": [
      "soul_drain",
      "cleave"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 70,
    "name": "Noctiny Crypt-Servants",
    "resist": [
      "necrotic",
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "king_in_silver_fext_princes_13i4lak": {
    "abilities": [
      "soul_drain",
      "shield_wall",
      "summon_minion",
      "cleave"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 90,
    "isBoss": true,
    "name": "King in Silver & Fext Princes",
    "resist": [
      "necrotic",
      "cold",
      "physical"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "nihileth_sahuagin_guard_xxs23g": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 78,
    "name": "Nihileth Sahuagin Guard",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "lightning",
      "radiant"
    ]
  },
  "nihileth_undead_aboleth_1xxboph": {
    "abilities": [
      "nova",
      "soul_drain",
      "poison_spit",
      "summon_minion"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 13,
    "hp": 100,
    "isBoss": true,
    "name": "Nihileth, Undead Aboleth",
    "resist": [
      "cold",
      "necrotic",
      "psychic"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "lightning"
    ]
  },
  "cruor_druids_sap_demons_11p3hbq": {
    "abilities": [
      "poison_spit",
      "soul_drain"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "name": "Cruor Druids & Sap Demons",
    "resist": [
      "necrotic",
      "poison"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "mother_congeala_blood_hag_jiqbo1": {
    "abilities": [
      "soul_drain",
      "summon_minion",
      "nova"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 102,
    "isBoss": true,
    "name": "Mother Congeala, Blood Hag",
    "resist": [
      "necrotic",
      "poison"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "imperial_iron_ghoul_squad_apaoq": {
    "abilities": [
      "shield_wall",
      "cleave"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 11,
    "hp": 84,
    "name": "Imperial Iron Ghoul Squad",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "lightning"
    ]
  },
  "the_iron_marshal_rzpv0k": {
    "abilities": [
      "shield_wall",
      "seismic_slam",
      "summon_minion",
      "cleave"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 104,
    "isBoss": true,
    "name": "The Iron Marshal",
    "resist": [
      "necrotic",
      "poison",
      "physical"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "lightning"
    ]
  },
  "officer_naragal_ghouls_szxhvc": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 16,
    "atk": 11,
    "dmg": 11,
    "hp": 82,
    "name": "Officer Naragal & Ghouls",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "hada_s_deep_drake_p3fmwq": {
    "abilities": [
      "seismic_slam",
      "breath",
      "cleave"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 104,
    "isBoss": true,
    "name": "Hada's Deep Drake",
    "resist": [
      "acid",
      "cold"
    ],
    "vuln": [
      "lightning",
      "radiant"
    ]
  },
  "karakin_aram_mercenaries_rku8t0": {
    "abilities": [
      "nova",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 11,
    "dmg": 12,
    "hp": 86,
    "name": "Karakin Aram & Mercenaries",
    "resist": [
      "fire"
    ],
    "vuln": [
      "psychic",
      "poison"
    ]
  },
  "thont_aisk_the_titanoboa_1n9zxzw": {
    "abilities": [
      "seismic_slam",
      "cleave",
      "poison_spit"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 14,
    "hp": 108,
    "isBoss": true,
    "name": "Thont-Aisk the Titanoboa",
    "resist": [
      "poison",
      "bludgeoning"
    ],
    "vuln": [
      "cold",
      "slashing"
    ]
  },
  "beldestan_sky_stalkers_1q4shpc": {
    "abilities": [
      "cleave",
      "soul_drain"
    ],
    "ac": 18,
    "atk": 13,
    "dmg": 14,
    "hp": 106,
    "name": "Beldestan Sky-Stalkers",
    "resist": [
      "cold",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "vampire_warlock_valeed_voidlings_xvr78k": {
    "abilities": [
      "summon_minion",
      "nova",
      "soul_drain"
    ],
    "ac": 19,
    "atk": 14,
    "dmg": 16,
    "hp": 132,
    "isBoss": true,
    "name": "Vampire Warlock Valeed & Voidlings",
    "resist": [
      "cold",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "void_citadel_star_minions_sdt31v": {
    "abilities": [
      "nova",
      "poison_spit"
    ],
    "ac": 18,
    "atk": 13,
    "dmg": 15,
    "hp": 112,
    "name": "Void Citadel Star-Minions",
    "resist": [
      "cold",
      "psychic"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "yrsinestra_the_void_dragon_1jo382s": {
    "abilities": [
      "nova",
      "breath",
      "seismic_slam",
      "summon_minion"
    ],
    "ac": 19,
    "atk": 15,
    "dmg": 17,
    "hp": 146,
    "isBoss": true,
    "name": "Yrsinestra the Void Dragon",
    "resist": [
      "cold",
      "necrotic",
      "psychic"
    ],
    "vuln": [
      "radiant",
      "force"
    ]
  },
  "caragorn_s_forest_shadows_1qlykg2": {
    "abilities": [
      "soul_drain",
      "cleave"
    ],
    "ac": 18,
    "atk": 13,
    "dmg": 14,
    "hp": 108,
    "name": "Caragorn's Forest Shadows",
    "resist": [
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "starless_slate_gargoyle_by7ab2": {
    "abilities": [
      "shield_wall",
      "seismic_slam"
    ],
    "ac": 18,
    "atk": 14,
    "dmg": 15,
    "hp": 118,
    "name": "Starless Slate Gargoyle",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "the_umbral_vampire_triangle_1r5q7ca": {
    "abilities": [
      "soul_drain",
      "cleave",
      "summon_minion",
      "nova"
    ],
    "ac": 19,
    "atk": 15,
    "dmg": 17,
    "hp": 148,
    "isBoss": true,
    "name": "The Umbral Vampire Triangle",
    "resist": [
      "cold",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "shadow_fey_envoy_s_assassins_1wpvv65": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Shadow Fey Envoy's Assassins",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "thuvis_cloudshadow_darkstone_sculptor_1byhnid": {
    "abilities": [
      "shield_wall",
      "seismic_slam",
      "soul_drain"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 74,
    "isBoss": true,
    "name": "Thuvis Cloudshadow & Darkstone Sculptor",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "radiant",
      "lightning"
    ]
  },
  "baron_suvid_of_the_shadow_court_xm7gzj": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "name": "Baron Suvid of the Shadow Court",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "lords_of_light_trial_keeper_1afkpe3": {
    "abilities": [
      "nova",
      "shield_wall",
      "seismic_slam"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 78,
    "isBoss": true,
    "name": "Lords of Light Trial-Keeper",
    "resist": [
      "radiant",
      "force"
    ],
    "vuln": [
      "necrotic",
      "lightning"
    ]
  },
  "the_black_prince_raven_assassins_p2v97h": {
    "abilities": [
      "cleave",
      "shield_wall",
      "summon_minion",
      "soul_drain"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 90,
    "isBoss": true,
    "name": "The Black Prince & Raven Assassins",
    "resist": [
      "necrotic",
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "akyishigal_s_chittering_emissaries_1hrmvo8": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 68,
    "name": "Akyishigal's Chittering Emissaries",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "ancient_eye_golem_shadow_beasts_1lm2822": {
    "abilities": [
      "nova",
      "shield_wall"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 86,
    "name": "Ancient Eye Golem & Shadow Beasts",
    "resist": [
      "psychic",
      "necrotic"
    ],
    "vuln": [
      "lightning",
      "radiant"
    ]
  },
  "the_moonlit_king_court_devils_16qih0q": {
    "abilities": [
      "nova",
      "summon_minion",
      "shield_wall",
      "soul_drain"
    ],
    "ac": 18,
    "atk": 12,
    "dmg": 14,
    "hp": 108,
    "isBoss": true,
    "name": "The Moonlit King & Court Devils",
    "resist": [
      "cold",
      "necrotic",
      "fire"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "fire_cultists_agnibarras_1xpvt1g": {
    "abilities": [
      "breath",
      "cleave"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 30,
    "name": "Fire Cultists & Agnibarras",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "dr_ezra_freejus_imp_shemoto_i8hmv3": {
    "abilities": [
      "breath",
      "nova",
      "summon_minion"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "isBoss": true,
    "name": "Dr. Ezra Freejus & Imp Shemoto",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "cultists_of_chittr_k_k_1x2lnck": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "name": "Cultists of Chittr'k'k",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "jeeb_kraatuhl_fleabit_1oaug43": {
    "abilities": [
      "poison_spit",
      "soul_drain",
      "summon_minion"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 44,
    "isBoss": true,
    "name": "Jeeb Kraatuhl & Fleabit",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "rathsys_rattok_demon_183d0mw": {
    "abilities": [
      "poison_spit",
      "soul_drain"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 50,
    "name": "Rathsys, Rattok Demon",
    "resist": [
      "poison",
      "fire"
    ],
    "vuln": [
      "radiant",
      "cold"
    ]
  },
  "abyssal_rat_king_11d2zsr": {
    "abilities": [
      "summon_minion",
      "poison_spit",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "isBoss": true,
    "name": "Abyssal Rat King",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "gnawing_thirst_vermin_servers_1azcwgr": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Gnawing Thirst Vermin-Servers",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "howling_moon_cultists_1h45pc0": {
    "abilities": [
      "cleave",
      "soul_drain"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 50,
    "name": "Howling Moon Cultists",
    "resist": [
      "psychic"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "meziwah_matriarch_lamia_1k3k05q": {
    "abilities": [
      "soul_drain",
      "poison_spit",
      "nova"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "isBoss": true,
    "name": "Meziwah, Matriarch Lamia",
    "resist": [
      "poison",
      "psychic"
    ],
    "vuln": [
      "radiant",
      "cold"
    ]
  },
  "hurkl_loyal_shadhavar_1p4fs9n": {
    "abilities": [
      "cleave",
      "soul_drain"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 62,
    "name": "Hurkl & Loyal Shadhavar",
    "resist": [
      "necrotic",
      "cold"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "jaffmin_shadow_fey_pattern_dancer_pfy10l": {
    "abilities": [
      "nova",
      "cleave",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 68,
    "isBoss": true,
    "name": "Jaffmin, Shadow Fey Pattern Dancer",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "infernal_gale_imps_brbj4q": {
    "abilities": [
      "poison_spit",
      "nova"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "name": "Infernal Gale-Imps",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "wind_s_harp_devil_19k2exv": {
    "abilities": [
      "nova",
      "seismic_slam",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "isBoss": true,
    "name": "Wind's Harp Devil",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "glacial_cairn_ghouls_1w7l1hk": {
    "abilities": [
      "soul_drain",
      "cleave"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 70,
    "name": "Glacial Cairn Ghouls",
    "resist": [
      "cold",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "mother_rime_ursa_polari_2fpxpj": {
    "abilities": [
      "seismic_slam",
      "breath",
      "soul_drain",
      "summon_minion"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 92,
    "isBoss": true,
    "name": "Mother Rime & Ursa Polari",
    "resist": [
      "cold",
      "necrotic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "king_qalqat_s_kobold_guard_mde6w7": {
    "abilities": [
      "shield_wall",
      "poison_spit"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 78,
    "name": "King Qalqat's Kobold Guard",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold",
      "force"
    ]
  },
  "king_qalqat_war_chaplain_brustival_1bi0e5y": {
    "abilities": [
      "breath",
      "shield_wall",
      "summon_minion",
      "cleave"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 102,
    "isBoss": true,
    "name": "King Qalqat & War Chaplain Brustival",
    "resist": [
      "fire",
      "lightning"
    ],
    "vuln": [
      "cold",
      "force"
    ]
  },
  "venom_maw_marsh_cultists_wkm1nc": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 92,
    "name": "Venom Maw Marsh Cultists",
    "resist": [
      "poison",
      "acid"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "venom_maw_hydra_1xpvvn7": {
    "abilities": [
      "poison_spit",
      "breath",
      "seismic_slam",
      "cleave"
    ],
    "ac": 18,
    "atk": 13,
    "dmg": 15,
    "hp": 120,
    "isBoss": true,
    "name": "Venom Maw Hydra",
    "resist": [
      "acid",
      "poison"
    ],
    "vuln": [
      "fire",
      "cold"
    ]
  },
  "shaman_sisskuss_dust_goblins_iivf2l": {
    "abilities": [
      "poison_spit",
      "summon_minion",
      "cleave"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "isBoss": true,
    "name": "Shaman Sisskuss & Dust Goblins",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "qorgeth_s_wormhearted_raiders_11ctv2s": {
    "abilities": [
      "poison_spit",
      "soul_drain"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Qorgeth's Wormhearted Raiders",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "cursed_worm_avatar_of_the_crypt_j2hmjp": {
    "abilities": [
      "poison_spit",
      "seismic_slam",
      "summon_minion"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "isBoss": true,
    "name": "Cursed Worm-Avatar of the Crypt",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "wormheart_suffragans_1eocdh3": {
    "abilities": [
      "soul_drain",
      "poison_spit"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "name": "Wormheart Suffragans",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "malakbel_of_certain_decay_kvb5vy": {
    "abilities": [
      "breath",
      "poison_spit",
      "soul_drain",
      "nova"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 66,
    "isBoss": true,
    "name": "Malakbel of Certain Decay",
    "resist": [
      "fire",
      "necrotic",
      "poison"
    ],
    "vuln": [
      "radiant",
      "cold"
    ]
  },
  "lord_vermin_s_umbers_1vl74k7": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 44,
    "name": "Lord Vermin's Umbers",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "umber_crypt_warden_f2eac0": {
    "abilities": [
      "poison_spit",
      "cleave",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "isBoss": true,
    "name": "Umber Crypt-Warden",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "sons_of_vael_turog_istmih": {
    "abilities": [
      "nova",
      "shield_wall"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Sons of Vael Turog",
    "resist": [
      "psychic",
      "force"
    ],
    "vuln": [
      "lightning",
      "radiant"
    ]
  },
  "ixaranum_young_void_dragon_k08ir4": {
    "abilities": [
      "breath",
      "nova",
      "seismic_slam",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 76,
    "isBoss": true,
    "name": "Ixaranum, Young Void Dragon",
    "resist": [
      "necrotic",
      "psychic",
      "cold"
    ],
    "vuln": [
      "radiant",
      "force"
    ]
  },
  "wastes_void_hounds_1b97dp3": {
    "abilities": [
      "cleave",
      "nova"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "name": "Wastes Void-Hounds",
    "resist": [
      "necrotic",
      "psychic"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "odjanbago_s_gnoll_archthieves_drnjld": {
    "abilities": [
      "cleave",
      "nova"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "name": "Odjanbago's Gnoll Archthieves",
    "resist": [
      "lightning"
    ],
    "vuln": [
      "cold"
    ]
  },
  "odjanbago_gnoll_archthief_matriarch_uszc8m": {
    "abilities": [
      "cleave",
      "nova",
      "shield_wall",
      "seismic_slam"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "isBoss": true,
    "name": "Odjanbago, Gnoll Archthief Matriarch",
    "resist": [
      "lightning",
      "thunder"
    ],
    "vuln": [
      "cold",
      "acid"
    ]
  },
  "deskorma_corpse_tearer_champions_1fl1h45": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 17,
    "atk": 10,
    "dmg": 11,
    "hp": 76,
    "name": "Deskorma & Corpse Tearer Champions",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "lightning"
    ]
  },
  "the_masked_warden_of_gonderif_1020b86": {
    "abilities": [
      "cleave",
      "shield_wall",
      "soul_drain",
      "seismic_slam"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 92,
    "isBoss": true,
    "name": "The Masked Warden of Gonderif",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "dragon_cult_glacier_orcs_kl57yf": {
    "abilities": [
      "cleave",
      "breath"
    ],
    "ac": 16,
    "atk": 11,
    "dmg": 11,
    "hp": 82,
    "name": "Dragon Cult & Glacier Orcs",
    "resist": [
      "cold"
    ],
    "vuln": [
      "fire"
    ]
  },
  "glazhael_adult_white_dragon_1x2v3yk": {
    "abilities": [
      "breath",
      "seismic_slam",
      "shield_wall",
      "cleave"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 14,
    "hp": 108,
    "isBoss": true,
    "name": "Glazhael, Adult White Dragon",
    "resist": [
      "cold"
    ],
    "vuln": [
      "fire"
    ]
  },
  "sweet_hasna_thieves_guild_dogs_1pg46rd": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "isBoss": true,
    "name": "Sweet Hasna & Thieves' Guild Dogs",
    "resist": [
      "poison"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "sanctuary_sand_undead_qtu57j": {
    "abilities": [
      "cleave",
      "soul_drain"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "name": "Sanctuary Sand-Undead",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "abdul_haqq_imp_sharbit_16e6j1s": {
    "abilities": [
      "poison_spit",
      "cleave",
      "summon_minion"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "isBoss": true,
    "name": "Abdul-Haqq & Imp Sharbit",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "growling_sanctuary_guardians_vyw2ib": {
    "abilities": [
      "seismic_slam",
      "soul_drain"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 50,
    "name": "Growling Sanctuary Guardians",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "high_keeper_of_the_growling_sanctuary_15k9bo5": {
    "abilities": [
      "soul_drain",
      "shield_wall",
      "nova",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "isBoss": true,
    "name": "High Keeper of the Growling Sanctuary",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "undercity_ghoul_scouts_lo3lr2": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 24,
    "name": "Undercity Ghoul Scouts",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "darakhul_temple_envoy_19gx8rz": {
    "abilities": [
      "soul_drain",
      "summon_minion",
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 32,
    "isBoss": true,
    "name": "Darakhul Temple Envoy",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "krakovar_undead_patrol_fzpwkx": {
    "abilities": [
      "cleave",
      "soul_drain"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Krakovar Undead Patrol",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "vukas_shroudson_darakhul_spymaster_12fy45x": {
    "abilities": [
      "poison_spit",
      "soul_drain",
      "summon_minion"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "isBoss": true,
    "name": "Vukas Shroudson, Darakhul Spymaster",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "cursed_multitude_vanguard_1kd6tig": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "name": "Cursed Multitude Vanguard",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "the_blood_bride_darakhul_groom_1veh1e0": {
    "abilities": [
      "soul_drain",
      "nova",
      "summon_minion",
      "poison_spit"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 10,
    "hp": 68,
    "isBoss": true,
    "name": "The Blood Bride & Darakhul Groom",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "siwal_necropolis_ghuls_izy9eh": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 66,
    "name": "Siwal Necropolis Ghuls",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "the_ancient_ghul_king_1of0d9m": {
    "abilities": [
      "soul_drain",
      "seismic_slam",
      "summon_minion",
      "shield_wall"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 84,
    "isBoss": true,
    "name": "The Ancient Ghul King",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "withered_hand_derro_ghouls_nnyfo6": {
    "abilities": [
      "poison_spit",
      "nova"
    ],
    "ac": 16,
    "atk": 11,
    "dmg": 11,
    "hp": 82,
    "name": "Withered Hand Derro & Ghouls",
    "resist": [
      "necrotic",
      "psychic"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "gondecap_underworld_cave_dragon_1bofwrw": {
    "abilities": [
      "breath",
      "seismic_slam",
      "cleave",
      "shield_wall"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 14,
    "hp": 106,
    "isBoss": true,
    "name": "Gondecap, Underworld Cave Dragon",
    "resist": [
      "poison",
      "acid",
      "necrotic"
    ],
    "vuln": [
      "radiant",
      "cold"
    ]
  },
  "vandekhul_hunger_knights_ntenvx": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 18,
    "atk": 12,
    "dmg": 13,
    "hp": 94,
    "name": "Vandekhul Hunger-Knights",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "duke_morreto_radomir_marrowblight_jur46u": {
    "abilities": [
      "soul_drain",
      "nova",
      "summon_minion",
      "seismic_slam"
    ],
    "ac": 18,
    "atk": 13,
    "dmg": 16,
    "hp": 128,
    "isBoss": true,
    "name": "Duke Morreto & Radomir Marrowblight",
    "resist": [
      "necrotic",
      "poison",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "khangi_jann_s_souk_bruisers_ze4no4": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Khangi-Jann's Souk Bruisers",
    "resist": [
      "fire"
    ],
    "vuln": [
      "psychic"
    ]
  },
  "festival_curse_weaver_z3cqyf": {
    "abilities": [
      "nova",
      "poison_spit",
      "soul_drain"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "isBoss": true,
    "name": "Festival Curse-Weaver",
    "resist": [
      "psychic",
      "poison"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "nargoth_void_cult_scouts_boqx03": {
    "abilities": [
      "nova",
      "cleave"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "name": "Nargoth Void-Cult Scouts",
    "resist": [
      "psychic"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "nargoth_cult_captain_zealots_1ob07ge": {
    "abilities": [
      "cleave",
      "shield_wall",
      "nova"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 44,
    "isBoss": true,
    "name": "Nargoth Cult Captain & Zealots",
    "resist": [
      "psychic",
      "necrotic"
    ],
    "vuln": [
      "radiant",
      "force"
    ]
  },
  "star_cult_cloister_sentries_150zxsp": {
    "abilities": [
      "poison_spit",
      "nova"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Star-Cult Cloister Sentries",
    "resist": [
      "psychic"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "void_touched_tomb_guardians_i7ryf5": {
    "abilities": [
      "shield_wall",
      "soul_drain"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Void-Touched Tomb Guardians",
    "resist": [
      "necrotic",
      "psychic"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "void_high_priest_star_horror_1xcdq7h": {
    "abilities": [
      "nova",
      "soul_drain",
      "summon_minion",
      "seismic_slam"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "isBoss": true,
    "name": "Void High Priest & Star-Horror",
    "resist": [
      "necrotic",
      "psychic",
      "cold"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "airless_tomb_mummies_1mwfdmc": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "name": "Airless Tomb Mummies",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "the_breathless_pharaoh_ey4hox": {
    "abilities": [
      "soul_drain",
      "breath",
      "summon_minion",
      "shield_wall"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "isBoss": true,
    "name": "The Breathless Pharaoh",
    "resist": [
      "necrotic",
      "poison",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "traitors_of_the_crossroads_company_12f6qv": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Traitors of the Crossroads Company",
    "resist": [
      "cold"
    ],
    "vuln": [
      "fire",
      "psychic"
    ]
  },
  "the_crossroads_conspirator_1e0zj7j": {
    "abilities": [
      "poison_spit",
      "cleave",
      "summon_minion"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "isBoss": true,
    "name": "The Crossroads Conspirator",
    "resist": [
      "poison",
      "cold"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "haltopar_bridge_ogres_v0p15s": {
    "abilities": [
      "seismic_slam",
      "cleave"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Haltopar & Bridge Ogres",
    "resist": [
      "bludgeoning",
      "cold"
    ],
    "vuln": [
      "fire",
      "psychic"
    ]
  },
  "urgenef_dire_badgers_1h5dems": {
    "abilities": [
      "breath",
      "seismic_slam",
      "summon_minion"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "isBoss": true,
    "name": "Urgenef & Dire Badgers",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "lightning"
    ]
  },
  "mhalmet_casino_enforcers_1cc01lb": {
    "abilities": [
      "shield_wall",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Mhalmet Casino Enforcers",
    "resist": [
      "bludgeoning"
    ],
    "vuln": [
      "psychic",
      "lightning"
    ]
  },
  "black_table_myrmidon_squad_17yhygn": {
    "abilities": [
      "shield_wall",
      "nova",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 56,
    "isBoss": true,
    "name": "Black Table Myrmidon Squad",
    "resist": [
      "poison",
      "psychic"
    ],
    "vuln": [
      "lightning",
      "acid"
    ]
  },
  "devinshire_s_river_mercs_hekam5": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 42,
    "name": "Devinshire's River-Mercs",
    "resist": [
      "cold"
    ],
    "vuln": [
      "fire",
      "lightning"
    ]
  },
  "guardian_wight_of_thorn_1jdy9vv": {
    "abilities": [
      "soul_drain",
      "shield_wall",
      "summon_minion"
    ],
    "ac": 14,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "isBoss": true,
    "name": "Guardian Wight of Thorn",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "prof_skein_devinshire_mercs_12z9fxn": {
    "abilities": [
      "nova",
      "poison_spit",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "isBoss": true,
    "name": "Prof. Skein Devinshire & Mercs",
    "resist": [
      "cold",
      "psychic"
    ],
    "vuln": [
      "lightning",
      "fire"
    ]
  },
  "karbekul_s_dust_goblin_vanguard_1i91hx5": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Karbekul's Dust Goblin Vanguard",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "karbekul_four_fingers_shamans_53a43q": {
    "abilities": [
      "breath",
      "nova",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 72,
    "isBoss": true,
    "name": "Karbekul Four-Fingers & Shamans",
    "resist": [
      "fire",
      "force"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "spore_bound_drones_fungi_4a1r8z": {
    "abilities": [
      "poison_spit",
      "nova"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 66,
    "name": "Spore-Bound Drones & Fungi",
    "resist": [
      "poison",
      "psychic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "mi_go_star_hive_overseers_h99dwm": {
    "abilities": [
      "nova",
      "soul_drain",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 84,
    "isBoss": true,
    "name": "Mi-Go Star-Hive Overseers",
    "resist": [
      "cold",
      "psychic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "marrow_mine_scavengers_e2zr1": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 10,
    "atk": 3,
    "dmg": 3,
    "hp": 17,
    "name": "Marrow-Mine Scavengers",
    "resist": [
      "poison",
      "bludgeoning"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "fossilized_marrow_hulk_4v2jml": {
    "abilities": [
      "seismic_slam",
      "soul_drain",
      "shield_wall"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 22,
    "isBoss": true,
    "name": "Fossilized Marrow-Hulk",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "pallon_s_drowned_crew_127ydf4": {
    "abilities": [
      "cleave",
      "soul_drain"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 24,
    "name": "Pallon's Drowned Crew",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "lightning"
    ]
  },
  "pallon_s_vault_sentinel_3oy8rl": {
    "abilities": [
      "shield_wall",
      "seismic_slam",
      "nova"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "isBoss": true,
    "name": "Pallon's Vault Sentinel",
    "resist": [
      "poison",
      "psychic"
    ],
    "vuln": [
      "lightning",
      "fire"
    ]
  },
  "mamura_in_keeper_s_armor_hzlukf": {
    "abilities": [
      "shield_wall",
      "nova"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Mamura in Keeper's Armor",
    "resist": [
      "force",
      "psychic"
    ],
    "vuln": [
      "lightning",
      "radiant"
    ]
  },
  "claret_wellspring_elemental_1i8t30f": {
    "abilities": [
      "cleave",
      "poison_spit",
      "nova"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "isBoss": true,
    "name": "Claret Wellspring Elemental",
    "resist": [
      "fire",
      "poison",
      "bludgeoning"
    ],
    "vuln": [
      "cold",
      "lightning"
    ]
  },
  "powder_glazed_gang_enforcers_1x6ribw": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "name": "Powder-Glazed Gang Enforcers",
    "resist": [
      "psychic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "emit_aspect_of_xlrieh_oc_adeh92": {
    "abilities": [
      "nova",
      "soul_drain",
      "summon_minion"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "isBoss": true,
    "name": "Emit & Aspect of Xlrieh'oc",
    "resist": [
      "psychic",
      "cold"
    ],
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "oithois_white_dragon_halicix_10selw8": {
    "abilities": [
      "breath",
      "seismic_slam",
      "nova"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 66,
    "isBoss": true,
    "name": "Oithois & White Dragon Halicix",
    "resist": [
      "cold",
      "force"
    ],
    "vuln": [
      "fire",
      "lightning"
    ]
  },
  "glacial_ice_mephits_1ltw709": {
    "abilities": [
      "breath",
      "nova"
    ],
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 44,
    "name": "Glacial Ice Mephits",
    "resist": [
      "cold"
    ],
    "vuln": [
      "fire",
      "bludgeoning"
    ]
  },
  "wake_blighted_scavengers_mcc9vz": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Wake-Blighted Scavengers",
    "resist": [
      "poison",
      "acid"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "abyssal_wake_ravager_8b3ivt": {
    "abilities": [
      "breath",
      "cleave",
      "poison_spit"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 86,
    "isBoss": true,
    "name": "Abyssal Wake-Ravager",
    "resist": [
      "poison",
      "acid"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "enraged_giant_dogmoles_lf16dp": {
    "ac": 15,
    "atk": 9,
    "dmg": 10,
    "hp": 66,
    "name": "Enraged Giant Dogmoles"
  },
  "alpha_dogmole_alchemist_s_bruisers_18vwofe": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "name": "Alpha Dogmole & Alchemist's Bruisers"
  },
  "hellshot_hell_hounds_mb0jzr": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 74,
    "name": "Hellshot Hell Hounds",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "fire_giant_artillerist_sappers_g4h881": {
    "abilities": [
      "cleave",
      "breath"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 92,
    "isBoss": true,
    "name": "Fire-Giant Artillerist & Sappers",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "spined_bearded_devil_guard_xms9mn": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 16,
    "atk": 11,
    "dmg": 11,
    "hp": 82,
    "name": "Spined & Bearded Devil Guard",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "infernal_chain_devil_lsbrno": {
    "abilities": [
      "cleave",
      "seismic_slam",
      "summon_minion",
      "shield_wall"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 104,
    "isBoss": true,
    "name": "Infernal Chain Devil",
    "resist": [
      "fire",
      "poison",
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "cellar_rebel_wights_c5zzjr": {
    "abilities": [
      "soul_drain",
      "cleave"
    ],
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 94,
    "name": "Cellar Rebel Wights",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "the_rebel_bone_collective_93iw71": {
    "abilities": [
      "summon_minion",
      "soul_drain",
      "nova",
      "cleave"
    ],
    "ac": 18,
    "atk": 13,
    "dmg": 15,
    "hp": 122,
    "isBoss": true,
    "name": "The Rebel Bone Collective",
    "resist": [
      "necrotic",
      "piercing",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "bludgeoning"
    ]
  },
  "mirror_sworn_vanguard_6s5cro": {
    "ac": 18,
    "atk": 13,
    "dmg": 14,
    "hp": 108,
    "name": "Mirror-Sworn Vanguard"
  },
  "planar_mirror_aberration_tudg5n": {
    "ac": 19,
    "atk": 14,
    "dmg": 16,
    "hp": 138,
    "name": "Planar Mirror-Aberration"
  },
  "animated_vault_coin_swarm_1gsm99z": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Animated Vault-Coin Swarm"
  },
  "valkruung_greed_swarm_18czm06": {
    "abilities": [
      "poison_spit",
      "summon_minion"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 30,
    "isBoss": true,
    "name": "Valkruung & Greed Swarm"
  },
  "burrowing_hyena_pack_1rpo5vs": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 24,
    "name": "Burrowing Hyena Pack"
  },
  "crocotta_alpha_txzgwk": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "name": "Crocotta Alpha"
  },
  "corrupted_briar_fey_1ycvxy0": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "name": "Corrupted Briar-Fey"
  },
  "enraged_vine_golem_1jodvho": {
    "abilities": [
      "seismic_slam",
      "shield_wall"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "isBoss": true,
    "name": "Enraged Vine Golem",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "ghouls_of_the_unsated_god_18exlhs": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Ghouls of the Unsated God",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "nafresi_undead_deathweaver_1464c8s": {
    "abilities": [
      "poison_spit",
      "soul_drain",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 56,
    "isBoss": true,
    "name": "Nafresi, Undead Deathweaver",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "drowned_thyrdun_shades_1h7nc44": {
    "abilities": [
      "soul_drain",
      "cleave"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 50,
    "name": "Drowned Thyrdun Shades",
    "resist": [
      "cold",
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "the_thyrdun_overshadow_19kojw8": {
    "abilities": [
      "soul_drain",
      "nova",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 64,
    "isBoss": true,
    "name": "The Thyrdun Overshadow",
    "resist": [
      "cold",
      "necrotic",
      "psychic"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "geothermal_crystal_sentinels_1hgdzr": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Geothermal Crystal Sentinels"
  },
  "guardian_of_the_crystalline_monolith_cov60a": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 74,
    "name": "Guardian of the Crystalline Monolith"
  },
  "mated_giant_water_scorpions_10h93ok": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 66,
    "name": "Mated Giant Water Scorpions"
  },
  "matriarch_oasis_kezai_yjtcf2": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 80,
    "name": "Matriarch Oasis Kezai"
  },
  "sgavaldyr_s_venom_crypt_undead_1hnvbhy": {
    "abilities": [
      "poison_spit",
      "cleave"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 66,
    "name": "Sgavaldyr's Venom-Crypt Undead",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "sgavaldyr_s_hongaek_1cotdkr": {
    "abilities": [
      "breath",
      "poison_spit",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "isBoss": true,
    "name": "Sgavaldyr's Hongaek",
    "resist": [
      "poison",
      "acid"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "risen_cultists_of_hriggala_s96rcg": {
    "abilities": [
      "poison_spit",
      "soul_drain"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 74,
    "name": "Risen Cultists of Hriggala",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "hriggala_s_vengeful_revenant_1n182au": {
    "abilities": [
      "soul_drain",
      "cleave",
      "summon_minion"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 92,
    "isBoss": true,
    "name": "Hriggala's Vengeful Revenant",
    "resist": [
      "necrotic",
      "acid"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "the_damned_mountain_lotus_fiend_iy9ado": {
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 104,
    "name": "The Damned Mountain Lotus Fiend"
  },
  "thargoz_valgor_thin_giants_1spn6xu": {
    "ac": 18,
    "atk": 12,
    "dmg": 14,
    "hp": 112,
    "name": "Thargoz & Valgor, Thin Giants"
  },
  "azadin_s_prototype_war_golems_ygex8": {
    "ac": 18,
    "atk": 12,
    "dmg": 13,
    "hp": 94,
    "name": "Azadin's Prototype War-Golems"
  },
  "wizard_azadin_crucible_golem_55lwbz": {
    "ac": 18,
    "atk": 13,
    "dmg": 15,
    "hp": 124,
    "name": "Wizard Azadin & Crucible Golem"
  },
  "caldera_magma_guardians_lps306": {
    "ac": 18,
    "atk": 13,
    "dmg": 14,
    "hp": 108,
    "name": "Caldera Magma Guardians"
  },
  "cherufe_of_olov_yurak_gp40df": {
    "ac": 19,
    "atk": 14,
    "dmg": 17,
    "hp": 142,
    "name": "Cherufe of Olov Yurak"
  },
  "void_touched_ice_mephits_jac8jx": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 24,
    "name": "Void-Touched Ice Mephits"
  },
  "breach_void_wyrmling_1be7x3l": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "name": "Breach Void Wyrmling"
  },
  "the_ooze_oathbreaker_ed279z": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "name": "The Ooze Oathbreaker",
    "undead": true
  },
  "lake_gray_thirsters_1vifyfi": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Lake Gray Thirsters",
    "undead": true
  },
  "steel_horde_escort_troopers_19ibawk": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Steel Horde Escort Troopers"
  },
  "wraith_bound_fellforged_commander_2grhj4": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "name": "Wraith-Bound Fellforged Commander",
    "undead": true
  },
  "rift_born_void_hounds_y9ngpd": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Rift-Born Void Hounds"
  },
  "the_void_walker_l69v2m": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "name": "The Void Walker"
  },
  "vaelor_s_crystal_homunculi_yvrlh1": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "name": "Vaelor's Crystal Homunculi"
  },
  "glittering_crystal_devil_alchemist_np1j9a": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 66,
    "name": "Glittering Crystal Devil & Alchemist"
  },
  "noctiny_mate_ghost_ship_cultists_188l360": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Noctiny Mate & Ghost-Ship Cultists"
  },
  "fext_captain_of_the_black_ship_5zzr4i": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 74,
    "name": "Fext Captain of the Black Ship",
    "undead": true
  },
  "scar_the_crimson_ogre_guards_19njutl": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Scar the Crimson Ogre & Guards"
  },
  "the_gaoler_of_scarlet_citadel_14shyzs": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 32,
    "name": "The Gaoler of Scarlet Citadel"
  },
  "danaska_maksilov_acid_oozes_17ycqub": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Danaska Maksilov & Acid Oozes"
  },
  "cagoth_ze_lieutenant_of_gellert_1h0jewf": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Cagoth-ze, Lieutenant of Gellert"
  },
  "barracks_trollkin_warband_9ronnc": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 48,
    "name": "Barracks Trollkin Warband"
  },
  "trollkin_chief_cavern_swarm_1v5modk": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "name": "Trollkin Chief & Cavern Swarm"
  },
  "cavern_dire_bats_imps_vue69d": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "name": "Cavern Dire-Bats & Imps",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "gellert_s_diabolist_barbed_devil_17yf2lu": {
    "abilities": [
      "breath",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 68,
    "isBoss": true,
    "name": "Gellert's Diabolist & Barbed Devil",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "black_river_shadow_stalkers_1d8r5g": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 66,
    "name": "Black River Shadow-Stalkers"
  },
  "the_horror_in_the_pool_1rsf7u1": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 84,
    "name": "The Horror in the Pool"
  },
  "howling_hall_void_sentinels_1jomzs0": {
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 92,
    "name": "Howling Hall Void Sentinels"
  },
  "gellert_the_gruesome_52am5y": {
    "ac": 18,
    "atk": 12,
    "dmg": 14,
    "hp": 114,
    "name": "Gellert the Gruesome"
  },
  "herald_of_darkness_priests_1ma3r63": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 74,
    "name": "Herald of Darkness & Priests"
  },
  "vine_choked_sentinel_1kf3pv6": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 66,
    "name": "Vine-Choked Sentinel",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "awakened_vine_troll_skeleton_9gj29i": {
    "abilities": [
      "cleave",
      "poison_spit",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 12,
    "hp": 92,
    "isBoss": true,
    "name": "Awakened Vine Troll Skeleton",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "spire_spark_drones_i3rbc1": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 74,
    "name": "Spire Spark-Drones"
  },
  "overcharged_storm_colossus_1mbpach": {
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 92,
    "name": "Overcharged Storm-Colossus"
  },
  "eyes_of_lurinax_gibbering_mouthers_6lmxp0": {
    "ac": 16,
    "atk": 11,
    "dmg": 11,
    "hp": 82,
    "name": "Eyes of Lurinax (Gibbering Mouthers)"
  },
  "lurinax_oracular_spirit_naga_ci5fvy": {
    "ac": 17,
    "atk": 12,
    "dmg": 13,
    "hp": 104,
    "name": "Lurinax, Oracular Spirit Naga"
  },
  "aganatha_s_spectral_honor_guard_13xfps6": {
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 88,
    "name": "Aganatha's Spectral Honor Guard",
    "undead": true
  },
  "queen_aganatha_shadow_wraith_4rb6j9": {
    "ac": 18,
    "atk": 12,
    "dmg": 14,
    "hp": 112,
    "name": "Queen Aganatha, Shadow-Wraith",
    "undead": true
  },
  "friendly_men_cutthroats_azhdf9": {
    "ac": 12,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Friendly Men Cutthroats"
  },
  "manas_guild_lieutenant_c1d35w": {
    "ac": 13,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Manas Guild Lieutenant"
  },
  "rime_worm_fraughashar_raiders_1qywyga": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 46,
    "name": "Rime Worm & Fraughashar Raiders"
  },
  "thursir_giant_horn_wardens_1eptrm4": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "Thursir Giant & Horn Wardens"
  },
  "void_fanatics_bonewalkers_nxsn0w": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Void Fanatics & Bonewalkers"
  },
  "xepothus_void_wyrmlings_1i9v9vx": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "Xepothus & Void Wyrmlings"
  },
  "shadow_nymph_mirror_wraiths_1g4oeaa": {
    "ac": 15,
    "atk": 8,
    "dmg": 10,
    "hp": 68,
    "name": "Shadow Nymph & Mirror Wraiths"
  },
  "the_dusk_queen_1ud9d3i": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 82,
    "name": "The Dusk Queen"
  },
  "cloven_nine_enforcers_1f48v43": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Cloven Nine Enforcers"
  },
  "greymark_s_spyglass_cleaner_zz9ao2": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Greymark's Spyglass Cleaner"
  },
  "doldrum_s_wererats_scrap_spiders_17mviqv": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Doldrum's Wererats & Scrap Spiders"
  },
  "the_iron_night_thing_1v9pw2d": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "The Iron Night-Thing"
  },
  "cartways_barghest_pack_19wy1cp": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 46,
    "name": "Cartways Barghest Pack"
  },
  "greymark_s_vault_warden_pfvn0j": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 56,
    "name": "Greymark's Vault Warden"
  },
  "obsidian_gearforged_assassins_19x4qz5": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Obsidian Gearforged Assassins"
  },
  "prototype_zero_the_diary_thief_eia1ba": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 72,
    "name": "Prototype Zero & The Diary Thief"
  },
  "remmee_s_hired_killers_15drwpi": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 74,
    "name": "Remmee's Hired Killers"
  },
  "conservatory_warden_vine_horrors_imf0ij": {
    "abilities": [
      "cleave",
      "poison_spit"
    ],
    "ac": 16,
    "atk": 10,
    "dmg": 12,
    "hp": 86,
    "isBoss": true,
    "name": "Conservatory Warden & Vine Horrors",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "infernal_river_cultists_1kkvkh5": {
    "ac": 16,
    "atk": 10,
    "dmg": 12,
    "hp": 82,
    "name": "Infernal River Cultists"
  },
  "xazagra_the_infernal_ripper_tppmk1": {
    "ac": 17,
    "atk": 11,
    "dmg": 13,
    "hp": 96,
    "name": "Xazagra, The Infernal Ripper"
  },
  "konrad_s_wights_flesh_golem_1lnxx38": {
    "ac": 17,
    "atk": 11,
    "dmg": 13,
    "hp": 90,
    "name": "Konrad's Wights & Flesh Golem"
  },
  "konrad_lord_of_failing_flesh_13d0vua": {
    "ac": 17,
    "atk": 12,
    "dmg": 14,
    "hp": 108,
    "name": "Konrad, Lord of Failing Flesh"
  },
  "undead_gala_footmen_1tlffqk": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 68,
    "name": "Undead Gala Footmen",
    "undead": true
  }
});

Object.assign(window.OAKHAVEN.Bestiary.enemies, {
  "sable_shadow_wolves_8jbeu7": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Sable Shadow Wolves"
  },
  "sable_road_waylayer_bfafvm": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Sable Road Waylayer"
  },
  "tenebrous_shadow_beasts_10s9oaa": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Tenebrous Shadow Beasts"
  },
  "oma_rattenfanger_1tb4r3y": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Oma Rattenfanger"
  },
  "briar_husks_living_roots_1i8fe0a": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Briar Husks & Living Roots"
  },
  "the_weeper_in_shadow_1ulvk0z": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "The Weeper in Shadow"
  },
  "masked_rose_court_duelists_1cbdvdi": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Masked Rose-Court Duelists"
  },
  "lord_of_the_poisoned_rose_gpix4u": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "Lord of the Poisoned Rose"
  },
  "mirror_shades_blackwood_dead_1uanric": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Mirror Shades & Blackwood Dead"
  },
  "the_glass_mirror_warden_34amqx": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "The Glass Mirror-Warden"
  },
  "leer_cultists_bramble_hounds_1an6pur": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 46,
    "name": "Leer Cultists & Bramble Hounds"
  },
  "big_briar_1dt8w9d": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "Big Briar"
  },
  "shadow_touched_manticore_1vxoxs": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 48,
    "name": "Shadow-Touched Manticore"
  },
  "the_trumpeting_vault_warden_r6hn2o": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "The Trumpeting Vault-Warden"
  },
  "the_tusk_raiders_pprr3t": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "name": "The Tusk Raiders"
  },
  "fergus_ap_hywell_wereboar_chief_g35ytx": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 66,
    "name": "Fergus ap Hywell, Wereboar Chief"
  },
  "sodality_silent_initiates_a0gnhe": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "name": "Sodality Silent Initiates"
  },
  "master_of_silent_rites_e9lglq": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 68,
    "name": "Master of Silent Rites"
  },
  "manor_debt_collectors_jwc4yz": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 58,
    "name": "Manor Debt-Collectors"
  },
  "mistress_of_reciprocities_1i85fhu": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 72,
    "name": "Mistress of Reciprocities"
  },
  "velvet_nightmare_shades_pmx32a": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Velvet Nightmare Shades"
  },
  "the_twin_dream_thieves_psd0jj": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "name": "The Twin Dream-Thieves"
  },
  "oshragora_temporal_stalkers_1g1cm1e": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Oshragora Temporal Stalkers"
  },
  "the_paradox_sentinel_1qx06d0": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "name": "The Paradox Sentinel"
  },
  "eclipsed_solar_sentinels_18k6o7f": {
    "ac": 16,
    "atk": 8,
    "dmg": 10,
    "hp": 66,
    "name": "Eclipsed Solar Sentinels"
  },
  "avatar_of_the_eclipsed_sun_fbf3mq": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 82,
    "name": "Avatar of the Eclipsed Sun"
  },
  "sanctum_zealots_ash_hounds_1mbttl9": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Sanctum Zealots & Ash-Hounds"
  },
  "the_dreaming_priestess_s0c97l": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "The Dreaming Priestess"
  },
  "star_touched_cult_husks_1o9rh7e": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Star-Touched Cult Husks",
    "undead": true
  },
  "hierophant_of_anax_apogeion_1k5u7x1": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "Hierophant of Anax Apogeion",
    "undead": true
  },
  "alchemical_oozes_homunculi_tt4qlw": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Alchemical Oozes & Homunculi"
  },
  "the_warped_island_alchemist_7l364q": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "The Warped Island Alchemist"
  },
  "basalt_dust_wardens_1t8dfda": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Basalt Dust-Wardens",
    "undead": true
  },
  "amniox_mystic_of_arakiel_narzhx": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "Amniox, Mystic of Arakiel",
    "undead": true
  },
  "god_king_disciples_constructs_y6fd09": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "God-King Disciples & Constructs"
  },
  "high_disciple_of_the_god_king_1jdlywq": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "High Disciple of the God-King"
  },
  "swarm_of_will_o_wisps_1r72fqu": {
    "ac": 15,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Swarm of Will-o'-Wisps",
    "undead": true
  },
  "the_bog_ruin_wraith_19kh4zo": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "The Bog-Ruin Wraith",
    "undead": true
  },
  "wastes_gnolls_desert_slimes_qpeeso": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 46,
    "name": "Wastes Gnolls & Desert Slimes"
  },
  "tyrant_queen_okalveka_14uhb9x": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "Tyrant Queen Okalveka",
    "undead": true
  },
  "web_raiders_giant_spiders_mj5l6v": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Web-Raiders & Giant Spiders"
  },
  "silk_lord_broodmother_1r2n1ao": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "Silk-Lord & Broodmother"
  },
  "void_vessel_drones_thralls_yn28wg": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "name": "Void-Vessel Drones & Thralls"
  },
  "captain_ocras_void_voyager_14zehdi": {
    "ac": 16,
    "atk": 8,
    "dmg": 9,
    "hp": 68,
    "name": "Captain Ocras, Void-Voyager"
  },
  "tumultuous_dark_cultists_14slj29": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "name": "Tumultuous Dark Cultists",
    "resist": [
      "necrotic"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "calviana_voice_of_the_dark_107boas": {
    "abilities": [
      "summon_minion",
      "breath"
    ],
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 68,
    "isBoss": true,
    "name": "Calviana, Voice of the Dark",
    "resist": [
      "necrotic"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "tangleside_raiders_mine_hound_hox6dq": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "name": "Tangleside Raiders & Mine-Hound"
  },
  "tangleside_war_boss_12awu2l": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 68,
    "name": "Tangleside War-Boss"
  },
  "prismatic_crystal_constructs_15y5q4c": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Prismatic Crystal Constructs",
    "resist": [
      "lightning",
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "prismatic_arch_warden_1fhf3ba": {
    "abilities": [
      "shield_wall",
      "breath"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "isBoss": true,
    "name": "Prismatic Arch-Warden",
    "resist": [
      "lightning",
      "cold"
    ],
    "vuln": [
      "fire"
    ]
  },
  "rival_portal_hunters_rift_beasts_j987ch": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Rival Portal-Hunters & Rift-Beasts"
  },
  "everstrife_s_rift_drake_warden_14fcs6v": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "name": "Everstrife's Rift-Drake Warden"
  },
  "children_of_tomorrow_s_dream_1mbxz9y": {
    "ac": 15,
    "atk": 8,
    "dmg": 10,
    "hp": 66,
    "name": "Children of Tomorrow's Dream",
    "undead": true
  },
  "herald_of_vh_al_zhubbuth_1bb8cc3": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 82,
    "name": "Herald of Vh'al Zhubbuth"
  },
  "svatobor_s_chaos_warped_guard_n7tg20": {
    "ac": 16,
    "atk": 8,
    "dmg": 10,
    "hp": 66,
    "name": "Svatobor's Chaos-Warped Guard",
    "undead": true
  },
  "the_chaos_moon_maw_cln62c": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 82,
    "name": "The Chaos-Moon Maw"
  },
  "fleshwarped_siege_wardens_142olo2": {
    "ac": 16,
    "atk": 10,
    "dmg": 12,
    "hp": 82,
    "name": "Fleshwarped Siege-Wardens"
  },
  "the_grand_fleshwarper_y653lj": {
    "ac": 17,
    "atk": 11,
    "dmg": 13,
    "hp": 98,
    "name": "The Grand Fleshwarper"
  },
  "satarre_war_priests_pincer_spawn_18mhnba": {
    "ac": 18,
    "atk": 13,
    "dmg": 16,
    "hp": 112,
    "name": "Satarre War-Priests & Pincer-Spawn"
  },
  "ssileficus_the_slumberer_13gszhi": {
    "ac": 19,
    "atk": 14,
    "dmg": 18,
    "hp": 138,
    "name": "Ssileficus the Slumberer"
  },
  "nexus_worm_behemoths_undead_lords_1l14jhl": {
    "ac": 20,
    "atk": 16,
    "dmg": 20,
    "hp": 150,
    "name": "Nexus Worm-Behemoths & Undead Lords",
    "undead": true
  },
  "the_worm_king_sovereign_of_entropy_k3c9cl": {
    "ac": 21,
    "atk": 17,
    "dmg": 22,
    "hp": 185,
    "name": "The Worm King, Sovereign of Entropy",
    "undead": true
  },
  "mummified_angel_of_pestilence_ldf7uc": {
    "ac": 16,
    "atk": 8,
    "dmg": 10,
    "hp": 66,
    "name": "Mummified Angel of Pestilence",
    "undead": true
  },
  "twisted_ark_colossus_harbinger_1yytwpl": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 84,
    "name": "Twisted Ark Colossus & Harbinger"
  },
  "tomb_guardians_giant_scorpions_1639axq": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Tomb Guardians & Giant Scorpions"
  },
  "tiberesh_false_god_king_1gvl3ay": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Tiberesh, False God-King",
    "undead": true
  },
  "pale_eyed_forest_wolves_1qbfuqx": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Pale-Eyed Forest Wolves"
  },
  "the_hollow_man_1jnfaez": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "The Hollow Man"
  },
  "giant_hive_drones_swarm_deq7bz": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Giant Hive Drones & Swarm"
  },
  "the_honey_queen_1vfolyk": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "The Honey Queen"
  },
  "eagehrt_s_blood_marked_troops_1ufqkr2": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Eagehrt's Blood-Marked Troops"
  },
  "captain_eagehrt_1vpxdjh": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "Captain Eagehrt"
  },
  "gamayun_dire_wolves_l36z96": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Gamayun Dire Wolves"
  },
  "great_wolf_of_the_fang_1ulp2ge": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "Great Wolf of the Fang"
  },
  "still_tower_bugbears_1j88q89": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Still Tower Bugbears"
  },
  "corrupted_ogre_chief_9l6lh1": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "Corrupted Ogre Chief"
  },
  "goblin_bell_ringer_cave_badger_kdeh92": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Goblin Bell-Ringer & Cave Badger"
  },
  "storm_wood_web_stalkers_c8j7lc": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "name": "Storm-Wood Web Stalkers"
  },
  "mavra_hag_of_the_web_sju68s": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 68,
    "name": "Mavra, Hag of the Web"
  },
  "briar_stormboars_vine_golem_9k568d": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Briar Stormboars & Vine Golem"
  },
  "the_king_of_thorns_1deglul": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "name": "The King of Thorns"
  },
  "ghost_knights_of_doresh_1cwizfm": {
    "ac": 16,
    "atk": 8,
    "dmg": 10,
    "hp": 66,
    "name": "Ghost Knights of Doresh",
    "undead": true
  },
  "ancient_vodyanoi_of_the_pool_pu70xn": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 82,
    "name": "Ancient Vodyanoi of the Pool"
  },
  "zmey_brood_flame_cultists_1c9nnu2": {
    "ac": 16,
    "atk": 10,
    "dmg": 12,
    "hp": 82,
    "name": "Zmey Brood & Flame Cultists"
  },
  "the_vengeful_three_headed_zmey_1a3k2ev": {
    "ac": 17,
    "atk": 11,
    "dmg": 13,
    "hp": 98,
    "name": "The Vengeful Three-Headed Zmey"
  },
  "family_starless_scouts_81nsw5": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Family Starless Scouts"
  },
  "matriarch_of_family_starless_7ahc8p": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Matriarch of Family Starless"
  },
  "thoulous_s_ghoul_legionaries_1bihmzu": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Thoulous's Ghoul Legionaries",
    "undead": true
  },
  "iron_ghoul_captain_thoulous_17ohdtd": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "Iron Ghoul Captain Thoulous",
    "undead": true
  },
  "derendian_rootwalkers_silk_beasts_2abiom": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 74,
    "name": "Derendian Rootwalkers & Silk-Beasts"
  },
  "derendian_moth_abomination_1wb5z9k": {
    "ac": 16,
    "atk": 10,
    "dmg": 12,
    "hp": 88,
    "name": "Derendian Moth Abomination"
  },
  "the_herd_skulker_s807mk": {
    "ac": 12,
    "atk": 4,
    "dmg": 4,
    "hp": 24,
    "name": "The Herd Skulker"
  },
  "caustic_desert_slimes_19m0ncc": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 24,
    "name": "Caustic Desert Slimes"
  },
  "escaped_outlaws_razorback_crab_1d3kol8": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Escaped Outlaws & Razorback Crab"
  },
  "outlaw_ringleader_qbag8d": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Outlaw Ringleader"
  },
  "barn_lookout_hay_hound_hjq4f7": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Barn Lookout & Hay-Hound"
  },
  "beach_weird_guardian_archaeopteryx_1fm5wgn": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Beach Weird & Guardian Archaeopteryx"
  },
  "cove_pescavitus_1rg6rz4": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Cove Pescavitus"
  },
  "clockwork_armadillo_harvest_horse_f13jpu": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Clockwork Armadillo & Harvest Horse"
  },
  "clockwork_pugilist_bandit_chief_1952mku": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "Clockwork Pugilist & Bandit Chief"
  },
  "cursed_yeast_oozes_oven_sparks_7wowbk": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Cursed Yeast-Oozes & Oven Sparks"
  },
  "envious_confectioner_saboteur_i913ro": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "Envious Confectioner Saboteur"
  },
  "animated_quartet_origami_golems_5g2tfs": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Animated Quartet & Origami Golems"
  },
  "the_clockwork_conductor_17qurd4": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "The Clockwork Conductor"
  },
  "harvest_cultists_tripwire_patches_wm8x88": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Harvest Cultists & Tripwire Patches"
  },
  "the_harvest_hierophant_19vqmjl": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 42,
    "name": "The Harvest Hierophant"
  },
  "doppelixirs_veritigibbet_aq00oe": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Doppelixirs & Veritigibbet"
  },
  "the_maestro_1ro5q8j": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "The Maestro"
  },
  "leavesrot_ooze_monkey_s_bane_vine_oiz2hr": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Leavesrot Ooze & Monkey's Bane Vine"
  },
  "rainforest_ogre_cilx14": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "Rainforest Ogre"
  },
  "pass_stalkers_cliff_hyenas_1i39s2u": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 40,
    "name": "Pass Stalkers & Cliff Hyenas"
  },
  "the_great_catamount_1wsd3yv": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 50,
    "name": "The Great Catamount"
  },
  "daeodon_kobold_ettin_15swrla": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Daeodon & Kobold Ettin"
  },
  "lord_gorgo_artisan_ogre_rbxqge": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "Lord Gorgo, Artisan Ogre"
  },
  "cloudhoof_assassins_alpine_creepers_1kqlobu": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Cloudhoof Assassins & Alpine Creepers"
  },
  "lesser_infernal_tutor_hxoj2x": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 58,
    "name": "Lesser Infernal Tutor"
  },
  "bilge_gremlin_bosun_gullkin_dgpyeu": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "name": "Bilge Gremlin Bosun & Gullkin"
  },
  "wrackwater_muraenid_11g5cen": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 68,
    "name": "Wrackwater Muraenid"
  },
  "ogre_alleybashers_1jmd4nn": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "name": "Ogre Alleybashers"
  },
  "twin_thursir_forge_giants_r85dtm": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 68,
    "name": "Twin Thursir Forge-Giants"
  },
  "dire_owlbear_razorfeather_raptors_1cmwxhr": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Dire Owlbear & Razorfeather Raptors"
  },
  "grolar_bear_alpha_margrave_millard_1q0myyp": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "name": "Grolar Bear Alpha & Margrave Millard"
  },
  "ice_willow_alpine_creepers_158b8ky": {
    "ac": 15,
    "atk": 8,
    "dmg": 9,
    "hp": 60,
    "name": "Ice Willow & Alpine Creepers"
  },
  "arboretum_ice_golem_1y36czy": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "name": "Arboretum Ice Golem"
  },
  "breakwater_troll_dire_lionfish_1o0cvoo": {
    "ac": 15,
    "atk": 8,
    "dmg": 10,
    "hp": 66,
    "name": "Breakwater Troll & Dire Lionfish"
  },
  "mother_celeste_brine_hag_wrackwraith_1opc71m": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 82,
    "name": "Mother Celeste, Brine Hag & Wrackwraith",
    "undead": true
  },
  "mother_celeste_the_brine_hag_2h5u93": {
    "ac": 15,
    "atk": 9,
    "dmg": 10,
    "hp": 68,
    "name": "Mother Celeste, the Brine Hag"
  },
  "rampaging_planar_ibexians_1nphamx": {
    "ac": 16,
    "atk": 8,
    "dmg": 10,
    "hp": 66,
    "name": "Rampaging Planar Ibexians"
  },
  "the_obsidian_ophidian_1ate6mc": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 84,
    "name": "The Obsidian Ophidian"
  },
  "stained_glass_moths_gearmass_qhpc5": {
    "ac": 16,
    "atk": 9,
    "dmg": 11,
    "hp": 74,
    "name": "Stained Glass Moths & Gearmass"
  },
  "the_eclipsed_apostle_jb32pg": {
    "ac": 16,
    "atk": 10,
    "dmg": 12,
    "hp": 88,
    "name": "The Eclipsed Apostle",
    "undead": true
  },
  "rakshasa_myrmidon_servitors_1fcrcdz": {
    "ac": 16,
    "atk": 10,
    "dmg": 12,
    "hp": 82,
    "name": "Rakshasa Myrmidon & Servitors"
  },
  "rakshasa_slayer_pustakam_1bl707z": {
    "ac": 17,
    "atk": 11,
    "dmg": 13,
    "hp": 98,
    "name": "Rakshasa Slayer & Pustakam"
  },
  "psychophant_cultists_leashed_lesions_zg6pku": {
    "ac": 17,
    "atk": 11,
    "dmg": 13,
    "hp": 90,
    "name": "Psychophant Cultists & Leashed Lesions"
  },
  "the_silver_chained_p_ca_1fs9ft8": {
    "ac": 17,
    "atk": 12,
    "dmg": 14,
    "hp": 108,
    "name": "The Silver-Chained Púca"
  },
  "cavern_duskwilt_pack_wz144q": {
    "ac": 17,
    "atk": 12,
    "dmg": 14,
    "hp": 96,
    "name": "Cavern Duskwilt Pack"
  },
  "the_deep_king_cave_sovereign_1ycza96": {
    "ac": 18,
    "atk": 13,
    "dmg": 15,
    "hp": 118,
    "name": "The Deep King, Cave Sovereign"
  },
  "briar_blights_vine_stalker_bi9a57": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Briar Blights & Vine Stalker"
  },
  "mossbeard_s_root_wardens_131uysf": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 24,
    "name": "Mossbeard's Root-Wardens"
  },
  "barrow_cult_arsonists_14nyh2o": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "Barrow-Cult Arsonists"
  },
  "barge_wight_captain_kfpiup": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Barge Wight-Captain",
    "undead": true
  },
  "hollow_barrow_vanguard_1j9vkx0": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Hollow Barrow Vanguard",
    "undead": true
  },
  "malakor_barrow_necromancer_fx37di": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Malakor, Barrow Necromancer",
    "undead": true
  },
  "utratch_s_mercenary_guard_85uvtd": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 34,
    "name": "Utratch's Mercenary Guard"
  },
  "utratch_the_unhatched_5rxgz8": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Utratch & The Unhatched",
    "undead": true
  },
  "ghost_of_the_strangled_jailer_121zr7b": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "name": "Ghost of the Strangled Jailer",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "dragonborn_edjet_captain_8yskuz": {
    "abilities": [
      "breath",
      "cleave",
      "shield_wall"
    ],
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "isBoss": true,
    "name": "Dragonborn Edjet Captain",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "cavern_ceiling_ghouls_1ag7e84": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Cavern Ceiling Ghouls",
    "undead": true
  },
  "the_spelldrinker_12fnjrf": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "name": "The Spelldrinker",
    "undead": true
  },
  "doppelganger_staff_cloaker_7hznoi": {
    "ac": 15,
    "atk": 9,
    "dmg": 10,
    "hp": 72,
    "name": "Doppelganger Staff & Cloaker"
  },
  "red_lenny_kishi_ggve99": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 88,
    "name": "Red Lenny & Kishi"
  },
  "red_dragonborn_wyvern_knights_o6h9h4": {
    "ac": 19,
    "atk": 14,
    "dmg": 16,
    "hp": 145,
    "name": "Red Dragonborn Wyvern Knights"
  },
  "high_priestess_sevarra_flame_drakes_fwrujz": {
    "ac": 20,
    "atk": 15,
    "dmg": 18,
    "hp": 175,
    "name": "High Priestess Sevarra & Flame Drakes"
  },
  "obsidian_magma_sentinels_ltkjm3": {
    "ac": 18,
    "atk": 13,
    "dmg": 14,
    "hp": 120,
    "name": "Obsidian Magma-Sentinels"
  },
  "frost_stricken_travelers_1djc8jz": {
    "ac": 14,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "name": "Frost-Stricken Travelers",
    "undead": true
  },
  "the_detached_shadow_stfjx0": {
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 66,
    "name": "The Detached Shadow",
    "undead": true
  },
  "marsh_bucca_tricksters_13flybb": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Marsh Bucca Tricksters"
  },
  "ingyf_marsh_bagiennik_1sk9tmz": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Ingyf, Marsh Bagiennik"
  },
  "returner_cult_zealots_1fgcdlm": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Returner Cult Zealots"
  },
  "ralio_architect_of_the_beacon_84l37d": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "name": "Ralio, Architect of the Beacon"
  },
  "infernal_ash_guardians_17p0kca": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "name": "Infernal Ash-Guardians"
  },
  "incinis_warden_of_the_firefalls_1njr7a2": {
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 98,
    "name": "Incinis, Warden of the Firefalls"
  },
  "undead_helari_kinsmen_mma6rg": {
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 64,
    "name": "Undead Helari Kinsmen",
    "undead": true
  },
  "psoglav_crypt_warden_1l1eh6": {
    "ac": 16,
    "atk": 10,
    "dmg": 10,
    "hp": 78,
    "name": "Psoglav Crypt-Warden"
  },
  "desert_trollkin_enforcer_yqfyz5": {
    "ac": 11,
    "atk": 3,
    "dmg": 3,
    "hp": 14,
    "name": "Desert Trollkin Enforcer"
  },
  "tibereshi_priest_acolyte_o3mmsk": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 18,
    "name": "Tibereshi Priest & Acolyte"
  },
  "rime_sea_spirits_uwo28q": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Rime Sea-Spirits",
    "undead": true
  },
  "binalric_firegeist_frost_warden_tei89p": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Binalric Firegeist & Frost-Warden"
  },
  "nebmontu_mammon_fanatics_erkoza": {
    "ac": 14,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "name": "Nebmontu & Mammon Fanatics"
  },
  "gilded_devil_of_ghatazi_1o6h7aj": {
    "ac": 16,
    "atk": 9,
    "dmg": 9,
    "hp": 68,
    "name": "Gilded Devil of Ghatazi"
  },
  "shadow_fey_guardians_gnarljak_1xkzjci": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 56,
    "name": "Shadow-Fey Guardians & Gnarljak"
  },
  "lady_maedera_d_faucon_1ntu0vo": {
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 66,
    "name": "Lady Maedera d'Faucon"
  },
  "roof_garden_owl_harpies_1jcb6g8": {
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 64,
    "name": "Roof-Garden Owl Harpies"
  },
  "mesannaki_s_golden_construct_1g7f07p": {
    "ac": 16,
    "atk": 10,
    "dmg": 10,
    "hp": 76,
    "name": "Mesannaki's Golden Construct"
  },
  "labyrinth_stalkers_gv7he1": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Labyrinth Stalkers"
  },
  "broken_terror_of_the_labyrinth_zb57gh": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "name": "Broken, Terror of the Labyrinth"
  },
  "baron_s_storm_smugglers_1pnp5i4": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "name": "Baron's Storm-Smugglers"
  },
  "baron_s_storm_illusionist_qcgdm": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Baron's Storm-Illusionist"
  },
  "swarm_of_bone_crabs_1heela6": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 25,
    "name": "Swarm of Bone Crabs"
  },
  "island_serpopard_yaf5l2": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 34,
    "name": "Island Serpopard"
  },
  "kassir_s_hired_cutthroats_1066p9t": {
    "ac": 11,
    "atk": 3,
    "dmg": 3,
    "hp": 14,
    "name": "Kassir's Hired Cutthroats"
  },
  "cinder_tailed_monkey_spirit_g7dhld": {
    "ac": 12,
    "atk": 4,
    "dmg": 4,
    "hp": 18,
    "name": "Cinder-Tailed Monkey Spirit"
  },
  "serpent_wraith_yig_servant_1ec93zo": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 56,
    "name": "Serpent Wraith & Yig Servant",
    "undead": true
  },
  "xulthas_ka_serpent_shade_osmu7k": {
    "ac": 16,
    "atk": 9,
    "dmg": 9,
    "hp": 68,
    "name": "Xulthas-Ka, Serpent Shade",
    "undead": true
  },
  "swamp_cueyatl_raiders_1vxec8g": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Swamp Cueyatl Raiders"
  },
  "graydion_cueyatl_champion_1bucs": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "name": "Graydion & Cueyatl Champion"
  },
  "thorny_bramble_hounds_7jxqxf": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Thorny Bramble-Hounds"
  },
  "the_bramble_king_gsa25b": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 27,
    "name": "The Bramble King"
  },
  "fungal_elf_thralls_1eim9v0": {
    "ac": 14,
    "atk": 8,
    "dmg": 8,
    "hp": 55,
    "name": "Fungal Elf-Thralls"
  },
  "the_mushroom_queen_1el5xux": {
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 68,
    "name": "The Mushroom Queen"
  },
  "weft_of_shadow_sentinels_10ou70e": {
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 92,
    "name": "Weft of Shadow Sentinels"
  },
  "night_hag_coven_of_the_blot_10f2o1w": {
    "ac": 18,
    "atk": 12,
    "dmg": 13,
    "hp": 112,
    "name": "Night Hag Coven of The Blot"
  },
  "drowned_marines_gas_spores_z48vwv": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Drowned Marines & Gas Spores",
    "undead": true
  },
  "the_nameless_warrior_1bief2x": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "name": "The Nameless Warrior",
    "undead": true
  },
  "fraughashar_prowling_snowcats_185r7s2": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Fraughashar & Prowling Snowcats"
  },
  "kettek_fey_hunter_1a8cq47": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Kettek, Fey Hunter"
  },
  "howling_sun_werewolves_14qhpsb": {
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 66,
    "name": "Howling Sun Werewolves"
  },
  "mother_alpha_of_the_howling_sun_1un18iz": {
    "ac": 16,
    "atk": 10,
    "dmg": 10,
    "hp": 78,
    "name": "Mother, Alpha of the Howling Sun"
  },
  "rune_forged_thursir_giants_1d07uzs": {
    "ac": 18,
    "atk": 12,
    "dmg": 14,
    "hp": 112,
    "name": "Rune-Forged Thursir Giants"
  },
  "high_flame_speaker_of_surtur_94mh5f": {
    "ac": 19,
    "atk": 13,
    "dmg": 15,
    "hp": 132,
    "name": "High Flame-Speaker of Surtur"
  },
  "jubb_s_market_bruisers_153qo9k": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 25,
    "name": "Jubb's Market Bruisers"
  },
  "jubb_il_fatmina_hound_1pdwmmo": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 33,
    "name": "Jubb-il-Fatmina & Hound"
  },
  "gnoll_alley_trackers_yy2n8m": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Gnoll Alley-Trackers"
  },
  "gnoll_huntmaster_war_ostrich_ij549p": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 35,
    "name": "Gnoll Huntmaster & War Ostrich"
  },
  "darjenta_s_ratfolk_brothers_nyeljf": {
    "ac": 13,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Darjenta's Ratfolk Brothers"
  },
  "the_feaster_darjenta_1ovc77y": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "name": "The Feaster & Darjenta"
  },
  "caged_death_dog_cikavaks_1b7eo2s": {
    "ac": 11,
    "atk": 3,
    "dmg": 3,
    "hp": 14,
    "name": "Caged Death Dog & Cikavaks"
  },
  "jerome_bell_brood_cikavak_17tawgi": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 18,
    "name": "Jerome Bell & Brood Cikavak"
  },
  "enraged_henhouse_cockatrices_6csf7y": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Enraged Henhouse Cockatrices"
  },
  "shrine_harpy_enchantress_kkstwc": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 27,
    "name": "Shrine Harpy-Enchantress"
  },
  "fellmire_avian_mutants_ngan7w": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Fellmire Avian Mutants"
  },
  "count_yhandoulx_yvette_13zd23q": {
    "ac": 14,
    "atk": 6,
    "dmg": 6,
    "hp": 38,
    "name": "Count Yhandoulx & Yvette"
  },
  "undead_library_staff_3dfqos": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Undead Library Staff",
    "undead": true
  },
  "amra_zabbas_head_librarian_csu26q": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 58,
    "name": "Amra Zabbas, Head Librarian",
    "undead": true
  },
  "gnome_hell_cult_fanatics_1jphvei": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "name": "Gnome Hell-Cult Fanatics"
  },
  "crazed_infernal_centaur_1y65x4y": {
    "ac": 15,
    "atk": 9,
    "dmg": 9,
    "hp": 68,
    "name": "Crazed Infernal Centaur"
  },
  "hell_cult_winch_keeper_cinder_imp_1o382pm": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Hell-Cult Winch-Keeper & Cinder Imp"
  },
  "hallowhall_fiend_garrison_1cajcvb": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 82,
    "name": "Hallowhall Fiend Garrison"
  },
  "maldrath_abyssal_usurper_1i9gjyg": {
    "ac": 17,
    "atk": 11,
    "dmg": 12,
    "hp": 98,
    "name": "Maldrath, Abyssal Usurper"
  },
  "red_wastes_slavers_vipers_1mfgljv": {
    "ac": 16,
    "atk": 9,
    "dmg": 10,
    "hp": 72,
    "name": "Red Wastes Slavers & Vipers"
  },
  "forresh_aerie_horrors_10ymb04": {
    "ac": 16,
    "atk": 10,
    "dmg": 11,
    "hp": 88,
    "name": "Forresh & Aerie Horrors"
  },
  "forresh_of_laughing_fire_grounded_zgncbn": {
    "ac": 15,
    "atk": 9,
    "dmg": 10,
    "hp": 74,
    "name": "Forresh of Laughing Fire (Grounded)"
  },
  "quolo_s_charmed_experiments_143viqd": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 46,
    "name": "Quolo's Charmed Experiments"
  },
  "quolo_the_bound_angatra_qegw4d": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 58,
    "name": "Quolo & The Bound Angatra",
    "undead": true
  },
  "salamondre_s_choir_assassins_rcdz4w": {
    "ac": 15,
    "atk": 8,
    "dmg": 11,
    "hp": 64,
    "name": "Salamondre's Choir-Assassins"
  },
  "choir_sentinels_gedqy9": {
    "ac": 16,
    "atk": 8,
    "dmg": 12,
    "hp": 68,
    "name": "Choir Sentinels",
    "undead": true
  },
  "salamondre_virtuoso_lich_psh57y": {
    "ac": 16,
    "atk": 9,
    "dmg": 13,
    "hp": 82,
    "name": "Salamondre, Virtuoso Lich",
    "undead": true
  },
  "derro_cellar_guards_bn1ouy": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 36,
    "name": "Derro Cellar Guards"
  },
  "derro_explorer_pack_beasts_goujot": {
    "ac": 14,
    "atk": 6,
    "dmg": 9,
    "hp": 48,
    "name": "Derro Explorer & Pack-Beasts"
  },
  "phase_shifted_stalkers_nzjc88": {
    "ac": 15,
    "atk": 8,
    "dmg": 11,
    "hp": 62,
    "name": "Phase-Shifted Stalkers"
  },
  "jingar_phase_warden_1s4jkw2": {
    "ac": 16,
    "atk": 9,
    "dmg": 13,
    "hp": 80,
    "name": "Jingar Phase-Warden"
  },
  "waste_mutated_shamblers_bywvvk": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 46,
    "name": "Waste-Mutated Shamblers",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "blighted_oasis_guardian_1rodqar": {
    "abilities": [
      "cleave",
      "poison_spit",
      "summon_minion"
    ],
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 58,
    "isBoss": true,
    "name": "Blighted Oasis Guardian",
    "resist": [
      "poison",
      "cold"
    ],
    "vuln": [
      "fire"
    ]
  },
  "aldous_donner_enforcers_1o15v9s": {
    "ac": 13,
    "atk": 6,
    "dmg": 8,
    "hp": 40,
    "name": "Aldous-Donner Enforcers"
  },
  "aldous_donner_chief_fixer_1qvskdt": {
    "ac": 14,
    "atk": 7,
    "dmg": 9,
    "hp": 48,
    "name": "Aldous-Donner Chief Fixer"
  },
  "dorograd_acolytes_imps_8fet2r": {
    "ac": 14,
    "atk": 7,
    "dmg": 10,
    "hp": 52,
    "name": "Dorograd Acolytes & Imps"
  },
  "infernal_tower_warden_h0jlc2": {
    "ac": 15,
    "atk": 8,
    "dmg": 10,
    "hp": 56,
    "name": "Infernal Tower-Warden"
  },
  "dorograd_high_priest_devil_1b6b75b": {
    "ac": 15,
    "atk": 8,
    "dmg": 12,
    "hp": 70,
    "name": "Dorograd High Priest & Devil"
  },
  "rum_gremlin_raiders_14cpsgj": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 36,
    "name": "Rum Gremlin Raiders"
  },
  "rum_gremlin_lord_flix_vtepce": {
    "ac": 14,
    "atk": 6,
    "dmg": 9,
    "hp": 48,
    "name": "Rum Gremlin Lord Flix"
  },
  "shadow_goblin_raiders_pgognu": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 44,
    "name": "Shadow Goblin Raiders"
  },
  "mazar_s_umbral_vampire_9ambet": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 60,
    "name": "Mazar's Umbral Vampire",
    "undead": true
  },
  "mharoti_hired_guards_1jx3ax0": {
    "ac": 11,
    "atk": 3,
    "dmg": 4,
    "hp": 16,
    "name": "Mharoti Hired Guards"
  },
  "mharoti_kobold_spellclerk_h1dwl4": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 20,
    "name": "Mharoti Kobold Spellclerk"
  },
  "oubliette_shadow_husks_wwpvpn": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "Oubliette Shadow-Husks",
    "undead": true
  },
  "the_forgotten_6pvhkt": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 28,
    "name": "The Forgotten",
    "undead": true
  },
  "the_forgotten_seared_s6g75q": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 22,
    "name": "The Forgotten (Seared)",
    "undead": true
  },
  "shadow_road_stalkers_5mamth": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 46,
    "name": "Shadow-Road Stalkers"
  },
  "shadow_fey_huntsman_s3qml6": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 58,
    "name": "Shadow-Fey Huntsman"
  },
  "trollkin_longship_reavers_1el91ur": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Trollkin Longship Reavers"
  },
  "trollkin_jarl_ice_hounds_qjt4ud": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Trollkin Jarl & Ice-Hounds"
  },
  "haywire_clockwork_watchdogs_h5rwcw": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Haywire Clockwork Watchdogs"
  },
  "planar_optical_construct_1pssle2": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Planar Optical Construct"
  },
  "grave_raider_mercenaries_sr5020": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Grave Raider Mercenaries"
  },
  "drowned_lighthouse_keeper_k4qiua": {
    "ac": 14,
    "atk": 6,
    "dmg": 9,
    "hp": 48,
    "name": "Drowned Lighthouse Keeper",
    "undead": true
  },
  "witchwillow_briar_wardens_1bw9evl": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 46,
    "name": "Witchwillow Briar-Wardens"
  },
  "willow_heart_champion_ia7t95": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 58,
    "name": "Willow-Heart Champion"
  },
  "sigil_bound_overseers_316b5d": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 46,
    "name": "Sigil-Bound Overseers",
    "undead": true
  },
  "naz_vaza_masked_tyrant_13t2sww": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 60,
    "name": "Naz'Vaza, Masked Tyrant",
    "undead": true
  },
  "fey_bound_hunting_bugbears_9lksm0": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 46,
    "name": "Fey-Bound Hunting Bugbears"
  },
  "river_king_s_eel_hounds_1mi5h3k": {
    "ac": 14,
    "atk": 7,
    "dmg": 10,
    "hp": 56,
    "name": "River King's Eel Hounds"
  },
  "summer_court_boar_patrol_1irixo0": {
    "ac": 14,
    "atk": 6,
    "dmg": 9,
    "hp": 48,
    "name": "Summer Court Boar Patrol"
  },
  "cutting_quickling_pack_j8m5i9": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 56,
    "name": "Cutting Quickling Pack"
  },
  "vile_gnome_saboteurs_1vhvtuh": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 54,
    "name": "Vile Gnome Saboteurs"
  },
  "river_king_s_raid_recruiter_1l8wzz2": {
    "ac": 15,
    "atk": 8,
    "dmg": 11,
    "hp": 66,
    "name": "River King's Raid Recruiter"
  },
  "ettercap_web_weavers_14la06j": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 56,
    "name": "Ettercap Web-Weavers"
  },
  "fluttering_bridge_warden_pgg3t": {
    "ac": 15,
    "atk": 8,
    "dmg": 12,
    "hp": 68,
    "name": "Fluttering Bridge Warden"
  },
  "river_court_lancers_1s5huma": {
    "ac": 16,
    "atk": 8,
    "dmg": 11,
    "hp": 64,
    "name": "River Court Lancers"
  },
  "sir_lijon_troutscales_nzcf0x": {
    "ac": 16,
    "atk": 9,
    "dmg": 13,
    "hp": 82,
    "name": "Sir Lijon Troutscales"
  },
  "river_king_s_vanguard_1dn7bb0": {
    "ac": 15,
    "atk": 8,
    "dmg": 12,
    "hp": 66,
    "name": "River King's Vanguard"
  },
  "the_river_king_vr8q53": {
    "ac": 17,
    "atk": 10,
    "dmg": 14,
    "hp": 92,
    "name": "The River King"
  },
  "bleakspire_doom_guards_97r947": {
    "ac": 17,
    "atk": 11,
    "dmg": 14,
    "hp": 92,
    "name": "Bleakspire Doom-Guards",
    "undead": true
  },
  "lich_king_of_bleakspire_fk1nvy": {
    "ac": 18,
    "atk": 12,
    "dmg": 16,
    "hp": 116,
    "name": "Lich King of Bleakspire",
    "undead": true
  },
  "rustspike_doom_champions_uq7s5k": {
    "ac": 16,
    "atk": 10,
    "dmg": 13,
    "hp": 84,
    "name": "Rustspike Doom-Champions"
  },
  "the_lord_of_ruin_1c5v3b4": {
    "ac": 17,
    "atk": 11,
    "dmg": 15,
    "hp": 106,
    "name": "The Lord of Ruin"
  },
  "black_goat_cultists_1m2mvyy": {
    "ac": 15,
    "atk": 8,
    "dmg": 11,
    "hp": 66,
    "name": "Black Goat Cultists",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "mother_speaker_bonabella_oon0u7": {
    "abilities": [
      "poison_spit",
      "summon_minion"
    ],
    "ac": 16,
    "atk": 9,
    "dmg": 13,
    "hp": 82,
    "isBoss": true,
    "name": "Mother Speaker Bonabella",
    "resist": [
      "poison",
      "necrotic"
    ],
    "vuln": [
      "fire",
      "radiant"
    ]
  },
  "ghost_light_mire_fiends_1xn2dfr": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 46,
    "name": "Ghost-Light Mire Fiends"
  },
  "amabel_merryweather_green_hag_239d2o": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 60,
    "name": "Amabel Merryweather, Green Hag"
  },
  "nichenevin_scrap_guards_epks2j": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Nichenevin Scrap-Guards"
  },
  "dust_goblin_archmage_1outdcz": {
    "ac": 14,
    "atk": 6,
    "dmg": 9,
    "hp": 48,
    "name": "Dust Goblin Archmage"
  },
  "wasteland_slitherjacks_ndqg45": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 46,
    "name": "Wasteland Slitherjacks"
  },
  "slitherjack_pack_alpha_g5un19": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 42,
    "name": "Slitherjack Pack-Alpha"
  },
  "mutated_chaos_troll_1quewyj": {
    "abilities": [
      "cleave"
    ],
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 62,
    "isBoss": true,
    "name": "Mutated Chaos Troll",
    "vuln": [
      "fire"
    ]
  },
  "lesser_ruins_drakes_1i5k74k": {
    "ac": 16,
    "atk": 9,
    "dmg": 12,
    "hp": 74,
    "name": "Lesser Ruins-Drakes"
  },
  "wasteland_chaos_drake_12mndc3": {
    "ac": 17,
    "atk": 10,
    "dmg": 14,
    "hp": 94,
    "name": "Wasteland Chaos Drake"
  },
  "dread_colossus_golems_7i0hvb": {
    "ac": 17,
    "atk": 11,
    "dmg": 14,
    "hp": 94,
    "name": "Dread Colossus Golems",
    "resist": [
      "poison",
      "lightning"
    ],
    "vuln": [
      "fire"
    ]
  },
  "nygethuaac_s_heart_warden_1tav3bv": {
    "abilities": [
      "breath",
      "shield_wall",
      "summon_minion"
    ],
    "ac": 18,
    "atk": 12,
    "dmg": 16,
    "hp": 118,
    "isBoss": true,
    "name": "Nygethuaac's Heart-Warden",
    "resist": [
      "lightning",
      "poison"
    ],
    "vuln": [
      "cold",
      "radiant"
    ]
  },
  "chaos_orbs_rift_diabolists_1g58pfk": {
    "ac": 16,
    "atk": 10,
    "dmg": 13,
    "hp": 84,
    "name": "Chaos Orbs & Rift Diabolists",
    "resist": [
      "fire",
      "necrotic"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "borderland_void_lord_r94kwn": {
    "abilities": [
      "breath",
      "shield_wall",
      "summon_minion"
    ],
    "ac": 17,
    "atk": 11,
    "dmg": 15,
    "hp": 108,
    "isBoss": true,
    "name": "Borderland Void Lord",
    "resist": [
      "necrotic",
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "alchemical_tentacled_crabs_1onrt25": {
    "ac": 15,
    "atk": 7,
    "dmg": 10,
    "hp": 56,
    "name": "Alchemical Tentacled Crabs"
  },
  "mad_alchemist_abomination_dypd6p": {
    "ac": 15,
    "atk": 8,
    "dmg": 12,
    "hp": 70,
    "name": "Mad Alchemist & Abomination"
  },
  "god_king_s_warden_automatons_1p0cyyw": {
    "ac": 18,
    "atk": 11,
    "dmg": 15,
    "hp": 98,
    "name": "God-King's Warden Automatons"
  },
  "the_immortal_god_king_13uvzpi": {
    "ac": 18,
    "atk": 12,
    "dmg": 17,
    "hp": 126,
    "name": "The Immortal God-King",
    "undead": true
  }
});

Object.assign(window.OAKHAVEN.Bestiary.enemies, {
  "goblin_sentries_qdcd2n": {
    "ac": 9,
    "atk": 2,
    "dmg": 3,
    "hp": 13,
    "name": "Goblin Sentries",
    "vuln": [
      "fire"
    ]
  },
  "goblin_brute_1n7w6bp": {
    "abilities": [
      "cleave"
    ],
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 16,
    "name": "Goblin Brute",
    "vuln": [
      "fire"
    ]
  },
  "skeleton_sentinel_1rwa9hr": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 15,
    "name": "Skeleton Sentinel",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "cistern_lurker_1knl6rn": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 18,
    "name": "Cistern Lurker",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "giant_cave_spider_9lhinh": {
    "abilities": [
      "poison_spit"
    ],
    "ac": 11,
    "atk": 3,
    "dmg": 5,
    "hp": 20,
    "name": "Giant Cave Spider",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "stone_gargoyle_1nqexqq": {
    "abilities": [
      "shield_wall"
    ],
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "Stone Gargoyle",
    "resist": [
      "poison"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "spectral_duelist_1bjpqji": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "Spectral Duelist",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "bone_golem_1dy6m7p": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "isBoss": true,
    "name": "Bone Golem",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "lich_king_malakor_1m2xpzc": {
    "abilities": [
      "breath",
      "summon_minion",
      "shield_wall"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "isBoss": true,
    "name": "Lich-King Malakor",
    "resist": [
      "necrotic",
      "cold",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "briar_acolyte_1vmyku7": {
    "abilities": [
      "poison_spit"
    ],
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 15,
    "name": "Briar Acolyte",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "blight_wolves_dtje4s": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 16,
    "name": "Blight Wolves",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "druid_wight_1nrvwkq": {
    "abilities": [
      "poison_spit"
    ],
    "ac": 11,
    "atk": 3,
    "dmg": 4,
    "hp": 18,
    "name": "Druid Wight",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "barrow_stalker_e5cdd3": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 19,
    "name": "Barrow Stalker",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "stag_wraith_lord_uts96w": {
    "abilities": [
      "cleave",
      "breath"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 20,
    "isBoss": true,
    "name": "Stag-Wraith Lord",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "stag_wraith_lord_16cplr1": {
    "abilities": [
      "cleave",
      "breath",
      "summon_minion"
    ],
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 26,
    "isBoss": true,
    "name": "Stag-Wraith Lord",
    "resist": [
      "necrotic",
      "cold"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "fire"
    ]
  },
  "kobold_sappers_1d5dmuv": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 18,
    "name": "Kobold Sappers",
    "vuln": [
      "cold"
    ]
  },
  "tunnel_crawler_1518uj6": {
    "abilities": [
      "poison_spit"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Tunnel Crawler",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "clockwork_sentry_1qt4ydp": {
    "abilities": [
      "shield_wall"
    ],
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "Clockwork Sentry",
    "resist": [
      "poison"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "magma_mephit_1v5apc4": {
    "abilities": [
      "breath"
    ],
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 21,
    "name": "Magma Mephit",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "obsidian_golem_overridden_w2nh2x": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "isBoss": true,
    "name": "Obsidian Golem (Overridden)",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "lightning"
    ]
  },
  "obsidian_golem_1gns3vh": {
    "abilities": [
      "cleave",
      "breath",
      "shield_wall"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "isBoss": true,
    "name": "Obsidian Golem",
    "resist": [
      "fire",
      "poison"
    ],
    "vuln": [
      "cold",
      "lightning"
    ]
  },
  "crimson_spell_knight_1jexmvv": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 24,
    "name": "Crimson Spell-Knight",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "arcane_wisps_apkna": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 20,
    "name": "Arcane Wisps",
    "resist": [
      "lightning"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "mirror_phantom_1iprjkk": {
    "abilities": [
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 24,
    "name": "Mirror Phantom",
    "resist": [
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "astral_elemental_2u2xjk": {
    "abilities": [
      "breath"
    ],
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "name": "Astral Elemental",
    "resist": [
      "fire",
      "lightning"
    ],
    "vuln": [
      "cold"
    ]
  },
  "vaelen_s_echo_unstable_wo32qy": {
    "abilities": [
      "breath",
      "shield_wall"
    ],
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "isBoss": true,
    "name": "Vaelen's Echo (Unstable)",
    "resist": [
      "lightning",
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "astral_archmage_s_echo_14g53at": {
    "abilities": [
      "breath",
      "summon_minion",
      "shield_wall"
    ],
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "isBoss": true,
    "name": "Astral Archmage's Echo",
    "resist": [
      "lightning",
      "cold"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "sahuagin_raiders_1rbksqf": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 15,
    "name": "Sahuagin Raiders",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "giant_reef_crab_12luuwh": {
    "abilities": [
      "shield_wall"
    ],
    "ac": 11,
    "atk": 3,
    "dmg": 4,
    "hp": 17,
    "name": "Giant Reef Crab",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "skeletal_buccaneers_jwkxf5": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 18,
    "name": "Skeletal Buccaneers",
    "resist": [
      "necrotic",
      "poison"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "drowned_bosun_1u11l5z": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Drowned Bosun",
    "undead": true
  },
  "captain_marrowbone_weakened_7hq35s": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 21,
    "name": "Captain Marrowbone (Weakened)",
    "undead": true
  },
  "captain_marrowbone_t2fzp6": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 27,
    "name": "Captain Marrowbone",
    "undead": true
  },
  "plague_cultists_18f71ex": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 17,
    "name": "Plague Cultists"
  },
  "caustic_ooze_1uktl0q": {
    "ac": 9,
    "atk": 3,
    "dmg": 4,
    "hp": 18,
    "name": "Caustic Ooze"
  },
  "cult_alchemist_b5nnp0": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Cult Alchemist"
  },
  "blight_abomination_4mqpc": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 23,
    "name": "Blight Abomination",
    "undead": true
  },
  "blight_apothecary_weakened_9luny4": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "Blight Apothecary (Weakened)"
  },
  "master_malgrath_1wm61xr": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Master Malgrath"
  },
  "frost_goblin_raiders_r0fl76": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 17,
    "name": "Frost-Goblin Raiders"
  },
  "glacier_ice_stalker_t4giep": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 21,
    "name": "Glacier Ice-Stalker"
  },
  "jarl_skaldor_weakened_16futqw": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 23,
    "name": "Jarl Skaldor (Weakened)"
  },
  "jarl_skaldor_l337gm": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 29,
    "name": "Jarl Skaldor"
  },
  "sseth_serpent_guards_pzblw0": {
    "ac": 11,
    "atk": 3,
    "dmg": 4,
    "hp": 19,
    "name": "Sseth Serpent-Guards"
  },
  "high_priest_sszar_shaken_1ka64y8": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "High Priest Sszar (Shaken)"
  },
  "high_priest_sszar_1psk8xm": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 27,
    "name": "High Priest Sszar"
  },
  "clockwork_hounds_16kfv62": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "Clockwork Hounds"
  },
  "brass_sentinel_1lhzipd": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 24,
    "name": "Brass Sentinel"
  },
  "arch_machinist_core_glitched_a2v4vv": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 24,
    "name": "Arch-Machinist Core (Glitched)"
  },
  "arch_machinist_core_1ww6au8": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Arch-Machinist Core"
  },
  "cinder_knights_drewox": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 24,
    "name": "Cinder Knights",
    "undead": true
  },
  "ash_wraith_champion_1351xri": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "name": "Ash-Wraith Champion",
    "undead": true
  },
  "the_red_baron_weakened_1ialopn": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 27,
    "name": "The Red Baron (Weakened)",
    "undead": true
  },
  "the_undying_red_baron_12njqyx": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "name": "The Undying Red Baron",
    "undead": true
  },
  "giant_bog_toad_1p6hwj1": {
    "ac": 10,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Giant Bog-Toad"
  },
  "swamp_hag_morwenna_unwarded_1gw3hb6": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 21,
    "name": "Swamp Hag Morwenna (Unwarded)"
  },
  "swamp_hag_morwenna_3680zw": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Swamp Hag Morwenna"
  },
  "crystal_salt_beetles_14e49qd": {
    "ac": 11,
    "atk": 3,
    "dmg": 4,
    "hp": 18,
    "name": "Crystal Salt-Beetles"
  },
  "quartz_shard_wraith_333473": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 21,
    "name": "Quartz Shard-Wraith"
  },
  "crystal_bound_overseer_1f367mg": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 26,
    "name": "Crystal-Bound Overseer"
  },
  "drowned_wreckers_1sojrlh": {
    "ac": 10,
    "atk": 3,
    "dmg": 4,
    "hp": 18,
    "name": "Drowned Wreckers",
    "undead": true
  },
  "lantern_warden_dimmed_x3u1ga": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 21,
    "name": "Lantern-Warden (Dimmed)",
    "undead": true
  },
  "the_lantern_warden_mqribm": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 27,
    "name": "The Lantern-Warden",
    "undead": true
  },
  "black_banner_cutthroats_1fwnl7g": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Black Banner Cutthroats"
  },
  "warlord_vane_cornered_16qw0q": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 23,
    "name": "Warlord Vane (Cornered)"
  },
  "warlord_vane_1iatvzj": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 28,
    "name": "Warlord Vane"
  },
  "amber_forged_sentinel_97vigp": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 24,
    "name": "Amber-Forged Sentinel"
  },
  "dusk_priestess_nyra_blinded_1h04i49": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 24,
    "name": "Dusk-Priestess Nyra (Blinded)"
  },
  "dusk_priestess_nyra_15lpp8": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Dusk-Priestess Nyra"
  },
  "cinder_drake_whelplings_iy9p5a": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 23,
    "name": "Cinder-Drake Whelplings"
  },
  "cinder_drake_matriarch_chilled_1jfw2ma": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 25,
    "name": "Cinder-Drake Matriarch (Chilled)"
  },
  "cinder_drake_matriarch_dum606": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Cinder-Drake Matriarch"
  },
  "cinder_drake_matriarch_staggered_1l95nyy": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Cinder-Drake Matriarch (Staggered)"
  },
  "malakor_s_dread_guard_1j9rdac": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "name": "Malakor's Dread-Guard",
    "undead": true
  },
  "choir_of_bone_mages_df57es": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 25,
    "name": "Choir of Bone-Mages",
    "undead": true
  },
  "regent_vaelor_unbound_1rko886": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Regent Vaelor (Unbound)",
    "undead": true
  },
  "death_knight_regent_vaelor_f6uo3x": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Death-Knight Regent Vaelor",
    "undead": true
  },
  "blight_spriggans_edmeck": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 22,
    "name": "Blight-Spriggans"
  },
  "arch_treant_malgroot_purged_u47yxl": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Arch-Treant Malgroot (Purged)"
  },
  "arch_treant_malgroot_1hk4v8d": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 33,
    "name": "Arch-Treant Malgroot"
  },
  "deep_one_marauders_1id9x8w": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 23,
    "name": "Deep-One Marauders"
  },
  "kraken_priest_orlov_off_balance_knbomr": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 25,
    "name": "Kraken-Priest Orlov (Off-Balance)"
  },
  "kraken_priest_orlov_1dkej7q": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Kraken-Priest Orlov"
  },
  "quartz_choir_knights_itge44": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "name": "Quartz Choir-Knights"
  },
  "resonant_sovereign_cracked_jqlmoj": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 29,
    "name": "Resonant Sovereign (Cracked)"
  },
  "the_resonant_sovereign_16tsbm6": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 37,
    "name": "The Resonant Sovereign"
  },
  "magma_wyvern_1loo8xk": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Magma Wyvern"
  },
  "ignaroth_chilled_183qszi": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "name": "Ignaroth (Chilled)"
  },
  "ignaroth_the_elder_wyrm_uq12h3": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 45,
    "name": "Ignaroth the Elder Wyrm"
  },
  "crystal_mounts_predators_tdc32u": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 22,
    "name": "Crystal Mounts Predators"
  },
  "bloodthirsty_krampus_pack_lu8j9l": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 26,
    "name": "Bloodthirsty Krampus Pack"
  },
  "heathen_horror_glacier_skeletons_tmpapo": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Heathen Horror & Glacier Skeletons",
    "undead": true
  },
  "progeny_of_acirenzia_1fy7i0h": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Progeny of Acirenzia",
    "undead": true
  },
  "cavern_progeny_of_acirenzia_hqu6oy": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Cavern Progeny of Acirenzia",
    "undead": true
  },
  "garnar_bear_warriors_195niuu": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 28,
    "name": "Garnar Bear Warriors"
  },
  "shadow_of_the_echoes_1e2jghy": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 29,
    "name": "Shadow of the Echoes",
    "undead": true
  },
  "cursed_fanatics_f7v4ic": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 28,
    "name": "Cursed Fanatics",
    "undead": true
  },
  "iximisi_darkeye_raiders_dylzn3": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Iximisi Darkeye & Raiders"
  },
  "murian_s_vampire_acolytes_oq4osu": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 33,
    "name": "Murian's Vampire Acolytes",
    "undead": true
  },
  "vampire_cultists_of_the_child_4ty8e1": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Vampire Cultists of the Child",
    "undead": true
  },
  "lesser_strix_mire_coven_1ju4un0": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Lesser Strix & Mire Coven"
  },
  "mountain_squasc_pack_10h2s6l": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Mountain Squasc Pack"
  },
  "priest_servants_of_the_serpent_l1n921": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Priest & Servants of the Serpent",
    "undead": true
  },
  "glacier_mummy_skeletons_1l08j9s": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 34,
    "name": "Glacier Mummy & Skeletons",
    "undead": true
  },
  "ancient_tatzelwurm_g12ehj": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 44,
    "name": "Ancient Tatzelwurm"
  },
  "murian_general_sadira_225jmg": {
    "ac": 14,
    "atk": 7,
    "dmg": 7,
    "hp": 46,
    "name": "Murian & General Sadira",
    "undead": true
  },
  "katryna_silvermoon_defenders_11or128": {
    "ac": 15,
    "atk": 7,
    "dmg": 7,
    "hp": 48,
    "name": "Katryna Silvermoon & Defenders"
  },
  "owlrock_foul_guls_15nosac": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "name": "Owlrock Foul Guls"
  },
  "sepulchral_guls_lpvpn5": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Sepulchral Guls"
  },
  "cemetery_lemures_11yiknh": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 35,
    "name": "Cemetery Lemures",
    "undead": true
  },
  "mirgan_grimfeather_horror_1370zuz": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "name": "Mirgan Grimfeather & Horror"
  },
  "vaas_cemetery_lemures_fvujai": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 40,
    "name": "Vaas Cemetery Lemures",
    "undead": true
  },
  "vanisia_enthralled_priestess_1j1yor": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "name": "Vanisia, Enthralled Priestess",
    "undead": true
  },
  "streghi_badelisk_s9yfax": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 46,
    "name": "Streghi Badelisk"
  },
  "arkea_witch_of_mazarol_19cbx4d": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 56,
    "name": "Arkea, Witch of Mazarol"
  },
  "alchemical_fire_elementals_16cyq7b": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "name": "Alchemical Fire Elementals"
  },
  "popin_porphyr_flesh_golems_15kr0pa": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "name": "Popin Porphyr & Flesh Golems"
  },
  "urid_unspeakable_revenant_1soqjja": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 56,
    "name": "Urid, Unspeakable Revenant",
    "undead": true
  },
  "possessed_enclave_assassins_r4ak60": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "name": "Possessed Enclave Assassins"
  },
  "broken_vault_ghasts_y5k7bt": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 52,
    "name": "Broken Vault Ghasts",
    "undead": true
  },
  "daughters_of_vengeance_1h9ce0w": {
    "ac": 15,
    "atk": 8,
    "dmg": 8,
    "hp": 54,
    "name": "Daughters of Vengeance",
    "undead": true
  },
  "swarm_of_maggot_men_13049mw": {
    "ac": 14,
    "atk": 8,
    "dmg": 8,
    "hp": 56,
    "name": "Swarm of Maggot Men"
  },
  "amelera_the_ghost_witch_ex367c": {
    "ac": 16,
    "atk": 9,
    "dmg": 9,
    "hp": 68,
    "name": "Amelera, The Ghost Witch",
    "undead": true
  },
  "sorokin_spies_hounds_1e8wnr": {
    "ac": 11,
    "atk": 3,
    "dmg": 4,
    "hp": 20,
    "name": "Sorokin Spies & Hounds"
  },
  "red_goddess_raiders_2tv0mp": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 21,
    "name": "Red Goddess Raiders"
  },
  "veteran_swordbreaker_skeleton_16wrkyv": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 25,
    "name": "Veteran Swordbreaker Skeleton",
    "undead": true
  },
  "derro_gatehouse_guards_1itdqf5": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 20,
    "name": "Derro Gatehouse Guards"
  },
  "derro_keeper_cockatrices_e6htlv": {
    "ac": 11,
    "atk": 4,
    "dmg": 4,
    "hp": 22,
    "name": "Derro Keeper & Cockatrices"
  },
  "graknir_derro_shaman_y11yh1": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 27,
    "name": "Graknir, Derro Shaman"
  },
  "bloody_bones_stalkers_1xwfun0": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 24,
    "name": "Bloody Bones Stalkers",
    "undead": true
  },
  "exiled_beggar_ghouls_6g4qnu": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 25,
    "name": "Exiled Beggar Ghouls",
    "undead": true
  },
  "carrion_otyugh_1ugq5q9": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Carrion Otyugh"
  },
  "the_crawling_charnel_pv2wug": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "The Crawling Charnel",
    "undead": true
  },
  "drow_trapdoor_spiders_12x9g71": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 23,
    "name": "Drow Trapdoor Spiders"
  },
  "sabrae_thriza_fxpuv7": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 25,
    "name": "Sabrae & Thriza"
  },
  "nizana_darakhul_infiltrator_1orzlf1": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 33,
    "name": "Nizana, Darakhul Infiltrator",
    "undead": true
  },
  "deathcap_myconid_colony_12x9bvq": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 26,
    "name": "Deathcap Myconid Colony"
  },
  "dinnas_grym_surprised_1f8izb2": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Dinnas Grym (Surprised)",
    "undead": true
  },
  "dinnas_grym_imperial_ghouls_13g1vtp": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Dinnas Grym & Imperial Ghouls",
    "undead": true
  },
  "red_sisters_of_marena_83ea3x": {
    "ac": 12,
    "atk": 4,
    "dmg": 5,
    "hp": 26,
    "name": "Red Sisters of Marena"
  },
  "vampire_spawn_ux3wfy": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 27,
    "name": "Vampire Spawn",
    "undead": true
  },
  "the_vampire_curate_weakened_11in8ak": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "The Vampire Curate (Weakened)",
    "undead": true
  },
  "the_vampire_curate_j1ox6g": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "The Vampire Curate",
    "undead": true
  },
  "tunnel_black_puddings_x2h4ba": {
    "ac": 10,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Tunnel Black Puddings"
  },
  "throttle_darakhul_patrol_i7tfub": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 27,
    "name": "Throttle Darakhul Patrol",
    "undead": true
  },
  "commander_pryor_ellsmark_vbp6oh": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 35,
    "name": "Commander Pryor Ellsmark",
    "undead": true
  },
  "dru_wytchlight_1jephoe": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Dru Wytchlight",
    "undead": true
  },
  "pass_ghoul_archers_1vfh1q1": {
    "ac": 11,
    "atk": 4,
    "dmg": 5,
    "hp": 25,
    "name": "Pass Ghoul Archers",
    "undead": true
  },
  "ledge_darakhul_bombers_tya3n7": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 26,
    "name": "Ledge Darakhul Bombers",
    "undead": true
  },
  "pravus_s_ghoul_vanguard_1ky5f7m": {
    "ac": 12,
    "atk": 5,
    "dmg": 5,
    "hp": 28,
    "name": "Pravus's Ghoul Vanguard",
    "undead": true
  },
  "sir_pravus_ghost_knight_1fw2r05": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 36,
    "name": "Sir Pravus, Ghost Knight",
    "undead": true
  },
  "order_of_the_ebon_star_14w4baj": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 34,
    "name": "Order of the Ebon Star",
    "undead": true
  },
  "imperium_executioner_squad_pty2vw": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 35,
    "name": "Imperium Executioner Squad",
    "undead": true
  },
  "radka_s_ghoul_guard_qupe43": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Radka's Ghoul Guard",
    "undead": true
  },
  "prison_wraiths_ryaife": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 28,
    "name": "Prison Wraiths",
    "undead": true
  },
  "radka_s_hell_hounds_1ntx4kf": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Radka's Hell Hounds"
  },
  "imperial_ghoul_supervisors_1b9r9lr": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 29,
    "name": "Imperial Ghoul Supervisors",
    "undead": true
  },
  "vampire_priestess_radka_cornered_gl3tjh": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 34,
    "name": "Vampire Priestess Radka (Cornered)",
    "undead": true
  },
  "vampire_priestess_radka_jnndlm": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 42,
    "name": "Vampire Priestess Radka",
    "undead": true
  },
  "waktwaza_s_deathcaps_17iyf0o": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 30,
    "name": "Waktwaza's Deathcaps"
  },
  "ilxanthiard_s_rot_ghouls_86zgnx": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 32,
    "name": "Ilxanthiard's Rot-Ghouls",
    "undead": true
  },
  "ilxanthiard_paragon_of_rot_xx8upp": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 42,
    "name": "Ilxanthiard, Paragon of Rot",
    "undead": true
  },
  "gizzard_bone_swarms_1wv1tb2": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 34,
    "name": "Gizzard Bone Swarms",
    "undead": true
  },
  "citadel_corpse_mound_irri94": {
    "ac": 13,
    "atk": 6,
    "dmg": 6,
    "hp": 35,
    "name": "Citadel Corpse Mound",
    "undead": true
  },
  "automata_devils_dyp0ch": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "name": "Automata Devils"
  },
  "decoy_hierophant_lich_127owyt": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Decoy Hierophant Lich",
    "undead": true
  },
  "pact_lich_augrimm_disrupted_5719jc": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 42,
    "name": "Pact Lich Augrimm (Disrupted)",
    "undead": true
  },
  "pact_lich_augrimm_hx7bqx": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 50,
    "name": "Pact Lich Augrimm",
    "undead": true
  },
  "sunseeker_cave_giants_8m7xfs": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "name": "Sunseeker Cave Giants"
  },
  "corrupting_ooze_fungi_1xweifi": {
    "ac": 11,
    "atk": 6,
    "dmg": 6,
    "hp": 34,
    "name": "Corrupting Ooze & Fungi"
  },
  "sunseeker_barracks_giants_y58fr4": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Sunseeker Barracks Giants"
  },
  "shaman_savvess_qgsesd": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 46,
    "name": "Shaman Savvess"
  },
  "cave_touched_dwarves_1a64npv": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "name": "Cave-Touched Dwarves"
  },
  "stoneboar_assassins_a0v5ab": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "name": "Stoneboar Assassins"
  },
  "stoneboar_archmage_wmp3vt": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 38,
    "name": "Stoneboar Archmage"
  },
  "ashkreigel_adult_cave_dragon_1fkqeqp": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 48,
    "name": "Ashkreigel, Adult Cave Dragon"
  },
  "ashkreigel_the_undying_tyrant_7x02w2": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 54,
    "name": "Ashkreigel the Undying Tyrant"
  },
  "briarwood_outlaw_1bevfuc": {
    "ac": 12,
    "atk": 4,
    "dmg": 6,
    "hp": 22,
    "name": "Briarwood Outlaw"
  },
  "marshland_snapper_1ln2qg3": {
    "ac": 13,
    "atk": 4,
    "dmg": 6,
    "hp": 24,
    "name": "Marshland Snapper"
  },
  "giant_mill_rat_pack_1ewa6z8": {
    "ac": 12,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "name": "Giant Mill-Rat Pack"
  },
  "kingsroad_cutpurse_ocyxe8": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 24,
    "name": "Kingsroad Cutpurse"
  },
  "viaduct_river_stalker_1tsqyd9": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 28,
    "name": "Viaduct River-Stalker"
  },
  "willow_ford_smuggler_efz6gi": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "name": "Willow Ford Smuggler"
  },
  "abbey_crypt_warden_cu402t": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 30,
    "name": "Abbey Crypt Warden"
  },
  "bell_tower_ghoul_69dk34": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 28,
    "name": "Bell-Tower Ghoul"
  },
  "shadowfen_mire_lurker_c7xw5m": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 28,
    "name": "Shadowfen Mire-Lurker"
  },
  "drowned_barge_hand_1flz8cf": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 30,
    "name": "Drowned Barge-Hand"
  },
  "bog_rune_shade_1xtwkcx": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 30,
    "name": "Bog-Rune Shade"
  },
  "blackreed_viper_brood_sov8zm": {
    "ac": 13,
    "atk": 5,
    "dmg": 6,
    "hp": 26,
    "name": "Blackreed Viper Brood"
  },
  "fen_hound_scavenger_104z2oo": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 28,
    "name": "Fen-Hound Scavenger"
  },
  "moss_bound_sentinel_8yy0jq": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 34,
    "name": "Moss-Bound Sentinel"
  },
  "greenflame_vault_guardian_1hybei3": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 38,
    "name": "Greenflame Vault Guardian"
  },
  "highland_crag_stalker_5gri51": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 28,
    "name": "Highland Crag-Stalker"
  },
  "tide_cave_smuggler_1rf769b": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 32,
    "name": "Tide-Cave Smuggler"
  },
  "loch_kelpie_shade_a3pv2k": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 32,
    "name": "Loch Kelpie Shade"
  },
  "winch_yard_buccaneer_iw7yud": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 32,
    "name": "Winch-Yard Buccaneer"
  },
  "sea_cave_cutthroat_1p0iyih": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 34,
    "name": "Sea-Cave Cutthroat"
  },
  "ironreach_stone_golem_1wpsjbr": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 38,
    "name": "Ironreach Stone-Golem"
  },
  "deepvein_kobold_sapper_1nahee8": {
    "ac": 13,
    "atk": 6,
    "dmg": 7,
    "hp": 30,
    "name": "Deepvein Kobold Sapper"
  },
  "chasm_rock_harpy_1ef0z4h": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 34,
    "name": "Chasm Rock-Harpy"
  },
  "gorge_shadow_stalker_2tbqe7": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 36,
    "name": "Gorge Shadow-Stalker"
  },
  "deepvein_rail_reaver_z5vbv5": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 34,
    "name": "Deepvein Rail-Reaver"
  },
  "armored_slate_beetle_pfkecd": {
    "ac": 15,
    "atk": 6,
    "dmg": 7,
    "hp": 36,
    "name": "Armored Slate-Beetle"
  },
  "slag_forged_sentinel_gvq4z4": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 40,
    "name": "Slag-Forged Sentinel"
  },
  "root_stalker_briarhound_d2gnyi": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 30,
    "name": "Root-Stalker Briarhound"
  },
  "spore_crowned_myconid_1egkszi": {
    "ac": 13,
    "atk": 5,
    "dmg": 7,
    "hp": 34,
    "name": "Spore-Crowned Myconid"
  },
  "moss_gilded_guardian_1ctmq2c": {
    "ac": 14,
    "atk": 6,
    "dmg": 7,
    "hp": 34,
    "name": "Moss-Gilded Guardian"
  },
  "amber_sap_dryad_stalker_1vm3ji6": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 36,
    "name": "Amber-Sap Dryad Stalker"
  },
  "elderwood_lantern_warden_12zpbp": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 38,
    "name": "Elderwood Lantern-Warden"
  },
  "ley_rift_shard_elemental_1hfa9fd": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 36,
    "name": "Ley-Rift Shard Elemental"
  },
  "astral_prism_construct_ahfhb6": {
    "ac": 15,
    "atk": 6,
    "dmg": 8,
    "hp": 38,
    "name": "Astral Prism Construct"
  },
  "clockwork_star_keeper_hb4t53": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 40,
    "name": "Clockwork Star-Keeper"
  },
  "rift_touched_gargoyle_7s8naa": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 38,
    "name": "Rift-Touched Gargoyle"
  },
  "mirror_glass_automaton_ln84ft": {
    "ac": 15,
    "atk": 7,
    "dmg": 8,
    "hp": 40,
    "name": "Mirror-Glass Automaton"
  },
  "rime_cursed_corsair_w438gt": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 38,
    "name": "Rime-Cursed Corsair"
  },
  "glacial_ice_stalker_p93m0j": {
    "ac": 14,
    "atk": 7,
    "dmg": 8,
    "hp": 40,
    "name": "Glacial Ice-Stalker"
  },
  "frost_fang_cave_bear_cnf9y5": {
    "ac": 14,
    "atk": 7,
    "dmg": 9,
    "hp": 42,
    "name": "Frost-Fang Cave Bear"
  },
  "winter_mane_dire_wolf_1p6gfij": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 38,
    "name": "Winter-Mane Dire Wolf"
  },
  "rime_glass_ice_mephit_pack_1tbf7eh": {
    "ac": 14,
    "atk": 6,
    "dmg": 8,
    "hp": 38,
    "name": "Rime-Glass Ice Mephit Pack"
  },
  "frost_runed_lake_sentinel_7jywrg": {
    "ac": 15,
    "atk": 7,
    "dmg": 9,
    "hp": 44,
    "name": "Frost-Runed Lake Sentinel"
  },
  "barrow_sentinel_6qnu6f": {
    "name": "Barrow Sentinel",
    "resist": [
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "colonnade_briar_spriggan_173sway": {
    "name": "Colonnade Briar-Spriggan",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "fen_mire_warden_1v0gmiq": {
    "name": "Fen Mire-Warden",
    "resist": [
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "elen_ley_sentinel_1nytw4h": {
    "name": "Elen Ley-Sentinel",
    "resist": [
      "lightning"
    ],
    "vuln": [
      "radiant"
    ]
  },
  "highland_harpy_scout_1t1yiy4": {
    "name": "Highland Harpy Scout",
    "vuln": [
      "lightning"
    ]
  },
  "loch_stalker_crab_10w5nb8": {
    "name": "Loch-Stalker Crab",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "crate_venom_weaver_xinp18": {
    "name": "Crate Venom-Weaver",
    "vuln": [
      "fire"
    ]
  },
  "camp_cutpurse_2pl0d8": {
    "name": "Camp Cutpurse"
  },
  "ring_guardian_thorn_sprites_1azrx26": {
    "name": "Ring-Guardian Thorn Sprites",
    "vuln": [
      "fire"
    ]
  },
  "protective_dire_owlbear_1daf6vr": {
    "name": "Protective Dire Owlbear"
  },
  "roadside_chest_mimic_1yqm8h9": {
    "name": "Roadside Chest-Mimic",
    "vuln": [
      "fire"
    ]
  },
  "brigand_bounty_stalker_1obcf9f": {
    "name": "Brigand Bounty-Stalker"
  },
  "restless_cairn_knight_1r058da": {
    "name": "Restless Cairn-Knight",
    "resist": [
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "blight_straw_effigy_18nsdkt": {
    "name": "Blight-Straw Effigy",
    "vuln": [
      "fire"
    ]
  },
  "rock_back_tide_crusher_fov6n1": {
    "name": "Rock-Back Tide-Crusher",
    "vuln": [
      "lightning"
    ]
  },
  "sore_loser_goblin_gambler_11of88c": {
    "name": "Sore-Loser Goblin Gambler"
  },
  "ley_rift_wraith_qw7kwd": {
    "name": "Ley-Rift Wraith",
    "resist": [
      "lightning"
    ]
  },
  "frostbound_revenant_156rtzh": {
    "name": "Frostbound Revenant",
    "resist": [
      "cold"
    ],
    "undead": true,
    "vuln": [
      "fire"
    ]
  },
  "thornwood_timber_wolves_rnpqv7": {
    "name": "Thornwood Timber Wolves",
    "undead": false
  },
  "saltfang_reef_stalkers_1v8917c": {
    "name": "Saltfang Reef-Stalkers",
    "undead": false
  },
  "moorland_bone_stalkers_xhwmsn": {
    "name": "Moorland Bone-Stalkers",
    "undead": true
  },
  "frontier_highway_bandits_1b3sd5r": {
    "name": "Frontier Highway Bandits"
  },
  "frontier_poacher_1tpu4hz": {
    "name": "Frontier Poacher"
  },
  "highway_cutpurses_by12q3": {
    "name": "Highway Cutpurses"
  },
  "briar_wolf_pack_1uhc1oc": {
    "name": "Briar-Wolf Pack"
  },
  "moss_bound_sentinel_1tcd5w1": {
    "name": "Moss-Bound Sentinel"
  },
  "restless_moor_wisp_1sp9plb": {
    "name": "Restless Moor-Wisp",
    "undead": true
  },
  "frontier_bridge_highwaymen_kfo4cd": {
    "name": "Frontier Bridge Highwaymen"
  },
  "scavenger_mire_hounds_1lypfwx": {
    "name": "Scavenger Mire-Hounds"
  },
  "soot_crowned_cinder_spriggans_1byy92y": {
    "name": "Soot-Crowned Cinder-Spriggans"
  },
  "ruin_stalker_goblins_2etej9": {
    "name": "Ruin-Stalker Goblins"
  },
  "frontier_contraband_runners_1bmvgpa": {
    "name": "Frontier Contraband Runners"
  },
  "moss_crowned_bell_wight_19o0h1v": {
    "name": "Moss-Crowned Bell-Wight",
    "undead": true
  },
  "wild_crag_hound_pack_5trg81": {
    "name": "Wild Crag-Hound Pack"
  },
  "sap_armored_giant_beetle_grc3ij": {
    "name": "Sap-Armored Giant Beetle"
  },
  "frost_spurred_highwaymen_1yk159r": {
    "name": "Frost-Spurred Highwaymen"
  },
  "lantern_wisp_swarm_wwlcm6": {
    "name": "Lantern-Wisp Swarm"
  },
  "burrowing_shale_draker_1xrcows": {
    "name": "Burrowing Shale-Draker"
  },
  "rune_woven_gargoyle_1ffghxa": {
    "name": "Rune-Woven Gargoyle"
  },
  "borderland_poachers_d2zgu4": {
    "name": "Borderland Poachers"
  },
  "moorland_bone_hound_pack_xrjvml": {
    "name": "Moorland Bone-Hound Pack",
    "undead": true
  },
  "thornwood_amber_wasps_61cz8x": {
    "name": "Thornwood Amber-Wasps",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "saltfang_tide_skulkers_1xme28w": {
    "name": "Saltfang Tide-Skulkers",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "ash_bound_wisp_stalkers_syuicf": {
    "name": "Ash-Bound Wisp Stalkers",
    "resist": [
      "necrotic",
      "fire"
    ],
    "undead": true,
    "vuln": [
      "radiant",
      "cold"
    ]
  },
  "grimjaw_the_iron_tusked_16xqeyn": {
    "abilities": [
      "cleave",
      "shield_wall"
    ],
    "isBoss": true,
    "name": "Grimjaw the Iron-Tusked",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "briar_stag_hatchlings_12subik": {
    "name": "Briar-Stag Hatchlings",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "tide_mist_harpies_np21ul": {
    "name": "Tide-Mist Harpies",
    "vuln": [
      "lightning"
    ]
  },
  "peat_risen_ghoul_scavengers_rl6ki5": {
    "name": "Peat-Risen Ghoul-Scavengers",
    "resist": [
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "bramble_back_boars_1rptovt": {
    "name": "Bramble-Back Boars",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  },
  "salt_scale_snap_drakes_4kb2nl": {
    "name": "Salt-Scale Snap-Drakes",
    "resist": [
      "cold"
    ],
    "vuln": [
      "lightning"
    ]
  },
  "cairn_bound_barrow_hounds_exgltg": {
    "name": "Cairn-Bound Barrow Hounds",
    "resist": [
      "necrotic"
    ],
    "undead": true,
    "vuln": [
      "radiant"
    ]
  },
  "bog_lurker_drakes_1xe6lj2": {
    "abilities": [
      "poison_spit"
    ],
    "name": "Bog-Lurker Drakes",
    "resist": [
      "poison"
    ],
    "vuln": [
      "cold"
    ]
  },
  "cinder_spore_crawlers_125tq5l": {
    "abilities": [
      "breath"
    ],
    "name": "Cinder-Spore Crawlers",
    "resist": [
      "fire"
    ],
    "vuln": [
      "cold"
    ]
  },
  "hollow_bark_brigands_1nf2xkf": {
    "abilities": [
      "cleave"
    ],
    "name": "Hollow-Bark Brigands",
    "resist": [
      "poison"
    ],
    "vuln": [
      "fire"
    ]
  }
});

/* Procedurally scaled road encounter identities and shared stat formula. */
window.OAKHAVEN.Bestiary.ambushes = {
  "skritch_s_goblin_ambushers": {
    "name": "Skritch's Goblin Ambushers",
    "leaderName": "Skritch the Ear-Biter"
  },
  "black_tooth_vane_s_highwaymen": {
    "name": "Black-Tooth Vane's Highwaymen",
    "leaderName": "Black-Tooth Vane"
  },
  "frostfang_alpha_pack": {
    "name": "Frostfang Alpha & Pack",
    "leaderName": "Ashback Alpha"
  },
  "spark_keeper_zik_s_sappers": {
    "name": "Spark-Keeper Zik's Sappers",
    "leaderName": "Spark-Keeper Zik"
  },
  "banner_wight_halden_watchers": {
    "name": "Banner-Wight Halden & Watchers",
    "leaderName": "Banner-Wight Halden"
  },
  "root_warden_briarmaw_blights": {
    "name": "Root-Warden Briarmaw & Blights",
    "leaderName": "Root-Warden Briarmaw"
  },
  "krag_iron_tusk_s_raiders": {
    "name": "Krag Iron-Tusk's Raiders",
    "leaderName": "Krag Iron-Tusk"
  },
  "screech_queen_vexa_s_flock": {
    "name": "Screech-Queen Vexa's Flock",
    "leaderName": "Screech-Queen Vexa"
  },
  "marrow_chewer_ghouls": {
    "name": "Marrow-Chewer & Ghouls",
    "leaderName": "Marrow-Chewer"
  },
  "warden_unit_vii_clockwork_hounds": {
    "name": "Warden-Unit VII & Clockwork Hounds",
    "leaderName": "Warden-Unit VII"
  },
  "cantor_malrik_zealots": {
    "name": "Cantor Malrik & Zealots",
    "leaderName": "Cantor Malrik"
  },
  "gossamer_broodmother_spinners": {
    "name": "Gossamer Broodmother & Spinners",
    "leaderName": "Gossamer Broodmother"
  },
  "snarl_fang_yeen_s_pack": {
    "name": "Snarl-Fang Yeen's Pack",
    "leaderName": "Snarl-Fang Yeen"
  },
  "bosun_red_hook_s_corsairs": {
    "name": "Bosun Red-Hook's Corsairs",
    "leaderName": "Bosun Red-Hook"
  },
  "midnight_shadow_stalkers": {
    "name": "Midnight Shadow Stalkers",
    "leaderName": "Umbral Alpha"
  },
  "bloodmoon_blight_wolves": {
    "name": "Bloodmoon Blight Wolves",
    "leaderName": "Moon-Fang Alpha"
  },
  "camazotz_nightwing_swarm": {
    "name": "Camazotz Nightwing Swarm",
    "leaderName": "Bloodwing Matriarch"
  },
  "ash_bound_wisp_stalkers": {
    "name": "Ash-Bound Wisp Stalkers",
    "leaderName": "Cinder-Will Lantern"
  },
  "eclipse_shadow_fiends": {
    "name": "Eclipse Shadow Fiends",
    "leaderName": "Vesper Gore-Horn"
  },
  "cairn_barrow_hounds": {
    "name": "Cairn Barrow Hounds",
    "leaderName": "Marrow-Jaw"
  },
  "black_banner_night_watch": {
    "name": "Black-Banner Night Watch",
    "leaderName": "Shade-Captain Krell"
  },
  "midnight_wailing_shades": {
    "name": "Midnight Wailing Shades",
    "leaderName": "Drowned Banshee"
  },
  "deepwood_night_lurkers": {
    "name": "Deepwood Night Lurkers",
    "leaderName": "Thorn-Wraith"
  },
  "crypt_ghast_stalkers": {
    "name": "Crypt Ghast Stalkers",
    "leaderName": "Pale Rot-Claw"
  },
  "frostfang_prowler_pack": {
    "name": "Frostfang Prowler Pack",
    "leaderName": "Frostfang"
  },
  "moon_coven_night_zealots": {
    "name": "Moon-Coven Night Zealots",
    "leaderName": "Dusk-Binder Nyra"
  },
  "red_sash_brigand": {
    "name": "Red-Sash Brigand",
    "leaderName": "Cinder-Eye Gareth"
  },
  "highway_cutthroat": {
    "name": "Highway Cutthroat",
    "leaderName": "Rask the Collector"
  },
  "escaped_cutthroat": {
    "name": "Escaped Cutthroat",
    "leaderName": "Maddox the Knave"
  },
  "dire_stalker": {
    "name": "Dire Stalker",
    "leaderName": "Ash-Jaw Alpha"
  },
  "lantern_smuggler": {
    "name": "Lantern Smuggler",
    "leaderName": "Dock-Boss Vex"
  },
  "goblin_toll_scrapper": {
    "name": "Goblin Toll-Scrapper",
    "leaderName": "Toll-Boss Nib"
  },
  "fen_hex_covenite": {
    "name": "Fen-Hex Covenite",
    "leaderName": "Bog-Hag Morwen"
  },
  "cliffside_wrecker": {
    "name": "Cliffside Wrecker",
    "leaderName": "Captain Corvus"
  },
  "cinder_cult_zealot": {
    "name": "Cinder-Cult Zealot",
    "leaderName": "Pyre-Cantor Vex"
  }
};
window.OAKHAVEN.Bestiary.scaleRoadStats = function scaleStats(lv, tier) {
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
  };
