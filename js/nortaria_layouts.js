// Map entrances come from the travel graph, including explicit non-opposite return directions.
// Coordinates are in the 18 x 12 interior grid. Each atlas has two rows.
(() => {
  const bends = {
    emerald_heartland: ["bends", 0, 10], highland_moors: ["bends", 1, 11],
    ashlands: ["bends", 2, 10], frostbound_marches: ["bends", 3, 11],
    ironreach: ["bends2", 0, 11], mystic_reach: ["bends2", 1, 12],
    sylvan_canopy: ["bends2", 2, 11], shadowfen: ["bends2", 3, 11]
  };
  function sprite(sheet, index, flipX = false, flipY = false) {
    return { src: "images/interiors/nortaria/atlas/" + sheet + ".webp",
      columns: sheet === "snow" || sheet === "loch" ? 3 : 2, index, flipX, flipY };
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
    // Stonebridge already has a west bridge and a south causeway, both centered.
    if (node.id === "poi_stonebridge") {
      return { frames, road: node.img, exitSpots: { west: entrance("west",5), south: entrance("south",9) } };
    }
    if (dirs.length === 1) {
      const dir = dirs[0];
      for (let i = 0; i < 5; i++) {
        if (dir === "east") frames.push(i === 4 ? sprite("ports",0) : sprite("docks",i));
        else if (dir === "north") frames.push(i === 4 ? sprite("ports",1) : sprite("keep",i));
        else frames.push(sprite(node.biome === "frostbound_marches" ? "snow" : "loch", [0,2,3,4,5][i]));
      }
      exitSpots[dir] = entrance(dir, dir === "east" ? 5 : 9);
    } else if (dirs.length === 2 && (e.north || e.south) && (e.east || e.west)) {
      const [sheet, cell, col] = bends[node.biome];
      frames.push(sprite(sheet, cell, !!e.east, !!e.north));
      const x = e.east ? 17-col : col, y = e.north ? 6 : 5;
      bend = { x, y };
      for (const dir of dirs) exitSpots[dir] = entrance(dir, /north|south/.test(dir) ? x : y);
    } else if (dirs.length === 3) {
      if (!e.north) frames.push(sprite("ports",2));
      else if (!e.south) frames.push(node.id === "poi_emberton" ? sprite("towns",0) : sprite("ports",3));
      else frames.push(sprite("towns",3, !!e.west));
      for (const dir of dirs) exitSpots[dir] = entrance(dir, /north|south/.test(dir) ? 9 : 5);
    } else if (dirs.length === 4 && node.id === "poi_aethelgard_ruin") {
      frames.push(sprite("towns",1));
    } else if (dirs.length === 4 && node.id === "poi_crown_reach") {
      frames.push(sprite("towns",2));
    }
    // The old village and swamp squares had side roads even on through-only routes.
    let road = node.img;
    // Avoid the fallen tree and spur road on the old through-road variants.
    if (road.endsWith("emerald_heartland_straight_ew_v3.jpg")) road = road.replace("v3.jpg","v2.jpg");
    if (road.endsWith("emerald_heartland_straight_ew_v4.jpg")) road = road.replace("v4.jpg","v1.jpg");
    if (dirs.length === 2 && !bend && node.template === "poi") {
      const region = node.biome === "shadowfen" ? "shadowfen" : "emerald_heartland";
      const style = e.north ? "straight_ns_v1" : region === "shadowfen" ? "straight_ew_v1" : "straight_ew_v2";
      road = "images/interiors/nortaria/trails/" + region + "_" + style + ".jpg";
    }
    if (road.endsWith("emerald_heartland_straight_ns_v3.jpg")) {
      exitSpots.north = entrance("north",10);
      exitSpots.south = entrance("south",10);
    }
    return { frames, road, bend, exitSpots: Object.keys(exitSpots).length ? exitSpots : node.exitSpots };
  }

  function draw(ctx, image, frame, w, h) {
    const sw = image.naturalWidth / frame.columns, sh = image.naturalHeight / 2;
    ctx.save();
    ctx.translate(frame.flipX ? w : 0, frame.flipY ? h : 0);
    ctx.scale(frame.flipX ? -1 : 1, frame.flipY ? -1 : 1);
    ctx.drawImage(image, (frame.index % frame.columns)*sw+3, Math.floor(frame.index/frame.columns)*sh+3,
      sw-6, sh-6, 0, 0, w, h);
    ctx.restore();
  }
  window.OAKHAVEN.NortariaLayouts = { layout, draw };
})();
