"""v1.4.90: en un nudo (X Y), las calles que pasan a menos de R m, con su tipo, si son trinchera (DEP), su hondura (depthOf)
en el punto más cercano y en sus extremos, y el suelo dibujado (carSurfAt) y el terreno en ese punto. Para ver por qué
una calle llega honda a un cruce con otra que está a nivel. Uso: herramientas/sonda_nudo_fondos.py X Y [R]"""
import json
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]]
    x, z, rr = a[0], a[1], (a[2] if len(a) > 2 else 15)
    r = json.loads(await pg.evaluate("""([x, z, rr]) => { const d = __dbg, R = d.DATA.R, out = [];
      R.forEach((rd, ri) => { const c = rd[4]; let best = 1e9, sb = 0, s = 0, bx = 0, bz = 0;
        for (let k = 0; k + 3 < c.length; k += 2) { const ex = c[k + 2] - c[k], ez = c[k + 3] - c[k + 1], L2 = ex * ex + ez * ez || 1, L = Math.sqrt(L2),
          t = Math.max(0, Math.min(1, ((x - c[k]) * ex + (z - c[k + 1]) * ez) / L2)), px = c[k] + ex * t, pz = c[k + 1] + ez * t, dd = Math.hypot(x - px, z - pz);
          if (dd < best) { best = dd; sb = s + L * t; bx = px; bz = pz; } s += L; }
        if (best > rr) return;
        out.push({ ri, nombre: d.STR[rd[1]] || '', tipo: d.DATA.RT[rd[0]], ancho: rd[2], flags: rd[3], dep: d.DEP.has(ri), d: +d.depthOf(ri, sb).toFixed(2),
          d0: +d.depthOf(ri, 0).toFixed(2), d1: +d.depthOf(ri, s).toFixed(2), largo: Math.round(s), en: [Math.round(bx), Math.round(bz)], a: [Math.round(c[0]), Math.round(c[1])], b: [Math.round(c[c.length - 2]), Math.round(c[c.length - 1])],
          suelo: d.carSurfAt ? d.carSurfAt(bx, bz) : null, terreno: +d.heightAt(bx, bz).toFixed(2) }); });
      return JSON.stringify(out); }""", [x, z, rr]))
    print('NUDO', x, z)
    for e in r:
        print('  ', json.dumps(e, ensure_ascii=False))
