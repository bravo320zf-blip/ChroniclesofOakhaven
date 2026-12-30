// Positions use the same 18 x 12 space as pathfinding. Building art and input share a transform.
(() => {
  const root = "images/interiors/streets/";
  const people = ["Tomas","Anya","Clara","Flint","Orsen","Jori","May","Reed","Nell","Soren","Maren","Alden","Ada","Garrick","Bess","Cora","Greta","Hanna","Nora","Kip","Lorn","Milo","Otis","Perrin"];
  const femalePeople = new Set(["Anya","Clara","Jori","May","Nell","Maren","Ada","Bess","Cora","Greta","Hanna","Nora"]);
  const villagers=Array.from({length:90},(_,i)=>
    "images/tokens/villagers/villager_"+String(i+1).padStart(2,"0")+".png");
  const adventurers=["human_bard","elf_cleric","human_rogue","dwarf_warrior","human_theurge",
    "elf_ranger","human_witch","dwarf_bard","human_druid","elf_arcanist","dwarf_cleric",
    "human_ranger","elf_sorcerer","human_paladin"].map(id=>"images/tokens/"+id+".png");
  const lines = {
    market:["How much for the lot?", "I'll take two.", "Fresh today?", "Are those Thornwood herbs?", "Fair weight on the scales!", "Save a loaf for me!", "Try the spiced apple-curd!", "Any Ironvein salt left?", "Waxed cloaks before the rain!", "Half a silver for the bundle!", "Smoked Loch Caledon trout, still warm!", "Rosewater balm for weathered hands!", "Honest brass weights on every scale!", "Fresh Cragside cheddar under wax!"],
    forge:["Is my order ready?", "Mind the sparks!", "A hinge for the gate, please.", "Keep the bellows steady!", "Fine temper on that blade.", "Need two iron cleats.", "Wait till the oil-quench cools!", "Got a nicked buckler to mend.", "Pure charcoal burns cleanest.", "Set those iron ingots by the hearth.", "Draw that wire smooth and even!", "Bronze bells ring truer than tin!", "Pump till the coals glow white!", "Fit that shield boss tight!"],
    temple:["Light one for the lost.", "Peace to you.", "Quiet, please.", "May the Dawn shield your road.", "Fresh tapers for the altar.", "Blessings on your company.", "Rest your boots by the porch.", "Dawn chimes carry far in fog.", "A prayer for safe crossings.", "Keep hope lit in dark hollows.", "Warm loaves for travelers by the steps.", "Wash road-grit at the stone basin.", "Evening vespers begin at dusk.", "Light a candle for sailors at sea."],
    stash:["Count it twice.", "Keep the receipt.", "A deposit, please.", "Every lock checked at dawn.", "Safe behind iron doors.", "Gold travels lighter in the ledger.", "Seal the strongbox before marching.", "Gareth's tumblers never jam.", "Spare gear waits right where you left it.", "Better in the vault than lost in a bog.", "Heavy iron keys never leave the desk.", "Stamp the wax before locking the coffer.", "Travel light; leave your relics safe.", "Not a single copper unaccounted for."],
    guild:["Any work by the river?", "Who's leading the patrol?", "Just signed on.", "Check the bounty slate!", "Training starts at sunrise.", "Need a scout for the east road.", "Keep your shield-arm high!", "Fresh ink on the war-map!", "Spare arrows in the supply bin.", "Read the rumors before marching.", "Check your rope and bedroll at muster.", "Study the quarry-hound tracks!", "Hold the doorway, flank the flanks!", "Two antidotes in every field-kit!"],
    tavern:["One more round?", "Smells like stew!", "A seat by the fire.", "Any news from Crown Reach?", "Warm cider after the rain!", "Save a crust for the road.", "Bram's cellar never runs dry!", "Who's tuning the fiddle tonight?", "Pull up a bench, traveler!", "Heard tales from Wyrm Ridge?", "Silver-pear wine from Sylvanor!", "Pass the mutton pie, friend!", "Sing us a Frostfall ballad!", "Pull your boots close to the bricks!"],
    docks:["Tide's turning fast!", "Check the mooring lines!", "Fresh catch off the quay!", "Unload the salt-barrels!", "Fair winds to the harbor!", "Coil that hemp line dry!", "Beacon's burning amber tonight!", "Watch the slick pier-planks!", "Silver trout off the early boat!", "Hoist the herring casks aboard!", "Fog-horn's blowing off the point!", "Patch that bilge-bucket tight!", "Icebreakers cleared the north channel!"],
    gates:["Papers ready at the arch!", "Keep your lantern lit past dusk.", "Wagons single-file!", "Watch reports clear roads.", "All tolls tallied before sunset.", "Check the portcullis chains!", "Two blasts on the horn for riders!", "Step aside for the post-courier!", "Stay on the cobbled verge after dark.", "Fresh water for the pack-mules!", "Swap that rotted bridge plank today.", "Hold your hood back at the gate-lamp!", "Post-rider coming through from Crown Reach!"],
    street:["Bread, still warm!", "Apples for the inn.", "Post for the guild!", "Back before sundown.", "Safe travels.", "Market's open!", "Flowers for the shrine.", "Which way to the inn?", "Mind the puddles by the well.", "Fresh horses at the south gate!", "Caravan's in from Briarwatch!", "Keep your cloak dry tonight.", "Bell-ringing at dusk!", "Fine weather for the road.", "Lanterns lit along the lane!", "Chimney-smoke smells like cedar!", "Heard the town crier this morning?", "Check your boots before the ford!", "Fresh bundles of river-reeds for the roof!", "Lye-soap and lavender boiling in the yard!", "Blue slate tiles off the Cragside cart!", "New notices nailed to the square post!"]
  };
  function seed(id) {
    let n = 17;
    for (const ch of id) n = Math.imul(n,31) + ch.charCodeAt(0) >>> 0;
    return n;
  }

  // Deal without replacement. Stagger the adventurer slot so even small rooms
  // get one visit per ten days per seat, without changing the game's RNG.
  function crowdPortraits(id,day,count,reserved=[]) {
    const used=new Set(reserved.filter(Boolean).map(src=>src.split(/[?#]/)[0].split("/").pop()));
    const available=pool=>pool.filter(src=>!used.has(src.split("/").pop()));
    const locals=available(villagers), guests=available(adventurers);
    let state=seed(day+":"+id);
    function take(pool){
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      return pool.splice(Math.floor(state/4294967296*pool.length),1)[0];
    }
    const phase=(seed(id)+day)%10;
    return Array.from({length:count},(_,i)=>
      take(guests.length && ((phase+i)%10===0 || !locals.length) ? guests : locals));
  }

  function crowd(id, service, count, stops) {
    return Array.from({length:count}, (_,i) => {
      const actor = (seed(id) + i * 3) % people.length;
      const name = people[actor];
      const chatter = lines[service] || lines.street;
      return {name, gender:femalePeople.has(name)?"female":"male", pedestrian:true,
        stops:stops.map((_,j)=>stops[(i+(i%2 ? -j : j)+stops.length)%stops.length]),
        barks:service === "street" ? [chatter[actor%chatter.length], chatter[(actor+5)%chatter.length]] : chatter};
    });
  }
  // Five interchangeable street plans. Each triple gives center, southern edge
  // and available width in map tiles. Leave the four approach lanes clear.
  const plans = [
    [[3,4.2,3.7],[6.5,3.15,2.8],[11.6,3.8,3.4],[15,4.35,3],
     [2.9,9.7,3.2],[6.35,10.55,3.35],[11.55,9.95,3.2],[15,9.15,3.05]],
    [[2.9,3.5,3],[6.2,4.1,3.35],[11.6,3.2,2.8],[14.9,4.35,3.55],
     [3.15,9.1,3.45],[6.55,10.1,2.9],[11.65,10.35,3.4],[15,9.45,3]],
    [[3.15,4.3,3.7],[6.6,3.5,2.85],[11.45,4.25,3.15],[14.95,3.45,3.5],
     [3,10.2,3.3],[6.45,9.3,3.2],[11.5,9.4,3.1],[14.95,10.25,3.5]],
    [[2.95,3.65,3.2],[6.4,4.25,3.35],[11.65,4.05,3.6],[15.1,3.1,2.7],
     [3.15,9.2,3.55],[6.6,10.2,2.95],[11.55,10.4,3.1],[14.95,9.65,3.5]],
    [[3,4.35,3.55],[6.45,3.4,3.05],[11.5,3.25,3],[14.9,4.2,3.55],
     [2.85,9.15,3],[6.15,10.35,3.4],[11.65,9.55,3.4],[15.1,10.25,3.05]]
  ];
  const layouts={
    briarwatch:0,riverwood:1,stonebridge:2,bramblewood:3,millers_crossing:4,emberton:2,
    blackwater:1,bogsend:4,brahrwatch:0,cragside:3,loch_caledon:1,varad_loch:2,
    ironvein:4,duskwood:2,pirate_bay_east:0,eldergrove:3,pirate_bay_north:1,icewind_vale:4
  };
  const paintedCenters=new Set(["briarwatch","riverwood","stonebridge","bramblewood",
    "millers_crossing","emberton","blackwater","bogsend"]);
  function townPlots(node,index=layouts[node.parentLocId] ?? seed(node.id)%plans.length){
    // Fit the two neighbors together, reserving the central road and the
    // side margins. A recessed site must still accommodate a full roof.
    const bank=["riverwood","blackwater"].includes(node.parentLocId);
    const pier=["loch_caledon","pirate_bay_east","pirate_bay_north","eldergrove"].includes(node.parentLocId);
    return plans[index].map(([cx,bottom,w],i)=>{
      const top=i<4, inner=i%4===1 || i%4===2;
      const west=cx<9;
      const pair=i^1;
      const split=4.78+(w-plans[index][pair][2])*(inner ? -.18 : .18);
      const outerEdge=1.32, innerEdge=8.12, halfGap=.045;
      const start=inner ? split+halfGap : outerEdge;
      const end=inner ? innerEdge : split-halfGap;
      w=end-start;
      cx=west ? (start+end)/2 : 18-(start+end)/2;
      if(top){
        bottom=3.88+(bottom-3.1)*(inner ? .36 : .69);
      } else if(inner){
        bottom=bank ? 10.04 : 10.56+(bottom-9.3)*.38;
      } else {
        bottom=9.38+(bottom-9.1)*.8;
        if(bank)bottom=Math.min(bottom,9.65);
      }
      if(pier && i===4){cx=3.78;bottom=9.14;w=2.72;}
      if(pier && i===5){cx=6.7;w=2.84;}
      const y=top ? (bottom>4.3?5:4) : 6;
      // Leave a continuous route below the well, including diagonal corners.
      const ceiling=top ? .6 : inner ? 7.56 : 7;
      const h=Math.min(w*1.1,bottom-ceiling);
      return {cx,bottom,w,h,capacity:w,width:w,ceiling:bottom-h,x:Math.floor(cx),y,top,
        cutout:true,flip:!!(seed(node.id+"face"+i)&1)};
    });
  }
  function townArt(biome,kind,variant){
    return root+"towns/"+biome+"_"+kind+"_"+variant+".webp";
  }
  // Generic illustrated district loader backed by data/maps/illustrated_districts.js.
  function illustratedDistrict(node,street,spec) {
    const slots=spec.lots.map((lot,i)=>{
      const xs=[],ys=[];
      for(let j=0;j<lot.points.length;j+=2){
        xs.push(lot.points[j]*18/1536);
        ys.push(lot.points[j+1]*12/1024);
      }
      const w=Math.max(...xs)-Math.min(...xs), bottom=Math.max(...ys);
      return {x:lot.x,y:lot.y,top:i<4,cx:Math.min(...xs)+w/2,bottom,w,h:bottom-Math.min(...ys),capacity:w,
        outline:xs.map((v,j)=>[v,ys[j]])};
    });
    const grid=spec.grid.map(row=>row.split(""));
    for(const [dir,ov] of Object.entries(spec.exits || {})){
      const zone=street.triggerZones.find(z=>z.dir===dir);
      if(zone){
        for(const k of ["x1","y1","x2","y2","walkTo"]){
          if(ov[k]!==undefined) zone[k]=ov[k];
        }
      }
      if(ov.spawn) street.spawnsByDir[dir]=ov.spawn;
    }
    street.grid=grid.map(row=>row.join(""));
    street.spawn=spec.spawn;
    street.street=street.illustrated=true;
    street.illustratedWeather=!!spec.weather;
    const stops=[];
    for(const s of slots) if(!stops.some(p=>p.x===s.x&&p.y===s.y)) stops.push({x:s.x,y:s.y});
    for(const s of (spec.extraStops || [])) if(!stops.some(p=>p.x===s.x&&p.y===s.y)) stops.push({x:s.x,y:s.y});
    if(node.city) planCity(node,street,stops,grid);
    else {
      stops.sort((a,b)=>Math.abs(b.x-6)-Math.abs(a.x-6));
      street.wanderers=crowd(node.id,"street",6,stops);
    }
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
  function highlight(ctx,lot,cw,ch,label){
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
    if(label){
      ctx.shadowBlur=0;
      ctx.shadowColor="transparent";
      const fs=Math.max(11,Math.round(ch*.22));
      ctx.font=`700 ${fs}px sans-serif`;
      const tw=ctx.measureText(label).width+18;
      const th=fs+10;
      const bx=Math.max(tw/2+8,Math.min(18*cw-tw/2-8,lot.cx*cw));
      const by=Math.max(th/2+6,(lot.bottom-lot.h)*ch-th/2-4);
      ctx.fillStyle="rgba(12, 10, 9, 0.88)";
      ctx.strokeStyle="rgba(251, 191, 36, 0.92)";
      ctx.lineWidth=1.5;
      ctx.beginPath();
      if(ctx.roundRect) ctx.roundRect(bx-tw/2,by-th/2,tw,th,8);
      else ctx.rect(bx-tw/2,by-th/2,tw,th);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign="center";
      ctx.textBaseline="middle";
      ctx.fillStyle="#fef08a";
      ctx.fillText(label,bx,by+.5);
    }
    ctx.restore();
  }
  // Market tents are much wider than the houses. Reserve their full frontage
  // before computing collision, hover masks and the return tile.
  function placeMarket(node,slots){
    const market=slots[0];
    if(node.id==="poi_riverwood"){
      // The two clearings step down from the west path toward the bridge.
      // Anchor the tents on the upper pad and the herbalist west of the railing.
      Object.assign(market,{cx:2.72,bottom:7.95,w:3.84,width:3.84,capacity:3.84,
        ceiling:5.6,h:2.35,x:2,y:5});
      const herbalist=slots[5];
      Object.assign(herbalist,{cx:6.11,bottom:9.73,w:2.9,width:2.9,capacity:2.9,
        ceiling:7.25,h:2.48,x:6,y:6});
      return;
    }
    const side=Math.sign(market.cx-9);
    const outer=Math.abs(market.cx-9)>4;
    const neighbor=slots.find(s=>s!==market && s.top===market.top && Math.sign(s.cx-9)===side);
    const emberton=node.id==="poi_emberton";
    const shift=emberton ? .31 : outer ? .23 : .4;
    const direction=outer ? -side : side;
    neighbor.cx+=direction*shift;
    neighbor.x=Math.floor(neighbor.cx);
    const edge=outer ? 9+side*8.14 : 9+side*.63;
    const join=neighbor.cx-direction*(neighbor.w/2+.06);
    market.cx=(edge+join)/2;
    market.w=market.width=market.capacity=Math.abs(edge-join);
    market.x=Math.floor(market.cx);
    if(emberton){
      // The southeast dirt pad is beside the eastern road, above the stream.
      market.bottom=8.53;
      market.ceiling=6.02;
      market.y=5;
      market.x=14; // Leave the eastern arrival tile free.
    }
    market.h=market.bottom-market.ceiling;
  }
  // Keep the standard lot and sprite dimensions. Only move the foundations
  // and approach tiles to follow the hillside and the curve of the ford.
  function millersCrossing(slots){
    const sites=[
      [2.87,8.08,3,5], // market
      [11.65,9.82,11,6], // vault
      [11.16,3.55,11,4], // inn
      [6.66,10.05,6,6], // guildhall
      [6.46,3.43,6,4], // forge
      [3.09,3.94,3,4], // herbalist
      [15.1,8.91,14,5], // temple
      [14.58,3.99,14,4] // armory
    ];
    sites.forEach(([cx,bottom,x,y],i)=>{
      Object.assign(slots[i],{cx,bottom,x,y,ceiling:bottom-slots[i].h});
    });
  }
  // Northwater has no northern exit. Use that space to keep the west end
  // of the market clear of the cliff and the eastern road open.
  function northwater(slots){
    const sites=[
      [4.16,4.82,4.08,3.56,4,5], // market
      [6.66,10.48,3.56,2.91,6,6], // vault
      [3.18,9.31,3.25,3.29,3,5], // inn
      [15.35,4.6,3.55,3.91,15,5], // guildhall
      [7.94,4.2,3.4,3.64,7,4], // forge
      [11.62,4.22,3.64,3.65,11,4], // herbalist
      [11.55,10.83,3.4,3.27,11,6], // temple
      [14.97,10.21,3.34,3.21,14,6] // armory
    ];
    sites.forEach(([cx,bottom,w,h,x,y],i)=>{
      Object.assign(slots[i],{cx,bottom,w,h,x,y,ceiling:bottom-h,width:w,capacity:w});
    });
    slots[0].flip=!slots[0].flip;
  }
  // Foundation heights in map tiles, west to east across the north and
  // south banks. Keep the existing service shuffle and full cutout sizes.
  const townBaselines={
    poi_briarwatch:     [4.49,3.9,4.12,4.31, 9.1,10.05,10.04,8.45],
    poi_riverwood:      [4.14,4.23,3.91,4.46,7.95,9.73,10.48,9.21],
    poi_stonebridge:    [4.48,4.0,4.14,4.2,  9.1,10.12,9.93,8.9],
    poi_bramblewood:    [4.24,4.21,4.18,3.89,8.58,10.02,10.06,9.02],
    poi_emberton:       [4.49,4.01,4.16,4.11,9.29,10.16,9.98,8.53],
    poi_blackwater:     [4.14,4.23,3.91,4.49,8.93,10.1,9.91,8.98],
    poi_bogsend:        [4.45,3.96,3.94,4.46,8.39,10.08,10.19,9.16],
    poi_brahrwatch:     [4.49,4.12,4.28,4.49, 9.15,10.39,10.82,9.08],
    poi_cragside:       [4.39,4.24,4.41,4.03,9.18,10.87,10.46,9.24],
    poi_loch_caledon:   [4.39,4.26,4.04,4.49,9.03,10.66,10.37,9.47],
    poi_varad_loch:     [4.49,4.15,4.38,4.24,8.87,9.86,10.6,9.56],
    poi_ironvein:       [4.49,4.14,4.01,4.49,9.17,10.38,10.67,9.64],
    poi_duskwood:       [4.49,4.22,4.31,4.19,9.28,10.57,10.24,9.45],
    poi_pirate_bay_east:[4.49,4.11,4.28,4.49,8.83,9.97,10.81,9.54],
    poi_eldergrove:     [4.36,4.27,4.4,4.03, 7.34,9.87,10.97,9.51],
    poi_icewind_vale:   [4.49,4.18,4.05,4.49,9.21,10.38,10.71,9.55]
  };
  function alignFrontages(id,slots){
    const row=townBaselines[id];
    if(!row)return;
    const ordered=slots.slice().sort((a,b)=>Number(b.top)-Number(a.top)||a.cx-b.cx);
    ordered.forEach((s,i)=>{
      s.bottom=row[i];
      if(id==="poi_eldergrove" && (i===4 || i===5)){
        // Leave the bridge landing clear along the west bank.
        s.cx+=i===4 ? .12 : .29;
        s.x=Math.floor(s.cx);
      }
      if(s!==slots[0])s.h=Math.max(s.h,id==="poi_eldergrove" && i===4 ? 2.4 : 2.94);
      s.ceiling=s.bottom-s.h;
      s.y=s.top ? (s.bottom<4.5?4:5) : (s.ceiling>6.5?6:5);
      if(id==="poi_eldergrove" && i===4)s.x=5; // Approach beside the eastern anvil.
    });
  }
  function arrange(node,street) {
    const spec=window.OAKHAVEN?.ILLUSTRATED_DISTRICTS?.[node.id];
    if(spec) return illustratedDistrict(node,street,spec);
    let n=seed(node.id);
    const rand=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);
    const slots=node.city ? [] : townPlots(node);
    street.paintedCenter=!node.city && paintedCenters.has(node.parentLocId);
    // Preserve the original shuffle so existing homes and businesses keep their IDs.
    if(node.city) for(const top of [true,false]){
      const open=top ? node.exits.north : node.exits.south;
      if(!open)rand(); // Consume the former closed-road variation.
      const high=rand()<.5;
      for(let i=0;i<4;i++){
        const inset=(i%2===0)===high;
        const jitter=(rand()-.5)*.14;
        const inner=i===1 || i===2;
        const cx=[3.26,6.05,11.95,14.74][i]+jitter;
        // Stagger the street fronts while keeping roofs inside the paved area.
        const north=inner ? (inset?3.93:3.72) : (inset?4.42:4.02);
        const south=inner ? (inset?10.06:10.25) : (inset?9.42:9.64);
        const bottom=top?north:south;
        const width=2.35+rand()*.26;
        const y=top ? Math.ceil(bottom-.48) : bottom<8 ? 5 : bottom<9.7 ? 6 : 7;
        slots.push({cx,bottom,width,x:Math.floor(cx),y,top,flip:rand()<.5});
      }
    }
    if(!node.exits.west || !node.exits.east)rand();
    if(node.city) for(let i=0;i<slots.length;i++){
      const s=slots[i];
      const gap=Math.min(i%4?s.cx-slots[i-1].cx:Infinity,i%4<3?slots[i+1].cx-s.cx:Infinity);
      const lane=Math.abs(s.cx-9)-1.2;
      s.ceiling=s.top ? 1.55 : s.y+.84;
      const headroom=s.bottom-s.ceiling;
      s.capacity=Math.min(gap-.14,lane*2,2*(Math.min(s.cx,18-s.cx)-.8),headroom/.79);
      if(s.capacity<1.75)throw Error("Insufficient clear ground in "+node.id);
    }
    for(let i=7;i>0;i--){
      const j=Math.floor(rand()*(i+1));
      [slots[i],slots[j]]=[slots[j],slots[i]];
    }
    if(!node.city)placeMarket(node,slots);
    if(!node.city)alignFrontages(node.id,slots);
    if(node.id==="poi_millers_crossing")millersCrossing(slots);
    if(node.id==="poi_pirate_bay_north")northwater(slots);
    const grid=street.grid.map(r=>r.split(""));
    street.spawn={x:6,y:5};
    const canopy={emerald_heartland:0,shadowfen:1,highland_moors:2,ironreach:3,sylvan_canopy:4,mystic_reach:5,ashlands:3};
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
    if(!node.city){
      for(const y of [3,8])for(const x of [7,10])grid[y][x]="#";
      for(let y=4;y<=7;y++)for(let x=1;x<=16;x++){
        grid[y][x]=(y===7 && (x<7||x>10)) || ((y===5||y===6)&&(x===8||x===9)) ? "#" : ".";
      }
      // Painted landmarks end above the southern footpath on row six.
      if(street.paintedCenter)grid[6].fill(".",8,10);
      if(node.id==="poi_millers_crossing"){
        // The standing stones sit a row farther north than a typical square.
        grid[3].fill(".",7,10);
        grid[4].fill("#",8,10);
      }
    }
    for(const s of slots){
      if(s.cutout){
        for(let y=3;y<=8;y++)for(let x=1;x<=16;x++){
          if(Math.abs(x+.5-s.cx)<s.w/2 && y+.5>s.ceiling && y+.5<s.bottom)grid[y][x]="#";
        }
      }
      if(grid[s.y][s.x]==="#" && s.x>=7 && s.x<=10) throw Error("Blocked doorway: "+node.id);
      grid[s.y][s.x]=".";
    }
    street.grid = grid.map(row=>row.join(""));
    street.street = true;
    const stops=slots.map(s=>({x:s.x,y:s.y}));
    if(node.city)planCity(node,street,stops,grid);
    else {
      // Begin at separate doorsteps, away from the party spawn and travel lanes.
      stops.sort((a,b)=>Math.abs(b.x-6)-Math.abs(a.x-6));
      street.wanderers=crowd(node.id,"street",6,stops);
    }
    const size=street.city?.landmark===0 ? 4.68 : 3.72;
    const w=node.city ? size : 2.75;
    const h=node.city ? size : 2.82;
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
  function fit(img,b){
    if(!b.cutout || !img?._ready)return b;
    const ratio=img.naturalWidth/img.naturalHeight;
    return {...b,w:Math.min(b.w,b.h*ratio),h:Math.min(b.h,b.w/ratio)};
  }
  function hit(npc,img,x,y) {
    const b=fit(img,npc.lot);
    if(b.outline)return inside(b.outline,x,y);
    const u=(x-b.cx)/b.w+.5;
    const v=(y-b.bottom)/b.h+1;
    // The aisle between the tents belongs to the market too.
    if(!b.cutout && npc.kind==="market" && Math.hypot(u-.5,v-.52)<.26) return true;
    return contains(img,b.flip?1-u:u,v);
  }
  function sprite(ctx,img,b,cw,ch,glow) {
    if (!img?._ready) return;
    ctx.save();
    b=fit(img,b);
    ctx.translate(b.cx*cw,b.bottom*ch);
    if (b.flip) ctx.scale(-1,1);
    const w=b.w*cw,h=b.h*ch;
    // Keep painted steps and roots in direct contact with the ground.
    ctx.shadowColor="transparent";
    if (glow) {
      ctx.shadowOffsetY=0;
      ctx.shadowColor="#ffcb44";
      ctx.shadowBlur=Math.max(5,cw*.15);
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
    const gate=/Gate|Barbican|Watch|Approach/.test(title);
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
      const wx=Math.max(2,Math.min(15,x)), wy=Math.max(2,Math.min(9,y));
      if(grid[wy]?.[wx]==="." && !stops.some(p=>p.x===wx&&p.y===wy)) stops.push({x:wx,y:wy});
    }
    for(const [x,y] of [[4,6],[13,5],[6,6],[11,5],[3,5],[14,6],[9,8],[8,3],[5,5],[12,6],[4,5],[13,6]]) {
      if(stops.length>=14)break;
      if(grid[y][x]==="." && !stops.some(p=>p.x===x&&p.y===y))stops.push({x,y});
    }
    for(let y=1;y<=10 && stops.length<14;y++) for(let x=1;x<=16 && stops.length<14;x++) {
      if(grid[y][x]==="." && !stops.some(p=>p.x===x&&p.y===y))stops.push({x,y});
    }
    street.wanderers=crowd(node.id,"street",14,stops);
    const cityPool = cargo ? lines.docks : plaza ? lines.market : garden ? lines.temple : gate ? lines.gates : lines.street;
    for(const [i,w] of street.wanderers.entries()){
      if(i%3===0)w.barks=[cityPool[i%cityPool.length], cargo?"The next shipment's due at dusk.":plaza?"Last call for fresh bread!":garden?"Quiet steps through the sanctuary.":gate?"Keep your pass handy at the gate!":"Make way for the watch!"];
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
    for(let y=2;y<158;y+=2) for(let x=2;x<238;x+=2) {
      const i=4*(y*240+x);
      const green=px[i+1]>px[i]+4 && px[i+1]>px[i+2]+36;
      const phase=(i*0.618033989)%1;
      if(green && phase<.19) patches.push({x,y,p:i%71});
    }
    return patches;
  }
  function weather(ctx,img,ts,w,h,opts={}) {
    const t=ts/1000;
    if(!opts.skipWater){
      const M=window.OAKHAVEN.MapTerrain;
      M.drawWater(ctx,w,h,ts,M.fromImage(img,opts.src||img.src,18,12,{flip:!!opts.flip,crop:opts.crop||null,biome:opts.biome||""}));
    }
    if(opts.waterOnly||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches||window.document?.body?.classList.contains("oh-reduced-motion"))return;
    ctx.save();ctx.scale(w/240,h/160);
    for(const {x,y,p} of terrain.get(img)||sample(img)){
      const gust=Math.sin(t*2.2-x*.08+p*.02);
      ctx.globalAlpha=.44+.28*gust;ctx.fillStyle=p%3?"#c0c854":"#4a681e";
      ctx.beginPath();ctx.ellipse(x+gust*.54,y+.23*Math.sin(t*4+p),.47,.2,p+gust*.64,0,Math.PI*2);ctx.fill();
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
  // Coordinates are in the 525x392 reference space matching images/oakhaven-village.webp (2400x1792).
  const OAK_REF_W = 525, OAK_REF_H = 392;
  const oakOutlines = {
    tavern: [[75,137],[93,121],[93,106],[108,95],[108,76],[118,76],[118,90],[193,47],[204,70],[217,92],[214,118],[147,175],[103,158]],
    stash:  [[260,101],[288,70],[322,86],[321,98],[332,110],[328,127],[313,134],[300,141],[262,127]],
    guild:  [[49,232],[89,204],[121,189],[162,224],[161,252],[132,281],[106,267],[80,282],[54,263]],
    forge:  [[205,302],[265,254],[287,277],[287,267],[297,267],[297,283],[321,300],[320,326],[287,345],[257,335],[241,344],[207,323]],
    temple: [[422,311],[424,285],[445,263],[449,253],[457,238],[466,232],[476,238],[483,252],[485,261],[509,280],[509,303],[491,326],[468,337],[446,336]],
    square: [[231,197],[238,193],[228,178],[231,160],[241,147],[255,143],[272,145],[287,155],[293,173],[287,190],[279,196],[295,195],[295,211],[285,213],[266,213],[246,215],[245,221],[232,218]],
    market: [[335,165],[352,162],[358,149],[368,144],[398,147],[428,173],[430,213],[412,248],[376,271],[344,261],[342,238],[368,236],[376,216],[365,187],[335,186]]
  };
  const oakOutskirtsZone = [[472,0],[506,0],[494,34],[462,78],[442,66],[462,24]];
  function oakHit(nx, ny) {
    const px = nx * OAK_REF_W, py = ny * OAK_REF_H;
    for (const [id, pts] of Object.entries(oakOutlines)) {
      if (inside(pts, px, py)) return id;
    }
    return null;
  }
  function oakOutskirtsHit(nx, ny) {
    return inside(oakOutskirtsZone, nx * OAK_REF_W, ny * OAK_REF_H);
  }
  function oakGlow(ctx, id, w, h, label) {
    const pts = oakOutlines[id];
    if (!pts || !pts.length) return;
    const sx = w / OAK_REF_W, sy = h / OAK_REF_H;
    let minX = Infinity, maxX = -Infinity, minY = Infinity;
    ctx.save();
    ctx.beginPath();
    pts.forEach(([x, y], i) => {
      const px = x * sx, py = y * sy;
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.shadowColor = "#ffcb44";
    ctx.shadowBlur = w * 0.014;
    ctx.strokeStyle = "#ffdf88";
    ctx.lineWidth = Math.max(1.5, w * 0.0028);
    ctx.lineJoin = "round";
    ctx.fillStyle = "rgba(255, 207, 88, 0.14)";
    ctx.fill();
    ctx.stroke();
    if (label) {
      ctx.shadowBlur = 0;
      ctx.shadowColor = "transparent";
      const fs = Math.max(11, Math.round(h * 0.028));
      ctx.font = `700 ${fs}px sans-serif`;
      const tw = ctx.measureText(label).width + 18;
      const th = fs + 10;
      const bx = Math.max(tw / 2 + 8, Math.min(w - tw / 2 - 8, (minX + maxX) / 2));
      const by = Math.max(th / 2 + 6, minY - th / 2 - 4);
      ctx.fillStyle = "rgba(12, 10, 9, 0.88)";
      ctx.strokeStyle = "rgba(251, 191, 36, 0.92)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx - tw / 2, by - th / 2, tw, th, 8);
      else ctx.rect(bx - tw / 2, by - th / 2, tw, th);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fef08a";
      ctx.fillText(label, bx, by + 0.5);
    }
    ctx.restore();
  }
  // Matches the battlemap Warm Sunlight Edge Rays in js/town_interiors.js (no exit name/arrow spoilers).
  function oakOutskirtsGlow(ctx, w, h, ts, a) {
    if (!a || a <= 0.01) return;
    const unit = Math.min(w, h) * 0.09;
    const ox = w * 0.938, oy = -h * 0.015;
    const nx = -0.52, ny = 0.854;
    const txV = 0.854, tyV = 0.52;
    const halfSpan = Math.min(w, h) * 0.12;
    const reach = Math.min(w, h) * 0.30;

    ctx.save();
    ctx.globalCompositeOperation = "screen";

    // 1. Soft radial sun-bloom pouring inward from outside the NE road edge
    const bloom = ctx.createRadialGradient(ox, oy, unit * 0.15, ox, oy, reach);
    bloom.addColorStop(0, `rgba(255, 248, 214, ${(0.72 * a).toFixed(3)})`);
    bloom.addColorStop(0.35, `rgba(253, 214, 110, ${(0.38 * a).toFixed(3)})`);
    bloom.addColorStop(0.72, `rgba(245, 178, 56, ${(0.12 * a).toFixed(3)})`);
    bloom.addColorStop(1, "rgba(245, 178, 56, 0)");
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(ox, oy, reach, 0, Math.PI * 2);
    ctx.fill();

    // 2. Crisp warm rim glow along the outer edge of the NE trail opening
    const edgeX1 = ox + txV * (-halfSpan), edgeY1 = oy + tyV * (-halfSpan);
    const edgeX2 = ox + txV * halfSpan, edgeY2 = oy + tyV * halfSpan;
    const rim = ctx.createLinearGradient(ox, oy, ox + nx * (unit * 0.85), oy + ny * (unit * 0.85));
    rim.addColorStop(0, `rgba(255, 251, 232, ${(0.88 * a).toFixed(3)})`);
    rim.addColorStop(1, "rgba(253, 224, 120, 0)");
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.moveTo(edgeX1, edgeY1);
    ctx.lineTo(edgeX2, edgeY2);
    ctx.lineTo(edgeX2 + nx * (unit * 0.9), edgeY2 + ny * (unit * 0.9));
    ctx.lineTo(edgeX1 + nx * (unit * 0.9), edgeY1 + ny * (unit * 0.9));
    ctx.closePath();
    ctx.fill();

    // 3. Fanning volumetric golden sunbeam shafts
    for (let i = 0; i < 6; i++) {
      const frac = -0.82 + (i / 5) * 1.64;
      const sway = Math.sin(ts * 0.0022 + i * 1.15) * 0.08;
      const bOffset = (frac * 0.65) * halfSpan;
      const tipOffset = (frac * 1.32 + sway) * halfSpan;
      const beamLen = unit * (2.55 + (i % 2) * 0.55 + Math.sin(ts * 0.0026 + i) * 0.16);
      const sHalf = unit * 0.16;
      const eHalf = unit * 0.44;
      const bx = ox + txV * bOffset;
      const by = oy + tyV * bOffset;
      const txP = ox + nx * beamLen + txV * tipOffset;
      const tyP = oy + ny * beamLen + tyV * tipOffset;

      const rayGrad = ctx.createLinearGradient(bx, by, txP, tyP);
      rayGrad.addColorStop(0, `rgba(255, 246, 204, ${(0.44 * a).toFixed(3)})`);
      rayGrad.addColorStop(0.55, `rgba(253, 211, 102, ${(0.18 * a).toFixed(3)})`);
      rayGrad.addColorStop(1, "rgba(253, 211, 102, 0)");
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(bx - txV * sHalf, by - tyV * sHalf);
      ctx.lineTo(bx + txV * sHalf, by + tyV * sHalf);
      ctx.lineTo(txP + txV * eHalf, tyP + tyV * eHalf);
      ctx.lineTo(txP - txV * eHalf, tyP - tyV * eHalf);
      ctx.closePath();
      ctx.fill();
    }

    // 4. Drifting golden sun-motes along the incoming light
    for (let m = 0; m < 7; m++) {
      const prog = ((ts * 0.00028 + m * 0.143) % 1);
      const spread = (Math.sin(m * 2.3 + ts * 0.0014) * 0.85) * halfSpan;
      const mx = ox + nx * (unit * (0.28 + prog * 2.1)) + txV * spread;
      const my = oy + ny * (unit * (0.28 + prog * 2.1)) + tyV * spread;
      const mAlpha = a * Math.sin(prog * Math.PI) * 0.65;
      ctx.fillStyle = `rgba(255, 249, 218, ${mAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(1.2, unit * 0.045), 0, Math.PI * 2);
      ctx.fill();
    }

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
  let villageKey, villageFaces;
  function villageCrowd(ctx,map,ts,w,h){
    const day=window.OAKHAVEN.getWorldTime?.()?.day || 1;
    const reserved=[map.hooks?.getHeroToken?.()?.src,...(map.hooks?.getPartyCompanions?.() || []).map(p=>p.portraitSrc)];
    const key=[day,...reserved].join("|");
    if(key!==villageKey){
      villageFaces=crowdPortraits("oakhaven",day,villagePaths.length,reserved);
      villageKey=key;
    }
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
          tokenImg:villageFaces[i],accent:"#ecd19b",scale:.43,
          isWanderer:true,isMoving:stage<length,ts
        });
    });
    ctx.restore();
  }
  window.OAKHAVEN.Streets={townArt,townPlots,seed,highlight,driftingLeaves,crowdPortraits,villageCrowd,oakGlow,oakHit,oakOutskirtsHit,oakOutskirtsGlow,weather,birds,arrange,hit,sprite,frontage,fixtures,walk,root};
})();
