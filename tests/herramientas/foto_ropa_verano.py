"""v1.4.88: la ropa de verano de Codex puesta: ella con bikini y leggings, él con kilt y cadenas de oro; de frente y de
espaldas (shots/verano_<quien>_<lado>.jpg)."""
import base64


async def run(pg) -> None:
    await pg.evaluate("(()=>{ document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(3); })()")
    for who, ch in (('ella', "{ female: true, top: 'Bikini', bottom: 'Leggings', feet: 'Running', shirt: 0xd81b60, pants: 0x222222, height: 1.66 }"),
                    ('el', "{ female: false, top: 'Cadenas', bottom: 'Kilt', feet: 'Diario', pants: 0x2e7d32, height: 1.80 }"),
                    # (v1.4.89: the skirt refitted by Codex, on the biggest body, where the thighs went through it)
                    # (v1.4.95: Codex's minipantalón and pirate trousers)
                    ('mini', "{ female: true, size: 'normal', top: 'Tirantes', bottom: 'MinipantalonVaquero', feet: 'Running', pants: 0x3f6fb5, height: 1.66, capStyle: null }"),
                    ('pirata', "{ female: false, size: 'normal', top: 'Camisa', bottom: 'PantalonPescador', feet: 'Diario', pants: 0x8a7a5a, height: 1.8, capStyle: null }"),
                    ('falda', "{ female: true, size: 'extraFat', top: 'Tirantes', bottom: 'Falda', feet: 'Running', pants: 0x1a237e, height: 1.66, capStyle: null }")):
        await pg.evaluate(f"(()=>{{ const d=__dbg; d.rebuildPlayer({{ ...d.PLAYER_CHAR, ...{ch} }}); __step(5); }})()")
        for side, a in (('frente', 0), ('espalda', 3.1416)):
            await pg.evaluate("""(a)=>{ const d=__dbg, P=d.PLAYER, cam=d.camera, y=P.y-0.17;
              cam.position.set(P.x+Math.sin(P.h+a)*1.6, y+1.0, P.z+Math.cos(P.h+a)*1.6); cam.lookAt(P.x, y+0.85, P.z); cam.updateMatrixWorld(); }""", a)
            open(f'shots/verano_{who}_{side}.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('FOTOS VERANO OK')
