"""v1.4.59: foto con WebGPU (Chrome del PC) desde un punto: python tests/herramientas/foto_gpu.py nombre x z altura tx tz [extra_url]"""
import asyncio, functools, http.server, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main(url, name, x, z, up, tx, tz):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width':1280,'height':720}, device_scale_factor=1)
        await pg.add_init_script("window.__TOD = " + str(float(__import__('os').environ.get('TOD','15'))) + "; window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        await pg.evaluate("""([x,z,up,tx,tz]) => { const d=__dbg,P=d.PLAYER; window.__manual=true; document.getElementById('menu').style.display='none';
          d.GAME.state='play'; d.GAME.tod=window.__TOD||15; Object.assign(P,{x:tx,z:tz,y:d.heightAt(tx,tz)+.17}); __step(20); d.GAME.tod=window.__TOD||15;
          const g=d.heightAt(x,z); d.camera.position.set(x,g+up,z); d.camera.lookAt(tx,d.heightAt(tx,tz),tz); d.camera.updateMatrixWorld(); window.__noCam=true; __step(3);
          d.camera.position.set(x,g+up,z); d.camera.lookAt(tx,d.heightAt(tx,tz),tz); d.camera.updateMatrixWorld(); __step(0); }""", [x,z,up,tx,tz])
        await pg.evaluate('''() => { const d=__dbg; for (let i = 0; i < 40; i++) { __step(1, 1/30); } }''')
        await pg.wait_for_timeout(500)
        await pg.screenshot(path=str(ROOT/'tests'/'shots'/('gpu_%s.jpg' % name)), type='jpeg', quality=75)
        await b.close()
if __name__ == '__main__':
    name, x, z, up, tx, tz = sys.argv[1], *map(float, sys.argv[2:7])
    extra = sys.argv[7] if len(sys.argv) > 7 else ''
    h = functools.partial(Quiet, directory=str(ROOT/'dist'/'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu{extra}', name, x, z, up, tx, tz))
        finally: srv.shutdown()
