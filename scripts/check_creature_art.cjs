// Run with node scripts/check_creature_art.cjs from the game root.
const fs = require("node:fs");
const assert = require("node:assert/strict");
global.window = global;
require("../js/registry");
require("../data/maps/summon_bestiary.js");
for (const id of ["monster_art_manifest", "nortaria_world_graph", "world_map",
  "outskirts_encounters", "encounter_art"]) {
  require("../data/maps/" + id);
}
for (const file of fs.readdirSync("data/quests")) {
  if (file.endsWith(".js")) require("../data/quests/" + file);
}

const { quests, monsterArt, OutskirtsEncounters, worldMap, summonBestiary } = window.OAKHAVEN;
const names = new Set();
function collect(value) {
  if (!value || typeof value !== "object") return;
  if (value.enemy?.name) names.add(value.enemy.name);
  Object.values(value).forEach(collect);
}
collect(quests);
for (const level of [1, 5, 10, 20]) {
  for (const entry of OutskirtsEncounters.LIST) {
    collect(entry.build(level, "Road"));
    if (!entry.leaderImg) continue;
    const combat = { name: entry.enemyName };
    assert.equal(monsterArt.forEnemy(combat, 0), entry.leaderImg);
    assert.equal(monsterArt.forEnemy(combat, 1), entry.minionImg);
    assert.ok(fs.existsSync(entry.minionImg), entry.minionImg);
  }
  for (const scene of Object.values(worldMap.TILE_SCENES)) collect(scene.build?.(level));
}

// Frontier encounters live inside the engine closure, including the courier's foe pool.
const engine = fs.readFileSync("js/engine.js", "utf8");
for (const match of engine.matchAll(/(?:enemy:|beast:|const foePool = .*?\[)\s*\{\s*name:\s*"([^"]+)"/g)) {
  names.add(match[1]);
}
for (const entry of Object.values(window.OAKHAVEN.Bestiary.enemies)) names.add(entry.name);
for (const name of names) assert.ok(monsterArt.byName[name], "Missing portrait for " + name);
for (const path of [...Object.values(monsterArt.byName), ...Object.values(summonBestiary).map(s => s.artPath), ...Object.values(window.OAKHAVEN.Bestiary.customSummons).map(s => s.artPath)]) {
  assert.ok(fs.existsSync(path), "Missing file " + path);
}
for (const undead of [true, false]) {
  const combat = { name: "Unlisted", undead };
  assert.ok(fs.existsSync(monsterArt.forEnemy(combat, 0)));
  assert.ok(fs.existsSync(monsterArt.forEnemy(combat, 1, true)));
}
for (const file of fs.readdirSync("data/items").filter(f => f.endsWith(".js"))) {
  const source = fs.readFileSync("data/items/" + file, "utf8");
  for (const [, summon] of source.matchAll(/summon:\s*\{([^}]+)\}/g)) {
    const path = summon.match(/artPath:\s*"([^"]+)"/)?.[1];
    assert.ok(path && fs.existsSync(path), "Missing item summon portrait " + summon);
  }
}
console.log("Verified portraits for " + names.size + " encounter names plus summons and reinforcements.");
