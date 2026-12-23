/* Image-aligned wilderness terrain and animated water. Artwork is never modified.
   Authored masks use 1200x800 source coordinates; generic masks are conservative.
   Cache the sampled image, flip, crop and grid size, not each animation frame. */
(function(g){"use strict";const O=g.OAKHAVEN ||= {},W=180,H=120,cache=new Map();
const data=O.MapTerrainData,profiles=data.profiles,style=data.waterStyle;
function inside(poly,x,y){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
function profile(src){return profiles[String(src||"").split("?")[0].split("/").pop()]||null;}
function authored(src,x,y,flip=false){const p=profile(src);if(!p)return null;const px=(flip?1-x:x)*1200,py=y*800;
 if(p.bridge&&px>=522&&px<=678&&py>=240&&py<=560)return "open";
 if(p.open?.some(poly=>inside(poly,px,py)))return "open";
 if(p.strictWalk)return p.walkPaths?.some(r=>r.points.some((b,i)=>i>0&&pointSegment(px,py,r.points[i-1],b)<=r.radius))?"open":"wall";
 if(p.barriers?.some(line=>line.some((b,i)=>i>0&&pointSegment(px,py,line[i-1],b)<12)))return "wall";
 if(p.water?.some(poly=>inside(poly,px,py)))return "water";
 if(p.solid?.some(poly=>inside(poly,px,py)))return "wall";
 return null;}
function pointSegment(x,y,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
 return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
}
// Sampling along the actual center-to-center step catches thin fences and
// cliff edges even when both endpoint tiles appear walkable.
function stepBlocked(src,sx,sy,tx,ty,cols,rows,flip=false,crop=null){
 const p=profile(src);if(!p)return false;
 const n=Math.max(1,Math.ceil(Math.hypot((tx-sx)*1200/cols,(ty-sy)*800/rows)/5));
 for(let j=1;j<=n;j++){
  const t=j/n,uv=sourcePoint((sx+(tx-sx)*t+.5)/cols,(sy+(ty-sy)*t+.5)/rows,flip,crop);
  const a=authored(src,uv[0],uv[1]);
  if(a==="wall"||a==="water")return true;
 }
 return false;
}
function bridgeTile(src,x,y,cols,rows,flip=false){
 if(!profile(src)?.bridge||cols!==18||rows!==12)return null;
 if(flip)x=17-x;
 // Continuous bank-to-bank river barrier. Only the two bridge deck columns cross it.
 if(x===8||x===9)return "open";
 const lo=[6,6,6,6,5,5,5,5,0,0,4,4,4,3,3,3,3,3],hi=[8,8,8,8,7,7,7,7,0,0,7,7,6,6,5,5,5,4];
 return y>=lo[x]&&y<=hi[x]?"water":null;
}

// A profile follows the painted river, not the road orientation or screen axes.
function flowProfile(src,biome=""){
 const name=String(src||"").split("?")[0].split("/").pop();
 const exact=data.waterFlow[name];
 return exact?{mode:exact.paths?.length?"river":"still",speed:1,...exact}:{mode:data.defaultMode(src,biome),speed:.65};
}
function sourcePoint(x,y,flip,crop){
 if(flip)x=1-x;
 return crop?[crop.sx+x*crop.sw,crop.sy+y*crop.sh]:[x,y];
}
function toSample(p,flip,crop){
 let x=p[0]/1200,y=p[1]/800;
 if(crop){x=(x-crop.sx)/crop.sw;y=(y-crop.sy)/crop.sh;}
 return [(flip?1-x:x)*W,y*H];
}
function norm(x,y){const l=Math.hypot(x,y);return l>.001?[x/l,y/l]:[0,0];}
function wetAt(wet,x,y){
 const ix=Math.round(x),iy=Math.round(y);
 return ix>=0&&ix<W&&iy>=0&&iy<H&&!!wet[iy*W+ix];
}
function clearWater(wet,x,y,r=.45){
 return wetAt(wet,x,y)&&wetAt(wet,x+r,y)&&wetAt(wet,x-r,y)&&wetAt(wet,x,y+r)&&wetAt(wet,x,y-r);
}
function pathSegments(paths,flip,crop){
 const out=[];
 for(const path of paths||[]){
  const p=path.map(v=>toSample(v,flip,crop));
  for(let i=0;i<p.length-1;i++){
   const a=p[i],b=p[i+1],d=norm(b[0]-a[0],b[1]-a[1]);
   if(!d[0]&&!d[1])continue;
   const prev=p[Math.max(0,i-1)],next=p[Math.min(p.length-1,i+2)];
   const da=norm(b[0]-prev[0],b[1]-prev[1]),db=norm(next[0]-a[0],next[1]-a[1]);
   out.push({a,b,d,da,db});
  }
 }
 return out;
}
function pathVector(segments,x,y){
 let best=Infinity,result=null;
 for(const s of segments){
  const dx=s.b[0]-s.a[0],dy=s.b[1]-s.a[1],u=Math.max(0,Math.min(1,((x-s.a[0])*dx+(y-s.a[1])*dy)/(dx*dx+dy*dy)));
  const dist=(x-s.a[0]-u*dx)**2+(y-s.a[1]-u*dy)**2;
  if(dist<best){best=dist;result=norm(s.da[0]*(1-u)+s.db[0]*u,s.da[1]*(1-u)+s.db[1]*u);}
 }
 // Water outside this river's neighborhood is a pond/trough, not a second river.
 return best<=24*24?result:null;
}
function neighbors(i,fn){
 const x=i%W,y=Math.floor(i/W);
 if(x>0)fn(i-1);if(x<W-1)fn(i+1);if(y>0)fn(i-W);if(y<H-1)fn(i+W);
}
// For unprofiled art, infer an along-channel vector only for long connected
// water. A mask cannot tell which end is uphill; the inlet convention is
// top/left in original art, with exact direction authorable in terrain_profiles.
function autoField(wet,flip){
 const seen=new Uint8Array(W*H),dist=new Int16Array(W*H);dist.fill(-1);
 const vx=new Float32Array(W*H),vy=new Float32Array(W*H);
 for(let k=0;k<wet.length;k++){
  if(!wet[k]||seen[k])continue;
  const comp=[k];seen[k]=1;
  let minX=W,minY=H,maxX=0,maxY=0;
  for(let n=0;n<comp.length;n++){
   const i=comp[n],x=i%W,y=Math.floor(i/W);
   minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
   neighbors(i,j=>{if(wet[j]&&!seen[j]){seen[j]=1;comp.push(j);}});
  }
  const span=Math.max(maxX-minX,maxY-minY);
  // Ponds, broad water and tiny blue decorations do not get a forced current.
  if(span<22||comp.length/span>25)continue;
  const vertical=maxY-minY>=maxX-minX;
  const axis=i=>vertical?Math.floor(i/W):(flip?W-1-i%W:i%W);
  let lo=Infinity,hi=-Infinity;
  for(const i of comp){lo=Math.min(lo,axis(i));hi=Math.max(hi,axis(i));}
  if(hi-lo<22)continue;
  const q=comp.filter(i=>axis(i)<=lo+1);
  for(const i of q)dist[i]=0;
  for(let n=0;n<q.length;n++){const i=q[n];neighbors(i,j=>{if(wet[j]&&dist[j]<0){dist[j]=dist[i]+1;q.push(j);}});}
  for(const i of comp){
   const x=i%W,y=Math.floor(i/W),d=dist[i];let sx=0,sy=0;
   // Average a distance gradient around the point to follow bends instead
   // of alternating between horizontal and vertical pixel steps.
   for(let oy=-4;oy<=4;oy++)for(let ox=-4;ox<=4;ox++){
    if(!ox&&!oy||x+ox<0||x+ox>=W||y+oy<0||y+oy>=H)continue;
    const j=(y+oy)*W+x+ox,delta=dist[j]-d;
    if(!wet[j]||dist[j]<0||Math.abs(delta)>10)continue;
    const weight=delta/(ox*ox+oy*oy);sx+=ox*weight;sy+=oy*weight;
   }
   const v=norm(sx,sy);vx[i]=v[0];vy[i]=v[1];
  }
 }
 return {vx,vy};
}
function buildPoints(wet,flow,flip=false,crop=null){
 const segments=pathSegments(flow.paths,flip,crop),auto=flow.mode==="auto"?autoField(wet,flip):null;
 const regions=(flow.regions||[]).map(r=>({polygon:r.polygon.map(p=>toSample(p,flip,crop)),d:norm((flip?-1:1)*r.direction[0]/(crop?.sw||1),r.direction[1]/(crop?.sh||1))}));
 const vector=(x,y)=>{
  const path=segments.length?pathVector(segments,x,y):null;
  if(path)return path;
  const region=regions.find(r=>inside(r.polygon,x,y));if(region)return region.d;
  if(auto){const i=Math.round(y)*W+Math.round(x);return norm(auto.vx[i]||0,auto.vy[i]||0);}
  return null;
 };
 const points=[];
 const area=wet.reduce((n,v)=>n+v,0),spacing=area<1800?2:area<8000?3:4;
 for(let gy=1;gy<H-1;gy+=spacing)for(let gx=1;gx<W-1;gx+=spacing){
  const i=gy*W+gx,seed=(i*2654435761)>>>0,phase=(seed%997)/997;
  // Stable subpixel jitter avoids rows of identical symbols.
  const x=gx+((seed>>>8)%101/100-.5)*2.2,y=gy+((seed>>>16)%101/100-.5)*2.2;
  if(!clearWater(wet,x,y,.65))continue;
  const v=vector(x,y);
  if(v&&Math.hypot(...v)>.5){
   const step=(sign)=>{
    const track=[];let xx=x,yy=y;
    for(let n=0;n<12;n++){
     const d=vector(xx,yy);if(!d||Math.hypot(...d)<.5)break;
     const nx=xx+sign*d[0]*.55,ny=yy+sign*d[1]*.55;
     if(!clearWater(wet,nx,ny,.55))break;
     track.push([nx,ny]);xx=nx;yy=ny;
    }
    return track;
   };
   const track=step(-1).reverse().concat([[x,y]],step(1));
   if(track.length>=4){points.push({x,y,track,dx:v[0],dy:v[1],phase,speed:flow.speed||.65,style:flow.mode==="surf"?"surf":"river"});continue;}
  }
  // Quiet water: soft stationary glint, not a fake river.
  if(phase<.82)points.push({x,y,track:null,dx:0,dy:0,phase,speed:.25});
 }
 return points;
}
function trackAt(track,u){
 const pos=Math.max(0,Math.min(track.length-1,u)),i=Math.min(track.length-2,Math.floor(pos)),f=pos-i;
 return [track[i][0]+(track[i+1][0]-track[i][0])*f,track[i][1]+(track[i+1][1]-track[i][1])*f];
}
function reducedMotion(){return g.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches||g.document?.body?.classList.contains("oh-reduced-motion");}

function analyzePixels(px,cols,rows,src,flip=false,grid=null,crop=null,biome=""){
 const wet=new Uint8Array(W*H),visual=new Uint8Array(W*H),weak=new Uint8Array(W*H),solid=new Uint8Array(W*H),p=profile(src),flow=flowProfile(src,biome);
 const flowSegments=pathSegments(flow.paths,flip,crop);
 const lava=p?.lavaPaths?.length?new Uint8Array(W*H):null;
 const lavaFlow=lava?{mode:"river",paths:p.lavaPaths,speed:.42}:null;
 const rocky=/ironreach|mountain|cliff|crag|highland|ashlands/i.test(src||"");
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=y*W+x,k=i*4,r=px[k],g=px[k+1],b=px[k+2],lum=(r+g+b)/3;
  const uv=sourcePoint((x+.5)/W,(y+.5)/H,flip,crop);
  const a=authored(src,uv[0],uv[1]);
  const cool=b>=r+7&&g>=r+4&&g-b<23&&lum>35&&lum<197;
  // Existing combat water tiles can contain brown/green marsh; they are
  // handled by the authored combat grid, not recolored into artificial blue.
  wet[i]=a==="water"||(a!=="open"&&a!=="wall"&&cool)?1:0;
  // Animation has a stricter mask than collision: painted stones and bridge decks do not move.
  const marsh=flow.mode==="still"&&g>=r+8&&b>=r+4&&Math.abs(g-b)<26&&lum>23&&lum<135;
  const murky=flow.murky&&g>=r+3&&g>=b-6&&lum>19&&lum<130&&(flow.surface||g>r+9);
  const sx=uv[0]*1200,sy=uv[1]*800,within=!flow.surface||flow.surface.some(poly=>inside(poly,sx,sy));
  const eligible=flow.mode!=="dry"&&(p?.strictWalk?!!flow.surface:a!=="open"&&a!=="wall")&&within&&!flow.exclude?.some(poly=>inside(poly,sx,sy));
  // Pale, shallow and green-tinted water can fail the original blue-only test.
  // Use a stronger color seed, then recover adjoining muted water only;
  // never change collision, animate dry art, or bridge across painted banks.
  const teal=g>=r+6&&b>=r+3&&g-b<=19&&lum>25&&lum<205;
  const tile=grid?.[Math.floor(y/H*rows)]?.[Math.floor(x/W*cols)];
  const guided=a==="water"||tile==="W"||tile==="water"||!!flow.surface||!!(flowSegments.length&&pathVector(flowSegments,x,y));
  const muted=g>=r+4&&b>=r-3&&g-b<=20&&lum>20&&lum<205;
  const greenWater=flow.mode==="still"&&guided&&g>=r+3&&g-b<=27&&b>=r-8&&lum>20&&lum<145;
  visual[i]=eligible&&(cool||teal||marsh||murky||greenWater)?1:0;
  weak[i]=eligible&&(muted||greenWater)?1:0;
  const canopy=g>r+3&&g>b+14&&lum<76;
  const darkRock=rocky&&lum<63&&Math.max(r,g,b)-Math.min(r,g,b)<32;
  solid[i]=a==="wall"||(!a&&(canopy||darkRock))?1:0;
  if(lava)lava[i]=r>135&&r>g*1.28&&g>b*1.20&&r-b>75?1:0;
 }
 // Recover at most two pixels from a genuine water seed. This closes
 // short gaps in the color mask without extending animation onto dry ground.
 for(let pass=0;pass<2;pass++){
  const before=visual.slice();
  for(let i=0;i<visual.length;i++)if(weak[i]&&!before[i]){
   let count=0;neighbors(i,j=>{count+=before[j];});
   if(count>=2)visual[i]=1;
  }
 }
 // Reject isolated tiny color patches (blue flowers, gems, single stones).
 const visited=new Uint8Array(W*H);
 for(let k=0;k<visual.length;k++)if(visual[k]&&!visited[k]){
  const q=[k];visited[k]=1;
  for(let j=0;j<q.length;j++)neighbors(q[j],n=>{if(visual[n]&&!visited[n]){visited[n]=1;q.push(n);}});
  if(q.length<6)for(const i of q)visual[i]=0;
 }
 const cells=Array.from({length:rows},()=>Array(cols).fill(null));
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  let n=0,w=0,s=0,cw=0,cs=0,cn=0;
  const x0=Math.floor(x*W/cols),x1=Math.floor((x+1)*W/cols),y0=Math.floor(y*H/rows),y1=Math.floor((y+1)*H/rows);
  for(let yy=y0;yy<y1;yy++)for(let xx=x0;xx<x1;xx++){
   const i=yy*W+xx;n++;w+=wet[i];s+=solid[i];
   if(Math.abs((xx+.5)/W*cols-x-.5)<.24&&Math.abs((yy+.5)/H*rows-y-.5)<.24){cn++;cw+=wet[i];cs+=solid[i];}
  }
  const uv=sourcePoint((x+.5)/cols,(y+.5)/rows,flip,crop);
  const exact=!crop&&bridgeTile(src,x,y,cols,rows,flip),a=authored(src,uv[0],uv[1]);
  cells[y][x]=exact||a||(w/n>=.35&&cw/Math.max(1,cn)>=.32?"water":s/n>=.64&&cs/Math.max(1,cn)>=.65?"wall":null);
 }
 // Suppress isolated blue highlights (flowers, gems and tiny shadows).
 if(!p)for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(cells[y][x]==="water"&&![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>cells[y+dy]?.[x+dx]==="water"))cells[y][x]=null;
 // Keep the original collision data separate from the water surface used by the renderer.
 const points=buildPoints(visual,flow,flip,crop);
 return {cells,points,wet,visual,src,flip,mode:flow.mode,lava,lavaPoints:lava?buildPoints(lava,lavaFlow,flip,crop):[]};
}
function fromImage(im,src,cols,rows,opts={}){
 if(!im||!im.naturalWidth||(!im.complete&&!im._ready))return null;
 const key=[src,im.src,cols,rows,!!opts.flip,JSON.stringify(opts.crop||null),opts.biome||"",opts.grid?opts.grid.map(r=>Array.from(r).join(",")).join("|"):"trail"].join("|");
 if(cache.has(key))return cache.get(key);
 let result=null;
 try{const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;const ctx=canvas.getContext("2d",{willReadFrequently:true});
 if(opts.flip){ctx.translate(W,0);ctx.scale(-1,1);}
 const c=opts.crop;
 if(c)ctx.drawImage(im,im.naturalWidth*c.sx,im.naturalHeight*c.sy,im.naturalWidth*c.sw,im.naturalHeight*c.sh,0,0,W,H);else ctx.drawImage(im,0,0,W,H);
 result=analyzePixels(ctx.getImageData(0,0,W,H).data,cols,rows,src,!!opts.flip,opts.grid,opts.crop,opts.biome);
 }catch(_){/* missing or inaccessible art: retain authored grids */}
 if(result){if(cache.size>=32)cache.delete(cache.keys().next().value);cache.set(key,result);}return result;
}
// Decorative water must not prevent the actor layer from drawing.
let lastWaterDrawError=null;
function drawWater(ctx,w,h,ts,mask){
 if(!mask?.points?.length||reducedMotion())return;
 const wet=mask.visual||mask.wet,t=ts/1000;
 ctx.save();
 try {
 ctx.scale(w/W,h/H);ctx.lineCap="round";ctx.lineJoin="round";
 for(const p of mask.points){
  const a=((t*(p.track?.length?p.speed*.44:.34)+p.phase)%1+1)%1;
  const fade=Math.sin(a*Math.PI);
  if(fade<.06)continue;
  if(p.track){
   const end=(p.track.length-1)*a,start=Math.max(0,end-3.7-(p.phase*2)),head=trackAt(p.track,end);
   const points=[trackAt(p.track,start)];
   for(let i=Math.ceil(start);i<end;i++)points.push(p.track[i]);
   points.push(head);
   if(points.length<2||points.some(([x,y])=>!clearWater(wet,x,y,.55)))continue;
   // A short, softly tapered wake glides downstream along the local curve.
   // A soft wake plus a brighter moving core makes the motion visible
   // without drawing repeated static-looking chevrons.
   ctx.beginPath();ctx.moveTo(...points[0]);for(const xy of points.slice(1))ctx.lineTo(...xy);
   if(points.every(([x,y])=>clearWater(wet,x,y,.85))){
    ctx.strokeStyle="#a3d2d5";ctx.globalAlpha=style.haloAlpha*fade;ctx.lineWidth=style.haloWidth;ctx.stroke();
   }
   ctx.strokeStyle="#d4f1ed";ctx.globalAlpha=(style.riverAlpha+style.riverVariation*p.phase)*fade;ctx.lineWidth=style.riverWidth;ctx.stroke();
   if(p.style==="surf"){
    // Surf crests are perpendicular to the incoming swell; the center travels shoreward.
    const r=.65+1.1*p.phase,ox=-p.dy*r,oy=p.dx*r;
    if([-.9,-.5,0,.5,.9].every(k=>clearWater(wet,head[0]+ox*k,head[1]+oy*k,.4))){
     ctx.globalAlpha=style.surfAlpha*fade;ctx.lineWidth=style.surfWidth;ctx.beginPath();ctx.moveTo(head[0]-ox,head[1]-oy);ctx.lineTo(head[0]+ox,head[1]+oy);ctx.stroke();
    }
   }
  }else{
   const r=.35+.65*fade;
   if(!clearWater(wet,p.x,p.y,r+.2))continue;
   ctx.globalAlpha=style.stillAlpha*fade;ctx.strokeStyle="#d0e9e5";ctx.lineWidth=style.stillWidth;
   ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.38,0,0,Math.PI*2);ctx.stroke();
  }
 }
 } catch(error) {
  const message=String(error?.message||error);
  if(message!==lastWaterDrawError)console.error("Water animation frame failed",error);
  lastWaterDrawError=message;
 } finally {
  ctx.restore();
 }
}
// Moving hot highlights use the same bank-clipped flow tracks as water.
function drawLavaFlow(ctx,w,h,ts,mask){
 if(!mask?.lavaPoints?.length||reducedMotion())return;
 ctx.save();
 try{
  ctx.scale(w/W,h/H);ctx.lineCap="round";ctx.lineJoin="round";
  for(const p of mask.lavaPoints){
   const a=(ts*.00022+p.phase)%1,fade=Math.sin(a*Math.PI);
   if(fade<.1)continue;
   ctx.strokeStyle="#ffe497";ctx.globalAlpha=.52*fade;ctx.lineWidth=.46;
   if(p.track){
    const end=(p.track.length-1)*a,start=Math.max(0,end-3.5),pts=[trackAt(p.track,start)];
    for(let i=Math.ceil(start);i<end;i++)pts.push(p.track[i]);pts.push(trackAt(p.track,end));
    if(pts.some(([x,y])=>!clearWater(mask.lava,x,y,.55)))continue;
    ctx.beginPath();ctx.moveTo(...pts[0]);for(const xy of pts.slice(1))ctx.lineTo(...xy);ctx.stroke();
   }else{
    const r=.3+.55*fade;if(!clearWater(mask.lava,p.x,p.y,r+.1))continue;
    ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.45,0,0,Math.PI*2);ctx.stroke();
   }
  }
 }catch(error){if(!lastWaterDrawError){lastWaterDrawError=String(error);console.error("Lava FX failed",error);}}
 finally{ctx.restore();}
}
// Coarse fallback only when art is unavailable or an authored wet grid has
// no recognizable surface pixels. Quiet glints are constrained to the tiles.
const gridCache=new Map();
function gridWater(grid){
 if(!Array.isArray(grid)||!grid.length||!grid[0]?.length)return null;
 const key=grid.map(r=>Array.from(r).join(",")).join("|");
 if(gridCache.has(key))return gridCache.get(key);
 const wet=new Uint8Array(W*H),rows=grid.length,cols=grid[0].length;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const c=grid[Math.floor(y/H*rows)]?.[Math.floor(x/W*cols)];
  wet[y*W+x]=c==="W"||c==="water"?1:0;
 }
 const mask={wet,visual:wet,points:buildPoints(wet,{mode:"still",speed:.25})};
 if(gridCache.size>=16)gridCache.delete(gridCache.keys().next().value);
 gridCache.set(key,mask);return mask;
}
O.MapTerrain={profile,authored,bridgeTile,stepBlocked,flowProfile,analyzePixels,fromImage,drawWater,drawLavaFlow,gridWater};
})(window);
