// Exercise actual map registration and pathfinding without a browser or hero save.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
global.window = {};
global.Image = class {};
require("../data/maps/nortaria_world_graph.js");
require("../data/maps/world_map.js");
require("../data/maps/outskirts_encounters.js");
require("../js/nortaria_layouts.js");
require("../js/town_interiors.js");
const { Interiors: map, worldMap: world } = window.OAKHAVEN;
const opposite = { east:"west", west:"east", north:"south", south:"north" };
const paintings = new Set();
let checks = 0, ends = 0;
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
  if (newRegion) {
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
  if (dirs.length === 1) {
    ends++;
    assert.equal(new Set(def.frames.map(f => f.src)).size, 5);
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
    if (newRegion && node.img.endsWith(".webp")) {
      const event = window.OAKHAVEN.OutskirtsEncounters.rollForMap(
        node.id, def, start, (x, y) => map.isWalkable(x, y), [], { force: true });
      assert(event && map.findPath(start.x, start.y, event.x, event.y).length, node.id);
    }
    for (const { walkTo: end } of [...zones, ...def.sceneZones]) {
      assert(map.findPath(start.x,start.y,end.x,end.y).length, node.id+" "+zone.dir);
      checks++;
    }
  }
}
console.log(world.TILES.length, "nodes,", checks, "walks,", ends, "dead ends");

// Check WebP dimensions so thumbnail-sized battle maps cannot slip back in.
for (const src of paintings) {
  const file = fs.readFileSync(path.join(__dirname, "..", src));
  assert.equal(file.toString("ascii", 8, 16), "WEBPVP8 ", src);
  const width = file.readUInt16LE(26) & 0x3fff, height = file.readUInt16LE(28) & 0x3fff;
  assert(width >= 1200 && height >= 800 && width * 2 === height * 3, src);
}
console.log(paintings.size, "full-size paintings checked");
