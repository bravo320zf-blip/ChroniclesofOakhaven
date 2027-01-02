// The Broken Axle. The crossroads uses percentages of the painted 1280 x 720 road.
(function(O){
  "use strict";
  const art="images/battlemaps/quests/bm_forest_bandit_road.jpg";
  O.battleMaps.encounters._road_lesson_p10=art;
  const histories=[
    ["Mill hand","I grew up grinding flour for Bram at the Rusty Flagon. That cart carries the mill’s winter grain."],
    ["Caravan scout","I rode this road with the watch until someone sold our route. Today I recognized the cut on the axle."],
    ["Runaway apprentice","My master taught me to cut a seal. I never thought I’d see a man bleed for one."]
  ];
  const builds={
    warrior:["champion","Hold the line",4,2,0,0],
    ranger:["stalker","Track and shoot",1,4,0,1],
    arcanist:["pyromancer","Control the battlefield",0,2,4,0]
  };
  function recommend(id){
    const [subclassId,,might,agility,arcana,spirit]=builds[id];
    const cls=O.classes.find(c=>c.id===id);
    return {archId:id,subclassId,bonus:{might,agility,arcana,spirit,luck:0},pts:0,
      skills:cls.skills.slice(0,2),spells:cls.spells.slice(0,2),abilities:[]};
  }
  function preview(cls,sub,gear){
    const box=document.getElementById("road-preview");
    box.replaceChildren();
    const line=(text)=>{const p=document.createElement("p");p.textContent=text;box.append(p)};
    line([cls.name,sub?.name,cls.signatureAbility?.name].filter(Boolean).join(" · "));
    line(Object.values(gear).map(k=>O.items[k]?.name).filter(Boolean).join(" · "));
    for(const a of sub?.abilities||[]){
      const pet=O.summonBestiary[a.summonKey];
      line("Level "+a.level+"  ·  "+a.name+(pet?"  ·  "+pet.name:"")+" — "+a.desc);
    }
  }
  function scene(hero,friend,done){
    const root=document.createElement("dialog");
    root.id="first-road";
    root.setAttribute("aria-label","The Broken Axle, south of Oakhaven");
    const add=(tag,css,parent=root,text="")=>{
      const el=document.createElement(tag);el.className=css;el.textContent=text;parent.append(el);return el;
    };
    const map=add("div","road-map");
    map.style.backgroundImage="url("+art+")";
    add("div","road-mist",map);
    const title=add("div","road-title",root,"The Broken Axle");
    const skip=add("button","road-skip",root,"Skip to town");
    const hint=add("p","road-hint");
    hint.setAttribute("aria-live","polite");
    root.setAttribute("aria-modal","true");
    const quiet=add("button","road-quiet",root,"Hide hints");
    const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let stopped=false,waiting=false,tip="";
    const timers=[];
    function after(ms,fn){timers.push(setTimeout(()=>{if(!stopped)fn()},ms))}
    function finish(side){
      if(stopped)return;
      stopped=true;timers.forEach(clearTimeout);
      root.close?.();root.remove();done(side);
    }
    skip.onclick=()=>finish(null);
    root.oncancel=e=>{e.preventDefault();finish(null)};
    root.onkeydown=e=>e.stopPropagation();
    function guide(t){
      tip=t;hint.textContent=hero.roadHints?t:"";
      quiet.textContent=hero.roadHints?"Hide hints":"Show hints";
    }
    quiet.onclick=()=>{
      hero.roadHints=!hero.roadHints;
      try{localStorage.setItem("oak.roadHints",hero.roadHints?"yes":"no")}catch{}
      guide(tip);
    };
    const place=(el,x,y)=>{el.style.left=x+"%";el.style.top=y+"%"};
    function person(name,path,x,y){
      const el=add("div","road-person",map);place(el,x,y);
      const image=add("img","",el);image.alt=name;image.src=path;
      image.onerror=()=>{image.onerror=null;image.src="images/tokens/classes/warrior.png"};
      add("span","road-name",el,name.split(" ")[0]);
      return el;
    }
    const self=person(hero.name,"images/tokens/"+hero.raceId+"_"+hero.classId+".png",49,89);
    const scout=person(friend.name,friend.portraitSrc,49,14);
    const thief=person("Kest","images/tokens/human_rogue.png",43,49);
    const guard=person("Watchman","images/tokens/human_warrior.png",31,59);
    const bubble=add("div","road-speech",map);bubble.setAttribute("role","status");
    function say(who,text){
      bubble.textContent=text;
      const x=parseFloat(who.style.left),y=parseFloat(who.style.top);
      place(bubble,Math.min(64,Math.max(36,x)),y);
    }
    function step(label,x,y,act){
      const mark=add("button","road-step",map,label);place(mark,x,y);
      mark.onclick=()=>{
        if(waiting||stopped)return;
        waiting=true;
        map.querySelectorAll(".road-step").forEach(a=>a.remove());
        place(self,x,y);guide("");
        after(reduced?0:900,()=>{waiting=false;act()});
      };
      return mark;
    }
    document.body.append(root);
    if(root.showModal)root.showModal();else root.setAttribute("open","");
    guide("");
    say(self,histories[hero.roadOrigin][1]);
    after(5200,()=>{
      place(scout,50,35);place(thief,71,43);
      say(guard,"My leg’s pinned! He’s taken the gate seal!");
    });
    after(8600,()=>{
      say(scout,"I’m "+friend.name.split(" ")[0]+". Here! Stand with me at the fork!");
      guide("Tap the fork to walk up the road.");
      step("Fork",49,57,()=>{
        say(scout,"I can lift the cart or cut him off. Which way are you going?");
        guide("Walk to the watchman to help him, or intercept Kest. I’ll take the other side.");
        after(4000,()=>{
          say(guard,"My hand! Or stop him before he makes the gate!");
          function decide(side){
            const rescue=side==="cart";
            place(scout,rescue?61:36,rescue?42:55);
            say(scout,rescue?"He’s breathing. Kest is coming back for the witnesses!":"I’ve got the watchman. Keep Kest away from the gate!");
            guide("Select a foe and Strike, or use Ranged. Flee to reach safety. Your supplies return after this fight.");
            after(4500,()=>finish(side));
          }
          step("Lift cart",39,63,()=>decide("cart"));
          step("Intercept",62,46,()=>decide("seal"));
        });
      }).focus();
    });
  }
  O.FirstRoad={histories,builds,recommend,preview,scene};
})(window.OAKHAVEN);
