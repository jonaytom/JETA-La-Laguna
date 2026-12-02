# v1.4.80 (Jonay, 3-nov: «las otras casas tienen más habitaciones, patio, etc. según su calidad… la más cara debe tener una
# piscinita con jacuzzi»): la casa de Viana con patio y el ático del Adelantado con piscina y jacuzzi. En las dos, cada sitio
# de uso tiene su aviso, no está dentro de un mueble y se llega andando desde la puerta (rejilla de 0,25 m con el radio del
# cuerpo); foto cenital de cada una.
import base64
import json
import os


async def run(pg) -> None:
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(2);})()")
    os.makedirs('shots', exist_ok=True)
    res = {}
    for hid in ('viana', 'adelantado'):
        r = json.loads(await pg.evaluate("""(hid)=>{ const d=__dbg, C=d.CASA, H=C.HOMES[hid], COL=d.COL; if (!H) return JSON.stringify({ hay: false });
          const keep=d.PLAYER.interior; d.PLAYER.interior=H.def; const out={ hay: true, sitios: {} }, sp=H.def.spawn;
          const x0=sp.x-14, z0=sp.z-14, N=112, seen=new Uint8Array(N*N), q=[]; const idx=(i,j)=>i*N+j; const free=(x,z)=>!COL.resolve(x,z,0.33).hit;
          const si=Math.round((sp.x-x0)/0.25), sj=Math.round((sp.z-z0)/0.25); seen[idx(si,sj)]=1; q.push(si,sj);
          for (let k=0;k<q.length;k+=2){ const i=q[k], j=q[k+1]; for (const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]) { const I=i+a, J=j+b; if (I<0||J<0||I>=N||J>=N||seen[idx(I,J)]) continue;
            if (!free(x0+I*0.25, z0+J*0.25)) { seen[idx(I,J)]=2; continue; } seen[idx(I,J)]=1; q.push(I,J); } }
          for (const [k,p] of H.spots) { d.PLAYER.x=p.x; d.PLAYER.z=p.z;
            const i=Math.floor((p.x-x0)/0.25), j=Math.floor((p.z-z0)/0.25), ok4=[[0,0],[1,0],[0,1],[1,1]].some(([a,b])=>seen[idx(i+a,j+b)]===1);
            out.sitios[k]={ aviso: C.prompt().replace(/<[^>]+>/g,'').slice(0,50), cual: C.which(), libre: free(p.x,p.z), llega: ok4 }; }
          const cam=d.camera, y=H.def.floor; cam.position.set(sp.x - 2.5, y + 13, sp.z + 4.5); cam.lookAt(sp.x - 2.5, y, sp.z + 4.3); cam.updateMatrixWorld();
          d.PLAYER.interior=keep; return JSON.stringify(out); }""", hid))
        open(f'shots/casa_{hid}_1480.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
        res[hid] = r
        print(hid, json.dumps(r, ensure_ascii=False))
    need = {'viana': {'patio'}, 'adelantado': {'pool', 'jacuzzi'}}
    ok = all(res[h].get('hay') and need[h] <= set(res[h]['sitios']) and
             all(s['aviso'] and s['libre'] and s['llega'] and s['cual'] == k for k, s in res[h]['sitios'].items()) for h in need)
    print('CASAS SEGÚN SU PRECIO', 'OK' if ok else 'FALLA', '· errores', errs[:3])
    if not (ok and not errs):
        raise SystemExit('FALLA: casas según su precio 1.4.80')
