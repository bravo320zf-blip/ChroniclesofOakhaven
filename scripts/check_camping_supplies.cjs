/* Run node scripts/check_camping_supplies.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
const begin=source.indexOf("    function getEntryId("), end=source.indexOf("    function makeStackEntry(",begin);
assert.ok(begin>=0&&end>begin);
const db={common:{type:"camping_kit",maxDurability:1},rare:{type:"camping_kit",maxDurability:3},food:{type:"consumable"}};
let state={name:"Hero",backpack:[],party:[],sharedPouch:[]};
const api=new Function("ITEMS_DB","state",source.slice(begin,end)+";return {findCampingKitInParty,consumeCampingKitDurability,keepFoundLoot};")(db,state);
const comp={id:"rurik",name:"Rurik",hp:15,inventory:["rare"]};
state.party=[comp];
assert.equal(api.findCampingKitInParty().ownerName,"Rurik");
assert.equal(api.consumeCampingKitDurability().remainingDurability,2);
assert.equal(comp.inventory[0].durability,2);
assert.equal(state.backpack.length,0);
state.backpack=["common"];
assert.equal(api.consumeCampingKitDurability().ownerId,"hero");
assert.equal(state.backpack.length,0);
assert.equal(api.consumeCampingKitDurability().remainingDurability,1);
assert.equal(api.consumeCampingKitDurability().remainingDurability,0);
assert.equal(comp.inventory.length,0);
comp.inventory=["rare"];
for(const flag of ["dead","downed","townRun"]){comp[flag]=true;assert.equal(api.findCampingKitInParty(),null);delete comp[flag];}
comp.hp=0;assert.equal(api.findCampingKitInParty(),null);comp.hp=15;
comp.inventory=[{id:"rare",qty:1,durability:0}];assert.equal(api.findCampingKitInParty(),null);
state.sharedPouch=[{id:"rare",qty:2,durability:1}];
assert.equal(api.consumeCampingKitDurability().ownerId,"sharedPouch");
assert.equal(state.sharedPouch[0].qty,1);assert.equal(state.sharedPouch[0].durability,3);
for(const id of ["common","rare"]){
  let kept=0;for(let i=0;i<1000;i++)if(api.keepFoundLoot(id,()=>i/1000))kept++;
  assert.equal(kept,500);
}
assert.equal(api.keepFoundLoot("food",()=>{throw Error("Other loot must not consume RNG");}),true);
assert.equal(api.keepFoundLoot("unknown"),false);
assert.ok(source.includes("foundLootChecked: true"));
console.log("Party camping supplies and exact 50% loot gate passed");
