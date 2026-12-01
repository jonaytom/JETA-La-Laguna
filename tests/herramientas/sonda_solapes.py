"""v1.4.66 (Jonay, 1-dic, Calle El Pozo X −660, Y −422: «este edificio se ve de una textura y al girar un pelín la cámara
se ve verde… hace flick»): dos edificios en el mismo sitio (fachadas en el mismo plano: la tarjeta pinta uno u otro según
el ángulo). Busca en todo el mapa las parejas de DATA.B cuyas plantas se solapan más de un 20 % de la menor (muestreo
cada metro), con sus índices, áreas, plantas y estilos. Uso: herramientas/sonda_solapes.py [mínimo_% = 20] [x y radio]
(con x y radio, solo las parejas de esa zona)"""
import collections
import json
import sys


async def run(pg) -> None:
    minimo = float(sys.argv[2]) if len(sys.argv) > 2 else 20
    zona = [float(v) for v in sys.argv[3:6]] if len(sys.argv) > 5 else None
    r = json.loads(await pg.evaluate("""(minimo) => { const B = __dbg.DATA.B, CS = 50, grid = new Map(), box = [];
      const pip = (x, z, c) => { let o = false; const n = c.length / 2;
        for (let i = 0, j = n - 1; i < n; j = i++) { const ax = c[2 * i], az = c[2 * i + 1], bx = c[2 * j], bz = c[2 * j + 1];
          if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) o = !o; } return o; };
      const area = (c) => { let a = 0; const n = c.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; a += c[2 * i] * c[2 * j + 1] - c[2 * j] * c[2 * i + 1]; } return Math.abs(a) / 2; };
      B.forEach((b, i) => { const c = b[6]; let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
        for (let k = 0; k < c.length; k += 2) { x0 = Math.min(x0, c[k]); x1 = Math.max(x1, c[k]); z0 = Math.min(z0, c[k + 1]); z1 = Math.max(z1, c[k + 1]); }
        box[i] = [x0, z0, x1, z1, area(c)];
        for (let gx = Math.floor(x0 / CS); gx <= Math.floor(x1 / CS); gx++) for (let gz = Math.floor(z0 / CS); gz <= Math.floor(z1 / CS); gz++) {
          const k = gx + ',' + gz; let L = grid.get(k); if (!L) grid.set(k, (L = [])); L.push(i); } });
      const seen = new Set(), out = [];
      for (const L of grid.values()) for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) {
        const i = Math.min(L[a], L[b]), j = Math.max(L[a], L[b]), key = i * 1e6 + j;
        if (seen.has(key)) continue; seen.add(key);
        const A = box[i], C = box[j], ox0 = Math.max(A[0], C[0]), oz0 = Math.max(A[1], C[1]), ox1 = Math.min(A[2], C[2]), oz1 = Math.min(A[3], C[3]);
        if (ox1 - ox0 < 1 || oz1 - oz0 < 1) continue;
        let n = 0;
        for (let x = ox0 + 0.5; x < ox1; x += 1) for (let z = oz0 + 0.5; z < oz1; z += 1) if (pip(x, z, B[i][6]) && pip(x, z, B[j][6])) n++;
        const pct = 100 * n / Math.max(1, Math.min(A[4], C[4]));
        if (pct >= minimo) out.push({ a: i, b: j, solape_m2: n, pct: Math.round(pct), areas: [Math.round(A[4]), Math.round(C[4])],
          plantas: [B[i][2], B[j][2]], estilos: [B[i][1], B[j][1]], x: Math.round((ox0 + ox1) / 2), y: Math.round((oz0 + oz1) / 2) }); }
      return JSON.stringify({ total: B.length, parejas: out }); }""", minimo))
    P = r['parejas']
    if zona:
        P = [p for p in P if (p['x'] - zona[0]) ** 2 + (p['y'] - zona[1]) ** 2 < zona[2] ** 2]
    print('edificios', r['total'], '· parejas que se solapan más del %d %%: %d' % (minimo, len(P)))
    # where the second of each pair comes from: DATA.B is built in order (OSM first, then the additions), so a high index is a late addition
    tramos = collections.Counter((p['b'] // 1000) * 1000 for p in P)
    print('  índice del segundo, por miles:', dict(sorted(tramos.items())))
    for p in sorted(P, key=lambda q: -q['solape_m2'])[:40]:
        print('SOLAPE', p)
