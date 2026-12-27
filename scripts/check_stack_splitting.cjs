/* node scripts/check_stack_splitting.cjs */
global.window = global;
require("../data/rules/game_rules.js");
const assert = require("node:assert/strict");
const src = require("node:fs").readFileSync(require("node:path").join(__dirname, "../js/engine.js"), "utf8");
function section(a,b) {
  const start = src.indexOf(a), end = src.indexOf(b,start+1);
  assert.ok(start >= 0 && end > start, a);
  return src.slice(start,end);
}
const code = section("const MAX_MAT_STACK =", "    // Camping supplies") +
  section("    function makeStackEntry(", "    // Safely consumes 1 item") +
  section("    const VAULT_ITEM_TYPES =", "    // Handles Drag-and-Drop") +
  section("    function cloneVaultTabs(", "    function addEntryToVaultTabs(") +
  section("    function splitStack(", "    function openSplitStackModal(");
const items = { potion:{type:"consumable"}, arrow:{type:"ammo"}, ore:{type:"material"}, bomb:{type:"bomb"}, sword:{type:"weapon"} };
const stack = (qty,id="potion") => ({id,qty});
const state = { backpack:[stack(20)], sharedPouch:[], stashTabs:[[]], vaultCapacity:20, activeStashTab:0 };
window.OAKHAVEN.Party = { canPlaceInSharedPouch:id => id === "potion" };
const api = new Function("state","ITEMS_DB", code + ";return {splitStack,compactContainerStacks,normalizeSharedVaultData};")(state,items);
const split = (key,entry,n,send=false) => api.splitStack(key,0,entry,entry.qty,n,send);
for (const n of [0,20,1.5,NaN,-1]) assert.ok(split("backpack", state.backpack[0], n));
const old = state.backpack[0];
assert.equal(split("backpack", old, 10), null);
assert.deepEqual(state.backpack,[stack(10),stack(10)]);
assert.ok(split("backpack", old, 3));
assert.deepEqual(api.compactContainerStacks(state.backpack,12),state.backpack);
state.backpack = [stack(20),...Array(11).fill("sword")];
assert.ok(split("backpack",state.backpack[0],10));
assert.equal(split("backpack",state.backpack[0],10,true),null);
assert.deepEqual(state.backpack[0],stack(10));
assert.deepEqual(state.sharedPouch,[stack(10)]);
const original = state.sharedPouch[0];
state.sharedPouch = state.sharedPouch.slice();
assert.equal(split("sharedPouch",original,3),null);
assert.deepEqual(state.sharedPouch,[stack(7),stack(3)]);
state.sharedPouch = [stack(19),...Array(4).fill("sword")];
assert.ok(split("sharedPouch",state.sharedPouch[0],2));
assert.ok(split("backpack",state.backpack[0],2,true));
assert.deepEqual(state.sharedPouch[0],stack(19));
assert.deepEqual(state.backpack[0],stack(10));
assert.equal(split("backpack",state.backpack[0],1,true),null);
assert.deepEqual(state.sharedPouch[0],stack(20));
for (const id of ["arrow","ore","bomb","potion"]) for (const shared of [true,false]) {
  const entry = {...stack(20,id),shared};
  state.stashTabs = [[entry]];
  assert.equal(split("stash:0", entry, 9),null);
  const saved = api.normalizeSharedVaultData(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(saved.stashTabs[0].map(e=>[e.id,e.qty,!!e.shared]), [[id,11,shared],[id,9,shared]]);
}
state.stashTabs = [[stack(20),...Array(19).fill("sword")]];
assert.ok(split("stash:0",state.stashTabs[0][0],5));
assert.deepEqual(api.compactContainerStacks(Array(13).fill("ore"),12),[stack(13,"ore")]);
console.log("Stack splitting, transfer limits, stale selections, vault flags and reloads passed.");
