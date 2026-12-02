"""v1.4.75 (Jonay, 3-nov, X −765, Y −536: el coche atravesaba un banco): de todo lo pequeño que hay por la calle
(InstancedMesh de menos de 4 m de alto y de lado), cuántos tienen las esquinas de su planta fuera de todo choque (COL).
Se agrupa por pieza (tamaño de la planta y color): así salen los bancos con un choque más corto que el banco y lo que no
tiene choque ninguno. Uso: herramientas/sonda_choque_mobiliario.py"""
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, T = d.THREE, COL = d.COL, out = {};
      COL.qy = null; const m4 = new T.Matrix4(), v = new T.Vector3(), seen = new Set();
      d.scene.traverse((o) => {
        if (!o.isInstancedMesh || o.layers.mask === 0 || seen.has(o)) return; seen.add(o);
        const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox;
        const sx = b.max.x - b.min.x, sy = b.max.y - b.min.y, sz = b.max.z - b.min.z;
        if (sy > 4 || sx > 4 || sz > 4 || sy < 0.3 || Math.max(sx, sz) < 0.25) return;
        if (b.min.y > 1.2) return;
        if (o.parent && o.parent !== d.scene && o.parent.type !== 'Group') return; // what hangs above the ground (signs, lamps' heads) is not hit by a car
        const mat = Array.isArray(o.material) ? o.material[0] : o.material;
        const key = sx.toFixed(1) + 'x' + sz.toFixed(1) + ' h' + sy.toFixed(1) + ' #' + (mat && mat.color ? mat.color.getHexString() : '?');
        const e = out[key] || (out[key] = { n: 0, sin_choque: 0, a_medias: 0, ej: [], ej_sin: [] });
        const k = 0.8, P = [[0, 0], [b.min.x * k, b.min.z * k], [b.max.x * k, b.min.z * k], [b.min.x * k, b.max.z * k], [b.max.x * k, b.max.z * k]];
        for (let i = 0; i < o.count; i++) {
          o.getMatrixAt(i, m4); m4.premultiply(o.matrixWorld); if (Math.abs(m4.elements[0]) + Math.abs(m4.elements[10]) < 1e-3) continue;
          if (m4.elements[13] - d.heightAt(m4.elements[12], m4.elements[14]) > 2) continue; // (on a roof)
          let dentro = 0;
          for (const [px, pz] of P) { v.set(px, 0, pz).applyMatrix4(m4); if (COL.resolve(v.x, v.z, 0.02).hit) dentro++; }
          e.n++;
          if (dentro === 0) { e.sin_choque++; if (e.ej_sin.length < 4) { v.set(0, 0, 0).applyMatrix4(m4); e.ej_sin.push([Math.round(v.x), Math.round(v.z), +(v.y - d.heightAt(v.x, v.z)).toFixed(1)]); } } else if (dentro < P.length) e.a_medias++;
          if (dentro < P.length && e.ej.length < 3) { v.set(0, 0, 0).applyMatrix4(m4); e.ej.push([Math.round(v.x), Math.round(v.z)]); }
        }
      });
      const l = Object.entries(out).filter(([, e]) => e.sin_choque + e.a_medias > 0).sort((a, b) => (b[1].sin_choque + b[1].a_medias) - (a[1].sin_choque + a[1].a_medias));
      return JSON.stringify(l.slice(0, 40)); }"""))
    print('MOBILIARIO SIN CHOQUE (pieza: total, sin choque, a medias, ejemplos X Y)')
    for k, e in r:
        print(f"  {k}: {e['n']}, {e['sin_choque']}, {e['a_medias']}, {e['ej']}, sin: {e['ej_sin']}")
