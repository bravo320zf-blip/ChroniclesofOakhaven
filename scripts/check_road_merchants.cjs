/* Regression: run node scripts/check_road_merchants.cjs */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/living_encounters.js"), "utf8"), sandbox);
const le = sandbox.window.OAKHAVEN.LivingEncounters;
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
for (const mode of ["road_merchant","merchant_ambush"]) {
  const e={x:8,y:5,entry:{livingMode:mode},kind:"discovery"};
  le.initEncounter(e,{def,now:0,isWalkableFn:walkable,findPathFn:findPath});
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
    assert.ok(e.actors.length>0);
    assert.equal(e.rescueDeadlineTs-e.ambushStartTs,10000);
  }
  const blocked={x:8,y:5,entry:{livingMode:mode},kind:"discovery"};
  le.initEncounter(blocked,{def,now:0,isWalkableFn:walkable,findPathFn:()=>[]});
  assert.equal(blocked.phase,"done");assert.equal(blocked.merchantActor,undefined);
}
console.log("Road merchant regression checks passed.");
