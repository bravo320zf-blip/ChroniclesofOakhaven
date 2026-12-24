/* ============================================================
   CHRONICLES OF OAKHAVEN — MODULAR CONTENT REGISTRY
   Loads before all data/* packs and js/engine.js.
   Works over both file:// and HTTP with zero build step.
   ============================================================ */
(function (global) {
  "use strict";

  const RARITY_META = {
    common:    { label: "Common",    rank: 1, cls: "bg-stone-800 text-stone-300 border-stone-600/60" },
    uncommon:  { label: "Uncommon",  rank: 2, cls: "bg-emerald-950/90 text-emerald-300 border-emerald-500/60" },
    rare:      { label: "Rare",      rank: 3, cls: "bg-sky-950/90 text-sky-300 border-sky-500/60" },
    very_rare: { label: "Very Rare", rank: 4, cls: "bg-purple-950/90 text-purple-300 border-purple-500/60" },
    legendary: { label: "Legendary", rank: 5, cls: "bg-amber-950/90 text-amber-300 border-amber-500/70" },
    fabled:    { label: "Fabled",    rank: 6, cls: "bg-rose-950/90 text-rose-200 border-rose-400/80" }
  };

  const RARITY_WEIGHTS = {
    common: 55,
    uncommon: 30,
    rare: 12,
    very_rare: 4,
    legendary: 1.5,
    fabled: 0.6
  };

  function getRarityBadgeHtml(rarity) {
    const m = RARITY_META[rarity];
    if (!m) return "";
    return `<span class="px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase tracking-wider ${m.cls}">${m.label}</span>`;
  }

  const SCROLL_MANUAL_VALUE_BY_RARITY = {
    common: 45,
    uncommon: 75,
    rare: 110,
    very_rare: 195,
    legendary: 340,
    fabled: 560
  };

  function slugifySpell(name) {
    return String(name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "");
  }

  const OAKHAVEN = {
    classes: [],
    races: [],
    subclasses: [],
    skills: [],
    spells: [],
    abilities: [],
    items: {},
    shops: {},
    recipes: [],
    npcs: [],
    quests: {},
    RARITY_META,
    RARITY_WEIGHTS,
    getRarityBadgeHtml,

    registerClasses(list) {
      (list || []).forEach(c => {
        if (!c || !c.id) return;
        const idx = this.classes.findIndex(x => x.id === c.id);
        if (idx >= 0) this.classes[idx] = c;
        else this.classes.push(c);
      });
    },

    registerRaces(list) {
      (list || []).forEach(r => {
        if (!r || !r.id) return;
        const idx = this.races.findIndex(x => x.id === r.id);
        if (idx >= 0) this.races[idx] = r;
        else this.races.push(r);
      });
    },

    registerSubclasses(list) {
      (list || []).forEach(sc => {
        if (!sc || !sc.id) return;
        const idx = this.subclasses.findIndex(x => x.id === sc.id);
        if (idx >= 0) this.subclasses[idx] = sc;
        else this.subclasses.push(sc);
      });
    },

    registerSkills(list) {
      (list || []).forEach(sk => {
        if (!sk || !sk.name) return;
        const idx = this.skills.findIndex(x => x.name === sk.name);
        if (idx >= 0) this.skills[idx] = sk;
        else this.skills.push(sk);
      });
    },

    registerSpells(list) {
      (list || []).forEach(sp => {
        if (!sp || !sp.name) return;
        const idx = this.spells.findIndex(x => x.name === sp.name);
        if (idx >= 0) this.spells[idx] = sp;
        else this.spells.push(sp);

        // Auto-register a Spell Scroll in the general loot table for each spell (value scaled by rarity)
        if (!sp.noScroll) {
          const scrollId = sp.scrollId || `scroll_${slugifySpell(sp.name)}`;
          const rarity = sp.scrollRarity || "rare";
          this.items[scrollId] = {
            id: scrollId,
            name: `Spell Scroll: ${sp.name}`,
            type: "spell_scroll",
            rarity,
            unlocksSpell: sp.name,
            value: sp.scrollValue || SCROLL_MANUAL_VALUE_BY_RARITY[rarity] || 110,
            desc: `Use to permanently learn ${sp.name} (${sp.mp} MP).`
          };
        }
      });
    },

    registerAbilities(list) {
      (list || []).forEach(ab => {
        if (!ab || !ab.name) return;
        const idx = this.abilities.findIndex(x => x.name === ab.name);
        if (idx >= 0) this.abilities[idx] = ab;
        else this.abilities.push(ab);

        // Auto-register a Combat Manual in the general loot table for each ability (value scaled by rarity)
        if (!ab.noManual) {
          const manualId = ab.manualId || `manual_${slugifySpell(ab.name)}`;
          const rarity = ab.manualRarity || "rare";
          this.items[manualId] = {
            id: manualId,
            name: `Combat Manual: ${ab.name}`,
            type: "ability_manual",
            rarity,
            unlocksAbility: ab.name,
            value: ab.manualValue || SCROLL_MANUAL_VALUE_BY_RARITY[rarity] || 110,
            desc: `Study to permanently learn ${ab.name} (${ab.cooldown || 3}t Cooldown, 0 MP).`
          };
        }
      });
    },

    registerItems(map) {
      Object.entries(map || {}).forEach(([k, v]) => {
        if (v && v.name) this.items[k] = { id: k, ...v };
      });
    },

    registerShops(map) {
      Object.entries(map || {}).forEach(([k, v]) => {
        if (v) this.shops[k] = v;
      });
    },

    registerRecipes(list) {
      (list || []).forEach(rec => {
        if (!rec || !rec.result) return;
        const idx = this.recipes.findIndex(x => x.result === rec.result);
        if (idx >= 0) this.recipes[idx] = rec;
        else this.recipes.push(rec);
      });
    },

    registerNpcs(list) {
      (list || []).forEach(npc => {
        if (!npc || !npc.id) return;
        const idx = this.npcs.findIndex(x => x.id === npc.id);
        if (idx >= 0) this.npcs[idx] = npc;
        else this.npcs.push(npc);
      });
    },

    registerQuests(map) {
      Object.entries(map || {}).forEach(([k, adv]) => {
        if (adv && adv.title && adv.pages) {
          this.quests[k] = {
            id: k,
            totalPages: adv.totalPages || Object.keys(adv.pages).length,
            ...adv
          };
        }
      });
    }
  };

  // General random loot roller (used by quests at load-time and combat drops)
  function rollRandomLoot(types = null, count = 1, maxRarity = "rare") {
    const allItems = OAKHAVEN.items;
    const maxRank = (RARITY_META[maxRarity] || RARITY_META.rare).rank;

    const candidates = Object.values(allItems).filter(it => {
      if (it.unique || it.id === "novice_cudgel") return false;
      if (types && !types.includes(it.type) &&
          !(types.includes("weapon") && (it.type==="ranged" || it.type==="ammo"))) return false;
      const rKey = it.rarity || "common";
      const rank = (RARITY_META[rKey] || RARITY_META.common).rank;
      return rank <= maxRank;
    });

    const weight=it=>(RARITY_WEIGHTS[it.rarity || "common"] || 20) *
      (it.type==="ranged" || it.type==="ammo" ? 0.24 : 1);
    const picks = [];
    for (let i = 0; i < count && candidates.length > 0; i++) {
      const totalW = candidates.reduce((sum, it) => sum + weight(it), 0);
      let r = Math.random() * totalW;
      let chosen = candidates[0];
      for (const it of candidates) {
        r -= weight(it);
        if (r <= 0) { chosen = it; break; }
      }
      picks.push(chosen.id);
    }
    return picks;
  }

  // Encounter-scaled bonus drop helper (called when defeating enemies in combat)
  function rollEncounterVaultDrop(enemy) {
    const xp = enemy.xp || 25;
    let maxRarity = "common";
    let dropChance = 0.30;

    if (xp >= 150)      { maxRarity = "fabled";    dropChance = 0.85; }
    else if (xp >= 110) { maxRarity = "legendary"; dropChance = 0.65; }
    else if (xp >= 70)  { maxRarity = "very_rare"; dropChance = 0.50; }
    else if (xp >= 45)  { maxRarity = "rare";      dropChance = 0.40; }
    else if (xp >= 30)  { maxRarity = "uncommon";  dropChance = 0.35; }

    if (Math.random() > dropChance) return null;

    const maxRank = (RARITY_META[maxRarity] || RARITY_META.common).rank;
    const rollType = Math.random();
    let types;
    // Rare+ encounters can drop Scrolls/Manuals (22%); Uncommon can drop Manuals (12%); Camping Kits ~10%; Schematics ~26%; Gear/Consumables ~42%
    if (maxRank >= RARITY_META.rare.rank && rollType < 0.22) {
      types = Math.random() < 0.5 ? ["spell_scroll"] : ["ability_manual"];
    } else if (maxRank >= RARITY_META.uncommon.rank && rollType < 0.12) {
      types = ["ability_manual"];
    } else if (rollType < 0.32) {
      types = ["camping_kit"];
    } else if (rollType < 0.58) {
      types = ["schematic"];
    } else {
      types = ["weapon", "armor", "offhand", "accessory", "cloak", "consumable", "bomb", "camping_kit"];
    }

    const rolled = rollRandomLoot(types, 1, maxRarity);
    return rolled[0] || null;
  }

  // Themed crafting material drop roller (used on combat victories & quest completions)
  function pickThemedMaterials(contextText = "", count = 1) {
    const allMats = Object.values(OAKHAVEN.items).filter(it => it && it.type === "material").map(it => it.id);
    if (!allMats.length || count <= 0) return [];
    const txt = String(contextText || "").toLowerCase();
    const themed = [];
    const addIf = (...ids) => ids.forEach(id => { if (OAKHAVEN.items[id] && !themed.includes(id)) themed.push(id); });

    if (/undead|skeleton|ghoul|vampire|lich|wraith|ghost|crypt|tomb|barrow|ossuary|necrom|shadow|night|darakhul/.test(txt)) {
      addIf("bone_dust", "shadow_essence", "obsidian_dust");
    }
    if (/sea|coast|pirate|crab|kraken|tide|reef|harbor|ship|cove|salt|water|river|lake|sahuagin|merfolk/.test(txt)) {
      addIf("sea_salt", "alchemical_oil", "moonstone_shard");
    }
    if (/frost|ice|winter|yeti|glacier|cold|snow|arctic|boreal|rime|frozen/.test(txt)) {
      addIf("frost_essence", "moonstone_shard", "iron_ore");
    }
    if (/dragon|wyrm|drake|wyvern|fire|flame|magma|volcan|ember|inferno|demon|devil|hell|ash/.test(txt)) {
      addIf("dragonscale_scrap", "obsidian_dust", "alchemical_oil");
    }
    if (/arcane|mage|wizard|golem|construct|clockwork|spire|tower|rune|planar|astral|phase|elemental|fey|elf|moon/.test(txt)) {
      addIf("runed_shards", "moonstone_shard", "alchemical_oil");
    }
    if (/forest|wood|swamp|marsh|bog|beast|wolf|bear|spider|mushroom|spore|plant|briar|thorn|fungus|ooze|slime/.test(txt)) {
      addIf("glowcap_spores", "alchemical_oil", "bone_dust");
    }
    if (/dwarf|goblin|hobgoblin|orc|bandit|raider|guard|knight|mine|cavern|cave|forge|iron|steel|ogre|giant|troll/.test(txt)) {
      addIf("iron_ore", "alchemical_oil", "obsidian_dust");
    }

    const pool = themed.length ? themed : allMats;
    const picks = [];
    for (let i = 0; i < count; i++) {
      // 75% chance from themed pool, 25% wildcard from any crafting material so all 11 stay accessible
      const src = (themed.length && Math.random() < 0.75) ? pool : allMats;
      picks.push(src[Math.floor(Math.random() * src.length)]);
    }
    return picks;
  }

  function rollEncounterMaterialDrops(enemy, contextText = "") {
    const xp = (enemy && enemy.xp) || 25;
    let count = 0;
    if (xp >= 120) {
      count = 2 + (Math.random() < 0.5 ? 1 : 0); // Bosses: 2-3 crafting materials
    } else if (xp >= 60) {
      count = 1 + (Math.random() < 0.55 ? 1 : 0); // Tough enemies: 1-2 crafting materials
    } else if (Math.random() < 0.70) {
      count = 1; // Regular enemies: 70% chance of 1 crafting material
    }
    if (count <= 0) return [];
    const blob = `${enemy?.name || ""} ${enemy?.desc || ""} ${enemy?.undead ? "undead" : ""} ${contextText || ""}`;
    return pickThemedMaterials(blob, count);
  }

  OAKHAVEN.rollRandomLoot = rollRandomLoot;
  OAKHAVEN.rollEncounterVaultDrop = rollEncounterVaultDrop;
  OAKHAVEN.pickThemedMaterials = pickThemedMaterials;
  OAKHAVEN.rollEncounterMaterialDrops = rollEncounterMaterialDrops;

  global.OAKHAVEN = OAKHAVEN;
  global.RARITY_META = RARITY_META;
  global.RARITY_WEIGHTS = RARITY_WEIGHTS;
  global.getRarityBadgeHtml = getRarityBadgeHtml;
  global.rollRandomLoot = rollRandomLoot;
  global.rollEncounterVaultDrop = rollEncounterVaultDrop;
  global.pickThemedMaterials = pickThemedMaterials;
  global.rollEncounterMaterialDrops = rollEncounterMaterialDrops;
})(window);
