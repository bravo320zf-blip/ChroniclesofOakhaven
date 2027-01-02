// Run from the repository root with node tests/playtest.cjs. Disposable engine and storage.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const stub = new Proxy(function(){},{
  get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='value'?'Bran':k==='length'?0:k==='open'?false:stub,
  apply:()=>stub,construct:()=>stub
});
Object.assign(global,{window:global,document:stub,location:stub,localStorage:{getItem:()=>null,setItem:stub},
  Image:stub,Audio:stub,Option:stub,matchMedia:stub,requestAnimationFrame:stub,cancelAnimationFrame:stub,
  addEventListener:stub,MutationObserver:stub,ResizeObserver:stub,setTimeout:stub,setInterval:stub,
  innerWidth:1366,innerHeight:768,scrollTo:stub,assert});
const html=fs.readFileSync('chronicles_of_oakhaven_the_gamebook_rpg.html','utf8');
for(const [,path] of html.matchAll(/src="([^":?]+\.js)/g)){
  let s=fs.readFileSync(path,'utf8');
  if(path==='js/engine.js')s=s.replace(/initLaunchScreen\(\);\s*}\)\(\);\s*$/, 'global.play=fn=>eval("("+fn+")()");})();');
  if(path==='js/vtt_combat.js' && process.env.MAPS)
    s=s.replace('function buildGridForMap(', 'global.mapTest={buildGridForMap,computeReachable,checkLineAndCover,resolveMapUrl};\n  function buildGridForMap(');
  if(path==="js/town_interiors.js" && (process.env.PATHS||process.env.SAGAS)) s=s.replace("global.OAKHAVEN.Interiors = Interiors;", "global.pathDefs=INTERIOR_DEFS; global.OAKHAVEN.Interiors = Interiors;");
  vm.runInThisContext(s,{filename:path});
}
global.hasAsset=fs.existsSync;
global.OAKHAVEN_NARRATOR=null;
global.gearedSolo=process.env.GEARED_SOLO==="1";
global.team=process.env.TEAM==='1';
global.stress=process.env.STRESS==='1';
global.trials=Number(process.env.TRIALS||10);
play(function(){
 const v=OAKHAVEN.VTT;
 const confirm=OAKHAVEN.Dialog.confirm;
 OAKHAVEN.Dialog.confirm=function(opts){
   assert.ok(!["Strike","Shoot","Move"].includes(opts.title),"Unexpected combat prompt");
   return confirm.call(this,opts);
 };
 let queue=[];
 window.setTimeout=(f,t)=>queue.push(f);
 function hero(archId='warrior'){
   const mage=archId==='arcanist';
   Object.assign(creation,{archId,subclassId:({warrior:'champion',arcanist:'pyromancer',ranger:'stalker'})[archId],
    pts:0,skills:['Athletics','Perception'],spells:mage?['Firebolt','Arcane Shield']:[],abilities:mage?[]:['Cleave','Power Strike'],
    bonus:{might:mage?0:3,agility:3,arcana:mage?3:0,luck:0,spirit:0}});
   startNewHero();queue=[];
 }
 let opening,used,repeatHeal;
 if(process.env.OPENING){
   let seed=431;
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   const memory=new Map();
   global.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
   const doc=global.document,original=road.scene;
   // Exercise the actual dialogue timers and target handlers with a tiny DOM.
   const timeout=global.setTimeout,clear=global.clearTimeout;
   for(const side of ["cart","seal","skip"]){
     const nodes=[],pending=[],calls=[];
     const make=()=>{
       const el={style:{},append(){},setAttribute(){},focus(){},showModal(){},close(){},
         querySelectorAll:q=>nodes.filter(n=>"."+n.className===q&&!n.removed),remove(){this.removed=true}};
       nodes.push(el);return el;
     };
     global.document={createElement:make,body:make()};
     global.setTimeout=fn=>pending.push(fn);global.clearTimeout=()=>{};
     const flush=()=>{while(pending.length)pending.shift()()};
     const click=t=>nodes.find(n=>!n.removed&&n.textContent===t).onclick();
     original({roadOrigin:0,name:"Bryn",roadHints:true},{name:"Edda"},s=>calls.push(s));
     if(side==="skip")click("Skip to town");
     else{flush();click("Fork");flush();click(side==="cart"?"Lift cart":"Intercept")}
     flush();
     assert.deepEqual(calls,[side==="skip"?null:side]);
   }
   global.document=doc;global.setTimeout=timeout;global.clearTimeout=clear;
   let callback;
   global.document=new Proxy({}, {get:(_,k)=>k==="getElementById"?id=>id==="first-road-enabled"?{checked:true}:doc.getElementById(id):doc[k]});
   road.scene=(h,f,done)=>{assert.equal(h.opening.id,f.id);callback=done};
   let wins=0;
   for(const id of Object.keys(road.builds)){
     const build=road.recommend(id);
     assert.ok(SUBCLASSES.some(s=>s.id===build.subclassId&&s.classId===id));
     assert.equal(Object.values(build.bonus).reduce((a,b)=>a+b),6);
     for(const name of build.skills)assert.ok(SKILLS_LIST.some(s=>s.name===name),name);
     for(const name of build.spells)assert.ok(SPELLS_LIST.some(s=>s.name===name&&!s.scrollOnly),name);
     for(const outcome of ["skip","fled","rescued","cart","seal"]){
       Object.assign(creation,build,{hardcore:true});
       startNewHero();queue=[];
       assert.ok(state.opening);
       const gold=state.gold,hp=state.hp;
       if(outcome==="skip"){
         callback(null);assert.equal(state.mode,"town");assert.ok(!state.firstCrossing&&!state.opening);continue;
       }
       if(outcome==="fled")loadFromSlot(activeSaveSlot);
       callback(outcome==="seal"?"seal":"cart");queue=queue.filter(Boolean);
       assert.ok(activeCombat.isBoss);
       assert.equal(v.state.mapUrl,"images/battlemaps/quests/bm_forest_bandit_road.jpg");
       if(outcome==="fled"){loadFromSlot(activeSaveSlot);combatFlee()}
       else if(outcome==="rescued"){state.hp=0;triggerDeath()}
       else battle(id,true);
       assert.equal(state.mode,"town");assert.equal(state.hp,hp);
       assert.ok(!state.trainingKit&&!state.opening&&!state.activeAdv);
       const crossing=state.firstCrossing;
       if(["fled","rescued"].includes(outcome))assert.equal(crossing.result,outcome);
       const won=crossing.result==="won";
       wins+=Number(won);
       const contact=state.tavernAdventurers.find(c=>c.id===crossing.id);
       assert.ok(contact.recruitable);
       assert.equal(contact.fellowship.trust,outcome==="seal"?2:6);
       assert.equal(state.gold,gold+(won?(outcome==="seal"?12:5):0));
       resolveCrossroads("won");
       loadFromSlot(activeSaveSlot);
       assert.deepEqual(state.firstCrossing,crossing);
       assert.equal(state.gold,gold+(won?(outcome==="seal"?12:5):0));
     }
   }
   assert.ok(wins>0);
   global.document=doc;road.scene=original;
   console.log("Opening presets, skips, flight, rescue, reloads and both paths passed.",wins,"wins in six fights");
   return;
 }
 if(process.env.CONSEQUENCES){
   const realGo=goToAdvPage;
   let effects=0,labels=0;
   for(const a of Object.values(ADVENTURES).filter(a=>Progression.isQuest(a)&&a.pages)){
     for(const [page,room] of Object.entries(a.pages))for(const ch of room.choices||[]){
       const c=ch.check||ch.luck;
       if(c?.failDmg && /[-−]\d+ HP/i.test(c.failMsg)){
         assert.match(failureText(c,123),/-123 HP/);
         labels++;
       }
       if(!ch.onFail)continue;
       hero();startAdventure(a.id);state.activeAdv.page=Number(page);
       state.hp=20;
       const before=state.gold,eff=ch.onFail;
       let destination;
       goToAdvPage=next=>destination=next;
       executeAdvChoice({...ch,check:{...c,dc:99}});
       goToAdvPage=realGo;
       assert.equal(destination,c.fail,a.id);
       assert.equal(state.gold,before+(eff.gold||0),a.id);
       if(eff.cw)assert.ok(state.activeAdv.codewords.includes(eff.cw));
       if(eff.healHp)assert.equal(state.hp,20+eff.healHp);
       if(eff.xp)assert.ok(state.activeAdv.lootXp>0);
       for(const item of eff.items||[])assert.ok(state.backpack.some(e=>getEntryId(e)===item),item);
       effects++;
     }
   }
   assert.ok(effects>=15 && labels>=393);
   for(const [id,page,index,base] of [["bk_bol_02_everforge",8,0,0],["bk_bol_24_void_citadel",1,1,8],
     ["bk_bol_24_void_citadel",1,0,10],["bk_pt_10_stormcallers_tower",1,0,10]]){
     hero();startAdventure(id);if(page!==1)goToAdvPage(page);
     const hp=state.hp,gold=state.gold,ch=ADVENTURES[id].pages[page].choices[index];
     let banner;
     goToAdvPage=(next,b)=>{banner=b;realGo(next,b)};
     executeAdvChoice({...ch,check:{...ch.check,dc:99}});
     goToAdvPage=realGo;
     if(!base)assert.equal(state.gold,gold+15);
     else{
       assert.equal(hp-state.hp,Math.max(base+1,Math.round(base*DIFFICULTY.hazardDmgMult)));
       assert.ok(banner.text.includes("-"+(hp-state.hp)+" HP"));
     }
   }
   applyChoiceEffect({cw:["TEST_A","TEST_B","TEST_A"]});
   assert.deepEqual(state.activeAdv.codewords.slice(-2),["TEST_A","TEST_B"]);
   const cat=SUBCLASSES.find(s=>s.id==="cleric_cat_domain").abilities[0].summonKey;
   assert.equal(OAKHAVEN.summonBestiary[cat].name,"Fey Panther");
   assert.deepEqual(magic().rule(cat),magic().rule("fey_hound"));
   console.log("Failure effects",effects,"damage labels",labels,"transitions and feline summon passed");
   return;
 }
 if(process.env.PATHS){
   const wm=OAKHAVEN.worldMap, byId=wm.BY_ID;
   const opposite={north:'south',south:'north',west:'east',east:'west'};
   let count=0;
   for(const n of Object.values(byId)){
     for(const [dir,exit] of Object.entries(n.exits)){
       const edge=n.id+' '+dir+' -> '+exit.targetId;
       const t=wm.getNeighbor(n.id,dir);
       assert.equal(t?.id,exit.targetId,edge);
       const back=exit.toDir||opposite[dir];
       assert.equal(wm.getNeighbor(t.id,back)?.id,n.id,edge);
       const dx=t.mapPos.xPct-n.mapPos.xPct, dy=t.mapPos.yPct-n.mapPos.yPct;
       assert.ok(({north:-dy,south:dy,west:-dx,east:dx})[dir]>0.00001,edge);
       const zone=global.pathDefs[n.id]?.triggerZones?.find(z=>z.dir===dir);
       if(n.id!=='oakhaven' && t.id!=='oakhaven'){
         assert.equal(zone?.targetId,t.id,edge);
         assert.equal(zone.spawnDir,back,edge);
         const traveler={active:true,locationId:n.id,def:global.pathDefs[n.id],
           isTriggerZoneAccessible:()=>true,stopWalk(){},enter(id,opts){this.arrival=[id,opts.spawnDir];}};
         OAKHAVEN.Interiors.triggerPathZone.call(traveler,zone);
         assert.deepEqual(traveler.arrival,[t.id,back],edge);
         const spawn=global.pathDefs[t.id].spawnsByDir[back];
         assert.notEqual(global.pathDefs[t.id].grid[spawn.y][spawn.x],'#',edge);
       }
       count++;
     }
   }
   const route=wm.getShortestPath('poi_shrouded_lochs','poi_standing_stones_of_elen');
   assert.equal(route.steps,11);
   assert.equal(route.nextDir,'north');
   assert.equal(wm.getShortestPath(route.nextNodeId,'poi_standing_stones_of_elen').nextDir,'east');
   assert.ok(global.pathDefs[route.nextNodeId].encounterRoadBend);
   console.log(count,'directed paths checked across',Object.keys(byId).length,'nodes');
   return;
 }
 if(process.env.MAPS){
   const {buildGridForMap,computeReachable,checkLineAndCover,resolveMapUrl}=global.mapTest;
   const {mapGrids,encounters,quests,biomes}=OAKHAVEN.battleMaps;
   const paths=Object.keys(mapGrids);
   for(const url of [...Object.values(encounters),...Object.values(quests),...Object.values(biomes)])
     assert.ok(mapGrids[url],url);
   for(const [key,url] of Object.entries(encounters)){
     const split=key.lastIndexOf('_p');
     assert.equal(resolveMapUrl({id:key.slice(0,split)},key.slice(split+2),'dungeon').url,url,key);
   }
   for(const url of paths){
     const {rows,heroSpawn:[hx,hy],enemySpawn:[ex,ey]}=mapGrids[url];
     assert.equal(rows.length,8,url);
     for(const row of rows) assert.match(row,/^[.#CWGLD]{12}$/,url);
     for(const flee of [false,true]){
       const {grid,hasRealMapGrid}=buildGridForMap(url,1,'dungeon',flee);
       assert.ok(hasRealMapGrid,url);
       assert.equal(grid[hy][hx],'open',url);
       assert.equal(grid[ey][ex],'open',url);
       const walk=computeReachable(grid,hx,hy,1000,null,{avoidExit:true}).dist;
       const exits=computeReachable(grid,hx,hy,1000,null).dist;
       assert.equal(grid.flat().includes('exit'),flee,url);
       grid.forEach((row,y)=>row.forEach((tile,x)=>{
         const at=url+' '+x+','+y;
         if(tile==='exit') assert.ok(Number.isFinite(exits[y][x]),at);
         assert.equal(Number.isFinite(walk[y][x]),['open','difficult'].includes(tile),at);
       }));
     }
   }
   const board=name=>buildGridForMap('images/battlemaps/quests/bm_'+name+'.jpg',1,'dungeon',false).grid;
   const hall=board('crypt_bone_hall');
   for(const y of [3,4]){
     assert.equal(computeReachable(hall,2,y,35,null).dist[y][9],35);
     assert.equal(checkLineAndCover(hall,2,y,9,y).blocked,false);
   }
   for(const x of [5,6]) assert.equal(computeReachable(hall,x,2,20,null).dist[6][x],20);
   for(const y of [2,5]){
     for(const x of [4,7]) assert.equal(hall[y][x],'wall');
     assert.ok(checkLineAndCover(hall,2,y,9,y).blocked);
   }
   const tomb=board('crypt_royal_tomb');
   assert.deepEqual(checkLineAndCover(tomb,2,3,9,3),{blocked:false,halfCover:true});
   const bridge=board('fire_obsidian_bridge');
   for(const y of [3,4]) assert.ok(bridge[y].every(t=>t==='open'));
   for(const y of [2,5]) assert.equal(bridge[y][5],'lava');
   const swamp=board('swamp_boardwalk');
   assert.equal(swamp[3][8],'water');
   assert.equal(swamp[4][8],'open');
   hero();
   for(const url of paths){
     encounters.map_test_p1=url;
     const fight={name:'Four Bandits',pageNum:1,hp:48,maxHp:48,ac:12,flee:true,log:[]};
     v.init(fight,state,{id:'map_test'},{},ITEMS_DB,{});
     const {grid,hero:h,enemies,mapUrl}=fight.vtt;
     assert.equal(mapUrl,url);
     assert.equal(enemies.length,4,url);
     const units=[h,...enemies];
     assert.equal(new Set(units.map(u=>u.x+','+u.y)).size,units.length,url);
     for(const u of units) assert.ok(['open','difficult'].includes(grid[u.y][u.x]),url);
   }
   delete encounters.map_test_p1;
   console.log(paths.length,'maps checked with and without flee,',Object.keys(encounters).length,'encounter bindings');
   return;
 }
 if(process.env.SAGAS){
   const O=OAKHAVEN,H=O.WorldHistory,W=O.WorldSagas,SS=O.SagaScenes;
   hero();
   const mem=new Map();
   global.localStorage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
   class Node {
     children=[];style={};tags={};dataset={};
     append(...nodes){this.children.push(...nodes);for(const n of nodes)if(n instanceof Node)n.parent=this;}
     get parentNode(){return this.parent;}
     appendChild(n){this.append(n);return n;}
     prepend(n){n.remove();this.children.unshift(n);n.parent=this;}
     remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);}
     querySelector(k){return this.tags[k]??=new Node();}
     setAttribute(k,v){this[k]=v;}
   }
   const host=new Node();
   global.document={createElement:()=>new Node(),getElementById:()=>host,querySelector:()=>null,querySelectorAll:()=>[]};
   const rev=()=>H.view().world.rev;
   document.getElementById=id=>id==="town-hub-view"?host:null;
   state.mode="town";
   drawSagaArrival(1,{ox:0,oy:0,drawW:960,drawH:720},960,720);
   const troupe=()=>host.children.find(n=>n.className==="saga-company")?.children;
   assert.equal(troupe().length,3);
   assert.match(troupe()[0]["aria-label"],/Lin/);
   assert.equal(troupe()[1].children[1].textContent,SS.scripts[0][0]);
   SS.close();
   let walked=0,near=false,ts=0,saved=0,report;
   const board={owner:state,place:SS.current().c.place,hero:{x:2,y:3},cols:18,rows:12,host,width:640,height:420,
     free:()=>true,path:()=>[1,2,3],point:t=>({x:t.x*35,y:t.y*35}),valid:()=>true,near:()=>near,moving:()=>false,
     walk:steps=>walked=steps.length,quests:ADVENTURES,discover:id=>state.discoveredQuests.push(id),
     persist:()=>saved++,report:msg=>report=msg};
   function tick(ms=100){
     for(let n=0;n<ms;n+=100)SS.update({...board,ts:ts+=100});
   }
   function listen(index,ms=20000){
     const npc=troupe()[index];
     npc.onclick();tick(ms);
   }
   const streets=O.SagaStreets;
   const route=streets.route({...board,free:(x,y)=>x!==6},{x:5,y:3});
   assert.ok(route.length>=2&&route.every(p=>p.x<6));
   assert.deepEqual(streets.walk(route,1),{x:5,y:3});
   tick();
   const x=troupe()[1].style.left,y=troupe()[1].style.top;
   tick(2100);
   assert.ok(x!==troupe()[1].style.left||y!==troupe()[1].style.top);
   tick(20000);
   listen(0,200);
   assert.equal(walked,2);
   near=true;tick(300);near=false;tick(15000);
   assert.equal(SS.current().task,null,"walking away must cancel a conversation");
   near=true;SS.close();
   assert.equal(SS.spotFor({...board,free:()=>false}),undefined);
   function render(place,witness){
     const body=new Node(),actions=[];
     const el=(parent,tag,text)=>{const n=new Node();n.textContent=text;return parent.appendChild(n);};
     const act=(parent,label,fn,disabled)=>{if(!disabled)actions.push({label,fn});};
     O.WorldJournal.render({body,visit:!!witness,history:H.view(),ctx:{state,witness,place:()=>place,valid:()=>true,quests:ADVENTURES,discover:()=>{}},
       el,card:t=>el(body,"section",t),p:(parent,text)=>el(parent,"p",text),button:act,act});
     return {actions,first:body.children[0]};
   }
   const intervention=i=>process.env.OBSERVE?2:process.env.MIXED?i%3:Number(!!process.env.REVERSE);
   assert.ok(global.hasAsset("images/sagas/cast.webp"));
   const R=O.Ranged;
   for(const [key,[label]] of Object.entries(R.families)){
     const trained={classId:R.training[key][0],equipment:{ranged:key+"_1"}};
     const untrained={equipment:trained.equipment};
     assert.equal(R.proficiency(trained,key),label+" Proficiency · +1 Accuracy, +1 Damage");
     assert.equal(R.proficiency(untrained,key),label+" · Not Proficient");
     for(const stat of ["accuracy","power"])assert.equal(R.profile(trained)[stat]-R.profile(untrained)[stat],1);
   }
   const pictures=new Set();
   for(let i=0;i<30;i++){
     const s=SS.current(),c=s.c;
     assert.equal(s.index,i);assert.ok(O.Society.town(c.place));
     assert.ok(!SS.picture(i).includes("undefined"));
     assert.ok(!W.start(state,"bad",false,rev()));
     render(c.place);
     const openings=O.SagaOpenings,spec=openings.openings[i];
     assert.ok(spec,c.title);
     if(c.place!=="oakhaven_village"){
       const ti=O.Interiors,def=global.pathDefs["poi_"+c.place];
       assert.ok(def?.isSettlement,c.place);
       const saved={active:ti.active,def:ti.def,hero:ti.hero,npcs:ti.npcs,walkQueue:ti.walkQueue};
       for(const zone of def.triggerZones.filter(z=>z.dir)){
         Object.assign(ti,{active:true,def,hero:def.spawnsByDir[zone.dir],npcs:def.npcs||[],walkQueue:[]});
         drawSagaArrival(1,{ox:0,oy:0,drawW:900,drawH:600},900,600);
         assert.equal(troupe()?.length,1+spec.cast.length,c.place+" "+zone.dir);
         SS.close();
       }
       Object.assign(ti,saved);
     }
     if(c.place==="oakhaven_village"){
       drawSagaArrival(1,{ox:0,oy:0,drawW:960,drawH:720},960,720);
       assert.equal(troupe()?.length,1+spec.cast.length,c.title);
       SS.close();
     }
     const plate=SS.picture(i);
     assert.doesNotMatch(plate,/undefined|NaN|<svg/);
     const src=plate.match(/url\('([^']+)'\)/)[1];
     assert.ok(global.hasAsset(src),src);
     pictures.add(plate.match(/--plate:[^"]+/)[0]);
     const script=SS.scripts[i];
     const [kind,arg]=c.goal.split(":");
     for(const name of [s.who,...spec.cast,...(kind==="visit"?[script[3]]:[])]){
       assert.match(SS.portrait(name),/saga-face/);
       assert.doesNotMatch(SS.portrait(name),/NaN|undefined/,name);
     }
     const help=intervention(i),before=state.gold;
     board.place=c.place;board.reduced=!!process.env.OBSERVE;
     tick();
     assert.equal(troupe().length,1+spec.cast.length);
     assert.ok(!host.children.some(n=>n.className==="saga-arrival"));
     if(i)assert.equal(troupe()[1].children[1].textContent,script[0]);
     tick(28000);
     assert.equal(openings.choice(H.view().world,i),null);
     if(help!==2){
       listen(help+1);
       assert.equal(openings.choice(H.view().world,i),null);
       listen(help+1,36000);
       assert.equal(openings.choice(H.view().world,i),spec.actions[help]);
       assert.ok(!openings.help(s,c.place,1-help));
       H.connect(null);
       assert.equal(openings.memory(H.view().world,i),spec.actions[help][1]);
     }
     assert.equal(state.gold,before);
     assert.equal(SS.current().task,null);
     const local=render(c.place);
     assert.equal(local.first.textContent,c.title);
     assert.ok(!local.actions.some(a=>a.label.startsWith("Help ")||spec.actions.some(row=>row[0]===a.label)));
     listen(0,24000);
     assert.ok(SS.current().task,c.title);
     assert.ok(!openings.help(s,c.place,0));
     assert.ok(!W.finish(state,c.place,false,i%2,rev()));
     if(kind==="quest"){
       assert.ok(state.discoveredQuests.includes(arg));
       W.signal(state,kind,arg);
     }else if(kind==="battle"){
       for(let j=0;j<Number(arg);j++)W.signal(state,kind);
     }else{
       W.signal(state,kind,kind==="visit"?arg:c.place);
       assert.ok(!SS.current().task.ready,"no automatic testimony");
       assert.ok(!W.testify(state,"bad",i,rev()));
       if(kind==="visit"){
         board.place=arg;tick(9000);
         assert.equal(troupe().length,1);
         assert.ok(troupe()[0]["aria-label"].includes(script[3]));
         listen(0);
       }else{
         listen(2-script[3]);assert.ok(!SS.current().task.ready);
         listen(1+script[3]);
       }
     }
     assert.ok(SS.current().task.ready,c.title);
     assert.ok(!render(c.place).actions.some(a=>a.label.startsWith("Seal ")));
     const pick=(i+Number(!!process.env.REVERSE))%2;
     state.party=["Mercenary","Kindhearted","Stoic","Witty"].map((personality,id)=>({personality,id,name:personality,hp:12}));
     board.place=c.place;tick(9000);
     listen(0,30000);listen(1+pick,30000);
     assert.equal(H.view().world.choices.length,i);
     if(i===0){
       near=false;tick();near=true;
       listen(1+pick,30000);
       assert.equal(H.view().world.choices.length,0,"leaving cancels the pledge");
     }
     const stale=troupe()[2-pick];
     report=null;
     listen(1+pick,40000);stale.onclick();
     assert.match(report,pick?/Stoic/:/Kindhearted/);
     assert.match(O.Society.record(state).history[0].text,pick?/Witty/:/Mercenary/);
     assert.equal(state.gold,before+40);
     assert.equal(O.Society.bond(state.party[pick?2:1]).trust,6);
     assert.equal(O.Society.bond(state.party[pick?3:0]).trust,-4);
     H.connect(null);
     tick();
     const root=host.children.find(n=>n.className==="saga-street");
     const sign=root.children.find(n=>n.title===c.paths[pick][0]);
     sign.onclick();
     assert.equal(root.children.at(-1).textContent,streets.echoes[i][pick]);
     SS.close();state.party=[];
     assert.equal(H.view().world.choices.length,i+1);
     assert.equal(W.summary(H.view().world,i).ending[0],c.paths[pick][0]);
     const pages=O.WorldJournal.library(H.view().world);
     const pos=i%10;
     const source=pos===9?[i-9,i-4,i-3,i-2,i-1,i]:pos>=5?[i-4]:[];
     for(const j of source){
       openings.openings[j].actions.forEach((action,k)=>{
         const expected=intervention(j)===k;
         if(pos!==9)assert.equal(local.first.children.some(n=>n.textContent===action[2]),expected,c.title);
         assert.equal(pages.filter(n=>n.body.includes(action[2])).length,Number(expected));
       });
     }
   }
   assert.equal(pictures.size,30);
   console.log("All 30 interactive chapters, actor positions, saved choices and callbacks passed");
   assert.equal(SS.current(),null);assert.equal(O.WorldJournal.library(H.view().world).length,100);
   const shelf=new Node();
   state.level=1;
   for(const [id,item] of Object.values(relicTrails).flat()){
     assert.equal(ITEMS_DB[item].rarity,"legendary");
     assert.ok(Object.values(ADVENTURES[id].pages).some(p=>p.enemy?.items?.includes(item)),id);
     assert.match(relicStatus(id),/^Ask at level/);
   }
   state.level=20;
   const save=saveToSlot,notify=toast,log=addLog;
   let saves=0;
   saveToSlot=()=>saves++;toast=addLog=()=>{};
   forgeTrails({querySelector:()=>shelf});
   const add=shelf.children[0].children[1].children.at(-1);
   const gear=JSON.stringify([state.equipment,state.backpack]);
   add.onclick();add.onclick();
   assert.equal(saves,1);
   assert.equal(relicStatus("bk_b25_dread_colossus"),"In journal");
   assert.equal(JSON.stringify([state.equipment,state.backpack]),gear);
   saveToSlot=save;toast=notify;addLog=log;
   console.log("Street scenes, both trust directions, stored town outcomes and 13 legendary leads passed");
   const db={robe:{type:"armor",passives:{healBonus:4}},plain:{type:"armor"}};
   const delta=classId=>{const comp={classId,equipment:{}};return O.Party.scoreEquipmentItem("robe",comp,db)-O.Party.scoreEquipmentItem("plain",comp,db);};
   assert.ok(delta("cleric")>delta("warrior"));
   console.log("Witness approach, replay, 30 saga decisions, 100 library entries and equipment preferences passed");
   return;
 }
 function battle(style,potions){
   for(let i=0;i<600&&activeCombat&&state.hp>0;i++){
     const s=v.state;
     if(s?.turn==="hero" && !s.moving && v.getSelectedEnemy()){
       const path=v.tryAutoApproach(5).path;
       if(path?.length)assert.ok(!v.routeReport(path,s.hero).includes("NaN"));
     }
     if(queue.length){queue.shift()();continue}
     assert.equal(s.turn,'hero');
     if(!s.hero.actionUsed){
       const healReady=repeatHeal && state.mp>=repeatHeal.mp && !s.hero.bonusUsed && state.hp<=getDerived(state).maxHp*0.7;
       if(healReady)opening=repeatHeal;
       if(!healReady&&potions&&state.hp<=20&&!s.hero.bonusUsed&&state.backpack.some(e=>getEntryId(e)==='health_potion'))combatItem('potion');
       const target=v.getSelectedEnemy();
       if(opening && !(process.env.GAUNTLET && (opening.healDice || opening.partyBuff?.healBase) && state.hp>getDerived(state).maxHp*0.7)){
         const ab=opening;opening=null;
         if(ab.craftItem==='alchemist_bomb'&&!ab.dmgDice)combatItem('bomb');
         else combatSubclassAbility(ab,{onCommit:()=>{used=true}});
         if(process.env.CAT_FIRST && ab.summonKey==="fey_cat" && used)assert.ok(s.allies.some(a=>a.name==="Fey Panther"));
         if(s.targetMode?.type==='teleport'){
           const h=s.hero;
           if(process.env.TACTICAL){
             for(const [dx,dy] of [[1,0],[-1,0],[0,-1],[0,1]]){
               if(!s.targetMode)break;
               const x=target.x+dx,y=target.y+dy;
               if(x>=0 && y>=0 && x<s.grid[0].length && y<s.grid.length && v.getUnitDistFt(h,{x,y})<=ab.teleportFt)
                 v.handleTileClick(x,y);
             }
           }
           for(const [x,y] of [[1,0],[-1,0],[0,-1],[0,1]]){
             if(!s.targetMode)break;
             v.handleTileClick(h.x+x,h.y+y);
           }
         }else if(s.targetMode)v.handleTileClick(target.x,target.y);
         if(!used && ab.type==='active')opening=ab;
         if(s.targetMode)v.cancelTargetMode();
         if(!activeCombat||s.hero.actionUsed||s.moving)continue;
       }
       if(style==='frost'&&v.getUnitDistFt(s.hero,target)<=10){
         combatSpell('Frost Nova');
         if(s.targetMode)v.handleTileClick(target.x,target.y);
         if(!activeCombat||s.hero.actionUsed)continue;
       }
       if(style==='arcanist'){combatSpell('Firebolt');if(s.targetMode)v.handleTileClick(target.x,target.y)}
       if(style==='ranger')combatRangedStrike(target);
       if(!s.hero.actionUsed&&!s.moving&&activeCombat)combatStrike();
       if(!s.hero.actionUsed&&!s.moving&&activeCombat)combatRangedStrike(target);
       // Close the gap when the selected shooter can outrange the equipped bow.
       if((style==="ranger"||process.env.MATRIX||process.env.GAUNTLET)&&activeCombat&&!s.moving&&!s.hero.actionUsed&&s.hero.moveLeft>=5){
         let best=v.getUnitDistFt(s.hero,target),tile;
         s.reachable.dist.forEach((row,y)=>row.forEach((cost,x)=>{
           if(cost>0&&cost<=s.hero.moveLeft){
             const d=v.getUnitDistFt({...s.hero,x,y},target);
             if(d<best){tile={x,y};best=d}
           }
         }));
         if(tile){
           v.handleTileClick(tile.x,tile.y);
           if(s.moving||s.hero.x===tile.x&&s.hero.y===tile.y)continue;
         }
       }
       if(s.moving)continue;
     }
     if(process.env.CAT_FIRST && !process.env.IDLE_CAT && activeCombat && !activeCombat.victoryPending){
       for(const [index,pet] of s.allies.entries()){
         if(!v.isPlayerSummon(pet)||pet.actionUsed||pet.hp<=0)continue;
         v.selectUnit(index);
         const foe=v.getLivingEnemies().sort((a,b)=>v.getUnitDistFt(pet,a)-v.getUnitDistFt(pet,b))[0];
         if(!foe)break;
         let best=v.getUnitDistFt(pet,foe),tile;
         s.reachable.dist.forEach((row,y)=>row.forEach((cost,x)=>{
           if(cost>0&&cost<=pet.moveLeft&&v.getUnitDistFt({...pet,x,y},foe)<best){
             best=v.getUnitDistFt({...pet,x,y},foe);tile={x,y};
           }
         }));
         if(tile)v.walkSummonPath(pet,s.reachable,tile);
         if(pet.hp>0&&best<=5)combatAllyStrike(pet,null,foe);
         if(!activeCombat||activeCombat.victoryPending)break;
         v.selectUnit(-1);
       }
       if(queue.length)continue;
     }
     if(activeCombat&&!activeCombat.victoryPending)endHeroTurn();
   }
   assert.ok(!activeCombat,'battle stalled');
 }
 // Deterministic positioning checks independent of map art and spawn order.
 {
   const saved=v.state, float=v.spawnFloat, wasActive=v.active;
   v.spawnFloat=()=>{};
   const hero={x:1,y:3,hp:30};
   const e={name:"Scout",x:7,y:3,hp:15,isRanged:true,speed:30};
   const grid=Array.from({length:8},()=>Array(12).fill("open"));
   const fight={underFire:true,log:[]};
   v.state={hero,enemies:[e],companions:[],allies:[],grid,zones:[]};
   grid[3][2]="cover";
   assert.ok(v.checkUnitLos(e,hero).halfCover);
   const shift=v.moveSingleEnemyAI(e,fight);
   assert.ok(shift.canAttack && shift.movedFt>0 && shift.movedFt<=20 && !shift.hasHalfCover);
   assert.equal(v.moveSingleEnemyAI(e,fight).movedFt,0);
   grid[3][2]="open";
   Object.assign(e,{x:2,y:3,rooted:1});
   v.state.round=1;
   assert.equal(v.moveSingleEnemyAI(e,fight).movedFt,0);
   e.rooted=0;
   const withdrawal=v.moveSingleEnemyAI(e,fight);
   assert.ok(withdrawal.disengaged && !withdrawal.canAttack);
   v.state.round++;
   Object.assign(e,{x:2,y:3});
   const stand=v.moveSingleEnemyAI(e,fight);
   assert.ok(stand.canAttack && !stand.movedFt && !stand.isRanged);
   Object.assign(e,{x:5,y:3,isRanged:false,speed:10});
   for(let y=0;y<6;y++)grid[y][4]="wall";
   const detour=v.moveSingleEnemyAI(e,fight);
   assert.ok(detour.dashed && !detour.canAttack && detour.movedFt<=20);
   assert.ok(e.y>=6);
   for(let i=0;i<4 && v.getUnitDistFt(e,hero)>5;i++)v.moveSingleEnemyAI(e,fight);
   assert.equal(v.getUnitDistFt(e,hero),5);
   Object.assign(e,{x:2,y:3});
   const other={x:2,y:2,hp:12};
   v.state.enemies.push(other);
   assert.ok(!v.hasFlank(e,hero));
   other.x=0;
   assert.ok(v.hasFlank(e,hero));
   other.stunned=1;
   assert.ok(!v.hasFlank(e,hero));
   v.active=true;
   e.x=6;e.y=3;e.speed=20;
   for(const row of grid)row.fill("open");
   e.id=17;
   fight.telegraphedSpecial={kind:"seismic_slam",foeId:e.id};
   assert.equal(moveEnemyForTurn(v,e,fight).movedFt,0);
   assert.equal(e.x,6);
   delete fight.telegraphedSpecial;
   e.isRanged=true;
   grid[3][4]="wall";
   v.state.companions=[{x:11,y:0,hp:30}];
   e.rooted=1;
   assert.equal(v.moveSingleEnemyAI(e,fight).targetUnit.kind,"companion");
   assert.equal(v.moveSingleEnemyAI(e,{...fight,tauntTurns:1}).targetUnit.kind,"hero");
   grid[3][4]="open";
   e.mixedBand=true;
   const caster=v.state.companions[0];
   caster.x=11;caster.y=3;
   hero.x=2;
   signalCast(caster,{partyBuff:{healBase:7}});
   assert.equal(v.moveSingleEnemyAI(e,{...fight,tauntTurns:1}).targetUnit.kind,"hero");
   grid[3][10]="cover";
   assert.equal(v.moveSingleEnemyAI(e,fight).targetUnit.kind,"hero");
   grid[3][10]="open";
   assert.equal(v.moveSingleEnemyAI(e,fight).targetUnit.kind,"companion");
   assert.equal(v.moveSingleEnemyAI(e,fight).targetUnit.kind,"hero");
   v.state.round+=2;
   assert.equal(v.moveSingleEnemyAI(e,fight).targetUnit.kind,"hero");
   signalCast(caster,{dmgDice:"2d6"},true);
   hero.x=5;
   assert.equal(v.moveSingleEnemyAI(e,fight).targetUnit.kind,"hero");
   hero.x=1;
   assert.equal(v.moveSingleEnemyAI(e,fight).targetUnit.kind,"companion");
   e.rooted=0;
   e.isRanged=false;
   v.state.companions=[];
   grid[3][4]="open";
   rootTargets([e],2);
   rootTargets([e],1);
   assert.equal(e.rooted,2);
   assert.ok(!other.rooted && !fight.rooted);
   assert.ok(moveEnemyForTurn(v,e,fight).rooted);
   assert.ok(moveEnemyForTurn(v,e,fight).rooted);
   assert.equal(e.rooted,0);
   assert.ok(moveEnemyForTurn(v,e,fight).movedFt>0);
   const shooter={x:5,y:4,hp:22,isRanged:true,rangeFt:45,speed:30,compRef:{skills:[]}};
   Object.assign(e,{x:7,y:4});
   Object.assign(v.state,{grid,
     enemies:[e],companions:[shooter],bossTelegraph:{foeId:e.id,kind:"nova"}});
   const retreat=v.moveCompanionAI(shooter,fight);
   assert.ok(retreat.canAttack && retreat.movedFt>0 && retreat.movedFt<=shooter.speed);
   assert.ok(v.getUnitDistFt(shooter,e)>10);
   const tile={x:5,y:4};
   grid[4][6]="cover";
   assert.equal(v.blastExposure(e,tile,"breath"),.5);
   assert.equal(v.blastExposure(e,tile,"nova"),.5);
   grid[4][6]="wall";
   assert.equal(v.blastExposure(e,tile,"nova"),0);
   assert.equal(v.blastExposure(e,tile,"seismic_slam"),1);
   grid[4][6]="open";
   Object.assign(shooter,{x:6,y:4,isRanged:false,rangeFt:5,maxHp:40,hp:40});
   assert.equal(v.moveCompanionAI(shooter,fight).movedFt,0);
   shooter.hp=10;
   assert.ok(v.moveCompanionAI(shooter,fight).evaded);
   assert.ok(v.getUnitDistFt(shooter,e)>10);
   v.active=wasActive;
   v.state=saved;v.spawnFloat=float;
   console.log("Cover, detours, flanking and root expiry passed");
 }
 if(process.env.GAUNTLET){
   const noop=()=>{};
   rollTavernPatrons=toast=renderSheet=renderPartyBar=saveToSlot=enterTown=addLog=renderAdvPage=renderCombatPanel=noop;
   const crossfire=process.env.GAUNTLET==="crossfire";
   const level=5;
   const pages={1:{title:"Road",text:"Approach",choices:[]}};
   const length=process.env.EXTENDED?6:3;
   for(let i=2;i<=length+1;i++)pages[i]={title:"Pass",text:"Fight",choices:[],
     enemy:{name:(process.env.BANDS?"Four ":"")+((crossfire?i%3!==0:i%3===0)?"Road Archer":"Road Raider")+(process.env.BANDS?"s":""),...(process.env.BANDS?{roadTokens:Array(4).fill(null)}:{}),xp:1,gold:0,
       ...(crossfire?{hp:26,dmg:6,atk:5,ac:14}:{hp:21,dmg:4,atk:3,ac:11})}};
   ADVENTURES._road={id:"_road",title:"Pass",isRandomEncounter:true,pages};
   for(const id of ["cleric_cat_domain","dawnbringer","cleric_travel_domain","cleric_prophecy_domain","stalker","warden","ranger_vampire_slayer","champion","vanguard","warrior_pugilist"]){
     if(process.env.CAT_FIRST && id!=="cleric_cat_domain")continue;
     if(process.env.HEAL_FIRST && id!=="cleric_travel_domain")continue;
     const sc=SUBCLASSES.find(s=>s.id===id),cls=ARCHETYPES.find(c=>c.id===sc.classId);
     const priest=cls.id==="cleric",bow=cls.id==="ranger";
     const clears=Array(length).fill(0), hp=clears.slice(), mp=clears.slice(), doses=clears.slice();
     for(let i=0;i<trials;i++){
       let seed=51679+i*139;
       Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
       Object.assign(creation,{archId:cls.id,subclassId:id,raceId:RACES[i%RACES.length].id,pts:0,
         skills:cls.skills.slice(0,2),spells:cls.spells.slice(0,2),abilities:[],
         bonus:{might:priest?0:3,agility:3,arcana:0,luck:0,spirit:priest?3:0}});
       startNewHero();queue=[];
       while(state.level<level)gainXp(Progression.heroCost(state)-state.xp);
       state.baseStats[priest?"spirit":bow?"agility":"might"]+=4;
       state.unspentStatPts=0;
       state.hp=getDerived(state).maxHp;state.mp=getDerived(state).maxMp;
       if(global.team)state.party=[OAKHAVEN.Party.buildRandomAdventurer(level,true,new Set(),{
         classes:ARCHETYPES.filter(c=>c.id==="warrior"),itemsDb:ITEMS_DB,spells:SPELLS_LIST})];
       if(process.env.FULL_PARTY){
         const names=new Set();
         state.party=["warrior","cleric","arcanist","paladin"].map(id=>
           OAKHAVEN.Party.buildRandomAdventurer(level,true,names,{
             classes:ARCHETYPES.filter(c=>c.id===id),itemsDb:ITEMS_DB,spells:SPELLS_LIST}));
         assert.equal(state.party.length,4);
       }
       startAdventure("_road");
       const potions=()=>state.backpack.reduce((n,e)=>n+(getEntryId(e)==="health_potion"?getEntryQty(e):0),0);
       const initial=potions();
       for(let j=0;j<length;j++){
         goToAdvPage(2+j);
         // Use repeatable terrain and keep all starting squares clear.
         for(const row of v.state.grid)row.fill("open");
         if(crossfire){
           const center=Math.floor(v.state.grid[0].length/2),occupied=v.getBlockedSet(null);
           for(const y of [1,3,5])if(!occupied.has(center+","+y))v.state.grid[y][center]="cover";
         }
         v.recomputeHeroReachable();
         used=false;opening=sc.abilities.find(a=>a.level===5&&a.type==="active");
         if(process.env.CAT_FIRST && !v.state.allies.some(a=>a.name==="Fey Panther"))opening=sc.abilities[0];
         repeatHeal=process.env.HEAL_FIRST && opening?.castingTime==="bonus" && opening.partyBuff?.healBase ? opening : null;
         battle(bow?"ranger":"warrior",true);
         if(state.hp<=0)break;
         clears[j]++;
         hp[j]+=state.hp;mp[j]+=state.mp;doses[j]+=initial-potions();
       }
     }
     const means=a=>a.map((n,i)=>clears[i]?Math.round(n*10/clears[i])/10:null).join(",");
     console.log(id,clears.join(","),trials,"HP",means(hp),"MP",means(mp),"potions used",means(doses));
   }
   return;
 }
 // Campaign endurance test. Use controlled XP between fights to cover all levels.
 if(process.env.CAMPAIGN){
   const memory=new Map();
   global.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
   let seed=19;
   Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   const all=Object.values(ITEMS_DB);
   const gears=EQUIP_COMPARE_SLOTS.map(slot=>all.filter(it=>it.type===slot));
   assert.ok(gears.every(g=>g.length));
   const tested=new Set();
   function snapshot(){
     const d=getDerived(state);
     return JSON.parse(JSON.stringify([state.classId,state.level,state.xp,state.hp,state.mp,state.gold,
       state.equipment,state.party.map(c=>[c.id,c.level,c.hp,c.mp,c.equipment]),state.activeAdv?.page,
       state.completedQuests,d.maxHp,d.maxMp,d.ac,d.atk,d.s,getSubclassPassiveTotals(state)]));
   }
   for(const [slot,style] of ["warrior","ranger","arcanist"].entries()){
     seed=19; // Keep one build’s rolls independent of the previous campaign.
     activeSaveSlot=slot;
     hero(style);
     state.party=[OAKHAVEN.Party.buildRandomAdventurer(1,true,new Set(),{
       classes:ARCHETYPES.filter(c=>c.id==="cleric"),itemsDb:ITEMS_DB,spells:SPELLS_LIST})];
     const starter={...state.equipment};
     for(let i=0;i<Math.max(...gears.map(g=>g.length));i++){
       for(const g of gears){
         const item=g[i%g.length];state.equipment[item.type]=item.id;tested.add(item.id);
       }
       const stats=getDerived(state);
       assert.ok([stats.maxHp,stats.maxMp,stats.ac,stats.atk,...Object.values(stats.s)].every(Number.isFinite));
       const loaded=JSON.parse(JSON.stringify(state));
       rangedGear.migrate(loaded);
       assert.deepEqual(getDerived(loaded),stats);
     }
     state.equipment=starter;
     const quests=["bk_b17_tob3_proudheart","bk_pt_01_marblehead","whispering_mines"];
     state.discoveredQuests=quests.slice();
     for(const id of quests){
       startAdventure(id);
       for(let n=0;n<12&&!state.completedQuests[id];n++){
         const pg=state.activeAdv.page,p=ADVENTURES[id].pages[pg];
         executeAdvChoice(p.choices[id==="whispering_mines"?0:(id.includes("proudheart")?pg===1:[2,5].includes(pg))?1:0]);
         battle(style,true);
         assert.ok(state.hp>0,[style,id,pg].join(" "));
         if(recoveryAmount() && state.hp < getDerived(state).maxHp*.75)arcaneRecovery();
       }
       assert.ok(state.completedQuests[id]);
       const checkpoint=snapshot();
       saveToSlot(slot,true);state=null;loadFromSlot(slot);
       assert.deepEqual(snapshot(),checkpoint);
       queue=[];
       if(!process.env.NO_REST)applyWildernessRestBenefits("long");
     }
     for(let i=0;i<40;i++){
       if(state.level<20)gainXp(Progression.heroCost(state)-state.xp);
       if(state.unspentStatPts){state.baseStats.agility++;state.unspentStatPts--;}
       state.hp=Math.max(1,state.hp-7);
       applyWildernessRestBenefits(i%2?"short":"long");
       const before=snapshot();
       saveToSlot(slot,true);state=null;loadFromSlot(slot);
       assert.deepEqual(snapshot(),before);
       queue=[];
     }
     assert.equal(state.level,20);
     console.log(style,"three quests and 43 save cycles passed");
   }
   console.log(tested.size,"equipment IDs tested across three builds");
   return;
 }
 // Exercise every registered active against a fresh snapshot of one controlled fight.
 if(process.env.CASTS){
   hero(); startAdventure("bk_b17_tob3_proudheart"); goToAdvPage(2);
   while(queue.length) queue.shift()();
   const fx=OAKHAVEN.CombatVFX;
   const fixture=[state,activeCombat,v.state];
   // An empty area must not fall back to the enemy currently selected.
   for(const kind of ["subclass","ability","spell"]){
     [state,activeCombat,v.state]=structuredClone(fixture);
     v.magicState=state;queue=[];v.active=true;v.state.turn="hero";
     const board=v.state;
     for(const row of board.grid)row.fill("open");
     Object.assign(board.hero,{x:2,y:2,bonusUsed:false,actionUsed:false});
     for(const enemy of board.enemies)Object.assign(enemy,{x:11,y:6});
     const ab=(kind==="spell"?SPELLS_LIST:kind==="ability"?ABILITIES_LIST:SUBCLASSES.flatMap(sc=>sc.abilities))
       .find(a=>a.aoe?.selfCentered && a.aoe.radiusSq<=2 && a.dmgDice && !a.teleportFt);
     assert.ok(ab,kind);
     const hp=activeCombat.hp;
     Object.assign(state,{mp:99,spells:[ab.name],preparedSpells:[ab.name],abilities:[ab.name],preparedAbilities:[ab.name]});
     if(kind==="spell")combatSpell(ab.name);
     else if(kind==="ability")combatMartialAbility(ab.name);
     else combatSubclassAbility(ab);
     assert.ok(board.hero.bonusUsed||board.hero.actionUsed,ab.name);
     assert.equal(activeCombat.hp,hp,ab.name);
     assert.ok(!activeCombat.stunned&&!activeCombat.armorShred&&!activeCombat.dot,ab.name);
   }
   const counts={},skips=[];
   function check(kind,ab,item=null){
     [state,activeCombat,v.state]=structuredClone(fixture);
     const board=v.state,h=board.hero,e=v.getSelectedEnemy();
     queue=[];v.magicState=state;v.active=true;board.turn="hero";board.moving=false;
     for(const row of board.grid)row.fill("open");
     Object.assign(h,{x:5,y:4,actionUsed:false,bonusUsed:false,moveLeft:30});
     Object.assign(e,{x:6,y:4,hp:10000,maxHp:10000});
     activeCombat.hp=activeCombat.maxHp=10000;
     Object.assign(state,{mp:999,hp:20,level:15,spells:[ab.name],preparedSpells:[ab.name],abilities:[ab.name],preparedAbilities:[ab.name]});
     const target=fx.getTargeting(kind,ab);
     const friend={x:4,y:4,name:"Wolf",id:"wolf",isAlly:true,ownerId:"hero",hp:3,maxHp:20};
     if(target.mode==="ally"&&!target.allowSelf)board.allies.push(friend);
     const summary=kind==="spell"?fx.getSpellSummary(ab):fx.getAbilitySummary(ab);
     assert.ok(target.mode && Number.isFinite(target.rangeFt),ab.name);
     assert.ok(!/NaN|undefined/.test(JSON.stringify(summary)),ab.name);
     if(ab.summonKey)assert.ok(OAKHAVEN.summonBestiary[ab.summonKey],ab.name);
     if(ab.craftItem)assert.ok(ITEMS_DB[ab.craftItem],ab.name);
     if(kind==="spell")combatSpell(ab.name);
     else if(kind==="ability")combatMartialAbility(ab.name);
     else combatSubclassAbility(ab,{item,itemId:item?.id});
     if(board.targetMode){
       const dest=board.targetMode.type==="teleport"?{x:6,y:5}:board.targetMode.type==="ally"?(target.allowSelf?h:friend):e;
       v.handleTileClick(dest.x,dest.y);
     }
     if(!h.actionUsed&&!h.bonusUsed){skips.push([kind,ab.name,target.mode]);return;}
     counts[kind]=(counts[kind]||0)+1;
     assert.ok(Number.isFinite(state.hp)&&Number.isFinite(state.mp)&&Number.isFinite(activeCombat.hp),ab.name);
     if(ab.armorShred && kind==="spell"){
       assert.equal(activeCombat.armorShred?.ac,ab.armorShred.ac,ab.name);
       assert.equal(activeCombat.armorShred?.turns,ab.armorShred.turns,ab.name);
     }
     if(ab.name==="Sunlit Charge")assert.equal(state.shieldTurns,2);
     if(ab.partyBuff){
       const pb=ab.partyBuff;
       assert.equal(auraBonus("ac"),pb.ac||0,ab.name);
       assert.equal(auraBonus("atk"),pb.atk||0,ab.name);
       if(pb.ac||pb.atk){
         for(let t=1;t<(pb.turns||3);t++)tickAuras(activeCombat);
         assert.equal(activeCombat.auras.length,1);
         tickAuras(activeCombat);
         assert.equal(activeCombat.auras.length,0);
       }
     }
   }
   for(const [kind,list] of [["ability",ABILITIES_LIST],["subclass",SUBCLASSES.flatMap(sc=>sc.abilities.filter(a=>a.type==="active"))],["spell",SPELLS_LIST]]){
     for(const ab of list)if(ab.combat!==false)check(kind,ab);
   }
   for(const it of Object.values(ITEMS_DB))if(it.activeAbility&&it.activeAbility.combat!==false)check("item",it.activeAbility,it);
   const chooseForm=openWildShapePicker;
   openWildShapePicker=pick=>pick(OAKHAVEN.WILD_SHAPE_FORMS[0]);
   for(const cls of ARCHETYPES){
     [state,activeCombat,v.state]=structuredClone(fixture);
     v.magicState=state;queue=[];v.active=true;v.state.turn="hero";
     const sc=SUBCLASSES.find(sc=>sc.classId===cls.id);
     Object.assign(state,{archId:cls.id,classId:cls.id,className:cls.name,subclassId:sc.id,level:10});
     const ab=getHeroClassAbility();
     assert.equal(ab.id,cls.signatureAbility.id);
     for(const row of v.state.grid)row.fill("open");
     const foe=v.getSelectedEnemy();
     Object.assign(v.state.hero,{x:5,y:4,bonusUsed:false,actionUsed:ab.id==="action_surge"});
     Object.assign(foe,{x:6,y:4,hp:500,maxHp:500});
     activeCombat.hp=activeCombat.maxHp=500;
     combatClassAbility(ab);
     if(v.state.targetMode)v.handleTileClick(foe.x,foe.y);
     assert.ok(state.dailyClassAbilityUsed && state.activeAdv.classAbilityUsed,ab.name);
     assert.ok(Number.isFinite(state.hp)&&Number.isFinite(state.mp)&&Number.isFinite(activeCombat.hp),ab.name);
     counts.signature=(counts.signature||0)+1;
   }
   openWildShapePicker=chooseForm;
   assert.deepEqual(skips,[]);
   console.log("Catalog casts passed",counts);
   return;
 }
 // MATRIX=1, 5 or 10 runs every subclass/race pairing with a shared seed per race.
 // Skip rendering and writes, keep character creation, targeting, damage and enemy turns.
 if(process.env.MATRIX){
   const level=Number(process.env.MATRIX);
   assert.ok([1,5,10].includes(level));
   const noop=()=>{};
   rollTavernPatrons=toast=renderSheet=renderPartyBar=saveToSlot=enterTown=addLog=renderAdvPage=renderCombatPanel=noop;
   ADVENTURES._trial={id:"_trial",title:"Road",isRandomEncounter:true,pages:{
     1:{title:"Road",text:"Go",choices:[]},
     2:{title:"Road",text:"Raid",choices:[],enemy:{name:"Road Cutthroat",hp:level===1?23:31,dmg:4,atk:3,ac:11,xp:1,gold:0}}
   }};
   const tested=new Set();
   const builds=SUBCLASSES.filter(sc=>!process.env.BUILD || sc.id===process.env.BUILD);
   assert.ok(builds.length);
   for(const sc of builds){
     const cls=ARCHETYPES.find(a=>a.id===sc.classId);
     for(const [i,race] of RACES.entries()){
       let seed=32482+i*179;
       Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
       const frost=cls.spells.includes('Frost Nova')&&!cls.spells.includes('Firebolt');
       const spell=frost||cls.spells.includes('Firebolt');
       Object.assign(creation,{archId:cls.id,subclassId:sc.id,raceId:race.id,pts:0,
         skills:cls.skills.slice(0,2),spells:cls.spells.slice(0,2),abilities:[],
         bonus:{might:spell?0:3,agility:3,arcana:spell?3:0,luck:0,spirit:0}});
       startNewHero();queue=[];
       assert.equal(getHeroSubclass(state).id,sc.id);
       assert.equal(state.classId,cls.id);
       assert.equal(state.raceId,race.id);
       while(state.level<level)gainXp(Progression.heroCost(state)-state.xp);
       state.baseStats[spell?"arcana":"agility"]+=level-1;
       state.unspentStatPts=0;
       state.hp=getDerived(state).maxHp;state.mp=getDerived(state).maxMp;
       const ab=sc.abilities.find(a=>a.level===level);
       used=false;opening=null;
       if(ab?.type==='active'){
         if(ab.ooc&&ab.craftItem&&!ab.dmgDice){
           const mp=state.mp;
           useOocSubclassAbility(ab);
           used=state.mp<mp;
         }
         if(!used||ab.craftItem==='alchemist_bomb')opening=ab;
       }
       startAdventure('_trial');goToAdvPage(2);
       battle(frost?'frost':spell?'arcanist':state.equipment.ranged?'ranger':'warrior',false);
       if(ab?.type==='active'&&!used)console.error('unused',sc.id,race.id);
       assert.equal(state.encounterHistory[0].outcome,state.hp>0?'Victory':'Defeat');
       tested.add(sc.id+'/'+race.id);
       console.log(cls.id,sc.id,race.id,state.hp,state.encounterHistory[0].dealt);
     }
   }
   assert.equal(tested.size,builds.length*RACES.length);
   return;
 }
 // Physical shots use aim for accuracy only. Charged weapons keep their scaling.
 const shot={stat:"agility"}, stats={s:{agility:12}};
 assert.equal(shotDamageBonus(stats,shot,20,12),9);
 assert.equal(shotDamageBonus(stats,shot,20,16),10);
 assert.equal(shotDamageBonus(stats,{...shot,capacity:4},20,12),11);
 const priest={classId:"cleric",equipment:{weapon:"blessed_mace"}};
 assert.equal(devotionDamage(priest,{spirit:12}),2);
 assert.equal(devotionDamage(priest,{spirit:30}),3);
 assert.equal(devotionDamage({...priest,equipment:{}},{spirit:15}),0);
 assert.equal(devotionDamage({...priest,classId:"warrior"},{spirit:15}),0);
 // Specialty weapons, scoped drain and powder effects must not change shared items.
 {
   const gear=(classId,subclassId)=>rangedGear.starter({classId,subclassId});
   assert.equal(gear("ranger","ranger_briar_trapper").weapon,"slingshot_1");
   assert.equal(gear("ranger","ranger_vampire_slayer").stack.id,"ammo_crossbow_1");
   assert.equal(gear("rogue","rogue_underfoot").weapon,"slingshot_1");
   assert.equal(gear("monk","monk_way_of_the_unerring_arrow").weapon,"bow_1");
   const actor=subclassId=>({subclassId,level:1});
   assert.equal(rangedDrain(actor("ranger_snake_speaker"),{lifesteal:3}),1);
   assert.equal(rangedDrain(actor("arcanist_blood_mage"),{lifesteal:3}),3);
   const mix=id=>bombFor(actor(id),"alchemist_bomb");
   assert.equal(mix("rogue_smuggler").chillTurns,3);
   assert.equal(mix("rogue_sapper").armorShred.ac,2);
   assert.equal(mix("cleric_black_powder_domain").undeadDouble,true);
   assert.equal(mix("champion").dot.dmg,2);
   assert.equal(mix("champion").armorShred,undefined);
   assert.ok(isBonusAbility(getUnlockedSubclassAbilities({subclassId:"barbarian_path_of_the_hive_tender",level:5})[1]));
 }
 // Catalog estimate only. Count all printed fights and the best ending once per quest.
 if(process.env.CATALOG){
   hero("ranger");
   let xp=0,gold=0,quests=0;
   const levels=new Map();
   for(const adv of Object.values(ADVENTURES).filter(a=>Progression.isQuest(a)&&a.pages)
       .sort((a,b)=>(a.recommendedLevel||1)-(b.recommendedLevel||1))){
     const rooms=Object.values(adv.pages);
     const end=rooms.map(r=>r.ending).filter(Boolean).sort((a,b)=>(b.xp||0)-(a.xp||0))[0];
     if(!end)continue;
     const foes=rooms.map(r=>r.enemy).filter(Boolean);
     const scale=rooms.length<=6&&foes.length===1&&!foes[0].isBoss?0.8:1;
     const reward=Progression.award(Math.round((end.xp||0)*scale),adv,"completion")+
       foes.reduce((n,f)=>n+Progression.award(f.xp||25,adv,f.isBoss?"boss":"combat"),0);
     xp+=reward;gold+=Math.round((end.gold||0)*scale)+foes.reduce((n,f)=>n+Number(f.gold||0),0);
     gainXp(reward);quests++;
     assert.ok(Number.isFinite(state.xp+gold)&&state.level<=Progression.worldCap(state));
     if(!levels.has(state.level))levels.set(state.level,{quests,xp,gold});
   }
   console.log({quests,xp,gold,levels,capCost:Progression.totalTo(20)});
   return;
 }
 hero();
 {
   const map=OAKHAVEN.Interiors,prior={active:map.active,def:map.def};
   map.active=true;
   const setLocation=type=>{
     const location=Object.values(OAKHAVEN.worldMap.BY_ID).find(n=>n.landmark?.type===type);
     map.def={id:location.id,isOutskirts:true};
   };
   setLocation("camp");
   state.hp=1;state.outskirtsExpedition={};
   useOutskirtsLandmark();
   const healed=state.hp;assert.ok(healed>1);
   useOutskirtsLandmark();assert.equal(state.hp,healed);
   setLocation("waystone");
   state.gold=35;const vault=state.vaultGold||0;
   useOutskirtsLandmark();
   assert.equal(state.gold,0);assert.equal(state.vaultGold,vault+35);
   Object.assign(map,prior);
   console.log("Camp and waystone passed");
 }
 // Road companions shop once after the hero closes the trader.
 let shopSeed=17831;
 Math.random=()=>((shopSeed=Math.imul(1664525,shopSeed)+1013904223>>>0)/4294967296);
 hero();
 {
   const P=OAKHAVEN.Party,ctx=getPartyUiContext(),names=new Set();
   const make=()=>P.buildRandomAdventurer(1,true,names,{...ctx,classes:OAKHAVEN.classes.filter(c=>c.id==="warrior")});
   const first=make(),second=make();
   first.gold=second.gold=10000;
   state.party=[first,second];state.sharedPouch=[];
   const originalGold=state.gold;
   const row=id=>({id,item:ITEMS_DB[id],sold:false});
   const upgrade=Object.keys(ITEMS_DB).find(id=>{
     const it=ITEMS_DB[id],ev=P.evaluateEquipmentUpgrade(first,id,ITEMS_DB);
     return it.value>0&&it.value<10000&&ev.curId&&ev.isUpgrade&&ev.gain>=3.5;
   });
   assert.ok(upgrade);
   const gear=row(upgrade),slot=gear.item.type,old=first.equipment[slot];
   const potion=row("health_potion");
   const enc={shopStock:[{...gear,rescueOnly:true},{...gear,sold:true},gear,potion]};
   const dom=global.document;
   let close;
   const modal={addEventListener(){},remove(){},querySelectorAll:()=>[],
     querySelector:q=>q==="[data-close]"?{addEventListener:(k,fn)=>close=fn}:null};
   global.document={getElementById:()=>null,createElement:()=>modal,body:{appendChild(){}}};
   OAKHAVEN.LivingEncounters.openTradeModal({state,itemsDb:ITEMS_DB,stock:enc.shopStock,discount:.25,
     onClose:price=>P.shopRoadStock(state,enc,price,ctx)});
   global.document=dom;
   assert.equal(first.gold,10000);
   close();close();
   assert.equal(first.equipment[slot],upgrade);
   assert.ok(first.inventory.includes(old));
   assert.equal(first.gold,10000-Math.max(1,Math.round(gear.item.value*.75)));
   assert.equal(second.gold,10000-Math.round(potion.item.value*.75));
   assert.equal(state.gold,originalGold);
   assert.deepEqual(enc.shopStock.map(r=>r.sold),[false,true,true,true]);
   assert.equal(getEntryId(state.sharedPouch[0]),"health_potion");
   assert.ok(first.recentActivity[0].includes(gear.item.name));
   const skip=stock=>assert.equal(P.shopRoadStock(state,{shopStock:stock},r=>r.item.value,ctx).length,0);
   state.party=[first];first.equipment[slot]=old;
   first.inventory=Array(P.COMPANION_INV_SLOTS).fill(old);
   skip([row(upgrade)]);
   state.sharedPouch=[{id:"health_potion",qty:2}];skip([row("health_potion")]);
   state.sharedPouch=[];first.townRun={};skip([row("health_potion")]);
   first.townRun=null;first.downed=true;skip([row("health_potion")]);
   first.downed=false;first.gold=0;skip([row("health_potion")]);
   console.log("Road merchant purchases passed");
 }
 // Revisit real treasure rooms through the normal choice handler.
 for(const [id,page,route,gold] of [
   ["malakor",21,[0,0,1,1],50],
   ["bk_b11_sc_3_barracks",4,[1,1,0,0],35],
   ["bk_b17_tob3_farmyard",7,[1,0],35]
 ]){
   hero();state.discoveredQuests=[id];startAdventure(id);
   if(page===7)state.activeAdv.codewords.push("DRAGONETTE_TRUCE");
   goToAdvPage(page);
   const before=state.gold;
   const loop=()=>{for(const i of route)handleAdvChoice(ADVENTURES[id].pages[state.activeAdv.page].choices[i])};
   loop();
   assert.equal(state.gold,before+gold);
   const items=JSON.stringify(state.backpack);
   state.activeAdv=JSON.parse(JSON.stringify(state.activeAdv));
   loop();
   assert.equal(state.gold,before+gold);
   assert.equal(JSON.stringify(state.backpack),items);
   assert.equal(state.activeAdv.page,page);
 }
 for(const id of ["st_jude","crimson_spire"]){
   const pages=ADVENTURES[id].pages,seen=new Set(["1"]);
   for(const key of seen)for(const ch of pages[key].choices||[]){
     const check=ch.check||ch.luck;
     for(const dest of check?[check.pass,check.fail]:[ch.to])if(dest)seen.add(String(dest));
   }
   for(const key of Object.keys(pages))assert.ok(seen.has(key),id+" missing page "+key);
 }
 console.log("Treasure revisits and restored quest routes passed");
 if(global.stress){
   const noop=()=>{};
   if(process.env.QUESTS)rollTavernPatrons=toast=renderSheet=renderPartyBar=saveToSlot=enterTown=addLog=renderAdvPage=renderCombatPanel=noop;
   // Isolate level scaling and enemy density without giving the hero endgame gear.
   for(const [name,level,page,count] of process.env.QUESTS ? [
     ["bk_pt_05_grimspire",5,7,0],["bk_pt_10_stormcallers_tower",10,2,0],["bk_pt_10_stormcallers_tower",10,9,0],
     ["bk_bol_24_void_citadel",15,2,0],["bk_bol_24_void_citadel",15,3,0],
     ["bk_b15_worm_king",20,2,0],["bk_b15_worm_king",20,3,0]
   ] : [
     ["patrol",5,2,4],["patrol",5,2,6],["volley",5,2,4],["bk_pt_05_grimspire",5,7,0],
     ["bk_bol_18_aboleths_grotto",10,3,0],["bk_bol_24_void_citadel",15,3,0],
     ["attrition",1,2,1],["potions",1,2,1],["recovery",1,2,1]
   ]){
     if(process.env.BOSSES && ![["bk_pt_10_stormcallers_tower",9],["bk_bol_24_void_citadel",3],["bk_b15_worm_king",3]].some(([id,p])=>id===name && p===page))continue;
     if(process.env.ONLY_GRIM && name!=="bk_pt_05_grimspire")continue;
     const mage=level===1,style=mage?"arcanist":"ranger";
     const clear=[0,0,0],hp=[0,0,0],mp=[0,0,0];
     for(let n=0;n<trials;n++){
       let seed=40571+n*137;
       Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
       hero(style);
       if(process.env.MODE){
         assert.ok(Object.hasOwn(DIFFICULTY_MODES,process.env.MODE));
         state.difficulty=process.env.MODE;
       }
       if(process.env.STORY_PACE)state.difficulty="adventurer";
       while(state.level<level) gainXp(Progression.heroCost(state)-state.xp);
       state.baseStats.agility+=level-1;state.unspentStatPts=0;
       if((global.team||global.gearedSolo)&&!count){
         const names=new Set();
         const build=id=>OAKHAVEN.Party.buildRandomAdventurer(level,true,names,{
           classes:OAKHAVEN.classes.filter(cls=>cls.id===id),itemsDb:ITEMS_DB,spells:SPELLS_LIST});
         // Consume the same random draws even when retaining starter armor and weapons.
         const equipment=build("ranger").equipment;
         if(!process.env.STARTER)Object.assign(state.equipment,equipment);
         // Synthetic upper bound, independent of when these quest rewards become obtainable.
         if(process.env.SPURS)state.equipment.accessory="bq_lunar_knight_spurs";
         if(process.env.LEGENDARY){
           for(const id of ["bq_lunar_knight_spurs","bq_god_king_khopesh","bq_cherufe_magma_mantle","bq_colossus_heart_plate","bq_rhydaas_adamantium_aegis"]){
             state.equipment[ITEMS_DB[id].type]=id;
           }
           assert.ok(getSubclassPassiveTotals(state).bossDmgBonus>=18);
         }
         const lineup=(process.env.LINEUP||"warrior,cleric").split(",");
         state.party=lineup.map(build);
         assert.deepEqual(state.party.map(c=>c.classId),lineup);
         if(!global.team)state.party=[];
       }
       if(!mage){
         state.equipment.ranged="bow_"+Math.min(18,level);
         state.backpack.find(i=>i.id==="ammo_bow_1").qty=30;
         assert.ok(rangedGear.profile(state)?.remaining);
       }
       const d=getDerived(state);state.hp=d.maxHp;state.mp=d.maxMp;
       if(count){
         const enemy={name:mage?"Road Cutthroat":name==="volley"?"Road Archers":"Road Raiders",hp:mage?16:26,dmg:mage?4:5,ac:11,atk:3,
           roadTokens:Array(count).fill(null),xp:1,gold:0};
         ADVENTURES._test={id:"_test",isRandomEncounter:true,title:"Practice",pages:{
           1:{title:"Approach",text:"Approach",choices:[]},
           ...Object.fromEntries([2,3,4].map(i=>[i,{title:"Patrol",text:"Patrol",enemy,choices:[]}]))}};
       }
       startAdventure(count?"_test":name);
       if(process.env.PREPARED && !count)state.activeAdv.codewords.push(...(ADVENTURES[name].pages[page].enemy.weakCw||[]));
       for(let k=0;k<(mage?3:1);k++){
         goToAdvPage(page+k);
         assert.equal(activeCombat.difficultyId,state.difficulty);
         if(process.env.BOSSES){
           assert.ok(activeCombat.isBoss);
           const ready=!!process.env.PREPARED;
           const staged=(state.party.length>=3 && ["nightmare","tactician"].includes(state.difficulty)) ||
             (state.difficulty==="veteran" && state.party.length>=4 && !ready);
           assert.equal(!!activeCombat.reserve,staged);
           if(staged && process.env.PHASES){
             const boss=v.state.enemies.find(e=>e.isBoss);
             const name=activeCombat.reserve.name,n=v.state.enemies.length;
             const trigger=Math.floor(boss.maxHp*(level===20 ? 0.6 : 0.5));
             boss.hp=trigger+1;finishCombatRound();
             assert.equal(v.state.enemies.length,n);
             boss.hp=trigger;
             finishCombatRound();
             assert.equal(activeCombat.reserve,null);
             assert.equal(v.state.enemies.length,n+1);
             assert.equal(v.state.enemies[n].name,name);
             assert.equal(v.state.enemies[n].maxHp,Math.max(8,Math.round(boss.maxHp*.45)));
             assert.equal(v.state.turnOrder.filter(t=>t.kind==="enemy"&&t.id===v.state.enemies[n].id).length,1);
             finishCombatRound();
             assert.equal(v.state.enemies.length,n+1);
           }
           if(level===10){
             assert.equal(activeCombat.grounded,ready);
             assert.equal(activeCombat.abilities.includes("shield_wall"),!ready);
           }
           if(level===15)assert.equal(activeCombat.voidWard,ready);
           if(level===20)assert.equal(activeCombat.severed,ready);
         }
         if(name==="bk_pt_05_grimspire"){
           const guarded=global.team && state.difficulty!=="adventurer" && !(process.env.PREPARED && ["tactician","nightmare"].includes(state.difficulty));
           assert.equal(v.state.enemies.some(e=>e.role==="Guard"),guarded);
           if(guarded)assert.equal(activeCombat.bossCd,2);
         }
         if(count)assert.equal(v.state.enemies.length,count);
         if(count>=3){
           assert.deepEqual(v.state.enemies.slice(0,3).map(e=>e.role),["Commander","Guard","Medic"]);
           assert.equal(new Set(v.state.enemies.map(e=>e.isRanged)).size,state.difficulty==="adventurer"?1:2);
           if(name==="patrol" && state.difficulty!=="adventurer")assert.deepEqual(activeCombat.abilities,["cleave"]);
           assert.equal(v.state.formation,name==="volley"?"Staggered volley":"Pincer");
           assert.equal(new Set(v.state.enemies.map(e=>e.x+","+e.y)).size,count);
         }
         if(global.team&&!count)assert.equal(v.state.companions.length,state.party.length);
         battle(style,name!=="attrition");
         const last=state.encounterHistory[0];
         assert.equal(last.outcome,state.hp<=0?"Defeat":"Victory");
         assert.ok([last.taken,last.dealt,last.healed].every(Number.isFinite));
         if(state.hp<=0)break;
         if (name==="recovery" && k<2 && recoveryAmount()) {
           const before=state.mp;
           arcaneRecovery();arcaneRecovery();
           assert.equal(state.mp,before-4);
         }
         clear[k]++;hp[k]+=state.hp;mp[k]+=state.mp;
       }
     }
     console.log(name,level,page,"survivors",clear,"mean HP/MP among survivors",
       clear.map((w,i)=>w?[Math.round(hp[i]/w),Math.round(mp[i]/w)]:null));
   }
   return;
 }
 if(process.env.MARBLEHEAD){
   const noop=()=>{};
   rollTavernPatrons=toast=renderSheet=renderPartyBar=saveToSlot=enterTown=addLog=renderAdvPage=renderCombatPanel=noop;
 }
 for(const id of ['bk_b17_tob3_proudheart','bk_pt_01_marblehead']){
   for(const style of ['warrior','arcanist','ranger']){
     if(process.env.MARBLEHEAD && (style!=="arcanist" || !id.includes("marblehead")))continue;
     let wins=0;
     for(let n=0;n<trials;n++){
       let seed=98231+n*293;
       Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
       hero(style);state.discoveredQuests=[id];startAdventure(id);
       for(let j=0;j<12&&state.hp>0&&!state.completedQuests[id];j++){
         const pg=state.activeAdv.page,p=ADVENTURES[id].pages[pg];
         executeAdvChoice(p.choices[(id.includes('proudheart')?pg===1:[2,5].includes(pg))?1:0]);
         battle(style,id.includes('marblehead'));
         if((global.team||process.env.RECOVERY)&&state.hp>0&&recoveryAmount())arcaneRecovery();
       }
       if(state.hp>0){
         assert.ok(state.completedQuests[id]);
         const r=state.activeAdv.results;
         assert.equal(r.gold,state.gold-50);
         assert.equal(r.xp,state.questJournal[0].xp);
         assert.ok(r.foes>0 && r.minutes>=90 && r.potions<=2);
         assert.deepEqual(r,JSON.parse(JSON.stringify(state.questJournal[0])).results);
         wins++;
       }
     }
     console.log(id,style,wins+'/'+trials);
   }
 }
 if(process.env.MARBLEHEAD)return;
 hero();
 for(const a of Object.values(ADVENTURES)) assert.ok(Number.isFinite(questRisk(a,state).risk),a.id);
 assert.equal(new Set(starterRumors()).size,3);
 assert.ok(questRisk(ADVENTURES.bk_pt_01_marblehead).boss);
 assert.equal(questRisk(ADVENTURES.bk_pt_01_marblehead).label,"Dangerous");
 assert.ok(holdsLine());
 {
   const tower=ADVENTURES.bk_pt_10_stormcallers_tower;
   assert.ok(!questBoss(tower,tower.pages[2].enemy));
   assert.ok(questBoss(tower,tower.pages[9].enemy));
   assert.ok(questBoss(tower,{isBoss:true,hp:22,flee:1}));
   assert.ok(!questBoss(tower,{isBoss:false,hp:180}));
   const baseline=getDerived(state), passives=getSubclassPassiveTotals(state);
   const abilities=getEquippedItemAbilities(state);
   state.equipment.legacy="vom_verses_vengeance";
   state.equipment.duplicate=state.equipment.weapon;
   assert.deepEqual(getDerived(state),baseline);
   assert.deepEqual(getSubclassPassiveTotals(state),passives);
   assert.deepEqual(getEquippedItemAbilities(state),abilities);
   delete state.equipment.legacy;delete state.equipment.duplicate;
   const sanctuary=SUBCLASSES.find(sc=>sc.id==="dawnbringer").abilities.find(a=>a.level===5);
   const companion=OAKHAVEN.Party.buildRandomAdventurer(5,true,new Set(),{
     classes:ARCHETYPES.filter(c=>c.id==="cleric"),itemsDb:ITEMS_DB,spells:SPELLS_LIST});
   const cd=OAKHAVEN.Party.getCompanionDerived(companion,ITEMS_DB);
   state.party=[companion];companion.hp=cd.maxHp;state.hp=baseline.maxHp;
   assert.ok(!usefulBonusHeal(sanctuary,companion,cd));
   companion.hp=1;
   assert.ok(usefulBonusHeal(sanctuary,companion,cd));
   const before=state.mp;
   const pet={uid:"test",key:"swarm",hp:2,maxHp:18,ownerId:"hero",expiresAt:magic().now(state)+60};
   state.persistentSummons=[pet,{...pet,uid:"expired",expiresAt:0}];
   useOocSubclassAbility(sanctuary);
   assert.ok(pet.hp>2 && pet.hp<=pet.maxHp);
   assert.equal(state.persistentSummons.length,1);
   assert.equal(state.mp,before-sanctuary.mp);
   assert.ok(companion.hp>1 && companion.hp<=cd.maxHp);
   assert.equal(state.hp,baseline.maxHp);
   hero();
 }
 {
   let checked=0, peak=-Infinity;
   for(const r of CRAFT_RECIPES){
     const item=ITEMS_DB[r.result], fee=forgeQuote(r);
     assert.ok(Number.isFinite(fee) && fee>0,r.result);
     assert.ok(!r.mats[r.result]);
     if(!EQUIP_COMPARE_SLOTS.includes(item.type)){
       assert.equal(fee,getEffectiveForgeGold(r.gold));
       continue;
     }
     const inputs=Object.entries(r.mats).reduce((sum,[id,n])=>sum+n*ITEMS_DB[id].value,0);
     const profit=item.value-inputs-fee;
     assert.ok(profit<=20,r.result);
     const skilled=forgeQuote(r,{skills:["Tinkering","Intimidation"]});
     assert.ok(skilled<=fee && item.value-inputs-skilled<=30,r.result);
     peak=Math.max(peak,profit);
     checked++;
   }
   for(const {stock} of Object.values(SHOPS))for(const {id,price} of stock){
     assert.ok(getEffectiveShopBuyPrice(price*0.5,id)>ITEMS_DB[id].value,id);
     for(const qty of [1,2,4,6,10,20]){
       const count=Math.min(qty,8);
       const paid=tradeTotal(id,{qty,target:3},count,price*0.5);
       const sold=tradeTotal(id,{qty:qty-count,target:3},count);
       let single=0;
       for(let i=0;i<count;i++)single+=tradeTotal(id,{qty:qty-i,target:3},1,price*0.5);
       assert.equal(paid,single);
       assert.ok(paid>=sold+count,id);
     }
   }
   console.log("Forge and shops passed",CRAFT_RECIPES.length,checked,peak);
 }
 {
   const small={healDice:"1d6",mp:1}, medium={healBase:16,mp:3}, large={healDice:{count:5,sides:8},mp:6};
   assert.equal(chooseHeal([small,medium,large],10,50,{spirit:3},0),medium);
   assert.equal(chooseHeal([small,medium,large],1,90,{spirit:3},0),large);
   assert.equal(chooseHeal([small,medium],20,50,{spirit:3},0),small);
   assert.equal(chooseHeal([],10,50,{},0),undefined);
   const cost=sp=>sp.mp;
   assert.equal(healingReserve([small,medium],cost,5,3,s=>s===medium),3);
   assert.equal(healingReserve([small],cost,5,1,()=>true),0);
   assert.equal(healingReserve([small],cost,5,3,()=>false),0);
   for(const id of ["bq_lunar_knight_spurs","bq_rotten_king_mask","bq_incot_vengeance_blade","bq_lonely_cove_spyglass","bq_bastet_ribbon_charm","bq_uvalius_optic_lens","bq_fluttering_bridge_spear","bq_god_king_khopesh"]){
     const it=ITEMS_DB[id], actor={level:5,equipment:{[it.type]:id}};
     const threshold=it.rarity==="legendary"?10:11;
     assert.equal(getSubclassPassiveTotals(actor).critRange,threshold,id);
     assert.equal(OAKHAVEN.Party.getCompanionPassiveTotals(actor,ITEMS_DB).critRange,threshold,id);
     assert.ok(it.desc.includes("Crit "+threshold+"+"));
   }
   for(const it of Object.values(ITEMS_DB))if(it.passives?.critRange)assert.ok(it.passives.critRange<=12,it.id);
 }
 {
   assert.deepEqual([0,6,12,13,14,24].map(OAKHAVEN.bossGearBonus),[0,6,12,13,13,18]);
   const actor={level:10,equipment:{}};
   for(const id of ["bq_lunar_knight_spurs","bq_god_king_khopesh","bq_cherufe_magma_mantle","bq_colossus_heart_plate","bq_rhydaas_adamantium_aegis"])actor.equipment[ITEMS_DB[id].type]=id;
   assert.equal(getSubclassPassiveTotals(actor).bossDmgBonus,18);
   assert.equal(OAKHAVEN.Party.getCompanionPassiveTotals(actor,ITEMS_DB).bossDmgBonus,18);
 }
 const originalShield = state.equipment.offhand;
 const gear = Object.values(ITEMS_DB).filter(it => ["weapon","offhand","ranged","armor","cloak","accessory"].includes(it.type));
 const actors = ["warrior","arcanist","ranger"].map(classId => ({classId,equipment:{}}));
 for (const it of gear) {
   assert.ok(it.subtype && it.subtypes.includes(it.subtype), it.id);
   assert.ok(equipmentBadge(it, state), it.id);
   if (it.type === "ranged") assert.equal(it.subtype,it.family);
   for (const actor of actors) {
     const ev=OAKHAVEN.Party.evaluateEquipmentUpgrade(actor,it.id,ITEMS_DB);
     assert.ok(Number.isFinite(ev.newScore),it.id);
   }
   if (it.type === "offhand") {
     state.equipment.offhand = it.id;
     assert.equal(holdsLine(),it.subtypes.includes("shield"),it.id);
   }
 }
 for (const id of ["wooden_shield","quartz_bulwark","vom_brazen_bulwark","vom_tarian_ddraig","bq_obsidian_grove_mirror","vom_verses_vengeance"]) {
   state.equipment.offhand = id;
   assert.ok(holdsLine(),id);
   assert.match(buildItemTooltipHtml(ITEMS_DB[id]),/Hold the Line/);
 }
 assert.match(equipmentBadge(ITEMS_DB.vom_verses_vengeance,state),/Holy Tome · Shield/);
 assert.equal(hasType({...ITEMS_DB.vom_ashwood_wand,name:"Shield Wand"},"shield"),false);
 state.equipment.offhand="vom_ashwood_wand";
 assert.ok(!holdsLine());
 assert.match(equipmentBadge(ITEMS_DB.vom_ashwood_wand,state),/Wand/);
 state.equipment.offhand=originalShield;
 const reactionTest={parryReady:true};
 assert.equal(shieldAdvance(reactionTest,false,10),0);
 assert.equal(shieldAdvance(reactionTest,true,10),3);
 assert.equal(shieldAdvance(reactionTest,true,10),0);
 assert.equal(shieldAdvance({},true,2),1);
 assert.equal(consumeParry(reactionTest,true,10),0);
 assert.equal(consumeParry(reactionTest,false,10),2);
 assert.equal(consumeParry(reactionTest,false,10),0);
 assert.deepEqual([9,10,13,14,18,30].map(might=>meleePower({might})),[0,1,1,2,3,3]);
 state.equipment.offhand=null;assert.ok(!holdsLine());
 assert.equal(shieldAdvance({},true,10),0);
 hero();
 startAdventure(lessonId);
 state.hardcore=true;
 applyHeroCombatDamage(500);
 assert.equal(state.hp,1);
 state.hp=40;
 const choose=()=>executeAdvChoice(ADVENTURES[lessonId].pages[state.activeAdv.page].choices[0]);
 choose();choose();battle("warrior",true);assert.equal(state.activeAdv.page,4);const initial=JSON.stringify([state.gold,state.backpack,state.worldTime]);
 trainingChoice("ore");assert.equal(state.activeAdv.page,4);
 choose();assert.equal(state.activeAdv.page,5);
 const saved=JSON.stringify(state.activeAdv);
 for(const rest of ["short","long","drink"]){
   state.activeAdv=JSON.parse(saved);trainingChoice(rest);
   assert.ok(state.activeAdv.practice.hp>8);
   trainingChoice("bryn");trainingChoice("front");assert.equal(state.activeAdv.page,8);
   choose();trainingChoice("mira");trainingChoice("rear");
   executeAdvChoice(ADVENTURES[lessonId].pages[8].choices[1]);assert.equal(state.activeAdv.page,9);
 }
 assert.equal(initial,JSON.stringify([state.gold,state.backpack,state.worldTime]));
 executeAdvChoice(ADVENTURES[lessonId].pages[9].choices[1]);assert.equal(state.mode,"town");assert.equal(state.xp,0);

 hero();startAdventure("malakor");
 const ally={id:"helper",name:"Mae",personality:"Kindhearted",hp:14,classId:"cleric"};
 state.party=[ally];state.hp-=8;
 assert.equal(companionMoment("camp"),ally);
 assert.equal(companionMoment("camp"),undefined);
 ally.fellowship.trust=60;state.hp=1;
 assert.equal(companionMoment("rescue"),undefined);
 state.activeAdv.companionActions={};
 assert.equal(companionMoment("rescue"),ally);assert.ok(state.hp>1);
 ally.personality="Mercenary";ally.classId="rogue";
 state.activeAdv.companionActions={};
 const prev=state.gold;
 assert.equal(companionMoment("loot"),ally);
 assert.equal(state.gold,prev+3);
 assert.equal(ally.gold,2);
 state.activeAdv.companionActions={};activeCombat={isBoss:true,log:[],heroAtkBuffTurns:0};
 ally.personality="Restless";assert.ok(companionMoment("challenge"));assert.equal(activeCombat.heroAtkBuff,2);
 state.activeAdv.companionActions={};ally.personality="Scholarly";assert.ok(companionMoment("scout"));
 assert.equal(activeCombat.rattledTurns,1);activeCombat=null;
 hero("ranger");startAdventure("bk_b17_tob3_proudheart");goToAdvPage(2);
 const foe=v.getSelectedEnemy(),s=v.state;
 {
   const outside={...foe,hp:20,stunned:0};
   s.enemies.push(outside);
   stunTargets([foe],2);
   assert.equal(foe.stunned,2);
   assert.ok(!activeCombat.stunned && !outside.stunned);
   s.enemies.pop();
   foe.stunned=0;
   const caster={x:1,y:1},near={x:2,y:1},far={x:10,y:1};
   const spell=name=>SPELLS_LIST.find(a=>a.name===name);
   assert.ok(canDirectHeal("spell",spell("Mend Wounds"),caster,near,v));
   assert.ok(!canDirectHeal("spell",spell("Mend Wounds"),caster,far,v));
   assert.ok(!canDirectHeal("spell",spell("Vampiric Touch"),caster,near,v));
   assert.ok(!canDirectHeal("spell",spell("Heart to Heart"),caster,caster,v));
   const cat={...s.hero,name:"Fey Panther",ownerId:"hero",bond:{subclass:"cleric_cat_domain"},training:{level:5}};
   const bonds=OAKHAVEN.PetBonds,oldHp=state.hp;
   assert.equal(bonds.unlocked(cat).length,2);
   assert.equal(bonds.unlocked({...cat,training:{level:4}}).length,0);
   state.hp=1;
   assert.ok(bonds.trigger(cat,"hit",foe,activeCombat));
   assert.equal(state.hp,7);
   assert.ok(!bonds.trigger({...cat},"hit",foe,activeCombat));
   assert.equal(state.hp,7);
   state.hp=s.hero.hp=oldHp;
   const pet={hp:1,maxHp:14,ac:12,ownerId:"hero",bond:{key:"swarm",subclass:"barbarian_path_of_the_hive_tender"}};
   s.allies.push(pet);
   const sub=state.subclassId;
   state.subclassId=pet.bond.subclass;
   assert.equal(hiveGuard(state),2);
   pet.hp=0;assert.equal(hiveGuard(state),0);
   state.subclassId=sub;pet.hp=1;
   const rally=name=>rallyParty(ABILITIES_LIST.find(a=>a.name===name),0);
   rally("Flanking Command");rally("Flanking Command");
   assert.equal(activeCombat.auras.length,1);
   assert.equal(combatArmor(state,10),12);
   assert.equal(attackBuff({}),4);
   assert.equal(attackBuff(),4);
   assert.equal(combatArmor({shieldTurns:2},13),13);
   rally("Unbreakable Banner");
   assert.equal(combatArmor(state,10),14);
   assert.equal(pet.hp,14);assert.equal(pet.ac,12);
   for(let i=0;i<3;i++)tickAuras(activeCombat);
   assert.equal(attackBuff(),3);
   assert.equal(auraBonus("ac"),4);
   tickAuras(activeCombat);
   assert.equal(auraBonus("ac"),0);assert.equal(attackBuff(),0);
   s.allies.pop();
 }
 foe.x=s.hero.x+1;foe.y=s.hero.y;
 assert.ok(rangedDefense(foe,{}).engaged);
 const guard={...foe,id:"guard",name:"Shield Guard",x:foe.x+1};
 s.enemies.push(guard);
 assert.equal(rangedDefense(foe,{halfCover:true}).ac,6);
 activeCombat.suppressedRound=s.round;
 assert.equal(rangedDefense(foe,{}).ac,7);
 const escape=v.routeReport([{x:s.hero.x-1,y:s.hero.y,stepCost:5}],s.hero);
 assert.ok(escape.includes("Opportunity attacks from"),escape);
 const chief={...guard,role:"Commander",id:"chief",x:foe.x};
 const medic={...guard,role:"Medic",id:"medic",x:foe.x};
 s.enemies.push(chief,medic);
 assert.equal(commanderBonus(foe,v),1);
 chief.stunned=1;
 assert.equal(commanderBonus(foe,v),0);
 foe.hp=1;
 const prior=activeCombat.hp;
 assert.ok(fieldAid(medic,v));
 assert.equal(activeCombat.hp-prior,foe.hp-1);
 assert.equal(fieldAid(medic,v),false);
 const beforeHit=state.hp;
 applyHeroCombatDamage(5);
 const taken=beforeHit-state.hp;
 spendCombatHealth(1);
 state.hp+=2;
 recordBattle("Retreat");recordBattle("Retreat");
 assert.equal(state.encounterHistory.length,1);
 assert.equal(state.encounterHistory[0].taken,taken);
 assert.equal(state.encounterHistory[0].healed,2);
 v.stop();activeCombat=null;
 hero("ranger");startAdventure("malakor");goToAdvPage(37);goToAdvPage(37);
 assert.deepEqual(state.explorationHonors,{niche:true});
 applyAdvEffect({cw:"GOBLIN_ALLY"});goToAdvPage(15);
 assert.ok(state.explorationHonors.friend);
 renderJournalModal();
 const memory=new Map();
 global.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
 state.honorTitle="niche";
 saveToSlot(0,true);
 const savedHero=state;
 state=null;loadFromSlot(0);
 assert.ok(state&&state!==savedHero);
 assert.equal(state.honorTitle,"niche");
 assert.deepEqual(state.explorationHonors,savedHero.explorationHonors);
 assert.equal(state.hp,savedHero.hp);
 assert.deepEqual(state.activeAdv.codewords,savedHero.activeAdv.codewords);
 assert.equal(resultsHtml(null),"");
 console.log("Training, companions, immediate attacks and scorecards passed");
});

// Exercise the actual trail movement checks without image pixels or canvas access.
{
 const roads=OAKHAVEN.Interiors,old=roads.def;
 const west=[0,5],east=[17,5],north=[9,0],south=[9,11];
 const check=(file,ends,flipX=false)=>{
   const customBgImg="images/interiors/nortaria/trails/shadowfen_"+file;
   roads.def={isOutskirts:true,customBgImg,frame:{flipX},grid:Array(12).fill(".".repeat(18))};
   for(const end of ends.slice(1))assert.ok(roads.findPath(...ends[0],...end).length,file);
   assert.equal(roads.isWalkable(3,2),false,file);
 };
 for(const i of [1,2,3]){
   check("straight_ew_v"+i+".jpg",[west,east]);
   if(i===1){
     for(let x=0;x<18;x++)for(let y=0;y<12;y++)
       assert.equal(roads.isWalkable(x,y),y===5||y===6);
     assert.equal(roads.findPath(7,5,7,3).length,0);
     assert.ok([5,6].includes(roads.snapWalkableTile(7,3).y));
   }
   check("fork_t_v"+i+".jpg",[west,east,north]);
 }
 for(const i of [2,4,5])check("straight_ns_v"+i+".jpg",[north,south]);
 for(const i of [1,4])check("crossroads_4way_v"+i+".jpg",[west,east,north,south]);
 check("fork_e_v1.webp",[north,south,east]);
 check("fork_e_v1.webp",[north,south,west],true);
 assert.equal(OAKHAVEN.MapTerrain.authored("shadowfen_straight_ew_v4.jpg",.25,.25),null);
 roads.def=old;
 console.log("Shadowfen crossings passed");
}

// A rescued trader waits during the shop, then takes the original road offscreen.
{
 const le=OAKHAVEN.LivingEncounters,dom=global.document;
 for(const dir of ["east","west","north","south"]){
   const ends={east:[17,5],west:[0,5],north:[9,0],south:[9,11]};
   const map=Object.create(OAKHAVEN.Interiors);
   map.hero={x:7,y:5};map.hooks={};
   map.def={grid:Array(12).fill(".".repeat(18)),triggerZones:Object.entries(ends).map(([dir,[x,y]])=>({dir,walkTo:{x,y}}))};
   const enc=le.restoreMerchant(map,{encounterId:"merchant_bandit_ambush",merchantName:"Halric",
     caravan:{x:9,y:5,exit:{dir}}});
   assert.equal(map.activeRandomEncounter,enc);
   assert.ok(map.dynamicRoadSpawnedThisVisit);
   const m=enc.merchantActor;
   le.update(enc,map,10000,.1);
   assert.equal(m.rx,9);assert.equal(m.ry,5);
   let close;
   const modal={addEventListener(){},remove(){},querySelectorAll:()=>[],
     querySelector:q=>q==="[data-close]"?{addEventListener:(k,f)=>close=f}:null};
   global.document={getElementById:()=>null,createElement:()=>modal,body:{appendChild(){}}};
   le.openTradeModal({state:{backpack:[]},itemsDb:{},stock:[],rescuedMerchant:enc});
   close();global.document=dom;
   assert.equal(enc.phase,"walking");
   assert.equal(le.handleClick(enc,map,0),false);
   for(let i=0;i<200;i++)le.update(enc,map,i*100,.1);
   assert.equal(enc.phase,"done");
   assert.ok(({east:m.cartX>18,west:m.cartX< -1,north:m.cartY< -1,south:m.cartY>12})[dir]);
 }
 console.log("Merchant departures passed");
}
