/* Persistent World Economy, Citizen Profiles, Faction Politics & Hidden Roaming Forces */
(function (O) {
  "use strict";

  const DAY_MINUTES = 1440;
  const CITIZEN_NAMES_M = ["Tomas", "Flint", "Orsen", "Reed", "Soren", "Alden", "Bram", "Durn", "Garrett", "Hal", "Joren", "Kip", "Lorn", "Milo", "Nolan", "Otis", "Perrin", "Quin", "Rowan", "Tarin", "Vance", "Willem"];
  const CITIZEN_NAMES_F = ["Anya", "May", "Nell", "Ada", "Clara", "Maren", "Lydia", "Tamsin", "Bess", "Cora", "Daria", "Etta", "Fern", "Greta", "Hanna", "Iris", "Jori", "Kora", "Lena", "Mira", "Nora", "Wren"];
  const FOOD_ITEMS = ["bread", "cheese", "rations", "health_potion", "antidote", "torch"];
  const CRAFT_TARGETS = {
    blacksmith: ["iron_sword", "steel_dagger", "hunting_blade", "fine_steel_blade", "leather_armor", "chainmail", "wooden_shield", "steel_shield"],
    alchemist: ["health_potion", "mana_elixir", "antidote", "greater_potion"],
    scribe: ["scroll_fireball", "scroll_heal", "apprentice_tome", "runed_staff"],
    outfitter: ["torch", "camping_kit_common", "scout_cloak", "travel_cloak"]
  };
  const LOOT_POOLS = {
    emerald_heartland: ["iron_ore", "glowcap_spores", "leather_armor", "hunting_blade", "health_potion"],
    shadowfen: ["glowcap_spores", "shadow_essence", "antidote", "venomfang_blade", "health_potion"],
    highland_moors: ["sea_salt", "bone_dust", "fine_steel_blade", "chainmail", "mana_elixir"],
    ironreach: ["iron_ore", "runed_shards", "dwarven_waraxe", "steel_shield", "greater_potion"],
    sylvan_canopy: ["glowcap_spores", "moonstone_shard", "hunting_blade", "scout_cloak", "health_potion"],
    mystic_reach: ["runed_shards", "moonstone_shard", "runed_staff", "mana_elixir", "apprentice_tome"],
    frostbound_marches: ["frost_essence", "chainmail", "steel_shield", "camping_kit_uncommon", "greater_potion"],
    ashlands: ["obsidian_dust", "alchemical_oil", "ember_staff", "alchemist_bomb", "greater_potion"]
  };

  function seedHash(str) {
    let h = 2166136261;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function rngStep(seed) {
    return (Math.imul(seed >>> 0, 1664525) + 1013904223) >>> 0;
  }

  function pairKey(a, b) {
    return a < b ? a + "|" + b : b + "|" + a;
  }

  function getTowns() {
    const locs = O.NORTARIA_WORLD_GRAPH?.locations || [];
    return locs.filter(l => /^(starter_village|village|town|city|capital_city)$/.test(l.type));
  }

  function getAdjMap() {
    const adj = {};
    for (const r of (O.NORTARIA_WORLD_GRAPH?.routes || [])) {
      (adj[r.from] ||= []).push(r.to);
      (adj[r.to] ||= []).push(r.from);
    }
    return adj;
  }

  function populationForTown(loc) {
    const baseByType = {
      starter_village: 12,
      village: 10,
      town: 16,
      city: 24,
      capital_city: 30
    };
    const bCount = Array.isArray(loc.submaps) && loc.submaps.length ? loc.submaps.length * 3 : 0;
    return Math.max(baseByType[loc.type] || 10, Math.min(34, bCount));
  }

  function baseCoffersForTown(loc) {
    return { starter_village: 260, village: 200, town: 480, city: 950, capital_city: 1600 }[loc.type] || 220;
  }

  function townMapIds(loc) {
    const id = loc.id;
    const prefix = id === "oakhaven_village" ? "" : "poi_" + id;
    return {
      home: id === "oakhaven_village" ? "square" : prefix + "_lot_0",
      market: id === "oakhaven_village" ? "market" : prefix + "_lot_1",
      forge: id === "oakhaven_village" ? "forge" : prefix + "_lot_2",
      tavern: id === "oakhaven_village" ? "tavern" : prefix + "_lot_3",
      guild: id === "oakhaven_village" ? "guild" : prefix + "_lot_0"
    };
  }

  function buildCitizens(loc, count, seed) {
    const maps = townMapIds(loc);
    const roles = ["blacksmith", "assistant", "alchemist", "merchant", "merchant", "guard", "adventurer", "laborer", "laborer", "scribe", "outfitter", "baker"];
    const citizens = [];
    let s = seed;
    for (let i = 0; i < count; i++) {
      s = rngStep(s);
      const female = (s & 1) === 1;
      const pool = female ? CITIZEN_NAMES_F : CITIZEN_NAMES_M;
      const name = pool[(s >>> 2) % pool.length];
      const role = roles[i % roles.length];
      const workMapId = role === "blacksmith" || role === "assistant" ? maps.forge
        : role === "merchant" || role === "alchemist" || role === "scribe" || role === "outfitter" || role === "baker" ? maps.market
        : role === "adventurer" || role === "guard" ? maps.guild
        : maps.home;
      const portraitIdx = ((s >>> 5) % 90) + 1;
      citizens.push({
        id: loc.id + "_cit_" + (i + 1),
        name,
        gender: female ? "female" : "male",
        portrait: "images/tokens/villagers/villager_" + String(portraitIdx).padStart(2, "0") + ".png",
        role,
        homeMapId: maps.home,
        workMapId,
        currentMapId: maps.home,
        gold: 12 + ((s >>> 8) % 28),
        hunger: 20 + ((s >>> 12) % 30),
        goal: "morning_routine",
        carrying: {}
      });
    }
    return citizens;
  }

  function buildInitialStock(loc) {
    const stock = {};
    const add = (id, qty, target) => {
      if (!id) return;
      if (!stock[id]) stock[id] = { qty, target };
      else {
        stock[id].qty += qty;
        stock[id].target = Math.max(stock[id].target, target);
      }
    };
    const M = O.SettlementMarkets;
    if (M?.stock && M?.roster) {
      for (const shop of M.roster(loc)) {
        const list = M.stock(loc, shop, 1) || [];
        for (const it of list) {
          add(it.id, it.qty || 3, Math.max(3, it.qty || 3));
        }
      }
    }
    // Ensure baseline essentials exist in every settlement market
    add("health_potion", 5, 5);
    add("mana_elixir", 3, 3);
    add("iron_sword", 3, 3);
    add("leather_armor", 2, 2);
    add("torch", 6, 6);
    add("bread", 8, 8);
    return stock;
  }

  function buildInitialPolitics() {
    const houses = O.SocietyData?.houses || [];
    const relations = {};
    const pacts = {};
    for (const h of houses) relations[h.id] = {};
    for (let i = 0; i < houses.length; i++) {
      for (let j = i + 1; j < houses.length; j++) {
        const a = houses[i], b = houses[j];
        const rival = a.rival === b.id || b.rival === a.id;
        const val = rival ? -35 : 15;
        relations[a.id][b.id] = val;
        relations[b.id][a.id] = val;
        pacts[pairKey(a.id, b.id)] = rival ? "embargo" : "trade_pact";
      }
    }
    return { relations, pacts, lastShiftDay: 1 };
  }

  const STORAGE_PREFIX = "oak_nortaria_economy_v1:";
  let accountKey = STORAGE_PREFIX + "guest";
  let persistentEco = null;

  function loadStored() {
    if (typeof localStorage === "undefined") return null;
    try {
      const raw = localStorage.getItem(accountKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.v === 1 && parsed.towns ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function saveStored(eco) {
    if (!eco || typeof localStorage === "undefined") return;
    try {
      localStorage.setItem(accountKey, JSON.stringify(eco));
    } catch (_) {}
  }

  function connect(uid) {
    const nextKey = STORAGE_PREFIX + (uid || "guest");
    if (nextKey === accountKey && persistentEco) return;
    accountKey = nextKey;
    persistentEco = loadStored();
  }

  function ensure(state) {
    if (persistentEco && persistentEco.v === 1 && persistentEco.towns) {
      if (state) state.worldEconomy = persistentEco;
      return persistentEco;
    }
    const stored = loadStored();
    if (stored) {
      persistentEco = stored;
      if (state) state.worldEconomy = persistentEco;
      return persistentEco;
    }
    if (state?.worldEconomy && state.worldEconomy.v === 1 && state.worldEconomy.towns) {
      persistentEco = state.worldEconomy;
      saveStored(persistentEco);
      return persistentEco;
    }
    const wt = state?.worldTime || { day: 1, minutes: 480 };
    const absMin = Math.max(0, ((Number(wt.day) || 1) - 1) * DAY_MINUTES + Number(wt.minutes ?? 480));
    const towns = {};
    const houses = O.SocietyData?.houses || [];
    const townList = getTowns();

    for (const loc of townList) {
      const seed = seedHash(loc.id);
      const count = populationForTown(loc);
      const patron = houses.find(h => h.home === loc.id);
      towns[loc.id] = {
        id: loc.id,
        name: loc.name,
        biome: loc.biome,
        factionId: patron ? patron.id : "trade",
        coffers: baseCoffersForTown(loc),
        taxRate: 0.12,
        guardStrength: Math.max(2, Math.floor(count / 4)),
        citizens: buildCitizens(loc, count, seed),
        stock: buildInitialStock(loc),
        supplyDemandLog: [],
        lastDayProcessed: Math.max(1, Number(wt.day) || 1)
      };
    }

    const eco = {
      v: 1,
      seed: 1337,
      lastMinutes: absMin,
      towns,
      politics: buildInitialPolitics(),
      roamingUnits: []
    };
    persistentEco = eco;
    if (state) state.worldEconomy = eco;
    saveStored(eco);
    return eco;
  }

  function totalStockCount(town, ids) {
    let n = 0;
    for (const id of ids) n += town.stock[id]?.qty || 0;
    return n;
  }

  function spawnRoamingUnit(eco, kind, factionId, homeTownId, destNodeId, strength, extra = {}) {
    const adj = getAdjMap();
    const neighbors = adj[homeTownId] || [];
    const target = destNodeId || (neighbors.length ? neighbors[eco.seed % neighbors.length] : homeTownId);
    eco.seed = rngStep(eco.seed);
    eco.roamingUnits.push({
      id: kind + "_" + eco.seed.toString(36),
      kind, // "adventurer_party" | "caravan" | "military_patrol"
      factionId,
      homeTownId,
      currentNodeId: homeTownId,
      destNodeId: target,
      returning: false,
      strength,
      loot: extra.loot || {},
      daysOut: 0
    });
  }

  function runTownHourTick(eco, town, hour) {
    const maps = townMapIds({ id: town.id });
    const adj = getAdjMap();
    const neighbors = adj[town.id] || [];

    // 1. Citizen location & dinner shopping schedule
    for (const c of town.citizens) {
      if (c.role === "adventurer" && c.goal === "on_expedition") continue;
      if (hour >= 7 && hour < 16) {
        c.currentMapId = c.workMapId;
        c.goal = c.role === "blacksmith" ? "forging" : c.role === "assistant" ? "delivering" : "working";
      } else if (hour >= 16 && hour < 19) {
        c.currentMapId = maps.market;
        c.goal = "buying_dinner";
        if (c.hunger > 15) {
          // Buy dinner food/provisions from local market
          const mealItem = town.stock.bread?.qty > 0 ? "bread" : (town.stock.cheese?.qty > 0 ? "cheese" : "rations");
          if (town.stock[mealItem]?.qty > 0 && c.gold >= 2) {
            town.stock[mealItem].qty -= 1;
            c.gold -= 2;
            c.hunger = 0;
          }
        }
      } else if (hour >= 19 && hour < 22) {
        c.currentMapId = maps.tavern;
        c.goal = "evening_rest";
      } else {
        c.currentMapId = maps.home;
        c.goal = "sleeping";
        c.hunger = Math.min(100, (c.hunger || 0) + 12);
      }
    }

    // 2. Demand-driven crafting & Blacksmith Assistant delivery (midday)
    if (hour === 11 || hour === 15) {
      const swordLow = (town.stock.iron_sword?.qty || 0) < (town.stock.iron_sword?.target || 3);
      const potionLow = (town.stock.health_potion?.qty || 0) < (town.stock.health_potion?.target || 5);
      const smith = town.citizens.find(c => c.role === "blacksmith");
      const assistant = town.citizens.find(c => c.role === "assistant");
      const alchemist = town.citizens.find(c => c.role === "alchemist");

      if (smith && (swordLow || hour === 11)) {
        const makeId = swordLow ? "iron_sword" : CRAFT_TARGETS.blacksmith[eco.seed % CRAFT_TARGETS.blacksmith.length];
        eco.seed = rngStep(eco.seed);
        if (assistant) {
          assistant.currentMapId = maps.market;
          assistant.goal = "delivering_" + makeId;
          assistant.carrying[makeId] = (assistant.carrying[makeId] || 0) + 1;
        }
        // Complete delivery into market stock & pay smith
        const entry = (town.stock[makeId] ||= { qty: 0, target: 3 });
        entry.qty += 1;
        if (assistant?.carrying[makeId]) delete assistant.carrying[makeId];
        smith.gold += 8;
        if (assistant) assistant.gold += 3;
      }

      if (alchemist && (potionLow || hour === 15)) {
        const makeId = potionLow ? "health_potion" : "mana_elixir";
        const entry = (town.stock[makeId] ||= { qty: 0, target: 5 });
        entry.qty += 1;
        alchemist.gold += 6;
      }
    }

    // 3. Adventurer Parties: buy gear/potions, delve, and sell loot back!
    if (hour === 9 && neighbors.length) {
      const adv = town.citizens.find(c => c.role === "adventurer" && c.goal !== "on_expedition");
      const supplyHigh = totalStockCount(town, ["iron_sword", "health_potion", "leather_armor"]) >= 8;
      if (adv && (supplyHigh || (eco.seed % 3 === 0))) {
        eco.seed = rngStep(eco.seed);
        // Buy gear & potions from local market before leaving
        for (const gearId of ["health_potion", "iron_sword"]) {
          if ((town.stock[gearId]?.qty || 0) > 1 && adv.gold >= 6) {
            town.stock[gearId].qty -= 1;
            adv.gold -= 6;
          }
        }
        // Town sponsors adventurer from coffers when supply is high
        if (supplyHigh && town.coffers >= 20) {
          town.coffers -= 20;
          adv.gold += 20;
        }
        adv.goal = "on_expedition";
        adv.currentMapId = "world_road";
        const dest = neighbors[eco.seed % neighbors.length];
        spawnRoamingUnit(eco, "adventurer_party", town.factionId, town.id, dest, 10 + (eco.seed % 10));
      }
    }
  }

  function runDailyTick(eco, day) {
    const houses = O.SocietyData?.houses || [];
    const adj = getAdjMap();

    // 1. Wages, Taxes into Settlement Coffers, and Guard Upkeep
    for (const town of Object.values(eco.towns)) {
      let taxCollected = 0;
      for (const c of town.citizens) {
        const wage = c.role === "merchant" ? 10 : c.role === "blacksmith" || c.role === "alchemist" ? 8 : c.role === "guard" ? 6 : 4;
        c.gold += wage;
        const tax = Math.max(1, Math.floor(wage * town.taxRate));
        if (c.gold >= tax) {
          c.gold -= tax;
          taxCollected += tax;
        }
      }
      town.coffers += taxCollected;
      const guardUpkeep = town.guardStrength * 3;
      town.coffers = Math.max(0, town.coffers - guardUpkeep);

      // Replenish baseline food so towns don't starve permanently
      const bread = (town.stock.bread ||= { qty: 0, target: 8 });
      if (bread.qty < 4) bread.qty += 4;
    }

    // 2. Move Hidden Roaming Units across the Nortaria World Graph
    const remaining = [];
    for (const u of eco.roamingUnits) {
      u.daysOut = (u.daysOut || 0) + 1;
      if (!u.returning) {
        u.currentNodeId = u.destNodeId;
        u.returning = true;
        if (u.kind === "adventurer_party") {
          const home = eco.towns[u.homeTownId];
          const pool = LOOT_POOLS[home?.biome] || LOOT_POOLS.emerald_heartland;
          eco.seed = rngStep(eco.seed);
          const itemA = pool[eco.seed % pool.length];
          eco.seed = rngStep(eco.seed);
          const itemB = pool[eco.seed % pool.length];
          u.loot[itemA] = (u.loot[itemA] || 0) + 1;
          u.loot[itemB] = (u.loot[itemB] || 0) + 1;
        }
        remaining.push(u);
      } else {
        // Returned home!
        u.currentNodeId = u.homeTownId;
        const home = eco.towns[u.homeTownId];
        if (home && u.kind === "adventurer_party") {
          for (const [itemId, qty] of Object.entries(u.loot || {})) {
            const entry = (home.stock[itemId] ||= { qty: 0, target: 3 });
            entry.qty += qty;
          }
          const adv = home.citizens.find(c => c.role === "adventurer" && c.goal === "on_expedition");
          if (adv) {
            adv.goal = "returning_home";
            adv.currentMapId = townMapIds({ id: home.id }).market;
            adv.gold += 18;
          }
        }
      }
    }
    eco.roamingUnits = remaining.slice(-40);

    // 3. Faction Politics, Trade Agreements & Military Dispatch
    if (day - (eco.politics.lastShiftDay || 1) >= 2 && houses.length >= 2) {
      eco.politics.lastShiftDay = day;
      eco.seed = rngStep(eco.seed);
      const a = houses[eco.seed % houses.length];
      eco.seed = rngStep(eco.seed);
      const b = houses[eco.seed % houses.length];
      if (a.id !== b.id) {
        const delta = ((eco.seed >>> 4) % 21) - 10; // -10..+10
        const cur = eco.politics.relations[a.id][b.id] || 0;
        const next = Math.max(-100, Math.min(100, cur + delta));
        eco.politics.relations[a.id][b.id] = next;
        eco.politics.relations[b.id][a.id] = next;
        const pk = pairKey(a.id, b.id);
        eco.politics.pacts[pk] = next >= 25 ? "trade_pact" : next <= -45 ? "skirmish" : next <= -20 ? "embargo" : "neutral";

        // If skirmish erupts, factions spend coffers to send military patrols
        if (eco.politics.pacts[pk] === "skirmish") {
          for (const h of [a, b]) {
            const t = eco.towns[h.home];
            const nbrs = adj[h.home] || [];
            if (t && t.coffers >= 35 && nbrs.length) {
              t.coffers -= 35;
              spawnRoamingUnit(eco, "military_patrol", h.id, h.home, nbrs[eco.seed % nbrs.length], t.guardStrength + 4);
            }
          }
        } else if (eco.politics.pacts[pk] === "trade_pact") {
          const tA = eco.towns[a.home], tB = eco.towns[b.home];
          if (tA && tB) {
            spawnRoamingUnit(eco, "caravan", a.id, a.home, b.home, 6);
          }
        }
      }
    }
  }

  function advanceMinutes(state, deltaMinutes) {
    const eco = ensure(state);
    if (!eco || !deltaMinutes || deltaMinutes <= 0) return eco;
    const prev = eco.lastMinutes;
    const next = prev + Math.floor(deltaMinutes);
    const prevHour = Math.floor(prev / 60);
    const nextHour = Math.floor(next / 60);
    const maxHours = Math.min(24 * 14, nextHour - prevHour);

    for (let h = 1; h <= maxHours; h++) {
      const absH = prevHour + h;
      const hourOfDay = ((absH % 24) + 24) % 24;
      for (const town of Object.values(eco.towns)) {
        runTownHourTick(eco, town, hourOfDay);
      }
      if (hourOfDay === 0) {
        const day = Math.floor(absH / 24) + 1;
        runDailyTick(eco, day);
      }
    }
    eco.lastMinutes = next;
    saveStored(eco);
    return eco;
  }

  function getItemPriceInfo(state, settlementId, itemId) {
    const eco = ensure(state);
    const town = eco?.towns?.[settlementId];
    if (!town) return { mult: 1, tag: "", qty: 0, target: 3 };
    const entry = town.stock[itemId];
    const qty = entry ? entry.qty : 0;
    const target = entry ? Math.max(1, entry.target) : 3;
    return stockPriceInfo(qty, target);
  }

  function stockPriceInfo(qty, target) {
    const ratio = qty / target;
    let mult = 1;
    let tag = "";
    if (qty >= target * 2 || ratio >= 2) {
      mult = 0.65;
      tag = "Flooded";
    } else if (ratio >= 1.4) {
      mult = 0.85;
      tag = "Surplus";
    } else if (qty <= 1 || ratio <= 0.35) {
      mult = 1.3;
      tag = "In Demand";
    }
    return { mult, tag, qty, target };
  }

  function recordPlayerTrade(state, settlementId, itemId, deltaQty, goldAmount = 0) {
    const eco = ensure(state);
    const town = eco?.towns?.[settlementId];
    if (!town || !itemId) return;
    const entry = (town.stock[itemId] ||= { qty: 0, target: 3 });
    entry.qty = Math.max(0, entry.qty + deltaQty);
    if (goldAmount > 0) {
      const tax = Math.floor(goldAmount * town.taxRate);
      town.coffers += tax;
    }
    saveStored(eco);
  }

  function getCitizensOnMap(state, mapId) {
    const eco = ensure(state);
    if (!eco || !mapId) return [];
    const out = [];
    for (const town of Object.values(eco.towns)) {
      for (const c of town.citizens) {
        if (c.currentMapId === mapId) {
          // Never expose private gold/tax/inventory on street citizens
          out.push({ id: c.id, name: c.name, gender: c.gender, role: c.role, portrait: c.portrait, goal: c.goal });
        }
      }
    }
    return out;
  }

  function checkNodeEncounter(state, nodeId) {
    const eco = ensure(state);
    if (!eco || !nodeId) return null;
    const day = Math.max(1, Number(state.worldTime?.day) || 1);
    const here = eco.roamingUnits.filter(u =>
      u.greetedDay !== day && (u.currentNodeId === nodeId || u.destNodeId === nodeId)
    );
    if (!here.length) return null;
    const patrols = here.filter(u => u.kind === "military_patrol");
    if (patrols.length >= 2) {
      const a = patrols[0], b = patrols.find(p => p.factionId !== a.factionId);
      if (b && eco.politics.pacts[pairKey(a.factionId, b.factionId)] === "skirmish") {
        return { kind: "faction_skirmish", units: [a, b], day };
      }
    }
    const adv = here.find(u => u.kind === "adventurer_party");
    if (adv) return { kind: "adventurer_party", unit: adv, day };
    return null;
  }

  function markEncountered(state, wfEnc) {
    if (!wfEnc) return;
    const day = wfEnc.day || Math.max(1, Number(state.worldTime?.day) || 1);
    if (wfEnc.unit) wfEnc.unit.greetedDay = day;
    for (const u of (wfEnc.units || [])) u.greetedDay = day;
    if (persistentEco) saveStored(persistentEco);
  }

  function shiftPolitics(state, factionA, factionB, delta) {
    const eco = ensure(state);
    if (!eco || !factionA || !factionB || factionA === factionB) return;
    const cur = eco.politics.relations[factionA]?.[factionB] || 0;
    const next = Math.max(-100, Math.min(100, cur + delta));
    eco.politics.relations[factionA][factionB] = next;
    eco.politics.relations[factionB][factionA] = next;
    eco.politics.pacts[pairKey(factionA, factionB)] =
      next >= 25 ? "trade_pact" : next <= -45 ? "skirmish" : next <= -20 ? "embargo" : "neutral";
    saveStored(eco);
  }

  O.WorldEconomy = {
    connect,
    ensure,
    advanceMinutes,
    getItemPriceInfo,
    stockPriceInfo,
    recordPlayerTrade,
    getCitizensOnMap,
    checkNodeEncounter,
    markEncountered,
    shiftPolitics,
    pairKey
  };
})(window.OAKHAVEN ||= {});
