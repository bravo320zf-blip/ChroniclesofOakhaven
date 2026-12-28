(function(O){
  "use strict";
  const {houses=[],events=[],traits={}}=O.SocietyData||{};
  const towns=O.NORTARIA_WORLD_GRAPH.locations.filter(l=>/^(starter_village|village|town|city|capital_city)$/.test(l.type));
  const town=id=>towns.find(l=>l.id===(id==="oakhaven"?"oakhaven_village":id));
  const house=id=>houses.find(h=>h.id===id);
  const day=s=>Math.max(1,s.worldTime?.day||1);
  const living=s=>(s.party||[]).filter(c=>c&&!c.downed&&!c.dead&&!c.townRun&&c.hp>0);
  const clamp=n=>Math.max(-100,Math.min(100,n));
  const signed=n=>(n>0?"+":"")+n;
  const rank=n=>n>=100?"Legendary":n>=75?"Honored":n>=50?"Respected":n>=25?"Friendly":n<=-100?"Enemy":n<=-75?"Hated":n<=-50?"Distrusted":n<=-25?"Suspicious":"Neutral";
  function record(s){
    return s.nortaria ||= {places:{},standing:{},decisions:{},missions:{},pairs:{},history:[],met:{},epoch:-1};
  }
  function log(s,text){
    const r=record(s);
    r.history.unshift({day:day(s),text});
    r.history.length=Math.min(r.history.length,36);
    return text;
  }
  function add(table,id,n){table[id]=clamp((table[id]||0)+n);}
  function bond(c){
    return c.fellowship ||= {trust:0,progress:0,visits:[]};
  }
  const trait=c=>traits[c.personality]||traits.Stoic||{};
  // These memories lead into the existing personal quests and their final lines.
  const backgrounds={
    Boisterous:"I sang marching songs for the company that held the pass. I still sing their names before a fight, and I’ll stand beside anyone brave enough to take the first watch.",
    Stoic:"I once left my post to carry a wounded boy home. I weigh my words carefully because his family still takes every promise I make to heart.",
    Scholarly:"My tutor drew blank spaces where whole villages stood. I travel with a pencil tucked behind my ear, determined to put those people back on the map.",
    Witty:"One joke cost me my place at court. I still send new verses to the kitchen staff, who taught me that even a duke can be laughed at.",
    Devout:"I used to tend the road shrine at dusk. I keep a candle for travelers who died far from home and say their names when no one else remembers.",
    Mercenary:"My last captain called our wages a gift. I count every coin twice because the crew back home still depends on my share.",
    Kindhearted:"I grew up in a house where an extra bowl was always set for a stranger. I remember every face we pass and will ask you to stop when someone needs us.",
    Restless:"My mother stitched a tiny door into each of my boots. I send her a sketch from every new town, and I’m usually packed before sunrise."
  };
  const values={care:"compassion",profit:"profit",duty:"duty",freedom:"independence",valor:"bravery",lore:"knowledge"};
  function profile(c,recruit){
    const t=trait(c), b=bond(c);
    const risk=leaveChance(b.trust);
    return `<section class="p-3 rounded-lg bg-stone-950 border border-stone-700 text-xs leading-relaxed text-stone-300">
      <strong class="text-amber-300">Background &amp; Bonds · ${Object.hasOwn(backgrounds,c.personality)?c.personality:"Stoic"}</strong>
      <p class="my-2">${backgrounds[c.personality]||backgrounds.Stoic}</p>
      <p>Values ${values[t.like]} · Wary of ${values[t.dislike]}</p>
      <p>Bond · ${t.goal}${recruit?"":" · Trust "+signed(b.trust)}</p>
      ${!recruit&&risk?`<strong class="text-red-400">May leave at the next settlement (${Math.round(100*risk)}%).</strong>`:""}
    </section>`;
  }
  function leaveChance(n){
    return n<=-25?Math.min(.85,.25+(-25-n)*.01):0;
  }
  function arrival(s,id){
    const r=record(s);
    if(r.currentSettlement===id)return [];
    r.currentSettlement=id;
    if(!id)return [];
    return living(s).filter(c=>{
      const risk=leaveChance(bond(c).trust);
      return risk>0 && Math.random()<risk;
    });
  }

  // Authors can specify trustValue to override the default reading of a choice.
  function questValue(ch){
    if(Object.hasOwn(values,ch.trustValue))return ch.trustValue;
    const words=[ch.t,ch.reqSkill,ch.check?.skill,ch.reqSpell].join(" ");
    for(const [value,pattern] of [
      ["profit",/\b(steal|loot|rob|bribe|sell|demand|bargain|pocket|extort|plunder|betray|keep the|take the gold)\b/i],
      ["care",/\b(spare|rescue|help|heal|save|mercy|protect|share|comfort|donate|aid|give|persuasion|negotiate)\b/i],
      ["freedom",/\b(free|release|escape|flee|sneak|hide|stealth|deception|slip|ignore|refuse|abandon|retreat|leave)\b/i],
      ["lore",/\b(read|study|inspect|investigate|search|examine|ask|listen|lore|arcana|perception|decipher|explore)\b/i],
      ["valor",/\b(fight|attack|strike|charge|slay|kill|challenge|confront|smash|athletics|force|ambush|intimidation)\b/i]
    ])if(pattern.test(words))return value;
    return "duty";
  }
  function questDecision(s,ch,page){
    const adv=s.activeAdv;
    if(!adv||!page?.choices?.includes(ch)||!living(s).length)return;
    if(page.choices.length===1&&!ch.trustValue&&!ch.check&&!ch.reqSkill&&!ch.onChoose&&!ch.luck)return;
    // Returning through a page must not farm trust.
    const seen=adv.trustChoices||={};
    const key=adv.page+"/"+page.choices.indexOf(ch);
    if(seen[key])return;
    seen[key]=true;
    const value=questValue(ch);
    return log(s,"Quest · "+ch.t+" ("+values[value]+") · Trust"+react(s,value,true));
  }
  function pairs(s){
    const list=living(s);
    return list.flatMap((a,i)=>list.slice(i+1).map(b=>({a,b,key:JSON.stringify([a.id,b.id].sort())})));
  }
  function react(s,value,quest=false){
    const responses=new Map(), messages=[];
    for(const c of living(s)){
      const {like,dislike}=trait(c),delta=value===like?6:value===dislike?-4:quest?1:0;
      responses.set(c,delta);
      if(!delta)continue;
      const b=bond(c);
      b.trust=clamp(b.trust+delta);
      messages.push(c.name+" "+signed(delta)+(leaveChance(b.trust)?" (may leave)":""));
    }
    const links=record(s).pairs;
    for(const {a,b,key} of pairs(s)){
      const product=responses.get(a)*responses.get(b);
      if(product)add(links,key,product>0?5:-7);
    }
    return messages.length?" · "+messages.join(", "):"";
  }
  function progress(s,kind,place){
    for(const c of living(s)){
      const b=bond(c),t=trait(c);
      if(!b.talked||b.done||kind!==t.kind||b.progress>=t.count)continue;
      if(kind==="visit"){
        if(!place||b.visits.includes(place))continue;
        b.visits.push(place);
      }
      if(++b.progress===t.count)log(s,c.name+" is ready to finish a personal story.");
    }
  }
  function talk(s,c,index){
    if(!living(s).includes(c))return;
    const b=bond(c),t=trait(c);
    if(!b.talked&&(index===0||index===1)){
      b.talked=true;
      b.answer=index;
      b.trust=clamp(b.trust+(index===0?10:-3));
      return log(s,c.name+" · "+t.replies[index]+" ("+(index===0?"+10":"−3")+" trust)");
    }
    if(index===2&&!b.done&&b.progress>=t.count){
      b.done=true;
      b.trust=clamp(b.trust+20);
      return log(s,c.name+" · "+t.ending+" (+20 trust)");
    }
  }
  function victory(s,derived){
    O.WorldSagas?.signal(s,"battle");
    progress(s,"battle");
    const friends=new Set(),links=record(s).pairs;
    for(const {a,b,key} of pairs(s)){
      add(links,key,1);
      if(links[key]>=10){friends.add(a);friends.add(b);}
    }
    for(const c of living(s)){
      const b=bond(c);
      b.trust=clamp(b.trust+1);
      const heal=(b.trust>=25?2:0)+(friends.has(c)?1:0);
      if(heal&&derived){
        const cap=derived(c)?.maxHp;
        if(cap>c.hp)c.hp=Math.min(cap,c.hp+heal);
      }
    }
  }

  // Rotate five cohorts every six days. No real time, rerolls or timers on load.
  function news(s){
    const account=O.WorldHistory?.view().world;
    const epoch=Math.floor(((account?.day||day(s))-1)/6), r=account||record(s);
    if(!account&&epoch!==r.epoch){
      r.epoch=epoch;
      r.decisions={};
    }
    return towns.flatMap((loc,i)=>{
      if(i%5!==epoch%5)return [];
      const e=events[(Math.floor(i/5)*3+epoch+2*Math.floor(epoch/5))%events.length];
      return [{...e,loc,epoch,end:epoch*6+6,decision:r.decisions[loc.id]}];
    });
  }
  const reliefCost=s=>(O.WorldSagas?.law(2)===0?5:15)+Math.min(35,Math.max(1,s.level||1)*2);
  const audience=(place,h)=>town(place)&&(town(place).id===h.home||O.WorldSagas?.law(2)===1);
  function resolve(s,event,choice,place,skill){
    const loc=town(place);
    const e=news(s).find(x=>x.loc===loc&&x.epoch===event.epoch&&event.loc===loc);
    if(!e||e.decision||!["help","expert","exploit"].includes(choice))return;
    const cost=reliefCost(s);
    if((choice==="expert"&&!skill(e.skill))||(choice==="help"&&!(s.gold>=cost)))return;
    const r=record(s),bad=choice==="exploit";
    if(O.WorldSagas&&!O.WorldSagas.respond(s,e,choice))return;
    if(!O.WorldSagas)r.decisions[loc.id]=choice;
    const money=bad?cost+10:choice==="help"?-cost:0;
    s.gold+=money;
    add(r.places,loc.id,bad?-20:15);
    add(r.standing,e.house,bad?-12:12);
    if(bad)add(r.standing,house(e.house).rival,5);
    else progress(s,"aid");
    return log(s,loc.name+" · "+e[choice]+" · "+signed(money)+" GP · "+signed(bad?-20:15)+" local"+react(s,bad?"profit":"care",true));
  }
  function market(s,id){
    const loc=town(id);
    if(!loc)return {pct:0,note:""};
    const r=record(s),n=r.places[loc.id]||0;
    const event=news(s).find(e=>e.loc===loc);
    const local=-Math.trunc(n/25)*(n<0?4:3);
    const guild=-Math.trunc((r.standing.trade||0)/25);
    const patron=houses.find(h=>h.home===loc.id&&h.id!=="trade");
    const patronage=patron?-Math.trunc((r.standing[patron.id]||0)/25)*2:0;
    const change=!event?0:event.decision==="exploit"?18:event.decision?-12:event.price;
    const inherited=O.WorldSagas?.impact(loc.id).price||0;
    const pct=Math.max(-22,Math.min(35,local+guild+patronage+change+inherited));
    return {pct,note:[rank(n)+" ("+signed(n)+")",event?.title,inherited?"Legacy "+signed(inherited)+"%":"","Market "+signed(pct)+"%"].filter(Boolean).join(" · ")};
  }
  function deed(s,id,kind,quest){
    const loc=town(id),r=record(s);
    if(!loc)return;
    const [gain,faction,label]={
      rescue:[8,"trade","Caravan rescued"],guard:[8,"watch","Guard rescued"],
      quest:[6,houses.find(h=>h.quest===quest?.id)?.id,quest?.title||"Quest"]
    }[kind];
    O.WorldSagas?.deed(s,loc.id,kind,label,quest?.id);
    add(r.places,loc.id,gain);
    if(faction)add(r.standing,faction,kind==="quest"?8:6);

    if(kind==="quest")progress(s,"quest");
    if(kind==="guard"||kind==="rescue")progress(s,"aid");
    return log(s,label+" · "+loc.name+" "+signed(gain)+(faction?" · "+house(faction).name+" +"+(kind==="quest"?8:6):"")+
      (kind==="quest"?"":react(s,kind==="guard"?"duty":"care")));
  }
  function commission(s,h,place,action,adv,discover){
    if(!houses.includes(h)||!audience(place,h)||!adv||adv.id!==h.quest)return;
    const r=record(s);
    if(action==="accept"&&!r.missions[h.id]){
      if(adv.reqQuest&&!s.completedQuests?.[adv.reqQuest])return;
      r.missions[h.id]="accepted";
      if(!s.completedQuests?.[h.quest])discover(h.quest,h.leader);
      return log(s,h.leader+" requests your account of "+adv.title+".");
    }
    if(r.missions[h.id]!=="accepted"||!s.completedQuests?.[h.quest]||![0,1].includes(action))return;
    O.WorldSagas?.deed(s,h.home,"commission",h.options[action][0],h.id);
    r.missions[h.id]=action===0?"first":"second";
    add(r.standing,h.id,30);
    add(r.standing,h.rival,-10);
    add(r.places,h.home,12);
    s.gold+=35;
    return log(s,h.options[action][0]+" · 35 GP · "+h.name+" +30 · "+house(h.rival).name+" −10"+react(s,h.options[action][1],true));
  }
  function visit(s,id){
    const loc=town(id);
    if(!loc)return;
    O.WorldSagas?.signal(s,"visit",loc.id);
    progress(s,"visit",loc.id);
    const e=news(s).find(x=>x.loc===loc);
    const r=record(s);
    if(e&&!e.decision&&r.lastNotice?.[loc.id]!==e.epoch){
      (r.lastNotice||={})[loc.id]=e.epoch;
      return e.title+" in "+loc.name+" · Journal → Nortaria";
    }
  }
  // Every village has a way to rebuild trust, even outside the event rotation.
  function service(s,place){
    const loc=town(place),r=record(s);
    if(!loc||r.serviceDay===day(s)||!(s.gold>=12))return;
    if(O.WorldSagas&&!O.WorldSagas.kitchen(s,loc.id))return;
    r.serviceDay=day(s);
    s.gold-=12;
    add(r.places,loc.id,5);
    progress(s,"aid");
    return log(s,"Supplied the public kitchen in "+loc.name+" · −12 GP · +5 local"+react(s,"care"));
  }
  function destination(s,h){
    const loc=town(h.home);
    const options=towns.filter(t=>t.id!==loc.id&&(t.biome===loc.biome||
        (h.id==="hand"&&t.biome==="frostbound_marches")||
        (h.id==="blade"&&t.id==="aetheris")||(h.id==="green"&&t.id==="blackwater")||
        (h.id==="trade"&&t.id==="ironhammer_citadel")||(h.id==="ash"&&t.id==="sylvanor")||
        (h.id==="star"&&t.id==="greyhaven_port")));
    return options[(record(s).sent||0)%options.length];
  }
  function relay(s,place,h){
    const loc=town(place),r=record(s);
    if(!loc)return;
    if(!r.letter&&houses.includes(h)&&h.home===loc.id&&r.postDay!==day(s)){
      r.met[h.id]=true;
      const target=destination(s,h);
      r.letter={to:target.id,from:h.id};
      return log(s,h.leader+" entrusted you with a dispatch for "+target.name+".");
    }
    if(!r.letter||h)return;
    const sender=house(r.letter.from);
    if(r.letter.to!==loc.id)return;
    r.sent=(r.sent||0)+1;
    r.letter=null;
    r.postDay=day(s);
    add(r.places,loc.id,8);
    add(r.standing,sender.id,12);
    const pay=(r.standing[sender.id]>=50?35:20)+(O.WorldSagas?.impact(loc.id).pay||0);
    O.WorldSagas?.deed(s,loc.id,"delivery","Dispatch from "+sender.leader,sender.id);
    s.gold+=pay;
    return log(s,"Dispatch delivered · "+loc.name+" +8 · "+sender.name+" +12 · "+pay+" GP"+react(s,"duty"));
  }
  function envoy(def){
    const h=houses.find(a=>a.home===def.marketLocation?.id);
    if(!h||def.npcs.some(n=>n.id==="envoy_"+h.id))return;
    const taken=[def.spawn,...def.npcs.flatMap(n=>n.waypoints),...def.wanderers.flatMap(w=>w.stops)];
    const near=(p,q)=>Math.abs(p.x-q.x)+Math.abs(p.y-q.y);
    const queue=[def.spawn],seen=new Set();
    for(const p of queue){
      if(seen.has(p.x+","+p.y))continue;
      seen.add(p.x+","+p.y);
      const adj=[[1,0],[0,-1],[-1,0],[0,1]].map(([dx,dy])=>({x:p.x+dx,y:p.y+dy})).filter(t=>def.grid[t.y]?.[t.x]===".");
      queue.push(...adj);
      if(adj.length<3||near(def.spawn,p)<3||taken.some(q=>!near(p,q)))continue;
      def.npcs.push({id:"envoy_"+h.id,name:h.leader,role:"Envoy",tokenImg:h.art,icon:"✦",color:"#285453",accent:"#efd189",
        action:{type:"envoy",house:h.id},waypoints:[p],speed:0,barks:[h.motto]});
      break;
    }
  }
  O.Society={profile,arrival,questDecision,audience,reliefCost,react,destination,service,relay,towns,town,house,day,living,record,rank,signed,bond,trait,pairs,progress,talk,victory,news,resolve,market,deed,commission,visit,envoy};
})(window.OAKHAVEN);
