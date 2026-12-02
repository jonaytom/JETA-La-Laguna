# v1.4.73 (Jonay, 3-nov): 1) Bencomo: antes del tagoror hay un listón de pértiga; saltarlo por encima da puntos y lo marca
# superado; pasar por debajo no da nada. 2) Guanche Guarriors: en el aire, el botón de patada da una patada voladora que
# golpea a un enemigo de delante sin derribarlo.
import json


async def run(pg) -> None:
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.evaluate("HTMLCanvasElement.prototype.requestPointerLock = function(){}")
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(2);})()")
    A = '__dbg.ARCADE'
    try:
        # 1) Bencomo
        await pg.evaluate("%s.open({ id: 'bencomo', key: 'prueba_1473', where: 'PRUEBA', price: 0 })" % A)
        await pg.evaluate("(()=>{ const A=%s; A._step(60); A._press('vS', true); A._step(1); A._press('vS', false); A._step(30); })()" % A)
        b = json.loads(await pg.evaluate("""(()=>{ const A=%s, g=A._game(), p=g._p; g._load(0); A._step(5);
          const z = g._items.find((it) => it.k === 'Z'); if (!z) return JSON.stringify({ hay: false });
          // over it: from just before, well above the bar, moving forward
          const s0 = g.score; p.inv = 9; p.x = z.x - 6; p.y = z.y - z.h - 30; p.vx = 120; p.vy = 0;
          for (let i = 0; i < 6; i++) A._step(1);
          const encima = { hecho: z.done, ok: z.ok, puntos: g.score - s0 };
          // under it: the same stage again, walking along the ground
          g._load(0); A._step(5); const z2 = g._items.find((it) => it.k === 'Z'), s1 = g.score;
          p.inv = 9; p.x = z2.x - 6; p.y = z2.y; p.vx = 0; p.vy = 0;
          A._press('vR', true); for (let i = 0; i < 40 && !z2.done; i++) A._step(1); A._press('vR', false);
          return JSON.stringify({ hay: true, alto: z.h, encima, debajo: { hecho: z2.done, ok: z2.ok, puntos: g.score - s1 } }); })()""" % A))
        print('listón', b)
        await pg.evaluate("%s.close()" % A)
        ok1 = b.get('hay') and b['encima']['ok'] and b['encima']['puntos'] > 0 and b['debajo']['hecho'] and not b['debajo']['ok']
        # 2) Guanche Guarriors: the kick in the air
        await pg.evaluate("(()=>{ __dbg.ARCADE.open({ id: 'guanche', key: 'prueba_1473b', where: 'PRUEBA', price: 0 }); })()")
        await pg.wait_for_timeout(300)
        k = json.loads(await pg.evaluate("""(()=>{ const A=__dbg.ARCADE, P=(v)=>{ A._press(v,true); A._step(1); A._press(v,false); A._step(1); };
          A._st().t = 0.5; P('vS'); A._step(20); const gm = A._game(); gm._choose(0); gm._god = true; A._step(30);
          const p = gm._p; let e = null;
          A._press('vR', true); for (let i = 0; i < 900 && !e; i++) { A._step(1); e = gm._E.find((q) => q.st !== 'dead' && !q.d.boss); } A._press('vR', false);
          if (!e) return JSON.stringify({ hay: false });
          for (let i = 0; i < 20; i++) A._step(1);
          p.face = 1; e.x = p.x + 22; e.z = p.z; e.h = 0; const hp0 = e.hp;
          P('vT'); A._step(8); const salta = p.h > 0;
          A._press('vP', true); A._step(1); A._press('vP', false); const estado = p.st;
          let golpe = false, derribado = false;
          for (let i = 0; i < 30; i++) { A._step(1); e.x = p.x + 22; e.z = p.z; if (e.hp < hp0) golpe = true; if (e.st === 'fall' || e.st === 'down') derribado = true; }
          return JSON.stringify({ hay: true, salta, estado, golpe, derribado }); })()"""))
        print('patada en el aire', k)
        await pg.evaluate("__dbg.ARCADE.close()")
        ok2 = k.get('hay') and k['salta'] and k['estado'] == 'jkick' and k['golpe'] and not k['derribado']
    finally:
        await pg.evaluate("(()=>{ const d=__dbg; try { if (d.ARCADE.running) d.ARCADE.close(); } catch (e) {} d.GAME.state='play'; __step(2); })()")
    print('LISTON', 'OK' if ok1 else 'FALLA', '· PATADA EN EL AIRE', 'OK' if ok2 else 'FALLA', '· errores', errs[:3])
    if not (ok1 and ok2 and not errs):
        raise SystemExit('FALLA: recreativas 1.4.73')
