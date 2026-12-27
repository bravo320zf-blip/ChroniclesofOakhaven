/* node scripts/check_vault_tabs.cjs */
global.window=global;
require("../data/rules/game_rules.js");
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const src=fs.readFileSync(path.join(__dirname,"../js/engine.js"),"utf8");
function section(a,b){const i=src.indexOf(a),j=src.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return src.slice(i,j);}
const code=section("const MAX_MAT_STACK =","    // Camping supplies")+
 section("    function makeStackEntry(","    // Safely consumes 1 item")+
 section("    const VAULT_ITEM_TYPES =","    // Handles Drag-and-Drop")+
 section("    // Stage edits/deletion","    function renderDistrictStash(")+
 section("    function cloneVaultTabs(","    function addEntryToVaultTabs(");
const ITEMS_DB={ore:{name:"Ore",type:"material"},sword:{name:"Sword",type:"weapon"},kit:{name:"Camp Kit",type:"camping_kit",maxDurability:3}};
function element(){return {value:"",children:[],classList:{add(){},remove(){},toggle(){}},appendChild(x){this.children.push(x);},set innerHTML(x){this.html=x;this.children=[];},get innerHTML(){return this.html||"";}};}
function run(hardcore){
 const els=new Map(),document={getElementById(id){if(!els.has(id))els.set(id,element());return els.get(id);},createElement:element};
 const state={hardcore,vaultCapacity:40,vaultGold:521,stashTabs:[Array(35).fill("sword")],backpack:[],activeStashTab:0};
 let persisted,painted=0,saved=0;
 const api=new Function("state","ITEMS_DB","document","toast","persistVaultChange","renderDistrictStash","renderSheet",code+";return {ensureStashTabs,getGeneralFreeSlots,getSmartDepositOrder,openVaultTabModal,normalizeSharedVaultData,planVaultTabEdit,applyVaultTabEdit,addItemToVaultSmart};")(state,ITEMS_DB,document,()=>{},()=>{saved++;persisted=JSON.parse(JSON.stringify(state));},()=>painted++,()=>{});
 const tabs=api.ensureStashTabs();assert.equal(api.getGeneralFreeSlots(),5);assert.equal(api.ensureStashTabs(),tabs);
 api.openVaultTabModal(null,{});
 document.getElementById("vault-tab-name").value="Resources";
 document.getElementById("vault-tab-colors").children[6].onclick();
 document.getElementById("vault-tab-filters-grid").children[0].onclick();
 assert.equal(document.getElementById("vault-tab-slots-input").value,"5");
 document.getElementById("btn-vault-tab-save").onclick();
 assert.equal(state.stashTabs.length,2);assert.equal(state.stashTabMeta[1].name,"Resources");
 assert.equal(state.stashTabMeta[1].color,"orange");assert.equal(state.stashTabMeta[1].filters.join(","),"material");
 assert.equal(state.stashTabMeta[1].slots,5);assert.equal(state.stashTabMeta[0].slots,35);
 assert.equal(state.activeStashTab,1);assert.equal(state.vaultCapacity,40);assert.equal(state.vaultGold,521);
 assert.equal(state.stashTabs[0].length,35);assert.equal(saved,1);assert.equal(painted,1);
 assert.equal(persisted.stashTabs.length,2);assert.equal(api.normalizeSharedVaultData(persisted).stashTabMeta[1].name,"Resources");
 assert.equal(api.getSmartDepositOrder("ore")[0],1);
 assert.equal(api.addItemToVaultSmart("ore",3,true).added,3);
 assert.equal(state.stashTabs[1][0].qty,3);assert.equal(state.stashTabs[1][0].shared,true);
 const prior=JSON.stringify(state.stashTabs);
 assert.equal(api.planVaultTabEdit(state,1,{name:"Weapons",slots:5,filters:["weapon"],color:"amber"}),null);
 assert.equal(JSON.stringify(state.stashTabs),prior);
 let plan=api.planVaultTabEdit(state,1,{name:"Weapons",slots:4,filters:["weapon"],color:"amber"});
 assert.ok(plan);api.applyVaultTabEdit(state,plan);
 assert.equal(state.stashTabs[0][35].shared,true);assert.equal(state.stashTabs[0][35].qty,3);
 assert.equal(state.stashTabs[1].length,0);
 state.stashTabs[1].push({id:"kit",qty:1,durability:1,shared:true});
 api.openVaultTabModal(1,{});
 document.getElementById("btn-vault-tab-delete").onclick();
 assert.equal(state.stashTabs.length,1);assert.equal(state.stashTabMeta.length,1);assert.equal(state.stashTabMeta[0].slots,40);
 const kit=state.stashTabs[0].find(x=>x.id==="kit");
 assert.equal(kit.durability,1);assert.equal(kit.shared,true);assert.equal(state.vaultGold,521);
 assert.equal(state.stashTabs[0].length,37);
 assert.equal(persisted.stashTabs.length,1);
}
run(true);run(false);
console.log("Vault tab creation, capacity, routing, edits, deletion and persistence snapshot passed in both vault modes.");
