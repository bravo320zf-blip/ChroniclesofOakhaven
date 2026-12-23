/* ============================================================
   CHRONICLES OF OAKHAVEN — SOURCEBOOK SUMMONED CREATURE BESTIARY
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
