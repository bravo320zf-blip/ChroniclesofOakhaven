/* node scripts/check_pet_orders.cjs */
const assert=require("node:assert/strict");
global.window={};global.Image=class {};
for(const f of ["js/registry","data/subclasses/core_subclasses","data/subclasses/books_subclasses","data/maps/summon_bestiary",
  "js/pet_bonds","js/persistent_magic","js/pet_orders","js/vtt_combat"])require("../"+f+".js");
const O=window.OAKHAVEN,P=O.PetOrders,B=O.PetBonds,M=O.PersistentMagic,v=O.VTT;
const spell={name:"Spell wolf",mp:3,summonKey:"wolf"};
const stats={maxHp:112,maxMp:30,ac:18,atk:20,s:{might:11,spirit:20,arcana:20,agility:10,luck:5}};
let state,combat;
function setup(sc){
  state={level:16,name:"Player",hp:83,mp:20,party:[],classId:O.subclasses.find(s=>s.id===sc).classId,subclassId:sc,
    spells:[spell.name],preparedSpells:[],worldTime:{day:1,minutes:120}};
  combat=null;
}
const game={get state(){return state;},get combat(){return combat;},spells:[spell],
  abilities:a=>O.subclasses.find(s=>s.id===a.subclassId).abilities.filter(ab=>ab.level<=a.level),
  stats:()=>stats,passives:()=>({summonHpBonus:10,summonDmgBonus:2}),
  spellCost:()=>({resource:"hp",amount:5}),log:()=>{},update:()=>{}};
P.init(game);
setup("stalker");
const wolf=P.sources("hero")[0];
assert.ok(P.summon("hero",spell));
state.preparedSpells.push(spell.name);
state.hp=5;
assert.ok(P.summon("hero",spell));
state.hp=83;
assert.equal(P.summon("hero",spell),"");
assert.equal(state.hp,78);
assert.ok(!state.persistentSummons[0].bond);
assert.ok(P.command(P.preview("hero")[0],"Focus"));
assert.equal(P.summon("hero",wolf),"");
assert.ok(P.summon("hero",wolf));
const p=P.preview("hero")[1];
assert.ok(p.training);
assert.equal(P.command(p,"Brace"),"");
assert.equal(P.command(p,"Focus"),"");
assert.equal(state.petStance.name,"Focus");
assert.equal(P.summon("hero",P.sources("hero")[1]),"");
assert.equal(state.mp,16);
assert.equal(state.persistentSummons.length,4);
assert.ok(P.summon("hero",spell));
assert.equal(state.hp,78);
state=JSON.parse(JSON.stringify(state));
function deploy(){
  combat={usedAbilities:[],log:[]};
  v.state={allies:[],enemies:[],turn:"hero",hero:{x:1,y:1,hp:83},companions:state.party.map(a=>({...a,x:8,y:5,usedSubclassAbilities:[]})),
    grid:Array.from({length:8},()=>Array(12).fill("open"))};
  O.Party={getCompanionDerived:game.stats};
  v.active=true;v.magicState=state;v.callbacks={getHeroDerived:game.stats};
  v.spawnRingFx=v.spawnFloat=v.recomputeHeroReachable=()=>{};
  for(const r of M.list(state))v.spawnAlly(r.key,{ownerId:r.ownerId},r);
  v.refreshPetBonds();P.deploy(v,combat);
}
deploy();
assert.equal(v.state.allies.length,4);
const u=v.state.allies[1];
assert.equal(u.stanceOrder,"Focus");
assert.equal(B.attack(u,5,{hp:20,maxHp:20},combat).total,u.atk+7);
assert.equal(B.attack(u,5,{hp:20,maxHp:20},combat).total,u.atk+5);
assert.equal(combat.usedAbilities.length,2);
assert.ok(P.command(u,"Brace"));
assert.ok(P.summon("hero",wolf));
deploy();
assert.equal(combat.usedAbilities.length,0);
assert.equal(P.command(v.state.allies[1],"Brace"),"");
assert.equal(B.receive(v.state.allies[1],12,"direct",null,combat,()=>1),9);
setup("arcanist_necromancer");
state.mp=2;
const skeleton=P.sources("hero")[0];
assert.ok(P.summon("hero",skeleton));
assert.equal(state.mp,2);
state.mp=12;
P.summon("hero",skeleton);
state.persistentSummons[0].hp=8;
const bone=P.preview("hero")[0];
assert.equal(P.command(bone,"Grave Siphon"),"");
assert.ok(P.preview("hero")[0].hp>bone.hp);
assert.ok(P.command(bone,"Grave Siphon"));
deploy();
assert.ok(P.command(v.state.allies[0],"Grave Siphon"));
assert.ok(!B.trigger(v.state.allies[0],"hit",{hp:1,maxHp:10},combat));
setup("stalker");
state.party=["ready","disabled","poor","away","down"].map(id=>({id,name:id,level:15,hp:50,mp:id==="poor"?5:21,
  classId:"druid",subclassId:"druid_circle_of_bees",autoPets:id!=="disabled",townRun:id==="away",downed:id==="down"}));
P.autoPrepare();P.autoPrepare();
assert.equal(state.persistentSummons.length,1);
assert.equal(state.party[0].mp,17);
assert.equal(state.party[0].hp,53);
assert.equal(state.party[1].mp,21);
deploy();
assert.equal(v.state.companions[0].usedSubclassAbilities.length,1);
assert.equal(v.state.allies[0].stanceOrder,"Focus");
assert.ok(v.state.petUses.has("ready:Nectar Delivery"));
assert.ok(P.command(v.state.allies[0],"Brace"));
state.worldTime.day=6;
M.prune(state);
assert.equal(state.persistentSummons.length,0);
for(const [id,skill] of [
  ["ranger_beast_trainer","Second Whistle"],["arcanist_necromancer","Grave Siphon"],
  ["druid_circle_of_bees","Nectar Delivery"],["druid_circle_of_bees","Nurse Bees"],
  ["warlock_animal_lords","Rallying Howl"],["arcanist_familiar_master","Spell Relay"]
]){
  setup(id);
  const options=P.sources("hero");
  assert.equal(P.summon("hero",options[0]),"");
  const rally=skill==="Rallying Howl";
  if(rally)assert.equal(P.summon("hero",options[1]),"");
  const victim=state.persistentSummons[rally?1:0];
  victim.hp=2;
  const caster=P.preview("hero")[0];
  const prior=state.mp;
  assert.equal(P.command(caster,skill),"",skill);
  if(skill==="Spell Relay")assert.equal(state.mp,prior+2);
  else if(skill==="Nectar Delivery")assert.equal(state.hp,86);
  else assert.ok(victim.hp>2,skill);
  assert.ok(P.command(caster,skill),skill);
  state=JSON.parse(JSON.stringify(state));
  deploy();
  assert.ok(v.state.petUses.has("hero:"+skill));
  if(rally||skill==="Second Whistle")assert.equal(v.state.allies[rally?1:0].nextMoveBonus,10);
  assert.ok(P.command(v.state.allies[0],skill));
  deploy();
  if(!rally)v.state.allies[0].hp=1;
  assert.equal(P.command(v.state.allies[0],skill),"",skill);
}
setup("stalker");
state.party=[{id:"caster",name:"Scout",level:15,hp:60,mp:20,classId:"ranger",subclassId:"ranger_beast_trainer"}];
P.autoPrepare();deploy();
const companionPet=v.state.allies[0];
companionPet.hp=1;
v.state.turn="companion";v.state.turnOrder=[{id:"caster",kind:"companion"}];v.state.turnIdx=0;
P.npcTurn(companionPet);
assert.ok(companionPet.hp>1);
assert.ok(v.state.petUses.has("caster:Second Whistle"));
console.log("PASS six support commands before and during combat and NPC turn orders.");
console.log("PASS pre-casts, spell preparation and HP costs, capacity, persistence, shared support charges, NPC preparation and deployment.");

// Dismissal is an owner-only command. It must leave other ally indices intact.
setup("stalker");
state.party=[{id:"caster",name:"Scout",level:15,hp:60,mp:20,classId:"ranger",subclassId:"ranger_beast_trainer"}];
P.autoPrepare();
assert.equal(P.summon("hero",P.sources("hero")[0]),"");
let dismissed=0;
game.dismissed=()=>{dismissed++;};
const npcUid=P.preview("caster")[0].uid, myUid=P.preview("hero")[0].uid;
assert.equal(P.dismiss(npcUid),false);
deploy();
const mine=v.getPlayerSummons()[0];
v.selectUnit(v.state.allies.indexOf(mine));
assert.equal(v.getActiveUnit(),mine);
assert.equal(P.dismiss(npcUid),false);
v.state.targetMode={type:"ally"};
assert.equal(P.dismiss(myUid),false);
assert.equal(P.selectHero(),false);
v.state.targetMode=null;
v.state.turn="enemy";
assert.equal(P.dismiss(myUid),false);
v.state.turn="hero";
assert.equal(P.selectHero(),true);
assert.equal(v.getActiveUnit(),v.state.hero);
v.selectUnit(v.state.allies.indexOf(mine));
assert.equal(P.dismiss(myUid),true);
assert.equal(v.getActiveUnit(),v.state.hero);
assert.equal(v.getLivingAllies().length,1);
assert.equal(v.getLivingAllies()[0].persistentUid,npcUid);
assert.equal(P.dismiss(myUid),false);
assert.equal(dismissed,1);
deploy();
assert.equal(v.getPlayerSummons().length,0);
assert.equal(P.preview("caster")[0].uid,npcUid);
combat=null;
assert.equal(P.summon("hero",P.sources("hero")[0]),"");
const prep=P.preview("hero")[0];
assert.equal(P.command(prep,"Brace"),"");
assert.equal(P.dismiss(prep.uid),true);
assert.equal(state.petStance,undefined);
assert.equal(P.preview("hero").length,0);
console.log("PASS owner-only dismissal, targeting, hero selection, persistence and prepared orders.");
