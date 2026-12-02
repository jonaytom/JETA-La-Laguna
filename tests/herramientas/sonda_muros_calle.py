"""v1.4.76 (Jonay, 1-dic: «la regla de tapar zonas con muros… poniendo muros donde no debe y no poniendo donde sí hay, como
la calle San Antonio», X −613, Y −274): por qué la regla de los solares del casco (cascoSolares, 05y_muros.js) pone o no
un muro a lo largo de la calle más cercana a un punto, cada 1,5 m y a cada lado. Códigos: «.» muro posible, D fuera del
casco o de lo denso, B edificio, C calzada, P pavimento detrás, O plaza/parque/aparcamiento detrás, N otra calle; «|»
cambio de tramo. Uso: herramientas/sonda_muros_calle.py X Y"""
import json
import sys


async def run(pg) -> None:
    x, z = float(sys.argv[2]), float(sys.argv[3])
    r = json.loads(await pg.evaluate("""([x, z]) => { const d = __dbg, rn = d.ROADSEG.nearest(x, z, (q) => q[0] >= 3 && q[0] <= 12);
      if (!rn) return JSON.stringify({ calle: null });
      const rd = d.DATA.R[rn.ri];
      const near = []; for (let i = 0; i < d.COL.segs.length; i += 4) { const id = i / 4; const kd = d.COL.segKind.get(id); if (!kd) continue;
        if (Math.hypot(d.COL.segs[i] - x, d.COL.segs[i + 1] - z) < 60) near.push([kd, Math.round(d.COL.segs[i]), Math.round(d.COL.segs[i + 1]), Math.round(d.COL.segs[i + 2]), Math.round(d.COL.segs[i + 3])]); }
      return JSON.stringify({ solares: window.__solares, muros_cerca: near.length, ej: near.slice(0, 6), calle: d.STR[rd[1]] || '', ri: rn.ri, tipo: rd[0], ancho: rd[2], flags: rd[3], lados: d.solaresWhy(rn.ri) }); }""", [x, z]))
    print('MUROS CALLE', x, z, json.dumps({k: v for k, v in r.items() if k != 'lados'}, ensure_ascii=False))
    for k, v in (r.get('lados') or {}).items():
        print(f"  {k} {v['desde']} → {v['hasta']}: {v['s']}")
