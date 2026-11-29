# v1.4.54: un coche recorre la calle ri (como prueba_conduccion_tuneles_puentes.py) y se apunta cada 0,2 s: posición,
# altura, si va bajo tierra (low), la del perfil de la calle y los segmentos de choque que tiene a menos de 1,5 m.
# Uso: herramientas/sonda_coche_tunel.py ri [ri2 …]  (varias calles seguidas: el coche sale de la primera y sigue por las demás)
import sys, json
async def run(pg):
    ris = [int(v) for v in sys.argv[2:]] or [307]
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __step(3);})()")
    r = await pg.evaluate("""(ris)=>{ const d=__dbg, ri=ris[0], rd=d.DATA.R[ri], c=rd[4]; const W=[]; for (const r of ris) { const cc=d.DATA.R[r][4]; for (let i=2;i<cc.length;i+=2) W.push([cc[i],cc[i+1]]); } let wi=0; const P=d.PLAYER; P.x=c[0]; P.z=c[1]; __step(3);
      const h=Math.atan2(c[2]-c[0],c[3]-c[1]); const y0=d.ROADY[ri](0,c[0],c[1]);
      const car=new d.Car('compact',0xff0000,c[0],c[1],h); car.mode='physics'; car.driver='test'; car.y=y0+0.3; if(!d.CARS.includes(car)) d.CARS.push(car);
      const out=[]; const C=d.COL;
      for (let k=0;k<30*12;k++){ while (wi<W.length-1 && Math.hypot(W[wi][0]-car.x,W[wi][1]-car.z)<5) wi++; const g=W[wi]; let da=Math.atan2(g[0]-car.x,g[1]-car.z)-car.h; while(da>Math.PI)da-=2*Math.PI; while(da<-Math.PI)da+=2*Math.PI;
        car.ctl={thr: car.speed<13?0.8:0, brk:0, steer:Math.max(-1,Math.min(1,da*2)), hb:0}; P.x=car.x; P.z=car.z; __step(1,1/30);
        if (k%6===0) { const segs=[]; const sg=C.segs, n=sg.length/4; for (let id=0;id<n;id++){ const q=id*4, ax=sg[q], az=sg[q+1], ex=sg[q+2]-ax, ez=sg[q+3]-az, L2=ex*ex+ez*ez||1, t=Math.max(0,Math.min(1,((car.x-ax)*ex+(car.z-az)*ez)/L2)); const dd=Math.hypot(car.x-ax-ex*t,car.z-az-ez*t); if (dd<1.5) segs.push([+dd.toFixed(1), C.segKind&&C.segKind.get?C.segKind.get(id):null, C.segY?[+(+C.segY[id*2]).toFixed(1),+(+C.segY[id*2+1]).toFixed(1)]:null]); }
          out.push([+(k/30).toFixed(1), +car.x.toFixed(1), +car.z.toFixed(1), +car.y.toFixed(2), car.low? +car.low.y.toFixed(2):null, +car.speed.toFixed(1), segs.slice(0,3)]); } }
      car.remove && car.remove(); return JSON.stringify(out); }""", ris)
    for e in json.loads(r): print('PASO', e)
