/* Run: node scripts/check_progression.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const window={};for(const p of ["data/rules/game_rules.js","data/rules/progression.js"])vm.runInNewContext(read(p),{window});
const P=window.OAKHAVEN.Progression;
assert.equal(P.maxLevel,20);assert.equal(P.required(1,"standard"),150);assert.equal(P.required(19,"standard"),7980);assert.equal(P.totalTo(20,"standard"),62700);
assert.equal(P.totalTo(20,"epic"),125400);assert.equal(P.totalTo(20,"legendary"),250800);assert.equal(P.totalTo(20,"fast"),31350);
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
const st={level:5,xp:525,party:[{level:2,xp:165},{level:20,xp:0}],tavernAdventurers:[{level:3,xp:270}]};
P.setMode(st,"epic");assert.equal(st.level,5);assert.equal(st.xp,1050);assert.equal(st.party[0].xp,330);assert.equal(st.party[1].level,20);
P.setMode(st,"standard");assert.equal(st.xp,525);assert.equal(st.party[0].xp,165);
assert.equal(P.mode(undefined).id,"standard");
const e=read("js/engine.js"),p=read("js/party_system.js"),h=read("chronicles_of_oakhaven_the_gamebook_rpg.html");
assert.ok(!e.includes("state.level * 100")&&!e.includes("curLevel * 100"));assert.ok(!p.includes("comp.level * 100")&&!p.includes("char.level * 100"));
assert.ok(e.includes('Progression.award(Math.round((page.ending.xp || 0) * endScale * hcXpMult),adv,"completion")'));
assert.ok(e.includes('c.isBoss?"boss":"combat"'));
assert.ok(e.includes('ADVENTURES[state.activeAdv?.id],"skill"'));
assert.ok(e.includes("if (xp) gainXp(xp)"),"roadside reward unchanged");
assert.ok(e.includes("endingXpAward ?? page.ending.xp"));
assert.ok(h.indexOf("data/rules/progression.js")<h.indexOf("js/party_system.js"));
console.log("XP curve, all four modes, event/quest rewards, save compatibility and UI wiring passed.");
