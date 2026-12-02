# v1.4.74 (Jonay, 23-nov: el perseguido por el centro de la calzada; el tráfico gira como los perseguidos, no pivotando):
# 1) el carril de un coche de misión (missionLaneOff) en una calle estrecha de un sentido no lo saca de la calzada, y en una
# ancha es 1,6 m; 2) con el tráfico andando un rato, ningún coche del tráfico gira más deprisa de lo que deja su velocidad
# (0,45 + 0,3·v rad/s, v hasta 12 m/s).
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, R = d.DATA.R, out = {};
      document.getElementById('menu').style.display = 'none'; d.GAME.state = 'play'; window.__manual = true;
      // 1) a narrow street (one-way, 3,2–4 m) and a wide one: a fake car on each, at the middle of the way
      const find = (f) => { const ri = R.findIndex(f); if (ri < 0) return null; const c = R[ri][4], k = (c.length >> 2) << 1; return { ri, w: R[ri][2], x: c[k], z: c[k + 1] }; };
      const n = find((r) => r[0] >= 9 && r[0] <= 10 && (r[3] & 1) && r[2] <= 3.5), w = find((r) => r[0] <= 6 && r[2] >= 9);
      const off = (q) => d.missionLaneOff({ x: q.x, z: q.z, _lnT: 0, _lnOff: -1 });
      out.estrecha = n && { ancho: n.w, carril: +off(n).toFixed(2) };
      out.ancha = w && { ancho: w.w, carril: +off(w).toFixed(2) };
      // 2) the traffic for a while: the fastest turn of each car against what its speed allows
      let peor = 0, n2 = 0;
      const prev = new Map();
      for (let i = 0; i < 600; i++) {
        __step(1, 1 / 60);
        for (const c of d.CARS) {
          if (c.mode !== 'traffic' || !c.tr) continue;
          const h0 = prev.get(c);
          if (h0 !== undefined) {
            let dh = c.h - h0; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
            const lim = (0.45 + 0.3 * Math.min(c.tr.v, 12)) / 60 + 1e-4;
            peor = Math.max(peor, Math.abs(dh) / lim); n2++;
          }
          prev.set(c, c.h);
        }
      }
      out.giro = { muestras: n2, peor_frente_al_limite: +peor.toFixed(2) };
      return JSON.stringify(out); }"""))
    print('tráfico', r)
    ok1 = r['estrecha'] and r['estrecha']['carril'] <= r['estrecha']['ancho'] / 2 - 1.2 + 0.01 and r['ancha'] and r['ancha']['carril'] == 1.6
    ok2 = r['giro']['muestras'] > 100 and r['giro']['peor_frente_al_limite'] <= 1.05
    print('CARRIL', 'OK' if ok1 else 'FALLA', '· GIRO EN ARCO', 'OK' if ok2 else 'FALLA')
    if not (ok1 and ok2):
        raise SystemExit('FALLA: tráfico 1.4.74')
