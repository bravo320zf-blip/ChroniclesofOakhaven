// Exercise actual map registration and pathfinding without a browser or hero save.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
global.window = {OAKHAVEN:{shops:{},items:{}}};
global.Image = class {};
require("../data/maps/nortaria_world_graph.js");
require("../data/maps/settlements.js");
require("../data/maps/world_expansion.js");
require("../data/maps/quest_entrances.js");
require("../data/maps/world_map.js");
require("../data/maps/outskirts_encounters.js");
require("../js/nortaria_layouts.js");
require("../data/maps/illustrated_districts.js");
require("../js/living_streets.js");
require("../data/maps/terrain_profiles.js");
require("../js/map_terrain.js");
require("../data/maps/market_layouts.js");
require("../js/settlement_markets.js");
require("../js/settlement_rooms.js");
require("../js/town_interiors.js");
const { Interiors: map, worldMap: world } = window.OAKHAVEN;
const opposite = { east:"west", west:"east", north:"south", south:"north" };
const paintings = new Set();
let checks = 0, ends = 0, doors = 0, occupied = 0, empty = 0;
map.init({getResident:id=>({id,name:"Resident"})});
function checkCrowd(count) {
  assert.equal(map.wanderers.length,count);
  const spawns=new Set();
  for (const pedestrian of map.wanderers) {
    const {x,y,tokenImg,stops}=pedestrian;
    spawns.add(x+","+y);
    assert(fs.existsSync(path.join(__dirname,"..",tokenImg)));
    assert(tokenImg.startsWith("images/tokens/"));
    assert(map.isWalkable(x,y));
    for (let i=0;i<stops.length;i++) {
      const a=stops[i], b=stops[(i+1)%stops.length];
      assert(map.findPath(a.x,a.y,b.x,b.y).length, map.locationId);
    }
  }
  assert.equal(spawns.size,count);
}
const originals = new Map();
for(const id of ["tavern","market","stash","temple","guild","forge"]){
  map.enter(id);
  originals.set(id,map.def);
}
function checkInterior(kind) {
  const room=map.def;
  const source=originals.get(kind);
  if(room.marketLocation){
    const market=window.OAKHAVEN.SettlementMarkets;
    const expected=market.visit(room,1);
    assert.deepEqual(room.grid,expected.grid);
    assert.equal(room.customBgImg,expected.customBgImg);
    assert.equal(room.npcs.length,market.roster(room.marketLocation).length);
  } else if(source){
    for(const key of ["customBgImg","grid","spawn","npcs","wanderers","tableSeats"])
      assert.deepEqual(room[key],source[key],room.id+" "+key);
    checkCrowd(source.wanderers.length);
    if(kind==="tavern") assert(map.npcs.some(n=>n.id.startsWith("vis_")));
  } else {
    assert.equal(room.customBgImg,"images/interiors/rooms/"+kind+".webp");
    checkCrowd(room.service ? 3 : 0);
  }
  for(const npc of room.npcs){
    for(const p of npc.waypoints) {
      assert(map.isWalkable(p.x,p.y),room.id+" "+npc.id);
      const dest=npc.interactTile || p;
      assert(map.findPath(room.spawn.x,room.spawn.y,dest.x,dest.y).length ||
        (dest.x===room.spawn.x && dest.y===room.spawn.y),room.id+" "+npc.id);
    }
  }
}
const districts = new Set();
const rooms = new Set();
for (const node of world.TILES) {
  assert(world.getShortestPath("oakhaven", node.id), node.id);
  if (node.id === "oakhaven") continue;
  assert(map.enter(node.id));
  const def = map.def;
  for (const frame of def.frames) paintings.add(frame.src);
  for (const file of [def.customBgImg, ...def.frames.map(f => f.src)]) {
    assert(fs.existsSync(path.join(__dirname, "..", file)), file);
  }
  const dirs = Object.keys(node.exits);
  const newRegion = !["emerald_heartland", "shadowfen"].includes(node.biome);
  if (newRegion && !node.district && !node.approach && !node.isQuestEntrance) {
    assert(!def.customBgImg.includes("emerald_heartland"), node.id);
    const straight = dirs.length === 2 && dirs.includes(opposite[dirs[0]]);
    if (straight || dirs.length >= 3) {
      const branch = dirs.find(dir => !dirs.includes(opposite[dir]));
      const shape = straight ? (dirs.includes("east") ? "straight_ew" : "straight_ns")
        : dirs.length === 4 ? "crossroads_4way" : "fork_" + branch[0];
      assert.equal(def.customBgImg, node.img);
      assert.equal(new Set(def.frames.map(f => f.src)).size, straight && node.nodeType === "trail" ? 5 : 1);
      for (const frame of def.frames) {
        assert(frame.src.includes("/trails/" + node.biome + "_" + shape + "_v"), node.id);
      }
    }
  }
  if (node.isQuestEntrance) {
    assert.equal(def.frames.length, 1, node.id);
  }
  if (dirs.length === 1 && !node.district && !node.isQuestEntrance) {
    ends++;
    assert.equal(new Set(def.frames.map(f => f.src)).size, 5);
  }
  if (node.district) {
    assert(!map.activeRandomEncounter);
    assert(!districts.has(node.img));
    districts.add(node.img);
    assert.equal(map.npcs.length,8);
    checkCrowd(node.city ? 14 : 6);
    if (node.city) {
      assert.equal(map.def.city.id,node.parentLocId);
      assert(map.def.city.architecture);
      assert.equal(def.city.frontages.length,4);
      assert(def.city.frontages.every(i=>i===null || (Number.isInteger(i) && i>=0 && i<8)));
      assert(fs.existsSync(path.join(__dirname,"..","images/interiors/streets/frontages.webp")));
      assert(map.npcs.every(door=>door.tokenImg.startsWith("images/interiors/streets/"+map.def.city.architecture+"_")));
      assert.equal(def.customBgImg,node.img);
      const joins = Object.keys(node.exits).filter(dir => world.BY_ID[node.exits[dir].targetId].city && world.BY_ID[node.exits[dir].targetId].parentLocId===node.parentLocId);
      assert.deepEqual(map.def.city.joins,joins);
      for(const dir of joins) assert.equal(node.exits[dir].toDir || opposite[dir],opposite[dir]);
    }
    if(def.illustrated){
      assert(map.isWalkable(def.spawn.x,def.spawn.y), node.id);
      for(let y=0;y<12;y++)for(let x=0;x<18;x++){
        if(map.isWalkable(x,y))assert(!map.findNpcAtPixel(x+.5,y+.5,18,12), "street crosses building "+x+","+y);
      }
    } else {
      assert(fs.existsSync(path.join(__dirname,"..",map.def.tree.src)));
      assert.equal(def.tree.x+.5,9);
      assert.equal(def.tree.y+.5,6);
      assert(map.isWalkable(def.spawn.x,def.spawn.y));
      const bounds=def.tree.bounds;
      const civicSize=def.city?.landmark===0 ? 4.68 : 3.72;
      assert.equal(bounds.w,node.city ? civicSize : 2.75);
      assert.equal(bounds.h,node.city ? civicSize : 2.82);
      assert.equal(bounds.cx,9);
      assert.equal(bounds.bottom-bounds.h/2,6);
      for(const y of [4,5,6,7]){
        const half=node.id==="poi_millers_crossing" ? (y<=5?1:0) : node.city ? ((y===4 || y===7)?1:2) : (y===5 || (y===6 && !def.paintedCenter) ? 1:0);
        for(let x=9-half;x<9+half;x++)assert(!map.isWalkable(x,y));
      }
      if(def.paintedCenter)assert(map.isWalkable(8,6) && map.isWalkable(9,6),node.id);
      const northwater=node.id==="poi_pirate_bay_north";
      for(const [x,y] of [[8,northwater?4:3],[9,8],[11,6]]){
        assert(map.findPath(def.spawn.x,def.spawn.y,x,y).length,node.id+" blocked square");
      }
    }
    const footprints=[];
    for (const door of [...map.npcs]) {
      const {cx,w,h,bottom,capacity}=door.lot;
      const left=cx-w/2,right=cx+w/2,top=bottom-h;
      if (!def.illustrated) {
        if(!node.city){
          const bridgeForge=node.id==="poi_eldergrove" && door.kind==="forge";
          if(bridgeForge)assert(left>2.5 && right<5.3 && bottom<7.4,node.id);
          if(door.kind!=="market")assert(h>=(bridgeForge?2.4:2.9),node.id+" "+door.kind);
          if(def.paintedCenter)assert(bottom<=10.5,node.id+" riverbank");
        }
        if(node.id==="poi_pirate_bay_north"){
          if(door.kind==="market")assert(left>=2.1 && bottom>=4.7 && bottom<5);
          if(["tavern","armory","stash","apothecary"].includes(door.kind))assert(w>=3.2 && h>=2.9);
          for(const y of [4,7])for(let x=7;x<=10;x++)assert(map.isWalkable(x,y));
        }
        if(node.id==="poi_millers_crossing"){
          const sizes={market:[4.063,2.42],stash:[3.358,3.095],tavern:[3.196,3.334],guild:[3.367,3.399],
            forge:[3.205,3.388],apothecary:[3.505,3.8555],temple:[3.352,3.3],armory:[3.514,3.8654]};
          const [width,height]=sizes[door.kind];
          assert(Math.abs(w-width)<1e-6 && Math.abs(h-height)<1e-6,door.kind+" resized");
        }
        if(node.id==="poi_riverwood"){
          if(door.kind==="market")assert(right<4.7 && bottom<=8 && door.interactTile.y===5);
          if(door.kind==="apothecary")assert(right<=7.6 && bottom<9.8 && door.interactTile.x===6);
        }
        if(!node.city && door.kind==="market"){
          assert(w>=3.8,node.id+" market frontage");
          if(node.id==="poi_emberton"){
            assert(w>=4.2 && top>=6 && bottom<=8.6);
            assert.deepEqual(door.interactTile,{x:14,y:5});
            assert(map.isWalkable(15,5));
          }
        }
        if(node.id==="poi_emberton" && ["armory","temple","guild"].includes(door.kind)){
          assert(w>=3 && h>=3,door.kind+" needs a full-size plot");
        }
      }
      if(def.illustrated){
        assert(left>=0 && right<=18 && top>=0 && bottom<=12);
        assert.equal(map.findNpcAtPixel(cx,bottom-h/2,18,12)?.id,door.id);
      } else {
        assert(w<=capacity && left>=.8 && right<=17.2 && top>=(node.id==="poi_millers_crossing" ? .04 : .54) && bottom<=11.4,node.id);
        if(node.id==="poi_pirate_bay_north" && door.kind==="forge"){
          assert(!node.exits.north && bottom<4.5 && !map.isWalkable(8,3));
        } else assert(right<=8.45 || left>=9.55,node.id);
        if(node.city) {
          assert(left>=1.8 && right<=16.2 && top>=1.55-1e-8 && bottom<=10.25,node.id);
          assert(right<=7.45 || left>=10.55,node.id);
        }
      }
      if(!def.illustrated) for(const prior of footprints) {
        assert(right<=prior.left || left>=prior.right || top>=prior.bottom || bottom<=prior.top,node.id);
      }
      footprints.push({left,right,top,bottom});
      assert(fs.existsSync(path.join(__dirname, "..", door.tokenImg)), door.tokenImg);
      const t = door.interactTile;
      assert(door.lot && door.lot.bottom <= 12 && door.lot.bottom-door.lot.h >= -.05);
      assert(map.isWalkable(t.x,t.y));
      assert(map.findPath(def.spawn.x,def.spawn.y,t.x,t.y).length);
      map.triggerNpc(door);
      assert.equal(map.def.districtId,node.id);
      checkInterior(door.kind);
      assert(!rooms.has(map.def.id));
      rooms.add(map.def.id);
      if(map.def.customBgImg.endsWith(".webp")) paintings.add(map.def.customBgImg);
      else assert(fs.existsSync(path.join(__dirname,"..",map.def.customBgImg)));
      assert(map.findPath(map.hero.x,map.hero.y,map.def.marketLocation?map.def.grid[11].indexOf('E'):8,11).length);
      if (map.def.occupied) {
        assert.equal(map.npcs[0].action.type,"resident");
        occupied++;
      } else if (!map.npcs.length) {
        assert(!door.occupied);
        empty++;
      } else assert(map.npcs[0].action.type);
      map.exit();
      assert.equal(map.def.id,node.id);
      assert.equal(map.hero.x,t.x);
      assert.equal(map.hero.y,t.y);
      doors++;
    }
  }
  const zones = [...def.triggerZones];
  if (node.id === "outskirts") zones.push({dir:"south",walkTo:{x:8,y:11},targetId:"oakhaven",spawnDir:"north"});
  assert.deepEqual(zones.map(z=>z.dir).sort(), dirs.sort(), node.id);
  for (const zone of zones) {
    const back = world.BY_ID[zone.targetId].exits[zone.spawnDir];
    assert.equal(back?.targetId, node.id, node.id + " " + zone.dir);
    assert.equal(back.toDir || opposite[zone.spawnDir], zone.dir);
    const start = def.spawnsByDir[zone.dir];
    assert(map.isWalkable(start.x,start.y), node.id);
    if (!node.district && node.img.endsWith(".webp")) for(const kind of ["discovery","ambush"]) {
      const event = window.OAKHAVEN.OutskirtsEncounters.rollForMap(
        node.id, def, start, (x, y) => map.isWalkable(x, y), [], { force: true, kind });
      assert(event && map.findPath(start.x, start.y, event.x, event.y).length, node.id);
    }
    for (const { walkTo: end } of [...zones, ...def.sceneZones]) {
      assert(map.findPath(start.x,start.y,end.x,end.y).length, node.id+" "+zone.dir);
      checks++;
    }
  }
}
console.log(world.TILES.length, "nodes,", checks, "walks,", ends, "dead ends");

for (const loc of world.LOCATIONS) {
  if (!["city","capital_city","town","village"].includes(loc.type)) continue;
  const parts = world.TILES.filter(n=>n.district && n.parentLocId===loc.id);
  assert.equal(parts.length,loc.battlemapCount);
  if (loc.type.endsWith("city")) assert(parts.length>=3 && parts.length<=6);
  for (const n of parts) assert(world.getShortestPath(parts[0].id,n.id).path.every(id=>world.BY_ID[id].parentLocId===loc.id));
}
assert(occupied && empty);
console.log(districts.size, "districts,", doors, "rooms,", occupied, "residents,", empty, "vacant homes");
// Check WebP dimensions so thumbnail-sized battle maps cannot slip back in.
for (const src of paintings) {
  const file = fs.readFileSync(path.join(__dirname, "..", src));
  assert.equal(file.toString("ascii", 8, 16), "WEBPVP8 ", src);
  const width = file.readUInt16LE(26) & 0x3fff, height = file.readUInt16LE(28) & 0x3fff;
  assert(width >= 1200 && height >= 800 && width * 2 === height * 3, src);
}
console.log(paintings.size, "full-size paintings checked");

// Verify all art choices, including regions without a village on today's map.
const {townArt,townPlots}=window.OAKHAVEN.Streets;
const regions=["emerald_heartland","shadowfen","highland_moors","ironreach",
  "sylvan_canopy","mystic_reach","frostbound_marches","ashlands"];
for(const region of regions)for(let service=0;service<8;service++){
  const hashes=new Set();
  for(let variant=0;variant<5;variant++){
    const file=townArt(region,service,variant);
    const bytes=fs.readFileSync(path.join(__dirname,"..",file));
    assert(bytes.includes(Buffer.from("ALPH")),file+" lacks a cutout");
    hashes.add(require("node:crypto").createHash("sha256").update(bytes).digest("hex"));
  }
  assert.equal(hashes.size,5,region+" "+service);
}
for(const node of world.TILES.filter(n=>n.district && !n.city)){
  for(let layout=0;layout<5;layout++){
    const lots=townPlots(node,layout);
    assert.equal(lots.length,8);
    for(const [i,a] of lots.entries()){
      assert(a.w>=2 && a.h>=1.9 && (a.top?a.bottom<=a.y+.31:a.ceiling>=a.y+1-.001));
      assert(Math.abs(a.cx-9)-a.w/2>=.8);
      for(const b of lots.slice(i+1)){
        if(a.top===b.top)assert(Math.abs(a.cx-b.cx)>=(a.w+b.w)/2,node.id+" plan "+layout);
      }
    }
  }
}
console.log("320 town cutouts and five street plans checked");
