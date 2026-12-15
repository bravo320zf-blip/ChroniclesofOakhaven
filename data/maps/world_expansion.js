/* ============================================================
   CHRONICLES OF OAKHAVEN — NORTARIA WORLD EXPANSION
   Deterministically expands inter-settlement and inter-POI road
   chains to ~10-15 path battlemaps across all 8 Nortaria biomes.
   Runs after settlements.js and before quest_entrances.js,
   preserving 100% of existing node IDs and approach_* border gates.
   ============================================================ */
(() => {
  "use strict";
  window.OAKHAVEN = window.OAKHAVEN || {};
  const g = window.OAKHAVEN.NORTARIA_WORLD_GRAPH;
  if (!g || !g.nodes) return;

  const nodes = g.nodes;
  const biomes = g.biomes || [];
  const biomeById = {};
  biomes.forEach((b) => { biomeById[b.id] = b; });

  const OPP = { north: "south", south: "north", east: "west", west: "east" };
  const HAND_FORKS = new Set([
    "nt_oakhaven_west_fork",
    "nt_stonebridge_south_fork",
    "nt_crypts_east_fork"
  ]);

  function hashStr(s) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function isHub(n) {
    if (!n) return true;
    if (n.isSettlement || n.nodeType === "poi" || n.nodeType === "trailhead" || n.nodeType === "town") return true;
    return Object.keys(n.exits || {}).length !== 2;
  }

  function pickTrailImg(biome, axis, seedIdx, prevVariant) {
    const ext = (biome === "emerald_heartland" || biome === "shadowfen") ? "jpg" : "webp";
    const pool = (biome === "emerald_heartland" && axis === "ew")
      ? [1, 2, 5]
      : [1, 2, 3, 4, 5];
    let v = pool[seedIdx % pool.length];
    if (v === prevVariant && pool.length > 1) {
      v = pool[(seedIdx + 1) % pool.length];
    }
    return {
      variant: v,
      img: `images/interiors/nortaria/trails/${biome}_straight_${axis}_v${v}.${ext}`
    };
  }

  function spliceEdge(uId, uDir, vId, middle) {
    const u = nodes[uId];
    const v = nodes[vId];
    const out = u?.exits?.[uDir];
    if (!out || out.targetId !== vId) return false;
    const backDir = out.toDir || OPP[uDir];
    const rev = v?.exits?.[backDir];
    if (!rev || rev.targetId !== uId) return false;
    // Only splice straight opposite-axis edges so every inserted tile is straight_ew or straight_ns.
    if (backDir !== OPP[uDir]) return false;

    const toMiddleFromU = {
      targetId: middle.id,
      destLocId: middle.parentLocId || out.destLocId,
      destLabel: out.destLabel
    };
    const toMiddleFromV = {
      targetId: middle.id,
      destLocId: middle.parentLocId || rev.destLocId,
      destLabel: rev.destLabel
    };

    middle.exits = {
      [backDir]: { ...rev },
      [uDir]: { ...out }
    };
    u.exits[uDir] = toMiddleFromU;
    v.exits[backDir] = toMiddleFromV;
    nodes[middle.id] = middle;
    return true;
  }

  // Collect all unique unbranched chains between hubs deterministically
  const hubIds = Object.keys(nodes).filter((id) => isHub(nodes[id])).sort();
  const seenEdgePairs = new Set();
  const chains = [];

  for (const startId of hubIds) {
    const startNode = nodes[startId];
    const dirs = Object.keys(startNode.exits || {}).sort();
    for (const startDir of dirs) {
      const firstTargetId = startNode.exits[startDir].targetId;
      const firstEdgeKey = [startId, firstTargetId].sort().join("<->");
      if (seenEdgePairs.has(firstEdgeKey)) continue;

      const edges = [];
      const mids = [];
      let prev = startId;
      let curDir = startDir;
      let cur = firstTargetId;
      let guard = 0;

      while (cur && !isHub(nodes[cur]) && guard++ < 200) {
        seenEdgePairs.add([prev, cur].sort().join("<->"));
        edges.push({ u: prev, dir: curDir, v: cur });
        mids.push(cur);
        const curExits = Object.entries(nodes[cur].exits || {}).filter(([, ex]) => ex.targetId !== prev);
        if (!curExits.length) break;
        prev = cur;
        curDir = curExits[0][0];
        cur = curExits[0][1].targetId;
      }
      if (!cur || !nodes[cur]) continue;
      seenEdgePairs.add([prev, cur].sort().join("<->"));
      edges.push({ u: prev, dir: curDir, v: cur });

      const a = nodes[startId];
      const b = nodes[cur];
      if ((a.id === "oakhaven" && b.id === "outskirts") || (b.id === "oakhaven" && a.id === "outskirts")) continue;
      if (a.isSettlement && b.isSettlement && a.parentLocId && a.parentLocId === b.parentLocId) continue;

      chains.push({ aId: startId, bId: cur, mids, edges });
    }
  }

  // Expand each chain up to its target intermediate path count
  chains.forEach((chain, chainIdx) => {
    const a = nodes[chain.aId];
    const b = nodes[chain.bId];
    const curCount = chain.mids.length;

    const touchesDeadEndPoi =
      (Object.keys(a.exits || {}).length === 1 && !a.isSettlement) ||
      (Object.keys(b.exits || {}).length === 1 && !b.isSettlement);
    const touchesHandFork = HAND_FORKS.has(a.id) || HAND_FORKS.has(b.id);

    let targetCount;
    if (touchesDeadEndPoi) {
      targetCount = 6;
    } else if (touchesHandFork) {
      // Two fork legs (5 + 1 fork + 5 = 11 path maps between settlements)
      targetCount = 5;
    } else if (curCount <= 3) {
      targetCount = 10;
    } else if (curCount === 4) {
      targetCount = 12;
    } else if (curCount === 5) {
      targetCount = 14;
    } else {
      targetCount = Math.max(curCount, 15);
    }

    const toAdd = targetCount - curCount;
    if (toAdd <= 0) return;

    // Pick a straight interior edge (preferring non-approach endpoints, or first opposite edge)
    const straightEdges = chain.edges.filter((ed) => {
      const out = nodes[ed.u]?.exits?.[ed.dir];
      const back = out?.toDir || OPP[ed.dir];
      return back === OPP[ed.dir];
    });
    if (!straightEdges.length) return;

    const anchorEdge =
      straightEdges.find((ed) => !nodes[ed.u].approach && !nodes[ed.v].approach) ||
      straightEdges[Math.floor(straightEdges.length / 2)];

    const uId = anchorEdge.u;
    const uDir = anchorEdge.dir;
    const vId = anchorEdge.v;
    const axis = (uDir === "east" || uDir === "west") ? "ew" : "ns";

    // Inherit biome & encounter properties from an existing interior trail node if available
    const sampleTrail = chain.mids.map((id) => nodes[id]).find((n) => n && !n.approach) ||
      (nodes[uId].nodeType === "trail" ? nodes[uId] : null) ||
      (nodes[vId].nodeType === "trail" ? nodes[vId] : null) ||
      a;
    const biome = sampleTrail.biome || a.biome || "emerald_heartland";
    const legacyBiome = sampleTrail.legacyEncounterBiome || a.legacyEncounterBiome || "thornwood";
    const bObj = biomeById[biome] || {};
    const bIcon = bObj.icon || sampleTrail.icon || "🌿";
    const bName = (bObj.name || "Nortaria Wilds").replace(/^The\s+/, "");
    const travelType = sampleTrail.travelType || "road";
    const ring = sampleTrail.ring || Math.max(a.ring || 1, b.ring || 1);

    const aLabel = (a.name || a.id).split(" · ")[0];
    const bLabel = (b.name || b.id).split(" · ")[0];

    let curPrevId = uId;
    let prevVariant = nodes[uId]?.variant || 0;
    const baseSeed = hashStr(`${chain.aId}:${chain.bId}:${chainIdx}`);

    for (let k = 1; k <= toAdd; k++) {
      const picked = pickTrailImg(biome, axis, baseSeed + k * 7, prevVariant);
      prevVariant = picked.variant;
      const newId = `nt_exp_${chainIdx}_${k}`;
      const newNode = {
        id: newId,
        nodeType: "trail",
        parentLocId: null,
        routeKey: `exp_${chain.aId}_${chain.bId}`,
        routeSegment: true,
        axis,
        biome,
        legacyEncounterBiome: legacyBiome,
        travelType,
        template: `straight_${axis}`,
        variant: picked.variant,
        ring,
        icon: bIcon,
        name: `${bName} — Road (${aLabel} → ${bLabel})`,
        desc: `An open stretch of the ${bName} trail winding between ${aLabel} and ${bLabel}.`,
        mapPos: {
          xPct: Math.round((((a.mapPos?.xPct || 50) + (b.mapPos?.xPct || 50)) * 0.5) * 100) / 100,
          yPct: Math.round((((a.mapPos?.yPct || 50) + (b.mapPos?.yPct || 50)) * 0.5) * 100) / 100
        },
        sceneZones: [],
        exits: {},
        img: picked.img,
        targetImg: picked.img,
        fallbackImg: picked.img,
        hasFinalArt: true
      };
      if (spliceEdge(curPrevId, uDir, vId, newNode)) {
        curPrevId = newId;
      }
    }

    // Re-walk this expanded chain from aId to bId and interpolate mapPos evenly for accurate layout before quest_entrances.js
    const fullMids = [];
    let walkPrev = chain.aId;
    let walkCur = null;
    for (const ex of Object.values(a.exits || {})) {
      if (chain.mids.includes(ex.targetId) || ex.targetId.startsWith(`nt_exp_${chainIdx}_`)) {
        walkCur = ex.targetId;
        break;
      }
    }
    let wGuard = 0;
    while (walkCur && walkCur !== chain.bId && !isHub(nodes[walkCur]) && wGuard++ < 200) {
      fullMids.push(nodes[walkCur]);
      const nxt = Object.values(nodes[walkCur].exits || {}).find((e) => e.targetId !== walkPrev);
      walkPrev = walkCur;
      walkCur = nxt?.targetId;
    }
    const ax = a.mapPos?.xPct ?? 50, ay = a.mapPos?.yPct ?? 50;
    const bx = b.mapPos?.xPct ?? 50, by = b.mapPos?.yPct ?? 50;
    fullMids.forEach((mNode, idx) => {
      const t = (idx + 1) / (fullMids.length + 1);
      mNode.mapPos = {
        xPct: Math.round((ax + (bx - ax) * t) * 100) / 100,
        yPct: Math.round((ay + (by - ay) * t) * 100) / 100
      };
    });
  });
})();
