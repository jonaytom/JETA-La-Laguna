# v1.4.60: la tira de animaciones nuevas del baloncesto (BKSHEET.anim: tiro, robo, rebote, tapón, 360, molino, espaldas,
# piernas), ×4, y su índice (BK_ANIM.meta). Foto en shots/bk_anim.png
import base64, json
async def run(pg):
    import os
    if os.environ.get('LOOK'): await pg.evaluate('l => window.__LOOK = JSON.parse(l)', os.environ['LOOK'])
    await pg.evaluate("() => __dbg.BKSHEET.ready()")
    await pg.wait_for_timeout(3000)
    r = await pg.evaluate("""() => { const B = __dbg.BKSHEET; if (!B.ready()) return null;
      const look = window.__LOOK || { skin: 0xc68a5e, shirt: 0xb3261e, pants: 0x1d1d1f, hair: 0x1a1410, shoes: 0xeeeeee };
      const s = B.anim(look, 1), c = document.createElement('canvas'); c.width = s.width * 4; c.height = 256;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#7a9'; g.fillRect(0, 0, c.width, c.height); g.drawImage(s, 0, 0, c.width, 256);
      const sh = B.sheet(look, 1); return { png: c.toDataURL('image/png'), hoja: sh.toDataURL('image/png'), meta: B.A, n: s.width / 80 }; }""")
    open('shots/bk_anim%s.png' % os.environ.get('SUF', ''), 'wb').write(base64.b64decode(r['png'].split(',')[1]))
    open('shots/bk_hoja%s.png' % os.environ.get('SUF', ''), 'wb').write(base64.b64decode(r['hoja'].split(',')[1]))
    print('META', json.dumps(r['meta']), 'frames', r['n'])
