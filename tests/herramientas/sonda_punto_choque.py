"""v1.4.75: qué choques (círculos y tramos de COL), cosas rompibles (BRK) y piezas pequeñas (InstancedMesh) hay a menos de
3 m de un punto. Uso: herramientas/sonda_punto_choque.py X Y"""
import json
import sys


async def run(pg) -> None:
    x, z = float(sys.argv[2]), float(sys.argv[3])
    r = json.loads(await pg.evaluate("""([x, z]) => { const d = __dbg, C = d.COL, T = d.THREE, out = { circulos: [], rompibles: [], piezas: [] };
      for (let i = 0; i < C.circs.length; i += 3) if (Math.hypot(C.circs[i] - x, C.circs[i + 1] - z) < 3) out.circulos.push([+C.circs[i].toFixed(2), +C.circs[i + 1].toFixed(2), C.circs[i + 2], i / 3]);
      for (const e of d.BRK.list) if (Math.hypot(e.x - x, e.z - z) < 3) out.rompibles.push([e.kind, +e.x.toFixed(2), +e.z.toFixed(2), e.cids]);
      const m4 = new T.Matrix4();
      d.scene.traverse((o) => { if (!o.isInstancedMesh) return; const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox;
        if (b.max.y - b.min.y > 4) return;
        for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); m4.premultiply(o.matrixWorld); const e = m4.elements;
          if (Math.hypot(e[12] - x, e[14] - z) < 3) out.piezas.push([(b.max.x - b.min.x).toFixed(1) + 'x' + (b.max.z - b.min.z).toFixed(1), +e[12].toFixed(2), +e[13].toFixed(1), +e[14].toFixed(2), +d.heightAt(e[12], e[14]).toFixed(1), o.parent && o.parent.type]); } });
      out.piezas = out.piezas.slice(0, 30);
      return JSON.stringify(out); }""", [x, z]))
    print('PUNTO', x, z)
    for k, v in r.items():
        print(' ', k, v)
