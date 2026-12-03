"""v1.4.89: los edificios ya hechos (BUILD) a menos de R m de un punto, con su planta, y las calles cercanas (tipo, ancho,
si llevan acera y su línea de fachadas a cada lado: frontK). Para ver por qué un edificio se mete en la acera.
Uso: herramientas/sonda_edificios_cerca.py X Y [R]"""
import json
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]]
    x, z, rr = a[0], a[1], (a[2] if len(a) > 2 else 20)
    r = json.loads(await pg.evaluate("""([x, z, rr]) => { const D = __dbg, G = D.RCLIP, out = { edificios: [], calles: {} };
      for (const b of D.BUILD) { if (!b.pts || Math.hypot(b.cx - x, b.cz - z) > rr) continue;
        out.edificios.push({ c: [Math.round(b.cx), Math.round(b.cz)], estilo: b.style, nombre: b.name || '', pts: b.pts.map((p) => [+p[0].toFixed(1), +p[1].toFixed(1)]) }); }
      for (const id of G.m2.get(Math.floor(x / G.CS) * 100003 + Math.floor(z / G.CS)) || []) { const s = G.raw[id], rd = D.DATA.R[s.ri];
        const u = (x - s.ax) * s.ux + (z - s.az) * s.uz; if (u < -25 || u > s.L + 25) continue;
        const sd = (x - s.ax) * -s.uz + (z - s.az) * s.ux; if (Math.abs(sd) > rr) continue;
        const k = s.ri + ' ' + (D.STR[rd[1]] || '');
        const kL = D.frontK(s, s.ax - s.uz * 5, s.az + s.ux * 5).k, kR = D.frontK(s, s.ax + s.uz * 5, s.az - s.ux * 5).k;
        (out.calles[k] = out.calles[k] || []).push({ a: [+s.ax.toFixed(1), +s.az.toFixed(1)], L: +s.L.toFixed(1), tipo: rd[0], ancho: rd[2], acera: D.hasSidewalk(s.ri), fachada_izq: +kL.toFixed(2), fachada_der: +kR.toFixed(2), u: [+s.ux.toFixed(2), +s.uz.toFixed(2)] }); }
      return JSON.stringify(out); }""", [x, z, rr]))
    print('EDIFICIOS CERCA', x, z)
    for e in r['edificios']:
        print('  ', json.dumps(e, ensure_ascii=False))
    for k, v in r['calles'].items():
        print('  CALLE', k, json.dumps(v, ensure_ascii=False))
