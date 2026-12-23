/* node scripts/check_map_terrain.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const window={};for(const p of ["data/maps/terrain_profiles.js","js/map_terrain.js","data/maps/battle_map_manifest.js"])vm.runInNewContext(read(p),{window});
const M=window.OAKHAVEN.MapTerrain,src="images/interiors/nortaria/trails/emerald_heartland_straight_ns_v2.jpg";
function reachable(sx,sy,ok){const q=[[sx,sy]],seen=new Set([sx+","+sy]);while(q.length){const [x,y]=q.shift();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy,k=a+","+b;if(ok(a,b)&&!seen.has(k)){seen.add(k);q.push([a,b]);}}}return seen;}
const open=(x,y)=>x>=0&&x<18&&y>=0&&y<12&&!["water","wall"].includes(M.bridgeTile(src,x,y,18,12)||M.authored(src,(x+.5)/18,(y+.5)/12));
assert.ok(reachable(8,10,open).has("8,1"));
assert.ok(!reachable(8,10,(x,y)=>open(x,y)&&!(y===6&&(x===8||x===9))).has("8,1"));
assert.equal(M.bridgeTile(src,4,6,18,12),"water");assert.equal(M.bridgeTile(src,8,6,18,12),"open");
const px=new Uint8ClampedArray(180*120*4);
for(let y=0;y<120;y++)for(let x=0;x<180;x++){const i=(y*180+x)*4;const rgb=y>=50&&y<70?[65,100,110]:[105,117,61];px.set([...rgb,255],i);}
const mask=M.analyzePixels(px,18,12,"synthetic.jpg");assert.equal(mask.cells[5][3],"water");assert.equal(mask.cells[6][15],"water");assert.equal(mask.cells[1][8],null);assert.ok(mask.points.length>0);assert.ok(mask.points.every(p=>p.y>=50&&p.y<70));
const v=read("js/vtt_combat.js");
function section(a,b){const i=v.indexOf(a),j=v.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return v.slice(i,j);}
const code=section("  function canUnitFit(","  function findNearestFit(")+section("  function isWalkable(","  function detectEnemyCount(")+section("  function computeReachable(","  function findPath(");
const C=new Function("const COLS=12,ROWS=8,VTT={state:null};"+code+";return {canUnitFit,isWalkable,computeReachable}")();
const all=window.OAKHAVEN.battleMaps.mapGrids;
for(const [p,g] of Object.entries(all)){
 const grid=g.rows.map(row=>[...row].map(ch=>({".":"open","D":"difficult","W":"water","#":"wall","C":"cover"})[ch]));
 const [sx,sy]=g.heroSpawn,[ex,ey]=g.enemySpawn;
 assert.ok(C.isWalkable(grid,sx,sy),p);assert.ok(C.isWalkable(grid,ex,ey),p);
 const r=C.computeReachable(grid,sx,sy,1000,null);
 assert.ok(Number.isFinite(r.dist[ey][ex]),p);
 for(let y=0;y<8;y++)for(let x=0;x<12;x++)if(["wall","cover","water"].includes(grid[y][x])){
  assert.ok(!C.isWalkable(grid,x,y),p);assert.ok(!C.canUnitFit(grid,x,y,1),p);assert.ok(!Number.isFinite(r.dist[y][x]),p);
 }
}
const grid=Array.from({length:8},()=>Array(12).fill("open"));grid[0][1]="water";grid[1][0]="wall";
assert.ok(!Number.isFinite(C.computeReachable(grid,0,0,5,null,{isAquatic:true,flies:true}).dist[1][1]));
assert.ok(!C.canUnitFit(grid,0,0,2));
const L=read("js/living_encounters.js"),start=L.indexOf("  function guardBridge("),end=L.indexOf("  function launchEncounterNow(",start);
let called=false;const guard=new Function("beginChargeHero",L.slice(start,end)+";return guardBridge")(()=>called=true);
assert.ok(guard({phase:"armed",livingMode:"camp_stealth",entry:{id:"goblin_tolls_bridge"},x:8,y:5,actors:[]},{},8,6,0));assert.ok(called);
assert.ok(!guard({phase:"done",livingMode:"camp_stealth",entry:{id:"goblin_tolls_bridge"}},{},8,6,0));
console.log("Bridge choke point, water sampling, 54 combat grids, blocked corners, and toll interception passed.");
