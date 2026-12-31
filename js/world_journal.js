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
    // The journal preserves testimony. No saga actions are available here.
    const scene=O.SagaScenes.current(history);
    if(scene){
      const box=card(scene.c.title,scene.title);
      body.prepend(box);
      if(scene.task||scene.c.place===loc?.id)box.prepend(O.SagaScenes.stage(scene));
      el(box,"b",O.SagaScenes.clue(scene,ctx.quests));
      const memory=O.SagaOpenings.memory(w,index);
      if(memory)el(box,"blockquote",memory);
      if(index%10!==9)for(const line of O.SagaOpenings.callbacks(w,index))el(box,"blockquote",line);
      if(scene.task){
        const story=el(box,"details");
        el(story,"summary",scene.who+"’s account");
        for(const paragraph of scene.c.scene.split("\n\n"))p(story,paragraph);
        el(box,"small",scene.c.source);
        p(box,scene.c.evidence);
        const note=el(box,"details");
        el(note,"summary","Archivist’s note");
        p(note,scene.c.note);
      }
    }else p(header,"The three chronicles are complete. The petitioners still come.");
    // Standalone petitions use their original shared job slot.
    function petitionCard(){
      const c=W.petition(w);
      if(!c)return;
      const here=c.place===loc?.id,target=S.town(c.place);
      const box=card(c.title,"Petition "+(w.serial+1)+" · "+W.chapters[c.source].title,S.house(c.patron).art);
      p(box,c.request);
      if(c.echo)el(box,"small",c.echo);
      const goal=W.goalText(c.goal,ctx.quests);
      if(!w.job){
        p(box,"Begin in "+target.name+". "+goal);
        act(box,here?"Take up the case":"Travel to "+target.name,()=>valid()&&W.start(s,ctx.place(),true,w.rev)?"Opened by "+s.name:"Check the current case.",!here);
      }else if(!c.ready){
        p(box,goal+" Then return to "+target.name+".");
        if(c.goal==="aid")button(box,"View local needs in News",()=>go("News"));
      }else if(!here)p(box,"Return to "+target.name+".");
      else{
        p(box,"Choose the outcome for every hero. 18 GP and standing go to the deciding hero.");
        c.options.forEach((label,k)=>{
          const details=el(box,"details");
          el(details,"summary",label);
          p(details,k?"Dispatches here pay up to 2 GP more.":"Local prices fall by up to one percentage point.");
          act(details,"Seal this outcome permanently",()=>valid()&&W.finish(s,ctx.place(),true,k,w.rev)||"Check the current case.");
        });
      }
    }
    petitionCard();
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
