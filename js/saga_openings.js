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
  const path=(d,fill)=>'<path d="'+d+'" fill="'+fill+'"/>';
  function figure(color,hat){
    const cloak=path("M-7 -27Q1 -32 7 -25L11 -6L-11 -6Z",color);
    return '<g stroke="#291924" stroke-width="1.5" stroke-linecap="round">'+
      '<path class="so-leg" d="M-3 -12L-6 -1H-2" stroke-width="4"/><path class="so-leg back" d="M3 -12L6 -1H10" stroke-width="4"/>'+
      cloak+'<circle cy="-33" r="6" fill="#f4be88"/>'+
      path(hat?"M-10 -35L-4 -39L3 -43L10 -35Z":"M-7 -27Q-11 -42 1 -41L7 -36L0 -35Z",color)+
      '<path d="M-5 -25L2 -18L10 -22" fill="none" stroke-width="3"/></g>';
  }
  function art(index){
    const cfg=openings[index],ice=index===20,port=index===10;
    if(cfg.blocking){
      const actors=cfg.cast.map((_,i)=>'<g class="ensemble '+cfg.blocking+' actor-'+i+'">'+figure(cfg.colors[i]||"#cb91af",i===1)+'</g>').join("");
      return O.SagaScenes.picture(index,actors);
    }
    const line=ice?"#abdbec":port?"#78c6b4":"#e6a555";
    let set='<circle cx="180" cy="39" r="31" fill="#ffe8ad"/>';
    for(let i=0;i<13;i++){
      const x=i*25-8,y=36+(i*23%30);
      set+=path("M"+x+" 89V"+y+"l13 -17 13 17V89Z","#382633")+
        '<path stroke="'+line+'" d="M'+(x+5)+' '+(y+3)+'v6m8 -6v6"/>';
    }
    set+=path("M0 75H300V124H0Z",ice?"#5e97ae":port?"#1e595a":"#54322b");
    if(ice)set+=path("M0 84L72 80L141 94L184 82L300 78V124H0Z","#bbd9dc");
    if(port)set+=path("M2 59H120L96 79H25ZM57 4V54H13ZM62 8L113 54H62Z","#171825");
    if(!port&&!ice)set+=path("M30 78V25L102 15V78Z M17 28L65 2L114 22Z","#241821")+path("M52 78V39H84V78Z","#f7ad57");
    if(!port&&!ice){
      set+=path("M134 103V73H163V103Z","#211823")+
        '<path d="M140 74V103M148 74V103M156 74V103" stroke="#b18a68" stroke-width="3"/>'+
        '<g class="so-break" style="transform-origin:67px 42px">'+path("M57 43H85V48H57Z","#613a27")+'</g>';
    }else set+='<g stroke="#1c1927" stroke-width="2">'+path("M0 87H300V97H0Z",ice?"#c8e9ee":"#91624a")+
      '<g class="so-break">'+path("M127 86H170V97H127Z",line)+'</g></g>';
    if(ice||port)set+='<path class="so-crack" d="M136 81L151 91L140 98L163 109L158 127" stroke="#171724" fill="none" stroke-width="3"/>';
    const prop=ice?'<path d="M-14 10L-8 -14H8L14 10ZM-19 10H19L12 17H-12Z" fill="#cf873a" stroke="#ffe3ab"/><circle r="5" fill="#ffdf77"/>':
      port?'<g fill="none" stroke="#fff1b8" stroke-width="2"><circle r="6"/><circle r="12"/><circle r="19"/></g>':
      '<path d="M-13 -8H13V8H-13Z" fill="#fae5ad"/><path d="M-13 -8L0 2L13 -8" stroke="#934831" fill="none"/><circle r="3" fill="#b03729"/>';
    set+='<g class="so-object">'+prop+'</g>';
    for(let i=0;i<2;i++)set+='<g class="so-run runner-'+i+'">'+figure(cfg.colors[i],i)+'</g>';
    return '<svg viewBox="0 0 300 124" aria-hidden="true">'+set+'</svg>';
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
      n.innerHTML='<svg viewBox="-15 -46 30 48" aria-hidden="true">'+figure(cfg.colors[i]||"#cb91af",i===1)+'</svg><span>'+name+'</span>';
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
