// Positions use the same 18 x 12 space as pathfinding. Building art and input share a transform.
(() => {
  const root = "images/interiors/streets/";
  const people = ["Tomas","Anya","Kit","Flint","Orsen","Jori","May","Reed"];
  const lines = {
    market:["How much for the lot?", "I'll take two.", "Fresh today?"],
    forge:["Is my order ready?", "Mind the sparks!", "A hinge for the gate, please."],
    temple:["Light one for the lost.", "Peace to you.", "Quiet, please."],
    stash:["Count it twice.", "Keep the receipt.", "A deposit, please."],
    guild:["Any work by the river?", "Who's leading the patrol?", "Just signed on."],
    tavern:["One more round?", "Smells like stew!", "A seat by the fire."],
    street:["Bread, still warm!", "Apples for the inn.", "Post for the guild!", "Back before sundown.", "Safe travels.", "Market's open!", "Flowers for the shrine.", "Which way to the inn?"]
  };
  function seed(id) {
    let n = 17;
    for (const ch of id) n = Math.imul(n,31) + ch.charCodeAt(0) >>> 0;
    return n;
  }

  function crowd(id, service, count, stops) {
    return Array.from({length:count}, (_,i) => {
      const actor = (seed(id) + i * 3) % 8;
      const chatter = lines[service] || lines.street;
      return {name:people[actor], pedestrian:true, tokenImg:root+"people_"+actor+".webp",
        stops:stops.map((_,j)=>stops[(i+(i%2 ? -j : j)+stops.length)%stops.length]),
        barks:service === "street" ? [chatter[actor]] : chatter};
    });
  }
  function customers(id,type) {
    const visits = [{x:5,y:4},{x:12,y:7},{x:10,y:4},{x:4,y:6},{x:13,y:5},{x:7,y:8}];
    return crowd(id,type,type==="market" || type==="tavern" ? 5 : 3, visits);
  }
  // Place a pair of lots per quadrant, staggered around the lanes. Extend into closed ends.
  function arrange(node, street) {
    let n = seed(node.id);
    const rand = () => ((n = (Math.imul(1664525,n)+1013904223)>>>0)/4294967296);
    const e = node.exits;
    const slots = [];
    for (const top of [true,false]) {
      const open = top ? e.north : e.south;
      const xs = open ? [2,6,11,15] : rand()<.5 ? [2,6,10,15] : [2,7,11,15];
      const high = rand()<.5;
      xs.forEach((x,i)=>{
        const wing = i===0 ? !e.west : i===3 && !e.east;
        const inset = wing || (i%2===0)===high;
        const y = top ? (inset ? 4:3) : (inset ? 7:8);
        slots.push({x,y,top,cx:x+.5+(rand()-.5)*.54, width:3.35+rand()*.55,
          flip:rand()<.5});
      });
    }
    if (!e.west || !e.east) {
      const left = !e.west;
      const side = slots[(left ? 0:3)+(rand()<.5 ? 0:4)];
      side.y = side.top ? 5:6;
      side.cx = left ? 2.42:15.58;
    }
    for (let i=7;i>0;i--) {
      const j = Math.floor(rand()*(i+1));
      [slots[i],slots[j]] = [slots[j],slots[i]];
    }
    // Riverwood: keep the mill and bridge visible, step the shops back from the stream.
    if (node.id === "poi_riverwood") {
      const banks = [
        [7,6,7.15,3.26], [15,7,15.94,3.38], [12,4,12.36,3.48], [7,3,7.05,3.04],
        [4,6,4,2.96], [11,8,11.67,3.25], [16,3,16.03,3.09], [3,5,3.9,3.38]
      ];
      banks.forEach(([x,y,cx,width],i)=>Object.assign(slots[i],{x,y,cx,width,top:y<6}));
    }
    const grid = street.grid.map(r=>r.split(""));
    // Keep entrances and outer lanes clear while letting pedestrians wind between the houses.
    slots.forEach(s=>{
      if (s.top) for(let y=s.y;y<=4;y++) grid[y][s.x]=".";
      else for(let y=7;y<=s.y;y++) grid[y][s.x]=".";
    });
    const treeX = node.id === "poi_riverwood" ? 6 : rand() < .5 ? 5 : 12;
    street.tree = {x:treeX, y:5, src:root+node.biome+"_11.webp"};
    grid[5][treeX]="#";
    // Keep foot traffic on the clear side of each facade.
    for(const s of slots){
      if(s.top && s.y>=4 || !s.top && s.y<=7) {
        const row=s.top ? s.y-1 : s.y+1;
        for(let x=s.x-1;x<=s.x+1;x++) if(x!==8 && x!==9) grid[row][x]="#";
      }
    }
    for(const s of slots)grid[s.y][s.x]=".";
    street.grid = grid.map(row=>row.join(""));
    street.street = true;
    street.wanderers = crowd(node.id,"street",node.city ? 8:6,
      slots.map(s=>({x:s.x,y:s.y})));
    return slots;
  }
  const masks = new WeakMap();
  function contains(img,u,v) {
    if (!(u>=0 && u<1 && v>=0 && v<1)) return false;
    if (!img?._ready) return false;
    let mask = masks.get(img);
    if (!mask) {
      const c=document.createElement("canvas");
      c.width=c.height=128;
      const g=c.getContext("2d");
      g.drawImage(img,0,0,128,128);
      try {
        mask=g.getImageData(0,0,128,128).data;
      } catch {
        // Some file:// browsers prohibit reading local pixels. Keep the doors usable.
        mask=new Uint8Array(128*128*4).fill(255);
      }
      masks.set(img,mask);
    }
    return mask[4*(Math.floor(v*128)*128+Math.floor(u*128))+3]>65;
  }
  function hit(npc,img,x,y) {
    const b=npc.lot;
    const u=(x-b.cx)/b.w+.5;
    const v=(y-b.bottom)/b.h+1;
    // The aisle between the tents belongs to the market too.
    if(npc.kind==="market" && Math.hypot(u-.5,v-.52)<.26) return true;
    return contains(img,b.flip?1-u:u,v);
  }
  function sprite(ctx,img,b,cw,ch,glow) {
    if (!img?._ready) return;
    ctx.save();
    ctx.translate(b.cx*cw,b.bottom*ch);
    if (b.flip) ctx.scale(-1,1);
    const w=b.w*cw,h=b.h*ch;
    ctx.shadowColor="rgba(33,17,6,.72)";
    ctx.shadowBlur=cw*.18;
    ctx.shadowOffsetY=ch*.09;
    if (glow) {
      ctx.shadowOffsetY=0;
      ctx.shadowColor="#ffcb44";
      ctx.shadowBlur=Math.max(8,cw*.25);
      ctx.drawImage(img,-w/2,-h,w,h);
      ctx.shadowColor="#fff5ad";
      ctx.shadowBlur=Math.max(4,cw*.09);
    }
    ctx.drawImage(img,-w/2,-h,w,h);
    ctx.restore();
  }
  function walker(ctx,img,w,cw,ch,ts) {
    if (!img?._ready) return;
    const h=ch*1.02, width=h*img.naturalWidth/img.naturalHeight;
    const step=w.isMoving ? Math.sin(ts*.013+w.stopIdx):0;
    ctx.save();
    ctx.translate((w.x+.5)*cw,(w.y+.86)*ch);
    ctx.fillStyle="#25150963";
    ctx.beginPath();ctx.ellipse(0,0,cw*.31,ch*.095,0,0,Math.PI*2);ctx.fill();
    if(w.left)ctx.scale(-1,1);
    ctx.translate(0,-Math.abs(step)*ch*.045);
    ctx.rotate(step*.039);
    ctx.drawImage(img,-width/2,-h,width,h);
    ctx.restore();
  }
  function walk(map,w,ts,dt) {
    w.isMoving=false;
    if (ts<w.pauseUntil) return;
    if (!w.steps?.length) {
      const dest=w.stops[w.stopIdx++ % w.stops.length];
      w.steps=map.findPath(Math.round(w.x),Math.round(w.y),dest.x,dest.y);
      w.next=null;
      if (!w.steps.length) return;
    }
    if (!w.next) {
      const step=w.steps[0];
      w.next={x:Math.round(w.x)+step.dx,y:Math.round(w.y)+step.dy};
      if(step.dx)w.left=step.dx<0;
    }
    const dx=w.next.x-w.x,dy=w.next.y-w.y;
    const dist=Math.hypot(dx,dy);
    w.isMoving=true;
    if(dist>w.speed*dt){
      w.x+=dx/dist*w.speed*dt;
      w.y+=dy/dist*w.speed*dt;
      return;
    }
    Object.assign(w,w.next);
    w.steps.shift(); w.next=null;
    if(!w.steps.length){
      w.pauseUntil=ts+1700+Math.random()*3200;
      if(Math.random()<.32 && ts>map.nextChatter && ts>w.speechUntil){
        w.speech=w.barks[Math.floor(Math.random()*w.barks.length)];
        w.speechUntil=ts+2200;map.nextChatter=ts+3800;
      }
    }
  }
  // Sample the painted terrain once. Keep ripples on contiguous water and gusts in foliage.
  const terrain = new WeakMap();
  function sample(img) {
    const patches=[];
    terrain.set(img,patches);
    const c=document.createElement("canvas");
    c.width=240;c.height=160;
    const g=c.getContext("2d");
    g.drawImage(img,0,0,240,160);
    let px;
    try { px=g.getImageData(0,0,240,160).data; } catch { return patches; }
    const water=i=>px[i+2]>px[i]+19 && px[i+1]>px[i]+11 && px[i+2]>65;
    for(let y=2;y<158;y+=2) for(let x=2;x<238;x+=2) {
      const i=4*(y*240+x);
      const river=water(i)&&water(i+960)&&water(i-960);
      const green=px[i+1]>px[i]+4 && px[i+1]>px[i+2]+36;
      const phase=(i*0.618033989)%1;
      if(river || (green && phase<.19)) patches.push({x,y,river,p:i%71});
    }
    return patches;
  }
  function weather(ctx,img,ts,w,h) {
    const t=ts/1000;
    ctx.save();
    ctx.scale(w/240,h/160);
    for(const {x,y,river,p} of terrain.get(img)||sample(img)){
      const a=(t*.58+p*.163)%1;
      if(river){
        ctx.globalAlpha=.64*Math.sin(a*Math.PI);
        ctx.strokeStyle="#d1faff";
        ctx.lineWidth=.17;
        const v=y+3*a-1.5;
        ctx.beginPath();ctx.moveTo(x-.9,v);
        ctx.quadraticCurveTo(x,v+.5,x+.9,v+.18*Math.sin(t*6+p));ctx.stroke();
      }else{
        const gust=Math.sin(t*2.2-x*.08+p*.02);
        ctx.globalAlpha=.44+.28*gust;
        ctx.fillStyle=p%3 ? "#c0c854":"#4a681e";
        ctx.beginPath();ctx.ellipse(x+gust*.54,y+.23*Math.sin(t*4+p),.47,.2,p+gust*.64,0,Math.PI*2);ctx.fill();
      }
    }
    ctx.restore();
  }
  function driftingLeaves(ctx,tree,cw,ch,ts) {
    const t=ts/1000;
    ctx.save();
    ctx.translate((tree.x+.5)*cw,(tree.y-1.28)*ch);
    ctx.scale(cw,ch);
    for(let i=0;i<14;i++) {
      const phase=(t*.22+i*.618)%1;
      const angle=t*3+i*11;
      const x=.68*Math.sin(i*29)+phase*1.12+.19*Math.sin(angle);
      const y=phase*2.14+.07*Math.cos(angle);
      ctx.globalAlpha=.88*Math.sin(phase*Math.PI);
      ctx.fillStyle=tree.src.includes("frostbound") ? "#fffdfa" : ["#dfb656","#9cac51","#759637"][i%3];
      ctx.beginPath();
      ctx.ellipse(x,y,.049,.019,angle,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  }
  function birds(ctx,ts,w,h) {
    const t=ts/1000;
    const x=t%17*23-24;
    if(x>265)return;
    ctx.save();
    ctx.scale(w/240,h/160);
    for(let i=0;i<4;i++){
      const y=44+Math.sin(t*.52)*24+i*3.5;
      const u=x-(i%3)*5;
      const wing=1.35*Math.sin(t*12+i*2)-.4;
      for(const shade of [true,false]){
        ctx.fillStyle=shade?"#271a113a":"#302924";
        const v=y+(shade?11:0);
        const a=u+(shade?4:0);
        ctx.beginPath();ctx.moveTo(a-2,v+wing);
        ctx.quadraticCurveTo(a-1,v-1,a,v);
        ctx.quadraticCurveTo(a+1,v-1,a+2,v+wing);
        ctx.lineTo(a,v+.68);ctx.fill();
      }
    }
    ctx.restore();
  }
  // Oakhaven's original painted buildings stay in the background layer.
  const oakOutlines = {
    tavern:"M74 137L87 117 86 105 109 94 109 75 118 75 118 90 193 46 193 59 231 92 231 119 147 177 103 159Z",
    stash:"M261 103L282 72 322 84 321 103 332 114 319 141 260 129Z",
    guild:"M49 235L118 187 131 207 176 234 176 261 131 282 105 268 78 285 55 270Z",
    forge:"M197 311L265 254 281 280 289 280 289 268 296 268 296 288 323 295 319 336 278 352 238 345 197 329Z",
    temple:"M423 316L428 261 446 246 455 251 469 233 485 252 488 270 506 292 506 325 468 339Z",
    square:"M229 185Q218 149 260 143Q308 148 293 190L296 210 245 218 232 211Z",
    market:"M336 187L334 164 371 143 384 157 405 147 432 166 433 214 423 242 374 270 337 260 352 216Z",
    outskirts:"M350 60L369 43 389 67 373 83Z"
  };
  function oakGlow(ctx,id,w,h) {
    ctx.save();
    ctx.scale(w/525,h/392);
    ctx.shadowBlur=w*.012;
    ctx.shadowColor="#ffc339";
    ctx.strokeStyle="#ffeb91";
    ctx.lineJoin="round";
    const outline=new Path2D(oakOutlines[id]);
    ctx.stroke(outline);ctx.stroke(outline);
    ctx.restore();
  }
  // Footpaths in the original village, measured in the same coordinates as the outlines.
  const villagePaths = [
    [[108,324],[171,278],[201,246],[215,203],[182,170]],
    [[24,195],[141,191],[200,199],[226,160],[273,139]],
    [[262,140],[305,159],[318,200],[343,213]],
    [[270,263],[224,237],[199,207],[171,190],[135,187]],
    [[423,316],[372,290],[323,240],[316,212],[336,198]],
    [[475,20],[451,79],[378,106],[329,148],[308,172]]
  ];
  function villageCrowd(ctx,getImage,ts,w,h){
    ctx.save();
    ctx.scale(w/525,h/392);
    villagePaths.forEach((path,i)=>{
      const length=path.length-1;
      const time=(ts/(1850+i*135)+i*2.31)%(2*length+4);
      const returning=time>=length+2;
      const stage=Math.min(length,returning?time-length-2:time);
      const progress=returning?length-stage:stage;
      const at=Math.min(length-1,Math.floor(progress));
      const [x,y]=path[at], [endX,endY]=path[at+1];
      const size=19;
      walker(ctx,getImage(root+"people_"+i+".webp"),{
        x:(x+(endX-x)*(progress-at))/size-.5,
        y:(y+(endY-y)*(progress-at))/size-.86,
        left:(endX<x)!==returning,isMoving:stage<length,stopIdx:i
      },size,size,ts);
    });
    ctx.restore();
  }
  window.OAKHAVEN.Streets={driftingLeaves,villageCrowd,oakGlow,weather,birds,arrange,hit,sprite,walker,walk,customers,root};
})();
