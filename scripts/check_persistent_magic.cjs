/* Run with node scripts/check_persistent_magic.cjs */
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const window={OAKHAVEN:{WILD_SHAPE_FORMS:[{id:"wolf",name:"Wolf"}]}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../js/persistent_magic.js"),"utf8"),{window});
const M=window.OAKHAVEN.PersistentMagic;
const st={name:"Hero",hp:20,level:15,worldTime:{day:1,minutes:480},party:[{id:"npc",name:"Binder",hp:15,level:10}]};
for(const [stat,n] of [[4,1],[5,1],[9,1],[10,2],[15,3],[20,4],[100,4]])assert.equal(M.capFor("spectral_dead",{arcana:stat}),n);
assert.equal(M.capFor("giant",{arcana:100}),1);
assert.equal(M.capFor("forest_defender",{spirit:100}),2);
assert.equal(M.capFor("wolf",{spirit:15}),3);
for(const [level,days] of [[1,1],[4,1],[5,2],[9,2],[10,4],[14,4],[15,7],[20,7]])assert.equal(M.formDays(level),days);
const a={ownerId:"npc",hp:34,maxHp:34,name:"Wraith"},b={...a};
M.register(st,a,"spectral_dead");M.register(st,b,"spectral_dead");
assert.equal(M.capacity(st,"npc","spectral_dead",{arcana:10}),0);
assert.equal(M.capacity(st,"npc","skeleton",{arcana:10}),0);
assert.equal(M.capacity(st,"hero","spectral_dead",{arcana:10}),2);
assert.equal(M.followers(st).length,2);
const expiry=a.expiresAt;
a.hp=7;M.sync(st,[a,b]);assert.equal(M.list(st)[0].hp,7);assert.equal(M.list(st)[0].maxHp,34);assert.equal(M.list(st)[0].expiresAt,expiry);
const loaded=JSON.parse(JSON.stringify(st));assert.equal(M.list(loaded)[0].hp,7);assert.equal(M.list(loaded)[0].expiresAt,expiry);
st.party[0].townRun=true;assert.equal(M.followers(st).length,0);delete st.party[0].townRun;
b.hp=0;M.sync(st,[a,b]);assert.equal(M.list(st).length,1);assert.equal(M.capacity(st,"npc","spectral_dead",{arcana:10}),1);
M.shape(st.party[0],st,{id:"wolf"});assert.equal(st.party[0].wildShape.expiresAt,480+4*1440);assert.equal(M.form(st.party[0],st).id,"wolf");
st.worldTime={day:3,minutes:479};assert.equal(M.followers(st).length,1);st.worldTime.minutes=480;assert.equal(M.followers(st).length,0);assert.equal(M.form(st.party[0],st).id,"wolf");
st.worldTime={day:5,minutes:480};assert.equal(M.form(st.party[0],st),null);
for(const key of Object.keys(M.rules)){assert.ok(M.rule(key)[1]>0);assert.ok(M.capFor(key,{arcana:100,spirit:100})<=4);}
console.log("Persistent magic regression checks passed");
