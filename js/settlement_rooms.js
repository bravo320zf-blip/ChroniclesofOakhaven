// Buildings double as clickable doors. A room has its own ID and return tile,
// while its district remains the hero's current world location.
(() => {
  const services = {
    market: ["🧺", "Market", "market"],
    stash: ["🔐", "Vault", "stash"],
    tavern: ["🍺", "Inn", "tavern"],
    guild: ["📜", "Guildhall", "guild"],
    forge: ["⚒️", "Smithy", "forge"],
    apothecary: ["⚗️", "Apothecary", "market"],
    temple: ["☀️", "Sanctuary", "temple"],
    armory: ["🛡️", "Outfitter", "market"]
  };
  // Floor plans for buildings without a standalone Oakhaven equivalent.
  // Rectangles are inclusive blocked tiles in the 18 x 12 battlemap.
  const plans = {
    home: {
      furniture:[[1,1,4,4],[6,1,9,1],[6,3,7,4],[1,5,7,5],[9,5,16,5],
        [10,1,10,4],[11,1,16,1],[12,3,14,4],[15,2,16,4],[1,6,1,10],
        [3,7,5,9],[12,6,16,9],[2,10,3,10],[15,10,16,10]],
      patrol:[[8,7],[8,4],[8,2],[8,6],[11,6],[11,9],[8,9]]
    },
    cottage: {
      furniture:[[1,1,7,2],[8,1,11,1],[12,1,16,4],[1,4,2,9],[3,3,5,6],
        [1,10,5,10],[12,6,16,8],[12,10,16,10]],
      patrol:[[6,6],[6,3],[10,3],[10,8],[6,8]]
    },
    loft: {
      furniture:[[1,1,5,4],[6,1,11,2],[13,1,16,4],[15,5,16,10],
        [1,5,1,10],[3,6,5,8],[1,10,4,10],[12,6,14,10]],
      patrol:[[7,7],[7,3],[11,3],[11,9],[7,9]]
    },
    apothecary: {
      furniture:[[1,1,1,10],[2,1,10,1],[13,1,14,3],[16,1,16,10],
        [2,4,8,4],[11,4,13,5],[3,7,5,8],[12,7,14,8],[2,10,5,10],[12,10,15,10]],
      patrol:[[5,3],[3,3],[7,3]], counter:{x:5,y:5},
      visits:[[5,5],[10,5],[11,8],[7,9],[3,6],[10,3]]
    },
    armory: {
      furniture:[[1,1,1,10],[2,1,13,1],[15,1,16,10],[2,4,6,6],
        [9,4,14,4],[13,6,14,6],[10,7,12,8],[3,8,6,9],[13,9,15,10]],
      patrol:[[11,3],[9,3],[13,3]], counter:{x:11,y:5},
      visits:[[11,5],[7,6],[4,7],[8,9],[12,9],[7,3]]
    }
  };
  const points = pairs => pairs.map(([x,y])=>({x,y}));
  function extraRoom(kind,id,occupied,market) {
    const plan=plans[kind];
    const grid=Array.from({length:12},(_,y)=>Array.from({length:18},(_,x)=>
      y===11 && (x===8 || x===9) ? "E" : !x || !y || x===17 || y===11 ? "#" : "."));
    for(const [left,top,right,bottom] of plan.furniture)
      for(let y=top;y<=bottom;y++) grid[y].fill("#",left,right+1);
    const img="images/interiors/rooms/"+kind+".webp";
    const room={customBgImg:img,bgImg:img,grid:grid.map(row=>row.join("")),
      floorStyle:kind==="armory"?"cobble":"wood",spawn:{x:8,y:10},props:[],npcs:[],wanderers:[]};
    const waypoints=points(plan.patrol);
    if (plan.counter) {
      const seller=market.npcs.find(n=>n.action.shop===kind);
      room.npcs=[{...seller,waypoints,behindCounter:true,interactTile:plan.counter,interactRange:3.05}];
      const stops=points(plan.visits);
      room.wanderers=market.wanderers.slice(0,3).map((w,i)=>({...w,stops,
        barks:kind==="armory" ? ["How does this fit?","I'll try the leather.","Any lighter shields?"]
          : ["Something for the road?","Is that lavender?","Two draughts, please."]}));
    } else if(occupied) {
      room.npcs=[{id:id+"_host",waypoints,speed:1.1,interactRange:1.65,
        action:{type:"resident",house:id}}];
    }
    return room;
  }
  const homes = ["home","cottage","loft"];
  function register(node, defs) {
    const street = defs[node.id];
    const kinds = Object.keys(services);
    const streets = window.OAKHAVEN.Streets;
    const slots = streets.arrange(node,street);
    // Four workshops and four homes in each additional neighborhood.
    const lots = node.district === 1 ? kinds : Array.from({length:8}, (_, i) =>
      (i + node.district) % 2 ? homes[(i + node.district) % homes.length] : kinds[(i + node.district + (node.district % 2)) % 8]);
    const houses = lots.filter(k => homes.includes(k));
    let house = 0;
    street.npcs = lots.map((kind,i) => {
      const slot = slots[i], x = slot.x, y = slot.top ? slot.y-1 : slot.y+1;
      const returnTile = {x, y:slot.y};
      const id = node.id + "_lot_" + i;
      const residential = homes.includes(kind);
      const occupied = residential && ((house++ + node.district) % houses.length < 2);
      const [icon,title,type] = services[kind] || ["🏠","House " + house];
      // Reuse Oakhaven's complete floor plan, staff, patrols and table seating.
      // enter() creates independent live actors for every visit.
      let template=plans[kind] ? extraRoom(kind,id,occupied,defs.market) : defs[type];
      const markets=window.OAKHAVEN.SettlementMarkets;
      const loc=markets.location(node.parentLocId);
      if(kind==="market") template=markets.room(template,loc);
      else if(kind==="armory" || kind==="apothecary") template=markets.localRoom(template,loc);
      defs[id] = {
        ...template,id,name:node.name.split(" · ")[0]+" · "+title,icon,service:type,
        occupied,returnTile,districtId:node.id
      };
      const asset = [...kinds,...homes].indexOf(kind);
      const w = Math.min(slot.capacity,slot.width * (node.city ? 1 : kind==="stash" ? .82 : kind==="tavern" ? 1.14 : 1));
      const h = Math.min(slot.bottom-slot.ceiling, w*(node.city ? 1.13 : .92));
      return {
        id, icon, kind, occupied,
        name:residential && occupied ? "House · Resident" : title,
        lot:slot.outline || slot.cutout ? slot : {...slot,w,h,bottom:slot.bottom},
        tokenImg:slot.cutout ? streets.townArt(node.biome,asset,streets.seed(node.id+":"+kind)%5) : streets.root+(street.city?.architecture || node.biome)+"_"+asset+".webp",
        color:"#382216",accent:"#ffda87", speed:0, waypoints:[{x,y}],
        interactTile:returnTile, interactRange:1.6, behindCounter:true, action:{type:"door",room:id}
      };
    });
  }
  window.OAKHAVEN.settlementRooms = {register};
})();
