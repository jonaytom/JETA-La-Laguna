"""v1.4.75 (Jonay, 25-nov, X −210, Y 39: «gente andando en el aire contra la pared» en un pasaje cubierto): la gente se
pone a la altura del terreno (heightAt) y el jugador a la del suelo que pisa (pasajes bajos, túneles, rampas: lowAt, y
los caminos sobre un hueco: surfAt). Esta sonda recorre los caminos de la gente por todo el mapa cada 2 m y cuenta los
sitios donde las dos alturas difieren más de 0,4 m, con ejemplos. Uso: herramientas/sonda_peds_suelo.py"""
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""() => { const d = __dbg; const out = { tramos: 0, puntos: 0, aire: 0, hundido: 0, ej_aire: [], ej_hundido: [] };
      const walk = (x, z) => { const g = d.heightAt(x, z) + 0.17, lw = d.lowAt(x, z, g); if (lw) return lw.y;
        const sf = d.surfAt(x, z); return Math.max(g, sf - g + 0.17 < 1.6 ? sf + 0.07 : -1e9); };
      const pedY = (x, z) => (d.pedGroundY ? d.pedGroundY(x, z, d.heightAt(x, z) + 0.17) : d.heightAt(x, z) + 0.17);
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
      return JSON.stringify(out); }"""))
    print('PEDS SUELO', r)
