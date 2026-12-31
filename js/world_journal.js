(function(O){
  "use strict";
  const H=O.WorldHistory,W=O.WorldSagas,S=O.Society;
  const volume=i=>W.books[Math.floor(i/10)];
  function library(w){
    const list=[...O.EighthBell];
    for(let i=0;i<w.choices.length;i++){
      const c=W.summary(w,i),book=volume(i);
      const memory=[O.SagaOpenings.memory(w,i),...O.SagaOpenings.callbacks(w,i)].filter(Boolean).join("\n\n");
      list.push({book,title:c.title,body:c.scene+(memory?"\n\n"+memory:"")},{book,title:c.source,body:c.evidence+"\n\nArchivist’s note\n"+c.note},
        {book,title:c.ending[0],body:c.hero+" · World day "+c.day+"\n\n"+c.ending[1]+"\n\n"+c.ending[2]});
    }
    return list;
  }
  function render(ui){
    const {history,ctx,card,p,button,act,go,el,show,refresh,body}=ui;
    const w=history.world,s=ctx.state,loc=S.town(ctx.place()),index=w.choices.length;
    const session=history.key,valid=()=>ctx.valid()&&H.view().key===session&&H.view().world.rev===w.rev;
    // A street conversation stays on the witness and the outcome just chosen.
    if(ui.visit){
      if(ctx.witness.index===index)caseCard(false);
      else{
        const end=W.summary(w,index-1);
        const epilogue=card(end.ending[0],ctx.witness.title);
        p(epilogue,end.ending[1]);
        p(epilogue,end.ending[2]);
        if(index%10===0){
          for(const line of O.SagaOpenings.callbacks(w,index-1))p(epilogue,line);
        }
        const next=O.SagaScenes.current(history);
        el(epilogue,"b",next?.lead||"The three chronicles are complete.");
        button(epilogue,"Read the chronicle",()=>go("Story"));
      }
      return;
    }
    const header=card("The world you inherit","World day "+w.day+" · "+index+"/30 chapters · "+w.serial+" petitions settled");
    const stateLine=el(header,"small",history.status);
    stateLine.setAttribute("role","status");
    H.statusLine=stateLine;
    if(history.online)button(header,"Sync history",()=>H.flush());
    if(history.canImport)act(header,"Copy this device’s guest history into this empty account",()=>{
      if(valid()&&H.importGuest())return "Guest world copied. Character inventories remain separate.";
      return "World changed. Check the current history.";
    });
    p(header,"All your heroes share this timeline, including Hardcore heroes. Death and slot deletion leave it intact. Companions, personal standing and gear stay with each hero.");
    if(loc){
      const bonus=W.impact(loc.id);
      el(header,"small",loc.name+" · Inherited prices "+S.signed(bonus.price)+"% · Dispatch pay +"+bonus.pay+" GP");
    }
    W.charters.forEach((pair,i)=>{if(W.law(i)!=null)p(header,pair[W.law(i)]);});
    const previous=W.summary(w,index-1);
    if(previous){
      const last=card("Previously · "+previous.ending[0],previous.hero+" · "+S.town(previous.place).name);
      p(last,previous.ending[1]);
      if(index%10===0)for(const line of O.SagaOpenings.callbacks(w,index-1))p(last,line);
    }
    function caseCard(side){
      const task=side?w.job:w.active,c=side?W.petition(w):W.chapters[index];
      if(!c)return;
      const here=c.place===loc?.id,target=S.town(c.place),h=S.house(c.patron);
      const line=side?"Petition "+(w.serial+1)+" · "+W.chapters[c.source].title:volume(index)+" · "+(index%10+1)+" of 10";
      const scene=side?null:O.SagaScenes.current(history);
      const box=card(c.title,line,side?h.art:null);
      if(scene && (here||task))box.className="saga-conversation";
      if(scene){
        body.prepend(box);
        if(here || task)box.prepend(O.SagaScenes.stage(scene));
        if(!here && !task){
          el(box,"b",scene.lead);
          p(box,"Look for a gold lantern on the streets. This is a shared story. Each chapter opens after the previous one is settled.");
          if(previous)p(box,"Last time • "+previous.ending[1]);
          return;
        }
        if(index%10!==9)for(const line of O.SagaOpenings.callbacks(w,index))el(box,"blockquote",line);
        const opening=O.SagaOpenings.openings[index];
        const action=O.SagaOpenings.choice(w,index);
        if(action)el(box,"blockquote",action[1]);
        else if(here&&opening&&!task){
          p(box,opening.prompt);
          el(box,"small","Optional · Choose one shared memory or begin without intervening.");
          opening.actions.forEach(([label],i)=>act(box,label,()=>{
            if(!valid()||!O.SagaOpenings.help(scene,ctx.place(),i))return "Check the latest world history.";
            return "Remembered by "+scene.who+" · "+label;
          }));
        }
        if(index===0&&!task)el(box,"small","First of three sagas. Read The Eighth Bell under Story for the events that brought us here.");
      }
      el(box,"b",target.name+" · "+h.name);
      if(side)p(box,c.request);
      else{
        const story=el(box,"details");
        story.open=!!ui.visit&&!task;
        el(story,"summary","Hear "+scene.who+"’s account");
        for(const paragraph of c.scene.split("\n\n"))p(story,paragraph);
      }
      if(side&&c.echo)el(box,"small",c.echo);
      if(!side&&task){
        const paper=el(box,"blockquote");
        el(paper,"strong",c.source);
        p(paper,c.evidence);
        const note=el(paper,"details");
        el(note,"summary","Archivist’s note");
        p(note,c.note);
      }
      const [type,arg]=c.goal.split(":"),quest=type==="quest"?ctx.quests[arg]:null;
      const goal=W.goalText(c.goal,ctx.quests);
      if(!task){
        p(box,"Begin in "+target.name+". "+goal);
        act(box,here?(side?"Take up the case":"Help "+scene.who+" · Begin chapter"):"Travel to "+target.name,()=>{
          if(!valid()||!W.start(s,ctx.place(),side,w.rev))return "Could not open the case. Check World for updates.";
          if(quest&&!Object.hasOwn(s.completedQuests||{},arg))ctx.discover(arg,h.leader);
          return "Opened by "+s.name+". Any hero can carry on.";
        },!here);
        return;
      }
      el(box,"small","Opened by "+task.initiator+(task.contributors.length?" · Evidence from "+task.contributors.join(", "):""));
      if(!task.ready){
        p(box,goal+(type==="battle"?" Won "+task.steps+" of "+arg+".":"")+" Then return to "+target.name+".");
        if(quest){
          if(Object.hasOwn(s.completedQuests||{},arg)){
            act(box,"Submit earlier testimony",()=>valid()&&W.signal(s,"quest",arg)?"Testimony accepted.":"Check the current case.");
          }else if(!s.discoveredQuests?.includes(arg)){
            act(box,"Add quest lead to this hero’s journal",()=>{
              if(!valid())return "Check the current case.";
              ctx.discover(arg,h.leader);return quest.title;
            });
          }else el(box,"small","Select "+quest.title+" in the Hero Journal to follow its clues.");
        }
        if(type==="aid")button(box,"View local needs in News",()=>go("News"));
        return;
      }
      if(!here){p(box,"Ready to decide. Return to "+target.name+" with any hero.");return;}
      if(!side)el(box,"p",scene.who+" waits for your answer.","saga-reply");
      const n=side?1:2,final=!side&&(index+1)%10===0;
      p(box,"Choose the outcome for every hero. Review before sealing. "+(side?18:40)+" GP and standing go to the deciding hero.");
      const options=side?c.options:c.paths.map(x=>x[0]);
      options.forEach((label,k)=>{
        const details=el(box,"details");
        el(details,"summary",label);
        if(!side)p(details,c.paths[k][1]);
        const effect=k?"Dispatches to "+target.name+" pay up to "+(n*2)+" GP more.":"Prices in "+target.name+" fall by up to "+n+" percentage points.";
        p(details,effect+(final?(k?" All settlements also pay 3 GP more for deliveries.":" Prices also fall by one point across Nortaria."):""));
        if(final)p(details,W.charters[Math.floor(index/10)][k]);
        act(details,"Seal this outcome permanently",()=>{
          if(!valid())return "Another hero changed the record. Check the current chapter.";
          return W.finish(s,ctx.place(),side,k,w.rev)||"Could not seal this decision. Check the location and storage.";
        });
      });
    }
    if(index<W.chapters.length)caseCard(false);
    else p(header,"The three chronicles are complete. The petitioners still come.");
    caseCard(true);
    const shelf=card("The record of the three shores","Read the founding tale and every settled chapter under Story.");
    W.books.forEach((title,i)=>p(shelf,title+" · "+Math.max(0,Math.min(10,index-i*10))+"/10"));
    button(shelf,"Read the chronicle",()=>go("Story"));
    if(w.heroes.length)p(shelf,"Recorded heroes · "+w.heroes.join(", "));
    for(let i=index-1;i>=0;i--){
      const c=W.summary(w,i),row=el(shelf,"details");
      el(row,"summary",(i+1)+". "+c.title+" · "+c.hero);
      p(row,c.ending[0]+" · "+c.ending[1]);
      el(row,"small","Opened by "+c.initiator+" · Evidence from "+c.contributors.join(", "));
    }
  }
  O.WorldJournal={render,library};
})(window.OAKHAVEN);
