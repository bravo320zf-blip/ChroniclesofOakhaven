// Run with node scripts/check_subclasses.cjs from any directory.
const assert = require("node:assert/strict");
const subclasses = [];
global.window = { OAKHAVEN: { registerSubclasses: rows => subclasses.push(...rows) } };
require("../data/maps/summon_bestiary.js");
require("../data/subclasses/core_subclasses.js");
require("../data/subclasses/books_subclasses.js");
require("../data/subclasses/theurge_rites.js");

// Flag reused mechanics even if the author changed names, scaling, MP or damage.
const ignore = new Set([
  "name", "desc", "icon", "type", "level", "epicVfx", "dmgType", "dmgStat",
  "mp", "oncePerCombat", "rangeFt", "summonKey"
]);
const seen = new Map();
const names = new Set();
const ids = new Set();
for (const sub of subclasses) {
  assert(!ids.has(sub.id), sub.id);
  ids.add(sub.id);
  assert.deepEqual(sub.abilities.map(a => a.level), [1, 5, 10], sub.id);
  for (const ab of sub.abilities) {
    assert(ab.name && !names.has(ab.name), ab.name);
    names.add(ab.name);
    if (ab.summonKey) assert(window.OAKHAVEN.summonBestiary[ab.summonKey], ab.name);
    const effects = Object.keys(ab).filter(k => !ignore.has(k) && ab[k]).sort();
    const key = JSON.stringify([ab.level, effects, ab.summonKey]);
    assert(!seen.has(key), `${ab.name} repeats the effects of ${seen.get(key)}`);
    seen.set(key, ab.name);
  }
}
console.log(`Checked ${ids.size} subclasses and ${names.size} abilities.`);

// Exercise each Theurge animation through the real combat dispatcher.
require("../js/theurge_vfx.js");
require("../js/combat_vfx.js");
const { TheurgeVFX, CombatVFX } = window.OAKHAVEN;
const rites = subclasses.filter(s => s.classId === "theurge" && s.source === "Theurgic Rite")
  .flatMap(s => s.abilities).filter(a => TheurgeVFX.keys.has(a.epicVfx));
assert.equal(rites.length, 18);
assert.deepEqual(new Set(rites.map(a => a.epicVfx)), TheurgeVFX.keys);
for (const obj of rites) {
  const vtt = { state: { hero: { x: 1, y: 2 } }, vfxList: [] };
  const target = { x: 4, y: 2 };
  const cast = { kind: "subclass", obj, toUnit: target, targets: [target] };
  CombatVFX.play(vtt, cast);
  const effect = vtt.vfxList[0];
  assert.equal(effect.kind, "theurge");
  assert.equal(effect.key, obj.epicVfx);
  if (obj.summonKey) {
    assert.equal(effect.x, 120);
    CombatVFX.play(vtt, { kind: "subclass", obj, toUnit: { x: 2, y: 2 } });
    assert.equal(vtt.vfxList[1].x, 200);
  }
}
