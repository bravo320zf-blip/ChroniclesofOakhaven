// Settlement-specific, deterministic, finite market inventories.
(() => {
  'use strict';
  const O = window.OAKHAVEN;
  const base = ['armory', 'apothecary'];
  const special = ['curios', 'scrolls', 'outfitter', 'alchemist', 'materials', 'arcane', 'manuals'];
  const all = [...base, ...special];
  const names = {
    armory: ['Armory', 'Steel and shields for the road.', '#dc2626'],
    apothecary: ['Apothecary', 'Fresh remedies and restorative draughts.', '#059669'],
    curios: ['Trinket Merchant', 'Charms, rings and curios with stories of their own.', '#7c3aed'],
    scrolls: ['Scroll Scribe', 'Carefully copied spells for patient students.', '#2563eb'],
    outfitter: ['Expedition Outfitter', 'Cloaks, camp kits and supplies for long journeys.', '#a16207'],
    alchemist: ['Alchemist', 'Measured mixtures and volatile flasks.', '#d97706'],
    materials: ['Crafting Supplier', 'Ore, herbs and reagents from local trade routes.', '#78716c'],
    arcane: ['Arcane Outfitter', 'Staves, robes and spellcasting implements.', '#0891b2'],
    manuals: ['Combat Instructor', 'Written techniques for experienced adventurers.', '#be123c']
  };
  // Explicit rosters prevent otherwise-identical villages; all also carry essential services.
  const rosters = {
    oakhaven_village: ['curios','outfitter'], briarwatch: ['outfitter','materials'], riverwood: ['alchemist','outfitter'],
    stonebridge: ['materials','manuals'], bramblewood: ['alchemist','arcane'], millers_crossing: ['materials','alchemist'], emberton: ['manuals','outfitter'],
    blackwater: ['alchemist','curios'], bogsend: ['materials','curios'], brahrwatch: ['manuals','curios'], cragside: ['materials','arcane'],
    loch_caledon: ['scrolls','outfitter'], varad_loch: ['scrolls','curios'], ironvein: ['materials','scrolls'], duskwood: ['outfitter','arcane'],
    eldergrove: ['scrolls','arcane'], icewind_vale: ['alchemist','manuals'],
    pirate_bay_east: ['curios','outfitter','alchemist','manuals'], pirate_bay_north: ['outfitter','materials','scrolls','arcane']
  };
  const biomeFocus = {
    emerald_heartland: ['leather_armor','hunting_blade','iron_ore','glowcap_spores','scout_cloak'],
    shadowfen: ['venomfang_blade','antidote','glowcap_spores','shadow_essence','shadow_boots'],
    highland_moors: ['fine_steel_blade','chainmail','sea_salt','travel_cloak','bone_dust'],
    ironreach: ['dwarven_waraxe','dwarven_plate','steel_shield','iron_ore','runed_shards'],
    sylvan_canopy: ['hunting_blade','briarweave_mail','scout_cloak','glowcap_spores','moonstone_shard'],
    mystic_reach: ['runed_staff','apprentice_tome','ring_arcana','runed_shards','moonstone_shard'],
    frostbound_marches: ['chainmail','sea_coat','frost_essence','camping_kit_uncommon','steel_shield'],
    ashlands: ['ember_staff','alchemist_bomb','obsidian_dust','alchemical_oil','runeforged_axe']
  };
  const pools = {
    armory: ['iron_sword','runed_staff','apprentice_tome','steel_dagger','hunting_blade','fine_steel_blade','dwarven_waraxe','venomfang_blade','blessed_mace','leather_armor','chainmail','briarweave_mail','dwarven_plate','wooden_shield','steel_shield','sun_buckler','aegis_bastion','runeforged_axe','bk_gambeson','bk_brigandine','bk_khopesh','bk_katar','bk_chakram','bk_estoc','bk_tower_shield','bk_spiked_buckler','bk_parrying_dagger'],
    apothecary: ['health_potion','mana_elixir','antidote','greater_potion','starlight_vial','torch','camping_kit_common'],
    curios: ['lucky_coin','ring_vitality','ring_arcana','warding_signet','sunfire_amulet','bk_beads_of_contemplation','bk_medic_s_sash','bk_charm_of_restoration','bk_circlet_of_holly'],
    scrolls: ['scroll_firebolt','scroll_mend_wounds','scroll_arcane_shield','scroll_shadowstep','scroll_turn_undead','scroll_frost_nova','scroll_detect_traps'],
    outfitter: ['torch','travel_cloak','scout_cloak','shadow_boots','sea_coat','camping_kit_common','camping_kit_uncommon','camping_kit_rare','bk_knight_sergeant_s_surcoat'],
    alchemist: ['antidote','alchemist_bomb','elixir_heroism','starlight_vial','phoenix_tonic','bk_smoke_bomb','bk_powder_bomb'],
    materials: ['iron_ore','glowcap_spores','bone_dust','sea_salt','alchemical_oil','shadow_essence','runed_shards','frost_essence','moonstone_shard','obsidian_dust'],
    arcane: ['runed_staff','scholar_robes','apprentice_tome','ember_staff','astral_rod','shadow_vestments'],
    manuals: ['manual_shockwave','manual_shield_bash','manual_whirlwind_slash','manual_harpoon_drag','manual_riposte_stance','manual_heroic_leap','manual_hamstring_strike','manual_sunder_armor','manual_caltrop_scatter','manual_second_wind']
  };
  const staples = {armory:['iron_sword','leather_armor','wooden_shield','runed_staff'], apothecary:['health_potion','mana_elixir','torch','camping_kit_common'], outfitter:['torch','camping_kit_common']};
  const unlimited = new Set(['health_potion','mana_elixir','torch','camping_kit_common']);
  const first = ['Alden','Mara','Tavin','Ilyra','Brann','Sera','Neris','Oren','Merrit','Vessa','Dain','Liora'];
  const last = ['Reed','Ashwell','Stonehand','Vale','Thorn','Wren','Dusk','Copper','Frost','Briar','Tide','Moon'];
  function hash(s) { let h=2166136261; for(const c of String(s)){h=Math.imul(h^c.charCodeAt(0),16777619);} return h>>>0; }
  function location(id) {
    id = id==='oakhaven' || !id ? 'oakhaven_village' : id;
    return O.NORTARIA_WORLD_GRAPH?.locations?.find(l=>l.id===id) || {id,name:id==='oakhaven_village'?'Oakhaven':id,type:'village',biome:'emerald_heartland'};
  }
  function roster(loc) {
    if (['city','capital_city'].includes(loc.type)) return [...all];
    const n=loc.type==='town'?4:2;
    const extra=rosters[loc.id] || special.slice().sort((a,b)=>hash(loc.id+a)-hash(loc.id+b)).slice(0,n);
    return [...base,...extra];
  }
  // Sheet positions are numbered 1–9 in reading order. Keep returning sellers
  // recognizable across restocks, districts and new settlements added to the graph.
  // Each column is a shop in "all" order; a dash leaves room for future stalls.
  const portraits = {
    oakhaven_village:    '111-1----',
    briarwatch:          '32--2-4--',
    riverwood:           '53--75---',
    stonebridge:         '48----1-1',
    bramblewood:         '25---2-1-',
    millers_crossing:    '86---73--',
    emberton:            '67--6---2',
    crown_reach:         '785439825',
    blackwater:          '943--4---',
    bogsend:             '129---7--',
    brahrwatch:          '457-----3',
    cragside:            '23----94-',
    greyhaven_port:      '862691534',
    loch_caledon:        '69-25----',
    varad_loch:          '3683-----',
    ironvein:            '91-7--2--',
    ironhammer_citadel:  '574845681',
    sylvanor:            '245567168',
    duskwood:            '49--8--5-',
    pirate_bay_east:     '676-34--9',
    eldergrove:          '72-1---3-',
    aetheris:            '388963797',
    pirate_bay_north:    '98-84-58-',
    northport:           '613349277',
    frostfall_citadel:   '957598846',
    icewind_vale:        '84---6--8'
  };
  function vendor(loc,key) {
    const [name,quote,color] = names[key];
    const slot=Number(portraits[loc.id]?.[all.indexOf(key)]) || 1+hash(loc.id+':'+key)%9;
    const token='merchants/'+key+'_'+slot+'.png';
    const original=O.shops[key];
    const npc=loc.id==='oakhaven_village' && original?.npc ? original.npc : first[hash(loc.id+key)%first.length]+' '+last[hash(key+loc.id)%last.length];
    return {name, npc, quote:loc.id==='oakhaven_village' && original?.quote || '"'+quote+'"',token,color};
  }
  function eligible(it, level, city, key) {
    if(!it || it.unique || it.questOnly || it.noShop || !(it.value>0)) return false;
    const rank={common:1,uncommon:2,rare:3}[it.rarity||'common'];
    if(!rank) return false;
    if(key==='scrolls'||key==='manuals') return level >= (rank===3?8:5) && it.value<=Math.min(180,level*25);
    if(rank===2 && level<3) return false;
    if(rank===3 && (level<(city?7:10))) return false;
    return it.value <= Math.max(32,level*22);
  }
  function generate(loc,key,level,cycle) {
    const city=['city','capital_city'].includes(loc.type);
    const seed=loc.id+':'+key+':'+cycle;
    const ids=(pools[key]||[]).filter(id=>eligible(O.items[id],level,city,key));
    const fixed=(staples[key]||[]).filter(id=>ids.includes(id));
    const focus=biomeFocus[loc.biome]||[];
    const score=id=>(focus.includes(id)?0:1)*4294967296+hash(seed+id);
    const rotated=ids.filter(id=>!fixed.includes(id)).sort((a,b)=>score(a)-score(b)||a.localeCompare(b));
    const limit=key==='scrolls'||key==='manuals'? (city?3:2) : (city?9:7);
    const rare = rotated.find(id=>O.items[id].rarity==='rare');
    const regular=rotated.filter(id=>O.items[id].rarity!=='rare');
    const selected=[...fixed,...regular].slice(0,Math.max(0,limit-(rare?1:0)));
    if(rare)selected.push(rare);
    // Keep essentials in stock while rotating a level-appropriate selection per family.
    if(O.Ranged && key==='armory'){
      for(const [family,def] of Object.entries(O.Ranged.families)){
        const stock=Object.values(O.Ranged.items).filter(it=>it.family===family && eligible(it,level,city,key));
        for(const type of ['ranged','ammo']){
          const options=stock.filter(it=>it.type===type && (type!=='ammo'||it.id!=='ammo_'+family+'_1'));
          if(options.length)selected.push(options[hash(loc.id+family+type+cycle)%options.length].id);
        }
        if(def[3]) selected.push('ammo_'+family+'_1');
      }
    }
    return selected.map(id=>{
      const it=O.items[id];
      const premium=(key==='scrolls'||key==='manuals')?2.2:it.rarity==='rare'?1.65:1.4;
      // Existing Persuasion discount is capped at 10%; retain profit-free resale even afterwards.
      const price=Math.max(Math.ceil((it.value+1)/.9),Math.ceil(it.value*premium));
      const qty=it.type==='ammo'?(id.endsWith('_1')?null:12):unlimited.has(id)?null:it.type==='material'?4:it.type==='consumable'||it.type==='bomb'?2:1;
      return {id,price,qty};
    });
  }
  function shop(state,loc,key,day) {
    const cycle=Math.floor((Math.max(1,Math.floor(day||1))-1)/3);
    if(!state.settlementMarkets || typeof state.settlementMarkets!=='object' || Array.isArray(state.settlementMarkets)) state.settlementMarkets={};
    const ledger=state.settlementMarkets;
    const old=ledger[loc.id];
    // A single level snapshot for every merchant in the settlement until the next restock.
    if(!old || old.cycle!==cycle || !old.vendors) ledger[loc.id]={cycle,level:Math.max(1,state.level||1),vendors:{}};
    const record=ledger[loc.id];
    if(!Array.isArray(record.vendors[key])) record.vendors[key]=generate(loc,key,record.level,cycle);
    // Add the new counter once to saved markets without refilling sold stock.
    if(key==='armory' && O.Ranged && !record.vendors[key].some(row=>row.id==='ammo_bow_1')){
      const stock=record.vendors[key], existing=new Set(stock.map(row=>row.id));
      for(const row of generate(loc,key,record.level,cycle)){
        if(O.Ranged.items[row.id] && !existing.has(row.id))stock.push(row);
      }
    }
    return {...vendor(loc,key),stock:record.vendors[key],restockDay:cycle*3+4};
  }
  function room(template,loc) {
    const points=[[4,5],[10,5],[12,8],[2,6],[8,6],[10,8],[2,9],[5,10],[14,10]];
    return {...template,marketLocation:loc,npcs:roster(loc).map((key,i)=>{
      const v=vendor(loc,key), existing=template.npcs?.find(n=>n.action?.shop===key);
      const [x,y]=points[i];
      return {...existing,id:loc.id+'_'+key+'_vendor',name:v.npc,role:v.name,tokenImg:'images/tokens/'+v.token,color:v.color,accent:'#fde68a',icon:existing?.icon||'🛒',waypoints:[{x,y}],speed:0,barks:[v.quote],action:{type:'market',shop:key}};
    })};
  }
  function localRoom(template,loc) {
    return {...template,npcs:(template.npcs||[]).map(n=>{
      const key=n.action?.shop;if(!names[key])return n;
      const v=vendor(loc,key);return {...n,id:loc.id+'_'+key+'_shopkeeper',name:v.npc,role:v.name,tokenImg:"images/tokens/"+v.token,color:v.color,barks:[v.quote]};
    })};
  }
  // Resolve at entry so an overnight restock never moves a stall under the player.
  function visit(room,day) {
    const loc=room.marketLocation;
    const size=['city','capital_city'].includes(loc.type)?'city':'village_town';
    const variants=O.MarketLayouts.sets[loc.biome]?.[size];
    const index=variants ? (hash(loc.id)+Math.floor((day-1)/3))%variants.length : 0;
    const plan=O.MarketLayouts.plans[variants?.[index] || 'courtyard'];
    const src=variants ? 'images/battlemaps/Markets/'+loc.biome+'_'+size+'_market_v0'+(index+1)+'.webp.'+(plan.extension || 'jpeg') : room.bgImg;
    const grid=variants ? plan.grid : room.grid;
    const spawn={x:grid[11].indexOf('E'),y:10};
    const npcs=room.npcs.map((n,i)=>({...n,speed: .76+(i%4)*.13,
      waypoints:plan.routes[i].map(([x,y])=>({x,y})),barks:[]}));
    // Prefer a free tile beside both ends of the patrol. Keep browsing spots distinct.
    const spots=[];
    const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
    const patrols=npcs.flatMap(n=>n.waypoints);
    for(const [seller,n] of npcs.entries()){
      const candidates=[];
      for(const {x,y} of n.waypoints) for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const p={x:x+dx,y:y+dy,seller};
        if(grid[p.y]?.[p.x]!=='.'||!distance(p,spawn)||n.waypoints.some(q=>!distance(p,q))) continue;
        const cost=10*spots.some(q=>!distance(p,q))+4*patrols.some(q=>!distance(p,q))
          +Math.max(...n.waypoints.map(q=>distance(p,q)));
        candidates.push({p,cost});
      }
      spots.push(candidates.sort((a,b)=>a.cost-b.cost)[0].p);
    }
    const customers=room.wanderers.slice(0,size==='city'?4:3);
    const wanderers=customers.map((w,i)=>{
      const start=Math.floor(i*spots.length/customers.length);
      return {...w,stops:spots.slice(start).concat(spots.slice(0,start))};
    });
    return {...room,grid,spawn,nortariaBiome:loc.biome,customBgImg:src,bgImg:src,
      props:variants?[]:room.props,npcs,wanderers};
  }

  const trades={
    armory:['Will this edge hold?', 'Try it on that oak block.'],
    apothecary:['Anything for blisters?', 'Comfrey balm. Just a dab.'],
    curios:['Is it meant to glow?', 'Only in moonlight. Usually.'],
    scrolls:['Will the ink run?', 'Sealed with beeswax.'],
    outfitter:['A cloak for the rain?', 'Try this waxed one.'],
    alchemist:['Why is it fizzing?', 'Easy now. Keep it upright.'],
    materials:['Is that silver ore?', 'Fresh from the mines.'],
    arcane:['May I hold the wand?', 'Point it away from us.'],
    manuals:['Any field guides?', 'Here. Hand-drawn maps, too.']
  };
  function browse(scene,w,target,ts) {
    const n=scene.npcs[target.seller];
    if(!n || ts<n.speechUntil || ts<(scene.nextMarketChat||0))return;
    // Give each seller a turn before repeating any of the exchanges.
    if(n.hasChatted){
      if(scene.npcs.some(other=>other.action?.shop&&!other.hasChatted))return;
      for(const other of scene.npcs)other.hasChatted=false;
    }
    n.hasChatted=true;
    const news=scene.hooks?.marketReport?.(scene.def?.marketLocation?.id);
    const lines=news && !w.heardReport ? ["Any word from the square?",news] : w.lastShop===target.seller || Math.random()<.25
      ? ["What's your best price?","Take two and we'll talk."] : trades[n.action.shop];
    if(news)w.heardReport=true;
    w.lastShop=target.seller;
    w.speech=lines[0]; w.speechUntil=ts+1800;
    n.speech=lines[1]; n.replyAt=ts+1850; n.speechUntil=ts+4000;
    w.pauseUntil=n.pauseUntil=ts+4200;
    scene.nextMarketChat=ts+4300;
  }
  function ambience(ctx,w,h,ts,loc) {
    const t=ts/1000, indoor=loc.biome==='ironreach';
    const snow=loc.biome==='frostbound_marches', arcane=loc.biome==='mystic_reach';
    const embers=indoor || loc.biome==='ashlands';
    ctx.save();
    ctx.scale(w/900,h/600);
    for(let i=0;i<32;i++){
      const gust=t*48+16*Math.sin(t*1.5);
      const x=indoor? (i*347)%900+8*Math.sin(i+t) : (i*347+gust*(.7+i%3*.22))%940-20;
      const y=embers?600-(t*31+i*127)%600:(i*127+16*Math.sin(i+t*1.4)+t*(snow?38:9))%620-10;
      ctx.fillStyle=embers?'#ffb552':snow?'#ffffff':arcane?'#85eaff':i%3?'#ffe3a2':'#b2c769';
      ctx.globalAlpha=.42+.26*Math.sin(t*2+i);
      ctx.beginPath();
      ctx.ellipse(x,y,embers||snow||arcane?1.4:3,1.1,t*2+i,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
    if(!indoor) O.Streets.birds(ctx,ts,w,h);
  }
  // Each pose list contains one-based positions on the approved sheet. Rotate
  // suitable expressions by game day, keeping rerenders and reloads stable.
  const specialPoses = {
    vexx: {1:[1,5,4], trade:[2,3,6,7,8,9]},
    traveling_road_merchant: {walk:[1,4,7,9], 1:[5,3,6], 2:[2], trade:[5,6,3,8]},
    merchant_bandit_ambush: {walk:[1,2,3], alarm:[5,4,6], 1:[5,4,6], 4:[7], trade:[8,9]},
    mysterious_peddler: {walk:[1,2,3], 1:[5,7,6], 2:[9,4], 3:[8], 4:[1]},
    barnaby_quill: {1:[1,2,4], 2:[5,6,9], 3:[3,7], 4:[8,2]},
    stranded_lantern_peddler: {1:[3,1,2], 2:[5,7,8], 3:[9,6], 4:[4,7]},
    fog_bound_relic_peddler: {1:[2,1,5], 2:[3,7,8], 3:[9,4,6], 4:[8]}
  };
  const encounterSheets = {
    traveling_road_merchant:'corwin', merchant_bandit_ambush:'halric',
    mysterious_peddler:'lantern_draped_peddler'
  };
  function specialPortrait(id,scene,day=O.getWorldTime?.()?.day || 1) {
    const poses=specialPoses[id]?.[scene];
    if(!Array.isArray(poses))return '';
    const slot=poses[Math.max(0,Math.floor(day)-1)%poses.length];
    return 'images/tokens/merchants/'+(encounterSheets[id]||id)+'_'+slot+'.png';
  }
  O.SettlementMarkets={location,roster,vendor,shop,room,localRoom,generate,visit,browse,ambience,specialPortrait};
})();
