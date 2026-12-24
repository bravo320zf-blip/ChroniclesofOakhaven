const assert=require('node:assert/strict');
const fs=require('node:fs');
const crypto=require('node:crypto');
global.window=global;
global.addEventListener=()=>{};
for(const path of ['js/registry','data/rules/game_rules','data/rules/progression','data/classes/companion_profiles',
  'data/items/core_items','data/items/expansion_items','data/items/vault_of_magic','data/items/books_items',
  'data/items/item_images','data/items/ranged','data/subclasses/core_subclasses','data/subclasses/books_subclasses',
  'js/settlement_markets','js/party_system']) require('../'+path+'.js');
const O=OAKHAVEN,R=O.Ranged,P=O.Party;
const pack=Object.values(R.items).filter(it=>OAKHAVEN_ITEM_IMAGES[it.id]?.includes('/ranged_'));
assert.equal(pack.filter(it=>it.type==='ranged').length,100);
assert.equal(pack.filter(it=>it.type==='ammo').length,50);
assert.equal(new Set(pack.map(it=>it.name)).size,150);
const art=new Set();
for(const it of pack){
  const bytes=fs.readFileSync(OAKHAVEN_ITEM_IMAGES[it.id]);
  assert.equal(bytes.readUInt16BE(0),0xffd8);
  art.add(crypto.createHash('sha256').update(bytes).digest('hex'));
  if(it.type==='ammo'){
    const recipe=O.recipes.find(r=>r.result===it.id);
    for(const id of Object.keys(recipe.mats))assert(O.items[id],id);
  }
}
assert.equal(art.size,150);
for(const id of Object.values(R.training).flat())assert(O.subclasses.some(s=>s.classId===id||s.id===id),id);
const actor={classId:'ranger',subclassId:'stalker',equipment:{weapon:'bk_stormheart_bow'},mp:50,hp:10,backpack:[]};
R.migrate(actor);
assert.equal(actor.equipment.ranged,'bk_stormheart_bow');
assert.equal(actor.equipment.weapon,null);
for(const weapon of pack.filter(it=>it.type==='ranged')){
  actor.equipment.ranged=weapon.id;
  actor.backpack=[];
  actor.rangedCharges={};
  actor.mp=50;
  assert(!R.spend(actor,R.profile(actor)));
  if(weapon.capacity){
    assert(!R.charge(actor,true));
    for(let i=0;i<weapon.capacity;i++)assert(R.charge(actor,false));
    assert.equal(actor.mp,50-weapon.capacity*weapon.cost);
    assert(!R.charge(actor,false));
    const saved=JSON.parse(JSON.stringify(actor));
    for(let i=0;i<weapon.capacity;i++)assert(R.spend(saved,R.profile(saved)));
    assert(!R.spend(saved,R.profile(saved)));
  }else{
    for(const ammo of pack.filter(it=>it.type==='ammo')){
      actor.backpack=[{id:ammo.id,qty:2}];
      const shot=R.profile(actor),fit=ammo.family===weapon.family;
      assert.equal(R.spend(actor,shot),fit);
      assert.equal(actor.backpack[0].qty,fit?1:2);
      if(fit){assert(R.spend(actor,shot));assert.equal(actor.backpack.length,0);}
    }
  }
}
const npc=P.buildRandomAdventurer(2,true,new Set(),{classes:[{id:'ranger',name:'Ranger'}],subclasses:[{id:'ranger_gunslinger',classId:'ranger'}]});
assert.equal(npc.equipment.ranged,'gun_1');
assert.equal(P.getCompanionWeaponProfile(npc,O.items).mode,'ranged');
npc.inventory=[];
assert.notEqual(P.getCompanionWeaponProfile(npc,O.items).mode,'ranged');
const st={level:15,party:[npc],backpack:[{id:'ammo_gun_2',qty:4}],sharedPouch:[]};
assert(P.giveItemToCompanion(st,'backpack',0,npc.id,{itemsDb:O.items}).ok);
assert.equal(R.profile(npc).remaining,4);
assert.equal(st.backpack.length,0);
const seen=new Set();
for(let cycle=0;cycle<180;cycle++){
  const shop=O.SettlementMarkets.shop(st,{id:'oakhaven_village',type:'city',biome:'emerald_heartland'},'armory',1+cycle*3);
  for(const row of shop.stock)seen.add(row.id);
}
for(const it of pack)if(!['very_rare','legendary'].includes(it.rarity))assert(seen.has(it.id),it.id);
assert(O.rollRandomLoot(['ranged'],30,'legendary').every(id=>O.items[id].type==='ranged'));
assert(O.rollRandomLoot(['ammo'],30,'rare').every(id=>O.items[id].type==='ammo'));
console.log('PASS 100 ranged weapons, 50 ammunition recipes, 150 distinct icons, training, companion inventory, reload, charging, markets and loot.');

// Run the actual engine action against a deterministic board and dice.
const vm=require('node:vm');
const engine=fs.readFileSync('js/engine.js','utf8');
const fn=engine.slice(engine.indexOf('function combatRangedStrike('),engine.indexOf('function combatStrike('));
let distance=85,blocked=false,spent=0,damage=0,ac=100;
const target={hp:30,name:'Dummy'};
O.VTT={active:true,state:{hero:{}},getUnitDistFt:()=>distance,
  getLineOfSightHeroToEnemy:()=>({blocked}),playAbilityVfx:()=>({impactMs:0}),spawnFloatDelayed(){}};
const ctx={window:global,state:actor,activeCombat:{log:[]},magic:()=>({form:()=>null}),
  checkVttActionReady:()=>true,consumeVttAction:()=>spent++,rangedGear:R,toast(){},
  getDerived:()=>({atk:1,s:{agility:5,arcana:3}}),getSubclassPassiveTotals:()=>({}),
  getEffectiveEnemyAc:()=>ac,roll2d6:()=>({total:7}),roll:()=>3,
  applyCrossfireBonus:dmg=>({dmg}),applyElementalMod:dmg=>({dmg,note:''}),
  applyCombatDamage:dmg=>damage+=dmg,sfx(){},combatAfterPlayer(){},
  beginAbilityTargeting(kind,obj,opts,execute){
    assert.equal(opts.weapon.rangeFt,R.profile(actor).rangeFt);
    execute({target,distFt:distance,los:{blocked}});
  }};
const fire=vm.runInNewContext(fn+';combatRangedStrike',ctx);
actor.equipment.ranged='bow_1';
actor.backpack=[{id:'ammo_bow_1',qty:2},'ammo_bow_4'];
actor.ammoChoice={bow:'ammo_bow_4'};
fire(target);
distance=25;blocked=true;fire(target);
assert.equal(spent,0);
assert.equal(actor.backpack.length,2);
blocked=false;fire();
assert.equal(spent,1);
assert.equal(damage,0);
assert.equal(actor.backpack.length,1);
ac=1;fire(target);
assert.equal(spent,2);
assert(damage>0);
assert.equal(actor.backpack[0].qty,1);
actor.equipment.ranged='wand_1';
fire(target);
assert.equal(spent,2);
assert(R.charge(actor,false));
fire(target);
assert.equal(spent,3);
assert.equal(R.profile(actor).remaining,0);
assert.equal(actor.backpack[0].qty,1);
console.log('PASS targeted and direct shots, misses, blocked shots, range, chosen ammo and last charge.');

// Exercise both real item ability paths with controlled attack and damage rolls.
require('../js/combat_vfx.js');
const golden=O.items.vom_golden_bolt, volley=golden.activeAbility;
const aim=O.CombatVFX.getTargeting('item',volley,{item:golden});
assert.equal(aim.rangeFt,golden.rangeFt);
assert.equal(O.CombatVFX.buildProfile(volley,'item',aim,{item:golden}).count,2);
assert(!/endless|self-loading/i.test(golden.desc));
assert.match(golden.desc,/one bolt/);
actor.equipment.ranged=golden.id;
actor.backpack=['ammo_crossbow_1'];
actor.mp=5;
fire(target);
assert.equal(actor.backpack.length,0);
const attacks=[], impacts=[];
const scope={...ctx,ITEMS_DB:O.items,checkSummon:()=>true,canSummon:()=>true,
  isBonusAbility:()=>false,checkVttSlotReady:()=>true,consumeVttSlot(){},
  beginAbilityTargeting:(kind,ab,opts,execute)=>execute({target,tgt:aim}),
  roll2d6:()=>({total:attacks.shift()}),getEffectiveEnemyAc:()=>8,
  rollDiceSpec:dice=>{assert.equal(dice,'1d8');return {total:4};},
  applyElementalMod:(dmg,type)=>{assert.equal(type,'radiant');return {dmg};},
  applyCombatDamage:dmg=>impacts.push(dmg)};
const extract=name=>{
  const start=engine.indexOf('    function '+name+'(');
  assert(start>=0,name);
  return engine.slice(start,engine.indexOf('\n    }',start)+6);
};
vm.runInNewContext(['volleyHit','combatSubclassAbility','useEquippedItemAbility','executeCompanionAbility'].map(extract).join('\n'),scope);
attacks.push(9,9,2,2);
for(let i=0;i<3;i++)scope.useEquippedItemAbility(golden.id,volley);
assert.deepEqual(impacts,[18,0]);
assert.equal(actor.dailyItemCharges[golden.id],2);
assert.equal(actor.backpack.length,0);
attacks.push(9,2);
scope.executeCompanionAbility(npc,{},volley,{kind:'item',itemId:golden.id,item:golden,cd:{atk:1,s:{agility:5}},cSubP:{},target});
assert.deepEqual(impacts,[18,0,9]);
assert.equal(attacks.length,0);
console.log('PASS Golden Bolt ammo, two daily volleys, hero and companion damage, no extra hits.');
