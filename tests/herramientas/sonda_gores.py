"""v1.4.90: las tiras entre calles hundidas que van juntas (buildGores, 04_world.js): cuántas hay y las que pasan cerca de
un punto. Uso: herramientas/sonda_gores.py [X Y]"""
import json
import sys


async def run(pg) -> None:
    a = [float(v) for v in sys.argv[2:]] or [-793, 209]
    r = await pg.evaluate("""([x, z]) => { const G = window.__gores || null, S = (__dbg.GORE && __dbg.GORE.strips) || [];
      const cerca = S.filter((st) => st.some((q) => Math.hypot(q[0] - x, q[1] - z) < 40)).map((st) => [st.length, st[0].map((v) => Math.round(v)), st[st.length - 1].map((v) => Math.round(v))]);
      return JSON.stringify({ G, cerca }); }""", a)
    print('GORES', r)
