const assert=require('node:assert/strict');
const fs=require('node:fs');
global.window=global;
global.Image=class {};
global.OAKHAVEN={shops:{},items:{}};
for(const file of ['data/maps/nortaria_world_graph','data/maps/settlements','data/maps/terrain_profiles',
  'js/map_terrain','js/nortaria_layouts','data/maps/illustrated_districts','js/living_streets',
  'data/maps/market_layouts','js/settlement_markets','js/settlement_rooms','js/town_interiors'])require('../'+file+'.js');
const O=global.OAKHAVEN,I=O.Interiors,M=O.SettlementMarkets;
I.init({});
const images=new Set(fs.readdirSync('images/battlemaps/Markets'));
const used=new Set();
let seed=42;
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const ctx=new Proxy({measureText:s=>({width:s.length*6})},{
  get:(o,k)=>o[k]||(()=>({addColorStop(){}}))
});
let day=1;
O.getWorldTime=()=>({day});
assert(I.enter('market'));
const original=I.def;
const portraits=new Set();
for(const loc of O.NORTARIA_WORLD_GRAPH.locations.filter(l=>/city|town|village/.test(l.type))){
  const id=loc.id==='oakhaven_village'?'market':'poi_'+loc.id+'_lot_0';
  assert(I.enter(id),id);
  assert.equal(I.def.marketLocation.id,loc.id);
  assert.deepEqual(I.npcs.map(n=>n.action.shop),M.roster(loc));
  for(const n of I.npcs){
    const key=n.action.shop;
    assert.match(n.tokenImg,new RegExp('^images/tokens/merchants/'+key+'_[1-9]\\.png$'));
    assert(fs.existsSync(n.tokenImg),n.tokenImg);
    assert.equal('images/tokens/'+M.shop({},loc,key,4).token,n.tokenImg);
    portraits.add(n.tokenImg);
  }
  if(loc.id!=='oakhaven_village'){
    const sellers=I.npcs;
    for(const index of [5,7]){
      assert(I.enter('poi_'+loc.id+'_lot_'+index));
      const seller=I.npcs[0];
      assert.equal(seller.tokenImg,sellers.find(n=>n.action.shop===seller.action.shop).tokenImg);
    }
    I.enter(id);
  }
  if(!O.MarketLayouts.sets[loc.biome]?.[loc.type.endsWith('city')?'city':'village_town'])
    assert.equal(I.def.bgImg,'images/interiors/town_market.jpg');
}
assert.equal(portraits.size,81);
for(const biome in O.MarketLayouts.sets)for(const size in O.MarketLayouts.sets[biome]){
  const loc={id:'test',biome,type:size==='city'?'city':'town'};
  const room=M.room(original,loc);
  for(day=1;day<=13;day+=3){
    const def=I.def=M.visit(room,day);
    const file=def.bgImg.split('/').pop();
    assert(images.has(file)&&!used.has(file),file);
    used.add(file);
    const {x,y}=def.spawn;
    assert(I.isWalkable(x,y)&&I.isExit(x,y+1));
    const patrols=new Set();
    for(const n of def.npcs){
      for(const p of n.waypoints){
        const tile=p.x+','+p.y;
        assert(!patrols.has(tile),file+' duplicate patrol '+tile);
        patrols.add(tile);
      }
      const [a,b]=n.waypoints;
      assert(n.speed>0&&I.findPath(x,y,a.x,a.y).length&&I.findPath(a.x,a.y,b.x,b.y).length===1,file);
      assert(fs.existsSync(n.tokenImg),n.tokenImg);
    }
    // The expanded sets reserve one distinct browsing spot per stall.
    if(['ashlands','frostbound_marches','mystic_reach'].includes(biome) ||
       (biome==='sylvan_canopy' && size==='city')){
      const stops=def.wanderers[0].stops.map(p=>p.x+','+p.y);
      assert.equal(new Set(stops).size,def.npcs.length,file);
      assert(stops.every(tile=>!patrols.has(tile)),file);
      def.grid.forEach((row,j)=>[...row].forEach((cell,i)=>{
        if(cell==='.' && (i!==x || j!==y))assert(I.findPath(x,y,i,j).length,file);
      }));
    }
    for(const w of def.wanderers)for(const p of w.stops){
      assert(I.findPath(x,y,p.x,p.y).length,file);
      assert(def.npcs[p.seller].waypoints.every(q=>Math.hypot(q.x-p.x,q.y-p.y)<=2),file);
    }
    // Exercise actual actor initialization and updates, including future city locations.
    const visit=M.visit;
    M.visit=()=>def;
    I.enter('market',{spawnPos:{x:0,y:0}});
    M.visit=visit;
    assert.equal(I.hero.x,x);
    const actors=[...I.npcs,...I.wanderers],moved=new Set(),spoke=new Set();
    const start=performance.now();
    for(let step=1;step<=1600;step++){
      const ts=start+100*step;
      I.updateActors(ts);
      for(const actor of actors){
        if(actor.isMoving)moved.add(actor);
        if(actor.replyAt<=ts&&actor.speechUntil>ts)spoke.add(actor);
        assert(I.isWalkable(Math.round(actor.x),Math.round(actor.y)),file);
      }
      if(step===35)I.render(ctx,1080,720,ts);
    }
    assert.equal(moved.size,actors.length,file);
    assert.equal(spoke.size,I.npcs.length,file);
    let selected;
    I.hooks.onInteract=n=>{selected=n};
    for(const n of I.npcs){
      const a=I.findApproachTileForNpc(n);
      for(const {dx,dy} of I.findPath(I.hero.x,I.hero.y,a.x,a.y)){
        assert(I.moveHero(dx,dy),file);
      }
      assert.equal(selected,undefined);
      I.handleClick((n.x+.5)*60,(n.y+.5)*60,{left:0,top:0,width:1080,height:720});
      assert.equal(selected?.id,n.id,file);
      selected=undefined;
    }
    for(const {dx,dy} of I.findPath(I.hero.x,I.hero.y,x,y))assert(I.moveHero(dx,dy),file);
    assert.equal(I.moveHero(-1,0),false,file);
    assert(I.moveHero(0,1),file);
    assert(!I.active,file);
  }
}
assert.deepEqual(used,images);
assert.equal(used.size,80);
console.log('PASS: 80 maps, entrances, fallback, patrols, conversations, shopper routes, movement, seller clicks and exits');
