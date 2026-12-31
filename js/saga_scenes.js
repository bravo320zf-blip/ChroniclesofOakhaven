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
  function journal(list,quests,open){
    const s=current();
    if(!s)return;
    const card=document.createElement("button");
    card.type="button";card.className="saga-lead";
    for(const [tag,txt] of [["small","✦  WORLD SAGA   /   "+s.title],["strong",s.c.title],["span",s.lead||O.WorldSagas.goalText(s.c.goal,quests)+" Then return to "+s.target+"."]]){
      const part=document.createElement(tag);part.textContent=txt;card.append(part);
    }
    card.onclick=open;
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
  const seen=new Set();
  let live=null;
  function close(){
    O.SagaStreets.clear();
    removeWitness();
  }
  function removeWitness(){
    if(!live)return;
    live.action?.remove();live.marker.remove();live.strip?.remove();live=null;
  }
  function dismiss(entry){
    entry.action?.remove();entry.action=null;
    entry.strip?.remove();entry.strip=null;
    if(entry.seen)return;
    entry.seen=true;
    seen.add(entry.flag);
    try{localStorage.setItem(entry.flag,"1");}catch{}
  }
  function flagFor(s){
    return "oak_saga_arrival_v2:"+s.key;
  }
  function attach(board,s){
    const marker=document.createElement("button");
    marker.type="button";marker.className="saga-witness";
    marker.setAttribute("aria-label","Speak to "+s.who+" about "+s.c.title);
    marker.innerHTML=portrait(s.who)+"<span></span>";
    const flag=flagFor(s);
    let watched=seen.has(flag);
    try{watched=watched||localStorage.getItem(flag)==="1";}catch{}
    const entry={flag,marker,seen:watched,owner:board.owner,map:board.map,spot:spotFor(board),elapsed:0,last:board.ts};
    live=entry;
    marker.onclick=()=>{
      if(live!==entry || !entry.board.valid())return;
      if(current()?.key!==s.key)return close();
      dismiss(entry);
      const b=entry.board;
      if(!entry.spot||b.near(entry.spot))return b.talk();
      const path=b.path(entry.spot.x,entry.spot.y);
      if(!path?.length)return b.unreachable();
      entry.pending=true;
      b.walk(path.slice(0,-1));
    };
    board.host.append(marker);
    if(!watched && !s.task){
      const strip=document.createElement("div");
      strip.className="saga-arrival";strip.setAttribute("role","status");
      const skip=document.createElement("button");
      skip.type="button";skip.textContent="Skip";skip.onclick=()=>dismiss(entry);
      const special=O.SagaOpenings.openings[s.index];
      if(special)entry.until=20000;
      strip.append(special?O.SagaOpenings.panel(s,entry):stage(s),skip);board.host.append(strip);entry.strip=strip;
      O.SagaStreets.arrival(entry,board,s);
    }
  }
  function update(board){
    if(!board)return close();
    const history=O.WorldHistory.view(),s=current(history);
    if(!s||s.c.place!==board.place){
      removeWitness();
      return O.SagaStreets.street(board,history,null);
    }
    if(live && (live.owner!==board.owner||live.map!==board.map||live.flag!==flagFor(s)))close();
    if(!live)attach(board,s);
    const e=live;e.board=board;
    e.elapsed+=Math.min(100,Math.max(0,board.ts-e.last));e.last=board.ts;
    if(e.strip&&(s.task||e.elapsed>=(e.until||12000)))dismiss(e);
    const label=s.task?.ready?"Return · "+s.who:s.who;
    if(e.label!==label){e.marker.querySelector("span").textContent=label;e.label=label;}
    const position=O.SagaStreets.frame(e,board);
    O.SagaStreets.street(board,history,e.spot);
    const pt=position?board.point(position):{x:board.width/2,y:board.height*.55};
    e.marker.style.left=pt.x+"px";e.marker.style.top=pt.y+"px";
    if(e.pending && !board.moving()){
      e.pending=false;
      if(e.spot&&board.near(e.spot)&&board.valid())board.talk();
    }
  }
  O.SagaScenes={current,stage,journal,update,close,spotFor,scenes,picture,portrait};
})(window.OAKHAVEN);
