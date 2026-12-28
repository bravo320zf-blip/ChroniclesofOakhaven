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
  vm.runInThisContext(s,{filename:path});
}
global.OAKHAVEN_NARRATOR=null;
global.trials=Number(process.env.TRIALS||10);
play(function(){
 const v=OAKHAVEN.VTT;
 playOptions.preview="Off";
 let queue=[];
 window.setTimeout=(f,t)=>queue.push(f);
 function hero(archId='warrior'){
   const mage=archId==='arcanist';
   Object.assign(creation,{archId,subclassId:({warrior:'champion',arcanist:'pyromancer',ranger:'stalker'})[archId],
    pts:0,skills:['Athletics','Perception'],spells:mage?['Firebolt','Arcane Shield']:[],abilities:mage?[]:['Cleave','Power Strike'],
    bonus:{might:mage?0:3,agility:3,arcana:mage?3:0,luck:0,spirit:0}});
   startNewHero();queue=[];
 }
 function battle(style,potions){
   for(let i=0;i<600&&activeCombat&&state.hp>0;i++){
     const s=v.state;
     if(s?.turn==="hero" && !s.moving && v.getSelectedEnemy()){
       const target=v.getSelectedEnemy(), shot=rangedGear.profile(state);
       const preview=strikePreview(target,shot,v.getLineOfSightHeroToEnemy());
       assert.ok(preview.includes("% hit")&&!preview.includes("NaN"),preview);
       const path=v.tryAutoApproach(5).path;
       if(path?.length)assert.ok(!v.routeReport(path,s.hero).includes("NaN"));
     }
     if(queue.length){queue.shift()();continue}
     assert.equal(s.turn,'hero');
     if(!s.hero.actionUsed){
       if(potions&&state.hp<=20&&!s.hero.bonusUsed&&state.backpack.some(e=>getEntryId(e)==='health_potion'))combatItem('potion');
       const target=v.getSelectedEnemy();
       if(style==='arcanist'){combatSpell('Firebolt');if(s.targetMode)v.handleTileClick(target.x,target.y)}
       if(style==='ranger')combatRangedStrike(target);
       if(!s.hero.actionUsed&&!s.moving&&activeCombat)combatStrike();
       if(!s.hero.actionUsed&&!s.moving&&activeCombat)combatRangedStrike(target);
       if(s.moving)continue;
     }
     if(activeCombat&&!activeCombat.victoryPending)endHeroTurn();
   }
   assert.ok(!activeCombat,'battle stalled');
 }
 for(const id of ['bk_b17_tob3_proudheart','bk_pt_01_marblehead']){
   for(const style of ['warrior','arcanist','ranger']){
     let wins=0;
     for(let n=0;n<trials;n++){
       let seed=98231+n*293;
       Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
       hero(style);state.discoveredQuests=[id];startAdventure(id);
       for(let j=0;j<12&&state.hp>0&&!state.completedQuests[id];j++){
         const pg=state.activeAdv.page,p=ADVENTURES[id].pages[pg];
         executeAdvChoice(p.choices[(id.includes('proudheart')?pg===1:[2,5].includes(pg))?1:0]);
         battle(style,id.includes('marblehead'));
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
 hero();
 for(const a of Object.values(ADVENTURES)) assert.ok(Number.isFinite(questRisk(a,state).risk),a.id);
 assert.equal(new Set(starterRumors()).size,3);
 assert.ok(questRisk(ADVENTURES.bk_pt_01_marblehead).boss);
 assert.equal(questRisk(ADVENTURES.bk_pt_01_marblehead).label,"Dangerous");
 assert.ok(holdsLine());
 state.equipment.offhand=null;assert.ok(!holdsLine());
 hero();
 startAdventure(lessonId);
 state.hardcore=true;
 applyHeroCombatDamage(500);
 assert.equal(state.hp,1);
 state.hp=40;
 const choose=()=>executeAdvChoice(ADVENTURES[lessonId].pages[state.activeAdv.page].choices[0]);
 choose();choose();battle("warrior",true);assert.equal(state.activeAdv.page,4);choose();assert.equal(state.activeAdv.page,5);executeAdvChoice(ADVENTURES[lessonId].pages[5].choices[1]);assert.equal(state.mode,"town");assert.equal(state.xp,0);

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
 foe.x=s.hero.x+1;foe.y=s.hero.y;
 assert.ok(rangedDefense(foe,{}).engaged);
 const guard={...foe,id:"guard",name:"Shield Guard",x:foe.x+1};
 s.enemies.push(guard);
 assert.equal(rangedDefense(foe,{halfCover:true}).ac,6);
 activeCombat.suppressedRound=s.round;
 assert.equal(rangedDefense(foe,{}).ac,7);
 const escape=v.routeReport([{x:s.hero.x-1,y:s.hero.y,stepCost:5}],s.hero);
 assert.ok(escape.includes("Opportunity attacks from"),escape);
 v.stop();activeCombat=null;
 assert.equal(resultsHtml(null),"");
 console.log("Training, companions, forecasts and scorecards passed");
});
