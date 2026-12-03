"""v1.4.88: la gorra de Codex puesta al jugador, en sus tres formas (frontal, de lado, del revés), de frente y de perfil
(shots/gorra_<estilo>_<lado>.jpg)."""
import base64


async def run(pg) -> None:
    await pg.evaluate("(()=>{ document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(3); })()")
    # (v1.4.89: also her with long hair and with buns, the hair pressed under the cap)
    quien = (('el', "{ female: false }"), ('ella_largo', "{ female: true, hairStyle: 'Hair_Long', size: 'normal', height: 1.66 }"),
             ('ella_monos', "{ female: true, hairStyle: 'Hair_Buns', size: 'extraFat', height: 1.66 }"))
    for who, ch in quien:
      for style in ('frontal', 'lado', 'reves'):
        await pg.evaluate(f"(()=>{{ const d=__dbg; d.rebuildPlayer({{ ...d.PLAYER_CHAR, ...{ch}, capStyle: '{style}', cap: 0xc62828 }}); __step(5); }})()")
        for side, a in (('frente', 0), ('perfil', 1.5708)):
          await pg.evaluate("""(a)=>{ const d=__dbg, P=d.PLAYER, cam=d.camera, y=P.y-0.17;
              cam.position.set(P.x+Math.sin(P.h+a)*1.3, y+1.75, P.z+Math.cos(P.h+a)*1.3); cam.lookAt(P.x, y+1.65, P.z); cam.updateMatrixWorld(); }""", a)
          open(f'shots/gorra_{who}_{style}_{side}.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('FOTOS GORRA OK')
