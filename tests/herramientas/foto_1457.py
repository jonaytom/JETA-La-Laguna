# v1.4.57: el garaje de la C. Tacoronte 67 ampliado (Linguini Gold + Wasakaka Gold) con el portón libre de muros,
# y gente de cerca con la ropa unida al cuerpo en una malla. Fotos en shots/f1457_<n>.jpg.
import base64
async def snap(pg, name):
    open('shots/f1457_%s.jpg' % name, 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
async def cam(pg, fx, fz, up, tx, tz, ty):
    await pg.evaluate("""([a, b, u, c, e, t]) => { const d = __dbg, T = d.tac67(), [x, z] = T.toW(a, b), [lx, lz] = T.toW(c, e);
      const g = d.heightAt(...T.toW(2.55, 0.5));
      d.camera.position.set(x, g + u, z); d.camera.lookAt(lx, g + t, lz); d.camera.updateMatrixWorld(); __step(0); }""", [fx, fz, up, tx, tz, ty])
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=11; __step(2);})()")
    r = await pg.evaluate("""() => { const d = __dbg, T = d.tac67(), [x, z] = T.toW(0, 6);
      d.PLAYER.x = x; d.PLAYER.z = z; d.GAME.tod = 11; __step(6);
      const S = d.GARAJE.state; d.PLAYER.x = S.button[0]; d.PLAYER.z = S.button[1]; __step(3);
      if (!d.GARAJE.open) d.GARAJE.use(); __step(160); d.PLAYER.x = x; d.PLAYER.z = z; __step(2);
      return JSON.stringify({ car: !!d.GARAJE.car, moto: d.CARS.some(c => c.model && c.model.id === 'zyp750Gold'), muros: window.__murosCasas, open: d.GARAJE.open }); }""")
    print(r)
    await cam(pg, 2.5, 8.5, 1.7, 2.5, -2, 1.0)
    await snap(pg, 'garaje_abierto')
    await cam(pg, -4, 9, 1.7, 1, 0, 2.5)
    await snap(pg, 'fachada')
    await cam(pg, 4.4, 1.0, 1.6, 2.4, -4, 0.6)
    await snap(pg, 'dentro')
    await pg.evaluate("""() => { const d = __dbg, T = d.tac67();
      const looks = [{ female: true, sleeve: false, longPants: false, shoeStyle: 'Tacón', shirt: 0xb3261e, pants: 0x2b3a55, shoes: 0x111111 },
        { female: false, sleeve: false, longPants: false, shoeStyle: 'Diario', shirt: 0xe8c547, pants: 0x3c7a4a },
        { female: true, sleeve: true, longPants: true, shoeStyle: 'Running', shirt: 0x2f9c95, pants: 0x1d1d1f, shoes: 0xeeeeee },
        { female: false, jacket: 0x1f4d2b, longPants: true, shoeStyle: 'Running', pants: 0x6b5a42 }];
      looks.forEach((o, i) => { const h = d.makeHuman({ ...o, height: 1.75 }); const [x, z] = T.toW(-3 + i * 1.4, 9);
        h.root.position.set(x, d.heightAt(x, z) + 0.17, z); /* as the pedestrians, 09_peds.js */ h.root.rotation.y = T.ang + Math.PI; d.scene.add(h.root); d.animHuman(h, 0.1, 0, 'ground'); });
      __step(2); }""")
    await cam(pg, -0.9, 13.5, 1.5, -0.9, 9, 0.9)
    await snap(pg, 'gente')
    await cam(pg, -1.5, 10.5, 0.6, -1.5, 9, 0.2)
    await snap(pg, 'pies')
    await cam(pg, -22, 11, 2.2, 0, 10, 0.5)
    await snap(pg, 'calle_subiendo')
    await cam(pg, 20, 11, 2.2, 0, 10, 0.5)
    await snap(pg, 'calle_bajando')
    await cam(pg, 0, 11, 30, 0, 10.5, 0)
    await snap(pg, 'calle_cenital')
    await cam(pg, 2.5, 7, 12, 2.5, 6.9, 0)
    await snap(pg, 'salida_cenital')
    await cam(pg, 9, 10, 1.2, 2.5, 4, 0)
    await snap(pg, 'salida_lado')
    await cam(pg, -5, 9, 1.2, 2.5, 4, 0)
    await snap(pg, 'salida_lado2')
    await cam(pg, 2.5, -1, 1.5, 2.5, 8, 0)
    await snap(pg, 'salida_desde_dentro')
    print('FOTO 1457 OK')
