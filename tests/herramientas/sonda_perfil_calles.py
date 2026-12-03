"""v1.4.90: el perfil de unas calles (por su número, ri) cerca de un punto: cada 6 m a lo largo de cada una, su hondura
(depthOf), el suelo dibujado (carSurfAt) y el terreno, solo a menos de R m del punto. Para ver a qué altura va cada calzada
en un nudo. Uso: herramientas/sonda_perfil_calles.py X Y R ri [ri …]"""
import json
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]]
    x, z, rr, ris = a[0], a[1], a[2], [int(v) for v in a[3:]]
    r = json.loads(await pg.evaluate("""([x, z, rr, ris]) => { const d = __dbg, out = {};
      for (const ri of ris) { const c = d.DATA.R[ri][4], L = []; let s = 0;
        for (let k = 0; k + 3 < c.length; k += 2) { const l = Math.hypot(c[k + 2] - c[k], c[k + 3] - c[k + 1]);
          for (let u = 0; u < l; u += 6) { const px = c[k] + (c[k + 2] - c[k]) * u / l, pz = c[k + 1] + (c[k + 3] - c[k + 1]) * u / l;
            if (Math.hypot(px - x, pz - z) < rr) L.push([Math.round(px), Math.round(pz), Math.round(s + u), +d.depthOf(ri, s + u).toFixed(1), +(d.carSurfAt(px, pz) ?? -99).toFixed(1), +d.heightAt(px, pz).toFixed(1)]); }
          s += l; }
        out[ri] = L; }
      return JSON.stringify(out); }""", [x, z, rr, ris]))
    for ri, L in r.items():
        print('CALLE', ri, '[x, y, s, hondura, suelo, terreno]')
        for e in L:
            print('   ', e)
