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
