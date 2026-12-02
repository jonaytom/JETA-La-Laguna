"""v1.4.87: foto de los pies de la protagonista con tacones (el pie para tacón de Codex), de lado y de frente
(shots/tacon_lado.jpg, shots/tacon_frente.jpg)."""
import base64


async def run(pg) -> None:
    await pg.evaluate("""(()=>{ const d=__dbg; document.getElementById('menu').style.display='none'; window.__manual=true; d.GAME.state='play'; d.GAME.tod=12;
      d.rebuildPlayer({ ...d.PLAYER_CHAR, female: true, top: 'Tirantes', bottom: 'Falda', feet: 'Tacón', height: 1.66 }); __step(10); })()""")
    for name, ang in (('lado', 1.5708), ('frente', 0)):
        await pg.evaluate("""(a)=>{ const d=__dbg, P=d.PLAYER, cam=d.camera; const x=P.x, z=P.z, y=P.y-0.17;
          cam.position.set(x+Math.sin(P.h+a)*1.6, y+0.45, z+Math.cos(P.h+a)*1.6); cam.lookAt(x, y+0.2, z); cam.updateMatrixWorld(); }""", ang)
        open(f'shots/tacon_{name}.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('FOTOS TACON OK')
