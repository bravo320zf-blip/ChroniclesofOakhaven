// Map entrances come from the travel graph, including explicit non-opposite return directions.
// Coordinates are in the 18 x 12 interior grid. Each file fills the entire viewport.
(() => {
  const bends = {
    emerald_heartland: "heartland", highland_moors: "highland", ashlands: "ash",
    frostbound_marches: "snow", ironreach: "iron", mystic_reach: "mystic",
    sylvan_canopy: "sylvan"
  };
  function painting(name, flipX = false) {
    return { src: "images/interiors/nortaria/full/" + name + ".webp", flipX };
  }
  function variantFor(id, max = 5) {
    let h = 2166136261 >>> 0;
    const s = String(id || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return (h % max) + 1;
  }
  function entrance(dir, offset) {
    const vertical = dir === "north" || dir === "south";
    const edge = dir === "north" || dir === "west" ? 0 : vertical ? 11 : 17;
    const step = edge ? -1 : 1;
    const point = (depth, delta = 0) => vertical
      ? { x: offset + delta, y: edge + step * depth }
      : { x: edge + step * depth, y: offset + delta };
    const a = point(0,-1), b = point(1,1);
    return { x1: Math.min(a.x,b.x), x2: Math.max(a.x,b.x), y1: Math.min(a.y,b.y), y2: Math.max(a.y,b.y),
      walkTo: point(0), spawn: point(2) };
  }

  function layout(node) {
    const e = node.exits;
    const dirs = Object.keys(e);
    const frames = [];
    const exitSpots = {};
    let bend = null;
    if (node.isQuestEntrance) {
      for (const dir of dirs) exitSpots[dir] = entrance(dir, /north|south/.test(dir) ? 9 : 5);
      return { frames: [{ src: node.img }], road: node.img, exitSpots, centeredRoad: false };
    }
    if (node.district || node.approach) {
      for (const dir of dirs) exitSpots[dir] = entrance(dir, /north|south/.test(dir) ? 9 : 5);
      return { frames:[{src:node.img}], road:node.img, exitSpots, centeredRoad:!!node.approach };
    }
    // The new trail sets have centered entrances and a fixed landmark at each junction.
    if (node.img?.includes("/trails/") && node.img.endsWith(".webp")) {
      for (const dir of dirs) exitSpots[dir] = entrance(dir, /north|south/.test(dir) ? 9 : 5);
      const straight = node.img.match(/^(.*_straight_(?:ew|ns)_v)([1-5])\.webp$/);
      if (straight && node.nodeType === "trail") {
        // Start with the graph's non-repeating variant, then cycle on revisits like dead ends.
        for (let i = 0; i < 5; i++) {
          const variant = (Number(straight[2]) - 1 + i) % 5 + 1;
          frames.push({ src: straight[1] + variant + ".webp" });
        }
      } else {
        frames.push({ src: node.img });
      }
      return { frames, road: node.img, exitSpots, centeredRoad: true };
    }
    // Stonebridge already has a west bridge and a south causeway, both centered.
    if (node.id === "poi_stonebridge") {
      return { frames, road: node.img, exitSpots: { west: entrance("west",5), south: entrance("south",9) } };
    }
    let road = node.img;
    if (dirs.length === 1) {
      const dir = dirs[0];
      const series = dir === "east" ? "dock" : dir === "north" ? "keep" :
        node.biome === "frostbound_marches" ? "white" : "loch";
      for (let i = 0; i < 5; i++) frames.push(painting(series + i));
      exitSpots[dir] = entrance(dir, dir === "east" ? 5 : 9);
    } else if (dirs.length === 2 && (e.north || e.south) && (e.east || e.west)) {
      frames.push(painting(bends[node.biome] + (e.north ? "_n" : ""), !!e.east));
      const x = e.east ? 8 : 9, y = 5;
      bend = { x, y };
      for (const dir of dirs) exitSpots[dir] = entrance(dir, /north|south/.test(dir) ? x : y);
    } else if (dirs.length === 3) {
      if (node.nodeType === "trail" && (node.biome === "emerald_heartland" || node.biome === "shadowfen")) {
        const v = variantFor(node.id);
        if (!e.north) {
          frames.push(painting("fork"));
        } else if (!e.south) {
          road = "images/interiors/nortaria/trails/" + node.biome + "_fork_t_v" + v + ".jpg";
        } else {
          road = "images/interiors/nortaria/trails/" + node.biome + "_crossroads_4way_v" + v + ".jpg";
        }
      } else {
        if (!e.north) frames.push(painting("fork"));
        else if (!e.south) frames.push(node.id === "poi_emberton" ? painting("emberton") : painting("village"));
        else frames.push(painting("east", !!e.west));
      }
      for (const dir of dirs) exitSpots[dir] = entrance(dir, /north|south/.test(dir) ? 9 : 5);
    } else if (dirs.length === 4 && node.id === "poi_aethelgard_ruin") {
      frames.push(painting("ruin"));
    } else if (dirs.length === 4 && node.id === "poi_crown_reach") {
      frames.push(painting("market"));
    } else if (dirs.length === 4 && node.nodeType === "trail" && (node.biome === "emerald_heartland" || node.biome === "shadowfen")) {
      const v = variantFor(node.id);
      road = "images/interiors/nortaria/trails/" + node.biome + "_crossroads_4way_v" + v + ".jpg";
      for (const dir of dirs) exitSpots[dir] = entrance(dir, /north|south/.test(dir) ? 9 : 5);
      return { frames, road, bend, exitSpots, centeredRoad: true };
    }
    // The old village and swamp squares had side roads even on through-only routes.
    // Avoid the fallen tree and spur road on the old through-road variants.
    if (road.endsWith("emerald_heartland_straight_ew_v3.jpg")) road = road.replace("v3.jpg","v2.jpg");
    if (road.endsWith("emerald_heartland_straight_ew_v4.jpg")) road = road.replace("v4.jpg","v1.jpg");
    if (dirs.length === 2 && !bend && node.nodeType === "trail" && (node.biome === "emerald_heartland" || node.biome === "shadowfen")) {
      if (e.west && e.east && !road.includes("straight_ew")) {
        const ewPool = node.biome === "emerald_heartland" ? [1, 2, 5] : [1, 2, 3, 4, 5];
        road = "images/interiors/nortaria/trails/" + node.biome + "_straight_ew_v" + ewPool[variantFor(node.id, ewPool.length) - 1] + ".jpg";
      } else if (e.north && e.south && !road.includes("straight_ns")) {
        road = "images/interiors/nortaria/trails/" + node.biome + "_straight_ns_v" + variantFor(node.id) + ".jpg";
      }
    }
    if (dirs.length === 2 && !bend && node.template === "poi") {
      const region = node.biome === "shadowfen" ? "shadowfen" : "emerald_heartland";
      const style = e.north ? "straight_ns_v1" : region === "shadowfen" ? "straight_ew_v1" : "straight_ew_v2";
      road = "images/interiors/nortaria/trails/" + region + "_" + style + ".jpg";
    }
    if (dirs.length === 2 && road.endsWith("emerald_heartland_straight_ns_v3.jpg")) {
      exitSpots.north = entrance("north",10);
      exitSpots.south = entrance("south",10);
    }
    return { frames, road, bend, exitSpots: Object.keys(exitSpots).length ? exitSpots : node.exitSpots };
  }

  function draw(ctx, image, frame, w, h) {
    ctx.save();
    ctx.translate(frame.flipX ? w : 0, 0);
    ctx.scale(frame.flipX ? -1 : 1, 1);
    ctx.drawImage(image, 0, 0, w, h);
    ctx.restore();
  }
  window.OAKHAVEN.NortariaLayouts = { layout, draw };
})();
