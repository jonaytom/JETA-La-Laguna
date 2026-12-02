"""v1.4.88: la protagonista con falda sentada en motos (la falda sentada de Codex donde la hay): de lado, en una scooter
(pci125) y en una moto grande (np750z); y de dónde sale la falda (codex o mano). Fotos shots/falda_<moto>.jpg."""
import base64
import json


async def run(pg) -> None:
    await pg.evaluate("""(()=>{ const d=__dbg; document.getElementById('menu').style.display='none'; window.__manual=true; d.GAME.state='play'; d.GAME.tod=12;
      d.rebuildPlayer({ ...d.PLAYER_CHAR, female: true, top: 'Tirantes', bottom: 'Falda', feet: 'Running', size: 'normal', height: 1.66 }); __step(5); })()""")
    for mid in ('pci125', 'np750z'):
        r = json.loads(await pg.evaluate("""(mid)=>{ const d=__dbg, P=d.PLAYER; if (P.car) d.exitCar(); __step(5);
          const c = new d.Car(null, 0x2b6fb0, P.x + 2, P.z, 0, d.VMODELS[mid]); c.persist = true; d.enterCar(c); __step(30);
          const H = d.playerHuman || null; const cam = d.camera, s = Math.sin(c.h + 1.5708), co = Math.cos(c.h + 1.5708);
          cam.position.set(c.x + s * 2.4, c.y + 1.0, c.z + co * 2.4); cam.lookAt(c.x, c.y + 0.7, c.z); cam.updateMatrixWorld();
          return JSON.stringify({ falda: H && H.moto ? H.moto.skirtFrom || '' : 'sin H' }); }""", mid))
        open(f'shots/falda_{mid}.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
        print('FALDA', mid, r)
