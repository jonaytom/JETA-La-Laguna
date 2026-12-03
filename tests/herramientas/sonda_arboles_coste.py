"""v1.4.89 (Jonay: «hay versiones para usar según distancia para evitar caídas de fps, intenta que no afecte demasiado al
rendimiento»): triángulos y llamadas que se pintan en varias vistas de la ciudad con árboles, con los árboles de Codex y
con los de antes (?arbolesviejos=1), desde los mismos sitios. Uso: herramientas/sonda_arboles_coste.py [viejos]"""
import json
import sys

VISTAS = [(-569, -333, 0), (-560, -350, 20), (-552, 240, 90), (-507, 374, 180), (134, -633, 0), (92, 294, 270), (-300, 100, 45)]


async def medir(pg) -> list:
    await pg.evaluate("(()=>{ document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(3); })()")
    out = []
    for x, z, h in VISTAS:
        r = await pg.evaluate("""([x, z, h]) => { const d = __dbg, P = d.PLAYER; P.x = x; P.z = z; P.y = d.heightAt(x, z) + 3; P.vy = 0; __step(30, 1 / 30);
          const a = h * Math.PI / 180, cam = d.camera, y = d.heightAt(x, z); cam.position.set(x - Math.sin(a) * 8, y + 3, z - Math.cos(a) * 8); cam.lookAt(x + Math.sin(a) * 30, y + 2, z + Math.cos(a) * 30); cam.updateMatrixWorld();
          window.__snap(); const i = d.renderer.info.render; return [i.triangles, i.calls]; }""", [x, z, h])
        out.append(r)
    return out


async def run(pg) -> None:
    # (herramientas/sonda_arboles_coste.py [viejos]: each mode in its own load, so it fits in the test's time)
    viejos = 'viejos' in sys.argv[2:]
    if viejos:
        await pg.goto('http://localhost:8765/test.html?q=baja&arbolesviejos=1')
        await pg.wait_for_function('window.__GAME_READY', timeout=180000)
        await pg.wait_for_timeout(1500)
    r = await medir(pg)
    for v, a in zip(VISTAS, r):
        print('  VISTA', v, a)
    print('ARBOLES COSTE', 'viejos' if viejos else 'nuevos', json.dumps({'triangulos': sum(t for t, _ in r), 'llamadas': sum(c for _, c in r)}))
