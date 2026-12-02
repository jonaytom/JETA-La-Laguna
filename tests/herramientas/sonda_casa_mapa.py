"""v1.4.77: mapa en texto de una casa (12l_casa.js), cada 0,25 m: «#» no se puede estar (choque con el radio del cuerpo,
0,33 m), «.» se llega andando desde la entrada, «o» libre pero sin llegar, letras: los sitios de uso. Uso:
herramientas/sonda_casa_mapa.py [herradores|sanagustin|viana|adelantado]"""
import json
import sys


async def run(pg) -> None:
    hid = sys.argv[2] if len(sys.argv) > 2 else 'herradores'
    rows = json.loads(await pg.evaluate("""(hid) => { const d = __dbg, H = d.CASA.HOMES[hid], COL = d.COL, sp = H.def.spawn, P = H.P;
      const x0 = sp.x - 0.8 - P.w / 2, z0 = sp.z - (-P.d / 2 + 1.4) - P.d / 2, NX = Math.round(P.w / 0.25) + 1, NZ = Math.round(P.d / 0.25) + 1;
      const free = (x, z) => !COL.resolve(x, z, 0.33).hit, st = new Uint8Array(NX * NZ), q = [];
      for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) st[i * NZ + j] = free(x0 + i * 0.25, z0 + j * 0.25) ? 1 : 0;
      const si = Math.round((sp.x - x0) / 0.25), sj = Math.round((sp.z - z0) / 0.25); if (st[si * NZ + sj] === 1) { st[si * NZ + sj] = 2; q.push(si, sj); }
      for (let k = 0; k < q.length; k += 2) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = q[k] + a, J = q[k + 1] + b;
        if (I < 0 || J < 0 || I >= NX || J >= NZ || st[I * NZ + J] !== 1) continue; st[I * NZ + J] = 2; q.push(I, J); }
      const out = [];
      for (let j = NZ - 1; j >= 0; j--) { let s = ''; for (let i = 0; i < NX; i++) { let c = st[i * NZ + j] === 0 ? '#' : st[i * NZ + j] === 2 ? '.' : 'o';
        for (const [k, p] of H.spots) if (Math.abs(p.x - x0 - i * 0.25) < 0.13 && Math.abs(p.z - z0 - j * 0.25) < 0.13) c = k[0].toUpperCase(); s += c; } out.push(s); }
      return JSON.stringify(out); }""", hid))
    print('CASA', hid, '(arriba: el fondo; abajo: la puerta)')
    for s in rows:
        print('  ' + s)
