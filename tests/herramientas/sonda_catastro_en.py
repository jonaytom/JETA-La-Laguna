"""v1.4.85 (Jonay, 2-dic, X −163, Y 176: «aquí estoy seguro de que hay un edificio en la realidad»): qué pasa con los edificios
de un punto: si están en lo que se añade del Catastro (DATA.CB), si caen en un sitio hecho a mano (handMade) y si quedan
en el juego (DATA.B), y qué edificios hay en el juego a menos de 15 m. Uso: herramientas/sonda_catastro_en.py X Y"""
import json
import sys


async def run(pg) -> None:
    x, z = float(sys.argv[2]), float(sys.argv[3])
    r = json.loads(await pg.evaluate("""([x, z]) => { const d = __dbg, out = {};
      const pip = (px, pz, c) => { let ins = false; for (let i = 0, j = c.length - 2; i < c.length; j = i, i += 2) { const xi = c[i], zi = c[i + 1], xj = c[j], zj = c[j + 1];
        if ((zi > pz) !== (zj > pz) && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) ins = !ins; } return ins; };
      out.en_CB = (d.DATA.CB || []).filter((e) => pip(x, z, e[1])).map((e) => ({ plantas: e[0], puntos: e[1].length / 2 }));
      out.en_B = d.DATA.B.filter((b) => b[6] && pip(x, z, b[6])).map((b) => ({ estilo: b[1], plantas: b[2], puntos: b[6].length / 2 }));
      out.hecho_a_mano = d.handMade ? (() => { const H = d.handMade(); return H.hit ? !!H.hit(x, z, [x - 1, z - 1, x + 1, z - 1, x + 1, z + 1, x - 1, z + 1]) : null; })() : 'sin handMade';
      out.cerca_B = d.DATA.B.filter((b) => b[6] && b[6].some((v, i) => i % 2 === 0 && Math.hypot(v - x, b[6][i + 1] - z) < 15)).length;
      return JSON.stringify(out); }""", [x, z]))
    print('CATASTRO EN', x, z, json.dumps(r, ensure_ascii=False))
