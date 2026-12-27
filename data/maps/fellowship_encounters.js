/* 100 cinematic moral & party-relationship encounters.
   "safe" = Cities, Towns, Villages only. "wilderness" = Roads & trails. "any" = Both. */
(function (O) {
  "use strict";
  const opt = (label, value, outcome, effect = null, reqSkill = null) =>
    ({ label, value, outcome, effect, reqSkill });
  const enc = (id, title, setting, mood, icon, scene, choices) =>
    ({ id, title, setting, mood, icon, scene, choices });

  const LIST = [
    // === 1-45: SAFE SETTLEMENT ENCOUNTERS (Cities, Towns, Villages) ===
    enc("fe_safe_01", "The Baker's Burnt Loaves", "safe", "hearth", "🍞",
      "Near the stone ovens of {place}, an apprentice drops a tray of blackened loaves onto the cobbles. His master raises a wooden paddle, shouting that the boy's wages won't cover the flour.",
      [
        opt("Pay for the ruined tray yourself", "care", "You press silver into the baker's palm. The boy's shoulders drop in relief, and he slips a warm honey roll into your pack.", { gold: -6, healHp: 6 }),
        opt("Remind the master that accidents teach better than beatings", "duty", "The baker lowers the paddle, muttering, and sets the boy to sweeping the hearth instead.", { placeDelta: 3 }),
        opt("Offer to buy the charred loaves at half price for trail rations", "profit", "The baker snorts, pockets the copper, and wraps the crusted bread in butcher paper.", { gold: -2, healHp: 4 })
      ]),
    enc("fe_safe_02", "The Lantern Lighter's Ladder", "safe", "lantern", "🏮",
      "Dusk settles over {place}. An elderly lamplighter struggles to steady a tall wooden ladder against a slick corner post while street urchins snicker from an alleyway.",
      [
        opt("Hold the ladder steady until the wick catches", "duty", "Golden light spills across the cobbles. The old man tips his cap and shares a shortcut through the ward.", { xp: 12, placeDelta: 2 }),
        opt("Chase the urchins off with a sharp glare", "valor", "The youths scatter like sparrows. The lamplighter nods gratefully, though one companion watches the alley with a frown.", { placeDelta: 1 }),
        opt("Ask the urchins why they're lingering—and toss them a copper for supper", "care", "They admit they were waiting for the lamplighter's dropped matches. With full bellies, they help carry his oil can.", { gold: -3, placeDelta: 4 })
      ]),
    enc("fe_safe_03", "The Chalk Portrait", "safe", "scroll", "🎨",
      "A street artist in {place} has drawn your company in colored chalk across the plaza flagstones—exaggerating your scars and making your companions look twice as tall.",
      [
        opt("Pose with your companions and pay for the likeness", "valor", "The crowd cheers as the artist adds a dramatic flourish to your cloak. Your companions stand a little taller.", { gold: -5, xp: 10 }),
        opt("Ask the artist to rub out your faces before bounty hunters see them", "freedom", "A smart precaution. The artist smears the chalk into a sunset swirl and pockets your hush coin.", { gold: -3 }),
        opt("Critique the heraldry and teach the artist a proper crest", "lore", "The artist listens intently, redrawing the border in crisp detail while onlookers gather to learn.", { xp: 14 }, "Lore")
      ]),
    enc("fe_safe_04", "The Stray Hound's Collar", "safe", "hearth", "🐕",
      "A scarred wolfhound limps beside your boots in {place}, dragging a broken leather leash stamped with a noble house's brass tag.",
      [
        opt("Return the hound to the magistrate's kennel for the posted reward", "profit", "The kennel master counts out silver without looking the dog in the eye.", { gold: 12 }),
        opt("Unbuckle the tight collar, tend its paw, and let it choose its own path", "freedom", "The hound licks your knuckles, trots three paces down the lane, and vanishes into the market crowd.", { healMp: 4 }),
        opt("Buy it a butcher's bone and ask the neighbors if its owner is kind", "care", "A washerwoman tells you the hound's master passed away last winter. She gladly takes the gentle beast in.", { gold: -4, placeDelta: 4 })
      ]),
    enc("fe_safe_05", "The Forged Stamp", "safe", "coin", "📜",
      "At the edge of {place}'s market, a nervous peddler tries to sell you a Guild-sealed travel pass at a steep discount. The wax crest is slightly crooked.",
      [
        opt("Turn him in to the nearest watchman", "duty", "The watchman confiscates the counterfeits and commends your civic sense.", { placeDelta: 4, xp: 10 }),
        opt("Buy the pass anyway—it might open a locked gate later", "freedom", "You tuck the forged parchment inside your coat. Useful, if risky.", { gold: -8, xp: 12 }),
        opt("Quietly warn him that the ink will give him away, and walk on", "care", "He pales, scrapes the wax off with his thumbnail, and mouths a silent thank-you.", { xp: 8 })
      ]),
    enc("fe_safe_06", "Music for Empty Pockets", "safe", "lantern", "🎻",
      "A one-handed fiddler plays a haunting border ballad beneath an archway in {place}. His open hat holds nothing but a button and a dried leaf.",
      [
        opt("Drop a generous handful of silver into the hat", "care", "He bows mid-stroke, weaving a brighter chorus into the melody as passersby stop to listen.", { gold: -8, healMp: 6, placeDelta: 3 }),
        opt("Request a marching song and clap the rhythm with your party", "valor", "The tempo surges. Soon half the street is tapping their boots in time.", { healHp: 5, xp: 10 }),
        opt("Ask where he learned the ballad—it's older than the kingdom", "lore", "Between verses, he recounts the battle of the Three Fords, a tale few living souls remember.", { xp: 16 })
      ]),
    enc("fe_safe_07", "The Cracked Shrine Bell", "safe", "shrine", "🔔",
      "Outside a modest wayside shrine in {place}, a novice priest tries to mend a hairline crack in the bronze bell with candle wax before evening prayers.",
      [
        opt("Donate toward a proper brazier repair", "duty", "The novice clasps your hands in gratitude and offers a quiet blessing for the road.", { gold: -10, healHp: 8, healMp: 6 }),
        opt("Braid copper wire around the rim to keep it ringing true", "lore", "Your improvised binding holds the tone steady. When struck, the bell rings clear across the square.", { xp: 18 }, "Tinkering"),
        opt("Tell the novice that silence is its own kind of prayer", "freedom", "He pauses, lets the mallet rest, and smiles at the quiet evening air.", { healMp: 5 })
      ]),
    enc("fe_safe_08", "The Overturned Spice Cart", "safe", "coin", "🧂",
      "A wheel snaps on a saffron merchant's cart in {place}, spilling bright crimson dust across the flagstones. Passersby begin scooping it into handkerchiefs.",
      [
        opt("Form a perimeter with your companions to guard the fallen goods", "duty", "The crowd backs off. The merchant salvages most of his stock and presses a pouch of coin into your hand.", { gold: 10, placeDelta: 3 }),
        opt("Help gather the clean spice and share a pinch with the onlookers", "care", "Laughter replaces greed as neighbors help right the axle.", { placeDelta: 5, xp: 10 }),
        opt("Pocket a handful of saffron while everyone is distracted", "profit", "Fine spice fetches a tidy sum at the next port, though your companions notice your stained fingers.", { gold: 14 })
      ]),
    enc("fe_safe_09", "The Tailor's Unclaimed Coat", "safe", "hearth", "🧥",
      "A tailor in {place} waves you over to his window. A finely stitched storm-cloak has hung unclaimed for a year since its owner marched north and never returned.",
      [
        opt("Buy it at full price so the tailor doesn't take a loss", "profit", "The wool is thick and weatherproof, and the tailor's ledger balances at last.", { gold: -12, healHp: 8 }),
        opt("Suggest hanging it at the watchhouse for cold-weather patrols", "duty", "The tailor nods slowly. By nightfall, a shivering sentry wears it on the wall.", { placeDelta: 4, xp: 10 }),
        opt("Ask the tailor to stitch the owner's initials inside the collar first", "care", "He threads the monogram with quiet reverence before folding the cloak away.", { xp: 12 })
      ]),
    enc("fe_safe_10", "The Rude Noble's Carriage", "safe", "blade", "🐎",
      "A lacquered carriage splashes muddy puddle water across your party in {place}. A powdered passenger leans out, tossing a single copper as if to shoo flies.",
      [
        opt("Catch the copper and flick it neatly back through the window", "freedom", "It rings against the velvet interior. The driver whips the horses onward while your party grins.", { xp: 12 }),
        opt("Hold your tongue and wipe your boots—picking fights in town helps no one", "duty", "Discipline keeps the peace, though one or two companions mutter under their breath.", { placeDelta: 2 }),
        opt("Step in front of the horses and demand an apology for your soaked companions", "valor", "The passenger blusters, then tosses down a proper silver apology to clear the street.", { gold: 8, xp: 10 })
      ]),
    enc("fe_safe_11", "The Child's Lost Key", "safe", "hearth", "🗝️",
      "A small girl sits crying by a storm grate in {place}. Her brass house key slipped between the iron bars into the dark drain below.",
      [
        opt("Kneel in the mud and fish it out with a hooked wire", "care", "With a triumphant clink, you lift the key free. She hugs your knee before dashing home.", { placeDelta: 4, xp: 12 }),
        opt("Escort her to the lock-smith and pay for a spare", "profit", "Quick and clean. Her mother thanks you from the doorway when you arrive.", { gold: -5, placeDelta: 3 }),
        opt("Use a careful spark of magecraft or nimble fingers to lift it cleanly", "lore", "A quick trick draws gasps from the nearby market stalls.", { xp: 15 }, "Lockpicking")
      ]),
    enc("fe_safe_12", "The Bookbinder's Damp Cellar", "safe", "scroll", "📚",
      "Rainwater has seeped into a bookbinder's cellar in {place}. He's hauling armfuls of mildewed chronicles into the alley to burn.",
      [
        opt("Help him sort and dry the oldest folios on the sun-warmed wall", "lore", "You rescue three regional maps and a treatise on star-navigation.", { xp: 18 }),
        opt("Buy the whole damp stack for copper and sell the dry ones later", "profit", "A shrewd gamble—half the bindings crumble, but two rare volumes survive.", { gold: 10 }),
        opt("Carry the heavy crates up the stairs before his back gives out", "care", "He brews strong mint tea for your whole company while the pages dry.", { healHp: 6, healMp: 6, placeDelta: 3 })
      ]),
    enc("fe_safe_13", "The Deserter at the Well", "safe", "shadow", "🪣",
      "Drawing water in {place}, you spot a hollow-cheeked youth wearing a torn Warden's tunic beneath a farmer's smock. He freezes when he sees your weapons.",
      [
        opt("Quietly fill his waterskin and tell him which road avoids the patrol", "freedom", "He swallows hard, nods once, and slips behind the granary.", { xp: 10 }),
        opt("March him to the watchhouse—a sworn oath isn't a coat you shed", "duty", "The sergeant grimly takes him into custody and pays the standing bounty.", { gold: 10, placeDelta: 2 }),
        opt("Ask what happened at his post before judging", "care", "He whispers of an officer who abandoned the wounded. You leave him your spare rations and walk away.", { gold: -3, xp: 14 })
      ]),
    enc("fe_safe_14", "The Clockwork Songbird", "safe", "scroll", "🐦",
      "A tinker's stall in {place} displays a brass songbird that refuses to chirp. A crowd has gathered, wagering whether the spring is snapped.",
      [
        opt("Wager silver that it will sing, then nudge the hidden catch", "profit", "The bird trills three silver notes. You pocket the pot.", { gold: 12 }),
        opt("Fix the escapement pin openly so the tinker can keep his stall", "lore", "The tinker beams as the bird flaps its copper wings, gifting you a small precision gear.", { xp: 16 }, "Tinkering"),
        opt("Let the crowd enjoy the mystery and buy the tinker's last cider", "care", "Sometimes a quiet afternoon is worth more than proving who's clever.", { gold: -3, healMp: 5 })
      ]),
    enc("fe_safe_15", "The Tavern Debt", "safe", "hearth", "🍺",
      "Through an open tavern door in {place}, an innkeeper argues with a scarred veteran who wants to pay his tab with an engraved silver medal.",
      [
        opt("Pay his tab so he keeps his medal", "valor", "The veteran stares at the silver on the bar, salutes you stiffly, and buys the next story with tales of old campaigns.", { gold: -8, xp: 14 }),
        opt("Offer to buy the medal yourself—relics like that have collectors", "profit", "He hesitates, then parts with it for coin enough to last a week.", { gold: 6 }),
        opt("Remind both men that a soldier's honor shouldn't be pawned for ale", "duty", "The innkeeper grumbles and lets the veteran work off the tab sweeping the yard.", { placeDelta: 2 })
      ]),
    enc("fe_safe_16", "The Painted Signpost", "safe", "road", "🪧",
      "Someone has repainted the wooden signpost at the edge of {place}, turning the arrows toward a marshy shortcut instead of the main highway.",
      [
        opt("Scrape off the prank paint and restore the true directions", "duty", "Travelers behind you won't lose a cart in the mud tonight.", { placeDelta: 4, xp: 10 }),
        opt("Leave a charcoal note on the post warning of the bog", "care", "Simple, kind, and fast—no traveler will miss the warning.", { xp: 8, placeDelta: 2 }),
        opt("Follow the false arrow a short way—maybe someone hid a stash there", "freedom", "Sure enough, you find a smuggler's dropped coin purse tucked behind a milestone.", { gold: 9 })
      ]),
    enc("fe_safe_17", "The Herbalist's Bitter Root", "safe", "hearth", "🌿",
      "An herbalist in {place} is short one bundle of fever-root for a sick dockworker's family, and the caravan from the hills is two days late.",
      [
        opt("Share healing draughts or coin from your own pack", "care", "The herbalist mixes a soothing tonic at once, blessing your company's name.", { gold: -7, placeDelta: 5 }),
        opt("Identify a safe local substitute growing along the town wall", "lore", "Yarrow and willow-bark—plain, potent, and growing right underfoot.", { xp: 16 }, "Herbalism"),
        opt("Tell her to charge double for what little stock remains", "profit", "She recoils at the suggestion, though a pragmatic companion nods at the math.", { gold: 5 })
      ]),
    enc("fe_safe_18", "The Bell-Ringer's Nap", "safe", "lantern", "🕰️",
      "Noon passes in {place} without the town bell. Looking up at the belfry, you see the young bell-ringer fast asleep on the parapet.",
      [
        opt("Climb up quietly and pull the rope yourself", "duty", "Twelve clean strokes roll across the roofs. The boy wakes with a start and mouths a terrified thanks.", { xp: 12, placeDelta: 3 }),
        opt("Let him sleep—clearly he worked a double shift", "care", "The town enjoys an unhurried afternoon without anyone noticing the missing chime.", { healMp: 4 }),
        opt("Ring it thirteen times just to see the square look up", "freedom", "Merchants blink at the sky in confusion while your companions stifle laughter.", { xp: 10 })
      ]),
    enc("fe_safe_19", "The Stray Cat's Fish", "safe", "harbor", "🐟",
      "A sleek tabby dashes past your ankles in {place} with a whole smoked herring in its jaws, pursued by a furious fishmonger waving a broom.",
      [
        opt("Step aside and let the cat win its dinner", "freedom", "The tabby vanishes beneath a porch. The fishmonger shakes his fist at the sky.", { xp: 8 }),
        opt("Toss the fishmonger a couple of coppers to settle the score", "care", "He lowers the broom, grumbling, and wraps you a fresh perch for the road.", { gold: -3, healHp: 6 }),
        opt("Block the alley so the fishmonger recovers his stock", "duty", "The cat drops the herring with an indignant yowl and leaps onto a rain barrel.", { placeDelta: 3 })
      ]),
    enc("fe_safe_20", "The Mason's Argument", "safe", "blade", "🧱",
      "Two stonemasons in {place} are nose-to-nose over a cracked lintel. One blames cheap mortar; the other blames shoddy chiseling.",
      [
        opt("Inspect the stone and mediate a fair split of the repair cost", "duty", "Both men grumble, then shake hands and return to the scaffold.", { placeDelta: 4, xp: 12 }, "Persuasion"),
        opt("Bet on which mason can lift the spare lintel alone", "valor", "A roar of laughter breaks the tension as both men heave the block together.", { healHp: 5, xp: 10 }),
        opt("Walk on—town guild quarrels aren't your fight", "profit", "You save your breath and your coin for the road ahead.", { xp: 4 })
      ]),
    enc("fe_safe_21", "The Old Mapmaker's Window", "safe", "scroll", "🗺️",
      "Through a leaded window in {place}, you see a retired cartographer squinting at a faded chart with a cracked magnifying glass.",
      [
        opt("Step inside and offer to read the fine ink for him", "lore", "In return, he marks a safe water-spring along the eastern road on your margin.", { xp: 16 }),
        opt("Buy him a pair of polished reading lenses from the curio stall", "care", "His eyes shine behind the clear glass as he thanks your company warmly.", { gold: -8, placeDelta: 5 }),
        opt("Ask if he has any old treasure charts he'd part with for coin", "profit", "He sells you a questionable sketch of a sunken cellar—still, a lead is a lead.", { gold: -5, xp: 10 })
      ]),
    enc("fe_safe_22", "The Fountain Wish", "safe", "shrine", "⛲",
      "Copper coins glint at the bottom of {place}'s stone fountain. A hungry-looking traveler eyes the shallow water, glancing left and right.",
      [
        opt("Hand him a silver piece before he has to wade in", "care", "He pockets it with trembling fingers and hurries toward the bakery.", { gold: -5, placeDelta: 3 }),
        opt("Clear your throat loudly so he thinks twice", "duty", "He steps back from the rim, ashamed, and moves on.", { placeDelta: 2 }),
        opt("Toss a coin of your own in and make a quiet wish for the party", "valor", "The water ripples brightly. Everyone in your company seems steadier for it.", { gold: -1, healMp: 6 })
      ]),
    enc("fe_safe_23", "The Smuggler's Whisper", "safe", "shadow", "🗝️",
      "A hooded figure leans out of a doorway in {place}, offering to buy any 'unmarked crates' you happen to find outside the walls—no questions asked.",
      [
        opt("Refuse flatly—we don't fence stolen goods", "duty", "The figure melts back into the shadows without another word.", { placeDelta: 2 }),
        opt("Listen to his terms and keep the contact in mind", "profit", "Knowing who buys quietly can be useful in hard times.", { gold: 5 }),
        opt("Ask who's missing the crates before deciding", "lore", "He scoffs and shuts the door, though you note the chalk mark on his lintel.", { xp: 12 })
      ]),
    enc("fe_safe_24", "The Wedding Procession", "safe", "feast", "💐",
      "A joyful wedding party blocks the main lane of {place}, tossing ribbon-tied almonds to every passerby.",
      [
        opt("Join the toast and leave a silver wedding gift", "care", "The bride's father insists you take a flask of sweet plum wine for the road.", { gold: -6, healHp: 10, healMp: 6 }),
        opt("Raise your weapon in a celebratory salute as they pass", "valor", "The guests cheer, and the groom laughs as he tosses you a ribbon.", { xp: 10 }),
        opt("Slip through a side alley to save time", "profit", "You make good time, though the sound of laughter fades behind you.", { xp: 4 })
      ]),
    enc("fe_safe_25", "The Missing Ledger Page", "safe", "scroll", "📖",
      "A gust of wind tears a fluttering receipt from a clerk's hands in {place}, sending it spiraling toward a rain gutter.",
      [
        opt("Dive and catch it before it hits the water", "duty", "The clerk gasps in relief—it was the day's tax tally—and thanks you profusely.", { placeDelta: 4, xp: 10 }),
        opt("Glance at the numbers before handing it back", "lore", "Interesting—someone in town has been quietly buying up iron.", { xp: 14 }),
        opt("Let the wind take it; clerks have too much paper anyway", "freedom", "The clerk chases it down the cobbles, hat flying, while you stroll on.", { xp: 5 })
      ]),
    enc("fe_safe_26", "The Dockside Wager", "safe", "harbor", "⚓",
      "Sailors on the quay of {place} are betting copper on who can knot a mooring line fastest with one hand behind their back.",
      [
        opt("Step up and take the challenge", "valor", "Your fingers fly. The sailors roar and pay up with good humor.", { gold: 8, xp: 12 }),
        opt("Cheer them on and buy the loser a mug of ale", "care", "Goodwill on the docks is worth its weight in dry rope.", { gold: -3, placeDelta: 3 }),
        opt("Point out a frayed hawser on the pier before it snaps", "duty", "The harbor master grunts thanks and sends a boy for fresh hemp.", { placeDelta: 4, xp: 10 })
      ]),
    enc("fe_safe_27", "The Street Apothecary", "safe", "hearth", "🧪",
      "A traveling apothecary in {place} is hawking 'miracle dragon-balm' to gullible villagers—actually just dyed lard and pepper.",
      [
        opt("Expose the fraud in front of the crowd", "duty", "The crowd groans and disperses; the peddler packs his trunk in a hurry.", { placeDelta: 5, xp: 12 }),
        opt("Quietly buy his remaining jars so no one gets blistered skin", "care", "A costly kindness, though the villagers are spared a rash.", { gold: -6, placeDelta: 3 }),
        opt("Take a cut to keep quiet and move along", "profit", "He slips you a handful of silver with a greasy wink.", { gold: 10 })
      ]),
    enc("fe_safe_28", "The Carved Milestone", "safe", "shrine", "🪨",
      "An ancient moss-covered milestone stands in the center of {place}'s square, its old runes half-buried by market stalls.",
      [
        opt("Brush away the moss and trace the old inscription", "lore", "It marks the boundary of a forgotten treaty—worth noting in your journal.", { xp: 16 }),
        opt("Leave a small sprig of herbs at its base for travelers' luck", "care", "A quiet gesture that makes your companions smile.", { healMp: 4 }),
        opt("Use the flat stone to sharpen your blade edge", "valor", "Practical and brisk—steel always comes first.", { xp: 8 })
      ]),
    enc("fe_safe_29", "The Runaway Goat", "safe", "hearth", "🐐",
      "A stubborn billy goat with a stolen cabbage in its teeth trots straight toward your party in {place}, a breathless farmer trailing behind.",
      [
        opt("Scoop up the goat gently and return it—plus a copper for the cabbage", "care", "The farmer laughs until he wheezes and insists you take a wheel of goat cheese.", { gold: -1, healHp: 8, placeDelta: 3 }),
        opt("Vault over the barrels to cut off its escape", "valor", "A clean tackle! The market applauds as you hand over the wriggling beast.", { xp: 12, placeDelta: 2 }),
        opt("Step aside and watch the chase unfold", "freedom", "Even heroes deserve a moment of free theater.", { healMp: 4 })
      ]),
    enc("fe_safe_30", "The Weeping Statue", "safe", "shrine", "🗿",
      "A crowd gathers around a stone saint in {place}. Condensation beads on its cheeks, and someone is already selling 'blessed handkerchiefs.'",
      [
        opt("Point out the leaky gutter overhead causing the 'tears'", "lore", "The crowd murmurs, embarrassed, and drifts back to work.", { xp: 14, placeDelta: 2 }),
        opt("Let the people have their comfort—hope is rare enough", "care", "An old woman wipes her eyes and whispers a prayer for your safety.", { healMp: 6 }),
        opt("Offer to bless the handkerchiefs yourself for half the profit", "profit", "A bold bit of theater that fills your purse, though not everyone approves.", { gold: 10 })
      ]),
    enc("fe_safe_31", "The Ironmonger's Apprentice", "safe", "blade", "🔨",
      "At the smithy door in {place}, an apprentice is trying to straighten a bent spearhead while his master is away at dinner.",
      [
        opt("Show him how to heat and tap the socket evenly", "valor", "The spear rings true on the anvil. The boy beams with pride.", { xp: 14, placeDelta: 3 }),
        opt("Warn him to wait for his master before he ruins the temper", "duty", "He sets the tongs down with a sigh, grateful for the timely advice.", { placeDelta: 2 }),
        opt("Buy the crooked spearhead cheap for scrap iron", "profit", "You get a bargain, and the boy hides his mistake.", { gold: -2, xp: 6 })
      ]),
    enc("fe_safe_32", "The Lantern Festival Prep", "safe", "lantern", "🏮",
      "Townsfolk in {place} are stringing paper lanterns across the street, but the highest hook is just out of reach.",
      [
        opt("Hoist a companion or climb up to tie the line", "valor", "With a steady grip, you secure the cord. The whole lane glows amber.", { xp: 12, placeDelta: 4 }),
        opt("Buy extra oil candles so the poorer houses can hang lanterns too", "care", "Even the narrowest alley shines tonight.", { gold: -6, placeDelta: 5 }),
        opt("Admire the craft and ask about the festival's origin", "lore", "An elder tells you the lanterns guide lost travelers home after winter.", { xp: 15 })
      ]),
    enc("fe_safe_33", "The Stolen Boot", "safe", "shadow", "👢",
      "A cobbler in {place} hangs a single mismatched boot outside his shop—a thief snatched its twin right off the display rack.",
      [
        opt("Track the muddy footprints down the lane", "duty", "You corner the sheepish thief behind a cooper's shed and return the boot.", { placeDelta: 4, xp: 14 }, "Perception"),
        opt("Buy the odd boot and donate it to a one-legged veteran nearby", "care", "Both the cobbler and the veteran end the day smiling.", { gold: -4, placeDelta: 4 }),
        opt("Laugh at the absurdity and walk on", "freedom", "Whoever stole one boot must have had a very specific plan.", { xp: 5 })
      ]),
    enc("fe_safe_34", "The Town Crier's Hoarse Throat", "safe", "scroll", "📣",
      "The town crier of {place} has lost his voice to a winter cold, croaking incoherently as he tries to read the evening notices.",
      [
        opt("Read the proclamations aloud in his stead", "duty", "Your voice carries down the square. The crier bows gratefully, clutching his scarf.", { placeDelta: 4, xp: 12 }),
        opt("Brew him warm honey-tea or share a soothing draught", "care", "His voice returns enough to finish the evening round.", { gold: -3, placeDelta: 3, healMp: 4 }),
        opt("Slip a humorous postscript onto the bottom of his scroll", "freedom", "Half the market chuckles when he wheezes out a decree about free turnips.", { xp: 10 })
      ]),
    enc("fe_safe_35", "The Sealed Letter", "safe", "scroll", "✉️",
      "A courier's satchel has torn open in {place}, leaving a wax-sealed letter addressed to a rival house lying in the dust.",
      [
        opt("Return it unopened to the courier's post", "duty", "The postmaster logs your honesty and rewards your integrity.", { placeDelta: 4, gold: 4 }),
        opt("Steam the seal carefully to read what's moving through the realm", "lore", "You learn of shifting grain tariffs before resealing it.", { xp: 16 }, "Stealth"),
        opt("Sell the sealed letter to an interested broker", "profit", "The broker pays well and asks no names.", { gold: 14 })
      ]),
    enc("fe_safe_36", "The Children's Wooden Swords", "safe", "blade", "⚔️",
      "Three children in {place} are staging a fierce mock battle with stick swords, arguing over who gets to play the 'real hero.'",
      [
        opt("Show them a proper defensive stance and footwork", "valor", "They mimic every step with wide eyes, declaring you their honorary captain.", { xp: 12, placeDelta: 3 }),
        opt("Tell them heroes aren't the ones who swing hardest, but who protect others", "care", "They pause, nod solemnly, and appoint a 'shield-bearer' at once.", { healMp: 5, placeDelta: 2 }),
        opt("Toss a copper into the dust—winner buys sweetmeats", "freedom", "A chaotic scramble ensues as your companions laugh.", { gold: -1, xp: 8 })
      ]),
    enc("fe_safe_37", "The Toll-Gate Dispute", "safe", "coin", "🚧",
      "A weary farmer with a cart of turnips argues with a gate clerk in {place} over a new axle-tax he can't pay until he sells his load.",
      [
        opt("Cover his gate fee so he can reach the market", "care", "He presses two sweet turnips into your pack and rolls through the gate.", { gold: -4, healHp: 5, placeDelta: 4 }),
        opt("Back the clerk—laws keep the roads mended", "duty", "The clerk nods briskly while the farmer mutters and unloads half a sack as surety.", { placeDelta: 2 }),
        opt("Buy the farmer's turnips at the gate for a bargain and resell them inside", "profit", "Shrewd, if cold—you turn a quick silver inside the square.", { gold: 8 })
      ]),
    enc("fe_safe_38", "The Forgotten Grave", "safe", "shrine", "🪦",
      "Behind the chapel wall in {place}, a weathered headstone leans sideways, its carved name choked by brambles.",
      [
        opt("Clear the weeds and right the stone", "care", "The carved name reads 'A Friend of the Road.' Your party stands in quiet respect.", { healMp: 6, placeDelta: 2 }),
        opt("Copy the archaic date into your travel notes", "lore", "The stone predates the current crown by two centuries.", { xp: 14 }),
        opt("Pay respects briskly and keep moving", "duty", "The living need your steel more than the dead need your hands.", { xp: 6 })
      ]),
    enc("fe_safe_39", "The Soup Kettle's Lid", "safe", "hearth", "🍲",
      "Steam rises from a public charity kettle in {place}, but the ladle is missing and hungry folks are waiting with wooden bowls.",
      [
        opt("Buy a sturdy iron ladle from the nearby tinker and gift it to the kitchen", "care", "The broth flows at once, and the cook insists your company take the first warm bowls.", { gold: -5, healHp: 8, placeDelta: 5 }),
        opt("Organize the queue so elders and children eat first", "duty", "Orderly and fair—even without a ladle, they pour cleanly from the pot.", { placeDelta: 3, xp: 10 }),
        opt("Carve a makeshift ladle from a scrap of driftwood", "freedom", "Rough-hewn, but it works in seconds!", { xp: 12 })
      ]),
    enc("fe_safe_40", "The Fortune Teller's Cards", "safe", "scroll", "🃏",
      "Under a striped awning in {place}, a blind seer offers to draw one card for your company's future—for a modest silver.",
      [
        opt("Pay for a reading for the whole party", "lore", "She draws the Lantern and the Sword: 'Light will cost you, yet you will not walk alone.'", { gold: -5, xp: 16 }),
        opt("Decline politely—we make our own luck", "valor", "She smiles, nodding as if that were the answer she expected.", { xp: 8 }),
        opt("Slip a copper into her cup without asking for a card", "care", "She inclines her head: 'Kindness needs no omen.'", { gold: -1, healMp: 5 })
      ]),
    enc("fe_safe_41", "The Broken Wagon Wheel", "safe", "road", "🛞",
      "A drayman's wagon blocks half a narrow street in {place}, its iron rim cracked clean through.",
      [
        opt("Put your shoulders to the axle so he can wedge a spare", "valor", "With a collective heave, the wheel slides home. The drayman cheers.", { xp: 12, placeDelta: 3 }),
        opt("Direct foot traffic around the bottleneck until the wheelwright arrives", "duty", "Tempers cool and the lane stays clear.", { placeDelta: 3 }),
        opt("Offer to buy his perishable cargo before it spoils in the sun", "profit", "You get dried fruit at half price and save him a total loss.", { gold: -4, healHp: 10 })
      ]),
    enc("fe_safe_42", "The Windowbox Thief", "safe", "freedom", "🌸",
      "A young poet in {place} is caught red-handed plucking a single white rose from a magistrate's high windowbox.",
      [
        opt("Look the other way—a rose isn't a crime", "freedom", "He bows with a flourish and tucks the bloom behind his ear.", { xp: 8 }),
        opt("Make him put it back or pay for it", "duty", "He sheepishly sets a copper on the sill and retreats.", { placeDelta: 2 }),
        opt("Offer to buy him a proper bouquet from the flower stall", "care", "His eyes light up—he recites a short verse in honor of your company.", { gold: -3, healMp: 6 })
      ]),
    enc("fe_safe_43", "The Guild Notice Board", "safe", "blade", "📌",
      "A crowd gathers around {place}'s notice board where a reward poster has been torn in half—someone removed the culprit's name.",
      [
        opt("Ask around to reconstruct who tore it down", "duty", "Witnesses point out a nervous courier; you note his description for the watch.", { xp: 14, placeDelta: 3 }),
        opt("Leave it—maybe someone earned a second chance", "freedom", "Not every debt needs a bounty hunter.", { xp: 8 }),
        opt("Examine the torn edge for ink clues", "lore", "The tear was made with a dagger-point—and there's a faint cipher on the back.", { xp: 16 }, "Perception")
      ]),
    enc("fe_safe_44", "The Quiet Bench", "safe", "hearth", "🪑",
      "A shaded stone bench overlooks the rooftops of {place}. For once, no bells are ringing and no merchants are shouting.",
      [
        opt("Rest a moment and share rations with your companions", "care", "A rare, unhurried breath together restores everyone's spirits.", { healHp: 8, healMp: 8 }),
        opt("Use the quiet to oil your gear and review your route", "duty", "Preparedness is half of survival.", { xp: 10 }),
        opt("Trade stories of where you all hope to be next winter", "freedom", "Even the quietest companion offers a small, honest dream.", { healMp: 6, xp: 10 })
      ]),
    enc("fe_safe_45", "The Watchman's Cold Hands", "safe", "lantern", "🧤",
      "A rookie watchman shivers at the gate of {place}, blowing on bare knuckles as evening frost creeps in.",
      [
        opt("Gift him a pair of spare wool gloves or coin for hot cider", "care", "He grins through chattering teeth and promises to keep an eye on your horses.", { gold: -4, placeDelta: 4 }),
        opt("Share a tip on keeping warm on night watch", "valor", "He straightens his posture, eager to learn from seasoned travelers.", { xp: 10, placeDelta: 2 }),
        opt("Ask him quietly which tavern has the warmest fire and cheapest beds", "profit", "He points you to a hidden gem off the square.", { gold: 4 })
      ]),

    // === 46-80: WILDERNESS & ROAD ENCOUNTERS (Outside Safe Towns) ===
    enc("fe_wild_01", "The Rain-Soaked Shrine", "wilderness", "shrine", "⛩️",
      "Along the muddy trail near {place}, a small roadside shrine's roof has collapsed, leaving a carved wooden saint exposed to the downpour.",
      [
        opt("Prop the roof beams back up with deadfall", "duty", "The saint sits dry once more. Your companions nod at the respect shown.", { xp: 14 }),
        opt("Shelter under a tree instead and keep your cloaks dry", "profit", "Practical—no sense catching a chill over old timber.", { healHp: 4 }),
        opt("Light a dry match and leave a ration offering", "care", "A small flame flickers against the rain, steadying everyone's resolve.", { gold: -2, healMp: 6 })
      ]),
    enc("fe_wild_02", "The Abandoned Campfire", "wilderness", "shadow", "🔥",
      "Still-warm ashes sit beside the road outside {place}, next to a half-eaten stew pot and three sets of hurried footprints.",
      [
        opt("Douse the embers properly so the woods don't catch", "duty", "Safety first—wildfires kill more travelers than bandits.", { xp: 12 }),
        opt("Check the camp for anything left behind in the rush", "profit", "You find a forgotten pouch of copper and a dry flint.", { gold: 9 }),
        opt("Scout the footprints to make sure no one is hurt nearby", "care", "The tracks lead cleanly back to the main road—just startled travelers.", { xp: 14 }, "Perception")
      ]),
    enc("fe_wild_03", "The Limping Mule", "wilderness", "road", "🐴",
      "A trader's pack-mule stands tethered to a milestone near {place}, a stone wedged deep in its shoe while its owner is nowhere in sight.",
      [
        opt("Ease the stone out and leave a handful of oats", "care", "The mule snorts softly and leans its head against your shoulder.", { xp: 12, healMp: 4 }),
        opt("Check the saddlebags for a name or destination", "duty", "A brass tag marks it for the next post—you leave a trail marker for its master.", { xp: 10 }),
        opt("Help yourself to a loose flask from the pack", "profit", "The mule stomps indignantly, though the tonic is real enough.", { healHp: 10 })
      ]),
    enc("fe_wild_04", "The Toll of the Fallen Tree", "wilderness", "road", "🌲",
      "A massive wind-felled pine blocks the wagon track outside {place}. A lone woodcutter is hacking at it with a dull hatchet.",
      [
        opt("Help him clear the trunk so wagons can pass", "duty", "With your party's strength, the road opens in minutes. The woodcutter cheers.", { xp: 16 }),
        opt("Climb over it and leave the clearing to the road crew", "freedom", "A nimble vault saves an hour of sweat.", { xp: 6 }),
        opt("Offer to haul it faster if he shares his timber-camp's tea", "care", "You share a tin cup of pine-needle tea on the cleared road.", { healHp: 6, healMp: 6 })
      ]),
    enc("fe_wild_05", "The Crows' Shiny Nest", "wilderness", "freedom", "🪶",
      "High in a twisted hawthorn near {place}, a murder of crows has woven silver coins and a brass ring into their nest.",
      [
        opt("Leave the birds their treasure—they earned it", "freedom", "One crow caws twice as if in salute as you pass.", { healMp: 4 }),
        opt("Climb up and claim the coins", "profit", "The crows scold you fiercely from above, but silver is silver.", { gold: 11 }),
        opt("Inspect the brass ring with a careful toss—it might belong to someone missing", "lore", "It's an old guild signet; you note the crest in your journal.", { xp: 15 })
      ]),
    enc("fe_wild_06", "The Pilgrim's Blisters", "wilderness", "care", "🥾",
      "A barefoot pilgrim limps along the gravel road near {place}, clutching worn-out sandals to her chest.",
      [
        opt("Bind her feet with clean linen and share your spare boots or coin", "care", "Tears brim in her eyes as she blesses every step your party takes.", { gold: -6, healMp: 8, xp: 14 }),
        opt("Offer her a ride or escort to the next milestone", "duty", "She walks at your pace, sharing quiet hymns that ease the miles.", { xp: 12 }),
        opt("Advise her to turn back before the pass gets steeper", "profit", "Harsh truth, though she nods grimly and sits to rest.", { xp: 6 })
      ]),
    enc("fe_wild_07", "The Fork Without a Sign", "wilderness", "road", "🧭",
      "The trail outside {place} splits into a sunlit ridge path and a shadowed hollow. Both look equally traveled.",
      [
        opt("Take the high ridge—better sightlines for ambushes", "valor", "The wind is sharp, but you spot every landmark for miles.", { xp: 14 }),
        opt("Take the hollow—shelter from the wind and easier footing", "care", "Your party saves its strength in the quiet shade.", { healHp: 6 }),
        opt("Study the moss and wheel ruts to deduce which is older", "lore", "The hollow is an ancient drover's road, lined with old boundary stones.", { xp: 16 }, "Survival")
      ]),
    enc("fe_wild_08", "The Hermit's Riddle", "wilderness", "scroll", "🧙",
      "A moss-bearded hermit sits atop a boulder near {place}, refusing to move his walking stick from the narrow footbridge unless you answer a riddle.",
      [
        opt("Play along and solve his riddle with wit", "lore", "He cackles with delight and tosses you a dried moon-apple.", { xp: 16, healMp: 5 }),
        opt("Step firmly past his stick—the road belongs to everyone", "valor", "He blinks, then grins: 'Boldness is its own answer!'", { xp: 10 }),
        opt("Offer him a bite of rations instead of words", "care", "He lowers the stick at once: 'A full belly beats a clever tongue.'", { gold: -2, healHp: 5, xp: 10 })
      ]),
    enc("fe_wild_09", "The Poacher's Snare", "wilderness", "shadow", "🪤",
      "A wire snare sits hidden beside a deer trail near {place}, already holding a panicked young fox by the hind leg.",
      [
        opt("Free the fox carefully and wrap its leg", "care", "It darts into the ferns, pausing once to look back at you.", { xp: 14, healMp: 4 }),
        opt("Break the snare and leave a warning mark for the poacher", "duty", "Unmarked traps injure travelers as easily as game.", { xp: 12 }),
        opt("Reset the snare—trappers pay for pelts, and meat feeds a camp", "profit", "Practical survival, though one companion turns away.", { gold: 7, healHp: 5 })
      ]),
    enc("fe_wild_10", "The Drowned Milestone", "wilderness", "harbor", "🌊",
      "Floodwater has swallowed a low stone causeway near {place}. Crossing means wading knee-deep or taking a long detour.",
      [
        opt("Wade across together, roped hand-to-hand", "valor", "Cold water bites your shins, but everyone crosses in high spirits.", { xp: 14 }),
        opt("Take the dry high-bank detour so no one catches a chill", "care", "Longer, but your boots stay dry and your packs light.", { healHp: 5 }),
        opt("Check the submerged stones for swept-away cargo", "profit", "You fish a waterlogged spice tin from the reeds.", { gold: 10 })
      ]),
    enc("fe_wild_11", "The Old Watchtower", "wilderness", "blade", "🗼",
      "A ruined border watchtower looms beside the road near {place}. A tattered banner still snaps in the gale.",
      [
        opt("Climb the stairs to scout the surrounding terrain", "valor", "From the parapet, you map every ridge and ravine ahead.", { xp: 16 }),
        opt("Collect the fallen banner to return it to a garrison", "duty", "An honorable gesture that old soldiers will remember.", { xp: 14 }),
        opt("Search the hearthstones for a hidden cache", "profit", "Beneath a loose flagstone lies a tin of tarnished silver.", { gold: 11 })
      ]),
    enc("fe_wild_12", "The Singing Stones", "wilderness", "shrine", "🪨",
      "Wind whistling through a ring of standing stones near {place} produces an eerie, three-note chord.",
      [
        opt("Sit and listen until you understand the stone builders' design", "lore", "The stones are tuned to the equinox—a compass in granite.", { xp: 18 }),
        opt("Hum along with your companions to test the echo", "freedom", "Your voices blend into a warm chord that lingers after you walk on.", { healMp: 8 }),
        opt("Keep your distance—old magic rarely favors the curious", "duty", "Caution keeps the party whole and focused on the road.", { xp: 6 })
      ]),
    enc("fe_wild_13", "The Broken Lantern Post", "wilderness", "lantern", "🏮",
      "A roadside lantern post near {place} lies shattered, its oil flask unbroken in the tall grass.",
      [
        opt("Prop the post upright and relight the wick", "duty", "A beacon for night travelers along a dark stretch.", { xp: 12 }),
        opt("Salvage the oil flask for your own torches", "profit", "Good lamp oil is never wasted on the road.", { gold: 6 }),
        opt("Check the splinters for claw or blade marks", "lore", "Not weather—something heavy struck this post recently.", { xp: 14 }, "Perception")
      ]),
    enc("fe_wild_14", "The Traveling Apiary", "wilderness", "hearth", "🐝",
      "A beekeeper's cart has stopped by a clover field near {place}. He offers fresh honeycomb in exchange for news of the road ahead.",
      [
        opt("Give him an honest report of hazards and buy a jar of honey", "care", "Sweet golden comb restores your party's energy.", { gold: -4, healHp: 10 }),
        opt("Warn him about bandits and suggest he travel with a caravan", "duty", "He thanks you earnestly and packs his hives to wait for company.", { xp: 12 }),
        opt("Trade a minor rumor for a free taste", "freedom", "He laughs at your tall tale and cuts you a generous wedge anyway.", { healHp: 6 })
      ]),
    enc("fe_wild_15", "The Duelists at Dawn", "wilderness", "blade", "⚔️",
      "In a misty clearing near {place}, two young nobles stand back-to-back with drawn rapiers over a trivial insult.",
      [
        opt("Step between them and talk them down", "care", "Both lower their blades, relieved to have an honorable excuse to stop.", { xp: 16 }, "Persuasion"),
        opt("Insist on acting as impartial seconds so the duel stays fair", "duty", "First blood ends it cleanly without a corpse in the grass.", { xp: 12 }),
        opt("Wager on the left-handed one", "profit", "Your pick lands a nick on the sleeve and wins you a silver purse.", { gold: 10 })
      ]),
    enc("fe_wild_16", "The Berry Thicket", "wilderness", "hearth", "🫐",
      "Wild blackberries hang heavy along a sunny hedge near {place}, though thorns guard the sweetest clusters.",
      [
        opt("Pick carefully and share them with every companion", "care", "Purple-stained fingers and full bellies lighten the march.", { healHp: 8 }),
        opt("Check the leaves first—some hedge-berries mimic nightshade", "lore", "You sort the true fruit from the bitter lookalikes.", { xp: 12 }, "Herbalism"),
        opt("March past—stop for every bush and we'll never make camp", "duty", "Discipline keeps the pace brisk.", { xp: 6 })
      ]),
    enc("fe_wild_17", "The Fallen Banneret's Cairn", "wilderness", "shrine", "⛰️",
      "A neat pile of river stones marks a roadside grave near {place}, topped with a rusted helm.",
      [
        opt("Each companion adds a stone to the cairn", "valor", "A silent salute from one company to another.", { healMp: 6, xp: 10 }),
        opt("Read the scratched name inside the helm rim", "lore", "You commit the name to memory so their story isn't lost.", { xp: 14 }),
        opt("Leave the helm untouched and march on", "duty", "Respect doesn't always need ceremony.", { xp: 6 })
      ]),
    enc("fe_wild_18", "The Mired Cart", "wilderness", "road", "🛞",
      "A peddler's handcart sits axle-deep in clay ruts outside {place}. He's too exhausted to heave it free alone.",
      [
        opt("Shoulder the cart free into dry gravel", "care", "He wipes his brow and insists on gifting you a bundle of dry kindling.", { xp: 14, healMp: 4 }),
        opt("Charge a fair hauling fee for your time", "profit", "He sighs and pays in copper, grateful nonetheless to be moving.", { gold: 8 }),
        opt("Show him how to lever the axle with a fallen branch", "lore", "Physics beats brute force—the wheel pops free in moments.", { xp: 16 })
      ]),
    enc("fe_wild_19", "The Ghostly Lantern", "wilderness", "shadow", "👻",
      "A pale blue will-o'-the-wisp bobs above a reed bed beside the road near {place}, beckoning softly.",
      [
        opt("Hold formation and keep to the solid road", "duty", "The light fades behind you—wise travelers don't chase marsh-fire.", { xp: 10 }),
        opt("Study its drift to map the safe ground", "lore", "You note the gas-vent patterns along the bog edge.", { xp: 16 }),
        opt("Toss a copper toward it for the old folk's luck", "freedom", "The light flares gold for a heartbeat before vanishing.", { gold: -1, healMp: 6 })
      ]),
    enc("fe_wild_20", "The Falconer's Lost Bird", "wilderness", "freedom", "🦅",
      "A hooded peregrine perches on a dead oak near {place}, jesses trailing, while a distant horn calls for it.",
      [
        opt("Whistle softly and guide the falconer toward the tree", "care", "The falconer rewards your kindness with a silver piece and a grateful bow.", { gold: 8, xp: 12 }),
        opt("Cut the tangled jesses so the bird flies free", "freedom", "The peregrine rockets into the clouds, unbound.", { healMp: 6, xp: 10 }),
        opt("Wait quietly to see if the bird belongs to a noble hunt", "duty", "A ranger rides up moments later and commends your patience.", { xp: 10 })
      ]),
    enc("fe_wild_21", "The Bridge Without a Guard", "wilderness", "blade", "🌉",
      "A timber bridge outside {place} has two rotted planks right in the center, hidden under drifted leaves.",
      [
        opt("Clear the leaves and mark the bad planks with bright cloth", "care", "No horse or cart will break a leg here tonight.", { xp: 14 }),
        opt("Test each beam with your boot and lead the party across", "valor", "Steady nerves carry everyone over without a creak.", { xp: 12 }),
        opt("Leave a carved warning post at both approaches", "duty", "Simple, durable, and civic-minded.", { xp: 12 })
      ]),
    enc("fe_wild_22", "The Philosopher's Barrel", "wilderness", "scroll", "🛢️",
      "A scholar sits inside an empty wine barrel by the roadside near {place}, declaring that possessions only weigh down the soul.",
      [
        opt("Debate him cheerfully as you walk", "lore", "Your back-and-forth sharpens everyone's wits for the road.", { xp: 16 }),
        opt("Toss him an apple—even philosophers need lunch", "care", "He catches it one-handed: 'A virtuous exception!'", { gold: -1, healMp: 5 }),
        opt("Ask if he's seen any bandits pass this morning", "duty", "He points east with a crooked finger: 'Three, carrying heavier burdens than mine.'", { xp: 12 })
      ]),
    enc("fe_wild_23", "The Starving Badger", "wilderness", "hearth", "🦡",
      "A thin badger roots desperately at a frozen anthill beside the path near {place}, bristling as your boots crunch nearby.",
      [
        opt("Toss it a strip of dried meat and give it room", "care", "It snatches the scrap and retreats peacefully into the brush.", { gold: -2, healMp: 4 }),
        opt("Keep your weapons ready and circle wide", "duty", "No sense risking a bite in the wilderness.", { xp: 8 }),
        opt("See if it's guarding a burrow full of shiny trinkets", "profit", "Nothing but roots and pebbles—still, worth a look.", { xp: 6 })
      ]),
    enc("fe_wild_24", "The Old Toll-Booth", "wilderness", "coin", "🏚️",
      "An abandoned stone toll-booth stands choked in ivy near {place}. Someone has chalked 'FREE ROAD' across the shuttered window.",
      [
        opt("Rest inside out of the wind for a brief breather", "care", "Dry stone walls give your party a welcome respite.", { healHp: 8 }),
        opt("Search the rafters for a forgotten tax-box", "profit", "A handful of tarnished coins clinks down from a loose beam.", { gold: 9 }),
        opt("Note the old border crest carved into the lintel", "lore", "This road once connected three free baronies.", { xp: 14 })
      ]),
    enc("fe_wild_25", "The Rain-Slick Cliff", "wilderness", "valor", "🧗",
      "A narrow ledge above a creek near {place} has turned slick with mud. One misstep means a bruised fall.",
      [
        opt("Go first with a rope to anchor your companions", "valor", "Everyone crosses safely, grateful for a steady lead.", { xp: 16 }),
        opt("Find the longer, safer goat-path below", "care", "No glory, no bruises—everyone arrives whole.", { healHp: 4, xp: 8 }),
        opt("Test the footing with your staff and call out each step", "duty", "Methodical and calm under pressure.", { xp: 12 })
      ]),
    enc("fe_wild_26", "The Forgotten Camp-Kettle", "wilderness", "hearth", "🍲",
      "Hanging from a charred tripod near {place} is a surprisingly sturdy copper kettle, left behind by some hurried company.",
      [
        opt("Leave it for the next cold traveler who needs it", "care", "A good road tradition.", { healMp: 5 }),
        opt("Strap it to your pack—copper sells well in town", "profit", "Heavy, but worth solid coin at the next market.", { gold: 10 }),
        opt("Boil clean spring water for everyone's waterskins first", "duty", "Clean water prevents half the ills of the road.", { healHp: 8 })
      ]),
    enc("fe_wild_27", "The Whispering Well", "wilderness", "shrine", "🕳️",
      "An ancient stone well sits in a birch grove near {place}. Dropping a pebble takes four full seconds before the splash.",
      [
        opt("Drop a silver coin in for the road's blessing", "care", "The echo rings like a distant harp.", { gold: -2, healMp: 8 }),
        opt("Drop a lit twig to gauge the depth and air", "lore", "Deep spring water—and old masonry older than Oakhaven.", { xp: 14 }),
        opt("Move on—deep wells in empty woods mean old ruins", "duty", "Caution keeps the party sharp.", { xp: 8 })
      ]),
    enc("fe_wild_28", "The Desperate Deserter's Bow", "wilderness", "shadow", "🏹",
      "A cracked yew bow and a single feathered arrow lie tossed into a ditch near {place}, as if someone swore off fighting forever.",
      [
        opt("Salvage the good arrowheads", "profit", "Steel heads are always worth keeping.", { gold: 6 }),
        opt("Snap the cracked stave cleanly so no one hurts themselves with it", "duty", "A broken weapon is worse than none.", { xp: 10 }),
        opt("Leave it as a quiet monument to someone's peace", "freedom", "Whoever walked away from here chose a new life.", { healMp: 5 })
      ]),
    enc("fe_wild_29", "The Wild Apple Tree", "wilderness", "hearth", "🍎",
      "A gnarled apple tree leans over the trail near {place}, its high branches dotted with tart crimson fruit.",
      [
        opt("Shake the branches and pass apples to everyone", "care", "Crisp, tart, and refreshing after miles of dust.", { healHp: 8 }),
        opt("Leave the lowest fruit for passing deer", "freedom", "The wilderness feeds its own.", { healMp: 5 }),
        opt("Fill a sack to sell at the next village", "profit", "Fresh orchard fruit always finds buyers.", { gold: 7 })
      ]),
    enc("fe_wild_30", "The Dusk Patrol", "wilderness", "blade", "🛡️",
      "Two tired militia scouts pass you at dusk near {place}, their lantern oil nearly spent.",
      [
        opt("Share a flask of oil and trade road news", "duty", "They salute warmly and mark safe campsites ahead on your map.", { gold: -2, xp: 14 }),
        opt("Offer them a sip of warm broth or tonic", "care", "Their shoulders relax as warmth returns to their hands.", { healMp: 6, xp: 10 }),
        opt("Ask if any bounties are posted nearby", "profit", "They mention a couple of local troubles worth coin.", { xp: 10 })
      ]),
    enc("fe_wild_31", "The Crossroads Gallows", "wilderness", "shadow", "⚖️",
      "An empty wooden gibbet creaks in the wind at a lonely crossroads near {place}. Someone has hung a wreath of wildflowers on the post.",
      [
        opt("Leave the wreath undisturbed and pass in silence", "care", "Even the condemned are remembered by someone.", { healMp: 4 }),
        opt("Cut down the rotting rope—no need for grim sights", "freedom", "The wind feels cleaner once the noose drops.", { xp: 10 }),
        opt("Check the carved notice on the post for local outlaw names", "duty", "Knowing who patrols these roads keeps your guard up.", { xp: 12 })
      ]),
    enc("fe_wild_32", "The Lost Shepherd Boy", "wilderness", "care", "🐑",
      "A boy no older than ten stands crying on a foggy hillock near {place}, holding a crooked staff and three stray lambs.",
      [
        opt("Walk him and the lambs back down to the valley fence", "care", "His father runs out to meet you, pressing fresh cheese into your hands.", { xp: 16, healHp: 8 }),
        opt("Point out the smoke of his village from the ridge", "duty", "He wipes his eyes, thanks you, and herds the lambs down safely.", { xp: 10 }),
        opt("Offer to buy one of the strays for camp rations", "profit", "He hugs the lamb tighter and shakes his head—you let it go.", { xp: 4 })
      ]),
    enc("fe_wild_33", "The Sunken Stepping Stones", "wilderness", "harbor", "🪨",
      "Mossy stepping stones cross a fast-running brook near {place}. Halfway across, one stone wobbles dangerously.",
      [
        opt("Wedge smaller rocks under it so the next traveler won't slip", "duty", "Solid footing for everyone behind you.", { xp: 12 }),
        opt("Leap across in one clean bound", "valor", "Your boots barely kiss the moss before you land on the far bank.", { xp: 10 }),
        opt("Help your companions balance across one by one", "care", "Everyone reaches the bank dry and grinning.", { healMp: 5 })
      ]),
    enc("fe_wild_34", "The Old Campfire Story", "wilderness", "lantern", "🔥",
      "Pausing at a dry overhang near {place}, one of your companions pokes the embers and asks whether you'd still walk this road if there were no gold at the end of it.",
      [
        opt("'Gold buys boots, not purpose. We walk because someone must.'", "duty", "A quiet nod circles the fire.", { healMp: 6, xp: 12 }),
        opt("'I walk to see what's over the next hill—and who's beside me.'", "freedom", "Laughter eases the ache in everyone's shoulders.", { healHp: 6, xp: 12 }),
        opt("'Let's be honest—good coin keeps us all fed and armed.'", "profit", "Practical, blunt, and undeniably true.", { xp: 10 })
      ]),
    enc("fe_wild_35", "The Painted Boulder", "wilderness", "scroll", "🎨",
      "Someone has painted a giant smiling sun in yellow ochre on a roadside boulder near {place}, visible half a mile off.",
      [
        opt("Smile and add your party's initials to the base", "freedom", "A small mark that says: we passed this way.", { healMp: 5 }),
        opt("Inspect the pigment—it's rare mineral ochre", "lore", "There must be a vein of it in the nearby hills.", { xp: 14 }),
        opt("Use it as a clear landmark to check your bearings", "duty", "You verify your route against the sun.", { xp: 10 })
      ]),

    // === 81-100: ANYWHERE ENCOUNTERS (Peaceful moments in Towns OR Quiet Roads) ===
    enc("fe_any_01", "The Shared Last Biscuit", "any", "hearth", "🥐",
      "Opening your ration tin near {place}, you discover only one unbroken honey-biscuit left at the bottom.",
      [
        opt("Break it evenly so every companion gets a piece", "care", "A small bite, shared gladly, tastes better than a feast alone.", { healHp: 4, healMp: 4 }),
        opt("Give it to whoever took the hardest hit in the last fight", "valor", "They blink in surprise, then accept with a grateful nod.", { healHp: 8 }),
        opt("Keep it for the next emergency—rations are rations", "duty", "Sensible, if a little austere.", { xp: 6 })
      ]),
    enc("fe_any_02", "The Argument Over Tactics", "any", "blade", "🗺️",
      "Two companions fall into a brisk debate near {place} over whether bold strikes or careful defense win long campaigns.",
      [
        opt("Side with bold initiative—hesitation gets you surrounded", "valor", "Aggressive tactics get a fierce nod.", { xp: 12 }),
        opt("Side with steady defense—dead heroes win nothing", "duty", "Patience and shields carry the day.", { xp: 12 }),
        opt("Remind them both that adapting to the enemy beats any rule", "lore", "Both pause, admitting you have the right of it.", { xp: 14, healMp: 4 })
      ]),
    enc("fe_any_03", "The Loose Bootlace", "any", "road", "🥾",
      "Halfway through {place}, a companion's boot-strap snaps cleanly, threatening a painful blister.",
      [
        opt("Stop at once and splice it with strong cord from your kit", "care", "Five minutes of care saves five miles of limping.", { healHp: 5 }),
        opt("Tease them lightly and keep a brisk pace", "freedom", "A little humor makes the mile pass faster.", { xp: 8 }),
        opt("Show them a double-hitch knot that won't slip again", "lore", "A neat trick they'll use for years.", { xp: 12 })
      ]),
    enc("fe_any_04", "The Old Coin", "any", "coin", "🪙",
      "Turning over your change near {place}, you spot a silver coin stamped with the profile of a queen who hasn't ruled in eighty years.",
      [
        opt("Keep it as a lucky charm for the company", "freedom", "Old silver has a weight modern mints lack.", { healMp: 6 }),
        opt("Study the Latin-style motto around the rim", "lore", "'To those who keep faith in winter.'", { xp: 14 }),
        opt("Spend or trade it at face value—coin is coin", "profit", "No point hoarding dead monarchs.", { gold: 4 })
      ]),
    enc("fe_any_05", "The Sudden Cloudburst", "any", "harbor", "🌧️",
      "A warm afternoon sky near {place} suddenly opens in a silver sheet of rain, catching everyone without hoods up.",
      [
        opt("Huddle under a shared cloak and laugh it off", "freedom", "Soaked to the bone, yet somehow in higher spirits than before.", { healMp: 6 }),
        opt("Check that the packs and spellbooks stay dry first", "lore", "Dry parchment and dry powder—priorities straight.", { xp: 12 }),
        opt("Pull your collars up and march straight through", "valor", "Rain never stopped a real company.", { xp: 10 })
      ]),
    enc("fe_any_06", "The Struggling Musician's Instrument", "any", "lantern", "🪕",
      "A cracked lute lies beside a bench near {place}, its pegbox split cleanly in two.",
      [
        opt("Glue and bind the pegbox with resin and twine", "lore", "It won't win a royal concert, but it holds a tune again.", { xp: 14 }, "Tinkering"),
        opt("Leave a silver coin beside it for repairs", "care", "Whoever owns it will have a brighter evening.", { gold: -4, healMp: 6 }),
        opt("Move along—we have our own gear to mind", "duty", "Focus keeps the company on task.", { xp: 6 })
      ]),
    enc("fe_any_07", "The Starry Break", "any", "shrine", "✨",
      "Clouds part briefly above {place}, revealing a sharp constellation you haven't seen since leaving Oakhaven.",
      [
        opt("Point out the sailor's star and check your bearings", "lore", "True north, clear as glass.", { xp: 14 }),
        opt("Share a quiet moment looking up together", "care", "The road feels a little less lonely under the same sky.", { healMp: 8 }),
        opt("Wonder aloud what treasure lies beneath that horizon", "profit", "Somewhere out there, a vault is waiting.", { xp: 8 })
      ]),
    enc("fe_any_08", "The Stray Feather", "any", "freedom", "🪶",
      "A brilliant azure jay-feather drifts down onto your shoulder near {place}.",
      [
        opt("Tuck it into your hatband for luck", "freedom", "A splash of bright color against road-stained wool.", { healMp: 5 }),
        opt("Hand it to a companion who appreciates small wonders", "care", "They smile and tuck it safely inside their journal.", { xp: 10 }),
        opt("Brush it off—bright feathers draw sharp eyes", "duty", "Stealth and discipline first.", { xp: 8 })
      ]),
    enc("fe_any_09", "The Heavy Pack", "any", "valor", "🎒",
      "A companion shifts their pack straps with a wince near {place}—they've been carrying the extra iron rations all morning.",
      [
        opt("Take half the weight into your own pack without a word", "care", "They let out a long breath and match your stride.", { healHp: 6, xp: 10 }),
        opt("Suggest rotating the heavy load every two hours", "duty", "Fair division keeps everyone fresh.", { xp: 12 }),
        opt("Leave the extra weight behind—travel light, travel fast", "freedom", "Less iron, quicker steps.", { xp: 8 })
      ]),
    enc("fe_any_10", "The Forgotten Song", "any", "lantern", "🎶",
      "Someone in your party starts humming a half-remembered tavern tune near {place}, stumbling over the second verse.",
      [
        opt("Invent a ridiculous new verse on the spot", "freedom", "Soon the whole company is grinning through the chorus.", { healMp: 8 }),
        opt("Recall the true historical verse from memory", "lore", "It turns out to be a ballad about the founding of Briarwatch.", { xp: 14 }),
        opt("Keep the rhythm steady for a marching pace", "valor", "Feet fall in clean time.", { xp: 10 })
      ]),
    enc("fe_any_11", "The Priceless Compliment", "any", "care", "💬",
      "A passerby near {place} mistakes one of your companions for the leader of the company, praising their steady bearing.",
      [
        opt("Smile and back it up: 'Honestly, they keep us all alive.'", "care", "Your companion blinks, visibly warmed by the credit.", { healMp: 6, xp: 10 }),
        opt("Step forward politely and clarify who signs the contracts", "duty", "Clear chain of command matters in a crisis.", { xp: 8 }),
        opt("Laugh and say whoever holds the purse is in charge", "profit", "Everyone chuckles at the truth of it.", { gold: 2, xp: 6 })
      ]),
    enc("fe_any_12", "The Old Scar", "any", "valor", "🩹",
      "Examining gear near {place}, a companion notices an old scar across your forearm and asks which fight left it.",
      [
        opt("Tell the honest story—including the mistake that caused it", "care", "Honesty builds deeper trust than boasting ever could.", { healMp: 6, xp: 12 }),
        opt("Turn it into a triumphant tale of victory", "valor", "A good story steels the nerves for tomorrow.", { xp: 12 }),
        opt("Shrug it off: 'Just tuition paid in steel.'", "profit", "Short, sharp, and unsentimental.", { xp: 8 })
      ]),
    enc("fe_any_13", "The Merchant's Math", "any", "coin", "🧮",
      "Counting coin near {place}, you realize a previous trader accidentally gave you two silver pieces too much.",
      [
        opt("Make a note to return the overage if you pass them again", "duty", "Clean books make clean allies.", { xp: 12 }),
        opt("Split the windfall evenly with your companions", "care", "Unexpected luck tastes sweetest shared.", { gold: 4, healMp: 4 }),
        opt("Pocket it—counting coin is the merchant's job", "profit", "A tidy little bonus for the road.", { gold: 8 })
      ]),
    enc("fe_any_14", "The Quiet Prayer", "any", "shrine", "🕯️",
      "Passing a small carving near {place}, a companion pauses to touch their brow in silent memory.",
      [
        opt("Wait respectfully without rushing them", "care", "They rejoin you a moment later, eyes clear and grateful.", { healMp: 6 }),
        opt("Ask quietly who they're remembering", "lore", "They share a brief memory of home that binds you closer.", { xp: 14 }),
        opt("Stand watch while they take their moment", "duty", "Even a quiet prayer deserves a guard.", { xp: 10 })
      ]),
    enc("fe_any_15", "The Whetstone", "any", "blade", "🪨",
      "Your party pauses near {place} as someone pulls out a worn whetstone, offering to edge everyone's blades.",
      [
        opt("Take turns sharpening every weapon in the company", "valor", "Keen edges and ready hands.", { xp: 12 }),
        opt("Inspect the notches for signs of brittle steel", "lore", "You spot a hairline flaw in a clasp before it fails.", { xp: 14 }),
        opt("Just touch up your own gear and save time", "profit", "Quick and self-reliant.", { xp: 6 })
      ]),
    enc("fe_any_16", "The Stray Sketchbook", "any", "scroll", "📓",
      "A small leather sketchbook lies forgotten on a stone wall near {place}, filled with charcoal drawings of local wildflowers.",
      [
        opt("Leave it visibly propped on the wall where its owner will spot it", "care", "Someone worked hard on those pages.", { xp: 10 }),
        opt("Leaf through it to learn which herbs grow nearby", "lore", "Handy botanical notes for the region.", { xp: 14 }),
        opt("Turn it in to the nearest keeper or inn", "duty", "Lost property belongs with someone who can return it.", { xp: 12 })
      ]),
    enc("fe_any_17", "The Friendly Wager", "any", "freedom", "🎲",
      "A companion challenges you to guess how many steps remain to the next gate or landmark near {place}.",
      [
        opt("Play along and wager a copper on your estimate", "freedom", "You're off by twelve paces—and everyone laughs paying up.", { gold: -1, healMp: 6 }),
        opt("Actually pace it out with surveyor's precision", "lore", "Within three paces! Your companions stare in disbelief.", { xp: 14 }),
        opt("Keep your eyes on the horizon instead of your boots", "valor", "Safety beats games on an open road.", { xp: 8 })
      ]),
    enc("fe_any_18", "The Cold Wind", "any", "hearth", "🌬️",
      "A sudden gust whips across {place}, carrying the sharp scent of woodsmoke and approaching winter.",
      [
        opt("Check that everyone has dry cloak clasps and warm gloves", "care", "Small care keeps a company whole.", { healHp: 5 }),
        opt("Pick up the pace toward shelter", "duty", "No sense lingering when the wind turns.", { xp: 8 }),
        opt("Breathe it in—crisp weather means clear roads", "freedom", "Winter air wakes the blood.", { healMp: 5 })
      ]),
    enc("fe_any_19", "The Question of Home", "any", "hearth", "🏡",
      "Looking at the lit windows around {place}, a companion asks quietly what kind of place you'd settle in once the road is done.",
      [
        opt("'Somewhere with a big table and room for all of you.'", "care", "Warmth settles over the whole company.", { healMp: 8, xp: 10 }),
        opt("'Wherever the next job pays best and the ale is cold.'", "profit", "A practical toast to the future.", { xp: 10 }),
        opt("'Nowhere permanent—I'd miss the horizon too much.'", "freedom", "A knowing smile passes around the group.", { xp: 12 })
      ]),
    enc("fe_any_20", "The Toast to Tomorrow", "any", "valor", "🥂",
      "As the day's miles add up near {place}, your companions raise their waterskins in a silent salute to surviving another stretch together.",
      [
        opt("'To the ones who stood beside us when it counted.'", "valor", "Steel and loyalty, tested and true.", { healHp: 6, healMp: 6, xp: 12 }),
        opt("'To fair deals and full purses ahead.'", "profit", "Here's to surviving—and thriving.", { gold: 5, xp: 10 }),
        opt("'To the stories we'll still be telling next year.'", "lore", "Every mile adds another page.", { xp: 14 })
      ])
  ];

  O.FellowshipEncounters = { LIST };
})(window.OAKHAVEN ||= {});
