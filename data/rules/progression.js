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
 const mode=id=>Object.hasOwn(modes,id)?modes[id]:modes.standard;
 function required(level,id){
  const lv=Math.max(1,Math.floor(Number(level)||1));
  return lv>=maxLevel?0:Math.round((base*lv+growth*lv*(lv-1))*mode(id).multiplier);
 }
 function totalTo(level,id){
  let xp=0;for(let lv=1;lv<Math.min(maxLevel,Math.floor(Number(level)||1));lv++)xp+=required(lv,id);return xp;
 }
 function isQuest(adv){return !!(adv?.id&&!adv.id.startsWith("_")&&!adv.isRandomEncounter&&!adv.isQuestDiscoveryFinale);}
 function multiplier(adv,kind){
  if(!isQuest(adv))return rewards.random;
  return ({combat:rewards.questCombat,skill:rewards.questSkill,completion:rewards.questCompletion,boss:rewards.questBoss})[kind]||1;
 }
 function award(amount,adv,kind){return Math.max(0,Math.round((Number(amount)||0)*multiplier(adv,kind)));}
 // Switching speed changes the remaining journey, not levels or percentage
 // already earned. Legacy saves without a setting use Standard from now on.
 function setMode(state,id){
  if(!state)return;
  const before=mode(state.progressionMode).id,after=mode(id).id;
  if(before!==after){
   for(const actor of [state,...(Array.isArray(state.party)?state.party:[]),...(Array.isArray(state.tavernAdventurers)?state.tavernAdventurers:[])]){
    if(!actor||actor.level>=maxLevel)continue;
    const prev=required(actor.level,before),next=required(actor.level,after);
    actor.xp=Math.max(0,Math.min(next-1,Math.round((Number(actor.xp)||0)*next/prev)));
   }
  }
  state.progressionMode=after;
 }
 O.Progression={maxLevel,base,growth,modes,rewards,mode,required,totalTo,isQuest,multiplier,award,setMode};
})(window);
