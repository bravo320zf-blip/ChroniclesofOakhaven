/* World-time lifetimes, per-caster and company-wide summon limits. */
(function(g){
"use strict";
const O=g.OAKHAVEN ||= {}, DAY=1440;
const rules={
 ghoul:["arcana",2],skeleton:["arcana",2],spectral_dead:["arcana",2],shadow_mastiff:["arcana",2],
 dusk_lion:["spirit",2],fey_cat:["spirit",3],fey_hound:["spirit",3],wolf:["spirit",3],forest_defender:["spirit",2,2],
 nightmare:["arcana",1,1],fiend:["arcana",1,1],giant:["arcana",1,1],swarm:["arcana",1],
 celestial_avatar:["spirit",1,1],eldritch_servitor:["arcana",2,2]
};
const rule=k=>rules[k]||["arcana",1],now=s=>Math.max(0,((Number(s?.worldTime?.day)||1)-1)*DAY+Number(s?.worldTime?.minutes??480));
const owner=(s,id)=>id==="hero"?s:(s?.party||[]).find(c=>c.id===id);
const available=(s,id)=>{const c=owner(s,id);return !!c&&!c.dead&&!c.downed&&!c.townRun&&c.hp>0;};
const formDays=l=>l>=15?7:l>=10?4:l>=5?2:1;
const clock=s=>s||{worldTime:O.getWorldTime?.()||{day:1,minutes:480}};
const byId=id=>(O.WILD_SHAPE_FORMS||[]).find(f=>f.id===id)||null;
const form=(c,s)=>c?.wildShape?.expiresAt>now(clock(s))&&!c.dead&&!c.downed&&c.hp>0?byId(c.wildShape.formId):null;
const blockedSkills=["Lockpicking","Tinkering","Alchemy","Persuasion"];
const learned=c=>(Array.isArray(c?.skills)?c.skills:[]).map(x=>typeof x==="string"?x:x?.name).filter(Boolean);
function skills(c,s){const f=form(c,s);return f?[...new Set([...learned(c).filter(k=>!blockedSkills.includes(k)),...(f.skills||[])])]:learned(c);}
function maxHp(normal,f){return Math.max(1,Math.floor(normal*(f?.hpScale??1)));}
function enterHealth(c,normal,f){const cap=maxHp(normal,f),ratio=Math.max(0,Math.min(1,(c.hp||0)/Math.max(1,normal)));c.hp=ratio>0?Math.max(1,Math.floor(ratio*cap+1e-9)):0;c.wildShape.hpModel=2;c.wildShape.rounding=ratio-c.hp/cap;}
function shape(c,s,f,normal){c.wildShape={formId:f.id,expiresAt:now(s)+formDays(c.level||1)*DAY};if(Number.isFinite(normal))enterHealth(c,normal,f);}
function revert(c,normal){const rec=c.wildShape,f=byId(rec?.formId);if(rec?.hpModel===2&&f&&c.hp>0){const ratio=c.hp/maxHp(normal,f)+(Number(rec.rounding)||0);c.hp=Math.max(1,Math.min(normal,Math.floor(normal*ratio+1e-8)));}delete c.wildShape;}
function migrate(c,s,normal){if(!c?.wildShape)return;const f=form(c,s);if(!f){revert(c,normal);return;}if(c.wildShape.hpModel!==2)enterHealth(c,normal,f);else c.hp=Math.min(c.hp,maxHp(normal,f));}
function skillRule(c,s,k){const f=form(c,s);return {mult:f?.multipliers?.[k]||1,auto:!!f?.auto?.includes(k),penalty:(f?.penalties?.[k]||0)+(f&&blockedSkills.includes(k)?-4:0)};}
function checkMod(c,s,k,base){const r=skillRule(c,s,k);return Math.floor(base*r.mult)+r.penalty;}
function moveDelta(c,f){return (f?.move||0)+(f?.skills?.includes("Athletics")&&!learned(c).includes("Athletics")?5:0);}
function vision(c,s){return form(c,s)?.vision||4;}
function list(s){if(!s)return [];if(!Array.isArray(s.persistentSummons))s.persistentSummons=[];return s.persistentSummons;}
function prune(s){if(!s)return [];const removed=[],seen=new Set();s.persistentSummons=list(s).filter(a=>{const c=owner(s,a?.ownerId),ok=a&&typeof a.uid==="string"&&!seen.has(a.uid)&&a.hp>0&&a.expiresAt>now(s)&&c&&!c.dead;if(ok)seen.add(a.uid);else if(a)removed.push(a);return ok;});return removed;}
function capFor(k,stats){const [stat,days,max=4]=rule(k);return Math.max(1,Math.min(max,Math.floor((Number(stats?.[stat])||0)/5)));}
// Shared limit calculation for both casting and read-only UI previews.
const isSummoning=ab=>!!(ab?.summonKey||ab?.summon);
const summonKeyFor=ab=>ab?.summonKey||"custom:"+(ab?.summon?.name||"ally");
function summonStatus(s,id,k,stats){
 const [stat,days,hardCap=4]=rule(k),seen=new Set();
 const all=(s?.persistentSummons||[]).filter(a=>{
  const c=owner(s,a?.ownerId),ok=a&&typeof a.uid==="string"&&!seen.has(a.uid)&&a.hp>0&&a.expiresAt>now(s)&&c&&!c.dead;
  if(ok)seen.add(a.uid);return ok;
 });
 const own=all.filter(a=>a.ownerId===id),active=own.filter(a=>a.key===k).length;
 const max=capFor(k,stats),casterMax=Math.max(1,Math.min(4,Math.floor(Math.max(Number(stats?.arcana)||0,Number(stats?.spirit)||0)/5))),partyMax=8;
 return {stat,days,hardCap,max,active,casterMax,casterActive:own.length,partyMax,partyActive:all.length,remaining:Math.max(0,Math.min(max-active,casterMax-own.length,partyMax-all.length))};
}
function capacity(s,id,k,stats){prune(s);return summonStatus(s,id,k,stats).remaining;}
function summonInfo(ab,s,id,stats,preview=false){
 if(!isSummoning(ab))return null;
 const v=summonStatus(s,id,summonKeyFor(ab),stats);
 const stat=v.stat==="spirit"?"Spirit":"Arcana";
 const headline=preview?"Max summons: "+v.max:"Summons: "+v.active+"/"+v.max+" active";
 const detail=preview?"At current build stats; shared caster max "+v.casterMax+"; company max "+v.partyMax+".":"Max summons: "+v.max+"; "+v.remaining+" available. All your summons: "+v.casterActive+"/"+v.casterMax+"; company: "+v.partyActive+"/"+v.partyMax+".";
 const scaling="1 per 5 "+stat+" (min 1, type cap "+v.hardCap+"). Duration: "+v.days+" in-game day"+(v.days===1?"":"s")+".";
 const bond=O.PetBonds?.describe(ab);
 return {...v,headline,detail,scaling:bond?scaling+" "+bond:scaling};
}
function summonInfoHtml(info,compact=false){
 if(!info)return "";
 return '<div class="mt-1.5 rounded border border-amber-700/50 bg-stone-950/70 p-1.5 text-[10px] leading-snug break-words" data-summon-limit><div class="font-bold text-amber-200">'+info.headline+'</div>'+(compact?"":'<div class="text-stone-200">'+info.detail+'</div><div class="text-stone-400">'+info.scaling+'</div>')+'</div>';
}
const fields=["bond","name","icon","artPath","maxHp","hp","ac","speed","atk","dmgDice","dmgBonus","dmgType","rangeFt","flies","stunChance","chillTurns","rootTurns","pushFt","undeadDouble","dot","desc","sizeTiles","sizeLabel"];
function register(s,a,k){s.summonSerial=Math.max(0,Number(s.summonSerial)||0)+1;const r={uid:"summon_"+s.summonSerial,ownerId:a.ownerId,key:k,expiresAt:now(s)+rule(k)[1]*DAY};for(const f of fields)r[f]=a[f];list(s).push(r);a.persistentUid=r.uid;a.expiresAt=r.expiresAt;return r;}
function sync(s,allies){if(!s)return;for(const a of allies||[]){const r=list(s).find(x=>x.uid===a.persistentUid);if(r){if(a.training)r.maxHp=a.maxHp;r.hp=Math.min(r.maxHp,Math.max(0,a.hp));}}return prune(s);}
function followers(s){prune(s);return list(s).filter(a=>available(s,a.ownerId)).map(a=>({id:a.uid,name:a.name,hp:a.hp,portraitSrc:a.artPath,fallbackSrc:a.artPath,isSummon:true,ownerId:a.ownerId}));}
function remaining(s,expires){const n=Math.max(0,Math.ceil(expires-now(s))),d=Math.floor(n/DAY),h=Math.floor(n%DAY/60);return d?d+"d "+h+"h":h?h+"h "+n%60+"m":n+"m";}
O.PersistentMagic={rules,rule,now,owner,available,formDays,form,shape,list,prune,capFor,capacity,summonStatus,summonInfo,summonInfoHtml,isSummoning,summonKeyFor,register,sync,followers,remaining,byId,learned,skills,maxHp,revert,migrate,skillRule,checkMod,moveDelta,vision};
})(window);
