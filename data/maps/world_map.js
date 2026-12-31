/* ============================================================
   CHRONICLES OF OAKHAVEN — NORTARIA WORLD MAP & CARTOGRAPHY
   Painted World Map renderer using images/NortariaWorldMap.jpeg,
   persistent cardinal-exit node graph centered on Oakhaven Village,
   exact battlemap-distance BFS pathfinding, 8-biome quest classifier,
   and one-time Nortaria POI scene encounters.
   ============================================================ */
(() => {
  "use strict";
  window.OAKHAVEN = window.OAKHAVEN || {};
  window.OAKHAVEN.questEntrances = window.OAKHAVEN.questEntrances || {};

  const GRAPH = window.OAKHAVEN.NORTARIA_WORLD_GRAPH || { biomes: [], locations: [], routes: [], nodes: {} };

  const BIOMES = {};
  (GRAPH.biomes || []).forEach((b) => {
    BIOMES[b.id] = {
      id: b.id,
      name: b.name,
      icon: b.icon,
      color: b.color,
      dirHint: b.styleHint || "",
      styleHint: b.styleHint || ""
    };
  });

  const GRAPH_NODES = GRAPH.nodes || {};
  const LOCATIONS = GRAPH.locations || [];
  const ROUTES = GRAPH.routes || [];
  const TILES = Object.values(GRAPH_NODES);
  const BY_ID = GRAPH_NODES;

  // Reference coordinates on the 1080 x 608 proof of NortariaWorldMap.jpeg.
  // Keep these independent of the graph builder's routing coordinates.
  const landmarks = {
    oakhaven_village:[483,449], briarwatch:[456,468], riverwood:[468,420], stonebridge:[450,496],
    bramblewood:[410,514], millers_crossing:[455,358], whispering_crypts:[552,406], emberton:[558,420],
    aethelgard_ruin:[637,424], crown_reach:[654,341], sunken_keep:[542,550], blackwater:[646,530],
    bogsend:[710,535], brahrwatch:[349,469], misty_loch:[312,414], standing_stones_of_elen:[282,440],
    kinnaird_keep:[269,498], cragside:[158,475], greyhaven_port:[106,412], dun_kaelen_ruin:[106,313],
    shrouded_lochs:[180,305], loch_caledon:[148,255], varad_loch:[267,287], ironvein:[458,296],
    mountain_pass:[483,262], highpass_keep:[630,237], ironhammer_citadel:[510,220], sylvanor:[743,295],
    duskwood:[797,293], pirate_bay_east:[837,337], eldergrove:[891,272], starfall:[961,303],
    highperch:[990,218], aetheris:[975,149], pirate_bay_north:[276,199], northport:[181,160],
    wyrmtooth_crags:[346,100], frostfall_citadel:[205,78], icewind_vale:[681,105], whitepeak:[688,82],
    glaciers_vault:[875,101], ashlands_caldera:[832,433], ruined_obsidian_outposts:[914,498], shattered_isles:[979,420]
  };
  const anchors = {
    outskirts:[486,437], nt_oakhaven_west_fork:[468,452], nt_stonebridge_south_fork:[454,512],
    nt_crypts_east_fork:[568,405], poi_crown_reach_02:[640,342], poi_crown_reach_03:[655,331],
    poi_crown_reach_04:[655,321]
  };
  const percent = ([x,y]) => ({ xPct:x*100/1080, yPct:y*100/608 });
  for (const loc of LOCATIONS) {
    if (!landmarks[loc.id]) continue;
    loc.mapPos = percent(landmarks[loc.id]);
    anchors[loc.id === "oakhaven_village" ? "oakhaven" : "poi_"+loc.id] = landmarks[loc.id];
  }
  // Bends in proof coordinates, keyed in the same lexical order as the chain walk.
  // Follow the inland road around the bay while keeping existing travel nodes and saves.
  const roadBends = {
    "poi_cragside:poi_greyhaven_port": [[170,472],[186,460],[187,444],[156,431],[141,439],[123,430],[117,417]],
    "poi_cragside:poi_standing_stones_of_elen": [[174,476],[204,465]]
  };
  function roadPosition(start, end, bends) {
    const points = [start, ...(bends || []), end];
    const distances = [0];
    for (let i = 1; i < points.length; i++) {
      const [x,y] = points[i], [px,py] = points[i-1];
      distances.push(distances[i-1] + Math.hypot(x-px, y-py));
    }
    // Measure progress by distance so a short bend doesn't bunch up the pins.
    return t => {
      const distance = t * distances.at(-1);
      const i = distances.findIndex((d,j) => j > 0 && d >= distance);
      const fraction = (distance - distances[i-1]) / (distances[i] - distances[i-1] || 1);
      return percent(points[i-1].map((v,j) => v + (points[i][j]-v)*fraction));
    };
  }
  // Redistribute intervening trail markers along each unbranched stretch.
  for (const [id, start] of Object.entries(anchors)) {
    const origin = BY_ID[id];
    if (!origin) continue;
    origin.mapPos = percent(start);
    for (const exit of Object.values(origin.exits)) {
      const chain = [];
      let prev = id, next = exit.targetId;
      while (next && !anchors[next] && chain.length < TILES.length) {
        const edges = Object.values(BY_ID[next].exits).filter(e => !BY_ID[e.targetId]?.hiddenUntilDiscovered);
        if (edges.length !== 2) break;
        chain.push(next);
        [prev,next] = [next,edges.find(e => e.targetId !== prev)?.targetId];
      }
      if (!anchors[next] || id >= next) continue;
      const positionAt = roadPosition(start, anchors[next], roadBends[id + ":" + next]);
      // Cluster new districts near the city pin, leaving room for the approach roads.
      const first = chain.findIndex(key => !BY_ID[key].district);
      const last = chain.findLastIndex(key => !BY_ID[key].district);
      const left = first > 0 ? 0.18 : 0;
      const right = last >= 0 && last < chain.length-1 ? 0.18 : 0;
      chain.forEach((key,i) => {
        let t = (i+1)/(chain.length+1);
        if (first >= 0) {
          if (i < first) t = left*(i+1)/first;
          else if (i > last) t = 1-right*(chain.length-i)/(chain.length-last-1);
          else t = left + (1-left-right)*(i-first+1)/(last-first+2);
        }
        BY_ID[key].mapPos = positionAt(t);
      });
    }
  }

  // The graph builder assigns free gates at crowded junctions. Straight interpolation
  // between towns can put a pin behind its gate. Trace these roads through their
  // existing nodes, preserving saves, distances, destinations and side quests.
  const opposite = {north:"south",south:"north",east:"west",west:"east"};
  const cardinal = {N:"north",E:"east",S:"south",W:"west"};
  function traceRoad(from, to, bearings, pins, returns = {}) {
    const chain = [BY_ID["poi_"+from]];
    const changes = new Map();
    function assign(node, target, dir, back) {
      const exit = Object.values(node.exits).find(e => e.targetId === target.id);
      if (!exit) return false;
      if (!changes.has(node)) changes.set(node, new Map());
      changes.get(node).set(exit, {dir,back});
      return true;
    }
    for (const [i,letter] of [...bearings].entries()) {
      const node = chain[i];
      if (!node) return;
      const links = Object.values(node.exits).filter(e => i === 0 ? e.destLocId === to :
        e.targetId !== chain[i-1].id && !BY_ID[e.targetId]?.hiddenUntilDiscovered);
      if (links.length !== 1) return;
      const next = BY_ID[links[0].targetId];
      const dir = cardinal[letter], back = cardinal[returns[i+1]] || opposite[dir];
      if (!next || !assign(node,next,dir,back) || !assign(next,node,back,dir)) return;
      chain.push(next);
    }
    if (chain.at(-1).id !== "poi_"+to || pins.length !== chain.length-2) return;
    // Validate the whole chain before changing either end of any connection.
    for (const [node, edits] of changes) {
      const keys = Object.entries(node.exits).map(([d,e]) => edits.get(e)?.dir || d);
      if (new Set(keys).size !== keys.length) return;
    }
    for (const [node, edits] of changes) {
      node.exits = Object.fromEntries(Object.entries(node.exits).map(([d,e]) => {
        const edit = edits.get(e);
        if (!edit) return [d,e];
        if (edit.back === opposite[edit.dir]) delete e.toDir;
        else e.toDir = edit.back;
        return [edit.dir,e];
      }));
    }
    pins.forEach((p,i) => { chain[i+1].mapPos = percent(p); });
  }
  traceRoad("shrouded_lochs","standing_stones_of_elen","NESSSSSSSES",[
    [180,292],[208,292],[220,306],[227,328],[230,347],
    [239,366],[247,385],[252,402],[257,418],[278,421]
  ]);
  traceRoad("greyhaven_port","loch_caledon","WWNEEEEEEEEENEE",[
    [95,406],[54,399],[54,364],[56,343],[60,326],[64,313],[69,300],
    [76,293],[84,287],[93,280],[103,275],[114,270],[116,260],[133,253]
  ]);
  // The east gate climbs northeast to a switchback entered from the south.
  traceRoad("ironvein","pirate_bay_north","EEWWWWWWWWWWWNWW",[
    [466,289],[471,273],[456,264],[440,260],[424,256],[408,253],[391,249],
    [374,245],[357,241],[340,237],[323,231],[306,224],[296,219],[296,206],[285,203]
  ],{2:"S"});
  traceRoad("wyrmtooth_crags","icewind_vale","NNNNNEEESSSSEEEE",[
    [351,90],[363,82],[378,76],[396,71],[415,68],[450,67],[484,68],[516,69],
    [538,77],[560,86],[581,94],[604,100],[625,101],[645,102],[664,103]
  ],{12:"W"});
  traceRoad("millers_crossing","ironvein","EEENWWWWWNN",[
    [465,356],[475,354],[484,349],[484,338],[479,332],
    [474,326],[468,321],[463,315],[458,309],[458,302]
  ]);
  traceRoad("highpass_keep","aetheris","NNNNNNNNNNNEEEEE",[
    [634,227],[641,218],[650,210],[659,202],[671,194],[682,186],[696,180],
    [711,173],[730,166],[748,158],[767,148],[810,146],[855,145],[904,146],[948,147]
  ]);
  // Approach the painted gates from the correct side.
  const localPins = {
    approach_nt_oakhaven_west_fork_poi_stonebridge:[446,489],
    approach_nt_aethelgard_ruin_to_crown_reach_2_poi_crown_reach:[660,346],
    nt_aethelgard_ruin_to_crown_reach_2:[666,354],
    nt_exp_28_3:[180,445], nt_exp_28_4:[170,443], nt_exp_28_5:[159,441],
    nt_exp_28_6:[149,440], nt_exp_28_7:[139,438]
  };
  for (const [id,p] of Object.entries(localPins)) if (BY_ID[id]) BY_ID[id].mapPos = percent(p);

  // Quest entrances used to send everyone south, even on east/west branches.
  for (const site of TILES) {
    if (!site.isQuestEntrance || Object.keys(site.exits).length !== 1) continue;
    const exit = Object.values(site.exits)[0];
    const parent = BY_ID[exit.targetId];
    const link = Object.entries(parent?.exits || {}).find(([,e]) => e.targetId === site.id);
    if (!link) continue;
    const [dir,inbound] = link;
    site.exits = { [opposite[dir]]:exit };
    delete inbound.toDir;
    delete exit.toDir;
  }

  // Position hidden quest-entrance spur chains cleanly outward from their settled junction positions
  const SPUR_STEP = {
    north: [0, -1.35],
    south: [0, 1.35],
    east: [1.35, 0],
    west: [-1.35, 0]
  };
  const LOC_MAP = {};
  LOCATIONS.forEach((l) => { LOC_MAP[l.id] = l; });
  for (const junction of TILES) {
    if (junction.hiddenUntilDiscovered || !junction.mapPos) continue;
    for (const [dir, exit] of Object.entries(junction.exits || {})) {
      let cur = BY_ID[exit.targetId];
      if (!cur || !cur.hiddenUntilDiscovered) continue;
      let prevId = junction.id;
      let curDir = dir;
      let px = junction.mapPos.xPct;
      let py = junction.mapPos.yPct;
      let guard = 0;
      while (cur && cur.hiddenUntilDiscovered && guard++ < 16) {
        const step = SPUR_STEP[curDir] || [0, -1.35];
        px = Math.max(2, Math.min(98, Math.round((px + step[0]) * 100) / 100));
        py = Math.max(2, Math.min(98, Math.round((py + step[1]) * 100) / 100));
        cur.mapPos = { xPct: px, yPct: py };
        if (cur.parentLocId && LOC_MAP[cur.parentLocId]) {
          LOC_MAP[cur.parentLocId].mapPos = { xPct: px, yPct: py };
        }
        const nextEntry = Object.entries(cur.exits || {}).find(([, ex]) => ex.targetId !== prevId);
        if (!nextEntry) break;
        prevId = cur.id;
        curDir = nextEntry[0];
        cur = BY_ID[nextEntry[1].targetId];
      }
    }
  }

  const LOCATIONS_BY_ID = {};
  LOCATIONS.forEach((loc) => {
    const primaryNodeId = loc.id === "oakhaven_village" ? "oakhaven" : `poi_${loc.id}`;
    LOCATIONS_BY_ID[loc.id] = {
      ...loc,
      primaryNodeId,
      nodeId: loc.id === "oakhaven_village" ? "outskirts" : `poi_${loc.id}`
    };
  });

  function getNeighbor(nodeId, dir) {
    const cur = BY_ID[nodeId];
    const ex = cur && cur.exits && cur.exits[dir];
    if (!ex) return null;
    return BY_ID[ex.targetId] || null;
  }

  function compassDirection(fromPos, toPos) {
    if (!fromPos || !toPos) return "Across Nortaria";
    const dx = toPos.xPct - fromPos.xPct;
    const dy = toPos.yPct - fromPos.yPct;
    if (Math.hypot(dx, dy) < 0.8) return "Here";
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI; // 0 = East, 90 = South, -90 = North
    if (deg >= -22.5 && deg < 22.5) return "East";
    if (deg >= 22.5 && deg < 67.5) return "Southeast";
    if (deg >= 67.5 && deg < 112.5) return "South";
    if (deg >= 112.5 && deg < 157.5) return "Southwest";
    if (deg >= 157.5 || deg < -157.5) return "West";
    if (deg >= -157.5 && deg < -112.5) return "Northwest";
    if (deg >= -112.5 && deg < -67.5) return "North";
    return "Northeast";
  }

  function getShortestPath(fromId, toId) {
    const startId = BY_ID[fromId] ? fromId : "outskirts";
    const goalId = BY_ID[toId] ? toId : (LOCATIONS_BY_ID[toId]?.nodeId || null);
    if (!goalId || !BY_ID[goalId]) return null;
    if (startId === goalId) {
      return { steps: 0, path: [startId], nextDir: null, nextNodeId: null, dirHint: "Here" };
    }
    const prev = {};
    const vis = new Set([startId]);
    const q = [startId];
    while (q.length) {
      const cur = q.shift();
      const node = BY_ID[cur];
      if (!node || !node.exits) continue;
      for (const [dir, ex] of Object.entries(node.exits)) {
        const nxt = ex.targetId;
        if (!nxt || !BY_ID[nxt]) continue;
        if (nxt === "oakhaven" && goalId !== "oakhaven") continue;
        if (vis.has(nxt)) continue;
        vis.add(nxt);
        prev[nxt] = { from: cur, dir };
        if (nxt === goalId) {
          const path = [goalId];
          let walk = goalId;
          let firstStep = null;
          while (walk !== startId) {
            firstStep = prev[walk];
            walk = firstStep.from;
            path.unshift(walk);
          }
          return {
            steps: path.length - 1,
            path,
            nextDir: firstStep ? firstStep.dir : null,
            nextNodeId: path[1] || null,
            dirHint: compassDirection(BY_ID[startId]?.mapPos, BY_ID[goalId]?.mapPos)
          };
        }
        q.push(nxt);
      }
    }
    return null;
  }

  // Classify any quest into one of the 8 Nortaria biomes
  function inferQuestBiome(adv) {
    if (!adv) return "emerald_heartland";
    if (adv.biome && BIOMES[adv.biome]) return adv.biome;
    const hay = `${adv.title || ""} ${adv.subtitle || ""} ${adv.summary || ""}`.toLowerCase();
    if (/(volcan|magma|lava|\bash\b|ashland|caldera|obsidian|ember|brimstone|cinder|infernal|fiend|devil|\bhell\b|forge-fire)/.test(hay)) {
      return "ashlands";
    }
    if (/(frost|glacier|\bice\b|snow|blizzard|frozen|winter|northport|tundra|\bcold\b|whitepeak|wyrmtooth)/.test(hay)) {
      return "frostbound_marches";
    }
    if (/(astral|\bley\b|crystal|spire|starfall|arcane|wizard|academy|library|\bsage\b|\brune\b|observatory|\brift\b|illusion|chronicle)/.test(hay)) {
      return "mystic_reach";
    }
    if (/(dwarf|dwarven|\bmine\b|\bmines\b|\biron\b|hammer|quarry|\bore\b|golem|clockwork|automaton|foundry|mountain|crag|cavern|deep)/.test(hay)) {
      return "ironreach";
    }
    if (/(swamp|marsh|\bfen\b|\bbog\b|mire|sludge|toad|\bhag\b|\brot\b|plague|blackwater|sewer|cistern|drowned)/.test(hay)) {
      return "shadowfen";
    }
    if (/(\bfey\b|elderwood|sylvan|dryad|druid|treant|spore|mushroom|glade|canopy|\belf\b|elven|briar|witchwood|\bforest\b)/.test(hay)) {
      return "sylvan_canopy";
    }
    if (/(loch|moor|barrow|crypt|tomb|grave|undead|lich|ghoul|vampire|abbey|catacomb|ghost|harpy|coast|pirate|ship|sail|\bport\b)/.test(hay)) {
      return "highland_moors";
    }
    return "emerald_heartland";
  }

  // Painted Nortaria World Map Image Loader & Canvas Renderer
  let cachedWorldMapImg = null;
  function getWorldMapImage(onLoad) {
    if (!cachedWorldMapImg) {
      const im = new Image();
      im._ready = false;
      im.onload = () => {
        im._ready = true;
        if (typeof onLoad === "function") onLoad();
      };
      im.src = "images/NortariaWorldMap.jpeg";
      cachedWorldMapImg = im;
    } else if (!cachedWorldMapImg._ready && typeof onLoad === "function") {
      cachedWorldMapImg.addEventListener("load", onLoad, { once: true });
    }
    return cachedWorldMapImg;
  }

  function renderNortariaWorldMap(canvas, opts = {}) {
    if (!canvas || !canvas.getContext) return null;
    const W = 960;
    const H = 540;
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    const ctx = canvas.getContext("2d");

    const discoveredSet = opts.discoveredSet || new Set(["oakhaven", "oakhaven_village", "outskirts"]);
    let selectedId = opts.selectedId === undefined ? "oakhaven_village" : opts.selectedId;
    const currentNodeId = opts.currentNodeId || "outskirts";
    let highlightPath = Array.isArray(opts.highlightPath) ? opts.highlightPath : [];
    let rumorRing = opts.rumorRing || null;
    // Project the painting, roads and pins together. Keep markers at screen size.
    const hero = (BY_ID[currentNodeId] || BY_ID.outskirts).mapPos;
    let zoom = 1, left = 0, top = 0, dragged = false;
    const xAt = pos => left + pos.xPct * W * zoom / 100;
    const yAt = pos => top + pos.yPct * H * zoom / 100;
    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
    const pointers = new Map();
    const local = ev => {
      const rect = canvas.getBoundingClientRect();
      return { x: (ev.clientX-rect.left)*W/rect.width, y: (ev.clientY-rect.top)*H/rect.height };
    };
    const bar = canvas.parentElement.querySelector("[data-map-tools]");
    function move(z, x, y) {
      zoom = z;
      left = clamp(x, W*(1-z), 0);
      top = clamp(y, H*(1-z), 0);
      if (bar) bar.querySelector("output").textContent = Math.round(z*100)+"%";
      draw();
    }
    function focusHero() {
      const z = 3;
      move(z, W*(.5-z*hero.xPct/100), H*(.5-z*hero.yPct/100));
    }
    function scaleBy(factor, anchor, dest = anchor) {
      const z = clamp(zoom * factor, 1, 8);
      move(z, dest.x-(anchor.x-left)*z/zoom, dest.y-(anchor.y-top)*z/zoom);
    }
    const center = { x: W/2, y: H/2 };
    canvas.style.touchAction = "none";
    canvas.style.cursor = "grab";
    canvas.onwheel = ev => {
      ev.preventDefault();
      scaleBy(Math.exp(-clamp(ev.deltaY*(ev.deltaMode ? 16 : 1),-200,200)*.002), local(ev));
    };
    canvas.onpointerdown = ev => {
      if (ev.button !== 0 || pointers.size >= 2) return;
      dragged = pointers.size > 0;
      canvas.setPointerCapture(ev.pointerId);
      pointers.set(ev.pointerId, local(ev));
      canvas.style.cursor = "grabbing";
    };
    canvas.onpointermove = ev => {
      const old = pointers.get(ev.pointerId);
      if (!old) return;
      const pos = local(ev);
      if (!dragged && Math.hypot(pos.x-old.x,pos.y-old.y) < 5*W/canvas.clientWidth) return;
      dragged = true;
      pointers.set(ev.pointerId,pos);
      if (pointers.size === 1) {
        move(zoom,left+pos.x-old.x,top+pos.y-old.y);
      } else {
        const other = [...pointers.values()].find(pt=>pt!==pos);
        const mid = a => ({x:(a.x+other.x)/2,y:(a.y+other.y)/2});
        const dist = a => Math.max(1,Math.hypot(a.x-other.x,a.y-other.y));
        scaleBy(dist(pos)/dist(old),mid(old),mid(pos));
      }
    };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = ev => {
      const tap = ev.type === "pointerup" && pointers.has(ev.pointerId) && !dragged;
      pointers.delete(ev.pointerId);
      if (tap) opts.onTap?.(ev);
      if (!pointers.size) canvas.style.cursor = "grab";
    };
    if (bar) bar.onclick = ev => {
      switch (ev.target.dataset.mapAction) {
        case "in": scaleBy(1.4,center); break;
        case "out": scaleBy(1/1.4,center); break;
        case "hero": focusHero(); break;
        case "all": move(1,0,0); break;
      }
    };

    const isLocDiscovered = (loc) => {
      if (!loc) return false;
      if (loc.id === "oakhaven_village") return true;
      return discoveredSet.has(loc.id) || discoveredSet.has(`poi_${loc.id}`);
    };
    const isHiddenPoiType = (loc) => !!(
      loc && (loc.hiddenUntilDiscovered || ["dungeon", "ruin", "fortress", "landmark", "outpost", "quest_entrance"].includes(loc.type))
    );
    const getHiddenNodeSet = () => {
      const hidden = new Set();
      for (const node of TILES) {
        if (!node) continue;
        const loc = node.parentLocId ? LOCATIONS_BY_ID[node.parentLocId] : null;
        const isHiddenNode = !!(node.hiddenUntilDiscovered || (loc && isHiddenPoiType(loc) && Object.keys(node.exits || {}).length <= 1));
        if (!isHiddenNode) continue;
        if (discoveredSet.has(node.id) || (loc && isLocDiscovered(loc))) continue;
        hidden.add(node.id);
      }
      // Iteratively prune unpinned intermediate trail stubs that would dead-end into hidden locations
      let changed = true;
      while (changed) {
        changed = false;
        for (const node of TILES) {
          if (!node || hidden.has(node.id) || node.parentLocId || discoveredSet.has(node.id)) continue;
          let visibleNeighbors = 0;
          for (const ex of Object.values(node.exits || {})) {
            if (ex?.targetId && BY_ID[ex.targetId] && !hidden.has(ex.targetId)) visibleNeighbors++;
          }
          if (visibleNeighbors < 2) {
            hidden.add(node.id);
            changed = true;
          }
        }
      }
      return hidden;
    };

    const drawPinShape = (cx, cy, r, type) => {
      ctx.beginPath();
      if (type === "capital_city" || type === "starter_village") {
        // 5-point star / royal hex marker
        const pts = type === "starter_village" ? 5 : 6;
        for (let i = 0; i < pts * 2; i++) {
          const rad = i % 2 === 0 ? r * 1.25 : r * 0.58;
          const ang = (Math.PI * i) / pts - Math.PI / 2;
          const px = cx + Math.cos(ang) * rad;
          const py = cy + Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else if (type === "fortress" || type === "pass") {
        ctx.rect(cx - r * 0.9, cy - r * 0.9, r * 1.8, r * 1.8);
      } else if (type === "ruin" || type === "dungeon" || type === "landmark") {
        ctx.moveTo(cx, cy - r * 1.2);
        ctx.lineTo(cx + r * 1.1, cy);
        ctx.lineTo(cx, cy + r * 1.2);
        ctx.lineTo(cx - r * 1.1, cy);
        ctx.closePath();
      } else {
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#1c1917";
      ctx.fillRect(0, 0, W, H);

      const bg = cachedWorldMapImg;
      if (bg && bg._ready) {
        ctx.drawImage(bg, left, top, W*zoom, H*zoom);
      } else {
        ctx.fillStyle = "#d6c39c";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#44403c";
        ctx.font = "bold 18px Cinzel, serif";
        ctx.textAlign = "center";
        ctx.fillText("Loading Nortaria Cartography...", W / 2, H / 2);
      }

      // Subtle vignette frame for readability
      const vg = ctx.createRadialGradient(W / 2, H / 2, W * 0.28, W / 2, H / 2, W * 0.65);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(12,10,9,0.28)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);

      // Each undirected edge once, rendered as clean black dotted roads (and blue dotted sea lanes).
      const hiddenNodes = getHiddenNodeSet();
      ctx.save();
      ctx.lineCap = "round";
      for (const node of TILES) {
        if (hiddenNodes.has(node.id)) continue;
        for (const exit of Object.values(node.exits)) {
          const next = BY_ID[exit.targetId];
          if (!next || node.id >= next.id) continue;
          if (hiddenNodes.has(next.id)) continue;
          const known = discoveredSet.has(node.id) && discoveredSet.has(next.id);
          const isSea = node.travelType === "sea_lane" || next.travelType === "sea_lane";
          const x1 = xAt(node.mapPos), y1 = yAt(node.mapPos);
          const x2 = xAt(next.mapPos), y2 = yAt(next.mapPos);

          // Pass 1: Subtle halo so black dotted lines stay legible over dark forests/mountains
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.setLineDash(isSea ? [0.8, 7] : [0.5, 6.5]);
          ctx.lineWidth = isSea ? (known ? 3.6 : 2.6) : (known ? 3.8 : 2.6);
          ctx.strokeStyle = isSea
            ? "rgba(12, 10, 9, 0.45)"
            : (known ? "rgba(245, 236, 214, 0.58)" : "rgba(245, 236, 214, 0.30)");
          ctx.stroke();

          // Pass 2: Crisp black dotted roads (darker/bolder once both endpoints are charted) / blue dotted sea lanes
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineWidth = isSea ? (known ? 2.2 : 1.5) : (known ? 2.4 : 1.5);
          ctx.strokeStyle = isSea
            ? (known ? "#38bdf8" : "rgba(125, 211, 252, 0.65)")
            : (known ? "rgba(15, 12, 10, 0.92)" : "rgba(20, 16, 13, 0.48)");
          ctx.stroke();
        }
      }
      ctx.restore();

      // Highlight shortest path if provided
      if (highlightPath.length >= 2) {
        ctx.save();
        ctx.beginPath();
        highlightPath.forEach((nid, i) => {
          const nd = BY_ID[nid];
          if (!nd?.mapPos) return;
          const px = xAt(nd.mapPos);
          const py = yAt(nd.mapPos);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = "rgba(52, 211, 153, 0.92)";
        ctx.shadowColor = "rgba(16, 185, 129, 0.85)";
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.restore();
      }

      // Keep the position ring legible on small touch screens.
      const markerScale = clamp(520/(canvas.clientWidth || W),1,1.6);

      const drawHintPill = (text, px, py) => {
        if (!text) return;
        ctx.save();
        ctx.font = `bold ${Math.round(11 * markerScale)}px sans-serif`;
        const tw = ctx.measureText ? ctx.measureText(text).width : text.length * 6.5 * markerScale;
        const padX = 8 * markerScale;
        const ph = 18 * markerScale;
        const pw = tw + padX * 2;
        const rx = px - pw / 2;
        const ry = py;
        const radC = 6 * markerScale;
        ctx.beginPath();
        ctx.moveTo(rx + radC, ry);
        ctx.lineTo(rx + pw - radC, ry);
        ctx.quadraticCurveTo(rx + pw, ry, rx + pw, ry + radC);
        ctx.lineTo(rx + pw, ry + ph - radC);
        ctx.quadraticCurveTo(rx + pw, ry + ph, rx + pw - radC, ry + ph);
        ctx.lineTo(rx + radC, ry + ph);
        ctx.quadraticCurveTo(rx, ry + ph, rx, ry + ph - radC);
        ctx.lineTo(rx, ry + radC);
        ctx.quadraticCurveTo(rx, ry, rx + radC, ry);
        ctx.closePath();
        ctx.fillStyle = "rgba(15, 12, 10, 0.88)";
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = "#f59e0b";
        ctx.stroke();
        ctx.fillStyle = "#fef3c7";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, px, ry + ph / 2 + 0.5);
        ctx.restore();
      };

      const drawFivePointStar = (sx, sy, outerR, innerR) => {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const px = sx + Math.cos(a) * r;
          const py = sy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      };

      // High-visibility Hint Ring (Level 1 = wide ring, Level 2 = narrowed ring)
      const hintLevel = Number(rumorRing?.level || 0);
      if (rumorRing && rumorRing.visible && hintLevel >= 1 && hintLevel < 3 && typeof rumorRing.xPct === "number" && typeof rumorRing.yPct === "number") {
        const cx = xAt(rumorRing);
        const cy = yAt(rumorRing);
        const rad = Math.max(26, ((rumorRing.radiusPct || 7.8) / 100) * W * zoom);
        const isNarrow = hintLevel === 2;
        ctx.save();
        ctx.lineCap = "round";

        // Warm sunlit gold translucent search-zone fill
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fillStyle = isNarrow ? "rgba(245, 158, 11, 0.25)" : "rgba(251, 191, 36, 0.20)";
        ctx.fill();

        // Pass 1: Thick dark contrast halo so ring pops sharply on bright snow/parchment
        ctx.setLineDash([11, 7]);
        ctx.lineWidth = 7.0;
        ctx.strokeStyle = "rgba(12, 10, 9, 0.84)";
        ctx.stroke();

        // Pass 2: Vivid glowing gold/amber dashed ring so it pops on dark forests/swamps/ash
        ctx.lineWidth = 3.6;
        ctx.strokeStyle = isNarrow ? "#fb923c" : "#fde047";
        ctx.shadowColor = "rgba(251, 191, 36, 0.90)";
        ctx.shadowBlur = 10;
        ctx.stroke();

        // Pass 3: Subtle bright inner highlight rim
        ctx.shadowBlur = 0;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(10, rad - 2.2), 0, Math.PI * 2);
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = "rgba(254, 249, 195, 0.50)";
        ctx.stroke();

        // High-contrast medallion badge on upper-right rim
        const bx = cx + rad * 0.707;
        const by = cy - rad * 0.707;
        ctx.beginPath();
        ctx.arc(bx, by, 12 * markerScale, 0, Math.PI * 2);
        ctx.fillStyle = "#1c1917";
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = isNarrow ? "#fb923c" : "#fde047";
        ctx.stroke();
        ctx.font = `bold ${Math.round(13 * markerScale)}px Georgia, serif`;
        ctx.fillStyle = "#fef08a";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(isNarrow ? "◎" : "?", bx, by + 0.5);

        ctx.restore();
        drawHintPill(rumorRing.label, cx, cy + rad + 8);
      }

      // 2. Draw all discovered / settled POI markers (hide undiscovered dungeons/ruins/entrances)
      LOCATIONS.forEach((loc) => {
        const known = isLocDiscovered(loc);
        if (isHiddenPoiType(loc) && !known) return;
        const px = xAt(loc.mapPos);
        const py = yAt(loc.mapPos);
        const selNorm = selectedId === loc.id || selectedId === `poi_${loc.id}` || (selectedId === "oakhaven" && loc.id === "oakhaven_village");
        const bColor = BIOMES[loc.biome]?.color || "#d97706";
        const r = markerScale * (loc.type === "starter_village" || loc.type === "capital_city" ? 9 : (loc.type === "fortress" ? 7.5 : 6.2));

        if (selNorm) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, r + 7, 0, Math.PI * 2);
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.6;
          ctx.shadowColor = "rgba(253, 224, 71, 0.95)";
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        drawPinShape(px, py, r, loc.type);
        if (loc.id === "oakhaven_village") {
          ctx.fillStyle = "#f59e0b";
        } else if (known) {
          ctx.fillStyle = bColor;
        } else {
          ctx.fillStyle = "rgba(28, 25, 23, 0.72)";
        }
        ctx.fill();
        ctx.lineWidth = known ? 2 : 1.3;
        ctx.strokeStyle = known ? "#fef3c7" : "#a8a29e";
        ctx.stroke();
        ctx.restore();
      });

      // 2b. Hint Level 3: Exact Quest Location Star (drawn above roads & POI markers)
      if (rumorRing && rumorRing.visible && hintLevel >= 3 && typeof rumorRing.xPct === "number" && typeof rumorRing.yPct === "number") {
        const sx = xAt(rumorRing);
        const sy = yAt(rumorRing);
        ctx.save();

        // Warm radiant glow halo
        const glowR = 22 * markerScale;
        const glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, glowR);
        glow.addColorStop(0, "rgba(253, 224, 71, 0.52)");
        glow.addColorStop(0.55, "rgba(245, 158, 11, 0.22)");
        glow.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp outer locator ring
        ctx.beginPath();
        ctx.arc(sx, sy, 15 * markerScale, 0, Math.PI * 2);
        ctx.lineWidth = 4.2;
        ctx.strokeStyle = "rgba(12, 10, 9, 0.82)";
        ctx.stroke();
        ctx.lineWidth = 2.1;
        ctx.strokeStyle = "#fde047";
        ctx.stroke();

        // Bold 5-point gold star
        drawFivePointStar(sx, sy, 12 * markerScale, 5.4 * markerScale);
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#1c1917";
        ctx.stroke();
        ctx.fillStyle = "#fde047";
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "#f59e0b";
        ctx.stroke();

        // Tiny bright glint dot at center
        ctx.beginPath();
        ctx.arc(sx, sy, 2.1 * markerScale, 0, Math.PI * 2);
        ctx.fillStyle = "#fffbeb";
        ctx.fill();
        ctx.restore();

        drawHintPill("★ " + (rumorRing.label || "Quest Location"), sx, sy + 19 * markerScale);
      }

      // 3. Draw active party position ("You Are Here")
      const curNode = BY_ID[currentNodeId] || BY_ID.outskirts;
      if (curNode?.mapPos) {
        const hx = xAt(curNode.mapPos);
        const hy = yAt(curNode.mapPos);
        ctx.save();
        ctx.beginPath();
        ctx.arc(hx, hy, 12*markerScale, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(16, 185, 129, 0.26)";
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = "#34d399";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(hx, hy, 4.5*markerScale, 0, Math.PI * 2);
        ctx.fillStyle = "#ecfdf5";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#065f46";
        ctx.stroke();
        ctx.restore();
      }

      // 4. Subtle dark legend bar top-left
      ctx.save();
      ctx.fillStyle = "rgba(12, 10, 9, 0.78)";
      ctx.fillRect(10, 10, 305, 24);
      ctx.strokeStyle = "rgba(217, 119, 6, 0.55)";
      ctx.lineWidth = 1;
      ctx.strokeRect(10, 10, 305, 24);
      ctx.font = "bold 11px sans-serif";
      ctx.fillStyle = "#fde68a";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("⭐ Oakhaven   🟢 You   ⋯ Road   🔵 Sea   ◆ POI", 18, 22);
      ctx.restore();
    };

    canvas._mapDraw = draw;
    getWorldMapImage(() => { if (canvas._mapDraw === draw) draw(); });
    focusHero();

    return {
      redraw: draw,
      fitRoute() {
        const points=[hero,LOCATIONS_BY_ID[selectedId]?.mapPos,...highlightPath.map(id=>BY_ID[id]?.mapPos)].filter(Boolean);
        const xs=points.map(p=>p.xPct/100),ys=points.map(p=>p.yPct/100);
        const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
        const z=clamp(.8/Math.max(w,h,.01),1,4);
        move(z,W*(.5-z*(x+w/2)),H*(.5-z*(y+h/2)));
      },
      setSelected(id, path = []) {
        highlightPath = path;
        selectedId = id;
        draw();
      },
      setRumorRing(nextRing) {
        rumorRing = nextRing || null;
        draw();
      },
      hitTest(clientX, clientY) {
        if (dragged) return null;
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        const px = ((clientX - rect.left) / rect.width) * W;
        const py = ((clientY - rect.top) / rect.height) * H;
        let best = null;
        let bestDist = Math.max(18, 14*W/rect.width);
        LOCATIONS.forEach((loc) => {
          if (isHiddenPoiType(loc) && !isLocDiscovered(loc)) return;
          const lx = xAt(loc.mapPos);
          const ly = yAt(loc.mapPos);
          const d = Math.hypot(px - lx, py - ly);
          if (d < bestDist) {
            bestDist = d;
            best = loc;
          }
        });
        if (!best) return null;
        const normNodeId = best.id === "oakhaven_village" ? "outskirts" : `poi_${best.id}`;
        const tile = BY_ID[normNodeId] || BY_ID.outskirts;
        return {
          loc: best,
          tile,
          isDiscovered: isLocDiscovered(best)
        };
      }
    };
  }

  /* ============================================================
     ONE-TIME NORTARIA POI-ASSIGNED SCENE ENCOUNTERS
     Strictly separate from repeatable road-transition encounters.
     Triggers at most once per hero (state.completedTileScenes),
     and returns the hero to the exact same POI spot.
     ============================================================ */
  const TILE_SCENES = {
    scene_whispering_crypts: {
      id: "scene_whispering_crypts",
      tileId: "poi_whispering_crypts",
      icon: "🕯️",
      label: "Warden's Barrow Niche",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(16, Math.round(16 + lv * 4.2));
        const ac = Math.min(18, 10 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(32 + lv * 14);
        const gp = Math.round(24 + lv * 9);
        return {
          id: "_wilderness_encounter",
          title: "The Barrow-Warden's Niche",
          subtitle: "Whispering Crypts • Unique POI Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_whispering_crypts",
          totalPages: 4,
          pages: {
            1: {
              zone: "Whispering Crypts Entrance",
              title: "Voices Beyond the Iron Gate",
              safeRetreat: true,
              text: "Beside the sunken stairways of the Whispering Crypts sits a moss-choked stone alcove cradling a silver reliquary coffer—guarded by a restless Barrow Sentinel rattling ancient bronze chains!",
              choices: [
                { t: "Confront the Barrow Sentinel and clear the crypt threshold!", to: 2 },
                {
                  t: "Slip quietly past the guardian statues to unlatch the reliquary unseen.",
                  badge: `Stealth DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Stealth", dc, pass: 3, fail: 2,
                    passMsg: "Moving with phantom grace along the barrow stones, you free the silver reliquary without waking the dead!",
                    failMsg: "Loose flagstone chips clatter—the Barrow Sentinel whips around with hollow eyes!"
                  }
                },
                { t: "Leave the silent crypt stairs and step back onto the emerald path.", to: 4 }
              ]
            },
            2: {
              zone: "Whispering Crypts Entrance",
              title: "Barrow Sentinel",
              text: "Bronze mail scraping against weathered limestone, the Barrow Sentinel raises its notched warhammer!",
              enemy: {
                name: "Barrow Sentinel",
                desc: "An undying tomb-warden pledged to guard Nortaria's oldest frontier crypts.",
                hp, ac, atk, dmg, undead: true, resist: ["necrotic"], vuln: ["radiant"],
                xp: Math.round(xp * 1.3), gold: gp, items: ["bone_dust"], flee: 4
              },
              choices: [{ t: "Unlock the silver reliquary inside the barrow niche!", to: 3 }]
            },
            3: {
              zone: "Whispering Crypts Entrance",
              title: "Salvaged Barrow Reliquary",
              text: "Inside the velvet-lined coffer rest royal crown-minted coins, Bone Dust, and a sealed Health Potion.",
              onEnter: { items: ["bone_dust", "health_potion"], gold: gp },
              ending: { type: "true", title: "Cleared the Barrow Niche", xp: Math.round(xp * 1.25), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Whispering Crypts Entrance",
              title: "Quiet Barrow Slope",
              text: "You step back onto the meadow trail as cool drafts drift up from the silent crypt steps.",
              ending: { type: "true", title: "Left the Crypt Threshold", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_aethelgard_ruin: {
      id: "scene_aethelgard_ruin",
      tileId: "poi_aethelgard_ruin",
      icon: "🏛️",
      label: "Flooded Mosaic Plinth",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(15, Math.round(15 + lv * 4.0));
        const ac = Math.min(18, 10 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.9));
        const xp = Math.round(32 + lv * 14);
        const gp = Math.round(22 + lv * 8);
        return {
          id: "_wilderness_encounter",
          title: "The Aethelgard Mosaic Vault",
          subtitle: "Aethelgard Ruin • Unique POI Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_aethelgard_ruin",
          totalPages: 4,
          pages: {
            1: {
              zone: "Aethelgard Sunken Colonnade",
              title: "Gilded Tiles Beneath Rainwater",
              safeRetreat: true,
              text: "Beneath shallow clear rainwater in the octagonal marble basin of Aethelgard Ruin glints an inlaid royal seal—watched closely by an ivy-crowned Colony Briar-Spriggan!",
              choices: [
                {
                  t: "Decipher the sun-king mosaic notches to lift the sunken brass cache cleanly.",
                  badge: `Arcana DC ${dc}`,
                  check: {
                    stat: "arcana", skill: "Arcana", dc, pass: 3, fail: 2,
                    passMsg: "Recognizing the ancient royal cadence, the Briar-Spriggan inclines its head as the brass seal springs open!",
                    failMsg: "A false press snaps a mossy vine—the Briar-Spriggan lunges from the colonnade!"
                  }
                },
                { t: "Drive the Briar-Spriggan from the flooded marble steps!", to: 2 },
                { t: "Leave the sunlit ruins undisturbed and return to the Crown Reach road.", to: 4 }
              ]
            },
            2: {
              zone: "Aethelgard Sunken Colonnade",
              title: "Colonnade Briar-Spriggan",
              text: "Razor-sharp ivy lashes outward across the cracked marble flagstones!",
              enemy: {
                name: "Colonnade Briar-Spriggan",
                desc: "A territorial ruin spirit woven from sunlit emerald ivy and shattered marble.",
                hp, ac, atk, dmg, vuln: ["fire"], resist: ["poison"],
                xp: Math.round(xp * 1.3), gold: gp, items: ["glowcap_spores"], flee: 4
              },
              choices: [{ t: "Gather the offerings tucked beneath the flooded mosaic seal!", to: 3 }]
            },
            3: {
              zone: "Aethelgard Sunken Colonnade",
              title: "Seal of Old Aethelgard",
              text: "Pure spring dew restores your focus (+12 HP) alongside Glowcap Spores, a Moonstone Shard, and ancient silver.",
              onEnter: { healHp: 12, items: ["glowcap_spores", "moonstone_shard"], gold: gp },
              ending: { type: "true", title: "Opened the Aethelgard Seal", xp: Math.round(xp * 1.25), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Aethelgard Sunken Colonnade",
              title: "Sunlit Columns",
              text: "Breezes whisper through the ivy-draped pillars as you step back onto the royal road.",
              ending: { type: "true", title: "Observed the Colonnade", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_sunken_keep: {
      id: "scene_sunken_keep",
      tileId: "poi_sunken_keep",
      icon: "🗝️",
      label: "Half-Submerged Postern Lock",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(17, Math.round(17 + lv * 4.3));
        const ac = Math.min(18, 11 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(35 + lv * 15);
        const gp = Math.round(28 + lv * 10);
        return {
          id: "_wilderness_encounter",
          title: "The Drowned Postern Armory",
          subtitle: "Sunken Keep • Unique POI Scene",
          difficulty: "Hard",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_sunken_keep",
          totalPages: 4,
          pages: {
            1: {
              zone: "Sunken Keep Causeway",
              title: "Rust & Teal Bog-Water",
              safeRetreat: true,
              text: "Half-sunk in teal Shadowfen reeds beside the Sunken Keep's brick bastion sits an iron-banded garrison strongbox—while an armored Fen Mire-Warden stirs in the murky water!",
              choices: [
                {
                  t: "Pick the salt-crusted lock silently before the mire-warden spots your torchlight.",
                  badge: `Lockpicking DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Lockpicking", dc, pass: 3, fail: 2,
                    passMsg: "With a crisp click beneath the waterline, you slip the oiled strongbox tray clean away!",
                    failMsg: "Your tension wrench snaps loudly—the Fen Mire-Warden surges from the reeds!"
                  }
                },
                { t: "Battle the Fen Mire-Warden on the sunken bricks!", to: 2 },
                { t: "Back away from the flooded postern and keep to the dry causeway.", to: 4 }
              ]
            },
            2: {
              zone: "Sunken Keep Causeway",
              title: "Fen Mire-Warden",
              text: "Barnacle-crusted halberd raised high, the Fen Mire-Warden charges through waist-deep water!",
              enemy: {
                name: "Fen Mire-Warden",
                desc: "A drowned sentinel still keeping watch over Sunken Keep's marsh approaches.",
                hp, ac, atk, dmg, undead: true, resist: ["necrotic"], vuln: ["radiant"],
                xp: Math.round(xp * 1.35), gold: gp, items: ["obsidian_dust"], flee: 4
              },
              choices: [{ t: "Haul the garrison strongbox onto the bricks!", to: 3 }]
            },
            3: {
              zone: "Sunken Keep Causeway",
              title: "Sunken Garrison Coffer",
              text: "Dry oiled parchment protects Obsidian Dust, Bone Dust, and a corked Health Potion beside heavy silver.",
              onEnter: { items: ["bone_dust", "obsidian_dust", "health_potion"], gold: gp },
              ending: { type: "true", title: "Salvaged the Sunken Keep", xp: Math.round(xp * 1.3), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Sunken Keep Causeway",
              title: "Misty Bastion",
              text: "Fog curls lazily over the broken keep arches as you rejoin the Shadowfen causeway.",
              ending: { type: "true", title: "Left the Flooded Postern", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_standing_stones: {
      id: "scene_standing_stones",
      tileId: "poi_standing_stones_of_elen",
      icon: "✨",
      label: "Humming Ley-Obelisk",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(16, Math.round(16 + lv * 4.1));
        const ac = Math.min(18, 11 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(34 + lv * 15);
        const gp = Math.round(25 + lv * 9);
        return {
          id: "_wilderness_encounter",
          title: "The Standing Stones of Elen",
          subtitle: "Highland Moors • Unique POI Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_standing_stones",
          totalPages: 4,
          pages: {
            1: {
              zone: "Standing Stones of Elen",
              title: "Azure Fire Among the Monoliths",
              safeRetreat: true,
              text: "At the wind-swept Standing Stones of Elen, cobalt ley-sparks arc between moss-draped highland monoliths, illuminating a silvered rune-satchel—while a flickering Elen Ley-Sentinel orbits the circle!",
              choices: [
                {
                  t: "Trace a harmonizing ley-sigil in the air to calm the orbiting sentinel.",
                  badge: `Arcana DC ${dc}`,
                  check: {
                    stat: "arcana", skill: "Arcana", dc, pass: 3, fail: 2,
                    passMsg: "The monoliths chime in clear harmony! The sentinel dissolves into gentle light (+12 MP) and yields the satchel!",
                    failMsg: "A discordant spark snaps back—the Elen Ley-Sentinel flares and strikes!"
                  }
                },
                { t: "Shatter the sentinel's arcane shell and claim the rune-satchel!", to: 2 },
                { t: "Step back into the purple heather before the ley-current surges.", to: 4 }
              ]
            },
            2: {
              zone: "Standing Stones of Elen",
              title: "Elen Ley-Sentinel",
              text: "Crackling rings of starlight whirl around the sentinel across the highland moor!",
              enemy: {
                name: "Elen Ley-Sentinel",
                desc: "An arcane construct guarding the ancient highland ley-convergence of Nortaria.",
                hp, ac, atk, dmg, resist: ["lightning"], vuln: ["radiant"],
                xp: Math.round(xp * 1.35), gold: gp, items: ["runed_shards"], flee: 4
              },
              choices: [{ t: "Retrieve the silvered rune-satchel from the central obelisk!", to: 3 }]
            },
            3: {
              zone: "Standing Stones of Elen",
              title: "Echoes of Elen",
              text: "A soothing pulse restores +12 MP as you pocket Runed Shards, Shadow Essence, and silver.",
              onEnter: { healMp: 12, items: ["runed_shards", "shadow_essence"], gold: gp },
              ending: { type: "true", title: "Attuned the Stones of Elen", xp: Math.round(xp * 1.3), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Standing Stones of Elen",
              title: "Quiet Monoliths",
              text: "Highland wind sighs over the purple heather as you step back onto the moorland trail.",
              ending: { type: "true", title: "Left the Standing Stones", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_dun_kaelen_ruin: {
      id: "scene_dun_kaelen_ruin",
      tileId: "poi_dun_kaelen_ruin",
      icon: "🔔",
      label: "Cracked Highland Watch-Bell",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(16, Math.round(16 + lv * 4.2));
        const ac = Math.min(18, 10 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(34 + lv * 15);
        const gp = Math.round(26 + lv * 9);
        return {
          id: "_wilderness_encounter",
          title: "The Dun-Kaelen Watch-Cache",
          subtitle: "Dun-Kaelen Ruin • Unique POI Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_dun_kaelen_ruin",
          totalPages: 4,
          pages: {
            1: {
              zone: "Dun-Kaelen Ruin",
              title: "The Crumbling Coastal Parapet",
              safeRetreat: true,
              text: "Inside Dun-Kaelen Ruin's windswept battlements, a cracked bronze watch-bell hides a garrison pay-box—while a keen-eyed Highland Harpy Scout perches on the granite stones above!",
              choices: [
                {
                  t: "Slip behind the fallen masonry while the harpy scans the western lochs.",
                  badge: `Stealth DC ${dc}`,
                  check: {
                    stat: "agility", skill: "Stealth", dc, pass: 3, fail: 2,
                    passMsg: "Keeping low in the granite shadow, you lift the garrison pay-box cleanly!",
                    failMsg: "Loose slate clatters—the Highland Harpy Scout shrieks and dives!"
                  }
                },
                { t: "Drive the Highland Harpy off the ruined watchtower!", to: 2 },
                { t: "Leave the battlements and return to the highland road.", to: 4 }
              ]
            },
            2: {
              zone: "Dun-Kaelen Ruin",
              title: "Highland Harpy Scout",
              text: "Talons flashing in the salt wind, the Harpy swoops down across Dun-Kaelen!",
              enemy: {
                name: "Highland Harpy Scout",
                desc: "A swift cliff-nesting raider watching the western highland ruins.",
                hp, ac, atk, dmg, vuln: ["lightning"],
                xp: Math.round(xp * 1.35), gold: gp, items: ["iron_ore"], flee: 4
              },
              choices: [{ t: "Pull the garrison pay-box from beneath the watch-bell!", to: 3 }]
            },
            3: {
              zone: "Dun-Kaelen Ruin",
              title: "Old Highland Pay-Box",
              text: "Inside you recover silver coin, Iron Ore, and Alchemical Oil.",
              onEnter: { items: ["iron_ore", "alchemical_oil"], gold: gp },
              ending: { type: "true", title: "Recovered the Dun-Kaelen Cache", xp: Math.round(xp * 1.3), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Dun-Kaelen Ruin",
              title: "Windy Battlements",
              text: "Sea breeze whistles through the ruined arches as you step back onto the trail.",
              ending: { type: "true", title: "Left Dun-Kaelen Parapet", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    },

    scene_misty_loch: {
      id: "scene_misty_loch",
      tileId: "poi_misty_loch",
      icon: "⚓",
      label: "Lochside Driftwood Cache",
      build(lv) {
        const dc = Math.min(18, 10 + Math.floor(lv * 0.75));
        const hp = Math.max(16, Math.round(16 + lv * 4.2));
        const ac = Math.min(18, 11 + Math.floor(lv / 2));
        const atk = Math.min(12, 3 + Math.floor(lv * 0.65));
        const dmg = Math.max(4, Math.round(3 + lv * 0.95));
        const xp = Math.round(34 + lv * 15);
        const gp = Math.round(28 + lv * 10);
        return {
          id: "_wilderness_encounter",
          title: "The Misty Loch Contraband",
          subtitle: "Misty Loch • Unique POI Scene",
          difficulty: "Medium",
          recommendedLevel: lv,
          isRandomEncounter: true,
          isTileScene: true,
          sceneId: "scene_misty_loch",
          totalPages: 4,
          pages: {
            1: {
              zone: "Misty Loch Shoreline",
              title: "Sunken Timber & Silver",
              safeRetreat: true,
              text: "Tucked beneath a bleached driftwood skiff on the fog-shrouded banks of Misty Loch sits a tar-sealed smuggler's chest—watched by an armored Loch-Stalker Crab!",
              choices: [
                { t: "Wade into the shallows and defeat the Loch-Stalker!", to: 2 },
                {
                  t: "Haul the chest up onto the peat bank cleanly with a grappling hook.",
                  badge: `Athletics DC ${dc}`,
                  check: {
                    stat: "might", skill: "Athletics", dc, pass: 3, fail: 2,
                    passMsg: "One clean heave slides the waterproof chest right onto the heather!",
                    failMsg: "Peat slips beneath your boot as the Loch-Stalker lunges!"
                  }
                },
                { t: "Back away from the misty water and return to the highland road.", to: 4 }
              ]
            },
            2: {
              zone: "Misty Loch Shoreline",
              title: "Loch-Stalker Crab",
              text: "Pincers snapping through cold mist, the giant armored crustacean charges!",
              enemy: {
                name: "Loch-Stalker Crab",
                desc: "A shell-armored predator nesting beside forgotten highland loch contraband.",
                hp, ac, atk, dmg, resist: ["cold"], vuln: ["lightning"],
                xp: Math.round(xp * 1.35), gold: gp, items: ["sea_salt"], flee: 4
              },
              choices: [{ t: "Crack the tar seal on the smuggler's chest!", to: 3 }]
            },
            3: {
              zone: "Misty Loch Shoreline",
              title: "Highland Contraband",
              text: "Inside the chest gleam northern trade-coins, Sea Salt, and Frost Essence.",
              onEnter: { items: ["sea_salt", "frost_essence"], gold: gp },
              ending: { type: "true", title: "Claimed the Loch Cache", xp: Math.round(xp * 1.3), gold: gp, trophy: "" },
              choices: []
            },
            4: {
              zone: "Misty Loch Shoreline",
              title: "Quiet Loch",
              text: "Silver fog ripples across the water as you step back onto the highland track.",
              ending: { type: "true", title: "Left Misty Loch", xp: Math.round(xp * 0.4), gold: 0, trophy: "" },
              choices: []
            }
          }
        };
      }
    }
  };

  function buildTileSceneEncounter(sceneId, lv = 1) {
    const entry = TILE_SCENES[sceneId];
    if (!entry || typeof entry.build !== "function") return null;
    return entry.build(Math.max(1, Number(lv) || 1));
  }

  window.OAKHAVEN.worldMap = {
    BIOMES,
    LOCATIONS,
    ROUTES,
    GRAPH_NODES,
    TILES,
    BY_ID,
    LOCATIONS_BY_ID,
    TILE_SCENES,
    getNeighbor,
    getShortestPath,
    compassDirection,
    inferQuestBiome,
    renderNortariaWorldMap,
    renderPixelWorldMap: renderNortariaWorldMap,
    buildTileSceneEncounter
  };
})();
