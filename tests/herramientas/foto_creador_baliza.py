"""v1.4.81: fotos (sin tarjeta) del creador nuevo a media pantalla, con la mujer en falda y tacones (shots/creador_1481.jpg,
la página entera) y de un círculo de misión junto al andén del tranvía de la Trinidad, X −168, Y 262 (shots/baliza_1481.jpg)."""
import base64
import os


async def run(pg) -> None:
    os.makedirs('shots', exist_ok=True)
    await pg.set_viewport_size({'width': 1600, 'height': 900})
    await pg.evaluate("HTMLCanvasElement.prototype.requestPointerLock = function(){}")
    await pg.evaluate("(()=>{ document.getElementById('bPlay').click(); })()")
    await pg.wait_for_timeout(400)
    await pg.evaluate("""(()=>{ const click=(t)=>{ const b=[...document.querySelectorAll('#creator .seg button')].find((x)=>x.textContent===t && x.style.display!=='none'); if (b) b.click(); };
      click('Mujer'); click('Falda'); click('Tacones'); click('De tirantes'); })()""")
    await pg.wait_for_timeout(600)
    # (the whole-page screenshot takes minutes with software drawing: the panel measured, and the 3D view with the player)
    m = await pg.evaluate("""(()=>{ const el=document.getElementById('creator'), r=el.getBoundingClientRect(), d=__dbg;
      const vis=[...el.querySelectorAll('.seg button')].filter((b)=>b.offsetParent && b.style.display!=='none').map((b)=>b.textContent).filter(Boolean);
      __step(4, 1/30); return JSON.stringify({ ancho: Math.round(r.width), pantalla: innerWidth, izq: Math.round(r.left), alto: Math.round(r.height), scroll: el.scrollHeight > el.clientHeight + 2,
        prendas: vis.filter((t)=>/Camiseta|tirantes|mangas|Pantal|Falda|Zapat|Tacon/.test(t)), char: { top: d.PLAYER_CHAR.top } }); })()""")
    print('PANEL', m)
    open('shots/creador_1481.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('foto shots/creador_1481.jpg')
    await pg.evaluate("(()=>{ document.getElementById('chGo').click(); })()")
    await pg.wait_for_timeout(300)
    await pg.evaluate("""(()=>{ const d=__dbg; try { d.DLG.hide(); } catch (e) {} d.GAME.state='play'; d.GAME.tod=12; const P=d.PLAYER; P.x=-166; P.z=258; __step(20);
      window.__bc = d.BEACON.make(-168, 262, 1.6, 3); __step(2);
      const cam=d.camera; cam.position.set(-166, d.heightAt(-166,258)+7, 254); cam.lookAt(-168, d.heightAt(-168,262), 262); cam.updateMatrixWorld(); })()""")
    open('shots/baliza_1481.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
    print('foto shots/baliza_1481.jpg')
