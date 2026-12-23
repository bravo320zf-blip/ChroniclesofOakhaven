/* node scripts/check_massive_transitions.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const window={};vm.runInNewContext(read("data/maps/massive_wilderness.js"),{window});
const M=window.OAKHAVEN.MASSIVE_WILDERNESS;
let pairs=0,seams=0;
for(const c of M.CLUSTERS){
 assert.equal(Object.keys(c.quads).length,4);
 for(const [dir,opposite] of Object.entries(M.OPPOSITE)){
  const b=M.bindDirection(c,"a","b",dir,opposite);
  if(!b)continue;pairs++;
  assert.equal(b.portalA.dir,opposite);assert.equal(b.portalB.dir,dir);
  const side=opposite==="east"?["ne","se"]:opposite==="west"?["nw","sw"]:opposite==="north"?["nw","ne"]:["sw","se"];
  assert.ok(side.includes(M.QUADRANTS_BY_ID[b.portalA.quadId].quadKey));
  assert.equal(M.externalDestination(b,b.portalA.quadId,b.portalA.dir).targetId,"a");
  assert.equal(M.externalDestination(b,b.portalA.quadId,b.portalA.dir).spawnDir,dir);
  assert.equal(M.externalDestination(b,b.portalB.quadId,b.portalB.dir).targetId,"b");
  assert.equal(M.externalDestination(b,b.portalB.quadId,b.portalB.dir).spawnDir,opposite);
  for(const p of M.portals(c))if(![b.portalA,b.portalB].some(x=>x.quadId===p.quadId&&x.dir===p.dir))assert.equal(M.externalDestination(b,p.quadId,p.dir,p.role),null);
 }
 for(const q of Object.values(c.quads))for(const [dir,x] of Object.entries(q.exits))if(!x.external){
  const target=M.QUADRANTS_BY_ID[x.targetId];assert.ok(target&&target.clusterId===c.id);
  assert.equal(x.toDir,M.OPPOSITE[dir]);assert.equal(target.exits[x.toDir].targetId,q.id);seams++;
 }
}
assert.ok(pairs>0);assert.equal(M.CLUSTERS.length,21);
const e=read("js/engine.js"),t=read("js/town_interiors.js");
assert.ok(!e.includes("renderHeroPanel("),"obsolete UI call removed");
const start=e.indexOf("        isMassiveExitAccessible: (curId,tz) => {"),end=e.indexOf("        onPathTransition: (nextDef, tz) => {",start);
const state={massiveDetours:{edges:{},clusters:{},stepsSinceCluster:4}};
window.OAKHAVEN.worldMap={BY_ID:{a:{id:"a",nodeType:"trail",biome:"emerald_heartland"},b:{id:"b",nodeType:"trail",biome:"emerald_heartland"}}};
const hooks=new Function("window","state","toast","return ({"+e.slice(start,end)+"})")(window,state,()=>{});
const west=hooks.resolveMassiveTransition("a","b",{dir:"west",spawnDir:"east"});
assert.equal(west.spawnDir,"east");assert.ok(["ne","se"].includes(M.QUADRANTS_BY_ID[west.targetId].quadKey));
const east=hooks.resolveMassiveTransition("b","a",{dir:"east",spawnDir:"west"});
assert.equal(east.spawnDir,"west");assert.ok(["nw","sw"].includes(M.QUADRANTS_BY_ID[east.targetId].quadKey));
assert.equal(hooks.resolveMassiveTransition(west.targetId,null,{dir:"east",isMassiveExternalExit:true}).targetId,"a");
assert.equal(hooks.resolveMassiveTransition(east.targetId,null,{dir:"west",isMassiveExternalExit:true}).targetId,"b");
const legacy=state.massiveDetours.clusters[M.QUADRANTS_BY_ID[west.targetId].clusterId];delete legacy.portalA;delete legacy.portalB;
assert.equal(hooks.resolveMassiveTransition("a","b",{dir:"west",spawnDir:"east"}).spawnDir,"east");
const save={mode:"town"},doc={hidden:false};let scheduled=[],errors=0,draws=0;
const i=e.indexOf("    function startMapLoop() {"),j=e.indexOf("    function enterTown(",i);
new Function("state","document","requestAnimationFrame","cancelAnimationFrame","renderTownMapCanvas","isAnyBlockingModalOpen","console","let mapAnimFrame=null,mapLastDrawTs=0;"+e.slice(i,j)+";startMapLoop();")(save,doc,fn=>{scheduled.push(fn);return scheduled.length;},()=>{},()=>{if(++draws===1)throw Error("simulated reward failure");},()=>false,{error(){errors++;}});
scheduled.shift()(100);assert.equal(scheduled.length,1);scheduled.shift()(150);assert.equal(draws,2);assert.equal(errors,1);
assert.ok(t.includes("this.isTriggerZoneAccessible(tz)"));
console.log("Validated "+pairs+" directional portal pairs, "+seams+" reciprocal seams, west/east backtracking, legacy migration and render-loop recovery.");
