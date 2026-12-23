/* ============================================================
   CHRONICLES OF OAKHAVEN — HEROIC PASSIVE TREE CANVAS UI
   Interactive Path-of-Exile-style pan & zoom constellation viewer.
   ============================================================ */
(function (global) {
  "use strict";

  const TIER_RADIUS = { origin: 30, small: 16, notable: 23, keystone: 31 };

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
      const r = (TIER_RADIUS[node.tier] || 16) + 8;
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
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(260, Math.floor(rect.height));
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
    bg.addColorStop(0, "#2f2117");
    bg.addColorStop(0.55, "#1b130d");
    bg.addColorStop(1, "#0e0906");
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
      ctx.font = "700 22px Cinzel, serif";
      ctx.fillStyle = meta ? meta.color : "#fbbf24";
      ctx.globalAlpha = 0.72;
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
        ctx.strokeStyle = "rgba(92, 76, 58, 0.55)";
        ctx.lineWidth = 2;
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
      const isMatch = q ? nodeMatchesSearch(node, q) : true;
      const r = TIER_RADIUS[node.tier] || 16;

      ctx.save();
      if (q && !isMatch && !isAlloc) ctx.globalAlpha = 0.25;

      // Selection / search ring
      if (q && isMatch) {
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
        ctx.strokeStyle = isAlloc ? meta.color : (isAvail ? "#fbbf24" : "#6b5742");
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
        ctx.strokeStyle = isAlloc ? meta.color : (isAvail ? "#f59e0b" : "#57493a");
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

      // Node Icon
      const fontSize = node.tier === "keystone" ? 22 : (node.tier === "notable" || node.tier === "origin" ? 19 : 14);
      ctx.font = `${fontSize}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isAlloc || isAvail ? "#ffffff" : "rgba(231,229,228,0.62)";
      ctx.fillText(node.icon || "✦", node.x, node.y + 1);

      // Node label when zoomed in enough
      if (cam.zoom >= 0.62 || node.tier === "keystone" || isHovered || isSelected) {
        ctx.font = `${node.tier === "keystone" ? "700 13px" : "600 11px"} Inter, sans-serif`;
        const lblY = node.y + r + 13;
        const tw = ctx.measureText(node.name).width;
        ctx.fillStyle = "rgba(12,10,9,0.82)";
        ctx.fillRect(node.x - tw / 2 - 5, lblY - 8, tw + 10, 16);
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
      soulsEl.textContent = view.readOnly
        ? `🔥 ${view.totalSouls} Shared Soul${view.totalSouls === 1 ? "" : "s"} (Read-Only Preview)`
        : `🔥 ${view.available} Available / ${view.totalSouls} Total Souls • ${view.spent} Allocated`;
    }
    if (heroTagEl) {
      heroTagEl.textContent = view.hero
        ? (view.isHardcoreHero
          ? `💀 ${view.hero.name} (Hardcore Lv.${view.hero.level || 1}) — Per-Hero Build`
          : `🛡️ ${view.hero.name} (Standard Lv.${view.hero.level || 1}) — Per-Hero Build (Shared Hardcore Souls)`)
        : "Hall of Legends Tree Preview (Load a Hero to Allocate)";
    }
    if (resetBtn) {
      resetBtn.disabled = view.readOnly || view.spent <= 0;
      resetBtn.classList.toggle("opacity-45", resetBtn.disabled);
    }

    const inspectorEl = document.getElementById("heroic-tree-inspector");
    if (!inspectorEl) return;

    const activeNode = tree.NODE_MAP[hoveredId] || tree.NODE_MAP[selectedId] || tree.NODE_MAP.hc_origin;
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
    const activeKeystones = Object.keys(treeTotals.keystones).map(id => tree.NODE_MAP[id]).filter(Boolean);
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

    inspectorEl.innerHTML = `
      <div class="p-3 rounded-xl bg-stone-950/90 border border-amber-700/40 space-y-2.5">
        <div class="flex items-start gap-2.5">
          <div class="w-10 h-10 rounded-xl bg-stone-900 border flex items-center justify-center text-xl shrink-0" style="border-color:${meta.color}">${activeNode.icon}</div>
          <div class="min-w-0">
            <div class="font-display font-bold text-sm text-amber-100 leading-tight">${activeNode.name}</div>
            <div class="flex items-center gap-1.5 mt-1 flex-wrap">
              <span class="px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase ${tierBadgeCls}">${activeNode.tier}</span>
              <span class="text-[10px] font-semibold" style="color:${meta.color}">${meta.name}</span>
            </div>
          </div>
        </div>
        ${bodyStatsHtml}
        ${actionHtml}
      </div>

      <div class="p-3 rounded-xl bg-stone-950/80 border border-stone-800 space-y-2 text-xs">
        <div class="font-display text-[11px] uppercase tracking-wider text-amber-300 font-bold">Active Tree Totals</div>
        ${activeKeystones.length ? `<div class="space-y-1">${activeKeystones.map(k => `<div class="px-2 py-1 rounded bg-amber-950/50 border border-amber-500/40 text-[11px] font-semibold text-amber-200">${k.icon} ${k.name}</div>`).join("")}</div>` : ""}
        <div class="flex flex-wrap gap-1">${statPills.length ? statPills.map(p => `<span class="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700 text-[10px] text-stone-200">${p}</span>`).join("") : `<span class="text-[11px] text-stone-500 italic">No passive bonuses allocated yet.</span>`}</div>
      </div>

      <div class="text-[10px] text-stone-400 leading-relaxed space-y-1 px-1">
        <div><strong class="text-amber-300">Controls:</strong> Drag to pan • Scroll / pinch to zoom • Click an amber node to awaken • Right-click a leaf node to refund.</div>
        <div><strong class="text-rose-300">Heroic Legacy:</strong> Only Lv. 20 Hardcore heroes forge Heroic Souls (+1 on Retire or Fall), while every hero (Standard &amp; Hardcore) saves their own independent passive tree!</div>
      </div>
    `;

    const allocBtn = document.getElementById("btn-tree-alloc-node");
    if (allocBtn) {
      allocBtn.onclick = () => {
        if (view.bridge?.allocateNode?.(activeNode.id)) renderHeaderAndInspector();
      };
    }
    const refBtn = document.getElementById("btn-tree-refund-node");
    if (refBtn) {
      refBtn.onclick = () => {
        if (view.bridge?.refundNode?.(activeNode.id)) renderHeaderAndInspector();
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
      cam.targetZoom = Math.min(1.85, cam.targetZoom * 1.25);
    });
    document.getElementById("btn-heroic-tree-zoom-out")?.addEventListener("click", () => {
      cam.targetZoom = Math.max(0.26, cam.targetZoom * 0.8);
    });
    document.getElementById("btn-heroic-tree-center")?.addEventListener("click", () => {
      cam.x = 0; cam.y = 0; cam.targetZoom = 0.44;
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
      view.bridge?.resetTree?.();
      renderHeaderAndInspector();
    });
    document.getElementById("heroic-tree-search")?.addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
    });
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });

    canvas.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      const wPos = screenToWorld(e.clientX, e.clientY);
      const hit = findNodeAtWorld(wPos.x, wPos.y);
      if (hit) {
        selectedId = hit.id;
        const view = getViewContext();
        if (!view.readOnly && view.tree?.canRefund(view.allocated, hit.id)) {
          view.bridge?.refundNode?.(hit.id);
        }
        renderHeaderAndInspector();
      }
    });

    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      const nextZoom = Math.max(0.26, Math.min(1.85, cam.targetZoom * factor));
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
        isDragging = false;
        return;
      }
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
        cam.targetZoom = Math.max(0.26, Math.min(1.85, pinchStartZoom * (d / pinchStartDist)));
        return;
      }
      if (isDragging) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        if (Math.hypot(dx, dy) > 5) didDrag = true;
        cam.x = dragStart.camX + dx / cam.zoom;
        cam.y = dragStart.camY + dy / cam.zoom;
      } else {
        const wPos = screenToWorld(e.clientX, e.clientY);
        const hit = findNodeAtWorld(wPos.x, wPos.y);
        const nextHover = hit ? hit.id : null;
        if (nextHover !== hoveredId) {
          hoveredId = nextHover;
          canvas.style.cursor = hit ? "pointer" : "grab";
          renderHeaderAndInspector();
        }
      }
    });

    const endPointer = (e) => {
      activePointers.delete(e.pointerId);
      if (!isDragging) return;
      const wasClick = !didDrag;
      isDragging = false;
      if (wasClick && e.button === 0) {
        const wPos = screenToWorld(e.clientX, e.clientY);
        const hit = findNodeAtWorld(wPos.x, wPos.y);
        if (hit) {
          const prevSelected = selectedId;
          selectedId = hit.id;
          const view = getViewContext();
          // On desktop mouse click (or second tap on touch), awaken allocatable nodes immediately!
          if (!view.readOnly && view.tree?.canAllocate(view.allocated, hit.id, view.available)) {
            if (e.pointerType !== "touch" || prevSelected === hit.id) {
              view.bridge?.allocateNode?.(hit.id);
            }
          }
          renderHeaderAndInspector();
        }
      }
    };

    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", () => { isDragging = false; activePointers.clear(); });
    window.addEventListener("resize", () => { if (!modal?.classList.contains("hidden")) resizeCanvas(); });
  }

  function open() {
    bindOnce();
    const modal = document.getElementById("modal-heroic-tree");
    if (!modal) return;
    modal.classList.remove("hidden");
    hoveredId = null;
    resizeCanvas();
    renderHeaderAndInspector();
    startLoop();
  }

  function close() {
    const modal = document.getElementById("modal-heroic-tree");
    if (modal) modal.classList.add("hidden");
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.HeroicTreeUI = {
    open,
    close,
    refresh: renderHeaderAndInspector
  };
})(window);
