"""v1.4.90: la pelea callejera con los sprites de Blender de Codex: empieza una pelea con un peatón (y otra con una mujer),
pone a los dos luchadores en varias poses (guardia, puñetazo, patada alta, agachado, bloqueo, reacción, especiales, KO)
y saca el lienzo de la pelea tal cual, 640 × 360 (shots/pelea_<pose>.png). Dice si cada luchador usa los sprites nuevos.
Uso: herramientas/foto_pelea_blender.py"""
import asyncio
import base64
import json


async def foto(pg, nombre: str, js: str) -> None:
    await pg.evaluate("(()=>{ const s = __dbg.FIGHT2D._st(); " + js + " })()")
    await asyncio.sleep(0.03)
    url = await pg.evaluate("document.getElementById('fight2d').toDataURL('image/png')")
    open(f'shots/pelea_{nombre}.png', 'wb').write(base64.b64decode(url.split(',')[1]))


async def run(pg) -> None:
    await pg.evaluate("HTMLCanvasElement.prototype.requestPointerLock = function(){}")
    await pg.evaluate("localStorage.setItem('gtall_fights', '9')")
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(2);})()")
    for quien, filtro in (('hombre', '!q.H.look.female'), ('mujer', 'q.H.look.female')):
        ok = await pg.evaluate(f"""(()=>{{ const d = __dbg, P = d.PLAYER, p = d.PEDS.find((q) => q.down <= 0 && q.H && q.H.look && {filtro});
          if (!p) return 'sin peatón'; d.FIGHT2D.warmFigures(p.H.look, false); return 'ok'; }})()""")
        await asyncio.sleep(3)  # (the tinting, in idle time)
        r = await pg.evaluate(f"""(()=>{{ const d = __dbg, P = d.PLAYER, p = d.PEDS.find((q) => q.down <= 0 && q.H && q.H.look && {filtro});
          P.x = p.x + 1.2; P.z = p.z; __step(2); return String(d.startStreetFight(p)); }})()""")
        await asyncio.sleep(2.5)
        await pg.keyboard.press('Space')
        await asyncio.sleep(1.5)
        info = await pg.evaluate("JSON.stringify({ a: !!__dbg.FIGHT2D._st().a.b2d && __dbg.FIGHT2D._st().a.b2d.body, b: !!__dbg.FIGHT2D._st().b.b2d && __dbg.FIGHT2D._st().b.b2d.body, fase: __dbg.FIGHT2D._st().phase })")
        print('PELEA', quien, ok, r, info)
        # (the CPU is stopped: both stand still and take the poses we set)
        await pg.evaluate("(()=>{ const s = __dbg.FIGHT2D._st(); s.b.ai.lv = 0; s.a.x = 130; s.b.x = 190; s.a.dir = 1; s.b.dir = -1; })()")
        poses = [
            ('guardia', ""),
            ('punetazo', "s.a.mv = 'cross'; s.a.mt = 7; s.b.mv = 'jab'; s.b.mt = 4;"),
            ('patada', "s.a.mv = 'round'; s.a.mt = 10; s.b.block = true; s.b.stun = 6;"),
            ('agachado', "s.a.mv = null; s.b.block = false; s.b.stun = 0; s.a.crouch = true; s.b.mv = 'sweep'; s.b.mt = 9;"),
            ('reaccion', "s.a.crouch = false; s.b.mv = null; s.a.stun = 14; s.a.stun0 = 18; s.a.hitLv = 'high'; s.b.mv = 'kick'; s.b.mt = 8;"),
            ('especiales', "s.a.stun = 0; s.b.mv = 'gancho'; s.b.mt = 14; s.a.mv = 'teide'; s.a.mt = 12;"),
            ('gofio', "s.a.mv = 'gofio'; s.a.mt = 8; s.b.mv = 'pastor'; s.b.mt = 18;"),
        ]
        for nombre, js in poses:
            # (st.frame and the moves advance between frames; set them again just before the picture)
            await foto(pg, f'{quien}_{nombre}', js)
        await pg.evaluate("__dbg.FIGHT2D._abort()")
        await asyncio.sleep(1.5)
    print('FOTOS PELEA OK')
