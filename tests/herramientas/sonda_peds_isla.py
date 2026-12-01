"""v1.4.67 (Jonay, Plaza del Doctor Olivera X −537, Y −304: la gente se encerraba en un trozo suelto de acera): cuántos
caminos de la gente quedan muertos por estar en un grupo suelto de menos de 40 m (window.__pedIslas, 09_peds.js), y si
alguien aparece a menos de 20 m de un punto en 30 intentos. Uso: herramientas/sonda_peds_isla.py [x y]"""
import json
import sys


async def run(pg) -> None:
    x, z = (float(sys.argv[2]), float(sys.argv[3])) if len(sys.argv) > 3 else (-537.0, -304.0)
    r = json.loads(await pg.evaluate("""([x, z]) => { const d = __dbg; let cerca = 0;
      for (let i = 0; i < 30; i++) { const p = d.spawnPed ? d.spawnPed(x + (Math.random() - .5) * 30, z + (Math.random() - .5) * 30) : null;
        if (p && Math.hypot(p.x - x, p.z - z) < 4) cerca++; }
      return JSON.stringify({ islas: window.__pedIslas, junto_al_trozo: cerca }); }""", [x, z]))
    print('PEDS ISLA', r)
