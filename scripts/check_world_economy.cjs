// Run from the game root with node scripts/check_world_economy.cjs
const assert = require("node:assert/strict");
global.window = global;
global.Image = class {};

for (const file of [
  "js/registry",
  "data/maps/nortaria_world_graph",
  "data/maps/settlements",
  "data/classes/companion_profiles",
  "data/maps/nortaria_society",
  "js/nortaria_society",
  "js/settlement_markets",
  "js/world_economy"
]) {
  require("../" + file + ".js");
}

const O = global.OAKHAVEN;
const WE = O.WorldEconomy;
const s = { worldTime: { day: 1, minutes: 480 }, gold: 100, party: [] };
const eco = WE.ensure(s);

assert.equal(Object.keys(eco.towns).length, 26, "Expected all 26 settlements");
const oakhaven = eco.towns.oakhaven_village;
assert.ok(oakhaven.citizens.length >= 10, "Oakhaven should have citizen roster");
assert.ok(oakhaven.coffers > 0, "Oakhaven should have hidden coffers");

// Citizen public view must NOT expose gold
const visible = WE.getCitizensOnMap(s, oakhaven.citizens[0].currentMapId);
assert.ok(visible.length > 0);
assert.equal(visible[0].gold, undefined, "Citizen gold must stay hidden");

// Supply & demand pricing
WE.recordPlayerTrade(s, "oakhaven_village", "iron_sword", 10, 50);
assert.equal(WE.getItemPriceInfo(s, "oakhaven_village", "iron_sword").tag, "Flooded");
assert.equal(WE.getItemPriceInfo(s, "oakhaven_village", "iron_sword").mult, 0.65);

oakhaven.stock.health_potion.qty = 0;
assert.equal(WE.getItemPriceInfo(s, "oakhaven_village", "health_potion").tag, "In Demand");
assert.equal(WE.getItemPriceInfo(s, "oakhaven_village", "health_potion").mult, 1.3);

// Simulate 7 days of world time
const startCoffers = oakhaven.coffers;
WE.advanceMinutes(s, 7 * 1440);
assert.ok(oakhaven.stock.health_potion.qty > 0, "Alchemist should replenish scarce health potions");
assert.notEqual(oakhaven.coffers, startCoffers, "Taxes and upkeep should update settlement coffers");
assert.ok(Object.keys(eco.politics.pacts).length > 0, "Faction politics pacts should exist");

// Verify world economy persists across hero retirement/deletion (new hero inherits same world)
const newHero = { worldTime: { day: 1, minutes: 480 }, gold: 50, party: [] };
const eco2 = WE.ensure(newHero);
assert.equal(eco2.towns.oakhaven_village.coffers, oakhaven.coffers, "New hero must inherit existing town coffers");
assert.equal(eco2.towns.oakhaven_village.stock.iron_sword.qty, oakhaven.stock.iron_sword.qty, "New hero must inherit existing market stock");

console.log("OK: WorldEconomy verified across 26 settlements, 7-day simulation, pricing & politics");
