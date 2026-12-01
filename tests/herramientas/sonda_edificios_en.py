"""v1.4.66 (Jonay, 1-dic, Calle Teobaldo Power X −788, Y −461: «este edificio invade la calzada… ¿por qué pasa?»): los
edificios de DATA.B cerca de un punto, con su índice (el «edificio #N» del auditor), su área, plantas y estilo, y cuánto
se mete cada uno en las calzadas de alrededor (muestras por su contorno: distancia al eje menos medio ancho; negativa =
dentro de la calzada). Uso: herramientas/sonda_edificios_en.py x z [radio]"""
import json
import sys


async def run(pg) -> None:
    x, z = float(sys.argv[2]), float(sys.argv[3])
    radio = float(sys.argv[4]) if len(sys.argv) > 4 else 40
    r = await pg.evaluate("""([x, z, R]) => { const D = __dbg, out = [];
      const segDist = (px, pz, c) => { let bd = 1e9;
        for (let i = 0; i + 3 < c.length; i += 2) { const ax = c[i], az = c[i + 1], ex = c[i + 2] - ax, ez = c[i + 3] - az,
            L2 = ex * ex + ez * ez || 1, t = Math.max(0, Math.min(1, ((px - ax) * ex + (pz - az) * ez) / L2));
          bd = Math.min(bd, Math.hypot(px - ax - ex * t, pz - az - ez * t)); }
        return bd; };
      const roads = [];
      D.DATA.R.forEach((rd, ri) => { if (rd[0] > 13) return; if (segDist(x, z, rd[4]) < R + 60) roads.push([ri, rd]); });
      D.DATA.B.forEach((b, bi) => { const c = b[6]; let near = 1e9;
        for (let i = 0; i < c.length; i += 2) near = Math.min(near, Math.hypot(c[i] - x, c[i + 1] - z));
        if (near > R) return;
        let worst = 1e9, where = null, road = null;
        const n = c.length / 2;
        for (let i = 0; i < n; i++) { const j = (i + 1) % n;
          for (let s = 0; s <= 8; s++) { const px = c[2 * i] + (c[2 * j] - c[2 * i]) * s / 8, pz = c[2 * i + 1] + (c[2 * j + 1] - c[2 * i + 1]) * s / 8;
            for (const [ri, rd] of roads) { const d = segDist(px, pz, rd[4]) - rd[2] / 2;
              if (d < worst) { worst = d; where = [Math.round(px), Math.round(pz)]; road = { ri, tipo: rd[0], nombre: rd[1] >= 0 ? D.DATA.S[rd[1]] : '', ancho: rd[2] }; } } } }
        let area = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; area += c[2 * i] * c[2 * j + 1] - c[2 * j] * c[2 * i + 1]; }
        out.push({ bi, area: Math.round(Math.abs(area) / 2), h10: b[0], estilo: b[1], plantas: b[2], nombre: b[4] >= 0 ? D.DATA.S[b[4]] : '', cerca: +near.toFixed(1),
          invasion: +(-worst).toFixed(2), donde: where, calle: road, extra: b.length > 7 ? b.slice(7).map((v) => typeof v === 'object' ? '[obj]' : v) : [] }); });
      return JSON.stringify(out.sort((p, q) => q.invasion - p.invasion)); }""", [x, z, radio])
    for q in json.loads(r):
        print('EDIFICIO', q)
