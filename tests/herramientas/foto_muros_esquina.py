"""v1.4.76: fotos de los muros nuevos de esquina (de la última casa hasta la calle de al lado, cascoSolares en 05y_muros.js)
para que Jonay los vea: N al azar de window.__solaresEsquina (con semilla) más la Calle San Antonio. La cámara a 1,7 m en
la acera de enfrente, mirando al centro del muro. Fotos en shots/muro_esquina_<i>.jpg y la lista en la salida.
Uso: herramientas/foto_muros_esquina.py [N]"""
import base64
import json
import os
import sys


async def run(pg) -> None:
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 6
    os.makedirs('shots', exist_ok=True)
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=11; __step(2);})()")
    L = json.loads(await pg.evaluate("JSON.stringify(window.__solaresEsquina || [])"))
    print('MUROS DE ESQUINA', len(L), 'm en total', round(sum(q[5] for q in L)))
    pick = [q for q in L if abs(q[1] + 592) < 5 and abs(q[2] + 293) < 5][:1]
    step = max(1, len(L) // n)
    pick += L[::step][:n]
    for i, (ri, ax, az, bx, bz, ln) in enumerate(pick):
        name = (await pg.evaluate("(ri)=>__dbg.STR[__dbg.DATA.R[ri][1]] || ''", ri))
        mx, mz = (ax + bx) / 2, (az + bz) / 2
        await pg.evaluate("""([mx, mz, ax, az, bx, bz]) => { const d = __dbg, P = d.PLAYER, cam = d.camera;
          const ux = bx - ax, uz = bz - az, l = Math.hypot(ux, uz) || 1, nx = -uz / l, nz = ux / l;
          // the camera on the other side of the street: try both normals, the one farther from the wall's ground
          let cx = mx + nx * 12, cz = mz + nz * 12; if (d.inAnyBuilding(cx, cz)) { cx = mx - nx * 12; cz = mz - nz * 12; }
          P.x = cx; P.z = cz; __step(3);
          cam.position.set(cx, d.heightAt(cx, cz) + 1.7, cz); cam.lookAt(mx, d.heightAt(mx, mz) + 1.4, mz); cam.updateMatrixWorld(); }""",
                          [mx, mz, ax, az, bx, bz])
        img = await pg.evaluate("window.__snap()")
        open(f'shots/muro_esquina_{i}.jpg', 'wb').write(base64.b64decode(img.split(',')[1]))
        print(f'  {i}: {name} X {round(mx)}, Y {round(mz)}, {round(ln)} m')
