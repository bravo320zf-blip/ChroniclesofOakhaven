// Exercise both cloud writers with a delayed, versioned in-memory document.
const assert = require("node:assert/strict");
const pause = () => new Promise(resolve => setImmediate(resolve));
const store = new Map();
global.window = global;
global.document = {getElementById:()=>null};
global.localStorage = {getItem:k=>store.get(k)??null, setItem:(k,v)=>store.set(k,v)};
global.OAKHAVEN = {Sagas:{chapters:[]}};
global.OAKHAVEN_FIREBASE_CONFIG = {projectId:"mock",apiKey:"mock",authDomain:"mock"};
let login, busy=false, collisions=0, rejectNext=false;
const writes=[];
const snap={exists:false};
const db={
  collection:()=>({doc:uid=>({collection:()=>({doc:()=>({
    get:async()=>snap,
    set:async(payload,options)=>{
      if(busy)collisions++;
      assert.equal(options.merge,true);
      if(rejectNext){rejectNext=false;throw Error("simulated offline");}
      writes.push([uid,JSON.parse(payload.slotsJson)[0]?.name]);
      await pause();
    }
  })})})}),
  async runTransaction(fn){
    busy=true;
    try {
      return await fn({get:async()=>{await pause();return snap;},set:(_,value)=>{assert.ok(value.worldJson);}});
    } finally {busy=false;}
  }
};
global.firebase={apps:[{}],auth:()=>({onAuthStateChanged:fn=>{login=fn}}),firestore:()=>db};
require("../js/world_history.js");
require("../js/cloud_save.js");
const push=name=>OAKHAVEN_CLOUD.pushSlotsToCloud([{name}],{});
(async()=>{
  await login({uid:"a"});await pause();await pause();
  OAKHAVEN.WorldHistory.advance(1);
  await Promise.all([push("first"),push("second"),push("latest")]);
  assert.equal(collisions,0);
  assert.deepEqual(writes,[["a","latest"]]);
  assert.equal(OAKHAVEN.WorldHistory.view().world.day,2);
  rejectNext=true;
  const log=console.error;
  let errors=0;
  try {console.error=()=>errors++;await push("fail");} finally {console.error=log;}
  assert.equal(errors,1);
  await push("retry");
  OAKHAVEN.WorldHistory.advance(1);
  const stale=push("obsolete");
  await login({uid:"b"});await stale;
  await push("new account");
  assert.deepEqual(writes,[["a","latest"],["a","retry"],["b","new account"]]);
  assert.equal(collisions,0);
  console.log("Save contention, bursts, failure recovery and account changes passed");
})().catch(e=>{console.error(e);process.exitCode=1});
