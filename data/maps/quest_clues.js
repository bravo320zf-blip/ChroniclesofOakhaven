// Three discoveries in trail order, keyed by chapter even when entrances are shared.
(() => {
  "use strict";
  const O = window.OAKHAVEN;
  const evidence = {
    "bk_pt_01_marblehead": ["A wick trimmer reeks of whale oil","Crab tracks cross a lamp keeper’s bootprints","A bell sounds twice in the fog. No light answers"],
    "bk_pt_02_midnight_tree": ["Acorn shells have tiny arrow holes","A woodcutter heard orders shouted inside a tree","Rope ladders vanish into hollow bark"],
    "bk_pt_03_usurpers_tower": ["An enormous heel print crushes a border badge","Goblin feet follow the giant strides","A sentry’s horn hangs from an ogre-sized belt"],
    "bk_pt_04_ragannis_redoubt": ["Salt crunches under a wizard’s discarded sandals","Black glass splinters cut through a salt crust","Three black faces meet in a knife-sharp corner"],
    "bk_pt_05_grimspire": ["A climber’s rope ends in empty air","Mist casts a tower-shaped shadow","A stone arch frames clouds on both sides"],
    "bk_pt_06_rough_run": ["Fresh axe chips float against the current","A ferryman says Maren needs quiet oars","A taut line runs between two dam timbers"],
    "bk_pt_07_solanna_bael": ["Elven script covers a strip of birch bark","A scribe recites three questions in her sleep","The archive doors whisper back a date"],
    "bk_pt_08_guildmasters_retreat": ["A guild token bears a wind rose","A burglar swears he picked the same lock twice","Two identical keys hang above a cliff path"],
    "bk_pt_09_spire_sun_god": ["A pilgrim’s mirror catches a second sunrise","A roadside saint holds a polished disk","A shaft of light picks out a sealed lintel"],
    "bk_pt_10_stormcallers_tower": ["A copper prayer chain crackles","A shepherd’s flock shies at clear skies","Lightning keeps striking the same high point"],
    "bk_pt_11_bloodstone_tower": ["A warrant bears the Lord Marshal’s seal","A mason’s chisel is stained crimson","Red veins pulse across a wall without windows"],
    "bk_pt_12_lunar_knight": ["A silver horseshoe leaves no hoofprint","A knight’s pennant casts a crescent shadow","White dust spills through a moonlit arch"],
    "bk_b2_ravens_call_1": ["A fish basket carries a plea from Nargenstal","Moss clings to a raider’s discarded shield","Black smoke trails above the fishing huts"],
    "bk_b2_ravens_call_2": ["Fresh trollkin prints cover yesterday’s ashes","A watchman heard drums after nightfall","A shaman’s chant rises above the war cries"],
    "bk_b2_dib_1": ["A merchant’s bill of sale has bite marks","Little boots circle a single pair of wagon ruts","Someone has nailed battlements to a wagon"],
    "bk_b2_dib_2": ["Iron spikes punch regular holes beside the ruts","A carter saw Dib steering a moving fortress","An armored axle shrieks around the bend"],
    "bk_b2_enigma_1": ["A broken horn bears the seal of Roshgazi","A pilgrim draws three roads for Hecate","Minotaur hoofprints end at a carved puzzle"],
    "bk_b2_enigma_2": ["A chalk line doubles back on itself","A surveyor counts four streets in the same place","A painted doorway opens onto real cobbles"],
    "bk_b2_enigma_3": ["Scorched scales lie in a kobold footprint","A sentinel says the Heart is beating again","Ranks of little spears turn toward a wingbeat"],
    "bk_b2_sister_alkava": ["A festival ribbon is stamped Karvolia","A donor list has no signatures for the return trip","An empty tribute cart drips red wax"],
    "bk_b2_cat_and_mouse": ["Cat paws cross a spill of saffron","A spice seller saw Henna asking after a green jewel","Every stray cat is staring at the same patch of sand"],
    "bk_b2_spore_lord": ["A flour sack from Hulgig glows faintly","A healer brushes spores from a child’s scarf","Luminous caps ring a draft of cave air"],
    "bk_bol_01_rat_gang": ["Small wet footprints cross a dock tally","Two porters each swear they saw Matimer first","Twine gnawed clean through lies beside a wharf piling"],
    "bk_bol_02_everforge": ["A dwarven coal token is still warm","An apprentice knows the old presentation salute","Hammer blows ring behind a sealed stone door"],
    "bk_bol_03_rotten_kings": ["A well bucket comes up full of rat hair","A water carrier heard King Sketch giving orders below","A tripwire crosses the winding handle"],
    "bk_bol_04_clockwork_tower": ["A dropped gear ticks on bare earth","A clockmaker saw blue sparks over Gyre’s workshop","Every clock skips a beat at the same flash"],
    "bk_bol_05_doom_croaker": ["Squirrel tracks run across a patch of frost","A tiny courier carries a strip of World Tree bark","Ice crystals hang in a shimmering doorway"],
    "bk_bol_06_castle_sand": ["A wet sandal leaves dry prints","A thirsty traveler says the palms moved","A castle’s reflection ripples on bare sand"],
    "bk_bol_07_pirates_cove": ["Salt stiffens a scrap of sailcloth","A deckhand recognizes Jenny Harken’s knot","The name Inheritor is cut into a sea chest"],
    "bk_bol_08_all_seeing_eye": ["Blue glass dust fills a footprint","A farmer swears the temple appeared overnight","A stone eye follows the light of your torch"],
    "bk_bol_09_alchemists_guild": ["A cork bears Avilleton’s stamp","Three patients repeat the same phrase in unison","Full medicine bottles sit untouched outside the guild"],
    "bk_bol_10_the_hive": ["A blacksmith’s apron has been dragged through clay","A smith recognizes Devin’s maker’s mark","A hollow mound clicks like a hundred shears"],
    "bk_bol_11_deep_ones": ["A fishing net holds freshly broken black stone","A pilot’s old chart shows open water here","Wet chanting rolls out of the fog"],
    "bk_bol_12_thunderer": ["Green river silt coats a dragon carving","A boatman refuses to cross the rapids again","Wyvern talons have scored the monument’s base"],
    "bk_bol_13_reeds_whispers": ["A crimson reed curls around a bootlace","A woman from Farris hears her name in the rushes","The reeds whisper in two old voices"],
    "bk_bol_14_scorpion_prince": ["A tremor exposes a bronze stinger","Veiled pilgrims sweep sand from a giant claw","A line of scorpions disappears under carved sandstone"],
    "bk_bol_15_dark_forest": ["A snapped antler is wrapped in mourning cloth","A fleeing alseid sketches a missing diadem","Hoofprints circle a fallen standing stone"],
    "bk_bol_16_umbral_tower": ["A traveler’s cloak is pinned down by a black arrow","A trapper saw riders without reflections","Reed mud fills the tracks of a hunting party"],
    "bk_bol_17_warlocks_crypt": ["Two small crowns are stamped on a silver coin","A gravedigger tells of a king who bargained with Death","Two voices answer from inside a burial mound"],
    "bk_bol_18_aboleths_grotto": ["A Springwell jug smells of bitter metal","A thirsty child answers a question you only thought","Cold blue light shines between cacklewood roots"],
    "bk_bol_19_bloodwood": ["A cut branch bleeds through its wrapping","An alseid has a crimson ring branded on its flank","A circle of bark is slick with red sap"],
    "bk_bol_20_ghoul_outpost": ["A mining chit lists fifty missing workers","A split ore sample echoes every word twice","Military bootprints cross the duergar haul tracks"],
    "bk_bol_21_the_cistern": ["A damp prayer strip bears Tallenya’s seal","A drain cleaner hears scratching beneath the cistern","The sacred beacon flares over a blackened grate"],
    "bk_bol_22_fane_serpents": ["A snake skin is folded into four steps","A hired blade asks when Karakin will pay","Mercenary spikes bite into the last terrace"],
    "bk_bol_23_sky_stairs": ["A porter sells half-used climbing rope","A climber runs out of breath describing Beldestan","Frost rims a stair that climbs into cloud"],
    "bk_bol_24_void_citadel": ["An ice axe is bent like a hook","A climber saw two shadows cross the stars","Paired claw marks gouge the portcullis"],
    "bk_bol_25_triangle_shadows": ["Three cuts form a triangle in fresh lumber","Galon’s apprentice identifies a dwarven adze","Daylight stops at a wall of dark trunks"],
    "bk_b5_shadow_fey_1": ["Frost covers a House Stross seal","A clerk says the Winter Court revoked a pact","Zobeck’s crest lies under a sheet of ice"],
    "bk_b5_shadow_fey_2": ["A calling card is blank until shaded","A courtier rehearses a bow to an empty chair","Invisible guests applaud behind a curtain"],
    "bk_b5_shadow_fey_3": ["A golden feather has burnt through a glove","A huntsman says Sarastra wants a living plume","One treetop glows like a coal in twilight"],
    "bk_b5_shadow_fey_4": ["A royal summons curls into a spiral","A page pulls black thorns from his cuffs","Sulfur stains a Winter Court seal"],
    "bk_b5_fire_cult": ["Jessop’s laundry tag lies in ash","An orderly smells smoke beneath the asylum","A fiery hymn rattles the barred windows"],
    "bk_b5_rat_among_us_1": ["Rats carry crumbs in procession","A docker hears Chittr’k’k between squeaks","Tiny offerings cover a wharf shrine"],
    "bk_b5_rat_among_us_2": ["A silver grate bears Jeeb’s mark","A rich merchant’s cellar has a second stair","Gnawing echoes beneath the wine racks"],
    "bk_b5_howling_moon": ["A gilt invitation shows a full moon","Merchants carry feast platters underground","Howls drown out a midnight toast"],
    "bk_b5_shadow_toll": ["A toll coin has no shadow","A guard remembers Jaffmin’s false name","Shadows dance across an empty path"],
    "bk_b5_swept_away": ["A lucky token spins against the wind","A boy counts runes on a stone rubbing","Loose stones lift around the obelisk"],
    "bk_b5_ice_maiden": ["A child’s mitten is frozen stiff","A fisher counts three missing beds","Small footprints vanish beneath a curtain of ice"],
    "bk_b5_king_ill_fortune": ["A gambler’s dice have melted together","A rider reports a blast in the badlands","A tower leans over a black scorch mark"],
    "bk_b5_trollkin_hunt": ["Empty crayfish pots litter the bank","A trapper blames the Red Craw clan","Two hunting parties stalk the same reeds"],
    "bk_b6_eldritch_1_dust_goblins": ["A gate key lies in fairy dust","A survivor calls for Hana","Goblin tracks slide into a fresh pit"],
    "bk_b6_eldritch_2_green_shadows": ["A hero’s carved name glows green","A tomb guard begs for reinforcements","The monument’s plinth opens from below"],
    "bk_b6_eldritch_3_qorgeth": ["Worms writhe inside a prayer book","A mourner mouths Qorgeth’s name","Carrion flies stream through a shrine door"],
    "bk_b6_eldritch_4_devils_thumb": ["Chalky white dust stains a plague mask","A boatman refuses fares to Highgate","Quarantine marks cover limestone doors"],
    "bk_b6_eldritch_5_indigo_star": ["A blue chime hums in your pack","Finnius’s courier checks the pitch","An indigo star pulses beneath the soil"],
    "bk_b6_eldritch_6_wind_lords": ["A palace tile falls from clear sky","A gnoll boasts of Odjanbago’s greatest theft","A floating balcony trails a boarding rope"],
    "bk_b6_eldritch_7_undying_tourney": ["A betting slip lists dead champions","A pit fighter whispers of rebellion","The crowd chants for the Corpse Tearers"],
    "bk_b6_frozen_castle": ["A shattered battlement lies on blue ice","A guide saw Skyreach fall","A furrow splits the Miklos Glacier"],
    "bk_b6_grimalkin_1": ["A perfumed invitation bears a paw seal","A salon guest mentions a gnoll princess","Laughter spills through a beaded curtain"],
    "bk_b6_grimalkin_2": ["A cat charm gives a muffled cry","A porter saw three groups pursuing one relic","Dead feet shuffle across the bazaar"],
    "bk_b6_grimalkin_3": ["A plumb line comes up dry","A diver marks forty-six feet on a rope","Something growls beneath the sand"],
    "bk_b7_eog_1_undercity": ["A missing person’s notice bears a crown","A cobbler hears footsteps under Zobeck","A paving stone lifts in Crown Square"],
    "bk_b7_eog_2_sister_adelind": ["A brass oracle spits out a thread","A pilgrim carries Adelind’s embroidered likeness","A torn hem flutters over the mountain road"],
    "bk_b7_eog_3_blood_marriage": ["A wedding cord is tied around a spear","A shield maiden reports a stolen bride price","Cultists sing a wedding dirge"],
    "bk_b7_eog_4_ghul_king": ["A royal plea bears Urzula’s broken seal","A shadow guide asks after Avgost","A ghul crest marks a stair for the dead"],
    "bk_b7_eog_5_fuligin_realm": ["Soot consumes a lantern’s glow","A guide names Lillefor in a warning","Dark pillars frame a pit of moving flesh"],
    "bk_b7_eog_6_vandekhul": ["A coin bears Nicoforus’s scratched likeness","A loyalist offers a secret countersign","White gates loom over a silent procession"],
    "bk_b7_three_little_pigs": ["A pig mask lies in festival confetti","A reveler saw Omar leave in haste","Three sets of trotters cross a merchant’s sash"],
    "bk_b7_nargoth_1": ["An old star chart is missing a corner","A surveyor aligns a hill with a constellation","Vines hide a carved night sky"],
    "bk_b7_nargoth_2": ["A cult robe smells of machine oil","A sentry mutters Nargoth’s password","A pressure plate clicks on the upper landing"],
    "bk_b7_nargoth_3": ["Starlight leaks through a broken floor","A priest’s notes describe an impossible orbit","The lower stair bends into black sky"],
    "bk_b7_last_gasp": ["A dead lamp still has oil","A tomb robber rations breaths aloud","A stone seal sucks air through a pinhole"],
    "bk_b8_ms_1_crossroads": ["A dispatch bears black mourning wax","A groom recalls General Legora’s last ride","Blood flecks the snow at a crossroads"],
    "bk_b8_ms_2_bridge": ["A gnome’s spanner is scalding hot","An engineer reports a missing safety pin","The Puffing Bridge wheezes out of rhythm"],
    "bk_b8_ms_3_mhalmet": ["A gaming chip conceals a floor plan","A dealer knows Nadi’s shift changes","Four dates are circled on a vault schedule"],
    "bk_b8_ms_4_tomorrows": ["A black feather marks tomorrow’s date","Rowanmantle’s agent asks after Professor Skein","A chamber clock runs a day ahead"],
    "bk_b8_ms_5_wake_war": ["A dust goblin carries a new banner","A scout holds up four fingers in warning","Rival war drums beat in unison"],
    "bk_b8_ms_6_fallen_star": ["Star metal glows in a dwarf’s beard","A reaver saw daylight at midnight","A luminous streak cuts the hillside"],
    "bk_b8_prep_1_marrow_mines": ["A miner’s pick is white with bone meal","A pit boss measures a rib in wagon lengths","Rails run into a stone marrow shaft"],
    "bk_b8_prep_2_pallon": ["A salt-stained prayer names Pallon","A rower charts gaps in the Witch’s Teeth","The tide uncovers a hidden hinge"],
    "bk_b8_prep_3_claret": ["A tuning fork vibrates in silence","A singer’s voice cuts off at five feet","Three channels feed a red spring"],
    "bk_b8_prep_4_five_corners": ["A chalk mark burns with ozone","A tenant counts five corners in a square room","Light leaks between crate boards"],
    "bk_b8_prep_5_icebound": ["A frost rune scars a trail post","A sentry from Gorol’s fears the ice mage","Glacial steps lead to a frozen terrace"],
    "bk_b8_prep_6_horrid_wake": ["A beetle lies scorched in its shell","A ranger measures thirty feet of dead turf","The black trail ends in a ripple of air"],
    "bk_b9_prep_7_betting": ["A torn betting slip smells medicinal","A handler says the dogmoles won’t sleep","An empty vial rolls under the fighting pens"],
    "bk_b9_prep_8_burning_crater": ["Warm cinders rain on the border road","A guard found footprints larger than shields","A giant shadow moves in the smoking crater"],
    "bk_b9_prep_9_atop_mountain": ["Silver ash coats a pilgrim’s fingers","A climber carries an empty consecrated flask","Water sings on the sacred summit"],
    "bk_b9_prep_10_revelers_feet": ["A jeweled slipper sits in refuse","A scullion reports scratching beneath the feast","Music shakes dust from the cellar ceiling"],
    "bk_b9_prep_11_obsidian_pass": ["A mirror shard reflects green branches","A sentry calls for shields at the pass","Black cliffs narrow to a single stand"],
    "bk_b9_tob2_1_track_thief": ["A singed ledger names Kolchak","A thief offers a counting-house key","One board has been pried off the burnt door"],
    "bk_b9_tob2_2_forsaken_fort": ["A border flag crawls with insects","A rider says no sentry answered","A swarm pours through the fort shutters"],
    "bk_b9_tob2_3_twisted_wreath": ["A thorn wreath has grown around a candle","A hedge mage admits the circle broke","Briars twist into a summoning sigil"],
    "bk_b9_tob2_4_hungry_dead": ["A sea idol bears fresh bite marks","A sailor counts two rocks beyond the surf","Hungry voices rise with the tide"],
    "bk_b9_tob2_5_thyrdun": ["A new mine sign reads Thyrdun","A dwarf waves a surveyor’s torn map","A trapped pick taps out a distress call"],
    "bk_b9_tob2_6_crystalline": ["Yellow mineral crust coats a boot","A miner describes hot winds in Brimstone Gorge","A single crystal towers over steaming pools"],
    "bk_b9_tob2_7_horseshoe_oasis": ["Hoofprints crowd an empty waterskin","A caravan master fears the fight at the spring","Two sets of fresh territorial marks overlap"],
    "bk_b10_tob2_8_river_tomb": ["A bronze arm ring washes ashore","Brildwyn’s companions left a river marker","Sgavaldyr’s name emerges from the bank"],
    "bk_b10_tob2_9_worm_god": ["A torn shawl smells of tanning oil","Osdek’s neighbor saw Sylvia near the old manor","A worm emblem marks a rotting door"],
    "bk_b10_tob2_10_mountain_lotus": ["A lotus charm is packed with snow","A pilgrim says the monks stopped answering","A temple bell swings in the blizzard"],
    "bk_b10_tob2_11_skulltop_tor": ["An ivory chip is bigger than a helmet","A shepherd describes a hill with teeth","A tunnel yawns beneath a giant jaw"],
    "bk_b10_tob2_12_crucible": ["Clay fingers twitch in a slag heap","A smith saw Azad buying molds","Heavy feet march out of the foundry"],
    "bk_b10_tob2_13_fire_fury": ["A goat trail is covered in warm ash","A guide hears Olov Yurak rumbling","Lava glows through cracks in the slope"],
    "bk_b10_p2_1_starry_breach": ["A star burns beneath clear ice","An explorer’s compass points straight up","The night sky splits at ground level"],
    "bk_b10_p2_2_ooze_tomb": ["A centaur’s flask holds green sludge","A ferryman warns of a broken oath","Slime creeps over a half-drowned tomb"],
    "bk_b10_p2_3_steel_horde": ["Twin trenches crush the border grass","A scout heard an army inside one engine","Iron plates grind over the ridge"],
    "bk_b10_p2_4_void_walker": ["A signal flag has faded to black","A watchman saw the beacon fold inward","Shadows climb the tower against the light"],
    "bk_b10_p2_5_hell_glittering": ["Gold flecks cling to a key","Enkam’s clerk counts six locked rooms","Glitter shines inside an unbroken lock"],
    "bk_b10_p2_6_neither_sail": ["A passage token bears a silver shoe","Sara’s crew stows the oars early","A ship glides without a breath of wind"],
    "bk_b11_sc_1_ruins": ["A Redtower petition bears a bloody thumbprint","A mason points out the broken hill fort","A gaoler’s keys rattle beneath red stone"],
    "bk_b11_sc_2_scriptorium": ["A singed manuscript smells of acid","Dust goblins carry stolen inkpots","Furnace light flickers across rows of desks"],
    "bk_b11_sc_3_barracks": ["A ring of brass fits a dwarven gauntlet","A veteran recognizes a mercenary rune","Bunk frames stretch down a vaulted hall"],
    "bk_b11_sc_4_bat_caverns": ["Bat droppings coat a rope rung","A delver uncoils eighty feet of ladder","Wingbeats echo over infernal whispers"],
    "bk_b11_sc_5_black_river": ["Black silt coats an ancient stair","A boatman swears the current runs both ways","A twig floats upstream under the citadel"],
    "bk_b11_sc_6_howling_halls": ["A loose nail rolls uphill","A delver lost his pack to a sudden gale","Air screams through a perfectly round hole"],
    "bk_b11_sc_7_gellert": ["Gellert’s seal appears on six orders","A prisoner fears the master below","Every scarlet corridor bears the same signature"],
    "bk_b11_p2_7_odeum": ["A theater ticket admits one at midnight","An usher sets aside three seats for crones","Three voices predict the final curtain"],
    "bk_b11_p2_8_tangled_temple": ["A temple offering sprouts roots","A gardener saw vines watching him","Tendrils lift a ceiling tile"],
    "bk_b11_p2_9_sparking_spire": ["A burnt copper coil hums","An apprentice reports a cracked capacitor","Blue sparks climb the abandoned spire"],
    "bk_b11_p2_10_black_tears": ["A pebble weeps black droplets","A woodcutter heard a hundred tongues","Dead trunks drip into a silent valley"],
    "bk_b11_p2_11_aganatha": ["A burial shroud is lined with frost","A mourner asks after Aganatha’s remains","Ice blooms on an obsidian reliquary"],
    "bk_b12_remballo_rogues": ["A torn charter bears four corner seals","A rogue invokes sanctuary in Remballo","Four guards watch a single courtyard"],
    "bk_b12_sanctuary_belches": ["A frozen letter bears Mayor Gioso’s mark","A traveler from Olsha describes a mighty belch","A sour gust rattles a shrine bell"],
    "bk_b12_sea_of_bones": ["A vial of starlight bobs in foam","A sailor offers passage on the Fey Rose","Bones spiral around a patch of ooze"],
    "bk_b12_dusk_queen": ["A splinter reflects perpetual dusk","A forester counts five glints among the trees","The path changes under a violet shadow"],
    "bk_b12_zob_everyone_lies": ["A tiny spyglass lies in chimney soot","Two informants give opposite alibis","A third witness wears both guild colors"],
    "bk_b12_zob_rust": ["A corroded weight cheats the scales","A trader names Mister Corpulent","Rat teeth have scored a Tarnish invoice"],
    "bk_b12_zob_fish_rose": ["A rose is painted over a fish","Ziv’s lookout sketches Greymark’s windows","A painted figure moves before you do"],
    "bk_b12_zob_first_lab": ["A damp hem drags through chalk","A porter warns of the Dragged Woman","A long-sealed laboratory lock clicks open"],
    "bk_b12_zob_rebuilding_man": ["A brass heart ticks unevenly","A nurse says Heet must last until dawn","A vacant metal body waits by a bed"],
    "bk_b12_zob_ripper": ["A riverfront notice lists another victim","A watchman compares matching knife cuts","Sulfur clings to a torn cuff"],
    "bk_b12_zob_flesh_fails": ["A gala mask fits a noble profile","A steward asks you to imitate Streck","A place card awaits the missing lord"],
    "bk_b13_night_messengers": ["A fallen courier clutches a badge","A deputy tests your night call","Sealed dispatches lie under a dark lantern"],
    "bk_b13_tenebrous_plain": ["A hunter has forgotten his own name","A guide warns against drinking from Lethe","Mist fills the tracks of a hunting beast"],
    "bk_b13_weeper_shadow": ["A storybook ends halfway through Womford","A child remembers a village nobody can find","Weeping comes from between two pages"],
    "bk_b13_pale_roses": ["A pale rose is missing its pin","A courtier burns a lady’s invitation","One white petal bears a bloody fingerprint"],
    "bk_b13_reflections_remembrance": ["A shard reflects an unfamiliar memory","A logger saw the dead in Blackwood","Brightsigh glitters through the branches"],
    "bk_b13_big_briar": ["A blessing is signed with a hoofprint","A villager from Leer snorts mid-sentence","Briars twist around a pig trough"],
    "bk_b13_paletree_rise": ["A scholar’s rubbing names Melgros","A monk cracks the shutters to pass a map","A pale tree matches the treatise sketch"],
    "bk_b13_horn_revels": ["A barrel hoop is tangled in roses","A reveler mimics a hunting call","A horn sounds in the ruined wine court"],
    "bk_b13_silent_rites": ["A stone plinth stands empty","Pritha’s courier insists on silence","A statue’s outline marks a dusty cart"],
    "bk_b13_house_reciprocities": ["A bear paw presses a crossroads token","Urshaka’s messenger asks what you can offer","Two gifts hang in a balanced scale"],
    "bk_b13_shades_shadows": ["A wine stain obscures a song","A guest at Horn Gate hums the missing line","Wet oil paint marks a glass stem"],
    "bk_b13_time_twister": ["A child’s footprint ages into a woman’s","A traveler remembers tomorrow’s storm","Oshragora’s broken clock ticks backward"],
    "bk_b13_radiance_lost": ["A black silk letter catches no light","A scholar seeks an escort to vanished ruins","A dim halo shines through the silk"],
    "bk_b14_wastes_sanctum": ["A whisper rises from scorched sand","A wanderer repeats words in an elder tongue","A buried lintel answers in the same voice"],
    "bk_b14_anax_apogeion": ["An empty ration bowl bears a sun","A pilgrim recalls the fast of Anax","Sand pours through a bleached temple roof"],
    "bk_b14_strange_alchemy": ["A bent gadget sprouts a tiny eye","Vivi’s apprentice offers a sparking probe","The probe arcs toward an alchemical spill"],
    "bk_b14_dust_to_dust": ["Black dust forms perfect hexagons","A climber names the Pillars of the Gods","Six-sided columns rise through a dust cloud"],
    "bk_b14_vault_god_king": ["A metal splinter pulls at your buckle","A fanatic kneels before a fallen star","A royal emblem glows on a twisted hatch"],
    "bk_b14_cry_for_help": ["A mercenary badge lies in wet reeds","A wounded scout points to the marsh fringe","A faint cry carries over bloody footprints"],
    "bk_b14_flaying_star": ["Gnoll tracks circle a glassy stone","A nomad remembers the Flaying Star legend","A shattered pyramid sinks below the crater rim"],
    "bk_b14_spiders_eye": ["A merchant’s silver ingot bears a spider","An escort checks the bullion count twice","Loaded wheels cut deeply into the waste"],
    "bk_b14_shattered_halls": ["A rivet bears no earthly maker’s mark","Terlyn’s assistant describes a ship without sails","A corridor of torn metal opens to the sky"],
    "bk_b14_tumultuous_dark": ["A ribbon is stitched with Sylphie’s initials","A Salzbach neighbor remembers a stranger","A child’s tracks follow a whispering shadow"],
    "bk_b15_no_one_leaves": ["An iron tally reads Espolmar","A miner insists the hills moved overnight","Every bootprint leads into the basalt mine"],
    "bk_b15_crystalline_sepulcher": ["A crystal chip holds a trapped bubble","A ferryman recalls the Mage Wars","An abandoned tower reflects across glassy water"],
    "bk_b15_portal_hunt": ["A dragon tribute lies untouched","A hunter says Everstrife missed feeding day","Rival treasure maps mark the same gateway"],
    "bk_b15_dead_and_buried": ["A sand-filled cradle bears a prayer","A pilgrim speaks of the Children of Tomorrow","Small votive hands protrude from a buried wall"],
    "bk_b15_down_the_gullet": ["A dig brush carries Soave’s initials","A herald delivers Lord Avius’s plea","An archaeologist’s trail slips into a gaping hollow"],
    "bk_b15_walking_fortress": ["Sixteen prayer knots hang from a harness","A Mavrite warns of a false guide","Fortress tracks look disturbingly like footprints"],
    "bk_b15_doomed_patrol": ["A Wasterider spur lies in the dust","Raftis’s scout counts riderless mounts","Satarre tracks surround a cold patrol fire"],
    "bk_b15_worm_king": ["A flint blade vibrates in your palm","A shepherd traces ley lines over the hills","The Worm King’s crest crowns a shattered gate"],
    "bk_b15_tomb_of_mercy": ["Rain has eaten holes in a pilgrim’s cloak","An augur begs for cold iron","Acid hisses on Mother Mercy’s stones"],
    "bk_b15_tomb_tiberesh": ["A golden falcon stamps a dig permit","A laborer unearths a royal cartouche","Tiberesh’s name runs down a newly exposed door"],
    "bk_b16_marg_hollow": ["A milk pail has soured overnight","A dairymaid from Levoča fears the trees","A hollow trunk echoes with a village voice"],
    "bk_b16_marg_honey_queen": ["Auburn hair sticks to a honeycomb","Terelsa’s contact wears a beekeeper’s veil","Bees gather around a discarded braid"],
    "bk_b16_marg_vengeful_heart": ["A child’s drawing shows empty chairs","A peddler found no adults in Incot","Small hands have built a roadside memorial"],
    "bk_b16_marg_fang": ["A crimson thread catches on a thorn","A grandmother calls for Czerwonya","Wolf tracks ring a ritual clearing"],
    "bk_b16_marg_griffon_heist": ["A black down feather sticks to an eggshell","A stranger speaks of Lesharrkk’s missing brood","A tiny beak pecks inside a stolen basket"],
    "bk_b16_marg_spider_crone": ["A wood axe is wrapped in webbing","An innkeeper recalls a stormbound stranger","A spider crawls out of a swollen oak gall"],
    "bk_b16_marg_blood_thorns": ["A handfasting cord lies trampled","A bride describes boars screaming in pain","Thorns trail from bloody tusk marks"],
    "bk_b16_marg_grandmothers_fire": ["A hearth coal is cold to the core","A grandmother’s neighbor begs for kindling","Snow settles on a smokeless chimney"],
    "bk_b16_marg_vengeful_dragon": ["Levoča’s old warning bell rings again","A herder heard three roars at once","Three scorch lines meet in a single footprint"],
    "bk_b16_derende_1": ["A leaf shades an entire cart","A climber counts five enormous trunks","The treetops curl like grasping fingers"],
    "bk_b16_derende_2": ["A mushroom repeats your greeting","A fox complains about the weather","Every creature in the clearing speaks as one"],
    "bk_b16_derende_3": ["A root beats beneath your boot","A forester saw a strange coronation","A ritual circle pulses with the wood"],
    "bk_b17_tob3_proudheart": ["A broken fence has deep tooth marks","Grumbo’s neighbor counted another loss","Unfamiliar tracks circle a halfling farm"],
    "bk_b17_tob3_dromedaries": ["A camel tether has snapped clean through","A drover saw a dragon’s shadow","Scattered hoofprints converge on a fallen pack"],
    "bk_b17_tob3_farmyard": ["A farm gate is braced from inside","A Hundedel cousin begs you to hurry","A child waves through a barricaded shutter"],
    "bk_b17_tob3_lonely_cove": ["Salt water drips from a merchant’s manifest","A climber reports wreckage below","Broken cargo crates knock against the cliff"],
    "bk_b17_tob3_auto_banditry": ["A brass footprint dents the road","A coachman was robbed by a machine","Bandit whistles set metal feet marching"],
    "bk_b17_tob3_evil_rises": ["Flour dust coats a poison warning","A customer insists Amaranth is innocent","An angry crowd surrounds a warm bakery"],
    "bk_b17_tob3_four_part": ["A child’s toy whistles a single note","An orphan’s friend heard four voices","Harmony swells from a roofless music hall"],
    "bk_b17_tob3_harvest_fangs": ["A grain sack is empty except for a fang","A farmer from Sycamore Crossing offers his last seed","Bite marks mar the harvest sheaves"],
    "bk_b17_tob3_pavilion": ["A ticket asks for a secret as payment","A guest has forgotten what she confessed","A pavilion opens wider than its walls"],
    "bk_b17_tob3_rainforest": ["A vine lashes at a passing axe","A Bukofa guide refuses to enter the grove","Furious laughter shakes the jungle canopy"],
    "bk_b17_tob3_safe_sound": ["Huge feline prints cross a trade road","A carter describes a silent ambush","High claw marks define the catamount’s territory"],
    "bk_b17_tob3_lord_gorgo": ["A craftsman’s stamp reads Gorgo","A hunter avoids the wooded peak","Spiteful Keep’s silhouette cuts the skyline"],
    "bk_b18_tob3_perfidious_guru": ["An alpine prayer bead contains a tiny mirror","A disciple offers to read your soul","Rows of empty shoes face a sanctuary"],
    "bk_b18_tob3_wrackwater": ["A search whistle washes up in kelp","A boatman remembers two missing parties","Fog swallows the end of Wrackwater spit"],
    "bk_b18_tob3_lost_forge": ["A dwarven ingot bears a dragon scar","A smith swears the abandoned forge is lit","Fresh sparks drift from the old fort"],
    "bk_b18_tob3_margrave_millard": ["A cage key bears Millard’s initials","A keeper refuses to describe the new arrivals","Several different cries come from one enclosure"],
    "bk_b18_tob3_green_sanctum": ["A rare cutting grows through its jar","A sailor remembers the late botanist","Green branches burst from a glass roof"],
    "bk_b18_tob3_mother_celeste": ["A silver gull decorates a broken spar","A diver marks a reef on a chart","Curtains sway beneath the wreck’s windows"],
    "bk_b18_tob3_caldera": ["Volcanic grit coats ripe fruit","A Dorma farmer saw the sky tear","Strange light spills from Magra’s caldera"],
    "bk_b18_tob3_eclipsed_chapel": ["An unfinished halo adorns a scrap of plaster","Pol’s apprentice begs for a night watch","An eclipse darkens the chapel mural"],
    "bk_b18_tob3_twisted_sanctuary": ["A tailor’s receipt bears a veiled face","A customer heard prayers behind the fitting room","A mannequin stands on a hidden seam"],
    "bk_b18_tob3_midnight_ride": ["A horseshoe lies in a midnight circle","A farmer saw cultists riding after dark","Strange riders’ tracks cut across the fields"],
    "bk_b18_tob3_deep_king": ["A luminous fungus lights a crevice","A caver speaks of a king below","The cavern floor glows like a night sky"],
    "bk_b19_mossbeard_1": ["A timber raft drifts without a crew","A ferryman brings an alarm from Moonbright","A shadow spreads where two rivers meet"],
    "bk_b19_mossbeard_2": ["A timber contract is torn in half","A councilor seeks a speaker for the trees","Huge rooted feet wait at a meeting stone"],
    "bk_b19_mossbeard_3": ["A sentinel’s oak heart has split","A refugee says the woods no longer hold","Dead footprints march toward Moonbright"],
    "bk_b19_clattering_keep": ["A mason’s plumb bob lies in weeds","A wagoner heard a captive tapping","Loose stones clatter beyond Yellete’s gate"],
    "bk_b19_pride_illyria": ["A prison number is scratched into driftwood","A smuggler knows Illyria’s blind spot","A chain rattles inside a sea cliff"],
    "bk_b19_spelldrinker_cavern": ["A wet spell scroll has gone blank","A lecturer remembers a school below ground","Mist swallows the light of a cantrip"],
    "bk_b19_red_lenny": ["A pie wrapper bears Red Lenny’s smiling face","A regular refuses to discuss the filling","A sweet crust smell masks something sour"],
    "bk_b19_seal_rhydaas": ["Hot air whistles through a stone tooth","A mason describes Rhydaas’s seal","Smoke billows between enormous carved jaws"],
    "bk_b19_seven_steeds": ["A freight tag shows seven horses","A coach driver is missing a shipment","Every guest in the coaching house falls silent"],
    "bk_b19_bagiennik_game": ["A boy’s cap hangs from a snare","Tomra’s messenger warns of tricks","A hidden cord tightens over marsh water"],
    "bk_b19_returners_tower": ["A torn cult banner crackles with static","A Tarrini guard reports the watch has fallen","Lightning silhouettes figures on the parapet"],
    "bk_b20_firefalls_ghoss": ["A charity map ends in a smudge","A priest recalls the name Ghoss","Fire pours over the lip of a mountain"],
    "bk_b20_rune_crypt_sianis": ["Black feathers litter a family register","A ravenfolk digger fears the Helari curse","Runes glow beneath the name Sianis"],
    "bk_b20_scorpions_shadow": ["Drops of blood mark a courier’s trail","A scout from Anu-Asir found an empty satchel","A scorpion shadow crosses the watchtower door"],
    "bk_b20_rime_and_salt": ["Sea salt sparkles on frozen mail","A dwarf recalls Binalric’s signal fire","The cliff beacon stands dark under rime"],
    "bk_b20_infernal_salt_pits": ["A copper mask is crusted with salt","A miner owes his wages to Mammon","Coins glint beneath Ghatazi’s white pits"],
    "bk_b20_ill_met_moonlight": ["An abandoned bundle bears a fey knot","A furious parent points at a traveler","Two sets of prints contradict the mob’s story"],
    "bk_b20_lamassus_secrets": ["A dam keeper carries a winged bull seal","A guard reports owls with human voices","Feathers pile on the palace spillway"],
    "bk_b20_mad_maze_moon": ["Four lunar coins lie face down","A blind guide names four forgotten rulers","Moon phases mark a lightless junction"],
    "bk_b20_queens_desire": ["A mooring line bears Marie’s knot","A Messori docker reports a stranded crew","The Queen’s Desire rocks against its berth"],
    "bk_b20_leeward_shore": ["A crab shell bears a scout’s notch","Brechen’s mate checks the lee wind","Scavengers wheel over an island beach"],
    "bk_b21_monkey_business": ["Three bills of sale describe the same crate","A stevedore heard three different alibis","Tiny handprints climb a pier piling"],
    "bk_b21_black_sarcophagus": ["Black lotus petals cling to climbing rope","A climber sells bent pitons by the handful","A burial seal lies in the chalk beneath the cliffs"],
    "bk_b21_smugglers_run": ["A Trombei shoe lies tangled in twine","Beatriz's name is scratched on a crate","A taut fishing net runs to a warehouse latch"],
    "bk_b21_bramble_king": ["Thorns puncture a village notice","A child draws a crown in the dirt","A hedge is clawing through the shutters"],
    "bk_b21_mushroom_queen": ["Red spores stripe a black stump","A forester's axe sprouts gills","Fungus grows in the outline of double doors"],
    "bk_b21_shadows_envy": ["A rabbit casts two shadows","A fey scout warns of a quarrel across the veil","The haze swallows even the noon sun"],
    "bk_b21_illyrian_fleet": ["Illyrian nails wash up among dead crabs","A plank bears the name Menalcas","Something rattles in the ribs of a wreck"],
    "bk_b21_trollheim_1": ["A dispatch pouch still holds blank paper","A courier has had no word from Fjellgard","Smoke has stopped rising from every chimney"],
    "bk_b21_trollheim_2": ["A trapper found sun marks on his snares","Wolf tracks mingle with bare footprints","A whole pack answers a single human call"],
    "bk_b21_trollheim_3": ["Uffi's expedition pennants are frozen stiff","A sled driver saw light above the ice","The beacon flashes through closed eyelids"],
    "bk_b22_pigs_1": ["A merchant calls Nulah's name","A scrap of Omar's wrapping silk flutters loose","A search party has marked the last sighting in chalk"],
    "bk_b22_pigs_2": ["A vulture circles a date seller","A sweet golden fruit hums in its basket","Nefertari's feather lies beside a message for Armina"],
    "bk_b22_pigs_3": ["A banquet invitation smells of brine","Little teeth have gnawed a pig mask","Rat tracks vanish under a cellar door"],
    "bk_b22_fowl_1": ["A cork drops from the sky","A publican points to beak-sized holes in his kegs","The flock hiccups in unison"],
    "bk_b22_fowl_2": ["Yvette's kerchief catches on a milestone","A pilgrim heard drunken singing by the shrine","Two stone gods wear matching nests"],
    "bk_b22_fowl_3": ["A frog blinks with too many eyes","A swamp guide found silverware in the mud","Claws have scored a long dining bench"],
    "bk_b22_sunken_library": ["Sabine's book list is damp at the corners","A diver dries pages on a line","Shelf numbers gleam beneath standing water"],
    "bk_b22_run_like_hell": ["A stable boy carries a broken lock","Hoofprints smell of sulfur","The straw is burning from underneath"],
    "bk_b22_hallowhall": ["A royal warrant bears Magdar's seal","A survivor sketches the hall's defenses","A tripwire runs beneath a fallen banner"],
    "bk_b22_dark_aerie": ["Red grit chokes a discarded collar","A caravan scout saw gnolls in the storm","An enormous feather casts a moving shadow"],
    "bk_b23_adoration_quolo": ["A fisher wears Quolo's likeness","A sailor rehearses a suspiciously polished rescue story","Fresh offerings cover a seaside altar"],
    "bk_b23_song_undying": ["A boy's song cuts off midverse","A docker ducks at the glint of a knife","A child's wet footprints slip between stacked barrels"],
    "bk_b23_wandering_whelp": ["A honey jar rolls out of the brush","A berry picker remembers Khemma's laugh","Tiny bear tracks disappear into bracken"],
    "bk_b23_out_of_phase": ["Haze gathers without a trace of smoke","A broker's measuring rod passes through stone","Lake water ripples a moment before each footfall"],
    "bk_b23_savage_oasis": ["A rider warns of the Mad Spring","An oasis palm has grown teeth","A vast crawling shadow blots out the dunes"],
    "bk_b23_lost_and_found": ["A black hammer marks a folded note","A messenger asks for House Aldous-Donner","Black sealing wax is still soft on a doorstep"],
    "bk_b23_twelve_goats": ["A truce notice bears twelve goat heads","A patron flees with a scorched beard","Little cloven prints smoke beneath the tavern sign"],
    "bk_b23_drinking_problem": ["A mug lies beside its broken handle","Vilmos's rum barrels giggle when tapped","A tiny voice sobs through a bung hole"],
    "bk_b23_garden_shade_shadows": ["Hedge cuttings stay dark in sunlight","An Ogrodu family searches for its front door","A garden arch closes behind a stray dog"],
    "bk_b23_gold_and_glory": ["A Pioneer badge glints in the dust","A recruit quotes Zavrin's contract from memory","Mercenaries signal for silence from cover"],
    "bk_b24_light_of_memoria": ["A student's satchel spills root fibers","A gardener saw Tymon digging up a relic","Light pours sideways through a hole in the air"],
    "bk_b24_longest_shadow": ["A child's mitten hangs from a thorn","Teppen's searchers have tied ribbons in pairs","Small tracks continue across a shadow without touching soil"],
    "bk_b24_white_worg_accord": ["White fur clings to a mooring line","A sailor names the Wellenreiter","Trollkin oars beat against the current"],
    "bk_b24_death_of_a_mage": ["A clockmaker's parcel lies unclaimed","Two artisans ask after Uvalius","A mechanical knocker taps from inside"],
    "bk_b24_beacon_rock": ["An oarlock bears a grave raider's mark","A boatman waits for afternoon fog","A beacon shines through a ragged bank of mist"],
    "bk_b24_beneath_witchwillow": ["A bridal wreath lies in the weeds","A maid recognizes Lilli's embroidery","Willow branches trail over a single set of prints"],
    "bk_b24_glowing_ossuary": ["A mason refuses to copy a glowing symbol","A tomb plan carries Naz'Vaza's signature","Cold light leaks through the joints of a burial slab"],
    "bk_b24_river_king_1": ["A trail of meal dust leads away from a cart","A mill hand calls across the pond","The waterwheel turns against the flow"],
    "bk_b24_river_king_2": ["Summer flowers push through old leaves","A red cap bobs above the reeds","Frogs fall silent as the path shifts"],
    "bk_b24_river_king_3": ["A birch bark ticket flutters past","A fiddler tunes up for the fair","Two voices argue over a single gate key"],
    "bk_b24_river_king_4": ["A scorched log is wrapped in silk","A scout whispers of the dragon clearing","Thick webs bridge the trees like ropes"],
    "bk_b24_river_king_5": ["A river tune keeps drawing you off the road","A ferryman stuffs wax into his ears","Crystal spires shimmer in the headwaters"],
    "bk_b24_river_king_6": ["Kolya's runners carry bundles of stakes","A miller hands out flour sacks for barricades","Fey horns sound beyond the false mill"],
    "bk_b25_bleakspire": ["Flint chips form a little skull","A shepherd avoids the valley after dusk","A tower's shadow falls across frostbitten grass"],
    "bk_b25_rustspike": ["Rust flakes stain the trail orange","A smith recognizes iron from Rustspike","A portcullis shrieks high on the tor"],
    "bk_b25_cathedral_black_goat": ["Black wool snags on a charred tree","A mason flees with mortar still on his boots","Chanting drifts from a half-built nave"],
    "bk_b25_ghost_light_marshes": ["A pale flame bobs above the rushes","A widow warns against trusting the wise woman","The lights gather where the bog is deepest"],
    "bk_b25_nichenevin": ["A caravan tag hangs from a goblin's hat","Traders argue over a stolen border shipment","A dozen auction bells ring out of time"],
    "bk_b25_tangleside": ["A Tangleside sentry waves for help","Three different toes sprout from one troll print","The palisade bows under a sudden impact"],
    "bk_b25_wasteland_drake": ["Glass splinters crunch underfoot","A prospector traces a maze melted by lightning","A drake's breath fogs a glass tunnel"],
    "bk_b25_dread_colossus": ["The ground trembles in slow rhythm","A farm cart lies inside a single footprint","Climbing hooks bounce against a moving stone ankle"],
    "bk_b25_raw_chaos_portal": ["A ward stone twists like wet clay","A stranded warden shouts above the wind","The air tears open with a scream"],
    "bk_b25_river_of_alchemy": ["River foam glows in seven colors","A washerwoman fishes out a vial marked Vessik","A drain belches rainbow sludge"],
    "bk_b25_vault_god_king": ["A dune sheds a gilded tile","A traveler copies a royal cartouche","Wind strips the last sand from a monumental seal"],
    "malakor": ["A Blackspire reed is tied in a goblin knot","A sentry's torch hisses in the muck","Half a vault arch rises from black water"],
    "thornwood": ["Thornwood briars whisper your name","A druid's sickle lies in the mist","The burial mounds breathe in unison"],
    "karak_zul": ["An iron rail bears Karak-Zul's stamp","A short fuse trails from a kobold pack","Empty carts rattle up from the shaft"],
    "crimson_spire": ["A crimson shard reflects unfamiliar stars","A mirror shows the tower whole","Broken steps hang suspended in red light"],
    "saltfang": ["Saltfang rope is stiff with brine","A boatman hides a chit signed Vex","Low tide exposes lantern hooks in a grotto"],
    "st_jude": ["A quarantine ribbon bears St. Jude's crest","An abbey bell skips the same note twice","A masked brother bars the cloister"],
    "frostpeak": ["A frozen beard ring bears a jarl's mark","An ice hunter warns of silent stalkers","The glacier howls through a tunnel mouth"],
    "sseth_temple": ["Pressed leaves spill from an Oakhaven field book","A botanist's pencil marks a serpent carving","Muddy steps climb a sunken ziggurat"],
    "brasshaven": ["A brass finger keeps tapping","Pip's plea is pinned to a gear crate","Metal feet march behind the foundry doors"],
    "ashen_keep": ["Red pennant ash stains your gloves","A deserter describes the Cinder Knights","Firelight flickers through the keep's arrow slits"],
    "gloomfen": ["An abandoned peat spade stands upright","A cutter calls from beyond the reeds","Bog charms swing beneath loose planks"],
    "whispering_mines": ["Salt dust vibrates on a discarded pick","Miners march in time with a low hum","The tunnel sings through your teeth"],
    "sunken_lighthouse": ["A lighthouse lens fragment flashes in the rain","A shipwreck survivor warns of drowned men","Waves break over the causeway stones"],
    "bandit_citadel": ["A raven crest has been painted over","A brigand rolls stolen weapons uphill","The wrong flag flies from the captured fort"],
    "amber_sanctuary": ["A desert beetle hangs in golden resin","A pilgrim sees shapes moving inside amber","Sunlight pours through translucent temple walls"],
    "wyrm_ridge": ["Torin's trail marks cross black basalt","A climber's rope has burned clean through","Embers puff from cracks beneath the nest"],
    "malakor_part2": ["A fragment of Malakor's dais feels icy","A tomb keeper heard steps below the ruins","Funeral stairs open beneath the shattered throne"],
    "thornwood_part2": ["Fresh leaves sprout from healed bark","A root tender feels a heartbeat underground","Roots part around a descending passage"],
    "saltfang_part2": ["Saltfang boats tilt as the lagoon drains","A sailor sees masts below the waterline","A spiral of wet rock descends to a dead fleet"],
    "whispering_mines_part2": ["Quartz needles pierce the old salt crust","A miner hears a choir beyond the breach","White light pulses to a crystal heartbeat"],
    "wyrm_ridge_part2": ["Molten stone wells up through old nest ash","A scale too large for any hatchling blocks the track","Ignaroth's roar shakes the lower vents"],
    "nf_1_secrets_ice": ["An Alper recruitment notice flaps in the cold","A watcher has collected broken sleigh bells","Raider tracks cross below Northern Lookout"],
    "nf_2_child_blood": ["An arena token bears Murian's seal","A spectator whispers about dissidents","Bloodied sand spills through a fighting gate"],
    "nf_3_pale_moon": ["Silvermoon's crest glints on a broken shackle","A guard mentions Murian's camp","Pale moonlight falls through prison bars"],
    "nf_4_curse_owlrock": ["An owl standard hangs in tatters","A refugee warns of voices at the Moonsong","A ghostly chorus rattles the inn shutters"],
    "nf_5_drowning_house": ["A storm drives villagers toward Vaas","A soaked traveler warns of the hill","Water seeps from beneath a shuttered house"],
    "nf_6_vengeance_mine": ["Ash falls on a White Town prayer sheet","A fleeing priest smells chemicals on the flames","The Temple of Truths glows through the smoke"],
    "ul_sanguine_lodge": ["A lodge invitation smells of cedar","A porter hides a red goddess charm","Someone watches between the warm window curtains"],
    "ul_bastion_deranged": ["A missing Oakhaven traveler's pack lies open","A derro flask bubbles in a ditch","Iron spikes bristle around the gatehouse"],
    "ul_midden_flayed": ["A butcher's hook dangles from a frayed rope","A scavenger sells lengths of rappelling line","A sinkhole yawns beneath the cutting floor"],
    "ul_camp_sicarius": ["A drow ration pouch lies empty","A spider's trapdoor snaps shut","Sharpened stakes ring the canyon camp"],
    "ul_skullcap_forest": ["Blue spores light your boot soles","A tiny gardener tends a deathcap","Glowing mushroom trunks crowd the cavern"],
    "ul_cathedral_flames": ["Green sparks drift without heat","A pale verger casts no reflection","Thousands of emerald flames fill the nave"],
    "ul_the_throttle": ["An imperial pass carries two conflicting orders","A ghoul patrol curses its rival commander","Barricades squeeze the road to a single lane"],
    "ul_closed_throat": ["A broken axle lies against a narrow wall","A courier begs you to keep moving","Hoofbeats echo through the closing pass"],
    "ul_starlit_chambers": ["A castle stone bears a scratched constellation","A rebel signals from below Tannenbirg","Stars glimmer across an underground ceiling"],
    "ul_soul_rivener": ["A torn page matches the Curate's hand","Radka's sigil stains a cavern wall","A luminous pool murmurs in several voices"],
    "ul_fungal_forgetting": ["A scout has written his own name on both hands","Acid eats through a dropped map","You forget counting the glowing caps"],
    "ul_breaching_worm": ["Purple stone curls out of the ground","A captive's chain scrapes across fossil ridges","The citadel passage spirals like a giant gut"],
    "ul_rising_sun": ["A river chart bears a rising sun","Tiny giant footprints end at a mooring","White crocodiles stir the Dark River"],
    "ul_dwarven_redoubt": ["Ghoul bones lie stacked like bricks","A dwarf has sketched three gem settings","A pyramid of skulls rises before Ashkreigel"],
  };

  // A brief local encounter between the first two signs on longer Easy routes.
  const witnesses = {
    bk_pt_01_marblehead: "A fisher shielding a lantern points out the way to the dark lighthouse",
    bk_b2_dib_1: "A farmer shows where the goblins dragged the merchant's wagon",
    bk_b2_cat_and_mouse: "A fishmonger points after a catfolk thief who paid in saffron",
    bk_b2_spore_lord: "A masked herbalist shows which way the sick villagers fled",
    bk_bol_01_rat_gang: "A dockhand points after a ratfolk gang hauling a sack of rope",
    bk_b8_prep_1_marrow_mines: "A miner dusted white points the way to the buried ribs",
    bk_b12_remballo_rogues: "A pickpocket shows which way to run for sanctuary",
    bk_b13_night_messengers: "A rider recognizes the courier badge and signals the safe road",
    bk_b16_marg_hollow: "A milkmaid tips out a pail of curds and points toward home",
    bk_b17_tob3_proudheart: "A halfling farmer points the way to Grumbo's land",
    bk_b17_tob3_dromedaries: "A caravan guard shows where the loose camels scattered",
    bk_b20_scorpions_shadow: "A water seller shows where the wounded courier staggered off",
    bk_b21_monkey_business: "A porter points after three brothers arguing over an iron flask",
    bk_b22_fowl_1: "A brewer points after a bird carrying a cork in its beak",
    bk_b23_gold_and_glory: "A Pioneer on sentry duty waves you toward the muster",
    thornwood: "A trapper nursing a thorn wound points toward the talking briars",
    saltfang: "A crabber shows where the smugglers go at low tide",
  };

  // Derive bearings from the travel graph. Map artwork and compass bearings can disagree.
  const hints = new Map();
  function describe(loc) {
    const map = O.worldMap;
    const signs = evidence[loc?.questId];
    if (!map || !signs || !loc.layeredClue) return loc;
    const original = loc.layeredClue;
    const start = original.nearestSettlementId === "oakhaven" ? "outskirts" : original.nearestSettlementId;
    if (!hints.has(loc.questId)) {
      const town = original.nearestSettlementName;
      const city = loc.kind === "city";
      const route = map.getShortestPath(start, loc.nodeId);
      const first = map.BY_ID[start]?.exits?.[route?.nextDir];
      const neighbor = city && Object.values(map.BY_ID[loc.nodeId].exits || {})
        .map(exit => map.BY_ID[exit.targetId])
        .find(n => n?.nodeType === "poi" && n.parentLocId === map.BY_ID[loc.nodeId].parentLocId &&
          Object.values(n.exits || {}).some(exit => exit.targetId === loc.nodeId));
      const branch = city ? null : map.getShortestPath(loc.parentNodeId, loc.nodeId);
      const turn = map.BY_ID[loc.parentNodeId]?.exits?.[branch?.nextDir];
      if (!city && (!first || !turn)) return loc;
      const region = city
        ? `Ask in ${town}, in ${original.biomeName}. ${signs[0]}.`
        : `Start your search from ${town}. ${signs[0]}.`;
      const fork = city
        ? `Search ${neighbor ? "a district adjoining " + neighbor.name : "inside the city"}. ${signs[1]}.`
        : `From ${map.BY_ID[start].name}, take the ${route.nextDir} exit${first.destLabel ? " toward " + first.destLabel : ""}. ${signs[1]}.`;
      const sensory = city
        ? `${signs[2]}. Search ${loc.label}.`
        : `Watch for the ${turn.undiscoveredLabel || "side trail"} branching ${branch.nextDir}. ${signs[2]}.`;
      hints.set(loc.questId, { ...original, region, fork, sensory,
        compassFromSettlement: city ? "within" : route.nextDir,
        dirWord: branch?.nextDir || "", summary: [region, fork, sensory].join(" ") });
    }
    const layeredClue = hints.get(loc.questId);
    return { ...loc, layeredClue, clue: layeredClue.region };
  }

  // Store evidence indices and witness locations, never markup or a live waypoint.
  function notes(state, id) {
    const map = O.worldMap;
    return (state.questTrails?.[id]?.entries || []).map(entry => {
      if (entry.sign != null) return evidence[id][entry.sign] + ".";
      const exit = map.BY_ID[entry.at]?.exits?.[entry.dir];
      if (!exit) return "";
      const road = exit.undiscoveredLabel || exit.destLabel;
      return `${witnesses[id] || "A traveler points the way"} — ${entry.dir}${road ? " toward " + road : ""}.`;
    }).filter(Boolean);
  }

  function advance(state, adventures, from, to) {
    const id = state?.activeQuestId;
    const adv = adventures[id];
    const map = O.worldMap;
    if (!adv || !evidence[id] || state.completedQuests?.[id] ||
        !map?.BY_ID[from] || !map.BY_ID[to] || from === to) return;
    const loc = O.QUEST_LOCATIONS.getLocationForQuest(id, adventures);
    if (!loc || state.discoveredWorldTiles?.includes(loc.nodeId)) return;
    const before = map.getShortestPath(from, loc.nodeId);
    const after = map.getShortestPath(to, loc.nodeId);
    if (!before || !after) return;
    const easy = adv.difficulty.startsWith("Easy");
    const left = after.steps;
    // Start near the search area. Compress the gaps on short approaches.
    if (Math.min(before.steps, left) > (easy ? 12 : 8)) return;
    const trails = state.questTrails ||= {};
    const trail = trails[id] ||= { best: before.steps, entries: [] };
    trail.best = Math.min(trail.best, before.steps);
    if (left >= trail.best) return;
    trail.start ??= left;
    trail.best = left;
    const entries = trail.entries;
    const middle = Math.max(1, Math.ceil(trail.start / 2));
    const last = trail.start >= 3 ? 1 : 0;
    const junction = to === loc.parentNodeId;
    let entry;
    if (!entries.length && left >= 2) entry = { sign: 0 };
    else if (left <= last || (junction && entries.some(e => e.sign === 1))) {
      if (!entries.some(e => e.sign === 2)) entry = { sign: 2 };
    } else if (left <= middle && !entries.some(e => e.sign === 1)) {
      entry = { sign: 1 };
    } else if (easy && left === middle + 1 && after.nextDir && !map.BY_ID[to].isQuestSpurTrail) {
      entry = { at: to, dir: after.nextDir };
    }
    if (!entry) return;
    entries.push(entry);
    return notes(state, id).at(-1);
  }

  O.QuestClues = { describe, advance, notes, evidence };
})();
