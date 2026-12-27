/* node scripts/check_map_terrain.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const window={};for(const p of ["data/maps/terrain_profiles.js","js/map_terrain.js","data/maps/battle_map_manifest.js"])vm.runInNewContext(read(p),{window,console});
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
 const grid=g.rows.map(row=>[...row].map(ch=>({"L":"lava","G":"gap",".":"open","D":"difficult","W":"water","#":"wall","C":"cover"})[ch]));
 const [sx,sy]=g.heroSpawn,[ex,ey]=g.enemySpawn;
 assert.ok(C.isWalkable(grid,sx,sy),p);assert.ok(C.isWalkable(grid,ex,ey),p);
 const r=C.computeReachable(grid,sx,sy,1000,null);
 assert.ok(Number.isFinite(r.dist[ey][ex]),p);
 for(let y=0;y<8;y++)for(let x=0;x<12;x++)if(["wall","cover","water","gap","lava"].includes(grid[y][x])){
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

/* Direction and visual-mask regressions */
assert.ok(mask.points.some(p=>p.track&&p.dx>.8),"horizontal channel should move along its axis");
const mirrored=M.analyzePixels(px,18,12,"synthetic.jpg",true);
assert.ok(mirrored.points.some(p=>p.track&&p.dx<-.8),"mirrored current must reverse horizontally");
const still=M.analyzePixels(px,18,12,"shadowfen_synthetic.jpg");
assert.ok(still.points.length&&still.points.every(p=>!p.track),"marsh water must not fake a current");
const full=new Uint8ClampedArray(px.length);for(let i=0;i<full.length;i+=4)full.set([65,100,110,255],i);
const creek=M.analyzePixels(full,18,12,"emerald_heartland_straight_ns_v3.jpg");
assert.ok(creek.points.some(p=>p.track&&p.dy>.7&&p.dx<-.15),"creek left turn");
assert.ok(creek.points.some(p=>p.track&&p.dy>.7&&p.dx>.15),"creek right turn");
const cropped=M.analyzePixels(full,18,12,"emerald_heartland_straight_ns_v3.jpg",false,null,{sx:.7,sy:0,sw:.3,sh:1});
assert.ok(cropped.points.some(p=>p.track&&p.dy>.4),"cropped creek current");
const dry=M.analyzePixels(full,12,8,"bm_swamp_venom_nest.jpg");
assert.equal(dry.points.length,0,"dry map must not animate blue stone or spider webs");
const surf=M.analyzePixels(full,12,8,"bm_coast_cliffs_shore.jpg");
assert.ok(surf.points.some(p=>p.style==="surf"&&p.dy<-.8),"waves move shoreward");
for(const m of [mask,mirrored,still,creek,cropped,surf]){
 for(const p of m.points)for(const [x,y] of p.track||[[p.x,p.y]])assert.ok(m.visual[Math.round(y)*180+Math.round(x)],"track remains on water");
}
const gridFallback=M.gridWater([["open","water","open"]]);
assert.ok(gridFallback.points.length&&gridFallback.points.every(p=>!p.track));
let strokes=0,depth=0,ellipses=0;
function validateEllipse(...args){
 assert.equal(args.length,7,"Canvas ellipse requires x,y,radiusX,radiusY,rotation,startAngle,endAngle");
 assert.ok(args.every(Number.isFinite),"ellipse arguments must be finite");
 assert.ok(args[2]>=0&&args[3]>=0,"ellipse radii must be positive");
 assert.equal(args[5],0);assert.equal(args[6],2*Math.PI);ellipses++;
}
const mock={save(){depth++;},restore(){depth--;},scale(){},beginPath(){},moveTo(){},lineTo(){},ellipse:validateEllipse,stroke(){strokes++;}};
M.drawWater(mock,1200,800,1000,creek);assert.ok(strokes>0,"flow renderer draws");
window.matchMedia=()=>({matches:true});strokes=0;M.drawWater(mock,1200,800,1000,creek);assert.equal(strokes,0,"reduced motion suppresses water");delete window.matchMedia;
console.log("Water current, bend, mirrored/cropped art, surf, dry art, clipping and reduced motion passed.");

// Coverage and visibility regression: muted, shallow water under trees.
const muted=new Uint8ClampedArray(px.length);
for(let y=0;y<120;y++)for(let x=0;x<180;x++){
 const cx=45+Math.sin(y/17)*14,water=Math.abs(x-cx)<7;
 muted.set(water?[82,104,85,255]:[93,111,53,255],(y*180+x)*4);
}
const mutedMask=M.analyzePixels(muted,18,12,"unprofiled_creek.webp");
assert.ok(mutedMask.points.length>40,"muted water is not missed");
assert.ok(mutedMask.points.some(p=>p.track&&p.dy>.5),"muted channel has a current");
assert.ok(mutedMask.points.every(p=>Math.abs(p.x-(45+Math.sin(p.y/17)*14))<8),"no highlights on foliage");
const woodcutters=M.analyzePixels(full,18,12,"emerald_heartland_straight_ns_v5.jpg");
assert.ok(woodcutters.points.length>50,"woodcutters creek has adequate coverage");
assert.ok(woodcutters.points.some(p=>p.track&&p.dy>.5&&p.dx<-.15),"willow creek follows leftward bend");
assert.ok(woodcutters.points.some(p=>p.track&&p.dy>.5&&p.dx>.15),"willow creek follows rightward bend");
assert.ok(woodcutters.points.every(p=>p.x<65),"woodcutters clearing and road remain still");
const render=(ts,mask)=>{
 let paths=[],maxAlpha=0;
 const c={...mock,globalAlpha:0,beginPath(){},moveTo(x,y){paths.push([x,y]);},lineTo(x,y){paths.push([x,y]);},ellipse(...args){validateEllipse(...args);paths.push(args);},stroke(){maxAlpha=Math.max(maxAlpha,this.globalAlpha);}};
 M.drawWater(c,1200,800,ts,mask);return {paths,maxAlpha};
};
const frameA=render(1000,woodcutters),frameB=render(1500,woodcutters);
assert.ok(frameA.maxAlpha>.35,"flow has visible contrast");
assert.ok(JSON.stringify(frameA.paths)!==JSON.stringify(frameB.paths),"water actually moves between frames");
const townSource=read("js/town_interiors.js");
const paint=townSource.slice(townSource.indexOf("    paint(ctx,w,h,ts) {"),townSource.indexOf("// 2. Gather Exit Door Tiles"));
assert.ok(paint.includes("const waterMask=bgIm?._ready?M.fromImage"));
assert.equal((paint.match(/M\.drawWater\(/g)||[]).length,1,"only one water layer per painted scene");
assert.ok(v.includes("terrain.drawWater(ctx,W,H,now,waterMask||"),"combat renders water independently of biome FX");
console.log("Muted water, willow creek, visible motion, and renderer coverage passed.");

// A narrow fence between two open tiles must still block the crossing.
const cut="emerald_heartland_straight_ns_v4.jpg";
const legal=(x,y)=>x>=0&&y>=0&&x<18&&y<12&&![ "wall","water" ].includes(M.authored(cut,(x+.5)/18,(y+.5)/12));
function flood(src,sx,sy,flip=false){
 const ok=(x,y)=>x>=0&&y>=0&&x<18&&y<12&&![ "wall","water" ].includes(M.authored(src,(x+.5)/18,(y+.5)/12,flip));
 const q=[[sx,sy]],seen=new Set([sx+","+sy]);
 for(let i=0;i<q.length;i++){
  const [x,y]=q[i];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const a=x+dx,b=y+dy,key=a+","+b;
   if(ok(a,b)&&!seen.has(key)&&!M.stepBlocked(src,x,y,a,b,18,12,flip)){seen.add(key);q.push([a,b]);}
  }
 }
 return seen;
}
assert.ok(flood(cut,8,0).has("8,11"),"sunken road remains connected");
assert.ok(!flood(cut,8,0).has("15,6"),"cannot climb right cliff or fence");
assert.ok(!flood(cut,8,0).has("3,2"),"cannot bypass kobolds via left pasture");
assert.ok(flood(cut,9,0,true).has("9,11"),"mirrored road remains connected");
assert.ok(!flood(cut,9,0,true).has("2,6"),"mirrored fence blocks");
const bridge="emerald_heartland_straight_ew_v1.jpg";
assert.ok(flood(bridge,0,6).has("17,6"),"east-west bridge remains passable");
const ford="emerald_heartland_straight_ew_v5.jpg";
assert.ok(flood(ford,0,6).has("17,6"),"painted shallow ford remains passable");
assert.ok(townSource.includes("this.canStep(cx,cy,nx,ny)"),"click movement uses edge checks");
assert.ok(townSource.includes("this.canStep(this.hero.x,this.hero.y,nx,ny)"),"keyboard movement uses edge checks");
assert.ok(v.includes("ownerReach=computeReachable"),"summons use connected spawn tiles");
console.log("Fence and cliff barriers, mirrored roads, bridge/ford connectivity and shared movement checks passed.");

// Exercise the actual still-water branch on successive animation frames.
const beforeEllipses=ellipses;
for(let ts=0;ts<3000;ts+=33){
 const n=ellipses;
 M.drawWater(mock,1200,800,ts,still);
 assert.ok(ellipses>n,"still-water ellipse must be drawn each frame");
 assert.equal(depth,0,"canvas save/restore must balance");
}
assert.ok(ellipses>beforeEllipses);
M.drawWater(mock,1200,800,500,gridFallback);
assert.equal(depth,0);
const originalError=console.error;let reports=0;
try{
 console.error=()=>reports++;
 const bad={...mock,ellipse(){throw Error("simulated optional water failure");}};
 for(let i=0;i<2;i++){
  M.drawWater(bad,1200,800,500,still);
  assert.equal(depth,0,"failed water draw must restore canvas state");
 }
 assert.equal(reports,1,"same decorative failure is reported once");
}finally{console.error=originalError;}
const n=ellipses;
M.drawWater(mock,1200,800,533,still);
assert.ok(ellipses>n,"water continues after transient failure");
console.log("Strict Canvas ellipse arguments, 91 successive still-water frames, and isolated effect failure recovery passed.");

// Exercise the actual loader, target click, and pathfinder with the shipped encounter URLs.
const sandbox = {window, console, Set};
vm.runInNewContext(v.replace("window.OAKHAVEN.VTT = VTT;",
 "window.OAKHAVEN.VTT = VTT; window.testGrid = {buildGridForMap,computeReachable,pickEnemySpawns,checkLineAndCover};"),sandbox);
const V=window.OAKHAVEN.VTT, T=window.testGrid;
const maps=window.OAKHAVEN.battleMaps;
const urls=new Set([...Object.values(maps.biomes),...Object.values(maps.quests),...Object.values(maps.encounters)]);
for(const url of urls) {
 const g=maps.mapGrids[url];
 assert.ok(g && fs.existsSync(path.join(__dirname,"..",url)),url);
 assert.ok(g.rows.length===8 && g.rows.every(row=>/^[.#GLWCD]{12}$/.test(row)),url);
 for(const flee of [true,false]){
  const {grid,heroSpawn:h,enemySpawn:e}=T.buildGridForMap(url,0,"",flee);
  const {dist}=T.computeReachable(grid,h.x,h.y,300,null);
  const noExit=T.computeReachable(grid,h.x,h.y,300,null,{avoidExit:true}).dist;
  let exits=0;
  grid.forEach((row,y)=>row.forEach((t,x)=>{
   if(t==="exit") {exits++;assert.ok(Number.isFinite(dist[y][x]),url);}
   else if(C.isWalkable(grid,x,y))assert.ok(Number.isFinite(noExit[y][x]),url+" isolated "+x+","+y);
   else assert.equal(dist[y][x],Infinity,url);
  }));
  assert.equal(exits>0,flee,url);
  const spawns=T.pickEnemySpawns(grid,e,h,8,dist);
  assert.equal(spawns.length,8,url);
  for(const p of spawns)assert.ok(C.canUnitFit(grid,p.x,p.y,1),url);
 }
}
for(const [key,from,voidTile,landing] of [
 ["bm_urban_rooftop_chase",[2,2],[3,2],[4,2]],
 ["bm_fire_magma_river",[2,3],[4,3],[7,3]]
]){
 const url=[...urls].find(p=>p.endsWith(key+".jpg"));
 const {grid}=T.buildGridForMap(url,0,"",false);
 const [x,y]=from,[tx,ty]=landing;
 assert.ok(T.computeReachable(grid,x,y,300,null).dist[ty][tx] > (tx-x)*5);
 assert.equal(T.checkLineAndCover(grid,x,y,tx,ty).blocked,false);
 let confirmed=0;
 V.state={grid,turn:"hero",hero:{x,y,moveLeft:30},enemies:[],targetMode:{type:"teleport",rangeFt:30,onConfirm(){confirmed++;}}};
 V.spawnFloat=V.playAbilityVfx=()=>{};
 V.handleTileClick(...voidTile);
 assert.equal(confirmed,0);
 assert.equal(V.state.hero.x,x);
 V.handleTileClick(tx,ty);
 assert.equal(confirmed,1);
 assert.equal(V.state.hero.x,tx);
}
const roof=maps.mapGrids[maps.biomes.rooftops];
assert.equal(roof.rows[4][6],"G","street under the hero in the reported fight");
assert.equal(roof.rows[3][3],".","western plank");
assert.equal(roof.rows[3][8],".","eastern plank");
assert.equal(roof.rows[6][8],"G","broken planks do not reach the other building");
assert.equal(maps.encounters.bk_b2_cat_and_mouse_p2,maps.biomes.rooftops);
for(const flip of [false,true]){
 const river="ashlands_straight_ew_v1.webp";
 assert.equal(M.authored(river,flip?.76:.24,.28,flip),"wall");
 assert.ok(flood(river,0,5,flip).has("17,5"));
 assert.ok(flood("ashlands_straight_ns_v4.webp",9,0,flip).has("9,11"));
}
for(const [src,p] of Object.entries(window.OAKHAVEN.MapTerrainData.profiles)){
 if(src.startsWith("ent_")){
  const [x,y]=p.portal||[9,3];
  assert.ok(flood(src,9,11).has(x+","+y),src);
 }
}
const kingsford="eh_kingsford_sw.webp";
const tileAt=(file,x,y)=>M.authored(file,(x+.5)/18,(y+.5)/12);
for(const [x,y] of [[4,0],[5,3],[6,4],[9,6],[11,9]])assert.equal(tileAt(kingsford,x,y),"water");
assert.ok(flood(kingsford,3,0).has("17,4"));
const bank=reachable(3,0,(x,y)=>x>=0&&x<18&&y>=0&&y<12&&
 !(x===8&&y===5)&&!["water","wall"].includes(tileAt(kingsford,x,y)));
assert.ok(bank.has("5,11"),"both western approaches share a bank");
assert.ok(!bank.has("17,4"),"blocking the stone arch must sever the crossing");
vm.runInNewContext(read("data/maps/massive_wilderness.js"),{window});
for(const q of Object.values(window.OAKHAVEN.MASSIVE_WILDERNESS.QUADRANTS_BY_ID)){
 const spots=Object.values(q.exitSpots);
 if(!spots.some(s=>s.landing)&&!q.img.endsWith(kingsford))continue;
 const area=flood(q.img,q.spawn.x,q.spawn.y);
 for(const spot of spots){
  for(const {x,y} of [spot.walkTo,spot.spawn]){
   assert.ok(area.has(x+","+y),q.id+" unreachable at "+x+","+y);
  }
  if(spot.landing)assert.notDeepEqual(spot.walkTo,spot.spawn);
 }
}
console.log("Verified movement and exits on "+urls.size+" combat maps, roof and lava jumps, and painted routes.");
