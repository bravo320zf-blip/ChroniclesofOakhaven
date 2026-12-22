/* ============================================================
   CHRONICLES OF OAKHAVEN — QUEST ENTRANCE ARRIVAL BANTER
   Generates unique 2–8 line overhead chat-bubble conversations
   between the Hero and present living companions whenever they
   discover the Quest Entrance Battlemap for a journal quest.
   ============================================================ */
(() => {
  "use strict";
  window.OAKHAVEN = window.OAKHAVEN || {};

  // 8-beat bespoke arrival conversations keyed by questId.
  // Beat slots align with full-party rhythm:
  //   0: Hero arrival & identification of the site
  //   1: Companion 1 immediate reaction / clue check
  //   2: Companion 2 objective / next-step observation
  //   3: Hero tactical reminder / quest stakes
  //   4: Companion 3 danger / environmental warning
  //   5: Companion 4 encouragement / readiness check
  //   6: Companion 5 final lookout note
  //   7: Hero rally to enter & complete the quest
  const HANDCRAFTED = {
    thornwood: [
      "Look at those writhing briars—this is Thornwood Edge from Marta's warning.",
      "Blue spores trail right toward the old druid barrow hills ahead.",
      "We need to navigate the living thorn mazes and put the Stag-Wraith down.",
      "Stay sharp—the corrupted druids twisted these woods into a snare.",
      "Silver mist clings to every oak... stay within arm's reach inside.",
      "Blades oiled and fire ready. Thorns burn if they press us.",
      "Something antlers-tall is watching through that arch.",
      "Let's step up to the portal and end Thornwood's curse."
    ],
    bandit_citadel: [
      "Black pennants on limestone—that's the Ravencrest Bandit Citadel ahead.",
      "Looks like Black Banner lookouts left the eastern ditch lightly watched.",
      "First priority: sabotage their armory and free Oakhaven's caravan drivers.",
      "Then we cut straight through to Warlord Vane himself.",
      "Keep low near the gatehouse; crossbowmen patrol the parapet above.",
      "Say the word and I'll rush the first barricade with you.",
      "Good stone cover inside the yard if bolts start flying.",
      "Up to the gate, everyone—we take back what they stole."
    ],
    sseth_temple: [
      "Jade steps and twin carved cobras—we found the Sunken Temple of Sseth.",
      "Marsh mist reeks of old incense and stagnant temple water inside.",
      "We have to brave the flooded chambers and break the serpent cult's hold.",
      "Watch for Bronze-scaled guards—this wasn't abandoned recently.",
      "Poison wards are likely etched near the sacrificial alcoves.",
      "Antitoxin vials are at the ready if fangs find us.",
      "Every shadow down those stairs smells like cold scales.",
      "Approach the bronze doors carefully—let's end Sseth's rites."
    ],
    gloomfen: [
      "Pale green lanterns over black peat... this is Gloomfen Witch-Bog.",
      "Those spirit-lanterns mark Morwenna's territory along the sunken boardwalk.",
      "We still have a peat-cutter to rescue before facing Swamp Hag Morwenna.",
      "If we shatter her spirit-lanterns first, her bog magic should weaken.",
      "Watch your footing—miss a plank and the mire pulls you waist-deep.",
      "Keep wards up against hexes; hags never fight fair on home turf.",
      "Bullfrogs just went quiet... she knows visitors are on the boards.",
      "Stick together on the planks and claim her Witchwood Staff."
    ],
    saltfang: [
      "Rope-ways down the sea cliff—that's the Smuggler's Cove of Saltfang.",
      "Tide's low enough to reach the cavern beach if we watch the slick stone.",
      "We're here to clear out the Saltfang raiders and seize their contraband hoard.",
      "Stay alert for lookouts perched along the upper cliff ledges.",
      "Surf's loud enough to mask footsteps—works for us as well as them.",
      "Grapples and footing checked. Ready for slippery stone.",
      "Lantern glare inside the grotto—there's definitely a crew down there.",
      "Down the cove path together—let's shut Saltfang down."
    ],
    brasshaven: [
      "Hear those heavy pistons? We reached Brasshaven's Gear-Gate.",
      "Pip Cogsworth left chalk arrows along the threshold pointing toward the core.",
      "We need to rescue Pip's trapped apprentice, disarm the valves, and stop the foundry.",
      "Rogue automatons inside won't listen to reason—strike hard and fast.",
      "Superheated steam pipes hiss behind every grated walkway.",
      "Hammers and arcane arcs ready—brass plates crack under focus fire.",
      "Look at the ozone venting—whatever runs this clockwork is redlining.",
      "Step to the Gear-Gate—we're shutting down the Arch-Construct."
    ],
    bk_b2_dib_1: [
      "Splintered cider casks and wagon ruts... this is Dib Halfling-Chewer's 'fortress'!",
      "He actually fortified an overturned merchant wagon into a wooden keep.",
      "We need to breach Dib's trap-line, recover the cargo, and grab his blueprints.",
      "Don't laugh yet—goblin inventors pack foul surprises behind planks.",
      "Tripwires gleam near those cider barrels along the road.",
      "Leave the shieldwall in front—we'll splinter that wagon gate.",
      "I smell pitch and goblin blackpowder wafting from the loopholes.",
      "Up to the gate! Time to humble Dib the 'Impregnable'."
    ],
    bk_pt_01_marblehead: [
      "Sixty feet of weathered stone on white cliffs—Old Marblehead Lighthouse.",
      "Something broke the lower shutter from the inside—scratch marks on the sill.",
      "We have to clear the sea caves beneath it and uncover the smugglers' secret.",
      "Watch the wet flagstones—one slip puts you over the cliff.",
      "Could be undead smugglers or sea-creatures nesting in the cellar.",
      "Torches dry and blades loose. Let's sweep it floor by floor.",
      "Hear that boom? Waves hollow right under the foundation.",
      "Step up to the lighthouse door—let's reclaim Marblehead Point."
    ],
    bk_b11_sc_1_ruins: [
      "Crimson sandstone high on the ridge—Redtower's Scarlet Citadel.",
      "Holzanger family sigils still hang battered above the smashed gatehouse.",
      "We're searching for a hiding herbalist and stopping the Gaoler and his ogre Scar.",
      "Remember the townfolk's warning: Holzanger's crypts hide worse than bones.",
      "Fresh blood tracks lead down the cellar steps beneath the keep.",
      "Keep formation tight—an ogre hits twice as hard in a narrow crypt.",
      "Cold drafts roll up from below like an unsealed grave.",
      "To the Citadel gate—we clear the ruins above and the crypts below."
    ],
    bk_b13_night_messengers: [
      "First Fork of the Sable Forest... this is the Night Messengers' trailhead.",
      "That deputy badge weighs heavy here—two roads vanish into shadow.",
      "We have to survive the Sable Forest forks past Doomsand and reach Corremel.",
      "Every courier story warns: never trust a shortcut that answers back.",
      "Doomsand pockets look like firm moss until they swallow your boots.",
      "Compass checked and pace steady. No one drifts off the road.",
      "Owl-calls ahead sound almost... rehearsed.",
      "Forward to the fork—a Night Messenger always finishes the run."
    ],
    bk_b16_derende_1: [
      "Pale violet lanterns swaying high in the boughs—the Fingers of Derende.",
      "That eerie star-chanting must come from Family Starless in those treetop huts.",
      "We need to climb into the sinister fey's Roost and stop whatever they're summoning.",
      "Keep your wits about you—Shadow Fey play cruel games with names and oaths.",
      "Rope bridges up there look thin enough to snap under armor.",
      "Bows nocked—nothing surprises us from above.",
      "Dusk deepens fast under this canopy; stay inside the lantern glow.",
      "Into the Fingers of Derende—let's silence that chanting."
    ],
    bk_pt_02_midnight_tree: [
      "A hollow colossus blocking the Margreve ridge—the Midnight Tree.",
      "Night-sap weeps black down the roots, humming when we step close.",
      "We need to descend beneath its roots and break whatever corrupted the grove.",
      "Old Margreve tales say the Midnight Tree remembers every trespass.",
      "Expect fey guardians and root-snares twisting right out of the loam.",
      "Wards up and steel ready before we cross the threshold.",
      "Even the birds won't roost on those upper limbs.",
      "Step to the hollow trunk—let's see what sleeps inside."
    ],
    ul_skullcap_forest: [
      "Blue-lit spore clouds under the trees... this is Skullcap Forest.",
      "Deathcap myconids tend this grove—watch which caps you breathe near.",
      "We have to tell toxic skullcaps apart, trace the telepathic betrayal, and survive.",
      "Remember: myconid distress spores carry thoughts straight into your head.",
      "Cloth masks up if glowing dust drifts off those giant gills.",
      "Fire dries fungus quickly, though some caps pop if scorched.",
      "Faint pulsing light ahead signals a myconid patrol.",
      "Into the glowing canopy—keep your minds guarded."
    ],
    bk_b16_marg_griffon_heist: [
      "Mossy flagstones and a drenched black cat... this is the Still Tower.",
      "She warned us smugglers stole a griffon hatchling and locked it inside.",
      "We need to outwit the Still Tower's keepers and bring that hatchling back alive.",
      "Careful with wild blows—panicked magic could hurt the little griffon.",
      "Rain makes these stone stairs slick enough to send someone tumbling.",
      "Non-lethal takedowns if needed, steel if they pull blades.",
      "Listen—faint screeching from the upper timber loft!",
      "Up to the tower arch—let's rescue that griffon chick."
    ],
    bk_b24_river_king_1: [
      "Lanterns over Riverbend's millpond—the Vergrace overlaps mortal soil here.",
      "Water at the sluice-wheel is swirling counter-clockwise against the current.",
      "We need to parley—or clash—with the River King's court before Riverbend floods.",
      "Mind the ancient etiquette if fey nobles appear beside the water.",
      "Reeds along the bank are thick enough to hide bog-stalkers.",
      "Dry powder and sturdy boots—fighting knee-deep in mud gets messy.",
      "Hear the drowned bell chiming beneath the pond?",
      "Step up to the millpond threshold—Riverbend is counting on us."
    ],
    bk_b21_mushroom_queen: [
      "Crimson and obsidian fungus taller than towers—the Fungal Citadel Gate.",
      "Those handleless striped doors pulse where a living nodule hides in the jamb.",
      "We're breaking in to free the elf-shaped thralls and shatter the Enoki Scepter.",
      "Don't underestimate the Mushroom Queen—spores turn allies into puppets.",
      "Watch the spongy floor outside; tendrils twitch if struck.",
      "Cleansing salves ready in case those thralls still breath poison.",
      "A sweet, dizzying scent pours straight from the seam.",
      "To the striped gate—time to shatter the Enoki Scepter."
    ],
    bk_b25_cathedral_black_goat: [
      "Blighted oaks circling a soot-stained altar—Cathedral of the Black Goat.",
      "Cultists painted dark sigils across every root leading inside.",
      "We must disrupt their tainted tribute and cut down the Black Goat's priests.",
      "This isn't ordinary brigandry—foul blessings strengthen them near the altar.",
      "Stall their chanting before they finish whatever sacrifice awaits inside.",
      "Holy steel and bright flame—purge the shrine clean.",
      "Ground feels warm and wrong underfoot... like a heartbeat.",
      "Approach the dark altar—we end this blasphemy tonight."
    ],
    bk_b12_dusk_queen: [
      "Shadows bend away from the moon here—Forest of Shifting Shadows.",
      "This leads straight toward the Sun King's broken prison and the Dusk Queen's realm.",
      "We need to brave the shifting shades and seal the breach before dusk spills out.",
      "Stay within torchlight—straying off-path warps distance itself here.",
      "Even our own shadows look slightly out of step with our boots.",
      "Arcane light ready if darkness swallows our lanterns.",
      "Cold whisper from the arch... something royal and bitter awaits.",
      "Into the shifting boughs—don't let the dusk divide us."
    ],
    bk_b16_derende_3: [
      "A living heart-glade pulsing emerald—this is the Heart of Derende.",
      "Every root in the forest converges right beneath that ancient arch.",
      "Everything we learned from Derende culminates here—we settle the final curse.",
      "Expect the forest's fiercest fey defenders guarding the inner sanctum.",
      "Magic hums thick enough to taste copper on the tongue.",
      "Healing reserves full and formation tight. Final push, friends.",
      "One steady pulse shakes the moss with each breath.",
      "Let's step into the Heart of Derende and finish this!"
    ],
    bk_b18_tob3_lost_forge: [
      "Coal-smoke rising from basalt chimneys cold for forty winters—the Lost Forge.",
      "See the dragon-scorched stone above that mechanical gate? Something relit it.",
      "We have to breach the dormant forge-halls and claim what burns within.",
      "Ancient dwarven traps near an anvil vault are built to last centuries.",
      "Heat shimmer warps the air right off the iron tracks.",
      "Hammers and shields locked—nobody steps ahead alone.",
      "Metal-on-metal clanging echoes faintly from deep inside.",
      "Up to the Dragon-Scarred Gate—let's wake the Lost Forge."
    ],
    ul_dwarven_redoubt: [
      "Rune-carved stone beside the Cavern of Bones—the Last Dwarven Redoubt.",
      "Watch your ankles—a colored tripwire spans the outer entry arch.",
      "We need to clear the overrun redoubt and recover whatever dwarven relics remain.",
      "Those old workbenches to the west might hide tools or spare bolts.",
      "Crushing-stone traps were standard dwarven hospitality against invaders.",
      "Pointman watches the floor; casters watch the flanks.",
      "Bone piles rattle faintly in the draft—definitely not empty.",
      "Disarm as we go and push through the Redoubt."
    ],
    bk_bol_04_clockwork_tower: [
      "Sixty feet of timber with hands frozen on the wrong hour—the Clockwork Tower.",
      "That Clockworkers' Guild warning nailed to the door wasn't written calmly.",
      "We need to climb the tower works and stop whatever went haywire inside.",
      "Blue arcane sparks keep flickering behind the upper clockface.",
      "Spinning gears inside will crush careless fingers—watch the catwalks.",
      "Ranged tools ready for flying constructs in the belfry.",
      "Can you hear that irregular ticking? Something inside is winding up.",
      "Step to the Clock Tower Base—time to fix the hour."
    ],
    bk_b25_rustspike: [
      "Walls sheathed in rusted iron and fallen foes' blades—Rustspike Tor.",
      "This is the Lord of Ruin's fortress overlooking the blasted passes.",
      "No subtle errand here: breach the barbican and bring down Rustspike's master.",
      "Expect jagged traps and iron-clad defenders on every landing.",
      "Even the scree underfoot is littered with shattered spearheads.",
      "Armor checked, shields high—we carve straight through the portcullis.",
      "Warhorns just sounded from the upper battlement.",
      "To Rustspike's gate! Let's shatter the Lord of Ruin."
    ],
    bk_b18_tob3_deep_king: [
      "Bioluminescent motes drifting over an abyssal cleft—the Deep King's Domain.",
      "Down there lies the underworld court we traced across half the Ironreach.",
      "We must descend into the grotto depths and confront the Deep King's grip.",
      "Keep lights hooded until needed—glows in the dark carry far.",
      "Drop-offs plunge straight into cold black water down both sides.",
      "Every elixir and ward prepped. It won't get deeper than this.",
      "Faint stone-song vibrates up through the granite steps.",
      "Forward to the threshold—time to face the Deep King."
    ],
    ashen_keep: [
      "Black ash swirling off the scorched ridge—that's the Ashen Keep ahead.",
      "Crimson banners hang limp in the heat above the outer barbican.",
      "We need to breach the Red Baron's gatehouse and end his scorched-earth reign.",
      "Watch for cinder traps and crossbows along those blackened parapets.",
      "My cloak already smells of sulfur... keep fire wards handy inside.",
      "Shields up and water skins topped off. Ready to break that keep.",
      "Something iron-shod just moved behind the upper embrasures.",
      "Up the cinder causeway—let's bring the Red Baron down."
    ],
    frostpeak: [
      "Blue ice gleams like shattered glass—this is Frostpeak's glacier mouth.",
      "Freezing gusts roar right out of the cavern like a sleeping giant.",
      "We need to brave the slick ice-chambers and reclaim the cavern from its brood.",
      "Take footing carefully; one reckless lunge will send you sliding.",
      "Rime-frost is already creeping across our buckles and bowstrings.",
      "Torches and fire flasks ready to crack whatever lurks beneath.",
      "Ancient dragon-scratches score the glacier arch above us.",
      "Stay tight and mind the ice—into Frostpeak!"
    ],
    malakor: [
      "Cracked flagstones sunk into warm volcanic ash—Malakor's outer crypts.",
      "Old seals on that stairway were broken from the inside, not out.",
      "We descend into the sunken vault and put Malakor's restless dead to sleep.",
      "Expect undead ambushers waiting inside every shadowed alcove.",
      "The air tastes like cold copper and grave-dust beneath this arch.",
      "Blessed oil and silver edges ready. Let's lay them to rest.",
      "A faint lantern-flicker just blinked far down the stairwell.",
      "Step gently onto the sunken stair—time to clear Malakor's vault."
    ],
    crimson_spire: [
      "Red crystal spires humming in the wind—Vaelen's Crimson Spire stands ahead.",
      "Ley-sparks jump between the obsidian pylons flanking the base.",
      "We climb the crimson tower, break its arcane wards, and confront Vaelen.",
      "Stay clear of pulsing runes—arcane surges won't spare the careless.",
      "My teeth actually buzz standing this close to the doorway.",
      "Mana reserves topped and counter-wards primed. Let's climb.",
      "That crimson beacon at the summit just pulsed brighter.",
      "Straight to the threshold—time to silence Vaelen's spire."
    ],
    amber_sanctuary: [
      "Golden glass spires rising through freezing grit—the Amber Sanctuary of Solis.",
      "Hard to believe anything glows this warm out near the frostline.",
      "We need to uncover what corrupted Solis's sanctuary and restore the amber seal.",
      "Watch for guardians lurking behind those translucent amber pillars.",
      "Sun-dust clings to every stair, flickering faintly like trapped fire.",
      "Blades drawn and eyes peeled—let's protect this place.",
      "Chimes just rang inside the inner dome without a breeze.",
      "Forward onto the sun-dunes—let's enter the Amber Sanctuary."
    ],
    karak_zul: [
      "Broken dwarven reliefs over a slag-choked shaft—the depths of Karak-Zul.",
      "Ore-carts still sit loaded on the rusted rails inside the drift.",
      "We push down into the ironforge halls and drive out whatever took the mine.",
      "Mind the mine-shafts and furnace vents; dark steel waits in those tunnels.",
      "Heat rolls straight up from the lower forge-pits even here.",
      "Hammers and shields locked. Ready to reclaim dwarven stone.",
      "A distant clank echoed deep past the timber braces.",
      "Down the upper shafts together—let's take back Karak-Zul!"
    ],
    whispering_mines: [
      "Pale salt-crystals line the tunnel mouth—the Whispering Salt-Mines.",
      "Hear that faint echoing murmur drifting out of the brine-dark?",
      "We need to trace the whispers down the crystal galleries and end the threat.",
      "Keep lights bright; salt-crystal reflects tricks on the eye.",
      "The walls feel damp and sharp enough to slice leather.",
      "Ropes and potions double-checked. Ready to delve deep.",
      "Fresh bootprints disappear right into the gleaming crystal drift.",
      "Steady steps down the salt-shaft—let's find what's whispering."
    ],
    wyrm_ridge: [
      "Charred rock and bleached bones litter the switchback—Wyrm Ridge.",
      "Look at those black scorch marks fanning straight down the cliff face.",
      "We climb to the scorched nest and put an end to the wyrm's terror.",
      "Spread out on approach—fire breath punishes clustered lines.",
      "Thermal gusts carry the smell of old embers and iron.",
      "Fire wards and cold flasks at the ready for the climb.",
      "Loose shale just slid down from the upper nest ledge.",
      "Keep to stone cover—up to Wyrm Ridge!"
    ],
    ul_breaching_worm: [
      "Tunnel-ribs wide as a cathedral arch—the Breaching Worm Citadel.",
      "Vibrations through the basalt mean something colossal still moves below.",
      "We breach the Gullet Gatehouse and break the citadel's hold on the deep roads.",
      "Don't linger in open choke-points; collapsing rock won't give warning.",
      "Warm oily soot drips straight down from the carved maw above.",
      "Steel sharp and nerves steady. Ready for a monster fight.",
      "Distant grinding stones echo straight up through our soles.",
      "Through the Gullet Gatehouse—let's crack this citadel!"
    ],
    nf_1_secrets_ice: [
      "Pale moonlight over cracked watch-stones—the Northern Lookout.",
      "The garrison banners are frozen stiff, yet no sentinel hails us.",
      "We need to investigate what vanished here and uncover the secret in the ice.",
      "Stay sharp after dusk—Nightfell things hate open flame.",
      "Frostbite stings right through wool, and the ridge feels watched.",
      "Torches and radiant charms ready if cold shadows close in.",
      "Something dark slid quietly behind the ruined parapet.",
      "Up to the lookout arch—let's uncover what froze here."
    ],
    bk_b15_worm_king: [
      "Towering shattered gates over the Flint Hills—the City of Wonders.",
      "Every road across Mystic Reach led us to the Worm King's threshold.",
      "This is the pinnacle: breach the ancient capital and end the Worm King's reign.",
      "Hold nothing back—legends rarely leave room for second chances.",
      "The very air hums with centuries of warped royal sorcery.",
      "Every potion, spell, and oath is prepared. With you to the end.",
      "Pale crown-light flickers high behind the monumental gate.",
      "Step forward as one—let's claim the City of the Worm King!"
    ],
    bk_b25_dread_colossus: [
      "Even the ground trembles beneath that silhouette—Nygethuaac, the Dread Colossus.",
      "Its shadow swallows half the causeway before we even cross the gate.",
      "We bring the titan down before it marches loose across Mystic Reach.",
      "Watch for wide shockwaves—use pillars and distance to stay standing.",
      "Dust rains from every cracked stone with each slow heartbeat.",
      "Armor strapped tight. Let's topple a giant today.",
      "Runes flicker bright along the colossus's outer plating.",
      "Together on the causeway—time to fell Nygethuaac!"
    ],
    bk_b6_frozen_castle: [
      "Shattered cloud-stone jutting straight from Miklos Glacier—Skyreach Castle.",
      "Rival cult tracks cross right into the dragon's icy courtyard.",
      "We climb into the crashed keep and face Glazhael before Tiamat's hoard moves.",
      "Expect bitter frost breath—keep fire ready and don't bunch up.",
      "Wind shrieks across the tilted marble ramps like falling glass.",
      "Cold-weather gear strapped and fire flasks primed.",
      "A low white-scaled roar just rolled down from the upper keep.",
      "Across the glacier ramp—time to storm the Frozen Castle!"
    ],
    bk_b6_eldritch_5_indigo_star: [
      "Violet glass flowers glittering under a cold twilight—Bemmea Glass Gardens.",
      "The Indigo Star's leystone bends light across every pane around us.",
      "We need to reach the leystone core before the void dragon claims it.",
      "Watch for arcane zealots and warped beasts haunting the beds.",
      "Star-dust hangs motionless between the cracked glass arches.",
      "Wards attuned and blades steady for void magic.",
      "Indigo sparks just leaped from the central plinth.",
      "Into the glass gardens—let's secure the Indigo Star!"
    ],
    bk_b19_seal_rhydaas: [
      "Twin basalt fangs over a lake of ember—the Dragon's Maw.",
      "Ancient sealing runes flare weak and frayed along the lava lip.",
      "We descend to renew—or shatter—the Seal of Rhydaas at the heart of the maw.",
      "Every step down gets hotter; check fire wards and keep tight spacing.",
      "Waves of sulfur heat shimmer right across the archway.",
      "Our finest steel and strongest wards are ready for this.",
      "Something immense shifted behind the red fog below.",
      "Into the Dragon's Maw—let's finish the Seal of Rhydaas!"
    ]
  };

  const ROLE_OPENERS = {
    vanguard: [
      "Shield wall first—these stones have ambush written all over them.",
      "Steel up—I'll take point if anything charges out of that portal.",
      "Good choke point right ahead if we hold the threshold cleanly."
    ],
    scout: [
      "Fresh tracks cross right up to the threshold—we're not alone here.",
      "Wind shifts out of that entrance... watch the corners before rushing in.",
      "Spotted trip-marks and scrape lines—let me sweep ten paces ahead."
    ],
    arcane: [
      "Ley-threads pull tight around this archway—expect arcane trouble inside.",
      "Feel that prickle in the air? Something inside is channeling power.",
      "Keep wards crisp—old thresholds like this rarely stay unguarded."
    ],
    healer: [
      "Check bandages and spirits now before we cross the threshold.",
      "Stay inside my aura once battle starts—I'll keep everyone standing.",
      "Light lingers even on dark thresholds. Nobody falls alone today."
    ]
  };

  const THEME_WARNINGS = {
    cavern: [
      "Low ceilings and blind bends ahead—watch for ambushers in the dark.",
      "Echoes carry down every tunnel; keep spacing tight around corners."
    ],
    forest: [
      "Twisted roots and thick canopy hide eyes above as well as beside us.",
      "The undergrowth goes quiet near the arch—classic sign of nearby predators."
    ],
    fey: [
      "Fey glamour bends sight around here—don't wander off alone.",
      "Stay wary of tricks, riddles, and shifting paths past the threshold."
    ],
    coast: [
      "Salt-slick stone and rising tide can trap clumsy boots—watch the edges.",
      "Crash of the surf hides footsteps; stay alert for flanking silhouettes."
    ],
    swamp: [
      "Sinking mire flanks the path—keep to solid planks and stone.",
      "Bitter marsh fumes cling low; keep antitoxins within reach."
    ],
    crypt: [
      "Cold grave-draft pours straight from the doors—expect restless dead.",
      "Sacred ash on the lintel means someone tried to seal something inside."
    ],
    dungeon: [
      "Iron-barred corridors favor defenders—sweep doorways before stepping through.",
      "Old stone fortresses always hide pressure plates near the main threshold."
    ],
    volcano: [
      "Heat vents and sparks sting the air—watch for ember hazards inside.",
      "Ash crunches underfoot and metal stays hot; guard your footing."
    ],
    desert: [
      "Drifting sand hides buried masonry and sudden drop-offs inside.",
      "Dry heat saps stamina fast—pace your strikes and conserve breath."
    ],
    tower: [
      "Narrow stairways limit maneuvering—don't get pinned on a landing.",
      "Watch the rafters overhead; high ground belongs to whoever controls the stairs."
    ],
    arctic: [
      "Rime-ice coats the stone steps—one careless lunge could spill you.",
      "Freezing drafts cut straight through cloaks once we step inside."
    ],
    ruins: [
      "Loose rubble makes footing uneven, though pillars give good cover.",
      "Whoever fortified these ruins expected callers—stay ready for steel."
    ]
  };

  function hashStr(s) {
    let h = 2166136261 >>> 0;
    const str = String(s || "");
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function trimSentence(str, maxLen = 84) {
    const clean = String(str || "").replace(/\s+/g, " ").trim();
    if (!clean) return "";
    if (clean.length <= maxLen) return clean;
    const cut = clean.slice(0, maxLen - 1);
    const sp = cut.lastIndexOf(" ");
    const base = (sp > 28 ? cut.slice(0, sp) : cut).replace(/[,;:\-–—]+$/, "").trim();
    return base + "…";
  }

  function cleanDiscoverySource(raw) {
    return String(raw || "")
      .replace(/\s*\([^)]*\)\s*/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cleanSubtitle(raw) {
    return String(raw || "")
      .replace(/^Part\s+\d+\s+of\s+\d+\s*[•·:\-–—]\s*/i, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function firstSentence(text) {
    const raw = Array.isArray(text) ? text.join(" ") : String(text || "");
    const flat = raw.replace(/\s+/g, " ").trim();
    if (!flat) return "";
    const parts = flat.split(/(?<=[.!?])\s+/);
    return parts[0] || flat;
  }

  function extractClauses(summary) {
    const flat = String(summary || "").replace(/\s+/g, " ").trim();
    if (!flat) return [];
    return flat
      .split(/(?:\s*[;—–]\s*|,\s+(?:and|or|then|while|before|to)\s+|,\s+|\s+and\s+(?=[a-z]{3,}))/i)
      .map(s => s.replace(/^[•\-\s]+|[.!?]+$/g, "").trim())
      .filter(s => s.length >= 14);
  }

  function formatObjectiveLine(clause, fallbackTitle) {
    if (!clause) return trimSentence(`We need to push inside and see "${fallbackTitle}" through.`);
    const lower = clause.charAt(0).toLowerCase() + clause.slice(1);
    if (/^(we|our|you|find|track|stop|break|free|rescue|clear|brave|explore|venture|infiltrate|confront|defeat|reclaim|uncover|navigate|survive|investigate|breach|slay|seize|claim|recover|seal|escort|solve|enter|climb|descend)\b/i.test(clause)) {
      return trimSentence(`Next step: ${lower}.`);
    }
    return trimSentence(`Our goal inside: ${lower}.`);
  }

  function getCompPrimaryRole(comp) {
    const roles = window.OAKHAVEN?.Party?.getActorRoles?.(comp);
    if (roles && roles.size) {
      for (const r of ["vanguard", "scout", "arcane", "healer"]) {
        if (roles.has(r)) return r;
      }
    }
    const cls = String(comp?.className || comp?.classId || "").toLowerCase();
    if (/rogue|ranger|scout|monk|bard/.test(cls)) return "scout";
    if (/cleric|paladin|druid|priest|healer/.test(cls)) return "healer";
    if (/wizard|sorcerer|warlock|mage|alkemancer|theurge|arcane/.test(cls)) return "arcane";
    return "vanguard";
  }

  function pickIndicesForCount(nComp) {
    if (nComp <= 0) return [0, 7];
    if (nComp === 1) return [0, 1, 7];
    if (nComp === 2) return [0, 1, 2, 7];
    if (nComp === 3) return [0, 1, 2, 3, 4, 5];
    if (nComp === 4) return [0, 1, 2, 3, 4, 5, 7];
    return [0, 1, 2, 3, 4, 5, 6, 7];
  }

  function getSpeakerSlots(heroName, livingComps) {
    const n = livingComps.length;
    const h = { speakerId: "hero", speakerName: heroName || "Hero" };
    const mk = (c) => ({ speakerId: c.id, speakerName: String(c.name || "Ally").split(" ")[0], comp: c });
    if (n <= 0) return [h, h];
    if (n === 1) return [h, mk(livingComps[0]), h];
    if (n === 2) return [h, mk(livingComps[0]), mk(livingComps[1]), h];
    if (n === 3) return [h, mk(livingComps[0]), mk(livingComps[1]), h, mk(livingComps[2]), mk(livingComps[0])];
    if (n === 4) return [h, mk(livingComps[0]), mk(livingComps[1]), h, mk(livingComps[2]), mk(livingComps[3]), h];
    return [h, mk(livingComps[0]), mk(livingComps[1]), h, mk(livingComps[2]), mk(livingComps[3]), mk(livingComps[4]), h];
  }

  function buildSynthesizedBeats(questId, adv, ent, livingComps) {
    const h = hashStr(questId);
    const title = adv?.title || ent?.title || "this lead";
    const landmark = ent?.landmarkName || adv?.pages?.[1]?.title || title;
    const sub = cleanSubtitle(adv?.subtitle);
    const src = cleanDiscoverySource(adv?.discoverySource);
    const p1 = adv?.pages?.[1] || adv?.pages?.["1"] || (adv?.pages ? Object.values(adv.pages)[0] : null);
    const p1Title = p1?.title || "";
    const p1Sent = firstSentence(p1?.text);
    const clauses = extractClauses(adv?.summary);
    const fx = String(ent?.fxTheme || "ruins").toLowerCase();
    const warnPool = THEME_WARNINGS[fx] || THEME_WARNINGS.ruins;

    const openers = [
      `${landmark}—we found the threshold for "${title}"!`,
      `That's ${landmark} ahead. "${title}" starts right beyond this point.`,
      `We made it to ${landmark}—this has to be the entrance for "${title}".`
    ];
    const b0 = trimSentence(openers[h % openers.length]);

    const b1 = p1Sent
      ? trimSentence(p1Sent)
      : (src
        ? trimSentence(`Matches every detail ${src} gave us about ${landmark}.`)
        : trimSentence(`Marks on the approach point straight toward ${p1Title || landmark}.`));

    const b2 = clauses.length
      ? formatObjectiveLine(clauses[0], title)
      : trimSentence(`Once inside, we deal with ${sub || title} and finish the job.`);

    const b3 = clauses.length > 1
      ? trimSentence(`And don't forget—${clauses[1].charAt(0).toLowerCase() + clauses[1].slice(1)}.`)
      : (src
        ? trimSentence(`Remember what ${src} warned us—expect trouble the moment we enter.`)
        : trimSentence(`Stay sharp inside "${title}"—nobody underestimates a threshold.`));

    const r2 = livingComps[2] ? getCompPrimaryRole(livingComps[2]) : "scout";
    const warnLine = warnPool[(h >> 3) % warnPool.length];
    const b4 = trimSentence(p1Title && (h % 2 === 1)
      ? `${p1Title} won't welcome visitors. ${warnLine}`
      : warnLine);

    const r3 = livingComps[3] ? getCompPrimaryRole(livingComps[3]) : r2;
    const rolePool3 = ROLE_OPENERS[r3] || ROLE_OPENERS.vanguard;
    const b5 = trimSentence(clauses.length > 2
      ? `${clauses[2].charAt(0).toUpperCase() + clauses[2].slice(1)}—we're ready.`
      : rolePool3[(h >> 5) % rolePool3.length]);

    const r4 = livingComps[4] ? getCompPrimaryRole(livingComps[4]) : "healer";
    const rolePool4 = ROLE_OPENERS[r4] || ROLE_OPENERS.healer;
    const b6 = trimSentence(sub
      ? `${sub}... this should be one to remember. ${rolePool4[(h >> 7) % rolePool4.length]}`
      : rolePool4[(h >> 7) % rolePool4.length]);

    const closers = [
      `Approach the portal, everyone—let's see "${title}" done.`,
      `Weapons ready and watch your footing. Into ${landmark}!`,
      `This is the place. Step up to the entrance when you're ready.`
    ];
    const b7 = trimSentence(closers[(h >> 9) % closers.length]);

    return [b0, b1, b2, b3, b4, b5, b6, b7];
  }

  function buildConversation(questId, adv, ent, heroState, party) {
    const livingComps = (Array.isArray(party) ? party : []).filter(
      (c) => c && !c.downed && !c.townRun && (c.hp || 0) > 0
    ).slice(0, 5);
    const heroName = String(heroState?.name || "Hero").split(" ")[0];
    const slots = getSpeakerSlots(heroName, livingComps);
    const indices = pickIndicesForCount(livingComps.length);

    const beats = HANDCRAFTED[questId]
      ? HANDCRAFTED[questId]
      : buildSynthesizedBeats(questId, adv, ent, livingComps);

    return slots.map((slot, i) => ({
      speakerId: slot.speakerId,
      speakerName: slot.speakerName,
      text: trimSentence(beats[indices[i]] || beats[0], 92)
    }));
  }

  window.OAKHAVEN.QuestEntranceBanter = {
    HANDCRAFTED,
    buildConversation
  };
})();
