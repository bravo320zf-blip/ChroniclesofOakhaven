/* World-time lifetimes, per-caster and company-wide summon limits. */
(function(g){
"use strict";
const O=g.OAKHAVEN ||= {}, DAY=1440;
const rules={
 ghoul:["arcana",2],skeleton:["arcana",2],spectral_dead:["arcana",2],shadow_mastiff:["arcana",2],
 fey_hound:["spirit",3],wolf:["spirit",3],forest_defender:["spirit",2,2],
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
function capacity(s,id,k,stats){prune(s);const all=list(s),own=all.filter(a=>a.ownerId===id),total=Math.max(1,Math.min(4,Math.floor(Math.max(Number(stats?.arcana)||0,Number(stats?.spirit)||0)/5)));return Math.max(0,Math.min(capFor(k,stats)-own.filter(a=>a.key===k).length,total-own.length,8-all.length));}
const fields=["name","icon","artPath","maxHp","hp","ac","speed","atk","dmgDice","dmgBonus","dmgType","rangeFt","flies","stunChance","chillTurns","rootTurns","pushFt","undeadDouble","dot","desc","sizeTiles","sizeLabel"];
function register(s,a,k){s.summonSerial=Math.max(0,Number(s.summonSerial)||0)+1;const r={uid:"summon_"+s.summonSerial,ownerId:a.ownerId,key:k,expiresAt:now(s)+rule(k)[1]*DAY};for(const f of fields)r[f]=a[f];list(s).push(r);a.persistentUid=r.uid;a.expiresAt=r.expiresAt;return r;}
function sync(s,allies){if(!s)return;for(const a of allies||[]){const r=list(s).find(x=>x.uid===a.persistentUid);if(r)r.hp=Math.min(r.maxHp,Math.max(0,a.hp));}return prune(s);}
function followers(s){prune(s);return list(s).filter(a=>available(s,a.ownerId)).map(a=>({id:a.uid,name:a.name,hp:a.hp,portraitSrc:a.artPath,fallbackSrc:a.artPath,isSummon:true}));}
function remaining(s,expires){const n=Math.max(0,Math.ceil(expires-now(s))),d=Math.floor(n/DAY),h=Math.floor(n%DAY/60);return d?d+"d "+h+"h":h?h+"h "+n%60+"m":n+"m";}
O.PersistentMagic={rules,rule,now,owner,available,formDays,form,shape,list,prune,capFor,capacity,register,sync,followers,remaining,byId,learned,skills,maxHp,revert,migrate,skillRule,checkMod,moveDelta,vision};
})(window);
