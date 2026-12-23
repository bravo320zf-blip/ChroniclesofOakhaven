// Run from the repository root. Exercise live room entry, not just the portrait pool.
const assert = require('node:assert/strict');
const fs = require('node:fs');
global.window = global;
global.Image = class {};
global.OAKHAVEN = {shops:{}, items:{}};
for (const file of ['data/maps/nortaria_world_graph','data/maps/settlements','data/maps/terrain_profiles',
  'js/map_terrain','js/nortaria_layouts','data/maps/illustrated_districts','js/living_streets',
  'data/maps/market_layouts','js/settlement_markets','js/settlement_rooms','js/town_interiors']) require('../'+file+'.js');
const O = global.OAKHAVEN, I = O.Interiors;
let day = 1;
O.getWorldTime = () => ({day});
const hero = 'images/tokens/human_bard.png', companion = 'images/tokens/elf_ranger.png';
const recruit = 'images/tokens/dwarf_warrior.png';
I.init({
  getHeroToken: () => ({src:'https://example.org/game/'+hero+'?v=1'}),
  getPartyCompanions: () => [{id:'friend',name:'Friend',portraitSrc:companion}],
  getTavernPatrons: () => [{id:'quest',name:'Quest giver'}],
  getTavernTravelers: () => [{id:'guest',name:'Guest',portraitSrc:recruit}]
});
const seen = new Set();
let draws = 0, guests = 0;
function check(faces, reserved) {
  assert(faces.length);
  const used = new Set([hero,companion,...reserved]);
  for (const path of faces) {
    assert(!used.has(path), I.locationId+' repeated '+path);
    used.add(path);
    draws++;
    if (path.includes('/villagers/')) seen.add(path);
    else guests++;
    assert(fs.existsSync(path),path);
  }
}
function village(ts) {
  const faces = [];
  O.Streets.villageCrowd({save(){},scale(){},restore(){}},
    {hooks:I.hooks,drawToken:(ctx,x,y,w,h,opts)=>faces.push(opts.tokenImg)},ts,525,392);
  return faces;
}
const rooms = ['market','tavern'];
for (const loc of O.NORTARIA_WORLD_GRAPH.locations) {
  if (!/city|town|village/.test(loc.type) || loc.id==='oakhaven_village') continue;
  const id = 'poi_'+loc.id;
  rooms.push(id,id+'_lot_0',id+'_lot_2',id+'_lot_5',id+'_lot_7');
}
for (day=1; day<=10; day++) {
  const outside = village(0);
  assert.deepEqual(village(1234),outside);
  check(outside,[]);
  for (const id of rooms) {
    assert(I.enter(id),id);
    const actors = () => [...I.wanderers.filter(w=>!w.fixedPortrait),
      ...I.npcs.filter(n=>/^(vis_|patron_)/.test(n.id))].map(n=>n.tokenImg);
    const faces = actors();
    check(faces,[...I.npcs.filter(n=>!/^(vis_|patron_)/.test(n.id)),
      ...I.wanderers.filter(w=>w.fixedPortrait)].map(n=>n.tokenImg));
    if (I.isInn()) {
      assert.equal(I.npcs.find(n=>n.id==='trav_guest')?.tokenImg,recruit);
      I.refreshTavernPatrons();
    }
    I.syncPartyFollowers();
    assert.deepEqual(actors(),faces,id);
  }
}
assert.equal(seen.size,90);
assert.equal(guests*10,draws);
I.enter('tavern');
const keeper = I.npcs.find(n=>n.id==='npc_innkeeper');
const original = keeper.tokenImg;
const getHero = I.hooks.getHeroToken;
I.hooks.getHeroToken = () => ({src:'https://example.org/'+original});
I.syncPartyFollowers();
const inn = [original,companion,...I.npcs.map(n=>n.tokenImg),...I.wanderers.map(w=>w.tokenImg)];
assert.equal(new Set(inn).size,inn.length);
I.hooks.getHeroToken = getHero;
I.syncPartyFollowers();
assert.equal(keeper.tokenImg,original);
console.log('PASS',seen.size,'villagers,',draws,'crowd slots,',guests,'adventurers across',rooms.length+1,'scenes');
