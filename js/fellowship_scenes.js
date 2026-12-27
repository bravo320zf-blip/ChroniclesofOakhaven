/* Cinematic companion questions & random party-dilemma encounters while walking. */
(function (O) {
  "use strict";

  const SAFE_COOLDOWN_STEPS = 14;
  const WILD_COOLDOWN_STEPS = 22;
  const QUESTION_CHANCE = 0.24;
  const DILEMMA_CHANCE = 0.14;

  const TOWN_VIGNETTES = [
    "Lanterns sway gently above the cobbles of {place} as {name} slows their pace beside you.",
    "Near a quiet stone fountain in {place}, {name} falls into step at your shoulder.",
    "The market murmur of {place} softens for a moment as {name} glances your way.",
    "Paused beneath a timber archway in {place}, {name} adjusts their pack and catches your eye.",
    "Warm hearth-smoke drifts across the lane in {place} as {name} clears their throat softly."
  ];

  const FINALE_VIGNETTES = [
    "As you walk through {place}, {name} stops and lets out a long, quiet breath—as if a weight carried for miles has finally settled.",
    "In the calm of {place}, {name} turns to you with a look you haven't seen since you first met.",
    "Beside the evening lamps of {place}, {name} reaches into their coat and motions for you to pause a moment."
  ];

  const VALUE_HINTS = {
    care: "looks toward the people who might get hurt",
    duty: "straightens up, minding the law and the oath",
    profit: "weighs what the moment might cost—or pay",
    valor: "sets a hand near their hilt, ready to step forward",
    lore: "studies the details everyone else overlooked",
    freedom: "smirks slightly, favoring the unbound path"
  };

  let stepsSinceScene = 0;

  function trustTier(n) {
    if (n >= 75) return "Sworn";
    if (n >= 50) return "Devoted";
    if (n >= 25) return "Trusted";
    if (n <= -25) return "Wary";
    return "Acquainted";
  }

  function el(parent, tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    parent.appendChild(node);
    return node;
  }

  function getDialog() {
    let dlg = document.getElementById("fellowship-scene-dialog");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "fellowship-scene-dialog";
      dlg.setAttribute("aria-label", "Fellowship moment");
      document.body.appendChild(dlg);
    }
    dlg.onkeydown = e => e.stopPropagation();
    return dlg;
  }

  function applyEffect(ctx, eff) {
    const notes = [];
    if (!eff) return notes;
    const s = ctx.state;
    if (eff.gold) {
      const before = s.gold || 0;
      s.gold = Math.max(0, before + eff.gold);
      const diff = s.gold - before;
      if (diff !== 0) notes.push((diff > 0 ? "+" : "") + diff + " GP");
    }
    if (eff.healHp) {
      const cap = ctx.maxHp ? ctx.maxHp() : s.maxHp || 20;
      s.hp = Math.min(cap, (s.hp || 0) + eff.healHp);
      notes.push("+" + eff.healHp + " HP");
    }
    if (eff.healMp) {
      const cap = ctx.maxMp ? ctx.maxMp() : s.maxMp || 10;
      s.mp = Math.min(cap, (s.mp || 0) + eff.healMp);
      notes.push("+" + eff.healMp + " MP");
    }
    if (eff.xp && ctx.grantXp) {
      ctx.grantXp(eff.xp);
      notes.push("+" + eff.xp + " XP");
    }
    if (eff.placeDelta && ctx.placeId && O.Society) {
      const loc = O.Society.town(ctx.placeId);
      if (loc) {
        const r = O.Society.record(s);
        r.places[loc.id] = Math.max(-100, Math.min(100, (r.places[loc.id] || 0) + eff.placeDelta));
        notes.push(loc.name + " " + (eff.placeDelta > 0 ? "+" : "") + eff.placeDelta);
      }
    }
    return notes;
  }

  function openCompanionScene(ctx, comp, isFinale) {
    const S = O.Society;
    if (!S || !comp) return false;
    const s = ctx.state;
    const b = S.bond(comp);
    const t = S.trait(comp);
    const placeName = ctx.placeName || "Oakhaven";
    const pool = isFinale ? FINALE_VIGNETTES : TOWN_VIGNETTES;
    const vignette = pool[Math.floor(Math.random() * pool.length)]
      .replace(/\{place\}/g, placeName)
      .replace(/\{name\}/g, comp.name);

    const dlg = getDialog();
    dlg.innerHTML = "";

    const banner = el(dlg, "header", "fs-banner");
    el(banner, "div", "fs-banner-icon", isFinale ? "✨" : "💬");
    const meta = el(banner, "div", "fs-banner-meta");
    el(meta, "div", "fs-kicker", placeName + " · Fellowship Moment");
    el(meta, "h3", "fs-title", isFinale ? comp.name + "'s Story" : "A Quiet Word with " + comp.name);

    const body = el(dlg, "div", "fs-body");
    const speaker = el(body, "div", "fs-speaker");
    const img = el(speaker, "img", "fs-speaker-img");
    img.src = comp.portraitSrc || "images/tokens/human_warrior.png";
    img.alt = comp.name;
    const info = el(speaker, "div", "fs-speaker-info");
    el(info, "div", "fs-speaker-name", comp.name);
    const sub = el(info, "div", "fs-speaker-sub",
      (comp.personality || "Stoic") + " · " + trustTier(b.trust) + " (" + S.signed(b.trust) + " Trust)");
    const bar = el(info, "div", "fs-trust-bar");
    const fill = el(bar, "div", "fs-trust-fill");
    fill.style.width = Math.max(4, Math.min(100, Math.round(((b.trust + 100) / 200) * 100))) + "%";

    const stage = el(body, "div", "fs-stage");
    el(stage, "p", "fs-prose", vignette);
    el(stage, "blockquote", "fs-quote", isFinale ? "“" + t.ending + "”" : "“" + t.question + "”");

    const actionArea = el(body, "div", "fs-choices");

    function showResolved(summaryText, deltaLabel) {
      actionArea.innerHTML = "";
      const out = el(body, "div", "fs-outcome", summaryText);
      if (deltaLabel) el(out, "div", "fs-effects", deltaLabel);
      sub.textContent = (comp.personality || "Stoic") + " · " + trustTier(b.trust) + " (" + S.signed(b.trust) + " Trust)";
      fill.style.width = Math.max(4, Math.min(100, Math.round(((b.trust + 100) / 200) * 100))) + "%";

      const footer = el(body, "div", "fs-footer");
      const doneBtn = el(footer, "button", "fs-btn-primary", "Continue");
      doneBtn.type = "button";
      doneBtn.onclick = () => {
        dlg.close();
        ctx.refreshHud?.();
      };
      doneBtn.focus();
    }

    if (isFinale) {
      const btn = el(actionArea, "button", "fs-choice");
      btn.type = "button";
      el(btn, "span", null, "Listen to the end of their story");
      el(btn, "span", "fs-badge", "+20 Trust");
      btn.onclick = () => {
        S.talk(s, comp, 2);
        ctx.persist?.();
        showResolved(comp.name + " shares the last of what they carried. The bond between you settles deeper than before.", "+20 Trust with " + comp.name);
      };
    } else {
      t.replies.forEach((reply, idx) => {
        const btn = el(actionArea, "button", "fs-choice");
        btn.type = "button";
        el(btn, "span", null, "“" + reply + "”");
        btn.onclick = () => {
          const before = b.trust;
          S.talk(s, comp, idx);
          const diff = b.trust - before;
          ctx.persist?.();
          showResolved(
            comp.name + " listens closely to your answer and nods.",
            comp.name + " " + S.signed(diff) + " Trust"
          );
        };
      });
      const footer = el(body, "div", "fs-footer");
      const laterBtn = el(footer, "button", "fs-btn-secondary", "Not right now");
      laterBtn.type = "button";
      laterBtn.onclick = () => dlg.close();
    }

    ctx.sfx?.("scroll");
    dlg.showModal();
    window.OAKHAVEN_NARRATOR?.speakAs(comp.id, isFinale ? t.ending : t.question, { name: comp.name, role: comp.personality, autoOnly: true });
    return true;
  }

  function openDilemmaScene(ctx, enc) {
    const S = O.Society;
    if (!S || !enc) return false;
    const s = ctx.state;
    const placeName = ctx.placeName || "the road";
    const living = S.living(s);

    const dlg = getDialog();
    dlg.innerHTML = "";

    const banner = el(dlg, "header", "fs-banner");
    el(banner, "div", "fs-banner-icon", enc.icon || "🏮");
    const meta = el(banner, "div", "fs-banner-meta");
    el(meta, "div", "fs-kicker", (enc.setting === "safe" ? placeName : "On the Road · " + placeName) + " · Crossroads");
    el(meta, "h3", "fs-title", enc.title);

    const body = el(dlg, "div", "fs-body");
    const stage = el(body, "div", "fs-stage");
    el(stage, "p", "fs-prose", enc.scene.replace(/\{place\}/g, placeName));

    // In-character companion interjection before choosing
    const choiceValues = new Set(enc.choices.map(c => c.value));
    const commenter = living.find(c => {
      const tr = S.trait(c);
      return choiceValues.has(tr.like) || choiceValues.has(tr.dislike);
    });
    if (commenter) {
      const tr = S.trait(commenter);
      const hintVal = choiceValues.has(tr.like) ? tr.like : tr.dislike;
      const whisper = el(body, "div", "fs-whisper");
      const wImg = el(whisper, "img");
      wImg.src = commenter.portraitSrc || "images/tokens/human_warrior.png";
      wImg.alt = commenter.name;
      el(whisper, "span", null, commenter.name + " " + (VALUE_HINTS[hintVal] || "watches how you handle this") + ".");
    }

    // Live party reaction strip
    const chipMap = new Map();
    if (living.length) {
      const strip = el(body, "div", "fs-party-strip");
      for (const c of living) {
        const chip = el(strip, "div", "fs-ally-chip");
        const cImg = el(chip, "img");
        cImg.src = c.portraitSrc || "images/tokens/human_warrior.png";
        cImg.alt = c.name;
        el(chip, "span", "fs-ally-name", c.name);
        chipMap.set(c.id, chip);
      }
    }

    const choicesBox = el(body, "div", "fs-choices");
    enc.choices.forEach(ch => {
      const hasSkill = !ch.reqSkill || (ctx.hasSkill ? ctx.hasSkill(ch.reqSkill) : true);
      const btn = el(choicesBox, "button", "fs-choice");
      btn.type = "button";
      btn.disabled = !hasSkill;
      el(btn, "span", null, ch.label);
      if (ch.reqSkill) {
        el(btn, "span", "fs-badge", hasSkill ? ch.reqSkill : "Needs " + ch.reqSkill);
      }
      btn.onclick = () => {
        const beforeTrust = new Map(living.map(c => [c.id, S.bond(c).trust]));
        const pairBefore = new Map(S.pairs(s).map(p => [p.key, S.record(s).pairs[p.key] || 0]));

        S.react(s, ch.value);
        const effNotes = applyEffect(ctx, ch.effect);
        if (!Array.isArray(s.seenFellowshipEncounters)) s.seenFellowshipEncounters = [];
        if (!s.seenFellowshipEncounters.includes(enc.id)) s.seenFellowshipEncounters.push(enc.id);

        // Log to personal Nortaria history
        const r = S.record(s);
        r.history.unshift({
          day: S.day(s),
          text: enc.title + " (" + placeName + ") · " + ch.label + (effNotes.length ? " · " + effNotes.join(", ") : "")
        });
        r.history.length = Math.min(r.history.length, 36);

        // Update reaction badges on party chips
        for (const c of living) {
          const diff = S.bond(c).trust - (beforeTrust.get(c.id) || 0);
          const chip = chipMap.get(c.id);
          if (chip && diff !== 0) {
            el(chip, "span", "fs-delta " + (diff > 0 ? "fs-delta--pos" : "fs-delta--neg"), S.signed(diff) + " Trust");
          }
        }

        const pairNotes = [];
        for (const p of S.pairs(s)) {
          const diff = (S.record(s).pairs[p.key] || 0) - (pairBefore.get(p.key) || 0);
          if (diff > 0) pairNotes.push(p.a.name + " & " + p.b.name + " agree (+5 Rapport)");
          else if (diff < 0) pairNotes.push(p.a.name + " & " + p.b.name + " clash (−7 Rapport)");
        }

        choicesBox.innerHTML = "";
        const out = el(body, "div", "fs-outcome", ch.outcome);
        const allNotes = [...effNotes, ...pairNotes];
        if (allNotes.length) el(out, "div", "fs-effects", allNotes.join(" · "));

        ctx.persist?.();
        const footer = el(body, "div", "fs-footer");
        const doneBtn = el(footer, "button", "fs-btn-primary", "Continue");
        doneBtn.type = "button";
        doneBtn.onclick = () => {
          dlg.close();
          ctx.refreshHud?.();
        };
        doneBtn.focus();
      };
    });

    ctx.sfx?.("scroll");
    dlg.showModal();
    window.OAKHAVEN_NARRATOR?.speakAs("bram", enc.scene.replace(/\{place\}/g, placeName), { name: "Chronicler", autoOnly: true });
    return true;
  }

  function pickEncounter(s, isSafe) {
    const all = O.FellowshipEncounters?.LIST || [];
    const allowed = all.filter(e => isSafe ? (e.setting === "safe" || e.setting === "any") : (e.setting === "wilderness" || e.setting === "any"));
    if (!allowed.length) return null;
    const seen = Array.isArray(s.seenFellowshipEncounters) ? s.seenFellowshipEncounters : [];
    let pool = allowed.filter(e => !seen.includes(e.id));
    if (!pool.length) {
      // Reset only the matching setting pool once all have been experienced
      const allowedIds = new Set(allowed.map(e => e.id));
      s.seenFellowshipEncounters = seen.filter(id => !allowedIds.has(id));
      pool = allowed;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function openWorldForceScene(ctx, wfEnc) {
    const WE = O.WorldEconomy, S = O.Society;
    if (!WE || !S || !wfEnc) return false;
    WE.markEncountered(ctx.state, wfEnc);

    if (wfEnc.kind === "faction_skirmish" && wfEnc.units?.length >= 2) {
      const [uA, uB] = wfEnc.units;
      const hA = S.house(uA.factionId), hB = S.house(uB.factionId);
      const nameA = hA?.name || uA.factionId, nameB = hB?.name || uB.factionId;
      return openDilemmaScene(ctx, {
        id: "wf_skirmish_" + uA.id,
        title: nameA + " vs. " + nameB,
        setting: "wilderness",
        icon: "⚔️",
        scene: "Steel rings along the road near {place}! Patrols flying the banners of " + nameA + " and " + nameB + " have crossed paths and are locked in a heated standoff.",
        choices: [
          {
            label: "Stand with " + nameA,
            value: "valor",
            outcome: nameB + "'s patrol pulls back under your company's pressure. " + nameA + " salutes your timely aid.",
            effect: { xp: 18, gold: 10 }
          },
          {
            label: "Stand with " + nameB,
            value: "duty",
            outcome: nameA + "'s scouts yield the road. " + nameB + " thanks you for keeping order on the highway.",
            effect: { xp: 18, gold: 10 }
          },
          {
            label: "Step between them and broker a truce",
            value: "care",
            reqSkill: "Persuasion",
            outcome: "Both captains lower their blades and agree to a ceasefire along this stretch of road.",
            effect: { xp: 24, healMp: 6 }
          },
          {
            label: "Slip past while both sides are distracted",
            value: "freedom",
            outcome: "You skirt the ridge quietly, leaving the rival banners to settle their own quarrel.",
            effect: { xp: 8 }
          }
        ]
      });
    }

    if (wfEnc.kind === "adventurer_party" && wfEnc.unit) {
      const u = wfEnc.unit;
      const homeName = S.town(u.homeTownId)?.name || "a nearby town";
      return openDilemmaScene(ctx, {
        id: "wf_adv_" + u.id,
        title: "Fellow Adventurers on the Road",
        setting: "wilderness",
        icon: "🎒",
        scene: "A travel-stained company out of " + homeName + " pauses beside the trail near {place}, checking their packs and tending a scraped shoulder.",
        choices: [
          {
            label: "Share a healing salve and spare rations to assist them",
            value: "care",
            outcome: "They thank you warmly and insist on sharing a pouch of salvage coin from their delve.",
            effect: { gold: 12, xp: 16, placeDelta: 3 }
          },
          {
            label: "Trade road maps and monster sightings",
            value: "lore",
            outcome: "Comparing notes reveals safe campsites and patrol routes ahead.",
            effect: { xp: 18 }
          },
          {
            label: "Raise a salute and wish them good hunting",
            value: "valor",
            outcome: "Two companies pass in mutual respect, steel ready for the miles ahead.",
            effect: { healMp: 4, xp: 10 }
          }
        ]
      });
    }
    return false;
  }

  function maybeTriggerOnStep(ctx) {
    if (!ctx?.state || ctx.isBlocked?.() || document.getElementById("fellowship-scene-dialog")?.open) return false;
    const s = ctx.state;
    const S = O.Society;
    if (!S) return false;

    stepsSinceScene++;
    const isSafe = !!ctx.isSafe;
    const living = S.living(s);

    // 1. In Cities, Towns, and Villages: companions naturally ask their question or share their finale
    if (isSafe && living.length && stepsSinceScene >= SAFE_COOLDOWN_STEPS) {
      const finale = living.find(c => {
        const b = S.bond(c), t = S.trait(c);
        return b.talked && !b.done && b.progress >= t.count;
      });
      if (finale && Math.random() < QUESTION_CHANCE) {
        stepsSinceScene = 0;
        return openCompanionScene(ctx, finale, true);
      }
      const unasked = living.filter(c => !S.bond(c).talked);
      if (unasked.length && Math.random() < QUESTION_CHANCE) {
        stepsSinceScene = 0;
        const pick = unasked[Math.floor(Math.random() * unasked.length)];
        return openCompanionScene(ctx, pick, false);
      }
    }

    // 2. Random moral/party dilemma encounters (safe-only in towns, road/any in wilderness)
    const minSteps = isSafe ? WILD_COOLDOWN_STEPS : WILD_COOLDOWN_STEPS + 6;
    if (stepsSinceScene >= minSteps && Math.random() < DILEMMA_CHANCE) {
      const enc = pickEncounter(s, isSafe);
      if (enc) {
        stepsSinceScene = 0;
        return openDilemmaScene(ctx, enc);
      }
    }
    return false;
  }

  function resetCooldown() {
    stepsSinceScene = 0;
  }

  O.FellowshipScenes = {
    maybeTriggerOnStep,
    openCompanionScene,
    openDilemmaScene,
    openWorldForceScene,
    pickEncounter,
    resetCooldown
  };
})(window.OAKHAVEN ||= {});
