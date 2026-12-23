// Run from repository root: node scripts/check_settlement_markets.cjs
const assert=require('node:assert/strict');
global.window={OAKHAVEN:{items:{},shops:{},NORTARIA_WORLD_GRAPH:{locations:[]}}};
const O=window.OAKHAVEN;
function item(id,rarity='common',value=20,type='weapon',extra={}){O.items[id]={id,rarity,value,type,...extra};}
item('iron_sword');item('leather_armor');item('wooden_shield');item('runed_staff');
item('fine_steel_blade','uncommon',52);item('dwarven_plate','rare',120,'armor');
item('aegis_bastion','rare',115,'offhand');item('venomfang_blade','uncommon',80,'weapon',{unique:true});
item('health_potion','common',16,'consumable');item('mana_elixir','common',18,'consumable');
item('torch','common',8,'consumable');item('camping_kit_common','common',25,'camping_kit');
item('scroll_firebolt','rare',110,'spell_scroll');
require('../js/settlement_markets.js');const M=O.SettlementMarkets;
const village={id:'briarwatch',name:'Briarwatch',type:'village',biome:'emerald_heartland'};
const city={id:'crown_reach',name:'Crown Reach',type:'capital_city',biome:'emerald_heartland'};
const town={id:'pirate_bay_east',name:'Pirate Bay',type:'town',biome:'sylvan_canopy'};
assert.equal(M.roster(village).length,4);assert.equal(M.roster(city).length,9);assert.equal(M.roster(town).length,6);
const villageIds=['oakhaven_village','briarwatch','riverwood','stonebridge','bramblewood','millers_crossing','emberton','blackwater','bogsend','brahrwatch','cragside','loch_caledon','varad_loch','ironvein','duskwood','eldergrove','icewind_vale'];
assert.equal(new Set(villageIds.map(id=>M.roster({...village,id}).sort().join(','))).size,villageIds.length);
const s={level:1};const low=M.shop(s,village,'armory',1);assert(low.stock.every(e=>O.items[e.id].rarity==='common'));assert(low.stock.every(e=>!O.items[e.id].unique));
const hp=M.shop(s,village,'apothecary',1).stock.find(e=>e.id==='health_potion');assert.equal(hp.qty,null);
low.stock[0].qty=0;assert.equal(M.shop(s,village,'armory',3).stock[0].qty,0);
const loaded=JSON.parse(JSON.stringify(s));loaded.level=10;assert.equal(M.shop(loaded,village,'armory',3).stock[0].qty,0);assert(M.shop(loaded,village,'armory',3).stock.every(e=>O.items[e.id].rarity==='common'));
const refreshed=M.shop(loaded,village,'armory',4);assert.equal(refreshed.restockDay,7);assert.equal(refreshed.stock[0].qty,1);assert(refreshed.stock.filter(e=>O.items[e.id].rarity==='rare').length<=1);
for(const e of refreshed.stock)assert(Math.round(e.price*.9)>O.items[e.id].value);
assert.equal(M.shop({level:1},city,'scrolls',1).stock.length,0);assert.equal(M.shop({level:8},city,'scrolls',1).stock.length,1);
const room=M.room({npcs:[]},city);assert.equal(room.npcs.length,9);assert.equal(new Set(room.npcs.map(n=>JSON.stringify(n.waypoints))).size,9);
console.log('PASS: settlement diversity, stock persistence, reload, restock, rarity and pricing caps, scroll gate, NPC positions.');
