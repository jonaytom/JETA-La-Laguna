"""v1.4.89 (depthJoinCaps, 04_world.js): cuántos extremos de calles hundidas se subieron a la hondura de la calle a la
que se unen, y la hondura del terreno cortado en unos puntos (el foso de la autopista junto al Coromoto, X −795, Y 208, y
el cruce de X −749, Y 248). Uso: herramientas/sonda_fondos_cruce.py"""
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, pts = [[-795, 208], [-790, 211], [-749, 248], [-780, 220]];
      return JSON.stringify({ capados: (window.__depthCaps || []).length, ej: (window.__depthCaps || []).slice(0, 12),
        puntos: pts.map(([x, z]) => [x, z, +d.heightAt(x, z).toFixed(2), d.carSurfAt ? d.carSurfAt(x, z) : null]) }); }"""))
    print('FONDOS CRUCE', json.dumps(r, ensure_ascii=False))
