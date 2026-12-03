"""v1.4.90: una foto con la cámara donde se diga: desde X Y a una altura sobre el suelo dibujado, mirando a otro X Y
(shots/camara_<n>.jpg). Uso: herramientas/foto_camara.py X Y altura Xmira Ymira [X Y altura Xmira Ymira …]"""
import base64
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]]
    await pg.evaluate("(()=>{ document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(3); })()")
    for n, i in enumerate(range(0, len(a) - 4, 5)):
        x, z, h, tx, tz = a[i:i + 5]
        await pg.evaluate("""([x, z, h, tx, tz]) => { const d = __dbg, P = d.PLAYER; P.x = x; P.z = z; P.y = d.heightAt(x, z) + 3; P.vy = 0; __step(30, 1 / 30);
          const g = (q, w) => Math.max(d.heightAt(q, w), d.carSurfAt(q, w) ?? -1e9), cam = d.camera; cam.position.set(x, g(x, z) + h, z); cam.lookAt(tx, g(tx, tz) + 1, tz); cam.updateMatrixWorld(); }""", [x, z, h, tx, tz])
        open(f'shots/camara_{n}.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('FOTOS CAMARA OK')
