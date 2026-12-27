/* Run with node scripts/check_pet_talents.cjs */
const assert = require("node:assert/strict");
global.window={};
for(const path of ["js/registry","data/subclasses/core_subclasses","data/subclasses/books_subclasses",
  "data/maps/summon_bestiary","js/pet_bonds","js/persistent_magic","js/vtt_combat"]) require("../"+path+".js");
const O=window.OAKHAVEN, B=O.PetBonds, v=O.VTT;
const combat={log:[],hp:100};
const enemy=(x,y)=>({x,y,hp:25,maxHp:60,name:"Target",id:x*10+y});
const hero={hp:20,mp:2,party:[]};
const pet=(subclass,level=15)=>({ownerId:"hero",name:"Test",isAlly:true,training:{level,dodge:0,crit:0,power:.6,strike:5},
  bond:{subclass,key:"wolf"},x:2,y:3,hp:10,maxHp:40,moveLeft:25,speed:40,atk:9,rangeFt:5});
function setup(a,foe,other=false) {
  const s=v.state={hero:{x:2,y:4},turn:"hero",companions:[],allies:[a],enemies:[foe],
    grid:Array.from({length:8},()=>Array(12).fill("open")),selectedEnemyIdx:0};
  if(other)s.allies.push({...a,x:3,y:4,bond:{...a.bond,key:"other"}});
  Object.assign(hero,{hp:20,mp:2});
  v.magicState=hero;
  v.active=true;
  v.callbacks={getHeroDerived:()=>({maxHp:100,maxMp:20}),getActiveCombat:()=>combat};
  v.spawnFloat=v.spawnRingFx=v.recomputeHeroReachable=()=>{};
  combat.hp=100;
  return s;
}
const wolf=pet("stalker",10), foe=enemy(6,3), board=setup(wolf,foe,true);
for(const row of board.grid)row[4]="wall";
assert.equal(B.trigger(wolf,"charge",foe,combat),false);
assert.equal(wolf.moveLeft,25);
board.grid[3][4]="open";
assert.equal(B.trigger(wolf,"charge",foe,combat),true);
assert.equal(v.getUnitDistFt(wolf,foe),5);
assert.equal(foe.stunned,1);
assert.equal(wolf.moveLeft,10);
assert.equal(B.trigger(board.allies[1],"charge",foe,combat),false);
assert.match(B.labels(wolf)[1],/spent/);
const npc=pet("stalker",10), npcTarget=enemy(6,3);
npc.ownerId="scout";
const npcBoard=setup(npc,npcTarget);
npcBoard.turn="companion";
const scout={id:"scout",hp:20,x:1,y:3};
npcBoard.companions.push(scout);
hero.party=[scout];
assert.equal(v.moveOwnedSummonAI(npc,scout),npcTarget);
assert.equal(npcTarget.stunned,1);
for(const source of ["direct","opportunity","area"]){
  for(const level of [14,15]){
    const bone=pet("arcanist_necromancer",level), attacker=enemy(3,3), s=setup(bone,attacker);
    s.enemies.push(enemy(4,3),enemy(5,3));
    B.receive(bone,20,source,attacker,combat,()=>1);
    assert.equal(bone.hp,0);
    B.receive(bone,20,source,attacker,combat,()=>1);
    assert.deepEqual(s.enemies.map(e=>e.hp),level===15?[20,20,25]:[25,25,25]);
    assert.equal(hero.hp,20);
    if(level===15)assert.equal(combat.hp,65);
  }
}
const spell={hp:5,maxHp:10,ownerId:"hero"}, foe2=enemy(3,3);
setup(spell,foe2);
B.receive(spell,10,"direct",foe2,combat);
assert.equal(foe2.hp,25);
const skills=new Set();
for(const sc of O.subclasses) {
  const ab=sc.abilities.find(a=>B.describe(a));
  if(!ab)continue;
  const names=B.labels(pet(sc.id));
  assert.equal(names.length,3);
  for(const [level,n] of [[4,0],[5,1],[9,1],[10,2],[14,2],[15,3]])assert.deepEqual(B.labels(pet(sc.id,level)),names.slice(0,n));
  combat.log=[];
  for(const event of ["attack","hit","kill","defend","hurt","death","charge"]){
    for(const far of [false,true])for(const pack of [false,true])for(const source of ["direct","area","opportunity"]){
      const a=pet(sc.id), e=enemy(far?6:3,3), s=setup(a,e,pack);
      if(far)s.hero.x=10;
      if(pack){e.hp=10;s.enemies.push(enemy(1,3));}
      if(!pack){e.hp=e.maxHp;a.moveLeft=a.speed;}
      if(event==="death")a.hp=0;
      B.trigger(a,event,e,combat,{accuracy:0,crit:0,bonus:0,amount:20,random:()=>0,area:source==="area",source,injured:true,wasWounded:true});
    }
  }
  for(const name of names){
    assert.ok(B.describe(ab).includes(name),name);
    assert.ok(combat.log.includes("Test uses "+name+"."),sc.id+" / "+name);
    skills.add(name);
  }
}
assert.equal(skills.size,57);
console.log("PASS 57 distinct subclass talents, milestones, blocked paths, NPC charge, cooldowns, spell exclusion and death bursts.");
