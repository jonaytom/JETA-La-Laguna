"""v1.4.81: los trozos (vías del OSM) de una calle con su tipo, su ancho, sus puntos y qué entrada a mano (ROAD_LANES) les
toca; y dónde la cruza otra calle. Uso: herramientas/sonda_calle_tramos.py Calle_San_Antonio [Calle_Maya] (los espacios, con _)"""
import json
import sys


async def run(pg) -> None:
    name = sys.argv[2].replace('_', ' ') if len(sys.argv) > 2 else 'Calle San Antonio'
    other = sys.argv[3].replace('_', ' ') if len(sys.argv) > 3 else ''
    r = json.loads(await pg.evaluate("""([name, other]) => { const d = __dbg, R = d.DATA.R, S = d.DATA.S, out = { trozos: [], cruces: [] };
      R.forEach((rd, ri) => { if (S[rd[1]] !== name) return; const c = rd[4], pts = [];
        for (let i = 0; i < c.length; i += 2) pts.push([Math.round(c[i]), Math.round(c[i + 1])]);
        const h = d.handPick ? d.handPick(d.ROAD_LANES, rd) : null;
        out.trozos.push({ ri, tipo: rd[0], ancho: rd[2], flags: rd[3], pts, mano: h ? JSON.stringify(h.ln) : null }); });
      if (other) R.forEach((rd, ri) => { if (S[rd[1]] !== other) return; const c = rd[4];
        for (let i = 0; i < c.length; i += 2) for (const t of out.trozos) for (const p of t.pts) if (Math.hypot(p[0] - c[i], p[1] - c[i + 1]) < 1) out.cruces.push([other, ri, p, t.ri]); });
      return JSON.stringify(out); }""", [name, other]))
    print('TRAMOS', name)
    for t in r['trozos']:
        print('  ', json.dumps(t))
    for c in r['cruces']:
        print('  cruce', c)
