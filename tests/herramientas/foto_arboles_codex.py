"""v1.4.89: los árboles de Codex en el juego: por cada especie (laurel, palmera, pino, árbol de calle, drago pequeño,
mediano y grande), una foto a pie a 9 m del primero que haya (shots/arbol_<especie>.jpg) y otra de lejos (45 m), con los
triángulos que se pintan. Y una vista de una avenida con árboles para comparar (shots/arboles_avenida.jpg).
Uso: herramientas/foto_arboles_codex.py"""
import base64
import json


async def run(pg) -> None:
    await pg.evaluate("(()=>{ document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(3); })()")
    info = json.loads(await pg.evaluate("() => JSON.stringify(window.__arb)"))
    print('ARBOLES', json.dumps(info, ensure_ascii=False)[:900])
    kinds = ['laurel', 'palm', 'pine', 'gen', 'drago', 'dragom', 'dragol']
    for ti, k in enumerate(kinds):
        for tag, dist in (('', 14), ('_lejos', 45)):
            r = await pg.evaluate("""([ti, dist]) => { const d = __dbg, L = d.TREES.filter((q) => q[2] === ti), t = L[Math.floor(L.length / 2)];
              if (!t) return null; const P = d.PLAYER; P.x = t[0] + dist; P.z = t[1] + 2; P.y = d.heightAt(P.x, P.z) + 3; P.vy = 0; __step(30, 1 / 30);
              const cam = d.camera, y = d.heightAt(t[0], t[1]); cam.position.set(t[0] + dist, y + 1.8, t[1] + 2); cam.lookAt(t[0], y + (dist > 20 ? 4 : 3.5), t[1]); cam.updateMatrixWorld();
              d.renderer.info.reset && d.renderer.info.reset(); return [Math.round(t[0]), Math.round(t[1])]; }""", [ti, dist])
            if not r:
                print('  sin', k)
                break
            img = await pg.evaluate("window.__snap()")
            tri = await pg.evaluate("() => __dbg.renderer.info.render.triangles")
            open(f'shots/arbol_{k}{tag}.jpg', 'wb').write(base64.b64decode(img.split(',')[1]))
            print('  ', k + tag, r, 'triangulos', tri)
    print('FOTOS ARBOLES OK')
