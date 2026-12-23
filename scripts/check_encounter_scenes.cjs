/* Run node scripts/check_encounter_scenes.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const env={window:{}};
for(const file of ["data/maps/summon_bestiary.js","data/maps/outskirts_encounters.js","js/living_encounters.js"])vm.runInNewContext(fs.readFileSync(path.join(__dirname,"..",file),"utf8"),env);
const {LivingEncounters:le,OutskirtsEncounters:{LIST}}=env.window.OAKHAVEN;
const grid=Array.from({length:12},(_,y)=>Array.from({length:18},(_,x)=>x>=1&&x<=16&&y>=1&&y<=10?".":"#").join(""));
const def={grid,triggerZones:[{walkTo:{x:1,y:5},x1:0,y1:4,x2:1,y2:6},{walkTo:{x:16,y:5},x1:16,y1:4,x2:17,y2:6}],sceneZones:[{x1:8,y1:3,x2:9,y2:4}],nortariaBiome:"emerald_heartland"};
for(const entry of LIST){
 assert.ok(entry.sceneProfile,entry.id);
 if(entry.sceneProfile.mode==="travel")continue;
 for(const biome of ["emerald_heartland","shadowfen","frostbound_marches","ashlands"]){
  const enc={entry,x:8,y:5};
  le.initEncounter(enc,{def:{...def,nortariaBiome:biome},hero:{x:3,y:5},now:0,isWalkableFn:(x,y)=>grid[y]?.[x]===".",terrainScore:(x,y)=>x>=12&&y>=8?8:0});
  assert.notEqual(enc.phase,"done",entry.id+" "+biome);
  for(const p of enc.sceneProps){assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y));assert.ok(p.size>0);assert.ok(!(Math.round(p.x)>=12&&Math.round(p.y)>=8));}
  for(const p of enc.sceneProps)for(const q of enc.sceneProps)if(p!==q)assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>=p.r+q.r+.119);
 }
}
console.log(LIST.length+" encounter scene profiles passed");
