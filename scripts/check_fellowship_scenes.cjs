// Run from the game root with node scripts/check_fellowship_scenes.cjs
const assert = require("node:assert/strict");
global.window = global;
global.Image = class {};

for (const file of [
  "js/registry",
  "data/maps/nortaria_world_graph",
  "data/classes/companion_profiles",
  "data/maps/nortaria_society",
  "js/nortaria_society",
  "data/maps/fellowship_encounters",
  "js/fellowship_scenes"
]) {
  require("../" + file + ".js");
}

const O = global.OAKHAVEN;
const list = O.FellowshipEncounters.LIST;
const validValues = new Set(["care", "duty", "profit", "valor", "lore", "freedom"]);
const validSettings = new Set(["safe", "wilderness", "any"]);

assert.equal(list.length, 100, "Expected 100 fellowship encounters");

const ids = new Set();
let safeCount = 0, wildCount = 0, anyCount = 0;
for (const e of list) {
  assert.ok(e.id && !ids.has(e.id), "Duplicate or empty id: " + e.id);
  ids.add(e.id);
  assert.ok(validSettings.has(e.setting), "Invalid setting on " + e.id);
  if (e.setting === "safe") safeCount++;
  else if (e.setting === "wilderness") wildCount++;
  else anyCount++;
  assert.ok(e.title && e.scene && e.scene.includes("{place}"), "Missing title/scene/{place} on " + e.id);
  assert.ok(Array.isArray(e.choices) && e.choices.length >= 2 && e.choices.length <= 3, "Invalid choices count on " + e.id);
  for (const ch of e.choices) {
    assert.ok(ch.label && ch.outcome, "Missing label/outcome on " + e.id);
    assert.ok(validValues.has(ch.value), "Invalid value " + ch.value + " on " + e.id);
  }
}

assert.equal(safeCount, 45);
assert.equal(wildCount, 35);
assert.equal(anyCount, 20);

const s = { worldTime: { day: 1 }, gold: 50, party: [], seenFellowshipEncounters: [] };
for (let i = 0; i < 80; i++) {
  const safePick = O.FellowshipScenes.pickEncounter(s, true);
  assert.ok(safePick && (safePick.setting === "safe" || safePick.setting === "any"), "Safe pick returned wilderness: " + safePick?.id);
  s.seenFellowshipEncounters.push(safePick.id);
}
s.seenFellowshipEncounters = [];
for (let i = 0; i < 80; i++) {
  const wildPick = O.FellowshipScenes.pickEncounter(s, false);
  assert.ok(wildPick && (wildPick.setting === "wilderness" || wildPick.setting === "any"), "Wild pick returned safe: " + wildPick?.id);
  s.seenFellowshipEncounters.push(wildPick.id);
}

console.log("OK: 100 fellowship encounters verified (safe=" + safeCount + ", wilderness=" + wildCount + ", any=" + anyCount + ")");
