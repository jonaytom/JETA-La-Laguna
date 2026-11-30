# v1.4.60 (Jonay: «en el baloncesto, cuando saltan, las piernas de cintura para abajo salen desplazadas respecto al
# tronco»): las filas de la hoja de un jugador (BKSHEET.sheet) y cada capa por separado, ampliadas ×4, para ver si una
# capa del original está corrida un píxel. Fotos en shots/bk_hoja.png y shots/bk_capa_<capa>.png
import base64
async def run(pg):
    await pg.evaluate("() => { const B = window.__BK || (__dbg.BKSHEET); B.ready(); }")
    await pg.wait_for_timeout(3000)
    r = await pg.evaluate("""() => { const BKSHEET = __dbg.BKSHEET; if (!BKSHEET.ready()) return null;
      const look = { skin: 0xc68a5e, shirt: 0xb3261e, pants: 0x1d1d1f, hair: 0x1a1410, shoes: 0xeeeeee };
      const out = {}; const big = (src, w, h) => { const c = document.createElement('canvas'); c.width = w * 4; c.height = h * 4; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#7a9'; g.fillRect(0,0,c.width,c.height); g.drawImage(src, 0, 0, w * 4, h * 4); return c.toDataURL('image/png'); };
      const sh = BKSHEET.sheet(look, 1); out.hoja = big(sh, 800, 448);
      const im = (s) => { const i = new Image(); i.src = s; return i; };
      BKSHEET.preload().forEach((i, n) => { out['capa' + n] = big(i, i.width || 800, i.height || 448); });
      return out; }""")
    if not r: print('capas sin cargar'); return
    for k, v in r.items(): open('shots/bk_%s.png' % k, 'wb').write(base64.b64decode(v.split(',')[1]))
    print('FOTO BK OK', list(r))
