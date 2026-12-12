// Expand the generated graph before world_map builds its indexes. Keep all existing node IDs.
(() => {
  const g = window.OAKHAVEN.NORTARIA_WORLD_GRAPH;
  const nodes = g.nodes;
  const opposite = {north:"south", south:"north", east:"west", west:"east"};
  const folder = "images/interiors/settlements/";
  function splice(a, dir, middle) {
    const out = a.exits[dir], b = nodes[out.targetId];
    const back = out.toDir || opposite[dir], rev = b.exits[back];
    if (rev.targetId !== a.id) throw Error("Invalid link at " + a.id);
    const link = (n, toDir, old) => ({
      targetId:n.id, toDir, destLocId:n.parentLocId || old.destLocId,
      destLabel:n.approach ? old.destLabel : n.desc
    });
    a.exits[dir] = link(middle, opposite[dir], out);
    b.exits[back] = link(middle, dir, rev);
    middle.exits = { [opposite[dir]]: {...rev, toDir:dir}, [dir]: {...out, toDir:back} };
    nodes[middle.id] = middle;
  }
  for (const loc of g.locations) {
    if (!["village","town","city","capital_city"].includes(loc.type)) continue;
    const base = nodes["poi_" + loc.id];
    let prev = base;
    const dir = loc.id === "crown_reach" ? "north" :
      ["east","north","south","west"].find(d => base.exits[d]);
    loc.submaps.forEach((sub, i) => {
      const id = base.id + (i ? "_" + String(i+1).padStart(2,"0") : "");
      let n = nodes[id];
      if (!n) {
        n = {...base, id, mapPos:{...base.mapPos}, sceneZones:[]};
        splice(prev, dir, n);
      }
      const img = folder + id + ".webp";
      sub.imgPath = img;
      Object.assign(n, {isSettlement:true, district:i+1, city:loc.type.endsWith("city"),
        name:loc.name + (loc.battlemapCount > 1 ? " · " + sub.name : ""),
        desc:sub.name, img, targetImg:img, fallbackImg:img, hasFinalArt:true,
        landmark:i === 0 && n.landmark?.type === "waystone" ? n.landmark : {type:"camp",name:sub.name,icon:"🔥",desc:"Short rest once per trip."}});
      prev = n;
    });
  }
  // All directional labels should refer to the actual district at the far end.
  // Historic distance suffixes predate gates. The world map calculates travel length via BFS.
  for (const n of Object.values(nodes)) for (const edge of Object.values(n.exits)) {
    const dest = nodes[edge.targetId];
    if (dest.city && n.parentLocId === dest.parentLocId) edge.destLabel = dest.desc;
    else if (edge.destLabel) edge.destLabel = edge.destLabel.replace(/ [(]\d+ maps?[)]$/, "");
  }

  // Insert a shared map on each border. Both directions traverse the same painting.
  const pairs = [];
  for (const a of Object.values(nodes)) for (const [dir,edge] of Object.entries(a.exits)) {
    const b = nodes[edge.targetId];
    if (a.id >= b.id || a.id === "oakhaven" || b.id === "oakhaven") continue;
    if (a.isSettlement && b.isSettlement && a.parentLocId === b.parentLocId) continue;
    if (a.biome !== b.biome || a.isSettlement || b.isSettlement) pairs.push([a,dir,b]);
  }
  for (const [a,dir,b] of pairs) {
    const [first,last] = ["east","south"].includes(dir) ? [a,b] : [b,a];
    const axis = ["east","west"].includes(dir) ? "ew" : "ns";
    const town = a.isSettlement ? a : b.isSettlement ? b : null;
    const art = first.biome !== last.biome ? first.biome + "_to_" + last.biome :
      first.biome + "_gate";
    const img = folder + art + "_" + axis + ".webp";
    const id = "approach_" + a.id + "_" + b.id;
    const name = town ? town.name.split(" · ")[0] + " Approach" :
      g.biomes.find(x=>x.id===first.biome).name.split(" &")[0] + " Border";
    splice(a, dir, {id, name, img, fallbackImg:img, targetImg:img, hasFinalArt:true,
      nodeType:"trail", approach:true, template:"straight_"+axis, icon:"🛤️",
      biome:(town||a).biome, legacyEncounterBiome:(town||a).legacyEncounterBiome,
      ring:a.ring, mapPos:{...a.mapPos}, sceneZones:[], desc:name});
  }
})();
