// Positions use the same 18 x 12 space as pathfinding. Building art and input share a transform.
(() => {
  const root = "images/interiors/streets/";
  const people = ["Tomas","Anya","Kit","Flint","Orsen","Jori","May","Reed","Nell","Soren","Vale","Pip","Ada","Rowan"];
  const portraits=["human_bard","elf_cleric","human_rogue","dwarf_warrior","human_theurge",
    "elf_ranger","human_witch","dwarf_bard","human_druid","elf_arcanist","dwarf_cleric",
    "human_ranger","elf_sorcerer","human_paladin"].map(id=>"images/tokens/"+id+".png");
  const lines = {
    market:["How much for the lot?", "I'll take two.", "Fresh today?"],
    forge:["Is my order ready?", "Mind the sparks!", "A hinge for the gate, please."],
    temple:["Light one for the lost.", "Peace to you.", "Quiet, please."],
    stash:["Count it twice.", "Keep the receipt.", "A deposit, please."],
    guild:["Any work by the river?", "Who's leading the patrol?", "Just signed on."],
    tavern:["One more round?", "Smells like stew!", "A seat by the fire."],
    street:["Bread, still warm!", "Apples for the inn.", "Post for the guild!", "Back before sundown.", "Safe travels.", "Market's open!", "Flowers for the shrine.", "Which way to the inn?"]
  };
  function seed(id) {
    let n = 17;
    for (const ch of id) n = Math.imul(n,31) + ch.charCodeAt(0) >>> 0;
    return n;
  }

  function crowd(id, service, count, stops) {
    return Array.from({length:count}, (_,i) => {
      const actor = (seed(id) + i * 3) % people.length;
      const chatter = lines[service] || lines.street;
      return {name:people[actor], pedestrian:true, tokenImg:portraits[actor],
        stops:stops.map((_,j)=>stops[(i+(i%2 ? -j : j)+stops.length)%stops.length]),
        barks:service === "street" ? [chatter[actor%chatter.length]] : chatter};
    });
  }
  // Surveyed plots on the 18 x 12 paintings. Each pair is the horizontal
  // center and southern limit of clear ground, west to east in each row.
  // The outer plots retreat inland at bends, docks, cliffs and the mill.
  const plots = {
    briarwatch:       [4.7,4.45, 7.1,3.3, 11.6,3.9, 14.8,4.45, 3.4,8.95, 6.6,10.2, 11.4,10.3, 14.5,9.1],
    riverwood:        [5.25,4.35, 7.4,3.25, 11.5,4.1, 14.6,3.75, 5,8.75, 7.4,9.85, 11.5,10, 14.6,9.3],
    stonebridge:      [3.4,4.45, 6.5,3.6, 11.5,3.7, 14.6,4.25, 3.5,9.2, 6.6,10.25, 11.4,10.3, 14.5,9.45],
    bramblewood:      [3.65,4.5, 6.6,3.85, 11.4,4.1, 14.6,3.9, 3.9,9.2, 6.85,10, 11.4,10.4, 14.45,9.15],
    millers_crossing: [3.5,4.25, 6.6,3.75, 11.45,3.6, 14.8,4.3, 4.15,8.6, 6.95,9.7, 11.4,10.35, 14.45,9.6],
    emberton:         [3.7,4.4, 6.7,3.9, 11.3,3.45, 14.35,4.25, 3.65,9.6, 6.65,10.35, 11.25,10.05, 14.15,9.15],
    blackwater:       [3.8,4.4, 6.75,3.85, 11.45,3.65, 14.65,4.35, 4.55,8.65, 6.92,9.4, 11.4,9.75, 14.45,9.05],
    bogsend:          [3.45,4.1, 6.6,3.9, 11.35,3.5, 14.55,4.4, 3.55,9.6, 6.65,10.2, 11.35,10.5, 14.35,9.15],
    brahrwatch:       [3.9,4.45, 6.85,3.8, 11.35,4, 14.55,4.3, 3.65,8.85, 6.7,9.7, 11.45,10.1, 14.45,9.1],
    cragside:         [3.8,4.45, 6.8,3.65, 11.35,3.5, 14.5,4.25, 3.6,9.4, 6.6,10.25, 11.5,10.4, 14.5,9.3],
    loch_caledon:     [3.95,4.4, 6.9,3.7, 11.4,4, 14.75,4.15, 3.95,8.95, 6.9,10.05, 11.4,10.25, 14.5,9.4],
    varad_loch:       [3.6,4.15, 6.6,3.65, 11.5,3.8, 14.55,4.35, 4,8.85, 6.9,9.65, 11.4,10.25, 14.55,9.7],
    ironvein:         [3.85,4.5, 6.8,3.8, 11.4,3.55, 14.55,4.2, 3.5,9.65, 6.6,10.5, 11.45,10.35, 14.55,9.45],
    duskwood:         [3.7,4.4, 6.7,3.95, 11.4,3.55, 14.55,4.25, 3.5,9.4, 6.65,10.15, 11.35,10.3, 14.5,9.25],
    pirate_bay_east:  [3.8,4.35, 6.75,3.65, 11.4,3.75, 14.6,4.35, 4.1,8.9, 6.95,9.65, 11.5,10.3, 14.6,9.4],
    eldergrove:       [3.55,4.35, 6.6,3.65, 11.45,3.8, 14.7,4.15, 4.75,7.52, 7.1,10.15, 11.4,10.2, 14.5,9.55],
    pirate_bay_north: [3.95,4.45, 6.9,3.8, 11.35,3.55, 14.55,4.15, 4.25,8.95, 7,9.8, 11.4,10.4, 14.6,9.25],
    icewind_vale:     [3.9,4.4, 6.85,3.9, 11.4,3.65, 14.45,4.3, 3.85,8.95, 6.8,10.1, 11.4,10.25, 14.4,9.25]
  };
  // Outlines in the original illustration's 1536 x 1024 coordinates, in room ID order.
  const ward = [
    [4,4, 153,220,190,169,190,116,225,116,225,129,387,60,418,135,483,190,466,293,317,353,165,281],
    [6,2, 458,81,491,50,538,35,538,20,560,20,587,76,577,116,508,145,468,118],
    [11,3, 773,147,971,40,1092,88,1092,62,1133,62,1133,100,1230,164,1220,210,998,260,792,213],
    [14,5, 1223,321,1273,258,1325,236,1325,202,1354,202,1354,225,1456,181,1494,259,1480,345,1260,434,1221,411],
    [4,5, 91,617,144,576,210,468,282,557,375,586,414,651,403,710,258,740,92,683],
    [7,8, 378,831,419,783,419,745,447,745,447,760,521,723,569,794,557,864,462,916,389,881],
    [11,6, 842,752,872,705,1029,649,1051,653,1122,619,1239,693,1250,759,1139,764,1049,737,916,823,845,803],
    [13,6, 1284,736,1320,701,1320,649,1359,598,1433,554,1480,621,1473,736,1490,806,1408,874,1290,859]
  ];
  function illustratedWard(node,street) {
    const slots=ward.map(([x,y,...points],i)=>{
      const xs=[],ys=[];
      for(let j=0;j<points.length;j+=2){
        xs.push(points[j]*18/1536);
        ys.push(points[j+1]*12/1024);
      }
      const w=Math.max(...xs)-Math.min(...xs), bottom=Math.max(...ys);
      return {x,y,top:i<4,cx:Math.min(...xs)+w/2,bottom,w,h:bottom-Math.min(...ys),capacity:w,
        outline:xs.map((v,j)=>[v,ys[j]])};
    });
    const grid=Array.from({length:12},()=>Array(18).fill("#"));
    // Inclusive street spans follow the hillside lanes and the two routes past the well.
    for(const [y,left,right] of [[2,6,6],[3,5,12],[4,0,7],[4,10,13],
      [5,2,7],[5,10,17],[6,5,13],[7,6,10],[8,7,8]]) {
      grid[y].fill(".",left,right+1);
    }
    const west=street.triggerZones.find(zone=>zone.dir==="west");
    Object.assign(west,{y1:4,y2:4,walkTo:{x:0,y:4}});
    street.spawnsByDir.west={x:2,y:4};
    street.grid=grid.map(row=>row.join(""));
    street.spawn={x:6,y:5};
    street.street=street.illustrated=true;
    const stops=slots.map(({x,y})=>({x,y}));
    planCity(node,street,stops,grid);
    return slots;
  }
  function inside(outline,x,y){
    let inLot=false;
    for(let i=0,j=outline.length-1;i<outline.length;j=i++){
      const [a,b]=outline[i], [c,d]=outline[j];
      if((b>y)!==(d>y) && x<a+(c-a)*(y-b)/(d-b))inLot=!inLot;
    }
    return inLot;
  }
  function highlight(ctx,lot,cw,ch){
    ctx.save();
    ctx.beginPath();
    for(const [x,y] of lot.outline)ctx.lineTo(x*cw,y*ch);
    ctx.closePath();
    ctx.shadowColor="#ffcb44";
    ctx.shadowBlur=cw*.18;
    ctx.strokeStyle="#ffdf88";
    ctx.lineWidth=Math.max(1,cw*.025);
    ctx.stroke();
    ctx.fillStyle="rgba(255,207,88,.12)";
    ctx.fill();
    ctx.restore();
  }
  function arrange(node,street) {
    if(node.id==="poi_ironhammer_citadel_02")return illustratedWard(node,street);
    let n=seed(node.id);
    const rand=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);
    const sites=plots[node.parentLocId];
    if(!node.city && !sites) throw Error("Missing surveyed plots for "+node.id);
    const slots=[];
    // Preserve the original shuffle so existing homes and businesses keep their IDs.
    for(const top of [true,false]){
      const open=top ? node.exits.north : node.exits.south;
      if(!open)rand(); // Consume the former closed-road variation.
      const high=rand()<.5;
      for(let i=0;i<4;i++){
        const j=slots.length*2;
        const inset=(i%2===0)===high;
        const jitter=(rand()-.5)*.14;
        const inner=i===1 || i===2;
        const cx=node.city ? [3.26,6.05,11.95,14.74][i]+jitter : sites[j];
        // Stagger the street fronts while keeping roofs inside the paved area.
        const north=inner ? (inset?3.93:3.72) : (inset?4.42:4.02);
        const south=inner ? (inset?10.06:10.25) : (inset?9.42:9.64);
        const bottom=node.city ? (top?north:south) : sites[j+1];
        const width=(node.city?2.35:2.58)+rand()*.26;
        const y=top ? Math.ceil(bottom-.48) : bottom<8 ? 5 : bottom<9.7 ? 6 : 7;
        slots.push({cx,bottom,width,x:Math.floor(cx),y,top,flip:rand()<.5});
      }
    }
    if(!node.exits.west || !node.exits.east)rand();
    for(let i=0;i<slots.length;i++){
      const s=slots[i];
      const gap=Math.min(i%4?s.cx-slots[i-1].cx:Infinity,i%4<3?slots[i+1].cx-s.cx:Infinity);
      const lane=Math.abs(s.cx-9)-(node.city?1.2:.55);
      s.ceiling=s.top ? (node.city?1.55:.55) : s.y+.84;
      const headroom=s.bottom-s.ceiling;
      s.capacity=Math.min(gap-.14,lane*2,2*(Math.min(s.cx,18-s.cx)-.8),headroom/.79);
      if(s.capacity<1.75)throw Error("Insufficient clear ground in "+node.id);
    }
    for(let i=7;i>0;i--){
      const j=Math.floor(rand()*(i+1));
      [slots[i],slots[j]]=[slots[j],slots[i]];
    }
    const grid=street.grid.map(r=>r.split(""));
    street.spawn={x:6,y:5};
    const canopy={emerald_heartland:0,shadowfen:1,highland_moors:2,ironreach:3,sylvan_canopy:4,mystic_reach:5};
    const treeAsset=canopy[node.biome];
    street.tree={x:8.5,y:5.5,src:root+(treeAsset==null ? node.biome+"_11" : "oak_"+treeAsset)+".webp"};
    for(const s of slots){
      // Reserve the facade and open the doorstep toward the square.
      const row=s.y+(s.top?-1:1);
      for(let x=s.x-1;x<=s.x+1;x++)if(x<8||x>9)grid[row][x]="#";
    }
    // The square has a continuous bypass, including when a district has
    // no north/south exits. Keep the four corners open for diagonal sightlines.
    for(let y=3;y<=8;y++)for(let x=7;x<=10;x++) {
      const blocked=y===5 || y===6 || ((y===4 || y===7) && (x===8 || x===9));
      grid[y][x]=blocked?"#":".";
    }
    for(const s of slots){
      if(grid[s.y][s.x]==="#" && s.x>=7 && s.x<=10) throw Error("Blocked doorway: "+node.id);
      grid[s.y][s.x]=".";
    }
    street.grid = grid.map(row=>row.join(""));
    street.street = true;
    const stops=slots.map(s=>({x:s.x,y:s.y}));
    if(node.city)planCity(node,street,stops,grid);
    else street.wanderers=crowd(node.id,"street",6,stops);
    const size=street.city?.landmark===0 ? 4.68 : 3.72;
    const w=node.city ? size : 4.72;
    const h=node.city ? size : 4.84;
    street.tree.bounds={cx:9,bottom:6+h/2,w,h};
    return slots;
  }
  const masks = new WeakMap();
  function contains(img,u,v) {
    if (!(u>=0 && u<1 && v>=0 && v<1)) return false;
    if (!img?._ready) return false;
    let mask = masks.get(img);
    if (!mask) {
      const c=document.createElement("canvas");
      c.width=c.height=128;
      const g=c.getContext("2d");
      g.drawImage(img,0,0,128,128);
      try {
        mask=g.getImageData(0,0,128,128).data;
      } catch {
        // Some file:// browsers prohibit reading local pixels. Keep the doors usable.
        mask=new Uint8Array(128*128*4).fill(255);
      }
      masks.set(img,mask);
    }
    return mask[4*(Math.floor(v*128)*128+Math.floor(u*128))+3]>65;
  }
  function hit(npc,img,x,y) {
    const b=npc.lot;
    if(b.outline)return inside(b.outline,x,y);
    const u=(x-b.cx)/b.w+.5;
    const v=(y-b.bottom)/b.h+1;
    // The aisle between the tents belongs to the market too.
    if(npc.kind==="market" && Math.hypot(u-.5,v-.52)<.26) return true;
    return contains(img,b.flip?1-u:u,v);
  }
  function sprite(ctx,img,b,cw,ch,glow) {
    if (!img?._ready) return;
    ctx.save();
    ctx.translate(b.cx*cw,b.bottom*ch);
    if (b.flip) ctx.scale(-1,1);
    const w=b.w*cw,h=b.h*ch;
    // Keep painted steps and roots in direct contact with the ground.
    ctx.shadowColor="transparent";
    if (glow) {
      ctx.shadowOffsetY=0;
      ctx.shadowColor="#ffcb44";
      ctx.shadowBlur=Math.max(8,cw*.25);
      ctx.drawImage(img,-w/2,-h,w,h);
      ctx.shadowColor="#fff5ad";
      ctx.shadowBlur=Math.max(4,cw*.09);
    }
    ctx.drawImage(img,-w/2,-h,w,h);
    ctx.restore();
  }
  const architecture = {
    crown_reach:"royal",greyhaven_port:"royal",ironhammer_citadel:"forge",
    sylvanor:"spire",aetheris:"spire",northport:"winter",frostfall_citadel:"winter"
  };
  // One entry per neighborhood, clockwise from the north-west pavement.
  // Empty stretches leave space for steps, docks, railings and open views.
  const frontages = {
    crown_reach:       [[4,2,5,1],[3,4,null,1],[4,0,1,null],[0,5,2,1],[6,null,0,null],[5,0,6,2]],
    greyhaven_port:    [[4,3,null,1],[3,4,5,null],[0,null,3,4],[4,1,0,5]],
    ironhammer_citadel:[[6,4,3,null],[null,6,4,3],[1,4,6,3],[6,null,3,null],[0,6,null,5]],
    sylvanor:          [[0,2,5,null],[5,1,2,0],[2,null,0,5],[null,0,5,null]],
    aetheris:          [[0,null,2,5],[5,0,1,2],[2,5,null,0],[null,0,3,5],[0,2,5,null]],
    northport:         [[7,4,3,null],[4,1,7,3],[7,6,4,null]],
    frostfall_citadel: [[6,7,null,4],[7,null,6,0],[null,6,7,null],[6,0,5,7]]
  };
  function frontage(ctx,city,img,cw,ch) {
    if(!img?._ready)return;
    const sw=img.naturalWidth/2,sh=img.naturalHeight/4;
    ctx.save();
    ctx.scale(cw,ch);
    city.frontages.forEach((asset,corner)=>{
      if(asset==null)return;
      const north=corner<2, east=corner===1 || corner===2;
      const size=[0,4,6].includes(asset)?3.68:3.08;
      const inset=.84+((asset+corner)%4)*.58;
      const x=east ? 18-inset-size : inset;
      const y=north ? 1.53-size/2 : 10.28;
      ctx.drawImage(img,asset%2*sw,Math.floor(asset/2)*sh,sw,sh,x,y,size,size/2);
    });
    ctx.restore();
  }
  function planCity(node,street,stops,grid) {
    const title=node.desc;
    const plaza=/Plaza|Square|Market|Bazaar|Courtyard/.test(title);
    const cargo=/Harbor|Docks|Quays|Sailmakers|Forge/.test(title);
    const garden=/Sanctuary|Conservatory|Bough/.test(title);
    street.city={
      frontages:frontages[node.parentLocId][node.district-1],
      id:node.parentLocId, architecture:architecture[node.parentLocId], exits:Object.keys(node.exits), plaza,
      landmark:plaza?0:garden?4:2,
      detail:cargo?5:plaza?3:4,
      joins:Object.keys(node.exits).filter(d=>node.exits[d].targetId.startsWith("poi_"+node.parentLocId))
    };
    // Add cross-town journeys to the existing door-to-door foot traffic.
    for(const zone of street.triggerZones) {
      const {x,y}=zone.walkTo;
      stops.push({x:Math.max(2,Math.min(15,x)),y:Math.max(2,Math.min(9,y))});
    }
    for(const [x,y] of [[4,6],[13,5],[6,6],[11,5],[3,5],[14,6],[9,8],[8,3],[5,5],[12,6],[4,5],[13,6]]) {
      if(stops.length>=14)break;
      if(grid[y][x]==="." && !stops.some(p=>p.x===x&&p.y===y))stops.push({x,y});
    }
    street.wanderers=crowd(node.id,"street",14,stops);
    for(const [i,w] of street.wanderers.entries()){
      if(i%3===0)w.barks=[cargo?"The next shipment's due at dusk.":plaza?"Last call for fresh bread!":"Make way for the watch!"];
    }
  }
  function fixtures(ctx,def,img,cw,ch) {
    if(!img?._ready)return;
    ctx.save();ctx.scale(cw,ch);
    function place(i,x,y,size){
      ctx.drawImage(img,i%3*512,Math.floor(i/3)*512,512,512,x-size/2,y-size,size,size);
    }
    const {city,tree}=def;
    place(city.landmark,tree.bounds.cx,tree.bounds.bottom,tree.bounds.w);
    place(city.detail,13.65,4.75,1.2);
    // Keep the gateways clear and cluster street trade beside the shopfronts.
    if(city.plaza) {
      place(3,4.4,4.64,1.15);
      place(4,13.7,8.22,.94);
    } else if(city.detail===5) {
      place(5,4.42,4.5,1.02);
      place(3,13.52,8.22,1.15);
    } else {
      place(4,4.42,4.48,.9);
      place(4,13.54,8.2,.9);
    }
    for(const d of city.exits){
      if(d==="west"||d==="east"){
        const x=d==="west"?.67:17.33;
        place(1,x,4.31,1.48);place(1,x,7.92,1.48);
      }else{
        const y=d==="north"?1.64:11.86;
        place(1,7.57,y,1.48);place(1,10.43,y,1.48);
      }
    }
    ctx.restore();
  }
  function walk(map,w,ts,dt) {
    w.isMoving=false;
    if (ts<w.pauseUntil) return;
    if (!w.steps?.length) {
      const dest=w.stops[w.stopIdx++ % w.stops.length];
      w.steps=map.findPath(Math.round(w.x),Math.round(w.y),dest.x,dest.y);
      w.next=null;
      if (!w.steps.length) return;
    }
    if (!w.next) {
      const step=w.steps[0];
      w.next={x:Math.round(w.x)+step.dx,y:Math.round(w.y)+step.dy};

    }
    const dx=w.next.x-w.x,dy=w.next.y-w.y;
    const dist=Math.hypot(dx,dy);
    w.isMoving=true;
    if(dist>w.speed*dt){
      w.x+=dx/dist*w.speed*dt;
      w.y+=dy/dist*w.speed*dt;
      return;
    }
    Object.assign(w,w.next);
    w.steps.shift(); w.next=null;
    if(!w.steps.length){
      w.pauseUntil=ts+1700+Math.random()*3200;
      if(Math.random()<.32 && ts>map.nextChatter && ts>w.speechUntil){
        w.speech=w.barks[Math.floor(Math.random()*w.barks.length)];
        w.speechUntil=ts+2200;map.nextChatter=ts+3800;
      }
    }
  }
  // Sample the painted terrain once. Keep ripples on contiguous water and gusts in foliage.
  const terrain = new WeakMap();
  function sample(img) {
    const patches=[];
    terrain.set(img,patches);
    const c=document.createElement("canvas");
    c.width=240;c.height=160;
    const g=c.getContext("2d");
    g.drawImage(img,0,0,240,160);
    let px;
    try { px=g.getImageData(0,0,240,160).data; } catch { return patches; }
    const water=i=>px[i+2]>px[i]+19 && px[i+1]>px[i]+11 && px[i+2]>65;
    for(let y=2;y<158;y+=2) for(let x=2;x<238;x+=2) {
      const i=4*(y*240+x);
      const river=water(i)&&water(i+960)&&water(i-960);
      const green=px[i+1]>px[i]+4 && px[i+1]>px[i+2]+36;
      const phase=(i*0.618033989)%1;
      if(river || (green && phase<.19)) patches.push({x,y,river,p:i%71});
    }
    return patches;
  }
  function weather(ctx,img,ts,w,h) {
    const t=ts/1000;
    ctx.save();
    ctx.scale(w/240,h/160);
    for(const {x,y,river,p} of terrain.get(img)||sample(img)){
      const a=(t*.58+p*.163)%1;
      if(river){
        ctx.globalAlpha=.64*Math.sin(a*Math.PI);
        ctx.strokeStyle="#d1faff";
        ctx.lineWidth=.17;
        const v=y+3*a-1.5;
        ctx.beginPath();ctx.moveTo(x-.9,v);
        ctx.quadraticCurveTo(x,v+.5,x+.9,v+.18*Math.sin(t*6+p));ctx.stroke();
      }else{
        const gust=Math.sin(t*2.2-x*.08+p*.02);
        ctx.globalAlpha=.44+.28*gust;
        ctx.fillStyle=p%3 ? "#c0c854":"#4a681e";
        ctx.beginPath();ctx.ellipse(x+gust*.54,y+.23*Math.sin(t*4+p),.47,.2,p+gust*.64,0,Math.PI*2);ctx.fill();
      }
    }
    ctx.restore();
  }
  function driftingLeaves(ctx,tree,cw,ch,ts) {
    const t=ts/1000;
    ctx.save();
    ctx.translate(tree.bounds.cx*cw,(tree.bounds.bottom-tree.bounds.h)*ch);
    ctx.scale(2,2);
    ctx.scale(cw,ch);
    for(let i=0;i<14;i++) {
      const phase=(t*.22+i*.618)%1;
      const angle=t*3+i*11;
      const x=.68*Math.sin(i*29)+phase*1.12+.19*Math.sin(angle);
      const y=phase*2.14+.07*Math.cos(angle);
      ctx.globalAlpha=.88*Math.sin(phase*Math.PI);
      ctx.fillStyle=tree.src.includes("frostbound") ? "#fffdfa" : ["#dfb656","#9cac51","#759637"][i%3];
      ctx.beginPath();
      ctx.ellipse(x,y,.049,.019,angle,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  }
  function birds(ctx,ts,w,h) {
    const t=ts/1000;
    const x=t%17*23-24;
    if(x>265)return;
    ctx.save();
    ctx.scale(w/240,h/160);
    for(let i=0;i<4;i++){
      const y=44+Math.sin(t*.52)*24+i*3.5;
      const u=x-(i%3)*5;
      const wing=1.35*Math.sin(t*12+i*2)-.4;
      for(const shade of [true,false]){
        ctx.fillStyle=shade?"#271a113a":"#302924";
        const v=y+(shade?11:0);
        const a=u+(shade?4:0);
        ctx.beginPath();ctx.moveTo(a-2,v+wing);
        ctx.quadraticCurveTo(a-1,v-1,a,v);
        ctx.quadraticCurveTo(a+1,v-1,a+2,v+wing);
        ctx.lineTo(a,v+.68);ctx.fill();
      }
    }
    ctx.restore();
  }
  // Oakhaven's original painted buildings stay in the background layer.
  const oakOutlines = {
    tavern:"M74 137L87 117 86 105 109 94 109 75 118 75 118 90 193 46 193 59 231 92 231 119 147 177 103 159Z",
    stash:"M261 103L282 72 322 84 321 103 332 114 319 141 260 129Z",
    guild:"M49 235L118 187 131 207 176 234 176 261 131 282 105 268 78 285 55 270Z",
    forge:"M197 311L265 254 281 280 289 280 289 268 296 268 296 288 323 295 319 336 278 352 238 345 197 329Z",
    temple:"M423 316L428 261 446 246 455 251 469 233 485 252 488 270 506 292 506 325 468 339Z",
    square:"M229 185Q218 149 260 143Q308 148 293 190L296 210 245 218 232 211Z",
    market:"M336 187L334 164 371 143 384 157 405 147 432 166 433 214 423 242 374 270 337 260 352 216Z",
    outskirts:"M350 60L369 43 389 67 373 83Z"
  };
  function oakGlow(ctx,id,w,h) {
    ctx.save();
    ctx.scale(w/525,h/392);
    ctx.shadowBlur=w*.012;
    ctx.shadowColor="#ffc339";
    ctx.strokeStyle="#ffeb91";
    ctx.lineJoin="round";
    const outline=new Path2D(oakOutlines[id]);
    ctx.stroke(outline);ctx.stroke(outline);
    ctx.restore();
  }
  // Footpaths in the original village, measured in the same coordinates as the outlines.
  const villagePaths = [
    [[108,324],[171,278],[201,246],[215,203],[182,170]],
    [[24,195],[141,191],[200,199],[226,160],[273,139]],
    [[262,140],[305,159],[318,200],[343,213]],
    [[270,263],[224,237],[199,207],[171,190],[135,187]],
    [[423,316],[372,290],[323,240],[316,212],[336,198]],
    [[475,20],[451,79],[378,106],[329,148],[308,172]]
  ];
  function villageCrowd(ctx,map,ts,w,h){
    ctx.save();
    ctx.scale(w/525,h/392);
    villagePaths.forEach((path,i)=>{
      const length=path.length-1;
      const time=(ts/(1850+i*135)+i*2.31)%(2*length+4);
      const returning=time>=length+2;
      const stage=Math.min(length,returning?time-length-2:time);
      const progress=returning?length-stage:stage;
      const at=Math.min(length-1,Math.floor(progress));
      const [x,y]=path[at], [endX,endY]=path[at+1];
      const size=21;
      map.drawToken(ctx,(x+(endX-x)*(progress-at))/size-.5,
        (y+(endY-y)*(progress-at))/size-.5,size,size,{
          tokenImg:portraits[i],accent:"#ecd19b",scale:.43,
          isWanderer:true,isMoving:stage<length,ts
        });
    });
    ctx.restore();
  }
  window.OAKHAVEN.Streets={highlight,driftingLeaves,villageCrowd,oakGlow,weather,birds,arrange,hit,sprite,frontage,fixtures,walk,root};
})();
