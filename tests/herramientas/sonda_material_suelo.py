"""v1.4.90: qué malla y qué material hay en el suelo de un punto (el primero que toca un rayo de arriba abajo): su nombre,
la clave de MAT si es uno de ellos, el desfase de polígono, si escribe profundidad y su orden de pintado.
Uso: herramientas/sonda_material_suelo.py X Y [X Y …]"""
import json
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]]
    r = json.loads(await pg.evaluate("""(pts) => { const d = __dbg, T = d.THREE, rc = new T.Raycaster(), out = [];
      rc.camera = d.camera;
      const keyOf = (m) => Object.keys(d.MAT).find((k) => d.MAT[k] === m) || '';
      for (let i = 0; i + 1 < pts.length; i += 2) { const x = pts[i], z = pts[i + 1], y = d.heightAt(x, z);
        rc.set(new T.Vector3(x, y + 3, z), new T.Vector3(0, -1, 0)); rc.far = 5; const hs = [];
        d.scene.traverse((m) => { if (!m.isMesh || !m.visible) return; try { m.raycast(rc, hs); } catch (e) {} });
        hs.sort((p, q) => p.distance - q.distance);
        out.push({ x, z, golpes: hs.slice(0, 4).map((h) => { const mt = Array.isArray(h.object.material) ? h.object.material[0] : h.object.material;
          return { y: +h.point.y.toFixed(3), malla: h.object.name || h.object.type, mat: keyOf(mt) || mt.type, mapa: mt.map ? (mt.map.name || mt.map.uuid.slice(0, 6)) : null,
            off: mt.polygonOffset ? [mt.polygonOffsetFactor, mt.polygonOffsetUnits] : null, dw: mt.depthWrite, ro: h.object.renderOrder, transp: mt.transparent, ud: Object.keys(mt.userData || {}) }; }) }); }
      return JSON.stringify(out); }""", a))
    for e in r:
        print('SUELO', json.dumps(e, ensure_ascii=False))
