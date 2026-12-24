/* ============================================================
   CHRONICLES OF OAKHAVEN — HEROIC PASSIVE TREE CANVAS UI
   Interactive Path-of-Exile-style pan & zoom constellation viewer.
   ============================================================ */
(function (global) {
  "use strict";

  const TIER_RADIUS = { origin: 30, small: 16, notable: 23, keystone: 31 };


  // The user-provided transparent 6 × 5 atlas. Source rectangles are measured
  // from the actual 1374 × 1145 image, not inferred from equal grid cells.
  const ICON_ATLAS = global.OAKHAVEN.UIForge.asset("heroic_node_icons.webp");
  const atlas = global.OAKHAVEN.UIForge.atlas;
  const ICON_SIZE = atlas.cells[0].width;
  const ICON_X = atlas.cells.slice(0,6).map(c=>c.x);
  const ICON_Y = atlas.cells.filter((_,i)=>i%6===0).map(c=>c.y);
  const NODE_ART = {
    "hc_origin": 0,
    "might_root": 1,
    "might_stem": 2,
    "might_fork_l": 3,
    "might_fork_r": 4,
    "might_core_notable": 26,
    "might_lw_1": 3,
    "might_lw_2": 25,
    "might_lw_3": 5,
    "might_lw_notable": 3,
    "might_rw_1": 1,
    "might_rw_2": 11,
    "might_rw_3": 26,
    "might_rw_notable": 11,
    "might_mid_1": 2,
    "might_mid_notable": 26,
    "might_outer_l": 25,
    "might_outer_r": 4,
    "might_bridge": 6,
    "ks_iron_reflexes": 5,
    "ks_resolute_technique": 8,
    "shadow_root": 6,
    "shadow_stem": 6,
    "shadow_fork_l": 10,
    "shadow_fork_r": 9,
    "shadow_core_notable": 7,
    "shadow_lw_1": 7,
    "shadow_lw_2": 6,
    "shadow_lw_3": 8,
    "shadow_lw_notable": 7,
    "shadow_rw_1": 9,
    "shadow_rw_2": 8,
    "shadow_rw_3": 9,
    "shadow_rw_notable": 9,
    "shadow_mid_1": 6,
    "shadow_mid_notable": 8,
    "shadow_outer_l": 7,
    "shadow_outer_r": 9,
    "shadow_bridge": 29,
    "ks_ghost_dance": 7,
    "ks_crimson_hunger": 9,
    "arcana_root": 14,
    "arcana_stem": 13,
    "arcana_fork_l": 14,
    "arcana_fork_r": 15,
    "arcana_core_notable": 12,
    "arcana_lw_1": 14,
    "arcana_lw_2": 2,
    "arcana_lw_3": 14,
    "arcana_lw_notable": 14,
    "arcana_rw_1": 13,
    "arcana_rw_2": 15,
    "arcana_rw_3": 20,
    "arcana_rw_notable": 15,
    "arcana_mid_1": 14,
    "arcana_mid_notable": 12,
    "arcana_outer_l": 9,
    "arcana_outer_r": 3,
    "arcana_bridge": 29,
    "ks_blood_magic": 9,
    "ks_mind_over_matter": 17,
    "dawn_root": 16,
    "dawn_stem": 16,
    "dawn_fork_l": 3,
    "dawn_fork_r": 22,
    "dawn_core_notable": 16,
    "dawn_lw_1": 5,
    "dawn_lw_2": 2,
    "dawn_lw_3": 3,
    "dawn_lw_notable": 5,
    "dawn_rw_1": 22,
    "dawn_rw_2": 27,
    "dawn_rw_3": 16,
    "dawn_rw_notable": 16,
    "dawn_mid_1": 17,
    "dawn_mid_notable": 16,
    "dawn_outer_l": 3,
    "dawn_outer_r": 16,
    "dawn_bridge": 29,
    "ks_unbroken_vow": 3,
    "ks_zealots_oath": 16,
    "fortune_root": 18,
    "fortune_stem": 19,
    "fortune_fork_l": 21,
    "fortune_fork_r": 20,
    "fortune_core_notable": 18,
    "fortune_lw_1": 21,
    "fortune_lw_2": 28,
    "fortune_lw_3": 21,
    "fortune_lw_notable": 21,
    "fortune_rw_1": 28,
    "fortune_rw_2": 18,
    "fortune_rw_3": 20,
    "fortune_rw_notable": 19,
    "fortune_mid_1": 18,
    "fortune_mid_notable": 18,
    "fortune_outer_l": 4,
    "fortune_outer_r": 18,
    "fortune_bridge": 29,
    "ks_avatar_of_fire": 21,
    "ks_fateweaver": 18,
    "occult_root": 24,
    "occult_stem": 23,
    "occult_fork_l": 23,
    "occult_fork_r": 3,
    "occult_core_notable": 24,
    "occult_lw_1": 23,
    "occult_lw_2": 23,
    "occult_lw_3": 23,
    "occult_lw_notable": 23,
    "occult_rw_1": 25,
    "occult_rw_2": 5,
    "occult_rw_3": 12,
    "occult_rw_notable": 3,
    "occult_mid_1": 24,
    "occult_mid_notable": 22,
    "occult_outer_l": 23,
    "occult_outer_r": 25,
    "occult_bridge": 29,
    "ks_ancestral_bond": 23,
    "ks_soul_ward": 10
  };
  let atlasImage = null;

  function nodeArt(node) {
    const i = NODE_ART[node.id] ?? 0;
    return { x: ICON_X[i % 6], y: ICON_Y[Math.floor(i / 6)] };
  }
  function nodeIconHtml(node, small = false) {
    const { x, y } = nodeArt(node);
    return `<span aria-hidden="true" class="oh-heroic-art ${small ? "oh-heroic-art-small" : ""}" style="--oh-icon-x:${x/(1374-ICON_SIZE)*100}%;--oh-icon-y:${y/(1145-ICON_SIZE)*100}%"></span>`;
  }
  function drawNodeArt(c, node, r, isAlloc, isAvail) {
    if (!atlasImage) {
      atlasImage = new Image();
      atlasImage.src = ICON_ATLAS;
    }
    const size = r * (node.tier === "keystone" ? 1.38 : 1.82);
    const { x, y } = nodeArt(node);
    c.save();
    if (!isAlloc && !isAvail) c.globalAlpha *= 0.72;
    if (atlasImage.complete && atlasImage.naturalWidth === atlas.width && atlasImage.naturalHeight === atlas.height) {
      c.drawImage(atlasImage, x, y, ICON_SIZE, ICON_SIZE, node.x-size/2, node.y-size/2, size, size);
    } else {
      c.fillStyle = "#d8b66d";
      c.beginPath(); c.arc(node.x,node.y,Math.max(2,r*0.18),0,Math.PI*2); c.fill();
    }
    c.restore();
  }

  let bound = false;
  let canvas = null;
  let ctx = null;
  let rafId = null;

  // Camera state in canvas center-relative pixels
  const cam = { x: 0, y: 0, zoom: 0.44, targetZoom: 0.44 };
  let isDragging = false;
  let didDrag = false;
  let dragStart = { x: 0, y: 0, camX: 0, camY: 0 };
  let hoveredId = null;
  let selectedId = "hc_origin";
  let searchQuery = "";
  let wingFilter = "";
  let previousFocus = null;
  let fitMode = true;
  let activePointers = new Map();
  let pinchStartDist = 0;
  let pinchStartZoom = 0.44;

  function getTree() {
    return global.OAKHAVEN?.HeroicTree || null;
  }

  function getBridge() {
    return global.OAKHAVEN?.HeroicTreeBridge || null;
  }

  function getViewContext() {
    const tree = getTree();
    const bridge = getBridge();
    const hero = bridge?.getHero ? bridge.getHero() : null;
    const isHardcoreHero = !!(hero && hero.hardcore);
    const hasHero = !!hero;
    const totalSouls = bridge?.getTotalSouls ? bridge.getTotalSouls() : 0;
    const allocated = hasHero && tree
      ? tree.sanitizeAllocatedNodes(hero.heroicTreeNodes)
      : ["hc_origin"];
    const spent = tree ? tree.getSpentPoints(allocated) : 0;
    const available = Math.max(0, totalSouls - spent);
    const readOnly = !hasHero;
    return { tree, bridge, hero, isHardcoreHero, totalSouls, allocated, allocatedSet: new Set(allocated), spent, available, readOnly };
  }

  function fitsFilter(node) {
    return (!wingFilter || node.wing === wingFilter) &&
      (!searchQuery.trim() || nodeMatchesSearch(node, searchQuery.trim().toLowerCase()));
  }

  function fitTree() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    // Sector labels lie at radius 1110, with room for their captions.
    const tree = getTree();
    const nodes = tree?.NODES || [];
    const boundsX = Math.max(1210, ...nodes.map(n => Math.abs(n.x) + 130));
    const boundsY = Math.max(1170, ...nodes.map(n => Math.abs(n.y) + 90));
    const fit = Math.min((rect.width - 24) / (boundsX * 2), (rect.height - 50) / (boundsY * 2));
    cam.x = 0; cam.y = 0; cam.zoom = cam.targetZoom = Math.max(0.045, Math.min(1.85, fit));
    fitMode = true;
  }

  function showDetails(show) {
    const details = document.querySelector("#modal-heroic-tree .oh-tree-details");
    const button = document.getElementById("btn-heroic-tree-details");
    if (!details || !button) return;
    details.classList.toggle("is-collapsed", !show);
    button.textContent = show ? "Hide details" : "Show details";
    button.setAttribute("aria-expanded", String(show));
    if (fitMode) requestAnimationFrame(fitTree);
  }

  function focusNode(id) {
    const node = getTree()?.NODE_MAP[id];
    if (!node || !canvas) return;
    selectedId = id; hoveredId = null; fitMode = false;
    showDetails(true);
    const rect = canvas.getBoundingClientRect();
    cam.x = -node.x; cam.y = -node.y;
    cam.targetZoom = Math.min(1.85, Math.max(0.7, Math.min(rect.width, rect.height) / 520));
    renderHeaderAndInspector();
  }

  function renderResults() {
    const tree = getTree(), select = document.getElementById("heroic-tree-results");
    if (!tree || !select) return;
    const view = getViewContext();
    const nodes = tree.NODES.filter(fitsFilter);
    const placeholder = document.createElement("option");
    placeholder.value = ""; placeholder.textContent = nodes.length ? "Find a skill (" + nodes.length + ")" : "No matching skills";
    select.replaceChildren(placeholder);
    for (const n of nodes) {
      const option = document.createElement("option");
      option.value = n.id;
      option.textContent = n.name + (view.allocatedSet.has(n.id) ? " · Awakened" : (!view.readOnly && tree.canAllocate(view.allocated, n.id, view.available) ? " · Available" : " · Locked"));
      select.appendChild(option);
    }
    select.value = nodes.some(n => n.id === selectedId) ? selectedId : "";
  }

  function screenToWorld(clientX, clientY) {
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    return {
      x: (sx - cx) / cam.zoom - cam.x,
      y: (sy - cy) / cam.zoom - cam.y
    };
  }

  function findNodeAtWorld(wx, wy) {
    const tree = getTree();
    if (!tree) return null;
    let best = null;
    let bestDist = Infinity;
    for (const node of tree.NODES) {
      const r = Math.max((TIER_RADIUS[node.tier] || 16) + 8, Math.min(50, 13 / cam.zoom));
      const d = Math.hypot(wx - node.x, wy - node.y);
      if (d <= r && d < bestDist) {
        best = node;
        bestDist = d;
      }
    }
    return best;
  }

  function resizeCanvas() {
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function nodeMatchesSearch(node, q) {
    if (!q) return false;
    const hay = `${node.name} ${node.tier} ${node.wing} ${node.desc || ""} ${(node.statLines || []).join(" ")}`.toLowerCase();
    return hay.includes(q);
  }

  function drawDiamond(c, x, y, r) {
    c.beginPath();
    c.moveTo(x, y - r);
    c.lineTo(x + r, y);
    c.lineTo(x, y + r);
    c.lineTo(x - r, y);
    c.closePath();
  }

  function draw() {
    const modal = document.getElementById("modal-heroic-tree");
    if (!canvas || !ctx || !modal || modal.classList.contains("hidden")) {
      rafId = null;
      return;
    }
    resizeCanvas();
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const cx = w / 2;
    const cy = h / 2;

    cam.zoom += (cam.targetZoom - cam.zoom) * 0.25;

    // Warm carved dark-oak walnut board gradient (matching Oakhaven UI mockup)
    const bg = ctx.createRadialGradient(cx, cy, 24, cx, cy, Math.max(w, h) * 0.74);
    bg.addColorStop(0, "#35291f");
    bg.addColorStop(0.55, "#211a17");
    bg.addColorStop(1, "#100e11");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const view = getViewContext();
    const tree = view.tree;
    if (!tree) return;

    const q = searchQuery.trim().toLowerCase();
    const now = performance.now();
    const pulse = 0.5 + 0.5 * Math.sin(now * 0.004);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(cam.x, cam.y);

    // Hammered-bronze constellation rings & wing sector dividers
    ctx.save();
    [165, 395, 515, 685, 875, 1005].forEach((radius, i) => {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.strokeStyle = i % 2 === 0 ? "rgba(198,152,84,0.22)" : "rgba(198,152,84,0.11)";
      ctx.lineWidth = i % 2 === 0 ? 2.5 : 1.5;
      ctx.stroke();
    });
    tree.WING_SPECS.forEach((wing) => {
      const ang = (wing.baseAngle * Math.PI) / 180;
      const meta = tree.WING_META[wing.id];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang) * 1080, Math.sin(ang) * 1080);
      ctx.strokeStyle = "rgba(180,140,85,0.08)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const lx = Math.cos(ang) * 1110;
      const ly = Math.sin(ang) * 1110;
      ctx.font = `700 ${Math.max(25, 10 / cam.zoom)}px Cinzel, serif`;
      ctx.fillStyle = meta ? meta.color : "#fbbf24";
      ctx.globalAlpha = wingFilter && wingFilter !== wing.id ? 0.3 : 0.98;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText((meta?.name || wing.id).toUpperCase(), lx, ly);
      ctx.globalAlpha = 1;
    });
    ctx.restore();

    // Draw Edges
    for (const [aId, bId] of tree.EDGES) {
      const a = tree.NODE_MAP[aId];
      const b = tree.NODE_MAP[bId];
      if (!a || !b) continue;
      const aAlloc = view.allocatedSet.has(aId);
      const bAlloc = view.allocatedSet.has(bId);
      const aAvail = !aAlloc && !view.readOnly && view.allocatedSet.has(bId) && view.available >= a.cost;
      const bAvail = !bAlloc && !view.readOnly && view.allocatedSet.has(aId) && view.available >= b.cost;

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);

      if (aAlloc && bAlloc) {
        const meta = tree.WING_META[b.wing] || tree.WING_META[a.wing] || tree.WING_META.origin;
        ctx.strokeStyle = meta.color;
        ctx.lineWidth = 5;
        ctx.shadowColor = meta.color;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#fef3c7";
        ctx.lineWidth = 1.8;
        ctx.stroke();
      } else if (aAvail || bAvail) {
        ctx.strokeStyle = `rgba(245, 158, 11, ${0.35 + pulse * 0.35})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      } else {
        ctx.strokeStyle = "rgba(161, 135, 99, 0.43)";
        ctx.lineWidth = Math.max(2, 0.8 / cam.zoom);
        ctx.stroke();
      }
    }

    // Draw Nodes
    for (const node of tree.NODES) {
      const meta = tree.WING_META[node.wing] || tree.WING_META.origin;
      const isAlloc = view.allocatedSet.has(node.id);
      const isAvail = !isAlloc && !view.readOnly && tree.canAllocate(view.allocated, node.id, view.available);
      const isHovered = hoveredId === node.id;
      const isSelected = selectedId === node.id;
      const isMatch = fitsFilter(node);
      const r = TIER_RADIUS[node.tier] || 16;

      ctx.save();
      if ((q || wingFilter) && !isMatch && !isAlloc) ctx.globalAlpha = 0.22;

      // Selection / search ring
      if ((q || wingFilter) && isMatch) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, r + 11 + pulse * 3, 0, Math.PI * 2);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      if (isSelected || isHovered) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, r + 7, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected ? "#fde047" : "rgba(255,255,255,0.65)";
        ctx.lineWidth = isSelected ? 3 : 2;
        ctx.stroke();
      }

      if (node.tier === "keystone") {
        // Ornate rotated diamond + halo
        if (isAlloc || isAvail) {
          ctx.shadowColor = isAlloc ? meta.color : "#f59e0b";
          ctx.shadowBlur = isAlloc ? 18 : 8 + pulse * 6;
        }
        drawDiamond(ctx, node.x, node.y, r);
        ctx.fillStyle = isAlloc ? "#2c1a0e" : "#171310";
        ctx.fill();
        ctx.lineWidth = isAlloc ? 3.5 : (isAvail ? 2.5 : 2);
        ctx.strokeStyle = isAlloc ? "#ffe49b" : (isAvail ? "#fbbf24" : meta.color);
        ctx.stroke();
        ctx.shadowBlur = 0;

        drawDiamond(ctx, node.x, node.y, r - 6);
        ctx.strokeStyle = isAlloc ? "#fde68a" : "rgba(168,140,104,0.35)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else {
        if (isAlloc || isAvail) {
          ctx.shadowColor = isAlloc ? meta.color : "#f59e0b";
          ctx.shadowBlur = isAlloc ? 14 : 6 + pulse * 5;
        }
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isAlloc ? "#291c12" : (isAvail ? "#211910" : "#14110f");
        ctx.fill();
        ctx.lineWidth = node.tier === "notable" || node.tier === "origin" ? 3 : 2;
        ctx.strokeStyle = isAlloc ? "#ffe49b" : (isAvail ? "#f59e0b" : meta.color);
        ctx.stroke();
        ctx.shadowBlur = 0;

        if (node.tier === "notable" || node.tier === "origin") {
          ctx.beginPath();
          ctx.arc(node.x, node.y, r - 5, 0, Math.PI * 2);
          ctx.strokeStyle = isAlloc ? "#fde68a" : "rgba(168,140,104,0.3)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // Painted node icon; state markers remain above the artwork.
      drawNodeArt(ctx, node, r, isAlloc, isAvail);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      // A gold center marker distinguishes awakened nodes at overview zoom.
      if (isAlloc) {
        ctx.beginPath();ctx.arc(node.x+r*0.64,node.y-r*0.64,Math.max(4,2.1/cam.zoom),0,Math.PI*2);
        ctx.fillStyle="#ffe19a";ctx.fill();ctx.strokeStyle="#513311";ctx.lineWidth=1.2;ctx.stroke();
      } else if (isAvail) {
        ctx.beginPath();ctx.arc(node.x,node.y,r+4,0,Math.PI*2);
        ctx.strokeStyle="#eaa83c";ctx.lineWidth=Math.max(2,1.1/cam.zoom);ctx.setLineDash([4,4]);ctx.stroke();ctx.setLineDash([]);
      }

      // Node label when zoomed in enough
      if (cam.zoom >= 0.85 || (node.tier === "keystone" && cam.zoom >= 0.48) || isHovered || isSelected) {
        const labelSize = Math.max(14, 11 / cam.zoom);
        ctx.font = `600 ${labelSize}px Inter, sans-serif`;
        const lblY = node.y + r + labelSize * 0.85;
        const tw = ctx.measureText(node.name).width;
        ctx.fillStyle = "rgba(12,10,9,0.92)";
        ctx.fillRect(node.x - tw / 2 - 5, lblY - labelSize * 0.65, tw + 10, labelSize * 1.3);
        ctx.fillStyle = isAlloc ? "#fde68a" : (isAvail ? "#fed7aa" : "#a8a29e");
        ctx.fillText(node.name, node.x, lblY);
      }

      ctx.restore();
    }

    ctx.restore();
    rafId = requestAnimationFrame(draw);
  }

  function startLoop() {
    if (!rafId) rafId = requestAnimationFrame(draw);
  }

  function renderHeaderAndInspector() {
    const view = getViewContext();
    const tree = view.tree;
    if (!tree) return;

    const soulsEl = document.getElementById("heroic-tree-souls-count");
    const heroTagEl = document.getElementById("heroic-tree-hero-label");
    const resetBtn = document.getElementById("btn-heroic-tree-reset");

    if (soulsEl) {
      soulsEl.innerHTML = `<span class="oh-tree-budget-cell ready"><small>Available</small><strong>${view.readOnly ? "—" : view.available}</strong></span><span class="oh-tree-budget-cell"><small>Shared souls</small><strong>${view.totalSouls}</strong></span><span class="oh-tree-budget-cell"><small>Allocated</small><strong>${view.spent}</strong></span>`;
    }
    if (heroTagEl) {
      heroTagEl.textContent = view.hero
        ? (view.isHardcoreHero
          ? `💀 ${view.hero.name} (Hardcore Lv.${view.hero.level || 1}) — Per-Hero Build`
          : `🛡️ ${view.hero.name} (${window.OAKHAVEN.Progression.story(view.hero) ? "Story" : "Standard"} Lv.${window.OAKHAVEN.Progression.displayLevel(view.hero)}) — Per-Hero Build (Shared Hardcore Souls)`)
        : "Hall of Legends Tree Preview (Load a Hero to Allocate)";
    }
    if (resetBtn) {
      resetBtn.disabled = view.readOnly || view.spent <= 0;
      resetBtn.classList.toggle("opacity-45", resetBtn.disabled);
    }

    const inspectorEl = document.getElementById("heroic-tree-inspector");
    if (!inspectorEl) return;

    // Inspect a selected skill, never silently replace it while the pointer passes another node.
    const activeNode = tree.NODE_MAP[selectedId] || tree.NODE_MAP.hc_origin;
    const selectionLabel = document.getElementById("heroic-tree-selection-label");
    if (selectionLabel) selectionLabel.textContent = activeNode.name;
    const isAlloc = view.allocatedSet.has(activeNode.id);
    const canAlloc = !view.readOnly && tree.canAllocate(view.allocated, activeNode.id, view.available);
    const canRef = !view.readOnly && tree.canRefund(view.allocated, activeNode.id);
    const meta = tree.WING_META[activeNode.wing] || tree.WING_META.origin;

    const tierBadgeCls = activeNode.tier === "keystone"
      ? "bg-amber-950 border-amber-400 text-amber-200"
      : activeNode.tier === "notable"
        ? "bg-purple-950 border-purple-400 text-purple-200"
        : activeNode.tier === "origin"
          ? "bg-rose-950 border-rose-400 text-rose-200"
          : "bg-stone-900 border-stone-600 text-stone-300";

    const actionHtml = view.readOnly
      ? `<div class="text-[11px] text-stone-400 italic">Create or load a hero to allocate nodes for that character.</div>`
      : activeNode.id === "hc_origin"
        ? `<div class="text-[11px] text-amber-300 font-semibold">Starting Nexus — Always Active for every Hero.</div>`
        : isAlloc
          ? `<button id="btn-tree-refund-node" type="button" ${canRef ? "" : "disabled"} class="w-full py-2 px-3 rounded-lg text-xs font-bold border transition ${canRef ? "bg-rose-950 hover:bg-rose-900 border-rose-500/70 text-rose-100" : "bg-stone-900 border-stone-800 text-stone-500 cursor-not-allowed"}">${canRef ? "↩ Refund Node (+1 Soul)" : "🔒 Connected to Outer Nodes (Refund Leaf First)"}</button>`
          : `<button id="btn-tree-alloc-node" type="button" ${canAlloc ? "" : "disabled"} class="w-full py-2 px-3 rounded-lg text-xs font-bold border transition ${canAlloc ? "bg-amber-900 hover:bg-amber-800 border-amber-400 text-amber-100 shadow" : "bg-stone-900 border-stone-800 text-stone-500 cursor-not-allowed"}">${canAlloc ? "🔥 Awaken Node (1 Heroic Soul)" : (view.available < 1 ? "🔒 Need 1 Available Heroic Soul" : "🔒 Allocate an Adjacent Node First")}</button>`;

    const bodyStatsHtml = activeNode.keystoneId
      ? `
        <div class="space-y-1.5 text-[11px]">
          <div class="p-2 rounded-lg bg-emerald-950/60 border border-emerald-500/45 text-emerald-200"><strong>✨ Upside:</strong> ${activeNode.upside}</div>
          <div class="p-2 rounded-lg bg-rose-950/60 border border-rose-500/45 text-rose-200"><strong>⚠️ Drawback:</strong> ${activeNode.downside}</div>
        </div>
      `
      : `<div class="text-[11px] text-amber-100/90 space-y-0.5">${(activeNode.statLines || [activeNode.desc]).map(l => `<div>• ${l}</div>`).join("")}</div>`;

    const treeTotals = tree.computeTreeTotals(view.allocated);
    const activeKeystones = tree.NODES.filter(n => n.keystoneId && treeTotals.keystones[n.keystoneId]);
    const statPills = [];
    if (treeTotals.might) statPills.push(`+${treeTotals.might} Might`);
    if (treeTotals.agility) statPills.push(`+${treeTotals.agility} Agility`);
    if (treeTotals.arcana) statPills.push(`+${treeTotals.arcana} Arcana`);
    if (treeTotals.spirit) statPills.push(`+${treeTotals.spirit} Spirit`);
    if (treeTotals.luck) statPills.push(`+${treeTotals.luck} Luck`);
    if (treeTotals.bonusHp) statPills.push(`${treeTotals.bonusHp >= 0 ? "+" : ""}${treeTotals.bonusHp} HP`);
    if (treeTotals.bonusMp) statPills.push(`${treeTotals.bonusMp >= 0 ? "+" : ""}${treeTotals.bonusMp} MP`);
    if (treeTotals.bonusAc) statPills.push(`${treeTotals.bonusAc >= 0 ? "+" : ""}${treeTotals.bonusAc} AC`);
    if (treeTotals.bonusAtk) statPills.push(`${treeTotals.bonusAtk >= 0 ? "+" : ""}${treeTotals.bonusAtk} ATK`);
    if (treeTotals.spellDmgBonus) statPills.push(`${treeTotals.spellDmgBonus >= 0 ? "+" : ""}${treeTotals.spellDmgBonus} Spell Dmg`);
    if (treeTotals.lifesteal) statPills.push(`+${treeTotals.lifesteal} Lifesteal`);
    if (treeTotals.dmgReduce) statPills.push(`-${treeTotals.dmgReduce} Dmg Taken`);
    if (treeTotals.goldFindPct) statPills.push(`+${treeTotals.goldFindPct}% Gold`);
    if (treeTotals.xpFindPct) statPills.push(`+${treeTotals.xpFindPct}% XP`);
    if (treeTotals.summonHpBonus || treeTotals.summonDmgBonus) statPills.push(`Summons +${treeTotals.summonHpBonus}HP / +${treeTotals.summonDmgBonus}Dmg`);

    const extras = { spellCostReduce:"Spell cost reduction", healBonus:"Healing", thornsDmg:"Thorns damage", undeadDmgBonus:"Undead damage", bossDmgBonus:"Boss damage", mpRegen:"MP regen", hpRegen:"HP regen", bombDmgBonus:"Bomb damage" };
    for (const [key, label] of Object.entries(extras)) if (treeTotals[key]) statPills.push(`${treeTotals[key]>0?"+":""}${treeTotals[key]} ${label}`);
    if(treeTotals.bonusSpeedFt) statPills.push(`${treeTotals.bonusSpeedFt>0?"+":""}${treeTotals.bonusSpeedFt} ft Speed`);
    if(treeTotals.critRange===99) statPills.push("Weapon critical hits disabled");
    else if(treeTotals.critRange<12) statPills.push(`Crit ${treeTotals.critRange}+`);
    for(const [skill, value] of Object.entries(treeTotals.skillBonus||{})) if(value) statPills.push(`${value>0?"+":""}${value} ${skill}`);
    const status = activeNode.id === "hc_origin" ? "Always active" : isAlloc ? "Awakened" : view.readOnly ? "Preview only" : canAlloc ? "Available to awaken" : view.available < activeNode.cost ? "Insufficient souls" : "Not connected yet";
    inspectorEl.innerHTML = `
      <div class="p-3 rounded-xl bg-stone-950/90 border border-amber-700/40 space-y-2.5">
        <div class="flex items-start gap-2.5">
          ${nodeIconHtml(activeNode)}
          <div class="min-w-0">
            <div class="font-display font-bold text-sm text-amber-100 leading-tight">${activeNode.name}</div>
            <div class="flex items-center gap-1.5 mt-1 flex-wrap">
              <span class="px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase ${tierBadgeCls}">${activeNode.tier}</span>
              <span class="text-[10px] font-semibold" style="color:${meta.color}">${meta.name}</span>
            </div>
          </div>
        </div>
        <div class="oh-tree-node-status ${isAlloc ? "is-active" : canAlloc ? "is-ready" : ""}">${status}</div>
        ${bodyStatsHtml}
        ${actionHtml}
      </div>

      <div class="p-3 rounded-xl bg-stone-950/80 border border-stone-800 space-y-2 text-xs">
        <div class="font-display text-[11px] uppercase tracking-wider text-amber-300 font-bold">Active Tree Totals</div>
        ${activeKeystones.length ? `<div class="space-y-1">${activeKeystones.map(k => `<div class="px-2 py-1 rounded bg-amber-950/50 border border-amber-500/40 text-[11px] font-semibold text-amber-200">${nodeIconHtml(k, true)} ${k.name}</div>`).join("")}</div>` : ""}
        <div class="flex flex-wrap gap-1">${statPills.length ? statPills.map(p => `<span class="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700 text-[10px] text-stone-200">${p}</span>`).join("") : `<span class="text-[11px] text-stone-500 italic">No passive bonuses allocated yet.</span>`}</div>
      </div>

      <div class="text-[10px] text-stone-400 leading-relaxed space-y-1 px-1">
        <div><strong class="text-amber-300">Controls:</strong> Drag to pan • Scroll / pinch to zoom • Select a node to inspect • Use Awaken or Refund to confirm changes.</div>
        <div><strong class="text-rose-300">Heroic Legacy:</strong> Level 20 Hardcore heroes forge 1 to 8 Souls on retirement or death. Standard, Story and Hardcore heroes each spend the full shared budget on their own tree.</div>
      </div>
    `;

    const allocBtn = document.getElementById("btn-tree-alloc-node");
    if (allocBtn) {
      allocBtn.onclick = () => {
        if (view.bridge?.allocateNode?.(activeNode.id)) { renderHeaderAndInspector(); renderResults(); }
      };
    }
    const refBtn = document.getElementById("btn-tree-refund-node");
    if (refBtn) {
      refBtn.onclick = () => {
        if (view.bridge?.refundNode?.(activeNode.id)) { renderHeaderAndInspector(); renderResults(); }
      };
    }
  }

  function bindOnce() {
    if (bound) return;
    canvas = document.getElementById("heroic-tree-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    bound = true;

    const modal = document.getElementById("modal-heroic-tree");
    document.getElementById("close-heroic-tree")?.addEventListener("click", close);
    document.getElementById("btn-heroic-tree-zoom-in")?.addEventListener("click", () => {
      fitMode = false; cam.targetZoom = Math.min(1.85, cam.targetZoom * 1.25);
    });
    document.getElementById("btn-heroic-tree-zoom-out")?.addEventListener("click", () => {
      fitMode = false; cam.targetZoom = Math.max(0.045, cam.targetZoom * 0.8);
    });
    document.getElementById("btn-heroic-tree-center")?.addEventListener("click", () => {
      fitTree();
    });
    document.getElementById("btn-heroic-tree-reset")?.addEventListener("click", async () => {
      const view = getViewContext();
      if (view.readOnly || view.spent <= 0) return;
      const ok = await global.OAKHAVEN.Dialog.confirm({
        icon: "↺",
        title: "Reset Heroic Passive Tree?",
        message: `Reset all ${view.spent} allocated Heroic Nodes on ${view.hero?.name || "this hero"}?\n\nAll spent Heroic Souls will be refunded for this hero.`,
        confirmText: "↺ Reset Tree",
        cancelText: "Cancel",
        tone: "danger"
      });
      if (!ok) return;
      if (view.bridge?.resetTree?.()) { renderHeaderAndInspector(); renderResults(); }
    });
    document.getElementById("heroic-tree-search")?.addEventListener("input", (e) => {
      searchQuery = e.target.value || ""; renderResults();
    });
    const wingSelect = document.getElementById("heroic-tree-wing");
    for (const wing of getTree()?.WING_SPECS || []) {
      const option = document.createElement("option"); option.value=wing.id; option.textContent=getTree().WING_META[wing.id].name; wingSelect?.appendChild(option);
    }
    wingSelect?.addEventListener("change", e=>{wingFilter=e.target.value;renderResults();});
    document.getElementById("heroic-tree-results")?.addEventListener("change",e=>{if(e.target.value)focusNode(e.target.value);});
    document.getElementById("btn-heroic-tree-focus")?.addEventListener("click",()=>focusNode(selectedId));
    document.getElementById("btn-heroic-tree-details")?.addEventListener("click",e=>showDetails(e.currentTarget.getAttribute("aria-expanded")!=="true"));
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });

    canvas.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      const wPos = screenToWorld(e.clientX, e.clientY);
      const hit = findNodeAtWorld(wPos.x, wPos.y);
      if (hit) {
        selectedId = hit.id;
        hoveredId = null; showDetails(true); renderHeaderAndInspector(); renderResults();
      }
    });

    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      fitMode = false;
      const nextZoom = Math.max(0.045, Math.min(1.85, cam.targetZoom * factor));
      const before = screenToWorld(e.clientX, e.clientY);
      cam.targetZoom = nextZoom;
      cam.zoom = nextZoom;
      const after = screenToWorld(e.clientX, e.clientY);
      cam.x += (after.x - before.x);
      cam.y += (after.y - before.y);
    }, { passive: false });

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button === 2) return;
      canvas.setPointerCapture(e.pointerId);
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchStartZoom = cam.targetZoom;
        isDragging = false; didDrag = true; fitMode = false;
        return;
      }
      if(activePointers.size>1)return;
      isDragging = true;
      didDrag = false;
      dragStart = { x: e.clientX, y: e.clientY, camX: cam.x, camY: cam.y };
    });

    canvas.addEventListener("pointermove", (e) => {
      if (activePointers.has(e.pointerId)) {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      if (activePointers.size === 2 && pinchStartDist > 0) {
        const pts = Array.from(activePointers.values());
        const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        cam.targetZoom = Math.max(0.045, Math.min(1.85, pinchStartZoom * (d / pinchStartDist)));
        return;
      }
      if (isDragging) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        if (Math.hypot(dx, dy) > 5) { didDrag = true; fitMode = false; }
        if(didDrag){cam.x = dragStart.camX + dx / cam.zoom;cam.y = dragStart.camY + dy / cam.zoom;}
      } else {
        const wPos = screenToWorld(e.clientX, e.clientY);
        const hit = findNodeAtWorld(wPos.x, wPos.y);
        const nextHover = hit ? hit.id : null;
        if (nextHover !== hoveredId) {
          hoveredId = nextHover;
          canvas.style.cursor = hit ? "pointer" : "grab";
        }
      }
    });

    const endPointer = (e) => {
      activePointers.delete(e.pointerId);
      if (!activePointers.size) pinchStartDist = 0;
      if (!isDragging || activePointers.size) return;
      const wasClick = !didDrag;
      isDragging = false;
      if (wasClick && e.button === 0) {
        const wPos = screenToWorld(e.clientX, e.clientY);
        const hit = findNodeAtWorld(wPos.x, wPos.y);
        if (hit) {
          if (e.pointerType === "touch" && cam.zoom < 0.45) {
            focusNode(hit.id); renderResults();
          } else {
            selectedId = hit.id; hoveredId = null;
            showDetails(true); renderResults(); renderHeaderAndInspector();
          }
        }
      }
    };

    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", () => { isDragging = false; activePointers.clear(); });
    window.addEventListener("resize", () => { if (!modal?.classList.contains("hidden")) {resizeCanvas();if(fitMode)fitTree();} });
    if(typeof ResizeObserver!=="undefined")new ResizeObserver(()=>{if(!modal?.classList.contains("hidden")){resizeCanvas();if(fitMode)fitTree();}}).observe(canvas.parentElement);
    modal?.addEventListener("keydown",e=>{
      if(e.key==="Escape" && !document.querySelector("#modal-game-dialog:not(.hidden)")){e.stopPropagation();close();}
    });
  }

  function open() {
    bindOnce();
    const modal = document.getElementById("modal-heroic-tree");
    if (!modal) return;
    previousFocus = document.activeElement;
    modal.classList.remove("hidden");
    hoveredId = null; selectedId = "hc_origin"; searchQuery = ""; wingFilter = "";
    document.getElementById("heroic-tree-search").value = "";
    document.getElementById("heroic-tree-wing").value = "";
    showDetails(!window.matchMedia("(max-width:900px) and (orientation:portrait)").matches);
    resizeCanvas(); fitTree();
    renderHeaderAndInspector(); renderResults();
    document.getElementById("close-heroic-tree")?.focus();
    startLoop();
  }

  function close() {
    const modal = document.getElementById("modal-heroic-tree");
    if (modal) modal.classList.add("hidden");
    isDragging=false;didDrag=false;activePointers.clear();pinchStartDist=0;
    if(previousFocus?.isConnected)previousFocus.focus();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.HeroicTreeUI = {
    open,
    close,
    refresh: () => { renderHeaderAndInspector(); renderResults(); }
  };
})(window);
