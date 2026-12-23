/* Image-aligned wilderness terrain and animated water. Artwork is never modified.
   Authored masks use 1200x800 source coordinates; generic masks are conservative.
   Cache the sampled image, flip, crop and grid size, not each animation frame. */
(function(g){"use strict";const O=g.OAKHAVEN ||= {},W=180,H=120,cache=new Map();
const prefix="emerald_heartland_straight_ns_v";
const profiles={
 [prefix+"1.jpg"]:{water:[[[1200,326],[1110,355],[1040,400],[1030,495],[1000,575],[870,640],[810,800],[910,800],[945,689],[1080,623],[1104,531],[1091,440],[1140,397],[1200,386]]],solid:[[[270,223],[480,166],[520,319],[515,490],[435,625],[265,600],[223,390]],[[681,224],[815,163],[941,324],[900,575],[688,618],[683,443]]]},
 [prefix+"2.jpg"]:{water:[[[0,449],[134,458],[230,425],[306,381],[410,354],[504,339],[504,504],[442,510],[355,550],[278,586],[165,589],[0,578]],[[695,330],[782,309],[866,257],[990,240],[1100,235],[1200,220],[1200,326],[1100,330],[1010,377],[922,431],[815,482],[695,499]]],solid:[[[0,180],[85,189],[184,275],[239,365],[158,440],[67,443],[0,417]],[[301,225],[347,219],[371,256],[315,264]],[[843,91],[903,76],[924,113],[868,134]],[[297,689],[347,658],[389,692],[376,734],[313,728]],[[739,630],[841,590],[936,573],[1017,529],[1119,512],[1200,512],[1200,532],[1120,535],[1020,552],[945,598],[850,616],[756,651],[754,800],[735,800]],[[0,590],[115,565],[190,640],[220,800],[0,800]],[[1020,666],[1130,632],[1200,655],[1200,800],[990,800]]],bridge:true},
 [prefix+"3.jpg"]:{water:[[[970,0],[1030,0],[1040,100],[969,169],[920,243],[969,334],[1030,374],[1037,471],[965,561],[966,641],[1048,800],[944,800],[894,664],[882,560],[960,464],[952,419],[902,350],[855,270],[857,211],[927,116]]],solid:[[[403,352],[519,343],[547,442],[408,478]],[[492,0],[532,0],[532,105],[500,105]]]},
 [prefix+"4.jpg"]:{solid:[[[477,0],[550,0],[578,214],[533,320],[449,430],[395,521],[368,528],[404,420],[458,318],[510,217],[504,113]],[[742,0],[810,0],[813,126],[842,243],[796,373],[719,486],[685,582],[710,800],[650,800],[628,604],[651,489],[741,350],[771,240]],[[0,647],[205,541],[320,477],[347,491],[212,563],[0,675]]]},
 [prefix+"5.jpg"]:{water:[[[265,0],[355,0],[337,54],[390,157],[342,252],[215,332],[105,422],[102,509],[190,615],[306,672],[365,800],[249,800],[231,715],[130,661],[54,579],[24,463],[61,378],[166,306],[285,222],[311,155],[258,73]]],solid:[[[749,0],[777,0],[790,120],[833,178],[846,205],[813,204],[760,130]],[[897,241],[1008,307],[1200,325],[1200,350],[1000,330],[886,264]],[[387,389],[463,389],[480,452],[414,476],[381,445]]]}
};
function inside(poly,x,y){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
function profile(src){return profiles[String(src||"").split("?")[0].split("/").pop()]||null;}
function authored(src,x,y,flip=false){const p=profile(src);if(!p)return null;const px=(flip?1-x:x)*1200,py=y*800;
 if(p.bridge&&px>=522&&px<=678&&py>=240&&py<=560)return "open";
 if(p.water?.some(poly=>inside(poly,px,py)))return "water";
 if(p.solid?.some(poly=>inside(poly,px,py)))return "wall";
 return null;}
function bridgeTile(src,x,y,cols,rows,flip=false){
 if(!profile(src)?.bridge||cols!==18||rows!==12)return null;
 if(flip)x=17-x;
 // Continuous bank-to-bank river barrier. Only the two bridge deck columns cross it.
 if(x===8||x===9)return "open";
 const lo=[6,6,6,6,5,5,5,5,0,0,4,4,4,3,3,3,3,3],hi=[8,8,8,8,7,7,7,7,0,0,7,7,6,6,5,5,5,4];
 return y>=lo[x]&&y<=hi[x]?"water":null;
}
function analyzePixels(px,cols,rows,src,flip=false,grid=null){
 const wet=new Uint8Array(W*H),solid=new Uint8Array(W*H),p=profile(src);
 const rocky=/ironreach|mountain|cliff|crag|highland|ashlands/i.test(src||"");
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=y*W+x,k=i*4,r=px[k],g=px[k+1],b=px[k+2],lum=(r+g+b)/3;
  const a=authored(src,(x+.5)/W,(y+.5)/H,flip);
  const cool=b>=r+7&&g>=r+4&&g-b<23&&lum>35&&lum<197;
  // Existing combat water tiles can contain brown/green marsh; they are
  // handled by the authored combat grid, not recolored into artificial blue.
  wet[i]=a==="water"||(a!=="open"&&a!=="wall"&&cool)?1:0;
  const canopy=g>r+3&&g>b+14&&lum<76;
  const darkRock=rocky&&lum<63&&Math.max(r,g,b)-Math.min(r,g,b)<32;
  solid[i]=a==="wall"||(!a&&(canopy||darkRock))?1:0;
 }
 const cells=Array.from({length:rows},()=>Array(cols).fill(null));
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  let n=0,w=0,s=0,cw=0,cs=0,cn=0;
  const x0=Math.floor(x*W/cols),x1=Math.floor((x+1)*W/cols),y0=Math.floor(y*H/rows),y1=Math.floor((y+1)*H/rows);
  for(let yy=y0;yy<y1;yy++)for(let xx=x0;xx<x1;xx++){
   const i=yy*W+xx;n++;w+=wet[i];s+=solid[i];
   if(Math.abs((xx+.5)/W*cols-x-.5)<.24&&Math.abs((yy+.5)/H*rows-y-.5)<.24){cn++;cw+=wet[i];cs+=solid[i];}
  }
  const exact=bridgeTile(src,x,y,cols,rows,flip),a=authored(src,(x+.5)/cols,(y+.5)/rows,flip);
  cells[y][x]=exact||a||(w/n>=.35&&cw/Math.max(1,cn)>=.32?"water":s/n>=.64&&cs/Math.max(1,cn)>=.65?"wall":null);
 }
 // Suppress isolated blue highlights (flowers, gems and tiny shadows).
 if(!p)for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(cells[y][x]==="water"&&![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>cells[y+dy]?.[x+dx]==="water"))cells[y][x]=null;
 const points=[];
 for(let y=2;y<H-2;y+=3)for(let x=2;x<W-2;x+=3){
  const i=y*W+x;if(!wet[i]||!wet[i-1]||!wet[i+1]||!wet[i-W]||!wet[i+W])continue;
  // On combat maps ignore uncertain isolated painted blue decorations.
  if(grid&&grid[Math.floor(y/H*rows)]?.[Math.floor(x/W*cols)]!=="water"&&!p)continue;
  const horizontal=wet[i-2]+wet[i+2]>=wet[i-2*W]+wet[i+2*W];
  points.push({x,y,horizontal,phase:(i*.618033989)%1});
 }
 return {cells,points,wet,src,flip};
}
function fromImage(im,src,cols,rows,opts={}){
 if(!im||!im.naturalWidth||(!im.complete&&!im._ready))return null;
 const key=[src,im.src,cols,rows,!!opts.flip,JSON.stringify(opts.crop||null),opts.grid?"combat":"trail"].join("|");
 if(cache.has(key))return cache.get(key);
 let result=null;
 try{const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;const ctx=canvas.getContext("2d",{willReadFrequently:true});
 if(opts.flip){ctx.translate(W,0);ctx.scale(-1,1);}
 const c=opts.crop;
 if(c)ctx.drawImage(im,im.naturalWidth*c.sx,im.naturalHeight*c.sy,im.naturalWidth*c.sw,im.naturalHeight*c.sh,0,0,W,H);else ctx.drawImage(im,0,0,W,H);
 result=analyzePixels(ctx.getImageData(0,0,W,H).data,cols,rows,src,!!opts.flip,opts.grid);
 }catch(_){/* missing or inaccessible art: retain authored grids */}
 if(cache.size>=32)cache.delete(cache.keys().next().value);cache.set(key,result);return result;
}
function drawWater(ctx,w,h,ts,mask){
 if(!mask?.points.length||g.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches||g.document?.body?.classList.contains("oh-reduced-motion"))return;
 const t=ts/1000;ctx.save();ctx.scale(w/W,h/H);ctx.strokeStyle="#d1faff";ctx.lineWidth=.20;ctx.lineCap="round";
 for(const p of mask.points){const a=(t*.58+p.phase)%1,drift=(a-.5)*1.8,x=p.x+(p.horizontal?drift:0),y=p.y+(p.horizontal?0:drift);
 // Each small crest remains within the water pixels (no ripples on the bridge).
 const ix=Math.round(x),iy=Math.round(y);if(!mask.wet[iy*W+ix]||!mask.wet[iy*W+ix-1]||!mask.wet[iy*W+ix+1]||!mask.wet[(iy-1)*W+ix]||!mask.wet[(iy+1)*W+ix])continue;
 ctx.globalAlpha=.56*Math.sin(a*Math.PI);ctx.beginPath();ctx.moveTo(x-.72,y);ctx.quadraticCurveTo(x,y+.40,x+.72,y+.13*Math.sin(t*6+p.phase*20));ctx.stroke();
 }
 ctx.restore();
}
O.MapTerrain={profile,authored,bridgeTile,analyzePixels,fromImage,drawWater};
})(window);
