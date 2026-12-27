/* Pet preparation and combat commands. The engine supplies the current save and derived stats. */
(function(O){
  "use strict";
  const M=O.PersistentMagic, B=O.PetBonds;
  let game;
  const actor=id=>M.owner(game.state,id);
  const companions=()=>[game.state,...(game.state.party||[])];
  const idOf=a=>a===game.state?"hero":a.id;
  const living=id=>M.available(game.state,id);
  const roster=id=>M.list(game.state).filter(p=>p.ownerId===id && p.hp>0 && p.expiresAt>M.now(game.state));
  function sources(id){
    const a=actor(id);
    if(!a)return [];
    const learned=a.spells||[];
    const names=id==="hero"?learned.filter(n=>a.preparedSpells?.includes(n)):learned;
    const spells=names.map(n=>game.spells.find(x=>x.name===n)).filter(x=>x?.summonKey);
    return [...game.abilities(a).filter(x=>x.type==="active" && x.summonKey),...spells]
      .filter(x=>O.summonBestiary[x.summonKey]);
  }
  function quote(id,ab){
    const a=actor(id), state=game.state;
    if(game.combat || !living(id) || !sources(id).includes(ab))return {error:"Summon unavailable."};
    const spell=game.spells.includes(ab);
    const p=game.passives(a), d=game.stats(a);
    const cost=!spell?{resource:"mp",amount:ab.mp||0}:id==="hero"?game.spellCost(ab):
      {resource:"mp",amount:Math.max(1,(ab.mp||1)-(p.spellCostReduce||0))};
    const left=M.summonStatus(state,id,ab.summonKey,d.s).remaining;
    const count=Math.min(left,spell?1:ab.summonCount||1);
    let error="";
    if(M.form(a,state))error="Return to normal form first.";
    else if(ab.oncePerCombat && a.petCasts?.includes(ab.name))error="Reserved for next battle.";
    else if(!count)error="Summon limit reached.";
    else if((a[cost.resource]||0)<cost.amount+(cost.resource==="hp"?1:0))error="Not enough "+cost.resource.toUpperCase()+".";
    return {cost,count,spell,p,d,error};
  }

  // Refresh previews on copies. Only save actual wounds, orders and the original bond.
  function preview(id){
    const pets=roster(id).map(p=>({...p}));
    if(pets.length)B.refresh(pets,id,actor(id),game.stats(actor(id)));
    return pets;
  }
  function summon(id,ab){
    const q=quote(id,ab);
    if(q.error)return q.error;
    const a=actor(id), tpl=O.summonBestiary[ab.summonKey];
    const hp=tpl.hp+(q.p.summonHpBonus||0);
    const cfg={...tpl,hp,maxHp:hp,ownerId:id,
      dmgBonus:(tpl.dmgBonus||2)+(q.p.summonDmgBonus||0)+(q.spell?0:Math.floor((q.d.s[ab.dmgStat||"arcana"]||0)/3))};
    if(!q.spell)cfg.bond=B.create(a,ab,"subclass",cfg);
    M.prune(game.state);
    for(let i=0;i<q.count;i++)M.register(game.state,{...cfg},ab.summonKey);
    for(const pet of preview(id)){
      const record=roster(id).find(r=>r.uid===pet.uid);
      record.hp=pet.hp;record.maxHp=pet.maxHp;
    }
    a[q.cost.resource]=(a[q.cost.resource]||0)-q.cost.amount;
    if(ab.oncePerCombat)(a.petCasts||=[]).push(ab.name);
    game.log(a.name+" called "+q.count+" × "+tpl.name+".");
    return "";
  }

  // These support effects are safe without an enemy. They spend the same charge as their automatic trigger.
  const commands={
    "Second Whistle":"At half HP or less, recover 25% HP and gain 10 ft.",
    "Grave Siphon":"Restore 15% HP to each bonded undead.",
    "Nectar Delivery":"Heal your druid for 3 HP within 5 ft.",
    "Nurse Bees":"Heal the most injured swarm within 10 ft for 20% HP.",
    "Rallying Howl":"Grant other bonded beasts 10% HP and 10 ft next turn.",
    "Spell Relay":"Restore 2 MP to your master within 10 ft."
  };
  const stances={Focus:"+2 accuracy on the next attack",Brace:"25% less damage on the next hit"};
  function spent(p,name){
    return game.combat ? !!O.VTT.state?.petUses?.has(p.ownerId+":"+name) : !!actor(p.ownerId)?.petOrders?.includes(name);
  }
  function command(p,name,ai=false){
    const id=p.ownerId, a=actor(id), v=O.VTT, fight=game.combat;
    if(!living(id))return "Owner unavailable.";
    const ownedTurn=ai ? id!=="hero" && v.state?.turn==="companion" && v.state.turnOrder?.[v.state.turnIdx]?.id===id
      : id==="hero" && v.state?.turn==="hero";
    if(fight && (!v.active || !ownedTurn || v.state.moving || v.state.targetMode || fight.victoryPending))
      return "Wait for your turn.";
    const pets=fight?v.getLivingAllies().filter(x=>x.ownerId===id):preview(id);
    const pet=pets.find(x=>fight?x===p:x.uid===p.uid);
    if(!pet?.training)return "Select a bonded pet.";
    if(Object.hasOwn(stances,name)){
      if(fight){
        if(spent(pet,"stance"))return "Order already used.";
        (v.state.petUses||=new Set()).add(id+":stance");
        pet.stanceOrder=name;
        fight.log.unshift(pet.name+" uses "+name+".");
      }else a.petStance={uid:pet.uid,name};
      return "";
    }
    const skill=B.unlocked(pet).find(t=>t.name===name);
    if(!skill || !commands[name] || spent(pet,name))return "Skill unavailable.";
    if(!B.support(pet,skill,pets,a,game.stats(a),fight))return "No eligible target in range or already at full strength.";
    if(fight){
      (v.state.petUses||=new Set()).add(id+":"+name);
      fight.log.unshift(pet.name+" uses "+name+".");
      v.syncPersistentAllies();
    }else{
      (a.petOrders||=[]).push(name);
      for(const u of pets){
        const rec=roster(id).find(r=>r.uid===u.uid);
        rec.hp=u.hp;rec.maxHp=u.maxHp;
        if(u.nextMoveBonus)rec.preparedMove=u.nextMoveBonus;
      }
      game.log(pet.name+" uses "+name+".");
    }
    return "";
  }
  function autoPrepare(){
    if(game.combat)return;
    M.prune(game.state);
    for(const a of game.state.party||[]){
      if(!living(a.id)||a.autoPets===false || M.form(a,game.state))continue;
      if(!roster(a.id).length){
        // Prefer subclass pets. Reserve at least a third of the caster's mana for the fight.
        const ab=sources(a.id).find(x=>{
          const q=quote(a.id,x);
          return !q.error && a.mp-q.cost.amount>=Math.floor(q.d.maxMp/3);
        });
        if(ab)summon(a.id,ab);
      }
      const pets=preview(a.id).filter(p=>p.training);
      if(!pets.length)continue;
      if(!pets.some(p=>p.uid===a.petStance?.uid))command(pets[0],pets[0].hp*2<=pets[0].maxHp?"Brace":"Focus");
      for(const p of pets)for(const t of B.unlocked(p))if(commands[t.name])command(p,t.name);
    }
  }
  function npcTurn(p){
    if(!p.training || !game.combat || actor(p.ownerId)?.autoPets===false)return;
    if(!spent(p,"stance"))command(p,p.hp*2<=p.maxHp?"Brace":"Focus",true);
    for(const skill of B.unlocked(p))if(commands[skill.name])command(p,skill.name,true);
  }
  function deploy(v,combat){
    const s=v.state;
    for(const a of companions()){
      const id=idOf(a), unit=id==="hero"?s.hero:s.companions.find(c=>c.id===id);
      if(!unit)continue;
      const used=id==="hero"?combat.usedAbilities:unit.usedSubclassAbilities;
      for(const name of a.petCasts||[])if(!used.includes(name))used.push(name);
      for(const name of a.petOrders||[])(s.petUses||=new Set()).add(id+":"+name);
      delete a.petCasts;delete a.petOrders;
      for(const pet of s.allies.filter(p=>p.ownerId===id)){
        const rec=roster(id).find(r=>r.uid===pet.persistentUid);
        if(!rec)continue;
        if(rec.preparedMove){pet.nextMoveBonus=rec.preparedMove;delete rec.preparedMove;}
        if(pet.training && a.petStance?.uid===rec.uid){
          pet.stanceOrder=a.petStance.name;
          (s.petUses||=new Set()).add(id+":stance");
          delete a.petStance;
        }
      }
    }
  }
  // The same roster serves both a character sheet and the battle map.
  let panel, selected, member, scene, notice="";
  const el=(parent,tag,text,cls)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(text!=null)n.textContent=text;
    parent.appendChild(n);return n;
  };
  function button(parent,label,action,disabled=false,cls=""){
    const b=el(parent,"button",label,cls);
    b.type="button"; b.disabled=disabled; b.onclick=action;
    return b;
  }
  function close(){if(panel){panel.close();panel.remove();panel=null;}}
  function selectUnit(p){
    const v=O.VTT,s=v.state;
    if(!game.combat || !v.active || s.turn!=="hero" || s.moving || s.targetMode)return false;
    const i=p?s.allies.indexOf(p):-1;
    if(p && (i<0 || !v.isPlayerSummon(p) || p.hp<=0))return false;
    close();
    s.selectedTarget=p?{kind:"ally",id:p.id}:{kind:"hero",id:"hero"};
    v.selectUnit(i);
    return true;
  }
  function attackPet(p){
    const v=O.VTT;
    if(!p.actionUsed && selectUnit(p))game.attack(p);
  }
  function open(id="hero",uid=null){
    close();
    if(game.combat)return;
    scene=null;member=id;
    selected=uid || (scene?O.VTT.getActiveUnit()?.persistentUid:null);
    notice="";
    panel=el(document.body,"dialog",null,"pet-panel");
    panel.id="pet-panel";
    panel.setAttribute("aria-label","Pet commands");

    panel.onkeydown=e=>e.stopPropagation();
    panel.oncancel=e=>{e.preventDefault();close();};
    panel.onclick=e=>{if(e.target===panel)close();};
    draw();
    if(panel)panel.showModal();
  }
  function changed(error,message){
    notice=error||message;
    if(!error)game.update();
    draw();
  }
  function cast(id,ab){
    const error=summon(id,ab);
    if(!error)selected=roster(id).at(-1)?.uid;
    if(!panel){
      if(error)return game.warn(error);
      game.update();open(id,selected);
    }else changed(error,"Summoned for the next battle.");
  }
  function attackLabel(p){
    const v=O.VTT, enemy=v.getSelectedEnemy();
    if(p.actionUsed)return "Acted";
    if(!enemy)return "Attack";
    const far=v.getUnitDistFt(p,enemy)>(p.rangeFt||5);
    return far && B.unlocked(p).some(t=>t.event==="charge"&&!spent(p,t.name))?"Charge":"Attack";
  }
  function draw(){
    if(!panel)return;
    const a=actor(member), fight=game.combat, v=O.VTT;
    if(!a || fight!==scene || (fight && (!v.active || fight.victoryPending)))return close();
    const pets=fight?v.getPlayerSummons():preview(member);
    const p=pets.find(x=>(x.persistentUid||x.uid)===selected)||pets[0];
    selected=p?.persistentUid||p?.uid;
    const ready=!fight || (v.state.turn==="hero"&&!v.state.moving&&!v.state.targetMode);
    const scroll=panel.querySelector(".pet-body")?.scrollTop||0;
    panel.replaceChildren();
    const wrap=el(panel,"div",null,"pet-wrap");
    const head=el(wrap,"div",null,"pet-row pet-head");
    el(head,"strong",fight?"Pet commands":a.name+" · Pets");
    button(head,"Close",close);
    const body=el(wrap,"div",null,"pet-body");
    if(notice)el(wrap,"p",notice,"pet-note").setAttribute("role","status");
    if(!fight){
      const summary=el(body,"div",null,"pet-row");
      el(summary,"strong",a.hp+" HP   ·   "+a.mp+" MP");
      if(member!=="hero")button(summary,a.autoPets===false?"Auto prep off":"Auto prep on",()=>{
        a.autoPets=a.autoPets===false;
        changed("",a.autoPets?"Prepares a summon and buffs before combat.":"Manual preparation only.");
      });
    }else if(!ready)el(body,"p","Wait for your turn and finish targeting to give orders.");
    if(p){
      const list=el(body,"div",null,"pet-list");
      pets.forEach((u,i)=>{
        const id=u.uid||u.persistentUid;
        const b=button(list,"",()=>{selected=id;notice="";draw();});
        b.setAttribute("aria-pressed",String(u===p));
        if(u.artPath){const img=el(b,"img");img.alt="";img.onerror=()=>img.remove();img.src=u.artPath;}
        el(b,"span",(i+1)+". "+u.name);
        el(b,"small",u.hp+"/"+u.maxHp+" HP"+(fight?(u.actionUsed?" · Acted":" · Ready"):""));
      });
      const title=el(body,"div",null,"pet-row");
      el(title,"strong",p.name);
      el(title,"span",fight?p.moveLeft+" ft left":M.remaining(game.state,p.expiresAt)+" left");
      el(body,"p","AC "+p.ac+"   ·   ATK +"+p.atk+"   ·   "+p.rangeFt+" ft range"+(p.training?"   ·   Bond Lv "+p.training.level:""));
      if(!fight && member==="hero")dismissButton(title,p,ready);
      if(p.training){
        const order=fight?p.stanceOrder:a.petStance?.uid===p.uid?a.petStance.name:null;
        const used=fight && spent(p,"stance");
        el(body,"h4",order?"Order · "+order:used?"Order spent":"Choose one order per summoner");
        const row=el(body,"div",null,"pet-row");
        for(const [name,desc] of Object.entries(stances)){
          const b=button(row,name+" · "+desc,()=>changed(command(p,name),name+" ordered for "+p.name+"."),used||!ready);
          b.setAttribute("aria-pressed",String(order===name));
        }
        el(body,"p",fight?"Orders are free. One per owner this battle.":"One order for the next battle. Choosing again replaces it.");
        el(body,"h4","Bond abilities");
        if(!B.unlocked(p).length)el(body,"p","The first ability unlocks at level 5.");
        for(const t of B.unlocked(p)){
          const card=el(body,"div",null,"pet-skill");
          const exhausted=t.once&&spent(p,t.name);
          const action=commands[t.name];
          const row=el(card,"div",null,"pet-row");
          el(row,"strong",t.name);
          if(action&&!exhausted)button(row,"Use now",()=>changed(command(p,t.name),t.name+" used."),!ready);
          else el(row,"small",exhausted?"Spent":t.event==="charge"?"On charge":"Automatic");
          el(card,"p",t.text+(t.once?" Once per battle.":""));
          if(action&&!exhausted)el(card,"p","Command: "+action+" Uses the same charge.");
        }
      }
    }
    if(!fight){
      const options=sources(member);
      if(options.length){
        el(body,"h4","Summon before battle");
        el(body,"p","Calls the pet only. Attack effects stay in combat. A limited cast counts toward the next battle.");
        for(const ab of options){
          const q=quote(member,ab);
          const card=el(body,"div",null,"pet-skill pet-row");
          const info=el(card,"div");
          el(info,"strong",ab.name);
          el(info,"p",q.error||q.count+" × "+O.summonBestiary[ab.summonKey].name);
          button(card,"Call"+(q.cost?" · "+q.cost.amount+" "+q.cost.resource.toUpperCase():""),()=>cast(member,ab),!!q.error,"pet-gold");
        }
      }
    }
    body.scrollTop=scroll;
  }
  function sheet(a,recruit){
    const b=document.getElementById("pet-sheet");
    if(!b)return;
    const id=idOf(a);
    b.hidden=!!game.combat||recruit||!living(id)||(!sources(id).length&&!roster(id).length);
    if(!b.hidden){b.textContent="Pets · "+roster(id).length+" active   /   Summon & manage";b.onclick=()=>open(id);}
  }
  // The party bar owns the scroll area. Reuse the group when party portraits rebuild.
  let rail, hudRow, lastActive;
  function showCard(card){
    if(!card?.isConnected)return;
    const slots=document.getElementById("party-hud-slots");
    const box=card.getBoundingClientRect(), view=slots.getBoundingClientRect();
    const left=view.left+slots.clientLeft, right=left+slots.clientWidth;
    if(box.left<left)slots.scrollLeft+=box.left-left-3;
    else if(box.right>right)slots.scrollLeft+=box.right-right+3;
  }
  function selectHero(){return selectUnit(null);}
  function focusCard(uid){
    const root=hudRow||rail;
    const card=root?.querySelector?.('.pet-mini[data-unit="'+uid+'"]');
    if(card){showCard(card);card.querySelector(".pet-pick")?.focus({preventScroll:true});}
  }
  function dismiss(uid){
    const fight=game.combat, v=O.VTT, s=v?.state;
    const record=roster("hero").find(p=>p.uid===uid);
    if(!record)return false;
    if(fight){
      if(!v.active || s?.turn!=="hero" || s.moving || s.targetMode || fight.victoryPending)return false;
      const unit=v.getPlayerSummons().find(p=>p.persistentUid===uid);
      if(!unit)return false;
      // Keep array indices stable. Dismissal must not trigger on-death talents.
      unit.hp=0;
      if(s.allies[s.activeAllyIdx]===unit || (s.selectedTarget?.kind==="ally" && s.selectedTarget.id===unit.id)){
        s.selectedTarget={kind:"hero",id:"hero"};
        s.activeAllyIdx=-1;
        v.cameraManualPan=false;
      }
      v.recomputeHeroReachable();
    }
    game.state.persistentSummons=M.list(game.state).filter(p=>p.uid!==uid);
    if(game.state.petStance?.uid===uid)delete game.state.petStance;
    game.dismissed();
    return true;
  }
  function dismissButton(parent,p,ready){
    const uid=p.persistentUid||p.uid;
    if(p.ownerId!=="hero"||!uid)return;
    const btn=button(parent,"Dismiss",()=>{
      if(btn.textContent==="Confirm"){
        if(dismiss(uid) && panel)draw();
        return;
      }
      btn.textContent="Confirm";
      btn.setAttribute("aria-label","Confirm dismissal of "+p.name);
      setTimeout(()=>{btn.textContent="Dismiss";btn.setAttribute("aria-label","Dismiss "+p.name);},3500);
    },!ready,"pet-dismiss");
    btn.title="Dismiss "+p.name+" without refunding the cast cost";
    btn.setAttribute("aria-label","Dismiss "+p.name);
  }
  function mount(row){
    if(!game?.state)return;
    hudRow=row;
    const heroRail=row?.querySelector?.('.pet-rail[data-pet-owner="hero"]');
    if(heroRail){
      rail=heroRail;
      rail.id="vtt-unit-switcher";
      rail.setAttribute("aria-label","Pet commands");
      rail.setAttribute("role","group");
    }else if(!rail){
      rail=el(row,"div",null,"pet-rail");
      rail.id="vtt-unit-switcher";
      rail.setAttribute("aria-label","Pet commands");
      rail.setAttribute("role","group");
    }else row.appendChild(rail);
    hud();
  }
  function issue(p,name){
    const error=command(p,name);
    if(error)return game.warn(error);
    game.update();
    if(!game.combat)hud();
  }
  function cardFor(p,i,active,ready,fight){
    const owned=O.VTT.isPlayerSummon(p);
    const ownerId=p.ownerId||"hero";
    const targetRail=hudRow?.querySelector?.('.pet-rail[data-pet-owner="'+ownerId+'"]')||rail;
    const card=el(targetRail,"article",null,"pet-mini"+(active===p?" pet-current":""));
    card.dataset.unit=p.persistentUid||p.uid||String(p.id);
    const title=(i+1)+". "+p.name;
    card.setAttribute("aria-label",title);
    const head=el(card,"div",null,"pet-mini-head");
    const pick=button(head,"",()=>fight?selectUnit(p):open("hero",p.uid),!owned||!ready,"pet-pick");
    pick.title=owned?(fight?"Select "+title+" to move on the map":"Manage "+title+" (Right-click/hold for quick orders)"):"Controlled by "+(p.ownerName||actor(p.ownerId)?.name||"companion")+" (Right-click/hold to inspect)";
    let lpTimer=null, lpFired=false, startX=0, startY=0;
    card.addEventListener("contextmenu",e=>{e.preventDefault();e.stopPropagation();showFloatingCard(p,e.clientX,e.clientY);});
    card.addEventListener("pointerdown",e=>{
      if(e.button!==0&&e.pointerType==="mouse")return;
      lpFired=false;startX=e.clientX;startY=e.clientY;
      lpTimer=setTimeout(()=>{lpFired=true;showFloatingCard(p,startX,startY);},420);
    });
    card.addEventListener("pointermove",e=>{if(lpTimer&&Math.hypot(e.clientX-startX,e.clientY-startY)>10){clearTimeout(lpTimer);lpTimer=null;}});
    const cancelLp=()=>{if(lpTimer){clearTimeout(lpTimer);lpTimer=null;}};
    card.addEventListener("pointerup",cancelLp);
    card.addEventListener("pointercancel",cancelLp);
    pick.addEventListener("click",e=>{if(lpFired){lpFired=false;e.stopPropagation();e.preventDefault();}},true);
    pick.setAttribute("aria-pressed",String(active===p));
    if(p.artPath){
      const img=el(pick,"img");img.alt="";img.onerror=()=>img.remove();img.src=p.artPath;
    }
    const text=el(pick,"span",null,"pet-summary");
    const line=el(text,"span",null,"pet-name");
    el(line,"strong",title);
    el(line,"b",p.hp+"/"+p.maxHp+" HP");
    const hp=el(text,"span",null,"pet-life");
    el(hp,"span").style.width=Math.min(100,p.hp*100/p.maxHp)+"%";
    el(text,"span","AC "+p.ac+" · ATK +"+p.atk+" · "+(fight?p.moveLeft:p.speed)+" ft"+(fight?" left":""),"pet-numbers");
    if(!owned)el(text,"span",pick.title,"pet-owner");
    else {
      const row=el(card,"div",null,"pet-mini-actions");
      if(!fight)actionsFor(row,p,ready,null,false);
      dismissButton(row,p,ready);
    }
    for(const t of B.unlocked(p).filter(t=>!commands[t.name])){
      pick.title+="\n"+t.name+" — "+(t.once&&spent(p,t.name)?"Used this battle.":t.text);
    }
    return card;
  }
  function actionsFor(actions,p,ready,enemy,fight){
    if(fight){
      const hit=button(actions,attackLabel(p),()=>attackPet(p),!ready||p.actionUsed||!enemy,"pet-hit");
      hit.title=enemy?"Target "+enemy.name+" · "+O.VTT.getUnitDistFt(p,enemy)+" ft":"Select a target";
    }
    const skills=B.unlocked(p);
    if(p.training){
      const used=fight && spent(p,"stance");
      const stance=fight?p.stanceOrder:(game.state.petStance?.uid===p.uid?game.state.petStance.name:null);
      for(const [name,desc] of Object.entries(stances)){
        const order=button(actions,name,()=>issue(p,name),!ready||used);
        order.title=desc;
        order.setAttribute("aria-pressed",String(stance===name));
      }
      for(const skill of skills.filter(t=>commands[t.name])){
        const used=spent(p,skill.name);
        const b=button(actions,skill.name,()=>issue(p,skill.name),!ready||used,"pet-support");
        b.title=used?"Used this battle":commands[skill.name];
        if(used)b.classList.add("pet-spent");
      }
    }
  }
  let floatCard=null, floatOutside=null;
  function closeFloatingCard(){
    if(floatOutside){document.removeEventListener("pointerdown",floatOutside,true);floatOutside=null;}
    if(floatCard){floatCard.remove();floatCard=null;}
  }
  function showFloatingCard(p, clientX, clientY){
    closeFloatingCard();
    if(!p||!game?.state)return;
    const fight=!!game.combat, ownerId=p.ownerId||"hero", owned=ownerId==="hero";
    const ownerName=owned?"You":(p.ownerName||actor(ownerId)?.name||"Companion");
    const fc=document.createElement("div");
    fc.id="pet-floating-card";
    const head=el(fc,"div",null,"pfc-head");
    if(p.artPath){const img=el(head,"img");img.src=p.artPath;img.alt=p.name;}
    const meta=el(head,"div");
    el(meta,"div",p.name,"pfc-title");
    el(meta,"div","Controlled by "+ownerName,"pfc-owner");
    const close=button(head,"×",closeFloatingCard,false,"pfc-close");
    close.setAttribute("aria-label","Close");

    const stats=el(fc,"div",null,"pfc-stats");
    el(stats,"span","HP "+p.hp+"/"+p.maxHp);
    el(stats,"span","AC "+(p.ac||12));
    el(stats,"span","ATK +"+(p.atk||0));
    el(stats,"span",(p.rangeFt||5)+" ft");
    if(p.expiresAt)el(stats,"span","⏱ "+M.remaining(game.state,p.expiresAt));

    if(p.bond&&B?.notes){
      const notes=B.notes(p,game.combat);
      if(notes?.length)el(fc,"div",notes.map(n=>n.name).join(" • "),"pfc-bond");
    }

    if(owned){
      const uid=p.persistentUid||p.uid;
      if(!fight && game.canOverworldOrders?.()){
        const mode=game.getPetMode?.(uid)||"follow";
        const row=el(fc,"div",null,"pfc-orders");
        const exp=button(row,"Explore",()=>{closeFloatingCard();game.explorePet?.(uid);},false,"");
        exp.setAttribute("aria-pressed",String(mode==="explore"));
        const mv=button(row,"Move",()=>{closeFloatingCard();game.movePet?.(uid);},false,"");
        mv.setAttribute("aria-pressed",String(mode==="move_hold"));
        button(row,"To Me",()=>{closeFloatingCard();game.recallPet?.(uid);},false,"");
      }
      const actRow=el(fc,"div",null,"pet-mini-actions");
      const ready=fight?!!(O.VTT?.active&&O.VTT?.state?.turn==="hero"&&!O.VTT?.state?.moving&&!O.VTT?.state?.targetMode):living("hero");
      actionsFor(actRow,p,ready,fight?O.VTT?.getSelectedEnemy?.():null,fight);
    }

    document.body.appendChild(fc);
    floatCard=fc;
    const rect=fc.getBoundingClientRect();
    const x=Math.max(8,Math.min(window.innerWidth-rect.width-8,(clientX||200)-rect.width/2));
    const y=Math.max(8,Math.min(window.innerHeight-rect.height-8,(clientY||200)-rect.height-14));
    fc.style.left=Math.round(x)+"px";
    fc.style.top=Math.round(y)+"px";
    floatOutside=e=>{if(floatCard&&!floatCard.contains(e.target))closeFloatingCard();};
    setTimeout(()=>document.addEventListener("pointerdown",floatOutside,true),20);
  }

  function hud(){
    if(!game?.state)return;
    const v=O.VTT,dock=document.getElementById("vtt-combat-dock");
    const fight=game.combat,s=v?.state;
    const active=fight && v?.active && s && !fight.victoryPending?v.getActiveUnit():null;
    const ready=fight?!!active && s.turn==="hero"&&!s.moving&&!s.targetMode:living("hero");
    const driving=!!active?.isAlly && v.isPlayerSummon(active) && s.turn==="hero"&&!s.targetMode;
    dock?.classList.toggle("pet-driving",driving);
    const hero=document.querySelector('#party-hud-row [data-party-drop="hero"]');
    hero?.classList.toggle("hero-current",!!active && active===s.hero && s.turn==="hero" && !s.targetMode);
    let label=document.getElementById("pet-active-label");
    label?.replaceChildren();
    if(driving && dock){
      if(!label){
        label=document.createElement("div");label.id="pet-active-label";
        document.getElementById("combat-category-tabs").before(label);
      }
      const target=v.getSelectedEnemy();
      el(label,"span",active.name+(target?" → "+target.name:""));
      actionsFor(el(label,"div",null,"pet-mini-actions"),active,ready,target,true);
    }
    if(!rail && !hudRow)return;
    const pets=fight?(active?v.getLivingAllies():[]):companions().flatMap(a=>{
      const id=idOf(a);
      return id==="hero"||living(id)?preview(id):[];
    });
    const slots=document.getElementById("party-hud-slots");
    const left=slots.scrollLeft;
    const focus=document.activeElement;
    const scope=hudRow||rail;
    const index=scope.contains(focus)?[...scope.querySelectorAll(".pet-mini button")].indexOf(focus):-1;
    if(hudRow)hudRow.querySelectorAll(".pet-rail").forEach(r=>r.replaceChildren());
    else rail?.replaceChildren();
    const cards=pets.map((p,i)=>cardFor(p,i,active,ready,!!fight));
    slots.scrollLeft=left;
    if(active!==lastActive && driving)showCard(cards[pets.indexOf(active)]);
    if(index>=0)scope.querySelectorAll(".pet-mini button")[index]?.focus({preventScroll:true});
    lastActive=active;
  }
  O.PetOrders={init:x=>{game=x;},open,close,cast,command,autoPrepare,npcTurn,deploy,hud,selectHero,focusCard,dismiss,mount,sheet,sources,quote,summon,preview};
})(window.OAKHAVEN);
