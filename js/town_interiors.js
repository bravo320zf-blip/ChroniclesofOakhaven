/* ============================================================
   CHRONICLES OF OAKHAVEN — WALKABLE TOWN INTERIOR MAPS & LIVING NPCs
   Walkable 18x12 top-down interior maps for all 8 Oakhaven locations
   with painted hero-portrait NPC tokens, patrolling shopkeepers,
   behind-the-counter Innkeeper & Vault Steward, randomized Inn
   table seating with rotating unique visitors, and wandering townsfolk.
   ============================================================ */
(function (global) {
  "use strict";

  const COLS = 18;
  const ROWS = 12;

  // Image cache for interior backgrounds & NPC portrait tokens
  const imgCache = {};
  function getImg(src, fallbackSrc) {
    if (!src) return null;
    const key = `${src}|${fallbackSrc || ""}`;
    if (!imgCache[key]) {
      const im = new Image();
      im._ready = false;
      im.onload = () => { im._ready = true; };
      im.onerror = () => {
        if (fallbackSrc && im.src.indexOf(fallbackSrc) === -1) {
          im.src = fallbackSrc;
        } else im._failed=true;
      };
      im.src = src + (src.includes("interiors/rooms/") ? "?overhead=2" : /interiors\/(settlements\/poi_|streets\/)/.test(src) ? "?living=8" : "");
      imgCache[key] = im;
    }
    return imgCache[key];
  }

  // Sample the actual painted map (including horizontal flips/crops) once.
  // This is a conservative visual suitability hint, not a new movement mask.
  const sceneTerrainCache = new Map();
  function sceneTerrain(def) {
    const im=getImg(def.customBgImg||def.bgImg,def.bgImg);
    if(!im?._ready)return null;
    const key=[im.src,!!def.frame?.flipX,JSON.stringify(def.bgCrop||null)].join("|");
    if(sceneTerrainCache.has(key))return sceneTerrainCache.get(key);
    let score=()=>0;
    try {
      const canvas=document.createElement("canvas");canvas.width=COLS*8;canvas.height=ROWS*8;
      const cx=canvas.getContext("2d",{willReadFrequently:true}),w=canvas.width,h=canvas.height;
      if(def.frame&&def.customBgImg&&im.src.includes(def.customBgImg))global.OAKHAVEN.NortariaLayouts.draw(cx,im,def.frame,w,h);
      else if(def.bgCrop){const c=def.bgCrop;cx.drawImage(im,im.naturalWidth*c.sx,im.naturalHeight*c.sy,im.naturalWidth*c.sw,im.naturalHeight*c.sh,0,0,w,h);}
      else cx.drawImage(im,0,0,w,h);
      const pixels=cx.getImageData(0,0,w,h).data, values=[];
      for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
        let wet=0,dark=0,edges=0;
        for(let dy=0;dy<8;dy++)for(let dx=0;dx<8;dx++){
          const i=((y*8+dy)*w+x*8+dx)*4,r=pixels[i],g=pixels[i+1],b=pixels[i+2],lum=.299*r+.587*g+.114*b;
          if((b>r+20&&g>r+8&&lum<165)||(g>r+14&&b>r+10&&lum<100))wet++;
          if(lum<45)dark++;
          if(dx&&Math.abs(lum-(.299*pixels[i-4]+.587*pixels[i-3]+.114*pixels[i-2]))>45)edges++;
        }
        values.push(wet>=52||dark>=56?8:(wet/64)*3+(dark/64)*3+(edges/64)*1.5);
      }
      score=(x,y)=>values[y*COLS+x]??8;
    }catch(_){/* Canvas unavailable or cross-origin art: use grid/road geometry. */}
    if(sceneTerrainCache.size>=64)sceneTerrainCache.delete(sceneTerrainCache.keys().next().value);
    sceneTerrainCache.set(key,score);return score;
  }

  // 14 distinct rotating Inn Visitors (Innkeeper Bram, Minstrel Lyra, and Tavern Server stay consistent!)
  const INN_VISITOR_POOL = [
    {
      id: "vis_doran", name: "Caravan Master Doran", role: "Merchant Captain", gender: "male", icon: "🧭", color: "#b45309", accent: "#fde68a",
      barks: ["Roads north are thick with fog!", "Good wagons are hard to find.", "Oakhaven's ale beats the capital's!"],
      greeting: "Pull up a bench if your boots aren't dripping too much bog-water. My axles barely survived the haul past Miller's Crossing, and the northern tolls are climbing faster than the river.",
      options: [
        { label: "Ask about trade routes in Nortaria.", reply: "Crown Reach grain still pays the bills, but Greyhaven's harbor tariffs have every captain grumbling. If you're heading toward Ironvein, pack spare iron shoes for your pack-beasts." },
        { label: "Ask what cargo sells best.", reply: "Salt-cured rations, dry wool from Highland Moors, and anything forged with real dwarven temper. Folks on the frontier pay silver for gear that doesn't snap in the rain." }
      ]
    },
    {
      id: "vis_sela", name: "Herbalist Sela", role: "Thornwood Forager", gender: "female", icon: "🌿", color: "#15803d", accent: "#86efac",
      barks: ["Moon-petals bloomed by the brook.", "Watch out for thorn-wolves!", "Care for a sprig of mint?"],
      greeting: "Careful where you set your elbow—I've got fresh moon-petal bundles drying beside my mug. The Thornwood roots are stirring early this season, and not all of them grow cleanly.",
      options: [
        { label: "Ask about Thornwood's herbs.", reply: "Glowcap spores still cluster beneath the mossy stones near Bramblewood, but the deeper thickets smell sour when the blight winds blow. Keep comfrey and antidotes close." },
        { label: "Ask about the Verdant Circle.", reply: "Orris Reed's druids in Sylvanor listen to the canopy long before the cities catch wind of trouble. When a marsh or forest sickens, they send word here first." }
      ]
    },
    {
      id: "vis_vane", name: "One-Eyed Corsair Vane", role: "Saltfang Sailor", gender: "male", icon: "⚓", color: "#0369a1", accent: "#7dd3fc",
      barks: ["Tide's bringing strange driftwood.", "Never trust a calm reef at dusk.", "Pour another rum, Bram!"],
      greeting: "Aye, keep your coin-purse buttoned and your ears open, land-walker. The tide off Greyhaven dragged in splintered hull-planks stamped with seals no living shipwright admits to carving.",
      options: [
        { label: "Ask about Pirate Bay and Saltfang.", reply: "Eastward past the Elderwood cliffs, Pirate Bay plays honest harbor by daylight and hides smuggling skiffs after midnight. As for Saltfang Cove—dead captains don't share their anchorage kindly." },
        { label: "Ask about sea-beasts on the coast.", reply: "Armored reef-stalkers snap anchor chains clean in half when the fog settles low over Loch Caledon. Bring shock or fire if you're wading into tide-caves." }
      ]
    },
    {
      id: "vis_tovin", name: "Runescribe Tovin", role: "Wandering Scholar", gender: "male", icon: "📜", color: "#4f46e5", accent: "#c7d2fe",
      barks: ["Old ley-lines hum beneath these hills.", "Found a fragment of an ancient cipher!", "Fascinating stonework in this town."],
      greeting: "Excuse the ink on my cuffs—I've been copying threshold glyphs from three different ruins between here and Aetheris. Even Oakhaven's old well-stones carry faint geometric markings beneath the moss.",
      options: [
        { label: "Ask about Aetheris and the Collegium.", reply: "Iven Nine and the Arcane Collegium keep the star-towers aligned above Mystic Reach, yet lately even their brass astrolabes twitch whenever someone unseals a buried spire." },
        { label: "Ask about deciphering dungeon wards.", reply: "Never pry a rune-plate with bare iron! Trace the outermost ring first—most ancient builders left a warning verse for anyone patient enough to read before kicking the door." }
      ]
    },
    {
      id: "vis_brynn", name: "Tracker Brynn", role: "Borderland Scout", gender: "female", icon: "🏹", color: "#166534", accent: "#bbf7d0",
      barks: ["Fresh tracks past the old abbey.", "Keep your bowstring dry out there.", "Spotted lantern-lights in the pines."],
      greeting: "Don't let the warm hearth fool you—five miles beyond Briarwatch, the pine ridges belong to wolves and worse. I hung my quiver by the chimney just long enough to thaw my bowstring.",
      options: [
        { label: "Ask what you spotted on patrol.", reply: "Goblin scouts have been stripping copper nails off the old abbey watchposts, and someone's been marking hollow trees with charcoal moons toward Duskwood." },
        { label: "Ask for trailcraft advice.", reply: "Walk the high ridge when fog fills the ditches, and never camp directly beside a crossroads sign. Highwaymen read cold ashes better than scholars read books." }
      ]
    },
    {
      id: "vis_aldric", name: "Ser Aldric the Gray", role: "Retired Knight", gender: "male", icon: "🛡️", color: "#475569", accent: "#e2e8f0",
      barks: ["My knees ache when trouble's near.", "Honor first, gold second, young hero.", "Back in my day we fought dragons uphill!"],
      greeting: "Stand straight when you address an old shield-arm! These knees have marched from Crown Reach to Frostfall Citadel and back again—and they still ache whenever dark steel wakes in the hills.",
      options: [
        { label: "Ask about the King's Wardens.", reply: "Marshal Elian Voss holds the road charters together with grit and ink. Folks complain about gate inspections, yet without the Wardens, every bridge would belong to bandits." },
        { label: "Ask for combat wisdom.", reply: "Keep your footing, guard your flanks, and never chase a retreating brigand past a blind corner. Half the graves at St. Jude belong to heroes who forgot to look left." }
      ]
    },
    {
      id: "vis_pipwick", name: "Tinkerer Pipwick", role: "Clockwork Peddler", gender: "male", icon: "⚙️", color: "#0f766e", accent: "#99f6e4",
      barks: ["Need a brass spring oiled?", "My pocket-compass keeps spinning east!", "Careful—that gear's wound tight!"],
      greeting: "Mind the mainspring on that bench! I've got three pocket-compasses in my satchel and every last needle is pointing somewhere different between Brasshaven and Ironhammer Citadel.",
      options: [
        { label: "Ask about Brasshaven's clockwork.", reply: "Fine brass gears, delicate escapements, and terrible tempers when a foundry golem decides it doesn't care for maintenance schedules. Keep lightning charms handy around rogue brass." },
        { label: "Ask what gizmos you carry.", reply: "Door-wedges, oiled lock-picks, spring-loaded lanterns, and a kettle that whistles in three keys! A tidy pack saves more lives than bragging does." }
      ]
    },
    {
      id: "vis_mara", name: "Fisherwoman Mara", role: "Coastline Angler", gender: "female", icon: "🐟", color: "#0284c7", accent: "#bae6fd",
      barks: ["Something big snapped my nets today!", "Saltfang crabs are getting bolder.", "Best hearthfire on the coast!"],
      greeting: "Smell that brine? Came straight up from the Riverwood delta with half a creel of silver perch and a net torn wide open by something with far too many claws.",
      options: [
        { label: "Ask about the coastal settlements.", reply: "Loch Caledon's fishers haul clean trout in calm weather, while Northport's icebreakers bring in cod fat enough to oil winter boots. Just stay clear of sunken reefs at low tide." },
        { label: "Ask about river travel.", reply: "When spring rains swell the fords at Miller's Crossing and Stonebridge, watch the pilings before crossing—swift water hides snags sharper than spears." }
      ]
    },
    {
      id: "vis_hal", name: "Moor-Keeper Hal", role: "Lantern Tender", gender: "male", icon: "🕯️", color: "#6b21a8", accent: "#e9d5ff",
      barks: ["Keep the cairn-lamps lit after sundown.", "The old barrows were restless last night.", "A warm mug chases the moor-chill."],
      greeting: "Keep a spare wick in your coat if you're bound for the Highland Moors. Out near Brahrwatch and the Standing Stones of Elen, the mist swallows a candle flame in ten paces.",
      options: [
        { label: "Ask about the moorland cairns.", reply: "Shepherds stack three flat stones at every safe sheep-fold. If you find a cairn knocked sideways with ash scattered beside it, turn your collar up and draw steel." },
        { label: "Ask about Blackwater and Bogsend.", reply: "Down in Shadowfen, folks build on cypress stilts and hang green glass lanterns to mark solid boards. Follow the amber lamps—never the pale green ones." }
      ]
    },
    {
      id: "vis_tor", name: "Highland Mercenary Tor", role: "Sellsword", gender: "male", icon: "🪓", color: "#991b1b", accent: "#fca5a5",
      barks: ["Looking for work that pays in gold!", "Never turn your back on a goblin.", "Cheers to surviving another week!"],
      greeting: "Ha! Look at the nicks on your scabbard—you've actually swung that steel instead of wearing it for tavern ornament. Sit down and tell me the Free Blades still pay on time.",
      options: [
        { label: "Ask about the Free Blades.", reply: "Hedd Flint runs a tight muster out of Ironhammer Citadel. No pretty speeches, no fancy cloaks—just honest hazard pay, sharp axes, and a fair share for the scouts." },
        { label: "Ask about Frostbound Marches.", reply: "Up in Frostfall and Icewind Vale, the wind cuts straight through cheap mail. Bring fire-charms, thick fur, and dry boots if you're hunting frost giants." }
      ]
    },
    {
      id: "vis_cedric", name: "Friar Cedric", role: "Traveling Pilgrim", gender: "male", icon: "☀️", color: "#ca8a04", accent: "#fef08a",
      barks: ["Dawn's grace upon your travels.", "The Temple's bells sounded sweet tonight.", "Share bread with strangers, friend."],
      greeting: "Dawn's quiet grace upon your road, traveler. I've walked the pilgrimage stones from Emberton to Oakhaven's Temple, and every village hearth feels warmer when folks look after one another.",
      options: [
        { label: "Ask about the Temple of the Dawn.", reply: "High Cleric Aurelia and High Priestess Selene keep the altar tapers burning day and night. Even seasoned sellswords step in for a blessing before crossing the border." },
        { label: "Ask about the Ashen Covenant.", reply: "Mother Cinder's order in Blackwater tends the forgotten graves with quiet dignity. They say a sealed tomb deserves the same peace as a warm home." }
      ]
    },
    {
      id: "vis_krag", name: "Prospector Krag", role: "Deep-Delver", gender: "male", icon: "⛏️", color: "#9a3412", accent: "#fed7aa",
      barks: ["Struck a vein of iron ore yesterday!", "Dwarven steel never lets you down.", "One more tankard of stout!"],
      greeting: "Bah, my beard's still full of granite dust from the Ironreach switchbacks! Nothing beats Bram's stout after hauling ore crates past Highpass Keep in a sleet-storm.",
      options: [
        { label: "Ask about Ironhammer and Ironvein.", reply: "Ironvein digs the raw seam out of the mountain ribs, and Ironhammer Citadel's magma-forges turn it into armor that laughs at wyrm-claws. Bring iron ore to Haldor whenever you find it." },
        { label: "Ask about the Whispering Salt-Mines.", reply: "If you ever hear rock walls humming a tune like a glass harp, plug your ears and keep your wits about you. Stone shouldn't sing back at a pickaxe." }
      ]
    },
    {
      id: "vis_vespera", name: "Fortune-Teller Vespera", role: "Fey-Touched Mystic", gender: "female", icon: "🔮", color: "#7e22ce", accent: "#f0abfc",
      barks: ["Your stars shine bright tonight...", "I see hidden doors in the Outskirts.", "Beware silver smiles in dark halls."],
      greeting: "Ah... step into the candlelight, traveler. The brass pendulum in my sleeve swayed before you even pushed the tavern door open. You carry the dust of many crossroads.",
      options: [
        { label: "Ask what you see in the cards.", reply: "A locked vault, a lantern swinging over dark water, and a choice between quick gold and long gratitude. Keep your Spirit steady when strangers offer easy bargains." },
        { label: "Ask about Eldergrove and Mystic Reach.", reply: "The fey bridges at Eldergrove remember every oath spoken upon them, and Starfall's cliff towers still catch echoes from falling stars." }
      ]
    },
    {
      id: "vis_nibs", name: "Courier Nibs", role: "Guild Runner", gender: "male", icon: "✉️", color: "#047857", accent: "#a7f3d0",
      barks: ["Just ran twelve miles from the border!", "Fresh bounties went up on the Square!", "My paws are killing me!"],
      greeting: "Whew! Twelve miles from Stonebridge before supper and my boots are smoking! Got three wax-sealed dispatches for the Guildhall and a pouch of spice-biscuits for myself.",
      options: [
        { label: "Ask what news you carried.", reply: "Briarwatch wants extra torches for the palisade, Riverwood's mill-wheel is turning double shifts, and Crown Reach clerks posted fresh patrol tallies on the Square!" },
        { label: "Ask how you outrun bandits.", reply: "Light pack, greased straps, and knowing every goat-track behind the hedgerows! Never carry loose copper that jingles when you're slipping past a toll-camp." }
      ]
    },
    {
      id: "vis_neris", name: "Sky-Surveyor Neris", role: "Aetheris Astrolabe-Mender", gender: "female", icon: "🔭", color: "#0891b2", accent: "#a5f3fc",
      barks: ["Wait till you see Starfall's sky-bridges!", "My brass sextant hums near runes.", "Ley-gusts are shifting westward."],
      greeting: "Mind the brass tripod beside my stool—the lenses came straight off Aetheris's upper terrace. Whenever an astral storm brushes Mystic Reach, half the coastal compasses spin backward.",
      options: [
        { label: "Ask about Aetheris and Starfall.", reply: "White marble towers suspended above blue-lit chasms, connected by stone arches where apprentices chalk star-tables into the flagging every dawn." },
        { label: "Ask what your sextant reads tonight.", reply: "A faint pull toward old sunken spires and buried vaults—never ignore a humming instrument when you step into unfamiliar ruins." }
      ]
    },
    {
      id: "vis_liora", name: "Bowyer Liora", role: "Sylvanor Fletch-Mistress", gender: "female", icon: "🏹", color: "#15803d", accent: "#bbf7d0",
      barks: ["Seasoned yew bends true.", "Watch the wind over the canopy.", "Moon-fletched shafts fly straightest."],
      greeting: "Test the draw-weight of a proper Sylvanor stave someday and you'll never go back to green pine! I brought three bundles of goose-fletched arrows down from the high boughs.",
      options: [
        { label: "Ask about Sylvanor's canopy ways.", reply: "Up in Sylvanor, walkways weave between giant silver-barked trunks while Moonbow Market hangs lanterns from living branches far above the forest floor." },
        { label: "Ask for archery advice.", reply: "Keep your bowstring waxed against Shadowfen mist, and loose at the crest of your breath—never rush an arrow when a wolf is lunging." }
      ]
    },
    {
      id: "vis_vessa", name: "Grave-Sister Vessa", role: "Ashen Covenant Pilgrim", gender: "female", icon: "🕯️", color: "#581c87", accent: "#e9d5ff",
      barks: ["Every lost name deserves a candle.", "Respect silent thresholds.", "Shadowfen remembers its dead."],
      greeting: "Peace to your house, traveler. Do not mistake our grey mantles for gloom—Mother Cinder teaches that tending forgotten cairns keeps dark things from stirring beneath the mud.",
      options: [
        { label: "Ask about Blackwater and Shadowfen.", reply: "Our chapels stand on cypress pilings above dark water, lit by amber oil lamps so boats can find solid planks when marsh-fog settles thick." },
        { label: "Ask about fighting the restless dead.", reply: "Speak no rash boasts inside old tombs, carry silver or radiant charms, and lay every disturbed spirit cleanly before taking its relics." }
      ]
    },
    {
      id: "vis_sasha", name: "Sled-Driver Sasha", role: "Frostfall Courier", gender: "female", icon: "❄️", color: "#0284c7", accent: "#e0f2fe",
      barks: ["Keep frostbite salve in your boot!", "Northport winds cut like knives.", "My lead hound spots blizzards early."],
      greeting: "By the hearth, my toes are finally thawing! Brought sealed dispatches from Frostfall Citadel down through Icewind Vale before a whiteout shut the mountain switchbacks.",
      options: [
        { label: "Ask about Frostfall Citadel.", reply: "Thick granite bastions carved right into the glacier wall, lit by whale-oil braziers that burn even through three-day gales." },
        { label: "Ask how travelers survive the Marches.", reply: "Layer oiled wool beneath fur, never sleep directly on bare ice without a bedroll, and pack fire-scrolls if you hunt frost-beasts." }
      ]
    },
    {
      id: "vis_ulric", name: "Brewmaster Ulric", role: "Ironhammer Cellar-Guest", gender: "male", icon: "🍺", color: "#b45309", accent: "#fde68a",
      barks: ["Roasted barley beats swamp-water!", "Wait till you taste stone-aged stout!", "Bram knows a good keg when he taps one."],
      greeting: "Ha! Innkeeper Bram and I trade hops for dwarven malt every autumn—keeps his cellar rich and my wagon full of Heartland apples for the mountain road home!",
      options: [
        { label: "Ask about Ironhammer Citadel.", reply: "Deep halls ringing with hammer-choirs, magma vents warming every stone street, and Hedd Flint's Free Blades drinking at the lower terrace." },
        { label: "Ask about dwarven hospitality.", reply: "Share a fair round and keep your word—that earns you a warm bunk and honest directions faster than flashing gold." }
      ]
    },
    {
      id: "vis_cassian", name: "Chart-Maker Cassian", role: "Pirate Bay Navigator", gender: "male", icon: "🧭", color: "#0f766e", accent: "#99f6e4",
      barks: ["Reefs shift after every winter storm.", "Two ports called Pirate Bay—know your coast!", "Watch the horizon for signal flares."],
      greeting: "Mind my ink-horn! Folks confuse Elderwood Coast's Pirate Bay with Northwater Cove up in the frost—yet one smells of pine-resin and smugglers' rum, and the other smells of ice-cod and whale oil!",
      options: [
        { label: "Ask about coastal sea routes.", reply: "Sailing south from Greyhaven takes patience and a sharp lead-line; reefs around Varad Loch chew up impatient captains before dawn." },
        { label: "Ask about treasure rumors.", reply: "Half the old sea-charts sold in taverns are tavern-napkin fakes—trust guild-stamped leads and what you uncover with your own boots." }
      ]
    }
  ];

  // 48 lore-friendly interactive townsfolk across all 8 settlement venues (3M + 3F per venue)
  const TOWNSFOLK_CONVERSATIONS = [
    // --- STREETS (street) ---
    {
      id: "tf_street_lamplighter_maren", name: "Lamplighter Maren", role: "Street Lighter", gender: "female", venue: "street", icon: "🏮",
      barks: ["Wicks trimmed for dusk.", "Keep to the lit stones!", "Lantern oil's worth its weight in winter."],
      greeting: "Evening creeps in fast under the eaves. I trim every iron lantern from the square to the south gate before dusk so nobody steps into a puddle—or an ambush.",
      options: [
        { label: "Ask about night watches in town.", reply: "Once the dusk bell tolls, the Watch patrols double along the market lane. Folks traveling late always carry a pitch torch or stay near the tavern lamps." },
        { label: "Ask where lantern oil comes from.", reply: "Riverwood barges haul tallow and pine-oil down from the north when the fords are clear. When storms hit the moors, we guard every barrel like silver." }
      ]
    },
    {
      id: "tf_street_cooper_tomas", name: "Cooper Tomas", role: "Barrel Maker", gender: "male", venue: "street", icon: "🛢️",
      barks: ["Oak staves seasoned two winters!", "Tight hoops keep ale sweet.", "Mind the rolling cask!"],
      greeting: "Mind your boots around those iron hoops! I've got twelve oak ale-casks bound for Bram's cellar and four salted herring barrels promised to a Briarwatch wagon.",
      options: [
        { label: "Ask about local timber.", reply: "Good white oak from the Emerald Heartland holds ale sweet for years. Bramblewood cutters swear by winter-felled timber—less sap, tighter grain." },
        { label: "Ask how trade's holding up.", reply: "Busy whenever the roads stay clear of brigands! Every time an adventurer clears a stretch of frontier, my mallet works twice as hard." }
      ]
    },
    {
      id: "tf_street_baker_clara", name: "Baker Clara", role: "Hearth Baker", gender: "female", venue: "street", icon: "🥖",
      barks: ["Rye loaves still warm!", "Fresh honey-buns!", "Smell that hearth-crust!"],
      greeting: "Step clear of the oven heat or you'll smell like toasted rye all week! Fresh barley loaves just came off the bricks, and the Guildhall apprentices already claimed half the tray.",
      options: [
        { label: "Ask about Miller's Crossing flour.", reply: "Their twin waterwheels grind the finest wheat in the Heartland. When the river swells, folks bake oat-cakes till the ford wagons roll again." },
        { label: "Ask who stops by earliest.", reply: "The Watchman coming off dawn patrol, usually followed by High Cleric Aurelia's acolytes fetching bread for travelers resting at the Temple." }
      ]
    },
    {
      id: "tf_street_mason_flint", name: "Stonemason Flint", role: "Road & Wall Mason", gender: "male", venue: "street", icon: "🧱",
      barks: ["Mortar sets clean in dry sun.", "Solid flagstones under your boots.", "Check the bridge pilings!"],
      greeting: "Give those cobbles a solid stamp—laid every flagstone along this lane myself! Good drainage keeps mud off the market carts even during three days of Highland rain.",
      options: [
        { label: "Ask about Nortaria's stonework.", reply: "Crown Reach favors pale dressed limestone, while Ironhammer dwarves fit basalt blocks so tight you couldn't slide a dagger-tip between the joints." },
        { label: "Ask about the ancient ruins.", reply: "Old abbeys and sunken vaults out in the wilds were built with lime-ash mortar that outlasted kingdoms. Shame half of them now shelter skeletons and ghouls." }
      ]
    },
    {
      id: "tf_street_messenger_ada", name: "Runner Ada", role: "Post Courier", gender: "female", venue: "street", icon: "✉️",
      barks: ["Post from Stonebridge!", "Out of the way, urgent letter!", "Worn through two pairs of soles!"],
      greeting: "Don't mind me catching my breath by the well! Just sprinted three leagues with sealed guild dispatches tucked inside my oilskin satchel.",
      options: [
        { label: "Ask what letters you carry.", reply: "Merchant tallies from Crown Reach, timber orders for Emberton, and a stack of family letters bound for folks settled out in Blackwater." },
        { label: "Ask about road hazards.", reply: "Foggy crossroads between towns are the trickiest—you never know whether you're about to meet a stranded peddler or a highwayman behind a fallen cart." }
      ]
    },
    {
      id: "tf_street_carter_orsen", name: "Carter Orsen", role: "Wagon Teamster", gender: "male", venue: "street", icon: "🛞",
      barks: ["Grease the axles before dawn.", "Steady, old mule.", "Long haul to Emberton!"],
      greeting: "Whoa there—mind the harness! My pack-mule's got a stubborn streak whenever he smells roasted turnips from the tavern kitchen.",
      options: [
        { label: "Ask where you're hauling next.", reply: "Emberton first with salted pork and iron nails, then north if the King's Wardens say the bridge approaches are quiet." },
        { label: "Ask how you guard your freight.", reply: "Never travel past twilight without a lantern, and always stash spare coin in Oakhaven's Vault before rolling down a strange road." }
      ]
    },

    // --- MARKETS (market) ---
    {
      id: "tf_market_spice_nell", name: "Peddler Nell", role: "Spice & Tea Seller", gender: "female", venue: "market", icon: "🫖",
      barks: ["Cloves and dried ginger!", "Sweet mint for road-tea!", "Fresh jars off the wagon!"],
      greeting: "Care for a whiff of dried pine-mint or crushed star-anise? A pinch in hot camp-water takes the chill right out of a damp bedroll.",
      options: [
        { label: "Ask where your spices travel from.", reply: "Pepper and saffron come up through Greyhaven's harbor quays, while wild mint and juniper berries are gathered right along the Thornwood eaves." },
        { label: "Ask for camp-cooking tips.", reply: "Boil river water twice in Shadowfen, toss in a sprig of sage, and never let your salt pouch get wet!" }
      ]
    },
    {
      id: "tf_market_tanner_reed", name: "Tanner Reed", role: "Hide & Leather Merchant", gender: "male", venue: "market", icon: "🥾",
      barks: ["Waxed boots for bog-roads!", "Stout hide belts!", "Tanned in oak-bark!"],
      greeting: "Don't skimp on boot-leather if you're marching past Oakhaven! Wet feet spoil a march faster than dull steel—trust a man who's oiled ten thousand soles.",
      options: [
        { label: "Ask about treating leather armor.", reply: "Rub beeswax into every shoulder seam before walking into Gloomfen or Saltfang surf. Salt-crust cracks untreated hide in a single week." },
        { label: "Ask what hides are rarest.", reply: "Tusked boar-hide from the Thornwood ridges makes fine shields, though Ironhammer smiths swear nothing beats steel over thick wool." }
      ]
    },
    {
      id: "tf_market_weaver_jori", name: "Weaver Jori", role: "Linen & Cloak Merchant", gender: "female", venue: "market", icon: "🧶",
      barks: ["Warm highland wool!", "Waterproof travel cloaks!", "Dyed with moor-heather!"],
      greeting: "Feel the weave on this heather-dyed cloak—light enough for a sprint, thick enough to turn aside drizzle on the Highland Moors.",
      options: [
        { label: "Ask about Sylvanor silks and linens.", reply: "Moonbow Market weaves silver-leaf linen that shimmers like frost under lantern-light. Expensive, yes, but light as a feather in a pack." },
        { label: "Ask about cold-weather gear.", reply: "Anyone bound for Northport or Frostfall needs layered wool beneath oiled canvas. Fancy velvet freezes stiff as pine-board up north." }
      ]
    },
    {
      id: "tf_market_chandler_alden", name: "Chandler Alden", role: "Tallow & Wax Maker", gender: "male", venue: "market", icon: "🕯️",
      barks: ["Smokeless beeswax tapers!", "Pitch torches, three copper!", "Never delve in the dark!"],
      greeting: "Never step down a dungeon stair with only one stub of candle! Beeswax burns clean in tight stone passages where cheap tallow smokes your eyes blind.",
      options: [
        { label: "Ask who buys the most candles.", reply: "Temple acolytes take fifty tapers a week, and scholars from the Guildhall burn through ink-desk candles till past midnight." },
        { label: "Ask about pitch torches.", reply: "Wrap birch-bark tight around dry pine and dip it in resin—holds a flame even in coastal wind off Saltfang Cliffs." }
      ]
    },
    {
      id: "tf_market_herbalist_may", name: "Herbalist May", role: "Wildflower & Mint Seller", gender: "female", venue: "market", icon: "🌼",
      barks: ["Fresh chamomile & yarrow!", "Sweet bundles for your pack!", "Picked at first dew!"],
      greeting: "Morning dew's barely dried on these yarrow bundles! Folks come here for Miri's strong potions, then grab chamomile from me so they can actually sleep after a battle.",
      options: [
        { label: "Ask which herbs grow near Oakhaven.", reply: "Yarrow along the sunny verges, silver-mint by the brook, and glowcap spores in shaded hollows where old oaks drop their leaves." },
        { label: "Ask about foraging safely.", reply: "Never pick purple-gilled mushrooms in dark caves unless you've studied Herbalism—some spores cloud the wits before you reach the road." }
      ]
    },
    {
      id: "tf_market_tinker_gideon", name: "Tinker Gideon", role: "Kettle & Lock Peddler", gender: "male", venue: "market", icon: "🔑",
      barks: ["Copper pots mended while you wait!", "Stout padlocks & hinges!", "Need a spare belt-buckle?"],
      greeting: "Dented helmet? Loose pack-buckle? Set it on my crate! Folks underestimate a good brass rivet until their scabbard drops off mid-sprint.",
      options: [
        { label: "Ask about the Merchants' Consortium.", reply: "Talla Brassweight keeps honest scales in every market under her charter. Try shaving a silver weight in Crown Reach and the guild takes your stall by noon." },
        { label: "Ask what adventurers buy most.", reply: "Sturdy camp-kettles, chalk for marking dungeon turns, and spare hinges for caravan strongboxes." }
      ]
    },

    // --- TAVERNS (tavern) ---
    {
      id: "tf_tavern_barmaid_bess", name: "Barmaid Bess", role: "Tavern Server", gender: "female", venue: "tavern", icon: "🍻",
      barks: ["Hot ale coming through!", "Watch your elbows—stew's boiling!", "Fresh cider from the cellar!"],
      greeting: "Careful with that tray—it's hot mutton stew and spiced cider straight off the grate! Half the frontier's bargains get struck right at these oak tables.",
      options: [
        { label: "Ask who's been drinking here tonight.", reply: "Dwarven prospectors arguing over Ironvein seams, two quiet scouts drying their cloaks, and travelers swapping rumors about hidden ruins." },
        { label: "Ask about Innkeeper Bram.", reply: "Bram acts gruff when folks track mud across his boards, yet he's slipped half the town's orphans hot soup without asking a copper." }
      ]
    },
    {
      id: "tf_tavern_brewer_bramwell", name: "Brewer Bramwell", role: "Malt & Ale Cellarman", gender: "male", venue: "tavern", icon: "🍺",
      barks: ["Barley roasted to amber!", "Keep the cellar cool!", "Best stout west of Crown Reach!"],
      greeting: "Hops from the Heartland and spring water from the hill-well—that's the whole secret of a proper pint. Don't let any city brewer tell you otherwise.",
      options: [
        { label: "Ask about regional drinks.", reply: "Dwarves at Ironhammer brew dark mushroom-stout strong enough to strip rust, while Sylvanor elves press silver-pear wine under starlight." },
        { label: "Ask about cellar deliveries.", reply: "Had to bar the back cellar hatch twice last month when rats big as boots tried chewing through the malt sacks." }
      ]
    },
    {
      id: "tf_tavern_fiddler_cora", name: "Fiddler Cora", role: "Fireside Musician", gender: "female", venue: "tavern", icon: "🎻",
      barks: ["A lively reel before last call!", "Rosining the bow...", "Who knows the second verse?"],
      greeting: "Give me two fingers of warm cider to limber my knuckles and I'll play the Ballad of Stonebridge's Ninth Arch—or a sea-shanty if sailors are buying!",
      options: [
        { label: "Ask which songs travelers request.", reply: "Veterans ask for old marching tunes from Ashen Keep, while merchants always clap loudest for songs about safe harbors and full purses." },
        { label: "Ask about Minstrel Lyra.", reply: "Lyra knows twice as many frontier verses as I do. Whenever an adventurer returns from a big delve, she stitches their deeds into a fresh chorus by dawn." }
      ]
    },
    {
      id: "tf_tavern_drover_garrett", name: "Drover Garrett", role: "Cattle & Cart Driver", gender: "male", venue: "tavern", icon: "🐂",
      barks: ["Long walk from Briarwatch.", "Stew's worth every copper.", "Mud up to the hubs!"],
      greeting: "Boots off, mug full, fire warm—that's all a drover asks after herding oxen three days along a rutted trail.",
      options: [
        { label: "Ask about the Briarwatch pastures.", reply: "Briarwatch meadows are thick with clover this season, though watchmen keep sharp eyes on the hedgerows in case Thornwood wolves stray out." },
        { label: "Ask what you've seen on the road.", reply: "Passing peddlers with rattling lantern-carts, and once a troupe of masked travelers heading east toward Eldergrove without speaking a word." }
      ]
    },
    {
      id: "tf_tavern_widow_etta", name: "Widow Etta", role: "Hearth Regular", gender: "female", venue: "tavern", icon: "🧶",
      barks: ["Warmest corner in town.", "Mind your manners by the fire.", "Children need boots before frost."],
      greeting: "Sit beside the hearth a moment, dear. I mend wool stockings for the watchmen here because the tavern lamp saves my eyes better than tallow at home.",
      options: [
        { label: "Ask about old Oakhaven stories.", reply: "This oak-beamed hall stood long before half the frontier trails were paved. My father helped raise the palisade timbers when wolves ran right down the square." },
        { label: "Ask about the town's spirits.", reply: "Folks breathe easier when brave hands walk out the gates and come back whole. Keep your wits sharp and bring yourself back safe." }
      ]
    },
    {
      id: "tf_tavern_dice_milo", name: "Gambler Milo", role: "Off-Duty Caravan Guard", gender: "male", venue: "tavern", icon: "🎲",
      barks: ["Bone dice never lie!", "One copper a roll!", "Luck's fickle tonight."],
      greeting: "Don't look at me like a cutpurse—these bone dice are carved square by my own knife! Off-duty guards have to pass the rain somehow between caravan contracts.",
      options: [
        { label: "Ask about caravan escort work.", reply: "Shadowfen runs pay best because nobody likes wading boardwalks in the dark, though Ashlands escorts earn double hazard coin." },
        { label: "Ask about Lucky Charms.", reply: "Half the lads swear by silver coins from Starweaver's Curios; the other half trust a heavy shield and watching the treeline." }
      ]
    },

    // --- TEMPLES (temple) ---
    {
      id: "tf_temple_sister_lydia", name: "Sister Lydia", role: "Dawn Healer", gender: "female", venue: "temple", icon: "🕊️",
      barks: ["Clean linen and warm salve.", "Rest your wounds in peace.", "Dawn's mercy shines steady."],
      greeting: "Step softly near the inner font, traveler. Whether your wounds came from goblin arrows or long mountain frost, there is always clean linen and quiet care here.",
      options: [
        { label: "Ask about the Temple's healing.", reply: "High Cleric Aurelia tends the Dawn font at sunrise, while High Priestess Selene keeps vigil bells ready should a fallen soul need calling home." },
        { label: "Ask about herbs vs prayers.", reply: "Prayers mend the spirit and close deep cuts, yet we still keep Miri's fever-tonics beside every cot. Good healers never refuse honest craft." }
      ]
    },
    {
      id: "tf_temple_brother_anselm", name: "Friar Anselm", role: "Temple Scribe", gender: "male", venue: "temple", icon: "📖",
      barks: ["Copying the Dawn litanies.", "Every soul recorded cleanly.", "Silence mends weary minds."],
      greeting: "Peace to you, traveler. I keep the parchment rolls of travelers blessed at this altar—both those who set forth into Nortaria and those who return safely to give thanks.",
      options: [
        { label: "Ask about the Temple archives.", reply: "Our oldest ledgers reach back to the founding of Oakhaven's stone well. Even scholars from Aetheris occasionally write asking for burial dates." },
        { label: "Ask about St. Jude and Blackwater.", reply: "Dark rumors still cling to old catacombs in the marshes. Never enter hallowed ruins without radiant wards or blessed steel." }
      ]
    },
    {
      id: "tf_temple_acolyte_hanna", name: "Acolyte Hanna", role: "Taper Keeper", gender: "female", venue: "temple", icon: "🕯️",
      barks: ["Lighting the morning tapers.", "Gold wax for the Dawn!", "Keep hope lit in dark places."],
      greeting: "Mind the fresh beeswax along the stone rail—I light sixty-four tapers every morning before the bells ring so the sanctuary greets travelers with golden light.",
      options: [
        { label: "Ask why travelers light candles.", reply: "Some light a taper for kin sailing out of Greyhaven Port; others pray for steady hands before stepping into a deep dungeon." },
        { label: "Ask about Sylvanor's sanctuaries.", reply: "Pilgrims say the Elder Tree Sanctuary in Sylvanor hangs glass sun-catchers among living branches instead of stone vaults." }
      ]
    },
    {
      id: "tf_temple_bellman_perrin", name: "Bell-Keeper Perrin", role: "Shrine Caretaker", gender: "male", venue: "temple", icon: "🔔",
      barks: ["Check the bronze bell-rope.", "Dawn chimes at sixth hour.", "A clear ring carries miles."],
      greeting: "Hear how clean that bronze note carries across the square? A well-tuned sanctuary bell keeps fog-bound travelers pointed straight toward Oakhaven's gates.",
      options: [
        { label: "Ask about the bell's history.", reply: "Cast in Ironhammer generations ago and hauled south on six-ox sledges. Never cracked once, even through the hardest frosts." },
        { label: "Ask about eerie bells in the wilds.", reply: "If you hear a dull, flat iron bell chiming out in Shadowfen with no tower in sight—turn back or ready Turn Undead at once." }
      ]
    },
    {
      id: "tf_temple_priestess_solenne", name: "Priestess Solenne", role: "Vigil Cleric", gender: "female", venue: "temple", icon: "☀️",
      barks: ["May radiant light guard you.", "Purify your spirit before battle.", "Stand firm against shadow."],
      greeting: "Welcome beneath the sunlit arches. Many heroes think steel alone wins battles, yet an unbroken spirit turns aside curses that shatter plate armor.",
      options: [
        { label: "Ask about Dawn Blessings.", reply: "Receiving a Dawn Blessing before leaving town fortifies body and resolve alike—especially against the chill touch of undead." },
        { label: "Ask about the Ashen Covenant.", reply: "Though their black robes look austere beside ours, Mother Cinder's faithful share our hatred of grave-robbers and dark necromancers." }
      ]
    },
    {
      id: "tf_temple_warden_theron", name: "Templar Theron", role: "Sanctuary Guard", gender: "male", venue: "temple", icon: "🛡️",
      barks: ["Sanctuary doors open to the honest.", "Leave quarrels outside.", "Peace within these walls."],
      greeting: "Peace to you, friend. My mace stays belted here, yet I keep watch by the pillars so pilgrims and wounded heroes can rest without fear.",
      options: [
        { label: "Ask about defending the frontier.", reply: "Between the King's Wardens on the roads and templars tending the shrines, even small hamlets like Bogsend hold out against the dark." },
        { label: "Ask about holy weapons.", reply: "A blessed mace or sun-forged blade burns undead twice as fiercely as plain iron. Ask Haldor or Borin if you've gathered runed shards." }
      ]
    },

    // --- FORGES (forge) ---
    {
      id: "tf_forge_smith_greta", name: "Armorer Greta", role: "Mistress of Mail", gender: "female", venue: "forge", icon: "🛡️",
      barks: ["Rivet every ring twice!", "Steel beats bragging.", "Try flexing that pauldron!"],
      greeting: "Mind the quenching trough—steam's scalding hot! I'm riveting double-linked mail for a Crown Reach courier, and every ring gets tested with a cold chisel.",
      options: [
        { label: "Ask about armor craftsmanship.", reply: "Chainmail turns slashing claws clean aside, while solid plate shrugs off heavy hammers—provided you keep the leather straps oiled." },
        { label: "Ask about Master Haldor.", reply: "Haldor can coax a song out of stubborn dwarven iron faster than any smith south of Ironhammer Citadel." }
      ]
    },
    {
      id: "tf_forge_smelter_keld", name: "Smelter Keld", role: "Bellows & Ore Hand", gender: "male", venue: "forge", icon: "🔥",
      barks: ["Keep the coals glowing white!", "Crushing fresh Ironvein ore!", "Sweat buys sharp steel!"],
      greeting: "Phew! Stand back from the flue if you don't want soot in your eyebrows! We've got three crucibles of Ironvein ore melting clean down to pure bar-iron.",
      options: [
        { label: "Ask about exotic ores.", reply: "Regular iron ore keeps town steel flowing, but bring Haldor moonstone shards, frost essence, or obsidian dust and watch what sparks fly." },
        { label: "Ask about the magma-forges.", reply: "My cousin works Ironhammer's magma terraces—says they don't even burn coal up there, just tap volcanic vents beneath the mountain floor!" }
      ]
    },
    {
      id: "tf_forge_etcher_astrid", name: "Runecarver Astrid", role: "Mistress Rune-Etcher", gender: "female", venue: "forge", icon: "✨",
      barks: ["Steady chisel, glowing sigil.", "Never rush an arcane inlay!", "Silver wire binds the spell."],
      greeting: "Hush a breath while I seat this silver filament! One slip of the graver on a runed blade wastes three hours of Elara's arcane preparation.",
      options: [
        { label: "Ask how runes are bound to steel.", reply: "You cut a hairline channel along the fuller, hammer pure silver or runed shard dust inside, then quench it while chanting the binding." },
        { label: "Ask about Runesmith Elara.", reply: "Elara's arcane workbench turns raw herbs, bone dust, and monster essences into charms that save heroes when ordinary steel falls short." }
      ]
    },
    {
      id: "tf_forge_apprentice_willem", name: "Apprentice Willem", role: "Forge Striker", gender: "male", venue: "forge", icon: "🔨",
      barks: ["Hauling charcoal sacks!", "Pump the bellows steady!", "Watch the flying sparks!"],
      greeting: "Oof—mind the tongs! Master Haldor says if I keep an even hammer-rhythm all season without scorching a single billet, he'll let me temper my own dagger.",
      options: [
        { label: "Ask what recipes sell best.", reply: "Folks always need sturdy blades, healing draughts, and fire-charms—though lately veterans keep asking about moonstone and dragonscale gear." },
        { label: "Ask how you endure the heat.", reply: "Wool apron, cold well-water, and remembering that a forge is the warmest place in Oakhaven come winter!" }
      ]
    },
    {
      id: "tf_forge_tinker_tamsin", name: "Locksmith Tamsin", role: "Mistress Keymaker", gender: "female", venue: "forge", icon: "🔐",
      barks: ["Precision wards take patience.", "Filing brass tumblers!", "Not a pick can slip this bolt."],
      greeting: "Light needs to hit the brass wards just right—one crooked tooth on a vault key and Steward Gareth won't even let it near the strongroom door!",
      options: [
        { label: "Ask about Oakhaven's Vault locks.", reply: "Triple-tumbler dwarven brass with spring-loaded side-bolts. Even the Black Hand's nimblest fingers think twice before testing Gareth's doors." },
        { label: "Ask about dungeon locks.", reply: "Ancient chests corrode unevenly; a skilled Rogue with oiled picks can feel a rusty spring give before a brute snaps the keyhole." }
      ]
    },
    {
      id: "tf_forge_farrier_lorn", name: "Farrier Lorn", role: "Horseshoe & Hinge Smith", gender: "male", venue: "forge", icon: "⚒️",
      barks: ["Iron hinges for the gatehouse!", "Fresh shoes for caravan mules!", "Ring out, anvil!"],
      greeting: "Not every smith shapes dragon-slaying greatswords—somebody's got to forge wagon-tires, gate-hinges, and iron pitons so heroes actually reach the mountains!",
      options: [
        { label: "Ask about caravan repairs.", reply: "Orsen's teamsters drop off bent wheel-rims every week. Good wrought iron bends before it snaps, which saves wagons on rocky trails." },
        { label: "Ask about climbing gear.", reply: "Always pack pitons and stout rope if you're heading toward Wyrm Ridge or Highpass Keep—crag-trails don't forgive careless boots." }
      ]
    },

    // --- GUILDHALLS (guild) ---
    {
      id: "tf_guild_chronicler_elena", name: "Chronicler Elena", role: "Guild Archivist", gender: "female", venue: "guild", icon: "📚",
      barks: ["Logging expedition reports.", "Every ruin mapped, every lesson kept.", "Check the war table!"],
      greeting: "Watch where you rest your gauntlets—this ledger tracks every monster lair cleared between Thornwood and the Ashlands! History keeps future companies alive.",
      options: [
        { label: "Ask about the Guildhall archives.", reply: "Archivist Seraphina curates our combat spell-scrolls, while I keep field reports from scouts returning out of Karak-Zul and Malakor's marshes." },
        { label: "Ask what separates survivors from fools.", reply: "Preparation. Train your core attributes with Varek, sharpen field skills with Thorne, and read your Hero Journal clues before marching blind." }
      ]
    },
    {
      id: "tf_guild_veteran_vance", name: "Quartermaster Vance", role: "Guild Supply Master", gender: "male", venue: "guild", icon: "🎒",
      barks: ["Check your rations before marching!", "Dry rope and spare torches!", "Sign the muster roll!"],
      greeting: "Before you boast about slaying wyrms, check your belt: got healing draughts, spare torches, and camping supplies? Empty stomachs lose more expeditions than monsters do.",
      options: [
        { label: "Ask about Guild training.", reply: "Even seasoned captains drop by Varek's training yard after a tough level-up. One point of Agility or Spirit turns a close ambush into a clean victory." },
        { label: "Ask about companions.", reply: "A lone blade strikes hard, yet a balanced party—scout, healer, and frontline shield—survives traps no single hero can weather alone." }
      ]
    },
    {
      id: "tf_guild_scout_sabine", name: "Outrider Sabine", role: "Frontier Path-Scout", gender: "female", venue: "guild", icon: "🏹",
      barks: ["Fresh trail marks east!", "Watch the treeline.", "Keep your eyes on the brush."],
      greeting: "Just pinned new ink-marks onto the Guild map—three crossroads past Riverwood had fresh bandit boot-prints pressed right into the mud.",
      options: [
        { label: "Ask about Perception in the wilds.", reply: "Keen eyes spot concealed snares and hidden caches long before a boot steps on a trip-wire. Never march into unfamiliar trails without a sharp look-out." },
        { label: "Ask about Ranger-Captain Thorne.", reply: "Thorne can spot a wolf-track on bare granite. Take his survival and trap-craft drills seriously if you're heading toward Shadowfen." }
      ]
    },
    {
      id: "tf_guild_squire_nolan", name: "Squire Nolan", role: "Guild Initiate", gender: "male", venue: "guild", icon: "🛡️",
      barks: ["Polishing the practice shields!", "Drill starts at sunrise!", "Hoping to earn my crest!"],
      greeting: "Oof—hello! Just stacking wooden sparring-blades back against the rack before Master Varek checks the yard. Have you actually fought past the outskirts yet?",
      options: [
        { label: "Ask about training with Varek.", reply: "Master Varek makes us hold a shield wall till our shoulders burn, then drills footwork till nobody trips on loose gravel." },
        { label: "Ask what quest inspires recruits most.", reply: "Everyone talks about the day someone finally broke the Red Baron's hold on Ashen Keep. Makes even squires dream of earning a banner!" }
      ]
    },
    {
      id: "tf_guild_cartographer_iris", name: "Cartographer Iris", role: "Guild Mapmaker", gender: "female", venue: "guild", icon: "🗺️",
      barks: ["Ink drying on fresh charts!", "Measured every road league!", "Compare your map with mine!"],
      greeting: "Hold that lantern steady a second! I'm stitching together survey notes from Crown Reach, Sylvanor, and the coastal trails into one clean frontier folio.",
      options: [
        { label: "Ask about Nortaria's regions.", reply: "Eight distinct lands radiate out from Oakhaven's heartland—from misty Highland Moors and Ironreach peaks to the blazing Ashlands beyond." },
        { label: "Ask how rumors help chart quests.", reply: "When you ask around in towns and taverns, every clue narrows the search ring on your World Map till the exact landmark stands clear." }
      ]
    },
    {
      id: "tf_guild_instructor_rurik", name: "Drillmaster Rurik", role: "Sparring Instructor", gender: "male", venue: "guild", icon: "⚔️",
      barks: ["Keep your guard up!", "Step into the swing!", "Balance wins battles!"],
      greeting: "Watch your stance—weight centered, shield angled, eyes on your foe's shoulders instead of their blade tip! Half of swordplay is refusing to flinch.",
      options: [
        { label: "Ask about combat manuals.", reply: "Experienced warriors trade written techniques—Shockwave, Riposte Stance, Sunder Armor—across settlement markets when they can afford the parchment." },
        { label: "Ask about fighting larger foes.", reply: "Never trade blows toe-to-toe with an ogre or frost giant in a narrow doorway. Use ranged strikes, terrain, and flanks to wear them down." }
      ]
    },

    // --- DOCKS (docks) ---
    {
      id: "tf_docks_riggers_ingrid", name: "Dockmistress Ingrid", role: "Sailmaker & Rigger", gender: "female", venue: "docks", icon: "⛵",
      barks: ["Check those halyards!", "Tar the seams before dusk!", "Steady tide along the quay!"],
      greeting: "Step clear of that wet hemp coil! With three merchant sloops unloading before evening tide, every sailmaker on the quay has needles flying.",
      options: [
        { label: "Ask about Greyhaven and Northport shipping.", reply: "Greyhaven handles deep-water trade out to Pirate Bay, while Northport's iron-prowed hulls cut straight through pack-ice to keep Frostfall supplied." },
        { label: "Ask about harbor storms.", reply: "When purple thunderheads stack over the horizon, tie everything twice—even heavy anchor chains can drag when a gale funnels down the cliffs." }
      ]
    },
    {
      id: "tf_docks_harbormaster_kip", name: "Harbormaster Kip", role: "Wharf Tallyman", gender: "male", venue: "docks", icon: "⚓",
      barks: ["Manifests stamped and sealed!", "Keep the gangplank clear!", "Next barge docks at high water!"],
      greeting: "State your vessel or your business, friend—though if you're carrying honest coin instead of smuggled salt-kegs, you're welcome on my wharf anytime.",
      options: [
        { label: "Ask about the Black Hand on the docks.", reply: "Silk-of-Salt's runners know every blind alley behind Sailmakers Row. Keep your manifests honest and your locks stout." },
        { label: "Ask what cargo comes in.", reply: "Lumber from Riverwood, pickled herring from Loch Caledon, and crates of sea-salt bound straight for Oakhaven's apothecaries." }
      ]
    },
    {
      id: "tf_docks_angler_nora", name: "Fisherwoman Nora", role: "Harbor Net-Mender", gender: "female", venue: "docks", icon: "🐟",
      barks: ["Mending twine till sunset!", "Trout ran silver this morning!", "Mind the crab-pots!"],
      greeting: "Watch your shins on the crab-traps! I've been knotting hemp net since first light, and the gulls already stole half my breakfast herring.",
      options: [
        { label: "Ask about the Sunken Lighthouse.", reply: "Every sailor breathes easier when Dreadmoor's beacon burns clean amber instead of eerie green witchfire. No reef takes a boat on a clear beam." },
        { label: "Ask about river monsters.", reply: "Marsh-dwellers near Blackwater swear eel-things big as oars lurk beneath rotted pilings—best not dangle a boot over the edge after dark." }
      ]
    },
    {
      id: "tf_docks_ferryman_otis", name: "Ferryman Otis", role: "River Skiff Pilot", gender: "male", venue: "docks", icon: "🚣",
      barks: ["Two copper across the current!", "Mind the wet planks!", "Fog lifts by midday!"],
      greeting: "Keep your weight low if you step near the skiff! Current runs swift under the pilings today, and my oar's already bruised one careless passenger's ribs.",
      options: [
        { label: "Ask about river crossings.", reply: "Stonebridge and Riverwood span the broad channels cleanly, yet out in Shadowfen you're grateful for flat-bottomed punts and sturdy poles." },
        { label: "Ask about strange cargo.", reply: "Ferried a hooded scholar carrying humming blue crystals once—paid double in gold just so I wouldn't look inside his box." }
      ]
    },
    {
      id: "tf_docks_salvager_daria", name: "Diver Daria", role: "Salvage Seamstress", gender: "female", venue: "docks", icon: "🐚",
      barks: ["Sea-glass and brass fittings!", "Cold water builds strong lungs!", "Check the low-tide sandbar!"],
      greeting: "Just wrung out my woolen dive-coat! Low tide uncovered a splintered merchant rudder jammed between the rocks—plenty of good bronze spikes left to salvage.",
      options: [
        { label: "Ask what washes ashore.", reply: "Mostly kelp, driftwood, and broken cask staves—though every spring storm tosses up an old silver coin or sealed glass bottle from wrecked galleons." },
        { label: "Ask about coastal caves.", reply: "Never wade into a sea-cave on a rising tide! Mark your entrance height with chalk so the surf doesn't trap you behind." }
      ]
    },
    {
      id: "tf_docks_stevedore_tarin", name: "Stevedore Tarin", role: "Cargo Hauler", gender: "male", venue: "docks", icon: "📦",
      barks: ["Heave on three!", "Iron crates to the left!", "Back's aching already!"],
      greeting: "Careful—that crate's stamped with Ironhammer seals and weighs twice as much as an ox! Half our crew threw their shoulders out hauling anvil castings off the barge.",
      options: [
        { label: "Ask about harbor wages.", reply: "Hard work, honest silver, and a mug of dark ale waiting at the end of the shift. Beats dodging bandits on the lonely highland passes." },
        { label: "Ask about Skycliff Harbor.", reply: "Sailors back from Aetheris claim ships dock right beside white marble cliffs glittering with blue ley-crystals. Sounds dizzying to me!" }
      ]
    },

    // --- GATES (gates) ---
    {
      id: "tf_gates_sentinel_freya", name: "Watchwoman Freya", role: "Palisade Captain", gender: "female", venue: "gates", icon: "🛡️",
      barks: ["Eyes on the treeline!", "Lanterns lit along the wall!", "Keep the gate-lane clear!"],
      greeting: "Hail, traveler! Keep your weapon peace-bound inside the palisade, and let us know if you spotted bandits or wolf-packs gathering beyond the ditch.",
      options: [
        { label: "Ask about border security.", reply: "Between Oakhaven's militia and Briarwatch's palisade watch, honest caravans travel safe by day. Night belongs to fools or seasoned heroes." },
        { label: "Ask about signal horns.", reply: "Two short blasts mean approaching riders; one long horn calls every watchman to the timbers. Thankfully we've heard only merchant bells this week." }
      ]
    },
    {
      id: "tf_gates_sergeant_soren", name: "Watchman Soren", role: "Gate Sergeant", gender: "male", venue: "gates", icon: "⚔️",
      barks: ["State your business at the gate!", "Keep your steel sharp.", "All clear along the ditch."],
      greeting: "Good day to you! Stand easy—I know a frontier regular by the dust on their cloak. Just keeping wagons moving smoothly past the timber archway.",
      options: [
        { label: "Ask about nearby dangers.", reply: "Crag-hounds and highwaymen test the crossroads whenever fog lingers past noon. Stay alert whenever you leave paved stone behind." },
        { label: "Ask about Crown Reach's gates.", reply: "Crown Reach's South Gate inspects every axle and saddlebag—takes half an hour just to roll a turnip cart past Marshal Voss's clerks." }
      ]
    },
    {
      id: "tf_gates_clerk_helga", name: "Toll-Mistress Helga", role: "Customs & Charter Clerk", gender: "female", venue: "gates", icon: "📋",
      barks: ["Sign the gate ledger!", "Merchant charters stamped here!", "No untaxed kegs through the arch!"],
      greeting: "Ink's dry and the ledger's open! Adventurers walk toll-free under town charter, though merchants hauling bulk ore still sign the gate roll.",
      options: [
        { label: "Ask what passes through the gate.", reply: "Carts of Briarwatch rye, wool bales from Highland Moors, and travelers chasing leads from every corner of Nortaria." },
        { label: "Ask about Frostfall's Frozen Barbican.", reply: "I served two winters on the Frozen Barbican wall—had to keep my inkpot perched over a coal brazier so my quill wouldn't freeze solid!" }
      ]
    },
    {
      id: "tf_gates_outpost_halvor", name: "Gate-Warden Halvor", role: "Barbican Watchman", gender: "male", venue: "gates", icon: "🏔️",
      barks: ["Cold wind off the pass!", "Check the iron portcullis!", "Stay warm on watch!"],
      greeting: "Tighten your cloak-clasp before stepping past these timbers! Even on a clear morning, the wind whistling off the high ridges carries a bite.",
      options: [
        { label: "Ask about mountain passes.", reply: "Highpass Keep and Ironvein watch the granite switchbacks. Never march through a narrow pass without torches and a solid shield." },
        { label: "Ask about gatehouse rations.", reply: "Salted pork, hot barley broth, and thick wool gloves—keep a sentry's fingers warm and they'll spot trouble half a mile sooner." }
      ]
    },
    {
      id: "tf_gates_lantern_kora", name: "Watchwoman Kora", role: "Night-Gate Lantern Keeper", gender: "female", venue: "gates", icon: "🔦",
      barks: ["Shutters open at dusk!", "Watch the shadow-line!", "Keep your torch handy!"],
      greeting: "See that copper shutter? I angle the gate-lanterns outward along the road verge so approaching travelers never stumble off the bridge in fog.",
      options: [
        { label: "Ask about night-time travel.", reply: "Out on the trails after sundown, wolves and undead grow bolder. If night catches you far from town, pitch camp by a clear stone or keep a lantern lit." },
        { label: "Ask about signaling patrols.", reply: "Three blinks of amber glass tell returning scouts the gate's unbarred and hot soup's still waiting inside." }
      ]
    },
    {
      id: "tf_gates_scout_corvin", name: "Gate-Runner Corvin", role: "Road Toll Scout", gender: "male", venue: "gates", icon: "🥾",
      barks: ["Just checked the mile-markers!", "Bridge planks look solid!", "Clear road two leagues out!"],
      greeting: "Just jogged back from the two-mile milestone! Planks over the brook held through last night's rain, though someone nailed a fresh bounty poster to the signpost.",
      options: [
        { label: "Ask about approaching settlements.", reply: "Every border road between biomes has its own watch-stretch. You'll know you're nearing a town when the cobbles thicken and lantern-posts appear." },
        { label: "Ask about hidden trail spurs.", reply: "Sometimes an overgrown path only opens up once you've learned of a quest rumor—keep your eyes peeled for fresh boot-tracks!" }
      ]
    },

    // --- EXPANDED TOWNSFOLK ACROSS ALL 8 SETTLEMENT VENUES (2F + 2M PER VENUE) ---
    // Streets (street)
    {
      id: "tf_street_milkmaid_tess", name: "Milkmaid Tess", role: "Dairy & Cream Carrier", gender: "female", venue: "street", icon: "🥛",
      barks: ["Fresh morning cream!", "Mind the stone pails!", "Briarwatch pastures are green today!"],
      greeting: "Careful not to bump the yoke-pole—I've got two full pails of sweet cream bound for Clara's bakehouse before the noon sun warms the cobbles!",
      options: [
        { label: "Ask about morning deliveries.", reply: "I walk the lane from the meadow pastures at dawn, trading butter-crocks at the tavern before the watch changes shift." },
        { label: "Ask what you've heard along the fences.", reply: "Herdsmen spotted boar tracks near the thorn-hedges yesterday—Folks ought to keep torches handy if straying past the gate." }
      ]
    },
    {
      id: "tf_street_seamstress_lila", name: "Seamstress Lila", role: "Cloak Mender & Seamstress", gender: "female", venue: "street", icon: "🪡",
      barks: ["Cloaks patched while you wait!", "Stout thread holds through brambles!", "Need a torn hem mended?"],
      greeting: "Hold up your sleeve a moment—got a briar-snag from Thornwood, haven't you? Give me five minutes with waxed linen thread and that cloak'll turn rain again!",
      options: [
        { label: "Ask about travel fabrics.", reply: "Heavy Highland wool sheds sleet, while waxed canvas from the docks stops marsh-damp from soaking into your bedroll." },
        { label: "Ask who brings the worst tears.", reply: "Frontier scouts and Tavern patrons! Half the cloaks I mend come back smelling of chimney smoke and goblin pitch." }
      ]
    },
    {
      id: "tf_street_sweeper_brennan", name: "Chimney-Sweep Brennan", role: "Town Sweep & Hearth-Hand", gender: "male", venue: "street", icon: "🧹",
      barks: ["Clear flues burn bright!", "Jackdaws nested in the inn chimney!", "Soot's good luck on your boot!"],
      greeting: "Don't mind the charcoal smudge on my nose! Just cleared three winter's worth of pine-pitch soot out of the Guildhall flue before sparks could catch the rafters.",
      options: [
        { label: "Ask about rooftops and landmarks.", reply: "Up on the slate ridges you can see clear down the east road—spot merchant wagons a full mile before they reach the gatehouse!" },
        { label: "Ask about town gossip.", reply: "Folks talk loudest beside warm grates, and every chimney carries whispers straight up to the roof-tiles." }
      ]
    },
    {
      id: "tf_street_grinder_calder", name: "Knife-Grinder Calder", role: "Traveling Blade-Sharpener", gender: "male", venue: "street", icon: "⚙️",
      barks: ["Cleavers and hatchets honed!", "Mind the spinning whetstone!", "Sharp steel saves knuckles!"],
      greeting: "Hear that wet stone sing? Bakers bring me dull bread-knives, woodsmen bring notched hatchets, and every now and then an adventurer begs me to smooth a gouged dagger-edge.",
      options: [
        { label: "Ask about caring for field blades.", reply: "Wipe marsh-mud and blood off your steel before sheathing it, or rust will pit an expensive edge faster than stone." },
        { label: "Ask which roads you travel.", reply: "Oakhaven to Riverwood, then across Stonebridge when the weather holds. Every village needs sharp shears and dry firewood." }
      ]
    },

    // Markets (market)
    {
      id: "tf_market_florist_fiona", name: "Florist Fiona", role: "Herb & Garland Seller", gender: "female", venue: "market", icon: "🌸",
      barks: ["Sun-daisies and sweet cedar!", "Fresh garlands for the shrine!", "Keep moths from your cloak!"],
      greeting: "Care for a sprig of dried cedar or sun-daisy? Tuck one inside your pack and even after three days in a bog your spare tunic won't smell of swamp-peat!",
      options: [
        { label: "Ask about Duskwood and Sylvanor blooms.", reply: "Travelers bring silver-fern clippings down from Sylvanor—they keep their sheen for months if pressed between parchment leaves." },
        { label: "Ask who buys your wreaths.", reply: "Temple acolytes braid morning garlands for the Dawn altar, and sailors buy rosemary bundles for good luck before weighing anchor." }
      ]
    },
    {
      id: "tf_market_cheese_vera", name: "Cheesemonger Vera", role: "Aged Wheel & Curd Seller", gender: "female", venue: "market", icon: "🧀",
      barks: ["Wax-sealed wheels for the road!", "Sharp cheddar from Cragside!", "Try a sliver before you march!"],
      greeting: "Pack a wax-dipped cheese wheel in your rucksack before you leave the courtyard! Hard rations keep you moving, sure, yet real Cragside cheddar keeps a company cheerful.",
      options: [
        { label: "Ask how trail rations keep.", reply: "Beeswax rind seals out damp air for weeks—even couriers riding up to Frostfall carry two wedges beside their jerky." },
        { label: "Ask about highland herds.", reply: "Cragside goat-herds graze steep limestone ledges where wolves rarely dare climb; makes for rich milk and sharp cheese." }
      ]
    },
    {
      id: "tf_market_wheelwright_henrik", name: "Wheelwright Henrik", role: "Cart & Axle Merchant", gender: "male", venue: "market", icon: "🛞",
      barks: ["Ash-wood spokes, iron-bound!", "No wobble on my axles!", "Check your linchpins before rolling!"],
      greeting: "Give that wheel-rim a kick—seasoned ash spokes wedged in forged iron tires! Survives every pothole between Oakhaven and Crown Reach without splitting.",
      options: [
        { label: "Ask about merchant caravans.", reply: "When the Merchants' Consortium sends double convoys, I spend sunup to dusk tightening hub-bands and greasing wooden bearings." },
        { label: "Ask about rough frontier trails.", reply: "Shadowfen boardwalks rattle axles loose, while Ironreach switchbacks grind iron rims thin if a driver forgets the drag-shoe." }
      ]
    },
    {
      id: "tf_market_glass_emrys", name: "Glassblower Emrys", role: "Vial & Lantern-Glass Maker", gender: "male", venue: "market", icon: "🧪",
      barks: ["Thick potion vials, corked tight!", "Amber glass for storm-lamps!", "Careful—fresh annealed flasks!"],
      greeting: "Mind your elbows near that straw-lined crate! Those thick green-glass flasks are blown double-walled so a tumble down a dungeon stair won't spill your last healing draught.",
      options: [
        { label: "Ask who buys your glassware.", reply: "Apothecaries take most of my potion vials, while gate-keepers order thick amber panes that turn wind and sleet without cracking." },
        { label: "Ask about Aetheris star-glass.", reply: "Scholars from Aetheris occasionally trade pale blue sand-shards that glow faintly when powdered into molten glass—precious stuff!" }
      ]
    },

    // Taverns (tavern)
    {
      id: "tf_tavern_cook_rowena", name: "Hearth-Cook Rowena", role: "Tavern Stew-Mistress", gender: "female", venue: "tavern", icon: "🍲",
      barks: ["Leek and venison stew's hot!", "Don't drop ash in my broth!", "Fresh meat-pies cooling on the sill!"],
      greeting: "Pull a stool near the kettle if you're half-frozen! Simmered turnips, barley, and Briarwatch venison since sunrise—one bowl puts marrow back in tired knees.",
      options: [
        { label: "Ask what travels best from the kitchen.", reply: "Spiced oat-cakes and salted mutton pies wrapped in greased parchment—tuck two in your satchel before setting out on a long trek." },
        { label: "Ask who eats the most at the Flagon.", reply: "Dwarven prospectors down from Ironvein! Two bowls of stew, half a loaf of rye, and they still ask if there's pudding." }
      ]
    },
    {
      id: "tf_tavern_storyteller_maeve", name: "Storyteller Maeve", role: "Traveling Balladeer", gender: "female", venue: "tavern", icon: "🎶",
      barks: ["Gather round for an old moorland lay!", "Every scar hides a story!", "Buy the singer cider and hear a tale!"],
      greeting: "Ah, a traveler with road-dust on their boots! Trade me one true tale from beyond the palisade and I'll match it with three ballads from the Highland Moors.",
      options: [
        { label: "Ask about tales from Brahrwatch.", reply: "Shepherds at Brahrwatch still sing of mist-lanterns guiding lost riders home across the peat—and warn against answering voices in empty fog." },
        { label: "Ask how songs travel Nortaria.", reply: "Sailors carry tavern choruses from Greyhaven to Pirate Bay faster than royal couriers ride horse-post!" }
      ]
    },
    {
      id: "tf_tavern_tapster_tobias", name: "Cellarman Tobias", role: "Ale & Cider Tapster", gender: "male", venue: "tavern", icon: "🍺",
      barks: ["Tapping a fresh autumn cask!", "Ice-cold cellar steps!", "Mind the bung-mallet!"],
      greeting: "Just hauled a fresh oak firkin up from the deep cellar—cool as spring stone! Bram keeps the finest casks tucked behind the salt-pork shelves.",
      options: [
        { label: "Ask what's pouring tonight.", reply: "Amber Heartland ale, spiced Emberton cider, and two precious bottles of silver-pear wine saved for celebrating big victories." },
        { label: "Ask about merchant shipments.", reply: "Whenever Northport icebreakers dock early, caravan drivers haul packed snow-blocks down to keep summer cellars brisk." }
      ]
    },
    {
      id: "tf_tavern_trapper_rodrik", name: "Trapper Rodrik", role: "Thornwood Pelt-Hunter", gender: "male", venue: "tavern", icon: "🐺",
      barks: ["Dry your cloak by the bricks!", "Watch for tuskers in the brush!", "Wolf-packs run bold in fog."],
      greeting: "Keep your boots clear of my trap-satchel—springs are unlatched, mind you, just greased with bear-tallow so the rust stays off till morning.",
      options: [
        { label: "Ask about Thornwood's wildlife.", reply: "Thick-hided boars root near the southern clearings, while dire wolves prowl deeper where the Heart-Tree's shadow stretches long." },
        { label: "Ask about respecting the Verdant Circle.", reply: "Orris Reed's druids don't mind honest hunters culling sick beasts, so long as nobody sets blind snares across deer-paths." }
      ]
    },

    // Temples (temple)
    {
      id: "tf_temple_nurse_helena", name: "Healer Helena", role: "Sanctuary Midwife & Nurse", gender: "female", venue: "temple", icon: "🩹",
      barks: ["Warm broth and clean linen.", "Keep wounds wrapped dry.", "Rest till your fever breaks."],
      greeting: "Sit on the bench and let me look at that scrape—no sense marching out with marsh-grit still tucked under your gauntlet!",
      options: [
        { label: "Ask about tending travelers.", reply: "Caravan guards arrive with sprained ankles, miners cough up granite dust, and heroes limp in after dungeon skirmishes—we mend them all alike." },
        { label: "Ask about herbal poultices.", reply: "Boiled yarrow stops bleeding cleanly, while Miri's mint-salve cools burns from alchemist fire or wyrm-sparks." }
      ]
    },
    {
      id: "tf_temple_canoness_isolde", name: "Canoness Isolde", role: "Dawn Choir Mistress", gender: "female", venue: "temple", icon: "✨",
      barks: ["Sing clear at vespers.", "Dawn's peace steadies trembling hands.", "Light answers light."],
      greeting: "Welcome into the quiet vaulting, traveler. Even hardened veterans pause beneath these arches to listen when the evening Dawn chorus rises.",
      options: [
        { label: "Ask about the Dawn hymns.", reply: "Our oldest chants date back to Crown Reach's first stone chapel—folks say a steady hymn keeps panic at bay when darkness closes in." },
        { label: "Ask about pilgrims on the road.", reply: "Pilgrims walk between Oakhaven, Emberton, and Sylvanor bearing small brass sun-charms to mark safe waystations." }
      ]
    },
    {
      id: "tf_temple_cantor_malvin", name: "Cantor Malvin", role: "Sanctuary Choir Leader", gender: "male", venue: "temple", icon: "📜",
      barks: ["Clear notes carry to the square.", "Practice the morning response!", "Steady breath, calm heart."],
      greeting: "Mind the slate step—we've been rehearsing the solstice litany so every acolyte holds true pitch even when winter wind rattles the shutters.",
      options: [
        { label: "Ask about sacred acoustics.", reply: "High stone ribs carry a whispered prayer clear across the nave, yet muffle street noise so wounded folk can sleep undisturbed." },
        { label: "Ask about honored heroes.", reply: "Whenever a company returns from shattering a dark vault or clearing a cursed barrow, we sing a verse of thanksgiving at dawn." }
      ]
    },
    {
      id: "tf_temple_sexton_oswin", name: "Sexton Oswin", role: "Shrine & Yard Keeper", gender: "male", venue: "temple", icon: "🏮",
      barks: ["Trimming the courtyard lamps.", "Sweep the fallen leaves clean.", "Keep respectful quiet near the stones."],
      greeting: "Evening, traveler. Just clearing windblown oak leaves off the flagstone path and topping up oil in the porch lanterns before vespers.",
      options: [
        { label: "Ask about the shrine grounds.", reply: "Every stone around the yard bears initials of old Oakhaven founders—watchmen, bakers, and rangers who stood guard before our time." },
        { label: "Ask about Shadowfen burials.", reply: "Mother Cinder's folk out in Blackwater keep similar watch over sunken graves—different robes, same quiet duty." }
      ]
    },

    // Forges (forge)
    {
      id: "tf_forge_brass_katya", name: "Brass-Smith Katya", role: "Mistress Lamp & Buckle Maker", gender: "female", venue: "forge", icon: "🔦",
      barks: ["Polishing storm-lantern frames!", "Brass won't rust in sea-spray!", "Careful—fresh soldered hinges!"],
      greeting: "Step lightly near the cooling tray—those brass lantern cages are bound for Greyhaven sailors! Iron rusts in salt fog, whereas good heavy brass laughs at spray.",
      options: [
        { label: "Ask about Brasshaven salvage.", reply: "Whenever tinkerers bring gears back from Brasshaven's old foundry, the alloy is twice as tough as common kettle-brass." },
        { label: "Ask about armor buckles.", reply: "A snapped strap loses a shield faster than a sword-blow! Always test your brass buckles before stepping into battle." }
      ]
    },
    {
      id: "tf_forge_bowyer_gwen", name: "Bowyer Gwen", role: "Arrow-Smith & Bodkin Maker", gender: "female", venue: "forge", icon: "🏹",
      barks: ["Forging steel bodkin tips!", "Straight shafts fly true!", "Need heavy bolts for armor?"],
      greeting: "See these square-section bodkin points? Broadheads drop wolves fast, yet a heavy needle-bodkin punches clean through goblin mail and rusted breastplates!",
      options: [
        { label: "Ask about ranged ammunition.", reply: "Keep dry fletching and spare quiver bundles before leaving town—nothing stings worse than running dry mid-ambush." },
        { label: "Ask about timber for shafts.", reply: "Straight-grained ash from Riverwood or elder-shoots traded out of Bramblewood make shafts that rarely warp in damp air." }
      ]
    },
    {
      id: "tf_forge_striker_brammar", name: "Hammerhand Brammar", role: "Forge Striker", gender: "male", venue: "forge", icon: "🔨",
      barks: ["Strike while the bar glows!", "Two-handed sledge keeps rhythm!", "Oil quench for tough blades!"],
      greeting: "Watch your ears when Master Haldor calls for the big sledge! We're drawing out a heavy longsword billet from pure Ironvein bloomery iron.",
      options: [
        { label: "Ask about tempering steel.", reply: "Too hot and brittle, too cool and soft—you watch the cherry glow shift to straw-gold before plunging the edge." },
        { label: "Ask about dwarven smiths.", reply: "Ironhammer smiths teach patience first: fold out every slag-pocket, and your great-grandchild will still swing the same axe." }
      ]
    },
    {
      id: "tf_forge_collier_edric", name: "Collier Edric", role: "Kiln & Charcoal Burner", gender: "male", venue: "forge", icon: "🪵",
      barks: ["Dry hardwood charcoal!", "Stacking sacks by the flue!", "No green wood in a forge!"],
      greeting: "Excuse the black dust on my apron—just unloaded twelve sacks of oak charcoal from the hill kilns so Haldor's hearth never dips below white heat.",
      options: [
        { label: "Ask why smiths prefer charcoal.", reply: "Raw logs smoke and spit; slow-burned oak charcoal burns clean and fiercely hot enough to weld steel without sulfur pitting." },
        { label: "Ask about working the timber clearings.", reply: "Keep a sharp hatchet and watch the brush—wild tuskers love rooting through warm ash-heaps once a kiln cools." }
      ]
    },

    // Guildhalls (guild)
    {
      id: "tf_guild_tactician_nadia", name: "Tactician Nadia", role: "War-Table Strategist", gender: "female", venue: "guild", icon: "♟️",
      barks: ["Control the choke points!", "Watch enemy flanking lanes!", "Study the battlemap before charging."],
      greeting: "Lean over the map-slate a moment—we're reviewing last week's skirmish at Ravencrest's approaches. Good positioning wins fights before a single arrow leaves the string.",
      options: [
        { label: "Ask for battlemap tactics.", reply: "Hold narrow stone doorways with heavy shields while casters and archers punish foes across open ground—never let giant beasts surround your healer." },
        { label: "Ask about Free Blades drills.", reply: "Hedd Flint's veterans drill retreat-and-reform maneuvers every dusk; knowing when to step back saves entire companies." }
      ]
    },
    {
      id: "tf_guild_envoy_sylvia", name: "Envoy Sylvia", role: "Guild Charter Clerk", gender: "female", venue: "guild", icon: "⚖️",
      barks: ["Recording settlement charters!", "Every faction watches who aids the frontier.", "Keep your good name clear."],
      greeting: "Step carefully past the ink-stands—we keep tallies of which heroes aid settlements when harvests fail, bridges crack, or caravans go missing.",
      options: [
        { label: "Ask about Nortaria's factions.", reply: "Seven great houses share Nortaria's roads—from Talla Brassweight's merchants to Marshal Voss's Wardens—and word of your choices reaches every hall." },
        { label: "Ask how charters protect travelers.", reply: "A signed Guild pass earns honest shelter in distant towns and stops overzealous gate-clerks from impounding honest salvage." }
      ]
    },
    {
      id: "tf_guild_armorer_bastian", name: "Drill-Quartermaster Bastian", role: "Sparring Armorer", gender: "male", venue: "guild", icon: "🛡️",
      barks: ["Strap those greaves tight!", "Blunted blades only in the yard!", "Check every rivet after drills!"],
      greeting: "Pick up a practice buckler if you've got a free hour! Half the bruises recruits take in the yard come from loose leather straps rather than enemy swings.",
      options: [
        { label: "Ask about training with Master Varek.", reply: "Varek pushes Might and Endurance till your arms shake, yet the first time you shrug off an ogre's club, you'll thank him." },
        { label: "Ask about maintaining gear.", reply: "Oil your shield boss, tighten helmet chin-straps, and replace frayed bowstrings before stepping onto the Outskirts road." }
      ]
    },
    {
      id: "tf_guild_tutor_orian", name: "Lore-Keeper Orian", role: "Arcane Rune Tutor", gender: "male", venue: "guild", icon: "🔮",
      barks: ["Control your mana reserves!", "Read scroll-sigils carefully!", "Mind the backlash on hasty spells."],
      greeting: "Steady your breathing before weaving a spell—Archivist Seraphina fails any apprentice who drains their last drop of mana in the first round of combat!",
      options: [
        { label: "Ask about spellcasting conservation.", reply: "Save high-tier incantations for armored champions or clustered packs, and keep a mana elixir tucked beside your focus." },
        { label: "Ask about dungeon scrolls.", reply: "Found scrolls let even non-mages loose a timely Firebolt or Turn Undead—never leave a spare scroll sitting forgotten in your vault." }
      ]
    },

    // Docks (docks)
    {
      id: "tf_docks_chandler_sonya", name: "Ship-Chandler Sonya", role: "Rope & Provision Mistress", gender: "female", venue: "docks", icon: "🪢",
      barks: ["Tarred hawsers and storm-oil!", "Hardtack barrels loaded fresh!", "No ship sails without dry twine!"],
      greeting: "Watch your boots on the pitch-buckets! Every sloop clearing Greyhaven or Pirate Bay needs dry canvas, spare hemp, and tight salt-beef casks before the tide turns.",
      options: [
        { label: "Ask what ships carry inland.", reply: "Dried cod, sea-salt for Oakhaven's apothecaries, lamp oil, and occasionally crates of strange coral trinkets from distant reefs." },
        { label: "Ask about coastal weather.", reply: "When gulls tuck under the eaves and refuse to ride the wind, anchor tight—a squall off the headland isn't far behind." }
      ]
    },
    {
      id: "tf_docks_pilot_kira", name: "Pilot Kira", role: "Reef & Tide Navigator", gender: "female", venue: "docks", icon: "🧭",
      barks: ["Read the shoals by water-color!", "Lighthouses save hulls!", "Low tide shows old wrecks."],
      greeting: "See how pale green water curls over that sandbar? A careless captain sees calm surf and runs straight onto granite fangs—that's why harbors pay pilots well.",
      options: [
        { label: "Ask about Varad Loch and Loch Caledon.", reply: "Twin highland lochs fed by cold snowmelt—clear trout water by noon, yet sudden valley squalls can swamp an overloaded ferry in minutes." },
        { label: "Ask about Northport's winter channel.", reply: "Icebreakers ram a lane clear every morning while shore-lanterns flash amber to guide returning fishing sloops home." }
      ]
    },
    {
      id: "tf_docks_shipwright_ewan", name: "Shipwright Ewan", role: "Oak-Hull Carpenter", gender: "male", venue: "docks", icon: "🪚",
      barks: ["Oakum and hot pine-pitch!", "Shape those ribs true!", "No leak gets past my mallet!"],
      greeting: "Mind the wood-shavings on the slipway! We're scarfing a fresh oak strake into a river-barge that kissed a submerged snag near Riverwood.",
      options: [
        { label: "Ask about boatbuilding timber.", reply: "Curved white oak knees from the Heartland hold iron spikes best, while tall Highland pines make springy masts that bend instead of snapping." },
        { label: "Ask about Pirate Bay shipyards.", reply: "Corsairs down at Elderwood Coast build fast shallow-draft hulls that slip right over sandbars where heavy king's cutters run aground." }
      ]
    },
    {
      id: "tf_docks_salt_davin", name: "Salt-Master Davin", role: "Brine & Herring Curer", gender: "male", venue: "docks", icon: "🧂",
      barks: ["Coarse sea-salt, dried clean!", "Pack the herring tight!", "Salt keeps frontier winter fed!"],
      greeting: "Smell the brine-pans steaming? Boil clear seawater down in flat iron trays, scrape the white crystals, and pack every silver catch before sundown!",
      options: [
        { label: "Ask why sea-salt matters inland.", reply: "Without salt, caravan meat spoils before Stonebridge, hides rot on the tanning rack, and apothecaries run short of cleansing draughts." },
        { label: "Ask about the Whispering Salt-Mines.", reply: "Inland rock-salt tastes sharp enough, yet miners say deep veins sometimes hum like glass bells—I'll stick to honest ocean brine!" }
      ]
    },

    // Gates (gates)
    {
      id: "tf_gates_archer_sigrid", name: "Watchwoman Sigrid", role: "Gatehouse Archer", gender: "female", venue: "gates", icon: "🏹",
      barks: ["Keep the parapet torches lit!", "Clear sightlines down the road!", "Eyes peeled at dusk!"],
      greeting: "Keep your hood back till you pass the arch so the wall sentries see your face! Good folks never mind a polite hail when twilight settles.",
      options: [
        { label: "Ask what you watch for from the tower.", reply: "Smoke plumes over distant pastures, riders galloping without lanterns, and stray wolves testing the outer ditch." },
        { label: "Ask about frontier watch-signals.", reply: "A green flare calls for healers at the gate; red means bar the timbers and rouse every blade in the square." }
      ]
    },
    {
      id: "tf_gates_warden_brielle", name: "Warden Brielle", role: "Caravan Seal Inspector", gender: "female", venue: "gates", icon: "📋",
      barks: ["Show your transit seal!", "Check beneath the hay-bales!", "Honest cargo rolls right through."],
      greeting: "Morning, traveler! Just checking wax stamps on incoming freight—Marshal Voss's Wardens keep sharp eyes out for stolen relics and unmarked powder-kegs.",
      options: [
        { label: "Ask about smugglers on the roads.", reply: "Black Hand runners tuck contraband inside hollow axle-trees or false flour sacks—takes patience and a tapped iron rod to spot them." },
        { label: "Ask how adventurers pass.", reply: "Guild tokens and open packs pass in two breaths! Gate rules exist to protect honest townsfolk, not slow down frontier heroes." }
      ]
    },
    {
      id: "tf_gates_watchman_garrin", name: "Watchman Garrin", role: "Gatehouse Halberdier", gender: "male", venue: "gates", icon: "⚔️",
      barks: ["Stand clear of the oak beams!", "Brazier coals burning hot!", "Safe return, traveler!"],
      greeting: "Keep your cloak tucked tight out there—storm-clouds are banking behind the ridge and night settles quick once the sun dips past the oaks.",
      options: [
        { label: "Ask about night-gate shifts.", reply: "Four-hour watches beside an iron brazier, trading hot barley soup with the relief guard and listening for courier horns." },
        { label: "Ask about dangerous crossroads.", reply: "If you find an overturned cart blocking a quiet trail with nobody around—ready steel before walking past the bushes." }
      ]
    },
    {
      id: "tf_gates_ostler_rolf", name: "Groom Rolf", role: "Gate-Post Ostler", gender: "male", venue: "gates", icon: "🐴",
      barks: ["Fresh water at the trough!", "Check those saddle-girths!", "Easy now, old mare."],
      greeting: "Bring your mount or pack-mule by the trough anytime! Fresh spring water, dry straw, and a quick look at your hooves before you tackle rocky passes.",
      options: [
        { label: "Ask what riders tell you at the gate.", reply: "Couriers from Emberton say bridges are clear, while riders down from Cragside swear mountain winds nearly blew their saddles off!" },
        { label: "Ask about pack-beasts on the frontier.", reply: "Stout mules beat fancy horses on muddy trails—they know when a bog-plank is rotten before a rider ever notices." }
      ]
    },

    // --- SECOND EXPANDED TOWNSFOLK BATCH ACROSS ALL 8 SETTLEMENT VENUES (2F + 2M PER VENUE) ---
    // Streets (street)
    {
      id: "tf_street_herald_katrine", name: "Herald Katrine", role: "Town Crier's Clerk", gender: "female", venue: "street", icon: "📜",
      barks: ["New notices nailed to the square post!", "Read the road proclamations!", "Hear ye—market closes at dusk!"],
      greeting: "Mind the wet paste on my brush! I post every frontier weather notice, caravan arrival, and missing-pack bulletin before the morning bell finishes ringing.",
      options: [
        { label: "Ask what notices went up today.", reply: "Crown Reach's grain convoy cleared Stonebridge before noon, and Briarwatch posted extra lanterns along the wolf-hedges." },
        { label: "Ask about Town Crier Aldous.", reply: "Aldous shouts the big headlines across the square, while I pin the smaller notices where merchants and scouts actually stop to read them." }
      ]
    },
    {
      id: "tf_street_laundress_bridget", name: "Laundress Bridget", role: "Washerwoman & Soap-Boil", gender: "female", venue: "street", icon: "🧼",
      barks: ["Lye-soap and lavender boiling in the yard!", "Scrubbed the marsh-mud clean out!", "Dry cloaks on the sunny line!"],
      greeting: "Step clear of the copper tub—water's steaming hot with beech-ash lye and crushed lavender! Even Shadowfen peat-stains surrender if you boil them twice.",
      options: [
        { label: "Ask who brings the muddiest cloaks.", reply: "Scouts limping back from Bogsend and Blackwater! Half their hems come in stiff with dried marsh-slime and swamp reeds." },
        { label: "Ask how you scent the soap.", reply: "Dried Thornwood mint and cedar shavings from the carpenter's yard—keeps moths out of winter wool all season." }
      ]
    },
    {
      id: "tf_street_thatcher_hugh", name: "Thatcher Hugh", role: "Roof & Gable Thatcher", gender: "male", venue: "street", icon: "🌾",
      barks: ["Fresh bundles of river-reeds for the roof!", "Tight thatch turns winter sleet!", "Mind the ladder by the eaves!"],
      greeting: "Keep your head clear of the ladder—just lacing fresh Riverwood reeds along the gable ridge so autumn gales don't pry loose a single shingle!",
      options: [
        { label: "Ask where you gather roofing reeds.", reply: "Tall golden stalks cut along the slow bends near Miller's Crossing—when the river runs calm, boatmen pole whole stacks straight to town." },
        { label: "Ask about roofs in other settlements.", reply: "Ironhammer favors heavy slate slabs against mountain snow, while Sylvanor weaves living moss and cedar shakes high in the boughs." }
      ]
    },
    {
      id: "tf_street_quarryman_matthias", name: "Quarryman Matthias", role: "Slate & Cobble Cutter", gender: "male", venue: "street", icon: "🪨",
      barks: ["Blue slate tiles off the Cragside cart!", "Wedging granite curbing stones!", "Dusty boots mean honest work!"],
      greeting: "Watch your toes near that stacked slate! Just hauled three wagon-loads down from the foothills—splits clean as parchment if you strike the grain true.",
      options: [
        { label: "Ask about the northern quarries.", reply: "Old quarry lifts north of Oakhaven still have iron winches rusting over deep pits—watch for shale-drakes if you explore near the cliffs." },
        { label: "Ask how cobbles stand up to winter.", reply: "Good highland granite shrugs off frost-heaves for fifty years, whereas soft sandstone crumbles the first time a heavy ore cart rolls past." }
      ]
    },

    // Markets (market)
    {
      id: "tf_market_perfumer_elodie", name: "Perfumer Elodie", role: "Rosewater & Balm Seller", gender: "female", venue: "market", icon: "🌹",
      barks: ["Rosewater balm for weathered hands!", "Pine-resin salve for chapped lips!", "Sweet oils from Mystic Reach!"],
      greeting: "A drop of rosewater and pine-resin balm works wonders after a week of frostwind or ash-smoke! Even hardened sellswords pocket a tin before marching north.",
      options: [
        { label: "Ask where your flower oils come from.", reply: "Silver-blossoms pressed near Aetheris and wild heather distilled on the Highland Moors—clean scent lasts through three days of rain." },
        { label: "Ask if scents help on the trail.", reply: "A dab of camphor beneath the nose keeps your stomach steady when wading foul marsh-water in Gloomfen or sunken vaults." }
      ]
    },
    {
      id: "tf_market_fishwife_maud", name: "Fishwife Maud", role: "Smoked Trout & Herring Vendor", gender: "female", venue: "market", icon: "🐟",
      barks: ["Smoked Loch Caledon trout, still warm!", "Pickled cod from Northport!", "Mind the greedy harbor gulls!"],
      greeting: "Smell that alder-wood smoke? Fresh split trout cured over glowing chips till the flesh flakes gold—tuck two wrapped fillets in your pack for camp supper!",
      options: [
        { label: "Ask which waters yield the best catch.", reply: "Loch Caledon for sweet speckled trout, and Northport's cold sound for fat winter cod—though Saltfang's reefs hold crabs big as shields." },
        { label: "Ask how smoked fish keeps on a march.", reply: "Wrapped tight in oiled cloth and kept dry, alder-smoked trout stays savory for ten days without turning." }
      ]
    },
    {
      id: "tf_market_cutler_roland", name: "Cutler Roland", role: "Shears & Dagger Merchant", gender: "male", venue: "market", icon: "🔪",
      barks: ["Honest pocket-blades and camp shears!", "Fine Ironvein whetstones!", "Never skin a boar with a dull knife!"],
      greeting: "Step up and balance one of these camp-knives across your palm! Folks fuss over two-handed greatswords, yet a sharp utility blade earns its keep ten times a day.",
      options: [
        { label: "Ask what makes a good camp blade.", reply: "High-carbon Ironvein steel with an ash-wood grip that won't slip when your hands are slick with rain or pitch." },
        { label: "Ask about whetstones on the road.", reply: "A palm-sized river slate kept in a leather pouch keeps daggers, hatchets, and arrowheads keen between visits to the forge." }
      ]
    },
    {
      id: "tf_market_glover_silas", name: "Glover Silas", role: "Archery & Falcon Glove Maker", gender: "male", venue: "market", icon: "🧤",
      barks: ["Supple deer-hide shooting tabs!", "Wool-lined winter gauntlets!", "Protect your bow-fingers!"],
      greeting: "Try the flex on this stitched buckskin gauntlet! A sore bow-finger ruins an archer's aim faster than crosswind—and thin leather blisters after twenty volleys.",
      options: [
        { label: "Ask who buys your finest gloves.", reply: "Sylvanor rangers order triple-stitched shooting tabs, while Frostfall sled-drivers ask for beaver-lined mitts that turn sleet." },
        { label: "Ask about caring for leather gloves.", reply: "Warm them gently by the hearth—never roast wet hide over open flames or it'll shrink stiff as horn." }
      ]
    },

    // Taverns (tavern)
    {
      id: "tf_tavern_skald_birgit", name: "Skald Birgit", role: "Northern Saga Singer", gender: "female", venue: "tavern", icon: "🎵",
      barks: ["Sing us a Frostfall ballad!", "Raise your horns to Icewind Vale!", "Winter songs warm cold hearths!"],
      greeting: "Pour a cup of spiced cider and listen close—in the Frostbound Marches we sing loud enough to drown out the glacier wind howling past the barbican!",
      options: [
        { label: "Ask about tales from the Frostbound Marches.", reply: "We sing of Icewind Vale's lantern-sleds racing whiteouts and the granite walls of Frostfall Citadel holding back frost giants." },
        { label: "Ask how southern taverns compare.", reply: "Oakhaven's Rusty Flagon smells of sweet applewood instead of whale oil—though Bram's stout holds its own against any northern brew!" }
      ]
    },
    {
      id: "tf_tavern_vintner_celeste", name: "Vintner Celeste", role: "Orchard Cider & Pear-Wine Seller", gender: "female", venue: "tavern", icon: "🍷",
      barks: ["Silver-pear wine from Sylvanor!", "Pressed autumn apple-cider!", "Save a bottle for victory!"],
      greeting: "Care to taste a thimble of pressed silver-pear vintage? Traded two casks of Heartland cider to Sylvanor merchants for a single crate of their moon-aged bottles.",
      options: [
        { label: "Ask about Emberton's orchards.", reply: "Emberton sits amid golden-barked apple groves where the air smells like sweet crush every harvest—half Bram's cider kegs roll in from there." },
        { label: "Ask who buys rare wine.", reply: "Captains celebrating a cleared dungeon, Guild scholars marking a promotion, and couriers carrying gifts to Crown Reach." }
      ]
    },
    {
      id: "tf_tavern_chronicler_barnaby", name: "Chronicler Barnaby", role: "Wandering Almanack Writer", gender: "male", venue: "tavern", icon: "📓",
      barks: ["Collecting proverbs and road tales!", "Every innkeeper holds a secret!", "Jotting down tonight's rumors!"],
      greeting: "Hold that thought—let me dip my quill! I've filled three pocket-books with frontier weather signs, safe camp spots, and Innkeeper Bram's strangest tavern proverbs.",
      options: [
        { label: "Ask for the strangest proverb you've heard.", reply: "Bram swears you should never accept directions from a skeleton pointing with two different hands—surprisingly practical advice in Shadowfen!" },
        { label: "Ask where you'll publish your almanack.", reply: "First printing goes to Crown Reach's scribes, though every Guildhall scout asks for a copy of the safe-ford tables." }
      ]
    },
    {
      id: "tf_tavern_veteran_duncan", name: "Veteran Duncan", role: "Retired Pike-Sergeant", gender: "male", venue: "tavern", icon: "🛡️",
      barks: ["Hold the doorway, flank the flanks!", "Respect an honest shield-wall!", "Ale tastes sweeter after survival!"],
      greeting: "Pull up a bench, youngster—mind the bad knee on my left side, earned it bracing an ash-pike against an armored ogre outside Ravencrest!",
      options: [
        { label: "Ask about surviving tough sieges.", reply: "Never scatter into dark rooms alone. Set sturdy steel in the threshold, keep your healer behind cover, and watch for archers on the ledges." },
        { label: "Ask about Ashen Keep.", reply: "Every veteran in Nortaria raised a mug the night the Red Baron's black banners finally came down off those charred battlements." }
      ]
    },

    // Temples (temple)
    {
      id: "tf_temple_herbalist_beatrice", name: "Sister Beatrice", role: "Cloister Physic & Midwife", gender: "female", venue: "temple", icon: "🌿",
      barks: ["Warm feverfew tea in the cloister.", "Wash road-grit at the stone basin.", "Clean linen heals clean wounds."],
      greeting: "Come into the sunlit garden if your chest feels tight from bog-mist or ash-dust! A mug of steeped feverfew and clean water mends what hasty marches fray.",
      options: [
        { label: "Ask about remedies for distant biomes.", reply: "Silver-mint cools Ashland burns, warm ginger paste revives frost-nipped toes from Northport, and boiled willow bark eases marsh aches." },
        { label: "Ask about working beside High Cleric Aurelia.", reply: "Aurelia tends the altar blessings while I keep the herb-dryers stacked—grace and steady hands walk best together." }
      ]
    },
    {
      id: "tf_temple_keeper_judith", name: "Vesper-Keeper Judith", role: "Dawn Lamp & Relic Keeper", gender: "female", venue: "temple", icon: "🕯️",
      barks: ["Evening vespers begin at dusk.", "Light a candle for sailors at sea.", "Sun-brass shines brightest clean."],
      greeting: "Mind the polished brass censer beside the step. Every evening before twilight I trim the seven Dawn lamps so no traveler spots a dark sanctuary from the square.",
      options: [
        { label: "Ask about the seven Dawn lamps.", reply: "One for the Heartland, six for the far marches—and travelers often drop a copper beside whichever lamp watches over their kin." },
        { label: "Ask about St. Jude's old catacombs.", reply: "Older priests still pray for the lost souls beneath St. Jude; Mother Cinder's Ashen Covenant guards those stones with solemn respect." }
      ]
    },
    {
      id: "tf_temple_almoner_giles", name: "Brother Giles", role: "Temple Almoner & Bread-Giver", gender: "male", venue: "temple", icon: "🍞",
      barks: ["Warm loaves for travelers by the steps.", "Spare wool for winter pilgrims.", "Nobody leaves hungry at dusk."],
      greeting: "Help yourself to a warm barley roll and a cup of clear spring water! Stranded drovers and penniless recruits always find an honest meal by the Temple porch.",
      options: [
        { label: "Ask who supports the Temple alms.", reply: "Bakers send spare loaves, Briarwatch farmers donate winter turnips, and victorious adventurers often drop spare coin in the wooden chest." },
        { label: "Ask about Bogsend and Emberton shrines.", reply: "Every hamlet keeps at least a stone lantern and a dry bench for wayfarers caught out after dark." }
      ]
    },
    {
      id: "tf_temple_carver_cyrus", name: "Shrine-Carver Cyrus", role: "Stone Pillar & Sundial Restorer", gender: "male", venue: "temple", icon: "🪨",
      barks: ["Chiseling fresh sun-dial marks!", "Moss creeps fast in damp springs.", "Clean stone outlasts memory."],
      greeting: "Excuse the marble dust on my cuffs! I'm re-cutting the weathered solstice lines on the courtyard sundial so priests can time Dawn bells to the minute.",
      options: [
        { label: "Ask about ancient standing stones.", reply: "The weathered circles out near Miller's Crossing and Brahrwatch carry sun-and-star spirals older than Crown Reach's first kings." },
        { label: "Ask about temple architecture.", reply: "Oakhaven favors sunlit limestone, whereas Aetheris builds soaring marble terraces where crystal prisms split starlight across the floor." }
      ]
    },

    // Forges (forge)
    {
      id: "tf_forge_pewterer_martha", name: "Pewterer Martha", role: "Tankard & Plate Caster", gender: "female", venue: "forge", icon: "🏺",
      barks: ["Casting heavy pewter tankards!", "Tin and copper make honest metal!", "Molds cooling by the bench!"],
      greeting: "Don't lean against those iron flasks—fresh tin-pewter pours cooler than iron, yet it'll still blister an ungloved palm! Bram ordered twenty new mugs after last harvest.",
      options: [
        { label: "Ask where you source tin and copper.", reply: "Ore barges bring dark tin up from Ironreach seams while Brasshaven salvagers trade spare copper scrap whenever caravans cross." },
        { label: "Ask what else you cast.", reply: "Travelers' belt-flasks, temple candle-holders, and heavy ink-pots that won't tip when a guild clerk slams a fist on the table." }
      ]
    },
    {
      id: "tf_forge_wirewright_claire", name: "Wire-Drawer Claire", role: "Mail-Link & Spring Maker", gender: "female", venue: "forge", icon: "⚙️",
      barks: ["Draw that wire smooth and even!", "Spring-steel snaps back true!", "Even mail-rings start as wire!"],
      greeting: "See this draw-plate? Pull heated steel rod through finer and finer holes till it gleams bright as silver—then coil it for Greta's chainmail or crossbow triggers!",
      options: [
        { label: "Ask about crossbow and trap springs.", reply: "Poorly tempered wire loses its snap in winter cold; good spring-steel stays lively whether you're in Frostfall or the Ashlands." },
        { label: "Ask about Brasshaven's workshops.", reply: "Pip Cogsworth's apprentices draw brass wire finer than horsehair for their ticking clockwork compasses." }
      ]
    },
    {
      id: "tf_forge_founder_jasper", name: "Foundryman Jasper", role: "Bronze Bell & Brazier Caster", gender: "male", venue: "forge", icon: "🔔",
      barks: ["Bronze bells ring truer than tin!", "Watch the molten crucible!", "Heavy iron grates for gatehouses!"],
      greeting: "Stand clear of the sand-pit! We're banking coals to pour a crack-free bronze signal bell for Briarwatch's palisade tower before sunset.",
      options: [
        { label: "Ask how a bell gets a clear tone.", reply: "Exact four-to-one copper and tin, slow cooling under dry foundry sand, and not a single trapped air-bubble in the rim." },
        { label: "Ask what else the foundry pours.", reply: "Storm-braziers for mountain gates, heavy cauldron-legs for taverns, and iron anchor-rings for Riverwood ferries." }
      ]
    },
    {
      id: "tf_forge_tongsman_torvald", name: "Tongsman Torvald", role: "Heavy Axe & Shield-Boss Smith", gender: "male", venue: "forge", icon: "🪓",
      barks: ["Fit that shield boss tight!", "Broad iron axes for mountain trails!", "Dwarven temper takes patience!"],
      greeting: "Hear that ringing thud? Nothing tests a smith's wrist like dishing a thick steel shield boss so incoming spears glance clean off the dome!",
      options: [
        { label: "Ask about Ironhammer dwarven craft.", reply: "My grandfather apprenticed beneath Ironhammer Citadel—he taught me to fold ash-charcoal steel twice and never hurry the quench." },
        { label: "Ask about dragonscale and exotic smithing.", reply: "Bring Haldor drake scales from Wyrm Ridge or frost essence from the Marches; rare ingredients demand steady tongs and hotter coals." }
      ]
    },

    // Guildhalls (guild)
    {
      id: "tf_guild_spotter_rosalind", name: "Spotter Rosalind", role: "Bounty Slate & Signal Clerk", gender: "female", venue: "guild", icon: "📌",
      barks: ["Fresh bounties pinned to the slate!", "Watch for Blood Moon patrols!", "Mark every monster lair cleared!"],
      greeting: "Step up to the slate if you've got room in your contract pouch! Scouts brought word of pack-ambushes along the eastern border and bold beasts near the ridges.",
      options: [
        { label: "Ask how bounty contracts work.", reply: "Higher-risk modifiers like Blood Moon or Horde Ambush swell the danger on the field—yet pay handsome silver to companies bold enough to survive them." },
        { label: "Ask what scouts report most often.", reply: "Thornwood goblins stealing iron tools, Shadowfen mire-hounds circling crossroads, and crag-hounds testing lone travelers." }
      ]
    },
    {
      id: "tf_guild_alchemist_beatrix", name: "Instructor Beatrix", role: "Field Poison & Antidote Tutor", gender: "female", venue: "guild", icon: "⚗️",
      barks: ["Two antidotes in every field-kit!", "Learn to spot bog-venom early!", "Clean bandages save limbs!"],
      greeting: "Never walk past Bramblewood into Shadowfen without checking your belt-pouches! A single viper bite or spider sting drops careless heroes twice as fast as steel.",
      options: [
        { label: "Ask about handling poison in combat.", reply: "Carry clean antidotes, focus venomous skitterers before they surround your backline, and keep a healer's cleansing skill ready." },
        { label: "Ask about camp alchemy.", reply: "With Herbalism or Runesmith Elara's recipes, gathered glowcap spores and herbs stretch your survival coin ten times further." }
      ]
    },
    {
      id: "tf_guild_muster_alistair", name: "Marshal-Clerk Alistair", role: "Expedition Muster Officer", gender: "male", venue: "guild", icon: "📋",
      barks: ["Check your rope and bedroll at muster!", "Sign the company roll before departing!", "No reckless solo marches!"],
      greeting: "Hold a breath and let's inspect your kit: dry torches, camping supplies, spare healing draughts, and your companions' gear checked? Good—then you're ready for the frontier!",
      options: [
        { label: "Ask about building a balanced company.", reply: "Pair sturdy frontline steel with ranged or arcane fire, and bring someone who spots traps or patches wounds so every mile doesn't drain your pack." },
        { label: "Ask about camping in the wilds.", reply: "A good tent or warm hearth-clearing lets your whole company catch its breath and tend scrapes without retreating all the way to town." }
      ]
    },
    {
      id: "tf_guild_tracker_corbin", name: "Tracker Corbin", role: "Monster Lore & Weak-Point Scout", gender: "male", venue: "guild", icon: "🐾",
      barks: ["Study the quarry-hound tracks!", "Know what steel pierces shell!", "Watch the sky over Wyrm Ridge!"],
      greeting: "Compare these plaster casts: cloven war-boar tracks from the ridge, three-toed marsh-stalker prints, and scorched claw-gouges from a young cinder-drake!",
      options: [
        { label: "Ask about exploiting enemy weaknesses.", reply: "Undead fear radiant light and bludgeoning iron, frost-beasts hate fire, and clockwork constructs from Brasshaven shudder under sharp lightning." },
        { label: "Ask about Ranger-Captain Thorne's lessons.", reply: "Thorne insists every scout learn terrain and ambush signs—knowing what lurks ahead lets you strike first." }
      ]
    },

    // Docks (docks)
    {
      id: "tf_docks_lookout_sybil", name: "Beacon-Keeper Sybil", role: "Harbor Signal & Fog-Horn Watchwoman", gender: "female", venue: "docks", icon: "🔔",
      barks: ["Fog-horn's blowing off the point!", "Keep the cliff-beacon trimmed bright!", "Listen for harbor bells in mist!"],
      greeting: "Wind's swinging off the headland—hear how low the surf booms under the pilings? Tonight's a two-lantern watch so fishing skiffs find the harbor mouth clean.",
      options: [
        { label: "Ask about the Sunken Lighthouse.", reply: "Every sailor along the coast knows Dreadmoor's shoals; when that ancient tower's amber flame burns steady, captains sleep easy at last." },
        { label: "Ask about fog signals.", reply: "Two horn-blasts mean shoals to port; three rapid bells warn every boat on the water that a squall line is rolling in fast." }
      ]
    },
    {
      id: "tf_docks_cooper_agnes", name: "Wharf-Cooper Agnes", role: "Brine-Cask & Bilge-Bucket Maker", gender: "female", venue: "docks", icon: "🪣",
      barks: ["Patch that bilge-bucket tight!", "Hoist the herring casks aboard!", "Tarred oak holds sea-brine!"],
      greeting: "Step clear of the hooping-iron! Dock barrels take twice the beating of tavern casks—salt-water swells cheap staves till the hoops pop unless they're seasoned right.",
      options: [
        { label: "Ask what ships stow in your casks.", reply: "Fresh drinking water for long voyages, salted cod from Northport, and whale-oil bound for winter lighthouses." },
        { label: "Ask about Riverwood barges.", reply: "Riverwood flatboats haul cider kegs downstream and return stacked with dried kelp and harbor salt." }
      ]
    },
    {
      id: "tf_docks_bargeman_wade", name: "Bargeman Wade", role: "Grain & Timber Flatboat Pilot", gender: "male", venue: "docks", icon: "🛶",
      barks: ["Pole steady past the river sandbar!", "Timber barges bound for Greyhaven!", "Watch the current at Stonebridge!"],
      greeting: "Keep your boots dry on the plank! My flatboat draws barely two feet of water, which means I can haul flour sacks straight past shoals where tall sloops ground fast.",
      options: [
        { label: "Ask about inland river trade.", reply: "From Miller's Crossing down through Riverwood to Greyhaven's quays, a good pole-barge moves twenty wagons' worth of grain with half the mud." },
        { label: "Ask about marsh waterways.", reply: "South toward Blackwater, cypress roots snag rudders if you drift off the lantern-marked channel." }
      ]
    },
    {
      id: "tf_docks_seafarer_magnus", name: "Seafarer Magnus", role: "Icebreaker Deckhand & Reef-Scout", gender: "male", venue: "docks", icon: "❄️",
      barks: ["Icebreakers cleared the north channel!", "Watch for jagged drift-floes!", "Northport grog warms frostbitten toes!"],
      greeting: "Ha! Folks down here shiver at an autumn drizzle, yet up in Northport we chip two inches of glaze off the bowsprit before breakfast just to unhook the anchor!",
      options: [
        { label: "Ask about Northport and Pirate Bay.", reply: "Up in the Frostbound bays, tough crews hunt cod and haul timber to Frostfall—never confuse northern Northwater Cove with the smugglers' Pirate Bay down south!" },
        { label: "Ask about coastal monsters.", reply: "Armored reef-stalkers snap oak oars like matchsticks if boats drift too close to sea-caves at low tide." }
      ]
    },

    // Gates (gates)
    {
      id: "tf_gates_keeper_edith", name: "Gatekeeper Edith", role: "Night-Post Watchwoman", gender: "female", venue: "gates", icon: "🏮",
      barks: ["Hold your hood back at the gate-lamp!", "Signing late arrivals into the roll!", "Lanterns stay lit till sunrise!"],
      greeting: "Step into the gatehouse light a moment so we can log your company safe inside the wall! Always good seeing seasoned blades return before the midnight bell.",
      options: [
        { label: "Ask who arrives late at the gates.", reply: "Breathless couriers from Emberton, apothecary runners chasing moon-petals, and battered adventurers hauling dungeon salvage home." },
        { label: "Ask about town security after dusk.", reply: "Barred timbers, lit braziers, and two pairs of sharp eyes on every parapet—wolves and highwaymen keep respectful distance." }
      ]
    },
    {
      id: "tf_gates_courier_phoebe", name: "Dispatch-Rider Phoebe", role: "Border Post Horse-Courier", gender: "female", venue: "gates", icon: "🐎",
      barks: ["Post-rider coming through from Crown Reach!", "Fresh mare saddled at the arch!", "Mud-slides past the east ridge!"],
      greeting: "Whoa, steady girl! Just swapped lathered horses at the gate trough—rode non-stop from Crown Reach's South Gate with sealed charters for the Guildhall!",
      options: [
        { label: "Ask about road conditions across Nortaria.", reply: "Heartland cobbles are dry and fast, Highland Moor switchbacks are slick with mist, and Shadowfen causeways require careful footing after rain." },
        { label: "Ask how you dodge road ambushes.", reply: "Never gallop blind around boulders, watch for crows scattering ahead of the trees, and trust a good mare's ears when she twitches at hedges." }
      ]
    },
    {
      id: "tf_gates_halberdier_conrad", name: "Halberdier Conrad", role: "Bridge-Gate Sentinel", gender: "male", venue: "gates", icon: "⚔️",
      barks: ["Stand clear of the approach bridge!", "Keep wagons moving smoothly!", "Eyes on the milestone bend!"],
      greeting: "Fair crossing to you! Keep the bridge deck clear of lingering carts so returning patrols and healers always have an open lane straight into town.",
      options: [
        { label: "Ask about defending bridge approaches.", reply: "A narrow timber bridge lets two steady halberdiers hold back ten bandits—provided nobody forgets to watch the riverbank below." },
        { label: "Ask about Stonebridge's famous arches.", reply: "Nine old stone arches spanning roaring rapids—King's Wardens watch every wagon crossing both ends." }
      ]
    },
    {
      id: "tf_gates_carpenter_walter", name: "Gatewright Walter", role: "Palisade & Drawbridge Carpenter", gender: "male", venue: "gates", icon: "🪚",
      barks: ["Swap that rotted bridge plank today!", "Tar the gate-posts before rain!", "Test the iron winch-pawl!"],
      greeting: "Mind the fresh sawdust under the arch! Just wedged two seasoned oak beams beneath the drawbridge sill so heavy Ironvein ore wagons roll across without groaning.",
      options: [
        { label: "Ask how gates hold against winter storms.", reply: "Pine-tar on the timber butts, mutton-tallow on the portcullis chains, and daily checks after every heavy freeze." },
        { label: "Ask about Briars and frontier palisades.", reply: "Briarwatch weaves sharpened thorn-logs straight along their ditch-bank—even dire wolves think twice before leaping that wall!" }
      ]
    }
  ];

  function inferTownsfolkVenue(def, wr) {
    if (!def) return "street";
    if (wr && /watchman|gate|barbican|palisade|vault guard/i.test(`${wr.name || ""} ${wr.role || ""}`)) return "gates";
    const svc = def.service || def.id || "";
    if (svc === "tavern") return "tavern";
    if (svc === "forge") return "forge";
    if (svc === "temple") return "temple";
    if (svc === "guild") return "guild";
    if (svc === "market" || def.marketLocation || /apothecary|armory/.test(svc)) return "market";
    const label = `${def.name || ""} ${def.desc || ""} ${def.graphNode?.desc || ""}`;
    if (/harbor|docks|quays|sailmakers|cove|riverfront|sea-haven/i.test(label)) return "docks";
    if (/gate|barbican|palisade|watch|approach/i.test(label)) return "gates";
    if (/market|bazaar|plaza|square|traders/i.test(label)) return "market";
    if (/temple|sanctuary|conservatory|shrine/i.test(label)) return "temple";
    if (/forge|anvil|smithy|foundry/i.test(label)) return "forge";
    if (/guild|courtyard|citadel|keep/i.test(label)) return "guild";
    if (/tavern|inn|flagon/i.test(label)) return "tavern";
    return "street";
  }

  function inferWandererGender(wr) {
    if (!wr) return null;
    if (wr.gender === "female" || wr.gender === "male") return wr.gender;
    const blob = `${wr.name || ""} ${wr.role || ""}`.toLowerCase();
    if (/\b(lady|dame|sister|mistress|dockmistress|saintmistress|priestess|witch|queen|princess|duchess|maiden|milkmaid|midwife|seamstress|washerwoman|fishwife|widow|mother|herbalist|sorceress|baroness|countess|matron|abbess|augur|watchwoman|fisherwoman|barmaid|waitress|woman|girl|bride|wife)\b/.test(blob)) {
      return "female";
    }
    if (/\b(anya|clara|jori|may|nell|maren|ada|lyra|mira|miri|sera|selene|elara|lydia|tamsin|bess|cora|daria|etta|fern|greta|hanna|helga|iris|kora|lena|nora|wren|sabine|ingrid|freya|astrid|sigrid|vespera|sela|mara|brynn|elena|tess|lila|fiona|vera|rowena|maeve|helena|isolde|katya|gwen|nadia|sylvia|sonya|kira|brielle|neris|liora|vessa|sasha|solenne|katrine|bridget|elodie|maud|birgit|celeste|beatrice|judith|martha|claire|rosalind|beatrix|sybil|agnes|edith|phoebe|linnea|imogen|mirabel|matilda|yara|evelyn)\b/.test(blob)) {
      return "female";
    }
    if (/\b(tomas|flint|orsen|reed|soren|alden|garrick|bram|bramwell|durn|hal|joren|kip|lorn|milo|nolan|otis|perrin|quin|rowan|rurik|tarin|vance|willem|brennan|calder|henrik|emrys|tobias|rodrik|malvin|oswin|brammar|edric|bastian|orian|ewan|davin|garrin|rolf|ulric|cassian|keld|corvin|gideon|garrett|anselm|theron|hugh|matthias|roland|silas|barnaby|duncan|giles|cyrus|jasper|torvald|alistair|corbin|wade|magnus|conrad|walter|oswald|borak|ambrose|aldwin|callum|bertram|watchman|apprentice|squire)\b/.test(blob)) {
      return "male";
    }
    return null;
  }

  function pickTownsfolkConversation(def, wr, idx = 0) {
    if (wr?._conv) return wr._conv;
    const venue = inferTownsfolkVenue(def, wr);
    const desiredGender = inferWandererGender(wr);
    let pool = TOWNSFOLK_CONVERSATIONS.filter(c => c.venue === venue);
    if (!pool.length) pool = TOWNSFOLK_CONVERSATIONS.filter(c => c.venue === "street");
    if (desiredGender) {
      const gendered = pool.filter(c => c.gender === desiredGender);
      if (gendered.length) pool = gendered;
    }
    const seedStr = `${def?.id || "town"}:${wr?.name || ""}:${idx}`;
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const picked = pool[(h >>> 0) % pool.length];
    if (wr) wr._conv = picked;
    return picked;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // 18x12 grids: '#' = wall/counter/obstacle, '.' = walkable, 'E' = exit door to Oakhaven
  const LIVING_TOWN_INTERIORS = new Set(["tavern", "market", "forge", "guild", "stash", "temple", "square"]);

  const INTERIOR_DEFS = {
    tavern: {
      id: "tavern",
      name: "The Rusty Flagon Inn",
      icon: "🍺",
      customBgImg: "images/interiors/town_tavern.jpg",
      bgImg: "images/interiors/town_tavern.jpg",
      floorStyle: "wood",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#......#....###..#",
        "#......#....###..#",
        "#......#.........#",
        "########.........#",
        "#................#",
        "#........##...##.#",
        "#.##.....##......#",
        "#................#",
        "#....##.....##...#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "label_badge", x: 5, y: 4, label: "🍺 BAR COUNTER" }
      ],
      // Consistent Inn staff: Innkeeper Bram (behind bar) & Minstrel Lyra (house bard)
      npcs: [
        {
          id: "npc_innkeeper",
          name: "Innkeeper Bram",
          role: "Rest, Meals & Ale",
          icon: "🍺",
          tokenImg: "images/tokens/dwarf_bard.png",
          color: "#d97706",
          accent: "#fde68a",
          behindCounter: true,
          interactRange: 3.8,
          interactTile: { x: 5, y: 5 },
          waypoints: [{ x: 3, y: 3 }, { x: 5, y: 3 }, { x: 6, y: 3 }, { x: 4, y: 2 }],
          barks: ["Warm beds upstairs!", "Step up to the bar, hero!", "Fresh stew by the hearth!"],
          action: { type: "tavern", mode: "inn" }
        },
        {
          id: "npc_tavern_bard",
          name: "Minstrel Lyra",
          role: "House Bard",
          icon: "🎻",
          tokenImg: "images/tokens/elf_bard.png",
          color: "#9333ea",
          accent: "#e9d5ff",
          waypoints: [{ x: 13, y: 3 }, { x: 14, y: 3 }, { x: 15, y: 4 }],
          barks: ["♪ A ballad of Oakhaven... ♪", "Care for a frontier tale?", "♪ Raise your flagons high! ♪"],
          greeting: "Mind the lute-pegs while I tune this silver string! Half my best verses come from listening to weary travelers brag beside Bram's chimney.",
          options: [
            { label: "Ask for a ballad of the frontier.", reply: "Folks still hum the Lay of the Whispering Barrows when autumn mist settles over Thornwood—and every tavern in Crown Reach knows the chorus of Saltfang Cove!" },
            { label: "Ask who brings the best stories.", reply: "Runescribe Tovin brings cipher-riddles, Fisherwoman Mara spins tales of reef-beasts, and even silent watchmen loosen their tongues after one warm cider." }
          ],
          action: { type: "tavern", mode: "ambient", speaker: "Minstrel Lyra" }
        }
      ],
      // 9 distinct table seats shuffled every visit so Quest Patrons, Travelers & random visitors sit around the room!
      tableSeats: [
        { x: 4, y: 7 },
        { x: 4, y: 9 },
        { x: 8, y: 6 },
        { x: 11, y: 7 },
        { x: 11, y: 9 },
        { x: 13, y: 6 },
        { x: 6, y: 8 },
        { x: 15, y: 7 },
        { x: 2, y: 6 }
      ],
      // Consistent Waitress strolling between bar and tables
      wanderers: [
        { name: "Tavern Waitress", gender: "female", fixedPortrait: true, icon: "🍻", tokenImg: "images/tokens/halfling_bard.png", color: "#b45309", stops: [{ x: 5, y: 5 }, { x: 8, y: 5 }, { x: 12, y: 6 }, { x: 11, y: 8 }, { x: 4, y: 8 }], barks: ["Hot ale coming through!", "Another round?", "Fresh from the keg!"] }
      ]
    },

    market: {
      id: "market",
      name: "Oakhaven Market Courtyard",
      icon: "⚖️",
      customBgImg: "images/interiors/town_market.jpg",
      bgImg: "images/interiors/town_market.jpg",
      floorStyle: "cobble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "##.#####..####...#",
        "##.#####..####...#",
        "##.#####..####...#",
        "##.#####..####...#",
        "#................#",
        "#....##......#####",
        "#....##......#####",
        "#..###.......#####",
        "#..###...........#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "stall", x: 3, y: 1, w: 5, h: 4, awning: "#b91c1c", stripe: "#fef3c7", label: "IRONCLAD ARMORY", icon: "⚔️" },
        { type: "stall", x: 10, y: 1, w: 4, h: 4, awning: "#047857", stripe: "#d1fae5", label: "BRAMBLE'S APOTHECARY", icon: "🧪" },
        { type: "stall", x: 13, y: 6, w: 4, h: 3, awning: "#6d28d9", stripe: "#ede9fe", label: "STARWEAVER'S CURIOS", icon: "🔮" }
      ],
      npcs: [
        {
          id: "npc_borin",
          name: "Master Smith Borin",
          role: "Ironclad Armory",
          icon: "⚒️",
          tokenImg: "images/tokens/dwarf_warrior.png",
          color: "#dc2626",
          accent: "#fca5a5",
          waypoints: [{ x: 4, y: 5 }, { x: 5, y: 5 }, { x: 6, y: 5 }, { x: 7, y: 5 }],
          barks: ["Fine steel, forged in Oakhaven!", "Need armor that holds?", "Step up to the armory!"],
          action: { type: "market", shop: "armory" }
        },
        {
          id: "npc_miri",
          name: "Herbalist Miri Bramble",
          role: "Bramble's Apothecary",
          icon: "🧪",
          tokenImg: "images/tokens/halfling_druid.png",
          color: "#059669",
          accent: "#6ee7b7",
          waypoints: [{ x: 10, y: 5 }, { x: 11, y: 5 }, { x: 12, y: 5 }, { x: 13, y: 5 }],
          barks: ["Fresh draughts & antidotes!", "Don't leave town without potions!", "Wild Thornwood herbs just arrived!"],
          action: { type: "market", shop: "apothecary" }
        },
        {
          id: "npc_orin",
          name: "Arcanist Orin Starweaver",
          role: "Starweaver's Curios",
          icon: "🔮",
          tokenImg: "images/tokens/elf_arcanist.png",
          color: "#7c3aed",
          accent: "#c4b5fd",
          waypoints: [{ x: 12, y: 6 }, { x: 12, y: 7 }, { x: 12, y: 8 }, { x: 12, y: 5 }],
          barks: ["Relics of fallen spires!", "Careful—that amulet hums!", "Rare arcane curiosities!"],
          action: { type: "market", shop: "curios" }
        }
      ],
      wanderers: [
        { name: "Town Baker", gender: "female", icon: "🥖", tokenImg: "images/tokens/villagers/villager_01.png", color: "#a16207", stops: [{ x: 3, y: 5 }, { x: 11, y: 5 }, { x: 8, y: 8 }, { x: 10, y: 7 }], barks: ["Two health draughts, please!", "Fine blade there, Borin!", "What a lively morning!"] },
        { name: "Caravan Guard", gender: "male", icon: "🛡️", tokenImg: "images/tokens/half_orc_warrior.png", color: "#475569", stops: [{ x: 8, y: 5 }, { x: 10, y: 6 }, { x: 9, y: 9 }, { x: 2, y: 7 }], barks: ["Need a tougher shield.", "Heard wolves on the trail.", "Got any alchemist bombs?"] },
        { name: "Village Herbalist", gender: "female", icon: "🌿", tokenImg: "images/tokens/piney_druid.png", color: "#15803d", stops: [{ x: 11, y: 5 }, { x: 10, y: 8 }, { x: 7, y: 6 }, { x: 7, y: 9 }], barks: ["Lovely glowcap spores!", "Any moonstone trinkets?", "Good day, Miri!"] },
        { name: "Young Scribe", gender: "female", icon: "📜", tokenImg: "images/tokens/erina_arcanist.png", color: "#1d4ed8", stops: [{ x: 11, y: 7 }, { x: 4, y: 6 }, { x: 8, y: 3 }, { x: 6, y: 9 }], barks: ["Fascinating rune-work!", "Are those from the Spire?", "Just browsing today!"] }
      ]
    },

    forge: {
      id: "forge",
      name: "Forge & Arcane Workbench",
      icon: "⚒️",
      customBgImg: "images/interiors/town_forge.jpg",
      bgImg: "images/interiors/town_forge.jpg",
      floorStyle: "stone",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#...###....####..#",
        "#...###....####..#",
        "#...###....####..#",
        "#.....##........##",
        "#.....##........##",
        "#...##..........##",
        "#...............##",
        "#...............##",
        "#...............##",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "anvil", x: 4, y: 6, w: 2, h: 1, label: "FORGE ANVIL" },
        { type: "workbench", x: 11, y: 1, w: 4, h: 3, label: "ARCANE BENCH" }
      ],
      npcs: [
        {
          id: "npc_forgemaster",
          name: "Master Artificer Haldor",
          role: "Forge Weapons & Armor",
          icon: "⚒️",
          tokenImg: "images/tokens/midgard_dwarf_paladin.png",
          color: "#ea580c",
          accent: "#fed7aa",
          waypoints: [{ x: 3, y: 4 }, { x: 4, y: 5 }, { x: 3, y: 6 }, { x: 5, y: 7 }],
          barks: ["Bring me iron & schematics!", "The coals are white-hot!", "Let's forge a legend!"],
          action: { type: "forge", cat: "all" }
        },
        {
          id: "npc_enchanter",
          name: "Runesmith Elara",
          role: "Arcane Workbench & Alchemy",
          icon: "✨",
          tokenImg: "images/tokens/midgard_elf_arcanist.png",
          color: "#2563eb",
          accent: "#93c5fd",
          waypoints: [{ x: 11, y: 4 }, { x: 12, y: 4 }, { x: 13, y: 4 }, { x: 14, y: 5 }],
          barks: ["Runed shards ready to bind!", "Brew potions & arcane relics!", "Mind the glowing runes!"],
          action: { type: "forge", cat: "consumable" }
        }
      ],
      wanderers: [
        { name: "Forge Apprentice", gender: "male", fixedPortrait: true, icon: "🔥", tokenImg: "images/tokens/dwarf_barbarian.png", color: "#9a3412", stops: [{ x: 7, y: 6 }, { x: 9, y: 4 }, { x: 10, y: 7 }, { x: 8, y: 9 }], barks: ["Hauling fresh iron ore!", "Pumping the bellows!", "Watch the sparks!"] }
      ]
    },

    guild: {
      id: "guild",
      name: "Adventurer's Guildhall",
      icon: "⚔️",
      customBgImg: "images/interiors/town_guild.jpg",
      bgImg: "images/interiors/town_guild.jpg",
      floorStyle: "timber",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#...........######",
        "###....####.....##",
        "###....####.....##",
        "###...#....#....##",
        "###...........####",
        "###...........####",
        "###...#....#....##",
        "###.............##",
        "###.............##",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "table", x: 7, y: 2, w: 4, h: 2, label: "WAR TABLE" },
        { type: "bookshelf", x: 14, y: 5, w: 2, h: 2, label: "ARCANE ARCHIVE" },
        { type: "dummy", x: 1, y: 2, w: 2, h: 6, label: "TRAINING YARD" }
      ],
      npcs: [
        {
          id: "npc_guild_stats",
          name: "Master-at-Arms Varek",
          role: "Attribute Training",
          icon: "⚔️",
          tokenImg: "images/tokens/human_warrior.png",
          color: "#b91c1c",
          accent: "#fca5a5",
          waypoints: [{ x: 3, y: 4 }, { x: 4, y: 5 }, { x: 3, y: 6 }, { x: 4, y: 7 }],
          barks: ["Sharpen your Might and Agility!", "Discipline wins every duel.", "Ready for attribute drills?"],
          action: { type: "guild", focus: "stats" }
        },
        {
          id: "npc_guild_skills",
          name: "Ranger-Captain Thorne",
          role: "Skill Mastery",
          icon: "🏹",
          tokenImg: "images/tokens/catfolk_ranger.png",
          color: "#15803d",
          accent: "#86efac",
          waypoints: [{ x: 7, y: 4 }, { x: 8, y: 4 }, { x: 9, y: 4 }, { x: 10, y: 4 }],
          barks: ["Master Stealth, Traps, or Survival!", "Sharp instincts keep you alive.", "Let's hone your fieldcraft!"],
          action: { type: "guild", focus: "skills" }
        },
        {
          id: "npc_guild_spells",
          name: "Archivist Seraphina",
          role: "Arcane Spell Study",
          icon: "📖",
          tokenImg: "images/tokens/elf_theurge.png",
          color: "#4f46e5",
          accent: "#c7d2fe",
          waypoints: [{ x: 13, y: 4 }, { x: 13, y: 5 }, { x: 13, y: 6 }, { x: 13, y: 7 }],
          barks: ["Study new combat incantations!", "New scrolls to decipher?", "Knowledge is the sharpest blade."],
          action: { type: "guild", focus: "spells" }
        }
      ],
      wanderers: [
        { name: "Guild Squire", gender: "male", fixedPortrait: true, icon: "🛡️", tokenImg: "images/tokens/human_monk.png", color: "#64748b", stops: [{ x: 5, y: 8 }, { x: 8, y: 8 }, { x: 12, y: 8 }, { x: 8, y: 6 }], barks: ["Polishing the shields!", "Hoping to earn my crest!", "Guildmaster is watching!"] }
      ]
    },

    stash: {
      id: "stash",
      name: "Oakhaven Vault",
      icon: "🔐",
      customBgImg: "images/interiors/town_stash.jpg",
      bgImg: "images/interiors/town_stash.jpg",
      floorStyle: "marble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "#####..####..#####",
        "#####..####..#####",
        "#................#",
        "##################",
        "##################",
        "#................#",
        "#................#",
        "#.##..#....#..##.#",
        "#................#",
        "#................#",
        "########EE########"
      ],
      props: [
        { type: "bar", x: 3, y: 4, w: 12, h: 2, label: "VAULT TELLER COUNTER" }
      ],
      npcs: [
        {
          id: "npc_steward",
          name: "Vault Steward Gareth",
          role: "Gold Vault & Stash Tabs",
          icon: "🔐",
          tokenImg: "images/tokens/dwarf_cleric.png",
          color: "#059669",
          accent: "#6ee7b7",
          behindCounter: true,
          interactRange: 3.8,
          interactTile: { x: 8, y: 6 },
          waypoints: [{ x: 7, y: 3 }, { x: 8, y: 3 }, { x: 9, y: 3 }, { x: 10, y: 3 }],
          barks: ["Your treasures are secure.", "Deposit gold before venturing out!", "Unlock extra stash tabs anytime."],
          action: { type: "stash" }
        }
      ],
      wanderers: [
        { name: "Vault Guard", gender: "male", fixedPortrait: true, icon: "🛡️", tokenImg: "images/tokens/gearforged_paladin.png", color: "#334155", stops: [{ x: 5, y: 6 }, { x: 5, y: 9 }, { x: 12, y: 9 }, { x: 12, y: 6 }], barks: ["All seals intact.", "Move along, citizen.", "Ironclad security."] }
      ]
    },

    temple: {
      id: "temple",
      name: "Temple of the Dawn",
      icon: "☀️",
      customBgImg: "images/interiors/town_temple.jpg",
      bgImg: "images/interiors/town_temple.jpg",
      floorStyle: "sanctuary",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "##################",
        "####..........####",
        "##..............##",
        "##.##.#....#.##.##",
        "##.##...##...##.##",
        "##.##...##...##.##",
        "##.##.#....#.##.##",
        "##..............##",
        "####..........####",
        "########..########",
        "########EE########"
      ],
      props: [
        { type: "altar", x: 7, y: 1, w: 4, h: 1, label: "ALTAR OF DAWN" }
      ],
      npcs: [
        {
          id: "npc_cleric",
          name: "High Cleric Aurelia",
          role: "Healing & Dawn Blessings",
          icon: "☀️",
          tokenImg: "images/tokens/kariv_human_cleric.jpg",
          color: "#eab308",
          accent: "#fef08a",
          waypoints: [{ x: 8, y: 3 }, { x: 9, y: 3 }, { x: 7, y: 3 }, { x: 10, y: 3 }],
          barks: ["May the Dawn mend your wounds.", "Seek a blessing before battle.", "Peace be upon you, traveler."],
          action: { type: "temple" }
        }
      ],
      wanderers: [
        { name: "Dawn Acolyte", gender: "female", fixedPortrait: true, icon: "🕯️", tokenImg: "images/tokens/southlands_elf_cleric.png", color: "#ca8a04", stops: [{ x: 5, y: 3 }, { x: 5, y: 8 }, { x: 12, y: 8 }, { x: 12, y: 3 }], barks: ["Lighting the morning tapers.", "Dawn's light guides us.", "Blessings on your journey."] }
      ]
    },

    square: {
      id: "square",
      name: "Town Square & World Map",
      icon: "🗺️",
      customBgImg: "images/interiors/town_square.jpg",
      bgImg: "images/interiors/town_square.jpg",
      floorStyle: "cobble",
      spawn: { x: 8, y: 10 },
      grid: [
        "##################",
        "##.....####.....##",
        "##.....####.....##",
        "##..............##",
        "##.....####.....##",
        "####...####.....##",
        "####...####.....##",
        "####...####.....##",
        "##..............##",
        "##..............##",
        "##..............##",
        "########EE########"
      ],
      props: [
        { type: "board", x: 7, y: 1, w: 4, h: 2, label: "OAKHAVEN WORLD MAP" },
        { type: "oak", x: 7, y: 4, w: 4, h: 4, label: "GREAT OAK" }
      ],
      npcs: [
        {
          id: "npc_questboard",
          name: "Oakhaven World Map",
          role: "Charted Frontier & Landmarks",
          icon: "🗺️",
          color: "#d97706",
          accent: "#fde68a",
          waypoints: [{ x: 8, y: 3 }],
          barks: ["Study the charted frontier!", "Check your Hero Journal for rumors!"],
          action: { type: "square" }
        },
        {
          id: "npc_crier",
          name: "Town Crier Aldous",
          role: "Town News & Leads",
          icon: "📣",
          tokenImg: "images/tokens/halfling_bard.png",
          color: "#2563eb",
          accent: "#bfdbfe",
          waypoints: [{ x: 6, y: 3 }, { x: 11, y: 3 }, { x: 11, y: 8 }, { x: 6, y: 8 }],
          barks: ["Hear ye! New quests posted!", "Visit the Tavern for rumors!", "Oakhaven stands strong!"],
          action: { type: "square" }
        }
      ],
      wanderers: [
        { name: "Townsfolk", gender: "male", icon: "🧑", tokenImg: "images/tokens/human_rogue.png", color: "#57534e", stops: [{ x: 4, y: 3 }, { x: 13, y: 3 }, { x: 13, y: 8 }, { x: 5, y: 8 }], barks: ["Fine shade under the Oak.", "Did you see the new bounty?", "Good morning!"] },
        { name: "Watchman", gender: "male", fixedPortrait: true, icon: "⚔️", tokenImg: "images/tokens/human_paladin.png", color: "#475569", stops: [{ x: 5, y: 5 }, { x: 13, y: 5 }, { x: 10, y: 9 }, { x: 7, y: 9 }], barks: ["All quiet on the Square.", "Keep your blade sharp.", "Greetings, adventurer."] }
      ]
    },

    outskirts: {
      id: "outskirts",
      name: "Oakhaven Outskirts Trailhead",
      icon: "🧭",
      isOutskirts: true,
      nodeType: "trailhead",
      nortariaBiome: "emerald_heartland",
      zoneId: "thornwood",
      customBgImg: "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v1.jpg",
      bgImg: "images/interiors/nortaria/trails/emerald_heartland_crossroads_4way_v1.jpg",
      floorStyle: "grass",
      spawn: { x: 8, y: 10 },
      spawnsByDir: { south: { x: 8, y: 9 }, north: { x: 8, y: 2 }, west: { x: 2, y: 5 }, east: { x: 15, y: 5 } },
      grid: [
        "#######....#######",
        "#######....#######",
        "##..............##",
        "##..............##",
        "..................",
        "..................",
        "..................",
        "##..............##",
        "##..............##",
        "##..............##",
        "#######....#######",
        "#######EEEE#######"
      ],
      props: [],
      npcs: [],
      wanderers: [],
      triggerZones: []
    }
  };

  const NORTARIA_DEFAULT_SPOTS = {
    west: { x1: 0, y1: 4, x2: 1, y2: 6, walkTo: { x: 0, y: 5 }, spawn: { x: 2, y: 5 } },
    east: { x1: 16, y1: 4, x2: 17, y2: 6, walkTo: { x: 17, y: 5 }, spawn: { x: 15, y: 5 } },
    north: { x1: 7, y1: 0, x2: 10, y2: 1, walkTo: { x: 8, y: 0 }, spawn: { x: 8, y: 2 } },
    south: { x1: 7, y1: 10, x2: 10, y2: 11, walkTo: { x: 8, y: 11 }, spawn: { x: 8, y: 9 } }
  };
  function nortariaExitSpot(node, dir) {
    return (node.exitSpots && node.exitSpots[dir]) || NORTARIA_DEFAULT_SPOTS[dir];
  }

  function makeNortariaOutskirtsGrid(node) {
    const exits = node.exits || {};
    const hasNorth = !!exits.north;
    const hasSouth = !!exits.south && exits.south.targetId !== "oakhaven";
    const isTrailhead = node.id === "outskirts";
    const isDeadEnd = !node.district && !node.isQuestEntrance && Object.keys(exits).length === 1;
    const hasWest = !!exits.west;
    const hasEast = !!exits.east;
    const rows = [];
    for (let y = 0; y < ROWS; y++) {
      let row = "";
      for (let x = 0; x < COLS; x++) {
        if (y >= 2 && y <= 9 && x >= 2 && x <= 15) {
          // Keep characters off sheer frame borders on dead-ends; keep trails/bends/entrances open for off-path exploration.
          if (isDeadEnd && ((hasEast && (x < 4 || y < 3 || y > 8)) ||
              (hasSouth && (y < 4 || x < 3 || x > 14)) ||
              (hasNorth && (y > 8 || x < 3 || x > 14)))) {
            row += "#";
            continue;
          }
          if (node.district) {
            const plaza = y >= 4 && y <= 7;
            const avenue = (x === 8 || x === 9) && (y < 4 ? hasNorth : hasSouth);
            row += plaza || avenue ? "." : "#";
            continue;
          }
          if (node.id === "poi_emberton" && x >= 8 && x <= 9 && y >= 4 && y <= 6) {
            row += "#";
            continue;
          }
          row += ".";
          continue;
        }
        if (isTrailhead && y === 11 && x >= 7 && x <= 10) {
          row += "E";
          continue;
        }
        if (isTrailhead && y === 10 && x >= 7 && x <= 10) {
          row += ".";
          continue;
        }
        const inSpot = (dir) => {
          const s = nortariaExitSpot(node, dir);
          return x >= s.x1 && x <= s.x2 && y >= s.y1 && y <= s.y2;
        };
        if ((hasNorth && inSpot("north")) || (hasSouth && inSpot("south")) || (hasWest && inSpot("west")) || (hasEast && inSpot("east"))) {
          row += ".";
          continue;
        }
        row += "#";
      }
      rows.push(row);
    }
    return rows;
  }

  function buildNortariaTriggerZones(node) {
    const exits = node.exits || {};
    const zones = [];
    const zoneId = node.legacyEncounterBiome || "thornwood";
    if (exits.west) {
      zones.push({
        id: "tr_west",
        dir: "west",
        label: `⬅️ ${exits.west.destLabel || "West Road"}`,
        undiscoveredLabel: exits.west.undiscoveredLabel ? `⬅️ ${exits.west.undiscoveredLabel}` : null,
        isQuestEntranceSpur: !!exits.west.isQuestEntranceSpur,
        destLocId: exits.west.destLocId || null,
        x1: nortariaExitSpot(node, "west").x1, y1: nortariaExitSpot(node, "west").y1, x2: nortariaExitSpot(node, "west").x2, y2: nortariaExitSpot(node, "west").y2,
        walkTo: nortariaExitSpot(node, "west").walkTo,
        spawnDir: exits.west.toDir || "east",
        zoneId,
        nortariaBiome: node.biome,
        targetId: exits.west.targetId
      });
    }
    if (exits.east) {
      zones.push({
        id: "tr_east",
        dir: "east",
        label: `➡️ ${exits.east.destLabel || "East Road"}`,
        undiscoveredLabel: exits.east.undiscoveredLabel ? `➡️ ${exits.east.undiscoveredLabel}` : null,
        isQuestEntranceSpur: !!exits.east.isQuestEntranceSpur,
        destLocId: exits.east.destLocId || null,
        x1: nortariaExitSpot(node, "east").x1, y1: nortariaExitSpot(node, "east").y1, x2: nortariaExitSpot(node, "east").x2, y2: nortariaExitSpot(node, "east").y2,
        walkTo: nortariaExitSpot(node, "east").walkTo,
        spawnDir: exits.east.toDir || "west",
        zoneId,
        nortariaBiome: node.biome,
        targetId: exits.east.targetId
      });
    }
    if (exits.north) {
      zones.push({
        id: "tr_north",
        dir: "north",
        label: `⬆️ ${exits.north.destLabel || "North Road"}`,
        undiscoveredLabel: exits.north.undiscoveredLabel ? `⬆️ ${exits.north.undiscoveredLabel}` : null,
        isQuestEntranceSpur: !!exits.north.isQuestEntranceSpur,
        destLocId: exits.north.destLocId || null,
        x1: nortariaExitSpot(node, "north").x1, y1: nortariaExitSpot(node, "north").y1, x2: nortariaExitSpot(node, "north").x2, y2: nortariaExitSpot(node, "north").y2,
        walkTo: nortariaExitSpot(node, "north").walkTo,
        spawnDir: exits.north.toDir || "south",
        zoneId,
        nortariaBiome: node.biome,
        targetId: exits.north.targetId
      });
    }
    if (exits.south && exits.south.targetId !== "oakhaven") {
      zones.push({
        id: "tr_south",
        dir: "south",
        label: `⬇️ ${exits.south.destLabel || "South Road"}`,
        undiscoveredLabel: exits.south.undiscoveredLabel ? `⬇️ ${exits.south.undiscoveredLabel}` : null,
        isQuestEntranceSpur: !!exits.south.isQuestEntranceSpur,
        destLocId: exits.south.destLocId || null,
        x1: nortariaExitSpot(node, "south").x1, y1: nortariaExitSpot(node, "south").y1, x2: nortariaExitSpot(node, "south").x2, y2: nortariaExitSpot(node, "south").y2,
        walkTo: nortariaExitSpot(node, "south").walkTo,
        spawnDir: exits.south.toDir || "north",
        zoneId,
        nortariaBiome: node.biome,
        targetId: exits.south.targetId
      });
    }
    return zones;
  }

  let nortariaInteriorsRegistered = false;
  function registerNortariaGraphInteriors() {
    const graphNodes = global.OAKHAVEN?.worldMap?.GRAPH_NODES || global.OAKHAVEN?.NORTARIA_WORLD_GRAPH?.nodes;
    if (!graphNodes) return false;
    Object.values(graphNodes).forEach((rawNode) => {
      if (!rawNode || !rawNode.id || rawNode.id === "oakhaven") return;
      const art = global.OAKHAVEN.NortariaLayouts.layout(rawNode);
      const node = { ...rawNode, exitSpots: art.exitSpots, bend: art.bend, centeredRoad: art.centeredRoad };
      const isSwamp = node.biome === "shadowfen";
      const isGrass = node.biome === "emerald_heartland" || node.biome === "sylvan_canopy";
      INTERIOR_DEFS[node.id] = {
        id: node.id,
        name: node.name,
        icon: node.icon || "🗺️",
        isOutskirts: true,
        nodeType: node.nodeType,
        graphNode: rawNode,
        isApproach: !!rawNode.approach,
        isQuestEntrance: !!node.isQuestEntrance,
        questId: node.questId || null,
        fxTheme: node.fxTheme || null,
        parentLocId: node.parentLocId || null,
        nortariaBiome: node.biome,
        zoneId: node.legacyEncounterBiome || "thornwood",
        isSettlement: !!node.isSettlement,
        customBgImg: art.frames[0]?.src || art.road,
        frames: art.frames,
        bgImg: node.fallbackImg || node.img,
        floorStyle: isGrass ? "grass" : (isSwamp ? "stone" : "stone"),
        spawn: node.id === "outskirts" ? { x: 8, y: 10 } : (node.isQuestEntrance ? { x: 9, y: 9 } : (art.bend || { x: node.id === "poi_emberton" ? 7 : 8, y: 5 })),
        spawnsByDir: {
          south: nortariaExitSpot(node, "south").spawn,
          north: nortariaExitSpot(node, "north").spawn,
          west: nortariaExitSpot(node, "west").spawn,
          east: nortariaExitSpot(node, "east").spawn
        },
        grid: makeNortariaOutskirtsGrid(node),
        props: [],
        npcs: [],
        wanderers: [],
        encounterRoadBend: art.bend || null,
        triggerZones: buildNortariaTriggerZones(node),
        sceneZones: Array.isArray(node.sceneZones) ? node.sceneZones : []
      };
      if (node.district) global.OAKHAVEN.settlementRooms.register(node, INTERIOR_DEFS);
    });
    registerMassiveWildernessInteriors();
    nortariaInteriorsRegistered = true;
    return true;
  }

  function registerMassiveWildernessInteriors() {
    const mw = global.OAKHAVEN?.MASSIVE_WILDERNESS;
    if (!mw || !Array.isArray(mw.CLUSTERS)) return 0;
    let count = 0;
    mw.CLUSTERS.forEach((cluster) => {
      Object.entries(cluster.quads || {}).forEach(([qKey, q]) => {
        if (!q || !q.id) return;
        const exits = q.exits || {};
        const pseudoNode = {
          id: q.id,
          name: q.name,
          biome: cluster.biome,
          legacyEncounterBiome: cluster.legacyEncounterBiome || "thornwood",
          exits,
          exitSpots: q.exitSpots || {},
          isMassiveWilderness: true
        };
        const tzs = buildNortariaTriggerZones(pseudoNode).map((tz) => {
          const exDef = exits[tz.dir];
          tz.landing = !!q.exitSpots?.[tz.dir]?.landing;
          if (exDef?.external) {
            tz.isMassiveExternalExit = true;
            tz.externalRole = exDef.role || "exitB";
          }
          return tz;
        });
        INTERIOR_DEFS[q.id] = {
          id: q.id,
          name: q.name,
          icon: cluster.icon || "🗺️",
          isOutskirts: true,
          isMassiveWilderness: true,
          massiveClusterId: cluster.id,
          massiveQuadKey: qKey,
          nodeType: "massive",
          nortariaBiome: cluster.biome,
          zoneId: cluster.legacyEncounterBiome || "thornwood",
          fxTheme: cluster.fxTheme || "forest",
          isSettlement: false,
          customBgImg: q.img,
          frames: [{ src: q.img }],
          bgImg: q.img,
          floorStyle: cluster.biome === "emerald_heartland" ? "grass" : "stone",
          spawn: q.spawn || { x: 8, y: 5 },
          spawnsByDir: {
            south: nortariaExitSpot(pseudoNode, "south").spawn,
            north: nortariaExitSpot(pseudoNode, "north").spawn,
            west: nortariaExitSpot(pseudoNode, "west").spawn,
            east: nortariaExitSpot(pseudoNode, "east").spawn
          },
          grid: makeNortariaOutskirtsGrid(pseudoNode),
          props: [],
          npcs: [],
          wanderers: [],
          triggerZones: tzs,
          sceneZones: []
        };
        count++;
      });
    });
    return count;
  }
  registerNortariaGraphInteriors();
  INTERIOR_DEFS.market = global.OAKHAVEN.SettlementMarkets.room(INTERIOR_DEFS.market,global.OAKHAVEN.SettlementMarkets.location("oakhaven_village"));

  const Interiors = {
    COLS,
    ROWS,
    active: false,
    locationId: null,
    def: null,
    hero: { x: 8, y: 10, rx: 8, ry: 10, speech: "", speechUntil: 0, speechVariant: "hero" },
    walkQueue: [],
    walkTimer: null,
    targetNpcId: null,
    targetWanderer: null,
    targetQuestSpot: null,
    lastInteractedNpcId: null,
    hoverNpcId: null,
    hoverWanderer: null,
    hoverTriggerId: null,
    exitLightUntil: 0,
    _exitGlowAlpha: {},
    npcs: [],
    wanderers: [],
    partyFollowers: [],
    exploringCompIds: new Set(),
    nextPerceptionClueTs: 0,
    dialogueQueue: null,
    heroTrail: [],
    lastInnVisitorIds: [],
    lastTickTs: 0,
    hooks: null,

    resetPerceptionClueTimer(now = performance.now()) {
      this.nextPerceptionClueTs = now + 100000 + Math.random() * 100000;
    },

    cancelDialogueSequence() {
      this.dialogueQueue = null;
      if (this.hero) {
        this.hero.speech = "";
        this.hero.speechUntil = 0;
        this.hero.speechVariant = "hero";
      }
      if (Array.isArray(this.partyFollowers)) {
        for (const f of this.partyFollowers) {
          if (!f) continue;
          f.speech = "";
          f.speechUntil = 0;
        }
      }
    },

    playDialogueSequence(lines, opts = {}) {
      this.cancelDialogueSequence();
      if (!Array.isArray(lines) || !lines.length) return;
      const now = performance.now();
      this.dialogueQueue = {
        lines: lines.filter(l => l && l.text).slice(),
        idx: 0,
        nextAt: now + (opts.initialDelayMs ?? 650),
        currentUntil: 0,
        onDone: typeof opts.onDone === "function" ? opts.onDone : null
      };
      if (!this.dialogueQueue.lines.length) this.dialogueQueue = null;
    },

    updateDialogueSequence(ts) {
      const dq = this.dialogueQueue;
      if (!dq) return;
      if (!this.active || global.OAKHAVEN?.CampRest?.isActive?.() || this.activeRandomEncounter?.phase === "animating") {
        this.cancelDialogueSequence();
        return;
      }
      if (dq.idx >= dq.lines.length) {
        if (ts >= (dq.currentUntil || 0)) {
          const doneCb = dq.onDone;
          this.dialogueQueue = null;
          if (doneCb) doneCb();
        }
        return;
      }
      if (ts < dq.nextAt) return;

      // Clear any lingering bubble from the previous speaker so dialogue reads one beat at a time
      if (this.hero) {
        this.hero.speech = "";
        this.hero.speechUntil = 0;
      }
      for (const f of (this.partyFollowers || [])) {
        if (!f) continue;
        f.speech = "";
        f.speechUntil = 0;
      }

      const line = dq.lines[dq.idx++];
      const dur = Math.max(3000, Math.min(5200, 1900 + String(line.text || "").length * 42));
      const targetFollower = line.speakerId && line.speakerId !== "hero"
        ? (this.partyFollowers || []).find(f => f && !f.downed && f.id === line.speakerId)
        : null;

      if (targetFollower) {
        targetFollower.speech = line.text;
        targetFollower.speechUntil = ts + dur;
      } else {
        this.hero.speech = line.text;
        this.hero.speechUntil = ts + dur;
        this.hero.speechVariant = (!line.speakerId || line.speakerId === "hero") ? "hero" : "party";
      }
      dq.currentUntil = ts + dur;
      dq.nextAt = ts + dur + 340;
    },

    revealExitsWithLight(durationMs = 2400) {
      this.exitLightUntil = performance.now() + durationMs;
    },

    snapWalkableTile(x, y) {
      const gx = Math.max(1, Math.min(COLS - 2, Math.round(x)));
      const gy = Math.max(1, Math.min(ROWS - 2, Math.round(y)));
      if (this.isWalkable(gx, gy)) return { x: gx, y: gy };
      let best = null, bestD = Infinity;
      // Old saves and quest markers may now lie well beyond the edge of a cliff.
      const radius = this.def?.isOutskirts ? Math.max(COLS, ROWS) : 4;
      for (let r = 1; r <= radius && r <= bestD; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const cx = gx + dx, cy = gy + dy;
            if (cx >= 1 && cx <= COLS - 2 && cy >= 1 && cy <= ROWS - 2 && this.isWalkable(cx, cy)) {
              const d = Math.hypot(dx, dy);
              if (d < bestD) { bestD = d; best = { x: cx, y: cy }; }
            }
          }
        }
      }
      return best || { x: this.hero.x, y: this.hero.y };
    },

    getActiveQuestSpots() {
      if (!this.active || !this.def || !this.hooks?.getMapQuestSpots) return [];
      const raw = this.hooks.getMapQuestSpots(this.locationId) || [];
      return raw.map((sp) => {
        const pt = this.snapWalkableTile(sp.x ?? 9, sp.y ?? 3);
        return { ...sp, x: pt.x, y: pt.y };
      });
    },

    getTriggerZoneLabel(tz) {
      if (!tz) return "Trail";
      if (tz.isQuestEntranceSpur && tz.undiscoveredLabel && this.hooks?.isWorldTileDiscovered && !this.hooks.isWorldTileDiscovered(tz.targetId)) {
        return tz.undiscoveredLabel;
      }
      return tz.label || "Trail";
    },

    init(hooks) {
      this.hooks = hooks || {};
      if (!nortariaInteriorsRegistered) registerNortariaGraphInteriors();
    },

    isInn() { return (this.def?.service || this.locationId) === "tavern"; },

    // Resets the cached Inn visitors & table seating (called ONLY on Inn Rest or Quest Completion)
    resetTavernCrowd() {
      if (this.currentInnLayout?.visitorIds?.length) {
        this.lastInnVisitorIds = this.currentInnLayout.visitorIds.slice();
      }
      this.currentInnLayout = null;
      if (this.active && this.isInn()) {
        this.refreshTavernPatrons(true);
      }
    },

    // Spawns live Quest-Giver Patron(s) + 2 Inn Visitors.
    // Keeps the exact same visitors & table seats until forceRotate=true (Inn Rest or Quest Completion)!
    refreshTavernPatrons(forceRotate = false, entering = false) {
      if (!this.active || !this.isInn() || !this.def) return;
      // Keep consistent house staff: Innkeeper Bram, Waitress Mira & Minstrel Lyra
      this.npcs = this.npcs.filter(n => !String(n.id).startsWith("patron_") && !String(n.id).startsWith("vis_") && !String(n.id).startsWith("trav_"));

      const now = performance.now();
      const baseSeats = this.def.tableSeats || [{ x: 4, y: 8 }, { x: 8, y: 8 }, { x: 12, y: 8 }];

      if (forceRotate || !this.currentInnLayout) {
        const prevSet = new Set(this.lastInnVisitorIds || []);
        let freshPool = INN_VISITOR_POOL.filter(v => !prevSet.has(v.id));
        if (freshPool.length < 2) freshPool = INN_VISITOR_POOL.slice();
        const picked = shuffleArray(freshPool).slice(0, 2);
        this.currentInnLayout = {
          seatOrder: shuffleArray(baseSeats),
          visitorIds: picked.map(v => v.id)
        };
        this.lastInnVisitorIds = this.currentInnLayout.visitorIds.slice();
      }

      const seats = this.currentInnLayout.seatOrder;
      let seatIdx = 0;

      // 1. Place live Quest-Giver Patron(s) at their assigned table seat(s)
      const patrons = this.hooks?.getTavernPatrons ? (this.hooks.getTavernPatrons() || []) : [];
      patrons.forEach(p => {
        if (seatIdx >= seats.length) return;
        const pos = seats[seatIdx++];
        this.npcs.push({
          id: `patron_${p.id}`,
          name: p.name,
          role: p.role || "Frontier Traveler",
          icon: p.icon || "🍺",
          color: "#64748b",
          accent: "#cbd5e1",
          x: pos.x,
          y: pos.y,
          waypoints: [{ x: pos.x, y: pos.y }],
          wpIdx: 0,
          speed: 0,
          pauseUntil: Infinity,
          speech: "",
          speechUntil: 0,
          barks: ["Cheers, traveler.", "Fine ale tonight.", "Pull up a stool if you're resting."],
          hasLead: false,
          action: { type: "tavern", mode: "patron", patronId: p.id }
        });
      });

      // 2. Place the current Inn's 2 visiting NPCs at their assigned table seats
      const pickedVisitors = (this.currentInnLayout.visitorIds || [])
        .map(id => INN_VISITOR_POOL.find(v => v.id === id))
        .filter(Boolean);

      pickedVisitors.forEach((v) => {
        if (seatIdx >= seats.length) return;
        const pos = seats[seatIdx++];
        this.npcs.push({
          ...v,
          x: pos.x,
          y: pos.y,
          waypoints: [{ x: pos.x, y: pos.y }],
          wpIdx: 0,
          speed: 0,
          pauseUntil: Infinity,
          speech: "",
          speechUntil: 0,
          hasLead: false,
          action: { type: "tavern", mode: "ambient", speaker: v.name }
        });
      });

      // 3. Place the Inn's visiting Travelers (NO visual highlight — talk to them or tip Bram 10 GP!)
      const travelers = this.hooks?.getTavernTravelers ? (this.hooks.getTavernTravelers() || []) : [];
      travelers.forEach(tr => {
        if (seatIdx >= seats.length) return;
        const pos = seats[seatIdx++];
        if (tr.portraitSrc) getImg(tr.portraitSrc, tr.fallbackSrc);
        this.npcs.push({
          id: `trav_${tr.id}`,
          name: tr.name,
          role: `${tr.raceName} ${tr.className}`,
          icon: "🍺",
          tokenImg: tr.portraitSrc,
          fallbackImg: tr.fallbackSrc,
          color: "#64748b",
          accent: "#cbd5e1",
          x: pos.x,
          y: pos.y,
          waypoints: [{ x: pos.x, y: pos.y }],
          wpIdx: 0,
          speed: 0,
          pauseUntil: Infinity,
          speech: "",
          speechUntil: 0,
          barks: [tr.bark || "Pull up a stool, traveler."],
          hasLead: false,
          action: { type: "tavern", mode: "traveler", travelerId: tr.id }
        });
      });
      if (!entering) this.refreshCrowdPortraits();
    },

    refreshCrowdPortraits() {
      const streets = global.OAKHAVEN.Streets;
      if (!streets?.crowdPortraits) return;
      const crowd = [];
      const reserved = [this.hooks?.getHeroToken?.()?.src, ...this.partyFollowers.map(f => f.portraitSrc)];
      // A staff member or traveler can share a class portrait with the player.
      // Keep the original on the actor so it returns when the conflict clears.
      const reserve = actor => {
        if (!actor.tokenImg) return;
        actor.originalTokenImg ??= actor.tokenImg;
        actor.tokenImg = actor.originalTokenImg;
        if (actor.tokenImg.startsWith("images/tokens/") &&
            reserved.some(src => src?.split(/[?#]/)[0].endsWith(actor.tokenImg))) {
          crowd.push(actor);
        } else reserved.push(actor.tokenImg);
      };
      for (const actor of this.wanderers) {
        if (actor.fixedPortrait) reserve(actor);
        else crowd.push(actor);
      }
      for (const npc of this.npcs) {
        if (/^(vis_|patron_)/.test(npc.id)) crowd.push(npc);
        else reserve(npc);
      }
      if (!crowd.length) return;
      const day = global.OAKHAVEN.getWorldTime?.()?.day || 1;
      const ids = this.currentInnLayout?.visitorIds;
      const scene = this.locationId + (this.isInn() && ids ? "/" + ids.join("/") : "");
      const faces = streets.crowdPortraits(scene, day, crowd.length, reserved);
      crowd.forEach((actor, i) => {
        actor.tokenImg = faces[i];
        getImg(actor.tokenImg);
      });
    },

    findFollowerTile(preferredX, preferredY, occupiedSet) {
      const dist = (x, y) => Math.max(Math.abs(x - this.hero.x), Math.abs(y - this.hero.y));
      const valid = (x, y) => {
        const key = `${x},${y}`;
        if (x === this.hero.x && y === this.hero.y) return false;
        if (occupiedSet.has(key)) return false;
        return this.isWalkable(x, y);
      };
      if (preferredX != null && preferredY != null && dist(preferredX, preferredY) >= 1 && dist(preferredX, preferredY) <= 3 && valid(preferredX, preferredY)) {
        return { x: preferredX, y: preferredY };
      }
      // Search ring 1..3 around hero
      const candidates = [];
      for (let r = 1; r <= 3; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            const tx = this.hero.x + dx;
            const ty = this.hero.y + dy;
            const d = dist(tx, ty);
            if (d >= 1 && d <= 3 && valid(tx, ty)) {
              candidates.push({ x: tx, y: ty, d });
            }
          }
        }
      }
      if (candidates.length) {
        candidates.sort((a, b) => a.d - b.d);
        return { x: candidates[0].x, y: candidates[0].y };
      }
      return { x: this.hero.x, y: this.hero.y };
    },

    findFreeAdjacentTile(tx, ty, selfId) {
      const rx = Math.round(tx), ry = Math.round(ty);
      const taken = new Set([`${this.hero.x},${this.hero.y}`]);
      for (const f of (this.partyFollowers || [])) {
        if (!f || f.id === selfId) continue;
        taken.add(`${Math.round(f.destX ?? f.x)},${Math.round(f.destY ?? f.y)}`);
      }
      const candidates = [];
      for (let r = 1; r <= 2; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (dx === 0 && dy === 0) continue;
            const cx = rx + dx, cy = ry + dy;
            if (!this.isWalkable(cx, cy) || taken.has(`${cx},${cy}`)) continue;
            candidates.push({ x: cx, y: cy, d: Math.hypot(dx, dy) });
          }
        }
      }
      if (candidates.length) {
        candidates.sort((a, b) => a.d - b.d);
        return { x: candidates[0].x, y: candidates[0].y };
      }
      if (this.isWalkable(rx, ry)) return { x: rx, y: ry };
      return null;
    },

    findFreeApproachTileForNpc(npc, selfId) {
      if (!npc) return null;
      const taken = new Set([`${this.hero.x},${this.hero.y}`]);
      for (const f of (this.partyFollowers || [])) {
        if (!f || f.id === selfId) continue;
        taken.add(`${Math.round(f.destX ?? f.x)},${Math.round(f.destY ?? f.y)}`);
      }
      if (npc.interactTile && this.isWalkable(npc.interactTile.x, npc.interactTile.y)) {
        const ix = npc.interactTile.x, iy = npc.interactTile.y;
        if (!taken.has(`${ix},${iy}`)) return { x: ix, y: iy };
        return this.findFreeAdjacentTile(ix, iy, selfId) || { x: ix, y: iy };
      }
      return this.findFreeAdjacentTile(npc.x, npc.y, selfId) || this.findApproachTileForNpc(npc);
    },

    isOutskirtsMap() {
      return typeof this.locationId === "string" && this.locationId.startsWith("outskirts");
    },

    getHeroHeading() {
      const prev = this.heroTrail[0];
      if (!prev || (prev.x === this.hero.x && prev.y === this.hero.y)) {
        return { dirX: 0, dirY: 1 };
      }
      return {
        dirX: Math.sign(this.hero.x - prev.x),
        dirY: Math.sign(this.hero.y - prev.y)
      };
    },

    pickOrganicFollowerTile(f, dirX, dirY, occupied, anchor = this.hero) {
      const hx = anchor.x, hy = anchor.y;
      const sideX = -dirY, sideY = dirX;
      const slots = [
        { back: 1, side: -1 },
        { back: 1, side: 1 },
        { back: 2, side: -1 },
        { back: 2, side: 1 },
        { back: 2, side: 0 }
      ];
      const slot = slots[(f.slotIdx || 0) % slots.length];
      const prefX = hx - dirX * slot.back + sideX * slot.side;
      const prefY = hy - dirY * slot.back + sideY * slot.side;
      const directPathTo = (x, y) => {
        const path = this.findPath(hx, hy, x, y);
        if (!path.length) return 0;
        const direct = Math.abs(x - hx) + Math.abs(y - hy);
        return path.length <= direct + 2 ? 2 : 1;
      };

      if (!(prefX === hx && prefY === hy) && !occupied.has(`${prefX},${prefY}`) && this.isWalkable(prefX, prefY) && directPathTo(prefX, prefY) === 2) {
        return { x: prefX, y: prefY };
      }

      // Score each tile once. Stable sorting preserves the old inner-ring
      // tie break, preferring tiles on the same side of any fence/wall/river.
      const candidates = [];
      for (let r = 1; r <= 3; r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const x = hx + dx, y = hy + dy;
            if ((x === prefX && y === prefY) || occupied.has(`${x},${y}`)) continue;
            const score = Math.hypot(x - prefX, y - prefY)
              + Math.hypot(x - (f.x ?? hx), y - (f.y ?? hy)) * 0.14;
            candidates.push({ x, y, score });
          }
        }
      }
      candidates.sort((a,b) => a.score - b.score);
      let detourPick = null;
      for (const {x,y} of candidates) {
        if (!this.isWalkable(x,y)) continue;
        const reach = directPathTo(x,y);
        if (reach === 2) return { x, y };
        if (reach === 1 && !detourPick) detourPick = { x, y };
      }
      return detourPick || { x: hx, y: hy };
    },

    syncPartyFollowers() {
      if (!this.active || !this.def) {
        this.partyFollowers = [];
        return;
      }
      const party = this.hooks?.getPartyCompanions ? (this.hooks.getPartyCompanions() || []) : [];
      const isLiving = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      const { dirX, dirY } = this.getHeroHeading();
      const now = performance.now();
      const occupied = new Set([`${this.hero.x},${this.hero.y}`]);
      const baseMicro = [
        { ox: -0.05, oy: -0.03 },
        { ox: 0.05, oy: 0.03 },
        { ox: -0.06, oy: 0.04 },
        { ox: 0.06, oy: -0.04 },
        { ox: 0.0, oy: 0.05 }
      ];
      const next = [];
      party.forEach((comp, idx) => {
        if (!comp) return;
        const prev = this.partyFollowers.find(f => f.id === comp.id);
        const slotIdx = idx % 5;
        const micro = baseMicro[slotIdx];
        const ownerAnchor = (comp.isSummon && comp.ownerId && comp.ownerId !== "hero")
          ? (next.find(p => p.id === comp.ownerId) || this.hero)
          : this.hero;
        const seedF = prev ? { ...prev, slotIdx } : { x: ownerAnchor.x, y: ownerAnchor.y, slotIdx };
        const spot = (prev && isLiving && this.isWalkable(Math.round(prev.x), Math.round(prev.y)))
          ? { x: Math.round(prev.x), y: Math.round(prev.y) }
          : this.pickOrganicFollowerTile(seedF, dirX, dirY, occupied, ownerAnchor);
        occupied.add(`${spot.x},${spot.y}`);
        if (comp.portraitSrc) getImg(comp.portraitSrc, comp.fallbackSrc);
        if (prev && isLiving) {
          prev.name = comp.isSummon?comp.name:comp.name.split(" ")[0];prev.isSummon=!!comp.isSummon;
          prev.ownerId = comp.ownerId || "hero";
          prev.formId = comp.wildShapeFormId || null;
          prev.portraitSrc = comp.portraitSrc;
          prev.fallbackSrc = comp.fallbackSrc;
          prev.downed = !!comp.downed || (comp.hp || 0) <= 0;
          prev.slotIdx = slotIdx;
          next.push(prev);
        } else {
          next.push({
            id: comp.id,
            name: comp.isSummon?comp.name:comp.name.split(" ")[0],isSummon:!!comp.isSummon,
            ownerId: comp.ownerId || "hero",
            formId: comp.wildShapeFormId || null,
            portraitSrc: comp.portraitSrc,
            fallbackSrc: comp.fallbackSrc,
            downed: !!comp.downed || (comp.hp || 0) <= 0,
            slotIdx,
            x: spot.x,
            y: spot.y,
            rx: prev ? prev.rx : spot.x,
            ry: prev ? prev.ry : spot.y,
            destX: spot.x,
            destY: spot.y,
            mode: isLiving&&!comp.isSummon ? "idle" : (!this.def?.isSettlement && this.exploringCompIds.has(comp.id) && !comp.downed && (comp.hp || 0) > 0 ? "explore" : "follow"),
            path: [],
            moveAcc: 0,
            speed: isLiving ? (2.3 + (idx % 3) * 0.25) : 4.4,
            walkCycle: prev ? (prev.walkCycle || 0) : 0,
            isMoving: false,
            curOffX: isLiving ? 0 : micro.ox,
            curOffY: isLiving ? 0 : micro.oy,
            nextExploreAt: now + 220 + idx * 450,
            explorePauseUntil: (!isLiving && !this.def?.isSettlement && this.exploringCompIds.has(comp.id)) ? (now + 180 + idx * 140) : 0,
            nextThinkAt: now + 700 + idx * 750,
            pauseUntil: 0,
            errand: null,
            errandCount: 0,
            targetRef: null,
            lastTargetKey: null,
            replyPending: null,
            speech: "",
            speechUntil: 0
          });
        }
      });
      this.partyFollowers = next;
      this.refreshCrowdPortraits();
    },

    updatePartyFollowers() {
      if (!this.active || !this.partyFollowers.length) return;
      const isLiving = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      // Only ordinary companions use autonomous town routines.
      const { dirX, dirY } = this.getHeroHeading();
      const occupied = new Set([`${this.hero.x},${this.hero.y}`]);
      this.partyFollowers.forEach((f) => {
        if(isLiving&&!f.isSummon){occupied.add(`${f.x},${f.y}`);return;}
        if (f.mode === "explore" || f.mode === "move_hold") {
          occupied.add(`${f.x},${f.y}`);
          return;
        }
        const onTrail = this.def.isOutskirts && !this.def.isSettlement && !this.def.district;
        if (onTrail && Math.hypot(f.x-f.rx,f.y-f.ry) > .08) {
          occupied.add(`${f.x},${f.y}`);
          return;
        }
        const ownerAnchor = (f.isSummon && f.ownerId && f.ownerId !== "hero")
          ? (this.partyFollowers.find(p => p.id === f.ownerId) || this.hero)
          : this.hero;
        const spot = this.pickOrganicFollowerTile(f, dirX, dirY, occupied, ownerAnchor);
        if (onTrail) {
          // Follow a legal route one square at a time; never interpolate a
          // straight line from one side of a river to the other.
          if (spot.x === f.x && spot.y === f.y) { occupied.add(`${f.x},${f.y}`); return; }
          const step=this.findPath(f.x,f.y,spot.x,spot.y)[0];
          if(step){f.x+=step.dx;f.y+=step.dy;}
          occupied.add(`${f.x},${f.y}`);return;
        }
        occupied.add(`${spot.x},${spot.y}`);
        f.x = spot.x;
        f.y = spot.y;
      });
    },

    enter(locationId, opts = {}) {
      if (!nortariaInteriorsRegistered) registerNortariaGraphInteriors();
      let targetLoc = locationId;
      if (!INTERIOR_DEFS[targetLoc] && String(targetLoc || "").startsWith("outskirts_")) {
        targetLoc = "outskirts";
      }
      let def = INTERIOR_DEFS[targetLoc];
      if (!def) return false;
      if(def.marketLocation){
        def=global.OAKHAVEN.SettlementMarkets.visit(def,global.OAKHAVEN.getWorldTime?.()?.day||1);
        global.OAKHAVEN.Society?.envoy(def);
        this.nextMarketChat=0;
      }
      this.stopWalk();
      this.active = true;
      // Keep the street population in place during visits to shops and adjacent districts.
      const cityId=def.city?.id || INTERIOR_DEFS[def.districtId]?.city?.id;
      if (!cityId || this.visitingCity!==cityId) this.cityCrowds=new Map();
      this.visitingCity=cityId;
      this.pan = null;
      this.locationId = targetLoc;
      if(def.city){
        const root=global.OAKHAVEN.Streets.root;
        getImg(root+"civic.webp");
        getImg(root+"frontages.webp");
        for(const zone of def.triggerZones){
          const next=INTERIOR_DEFS[zone.targetId];
          if(next?.city?.id===def.city.id) {
            getImg(next.customBgImg || next.bgImg,next.bgImg);
            for(const building of next.npcs) getImg(building.tokenImg);
          }
        }
      }
      const prevMapSrc = (this.def && this.def.id !== def.id) ? (this.def.customBgImg || this.def.bgImg || null) : null;
      this.def = def;
      this._terrainKey=null;this._terrainMask=null;this._appliedTerrain=null;
      const trailOpts = { ...opts, prevMapSrc };
      const appliedDynamic = this.applyDynamicTrailLayout(def, trailOpts);
      if (!appliedDynamic && def.frames?.length) {
        const resolveFrameSrc = (v) => def.frames[v % def.frames.length]?.src || null;
        const variant = def.frames.length > 1
          ? (this.hooks?.getTrailVariant?.(def.id, { ...trailOpts, resolveSrc: resolveFrameSrc }) || 0)
          : 0;
        def.frame = def.frames[variant % def.frames.length];
        def.customBgImg = def.frame.src;
      }
      let sp = (opts && opts.spawnPos && typeof opts.spawnPos.x === "number")
        ? opts.spawnPos
        : ((opts && opts.spawnDir && def.spawnsByDir && def.spawnsByDir[opts.spawnDir]) || def.spawn);
      if ((def.isOutskirts || def.marketLocation) && def.grid[sp.y]?.[sp.x] !== ".") {
        sp = def.spawn;
      }
      this.hero = { x: sp.x, y: sp.y, rx: sp.x, ry: sp.y, walkCycle: 0, isMoving: false };
      this.targetNpcId = null;
      this.targetWanderer = null;
      this.lastInteractedNpcId = null;
      this.hoverNpcId = null;
      this.hoverWanderer = null;
      this.nextChatter = performance.now()+2000;
      this.hoverTriggerLabel = null;
      this.hoverTriggerId = null;
      this.exitLightUntil = 0;
      this._exitGlowAlpha = {};
      const enterNow = performance.now();
      this.lastTickTs = enterNow;
      this.lastHeroMoveTs = enterNow;
      this.exploreRecalled = false;
      this.activeRandomEncounter = null;
      this.nextDynamicRoadCheckTs = enterNow + 12000;
      // Combat returns rebuild the map but continue the same road visit.
      this.dynamicRoadSpawnedThisVisit = !!opts.roadEventResolved;
      this.targetQuestSpot = null;
      this.cancelDialogueSequence();
      if (!def.isOutskirts || def.isSettlement || def.district || targetLoc === "oakhaven") {
        this.exploringCompIds.clear();
      } else if (this.nextPerceptionClueTs <= 0) {
        this.resetPerceptionClueTimer(enterNow);
      }

      if (def.customBgImg || def.bgImg) getImg(def.customBgImg || def.bgImg, def.bgImg);

      const now = enterNow;
      const resident = def.occupied ? this.hooks?.getResident?.(def.id) : null;
      const occupants = !def.occupied ? def.npcs : resident ? [{...def.npcs[0],
        tokenImg:resident.portraitSrc, fallbackImg:resident.fallbackSrc,
        name:resident.name, role:resident.className}] : [];
      this.npcs = (occupants || []).map((n, i) => {
        if (n.occupied && this.hooks?.hasDeparted?.(n.id)) {
          n = {...n, name:"House", occupied:false};
        }
        if (n.tokenImg) getImg(n.tokenImg);
        const start = (n.waypoints && n.waypoints[0]) || { x: 8, y: 5 };
        return {
          ...n,
          x: start.x,
          y: start.y,
          wpIdx: def.marketLocation ? 1 : 0,
          speed: n.speed != null ? n.speed : 1.35,
          isMoving: false,
          pauseUntil: now + 1200 + i * 700,
          speech: "",
          speechUntil: 0,
          hasLead: false
        };
      });

      if (this.isInn()) {
        this.refreshTavernPatrons(false, true);
      }

      const audio = global.OAKHAVEN_AUDIO;
      if (audio?.interiorMusic) audio.setMusic(audio.interiorMusic(def,locationId));
      if (global.OAKHAVEN_AUDIO?.setAmbience && global.OAKHAVEN_AUDIO?.resolveAmbienceForContext) {
        global.OAKHAVEN_AUDIO.setAmbience(global.OAKHAVEN_AUDIO.resolveAmbienceForContext(def.service || locationId, def.zoneId, def.name));
      }

      this.heroTrail = [];
      this.partyFollowers = [];

      this.sceneSpotChecks = {};
      if (Array.isArray(def.sceneZones) && def.sceneZones.length) {
        for (const sz of def.sceneZones) {
          if (this.hooks?.isSceneCompleted && this.hooks.isSceneCompleted(sz.sceneId)) continue;
          this.sceneSpotChecks[sz.sceneId] = this.rollSilentPerception(sz.spotDc || 12);
        }
      }

      if (def.isOutskirts && !def.isSettlement && targetLoc !== "outskirts" && global.OAKHAVEN?.OutskirtsEncounters) {
        const seenIds = this.hooks?.getSeenOutskirtsEncounters ? this.hooks.getSeenOutskirtsEncounters() : [];
        const rolled = global.OAKHAVEN.OutskirtsEncounters.rollForMap(
          targetLoc,
          def,
          this.hero,
          (x, y) => this.isWalkable(x, y),
          seenIds,
          { skipRandomRoll: !!opts.skipRandomRoll, metTravelers: this.hooks?.getMetTravelers?.(), isNight: !!global.OAKHAVEN?.getWorldTime?.()?.isNight }
        );
        if (rolled) {
          rolled.perceptionCheck = this.rollSilentPerception(rolled.spotDc || 12);
          const le=global.OAKHAVEN?.LivingEncounters;
          const isRoad=rolled.isDynamicRoad || rolled.entry?.dynamicRoad;
          if(le?.initEncounter && (!isRoad||this.terrainPending())){
            // Wait briefly for map art before selecting a stable composition.
            rolled.scenePending=true; rolled.sceneDeadline=now+1800;
          }else if(le?.initEncounter){
            le.initEncounter(rolled,{def,now,hero:this.hero,
              isWalkableFn:(x,y)=>this.isWalkable(x,y),
              findPathFn:(x1,y1,x2,y2)=>this.findPath(x1,y1,x2,y2)});
          }
          if (rolled.phase !== "done") {
            this.activeRandomEncounter = rolled;
            if (isRoad) this.dynamicRoadSpawnedThisVisit = true;
          }
          if (rolled.entry?.leaderImg) getImg(rolled.entry.leaderImg);
          if (rolled.entry?.minionImg) getImg(rolled.entry.minionImg);
          if (rolled.entry?.merchantImg) getImg(rolled.entry.merchantImg);
          if (rolled.entry?.npcImg) getImg(rolled.entry.npcImg);
        }
      }

      this.wanderers = this.cityCrowds.get(targetLoc) || (def.wanderers || []).map((w, i) => {
        if (w.fixedPortrait) getImg(w.tokenImg);
        const first=w.pedestrian || def.marketLocation ? 0 : i % w.stops.length;
        const start = w.stops[first] || { x: 8, y: 7 };
        const conv = pickTownsfolkConversation(def, { ...w }, i);
        const mergedBarks = conv?.barks?.length
          ? [...new Set([...(w.barks || []), ...conv.barks])]
          : (w.barks || []);
        return {
          ...w,
          _idx: i,
          barks: mergedBarks,
          x: start.x,
          y: start.y,
          stopIdx: w.pedestrian ? 1 : first,
          speed: 1.55 + (i % 3) * 0.2,
          isMoving: false,
          pauseUntil: def.city ? now + (i * 347 % 1850) : now + 900 + i * 650,
          speech: "",
          speechUntil: 0
        };
      });
      if (def.city) this.cityCrowds.set(targetLoc,this.wanderers);
      if (!def.isOutskirts && !def.isDanger && this.hooks?.getWorldCitizens) {
        const citizens = this.hooks.getWorldCitizens(targetLoc) || [];
        const goalBarks = {
          buying_dinner: "Off to pick up supper before dusk.",
          forging: "Keeping the anvil hot today.",
          delivering: "Carrying fresh stock over to the market.",
          evening_rest: "Nothing beats a warm hearth after work.",
          returning_home: "Just back from the road—time to sell our haul.",
          working: "Busy day keeping the stall stocked."
        };
        for (let i = 0; i < this.wanderers.length && i < citizens.length; i++) {
          const cit = citizens[i], w = this.wanderers[i];
          w.name = cit.name;
          w.role = cit.role;
          w.gender = cit.gender || inferWandererGender({ name: cit.name, role: cit.role }) || w.gender;
          w._fromEconomy = true;
          w._conv = null;
          w.tokenImg = cit.portrait;
          w.fixedPortrait = true;
          getImg(w.tokenImg);
          const gb = goalBarks[cit.goal] || (cit.goal?.startsWith("delivering_") ? "Delivering a fresh forge order to the market." : null);
          if (gb) w.barks = [gb, ...(w.barks || [])];
        }
      }
      this.syncPartyFollowers();

      this.refreshActiveQuestHint();
      if (this.activeQuestHint && this.lastHintAudioMapId !== targetLoc) {
        this.lastHintAudioMapId = targetLoc;
        global.OAKHAVEN_AUDIO?.playSfx?.("scroll");
      } else if (!this.activeQuestHint) {
        this.lastHintAudioMapId = null;
      }

      return true;
    },

    exit() {
      if (this.def?.districtId) {
        const {districtId,returnTile} = this.def;
        this.enter(districtId, {spawnPos:returnTile,skipRandomRoll:true});
        this.hooks?.onRoomChange?.();
        return;
      }
      const prevId = this.locationId;
      this.stopWalk();
      this.active = false;
      this.locationId = null;
      this.def = null;
      this.npcs = [];
      this.wanderers = [];
      this.partyFollowers = [];
      this.heroTrail = [];
      this.activeRandomEncounter = null;
      this.sceneSpotChecks = {};
      this.targetNpcId = null;
      this.targetWanderer = null;
      this.lastInteractedNpcId = null;
      this.hoverNpcId = null;
      this.hoverWanderer = null;
      this.cancelDialogueSequence();
      if (global.OAKHAVEN_AUDIO?.setAmbience) {
        global.OAKHAVEN_AUDIO.setAmbience("village");
      }
      if (this.hooks?.onExit) this.hooks.onExit(prevId);
    },

    terrainMask() {
      const def=this.def;
      if(!def?.isOutskirts||def.isSettlement||def.district)return null;
      const src=def.customBgImg||def.bgImg,im=getImg(src,def.bgImg);
      const custom=!!(im?._ready&&def.customBgImg&&im.src.includes(def.customBgImg));
      const M=global.OAKHAVEN.MapTerrain;
      const key=[src,im?.src,!!im?._ready,!!def.frame?.flipX,JSON.stringify(def.bgCrop||null)].join("|");
      if(this._terrainKey!==key){this._terrainKey=key;this._terrainMask=M.fromImage(im,custom?src:(def.bgImg||src),COLS,ROWS,{flip:custom&&!!def.frame?.flipX,crop:!custom?def.bgCrop:null,biome:def.fxTheme||def.zoneId});}
      return this._terrainMask;
    },
    terrainPending() {
      if(!this.def?.isOutskirts||this.def.isSettlement||this.def.district)return false;
      const im=getImg(this.def.customBgImg||this.def.bgImg,this.def.bgImg);
      return !!im&&!im._ready&&!im._failed;
    },
    reconcileTerrain() {
      // Authored tiles work even when local file access prevents canvas sampling.
      const mask=this.terrainMask() || (this.def?.isOutskirts && !this.def.isSettlement && !this.def.district &&
        global.OAKHAVEN.MapTerrain.profile(this.def.customBgImg||this.def.bgImg));
      if(!mask||this._appliedTerrain===mask)return;
      this._appliedTerrain=mask;
      if(!this.isWalkable(this.hero.x,this.hero.y)){
        const safe=this.snapWalkableTile(this.hero.x,this.hero.y);
        this.hero.x=this.hero.rx=safe.x;this.hero.y=this.hero.ry=safe.y;this.stopWalk();
      }
      const isLiving = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      const needsResync = (this.partyFollowers || []).some(f => {
        const fx = Math.round(f.x), fy = Math.round(f.y);
        if (!this.isWalkable(fx, fy)) return true;
        if (isLiving || f.mode === "explore" || f.mode === "move_hold") return false;
        const anchor = (f.isSummon && f.ownerId && f.ownerId !== "hero")
          ? ((this.partyFollowers || []).find(p => p.id === f.ownerId) || this.hero)
          : this.hero;
        const ax = Math.round(anchor.x), ay = Math.round(anchor.y);
        if (fx === ax && fy === ay) return false;
        const path = this.findPath(ax, ay, fx, fy);
        return !path.length || path.length > Math.abs(fx - ax) + Math.abs(fy - ay) + 2;
      });
      if (needsResync) {
        this.partyFollowers = [];
        this.syncPartyFollowers();
      }
    },
    isWalkable(x, y) {
      if (!this.def || x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
      const row = this.def.grid[y];
      if (!row || x >= row.length) return false;
      if(row[x]==="#")return false;
      if(!this.def.isOutskirts||this.def.isSettlement||this.def.district)return true;
      const M=global.OAKHAVEN.MapTerrain,src=this.def.customBgImg||this.def.bgImg;
      const a=M.bridgeTile(src,x,y,COLS,ROWS,!!this.def.frame?.flipX)||M.authored(src,(x+.5)/COLS,(y+.5)/ROWS,!!this.def.frame?.flipX)||this.terrainMask()?.cells[y]?.[x];
      return a!=="wall"&&a!=="water";
    },

    isExit(x, y) {
      if (!this.def || x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
      return this.def.grid[y]?.[x] === "E";
    },

    stopWalk() {
      this.walkQueue = [];
      this.targetNpcId = null;
      this.targetWanderer = null;
      if (this.walkTimer) {
        clearTimeout(this.walkTimer);
        this.walkTimer = null;
      }
    },

    canStep(sx,sy,tx,ty) {
      if(!this.isWalkable(tx,ty))return false;
      if(!this.def?.isOutskirts||this.def.isSettlement||this.def.district)return true;
      const def=this.def,src=def.customBgImg||def.bgImg,M=global.OAKHAVEN.MapTerrain;
      const im=getImg(src,def.bgImg),custom=!!(im?._ready&&def.customBgImg&&im.src.includes(def.customBgImg));
      if(M.stepBlocked(custom?src:(im?._ready?def.bgImg||src:src),sx,sy,tx,ty,COLS,ROWS,custom?!!def.frame?.flipX:(!im?._ready&&!!def.frame?.flipX),custom?null:def.bgCrop))return false;
      return true;
    },

    findPath(sx, sy, tx, ty) {
      if (!this.isWalkable(tx, ty)) return [];
      if (sx === tx && sy === ty) return [];
      const vis = new Set([`${sx},${sy}`]);
      const q = [[sx, sy, []]];
      const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
      while (q.length) {
        const [cx, cy, path] = q.shift();
        for (const [dx, dy] of dirs) {
          const nx = cx + dx, ny = cy + dy;
          const k = `${nx},${ny}`;
          if (vis.has(k) || !this.canStep(cx,cy,nx,ny)) continue;
          const next = [...path, { dx, dy }];
          if (nx === tx && ny === ty) return next;
          vis.add(k);
          q.push([nx, ny, next]);
        }
      }
      return [];
    },

    findApproachTileForNpc(npc) {
      if (npc.interactTile && this.isWalkable(npc.interactTile.x, npc.interactTile.y)) {
        return { x: npc.interactTile.x, y: npc.interactTile.y };
      }
      const rx = Math.round(npc.x), ry = Math.round(npc.y);
      if (!npc.behindCounter && this.isWalkable(rx, ry)) return { x: rx, y: ry };
      const candidates = [
        { x: rx, y: ry + 2 }, { x: rx, y: ry + 1 }, { x: rx, y: ry - 1 },
        { x: rx - 1, y: ry }, { x: rx + 1, y: ry },
        { x: rx - 1, y: ry + 1 }, { x: rx + 1, y: ry + 1 }
      ];
      let best = null, bestD = Infinity;
      for (const c of candidates) {
        if (!this.isWalkable(c.x, c.y)) continue;
        const d = Math.hypot(c.x - this.hero.x, c.y - this.hero.y);
        if (d < bestD) { bestD = d; best = c; }
      }
      return best;
    },

    findNpcAtPixel(px, py, w, h) {
      const cw = w / COLS, ch = h / ROWS;
      const hitR = Math.min(cw, ch) * 0.78;
      for (const npc of this.npcs) {
        if (npc.lot) {
          if (global.OAKHAVEN.Streets.hit(npc,getImg(npc.tokenImg),px/cw,py/ch)) return npc;
          continue;
        }
        const nx = (npc.x + 0.5) * cw;
        const ny = (npc.y + 0.5) * ch;
        if (Math.hypot(px - nx, py - ny) <= hitR) return npc;
      }
      return null;
    },

    findWandererAtPixel(px, py, w, h) {
      const cw = w / COLS, ch = h / ROWS;
      const hitR = Math.min(cw, ch) * 0.68;
      for (const wr of (this.wanderers || [])) {
        const wx = (wr.x + 0.5) * cw;
        const wy = (wr.y + 0.5) * ch;
        if (Math.hypot(px - wx, py - wy) <= hitR) return wr;
      }
      return null;
    },

    findCompanionAtPixel(px, py, w, h) {
      const cw = w / COLS, ch = h / ROWS;
      const hitR = Math.min(cw, ch) * 0.65;
      for (const f of (this.partyFollowers || [])) {
        const fx = (f.rx + 0.5) * cw;
        const fy = (f.ry + 0.5) * ch;
        if (Math.hypot(px - fx, py - fy) <= hitR) return f;
      }
      return null;
    },

    isTriggerZoneAccessible(tz) {
      if (!tz) return false;
      if(tz.isMassiveExternalExit&&this.hooks?.isMassiveExitAccessible&&!this.hooks.isMassiveExitAccessible(this.locationId,tz))return false;
      if (tz.isQuestEntranceSpur && this.hooks?.isSpurExitVisible) {
        return !!this.hooks.isSpurExitVisible(tz, this.locationId);
      }
      return true;
    },

    applyDynamicTrailLayout(def, opts = {}) {
      if (!def || !def.graphNode || def.nodeType !== "trail" || def.isSettlement || def.district || def.isQuestEntrance || def.isApproach || def.id === "outskirts") {
        return false;
      }
      if (!this.hooks?.isSpurExitVisible && !this.hooks?.getTrailVariant) return false;
      const resolveFn = global.OAKHAVEN?.NortariaLayouts?.resolveDynamicTrail;
      if (typeof resolveFn !== "function") return false;

      const visibleExits = {};
      Object.entries(def.graphNode.exits || {}).forEach(([dir, ex]) => {
        if (!ex) return;
        if (!ex.isQuestEntranceSpur) {
          visibleExits[dir] = ex;
          return;
        }
        const tz = (def.triggerZones || []).find(z => z.dir === dir);
        if (!tz || this.isTriggerZoneAccessible(tz)) {
          visibleExits[dir] = ex;
        }
      });

      const resolveSrc = (v) => resolveFn(def.graphNode, visibleExits, v)?.src || null;
      const variantIdx = this.hooks?.getTrailVariant ? (this.hooks.getTrailVariant(def.id, { ...opts, resolveSrc }) || 0) : 0;
      const resolved = resolveFn(def.graphNode, visibleExits, variantIdx);
      if (!resolved || !resolved.src) return false;

      def.frame = { src: resolved.src, flipX: !!resolved.flipX };
      def.customBgImg = resolved.src;
      const effNode = { ...def.graphNode, exits: visibleExits, exitSpots: resolved.exitSpots };
      def.grid = makeNortariaOutskirtsGrid(effNode);
      def.encounterRoadBend = resolved.bend || null;
      def.encounterRoadExits = Object.entries(resolved.exitSpots||{}).filter(([dir])=>visibleExits[dir]).map(([,p])=>p);
      def.spawnsByDir = {
        south: nortariaExitSpot(effNode, "south").spawn,
        north: nortariaExitSpot(effNode, "north").spawn,
        west: nortariaExitSpot(effNode, "west").spawn,
        east: nortariaExitSpot(effNode, "east").spawn
      };
      getImg(def.customBgImg, def.bgImg);
      if (this.active && this.def === def && this.hero && !this.isWalkable(this.hero.x, this.hero.y)) {
        const safe = this.snapWalkableTile(this.hero.x, this.hero.y);
        this.hero.x = this.hero.rx = safe.x;
        this.hero.y = this.hero.ry = safe.y;
      }
      return true;
    },

    refreshActiveQuestHint() {
      if (!this.active || !this.def?.isOutskirts) {
        this.activeQuestHint = null;
        return;
      }
      this.applyDynamicTrailLayout(this.def, { skipRandomRoll: true });
      this.activeQuestHint = this.hooks?.getActiveQuestExitHint?.(this.locationId) || null;
    },

    findTriggerZoneAtTile(tx, ty) {
      const zones = this.def?.triggerZones;
      if (!Array.isArray(zones) || !zones.length) return null;
      return zones.find(z => this.isTriggerZoneAccessible(z) && tx >= z.x1 && tx <= z.x2 && ty >= z.y1 && ty <= z.y2) || null;
    },

    rollSilentPerception(spotDc = 12) {
      // Store the original roll even when the party lacks Perception.
      // Shifting changes the bonus and range, never grants repeated rerolls.
      return this.evaluateSilentPerception({roll:Math.floor(Math.random()*20)+1,dc:spotDc});
    },

    evaluateSilentPerception(chk) {
      const hasPerception=!!this.hooks?.hasPerceptionSkill?.();
      const roll=chk.roll>0?chk.roll:Math.floor(Math.random()*20)+1;
      const total=roll+(hasPerception?(this.hooks?.perceptionBonus?.()??2):0);
      return {hasPerception,roll,total,dc:chk.dc,passed:hasPerception&&total>=chk.dc};
    },

    refreshPerceptionChecks(){
      if(!this.active)return;
      for(const [id,chk] of Object.entries(this.sceneSpotChecks||{}))this.sceneSpotChecks[id]=this.evaluateSilentPerception(chk);
      const enc=this.activeRandomEncounter;
      if(enc?.perceptionCheck)enc.perceptionCheck=this.evaluateSilentPerception(enc.perceptionCheck);
    },

    isSpotWithinPerceptionRange(gx, gy) {
      const hx = typeof this.hero.rx === "number" ? this.hero.rx : this.hero.x;
      const hy = typeof this.hero.ry === "number" ? this.hero.ry : this.hero.y;
      const hr=this.hooks?.perceptionRange?.("hero")??4;
      if (hr>0&&Math.hypot(hx - gx, hy - gy) <= hr+.05) return true;
      for (const f of (this.partyFollowers || [])) {
        if (!f || f.downed) continue;
        if (this.hooks?.companionHasPerception && !this.hooks.companionHasPerception(f.id)) continue;
        const fx = typeof f.rx === "number" ? f.rx : f.x;
        const fy = typeof f.ry === "number" ? f.ry : f.y;
        const r=this.hooks?.perceptionRange?.(f.id)??4;
        if (r>0&&Math.hypot(fx - gx, fy - gy) <= r+.05) return true;
      }
      return false;
    },

    isSceneZoneSpotted(sz) {
      if (!sz || (this.hooks?.isSceneCompleted && this.hooks.isSceneCompleted(sz.sceneId))) return false;
      const chk = this.sceneSpotChecks?.[sz.sceneId];
      if (!chk?.passed) return false;
      const cx = (sz.x1 + sz.x2) * 0.5;
      const cy = (sz.y1 + sz.y2) * 0.5;
      return this.isSpotWithinPerceptionRange(cx, cy);
    },

    isRandomEncounterSpotted(enc) {
      if (!enc || enc.phase !== "armed") return false;
      if (!enc.perceptionCheck?.passed) return false;
      return this.isSpotWithinPerceptionRange(enc.x, enc.y);
    },

    findSceneZoneAtTile(tx, ty) {
      const zones = this.def?.sceneZones;
      if (!Array.isArray(zones) || !zones.length) return null;
      return zones.find(z => {
        if (this.hooks?.isSceneCompleted && this.hooks.isSceneCompleted(z.sceneId)) return false;
        return tx >= z.x1 && tx <= z.x2 && ty >= z.y1 && ty <= z.y2;
      }) || null;
    },

    triggerSceneZone(sz) {
      if (!sz || !this.active) return;
      this.stopWalk();
      if (this.hooks?.onSceneTrigger) {
        this.hooks.onSceneTrigger(sz, this.locationId, this.hero.x, this.hero.y);
      }
    },

    triggerPathZone(tz) {
      if (!tz || !this.active || !this.isTriggerZoneAccessible(tz)) return;
      this.stopWalk();
      if (!nortariaInteriorsRegistered) registerNortariaGraphInteriors();
      const dir = tz.dir || (tz.id === "tr_north" ? "north" : (tz.id === "tr_south" ? "south" : (tz.id === "tr_west" ? "west" : (tz.id === "tr_east" ? "east" : null))));
      const wm = window.OAKHAVEN?.worldMap;
      const nb = (dir && wm?.getNeighbor) ? wm.getNeighbor(this.locationId, dir) : null;
      let nextId = tz.targetId || (nb ? nb.id : null);
      const opposite={north:"south",south:"north",west:"east",east:"west"};
      let nextSpawnDir = (this.def.isMassiveWilderness&&!tz.isMassiveExternalExit?opposite[dir]:tz.spawnDir) || opposite[dir] || "south";
      const detour = this.hooks?.resolveMassiveTransition?.(this.locationId, nextId, tz);
      if (detour && detour.targetId && INTERIOR_DEFS[detour.targetId]) {
        nextId = detour.targetId;
        if (detour.spawnDir) nextSpawnDir = detour.spawnDir;
      }
      if(tz.isMassiveExternalExit&&!detour)return;
      if (nextId === "oakhaven") {
        this.exit();
        return;
      }
      const nextDef = nextId ? INTERIOR_DEFS[nextId] : null;
      if (!nextDef) return;
      let pan=null;
      const sameMultiMap = (this.def.city && this.def.city.id === nextDef.city?.id) ||
        (this.def.massiveClusterId && this.def.massiveClusterId === nextDef.massiveClusterId);
      if(sameMultiMap && typeof document!=="undefined"
          && !global.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches){
        const frame=document.createElement("canvas");
        frame.width=1536;
        frame.height=1024;
        this.paint(frame.getContext("2d"),frame.width,frame.height,performance.now());
        pan={frame,dir,start:performance.now()};
      }
      const fromMapId = this.locationId;
      this.enter(nextId, { spawnDir: nextSpawnDir, skipRandomRoll: !!nextDef.isMassiveWilderness });
      this.pan=pan;
      if (this.hooks?.onPathTransition) {
        this.hooks.onPathTransition(nextDef, { ...tz, fromMapId, spawnDir: nextSpawnDir });
      }
    },

    handleHover(clientX, clientY, rect) {
      if (!this.active) return false;
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const npc = this.findNpcAtPixel(px, py, rect.width, rect.height);
      this.hoverNpcId = npc ? npc.id : null;
      if (npc) {
        this.hoverWanderer = null;
        this.hoverTriggerId = null;
        return true;
      }
      const re = this.activeRandomEncounter;
      if (re && re.phase !== "done") {
        const cw = rect.width / COLS, ch = rect.height / ROWS;
        const le = global.OAKHAVEN?.LivingEncounters;
        if (le?.hitTest) {
          const hit = le.hitTest(re, px, py, cw, ch);
          re._hovered = !!hit;
          if (hit) {
            this.hoverTriggerId = null;
            this.hoverTriggerLabel = hit.label;
            return true;
          }
        } else if (this.isRandomEncounterSpotted(re) && Math.hypot(px - (re.x + 0.5) * cw, py - (re.y + 0.5) * ch) <= cw * 0.95) {
          this.hoverTriggerId = null;
          this.hoverTriggerLabel = re.entry?.hoverLabel || `${re.entry?.icon || "⛺"} ${re.entry?.title || "Encounter"}`;
          return true;
        }
      }
      const qSpots = this.getActiveQuestSpots();
      if (qSpots.length) {
        const cw = rect.width / COLS, ch = rect.height / ROWS;
        const hitSpot = qSpots.find(sp => Math.hypot(px - (sp.x + 0.5) * cw, py - (sp.y + 0.5) * ch) <= cw * 0.95);
        if (hitSpot) {
          this.hoverTriggerId = null;
          this.hoverTriggerLabel = hitSpot.label;
          return true;
        }
      }
      const wr = this.findWandererAtPixel(px, py, rect.width, rect.height);
      this.hoverWanderer = wr || null;
      if (wr) {
        this.hoverTriggerId = null;
        this.hoverTriggerLabel = null;
        return true;
      }
      const tx = Math.floor((px / rect.width) * COLS);
      const ty = Math.floor((py / rect.height) * ROWS);
      const sz = this.findSceneZoneAtTile(tx, ty);
      if (sz) {
        this.hoverTriggerId = null;
        this.hoverTriggerLabel = `${sz.icon || "🧭"} ${sz.label || "Landmark"}`;
        return true;
      }
      const tz = this.findTriggerZoneAtTile(tx, ty);
      if (tz) {
        this.hoverTriggerId = tz.id;
        this.hoverTriggerLabel = null;
        return true;
      }
      if (this.def.grid?.[ty]?.[tx] === "E") {
        this.hoverTriggerId = "tr_e_exit";
        this.hoverTriggerLabel = null;
        return true;
      }
      if (this.locationId === "outskirts" && ty >= 10 && tx >= 7 && tx <= 10) {
        this.hoverTriggerId = "tr_oakhaven_gate";
        this.hoverTriggerLabel = null;
        return true;
      }
      this.hoverTriggerId = null;
      this.hoverTriggerLabel = null;
      return false;
    },

    handleClick(clientX, clientY, rect) {
      if (this.pan && performance.now()-this.pan.start<360) return;
      if (!this.active || (this.hooks?.isBlocked && this.hooks.isBlocked())) return;
      if (this.activeRandomEncounter?.phase === "animating") return;
      if (global.OAKHAVEN?.CampRest?.isActive?.()) return;
      this.stopWalk();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const npc = this.findNpcAtPixel(px, py, rect.width, rect.height);
      if (npc) {
        const reach = npc.interactRange || 1.55;
        if (Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= reach) {
          this.triggerNpc(npc);
          return;
        }
        const dest = this.findApproachTileForNpc(npc);
        if (dest) {
          const path = this.findPath(this.hero.x, this.hero.y, dest.x, dest.y);
          if (path.length) {
            this.targetNpcId = npc.id;
            this.walkQueue = path;
            this.stepWalk();
            return;
          }
        }
        this.triggerNpc(npc);
        return;
      }

      const re = this.activeRandomEncounter;
      if (re && re.phase !== "done") {
        const cw = rect.width / COLS, ch = rect.height / ROWS;
        const le = global.OAKHAVEN?.LivingEncounters;
        if (le?.hitTest && le.handleClick) {
          if (le.hitTest(re, px, py, cw, ch)) {
            if (le.handleClick(re, this, performance.now())) return;
          }
        } else if (re.phase === "armed" && this.isRandomEncounterSpotted(re) && Math.hypot(px - (re.x + 0.5) * cw, py - (re.y + 0.5) * ch) <= cw * 1.1) {
          if (Math.hypot(this.hero.x - re.x, this.hero.y - re.y) <= (re.triggerRadius || 0.95)) {
            this.startRandomEncounterAnimation(re, "hero", performance.now());
            return;
          }
          const path = this.findPath(this.hero.x, this.hero.y, re.x, re.y);
          if (path.length) {
            this.lastInteractedNpcId = null;
            this.walkQueue = path;
            this.stepWalk();
            return;
          }
        }
      }

      const clickedComp = this.findCompanionAtPixel(px, py, rect.width, rect.height);
      if(clickedComp?.isSummon){this.hooks?.onInspectCompanion?.(clickedComp.id);return;}
      if (clickedComp && Math.hypot(this.hero.x - clickedComp.x, this.hero.y - clickedComp.y) <= 2.5) {
        clickedComp.speech = clickedComp.speech && performance.now() < clickedComp.speechUntil
          ? clickedComp.speech
          : "Need me to check my gear, captain?";
        clickedComp.speechUntil = performance.now() + 2600;
        if (this.hooks?.onInspectCompanion) {
          this.hooks.onInspectCompanion(clickedComp.id);
          return;
        }
      }

      const qSpots = this.getActiveQuestSpots();
      if (qSpots.length) {
        const cw = rect.width / COLS, ch = rect.height / ROWS;
        const clickedSpot = qSpots.find(sp => Math.hypot(px - (sp.x + 0.5) * cw, py - (sp.y + 0.5) * ch) <= cw * 1.15);
        if (clickedSpot) {
          if (Math.hypot(this.hero.x - clickedSpot.x, this.hero.y - clickedSpot.y) <= 1.25) {
            this.hooks?.onQuestSpotTrigger?.(clickedSpot, this.locationId, this.hero.x, this.hero.y);
            return;
          }
          const qPath = this.findPath(this.hero.x, this.hero.y, clickedSpot.x, clickedSpot.y);
          if (qPath.length) {
            this.lastInteractedNpcId = null;
            this.targetQuestSpot = clickedSpot;
            this.walkQueue = qPath;
            this.stepWalk();
            return;
          }
        }
      }
      const wr = this.findWandererAtPixel(px, py, rect.width, rect.height);
      if (wr) {
        wr.pauseUntil = Math.max(wr.pauseUntil || 0, performance.now() + 6500);
        if (Math.hypot(this.hero.x - wr.x, this.hero.y - wr.y) <= 1.85) {
          this.triggerWanderer(wr);
          return;
        }
        const wx = Math.round(wr.x), wy = Math.round(wr.y);
        const dest = this.isWalkable(wx, wy)
          ? { x: wx, y: wy }
          : this.findFreeAdjacentTile(wx, wy, "hero");
        if (dest) {
          const path = this.findPath(this.hero.x, this.hero.y, dest.x, dest.y);
          if (path.length) {
            this.targetWanderer = wr;
            this.walkQueue = path;
            this.stepWalk();
            return;
          }
        }
        this.triggerWanderer(wr);
        return;
      }
      const tx = Math.floor((px / rect.width) * COLS);
      const ty = Math.floor((py / rect.height) * ROWS);
      const sz = this.findSceneZoneAtTile(tx, ty);
      if (sz && sz.walkTo) {
        if (this.findSceneZoneAtTile(this.hero.x, this.hero.y)?.id === sz.id) {
          this.triggerSceneZone(sz);
          return;
        }
        const path = this.findPath(this.hero.x, this.hero.y, sz.walkTo.x, sz.walkTo.y);
        if (path.length) {
          this.lastInteractedNpcId = null;
          this.walkQueue = path;
          this.stepWalk();
          return;
        }
      }
      const tz = this.findTriggerZoneAtTile(tx, ty);
      if (tz && tz.walkTo) {
        if (this.findTriggerZoneAtTile(this.hero.x, this.hero.y)?.id === tz.id) {
          this.triggerPathZone(tz);
          return;
        }
        const path = this.findPath(this.hero.x, this.hero.y, tz.walkTo.x, tz.walkTo.y);
        if (path.length) {
          this.lastInteractedNpcId = null;
          this.walkQueue = path;
          this.stepWalk();
          return;
        }
      }
      if (tx === this.hero.x && ty === this.hero.y) {
        if (this.isExit(tx, ty)) this.exit();
        return;
      }
      const path = this.findPath(this.hero.x, this.hero.y, tx, ty);
      if (path.length) {
        this.lastInteractedNpcId = null;
        this.walkQueue = path;
        this.stepWalk();
      }
    },

    stepWalk() {
      if (!this.active || !this.walkQueue.length || (this.hooks?.isBlocked && this.hooks.isBlocked())) {
        if (this.targetQuestSpot && !this.walkQueue.length) {
          const sp = this.targetQuestSpot;
          this.targetQuestSpot = null;
          if (Math.hypot(this.hero.x - sp.x, this.hero.y - sp.y) <= 1.35) {
            this.hooks?.onQuestSpotTrigger?.(sp, this.locationId, this.hero.x, this.hero.y);
          }
        }
        if (this.targetNpcId && !this.walkQueue.length) {
          const npc = this.npcs.find(n => n.id === this.targetNpcId);
          this.targetNpcId = null;
          if (npc) this.triggerNpc(npc);
        }
        if (this.targetWanderer && !this.walkQueue.length) {
          const wr = this.targetWanderer;
          this.targetWanderer = null;
          if (Math.hypot(this.hero.x - wr.x, this.hero.y - wr.y) <= 2.4) this.triggerWanderer(wr);
        }
        this.stopWalk();
        return;
      }
      const step = this.walkQueue.shift();
      const moved = this.moveHero(step.dx, step.dy, true);
      if (!this.active) return;
      if (this.targetQuestSpot) {
        const sp = this.targetQuestSpot;
        if (Math.hypot(this.hero.x - sp.x, this.hero.y - sp.y) <= 1.05 || !this.walkQueue.length) {
          this.targetQuestSpot = null;
          this.stopWalk();
          this.hooks?.onQuestSpotTrigger?.(sp, this.locationId, this.hero.x, this.hero.y);
          return;
        }
      }
      if (this.targetNpcId) {
        const target = this.npcs.find(n => n.id === this.targetNpcId);
        const reach = target?.interactRange || 1.35;
        if (target && Math.hypot(this.hero.x - target.x, this.hero.y - target.y) <= reach) {
          this.stopWalk();
          this.triggerNpc(target);
          return;
        }
      }
      if (this.targetWanderer) {
        const wr = this.targetWanderer;
        if (Math.hypot(this.hero.x - wr.x, this.hero.y - wr.y) <= 1.85) {
          this.stopWalk();
          this.triggerWanderer(wr);
          return;
        }
      }
      if (moved && this.walkQueue.length && !(this.hooks?.isBlocked && this.hooks.isBlocked())) {
        this.walkTimer = setTimeout(() => this.stepWalk(), 105);
      } else {
        if (this.targetNpcId) {
          const npc = this.npcs.find(n => n.id === this.targetNpcId);
          this.targetNpcId = null;
          const reach = (npc?.interactRange || 1.8) + 0.5;
          if (npc && Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= reach) {
            this.triggerNpc(npc);
          }
        }
        if (this.targetWanderer) {
          const wr = this.targetWanderer;
          this.targetWanderer = null;
          if (Math.hypot(this.hero.x - wr.x, this.hero.y - wr.y) <= 2.4) {
            this.triggerWanderer(wr);
          }
        }
        this.stopWalk();
      }
    },

    moveHero(dx, dy, fromAutoWalk = false) {
      if (!this.active || (this.hooks?.isBlocked && this.hooks.isBlocked())) return false;
      if (["animating","charging"].includes(this.activeRandomEncounter?.phase)||this.terrainPending()) return false;
      this.reconcileTerrain();
      if (global.OAKHAVEN?.CampRest?.isActive?.()) return false;
      const nx = this.hero.x + dx;
      const ny = this.hero.y + dy;

      const bumpedNpc = this.npcs.find(n => !n.behindCounter && Math.hypot(nx - n.x, ny - n.y) <= 0.85);
      if (bumpedNpc && ((!fromAutoWalk && !this.def.marketLocation) || this.targetNpcId === bumpedNpc.id)) {
        this.stopWalk();
        this.triggerNpc(bumpedNpc);
        return false;
      }

      if (!this.canStep(this.hero.x,this.hero.y,nx,ny)||(dx&&dy&&(!this.canStep(this.hero.x,this.hero.y,this.hero.x+dx,this.hero.y)||!this.canStep(this.hero.x,this.hero.y,this.hero.x,this.hero.y+dy)||!this.canStep(this.hero.x+dx,this.hero.y,nx,ny)||!this.canStep(this.hero.x,this.hero.y+dy,nx,ny)))) {
        if (!fromAutoWalk) {
          const counterNpc = this.npcs.find(n => n.behindCounter && Math.hypot(nx - n.x, ny - n.y) <= 1.85);
          if (counterNpc) {
            this.triggerNpc(counterNpc);
          }
        }
        return false;
      }

      if(global.OAKHAVEN.MapTerrain.profile(this.def.customBgImg||this.def.bgImg)?.bridge
        && (nx===8||nx===9) && ny>=4&&ny<=7
        && global.OAKHAVEN?.LivingEncounters?.guardBridge?.(this.activeRandomEncounter,this,nx,ny,performance.now()))return false;
      this.heroTrail.unshift({ x: this.hero.x, y: this.hero.y });
      if (this.heroTrail.length > 14) this.heroTrail.length = 14;
      this.hero.x = nx;
      this.hero.y = ny;
      this.lastHeroMoveTs = performance.now();
      this.updatePartyFollowers();
      if (this.hooks?.sfx) this.hooks.sfx("step");

      if (this.lastInteractedNpcId) {
        const prev = this.npcs.find(n => n.id === this.lastInteractedNpcId);
        const clearDist = (prev?.interactRange || 1.6) + 0.4;
        if (!prev || Math.hypot(nx - prev.x, ny - prev.y) > clearDist) {
          this.lastInteractedNpcId = null;
        }
      }

      if (this.isExit(nx, ny)) {
        this.exit();
        return true;
      }

      const enteredScene = this.findSceneZoneAtTile(nx, ny);
      if (enteredScene) {
        this.triggerSceneZone(enteredScene);
        return true;
      }

      if (!fromAutoWalk) {
        const qSpot = this.getActiveQuestSpots().find(sp => Math.hypot(nx - sp.x, ny - sp.y) <= 0.85);
        if (qSpot) {
          this.stopWalk();
          this.hooks?.onQuestSpotTrigger?.(qSpot, this.locationId, nx, ny);
          return true;
        }
      }

      const enteredZone = this.findTriggerZoneAtTile(nx, ny);
      if (enteredZone) {
        this.triggerPathZone(enteredZone);
        return true;
      }

      if (!fromAutoWalk && !this.def.marketLocation) {
        const nearNpc = this.npcs.find(n => {
          if (n.id === this.lastInteractedNpcId) return false;
          const triggerDist = n.behindCounter ? 2.15 : 1.15;
          return Math.hypot(nx - n.x, ny - n.y) <= triggerDist;
        });
        if (nearNpc) {
          this.triggerNpc(nearNpc);
          return true;
        }
      }
      if (!this.targetNpcId && this.hooks?.onHeroStep?.(this.locationId, nx, ny, this.def)) {
        this.stopWalk();
      }
      return true;
    },

    interactNearest() {
      if (!this.active) return false;
      let best = null, bestD = 2.7;
      for (const npc of this.npcs) {
        const d = Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y);
        if (d < bestD) { bestD = d; best = npc; }
      }
      if (best) {
        this.triggerNpc(best);
        return true;
      }
      let bestWr = null, bestWrD = 2.2;
      for (const wr of (this.wanderers || [])) {
        const d = Math.hypot(this.hero.x - wr.x, this.hero.y - wr.y);
        if (d < bestWrD) { bestWrD = d; bestWr = wr; }
      }
      if (bestWr) {
        this.triggerWanderer(bestWr);
        return true;
      }
      return false;
    },

    triggerWanderer(wr) {
      if (!wr || !this.active) return;
      const now = performance.now();
      const conv = pickTownsfolkConversation(this.def, wr, wr._idx || 0);
      const venue = conv?.venue || inferTownsfolkVenue(this.def, wr);
      wr.pauseUntil = Math.max(wr.pauseUntil || 0, now + 6500);
      wr.isMoving = false;
      if (conv?.barks?.length || wr.barks?.length) {
        const pool = conv?.barks?.length ? conv.barks : wr.barks;
        wr.speech = pool[Math.floor(Math.random() * pool.length)];
        wr.speechUntil = now + 3200;
      }
      if (this.hooks?.onInteractWanderer && conv) {
        const wrForModal = wr._fromEconomy ? wr : { ...wr, name: conv.name };
        this.hooks.onInteractWanderer(wrForModal, conv, venue);
      }
    },

    triggerNpc(npc) {
      if (!npc || !this.active) return;
      if (npc.action?.type === "door") {
        this.enter(npc.action.room);
        this.hooks?.onRoomChange?.();
        return;
      }
      this.lastInteractedNpcId = npc.id;
      const now = performance.now();
      if (npc.barks && npc.barks.length) {
        npc.speech = npc.barks[Math.floor(Math.random() * npc.barks.length)];
        npc.speechUntil = now + 3200;
      }
      if (this.hooks?.onInteract) this.hooks.onInteract(npc);
    },

    updateLivingCompanions(ts, dt) {
      if (global.OAKHAVEN?.CampRest?.isActive?.()) return;
      if (!LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId)) return;
      for (const f of (this.partyFollowers || [])) {
        if (!f || f.downed || f.isSummon) continue;
        if (f.mode === "explore" || f.mode === "move_hold" || (f.mode === "follow" && ts < (f.recallUntil || 0))) {
          continue;
        }

        if (f.replyPending && ts >= f.replyPending.at) {
          const rp = f.replyPending;
          f.replyPending = null;
          if (rp.targetKind === "npc" && rp.targetRef) {
            rp.targetRef.speech = rp.text;
            rp.targetRef.speechUntil = ts + 3000;
            rp.targetRef.pauseUntil = Math.max(rp.targetRef.pauseUntil || 0, ts + 2400);
          } else if (rp.targetKind === "wanderer" && rp.targetRef) {
            rp.targetRef.speech = rp.text;
            rp.targetRef.speechUntil = ts + 2800;
            rp.targetRef.pauseUntil = Math.max(rp.targetRef.pauseUntil || 0, ts + 2400);
          } else if (rp.targetKind === "companion" && rp.targetRef) {
            rp.targetRef.speech = rp.text;
            rp.targetRef.speechUntil = ts + 2800;
          }
        }

        if (f.mode === "errand_walk" || f.mode === "social_walk") {
          f.moveAcc = (f.moveAcc || 0) + (f.speed || 2.3) * dt;
          while (f.moveAcc >= 1 && f.path && f.path.length) {
            f.moveAcc -= 1;
            const step = f.path.shift();
            if (step && this.canStep(f.x,f.y,f.x+step.dx,f.y+step.dy)) {
              f.x += step.dx;
              f.y += step.dy;
            }
          }
          if (!f.path || f.path.length === 0) {
            f.moveAcc = 0;
            if (f.mode === "errand_walk" && f.errand) {
              f.mode = "errand_act";
              f.pauseUntil = ts + 1650;
              f.speech = f.errand.bubbleWork || "Taking care of this...";
              f.speechUntil = ts + 2600;
              const npc = this.npcs.find(n => n.id === f.errand.targetNpcId);
              if (npc) {
                npc.pauseUntil = Math.max(npc.pauseUntil || 0, ts + 2600);
                if (f.errand.npcReply) {
                  npc.speech = f.errand.npcReply;
                  npc.speechUntil = ts + 2800;
                }
              }
            } else {
              f.mode = "social_chat";
              f.pauseUntil = ts + 3400 + Math.random() * 2200;
              const chat = this.hooks?.getCompanionChat
                ? this.hooks.getCompanionChat(f.id, this.def.service || this.locationId, f.targetRef)
                : null;
              if (chat?.line) {
                f.speech = chat.line;
                f.speechUntil = ts + 3200;
                if (chat.reply && f.targetRef?.obj) {
                  f.replyPending = {
                    at: ts + 1050,
                    targetKind: f.targetRef.kind,
                    targetRef: f.targetRef.obj,
                    text: chat.reply
                  };
                }
              }
            }
          }
          continue;
        }

        if (f.mode === "errand_act") {
          if (ts >= (f.pauseUntil || 0)) {
            const err = f.errand;
            f.errand = null;
            f.errandCount = (f.errandCount || 0) + 1;
            let res = null;
            try { res = err?.execute ? err.execute() : null; } catch (_) {}
            f.speech = res?.bubble || err?.bubbleDone || "All set!";
            f.speechUntil = ts + 3400;
            if (res?.ok && this.hooks?.onCompanionErrandDone) {
              this.hooks.onCompanionErrandDone(res);
            }
            f.mode = "idle";
            f.nextThinkAt = ts + 2600 + Math.random() * 1400;
          }
          continue;
        }

        if (f.mode === "social_chat") {
          if (ts >= (f.pauseUntil || 0)) {
            f.mode = "idle";
            f.targetRef = null;
            f.nextThinkAt = ts + 1600 + Math.random() * 2200;
          }
          continue;
        }

        // Idle: decide next errand or social conversation!
        if (ts < (f.nextThinkAt || 0)) continue;
        f.nextThinkAt = ts + 2500 + Math.random() * 1500;

        if ((f.errandCount || 0) < 3 && this.hooks?.planCompanionErrand) {
          const errand = this.hooks.planCompanionErrand(f.id, this.def.service || this.locationId);
          if (errand && errand.targetNpcId) {
            // Local shopkeepers handle all counters for their service.
            const targetNpc = this.npcs.find(n => n.id === errand.targetNpcId) || (this.def.service && this.npcs[0]);
            if (targetNpc) errand.targetNpcId = targetNpc.id;
            if (targetNpc) {
              const dest = this.findFreeApproachTileForNpc(targetNpc, f.id);
              if (dest) {
                const path = (dest.x === f.x && dest.y === f.y)
                  ? []
                  : this.findPath(f.x, f.y, dest.x, dest.y);
                if (path.length || (dest.x === f.x && dest.y === f.y)) {
                  f.errand = errand;
                  f.destX = dest.x;
                  f.destY = dest.y;
                  f.path = path;
                  f.moveAcc = 0;
                  f.mode = "errand_walk";
                  f.speech = errand.bubbleWalk || "Be right back!";
                  f.speechUntil = ts + 2600;
                  continue;
                }
              }
            }
          }
        }

        // Otherwise wander to socialize with NPCs, tavern/market crowd, or fellow companions
        const pool = [];
        for (const n of this.npcs) {
          pool.push({ key: `npc:${n.id}`, kind: "npc", id: n.id, name: n.name, obj: n, tx: n.x, ty: n.y, isCounter: !!n.behindCounter });
        }
        for (const w of this.wanderers) {
          pool.push({ key: `w:${w.name}`, kind: "wanderer", id: w.name, name: w.name, obj: w, tx: w.x, ty: w.y });
        }
        for (const peer of (this.partyFollowers || [])) {
          if (peer.id !== f.id) {
            pool.push({ key: `c:${peer.id}`, kind: "companion", id: peer.id, name: peer.name, obj: peer, tx: peer.x, ty: peer.y });
          }
        }
        const filtered = pool.length > 1 ? pool.filter(p => p.key !== f.lastTargetKey) : pool;
        const pick = filtered[Math.floor(Math.random() * filtered.length)];
        if (pick) {
          const dest = pick.isCounter
            ? this.findFreeApproachTileForNpc(pick.obj, f.id)
            : this.findFreeAdjacentTile(pick.tx, pick.ty, f.id);
          if (dest) {
            const path = (dest.x === f.x && dest.y === f.y)
              ? []
              : this.findPath(f.x, f.y, dest.x, dest.y);
            if (path.length || (dest.x === f.x && dest.y === f.y)) {
              f.lastTargetKey = pick.key;
              f.targetRef = pick;
              f.destX = dest.x;
              f.destY = dest.y;
              f.path = path;
              f.moveAcc = 0;
              f.mode = "social_walk";
              if (pick.kind === "wanderer") {
                const arrival = ts + 1000 * path.length / f.speed;
                pick.obj.pauseUntil = Math.max(pick.obj.pauseUntil || 0, arrival + 3800);
              }
            }
          }
        }
      }
    },

    getCompanionMode(compId) {
      const f = (this.partyFollowers || []).find(p => p && p.id === compId);
      return f?.mode || "follow";
    },

    creatureBark(f, kind) {
      const key = `${f?.formId || ""} ${f?.name || ""} ${f?.id || ""}`.toLowerCase();
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      let table;
      if (/wolf|hound|dog|worg|timber/.test(key)) {
        table = {
          explore: ["*sniffs the air*", "*low growl, ears perked*", "*pads forward, nose to the ground*"],
          move: ["*woof!*", "*trots ahead*"],
          arrive: ["*pants, ears alert*", "*low ruff*"],
          recall: ["*yips and bounds back*", "*trots back to heel*"],
          alert: ["*sharp bark!*", "*snarls toward the brush!*"]
        };
      } else if (/wraith|spectral|ghost|shade|spirit|phantom|banshee/.test(key)) {
        table = {
          explore: ["*hollow, drifting sigh...*", "*pale mist curls silently*", "*faint, echoing whisper...*"],
          move: ["*glides through the air...*", "*cold, silent drift*"],
          arrive: ["*hovers in eerie stillness*", "*faint spectral hum...*"],
          recall: ["*drifts back like cold fog*", "*wisps gather silently*"],
          alert: ["*chilling, hollow wail!*", "*mist flares with cold light*"]
        };
      } else if (/skeleton|bone|zombie|ghoul|undead/.test(key)) {
        table = {
          explore: ["*dry bones clatter*", "*hollow rattle...*"],
          move: ["*clack-clack-clack*", "*stiff, rattling march*"],
          arrive: ["*stands still, jaw clicking*", "*bones settle*"],
          recall: ["*rattles back into formation*", "*clattering footsteps*"],
          alert: ["*sharp rattle of bone!*", "*hisses through clenched teeth*"]
        };
      } else if (/owl|raven|crow|hawk|eagle|falcon|bird/.test(key)) {
        table = {
          explore: ["*soft hoot in the breeze*", "*glides silently overhead*", "*tilts head, scanning*"],
          move: ["*flutters onward*", "*wingbeats overhead*"],
          arrive: ["*perches and ruffles feathers*", "*quiet hoot*"],
          recall: ["*swoops back down*", "*soft wingbeats*"],
          alert: ["*sharp screech!*", "*shrill warning cry!*"]
        };
      } else if (/bear|boar/.test(key)) {
        table = {
          explore: ["*heavy snort, sniffing*", "*low, rumbling grunt*", "*lumbering footsteps*"],
          move: ["*gruff huff!*", "*heavy trot*"],
          arrive: ["*huffs and stamps*", "*deep rumble*"],
          recall: ["*lumbers back*", "*low grunt*"],
          alert: ["*thunderous roar!*", "*snorts and bristles!*"]
        };
      } else if (/panther|cat|lynx|lion|tiger|sabre|cougar|leopard/.test(key)) {
        table = {
          explore: ["*silent, stalking prowl*", "*tail flicks, eyes narrowed*", "*low purring rumble*"],
          move: ["*pads silently forward*", "*sleek bound*"],
          arrive: ["*crouches low, tail twitching*", "*quiet hiss*"],
          recall: ["*bounds silently back*", "*soft chuff*"],
          alert: ["*sharp yowl!*", "*snarls, claws bared!*"]
        };
      } else if (/spider|bat|rat|swarm|insect|beetle|scorpion/.test(key)) {
        table = {
          explore: ["*faint skittering...*", "*chitinous clicks*", "*nervous squeak*"],
          move: ["*scuttles ahead*", "*quick skittering*"],
          arrive: ["*crouches, antennae twitching*", "*quiet chitter*"],
          recall: ["*scuttles back*", "*quick chittering*"],
          alert: ["*sharp hiss and clicks!*", "*shrill chittering!*"]
        };
      } else if (/treant|oak|elemental|golem|servitor|construct|stone|fire|water|earth|air|wisp/.test(key)) {
        table = {
          explore: ["*groaning bark and rustling leaves*", "*low elemental hum*", "*heavy stone footsteps*"],
          move: ["*crackle of arcane energy*", "*steady rumble*"],
          arrive: ["*settles with a deep hum*", "*stands like carved stone*"],
          recall: ["*pulses and drifts back*", "*lumbers back to heel*"],
          alert: ["*resonant chime of warning!*", "*surges with arcane crackle!*"]
        };
      } else if (/imp|fiend|nightmare|demon|hellhound|devil/.test(key)) {
        table = {
          explore: ["*sulphurous hiss...*", "*cackles softly*", "*ember-lit snort*"],
          move: ["*flits through shadow*", "*hooves strike sparks*"],
          arrive: ["*smolders quietly*", "*wicked chitter*"],
          recall: ["*snaps back in a curl of smoke*", "*low hiss*"],
          alert: ["*shrill, fiery shriek!*", "*snarls in a burst of sparks!*"]
        };
      } else if (/stag|elk|deer|horse|steed/.test(key)) {
        table = {
          explore: ["*antlers raised, sniffing the wind*", "*soft hoofbeat*", "*alert snort*"],
          move: ["*bounds gracefully*", "*steady trot*"],
          arrive: ["*stamps a hoof*", "*quiet snort*"],
          recall: ["*trots back to your side*", "*gentle whinny*"],
          alert: ["*sharp warning snort!*", "*rears slightly, antlers low!*"]
        };
      } else if (/snake|serpent|viper|drake|wyvern|dragon/.test(key)) {
        table = {
          explore: ["*sibilant hiss...*", "*slithers silently through the grass*", "*forked tongue flicks*"],
          move: ["*glides forward*", "*low hiss*"],
          arrive: ["*coils and watches*", "*quiet hiss*"],
          recall: ["*slithers back*", "*hisses softly*"],
          alert: ["*sharp, menacing hiss!*", "*flares hood with a hiss!*"]
        };
      } else {
        table = {
          explore: ["*sniffs and scans the area*", "*alerts its senses*", "*prowls nearby*"],
          move: ["*moves out*", "*pads forward*"],
          arrive: ["*holds position*", "*waits alertly*"],
          recall: ["*returns to your side*", "*falls back in step*"],
          alert: ["*sharp warning cry!*", "*alerts to danger!*"]
        };
      }
      return pick(table[kind] || table.explore);
    },

    commandExplore(compId) {
      if (!this.active) return { ok: false, reason: "inactive" };
      const f = (this.partyFollowers || []).find(p => p && p.id === compId);
      if (!f || f.downed) return { ok: false, reason: "unavailable" };
      const now = performance.now();
      this.exploreRecalled = false;
      if (f.mode === "explore") {
        f.mode = "follow";
        this.exploringCompIds.delete(compId);
        f.path = [];
        f.moveAcc = 0;
        f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "recall") : "Back on your flank!";
        f.speechUntil = now + 2200;
        return { ok: true, name: f.name, exploring: false };
      }
      f.mode = "explore";
      this.exploringCompIds.add(compId);
      f.errand = null;
      f.targetRef = null;
      f.replyPending = null;
      f.path = [];
      f.moveAcc = 0;
      f.explorePauseUntil = now + 60;
      f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "explore") : "Scouting ahead!";
      f.speechUntil = now + 2400;
      return { ok: true, name: f.name, exploring: true };
    },

    commandMoveTo(compId, tx, ty) {
      if (!this.active) return { ok: false, reason: "inactive" };
      const f = (this.partyFollowers || []).find(p => p && p.id === compId);
      if (!f || f.downed) return { ok: false, reason: "unavailable" };
      const gx = Math.max(1, Math.min(COLS - 2, Math.floor(tx)));
      const gy = Math.max(1, Math.min(ROWS - 2, Math.floor(ty)));
      let dest = null;
      if (this.isWalkable(gx, gy)) {
        dest = { x: gx, y: gy };
      } else {
        let bestDist = Infinity;
        for (let r = 1; r <= 2 && !dest; r++) {
          for (let dy = -r; dy <= r; dy++) {
            for (let dx = -r; dx <= r; dx++) {
              const cx = gx + dx, cy = gy + dy;
              if (this.isWalkable(cx, cy)) {
                const d = Math.hypot(dx, dy);
                if (d < bestDist) {
                  bestDist = d;
                  dest = { x: cx, y: cy };
                }
              }
            }
          }
        }
      }
      if (!dest) return { ok: false, reason: "blocked" };
      const path = (dest.x === f.x && dest.y === f.y) ? [] : this.findPath(f.x, f.y, dest.x, dest.y);
      if (!path.length && !(dest.x === f.x && dest.y === f.y)) {
        return { ok: false, reason: "unreachable" };
      }
      const now = performance.now();
      this.exploreRecalled = false;
      this.exploringCompIds.delete(compId);
      f.mode = "move_hold";
      f.errand = null;
      f.targetRef = null;
      f.replyPending = null;
      f.destX = dest.x;
      f.destY = dest.y;
      f.path = path;
      f.moveAcc = 0;
      f.announceArrive = path.length > 0;
      f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "move") : "Moving there!";
      f.speechUntil = now + 2200;
      return { ok: true, name: f.name, x: dest.x, y: dest.y };
    },

    handleMoveCommandClick(compId, clientX, clientY, rect) {
      if (!this.active || !rect || !rect.width || !rect.height) return { ok: false, reason: "inactive" };
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      if (px < 0 || py < 0 || px > rect.width || py > rect.height) return { ok: false, reason: "outside" };
      const tx = Math.floor((px / rect.width) * COLS);
      const ty = Math.floor((py / rect.height) * ROWS);
      return this.commandMoveTo(compId, tx, ty);
    },

    recallParty() {
      if (!this.active) {
        return { anyRecalled: false, count: 0 };
      }
      const now = performance.now();
      const isLiving = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      this.exploreRecalled = true;
      this.exploringCompIds.clear();
      this.lastHeroMoveTs = now;
      let count = 0;
      let firstLiving = null;
      const { dirX, dirY } = this.getHeroHeading();
      const occupied = new Set([`${this.hero.x},${this.hero.y}`]);
      for (const f of (this.partyFollowers || [])) {
        if (!f) continue;
        if (!firstLiving && !f.downed) firstLiving = f;
        const wasAway = (f.mode === "explore" || f.mode === "move_hold" || f.mode === "errand_walk" || f.mode === "errand_act" || f.mode === "social_walk" || f.mode === "social_chat");
        f.mode = "follow";
        f.errand = null;
        f.targetRef = null;
        f.replyPending = null;
        f.path = [];
        f.moveAcc = 0;
        f.announceArrive = false;
        f.recallUntil = isLiving ? (now + 8000) : 0;
        const ownerAnchor = (f.isSummon && f.ownerId && f.ownerId !== "hero")
          ? (this.partyFollowers.find(p => p.id === f.ownerId) || this.hero)
          : this.hero;
        const spot = this.pickOrganicFollowerTile(f, dirX, dirY, occupied, ownerAnchor);
        occupied.add(`${spot.x},${spot.y}`);
        f.x = spot.x;
        f.y = spot.y;
        f.destX = spot.x;
        f.destY = spot.y;
        if (wasAway) count++;
      }
      if (firstLiving) {
        firstLiving.speech = (firstLiving.isSummon || firstLiving.formId) ? this.creatureBark(firstLiving, "recall") : "Regrouping, captain!";
        firstLiving.speechUntil = now + 2600;
      }
      return { anyRecalled: count > 0, count };
    },

    updateOutskirtsExplorers(ts, dt) {
      if (!this.active) return;
      if (global.OAKHAVEN?.CampRest?.isActive?.()) return;
      if (this.activeRandomEncounter?.phase === "animating") return;
      if (this.hooks?.isBlocked && this.hooks.isBlocked()) return;

      const taken = new Set([`${this.hero.x},${this.hero.y}`]);
      for (const peer of (this.partyFollowers || [])) {
        if (peer) taken.add(`${Math.round(peer.destX ?? peer.x)},${Math.round(peer.destY ?? peer.y)}`);
      }

      const barks = [
        "Checking the brush...",
        "Fresh tracks over here.",
        "Keeping watch on the flank.",
        "Let's scout ahead a pace.",
        "Wind's carrying strange scents...",
        "Hmm, something glinted nearby."
      ];

      (this.partyFollowers || []).forEach((f) => {
        if (!f || f.downed) return;
        if (f.mode === "move_hold") {
          if (f.path && f.path.length) {
            f.moveAcc = (f.moveAcc || 0) + 3.2 * dt;
            while (f.moveAcc >= 1 && f.path.length) {
              f.moveAcc -= 1;
              const step = f.path.shift();
              if (step && this.canStep(f.x,f.y,f.x+step.dx,f.y+step.dy)) {
                f.x += step.dx;
                f.y += step.dy;
              }
            }
            if (!f.path.length) {
              f.moveAcc = 0;
              if (f.announceArrive) {
                f.announceArrive = false;
                f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "arrive") : "In position!";
                f.speechUntil = ts + 2000;
              }
            }
          }
          return;
        }
        if (f.mode !== "explore") return;
        if (f.path && f.path.length) {
          f.moveAcc = (f.moveAcc || 0) + 2.05 * dt;
          while (f.moveAcc >= 1 && f.path.length) {
            f.moveAcc -= 1;
            const step = f.path.shift();
            if (step && this.canStep(f.x,f.y,f.x+step.dx,f.y+step.dy)) {
              f.x += step.dx;
              f.y += step.dy;
            }
          }
          if (!f.path.length) {
            f.moveAcc = 0;
            f.explorePauseUntil = ts + 2400 + Math.random() * 2000;
            if (!this.dialogueQueue && Math.random() < 0.34 && ts > (f.speechUntil || 0)) {
              f.speech = (f.isSummon || f.formId) ? this.creatureBark(f, "explore") : barks[Math.floor(Math.random() * barks.length)];
              f.speechUntil = ts + 2600;
            }
          }
          return;
        }

        if (ts < (f.explorePauseUntil || 0)) return;
        f.explorePauseUntil = ts + 2200 + Math.random() * 1800;

        // Pick a safe walkable spot on the map to wander & explore
        const re = this.activeRandomEncounter;
        const candidates = [];
        const nearRe = [];
        for (let y = 2; y <= ROWS - 3; y++) {
          for (let x = 2; x <= COLS - 3; x++) {
            if (!this.isWalkable(x, y) || this.isExit(x, y)) continue;
            if (taken.has(`${x},${y}`)) continue;
            if (this.findTriggerZoneAtTile(x, y) || this.findSceneZoneAtTile(x, y)) continue;
            const dSelf = Math.hypot(x - f.x, y - f.y);
            if (dSelf >= 2.0 && dSelf <= 9.0) {
              candidates.push({ x, y });
              if (re && re.phase === "armed" && Math.hypot(x - re.x, y - re.y) <= 2.2) {
                nearRe.push({ x, y });
              }
            }
          }
        }
        const pickPool = (nearRe.length && Math.random() < 0.28) ? nearRe : candidates;
        if (pickPool.length) {
          const dest = pickPool[Math.floor(Math.random() * pickPool.length)];
          const path = this.findPath(f.x, f.y, dest.x, dest.y);
          if (path.length) {
            taken.add(`${dest.x},${dest.y}`);
            f.destX = dest.x;
            f.destY = dest.y;
            f.path = path;
            f.moveAcc = 0;
          }
        }
      });
    },

    startRandomEncounterAnimation(enc, triggeredBy, ts) {
      if (!enc || enc.phase !== "armed") return;
      this.stopWalk();
      this.cancelDialogueSequence();
      const now = ts || performance.now();
      enc.phase = "animating";
      enc.animStartTs = now;
      enc.triggeredBy = triggeredBy || "hero";
      if (this.hooks?.sfx) {
        this.hooks.sfx(enc.kind === "ambush" ? "sword" : "scroll");
      }

      if (enc.kind === "ambush") {
        const cx = this.hero.x;
        const cy = this.hero.y;
        const n = Math.max(3, Math.min(5, enc.entry?.count || 4));
        const actors = [];
        const baseAngle = Math.atan2(enc.y - cy, enc.x - cx);
        for (let i = 0; i < n; i++) {
          const ang = baseAngle + (i * (Math.PI * 2)) / n;
          const startDist = 4.6 + (i % 2) * 0.9;
          const endDist = i === 0 ? 1.55 : 1.78;
          const sx = Math.max(0.8, Math.min(COLS - 1.8, cx + Math.cos(ang) * startDist));
          const sy = Math.max(0.8, Math.min(ROWS - 1.8, cy + Math.sin(ang) * startDist));
          const tx = Math.max(0.8, Math.min(COLS - 1.8, cx + Math.cos(ang) * endDist));
          const ty = Math.max(0.8, Math.min(ROWS - 1.8, cy + Math.sin(ang) * endDist));
          actors.push({
            isLeader: i === 0,
            name: i === 0 ? (enc.entry.leaderName || "Ambush Leader") : (enc.entry.enemyName || "Raider"),
            icon: i === 0 ? (enc.entry.leaderIcon || enc.entry.icon) : (enc.entry.minionIcon || enc.entry.icon),
            img: i === 0 ? enc.entry.leaderImg : enc.entry.minionImg,
            rx: sx,
            ry: sy,
            tx,
            ty,
            walkCycle: i * 1.1,
            isMoving: true,
            speech: ""
          });
        }
        enc.actors = actors;

        // Party reaction bark
        const alive = (this.partyFollowers || []).filter(f => f && !f.downed);
        if (alive.length && enc.entry?.companionReaction) {
          const nonCreature = alive.find(f => !f.isSummon && !f.formId);
          const speaker = (triggeredBy && typeof triggeredBy === "object" && !triggeredBy.downed)
            ? triggeredBy
            : (nonCreature || alive[0]);
          speaker.speech = (speaker.isSummon || speaker.formId) ? this.creatureBark(speaker, "alert") : enc.entry.companionReaction;
          speaker.speechUntil = now + 1900;
        }
      } else {
        // Discovery prop callout
        const alive = (this.partyFollowers || []).filter(f => f && !f.downed);
        if (alive.length) {
          const nonCreature = alive.find(f => !f.isSummon && !f.formId);
          const speaker = (triggeredBy && typeof triggeredBy === "object" && !triggeredBy.downed)
            ? triggeredBy
            : (nonCreature || alive[0]);
          speaker.speech = (speaker.isSummon || speaker.formId) ? this.creatureBark(speaker, "alert") : (enc.entry?.companionCallout || enc.entry?.discoverLine || "Look what we found!");
          speaker.speechUntil = now + 1800;
        }
      }
    },

    updateRandomEncounter(ts, dt) {
      const enc = this.activeRandomEncounter;
      const le = global.OAKHAVEN?.LivingEncounters;
      if(enc?.scenePending){
        const terrainScore=sceneTerrain(this.def);
        if(this.terrainPending()||(!terrainScore&&ts<enc.sceneDeadline))return;
        enc.scenePending=false;
        le?.initEncounter(enc,{def:this.def,now:ts,hero:this.hero,terrainScore,
          reserved:this.getActiveQuestSpots().map(p=>({x:p.x,y:p.y})),
          isWalkableFn:(x,y)=>this.isWalkable(x,y),
          findPathFn:(x1,y1,x2,y2)=>this.findPath(x1,y1,x2,y2)});
        return;
      }

      // At most one passing group per road visit.
      if (!enc || enc.phase === "done") {
        if (
          this.def?.isOutskirts && !this.def?.isSettlement && this.locationId !== "outskirts" &&
          !this.dynamicRoadSpawnedThisVisit && !this.hooks?.isBlocked?.() &&
          ts >= (this.nextDynamicRoadCheckTs || 0)
        ) {
          this.nextDynamicRoadCheckTs = ts + 14000 + Math.random() * 4000;
          if (Math.random() < 0.28 && global.OAKHAVEN?.OutskirtsEncounters?.rollDynamicRoadEvent) {
            const dyn = global.OAKHAVEN.OutskirtsEncounters.rollDynamicRoadEvent(
              this.locationId,
              this.def,
              this.hero,
              (x, y) => this.isWalkable(x, y),
              this.hooks?.getSeenOutskirtsEncounters ? this.hooks.getSeenOutskirtsEncounters() : [],
              { metTravelers: this.hooks?.getMetTravelers?.(), isNight: !!global.OAKHAVEN?.getWorldTime?.()?.isNight }
            );
            if (dyn && le?.initEncounter) {
              le.initEncounter(dyn, {
                hero: this.hero,
                def: this.def,
                now: ts,
                isWalkableFn: (x, y) => this.isWalkable(x, y),
                findPathFn: (x1, y1, x2, y2) => this.findPath(x1, y1, x2, y2)
              });
              // Announce only a successfully initialized, visible road actor.
              if (dyn.phase !== "walking" || !(dyn.merchantActor || dyn.actors.length) || !dyn.roadPath?.length) return;
              this.activeRandomEncounter = dyn;
              this.dynamicRoadSpawnedThisVisit = true;
              this.hooks?.toast?.(dyn.entry.discoverLine || "Movement down the road ahead!", "info");
            }
          }
        }
        return;
      }

      if (le?.update && enc.liveReady) {
        le.update(enc, this, ts, dt);
        return;
      }

      if (enc.phase === "armed") {
        if (this.hooks?.isBlocked && this.hooks.isBlocked()) return;
        const dHero = Math.hypot(this.hero.x - enc.x, this.hero.y - enc.y);
        if (dHero <= (enc.triggerRadius || 0.95)) {
          this.startRandomEncounterAnimation(enc, "hero", ts);
          return;
        }
        for (const f of (this.partyFollowers || [])) {
          if (!f || f.downed || (f.mode !== "explore" && f.mode !== "move_hold")) continue;
          const dComp = Math.hypot(f.rx - enc.x, f.ry - enc.y);
          if (dComp <= 0.95) {
            this.startRandomEncounterAnimation(enc, f, ts);
            return;
          }
        }
        return;
      }

      if (enc.phase === "animating") {
        const elapsed = ts - (enc.animStartTs || ts);
        if (enc.kind === "ambush") {
          let allArrived = true;
          for (const a of (enc.actors || [])) {
            const dx = a.tx - a.rx;
            const dy = a.ty - a.ry;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.05) {
              allArrived = false;
              a.isMoving = true;
              const step = Math.min(dist, 4.8 * dt);
              a.rx += (dx / dist) * step;
              a.ry += (dy / dist) * step;
              a.walkCycle = (a.walkCycle || 0) + dt * 15;
            } else {
              a.rx = a.tx;
              a.ry = a.ty;
              a.isMoving = false;
              a.walkCycle = 0;
            }
          }
          if ((elapsed >= 850 || allArrived) && enc.actors?.[0] && !enc.actors[0].speech) {
            enc.actors[0].speech = enc.entry?.cry || "AMBUSH! ATTACK!";
          }
          if (elapsed >= 2200 && !enc.launched) {
            enc.launched = true;
            enc.phase = "done";
            if (this.hooks?.onRandomMapEncounter) {
              this.hooks.onRandomMapEncounter(enc, this.locationId, this.hero.x, this.hero.y);
            }
          }
        } else {
          if (elapsed >= 920 && !enc.launched) {
            enc.launched = true;
            enc.phase = "done";
            if (this.hooks?.onRandomMapEncounter) {
              this.hooks.onRandomMapEncounter(enc, this.locationId, this.hero.x, this.hero.y);
            }
          }
        }
      }
    },

    updateActors(ts) {
      const dt = Math.min(0.1, Math.max(0.001, (ts - (this.lastTickTs || ts)) / 1000));
      this.lastTickTs = ts;
      if(this.terrainPending())return;
      this.reconcileTerrain();

      this.updateDialogueSequence(ts);
      this.updateLivingCompanions(ts, dt);
      this.updateOutskirtsExplorers(ts, dt);
      if(this.def.isOutskirts&&!this.def.isSettlement&&!this.def.district&&ts>(this._nextTerrainFollow||0)){
        this._nextTerrainFollow=ts+160;this.updatePartyFollowers();
      }
      this.updateRandomEncounter(ts, dt);

      const hdx = this.hero.x - this.hero.rx;
      const hdy = this.hero.y - this.hero.ry;
      const hDist = Math.hypot(hdx, hdy);
      if (hDist > 0.03) {
        const hStep = Math.min(hDist, 6.2 * dt);
        this.hero.rx += (hdx / hDist) * hStep;
        this.hero.ry += (hdy / hDist) * hStep;
        this.hero.isMoving = true;
        this.hero.walkCycle = (this.hero.walkCycle || 0) + dt * 13.5;
      } else {
        this.hero.rx = this.hero.x;
        this.hero.ry = this.hero.y;
        this.hero.isMoving = false;
        this.hero.walkCycle = 0;
      }

      const isLivingLoc = LIVING_TOWN_INTERIORS.has(this.def?.service || this.locationId);
      for (const f of (this.partyFollowers || [])) {
        const fdx = f.x - f.rx;
        const fdy = f.y - f.ry;
        const fDist = Math.hypot(fdx, fdy);
        const speed = f.mode === "move_hold"
          ? 3.2
          : f.mode === "explore"
            ? 2.15
            : (isLivingLoc && f.mode !== "follow" ? (f.speed || 2.3) : 4.5);
        if (fDist > 0.035) {
          const fStep = Math.min(fDist, speed * dt);
          f.rx += (fdx / fDist) * fStep;
          f.ry += (fdy / fDist) * fStep;
          f.isMoving = true;
          f.walkCycle = (f.walkCycle || 0) + dt * (f.mode === "explore" ? 9.5 : 12.5);
        } else {
          f.rx = f.x;
          f.ry = f.y;
          f.isMoving = false;
          f.walkCycle = 0;
        }
      }

      for (const npc of this.npcs) {
        if (!npc.waypoints || npc.waypoints.length <= 1 || npc.speed <= 0) {
          npc.isMoving = false;
          continue;
        }
        const pauseForHero=this.def.marketLocation ? this.targetNpcId===npc.id :
          Math.hypot(this.hero.x - npc.x, this.hero.y - npc.y) <= (npc.behindCounter ? 2.4 : 1.8);
        if (pauseForHero || this.hoverNpcId === npc.id) {
          npc.isMoving = false;
          continue;
        }
        if (ts < npc.pauseUntil) {
          npc.isMoving = false;
          continue;
        }
        const target = npc.waypoints[npc.wpIdx % npc.waypoints.length];
        const dx = target.x - npc.x;
        const dy = target.y - npc.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 0.06) {
          npc.x = target.x;
          npc.y = target.y;
          npc.isMoving = false;
          npc.wpIdx = (npc.wpIdx + 1) % npc.waypoints.length;
          npc.pauseUntil = ts + (this.def.marketLocation ? 850+Math.random()*1700 : 1800+Math.random()*2600);
          if (npc.barks && npc.barks.length && Math.random() < 0.35 && ts > npc.speechUntil) {
            npc.speech = npc.barks[Math.floor(Math.random() * npc.barks.length)];
            npc.speechUntil = ts + 2800;
          }
        } else {
          npc.isMoving = true;
          const step = Math.min(dist, npc.speed * dt);
          npc.x += (dx / dist) * step;
          npc.y += (dy / dist) * step;
        }
      }

      for (const w of this.wanderers) {
        if (w.pedestrian) {
          global.OAKHAVEN.Streets.walk(this,w,ts,dt);
          continue;
        }
        if (!w.stops || !w.stops.length) {
          w.isMoving = false;
          continue;
        }
        if (ts < w.pauseUntil) {
          w.isMoving = false;
          continue;
        }
        const target = w.stops[w.stopIdx % w.stops.length];
        // Preserve Oakhaven's stops, pauses and conversations, taking the aisles
        // between them instead of cutting diagonally through furniture.
        let next=target;
        if (this.def.districtId || this.def.marketLocation) {
          if (!w.route) {
            let x=Math.round(w.x), y=Math.round(w.y);
            w.route=this.findPath(x,y,target.x,target.y).map(step=>{
              x+=step.dx; y+=step.dy;
              return {x,y};
            });
          }
          next=w.route[0] || target;
        }
        const dx = next.x - w.x;
        const dy = next.y - w.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 0.08) {
          w.x = next.x;
          w.y = next.y;
          if(w.route?.length) w.route.shift();
          if(w.route?.length) continue;
          w.route=null;
          w.isMoving = false;
          w.stopIdx = (w.stopIdx + 1) % w.stops.length;
          w.pauseUntil = ts + 2400 + Math.random() * 3200;
          if(this.def.marketLocation){
            global.OAKHAVEN.SettlementMarkets.browse(this,w,target,ts);
          } else if (w.barks && w.barks.length && Math.random() < 0.45 && ts > w.speechUntil) {
            w.speech = w.barks[Math.floor(Math.random() * w.barks.length)];
            w.speechUntil = ts + 2600;
            const nearMerch = this.npcs.find(n => Math.hypot(n.x - w.x, n.y - w.y) <= 2.6);
            if (nearMerch && nearMerch.barks?.length && ts > nearMerch.speechUntil) {
              nearMerch.speech = nearMerch.barks[Math.floor(Math.random() * nearMerch.barks.length)];
              nearMerch.speechUntil = ts + 2600;
              nearMerch.pauseUntil = Math.max(nearMerch.pauseUntil, ts + 2200);
            }
          }
        } else {
          w.isMoving = true;
          const step = Math.min(dist, w.speed * dt);
          w.x += (dx / dist) * step;
          w.y += (dy / dist) * step;
        }
      }
    },

    render(ctx, w, h, ts) {
      if (!this.active || !this.def) return;
      this.updateActors(ts);
      global.OAKHAVEN?.CampRest?.update?.(this, ts);
      const pan=this.pan;
      if(!pan || ts-pan.start>=360) {
        this.pan=null;
        this.paint(ctx,w,h,ts);
        return;
      }
      const t=Math.max(0,(ts-pan.start)/360);
      const ease=t*t*(3-2*t);
      const dx=pan.dir==="east"?w:pan.dir==="west"?-w:0;
      const dy=pan.dir==="south"?h:pan.dir==="north"?-h:0;
      ctx.save();
      ctx.translate(-dx*ease,-dy*ease);
      ctx.drawImage(pan.frame,0,0,w,h);
      ctx.translate(dx,dy);
      ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();
      this.paint(ctx,w,h,ts);
      ctx.restore();
    },

    paint(ctx,w,h,ts) {
      const cw = w / COLS;
      const ch = h / ROWS;
      const pulse = 0.5 + 0.5 * Math.sin(ts / 340);

      // 1. Custom generated town interior map (falls back cleanly to sourcebook battlemap until generated!)
      const bgIm = getImg(this.def.customBgImg || this.def.bgImg, this.def.bgImg);
      const usingCustom = !!(bgIm && bgIm._ready && this.def.customBgImg && bgIm.src.indexOf(this.def.customBgImg) !== -1);
      if (bgIm && bgIm._ready) {
        if (usingCustom && this.def.frame) {
          global.OAKHAVEN.NortariaLayouts.draw(ctx, bgIm, this.def.frame, w, h);
        } else if (!usingCustom && this.def.bgCrop) {
          const c = this.def.bgCrop;
          ctx.drawImage(
            bgIm,
            bgIm.naturalWidth * c.sx,
            bgIm.naturalHeight * c.sy,
            bgIm.naturalWidth * c.sw,
            bgIm.naturalHeight * c.sh,
            0, 0, w, h
          );
        } else {
          ctx.drawImage(bgIm, 0, 0, w, h);
        }
        ctx.fillStyle = usingCustom ? "rgba(12, 10, 9, 0.08)" : "rgba(12, 10, 9, 0.18)";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = this.def.floorStyle === "wood" ? "#3b2314" : this.def.floorStyle === "grass" ? "#2d4425" : "#292524";
        ctx.fillRect(0, 0, w, h);
      }

      // Water is a property of painted art, independent of navigation and
      // settlement flags. Sample the exact same crop/flip as the background.
      const M=global.OAKHAVEN.MapTerrain;
      const fxBiome=this.def.nortariaBiome||this.def.fxTheme||this.def.zoneId||"";
      const waterMask=bgIm?._ready?M.fromImage(bgIm,usingCustom?this.def.customBgImg:this.def.bgImg,COLS,ROWS,{flip:usingCustom&&!!this.def.frame?.flipX,crop:!usingCustom?this.def.bgCrop:null,biome:fxBiome}):null;
      if(waterMask)M.drawWater(ctx,w,h,ts,waterMask);

      if (this.def.illustrated) {
        const streets=global.OAKHAVEN.Streets;
        if (bgIm?._ready && this.def.illustratedWeather) streets.weather(ctx,bgIm,ts,w,h,{skipWater:true});
        for(const door of this.npcs) {
          if(this.hoverNpcId===door.id || this.targetNpcId===door.id) {
            streets.highlight(ctx,door.lot,cw,ch,`${door.icon} ${door.name}`);
          }
        }
        streets.birds(ctx,ts,w,h);
      } else if (this.def.street) {
        const streets = global.OAKHAVEN.Streets;
        if (bgIm?._ready && !this.def.city) streets.weather(ctx,bgIm,ts,w,h,{skipWater:true});
        const tree=this.def.tree;
        if(this.def.city) streets.frontage(ctx,this.def.city,getImg(streets.root+"frontages.webp"),cw,ch);
        if(!this.def.city && !this.def.paintedCenter) streets.sprite(ctx,getImg(tree.src),tree.bounds,cw,ch,false);
        for (const door of this.npcs) {
          const lit=this.hoverNpcId===door.id || this.targetNpcId===door.id;
          streets.sprite(ctx,getImg(door.tokenImg),door.lot,cw,ch,lit);
        }
        if(this.def.city) streets.fixtures(ctx,this.def,getImg(streets.root+"civic.webp"),cw,ch);
        else if(!this.def.paintedCenter) streets.driftingLeaves(ctx,tree,cw,ch,ts);
        streets.birds(ctx,ts,w,h);
      }
      // 1.5 Live Map Environmental Animation Under-Layer (Wilderness Trails & Quest Entrances)
      if (this.def.isOutskirts && (this.def.isQuestEntrance || !this.def.isSettlement) && global.OAKHAVEN?.VttMapFX?.drawUnderTokens) {
        const theme = this.def.fxTheme || (this.def.zoneId === "thornwood" ? "forest" : this.def.zoneId) || "forest";
        global.OAKHAVEN.VttMapFX.drawUnderTokens(ctx, w, h, this.def.customBgImg || this.def.bgImg, theme, ts, null, waterMask);
      }

      // 2. Gather Exit Door Tiles (no yellow squares, door icon, or text — hover/long-press sunlight only)
      let eMinX = 99, eMaxX = -1, eMinY = 99, eMaxY = -1;
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          if (this.def.grid[y]?.[x] === "E") {
            if (x < eMinX) eMinX = x;
            if (x > eMaxX) eMaxX = x;
            if (y < eMinY) eMinY = y;
            if (y > eMaxY) eMaxY = y;
          }
        }
      }
      const hasTownExitDoor = eMaxX >= eMinX;

      if(this.def.marketLocation)global.OAKHAVEN.SettlementMarkets.ambience(ctx,w,h,ts,this.def.marketLocation);
      // 4. Townsfolk and customers
      const speechQueue = [];
      for (const wr of this.wanderers) {
        const sp = ts < wr.speechUntil ? wr.speech : "";
        const isHover = this.hoverWanderer === wr || this.targetWanderer === wr;
        this.drawToken(ctx, wr.x, wr.y, cw, ch, {
          icon: wr.icon,
          tokenImg: wr.tokenImg,
          color: wr.color,
          accent: isHover ? "#fde047" : "#e7e5e4",
          scale: this.def.city || this.def.marketLocation ? .34 : .40,
          label: wr.pedestrian ? "" : wr.name,
          highlight: isHover,
          isWanderer: true,
          isMoving: !!wr.isMoving,
          ts
        });
        if (sp) speechQueue.push({ gx: wr.x, gy: wr.y, scale: 0.40, text: sp, variant: "npc" });
      }

      // 2b. Warm Sunlight Edge Rays on Hover / Long-Press (no exit name/arrow spoilers)
      if (this.def.isOutskirts || hasTownExitDoor) {
        const exitList = this.def.isOutskirts && Array.isArray(this.def.triggerZones)
          ? this.def.triggerZones.filter(z => this.isTriggerZoneAccessible(z))
          : [];
        if (this.locationId === "outskirts") {
          exitList.push({ id: "tr_oakhaven_gate", dir: "south", x1: 7, y1: 10, x2: 10, y2: 11 });
        } else if (hasTownExitDoor) {
          exitList.push({ id: "tr_e_exit", dir: "south", x1: eMinX, y1: eMinY, x2: eMaxX, y2: eMaxY });
        }
        const revealAll = ts < (this.exitLightUntil || 0);
        const unit = Math.min(cw, ch);
        this._exitGlowAlpha = this._exitGlowAlpha || {};

        exitList.forEach((ex) => {
          const isLit = revealAll || this.hoverTriggerId === ex.id;
          // Some trails end at a landing inside the painting. Mark the actual
          // travel tile instead of illuminating an unreachable edge.
          if (ex.landing) {
            ctx.save();
            ctx.translate((ex.walkTo.x + .5) * cw, (ex.walkTo.y + .5) * ch);
            ctx.rotate({north:0,east:Math.PI/2,south:Math.PI,west:-Math.PI/2}[ex.dir]);
            ctx.fillStyle = "rgba(30,21,12,.78)";
            ctx.strokeStyle = isLit ? "#fff3bc" : "#dfbc76";
            ctx.lineWidth = Math.max(1,unit*.025);
            ctx.beginPath();
            ctx.arc(0,0,unit*.28,0,Math.PI*2);
            ctx.fill();
            ctx.stroke();
            ctx.lineWidth = unit*.055;
            ctx.beginPath();
            ctx.moveTo(-unit*.14,unit*.06);
            ctx.lineTo(0,-unit*.09);
            ctx.lineTo(unit*.14,unit*.06);
            ctx.stroke();
            ctx.restore();
            return;
          }
          const prevA = this._exitGlowAlpha[ex.id] || 0;
          const nextA = isLit
            ? Math.max(prevA + (1 - prevA) * 0.34, 0.48)
            : (prevA * 0.84);
          this._exitGlowAlpha[ex.id] = nextA < 0.01 ? 0 : nextA;
          const a = this._exitGlowAlpha[ex.id];
          if (a <= 0.01) return;

          const spotCx = ((ex.x1 + ex.x2 + 1) * 0.5) * cw;
          const spotCy = ((ex.y1 + ex.y2 + 1) * 0.5) * ch;
          const spanW = Math.max(cw * 2.4, (ex.x2 - ex.x1 + 1) * cw);
          const spanH = Math.max(ch * 2.2, (ex.y2 - ex.y1 + 1) * ch);

          let ox = spotCx, oy = -ch * 0.15, nx = 0, ny = 1, txV = 1, tyV = 0, halfSpan = spanW * 0.55;
          if (ex.dir === "south") {
            ox = spotCx; oy = h + ch * 0.15; nx = 0; ny = -1; txV = 1; tyV = 0; halfSpan = spanW * 0.55;
          } else if (ex.dir === "west") {
            ox = -cw * 0.15; oy = spotCy; nx = 1; ny = 0; txV = 0; tyV = 1; halfSpan = spanH * 0.55;
          } else if (ex.dir === "east") {
            ox = w + cw * 0.15; oy = spotCy; nx = -1; ny = 0; txV = 0; tyV = 1; halfSpan = spanH * 0.55;
          }

          const reach = unit * 3.2;
          ctx.save();
          ctx.globalCompositeOperation = "screen";

          // 1. Soft radial sun-bloom pouring inward from outside the map edge
          const bloom = ctx.createRadialGradient(ox, oy, unit * 0.15, ox, oy, reach);
          bloom.addColorStop(0, `rgba(255, 248, 214, ${(0.72 * a).toFixed(3)})`);
          bloom.addColorStop(0.35, `rgba(253, 214, 110, ${(0.38 * a).toFixed(3)})`);
          bloom.addColorStop(0.72, `rgba(245, 178, 56, ${(0.12 * a).toFixed(3)})`);
          bloom.addColorStop(1, "rgba(245, 178, 56, 0)");
          ctx.fillStyle = bloom;
          ctx.beginPath();
          ctx.arc(ox, oy, reach, 0, Math.PI * 2);
          ctx.fill();

          // 2. Crisp warm rim glow along the outer edge of the exit opening
          const edgeX1 = ox + txV * (-halfSpan), edgeY1 = oy + tyV * (-halfSpan);
          const edgeX2 = ox + txV * halfSpan, edgeY2 = oy + tyV * halfSpan;
          const rim = ctx.createLinearGradient(ox, oy, ox + nx * (unit * 0.85), oy + ny * (unit * 0.85));
          rim.addColorStop(0, `rgba(255, 251, 232, ${(0.88 * a).toFixed(3)})`);
          rim.addColorStop(1, "rgba(253, 224, 120, 0)");
          ctx.fillStyle = rim;
          ctx.beginPath();
          ctx.moveTo(edgeX1, edgeY1);
          ctx.lineTo(edgeX2, edgeY2);
          ctx.lineTo(edgeX2 + nx * (unit * 0.9), edgeY2 + ny * (unit * 0.9));
          ctx.lineTo(edgeX1 + nx * (unit * 0.9), edgeY1 + ny * (unit * 0.9));
          ctx.closePath();
          ctx.fill();

          // 3. Fanning volumetric golden sunbeam shafts
          for (let i = 0; i < 6; i++) {
            const frac = -0.82 + (i / 5) * 1.64;
            const sway = Math.sin(ts * 0.0022 + i * 1.15) * 0.08;
            const bOffset = (frac * 0.65) * halfSpan;
            const tipOffset = (frac * 1.32 + sway) * halfSpan;
            const beamLen = unit * (2.55 + (i % 2) * 0.55 + Math.sin(ts * 0.0026 + i) * 0.16);
            const sHalf = unit * 0.16;
            const eHalf = unit * 0.44;
            const bx = ox + txV * bOffset;
            const by = oy + tyV * bOffset;
            const txP = ox + nx * beamLen + txV * tipOffset;
            const tyP = oy + ny * beamLen + tyV * tipOffset;

            const rayGrad = ctx.createLinearGradient(bx, by, txP, tyP);
            rayGrad.addColorStop(0, `rgba(255, 246, 204, ${(0.44 * a).toFixed(3)})`);
            rayGrad.addColorStop(0.55, `rgba(253, 211, 102, ${(0.18 * a).toFixed(3)})`);
            rayGrad.addColorStop(1, "rgba(253, 211, 102, 0)");
            ctx.fillStyle = rayGrad;
            ctx.beginPath();
            ctx.moveTo(bx - txV * sHalf, by - tyV * sHalf);
            ctx.lineTo(bx + txV * sHalf, by + tyV * sHalf);
            ctx.lineTo(txP + txV * eHalf, tyP + tyV * eHalf);
            ctx.lineTo(txP - txV * eHalf, tyP - tyV * eHalf);
            ctx.closePath();
            ctx.fill();
          }

          // 4. Drifting golden sun-motes along the incoming light
          for (let m = 0; m < 7; m++) {
            const prog = ((ts * 0.00028 + m * 0.143) % 1);
            const spread = (Math.sin(m * 2.3 + ts * 0.0014) * 0.85) * halfSpan;
            const mx = ox + nx * (unit * (0.28 + prog * 2.1)) + txV * spread;
            const my = oy + ny * (unit * (0.28 + prog * 2.1)) + tyV * spread;
            const mAlpha = a * Math.sin(prog * Math.PI) * 0.65;
            ctx.fillStyle = `rgba(255, 249, 218, ${mAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(mx, my, Math.max(1.2, unit * 0.045), 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        });
      }

      // 2c. Diegetic Environmental Breadcrumbs near Active Quest Exit (no arrows or text)
      if (this.def.isOutskirts && this.activeQuestHint?.dir) {
        const hintExit = (this.def.triggerZones || []).find(z => z.dir === this.activeQuestHint.dir && this.isTriggerZoneAccessible(z));
        if (hintExit) {
          const unit = Math.min(cw, ch);
          const spotCx = ((hintExit.x1 + hintExit.x2 + 1) * 0.5) * cw;
          const spotCy = ((hintExit.y1 + hintExit.y2 + 1) * 0.5) * ch;
          let ox = spotCx, oy = ch * 0.12, nx = 0, ny = 1, txV = 1, tyV = 0;
          if (hintExit.dir === "south") { ox = spotCx; oy = h - ch * 0.12; nx = 0; ny = -1; txV = 1; tyV = 0; }
          else if (hintExit.dir === "west") { ox = cw * 0.12; oy = spotCy; nx = 1; ny = 0; txV = 0; tyV = 1; }
          else if (hintExit.dir === "east") { ox = w - cw * 0.12; oy = spotCy; nx = -1; ny = 0; txV = 0; tyV = 1; }

          const themeStr = String(this.activeQuestHint.fxTheme || "forest").toLowerCase();
          const isFire = /fire|lava|ash|volcan|ember/.test(themeStr);
          const isArcane = /arcane|crystal|void|mystic|ley|star/.test(themeStr);
          const isSwamp = /swamp|poison|bog|mire|marsh|shadowfen/.test(themeStr);
          const isFrost = /snow|ice|frost|glacier|blizzard/.test(themeStr);
          const isCrypt = /cave|crypt|undead|ruin|tomb|barrow/.test(themeStr);

          ctx.save();
          if (isFire) {
            for (let i = 0; i < 8; i++) {
              const p = ((ts * 0.00024 + i * 0.125) % 1);
              const drift = Math.sin(ts * 0.0018 + i * 1.9) * unit * 0.72;
              const px = ox + nx * unit * (0.2 + p * 2.35) + txV * drift;
              const py = oy + ny * unit * (0.2 + p * 2.35) + tyV * drift - Math.sin(p * Math.PI) * unit * 0.18;
              const al = Math.sin(p * Math.PI) * 0.56;
              ctx.fillStyle = i % 2 === 0 ? `rgba(251, 146, 60, ${al.toFixed(3)})` : `rgba(253, 224, 71, ${(al * 0.85).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, Math.max(1.5, unit * (0.045 + (i % 3) * 0.015)), 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (isArcane) {
            for (let i = 0; i < 7; i++) {
              const p = ((ts * 0.00019 + i * 0.143) % 1);
              const wave = Math.sin(ts * 0.0015 + i * 2.1) * unit * 0.65;
              const px = ox + nx * unit * (0.25 + p * 2.2) + txV * wave;
              const py = oy + ny * unit * (0.25 + p * 2.2) + tyV * wave;
              const al = Math.sin(p * Math.PI) * 0.52;
              ctx.fillStyle = i % 2 === 0 ? `rgba(192, 132, 252, ${al.toFixed(3)})` : `rgba(103, 232, 249, ${(al * 0.88).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, Math.max(1.4, unit * 0.05), 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (isSwamp) {
            for (let i = 0; i < 6; i++) {
              const p = ((ts * 0.00015 + i * 0.166) % 1);
              const bob = Math.sin(ts * 0.0016 + i * 2.4) * unit * 0.78;
              const px = ox + nx * unit * (0.3 + p * 2.1) + txV * bob;
              const py = oy + ny * unit * (0.3 + p * 2.1) + tyV * bob;
              const al = Math.sin(p * Math.PI) * 0.48;
              const wg = ctx.createRadialGradient(px, py, 0, px, py, unit * 0.19);
              wg.addColorStop(0, `rgba(190, 242, 100, ${al.toFixed(3)})`);
              wg.addColorStop(1, "rgba(134, 239, 172, 0)");
              ctx.fillStyle = wg;
              ctx.beginPath();
              ctx.arc(px, py, unit * 0.19, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (isFrost) {
            for (let i = 0; i < 9; i++) {
              const p = ((ts * 0.00028 + i * 0.111) % 1);
              const drift = Math.sin(ts * 0.0013 + i * 1.7) * unit * 0.9;
              const px = ox + nx * unit * (0.15 + p * 2.45) + txV * drift;
              const py = oy + ny * unit * (0.15 + p * 2.45) + tyV * drift;
              const al = Math.sin(p * Math.PI) * 0.52;
              ctx.fillStyle = `rgba(224, 242, 254, ${al.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, Math.max(1.3, unit * (0.038 + (i % 2) * 0.018)), 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (isCrypt) {
            // Subtle chill mist drifting out + 3 tiny stacked pebble-cairn dots along the trail edge
            for (let i = 0; i < 5; i++) {
              const p = ((ts * 0.00014 + i * 0.2) % 1);
              const drift = Math.sin(ts * 0.0011 + i * 2.2) * unit * 0.65;
              const px = ox + nx * unit * (0.25 + p * 2.0) + txV * drift;
              const py = oy + ny * unit * (0.25 + p * 2.0) + tyV * drift;
              const al = Math.sin(p * Math.PI) * 0.30;
              ctx.fillStyle = `rgba(203, 213, 225, ${al.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, unit * 0.24, 0, Math.PI * 2);
              ctx.fill();
            }
            const cxBase = ox + nx * unit * 0.72 + txV * unit * 0.62;
            const cyBase = oy + ny * unit * 0.72 + tyV * unit * 0.62;
            ctx.fillStyle = "rgba(226, 232, 240, 0.54)";
            [[0, 0, 0.085], [0, -0.09, 0.065], [0, -0.165, 0.045]].forEach(([dx, dy, r]) => {
              ctx.beginPath();
              ctx.arc(cxBase + dx * unit, cyBase + dy * unit, Math.max(1.5, unit * r), 0, Math.PI * 2);
              ctx.fill();
            });
          } else {
            // Forest / Sylvan / Default: gentle firefly/pollen motes + faint pale boot-track dots
            for (let i = 0; i < 6; i++) {
              const p = ((ts * 0.00017 + i * 0.166) % 1);
              const drift = Math.sin(ts * 0.0016 + i * 2.0) * unit * 0.7;
              const px = ox + nx * unit * (0.25 + p * 2.1) + txV * drift;
              const py = oy + ny * unit * (0.25 + p * 2.1) + tyV * drift;
              const al = Math.sin(p * Math.PI) * 0.50;
              ctx.fillStyle = `rgba(254, 240, 138, ${al.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, Math.max(1.3, unit * 0.046), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = "rgba(245, 230, 196, 0.34)";
            for (let step = 0; step < 3; step++) {
              const dist = unit * (0.45 + step * 0.42);
              const side = (step % 2 === 0 ? -1 : 1) * unit * 0.14;
              ctx.beginPath();
              ctx.arc(ox + nx * dist + txV * side, oy + ny * dist + tyV * side, Math.max(1.6, unit * 0.052), 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        }
      }

      // 5. Interactive NPC Tokens (painted circular hero tokens!)
      for (const npc of this.npcs) {
        if (npc.lot) continue;
        const isHover = this.hoverNpcId === npc.id || this.targetNpcId === npc.id;
        const sc = isHover ? 0.52 : 0.46;
        const sp = ts < npc.speechUntil && !(ts<npc.replyAt) ? npc.speech : "";
        this.drawToken(ctx, npc.x, npc.y, cw, ch, {
          icon: npc.icon,
          tokenImg: npc.tokenImg,
          fallbackImg: npc.fallbackImg,
          color: npc.color,
          accent: npc.accent,
          scale: sc,
          label: this.def.marketLocation && !isHover ? npc.role : npc.name,
          sublabel: npc.role,
          highlight: isHover,
          hasLead: npc.hasLead,
          isMoving: !!npc.isMoving,
          ts
        });
        if (sp) speechQueue.push({ gx: npc.x, gy: npc.y, scale: sc, text: sp, variant: "npc" });
      }

      // 5b. Uncompleted One-Time World-Graph Scene Props (bespoke on-map visuals, zero generic sparkles!)
      if (Array.isArray(this.def.sceneZones) && this.def.sceneZones.length) {
        const le = global.OAKHAVEN?.LivingEncounters;
        for (const sz of this.def.sceneZones) {
          if (this.hooks?.isSceneCompleted && this.hooks.isSceneCompleted(sz.sceneId)) continue;
          const sx = ((sz.x1 + sz.x2 + 1) * 0.5) * cw;
          const sy = ((sz.y1 + sz.y2 + 1) * 0.5) * ch;
          const hovered = this.hoverTriggerLabel === `${sz.icon || "🧭"} ${sz.label || "Landmark"}`;
          if (le?.drawSceneZoneProp) {
            le.drawSceneZoneProp(ctx, sz, sx, sy, Math.min(cw, ch), ts, pulse, hovered, w);
          } else {
            this.drawHiddenSparkle(ctx, sx, sy, Math.min(cw, ch), ts, pulse);
          }
        }
      }

      // 5b2. Massive Wilderness POIs (bespoke scenes!) + Quest Entrance & City Quest-Start Beacons
      const qSpots = this.getActiveQuestSpots();
      if (qSpots.length) {
        const le = global.OAKHAVEN?.LivingEncounters;
        qSpots.forEach((sp, sIdx) => {
          const sx = (sp.x + 0.5) * cw;
          const sy = (sp.y + 0.5) * ch;
          const u = Math.min(cw, ch);
          const lit = this.hoverTriggerLabel === sp.label;
          if (sp.kind === "massive_poi" && le?.drawMassivePoiScene) {
            le.drawMassivePoiScene(ctx, sp, sx, sy, u, ts, pulse, lit, w, speechQueue);
            return;
          }
          ctx.save();
          if (sp.ready) {
            const radP = u * (0.62 + 0.14 * pulse);
            const gGrad = ctx.createRadialGradient(sx, sy, u * 0.08, sx, sy, radP);
            gGrad.addColorStop(0, `rgba(253, 224, 71, ${(lit ? 0.62 : 0.45) + 0.2 * pulse})`);
            gGrad.addColorStop(1, "rgba(251, 191, 36, 0)");
            ctx.fillStyle = gGrad;
            ctx.beginPath();
            ctx.arc(sx, sy, radP, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = `rgba(253, 224, 71, ${(0.7 + 0.3 * pulse).toFixed(2)})`;
            ctx.lineWidth = lit ? 2.6 : 1.8;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.arc(sx, sy, u * (0.44 + 0.06 * pulse), 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
            this.drawHiddenSparkle(ctx, sx, sy, u * 0.9, ts + sIdx * 240, pulse);

            ctx.font = `700 ${Math.max(10, Math.round(ch * 0.20))}px Inter, sans-serif`;
            const pillTxt = sp.label.length > 34 ? `${sp.label.slice(0, 32)}…` : sp.label;
            const pw = ctx.measureText(pillTxt).width + 16;
            const ph = 20;
            const pbx = Math.max(pw * 0.5 + 6, Math.min(w - pw * 0.5 - 6, sx));
            const pby = Math.max(16, sy - u * 0.68);
            ctx.fillStyle = lit ? "rgba(120, 53, 15, 0.95)" : "rgba(28, 25, 23, 0.88)";
            ctx.strokeStyle = "rgba(251, 191, 36, 0.88)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(pbx - pw * 0.5, pby - ph * 0.5, pw, ph, 7);
            else ctx.rect(pbx - pw * 0.5, pby - ph * 0.5, pw, ph);
            ctx.fill();
            ctx.stroke();
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#fef08a";
            ctx.fillText(pillTxt, pbx, pby + 0.5);
          } else {
            ctx.strokeStyle = `rgba(168, 162, 158, ${(0.35 + 0.15 * pulse).toFixed(2)})`;
            ctx.lineWidth = 1.4;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(sx, sy, u * 0.36, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        });
      }

      // 5c. Animated Outskirts Random Encounter Prop / Ambush Tell / Surrounding Enemies
      if (this.activeRandomEncounter && this.activeRandomEncounter.phase !== "done") {
        this.drawRandomEncounterLayer(ctx, w, h, cw, ch, ts, pulse, speechQueue);
      }

      // 5.85 On-Battlemap Campfire & Torches (drawn beneath party tokens)
      global.OAKHAVEN?.CampRest?.drawUnderTokens?.(ctx, w, h, cw, ch, ts, pulse);

      // 5.9 Party Companions (Autonomous inside Town buildings, Smooth flanking/exploration in Outskirts!)
      for (const f of (this.partyFollowers || [])) {
        const campOv = global.OAKHAVEN?.CampRest?.getActorOverride?.(f.id);
        if (campOv && (campOv.alpha ?? 1) <= 0.02) continue;
        if (!campOv && f.mode === "move_hold" && f.path && f.path.length && typeof f.destX === "number") {
          const wx = (f.destX + 0.5) * cw;
          const wy = (f.destY + 0.5) * ch;
          ctx.save();
          ctx.strokeStyle = `rgba(251, 191, 36, ${0.45 + 0.35 * pulse})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(wx, wy, Math.min(cw, ch) * (0.28 + 0.08 * pulse), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        const fx = ((campOv ? campOv.rx : (f.rx + (f.curOffX || 0))) + 0.5) * cw;
        const fy = ((campOv ? campOv.ry : (f.ry + (f.curOffY || 0))) + 0.5) * ch;
        const frad = Math.min(cw, ch) * 0.42;
        const fMoving = campOv ? !!campOv.isMoving : !!f.isMoving;
        const fCycle = campOv ? (campOv.walkCycle || 0) : (f.walkCycle || 0);
        const fbob = fMoving ? -Math.abs(Math.sin(fCycle)) * 2.2 : 0;
        ctx.save();
        ctx.globalAlpha = (f.downed ? 0.55 : 1) * (campOv ? (campOv.alpha ?? 1) : 1);
        ctx.fillStyle = "rgba(0,0,0,0.42)";
        ctx.beginPath();
        ctx.ellipse(fx, fy + frad * 0.65, frad * 0.82, frad * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        const fIm = f.portraitSrc ? getImg(f.portraitSrc, f.fallbackSrc) : null;
        if (fIm && fIm._ready) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(fx, fy + fbob, frad, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(fIm, fx - frad, fy + fbob - frad, frad * 2, frad * 2);
          ctx.restore();
        } else {
          ctx.fillStyle = "#065f46";
          ctx.beginPath();
          ctx.arc(fx, fy + fbob, frad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = f.isSummon?"#c4a5fa":f.downed ? "#ef4444" : (f.mode === "move_hold" ? "#f59e0b" : (f.mode === "errand_walk" || f.mode === "errand_act" ? "#fbbf24" : (f.mode === "explore" ? "#38bdf8" : "#34d399")));
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(fx, fy + fbob, frad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = `700 ${Math.max(9, Math.round(ch * 0.16))}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(0,0,0,0.75)";
        ctx.fillText(f.name, fx + 1, fy + frad + 10);
        ctx.fillStyle = f.mode === "move_hold" ? "#fde68a" : (f.mode === "explore" ? "#bae6fd" : "#a7f3d0");
        ctx.fillText(f.name, fx, fy + frad + 9);
        ctx.restore();
        if (!campOv && f.speech && ts < (f.speechUntil || 0)) {
          speechQueue.push({ gx: f.rx + (f.curOffX || 0), gy: f.ry + (f.curOffY || 0), scale: 0.42, text: f.speech, variant: "party" });
        }
      }

      // 6. Hero Token
      const heroCampOv = global.OAKHAVEN?.CampRest?.getActorOverride?.("hero");
      const hx = ((heroCampOv ? heroCampOv.rx : this.hero.rx) + 0.5) * cw;
      const hy = ((heroCampOv ? heroCampOv.ry : this.hero.ry) + 0.5) * ch;
      const rad = Math.min(cw, ch) * 0.48;
      const hMoving = heroCampOv ? !!heroCampOv.isMoving : !!this.hero.isMoving;
      const hCycle = heroCampOv ? (heroCampOv.walkCycle || 0) : (this.hero.walkCycle || 0);
      const bob = hMoving ? -Math.abs(Math.sin(hCycle)) * 2.2 : 0;
      const heroAlpha = heroCampOv ? (heroCampOv.alpha ?? 1) : 1;

      if (heroAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = heroAlpha;
        ctx.fillStyle = "rgba(0,0,0,0.48)";
        ctx.beginPath();
        ctx.ellipse(hx, hy + rad * 0.65, rad * 0.85, rad * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(251, 191, 36, ${0.55 + 0.35 * pulse})`;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(hx, hy + bob, rad * (1.08 + 0.06 * pulse), 0, Math.PI * 2);
        ctx.stroke();

        const heroIm = this.hooks?.getHeroToken ? this.hooks.getHeroToken() : null;
        if (heroIm && heroIm._ready) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(hx, hy + bob, rad, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(heroIm, hx - rad, hy + bob - rad, rad * 2, rad * 2);
          ctx.restore();
        } else {
          ctx.fillStyle = "#d97706";
          ctx.beginPath();
          ctx.arc(hx, hy + bob, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (!heroCampOv && this.hero.speech && ts < (this.hero.speechUntil || 0)) {
        speechQueue.push({ gx: this.hero.rx, gy: this.hero.ry, scale: 0.48, text: this.hero.speech, variant: this.hero.speechVariant || "hero" });
      }

      // 6.3 Active Quest Perception & Wisdom Clue Bubble Timer (every 100-200s when Perception is present)
      if (this.def?.isOutskirts && !this.dialogueQueue && !global.OAKHAVEN?.CampRest?.isActive?.() && !(this.hooks?.isBlocked?.())) {
        if (this.nextPerceptionClueTs <= 0) {
          this.resetPerceptionClueTimer(ts);
        } else if (ts >= this.nextPerceptionClueTs) {
          this.resetPerceptionClueTimer(ts);
          const clue = this.hooks?.getActiveQuestPerceptionClue?.(this.locationId);
          if (clue && clue.text) {
            if (clue.actorId === "hero") {
              this.hero.speech = clue.text;
              this.hero.speechUntil = ts + 7200;
              speechQueue.push({ gx: this.hero.rx, gy: this.hero.ry, scale: 0.48, text: clue.text, variant: "party" });
            } else {
              const targetF = (this.partyFollowers || []).find(p => p && !p.downed && p.id === clue.actorId);
              if (targetF) {
                targetF.speech = clue.text;
                targetF.speechUntil = ts + 7200;
                speechQueue.push({ gx: targetF.rx + (targetF.curOffX || 0), gy: targetF.ry + (targetF.curOffY || 0), scale: 0.42, text: clue.text, variant: "party" });
              }
            }
          }
        }
      }

      // 6.4 Live Map Environmental Animation Over-Layer (Leaves, Fireflies, Spores, Birds, Mist, Embers)
      const isTownMap = !!(this.def.isSettlement || this.def.district || this.def.illustrated);
      if (this.def.isOutskirts && (this.def.isQuestEntrance || !this.def.isSettlement) && global.OAKHAVEN?.VttMapFX?.drawOverTokens) {
        const fxBiome = this.def.fxTheme || (this.def.zoneId === "thornwood" ? "forest" : this.def.zoneId) || "forest";
        global.OAKHAVEN.VttMapFX.drawOverTokens(ctx, w, h, this.def.customBgImg || this.def.bgImg, fxBiome, ts);
      } else if (isTownMap && global.OAKHAVEN?.VttMapFX?.drawSettlementAtmosphere) {
        global.OAKHAVEN.VttMapFX.drawSettlementAtmosphere(ctx, w, h, this.def, ts, { phase: "underNight" });
      }

      // 6.5 Day/Night Outdoor Atmosphere & Warm Lantern Pool at Night
      if (!global.OAKHAVEN?.CampRest?.isActive?.() && this.def?.isOutskirts && this.def?.weather !== false) {
        const wt = global.OAKHAVEN?.getWorldTime?.();
        if (wt && wt.phase && wt.phase !== "Day") {
          ctx.save();
          if (wt.phase === "Dawn") {
            ctx.fillStyle = "rgba(251, 146, 60, 0.10)";
            ctx.fillRect(0, 0, w, h);
          } else if (wt.phase === "Dusk") {
            ctx.fillStyle = "rgba(194, 65, 12, 0.16)";
            ctx.fillRect(0, 0, w, h);
          } else if (wt.isNight) {
            ctx.fillStyle = "rgba(7, 13, 36, 0.44)";
            ctx.fillRect(0, 0, w, h);
            const lr = Math.min(cw, ch) * 3.1;
            const lg = ctx.createRadialGradient(hx, hy, lr * 0.08, hx, hy, lr);
            lg.addColorStop(0, "rgba(253, 186, 116, 0.22)");
            lg.addColorStop(0.55, "rgba(251, 146, 60, 0.08)");
            lg.addColorStop(1, "rgba(251, 146, 60, 0)");
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(hx, hy, lr, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // 6.6 Glowing fires, forge embers, warm dusk/night lanterns, fireflies & soaring birds above the night tint
      if (isTownMap && global.OAKHAVEN?.VttMapFX?.drawSettlementAtmosphere) {
        global.OAKHAVEN.VttMapFX.drawSettlementAtmosphere(ctx, w, h, this.def, ts, { phase: "overNight" });
      }

      // 7. Overhead Chat Bubbles (drawn above ALL tokens & clamped cleanly to canvas!)
      for (const b of speechQueue) {
        this.drawSpeechBubble(ctx, b.gx, b.gy, cw, ch, b.scale, b.text, b.variant);
      }

      global.OAKHAVEN?.FellowshipScenes?.drawBanter?.(ctx, this.partyFollowers, cw, ch, ts, COLS);

      // 8. On-Battlemap Tent Canopies, Ash Smoke, Night Ambush Monsters, & Fade-to-Black
      global.OAKHAVEN?.CampRest?.drawOverTokens?.(ctx, w, h, cw, ch, ts, pulse);
    },

    drawHiddenSparkle(ctx, px, py, u, ts, pulse) {
      ctx.save();
      const glint = 0.45 + 0.55 * Math.abs(Math.sin(ts / 280));
      const grad = ctx.createRadialGradient(px, py, u * 0.04, px, py, u * 0.58);
      grad.addColorStop(0, `rgba(254, 240, 138, ${0.42 * glint})`);
      grad.addColorStop(0.6, `rgba(250, 204, 21, ${0.16 * pulse})`);
      grad.addColorStop(1, "rgba(250, 204, 21, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, u * 0.58, 0, Math.PI * 2);
      ctx.fill();

      // 4-point twinkling star sparkle (zero emoji, subtle terrain glint)
      const r = u * (0.19 + 0.08 * glint);
      ctx.fillStyle = `rgba(254, 249, 195, ${0.7 + 0.3 * glint})`;
      ctx.beginPath();
      ctx.moveTo(px, py - r);
      ctx.quadraticCurveTo(px, py, px + r, py);
      ctx.quadraticCurveTo(px, py, px, py + r);
      ctx.quadraticCurveTo(px, py, px - r, py);
      ctx.quadraticCurveTo(px, py, px, py - r);
      ctx.fill();

      // Two smaller orbiting dust glints
      const m1 = 0.5 + 0.5 * Math.sin(ts / 340 + 1.2);
      ctx.fillStyle = `rgba(253, 224, 71, ${0.75 * m1})`;
      ctx.beginPath();
      ctx.arc(px + u * 0.19, py - u * 0.16, u * 0.036 * (0.6 + 0.4 * m1), 0, Math.PI * 2);
      ctx.arc(px - u * 0.17, py + u * 0.15, u * 0.03 * (0.6 + 0.4 * (1 - m1)), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    drawRandomEncounterLayer(ctx, w, h, cw, ch, ts, pulse, speechQueue) {
      const enc = this.activeRandomEncounter;
      if (!enc || enc.scenePending) return;

      const le = global.OAKHAVEN?.LivingEncounters;
      if (le?.render && enc.liveReady) {
        le.render(ctx, enc, w, h, cw, ch, ts, pulse, speechQueue, this);
        return;
      }

      // Fallback while LivingEncounters is unavailable
      if (enc.phase === "armed") {
        if (!this.isRandomEncounterSpotted(enc)) return;
        this.drawHiddenSparkle(ctx, (enc.x + 0.5) * cw, (enc.y + 0.5) * ch, Math.min(cw, ch), ts, pulse);
        return;
      }

      if (enc.kind === "discovery" && enc.phase === "animating") {
        const px = (enc.x + 0.5) * cw;
        const py = (enc.y + 0.5) * ch;
        const u = Math.min(cw, ch);
        const propType = enc.entry?.propType || "chest";
        ctx.save();

        // Warm golden or turquoise discovery aura pulse
        const haloR = u * (0.72 + 0.14 * pulse);
        const isFey = propType === "mushrooms" || propType === "monolith" || propType === "well";
        const glowRgba = isFey ? "56, 189, 248" : "251, 191, 36";
        const grad = ctx.createRadialGradient(px, py, haloR * 0.1, px, py, haloR);
        grad.addColorStop(0, `rgba(${glowRgba}, ${0.32 + 0.2 * pulse})`);
        grad.addColorStop(1, `rgba(${glowRgba}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, haloR, 0, Math.PI * 2);
        ctx.fill();

        const el = Math.min(1, (ts - (enc.animStartTs || ts)) / 850);
        ctx.strokeStyle = `rgba(253, 224, 71, ${(1 - el) * 0.9})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py, u * (0.45 + el * 1.15), 0, Math.PI * 2);
        ctx.stroke();

        // Custom miniature Canvas 2D prop per type
        if (propType === "buried_box") {
          ctx.fillStyle = "#5c4033";
          ctx.beginPath();
          ctx.ellipse(px, py + u * 0.2, u * 0.42, u * 0.19, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.save();
          ctx.translate(px, py - u * 0.04);
          ctx.rotate(-0.42);
          ctx.fillStyle = "#7c4a21";
          ctx.strokeStyle = "#29180a";
          ctx.lineWidth = 1.8;
          ctx.fillRect(-u * 0.26, -u * 0.16, u * 0.52, u * 0.32);
          ctx.strokeRect(-u * 0.26, -u * 0.16, u * 0.52, u * 0.32);
          ctx.fillStyle = "#4b5563";
          ctx.fillRect(-u * 0.18, -u * 0.16, u * 0.06, u * 0.32);
          ctx.fillRect(u * 0.12, -u * 0.16, u * 0.06, u * 0.32);
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(-u * 0.04, -u * 0.02, u * 0.08, u * 0.08);
          ctx.restore();
          ctx.fillStyle = "#3f2a1d";
          ctx.beginPath();
          ctx.ellipse(px + u * 0.06, py + u * 0.19, u * 0.36, u * 0.12, 0.12, 0, Math.PI * 2);
          ctx.fill();
        } else if (propType === "campfire" || propType === "npc_campfire") {
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.fillStyle = "#78716c";
            ctx.beginPath();
            ctx.arc(px + Math.cos(a) * u * 0.24, py + Math.sin(a) * u * 0.18, u * 0.07, 0, Math.PI * 2);
            ctx.fill();
          }
          const flicker = Math.sin(ts / 95) * 0.06;
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.moveTo(px - u * 0.14, py + u * 0.08);
          ctx.quadraticCurveTo(px, py - u * (0.34 + flicker), px + u * 0.14, py + u * 0.08);
          ctx.fill();
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(px, py, u * (0.09 + flicker * 0.3), 0, Math.PI * 2);
          ctx.fill();
        } else if (propType === "mushrooms") {
          for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5 + 0.3;
            const mx = px + Math.cos(a) * u * 0.26;
            const my = py + Math.sin(a) * u * 0.2;
            ctx.fillStyle = "#e0f2fe";
            ctx.fillRect(mx - u * 0.02, my, u * 0.04, u * 0.08);
            ctx.fillStyle = i % 2 === 0 ? "#2dd4bf" : "#38bdf8";
            ctx.beginPath();
            ctx.arc(mx, my, u * 0.085, Math.PI, 0);
            ctx.fill();
          }
        } else if (propType === "shrine" || propType === "monolith") {
          ctx.fillStyle = propType === "shrine" ? "#78716c" : "#334155";
          ctx.strokeStyle = propType === "shrine" ? "#fde047" : "#38bdf8";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(px - u * 0.16, py + u * 0.25);
          ctx.lineTo(px - u * 0.11, py - u * 0.26);
          ctx.lineTo(px, py - u * 0.34);
          ctx.lineTo(px + u * 0.11, py - u * 0.26);
          ctx.lineTo(px + u * 0.16, py + u * 0.25);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (propType === "chest") {
          ctx.fillStyle = "#92400e";
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 2;
          ctx.fillRect(px - u * 0.25, py - u * 0.14, u * 0.5, u * 0.3);
          ctx.strokeRect(px - u * 0.25, py - u * 0.14, u * 0.5, u * 0.3);
          ctx.fillStyle = "#fde047";
          ctx.fillRect(px - u * 0.05, py - u * 0.02, u * 0.1, u * 0.1);
        } else if (propType === "cart" || propType === "lantern_cart") {
          ctx.strokeStyle = "#92400e";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(px - u * 0.12, py + u * 0.08, u * 0.18, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#78350f";
          ctx.fillRect(px - u * 0.26, py - u * 0.16, u * 0.44, u * 0.2);
          ctx.fillStyle = propType === "lantern_cart" ? "#fde047" : "#34d399";
          ctx.beginPath();
          ctx.arc(px + u * 0.22, py - u * 0.1, u * (0.07 + 0.02 * pulse), 0, Math.PI * 2);
          ctx.fill();
        } else if (propType === "well") {
          ctx.fillStyle = "#57534e";
          ctx.beginPath();
          ctx.arc(px, py, u * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#0ea5e9";
          ctx.beginPath();
          ctx.arc(px, py, u * 0.17, 0, Math.PI * 2);
          ctx.fill();
        } else if (propType === "cage") {
          ctx.fillStyle = "rgba(28, 25, 23, 0.85)";
          ctx.strokeStyle = "#78716c";
          ctx.lineWidth = 2;
          ctx.fillRect(px - u * 0.24, py - u * 0.2, u * 0.48, u * 0.38);
          ctx.strokeRect(px - u * 0.24, py - u * 0.2, u * 0.48, u * 0.38);
          for (const bx of [-0.12, 0, 0.12]) {
            ctx.beginPath();
            ctx.moveTo(px + u * bx, py - u * 0.2);
            ctx.lineTo(px + u * bx, py + u * 0.18);
            ctx.stroke();
          }
          ctx.fillStyle = "#fbbf24";
          ctx.fillRect(px - u * 0.07, py - u * 0.03, u * 0.04, u * 0.04);
          ctx.fillRect(px + u * 0.03, py - u * 0.03, u * 0.04, u * 0.04);
        } else {
          ctx.fillStyle = "rgba(28, 25, 23, 0.86)";
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, u * 0.26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.font = `${Math.max(12, Math.round(u * 0.44))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(enc.entry?.icon || "✨", px, py + 1);
        }

        const glint = Math.max(0, Math.sin(ts / 380));
        if (glint > 0.3) {
          ctx.fillStyle = `rgba(254, 240, 138, ${glint})`;
          ctx.beginPath();
          ctx.arc(px + u * 0.2, py - u * 0.2, u * 0.055 * glint, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        return;
      }

      // Ambush Animating: crimson danger vignette + rushing surrounding enemy tokens!
      if (enc.phase === "animating" && enc.kind === "ambush") {
        ctx.save();
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.42 + 0.28 * pulse})`;
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.restore();

        for (const a of (enc.actors || [])) {
          const ax = (a.rx + 0.5) * cw;
          const ay = (a.ry + 0.5) * ch;
          const arad = Math.min(cw, ch) * (a.isLeader ? 0.48 : 0.39);
          const abob = a.isMoving ? -Math.abs(Math.sin(a.walkCycle || 0)) * 2.5 : 0;
          ctx.save();
          ctx.fillStyle = "rgba(0,0,0,0.52)";
          ctx.beginPath();
          ctx.ellipse(ax, ay + arad * 0.68, arad * 0.85, arad * 0.36, 0, 0, Math.PI * 2);
          ctx.fill();

          const aIm = a.img ? getImg(a.img) : null;
          if (aIm && aIm._ready) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(ax, ay + abob, arad, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(aIm, ax - arad, ay + abob - arad, arad * 2, arad * 2);
            ctx.restore();
          } else {
            ctx.fillStyle = a.isLeader ? "#991b1b" : "#7f1d1d";
            ctx.beginPath();
            ctx.arc(ax, ay + abob, arad, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = `${Math.round(arad * 1.1)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(a.icon || "👺", ax, ay + abob + 1);
          }

          ctx.strokeStyle = a.isLeader ? "#fbbf24" : "#ef4444";
          ctx.lineWidth = a.isLeader ? 3 : 2.2;
          ctx.beginPath();
          ctx.arc(ax, ay + abob, arad, 0, Math.PI * 2);
          ctx.stroke();

          if (a.isLeader) {
            ctx.font = `${Math.max(10, Math.round(arad * 0.72))}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
            ctx.textAlign = "center";
            ctx.fillText("👑", ax, ay + abob - arad - 4);
          }
          ctx.restore();

          if (a.speech) {
            speechQueue.push({ gx: a.rx, gy: a.ry, scale: a.isLeader ? 0.48 : 0.4, text: a.speech, variant: "enemy" });
          }
        }
      }
    },

    drawSpeechBubble(ctx, gx, gy, cw, ch, scale, text, variant, cols = COLS) {
      if (!text) return;
      ctx.save();
      const px = (gx + 0.5) * cw;
      const py = (gy + 0.5) * ch;
      const r = Math.min(cw, ch) * (scale || 0.44);
      const isParty = variant === "party";
      const isHero = variant === "hero";
      const isEnemy = variant === "enemy";
      ctx.font = `${isEnemy ? "800" : "600"} ${Math.max(9, Math.round(ch * (isEnemy ? 0.21 : 0.18)))}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const measure = (s) => (ctx.measureText ? ctx.measureText(s).width : String(s || "").length * 6.2);
      const maxBw = isEnemy ? cw * 8.2 : cw * 7.8;
      const maxTextW = Math.max(90, maxBw - 20);
      const words = String(text).split(/\s+/).filter(Boolean);
      const wrapped = [];
      let cur = "";
      for (const w of words) {
        const cand = cur ? `${cur} ${w}` : w;
        if (measure(cand) <= maxTextW || !cur) {
          cur = cand;
        } else {
          wrapped.push(cur);
          cur = w;
        }
      }
      if (cur) wrapped.push(cur);
      const lines = wrapped.slice(0, 3);
      if (wrapped.length > 3 && lines[2]) {
        lines[2] = lines[2].replace(/[.,;:\s]+$/, "") + "…";
      }

      const maxLineW = lines.reduce((m, l) => Math.max(m, measure(l)), 0);
      const bw = Math.min(maxBw, Math.max(38, maxLineW + 18));
      const lineH = isEnemy ? 15 : 13.5;
      const bh = lines.length === 1 ? (isEnemy ? 23 : 20) : Math.round(lines.length * lineH + 9);
      const bx = Math.max(bw * 0.5 + 6, Math.min(cw * cols - bw * 0.5 - 6, px));
      const by = Math.max(bh * 0.5 + 8, py - r - bh * 0.5 - 10);

      ctx.fillStyle = isEnemy
        ? "rgba(127, 29, 29, 0.96)"
        : isHero
          ? "rgba(255, 251, 235, 0.97)"
          : isParty
            ? "rgba(236, 253, 245, 0.96)"
            : "rgba(254, 252, 232, 0.96)";
      ctx.strokeStyle = isEnemy
        ? "#fbbf24"
        : isHero
          ? "#d97706"
          : isParty
            ? "#059669"
            : "#78350f";
      ctx.lineWidth = isEnemy ? 2.2 : (isHero ? 1.8 : 1.6);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx - bw * 0.5, by - bh * 0.5, bw, bh, 6);
      else ctx.rect(bx - bw * 0.5, by - bh * 0.5, bw, bh);
      ctx.fill();
      ctx.stroke();

      // Little speech pointer triangle
      const tipX = Math.max(bx - bw * 0.35, Math.min(bx + bw * 0.35, px));
      ctx.beginPath();
      ctx.moveTo(tipX - 4, by + bh * 0.5);
      ctx.lineTo(tipX + 4, by + bh * 0.5);
      ctx.lineTo(tipX, by + bh * 0.5 + 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isEnemy
        ? "#fef08a"
        : isHero
          ? "#451a03"
          : isParty
            ? "#064e3b"
            : "#1c1917";
      const startY = by - ((lines.length - 1) * lineH) * 0.5 + 0.5;
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, bx, startY + idx * lineH, bw - 12);
      });
      ctx.restore();
    },

    drawProp(ctx, p, cw, ch) {
      const x = p.x * cw, y = p.y * ch;
      const pw = (p.w || 1) * cw, ph = (p.h || 1) * ch;
      ctx.save();
      if (p.type === "label_badge" || p.type === "stall") {
        // Minimal fantasy gilded wood sign plaque (never blocky, never hides map art!)
        const text = p.type === "stall" ? `${p.icon || ""} ${p.label}` : p.label;
        const cx = p.type === "stall" ? x + pw * 0.5 : x;
        const cy = p.type === "stall" ? y + ph * 0.5 : y + ch * 0.44;
        ctx.font = `700 ${Math.max(10, Math.round(ch * 0.22))}px Cinzel, serif`;
        const tw = ctx.measureText(text).width + 22;
        const th = Math.max(22, ch * 0.52);
        ctx.fillStyle = "rgba(22, 16, 11, 0.88)";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(cx - tw * 0.5, cy - th * 0.5, tw, th, 7);
        else ctx.rect(cx - tw * 0.5, cy - th * 0.5, tw, th);
        ctx.fill();
        ctx.strokeStyle = p.awning || "rgba(212, 166, 86, 0.78)";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#fef3c7";
        ctx.fillText(text, cx, cy + 0.5);
      } else if (p.type === "bar" || p.type === "altar" || p.type === "board") {
        ctx.fillStyle = p.type === "altar" ? "rgba(202, 138, 4, 0.85)" : "rgba(92, 52, 24, 0.9)";
        ctx.fillRect(x + 2, y + 3, pw - 4, ph - 6);
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 3, pw - 4, ph - 6);
        if (p.label) {
          ctx.font = `700 ${Math.max(9, Math.round(ch * 0.20))}px Cinzel, serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fef3c7";
          ctx.fillText(p.label, x + pw * 0.5, y + ph * 0.5);
        }
      } else if (p.type === "table") {
        ctx.fillStyle = "rgba(120, 68, 33, 0.92)";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5, y + ph * 0.5, Math.min(pw, ph) * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (p.type === "anvil" || p.type === "workbench" || p.type === "bookshelf" || p.type === "dummy") {
        ctx.fillStyle = p.type === "workbench" ? "rgba(30, 58, 138, 0.88)" : "rgba(68, 64, 60, 0.9)";
        ctx.fillRect(x + 4, y + 4, pw - 8, ph - 8);
        ctx.strokeStyle = p.type === "workbench" ? "#60a5fa" : "#f59e0b";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y + 4, pw - 8, ph - 8);
        if (p.label) {
          ctx.font = `700 ${Math.max(8, Math.round(ch * 0.18))}px Cinzel, serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fef3c7";
          ctx.fillText(p.label, x + pw * 0.5, y + ph * 0.5);
        }
      } else if (p.type === "oak") {
        ctx.fillStyle = "rgba(22, 101, 52, 0.9)";
        ctx.beginPath();
        ctx.arc(x + pw * 0.5, y + ph * 0.5, Math.min(pw, ph) * 0.58, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "signpost") {
        ctx.fillStyle = "#78350f";
        ctx.fillRect(x + pw * 0.45, y + ph * 0.1, pw * 0.1, ph * 0.8);
        ctx.fillStyle = "#d97706";
        ctx.fillRect(x + pw * 0.15, y + ph * 0.22, pw * 0.7, ph * 0.3);
      }
      ctx.restore();
    },

    drawToken(ctx, gx, gy, cw, ch, opts) {
      const px = (gx + 0.5) * cw;
      const py = (gy + 0.5) * ch;
      const r = Math.min(cw, ch) * (opts.scale || 0.45);
      const bob = opts.isMoving ? -Math.abs(Math.sin(opts.ts / 140 + gx + gy)) * 1.8 : 0;

      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.beginPath();
      ctx.ellipse(px, py + r * 0.72, r * 0.88, r * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      if (opts.highlight || opts.hasLead) {
        ctx.strokeStyle = opts.hasLead ? "#fde047" : "#fbbf24";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py + bob, r * 1.18, 0, Math.PI * 2);
        ctx.stroke();
      }

      const tokIm = opts.tokenImg ? getImg(opts.tokenImg, opts.fallbackImg) : null;
      if (tokIm && tokIm._ready) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py + bob, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(tokIm, px - r, py + bob - r, r * 2, r * 2);
        ctx.restore();
        ctx.strokeStyle = opts.accent || "#fef3c7";
        ctx.lineWidth = opts.isWanderer ? 1.8 : 2.8;
        ctx.beginPath();
        ctx.arc(px, py + bob, r, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = opts.color || "#475569";
        ctx.beginPath();
        ctx.arc(px, py + bob, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = opts.accent || "#fef3c7";
        ctx.lineWidth = opts.isWanderer ? 1.6 : 2.6;
        ctx.stroke();
        ctx.font = `${Math.round(r * 1.08)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(opts.icon || "🧑", px, py + bob + 1);
      }

      if (opts.hasLead) {
        ctx.fillStyle = "#eab308";
        ctx.beginPath();
        ctx.arc(px + r * 0.8, py + bob - r * 0.8, r * 0.38, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#1c1917";
        ctx.font = `900 ${Math.round(r * 0.54)}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("!", px + r * 0.8, py + bob - r * 0.76);
      }

      if (!opts.isWanderer && opts.label) {
        ctx.font = `700 ${Math.max(9, Math.round(ch * 0.19))}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const limit=this.def.marketLocation && !opts.highlight ? cw*.96 : Infinity;
        const tw = Math.min(ctx.measureText(opts.label).width + 12,limit);
        ctx.fillStyle = "rgba(12, 10, 9, 0.88)";
        ctx.fillRect(px - tw * 0.5, py + r + 3, tw, 16);
        ctx.fillStyle = opts.highlight ? "#fde047" : "#fef3c7";
        if(Number.isFinite(limit))ctx.fillText(opts.label, px, py + r + 11,Math.max(1,limit-5));
        else ctx.fillText(opts.label, px, py + r + 11);
      }

      if (opts.speech) {
        ctx.font = `600 ${Math.max(9, Math.round(ch * 0.18))}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const bw = ctx.measureText(opts.speech).width + 14;
        const bx = Math.max(bw * 0.5 + 6, Math.min(cw * COLS - bw * 0.5 - 6, px));
        const by = py - r - 18;
        ctx.fillStyle = "rgba(254, 252, 232, 0.96)";
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx - bw * 0.5, by - 9, bw, 19, 6);
        else ctx.rect(bx - bw * 0.5, by - 9, bw, 19);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#1c1917";
        ctx.fillText(opts.speech, bx, by + 1);
      }

      ctx.restore();
    }
  };

  global.OAKHAVEN = global.OAKHAVEN || {};
  global.OAKHAVEN.Interiors = Interiors;
  global.OAKHAVEN.TownsfolkData = {
    INN_VISITOR_POOL,
    TOWNSFOLK_CONVERSATIONS,
    inferTownsfolkVenue,
    inferWandererGender,
    pickTownsfolkConversation
  };
})(window);
