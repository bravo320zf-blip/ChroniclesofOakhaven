// Druid Wild Shape animal forms (inspired by the SRD beast list). Sizes: Tiny < Small < Medium < Large.
// hpPct = share of Max HP restored on shifting (min +8). ac/dmg/move are bonuses while shifted for the rest of the combat.
// Bigger forms are tougher and hit harder; smaller forms trade power for speed and evasion.
(function (global) {
  "use strict";
  global.OAKHAVEN = global.OAKHAVEN || {};
  const TOKEN_DIR = "images/tokens/wildshape/";
  global.OAKHAVEN.WILD_SHAPE_FORMS = [
    { id: "raven",  name: "Raven",  icon: "🐦", size: "Tiny",   scale: 0.7,  hpPct: 0.15, ac: 1, dmg: 1, move: 20, desc: "Swift scout: +20 ft Move, +1 AC, +1 Strike DMG." },
    { id: "spider", name: "Giant Spider", icon: "🕷️", size: "Tiny", scale: 0.75, hpPct: 0.15, ac: 1, dmg: 2, move: 10, desc: "Venomous skitterer: +10 ft Move, +1 AC, +2 Strike DMG." },
    { id: "fox",    name: "Fox",    icon: "🦊", size: "Small",  scale: 0.85, hpPct: 0.20, ac: 1, dmg: 2, move: 15, desc: "Cunning trickster: +15 ft Move, +1 AC, +2 Strike DMG." },
    { id: "badger", name: "Badger", icon: "🦡", size: "Small",  scale: 0.9,  hpPct: 0.25, ac: 2, dmg: 2, move: 0,  desc: "Stubborn digger: +2 AC, +2 Strike DMG, extra Max HP restored." },
    { id: "wolf",   name: "Wolf",   icon: "🐺", size: "Medium", scale: 1.0,  hpPct: 0.30, ac: 2, dmg: 3, move: 10, desc: "Pack hunter: +10 ft Move, +2 AC, +3 Strike DMG." },
    { id: "panther", name: "Panther", icon: "🐆", size: "Medium", scale: 1.0, hpPct: 0.30, ac: 1, dmg: 4, move: 10, desc: "Ambush predator: +10 ft Move, +1 AC, +4 Strike DMG." },
    { id: "boar",   name: "Boar",   icon: "🐗", size: "Medium", scale: 1.05, hpPct: 0.35, ac: 2, dmg: 3, move: 5,  desc: "Relentless charger: +5 ft Move, +2 AC, +3 Strike DMG, tough hide." },
    { id: "viper",   name: "Viper",   icon: "🐍", size: "Tiny",   scale: 0.7,  hpPct: 0.15, ac: 1, dmg: 3, move: 5,  desc: "Venomous striker: +5 ft Move, +1 AC, +3 Strike DMG." },
    { id: "bat",    name: "Giant Bat", icon: "🦇", size: "Tiny", scale: 0.75, hpPct: 0.15, ac: 2, dmg: 1, move: 15, desc: "Erratic flier: +15 ft Move, +2 AC, +1 Strike DMG." },
    { id: "hawk",   name: "Hawk",   icon: "🦅", size: "Small",  scale: 0.85, hpPct: 0.20, ac: 1, dmg: 3, move: 15, desc: "Diving raptor: +15 ft Move, +1 AC, +3 Strike DMG." },
    { id: "stag",   name: "Stag",   icon: "🦌", size: "Medium", scale: 1.05, hpPct: 0.30, ac: 1, dmg: 3, move: 15, desc: "Antlered charger: +15 ft Move, +1 AC, +3 Strike DMG." },
    { id: "lion",   name: "Lion",   icon: "🦁", size: "Large",  scale: 1.15, hpPct: 0.35, ac: 2, dmg: 5, move: 10, desc: "Pouncing apex cat: +10 ft Move, +2 AC, +5 Strike DMG." },
    { id: "crocodile", name: "Crocodile", icon: "🐊", size: "Large", scale: 1.2, hpPct: 0.40, ac: 3, dmg: 5, move: 0, desc: "Armored death-roller: +3 AC, +5 Strike DMG, but no extra Move." },
    { id: "giant_eagle", name: "Giant Eagle", icon: "🦅", size: "Large", scale: 1.2, hpPct: 0.30, ac: 1, dmg: 4, move: 20, desc: "Sky-lord: +20 ft Move, +1 AC, +4 Strike DMG." },
    { id: "dire_wolf", name: "Dire Wolf", icon: "🐺", size: "Large", scale: 1.15, hpPct: 0.35, ac: 2, dmg: 4, move: 15, desc: "Massive pack alpha: +15 ft Move, +2 AC, +4 Strike DMG." },
    { id: "bear",   name: "Brown Bear", icon: "🐻", size: "Large", scale: 1.2, hpPct: 0.40, ac: 3, dmg: 4, move: 10, desc: "Apex bruiser: restore 40% Max HP, +3 AC, +4 Strike DMG, +10 ft Move." }
  ].map((f) => Object.assign(f, { token: `${TOKEN_DIR}${f.id}.png` }));
})(window);
