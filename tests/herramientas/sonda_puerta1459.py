# v1.4.59: qué choca al entrar por la puerta de un campo rebajado (segmentos y círculos de colisión en el camino)
import os, json
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __step(3);})()")
    for cx, cz in json.loads(os.environ.get('SOLO', '[]')):
        r = await pg.evaluate("""([cx,cz]) => { const d=__dbg, C=d.COL, S=d.SUNK.find(s=>Math.abs(s.cx-cx)<2&&Math.abs(s.cz-cz)<2); if(!S||!S.ramps) return 'sin'; const R=S.ramps[0];
          const W=(u,v)=>[S.cx+S.ux*u+S.vx*v, S.cz+S.uz*u+S.vz*v], LW=(a,c)=>R.au?W(a,c):W(c,a), cm=(R.c0+R.c1)/2, out=[];
          for (let k=0;k<=12;k++){ const c=cm-R.out*k*0.5, [x,z]=LW(R.g,c), y=d.heightAt(x,z);
            const segs=C.segsNear(x,z,0.6).filter(id=>{ const a=C.segs, x1=a[id*4],z1=a[id*4+1],x2=a[id*4+2],z2=a[id*4+3]; const dx=x2-x1,dz=z2-z1,L2=dx*dx+dz*dz||1; const t=Math.max(0,Math.min(1,((x-x1)*dx+(z-z1)*dz)/L2)); return Math.hypot(x-x1-dx*t,z-z1-dz*t)<0.5 && C.segY[id*2]<y+1.5 && C.segY[id*2+1]>y+0.1; }).map(id=>C.segKind.get(id)||'?');
            const cir=[]; for (let i=0;i<C.circs.length;i+=3) if (Math.hypot(C.circs[i]-x,C.circs[i+1]-z)<C.circs[i+2]+0.4) cir.push(+C.circs[i+2].toFixed(2));
            out.push([+(k*0.5).toFixed(1), +y.toFixed(2), segs.join(','), cir.join(',')]); }
          return JSON.stringify({au:R.au, out}); }""", [cx, cz])
        print(cx, cz, r)
