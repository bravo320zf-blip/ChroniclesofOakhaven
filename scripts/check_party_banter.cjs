// Run with node scripts/check_party_banter.cjs. No live game or saves needed.
const assert = require("node:assert/strict");
global.window = global;
global.Image = class {};
let now = 0;
Date.now = () => now;
global.performance = {now: () => now};
const nodes = {};
global.document = {
  getElementById: id => nodes[id],
  createElement: tag => ({
    tag, children: [], style: {},
    appendChild(child) { this.children.push(child); }
  }),
  body: {appendChild(el) { nodes[el.id] = el; }}
};
global.setTimeout = () => 1;
require("../js/registry.js");
require("../data/maps/nortaria_world_graph.js");
require("../data/maps/nortaria_society.js");
require("../js/nortaria_society.js");
require("../js/fellowship_scenes.js");
const scenes = OAKHAVEN.FellowshipScenes;
const party = [
  {id:"v", name:"Vesper Crowwatch", personality:"Scholarly", hp:10},
  {id:"y", name:"Yara", personality:"Restless", hp:10}
];
const ctx = {state:{party},isSafe:false};
const followers = [
  {id:"wraith", isSummon:true, rx:4, ry:2},
  {id:"y", rx:3, ry:2, vx:20, vy:7},
  {id:"v", rx:1, ry:4, vx:22, vy:8}
];
let bubble;
const map = OAKHAVEN.Interiors = {active:true,def:{},drawSpeechBubble(...args){bubble=args;}};
function at(t) {
  bubble=null;
  scenes.drawBanter({},followers,60,60,now+t,map.active?18:24);
  return bubble;
}
now=120001;
assert.equal(scenes.maybeTriggerOnStep(ctx),false);
assert.equal(nodes["fellowship-hud-bar"],undefined);
assert.deepEqual(at(0).slice(1,3),[1,4]);
assert.match(bubble[6],/old survey/);
assert.equal(bubble[7],"party");
followers[2].rx=2.4;
assert.equal(at(500)[1],2.4);
assert.equal(at(5100)[1],3);
assert.match(bubble[6],/old road/);
followers[1].downed=true;
assert.equal(at(5300),null);
followers[1].downed=false;
assert.equal(at(10000),null);
map.active=false;
now+=245000;
scenes.maybeTriggerOnStep(ctx);
followers[2].speech="Existing clue";
followers[2].speechUntil=now+1000;
assert.equal(at(0),null);
assert.deepEqual(at(1200).slice(1,3),[22,8]);
assert.equal(bubble[8],24);
map.active=true;
assert.equal(at(1300),null);
now+=245000;
scenes.maybeTriggerOnStep(ctx);
const card=nodes["fellowship-hud-bar"].children[0];
assert.deepEqual(card.children[1].children[2].children.map(b=>b.textContent),["Agree","Disagree","Stay silent"]);
console.log("Party banter, moving speakers, clues, map changes and interactive responses passed");
