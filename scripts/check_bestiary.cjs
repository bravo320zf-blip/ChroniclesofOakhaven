// Run from the game root: node scripts/check_bestiary.cjs
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,"..");
global.window=global;
global.Image=class {};
const html=fs.readFileSync(path.join(root,"chronicles_of_oakhaven_the_gamebook_rpg.html"),"utf8");
for (const [,src] of html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"><\/script>/g)) {
  if (src==="js/registry.js" || src==="js/persistent_magic.js" ||
      /^data\/(items|spells|abilities|classes|subclasses|races|quests|skills|recipes|npcs)\//.test(src) ||
      /^data\/maps\/(summon_bestiary|monster_sizes|nortaria_world_graph|settlements|world_expansion|world_map|massive_wilderness|outskirts_encounters|quest_entrances)\.js$/.test(src)) {
    require(path.join(root,src));
  }
}
const O=window.OAKHAVEN,B=O.Bestiary;
assert.ok(B,"Bestiary loaded before content");
assert.equal(Object.keys(B.summons).length,13);
assert.equal(Object.keys(B.customSummons).length,18);
assert.ok(Object.keys(B.enemies).length>=868);
assert.equal(Object.keys(B.ambushes).length,35);
const groups={
  spells:O.spells,
  abilities:O.abilities,
  subclasses:O.subclasses.flatMap(sc=>sc.abilities||[]),
  classes:O.classes.map(c=>c.signatureAbility),
  equipment:Object.values(O.items).map(it=>it.activeAbility)
};
let total=0;
for(const [group,rows] of Object.entries(groups)){
  let count=0;
  for(const ab of rows.filter(Boolean)){
    const key=B.keyFor(ab);
    if(!key)continue;
    const p=B.resolve(ab,{kind:group==="spells"?"spell":"ability",level:5,stats:{arcana:9,spirit:9},bonuses:{summonHpBonus:2,summonDmgBonus:1}});
    assert.ok(p,group+": "+ab.name+" missing "+key);
    for(const stat of ["hp","ac","speed","atk","dmgBonus","rangeFt"])assert.ok(Number.isFinite(p[stat]),ab.name+": "+stat);
    assert.ok(p.dmgDice && p.name && p.artPath,ab.name);
    assert.match(B.previewHtml(ab),/oh-ui-summon-card/);
    count++;
  }
  console.log(group+": "+count+" summon references");
  total+=count;
}
assert.ok(total>=90,"Expected all existing summon references");
assert.equal(B.previewHtml({name:"Non summon"}),"");
const wolf=B.resolve({summonKey:"wolf",dmgStat:"spirit"},{stats:{spirit:9},bonuses:{summonHpBonus:10,summonDmgBonus:2}});
assert.equal(wolf.hp,B.summons.wolf.hp+10);
assert.equal(wolf.dmgBonus,B.summons.wolf.dmgBonus+5);
assert.equal(B.resolve({summonKey:"wolf"},{kind:"spell",stats:{arcana:9}}).dmgBonus,B.summons.wolf.dmgBonus);
for(const [key,raw] of Object.entries(B.customSummons)){
  assert.equal(B.keyFor({summon:raw}),key,"Existing save keys remain valid");
  const p=B.getSummon(key,5);
  assert.equal(p.hp,Math.max(18,(raw.dmg||6)*4));
  assert.equal(p.atk,6);
}
function walk(dir){
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]);
}
let enemyRefs=0;
for(const file of [...walk(path.join(root,"data/quests")),...walk(path.join(root,"data/maps")),path.join(root,"js/engine.js")].filter(x=>x.endsWith(".js")&&!x.endsWith("summon_bestiary.js"))){
  const text=fs.readFileSync(file,"utf8");
  for(const [,key] of text.matchAll(/Bestiary\.getEnemy\("([^"]+)"\)/g)){
    const p=B.getEnemy(key);
    assert.ok(p.name,file+": "+key);
    const copy=B.getEnemy(key);
    copy.name="modified";
    assert.notEqual(B.getEnemy(key).name,"modified");
    for(const stat of ["resist","vuln","abilities"]){
      if(Array.isArray(copy[stat])){
        copy[stat].push("mutation");
        assert.ok(!B.getEnemy(key)[stat].includes("mutation"));
      }
    }
    enemyRefs++;
  }
}
assert.ok(enemyRefs>=868,"Expected migrated encounters");
console.log("Bestiary: "+Object.keys(B.enemies).length+" enemy profiles, "+enemyRefs+" encounter references and "+total+" summon references.");
