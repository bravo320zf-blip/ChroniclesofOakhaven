/* Run with node scripts/check_pet_bonds.cjs */
const assert = require("node:assert/strict");
global.window = {};
global.Image = class {};
for (const file of ["js/registry", "data/subclasses/core_subclasses", "data/subclasses/books_subclasses",
  "data/maps/summon_bestiary", "js/pet_bonds", "js/persistent_magic", "js/vtt_combat"]) require("../" + file + ".js");
const O = window.OAKHAVEN, B = O.PetBonds, M = O.PersistentMagic, v = O.VTT;
const hero = { classId:"ranger", subclassId:"stalker", hp:116, level:20, party:[] };
const npc = { id:"npc", name:"Mage", classId:"arcanist", subclassId:"arcanist_necromancer", hp:104, level:20 };
hero.party.push(npc);
const d = { s:{might:13, agility:18, arcana:8, spirit:15, luck:9}, maxHp:116, atk:21, ac:23 };
const nd = { s:{might:7, agility:8, arcana:20, spirit:10, luck:6}, maxHp:104, atk:11, ac:17 };
const ability = (actor,key) => O.subclasses.find(s=>s.id===actor.subclassId).abilities.find(a=>a.summonKey===key);
const wolf = ability(hero,"wolf"), bone = ability(npc,"skeleton");
const config = (owner,ab) => {
  const base = O.summonBestiary[ab.summonKey];
  const opts = {...base, hp:base.hp+10, dmgBonus:base.dmgBonus+2, ownerId:owner.id||"hero"};
  return {...opts, bond:B.create(owner,ab,"subclass",opts)};
};
assert.equal(O.subclasses.filter(s=>s.abilities.some(a=>B.describe(a))).length,19);
for (const sc of O.subclasses) {
  for (const ab of sc.abilities.filter(a=>a.summonKey)) {
    const actor={classId:sc.classId,subclassId:sc.id,level:ab.level};
    const base=O.summonBestiary[ab.summonKey];
    const bond=B.create(actor,ab,"subclass",base);
    if(!B.describe(ab)) { assert.equal(bond,null); continue; }
    assert.ok(bond);
    if(ab.level>1) assert.equal(B.create({...actor,level:ab.level-1},ab,"subclass",base),null);
    const unit={...base,maxHp:base.hp,ownerId:"hero",bond};
    B.refresh([unit],"hero",actor,d);
    assert.ok(unit.hp>0 && unit.hp<=unit.maxHp && unit.maxHp<d.maxHp);
    assert.ok(Number.isFinite(B.damage(unit,4,{bonus:0,crit:false})));
  }
}
assert.equal(B.create(hero,{...wolf},"subclass",{}),null);
assert.equal(B.create(hero,wolf,"item",{}),null);
assert.equal(B.create(hero,wolf,"spell",{}),null);
assert.equal(B.create({...hero,classId:"barbarian"},wolf,"subclass",{}),null);
assert.equal(B.create(hero,bone,"subclass",{}),null);
assert.equal(B.describe({summonKey:"wolf"}),"");
assert.match(M.summonInfo(wolf,hero,"hero",d.s).scaling,/Bounding Ambush/);
O.Party = {getCompanionDerived:actor=>{assert.equal(actor.id,"npc");return nd;}};
function setup(state) {
  v.magicState=state;
  v.callbacks={getHeroDerived:()=>d};
  v.spawnRingFx=v.spawnFloat=v.recomputeHeroReachable=()=>{};
  v.state={allies:[],enemies:[],hero:{x:2,y:2,hp:100},companions:[{...npc,x:7,y:4}],
    grid:Array.from({length:8},()=>Array(12).fill("open"))};
}
setup(hero);
const pet = v.spawnAlly("wolf",config(hero,wolf));
assert.ok(pet.hp > 34 && pet.maxHp < d.maxHp);
assert.equal(pet.training.count,1);
const spell = v.spawnAlly("wolf");
assert.ok(!spell.training && !spell.bond);
assert.equal(spell.maxHp,24);
const army = Array.from({length:4},()=>v.spawnAlly("skeleton",config(npc,bone)));
assert.equal(army[0].training.count,4);
assert.ok(army.every(a=>a.training.level===20 && a.training.count===4 && a.maxHp<pet.maxHp/2));
assert.ok(army.reduce((sum,a)=>sum+a.maxHp,0)<nd.maxHp);
assert.equal(pet.training.count,1);
const hp = pet.hp;
pet.hp-=9;
v.syncPersistentAllies();
const saved=JSON.parse(JSON.stringify(hero));
setup(saved);
for (const r of M.list(saved)) v.spawnAlly(r.key,{ownerId:r.ownerId},r);
v.refreshPetBonds();
const restored=v.state.allies[0];
assert.equal(restored.hp,hp-9);
assert.equal(restored.maxHp,hp);
assert.ok(!v.state.allies[1].training);
const hound=v.spawnAlly("shadow_mastiff",config(hero,ability(hero,"shadow_mastiff")));
assert.equal(restored.training.count,2);
assert.ok(restored.maxHp+hound.maxHp<d.maxHp);
assert.ok(restored.hp<restored.maxHp);
hound.hp=0;
v.refreshPetBonds();
assert.equal(restored.maxHp,hp);
assert.ok(restored.hp<=hp-9);
function solo(level,stats={}) {
  const a={...config(hero,wolf),maxHp:34};
  B.refresh([a],"hero",{...hero,level},{...d,s:{...d.s,...stats}});
  return a;
}
for (const [stat,get] of Object.entries({might:a=>a.hp,agility:a=>a.training.dodge,spirit:a=>a.atk,arcana:a=>a.training.power,luck:a=>a.training.crit}))
  assert.ok(get(solo(10,{[stat]:16}))>get(solo(10,{[stat]:5})),stat);
for (const level of [1,4,5,9,10,14,15,20,40,99]) {
  const a=solo(level);
  assert.equal(B.labels(a).length,Math.min(3,Math.floor(level/5)));
  assert.equal(B.attack(a,7,{hp:5,maxHp:10},null,()=>1).total,7+a.atk+(level>=5?2:0));
  assert.equal(B.receive(a,10,"direct",null,{log:[]},()=>0),0);
  assert.ok(a.maxHp<d.maxHp && a.atk<d.atk && a.ac<d.ac);
  for(let roll=1;roll<=6;roll++) assert.ok(B.damage(a,roll,{bonus:19,crit:false}) < roll+Math.floor(d.atk/3));
}
// Exercise the actual player and NPC attack resolver with deterministic rolls.
const src = require("node:fs").readFileSync(require.resolve("../js/engine.js"), "utf8");
const combat={hp:200,log:[]}, target={hp:100,maxHp:200,name:"Ogre",x:5,y:5};
const hits=[];
const noop=()=>{};
Object.assign(v,{active:true,getSelectedEnemy:()=>target,getUnitDistFt:()=>5,playAbilityVfx:()=>({impactMs:0}),
  spawnFloatDelayed:noop,updateHud:noop});
const ctx={window,activeCombat:combat,roll:()=>6,roll2d6:()=>({total:12}),getEffectiveEnemyAc:()=>10,
  sfx:noop,renderSheet:noop,renderCombatPanel:noop,applyCombatDamage:n=>hits.push(n),toast:noop,
  rollDiceSpec:()=>({total:6})};
const strike = new Function(...Object.keys(ctx),
  src.slice(src.indexOf("    function combatAllyStrike("),src.indexOf("    function petIncomingDamage("))+
  "return combatAllyStrike;")(...Object.values(ctx));
v.state.turn="hero";
strike(restored);
strike(restored);
strike(v.state.allies[1]);
assert.deepEqual(hits,[B.damage(restored,6,{bonus:0,crit:true}),14]);
v.state.turn="companion";
v.state.turnOrder=[{kind:"companion",id:npc.id}];
v.state.turnIdx=0;
strike(v.state.allies[2],npc,target);
assert.equal(hits.length,3);
assert.ok(hits[2]<hits[0]);
assert.equal(combat.log.filter(s=>s.includes("Blood Trail")).length,1);
console.log("PASS subclass-only bonds, stat scaling, thresholds, VTT hero and NPC attacks, save/restore and wounds.");
console.log("Level 20 wolf",hp,"HP, attack",pet.atk,"vs four skeletons",army[0].hp,"HP each, attack",army[0].atk);
