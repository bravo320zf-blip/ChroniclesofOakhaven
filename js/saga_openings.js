// The first intervention belongs to the shared timeline, independently of the
// chapter objective. It can never accept a chapter or resolve its final choice.
(function(O){
  "use strict";
  const H=O.WorldHistory;
  const openings={
    ...O.SagaInterludes,
    0:{
      cast:["Kes","Baker"], colors:["#8ccab2","#df9a55"],
      prompt:"The kitchen latch splinters. Kes races after a letter headed for the grate. Her stool tips into the crowd.",
      actions:[
        ["Catch the letter","You pin the envelope with your heel. Frost melts through the paper. Under the address, a tiny hand has drawn a road.","Kes folds your letter into a little boat. Mile catches it at the edge of the floating road. For once he has mail of his own."],
        ["Steady the stool","You slide a boot under the broken leg. Kes sits very still. “There. That’s what I wanted to know. Does a seat count if somebody has to stay?”","Kes has carved a boot to fit the short leg. She sets the stool beside Mile, then nudges it toward you with her toe."]
      ]
    },
    10:{
      cast:["Deckhand","Silk"], colors:["#61bcc3","#d9b16a"],
      prompt:"A drumbeat splits the gangplank. A deckhand bolts after a sneeze that’s skipping down the quay. Silk grabs for a fraying line.",
      actions:[
        ["Follow the sneeze","You catch the echo in a coil of rope. From the cable locker a very small voice whispers, “Please don’t tell the captain.”","A boy steps out of the crowd and sneezes. Rill plays it back, just once. This time the boy takes a bow."],
        ["Brace the line","You take the strain with Silk. The rope hums a marching tune. Every time the soldiers turn for home, the rope goes slack.","Silk ties the old line between two posts. When Rill passes, the rope finally plays the soldiers all the way home."]
      ]
    },
    20:{
      cast:["Pilot","Salvager"], colors:["#e8a45c","#97b3eb"],
      prompt:"A salvager pursues the pilot across the ice. The buoy’s chain tears a gap in the seawall. Inside, Tuesday cups a dying coal.",
      actions:[
        ["Throw the pilot a rope","The pilot grips your rope. “I let go first,” she gasps. “The girl hauled me out. Ask them whose life that law is meant to save.”","The pilot lays a length of rope beside the nine plates. One knot for each person she’s pulled from the ice since Tuesday pulled her out."],
        ["Shield the flame","You wedge your cloak through the bars. The coal flares. Tuesday turns her hands over the heat. A school bell is stamped into each mitten.","Tuesday puts a coal in a covered pot for the journey. “For the next kitchen,” she says. She’s patched the burn in your cloak with a little red bell."]
      ]
    }
  };
  function choice(w,index){
    const pick=w.interludes?.[index];
    return pick===0||pick===1?openings[index]?.actions[pick]:null;
  }
  function help(scene,place,pick){
    if(!openings[scene.index]||![0,1].includes(pick)||O.Society.town(place)?.id!==scene.c.place)return false;
    if(H.view().key+":"+scene.index!==scene.key)return false;
    return H.commit(w=>{
      if(w.active||w.choices.length!==scene.index||choice(w,scene.index))return false;
      (w.interludes??={})[scene.index]=pick;
      return true;
    });
  }
  function memory(w,index){
    return choice(w,index)?.[1]||"";
  }
  // Chapters 2–5 return in 6–9. The opening and late decisions return at supper,
  // the tide, or the map hearing. Unplayed scenes leave no invented memories.
  function callbacks(w,index){
    const n=index%10,start=index-n;
    const sources=n===9?[0,5,6,7,8,9]:n>=5?[n-4]:[];
    return sources.map(offset=>choice(w,start+offset)?.[2]).filter(Boolean);
  }
  function art(index){
    return O.SagaScenes.picture(index);
  }
  function panel(s,entry){
    const cfg=openings[s.index],stage=document.createElement("section");
    stage.className="opening-panel book-"+(s.index-s.index%10);
    const add=(tag,parent,content)=>{
      const n=document.createElement(tag);parent.append(n);if(content)n.textContent=content;return n;
    };
    const image=add("div",stage);image.innerHTML=art(s.index);
    const info=add("div",stage);
    add("small",info,s.title);
    add("strong",info,s.c.title);
    const text=add("p",info,cfg.prompt);
    const actions=add("div",stage);actions.className="opening-actions";
    const result=choice(H.view().world,s.index);
    if(result){text.textContent=result[1];stage.dataset.path=String(H.view().world.interludes[s.index]);return stage;}
    add("small",actions,"Optional · One shared memory");
    for(const [pick,action] of cfg.actions.entries()){
      const button=add("button",actions,action[0]);button.type="button";
      button.onclick=()=>{
        if(!entry.strip||entry.strip!==stage.parentNode||!entry.board.valid())return;
        if(!help(s,entry.board.place,pick)){
          text.textContent="Reopen the world journal to check this scene.";
          actions.remove();return;
        }
        entry.until=entry.elapsed+8500;
        entry.branch=pick;
        stage.dataset.path=String(pick);
        actions.remove();text.textContent=action[1];
      };
    }
    return stage;
  }
  function cast(entry,s){
    const cfg=openings[s.index];
    if(!cfg||entry.route.length<2)return;
    entry.blocking=cfg.blocking;
    entry.actors=cfg.cast.map((name,i)=>{
      const n=document.createElement("div");n.className="opening-actor";
      n.innerHTML=O.SagaScenes.portrait(name)+"<span></span>";
      n.querySelector("span").textContent=name;
      entry.action.append(n);return n;
    });
  }
  function move(entry,b,t){
    if(!entry.actors)return;
    // Follow the same verified street as the witness, then turn back at the break.
    entry.actors.forEach((actor,i)=>{
      const time=t-850-i*750;
      const f=Math.min(1,Math.max(0,time/2550));
      const retreat=Math.max(0,(time-2850)/1700);
      const stop=entry.branch===i;
      let progress=f*.76-(stop?0:retreat*.76);
      if(entry.blocking==="ambush"&&i===1)progress=1-f*.49;
      if(entry.blocking==="rescue")progress=i===0?f*.43:1-f*.34;
      if(entry.blocking==="finale")progress=[f*.22,1-f*.22,.5][i];
      const pos=O.SagaStreets.walk(entry.route,progress);
      const at=b.point(pos);
      actor.hidden=time<0||(!stop&&retreat>1);
      actor.style.left=at.x+"px";actor.style.top=at.y+"px";
    });
  }
  O.SagaOpenings={openings,choice,help,memory,callbacks,art,panel,cast,move};
})(window.OAKHAVEN);
