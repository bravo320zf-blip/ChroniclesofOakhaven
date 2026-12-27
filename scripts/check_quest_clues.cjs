// Run with node scripts/check_quest_clues.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
global.rollRandomLoot = () => [];
const A = {};
global.window = { OAKHAVEN: { registerQuests: q => Object.assign(A, q) } };
for (const file of fs.readdirSync(__dirname + "/../data/quests").sort()) require("../data/quests/" + file);
for (const file of ["nortaria_world_graph", "settlements", "world_expansion", "quest_entrances",
  "world_map", "quest_clues", "massive_wilderness"]) require("../data/maps/" + file);
const { worldMap: map, QUEST_LOCATIONS: locations, QuestClues: clues } = window.OAKHAVEN;
const loc = id => locations.getLocationForQuest(id, A);
assert.deepEqual(Object.keys(clues.evidence).sort(), Object.keys(A).sort());
const unique = new Set();
let witnesses = 0;
for (const id of Object.keys(A)) {
  const t = loc(id);
  const h = t.layeredClue;
  assert.equal(t.clue, h.region);
  for (const line of clues.evidence[id]) {
    assert.ok(line.trim() && !unique.has(line), id + " " + line);
    unique.add(line);
  }
  const start = t.kind === "city" || h.nearestSettlementId === "oakhaven" ? "outskirts" : h.nearestSettlementId;
  const route = map.getShortestPath(start, t.nodeId);
  assert.equal(route.path.at(-1), t.nodeId);
  if (t.kind === "entrance") {
    assert.ok(h.fork.includes(route.nextDir), id);
    const branch = map.getShortestPath(t.parentNodeId, t.nodeId);
    assert.ok(h.sensory.includes(map.BY_ID[t.parentNodeId].exits[branch.nextDir].undiscoveredLabel), id);
    assert.equal(branch.nextDir, h.dirWord);
  } else assert.ok(h.sensory.includes(t.label));
  let state = { activeQuestId: id, discoveredWorldTiles: [start] };
  for (const [i, to] of route.path.entries()) {
    if (!i) continue;
    const from = route.path[i-1];
    clues.advance(state, A, from, to);
    state = JSON.parse(JSON.stringify(state));
    assert.equal(clues.advance(state, A, to, from), undefined);
    assert.equal(clues.advance(state, A, from, to), undefined);
    state.discoveredWorldTiles.push(to, map.BY_ID[to].parentLocId);
  }
  const notes = clues.notes(state, id);
  assert.deepEqual(state.questTrails[id].entries.map(e => e.sign).filter(x => x != null), [0,1,2], id);
  assert.ok(notes.length >= 3 && notes.length <= 5, id);
  if (notes.length > 3) witnesses++;
  const home = map.getShortestPath("outskirts", t.nodeId);
  const player = { activeQuestId: id };
  home.path.slice(1).forEach((to, i) => clues.advance(player, A, home.path[i], to));
  assert.deepEqual(player.questTrails[id].entries.map(e => e.sign).filter(x => x != null), [0,1,2], id);
}
const id = "bk_b2_cat_and_mouse";
const cat = loc(id);
assert.match(cat.layeredClue.fork, /east.*Oakhaven Fork/);
assert.match(cat.layeredClue.sensory, /Waterside Side-Trail.*south/);
const start = "poi_briarwatch", exits = map.BY_ID[start].exits;
for (const state of [{}, {activeQuestId:id, completedQuests:{[id]:true}},
  {activeQuestId:id, discoveredWorldTiles:[cat.nodeId]}]) {
  assert.equal(clues.advance(state,A,start,exits.east.targetId), undefined);
}
const lost = {activeQuestId:id};
assert.equal(clues.advance(lost, A, start, exits.west.targetId), undefined);
assert.equal(clues.advance(lost, A, exits.west.targetId, start), undefined);
assert.match(clues.advance(lost, A, start, exits.east.targetId), /saffron/);
assert.match(clues.advance(lost, A, exits.east.targetId, "nt_exp_5_3"), /fishmonger.*east/);
console.log(Object.keys(A).length, "routes,", unique.size, "unique signs,", witnesses, "witnesses");
