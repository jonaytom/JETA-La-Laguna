# v1.4.77 (Jonay, 3-nov): el pisito más grande, con salón-cocina, dormitorio y baño, y las cosas de casa que se usan con E
# (sofá, nevera, cocinar, ducha, retrete, lavabo, además de la tele y la cama). 1) en cada sitio de uso sale su aviso, el
# sitio no está dentro de un mueble (se puede estar de pie) y se llega andando desde la puerta sin atravesar nada (camino
# por la rejilla de choques); 2) la nevera vacía avisa; con comida, comer quita una comida y da salud; 3) foto cenital.
import base64
import json
import os


async def run(pg) -> None:
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(2);})()")
    await pg.evaluate("""(()=>{ window.__keepCasa=JSON.stringify({ c: (window.GANG||{}).casa||null, def: !!(window.GANG||{}).defenders }); })()""")
    try:
        await body(pg, errs)
    finally:
        # (leave everything as it was: the next test in the same load rents the flat itself)
        await pg.evaluate("""(()=>{ const d=__dbg, k=JSON.parse(window.__keepCasa), G=window.GANG; if (k.c) G.casa=k.c; else delete G.casa; G.defenders=k.def;
          const it=d.PLAYER.interior; if (it) { const dr=it.door; d.PLAYER.interior=null; d.PLAYER.x=dr.x+dr.nx*2.5; d.PLAYER.z=dr.z+dr.nz*2.5; d.PLAYER.y=d.heightAt(d.PLAYER.x,d.PLAYER.z)+0.17; }
          d.GAME.state='play'; __step(2); })()""")


async def body(pg, errs) -> None:
    await pg.evaluate("""(()=>{ const d=__dbg, C=d.CASA, G=window.GANG; G.defenders=true; const c=C.data(); c.intro=true; c.rent={ id:'herradores', until:c.day+7 };
      const H=C.HOMES.herradores; d.PLAYER.x=H.door.x+H.door.nx*1.2; d.PLAYER.z=H.door.z+H.door.nz*1.2; __step(1); const t=d.nearestDoor(); if (t) d.useDoor(t); })()""")
    for _ in range(40):
        await pg.wait_for_timeout(100)
        if await pg.evaluate("!!(__dbg.PLAYER.interior && __dbg.PLAYER.interior.home)"):
            break
    r = json.loads(await pg.evaluate("""(()=>{ const d=__dbg, C=d.CASA, H=C.HOMES.herradores, COL=d.COL, out={ dentro: !!(d.PLAYER.interior && d.PLAYER.interior.home), sitios: {} };
      const sp=H.def.spawn;
      // a walk on a 0,25 m grid from the spawn, with the body's radius (0,33 m): which spots can be reached
      const x0=sp.x-12, z0=sp.z-12, N=96, seen=new Uint8Array(N*N), q=[]; const idx=(i,j)=>i*N+j;
      const free=(x,z)=>!COL.resolve(x,z,0.33).hit;
      const si=Math.round((sp.x-x0)/0.25), sj=Math.round((sp.z-z0)/0.25); seen[idx(si,sj)]=1; q.push(si,sj);
      for (let k=0;k<q.length;k+=2){ const i=q[k], j=q[k+1]; for (const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]) { const I=i+a, J=j+b; if (I<0||J<0||I>=N||J>=N||seen[idx(I,J)]) continue;
        const x=x0+I*0.25, z=z0+J*0.25; if (!free(x,z)) { seen[idx(I,J)]=2; continue; } seen[idx(I,J)]=1; q.push(I,J); } }
      for (const [k,p] of H.spots) { d.PLAYER.x=p.x; d.PLAYER.z=p.z; __step(1);
        const i=Math.floor((p.x-x0)/0.25), j=Math.floor((p.z-z0)/0.25), ok4=[[0,0],[1,0],[0,1],[1,1]].some(([a,b])=>seen[idx(i+a,j+b)]===1);
        out.sitios[k]={ aviso: d.CASA.prompt().replace(/<[^>]+>/g,'').slice(0,60), cual: C.which(), libre: free(p.x,p.z), llega: ok4 }; }
      return JSON.stringify(out); })()"""))
    print('casa', json.dumps(r, ensure_ascii=False))
    ok1 = r['dentro'] and len(r['sitios']) >= 8 and all(s['aviso'] and s['libre'] and s['llega'] and s['cual'] == k for k, s in r['sitios'].items())
    # 2) the fridge: empty, then with food
    v = json.loads(await pg.evaluate("""(()=>{ const d=__dbg, C=d.CASA, H=C.HOMES.herradores, p=H.spots.find((s)=>s[0]==='fridge')[1]; C.data().food=0; d.PLAYER.x=p.x; d.PLAYER.z=p.z; __step(1);
      const vacia=C.prompt(); C.use(); C.addFood(3); d.PLAYER.health=40; C.use(); return JSON.stringify({ vacia, comida: C.data().food }); })()"""))
    await pg.wait_for_timeout(900)
    v['salud'] = await pg.evaluate("__dbg.PLAYER.health")
    print('nevera', v)
    ok2 = 'vacía' in v['vacia'] and v['comida'] == 2 and v['salud'] > 60
    # 3) a view from above, the roof taken off
    await pg.evaluate("""(()=>{ const d=__dbg, H=d.CASA.HOMES.herradores, sp=H.def.spawn, cam=d.camera; const y=H.def.floor;
      cam.position.set(sp.x, y + 9, sp.z + 4.2); cam.lookAt(sp.x, y, sp.z + 4.0); cam.updateMatrixWorld(); })()""")
    os.makedirs('shots', exist_ok=True)
    open('shots/casa_1477.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('CASA', 'OK' if ok1 else 'FALLA', '· NEVERA', 'OK' if ok2 else 'FALLA', '· errores', errs[:3])
    if not (ok1 and ok2 and not errs):
        raise SystemExit('FALLA: casa 1.4.77')
