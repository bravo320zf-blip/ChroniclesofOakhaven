/* ============================================================
   CHRONICLES OF OAKHAVEN — D&D 5e VIRTUAL TABLETOP (VTT) ENGINE
   12x8 Grid (60ft x 40ft, 5ft/square) • Initiative • Movement
   Cover • Difficult Terrain • Opportunity Attacks • Grid AI
   ============================================================ */
(function () {
  window.OAKHAVEN = window.OAKHAVEN || {};

  const COLS = 12;
  const ROWS = 8;
  const TILE = 80; // 960 x 640 internal canvas resolution
  const FT_PER_SQ = 5;

  const imgCache = {};
  function getImg(src, fallbackSrc) {
    if (!src) return fallbackSrc ? getImg(fallbackSrc) : null;
    const key = fallbackSrc ? `${src}|${fallbackSrc}` : src;
    if (imgCache[key]) return imgCache[key];
    const im = new Image();
    im.onload = () => { if (VTT.active) VTT.render(); };
    im.onerror = () => {
      if (fallbackSrc && !im._triedFallback) {
        im._triedFallback = true;
        im.src = fallbackSrc;
      } else {
        im._failed = true;
      }
    };
    im.src = src;
    imgCache[key] = im;
    return im;
  }

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    let s = seed >>> 0 || 1;
    return () => {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function chebyshev(ax, ay, bx, by) {
    return Math.max(Math.abs(ax - bx), Math.abs(ay - by));
  }

  function distFt(ax, ay, bx, by) {
    return chebyshev(ax, ay, bx, by) * FT_PER_SQ;
  }

  // Multi-Tile Creature Footprint Helpers (1x1 Medium/Small/Tiny, 2x2 Large, 3x3 Huge/Gargantuan)
  function unitSize(u) {
    return Math.max(1, Math.min(3, u?.sizeTiles || 1));
  }

  function unitContainsTile(u, tx, ty) {
    if (!u) return false;
    const sz = unitSize(u);
    return tx >= u.x && tx < u.x + sz && ty >= u.y && ty < u.y + sz;
  }

  function tileToUnitChebyshev(tx, ty, u) {
    const sz = unitSize(u);
    const cx = Math.max(u.x, Math.min(tx, u.x + sz - 1));
    const cy = Math.max(u.y, Math.min(ty, u.y + sz - 1));
    return chebyshev(tx, ty, cx, cy);
  }

  function unitChebyshev(a, b) {
    const sa = unitSize(a), sb = unitSize(b);
    let best = Infinity;
    for (let dy = 0; dy < sa; dy++) {
      for (let dx = 0; dx < sa; dx++) {
        const d = tileToUnitChebyshev(a.x + dx, a.y + dy, b);
        if (d < best) best = d;
      }
    }
    return best;
  }

  function unitDistFt(a, b) {
    return unitChebyshev(a, b) * FT_PER_SQ;
  }

  function canUnitFit(grid, ax, ay, sizeTiles, blockedPos) {
    const sz = Math.max(1, Math.min(3, sizeTiles || 1));
    for (let dy = 0; dy < sz; dy++) {
      for (let dx = 0; dx < sz; dx++) {
        const x = ax + dx, y = ay + dy;
        if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
        if (!isWalkable(grid, x, y, blockedPos) || grid[y][x] === "exit") return false;
      }
    }
    return true;
  }

  function findNearestFit(grid, prefX, prefY, desiredSize, blockedPos, reachDist) {
    for (let sz = Math.max(1, Math.min(3, desiredSize || 1)); sz >= 1; sz--) {
      let best = null, bestScore = Infinity;
      for (let y = 0; y <= ROWS - sz; y++) {
        for (let x = 0; x <= COLS - sz; x++) {
          if (!canUnitFit(grid, x, y, sz, blockedPos)) continue;
          let reachPen = 0;
          if (reachDist) {
            for (let dy = 0; dy < sz && reachPen === 0; dy++) {
              for (let dx = 0; dx < sz; dx++) {
                if (!isFinite(reachDist[y + dy]?.[x + dx])) { reachPen = 10000; break; }
              }
            }
          }
          if(reachPen)continue;
          const sc = chebyshev(x, y, prefX, prefY) * 10 + (grid[y][x] === "water" ? 15 : 0) + reachPen;
          if (sc < bestScore) { bestScore = sc; best = { x, y, sizeTiles: sz }; }
        }
      }
      if (best) return best;
    }
    return { x: prefX, y: prefY, sizeTiles: 1 };
  }

  function detectBiome(quest, page, enemy) {
    const hay = [
      quest?.id, quest?.title, quest?.subtitle, quest?.region,
      page?.zone, page?.title, page?.text?.slice(0, 260),
      enemy?.name, enemy?.desc
    ].filter(Boolean).join(" ").toLowerCase();

    if (/\b(volcan\w*|lava|magma|ashland\w*|caldera|cinder\w*|obsidian|salamander|efreet\w*)\b/.test(hay)) return "volcano";
    if (/\b(desert\w*|dune\w*|sandstorm|oasis|mesa|arid|badland\w*|sun temple)\b/.test(hay)) return "desert";
    if (/\b(fey\w*|fairy|faerie|moonlit|feywild|whispering glade|dreamwood|sylvan)\b/.test(hay)) return "fey";
    if (/\b(ice|icy|frost\w*|snow\w*|glacier|tundra|winter|arctic|blizzard|frozen|rime)\b/.test(hay)) return "arctic";
    if (/\b(swamp\w*|marsh\w*|bog|fen|mire|shadowfen|bayou|ooze|sludge)\b/.test(hay)) return "swamp";
    if (/\b(cavern\w*|cave\w*|underdark|mine\w*|tunnel\w*|grotto|chasm|stalactite\w*|underground|spider\w*)\b/.test(hay)) return "cavern";
    if (/\b(ship\w*|harbor\w*|dock\w*|pier\w*|wharf|pirate\w*|lighthouse|kraken|cove|port|galleon|vessel)\b/.test(hay)) return "harbor";
    if (/\b(coast\w*|beach\w*|cliff\w*|tide|tidal|sea|ocean|saltfang|shattered isles|island\w*|reef\w*)\b/.test(hay)) return "coast";
    if (/\b(crypt\w*|tomb\w*|catacomb\w*|grave\w*|barrow\w*|mausoleum|ossuary|necropolis|undead|skeleton\w*|lich\w*|coffin\w*)\b/.test(hay)) return "crypt";
    if (/\b(tavern\w*|inn|flagon|alehouse|lounge|parlor|banquet|ballroom|taproom)\b/.test(hay)) return "tavern";
    if (/\b(roof\w*|rooftop\w*|belltower|balcony|rafter\w*)\b/.test(hay)) return "rooftops";
    if (/\b(tower\w*|citadel\w*|keep|castle|battlement\w*|rampart\w*|spire\w*|fortress)\b/.test(hay)) return "tower";
    if (/\b(forest\w*|wood\w*|grove\w*|glade\w*|thornwood|tree\w*|jungle|canopy|bramble\w*|clearing|emerald heartland)\b/.test(hay)) return "forest";
    if (/\b(city|street\w*|alley\w*|market\w*|square|district\w*|zobeck|guildhall|warehouse|plaza)\b/.test(hay)) return "city";
    if (/\b(ruin\w*|abbey|temple\w*|shrine\w*|monastery|altar|pillar\w*|courtyard|ironreach)\b/.test(hay)) return "ruins";
    if (/\b(plain\w*|moor\w*|meadow\w*|highland\w*|road|trail|hill\w*|camp\w*|caravan|outskirts)\b/.test(hay)) return "plains";
    return "dungeon";
  }

  function isAquaticEnemy(enemy) {
    const hay = `${enemy?.name || ""} ${enemy?.desc || ""}`.toLowerCase();
    return /crab|reef|kraken|shark|sahuagin|merfolk|tentacle|fish|sea|squid|aboleth|water|kelp|lizardfolk|frog|toad|eel|serpent|tide|aquatic|swimmer/.test(hay);
  }

  function pickEnemyIcon(enemy) {
    const hay = `${enemy?.name || ""} ${enemy?.desc || ""}`.toLowerCase();
    if (/dragon|wyrm|drake|wyvern/.test(hay)) return "🐉";
    if (/lich|skeleton|zombie|ghoul|wight|vampire|wraith|ghost|specter|undead|mummy/.test(hay)) return "💀";
    if (/spider|arachnid|ettercap|drider/.test(hay)) return "🕷️";
    if (/wolf|worg|hound|bear|boar|catamount|lion|tiger|beast|rat|bat/.test(hay)) return "🐺";
    if (/crab|kraken|shark|sahuagin|merfolk|tentacle|fish|sea|squid/.test(hay)) return "🦀";
    if (/mage|wizard|sorcerer|warlock|witch|cultist|priest|shaman|necromancer|acolyte/.test(hay)) return "🧙";
    if (/demon|devil|fiend|imp|hell|succubus|gargoyle/.test(hay)) return "👹";
    if (/goblin|kobold|orc|ogre|troll|giant|gnoll|bugbear|hobgoblin/.test(hay)) return "👺";
    if (/golem|clockwork|construct|automaton|statue|armor/.test(hay)) return "🤖";
    if (/ooze|slime|jelly|cube|fungus|myconid|spore|plant|treant/.test(hay)) return "🍄";
    if (/serpent|snake|naga|hydra|basilisk|lizard|medusa/.test(hay)) return "🐍";
    return "⚔️";
  }

  function isRangedEnemy(enemy) {
    const hay = `${enemy?.name || ""} ${enemy?.desc || ""}`.toLowerCase();
    return /archer|bow|crossbow|sniper|ranger|mage|wizard|sorcerer|warlock|witch|cultist|shaman|necromancer|priest|caster|spitter|beholder|eye|pistol|musket|sling|thrower/.test(hay);
  }

  function resolveMapUrl(quest, pageNum, biome) {
    const bm = window.OAKHAVEN.battleMaps || {};
    const qid = quest?.id || "";
    const encKey = `${qid}_p${pageNum}`;
    if (bm.encounters && bm.encounters[encKey]) return { url: bm.encounters[encKey], label: "Encounter Battle Map" };
    if (bm.quests && bm.quests[qid]) return { url: bm.quests[qid], label: "Sourcebook Battle Map" };
    if (bm.biomes && bm.biomes[biome]) return { url: bm.biomes[biome], label: `${biome.charAt(0).toUpperCase() + biome.slice(1)} Battle Map` };
    return { url: null, label: `${biome.charAt(0).toUpperCase() + biome.slice(1)} Grid` };
  }

  function getHeroSpeedFt(heroState) {
    const race = `${heroState?.race || ""} ${heroState?.raceId || ""} ${heroState?.raceName || ""}`.toLowerCase();
    const cls = `${heroState?.className || ""} ${heroState?.cls || ""}`.toLowerCase();
    let spd = 30;
    if (/dwarf|gnome|halfling|kobold|derro/.test(race)) spd = 25;
    if (/elf|centaur|tabaxi|catfolk|satyr/.test(race)) spd = 35;
    if (/monk|barbarian|ranger/.test(cls)) spd += 5;
    if (window.OAKHAVEN.PersistentMagic.skills(heroState,heroState).includes("Athletics")) spd += 5;
    return spd;
  }

  function getHeroWeaponProfile(heroState, itemsDb) {
    const wId = heroState?.equipment?.weapon;
    const w = wId && itemsDb ? itemsDb[wId] : null;
    const hay = `${w?.name || ""} ${w?.desc || ""}`.toLowerCase();
    if (/spear|halberd|pike|glaive|whip|trident|lance|polearm|staff/.test(hay)) {
      return { mode: "reach", meleeReach: 10, rangeFt: 10, name: w?.name || "Reach Weapon" };
    }
    return { mode: "melee", meleeReach: 5, rangeFt: 5, name: w?.name || "Melee Weapon" };
  }

  // Generate deterministic, always-navigable 5e tactical terrain
  function generateTerrain(seed, biome, allowFlee) {
    const rng = makeRng(seed);
    const grid = Array.from({ length: ROWS }, () => Array(COLS).fill("open"));

    // Reserve spawn zones: Hero at (2, 4), Enemy at (9, 3..4)
    const reserved = new Set(["2,4", "2,3", "1,4", "3,4", "9,3", "9,4", "8,3", "8,4", "10,3", "10,4"]);

    // Add 4-6 impassable pillars/walls (symmetric-ish in middle columns 4..7)
    const wallCount = 4 + Math.floor(rng() * 3);
    let placed = 0, tries = 0;
    while (placed < wallCount && tries < 60) {
      tries++;
      const x = 3 + Math.floor(rng() * 6);
      const y = 1 + Math.floor(rng() * (ROWS - 2));
      const k = `${x},${y}`;
      if (reserved.has(k) || grid[y][x] !== "open") continue;
      grid[y][x] = "wall";
      placed++;
    }

    // Add 4-5 Half Cover tiles (+2 AC vs ranged/spells)
    const coverCount = 4 + Math.floor(rng() * 2);
    placed = 0; tries = 0;
    while (placed < coverCount && tries < 60) {
      tries++;
      const x = 2 + Math.floor(rng() * 8);
      const y = 1 + Math.floor(rng() * (ROWS - 2));
      const k = `${x},${y}`;
      if (reserved.has(k) || grid[y][x] !== "open") continue;
      grid[y][x] = "cover";
      placed++;
    }

    // Add 6-9 Difficult Terrain tiles (10ft cost)
    const diffCount = 6 + Math.floor(rng() * 4);
    placed = 0; tries = 0;
    while (placed < diffCount && tries < 80) {
      tries++;
      const x = 1 + Math.floor(rng() * (COLS - 2));
      const y = Math.floor(rng() * ROWS);
      const k = `${x},${y}`;
      if (reserved.has(k) || grid[y][x] !== "open") continue;
      grid[y][x] = "difficult";
      placed++;
    }

    // Escape tiles on left edge if fleeing is permitted
    if (allowFlee) {
      grid[3][0] = "exit";
      grid[4][0] = "exit";
    }

    // Ensure clear path from hero (2,4) to enemy (9,3) — carve open if blocked
    if (!findPath(grid, 2, 4, 9, 3, null)) {
      for (let x = 2; x <= 9; x++) {
        if (grid[4][x] === "wall" || grid[4][x] === "cover") grid[4][x] = "open";
      }
    }

    return grid;
  }

  function isWalkable(grid, x, y, blocked) {
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
    const t = grid[y][x];
    if (t === "wall" || t === "cover" || t === "water" || t === "gap" || t === "lava") return false;
    if (blocked) {
      if (blocked instanceof Set) {
        if (blocked.has(`${x},${y}`)) return false;
      } else if (blocked.x === x && blocked.y === y) {
        return false;
      }
    }
    return true;
  }

  function detectEnemyCount(activeCombat, page) {
    if (activeCombat?.roadTokens?.length) return activeCombat.roadTokens.length;
    if (!activeCombat || activeCombat.isBoss) return 1;
    const name = (activeCombat.name || "").trim();
    const lowName = name.toLowerCase();
    const text = `${name} ${activeCombat.desc || ""} ${(page?.text || "").slice(0, 260)}`.toLowerCase();

    // Keep four-person bands intact when the encounter explicitly names the group.
    if(/\b(?:four|4) (?:bandits|brigands|raiders|archers|soldiers|mercenaries|pirates|cultists|guards)\b/.test(lowName))return 4;
    // Explicit pair/group keywords
    if (/\b(four|4)\s+[a-z-]+/.test(text) && !/\b(four|4)\s+(feet|ft|hours|days|turns|gp|gold|hp|mp|pages|pillars|torches|doors)\b/.test(text)) {
      if (/[a-z]+s\b/.test(lowName) && !/(ss|us|is|os)$/.test(lowName)) return 3;
    }
    if (/\b(three|3)\s+(snarling|hooded|greengloss|giant|fierce|skeletal|armed|prowling|cloaked|goblin|bandit|wolf|wolves|spider|crab|rat|cultist|guard|raider|scout|cutthroat|skeleton|zombie|ghoul|hound|bat|raven|mephit|assassin|sentinel|zealot|knight|mage|wraith|spirit|stalker|husk)/.test(text)) return 3;
    if (/\b(two|2|pair of|twin)\s+/.test(text)) return 2;

    // Plural enemy group name (e.g. "Saltfang Reef-Stalkers", "Oubliette Shadow-Husks", "Marblehead Cliff Crabs")
    if (/\b(twins|pair)\b/.test(lowName)) return 2;
    if (/\b(pack|swarm|band|crew|gang|patrol|trio|choir|raiders|scouts|guards|cutthroats|stalkers|crabs|whelplings|husks|hounds|sentinels|zealots|spiders|bats|ravens|mephits|assassins|goblins|kobolds|bandits|wolves|skeletons|zombies|ghouls|cultists|hunters|wardens|knights|spriggans|thralls|warriors|archers|thugs|pirates|sailors|mercenaries|rats|snakes|vipers|drakes|harpies|gnolls|orcs|trolls|mummies|wights|ghosts|shadows)\b/.test(lowName)) {
      if (/\b(three|trio|choir|pack|swarm|band|crew|gang)\b/.test(lowName)) return 3;
      return 2;
    }
    return 1;
  }

  function makeSingularLabel(name, idx, total) {
    if (total <= 1) return name;
    let base = name.replace(/\b(Twins|Pair|Pack|Swarm|Band|Crew|Gang|Trio|Choir)\b/i, "").trim();
    if (/ies$/i.test(base)) base = base.replace(/ies$/i, "y");
    else if (/ves$/i.test(base)) base = base.replace(/ves$/i, "f");
    else if (/s$/i.test(base) && !/(ss|us|is)$/i.test(base)) base = base.slice(0, -1);
    return `${base} #${idx + 1}`;
  }

  function pickEnemySpawns(grid, primarySpawn, heroSpawn, count, reachDist) {
    const spawns = [{ x: primarySpawn.x, y: primarySpawn.y }];
    if (count <= 1) return spawns;
    const used = new Set([`${primarySpawn.x},${primarySpawn.y}`, `${heroSpawn.x},${heroSpawn.y}`]);
    // Collect candidate dry tiles near primarySpawn, falling back to any walkable tile
    const cands = [];
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const k = `${x},${y}`;
        if (used.has(k)) continue;
        const t = grid[y][x];
        if (!isWalkable(grid, x, y) || t === "exit") continue;
        if (reachDist && !isFinite(reachDist[y]?.[x])) continue;
        const dPrim = chebyshev(x, y, primarySpawn.x, primarySpawn.y);
        const dHero = chebyshev(x, y, heroSpawn.x, heroSpawn.y);
        if (dHero < 2) continue;
        const waterPen = t === "water" ? 20 : 0;
        cands.push({ x, y, score: dPrim * 4 + Math.abs(dHero - 5) + waterPen });
      }
    }
    // Anchor the formation at the authored spawn. Place wings perpendicular to the approach.
    if (count >= 3) {
      const dx=heroSpawn.x-primarySpawn.x,dy=heroSpawn.y-primarySpawn.y;
      const horizontal=Math.abs(dx)>=Math.abs(dy);
      for(let i=1;i<count && cands.length;i++){
        const wing=(i%2 ? 1 : -1)*Math.ceil(i/2);
        const depth=Math.min(2,Math.abs(wing));
        const x=primarySpawn.x+(horizontal ? Math.sign(dx)*depth : wing);
        const y=primarySpawn.y+(horizontal ? wing : Math.sign(dy)*depth);
        const rank=c=>c.score+10*chebyshev(c.x,c.y,x,y);
        cands.sort((a,b)=>rank(a)-rank(b));
        const best=cands.shift();
        spawns.push({x:best.x,y:best.y});
      }
      return spawns;
    }
    cands.sort((a, b) => a.score - b.score);
    for (const c of cands) {
      if (spawns.length >= count) break;
      spawns.push({ x: c.x, y: c.y });
    }
    return spawns;
  }

  function reconstructStepPath(reachable, sx, sy, tx, ty) {
    if (!reachable || !isFinite(reachable.dist?.[ty]?.[tx])) return null;
    const steps = [];
    let cx = tx, cy = ty;
    while (cx !== sx || cy !== sy) {
      const p = reachable.prev?.[cy]?.[cx];
      if (!p) return null;
      const stepCost = reachable.dist[cy][cx] - reachable.dist[p.y][p.x];
      steps.unshift({ x: cx, y: cy, stepCost });
      cx = p.x; cy = p.y;
    }
    return steps;
  }

  // Load real pixel-aligned mapGrid when available, else fallback to clean terrain
  function buildGridForMap(mapUrl, seed, biome, allowFlee) {
    const mapGrids = window.OAKHAVEN?.battleMaps?.mapGrids || {};
    const mg = mapUrl ? mapGrids[mapUrl] : null;
    if (mg && Array.isArray(mg.rows) && mg.rows.length === ROWS) {
      const charMap = { "G": "gap", "L": "lava", ".": "open", "W": "water", "#": "wall", "C": "cover", "D": "difficult" };
      const grid = mg.rows.map(row => row.split("").slice(0, COLS).map(ch => charMap[ch] || "open"));
      const hs = mg.heroSpawn || [2, 4];
      const es = mg.enemySpawn || [9, 3];
      // Place 1-2 reachable Exit tiles along the edge when fleeing is allowed (prefer left edge near hero, fallback to bottom/top/right perimeter)
      if (allowFlee) {
        const reach = computeReachable(grid, hs[0], hs[1], 300, null);
        const canExit = (x, y) => {
          if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
          if (hs[0] === x && hs[1] === y) return false;
          if (es[0] === x && es[1] === y) return false;
          if (!isWalkable(grid, x, y)) return false;
          return isFinite(reach.dist[y]?.[x]);
        };
        const leftOrder = [3, 4, 2, 5, 1, 6, 0, 7];
        const leftCands = leftOrder.filter(y => canExit(0, y)).map(y => [0, y]);
        let picks = leftCands.filter(([x, y]) => grid[y][x] === "open");
        if (picks.length === 0) picks = leftCands;
        if (picks.length === 0) {
          const perim = [];
          const xOrder = [5, 6, 4, 7, 3, 8, 2, 9, 1, 10, 0, 11];
          for (const x of xOrder) if (canExit(x, ROWS - 1)) perim.push([x, ROWS - 1]);
          for (const x of xOrder) if (canExit(x, 0)) perim.push([x, 0]);
          for (const y of leftOrder) if (canExit(COLS - 1, y)) perim.push([COLS - 1, y]);
          const openPerim = perim.filter(([x, y]) => grid[y][x] === "open");
          picks = openPerim.length ? openPerim : perim;
        }
        // An escape square ends movement. Never strand another tile behind it.
        let exits = 0;
        for (const [x, y] of picks) {
          const original = grid[y][x];
          grid[y][x] = "exit";
          const safe = computeReachable(grid, hs[0], hs[1], 300, null, {avoidExit:true}).dist;
          if (grid.some((row,j) => row.some((cell,i) =>
              cell !== "exit" && isFinite(reach.dist[j][i]) && !isFinite(safe[j][i])))) {
            grid[y][x] = original;
          } else if (++exits === 2) break;
        }
      }
      return { grid, heroSpawn: { x: hs[0], y: hs[1] }, enemySpawn: { x: es[0], y: es[1] }, hasRealMapGrid: true };
    }
    return {
      grid: generateTerrain(seed, biome, allowFlee),
      heroSpawn: { x: 2, y: 4 },
      enemySpawn: { x: 9, y: 3 },
      hasRealMapGrid: false
    };
  }

  // Dijkstra shortest path accounting for Difficult Terrain, Water, Flying & Skills
  function computeReachable(grid, startX, startY, maxFt, blockedPos, opts = {}) {
    const isAquatic = typeof opts === "boolean" ? opts : !!opts.isAquatic;
    const flies = typeof opts === "object" && !!opts.flies;
    const ignoreDifficult = typeof opts === "object" && !!opts.ignoreDifficult;
    const dist = Array.from({ length: ROWS }, () => Array(COLS).fill(Infinity));
    const prev = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    dist[startY][startX] = 0;
    const pq = [{ x: startX, y: startY, d: 0 }];

    const dirs = [
      [1, 0], [-1, 0], [0, 1], [0, -1],
      [1, 1], [1, -1], [-1, 1], [-1, -1]
    ];

    while (pq.length) {
      pq.sort((a, b) => a.d - b.d);
      const cur = pq.shift();
      if (cur.d > dist[cur.y][cur.x]) continue;

      for (const [dx, dy] of dirs) {
        const nx = cur.x + dx, ny = cur.y + dy;
        if (!isWalkable(grid, nx, ny, blockedPos)) continue;
        const sz=opts?.sizeTiles||1;
        if ((opts?.avoidExit||sz>1) && !canUnitFit(grid, nx, ny, sz, blockedPos)) continue;
        if (dx !== 0 && dy !== 0) {
          if(!isWalkable(grid,nx,cur.y,blockedPos)||!isWalkable(grid,cur.x,ny,blockedPos))continue;
          if(sz>1&&(!canUnitFit(grid,nx,cur.y,sz,blockedPos)||!canUnitFit(grid,cur.x,ny,sz,blockedPos)))continue;
        }
        const tileType = grid[ny][nx];
        const inDiffZone = VTT.state?.zones?.some(z => z.difficult && z.tiles.has(`${nx},${ny}`));
        const isSlow = !flies && (
          ((tileType === "difficult" || inDiffZone) && !ignoreDifficult) ||
          (tileType === "water" && !isAquatic)
        );
        const stepCost = isSlow ? 10 : 5;
        const nd = cur.d + stepCost;
        if (nd <= maxFt && nd < dist[ny][nx]) {
          dist[ny][nx] = nd;
          prev[ny][nx] = { x: cur.x, y: cur.y };
          pq.push({ x: nx, y: ny, d: nd });
        }
      }
    }
    return { dist, prev };
  }

  function findPath(grid, sx, sy, tx, ty, blockedPos) {
    const { dist, prev } = computeReachable(grid, sx, sy, 300, blockedPos);
    if (!isFinite(dist[ty]?.[tx])) return null;
    const path = [];
    let cx = tx, cy = ty;
    while (cx !== sx || cy !== sy) {
      path.unshift({ x: cx, y: cy, cost: dist[cy][cx] });
      const p = prev[cy][cx];
      if (!p) break;
      cx = p.x; cy = p.y;
    }
    return path;
  }

  // Bresenham Line of Sight & Cover check
  function checkLineAndCover(grid, ax, ay, bx, by) {
    if (!grid || [ax, ay, bx, by].some(v => typeof v !== "number" || !isFinite(v))) return { blocked: false, halfCover: false };
    let x0 = ax, y0 = ay, x1 = bx, y1 = by;
    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    let blocked = false;
    let halfCover = false;

    while (true) {
      if ((x0 !== ax || y0 !== ay) && (x0 !== bx || y0 !== by)) {
        const t = grid[y0]?.[x0];
        if (t === "wall") blocked = true;
        if (t === "cover") halfCover = true;
      }
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x0 += sx; }
      if (e2 < dx) { err += dx; y0 += sy; }
    }
    // Also check if defender is standing directly adjacent to cover on the attacker's side
    if (!halfCover && chebyshev(ax, ay, bx, by) >= 2) {
      const stepX = Math.sign(ax - bx), stepY = Math.sign(ay - by);
      const cx = bx + stepX, cy = by + stepY;
      if (cx >= 0 && cx < COLS && cy >= 0 && cy < ROWS && (grid[cy][cx] === "cover" || grid[cy][cx] === "wall")) {
        halfCover = true;
      }
    }
    return { blocked, halfCover };
  }

  function rollInitiative(dex, bonus = 0) {
    const roll = Math.floor(Math.random() * 20) + 1;
    const mod = Math.floor((dex || 0) / 5) + (bonus || 0);
    return { roll, mod, total: roll + mod, dex: dex || 0 };
  }

  const VTT = {
    active: false,
    rollInitiative,
    canvas: null,
    ctx: null,
    state: null, // VTT battlefield state attached to activeCombat.vtt
    hoverTile: null,
    showGrid: true,
    autoEndTurn: false,
    fx: [], // floating texts & legacy beams/slashes
    vfxList: [], // multi-stage CombatVFX animations & particles
    shakeUntil: 0,
    shakeMag: 0,
    rafId: null,
    callbacks: null,
    cameraMode: "follow", // "follow" (portrait auto-follow + 1-finger drag pan) | "fit" (whole map)
    cameraOx: null,
    cameraOy: null,
    uiZoom: 1,
    cameraManualPan: false,
    lastViewport: { ox: 0, oy: 0, drawW: COLS * TILE, drawH: ROWS * TILE, cssW: COLS * TILE, cssH: ROWS * TILE, isPortrait: false },

    init(activeCombat, heroState, quest, page, itemsDb, callbacks) {
      this.callbacks = callbacks;
      this.magicState=heroState;this.magicItems=itemsDb;
      const magic=window.OAKHAVEN.PersistentMagic;
      magic.prune(heroState);
      const heroForm=magic.form(heroState,heroState);
      this.cameraOx = null;
      this.cameraOy = null;
      this.uiZoom = 1;
      this.cameraManualPan = false;
      const biome = detectBiome(quest, page, activeCombat);
      const seed = hashStr(`${quest?.id || "outskirts"}_${activeCombat.pageNum}_${activeCombat.name}`);
      const mapInfo = resolveMapUrl(quest, activeCombat.pageNum, biome);
      const built = buildGridForMap(mapInfo.url, seed, biome, !!activeCombat.flee);
      const grid = built.grid;
      if (mapInfo.url) getImg(mapInfo.url);

      const partyApi = window.OAKHAVEN?.Party;
      const synInfo = partyApi?.computeCompanySynergies ? partyApi.computeCompanySynergies(heroState, itemsDb) : null;
      const campWatchInit = (activeCombat?.campWatchAlert || ((activeCombat?.isNightAmbush || activeCombat?.isCampAmbush) && synInfo?.watchfulCompany)) ? 2 : 0;

      const heroSpeed = getHeroSpeedFt(heroState)+(heroForm?.move||0);
      const enemySpeed = activeCombat.isBoss ? 30 : 30;
      const heroDerived = callbacks?.getHeroDerived ? callbacks.getHeroDerived() : null;
      const heroDex = (heroDerived?.s?.agility ?? heroState?.baseStats?.agility) || 1;
      const heroSkills = magic.skills(heroState,heroState);
      const heroInitBonus = (heroSkills.includes("Stealth") ? 2 : 0) + (heroSkills.includes("Perception") ? 1 : 0) + campWatchInit;
      const heroInitObj = rollInitiative(heroDex, heroInitBonus);

      const baseEnemyCount = detectEnemyCount(activeCombat, page);
      const extraMinions = Math.max(0, activeCombat.extraMinions || 0);
      const enemyCount = Math.min(8, baseEnemyCount + extraMinions);
      const initReach = computeReachable(grid, built.heroSpawn.x, built.heroSpawn.y, 300, null).dist;
      const spawns = pickEnemySpawns(grid, built.enemySpawn, built.heroSpawn, enemyCount, initReach);
      const monsterArt = window.OAKHAVEN.monsterArt;
      const icon = pickEnemyIcon(activeCombat);
      const isRanged = isRangedEnemy(activeCombat);
      const isAquatic = isAquaticEnemy(activeCombat);
      const totalHp = activeCombat.maxHp;
      const basePerHp = Math.max(4, Math.floor(totalHp / Math.max(1, baseEnemyCount)));
      const perEnemyDmg = Math.max(2, Math.round((activeCombat.dmg || 4) / Math.sqrt(Math.max(1, baseEnemyCount))));

      const sizeInfo = window.OAKHAVEN?.monsterSizes?.getSizeForMonster
        ? window.OAKHAVEN.monsterSizes.getSizeForMonster(activeCombat.name, activeCombat.desc)
        : { size: "Medium", tiles: 1 };
      activeCombat.sizeLabel = sizeInfo.size || "Medium";
      activeCombat.sizeTiles = sizeInfo.tiles || 1;

      const occupiedInit = new Set([`${built.heroSpawn.x},${built.heroSpawn.y}`]);

      // Spawn AI-controlled Party Companions near Hero (skip downed or away on Town Run)
      const rawParty = Array.isArray(heroState?.party) ? heroState.party : [];
      const companions = [];
      for (const comp of rawParty) {
        if (!comp || comp.downed || (comp.hp || 0) <= 0 || comp.townRun) continue;
        const cFit = findNearestFit(grid, built.heroSpawn.x, built.heroSpawn.y, 1, occupiedInit, initReach);
        occupiedInit.add(`${cFit.x},${cFit.y}`);
        const cd = partyApi?.getCompanionDerived ? partyApi.getCompanionDerived(comp, itemsDb) : { s: comp.baseStats || { agility: 4 }, maxHp: comp.hp || 20, maxMp: comp.mp || 8, ac: 11, atk: 4, initMod: 0 };
        const form=magic.form(comp,heroState);
        const wp = partyApi?.getCompanionWeaponProfile ? partyApi.getCompanionWeaponProfile(comp, itemsDb) : { mode: "melee", rangeFt: 5 };
        const tok = partyApi?.getCompanionTokenPaths ? partyApi.getCompanionTokenPaths(comp) : { primarySrc: comp.portraitSrc, fallbackSrc: comp.fallbackSrc };
        if (tok.primarySrc) getImg(tok.primarySrc, tok.fallbackSrc);
        const cSkills = magic.skills(comp,heroState);
        const cInitBonus = (cSkills.includes("Stealth") ? 2 : 0) + (cSkills.includes("Perception") ? 1 : 0) + campWatchInit;
        const initObj = rollInitiative(cd.s?.agility || 1, cInitBonus);
        companions.push({
          id: comp.id,
          compRef: comp,
          name: comp.name,
          classId: comp.classId,
          icon: "🛡️",
          artPath: tok.primarySrc,
          fallbackArtPath: tok.fallbackSrc,
          x: cFit.x, y: cFit.y,
          vx: cFit.x, vy: cFit.y,
          sizeTiles: 1,
          hp: comp.hp,
          maxHp: cd.maxHp,
          mp: comp.mp,
          maxMp: cd.maxMp,
          ac: cd.ac,
          atk: cd.atk,
          dex: cd.s?.agility || 1,
          speed: (cd.speed||30)+(form?.move||0),
          isCompanion: true,
          isRanged: !form && wp.mode === "ranged",
          rangeFt: form?5:(wp.rangeFt||5),
          stance: comp.stance || "balanced",
          initRoll: initObj.roll,
          initMod: initObj.mod,
          initTotal: initObj.total,
          usedSubclassAbilities: [],
          abilityCooldowns: {},
          wildShapeActive: !!form,
          wildShapeForm: form,
          formTokenPath: form?.token||null,
          formIcon: form?.icon||null,
          formScale: form?.scale||1,
          rageActive: false,
          overchargeTurns: 0,
          nextSpellDouble: false,
          huntersMark: false,
          atkBuff: 0,
          atkBuffTurns: 0,
          dmgReduceTurns: null,
          reflectTurns: 0,
          empowerNextSpell: false,
          actionSurgeExtraAttack: false,
          roundsTaken: 0
        });
      }

      const formation = spawns.length<3?null:isRanged?"Staggered volley":"Pincer";
      if(formation)activeCombat.log.unshift(formation+" • "+(isRanged?
        "Shooters spread out and focus on a marked target. Break line of sight.":
        "Wings approach from opposite sides. A narrow passage can stop the flank."));
      const enemies = spawns.map((sp, i) => {
        const isExtraMinion = i >= baseEnemyCount;
        const desiredTiles = isExtraMinion ? 1 : (sizeInfo.tiles || 1);
        const fit = findNearestFit(grid, sp.x, sp.y, desiredTiles, occupiedInit, initReach);
        for (let dy = 0; dy < fit.sizeTiles; dy++) {
          for (let dx = 0; dx < fit.sizeTiles; dx++) {
            occupiedInit.add(`${fit.x + dx},${fit.y + dy}`);
          }
        }
        const hpShare = isExtraMinion
          ? Math.max(6, Math.round(basePerHp * 0.45))
          : ((i === baseEnemyCount - 1) ? Math.max(4, totalHp - basePerHp * (baseEnemyCount - 1)) : basePerHp);
        const eDex = Math.max(4, Math.min(22, (activeCombat.atk || 3) * 2 + (isRanged && !isExtraMinion ? 3 : 0) + (!isExtraMinion && activeCombat.isBoss ? 2 : 0)));
        const eInit = rollInitiative(eDex);
        return {
          id: i,
          wing: formation && i ? (i%2?1:-1):0,
          name: isExtraMinion ? `${activeCombat.name.split(" ")[0]} Minion #${i - baseEnemyCount + 1}` : makeSingularLabel(activeCombat.name, i, baseEnemyCount),
          x: fit.x, y: fit.y,
          vx: fit.x, vy: fit.y,
          sizeLabel: isExtraMinion ? "Medium" : (sizeInfo.size || "Medium"),
          sizeTiles: fit.sizeTiles,
          hp: hpShare,
          maxHp: hpShare,
          dmg: isExtraMinion ? Math.max(2, Math.round(perEnemyDmg * 0.7)) : perEnemyDmg,
          speed: enemySpeed,
          dex: eDex,
          initRoll: eInit.roll,
          initMod: eInit.mod,
          initTotal: eInit.total,
          isRanged: isExtraMinion ? false : isRanged,
          isAquatic,
          icon: isExtraMinion ? "💀" : icon,
          artPath: activeCombat.roadTokens?.[i] || monsterArt.forEnemy(activeCombat, i, isExtraMinion),
          isBoss: !isExtraMinion && !!activeCombat.isBoss && i === 0,
          reactionUsed: false,
          stunned: 0,
          rooted: 0
        };
      });
      if (activeCombat.broodGuard && enemies[baseEnemyCount]) {
        const guard = enemies[baseEnemyCount];
        guard.role = "Guard";
        guard.name = "Phase Spider · Brood Guard";
        guard.artPath = enemies[0].artPath;
        guard.icon = enemies[0].icon;
      }
      // Specialize existing members of organized bands without adding extra turns.
      const mixedBand = heroState.level >= 5 && activeCombat.difficultyId !== "adventurer";
      if(!activeCombat.isBoss && baseEnemyCount >= (mixedBand ? 3 : 4) &&
          /bandit|brigand|raider|archer|soldier|mercenar|pirate|cultist|guard/i.test(activeCombat.name)){
        if (baseEnemyCount >= 4) {
          ["Commander","Guard","Medic"].forEach((role,i)=>{
            enemies[i].role=role;
            enemies[i].name+=" · "+role;
          });
          activeCombat.log.unshift("Commander grants +1 attack within 10 ft. Guard shields adjacent allies from shots. Medic can heal one ally once.");
        }
        // A melee screen for archers, a back-line shooter for melee bands.
        if (mixedBand) {
          for (const member of enemies.slice(0,baseEnemyCount)) member.mixedBand = true;
          // Leave authored tactics intact. Only the current leader charges a pack special.
          if (!activeCombat.abilities?.length && heroState.level >= 5) {
            if (/cultist/i.test(activeCombat.name)) {
              activeCombat.abilities = ["soul_drain"];
              activeCombat.log.unshift("Cultist rite • Break sight with the leader to stop Soul Siphon.");
            } else if (!isRanged && /raider|brigand|pirate/i.test(activeCombat.name)) {
              activeCombat.abilities = ["cleave"];
              activeCombat.log.unshift("Raider sweep • Leave the leader’s reach when Cleave charges.");
            }
          }
          activeCombat.log.unshift("Crossfire • Take cover or leave melee to deny shooters +1 accuracy. Exposed casters draw fire.");
          const specialist = enemies[isRanged ? 1 : baseEnemyCount-1];
          specialist.isRanged = !isRanged;
          if (!specialist.role) {
            specialist.role = isRanged ? "Guard" : "Marksman";
            specialist.name += " · " + specialist.role;
          }
          activeCombat.log.unshift(isRanged ? "The guard closes to melee while archers spread out." :
            "A marksman covers the advance. Break sight or engage up close.");
        }
      }
      if (extraMinions > 0) {
        const sumHp = enemies.reduce((a, b) => a + b.hp, 0);
        activeCombat.hp = sumHp;
        activeCombat.maxHp = sumHp;
      }

      // Build unified Initiative Turn Order (Hero + Companions + Enemies: d20 + Math.floor(DEX / 5))
      const kindRank = { hero: 3, companion: 2, enemy: 1 };
      const turnOrder = [
        { kind: "hero", id: "hero", name: heroState?.name || "Hero", icon: "🛡️", total: heroInitObj.total, roll: heroInitObj.roll, mod: heroInitObj.mod, dex: heroDex },
        ...companions.map(c => ({ kind: "companion", id: c.id, name: c.name.split(" ")[0], icon: "⚔️", total: c.initTotal, roll: c.initRoll, mod: c.initMod, dex: c.dex })),
        ...enemies.map(e => ({ kind: "enemy", id: e.id, name: e.name, icon: e.icon || "👹", total: e.initTotal, roll: e.initRoll, mod: e.initMod, dex: e.dex }))
      ].sort((a, b) => {
        if (b.total !== a.total) return b.total - a.total;
        if (b.dex !== a.dex) return b.dex - a.dex;
        return (kindRank[b.kind] || 0) - (kindRank[a.kind] || 0);
      });

      const firstActor = turnOrder[0] || { kind: "hero" };
      const topEnemyInit = Math.max(...enemies.map(e => e.initTotal));

      const vttState = {
        biome,
        mapUrl: mapInfo.url,
        mapLabel: mapInfo.label,
        hasRealMapGrid: built.hasRealMapGrid,
        grid,
        round: 1,
        turn: firstActor.kind,
        formation,
        turnOrder,
        turnIdx: 0,
        moving: false,
        heroInit: heroInitObj.total,
        enemyInit: topEnemyInit,
        hero: {
          x: built.heroSpawn.x, y: built.heroSpawn.y,
          vx: built.heroSpawn.x, vy: built.heroSpawn.y, // visual interpolated pos
          speed: heroSpeed,
          moveLeft: heroSpeed,
          actionUsed: false,
          bonusUsed: false,
          dodging: false,
          disengaged: false,
          skills: new Set(heroSkills),
          className: (heroState?.className || heroState?.cls || "").toLowerCase(),
          tokenPath: callbacks?.getHeroTokenPath ? callbacks.getHeroTokenPath() : null,
          formTokenPath:heroForm?.token||null,formIcon:heroForm?.icon||null,formScale:heroForm?.scale||1
        },
        companions, // autonomous AI party members
        allies: [], // player-controlled summoned creature tokens!
        activeAllyIdx: -1, // -1 = Hero, >=0 = summoned ally index
        enemies,
        selectedEnemyIdx: 0,
        selectedTarget: enemies[0] ? { kind: "enemy", id: enemies[0].id } : null,
        enemy: enemies[0],
        weapon: heroForm?{mode:"melee",meleeReach:5,rangeFt:5,name:heroForm.name+" Claw"}:getHeroWeaponProfile(heroState,itemsDb),
        zones: [], // persistent AoE spell hazard zones: [{ tiles: Set, hazard, label, dmg, turns, difficult, color }]
        targetMode: null, // { type: "aoe"|"teleport"|"ranged"|"melee", key, spellName, rangeFt, radiusSq, needsLos, onConfirm }
        rangePreview: null, // hover range preview on board without overriding targetMode
        rangeFlash: null, // brief reach perimeter flash when melee is out of reach
        reachable: null
      };

      for (const enemy of enemies) getImg(enemy.artPath, monsterArt.byName["Unknown Creature"]);
      activeCombat.vtt = vttState;
      this.state = vttState;
      this.recomputeHeroReachable();
      this.active = true;
      this.fx = [];
      this.vfxList = [];
      this.shakeUntil = 0;
      this.shakeMag = 0;
      for(const record of magic.list(heroState))if(magic.available(heroState,record.ownerId))this.spawnAlly(record.key,{ownerId:record.ownerId},record);
      this.refreshPetBonds();
      window.OAKHAVEN.PetOrders?.deploy(this,activeCombat);

      const orderStr = turnOrder.map(t => `${t.name} ${t.total} (${t.roll}+${t.mod})`).join(" → ");
      activeCombat.log.unshift(`🎲 Initiative (d20 + DEX/5): ${orderStr}`);

      this.bindCanvas();
      this.startLoop();
      this.updateHud(activeCombat);

      if (this.callbacks?.onInitiativeReady) {
        setTimeout(() => {
          if (this.active) this.callbacks.onInitiativeReady();
        }, 450);
      } else if (vttState.turn !== "hero") {
        setTimeout(() => {
          if (this.active && this.callbacks?.runEnemyTurn) {
            this.callbacks.runEnemyTurn();
          }
        }, 650);
      }
    },

    syncPersistentAllies(){
      if(this.state&&this.magicState)return window.OAKHAVEN.PersistentMagic.sync(this.magicState,this.state.allies);
      return [];
    },
    refreshPetBonds() {
      const O = window.OAKHAVEN, units = this.state?.allies;
      if (!units || !this.magicState || !O.PetBonds) return;
      for (const id of new Set(units.filter(a => a.bond && a.hp > 0).map(a => a.ownerId))) {
        const owner = O.PersistentMagic.owner(this.magicState, id);
        if (!owner) continue;
        const derived = id === "hero" ? this.callbacks.getHeroDerived() : O.Party.getCompanionDerived(owner, this.magicItems);
        O.PetBonds.refresh(units, id, owner, derived);
      }
    },
    summonCapacity(key,ownerId="hero"){
      const m=window.OAKHAVEN.PersistentMagic,s=this.magicState;
      if(!s||!m.available(s,ownerId))return 0;
      this.syncPersistentAllies();
      const c=m.owner(s,ownerId);
      const stats=ownerId==="hero"?this.callbacks?.getHeroDerived?.()?.s:window.OAKHAVEN?.Party?.getCompanionDerived?.(c,this.magicItems)?.s;
      return m.capacity(s,ownerId,key,stats||c.baseStats||c.stats||{});
    },
    stop() {
      window.OAKHAVEN.PetOrders?.close();
      this.syncPersistentAllies();this.magicState=null;
      this.active = false;
      this.state = null;
      this.hoverTile = null;
      this.fx = [];
      this.vfxList = [];
      this.shakeUntil = 0;
      this.shakeMag = 0;
      document.body?.classList.remove("overflow-hidden");
      document.getElementById("combat-log-popover")?.classList.add("hidden");
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    },

    bindCanvas() {
      const canvas = document.getElementById("vtt-battle-canvas");
      if (!canvas) return;
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      if (canvas._vttBound) return;
      canvas._vttBound = true;

      const getTileFromEvent = (e) => {
        const rect = canvas.getBoundingClientRect();
        const vp = this.lastViewport;
        if (!vp || vp.drawW <= 1 || vp.drawH <= 1) return null;
        const screenX = e.clientX - rect.left, screenY = e.clientY - rect.top;
        if (screenX >= vp.safeRight || screenY < (vp.safeTop || 0) || screenY >= (vp.safeBottom ?? rect.height)) return null;
        const localX = screenX - vp.ox;
        const localY = screenY - vp.oy;
        if (localX < 0 || localY < 0 || localX > vp.drawW || localY > vp.drawH) return null;
        const px = localX * ((COLS * TILE) / vp.drawW);
        const py = localY * ((ROWS * TILE) / vp.drawH);
        const gx = Math.floor(px / TILE);
        const gy = Math.floor(py / TILE);
        if (gx < 0 || gx >= COLS || gy < 0 || gy >= ROWS) return null;
        return { x: gx, y: gy };
      };

      // Camera gestures are presentation-only. A drag/pinch must never issue a move.
      let dragMoved = false, startPoint = null, pinchDistance = 0, pinchZoom = 1;
      const pointers = new Map();
      const distance = () => {
        const pts = [...pointers.values()];
        return pts.length >= 2 ? Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y) : 0;
      };
      canvas.addEventListener("pointerdown", e => {
        if (!this.active || e.button === 2) return;
        if (!pointers.size) dragMoved = false;
        pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if (pointers.size === 1) {
          const vp = this.lastViewport;
          startPoint = {x:e.clientX,y:e.clientY,ox:vp.ox,oy:vp.oy};
        } else if (pointers.size === 2) {
          pinchDistance=distance();pinchZoom=this.uiZoom||1;dragMoved=true;
        }
        if (e.pointerType === "touch" || e.button === 1) {
          try {canvas.setPointerCapture(e.pointerId);} catch (_) {}
        }
      });
      canvas.addEventListener("pointermove", e => {
        if (!this.active) return;
        if (!pointers.has(e.pointerId)) {this.hoverTile=getTileFromEvent(e);return;}
        pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if (pointers.size >= 2 && pinchDistance > 0) {
          this.uiZoom=Math.max(1,Math.min(2.75,pinchZoom*distance()/pinchDistance));
          this.cameraOx=null;this.cameraOy=null;this.cameraManualPan=false;dragMoved=true;return;
        }
        if (!startPoint || pointers.size!==1) return;
        const dx=e.clientX-startPoint.x,dy=e.clientY-startPoint.y;
        if (Math.hypot(dx,dy)>8 || dragMoved) {
          dragMoved=true;this.cameraManualPan=true;
          this.cameraOx=startPoint.ox+dx;this.cameraOy=startPoint.oy+dy;
        }
      });
      const finishPointer=e=>{
        pointers.delete(e.pointerId);
        if (!pointers.size){startPoint=null;pinchDistance=0;}
        else {startPoint=null;dragMoved=true;}
      };
      canvas.addEventListener("pointerup",finishPointer);
      canvas.addEventListener("pointercancel",e=>{dragMoved=true;finishPointer(e);});
      canvas.addEventListener("pointerleave",e=>{
        this.hoverTile=null;
        if (!canvas.hasPointerCapture?.(e.pointerId)) finishPointer(e);
      });
      canvas.addEventListener("wheel",e=>{
        if(!this.active)return;e.preventDefault();this.adjustViewZoom(e.deltaY<0?.15:-.15);
      },{passive:false});
      canvas.addEventListener("auxclick",e=>{if(e.button===1)e.preventDefault();});
      canvas.addEventListener("click", (e) => {
        if (!this.active || !this.state) return;
        if (dragMoved) {
          dragMoved = false;
          return;
        }
        const t = getTileFromEvent(e);
        if (!t) return;
        this.handleTileClick(t.x, t.y);
      });
      canvas.addEventListener("contextmenu", (e) => {
        if (this.active && this.state?.targetMode) {
          e.preventDefault();
          this.cancelTargetMode();
        }
      });
      if (!window._vttEscBound) {
        window._vttEscBound = true;
        window.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && this.active && this.state?.targetMode) {
            e.preventDefault();
            this.cancelTargetMode();
          }
        });
      }

      const camBtn = document.getElementById("btn-vtt-cam-mode");
      if (camBtn && !camBtn._vttBound) {
        camBtn._vttBound = true;
        camBtn.addEventListener("click", () => {
          this.cameraMode = this.cameraMode === "follow" ? "fit" : "follow";
          this.cameraManualPan = false;
          this.cameraOx = null;
          this.cameraOy = null;
          this.uiZoom = 1;
        });
      }

      const logToggle = document.getElementById("btn-vtt-log-toggle");
      const logClose = document.getElementById("btn-vtt-log-close");
      const logPop = document.getElementById("combat-log-popover");
      if (logToggle && !logToggle._vttBound) {
        logToggle._vttBound = true;
        logToggle.addEventListener("click", () => {
          if (logPop) logPop.classList.toggle("hidden");
        });
      }
      if (logClose && !logClose._vttBound) {
        logClose._vttBound = true;
        logClose.addEventListener("click", () => {
          if (logPop) logPop.classList.add("hidden");
        });
      }
    },

    getLivingEnemies() {
      if (!this.state) return [];
      return this.state.enemies.filter(e => e.hp > 0);
    },

    getSelectedEnemy() {
      const s = this.state;
      if (!s) return null;
      let sel = s.enemies[s.selectedEnemyIdx];
      if (!sel || sel.hp <= 0) {
        const idx = s.enemies.findIndex(e => e.hp > 0);
        if (idx >= 0) {
          s.selectedEnemyIdx = idx;
          sel = s.enemies[idx];
        } else {
          sel = s.enemies[0];
        }
      }
      s.enemy = sel;
      return sel;
    },

    selectEnemy(enemyObj) {
      const s = this.state;
      if (!s || !enemyObj) return;
      const idx = s.enemies.indexOf(enemyObj);
      if (idx >= 0) {
        s.selectedEnemyIdx = idx;
        s.enemy = enemyObj;
        s.selectedTarget = { kind: "enemy", id: enemyObj.id };
      }
    },

    setHudTarget(targetSpec) {
      const s = this.state;
      if (!s) return;
      s.selectedTarget = targetSpec || null;
      if (targetSpec?.kind === "enemy") {
        const idx = (s.enemies || []).findIndex(e => e.id === targetSpec.id && e.hp > 0);
        if (idx >= 0) {
          s.selectedEnemyIdx = idx;
          s.enemy = s.enemies[idx];
        }
      }
      if (this.callbacks?.onStateChange) this.callbacks.onStateChange();
    },

    getHudTarget() {
      const s = this.state;
      if (!s) return null;
      const st = s.selectedTarget;
      if (st?.kind === "hero") {
        return { kind: "hero", id: "hero", unit: s.hero };
      }
      if (st?.kind === "companion") {
        const comp = (s.companions || []).find(c => c.id === st.id && c.hp > 0);
        if (comp) return { kind: "companion", id: comp.id, unit: comp };
      }
      if (st?.kind === "ally") {
        const ally = (s.allies || []).find(a => a.id === st.id && a.hp > 0);
        if (ally) return { kind: "ally", id: ally.id, unit: ally };
      }
      if (st?.kind === "enemy") {
        const en = (s.enemies || []).find(e => e.id === st.id && e.hp > 0);
        if (en) return { kind: "enemy", id: en.id, unit: en };
      }
      const fallbackEnemy = this.getLivingEnemies().length ? this.getSelectedEnemy() : null;
      if (fallbackEnemy && fallbackEnemy.hp > 0) {
        s.selectedTarget = { kind: "enemy", id: fallbackEnemy.id };
        return { kind: "enemy", id: fallbackEnemy.id, unit: fallbackEnemy };
      }
      return null;
    },

    getActiveUnit() {
      const s = this.state;
      if (!s) return null;
      if (s.activeAllyIdx >= 0) {
        const a = s.allies[s.activeAllyIdx];
        if (a && a.hp > 0 && this.isPlayerSummon(a)) return a;
        s.activeAllyIdx = -1;
      }
      return s.hero;
    },

    getLivingAllies() {
      if (!this.state) return [];
      return (this.state.allies || []).filter(a => a.hp > 0);
    },

    // Missing ownerId means a legacy/player summon; companion ownership is explicit.
    isPlayerSummon(ally) {
      return !!ally && (ally.ownerId == null || ally.ownerId === "hero");
    },

    getPlayerSummons() {
      return this.getLivingAllies().filter(a => this.isPlayerSummon(a));
    },

    selectUnit(allyIdx = -1) {
      const s = this.state;
      if (!s) return;
      if (allyIdx >= 0 && (!s.allies[allyIdx] || s.allies[allyIdx].hp <= 0 || !this.isPlayerSummon(s.allies[allyIdx]))) return;
      s.activeAllyIdx = allyIdx;
      this.cameraManualPan = false;
      this.recomputeHeroReachable();
      const u = this.getActiveUnit();
      if (u) this.spawnFloat(u.x, u.y, allyIdx === -1 ? "🛡️ HERO" : `${u.icon} READY`, "#34d399");
      if (this.callbacks?.onStateChange) this.callbacks.onStateChange();
    },

    spawnAlly(keyOrTpl, custom = null, restored = null) {
      const s = this.state;
      if (!s) return null;
      const bestiary = window.OAKHAVEN?.summonBestiary || {};
      const base = (typeof keyOrTpl === "string" ? bestiary[keyOrTpl] : keyOrTpl) || bestiary.wolf || {
        name: "Summoned Companion", icon: "🐾", hp: 24, ac: 13, speed: 30, atk: 5, dmgDice: "2d6", dmgBonus: 2, dmgType: "physical", rangeFt: 5
      };
      const cfg = Object.assign({}, base, custom || {},restored||{});
      const blocked = this.getBlockedSet(null);
      // Spawn beside the actual summoner, not always beside the hero.
      const summonKey = restored?.key || (typeof keyOrTpl === "string" ? keyOrTpl : "custom:"+(cfg.name||"ally"));
      const sSizeInfo = window.OAKHAVEN?.monsterSizes?.summons?.[summonKey] || { size: "Medium", tiles: 1 };
      const ownerId = cfg.ownerId ?? "hero";
      if(!restored&&this.summonCapacity(summonKey,ownerId)<=0)return null;
      const owner = ownerId === "hero" ? s.hero : (s.companions || []).find(c => c.id === ownerId);
      if (!owner || owner.hp <= 0) return null;
      const ownerReach=computeReachable(s.grid,owner.x,owner.y,300,null).dist;
      const fit = findNearestFit(s.grid, owner.x, owner.y, restored?.sizeTiles||sSizeInfo.tiles||1, blocked,ownerReach);
      if (!fit || !canUnitFit(s.grid, fit.x, fit.y, fit.sizeTiles, blocked)||!Number.isFinite(ownerReach[fit.y]?.[fit.x])) return null;
      const ally = {
        id: s.allies.length,
        isAlly: true,
        ownerId,
        bond: cfg.bond || null,
        ownerName: ownerId === "hero" ? "Hero" : owner.name,
        name: cfg.name,
        icon: cfg.icon || "🐾",
        artPath: cfg.artPath || null,
        x: fit.x, y: fit.y,
        vx: fit.x, vy: fit.y,
        sizeLabel: restored?.sizeLabel || sSizeInfo.size || "Medium",
        sizeTiles: fit.sizeTiles || 1,
        hp: cfg.hp || 24,
        maxHp: cfg.maxHp || cfg.hp || 24,
        ac: cfg.ac || 13,
        speed: cfg.speed || 30,
        moveLeft: cfg.speed || 30,
        actionUsed: false,
        atk: cfg.atk || 5,
        dmgDice: cfg.dmgDice || "2d6",
        dmgBonus: cfg.dmgBonus || 2,
        dmgType: cfg.dmgType || "physical",
        rangeFt: cfg.rangeFt || 5,
        flies: !!cfg.flies,
        stunChance: cfg.stunChance || 0,
        chillTurns: cfg.chillTurns || 0,
        rootTurns: cfg.rootTurns || 0,
        pushFt: cfg.pushFt || 0,
        undeadDouble: !!cfg.undeadDouble,
        dot: cfg.dot || null,
        desc: cfg.desc || ""
      };
      if (ally.artPath) getImg(ally.artPath);
      if(restored){ally.persistentUid=restored.uid;ally.expiresAt=restored.expiresAt;}
      else window.OAKHAVEN.PersistentMagic.register(this.magicState,ally,summonKey);
      s.allies.push(ally);
      if (!restored && ally.bond) {
        this.refreshPetBonds();
        this.syncPersistentAllies();
      }
      this.spawnRingFx(ally.x, ally.y, 1, "#34d399");
      this.spawnFloat(ally.x, ally.y, `${ally.icon} ${ally.name}!`, "#6ee7b7");
      this.recomputeHeroReachable();
      return ally;
    },

    canLand(x, y, blocked, size = 1) {
      return !!this.state && canUnitFit(this.state.grid, x, y, size, blocked);
    },

    getBlockedSet(excludeUnit) {
      const s = this.state;
      const set = new Set();
      if (!s) return set;
      const addUnitTiles = (u) => {
        const sz = unitSize(u);
        for (let dy = 0; dy < sz; dy++) {
          for (let dx = 0; dx < sz; dx++) {
            set.add(`${u.x + dx},${u.y + dy}`);
          }
        }
      };
      if (excludeUnit !== s.hero) addUnitTiles(s.hero);
      for (const c of (s.companions || [])) {
        if (c.hp > 0 && c !== excludeUnit) addUnitTiles(c);
      }
      for (const a of (s.allies || [])) {
        if (a.hp > 0 && a !== excludeUnit) addUnitTiles(a);
      }
      for (const e of s.enemies) {
        if (e.hp > 0 && e !== excludeUnit) addUnitTiles(e);
      }
      return set;
    },

    recomputeHeroReachable() {
      const s = this.state;
      if (!s) return;
      const u = this.getActiveUnit();
      if (!u) return;
      const opts = u.isAlly
        ? { flies: !!u.flies, isAquatic: !!u.flies, sizeTiles:unitSize(u), avoidExit:true }
        : { isAquatic: s.hero.skills?.has("Athletics"), ignoreDifficult: s.hero.skills?.has("Survival") };
      s.reachable = computeReachable(s.grid, u.x, u.y, u.moveLeft, this.getBlockedSet(u), opts);
    },

    applyDamageToEnemy(enemyObj, dmg, activeCombat) {
      const s = this.state;
      if (!s || !enemyObj) return 0;
      const dealt = Math.max(0, dmg);
      enemyObj.hp = Math.max(0, enemyObj.hp - dealt);
      if (enemyObj.hp <= 0) {
        this.spawnFloat(enemyObj.x, enemyObj.y, "💀 SLAIN!", "#fca5a5");
        if (s.enemies.length > 1 && activeCombat) {
          activeCombat.log.unshift(`💀 ${enemyObj.name} falls!`);
        }
      }
      if (activeCombat) {
        activeCombat.hp = s.enemies.reduce((sum, e) => sum + Math.max(0, e.hp), 0);
      }
      this.getSelectedEnemy();
      this.recomputeHeroReachable();
      return dealt;
    },

    applyDamageToSelected(dmg, activeCombat) {
      return this.applyDamageToEnemy(this.getSelectedEnemy(), dmg, activeCombat);
    },

    // Keep individual enemy HP synced if any ability/bomb/DoT/summon reduced activeCombat.hp directly
    syncHpDelta(activeCombat) {
      const s = this.state;
      if (!s || !activeCombat) return;
      const sum = s.enemies.reduce((acc, e) => acc + Math.max(0, e.hp), 0);
      let diff = sum - Math.max(0, activeCombat.hp);
      if (diff <= 0) return;
      while (diff > 0) {
        const tgt = this.getSelectedEnemy();
        if (!tgt || tgt.hp <= 0) break;
        const take = Math.min(tgt.hp, diff);
        tgt.hp -= take;
        diff -= take;
        if (tgt.hp <= 0) {
          this.spawnFloat(tgt.x, tgt.y, "💀 SLAIN!", "#fca5a5");
          if (s.enemies.length > 1) activeCombat.log.unshift(`💀 ${tgt.name} falls!`);
        }
      }
      activeCombat.hp = s.enemies.reduce((acc, e) => acc + Math.max(0, e.hp), 0);
      this.getSelectedEnemy();
      this.recomputeHeroReachable();
    },

    getEnemiesInTiles(tiles) {
      const set = new Set(tiles.map(t => `${t.x},${t.y}`));
      return this.getLivingEnemies().filter(e => {
        const sz = unitSize(e);
        for (let dy = 0; dy < sz; dy++) {
          for (let dx = 0; dx < sz; dx++) {
            if (set.has(`${e.x + dx},${e.y + dy}`)) return true;
          }
        }
        return false;
      });
    },

    startTargetMode(cfg) {
      if (!this.active || !this.state) return false;
      this.state.targetMode = cfg;
      this.state.rangePreview = null;
      this.render();
      if (this.callbacks?.onStateChange) this.callbacks.onStateChange();
      return true;
    },

    cancelTargetMode() {
      if (!this.state) return;
      this.state.targetMode = null;
      this.render();
      if (this.callbacks?.onStateChange) this.callbacks.onStateChange();
    },

    setRangePreview(cfg) {
      if (!this.active || !this.state) return;
      this.state.rangePreview = cfg || null;
    },

    clearRangePreview() {
      if (!this.state) return;
      this.state.rangePreview = null;
    },

    flashMeleeRange(reachFt = 5) {
      if (!this.state) return;
      this.state.rangeFlash = { reachFt: reachFt || 5, born: performance.now(), dur: 950 };
    },

    getEnemiesInRange(rangeFt, needsLos = false, fromUnit = null) {
      const s = this.state;
      if (!s) return [];
      const origin = fromUnit || s.hero;
      return this.getLivingEnemies().filter(e => {
        if (unitDistFt(origin, e) > rangeFt) return false;
        if (needsLos) {
          const los = checkLineAndCover(s.grid, origin.x, origin.y, e.x, e.y);
          if (los.blocked) return false;
        }
        return true;
      });
    },

    getLivingAlliedTargets(rangeFt = 30, allowSelf = true) {
      const s = this.state;
      if (!s) return [];
      const list = [];
      if (allowSelf && s.hero) {
        list.push({ kind: "hero", id: "hero", unit: s.hero, distFt: 0 });
      }
      for (const c of (s.companions || [])) {
        if (!c || c.hp <= 0) continue;
        const d = unitDistFt(s.hero, c);
        if (d <= rangeFt) list.push({ kind: "companion", id: c.id, unit: c, distFt: d });
      }
      for (const a of (s.allies || [])) {
        if (!a || a.hp <= 0) continue;
        const d = unitDistFt(s.hero, a);
        if (d <= rangeFt) list.push({ kind: "ally", id: a.id, unit: a, distFt: d });
      }
      return list;
    },

    confirmAllyTargetById(actorId) {
      const s = this.state;
      if (!this.active || !s || !s.targetMode || s.targetMode.type !== "ally") return { handled: false };
      const tm = s.targetMode;
      if (actorId === "hero") {
        if (!tm.allowSelf) {
          this.spawnFloat(s.hero.x, s.hero.y, "ALLY ONLY!", "#f87171");
          return { handled: true, ok: false, msg: `🤝 ${tm.spellName} targets an Ally Only — pick a companion!` };
        }
        s.targetMode = null;
        s.selectedTarget = { kind: "hero", id: "hero" };
        if (tm.onConfirm) tm.onConfirm({ allyTarget: { kind: "hero", id: "hero", unit: s.hero }, x: s.hero.x, y: s.hero.y, distFt: 0 });
        return { handled: true, ok: true };
      }
      const comp = (s.companions || []).find(c => c.id === actorId);
      if (!comp || comp.hp <= 0) {
        return { handled: true, ok: false, msg: "That companion is fallen and cannot be healed/buffed this way!" };
      }
      const dFt = unitDistFt(s.hero, comp);
      if (dFt > (tm.rangeFt || 30)) {
        this.spawnFloat(comp.x, comp.y, `OUT OF RANGE (${dFt}ft / ${tm.rangeFt || 30}ft)`, "#f87171");
        return { handled: true, ok: false, msg: `${comp.name} is ${dFt}ft away (max ${tm.rangeFt || 30}ft)!` };
      }
      s.targetMode = null;
      s.selectedTarget = { kind: "companion", id: comp.id };
      if (tm.onConfirm) tm.onConfirm({ allyTarget: { kind: "companion", id: comp.id, unit: comp }, x: comp.x, y: comp.y, distFt: dFt });
      return { handled: true, ok: true };
    },

    getAoeTiles(cx, cy, radiusSq) {
      const tiles = [];
      for (let y = Math.max(0, cy - radiusSq); y <= Math.min(ROWS - 1, cy + radiusSq); y++) {
        for (let x = Math.max(0, cx - radiusSq); x <= Math.min(COLS - 1, cx + radiusSq); x++) {
          if (chebyshev(cx, cy, x, y) <= radiusSq && this.state.grid[y][x] !== "wall") {
            tiles.push({ x, y });
          }
        }
      }
      return tiles;
    },

    addHazardZone(tiles, aoeCfg, label, sp = null, delayMs = 0) {
      if (!this.state || !aoeCfg || !Array.isArray(tiles) || tiles.length === 0) return;
      const resolvedHazard = window.OAKHAVEN?.CombatVFX?.resolveHazardType
        ? window.OAKHAVEN.CombatVFX.resolveHazardType(aoeCfg, sp)
        : (typeof aoeCfg.hazard === "string" ? aoeCfg.hazard : "fire");
      const colorMap = {
        fire: "rgba(249, 115, 22, 0.34)",
        oil: "rgba(250, 204, 21, 0.44)",
        frost: "rgba(56, 189, 248, 0.34)",
        acid: "rgba(132, 204, 22, 0.34)",
        poison: "rgba(34, 197, 94, 0.32)",
        necrotic: "rgba(88, 28, 135, 0.36)",
        web: "rgba(226, 232, 240, 0.32)",
        gravity: "rgba(79, 70, 229, 0.36)",
        shadow: "rgba(88, 28, 135, 0.45)",
        psychic: "rgba(236, 72, 153, 0.32)",
        radiant: "rgba(250, 204, 21, 0.32)",
        swarm: "rgba(148, 163, 184, 0.32)"
      };
      let cx = 0, cy = 0;
      for (const t of tiles) { cx += t.x; cy += t.y; }
      cx /= tiles.length; cy /= tiles.length;
      this.state.zones.push({
        tiles: new Set(tiles.map(t => `${t.x},${t.y}`)),
        tileList: tiles,
        centerX: cx,
        centerY: cy,
        radiusSq: aoeCfg.radiusSq || 1,
        hazard: resolvedHazard,
        label: aoeCfg.label || label || "Spell Zone",
        dmg: aoeCfg.hazardDmg || 0,
        hazardDmg: aoeCfg.hazardDmg || 0,
        turns: aoeCfg.turns || 3,
        difficult: !!aoeCfg.difficult,
        born: performance.now() + Math.max(0, delayMs || 0),
        color: colorMap[resolvedHazard] || "rgba(249, 115, 22, 0.34)"
      });
      this.recomputeHeroReachable();
    },

    tickZones(activeCombat) {
      const s = this.state;
      if (!s || !s.zones.length) return;
      for (const z of s.zones) {
        for (const e of this.getLivingEnemies()) {
          const sz = unitSize(e);
          let inZone = false;
          for (let dy = 0; dy < sz && !inZone; dy++) {
            for (let dx = 0; dx < sz && !inZone; dx++) {
              if (z.tiles.has(`${e.x + dx},${e.y + dy}`)) inZone = true;
            }
          }
          if (z.dmg > 0 && inZone && e.hp > 0) {
            this.applyDamageToEnemy(e, z.dmg, activeCombat);
            this.spawnFloat(e.x, e.y, `🔥 -${z.dmg} ${z.label}`, "#fb923c");
            activeCombat.log.unshift(`🔥 ${e.name} stands in ${z.label} and suffers ${z.dmg} dmg!`);
          }
        }
        z.turns--;
      }
      s.zones = s.zones.filter(z => z.turns > 0);
    },

    displaceEnemy(ft, isPull = false, targetEnemy = null) {
      const s = this.state;
      const e = targetEnemy || this.getSelectedEnemy();
      if (!s || !e || !ft) return 0;
      const steps = Math.max(1, Math.floor(ft / FT_PER_SQ));
      let moved = 0;
      const blocked = this.getBlockedSet(e);
      for (let i = 0; i < steps; i++) {
        const dx = Math.sign(isPull ? (s.hero.x - e.x) : (e.x - s.hero.x));
        const dy = Math.sign(isPull ? (s.hero.y - e.y) : (e.y - s.hero.y));
        const nx = e.x + dx, ny = e.y + dy;
        if (!canUnitFit(s.grid,nx,ny,unitSize(e),blocked)||
          (dx&&dy&&(!canUnitFit(s.grid,nx,e.y,unitSize(e),blocked)||!canUnitFit(s.grid,e.x,ny,unitSize(e),blocked))))break;
        e.x = nx; e.y = ny;
        moved += FT_PER_SQ;
      }
      if (moved > 0) {
        this.spawnFloat(e.x, e.y, isPull ? `PULLED ${moved}ft!` : `PUSHED ${moved}ft!`, "#38bdf8");
        this.recomputeHeroReachable();
      }
      return moved;
    },

    // Check which living enemies would get an Opportunity Attack along a path
    findPathOpportunityAttacks(path) {
      const s = this.state;
      const oaSteps = new Set();
      if (!s || !path || !path.length || s.hero.disengaged) return oaSteps;
      let px = s.hero.x, py = s.hero.y;
      const living = this.getLivingEnemies();
      for (let i = 0; i < path.length; i++) {
        const nx = path[i].x, ny = path[i].y;
        for (const e of living) {
          if (!e.reactionUsed && tileToUnitChebyshev(px, py, e) <= 1 && tileToUnitChebyshev(nx, ny, e) > 1) {
            oaSteps.add(i);
          }
        }
        px = nx; py = ny;
      }
      return oaSteps;
    },

    // Move Active Unit (Hero or Summoned Ally) space-by-space along the path, triggering mid-path Opportunity Attacks!
    walkHeroPath(path, onComplete) {
      const s = this.state;
      const unit = this.getActiveUnit();
      if (!s || !unit || !path || !path.length) {
        if (onComplete) onComplete();
        return;
      }
      s.moving = true;
      let idx = 0;
      const stepNext = async () => {
        if (this.state !== s) return;
        if (!this.active || (unit.isAlly && unit.hp <= 0)) {
          if (this.state) this.state.moving = false;
          return;
        }
        if (idx >= path.length) {
          s.moving = false;
          this.recomputeHeroReachable();
          if (this.callbacks?.onStateChange) this.callbacks.onStateChange();
          if (onComplete) onComplete();
          return;
        }
        const prevX = unit.x, prevY = unit.y;
        const step = path[idx++];

        if (!unit.isAlly && s.grid[step.y][step.x] === "exit" && this.callbacks?.confirmExit) {
          const threatened = !unit.disengaged && this.getLivingEnemies().some(e =>
            !e.stunned && !e.reactionUsed && tileToUnitChebyshev(prevX,prevY,e)<=1 &&
            tileToUnitChebyshev(step.x,step.y,e)>1);
          const accepted = await this.callbacks.confirmExit(threatened);
          if (!this.active || this.state !== s) return;
          if (!accepted) {
            s.moving = false;
            this.recomputeHeroReachable();
            this.callbacks.onStateChange?.();
            return;
          }
        }
        // 5e Opportunity Attack check on THIS EXACT STEP against every living enemy
        if (!unit.disengaged && this.callbacks?.triggerOpportunityAttack) {
          for (const e of this.getLivingEnemies()) {
            if (!e.stunned && !e.reactionUsed && tileToUnitChebyshev(prevX, prevY, e) <= 1 && tileToUnitChebyshev(step.x, step.y, e) > 1) {
              e.reactionUsed = true;
              this.callbacks.triggerOpportunityAttack(e, unit.isAlly ? unit : null);
              if (!this.active || (unit.isAlly && unit.hp <= 0)) {
                if (this.state) this.state.moving = false;
                return;
              }
            }
          }
        }

        unit.x = step.x;
        unit.y = step.y;
        unit.moveLeft = Math.max(0, unit.moveLeft - step.stepCost);
        this.spawnFloat(step.x, step.y, `-${step.stepCost}ft`, "#93c5fd");

        if (!unit.isAlly && s.grid[step.y][step.x] === "exit" && this.callbacks?.onStepExit) {
          s.moving = false;
          this.callbacks.onStepExit();
          return;
        }

        if (this.callbacks?.onStateChange) this.callbacks.onStateChange();
        setTimeout(stepNext, 135);
      };
      stepNext();
    },

    handleTileClick(tx, ty) {
      const s = this.state;
      if (!s || s.turn !== "hero" || s.moving) return;

      // Handle interactive Teleport / AoE / Ranged / Melee target mode first!
      if (s.targetMode) {
        const tm = s.targetMode;
        if (tm.type === "teleport") {
          const dFt = distFt(s.hero.x, s.hero.y, tx, ty);
          if (dFt > (tm.rangeFt || 30)) {
            this.spawnFloat(tx, ty, `OUT OF RANGE (${dFt}ft)`, "#f87171");
            return;
          }
          if (!this.canLand(tx, ty, this.getBlockedSet(s.hero))) {
            this.spawnFloat(tx, ty, "No safe landing", "#fca5a5");
            return;
          }
          const ox = s.hero.x, oy = s.hero.y;
          s.hero.x = tx; s.hero.y = ty;
          s.hero.vx = tx; s.hero.vy = ty;
          s.targetMode = null;
          this.recomputeHeroReachable();
          this.playAbilityVfx({ kind: "spell", obj: { name: tm.spellName, teleportFt: tm.rangeFt, dmgType: "shadow" }, fromTile: { x: ox, y: oy }, toTile: { x: tx, y: ty }, targeting: { mode: "teleport", rangeFt: tm.rangeFt } });
          this.spawnFloat(tx, ty, "✨ BLINK!", "#e879f9");
          if (tm.onConfirm) tm.onConfirm({ x: tx, y: ty, hitEnemies: [], hitEnemy: false, tiles: [] });
          return;
        }
        if (tm.type === "aoe") {
          const dFt = distFt(s.hero.x, s.hero.y, tx, ty);
          if (dFt > (tm.rangeFt || 30)) {
            this.spawnFloat(tx, ty, `OUT OF RANGE (${dFt}ft)`, "#f87171");
            return;
          }
          const tiles = this.getAoeTiles(tx, ty, tm.radiusSq || 1);
          const hitEnemies = this.getEnemiesInTiles(tiles);
          s.targetMode = null;
          if (tm.onConfirm) tm.onConfirm({ x: tx, y: ty, hitEnemies, hitEnemy: hitEnemies.length > 0, tiles });
          return;
        }
        if (tm.type === "ally") {
          if (tx === s.hero.x && ty === s.hero.y) {
            if (!tm.allowSelf) {
              this.spawnFloat(s.hero.x, s.hero.y, "ALLY ONLY!", "#f87171");
              return;
            }
            s.targetMode = null;
            s.selectedTarget = { kind: "hero", id: "hero" };
            if (tm.onConfirm) tm.onConfirm({ allyTarget: { kind: "hero", id: "hero", unit: s.hero }, x: s.hero.x, y: s.hero.y, distFt: 0 });
            return;
          }
          const clickedComp = (s.companions || []).find(c => c.hp > 0 && unitContainsTile(c, tx, ty));
          if (clickedComp) {
            const dFt = unitDistFt(s.hero, clickedComp);
            if (dFt > (tm.rangeFt || 30)) {
              this.spawnFloat(clickedComp.x, clickedComp.y, `OUT OF RANGE (${dFt}ft / ${tm.rangeFt || 30}ft)`, "#f87171");
              return;
            }
            s.targetMode = null;
            s.selectedTarget = { kind: "companion", id: clickedComp.id };
            if (tm.onConfirm) tm.onConfirm({ allyTarget: { kind: "companion", id: clickedComp.id, unit: clickedComp }, x: clickedComp.x, y: clickedComp.y, distFt: dFt });
            return;
          }
          const clickedAlly = (s.allies || []).find(a => a.hp > 0 && unitContainsTile(a, tx, ty));
          if (clickedAlly) {
            const dFt = unitDistFt(s.hero, clickedAlly);
            if (dFt > (tm.rangeFt || 30)) {
              this.spawnFloat(clickedAlly.x, clickedAlly.y, `OUT OF RANGE (${dFt}ft / ${tm.rangeFt || 30}ft)`, "#f87171");
              return;
            }
            s.targetMode = null;
            s.selectedTarget = { kind: "ally", id: clickedAlly.id };
            if (tm.onConfirm) tm.onConfirm({ allyTarget: { kind: "ally", id: clickedAlly.id, unit: clickedAlly }, x: clickedAlly.x, y: clickedAlly.y, distFt: dFt });
            return;
          }
          this.cancelTargetMode();
          return;
        }
        if (tm.type === "ranged" || tm.type === "melee") {
          const clickedEnemy = s.enemies.find(e => e.hp > 0 && unitContainsTile(e, tx, ty));
          if (!clickedEnemy) {
            this.cancelTargetMode();
            return;
          }
          const dFt = unitDistFt(s.hero, clickedEnemy);
          if (dFt > (tm.rangeFt || 5)) {
            this.spawnFloat(clickedEnemy.x, clickedEnemy.y, `OUT OF RANGE (${dFt}ft / ${tm.rangeFt}ft)`, "#f87171");
            return;
          }
          const los = checkLineAndCover(s.grid, s.hero.x, s.hero.y, clickedEnemy.x, clickedEnemy.y);
          if (tm.needsLos && los.blocked) {
            this.spawnFloat(clickedEnemy.x, clickedEnemy.y, "FULL COVER!", "#f87171");
            return;
          }
          this.selectEnemy(clickedEnemy);
          s.targetMode = null;
          if (tm.onConfirm) tm.onConfirm({ target: clickedEnemy, x: clickedEnemy.x, y: clickedEnemy.y, distFt: dFt, los });
          return;
        }
      }

      // Clicking Hero token -> switch control or target Hero in HUD!
      if (tx === s.hero.x && ty === s.hero.y) {
        if (s.activeAllyIdx !== -1) {
          this.selectUnit(-1);
        } else {
          this.setHudTarget({ kind: "hero", id: "hero" });
        }
        return;
      }

      // Clicking a living Companion token -> inspect/target Companion in Top-Center Target HUD!
      const clickedCompIdx = (s.companions || []).findIndex(c => c.hp > 0 && unitContainsTile(c, tx, ty));
      if (clickedCompIdx >= 0) {
        const comp = s.companions[clickedCompIdx];
        this.spawnFloat(tx, ty, "🎯 TARGET", "#34d399");
        this.setHudTarget({ kind: "companion", id: comp.id });
        return;
      }

      // Clicking a living Summoned Ally token (any tile of its footprint) -> switch control & inspect!
      const clickedAllyIdx = (s.allies || []).findIndex(a => a.hp > 0 && unitContainsTile(a, tx, ty));
      if (clickedAllyIdx >= 0) {
        const ally = s.allies[clickedAllyIdx];
        if (this.isPlayerSummon(ally)) {
          s.selectedTarget = { kind: "ally", id: ally.id };
          this.selectUnit(clickedAllyIdx);
        } else {
          this.setHudTarget({ kind: "ally", id: ally.id });
          this.spawnFloat(ally.x, ally.y, "NPC CONTROLLED", "#93c5fd");
        }
        return;
      }

      // Clicking a living enemy token (any tile of its 1x1 / 2x2 / 3x3 footprint) -> select or attack!
      const clickedIdx = s.enemies.findIndex(e => e.hp > 0 && unitContainsTile(e, tx, ty));
      if (clickedIdx >= 0) {
        const clickedE = s.enemies[clickedIdx];
        if (s.selectedEnemyIdx !== clickedIdx || s.selectedTarget?.kind !== "enemy" || s.selectedTarget?.id !== clickedE.id) {
          s.selectedEnemyIdx = clickedIdx;
          s.enemy = clickedE;
          s.selectedTarget = { kind: "enemy", id: clickedE.id };
          this.spawnFloat(tx, ty, "🎯 TARGET", "#fbbf24");
          if (this.callbacks?.onStateChange) this.callbacks.onStateChange();
          return;
        }
        if (this.callbacks?.onClickEnemy) this.callbacks.onClickEnemy();
        return;
      }

      // Clicking reachable square -> walk Active Unit space-by-space along shortest path!
      const unit = this.getActiveUnit();
      const path = reconstructStepPath(s.reachable, unit.x, unit.y, tx, ty);
      if (!path || !path.length) return;
      this.walkHeroPath(path);
    },

    routeReport(path,unit,attacking=false) {
      const foes=this.getLivingEnemies(), threats=new Set();
      let cost=0,prev=unit;
      for(const step of path){
        cost+=step.stepCost;
        for(const e of foes)if(!unit.disengaged && !e.stunned && !e.reactionUsed &&
          tileToUnitChebyshev(prev.x,prev.y,e)<=1 && tileToUnitChebyshev(step.x,step.y,e)>1)threats.add(e);
        prev=step;
      }
      const protectedFrom=foes.filter(e=>{
        const sight=checkLineAndCover(this.state.grid,e.x,e.y,prev.x,prev.y);
        return sight.blocked||sight.halfCover;
      }).length;
      return ["Tile "+(prev.x+1)+", "+(prev.y+1),cost+" ft • "+(unit.moveLeft-cost)+" ft left",
        attacking?"Strike spends your action":unit.actionUsed?"Action spent":"Action available after moving",
        "Cover from "+protectedFrom+"/"+foes.length+" foes",
        threats.size?"Opportunity attacks from "+[...threats].map(e=>e.name).join(", "):"No opportunity attacks"].join(" • ");
    },

    // Auto-step hero into melee reach of selected enemy (returns path or immediate ok)
    tryAutoApproach(reachFt) {
      const s = this.state;
      const target = this.getSelectedEnemy();
      if (!s || !target) return { ok: true, moved: 0, path: [] };
      const curDist = unitDistFt(s.hero, target);
      if (curDist <= reachFt) return { ok: true, moved: 0, path: [] };

      const reachSq = Math.max(1, Math.floor(reachFt / FT_PER_SQ));
      let best = null;
      let bestCost = Infinity;
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (tileToUnitChebyshev(x, y, target) <= reachSq) {
            const c = s.reachable?.dist?.[y]?.[x];
            if (isFinite(c) && c <= s.hero.moveLeft && c < bestCost) {
              bestCost = c;
              best = { x, y };
            }
          }
        }
      }
      if (!best) return { ok: false, distFt: curDist, moveLeft: s.hero.moveLeft };
      const path = reconstructStepPath(s.reachable, s.hero.x, s.hero.y, best.x, best.y) || [];
      return { ok: true, moved: bestCost, path };
    },

    // Tactical Actions: Dash, Dodge, Disengage (supports Rogue Cunning Action & Athletics/Stealth!)
    doDash(activeCombat) {
      const s = this.state;
      if (!s || s.turn !== "hero" || s.moving) return false;
      const isRogue = s.hero.className.includes("rogue");
      if (isRogue && !s.hero.bonusUsed) {
        s.hero.bonusUsed = true;
      } else if (!s.hero.actionUsed) {
        s.hero.actionUsed = true;
      } else {
        return false;
      }
      const bonusSpd = s.hero.skills?.has("Athletics") ? 5 : 0;
      const gain = s.hero.speed + bonusSpd;
      s.hero.moveLeft += gain;
      this.recomputeHeroReachable();
      this.spawnFloat(s.hero.x, s.hero.y, `DASH +${gain}ft`, "#38bdf8");
      activeCombat.log.unshift(`💨 [${isRogue ? "CUNNING DASH • Bonus" : "DASH"}] Sprint forward (+${gain} ft movement${bonusSpd ? ", Athletics +5ft" : ""})!`);
      this.updateHud(activeCombat);
      return true;
    },

    doDodge(activeCombat) {
      const s = this.state;
      if (!s || s.turn !== "hero" || s.moving || s.hero.actionUsed) return false;
      s.hero.actionUsed = true;
      s.hero.dodging = true;
      this.spawnFloat(s.hero.x, s.hero.y, "DODGING!", "#fbbf24");
      activeCombat.log.unshift(`🛡️ [DODGE] You focus on evasion — enemy attacks suffer Disadvantage (-3 ATK) until your next turn!`);
      this.updateHud(activeCombat);
      return true;
    },

    doDisengage(activeCombat) {
      const s = this.state;
      if (!s || s.turn !== "hero" || s.moving) return false;
      const isRogue = s.hero.className.includes("rogue");
      if (isRogue && !s.hero.bonusUsed) {
        s.hero.bonusUsed = true;
      } else if (!s.hero.actionUsed) {
        s.hero.actionUsed = true;
      } else {
        return false;
      }
      s.hero.disengaged = true;
      const hasStealth = s.hero.skills?.has("Stealth");
      if (hasStealth && this.callbacks?.grantStealthEvade) this.callbacks.grantStealthEvade();
      this.spawnFloat(s.hero.x, s.hero.y, hasStealth ? "SLIP AWAY (+2 AC)" : "DISENGAGE", "#34d399");
      activeCombat.log.unshift(`🦶 [${isRogue ? "CUNNING DISENGAGE • Bonus" : "DISENGAGE"}] Safe movement (no Opportunity Attacks${hasStealth ? " + Stealth Evade +2 AC" : ""})!`);
      this.updateHud(activeCombat);
      return true;
    },

    // Start Hero's new turn (refreshes Hero + all living Summoned Allies!)
    beginHeroTurn(activeCombat, incrementRound = true) {
      const s = this.state;
      if (!s) return;
      s.turn = "hero";
      s.moving = false;
      this.cameraManualPan = false;
      if (incrementRound) s.round++;
      this.refreshPetBonds();
      s.hero.moveLeft = s.hero.speed;
      s.hero.actionUsed = false;
      s.hero.bonusUsed = false;
      s.hero.dodging = false;
      s.hero.disengaged = false;
      for (const a of (s.allies || [])) {
        if (a.hp > 0 && this.isPlayerSummon(a)) {
          a.moveLeft = a.speed + (a.nextMoveBonus || 0);
          a.nextMoveBonus = 0;
          a.actionUsed = false;
        }
      }
      this.getSelectedEnemy();
      this.recomputeHeroReachable();
      this.updateHud(activeCombat);
    },

    // NPC summons get one normal movement budget and one attack on their owner's turn.
    // Keep their footprint and the same terrain/opportunity-attack rules as manual summons.
    moveOwnedSummonAI(ally, owner) {
      const s = this.state;
      if (!s || !this.active || !ally || ally.hp <= 0 || !owner || owner.hp <= 0 ||
          this.isPlayerSummon(ally) || ally.ownerId !== owner.id || s.turn !== "companion") return null;
      const enemies = this.getLivingEnemies();
      if (!enemies.length) return null;
      const range = ally.rangeFt || 5;
      const canAttack = (unit, enemy) => unitDistFt(unit, enemy) <= range &&
        !checkLineAndCover(s.grid, unit.x, unit.y, enemy.x, enemy.y).blocked;
      const blocked = this.getBlockedSet(ally);
      const reach = computeReachable(s.grid, ally.x, ally.y, ally.moveLeft, blocked,
        { flies: !!ally.flies, isAquatic: !!ally.flies, sizeTiles: unitSize(ally), avoidExit: true });
      const priority = e => owner.stance === "aggressive" ? e.hp :
        owner.stance === "guard" ? unitDistFt(s.hero,e) : unitDistFt(ally,e);
      let best = null;
      for (const enemy of enemies) {
        for (let y=0;y<ROWS;y++) for (let x=0;x<COLS;x++) {
          const cost=reach.dist[y][x];
          if (!Number.isFinite(cost)) continue;
          const pos={...ally,x,y};
          const dist=unitDistFt(pos,enemy);
          const inRange=canAttack(pos,enemy);
          // Prefer any legal attack, then a nearby reachable firing/melee position.
          const hazard=s.zones?.some(z=>z.hazardDmg>0&&z.tiles.has(x+","+y)) ? 45 : 0;
          const score=(inRange?0:10000+dist*20)+priority(enemy)*0.05+cost+hazard;
          if (!best || score<best.score) best={enemy,x,y,score};
        }
      }
      if (!best) return null;
      if (best.score<10000 && window.OAKHAVEN.PetBonds?.trigger(ally,"charge",best.enemy,this.callbacks?.getActiveCombat?.())) return best.enemy;
      if (ally.hp<=0 || !this.walkSummonPath(ally,reach,best)) return null;
      if (best.enemy.hp>0 && canAttack(ally,best.enemy)) return best.enemy;
      return this.getLivingEnemies().filter(e=>canAttack(ally,e)).sort((a,b)=>priority(a)-priority(b))[0]||null;
    },

    // Charge spends movement and uses the same footprint and reactions as an AI pet.
    chargePet(ally,target) {
      const s=this.state;
      if (!this.active || !s || ally.actionUsed || ally.hp<=0 || target.hp<=0 ||
          unitDistFt(ally,target)<=5 || ally.moveLeft<5) return false;
      const reach=computeReachable(s.grid,ally.x,ally.y,Math.min(30,ally.moveLeft),this.getBlockedSet(ally),
        {flies:!!ally.flies,sizeTiles:unitSize(ally),avoidExit:true});
      let best=null;
      for(let y=0;y<ROWS;y++) for(let x=0;x<COLS;x++){
        const cost=reach.dist[y][x];
        if(!Number.isFinite(cost) || (best && cost>=best.cost))continue;
        if(unitDistFt({...ally,x,y},target)<=5 && !checkLineAndCover(s.grid,x,y,target.x,target.y).blocked)
          best={x,y,cost};
      }
      if(!best || !this.walkSummonPath(ally,reach,best))return false;
      this.spawnRingFx(ally.x,ally.y,1,"#fbbf24");
      return unitDistFt(ally,target)<=5;
    },

    walkSummonPath(ally,reach,best) {
      const path=reconstructStepPath(reach,ally.x,ally.y,best.x,best.y)||[];
      for (const step of path) {
        const next={...ally,x:step.x,y:step.y};
        if (!ally.disengaged && this.callbacks?.triggerOpportunityAttack) {
          for (const enemy of this.getLivingEnemies()) {
            if (!enemy.stunned && !enemy.reactionUsed && unitDistFt(ally,enemy)<=5 && unitDistFt(next,enemy)>5) {
              enemy.reactionUsed=true;
              this.callbacks.triggerOpportunityAttack(enemy,ally);
              if (!this.active || ally.hp<=0) return false;
            }
          }
        }
        ally.x=step.x;ally.y=step.y;
        ally.moveLeft=Math.max(0,ally.moveLeft-step.stepCost);
      }
      this.recomputeHeroReachable();
      return true;
    },

    // Move an autonomous Party Companion tactically on the grid during their initiative turn
    moveCompanionAI(c, activeCombat) {
      const s = this.state;
      const livingEnemies = this.getLivingEnemies();
      if (!s || !c || c.hp <= 0 || !livingEnemies.length) return { targetEnemy: null, canAttack: false, isRanged: false, movedFt: 0 };
      s.turn = "companion";

      // Target priority based on companion Stance
      let target = livingEnemies[0];
      if (c.stance === "aggressive") {
        target = [...livingEnemies].sort((a, b) => (a.hp - b.hp) || (unitDistFt(c, a) - unitDistFt(c, b)))[0];
      } else if (c.stance === "guard") {
        // Peel for a wounded companion when already in reach, without abandoning the hero.
        const danger = livingEnemies.some(e=>unitDistFt(s.hero,e)<=5);
        const rescue = !danger && (s.companions||[]).filter(a=>a!==c && a.hp>0 && a.hp<=a.maxHp*.35)
          .sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)
          .map(a=>livingEnemies.filter(e=>unitDistFt(a,e)<=5 && unitDistFt(c,e)<=5 &&
            !checkLineAndCover(s.grid,c.x,c.y,e.x,e.y).blocked).sort((a,b)=>a.hp-b.hp)[0]).find(Boolean);
        target = rescue || [...livingEnemies].sort((a, b) => (unitDistFt(s.hero, a) - unitDistFt(s.hero, b)) || (unitDistFt(c, a) - unitDistFt(c, b)))[0];
      } else {
        target = [...livingEnemies].sort((a, b) => unitDistFt(c, a) - unitDistFt(c, b))[0];
      }

      const compRange = c.wildShapeActive ? 5 : (c.isRanged ? (c.rangeFt || 45) : (c.rangeFt >= 10 ? 10 : 5));
      const skills=window.OAKHAVEN.PersistentMagic.skills(c.compRef,this.magicState);
      const movementOpts={avoidExit:true,isAquatic:skills.includes("Athletics"),ignoreDifficult:skills.includes("Survival")};
      const curDist = unitDistFt(c, target);
      const los = checkLineAndCover(s.grid, c.x, c.y, target.x, target.y);
      const blocked = this.getBlockedSet(c);
      const isHazard = (tx, ty) => !!(s.zones && s.zones.some(z => z.hazardDmg > 0 && z.tiles.has(`${tx},${ty}`)));

      const warning = s.bossTelegraph;
      const source = warning && livingEnemies.find(e=>e.id===warning.foeId);
      const radius = ({cleave:5, nova:10, breath:10, seismic_slam:10})[warning?.kind];
      const threatened = (x,y) => source && radius && tileToUnitChebyshev(x,y,source)*FT_PER_SQ <= radius &&
        this.blastExposure(source,{x,y},warning.kind)>0;
      const cover = (x,y) => checkLineAndCover(s.grid,target.x,target.y,x,y).halfCover;
      // Wounded frontliners yield the danger zone. Healthy guards stay to protect allies.
      if (!c.isRanged && c.hp <= c.maxHp * 0.4 && threatened(c.x,c.y)) {
        const reach = computeReachable(s.grid,c.x,c.y,c.speed || 30,blocked,movementOpts);
        let escape;
        reach.dist.forEach((row,y)=>row.forEach((cost,x)=>{
          if (!Number.isFinite(cost) || !cost || blocked.has(x+","+y) || isHazard(x,y) || threatened(x,y)) return;
          const d = tileToUnitChebyshev(x,y,target)*FT_PER_SQ;
          const score = cost + d;
          if (!escape || score < escape.score) escape = {x,y,cost,d,score};
        }));
        if (escape) {
          c.x=escape.x; c.y=escape.y;
          const canAttack = escape.d<=compRange && !this.checkUnitLos(c,target).blocked;
          return {targetEnemy:target,canAttack,isRanged:false,distFt:escape.d,movedFt:escape.cost,evaded:true};
        }
      }
      if (curDist <= compRange && !los.blocked) {
        if (c.isRanged && (curDist <= 10 || isHazard(c.x, c.y) || threatened(c.x,c.y))) {
          const reach = computeReachable(s.grid, c.x, c.y, Math.min(20, c.speed || 30), blocked, movementOpts);
          let best = null, bestScore = Infinity;
          for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
              if (!isFinite(reach.dist[y][x]) || reach.dist[y][x] <= 0 || blocked.has(`${x},${y}`)) continue;
              const d = tileToUnitChebyshev(x, y, target) * FT_PER_SQ;
              const l2 = checkLineAndCover(s.grid, x, y, target.x, target.y);
              if (!l2.blocked && !isHazard(x,y) && !threatened(x,y) && d >= 15 && d <= Math.min(35, compRange)) {
                const sc = Math.abs(d - 25) + (l2.halfCover ? 4 : 0) - (cover(x,y) ? 6 : 0);
                if (sc < bestScore) { bestScore = sc; best = { x, y, c: reach.dist[y][x] }; }
              }
            }
          }
          if (best) {
            c.x = best.x; c.y = best.y;
            return { targetEnemy: target, canAttack: true, isRanged: true, distFt: tileToUnitChebyshev(c.x, c.y, target) * FT_PER_SQ, movedFt: best.c };
          }
        }
        return { targetEnemy: target, canAttack: true, isRanged: c.isRanged && curDist > 5, distFt: curDist, movedFt: 0 };
      }

      const reach = computeReachable(s.grid, c.x, c.y, c.speed || 30, blocked, movementOpts);
      let best = null, bestScore = Infinity;
      const desiredD = c.isRanged ? 25 : (compRange >= 10 ? 10 : 5);
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (!isFinite(reach.dist[y][x]) || blocked.has(`${x},${y}`)) continue;
          const d = tileToUnitChebyshev(x, y, target) * FT_PER_SQ;
          const l2 = checkLineAndCover(s.grid, x, y, target.x, target.y);
          const hazPen = isHazard(x,y) || (c.isRanged && threatened(x,y)) ? 45 : 0;
          const score = Math.abs(d - desiredD) + (l2.blocked ? 100 : 0) + hazPen - (c.isRanged && d <= compRange && cover(x,y) ? 4 : 0);
          if (score < bestScore) {
            bestScore = score;
            best = { x, y, c: reach.dist[y][x], d, blocked: l2.blocked };
          }
        }
      }

      if (best && (best.x !== c.x || best.y !== c.y)) {
        c.x = best.x; c.y = best.y;
        const canAtk = best.d <= compRange && !best.blocked;
        if (!canAtk) {
          const blk2 = this.getBlockedSet(c);
          const reach2 = computeReachable(s.grid, c.x, c.y, c.speed || 30, blk2, movementOpts);
          let dashBest = null, dashScore = best.d;
          for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
              if (!isFinite(reach2.dist[y][x]) || blk2.has(`${x},${y}`)) continue;
              const d2 = tileToUnitChebyshev(x, y, target) * FT_PER_SQ;
              if (isHazard(x,y) || threatened(x,y)) continue;
              if (d2 < dashScore) { dashScore = d2; dashBest = { x, y, c: reach2.dist[y][x] }; }
            }
          }
          if (dashBest) {
            c.x = dashBest.x; c.y = dashBest.y;
            this.spawnFloat(c.x, c.y, "DASH!", "#6ee7b7");
            return { targetEnemy: target, canAttack: false, isRanged: false, distFt: dashScore, movedFt: best.c + dashBest.c, dashed: true };
          }
        }
        return { targetEnemy: target, canAttack: canAtk, isRanged: c.isRanged && best.d > 5, distFt: best.d, movedFt: best.c };
      }

      return { targetEnemy: target, canAttack: curDist <= compRange && !los.blocked, isRanged: c.isRanged && curDist > 5, distFt: curDist, movedFt: 0 };
    },

    // Boss Special: Spawn a tactical reinforcement minion onto an open adjacent tile
    spawnReinforcement(boss, activeCombat, reserve=null) {
      const s = this.state;
      if (!s || !boss || s.enemies.filter(e => e.hp > 0).length >= 8) return null;
      const blocked = this.getBlockedSet(null);
      let spot = null;
      const dirs = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1],[2,0],[-2,0],[0,2],[0,-2]];
      for (const [dx, dy] of dirs) {
        const nx = boss.x + dx, ny = boss.y + dy;
        if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) continue;
        if (blocked.has(`${nx},${ny}`)) continue;
        if (!canUnitFit(s.grid, nx, ny, 1, blocked)) continue;
        if (checkLineAndCover(s.grid,boss.x,boss.y,nx,ny).blocked) continue;
        spot = { x: nx, y: ny };
        break;
      }
      if (!spot) return null;
      const minionHp = Math.max(8, Math.round((boss.maxHp || 24) * (reserve ? 0.45 : 0.25)));
      const minionDmg = Math.max(2, Math.round((boss.dmg || 5) * (reserve ? 0.7 : 0.6)));
      const mDex = Math.max(5, Math.min(18, (activeCombat.atk || 3) * 2));
      const mInit = rollInitiative(mDex);
      const minion = {
        id: s.enemies.length,
        name: reserve?.name || (activeCombat.undead ? "Risen Thrall" : "Reinforcing Minion"),
        role: reserve?.role,
        x: spot.x, y: spot.y,
        vx: spot.x, vy: spot.y,
        hp: minionHp,
        maxHp: minionHp,
        dmg: minionDmg,
        speed: 30,
        dex: mDex,
        initRoll: mInit.roll,
        initMod: mInit.mod,
        initTotal: mInit.total,
        isRanged: !!reserve?.isRanged,
        isAquatic: !!boss.isAquatic,
        icon: activeCombat.undead ? "💀" : "⚔️",
        artPath: window.OAKHAVEN.monsterArt.forEnemy(activeCombat, 1, true),
        isBoss: false,
        reactionUsed: false,
        stunned: 0,
        rooted: 0
      };
      s.enemies.push(minion);
      if (Array.isArray(s.turnOrder)) {
        s.turnOrder.push({ kind: "enemy", id: minion.id, name: minion.name, icon: minion.icon, total: mInit.total, roll: mInit.roll, mod: mInit.mod, dex: mDex });
      }
      activeCombat.hp += minionHp;
      activeCombat.maxHp += minionHp;
      this.spawnRingFx(spot.x, spot.y, 1, "#a855f7");
      this.spawnFloat(spot.x, spot.y, "💀 SUMMONED!", "#d8b4fe");
      return minion;
    },

    // Score the same geometry for movement and the actual attack roll.
    hasFlank(attacker, target, at=attacker) {
      if (!this.state || !target || unitDistFt(at,target)>5) return false;
      const center=(u,k)=>u[k]+(unitSize(u)-1)/2;
      const side=(u,k)=>center(u,k)-center(target,k);
      return this.state.enemies.some(other=>other!==attacker && other.hp>0 && !other.stunned &&
        unitDistFt(other,target)<=5 && side(other,"x")*side(at,"x")+side(other,"y")*side(at,"y")<0);
    },

    // Move a SINGLE enemy tactically toward nearest living Hero, Companion, or Summon
    moveSingleEnemyAI(e, activeCombat) {
      const s = this.state;
      if (!s || !e || e.hp <= 0) return { canAttack: false, isRanged: false, movedFt: 0, hasHalfCover: false, targetUnit: { kind: "hero", unit: s?.hero } };
      s.turn = "enemy";
      e.reactionUsed = false; // 5e rule: creature regains Reaction at start of its turn!

      // Build candidate allied targets (Hero + Living Companions + Living Summons)
      const candidates = [{ kind: "hero", unit: s.hero, x: s.hero.x, y: s.hero.y, sizeTiles: 1 }];
      for (const c of (s.companions || [])) {
        if (c.hp > 0) candidates.push({ kind: "companion", unit: c, x: c.x, y: c.y, sizeTiles: 1 });
      }
      for (const a of (s.allies || [])) {
        if (a.hp > 0) candidates.push({ kind: "ally", unit: a, x: a.x, y: a.y, sizeTiles: a.sizeTiles || 1 });
      }
      if ((activeCombat?.tauntTurns || 0) > 0) {
        // Taunt compels enemy toward the Hero!
      } else {
        // Prefer an available shot to chasing an obscured target. Respect melee engagement.
        const center = Math.floor(unitSize(e) / 2);
        const clearShot = c => unitDistFt(e, c.unit) <= 45 &&
          !checkLineAndCover(s.grid, e.x + center, e.y + center, c.x, c.y).blocked;
        if (e.isRanged && !candidates.some(c => unitDistFt(e,c.unit) <= 5)) {
          const shots = candidates.filter(clearShot);
          if (shots.length) candidates.splice(0, candidates.length, ...shots);
        }
        candidates.sort((a, b) => {
          const da = unitDistFt(e, a);
          const db = unitDistFt(e, b);
          if (e.isBoss) {
            const aVan = a.kind === "companion" && da <= 10 && ["warrior", "barbarian", "paladin", "monk"].includes(String(a.unit?.classId || "").toLowerCase());
            const bVan = b.kind === "companion" && db <= 10 && ["warrior", "barbarian", "paladin", "monk"].includes(String(b.unit?.classId || "").toLowerCase());
            if (aVan !== bVan) return aVan ? -1 : 1;
          }
          return da - db;
        });
      }
      // The first mobile member calls a target each round. Never ignore taunts or
      // disengage from an adjacent defender solely to pursue a distant mark.
      let chosen=candidates[0];
      if(s.formation && this.getLivingEnemies().length>=2 && !(activeCombat.tauntTurns>0)){
        const mark=s.formationMark;
        const other=mark?.round===s.round && candidates.find(c=>c.unit===mark.unit);
        if(other && unitDistFt(e,chosen.unit)>5 && unitDistFt(e,other.unit)<=unitDistFt(e,chosen.unit)+10 &&
          !checkLineAndCover(s.grid,e.x,e.y,other.x,other.y).blocked) chosen=other;
        if(!other)s.formationMark={round:s.round,unit:chosen.unit};
      }
      // One shooter can break formation each round to pressure a recent caster.
      // Picking after the formation mark avoids redirecting the entire pack.
      if (e.mixedBand && e.isRanged && !(activeCombat.tauntTurns > 0) && s.castResponseRound !== s.round &&
          !candidates.some(c => unitDistFt(e,c.unit) <= 5)) {
        const center = Math.floor(unitSize(e)/2);
        const limit = Math.min(45, unitDistFt(e,chosen.unit)+10);
        const caster = candidates.find(c => {
          if (c.unit.castRound == null || s.round - c.unit.castRound > 1 || unitDistFt(e,c.unit)>limit) return false;
          const line = checkLineAndCover(s.grid,e.x+center,e.y+center,c.x,c.y);
          return !line.blocked && !line.halfCover;
        });
        if (caster && caster.unit !== chosen.unit) {
          chosen = caster;
          s.castResponseRound = s.round;
          activeCombat.log.unshift(e.name+" turns toward "+(caster.unit.name || "the hero")+" after a cast.");
        }
      }
      const tgt = chosen.unit;

      const sz = unitSize(e);
      const curDist = unitDistFt(e, tgt);
      const enemyRange = e.isRanged ? 45 : 5;
      const los = checkLineAndCover(s.grid, e.x + Math.floor(sz / 2), e.y + Math.floor(sz / 2), tgt.x, tgt.y);
      const blocked = this.getBlockedSet(e);
      const isHazard = (tx, ty) => !!(s.zones && s.zones.some(z => z.hazardDmg > 0 && z.tiles.has(`${tx},${ty}`)));
      const anchorDistTgt = (ax, ay) => tileToUnitChebyshev(tgt.x, tgt.y, { x: ax, y: ay, sizeTiles: sz }) * FT_PER_SQ;

      if (activeCombat.rooted > 0 || e.rooted > 0) {
        this.spawnFloat(e.x, e.y, "❄️ ROOTED (0ft)", "#38bdf8");
        return { targetUnit: chosen, canAttack: curDist <= enemyRange && !los.blocked, isRanged: e.isRanged && curDist > 5, movedFt: 0, rooted: true, hasHalfCover: curDist > 5 && los.halfCover };
      }

      // Cover is directional. Prefer a protected firing position with a clear shot back.
      const tradingShots = activeCombat.underFire && chosen.kind==="hero";
      const protectedAt = (x,y) => tradingShots && checkLineAndCover(s.grid,tgt.x,tgt.y,x,y).halfCover;
      const angle = (x,y,outgoing) => (protectedAt(x,y)?1:0) - (outgoing.halfCover?1:0);
      if (curDist <= enemyRange && !los.blocked) {
        const crowded=e.wing && s.enemies.some(o=>o!==e && o.hp>0 && unitDistFt(e,o)<=5);
        const retreat = curDist <= 10 || isHazard(e.x,e.y) || crowded;
        const currentAngle = angle(e.x,e.y,los);
        // A melee character who catches an archer earns a turn of pressure.
        // Allow a safe disengage, then hold ground on the next turn.
        const pinned = curDist<=5;
        const recovering = e.disengagedRound === s.round-1;
        if (e.isRanged && (!recovering || isHazard(e.x,e.y)) && (retreat || (tradingShots && currentAngle<1))) {
          const reach = computeReachable(s.grid, e.x, e.y, Math.min(20, e.speed), blocked, {isAquatic:!!e.isAquatic,sizeTiles:sz,avoidExit:true});
          let best = null, bestScore = Infinity;
          for (let y = 0; y <= ROWS - sz; y++) {
            for (let x = 0; x <= COLS - sz; x++) {
              if (isFinite(reach.dist[y][x]) && reach.dist[y][x] > 0 && canUnitFit(s.grid, x, y, sz, blocked)) {
                const d = anchorDistTgt(x, y);
                const l2 = checkLineAndCover(s.grid, x + Math.floor(sz / 2), y + Math.floor(sz / 2), tgt.x, tgt.y);
                if (!l2.blocked && d >= 15 && d <= 35) {
                  const clustered=crowded && s.enemies.some(o=>o!==e && o.hp>0 && tileToUnitChebyshev(x,y,o)<2);
                  const quality = angle(x,y,l2);
                  if (isHazard(x,y) || (!retreat && quality<=currentAngle)) continue;
                  const sc = Math.abs(d-25) + (clustered?15:0) - quality*12 + reach.dist[y][x]*0.1;
                  if (sc < bestScore) { bestScore = sc; best = { x, y, c: reach.dist[y][x] }; }
                }
              }
            }
          }
          if (best) {
            e.x = best.x; e.y = best.y;
            const l3 = checkLineAndCover(s.grid, e.x + Math.floor(sz / 2), e.y + Math.floor(sz / 2), tgt.x, tgt.y);
            if (pinned) {
              e.disengagedRound=s.round;
              this.spawnFloat(e.x,e.y,"DISENGAGE","#c084fc");
              return {targetUnit:chosen,canAttack:false,isRanged:true,movedFt:best.c,disengaged:true,hasHalfCover:l3.halfCover};
            }
            this.spawnFloat(e.x, e.y, retreat ? "🏹 KITE!" : "REPOSITION", "#c084fc");
            return { targetUnit: chosen, canAttack: true, isRanged: true, movedFt: best.c, hasHalfCover: l3.halfCover };
          }
        }
        return { targetUnit: chosen, canAttack: true, isRanged: e.isRanged && curDist > 5, movedFt: 0, hasHalfCover: curDist > 5 && los.halfCover };
      }

      // A melee foe can close once after the hero fires at range. Same collision rules as walking.
      const charge = !e.isRanged && !e.charged && chosen.kind === "hero" &&
        activeCombat.underFire && curDist > e.speed && curDist <= e.speed + 15 && !los.blocked;
      const organized=e.wing && this.getLivingEnemies().length>=2;
      const reach = computeReachable(s.grid, e.x, e.y, e.speed + (charge ? 10 : 0), blocked, {isAquatic:!!e.isAquatic,sizeTiles:sz,avoidExit:true});
      let best = null, bestScore = Infinity;
      for (let y = 0; y <= ROWS - sz; y++) {
        for (let x = 0; x <= COLS - sz; x++) {
          if (!isFinite(reach.dist[y][x]) || !canUnitFit(s.grid, x, y, sz, blocked)) continue;
          const d = anchorDistTgt(x, y);
          const l2 = checkLineAndCover(s.grid, x + Math.floor(sz / 2), y + Math.floor(sz / 2), tgt.x, tgt.y);
          const targetD = e.isRanged ? 25 : 5;
          const hazPen = isHazard(x, y) ? 45 : 0;
          const flank = d<=5 && !e.isRanged && this.hasFlank(e,tgt,{x,y,sizeTiles:sz});
          const conceal = d>5 && tradingShots ? (e.isRanged ? angle(x,y,l2)*6 : protectedAt(x,y)?4:0) : 0;
          let formationCost=0;
          if(organized){
            const side=Math.abs(e.x-tgt.x)>=Math.abs(e.y-tgt.y)?y-tgt.y:x-tgt.x;
            if(Math.sign(side)!==e.wing)formationCost+=2;
            if(e.isRanged && s.enemies.some(o=>o!==e && o.hp>0 && tileToUnitChebyshev(x,y,o)<2))formationCost+=3;
          }
          const score = Math.abs(d - targetD) + (l2.blocked ? 100 : 0) + hazPen - conceal - (flank ? 4 : 0) + formationCost;
          if (score < bestScore) {
            bestScore = score;
            best = { x, y, c: reach.dist[y][x], d, blocked: l2.blocked, halfCover: l2.halfCover };
          }
        }
      }

      // A direct approach can stall at a wall. Plan to a reachable attack square,
      // then follow only the part of that route the enemy can afford this turn.
      if (best && (best.blocked || best.d>enemyRange)) {
        const route = computeReachable(s.grid,e.x,e.y,Infinity,blocked,
          {isAquatic:!!e.isAquatic,sizeTiles:sz,avoidExit:true});
        let end=null, cost=Infinity;
        for(let y=0;y<=ROWS-sz;y++)for(let x=0;x<=COLS-sz;x++){
          const distance=route.dist[y][x];
          if(distance>=cost || anchorDistTgt(x,y)>enemyRange || isHazard(x,y))continue;
          const view=checkLineAndCover(s.grid,x+Math.floor(sz/2),y+Math.floor(sz/2),tgt.x,tgt.y);
          if(!view.blocked){end={x,y,view};cost=distance;}
        }
        if(end){
          const budget=e.speed+(charge && cost<=e.speed+10 ? 10 : 0);
          const steps=reconstructStepPath(route,e.x,e.y,end.x,end.y);
          let spent=0;
          for(const step of steps){
            if(spent+step.stepCost>budget)break;
            spent+=step.stepCost;
          }
          const dash=cost>budget;
          for(const step of steps){
            const c=route.dist[step.y][step.x];
            if(c>spent+(dash?e.speed:0))break;
            if(!isHazard(step.x,step.y))best={x:step.x,y:step.y,c,d:anchorDistTgt(step.x,step.y),
              blocked:c<cost,halfCover:end.view.halfCover,dashed:c>spent};
          }
        }
      }

      if (best && (best.x !== e.x || best.y !== e.y)) {
        if (charge && !best.dashed && best.c > e.speed) {
          e.charged = true;
          activeCombat.log.unshift(e.name+" charges through the opening!");
          this.spawnFloat(best.x,best.y,"CHARGE","#fbbf24");
        }
        e.x = best.x; e.y = best.y;
        const canAtk = best.d <= enemyRange && !best.blocked;
        if (best.dashed) {
          this.spawnFloat(e.x,e.y,"DASH!","#f87171");
          return {targetUnit:chosen,canAttack:false,isRanged:false,movedFt:best.c,dashed:true,hasHalfCover:false};
        }
        return { targetUnit: chosen, canAttack: canAtk, isRanged: e.isRanged && best.d > 5, movedFt: best.c, hasHalfCover: best.d > 5 && best.halfCover };
      }

      return { targetUnit: chosen, canAttack: curDist <= enemyRange && !los.blocked, isRanged: e.isRanged && curDist > 5, movedFt: 0, hasHalfCover: los.halfCover };
    },

    moveEnemyAI(activeCombat) {
      return this.moveSingleEnemyAI(this.getSelectedEnemy(), activeCombat);
    },

    // Visual FX helpers
    spawnFloat(gx, gy, text, color = "#fef08a") {
      if (window.OAKHAVEN.playOptions?.notices==="Essential" && /^(?:-\d+ft|🛡️ HERO|.* READY|DASH!|🏹 KITE!)$/.test(text)) return;
      this.fx.push({ type: "float", x: (gx + 0.5) * TILE, y: (gy + 0.25) * TILE, text, color, born: performance.now(), dur: 1050 });
    },
    spawnFloatDelayed(gx, gy, text, color = "#fef08a", delayMs = 0) {
      if (window.OAKHAVEN.playOptions?.notices==="Essential" && /^(?:-\d+ft|🛡️ HERO|.* READY|DASH!|🏹 KITE!)$/.test(text)) return;
      this.fx.push({ type: "float", x: (gx + 0.5) * TILE, y: (gy + 0.25) * TILE, text, color, born: performance.now() + Math.max(0, delayMs || 0), dur: 1100 });
    },
    playAbilityVfx(opts) {
      if (this.state?.turn==="companion" && window.OAKHAVEN.playOptions?.effects==="Reduced") return {impactMs:0};
      if (window.OAKHAVEN?.CombatVFX?.play) {
        return window.OAKHAVEN.CombatVFX.play(this, opts);
      }
      return { impactMs: 0 };
    },
    spawnAttackFx(fromX, fromY, toX, toY, color = "#f87171", isRanged = false) {
      if (this.state?.turn==="companion" && window.OAKHAVEN.playOptions?.effects==="Reduced") return;
      this.fx.push({
        type: isRanged ? "beam" : "slash",
        x1: (fromX + 0.5) * TILE, y1: (fromY + 0.5) * TILE,
        x2: (toX + 0.5) * TILE, y2: (toY + 0.5) * TILE,
        color, born: performance.now(), dur: 420
      });
    },
    spawnRingFx(gx, gy, radiusSq = 1, color = "#38bdf8") {
      this.fx.push({
        type: "ring",
        x: (gx + 0.5) * TILE, y: (gy + 0.5) * TILE,
        maxR: (radiusSq + 0.6) * TILE,
        color, born: performance.now(), dur: 520
      });
    },

    getDistFt() {
      if (!this.state || !this.state.enemy) return 5;
      return unitDistFt(this.state.hero, this.state.enemy);
    },
    getUnitDistFt(a, b) {
      if (!a || !b) return 5;
      return unitDistFt(a, b);
    },
    isAllyWithinFt(maxFt = 10) {
      const s = this.state;
      if (!s || !s.hero) return false;
      for (const c of (s.companions || [])) {
        if (c && c.hp > 0 && unitDistFt(s.hero, c) <= maxFt) return true;
      }
      for (const a of (s.allies || [])) {
        if (a && a.hp > 0 && unitDistFt(s.hero, a) <= maxFt) return true;
      }
      return false;
    },
    findNearbyVanguard(refUnit = null, maxFt = 15) {
      const s = this.state;
      if (!s) return null;
      const origin = refUnit || s.hero;
      if (!origin) return null;
      let best = null;
      let bestD = Infinity;
      for (const c of (s.companions || [])) {
        if (!c || c.hp <= 0) continue;
        const cid = String(c.classId || "").toLowerCase();
        if (!["warrior", "barbarian", "paladin", "monk"].includes(cid)) continue;
        const d = unitDistFt(origin, c);
        if (d <= maxFt && d < bestD) {
          bestD = d;
          best = c;
        }
      }
      return best;
    },
    hasMeleeEngageNearEnemy(enemy = null, maxFt = 5) {
      const s = this.state;
      if (!s) return null;
      const foe = enemy || this.getSelectedEnemy();
      if (!foe) return null;
      for (const c of (s.companions || [])) {
        if (!c || c.hp <= 0) continue;
        const cid = String(c.classId || "").toLowerCase();
        if (!["warrior", "barbarian", "paladin", "monk", "rogue", "ranger"].includes(cid)) continue;
        if (unitDistFt(foe, c) <= maxFt) return c;
      }
      return null;
    },
    getFootprintRingTiles(unit, radiusSq = 1) {
      const s = this.state;
      if (!s || !unit) return [];
      const sz = unitSize(unit);
      const rad = Math.max(1, Math.floor(radiusSq || 1));
      const tiles = [];
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (x >= unit.x && x < unit.x + sz && y >= unit.y && y < unit.y + sz) continue;
          if (tileToUnitChebyshev(x, y, unit) <= rad && s.grid[y]?.[x] !== "wall") {
            tiles.push({ x, y });
          }
        }
      }
      return tiles;
    },
    // Use the same cover rule for warnings, movement and damage.
    blastExposure(source, unit, kind) {
      if (kind !== "nova" && kind !== "breath") return 1;
      const line = this.checkUnitLos(source,unit);
      return line.blocked ? 0 : line.halfCover ? 0.5 : 1;
    },
    checkUnitLos(fromUnit, toUnit) {
      const s = this.state;
      if (!s || !fromUnit || !toUnit) return { blocked: false, halfCover: false };
      const sz = unitSize(fromUnit);
      return checkLineAndCover(s.grid, fromUnit.x + Math.floor(sz / 2), fromUnit.y + Math.floor(sz / 2), toUnit.x, toUnit.y);
    },
    pushUnitAwayFrom(targetUnit, fromUnit, steps = 1) {
      const s = this.state;
      if (!s || !targetUnit || !fromUnit || steps <= 0) return 0;
      const sz = unitSize(fromUnit);
      const fcx = fromUnit.x + (sz - 1) / 2;
      const fcy = fromUnit.y + (sz - 1) / 2;
      const dx = Math.sign(targetUnit.x - fcx);
      const dy = Math.sign(targetUnit.y - fcy);
      if (dx === 0 && dy === 0) return 0;
      const blocked = this.getBlockedSet(targetUnit);
      let moved = 0;
      for (let i = 0; i < steps; i++) {
        const nx = targetUnit.x + dx;
        const ny = targetUnit.y + dy;
        const size=unitSize(targetUnit);
        if(!canUnitFit(s.grid,nx,ny,size,blocked)||(dx&&dy&&(!canUnitFit(s.grid,nx,targetUnit.y,size,blocked)||!canUnitFit(s.grid,targetUnit.x,ny,size,blocked))))break;
        targetUnit.x = nx;
        targetUnit.y = ny;
        moved += FT_PER_SQ;
      }
      if (moved > 0) this.recomputeHeroReachable();
      return moved;
    },
    countAdjacentEnemies(targetUnit, excludeEnemy = null) {
      const s = this.state;
      if (!s || !targetUnit) return 0;
      let n = 0;
      for (const e of (s.enemies || [])) {
        if (!e || e.hp <= 0 || e === excludeEnemy) continue;
        if (unitDistFt(e, targetUnit) <= 5) n++;
      }
      return n;
    },

    getChainEnemies(primaryTarget, maxExtra = 2, rangeFt = 15) {
      const s = this.state;
      if (!s || !primaryTarget || maxExtra <= 0) return [];
      const others = (s.enemies || [])
        .filter(e => e.hp > 0 && e !== primaryTarget && unitDistFt(primaryTarget, e) <= rangeFt)
        .sort((a, b) => unitDistFt(primaryTarget, a) - unitDistFt(primaryTarget, b));
      return others.slice(0, maxExtra);
    },

    chargeHeroToEnemy(targetEnemy, maxRangeFt = 25) {
      const s = this.state;
      if (!s || !targetEnemy) return { ok: false };
      const fromX = s.hero.x, fromY = s.hero.y;
      const dist = unitDistFt(s.hero, targetEnemy);
      if (dist <= 5) return { ok: true, fromX, fromY, toX: fromX, toY: fromY };
      if (dist > maxRangeFt + 5) return { ok: false };
      const blocked = this.getBlockedSet(s.hero);
      const sz = unitSize(targetEnemy);
      let best = null, bestScore = Infinity;
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (!this.canLand(x, y, blocked)) continue;
          const dTgt = tileToUnitChebyshev(x, y, targetEnemy);
          if (dTgt !== 1) continue;
          const dHero = Math.max(Math.abs(x - fromX), Math.abs(y - fromY)) * FT_PER_SQ;
          if (dHero <= maxRangeFt && dHero < bestScore) {
            bestScore = dHero;
            best = { x, y };
          }
        }
      }
      if (!best) return { ok: false };
      s.hero.x = best.x;
      s.hero.y = best.y;
      s.hero.vx = best.x;
      s.hero.vy = best.y;
      this.recomputeHeroReachable();
      return { ok: true, fromX, fromY, toX: best.x, toY: best.y };
    },

    swapHeroWithUnit(targetUnit) {
      const s = this.state;
      if (!s || !targetUnit) return { ok: false };
      const hx = s.hero.x, hy = s.hero.y;
      const tx = targetUnit.x, ty = targetUnit.y;
      const occupied = this.getBlockedSet(targetUnit);
      occupied.delete(hx + "," + hy);
      if (!this.canLand(hx, hy, occupied, unitSize(targetUnit)) ||
          !this.canLand(tx, ty, occupied) ||
          unitContainsTile({ ...targetUnit, x:hx, y:hy }, tx, ty)) return { ok:false };
      s.hero.x = tx; s.hero.y = ty; s.hero.vx = tx; s.hero.vy = ty;
      targetUnit.x = hx; targetUnit.y = hy; targetUnit.vx = hx; targetUnit.vy = hy;
      this.recomputeHeroReachable();
      return { ok: true, fromX: hx, fromY: hy, toX: tx, toY: ty };
    },

    supportInReach(a,b,range) {
      return a!==b && a.hp>0 && b.hp>0 && unitDistFt(a,b)<=range &&
        !checkLineAndCover(this.state.grid,a.x,a.y,b.x,b.y).blocked;
    },

    getLineOfSightHeroToEnemy() {
      if (!this.state) return { blocked: false, halfCover: false };
      return checkLineAndCover(this.state.grid, this.state.hero.x, this.state.hero.y, this.state.enemy.x, this.state.enemy.y);
    },

    updateHud(activeCombat) {
      const s = this.state;
      if (!s) return;
      const activeUnit = this.getActiveUnit() || s.hero;
      const isSummonSelected = s.activeAllyIdx >= 0 && activeUnit !== s.hero;
      const dist = distFt(activeUnit.x, activeUnit.y, s.enemy.x, s.enemy.y);
      const los = checkLineAndCover(s.grid, activeUnit.x, activeUnit.y, s.enemy.x, s.enemy.y);
      const elRound = document.getElementById("vtt-round-label");
      const elMove = document.getElementById("vtt-move-label");
      const elAct = document.getElementById("vtt-action-badge");
      const elBon = document.getElementById("vtt-bonus-badge");
      const elDist = document.getElementById("vtt-dist-label");
      const elMap = document.getElementById("vtt-map-label");

      const curTurnEntry = Array.isArray(s.turnOrder) ? s.turnOrder[s.turnIdx] : null;
      const turnLabel = s.turn === "hero"
        ? "Your Turn"
        : (s.turn === "companion" ? `${curTurnEntry?.name || "Companion"}'s Turn` : `${curTurnEntry?.name || "Enemy"} Turn`);
      if (elRound) elRound.textContent = `Round ${s.round} • ${turnLabel}`;

      const initBar = document.getElementById("vtt-initiative-bar");
      if (initBar) {
        if (!Array.isArray(s.turnOrder) || s.turnOrder.length <= 1) {
          initBar.classList.add("hidden");
          initBar.innerHTML = "";
        } else {
          initBar.classList.remove("hidden");
          initBar.innerHTML = `<span class="text-[9px] uppercase tracking-wider text-stone-400 font-bold shrink-0">Turn Order:</span>` +
            s.turnOrder.map((t, idx) => {
              const active = idx === s.turnIdx;
              const dead = t.kind === "companion"
                ? ((s.companions || []).find(c => c.id === t.id)?.hp || 0) <= 0
                : (t.kind === "enemy" ? ((s.enemies || []).find(e => e.id === t.id)?.hp || 0) <= 0 : false);
              const baseTone = t.kind === "hero"
                ? "border-amber-500/70 text-amber-200"
                : (t.kind === "companion" ? "border-emerald-500/60 text-emerald-200" : "border-rose-600/60 text-rose-200");
              return `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold border shrink-0 whitespace-nowrap ${
                active ? "bg-amber-900/90 border-amber-300 ring-1 ring-amber-300 text-amber-50 font-bold" : `bg-stone-900/85 ${baseTone}`
              } ${dead ? "opacity-35 line-through" : ""}" title="Roll ${t.roll} + DEX Mod ${t.mod} = ${t.total}">${t.icon} ${t.name} <strong>${t.total}</strong></span>`;
            }).join("");
        }
      }
      if (elMove) {
        const prefix = isSummonSelected ? `${activeUnit.icon || "🐾"} Move` : "Move";
        elMove.textContent = `${prefix}: ${activeUnit.moveLeft} / ${activeUnit.speed} ft`;
      }
      if (elAct) {
        elAct.textContent = (isSummonSelected ? "Pet" : "Action") + (activeUnit.actionUsed ? ": Used" : ": Ready");
        elAct.className = `px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-bold border backdrop-blur-sm ${activeUnit.actionUsed ? "bg-stone-900/90 border-stone-700 text-stone-500" : "bg-emerald-950/90 border-emerald-500/70 text-emerald-200"}`;
      }
      if (elBon) {
        elBon.textContent = s.hero.bonusUsed ? "Bonus: Used" : "Bonus: Ready";
        elBon.className = `px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-bold border backdrop-blur-sm ${s.hero.bonusUsed ? "bg-stone-900/90 border-stone-700 text-stone-500" : "bg-amber-950/90 border-amber-500/70 text-amber-200"}`;
      }
      if (elDist) {
        let covStr = "";
        if (los.blocked) covStr = " • Full Cover";
        else if (los.halfCover) covStr = " • Half Cover";
        elDist.textContent = `Range: ${dist} ft${covStr}`;
      }
      if (elMap) elMap.textContent = s.mapLabel;

      window.OAKHAVEN.PetOrders?.hud();

      const btnDash = document.getElementById("btn-vtt-dash");
      const btnDodge = document.getElementById("btn-vtt-dodge");
      const btnDis = document.getElementById("btn-vtt-disengage");
      const btnEnd = document.getElementById("btn-vtt-end-turn");
      const isRogue = s.hero.className.includes("rogue");
      const actDisabled = s.turn !== "hero" || s.hero.actionUsed;
      const cunningDisabled = s.turn !== "hero" || (isRogue ? (s.hero.bonusUsed && s.hero.actionUsed) : s.hero.actionUsed);
      if (btnDash) {
        btnDash.disabled = cunningDisabled;
        btnDash.textContent = isRogue ? "💨 Dash (⚡)" : "💨 Dash";
      }
      if (btnDodge) btnDodge.disabled = actDisabled;
      if (btnDis) {
        btnDis.disabled = cunningDisabled;
        btnDis.textContent = isRogue ? "🦶 Disengage (⚡)" : "🦶 Disengage";
      }
      if (btnEnd) {
        btnEnd.disabled = s.turn !== "hero";
        btnEnd.classList.toggle("animate-pulse", s.turn === "hero" && s.hero.actionUsed);
      }
    },

    startLoop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const tick = (now) => {
        if (!this.active) return;
        try {
          this.render(now);
        } catch (err) {
          console.error("VTT render error:", err);
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    },

    adjustViewZoom(delta) {
      this.uiZoom=Math.max(1,Math.min(2.75,(this.uiZoom||1)+delta));
      this.cameraOx=null;this.cameraOy=null;this.cameraManualPan=false;
    },

    computeViewport(w, h) {
      const aspect=(COLS*TILE)/(ROWS*TILE);
      const isPortrait=w/Math.max(1,h)<1.05;
      const canvasRect=this.canvas?.getBoundingClientRect();
      const topEl=document.getElementById("oh-combat-top")||document.getElementById("vtt-target-hud");
      const dock=document.getElementById("vtt-combat-dock");
      const topRect=topEl?.getBoundingClientRect();
      const dockRect=dock?.getBoundingClientRect();
      const topSafe=Math.max(4,topRect&&topRect.height>0&&canvasRect?topRect.bottom-canvasRect.top+5:8);
      const safeBottom=Math.max(topSafe+1,Math.min(h,dockRect&&dockRect.height>0&&canvasRect?dockRect.top-canvasRect.top-5:h-8));
      const usableH=Math.max(1,safeBottom-topSafe);
      const usableW=Math.max(1,w-8);
      const zoom=Math.max(1,Math.min(2.75,this.uiZoom||1));
      const follows=isPortrait&&this.cameraMode==="follow";
      const drawH=(follows?Math.min(usableH,Math.max(usableH,usableW/aspect)):Math.min(usableW/aspect,usableH))*zoom;
      const drawW=drawH*aspect;
      const centerX=(w-drawW)*.5,centerY=topSafe+(usableH-drawH)*.5;
      const minX=Math.min(centerX,w-drawW),maxX=Math.max(centerX,0);
      const minY=Math.min(centerY,safeBottom-drawH),maxY=Math.max(centerY,topSafe);
      const focus=(window.OAKHAVEN.playOptions?.focus==="Hero only" && this.state?.hero)||(this.state?.turn==="enemy"&&this.getSelectedEnemy())||this.getActiveUnit()||this.state?.hero;
      const tx=drawW>w?Math.max(minX,Math.min(maxX,w*.5-((focus?.vx??focus?.x??2)+.5)/COLS*drawW)):centerX;
      const ty=drawH>usableH?Math.max(minY,Math.min(maxY,topSafe+usableH*.5-((focus?.vy??focus?.y??2)+.5)/ROWS*drawH)):centerY;
      if(!this.cameraManualPan||!Number.isFinite(this.cameraOx))this.cameraOx=tx;
      if(!this.cameraManualPan||!Number.isFinite(this.cameraOy))this.cameraOy=ty;
      this.cameraOx=drawW>w?Math.max(minX,Math.min(maxX,this.cameraOx)):centerX;
      this.cameraOy=drawH>usableH?Math.max(minY,Math.min(maxY,this.cameraOy)):centerY;
      const camBtn=document.getElementById("btn-vtt-cam-mode");
      if(camBtn&&!camBtn.classList.contains("hidden"))camBtn.classList.add("hidden");
      return {ox:this.cameraOx,oy:this.cameraOy,drawW,drawH,cssW:w,safeRight:w,cssH:h,isPortrait,safeTop:topSafe,safeBottom};
    },

    render(now = performance.now()) {
      const canvas = this.canvas;
      const ctx = this.ctx;
      const s = this.state;
      if (!canvas || !ctx || !s || document.hidden) return;

      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      // Smoothly interpolate visual positions for hero, autonomous companions, summoned allies & all enemies
      s.hero.vx += (s.hero.x - s.hero.vx) * 0.34;
      s.hero.vy += (s.hero.y - s.hero.vy) * 0.34;
      for (const c of (s.companions || [])) {
        c.vx += (c.x - c.vx) * 0.32;
        c.vy += (c.y - c.vy) * 0.32;
      }
      for (const a of (s.allies || [])) {
        a.vx += (a.x - a.vx) * 0.32;
        a.vy += (a.y - a.vy) * 0.32;
      }
      for (const e of s.enemies) {
        e.vx += (e.x - e.vx) * 0.24;
        e.vy += (e.y - e.vy) * 0.24;
      }

      const cssW = rect.width;
      const cssH = rect.height;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep dark stone backdrop behind aspect-locked battlemap frame
      ctx.fillStyle = "#0c0a09";
      ctx.fillRect(0, 0, cssW, cssH);

      const vp = this.computeViewport(cssW, cssH);
      this.lastViewport = vp;
      // Clip camera rendering to the measured, unobstructed viewport.
      ctx.beginPath();ctx.rect(0,vp.safeTop,vp.safeRight,Math.max(0,vp.safeBottom-vp.safeTop));ctx.clip();

      // Subtle gilded border framing the battlemap arena
      ctx.strokeStyle = "rgba(212, 166, 86, 0.38)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(vp.ox - 0.75, vp.oy - 0.75, vp.drawW + 1.5, vp.drawH + 1.5);

      const W = COLS * TILE, H = ROWS * TILE;
      ctx.save();
      ctx.translate(vp.ox, vp.oy);
      ctx.beginPath();
      ctx.rect(0, 0, vp.drawW, vp.drawH);
      ctx.clip();
      ctx.scale(vp.drawW / W, vp.drawH / H);
      if (now < (this.shakeUntil || 0) && this.shakeMag > 0) {
        const sx = (Math.random() - 0.5) * this.shakeMag * 2;
        const sy = (Math.random() - 0.5) * this.shakeMag * 2;
        ctx.translate(sx, sy);
      }

      // 1. Background Battle Map Image (or atmospheric fallback)
      const bgImg = s.mapUrl ? getImg(s.mapUrl) : null;
      const hasPaintedBg = !!(bgImg && bgImg.complete && bgImg.naturalWidth > 0 && !bgImg._failed);
      if (hasPaintedBg) {
        ctx.drawImage(bgImg, 0, 0, W, H);
        // Subtle dark vignette for token readability without dulling the painted art
        ctx.fillStyle = "rgba(12, 10, 9, 0.16)";
        ctx.fillRect(0, 0, W, H);
      } else {
        const grad = ctx.createRadialGradient(W / 2, H / 2, 80, W / 2, H / 2, W * 0.65);
        grad.addColorStop(0, "#2c241d");
        grad.addColorStop(1, "#16110e");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }

      // 1.5 Under-Token Live Map Animations (lava glow, flowing water, crystals, torches, canopy light, mist)
      const terrain=window.OAKHAVEN.MapTerrain;
      const waterMask=hasPaintedBg?terrain.fromImage(bgImg,s.mapUrl,COLS,ROWS,{grid:s.grid,biome:s.biome}):null;
      window.OAKHAVEN?.VttMapFX?.drawUnderTokens?.(ctx,W,H,s.mapUrl,s.biome,now,s.grid,waterMask);
      terrain.drawWater(ctx,W,H,now,waterMask||(!hasPaintedBg?terrain.gridWater(s.grid):null));

      // 2. Reachable movement overlay (blue for Hero, emerald for Summon) OR Yellow Range Overlay!
      const activeUnit = this.getActiveUnit() || s.hero;
      const isSummonSelected = s.activeAllyIdx >= 0 && activeUnit !== s.hero;
      const rangeOverlay = (s.turn === "hero" && (s.targetMode || s.rangePreview)) ? (s.targetMode || s.rangePreview) : null;
      if (rangeOverlay && (rangeOverlay.mode || rangeOverlay.type) && (rangeOverlay.mode || rangeOverlay.type) !== "self") {
        const rMode = rangeOverlay.mode || rangeOverlay.type;
        const rFt = rangeOverlay.rangeFt || 30;
        const rNeedsLos = !!rangeOverlay.needsLos;
        const blockedUnits = this.getBlockedSet(s.hero);
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            const tileT = s.grid[y][x];
            if (tileT === "wall") continue;
            const dFt = distFt(s.hero.x, s.hero.y, x, y);
            if (rMode === "pbaoe") {
              const radSq = rangeOverlay.radiusSq || 1;
              if (chebyshev(s.hero.x, s.hero.y, x, y) <= radSq) {
                ctx.fillStyle = "rgba(250, 204, 21, 0.24)";
                ctx.strokeStyle = "rgba(253, 224, 71, 0.72)";
                ctx.fillRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
                ctx.lineWidth = 1.8;
                ctx.strokeRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
              }
            } else if (dFt <= rFt) {
              if (rMode === "teleport" && !this.canLand(x, y, blockedUnits)) continue;
              if ((rMode === "melee" || rMode === "ranged") && dFt === 0) continue;
              if (rMode === "ally" && !rangeOverlay.allowSelf && dFt === 0) continue;
              const losCheck = rNeedsLos ? checkLineAndCover(s.grid, s.hero.x, s.hero.y, x, y) : { blocked: false };
              if (losCheck.blocked) {
                ctx.fillStyle = "rgba(239, 68, 68, 0.08)";
                ctx.strokeStyle = "rgba(248, 113, 113, 0.25)";
              } else {
                ctx.fillStyle = "rgba(250, 204, 21, 0.22)";
                ctx.strokeStyle = "rgba(253, 224, 71, 0.62)";
              }
              ctx.fillRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
              ctx.lineWidth = 1.6;
              ctx.strokeRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
            }
          }
        }
      } else if (s.turn === "hero" && activeUnit && activeUnit.moveLeft > 0 && s.reachable) {
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            const c = s.reachable.dist[y][x];
            if (isFinite(c) && c > 0 && c <= activeUnit.moveLeft) {
              if (isSummonSelected) {
                ctx.fillStyle = s.grid[y][x] === "difficult" ? "rgba(16, 185, 129, 0.16)" : "rgba(16, 185, 129, 0.22)";
                ctx.strokeStyle = "rgba(52, 211, 153, 0.52)";
              } else {
                ctx.fillStyle = s.grid[y][x] === "difficult" ? "rgba(56, 189, 248, 0.16)" : "rgba(59, 130, 246, 0.20)";
                ctx.strokeStyle = "rgba(96, 165, 250, 0.38)";
              }
              ctx.fillRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
              ctx.lineWidth = 1.5;
              ctx.strokeRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
            }
          }
        }
      }

      // 2.5 Out-of-reach Melee Flash Ring
      if (s.rangeFlash && (now - s.rangeFlash.born) < (s.rangeFlash.dur || 950)) {
        const fp = 1 - (now - s.rangeFlash.born) / (s.rangeFlash.dur || 950);
        const reachSq = Math.max(1, Math.floor((s.rangeFlash.reachFt || 5) / FT_PER_SQ));
        ctx.save();
        ctx.globalAlpha = fp * 0.85;
        ctx.fillStyle = "rgba(239, 68, 68, 0.22)";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.6;
        for (let y = Math.max(0, s.hero.y - reachSq); y <= Math.min(ROWS - 1, s.hero.y + reachSq); y++) {
          for (let x = Math.max(0, s.hero.x - reachSq); x <= Math.min(COLS - 1, s.hero.x + reachSq); x++) {
            if (x === s.hero.x && y === s.hero.y) continue;
            if (chebyshev(s.hero.x, s.hero.y, x, y) <= reachSq && s.grid[y][x] !== "wall") {
              ctx.fillRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
              ctx.strokeRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
            }
          }
        }
        ctx.restore();
      }

      // 3. Tactical Terrain Tiles — Invisible over painted battlemaps; drawn only on untextured fallback grids (Exit always visible)
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const t = s.grid[y][x];
          const px = x * TILE, py = y * TILE;
          if (!hasPaintedBg) {
            if (t === "wall" || t === "gap" || t === "lava") {
              ctx.fillStyle = "rgba(24, 20, 18, 0.72)";
              ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
              ctx.strokeStyle = "rgba(239, 68, 68, 0.35)";
              ctx.lineWidth = 1.5;
              ctx.strokeRect(px + 3, py + 3, TILE - 6, TILE - 6);
            } else if (t === "cover") {
              ctx.fillStyle = "rgba(180, 83, 9, 0.22)";
              ctx.fillRect(px + 6, py + 6, TILE - 12, TILE - 12);
              ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
              ctx.lineWidth = 2;
              ctx.strokeRect(px + 6, py + 6, TILE - 12, TILE - 12);
            } else if (t === "water") {
              ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(px + 18, py + TILE * 0.52);
              ctx.quadraticCurveTo(px + TILE * 0.35, py + TILE * 0.44, px + TILE * 0.5, py + TILE * 0.52);
              ctx.quadraticCurveTo(px + TILE * 0.65, py + TILE * 0.60, px + TILE - 18, py + TILE * 0.52);
              ctx.stroke();
            } else if (t === "difficult") {
              ctx.fillStyle = "rgba(180, 83, 9, 0.16)";
              ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
              ctx.strokeStyle = "rgba(245, 158, 11, 0.28)";
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(px + 12, py + TILE - 12);
              ctx.lineTo(px + TILE - 12, py + 12);
              ctx.stroke();
            }
          }
          if (t === "exit") {
            ctx.fillStyle = "rgba(16, 185, 129, 0.26)";
            ctx.fillRect(px + 3, py + 3, TILE - 6, TILE - 6);
            ctx.strokeStyle = "rgba(52, 211, 153, 0.85)";
            ctx.lineWidth = 2;
            ctx.strokeRect(px + 4, py + 4, TILE - 8, TILE - 8);
            ctx.fillStyle = "#a7f3d0";
            ctx.font = "bold 11px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("🏃 EXIT", px + TILE / 2, py + TILE / 2);
          }
        }
      }

      // 4. 5e Square Grid Lines
      if (this.showGrid) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
        ctx.lineWidth = 1;
        for (let x = 0; x <= COLS; x++) {
          ctx.beginPath(); ctx.moveTo(x * TILE, 0); ctx.lineTo(x * TILE, H); ctx.stroke();
        }
        for (let y = 0; y <= ROWS; y++) {
          ctx.beginPath(); ctx.moveTo(0, y * TILE); ctx.lineTo(W, y * TILE); ctx.stroke();
        }
      }

      // 4.5 Persistent AoE Spell Hazard Zones (Boiling Oil, Acid Gate, Frost Fields, Webs, etc.)
      if (s.zones && s.zones.length) {
        if (window.OAKHAVEN?.CombatVFX?.renderZones) {
          window.OAKHAVEN.CombatVFX.renderZones(ctx, s, TILE, now);
        } else {
          for (const z of s.zones) {
            for (const key of z.tiles) {
              const [zx, zy] = key.split(",").map(Number);
              const px = zx * TILE, py = zy * TILE;
              ctx.fillStyle = z.color;
              ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
              ctx.strokeStyle = "rgba(251, 146, 60, 0.75)";
              ctx.lineWidth = 2;
              ctx.strokeRect(px + 3, py + 3, TILE - 6, TILE - 6);
            }
          }
        }
      }

      // 4.55 Boss Special Telegraph Danger Overlay
      if (s.bossTelegraph) {
        const tele = s.bossTelegraph;
        const tFoe = (s.enemies || []).find(e => e.hp > 0 && (tele.foeId == null || e.id === tele.foeId));
        if (tFoe) {
          const pulse = 0.55 + 0.35 * Math.sin(now * 0.008);
          const sz = unitSize(tFoe);
          const fcx = (tFoe.x + sz / 2) * TILE;
          const fcy = (tFoe.y + sz / 2) * TILE;
          const kind = tele.kind || "cleave";
          ctx.save();
          if (kind === "breath" || kind === "nova" || kind === "cleave" || kind === "seismic_slam") {
            const rad = (kind === "cleave") ? 1 : 2;
            const warnTiles = this.getFootprintRingTiles(tFoe, rad);
            const fillCol = (kind === "cleave")
              ? `rgba(239, 68, 68, ${(0.18 + 0.14 * pulse).toFixed(2)})`
              : (kind === "nova")
                ? `rgba(168, 85, 247, ${(0.20 + 0.15 * pulse).toFixed(2)})`
                : (kind === "seismic_slam")
                  ? `rgba(217, 119, 6, ${(0.20 + 0.14 * pulse).toFixed(2)})`
                  : `rgba(249, 115, 22, ${(0.20 + 0.15 * pulse).toFixed(2)})`;
            const strokeCol = (kind === "cleave")
              ? `rgba(248, 113, 113, ${(0.55 + 0.35 * pulse).toFixed(2)})`
              : (kind === "nova")
                ? `rgba(192, 132, 252, ${(0.60 + 0.35 * pulse).toFixed(2)})`
                : (kind === "seismic_slam")
                  ? `rgba(251, 191, 36, ${(0.58 + 0.32 * pulse).toFixed(2)})`
                  : `rgba(251, 146, 60, ${(0.60 + 0.35 * pulse).toFixed(2)})`;
            for (const wt of warnTiles) {
              const exposure = this.blastExposure(tFoe,wt,kind);
              if (!exposure) continue;
              ctx.fillStyle = exposure < 1 ? "rgba(245, 181, 45, 0.3)" : fillCol;
              ctx.fillRect(wt.x * TILE + 2, wt.y * TILE + 2, TILE - 4, TILE - 4);
              ctx.strokeStyle = exposure < 1 ? "#fbbf24" : strokeCol;
              ctx.lineWidth = 1.5;
              ctx.setLineDash([5, 4]);
              ctx.strokeRect(wt.x * TILE + 3, wt.y * TILE + 3, TILE - 6, TILE - 6);
            }
          } else if ((kind === "poison_spit" || kind === "soul_drain") && s.hero && s.hero.hp > 0) {
            const los = this.checkUnitLos(tFoe, s.hero);
            const hcx = (s.hero.x + 0.5) * TILE;
            const hcy = (s.hero.y + 0.5) * TILE;
            const isDrain = kind === "soul_drain";
            ctx.strokeStyle = los.blocked
              ? `rgba(148, 163, 184, ${(0.45 + 0.2 * pulse).toFixed(2)})`
              : (isDrain
                ? `rgba(192, 132, 252, ${(0.58 + 0.34 * pulse).toFixed(2)})`
                : `rgba(74, 222, 128, ${(0.55 + 0.35 * pulse).toFixed(2)})`);
            ctx.lineWidth = 2.5;
            ctx.setLineDash([7, 5]);
            ctx.beginPath(); ctx.moveTo(fcx, fcy); ctx.lineTo(hcx, hcy); ctx.stroke();
            if (!los.blocked) {
              ctx.fillStyle = isDrain
                ? `rgba(168, 85, 247, ${(0.18 + 0.14 * pulse).toFixed(2)})`
                : `rgba(34, 197, 94, ${(0.18 + 0.14 * pulse).toFixed(2)})`;
              ctx.fillRect(s.hero.x * TILE + 2, s.hero.y * TILE + 2, TILE - 4, TILE - 4);
            }
          } else {
            const auraCol = (kind === "shield_wall")
              ? `rgba(250, 204, 21, ${(0.55 + 0.35 * pulse).toFixed(2)})`
              : `rgba(192, 132, 252, ${(0.55 + 0.35 * pulse).toFixed(2)})`;
            ctx.strokeStyle = auraCol;
            ctx.lineWidth = 3;
            ctx.setLineDash([6, 4]);
            ctx.beginPath(); ctx.arc(fcx, fcy, TILE * (sz * 0.52 + 0.10 + 0.08 * pulse), 0, Math.PI * 2); ctx.stroke();
          }
          // Warning beacon pill above boss token
          ctx.setLineDash([]);
          const warnTxt = `⚠️ ${tele.label || "Charging"}`;
          ctx.font = "bold 10px sans-serif";
          const tw = ctx.measureText(warnTxt).width + 10;
          const bx = Math.max(4, Math.min(W - tw - 4, fcx - tw / 2));
          const by = Math.max(4, tFoe.y * TILE - 16);
          ctx.fillStyle = "rgba(69, 26, 3, 0.88)";
          ctx.fillRect(bx, by, tw, 14);
          ctx.strokeStyle = `rgba(251, 191, 36, ${(0.65 + 0.3 * pulse).toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(bx, by, tw, 14);
          ctx.fillStyle = "#fde68a";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(warnTxt, bx + tw / 2, by + 7.5);
          ctx.restore();
        }
      }

      if(s.previewPath?.length) {
        ctx.save();
        ctx.strokeStyle="#ffda81";
        ctx.lineWidth=3;
        for(const step of s.previewPath)ctx.strokeRect(step.x*TILE+6,step.y*TILE+6,TILE-12,TILE-12);
        const end=s.previewPath[s.previewPath.length-1];
        ctx.fillStyle="rgba(250,205,105,.45)";
        ctx.fillRect(end.x*TILE,end.y*TILE,TILE,TILE);
        ctx.restore();
      }

      // 4.6 Interactive Targeting Preview (Yellow Range Reticles, AoE Footprint & Top Banner)
      if (s.targetMode) {
        const tm = s.targetMode;
        if (tm.type === "aoe" && this.hoverTile && distFt(s.hero.x, s.hero.y, this.hoverTile.x, this.hoverTile.y) <= (tm.rangeFt || 30)) {
          const prevTiles = this.getAoeTiles(this.hoverTile.x, this.hoverTile.y, tm.radiusSq || 1);
          for (const pt of prevTiles) {
            ctx.fillStyle = "rgba(250, 204, 21, 0.44)";
            ctx.fillRect(pt.x * TILE + 2, pt.y * TILE + 2, TILE - 4, TILE - 4);
            ctx.strokeStyle = "#fef08a";
            ctx.lineWidth = 2.5;
            ctx.strokeRect(pt.x * TILE + 2, pt.y * TILE + 2, TILE - 4, TILE - 4);
          }
          const hcx = (this.hoverTile.x + 0.5) * TILE;
          const hcy = (this.hoverTile.y + 0.5) * TILE;
          ctx.strokeStyle = "#fef9c3";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(hcx, hcy, 12, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (tm.type === "ranged" || tm.type === "melee") {
          const pulse = 0.5 + 0.5 * Math.sin(now / 180);
          for (const e of this.getLivingEnemies()) {
            const dFt = unitDistFt(s.hero, e);
            const inRange = dFt <= (tm.rangeFt || 5);
            const losOk = !tm.needsLos || !checkLineAndCover(s.grid, s.hero.x, s.hero.y, e.x, e.y).blocked;
            if (!inRange || !losOk) continue;
            const esz = unitSize(e);
            const ex = (e.vx + esz / 2) * TILE;
            const ey = (e.vy + esz / 2) * TILE;
            const er = (esz > 1 ? esz * TILE * 0.48 : 34) + pulse * 5;
            const hovered = !!(this.hoverTile && unitContainsTile(e, this.hoverTile.x, this.hoverTile.y));
            ctx.save();
            ctx.strokeStyle = hovered ? "#fef08a" : "#facc15";
            ctx.lineWidth = hovered ? 3.8 : 2.6;
            ctx.beginPath();
            ctx.arc(ex, ey, er, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(ex - er - 6, ey); ctx.lineTo(ex - er + 6, ey);
            ctx.moveTo(ex + er - 6, ey); ctx.lineTo(ex + er + 6, ey);
            ctx.moveTo(ex, ey - er - 6); ctx.lineTo(ex, ey - er + 6);
            ctx.moveTo(ex, ey + er - 6); ctx.lineTo(ex, ey + er + 6);
            ctx.stroke();
            ctx.restore();
          }
        }
        if (tm.type === "ally") {
          const pulse = 0.5 + 0.5 * Math.sin(now / 180);
          const targets = this.getLivingAlliedTargets(tm.rangeFt || 30, !!tm.allowSelf);
          for (const t of targets) {
            const u = t.unit;
            const usz = unitSize(u);
            const ux = (u.vx + usz / 2) * TILE;
            const uy = (u.vy + usz / 2) * TILE;
            const ur = (usz > 1 ? usz * TILE * 0.48 : 34) + pulse * 5;
            const hovered = !!(this.hoverTile && unitContainsTile(u, this.hoverTile.x, this.hoverTile.y));
            ctx.save();
            ctx.strokeStyle = hovered ? "#fef08a" : "#34d399";
            ctx.lineWidth = hovered ? 3.8 : 2.8;
            ctx.beginPath();
            ctx.arc(ux, uy, ur, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(ux, uy, ur + 4, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }
        // Top targeting banner
        ctx.fillStyle = "rgba(12, 10, 9, 0.90)";
        ctx.fillRect(14, 10, W - 28, 30);
        ctx.strokeStyle = tm.type === "teleport" ? "#c084fc" : (tm.type === "ally" ? "#34d399" : "#facc15");
        ctx.lineWidth = 2;
        ctx.strokeRect(14, 10, W - 28, 30);
        ctx.fillStyle = "#fef9c3";
        ctx.font = "bold 13.5px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const bannerTxt = tm.type === "teleport"
          ? `✨ ${tm.spellName}: Click a yellow tile within ${tm.rangeFt}ft to Teleport (Right-click / Esc to cancel)`
          : (tm.type === "aoe"
            ? `🎯 ${tm.spellName} (${tm.rangeFt}ft): Click a yellow tile to target AoE (Right-click / Esc to cancel)`
            : (tm.type === "ally"
              ? (tm.allowSelf
                ? `💚 ${tm.spellName} (${tm.rangeFt}ft): Click Yourself or an Ally on map/bottom bar (Right-click / Esc to cancel)`
                : `🤝 ${tm.spellName} (${tm.rangeFt}ft): Click an Ally within ${tm.rangeFt}ft on map/bottom bar (Right-click / Esc to cancel)`)
              : `🎯 ${tm.spellName} (${tm.rangeFt}ft): Click an enemy inside the yellow range (Right-click / Esc to cancel)`));
        ctx.fillText(bannerTxt, W / 2, 25);
      }

      // 5. Hover Tile Highlight + Step-by-Step Path Preview & Mid-Path Opportunity Attack Warning
      if (this.hoverTile && !s.targetMode) {
        const { x, y } = this.hoverTile;
        const c = s.reachable?.dist?.[y]?.[x];
        const canMove = s.turn === "hero" && !s.moving && activeUnit && isFinite(c) && c > 0 && c <= activeUnit.moveLeft;
        const previewPath = canMove ? reconstructStepPath(s.reachable, activeUnit.x, activeUnit.y, x, y) : null;
        const oaSteps = previewPath ? this.findPathOpportunityAttacks(previewPath) : new Set();
        const provokesOA = oaSteps.size > 0;

        if (previewPath && previewPath.length) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo((activeUnit.x + 0.5) * TILE, (activeUnit.y + 0.5) * TILE);
          for (const st of previewPath) ctx.lineTo((st.x + 0.5) * TILE, (st.y + 0.5) * TILE);
          ctx.strokeStyle = provokesOA ? "rgba(239, 68, 68, 0.85)" : (isSummonSelected ? "rgba(52, 211, 153, 0.88)" : "rgba(96, 165, 250, 0.85)");
          ctx.lineWidth = 3;
          ctx.setLineDash([7, 5]);
          ctx.stroke();
          ctx.setLineDash([]);
          previewPath.forEach((st, i) => {
            ctx.beginPath();
            ctx.arc((st.x + 0.5) * TILE, (st.y + 0.5) * TILE, oaSteps.has(i) ? 7 : 4.5, 0, Math.PI * 2);
            ctx.fillStyle = oaSteps.has(i) ? "#ef4444" : (isSummonSelected ? "#6ee7b7" : "#93c5fd");
            ctx.fill();
          });
          ctx.restore();
        }

        ctx.strokeStyle = provokesOA ? "#ef4444" : (canMove ? "#60a5fa" : "rgba(251, 191, 36, 0.65)");
        ctx.lineWidth = 3;
        ctx.strokeRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);

        const tType = s.grid[y][x];
        const label = tType === "gap" ? "Drop" : tType === "lava" ? "Lava" : provokesOA
          ? `⚠ OA! (${c}ft)`
          : (canMove ? (tType === "water" ? `Swim ${c}ft` : `Move ${c}ft`) : (tType === "water" ? "Water (Impassable)" : (tType === "cover" ? "Half Cover +2 AC" : (tType === "wall" ? "Impassable" : (tType === "difficult" ? "Difficult (10ft)" : `${distFt(s.hero.x, s.hero.y, x, y)}ft`)))));
        ctx.fillStyle = "rgba(12, 10, 9, 0.85)";
        ctx.fillRect(x * TILE + 2, Math.max(2, y * TILE - 20), TILE - 4, 18);
        ctx.fillStyle = provokesOA ? "#fca5a5" : "#fef3c7";
        ctx.font = "bold 10px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x * TILE + TILE / 2, Math.max(11, y * TILE - 11));
      }

      // 5.5 Autonomous Party Companion Tokens (Emerald/Cyan Allied Rings + HP Bars)
      const curInitTurn = Array.isArray(s.turnOrder) ? s.turnOrder[s.turnIdx] : null;
      for (const c of (s.companions || [])) {
        const cx = (c.vx + 0.5) * TILE;
        const cy = (c.vy + 0.5) * TILE;
        const cr = Math.round(26 * (c.formScale || 1));
        const isAlive = c.hp > 0;
        const isCompTurn = isAlive && curInitTurn && curInitTurn.kind === "companion" && curInitTurn.id === c.id;
        ctx.save();
        if (!isAlive) ctx.globalAlpha = 0.45;
        if (isCompTurn) {
          const cp = 3 + Math.sin(now / 220) * 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, cr + cp, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(251, 191, 36, 0.92)";
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fillStyle = "#064e3b";
        ctx.fill();
        const cTokSrc = c.formTokenPath || c.artPath;
        const cImg = cTokSrc ? getImg(cTokSrc, c.formTokenPath ? null : c.fallbackArtPath) : null;
        if (cImg && cImg.complete && cImg.naturalWidth > 0 && !cImg._failed) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, cr - 1, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(cImg, cx - cr, cy - cr, cr * 2, cr * 2);
          ctx.restore();
        } else {
          ctx.font = "20px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(isAlive ? (c.formIcon || "🛡️") : "💀", cx, cy);
        }
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = isCompTurn ? "#fde047" : (isAlive ? (c.wildShapeActive ? "#4ade80" : "#34d399") : "#ef4444");
        ctx.stroke();
        // Companion name + HP bar
        const cNameLabel = (c.wildShapeActive && c.formIcon) ? `${c.formIcon} ${c.name.split(" ")[0]}` : c.name.split(" ")[0];
        ctx.fillStyle = "rgba(0,0,0,0.78)";
        ctx.fillRect(cx - 30, cy - cr - 15, 60, 12);
        ctx.fillStyle = isAlive ? "#a7f3d0" : "#fca5a5";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(cNameLabel, cx, cy - cr - 9);
        if (isAlive) {
          const cPct = Math.max(0, Math.min(1, c.hp / Math.max(1, c.maxHp)));
          ctx.fillStyle = "rgba(0,0,0,0.8)";
          ctx.fillRect(cx - 24, cy + cr + 3, 48, 6);
          ctx.fillStyle = "#34d399";
          ctx.fillRect(cx - 23, cy + cr + 4, Math.round(46 * cPct), 4);
        }
        ctx.restore();
      }

      // 6. Summoned allies: emerald for player-owned, blue for NPC-owned.
      for (const a of (s.allies || [])) {
        if (a.hp <= 0) continue;
        const asz = unitSize(a);
        const ax = (a.vx + asz / 2) * TILE;
        const ay = (a.vy + asz / 2) * TILE;
        const ar = asz > 1 ? (asz * TILE * 0.43) : 27;
        const playerOwned = this.isPlayerSummon(a);
        const isControlled = playerOwned && (s.activeAllyIdx === a.id);
        ctx.save();
        if (asz > 1) {
          ctx.fillStyle = "rgba(16, 185, 129, 0.14)";
          ctx.fillRect(a.vx * TILE + 2, a.vy * TILE + 2, asz * TILE - 4, asz * TILE - 4);
          ctx.strokeStyle = isControlled ? "rgba(110, 231, 183, 0.85)" : "rgba(16, 185, 129, 0.55)";
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 4]);
          ctx.strokeRect(a.vx * TILE + 2, a.vy * TILE + 2, asz * TILE - 4, asz * TILE - 4);
          ctx.setLineDash([]);
        }
        if (isControlled && s.turn === "hero") {
          const ap = 3 + Math.sin(now / 240) * 2.5;
          ctx.beginPath();
          ctx.arc(ax, ay, ar + ap, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(52, 211, 153, 0.9)";
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(ax, ay, ar, 0, Math.PI * 2);
        ctx.fillStyle = "#064e3b";
        ctx.fill();
        const aImg = a.artPath ? getImg(a.artPath) : null;
        if (aImg && aImg.complete && aImg.naturalWidth > 0 && !aImg._failed) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(ax, ay, ar - 1, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(aImg, ax - ar, ay - ar, ar * 2, ar * 2);
          ctx.restore();
        } else {
          ctx.font = "22px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(a.icon || "🐾", ax, ay);
        }
        ctx.beginPath();
        ctx.arc(ax, ay, ar, 0, Math.PI * 2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = isControlled ? "#6ee7b7" : (playerOwned ? "#10b981" : "#60a5fa");
        ctx.stroke();
        // Ally HP bar
        const aPct = Math.max(0, Math.min(1, a.hp / Math.max(1, a.maxHp)));
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(ax - 24, ay + ar + 3, 48, 6);
        ctx.fillStyle = "#34d399";
        ctx.fillRect(ax - 23, ay + ar + 4, Math.round(46 * aPct), 4);
        ctx.restore();
      }

      // 7. Hero Token
      const hx = (s.hero.vx + 0.5) * TILE;
      const hy = (s.hero.vy + 0.5) * TILE;
      const hr = 30 * (s.hero.formScale || 1);
      ctx.save();
      // Active turn pulse ring
      if (s.turn === "hero") {
        const pulse = 3 + Math.sin(now / 260) * 2.5;
        ctx.beginPath();
        ctx.arc(hx, hy, hr + pulse, 0, Math.PI * 2);
        ctx.strokeStyle = s.hero.dodging ? "rgba(251, 191, 36, 0.85)" : "rgba(52, 211, 153, 0.8)";
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx.fillStyle = "#1c1917";
      ctx.fill();
      ctx.save();
      ctx.clip();
      const heroTokSrc = s.hero.formTokenPath || s.hero.tokenPath;
      const heroImg = heroTokSrc ? getImg(heroTokSrc) : null;
      if (heroImg && heroImg.complete && heroImg.naturalWidth > 0 && !heroImg._failed) {
        ctx.drawImage(heroImg, hx - hr, hy - hr, hr * 2, hr * 2);
      } else {
        ctx.font = "28px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(s.hero.formIcon || "🛡️", hx, hy);
      }
      ctx.restore();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#fbbf24";
      ctx.stroke();
      ctx.restore();

      // 8. All Living Enemy Tokens (Multi-Tile 1x1 / 2x2 / 3x3 Footprints, Target Selection Ring & HP Bars)
      const ac = this.callbacks?.getActiveCombat ? this.callbacks.getActiveCombat() : null;
      const selEnemy = this.getSelectedEnemy();
      for (const e of s.enemies) {
        if (e.hp <= 0) continue;
        const esz = unitSize(e);
        const ex = (e.vx + esz / 2) * TILE;
        const ey = (e.vy + esz / 2) * TILE;
        const er = esz > 1 ? (esz * TILE * 0.44) : (e.isBoss ? 35 : 29);
        const isSel = (e === selEnemy && s.enemies.length > 1);
        ctx.save();
        if (esz > 1) {
          ctx.fillStyle = "rgba(239, 68, 68, 0.14)";
          ctx.fillRect(e.vx * TILE + 2, e.vy * TILE + 2, esz * TILE - 4, esz * TILE - 4);
          ctx.strokeStyle = isSel ? "rgba(251, 191, 36, 0.85)" : "rgba(239, 68, 68, 0.65)";
          ctx.lineWidth = 2.2;
          ctx.setLineDash([7, 4]);
          ctx.strokeRect(e.vx * TILE + 2, e.vy * TILE + 2, esz * TILE - 4, esz * TILE - 4);
          ctx.setLineDash([]);
        }
        if (e.isBoss || isSel) {
          const bp = 4 + Math.sin(now / 220) * 2.5;
          ctx.beginPath();
          ctx.arc(ex, ey, er + bp, 0, Math.PI * 2);
          ctx.strokeStyle = isSel ? "rgba(251, 191, 36, 0.85)" : "rgba(239, 68, 68, 0.7)";
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(ex, ey, er, 0, Math.PI * 2);
        const eGrad = ctx.createRadialGradient(ex - 6, ey - 6, 4, ex, ey, er);
        eGrad.addColorStop(0, "#7f1d1d");
        eGrad.addColorStop(1, "#2a0a0a");
        ctx.fillStyle = eGrad;
        ctx.fill();
        const enemyImg = getImg(e.artPath, window.OAKHAVEN.monsterArt.byName["Unknown Creature"]);
        if (enemyImg && enemyImg.complete && enemyImg.naturalWidth > 0 && !enemyImg._failed) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(ex, ey, er - 1, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(enemyImg, ex - er, ey - er, er * 2, er * 2);
          ctx.restore();
        } else {
          ctx.font = e.isBoss ? "32px sans-serif" : "25px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(e.icon, ex, ey);
        }
        ctx.beginPath();
        ctx.arc(ex, ey, er, 0, Math.PI * 2);
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = (ac?.stunned > 0 || (e.stunned || 0) > 0) ? "#facc15" : (isSel ? "#fbbf24" : "#ef4444");
        ctx.stroke();
        // Number badge if multiple enemies
        if (s.enemies.length > 1) {
          ctx.fillStyle = isSel ? "#fbbf24" : "#991b1b";
          ctx.beginPath();
          ctx.arc(ex + er - 5, ey - er + 5, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = isSel ? "#1c1917" : "#fef2f2";
          ctx.font = "bold 11px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(`${e.id + 1}`, ex + er - 5, ey - er + 5);
        }
        // Individual Mini Enemy HP bar under token
        const hpPct = Math.max(0, Math.min(1, e.hp / Math.max(1, e.maxHp)));
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(ex - 28, ey + er + 3, 56, 7);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(ex - 27, ey + er + 4, Math.round(54 * hpPct), 5);
        ctx.restore();
      }

      // 8.5 Token Status Auras & Debuff Cues
      if (window.OAKHAVEN?.CombatVFX?.renderTokenAuras) {
        window.OAKHAVEN.CombatVFX.renderTokenAuras(ctx, s, ac, TILE, now);
      }

      // 8.7 Over-Token Live Map Animations (flying birds, blowing sand, snow, embers, leaves, fireflies, spores, arcane motes)
      if (window.OAKHAVEN?.VttMapFX?.drawOverTokens) {
        window.OAKHAVEN.VttMapFX.drawOverTokens(ctx, W, H, s.mapUrl, s.biome, now);
      }

      // 9. Multi-Stage CombatVFX + Legacy Floating Numbers
      if (window.OAKHAVEN?.CombatVFX?.renderEffects) {
        window.OAKHAVEN.CombatVFX.renderEffects(ctx, this, now);
      }
      this.fx = this.fx.filter(f => now < f.born + f.dur);
      for (const f of this.fx) {
        if (now < f.born) continue;
        const p = (now - f.born) / f.dur;
        ctx.save();
        if (f.type === "beam") {
          ctx.globalAlpha = 1 - p;
          ctx.strokeStyle = f.color;
          ctx.lineWidth = 6 * (1 - p) + 2;
          ctx.beginPath();
          ctx.moveTo(f.x1, f.y1);
          ctx.lineTo(f.x2, f.y2);
          ctx.stroke();
        } else if (f.type === "slash") {
          ctx.globalAlpha = 1 - p;
          ctx.strokeStyle = f.color;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(f.x2, f.y2, 26 + p * 18, -Math.PI * 0.7, Math.PI * 0.35);
          ctx.stroke();
        } else if (f.type === "ring") {
          ctx.globalAlpha = 1 - p;
          ctx.strokeStyle = f.color;
          ctx.lineWidth = 6 * (1 - p) + 2;
          ctx.beginPath();
          ctx.arc(f.x, f.y, 18 + p * f.maxR, 0, Math.PI * 2);
          ctx.stroke();
        } else if (f.type === "float") {
          ctx.globalAlpha = 1 - p * p;
          ctx.font = "bold 18px sans-serif";
          ctx.textAlign = "center";
          ctx.fillStyle = "#000000";
          ctx.fillText(f.text, f.x + 1.5, f.y - p * 36 + 1.5);
          ctx.fillStyle = f.color;
          ctx.fillText(f.text, f.x, f.y - p * 36);
        }
        ctx.restore();
      }

      // 9.5 Night / Dusk Tactical Lighting & Camp Ambush Darkness
      const wt = window.OAKHAVEN?.getWorldTime?.();
      if (ac?.isNightAmbush || (wt && wt.phase && wt.phase !== "Day")) {
        ctx.save();
        if (ac?.isNightAmbush || wt?.isNight) {
          ctx.fillStyle = ac?.isNightAmbush ? "rgba(5, 10, 28, 0.46)" : "rgba(7, 13, 36, 0.34)";
          ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE);
          const hx = (s.hero.vx + 0.5) * TILE;
          const hy = (s.hero.vy + 0.5) * TILE;
          const lr = TILE * 3.4;
          const lg = ctx.createRadialGradient(hx, hy, TILE * 0.3, hx, hy, lr);
          lg.addColorStop(0, "rgba(253, 186, 116, 0.22)");
          lg.addColorStop(0.6, "rgba(251, 146, 60, 0.07)");
          lg.addColorStop(1, "rgba(251, 146, 60, 0)");
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(hx, hy, lr, 0, Math.PI * 2);
          ctx.fill();
        } else if (wt?.phase === "Dusk") {
          ctx.fillStyle = "rgba(180, 65, 12, 0.14)";
          ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE);
        } else if (wt?.phase === "Dawn") {
          ctx.fillStyle = "rgba(251, 146, 60, 0.08)";
          ctx.fillRect(0, 0, COLS * TILE, ROWS * TILE);
        }
        ctx.restore();
      }

      ctx.restore();
      ctx.restore();
    }
  };

  window.OAKHAVEN.VTT = VTT;
})();
