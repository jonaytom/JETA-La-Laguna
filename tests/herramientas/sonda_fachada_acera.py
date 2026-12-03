"""v1.4.89 (Jonay, 3-dic, C. Maya X −598, Y −181: «los edificios deberían seguir el perímetro de la manzana, no tener unos
que sobresalgan de golpe e irrumpan en la acera»): en todo el mapa, los edificios ya hechos (BUILD) cuya planta se mete
por delante de la línea de fachadas de una calle con acera (frontK, 04b_recorte.js), cuánto y por qué no se recortó
(RCLIP.mandanKept: el recorte dejaba menos del 40 %). Salida: shots/sonda_fachada_acera.json y un resumen.
Uso: herramientas/sonda_fachada_acera.py [X Y radio]"""
import json
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]]
    foco = a if len(a) >= 3 else None
    r = json.loads(await pg.evaluate("""(foco) => { const D = __dbg, G = D.RCLIP, out = [];
      const kept = new Set((G.mandanKept || []).map((k) => k[0] + ',' + k[1]));
      for (const b of D.BUILD) { const P = b.pts; if (!P || P.length < 3) continue;
        let cx = 0, cz = 0; for (const p of P) { cx += p[0] / P.length; cz += p[1] / P.length; }
        if (foco && Math.hypot(cx - foco[0], cz - foco[1]) > foco[2]) continue;
        const ids = new Set();
        for (const p of P) for (const id of G.m2.get(Math.floor(p[0] / G.CS) * 100003 + Math.floor(p[1] / G.CS)) || []) ids.add(id);
        let worst = 0, wx = 0, wz = 0, calle = '';
        for (const id of ids) { const s = G.raw[id]; if (!s.car || !D.hasSidewalk(s.ri)) continue;
          const { k } = D.frontK(s, cx, cz), nx = -s.uz, nz = s.ux;
          for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length];
            for (const t of [0, 0.25, 0.5, 0.75]) { const x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t,
                u = (x - s.ax) * s.ux + (z - s.az) * s.uz; if (u < 0.5 || u > s.L - 0.5) continue;
              const dd = k - Math.abs((x - s.ax) * nx + (z - s.az) * nz);
              if (dd > worst && dd < k) { worst = dd; wx = x; wz = z; calle = D.STR[D.DATA.R[s.ri][1]] || ''; } } } }
        if (worst > 0.3) out.push([Math.round(wx), Math.round(wz), +worst.toFixed(2), calle, kept.has(Math.round(cx) + ',' + Math.round(cz)) ? 'sin recortar (<40 %)' : '', b.style ?? null]); }
      out.sort((p, q) => q[2] - p[2]);
      return JSON.stringify(out); }""", foco))
    open('shots/sonda_fachada_acera.json', 'w', encoding='utf-8').write(json.dumps(r, ensure_ascii=False))
    print('FACHADA ACERA', len(r), 'edificios por delante de la línea de fachadas (> 0,3 m)')
    for e in r[:25]:
        print('  ', json.dumps(e, ensure_ascii=False))
