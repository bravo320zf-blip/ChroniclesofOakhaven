// One chronicle per Firebase uid, independent of character slots and the shared vault.
// A local guest world is never silently copied into another player's account.
(function(O){
  "use strict";
  const prefix="oak_nortaria_world_v1:";
  const token=()=>Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
  const empty=()=>({v:1,rev:"",day:1,choices:[],active:null,job:null,decisions:{},deeds:[],
    serial:0,works:{},routes:{},log:[],heroes:[],lastKitchen:0});
  let key=prefix+"guest",ref=null,db=null,owner=0,saving=false,queued=false;
  let status="",blocked=false,base="",dirty=false,world=empty();
  function read(raw){
    const w=JSON.parse(raw);
    if(w?.v!==1||!Array.isArray(w.choices)||!Array.isArray(w.log)||!Number.isSafeInteger(w.day)||
       w.choices.length>O.Sagas.chapters.length||w.choices.some(c=>![0,1].includes(c.pick)))throw Error("Unsupported world history");
    return {...empty(),...w};
  }
  function load(){
    base="";world=empty();dirty=false;blocked=false;
    try{
      const raw=localStorage.getItem(key);
      if(raw){
        const save=JSON.parse(raw);
        world=read(JSON.stringify(save.world));
        base=save.base||"";
        dirty=world.rev!==base;
      }
    }catch(e){blocked=true;status="Cannot read this world. Changes paused to protect the original.";return;}
    status=ref?"Checking cloud history…":"Local world · sign in for an account world";
  }
  function store(w,b){
    localStorage.setItem(key,JSON.stringify({world:w,base:b}));
  }
  let enqueue = work => work();
  function flush(){
    if(!ref||blocked)return;
    if(saving){queued=true;return;}
    const session=owner,doc=ref,pending=dirty,copy=JSON.stringify(world),expected=base;
    saving=true;
    if(O.WorldHistory.statusLine?.isConnected)O.WorldHistory.statusLine.textContent="Syncing world…";
    status="Syncing world…";
    enqueue(() => db.runTransaction(async tx=>{
      const snap=await tx.get(doc);
      if(session!==owner)return;
      const text=snap.exists?snap.data()?.worldJson:null;
      const cloud=text?read(text):empty();
      if(pending&&cloud.rev===expected){
        tx.set(doc,{worldJson:copy},{merge:true});
        return {rev:JSON.parse(copy).rev};
      }
      return {cloud};
    })).then(result=>{
      if(session!==owner||!result)return;
      if(result.cloud){
        const cloud=result.cloud;
        if(!cloud.rev&&base){
          status="Cloud history missing. Local history retained.";
          return;
        }
        if(cloud.rev!==base&&cloud.rev!==world.rev&&dirty){
          // Concurrent conflicting histories cannot safely be spliced. Preserve both.
          localStorage.setItem(key+":alternate:"+world.rev,JSON.stringify(world));
          status="Another device changed the world. Cloud history restored. Local alternate archived on this device.";
          queued=false;
          world=cloud;
        }else if(!dirty||cloud.rev===world.rev){
          world=cloud;
          status="Account world · synced";
        }
        base=cloud.rev;
      }else{
        base=result.rev;
        status="Account world · synced";
      }
      dirty=base!==world.rev;
      store(world,base);
    }).catch(e=>{
      if(session===owner){
        status="Cloud unavailable · saved on this device. Retry from World.";
        console.warn("Nortaria history sync",e);
      }
    }).finally(()=>{
      if(session!==owner)return;
      if(O.WorldHistory.statusLine?.isConnected)O.WorldHistory.statusLine.textContent=status;
      saving=false;
      if(queued){queued=false;flush();}
    });
  }
  function connect(uid,database,queue){
    enqueue=queue || (work => work());
    owner++;saving=false;queued=false;
    key=prefix+(uid?"user:"+uid:"guest");
    db=database;
    ref=uid?db.collection("users").doc(uid).collection("saves").doc("slots"):null;
    load();
    if(ref)flush();
  }
  function commit(fn){
    if(blocked)return false;
    try{
      const saved=localStorage.getItem(key);
      if(saved&&JSON.parse(saved).world.rev!==world.rev){
        status="Another tab updated this world. Reopen World to continue.";
        load();return false;
      }
      const next=JSON.parse(JSON.stringify(world));
      if(!fn(next))return false;
      next.rev=token();
      store(next,ref?base:next.rev);
      world=next;dirty=!!ref;
      if(ref)flush();else base=next.rev;
      return true;
    }catch(e){status="World change failed. Check free storage and reload.";console.warn(e);return false;}
  }
  function importGuest(){
    if(!ref||saving||world.rev||status!=="Account world · synced")return false;
    const guest=localStorage.getItem(prefix+"guest");
    if(!guest)return false;
    const copy=read(JSON.stringify(JSON.parse(guest).world));
    return commit(w=>Object.assign(w,copy));
  }
  function advance(days){
    if(days>0)commit(w=>{
      const old=Math.floor((w.day-1)/6);
      w.day+=days;
      if(old!==Math.floor((w.day-1)/6))w.decisions={};
      return true;
    });
  }
  function view(){
    let canImport=false;
    try{canImport=!!(ref&&!world.rev&&status==="Account world · synced"&&localStorage.getItem(prefix+"guest"));}catch{}
    return {world,status,key,canImport,online:!!ref};
  }
  load();
  O.WorldHistory={view,connect,commit,advance,flush,importGuest};
})(window.OAKHAVEN);
