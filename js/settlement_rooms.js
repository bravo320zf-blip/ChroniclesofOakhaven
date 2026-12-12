// Service icons are also the clickable doors. A room has its own ID and return tile,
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
    // Four workshops and four homes in each additional neighborhood.
    const lots = node.district === 1 ? kinds : Array.from({length:8}, (_, i) =>
      (i + node.district) % 2 ? homes[(i + node.district) % homes.length] : kinds[(i + node.district + (node.district % 2)) % 8]);
    const houses = lots.filter(k => homes.includes(k));
    let house = 0;
    street.npcs = lots.map((kind,i) => {
      const x = [2,6,11,15][i%4], y = i < 4 ? 3 : 8;
      const returnTile = {x, y:i < 4 ? 4 : 7};
      const id = node.id + "_lot_" + i;
      const residential = homes.includes(kind);
      const occupied = residential && ((house++ + node.district) % houses.length < 2);
      const [icon,title,type,shop] = services[kind] || ["🏠","House " + house];
      const img = folder + node.biome + "_" + kind + ".webp";
      const staff = type && defs[type].npcs.find(n => !shop || n.action.shop === shop);
      const npc = {
        id:id+"_host", waypoints:[{x:9,y:3}], speed:0, interactRange:1.65,
        name:staff?.name || title, icon, tokenImg:staff?.tokenImg, color:"#442811", accent:"#ffd575",
        action: residential ? {type:"resident",house:id} : {type,shop,mode:type==="tavern" ? "inn" : undefined}
      };
      defs[id] = {
        id, name:node.name.split(" · ")[0]+" · "+title, icon, customBgImg:img, bgImg:img,
        floorStyle:"wood", grid:roomGrid, spawn:{x:8,y:9}, props:[], wanderers:[],
        npcs:type || occupied ? [npc] : [], occupied, returnTile, districtId:node.id
      };
      return {
        id, icon, sign:residential ? (occupied ? "resident" : "home") : kind,
        tokenImg:folder+"sign_"+(residential ? (occupied ? "resident" : "home") : kind)+".webp",
        color:"#382216",accent:"#ffda87", speed:0, waypoints:[{x,y}],
        interactTile:returnTile, interactRange:1.6, behindCounter:true, action:{type:"door",room:id}
      };
    });
  }
  window.OAKHAVEN.settlementRooms = {register};
})();
