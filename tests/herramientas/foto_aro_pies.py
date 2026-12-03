"""v1.4.89 (Jonay, 3-dic: «el hud de los pies vuelve a fallar en esta textura», Plaza de la Concepción): pone al jugador en
cada punto, deja colocarse la brújula de los pies y saca una foto desde arriba (shots/aro_pies_<X>_<Y>.jpg).
Uso: herramientas/foto_aro_pies.py [X Y …]"""
import base64
import sys


async def run(pg) -> None:
    pts = [float(a) for a in sys.argv[2:]] or [-541, -366, -564, -344]
    await pg.evaluate("(()=>{ document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(3); })()")
    for i in range(0, len(pts) - 1, 2):
        x, z = pts[i], pts[i + 1]
        await pg.evaluate("""([x, z]) => { const d = __dbg, P = d.PLAYER; P.x = x; P.z = z; P.y = d.heightAt(x, z) + 3; P.vy = 0; __step(40, 1 / 30);
          const cam = d.camera; cam.position.set(P.x + 2.2, P.y + 3.2, P.z + 2.2); cam.lookAt(P.x, P.y - 0.2, P.z); cam.updateMatrixWorld(); }""", [x, z])
        open(f'shots/aro_pies_{int(x)}_{int(z)}.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('FOTOS ARO OK')
