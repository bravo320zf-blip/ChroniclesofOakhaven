(function(O){
  "use strict";
  const H=O.WorldHistory,S=O.Society,{books,chapters}=O.Sagas;
  const name=s=>String(s.name||"Traveler").slice(0,54);
  const now=()=>H.view().world;
  const clamp=n=>Math.max(-6,Math.min(6,n));
  function remember(w,s,text,place){
    const hero=name(s);
    w.log.unshift({day:w.day,hero,text,place});
    w.log.length=Math.min(w.log.length,72);
    if(!w.heroes.includes(hero)&&w.heroes.length<100)w.heroes.push(hero);
  }
  function evidence(w,s,kind,id,spoken=false){
    let changed=false;
    for(const task of [w.active,w.job]){
      if(!task||task.ready)continue;
      // Walking through a town or paying a menu fee cannot replace a conversation.
      if(spoken && task!==w.active)continue;
      if(!spoken && task===w.active && (kind==="visit"||kind==="aid"))continue;
      const [type,arg]=task.goal.split(":");
      if(kind!==type||((type==="visit"||type==="quest")&&arg!==id))continue;
      if(type==="aid"&&task.place!==id)continue;
      task.steps++;
      if(!task.contributors.includes(name(s)))task.contributors.push(name(s));
      task.ready=task.steps>=(type==="battle"?Number(arg):1);
      if(task.ready)remember(w,s,"Evidence secured for "+task.title,task.place);
      changed=true;
    }
    return changed;
  }
  function testify(s,place,index,rev){
    return H.commit(w=>{
      if(w.rev!==rev||w.choices.length!==index||!w.active)return false;
      const [kind,to]=w.active.goal.split(":");
      if(kind==="visit"?to!==place:kind!=="aid"||place!==w.active.place)return false;
      return evidence(w,s,kind,place,true);
    });
  }
  function signal(s,kind,id){
    const w=now();
    if(![w.active,w.job].some(t=>t&&!t.ready&&t.goal.split(":")[0]===kind))return;
    if(kind==="visit"&&![w.active,w.job].some(t=>t&&!t.ready&&t.goal==="visit:"+id))return;
    return H.commit(next=>evidence(next,s,kind,id));
  }
  function deed(s,place,kind,description,id){
    if(!S.town(place))return;
    H.commit(w=>{
      if(kind==="quest")evidence(w,s,"quest",id);
      if(["rescue","guard","aid"].includes(kind))evidence(w,s,"aid",place);
      if(kind==="commission"||kind==="delivery")w.routes[place]=clamp((w.routes[place]||0)+1);
      if(kind==="guard"||kind==="rescue")w.works[place]=clamp((w.works[place]||0)+1);
      remember(w,s,description,place);
      const entry={hero:name(s),place,kind,description};
      w.deeds.unshift(entry);
      w.deeds.length=Math.min(24,w.deeds.length);
      return true;
    });
  }
  function kitchen(s,id){
    return H.commit(w=>{
      if(w.lastKitchen===w.day)return false;
      evidence(w,s,"aid",id);
      w.lastKitchen=w.day;
      remember(w,s,"Supplied the public kitchen",id);
      return true;
    });
  }
  function respond(s,e,choice){
    return H.commit(w=>{
      if(w.decisions[e.loc.id]||e.epoch!==Math.floor((w.day-1)/6))return false;
      w.decisions[e.loc.id]=choice;
      const bad=choice==="exploit";
      if(!bad)evidence(w,s,"aid",e.loc.id);
      w.works[e.loc.id]=clamp((w.works[e.loc.id]||0)+(bad?-1:1));
      const description=e.title+" · "+e[choice];
      remember(w,s,description,e.loc.id);
      w.deeds.unshift({hero:name(s),place:e.loc.id,kind:bad?"harm":"aid",description});
      w.deeds.length=Math.min(24,w.deeds.length);
      return true;
    });
  }
  function summary(w,i){
    const pick=w.choices[i],ch=chapters[i];
    return pick&&{...pick,...ch,ending:ch.paths[pick.pick]};
  }
  const goalText=(goal,quests)=>{
    const [kind,arg]=goal.split(":");
    if(kind==="visit")return "Collect testimony in "+S.town(arg).name+". Visit its market or streets.";
    if(kind==="quest")return "Bring an account of "+(quests[arg]?.title||arg)+". A prior victory counts.";
    if(kind==="battle")return "Win "+arg+" battles after accepting. Victories anywhere count toward the escort.";
    return "Help here. Fund the public kitchen or resolve a local event in News, or rescue a nearby traveler.";
  };
  const issues=[
    ["A petition at dawn","A witness is willing to speak, but only on familiar ground.","visit","Open a hearing","Protect the witness"],
    ["The price of safe passage","A porter puts a broken spearhead on the table. Nobody will walk the last stretch without an escort.","battle","Stand a public watch","Hire a permanent escort"],
    ["Room by the fire","The petitioners have been sleeping on the steps. Until they can eat and rest, nobody will sign.","aid","Organize a common meal","Put the guild in charge of provisions"],
    ["The second witness","The first report has been challenged. A former clerk still has a signed copy.","visit","Release the original","Publish a certified account"],
    ["Letters under guard","Three messages have disappeared on the road. The next packet must get through.","battle","Send volunteer riders","Charter a courier company"],
    ["In the debtors’ yard","A family has offered to work off the cost in shifts. The youngest bidder is seven.","aid","Cancel the debt","Buy out the contract"]
  ];
  // A petition draws a specific unresolved thread from the chosen ending. Once
  // accepted it keeps its original witnesses, even if another hero changes the town.
  function petition(w){
    if(w.job)return w.job;
    if(!w.choices.length)return null;
    const n=w.serial,last=w.choices.length-1;
    const index=n===0?0:(w.nextThread??last)%w.choices.length;
    const c=summary(w,index),t=S.town(c.place),scar=(w.works[t.id]||0)<0;
    const related=w.deeds.find(x=>x.place===c.place);
    const event=S.news({worldTime:{day:w.day}}).find(e=>e.loc===t&&!e.decision);
    const leads=S.towns.filter(a=>a.biome===t.biome&&a!==t);
    const witness=leads[(index+n+c.pick)%leads.length];
    const selected=scar?2:event&&event.price>=12?1:(n+index*3+c.pick+(w.routes[t.id]||0)+12)%issues.length;
    const [title,request,mode,left,right]=issues[selected];
    const goal=mode==="visit"?"visit:"+witness.id:mode==="battle"?"battle:"+(2+n%3):"aid";
    const cause=scar?"A shortage has reopened the case. ":event?event.title+" has brought the matter before the council. ":"";
    return {source:index,place:t.id,patron:c.patron,title:title+" · "+t.name,goal,
      request:c.hero+" helped decide “"+c.ending[0]+"”. "+c.ending[2]+" "+cause+request,
      echo:related?related.hero+" is remembered here for “"+related.description+"”.":"",
      options:[left,right],steps:0,contributors:[],ready:false};
  }
  function start(s,place,side,revision){
    const loc=S.town(place);
    return H.commit(w=>{
      if(w.rev!==revision||!loc||w[side?"job":"active"])return false;
      const c=side?petition(w):chapters[w.choices.length];
      if(!c||loc.id!==c.place)return false;
      const task={title:c.title,goal:c.goal,place:c.place,steps:0,ready:false,initiator:name(s),contributors:[]};
      w[side?"job":"active"]=side?{...c,...task}:task;
      remember(w,s,"Opened "+c.title,c.place);
      const [type,id]=task.goal.split(":");
      if(type==="quest"&&Object.hasOwn(s.completedQuests||{},id))evidence(w,s,type,id);
      return true;
    });
  }
  function finish(s,place,side,pick,rev){
    const loc=S.town(place);
    if(![0,1].includes(pick)||!loc)return;
    let label,patron,title;
    const ok=H.commit(w=>{
      const task=w[side?"job":"active"];
      if(w.rev!==rev||!task?.ready||loc.id!==task.place)return false;
      const i=w.choices.length,c=side?task:chapters[i];
      label=side?task.options[pick]:c.paths[pick][0];
      patron=c.patron;title=c.title;
      if(!side){
        w.choices.push({hero:name(s),day:w.day,pick,initiator:task.initiator,contributors:task.contributors});
        w.active=null;
        if(!w.job)w.nextThread=i;
      }else{
        w.job=null;
        w.serial++;
        w.nextThread=(task.source+1+pick+Math.floor(w.serial/w.choices.length))%w.choices.length;
      }
      const map=pick?w.routes:w.works;
      map[loc.id]=clamp((map[loc.id]||0)+(side?1:2));
      remember(w,s,task.title+" · "+label,loc.id);
      return true;
    });
    if(!ok)return;
    const r=S.record(s);
    r.standing[patron]=Math.min(100,(r.standing[patron]||0)+(side?4:10));
    r.places[loc.id]=Math.min(100,(r.places[loc.id]||0)+(side?3:8));
    const pay=side?18:40;
    s.gold=(s.gold||0)+pay;
    S.progress(s,"quest");
    const changes=S.react(s,pick?"duty":"care");
    const result=label+" · "+pay+" GP · "+S.house(patron).name+" +"+(side?4:10)+changes;
    if(side)return result;
    const comments=S.living(s).map(c=>O.SagaStreets.response(c,pick)).filter(Boolean);
    if(comments.length){
      r.history.unshift({day:S.day(s),text:[title,label,...comments].join(" • ")});
      r.history.length=Math.min(r.history.length,36);
    }
    return [result,...comments].join("\n");
  }
  const charters=[
    ["Free passage · ordinary trail legs take 35 instead of 45 minutes.","Road trust · successful guard and merchant rescues earn 12 extra GP."],
    ["Listening tide · short rests restore 3 extra HP to each active traveler.","Shore singers · short rests restore up to 3 MP to each active traveler."],
    ["Open tables · event relief costs 10 GP less.","Traveling court · accept and report faction commissions from any town."]
  ];
  function law(volume){return now().choices[volume*10+9]?.pick;}
  function impact(id,w=now()){
    const loc=S.town(id);
    if(!loc)return {price:0,pay:0};
    const local=w.works[loc.id]||0,routes=w.routes[loc.id]||0;
    const acts=[9,19,29].map(i=>w.choices[i]).filter(Boolean);
    return {price:-local-acts.filter(c=>!c.pick).length,pay:routes*2+acts.filter(c=>c.pick).length*3};
  }
  function memory(id){
    const t=S.town(id),w=now();
    if(!t)return "";
    const recent=w.log.find(e=>e.place===t.id);
    const i=chapters.findLastIndex((c,j)=>c.place===t.id&&w.choices[j]);
    if(i!==-1){
      const c=summary(w,i);
      return c.hero+" · "+c.ending[1];
    }
    return recent?recent.hero+" · "+recent.text:"";
  }
  O.WorldSagas={law,charters,kitchen,start,finish,testify,signal,respond,deed,summary,petition,goalText,impact,memory,books,chapters};
})(window.OAKHAVEN);
