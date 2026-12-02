"""v1.4.75 (Jonay, 25-nov, X −210, Y 39: «gente andando en el aire contra la pared» en un pasaje cubierto): la gente se
pone a la altura del terreno (heightAt) y el jugador a la del suelo que pisa (pasajes bajos, túneles, rampas: lowAt, y
los caminos sobre un hueco: surfAt). Esta sonda recorre los caminos de la gente por todo el mapa cada 2 m y cuenta los
sitios donde las dos alturas difieren más de 0,4 m, con ejemplos. Con X Y, además, la rejilla de 1 m de alrededor (8 m).
Uso: herramientas/sonda_peds_suelo.py [X Y]"""
import json
import sys


async def run(pg) -> None:
    pt = [float(sys.argv[2]), float(sys.argv[3])] if len(sys.argv) > 3 else None
    r = json.loads(await pg.evaluate("""(pt) => { const d = __dbg; const out = { tramos: 0, puntos: 0, aire: 0, hundido: 0, ej_aire: [], ej_hundido: [] };
      const walk = (x, z) => { const g = d.heightAt(x, z) + 0.17, lw = d.lowAt(x, z, g); if (lw) return lw.y;
        const sf = d.surfAt(x, z); return Math.max(g, sf - g + 0.17 < 1.6 ? sf + 0.07 : -1e9); };
      const pedY = (x, z) => d.heightAt(x, z) + 0.17; // (how the people stood up to 1.4.74)
      const segs = [];
      for (const W of d.PEDWAYS) { if (W.dead || W.road) continue; for (let k = 0; k + 3 < W.c.length; k += 2) segs.push([W.c[k], W.c[k + 1], W.c[k + 2], W.c[k + 3]]); }
      for (const s of segs) {
        out.tramos++;
        const L = Math.hypot(s[2] - s[0], s[3] - s[1]), n = Math.max(1, Math.ceil(L / 2));
        for (let k = 0; k <= n; k++) {
          const x = s[0] + (s[2] - s[0]) * k / n, z = s[1] + (s[3] - s[1]) * k / n, a = pedY(x, z), b = walk(x, z);
          out.puntos++;
          if (a - b > 0.4) { out.aire++; if (out.ej_aire.length < 8) out.ej_aire.push([Math.round(x), Math.round(z), +(a - b).toFixed(1)]); }
          else if (b - a > 0.4) { out.hundido++; if (out.ej_hundido.length < 8) out.ej_hundido.push([Math.round(x), Math.round(z), +(b - a).toFixed(1)]); }
        }
      }
      if (pt) { out.rejilla = []; for (let j = -8; j <= 8; j += 2) { const row = []; for (let i = -8; i <= 8; i += 2) { const x = pt[0] + i, z = pt[1] + j; row.push(+(pedY(x, z) - walk(x, z)).toFixed(1)); } out.rejilla.push(row.join(' ')); }
        out.cerca = d.PEDS.filter((p) => Math.hypot(p.x - pt[0], p.z - pt[1]) < 25).map((p) => [+p.x.toFixed(1), +p.z.toFixed(1), +(p.H.root.position.y - walk(p.x, p.z)).toFixed(2)]); }
      return JSON.stringify(out); }""", pt))
    print('PEDS SUELO', r)
