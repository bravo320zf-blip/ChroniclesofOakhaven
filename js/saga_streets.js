// Each row follows the immutable chapter index and its two recorded endings.
(function(O){
  "use strict";
  const echoes=[
    ["Pass the soup down. We’ve put the cupboard doors across two barrels for the latecomers.","Another sealed roll for Talla. I get a copper for every doorstep."],
    ["Bring a dish from home. The old tree remembers the taste.","Hear those bronze shears? Last graft comes free today."],
    ["Pel’s down fishing. My turn at the wheel.","Those wooden teeth chatter all night. At least the flour bins are full."],
    ["Save your clay counters. The river won’t answer to a married name.","Two signatures and a bond, please. We mend the banks with it."],
    ["They’re lifting my stone today. Come hear what I meant to promise.","Number on the left, oath on the right. Keep the archive dry."],
    ["Leave the brush for the next family. There’s still room above the oven.","That boy with the sack? His grain comes from the magistrate’s own purse."],
    ["Stand in the sun for your refund. They have to measure you first.","We found a home for the last uniform. Pension goes out on Friday."],
    ["Borrow a coat. Mind the seeds sewn into the cuffs.","Ada’s got a fresh linen map drying in the hall."],
    ["Hear the water underneath? These alder piles are holding.","Boots on the road, barrels on the barges. Mind the towrope."],
    ["Mile’s council meets right here. The children take the first vote.","The trust pays them for the rest of their lives. I keep the receipts."],
    ["I heard my daughter’s first word again, clear across the harbor.","When Rill strikes that drum, get every boat inside the reef."],
    ["Let the wedding party through. They’ve waited a lifetime already.","Look up the hill. Same hour at both ends of town now."],
    ["I’ll mend the window when I’m sure that swan’s gone.","Help me knot this rescue net. We keep one at every landing."],
    ["We caught them in our bare hands. I still smell reeds on their coats.","Watch the geese. The company follows wherever they land."],
    ["Two fathers at breakfast. Both insist on peeling Tom’s pear.","Take the blade to Ironvein. Only the forge can certify it."],
    ["Listen between the hammer blows. That’s the deep forge answering.","Two names on the pay sheet. One for the miner, one for the echo."],
    ["Tom read the letter right there. Even the hinges laughed.","My watch ends on the hour. My echo takes the next."],
    ["Careful where you step. Vel’s printing the next edition under the roots.","I got my letter back. I’d forgotten my own handwriting."],
    ["Look how high the orchard stands without a ship in its branches.","Seven grafts. Think we’ll need a bigger harbor?"],
    ["The tide took Rill’s drum. On still nights it plays the pilings.","First lesson’s on the nursery steps. Sing low enough for the boats to hear."],
    ["Wait for Tuesday’s signal. Youngest pilot on the ice and the best eyes.","We all gave a length of chain. That rescue ship belongs to the harbor."],
    ["Cake again? Just a little. I finally got my birthday back.","Check the edge of the sheet. It tells you whose day they cut."],
    ["The rain’s warm. Look what’s sprouting through the snow.","Stay this side of the black wool. They’ve posted a watch."],
    ["Leave that bench empty. We haven’t heard from tomorrow yet.","Take a spare key. Someone may need that room one day."],
    ["Keep your voice down on the reading walk. The birds ask the questions here.","One question apiece for the glass ring. Come on reading day."],
    ["My apprentice made that return clock. I’ll wind it when we’re ready.","Mother Cinder’s on her rounds. You’ll know the lens by the black cloth."],
    ["Quick, pass the stew! The kitchen stays open for just one minute.","Follow the red tiles. The Blades are guarding the kiln."],
    ["Both names go in the register. We work in pairs now.","Keep your copy of the treaty. It protects your inheritance on either shore."],
    ["I owe an hour. Want a hand with that pier?","I sold an hour to the exchange. It paid for somebody’s crossing."],
    ["Wash a few bowls and there’s a seat for you. That goes for every town.","Hear those wheels? The court’s taking testimony in the square."]
  ];
  const voices={
    Boisterous:["I’ll stand up and say it twice.","I nearly shouted you down in there."],
    Stoic:["I’ll take the first watch.","I gave my word to follow you. That still holds."],
    Scholarly:["I’d like a copy of that ruling for my notes.","There’s a question we left unanswered."],
    Witty:["Well, that’s a story worth a drink.","I had a joke ready. It doesn’t seem funny now."],
    Devout:["I’ll light a candle for them tonight.","I’ll need some time at the shrine."],
    Mercenary:["For once the books might balance.","Guess who’ll be paying for this."],
    Kindhearted:["I saw someone smile on the way out.","I wish we’d stayed to hear the others."],
    Restless:["Come on. Let’s see what they do with it.","I need a walk before we talk about this."]
  };
  function response(c,pick){
    const value=pick?"duty":"care",trait=O.Society.trait(c);
    const trust=O.Society.bond(c).trust;
    const line=value===trait.like?0:value===trait.dislike?1:null;
    if(line===null){
      if(c.personality==="Scholarly")return c.name+" · “"+(pick?"I’ll copy the terms before somebody amends them.":"Let’s come back in a season and see who actually benefited.")+"”";
      if(c.personality==="Boisterous")return c.name+" · “"+(pick?"I’ll raise a glass when they keep that promise.":"Now tell me who needs a hand!")+"”";
      return null;
    }
    const opening=trust>=25?"Between us? ":trust<=-25?"You probably won’t listen, but I’ll say it. ":"";
    return c.name+" · “"+opening+(voices[c.personality]||voices.Stoic)[line]+"”";
  }
  const make=(tag,css,parent)=>{
    const node=document.createElement(tag);node.className=css;parent.append(node);return node;
  };
  // Build a route outward from the witness, then walk it in reverse. Never
  // interpolate between nonadjacent tiles or pass through other interactions.
  function route(b,spot,dirs=[[1,0],[-1,0],[0,-1],[0,1]]){
    const list=[spot],seen=new Set([spot.x+","+spot.y]);
    function search(p,steps){
      for(const [dx,dy] of dirs){
        const x=p.x+dx,y=p.y+dy,key=x+","+y;
        if(seen.has(key)||x<1||y<1||x>=b.cols-1||y>=b.rows-1||
           (x===b.hero.x&&y===b.hero.y)||!b.free(x,y)||!b.free(p.x,p.y))continue;
        seen.add(key);list.push({x,y});
        if(steps===1||search({x,y},steps-1))return true;
        list.pop();
      }
      return false;
    }
    for(let n=4;n>0;n--){seen.clear();seen.add(spot.x+","+spot.y);if(search(spot,n))break;}
    return list.reverse();
  }
  function walk(points,t){
    const f=Math.max(0,Math.min(1,t))*(points.length-1),a=points[Math.floor(f)],b=points[Math.ceil(f)];
    return {x:a.x+(b.x-a.x)*(f%1),y:a.y+(b.y-a.y)*(f%1)};
  }
  function stage(e,b){
    const {people,s}=e;
    const type=O.SagaOpenings.openings[s.index].blocking;
    e.chase=type==="chase"||[0,10,20].includes(s.index);
    for(const a of people){
      const horizontal=a.index%2===1?-1:1;
      const dirs=[[horizontal,0],[0,-1],[0,1],[-horizontal,0]];
      if(type==="finale"&&a.index===3)dirs.unshift([0,1]);
      a.route=route({...b,free:(x,y)=>b.free(x,y)&&people.every(p=>p===a||p.spot.x!==x||p.spot.y!==y)},a.spot,dirs);
    }
    if(!e.chase||people.length<3)return;
    // The second runner follows the first runner's footprints, then stops short.
    const lead=people[1],tail=people[2];
    const road=route({...b,free:(x,y)=>b.free(x,y)&&people.every(p=>p===lead||p===tail||p.spot.x!==x||p.spot.y!==y)},lead.spot);
    if(road.length>=4){
      const end=road.at(-3);
      if(!b.path(end.x,end.y)?.length||Math.hypot(end.x-people[0].spot.x,end.y-people[0].spot.y)<1.5)return;
      lead.route=road;
      tail.spot=end;
      tail.route=road.slice(0,-2);
    }
  }
  function frame(e,b){
    const opening=O.SagaOpenings.openings[e.s.index];
    const entering=e.entering&&!b.reduced;
    const t=e.time;
    const focus=e.speaker||e.people[0];
    // Stage the action on the same grid as the party. The hero keeps control.
    for(const a of e.people){
      const delay=a.index===0?3800:(a.index-1)*1300;
      const duration=e.chase?Math.max(800,(a.route.length-1)*480):2600;
      let f=entering?Math.min(1,Math.max(0,(t-delay)/duration)):1;
      if(opening.blocking==="rescue")f=1-(1-f)**2;
      if(opening.blocking==="ambush"&&a.index===2)f=f*f;
      a.position=walk(a.route,f);
      a.node.hidden=entering&&t<delay;
    }
    if(!b.reduced&&!b.manual&&b.view){
      const p=b.point(focus.position),v=b.view;
      const strength=e.speaker&&!b.moving()?1:0;
      const shift=(size,mid,extent,offset)=>extent<=size?0:
        Math.min(-offset,Math.max(size-extent-offset,(size/2-mid)*.65*strength));
      const alpha=1-Math.exp(-e.dt/240);
      e.dx=(e.dx||0)*(1-alpha)+shift(b.width,p.x,v.drawW,v.ox)*alpha;
      e.dy=(e.dy||0)*(1-alpha)+shift(b.height,p.y,v.drawH,v.oy)*alpha;
      v.ox+=e.dx;v.oy+=e.dy;
    }
    for(const a of e.people){
      const p=b.point(a.position),n=a.node;
      n.style.left=p.x+"px";n.style.top=p.y+"px";
      n.style.zIndex=a===e.speaker?"3":a.index?"1":"2";
      if(a===e.speaker){
        // Keep the speech connected to its speaker when the map is zoomed in.
        const bx=Math.max(24,Math.min(b.width-24,p.x)),by=Math.max(28,Math.min(b.height-32,p.y));
        n.style.left=bx+"px";n.style.top=by+"px";
        const half=Math.min(148,b.width*.42);
        a.bubble.style.width=2*half+"px";
        const offset=Math.max(half+6,Math.min(b.width-half-6,bx))-bx;
        a.bubble.style.left="calc(50% + "+offset+"px)";
        a.bubble.style.setProperty?.("--speaker",(half-offset)+"px");
        a.bubble.dataset.below=by<145?"yes":"no";
      }
    }
  }
  // A painted chapter medallion marks a lasting change in town.
  function landmark(index){
    return '<div class="town-crest">'+O.SagaScenes.picture(index)+'</div>';
  }
  let town=null;
  function clear(){
    town?.root.remove();town=null;
  }
  function street(b,history,active){
    if(!b||!history.world.choices.length)return clear();
    const w=history.world,stamp=history.key+":"+w.choices.map(c=>c.pick).join("");
    if(town&&(town.stamp!==stamp||town.place!==b.place||town.owner!==b.owner||town.map!==b.map||town.active!==active))clear();
    if(!town){
      const root=make("div","saga-street",b.host);
      town={root,stamp,place:b.place,owner:b.owner,map:b.map,active,signs:[]};
      const taken=[];
      w.choices.forEach(({pick},i)=>{
        const c=O.Sagas.chapters[i];
        if(c?.place!==b.place)return;
        const spot=O.SagaScenes.spotFor({...b,free:(x,y)=>b.free(x,y)&&
          (!active||Math.hypot(x-active.x,y-active.y)>=2)&&taken.every(p=>Math.hypot(p.x-x,p.y-y)>=2)});
        if(!spot)return;
        taken.push(spot);
        const sign=make("button","street-sign "+(pick?"charter":"commons"),root);
        sign.type="button";sign.title=c.paths[pick][0];sign.setAttribute("aria-label","Listen to a local · "+sign.title);
        sign.innerHTML=landmark(i);
        const local=make("span","town-local",root);
        local.innerHTML=O.SagaScenes.portrait(O.SagaScenes.scenes[i][0]);
        sign.onclick=()=>{
          if(!town||town.root!==root||!town.board.valid())return;
          const open=town.bubble;
          open?.remove();town.bubble=null;
          if(open?.source===sign)return;
          const bubble=town.bubble=make("div","saga-speech",root);
          bubble.source=sign;bubble.until=town.board.ts+9000;
          bubble.setAttribute("role","status");
          bubble.textContent=echoes[i][pick];
        };
        const steps=route({...b,free:(x,y)=>b.free(x,y)&&(!active||Math.hypot(x-active.x,y-active.y)>1)&&
          taken.every(p=>p===spot||Math.hypot(p.x-x,p.y-y)>1)},spot).slice(-3);
        town.signs.push({sign,spot,steps,local,index:i});
      });
      if(!town.signs.length)root.remove();
    }
    town.board=b;
    for(const {sign,spot,steps,local,index} of town.signs){
      const at=b.point(spot);
      sign.style.left=at.x+"px";sign.style.top=at.y+"px";
      sign.hidden=Math.hypot(spot.x-b.hero.x,spot.y-b.hero.y)<1.4;
      const phase=b.reduced?1:Math.min(1,Math.max(0,.5+Math.cos(b.ts/2100+index)*.85));
      const actor=walk(steps,phase),pos=b.point(actor);
      local.hidden=sign.hidden||Math.hypot(actor.x-b.hero.x,actor.y-b.hero.y)<1;
      local.style.left=pos.x+"px";local.style.top=pos.y+"px";
      const bubble=town.bubble;
      if(bubble?.source===sign){
        if(b.ts>=bubble.until||local.hidden){bubble.remove();town.bubble=null;continue;}
        const half=Math.min(148,b.width*.42),x=Math.max(half+6,Math.min(b.width-half-6,pos.x));
        bubble.style.width=2*half+"px";bubble.style.left=x+"px";
        bubble.style.top=(pos.y<145?pos.y+22:pos.y-28)+"px";
        bubble.dataset.below=pos.y<145?"yes":"no";
        bubble.style.setProperty?.("--speaker",(half+pos.x-x)+"px");
      }
    }
  }
  O.SagaStreets={echoes,response,route,walk,stage,frame,street,clear};
})(window.OAKHAVEN);
