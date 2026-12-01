"""v1.4.65 (el pintado se lleva ~11,5 ms de CPU de ~14,5 por fotograma, `r.scene`): con WebGPU, cuenta lo que three.js
pinta objeto a objeto en un fotograma (fuera de los BundleGroup, que se repiten sin pasar por JS), por pasada (cámara o
sombra) y por tipo, con la razón por la que se queda fuera de los bundles. Lo que salga arriba es lo que hay que juntar.
Uso: python tests/herramientas/sonda_fuera_bundles.py [x y] [extra_url]   (por defecto, el inicio de la ruta a pie del benchmark)"""
import asyncio, functools, http.server, json, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
JS = r"""async ([x, z]) => {
  const d = __dbg, R = d.renderer, P = d.PLAYER;
  document.getElementById('menu').style.display = 'none'; d.GAME.state = 'play'; d.GAME.lock = () => {};
  if (x !== null) Object.assign(P, { x, z, y: d.heightAt(x, z) + .17 });
  d.GAME.tod = 12;
  const raf = () => new Promise(r => requestAnimationFrame(r));
  for (let i = 0; i < 180; i++) await raf();
  const L = [], orig = R._renderObjectDirect;
  let on = false;
  R._renderObjectDirect = function (o, m, s, cam, ...rest) { if (on) L.push([o, m, cam]); return orig.call(this, o, m, s, cam, ...rest); };
  await raf(); on = true; await raf(); on = false;
  R._renderObjectDirect = orig;
  const top = (o) => { let q = o; while (q.parent && q.parent !== d.scene && !q.parent.isBundleGroup) q = q.parent; return q; };
  const why = (o, m) => o.isSkinnedMesh ? 'skinned' : m.transparent ? 'transparente' : !m.depthWrite ? 'sin profundidad'
    : o.renderOrder ? 'renderOrder' : m.polygonOffset ? 'polygonOffset' : o.isBatchedMesh ? 'batched' : o.isInstancedMesh ? 'instanced'
    : o.matrixWorldAutoUpdate || !top(o).static ? 'se mueve' : 'otro';
  const by = {}, pass = {};
  for (const [o, m, cam] of L) {
    const p = cam === d.camera ? 'cámara' : cam.isOrthographicCamera ? 'sombra' : 'otra';
    pass[p] = (pass[p] || 0) + 1;
    const t = top(o), nm = (t.name || o.name || o.type).replace(/[ _][-\d,.]+$/, '').slice(0, 40);
    const k = p + ' | ' + why(o, m) + ' | ' + nm;
    by[k] = (by[k] || 0) + 1;
  }
  return { total: L.length, pass, by: Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 60), calls: R.info.render.drawCalls ?? R.info.render.calls };
}"""
async def main(url, xz):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--enable-unsafe-webgpu', '--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}, device_scale_factor=1)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        r = await pg.evaluate(JS, xz)
        await b.close()
    print('objetos pintados sueltos en un fotograma:', r['total'], r['pass'], '· llamadas', r['calls'])
    for k, v in r['by']: print('  %5d  %s' % (v, k))
if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('&')]
    extra = ''.join(x for x in sys.argv[1:] if x.startswith('&'))
    xz = [float(a[0]), float(a[1])] if len(a) >= 2 else [None, None]
    h = functools.partial(Quiet, directory=str(ROOT / 'dist' / 'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu{extra}', xz))
        finally: srv.shutdown()
