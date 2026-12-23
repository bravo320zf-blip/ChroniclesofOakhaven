// Wild Shape: authored trade-offs and temporary skills. HP scales without a free heal.
(function(g){"use strict";g.OAKHAVEN ||= {};g.OAKHAVEN.WILD_SHAPE_FORMS=[
  {
    "id": "raven",
    "name": "Raven",
    "icon": "🐦",
    "size": "Tiny",
    "scale": 0.7,
    "token": "images/tokens/wildshape/raven.png",
    "hpScale": 0.3,
    "ac": 0,
    "dmg": -2,
    "move": 20,
    "skills": [
      "Perception",
      "Tracking"
    ],
    "multipliers": {
      "Perception": 1.5,
      "Tracking": 2
    },
    "auto": [],
    "penalties": {
      "Athletics": -4
    },
    "vision": 5,
    "role": "Trail scout",
    "desc": "Trail scout. 30% normal Max HP; +0 AC, -2 strike damage, +20 ft move. Gains Perception, Tracking. Perception ×1.5, Tracking ×2; 5 tile detection; Athletics -4."
  },
  {
    "id": "spider",
    "name": "Giant Spider",
    "icon": "🕷️",
    "size": "Tiny",
    "scale": 0.75,
    "token": "images/tokens/wildshape/spider.png",
    "hpScale": 0.35,
    "ac": 1,
    "dmg": 0,
    "move": 10,
    "skills": [
      "Stealth",
      "Athletics"
    ],
    "multipliers": {
      "Stealth": 2,
      "Athletics": 1.5
    },
    "auto": [],
    "penalties": {
      "Intimidation": -2
    },
    "vision": 4,
    "role": "Infiltrator",
    "desc": "Infiltrator. 35% normal Max HP; +1 AC, +0 strike damage, +10 ft move. Gains Stealth, Athletics. Stealth ×2, Athletics ×1.5; Intimidation -2."
  },
  {
    "id": "fox",
    "name": "Fox",
    "icon": "🦊",
    "size": "Small",
    "scale": 0.85,
    "token": "images/tokens/wildshape/fox.png",
    "hpScale": 0.5,
    "ac": 1,
    "dmg": -1,
    "move": 15,
    "skills": [
      "Stealth",
      "Survival"
    ],
    "multipliers": {
      "Stealth": 2,
      "Survival": 1.5
    },
    "auto": [],
    "penalties": {
      "Athletics": -3
    },
    "vision": 4,
    "role": "Evasive forager",
    "desc": "Evasive forager. 50% normal Max HP; +1 AC, -1 strike damage, +15 ft move. Gains Stealth, Survival. Stealth ×2, Survival ×1.5; Athletics -3."
  },
  {
    "id": "badger",
    "name": "Badger",
    "icon": "🦡",
    "size": "Small",
    "scale": 0.9,
    "token": "images/tokens/wildshape/badger.png",
    "hpScale": 0.75,
    "ac": 2,
    "dmg": 1,
    "move": -5,
    "skills": [
      "Athletics",
      "Survival"
    ],
    "multipliers": {
      "Athletics": 2,
      "Survival": 1.5
    },
    "auto": [],
    "penalties": {
      "Stealth": -2
    },
    "vision": 4,
    "role": "Digger and obstacle specialist",
    "desc": "Digger and obstacle specialist. 75% normal Max HP; +2 AC, +1 strike damage, -5 ft move. Gains Athletics, Survival. Athletics ×2, Survival ×1.5; Stealth -2."
  },
  {
    "id": "wolf",
    "name": "Wolf",
    "icon": "🐺",
    "size": "Medium",
    "scale": 1,
    "token": "images/tokens/wildshape/wolf.png",
    "hpScale": 0.85,
    "ac": 1,
    "dmg": 2,
    "move": 10,
    "skills": [
      "Tracking",
      "Survival"
    ],
    "multipliers": {
      "Tracking": 2,
      "Survival": 1.5
    },
    "auto": [],
    "penalties": {},
    "vision": 4,
    "role": "Trail hound",
    "desc": "Trail hound. 85% normal Max HP; +1 AC, +2 strike damage, +10 ft move. Gains Tracking, Survival. Tracking ×2, Survival ×1.5."
  },
  {
    "id": "panther",
    "name": "Panther",
    "icon": "🐆",
    "size": "Medium",
    "scale": 1,
    "token": "images/tokens/wildshape/panther.png",
    "hpScale": 0.75,
    "ac": 0,
    "dmg": 4,
    "move": 15,
    "skills": [
      "Stealth",
      "Tracking"
    ],
    "multipliers": {
      "Stealth": 2,
      "Tracking": 1.5
    },
    "auto": [],
    "penalties": {},
    "vision": 4,
    "role": "Ambush hunter",
    "desc": "Ambush hunter. 75% normal Max HP; +0 AC, +4 strike damage, +15 ft move. Gains Stealth, Tracking. Stealth ×2, Tracking ×1.5."
  },
  {
    "id": "boar",
    "name": "Boar",
    "icon": "🐗",
    "size": "Medium",
    "scale": 1.05,
    "token": "images/tokens/wildshape/boar.png",
    "hpScale": 1.1,
    "ac": 2,
    "dmg": 3,
    "move": 0,
    "skills": [
      "Survival",
      "Herbalism"
    ],
    "multipliers": {
      "Survival": 2,
      "Herbalism": 1.5
    },
    "auto": [],
    "penalties": {
      "Stealth": -4
    },
    "vision": 4,
    "role": "Hardy forager",
    "desc": "Hardy forager. 110% normal Max HP; +2 AC, +3 strike damage, +0 ft move. Gains Survival, Herbalism. Survival ×2, Herbalism ×1.5; Stealth -4."
  },
  {
    "id": "viper",
    "name": "Viper",
    "icon": "🐍",
    "size": "Tiny",
    "scale": 0.7,
    "token": "images/tokens/wildshape/viper.png",
    "hpScale": 0.25,
    "ac": 1,
    "dmg": 1,
    "move": 0,
    "skills": [
      "Stealth",
      "Herbalism"
    ],
    "multipliers": {
      "Stealth": 2,
      "Herbalism": 2
    },
    "auto": [],
    "penalties": {
      "Athletics": -4
    },
    "vision": 4,
    "role": "Venom and herb specialist",
    "desc": "Venom and herb specialist. 25% normal Max HP; +1 AC, +1 strike damage, +0 ft move. Gains Stealth, Herbalism. Stealth ×2, Herbalism ×2; Athletics -4."
  },
  {
    "id": "bat",
    "name": "Giant Bat",
    "icon": "🦇",
    "size": "Tiny",
    "scale": 0.75,
    "token": "images/tokens/wildshape/bat.png",
    "hpScale": 0.3,
    "ac": 2,
    "dmg": -2,
    "move": 15,
    "skills": [
      "Perception",
      "Survival"
    ],
    "multipliers": {
      "Perception": 2,
      "Survival": 1.5
    },
    "auto": [],
    "penalties": {
      "Tracking": -3
    },
    "vision": 6,
    "role": "Darkness scout",
    "desc": "Darkness scout. 30% normal Max HP; +2 AC, -2 strike damage, +15 ft move. Gains Perception, Survival. Perception ×2, Survival ×1.5; 6 tile detection; Tracking -3."
  },
  {
    "id": "hawk",
    "name": "Hawk",
    "icon": "🦅",
    "size": "Small",
    "scale": 0.85,
    "token": "images/tokens/wildshape/hawk.png",
    "hpScale": 0.4,
    "ac": 0,
    "dmg": 1,
    "move": 20,
    "skills": [
      "Perception",
      "Tracking"
    ],
    "multipliers": {
      "Perception": 2,
      "Tracking": 1.5
    },
    "auto": [],
    "penalties": {
      "Stealth": -2
    },
    "vision": 6,
    "role": "Long-range lookout",
    "desc": "Long-range lookout. 40% normal Max HP; +0 AC, +1 strike damage, +20 ft move. Gains Perception, Tracking. Perception ×2, Tracking ×1.5; 6 tile detection; Stealth -2."
  },
  {
    "id": "stag",
    "name": "Stag",
    "icon": "🦌",
    "size": "Medium",
    "scale": 1.05,
    "token": "images/tokens/wildshape/stag.png",
    "hpScale": 0.9,
    "ac": 0,
    "dmg": 1,
    "move": 20,
    "skills": [
      "Tracking",
      "Survival"
    ],
    "multipliers": {
      "Tracking": 1.5,
      "Survival": 2
    },
    "auto": [],
    "penalties": {
      "Stealth": -2,
      "Intimidation": -2
    },
    "vision": 4,
    "role": "Wilderness navigator",
    "desc": "Wilderness navigator. 90% normal Max HP; +0 AC, +1 strike damage, +20 ft move. Gains Tracking, Survival. Tracking ×1.5, Survival ×2; Stealth -2, Intimidation -2."
  },
  {
    "id": "lion",
    "name": "Lion",
    "icon": "🦁",
    "size": "Large",
    "scale": 1.15,
    "token": "images/tokens/wildshape/lion.png",
    "hpScale": 1.15,
    "ac": 1,
    "dmg": 5,
    "move": 5,
    "skills": [
      "Intimidation",
      "Tracking"
    ],
    "multipliers": {
      "Intimidation": 2,
      "Tracking": 1.5
    },
    "auto": [],
    "penalties": {
      "Stealth": -3
    },
    "vision": 4,
    "role": "Fierce predator",
    "desc": "Fierce predator. 115% normal Max HP; +1 AC, +5 strike damage, +5 ft move. Gains Intimidation, Tracking. Intimidation ×2, Tracking ×1.5; Stealth -3."
  },
  {
    "id": "crocodile",
    "name": "Crocodile",
    "icon": "🐊",
    "size": "Large",
    "scale": 1.2,
    "token": "images/tokens/wildshape/crocodile.png",
    "hpScale": 1.15,
    "ac": 3,
    "dmg": 4,
    "move": -10,
    "skills": [
      "Athletics",
      "Stealth"
    ],
    "multipliers": {
      "Athletics": 2,
      "Stealth": 1.5
    },
    "auto": [],
    "penalties": {
      "Tracking": -3
    },
    "vision": 4,
    "role": "Water and obstacle specialist",
    "desc": "Water and obstacle specialist. 115% normal Max HP; +3 AC, +4 strike damage, -10 ft move. Gains Athletics, Stealth. Athletics ×2, Stealth ×1.5; Tracking -3."
  },
  {
    "id": "giant_eagle",
    "name": "Giant Eagle",
    "icon": "🦅",
    "size": "Large",
    "scale": 1.2,
    "token": "images/tokens/wildshape/giant_eagle.png",
    "hpScale": 0.85,
    "ac": 0,
    "dmg": 3,
    "move": 20,
    "skills": [
      "Perception",
      "Athletics"
    ],
    "multipliers": {
      "Perception": 1.5,
      "Athletics": 1.5
    },
    "auto": [],
    "penalties": {
      "Stealth": -4
    },
    "vision": 6,
    "role": "Mobile lookout",
    "desc": "Mobile lookout. 85% normal Max HP; +0 AC, +3 strike damage, +20 ft move. Gains Perception, Athletics. Perception ×1.5, Athletics ×1.5; 6 tile detection; Stealth -4."
  },
  {
    "id": "dire_wolf",
    "name": "Dire Wolf",
    "icon": "🐺",
    "size": "Large",
    "scale": 1.15,
    "token": "images/tokens/wildshape/dire_wolf.png",
    "hpScale": 1.1,
    "ac": 2,
    "dmg": 3,
    "move": 10,
    "skills": [
      "Tracking",
      "Intimidation"
    ],
    "multipliers": {
      "Tracking": 1.5,
      "Intimidation": 2
    },
    "auto": [],
    "penalties": {
      "Stealth": -3
    },
    "vision": 4,
    "role": "Pack guardian",
    "desc": "Pack guardian. 110% normal Max HP; +2 AC, +3 strike damage, +10 ft move. Gains Tracking, Intimidation. Tracking ×1.5, Intimidation ×2; Stealth -3."
  },
  {
    "id": "bear",
    "name": "Brown Bear",
    "icon": "🐻",
    "size": "Large",
    "scale": 1.2,
    "token": "images/tokens/wildshape/bear.png",
    "hpScale": 1.3,
    "ac": 3,
    "dmg": 4,
    "move": -5,
    "skills": [
      "Athletics",
      "Intimidation"
    ],
    "multipliers": {
      "Athletics": 2,
      "Intimidation": 1.5
    },
    "auto": [],
    "penalties": {
      "Stealth": -5
    },
    "vision": 4,
    "role": "Heavy guardian",
    "desc": "Heavy guardian. 130% normal Max HP; +3 AC, +4 strike damage, -5 ft move. Gains Athletics, Intimidation. Athletics ×2, Intimidation ×1.5; Stealth -5."
  },
  {
    "id": "owl",
    "name": "Owl",
    "icon": "🦉",
    "size": "Tiny",
    "scale": 0.75,
    "token": "images/tokens/wildshape/owl.svg",
    "hpScale": 0.25,
    "ac": 0,
    "dmg": -2,
    "move": 15,
    "skills": [
      "Perception",
      "Stealth"
    ],
    "multipliers": {
      "Perception": 2
    },
    "auto": [
      "Stealth"
    ],
    "penalties": {
      "Athletics": -4
    },
    "vision": 8,
    "role": "Silent night scout",
    "desc": "Silent night scout. 25% normal Max HP; +0 AC, -2 strike damage, +15 ft move. Gains Perception, Stealth. Perception ×2; Stealth auto-pass; 8 tile detection; Athletics -4."
  }
];
})(window);
