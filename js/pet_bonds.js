/* Subclass companions. Only a cast of the owner's actual subclass ability can create a bond. */
(function (O) {
  "use strict";
  // Explicit opt-in: unlocking a spell, item or incidental summoning finisher isn't enough.
  // A limited talent belongs to the summoner for this encounter, even if a pet is replaced.
  const talent = (name, text, event, run, once = false) => ({name, text, event, run, once});
  const once = (...args) => talent(...args, true);
  const wounded = a => a.hp <= a.maxHp / 2;
  const kits = {
    stalker: [
      talent("Blood Trail", "+2 accuracy against wounded prey at half HP or less.", "attack", c => wounded(c.target) && c.aim(2)),
      once("Bounding Ambush", "Attack from outside melee to charge up to 30 ft using remaining movement. Stun the target for one turn on arrival.", "charge", c => c.charge()),
      talent("Pack Finish", "Deal 18% more damage when another bonded packmate is beside the prey.", "attack", c => c.pack.some(a=>c.near(a,c.target,5)) && c.boost(18))
    ],
    ranger_beast_trainer: [
      talent("Heel", "Take 15% less damage within 5 ft of your trainer.", "defend", c => c.close(5) && c.block(15)),
      once("Pinning Pounce", "On a hit beside your trainer, pin the enemy for one turn (stun).", "hit", c => c.close(5) && c.stun()),
      once("Second Whistle", "At half HP or less, a hit restores 25% pet HP and grants 10 ft of movement.", "hit", c => wounded(c.pet) && c.mend(25) && c.move(10))
    ],
    ranger_grove_warden: [
      talent("Root Stance", "Take 12% less damage before moving each turn.", "defend", c => c.pet.moveLeft >= c.pet.speed && c.block(12)),
      once("Briar Mantle", "When struck in melee, lash adjacent foes for 3 damage.", "hurt", c => c.melee() && c.burst(c.pet,5,3)),
      once("Old Growth", "Survive a lethal blow at 1 HP while within 10 ft of your warden.", "defend", c => c.close(10) && c.endure())
    ],
    ranger_griffon_scout: [
      talent("Far Horizons", "Gain +2 accuracy more than 15 ft from your scout.", "attack", c => !c.close(15) && c.aim(2)),
      talent("Diving Talons", "Deal 16% more damage after moving at least 15 ft this turn.", "attack", c => c.travel(15) && c.boost(16)),
      once("Talon Extraction", "Hit a foe beside your scout to heal the scout for 8 HP and spoil that foe's next attack.", "hit", c => c.near(c.unit,c.target,5) && c.rescue())
    ],
    ranger_haunted_warden: [
      talent("Ghost Light", "Gain +2 accuracy against enemies at full health.", "attack", c => c.target.hp === c.target.maxHp && c.aim(2)),
      once("Lantern Flare", "The first hit dazzles enemies within 10 ft of the pet. Their next attack takes -2 accuracy.", "hit", c => c.blindAround(10,2)),
      once("Final Watch", "On death, stun the nearest enemy within 10 ft for one turn.", "death", c => c.stun(c.enemies(10)[0]))
    ],
    ranger_spirit_usher: [
      talent("Death Knell", "Deal 19% more damage against foes below 25% HP.", "attack", c => c.target.hp < c.target.maxHp/4 && c.boost(19)),
      once("Parting Gift", "On a killing blow, restore 7 HP to your usher.", "kill", c => c.healOwner(7)),
      once("Veil Crossing", "Negate the first opportunity hit and gain 5 ft of movement next turn.", "defend", c => c.source==="opportunity" && c.block(100) && c.move(5))
    ],
    arcanist_necromancer: [
      talent("Bone Phalanx", "Reduce incoming damage by 15% beside another bonded undead.", "defend", c => c.pack.some(a=>c.near(a,c.pet,5)) && c.block(15)),
      once("Grave Siphon", "A hit against a foe at half HP or less heals each living bonded undead for 15% of its HP.", "hit", c => wounded(c.target) && c.mendPack(15)),
      talent("Corpse Burst", "Each fallen minion explodes for 3 to 6 necrotic damage to all enemies within 10 ft, based on its max HP.", "death", c => c.burst(c.pet,10,Math.min(6,3+Math.floor(c.pet.maxHp/16))))
    ],
    arcanist_gravebinding: [
      once("Bone Plates", "Reduce the first hit by 45%.", "defend", c => c.block(45)),
      once("Shackle of Bone", "On a hit, seal the target's reaction and weaken its next attack by 3.", "hit", c => c.seal()),
      once("Reassemble", "Survive lethal damage with 20% HP if no other bonded pet lives.", "defend", c => !c.pack.length && c.endure(20))
    ],
    arcanist_necrophage: [
      talent("Carrion Hunger", "Recover 10% pet HP on a killing blow.", "kill", c => c.mend(10)),
      talent("Plague Bite", "+2 accuracy against foes already missing HP.", "attack", c => c.target.hp < c.target.maxHp && c.aim(2)),
      once("Contagion", "A hit on an injured foe spreads 4 damage to other foes within 10 ft of it.", "hit", c => c.injured && c.burst(c.target,10,4,c.target))
    ],
    arcanist_master_of_fiends: [
      talent("Pact Brand", "Deal 12% more damage while your summoner is below half HP.", "attack", c => c.ownerHurt() && c.boost(12)),
      once("Hellish Reprisal", "Reflect up to 5 damage from the first direct hit back at the attacker.", "hurt", c => !c.area && c.harm(c.target,Math.min(5,c.amount))),
      once("Infernal Tribute", "On a kill, restore 2 MP to your summoner and heal bonded fiends for 12%.", "kill", c => c.tribute())
    ],
    arcanist_familiar_master: [
      talent("Shared Sight", "Gain +1 accuracy within 15 ft of your master.", "attack", c => c.close(15) && c.aim(1)),
      once("Spell Relay", "Return 2 MP to your master on a hit from within 10 ft of them.", "hit", c => c.close(10) && c.mana(2)),
      talent("Twin Circuit", "Reduce damage by 20% beside a bonded pet of a different species.", "defend", c => c.pack.some(a=>a.bond.key!==c.pet.bond.key && c.near(a,c.pet,5)) && c.block(20))
    ],
    cleric_cat_domain: [
      {...once("Nine Lives Bond", "On a hit within 15 ft of your master, restore 6 HP to them if below half health.", "hit",
        c => c.close(15) && c.ownerHurt() && c.healOwner(6)), level:5},
      {...talent("Catwalk", "Gain 6 percentage points of dodge against melee attacks.", "defend", c => c.melee() && c.evade(.06)), level:5},
      {...talent("Raking Claws", "Add 7 percentage points of critical chance after moving 10 ft.", "attack", c => c.travel(10) && c.focus(7)), level:10},
      {...once("Ninth Life", "Escape a lethal direct hit with 1 HP and gain 15 ft of movement next turn.", "defend", c => !c.area && c.endure() && c.move(15)), level:15}
    ],
    cleric_vermin_domain: [
      talent("Cornered Rats", "+2 accuracy when surrounded by at least two adjacent foes.", "attack", c => c.enemies(5).length>=2 && c.aim(2)),
      once("Sewer Fever", "Your first hit reduces the victim's next attack by 4.", "hit", c => c.blind(c.target,4)),
      once("Rat Flood", "When hit while surrounded, bite all adjacent foes for 4 and cancel their reactions.", "hurt", c => c.flood())
    ],
    witch_coven_pale_shroud: [
      talent("Pale Veil", "Take 18% less damage from attackers beyond 10 ft.", "defend", c => !c.area && c.target && !c.near(c.target,c.pet,10) && c.block(18)),
      once("Mist Theft", "A hit steals the victim's reaction and grants 10 ft of movement.", "hit", c => c.disarm() && c.move(10)),
      once("Soul Harvest", "On death, restore 4 HP per nearby foe within 15 ft to the witch, up to 12 HP.", "death", c => c.healOwner(Math.min(12,c.enemies(15).length*4)))
    ],
    druid_circle_of_scavengers: [
      talent("Pick Clean", "Recover 3 pet HP on a hit against prey already below half HP.", "hit", c => c.wasWounded && c.heal(c.pet,3)),
      once("Carrion Frenzy", "On a kill, strike the nearest surviving foe within 15 ft for 5.", "kill", c => c.harm(c.enemies(15)[0],5)),
      once("Carrion Bloom", "On death, heal the druid and each other bonded scavenger within 10 ft for 6 HP.", "death", c => c.orchard())
    ],
    druid_circle_of_bees: [
      once("Nectar Delivery", "Heal the druid for 3 HP on a hit while within 5 ft of them.", "hit", c => c.close(5) && c.healOwner(3)),
      once("Nurse Bees", "On taking damage, heal the most injured nearby bonded bee for 20% HP.", "hurt", c => c.jelly()),
      once("Defend the Queen", "After a hit while the druid is below half HP, stun the target for one turn and heal the druid for 5.", "hit", c => c.ownerHurt() && c.queen())
    ],
    barbarian_path_of_the_hive_tender: [
      talent("Wax Shield", "Reduce area damage by 25%.", "defend", c => c.area && c.block(25)),
      talent("Angry Hive", "Deal 17% more damage while the swarm is at half HP or less.", "attack", c => wounded(c.pet) && c.boost(17)),
      once("Amber Snare", "The first attacker to strike the swarm in melee is stunned for one turn.", "hurt", c => c.melee() && c.stun())
    ],
    warlock_swarm_patron: [
      talent("Interlocking Shells", "Reduce direct hits by 1 damage, minimum 1.", "defend", c => !c.area && c.absorb()),
      once("Drone Screen", "When struck, weaken the next attack of each enemy within 5 ft by 3.", "hurt", c => c.blindAround(5,3)),
      once("Siphoning Mandibles", "While at half HP or less, hit to drain 2 HP from each adjacent foe and heal the swarm by the amount drained.", "hit", c => wounded(c.pet) && c.drain())
    ],
    warlock_animal_lords: [
      talent("Pack Instinct", "Gain +1 accuracy per nearby packmate within 10 ft, up to +3.", "attack", c => c.aim(c.pack.filter(a=>c.near(c.pet,a,10)).length)),
      once("Rallying Howl", "On a hit, heal other bonded beasts by 10% and grant them 10 ft of movement next turn.", "hit", c => c.rally()),
      talent("Fang and Bough", "Deal 18% more damage while a different bonded species lives.", "attack", c => c.pack.some(a=>a.bond.key!==c.pet.bond.key) && c.boost(18))
    ]
  };
  const legions = new Set(["arcanist_necromancer", "arcanist_master_of_fiends"]);
  const registry = new Map();
  for (const sc of O.subclasses) {
    if (!kits[sc.id]) continue;
    for (const ab of sc.abilities) if (ab.summonKey) registry.set(ab, sc);
  }

  function describe(ab) {
    const sc = registry.get(ab);
    if (!sc) return "";
    return (legions.has(sc.id) ? "Legion bond (at most half strength per pet)" : "Companion bond") +
      ": pets share one growth pool. Might raises HP, Agility improves dodge, Spirit guides accuracy, Arcana boosts damage and Luck adds critical chance. " +
      kits[sc.id].map((a,i)=> "Lv "+(a.level || (i+1)*5)+" "+a.name+": "+a.text+(a.once?" (Once per summoner per battle.)":"")).join(" ");
  }

  function create(owner, ab, kind, cfg) {
    const sc = registry.get(ab);
    if (kind !== "subclass" || !sc || owner?.subclassId !== sc.id || owner.classId !== sc.classId ||
        (owner.level || 1) < ab.level) return null;
    const base = O.summonBestiary[ab.summonKey];
    return { subclass:sc.id, ability:ab.name, key:ab.summonKey, hp:cfg.hp - base.hp,
      damage:cfg.dmgBonus - base.dmgBonus };
  }

  // Always derive from the original template and the owner, never a previously scaled pet.
  function refresh(allies, ownerId, owner, derived) {
    if (!owner || !derived?.s) return;
    const pets = allies.filter(a => a.hp > 0 && a.ownerId === ownerId && a.bond);
    const count = Math.max(pets.length, legions.has(owner.subclassId) ? 2 : 1);
    const level = owner.level || 1;
    const { might=0, agility=0, arcana=0, spirit=0, luck=0 } = derived.s;
    for (const pet of pets) {
      const b = pet.bond;
      const base = O.summonBestiary[b.key];
      if (owner.subclassId !== b.subclass || !base) continue;
      // Preserve wounds on a size change. Rounding down prevents repeated regrouping from healing.
      const hp = Math.max(1, Math.floor(Math.min(derived.maxHp * .78,
        base.hp * .15 + b.hp + might * 1.5 + (level - 1) * 2.35) / count));
      if (hp !== pet.maxHp) pet.hp = Math.max(1, Math.floor(pet.hp * hp / pet.maxHp));
      pet.maxHp = hp;
      const armor = Math.max(1, Math.min(derived.ac - 1, base.ac + Math.floor((level - 1) / 5)));
      pet.ac = armor + (pet.training ? pet.ac - pet.training.armor : 0);
      // Use the stronger of spellcasting and weapon accuracy for caster specialists.
      const accuracy = Math.max(derived.atk, spirit, arcana);
      pet.atk = Math.max(0, Math.min(accuracy - 1, base.atk - 2 +
        Math.floor(spirit * .55 / Math.sqrt(count) + (level - 1) * .45)));
      const power = Math.min(.73, .42 + .012 * arcana + .005 * Math.min(20, level) + .012 * b.damage);
      pet.training = {
        level, count, armor, dodge:Math.min(.16, agility * .008) / count,
        crit:Math.min(.10, luck * .005) / count,
        strike:Math.max(1, Math.floor(derived.atk / 3)), power:power / count
      };
    }
  }

  function unlocked(pet) {
    return (kits[pet.bond?.subclass] || []).filter((t,i) => (pet.training?.level || 0) >= (t.level || (i+1)*5));
  }
  const key = (pet, skill) => pet.ownerId + ":" + skill.name;
  function labels(pet) {
    return unlocked(pet).map(skill => skill.name + (skill.once && O.VTT?.state?.petUses?.has(key(pet,skill)) ? " (spent)" : ""));
  }

  // All ranges use the same footprint-aware distances as normal attacks.
  function trigger(pet, event, target, combat, data = {}) {
    const v = O.VTT, s = v?.state;
    if (!pet.training || !s) return false;
    const uses = s.petUses ||= new Set();
    const skills = unlocked(pet).filter(t => t.event === event && !(t.once && uses.has(key(pet,t))));
    if (!skills.length) return false;
    const hero = pet.ownerId === "hero";
    const owner = O.PersistentMagic.owner(v.magicState,pet.ownerId);
    const unit = hero ? s.hero : s.companions.find(a=>a.id===pet.ownerId);
    const stats = () => hero ? v.callbacks.getHeroDerived() : unit;
    const pack = s.allies.filter(a=>a!==pet && a.hp>0 && a.training && a.ownerId===pet.ownerId);
    const dist = (a,b) => v.getUnitDistFt(a,b);
    const near = (a,b,r) => !!a && !!b && dist(a,b)<=r;
    const enemies = r => v.getLivingEnemies().filter(e=>near(pet,e,r)).sort((a,b)=>dist(pet,a)-dist(pet,b));
    const heal = (a,n) => {
      if (!a || a.hp<=0 || a.hp>=a.maxHp || !n) return false;
      const gain = Math.min(n,a.maxHp-a.hp);
      a.hp += gain;
      v.spawnFloat(a.x,a.y,"+"+gain,"#86efac");
      return true;
    };
    const restore = (field,n) => {
      if (!unit || !owner || owner.hp<=0 || owner.downed) return false;
      const max = stats()?.[field==="hp"?"maxHp":"maxMp"];
      const gain = Math.min(n,max-owner[field]);
      if (!(gain>0)) return false;
      owner[field]+=gain;
      unit[field]=owner[field];
      v.spawnFloat(unit.x,unit.y,"+"+gain+" "+field.toUpperCase(),"#86efac");
      return true;
    };
    const harm = (foe,n) => {
      if (!foe || foe.hp<=0 || !n) return false;
      v.applyDamageToEnemy(foe,n,combat);
      v.spawnFloat(foe.x,foe.y,"-"+n,"#d8b4fe");
      return true;
    };
    const stun = (foe=target) => {
      if (!foe || foe.hp<=0) return false;
      foe.stunned=Math.max(1,foe.stunned||0);
      v.spawnFloat(foe.x,foe.y,"STUN","#fde047");
      return true;
    };
    const blind = (foe,n) => {
      if (!foe || foe.hp<=0) return false;
      foe.petBlind=Math.max(foe.petBlind||0,n);
      return true;
    };
    const c = {
      pet, unit, pack, target, near, enemies, heal, harm, stun, blind, ...data,
      close:r=>near(pet,unit,r), melee:()=>!data.area && near(pet,target,5),
      travel:n=>pet.speed-pet.moveLeft>=n, ownerHurt:()=>owner?.hp<stats()?.maxHp/2,
      aim(n){ data.accuracy+=n; return n>0; },
      boost(n){ data.bonus+=n; return true; },
      focus(n){ data.crit+=n/100; return true; },
      move(n){
        if (event==="defend") pet.nextMoveBonus=n;
        else { pet.moveLeft+=n; v.recomputeHeroReachable(); }
        return true;
      },
      charge(){ return v.chargePet(pet,target) && stun(); },
      block(n){
        const before=data.amount;
        data.amount=n===100 ? 0 : Math.max(1,Math.floor(before*(100-n)/100));
        return data.amount<before;
      },
      absorb(){ if(data.amount<=1)return false; data.amount--; return true; },
      evade(chance){ if(data.random()>=chance)return false; data.amount=0; return true; },
      endure(percent=0){
        if(data.amount<pet.hp)return false;
        data.amount=pet.hp-1;
        data.rebuild=Math.max(1,Math.ceil(pet.maxHp*percent/100));
        return true;
      },
      healOwner:n=>restore("hp",n), mana:n=>restore("mp",n),
      mend:n=>heal(pet,Math.ceil(pet.maxHp*n/100)),
      mendPack:n=>[pet,...pack].filter(a=>heal(a,Math.ceil(a.maxHp*n/100))).length>0,
      tribute(){ const mana=restore("mp",2); return this.mendPack(12)||mana; },
      orchard(){
        const healed=pack.filter(a=>near(pet,a,10)&&heal(a,6)).length;
        return (this.close(10)&&restore("hp",6))||healed;
      },
      jelly(){
        const a=[pet,...pack].filter(a=>a.hp>0&&near(pet,a,10)).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
        return a && heal(a,Math.ceil(a.maxHp*.2));
      },
      queen(){ if(!stun())return false; restore("hp",5); return true; },
      rally(){
        for(const a of pack){ a.nextMoveBonus=10; heal(a,Math.ceil(a.maxHp*.1)); }
        return pack.length>0;
      },
      disarm(){ if(!target || target.hp<=0 || target.reactionUsed)return false; target.reactionUsed=true; return true; },
      seal(){ if(!blind(target,3))return false; target.reactionUsed=true; return true; },
      rescue(){ const hp=restore("hp",8); return blind(target,3)||hp; },
      blindAround:(r,n)=>enemies(r).filter(e=>blind(e,n)).length>0,
      burst(center,r,n,except){
        const victims=v.getLivingEnemies().filter(e=>e!==except && near(center,e,r));
        v.spawnRingFx(center.x,center.y,r/5,"#c084fc");
        for(const e of victims) harm(e,n);
        return victims.length>0;
      },
      flood(){
        const foes=enemies(5);
        if(foes.length<2)return false;
        for(const e of foes){ e.reactionUsed=true; harm(e,4); }
        return true;
      },
      drain(){
        let total=0;
        for(const e of enemies(5)){ const n=Math.min(2,e.hp); total+=n; harm(e,n); }
        heal(pet,total);
        return total>0;
      }
    };
    let fired=false;
    for(const skill of skills) {
      if(!skill.run(c))continue;
      fired=true;
      if(skill.once)uses.add(key(pet,skill));
      combat?.log?.unshift(pet.name+" uses "+skill.name+".");
      if(event==="defend" && data.amount===0) break;
    }
    return fired;
  }

  function attack(pet, natural, target, combat, random=Math.random) {
    const data={accuracy:pet.stanceOrder==="Focus"?2:0,bonus:0,crit:pet.training.crit};
    if(pet.stanceOrder==="Focus")delete pet.stanceOrder;
    trigger(pet,"attack",target,combat,data);
    return {total:natural+pet.atk+data.accuracy, crit:natural===12 || random()<data.crit, bonus:data.bonus};
  }

  function damage(pet, roll, hit) {
    const t=pet.training;
    const base=(roll+t.strike)*t.power*(1+Math.min(20,hit.bonus)/100);
    return Math.max(1,Math.floor(base*(hit.crit?1.5:1)));
  }

  function receive(pet, incoming, source, foe, combat, random=Math.random) {
    if(pet.hp<=0 || incoming<=0)return 0;
    const area=source==="area";
    if(pet.training && !area && random()<pet.training.dodge){
      combat.log.unshift(pet.name+" dodges.");
      return 0;
    }
    if(pet.stanceOrder==="Brace"){
      incoming=Math.max(1,Math.floor(incoming*.75));
      delete pet.stanceOrder;
    }
    const data={amount:incoming,area,source,random};
    trigger(pet,"defend",foe,combat,data);
    pet.hp=Math.max(0,pet.hp-data.amount);
    if(data.rebuild)pet.hp=data.rebuild;
    if(data.amount>0)trigger(pet,"hurt",foe,combat,data);
    if(pet.hp<=0)trigger(pet,"death",foe,combat,data);
    return data.amount;
  }
  function support(pet,skill,pets,owner,stats,combat){
    const v=O.VTT;
    const unit=!combat?null:pet.ownerId==="hero"?v.state.hero:v.state.companions.find(c=>c.id===pet.ownerId);
    const close=(a,b,r)=>!combat || (!!a && !!b && v.getUnitDistFt(a,b)<=r);
    const heal=(a,pct)=>{
      if(!a || a.hp<=0 || a.hp>=a.maxHp)return false;
      a.hp=Math.min(a.maxHp,a.hp+Math.ceil(a.maxHp*pct/100));
      return true;
    };
    const restore=(field,amount,max,range)=>{
      if(!close(unit,pet,range) || !(owner[field]<max))return false;
      owner[field]=Math.min(max,owner[field]+amount);
      if(unit)unit[field]=owner[field];
      return true;
    };
    const friends=pets.filter(a=>a.training && a.hp>0);
    switch(skill.name){
      case "Nectar Delivery": return restore("hp",3,stats.maxHp,5);
      case "Spell Relay": return restore("mp",2,stats.maxMp,10);
      case "Second Whistle":
        if(!wounded(pet) || !heal(pet,25))return false;
        if(combat){pet.moveLeft+=10;v.recomputeHeroReachable();}
        else pet.nextMoveBonus=10;
        return true;
      case "Nurse Bees": return heal(friends.filter(a=>close(a,pet,10)).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0],20);
      case "Rallying Howl":
        for(const a of friends)if(a!==pet){a.nextMoveBonus=10;heal(a,10);}
        return friends.length>1;
      case "Grave Siphon": return friends.filter(a=>heal(a,15)).length>0;
      default: return false;
    }
  }
  O.PetBonds = { support, unlocked, describe, create, refresh, labels, trigger, attack, damage, receive };
})(window.OAKHAVEN);
