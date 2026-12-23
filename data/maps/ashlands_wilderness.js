/* Ashlands wilderness: 12 maps, art-directed local routes, landmarks and emitters. */
(function(g){"use strict";
const O=g.OAKHAVEN ||= {},raw=[
  [
    "cinder_gorge",
    "Cinder Gorge",
    "nw:w:6",
    "ne:e:3",
    "nw:e:ne:w:6 nw:s:sw:n:8 sw:e:se:w:6",
    [
      [
        "nw",
        "Shattered Span",
        "0,6 3,6 5,5 7,4 9,3 11,4 14,5 17,6;4,6 5,8 7,9 8,11;6,5 7,6 8,6",
        "8,6",
        "Broken Chain Cache",
        "A chain anchor beside the ruined span hides a blackened courier case.",
        "79,2 75,16 74,25 68,30;66,45 60,63 58,75 65,94",
        "24,23 59,71 72,24"
      ],
      [
        "ne",
        "Magmafall Viaduct",
        "0,6 4,6 7,6 10,5 13,3 17,3;6,6 6,8 8,9 9,10",
        "8,9",
        "Old Mason's Mark",
        "An inscription survives beside the stair landing.",
        "43,0 47,12 49,22 48,34;62,48 63,62 72,76 77,100",
        "48,28 58,19 25,38"
      ],
      [
        "sw",
        "Charred Caravan",
        "8,0 8,2 6,4 5,6 6,8 8,10 8,11;6,8 9,9 12,7 15,6 17,6;5,6 6,6 7,7",
        "7,7",
        "Charred Caravan Ledger",
        "A broken wagon rests on the ash road.",
        "5,12 8,33 5,49 15,74 30,97;98,74 86,81 71,99",
        "20,28 14,78"
      ],
      [
        "se",
        "Forsaken Watchring",
        "0,6 4,6 7,6 9,4 11,3 13,4 14,6 14,9 14,11;6,6 6,4 6,2",
        "14,6",
        "Watchring Offerings",
        "A ring of ancient braziers overlooks the chasm.",
        "2,69 17,76 26,86 42,82 57,94 66,100",
        "18,76 64,88"
      ]
    ]
  ],
  [
    "ember_oasis",
    "Ember Oasis",
    "nw:w:6",
    "ne:e:5",
    "nw:e:ne:w:5 nw:s:sw:n:9 ne:s:se:n:9",
    [
      [
        "nw",
        "Smoldering Cavemouth",
        "0,6 4,6 7,5 9,4;5,6 6,8 8,9 9,11;8,9 10,10 12,10 14,10 14,7 14,5 15,5 17,5",
        "9,4",
        "Cave of the Ash Moths",
        "Warm air escapes a dark fissure above the old road.",
        "",
        "51,24 16,75",
        "50,18",
        "22,34 73,19 55,64"
      ],
      [
        "ne",
        "Ruined Thermal Baths",
        "0,5 4,5 6,6 8,5 10,4 12,4 14,5 17,5;6,6 7,7 8,9 9,11;14,5 14,8 14,11",
        "8,5",
        "Thermal Bath Relics",
        "Ancient arches surround clear mineral springs.",
        "",
        "52,22 36,33 60,48",
        "",
        "22,34 72,18 55,64",
        "46,17 57,17 60,26 53,32 48,29;33,29 40,29 43,39 38,42 32,38;53,42 64,43 65,53 59,57 53,54;59,25 65,25 66,31 60,33"
      ],
      [
        "sw",
        "Emberleaf Shrine",
        "9,0 9,3 11,4 14,4 14,7 14,11;9,3 8,5 7,7 8,9 10,11;7,7 6,7 6,6",
        "6,7",
        "Emberleaf Wayshrine",
        "A stone basin beneath scarlet leaves holds a faint blessing.",
        "",
        "18,46 42,54",
        "27,42",
        "26,43 37,43 72,18 56,62",
        "30,56 34,56 36,60 34,65 30,64 29,60"
      ],
      [
        "se",
        "Steaming Hidden Spring",
        "9,0 9,3 9,4 13,4 15,6 14,9 11,9 8,8 6,7 4,6 0,6;6,7 7,7",
        "7,7",
        "Hidden Mineral Spring",
        "A hot spring gleams beneath the crimson canopy.",
        "",
        "73,42 69,70 42,47",
        "",
        "22,34 72,18 55,64 83,49",
        "40,47 48,45 55,43 60,41 68,40 75,46 79,55 77,65 72,76 67,78 62,72 60,59 54,56 47,54 40,54"
      ]
    ]
  ],
  [
    "caldera",
    "Obsidian Caldera",
    "nw:w:6",
    "se:e:6",
    "nw:e:ne:w:6 nw:s:sw:n:8 ne:s:se:n:9 sw:e:se:w:6",
    [
      [
        "nw",
        "Sulfur Fumaroles",
        "0,6 3,6 5,5 7,4 9,3 11,4 14,5 17,6;4,6 5,8 7,9 8,11;6,5 6,6",
        "6,6",
        "Sulfur Vent Samples",
        "Mineral crusts surround bubbling vents.",
        "39,20 41,40 44,52;63,18 60,36 57,49",
        "49,49 56,52 67,73 24,22"
      ],
      [
        "ne",
        "Obsidian Spine",
        "0,6 4,6 6,5 9,4 11,2 11,0;6,5 6,7 7,8 9,10 9,11",
        "6,5",
        "Obsidian Survey Marker",
        "A survey marker stands near a black crystal.",
        "73,0 78,23 88,34 87,66 73,95;66,55 58,67 47,78",
        "62,53 74,37"
      ],
      [
        "sw",
        "Fallen Titan Overlook",
        "8,0 8,2 10,4 12,5 14,6 17,6",
        "10,4",
        "Fallen Titan's Relic",
        "A colossal statue is marooned in molten rock.",
        "63,0 69,17 76,27 85,36;86,58 79,74 62,83 43,90 19,74 11,54;1,50 13,34 28,28 40,37",
        "38,43 52,68"
      ],
      [
        "se",
        "Four-Fire Sanctuary",
        "0,6 3,6 5,5 6,4 7,3 9,3 11,3 12,4 14,5 17,6;9,0 9,2 9,3;6,4 7,5 8,6 9,6;12,4 11,5 10,6 9,6",
        "9,6",
        "Sanctuary of Four Flames",
        "Four braziers burn within a volcanic stone ring.",
        "60,0 55,9 43,17;0,30 11,38;12,56 12,68 27,76 37,72;66,48 68,65 79,78 86,81 70,87 56,98",
        "48,60 53,60 49,71 53,71",
        "",
        "",
        "",
        "47,61 53,61 47,71 53,71"
      ]
    ]
  ]
],root="images/battlemaps/massive/ashlands/";
const dirs={n:"north",s:"south",e:"east",w:"west"},opp={north:"south",south:"north",east:"west",west:"east"};
const pts=s=>s?s.split(" ").map(v=>v.split(",").map(Number)):[];
const paths=s=>s?s.split(";").map(pts):[];
const tile=([x,y])=>[(x+.5)*1200/18,(y+.5)*800/12],pct=([x,y])=>[x*12,y*8],norm=([x,y])=>[x/100,y/100];
const file=(key,q)=>"al_"+key+"_"+q+".webp";
for(const [key,name,entry,exit,links,quads] of raw)for(const [q,n,route,pos,title,intro,lava,steam,bats,trees,water] of quads){
 if(O.MapTerrainData){
 const k=file(key,q);
 O.MapTerrainData.profiles[k]={strictWalk:true,walkPaths:paths(route).map(r=>({points:r.map(tile),radius:51})),lavaPaths:paths(lava).map(r=>r.map(pct))};
 O.MapTerrainData.waterFlow[k]=water?{mode:"still",surface:paths(water).map(r=>r.map(pct))}:{mode:"dry"};
 }
}
O.AshlandsWilderness={raw,build(spot,ex){return raw.map(([key,name,entry,exit,links,records])=>{
 const id=q=>"mw_al_"+key+"_"+q,quads={};
 for(const [q,n,route,pos,title,intro,lava,steam,bats,trees,water,lights] of records){
 const [x,y]=pos.split(",").map(Number),heal=!!water||!!lights;
 quads[q]={id:id(q),name:name+" • "+n,img:root+file(key,q),spawn:{x,y},exitSpots:{},exits:{},poi:{id:"poi_al_"+key+"_"+q,x,y,title,icon:"🌋",intro,passText:"Your careful search uncovers a preserved traveler cache.",failText:"The heat forces you back, but a few old coins survive.",skill:heal?"Survival":"Perception",stat:heal?"spirit":"luck",dc:11,altLabel:"Search from the safe path",gold:30,xp:35,item:heal?"health_potion":"mana_elixir",healPct:heal ? .3 : 0,mpPct:heal ? .2 : 0},
 fx:{effects:["embers","dust","ashlands",...(lights?["torches"]:[])],tint:"#f97316",steamPts:pts(steam).map(norm),batPts:pts(bats).map(norm),treePts:pts(trees).map(norm),lightPts:pts(lights).map(norm),lavaPts:paths(lava).map(r=>norm(r[Math.floor(r.length/2)]))}};
 }
 function add(q,d,center,target,role){const dir=dirs[d];quads[q].exitSpots[dir]=spot(dir,+center);quads[q].exits[dir]=ex(target?id(target):null,target?quads[target].name:role==="entryA"?"Back to Road":"Road Onward",opp[dir],target?{}:{external:true,role});}
 for(const link of links.split(" ")){const [a,ad,b,bd,c]=link.split(":");add(a,ad,c,b);add(b,bd,c,a);}
 const A=entry.split(":"),B=exit.split(":");add(...A,null,"entryA");add(...B,null,"exitB");
 // Inward spawn follows the curving approach, not a straight projection off the seam.
 const spawnOverrides={cinder_gorge:{nw:{south:[7,9]}},ember_oasis:{nw:{south:[8,9]},ne:{south:[8,9]}},caldera:{nw:{south:[7,9]}}};
 for(const [q,dirs] of Object.entries(spawnOverrides[key]||{}))for(const [dir,[x,y]] of Object.entries(dirs))quads[q].exitSpots[dir].spawn={x,y};
 return {id:"al_"+key,name,biome:"ashlands",legacyEncounterBiome:"ruins",fxTheme:"volcano",icon:"🌋",entryA:{quadId:id(A[0]),dir:dirs[A[1]]},exitB:{quadId:id(B[0]),dir:dirs[B[1]]},quads};
});}};
})(window);
