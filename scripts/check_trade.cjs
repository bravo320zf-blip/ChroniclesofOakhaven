// Run with node scripts/check_trade.cjs. Exercise the engine's real purchase handlers.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const src = fs.readFileSync("js/engine.js","utf8");
function section(start,end) {
  const i=src.indexOf("    function "+start+"("), j=src.indexOf("    function "+end+"(",i);
  assert(i>=0 && j>i,start);
  return src.slice(i,j);
}
class Element {
  constructor(){this.dataset={};this.children=[];this.scrollTop=0;}
  set innerHTML(html){
    this.html=html;
    this.children=[];
    this.scrollTop=0;
    this.nav=null;
    this.lists={};
    for(const id of ["mkt-buy","mkt-sell","stash-items-list","stash-pack-list"])
      if(html.includes('id="'+id+'"'))this.lists["#"+id]=new Element();
    this.buttons=[...html.matchAll(/data-(buy-count|sell)="(\w+)"/g)].map(([,key,value])=>
      ({dataset:{[key==="buy-count"?"buyCount":"sell"]:value}}));
  }
  appendChild(el){this.children.push(el);}
  insertBefore(el){this.nav=el;}
  querySelector(key){return key===".trade-nav"?this.nav:this.lists[key];}
  querySelectorAll(key){return key===".shop-tab"?[]:this.buttons;}
  setAttribute(k,v){this[k]=v;}
  remove(){}
}
const noop=()=>{};
const stock={id:"arrow",qty:12,price:5};
const vendor=()=>({stock:[stock],name:"Armory"});
const state={backpack:[{id:"arrow",qty:17}],gold:10,vaultGold:50,discoveredQuests:[]};
const ctx={
  state, MAX_MAT_STACK:20, ITEMS_DB:{arrow:{name:"Arrow",type:"ammo",value:1},blade:{type:"weapon"}},
  window:{OAKHAVEN:{SettlementMarkets:{location:()=>({id:"city"}),roster:()=>["armory"],shop:vendor,vendor}}},
  document:{createElement:()=>new Element(),getElementById:()=>null},
  getContainerArray:k=>state[k],getCurrentBindableSettlement:()=>({id:"city"}),
  getWorldTimeInfo:()=>({day:1}),getEffectiveShopBuyPrice:price=>price-1,
  currentShop:"armory",lastTownAutoSpokenKey:"",activeSaveSlot:1,
  hideItemTooltip:noop,wireAskAroundCard:noop,renderAskAroundCardHtml:()=>"",
  bindItemTooltip:noop,toast:noop,sfx:noop,renderSheet:noop,saveToSlot:noop,
  showItemGainedPopup:noop,persistVaultChange:noop
};
vm.runInNewContext(section("isStackableMaterial","getEntryDurability")+
  section("makeStackEntry","isVaultEntryShared")+section("addItemToContainer","compactContainerStacks")+
  section("getTownGold","spendGoldWithVault")+src.match(/    function spendGoldWithVault\(amount\)[^]*?\n    \}/)[0]+
  section("captureTradeView","renderDistrictGuild"),ctx);
const box=new Element(), buy=()=>box.querySelector("#mkt-buy"),sell=()=>box.querySelector("#mkt-sell");
const row=()=>buy().children[0];
ctx.renderDistrictMarket(box);
assert.match(row().html,/Buy All \(12\).*48 GP/);
box.scrollTop=80; buy().scrollTop=391; sell().scrollTop=52;
row().buttons[0].onclick();
assert.deepEqual([stock.qty,state.gold,state.backpack[0].qty],[11,6,18]);
assert.deepEqual([box.scrollTop,buy().scrollTop,sell().scrollTop],[80,391,52]);
row().buttons[1].onclick();
assert.deepEqual([stock.qty,state.gold,state.vaultGold,...state.backpack.map(x=>x.qty)],[0,0,12,20,9]);
assert.equal(row().buttons.length,0);
box.nav.children[1].onclick();
assert.equal(box.scrollTop,0);
box.scrollTop=240;
sell().children[0].buttons[0].onclick();
assert.equal(state.backpack[0].qty,19);
assert.equal(box.scrollTop,240);
assert.equal(box.nav.dataset.pane,"1");
box.nav.children[0].onclick();
assert.equal(box.scrollTop,80);
state.backpack=[{id:"arrow",qty:18},...Array(11).fill("blade")];
stock.qty=12;state.gold=100;
ctx.renderDistrictMarket(box);
row().buttons[1].onclick();
assert.deepEqual([stock.qty,state.gold,state.backpack[0].qty],[12,100,18]);
row().buttons[0].onclick();
assert.deepEqual([stock.qty,state.gold,state.backpack[0].qty],[11,96,19]);
state.gold=0;state.vaultGold=0;
ctx.renderDistrictMarket(box);
assert.match(row().html,/data-buy-count="11"[^>]*disabled/);
assert.doesNotMatch(ctx.purchaseActions({id:"blade",qty:5},5,100),/Buy All/);
assert.match(ctx.purchaseActions({id:"arrow",qty:null},4,100),/Buy 10/);
const vault=new Element(), ids=["stash-items-list","stash-pack-list"];
function redraw(){
  const restore=ctx.captureTradeView(vault,"vault:0",ids);
  vault.innerHTML=ids.map(id=>'<div id="'+id+'"></div>').join("");
  restore(["Withdraw","Deposit","Manage"]);
}
redraw();
vault.nav.children[1].onclick();
vault.scrollTop=331;
ids.forEach((id,i)=>vault.querySelector("#"+id).scrollTop=110+i);
redraw();
assert.equal(vault.nav.dataset.pane,"1");
assert.equal(vault.scrollTop,331);
assert.deepEqual(ids.map(id=>vault.querySelector("#"+id).scrollTop),[110,111]);
console.log("PASS shop purchases, discounts, full packs, mixed funds, sales, mobile panes and independent scroll offsets.");
