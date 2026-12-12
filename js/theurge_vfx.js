// Layered vector art in battlemap coordinates. The combat renderer owns time and cleanup.
(() => {
  const tau = Math.PI * 2;
  const colors = {
    bell: "#ffbf50", tide: "#27deed", bird: "#ff6a35",
    star: "#9387ff", glass: "#ff76ce", lamp: "#52f5b7"
  };

  function draw(ctx, f, p) {
    const key = f.key, color = colors[key.split("_")[0]];
    const t = Math.max(0, (p - .3) / .7);
    const r = f.radius;
    ctx.translate(f.x, f.y);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.shadowColor = color;
    ctx.shadowBlur = 9;
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#fff8df";
    ctx.fillStyle = color;
    ctx.globalAlpha = Math.min(1, p * 8, (1 - p) * 5);
    const arc = (x,y,size,a=0,b=tau) => {
      ctx.beginPath(); ctx.arc(x,y,size,a,b); ctx.stroke();
    };
    const line = (...points) => {
      ctx.beginPath();
      for (let i=0; i<points.length; i+=2) ctx.lineTo(points[i],points[i+1]);
      ctx.stroke();
    };
    const radial = (n,angle,fn) => {
      for (let i=0; i<n; i++) {
        ctx.save(); ctx.rotate(angle + i*tau/n); fn(i); ctx.restore();
      }
    };
    const gem = (x,y,w,h) => {
      ctx.beginPath(); ctx.moveTo(x,y-h); ctx.lineTo(x+w,y);
      ctx.lineTo(x,y+h); ctx.lineTo(x-w,y); ctx.closePath(); ctx.fill(); ctx.stroke();
    };
    const star = (x,y,size) => {
      ctx.save(); ctx.translate(x,y); radial(4,0,()=>gem(0,size/2,2,size/2)); ctx.restore();
    };
    // Carry a spark from the caster to the impact point during the wind-up.
    if (p < .3) {
      const q = 1-p/.3;
      star(f.dx*q, f.dy*q-35*Math.sin(q*Math.PI), 10);
      arc(0,0,12+25*q);
      return;
    }
    const bloom = Math.sin(t*Math.PI);
    switch (key) {
      case "bell_hush":
      case "bell_crack":
      case "bell_toll": {
        const toll = key === "bell_toll";
        const crack = key === "bell_crack";
        radial(toll ? 3 : 1,0,i=>{
          ctx.rotate(-i*tau/(toll ? 3 : 1));
          ctx.strokeStyle = color;
          arc(0,0,10+85*((t+i/3)%1));
        });
        ctx.translate(0,-24);
        ctx.rotate(.48*Math.sin(t*tau*(toll?3:1))*(1-t));
        if (toll) ctx.scale(1.45,1.45);
        arc(0,-28,5);
        ctx.beginPath(); ctx.moveTo(-24,12); ctx.bezierCurveTo(-12,6,-24,-24,0,-24);
        ctx.bezierCurveTo(24,-24,12,6,24,12); ctx.closePath(); ctx.fill(); ctx.stroke();
        arc(0,14,6,0,Math.PI);
        if (crack) {
          ctx.strokeStyle="#662633"; line(-4,-20,4,-6,-5,-2,6,12);
          ctx.strokeStyle=color;
          radial(8,.2,()=>line(0,29+t*28,6,45+t*39,-1,60+t*41));
        }
        break;
      }
      case "tide_hook":
        ctx.strokeStyle=color;
        ctx.translate(f.dx*t*.45,f.dy*t*.45);
        line(0,0,f.dx*(1-.45*t),f.dy*(1-.45*t));
        ctx.rotate(-t*3); ctx.lineWidth=7; arc(0,0,29,0,4.8);
        line(0,-29,16,-29,6,-19); break;
      case "tide_lock":
        radial(6,0,()=>{
          const y=25+65*(1-t);
          gem(0,y,7,24); line(-14,y+13,0,y,14,y+13);
        });
        arc(0,0,30+60*(1-t)); break;
      case "tide_break":
        radial(9,t,()=>{
          ctx.translate(0,20+r*Math.sqrt(t));
          ctx.strokeStyle=color; ctx.lineWidth=10; arc(0,0,22,0,4.9);
          ctx.strokeStyle="#ffffff"; ctx.lineWidth=3; arc(0,0,28,.4,4.4);
          arc(-18,26,4);
        }); break;
      case "bird_feather":
        ctx.translate(18*Math.sin(t*tau),-55+65*t); ctx.rotate(.55);
        line(0,-35,0,39);
        for(let i=0;i<8;i++) {
          const w=13*Math.sin((i+1)*.35), y=i*7-21;
          line(-w,y-12,0,y,w,y-12);
        }
        break;
      case "bird_claw":
        for(let i=-1;i<=1;i++) {
          ctx.strokeStyle=color; ctx.lineWidth=6;
          arc(32+i*17,-30,66,2.95-1.4*Math.min(1,t*3),3.15);
          star(32+i*17+66*Math.cos(3-1.4*t),-30+66*Math.sin(3-1.4*t),6);
        } break;
      case "bird_wings":
        for(const sign of [-1,1]) {
          ctx.save(); ctx.scale(sign,1); ctx.rotate(.45-bloom);
          for(let i=0;i<8;i++) {
            ctx.rotate(.13); const len=r*(1-i*.08);
            ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(len*.5,-55,len,-40);
            ctx.quadraticCurveTo(len*.48,-10,0,0); ctx.fill(); ctx.stroke();
          }
          ctx.restore();
        }
        star(0,0,32); break;
      case "star_step":
        radial(4,tau*t,()=>gem(0,38*(1-t)+12,6,22));
        arc(0,0,48*bloom); break;
      case "star_lance":
        ctx.rotate(Math.atan2(f.dy,f.dx));
        for (const sign of [-1,1]) {
          ctx.strokeStyle=color; ctx.lineWidth=5;
          line(Math.hypot(f.dx,f.dy),0,60,sign*22*bloom,-36*t,0);
        }
        star(0,0,30*bloom); break;
      case "star_orbit":
        ctx.rotate(4*t);
        ctx.strokeStyle=color;
        ctx.beginPath();
        for(let i=0;i<=7;i++){
          const a=i*3*tau/7, x=r*bloom*Math.cos(a), y=r*bloom*Math.sin(a);
          ctx.lineTo(x,y);
        }
        ctx.stroke();
        ctx.strokeStyle="#ffffff"; radial(7,0,()=>star(0,r*bloom,12)); break;
      case "glass_mantle":
        radial(5,t*2,()=>{ctx.translate(0,43); gem(0,0,13,26); line(-5,-4,4,4);}); break;
      case "glass_rose":
        radial(12,t*.65,()=>{
          ctx.rotate((1-bloom)*.35);
          gem(0,r*bloom*.6,10,r*.42);
        });
        arc(0,0,r*bloom); break;
      case "glass_prism":
        ctx.rotate(-.35);
        line(-32,22,0,-34,32,22,-32,22);
        for(let i=-3;i<=3;i++){
          ctx.strokeStyle="hsl("+(185+25*i)+",100%,75%)";
          line(0,0,95*bloom,i*28*bloom);
        }
        star(0,0,13); break;
      case "lamp_passenger":
        ctx.translate(0,-65*t);
        arc(0,-20,9,Math.PI,tau);
        gem(0,0,16,25);
        for(let i=-1;i<=1;i++) {
          ctx.strokeStyle=color; ctx.beginPath(); ctx.moveTo(0,20);
          ctx.bezierCurveTo(50*i,33,-50*i,50,20*i,30+70*t); ctx.stroke();
        } break;
      case "lamp_harbor":
        radial(6,-t*2,i=>{
          ctx.translate(0,30+45*bloom);
          gem(0,0,6,12+4*Math.sin(i+t*tau)); arc(0,0,18);
        }); break;
      case "lamp_fare":
        ctx.translate(f.dx*t,f.dy*t-55*bloom);
        ctx.scale(.18+.82*Math.abs(Math.cos(t*tau*2)),1);
        ctx.fillStyle="#ffc34f"; ctx.beginPath(); ctx.arc(0,0,22,0,tau); ctx.fill();
        arc(0,0,19); gem(0,0,5,10); break;
    }
  }
  const keys = new Set([
    "bell_hush", "bell_crack", "bell_toll", "tide_hook", "tide_lock", "tide_break",
    "bird_feather", "bird_claw", "bird_wings", "star_step", "star_lance", "star_orbit",
    "glass_mantle", "glass_rose", "glass_prism", "lamp_passenger", "lamp_harbor", "lamp_fare"
  ]);
  window.OAKHAVEN.TheurgeVFX = { draw, keys };
})();
