/* Shared gameplay tuning, progression, party and inventory limits. */
(function(g){"use strict";const O=g.OAKHAVEN ||= {};
    const DIFFICULTY = {
      enemyHpMult: 2.15,      // +115% Enemy HP across all encounters (encourages full party play)
      enemyAcBonus: 3,        // +3 Enemy AC base (+1 extra every 3 hero levels)
      enemyAtkBonus: 3,       // +3 Enemy Attack base (+1 extra every 2 hero levels)
      enemyDmgMult: 1.80,     // +80% Enemy Damage (+1 flat floor)
      skillDcBonus: 2,        // +2 DC on all Skill Checks (+1 every 3 hero levels)
      hazardDmgMult: 1.60,    // +60% Trap & Failed-Check damage
      bossEnrageThreshold: 0.5 // Bosses (base HP >= 28) enrage below 50% HP (+2 DMG, +1 ATK)
    };

    const DIFFICULTY_MODES = {
      adventurer: {
        id: "adventurer", label: "Adventure", icon: "🛡️", short: "Story Pace",
        hpMult: 0.80, acMod: -1, atkMod: -1, dmgMult: 0.80, bossCd: 4, rewardMult: 0.85,
        desc: "Story mode up to level 99. The world matches your level without changing tiers. Foes have -20% HP/DMG and slower specials (85% XP & Gold)."
      },
      veteran: {
        id: "veteran", label: "Standard", icon: "⚔️", short: "Balanced",
        hpMult: 1.00, acMod: 0, atkMod: 0, dmgMult: 1.00, bossCd: 3, rewardMult: 1.00,
        desc: "Reach level 20 for optional Game Plus. Standard enemy stats and Boss specials every 3 turns (100% XP & Gold)."
      },
      tactician: {
        id: "tactician", label: "Tactician", icon: "🔥", short: "Hard +30%",
        hpMult: 1.35, acMod: 1, atkMod: 2, dmgMult: 1.25, bossCd: 2, rewardMult: 1.30,
        desc: "Harder tactical combat! Foes gain +35% HP, +25% DMG, +2 ATK, +1 AC & faster Boss specials (+30% XP & Gold)."
      },
      nightmare: {
        id: "nightmare", label: "Nightmare", icon: "💀", short: "Brutal +65%",
        hpMult: 1.75, acMod: 2, atkMod: 3, dmgMult: 1.55, bossCd: 2, rewardMult: 1.65,
        desc: "Brutal gauntlet! Foes gain +75% HP, +55% DMG, +3 ATK, +2 AC & lethal Boss specials (+65% XP & Gold)."
      }
    };

    const CHALLENGE_MODIFIERS = [
      { id: "blood_moon", name: "Blood Moon", icon: "🩸", hpMult: 1.35, dmgMult: 1.20, rewardBonus: 0.35, desc: "+35% Enemy HP & +20% DMG → +35% XP & Gold" },
      { id: "armored_elites", name: "Armored Elites", icon: "🛡️", acMod: 2, atkMod: 1, rewardBonus: 0.25, desc: "+2 Enemy AC & +1 ATK → +25% XP & Gold" },
      { id: "iron_will", name: "Iron Will", icon: "🚫", noPotions: true, rewardBonus: 0.30, desc: "No Healing Potions in combat → +30% XP & Gold" },
      { id: "horde_ambush", name: "Horde Ambush", icon: "💀", extraMinions: 1, rewardBonus: 0.30, desc: "+1 Extra Minion per encounter → +30% XP & Gold" },
      { id: "relentless_foes", name: "Relentless Foes", icon: "⚡", bossCdMod: -1, atkMod: 1, rewardBonus: 0.25, desc: "Faster Boss Specials (-1t CD) & +1 ATK → +25% XP & Gold" },
      { id: "glass_cannon", name: "Glass Cannon", icon: "🔥", dmgMult: 1.35, heroDmgMult: 1.35, rewardBonus: 0.25, desc: "Hero & Foes both deal +35% DMG → +25% XP & Gold" },
      { id: "titan_ward", name: "Titan's Ward", icon: "🗿", hpMult: 1.50, acMod: 1, rewardBonus: 0.30, desc: "+50% Enemy HP & +1 AC → +30% XP & Gold" }
    ];


const GUILD_STAT_UPGRADE_COSTS = [500, 1000, 1500];
const GUILD_SKILL_COST = 500;
const GUILD_MAX_SKILLS = 3;
const GUILD_SPELL_COST = 500;
const GUILD_MAX_SPELLS = 2;
const MAX_PREPARED_SPELLS = 4;
const GUILD_MAX_ABILITIES = 3;
const MAX_PREPARED_ABILITIES = 4;
const MAX_HERO_LEVEL = 20;
const MAX_MAT_STACK = 20;
const SKILL_CHECKS_PER_TRIP = 2;
const EQUIP_COMPARE_SLOTS = ["weapon", "ranged", "armor", "offhand", "accessory", "cloak"];
const MAX_COMPANIONS = 5;
const SHARED_POUCH_SLOTS = 5;
const COMPANION_INV_SLOTS = 20;
const UPKEEP_PER_COMPANION = 50;
const BRAM_TIP_COST = 10;
const GUILD_SPELL_COST_COMP = 90;
const GUILD_SKILL_COST_COMP = 85;
const GUILD_STAT_COST_COMP = 160;
const TEMPLE_HEAL_COST_COMP = 20;
O.GameRules={DIFFICULTY,DIFFICULTY_MODES,CHALLENGE_MODIFIERS,GUILD_STAT_UPGRADE_COSTS,GUILD_SKILL_COST,GUILD_MAX_SKILLS,GUILD_SPELL_COST,GUILD_MAX_SPELLS,MAX_PREPARED_SPELLS,GUILD_MAX_ABILITIES,MAX_PREPARED_ABILITIES,MAX_HERO_LEVEL,MAX_MAT_STACK,SKILL_CHECKS_PER_TRIP,EQUIP_COMPARE_SLOTS,MAX_COMPANIONS,SHARED_POUCH_SLOTS,COMPANION_INV_SLOTS,UPKEEP_PER_COMPANION,BRAM_TIP_COST,GUILD_SPELL_COST_COMP,GUILD_SKILL_COST_COMP,GUILD_STAT_COST_COMP,TEMPLE_HEAL_COST_COMP};
})(window);
