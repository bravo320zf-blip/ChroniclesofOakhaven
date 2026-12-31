// Arrival vignettes follow the same append-only order as the account chronicle.
// The witness, their line, and the animated prop are specific to the chapter.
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
  const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const path=d=>`<path d="${d}"/>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const spokes=ring(0,0,28)+ring(0,0,23)+repeat(8,i=>`<path transform="rotate(${45*i})" d="M0 0V-24"/>`)+ring(0,0,5);
  const letter=path("M-22-14H22V14H-22Z M-22-14L0 2 22-14 M-22 14L-5-2 M22 14L5-2")+ring(0,2,4);
  const leaf=path("M-14 15Q-18-8 15-16Q17 9-14 15M-20 20L8-9");
  const key=ring(0,-17,10)+ring(0,-17,4)+path("M0-7V26H12V20H6V14H11");
  const boat=path("M-32 9H31L19 22H-19ZM-3 7V-29L-26 5ZM2-23V5H23Z");
  const book=path("M0-11Q-9-19-29-15V17Q-10 13 0 20Q12 13 29 17V-15Q10-19 0-11V20M-22-7L-7-5M7-5L22-7M-22 1L-7 3M7 3L22 1");
  const trio=art=>repeat(3,i=>`<g transform="translate(${(i-1)*19} ${i===1?-9:6}) rotate(${(i-1)*22}) scale(.72)">${art}</g>`);
  const art={
    letters:trio(letter),spoon:path("M-3-3C-27-10-5-44 6-28Q20-9 3-3L5 28H-5ZM-6-13Q-8-20 0-24"),
    mill:spokes+repeat(8,i=>`<path transform="rotate(${45*i})" d="M-6-28V-34H6V-28"/>`),
    teeth:trio(path("M0-12C-24-23-13 9-8 20L0 5 9 20Q22-23 0-12Z")),wheel:spokes,
    loaf:path("M-30 12Q-32-17 0-18Q30-17 30 12Q0 22-30 12ZM-16-14L-11-3M-4-17L2-6M8-16L14-5M-18 7H17"),
    shadows:trio(ring(0,-13,7)+path("M-4-6L-14 22H15L4-6Z")),
    shirt:path("M-10-23Q0-10 10-23L30-12 22 1 15-3V24H-15V-3L-22 1-30-12ZM-9 4L8-1M-8 12L6 8"),
    hook:path("M0-60V19Q-23 35-22 9L-15 15")+'<g transform="translate(1 1) rotate(12)">'+letter+'</g>',
    marble:ring(0,0,17)+path("M-14-9Q10-10 6 16Q-13 1-14-9M4-12L11-6"),
    drum:path("M-25-11V16Q0 29 25 16V-11M-25-8L-13 20 0-4 13 20 25-8M-15-28L7-9M20-27L-5-8")+'<ellipse cy="-11" rx="25" ry="8"/>',
    clock:ring(0,0,29)+ring(0,0,24)+path("M0-20V0L14 9M-21 0H-18M21 0H18M0 21V18"),
    net:repeat(6,i=>`<path d="M${i*10-30}-24l10 48M-30 ${i*9-22}h60" fill="none"/>`)+ring(0,5,10),
    geese:trio(path("M-23-9Q-10-11 0 0Q11-12 23-9L0 8Z")),
    knife:path("M-4 9L0-32 8 9ZM-15 10H16V14H-15ZM-3 14H6V31H-3Z"),
    hammer:path("M-4 30V-14H4V30ZM-25-25H16L26-11H-25Z"),
    plates:repeat(4,i=>`<ellipse cy="${12-i*7}" rx="26" ry="8"/>`),
    leaves:trio(leaf),hull:'<g transform="rotate(180)">'+boat+'</g>',
    cards:trio(path("M-12-20H12V20H-12ZM0-10L7 0 0 10-7 0Z")),
    buoy: ring(0,-24,5)+path("M-18 9L-10-18H10L18 9ZM-25 10H25L15 22H-15ZM0-17V9M-13-7H13"),
    candle:path("M-9-4H9V24H-9ZM0-7Q-16-15 3-31Q1-23 7-18Q13-10 0-7M-17 26H17"),
    pin:path("M0-31L5-21 17-19 8-10 10 2 0-4-11 2-9-10-17-19-5-21ZM0-3V29"),key,
    rings:repeat(5,i=>ring(i%2,0,30-i*6)),
    hand:path("M-10 26L-24-1Q-26-10-17-5L-10 3-14-21Q-10-29-6-21L-3-7-3-28Q1-34 4-28L5-8 8-24Q14-29 15-22L12-4 18-15Q24-19 24-11L12 26Z"),
    bill:letter+path("M-8 3L-9 22 0 17 9 22 8 3Z")+ring(0,3,8),pages:book,boat,
    stool:path("M-18-8L-24 25H-17L-10-8M18-8L24 25H17L10-8M0-8V20M-18 11H18")+'<ellipse cy="-13" rx="27" ry="8"/>'
  };
  const person=path("M-11 0L-6-30Q-4-37 3-34L10-26 16-23 15-20 6-21 10 0Z")+ring(0,-40,6);
  const skyline=repeat(14,i=>`<g transform="translate(${i*24-10} ${83-i*13%23})"><path d="M0 30V0L13-14 26 0V50H0"/><path stroke="#f4c68b" d="M12 7v5m5-5v5"/></g>`);
  function picture(index){
    const [,,,prop,motion]=scenes[index];
    const city=index<10?skyline:index<20?'<path d="M-30 97L65 28 96 59 174 18 235 74 300 30 350 90V130H-30Z"/>'+skyline:skyline+'<path d="M42 90L52 12 61 90M253 90L266 4 276 90"/>';
    return `<svg viewBox="0 0 300 124" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <circle fill="#ffe1a0" opacity=".87" cx="150" cy="58" r="50"/>
      <g class="ss-horizon" fill="#30212a" opacity=".64">${city}</g>
      <path fill="#130f18" d="M0 88Q95 115 156 98T300 90V125H0Z"/>
      <g fill="#140f15" stroke="#efbb7c" stroke-width=".8">
        <g transform="translate(38 106) scale(1.4)"><g class="ss-left">${person}</g></g>
        <g transform="translate(259 102) scale(-1.25 1.25)"><g class="ss-right">${person}</g></g>
      </g>
      <g transform="translate(150 57)" fill="#291b1b" stroke="#ffda88" stroke-linejoin="round" stroke-linecap="round" stroke-width="2">
        <g class="ss-${motion}">${art[prop]}</g>
      </g>
      <g fill="#ffda88" class="ss-dust">${repeat(22,i=>ring(i*43%298,i*13%95+20,i%3*.45+.65))}</g>
    </svg>`;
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
    // Only local illustrations enter the SVG. Narrative and names remain plain text.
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
    return (O.SagaOpenings.openings[s.index]?"oak_saga_arrival_v2:":"oak_saga_arrival_v1:")+s.key;
  }
  function attach(board,s){
    const marker=document.createElement("button");
    marker.type="button";marker.className="saga-witness";
    marker.setAttribute("aria-label","Speak to "+s.who+" about "+s.c.title);
    marker.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="#161019" stroke="#f8d190" transform="translate(20 45) scale(.85)">'+person+'</g><path fill="#ffc556" stroke="#663511" d="M30 12l6-7 6 7-2 12h-8Z"/><path stroke="#fff9be" stroke-width="4" d="M36 13v8"/></svg><span></span>';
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
  O.SagaScenes={current,stage,journal,update,close,spotFor,scenes,picture};
})(window.OAKHAVEN);
