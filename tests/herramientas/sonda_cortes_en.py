"""v1.4.66 (Jonay, 1-dic: un foso redondo y un muro en mitad de la Autopista del Norte, X −795, Y 208): los cortes
(trincheras, TCUTS: [ax, az, bx, bz, radio, grupo, …]) que pasan cerca de un punto, con su grupo, sus extremos y su
radio, y qué calles pasan por sus extremos. Uso: herramientas/sonda_cortes_en.py x z [radio]"""
import json
import sys


async def run(pg) -> None:
    x, z = float(sys.argv[2]), float(sys.argv[3])
    radio = float(sys.argv[4]) if len(sys.argv) > 4 else 20
    r = await pg.evaluate("""([x, z, R]) => { const D = __dbg, out = [];
      D.TCUTS.forEach((c, i) => { const [ax, az, bx, bz, w] = c, ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1,
          t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / L2)), d = Math.hypot(x - ax - ex * t, z - az - ez * t);
        if (d < R + w) out.push({ i, grupo: c[5], a: [Math.round(ax), Math.round(az)], b: [Math.round(bx), Math.round(bz)],
          radio: +w.toFixed(1), largo: +Math.sqrt(L2).toFixed(1), dist: +d.toFixed(1), resto: c.slice(6).map((v) => typeof v === 'number' ? +v.toFixed(2) : v) }); });
      return JSON.stringify(out.sort((p, q) => p.dist - q.dist).slice(0, 30)); }""", [x, z, radio])
    for q in json.loads(r):
        print('CORTE', q)
