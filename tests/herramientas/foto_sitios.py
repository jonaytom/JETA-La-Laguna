"""v1.4.89: fotos desde arriba de varios sitios del mapa (muros, fachadas…), para comprobar a ojo un arreglo en los puntos
que avisó Jonay. Cada sitio: X Y rumbo en grados de la cámara, desde 9 m de altura y 11 m de distancia (rumbo 360: desde arriba, a 70 m)
(shots/sitio_<X>_<Y>_<rumbo>.jpg). Uso: herramientas/foto_sitios.py X Y R X Y R …"""
import base64
import math
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]]
    await pg.evaluate("(()=>{ document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(3); })()")
    for i in range(0, len(a) - 2, 3):
        x, z, h = a[i], a[i + 1], math.radians(a[i + 2])
        await pg.evaluate("""([x, z, h]) => { const d = __dbg, P = d.PLAYER; P.x = x; P.z = z; P.y = d.heightAt(x, z) + 3; P.vy = 0; __step(40, 1 / 30);
          const cam = d.camera, y = d.heightAt(x, z); if (h > 6.2) { cam.position.set(x, y + 70, z + 0.01); cam.lookAt(x, y, z); } else { cam.position.set(x - Math.sin(h) * 11, y + 9, z - Math.cos(h) * 11); cam.lookAt(x, y + 1, z); } cam.updateMatrixWorld(); }""", [x, z, h])
        open(f"shots/sitio_{int(x)}_{int(z)}_{int(a[i + 2])}.jpg", 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('FOTOS SITIOS OK', await pg.evaluate("() => JSON.stringify(window.__manzanas || window.__solares)"))
