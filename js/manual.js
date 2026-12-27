/* ============================================================
   CHRONICLES OF OAKHAVEN — COMPLETE ADVENTURER'S MANUAL & INDEX
   Searchable, tabbed in-game manual covering Controls, Town &
   World, Tactical VTT Combat, Magic & Skills, Party & Loot, and
   Gear & Save Systems for both Desktop and Mobile players.
   ============================================================ */
(function (global) {
  "use strict";

  const TABS = [
    { id: "index",    icon: "📑", label: "Index" },
    { id: "controls", icon: "🎮", label: "Controls" },
    { id: "world",    icon: "🗺️", label: "Town & World" },
    { id: "combat",   icon: "⚔️", label: "Combat & VTT" },
    { id: "magic",    icon: "✨", label: "Magic & Skills" },
    { id: "party",    icon: "🤝", label: "Party & Loot" },
    { id: "gear",     icon: "🎒", label: "Gear & Saves" }
  ];

  const SECTIONS = [
    // ==================== TAB: CONTROLS ====================
    {
      id: "ctrl_movement",
      tab: "controls",
      group: "Navigation & Movement",
      icon: "🧭",
      title: "Town & Interior Movement (Desktop & Mobile)",
      keywords: "wasd arrows click tap move walk enter space esc exit door drag pan camera fit map follow",
      summary: "Walking Oakhaven Village, entering buildings, and mobile pan/fit cameras.",
      html: `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div class="p-2.5 rounded-lg bg-stone-900/80 border border-stone-800 space-y-1.5">
            <div class="font-bold text-amber-300">🖥️ Desktop Controls</div>
            <ul class="space-y-1 text-stone-300 list-disc list-inside">
              <li><strong>Walk:</strong> <kbd class="px-1 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">W</kbd> <kbd class="px-1 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">A</kbd> <kbd class="px-1 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">S</kbd> <kbd class="px-1 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">D</kbd>, <strong>Arrow Keys</strong>, or <strong>Left-Click</strong> any walkable tile or building door.</li>
              <li><strong>Enter Building / Talk to NPC:</strong> Walk onto a glowing doorway, click an NPC directly, or press <kbd class="px-1 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">Enter</kbd> / <kbd class="px-1 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">Space</kbd> nearby.</li>
              <li><strong>Exit / Back:</strong> Walk onto an <strong class="text-amber-200">EXIT</strong> doorway tile or press <kbd class="px-1 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">Esc</kbd> to step back outside or close open panels.</li>
            </ul>
          </div>
          <div class="p-2.5 rounded-lg bg-stone-900/80 border border-stone-800 space-y-1.5">
            <div class="font-bold text-emerald-300">📱 Mobile &amp; Touch Controls</div>
            <ul class="space-y-1 text-stone-300 list-disc list-inside">
              <li><strong>Tap to Move / Interact:</strong> Tap any road, NPC, doorway, or glowing Outskirts prop to auto-path smoothly to it.</li>
              <li><strong>1-Finger Drag-to-Pan:</strong> On portrait phone screens, drag your finger horizontally to look across wide maps without accidentally walking.</li>
              <li><strong>Camera Toggle (🔍 Fit Map / 🎯 Follow):</strong> Tap the camera button in the top HUD to switch between zoomed hero-follow view and full-map overview.</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: "ctrl_outskirts",
      tab: "controls",
      group: "Navigation & Movement",
      icon: "📣",
      title: "Party Commands: Explore, Move & To Me",
      keywords: "outskirts explore move to me wander click recall regroup formation r key party buttons",
      summary: "Use Explore, Move, and To Me above each companion's portrait card in Town and Outskirts.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Overworld Action Buttons:</strong> Above each living companion's portrait card in the bottom Party Bar (while in Town, Town Interiors, or the Outskirts — hidden during battle), you have three direct commands:</li>
          <li><strong>Explore:</strong> Sends that companion out to independently roam and scout around the current map (keeping watch and uncovering hidden Outskirts encounters).</li>
          <li><strong>Move:</strong> Click <strong>Move</strong>, then click or tap anywhere on the map to march that companion to that exact spot and hold position.</li>
          <li><strong>To Me (or Double-Tap / <kbd class="px-1.5 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">R</kbd>):</strong> Immediately recalls your entire party back into formation around you.</li>
          <li><strong>Interactive Finds:</strong> Either you or a scouting companion can trigger hidden ambushes or glinting roadside discoveries in the Outskirts!</li>
        </ul>
      `
    },
    {
      id: "ctrl_combat",
      tab: "controls",
      group: "Combat & UI Controls",
      icon: "🎯",
      title: "Tactical VTT Map, Targeting & Combat Bar Controls",
      keywords: "combat controls vtt blue tiles yellow range target frame top center right click long press inspect cancel esc",
      summary: "Moving, targeting enemies or allies, inspecting spells, and controlling summoned allies.",
      html: `
        <div class="space-y-2 text-xs text-stone-300">
          <ul class="space-y-1.5 list-disc list-inside">
            <li><strong>Blue Highlighted Tiles:</strong> Click or tap any blue square within your movement allowance (<code class="text-sky-300">30 ft</code> default) to step there along the shortest safe path. Red sword warnings highlight squares that provoke an Opportunity Attack.</li>
            <li><strong>Selecting &amp; Attacking Targets:</strong> Click/tap any living enemy token once to lock it into the <strong>Top-Center Target Frame</strong> (showing its current HP and active Buffs/Debuffs); click/tap a targeted enemy again to strike immediately with your active weapon!</li>
            <li><strong>Inspecting Allies in Top-Center Frame:</strong> Tap any living Companion (or Hero) on the battlemap outside targeting mode to view their live Health &amp; Buffs/Debuffs in the top-center frame.</li>
            <li><strong>Yellow / Emerald Targeting Mode:</strong> Selecting a spell or gear ability highlights valid tiles in <span class="text-yellow-300 font-semibold">Yellow</span> (melee reach, ranged radius, AoE blast, or teleport) or <span class="text-emerald-300 font-semibold">Emerald</span> (healing/wards like <em>Mend Wounds</em> or <em>Oakhaven Bastion-Guard</em>—click the unit on the map <em>or</em> click its portrait card on the bottom bar!).</li>
            <li><strong>Cancel Targeting:</strong> Right-click anywhere or press <kbd class="px-1 py-0.5 rounded bg-stone-800 border border-stone-600 text-[10px]">Esc</kbd>.</li>
            <li><strong>Full Spell &amp; Skill Inspector:</strong> <strong>Right-click</strong> (Desktop) or <strong>Long-press ~0.4s</strong> (Mobile) on any spell, class ability, or item skill button to pop up its complete stat &amp; targeting breakdown.</li>
          </ul>
        </div>
      `
    },
    {
      id: "ctrl_hud_sheet",
      tab: "controls",
      group: "Combat & UI Controls",
      icon: "📜",
      title: "Bottom Bar, Character Sheet, Party Drag-and-Drop & Grid Overlay",
      keywords: "bottom bar character menu button drag drop potion item companion sheet stance grid overlay toggle",
      summary: "Managing gear, feeding potions to companions by dragging, and toggling the map path grid.",
      html: `
        <div class="space-y-2.5 text-xs text-stone-300">
          <ul class="space-y-1.5 list-disc list-inside">
            <li><strong>Bottom Party &amp; Action Bar:</strong> Centered across the bottom of the screen on both Desktop and Mobile. Shows Hero &amp; Companion HP, MP, active Buffs/Debuffs with turn counters, and pinned <strong>📜 Character</strong> + <strong>☰ Menu</strong> buttons right underneath the portrait cards.</li>
            <li><strong>Hero &amp; Companion Inspection:</strong> Tap the Hero card (or press <strong>📜 Character</strong>) to open your full Character Sheet, Backpack, Shared Pouch, Prepared Spells, and Subclass Abilities. <strong>Hold (~0.35s)</strong> or <strong>Right-click</strong> any Companion portrait to inspect their private Inventory, Equipped Gear, Wishlist, and Combat AI Stance.</li>
            <li><strong>Drag / Long-Press Items to Companions:</strong> Drag any weapon, armor piece, or potion from your Backpack or Shared Pouch (or long-press on mobile) and drop it directly onto a Hero or Companion portrait to equip or use it on them!</li>
          </ul>
          <div class="p-2.5 rounded-xl bg-stone-900/90 border border-amber-700/35 flex items-center justify-between gap-3">
            <div>
              <div class="font-display text-xs uppercase text-amber-300 font-bold">🗺️ Oakhaven Map Path Grid Overlay</div>
              <div class="text-[11px] text-stone-400">Toggle walkable tile highlights on the Oakhaven Village overworld map.</div>
            </div>
            <button id="btn-toggle-grid" type="button" class="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-600 text-xs text-amber-200 font-semibold shrink-0">
              Grid: Off
            </button>
          </div>
        </div>
      `
    },

    // ==================== TAB: TOWN & WORLD ====================
    {
      id: "world_oakhaven",
      tab: "world",
      group: "Oakhaven City Districts",
      icon: "🏘️",
      title: "Oakhaven Village & Living Interiors",
      keywords: "town village square living interiors errands ambient soundscapes buildings",
      summary: "Your safe frontier hub between expeditions, with living NPCs, ambient audio, and companion errands.",
      html: `
        <p class="text-xs text-stone-300 leading-relaxed mb-2">
          Every expedition begins and ends in <strong>Oakhaven</strong>. Each district and building has its own walkable interior map, patrolling NPCs, bespoke ambient soundscapes (wind, river water, bustling market chatter, crackling forge fire, tavern lute), and wandering customers.
        </p>
        <p class="text-xs text-stone-300 leading-relaxed">
          While you walk through the Market, Tavern, Forge, Vault, Guildhall, or Temple, your <strong>party companions walk off on real autonomous errands</strong>—visiting vendors to upgrade or repair their gear, buying consumables with their own coin, chatting with shopkeepers, and storing spare materials in unlocked Vault tabs!
        </p>
      `
    },
    {
      id: "world_tavern",
      tab: "world",
      group: "Oakhaven City Districts",
      icon: "🍺",
      title: "The Rusty Flagon Tavern (Leads, Recruits & Bram's d3 Tips)",
      keywords: "tavern rusty flagon bram tip d3 quest giver recruit hire resting buff innkeeper",
      summary: "Rest for attribute buffs, recruit mercenaries, hear quest rumors, and buy Bram's d3 rumors.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Tavern Patrons &amp; Quest Rumors:</strong> Rotating travelers sit around the tavern tables. Speak to patrons to uncover rumors of quests across the Thornwood, Ruins, and Cliffs (stored in your <strong>📓 Hero Journal</strong> until you travel out to find them!).</li>
          <li><strong>Innkeeper Bram's Paid Rumor (1d3 Roll):</strong> Tipping Bram rolls a <strong>1d3</strong>:
            <span class="text-amber-300 font-semibold">(1)</span> reveals which adventurer is currently looking to join a party,
            <span class="text-emerald-300 font-semibold">(2)</span> points out who is offering paid quest work, or
            <span class="text-sky-300 font-semibold">(3)</span> delivers one of dozens of solemnly delivered, completely useless bits of tavern wisdom!</li>
          <li><strong>Hiring &amp; Resting:</strong> Pay for a warm bed to recover full HP/MP/Luck and receive a <strong>Well-Rested (+1 Attribute)</strong> buff until your next adventure ends, or hire Companions at the tables.</li>
        </ul>
      `
    },
    {
      id: "world_market_forge",
      tab: "world",
      group: "Oakhaven City Districts",
      icon: "⚒️",
      title: "Market Square, Master Forge & Crafting Workbenches",
      keywords: "market shop armory apothecary arcane emporium forge craft recipes schematics workbench materials",
      summary: "Buying, selling, crafting weapons/armor/potions, and learning Rare Forge Schematics.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Market Square:</strong> Visit <em>Borin's Armory</em>, the <em>Apothecary</em>, and the <em>Arcane Emporium</em> to buy gear, Pitch Torches, Alchemist's Bombs, potions, and Rare Scrolls, or sell unwanted loot. Companions also spend their own earned gold here and sell old outgrown equipment!</li>
          <li><strong>Forge &amp; Workbenches:</strong> Combine <strong>Crafting Materials</strong> (<em>Iron Ore, Bone Dust, Glowcap Spores, Runed Shards, Sea Salt, Shadow Essence,</em> etc.) to forge custom weapons, shields, rings, potions, and masterwork gear.</li>
          <li><strong>Crafting Material Pools:</strong> Crafting automatically draws from your Backpack, Shared Party Pouch, and any <strong>unlocked Party-accessible Vault tabs</strong>. Discover <strong>Forge Schematics</strong> in quests to unlock rare masterwork recipes!</li>
        </ul>
      `
    },
    {
      id: "world_temple_guild_vault",
      tab: "world",
      group: "Oakhaven City Districts",
      icon: "☀️",
      title: "Temple of the Dawn, Guildhall & Shared Account Vault",
      keywords: "temple dawn priestess blessing resurrect guildhall training stat skill spell vault shared tabs party locked",
      summary: "Resurrection & Blessings, Paid Hero Training, and multi-tab cross-character Shared Vault storage.",
      html: `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div class="p-2.5 rounded-lg bg-stone-900/80 border border-amber-700/30 space-y-1">
            <div class="font-bold text-amber-300">☀️ Temple of the Dawn</div>
            <p class="text-stone-300 leading-relaxed">Restore HP, MP &amp; Current Luck, buy a <strong>Dawn Blessing</strong> (+1 AC or +1 Max Luck for one quest), or <strong>Resurrect fallen Companions</strong> for a gold fee scaled to their level (unless playing Hardcore!).</p>
          </div>
          <div class="p-2.5 rounded-lg bg-stone-900/80 border border-sky-700/30 space-y-1">
            <div class="font-bold text-sky-300">🏛️ Guildhall</div>
            <p class="text-stone-300 leading-relaxed">Invest gold to train each Core Attribute up to <strong>3 times</strong> (500 / 1,000 / 1,500 GP), learn up to <strong>3 extra Skills</strong> (500 GP each), and learn up to <strong>2 extra Spells</strong> (500 GP each).</p>
          </div>
          <div class="p-2.5 rounded-lg bg-stone-900/80 border border-emerald-700/30 space-y-1">
            <div class="font-bold text-emerald-300">🏦 Shared Account Vault</div>
            <p class="text-stone-300 leading-relaxed">Persists gold &amp; gear across all 5 Hero Save Slots and survives death! Create custom tabs with icons/colors. Mark a tab <strong>Unlocked (Party)</strong> to let companions automatically deposit crafting materials for crafting, or <strong>Locked</strong> for Hero-only storage.</p>
          </div>
        </div>
      `
    },
    {
      id: "world_outskirts",
      tab: "world",
      group: "Frontier Expeditions",
      icon: "🌲",
      title: "Oakhaven Outskirts, Hidden Events & Perception Sparkles",
      keywords: "outskirts trailhead thornwood abbey saltfang cliffs tile scene random encounter 1 in 6 ambush goblin wooden box hidden perception sparkle d20",
      summary: "Six connected battlemaps with hidden map events, 1-in-6 random encounters, and silent Perception checks.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>The Frontier Trail:</strong> Leave Oakhaven's northern gate into the safe <em>Outskirts Trailhead</em>, then branch across 6 connected battlemaps spanning <strong>Thornwood Forest</strong>, <strong>Old Abbey Ruins</strong>, and <strong>Saltfang Cliffs</strong>.</li>
          <li><strong>Active Quest Leads:</strong> Walking road transitions advances your Outskirts Expedition toward a Journal Lead (or discovers a brand-new frontier quest at the finale!).</li>
          <li><strong>Hidden Map Events &amp; Silent Perception Rolls (<code class="text-amber-300">d20 + 2</code>):</strong> Both battlemap-specific landmark scenes and random encounters are <strong>completely invisible</strong>—without the <strong>Perception</strong> skill, you will stumble onto them unknowingly right when you step on top of them!</li>
          <li><strong>4-Tile Sparkle Warning:</strong> If your Hero or an active Companion has <strong>Perception</strong>, entering a battlemap silently rolls <code class="text-amber-300">d20 + 2</code> against each event's concealment DC (harder secrets have higher DCs, so even trained scouts can still miss one). On a success, a subtle golden sparkle shimmers when you get within <strong>4 spaces</strong>!</li>
          <li><strong>30 Animated Random Encounters (1-in-6 Chance):</strong> Roughly <strong>1 in every 6 Outskirts battlemaps</strong> hides a unique random encounter:
            <ul class="ml-5 mt-1 space-y-1 list-circle text-stone-300">
              <li><strong>Ambushes (14 types):</strong> Stumble near hidden foes and they burst onto the map to surround you, shriek an animated battle-cry bubble, and launch combat!</li>
              <li><strong>Interactive Discoveries (16 types):</strong> Hidden stashes &amp; encounters (such as a <em>Half-Buried Wooden Box</em>, glowing toadstool ring, or wounded courier) animate upon discovery with Skill Checks and rewards.</li>
            </ul>
          </li>
        </ul>
      `
    },

    // ==================== TAB: COMBAT & VTT ====================
    {
      id: "combat_economy",
      tab: "combat",
      group: "Turn Structure & Movement",
      icon: "⏱️",
      title: "Initiative Turn Order & Action Economy",
      keywords: "initiative turn order action bonus action move 30ft dash dodge disengage flee opportunity attack",
      summary: "Initiative rolls, Movement, Action vs Bonus Action (⚡), Dodge, Disengage, and Opportunity Attacks.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Initiative &amp; Turn Order:</strong> At battle start, every hero, companion, summoned ally, and enemy rolls <code class="text-amber-300">1d20 + Agility/DEX Mod</code>. The Turn Order strip sits directly above the bottom tactical dock so it never covers the map.</li>
          <li><strong>Your Turn Economy:</strong> Each turn gives you <strong>Movement</strong> (normally 30 ft / 6 squares), <strong>1 Action</strong>, and <strong>1 Bonus Action (<span class="text-amber-300">⚡</span>)</strong>.</li>
          <li><strong>Tactical Moves:</strong>
            <span class="text-sky-300 font-semibold">Dash</span> doubles remaining movement (Bonus Action for Rogues!),
            <span class="text-indigo-300 font-semibold">Dodge</span> gives all enemies <strong>-3 ATK</strong> until your next turn,
            <span class="text-emerald-300 font-semibold">Disengage</span> lets you walk out of melee reach without provoking <strong>Opportunity Attacks</strong>, and
            <span class="text-stone-200 font-semibold">Flee</span> attempts retreat to the adventure's escape page.</li>
        </ul>
      `
    },
    {
      id: "combat_targeting",
      tab: "combat",
      group: "Range, Cover & Target HUD",
      icon: "🏹",
      title: "Strict Melee vs. Ranged Rules, Cover & Top-Center Target Frame",
      keywords: "melee range yellow tiles line of sight cover half full aoe target frame health buffs debuffs",
      summary: "Melee reach enforcement, yellow range overlays, cover penalties, and inspecting targets.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Melee vs. Ranged Discipline:</strong> Strict melee skills and touch spells (5 ft / 10 ft reach) require standing adjacent to your target—you cannot fire melee attacks across the room! Hovering or clicking any combat button previews its valid yellow range on the battlemap.</li>
          <li><strong>Line of Sight &amp; Cover:</strong> Pillars and boulders block movement and grant <strong>Half Cover (+2 AC)</strong> or <strong>Full Cover</strong> (blocks targeted ranged attacks, though arcing AoE spells can still splash around corners!).</li>
          <li><strong>Top-Center Target Frame:</strong> Centered at the top of your screen, displaying <strong>only your currently targeted unit's Health Bar and active Buffs/Debuffs</strong>. Click any Enemy, Companion, Hero, or Summon on the map to switch who is shown there—nothing else crowds the corners!</li>
          <li><strong>Controlled Summons:</strong> If you summon a beast or construct ally, a <strong>Control Bar</strong> appears above the Turn Order strip (or tap the summon's token) so you can move and command your summoned creature directly each turn!</li>
        </ul>
      `
    },
    {
      id: "combat_rolls",
      tab: "combat",
      group: "Dice, Hazards & Victory",
      icon: "🎲",
      title: "Attack Rolls, Test Your Luck, Damage Types & Ground Hazards",
      keywords: "2d6 attack crit test your luck resistance vulnerability boiling oil hazard dot burn poison",
      summary: "How 2d6 combat hits work, spending Current Luck, elemental interactions, and persistent spell zones.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>2d6 Combat Math:</strong> Standard weapon strikes roll <code class="text-amber-300">2d6 + Attack Bonus &ge; Enemy AC</code>. Rolling 12 (or meeting your Crit Range) triggers a Critical Hit!</li>
          <li><strong>🍀 Test Your Luck:</strong> In combat or desperate hazards, Spend 1 Current Luck to roll <code class="text-amber-300">2d6 &le; Current Luck</code> for a desperate bonus strike or escape (reduces Current Luck by 1 until resting at the Inn/Temple).</li>
          <li><strong>Resistances &amp; Vulnerabilities:</strong> Undead take <strong>2× Radiant/Torch damage</strong>; trolls &amp; blights burn fast from Fire. Check enemy vulnerabilities before firing heavy spells!</li>
          <li><strong>Persistent Ground Zones:</strong> Spells like <em>Boiling Oil</em> launch arcing globs that coat target tiles in bubbling hazards for several turns, dealing damage and hindering movement to anyone entering or starting inside them!</li>
        </ul>
      `
    },

    // ==================== TAB: MAGIC & SKILLS ====================
    {
      id: "magic_stats",
      tab: "magic",
      group: "Character & Magic",
      icon: "📊",
      title: "Core Attributes & Derived Combat Stats",
      keywords: "might agility arcana spirit luck hp mp ac atk attribute level up stat point",
      summary: "What Might, Agility, Arcana, Spirit, and Luck govern on your Character Sheet.",
      html: `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
          <div class="p-2 rounded-lg bg-stone-900/80 border border-stone-800"><strong>💪 Might:</strong> Melee damage, heavy weapon Attack Bonus, Athletics &amp; Intimidation checks.</div>
          <div class="p-2 rounded-lg bg-stone-900/80 border border-stone-800"><strong>🏃 Agility:</strong> Ranged weapon Attack Bonus, Initiative (<code class="text-amber-200">+DEX Mod</code>), AC bonus, Stealth &amp; Lockpicking checks.</div>
          <div class="p-2 rounded-lg bg-stone-900/80 border border-stone-800"><strong>🔮 Arcana:</strong> Max MP, spell damage/attack bonus, Lore, Alchemy &amp; Tinkering checks.</div>
          <div class="p-2 rounded-lg bg-stone-900/80 border border-stone-800"><strong>🌿 Spirit:</strong> Healing power, radiant/nature power, Perception, Herbalism, Persuasion, Tracking &amp; Survival.</div>
          <div class="p-2 rounded-lg bg-stone-900/80 border border-stone-800 sm:col-span-2"><strong>🍀 Luck:</strong> Max &amp; Current Luck pool for <em>Test Your Luck</em>, plus subtle fortune on critical turns and gold drops. Leveling up grants <strong>+4 Max HP, +2 Max MP, and +1 Stat Point</strong>!</div>
        </div>
      `
    },
    {
      id: "magic_spells",
      tab: "magic",
      group: "Character & Magic",
      icon: "✨",
      title: "Prepared Spells, Target Types, Scrolls & Subclass Skills",
      keywords: "prepared spells scrolls self ally only aoe class subclass ability charges relic",
      summary: "Managing your 4 prepared spells, reading Target Badges, and spending Class/Item charges.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Prepared Spells (Max 4):</strong> While inside Oakhaven, open your Character Sheet's <strong>Magic</strong> tab to swap up to <strong>4 Prepared Spells</strong> into your active spellbook. Learning Rare Spell Scrolls from your Backpack adds new spells permanently!</li>
          <li><strong>Spell &amp; Skill Target Badges:</strong> Every spell clearly displays who it hits:
            <span class="text-sky-300">🧘 Self</span>,
            <span class="text-emerald-300">💚 Self or Ally</span>,
            <span class="text-emerald-200">🤝 Ally Only</span>,
            <span class="text-amber-300">🎯 Enemy</span>,
            <span class="text-orange-300">💥 AoE</span>,
            <span class="text-rose-300">💥 Self AoE</span>, or
            <span class="text-purple-300">🐾 Summon</span>.</li>
          <li><strong>Class &amp; Subclass Abilities:</strong> Each Archetype gets a signature Quest Power (1/Quest), while Subclasses unlock active &amp; passive powers at <strong>Lv. 1, Lv. 5, and Lv. 10</strong>.</li>
          <li><strong>Equipment Relic Skills:</strong> Rare gear grants active skills (like <em>Aegis of Oakhaven</em>'s <strong>Oakhaven Bastion-Guard</strong>!) usable from the <strong>🏺 Gear &amp; Items</strong> or <strong>⚡ Bonus</strong> tabs (and out of combat if marked OOC!).</li>
        </ul>
      `
    },
    {
      id: "magic_skills",
      tab: "magic",
      group: "Skills & Status Glossary",
      icon: "🎲",
      title: "All 12 Trained Skills & Party Skill Checks (2 Per Trip)",
      keywords: "skill check party picker 2 checks per trip fatigued torch lockpicking stealth lore athletics perception herbalism persuasion tracking alchemy survival tinkering intimidation",
      summary: "How 2d6 skill checks select party specialists, the 2-per-trip fatigue rule, and Pitch Torches.",
      html: `
        <div class="space-y-2 text-xs text-stone-300">
          <p>Adventure Skill Checks roll <code class="text-amber-300">2d6 + Stat (+2 if Skilled) + Gear Bonus (+2 if Torch Lit) &ge; DC</code>. When a check arises, the <strong>Party Skill Check Picker</strong> lets you choose <em>any</em> standing Hero or Companion to make the attempt and highlights the highest pass %!</p>
          <p><strong>Stamina Rule (2/Trip):</strong> Each party member gets <strong>2 full-strength skill checks per trip</strong> until returning to Oakhaven. If everyone standing has used both checks, heroes may still attempt checks with <strong>-2 Fatigued Effort</strong>. Lighting a <strong>🔥 Pitch Torch</strong> boosts ALL checks for the whole quest by +2!</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-1 text-[11px]">
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>🔓 Lockpicking:</strong> Doors, traps &amp; boxes</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>🥷 Stealth:</strong> Sneaking &amp; ambushes</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>📜 Lore:</strong> Runes, riddles &amp; history</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>💪 Athletics:</strong> Heaving, climbing &amp; swimming</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>👁️ Perception:</strong> Spotting traps &amp; secrets</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>🌿 Herbalism:</strong> Roots, poisons &amp; healing</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>🗣️ Persuasion:</strong> Parley, bluff &amp; bartering</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>🐾 Tracking:</strong> Prints &amp; wilderness trails</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>⚗️ Alchemy:</strong> Vials, reagents &amp; mixtures</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>🧭 Survival:</strong> Weather, bogs &amp; campcraft</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>⚙️ Tinkering:</strong> Clockwork gears &amp; latches</div>
            <div class="p-1.5 rounded bg-stone-900 border border-stone-800"><strong>😡 Intimidation:</strong> Rattling &amp; breaking foes</div>
          </div>
        </div>
      `
    },
    {
      id: "magic_status_glossary",
      tab: "magic",
      group: "Skills & Status Glossary",
      icon: "🛡️",
      title: "Buffs & Debuffs Icon Glossary",
      keywords: "buff debuff shield evade rage wild shape stun root weaken bleed burn grand hex mark inspired",
      summary: "Key to every status badge shown on Hero Nameplates and the Top-Center Target Frame.",
      html: `
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[11px] text-stone-300">
          <div class="p-1.5 rounded bg-sky-950/70 border border-sky-700/50"><strong>🛡️ Ward (Xt):</strong> +3 Armor Class</div>
          <div class="p-1.5 rounded bg-purple-950/70 border border-purple-700/50"><strong>🌑 Evasion (Xt):</strong> +2 Armor Class</div>
          <div class="p-1.5 rounded bg-sky-950/70 border border-sky-700/50"><strong>💨 Dodge (1t):</strong> Enemies take -3 ATK</div>
          <div class="p-1.5 rounded bg-emerald-950/70 border border-emerald-700/50"><strong>🦶 Disengage (1t):</strong> Immune to Opportunity Attacks</div>
          <div class="p-1.5 rounded bg-amber-950/70 border border-amber-700/50"><strong>⚔️+X (Xt):</strong> Bonus Attack roll</div>
          <div class="p-1.5 rounded bg-red-950/70 border border-red-700/50"><strong>🔥 Rage:</strong> 2× Dealt / 2× Taken DMG</div>
          <div class="p-1.5 rounded bg-emerald-950/70 border border-emerald-700/50"><strong>🐻 Wild Shape:</strong> +3 AC &amp; +4 Strike DMG</div>
          <div class="p-1.5 rounded bg-yellow-950/70 border border-yellow-700/50"><strong>⚡ Stunned (Xt):</strong> Target skips its turn</div>
          <div class="p-1.5 rounded bg-cyan-950/70 border border-cyan-700/50"><strong>🧊 Rooted (Xt):</strong> Movement locked to 0 ft</div>
          <div class="p-1.5 rounded bg-sky-950/70 border border-sky-700/50"><strong>❄️ Weakened (Xt):</strong> Target suffers -2 ATK</div>
          <div class="p-1.5 rounded bg-emerald-950/70 border border-emerald-700/50"><strong>☠️ DoT (Xt):</strong> Burn/Poison/Bleed damage per turn</div>
          <div class="p-1.5 rounded bg-fuchsia-950/70 border border-fuchsia-700/50"><strong>🕯️ Grand Hex:</strong> -3 ATK, -2 AC, 4 dmg/turn</div>
        </div>
      `
    },

    // ==================== TAB: PARTY & LOOT ====================
    {
      id: "party_companions",
      tab: "party",
      group: "Companions & Economy",
      icon: "🧑‍🤝‍🧑",
      title: "Recruiting Companions, AI Stances & Companion Inventories",
      keywords: "companion recruit upkeep stance balanced aggressive defensive support private gold inventory level up",
      summary: "Hiring up to 3 allies, managing combat AI stances, and viewing their private gold & packs.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Building Your Party:</strong> Recruit up to <strong>3 Companions</strong> in the Rusty Flagon Tavern. Each companion has a distinct class build, levels up alongside you, pays for their own upgrades using their <strong>own Gold pouch</strong> (never draining your vault!), and carries a private Backpack you can inspect anytime.</li>
          <li><strong>Combat AI Stances:</strong> Open a companion's sheet (Hold or Right-Click their portrait) to set their stance:
            <strong>⚖️ Balanced</strong>, <strong>⚔️ Aggressive</strong>, <strong>🛡️ Defensive</strong>, or <strong>💚 Support</strong>.</li>
          <li><strong>Quest Upkeep:</strong> Returning from quests settles companion contract upkeep cleanly with your party treasury.</li>
        </ul>
      `
    },
    {
      id: "party_need_greed",
      tab: "party",
      group: "Loot & Death Rules",
      icon: "🎲",
      title: "Party Gold Split & Need-Before-Greed Loot Rolls",
      keywords: "loot roll need greed gold split consumables materials vault auto store",
      summary: "How gold, consumables, materials, and equipment are distributed across your party.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Gold Splits Down the Middle:</strong> Earned quest and combat gold is divided evenly between you and your living companions!</li>
          <li><strong>Equipment Rolls (Need &gt; Greed):</strong> Whenever weapons, armor, shields, cloaks, or jewelry drop, the party rolls automatically! Anyone for whom the item is a genuine upgrade rolls <strong>🙏 Need</strong>; everyone else rolls <strong>💰 Greed</strong>. Need always beats Greed!</li>
          <li><strong>Consumables &amp; Materials:</strong> Potions and crafting reagents are awarded randomly across the party. When visiting the <strong>🏦 Shared Vault</strong> in town, companions automatically deposit their gathered crafting materials into your unlocked Party Vault tabs!</li>
        </ul>
      `
    },
    {
      id: "party_death_hardcore",
      tab: "party",
      group: "Loot & Death Rules",
      icon: "💀",
      title: "Companion Death, Temple Resurrection & Hardcore Permadeath",
      keywords: "death downed temple resurrect cost level hardcore permadeath",
      summary: "Recovering fallen allies at the Temple of the Dawn vs. irreversible Hardcore losses.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Standard Mode Death:</strong> If a Companion falls in battle, they stay downed until you visit the <strong>Temple of the Dawn</strong> in Oakhaven and pay a resurrection fee scaled to their level. If your Hero falls, you resurrect at the Temple (losing carried gear/coin/backpack items, while your <strong>Shared Vault</strong> stays safe!).</li>
          <li><strong>💀 Hardcore Mode (Permadeath):</strong> If you toggle Hardcore Mode ON during Character Creation, death is final—fallen Companions are gone forever and cannot be resurrected, and if your Hero falls, their chronicle ends permanently (though your Shared Account Vault remains!).</li>
        </ul>
      `
    },

    // ==================== TAB: GEAR & SAVES ====================
    {
      id: "gear_slots",
      tab: "gear",
      group: "Equipment & Storage",
      icon: "⚔️",
      title: "Equipment Slots, Rarities & Shared Party Pouch",
      keywords: "weapon armor offhand ring amulet cloak boots rarity common uncommon rare epic relic backpack pouch",
      summary: "Managing 5 equipped slots, 12-slot Backpack, Shared Party Pouch, and Backpack Full recovery.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>5 Gear Slots:</strong> Equip a <em>Weapon</em>, <em>Armor</em>, <em>Off-Hand (Shield/Tome)</em>, <em>Ring/Amulet</em>, and <em>Cloak/Boots</em>. Higher rarities (Uncommon, Rare, Epic) grant passive bonuses plus active Relic Abilities!</li>
          <li><strong>12-Slot Backpack &amp; Shared Pouch:</strong> Stack duplicate consumables/materials cleanly. Use the Shared Party Pouch so companions can auto-pull healing potions or gear upgrades mid-journey.</li>
          <li><strong>Backpack Full Prompt:</strong> Finding treasure with a full pack opens an instant Make-Room window so you never accidentally discard loot without choosing first!</li>
        </ul>
      `
    },
    {
      id: "gear_saves_audio",
      tab: "gear",
      group: "Difficulty, Saves & Audio",
      icon: "💾",
      title: "Difficulty Modes, 5 Save Slots, Cloud Save & Audio Mixer",
      keywords: "difficulty story adventurer veteran standard tactician nightmare game plus heroic souls save slot cloud google json import export audio music ambience voice narrator",
      summary: "Choose a campaign, begin Game Plus and back up your heroes.",
      html: `
        <ul class="space-y-1.5 text-xs text-stone-300 list-disc list-inside">
          <li><strong>Adventure (Story)</strong> scales with you to level 99. Standard and Hardcore cap at level 20. Difficulty locks at creation.</li>
          <li><strong>Game Plus</strong> is optional in the menu at Standard level 20. Keep your stats, gear, party, skills and quest history. Restart at level 1 on Tactician against a level 21 world. The next run begins on Nightmare at world level 41. Further runs stay on Nightmare as the world keeps leveling.</li>
          <li><strong>Hardcore</strong> ends in retirement or permadeath. At level 20, Fast, Standard, Epic and Legendary runs grant 1, 2, 4 and 8 shared Heroic Souls respectively. Mixed speeds count the XP actually earned. Every hero gets an independent build.</li>
          <li><strong>5 Save Slots &amp; Cloud Sync:</strong> Keep up to 5 separate Heroes, sync automatically with Google Cloud Save, or use <strong>📋 Export / Import</strong> JSON to back up saves across browsers.</li>
          <li><strong>Audio &amp; Voice Studio:</strong> Inside <strong>☰ Menu</strong>, adjust Master Volume, toggle Background Music or Biome/Building Ambient Soundscapes, and enable Auto-Voice for Lewis's pre-recorded MP3 quest narration.</li>
        </ul>
      `
    }
  ];

  let hooks = {};
  let activeTab = "index";
  let searchQuery = "";
  let pendingHighlightId = null;

  function renderGridButtonSync() {
    const btn = document.getElementById("btn-toggle-grid");
    if (!btn) return;
    const isOn = !!(hooks.getGridOn && hooks.getGridOn());
    btn.textContent = isOn ? "Grid: On" : "Grid: Off";
    btn.onclick = () => {
      if (hooks.onToggleGrid) {
        const next = hooks.onToggleGrid();
        btn.textContent = next ? "Grid: On" : "Grid: Off";
      }
    };
  }

  function renderIndexTab() {
    const groups = [];
    const byGroup = new Map();
    SECTIONS.forEach((sec) => {
      if (!byGroup.has(sec.group)) {
        const list = [];
        byGroup.set(sec.group, list);
        groups.push({ name: sec.group, items: list });
      }
      byGroup.get(sec.group).push(sec);
    });

    const tabLabelMap = Object.fromEntries(TABS.map(t => [t.id, `${t.icon} ${t.label}`]));

    return `
      <div class="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/45 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-display text-sm font-bold text-amber-200 uppercase tracking-wider">⚡ Quick Controls At A Glance</h3>
          <span class="text-[10px] text-amber-300/80 font-semibold">Desktop + Mobile Touch</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 text-[11px] text-stone-200">
          <div class="px-2.5 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800"><strong>Walk / Interact:</strong> WASD / Arrows / Click or Tap</div>
          <div class="px-2.5 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800"><strong>Party Orders:</strong> Explore / Move / To Me buttons (or Double-Tap / <kbd class="px-1 rounded bg-stone-800 border border-stone-600">R</kbd>)</div>
          <div class="px-2.5 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800"><strong>Target Frame:</strong> Tap any unit to inspect Top-Center</div>
          <div class="px-2.5 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800"><strong>Inspect Ability:</strong> Right-Click or Long-Press button</div>
          <div class="px-2.5 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800"><strong>Companion Sheet:</strong> Hold or Right-Click portrait</div>
          <div class="px-2.5 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800"><strong>Cancel / Exit:</strong> <kbd class="px-1 rounded bg-stone-800 border border-stone-600">Esc</kbd> or Right-Click</div>
        </div>
      </div>

      <div class="space-y-3">
        ${groups.map(g => `
          <div class="p-3 rounded-xl bg-stone-950/85 border border-stone-800 space-y-2">
            <div class="font-display text-xs uppercase tracking-widest text-amber-400 font-bold border-b border-stone-800 pb-1">
              ${g.name}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              ${g.items.map(sec => `
                <button type="button" data-manual-jump="${sec.id}"
                  class="text-left p-2 rounded-lg bg-stone-900/85 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/60 transition flex items-start gap-2.5">
                  <span class="text-base leading-none mt-0.5 shrink-0">${sec.icon}</span>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-semibold text-xs text-amber-200 truncate">${sec.title}</span>
                      <span class="text-[9px] px-1.5 py-0.5 rounded bg-stone-950 border border-stone-700 text-stone-400 shrink-0">${tabLabelMap[sec.tab] || sec.tab}</span>
                    </div>
                    <p class="text-[11px] text-stone-400 leading-snug mt-0.5">${sec.summary}</p>
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderSearchResults(q) {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = SECTIONS.filter((sec) => {
      const hay = `${sec.title} ${sec.summary} ${sec.group} ${sec.keywords} ${sec.html}`.toLowerCase();
      return terms.every(t => hay.includes(t));
    });
    const tabLabelMap = Object.fromEntries(TABS.map(t => [t.id, `${t.icon} ${t.label}`]));

    if (!matches.length) {
      return `
        <div class="p-6 rounded-xl bg-stone-950/90 border border-stone-800 text-center space-y-1.5">
          <div class="text-2xl">🔍</div>
          <div class="font-display text-sm font-bold text-amber-200">No Manual Entries Found for "${q}"</div>
          <p class="text-xs text-stone-400">Try keywords like <em>double tap</em>, <em>boiling oil</em>, <em>need</em>, <em>vault</em>, <em>bram</em>, <em>bastion</em>, or <em>luck</em>.</p>
        </div>
      `;
    }

    return `
      <div class="space-y-2.5">
        <div class="text-xs text-amber-300 font-semibold px-1">Showing ${matches.length} matching guide section${matches.length === 1 ? "" : "s"} (tap to jump or expand below):</div>
        ${matches.map(sec => `
          <div class="p-3.5 rounded-xl bg-stone-950/95 border border-amber-700/40 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-lg shrink-0">${sec.icon}</span>
                <h3 class="font-display text-sm font-bold text-amber-200">${sec.title}</h3>
              </div>
              <button type="button" data-manual-jump="${sec.id}" class="px-2.5 py-1 rounded-lg bg-amber-950 hover:bg-amber-900 border border-amber-500/50 text-[10px] font-bold text-amber-200 shrink-0">
                Open in ${tabLabelMap[sec.tab] || sec.tab} &rarr;
              </button>
            </div>
            ${sec.html}
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderTabSections(tabId) {
    const list = SECTIONS.filter(s => s.tab === tabId);
    return `
      <div class="space-y-3">
        ${list.map(sec => `
          <section id="manual-sec-${sec.id}" class="p-3.5 sm:p-4 rounded-xl bg-stone-950/90 border ${pendingHighlightId === sec.id ? "border-amber-400 ring-2 ring-amber-400/60" : "border-stone-800"} space-y-2 transition-all">
            <div class="flex items-center justify-between gap-2 border-b border-stone-800/90 pb-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-lg shrink-0">${sec.icon}</span>
                <h3 class="font-display text-sm sm:text-base font-bold text-amber-300 leading-tight">${sec.title}</h3>
              </div>
              <button type="button" data-manual-tab="index" class="px-2 py-0.5 rounded bg-stone-900 hover:bg-stone-800 border border-stone-700 text-[10px] text-stone-400 hover:text-amber-200 shrink-0">
                📑 Index
              </button>
            </div>
            ${sec.html}
          </section>
        `).join("")}
      </div>
    `;
  }

  function render() {
    const root = document.getElementById("help-manual-root");
    if (!root) return;

    const tabsHtml = TABS.map(t => {
      const on = !searchQuery.trim() && activeTab === t.id;
      return `<button type="button" data-manual-tab="${t.id}" class="shrink-0 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-display font-bold border transition whitespace-nowrap ${
        on
          ? "bg-amber-900/75 border-amber-400 text-amber-100 shadow"
          : "bg-stone-900/90 border-stone-700 text-stone-300 hover:border-amber-600/60 hover:text-amber-200"
      }">${t.icon} ${t.label}</button>`;
    }).join("");

    const bodyHtml = searchQuery.trim()
      ? renderSearchResults(searchQuery)
      : (activeTab === "index" ? renderIndexTab() : renderTabSections(activeTab));

    root.innerHTML = `
      <div class="shrink-0 space-y-2.5 pb-3 border-b border-amber-700/30">
        <div class="relative">
          <input id="manual-search-input" type="search" value="${searchQuery.replace(/"/g, "&quot;")}"
            placeholder="Search manual index (e.g. double tap, bastion, boiling oil, need, vault, bram, cover)..."
            class="w-full pl-9 pr-8 py-2 rounded-xl bg-stone-950 border border-amber-700/45 text-xs sm:text-sm text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400" />
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-amber-400/80 pointer-events-none">🔍</span>
          ${searchQuery ? `<button id="manual-search-clear" type="button" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-amber-200">✕</button>` : ""}
        </div>
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">${tabsHtml}</div>
      </div>
      <div id="manual-scroll-body" class="flex-1 min-h-0 overflow-y-auto overscroll-contain pt-3 pr-1 space-y-3">
        ${bodyHtml}
      </div>
    `;

    root.querySelectorAll("[data-manual-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.manualTab));
    });
    root.querySelectorAll("[data-manual-jump]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToSection(btn.dataset.manualJump));
    });

    const input = root.querySelector("#manual-search-input");
    if (input) {
      input.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        searchQuery = e.target.value;
        render();
        const fresh = document.getElementById("manual-search-input");
        if (fresh) {
          fresh.focus();
          try { fresh.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }
    const clearBtn = root.querySelector("#manual-search-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchQuery = "";
        render();
      });
    }

    renderGridButtonSync();

    if (pendingHighlightId) {
      const targetEl = document.getElementById(`manual-sec-${pendingHighlightId}`);
      if (targetEl && typeof targetEl.scrollIntoView === "function") {
        setTimeout(() => targetEl.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
      }
      pendingHighlightId = null;
    }
  }

  function switchTab(tabId) {
    if (!TABS.some(t => t.id === tabId)) tabId = "index";
    activeTab = tabId;
    searchQuery = "";
    pendingHighlightId = null;
    render();
    const scroller = document.getElementById("manual-scroll-body");
    if (scroller) scroller.scrollTop = 0;
  }

  function jumpToSection(sectionId) {
    const sec = SECTIONS.find(s => s.id === sectionId);
    if (!sec) return;
    activeTab = sec.tab;
    searchQuery = "";
    pendingHighlightId = sec.id;
    render();
  }

  function open(tabOrSectionId = "index") {
    const modal = document.getElementById("modal-help");
    if (!modal) return;
    if (SECTIONS.some(s => s.id === tabOrSectionId)) {
      jumpToSection(tabOrSectionId);
    } else {
      activeTab = TABS.some(t => t.id === tabOrSectionId) ? tabOrSectionId : "index";
      searchQuery = "";
      pendingHighlightId = null;
      render();
    }
    modal.classList.remove("hidden");
  }

  function init(cfg = {}) {
    hooks = cfg || {};
    render();
  }

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.Manual = {
    TABS,
    SECTIONS,
    init,
    open,
    switchTab,
    jumpToSection
  };
})(window);
