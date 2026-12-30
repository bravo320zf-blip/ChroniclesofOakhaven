(function(O){
  "use strict";
  const S=O.Society,{houses=[]}=O.SocietyData||{};
  function open(ctx,initial="News",envoy){
    const s=ctx.state,r=S.record(s);
    const dialog=document.getElementById("nortaria-book");
    if(dialog.open)return;
    dialog.onkeydown=e=>e.stopPropagation();
    let tab=initial,focus=envoy,page=0,message="";
    function el(parent,tag,text,css){
      const node=document.createElement(tag);
      if(text!=null)node.textContent=text;
      if(css)node.className=css;
      parent.append(node);
      return node;
    }
    function button(parent,text,fn,disabled=false){
      const b=el(parent,"button",text);
      b.type="button";
      b.disabled=disabled;
      b.onclick=fn;
      return b;
    }
    function change(fn){
      if(!dialog.open||!ctx.valid())return dialog.close();
      const result=fn();
      if(!result)return;
      message=result;
      ctx.persist();
      render(tab!=="World");
    }
    function go(name,id){
      ctx.witness=null;
      tab=name;focus=id;message="";
      render();
    }
    function render(keep=false){
      const loc=S.town(ctx.place()),d=S.day(s);
      const history=O.WorldHistory.view(),w=history.world;
      const previous=keep?dialog.querySelector("main")?.scrollTop:0;
      dialog.replaceChildren();
      const head=el(dialog,"header");
      const visit=ctx.witness && tab==="World" && ctx.witness.c.place===loc?.id &&
        ctx.witness.key===history.key+":"+ctx.witness.index && [0,1].includes(w.choices.length-ctx.witness.index);
      el(head,"strong",visit?ctx.witness.who:"Nortaria");
      el(head,"small","Day "+d+" · "+(loc?.name||"On the road")+" · "+s.gold+" GP");
      button(head,"Close",()=>dialog.close());
      const nav=el(dialog,"nav");
      if(visit)button(nav,"Open world journal",()=>go("World"));
      else for(const name of ["World","News","Factions","Company","History","Story"]){
        const b=button(nav,name,()=>go(name));
        if(name===tab)b.setAttribute("aria-current","page");
      }
      if(message)el(dialog,"aside",message).setAttribute("role","status");
      const body=el(dialog,"main");
      const card=(title,sub,art)=>{
        const a=el(body,"section");
        if(art){const img=el(a,"img");img.alt="";img.src=art;}
        el(a,"h3",title);
        if(sub)el(a,"small",sub);
        return a;
      };
      const p=(a,t)=>el(a,"p",t);
      const score=n=>S.rank(n||0)+" "+S.signed(n||0);
      const act=(box,label,fn,no)=>button(box,label,()=>change(fn),no);
      function dispatch(a){
        if(!r.letter)return;
        const to=S.town(r.letter.to);
        p(a,S.house(r.letter.from).leader+"’s sealed dispatch · Deliver in "+to.name+" through this journal.");
        if(loc===to)act(a,"Deliver dispatch",()=>S.relay(s,ctx.place()));
      }
      if(tab==="World"){
        O.WorldJournal.render({ctx,history,body,visit,card,el,p,button,act,go,refresh:()=>render(true),show:(m)=>{message=m;render(true);}});
      }
      if(tab==="News"){
        const list=S.news(s).sort((a,b)=>Number(b.loc===loc)-Number(a.loc===loc));
        const home=card(loc?.name||"Road reports",loc?S.market(s,loc.id).note:"Visit a settlement to intervene.");
        if(loc){
          const remembered=O.WorldSagas.memory(loc.id);
          if(remembered)p(home,remembered);
        }
        dispatch(home);
        const h=houses.find(h=>h.home===loc?.id);
        if(h)button(home,"Meet "+h.leader,()=>go("Factions",h.id));
        const served=w.lastKitchen===w.day||r.serviceDay===d;
        if(loc)act(home,served?"Kitchen funded today":"Fund a kitchen · 12 GP · +5 local",()=>S.service(s,ctx.place()),served||s.gold<12);
        p(home,"World day "+w.day+". Reports change every six days. Local prices reflect the event until it ends, even if you pass it by.");
        for(const e of list){
          const here=e.loc===loc,bad=e.decision==="exploit",f=S.house(e.house);
          const a=card(e.title,e.loc.name+" · through day "+e.end+" · "+f.name);
          p(a,!e.decision?e.text:bad?"Word of your deal has spread. Traders are charging a premium.":e.after);
          el(a,"small",S.market(s,e.loc.id).note);
          if(here&&!e.decision){
            const cost=S.reliefCost(s);
            const choose=k=>S.resolve(s,e,k,ctx.place(),ctx.skill);
            p(a,"Aid earns +15 local and +12 faction. Taking advantage costs 20 local and 12 faction, and earns +5 with "+S.house(f.rival).name+".");
            act(a,e.help+" · "+cost+" GP",()=>choose("help"),s.gold<cost);
            act(a,e.expert+" · "+e.skill,()=>choose("expert"),!ctx.skill(e.skill));
            act(a,e.exploit+" · gain "+(cost+10)+" GP",()=>choose("exploit"));
          }
        }
        const standings=card("Settlement ledger","Every 25 standing changes prices by −3% for goodwill or +4% for distrust.");
        for(const t of S.towns)el(standings,"div",t.name+" · "+score(r.places[t.id]));
      }
      if(tab==="Factions"){
        const intro=card("Seven seals","Carry one dispatch at a time. At 50 standing, delivery pay rises from 20 to 35 GP.");
        dispatch(intro);
        p(intro,"Each 25 standing changes prices by 2% in the faction’s home, or 1% across Nortaria for the Consortium. Combined adjustments range from −22% to +35% before rounding and the resale floor.");
        const order=h=>h.id===focus?2:h.home===loc?.id?1:0;
        for(const h of [...houses].sort((a,b)=>order(b)-order(a))){
          const here=S.audience(loc?.id,h),adv=ctx.quests[h.quest],job=r.missions[h.id];
          const a=card(h.name,score(r.standing[h.id])+" · "+S.town(h.home).name,h.art);
          el(a,"b",h.leader);
          p(a,"“"+h.motto+"”");
          if(!here&&!job){p(a,"Meet at the market in "+S.town(h.home).name+".");continue;}
          if(here){
            if(r.met[h.id])p(a,r.standing[h.id]>=25?"“We kept your chair by the fire.”":r.standing[h.id]<0?"“We’ve heard what you did. Shall we start again?”":"“Back again? Good. There’s work.”");
            if(loc.id===h.home&&!r.letter&&r.postDay!==d)act(a,"Carry a dispatch to "+S.destination(s,h).name,()=>S.relay(s,ctx.place(),h));
          }
          if(!adv)continue;
          el(a,"b",adv.title+" · Level "+adv.recommendedLevel);
          const complete=s.completedQuests?.[h.quest];
          const commission=k=>{const result=S.commission(s,h,ctx.place(),k,adv,ctx.discover);if(result)r.met[h.id]=true;return result;};
          if(!job){
            p(a,h.pitch);
            act(a,complete?"Offer your eyewitness account":"Accept commission",()=>commission("accept"));
          }else if(job==="accepted"){
            p(a,!complete?"Finish the quest in your Hero Journal, then return here.":!here?"Report to "+h.leader+" in "+S.town(h.home).name+".":"Your report earns 35 GP, +12 local and +30 faction. "+S.house(h.rival).name+" loses 10. Your company will remember how you handled it.");
            if(complete&&here)h.options.forEach(([label,value],i)=>act(a,label+" · "+value,()=>commission(i)));
          }else p(a,"Recorded · "+h.options[job==="first"?0:1][0]);
        }
      }
      if(tab==="Company"){
        p(body,"Traveling companions react to your decisions. At 25 trust they recover 2 HP after a win. Friends at 10 rapport grant each other 1 more HP, once per battle.");
        if(!s.party?.length)p(body,"Recruit an adventurer at the inn to hear their story.");
        for(const c of s.party||[]){
          const b=S.bond(c),t=S.trait(c);
          const a=card(c.name,c.personality+" · Trust "+S.signed(b.trust),c.portraitSrc);
          p(a,"Values "+t.like+" · Questions "+t.dislike);
          if(!S.living(s).includes(c)){p(a,"Unavailable until they rejoin the company.");continue;}
          if(!b.talked){
            p(a,"“"+t.question+"”");
            for(const i of [0,1])act(a,t.replies[i],()=>S.talk(s,c,i));
          }else if(b.done)p(a,"“"+t.ending+"”");
          else{
            p(a,t.goal+" · "+b.progress+"/"+t.count);
            if(t.kind==="aid")p(a,"Help with an event, fund a kitchen or rescue a traveler.");
            if(b.progress>=t.count)act(a,"Hear the rest of the story",()=>S.talk(s,c,2));
          }
        }
        for(const {a,b,key} of S.pairs(s)){
          const n=r.pairs[key]||0;
          card(a.name+" & "+b.name,(n>=10?"Friends":n<=-5?"Rivals":"Fellow travelers")+" · Rapport "+S.signed(n));
        }
      }
      if(tab==="History"){
        const ledger=card("World memory","Shared across heroes · World day "+w.day);
        for(const entry of w.log)p(ledger,"Day "+entry.day+" · "+entry.hero+" · "+S.town(entry.place).name+" · "+entry.text);
        card("Personal journal",s.name);
        if(!r.history.length)p(body,"Your choices, local deeds and commissions will be recorded here.");
        for(const entry of r.history)card("Day "+entry.day,entry.text);
      }
      if(tab==="Story"){
        const book=O.WorldJournal.library(w);
        const pager=el(body,"div",null,"folio");
        const turn=i=>{page=i;render();};
        button(pager,"Previous",()=>turn(page-1),!page);
        const select=el(pager,"select");
        select.setAttribute("aria-label","Choose page");
        book.forEach((chapter,i)=>{const opt=el(select,"option",(i+1)+" · "+chapter.title);opt.selected=i===page;});
        select.onchange=()=>turn(select.selectedIndex);
        button(pager,"Next",()=>turn(page+1),page===book.length-1);
        const ch=book[page],a=card(ch.title,(ch.book||"The Eighth Bell")+" · "+(page+1)+" / "+book.length);
        a.className="leaf";
        for(const para of ch.body.split("\n\n"))p(a,para);
        if(page+1<book.length)button(a,"Turn the page →",()=>turn(page+1));
      }
      body.scrollTop=previous||0;
    }
    render();
    dialog.showModal();
  }
  O.NortariaJournal={open};
})(window.OAKHAVEN);
