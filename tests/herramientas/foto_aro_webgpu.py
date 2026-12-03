"""v1.4.90 (Jonay, 3-dic: «el hud sigue sin verse en esta textura… ni los círculos de misión», calles peatonales de adoquín
X −368, Y −284 y X −259, Y −242): la brújula de los pies y un círculo de misión al lado, con WebGL (arriba) y WebGPU
(abajo). Chrome del PC y su GPU. Sale de foto_webgpu.py.
Uso: python tests/herramientas/foto_aro_webgpu.py  (después de python build.py). Fotos: tests/shots/aro_gpu_<n>.jpg"""
import argparse, asyncio, base64, functools, http.server, io, json, threading
from PIL import ImageChops
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[2]
SHOTS = ROOT / 'tests' / 'shots'
# player x, z, then the camera 4 m behind and 2.6 m up, looking at a mission circle 4 m ahead
VIEWS = [('peatonal1', 12, -368, -284), ('peatonal2', 12, -259, -242), ('plaza', 12, -541, -366), ('asfalto', 12, -564, -344)]


# the fixed seed of the tests (tests/run_varios.py): with it both loads build the same world
SEMILLA = (r"(() => { let s = 20261006 >>> 0; Math.random = function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; "
           r"t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); "
           r"return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })()")


ORDEN = False  # (--orden: the transparent marks drawn last, to test why they hide)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


async def shoot(browser, url, modo):
    page = await browser.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
    errs = []
    page.on('pageerror', lambda e: errs.append(str(e)[:200]))
    await page.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
    await page.add_init_script(SEMILLA)
    if ORDEN:
        await page.add_init_script('window.__ORDEN = true;')  # v1.4.66: the same world in both (parked cars, parasols, trees use Math.random)
    await page.goto(url)
    await page.wait_for_function('window.__GAME_READY', timeout=240000)
    out = {}
    for name, tod, x, z in VIEWS:
        await page.evaluate("""([tod,x,z]) => { const d=__dbg, P=d.PLAYER;
          window.__manual=true; document.getElementById('menu').style.display='none'; d.GAME.lock=()=>{}; d.GAME.state='play';
          if (P.car) { const c=P.car; d.exitCar(); c.remove(); }
          Object.assign(P,{x,z,y:d.heightAt(x,z)+3,vy:0,h:0,dead:false,interior:null});
          d.GAME.tod=tod; __step(40); d.GAME.tod=tod;
          if (window.__b) d.BEACON.free(window.__b); window.__b = d.BEACON.make(x, z + 4, 1, 3);
          if (d.updateCityLOD) d.updateCityLOD(true); __step(2);
          if (window.__ORDEN) d.scene.traverse((o) => { const m = o.material; if (o.isMesh && m && !Array.isArray(m) && m.transparent && m.depthWrite === false && o.renderOrder <= 2) { o.renderOrder = 100; } }); }""", [tod, x, z])
        await page.wait_for_timeout(400)
        url = await page.evaluate("""([x,z]) => { const d=__dbg, P=d.PLAYER, y=P.y;
          d.camera.position.set(x,y+2.6,z-4); d.camera.lookAt(x,y-0.2,z+2); d.camera.updateMatrixWorld(); return window.__snap(); }""", [x, z])
        out[name] = Image.open(io.BytesIO(base64.b64decode(url.split(',')[1])))
    print(modo, 'errores:', errs[:5])
    await page.close()
    return out


def changed(a: Image.Image, c: Image.Image) -> float:
    """% of pixels that differ by more than 24 levels in some channel"""
    d = ImageChops.difference(a, c).convert('L').point(lambda v: 255 if v > 24 else 0)
    return 100 * sum(1 for v in d.getdata() if v) / (d.width * d.height)


async def main(port: int, variante: str) -> None:
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--enable-unsafe-webgpu'])
        if variante:
            gl = await shoot(b, f'http://127.0.0.1:{port}/?q=alta&gpu=webgpu{variante}', 'variante')
        else:
            gl = await shoot(b, f'http://127.0.0.1:{port}/?q=alta', 'webgl')
        gp = await shoot(b, f'http://127.0.0.1:{port}/?q=alta&gpu=webgpu', 'webgpu')
        await b.close()
    if variante:
        for name in gl:
            a, c = gl[name].convert('RGB'), gp[name].convert('RGB')
            w, h = a.size
            im = Image.new('RGB', (w, h * 2))
            im.paste(a, (0, 0))
            im.paste(c, (0, h))
            im.resize((w * 3 // 4, h * 3 // 2)).save(SHOTS / ('var_%s.jpg' % name), quality=82)
            print('  %-12s cambia %.2f %% de los píxeles' % (name, changed(a, c)))
        print('FOTO VARIANTE OK', variante)
        return
    for name in gl:
        a, c = gl[name].convert('RGB'), gp[name].convert('RGB')
        w, h = a.size
        im = Image.new('RGB', (w, h * 2))
        im.paste(a, (0, 0))
        im.paste(c, (0, h))
        im.resize((w * 3 // 4, h * 3 // 2)).save(SHOTS / ('aro_gpu_%s.jpg' % name), quality=82)
    print('FOTO ARO WEBGPU OK', ', '.join('aro_gpu_%s.jpg' % n for n in gl))


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--orden', action='store_true')
    ap.add_argument('--variante', default='', help='interruptor de la URL a comparar con WebGPU, p. ej. "&sindetbundle=1"')
    args = ap.parse_args()
    ORDEN = args.orden
    h = functools.partial(Quiet, directory=str(ROOT / 'dist' / 'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try:
            asyncio.run(main(srv.server_port, args.variante))
        finally:
            srv.shutdown()
