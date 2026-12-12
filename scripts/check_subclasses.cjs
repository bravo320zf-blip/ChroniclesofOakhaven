// Run with node scripts/check_subclasses.cjs from any directory.
const assert = require("node:assert/strict");
const subclasses = [];
global.window = { OAKHAVEN: { registerSubclasses: rows => subclasses.push(...rows) } };
require("../data/maps/summon_bestiary.js");
require("../data/subclasses/core_subclasses.js");
require("../data/subclasses/books_subclasses.js");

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
