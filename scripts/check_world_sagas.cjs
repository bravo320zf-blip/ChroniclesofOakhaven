// Run from project root. All storage and auth here are disposable.
const assert=require("node:assert/strict"),fs=require("node:fs");
global.window=global;
const store=new Map();
global.localStorage={getItem:key=>store.get(key)??null,setItem:(key,s)=>store.set(key,s)};
for(const file of ["js/registry","data/maps/nortaria_world_graph","data/quests/core_quests","data/quests/expansion_frontier_quests","data/maps/nortaria_society","data/eighth_bell","js/nortaria_society","data/maps/world_sagas","js/world_history","js/world_sagas","js/world_journal"])require("../"+file+".js");
const O=OAKHAVEN,H=O.WorldHistory,W=O.WorldSagas,S=O.Society;
const hero=name=>({name,party:[],level:4,worldTime:{day:1},gold:1600,completedQuests:{}});
const state=()=>H.view().world;
const one=hero("Lin"),two=hero("Kes"),three=hero("Mile");
const chapters=W.chapters;
assert.equal(new Set(chapters.map(c=>c.title)).size,30);
assert.equal(new Set(chapters.map(c=>c.place)).size,26);
function run(s,side,choice){
  const w=state(),c=side?W.petition(w):chapters[w.choices.length];
  assert(S.town(c.place));assert(S.house(c.patron));
  assert(!W.start(s,"no-town",side,w.rev));
  assert(W.start(s,c.place,side,w.rev),c.title);
  assert(!W.start(s,c.place,side,w.rev));
  const [type,arg]=c.goal.split(":");
  if(type==="battle"){
    for(let i=0;i<Number(arg);i++)S.victory(i%2?s:two);
  }else if(type==="quest"){
    assert(O.quests[arg],arg);
    S.deed(two,c.place,"quest",O.quests[arg]);
  }else if(type==="aid"){
    H.advance(1);two.worldTime.day++;
    assert(S.service(two,c.place));
  }else if(type==="visit"){
    assert(S.town(arg));
    S.visit(two,arg);
  }else throw Error(type);
  H.connect(null,null);
  const rev=state().rev;
  assert(!W.finish(three,c.place,side,choice,"stale"));
  assert(!W.finish(three,"no-town",side,choice,rev));
  assert(W.finish(three,c.place,side,choice,rev),JSON.stringify(c));
  assert(!W.finish(three,c.place,side,choice,rev));
}
for(const pick of [0,1]){
  store.clear();H.connect(null,null);
  const ev=S.news(one)[0];
  assert(S.resolve(one,ev,"help",ev.loc.id,()=>true));
  assert(!S.resolve(two,ev,"exploit",ev.loc.id,()=>true));
  assert.equal(S.news(two)[0].decision,"help");
  assert.equal(S.market(two,ev.loc.id).pct,-13);
  H.advance(6);assert.equal(S.market(two,ev.loc.id).pct,-1);
  for(let i=0;i<30;i++){
    run(one,false,pick);
    const current=state().choices.at(-1);
    assert.equal(current.initiator,"Lin");assert(current.contributors.includes("Kes"));
    assert.equal(current.hero,"Mile");assert.equal(current.pick,pick);
    const a=W.petition(state());
    assert(a.request.includes(chapters[i].paths[pick][2]),"petition follows selected future");
    run(one,true,pick);
  }
  assert.equal(W.law(0),pick);assert.equal(W.law(1),pick);assert.equal(W.law(2),pick);
  assert.equal(O.WorldJournal.library(state()).length,100);
  assert.equal(S.reliefCost(three),pick?23:13);
  assert.equal(!!S.audience("northport",S.house("green")),!!pick);
  for(let n=0;n<40;n++)run(one,true,n%2);
  assert.equal(state().serial,70);
  assert(state().log.length<=72);
  assert(JSON.stringify(state()).length<46000);
}
const saved=state().rev;
const remote=new Map();
const db={
  collection:path=>({doc:uid=>({collection:()=>({doc:()=>uid})})}),
  runTransaction:async fn=>fn({
    get:async doc=>({exists:remote.has(doc),data:()=>remote.get(doc)}),
    set:(doc,fields,opts)=>{assert(opts.merge);remote.set(doc,{...remote.get(doc),...fields})}
  })
};
const wait=()=>new Promise(r=>setImmediate(r));
(async()=>{
  remote.set("a",{slotsJson:"unrelated"});
  H.connect("a",db);await wait();
  assert(!state().rev);assert(H.view().canImport);assert(H.importGuest());await wait();
  assert(!H.importGuest());assert.equal(remote.get("a").slotsJson,"unrelated");
  H.advance(3);H.advance(2);await wait();
  const rev=state().rev;
  assert.equal(JSON.parse(remote.get("a").worldJson).rev,rev);
  H.connect("b",db);await wait();assert.equal(state().choices.length,0);
  H.advance(1);await wait();
  H.connect(null,null);assert.equal(state().rev,saved);
  store.delete("oak_nortaria_world_v1:user:a");H.connect("a",db);await wait();
  assert.equal(state().rev,rev);assert.equal(state().choices.length,30);
  const other={...state(),day:1000,rev:"concurrent"};
  remote.get("a").worldJson=JSON.stringify(other);
  H.advance(2);await wait();
  assert.equal(state().rev,"concurrent");
  assert([...store.keys()].some(k=>k.includes("alternate:")));
  H.connect("a",db);H.connect("b",db);await wait();assert.equal(state().choices.length,0);
  console.log("All 60 campaign decisions, 140 generated petitions, three-hero handoffs, 100 folios, world days, cloud merges, isolated accounts and conflict retention passed.");
})().catch(e=>{console.error(e);process.exitCode=1});
