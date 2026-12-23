/* node scripts/check_ashlands.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"),window={};
for(const p of ["data/maps/terrain_profiles.js","data/maps/ashlands_wilderness.js","data/maps/massive_wilderness.js","js/map_terrain.js"])vm.runInNewContext(read(p),{window});
const O=window.OAKHAVEN,M=O.MASSIVE_WILDERNESS,T=O.MapTerrain;
assert.equal(M.CLUSTERS.length,24);assert.equal(M.CLUSTERS_BY_BIOME.ashlands.length,3);
let count=0,seams=0;
for(const c of M.CLUSTERS_BY_BIOME.ashlands){
 const seen=new Set(),q=[c.entryA.quadId];
 while(q.length){const id=q.shift();if(seen.has(id))continue;seen.add(id);for(const x of Object.values(M.QUADRANTS_BY_ID[id].exits))if(!x.external)q.push(x.targetId);}
 assert.equal(seen.size,4);assert.ok(M.directionalPair(c,"east"));assert.ok(M.directionalPair(c,"west"));
 for(const a of Object.values(c.quads)){
  count++;assert.ok(a.poi&&a.fx);assert.equal(T.authored(a.img,(a.poi.x+.5)/18,(a.poi.y+.5)/12),"open");
  const flood=[[a.spawn.x,a.spawn.y]],visited=new Set([flood[0].join(",")]);
  for(let i=0;i<flood.length;i++)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const [x,y]=flood[i],nx=x+dx,ny=y+dy,k=nx+","+ny;
   if(nx<0||nx>=18||ny<0||ny>=12||visited.has(k)||T.authored(a.img,(nx+.5)/18,(ny+.5)/12)!=="open"||T.stepBlocked(a.img,x,y,nx,ny,18,12))continue;
   visited.add(k);flood.push([nx,ny]);
  }
  for(const [dir,e] of Object.entries(a.exits)){
   const s=a.exitSpots[dir];assert.ok(visited.has(s.walkTo.x+","+s.walkTo.y),a.id+" "+dir+" edge");assert.ok(visited.has(s.spawn.x+","+s.spawn.y),a.id+" "+dir+" spawn");
   if(!e.external){const b=M.QUADRANTS_BY_ID[e.targetId];assert.equal(b.exits[e.toDir].targetId,a.id);const t=b.exitSpots[e.toDir];assert.equal(dir==="east"||dir==="west"?s.walkTo.y:s.walkTo.x,dir==="east"||dir==="west"?t.walkTo.y:t.walkTo.x);seams++;}
  }
  assert.equal(M.buildPoiAdventure(a.poi,5).isRandomEncounter,true);
 }
}
assert.equal(count,12);
const a=M.QUADRANTS_BY_ID.mw_al_cinder_gorge_nw,px=new Uint8ClampedArray(180*120*4);for(let i=0;i<px.length;i+=4)px.set([225,100,25,255],i);
const mask=T.analyzePixels(px,18,12,a.img);assert.ok(mask.lavaPoints.some(p=>p.track));assert.equal(mask.points.length,0);
let depth=0,strokes=0;
const ctx={save(){depth++},restore(){depth--},scale(){},beginPath(){},moveTo(){},lineTo(){},ellipse(...v){assert.equal(v.length,7)},stroke(){strokes++}};
T.drawLavaFlow(ctx,1200,800,1500,mask);assert.ok(strokes>0);assert.equal(depth,0);
console.log("12 quadrants, "+seams+" reciprocal aligned seams, POI and portal reachability, and lava rendering passed.");
