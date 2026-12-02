"""v1.4.85: un edificio de DATA.B por su semilla (b[5], la del OSM en data.json): dónde está en el juego, cuántos puntos le
quedan y su caja. Uso: herramientas/sonda_edificio_id.py SEMILLA"""
import json
import sys


async def run(pg) -> None:
    sd = int(sys.argv[2])
    r = json.loads(await pg.evaluate("""(sd) => { const d = __dbg;
      return JSON.stringify(d.DATA.B.map((b, i) => [i, b]).filter(([, b]) => b[5] === sd).map(([i, b]) => {
        const c = b[6] || []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (let k = 0; k < c.length; k += 2) { x0 = Math.min(x0, c[k]); x1 = Math.max(x1, c[k]); z0 = Math.min(z0, c[k + 1]); z1 = Math.max(z1, c[k + 1]); }
        return { i, h10: b[0], estilo: b[1], plantas: b[2], puntos: c.length / 2, caja: [Math.round(x0), Math.round(z0), Math.round(x1), Math.round(z1)] }; })); }""", sd))
    print('EDIFICIO SEMILLA', sd, json.dumps(r))
