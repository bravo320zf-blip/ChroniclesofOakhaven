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
  function close(){if(panel){panel.close();panel.remove();panel=null;document.getElementById("oh-combat-unit-toggle")?.setAttribute("aria-expanded","false");}}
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
    if(game.combat){collapsed=false;hud();return;}
    scene=null;member=id;
    selected=uid || (scene?O.VTT.getActiveUnit()?.persistentUid:null);
    notice="";
    panel=el(document.body,"dialog",null,"pet-panel");
    panel.id="pet-panel";
    panel.setAttribute("aria-label","Pet commands");
    document.getElementById("oh-combat-unit-toggle")?.setAttribute("aria-expanded","true");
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
    if(fight)button(head,"Hero",()=>selectUnit(null),!ready);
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
      if(fight){
        const foe=v.getSelectedEnemy();
        el(body,"p",foe?"Target: "+foe.name+" · "+v.getUnitDistFt(p,foe)+" ft":"Select an enemy on the map.");
        const row=el(body,"div",null,"pet-row");
        button(row,"Control & move",()=>selectUnit(p),!ready,"pet-gold");
        button(row,attackLabel(p),()=>attackPet(p),!ready || p.actionUsed || !foe);
      }
      if(!fight){
        const dismiss=button(title,"Dismiss",()=>{
          if(dismiss.textContent==="Dismiss"){dismiss.textContent="Confirm dismissal";return;}
          if(game.combat || !roster(member).some(x=>x.uid===p.uid))return;
          game.state.persistentSummons=M.list(game.state).filter(x=>x.uid!==p.uid);
          if(a.petStance?.uid===p.uid)delete a.petStance;
          changed("",p.name+" dismissed. Cast costs are not refunded.");
        });
      }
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
  // Render directly on the map. Keep the selected pet, scroll position and keyboard focus
  // across combat refreshes without opening the preparation dialog.
  let lastBoard, lastActive, rail, collapsed=false;
  function toggleCards(){
    collapsed=!collapsed;
    hud();
  }
  function showCard(card){
    if(!card)return;
    if(rail.classList.contains("pet-side")){
      if(card.offsetTop<rail.scrollTop)rail.scrollTop=card.offsetTop;
      else if(card.offsetTop+card.offsetHeight>rail.scrollTop+rail.clientHeight)
        rail.scrollTop=card.offsetTop+card.offsetHeight-rail.clientHeight;
    }else rail.scrollLeft=card.offsetLeft;
  }
  function layoutCards(w,top,bottom,canvasRect){
    if(!rail || rail.hidden || !canvasRect || !rail.isConnected)return {right:0,bottom};
    const side=(w>=780 && w>=canvasRect.height) || (w>=560 && w>canvasRect.height*1.2);
    const width=side?Math.min(280,Math.max(218,Math.round(w*.23))):Math.min(w-8,500);
    const height=Math.max(1,Math.floor(bottom-top));
    const geometry=[side,width,height,canvasRect.left,canvasRect.top,top,bottom,w].join("/");
    if(rail.dataset.geometry!==geometry){
      rail.dataset.geometry=geometry;
      rail.classList.toggle("pet-side",side);
      rail.style.width=width+"px";
      rail.style.left=(canvasRect.left+(side?w-width-6:(w-width)/2))+"px";
      rail.style.maxHeight=height+"px";
      rail.style.top=side?(canvasRect.top+top)+"px":"auto";
      rail.style.bottom=side?"auto":(window.innerHeight-canvasRect.top-bottom)+"px";
      showCard(rail.querySelector(".pet-current"));
    }
    return side?{right:width+12,bottom}:{right:0,bottom:Math.max(top+1,bottom-rail.offsetHeight-4)};
  }
  function issue(p,name){
    const error=command(p,name);
    if(error)return game.warn(error);
    game.update();
  }
  function cardFor(p,i,pets,active,ready,enemy){
    const card=el(rail,"article",null,"pet-mini"+(active===p?" pet-current":""));
    card.dataset.unit=p.persistentUid||String(p.id);
    const title=(i+1)+". "+p.name;
    card.setAttribute("aria-label",title);
    const head=el(card,"div",null,"pet-mini-head");
    const pick=button(head,"",()=>selectUnit(p),!ready,"pet-pick");
    pick.title="Select "+title+" to move on the map";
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
    el(text,"span","AC "+p.ac+" · ATK +"+p.atk+" · "+p.moveLeft+" ft left","pet-numbers");
    if(pets.length>1){
      const next=button(head,"›",()=>showCard(rail.children[(i+1)%pets.length]),false,"pet-page");
      next.setAttribute("aria-label","Show next pet");
    }
    const actions=el(card,"div",null,"pet-mini-actions");
    const hit=button(actions,attackLabel(p),()=>attackPet(p),!ready||p.actionUsed||!enemy,"pet-hit");
    hit.title=enemy?"Target "+enemy.name+" · "+O.VTT.getUnitDistFt(p,enemy)+" ft":"Select a target";
    const skills=B.unlocked(p);
    if(p.training){
      const used=spent(p,"stance");
      for(const [name,desc] of Object.entries(stances)){
        const order=button(actions,name,()=>issue(p,name),!ready||used);
        order.title=desc;
        order.setAttribute("aria-pressed",String(p.stanceOrder===name));
      }
      for(const skill of skills.filter(t=>commands[t.name])){
        const used=spent(p,skill.name);
        const b=button(actions,skill.name,()=>issue(p,skill.name),!ready||used,"pet-support");
        b.title=used?"Used this battle":commands[skill.name];
        if(used)b.classList.add("pet-spent");
      }
    }
    const auto=skills.filter(t=>!commands[t.name]);
    if(auto.length){
      const details=el(card,"details",null,"pet-traits");
      const summary=el(details,"summary");
      summary.textContent=auto.map(t=>t.name+(t.once&&spent(p,t.name)?" ✓":"")).join(" · ");
      for(const t of auto)el(details,"p",t.name+" — "+(t.once&&spent(p,t.name)?"Used this battle.":t.text));
    }
    return card;
  }
  function hud(){
    const v=O.VTT,dock=document.getElementById("vtt-combat-dock");
    if(!dock)return;
    const s=v.state,active=v.active?v.getActiveUnit():null;
    const pets=active && !game.combat?.victoryPending?v.getPlayerSummons():[];
    const ready=!!active && s.turn==="hero"&&!s.moving&&!s.targetMode;
    const driving=!!active?.isAlly && s.turn==="hero"&&!s.targetMode;
    dock.classList.toggle("pet-driving",driving);
    if(lastBoard!==s){
      lastBoard=s;lastActive=null;collapsed=false;
    }
    if(active?.isAlly && active!==lastActive)collapsed=false;
    const toggle=document.getElementById("oh-combat-unit-toggle");
    if(toggle){
      toggle.hidden=!pets.length;
      toggle.textContent="Pets "+pets.length;
      toggle.title=collapsed?"Show pet cards":"Hide pet cards";
      toggle.setAttribute("aria-expanded",String(!collapsed&&!!pets.length));
    }
    if(driving){
      let label=document.getElementById("pet-active-label");
      if(!label){
        label=document.createElement("span");label.id="pet-active-label";
        document.getElementById("combat-category-tabs").before(label);
      }
      label.replaceChildren();
      button(label,"Hero",()=>selectUnit(null),!ready);
      const target=v.getSelectedEnemy();
      el(label,"span",active.name+(target?" → "+target.name:""));
    }
    if(!rail){
      rail=document.getElementById("vtt-unit-switcher");
      if(!rail)return;
      document.getElementById("combat-panel").appendChild(rail);
      rail.className="pet-rail";
      rail.setAttribute("aria-label","Pet commands");
      rail.setAttribute("role","region");
    }
    rail.hidden=!pets.length||collapsed;
    if(rail.hidden){lastActive=active;return;}
    const left=rail.scrollLeft,top=rail.scrollTop;
    const expanded=new Set([...rail.querySelectorAll("details[open]")].map(d=>d.parentElement.dataset.unit));
    const focus=document.activeElement;
    const index=rail.contains(focus)?[...rail.querySelectorAll("button,summary")].indexOf(focus):-1;
    rail.replaceChildren();
    const enemy=v.getSelectedEnemy();
    const cards=pets.map((p,i)=>cardFor(p,i,pets,active,ready,enemy));
    for(const card of cards)if(expanded.has(card.dataset.unit)&&card.querySelector("details"))card.querySelector("details").open=true;
    rail.scrollLeft=left;rail.scrollTop=top;
    if(active!==lastActive && driving)showCard(cards[pets.indexOf(active)]);
    if(index>=0)rail.querySelectorAll("button,summary")[index]?.focus({preventScroll:true});
    lastActive=active;
  }
  O.PetOrders={init:x=>{game=x;},open,close,cast,command,autoPrepare,npcTurn,deploy,hud,toggleCards,layoutCards,sheet,sources,quote,summon,preview};
})(window.OAKHAVEN);
