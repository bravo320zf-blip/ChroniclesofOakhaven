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
const form=(c,s)=>c?.wildShape?.expiresAt>now(s)&&!c.dead&&!c.downed&&c.hp>0?(O.WILD_SHAPE_FORMS||[]).find(f=>f.id===c.wildShape.formId)||null:null;
function shape(c,s,f){c.wildShape={formId:f.id,expiresAt:now(s)+formDays(c.level||1)*DAY};}
function list(s){if(!s)return [];if(!Array.isArray(s.persistentSummons))s.persistentSummons=[];return s.persistentSummons;}
function prune(s){if(!s)return [];const removed=[],seen=new Set();s.persistentSummons=list(s).filter(a=>{const c=owner(s,a?.ownerId),ok=a&&typeof a.uid==="string"&&!seen.has(a.uid)&&a.hp>0&&a.expiresAt>now(s)&&c&&!c.dead;if(ok)seen.add(a.uid);else if(a)removed.push(a);return ok;});return removed;}
function capFor(k,stats){const [stat,days,max=4]=rule(k);return Math.max(1,Math.min(max,Math.floor((Number(stats?.[stat])||0)/5)));}
function capacity(s,id,k,stats){prune(s);const all=list(s),own=all.filter(a=>a.ownerId===id),total=Math.max(1,Math.min(4,Math.floor(Math.max(Number(stats?.arcana)||0,Number(stats?.spirit)||0)/5)));return Math.max(0,Math.min(capFor(k,stats)-own.filter(a=>a.key===k).length,total-own.length,8-all.length));}
const fields=["name","icon","artPath","maxHp","hp","ac","speed","atk","dmgDice","dmgBonus","dmgType","rangeFt","flies","stunChance","chillTurns","rootTurns","pushFt","undeadDouble","dot","desc","sizeTiles","sizeLabel"];
function register(s,a,k){s.summonSerial=Math.max(0,Number(s.summonSerial)||0)+1;const r={uid:"summon_"+s.summonSerial,ownerId:a.ownerId,key:k,expiresAt:now(s)+rule(k)[1]*DAY};for(const f of fields)r[f]=a[f];list(s).push(r);a.persistentUid=r.uid;a.expiresAt=r.expiresAt;return r;}
function sync(s,allies){if(!s)return;for(const a of allies||[]){const r=list(s).find(x=>x.uid===a.persistentUid);if(r)r.hp=Math.min(r.maxHp,Math.max(0,a.hp));}return prune(s);}
function followers(s){prune(s);return list(s).filter(a=>available(s,a.ownerId)).map(a=>({id:a.uid,name:a.name,hp:a.hp,portraitSrc:a.artPath,fallbackSrc:a.artPath,isSummon:true}));}
function remaining(s,expires){const n=Math.max(0,Math.ceil(expires-now(s))),d=Math.floor(n/DAY),h=Math.floor(n%DAY/60);return d?d+"d "+h+"h":h?h+"h "+n%60+"m":n+"m";}
O.PersistentMagic={rules,rule,now,owner,available,formDays,form,shape,list,prune,capFor,capacity,register,sync,followers,remaining};
})(window);
