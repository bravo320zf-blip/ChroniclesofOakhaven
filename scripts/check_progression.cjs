/* Run: node scripts/check_progression.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const window={};for(const p of ["data/rules/game_rules.js","data/rules/progression.js"])vm.runInNewContext(read(p),{window});
const P=window.OAKHAVEN.Progression;
assert.equal(P.maxLevel,20);assert.equal(P.required(1,"legendary"),600);assert.equal(P.required(19,"legendary"),31920);assert.equal(P.totalTo(20,"legendary"),250800);
for(const id of Object.keys(P.modes)){
 for(let lv=1;lv<19;lv++)assert.ok(P.required(lv+1,id)>P.required(lv,id));
 assert.equal(P.required(20,id),0);
}
const quest={id:"marrow_mines"},event={id:"_wilderness_encounter",isRandomEncounter:true};
for(const kind of ["combat","skill","completion","boss"]){
 assert.equal(P.award(100,event,kind),100);assert.equal(P.award(100,null,kind),100);
 assert.equal(P.award(100,{id:"lead",isQuestDiscoveryFinale:true},kind),100);
}
assert.equal(P.award(100,quest,"combat"),150);assert.equal(P.award(100,quest,"skill"),150);
assert.equal(P.award(100,quest,"boss"),200);assert.equal(P.award(100,quest,"completion"),200);
const st={level:5,xp:2100,party:[{level:2,xp:660},{level:20,xp:0}],tavernAdventurers:[{level:3,xp:1080}]};
P.setMode(st,"epic");assert.equal(st.progressionMode,"legendary");assert.equal(st.level,5);assert.equal(st.xp,2100);
assert.equal(P.mode(undefined).id,"legendary");
const e=read("js/engine.js"),p=read("js/party_system.js"),h=read("chronicles_of_oakhaven_the_gamebook_rpg.html");
assert.ok(!e.includes("state.level * 100")&&!e.includes("curLevel * 100"));assert.ok(!p.includes("comp.level * 100")&&!p.includes("char.level * 100"));
assert.ok(e.includes('Progression.award(Math.round((page.ending.xp || 0) * endScale * hcXpMult),adv,"completion")'));
assert.ok(e.includes('c.isBoss?"boss":"combat"'));
assert.ok(e.includes('ADVENTURES[state.activeAdv?.id],"skill"'));
assert.ok(e.includes("if (xp) gainXp(xp)"),"roadside reward unchanged");
assert.ok(e.includes("endingXpAward ?? page.ending.xp"));
assert.ok(h.indexOf("data/rules/progression.js")<h.indexOf("js/party_system.js"));
console.log("XP curve, all four modes, event/quest rewards, save compatibility and UI wiring passed.");

// Use real engine XP, derived stats and Hall of Legends paths with isolated saves.
const storage=new Map(),noop=()=>{};
const game={window,Progression:P,MAX_HERO_LEVEL:P.maxLevel,ITEMS_DB:{},SPELLS_LIST:{},
 HC_LEGENDS_KEY:"legends",HC_LEGENDS_LEGACY_KEY:"legacy",HC_HEROIC_SOULS_KEY:"souls",
 localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
 toast:noop,addLog:noop,sfx:noop,getHeroSubclass:()=>null,
 getSubclassPassiveTotals:()=>({might:0,agility:0,arcana:0,spirit:0,luck:0,ac:0,atk:0,hp:0,mp:0})};
window.OAKHAVEN.PersistentMagic={form:()=>null,skills:()=>[],learned:()=>[]};
vm.createContext(game);
vm.runInContext(read("data/classes/companion_profiles.js"),game);
window.addEventListener=noop;
vm.runInContext(p,game);
for(const name of ["gainXp","getDerived","getHardcoreTitle","isValidHallLegend","loadHardcoreLegends",
 "getLegendsSoulFloor","loadHeroicSouls","saveHeroicSouls","saveHardcoreLegends","recordHardcoreLegend","getHeroicTreeBudget"]){
 const start=e.indexOf("    function "+name+"(");
 assert.ok(start>=0,name);
 vm.runInContext(e.slice(start,e.indexOf("\n    }",start)+6),game);
}
const hero=()=>({name:"Pat",level:1,difficulty:"veteran",xp:0,unspentStatPts:0,
 baseStats:{might:6,agility:5,arcana:3,luck:4},equipment:{weapon:"sword"},backpack:["map"],
 completedQuests:{first:true},party:[],heroicTreeNodes:["hc_origin","one"]});
game.state=hero();
assert.equal(P.startPlus(game.state),false);
for(const [run,tier] of ["tactician","nightmare","nightmare"].entries()){
 game.gainXp(250800);
 const a=game.state;
 assert.equal(P.displayLevel(a),20);
 const stats=game.getDerived(a);
 const old=structuredClone(a);
 assert(P.startPlus(a));
 assert.equal(a.level,21+20*run);
 assert.equal(a.difficulty,tier);
 assert.equal(P.displayLevel(a),1);
 assert.equal(P.heroCost(a),600);
 assert.deepEqual(game.getDerived(a),stats);
 assert.deepEqual(a,{...old,level:old.level+1,xp:0,difficulty:tier,plusCycles:run+1});
 game.state=JSON.parse(JSON.stringify(a));
 assert(!P.startPlus(game.state));
}
const party=window.OAKHAVEN.Party;
game.state={...hero(),difficulty:"adventurer",party:[party.normalizeCompanion({level:20},{})]};
game.gainXp(P.totalTo(99,"legendary")+50);
assert.equal(game.state.level,99);
assert.equal(game.state.xp,0);
assert.equal(P.heroCost(game.state),0);
assert.equal(party.normalizeCompanion(game.state.party[0],{}).level,99);
assert(!P.startPlus(game.state));
game.state={...hero(),hardcore:true,progressionMode:"legendary",hcLegendId:"leg_1"};
game.gainXp(P.totalTo(20,"legendary"));
assert(!P.startPlus(game.state));
const record=game.recordHardcoreLegend(game.state,"retired");
assert.equal(record.soulsEarned,1);
assert.equal(P.souls(game.state),1);
console.log("Game Plus cycles, retained stats, Story level 99, companions, mixed XP and shared Souls passed.");

async function checkMenu(){
 const nodes={};
 const element=()=>({children:[],lastElementChild:{},setAttribute:noop,
   set innerHTML(value){this.children=[];},appendChild(btn){this.children.push(btn);}});
 Object.assign(game,{DIFFICULTY_MODES:window.OAKHAVEN.GameRules.DIFFICULTY_MODES,
   activeCombat:null,activeSaveSlot:0,MAX_SAVE_SLOTS:5,SAVE_KEY:"legacyHero",SAVE_SLOTS_KEY:"slots",
   captureCurrentWorldPosition:()=>({x:1,y:2}),syncSharedVaultFromState:()=>({}),magic:()=>({prune:noop}),
   creation:{difficulty:"veteran"},renderSheet:noop,renderPartyBar:noop,
   document:{createElement:element,getElementById:id=>nodes[id]??=element()}});
 for(const name of ["getSaveSlots","writeSaveSlots","saveToSlot","getDifficultyCfg","renderProgressionPicker",
    "renderCreationDifficulty","beginGamePlus","renderMenuDifficulty"]){
   const start=e.search(new RegExp("    (?:async )?function "+name+"\\("));
   assert.ok(start>=0,name);
   vm.runInContext(e.slice(start,e.indexOf("\n    }",start)+6),game);
 }
 game.renderCreationDifficulty();
 assert.deepEqual(nodes["creation-difficulty-grid"].children.map(b=>!!b.disabled),[false,false,true,true]);
 game.state={...hero(),level:20};
 game.renderMenuDifficulty();
 const button=nodes["menu-difficulty-grid"].children[0];
 window.OAKHAVEN.Dialog={confirm:async()=>false};
 await button.onclick();
 assert.equal(game.state.level,20);
 assert(!storage.has("slots"));
 window.OAKHAVEN.Dialog.confirm=async()=>true;
 const write=game.localStorage.setItem;
 game.localStorage.setItem=()=>{throw Error("out of space");};
 await button.onclick();
 assert.equal(game.state.level,20);
 assert.equal(game.state.difficulty,"veteran");
 game.localStorage.setItem=write;
 await button.onclick();
 const loaded=game.getSaveSlots()[0];
 assert.equal(loaded.level,21);
 assert.equal(P.displayLevel(loaded),1);
 assert.equal(loaded.difficulty,"tactician");
 assert.equal(loaded.equipment.weapon,"sword");
 assert.equal(nodes["menu-difficulty-grid"].children.length,0);
 console.log("Creation locks, menu confirmation, cancellation, failed save and slot reload passed.");
}
checkMenu().catch(err=>{console.error(err);process.exitCode=1;});
