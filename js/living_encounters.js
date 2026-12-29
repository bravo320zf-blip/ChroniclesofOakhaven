/* ============================================================
   CHRONICLES OF OAKHAVEN — LIVING WORLD ENCOUNTERS
   Replaces generic map sparkles with unique on-map scenes,
   animated campfires/actors, party-wide Survival checks,
   road-walking Traveling Merchants with live trading, and
   10-second Bandit-vs-Merchant road ambushes (3 outcomes).
   ============================================================ */
(function (global) {
  "use strict";

  const SPRITES = {};
  function getSprite(src) {
    if (!src || typeof Image === "undefined") return null;
    if (!SPRITES[src]) {
      const im = new Image();
      im._ready = false;
      im.onload = () => { im._ready = true; };
      im.onerror = () => { im._failed = true; };
      im.src = src;
      SPRITES[src] = im;
    }
    return SPRITES[src];
  }

  const CAMP_IMG = {
    fire: "images/camp/campfire_lit.png",
    ashes: "images/camp/campfire_ashes.png",
    tent: "images/camp/tent_basic.png",
    tentExp: "images/camp/tent_expedition.png",
    torch: "images/camp/torch_stake.png"
  };

  // All 63 sliced painterly 3x3 event prop sprites (images/events/*.png) with transparent alpha.
  // Baked-on-map POIs & sceneZones keep pure atmospheric FX via bakedOnMap: true.
  const EVENT_PROP_SPRITES = {
    // Batch 1 (18 sprites)
    merchant_cart: "images/events/merchant_cart.png",
    lantern_cart: "images/events/merchant_cart.png",
    cart: "images/events/cart.png",
    prison_wagon: "images/events/prison_wagon.png",
    chest: "images/events/chest.png",
    buried_box: "images/events/buried_box.png",
    smuggler_crates: "images/events/smuggler_crates.png",
    cauldron: "images/events/cauldron.png",
    tinker_bench: "images/events/tinker_bench.png",
    barrel: "images/events/barrel.png",
    shrine: "images/events/shrine.png",
    pilgrim_shrine: "images/events/shrine.png",
    wayshrine: "images/events/shrine.png",
    monolith: "images/events/monolith.png",
    mushrooms: "images/events/mushrooms.png",
    cage: "images/events/cage.png",
    scarecrow: "images/events/scarecrow.png",
    stump: "images/events/stump.png",
    hollow_tree: "images/events/stump.png",
    boat: "images/events/boat.png",
    well: "images/events/well.png",
    fountain: "images/events/well.png",
    wolf_feast: "images/events/wolf_feast.png",
    // Batch 2 — Sheet 3: Ambush Traps, Brigand Camps & Roadblocks (9 sprites)
    road_barricade: "images/events/road_barricade.png",
    bandit_loot: "images/events/bandit_loot.png",
    snare_net: "images/events/snare_net.png",
    battlefield_bonfire: "images/events/battlefield_bonfire.png",
    goblin_totem: "images/events/goblin_totem.png",
    bear_trap: "images/events/bear_trap.png",
    wanted_signpost: "images/events/wanted_signpost.png",
    burned_wagon: "images/events/burned_wagon.png",
    cultist_circle: "images/events/cultist_circle.png",
    // Batch 2 — Sheet 4: Arcane Rifts, Relics & Ley Anomalies (9 sprites)
    arcane_rift: "images/events/arcane_rift.png",
    ley_crystals: "images/events/ley_crystals.png",
    brass_astrolabe: "images/events/brass_astrolabe.png",
    stone_sundial: "images/events/stone_sundial.png",
    obsidian_stones: "images/events/obsidian_stones.png",
    wizard_satchel: "images/events/wizard_satchel.png",
    silver_mirror: "images/events/silver_mirror.png",
    ley_brazier: "images/events/ley_brazier.png",
    frost_chest: "images/events/frost_chest.png",
    // Batch 2 — Sheet 5: Woodland, Swamp & Beast Lairs (9 sprites)
    spider_web: "images/events/spider_web.png",
    bear_den: "images/events/bear_den.png",
    bog_pit: "images/events/bog_pit.png",
    hollow_log: "images/events/hollow_log.png",
    druid_circle: "images/events/druid_circle.png",
    griffon_nest: "images/events/griffon_nest.png",
    briar_sword: "images/events/briar_sword.png",
    witch_totem: "images/events/witch_totem.png",
    fairy_pool: "images/events/fairy_pool.png",
    // Batch 2 — Sheet 6: Coastal, Mountain & Frost Encounters (9 sprites)
    shipwreck_ribs: "images/events/shipwreck_ribs.png",
    treasure_dig: "images/events/treasure_dig.png",
    snow_sled: "images/events/snow_sled.png",
    fumarole_vent: "images/events/fumarole_vent.png",
    ore_cart: "images/events/ore_cart.png",
    coastal_brazier: "images/events/coastal_brazier.png",
    ice_shrine: "images/events/ice_shrine.png",
    driftwood_raft: "images/events/driftwood_raft.png",
    alpine_cairn: "images/events/alpine_cairn.png",
    // Batch 2 — Sheet 7: Travelers, Bards, Guilds & Townsfolk Props (9 sprites)
    bard_blanket: "images/events/bard_blanket.png",
    herb_rack: "images/events/herb_rack.png",
    smith_anvil: "images/events/smith_anvil.png",
    courier_satchel: "images/events/courier_satchel.png",
    tarot_rug: "images/events/tarot_rug.png",
    pilgrim_signpost: "images/events/pilgrim_signpost.png",
    noble_carriage: "images/events/noble_carriage.png",
    alembic_stand: "images/events/alembic_stand.png",
    ranger_target: "images/events/ranger_target.png"
  };

  // Canonical Nortaria biome eligibility for every event prop key
  const EVENT_PROP_BIOMES = {
    // Coastal & Harbor
    shipwreck_ribs: ["highland_moors", "mystic_reach"],
    treasure_dig: ["highland_moors", "mystic_reach"],
    coastal_brazier: ["highland_moors", "mystic_reach"],
    driftwood_raft: ["highland_moors", "mystic_reach"],
    boat: ["highland_moors", "mystic_reach", "shadowfen"],
    // Frostbound
    snow_sled: ["frostbound_marches"],
    ice_shrine: ["frostbound_marches"],
    frost_chest: ["frostbound_marches"],
    // Mountain & Frost
    alpine_cairn: ["ironreach", "frostbound_marches", "highland_moors"],
    ore_cart: ["ironreach", "ashlands"],
    // Volcanic / Ashlands
    fumarole_vent: ["ashlands"],
    // Swamp / Bog
    bog_pit: ["shadowfen"],
    witch_totem: ["shadowfen", "sylvan_canopy"],
    // Woodland / Fey
    spider_web: ["emerald_heartland", "sylvan_canopy", "shadowfen"],
    bear_den: ["emerald_heartland", "sylvan_canopy", "highland_moors"],
    hollow_log: ["emerald_heartland", "sylvan_canopy", "shadowfen"],
    druid_circle: ["emerald_heartland", "sylvan_canopy"],
    griffon_nest: ["sylvan_canopy", "highland_moors", "ironreach"],
    briar_sword: ["emerald_heartland", "sylvan_canopy", "shadowfen"],
    fairy_pool: ["emerald_heartland", "sylvan_canopy"],
    mushrooms: ["emerald_heartland", "sylvan_canopy", "shadowfen"],
    stump: ["emerald_heartland", "sylvan_canopy", "shadowfen"],
    hollow_tree: ["emerald_heartland", "sylvan_canopy", "shadowfen"],
    // Arcane / Ley
    arcane_rift: ["mystic_reach", "highland_moors", "ironreach", "ashlands"],
    ley_crystals: ["mystic_reach", "highland_moors", "ironreach", "ashlands"],
    brass_astrolabe: ["mystic_reach", "highland_moors", "ironreach", "ashlands"],
    stone_sundial: ["mystic_reach", "highland_moors", "emerald_heartland"],
    obsidian_stones: ["mystic_reach", "highland_moors", "ironreach", "ashlands"],
    wizard_satchel: ["mystic_reach", "highland_moors", "ironreach", "ashlands"],
    silver_mirror: ["mystic_reach", "sylvan_canopy"],
    ley_brazier: ["mystic_reach", "highland_moors", "ironreach", "ashlands"],
    monolith: ["mystic_reach", "highland_moors", "ironreach", "ashlands"],
    // Universal roads, camps & travelers
    road_barricade: ["all"],
    bandit_loot: ["all"],
    snare_net: ["all"],
    battlefield_bonfire: ["all"],
    goblin_totem: ["all"],
    bear_trap: ["all"],
    wanted_signpost: ["all"],
    burned_wagon: ["all"],
    cultist_circle: ["all"],
    bard_blanket: ["all"],
    herb_rack: ["all"],
    smith_anvil: ["all"],
    courier_satchel: ["all"],
    tarot_rug: ["all"],
    pilgrim_signpost: ["all"],
    noble_carriage: ["all"],
    alembic_stand: ["all"],
    ranger_target: ["all"],
    merchant_cart: ["all"],
    lantern_cart: ["all"],
    cart: ["all"],
    prison_wagon: ["all"],
    chest: ["all"],
    buried_box: ["all"],
    smuggler_crates: ["all"],
    cauldron: ["all"],
    tinker_bench: ["all"],
    barrel: ["all"],
    shrine: ["all"],
    pilgrim_shrine: ["all"],
    wayshrine: ["all"],
    cage: ["all"],
    scarecrow: ["all"],
    well: ["all"],
    fountain: ["all"],
    wolf_feast: ["all"]
  };

  function drawSpriteWithShadow(ctx, src, px, py, w, h) {
    const im = src ? getSprite(src) : null;
    if (!im || !im._ready) return false;
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.34)";
    ctx.beginPath();
    ctx.ellipse(px, py + h * 0.34, w * 0.42, h * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
    const ratio = im.naturalWidth / im.naturalHeight;
    if(Number.isFinite(ratio) && ratio>0) {
      const fitW=Math.min(w,h*ratio),fitH=Math.min(h,w/ratio);
      ctx.drawImage(im, px-fitW*.5, py-fitH*.5, fitW, fitH);
    } else ctx.drawImage(im, px-w*.5, py-h*.5, w,h);
    ctx.restore();
    return true;
  }

  // The intact chassis faces right. Wreck sprites belong to stationary scenes.
  const ROAD_CART = "images/events/traveling_merchant_cart.png";
  const vehicles = {
    traveling_circus: { length: 2.56, body: "circus" },
    prison_escort: { length: 2.46, body: "cage" },
    escaped_prison_wagon: { length: 2.46, body: "cage" },
    passing_wake: { length: 2.38, body: "hearse" },
    passing_hearth: { length: 1.96, body: "oven" },
    passing_toll: { length: 1.96, body: "gate" },
    passing_keys: { length: 2.08, body: "coffin" }
  };
  const merchantWagon = { length: 2.28 };
  const animalRadii = {
    passing_boar: .49, passing_hound: .4, passing_brood: .51, passing_stag: .54,
    passing_crown: .33, passing_venom: .3, passing_hawk: .31, passing_croc: .56, passing_fox: .34
  };
  function vehicle(enc) {
    if (enc.propType === "foot") return null;
    return vehicles[enc.entry.id] || merchantWagon;
  }

  function hitchCart(m, enc, firstStep) {
    const cart = vehicle(enc);
    if (!cart) return;
    const dx = firstStep.x - m.rx, dy = firstStep.y - m.ry;
    const scale = (cart.length / 2 + .25) / (Math.hypot(dx, dy) || 1);
    m.cartX = m.rx - dx * scale;
    m.cartY = m.ry - dy * scale;
  }

  function towCart(m, enc) {
    const cart = vehicle(enc);
    if (!cart) return;
    const dx = m.rx - m.cartX, dy = m.ry - m.cartY;
    const dist = Math.hypot(dx, dy);
    if (!dist) return;
    const trail = cart.length / 2 + .25;
    m.cartTravel = (m.cartTravel || 0) + Math.abs(dist - trail);
    m.cartX = m.rx - dx * trail / dist;
    m.cartY = m.ry - dy * trail / dist;
  }

  // Draw fittings in the wagon's own coordinates (488 x 244), including
  // the wheels and the bunting, so nothing drifts sideways around corners.
  function drawFittings(ctx, enc, cart, ts, angle) {
    const box = (x,y,w,h,color) => {
      ctx.fillStyle = color;
      ctx.fillRect(x,y,w,h);
    };
    function panel(points, color, edge, width = 4) {
      ctx.beginPath();
      ctx.moveTo(points[0], points[1]);
      for (let i=2;i<points.length;i+=2) ctx.lineTo(points[i],points[i+1]);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      if (edge) {
        ctx.strokeStyle = edge;
        ctx.lineWidth = width;
        ctx.stroke();
      }
    }
    const m = enc.merchantActor;
    const rolling = enc.phase === "walking" && m.isMoving && !enc.merchantStopped;
    const travel = m.cartTravel || 0;
    const gold = "#efbf60", dark = "#352018";
    const roof = [23,122,42,45,295,45,295,201,42,201];
    const broken = enc.entry.id === "escaped_prison_wagon" && enc.phase !== "walking";
    for (const side of [-1,1]) {
      const y = 122 + side * 90;
      // Tire highlights cycle with ground distance, never with idle time.
      for (let i=0;i<6;i++) {
        const x = 87 + (i*22 + 132 - (travel*188)%132)%132;
        box(x,y-4,5,8,"rgba(207,177,129,.62)");
      }
      if (rolling) {
        for (let i=0;i<3;i++) {
          const p = (travel*1.65+i/3)%1;
          ctx.fillStyle = "rgba(231,198,144," + .34*(1-p) + ")";
          ctx.beginPath();
          ctx.arc(89-p*89,y+side*p*17,6+p*15,0,Math.PI*2);
          ctx.fill();
        }
      }
    }
    if (!cart.body) return;
    if (cart.body === "circus") {
      // Leave the original canvas folds visible through the dyed stripes.
      for (let i=0;i<5;i++) {
        const x = 51+i*51;
        const tint = i%2 ? "rgba(4,95,101,.80)" : "rgba(166,13,40,.82)";
        panel([x,51,x+30,51,x+19,122,x+30,193,x,193,x-12,122],tint,"#f1c66e",3);
      }
      for (const side of [-1,1]) {
        const y = 122 + side*65;
        box(42,y-3,249,6,gold);
        for (let i=0;i<6;i++) {
          const x = 45+i*41;
          const sway = Math.sin(ts*.005+i+side)*6 - (rolling ? 12 : 0);
          panel([x,y,x+38,y,x+19+sway,y+side*35],["#b71e38","#faba34","#127f80"][i%3],dark,2);
        }
      }
      ctx.beginPath();
      ctx.arc(157,122,45,0,Math.PI*2);
      ctx.fillStyle="#203449"; ctx.fill();
      ctx.strokeStyle=gold; ctx.lineWidth=6; ctx.stroke();
      panel([157,85,168,110,195,110,174,128,181,154,157,139,133,154,140,128,119,110,146,110],gold,"#af622a",3);
    } else if (cart.body === "cage") {
      panel(roof,"#272729","#151416",9);
      for (let y=56;y<195;y+=23) box(46,y,241,18,"#624331");
      if (!broken) {
        ctx.save();
        ctx.translate(157,122);
        ctx.rotate(-angle);
        drawMiniToken(ctx,0,0,61,{img:"images/tokens/human_rogue.png"},ts);
        ctx.restore();
      }
      for (let x=48;x<=292;x+=40) {
        if (broken && x>90 && x<220) continue;
        box(x-6,48,14,148,"#19181a");
        box(x-3,48,6,148,"#969595");
      }
      for (const y of [45,183]) {
        box(39,y,263,18,"#42434a");
        box(39,y,263,4,"#b4aba0");
        for (let x=46;x<=290;x+=40) box(x,y+6,7,7,gold);
      }
    } else {
      const hearse = cart.body === "hearse";
      panel(roof,hearse ? "#211e2a" : "#563622",dark,7);
      if (hearse || cart.body === "coffin") {
        panel([48,84,212,61,270,88,270,156,212,183,48,160],hearse ? "#352c43" : "#855032",gold,6);
        box(95,117,131,10,gold);
        box(186,86,10,72,gold);
      } else if (cart.body === "gate") {
        for(let x=56;x<290;x+=35) box(x,58,28,128,"#216361");
        for(const y of [70,155]) {
          box(41,y,254,21,"#f1d191");
          for(let x=45;x<280;x+=48) panel([x,y,x+24,y,x+36,y+21,x+12,y+21],"#9e3020");
        }
      } else if (cart.body === "oven") {
        box(54,53,222,138,"#242328");
        for(let y=63;y<185;y+=32) for(let x=62;x<265;x+=52) box(x,y,47,27,"#9c5030");
        ctx.beginPath(); ctx.arc(135,122,52,0,Math.PI*2);
        ctx.fillStyle="#191719";ctx.fill();ctx.strokeStyle="#77726c";ctx.lineWidth=10;ctx.stroke();
        ctx.fillStyle="#ff862e";ctx.beginPath();ctx.arc(135,122,26+4*Math.sin(ts*.01),0,Math.PI*2);ctx.fill();
        for(let i=0;i<4;i++) {
          const p=(ts*.0006+i/4)%1;
          ctx.fillStyle="rgba(213,206,191,"+.55*(1-p)+")";
          ctx.beginPath();ctx.arc(135-p*148,122+Math.sin(p*6)*18,14+p*32,0,Math.PI*2);ctx.fill();
        }
      }
    }
  }

  function drawRoadCart(ctx, enc, cx, cy, mx, my, u, ts) {
    const cart = vehicle(enc);
    if (!cart) return;
    const im = getSprite(ROAD_CART);
    if (!im?._ready) return;
    const length = u * cart.length;
    const angle = Math.atan2(my - cy, mx - cx);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.save();
    ctx.shadowColor = "rgba(33, 19, 7, 0.52)";
    ctx.shadowBlur = u * 0.075;
    ctx.shadowOffsetY = u * 0.055;
    ctx.drawImage(im, -length / 2, -length / 4, length, length / 2);
    ctx.restore();
    ctx.translate(-length / 2, -length / 4);
    ctx.scale(length/488,length/488);
    drawFittings(ctx,enc,cart,ts,angle);
    ctx.restore();
  }

  // Preload lightweight camp & event prop sprites in browser
  if (typeof Image !== "undefined") {
    getSprite(ROAD_CART);
    getSprite("images/tokens/human_rogue.png");
    Object.values(CAMP_IMG).forEach(getSprite);
    Object.values(EVENT_PROP_SPRITES).forEach(getSprite);
  }

  // Classify any Massive Wilderness POI or world-graph sceneZone into a unique on-map scene
  function inferPropTypeForPoi(obj) {
    if (!obj) return { propType: "cairn", isHostileCamp: false, hasCampfire: false };
    const text = `${obj.id || ""} ${obj.title || ""} ${obj.label || ""} ${obj.icon || ""}`.toLowerCase();
    const hasEnemy = !!obj.enemy;
    let propType = "cairn";
    let hasCampfire = false;
    let isHostileCamp = false;
    let actors = null;

    if (/bandit camp|outlaw|raider|smuggler|cutthroat|brigand|watch camp/.test(text)) {
      propType = /smuggler|alcove/.test(text) ? "smuggler_crates" : "bandit_camp";
      hasCampfire = /camp|fire|🔥/.test(text);
      isHostileCamp = hasEnemy;
      actors = hasEnemy ? [
        { name: obj.enemy?.name || "Outlaw Chief", img: "images/monsters/encounters/vane.webp", icon: "🗡️", isLeader: true },
        { name: "Lookout", img: "images/monsters/encounters/goblin_chief.webp", icon: "🏹", isLeader: false },
        { name: "Scout", img: "images/monsters/encounters/vane.webp", icon: "🔪", isLeader: false }
      ] : null;
    } else if (/tinker|clockwork|anvil|forge|workbench/.test(text)) {
      propType = "tinker_bench";
      isHostileCamp = hasEnemy;
    } else if (/minstrel|bard|lute|harp|ballad|melody/.test(text)) {
      propType = "minstrel_camp";
      hasCampfire = true;
    } else if (/camp|hearth|fire|🔥/.test(text)) {
      propType = "campfire";
      hasCampfire = true;
      isHostileCamp = hasEnemy;
    } else if (/rowboat|boat|skiff|ferry|pier|dock|driftwood|anchor|🚣|⚓/.test(text)) {
      propType = "boat";
      isHostileCamp = hasEnemy;
    } else if (/watermill|mill|gear|cog|wheel|⚙️/.test(text)) {
      propType = "watermill";
      isHostileCamp = hasEnemy;
    } else if (/tollhouse|bridge|viaduct|gate|arch|🌉|🏛/.test(text)) {
      propType = /bridge|viaduct|🌉/.test(text) ? "bridge" : "tollhouse";
      isHostileCamp = hasEnemy;
    } else if (/fountain|spring|well|fishpond|lotus|pool|⛲|🪷/.test(text)) {
      propType = "fountain";
    } else if (/crypt|barrow|tomb|stair|postern|niche|grave|bone|🕯|🗝/.test(text)) {
      propType = /crypt|stair|postern|barrow/.test(text) ? "crypt_stairs" : "cairn";
      isHostileCamp = hasEnemy;
    } else if (/bell|watch-bell|tower|spire|🔔/.test(text)) {
      propType = "bell";
      isHostileCamp = hasEnemy;
    } else if (/shrine|wayshrine|altar|oath-stone|saint|statue|prayer|⛩/.test(text)) {
      propType = "shrine";
    } else if (/obelisk|monolith|ley|rune|standing stone|crystal/.test(text)) {
      propType = "monolith";
    } else if (/mushroom|fung|spore|orchid|herb|grove|fairy|🍄/.test(text)) {
      propType = "mushrooms";
    } else if (/cauldron|alchem|brew|kettle|potion|🧪/.test(text)) {
      propType = "cauldron";
    } else if (/cart|wagon|caravan|merchant|peddler|🛒/.test(text)) {
      propType = "merchant_cart";
    } else if (/cage|prison|shackle/.test(text)) {
      propType = "cage";
    } else if (/chest|crate|barrel|cache|alcove|box|stash|📦/.test(text)) {
      propType = /barrel/.test(text) ? "barrel" : "chest";
    } else if (/scarecrow/.test(text)) {
      propType = "scarecrow";
    } else if (/wolf|hound|beast|den|carcass|feast|🐺/.test(text)) {
      propType = "wolf_feast";
      isHostileCamp = hasEnemy;
      actors = hasEnemy ? [
        { name: obj.enemy?.name || "Alpha Wolf", img: "images/monsters/encounters/frostfang.webp", icon: "🐺", isLeader: true },
        { name: "Pack Runner", img: "images/monsters/encounters/frostfang.webp", icon: "🐺", isLeader: false }
      ] : null;
    } else if (hasEnemy) {
      propType = "cairn";
      isHostileCamp = true;
      actors = [
        { name: obj.enemy?.name || "Warden", img: "images/monsters/encounters/vane.webp", icon: "⚔️", isLeader: true },
        { name: "Sentinel", img: "images/monsters/encounters/goblin_chief.webp", icon: "🛡️", isLeader: false }
      ];
    }

    return {
      propType,
      hasCampfire,
      isHostileCamp,
      survivalDc: obj.dc || 12,
      actors
    };
  }

  function drawMiniToken(ctx, ax, ay, rad, opts, ts) {
    const bob = opts.isMoving ? -Math.abs(Math.sin(opts.walkCycle || ts * 0.012)) * 2.4 : Math.sin(ts * 0.003 + (opts.seed || 0)) * 0.9;
    ctx.save();
    if (opts.downed) {
      ctx.globalAlpha = 0.65;
      ctx.translate(ax, ay + rad * 0.25);
      ctx.rotate(1.15);
      ctx.translate(-ax, -(ay + rad * 0.25));
    }
    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.48)";
    ctx.beginPath();
    ctx.ellipse(ax, ay + rad * 0.68, rad * 0.86, rad * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();

    const im = opts.img ? getSprite(opts.img) : null;
    if (im && im._ready) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(ax, ay + bob, rad, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(im, ax - rad, ay + bob - rad, rad * 2, rad * 2);
      ctx.restore();
    } else {
      ctx.fillStyle = opts.bg || (opts.friendly ? "#1e3a5f" : "#7f1d1d");
      ctx.beginPath();
      ctx.arc(ax, ay + bob, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = `${Math.max(10, Math.round(rad * 1.1))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(opts.icon || (opts.friendly ? "🧑" : "🗡️"), ax, ay + bob + 1);
    }

    ctx.strokeStyle = opts.ring || (opts.friendly ? "#38bdf8" : (opts.isLeader ? "#fbbf24" : "#ef4444"));
    ctx.lineWidth = opts.isLeader ? 2.6 : 2.0;
    ctx.beginPath();
    ctx.arc(ax, ay + bob, rad, 0, Math.PI * 2);
    ctx.stroke();

    if (opts.isLeader && !opts.downed && !opts.hideBadge) {
      ctx.font = `${Math.max(9, Math.round(rad * 0.68))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(opts.friendly ? "🛒" : "👑", ax, ay + bob - rad - 3);
    }
    ctx.restore();
  }

  function drawFireGlowAndEmbers(ctx, px, py, u, ts, scale = 1) {
    const fl = 0.88 + 0.12 * Math.sin(ts * 0.011) + 0.05 * Math.sin(ts * 0.027);
    const gr = u * 1.45 * scale * fl;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const g = ctx.createRadialGradient(px, py, u * 0.06, px, py, gr);
    g.addColorStop(0, `rgba(255, 224, 130, ${(0.52 * fl).toFixed(3)})`);
    g.addColorStop(0.45, `rgba(249, 115, 22, ${(0.24 * fl).toFixed(3)})`);
    g.addColorStop(1, "rgba(249, 115, 22, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, gr, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Rising embers
    ctx.save();
    for (let i = 0; i < 4; i++) {
      const p = ((ts * 0.0007 + i * 0.25) % 1);
      const ex = px + Math.sin(ts * 0.004 + i * 2.1) * u * 0.22;
      const ey = py - p * u * 0.9 * scale;
      ctx.fillStyle = `rgba(253, 224, 71, ${((1 - p) * 0.85).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(1.2, u * 0.036 * (1 - p * 0.5)), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLivingProp(ctx, px, py, u, propType, ts, pulse, opts) {
    const o = opts || {};
    ctx.save();
    const pt = String(propType || "cairn");
    const baked = !!o.bakedOnMap;
    const customSrc = (!baked && EVENT_PROP_SPRITES[pt]) || null;

    if (pt === "bandit_camp" || pt === "goblin_camp" || pt === "raider_camp" || pt === "campfire" || pt === "npc_campfire" || pt === "bounty_camp") {
      // Only draw painted camp sprites — never flat vector triangles or circles
      if (pt !== "campfire" && !baked) {
        const tentIm = getSprite(pt === "bounty_camp" ? CAMP_IMG.tentExp : CAMP_IMG.tent);
        if (tentIm && tentIm._ready) {
          const tw = u * 0.96, th = u * 0.82;
          ctx.drawImage(tentIm, px - u * 0.95, py - u * 0.68, tw, th);
        }
      }
      drawFireGlowAndEmbers(ctx, px, py, u, ts, baked ? 0.85 : 1.0);
      if (!baked) {
        const fireIm = getSprite(CAMP_IMG.fire);
        if (fireIm && fireIm._ready) {
          const fw = u * 0.78, fh = u * 0.78;
          ctx.drawImage(fireIm, px - fw * 0.5, py - fh * 0.54, fw, fh);
        }
      }
    } else if (pt === "minstrel_camp") {
      drawFireGlowAndEmbers(ctx, px, py, u, ts, baked ? 0.82 : 0.94);
      if (!baked) {
        const fireIm = getSprite(CAMP_IMG.fire);
        if (fireIm && fireIm._ready) {
          const fw = u * 0.72, fh = u * 0.72;
          ctx.drawImage(fireIm, px - fw * 0.5, py - fh * 0.52, fw, fh);
        }
      }
      // Gently rising golden musical notes
      ctx.save();
      ctx.font = `700 ${Math.max(10, Math.round(u * 0.34))}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < 3; i++) {
        const p = ((ts * 0.00048 + i * 0.33) % 1);
        const nx = px + Math.sin(ts * 0.003 + i * 2.4) * u * 0.28 + (i - 1) * u * 0.14;
        const ny = py - u * 0.15 - p * u * 0.95;
        ctx.fillStyle = `rgba(254, 240, 138, ${((1 - p) * 0.88).toFixed(2)})`;
        ctx.fillText(i % 2 === 0 ? "♪" : "♫", nx, ny);
      }
      ctx.restore();
    } else if (pt === "crypt_stairs" || pt === "cairn") {
      // Subterranean emerald-amber glow + drifting mist wisps rising from the depths
      const br = 0.78 + 0.22 * Math.sin(ts * 0.0028);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const glow = ctx.createRadialGradient(px, py, u * 0.05, px, py, u * (1.2 + 0.2 * pulse));
      glow.addColorStop(0, `rgba(110, 231, 183, ${(0.34 * br).toFixed(3)})`);
      glow.addColorStop(0.42, `rgba(251, 191, 36, ${(0.18 * br).toFixed(3)})`);
      glow.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Curling translucent mist wisps
      for (let i = 0; i < 3; i++) {
        const p = ((ts * 0.00028 + i * 0.33) % 1);
        const mx = px + Math.sin(ts * 0.0014 + i * 2.1) * u * 0.32;
        const my = py + u * 0.1 - p * u * 0.88;
        const alpha = Math.sin(p * Math.PI) * 0.28;
        const mg = ctx.createRadialGradient(mx, my, 1, mx, my, u * (0.28 + p * 0.22));
        mg.addColorStop(0, `rgba(209, 250, 229, ${alpha.toFixed(3)})`);
        mg.addColorStop(1, "rgba(209, 250, 229, 0)");
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, u * (0.28 + p * 0.22), 0, Math.PI * 2);
        ctx.fill();
      }
      // Rising crypt-dust motes
      for (let i = 0; i < 4; i++) {
        const p = ((ts * 0.00042 + i * 0.25) % 1);
        const ex = px + Math.cos(ts * 0.0021 + i * 1.7) * u * 0.34;
        const ey = py + u * 0.15 - p * u * 0.92;
        ctx.fillStyle = `rgba(167, 243, 208, ${(Math.sin(p * Math.PI) * 0.72).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, Math.max(1.2, u * 0.032), 0, Math.PI * 2);
        ctx.fill();
      }
      if (!baked) {
        if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.0, u * 1.0);
        else {
          const torchIm = getSprite(CAMP_IMG.torch);
          if (torchIm && torchIm._ready) {
            ctx.drawImage(torchIm, px + u * 0.18, py - u * 0.48, u * 0.34, u * 0.56);
            drawFireGlowAndEmbers(ctx, px + u * 0.34, py - u * 0.22, u * 0.46, ts, 0.45);
          }
        }
      }
    } else if (pt === "merchant_cart" || pt === "lantern_cart" || pt === "cart" || pt === "prison_wagon") {
      // Draw painted cart sprite if sliced, otherwise pure swaying warm lantern aura + soft dust motes
      if (customSrc && drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.15, u * 0.92)) {
        const sw = Math.sin(ts * 0.005) * u * 0.04;
        drawFireGlowAndEmbers(ctx, px + u * 0.32 + sw, py - u * 0.08, u * 0.45, ts, 0.42);
      } else {
        const sw = Math.sin(ts * 0.0045) * u * 0.08;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const lg = ctx.createRadialGradient(px + sw, py, u * 0.04, px + sw, py, u * (0.78 + 0.1 * pulse));
        const col = pt === "prison_wagon" ? "248, 180, 120" : "253, 224, 71";
        lg.addColorStop(0, `rgba(${col}, ${(0.42 + 0.14 * pulse).toFixed(3)})`);
        lg.addColorStop(0.5, `rgba(245, 158, 11, ${(0.18 + 0.06 * pulse).toFixed(3)})`);
        lg.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(px + sw, py, u * 0.88, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        for (let i = 0; i < 3; i++) {
          const p = ((ts * 0.0005 + i * 0.33) % 1);
          const dx = px + Math.sin(ts * 0.003 + i * 2.1) * u * 0.25;
          const dy = py + u * 0.12 - p * u * 0.42;
          ctx.fillStyle = `rgba(254, 243, 199, ${(Math.sin(p * Math.PI) * 0.55).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(dx, dy, Math.max(1.2, u * 0.032 * (1 - p * 0.4)), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pt === "cauldron") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.92, u * 0.92);
      drawFireGlowAndEmbers(ctx, px, py + u * 0.12, u * 0.58, ts, 0.55);
      // Rising emerald alchemical vapor wisps & popping steam bubbles
      for (let i = 0; i < 3; i++) {
        const p = ((ts * 0.00045 + i * 0.33) % 1);
        const vx = px + Math.sin(ts * 0.002 + i * 2.2) * u * 0.2;
        const vy = py - p * u * 0.78;
        const alpha = Math.sin(p * Math.PI) * 0.32;
        const vg = ctx.createRadialGradient(vx, vy, 1, vx, vy, u * (0.2 + p * 0.18));
        vg.addColorStop(0, `rgba(110, 231, 183, ${alpha.toFixed(3)})`);
        vg.addColorStop(1, "rgba(52, 211, 153, 0)");
        ctx.fillStyle = vg;
        ctx.beginPath();
        ctx.arc(vx, vy, u * (0.2 + p * 0.18), 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 3; i++) {
        const bp = ((ts * 0.0008 + i * 0.33) % 1);
        ctx.strokeStyle = `rgba(167, 243, 208, ${((1 - bp) * 0.7).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(px + (i - 1) * u * 0.12, py - u * 0.06 - bp * u * 0.42, u * (0.035 + bp * 0.045), 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (pt === "shrine" || pt === "pilgrim_shrine" || pt === "wayshrine") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.95, u * 0.95);
      // Warm breathing golden sunbeam & candle halo
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const sg = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * (1.0 + 0.14 * pulse));
      sg.addColorStop(0, `rgba(254, 240, 138, ${(0.44 + 0.14 * pulse).toFixed(3)})`);
      sg.addColorStop(0.5, "rgba(251, 191, 36, 0.16)");
      sg.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let i = 0; i < 4; i++) {
        const p = ((ts * 0.00038 + i * 0.25) % 1);
        const mx = px + Math.sin(ts * 0.002 + i * 1.8) * u * 0.26;
        const my = py + u * 0.12 - p * u * 0.85;
        ctx.fillStyle = `rgba(254, 249, 195, ${(Math.sin(p * Math.PI) * 0.82).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, Math.max(1.3, u * 0.036), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "monolith") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.95, u * 1.05);
      // Subtle pulsing arcane cyan shimmer + orbiting rune-sparks
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const mg = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * (1.05 + 0.15 * pulse));
      mg.addColorStop(0, `rgba(125, 211, 252, ${(0.38 + 0.16 * pulse).toFixed(3)})`);
      mg.addColorStop(0.48, "rgba(56, 189, 248, 0.16)");
      mg.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let i = 0; i < 3; i++) {
        const a = ts * 0.0018 + (i * Math.PI * 2) / 3;
        const rx = px + Math.cos(a) * u * 0.36;
        const ry = py + Math.sin(a) * u * 0.2 - Math.abs(Math.sin(a * 0.7)) * u * 0.25;
        ctx.fillStyle = `rgba(186, 230, 253, ${(0.65 + 0.3 * Math.sin(ts * 0.006 + i)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(rx, ry, Math.max(1.5, u * 0.04), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "mushrooms") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.92, u * 0.92);
      // Bioluminescent teal ground glow + gently drifting spore motes
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const fg = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * (0.85 + 0.12 * pulse));
      fg.addColorStop(0, `rgba(94, 234, 212, ${(0.34 + 0.12 * pulse).toFixed(3)})`);
      fg.addColorStop(1, "rgba(45, 212, 191, 0)");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.95, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let i = 0; i < 5; i++) {
        const p = ((ts * 0.00032 + i * 0.2) % 1);
        const sx = px + Math.sin(ts * 0.0018 + i * 1.6) * u * 0.42;
        const sy = py + u * 0.16 - p * u * 0.72;
        ctx.fillStyle = `rgba(153, 246, 228, ${(Math.sin(p * Math.PI) * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(1.3, u * 0.032), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "boat" || pt === "fountain" || pt === "well") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.0, u * 0.88);
      // Staggered translucent expanding water ripples + sunlit glints
      for (let i = 0; i < 2; i++) {
        const rp = ((ts * 0.00048 + i * 0.5) % 1);
        ctx.strokeStyle = `rgba(224, 242, 254, ${((1 - rp) * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(px, py, u * (0.14 + rp * 0.46), u * (0.1 + rp * 0.34), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 3; i++) {
        const gp = Math.sin(ts * 0.005 + i * 2.2);
        if (gp > 0.4) {
          ctx.fillStyle = `rgba(240, 249, 255, ${((gp - 0.4) * 1.3).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px + Math.cos(i * 2.4) * u * 0.22, py + Math.sin(i * 2.4) * u * 0.16, Math.max(1.2, u * 0.03), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pt === "tinker_bench") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.0, u * 0.88);
      // Warm golden oil-lamp glow + occasional tiny brass/forge sparks
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const lg = ctx.createRadialGradient(px, py - u * 0.06, u * 0.04, px, py - u * 0.06, u * (0.78 + 0.12 * pulse));
      lg.addColorStop(0, `rgba(254, 240, 138, ${(0.46 + 0.14 * pulse).toFixed(3)})`);
      lg.addColorStop(0.5, "rgba(245, 158, 11, 0.2)");
      lg.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(px, py - u * 0.06, u * 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let i = 0; i < 3; i++) {
        const p = ((ts * 0.00095 + i * 0.33) % 1);
        const ex = px + Math.cos(ts * 0.004 + i * 2.1) * u * 0.28;
        const ey = py - p * u * 0.48;
        ctx.fillStyle = `rgba(253, 224, 71, ${((1 - p) * 0.9).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, Math.max(1.2, u * 0.032), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "smuggler_crates") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.0, u * 0.9);
      // Double-blink shutter-lantern signal glow + subtle amber dust motes
      const cyc = (ts % 2800);
      const sig = (cyc < 360 || (cyc > 520 && cyc < 860)) ? 1.0 : 0.35;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const lg = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * (0.85 * sig + 0.3));
      lg.addColorStop(0, `rgba(251, 191, 36, ${(0.52 * sig).toFixed(3)})`);
      lg.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (pt === "wolf_feast") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.96, u * 0.86);
      // Subtle dark-crimson ground mist + swirling ash/fly motes
      const mg = ctx.createRadialGradient(px, py, u * 0.05, px, py, u * 0.72);
      mg.addColorStop(0, `rgba(127, 29, 29, ${(0.28 + 0.08 * pulse).toFixed(3)})`);
      mg.addColorStop(1, "rgba(127, 29, 29, 0)");
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.72, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        const a = ts * 0.0032 + i * 1.6;
        const fx = px + Math.cos(a) * u * (0.24 + (i % 2) * 0.12);
        const fy = py + Math.sin(a * 1.4) * u * 0.18;
        ctx.fillStyle = "rgba(28, 25, 23, 0.7)";
        ctx.beginPath();
        ctx.arc(fx, fy, Math.max(1.2, u * 0.025), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "bell" || pt === "watermill" || pt === "bridge" || pt === "tollhouse") {
      // Gentle lantern warmth + drifting breeze mist over the painted structure
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const lg = ctx.createRadialGradient(px, py, u * 0.06, px, py, u * (0.95 + 0.1 * pulse));
      lg.addColorStop(0, `rgba(253, 224, 71, ${(0.26 + 0.1 * pulse).toFixed(3)})`);
      lg.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let i = 0; i < 2; i++) {
        const p = ((ts * 0.00028 + i * 0.5) % 1);
        const mx = px - u * 0.45 + p * u * 0.9;
        const my = py + Math.sin(p * Math.PI * 2 + i) * u * 0.16;
        ctx.fillStyle = `rgba(254, 249, 195, ${(Math.sin(p * Math.PI) * 0.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, Math.max(1.2, u * 0.028), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "battlefield_bonfire" || pt === "burned_wagon" || pt === "fumarole_vent" || pt === "coastal_brazier" || pt === "smith_anvil") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.02, u * 0.96);
      const isSulfur = pt === "fumarole_vent";
      drawFireGlowAndEmbers(ctx, px, py - (isSulfur ? u * 0.04 : 0), u, ts, isSulfur ? 0.72 : (pt === "smith_anvil" ? 0.42 : 0.78));
      // Subtle curling smoke wisps
      for (let i = 0; i < 3; i++) {
        const p = ((ts * 0.00028 + i * 0.33) % 1);
        const mx = px + Math.sin(ts * 0.0016 + i * 2.1) * u * 0.24;
        const my = py - u * 0.06 - p * u * 0.85;
        const alpha = Math.sin(p * Math.PI) * 0.26;
        const mg = ctx.createRadialGradient(mx, my, 1, mx, my, u * (0.24 + p * 0.22));
        mg.addColorStop(0, isSulfur ? `rgba(250, 204, 21, ${alpha.toFixed(3)})` : `rgba(214, 211, 209, ${alpha.toFixed(3)})`);
        mg.addColorStop(1, "rgba(120, 113, 108, 0)");
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, u * (0.24 + p * 0.22), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "cultist_circle") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.08, u * 1.08);
      // Soft crimson-amber ritual candle glow + dark rising wisps
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const cg = ctx.createRadialGradient(px, py, u * 0.08, px, py, u * (0.98 + 0.14 * pulse));
      cg.addColorStop(0, `rgba(248, 113, 113, ${(0.32 + 0.12 * pulse).toFixed(3)})`);
      cg.addColorStop(0.55, "rgba(251, 146, 60, 0.16)");
      cg.addColorStop(1, "rgba(127, 29, 29, 0)");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let i = 0; i < 4; i++) {
        const p = ((ts * 0.00038 + i * 0.25) % 1);
        const rx = px + Math.cos(ts * 0.0018 + i * 1.57) * u * 0.38;
        const ry = py + u * 0.1 - p * u * 0.65;
        ctx.fillStyle = `rgba(254, 202, 202, ${(Math.sin(p * Math.PI) * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(rx, ry, Math.max(1.2, u * 0.03), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "arcane_rift" || pt === "ley_crystals" || pt === "ley_brazier" || pt === "obsidian_stones" || pt === "silver_mirror" || pt === "tarot_rug" || pt === "brass_astrolabe" || pt === "stone_sundial" || pt === "wizard_satchel") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.0, u * 1.0);
      const isViolet = (pt === "arcane_rift" || pt === "tarot_rug" || pt === "ley_crystals");
      const rgb = isViolet ? "192, 132, 252" : (pt === "brass_astrolabe" || pt === "stone_sundial" || pt === "wizard_satchel" ? "251, 191, 36" : "56, 189, 248");
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const ag = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * (0.98 + 0.15 * pulse));
      ag.addColorStop(0, `rgba(${rgb}, ${(0.38 + 0.14 * pulse).toFixed(3)})`);
      ag.addColorStop(0.55, `rgba(${rgb}, 0.14)`);
      ag.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let i = 0; i < 3; i++) {
        const a = ts * 0.002 + (i * Math.PI * 2) / 3;
        const sx = px + Math.cos(a) * u * 0.34;
        const sy = py + Math.sin(a) * u * 0.18 - Math.abs(Math.sin(a * 0.8)) * u * 0.22;
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.58 + 0.3 * Math.sin(ts * 0.006 + i)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(1.3, u * 0.036), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "ice_shrine" || pt === "frost_chest" || pt === "snow_sled") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.98, u * 0.96);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const fg = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * (0.88 + 0.12 * pulse));
      fg.addColorStop(0, `rgba(186, 230, 253, ${(0.34 + 0.12 * pulse).toFixed(3)})`);
      fg.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(px, py, u * 1.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Gently drifting frost-sparkle flakes
      for (let i = 0; i < 4; i++) {
        const p = ((ts * 0.00036 + i * 0.25) % 1);
        const fx = px + Math.sin(ts * 0.002 + i * 1.9) * u * 0.36;
        const fy = py - u * 0.35 + p * u * 0.72;
        ctx.fillStyle = `rgba(240, 249, 255, ${(Math.sin(p * Math.PI) * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(fx, fy, Math.max(1.2, u * 0.03), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pt === "bog_pit") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.02, u * 0.96);
      for (let i = 0; i < 3; i++) {
        const bp = ((ts * 0.00062 + i * 0.33) % 1);
        ctx.strokeStyle = `rgba(134, 239, 172, ${((1 - bp) * 0.72).toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(px + (i - 1) * u * 0.16, py + u * 0.04 - bp * u * 0.38, u * (0.04 + bp * 0.06), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const bg = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * 0.78);
      bg.addColorStop(0, `rgba(74, 222, 128, ${(0.24 + 0.08 * pulse).toFixed(3)})`);
      bg.addColorStop(1, "rgba(22, 163, 74, 0)");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (pt === "shipwreck_ribs" || pt === "driftwood_raft") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.02, u * 0.94);
    } else if (pt === "fairy_pool") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.02, u * 0.94);
      for (let i = 0; i < 2; i++) {
        const rp = ((ts * 0.00044 + i * 0.5) % 1);
        ctx.strokeStyle = `rgba(186, 230, 253, ${((1 - rp) * 0.52).toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(px, py, u * (0.14 + rp * 0.44), u * (0.1 + rp * 0.32), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (pt === "fairy_pool") {
        for (let i = 0; i < 3; i++) {
          const p = ((ts * 0.0004 + i * 0.33) % 1);
          const fx = px + Math.sin(ts * 0.002 + i * 2.1) * u * 0.3;
          const fy = py + u * 0.1 - p * u * 0.62;
          ctx.fillStyle = `rgba(153, 246, 228, ${(Math.sin(p * Math.PI) * 0.85).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(fx, fy, Math.max(1.2, u * 0.03), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pt === "bard_blanket") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.0, u * 0.92);
      ctx.save();
      ctx.font = `700 ${Math.max(10, Math.round(u * 0.32))}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < 3; i++) {
        const p = ((ts * 0.00048 + i * 0.33) % 1);
        const nx = px + Math.sin(ts * 0.003 + i * 2.4) * u * 0.28 + (i - 1) * u * 0.12;
        const ny = py - u * 0.12 - p * u * 0.88;
        ctx.fillStyle = `rgba(254, 240, 138, ${((1 - p) * 0.85).toFixed(2)})`;
        ctx.fillText(i % 2 === 0 ? "♪" : "♫", nx, ny);
      }
      ctx.restore();
    } else if (pt === "pilgrim_signpost") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.94, u * 1.0);
      drawFireGlowAndEmbers(ctx, px + u * 0.24, py - u * 0.06, u * 0.56, ts, 0.52);
    } else if (pt === "alembic_stand") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.96, u * 0.96);
      for (let i = 0; i < 3; i++) {
        const bp = ((ts * 0.00078 + i * 0.33) % 1);
        ctx.strokeStyle = `rgba(103, 232, 249, ${((1 - bp) * 0.72).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(px - u * 0.14 + (i - 1) * u * 0.08, py - u * 0.04 - bp * u * 0.44, u * (0.03 + bp * 0.04), 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (pt === "druid_circle" || pt === "witch_totem" || pt === "hollow_log" || pt === "briar_sword" || pt === "spider_web" || pt === "bear_den" || pt === "griffon_nest") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 1.02, u * 0.98);
      if (pt === "druid_circle" || pt === "briar_sword" || pt === "hollow_log") {
        for (let i = 0; i < 3; i++) {
          const p = ((ts * 0.00034 + i * 0.33) % 1);
          const fx = px + Math.sin(ts * 0.002 + i * 2.2) * u * 0.34;
          const fy = py + u * 0.12 - p * u * 0.56;
          ctx.fillStyle = pt === "briar_sword"
            ? `rgba(224, 242, 254, ${(Math.sin(p * Math.PI) * 0.85).toFixed(3)})`
            : `rgba(187, 247, 208, ${(Math.sin(p * Math.PI) * 0.78).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(fx, fy, Math.max(1.2, u * 0.03), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (pt === "witch_totem") {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const wg = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * 0.75);
        wg.addColorStop(0, `rgba(163, 230, 53, ${(0.22 + 0.08 * pulse).toFixed(3)})`);
        wg.addColorStop(1, "rgba(101, 163, 13, 0)");
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.arc(px, py, u * 0.75, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (pt === "road_barricade" || pt === "bandit_loot" || pt === "snare_net" || pt === "goblin_totem" || pt === "bear_trap" || pt === "wanted_signpost" || pt === "herb_rack" || pt === "courier_satchel" || pt === "noble_carriage" || pt === "ranger_target" || pt === "treasure_dig" || pt === "ore_cart" || pt === "alpine_cairn") {
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.98, u * 0.94);
      // Subtle ambient glint for loot/metal/treasure cues without over-glowing grounded road props
      if (pt === "bandit_loot" || pt === "treasure_dig" || pt === "noble_carriage" || pt === "courier_satchel") {
        const gp = Math.pow(Math.max(0, Math.sin(ts * 0.0028 + px * 0.01)), 4);
        if (gp > 0.2) {
          ctx.fillStyle = `rgba(254, 240, 138, ${(gp * 0.9).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px + u * 0.14, py - u * 0.08, Math.max(1.6, u * 0.042 * gp), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      // chest, buried_box, cage, barrel, scarecrow, stump, hollow_tree, fallback:
      // Draw sliced painted prop if ready; otherwise soft sunlit amber shimmer + firefly motes
      if (customSrc) drawSpriteWithShadow(ctx, customSrc, px, py, u * 0.92, u * 0.92);
      // Mundane random-scene props should look grounded, not enchanted.
      if (o.scene && !o.hovered) { ctx.restore(); return; }
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const g = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * (0.76 + 0.12 * pulse));
      g.addColorStop(0, `rgba(254, 240, 138, ${(0.32 + 0.12 * pulse).toFixed(3)})`);
      g.addColorStop(0.55, "rgba(245, 158, 11, 0.12)");
      g.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.88, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let i = 0; i < 3; i++) {
        const p = ((ts * 0.00038 + i * 0.33) % 1);
        const fx = px + Math.sin(ts * 0.0024 + i * 2.5) * u * 0.32;
        const fy = py + u * 0.14 - p * u * 0.58;
        ctx.fillStyle = `rgba(254, 249, 195, ${(Math.sin(p * Math.PI) * 0.82).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(fx, fy, Math.max(1.2, u * 0.032), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (o.hovered) {
      ctx.strokeStyle = "rgba(254, 240, 138, 0.58)";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(px, py, u * (0.54 + 0.04 * pulse), 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawLabelPill(ctx, cx, y, w, text, borderCol = "rgba(251,191,36,0.88)", textCol = "#fef08a", bgCol = "rgba(20,16,13,0.9)") {
    ctx.save();
    ctx.font = "700 11px Inter, sans-serif";
    const tw = ctx.measureText(text).width + 16;
    const th = 20;
    const bx = Math.max(tw * 0.5 + 6, Math.min(w - tw * 0.5 - 6, cx));
    const by = Math.max(14, y);
    ctx.fillStyle = bgCol;
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(bx - tw * 0.5, by - th * 0.5, tw, th, 7);
    else ctx.rect(bx - tw * 0.5, by - th * 0.5, tw, th);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = textCol;
    ctx.fillText(text, bx, by + 0.5);
    ctx.restore();
  }

  function drawSceneZoneProp(ctx, sz, sx, sy, u, ts, pulse, hovered, mapW) {
    const meta = inferPropTypeForPoi(sz);
    drawLivingProp(ctx, sx, sy, u * 0.92, meta.propType, ts, pulse, { icon: sz.icon, hovered, bakedOnMap: true });
    if (hovered) {
      drawLabelPill(ctx, sx, sy - u * 0.72, mapW, `${sz.icon || "🧭"} ${sz.label || "Landmark"}`);
    }
  }

  function drawMassivePoiScene(ctx, sp, sx, sy, u, ts, pulse, hovered, mapW, speechQueue) {
    const poi = sp.poi || sp;
    const meta = inferPropTypeForPoi(poi);
    drawLivingProp(ctx, sx, sy, u * 1.02, meta.propType, ts, pulse, { icon: poi.icon, hovered, bakedOnMap: true });

    if (meta.isHostileCamp && Array.isArray(meta.actors)) {
      const r = u * 0.62;
      meta.actors.forEach((a, i) => {
        const ang = (i * Math.PI * 2) / meta.actors.length + ts * 0.0002;
        const ax = sx + Math.cos(ang) * r;
        const ay = sy + Math.sin(ang) * r * 0.78;
        drawMiniToken(ctx, ax, ay, u * (a.isLeader ? 0.34 : 0.28), {
          img: a.img,
          icon: a.icon,
          isLeader: a.isLeader,
          seed: i * 1.7
        }, ts);
      });
    }

    if (hovered || meta.isHostileCamp) {
      const lbl = meta.isHostileCamp
        ? `${poi.icon || "🔥"} ${poi.title}`
        : `${poi.icon || "🧭"} ${poi.title}`;
      drawLabelPill(
        ctx,
        sx,
        sy - u * 0.85,
        mapW,
        lbl,
        meta.isHostileCamp ? "rgba(248,113,113,0.9)" : "rgba(251,191,36,0.88)",
        meta.isHostileCamp ? "#fecaca" : "#fef08a"
      );
    }
    return meta;
  }

  // TownInteriors.findPath returns relative {dx,dy} steps; road actors
  // require absolute {x,y} positions. Normalize and validate once.
  function roadRoute(start, end, isWalkableFn, findPathFn) {
    const steps = findPathFn?.(start.x, start.y, end.x, end.y);
    if (!Array.isArray(steps) || steps.length < 4) return null;
    let x = start.x, y = start.y;
    const path = [];
    for (const step of steps) {
      if (Number.isInteger(step?.dx) && Number.isInteger(step?.dy)) {
        x += step.dx; y += step.dy;
      } else if (Number.isInteger(step?.x) && Number.isInteger(step?.y)) {
        x = step.x; y = step.y;
      } else return null;
      const previous = path.length ? path[path.length - 1] : start;
      if (x === previous.x && y === previous.y) continue;
      if (Math.abs(x - previous.x) + Math.abs(y - previous.y) !== 1 ||
          !isWalkableFn(x, y)) return null;
      path.push({ x, y });
    }
    if (path.length < 4 || x !== end.x || y !== end.y) return null;
    return { start, end, path };
  }

  // Combat rebuilds the interior. Reconnect the saved caravan to a real exit
  // on the current terrain, including older saves without a recorded destination.
  function restoreMerchant(map,outcome){
    const entry={id:outcome.encounterId,merchantName:outcome.merchantName};
    const enc={entry,propType:"merchant_cart",livingMode:"road_merchant",liveReady:true,
      phase:"trading",departing:true,pathIdx:0,nextBarkTs:Infinity};
    const saved=outcome.caravan;
    const start=map.snapWalkableTile(saved?.x ?? map.hero.x,saved?.y ?? map.hero.y);
    const exits=(map.def.triggerZones||[]).filter(z=>z.walkTo && map.isWalkable(z.walkTo.x,z.walkTo.y));
    const preferred=exits.find(z=>z.dir===saved?.exit?.dir);
    const distance=z=>Math.abs(z.walkTo.x-start.x)+Math.abs(z.walkTo.y-start.y);
    exits.sort((a,b)=>distance(b)-distance(a));
    if(preferred)exits.unshift(preferred);
    for(const zone of exits){
      const end=zone.walkTo;
      let {x,y}=start;
      const path=map.findPath(x,y,end.x,end.y).map(step=>({x:x+=step.dx,y:y+=step.dy}));
      if(!path.length || x!==end.x || y!==end.y)continue;
      // Let the rear of the wagon clear the map before retiring the actor.
      const dx=Math.sign(x-8.5),dy=Math.sign(y-5.5);
      if(x===0||x===17)path.push({x:x+4*dx,y});
      else if(y===0||y===11)path.push({x,y:y+4*dy});
      enc.roadPath=path;
      Object.assign(enc,start);
      enc.merchantActor={isLeader:true,friendly:true,name:entry.merchantName,icon:"🛒",
        img:global.OAKHAVEN.SettlementMarkets?.specialPortrait(entry.id,"trade") || "images/tokens/merchants/halric_1.png",
        rx:start.x,ry:start.y,isMoving:false,walkCycle:0};
      hitchCart(enc.merchantActor,enc,path[0]);
      map.dynamicRoadSpawnedThisVisit=true;
      map.activeRandomEncounter=enc;
      break;
    }
    if(!enc.merchantActor)enc.phase="done";
    return enc;
  }

  function pickRoadPair(def, isWalkableFn, findPathFn, hero) {
    if (typeof isWalkableFn !== "function" || typeof findPathFn !== "function") return null;
    const zones = Array.isArray(def?.triggerZones) ? def.triggerZones.filter(z => z.walkTo) : [];
    const usable = zones.map(z => ({ dir: z.dir, x: z.walkTo.x, y: z.walkTo.y }))
      .filter(p => Number.isInteger(p.x) && Number.isInteger(p.y) && isWalkableFn(p.x, p.y));
    const routes = [];
    for (const a of usable) for (const b of usable) {
      if (a === b || (a.x === b.x && a.y === b.y)) continue;
      const route = roadRoute(a, b, isWalkableFn, findPathFn);
      if (route) routes.push(route);
    }
    // Only announce events with a connected route between real exits.
    const safe = routes.filter(r=>!hero || Math.hypot(r.start.x-hero.x,r.start.y-hero.y)>4);
    return safe.length ? safe[Math.floor(Math.random() * safe.length)] : null;
  }

  function initPatrol(enc,ctx) {
    const {def,hero,isWalkableFn,findPathFn}=ctx;
    let route=pickRoadPair(def,isWalkableFn,findPathFn,hero);
    if (!route) { enc.phase="done"; return; }
    const bear=enc.id==="woodland_bear";
    if (bear) {
      // Join the road from a walkable forest margin, never across a river or rock.
      const mid=route.path[Math.floor(route.path.length/2)];
      const margins=[];
      for(let y=1;y<11;y++) for(let x=1;x<17;x++){
        if(!isWalkableFn(x,y) || (hero && Math.hypot(x-hero.x,y-hero.y)<5)) continue;
        const offset=Math.min(...route.path.map(p=>Math.hypot(p.x-x,p.y-y)));
        if(offset>=3 && (x===1 || x===16 || y===1 || y===10)) margins.push({x,y});
      }
      while(margins.length){
        const start=margins.splice(Math.floor(Math.random()*margins.length),1)[0];
        const approach=roadRoute(start,mid,isWalkableFn,findPathFn);
        if(approach){
          route={start,path:approach.path.concat(route.path.slice(route.path.indexOf(mid)+1))};
          break;
        }
      }
    }
    enc.roadPath=[route.start,...route.path];
    enc.actors=enc.entry.tokens.map((img,i)=>{
      const index=enc.entry.tokens.length-1-i, p=enc.roadPath[index];
      return {img,isLeader:!i,rx:p.x,ry:p.y,index:index+1,isMoving:true,walkCycle:i};
    });
    enc.phase="walking";
    enc.x=enc.actors[0].rx; enc.y=enc.actors[0].ry;
    enc.alertRadius=bear?4.5:3.8;
  }

  function patrolSees(a,hero,world,radius){
    const dx=hero.x-a.rx,dy=hero.y-a.ry;
    if(Math.hypot(dx,dy)>radius)return false;
    const steps=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))*4);
    let x=Math.round(a.rx),y=Math.round(a.ry);
    for(let i=1;i<=steps;i++){
      const nx=Math.round(a.rx+dx*i/steps),ny=Math.round(a.ry+dy*i/steps);
      if(!world.isWalkable(nx,ny))return false;
      if(world.canStep && (nx!==x || ny!==y)){
        if((nx!==x && !world.canStep(x,y,nx,y)) || (ny!==y && !world.canStep(nx,y,nx,ny)))return false;
      }
      x=nx; y=ny;
    }
    return true;
  }

  function updatePatrol(enc,world,ts,dt){
    const hero=world.hero,bear=enc.id==="woodland_bear";
    if(enc.phase==="walking" && enc.actors.some(a=>patrolSees(a,hero,world,enc.alertRadius))){
      enc.phase="charging";
      world.stopWalk?.();
      for(const a of enc.actors)a.target={x:Math.round(a.rx),y:Math.round(a.ry)};
      enc.actors[0].speech=bear?"Grrrr!":"There! Cut them off!";
      enc.actors[0].speechUntil=ts+1600;
      world.hooks?.toast?.(bear?"The bear charges!":"The patrol spotted you!","bad");
    }
    const chasing=enc.phase==="charging";
    for(const a of enc.actors){
      if(chasing && patrolSees(a,hero,world,1.05)){
        world.stopWalk?.();
        launchEncounterNow(enc,world);
        return;
      }
      if(chasing && !a.target){
        const x=Math.round(a.rx),y=Math.round(a.ry);
        const step=world.findPath(x,y,hero.x,hero.y)?.[0];
        if(!step){enc.phase="done";return;}
        a.target={x:x+step.dx,y:y+step.dy};
      }
      const p=chasing?a.target:enc.roadPath[a.index];
      if(!p)continue;
      const dx=p.x-a.rx,dy=p.y-a.ry,d=Math.hypot(dx,dy);
      const speed=chasing?(bear?6:4.5):1.4;
      const ratio=d?Math.min(1,dt*speed/d):1;
      a.rx+=dx*ratio; a.ry+=dy*ratio; a.walkCycle+=dt*speed*6;
      if(ratio===1){if(chasing)a.target=null;else a.index++;}
    }
    enc.x=enc.actors[0].rx; enc.y=enc.actors[0].ry;
    if(!chasing && enc.actors[0].index>=enc.roadPath.length)enc.phase="done";
  }

  const MERCHANT_WARES_BARKS = [
    "Potions, camp kits, and road gear!",
    "Fresh steel & remedies—step right up!",
    "Safe travels! Care to browse my cart?",
    "Fair coin, rare finds, straight from town!"
  ];

  const BANDIT_IDLE_BARKS = [
    "Keep the fire low—watch the road.",
    "Hear something in the brush?",
    "Next traveler pays our toll.",
    "Hold your blades ready, lads."
  ];


  // Largest visible dimension of each painted prop, in map tiles. A hero
  // token is about 0.88 tiles in diameter. A satchel is not a wagon.
  const PROP_SIZE = Object.freeze({"merchant_cart":1.55,"lantern_cart":1.55,"cart":1.55,"prison_wagon":1.8,"chest":0.66,"buried_box":0.48,"smuggler_crates":0.94,"cauldron":0.88,"tinker_bench":1.28,"barrel":0.58,"shrine":1.25,"pilgrim_shrine":1.25,"wayshrine":1.25,"monolith":1.44,"mushrooms":0.82,"cage":1.45,"scarecrow":0.94,"stump":0.76,"hollow_tree":1.12,"boat":1.65,"well":1.35,"fountain":1.35,"wolf_feast":1.2,"road_barricade":1.72,"bandit_loot":0.64,"snare_net":0.88,"battlefield_bonfire":0.86,"goblin_totem":1.02,"bear_trap":0.46,"wanted_signpost":0.82,"burned_wagon":1.64,"cultist_circle":1.72,"arcane_rift":1.58,"ley_crystals":0.93,"brass_astrolabe":0.72,"stone_sundial":1.15,"obsidian_stones":0.8,"wizard_satchel":0.42,"silver_mirror":0.75,"ley_brazier":0.74,"frost_chest":0.72,"spider_web":1.25,"bear_den":1.8,"bog_pit":1.46,"hollow_log":1.2,"druid_circle":1.75,"griffon_nest":1.45,"briar_sword":0.68,"witch_totem":1.05,"fairy_pool":1.4,"shipwreck_ribs":2.05,"treasure_dig":0.95,"snow_sled":1.4,"fumarole_vent":1.25,"ore_cart":1.5,"coastal_brazier":0.8,"ice_shrine":1.3,"driftwood_raft":1.6,"alpine_cairn":0.94,"bard_blanket":1.06,"herb_rack":0.9,"smith_anvil":0.72,"courier_satchel":0.38,"tarot_rug":1.1,"pilgrim_signpost":0.83,"noble_carriage":1.85,"alembic_stand":0.78,"ranger_target":0.88,"bandit_camp":1.1,"goblin_camp":1.1,"raider_camp":1.1,"campfire":0.65,"npc_campfire":1.1,"bounty_camp":1.15,"minstrel_camp":0.76,"cairn":0.8});
  const propSize = type => PROP_SIZE[type] || 0.9;
  const pointSegmentDistance = (x,y,a,b) => {
    const dx=b.x-a.x,dy=b.y-a.y,k=dx*dx+dy*dy;
    const f=k?Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/k)):0;
    return Math.hypot(x-a.x-f*dx,y-a.y-f*dy);
  };
  function roadDistanceFor(def,walkable) {
    const ends=(def.encounterRoadExits || def.triggerZones || []).map(z=>z.walkTo).filter(p=>p&&walkable(p.x,p.y));
    if(!ends.length)return ()=>3;
    const hub=def.encounterRoadBend || {x:8.5,y:5.5};
    if(ends.length===2 && (Math.abs(ends[0].x-ends[1].x)<1 || Math.abs(ends[0].y-ends[1].y)<1))
      return (x,y)=>pointSegmentDistance(x,y,ends[0],ends[1]);
    return (x,y)=>Math.min(...ends.map(p=>pointSegmentDistance(x,y,p,hub)));
  }
  function layoutScene(enc,ctx) {
    const def=ctx?.def, walkable=ctx?.isWalkableFn;
    if(!def?.grid || typeof walkable!=="function")return null;
    const profile=enc.entry.sceneProfile || {mode:"clearing",props:[{type:enc.propType,x:0,y:0},...(enc.extraProps||[]).map(p=>({type:p.propType,x:p.dx,y:p.dy}))]};
    const biome=def.nortariaBiome;
    const pieces=profile.props.filter(p=>!p.biomes||!biome||p.biomes.includes(biome));
    const cols=def.grid[0].length,rows=def.grid.length;
    const hero=ctx.hero || {x:8,y:5};
    const zones=[...(def.triggerZones||[]),...(def.sceneZones||[])];
    const reserved=ctx.reserved || [];
    const rd=roadDistanceFor(def,walkable);
    const terrain=ctx.terrainScore || (()=>0);
    const count=enc.livingMode==="camp_stealth"?Math.max(2,Math.min(4,enc.entry.count||3)):enc.entry.npcImg?1:0;
    const footprint = (x,y,r) => {
      if(x-r<.5||x+r>cols-1.5||y-r<.5||y+r>rows-1.5)return false;
      if(zones.some(z=>Number.isFinite(z.x1)&&Number.isFinite(z.y1)&&x+r+.12>=z.x1-.5&&x-r-.12<=z.x2+.5&&y+r+.12>=z.y1-.5&&y-r-.12<=z.y2+.5))return false;
      if(reserved.some(p=>Math.hypot(x-p.x,y-p.y)<r+1.15))return false;
      if(Math.hypot(x-hero.x,y-hero.y)<r+1.6)return false;
      for(const [dx,dy] of [[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]]){
        const tx=Math.round(x+dx),ty=Math.round(y+dy);
        if(!walkable(tx,ty)||def.grid[ty]?.[tx]==="E"||terrain(tx,ty)>=8)return false;
      }
      return true;
    };
    const candidates=[];
    for(let y=2;y<rows-2;y++)for(let x=2;x<cols-2;x++){
      const dist=Math.hypot(x-hero.x,y-hero.y);
      if(dist<3.1||!footprint(x,y,.35))continue;
      if(ctx.findPathFn && !ctx.findPathFn(Math.round(hero.x),Math.round(hero.y),x,y)?.length)continue;
      const road=rd(x,y);
      const target=profile.mode==="road"?.35:profile.mode==="roadside"?1.8:2.8;
      const preference=Math.abs(road-target)*1.35+Math.abs(dist-6)*.25+terrain(x,y)*.65;
      candidates.push({x,y,score:preference});
    }
    candidates.sort((a,b)=>a.score-b.score);
    let best=null;
    // Try rotations at each candidate. Preserve the relative composition and
    // grow separation if a big prop would overlap a smaller one.
    for(const anchor of candidates)for(let rot=0;rot<4;rot++){
      const placed=[], actorSpots=[];
      const rotate=(x,y)=>rot===0?[x,y]:rot===1?[-y,x]:rot===2?[-x,-y]:[y,-x];
      let cost=anchor.score,valid=true;
      const conflicts=(x,y,r)=>placed.some(p=>Math.hypot(x-p.x,y-p.y)<r+p.r+.12)||actorSpots.some(p=>Math.hypot(x-p.x,y-p.y)<r+.49);
      for(const piece of pieces){
        const size=propSize(piece.type),r=size*.5;
        let [dx,dy]=rotate(piece.x,piece.y),spot=null;
        // Small offsets preserve the intended arrangement; wider spacing is
        // attempted only when footprints actually conflict.
        for(const spread of [1,1.22,1.48,1.75]){
          const x=anchor.x+dx*spread,y=anchor.y+dy*spread;
          if(footprint(x,y,r)&&!conflicts(x,y,r)){spot={type:piece.type,x,y,size,r};break;}
        }
        if(!spot){valid=false;break;}
        placed.push(spot);cost+=terrain(Math.round(spot.x),Math.round(spot.y))*.3;
      }
      if(!valid)continue;
      // Camps have a tent to the upper-left of the fire: reserve that real
      // footprint too instead of letting actors occupy the tent graphic.
      const tentTypes=new Set(["bandit_camp","goblin_camp","raider_camp","npc_campfire","bounty_camp"]);
      const tents=placed.filter(p=>tentTypes.has(p.type)).map(p=>({x:p.x-p.size*.67,y:p.y-p.size*.27,r:p.size*.50}));
      if(tents.some(p=>!footprint(p.x,p.y,p.r)))continue;
      for(let i=0;i<count;i++){
        let spot=null;
        for(const radius of [1.35,1.8,2.25,2.75]) {
          for(let k=0;k<12;k++){
            const ang=(k+i*3+rot*2)*Math.PI/6;
            const x=anchor.x+Math.cos(ang)*radius,y=anchor.y+Math.sin(ang)*radius;
            if(footprint(x,y,.43)&&!conflicts(x,y,.43)&&!tents.some(p=>Math.hypot(x-p.x,y-p.y)<p.r+.55)){
              spot={x,y};break;
            }
          }
          if(spot)break;
        }
        if(!spot){valid=false;break;}
        actorSpots.push(spot);
      }
      if(!valid)continue;
      if(!best||cost<best.cost)best={x:anchor.x,y:anchor.y,props:placed,actorSpots,cost};
    }
    return best;
  }

  function initEncounter(enc, ctx) {
    if (!enc || enc.liveReady) return enc;
    const entry = enc.entry || {};
    const portrait = global.OAKHAVEN.SettlementMarkets?.specialPortrait(entry.id, "walk");
    const mode = entry.livingMode || (enc.kind === "ambush" ? "camp_stealth" : "living_discovery");
    enc.livingMode = mode;
    enc.propType = entry.propType || (mode === "camp_stealth" ? "bandit_camp" : mode === "road_merchant" || mode === "merchant_ambush" ? "merchant_cart" : "chest");
    enc.survivalDc = entry.survivalDc || Math.max(10, Math.min(16, (enc.spotDc || 12) - 1));
    enc.alertRadius = mode === "merchant_ambush" ? 3.8 : 3.6;
    enc.survivalRolled = false;
    enc.stealthPassed = false;
    enc.playerAmbush = false;
    enc.outcome = null;
    enc.scavengeOnly = false;
    enc.nextBarkTs = (ctx?.now || 0) + 2600;
    enc.extraProps = Array.isArray(entry.extraProps) ? entry.extraProps.map(ep => Object.assign({}, ep)) : [];
    enc.actors = [];
    if (mode === "road_patrol") {
      initPatrol(enc,ctx);
      enc.liveReady=true;
      return enc;
    }
    if (mode !== "road_merchant" && mode !== "merchant_ambush" && ctx?.def?.grid) {
      const scene = layoutScene(enc,ctx);
      if (!scene) { enc.phase="done"; enc.liveReady=true; return enc; }
      enc.x=scene.x; enc.y=scene.y;
      enc.sceneProps=scene.props; enc.sceneActorSpots=scene.actorSpots;
      enc.extraProps=scene.props.filter(p=>p.x!==enc.x||p.y!==enc.y).map(p=>({propType:p.type,dx:p.x-enc.x,dy:p.y-enc.y,scale:p.size}));
    }

    if (mode === "camp_stealth") {
      const n = Math.max(2, Math.min(4, entry.count || 3));
      for (let i = 0; i < n; i++) {
        const ang = (i * Math.PI * 2) / n + 0.4;
        const ox = enc.sceneActorSpots?.[i]?.x ?? enc.x + Math.cos(ang) * 1.35;
        const oy = enc.sceneActorSpots?.[i]?.y ?? enc.y + Math.sin(ang) * 1.35;
        enc.actors.push({
          isLeader: i === 0,
          name: i === 0 ? (entry.leaderName || "Camp Leader") : (entry.enemyName || "Raider"),
          icon: i === 0 ? (entry.leaderIcon || entry.icon || "🗡️") : (entry.minionIcon || entry.icon || "🏹"),
          img: i === 0 ? (entry.leaderImg || "images/monsters/encounters/vane.webp") : (entry.minionImg || "images/monsters/encounters/goblin_chief.webp"),
          rx: ox, ry: oy, homeX: ox, homeY: oy,
          tx: ox, ty: oy,
          isMoving: false,
          walkCycle: i * 1.3,
          speech: "", speechUntil: 0
        });
      }
      enc.phase = "armed";
    } else if (mode === "road_merchant") {
      const pair = pickRoadPair(ctx?.def, ctx?.isWalkableFn, ctx?.findPathFn, ctx?.hero);
      if (pair) {
        enc.x = pair.start.x;
        enc.y = pair.start.y;
        enc.roadPath = pair.path;
        enc.pathIdx = 0;
        enc.merchantStopped = false;
        enc.merchantActor = {
          isLeader: true,
          friendly: true,
          name: entry.merchantName || "Traveling Merchant",
          icon: "🛒",
          img: portrait || entry.merchantImg || "images/tokens/merchants/corwin_1.png",
          rx: pair.start.x, ry: pair.start.y,
          cartX: pair.start.x, cartY: pair.start.y,
          isMoving: true, walkCycle: 0,
          speech: (entry.barks || MERCHANT_WARES_BARKS)[0],
          speechUntil: (ctx?.now || 0) + 3600
        };
        hitchCart(enc.merchantActor, enc, pair.path[0]);
        enc.phase = "walking";
      } else {
        enc.phase = "done";
      }
    } else if (mode === "merchant_ambush") {
      const pair = pickRoadPair(ctx?.def, ctx?.isWalkableFn, ctx?.findPathFn, ctx?.hero);
      if (pair) {
        const midIdx = Math.max(1, Math.min(pair.path.length - 2, Math.floor(pair.path.length * 0.5)));
        enc.x = pair.start.x;
        enc.y = pair.start.y;
        enc.roadPath = pair.path;
        enc.midIdx = midIdx;
        enc.pathIdx = 0;
        enc.exitTarget = pair.end;
        enc.merchantActor = {
          isLeader: true,
          friendly: true,
          downed: false,
          name: entry.merchantName || (entry.propType === "prison_wagon" ? "Shackled Watch-Guard" : "Traveling Merchant"),
          icon: entry.propType === "prison_wagon" ? "🛡️" : "🛒",
          img: portrait || entry.merchantImg || (entry.propType === "prison_wagon" ? "images/tokens/human_warrior.png" : "images/tokens/merchants/halric_1.png"),
          rx: pair.start.x, ry: pair.start.y,
          cartX: pair.start.x, cartY: pair.start.y,
          isMoving: true, walkCycle: 0,
          speech: entry.propType === "prison_wagon" ? "Halt! Keep clear of the cage—watch the trees!" : "Lovely day on the road...",
          speechUntil: (ctx?.now || 0) + 2800
        };
        hitchCart(enc.merchantActor, enc, pair.path[0]);
        enc.phase = "walking";
      } else {
        enc.phase = "done";
      }
    } else {
      // living_discovery
      if (entry.npcImg) {
        enc.friendlyNpc = {
          friendly: true,
          isLeader: false,
          name: entry.npcName || entry.title,
          icon: entry.icon || "🧑",
          img: portrait || entry.npcImg,
          rx: enc.sceneActorSpots?.[0]?.x ?? enc.x + 1.35,
          ry: enc.sceneActorSpots?.[0]?.y ?? enc.y - 0.12,
          speech: "", speechUntil: 0
        };
      }
      enc.phase = "armed";
    }
    enc.liveReady = true;
    return enc;
  }

  function spawnBanditsAroundTarget(enc, cx, cy, now) {
    const entry = enc.entry || {};
    const n = Math.max(3, Math.min(4, entry.count || 3));
    const actors = [];
    for (let i = 0; i < n; i++) {
      const ang = (i * Math.PI * 2) / n + 0.35;
      const sd = 3.2 + (i % 2) * 0.6;
      const td = 1.05;
      actors.push({
        isLeader: i === 0,
        name: i === 0 ? (entry.leaderName || "Bandit Leader") : (entry.enemyName || "Cutthroat"),
        icon: i === 0 ? (entry.leaderIcon || "🗡️") : "🔪",
        img: i === 0 ? (entry.leaderImg || "images/monsters/encounters/vane.webp") : (entry.minionImg || "images/monsters/encounters/goblin_chief.webp"),
        rx: Math.max(0.8, Math.min(16.2, cx + Math.cos(ang) * sd)),
        ry: Math.max(0.8, Math.min(10.2, cy + Math.sin(ang) * sd)),
        tx: Math.max(0.8, Math.min(16.2, cx + Math.cos(ang) * td)),
        ty: Math.max(0.8, Math.min(10.2, cy + Math.sin(ang) * td)),
        isMoving: true, walkCycle: i * 1.1,
        speech: i === 0 ? (entry.cry || "Hand over the strongbox!") : "",
        speechUntil: now + 3200
      });
    }
    enc.actors = actors;
  }

  function handleSurvivalTrigger(enc, interiors, ts) {
    if (enc.survivalRolled) return false;
    enc.survivalRolled = true;
    const chk = interiors.hooks?.rollPartySurvivalCheck?.(enc.survivalDc || 12);
    if (!chk) return false;
    if (chk.passed) {
      enc.stealthPassed = true;
      interiors.hero.speech = "🌲 Shh—they didn't spot us.";
      interiors.hero.speechUntil = ts + 2600;
      interiors.hooks?.toast?.(`🌲 Party Survival Check passed (DC ${chk.dc})! Every member stayed hidden.`, "good");
      return false;
    }
    // At least one party member failed!
    const failObj = chk.firstFailed;
    const follower = failObj && !failObj.isHero
      ? (interiors.partyFollowers || []).find(f => f && f.id === failObj.id)
      : null;
    if (follower) {
      follower.speech = "Uh oh—snapped a branch! They saw me!";
      follower.speechUntil = ts + 2400;
    } else {
      interiors.hero.speech = "Damn—they spotted us!";
      interiors.hero.speechUntil = ts + 2400;
    }
    interiors.hooks?.toast?.(`⚠️ ${failObj?.name || "Someone"} failed Survival (DC ${chk.dc})! Spotted!`, "bad");
    return true;
  }

  function beginChargeHero(enc, interiors, ts, playerAmbush = false, cryText = null) {
    interiors.stopWalk?.();
    enc.playerAmbush = !!playerAmbush;
    enc.phase = "charging";
    enc.animStartTs = ts;
    interiors.hooks?.sfx?.("sword");
    const cx = interiors.hero.x, cy = interiors.hero.y;
    (enc.actors || []).forEach((a, i) => {
      const ang = (i * Math.PI * 2) / Math.max(1, enc.actors.length);
      a.tx = Math.max(0.8, Math.min(16.2, cx + Math.cos(ang) * (i === 0 ? 1.2 : 1.45)));
      a.ty = Math.max(0.8, Math.min(10.2, cy + Math.sin(ang) * (i === 0 ? 1.2 : 1.45)));
      const sx=Math.round(a.rx),sy=Math.round(a.ry);
      const candidates=[[Math.round(a.tx),Math.round(a.ty)],[cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1],[cx,cy]];
      a.chargePath=[];
      for(const [x,y] of candidates){
        if(!interiors.isWalkable?.(x,y))continue;
        const path=interiors.findPath?.(sx,sy,x,y)||[];
        if(path.length||(sx===x&&sy===y)){let px=sx,py=sy;a.chargePath=path.map(st=>({x:px+=st.dx,y:py+=st.dy}));break;}
      }
      const step=a.chargePath.shift();a.tx=step?.x??a.rx;a.ty=step?.y??a.ry;
      a.isMoving = true;
      if (i === 0) {
        a.speech = cryText || (playerAmbush ? "WHOA—AMBUSH! TO ARMS!" : (enc.entry?.cry || "INTRUDERS! CHARGE!"));
        a.speechUntil = ts + 2200;
      }
    });
  }

  // A toll-fire on the sole bridge is an actual roadblock, not a decoration.
  // Successful sneaking can still earn surprise, but cannot bypass this crossing.
  function guardBridge(enc,interiors,x,y,ts){
    if(!enc||enc.scenePending||enc.phase!=="armed"||enc.livingMode!=="camp_stealth")return false;
    const bridgeActor=(enc.actors||[]).some(a=>a.rx>=7.5&&a.rx<=9.5&&a.ry>=3.5&&a.ry<=7.5);
    if(enc.entry?.id!=="goblin_tolls_bridge"&&!bridgeActor)return false;
    if(Math.hypot(x-enc.x,y-enc.y)>3.5&&!bridgeActor)return false;
    beginChargeHero(enc,interiors,ts,enc.stealthPassed);return true;
  }

  function launchEncounterNow(enc, interiors) {
    if (enc.launched) return;
    enc.launched = true;
    enc.phase = "done";
    interiors.hooks?.onRandomMapEncounter?.(enc, interiors.locationId, interiors.hero.x, interiors.hero.y);
  }

  function update(enc, interiors, ts, dt) {
    if (!enc || enc.phase === "done") return;
    if (enc.offeringRide || interiors.hooks?.isBlocked?.()) return;
    const mode = enc.livingMode || "living_discovery";
    const hx = typeof interiors.hero.rx === "number" ? interiors.hero.rx : interiors.hero.x;
    const hy = typeof interiors.hero.ry === "number" ? interiors.hero.ry : interiors.hero.y;
    const dHero = Math.hypot(hx - enc.x, hy - enc.y);

    if(mode==="road_patrol") return updatePatrol(enc,interiors,ts,dt);
    // 1. CAMP STEALTH (bandits around campfire / wolf feast / patrol / smugglers)
    if (mode === "camp_stealth") {
      if (enc.phase === "armed") {
        // Gentle idle pacing around home spot & occasional chatter
        if (ts >= (enc.nextBarkTs || 0) && enc.actors.length) {
          enc.nextBarkTs = ts + 4500 + Math.random() * 2800;
          const sp = enc.actors[Math.floor(Math.random() * enc.actors.length)];
          sp.speech = BANDIT_IDLE_BARKS[Math.floor(Math.random() * BANDIT_IDLE_BARKS.length)];
          sp.speechUntil = ts + 2800;
        }
        // Check proximity for hero or any active companion → Party-Wide Survival Check!
        if (!enc.survivalRolled) {
          let someoneClose = dHero <= (enc.alertRadius || 3.6);
          if (!someoneClose) {
            for (const f of (interiors.partyFollowers || [])) {
              if (f && !f.downed && Math.hypot(f.rx - enc.x, f.ry - enc.y) <= (enc.alertRadius || 3.6)) {
                someoneClose = true;
                break;
              }
            }
          }
          if (someoneClose) {
            const spotted = handleSurvivalTrigger(enc, interiors, ts);
            if (spotted) {
              beginChargeHero(enc, interiors, ts, false);
              return;
            }
          }
        }
        // Direct collision (if hero walks right onto the camp)
        if (dHero <= 1.1) {
          beginChargeHero(enc, interiors, ts, enc.stealthPassed);
          return;
        }
      } else if (enc.phase === "charging") {
        let allArrived = true;
        for (const a of (enc.actors || [])) {
          if(Math.hypot(a.tx-a.rx,a.ty-a.ry)<=.08&&a.chargePath?.length){
            a.rx=a.tx;a.ry=a.ty;const next=a.chargePath.shift();a.tx=next.x;a.ty=next.y;
          }
          const dx = a.tx - a.rx, dy = a.ty - a.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.08) {
            allArrived = false;
            const st = Math.min(dist, 5.2 * dt);
            a.rx += (dx / dist) * st;
            a.ry += (dy / dist) * st;
            a.walkCycle = (a.walkCycle || 0) + dt * 15;
          } else {
            a.isMoving = false;
          }
        }
        if (allArrived || (ts - (enc.animStartTs || ts)) >= 1550) {
          launchEncounterNow(enc, interiors);
        }
      }
      return;
    }

    // 2. ROAD MERCHANT (walks the road; click or stop near to trade!)
    if (mode === "road_merchant") {
      const m = enc.merchantActor;
      if (!m) { enc.phase = "done"; return; }
      if (enc.phase === "walking") {
        if (!enc.merchantStopped && enc.roadPath && enc.pathIdx < enc.roadPath.length) {
          const tgt = enc.roadPath[enc.pathIdx];
          const dx = tgt.x - m.rx, dy = tgt.y - m.ry;
          const dist = Math.hypot(dx, dy);
          if (dist <= 0.08) {
            enc.pathIdx++;
          } else {
            const step = Math.min(dist, 1.3 * dt);
            m.rx += (dx / dist) * step;
            m.ry += (dy / dist) * step;
            m.walkCycle = (m.walkCycle || 0) + dt * 9;
            m.isMoving = true;
          }
          // Handcart trails smoothly behind
          towCart(m, enc);
          enc.x = m.rx;
          enc.y = m.ry;
          if (ts >= (enc.nextBarkTs || 0)) {
            enc.nextBarkTs = ts + 4800 + Math.random() * 2500;
            const barks=enc.entry.barks || MERCHANT_WARES_BARKS;
            m.speech = barks[Math.floor(Math.random() * barks.length)];
            m.speechUntil = ts + 2800;
          }
          if (enc.pathIdx >= enc.roadPath.length) {
            enc.phase = "done";
          }
        }
        // A distant click asks the traveler to wait until the hero arrives.
        if (enc.approaching && Math.hypot(interiors.hero.x-m.rx,interiors.hero.y-m.ry)<=2.1) {
          enc.approaching=false;
          handleClick(enc,interiors,ts);
          return;
        }
        if (enc.approaching && ts < enc.waitUntil) return;
        enc.approaching=false;
        const dM = Math.hypot(hx - m.rx, hy - m.ry);
        if (enc.merchantStopped && (dM > 2.8 || ts >= enc.waitUntil)) {
          enc.merchantStopped = false;
          m.isMoving = true;
        }
      }
      return;
    }

    // 3. MERCHANT BANDIT AMBUSH (Live 10s rescue -> 6s looting -> bandits flee!)
    if (mode === "merchant_ambush") {
      const m = enc.merchantActor;
      if (enc.phase === "walking" && m) {
        const tgt = enc.roadPath[enc.pathIdx];
        if (tgt) {
          const dx = tgt.x - m.rx, dy = tgt.y - m.ry;
          const dist = Math.hypot(dx, dy);
          if (dist <= 0.1) enc.pathIdx++;
          else {
            const st = Math.min(dist, 1.55 * dt);
            m.rx += (dx / dist) * st;
            m.ry += (dy / dist) * st;
            m.walkCycle = (m.walkCycle || 0) + dt * 10;
          }
          towCart(m, enc);
          enc.x = m.rx; enc.y = m.ry;
        }
        if (enc.pathIdx > (enc.midIdx ?? 2)) {
          enc.phase = "ambush_live";
          m.img = global.OAKHAVEN.SettlementMarkets?.specialPortrait(enc.entry?.id, "alarm") || m.img;
          enc.ambushStartTs = ts;
          enc.rescueDeadlineTs = ts + 10000;
          enc.x = m.rx; enc.y = m.ry;
          m.isMoving = false;
          m.speech = enc.entry?.propType === "prison_wagon" ? "HELP! ESCAPED CUTTHROATS!" : "HELP! BANDITS! SAVE ME!";
          m.speechUntil = ts + 5200;
          spawnBanditsAroundTarget(enc, m.rx, m.ry, ts);
          interiors.hooks?.sfx?.("sword");
          interiors.hooks?.toast?.(`⏱️ ${enc.entry?.title || "Road Ambush!"} — 10 seconds to step in!`, "info");
        }
      } else if (enc.phase === "ambush_live") {
        // Move bandits in tightly around merchant
        for (const a of (enc.actors || [])) {
          const dx = a.tx - a.rx, dy = a.ty - a.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.08) {
            const st = Math.min(dist, 4.4 * dt);
            a.rx += (dx / dist) * st;
            a.ry += (dy / dist) * st;
            a.walkCycle = (a.walkCycle || 0) + dt * 14;
          } else {
            a.isMoving = false;
          }
        }
        // Outcome 1: hero moves in directly to save the merchant!
        if (dHero <= 2.35) {
          enc.outcome = "rescue";
          beginChargeHero(enc, interiors, ts, true, "A meddler! Kill 'em both!");
          return;
        }
        // Survival check when creeping close (2.35 .. 3.8 tiles)
        if (!enc.survivalRolled && dHero <= (enc.alertRadius || 3.8)) {
          const spotted = handleSurvivalTrigger(enc, interiors, ts);
          if (spotted) {
            enc.outcome = "rescue";
            beginChargeHero(enc, interiors, ts, false, "Spotted a spy in the brush! Charge!");
            return;
          }
        }
        // 10s elapsed -> bandits strike down merchant, enter 6s looting window!
        if (ts >= (enc.rescueDeadlineTs || 0)) {
          enc.phase = "looting";
          enc.lootDeadlineTs = ts + 6000;
          if (m) {
            m.downed = true;
            m.speech = "No... my cargo...";
            m.speechUntil = ts + 2400;
          }
          if (enc.actors?.[0]) {
            enc.actors[0].speech = "Grab the strongbox—let's run!";
            enc.actors[0].speechUntil = ts + 3200;
          }
          interiors.hooks?.sfx?.("hit");
          interiors.hooks?.toast?.("💀 The bandits struck the merchant down! Attack them now to take everything, or stay back.", "bad");
        }
      } else if (enc.phase === "looting") {
        // Outcome 2: Hero attacks bandits during looting to take EVERYTHING
        if (dHero <= 2.35) {
          enc.outcome = "take_all";
          beginChargeHero(enc, interiors, ts, true, "Nobody touches our haul!");
          return;
        }
        if (!enc.survivalRolled && dHero <= (enc.alertRadius || 3.8)) {
          const spotted = handleSurvivalTrigger(enc, interiors, ts);
          if (spotted) {
            enc.outcome = "take_all";
            beginChargeHero(enc, interiors, ts, false, "They saw us looting—get 'em!");
            return;
          }
        }
        // Outcome 3: Stay hidden and let bandits flee safely!
        if (ts >= (enc.lootDeadlineTs || 0)) {
          enc.phase = "fleeing";
          enc.outcome = "flee";
          const ex = enc.exitTarget?.x ?? 17;
          const ey = enc.exitTarget?.y ?? enc.y;
          (enc.actors || []).forEach((a, i) => {
            a.tx = ex;
            a.ty = Math.max(1, Math.min(10, ey + (i - 1) * 0.6));
            a.isMoving = true;
            if (i === 0) {
              a.speech = "Clear out before the watch arrives!";
              a.speechUntil = ts + 2400;
            }
          });
          interiors.hooks?.toast?.("🌲 The bandits fled into the wilds. You and your party stayed safe—check the overturned cart.", "info");
        }
      } else if (enc.phase === "fleeing") {
        let allOut = true;
        for (const a of (enc.actors || [])) {
          const dx = a.tx - a.rx, dy = a.ty - a.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.25) {
            allOut = false;
            const st = Math.min(dist, 4.6 * dt);
            a.rx += (dx / dist) * st;
            a.ry += (dy / dist) * st;
            a.walkCycle = (a.walkCycle || 0) + dt * 14;
          }
        }
        if (allOut) {
          enc.phase = "scavenge";
          enc.scavengeOnly = true;
          enc.actors = [];
        }
      } else if (enc.phase === "charging") {
        let allArrived = true;
        for (const a of (enc.actors || [])) {
          if(Math.hypot(a.tx-a.rx,a.ty-a.ry)<=.08&&a.chargePath?.length){
            a.rx=a.tx;a.ry=a.ty;const next=a.chargePath.shift();a.tx=next.x;a.ty=next.y;
          }
          const dx = a.tx - a.rx, dy = a.ty - a.ry;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.08) {
            allArrived = false;
            const st = Math.min(dist, 5.2 * dt);
            a.rx += (dx / dist) * st;
            a.ry += (dy / dist) * st;
            a.walkCycle = (a.walkCycle || 0) + dt * 15;
          } else {
            a.isMoving = false;
          }
        }
        if (allArrived || (ts - (enc.animStartTs || ts)) >= 1500) {
          launchEncounterNow(enc, interiors);
        }
      } else if (enc.phase === "scavenge" && dHero <= 1.05) {
        enc.phase = "done";
        interiors.hooks?.onLivingEventReward?.({
          kind: "scavenge_cart",
          title: "Picked-Over Merchant Cart",
          gold: 12 + Math.floor(Math.random() * 14),
          xp: 12,
          item: "health_potion"
        });
      }
      return;
    }

    // 4. LIVING DISCOVERY (bespoke visible prop/NPC; zero sparkle)
    if (enc.phase === "armed" && dHero <= (enc.triggerRadius || 0.95)) {
      enc.phase = "animating";
      enc.animStartTs = ts;
      interiors.stopWalk?.();
      interiors.hooks?.sfx?.("scroll");
      const alive = (interiors.partyFollowers || []).filter(f => f && !f.downed);
      if (alive.length) {
        alive[0].speech = enc.entry?.companionCallout || enc.entry?.discoverLine || "Look what's up ahead!";
        alive[0].speechUntil = ts + 1700;
      }
    } else if (enc.phase === "animating" && (ts - (enc.animStartTs || ts)) >= 720) {
      launchEncounterNow(enc, interiors);
    }
  }

  function render(ctx, enc, w, h, cw, ch, ts, pulse, speechQueue, interiors) {
    if (!enc || enc.phase === "done") return;
    const u = Math.min(cw, ch);
    const mode = enc.livingMode || "living_discovery";
    const px = (enc.x + 0.5) * cw;
    const py = (enc.y + 0.5) * ch;
    const hx = typeof interiors?.hero?.rx === "number" ? interiors.hero.rx : (interiors?.hero?.x ?? 9);
    const hy = typeof interiors?.hero?.ry === "number" ? interiors.hero.ry : (interiors?.hero?.y ?? 6);
    const dHero = Math.hypot(hx - enc.x, hy - enc.y);
    const isHov = !!enc._hovered;

    // 1. Subtle Survival Awareness Ring for hostile camps / live ambushes
    if ((mode === "camp_stealth" && enc.phase === "armed") || (mode === "merchant_ambush" && (enc.phase === "ambush_live" || enc.phase === "looting"))) {
      if (dHero <= 6.0 || isHov || enc.phase === "ambush_live") {
        const ringR = (enc.alertRadius || 3.6) * u;
        ctx.save();
        ctx.setLineDash([7, 6]);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = enc.stealthPassed
          ? `rgba(74, 222, 128, ${(0.38 + 0.14 * pulse).toFixed(2)})`
          : `rgba(248, 113, 113, ${(0.32 + 0.16 * pulse).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, ringR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // 2. Charging red frame pulse
    if (enc.phase === "charging") {
      ctx.save();
      ctx.strokeStyle = `rgba(220, 38, 38, ${(0.38 + 0.25 * pulse).toFixed(2)})`;
      ctx.lineWidth = 7;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.restore();
    }

    // 3. Render ground prop / atmospheric tell + walking NPC token
    if (mode === "road_merchant" || mode === "merchant_ambush") {
      const m = enc.merchantActor;
      if (m) {
        const cx = (m.cartX + 0.5) * cw, cy = (m.cartY + 0.5) * ch;
        const mx = (m.rx + 0.5) * cw, my = (m.ry + 0.5) * ch;
        drawRoadCart(ctx, enc, cx, cy, mx, my, u, ts);
        const radius = animalRadii[enc.entry.id] || .44;
        const hideBadge = !!enc.entry.roadRole || enc.propType === "prison_wagon";
        drawMiniToken(ctx, mx, my, u * radius, hideBadge ? {...m, hideBadge} : m, ts);
        if (m.speech && ts < (m.speechUntil || 0)) {
          speechQueue.push({ gx: m.rx, gy: m.ry, scale: radius, text: m.speech, variant: "npc" });
        }
      }
    } else if (mode !== "road_patrol") {
      const diorama = enc.sceneProps || [{type:enc.propType||"cairn",x:enc.x,y:enc.y,size:propSize(enc.propType)},...(enc.extraProps||[]).map(p=>({type:p.propType,x:enc.x+p.dx,y:enc.y+p.dy,size:propSize(p.propType)}))];
      for (const p of [...diorama].sort((a,b)=>a.y-b.y)) {
        drawLivingProp(ctx,(p.x+.5)*cw,(p.y+.5)*ch,u*p.size,p.type,ts,pulse,
          {scene:true,hovered:isHov&&Math.abs(p.x-enc.x)+Math.abs(p.y-enc.y)<.1});
      }
      if (enc.friendlyNpc) {
        const fn = enc.friendlyNpc;
        drawMiniToken(ctx, (fn.rx + 0.5) * cw, (fn.ry + 0.5) * ch, u * 0.4, fn, ts);
      }
    }

    // 4. Render hostile actors (camps, charging bandits, fleeing bandits)
    for (const a of (enc.actors || [])) {
      const ax = (a.rx + 0.5) * cw, ay = (a.ry + 0.5) * ch;
      drawMiniToken(ctx, ax, ay, u * (enc.id==="woodland_bear" ? .65 : a.isLeader ? .44 : .36), a, ts);
      if (a.speech && ts < (a.speechUntil || 0)) {
        speechQueue.push({ gx: a.rx, gy: a.ry, scale: a.isLeader ? 0.46 : 0.38, text: a.speech, variant: "enemy" });
      }
    }

    // 5. Clash sparks & live 10s countdown bar during merchant_ambush
    if (mode === "merchant_ambush" && enc.phase === "ambush_live") {
      const spk = Math.sin(ts * 0.03);
      if (spk > 0.25) {
        ctx.save();
        ctx.fillStyle = "rgba(254, 240, 138, 0.9)";
        ctx.beginPath();
        ctx.arc(px + Math.cos(ts * 0.02) * u * 0.3, py - u * 0.1 + Math.sin(ts * 0.02) * u * 0.18, u * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const rem = Math.max(0, ((enc.rescueDeadlineTs || ts) - ts) / 1000);
      drawLabelPill(ctx, px, py - u * 1.15, w, `⏱️ Save ${enc.entry?.propType === "prison_wagon" ? "the Guard" : "the Merchant"}! ${rem.toFixed(1)}s`, "#f87171", "#fef08a", "rgba(127,29,29,0.92)");
    } else if (mode === "merchant_ambush" && enc.phase === "looting") {
      const rem = Math.max(0, ((enc.lootDeadlineTs || ts) - ts) / 1000);
      drawLabelPill(ctx, px, py - u * 1.15, w, `💰 Attack Bandits! ${rem.toFixed(1)}s`, "#fbbf24", "#fef08a", "rgba(69,26,3,0.92)");
    } else if (mode === "merchant_ambush" && enc.phase === "scavenge") {
      drawLabelPill(ctx, px, py - u * 0.85, w, "📦 Abandoned Cart — Scavenge");
    } else if (mode === "road_merchant" && enc.phase === "walking" && !enc.departing) {
      const cartAbove = vehicle(enc) && enc.merchantActor?.cartY < enc.y - .4;
      const labelY = cartAbove && py + u + 14 < h ? py + u : py - u * .95;
      drawLabelPill(ctx, px, labelY, w, enc.entry.hoverLabel || "Traveling Merchant", "#38bdf8", "#e0f2fe", "rgba(12,74,110,0.9)");
    } else if (isHov) {
      const lbl = enc.entry?.hoverLabel || `${enc.entry?.icon || "⛺"} ${enc.entry?.title || "Encounter"}`;
      drawLabelPill(
        ctx, px, py - u * 0.88, w,
        mode === "camp_stealth" && enc.stealthPassed ? `${lbl} (Click to Ambush!)` : lbl,
        mode === "camp_stealth" ? "rgba(248,113,113,0.9)" : "rgba(251,191,36,0.9)"
      );
    }
  }

  function hitTest(enc, px, py, cw, ch) {
    if (!enc || enc.departing || enc.scenePending || enc.phase === "done" || enc.phase === "charging" || enc.phase === "fleeing") return null;
    const rad = Math.max(cw, ch) * 1.18;
    const pts = [{ x: (enc.x + 0.5) * cw, y: (enc.y + 0.5) * ch }];
    if (enc.sceneProps) for(const p of enc.sceneProps) pts.push({x:(p.x+.5)*cw,y:(p.y+.5)*ch,rad:Math.min(cw,ch)*(p.size*.55+.15)});
    if (enc.friendlyNpc) pts.push({x:(enc.friendlyNpc.rx+.5)*cw,y:(enc.friendlyNpc.ry+.5)*ch});
    for(const a of enc.actors||[]) pts.push({x:(a.rx+.5)*cw,y:(a.ry+.5)*ch,rad:Math.min(cw,ch)*.55});
    if (enc.merchantActor) {
      pts.push({ x: (enc.merchantActor.rx + 0.5) * cw, y: (enc.merchantActor.ry + 0.5) * ch });
      const cart = vehicle(enc);
      if (cart) {
        const m = enc.merchantActor;
        // Use the oriented chassis instead of a wide circle beside the road.
        const angle = Math.atan2((m.ry-m.cartY)*ch,(m.rx-m.cartX)*cw);
        const dx = px-(m.cartX+.5)*cw, dy = py-(m.cartY+.5)*ch;
        const length = cart.length * Math.min(cw,ch);
        if (Math.abs(dx*Math.cos(angle)+dy*Math.sin(angle)) < length*.54 &&
            Math.abs(dy*Math.cos(angle)-dx*Math.sin(angle)) < length*.31) pts.push({x:px,y:py});
      }
    }
    if (!enc.sceneProps && Array.isArray(enc.extraProps)) {
      for (const ep of enc.extraProps) {
        if (ep && ep.propType) {
          pts.push({ x: (enc.x + (ep.dx || 0) + 0.5) * cw, y: (enc.y + (ep.dy || 0) + 0.5) * ch });
        }
      }
    }
    for (const p of pts) {
      if (Math.hypot(px - p.x, py - p.y) <= (p.rad ?? rad)) {
        const mode = enc.livingMode || "living_discovery";
        let label = enc.entry?.hoverLabel || `${enc.entry?.icon || "⛺"} ${enc.entry?.title || "Encounter"}`;
        if (mode === "road_merchant") label = enc.entry.hoverLabel || "Traveling Merchant";
        else if (mode === "merchant_ambush" && enc.phase === "ambush_live") label = enc.entry.propType==="prison_wagon" ? "Save the guard!" : "Save the merchant!";
        else if (mode === "merchant_ambush" && enc.phase === "looting") label = "💰 Attack Bandits & Take Everything!";
        else if (mode === "merchant_ambush" && enc.phase === "scavenge") label = "📦 Scavenge Overturned Cart";
        else if (mode === "camp_stealth" && enc.stealthPassed) label = `🗡️ Ambush ${enc.entry?.title || "Camp"} (Surprise!)`;
        return { label, x: enc.x, y: enc.y };
      }
    }
    return null;
  }

  function handleClick(enc, interiors, ts) {
    if (!enc || enc.departing || enc.scenePending || enc.phase === "done") return false;
    const mode = enc.livingMode || "living_discovery";
    const hx = interiors.hero.x, hy = interiors.hero.y;
    const dist = Math.hypot(hx - enc.x, hy - enc.y);

    if (mode === "road_patrol") return false;
    if (mode === "road_merchant" && enc.phase === "walking") {
      if (dist <= 2.1) {
        enc.waitUntil=ts+4500;
        enc.merchantStopped = true;
        if (enc.merchantActor) {
          enc.merchantActor.isMoving = false;
          enc.merchantActor.speech = enc.entry.barks?.[0] || "Ho there! Browse my traveling stock!";
          enc.merchantActor.speechUntil = ts + 3200;
        }
        interiors.stopWalk?.();
        if (enc.entry.roadRole==="story") {
          launchEncounterNow(enc,interiors);
          return true;
        }
        if (enc.entry.roadRole==="circus") {
          interiors.hooks?.offerCircusRide?.(enc);
          return true;
        }
        if (enc.entry.roadRole==="escort") {
          enc.merchantActor.speech="Taking this one to trial. Watch for his friends.";
          return true;
        }
        interiors.hooks?.openRoadMerchantShop?.(enc, { discount: 0, title: enc.entry?.merchantName || "Traveling Road Merchant" });
        return true;
      }
      const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
      if (p?.length) {
        enc.merchantStopped=true; enc.approaching=true; enc.waitUntil=ts+12000;
        enc.merchantActor.isMoving=false;
        interiors.stopWalk?.(); interiors.walkQueue=p; interiors.stepWalk?.(); return true;
      }
      return false;
    }

    if (mode === "merchant_ambush") {
      if (enc.phase === "ambush_live") {
        enc.outcome = "rescue";
        if (dist <= 2.8) { beginChargeHero(enc, interiors, ts, true, "Stay out of this!"); return true; }
        const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
        if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      } else if (enc.phase === "looting") {
        enc.outcome = "take_all";
        if (dist <= 2.8) { beginChargeHero(enc, interiors, ts, true, "They're after the strongbox—attack!"); return true; }
        const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
        if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      } else if (enc.phase === "scavenge") {
        if (dist <= 1.8) {
          enc.phase = "done";
          interiors.hooks?.onLivingEventReward?.({
            kind: "scavenge_cart", title: "Picked-Over Merchant Cart",
            gold: 12 + Math.floor(Math.random() * 14), xp: 12, item: "health_potion"
          });
          return true;
        }
        const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
        if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      }
      return false;
    }

    if (mode === "camp_stealth" && enc.phase === "armed") {
      if (dist <= 2.6 || enc.stealthPassed) {
        beginChargeHero(enc, interiors, ts, enc.stealthPassed);
        return true;
      }
      const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
      if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
      return false;
    }

    if (dist <= (enc.triggerRadius || 1.15)) {
      enc.phase = "animating";
      enc.animStartTs = ts;
      interiors.hooks?.sfx?.("scroll");
      return true;
    }
    const p = interiors.findPath?.(hx, hy, Math.round(enc.x), Math.round(enc.y));
    if (p?.length) { interiors.walkQueue = p; interiors.stepWalk?.(); return true; }
    return false;
  }

  // Interactive in-game Traveling Merchant Trade Modal (Buy & Sell on the Road)
  function roadStock(items,level,rescued=false) {
    const ids=["health_potion","mana_elixir",level>=12?"camping_kit_rare":level>=5?"camping_kit_uncommon":"camping_kit_common"];
    const normal=[],rare=[];
    for(const [id,it] of Object.entries(items)){
      if(!it || it.unique || it.questItem || !(it.value>0) || ids.includes(id)) continue;
      const gear=["weapon","armor","accessory","offhand","cloak"].includes(it.type);
      if(gear && it.rarity==="rare") rare.push(id);
      else if((gear || it.type==="consumable") && it.value<=Math.max(85,level*45)) normal.push(id);
    }
    for(let i=0;i<6 && normal.length;i++){
      ids.push(normal.splice(Math.floor(Math.random()*normal.length),1)[0]);
    }
    const rows=ids.filter(id=>items[id]).map(id=>({id,item:items[id],sold:false}));
    if(rescued && rare.length){
      const affordable=rare.filter(id=>items[id].value<=Math.max(160,level*50));
      const pool=affordable.length?affordable:rare;
      const id=pool[Math.floor(Math.random()*pool.length)];
      rows.unshift({id,item:items[id],sold:false,rescueOnly:true});
    }
    return rows;
  }

  function openTradeModal(cfg) {
    if (typeof document === "undefined") return;
    const { state, itemsDb, stockIds, discount = 0, title = "Traveling Road Merchant", subtitle = "Roadside Caravan Trade", onBuy, onSell, onClose, bindItemInspection, clearItemInspection } = cfg || {};
    if (!state || !itemsDb) return;

    const existing = document.getElementById("modal-road-merchant");
    if (existing) return;

    const modal = document.createElement("div");
    modal.id = "modal-road-merchant";
    modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3";
    let tab = "buy";
    const offsets = { buy: 0, sell: 0 };

    const buyPrice = row => Math.max(1, Math.round((row.item.value || 10) * (1 - (row.rescueOnly ? .4 : discount))));
    const sellPrice = (it) => Math.max(1, Math.floor((it.value || 6) * 0.55));
    const stock = cfg.stock || (stockIds || []).map(id => ({ id, item: itemsDb[id], sold: false })).filter(x => x.item);

    const close = () => {
      clearItemInspection?.();
      modal.remove();
      const caravan=cfg.rescuedMerchant;
      if(caravan?.phase==="trading"){
        caravan.phase="walking";
        const m=caravan.merchantActor;
        m.isMoving=true;
        m.speech="Thanks for saving my hide! Safe travels!";
        m.speechUntil=performance.now()+2800;
      }
      onClose?.(buyPrice);
    };
    const bindInspection = (el, id, opts) => {
      if (!bindItemInspection || !el || !id) return;
      el.setAttribute("role", "button");
      el.tabIndex = 0;
      el.setAttribute("aria-label", "Inspect " + (itemsDb[id]?.name || "item"));
      el.classList.add("focus-visible:outline", "focus-visible:outline-amber-400");
      bindItemInspection(el, id, opts);
      el.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); }
      });
    };
    const render = () => {
      const previous = modal.querySelector("[data-trade-list]");
      if (previous) offsets[previous.dataset.tradeList] = previous.scrollTop;
      clearItemInspection?.();
      const bp = Array.isArray(state.backpack) ? state.backpack : [];
      const rows = tab === "buy"
        ? stock.map((s, idx) => {
            const cost = buyPrice(s);
            const canAfford = (state.gold || 0) >= cost && !s.sold;
            return `<div class="flex items-center justify-between gap-2 rounded-lg border border-stone-700 bg-stone-900/80 px-3 py-2">
              <div data-inspect-buy="${idx}" class="min-w-0 flex-1">
                ${s.rescueOnly ? '<div class="text-xs font-bold text-violet-300">Rare rescue offer &middot; 40% off &middot; One only</div>' : ""}
                <div class="text-sm font-semibold text-amber-200 truncate">${s.item.name}</div>
                <div class="text-[11px] text-stone-400 truncate">${(s.item.desc || s.item.type || "").slice(0, 72)}</div>
              </div>
              <button data-buy="${idx}" ${canAfford ? "" : "disabled"} class="shrink-0 rounded-md px-2.5 py-1 text-xs font-bold border ${canAfford ? "bg-amber-700 hover:bg-amber-600 border-amber-400 text-amber-50" : "bg-stone-800 border-stone-700 text-stone-500 cursor-not-allowed"}">${s.sold ? "Sold" : `🪙 ${cost}g`}</button>
            </div>`;
          }).join("")
        : (bp.length ? bp.map((entry, idx) => {
            const id = typeof entry === "string" ? entry : entry?.id;
            const it = itemsDb[id];
            if (!it) return "";
            const qty = typeof entry === "object" && entry.qty ? entry.qty : 1;
            const val = sellPrice(it);
            return `<div class="flex items-center justify-between gap-2 rounded-lg border border-stone-700 bg-stone-900/80 px-3 py-2">
              <div data-inspect-sell="${idx}" class="min-w-0 flex-1">
                <div class="text-sm font-semibold text-stone-100 truncate">${it.name}${qty > 1 ? ` ×${qty}` : ""}</div>
                <div class="text-[11px] text-stone-400 truncate">${it.type || "item"} • ${it.rarity || "common"}</div>
              </div>
              <button data-sell="${idx}" class="shrink-0 rounded-md bg-emerald-800 hover:bg-emerald-700 border border-emerald-500/70 px-2.5 py-1 text-xs font-bold text-emerald-50">Sell 🪙 ${val}g</button>
            </div>`;
          }).join("") : `<div class="text-center text-xs text-stone-500 py-6">Your backpack is empty.</div>`);

      modal.innerHTML = `<div class="w-full max-w-lg rounded-2xl border border-amber-500/50 bg-stone-950 shadow-2xl overflow-hidden">
        <div class="flex items-center justify-between gap-2 border-b border-stone-800 bg-stone-900 px-4 py-3">
          ${cfg.portrait ? `<img src="${cfg.portrait}" alt="" width="48" height="48" class="shrink-0 rounded-full">` : ""}
          <div class="flex-1 min-w-0">
            <div class="font-display text-lg font-bold text-amber-300">🛒 ${title}</div>
            <div class="text-xs text-stone-400">${subtitle}${discount > 0 ? ` • <span class="text-emerald-300 font-semibold">${Math.round(discount * 100)}% Rescue Discount!</span>` : ""}</div>
          </div>
          <div class="flex items-center gap-3">
            <span class="rounded-full bg-amber-950/90 border border-amber-500/50 px-2.5 py-0.5 text-xs font-bold text-amber-200">🪙 ${state.gold || 0}g</span>
            <button data-close="1" class="rounded-lg border border-stone-700 bg-stone-800 hover:bg-stone-700 px-2.5 py-1 text-xs font-bold text-stone-200">✕</button>
          </div>
        </div>
        <div class="flex gap-2 border-b border-stone-800 bg-stone-900/60 px-4 py-2">
          <button data-tab="buy" class="px-3 py-1 rounded-md text-xs font-bold border ${tab === "buy" ? "bg-amber-700 border-amber-400 text-amber-50" : "bg-stone-800 border-stone-700 text-stone-300"}">Buy Goods</button>
          <button data-tab="sell" class="px-3 py-1 rounded-md text-xs font-bold border ${tab === "sell" ? "bg-emerald-700 border-emerald-400 text-emerald-50" : "bg-stone-800 border-stone-700 text-stone-300"}">Sell from Pack</button>
        </div>
        <div data-trade-list="${tab}" class="max-h-80 overflow-y-auto p-3 space-y-2">${rows || `<div class="text-center text-xs text-stone-500 py-6">Nothing left for sale.</div>`}</div>
      </div>`;

      const list = modal.querySelector("[data-trade-list]");
      if (list) list.scrollTop = offsets[tab];
      modal.querySelectorAll("[data-inspect-buy]").forEach(el => {
        const s = stock[Number(el.dataset.inspectBuy)];
        if (s) bindInspection(el, s.id, { price: buyPrice(s), slotLabel: s.rescueOnly ? "Rescue offer" : "Merchant Stock" });
      });
      modal.querySelectorAll("[data-inspect-sell]").forEach(el => {
        const entry = bp[Number(el.dataset.inspectSell)];
        const id = typeof entry === "string" ? entry : entry?.id;
        if (id && itemsDb[id]) bindInspection(el, id, {
          qty: entry?.qty || 1, price: sellPrice(itemsDb[id]), priceLabel: "Merchant Offer (per item)", slotLabel: "Backpack"
        });
      });
      modal.querySelector("[data-close]")?.addEventListener("click", close);
      modal.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => { tab = btn.dataset.tab; render(); }));
      modal.querySelectorAll("[data-buy]").forEach(btn => btn.addEventListener("click", () => {
        const s = stock[Number(btn.dataset.buy)];
        if (!s || s.sold) return;
        const cost = buyPrice(s);
        if ((state.gold || 0) < cost) return;
        if (onBuy && onBuy(s.id, cost, s.item)) { s.sold = true; render(); }
      }));
      modal.querySelectorAll("[data-sell]").forEach(btn => btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.sell);
        if (onSell && onSell(idx)) render();
      }));
    };

    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.body.appendChild(modal);
    render();
  }

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.LivingEncounters = {
    PROP_SPRITES: EVENT_PROP_SPRITES,
    PROP_BIOMES: EVENT_PROP_BIOMES,
    PROP_SIZE, layoutScene,
    inferPropTypeForPoi,
    drawLivingProp,
    drawSceneZoneProp,
    drawMassivePoiScene,
    initEncounter,
    guardBridge,
    update,
    render,
    hitTest,
    handleClick,
    restoreMerchant, roadStock, openTradeModal
  };
})(window);
