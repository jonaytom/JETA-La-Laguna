"""v1.4.61: foto con WebGPU con la cámara del juego detrás del jugador: python tests/herramientas/foto_gpu_jugador.py nombre x z rumbo_grados [extra_url]"""
import asyncio, functools, http.server, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main(url, name, x, z, h):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width':1280,'height':720}, device_scale_factor=1)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        await pg.evaluate("""([x,z,h]) => { const d=__dbg,P=d.PLAYER; window.__manual=true; document.getElementById('menu').style.display='none';
          d.GAME.state='play'; d.GAME.tod=10; Object.assign(P,{x,z,y:d.heightAt(x,z)+.17,h:h*Math.PI/180}); d.CAM.yaw=P.h; __step(30); d.GAME.tod=10;
          window.__manual=false; }""", [x, z, h])
        await pg.wait_for_timeout(4000)
        await pg.evaluate('() => { __dbg.GAME.tod = 10; }')
        await pg.wait_for_timeout(1500)
        await pg.screenshot(path=str(ROOT/'tests'/'shots'/('gpuj_%s.jpg' % name)), type='jpeg', quality=80)
        await b.close()
if __name__ == '__main__':
    name, x, z, h = sys.argv[1], *map(float, sys.argv[2:5])
    extra = sys.argv[5] if len(sys.argv) > 5 else ''
    hd = functools.partial(Quiet, directory=str(ROOT/'dist'/'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), hd) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu{extra}', name, x, z, h))
        finally: srv.shutdown()
