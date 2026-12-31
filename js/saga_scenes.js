// Arrival vignettes follow the same append-only order as the account chronicle.
// The witness, their line, and the painting are specific to the chapter.
(function(O){
  "use strict";
  const scenes=[
    ["Lin","Ninety-three envelopes slide under a locked kitchen door. Each asks for a seat.","I’ve got sixteen chairs. Give me a hand with these cupboard doors.","letters","drift"],
    ["Oren","An oak root curls through a woodcutter’s iron boot. He keeps carving.","Every family got a spoon. I can’t carve a face on mine till Ada finds a witness.","spoon","rise"],
    ["Mill cook","The mill wheel turns. Flour sifts through the town hall ceiling into the mayor’s hat.","I counted the pancakes twice. Come see whose names they match.","mill","spin"],
    ["Kes","Wedding bells ring at the ferry. The groom spills a handful of clay teeth.","He says he speaks for the drowned town. Ask him about the schoolhouse.","teeth","fall"],
    ["Per","A Warden rolls a wheel past the bridge. A ninth arch flickers between the spokes.","Stand here. When the wheel turns, listen for Lyra.","wheel","roll"],
    ["Lin","A cold stone chars a loaf. Letters blister across the crust.","Turn it over. I saw them hang the man who fed me.","loaf","rise"],
    ["Mireille","A child steps between two torches. A clerk charges admission for both shadows.","Somebody keeps buying those debts. Help me follow the money.","shadows","pulse"],
    ["Ada","Green writing seeps through a shirt on the line. A schoolmaster backs away.","That shirt belongs to a surveyor. Hold the sleeves out and look at the islands.","shirt","sway"],
    ["Marta","The bread hook breaks the surface. A sealed summons hangs where the coins should be.","We’ve built our road on somebody’s roof. They’d like us to stop.","hook","rise"],
    ["Mile","A strip of dry road rocks in the harbor. A boy shoots a marble along its ditch.","They used to call me by a number. Kes asked what I wanted to be called.","marble","roll"],
    ["Rill","A brig docks in utter silence. The sound of a breaking bone comes from a drum below deck.","I know your footsteps. Want to hear who else walked that road?","drum","pulse"],
    ["Rill","At one end of the street a wedding begins. At the other, the couple’s children pull down the shop.","Put your ear to the yellow door. There’s a third clock.","clock","spin"],
    ["Fen","A net stretches across the loch. A swan fights its way through three chairs and a woman’s shadow.","My mother tied these knots to catch lost names. Now I need to find hers.","net","sway"],
    ["Hedd Flint","Geese wheel backward. Their reflections fly on, trailing a string of black beads.","Look through Iven’s lens. Those are my missing soldiers.","geese","drift"],
    ["Tom","Rain strips the path off the cliff. Only a staircase of knife blades remains.","My father’s calling from the top. He’s calling from the bottom too.","knife","rise"],
    ["Forewoman","A rod taps the forge floor. From deep in the mountain comes an answering knock.","We agreed on Thursdays. Someone’s poured an echo that won’t go quiet.","hammer","strike"],
    ["Citadel cook","The linen cupboard opens. A hundred shadowless hands pass out empty plates.","The plate on the door says four hundred soldiers. I’ve got one ladle.","plates","drift"],
    ["Vel","A letter slips into a hollow tree. Replies flutter down in the shape of leaves.","I’ve nearly got enough sentences to make a grandmother. Help me catch the rest.","leaves","fall"],
    ["Orris","The orchard gate swings open at low tide. Ships hang upside down in the branches.","Follow the ladder up the hull. Tell me if that scar looks like Rill’s drum.","hull","sway"],
    ["Rill","The tide retreats from a tavern floor. A flatfish deals a card with a familiar face.","Don’t turn the next one over until you’ve heard what happened to that ship.","cards","rise"],
    ["Tuesday","A brass buoy tears loose and strikes the pier. A girl inside cups a coal against the wind.","Keep the salvage crews away. I’m still in here.","buoy","sway"],
    ["Silk-of-Salt","A birthday candle goes out. The next customer buys the very same day.","I sell candles. Somebody else is selling Tuesday, over and over.","candle","pulse"],
    ["Winter tailor","A star-shaped pin comes loose from a sheet of snow. A baby cries in the distance.","Careful where you put that back. There’s a whole summer missing.","pin","rise"],
    ["Lin","Four hundred and nine keys glint on empty chairs. Someone coughs inside the fireplace.","I know this number. It belonged to the room where my mother died.","key","sway"],
    ["Vel","A saw cuts through a fallen trunk. The last ring shines like blue glass.","Look inside the ring. That brass man is writing with both hands.","rings","pulse"],
    ["Iven Nine","A brass hand takes the stand. Its owner watches the trial from a high shelf.","My left hand is testifying against me. Could someone bring my spectacles?","hand","rise"],
    ["Lin","An oven opens onto a red street. A woman reaches through with a bill for smoke damage.","Look at the stamp under her name. Torin’s seen that drake’s foot before.","bill","drift"],
    ["Mother Cinder","A school register opens beside Ada’s laundry book. Every scorch mark lines up.","I’d like you here when the woman takes off her hat.","pages","pulse"],
    ["Lin","Three piers meet at the tide. Bubbles spell out the ferryman’s price.","An hour a year from every household. Who gets to give that away?","boat","drift"],
    ["Kes","Seven seals lie beside nine plates. A girl in an oversized straw hat waits for the last chair.","I fixed the leg. Bring the stool over here and we’ll make room.","stool","rise"]
  ];
  // Rows match the chapter order. Only the current book's painting sheet loads.
  const books=["mile","tide","cinder"];
  const atmosphere=[
    "dust","leaves","flour","spray","embers","flour","embers","leaves","rain","spray",
    "spray","dust","rain","leaves","dust","embers","mist","embers","leaves","spray",
    "snow","embers","snow","embers","mist","embers","embers","embers","rain","dust"
  ];
  function picture(index){
    const sheet=books[Math.floor(index/10)],cell=index%10;
    const sparks=Array.from({length:14},(_,i)=>
      `<i style="left:${(i*37+11)%100}%;animation-delay:-${(i*17)%39/10}s;animation-duration:${2.6+(i%5)*.43}s"></i>`).join("");
    return `<span aria-hidden="true" class="saga-paint ${atmosphere[index]}" style="--plate:url('images/sagas/${sheet}.webp');--col:${cell%2*100}%;--row:${Math.floor(cell/2)*25}%"><b></b>${sparks}</span>`;
  }
  // Portrait coordinates in the 6 by 6 cast sheet. Recurring characters keep their likeness.
  const faces={
    Kes:0,Lin:1,Ada:2,Oren:3,"Mill cook":4,Miller:5,Groom:6,"Ferry hand":7,Lyra:8,Warden:9,
    Apprentice:10,Magistrate:11,Child:12,Collector:13,Schoolmaster:14,Marta:15,"Cart driver":16,
    Mile:17,Rill:18,Deckhand:19,Silk:20,"Silk-of-Salt":20,Bride:21,Clockmaker:22,Fen:23,
    "Hedd Flint":24,Shepherd:25,Tom:26,Molder:27,Vel:28,"Red courier":29,Tuesday:30,
    "Winter tailor":31,"Key thief":32,"Iven Nine":33,Torin:34,"Mother Cinder":35,
    Baker:4,Pruner:23,Pel:17,Per:5,Mireille:8,Diver:19,"Patrol chief":24,"Net maker":15,
    "Bell keeper":5,"Hedd’s scout":6,"First father":24,"Second father":3,Forewoman:15,
    Echo:32,"Citadel cook":4,Watchman:9,"Post rider":29,Typesetter:14,Orris:25,
    "Grafting boy":17,Shipwright:3,Pilot:18,Salvager:7,"Candle seller":5,"Birthday boy":17,
    "Tailor’s son":10,"Ice cutter":27,Caretaker:25,Woodcutter:3,Observer:33,Usher:13,
    Executor:13,Ferryman:7,"Deck boy":19
  };
  function portrait(who){
    const i=faces[who];
    return `<b aria-hidden="true" class="saga-face" style="background-position:${i%6*20}% ${Math.floor(i/6)*20}%"></b>`;
  }
  function current(history=O.WorldHistory.view()){
    const w=history.world,index=w.choices.length,c=O.Sagas.chapters[index];
    if(!c||!scenes[index])return null;
    const [who,event,line]=scenes[index],town=O.Society.town(c.place);
    const book=O.Sagas.books[Math.floor(index/10)];
    const title=book+" · "+(index%10+1)+"/10";
    const target=town?.name||c.place;
    const lead=!w.active?"Seek "+who+" in "+target+".":w.active.ready?"Return to "+who+" in "+target+".":null;
    return {index,c,who,event,line,title,target,lead,task:w.active,key:history.key+":"+index};
  }
  function stage(s){
    const scene=document.createElement("div");
    scene.className="saga-stage volume-"+Math.floor(s.index/10);
    // Use only local artwork. Narrative and names remain plain text.
    scene.innerHTML=picture(s.index)+"<div><small></small><strong></strong><p></p><q></q></div>";
    for(const [tag,txt] of [["small",s.title],["strong",s.c.title],["p",s.event],["q",s.who+" · “"+s.line+"”"]])
      scene.querySelector(tag).textContent=txt;
    return scene;
  }
  // Each cue belongs to a speaker. A future recording can use chapter + cue
  // as its key without moving quest logic into a dialogue window.
  const scripts=[
    ["The grate! Somebody catch that letter!","Mind the stool, Kes! That’s the last sound leg.","The one who kneads the dough has two spare boards. Ask how many can sit on them.",1,"Six on each, if you help me lay them across the barrels. There. Twelve more seats."],
    ["Hold still, Oren. That’s my mother on the spoon.","Cut that root and the orchard takes his other foot.","Find the grafter in Bramblewood. Ask who owns the blade.", "Pruner","I grafted the last tree. The blade belongs to the orchard, but the hand is Oren’s."],
    ["Stop the wheel! My apron’s caught!","I can’t see the brake for flour!","Keep two watches for us. Come back after two victories and I’ll show you the receipts."],
    ["My ring just jumped the rail!","Then why did my net come up full of teeth?","A boatman in Stonebridge brought three husbands back. Ask about the fourth.","Ferryman","Three came up in my net. The fourth paid his fare in clay and stayed below."],
    ["Per! I can see a ninth arch through the spokes!","Let it roll. Nobody crosses till that wheel stops.","Listen for the late footfall among the burial stones. The builder left his answer there."],
    ["He’s trying to buy the last loaf with a name on it!","That bread is evidence. Bring it here!","Find the one who ran off with the loaf. Help turn it over before the name burns away.",0,"Hold the crust while I scrape. That’s my father’s name. Lin knew him."],
    ["Which shadow do I have to pay for?","Both. Bar the gates until she pays.","The men who sold those shadows kept a second ledger in their stronghold."],
    ["Ada! The green shirt’s getting away!","Leave the washing. Save the registers!","In Bogsend, find the woman with the fishing net. Show her the stitch at the cuff.","Fen","A cross means return. That little sprig means someone lent the islands out."],
    ["Down here! There’s a roof under the road!","Get the horse free before the whole cart sinks!","Find the old road under the marsh. Bring back an account of what lives beneath it."],
    ["The road’s leaving without us!","That strip of land belongs on my survey!","Keep the patrol off us through three fights. We need time to measure a mile by a child’s stride.","","", "Kes! Jump when the bow comes round!"],
    ["Did you hear that? A sneeze just ran up the quay!","Grab the line! It’s singing through my hands!","The last sound we took aboard came from the salt cliffs. Follow the smugglers’ trail."],
    ["My hands! They were young when I crossed the square!","Stay where you are. I’ll catch the hour hand.","A keeper of bells at Loch Caledon heard both weddings. Ask how far apart they were.","Bell keeper","One stroke apart on my bell. A lifetime apart on the hill clock."],
    ["Easy! There’s a woman caught in the swan’s shadow!","Every bell on the loch is ringing!","Help the one who tied the net. Find the loop wide enough for a thumb.",0,"Slip your thumb through here. Now pull. See her shadow swimming free?"],
    ["A man just fell out of the flock!","Lower that pike! Help me spread the blanket!","Hold the reeds for three battles. Look for the bird with a scar over her left eye."],
    ["Tom, take my hand!","Stay back! The stairs are folding up!","Seek the smith in Ironvein. He knows which hammer makes the high note.","Molder","Both men strike the same note. I taught them both, on the day Tom was born."],
    ["Shut the gate before the pour!","We’re still in here! Strike the rod again!","The night crew’s signal came from the deep forge. Find out who answered it."],
    ["Don’t swing! Those hands are asking for my letter!","There are a hundred of them behind that door!","Give us four battles’ worth of time. I’ll keep those hands fed until you return."],
    ["The first line’s gone up the road!","And the last one’s on fire!","In Sylvanor, ask the boy who grafts the trees where the apologies grow.","Grafting boy","North side. Steam the curled leaves open. My grandmother wrote every one."],
    ["The ship’s splitting along the graft!","Catch the fruit! I can’t hold this branch!","Follow the ships back to the drowned light. Bring me the keeper’s account."],
    ["Silk! The sea’s taken the wall!","Get the drum before the tide does!","Help the one who called out to Silk. Hold the drum above the water.",0,"Take that rim. Lift with me. Feel the beat? It’s keeping time with the tide.","The third card! It’s still face up!"],
    ["I let go first! Throw me a line!","The buoy’s chain just tore through the seawall!","Three battles should clear the way for a rescue. I’ll keep the coal alive."],
    ["Seven wicks gone. How many birthdays have you bought?","I’ve run past this stall before!","In Icewind Vale, ask the winter tailor what the boy left at the booth.","Winter tailor","His regrets. I found them sewn into the lining of a summer coat."],
    ["The star pin’s loose! Listen under the cloth!","Hold the seam open. I hear a child.","Go where the blue ice thins to glass. Lay a mitten against it and count the beats."],
    ["Four hundred and nine. Count them yourself.","Quiet! Someone in the chimney knows my room!","Help the keeper of the empty rooms sort the keys. Listen for a number in the fire.",0,"Set the last key by the hearth. Hear it? That room belonged to Lin."],
    ["Run! The rings are rolling downhill!","There’s someone writing inside the glass!","In Aetheris, seek the man with a brass lens over one eye. Ask him to read the ring.","Iven Nine","It’s dated tomorrow. The tree remembers the day we cut it down."],
    ["Clear the benches! Burn the testimony!","That brass hand is pointing straight at Iven!","Find the mechanism in the red spire. We need to know how it stole an hour."],
    ["Brace the arch! There’s a woman in the oven!","My bill! The seal’s going to burn!","The mark on that bill belongs to a drake. Trace it back to the ridge."],
    ["They’re both reaching for the same page!","Stand aside, Ada. I’ve orders to take the book.","Buy me four battles to compare their names. I need to know which woman boarded the ferry."],
    ["Three piers on one tide! Get off the plank!","The wedding cup! I’ve dropped it!","A groom in Riverwood knows the price of a crossing. Ask what he paid instead of gold.","Groom","One hour each year. They took the first from our wedding night."],
    ["The seals! All seven at once!","Someone’s knocking. Who moved that chair?","Help the woman who carried fire across the ice. Set out the last plate together.",1,"Slide it over here. There’s room for the last chair now. Go tell Kes.","There’s a place card under the door!"]
  ];
  const H=O.WorldHistory, W=O.WorldSagas;
  const cast=s=>O.SagaOpenings.openings[s.index].cast;
  function clue(s,quests){
    const [kind,id]=s.c.goal.split(":"),cue=scripts[s.index];
    if(!s.task)return s.event+" "+s.lead;
    if(s.task.ready)return s.lead+" Hear both sides before giving your word.";
    const region=kind==="quest"&&O.QUEST_LOCATIONS?.getLayeredClue?.(id,quests)?.region;
    const detail=kind==="quest"?" The trail leads to "+(quests?.[id]?.title||id)+". "+(region||""):
      kind==="battle"?" Victories witnessed: "+s.task.steps+" of "+id+".":
      kind==="aid"?" Look among the people with "+s.who+" in "+s.target+".":"";
    return cue[2]+detail+" Then find "+s.who+" in "+s.target+".";
  }
  function journal(list,quests){
    const s=current();
    if(!s)return;
    const card=document.createElement("article");
    card.className="saga-lead";
    for(const [tag,txt] of [["small",s.title],["strong",s.c.title],["span",clue(s,quests)]]){
      const part=document.createElement(tag);part.textContent=txt;card.append(part);
    }
    list.append(card);
  }
  // Short, walkable approaches only. Reject paths crossing exits or other interactions.
  function spotFor(board){
    const {hero,free,path,cols,rows}=board;
    let best,score=Infinity;
    for(let y=Math.max(1,hero.y-4);y<=Math.min(rows-2,hero.y+4);y++)
      for(let x=Math.max(1,hero.x-4);x<=Math.min(cols-2,hero.x+4);x++){
        const d=Math.hypot(x-hero.x,y-hero.y);
        if(!d||d>4.5||!free(x,y))continue;
        const cost=Math.abs(3-d)*4+Math.abs(y-hero.y)+Math.abs(x-cols/2)*.25;
        if(cost>=score)continue;
        const route=path(x,y);
        if(route?.length && route.length<=6){
          best={x,y};score=cost;
        }
      }
    return best;
  }
  let live=null;
  const seen=new Set();
  function close(){
    O.SagaStreets.clear();
    live?.root.remove();
    live=null;
  }
  function role(s,place){
    const [kind,to]=s.c.goal.split(":");
    if(s.task&&!s.task.ready&&kind==="visit"&&place===to)return "testimony";
    if(s.c.place!==place)return null;
    return !s.task?"arrival":s.task.ready?"verdict":"work";
  }
  function valid(e){
    const s=current();
    return live===e&&e.b.valid()&&s?.key===e.s.key&&role(s,e.b.place)===e.role;
  }
  function el(parent,tag,cls){
    const n=document.createElement(tag);n.className=cls;parent.append(n);return n;
  }
  // Dialogue advances on the town clock. Walking away cancels a pending commitment.
  function speak(e,lines,after=null,listener=null){
    e.lines=lines.flatMap(([who,text])=>{
      const parts=[];
      for(const word of text.split(/\s+/)){
        if(!parts.length||parts.at(-1).length+word.length>94)parts.push(word);
        else parts[parts.length-1]+=" "+word;
      }
      return parts.map(line=>[who,line]);
    });
    e.after=after;e.listener=listener;e.until=0;
  }
  function dialogue(e){
    if(e.listener&&(!e.b.near(e.listener.spot)||e.b.moving())){
      e.lines=[];e.after=e.listener=e.confirm=null;e.until=0;
    }
    if(e.time<e.until)return;
    if(e.speaker)e.speaker.bubble.hidden=true;
    e.speaker=null;
    const next=e.lines.shift();
    if(!next){
      const done=e.after;
      e.listener=e.after=null;
      if(done&&valid(e))done();
      return;
    }
    const [a,text]=next;
    e.speaker=a;a.bubble.hidden=false;a.bubble.textContent=text;
    e.until=e.time+Math.max(2900,1100+text.length*52);
  }
  function failed(e,a){
    speak(e,[[a,"Something’s changed. Let’s try that again."]]);
  }
  function talk(e,a){
    if(!valid(e)||!e.b.near(a.spot)||e.b.moving()||e.speaker||e.lines.length)return;
    const {s,b,people}=e,i=s.index,script=scripts[i],k=a.index;
    const [kind,id]=s.c.goal.split(":"), w=H.view().world;
    const witness=people[0];
    const repeat=e.confirm===a && e.confirmRev===w.rev;
    e.confirm=null;
    const save=()=>b.persist();
    const remember=()=>{e.confirm=a;e.confirmRev=w.rev;e.expires=e.time+30000;};
    if(e.role==="testimony"||e.role==="work"&&kind==="aid"&&k===script[3]+1){
      speak(e,[[a,script[4]],[a,"Tell "+s.who+" what happened here."]],()=>{
        if(!W.testify(b.owner,b.place,i,w.rev))return failed(e,a);
        save();
      },a);
      return;
    }
    if(e.role==="work"){
      if(kind==="quest"&&k===0){
        if(Object.hasOwn(b.owner.completedQuests||{},id)){
          if(W.signal(b.owner,"quest",id))save();
          return;
        }
        if(!b.owner.discoveredQuests?.includes(id)){b.discover(id,s.who);save();}
      }
      speak(e,[[a,k===0?clue(current(),b.quests):"Ask "+s.who+". I’m still trying to make sense of it."]]);
      return;
    }
    if(e.role==="arrival"){
      if(k===0){
        speak(e,[[a,s.line],[a,script[2]]],()=>{
          if(!W.start(b.owner,b.place,false,w.rev))return failed(e,a);
          if(kind==="quest"&&!Object.hasOwn(b.owner.completedQuests||{},id))b.discover(id,s.who);
          save();
        },a);
      }else if(k<=2&&!O.SagaOpenings.choice(w,i)){
        const [label,memory]=O.SagaOpenings.openings[i].actions[k-1];
        if(!repeat)return speak(e,[[a,label+"? Come speak to me again if you’ll help."]],remember,a);
        if(!O.SagaOpenings.help(s,b.place,k-1))return failed(e,a);
        save();speak(e,[[a,memory],[a,"Go on. "+s.who+" needs you."]]);
      }else speak(e,[[a,script[k===3?5:k-1]],[a,"Find "+s.who+"."]]);
      return;
    }
    if(!e.heard){
      speak(e,[[witness,"You’re back. Hear them both. Your word will bind every hero who follows."],
        [people[1],s.c.paths[0][0]+"."],[people[2],s.c.paths[1][0]+"."],
        [witness,"Give your word to the one you stand with."]],()=>{e.heard=true;},a);
      return;
    }
    if(k<1||k>2)return speak(e,[[a,"Speak to "+people[1].name+" or "+people[2].name+" to give your word."]]);
    const pick=k-1,path=s.c.paths[pick];
    if(!repeat){
      const pitch=[[a,path[0]+"."]];
      if(i%10===9)pitch.push([a,W.charters[Math.floor(i/10)][pick]]);
      pitch.push([a,"Speak to me again to make this permanent for every hero."]);
      return speak(e,pitch,remember,a);
    }
    const result=W.finish(b.owner,b.place,false,pick,w.rev);
    if(!result)return failed(e,a);
    e.finished=true;save();b.report(result);
    const next=current();
    speak(e,[[a,O.SagaStreets.echoes[i][pick]],[witness,next?.lead||"Pull up a chair. This place was always yours."]]);
  }
  function approach(e,a){
    if(!valid(e)||e.speaker||e.lines.length||e.pending||e.finished)return;
    const b=e.b;
    if(b.near(a.spot)&&!b.moving())return talk(e,a);
    const path=b.path(a.spot.x,a.spot.y);
    if(!path?.length)return b.unreachable();
    e.confirm=null;e.pending=a;
    b.walk(path.slice(0,-1));
  }
  function attach(b,s,mode){
    const cue=scripts[s.index], names=mode==="testimony"?[cue[3]]:[s.who,...cast(s)];
    const people=[];
    for(const [index,name] of names.entries()){
      const spot=spotFor({...b,free:(x,y)=>b.free(x,y)&&people.every(a=>Math.hypot(x-a.spot.x,y-a.spot.y)>=1.9)})||
        spotFor({...b,free:(x,y)=>b.free(x,y)&&people.every(a=>x!==a.spot.x||y!==a.spot.y)});
      if(!spot)return;
      people.push({index,name,spot});
    }
    const root=el(b.host,"div","saga-company");
    const e=live={b,s,role:mode,root,people,time:0,last:b.ts,lines:[],until:0};
    const flag="oak_street_v1:"+s.key;
    let watched=seen.has(flag);
    try{watched||=localStorage.getItem(flag)==="1";}catch{}
    e.entering=mode==="arrival"&&!watched;
    for(const a of people){
      const n=a.node=el(root,"button","saga-witness");
      n.type="button";n.setAttribute("aria-label","Speak to "+a.name);
      n.innerHTML=portrait(a.name);
      el(n,"span","saga-name").textContent=a.name;
      a.bubble=el(n,"em","saga-speech");
      a.bubble.hidden=true;a.bubble.setAttribute("role","status");
      n.onclick=()=>approach(e,a);
    }
    O.SagaStreets.stage(e,b);
    if(e.entering){
      const lines=[[people[1],cue[0]],[people[2],cue[1]]];
      if(people[3])lines.push([people[3],cue[5]]);
      lines.push([people[0],s.line]);
      speak(e,lines,()=>{
        e.entering=false;seen.add(flag);
        try{localStorage.setItem(flag,"1");}catch{}
      });
    }else if(mode==="testimony")speak(e,[[people[0],"Did "+s.who+" send you?"]]);
    else if(mode==="verdict")speak(e,[[people[0],"Over here. We’ve been waiting for you."]]);
  }
  function update(b){
    if(!b)return close();
    const history=H.view(),s=current(history),mode=s&&role(s,b.place);
    if(live&&!live.finished&&s?.key===live.s.key&&mode&&mode!==live.role&&
       live.role!=="testimony"&&mode!=="testimony"&&live.b.map===b.map&&live.b.owner===b.owner){
      // The witnesses stay where the conversation left them.
      const e=live;
      if(e.speaker)e.speaker.bubble.hidden=true;
      Object.assign(e,{s,role:mode,entering:false,lines:[],after:null,speaker:null,listener:null,
        pending:null,confirm:null,until:0,heard:false});
      if(mode==="verdict")speak(e,[[e.people[0],"Come back to me. It’s time to hear both sides."]]);
    }
    if(live&&(live.b.owner!==b.owner||live.b.map!==b.map||live.b.place!==b.place||
      (live.finished?live.s.key!==history.key+":"+(history.world.choices.length-1):live.s.key!==s?.key||live.role!==mode)))close();
    if(!live&&mode)attach(b,s,mode);
    const e=live;
    if(!e)return O.SagaStreets.street(b,history,null);
    e.b=b;
    e.dt=Math.min(150,Math.max(0,b.ts-e.last));e.time+=e.dt;e.last=b.ts;
    if(e.confirm&&(b.moving()||!b.near(e.confirm.spot)||e.time>e.expires))e.confirm=null;
    if(e.pending&&!b.moving()){
      const a=e.pending;e.pending=null;talk(e,a);
    }
    dialogue(e);
    if(live!==e)return;
    if(e.finished&&!e.speaker&&!e.lines.length)return close();
    O.SagaStreets.frame(e,b);
    O.SagaStreets.street(b,history,e.people[0].spot);
  }
  O.SagaScenes={current,stage,journal,update,close,spotFor,scenes,picture,portrait,clue,scripts};
})(window.OAKHAVEN);
