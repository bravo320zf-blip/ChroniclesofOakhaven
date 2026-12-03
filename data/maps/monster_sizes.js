/* ============================================================
   CHRONICLES OF OAKHAVEN — CANONICAL MONSTER SIZE MANIFEST
   Sourced from D&D 5e & Kobold Press Bestiaries (Tome of Beasts 1-3,
   Creature Codex). Maps every game monster & summon to its canonical
   5e size category and VTT tactical footprint (1x1, 2x2, or 3x3).
   ============================================================ */
(() => {
  "use strict";
  window.OAKHAVEN = window.OAKHAVEN || {};

  const BY_NAME = {
  "Marblehead Cliff Crabs": {
    "size": "Medium",
    "tiles": 1
  },
  "Sea-Cave Bat Swarm": {
    "size": "Tiny",
    "tiles": 1
  },
  "Aberrant Tide Acolyte": {
    "size": "Medium",
    "tiles": 1
  },
  "Greengloss Ravenfolk Scouts": {
    "size": "Medium",
    "tiles": 1
  },
  "Greengloss Jailor": {
    "size": "Medium",
    "tiles": 1
  },
  "Greengloss Cutthroats": {
    "size": "Medium",
    "tiles": 1
  },
  "Greengloss Chieftain": {
    "size": "Medium",
    "tiles": 1
  },
  "Greengloss Giant Ravens": {
    "size": "Large",
    "tiles": 2
  },
  "Gragmir's Goblinoid Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Skorg, Goblin Witchdoctor": {
    "size": "Small",
    "tiles": 1
  },
  "Gragmir the Clever Ogre": {
    "size": "Large",
    "tiles": 2
  },
  "Sandstone Arcane Sentinels": {
    "size": "Medium",
    "tiles": 1
  },
  "Bound Desert Mephits": {
    "size": "Small",
    "tiles": 1
  },
  "Bastet Temple Zealots": {
    "size": "Medium",
    "tiles": 1
  },
  "Asenath & Risen Raganni": {
    "size": "Medium",
    "tiles": 1
  },
  "Grimspire Phase Spiders": {
    "size": "Large",
    "tiles": 2
  },
  "Ethereal Brood Hunters": {
    "size": "Medium",
    "tiles": 1
  },
  "Phase Spider Matriarch": {
    "size": "Large",
    "tiles": 2
  },
  "Rough Run Tower Guards": {
    "size": "Medium",
    "tiles": 1
  },
  "The Marauder Twins": {
    "size": "Medium",
    "tiles": 1
  },
  "Possessed Elven Pillar": {
    "size": "Medium",
    "tiles": 1
  },
  "Schism Echo Wardens": {
    "size": "Medium",
    "tiles": 1
  },
  "Astral Archive Sentinel": {
    "size": "Large",
    "tiles": 2
  },
  "Windward Guild Assassins": {
    "size": "Medium",
    "tiles": 1
  },
  "Clockwork Vault Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Guildmaster Jerron Vaine": {
    "size": "Medium",
    "tiles": 1
  },
  "Cinder-Wraith Invaders": {
    "size": "Medium",
    "tiles": 1
  },
  "Eclipse Shadow-Fiends": {
    "size": "Medium",
    "tiles": 1
  },
  "The Gilded Apostate": {
    "size": "Medium",
    "tiles": 1
  },
  "Stormcaller Temple Guards": {
    "size": "Medium",
    "tiles": 1
  },
  "Tempest Lightning Elementals": {
    "size": "Large",
    "tiles": 2
  },
  "High Stormcaller of the Peak": {
    "size": "Medium",
    "tiles": 1
  },
  "Bloodstone Vampire Spawn": {
    "size": "Medium",
    "tiles": 1
  },
  "Crimson Blood-Wraith": {
    "size": "Medium",
    "tiles": 1
  },
  "The Nightreaver": {
    "size": "Medium",
    "tiles": 1
  },
  "Shadow Fey Mirror-Duelists": {
    "size": "Medium",
    "tiles": 1
  },
  "Lunar Star-Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "The Lunar Knight": {
    "size": "Medium",
    "tiles": 1
  },
  "Ornfisk & Kobold Scouts": {
    "size": "Small",
    "tiles": 1
  },
  "Svetvik & Execlactas": {
    "size": "Medium",
    "tiles": 1
  },
  "Moregoth & Kobold Guards": {
    "size": "Small",
    "tiles": 1
  },
  "Mossback Night Reavers": {
    "size": "Medium",
    "tiles": 1
  },
  "Mossback Trollkin Shaman": {
    "size": "Medium",
    "tiles": 1
  },
  "Coalkell the Red-Armored Ogre": {
    "size": "Large",
    "tiles": 2
  },
  "Dib's Wagon Lackeys": {
    "size": "Medium",
    "tiles": 1
  },
  "Dib Halfling-Chewer & Guard": {
    "size": "Small",
    "tiles": 1
  },
  "Dib's Goblin Sappers": {
    "size": "Small",
    "tiles": 1
  },
  "Goblin Outrider & Draft-Worg": {
    "size": "Small",
    "tiles": 1
  },
  "Dib, Captain of the Wagon of Doom": {
    "size": "Medium",
    "tiles": 1
  },
  "Mharoti Occupation Patrol": {
    "size": "Medium",
    "tiles": 1
  },
  "Mharoti Relic-Hunters": {
    "size": "Medium",
    "tiles": 1
  },
  "Maddened Labyrinth Shades": {
    "size": "Medium",
    "tiles": 1
  },
  "Fractured Maze Constructs": {
    "size": "Medium",
    "tiles": 1
  },
  "Avatar of the Mad Maze": {
    "size": "Medium",
    "tiles": 1
  },
  "Mharoti Dragon-Sworn Host": {
    "size": "Medium",
    "tiles": 1
  },
  "Mharoti Flame-Dragon": {
    "size": "Huge",
    "tiles": 3
  },
  "Sanguine Blood Pudding": {
    "size": "Large",
    "tiles": 2
  },
  "Alkava's Blood Zombies": {
    "size": "Medium",
    "tiles": 1
  },
  "Sister Alkava": {
    "size": "Medium",
    "tiles": 1
  },
  "Perfume District Cutpurses": {
    "size": "Medium",
    "tiles": 1
  },
  "Gnoll Enforcer & Hyena": {
    "size": "Medium",
    "tiles": 1
  },
  "Hulgig Sporeborn": {
    "size": "Medium",
    "tiles": 1
  },
  "Waterway Sporeborn & Beetles": {
    "size": "Medium",
    "tiles": 1
  },
  "Enok, Corrupted Spore Lord": {
    "size": "Medium",
    "tiles": 1
  },
  "Wharflings & Dock Rats": {
    "size": "Tiny",
    "tiles": 1
  },
  "Matimer the Doppelrat": {
    "size": "Tiny",
    "tiles": 1
  },
  "Everforge Kobold Patrol": {
    "size": "Small",
    "tiles": 1
  },
  "Igbalneum, Flame Wyrmling": {
    "size": "Medium",
    "tiles": 1
  },
  "Rotten Kings Enforcers": {
    "size": "Medium",
    "tiles": 1
  },
  "King Sketch, Wererat Lord": {
    "size": "Medium",
    "tiles": 1
  },
  "Guild Clockwork Guardians": {
    "size": "Medium",
    "tiles": 1
  },
  "Azza Lightning Gremlins": {
    "size": "Medium",
    "tiles": 1
  },
  "Yggdrasil Ice Lindwurm": {
    "size": "Large",
    "tiles": 2
  },
  "Press-Ganged Ravenfolk": {
    "size": "Medium",
    "tiles": 1
  },
  "Naydleh's Sand-Miragers": {
    "size": "Medium",
    "tiles": 1
  },
  "Imsim the Trickster Dau": {
    "size": "Medium",
    "tiles": 1
  },
  "Inheritor Pirate Acolytes": {
    "size": "Medium",
    "tiles": 1
  },
  "Captain Jarzon of the Inheritor": {
    "size": "Medium",
    "tiles": 1
  },
  "Temple Night Scorpions": {
    "size": "Large",
    "tiles": 2
  },
  "Sanvi's Oculo Swarm": {
    "size": "Medium",
    "tiles": 1
  },
  "Zaeriez's Lake Troll": {
    "size": "Large",
    "tiles": 2
  },
  "Zaeriez, Lake Rusalka": {
    "size": "Medium",
    "tiles": 1
  },
  "Carnivorous Termite Swarm": {
    "size": "Medium",
    "tiles": 1
  },
  "Three Spawn of Arbeyach": {
    "size": "Medium",
    "tiles": 1
  },
  "Deep Ones & Coral Drake": {
    "size": "Large",
    "tiles": 2
  },
  "Deep One Abyssal Priests": {
    "size": "Medium",
    "tiles": 1
  },
  "Idolic Deity of Shar-Ngolyeth": {
    "size": "Small",
    "tiles": 1
  },
  "Red Cliff Raiders & Wyvern": {
    "size": "Large",
    "tiles": 2
  },
  "Zahiil, Half-Blue Dragon Mage": {
    "size": "Medium",
    "tiles": 1
  },
  "Blood-Reed Guardians": {
    "size": "Medium",
    "tiles": 1
  },
  "Liori & Ijith, Red Hag Sisters": {
    "size": "Medium",
    "tiles": 1
  },
  "Scorpion Tomb Guardians": {
    "size": "Medium",
    "tiles": 1
  },
  "The Scorpion Prince": {
    "size": "Medium",
    "tiles": 1
  },
  "Dark Forest Giant Spiders": {
    "size": "Large",
    "tiles": 2
  },
  "Twin Elder Shadow Drakes": {
    "size": "Large",
    "tiles": 2
  },
  "Shadow Fey Outriders": {
    "size": "Medium",
    "tiles": 1
  },
  "Shadow Fey Huntress & Hound": {
    "size": "Medium",
    "tiles": 1
  },
  "Noctiny Crypt-Servants": {
    "size": "Medium",
    "tiles": 1
  },
  "King in Silver & Fext Princes": {
    "size": "Medium",
    "tiles": 1
  },
  "Nihileth Sahuagin Guard": {
    "size": "Medium",
    "tiles": 1
  },
  "Nihileth, Undead Aboleth": {
    "size": "Large",
    "tiles": 2
  },
  "Cruor Druids & Sap Demons": {
    "size": "Medium",
    "tiles": 1
  },
  "Mother Congeala, Blood Hag": {
    "size": "Medium",
    "tiles": 1
  },
  "Imperial Iron Ghoul Squad": {
    "size": "Medium",
    "tiles": 1
  },
  "The Iron Marshal": {
    "size": "Medium",
    "tiles": 1
  },
  "Officer Naragal & Ghouls": {
    "size": "Medium",
    "tiles": 1
  },
  "Hada's Deep Drake": {
    "size": "Large",
    "tiles": 2
  },
  "Karakin Aram & Mercenaries": {
    "size": "Medium",
    "tiles": 1
  },
  "Thont-Aisk the Titanoboa": {
    "size": "Gargantuan",
    "tiles": 3
  },
  "Beldestan Sky-Stalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "Vampire Warlock Valeed & Voidlings": {
    "size": "Medium",
    "tiles": 1
  },
  "Void Citadel Star-Minions": {
    "size": "Medium",
    "tiles": 1
  },
  "Yrsinestra the Void Dragon": {
    "size": "Huge",
    "tiles": 3
  },
  "Caragorn's Forest Shadows": {
    "size": "Medium",
    "tiles": 1
  },
  "The Umbral Vampire Triangle": {
    "size": "Medium",
    "tiles": 1
  },
  "Shadow Fey Envoy's Assassins": {
    "size": "Medium",
    "tiles": 1
  },
  "Thuvis Cloudshadow & Darkstone Sculptor": {
    "size": "Medium",
    "tiles": 1
  },
  "Baron Suvid of the Shadow Court": {
    "size": "Medium",
    "tiles": 1
  },
  "Lords of Light Trial-Keeper": {
    "size": "Large",
    "tiles": 2
  },
  "The Black Prince & Raven Assassins": {
    "size": "Medium",
    "tiles": 1
  },
  "Ancient Eye Golem & Shadow Beasts": {
    "size": "Large",
    "tiles": 2
  },
  "The Moonlit King & Court Devils": {
    "size": "Medium",
    "tiles": 1
  },
  "Fire Cultists & Agnibarras": {
    "size": "Medium",
    "tiles": 1
  },
  "Dr. Ezra Freejus & Imp Shemoto": {
    "size": "Tiny",
    "tiles": 1
  },
  "Cultists of Chittr'k'k": {
    "size": "Medium",
    "tiles": 1
  },
  "Jeeb Kraatuhl & Fleabit": {
    "size": "Medium",
    "tiles": 1
  },
  "Rathsys, Rattok Demon": {
    "size": "Small",
    "tiles": 1
  },
  "Abyssal Rat King": {
    "size": "Medium",
    "tiles": 1
  },
  "Gnawing Thirst Vermin-Servers": {
    "size": "Medium",
    "tiles": 1
  },
  "Howling Moon Cultists": {
    "size": "Medium",
    "tiles": 1
  },
  "Meziwah, Matriarch Lamia": {
    "size": "Large",
    "tiles": 2
  },
  "Hurkl & Loyal Shadhavar": {
    "size": "Large",
    "tiles": 2
  },
  "Jaffmin, Shadow Fey Pattern Dancer": {
    "size": "Medium",
    "tiles": 1
  },
  "Infernal Gale-Imps": {
    "size": "Tiny",
    "tiles": 1
  },
  "Wind's Harp Devil": {
    "size": "Medium",
    "tiles": 1
  },
  "Glacial Cairn Ghouls": {
    "size": "Medium",
    "tiles": 1
  },
  "Mother Rime & Ursa Polari": {
    "size": "Large",
    "tiles": 2
  },
  "King Qalqat's Kobold Guard": {
    "size": "Small",
    "tiles": 1
  },
  "King Qalqat & War Chaplain Brustival": {
    "size": "Medium",
    "tiles": 1
  },
  "Venom Maw Marsh Cultists": {
    "size": "Medium",
    "tiles": 1
  },
  "Venom Maw Hydra": {
    "size": "Huge",
    "tiles": 3
  },
  "Shaman Sisskuss & Dust Goblins": {
    "size": "Medium",
    "tiles": 1
  },
  "Qorgeth's Wormhearted Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Cursed Worm-Avatar of the Crypt": {
    "size": "Medium",
    "tiles": 1
  },
  "Wormheart Suffragans": {
    "size": "Medium",
    "tiles": 1
  },
  "Malakbel of Certain Decay": {
    "size": "Medium",
    "tiles": 1
  },
  "Lord Vermin's Umbers": {
    "size": "Medium",
    "tiles": 1
  },
  "Umber Crypt-Warden": {
    "size": "Medium",
    "tiles": 1
  },
  "Sons of Vael Turog": {
    "size": "Medium",
    "tiles": 1
  },
  "Ixaranum, Young Void Dragon": {
    "size": "Large",
    "tiles": 2
  },
  "Wastes Void-Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Odjanbago's Gnoll Archthieves": {
    "size": "Medium",
    "tiles": 1
  },
  "Odjanbago, Gnoll Archthief Matriarch": {
    "size": "Medium",
    "tiles": 1
  },
  "Deskorma & Corpse Tearer Champions": {
    "size": "Medium",
    "tiles": 1
  },
  "The Masked Warden of Gonderif": {
    "size": "Medium",
    "tiles": 1
  },
  "Dragon Cult & Glacier Orcs": {
    "size": "Medium",
    "tiles": 1
  },
  "Glazhael, Adult White Dragon": {
    "size": "Huge",
    "tiles": 3
  },
  "Sweet Hasna & Thieves' Guild Dogs": {
    "size": "Medium",
    "tiles": 1
  },
  "Sanctuary Sand-Undead": {
    "size": "Medium",
    "tiles": 1
  },
  "Abdul-Haqq & Imp Sharbit": {
    "size": "Tiny",
    "tiles": 1
  },
  "Growling Sanctuary Guardians": {
    "size": "Medium",
    "tiles": 1
  },
  "High Keeper of the Growling Sanctuary": {
    "size": "Medium",
    "tiles": 1
  },
  "Undercity Ghoul Scouts": {
    "size": "Medium",
    "tiles": 1
  },
  "Darakhul Temple Envoy": {
    "size": "Medium",
    "tiles": 1
  },
  "Krakovar Undead Patrol": {
    "size": "Medium",
    "tiles": 1
  },
  "Vukas Shroudson, Darakhul Spymaster": {
    "size": "Medium",
    "tiles": 1
  },
  "Cursed Multitude Vanguard": {
    "size": "Medium",
    "tiles": 1
  },
  "The Blood Bride & Darakhul Groom": {
    "size": "Medium",
    "tiles": 1
  },
  "Siwal Necropolis Ghuls": {
    "size": "Medium",
    "tiles": 1
  },
  "The Ancient Ghul King": {
    "size": "Medium",
    "tiles": 1
  },
  "Withered Hand Derro & Ghouls": {
    "size": "Small",
    "tiles": 1
  },
  "Gondecap, Underworld Cave Dragon": {
    "size": "Huge",
    "tiles": 3
  },
  "Vandekhul Hunger-Knights": {
    "size": "Medium",
    "tiles": 1
  },
  "Duke Morreto & Radomir Marrowblight": {
    "size": "Medium",
    "tiles": 1
  },
  "Khangi-Jann's Souk Bruisers": {
    "size": "Medium",
    "tiles": 1
  },
  "Festival Curse-Weaver": {
    "size": "Medium",
    "tiles": 1
  },
  "Nargoth Void-Cult Scouts": {
    "size": "Medium",
    "tiles": 1
  },
  "Nargoth Cult Captain & Zealots": {
    "size": "Medium",
    "tiles": 1
  },
  "Star-Cult Cloister Sentries": {
    "size": "Medium",
    "tiles": 1
  },
  "Void-Touched Tomb Guardians": {
    "size": "Medium",
    "tiles": 1
  },
  "Void High Priest & Star-Horror": {
    "size": "Medium",
    "tiles": 1
  },
  "Airless Tomb Mummies": {
    "size": "Medium",
    "tiles": 1
  },
  "The Breathless Pharaoh": {
    "size": "Medium",
    "tiles": 1
  },
  "Traitors of the Crossroads Company": {
    "size": "Medium",
    "tiles": 1
  },
  "The Crossroads Conspirator": {
    "size": "Medium",
    "tiles": 1
  },
  "Haltopar & Bridge Ogres": {
    "size": "Large",
    "tiles": 2
  },
  "Urgenef & Dire Badgers": {
    "size": "Medium",
    "tiles": 1
  },
  "Mhalmet Casino Enforcers": {
    "size": "Medium",
    "tiles": 1
  },
  "Black Table Myrmidon Squad": {
    "size": "Medium",
    "tiles": 1
  },
  "Devinshire's River-Mercs": {
    "size": "Medium",
    "tiles": 1
  },
  "Guardian Wight of Thorn": {
    "size": "Medium",
    "tiles": 1
  },
  "Prof. Skein Devinshire & Mercs": {
    "size": "Medium",
    "tiles": 1
  },
  "Karbekul's Dust Goblin Vanguard": {
    "size": "Small",
    "tiles": 1
  },
  "Karbekul Four-Fingers & Shamans": {
    "size": "Medium",
    "tiles": 1
  },
  "Spore-Bound Drones & Fungi": {
    "size": "Medium",
    "tiles": 1
  },
  "Mi-Go Star-Hive Overseers": {
    "size": "Medium",
    "tiles": 1
  },
  "Marrow-Mine Scavengers": {
    "size": "Medium",
    "tiles": 1
  },
  "Fossilized Marrow-Hulk": {
    "size": "Large",
    "tiles": 2
  },
  "Pallon's Drowned Crew": {
    "size": "Medium",
    "tiles": 1
  },
  "Pallon's Vault Sentinel": {
    "size": "Medium",
    "tiles": 1
  },
  "Mamura in Keeper's Armor": {
    "size": "Small",
    "tiles": 1
  },
  "Claret Wellspring Elemental": {
    "size": "Large",
    "tiles": 2
  },
  "Emit & Aspect of Xlrieh'oc": {
    "size": "Medium",
    "tiles": 1
  },
  "Oithois & White Dragon Halicix": {
    "size": "Huge",
    "tiles": 3
  },
  "Glacial Ice Mephits": {
    "size": "Small",
    "tiles": 1
  },
  "Wake-Blighted Scavengers": {
    "size": "Medium",
    "tiles": 1
  },
  "Abyssal Wake-Ravager": {
    "size": "Huge",
    "tiles": 3
  },
  "Enraged Giant Dogmoles": {
    "size": "Medium",
    "tiles": 1
  },
  "Alpha Dogmole & Alchemist's Bruisers": {
    "size": "Medium",
    "tiles": 1
  },
  "Hellshot Hell Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Fire-Giant Artillerist & Sappers": {
    "size": "Small",
    "tiles": 1
  },
  "Spined & Bearded Devil Guard": {
    "size": "Medium",
    "tiles": 1
  },
  "Infernal Chain Devil": {
    "size": "Medium",
    "tiles": 1
  },
  "Cellar Rebel Wights": {
    "size": "Medium",
    "tiles": 1
  },
  "The Rebel Bone Collective": {
    "size": "Small",
    "tiles": 1
  },
  "Mirror-Sworn Vanguard": {
    "size": "Medium",
    "tiles": 1
  },
  "Planar Mirror-Aberration": {
    "size": "Medium",
    "tiles": 1
  },
  "Valkruung & Greed Swarm": {
    "size": "Tiny",
    "tiles": 1
  },
  "Burrowing Hyena Pack": {
    "size": "Medium",
    "tiles": 1
  },
  "Crocotta Alpha": {
    "size": "Medium",
    "tiles": 1
  },
  "Corrupted Briar-Fey": {
    "size": "Medium",
    "tiles": 1
  },
  "Enraged Vine Golem": {
    "size": "Large",
    "tiles": 2
  },
  "Ghouls of the Unsated God": {
    "size": "Medium",
    "tiles": 1
  },
  "Nafresi, Undead Deathweaver": {
    "size": "Huge",
    "tiles": 3
  },
  "Drowned Thyrdun Shades": {
    "size": "Medium",
    "tiles": 1
  },
  "The Thyrdun Overshadow": {
    "size": "Large",
    "tiles": 2
  },
  "Geothermal Crystal Sentinels": {
    "size": "Medium",
    "tiles": 1
  },
  "Guardian of the Crystalline Monolith": {
    "size": "Huge",
    "tiles": 3
  },
  "Mated Giant Water Scorpions": {
    "size": "Large",
    "tiles": 2
  },
  "Matriarch Oasis Kezai": {
    "size": "Medium",
    "tiles": 1
  },
  "Sgavaldyr's Venom-Crypt Undead": {
    "size": "Medium",
    "tiles": 1
  },
  "Sgavaldyr's Hongaek": {
    "size": "Large",
    "tiles": 2
  },
  "Risen Cultists of Hriggala": {
    "size": "Medium",
    "tiles": 1
  },
  "Hriggala's Vengeful Revenant": {
    "size": "Medium",
    "tiles": 1
  },
  "The Damned Mountain Lotus Fiend": {
    "size": "Medium",
    "tiles": 1
  },
  "Thargoz & Valgor, Thin Giants": {
    "size": "Huge",
    "tiles": 3
  },
  "Azadin's Prototype War-Golems": {
    "size": "Large",
    "tiles": 2
  },
  "Wizard Azadin & Crucible Golem": {
    "size": "Large",
    "tiles": 2
  },
  "Caldera Magma Guardians": {
    "size": "Medium",
    "tiles": 1
  },
  "Cherufe of Olov Yurak": {
    "size": "Huge",
    "tiles": 3
  },
  "Void-Touched Ice Mephits": {
    "size": "Small",
    "tiles": 1
  },
  "Breach Void Wyrmling": {
    "size": "Medium",
    "tiles": 1
  },
  "The Ooze Oathbreaker": {
    "size": "Large",
    "tiles": 2
  },
  "Lake Gray Thirsters": {
    "size": "Medium",
    "tiles": 1
  },
  "Steel Horde Escort Troopers": {
    "size": "Medium",
    "tiles": 1
  },
  "Wraith-Bound Fellforged Commander": {
    "size": "Medium",
    "tiles": 1
  },
  "Rift-Born Void Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "The Void Walker": {
    "size": "Medium",
    "tiles": 1
  },
  "Vaelor's Crystal Homunculi": {
    "size": "Medium",
    "tiles": 1
  },
  "Glittering Crystal Devil & Alchemist": {
    "size": "Medium",
    "tiles": 1
  },
  "Noctiny Mate & Ghost-Ship Cultists": {
    "size": "Medium",
    "tiles": 1
  },
  "Fext Captain of the Black Ship": {
    "size": "Medium",
    "tiles": 1
  },
  "Scar the Crimson Ogre & Guards": {
    "size": "Medium",
    "tiles": 1
  },
  "The Gaoler of Scarlet Citadel": {
    "size": "Medium",
    "tiles": 1
  },
  "Danaska Maksilov & Acid Oozes": {
    "size": "Medium",
    "tiles": 1
  },
  "Cagoth-ze, Lieutenant of Gellert": {
    "size": "Large",
    "tiles": 2
  },
  "Barracks Trollkin Warband": {
    "size": "Medium",
    "tiles": 1
  },
  "Trollkin Chief & Cavern Swarm": {
    "size": "Medium",
    "tiles": 1
  },
  "Cavern Dire-Bats & Imps": {
    "size": "Tiny",
    "tiles": 1
  },
  "Gellert's Diabolist & Barbed Devil": {
    "size": "Medium",
    "tiles": 1
  },
  "Black River Shadow-Stalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "The Horror in the Pool": {
    "size": "Medium",
    "tiles": 1
  },
  "Howling Hall Void Sentinels": {
    "size": "Medium",
    "tiles": 1
  },
  "Gellert the Gruesome": {
    "size": "Medium",
    "tiles": 1
  },
  "Herald of Darkness & Priests": {
    "size": "Medium",
    "tiles": 1
  },
  "Awakened Vine Troll Skeleton": {
    "size": "Medium",
    "tiles": 1
  },
  "Spire Spark-Drones": {
    "size": "Medium",
    "tiles": 1
  },
  "Overcharged Storm-Colossus": {
    "size": "Huge",
    "tiles": 3
  },
  "Eyes of Lurinax (Gibbering Mouthers)": {
    "size": "Medium",
    "tiles": 1
  },
  "Lurinax, Oracular Spirit Naga": {
    "size": "Large",
    "tiles": 2
  },
  "Aganatha's Spectral Honor Guard": {
    "size": "Medium",
    "tiles": 1
  },
  "Queen Aganatha, Shadow-Wraith": {
    "size": "Medium",
    "tiles": 1
  },
  "Friendly Men Cutthroats": {
    "size": "Medium",
    "tiles": 1
  },
  "Manas Guild Lieutenant": {
    "size": "Medium",
    "tiles": 1
  },
  "Rime Worm & Fraughashar Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Thursir Giant & Horn Wardens": {
    "size": "Large",
    "tiles": 2
  },
  "Void Fanatics & Bonewalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "Xepothus & Void Wyrmlings": {
    "size": "Medium",
    "tiles": 1
  },
  "Shadow Nymph & Mirror Wraiths": {
    "size": "Medium",
    "tiles": 1
  },
  "The Dusk Queen": {
    "size": "Medium",
    "tiles": 1
  },
  "Cloven Nine Enforcers": {
    "size": "Medium",
    "tiles": 1
  },
  "Greymark's Spyglass Cleaner": {
    "size": "Medium",
    "tiles": 1
  },
  "Doldrum's Wererats & Scrap Spiders": {
    "size": "Medium",
    "tiles": 1
  },
  "The Iron Night-Thing": {
    "size": "Medium",
    "tiles": 1
  },
  "Cartways Barghest Pack": {
    "size": "Medium",
    "tiles": 1
  },
  "Greymark's Vault Warden": {
    "size": "Medium",
    "tiles": 1
  },
  "Obsidian Gearforged Assassins": {
    "size": "Medium",
    "tiles": 1
  },
  "Prototype Zero & The Diary Thief": {
    "size": "Medium",
    "tiles": 1
  },
  "Remmee's Hired Killers": {
    "size": "Medium",
    "tiles": 1
  },
  "Conservatory Warden & Vine Horrors": {
    "size": "Medium",
    "tiles": 1
  },
  "Infernal River Cultists": {
    "size": "Medium",
    "tiles": 1
  },
  "Xazagra, The Infernal Ripper": {
    "size": "Medium",
    "tiles": 1
  },
  "Konrad's Wights & Flesh Golem": {
    "size": "Medium",
    "tiles": 1
  },
  "Konrad, Lord of Failing Flesh": {
    "size": "Medium",
    "tiles": 1
  },
  "Undead Gala Footmen": {
    "size": "Medium",
    "tiles": 1
  },
  "Sable Shadow Wolves": {
    "size": "Medium",
    "tiles": 1
  },
  "Sable Road Waylayer": {
    "size": "Medium",
    "tiles": 1
  },
  "Tenebrous Shadow Beasts": {
    "size": "Medium",
    "tiles": 1
  },
  "Oma Rattenfanger": {
    "size": "Medium",
    "tiles": 1
  },
  "Briar Husks & Living Roots": {
    "size": "Medium",
    "tiles": 1
  },
  "The Weeper in Shadow": {
    "size": "Medium",
    "tiles": 1
  },
  "Masked Rose-Court Duelists": {
    "size": "Medium",
    "tiles": 1
  },
  "Lord of the Poisoned Rose": {
    "size": "Medium",
    "tiles": 1
  },
  "Mirror Shades & Blackwood Dead": {
    "size": "Medium",
    "tiles": 1
  },
  "The Glass Mirror-Warden": {
    "size": "Large",
    "tiles": 2
  },
  "Leer Cultists & Bramble Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Big Briar": {
    "size": "Large",
    "tiles": 2
  },
  "Shadow-Touched Manticore": {
    "size": "Large",
    "tiles": 2
  },
  "The Trumpeting Vault-Warden": {
    "size": "Large",
    "tiles": 2
  },
  "The Tusk Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Fergus ap Hywell, Wereboar Chief": {
    "size": "Medium",
    "tiles": 1
  },
  "Sodality Silent Initiates": {
    "size": "Medium",
    "tiles": 1
  },
  "Master of Silent Rites": {
    "size": "Medium",
    "tiles": 1
  },
  "Manor Debt-Collectors": {
    "size": "Medium",
    "tiles": 1
  },
  "Mistress of Reciprocities": {
    "size": "Medium",
    "tiles": 1
  },
  "Velvet Nightmare Shades": {
    "size": "Large",
    "tiles": 2
  },
  "The Twin Dream-Thieves": {
    "size": "Medium",
    "tiles": 1
  },
  "Oshragora Temporal Stalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "The Paradox Sentinel": {
    "size": "Medium",
    "tiles": 1
  },
  "Eclipsed Solar Sentinels": {
    "size": "Medium",
    "tiles": 1
  },
  "Avatar of the Eclipsed Sun": {
    "size": "Medium",
    "tiles": 1
  },
  "Sanctum Zealots & Ash-Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "The Dreaming Priestess": {
    "size": "Medium",
    "tiles": 1
  },
  "Star-Touched Cult Husks": {
    "size": "Medium",
    "tiles": 1
  },
  "Hierophant of Anax Apogeion": {
    "size": "Medium",
    "tiles": 1
  },
  "Alchemical Oozes & Homunculi": {
    "size": "Medium",
    "tiles": 1
  },
  "The Warped Island Alchemist": {
    "size": "Medium",
    "tiles": 1
  },
  "Basalt Dust-Wardens": {
    "size": "Medium",
    "tiles": 1
  },
  "Amniox, Mystic of Arakiel": {
    "size": "Medium",
    "tiles": 1
  },
  "God-King Disciples & Constructs": {
    "size": "Medium",
    "tiles": 1
  },
  "High Disciple of the God-King": {
    "size": "Medium",
    "tiles": 1
  },
  "Swarm of Will-o'-Wisps": {
    "size": "Tiny",
    "tiles": 1
  },
  "The Bog-Ruin Wraith": {
    "size": "Medium",
    "tiles": 1
  },
  "Wastes Gnolls & Desert Slimes": {
    "size": "Medium",
    "tiles": 1
  },
  "Tyrant Queen Okalveka": {
    "size": "Medium",
    "tiles": 1
  },
  "Web-Raiders & Giant Spiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Silk-Lord & Broodmother": {
    "size": "Medium",
    "tiles": 1
  },
  "Void-Vessel Drones & Thralls": {
    "size": "Medium",
    "tiles": 1
  },
  "Captain Ocras, Void-Voyager": {
    "size": "Medium",
    "tiles": 1
  },
  "Tumultuous Dark Cultists": {
    "size": "Medium",
    "tiles": 1
  },
  "Calviana, Voice of the Dark": {
    "size": "Medium",
    "tiles": 1
  },
  "Tangleside Raiders & Mine-Hound": {
    "size": "Medium",
    "tiles": 1
  },
  "Tangleside War-Boss": {
    "size": "Medium",
    "tiles": 1
  },
  "Prismatic Crystal Constructs": {
    "size": "Medium",
    "tiles": 1
  },
  "Prismatic Arch-Warden": {
    "size": "Medium",
    "tiles": 1
  },
  "Rival Portal-Hunters & Rift-Beasts": {
    "size": "Medium",
    "tiles": 1
  },
  "Everstrife's Rift-Drake Warden": {
    "size": "Large",
    "tiles": 2
  },
  "Children of Tomorrow's Dream": {
    "size": "Medium",
    "tiles": 1
  },
  "Herald of Vh'al Zhubbuth": {
    "size": "Medium",
    "tiles": 1
  },
  "Svatobor's Chaos-Warped Guard": {
    "size": "Medium",
    "tiles": 1
  },
  "The Chaos-Moon Maw": {
    "size": "Huge",
    "tiles": 3
  },
  "Fleshwarped Siege-Wardens": {
    "size": "Medium",
    "tiles": 1
  },
  "The Grand Fleshwarper": {
    "size": "Huge",
    "tiles": 3
  },
  "Satarre War-Priests & Pincer-Spawn": {
    "size": "Medium",
    "tiles": 1
  },
  "Ssileficus the Slumberer": {
    "size": "Huge",
    "tiles": 3
  },
  "Nexus Worm-Behemoths & Undead Lords": {
    "size": "Huge",
    "tiles": 3
  },
  "The Worm King, Sovereign of Entropy": {
    "size": "Medium",
    "tiles": 1
  },
  "Mummified Angel of Pestilence": {
    "size": "Medium",
    "tiles": 1
  },
  "Twisted Ark Colossus & Harbinger": {
    "size": "Huge",
    "tiles": 3
  },
  "Tomb Guardians & Giant Scorpions": {
    "size": "Large",
    "tiles": 2
  },
  "Tiberesh, False God-King": {
    "size": "Medium",
    "tiles": 1
  },
  "Pale-Eyed Forest Wolves": {
    "size": "Medium",
    "tiles": 1
  },
  "The Hollow Man": {
    "size": "Large",
    "tiles": 2
  },
  "Giant Hive Drones & Swarm": {
    "size": "Medium",
    "tiles": 1
  },
  "The Honey Queen": {
    "size": "Medium",
    "tiles": 1
  },
  "Eagehrt's Blood-Marked Troops": {
    "size": "Medium",
    "tiles": 1
  },
  "Captain Eagehrt": {
    "size": "Medium",
    "tiles": 1
  },
  "Gamayun Dire Wolves": {
    "size": "Large",
    "tiles": 2
  },
  "Great Wolf of the Fang": {
    "size": "Medium",
    "tiles": 1
  },
  "Still Tower Bugbears": {
    "size": "Medium",
    "tiles": 1
  },
  "Corrupted Ogre Chief": {
    "size": "Large",
    "tiles": 2
  },
  "Goblin Bell-Ringer & Cave Badger": {
    "size": "Small",
    "tiles": 1
  },
  "Storm-Wood Web Stalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "Mavra, Hag of the Web": {
    "size": "Medium",
    "tiles": 1
  },
  "Briar Stormboars & Vine Golem": {
    "size": "Large",
    "tiles": 2
  },
  "The King of Thorns": {
    "size": "Medium",
    "tiles": 1
  },
  "Ghost Knights of Doresh": {
    "size": "Medium",
    "tiles": 1
  },
  "Ancient Vodyanoi of the Pool": {
    "size": "Medium",
    "tiles": 1
  },
  "Zmey Brood & Flame Cultists": {
    "size": "Medium",
    "tiles": 1
  },
  "The Vengeful Three-Headed Zmey": {
    "size": "Medium",
    "tiles": 1
  },
  "Family Starless Scouts": {
    "size": "Medium",
    "tiles": 1
  },
  "Matriarch of Family Starless": {
    "size": "Medium",
    "tiles": 1
  },
  "Thoulous's Ghoul Legionaries": {
    "size": "Medium",
    "tiles": 1
  },
  "Iron Ghoul Captain Thoulous": {
    "size": "Medium",
    "tiles": 1
  },
  "Derendian Rootwalkers & Silk-Beasts": {
    "size": "Medium",
    "tiles": 1
  },
  "Derendian Moth Abomination": {
    "size": "Huge",
    "tiles": 3
  },
  "The Herd Skulker": {
    "size": "Medium",
    "tiles": 1
  },
  "Caustic Desert Slimes": {
    "size": "Large",
    "tiles": 2
  },
  "Escaped Outlaws & Razorback Crab": {
    "size": "Medium",
    "tiles": 1
  },
  "Outlaw Ringleader": {
    "size": "Medium",
    "tiles": 1
  },
  "Barn Lookout & Hay-Hound": {
    "size": "Medium",
    "tiles": 1
  },
  "Beach Weird & Guardian Archaeopteryx": {
    "size": "Small",
    "tiles": 1
  },
  "Cove Pescavitus": {
    "size": "Small",
    "tiles": 1
  },
  "Clockwork Armadillo & Harvest Horse": {
    "size": "Small",
    "tiles": 1
  },
  "Clockwork Pugilist & Bandit Chief": {
    "size": "Medium",
    "tiles": 1
  },
  "Cursed Yeast-Oozes & Oven Sparks": {
    "size": "Medium",
    "tiles": 1
  },
  "Envious Confectioner Saboteur": {
    "size": "Medium",
    "tiles": 1
  },
  "Animated Quartet & Origami Golems": {
    "size": "Large",
    "tiles": 2
  },
  "The Clockwork Conductor": {
    "size": "Small",
    "tiles": 1
  },
  "Harvest Cultists & Tripwire Patches": {
    "size": "Medium",
    "tiles": 1
  },
  "The Harvest Hierophant": {
    "size": "Medium",
    "tiles": 1
  },
  "Doppelixirs & Veritigibbet": {
    "size": "Small",
    "tiles": 1
  },
  "The Maestro": {
    "size": "Medium",
    "tiles": 1
  },
  "Leavesrot Ooze & Monkey's Bane Vine": {
    "size": "Large",
    "tiles": 2
  },
  "Rainforest Ogre": {
    "size": "Large",
    "tiles": 2
  },
  "Pass Stalkers & Cliff Hyenas": {
    "size": "Medium",
    "tiles": 1
  },
  "The Great Catamount": {
    "size": "Large",
    "tiles": 2
  },
  "Daeodon & Kobold Ettin": {
    "size": "Small",
    "tiles": 1
  },
  "Lord Gorgo, Artisan Ogre": {
    "size": "Large",
    "tiles": 2
  },
  "Cloudhoof Assassins & Alpine Creepers": {
    "size": "Medium",
    "tiles": 1
  },
  "Lesser Infernal Tutor": {
    "size": "Medium",
    "tiles": 1
  },
  "Bilge Gremlin Bosun & Gullkin": {
    "size": "Small",
    "tiles": 1
  },
  "Wrackwater Muraenid": {
    "size": "Large",
    "tiles": 2
  },
  "Ogre Alleybashers": {
    "size": "Large",
    "tiles": 2
  },
  "Twin Thursir Forge-Giants": {
    "size": "Huge",
    "tiles": 3
  },
  "Dire Owlbear & Razorfeather Raptors": {
    "size": "Large",
    "tiles": 2
  },
  "Grolar Bear Alpha & Margrave Millard": {
    "size": "Large",
    "tiles": 2
  },
  "Ice Willow & Alpine Creepers": {
    "size": "Huge",
    "tiles": 3
  },
  "Arboretum Ice Golem": {
    "size": "Large",
    "tiles": 2
  },
  "Breakwater Troll & Dire Lionfish": {
    "size": "Large",
    "tiles": 2
  },
  "Mother Celeste, Brine Hag & Wrackwraith": {
    "size": "Medium",
    "tiles": 1
  },
  "Mother Celeste, the Brine Hag": {
    "size": "Medium",
    "tiles": 1
  },
  "Rampaging Planar Ibexians": {
    "size": "Large",
    "tiles": 2
  },
  "The Obsidian Ophidian": {
    "size": "Huge",
    "tiles": 3
  },
  "Stained Glass Moths & Gearmass": {
    "size": "Large",
    "tiles": 2
  },
  "The Eclipsed Apostle": {
    "size": "Medium",
    "tiles": 1
  },
  "Rakshasa Myrmidon & Servitors": {
    "size": "Medium",
    "tiles": 1
  },
  "Rakshasa Slayer & Pustakam": {
    "size": "Medium",
    "tiles": 1
  },
  "Psychophant Cultists & Leashed Lesions": {
    "size": "Medium",
    "tiles": 1
  },
  "The Silver-Chained Púca": {
    "size": "Medium",
    "tiles": 1
  },
  "Cavern Duskwilt Pack": {
    "size": "Small",
    "tiles": 1
  },
  "The Deep King, Cave Sovereign": {
    "size": "Huge",
    "tiles": 3
  },
  "Briar Blights & Vine Stalker": {
    "size": "Medium",
    "tiles": 1
  },
  "Mossbeard's Root-Wardens": {
    "size": "Large",
    "tiles": 2
  },
  "Barrow-Cult Arsonists": {
    "size": "Medium",
    "tiles": 1
  },
  "Barge Wight-Captain": {
    "size": "Medium",
    "tiles": 1
  },
  "Hollow Barrow Vanguard": {
    "size": "Medium",
    "tiles": 1
  },
  "Malakor, Barrow Necromancer": {
    "size": "Medium",
    "tiles": 1
  },
  "Utratch's Mercenary Guard": {
    "size": "Medium",
    "tiles": 1
  },
  "Utratch & The Unhatched": {
    "size": "Small",
    "tiles": 1
  },
  "Ghost of the Strangled Jailer": {
    "size": "Medium",
    "tiles": 1
  },
  "Dragonborn Edjet Captain": {
    "size": "Medium",
    "tiles": 1
  },
  "Cavern Ceiling Ghouls": {
    "size": "Medium",
    "tiles": 1
  },
  "The Spelldrinker": {
    "size": "Medium",
    "tiles": 1
  },
  "Doppelganger Staff & Cloaker": {
    "size": "Large",
    "tiles": 2
  },
  "Red Lenny & Kishi": {
    "size": "Large",
    "tiles": 2
  },
  "Red Dragonborn Wyvern Knights": {
    "size": "Medium",
    "tiles": 1
  },
  "High Priestess Sevarra & Flame Drakes": {
    "size": "Large",
    "tiles": 2
  },
  "Obsidian Magma-Sentinels": {
    "size": "Medium",
    "tiles": 1
  },
  "Frost-Stricken Travelers": {
    "size": "Medium",
    "tiles": 1
  },
  "The Detached Shadow": {
    "size": "Medium",
    "tiles": 1
  },
  "Marsh Bucca Tricksters": {
    "size": "Medium",
    "tiles": 1
  },
  "Ingyf, Marsh Bagiennik": {
    "size": "Medium",
    "tiles": 1
  },
  "Returner Cult Zealots": {
    "size": "Medium",
    "tiles": 1
  },
  "Ralio, Architect of the Beacon": {
    "size": "Medium",
    "tiles": 1
  },
  "Infernal Ash-Guardians": {
    "size": "Medium",
    "tiles": 1
  },
  "Incinis, Warden of the Firefalls": {
    "size": "Large",
    "tiles": 2
  },
  "Undead Helari Kinsmen": {
    "size": "Medium",
    "tiles": 1
  },
  "Psoglav Crypt-Warden": {
    "size": "Medium",
    "tiles": 1
  },
  "Desert Trollkin Enforcer": {
    "size": "Medium",
    "tiles": 1
  },
  "Tibereshi Priest & Acolyte": {
    "size": "Medium",
    "tiles": 1
  },
  "Rime Sea-Spirits": {
    "size": "Medium",
    "tiles": 1
  },
  "Binalric Firegeist & Frost-Warden": {
    "size": "Small",
    "tiles": 1
  },
  "Nebmontu & Mammon Fanatics": {
    "size": "Medium",
    "tiles": 1
  },
  "Gilded Devil of Ghatazi": {
    "size": "Medium",
    "tiles": 1
  },
  "Shadow-Fey Guardians & Gnarljak": {
    "size": "Small",
    "tiles": 1
  },
  "Lady Maedera d'Faucon": {
    "size": "Medium",
    "tiles": 1
  },
  "Roof-Garden Owl Harpies": {
    "size": "Medium",
    "tiles": 1
  },
  "Mesannaki's Golden Construct": {
    "size": "Large",
    "tiles": 2
  },
  "Labyrinth Stalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "Broken, Terror of the Labyrinth": {
    "size": "Medium",
    "tiles": 1
  },
  "Baron's Storm-Smugglers": {
    "size": "Medium",
    "tiles": 1
  },
  "Baron's Storm-Illusionist": {
    "size": "Medium",
    "tiles": 1
  },
  "Swarm of Bone Crabs": {
    "size": "Small",
    "tiles": 1
  },
  "Island Serpopard": {
    "size": "Large",
    "tiles": 2
  },
  "Kassir's Hired Cutthroats": {
    "size": "Medium",
    "tiles": 1
  },
  "Cinder-Tailed Monkey Spirit": {
    "size": "Medium",
    "tiles": 1
  },
  "Serpent Wraith & Yig Servant": {
    "size": "Medium",
    "tiles": 1
  },
  "Xulthas-Ka, Serpent Shade": {
    "size": "Medium",
    "tiles": 1
  },
  "Swamp Cueyatl Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Graydion & Cueyatl Champion": {
    "size": "Small",
    "tiles": 1
  },
  "Thorny Bramble-Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "The Bramble King": {
    "size": "Large",
    "tiles": 2
  },
  "Fungal Elf-Thralls": {
    "size": "Medium",
    "tiles": 1
  },
  "The Mushroom Queen": {
    "size": "Medium",
    "tiles": 1
  },
  "Weft of Shadow Sentinels": {
    "size": "Medium",
    "tiles": 1
  },
  "Night Hag Coven of The Blot": {
    "size": "Medium",
    "tiles": 1
  },
  "Drowned Marines & Gas Spores": {
    "size": "Medium",
    "tiles": 1
  },
  "The Nameless Warrior": {
    "size": "Medium",
    "tiles": 1
  },
  "Fraughashar & Prowling Snowcats": {
    "size": "Small",
    "tiles": 1
  },
  "Kettek, Fey Hunter": {
    "size": "Medium",
    "tiles": 1
  },
  "Howling Sun Werewolves": {
    "size": "Medium",
    "tiles": 1
  },
  "Mother, Alpha of the Howling Sun": {
    "size": "Medium",
    "tiles": 1
  },
  "Rune-Forged Thursir Giants": {
    "size": "Large",
    "tiles": 2
  },
  "High Flame-Speaker of Surtur": {
    "size": "Medium",
    "tiles": 1
  },
  "Jubb's Market Bruisers": {
    "size": "Medium",
    "tiles": 1
  },
  "Jubb-il-Fatmina & Hound": {
    "size": "Medium",
    "tiles": 1
  },
  "Gnoll Alley-Trackers": {
    "size": "Medium",
    "tiles": 1
  },
  "Gnoll Huntmaster & War Ostrich": {
    "size": "Medium",
    "tiles": 1
  },
  "Darjenta's Ratfolk Brothers": {
    "size": "Small",
    "tiles": 1
  },
  "The Feaster & Darjenta": {
    "size": "Medium",
    "tiles": 1
  },
  "Caged Death Dog & Cikavaks": {
    "size": "Tiny",
    "tiles": 1
  },
  "Jerome Bell & Brood Cikavak": {
    "size": "Tiny",
    "tiles": 1
  },
  "Enraged Henhouse Cockatrices": {
    "size": "Small",
    "tiles": 1
  },
  "Shrine Harpy-Enchantress": {
    "size": "Medium",
    "tiles": 1
  },
  "Fellmire Avian Mutants": {
    "size": "Medium",
    "tiles": 1
  },
  "Count Yhandoulx & Yvette": {
    "size": "Medium",
    "tiles": 1
  },
  "Undead Library Staff": {
    "size": "Medium",
    "tiles": 1
  },
  "Amra Zabbas, Head Librarian": {
    "size": "Medium",
    "tiles": 1
  },
  "Gnome Hell-Cult Fanatics": {
    "size": "Small",
    "tiles": 1
  },
  "Crazed Infernal Centaur": {
    "size": "Large",
    "tiles": 2
  },
  "Hell-Cult Winch-Keeper & Cinder Imp": {
    "size": "Tiny",
    "tiles": 1
  },
  "Hallowhall Fiend Garrison": {
    "size": "Medium",
    "tiles": 1
  },
  "Maldrath, Abyssal Usurper": {
    "size": "Medium",
    "tiles": 1
  },
  "Red Wastes Slavers & Vipers": {
    "size": "Medium",
    "tiles": 1
  },
  "Forresh & Aerie Horrors": {
    "size": "Medium",
    "tiles": 1
  },
  "Forresh of Laughing Fire (Grounded)": {
    "size": "Medium",
    "tiles": 1
  },
  "Quolo's Charmed Experiments": {
    "size": "Medium",
    "tiles": 1
  },
  "Quolo & The Bound Angatra": {
    "size": "Medium",
    "tiles": 1
  },
  "Salamondre's Choir-Assassins": {
    "size": "Medium",
    "tiles": 1
  },
  "Choir Sentinels": {
    "size": "Medium",
    "tiles": 1
  },
  "Salamondre, Virtuoso Lich": {
    "size": "Medium",
    "tiles": 1
  },
  "Derro Cellar Guards": {
    "size": "Small",
    "tiles": 1
  },
  "Derro Explorer & Pack-Beasts": {
    "size": "Small",
    "tiles": 1
  },
  "Phase-Shifted Stalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "Jingar Phase-Warden": {
    "size": "Medium",
    "tiles": 1
  },
  "Waste-Mutated Shamblers": {
    "size": "Medium",
    "tiles": 1
  },
  "Blighted Oasis Guardian": {
    "size": "Large",
    "tiles": 2
  },
  "Aldous-Donner Enforcers": {
    "size": "Medium",
    "tiles": 1
  },
  "Aldous-Donner Chief Fixer": {
    "size": "Medium",
    "tiles": 1
  },
  "Dorograd Acolytes & Imps": {
    "size": "Medium",
    "tiles": 1
  },
  "Infernal Tower-Warden": {
    "size": "Medium",
    "tiles": 1
  },
  "Dorograd High Priest & Devil": {
    "size": "Medium",
    "tiles": 1
  },
  "Rum Gremlin Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Rum Gremlin Lord Flix": {
    "size": "Tiny",
    "tiles": 1
  },
  "Shadow Goblin Raiders": {
    "size": "Small",
    "tiles": 1
  },
  "Mazar's Umbral Vampire": {
    "size": "Medium",
    "tiles": 1
  },
  "Mharoti Hired Guards": {
    "size": "Medium",
    "tiles": 1
  },
  "Mharoti Kobold Spellclerk": {
    "size": "Small",
    "tiles": 1
  },
  "Oubliette Shadow-Husks": {
    "size": "Medium",
    "tiles": 1
  },
  "The Forgotten": {
    "size": "Medium",
    "tiles": 1
  },
  "The Forgotten (Seared)": {
    "size": "Medium",
    "tiles": 1
  },
  "Shadow-Road Stalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "Shadow-Fey Huntsman": {
    "size": "Medium",
    "tiles": 1
  },
  "Trollkin Longship Reavers": {
    "size": "Medium",
    "tiles": 1
  },
  "Trollkin Jarl & Ice-Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Haywire Clockwork Watchdogs": {
    "size": "Medium",
    "tiles": 1
  },
  "Planar Optical Construct": {
    "size": "Large",
    "tiles": 2
  },
  "Grave Raider Mercenaries": {
    "size": "Medium",
    "tiles": 1
  },
  "Drowned Lighthouse Keeper": {
    "size": "Medium",
    "tiles": 1
  },
  "Witchwillow Briar-Wardens": {
    "size": "Medium",
    "tiles": 1
  },
  "Willow-Heart Champion": {
    "size": "Medium",
    "tiles": 1
  },
  "Sigil-Bound Overseers": {
    "size": "Medium",
    "tiles": 1
  },
  "Naz'Vaza, Masked Tyrant": {
    "size": "Medium",
    "tiles": 1
  },
  "Fey-Bound Hunting Bugbears": {
    "size": "Medium",
    "tiles": 1
  },
  "River King's Eel Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Summer Court Boar Patrol": {
    "size": "Medium",
    "tiles": 1
  },
  "Cutting Quickling Pack": {
    "size": "Tiny",
    "tiles": 1
  },
  "Vile Gnome Saboteurs": {
    "size": "Small",
    "tiles": 1
  },
  "River King's Raid Recruiter": {
    "size": "Medium",
    "tiles": 1
  },
  "Ettercap Web-Weavers": {
    "size": "Medium",
    "tiles": 1
  },
  "Fluttering Bridge Warden": {
    "size": "Medium",
    "tiles": 1
  },
  "River Court Lancers": {
    "size": "Medium",
    "tiles": 1
  },
  "Sir Lijon Troutscales": {
    "size": "Medium",
    "tiles": 1
  },
  "River King's Vanguard": {
    "size": "Medium",
    "tiles": 1
  },
  "The River King": {
    "size": "Medium",
    "tiles": 1
  },
  "Bleakspire Doom-Guards": {
    "size": "Medium",
    "tiles": 1
  },
  "Lich King of Bleakspire": {
    "size": "Medium",
    "tiles": 1
  },
  "Rustspike Doom-Champions": {
    "size": "Medium",
    "tiles": 1
  },
  "The Lord of Ruin": {
    "size": "Huge",
    "tiles": 3
  },
  "Black Goat Cultists": {
    "size": "Medium",
    "tiles": 1
  },
  "Mother Speaker Bonabella": {
    "size": "Medium",
    "tiles": 1
  },
  "Ghost-Light Mire Fiends": {
    "size": "Medium",
    "tiles": 1
  },
  "Amabel Merryweather, Green Hag": {
    "size": "Medium",
    "tiles": 1
  },
  "Nichenevin Scrap-Guards": {
    "size": "Medium",
    "tiles": 1
  },
  "Dust Goblin Archmage": {
    "size": "Small",
    "tiles": 1
  },
  "Wasteland Slitherjacks": {
    "size": "Medium",
    "tiles": 1
  },
  "Mutated Chaos Troll": {
    "size": "Large",
    "tiles": 2
  },
  "Lesser Ruins-Drakes": {
    "size": "Large",
    "tiles": 2
  },
  "Wasteland Chaos Drake": {
    "size": "Large",
    "tiles": 2
  },
  "Dread Colossus Golems": {
    "size": "Huge",
    "tiles": 3
  },
  "Nygethuaac's Heart-Warden": {
    "size": "Huge",
    "tiles": 3
  },
  "Chaos Orbs & Rift Diabolists": {
    "size": "Medium",
    "tiles": 1
  },
  "Borderland Void Lord": {
    "size": "Medium",
    "tiles": 1
  },
  "Alchemical Tentacled Crabs": {
    "size": "Medium",
    "tiles": 1
  },
  "Mad Alchemist & Abomination": {
    "size": "Medium",
    "tiles": 1
  },
  "God-King's Warden Automatons": {
    "size": "Medium",
    "tiles": 1
  },
  "The Immortal God-King": {
    "size": "Medium",
    "tiles": 1
  },
  "Goblin Sentries": {
    "size": "Small",
    "tiles": 1
  },
  "Goblin Brute": {
    "size": "Small",
    "tiles": 1
  },
  "Skeleton Sentinel": {
    "size": "Medium",
    "tiles": 1
  },
  "Cistern Lurker": {
    "size": "Medium",
    "tiles": 1
  },
  "Giant Cave Spider": {
    "size": "Medium",
    "tiles": 1
  },
  "Stone Gargoyle": {
    "size": "Medium",
    "tiles": 1
  },
  "Spectral Duelist": {
    "size": "Medium",
    "tiles": 1
  },
  "Bone Golem": {
    "size": "Medium",
    "tiles": 1
  },
  "Lich-King Malakor": {
    "size": "Medium",
    "tiles": 1
  },
  "Briar Acolyte": {
    "size": "Medium",
    "tiles": 1
  },
  "Blight Wolves": {
    "size": "Medium",
    "tiles": 1
  },
  "Druid Wight": {
    "size": "Medium",
    "tiles": 1
  },
  "Barrow Stalker": {
    "size": "Medium",
    "tiles": 1
  },
  "Stag-Wraith Lord": {
    "size": "Medium",
    "tiles": 1
  },
  "Kobold Sappers": {
    "size": "Small",
    "tiles": 1
  },
  "Tunnel Crawler": {
    "size": "Medium",
    "tiles": 1
  },
  "Clockwork Sentry": {
    "size": "Large",
    "tiles": 2
  },
  "Magma Mephit": {
    "size": "Small",
    "tiles": 1
  },
  "Obsidian Golem (Overridden)": {
    "size": "Large",
    "tiles": 2
  },
  "Obsidian Golem": {
    "size": "Large",
    "tiles": 2
  },
  "Crimson Spell-Knight": {
    "size": "Medium",
    "tiles": 1
  },
  "Arcane Wisps": {
    "size": "Medium",
    "tiles": 1
  },
  "Mirror Phantom": {
    "size": "Medium",
    "tiles": 1
  },
  "Astral Elemental": {
    "size": "Large",
    "tiles": 2
  },
  "Vaelen's Echo (Unstable)": {
    "size": "Medium",
    "tiles": 1
  },
  "Astral Archmage's Echo": {
    "size": "Large",
    "tiles": 2
  },
  "Sahuagin Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Giant Reef Crab": {
    "size": "Medium",
    "tiles": 1
  },
  "Skeletal Buccaneers": {
    "size": "Medium",
    "tiles": 1
  },
  "Drowned Bosun": {
    "size": "Medium",
    "tiles": 1
  },
  "Captain Marrowbone (Weakened)": {
    "size": "Medium",
    "tiles": 1
  },
  "Captain Marrowbone": {
    "size": "Medium",
    "tiles": 1
  },
  "Plague Cultists": {
    "size": "Medium",
    "tiles": 1
  },
  "Caustic Ooze": {
    "size": "Large",
    "tiles": 2
  },
  "Cult Alchemist": {
    "size": "Medium",
    "tiles": 1
  },
  "Blight Abomination": {
    "size": "Large",
    "tiles": 2
  },
  "Blight Apothecary (Weakened)": {
    "size": "Medium",
    "tiles": 1
  },
  "Master Malgrath": {
    "size": "Medium",
    "tiles": 1
  },
  "Frost-Goblin Raiders": {
    "size": "Small",
    "tiles": 1
  },
  "Glacier Ice-Stalker": {
    "size": "Medium",
    "tiles": 1
  },
  "Jarl Skaldor (Weakened)": {
    "size": "Medium",
    "tiles": 1
  },
  "Jarl Skaldor": {
    "size": "Medium",
    "tiles": 1
  },
  "Sseth Serpent-Guards": {
    "size": "Medium",
    "tiles": 1
  },
  "High Priest Sszar (Shaken)": {
    "size": "Medium",
    "tiles": 1
  },
  "High Priest Sszar": {
    "size": "Medium",
    "tiles": 1
  },
  "Clockwork Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Brass Sentinel": {
    "size": "Medium",
    "tiles": 1
  },
  "Arch-Machinist Core (Glitched)": {
    "size": "Medium",
    "tiles": 1
  },
  "Arch-Machinist Core": {
    "size": "Large",
    "tiles": 2
  },
  "Cinder Knights": {
    "size": "Medium",
    "tiles": 1
  },
  "Ash-Wraith Champion": {
    "size": "Medium",
    "tiles": 1
  },
  "The Red Baron (Weakened)": {
    "size": "Medium",
    "tiles": 1
  },
  "The Undying Red Baron": {
    "size": "Medium",
    "tiles": 1
  },
  "Giant Bog-Toad": {
    "size": "Large",
    "tiles": 2
  },
  "Swamp Hag Morwenna (Unwarded)": {
    "size": "Medium",
    "tiles": 1
  },
  "Swamp Hag Morwenna": {
    "size": "Medium",
    "tiles": 1
  },
  "Crystal Salt-Beetles": {
    "size": "Medium",
    "tiles": 1
  },
  "Quartz Shard-Wraith": {
    "size": "Medium",
    "tiles": 1
  },
  "Crystal-Bound Overseer": {
    "size": "Medium",
    "tiles": 1
  },
  "Drowned Wreckers": {
    "size": "Medium",
    "tiles": 1
  },
  "Lantern-Warden (Dimmed)": {
    "size": "Medium",
    "tiles": 1
  },
  "The Lantern-Warden": {
    "size": "Medium",
    "tiles": 1
  },
  "Black Banner Cutthroats": {
    "size": "Medium",
    "tiles": 1
  },
  "Warlord Vane (Cornered)": {
    "size": "Medium",
    "tiles": 1
  },
  "Warlord Vane": {
    "size": "Medium",
    "tiles": 1
  },
  "Amber-Forged Sentinel": {
    "size": "Large",
    "tiles": 2
  },
  "Dusk-Priestess Nyra (Blinded)": {
    "size": "Medium",
    "tiles": 1
  },
  "Dusk-Priestess Nyra": {
    "size": "Medium",
    "tiles": 1
  },
  "Cinder-Drake Whelplings": {
    "size": "Large",
    "tiles": 2
  },
  "Cinder-Drake Matriarch (Chilled)": {
    "size": "Large",
    "tiles": 2
  },
  "Cinder-Drake Matriarch": {
    "size": "Large",
    "tiles": 2
  },
  "Cinder-Drake Matriarch (Staggered)": {
    "size": "Large",
    "tiles": 2
  },
  "Malakor's Dread-Guard": {
    "size": "Medium",
    "tiles": 1
  },
  "Choir of Bone-Mages": {
    "size": "Medium",
    "tiles": 1
  },
  "Regent Vaelor (Unbound)": {
    "size": "Medium",
    "tiles": 1
  },
  "Death-Knight Regent Vaelor": {
    "size": "Medium",
    "tiles": 1
  },
  "Blight-Spriggans": {
    "size": "Medium",
    "tiles": 1
  },
  "Arch-Treant Malgroot (Purged)": {
    "size": "Huge",
    "tiles": 3
  },
  "Arch-Treant Malgroot": {
    "size": "Huge",
    "tiles": 3
  },
  "Deep-One Marauders": {
    "size": "Medium",
    "tiles": 1
  },
  "Kraken-Priest Orlov (Off-Balance)": {
    "size": "Medium",
    "tiles": 1
  },
  "Kraken-Priest Orlov": {
    "size": "Medium",
    "tiles": 1
  },
  "Quartz Choir-Knights": {
    "size": "Medium",
    "tiles": 1
  },
  "Resonant Sovereign (Cracked)": {
    "size": "Medium",
    "tiles": 1
  },
  "The Resonant Sovereign": {
    "size": "Medium",
    "tiles": 1
  },
  "Magma Wyvern": {
    "size": "Large",
    "tiles": 2
  },
  "Ignaroth (Chilled)": {
    "size": "Medium",
    "tiles": 1
  },
  "Ignaroth the Elder Wyrm": {
    "size": "Gargantuan",
    "tiles": 3
  },
  "Crystal Mounts Predators": {
    "size": "Medium",
    "tiles": 1
  },
  "Bloodthirsty Krampus Pack": {
    "size": "Medium",
    "tiles": 1
  },
  "Heathen Horror & Glacier Skeletons": {
    "size": "Medium",
    "tiles": 1
  },
  "Progeny of Acirenzia": {
    "size": "Medium",
    "tiles": 1
  },
  "Cavern Progeny of Acirenzia": {
    "size": "Medium",
    "tiles": 1
  },
  "Garnar Bear Warriors": {
    "size": "Medium",
    "tiles": 1
  },
  "Shadow of the Echoes": {
    "size": "Medium",
    "tiles": 1
  },
  "Cursed Fanatics": {
    "size": "Medium",
    "tiles": 1
  },
  "Iximisi Darkeye & Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Murian's Vampire Acolytes": {
    "size": "Medium",
    "tiles": 1
  },
  "Vampire Cultists of the Child": {
    "size": "Medium",
    "tiles": 1
  },
  "Lesser Strix & Mire Coven": {
    "size": "Medium",
    "tiles": 1
  },
  "Mountain Squasc Pack": {
    "size": "Medium",
    "tiles": 1
  },
  "Priest & Servants of the Serpent": {
    "size": "Medium",
    "tiles": 1
  },
  "Glacier Mummy & Skeletons": {
    "size": "Medium",
    "tiles": 1
  },
  "Ancient Tatzelwurm": {
    "size": "Medium",
    "tiles": 1
  },
  "Murian & General Sadira": {
    "size": "Medium",
    "tiles": 1
  },
  "Katryna Silvermoon & Defenders": {
    "size": "Medium",
    "tiles": 1
  },
  "Owlrock Foul Guls": {
    "size": "Medium",
    "tiles": 1
  },
  "Sepulchral Guls": {
    "size": "Medium",
    "tiles": 1
  },
  "Cemetery Lemures": {
    "size": "Medium",
    "tiles": 1
  },
  "Mirgan Grimfeather & Horror": {
    "size": "Medium",
    "tiles": 1
  },
  "Vaas Cemetery Lemures": {
    "size": "Medium",
    "tiles": 1
  },
  "Vanisia, Enthralled Priestess": {
    "size": "Medium",
    "tiles": 1
  },
  "Streghi Badelisk": {
    "size": "Large",
    "tiles": 2
  },
  "Arkea, Witch of Mazarol": {
    "size": "Medium",
    "tiles": 1
  },
  "Alchemical Fire Elementals": {
    "size": "Large",
    "tiles": 2
  },
  "Popin Porphyr & Flesh Golems": {
    "size": "Medium",
    "tiles": 1
  },
  "Urid, Unspeakable Revenant": {
    "size": "Medium",
    "tiles": 1
  },
  "Possessed Enclave Assassins": {
    "size": "Medium",
    "tiles": 1
  },
  "Broken Vault Ghasts": {
    "size": "Medium",
    "tiles": 1
  },
  "Daughters of Vengeance": {
    "size": "Medium",
    "tiles": 1
  },
  "Swarm of Maggot Men": {
    "size": "Medium",
    "tiles": 1
  },
  "Amelera, The Ghost Witch": {
    "size": "Medium",
    "tiles": 1
  },
  "Sorokin Spies & Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Red Goddess Raiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Veteran Swordbreaker Skeleton": {
    "size": "Medium",
    "tiles": 1
  },
  "Derro Gatehouse Guards": {
    "size": "Small",
    "tiles": 1
  },
  "Derro Keeper & Cockatrices": {
    "size": "Small",
    "tiles": 1
  },
  "Graknir, Derro Shaman": {
    "size": "Small",
    "tiles": 1
  },
  "Bloody Bones Stalkers": {
    "size": "Medium",
    "tiles": 1
  },
  "Exiled Beggar Ghouls": {
    "size": "Medium",
    "tiles": 1
  },
  "Carrion Otyugh": {
    "size": "Large",
    "tiles": 2
  },
  "The Crawling Charnel": {
    "size": "Huge",
    "tiles": 3
  },
  "Drow Trapdoor Spiders": {
    "size": "Medium",
    "tiles": 1
  },
  "Sabrae & Thriza": {
    "size": "Medium",
    "tiles": 1
  },
  "Nizana, Darakhul Infiltrator": {
    "size": "Medium",
    "tiles": 1
  },
  "Deathcap Myconid Colony": {
    "size": "Medium",
    "tiles": 1
  },
  "Dinnas Grym (Surprised)": {
    "size": "Medium",
    "tiles": 1
  },
  "Dinnas Grym & Imperial Ghouls": {
    "size": "Medium",
    "tiles": 1
  },
  "Red Sisters of Marena": {
    "size": "Medium",
    "tiles": 1
  },
  "Vampire Spawn": {
    "size": "Medium",
    "tiles": 1
  },
  "The Vampire Curate (Weakened)": {
    "size": "Medium",
    "tiles": 1
  },
  "The Vampire Curate": {
    "size": "Medium",
    "tiles": 1
  },
  "Tunnel Black Puddings": {
    "size": "Large",
    "tiles": 2
  },
  "Throttle Darakhul Patrol": {
    "size": "Medium",
    "tiles": 1
  },
  "Commander Pryor Ellsmark": {
    "size": "Medium",
    "tiles": 1
  },
  "Dru Wytchlight": {
    "size": "Medium",
    "tiles": 1
  },
  "Pass Ghoul Archers": {
    "size": "Medium",
    "tiles": 1
  },
  "Ledge Darakhul Bombers": {
    "size": "Medium",
    "tiles": 1
  },
  "Pravus's Ghoul Vanguard": {
    "size": "Medium",
    "tiles": 1
  },
  "Sir Pravus, Ghost Knight": {
    "size": "Medium",
    "tiles": 1
  },
  "Order of the Ebon Star": {
    "size": "Medium",
    "tiles": 1
  },
  "Imperium Executioner Squad": {
    "size": "Medium",
    "tiles": 1
  },
  "Radka's Ghoul Guard": {
    "size": "Medium",
    "tiles": 1
  },
  "Prison Wraiths": {
    "size": "Medium",
    "tiles": 1
  },
  "Radka's Hell Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Imperial Ghoul Supervisors": {
    "size": "Medium",
    "tiles": 1
  },
  "Vampire Priestess Radka (Cornered)": {
    "size": "Medium",
    "tiles": 1
  },
  "Vampire Priestess Radka": {
    "size": "Medium",
    "tiles": 1
  },
  "Waktwaza's Deathcaps": {
    "size": "Medium",
    "tiles": 1
  },
  "Ilxanthiard's Rot-Ghouls": {
    "size": "Medium",
    "tiles": 1
  },
  "Ilxanthiard, Paragon of Rot": {
    "size": "Medium",
    "tiles": 1
  },
  "Gizzard Bone Swarms": {
    "size": "Medium",
    "tiles": 1
  },
  "Citadel Corpse Mound": {
    "size": "Huge",
    "tiles": 3
  },
  "Automata Devils": {
    "size": "Large",
    "tiles": 2
  },
  "Decoy Hierophant Lich": {
    "size": "Medium",
    "tiles": 1
  },
  "Pact Lich Augrimm (Disrupted)": {
    "size": "Medium",
    "tiles": 1
  },
  "Pact Lich Augrimm": {
    "size": "Medium",
    "tiles": 1
  },
  "Sunseeker Cave Giants": {
    "size": "Huge",
    "tiles": 3
  },
  "Corrupting Ooze & Fungi": {
    "size": "Large",
    "tiles": 2
  },
  "Sunseeker Barracks Giants": {
    "size": "Huge",
    "tiles": 3
  },
  "Shaman Savvess": {
    "size": "Medium",
    "tiles": 1
  },
  "Cave-Touched Dwarves": {
    "size": "Medium",
    "tiles": 1
  },
  "Stoneboar Assassins": {
    "size": "Medium",
    "tiles": 1
  },
  "Stoneboar Archmage": {
    "size": "Medium",
    "tiles": 1
  },
  "Ashkreigel, Adult Cave Dragon": {
    "size": "Huge",
    "tiles": 3
  },
  "Ashkreigel the Undying Tyrant": {
    "size": "Medium",
    "tiles": 1
  },
  "Frontier Highway Bandits": {
    "size": "Medium",
    "tiles": 1
  },
  "Frontier Poacher": {
    "size": "Medium",
    "tiles": 1
  },
  "Highway Cutpurses": {
    "size": "Medium",
    "tiles": 1
  },
  "Briar-Wolf Pack": {
    "size": "Medium",
    "tiles": 1
  },
  "Moss-Bound Sentinel": {
    "size": "Medium",
    "tiles": 1
  },
  "Restless Moor-Wisp": {
    "size": "Medium",
    "tiles": 1
  },
  "Frontier Bridge Highwaymen": {
    "size": "Medium",
    "tiles": 1
  },
  "Scavenger Mire-Hounds": {
    "size": "Medium",
    "tiles": 1
  },
  "Soot-Crowned Cinder-Spriggans": {
    "size": "Medium",
    "tiles": 1
  },
  "Ruin-Stalker Goblins": {
    "size": "Small",
    "tiles": 1
  },
  "Frontier Contraband Runners": {
    "size": "Medium",
    "tiles": 1
  },
  "Moss-Crowned Bell-Wight": {
    "size": "Medium",
    "tiles": 1
  },
  "Wild Crag-Hound Pack": {
    "size": "Medium",
    "tiles": 1
  },
  "Sap-Armored Giant Beetle": {
    "size": "Large",
    "tiles": 2
  },
  "Frost-Spurred Highwaymen": {
    "size": "Medium",
    "tiles": 1
  },
  "Lantern-Wisp Swarm": {
    "size": "Medium",
    "tiles": 1
  },
  "Burrowing Shale-Draker": {
    "size": "Medium",
    "tiles": 1
  },
  "Rune-Woven Gargoyle": {
    "size": "Medium",
    "tiles": 1
  },
  "Borderland Poachers": {
    "size": "Medium",
    "tiles": 1
  },
  "Moorland Bone-Hound Pack": {
    "size": "Medium",
    "tiles": 1
  }
};

  const SUMMON_SIZES = {
    ghoul: { size: "Medium", tiles: 1 },
    skeleton: { size: "Medium", tiles: 1 },
    shadow_mastiff: { size: "Medium", tiles: 1 },
    fey_hound: { size: "Medium", tiles: 1 },
    nightmare: { size: "Large", tiles: 2 },
    forest_defender: { size: "Large", tiles: 2 },
    spectral_dead: { size: "Medium", tiles: 1 },
    fiend: { size: "Medium", tiles: 1 },
    giant: { size: "Huge", tiles: 3 },
    swarm: { size: "Medium", tiles: 1 },
    celestial_avatar: { size: "Large", tiles: 2 },
    eldritch_servitor: { size: "Large", tiles: 2 },
    wolf: { size: "Medium", tiles: 1 }
  };

  function getSizeForMonster(name, desc = "") {
    if (name && BY_NAME[name]) return BY_NAME[name];
    const low = String(name || "").toLowerCase();
    for (const [k, v] of Object.entries(BY_NAME)) {
      if (k.toLowerCase() === low) return v;
    }
    const combo = (low + " " + String(desc || "").toLowerCase());
    if (/\b(gargantuan|ancient dragon|kraken(?!-priest)|leviathan|tarrasque|purple worm|roc)\b/.test(combo)) return { size: "Gargantuan", tiles: 3 };
    if (/\b(huge|adult dragon|frost giant|fire giant|stone giant|storm giant|hill giant|treant|hydra|behemoth|colossus|remorhaz|behir)\b/.test(combo)) return { size: "Huge", tiles: 3 };
    if (/\b(large|ogre|troll|minotaur|owlbear|manticore|chimera|wyvern|drake|golem|elemental|giant spider|dire wolf|ettin|griffon|shambling mound|bulette|umber hulk)\b/.test(combo)) return { size: "Large", tiles: 2 };
    if (/\b(tiny|imp|sprite|pixie|stirge|pseudodragon|homunculus)\b/.test(low)) return { size: "Tiny", tiles: 1 };
    if (/\b(small|goblin|kobold|gnome|halfling|mephit|redcap)\b/.test(low)) return { size: "Small", tiles: 1 };
    return { size: "Medium", tiles: 1 };
  }

  window.OAKHAVEN.monsterSizes = {
    byName: BY_NAME,
    summons: SUMMON_SIZES,
    getSizeForMonster
  };
})();
