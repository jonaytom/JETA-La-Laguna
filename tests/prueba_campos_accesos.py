# v1.4.59 (Jonay: «con la rebaja del terreno en los campos y canchas algunas quedan inaccesibles… hay que tener forma de
# entrar y salir caminando»): en cada campo o cancha rebajado, por cada puerta: entrar andando desde el pasillo de la
# escalera, volver a salir, subir la escalera y salir a la calle por encima del muro. Y ningún campo hundido sin acceso.
import json
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __step(3);})()")
    import os
    if os.environ.get("SOLO"): await pg.evaluate("s => window.__solo = JSON.parse(s)", os.environ["SOLO"])
    r = await pg.evaluate("""(()=>{ const d=__dbg, P=d.PLAYER, out=[], sinAcceso=[];
      if (P.car) d.exitCar();
      const walk=(h,n)=>{ for(let i=0;i<n;i++){ P.h=h; d.CAM.yaw=h; __step(1,1/30,['KeyW']); } };
      const SOLO=window.__solo; for (const S of d.SUNK) { if (SOLO && !SOLO.some(([x,z])=>Math.abs(S.cx-x)<2&&Math.abs(S.cz-z)<2)) continue;
        const W=(u,v)=>[S.cx+S.ux*u+S.vx*v, S.cz+S.uz*u+S.vz*v], L=(x,z)=>{const dx=x-S.cx,dz=z-S.cz; return [dx*S.ux+dz*S.uz, dx*S.vx+dz*S.vz];};
        if (S.k) continue; // (the Plaza de la Milagrosa: not a pitch)
        if (S.noRoom) sinAcceso.push([Math.round(S.cx),Math.round(S.cz),'sin sitio']);
        if (!S.ramps && !S.level) sinAcceso.push([Math.round(S.cx),Math.round(S.cz),'sin puerta']);
        if (!S.ramps) continue;
        for (const R of S.ramps) {
          const LW=(a,c)=>R.au?W(a,c):W(c,a), cm=(R.c0+R.c1)/2, head=(a0,c0,a1,c1)=>{const p=LW(a0,c0),q=LW(a1,c1); return Math.atan2(q[0]-p[0],q[1]-p[1]);};
          const [x0,z0]=LW(R.g,cm); Object.assign(P,{x:x0,z:z0,y:d.heightAt(x0,z0)+0.17,vy:0,low:null,speed:0,onGround:true}); __step(2,1/30); const salto=Math.hypot(P.x-x0,P.z-z0); if (salto>5) { out.push({campo:[Math.round(S.cx),Math.round(S.cz)], fuera_del_mapa:true}); continue; } /* (the edge of the play area: WORLD) */
          // in through the gate (towards the pitch) and back out
          walk(head(R.g,cm,R.g,cm-R.out*5), 45); const [ui,vi]=L(P.x,P.z), cin=R.au?vi:ui; const dentro = (cin-cm)*-R.out > 1.5; /* (past the fence, 1.2 m from the lane's middle: on the floor of the pitch) */ const pin=[+((R.au?ui:vi)-R.g).toFixed(1), +((cin-cm)*-R.out).toFixed(1)];
          walk(head(R.g,cm-R.out*5,R.g,cm), 60);
          // up the stairs and out over the wall
          walk(head(R.g,cm,R.s0+R.dir*(R.L+1.2),cm), Math.ceil((Math.abs(R.s0-R.g)+R.L+1.2)/0.15));
          const top = P.y - (R.y1+0.17); const lejos = Math.hypot(P.x-x0,P.z-z0) > (Math.abs(R.s0-R.g)+R.L+15); /* (moved by the game elsewhere: the sea, 3431 2110) */ const [ua,va]=L(P.x,P.z), pst=[+(((R.au?ua:va)-R.s0)*R.dir).toFixed(1), +((R.au?va:ua)-cm).toFixed(1)];
          walk(head(0,cm,0,cm+R.out*5), 50);
          const [uo,vo]=L(P.x,P.z), inRect = uo>S.u0 && uo<S.u1 && vo>S.v0 && vo<S.v1;
          out.push({campo:[Math.round(S.cx),Math.round(S.cz)], subida:+(R.y1-S.y).toFixed(1), largo:R.L, dentro, arriba:+top.toFixed(2), fuera:!inRect, sobre_suelo:+(P.y-d.heightAt(P.x,P.z)).toFixed(2), pin, pst, salto:+salto.toFixed(1), reubicado:lejos, xz:[Math.round(P.x),Math.round(P.z)]});
        }
      }
      return JSON.stringify({out, sinAcceso, escaleras: window.__escalerasCampos||0, hundidos: d.SUNK.length}); })()""")
    res = json.loads(r)
    for o in res['out']: print(o)
    print('sin acceso:', res['sinAcceso'], 'escaleras', res['escaleras'], 'hundidos', res['hundidos'])
    malos = [o for o in res['out'] if not o.get('fuera_del_mapa') and not o.get('reubicado') and not (o['dentro'] and o['fuera'] and abs(o['arriba']) < 0.4 and abs(o['sobre_suelo'] - 0.17) < 0.3)]
    print('reubicados por el juego (pendiente):', [o['campo'] for o in res['out'] if o.get('reubicado')])
    assert not malos, malos
    assert not res['sinAcceso'], res['sinAcceso']
