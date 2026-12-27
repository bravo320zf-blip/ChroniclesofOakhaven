// Run from the game root with node scripts/check_nortaria_society.cjs
const assert=require('node:assert/strict'),fs=require('node:fs');
global.window=global;
global.Image=class {};
for(const file of ['js/registry','data/maps/nortaria_world_graph','data/maps/settlements',
 'data/quests/core_quests','data/quests/expansion_frontier_quests','data/maps/terrain_profiles',
 'js/map_terrain','js/nortaria_layouts','data/maps/illustrated_districts','js/living_streets',
 'data/maps/market_layouts','js/settlement_markets','js/settlement_rooms','js/town_interiors',
 'data/classes/companion_profiles','data/maps/nortaria_society','js/nortaria_society','data/eighth_bell'])require('../'+file+'.js');
const O=global.OAKHAVEN,S=O.Society,I=O.Interiors,{houses,traits}=O.SocietyData;
const hero=()=>({worldTime:{day:1},level:1,gold:100,completedQuests:{},party:[]});
const companion=(personality,id)=>({id,name:'Ally '+id,hp:5,personality});
const story=O.EighthBell.map(p=>p.body).join(' ');
assert.equal(O.EighthBell.length,10);
assert.equal(S.towns.length,26);
assert.equal(houses.length,7);
assert.deepEqual(Object.keys(traits).sort(),[...O.CompanionProfiles.PERSONALITY_TRAITS].sort());
I.init({});
for(const h of houses){
  assert.ok(story.includes(h.leader)&&story.includes(h.name),h.leader);
  assert.ok(fs.existsSync(h.art));
  const adv=O.quests[h.quest];
  assert.ok(adv,h.quest);
  assert.ok(S.house(h.rival));
  for(let i=0;i<5;i++){
    O.getWorldTime=()=>({day:1+i*3});
    const id=h.home==='oakhaven_village'?'market':'poi_'+h.home+'_lot_0';
    assert.ok(I.enter(id));
    const n=I.npcs.find(n=>n.action.house===h.id);
    assert.ok(n,h.name);
    assert.ok(I.isWalkable(n.x,n.y));
    assert.ok(I.findPath(I.hero.x,I.hero.y,n.x,n.y).length>0,h.leader);
    assert.equal(I.npcs.filter(n=>n.action.shop).length,O.SettlementMarkets.roster(S.town(h.home)).length);
  }
  for(const choice of [0,1]){
    let s=hero(),leads=[];
    const commission=(where,option)=>S.commission(s,h,where,option,adv,id=>leads.push(id));
    assert.equal(commission('missing','accept'),undefined);
    assert.ok(commission(h.home,'accept'));
    assert.deepEqual(leads,[h.quest]);
    assert.equal(commission(h.home,choice),undefined);
    s.completedQuests[h.quest]='trophy';
    S.deed(s,h.home,'quest',adv);
    s=JSON.parse(JSON.stringify(s));
    assert.ok(commission(h.home,choice));
    assert.equal(commission(h.home,choice),undefined);
    assert.equal(s.gold,135);
    assert.equal(s.nortaria.standing[h.id],38);
    assert.equal(s.nortaria.standing[h.rival],-10);
    const dest=S.destination(s,h);
    assert.ok(S.relay(s,h.home,h));
    assert.equal(S.relay(s,h.home),undefined);
    assert.ok(S.relay(s,dest.id));
    assert.equal(s.gold,170);
    assert.equal(S.relay(s,dest.id),undefined);
  }
}
const sim=hero(),coverage=new Map(S.towns.map(t=>[t.id,new Set()]));
for(let cycle=0;cycle<50;cycle++){
  sim.worldTime.day=cycle*6+1;
  for(const e of S.news(sim)){
    coverage.get(e.loc.id).add(e.title);
    assert.ok(story.includes(e.loc.name.split(' (')[0].replace("'","’")));
    for(const choice of ['help','expert','exploit']){
      const s=hero();s.worldTime.day=sim.worldTime.day;
      assert.ok(!S.resolve(s,e,choice,'elsewhere',()=>true));
      assert.ok(!S.resolve(s,e,'expert',e.loc.id,()=>false));
      assert.ok(S.resolve(s,e,choice,e.loc.id,()=>true));
      const loaded=JSON.parse(JSON.stringify(s));
      assert.ok(!S.resolve(loaded,e,choice,e.loc.id,()=>true));
      assert.equal(S.market(loaded,e.loc.id).pct,choice==='exploit'?18:-12);
      loaded.worldTime.day+=6;
      assert.ok(!S.resolve(loaded,e,choice,e.loc.id,()=>true));
      assert.equal(S.market(loaded,e.loc.id).pct,0);
    }
  }
}
for(const [id,visited] of coverage)assert.equal(visited.size,10,id);
for(const [personality,t] of Object.entries(traits)){
  const s=hero(),c=companion(personality,'a');
  s.party=[c];
  assert.ok(S.talk(s,c,0));
  assert.ok(!S.talk(s,c,0));
  for(let i=0;i<t.count;i++)S.progress(s,t.kind,S.towns[i].id);
  assert.ok(S.talk(s,c,2));
  assert.ok(!S.talk(s,c,2));
  S.victory(s,()=>({maxHp:10}));
  assert.equal(c.hp,7);
}
const s=hero();
s.party=[companion('Mercenary',1),companion('Kindhearted',2),{...companion('Devout',3),townRun:true}];
assert.ok(S.service(s,'oakhaven'));
assert.ok(!S.service(s,'oakhaven'));
assert.equal(s.party[0].fellowship.trust,-4);
assert.equal(s.party[1].fellowship.trust,6);
assert.ok(!s.party[2].fellowship);
const key=S.pairs(s)[0].key;
assert.equal(s.nortaria.pairs[key],-7);
for(let i=0;i<17;i++)S.victory(s,()=>({maxHp:6}));
assert.equal(s.nortaria.pairs[key],10);
assert.equal(s.party[0].hp,6);
console.log('Passed 35 market visits, seven commissions with both endings, dispatches, 780 event outcomes, save reloads, eight companion stories and pair rapport.');
