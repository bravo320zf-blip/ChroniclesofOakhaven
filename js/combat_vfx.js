/* ============================================================
   COMBAT TARGETING, RANGE CLASSIFICATION & CANVAS 2D VFX ENGINE
   Provides:
     1. Unified strict Melee vs. Ranged / AoE / Self targeting rules
        across all spells, class abilities, subclass abilities, gear
        abilities, and combat items.
     2. Compositional multi-stage Canvas 2D animations (projectiles,
        glob arcs, jagged lightning, radiant sky pillars, multi-slashes,
        siphon orbs, buffs/auras, persistent animated ground hazards).
   ============================================================ */
(function () {
  window.OAKHAVEN = window.OAKHAVEN || {};

  const TILE = 80;

  // Deterministic string hash for repeatable per-ability visual flair
  function hashName(str) {
    let h = 2166136261;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function hexToRgba(hex, a) {
    if (!hex || hex[0] !== "#") return `rgba(250, 204, 21, ${a})`;
    let c = hex.slice(1);
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    const n = parseInt(c, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  // 18 Distinct Elemental & Thematic Color Palettes
  const PALETTES = {
    oil:       { primary: "#eab308", secondary: "#facc15", glow: "#fef08a", dark: "#854d0e", smoke: "#fde68a" },
    fire:      { primary: "#f97316", secondary: "#ef4444", glow: "#fde047", dark: "#7c2d12", smoke: "#fb923c" },
    frost:     { primary: "#38bdf8", secondary: "#0284c7", glow: "#e0f2fe", dark: "#0c4a6e", smoke: "#bae6fd" },
    lightning: { primary: "#facc15", secondary: "#38bdf8", glow: "#fef9c3", dark: "#1e3a8a", smoke: "#93c5fd" },
    thunder:   { primary: "#60a5fa", secondary: "#818cf8", glow: "#e0e7ff", dark: "#1e1b4b", smoke: "#c7d2fe" },
    acid:      { primary: "#84cc16", secondary: "#4d7c0f", glow: "#ecfccb", dark: "#365314", smoke: "#bef264" },
    poison:    { primary: "#22c55e", secondary: "#15803d", glow: "#bbf7d0", dark: "#14532d", smoke: "#86efac" },
    necrotic:  { primary: "#a855f7", secondary: "#4c1d95", glow: "#e9d5ff", dark: "#1e1b4b", smoke: "#c084fc" },
    shadow:    { primary: "#7e22ce", secondary: "#312e81", glow: "#d8b4fe", dark: "#0f172a", smoke: "#6b21a8" },
    radiant:   { primary: "#fbbf24", secondary: "#f59e0b", glow: "#fef9c3", dark: "#92400e", smoke: "#fde68a" },
    arcane:    { primary: "#38bdf8", secondary: "#8b5cf6", glow: "#e0f2fe", dark: "#312e81", smoke: "#c4b5fd" },
    force:     { primary: "#6366f1", secondary: "#ec4899", glow: "#e0e7ff", dark: "#312e81", smoke: "#a5b4fc" },
    psychic:   { primary: "#ec4899", secondary: "#a855f7", glow: "#fce7f3", dark: "#701a75", smoke: "#f9a8d4" },
    nature:    { primary: "#10b981", secondary: "#65a30d", glow: "#d1fae5", dark: "#064e3b", smoke: "#6ee7b7" },
    blood:     { primary: "#dc2626", secondary: "#881337", glow: "#fecaca", dark: "#450a0a", smoke: "#f87171" },
    steel:     { primary: "#cbd5e1", secondary: "#f8fafc", glow: "#ffffff", dark: "#475569", smoke: "#94a3b8" },
    gravity:   { primary: "#4f46e5", secondary: "#1e1b4b", glow: "#c7d2fe", dark: "#090d16", smoke: "#818cf8" },
    chronal:   { primary: "#2dd4bf", secondary: "#f59e0b", glow: "#ccfbf1", dark: "#134e4a", smoke: "#99f6e4" },
    heal:      { primary: "#34d399", secondary: "#10b981", glow: "#d1fae5", dark: "#064e3b", smoke: "#6ee7b7" }
  };

  // Keyword regexes for strict Melee vs. Ranged targeting classification
  const RANGED_OVERRIDE_RE = /\b(arrow|bolt|beam|ray|orb|missile|dart|spear|javelin|throw|hurl|launch|shoot|shot|blast|cone|wave|storm|rain|cloud|meteor|ball|lance|burst|nova|spray|spit|breath|telekinesis|telekinetic|distant|flying|phantom|spectral|dancing|spiritual|blade barrier|shadowstep|bolt of|firebolt|snipe|volley|barrage|projectile|gaze|shriek|wail|howl|wand|staff|rod|scepter|horn|scroll|cannon|pistol|musket|boomerang|chakram|shuriken|counter-shot|blink-spear)\b/i;
  const STRICT_RANGED_RE = /\b(bow|longbow|shortbow|crossbow|arrow|bolt|quiver|sling|dart|javelin|hurl|throw|thrown|shoot|shot|snipe|volley|barrage|beam|ray|orb|blast|missile|projectile|breath|cone|wave|nova|storm|rain|meteor|fireball|gaze|shriek|wail|howl|wand|staff|rod|scepter|horn|scroll|cannon|pistol|musket|boomerang|chakram|shuriken|spit|spray|counter-shot|blink-spear|catapult|slingstone|firebolt)\b/i;
  const RANGED_WEAPON_RE = /\b(bow|crossbow|sling|staff|wand|rod|scepter|orb|dart|javelin|gun|pistol|musket|blowgun|chakram|boomerang)\b/i;
  const REACH_RE = /\b(whip|tendril|tentacle|chain|halberd|glaive|pike|lance|polearm|spear|trident|naginata|lash|lashing|reach|scythe)\b/i;
  const MELEE_TOUCH_RE = /\b(touch|grasp|smite|blade|bite|claw|fist|punch|slap|cleave|slash|melee|weapon|kiss|palm|maul|gore|rend|chomp|fang|talon|stomp|kick|garrote|stab|thrust|lunge|impale|shove|choke)\b/i;
  const MELEE_AB_RE = /\b(punch|haymaker|knuckle|cestus|gauntlet|fist|kick|palm|claw|bite|fang|maul|cleave|slash|hack|hew|chop|hatchet|axe|sword|blade|dagger|knife|rapier|scimitar|katana|mace|hammer|club|flail|morningstar|gore|bash|slam|crush|stomp|uppercut|stab|backstab|thrust|riposte|parry|pommel|whirlwind|flurry|melee|touch|grasp|smite|shove|tackle|grapple|headbutt|strike)\b/i;
  const AURA_SONG_RE = /\b(aura|revelry|hymn|song|chord|rally|symphony|chant)\b/i;
  const ALLY_ONLY_RE = /\b(ally aegis|blade of my brother|sacrificial healing|cure beast|heart to heart|other creature|target ally)\b/i;
  const SELF_ONLY_BUFF_RE = /\b(stone skin|blood armor|alchemical form|aspect of|arcane sight|battle mind|wild shape|detect traps|disguise|alter self|polymorph|mirror image|blink|blur|expeditious|feather fall|fly|gaseous|misty|shadow|stomach|compass|spoor|hound|tent|brew|concoction|mantra|resolve|abhorrent apparition|animate greater)\b/i;

  const CLASS_TARGETING = {
    rage:                      { mode: "self",   rangeFt: 0,  radiusSq: 0, needsLos: false },
    wild_shape:                { mode: "self",   rangeFt: 0,  radiusSq: 0, needsLos: false },
    arcane_surge:              { mode: "self",   rangeFt: 0,  radiusSq: 0, needsLos: false },
    metamagic_overcharge:      { mode: "self",   rangeFt: 0,  radiusSq: 0, needsLos: false },
    action_surge:              { mode: "self",   rangeFt: 0,  radiusSq: 0, needsLos: false },
    bardic_inspiration:        { mode: "self",   rangeFt: 0,  radiusSq: 0, needsLos: false },
    flurry_of_blows:           { mode: "melee",  rangeFt: 5,  radiusSq: 0, needsLos: false },
    divine_smite:              { mode: "melee",  rangeFt: 5,  radiusSq: 0, needsLos: false },
    assassinate:               { mode: "ranged", rangeFt: 30, radiusSq: 0, needsLos: false },
    hunters_mark:              { mode: "ranged", rangeFt: 60, radiusSq: 0, needsLos: true  },
    divine_intervention:       { mode: "ranged", rangeFt: 45, radiusSq: 0, needsLos: true  },
    eldritch_pact:             { mode: "ranged", rangeFt: 45, radiusSq: 0, needsLos: true  },
    arcane_divine_convergence: { mode: "ranged", rangeFt: 45, radiusSq: 0, needsLos: true  },
    grand_hex:                 { mode: "ranged", rangeFt: 45, radiusSq: 0, needsLos: true  }
  };

  function resolveHazardType(aoeCfg, sp) {
    const valid = new Set(["oil", "fire", "acid", "frost", "poison", "necrotic", "web", "gravity", "shadow", "psychic", "radiant", "swarm"]);
    if (typeof aoeCfg?.hazard === "string") {
      const low = aoeCfg.hazard.toLowerCase();
      if (low === "cold") return "frost";
      if (valid.has(low)) return low;
    }
    const hay = `${aoeCfg?.label || ""} ${sp?.name || ""} ${sp?.dmgType || ""} ${sp?.desc || ""}`.toLowerCase();
    if (/\b(oil|grease|pitch|tar|slick)\b/.test(hay)) return "oil";
    if (/\b(necrotic|blight|rot|grave|wailing|wither|miasma|undead)\b/.test(hay)) return "necrotic";
    if (/\b(acid|caustic|vitriol|corros)\b/.test(hay)) return "acid";
    if (/\b(gravity|crushing|heavy|crater|force well|vortex)\b/.test(hay)) return "gravity";
    if (/\b(swarm|animated object|blades|knives)\b/.test(hay)) return "swarm";
    if (/\b(web|snare|briar|entangle|root|vine|caltrop|bleating)\b/.test(hay)) return "web";
    if (/\b(frost|ice|cold|snow|blizzard|chill|sleet|permafrost)\b/.test(hay)) return "frost";
    if (/\b(poison|venom|spore|noxious|stinking|fume)\b/.test(hay)) return "poison";
    if (/\b(shadow|shade|darkness|black|night|umbral|void)\b/.test(hay)) return "shadow";
    if (/\b(psychic|babble|mind|madness|phantasm|hypnotic)\b/.test(hay)) return "psychic";
    if (/\b(radiant|sun|light|dawn|holy|sacred|glory|consecrated)\b/.test(hay)) return "radiant";
    if (/\b(fire|flame|blaze|burn|chariot|firebird|ember|lava|magma|pyre|boil|cinder|dragonfire)\b/.test(hay)) return "fire";
    const dt = (sp?.dmgType || "").toLowerCase();
    if (dt === "cold" || dt === "frost") return "frost";
    if (valid.has(dt)) return dt;
    return "fire";
  }

  function makeBadge(mode, rangeFt, allowSelf = true) {
    if (mode === "ally") return allowSelf ? `💚 Self/Ally ${rangeFt}ft` : `🤝 Ally Only ${rangeFt}ft`;
    if (mode === "self") return "🧘 Self";
    if (mode === "summon") return "🌀 Summon 10ft";
    if (mode === "teleport") return `✨ Teleport ${rangeFt}ft`;
    if (mode === "pbaoe") return `💥 Self AoE ${rangeFt}ft`;
    if (mode === "aoe") return `💥 AoE ${rangeFt}ft`;
    if (mode === "melee") return rangeFt >= 10 ? `⚔️ Reach ${rangeFt}ft` : `⚔️ Melee ${rangeFt}ft`;
    return `🎯 Range ${rangeFt}ft`;
  }

  function inferTargetMeta(res) {
    if (res.targetScope && res.targetLabel) {
      return { targetScope: res.targetScope, targetLabel: res.targetLabel };
    }
    if (res.mode === "ally") {
      return res.allowSelf
        ? { targetScope: "self_or_ally", targetLabel: "💚 Self or Ally" }
        : { targetScope: "ally_only", targetLabel: "🤝 Ally Only" };
    }
    if (res.mode === "aoe") return { targetScope: "aoe", targetLabel: "💥 AoE" };
    if (res.mode === "pbaoe") return { targetScope: "self_aoe", targetLabel: "💥 Self AoE" };
    if (res.mode === "summon") return { targetScope: "summon", targetLabel: "🌀 Summon" };
    if (res.mode === "teleport") return { targetScope: "self", targetLabel: "✨ Self (Teleport)" };
    if (res.mode === "self") return { targetScope: "self", targetLabel: "🧘 Self" };
    return { targetScope: "enemy", targetLabel: "🎯 Enemy" };
  }

  function finalizeTargeting(res) {
    const allowSelf = res.allowSelf !== undefined ? !!res.allowSelf : (res.mode === "self" || res.mode === "pbaoe" || res.mode === "teleport");
    const meta = inferTargetMeta(res);
    return {
      mode: res.mode,
      allowSelf,
      rangeFt: res.rangeFt || 0,
      radiusSq: res.radiusSq || 0,
      needsLos: !!res.needsLos,
      badge: res.badge || makeBadge(res.mode, res.rangeFt || 0, allowSelf),
      hazardType: res.hazardType || null,
      targetScope: meta.targetScope,
      targetLabel: meta.targetLabel
    };
  }

  function getTargeting(kind, obj = null, ctx = {}) {
    const wp = ctx?.weapon || {};
    const k = String(kind || "spell").toLowerCase();

    if (k === "strike") {
      if (wp.mode === "ranged") {
        return finalizeTargeting({ mode: "ranged", rangeFt: wp.rangeFt || 60, needsLos: true });
      }
      const reach = wp.meleeReach || 5;
      return finalizeTargeting({ mode: "melee", rangeFt: reach, needsLos: false });
    }
    if (k === "ranged") {
      return finalizeTargeting({ mode: "ranged", rangeFt: wp.mode === "ranged" ? (wp.rangeFt || 60) : 45, needsLos: true });
    }
    if (k === "bomb") {
      return finalizeTargeting({ mode: "ranged", rangeFt: 30, needsLos: true });
    }
    if (k === "torch") {
      return finalizeTargeting({ mode: "ranged", rangeFt: 25, needsLos: true });
    }
    if (k === "potion") {
      return finalizeTargeting({ mode: "self", rangeFt: 0 });
    }

    if (!obj) return finalizeTargeting({ mode: "self", rangeFt: 0 });

    if (k === "class") {
      const mapped = CLASS_TARGETING[obj.id];
      if (mapped) {
        const rangeFt = obj.id === "divine_smite" ? (wp.meleeReach || 5) : mapped.rangeFt;
        return finalizeTargeting({ ...mapped, rangeFt });
      }
      return finalizeTargeting({ mode: "self", rangeFt: 0 });
    }

    if (k === "ability") {
      if (obj.teleportFt) {
        return finalizeTargeting({ mode: "teleport", rangeFt: obj.teleportFt, radiusSq: obj.aoe?.radiusSq || 1, targetScope: "self", targetLabel: "🦘 Leap", badge: `🦘 Leap ${obj.teleportFt}ft` });
      }
      if (obj.chargeToTarget) {
        const rFt = obj.rangeFt || 25;
        return finalizeTargeting({ mode: "ranged", rangeFt: rFt, needsLos: false, targetScope: "enemy", targetLabel: "💨 Charge", badge: `💨 Charge ${rFt}ft` });
      }
      if (obj.swapWithTarget) {
        const rFt = obj.rangeFt || 30;
        return finalizeTargeting({ mode: "ranged", rangeFt: rFt, needsLos: false, targetScope: "enemy", targetLabel: "🔄 Swap", badge: `🔄 Swap ${rFt}ft` });
      }
      if (obj.aoe) {
        const rSq = obj.aoe.radiusSq || 1;
        const haz = resolveHazardType(obj.aoe, obj);
        if (obj.aoe.selfCentered) {
          return finalizeTargeting({ mode: "pbaoe", rangeFt: rSq * 5, radiusSq: rSq, hazardType: haz, targetScope: "self_aoe", targetLabel: "💥 Self AoE" });
        }
        return finalizeTargeting({ mode: "aoe", rangeFt: obj.rangeFt || 30, radiusSq: rSq, needsLos: false, hazardType: haz, targetScope: "aoe", targetLabel: "💥 AoE" });
      }
      const offensive = !!(obj.dmgDice || obj.dmgBase || obj.multiStrike || obj.guaranteedCrit || obj.stunTurns || obj.rootTurns || obj.chillTurns || obj.dot || obj.pushFt || obj.pullFt || obj.armorShred || obj.markVuln || (obj.tauntTurns && !obj.partyBuff) || obj.chainTargets);
      if (!offensive) {
        if (obj.partyBuff) {
          return finalizeTargeting({ mode: "self", rangeFt: 0, targetScope: "self", targetLabel: "🛡️ Party Aura" });
        }
        const hasHeal = !!(obj.healDice || obj.healBase);
        const hasWard = !!(obj.shieldTurns || obj.evadeTurns);
        if (obj.targetScope === "self_or_ally" || (obj.rangeFt && (hasHeal || hasWard))) {
          return finalizeTargeting({ mode: "ally", allowSelf: true, rangeFt: obj.rangeFt || 30, targetScope: "self_or_ally", targetLabel: "💚 Self or Ally" });
        }
        return finalizeTargeting({ mode: "self", allowSelf: true, rangeFt: 0, targetScope: "self", targetLabel: "🧘 Self" });
      }
      const rFt = obj.rangeFt || 5;
      if (rFt <= 10) {
        return finalizeTargeting({ mode: "melee", rangeFt: rFt, needsLos: false });
      }
      return finalizeTargeting({ mode: "ranged", rangeFt: rFt, needsLos: true });
    }

    if (k === "spell") {
      if (obj.summonKey) {
        return finalizeTargeting({ mode: "summon", rangeFt: 10 });
      }
      if (obj.teleportFt) {
        return finalizeTargeting({ mode: "teleport", rangeFt: obj.teleportFt, targetScope: "self", targetLabel: "✨ Self (Teleport)" });
      }
      if (obj.aoe) {
        const rSq = obj.aoe.radiusSq || (obj.aoe.radiusFt ? Math.max(1, Math.min(3, Math.round(obj.aoe.radiusFt / 5))) : (obj.aoe.selfCentered ? 2 : 1));
        const haz = resolveHazardType(obj.aoe, obj);
        if (obj.aoe.selfCentered) {
          return finalizeTargeting({ mode: "pbaoe", rangeFt: rSq * 5, radiusSq: rSq, hazardType: haz, targetScope: "self_aoe", targetLabel: "💥 Self AoE" });
        }
        return finalizeTargeting({ mode: "aoe", rangeFt: obj.rangeFt || 35, radiusSq: rSq, needsLos: false, hazardType: haz, targetScope: "aoe", targetLabel: "💥 AoE" });
      }
      const offensive = !!(obj.dmgDice || obj.dmgBase || obj.chillTurns || obj.rootTurns || obj.stunTurns || obj.dot || obj.pushFt || obj.pullFt);
      if (!offensive) {
        const txt = `${obj.name || ""} ${obj.desc || ""}`;
        if (obj.targetScope === "ally_only" || ALLY_ONLY_RE.test(txt)) {
          return finalizeTargeting({ mode: "ally", allowSelf: false, rangeFt: obj.rangeFt || 30, targetScope: "ally_only", targetLabel: "🤝 Ally Only" });
        }
        const hasHeal = !!(obj.healDice || obj.healBase);
        const hasSupportWard = !!(obj.shieldTurns || obj.evadeTurns);
        if (obj.targetScope === "self_or_ally" || hasHeal || (hasSupportWard && !SELF_ONLY_BUFF_RE.test(txt))) {
          return finalizeTargeting({ mode: "ally", allowSelf: true, rangeFt: obj.rangeFt || 30, targetScope: "self_or_ally", targetLabel: "💚 Self or Ally" });
        }
        return finalizeTargeting({ mode: "self", allowSelf: true, rangeFt: 0, targetScope: "self", targetLabel: "🧘 Self" });
      }
      if (obj.rangeFt && obj.rangeFt <= 10) {
        return finalizeTargeting({ mode: "melee", rangeFt: obj.rangeFt, needsLos: false });
      }
      if ((obj.name || "").toLowerCase() === "shadowstep") {
        return finalizeTargeting({ mode: "ranged", rangeFt: 25, needsLos: false });
      }
      const txt = `${obj.name || ""} ${obj.desc || ""}`;
      if ((obj.dmgStat === "might" || MELEE_TOUCH_RE.test(txt)) && !RANGED_OVERRIDE_RE.test(txt)) {
        const reach = REACH_RE.test(txt) ? 10 : 5;
        return finalizeTargeting({ mode: "melee", rangeFt: reach, needsLos: false });
      }
      return finalizeTargeting({ mode: "ranged", rangeFt: obj.rangeFt || 45, needsLos: true });
    }

    // Subclass & Equipment-Granted Abilities
    const hasAttack = !!(obj.dmgDice || obj.dmgBase || obj.multiStrike || obj.guaranteedCrit || obj.stunTurns || obj.chillTurns || obj.rootTurns || obj.dot || obj.pushFt || obj.pullFt || obj.armorShred);
    if ((obj.summon || obj.summonKey) && !obj.aoe && !hasAttack) {
      return finalizeTargeting({ mode: "summon", rangeFt: 10 });
    }
    if (obj.teleportFt) {
      return finalizeTargeting({ mode: "teleport", rangeFt: obj.teleportFt, radiusSq: obj.aoe?.radiusSq || 1, targetScope: "self", targetLabel: "✨ Self (Teleport)" });
    }
    if (obj.aoe) {
      const rSq = obj.aoe.radiusSq || 1;
      const haz = resolveHazardType(obj.aoe, obj);
      if (obj.aoe.selfCentered) {
        return finalizeTargeting({ mode: "pbaoe", rangeFt: rSq * 5, radiusSq: rSq, hazardType: haz, targetScope: "self_aoe", targetLabel: "💥 Self AoE" });
      }
      return finalizeTargeting({ mode: "aoe", rangeFt: obj.rangeFt || 35, radiusSq: rSq, hazardType: haz, targetScope: "aoe", targetLabel: "💥 AoE" });
    }
    const abOff = hasAttack;
    if (!abOff) {
      const txt = `${obj.name || ""} ${obj.desc || ""}`;
      if (obj.partyBuff && !obj.healDice && !obj.healBase) {
        return finalizeTargeting({ mode: "self", rangeFt: 0, targetScope: "self", targetLabel: "🛡️ Party Aura" });
      }
      if ((obj.healDice || obj.healBase) && !obj.partyBuff) {
        return finalizeTargeting({ mode: "ally", allowSelf: true, rangeFt: obj.rangeFt || 30, targetScope: "self_or_ally", targetLabel: "💚 Self or Ally" });
      }
      if ((obj.shieldTurns || obj.evadeTurns) && !obj.partyBuff && !obj.reflectTurns && !SELF_ONLY_BUFF_RE.test(txt)) {
        return finalizeTargeting({ mode: "ally", allowSelf: true, rangeFt: obj.rangeFt || 30, targetScope: "self_or_ally", targetLabel: "💚 Self or Ally" });
      }
      return finalizeTargeting({ mode: "self", rangeFt: 0 });
    }
    if (obj.rangeFt) {
      if (obj.rangeFt <= 10) return finalizeTargeting({ mode: "melee", rangeFt: obj.rangeFt, needsLos: false });
      return finalizeTargeting({ mode: "ranged", rangeFt: obj.rangeFt, needsLos: true });
    }

    const item = ctx?.item || null;
    const clsId = String(ctx?.classId || "").toLowerCase();
    const txt = `${item?.name || ""} ${obj.name || ""} ${obj.desc || ""}`.toLowerCase();
    const isRangedWeaponItem = item?.type === "weapon" && RANGED_WEAPON_RE.test(item.name || "");

    if (isRangedWeaponItem || STRICT_RANGED_RE.test(txt)) {
      let rFt = 45;
      if (/\b(bow|longbow|shortbow|crossbow|arrow|bolt|volley|snipe)\b/.test(txt)) rFt = 60;
      else if (/\b(throw|thrown|hurl|breath|shriek|blink-spear|spit|spray|cone|wave)\b/.test(txt)) rFt = 30;
      const needsLos = !/\b(shriek|wail|howl|blink-spear)\b/.test(txt);
      return finalizeTargeting({ mode: "ranged", rangeFt: rFt, needsLos });
    }
    if (REACH_RE.test(txt)) {
      return finalizeTargeting({ mode: "melee", rangeFt: 10, needsLos: false });
    }
    if (k === "subclass" && AURA_SONG_RE.test(txt)) {
      return finalizeTargeting({ mode: "ranged", rangeFt: 30, needsLos: false });
    }
    const meleeClass = clsId === "warrior" || clsId === "barbarian" || clsId === "monk" || clsId === "paladin";
    const rangerRangedCrit = clsId === "ranger" && !MELEE_AB_RE.test(txt) && item?.type !== "weapon";
    if (
      item?.type === "weapon" ||
      obj.multiStrike ||
      (obj.guaranteedCrit && !rangerRangedCrit) ||
      obj.dmgStat === "might" ||
      meleeClass ||
      (clsId === "rogue" && MELEE_AB_RE.test(txt)) ||
      (MELEE_AB_RE.test(txt) && !RANGED_OVERRIDE_RE.test(txt))
    ) {
      return finalizeTargeting({ mode: "melee", rangeFt: 5, needsLos: false });
    }
    return finalizeTargeting({ mode: "ranged", rangeFt: 35, needsLos: true });
  }

    const fmtDice = d => typeof d === "string" ? d : (d && d.count && d.sides ? `${d.count}d${d.sides}` : "");
    const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
    const targetClsMap = {
      self_or_ally: "bg-emerald-950/90 border-emerald-500/60 text-emerald-200",
      ally_only:    "bg-teal-950/90 border-teal-500/60 text-teal-200",
      self:         "bg-amber-950/90 border-amber-500/60 text-amber-200",
      enemy:        "bg-rose-950/90 border-rose-500/60 text-rose-200",
      aoe:          "bg-orange-950/90 border-orange-500/60 text-orange-200",
      self_aoe:     "bg-orange-950/90 border-amber-500/60 text-amber-200",
      summon:       "bg-purple-950/90 border-purple-500/60 text-purple-200"
    };

    function getSpellSummary(sp, ctx = {}) {
      if (!sp) return null;
      const tgt = getTargeting("spell", sp, ctx);
      const isBonus = sp.castingTime === "bonus" || (sp.castingTime !== "action" && !sp.dmgDice && !sp.dmgBase && !!(sp.shieldTurns || sp.evadeTurns));
      const actionLabel = isBonus ? "⚡ Bonus" : "Action";
      const rangeLabel = tgt.mode === "self"
        ? "Self"
        : (tgt.mode === "melee" ? `${tgt.rangeFt}ft Melee` : (tgt.mode === "pbaoe" ? `${tgt.rangeFt}ft Radius` : `${tgt.rangeFt}ft`));

      const formulaTags = [];
      const effectTags = [];

      if (sp.dmgDice || sp.dmgBase) {
        const dPart = sp.dmgDice ? fmtDice(sp.dmgDice) : `${sp.dmgBase}`;
        const bonusPart = (sp.dmgDice && (sp.dmgBonus || sp.dmgBase)) ? `+${(sp.dmgBonus || 0) + (sp.dmgBase || 0)}` : "";
        const statPart = sp.dmgStat ? `+${cap(sp.dmgStat)}` : "";
        const typePart = sp.dmgType ? ` ${cap(sp.dmgType)}` : "";
        formulaTags.push(`💥 ${dPart}${bonusPart}${statPart}${typePart}`);
      }
      if (sp.healDice || sp.healBase) {
        const hPart = sp.healDice ? fmtDice(sp.healDice) : `${sp.healBase}`;
        const bonusPart = (sp.healDice && (sp.healBonus || sp.healBase)) ? `+${(sp.healBonus || 0) + (sp.healBase || 0)}` : "";
        const statPart = sp.healStat ? `+${cap(sp.healStat)}` : "";
        formulaTags.push(`💚 Heal ${hPart}${bonusPart}${statPart}`);
      }

      if (sp.undeadDouble) effectTags.push("☀️ 2× Undead");
      if (sp.shieldTurns)  effectTags.push(`🛡️ +3 AC (${sp.shieldTurns}t)`);
      if (sp.evadeTurns)   effectTags.push(`🌑 Evade +2 AC (${sp.evadeTurns}t)`);
      if (sp.reflectTurns) effectTags.push(`🪩 Reflect 50% (${sp.reflectTurns}t)`);
      if (sp.dmgReduceTurns) effectTags.push(`🪨 -${sp.dmgReduceTurns.amt} Dmg Taken (${sp.dmgReduceTurns.turns}t)`);
      if (sp.armorShred)   effectTags.push(`🔨 -${sp.armorShred.ac} AC (${sp.armorShred.turns}t)`);
      if (sp.dot)          effectTags.push(`🔥 DoT ${sp.dot.dmg}/t (${sp.dot.turns}t)`);
      if (sp.chillTurns)   effectTags.push(`❄️ Chill -2 ATK (${sp.chillTurns}t)`);
      if (sp.rootTurns)    effectTags.push(`🧊 Root (${sp.rootTurns}t)`);
      if (sp.stunTurns)    effectTags.push(`⚡ Stun (${sp.stunTurns}t)`);
      if (sp.pushFt)       effectTags.push(`💨 Push ${sp.pushFt}ft`);
      if (sp.pullFt)       effectTags.push(`🪝 Pull ${sp.pullFt}ft`);
      if (sp.chainTargets) effectTags.push(`⚡ Chain +${sp.chainTargets} Foes`);
      if (sp.lifeDrainPct) effectTags.push(`🩸 Lifesteal ${Math.round(sp.lifeDrainPct * 100)}%`);
      if (sp.selfCleanse)  effectTags.push("✨ Cleanse DoTs");
      if (sp.grantMoveFt)  effectTags.push(`💨 +${sp.grantMoveFt}ft Move`);
      if (sp.selfBuffAtk)  effectTags.push(`⚔️ +${sp.selfBuffAtk.atk} ATK (${sp.selfBuffAtk.turns}t)`);
      if (sp.bonusVsStatus) effectTags.push("💥 Status Detonator");
      if (sp.aoe && sp.aoe.turns > 0) effectTags.push(`🌋 Zone (${sp.aoe.turns}t)`);
      if (sp.aoe && sp.aoe.difficult) effectTags.push("🪨 Difficult Terrain");
      if (sp.teleportFt)   effectTags.push(`✨ Teleport ${sp.teleportFt}ft`);
      if (sp.summonKey)    effectTags.push("🌀 Summon Ally");
      if (sp.ooc)          effectTags.push("🏕️ Out of Combat");
      if (sp.combat === false) effectTags.push("📖 Exploration");

      const durTurns = sp.shieldTurns || sp.evadeTurns || sp.reflectTurns || sp.dmgReduceTurns?.turns || sp.dot?.turns || sp.aoe?.turns || sp.chillTurns || sp.rootTurns || sp.stunTurns || 0;
      const durationLabel = durTurns > 0 ? `${durTurns}t` : "Instant";
      const schoolLabel = sp.school ? `${sp.school}${sp.spellLevel ? ` Lv.${sp.spellLevel}` : ""}` : "";
      const targetCls = targetClsMap[tgt.targetScope] || "bg-stone-900 border-stone-600 text-stone-200";
      const allBadges = [tgt.targetLabel, rangeLabel, actionLabel, ...formulaTags, ...effectTags];

      return {
        targeting: tgt,
        targetScope: tgt.targetScope,
        targetLabel: tgt.targetLabel,
        targetCls,
        rangeLabel,
        actionLabel,
        mp: sp.mp || 0,
        schoolLabel,
        formulaTags,
        effectTags,
        durationLabel,
        isOoc: !!sp.ooc,
        allBadges
      };
    }

    function getAbilitySummary(ab, ctx = {}) {
      if (!ab) return null;
      const tgt = getTargeting("ability", ab, ctx);
      const isBonus = ab.castingTime === "bonus";
      const actionLabel = isBonus ? "⚡ Bonus" : "Action";
      const rangeLabel = tgt.mode === "self"
        ? "Self"
        : (tgt.mode === "melee" ? `${tgt.rangeFt}ft Melee` : (tgt.mode === "pbaoe" ? `${tgt.rangeFt}ft Radius` : `${tgt.rangeFt}ft`));

      const formulaTags = [];
      const effectTags = [];
      if (ab.multiStrike) formulaTags.push(`⚔️ ${ab.multiStrike}× Strikes`);
      if (ab.dmgDice || ab.dmgBase) {
        const dPart = ab.dmgDice ? fmtDice(ab.dmgDice) : `${ab.dmgBase}`;
        const bonusPart = (ab.dmgDice && (ab.dmgBonus || ab.dmgBase)) ? `+${(ab.dmgBonus || 0) + (ab.dmgBase || 0)}` : "";
        const statPart = ab.dmgStat ? `+${cap(ab.dmgStat)}` : "";
        const typePart = ab.dmgType ? ` ${cap(ab.dmgType)}` : "";
        formulaTags.push(`💥 ${dPart}${bonusPart}${statPart}${typePart}`);
      }
      if (ab.healDice || ab.healBase) {
        const hPart = ab.healDice ? fmtDice(ab.healDice) : `${ab.healBase}`;
        const bonusPart = (ab.healDice && (ab.healBonus || ab.healBase)) ? `+${(ab.healBonus || 0) + (ab.healBase || 0)}` : "";
        const statPart = ab.healStat ? `+${cap(ab.healStat)}` : "";
        formulaTags.push(`💚 Heal ${hPart}${bonusPart}${statPart}`);
      }
      if (ab.stunTurns)           effectTags.push(`⚡ Stun (${ab.stunTurns}t)`);
      if (ab.rootTurns)           effectTags.push(`🧊 Root (${ab.rootTurns}t)`);
      if (ab.pushFt)              effectTags.push(`💨 Push ${ab.pushFt}ft`);
      if (ab.pullFt)              effectTags.push(`🪝 Pull ${ab.pullFt}ft`);
      if (ab.armorShred)          effectTags.push(`🔨 -${ab.armorShred.ac} AC (${ab.armorShred.turns}t)`);
      if (ab.markVuln)            effectTags.push(`🎯 +${Math.round(ab.markVuln.pct * 100)}% Dmg Taken (${ab.markVuln.turns}t)`);
      if (ab.counterStanceTurns)  effectTags.push(`🤺 Riposte (${ab.counterStanceTurns.turns}t)`);
      if (ab.dmgReduceTurns)      effectTags.push(`🛡️ -${ab.dmgReduceTurns.amt} Dmg Taken (${ab.dmgReduceTurns.turns}t)`);
      if (ab.reflectTurns)        effectTags.push(`🪩 Reflect 50% (${ab.reflectTurns}t)`);
      if (ab.shieldTurns)         effectTags.push(`🛡️ +3 AC (${ab.shieldTurns}t)`);
      if (ab.evadeTurns)          effectTags.push(`🌑 +2 AC Evade (${ab.evadeTurns}t)`);
      if (ab.tauntTurns)          effectTags.push(`🧲 Taunt (${ab.tauntTurns}t)`);
      if (ab.chainTargets)        effectTags.push(`↪️ Ricochet +${ab.chainTargets}`);
      if (ab.chargeToTarget)      effectTags.push("🐂 Charge");
      if (ab.swapWithTarget)      effectTags.push("🔄 Swap Pos");
      if (ab.teleportFt)          effectTags.push(`🦘 Vault ${ab.teleportFt}ft`);
      if (ab.freeDisengage)       effectTags.push("🦶 Free Disengage");
      if (ab.selfCleanse)         effectTags.push("✨ Cleanse DoTs");
      if (ab.cooldownResetOnKill) effectTags.push("⚡ Reset on Kill");
      if (ab.executeBonus)        effectTags.push("💀 2× Execute (<40%)");
      if (ab.guaranteedCrit)      effectTags.push("🎯 Guaranteed Crit");
      if (ab.nextAttackMods)      effectTags.push("⚡ Empower Next Hit");
      if (ab.bonusVsStatus)       effectTags.push("💥 Status Combo");
      if (ab.lifeDrainPct)        effectTags.push(`🩸 Drain ${Math.round(ab.lifeDrainPct * 100)}%`);
      if (ab.dot)                 effectTags.push(`🩸 DoT ${ab.dot.dmg}/t (${ab.dot.turns}t)`);
      if (ab.chillTurns)          effectTags.push(`❄️ -2 ATK (${ab.chillTurns}t)`);
      if (ab.partyBuff)           effectTags.push(`📣 Party Aura (${ab.partyBuff.turns || 3}t)`);
      if (ab.restoreMp)           effectTags.push(`🔷 +${ab.restoreMp} MP`);
      if (ab.empowerNextSpell)    effectTags.push("🔮 2× Next Spell");
      if (ab.grantMoveFt)         effectTags.push(`💨 +${ab.grantMoveFt}ft Move`);
      if (ab.aoe && ab.aoe.turns > 0) effectTags.push(`🌋 Zone (${ab.aoe.turns}t)`);

      const targetCls = targetClsMap[tgt.targetScope] || "bg-orange-950/90 border-orange-500/60 text-orange-200";
      const cd = ab.cooldown || 3;
      return {
        targeting: tgt,
        targetScope: tgt.targetScope,
        targetLabel: tgt.targetLabel,
        targetCls,
        rangeLabel,
        actionLabel,
        cooldown: cd,
        cooldownLabel: `⏳ ${cd}t CD`,
        archetype: ab.archetype || "Martial",
        formulaTags,
        effectTags
      };
    }

    function detectPaletteKey(obj, kind, targeting) {
    const name = String(obj?.name || "").toLowerCase();
    const desc = String(obj?.desc || "").toLowerCase();
    const dt = String(obj?.dmgType || "").toLowerCase();
    const hay = `${name} ${desc}`;

    if (targeting?.hazardType === "oil" || /\b(boiling oil|oil|grease|tar)\b/.test(hay)) return "oil";
    if (dt === "fire" || /\b(fire|flame|ember|inferno|burn|blaze|pyre|torch|bomb|lava|magma|solar)\b/.test(hay)) return "fire";
    if (dt === "frost" || dt === "cold" || /\b(frost|ice|glacial|snow|blizzard|freeze|winter|chill|sleet)\b/.test(hay)) return "frost";
    if (dt === "lightning" || /\b(lightning|shock|volt|storm|spark|tempest)\b/.test(hay)) return "lightning";
    if (dt === "thunder" || /\b(thunder|sonic|roar|shatter|boom|howl|shriek|wail|bell|gong)\b/.test(hay)) return "thunder";
    if (dt === "acid" || /\b(acid|caustic|vitriol|corros|slime|ooze)\b/.test(hay)) return "acid";
    if (dt === "poison" || /\b(poison|venom|toxic|viper|spore|plague|miasma)\b/.test(hay)) return "poison";
    if (dt === "necrotic" || /\b(necrotic|vampir|death|grave|wither|soul|lich|bone|undead|curse|hex|pact|rot)\b/.test(hay)) return "necrotic";
    if (dt === "shadow" || /\b(shadow|dark|night|void|umbral|assassin|veil|shade|obsidian)\b/.test(hay)) return "shadow";
    if (dt === "radiant" || /\b(radiant|sun|dawn|divine|holy|sacred|smite|angel|seraph|halo|light)\b/.test(hay)) return "radiant";
    if (dt === "psychic" || /\b(psychic|mind|mental|telepath|dream|babble|illusion|fear|bard|song|melody)\b/.test(hay)) return "psychic";
    if (dt === "nature" || /\b(thorn|bramble|vine|oak|root|briar|leaf|wild|bear|beast|wolf|forest|druid)\b/.test(hay)) return "nature";
    if (/\b(blood|crimson|bleed|rend|hemorrhage|sanguine)\b/.test(hay)) return "blood";
    if (/\b(gravity|voidwell|crush|singularity)\b/.test(hay)) return "gravity";
    if (/\b(chron|time|moment|temporal|haste|slow|stasis|clock|hour)\b/.test(hay)) return "chronal";
    if (dt === "force" || /\b(force|telekin|shockwave|ki|flurry|palm)\b/.test(hay)) return "force";
    if ((obj?.healDice || obj?.healBase || kind === "potion") && !(obj?.dmgDice || obj?.dmgBase)) return "heal";
    if (dt === "slashing" || dt === "piercing" || dt === "bludgeoning" || dt === "physical" || kind === "strike") return "steel";
    if (dt === "arcane") return "arcane";

    const sch = String(obj?.school || "").toLowerCase();
    if (sch === "necromancy") return "necrotic";
    if (sch === "evocation") return "fire";
    if (sch === "illusion") return "shadow";
    if (sch === "enchantment") return "psychic";
    if (sch === "abjuration") return "arcane";
    if (sch === "divination") return "radiant";
    if (sch === "transmutation") return "chronal";
    if (sch === "conjuration") return "arcane";
    return targeting?.mode === "melee" ? "steel" : "arcane";
  }

  // Compositional Semantic Profiler covering all 1,208 spells, 14 class skills,
  // 448 subclass abilities, and 720+ item abilities + core combat actions.
  function buildProfile(obj = {}, kind = "spell", targeting = null, ctx = {}) {
    const tgt = targeting || getTargeting(kind, obj, ctx);
    const name = String(obj?.name || ctx?.label || kind || "Attack");
    const lowName = name.toLowerCase();
    const itemLow = String(ctx?.item?.name || "").toLowerCase();
    const hay = `${lowName} ${itemLow} ${String(obj?.desc || "").toLowerCase()}`;
    const palKey = detectPaletteKey(obj, kind, tgt);
    const seed = hashName(name + "|" + itemLow);

    let delivery = "arcane_missile";
    let impact = "burst";
    let flightMs = 260;
    let shakes = 0;
    let count = Math.max(1, obj?.multiStrike || 1);
    let siphon = !!(obj?.lifeDrainPct || obj?.healDice || obj?.healBase || /\b(vampir|drain|siphon|leech)\b/.test(hay)) && !!(obj?.dmgDice || obj?.dmgBase);
    let ringColor = PALETTES[palKey]?.primary || "#38bdf8";

    // Explicit iconic & signature choreography (honoring ab.vfx if defined)
    const explicitVfx = obj?.vfx || "";
    if (explicitVfx === "earth_shockwave") {
      delivery = "earth_shockwave"; impact = "shockwave"; flightMs = 240; shakes = 7;
    } else if (explicitVfx === "steel_whirlwind") {
      delivery = "steel_whirlwind"; impact = "slash_cross"; flightMs = 250; shakes = 5;
    } else if (explicitVfx === "chain_pull") {
      delivery = "chain_pull"; impact = "pierce_burst"; flightMs = 260; shakes = 4;
    } else if (explicitVfx === "chain_ricochet") {
      delivery = "chain_ricochet"; impact = "pierce_burst"; flightMs = 240; shakes = 4;
    } else if (explicitVfx === "leap_slam") {
      delivery = "leap_slam"; impact = "crater"; flightMs = 280; shakes = 6;
    } else if (explicitVfx === "steel_stance") {
      delivery = "steel_stance"; impact = "aura_pulse"; flightMs = 200; shakes = 2;
    } else if (explicitVfx === "caltrop_toss") {
      delivery = "caltrop_toss"; impact = "burst"; flightMs = 310; shakes = 3;
    } else if (explicitVfx === "crimson_execute") {
      delivery = "crimson_execute"; impact = "slash_cross"; flightMs = 210; shakes = 6;
    } else if (explicitVfx === "war_horn_wave") {
      delivery = "war_horn_wave"; impact = "shockwave"; flightMs = 220; shakes = 4;
    } else if (explicitVfx === "tactical_swap") {
      delivery = "tactical_swap"; impact = "shadow_burst"; flightMs = 220; shakes = 3;
    } else if (lowName === "boiling oil" || tgt.hazardType === "oil") {
      delivery = "glob_arc";
      impact = "oil_splash";
      flightMs = 380;
      shakes = 4;
    } else if (kind === "bomb" || /\b(bomb|grenade|meteor|fireball|explos|alchemist)\b/.test(hay)) {
      delivery = "fireball_arc";
      impact = "explosion";
      flightMs = 340;
      shakes = 6;
    } else if (kind === "torch" || /\btorch\b/.test(hay)) {
      delivery = "fireball_arc";
      impact = "explosion";
      flightMs = 320;
      shakes = 3;
    } else if (tgt.mode === "teleport" || obj?.id === "assassinate" || lowName === "shadowstep" || /\b(blink-spear|shadow-step)\b/.test(hay)) {
      delivery = "shadow_blink";
      impact = "shadow_burst";
      flightMs = 240;
      shakes = 4;
    } else if (tgt.mode === "summon") {
      delivery = "summon_portal";
      impact = "summon_burst";
      flightMs = 320;
    } else if (tgt.mode === "pbaoe") {
      delivery = palKey === "frost" ? "frost_nova" : (palKey === "fire" ? "fire_nova" : "nova_wave");
      impact = "shockwave";
      flightMs = 260;
      shakes = 5;
    } else if (tgt.mode === "self" || tgt.mode === "ally") {
      delivery = "self_aura";
      impact = "aura_pulse";
      flightMs = tgt.mode === "ally" ? 220 : 240;
      if (obj?.id === "rage" || obj?.id === "action_surge") shakes = 4;
    } else if (tgt.mode === "melee") {
      flightMs = 170;
      if (obj?.id === "flurry_of_blows" || /\b(flurry|ki|palm|fist|knuckle|haymaker|cestus|gauntlet|punch)\b/.test(hay)) {
        delivery = count > 1 ? "melee_flurry" : "melee_smash";
        impact = "shockwave";
        shakes = 5;
      } else if (/\b(whip|chain|tentacle|tendril|lash|scythe|halberd|glaive|pike|lance)\b/.test(hay)) {
        delivery = "melee_lash";
        impact = "slash_cross";
        shakes = 3;
      } else if (/\b(hammer|mace|maul|crush|slam|bash|stomp|smite|club)\b/.test(hay)) {
        delivery = obj?.id === "divine_smite" ? "radiant_smite" : "melee_smash";
        impact = "crater";
        shakes = 6;
      } else if (/\b(touch|grasp|kiss|drain|vampir|caustic)\b/.test(hay)) {
        delivery = "melee_touch";
        impact = "burst";
        shakes = 2;
      } else if (/\b(dagger|stab|thrust|pierce|spear|fang|bite|sting|rapier)\b/.test(hay)) {
        delivery = count > 1 ? "melee_flurry" : "melee_pierce";
        impact = "pierce_burst";
        shakes = obj?.guaranteedCrit ? 5 : 3;
      } else {
        delivery = count > 1 ? "melee_flurry" : "melee_slash";
        impact = "slash_cross";
        shakes = obj?.guaranteedCrit ? 5 : 3;
      }
    } else {
      // Ranged / AoE spell or skill
      if (tgt.mode === "aoe") {
        if (palKey === "acid") { delivery = "acid_stream"; impact = "acid_splash"; flightMs = 340; }
        else if (palKey === "fire") { delivery = "fireball_arc"; impact = "explosion"; flightMs = 350; }
        else if (palKey === "frost") { delivery = "ice_shard"; impact = "frost_burst"; flightMs = 300; }
        else if (palKey === "gravity" || palKey === "shadow") { delivery = "necrotic_tendril"; impact = "shadow_burst"; flightMs = 300; }
        else { delivery = "glob_arc"; impact = "explosion"; flightMs = 340; }
        shakes = 5;
      } else if (kind === "ranged" || obj?.id === "hunters_mark" || /\b(bow|arrow|bolt|volley|shot|dart|javelin|dagger|chakram|snipe)\b/.test(hay)) {
        delivery = "arrow_volley";
        impact = "pierce_burst";
        flightMs = 220;
        count = obj?.multiStrike || Math.max(count, /\b(volley|barrage|ninefold|stormheart)\b/.test(hay) ? 4 : 1);
        shakes = 2;
      } else if (palKey === "lightning") {
        delivery = "lightning_chain";
        impact = "electric_burst";
        flightMs = 190;
        shakes = 4;
      } else if (palKey === "radiant") {
        delivery = "radiant_pillar";
        impact = "sun_flare";
        flightMs = 240;
        shakes = 4;
      } else if (palKey === "fire") {
        delivery = "fireball_arc";
        impact = "explosion";
        flightMs = 280;
        shakes = 4;
      } else if (palKey === "frost") {
        delivery = "ice_shard";
        impact = "frost_burst";
        flightMs = 250;
        shakes = 3;
      } else if (palKey === "acid" || palKey === "poison") {
        delivery = "acid_stream";
        impact = "acid_splash";
        flightMs = 260;
        shakes = 3;
      } else if (palKey === "thunder" || palKey === "psychic") {
        delivery = "sonic_wave";
        impact = "shockwave";
        flightMs = 240;
        shakes = 3;
      } else if (palKey === "necrotic" || palKey === "shadow" || palKey === "gravity") {
        delivery = "necrotic_tendril";
        impact = "shadow_burst";
        flightMs = 250;
        shakes = 3;
      } else if (palKey === "nature") {
        delivery = "nature_vines";
        impact = "burst";
        flightMs = 250;
        shakes = 2;
      } else {
        delivery = "arcane_missile";
        impact = "burst";
        flightMs = 240;
        count = Math.max(count, /\b(missile|swarms|barrage|multi|split)\b/.test(hay) ? 3 : 1);
      }
    }

    return {
      name,
      palKey,
      palette: PALETTES[palKey] || PALETTES.arcane,
      delivery,
      impact,
      flightMs,
      shakes,
      count,
      siphon,
      ringColor,
      seed,
      isCrit: !!obj?.guaranteedCrit,
      hasHeal: !!(obj?.healDice || obj?.healBase),
      hasShield: !!(obj?.shieldTurns || obj?.evadeTurns),
      isBard: obj?.id === "bardic_inspiration" || /\b(bard|song|chord|revelry|hymn|flute|lute)\b/.test(hay),
      isRage: obj?.id === "rage",
      isWildShape: obj?.id === "wild_shape",
      isHex: obj?.id === "grand_hex" || /\b(hex|curse|pact)\b/.test(hay),
      isHunter: obj?.id === "hunters_mark"
    };
  }

  function unitCenterPx(u) {
    const sz = Math.max(1, Math.min(3, u?.sizeTiles || 1));
    return {
      x: ((u?.vx ?? u?.x ?? 0) + sz * 0.5) * TILE,
      y: ((u?.vy ?? u?.y ?? 0) + sz * 0.5) * TILE
    };
  }

  function pushParticles(list, x, y, count, pal, opts = {}) {
    const now = opts.born ?? performance.now();
    const speedMin = opts.speedMin ?? 45;
    const speedMax = opts.speedMax ?? 160;
    const sizeMin = opts.sizeMin ?? 2.5;
    const sizeMax = opts.sizeMax ?? 6.5;
    const durMin = opts.durMin ?? 320;
    const durMax = opts.durMax ?? 620;
    const gravity = opts.gravity ?? 90;
    const shape = opts.shape || "circle";
    for (let i = 0; i < count; i++) {
      const ang = (opts.baseAngle !== undefined)
        ? opts.baseAngle + (Math.random() - 0.5) * (opts.spread ?? Math.PI * 2)
        : Math.random() * Math.PI * 2;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      list.push({
        kind: "particle",
        shape,
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (opts.upLift || 0),
        gravity,
        size: sizeMin + Math.random() * (sizeMax - sizeMin),
        color: i % 3 === 0 ? pal.glow : (i % 2 === 0 ? pal.secondary : pal.primary),
        born: now + (opts.delay || 0),
        dur: durMin + Math.random() * (durMax - durMin),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 8
      });
    }
  }

  // Grandiose multi-stage Canvas 2D spectacles exclusively for Subclass abilities
  function playEpicSubclassVfx(vtt, opts, prof, fromPt, toPt, targeting) {
    const obj = opts.obj || {};
    const list = vtt.vfxList;
    const now = performance.now();
    const pal = prof.palette || PALETTES.arcane;
    const vfxStr = typeof obj.vfx === "string" ? obj.vfx : "";
    const rawKey = obj.epicVfx || (/^(epic_|necromancer_|necrotic_|lich_)/.test(vfxStr) ? vfxStr : "");
    if (window.OAKHAVEN.TheurgeVFX?.keys.has(rawKey)) {
      // Summoning plays twice. The cast carries a fallback enemy target, then the spawn supplies the actual ally.
      const atCaster = obj.aoe?.selfCentered || targeting.mode === "self" ||
        (targeting.mode === "summon" && (opts.targets || !opts.toUnit));
      const anchor = atCaster ? fromPt : toPt;
      const dur = obj.level === 10 ? 1250 : 950;
      list.push({ kind: "theurge", key: rawKey, born: now, dur, x: anchor.x, y: anchor.y,
        dx: fromPt.x - anchor.x, dy: fromPt.y - anchor.y, radius: (obj.aoe?.radiusSq || 1) * TILE });
      return dur * .3;
    }

    // Infer epic preset cleanly if a custom ability didn't specify one
    let key = rawKey;
    if (key === "epic_beast") key = "epic_beast_spirit";
    if (key === "epic_fissure") key = "epic_quake";
    if (!key) {
      if (obj.summonKey || obj.summon) key = prof.palKey === "necrotic" ? "necromancer_raise" : "epic_beast_spirit";
      else if (obj.partyBuff) key = "epic_party_rally";
      else if (obj.teleportFt) key = prof.palKey === "chronal" ? "epic_chrono" : "epic_shadow_assault";
      else if (obj.guaranteedCrit) key = "epic_execute";
      else if (obj.reflectTurns) key = "epic_fortress";
      else if (prof.palKey === "fire") key = "epic_meteor";
      else if (prof.palKey === "frost" || prof.palKey === "lightning") key = "epic_storm";
      else if (prof.palKey === "necrotic") key = "necrotic_cataclysm";
      else if (prof.palKey === "radiant") key = "epic_divine";
      else if (prof.palKey === "nature") key = "epic_nature";
      else if (prof.palKey === "gravity") key = "epic_void_rift";
      else key = "epic_blade_storm";
    }

    const shake = (mag, dur = 420) => {
      vtt.shakeUntil = Math.max(vtt.shakeUntil || 0, now + dur);
      vtt.shakeMag = Math.max(vtt.shakeMag || 0, mag);
    };

    const tgtPts = (Array.isArray(opts.targets) && opts.targets.length > 0)
      ? opts.targets.map(unitCenterPx)
      : [toPt];
    const center = (obj.aoe?.selfCentered || key === "epic_fortress" || key === "epic_party_rally" || key === "necromancer_raise")
      ? fromPt
      : toPt;

    if (key === "necrotic_tendril") {
      const necPal = PALETTES.necrotic;
      const bPal = PALETTES.blood;
      list.push({ kind: "screen_flash", pal: bPal, alpha: 0.24, born: now + 60, dur: 320 });
      list.push({ kind: "tendril_beam", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, pal: bPal, seed: prof.seed, born: now, dur: 300 });
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 78, sides: 5, pal: necPal, born: now + 40, dur: 560 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 118, pal: bPal, born: now + 110, dur: 420 });
      pushParticles(list, center.x, center.y, 26, bPal, {
        born: now + 90, speedMin: 60, speedMax: 210, sizeMin: 3, sizeMax: 7, durMin: 320, durMax: 620, gravity: -30, shape: "circle"
      });
      if (obj.lifeDrainPct && (fromPt.x !== center.x || fromPt.y !== center.y)) {
        for (let i = 0; i < 3; i++) {
          list.push({ kind: "arcane_bolt", x1: center.x, y1: center.y, x2: fromPt.x, y2: fromPt.y, curve: (i - 1) * 26, pal: bPal, born: now + 170 + i * 45, dur: 260 });
        }
      }
      shake(5, 360);
      return 210;
    }

    if (key === "necromancer_raise" || key === "lich_legion") {
      const necPal = PALETTES.necrotic;
      const isLich = key === "lich_legion";
      list.push({ kind: "screen_flash", pal: necPal, alpha: isLich ? 0.36 : 0.22, born: now, dur: 460 });
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: isLich ? 132 : 98, sides: 6, pal: necPal, born: now, dur: 980 });
      list.push({ kind: "sky_pillar", x: center.x, y: center.y, width: isLich ? 78 : 54, pal: PALETTES.poison, born: now + 70, dur: 660 });
      tgtPts.forEach((pt, idx) => {
        list.push({ kind: "epic_sigil", x: pt.x, y: pt.y, radius: 72, sides: 5, pal: PALETTES.poison, born: now + 90 + idx * 55, dur: 760 });
        list.push({ kind: "shockwave", x: pt.x, y: pt.y, maxR: 120, pal: necPal, born: now + 180 + idx * 55, dur: 520 });
      });
      if (isLich && (fromPt.x !== center.x || fromPt.y !== center.y)) {
        list.push({ kind: "tendril_beam", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, pal: necPal, seed: prof.seed, born: now, dur: 420 });
      }
      pushParticles(list, center.x, center.y, isLich ? 44 : 28, necPal, {
        born: now + 110, speedMin: 40, speedMax: 210, sizeMin: 3, sizeMax: 8, durMin: 450, durMax: 820, gravity: -85, shape: "star"
      });
      shake(isLich ? 8 : 4, 520);
      return 340;
    }

    if (key === "necrotic_cataclysm") {
      const necPal = PALETTES.necrotic;
      list.push({ kind: "screen_flash", pal: necPal, alpha: 0.32, born: now, dur: 420 });
      list.push({ kind: "epic_sigil", x: fromPt.x, y: fromPt.y, radius: 68, sides: 6, pal: necPal, born: now, dur: 480 });
      list.push({ kind: "tendril_beam", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, pal: necPal, seed: prof.seed, born: now, dur: 380 });
      list.push({ kind: "epic_vortex", x: center.x, y: center.y, radius: 125, pal: necPal, born: now + 120, dur: 760 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 155, pal: PALETTES.poison, born: now + 300, dur: 540 });
      pushParticles(list, center.x, center.y, 38, necPal, {
        born: now + 260, speedMin: 55, speedMax: 240, sizeMin: 3.5, sizeMax: 8.5, durMin: 400, durMax: 760, gravity: -45, shape: "circle"
      });
      for (let i = 0; i < 4; i++) {
        list.push({ kind: "arcane_bolt", x1: center.x, y1: center.y, x2: fromPt.x, y2: fromPt.y, curve: (i - 1.5) * 32, pal: PALETTES.blood, born: now + 340 + i * 50, dur: 320 });
      }
      shake(6, 520);
      return 320;
    }

    if (key === "epic_meteor") {
      const firePal = PALETTES.fire;
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 125, sides: 8, pal: firePal, born: now, dur: 760 });
      list.push({ kind: "epic_meteor", x1: center.x - 180, y1: Math.max(-160, center.y - 420), x2: center.x, y2: center.y, size: 32, pal: firePal, born: now + 60, dur: 360 });
      const impT = now + 410;
      list.push({ kind: "screen_flash", pal: firePal, alpha: 0.4, born: impT, dur: 440 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 185, pal: firePal, born: impT, dur: 580 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 125, pal: PALETTES.radiant, born: impT + 80, dur: 480 });
      pushParticles(list, center.x, center.y, 46, firePal, {
        born: impT, speedMin: 80, speedMax: 310, sizeMin: 4, sizeMax: 10, durMin: 420, durMax: 840, gravity: 110, shape: "shard"
      });
      shake(10, 720);
      return 420;
    }

    if (key === "epic_execute") {
      const exPal = PALETTES.blood;
      list.push({ kind: "screen_flash", pal: exPal, alpha: 0.34, born: now + 90, dur: 360 });
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 95, sides: 4, pal: exPal, born: now, dur: 640 });
      list.push({ kind: "epic_scythe", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, angle: -0.65, size: 96, pal: exPal, born: now + 60, dur: 380 });
      list.push({ kind: "epic_scythe", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, angle: 0.92, size: 102, pal: PALETTES.radiant, born: now + 130, dur: 380 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 135, pal: exPal, born: now + 150, dur: 460 });
      pushParticles(list, center.x, center.y, 34, exPal, {
        born: now + 140, speedMin: 90, speedMax: 270, sizeMin: 3, sizeMax: 8, durMin: 320, durMax: 640, gravity: 70, shape: "shard"
      });
      shake(8, 520);
      return 240;
    }

    if (key === "epic_blade_storm") {
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 105, sides: 8, pal, born: now, dur: 760 });
      for (let i = 0; i < 6; i++) {
        list.push({
          kind: "epic_scythe",
          x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y,
          angle: i * (Math.PI / 3),
          size: 78 + (i % 2) * 18,
          pal: i % 2 === 0 ? pal : PALETTES.steel,
          born: now + i * 60,
          dur: 280
        });
      }
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 135, pal, born: now + 220, dur: 440 });
      pushParticles(list, center.x, center.y, 30, pal, {
        born: now + 140, speedMin: 80, speedMax: 250, sizeMin: 3, sizeMax: 7, durMin: 300, durMax: 600, gravity: 25, shape: "star"
      });
      shake(7, 500);
      return 260;
    }

    if (key === "epic_quake") {
      const qPal = PALETTES.fire;
      list.push({ kind: "screen_flash", pal: PALETTES.steel, alpha: 0.28, born: now + 60, dur: 380 });
      list.push({ kind: "epic_fissure", x: center.x, y: center.y, maxR: 155, rays: 8, seed: prof.seed, pal: qPal, born: now + 50, dur: 780 });
      for (let w = 0; w < 3; w++) {
        list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 110 + w * 42, pal: PALETTES.steel, born: now + 60 + w * 85, dur: 460 });
      }
      pushParticles(list, center.x, center.y, 38, qPal, {
        born: now + 60, speedMin: 90, speedMax: 270, sizeMin: 4, sizeMax: 9, durMin: 360, durMax: 720, gravity: 180, upLift: 85, shape: "shard"
      });
      shake(10, 620);
      return 220;
    }

    if (key === "epic_storm") {
      const stPal = pal.primary === PALETTES.frost.primary ? PALETTES.frost : PALETTES.lightning;
      list.push({ kind: "screen_flash", pal: stPal, alpha: 0.34, born: now + 80, dur: 400 });
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 130, sides: 10, pal: stPal, born: now, dur: 860 });
      for (let b = 0; b < 5; b++) {
        const ang = (b * Math.PI * 2) / 5;
        list.push({
          kind: "lightning_bolt",
          x1: center.x + Math.cos(ang) * 40,
          y1: Math.max(-100, center.y - 260),
          x2: center.x + Math.cos(ang) * (b === 0 ? 0 : 72),
          y2: center.y + Math.sin(ang) * (b === 0 ? 0 : 72),
          pal: stPal,
          seed: prof.seed + b * 41,
          born: now + b * 55,
          dur: 380
        });
      }
      list.push({ kind: "frost_nova", x: center.x, y: center.y, maxR: 170, pal: stPal, born: now + 130, dur: 540 });
      pushParticles(list, center.x, center.y, 36, stPal, {
        born: now + 120, speedMin: 80, speedMax: 280, sizeMin: 3, sizeMax: 8, durMin: 320, durMax: 660, gravity: 20, shape: "shard"
      });
      shake(8, 540);
      return 250;
    }

    if (key === "epic_dragon_breath") {
      const drPal = pal;
      list.push({ kind: "screen_flash", pal: drPal, alpha: 0.25, born: now + 70, dur: 340 });
      list.push({ kind: "epic_cone", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, spread: 0.56, pal: drPal, born: now, dur: 580 });
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 108, sides: 6, pal: drPal, born: now + 110, dur: 700 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 145, pal: drPal, born: now + 180, dur: 480 });
      pushParticles(list, center.x, center.y, 34, drPal, {
        born: now + 150, speedMin: 70, speedMax: 240, sizeMin: 4, sizeMax: 8.5, durMin: 340, durMax: 680, gravity: 45, shape: "spark"
      });
      shake(7, 480);
      return 280;
    }

    if (key === "epic_chrono") {
      const chPal = PALETTES.chronal;
      list.push({ kind: "epic_clock", x: center.x, y: center.y, radius: 112, pal: chPal, born: now, dur: 880 });
      list.push({ kind: "epic_sigil", x: fromPt.x, y: fromPt.y, radius: 80, sides: 12, pal: chPal, born: now, dur: 720 });
      if (fromPt.x !== center.x || fromPt.y !== center.y) {
        list.push({ kind: "beam", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, width: 14, pal: chPal, born: now + 80, dur: 320 });
      }
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 130, pal: chPal, born: now + 180, dur: 520 });
      pushParticles(list, center.x, center.y, 30, chPal, {
        born: now + 120, speedMin: 45, speedMax: 185, sizeMin: 3, sizeMax: 7, durMin: 380, durMax: 740, gravity: -35, shape: "star"
      });
      shake(4, 380);
      return 240;
    }

    if (key === "epic_void_rift") {
      const vPal = PALETTES.gravity;
      list.push({ kind: "screen_flash", pal: vPal, alpha: 0.34, born: now + 160, dur: 400 });
      list.push({ kind: "epic_vortex", x: center.x, y: center.y, radius: 138, pal: vPal, born: now, dur: 760 });
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 118, sides: 8, pal: PALETTES.arcane, born: now + 90, dur: 820 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 175, pal: PALETTES.arcane, born: now + 260, dur: 520 });
      pushParticles(list, center.x, center.y, 38, vPal, {
        born: now + 220, speedMin: 70, speedMax: 260, sizeMin: 3, sizeMax: 8, durMin: 380, durMax: 740, gravity: 0, shape: "star"
      });
      shake(8, 560);
      return 300;
    }

    if (key === "epic_divine" || key === "epic_party_rally") {
      const rPal = key === "epic_party_rally" ? PALETTES.heal : PALETTES.radiant;
      list.push({ kind: "screen_flash", pal: rPal, alpha: 0.3, born: now + 60, dur: 400 });
      list.push({ kind: "sky_pillar", x: center.x, y: center.y, width: 92, pal: PALETTES.radiant, born: now, dur: 640 });
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 124, sides: 8, pal: PALETTES.radiant, born: now, dur: 900 });
      if (key === "epic_party_rally") {
        list.push({ kind: "epic_dome", x: fromPt.x, y: fromPt.y, radius: 96, pal: PALETTES.heal, born: now + 80, dur: 720 });
        for (const cu of (vtt.state?.companions || []).concat(vtt.state?.allies || [])) {
          if (!cu || cu.hp <= 0) continue;
          const cp = unitCenterPx(cu);
          list.push({ kind: "arcane_bolt", x1: fromPt.x, y1: fromPt.y, x2: cp.x, y2: cp.y, curve: -24, pal: PALETTES.radiant, born: now + 60, dur: 260 });
          list.push({ kind: "rune_circle", x: cp.x, y: cp.y, radius: 48, pal: PALETTES.heal, born: now + 200, dur: 640 });
        }
      } else {
        list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 155, pal: PALETTES.radiant, born: now + 150, dur: 520 });
      }
      pushParticles(list, center.x, center.y, 34, PALETTES.radiant, {
        born: now + 100, speedMin: 40, speedMax: 210, sizeMin: 3.5, sizeMax: 8, durMin: 420, durMax: 820, gravity: -95, shape: "star"
      });
      shake(6, 460);
      return 260;
    }

    if (key === "epic_nature") {
      const nPal = PALETTES.nature;
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 118, sides: 6, pal: nPal, born: now, dur: 820 });
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        list.push({
          kind: "tendril_beam",
          x1: center.x, y1: center.y,
          x2: center.x + Math.cos(a) * 115, y2: center.y + Math.sin(a) * 115,
          pal: nPal, seed: prof.seed + i * 29, born: now + 40 + i * 35, dur: 460
        });
      }
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 150, pal: nPal, born: now + 160, dur: 480 });
      pushParticles(list, center.x, center.y, 32, nPal, {
        born: now + 120, speedMin: 50, speedMax: 210, sizeMin: 3, sizeMax: 7.5, durMin: 380, durMax: 760, gravity: -40, shape: "star"
      });
      shake(5, 420);
      return 240;
    }

    if (key === "epic_beast_spirit") {
      const bPal = PALETTES.nature;
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 106, sides: 5, pal: bPal, born: now, dur: 780 });
      list.push({ kind: "epic_scythe", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, angle: -0.5, size: 84, pal: PALETTES.radiant, born: now + 70, dur: 320 });
      list.push({ kind: "epic_scythe", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, angle: 0.5, size: 84, pal: bPal, born: now + 120, dur: 320 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 130, pal: bPal, born: now + 150, dur: 460 });
      pushParticles(list, center.x, center.y, 28, bPal, {
        born: now + 120, speedMin: 60, speedMax: 220, sizeMin: 3, sizeMax: 7.5, durMin: 340, durMax: 660, gravity: -30, shape: "spark"
      });
      shake(6, 440);
      return 240;
    }

    if (key === "epic_shadow_assault") {
      const shPal = PALETTES.shadow;
      list.push({ kind: "epic_vortex", x: fromPt.x, y: fromPt.y, radius: 75, pal: shPal, born: now, dur: 420 });
      list.push({ kind: "tendril_beam", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, pal: shPal, seed: prof.seed, born: now + 40, dur: 340 });
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 96, sides: 6, pal: shPal, born: now + 100, dur: 700 });
      list.push({ kind: "epic_scythe", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, angle: -0.7, size: 90, pal: shPal, born: now + 140, dur: 320 });
      list.push({ kind: "epic_scythe", x1: fromPt.x, y1: fromPt.y, x2: center.x, y2: center.y, angle: 0.7, size: 90, pal: PALETTES.necrotic, born: now + 190, dur: 320 });
      pushParticles(list, center.x, center.y, 32, shPal, {
        born: now + 140, speedMin: 70, speedMax: 240, sizeMin: 3.5, sizeMax: 8, durMin: 320, durMax: 640, gravity: 10, shape: "shard"
      });
      shake(6, 440);
      return 260;
    }

    if (key === "epic_barrage") {
      const arPal = PALETTES.radiant;
      for (let i = 0; i < 9; i++) {
        list.push({
          kind: "arrow_bolt",
          x1: fromPt.x, y1: fromPt.y,
          x2: center.x + (i - 4) * 10, y2: center.y + ((i % 3) - 1) * 12,
          curve: (i - 4) * 18,
          pal: i % 2 === 0 ? arPal : pal,
          born: now + i * 38,
          dur: 220
        });
      }
      list.push({ kind: "epic_sigil", x: center.x, y: center.y, radius: 88, sides: 6, pal: arPal, born: now + 180, dur: 580 });
      list.push({ kind: "shockwave", x: center.x, y: center.y, maxR: 135, pal: arPal, born: now + 240, dur: 420 });
      pushParticles(list, center.x, center.y, 30, arPal, {
        born: now + 220, speedMin: 70, speedMax: 240, sizeMin: 2.5, sizeMax: 6.5, durMin: 280, durMax: 560, gravity: 35, shape: "star"
      });
      shake(6, 440);
      return 280;
    }

    // epic_fortress & fallback
    const fPal = PALETTES.steel;
    list.push({ kind: "epic_dome", x: fromPt.x, y: fromPt.y, radius: 98, pal: PALETTES.radiant, born: now, dur: 820 });
    list.push({ kind: "epic_sigil", x: fromPt.x, y: fromPt.y, radius: 110, sides: 8, pal: fPal, born: now, dur: 840 });
    list.push({ kind: "shockwave", x: fromPt.x, y: fromPt.y, maxR: 148, pal: PALETTES.radiant, born: now + 120, dur: 480 });
    pushParticles(list, fromPt.x, fromPt.y, 30, PALETTES.radiant, {
      born: now + 80, speedMin: 55, speedMax: 205, sizeMin: 3, sizeMax: 7.5, durMin: 340, durMax: 680, gravity: -45, shape: "star"
    });
    shake(6, 460);
    return 240;
  }

  // Enqueues full multi-stage choreography on vtt.vfxList
  function play(vtt, opts = {}) {
    if (!vtt || !vtt.state) return { impactMs: 0 };
    if (!Array.isArray(vtt.vfxList)) vtt.vfxList = [];
    const now = performance.now();
    const s = vtt.state;
    const fromU = opts.fromUnit || s.hero;
    const fromPt = opts.fromTile
      ? { x: (opts.fromTile.x + 0.5) * TILE, y: (opts.fromTile.y + 0.5) * TILE }
      : unitCenterPx(fromU);

    let toPt = fromPt;
    if (opts.toTile) {
      toPt = { x: (opts.toTile.x + 0.5) * TILE, y: (opts.toTile.y + 0.5) * TILE };
    } else if (opts.toUnit) {
      toPt = unitCenterPx(opts.toUnit);
    } else if (Array.isArray(opts.targets) && opts.targets.length > 0) {
      toPt = unitCenterPx(opts.targets[0]);
    }

    const targeting = opts.targeting || getTargeting(opts.kind || "spell", opts.obj, opts.ctx);
    const prof = buildProfile(opts.obj, opts.kind || "spell", targeting, opts.ctx);
    const pal = prof.palette;
    const impactMs = (prof.delivery === "self_aura" || prof.delivery === "summon_portal") ? 140 : prof.flightMs;
    const list = vtt.vfxList;

    if (prof.shakes > 0) {
      vtt.shakeUntil = Math.max(vtt.shakeUntil || 0, now + impactMs + 220);
      vtt.shakeMag = Math.max(vtt.shakeMag || 0, prof.shakes);
    }

    // 0. Epic Subclass Spectacles (larger, multi-layered & showstopping!)
    const vfxTag = typeof opts.obj?.vfx === "string" ? opts.obj.vfx : "";
    if (opts.kind === "subclass" || opts.obj?.epicVfx || /^(epic_|necromancer_|necrotic_|lich_)/.test(vfxTag)) {
      const epicImp = playEpicSubclassVfx(vtt, opts, prof, fromPt, toPt, targeting);
      if (epicImp > 0) return { impactMs: epicImp, profile: prof };
    }

    // 1. Cast Aura Flash on Caster
    list.push({
      kind: "cast_ring",
      x: fromPt.x, y: fromPt.y,
      maxR: 42,
      pal,
      born: now,
      dur: 280
    });

    // 2. Delivery Stage
    if (prof.delivery === "earth_shockwave") {
      const maxR = (Math.max(1, targeting.radiusSq || 2) + 0.55) * TILE;
      list.push({ kind: "epic_fissure", x: toPt.x, y: toPt.y, maxR: maxR * 0.95, rays: 8, pal: PALETTES.fire, seed: prof.seed, born: now, dur: 540 });
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR, pal: PALETTES.radiant, born: now, dur: 480 });
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: maxR * 0.68, pal: PALETTES.steel, born: now + 70, dur: 390 });
      pushParticles(list, toPt.x, toPt.y, 30, pal, {
        born: now + 30, speedMin: 90, speedMax: 270, sizeMin: 3, sizeMax: 8, durMin: 320, durMax: 620, gravity: 140, upLift: 60, shape: "shard"
      });
    } else if (prof.delivery === "steel_whirlwind") {
      const maxR = (Math.max(1, targeting.radiusSq || 1) + 0.5) * TILE;
      list.push({ kind: "steel_whirlwind", x: toPt.x, y: toPt.y, maxR, pal: PALETTES.steel, accentPal: pal, born: now, dur: 420 });
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR, pal, born: now + 60, dur: 380 });
      pushParticles(list, toPt.x, toPt.y, 24, pal, {
        born: now + 50, speedMin: 80, speedMax: 240, sizeMin: 2.5, sizeMax: 6, durMin: 260, durMax: 500, gravity: 20, shape: "spark"
      });
    } else if (prof.delivery === "chain_pull") {
      list.push({ kind: "chain_tether", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal: PALETTES.steel, born: now, dur: 380 });
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: 52, pal, born: now + 130, dur: 340 });
      pushParticles(list, toPt.x, toPt.y, 16, pal, {
        born: now + 130, speedMin: 60, speedMax: 180, sizeMin: 2.5, sizeMax: 5.5, durMin: 240, durMax: 440, gravity: 60, shape: "spark"
      });
    } else if (prof.delivery === "chain_ricochet") {
      const tgtPts = (Array.isArray(opts.targets) && opts.targets.length > 0) ? opts.targets.map(unitCenterPx) : [toPt];
      let prev = fromPt;
      tgtPts.forEach((pt, idx) => {
        list.push({ kind: "arrow_bolt", x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y, curve: idx % 2 === 0 ? 18 : -18, pal, born: now + idx * 75, dur: 200 });
        list.push({ kind: "shockwave", x: pt.x, y: pt.y, maxR: 46, pal, born: now + idx * 75 + 140, dur: 280 });
        pushParticles(list, pt.x, pt.y, 12, pal, {
          born: now + idx * 75 + 140, speedMin: 70, speedMax: 190, sizeMin: 2.5, sizeMax: 5, durMin: 220, durMax: 400, gravity: 40, shape: "spark"
        });
        prev = pt;
      });
    } else if (prof.delivery === "leap_slam") {
      list.push({ kind: "fireball_arc", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, arcH: Math.max(46, Math.hypot(toPt.x - fromPt.x, toPt.y - fromPt.y) * 0.28), pal: PALETTES.steel, born: now, dur: 240 });
      list.push({ kind: "epic_fissure", x: toPt.x, y: toPt.y, maxR: 88, rays: 6, pal, seed: prof.seed, born: now + 200, dur: 460 });
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: (Math.max(1, targeting.radiusSq || 1) + 0.5) * TILE, pal, born: now + 200, dur: 420 });
      pushParticles(list, toPt.x, toPt.y, 24, pal, {
        born: now + 200, speedMin: 80, speedMax: 230, sizeMin: 3, sizeMax: 7, durMin: 280, durMax: 540, gravity: 110, shape: "shard"
      });
    } else if (prof.delivery === "steel_stance") {
      list.push({ kind: "epic_dome", x: fromPt.x, y: fromPt.y, radius: 52, pal: PALETTES.radiant, born: now, dur: 520 });
      list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: fromPt.x, y2: fromPt.y, pal: PALETTES.steel, angle: -0.7, size: 36, born: now + 40, dur: 260 });
      list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: fromPt.x, y2: fromPt.y, pal: PALETTES.steel, angle: 0.7, size: 36, born: now + 90, dur: 260 });
      pushParticles(list, fromPt.x, fromPt.y, 18, PALETTES.radiant, {
        born: now + 40, speedMin: 35, speedMax: 140, sizeMin: 3, sizeMax: 6, durMin: 300, durMax: 560, gravity: -50, shape: "star"
      });
    } else if (prof.delivery === "caltrop_toss") {
      list.push({ kind: "glob_arc", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, arcH: Math.max(50, Math.hypot(toPt.x - fromPt.x, toPt.y - fromPt.y) * 0.25), radius: 11, pal: PALETTES.steel, seed: prof.seed, born: now, dur: 290 });
      const impT = now + 280;
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: (Math.max(1, targeting.radiusSq || 1) + 0.45) * TILE, pal: PALETTES.steel, born: impT, dur: 400 });
      pushParticles(list, toPt.x, toPt.y, 26, PALETTES.steel, {
        born: impT, speedMin: 70, speedMax: 210, sizeMin: 3, sizeMax: 6.5, durMin: 320, durMax: 600, gravity: 140, upLift: 50, shape: "shard"
      });
    } else if (prof.delivery === "crimson_execute") {
      const ang = Math.atan2(toPt.y - fromPt.y, toPt.x - fromPt.x);
      list.push({ kind: "epic_scythe", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal: PALETTES.blood, angle: ang, size: 76, born: now, dur: 380 });
      list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal: PALETTES.radiant, angle: ang + Math.PI * 0.4, size: 54, born: now + 70, dur: 280 });
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: 72, pal: PALETTES.blood, born: now + 90, dur: 360 });
      pushParticles(list, toPt.x, toPt.y, 26, PALETTES.blood, {
        born: now + 70, speedMin: 80, speedMax: 240, sizeMin: 3, sizeMax: 7, durMin: 280, durMax: 560, gravity: 50, shape: "spark"
      });
    } else if (prof.delivery === "war_horn_wave") {
      list.push({ kind: "shockwave", x: fromPt.x, y: fromPt.y, maxR: 120, pal: PALETTES.radiant, born: now, dur: 460 });
      list.push({ kind: "shockwave", x: fromPt.x, y: fromPt.y, maxR: 86, pal: PALETTES.fire, born: now + 90, dur: 420 });
      list.push({ kind: "rune_circle", x: fromPt.x, y: fromPt.y, radius: 52, pal: PALETTES.radiant, born: now, dur: 540 });
      pushParticles(list, fromPt.x, fromPt.y, 26, PALETTES.radiant, {
        born: now + 30, speedMin: 40, speedMax: 160, sizeMin: 3, sizeMax: 7, durMin: 340, durMax: 660, gravity: -70, shape: "star"
      });
    } else if (prof.delivery === "tactical_swap") {
      list.push({ kind: "epic_vortex", x: fromPt.x, y: fromPt.y, radius: 54, reverse: false, pal, born: now, dur: 380 });
      list.push({ kind: "epic_vortex", x: toPt.x, y: toPt.y, radius: 54, reverse: true, pal, born: now + 60, dur: 380 });
      list.push({ kind: "tendril_beam", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, seed: prof.seed, born: now, dur: 300 });
      pushParticles(list, toPt.x, toPt.y, 20, pal, {
        born: now + 100, speedMin: 60, speedMax: 190, sizeMin: 3, sizeMax: 6.5, durMin: 280, durMax: 520, gravity: 10, shape: "star"
      });
    } else if (prof.delivery === "glob_arc") {
      // Iconic Boiling Oil (or heavy glob) parabolic launch + boiling droplet trail + surface splatter
      list.push({
        kind: "glob_arc",
        x1: fromPt.x, y1: fromPt.y,
        x2: toPt.x, y2: toPt.y,
        arcH: Math.max(55, Math.hypot(toPt.x - fromPt.x, toPt.y - fromPt.y) * 0.28),
        radius: 17,
        pal,
        seed: prof.seed,
        born: now,
        dur: flightMsOr(prof.flightMs, 380)
      });
      // Burst splatters right when the big glob lands at center
      const impT = now + impactMs;
      list.push({
        kind: "shockwave",
        x: toPt.x, y: toPt.y,
        maxR: (Math.max(1, targeting.radiusSq || 1) + 0.55) * TILE,
        pal,
        born: impT,
        dur: 480
      });
      pushParticles(list, toPt.x, toPt.y, 26, pal, {
        born: impT, speedMin: 70, speedMax: 240, sizeMin: 4, sizeMax: 9,
        durMin: 360, durMax: 680, gravity: 170, upLift: 65, shape: "glob"
      });
    } else if (prof.delivery === "fireball_arc") {
      list.push({
        kind: "fireball_arc",
        x1: fromPt.x, y1: fromPt.y,
        x2: toPt.x, y2: toPt.y,
        arcH: Math.max(30, Math.hypot(toPt.x - fromPt.x, toPt.y - fromPt.y) * 0.16),
        pal,
        born: now,
        dur: prof.flightMs
      });
      const impT = now + impactMs;
      list.push({
        kind: "shockwave",
        x: toPt.x, y: toPt.y,
        maxR: (Math.max(1, targeting.radiusSq || 1) + 0.5) * TILE,
        pal,
        born: impT,
        dur: 420
      });
      pushParticles(list, toPt.x, toPt.y, 28, pal, {
        born: impT, speedMin: 60, speedMax: 230, sizeMin: 3, sizeMax: 8,
        durMin: 300, durMax: 620, gravity: 40, upLift: 30, shape: "spark"
      });
    } else if (prof.delivery === "lightning_chain") {
      const tgtPts = (Array.isArray(opts.targets) && opts.targets.length > 0)
        ? opts.targets.map(unitCenterPx)
        : [toPt];
      let prev = fromPt;
      tgtPts.forEach((pt, idx) => {
        list.push({
          kind: "lightning_bolt",
          x1: prev.x, y1: prev.y,
          x2: pt.x, y2: pt.y,
          pal,
          seed: prof.seed + idx * 97,
          born: now + idx * 65,
          dur: 340
        });
        pushParticles(list, pt.x, pt.y, 16, pal, {
          born: now + idx * 65 + 70, speedMin: 80, speedMax: 220, sizeMin: 2, sizeMax: 5,
          durMin: 220, durMax: 420, gravity: 0, shape: "spark"
        });
        prev = pt;
      });
    } else if (prof.delivery === "radiant_pillar" || prof.delivery === "radiant_smite") {
      const tgtPts = (Array.isArray(opts.targets) && opts.targets.length > 0) ? opts.targets.map(unitCenterPx) : [toPt];
      if (prof.delivery === "radiant_smite") {
        list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, angle: -0.6, size: 46, born: now, dur: 260 });
      }
      tgtPts.forEach((pt, idx) => {
        list.push({
          kind: "sky_pillar",
          x: pt.x, y: pt.y,
          width: 48,
          pal,
          born: now + idx * 50,
          dur: 520
        });
        list.push({ kind: "shockwave", x: pt.x, y: pt.y, maxR: 72, pal, born: now + 90, dur: 420 });
        pushParticles(list, pt.x, pt.y, 20, pal, {
          born: now + 80, speedMin: 40, speedMax: 170, sizeMin: 3, sizeMax: 6,
          durMin: 350, durMax: 680, gravity: -60, shape: "star"
        });
      });
    } else if (prof.delivery === "ice_shard" || prof.delivery === "frost_nova") {
      if (prof.delivery === "frost_nova") {
        const maxR = (Math.max(1, targeting.radiusSq || 2) + 0.45) * TILE;
        list.push({ kind: "frost_nova", x: fromPt.x, y: fromPt.y, maxR, pal, born: now, dur: 520 });
        pushParticles(list, fromPt.x, fromPt.y, 28, pal, {
          born: now + 60, speedMin: 90, speedMax: 250, sizeMin: 4, sizeMax: 8,
          durMin: 320, durMax: 580, gravity: 20, shape: "shard"
        });
      } else {
        for (let k = 0; k < 3; k++) {
          list.push({
            kind: "shard_bolt",
            x1: fromPt.x, y1: fromPt.y,
            x2: toPt.x + (k - 1) * 14, y2: toPt.y + ((k % 2) - 0.5) * 14,
            pal,
            born: now + k * 45,
            dur: prof.flightMs
          });
        }
        const impT = now + impactMs;
        list.push({ kind: "frost_nova", x: toPt.x, y: toPt.y, maxR: 68, pal, born: impT, dur: 380 });
        pushParticles(list, toPt.x, toPt.y, 20, pal, {
          born: impT, speedMin: 60, speedMax: 180, sizeMin: 3, sizeMax: 7, durMin: 320, durMax: 560, gravity: 30, shape: "shard"
        });
      }
    } else if (prof.delivery === "acid_stream") {
      list.push({
        kind: "stream_arc",
        x1: fromPt.x, y1: fromPt.y,
        x2: toPt.x, y2: toPt.y,
        pal,
        born: now,
        dur: prof.flightMs
      });
      const impT = now + impactMs;
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: (Math.max(1, targeting.radiusSq || 1) + 0.35) * TILE, pal, born: impT, dur: 420 });
      pushParticles(list, toPt.x, toPt.y, 24, pal, {
        born: impT, speedMin: 60, speedMax: 200, sizeMin: 3, sizeMax: 8, durMin: 340, durMax: 620, gravity: 150, upLift: 50, shape: "glob"
      });
    } else if (prof.delivery === "sonic_wave") {
      list.push({ kind: "beam", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, width: 10, born: now, dur: 300 });
      for (let r = 0; r < 3; r++) {
        list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: 54 + r * 22, pal, born: now + 90 + r * 65, dur: 380 });
      }
      pushParticles(list, toPt.x, toPt.y, 16, pal, {
        born: now + 110, speedMin: 50, speedMax: 170, sizeMin: 3, sizeMax: 6, durMin: 280, durMax: 500, gravity: 0, shape: "ring"
      });
    } else if (prof.delivery === "necrotic_tendril" || prof.delivery === "nature_vines") {
      list.push({
        kind: "tendril_beam",
        x1: fromPt.x, y1: fromPt.y,
        x2: toPt.x, y2: toPt.y,
        pal,
        seed: prof.seed,
        born: now,
        dur: prof.flightMs + 140
      });
      const impT = now + impactMs;
      if (prof.isHex) {
        list.push({ kind: "rune_circle", x: toPt.x, y: toPt.y, radius: 42, pal, born: impT, dur: 650 });
      } else {
        list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: 60, pal, born: impT, dur: 400 });
      }
      pushParticles(list, toPt.x, toPt.y, 18, pal, {
        born: impT, speedMin: 40, speedMax: 150, sizeMin: 3, sizeMax: 6, durMin: 340, durMax: 640, gravity: -30, shape: "circle"
      });
    } else if (prof.delivery === "arrow_volley") {
      const n = Math.min(6, Math.max(1, prof.count || 1));
      for (let i = 0; i < n; i++) {
        list.push({
          kind: "arrow_bolt",
          x1: fromPt.x, y1: fromPt.y,
          x2: toPt.x + (i - (n - 1) / 2) * 8, y2: toPt.y + ((i % 2) - 0.5) * 10,
          pal,
          born: now + i * 55,
          dur: 210
        });
      }
      pushParticles(list, toPt.x, toPt.y, 12, pal, {
        born: now + 170, speedMin: 70, speedMax: 190, sizeMin: 2, sizeMax: 5, durMin: 240, durMax: 420, gravity: 40, shape: "spark"
      });
    } else if (prof.delivery === "shadow_blink") {
      pushParticles(list, fromPt.x, fromPt.y, 18, pal, {
        born: now, speedMin: 35, speedMax: 120, sizeMin: 4, sizeMax: 9, durMin: 300, durMax: 550, gravity: -35, shape: "circle"
      });
      list.push({ kind: "tendril_beam", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, seed: prof.seed, born: now, dur: 320 });
      list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, angle: -0.5, size: 46, born: now + 120, dur: 300 });
      pushParticles(list, toPt.x, toPt.y, 18, pal, {
        born: now + 120, speedMin: 60, speedMax: 180, sizeMin: 3, sizeMax: 7, durMin: 280, durMax: 540, gravity: 10, shape: "spark"
      });
    } else if (prof.delivery === "melee_flurry") {
      const hits = Math.min(4, Math.max(2, prof.count || 3));
      for (let i = 0; i < hits; i++) {
        const ang = -0.8 + i * 0.95;
        list.push({
          kind: "slash",
          x1: fromPt.x, y1: fromPt.y,
          x2: toPt.x + (i - 1) * 5, y2: toPt.y + ((i % 2) - 0.5) * 8,
          pal,
          angle: ang,
          size: 40,
          born: now + i * 75,
          dur: 240
        });
        pushParticles(list, toPt.x, toPt.y, 7, pal, {
          born: now + i * 75 + 40, speedMin: 60, speedMax: 170, sizeMin: 2, sizeMax: 5, durMin: 220, durMax: 420, gravity: 20, shape: "spark"
        });
      }
    } else if (prof.delivery === "melee_smash") {
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: 62, pal, born: now + 60, dur: 360 });
      list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, angle: 0.4, size: 44, born: now, dur: 260 });
      pushParticles(list, toPt.x, toPt.y, 20, pal, {
        born: now + 60, speedMin: 70, speedMax: 210, sizeMin: 3, sizeMax: 7, durMin: 260, durMax: 480, gravity: 90, shape: "spark"
      });
    } else if (prof.delivery === "melee_lash") {
      list.push({ kind: "tendril_beam", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, seed: prof.seed, born: now, dur: 320 });
      list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, angle: -0.35, size: 48, born: now + 80, dur: 260 });
      pushParticles(list, toPt.x, toPt.y, 14, pal, {
        born: now + 90, speedMin: 50, speedMax: 160, sizeMin: 2.5, sizeMax: 5.5, durMin: 240, durMax: 450, gravity: 40, shape: "spark"
      });
    } else if (prof.delivery === "melee_pierce" || prof.delivery === "melee_slash" || prof.delivery === "melee_touch") {
      const ang = Math.atan2(toPt.y - fromPt.y, toPt.x - fromPt.x);
      if (prof.delivery === "melee_touch") {
        list.push({ kind: "rune_circle", x: toPt.x, y: toPt.y, radius: 34, pal, born: now, dur: 420 });
      } else {
        list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, angle: ang, size: 42, born: now, dur: 260 });
        if (prof.isCrit) {
          list.push({ kind: "slash", x1: fromPt.x, y1: fromPt.y, x2: toPt.x, y2: toPt.y, pal, angle: ang + Math.PI * 0.5, size: 48, born: now + 60, dur: 280 });
        }
      }
      pushParticles(list, toPt.x, toPt.y, 14, pal, {
        born: now + 50, speedMin: 60, speedMax: 180, sizeMin: 2.5, sizeMax: 6, durMin: 240, durMax: 450, gravity: 40, shape: "spark"
      });
    } else if (prof.delivery === "fire_nova" || prof.delivery === "nova_wave") {
      const maxR = (Math.max(1, targeting.radiusSq || 2) + 0.5) * TILE;
      list.push({ kind: "shockwave", x: fromPt.x, y: fromPt.y, maxR, pal, born: now, dur: 500 });
      list.push({ kind: "shockwave", x: fromPt.x, y: fromPt.y, maxR: maxR * 0.72, pal, born: now + 90, dur: 420 });
      pushParticles(list, fromPt.x, fromPt.y, 28, pal, {
        born: now + 40, speedMin: 90, speedMax: 240, sizeMin: 3, sizeMax: 7, durMin: 320, durMax: 580, gravity: 20, shape: "spark"
      });
    } else if (prof.delivery === "summon_portal") {
      list.push({ kind: "rune_circle", x: toPt.x, y: toPt.y, radius: 46, pal, born: now, dur: 760 });
      list.push({ kind: "sky_pillar", x: toPt.x, y: toPt.y, width: 40, pal, born: now, dur: 540 });
      pushParticles(list, toPt.x, toPt.y, 24, pal, {
        born: now + 60, speedMin: 35, speedMax: 150, sizeMin: 3, sizeMax: 6.5, durMin: 380, durMax: 700, gravity: -70, shape: "star"
      });
    } else if (prof.delivery === "self_aura") {
      const auraPal = prof.isRage ? PALETTES.fire : (prof.isWildShape ? PALETTES.nature : (prof.hasHeal ? PALETTES.heal : (prof.hasShield ? PALETTES.arcane : pal)));
      const destX = toPt.x, destY = toPt.y;
      const castOnOther = Math.hypot(destX - fromPt.x, destY - fromPt.y) > 4;
      if (castOnOther) {
        list.push({ kind: "arcane_bolt", x1: fromPt.x, y1: fromPt.y, x2: destX, y2: destY, curve: -22, pal: auraPal, born: now, dur: 220 });
      }
      const burstT = castOnOther ? now + 180 : now;
      list.push({ kind: "rune_circle", x: destX, y: destY, radius: 42, pal: auraPal, born: burstT, dur: 640 });
      list.push({ kind: "shockwave", x: destX, y: destY, maxR: prof.isRage || prof.isWildShape ? 88 : 58, pal: auraPal, born: burstT, dur: 460 });
      pushParticles(list, destX, destY, 22, auraPal, {
        born: burstT + 20, speedMin: 30, speedMax: 140, sizeMin: 3, sizeMax: 7, durMin: 360, durMax: 680, gravity: -80, shape: prof.hasHeal ? "star" : "spark"
      });
    } else {
      // Arcane missile / general ranged spell bolt
      const n = Math.min(4, Math.max(1, prof.count || 1));
      for (let i = 0; i < n; i++) {
        list.push({
          kind: "arcane_bolt",
          x1: fromPt.x, y1: fromPt.y,
          x2: toPt.x, y2: toPt.y,
          curve: (i - (n - 1) / 2) * 32 + ((prof.seed % 3) - 1) * 14,
          pal,
          born: now + i * 60,
          dur: prof.flightMs
        });
      }
      const impT = now + impactMs;
      list.push({ kind: "shockwave", x: toPt.x, y: toPt.y, maxR: 54, pal, born: impT, dur: 380 });
      pushParticles(list, toPt.x, toPt.y, 18, pal, {
        born: impT, speedMin: 60, speedMax: 190, sizeMin: 2.5, sizeMax: 6, durMin: 260, durMax: 520, gravity: 10, shape: "star"
      });
    }

    // 3. Reverse Siphon Orbs (Vampiric Touch, Divine Smite, Drain abilities)
    if (prof.siphon && (fromPt.x !== toPt.x || fromPt.y !== toPt.y)) {
      const drainPal = prof.palKey === "radiant" ? PALETTES.radiant : PALETTES.blood;
      for (let i = 0; i < 4; i++) {
        list.push({
          kind: "arcane_bolt",
          x1: toPt.x, y1: toPt.y,
          x2: fromPt.x, y2: fromPt.y,
          curve: (i - 1.5) * 26,
          pal: drainPal,
          born: now + impactMs + i * 50,
          dur: 300
        });
      }
    }

    return { impactMs, profile: prof };
  }

  function flightMsOr(v, fallback) {
    return typeof v === "number" && v > 0 ? v : fallback;
  }

  // Render animated persistent AoE spell ground zones (Boiling Oil, Acid Gate, Frost, Webs, etc.)
  function renderZones(ctx, s, tileSize, now = performance.now()) {
    if (!s || !Array.isArray(s.zones) || s.zones.length === 0) return;
    const T = tileSize || TILE;

    for (const z of s.zones) {
      if (z.born && now < z.born) continue;
      const age = z.born ? Math.max(0, now - z.born) : 500;
      const fadeIn = Math.min(1, age / 240);
      const haz = z.hazard || "fire";

      ctx.save();
      ctx.globalAlpha = fadeIn;

      // Track bounding box for clean pill label at top center
      let minX = Infinity, maxX = -Infinity, minY = Infinity;
      for (const key of z.tiles) {
        const [zx, zy] = key.split(",").map(Number);
        if (zx < minX) minX = zx;
        if (zx > maxX) maxX = zx;
        if (zy < minY) minY = zy;

        const px = zx * T;
        const py = zy * T;
        const cx = px + T * 0.5;
        const cy = py + T * 0.5;
        const cellSeed = (zx * 73856093 ^ zy * 19349663) >>> 0;

        if (haz === "oil") {
          // Rich glossy YELLOW-GOLD Boiling Oil slick with swelling/popping bubbles & hot steam!
          const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, T * 0.62);
          g.addColorStop(0, "rgba(250, 204, 21, 0.56)");
          g.addColorStop(0.6, "rgba(234, 179, 8, 0.44)");
          g.addColorStop(1, "rgba(161, 98, 7, 0.22)");
          ctx.fillStyle = g;
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);

          // Glossy golden puddle lobes
          ctx.fillStyle = "rgba(254, 240, 138, 0.28)";
          for (let b = 0; b < 2; b++) {
            const ox = (((cellSeed >> (b * 4)) & 15) - 7.5) * 2.4;
            const oy = (((cellSeed >> (b * 4 + 8)) & 15) - 7.5) * 2.4;
            const rx = 18 + ((cellSeed >> (b * 3)) & 7);
            const ry = 12 + ((cellSeed >> (b * 5)) & 5);
            ctx.beginPath();
            ctx.ellipse(cx + ox, cy + oy, rx, ry, ((cellSeed + b) % 5) * 0.4, 0, Math.PI * 2);
            ctx.fill();
          }

          // Animated yellow boiling oil bubbles swelling & popping continuously
          for (let i = 0; i < 4; i++) {
            const phase = ((now / (650 + ((cellSeed + i * 31) % 320)) + (cellSeed % 17) * 0.11 + i * 0.27) % 1);
            const bx = px + 16 + (((cellSeed * (i + 3)) % 49));
            const by = py + 16 + (((cellSeed * (i + 7)) % 49));
            const br = 2.5 + phase * 9.5;
            const alpha = phase < 0.78 ? 0.85 : Math.max(0, (1 - phase) / 0.22);

            ctx.fillStyle = `rgba(253, 224, 71, ${0.42 * alpha})`;
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = `rgba(254, 249, 195, ${0.9 * alpha})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, Math.PI * 2);
            ctx.stroke();

            if (phase < 0.78) {
              ctx.fillStyle = `rgba(255, 255, 255, ${0.75 * alpha})`;
              ctx.beginPath();
              ctx.arc(bx - br * 0.32, by - br * 0.32, Math.max(1, br * 0.22), 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Curling hot steam wisps rising off boiling oil
          for (let sIdx = 0; sIdx < 2; sIdx++) {
            const sp = ((now / 1400 + (cellSeed % 11) * 0.13 + sIdx * 0.5) % 1);
            const sx = cx + (sIdx === 0 ? -12 : 12) + Math.sin(sp * 6 + sIdx) * 5;
            const sy = cy + 8 - sp * 28;
            ctx.fillStyle = `rgba(254, 249, 195, ${(1 - sp) * 0.26})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 4 + sp * 5, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.strokeStyle = "rgba(250, 204, 21, 0.72)";
          ctx.lineWidth = 1.8;
          ctx.strokeRect(px + 2, py + 2, T - 4, T - 4);
        } else if (haz === "fire") {
          ctx.fillStyle = "rgba(234, 88, 12, 0.34)";
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);
          for (let f = 0; f < 4; f++) {
            const p = ((now / (480 + f * 90) + (cellSeed % 13) * 0.15 + f * 0.25) % 1);
            const fx = px + 15 + ((cellSeed + f * 19) % 50);
            const fy = py + T - 14 - p * 28;
            const fr = 6 + (1 - p) * 7;
            ctx.fillStyle = f % 2 === 0 ? `rgba(250, 204, 21, ${(1 - p) * 0.8})` : `rgba(249, 115, 22, ${(1 - p) * 0.8})`;
            ctx.beginPath();
            ctx.moveTo(fx - fr * 0.6, fy + fr * 0.6);
            ctx.quadraticCurveTo(fx, fy - fr * 1.3, fx + fr * 0.6, fy + fr * 0.6);
            ctx.closePath();
            ctx.fill();
          }
          ctx.strokeStyle = "rgba(249, 115, 22, 0.7)";
          ctx.lineWidth = 1.6;
          ctx.strokeRect(px + 2, py + 2, T - 4, T - 4);
        } else if (haz === "acid") {
          ctx.fillStyle = "rgba(132, 204, 22, 0.34)";
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);
          for (let i = 0; i < 4; i++) {
            const ph = ((now / 720 + (cellSeed % 19) * 0.09 + i * 0.26) % 1);
            const bx = px + 14 + ((cellSeed * (i + 2)) % 52);
            const by = py + 14 + ((cellSeed * (i + 5)) % 52);
            ctx.strokeStyle = `rgba(236, 252, 203, ${(1 - ph) * 0.85})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(bx, by, 2 + ph * 8, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.strokeStyle = "rgba(163, 230, 53, 0.72)";
          ctx.lineWidth = 1.6;
          ctx.strokeRect(px + 2, py + 2, T - 4, T - 4);
        } else if (haz === "frost") {
          ctx.fillStyle = "rgba(56, 189, 248, 0.28)";
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);
          ctx.strokeStyle = "rgba(224, 242, 254, 0.7)";
          ctx.lineWidth = 1.5;
          for (let c = 0; c < 3; c++) {
            const ang = (c * Math.PI) / 3 + now * 0.0005;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(ang) * 16, cy - Math.sin(ang) * 16);
            ctx.lineTo(cx + Math.cos(ang) * 16, cy + Math.sin(ang) * 16);
            ctx.stroke();
          }
          ctx.strokeStyle = "rgba(56, 189, 248, 0.75)";
          ctx.strokeRect(px + 2, py + 2, T - 4, T - 4);
        } else if (haz === "poison") {
          ctx.fillStyle = "rgba(34, 197, 94, 0.30)";
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);
          for (let m = 0; m < 3; m++) {
            const mp = ((now / 1100 + m * 0.33 + (cellSeed % 9) * 0.1) % 1);
            const mx = cx + Math.sin(mp * 5 + m) * 18;
            const my = cy + 12 - mp * 26;
            ctx.fillStyle = `rgba(134, 239, 172, ${(1 - mp) * 0.48})`;
            ctx.beginPath();
            ctx.arc(mx, my, 6 + mp * 8, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.strokeStyle = "rgba(74, 222, 128, 0.65)";
          ctx.strokeRect(px + 2, py + 2, T - 4, T - 4);
        } else if (haz === "web") {
          ctx.fillStyle = "rgba(226, 232, 240, 0.16)";
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);
          ctx.strokeStyle = "rgba(241, 245, 249, 0.65)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(px + 6, py + 6); ctx.lineTo(px + T - 6, py + T - 6);
          ctx.moveTo(px + T - 6, py + 6); ctx.lineTo(px + 6, py + T - 6);
          ctx.moveTo(cx, py + 4); ctx.lineTo(cx, py + T - 4);
          ctx.moveTo(px + 4, cy); ctx.lineTo(px + T - 4, cy);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx, cy, 18 + Math.sin(now / 380) * 1.5, 0, Math.PI * 2);
          ctx.stroke();
        } else if (haz === "necrotic") {
          ctx.fillStyle = "rgba(88, 28, 135, 0.36)";
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);
          const pulse = 0.5 + 0.5 * Math.sin(now / 340 + cellSeed);
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.42 + pulse * 0.35})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, cy, 18 + pulse * 6, 0, Math.PI * 2);
          ctx.stroke();
          for (let w = 0; w < 3; w++) {
            const wp = ((now / 1200 + w * 0.33 + (cellSeed % 11) * 0.1) % 1);
            const wx = cx + Math.sin(wp * 6 + w * 2.1) * 18;
            const wy = cy + 16 - wp * 34;
            ctx.fillStyle = w % 2 === 0
              ? `rgba(74, 222, 128, ${(1 - wp) * 0.65})`
              : `rgba(192, 132, 252, ${(1 - wp) * 0.7})`;
            ctx.beginPath();
            ctx.arc(wx, wy, 3 + wp * 4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.strokeStyle = "rgba(192, 132, 252, 0.68)";
          ctx.strokeRect(px + 2, py + 2, T - 4, T - 4);
        } else if (haz === "gravity" || haz === "shadow") {
          ctx.fillStyle = haz === "gravity" ? "rgba(79, 70, 229, 0.32)" : "rgba(88, 28, 135, 0.38)";
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);
          const rot = (now / 900) % (Math.PI * 2);
          ctx.strokeStyle = haz === "gravity" ? "rgba(165, 180, 252, 0.72)" : "rgba(216, 180, 254, 0.68)";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(cx, cy, 20, rot, rot + Math.PI * 1.35);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx, cy, 11, -rot, -rot + Math.PI * 1.2);
          ctx.stroke();
        } else {
          // psychic, radiant, swarm
          const pal = PALETTES[haz] || PALETTES.radiant;
          ctx.fillStyle = hexToRgba(pal.primary, 0.28);
          ctx.fillRect(px + 2, py + 2, T - 4, T - 4);
          const pulse = 0.5 + 0.5 * Math.sin(now / 260 + zx + zy);
          ctx.strokeStyle = hexToRgba(pal.glow, 0.4 + pulse * 0.4);
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(cx, cy, 14 + pulse * 8, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (isFinite(minX) && isFinite(minY)) {
        const lx = ((minX + maxX + 1) * 0.5) * T;
        const ly = Math.max(12, minY * T + 8);
        const tag = `${z.label || "Zone"} (${z.turns}t)`;
        ctx.font = "bold 10px sans-serif";
        const tw = Math.min(180, Math.max(66, ctx.measureText(tag).width + 14));
        ctx.fillStyle = "rgba(12, 10, 9, 0.86)";
        ctx.fillRect(lx - tw / 2, ly - 8, tw, 15);
        ctx.strokeStyle = haz === "oil" ? "#facc15" : "rgba(251, 191, 36, 0.75)";
        ctx.lineWidth = 1;
        ctx.strokeRect(lx - tw / 2, ly - 8, tw, 15);
        ctx.fillStyle = haz === "oil" ? "#fef08a" : "#fef3c7";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tag, lx, ly);
      }

      ctx.restore();
    }
  }

  // Subtle active buff & status cues directly on Hero & Enemy tokens
  function renderTokenAuras(ctx, s, activeCombat, tileSize, now = performance.now()) {
    if (!s || !activeCombat) return;
    const T = tileSize || TILE;
    const hx = (s.hero.vx + 0.5) * T;
    const hy = (s.hero.vy + 0.5) * T;

    // Hero auras (Rage, Wild Shape, Overcharge)
    if (activeCombat.rageActive) {
      ctx.save();
      const rot = now / 350;
      ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) {
        const a = rot + (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.arc(hx, hy, 36, a, a + 0.75);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (activeCombat.wildShapeActive) {
      ctx.save();
      ctx.strokeStyle = "rgba(52, 211, 153, 0.85)";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(hx, hy, 38, now / 600, now / 600 + Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (activeCombat.overchargeTurns > 0 || activeCombat.nextSpellDouble) {
      ctx.save();
      for (let i = 0; i < 4; i++) {
        const a = now / 280 + (i * Math.PI) / 2;
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(hx + Math.cos(a) * 37, hy + Math.sin(a) * 37, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Companion auras (Rage, Wild Shape, Overcharge, Reflect)
    for (const c of (s.companions || [])) {
      if (!c || c.hp <= 0) continue;
      const cx = (c.vx + 0.5) * T;
      const cy = (c.vy + 0.5) * T;
      const cr = Math.round(26 * (c.formScale || 1));
      if (c.rageActive) {
        ctx.save();
        const rot = now / 350;
        ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
        ctx.lineWidth = 2.4;
        for (let i = 0; i < 3; i++) {
          const a = rot + (i * Math.PI * 2) / 3;
          ctx.beginPath();
          ctx.arc(cx, cy, cr + 6, a, a + 0.75);
          ctx.stroke();
        }
        ctx.restore();
      }
      if (c.wildShapeActive) {
        ctx.save();
        ctx.strokeStyle = "rgba(52, 211, 153, 0.88)";
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, cr + 7, now / 600, now / 600 + Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if ((c.overchargeTurns || 0) > 0 || c.nextSpellDouble || c.empowerNextSpell) {
        ctx.save();
        for (let i = 0; i < 4; i++) {
          const a = now / 280 + (i * Math.PI) / 2;
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * (cr + 7), cy + Math.sin(a) * (cr + 7), 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if ((c.reflectTurns || 0) > 0) {
        ctx.save();
        ctx.strokeStyle = "rgba(250, 204, 21, 0.78)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, cr + 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Enemy debuff indicators (Stun stars, Root shackles, Burn/Oil embers, Hunter's Mark)
    const livingEnemies = (s.enemies || []).filter(e => e.hp > 0);
    for (const e of livingEnemies) {
      const sz = Math.max(1, Math.min(3, e.sizeTiles || 1));
      const ex = (e.vx + sz * 0.5) * T;
      const ey = (e.vy + sz * 0.5) * T;
      const er = sz > 1 ? (sz * T * 0.44) : (e.isBoss ? 35 : 29);

      if (activeCombat.stunned > 0 || (e.stunned || 0) > 0) {
        ctx.save();
        for (let i = 0; i < 3; i++) {
          const a = now / 240 + (i * Math.PI * 2) / 3;
          const sx = ex + Math.cos(a) * 20;
          const sy = ey - er - 8 + Math.sin(a) * 5;
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(sx, sy, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (activeCombat.rooted > 0 || e.rooted > 0) {
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(ex - er - 3, ey + er - 12, (er + 3) * 2, 10);
        ctx.restore();
      }
      if (activeCombat.huntersMark && e === s.enemy) {
        ctx.save();
        const r = er + 7;
        ctx.strokeStyle = "rgba(250, 204, 21, 0.9)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ex - r - 5, ey); ctx.lineTo(ex - r + 5, ey);
        ctx.moveTo(ex + r - 5, ey); ctx.lineTo(ex + r + 5, ey);
        ctx.moveTo(ex, ey - r - 5); ctx.lineTo(ex, ey - r + 5);
        ctx.moveTo(ex, ey + r - 5); ctx.lineTo(ex, ey + r + 5);
        ctx.stroke();
        ctx.restore();
      }
      if (activeCombat.grandHex && e === s.enemy) {
        ctx.save();
        ctx.strokeStyle = "rgba(192, 132, 252, 0.78)";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(ex, ey, er + 8, -now / 450, -now / 450 + Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (activeCombat.dot && activeCombat.dot.turns > 0 && e === s.enemy) {
        ctx.save();
        for (let k = 0; k < 3; k++) {
          const ep = ((now / 700 + k * 0.33) % 1);
          const fx = ex + Math.sin(ep * 6 + k * 2) * (er * 0.65);
          const fy = ey + er * 0.3 - ep * er * 1.4;
          ctx.fillStyle = `rgba(250, 204, 21, ${(1 - ep) * 0.75})`;
          ctx.beginPath();
          ctx.arc(fx, fy, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  // Render active multi-stage Canvas 2D VFX (projectiles, oil globs, bolts, slashes, particles, runes)
  function renderEffects(ctx, vtt, now = performance.now()) {
    if (!vtt || !Array.isArray(vtt.vfxList) || vtt.vfxList.length === 0) return;
    vtt.vfxList = vtt.vfxList.filter(f => now < f.born + f.dur);

    for (const f of vtt.vfxList) {
      if (now < f.born) continue;
      const p = Math.max(0, Math.min(1, (now - f.born) / Math.max(1, f.dur)));
      const pal = f.pal || PALETTES.arcane;

      ctx.save();
      if (f.kind === "theurge") {
        window.OAKHAVEN.TheurgeVFX.draw(ctx, f, p);
      } else if (f.kind === "steel_whirlwind") {
        ctx.globalAlpha = 1 - p * 0.8;
        ctx.translate(f.x, f.y);
        const rot = p * Math.PI * 3.5;
        const rBase = Math.max(32, (f.maxR || 95) * (0.55 + p * 0.45));
        for (let a = 0; a < 3; a++) {
          const sa = rot + (a * Math.PI * 2) / 3;
          ctx.strokeStyle = a % 2 === 0 ? pal.glow : (f.accentPal?.primary || pal.primary);
          ctx.lineWidth = (9 - a * 2) * (1 - p * 0.5);
          ctx.beginPath();
          ctx.arc(0, 0, rBase - a * 12, sa, sa + Math.PI * 0.85);
          ctx.stroke();
        }
      } else if (f.kind === "chain_tether") {
        ctx.globalAlpha = Math.sin(Math.min(1, p) * Math.PI) * 0.95;
        const dx = f.x2 - f.x1, dy = f.y2 - f.y1;
        const ext = p < 0.45 ? (p / 0.45) : 1;
        const ex = f.x1 + dx * ext, ey = f.y1 + dy * ext;
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 4]);
        ctx.beginPath();
        ctx.moveTo(f.x1, f.y1);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        ctx.arc(ex, ey, 6, 0, Math.PI * 2);
        ctx.fill();
      } else if (f.kind === "glob_arc") {
        // Parabolic launch of a big glossy Boiling Oil (or liquid) glob with trailing drips!
        const cx = lerp(f.x1, f.x2, p);
        const cy = lerp(f.y1, f.y2, p) - Math.sin(p * Math.PI) * (f.arcH || 60);

        // Trailing droplets behind glob
        for (let t = 1; t <= 6; t++) {
          const tp = Math.max(0, p - t * 0.055);
          const tx = lerp(f.x1, f.x2, tp);
          const ty = lerp(f.y1, f.y2, tp) - Math.sin(tp * Math.PI) * (f.arcH || 60);
          const tr = Math.max(2, (f.radius || 16) * (1 - t * 0.14));
          ctx.fillStyle = hexToRgba(t % 2 === 0 ? pal.secondary : pal.primary, (1 - t * 0.14) * 0.75);
          ctx.beginPath();
          ctx.arc(tx, ty + t * 2, tr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Outer boiling yellow glow
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, (f.radius || 17) * 1.9);
        g.addColorStop(0, hexToRgba(pal.glow, 0.95));
        g.addColorStop(0.55, hexToRgba(pal.secondary, 0.75));
        g.addColorStop(1, hexToRgba(pal.primary, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, (f.radius || 17) * 1.9, 0, Math.PI * 2);
        ctx.fill();

        // Wobbling glossy oil glob body
        const wob = Math.sin(now / 45) * 2.2;
        ctx.fillStyle = pal.secondary;
        ctx.beginPath();
        ctx.ellipse(cx, cy, (f.radius || 17) + wob, (f.radius || 17) - wob * 0.7, p * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Bright specular highlight on glob
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(cx - 5, cy - 5, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (f.kind === "fireball_arc" || f.kind === "stream_arc") {
        const cx = lerp(f.x1, f.x2, p);
        const cy = lerp(f.y1, f.y2, p) - Math.sin(p * Math.PI) * (f.arcH || 36);
        for (let t = 1; t <= 5; t++) {
          const tp = Math.max(0, p - t * 0.05);
          const tx = lerp(f.x1, f.x2, tp);
          const ty = lerp(f.y1, f.y2, tp) - Math.sin(tp * Math.PI) * (f.arcH || 36);
          ctx.fillStyle = hexToRgba(pal.primary, (1 - t * 0.17) * 0.7);
          ctx.beginPath();
          ctx.arc(tx, ty, Math.max(2, 12 - t * 1.8), 0, Math.PI * 2);
          ctx.fill();
        }
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 24);
        g.addColorStop(0, pal.glow);
        g.addColorStop(0.5, pal.primary);
        g.addColorStop(1, hexToRgba(pal.secondary, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.fill();
      } else if (f.kind === "arcane_bolt" || f.kind === "shard_bolt" || f.kind === "arrow_bolt") {
        const mx = (f.x1 + f.x2) * 0.5;
        const my = (f.y1 + f.y2) * 0.5;
        const dx = f.x2 - f.x1;
        const dy = f.y2 - f.y1;
        const len = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / len, ny = dx / len;
        const cpx = mx + nx * (f.curve || 0);
        const cpy = my + ny * (f.curve || 0);
        const omt = 1 - p;
        const cx = omt * omt * f.x1 + 2 * omt * p * cpx + p * p * f.x2;
        const cy = omt * omt * f.y1 + 2 * omt * p * cpy + p * p * f.y2;

        // Trail
        const tp = Math.max(0, p - 0.18);
        const tomt = 1 - tp;
        const tx = tomt * tomt * f.x1 + 2 * tomt * tp * cpx + tp * tp * f.x2;
        const ty = tomt * tomt * f.y1 + 2 * tomt * tp * cpy + tp * tp * f.y2;
        ctx.strokeStyle = hexToRgba(pal.primary, 0.85);
        ctx.lineWidth = f.kind === "arrow_bolt" ? 3 : 5;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        // Head
        const ang = Math.atan2(cy - ty, cx - tx);
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.fillStyle = pal.glow;
        if (f.kind === "shard_bolt" || f.kind === "arrow_bolt") {
          ctx.beginPath();
          ctx.moveTo(12, 0); ctx.lineTo(-8, 5); ctx.lineTo(-4, 0); ctx.lineTo(-8, -5);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (f.kind === "lightning_bolt") {
        ctx.globalAlpha = 1 - p;
        const segs = 9;
        const dx = f.x2 - f.x1, dy = f.y2 - f.y1;
        const len = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / len, ny = dx / len;
        const drawFork = (width, color) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(f.x1, f.y1);
          for (let i = 1; i < segs; i++) {
            const t = i / segs;
            const jitter = Math.sin(f.seed * 0.1 + i * 7.3 + Math.floor(now / 45) * 3.1) * 18;
            ctx.lineTo(f.x1 + dx * t + nx * jitter, f.y1 + dy * t + ny * jitter);
          }
          ctx.lineTo(f.x2, f.y2);
          ctx.stroke();
        };
        drawFork(9 * (1 - p) + 2, hexToRgba(pal.primary, 0.45));
        drawFork(4 * (1 - p) + 1.5, pal.glow);
      } else if (f.kind === "tendril_beam") {
        ctx.globalAlpha = 1 - p * 0.8;
        const segs = 12;
        const dx = f.x2 - f.x1, dy = f.y2 - f.y1;
        const len = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / len, ny = dx / len;
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 4.5 * (1 - p * 0.5);
        ctx.beginPath();
        ctx.moveTo(f.x1, f.y1);
        for (let i = 1; i <= segs; i++) {
          const t = i / segs;
          const wave = Math.sin(t * Math.PI * 3 + now / 70 + f.seed) * 14 * Math.sin(t * Math.PI);
          ctx.lineTo(f.x1 + dx * t + nx * wave, f.y1 + dy * t + ny * wave);
        }
        ctx.stroke();
      } else if (f.kind === "beam") {
        ctx.globalAlpha = 1 - p;
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = (f.width || 8) * (1 - p) + 2;
        ctx.beginPath();
        ctx.moveTo(f.x1, f.y1);
        ctx.lineTo(f.x2, f.y2);
        ctx.stroke();
      } else if (f.kind === "sky_pillar") {
        ctx.globalAlpha = Math.sin(p * Math.PI);
        const w = (f.width || 44) * (1 - p * 0.3);
        const g = ctx.createLinearGradient(f.x - w, 0, f.x + w, 0);
        g.addColorStop(0, hexToRgba(pal.primary, 0));
        g.addColorStop(0.5, hexToRgba(pal.glow, 0.85));
        g.addColorStop(1, hexToRgba(pal.primary, 0));
        ctx.fillStyle = g;
        ctx.fillRect(f.x - w, 0, w * 2, f.y + 18);
      } else if (f.kind === "slash") {
        ctx.globalAlpha = 1 - p;
        ctx.translate(f.x2, f.y2);
        ctx.rotate(f.angle || 0);
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 6 * (1 - p) + 2;
        ctx.beginPath();
        ctx.arc(0, 0, (f.size || 40) + p * 12, -Math.PI * 0.55, Math.PI * 0.55);
        ctx.stroke();
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, (f.size || 40) - 6 + p * 10, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
      } else if (f.kind === "shockwave" || f.kind === "cast_ring" || f.kind === "frost_nova") {
        ctx.globalAlpha = 1 - p;
        const r = 10 + p * (f.maxR || 64);
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = (f.kind === "cast_ring" ? 3 : 6) * (1 - p) + 1.5;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = hexToRgba(pal.glow, 0.8);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        if (f.kind === "frost_nova") {
          for (let s = 0; s < 6; s++) {
            const a = (s * Math.PI) / 3 + p * 0.6;
            ctx.beginPath();
            ctx.moveTo(f.x + Math.cos(a) * (r * 0.4), f.y + Math.sin(a) * (r * 0.4));
            ctx.lineTo(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r);
            ctx.stroke();
          }
        }
      } else if (f.kind === "rune_circle") {
        ctx.globalAlpha = Math.sin(p * Math.PI);
        const r = f.radius || 42;
        const rot = p * Math.PI * 2;
        ctx.translate(f.x, f.y);
        ctx.rotate(rot);
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.primary;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const x = Math.cos(a) * r, y = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      } else if (f.kind === "screen_flash") {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const w = ctx.canvas?.width || 1200;
        const h = ctx.canvas?.height || 800;
        ctx.globalAlpha = Math.sin(p * Math.PI) * (f.alpha || 0.32);
        const g = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
        g.addColorStop(0, hexToRgba(pal.glow, 0.25));
        g.addColorStop(0.6, hexToRgba(pal.primary, 0.65));
        g.addColorStop(1, hexToRgba(pal.dark, 0.9));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      } else if (f.kind === "epic_sigil") {
        ctx.globalAlpha = Math.sin(Math.min(1, p) * Math.PI) * 0.95;
        const r = (f.radius || 96) * (0.7 + Math.min(0.35, p * 0.6));
        const sides = f.sides || 8;
        ctx.translate(f.x, f.y);
        // Outer halo glow
        const g = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r * 1.15);
        g.addColorStop(0, hexToRgba(pal.glow, 0.35));
        g.addColorStop(0.65, hexToRgba(pal.primary, 0.18));
        g.addColorStop(1, hexToRgba(pal.secondary, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
        ctx.fill();

        // Outer rotating ring & spokes
        ctx.save();
        ctx.rotate(p * Math.PI * 1.5);
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
          const a = (i * Math.PI * 2) / sides;
          ctx.moveTo(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45);
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.stroke();
        ctx.restore();

        // Inner counter-rotating polygon star
        ctx.save();
        ctx.rotate(-p * Math.PI * 2);
        ctx.strokeStyle = pal.secondary;
        ctx.lineWidth = 2.6;
        for (let pass = 0; pass < 2; pass++) {
          ctx.beginPath();
          const pts = Math.max(3, Math.floor(sides / 2));
          for (let i = 0; i <= pts; i++) {
            const a = (i * Math.PI * 2) / pts + pass * (Math.PI / pts);
            const rx = Math.cos(a) * r * 0.78, ry = Math.sin(a) * r * 0.78;
            if (i === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
          }
          ctx.stroke();
        }
        ctx.restore();
      } else if (f.kind === "epic_meteor") {
        const cx = lerp(f.x1, f.x2, p);
        const cy = lerp(f.y1, f.y2, p);
        for (let t = 1; t <= 8; t++) {
          const tp = Math.max(0, p - t * 0.04);
          const tx = lerp(f.x1, f.x2, tp);
          const ty = lerp(f.y1, f.y2, tp);
          ctx.fillStyle = hexToRgba(t % 2 === 0 ? pal.glow : pal.primary, (1 - t * 0.11) * 0.85);
          ctx.beginPath();
          ctx.arc(tx, ty, Math.max(4, (f.size || 28) * (1 - t * 0.1)), 0, Math.PI * 2);
          ctx.fill();
        }
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, (f.size || 28) * 1.9);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.4, pal.glow);
        g.addColorStop(0.75, pal.primary);
        g.addColorStop(1, hexToRgba(pal.secondary, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, (f.size || 28) * 1.9, 0, Math.PI * 2);
        ctx.fill();
      } else if (f.kind === "epic_scythe") {
        ctx.globalAlpha = 1 - p * 0.88;
        ctx.translate(f.x2, f.y2);
        ctx.rotate(f.angle || 0);
        const sz = (f.size || 92) + p * 26;
        ctx.strokeStyle = hexToRgba(pal.primary, 0.5);
        ctx.lineWidth = 18 * (1 - p) + 4;
        ctx.beginPath();
        ctx.arc(0, 0, sz, -Math.PI * 0.68, Math.PI * 0.68);
        ctx.stroke();
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 8 * (1 - p) + 2;
        ctx.beginPath();
        ctx.arc(0, 0, sz, -Math.PI * 0.65, Math.PI * 0.65);
        ctx.stroke();
      } else if (f.kind === "epic_fissure") {
        ctx.globalAlpha = 1 - p;
        const maxR = f.maxR || 135;
        const rays = f.rays || 7;
        for (let r = 0; r < rays; r++) {
          const baseA = (r * Math.PI * 2) / rays + (f.seed || 1) * 0.3;
          ctx.strokeStyle = pal.primary;
          ctx.lineWidth = 5 * (1 - p * 0.4);
          ctx.beginPath();
          ctx.moveTo(f.x, f.y);
          for (let seg = 1; seg <= 4; seg++) {
            const dist = (maxR * Math.min(1, p * 2.2) * seg) / 4;
            const jit = Math.sin(r * 5.7 + seg * 3.1) * 0.22;
            ctx.lineTo(f.x + Math.cos(baseA + jit) * dist, f.y + Math.sin(baseA + jit) * dist);
          }
          ctx.stroke();
        }
      } else if (f.kind === "epic_vortex") {
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.95;
        ctx.translate(f.x, f.y);
        const maxR = f.radius || 108;
        const spin = p * Math.PI * 5 * (f.reverse ? -1 : 1);
        for (let arm = 0; arm < 5; arm++) {
          ctx.strokeStyle = arm % 2 === 0 ? pal.glow : pal.primary;
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (let s = 0; s <= 18; s++) {
            const t = s / 18;
            const rad = lerp(maxR, 6, t) * (1 - p * 0.25);
            const a = spin + (arm * Math.PI * 2) / 5 + t * Math.PI * 1.4;
            const vx = Math.cos(a) * rad, vy = Math.sin(a) * rad;
            if (s === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
          }
          ctx.stroke();
        }
      } else if (f.kind === "epic_dome") {
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.92;
        const r = (f.radius || 90) * (0.8 + p * 0.3);
        const g = ctx.createRadialGradient(f.x, f.y, r * 0.25, f.x, f.y, r);
        g.addColorStop(0, hexToRgba(pal.glow, 0.15));
        g.addColorStop(0.75, hexToRgba(pal.primary, 0.42));
        g.addColorStop(1, hexToRgba(pal.glow, 0.8));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
          const a = (i * Math.PI) / 3 + p * 0.7;
          const hx = f.x + Math.cos(a) * r, hy = f.y + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
        }
        ctx.stroke();
      } else if (f.kind === "epic_cone") {
        ctx.globalAlpha = (1 - p * 0.85) * 0.85;
        const ang = Math.atan2(f.y2 - f.y1, f.x2 - f.x1);
        const dist = Math.max(130, Math.hypot(f.x2 - f.x1, f.y2 - f.y1) + 45) * Math.min(1, p * 2.1);
        const spread = f.spread || 0.52;
        const g = ctx.createRadialGradient(f.x1, f.y1, 10, f.x1, f.y1, dist);
        g.addColorStop(0, pal.glow);
        g.addColorStop(0.55, hexToRgba(pal.primary, 0.78));
        g.addColorStop(1, hexToRgba(pal.secondary, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(f.x1, f.y1);
        ctx.arc(f.x1, f.y1, dist, ang - spread, ang + spread);
        ctx.closePath();
        ctx.fill();
      } else if (f.kind === "epic_clock") {
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.95;
        const r = f.radius || 105;
        ctx.translate(f.x, f.y);
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        for (let t = 0; t < 12; t++) {
          const a = (t * Math.PI) / 6;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82);
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          ctx.stroke();
        }
        // Sweeping minute & hour hands
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(p * Math.PI * 4) * r * 0.72, Math.sin(p * Math.PI * 4) * r * 0.72);
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(p * Math.PI * 1.2) * r * 0.48, Math.sin(p * Math.PI * 1.2) * r * 0.48);
        ctx.stroke();
      } else if (f.kind === "particle") {
        const dt = (now - f.born) / 1000;
        const px = f.x + f.vx * dt;
        const py = f.y + f.vy * dt + 0.5 * (f.gravity || 0) * dt * dt;
        ctx.globalAlpha = 1 - p * p;
        ctx.fillStyle = f.color;
        if (f.shape === "shard") {
          ctx.translate(px, py);
          ctx.rotate(f.rot + (f.vrot || 0) * dt);
          ctx.beginPath();
          ctx.moveTo(0, -f.size * 1.4); ctx.lineTo(f.size * 0.7, 0);
          ctx.lineTo(0, f.size * 1.4); ctx.lineTo(-f.size * 0.7, 0);
          ctx.closePath();
          ctx.fill();
        } else if (f.shape === "star") {
          ctx.translate(px, py);
          ctx.rotate(f.rot + (f.vrot || 0) * dt);
          ctx.fillRect(-f.size, -f.size * 0.3, f.size * 2, f.size * 0.6);
          ctx.fillRect(-f.size * 0.3, -f.size, f.size * 0.6, f.size * 2);
        } else if (f.shape === "ring") {
          ctx.strokeStyle = f.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, f.size * (1 + p), 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, f.size * (1 - p * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  window.OAKHAVEN.CombatVFX = {
    PALETTES,
    resolveHazardType,
    getTargeting,
    getSpellSummary,
    getAbilitySummary,
    buildProfile,
    play,
    renderZones,
    renderTokenAuras,
    renderEffects
  };
})();
