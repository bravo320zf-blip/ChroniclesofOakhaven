// Reading order follows the equipment atlases, then ammunition.
(() => {
  'use strict';
  const O=window.OAKHAVEN;
  const families={
    bow: ['Bow',60,6,'Arrow','agility',
      'Ash Shortbow|Willow Snare|Yew Hunter|Tusk Recurve|Bronze Oak|Coral Wake|Iron Briar|Rootbound|Redhorn|Moonstring|Caldera Bend|Swanflight|Rime Limb|Widow Silk|Drakefire|Suncrest|Eclipse|Bough of Ages'],
    crossbow: ['Crossbow',50,8,'Bolt','agility',
      'Oak Scout|Iron Windlass|Walnut Arbalest|Blacksteel|Ivory Quarrel|Deckhand|Copper Cog|Viperstock|Red Chapel|Frostlock|Amber Siege|Briar Engine|Wing of Dawn|Magma Jack|Voidspindle|Wyrmjaw|King’s Ransom|Starfall'],
    gun: ['Gun',45,10,'Round','agility',
      'Dockside Pistol|Blackpowder Musket|Brass Thunder|Ivory Duelist|Watchtower Rifle|Privateer|Clockwork Carbine|Vitriol|Twin Embers|Winterbite|Stormcoil|Silver Wolf|Furnace Cannon|Ghostwake|Veil Piercer|Golden Eagle|Dragon’s Roar|Daybreak'],
    wand: ['Wand',45,6,null,'arcana',
      'Willow Spark|Marrow Needle|Copper Fork|Jade Sprig|Tide Pearl|Ruby Flare|Crescent|Honey Queen|Ice Shard|Obsidian Thorn|Rosebud|Grave Whisper|Tempest Spine|Emerald Wyrm|Violet Gaze|Sky Diamond|Phoenix Tail|North Star'],
    artifact: ['Magic Artifact',40,10,null,'spirit',
      'Seer’s Brass Orb|Broken Glyph|Verdant Seal|Echo Mirror|Azure Shard|Hourglass of Blood|Fettered Skull|Storm Cube|Hoarfrost Crown|Solar Disc|Eye Beyond|Bell of Silence|Phantom Codex|Heart of Cinders|Event Horizon|Dragon Idol|Seraph Halo|Astral Prism'],
    slingshot: ['Slingshot',35,4,'Stone','agility',
      'Hazel Fork|Leather Snap|Antler Sling|Copper Twist|Rivet|Conch Chime|Vine Whip|Crimson Fork|Deepforge|Sunburst']
  };
  const ammunition={
    bow:'Field|Barbed|Adder|Firebrand|Rime|Storm|Silver|Obsidian|Bone|Acid|Void|Sun|Emerald',
    crossbow:'Iron|Hooked|Serrated|Blaze|Frost|Spark|Venom|Silver|Bone|Void|Sun|Onyx',
    gun:'Lead|Brass|Iron|Ember|Rime|Shock|Venom|Silver|Obsidian|Void|Sun|Diamond',
    slingshot:'River|Clay|Iron|Spiked|Blaze|Frost|Spark|Venom|Silver|Void|Sun|Emerald|Opal'
  };
  const items={}, recipes=[], ranks=['common','uncommon','rare','very_rare','legendary'];
  let serial=0;
  function add(it){
    items[it.id]=it;
    window.OAKHAVEN_ITEM_IMAGES[it.id]='images/items/ranged_'+(++serial)+'.jpg';
  }
  for(const [family,[label,range,die,ammo,stat,names]] of Object.entries(families)){
    const list=names.split('|');
    list.forEach((name,i)=>{
      const tier=Math.floor(i*5/list.length);
      const rangeFt=range+5*(i%4)+5*tier;
      const capacity=ammo?0:(family==='wand'?6:4)+tier;
      const cost=ammo?0:family==='wand'?1:2;
      const power=tier+Number(i%4===2)+(family==='slingshot'?1:0);
      const element=ammo?'physical':family==='wand'?'arcane':'radiant';
      const feed=ammo?'Each shot uses one '+ammo.toLowerCase()+', even on a miss':
        'Holds '+capacity+' charges. Each shot spends one. Recharge outside combat for '+cost+' MP per charge';
      add({id:family+'_'+(i+1),name,type:'ranged',family,rangeFt,die,power,capacity,cost,stat,element,
        rarity:ranks[tier],value:[18,45,95,200,400][tier]+2*(i%4),
        desc:label+' · '+rangeFt+' ft · Base damage 1d'+die+(power?' + '+power:'')+
          (ammo?'':' '+element)+' · Scales with '+stat+'. '+feed+'.'});
    });
  }
  for(const [family,text] of Object.entries(ammunition)){
    const [label,,,kind]=families[family];
    text.split('|').forEach((prefix,i)=>{
      const id='ammo_'+family+'_'+(i+1);
      const element=/Fire|Ember|Blaze/.test(prefix)?'fire':/Rime|Frost/.test(prefix)?'cold':
        /Spark|Shock|Storm/.test(prefix)?'lightning':/Adder|Venom|Acid/.test(prefix)?'poison':
        /Sun|Silver/.test(prefix)?'radiant':/Void/.test(prefix)?'arcane':'physical';
      const tier=Math.min(2,Math.floor(i/4));
      const power=tier+Number(i%2===1)+Number(i===12), accuracy=Number(i>0&&i%2===0);
      add({id,name:prefix+' '+kind,type:'ammo',family,power,accuracy,element,
        value:1+tier*3,rarity:ranks[tier],
        desc:label+' only · +'+accuracy+' accuracy · +'+power+' damage · '+element+'. Spent even on a miss.'});
      const mats={iron_ore:1};
      if(i>0)mats[['bone_dust','glowcap_spores','alchemical_oil','runed_shards'][i%4]]=1+tier;
      recipes.push({result:id,gold:1+tier,mats,desc:'Make one '+items[id].name+' for a '+label+'.'});
    });
  }
  O.registerItems(items);
  O.registerRecipes(recipes);

  // Preserve existing item IDs and enchanted properties when loading older saves.
  const legacy={vom_bow_accuracy:'bow',bk_stormheart_bow:'bow',vom_golden_bolt:'crossbow',
    vom_pistol_umbral:'gun',bk_arquebus:'gun',bk_blunderbuss:'gun',bk_flintlock_pistol:'gun'};
  for(const [id,family] of Object.entries(legacy)){
    const it=O.items[id];
    if(!it)continue;
    const [label,rangeFt,die,kind]=families[family];
    Object.assign(it,{type:'ranged',family,rangeFt,die,power:it.atk||0,capacity:0,stat:'agility',element:'physical',
      desc:it.desc+' '+label+' · '+rangeFt+' ft. Each normal shot uses one '+kind.toLowerCase()+', even on a miss.'});
    if(it.activeAbility && !it.activeAbility.damagePerStrike){
      it.activeAbility.desc+=' This ability uses no ammunition.';
    }
    items[id]=it;
  }
  function migrate(actor){
    const slots=actor.equipment??={};
    slots.ranged??=null;
    if(legacy[slots.weapon]&&!slots.ranged){
      slots.ranged=slots.weapon;
      slots.weapon=null;
    }
  }
  const training={
    bow:['ranger','monk_way_of_the_unerring_arrow','cleric_hunting_domain','bard_greenleaf_college','warlock_hunter_in_darkness'],
    crossbow:['rogue','ranger_vampire_slayer','warrior_legionary','bard_college_of_tactics','inquisitor'],
    gun:['ranger_gunslinger','rogue_sapper','rogue_smuggler','warrior_buccaneer','arcanist_school_of_black_powder','cleric_black_powder_domain','sorcerer_black_powder_sorcery'],
    wand:['arcanist','sorcerer','witch','arcane_trickster','theurge_dweomercrafter'],
    artifact:['cleric','warlock','theurge','paladin_oath_of_radiance','druid_circle_of_crystals','bard_college_of_echoes'],
    slingshot:['druid','monk','rogue_underfoot','barbarian_path_of_mistwood','ranger_briar_trapper','bard_college_of_the_cat']
  };
  function trained(actor,family){
    return training[family].some(id=>[actor.classId,actor.archId,actor.subclassId].includes(id));
  }
  function proficiency(actor,family){
    return families[family][0]+(trained(actor,family)
      ? " Proficiency · +1 Accuracy, +1 Damage" : " · Not Proficient");
  }
  function starter(actor){
    const physical=['gun','bow','crossbow','slingshot'];
    const family=physical.find(f=>training[f].includes(actor.subclassId)) ||
      physical.find(f=>trained(actor,f));
    return family?{weapon:family+'_1',stack:{id:'ammo_'+family+'_1',qty:10}}:null;
  }
  function weapon(actor){return items[actor?.equipment?.ranged];}
  function ammoList(actor){
    const w=weapon(actor), amounts=new Map();
    for(const entry of actor.backpack||actor.inventory||[]){
      const id=entry?.id||entry, it=items[id];
      if(it?.type==='ammo' && it.family===w?.family)
        amounts.set(id,(amounts.get(id)||0)+(entry.qty??1));
    }
    return [...amounts].filter(([,qty])=>qty>0);
  }
  // Stored mana belongs to the owner and weapon model, never to the party or a saleable stack.
  function charges(actor,w){
    return Math.min(w.capacity,Math.max(0,Math.floor(actor.rangedCharges?.[w.id]||0)));
  }
  function charge(actor,inCombat){
    const w=weapon(actor);
    if(inCombat||!w?.capacity||actor.dead||actor.downed||actor.hp<=0)return false;
    const old=charges(actor,w);
    if(old>=w.capacity||!(actor.mp>=w.cost))return false;
    actor.mp-=w.cost;
    (actor.rangedCharges??={})[w.id]=old+1;
    return true;
  }
  function profile(actor){
    const w=weapon(actor);
    if(!w||w.type!=='ranged')return null;
    const list=ammoList(actor);
    const [id,count]=list.find(([id])=>id===actor.ammoChoice?.[w.family])||list[0]||[];
    const ammo=items[id], remaining=w.capacity?charges(actor,w):count||0;
    const trainedHere=trained(actor,w.family);
    const feed=w.capacity?remaining+'/'+w.capacity+' charges':ammo?ammo.name+' ×'+count:'Needs '+families[w.family][3]+'s';
    return {...w,mode:'ranged',meleeReach:5,ammo,remaining,feed,trained:trainedHere,
      accuracy:(ammo?.accuracy||0)+Number(trainedHere),
      power:w.power+(ammo?.power||0)+Number(trainedHere),
      element:ammo?.element||w.element};
  }
  function spend(actor,expected){
    const shot=profile(actor);
    if(!shot?.remaining || shot.id!==expected?.id || shot.ammo?.id!==expected.ammo?.id)return false;
    if(shot.capacity)actor.rangedCharges[shot.id]--;
    else{
      const bag=actor.backpack||actor.inventory;
      const index=bag.findIndex(e=>(e?.id||e)===shot.ammo.id && (e.qty??1)>0);
      if(index<0)return false;
      if(bag[index].qty>1)bag[index].qty--;
      else bag.splice(index,1);
    }
    return true;
  }
  function controls(panel,actor,locked,refresh){
    const w=profile(actor);
    if(!w)return;
    const box=document.createElement('div');
    box.className='text-xs text-amber-200 flex flex-wrap gap-2 items-center py-1';
    box.textContent=proficiency(actor,w.family)+' · '+w.rangeFt+' ft · '+w.feed;
    const control=document.createElement(w.capacity?'button':'select');
    control.className='rounded px-2 py-1 bg-stone-800 border border-stone-600 disabled:opacity-50';
    if(w.capacity){
      control.type='button';
      control.textContent=locked()?'Charge outside battle':'Charge +1 ('+w.cost+' MP)';
      control.disabled=locked()||actor.mp<w.cost||w.remaining>=w.capacity;
      control.onclick=()=>{if(charge(actor,locked()))refresh();};
    }else{
      control.setAttribute('aria-label','Choose ammunition');
      for(const [id,n] of ammoList(actor))control.add(new Option(items[id].name+' ×'+n,id));
      if(!w.ammo){panel.appendChild(box);return;}
      control.value=w.ammo.id;
      control.onchange=()=>{(actor.ammoChoice??={})[w.family]=control.value;refresh();};
    }
    box.appendChild(control);
    panel.appendChild(box);
  }
  O.Ranged={migrate,families,items,training,trained,proficiency,starter,profile,charge,spend,controls,ammoList};
})();
