// Run from the repository root.
const assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm");
const items={}, O={registerItems:db=>Object.assign(items,db),registerShops(){}};
const env=vm.createContext({window:{OAKHAVEN:O},Math:Object.create(Math),Image:class {}});
for(const file of ["data/items/core_items","data/maps/road_stories","data/maps/outskirts_encounters","js/living_encounters"]){
  vm.runInContext(fs.readFileSync(file+".js","utf8"),env);
}
const S=O.RoadStories,R=O.OutskirtsEncounters,L=O.LivingEncounters;
assert.equal(S.list.length,50);
for(const key of ["title","call","img","id","scene"])assert.equal(new Set(S.list.map(s=>s[key])).size,50,key);
const road={isOutskirts:true,triggerZones:[{walkTo:{x:0,y:5}},{walkTo:{x:17,y:5}}]};
const ctx={def:road,hero:{x:8,y:5},now:0,isWalkableFn:()=>true,
  findPathFn:(x,y,tx)=>Array.from({length:Math.abs(tx-x)},()=>({dx:Math.sign(tx-x),dy:0}))};
const canvas=new Proxy({measureText:t=>({width:t.length*5})},{get:(obj,k)=>obj[k]||(()=>({addColorStop(){}}))});
let hero={}, choices=0, enemies=0;
env.Math.random=()=>0;
for(let i=0;i<51;i++){
  const e=R.rollDynamicRoadEvent("test",road,ctx.hero,ctx.isWalkableFn,[],{metTravelers:hero.metRoadTravelers});
  assert.equal(e.entry.roadRole,"story");
  assert.equal(e.id,S.list[i%50].id);
  L.initEncounter(e,ctx);
  assert.equal(e.phase,"walking");
  assert(fs.existsSync(e.merchantActor.img),e.merchantActor.img);
  if(e.propType!=="foot")assert(fs.existsSync(L.PROP_SPRITES[e.propType]),e.propType);
  const start=e.x;
  for(let n=1;n<=20;n++)L.update(e,{hero:ctx.hero,hooks:{}},n*50,.05);
  assert.notEqual(start,e.x);
  L.render(canvas,e,720,480,40,40,1000,.5,[],ctx);
  let launches=0;
  const map={hero:{x:Math.round(e.x),y:5},hooks:{onRandomMapEncounter:()=>launches++}};
  L.handleClick(e,map,1000);
  L.handleClick(e,map,1000);
  assert.equal(launches,1);
  S.remember(hero,e.id);
  hero=JSON.parse(JSON.stringify(hero));
  if(i===50)break;
  const adv=R.buildEncounterAdventure(e,21,"Road");
  assert.deepEqual(R.restoreRoadStory(e.id,21,"Road"),adv);
  assert.equal(adv.roadPortrait,e.merchantActor.img);
  assert(adv.pages[1].choices.some(ch=>ch.stayInOutskirts));
  choices+=adv.pages[1].choices.length-1;
  const visited=new Set();
  function visit(n){
    const p=adv.pages[n];
    assert(p?.text && p.choices.length,e.id+" page "+n);
    if(visited.has(n))return;
    visited.add(n);
    const eff=p.onEnter||{};
    for(const id of [...(eff.items||[]),eff.item].filter(Boolean))assert(items[id],id);
    if(p.enemy){
      enemies++;
      for(const art of p.enemy.roadTokens)assert(fs.existsSync(art),art);
      visit(p.enemy.flee);
    }
    for(const ch of p.choices){
      if(ch.stayInOutskirts)continue;
      if(ch.check)assert(ch.check.stat,ch.check.skill);
      const roll=ch.check||ch.luck;
      if(roll){visit(roll.pass);visit(roll.fail);}
      else visit(ch.to);
    }
  }
  visit(1);
  assert.equal(visited.size,adv.totalPages);
}
assert.equal(hero.metRoadTravelers.length,1);
console.log("PASS 50 passing travelers,",choices,"choices,",enemies,"possible battles, portraits, paths and save rotation.");
