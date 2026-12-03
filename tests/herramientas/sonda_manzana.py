"""v1.4.89 (manzanas cerradas, 05y_muros.js): el mapa de la rejilla de 1 m alrededor de un punto (. interior de manzana,
# edificio, - calle, f delante de una fachada, espacio fuera del casco) y, para el trozo de interior que hay en el punto, su
tamaño, cuánto de su borde es edificio y calle y si llega al campo. Uso: herramientas/sonda_manzana.py X Y [radio]"""
import json
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]]
    x, z, r = int(a[0]), int(a[1]), int(a[2] if len(a) > 2 else 25)
    res = json.loads(await pg.evaluate("""([x, z, r]) => { const g = __dbg.MANZ.get, ch = ' .#-fc..', rows = [];
      for (let j = z - r; j <= z + r; j++) { let s = ''; for (let i = x - r; i <= x + r; i++) s += (i === x && j === z) ? '@' : ch[g(i, j)] || '?'; rows.push(s); }
      const seen = new Set([x + ',' + z]), cells = [[x, z]]; let nB = 0, nS = 0, open = false;
      if (g(x, z) === 1 || g(x, z) >= 6) for (let q = 0; q < cells.length && cells.length < 60000; q++) { const [cx, cz] = cells[q];
        for (const [dx, dz] of [[1,0],[-1,0],[0,1],[0,-1]]) { const v = g(cx + dx, cz + dz), k = (cx + dx) + ',' + (cz + dz);
          if (v === 1 || v >= 6) { if (!seen.has(k)) { seen.add(k); cells.push([cx + dx, cz + dz]); } } else if (v === 2) nB++; else if (v === 3 || v === 4) nS++; else open = true; } }
      return JSON.stringify({ codigo: g(x, z), celdas: cells.length, borde_edificio: nB, borde_calle: nS, campo: open, rows }); }""", [x, z, r]))
    print('MANZANA', x, z, {k: v for k, v in res.items() if k != 'rows'})
    for row in res['rows']:
        print('   ' + row)
