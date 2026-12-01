"""v1.4.67: cuántos edificios del Catastro deja fuera addCatastro (05y_muros.js) por caer donde ya hay un edificio, y cuánto
tapado estaba cada uno (por quintos: 20–40 %, 40–60 %, 60–80 %, 80–100 %). Uso: herramientas/sonda_catastro_ocupado.py"""
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate('JSON.stringify(window.__catOcupado || null)'))
    print('CATASTRO OCUPADO', r)
