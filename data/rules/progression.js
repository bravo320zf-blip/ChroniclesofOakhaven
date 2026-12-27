/* Shared campaign XP tuning. No quest gates or random-event reward reductions. */
(function(g){"use strict";
 const O=g.OAKHAVEN ||= {};
 const maxLevel=O.GameRules.MAX_HERO_LEVEL;
 const base=150,growth=15;
 const modes={
  fast:{id:"fast",label:"Fast Adventure",multiplier:.5,desc:"Quick builds and shorter campaigns."},
  standard:{id:"standard",label:"Standard Adventure",multiplier:1,desc:"Balanced leveling with plenty of room for quests."},
  epic:{id:"epic",label:"Epic Adventure",multiplier:2,desc:"A longer journey through the wilds."},
  legendary:{id:"legendary",label:"Legendary Journey",multiplier:4,desc:"For extensive exploration and long campaigns."}
 };
 const rewards={random:1,questCombat:1.5,questSkill:1.5,questCompletion:2,questBoss:2};
 const mode=()=>modes.legendary;
 // Keep level cumulative for combat, encounters, skill checks and unlocks.
 // Entering a cycle advances the world once without awarding a free stat level.
 const cycles=h=>Number.isSafeInteger(h?.plusCycles)&&h.plusCycles>0?h.plusCycles:0;
 const story=h=>!h?.hardcore&&h?.difficulty==="adventurer";
 const cap=h=>story(h)?99:maxLevel;
 const worldCap=h=>cycles(h)*maxLevel+cap(h);
 const displayLevel=h=>(h?.level||1)-cycles(h)*maxLevel;
 const statLevel=h=>(h?.level||1)-cycles(h);
 const nextDifficulty=h=>!h||h.hardcore||story(h)?null:
   (h.difficulty==="nightmare"||h.difficulty==="tactician"?"nightmare":"tactician");
 function startPlus(h){
  const next=nextDifficulty(h);
  if(!next||displayLevel(h)!==maxLevel)return false;
  h.plusCycles=cycles(h)+1;
  h.level++;
  h.xp=0;
  h.difficulty=next;
  return true;
 }
 function required(level,id,limit=maxLevel){
  const lv=Math.max(1,Math.floor(Number(level)||1));
  return lv>=limit?0:Math.round((base*lv+growth*lv*(lv-1))*mode(id).multiplier);
 }
 function totalTo(level,id){
  let xp=0;for(let lv=1;lv<Math.min(99,Math.floor(Number(level)||1));lv++)xp+=required(lv,id,99);return xp;
 }
 const heroCost=h=>required(displayLevel(h),h.progressionMode,cap(h));
 const soulUnit=totalTo(maxLevel,"fast");
 // A speed switch rescales the current XP bar. Preserve the actual XP earned
 // across the switch, including partial levels and legacy saves.
 const credited=h=>totalTo(h.level,h.progressionMode)+(h.level>=maxLevel?0:(h.xp||0))+(h.soulXpOffset||0);
 const souls=()=>1;
 const soulLabel=n=>n+" Heroic Soul"+(n===1?"":"s");
 function isQuest(adv){return !!(adv?.id&&!adv.id.startsWith("_")&&!adv.isRandomEncounter&&!adv.isQuestDiscoveryFinale);}
 function multiplier(adv,kind){
  if(!isQuest(adv))return rewards.random;
  return ({combat:rewards.questCombat,skill:rewards.questSkill,completion:rewards.questCompletion,boss:rewards.questBoss})[kind]||1;
 }
 function award(amount,adv,kind){return Math.max(0,Math.round((Number(amount)||0)*multiplier(adv,kind)));}
 // Switching speed changes the remaining journey, not levels or percentage
 // already earned. Legacy saves without a setting use Standard from now on.
 function setMode(state){
  if(!state)return;
  state.progressionMode="legendary";
 }
 O.Progression={maxLevel,base,growth,modes,rewards,mode,required,totalTo,isQuest,multiplier,award,setMode,
  cycles,story,cap,worldCap,displayLevel,statLevel,nextDifficulty,startPlus,heroCost,souls,soulLabel};
})(window);
