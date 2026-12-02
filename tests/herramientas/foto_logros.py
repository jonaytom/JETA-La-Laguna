"""v1.4.76: la hoja de chapas de los logros (12n_logros.js), conseguidas y sin conseguir, en shots/logros_chapas.png."""
import base64
import os


async def run(pg) -> None:
    os.makedirs('shots', exist_ok=True)
    url = await pg.evaluate("""() => { const L = __dbg.LOGROS, n = L.LIST.length, px = 3, s = 32 * px, cv = document.createElement('canvas');
      cv.width = n * (s + 6); cv.height = 2 * (s + 6); const g = cv.getContext('2d'); g.fillStyle = '#1b1e24'; g.fillRect(0, 0, cv.width, cv.height);
      L.LIST.forEach((q, i) => { g.drawImage(L.badge(q, true, px), i * (s + 6), 0); g.drawImage(L.badge(q, false, px), i * (s + 6), s + 6); });
      return cv.toDataURL('image/png'); }""")
    open('shots/logros_chapas.png', 'wb').write(base64.b64decode(url.split(',')[1]))
    print('foto shots/logros_chapas.png')
