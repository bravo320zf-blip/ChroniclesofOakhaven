// Buildings double as clickable doors. A room has its own ID and return tile,
// while its district remains the hero's current world location.
(() => {
  const services = {
    market: ["🧺", "Market", "market", "curios"],
    stash: ["🔐", "Vault", "stash"],
    tavern: ["🍺", "Inn", "tavern"],
    guild: ["📜", "Guildhall", "guild"],
    forge: ["⚒️", "Smithy", "forge"],
    apothecary: ["⚗️", "Apothecary", "market", "apothecary"],
    temple: ["☀️", "Sanctuary", "temple"],
    armory: ["🛡️", "Outfitter", "market", "armory"]
  };
  const folder = "images/interiors/settlements/";
  const roomGrid = [
    "##################",
    "##################",
    "##################",
    "######......######",
    "####..........####",
    "###............###",
    "###............###",
    "####..........####",
    "#####........#####",
    "#######....#######",
    "#######....#######",
    "########EE########"
  ];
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
      const [icon,title,type,shop] = services[kind] || ["🏠","House " + house];
      const img = folder + node.biome + "_" + kind + ".webp";
      const staff = type && defs[type].npcs.find(n => !shop || n.action.shop === shop);
      const npc = {
        id:staff?.id || id+"_host", waypoints:[{x:9,y:3}], speed:0, interactRange:1.65,
        name:staff?.name || title, icon, tokenImg:staff?.tokenImg, color:"#442811", accent:"#ffd575",
        action: residential ? {type:"resident",house:id} : {type,shop,mode:type==="tavern" ? "inn" : undefined}
      };
      defs[id] = {
        id, name:node.name.split(" · ")[0]+" · "+title, icon, customBgImg:img, bgImg:img,
        floorStyle:"wood", grid:roomGrid, spawn:{x:8,y:9}, props:[], service:type, wanderers:type ? streets.customers(id,type) : [],
        npcs:type || occupied ? [npc] : [], occupied, returnTile, districtId:node.id
      };
      const asset = [...kinds,...homes].indexOf(kind);
      const w = Math.min(slot.capacity,slot.width * (node.city ? 1 : kind==="stash" ? .82 : kind==="tavern" ? 1.14 : 1));
      const h = Math.min(slot.top ? slot.bottom-.55 : slot.bottom-slot.y-.84, w*(node.city ? 1.13 : .92));
      return {
        id, icon, kind, occupied,
        name:residential && occupied ? "House · Resident" : title,
        lot:{...slot,w,h,bottom:slot.bottom},
        tokenImg:streets.root+(street.city?.architecture || node.biome)+"_"+asset+".webp",
        color:"#382216",accent:"#ffda87", speed:0, waypoints:[{x,y}],
        interactTile:returnTile, interactRange:1.6, behindCounter:true, action:{type:"door",room:id}
      };
    });
  }
  window.OAKHAVEN.settlementRooms = {register};
})();
