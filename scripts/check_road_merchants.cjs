/* Regression: run node scripts/check_road_merchants.cjs */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/living_encounters.js"), "utf8"), sandbox);
const le = sandbox.window.OAKHAVEN.LivingEncounters;
for(const src of ['../js/settlement_markets.js','../data/maps/outskirts_encounters.js']){
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,src),'utf8'),sandbox);
}
const {SettlementMarkets:markets,OutskirtsEncounters:encounters}=sandbox.window.OAKHAVEN;
const sheets={
  vexx:'vexx',traveling_road_merchant:'corwin',merchant_bandit_ambush:'halric',
  mysterious_peddler:'lantern_draped_peddler',barnaby_quill:'barnaby_quill',
  stranded_lantern_peddler:'stranded_lantern_peddler',fog_bound_relic_peddler:'fog_bound_relic_peddler'
};
for(const [id,sheet] of Object.entries(sheets)){
  const seen=new Set();
  for(const scene of ['walk','trade','alarm',1,2,3,4]){
    for(let day=1;day<=9;day++){
      const file=markets.specialPortrait(id,scene,day);
      if(!file)continue;
      assert.match(file,new RegExp('^images/tokens/merchants/'+sheet+'_[1-9]\\.png$'));
      assert(fs.existsSync(path.join(__dirname,'..',file)),file);
      seen.add(file);
    }
  }
  assert.equal(seen.size,9,id);
}
assert.equal(markets.specialPortrait('escaped_prison_wagon','trade'), '');
const def = { triggerZones: [{dir:"west",walkTo:{x:0,y:5}},{dir:"east",walkTo:{x:17,y:5}},{dir:"north",walkTo:{x:8,y:0}}] };
const walkable=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&x<18&&y>=0&&y<12;
function findPath(x,y,tx,ty) {
  const q=[[x,y,[]]], seen=new Set([x+","+y]);
  while(q.length){
    const [a,b,p]=q.shift();
    if(a===tx&&b===ty)return p;
    for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]]){
      const nx=a+dx,ny=b+dy,k=nx+","+ny;
      if(walkable(nx,ny)&&!seen.has(k)){seen.add(k);q.push([nx,ny,[...p,{dx,dy}]]);}
    }
  }
  return [];
}
const marla={x:8,y:5,entry:encounters.LIST.find(e=>e.id==='mysterious_peddler'),kind:'discovery'};
le.initEncounter(marla,{def,now:0,isWalkableFn:walkable,findPathFn:findPath});
assert.match(marla.friendlyNpc.img,/lantern_draped_peddler_1\.png$/);
for (const id of ["traveling_road_merchant","merchant_bandit_ambush","escaped_prison_wagon"]) {
  const entry=encounters.LIST.find(e=>e.id===id), mode=entry.livingMode;
  const e={x:8,y:5,entry,kind:entry.kind};
  le.initEncounter(e,{def,now:0,isWalkableFn:walkable,findPathFn:findPath});
  assert.equal(e.merchantActor.img,entry.merchantImg);
  assert.equal(e.phase,"walking");
  let prev={x:e.x,y:e.y};
  for(const p of e.roadPath){assert.ok(walkable(p.x,p.y));assert.equal(Math.abs(p.x-prev.x)+Math.abs(p.y-prev.y),1);prev=p;}
  const origin={x:e.x,y:e.y};
  const world={hero:{x:17,y:11},hooks:{},partyFollowers:[]};
  for(let i=1;i<100;i++){le.update(e,world,i*50,.05);assert.ok(Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.merchantActor.cartX)&&Number.isFinite(e.merchantActor.cartY));if(e.phase!=="walking")break;}
  assert.ok(Math.hypot(e.x-origin.x,e.y-origin.y)>0.5);
  if(mode==="road_merchant"){
    assert.ok(le.hitTest(e,(e.x+.5)*40,(e.y+.5)*40,40,40));
    world.hero={x:Math.round(e.x),y:Math.round(e.y)};
    let opened=0;world.hooks.openRoadMerchantShop=()=>opened++;
    assert.equal(le.handleClick(e,world,5000),true);assert.equal(opened,1);
    world.hero={x:-5,y:-5};
    for(let i=100;i<1000&&e.phase==="walking";i++)le.update(e,world,i*50,.05);
    assert.equal(e.phase,"done");
  } else {
    for(let i=100;i<1000&&e.phase==="walking";i++)le.update(e,world,i*50,.05);
    assert.equal(e.phase,"ambush_live");
    assert.equal(e.merchantActor.img,id==='escaped_prison_wagon'?entry.merchantImg:'images/tokens/merchants/halric_5.png');
    assert.ok(e.actors.length>0);
    assert.equal(e.rescueDeadlineTs-e.ambushStartTs,10000);
  }
  const blocked={x:8,y:5,entry:{livingMode:mode},kind:"discovery"};
  le.initEncounter(blocked,{def,now:0,isWalkableFn:walkable,findPathFn:()=>[]});
  assert.equal(blocked.phase,"done");assert.equal(blocked.merchantActor,undefined);
}
console.log("Road merchant regression checks passed.");

const read=file=>fs.readFileSync(path.join(__dirname,"..",file),"utf8");
const O=sandbox.window.OAKHAVEN;
const road={...def,isOutskirts:true,zoneId:"thornwood"};
const hero={x:8,y:5};
const rolls=new Map();
// A working cart should be hitched from the first frame, follow corners, and
// keep its heading when the trader waits or the bandits arrive.
{
  const asset="images/events/traveling_merchant_cart.png";
  assert(fs.existsSync(path.join(__dirname,"..",asset)));
  sandbox.Image=class { set src(value){this.path=value;if(value===asset)this.onload();} };
  const world={hero:{x:17,y:11},hooks:{},partyFollowers:[]};
  function checkHitch(e,length){
    const trail=length/2+.25;
    const m=e.merchantActor;
    const dx=m.rx-m.cartX,dy=m.ry-m.cartY;
    assert(Math.abs(Math.hypot(dx,dy)-trail)<1e-6);
    let angle, drawn=false;
    const pen=new Proxy({
      rotate(a){angle=a;},
      measureText:t=>({width:t.length*5}),
      drawImage(img,x,y,w,h){
        if(img.path!==asset)return;
        drawn=true;
        assert.equal(w,length*40); assert.equal(w,2*h);
        assert(Math.abs(Math.cos(angle)-dx/trail)<1e-6);
        assert(Math.abs(Math.sin(angle)-dy/trail)<1e-6);
      }
    },{get:(obj,k)=>obj[k]||(()=>({addColorStop(){}}))});
    le.render(pen,e,720,480,40,40,200,.5,[],world);
    assert(drawn);
    assert(le.hitTest(e,(m.cartX+.5)*40,(m.cartY+.5)*40,40,40));
  }
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const start={x:8,y:5},end={x:8+dx*4-dy*4,y:5+dy*4+dx*4};
    const route=[...Array(4).fill({dx,dy}),...Array(4).fill({dx:-dy,dy:dx})];
    const lengths={traveling_road_merchant:2.28,merchant_bandit_ambush:2.28,traveling_circus:2.56,
      prison_escort:2.46,escaped_prison_wagon:2.46,passing_hearth:1.96,passing_toll:1.96,passing_keys:2.08,passing_wake:2.38};
    for(const [id,length] of Object.entries(lengths)){
      const trail=length/2+.25;
      const entry=encounters.LIST.find(t=>t.id===id) || {id,kind:"discovery",livingMode:"road_merchant",
        propType:id==="prison_escort"?"prison_wagon":id==="passing_wake"?"noble_carriage":"cart"};
      const e={...start,entry,kind:entry.kind};
      le.initEncounter(e,{def:{triggerZones:[{walkTo:start},{walkTo:end}]},now:0,
        isWalkableFn:walkable,findPathFn:(x,y)=>x===8&&y===5?route:[]});
      assert.equal(e.phase,"walking");
      assert.equal(e.merchantActor.cartX,8-dx*trail);
      assert.equal(e.merchantActor.cartY,5-dy*trail);
      checkHitch(e,length);
      for(let i=1;i<=95 && e.phase==="walking";i++)le.update(e,world,i*50,.05);
      assert(e.merchantActor.cartTravel>0);
      checkHitch(e,length);
      if(entry.livingMode==="road_merchant")e.merchantStopped=true;
      else assert.equal(e.phase,"ambush_live");
      const before=[e.merchantActor.cartX,e.merchantActor.cartY];
      le.update(e,world,4900,.05);
      assert.deepEqual([e.merchantActor.cartX,e.merchantActor.cartY],before);
      checkHitch(e,length);
    }
  }
}
sandbox.Image=class {};
const canvas=new Proxy({measureText:t=>({width:t.length*5})},{get:(obj,k)=>obj[k]||(()=>({addColorStop(){}}))});
sandbox.Math=Object.create(Math);
for(let i=0;i<80;i++){
  sandbox.Math.random=()=>(i+.5)/80;
  const e=encounters.rollDynamicRoadEvent("lane",road,hero,walkable,[],{isNight:true});
  const list=rolls.get(e.id)||[];
  list.push(e);rolls.set(e.id,list);
  const other=encounters.rollDynamicRoadEvent("ruins",{...road,zoneId:"ruins"},hero,walkable,[]);
  assert.notEqual(other.id,"woodland_bear");
}
assert.equal(rolls.size,7);
assert.equal(rolls.get("traveling_road_merchant").length,2*rolls.get("merchant_bandit_ambush").length);
sandbox.Math.random=()=>0;
for(const id of ["prison_escort","traveling_circus","woodland_bear","bandit_patrol"]){
  const e=rolls.get(id)[0];
  le.initEncounter(e,{def:road,hero,now:0,isWalkableFn:walkable,findPathFn:findPath});
  assert.equal(e.phase,"walking",id);
  le.render(canvas,e,720,480,40,40,100,.5,[],{hero});
  let rides=0,attacks=0;
  const world={hero:{...hero},findPath,isWalkable:walkable,hooks:{
    openRoadMerchantShop:()=>assert.fail("Non-merchant opened a shop"),
    offerCircusRide:()=>rides++,onRandomMapEncounter:()=>attacks++
  }};
  if(e.merchantActor){
    assert(fs.existsSync(path.join(__dirname,"..",e.merchantActor.img)));
    world.hero={x:e.x,y:e.y};
    assert(le.handleClick(e,world,100));
    assert.equal(rides,id==="traveling_circus"?1:0);
    continue;
  }
  const adv=encounters.buildEncounterAdventure(e,25,"Road");
  assert.equal(adv.pages[1].enemy.roadTokens.length,id==="woodland_bear"?1:3);
  for(const a of e.actors)assert(fs.existsSync(path.join(__dirname,"..",a.img)));
  world.hero={x:e.x,y:e.y===1?4:e.y-3};
  world.isWalkable=()=>false;
  le.update(e,world,50,.05);
  assert.equal(e.phase,"walking");
  world.isWalkable=walkable;
  for(let i=2;i<=60;i++)le.update(e,world,i*50,.05);
  assert.equal(attacks,1,id);
}
const db={};
O.registerItems=items=>Object.assign(db,items);
O.items=db;
O.registerShops=shops=>{O.shops=shops;};
vm.runInNewContext(read("data/items/core_items.js"),sandbox);
const peaceful=le.roadStock(db,50,false),rescued=le.roadStock(db,50,true);
const special=rescued.filter(row=>row.rescueOnly);
assert.equal(special.length,1);
assert.equal(special[0].item.rarity,"rare");
assert(!peaceful.some(row=>row.id===special[0].id||row.rescueOnly));
let purchase,paid=0,modal;
sandbox.document={body:{appendChild:el=>modal=el},getElementById:()=>modal,createElement:()=>({
  addEventListener(){},querySelector(){return null;},querySelectorAll:selector=>selector==="[data-buy]"?
    [{dataset:{buy:"0"},addEventListener:(name,fn)=>purchase=fn}]:[]
})};
le.openTradeModal({state:{gold:5000},stock:rescued,itemsDb:db,discount:.25,onBuy:(id,cost)=>{
  assert.equal(id,special[0].id);paid+=cost;return true;
}});
purchase();purchase();
assert.equal(paid,Math.round(special[0].item.value*.60));
assert(special[0].sold);
console.log("Travelers, line of sight, charges and single discounted purchase passed.");

const engine=read("js/engine.js");
const noop=()=>{};
Object.assign(sandbox,{buildingModalOpen:false,activeSaveSlot:0,addLog:noop,toast:noop,
  saveToSlot:noop,refreshRoadsideHud:noop,enterTown:noop,updateMapHud:noop,
  runOutskirtsTransition:(_,fn)=>fn(),setTimeout:fn=>fn(),
  Image:class{},performance:{now:()=>0}});
vm.runInContext(engine.slice(engine.indexOf("    const MAP_MODAL_IDS"),engine.indexOf("    function invalidateMapCanvasSize")),sandbox);
vm.runInContext(engine.slice(engine.indexOf("    function advanceWildernessExpedition"),engine.indexOf("    function renderDistrictMarket")),sandbox);
let shopOpen=true,shops=0;
sandbox.document.getElementById=id=>id==="modal-road-merchant" && shopOpen?{classList:{contains:()=>false}}:null;
for (const file of ["data/maps/nortaria_world_graph","data/maps/settlements","data/maps/world_expansion",
  "data/maps/quest_entrances","data/maps/world_map","data/maps/terrain_profiles","js/map_terrain",
  "js/nortaria_layouts","data/maps/illustrated_districts","js/living_streets","data/maps/market_layouts",
  "js/settlement_rooms","js/town_interiors"]) vm.runInContext(read(file+".js"),sandbox);
const map=O.Interiors;
map.init({isBlocked:sandbox.isAnyBlockingModalOpen,openRoadMerchantShop:(_,opts)=>{assert(opts.rescued);shops++;}});
const lane=Object.values(O.worldMap.BY_ID).find(n=>n.id!=="outskirts" && !n.district && !n.isSettlement && !n.isQuestEntrance && Object.keys(n.exits||{}).length>=2);
assert(lane);
let attempts=0;
const roll=encounters.rollDynamicRoadEvent;
encounters.rollDynamicRoadEvent=()=>{attempts++;return null;};
assert(map.enter(lane.id,{skipRandomRoll:true}));
map.updateRandomEncounter(30000,.05);
assert.equal(attempts,0,"ordinary shop blocks timer");
shopOpen=false;
map.updateRandomEncounter(60000,.05);
assert.equal(attempts,1,"control visit can spawn");
for(const [id,defeated] of [["merchant_bandit_ambush",[]],["escaped_prison_wagon",[2]],["merchant_bandit_ambush",[3]]]){
  sandbox.ADVENTURES={_wilderness_encounter:{randomEncounterId:id}};
  sandbox.state={activeAdv:{id:"_wilderness_encounter",defeated},pendingLivingOutcome:{kind:"rescue",encounterId:id,bonusGold:45},
    outskirtsReturnSpot:{mapId:lane.id,x:map.hero.x,y:map.hero.y,skipRandomRoll:true},gold:0};
  sandbox.advanceWildernessExpedition();
  assert.equal(sandbox.state.gold,defeated.length?45:0);
  assert.equal(shops,id==="merchant_bandit_ambush" && defeated.length?1:0);
  assert.equal(map.dynamicRoadSpawnedThisVisit,true);
  for(let t=30000;t<=300000;t+=30000){
    shopOpen=t<180000;
    map.updateRandomEncounter(t,.05);
  }
  assert.equal(attempts,1,"no second event during shopping or after closing");
}
encounters.rollDynamicRoadEvent=roll;
console.log("Real road returns, flee, guard rescue and five-minute spawn suppression passed.");

async function circusRide(){
  vm.runInContext(engine.slice(engine.indexOf("    const SETTLEMENT_TYPES"),engine.indexOf("    function findNearestSettlementForCourier")),sandbox);
  vm.runInContext(engine.slice(engine.indexOf("    function travelToSettlement"),engine.indexOf("    function travelToBoundSettlement")),sandbox);
  const offer=vm.runInContext("({"+engine.slice(engine.indexOf("        offerCircusRide:"),engine.indexOf("        openRoadMerchantShop:"))+"}).offerCircusRide",sandbox);
  const street=O.worldMap.BY_ID.poi_riverwood;
  const approach=Object.values(street.exits).map(exit=>O.worldMap.BY_ID[exit.targetId]).find(n=>n&&!n.district);
  assert(approach && map.enter(approach.id,{skipRandomRoll:true}));
  const discovered=[];
  sandbox.state={discoveredWorldTiles:discovered};
  Object.assign(sandbox,{resetTripTrailVariants:noop,closeBuildingModal:noop,closeCharacterSheet:noop,
    bgm:noop,amb:noop,syncTownPartyFollowers:noop,renderSheet:noop,renderPartyBar:noop,
    ensureWorldTileDiscovered:id=>discovered.push(id)});
  const encounter=map.activeRandomEncounter=rolls.get("traveling_circus")[0];
  O.Dialog={confirm:async()=>false};
  await offer(encounter);
  assert.equal(map.locationId,approach.id);
  assert.equal(discovered.length,0);
  O.Dialog.confirm=async opts=>{assert.match(opts.confirmText,/Riverwood/);return true;};
  await offer(encounter);
  assert.equal(map.locationId,street.id);
  assert(discovered.includes("riverwood"));
  console.log("Declining and accepting a circus ride to undiscovered Riverwood passed.");
}
circusRide().catch(err=>{console.error(err);process.exitCode=1;});
