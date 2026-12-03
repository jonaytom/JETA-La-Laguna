"""v1.4.89 (Jonay, 3-dic, Plaza de la Concepción X −541, Y −366: «el hud de los pies vuelve a fallar en esta textura, en
carretera va bien»): en cada punto pone al jugador, deja que la brújula de los pies se coloque y mira con rayos hacia abajo
qué malla dibujada hay debajo del aro (en su centro y en ocho puntos de su borde): si alguna queda por encima del aro, lo
tapa. Uso: herramientas/sonda_aro_pies.py [X Y …]"""
import json
import sys


async def run(pg) -> None:
    pts = [float(a) for a in sys.argv[2:]] or [-541, -366]
    await pg.evaluate("(()=>{window.__manual=true; document.getElementById('menu').style.display='none'; __dbg.GAME.state='play'; __step(2);})()")
    r = json.loads(await pg.evaluate("""(pts) => { const d = __dbg, P = d.PLAYER, out = [], T = d.THREE || THREE;
      const rc = new T.Raycaster(), dn = new T.Vector3(0, -1, 0), o = new T.Vector3();
      for (let i = 0; i + 1 < pts.length; i += 2) { const x = pts[i], z = pts[i + 1];
        P.x = x; P.z = z; P.y = d.heightAt(x, z) + 3; P.vy = 0; __step(30, 1 / 30);
        const top = [];
        for (let k = 0; k < 9; k++) { const a = k * Math.PI / 4, rr = k === 8 ? 0 : 0.4;
          o.set(P.x + Math.sin(a) * rr, P.y + 1.2, P.z + Math.cos(a) * rr); rc.set(o, dn); rc.far = 3; rc.camera = d.camera;
          const hs = []; let sinDatos = 0; d.scene.traverse((m) => { if (!m.isMesh || !m.visible) return; try { m.raycast(rc, hs); } catch (e) { sinDatos++; } }); hs.sort((p, q) => p.distance - q.distance); const h = hs.find((q) => q.object.visible && q.object.isMesh && !q.object.isSkinnedMesh && q.point.y < P.y + 0.5);
          top.push(h ? { y: +h.point.y.toFixed(3), m: (h.object.name || h.object.material?.name || h.object.type), sin_datos: sinDatos } : { sin_datos: sinDatos }); }
        out.push({ x, z, terreno: +d.heightAt(x, z).toFixed(3), csurf: d.carSurfAt(x, z), pies: +(P.y - 0.17).toFixed(3), aro: +(P.y + 0.04).toFixed(3), suelo_dibujado: top }); }
      return JSON.stringify(out); }""", pts))
    print('ARO DE LOS PIES')
    for q in r:
        print('  ', json.dumps(q, ensure_ascii=False))
