# v1.4.75 (Jonay, 25-nov, X −210, Y 39: «gente andando en el aire contra la pared», en el pasaje cubierto): la gente se
# pone en el suelo que pisa, con la misma regla que el jugador (walkGroundY): en la rampa del pasaje (X −206, Y 31, hasta
# 1,3 m por debajo del terreno) y en los caminos sobre un hueco (X 1448, Y 1758).
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, out = [];
      const p = d.PEDS.find((q) => !q.gone) || d.PEDS[0];
      for (const [x, z] of [[-206, 31], [-208, 35], [1448, 1758]]) {
        p.x = x; p.z = z; p._lwT = 0; p._gy = undefined;
        const y = d.pedGroundY(p), w = d.walkGroundY(x, z), t = d.heightAt(x, z) + 0.17;
        out.push({ x, z, gente: +y.toFixed(2), jugador: +w.toFixed(2), terreno: +t.toFixed(2) });
      }
      return JSON.stringify(out); }"""))
    print('suelo de la gente', r)
    ok = all(abs(q['gente'] - q['jugador']) < 0.05 for q in r) and any(abs(q['terreno'] - q['jugador']) > 0.4 for q in r)
    print('GENTE EN EL SUELO', 'OK' if ok else 'FALLA')
    if not ok:
        raise SystemExit('FALLA: suelo de la gente 1.4.75')
