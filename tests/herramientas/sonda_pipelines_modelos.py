"""v1.4.63 (pipeline suelto de coches del tráfico): con WebGPU, tras cargar, aparece delante del jugador un vehículo de
cada modelo de VMODELS (y de cada tipo viejo: bus, police, sport…), de uno en uno, y dice cuántos pipelines nuevos estrena
cada uno y lo que tarda su primer fotograma. Lo que salga con pipelines nuevos no se precompiló al cargar.
Uso: python tests/herramientas/sonda_pipelines_modelos.py [extra_url]"""
import asyncio, functools, http.server, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
RUN = r"""async () => {
  const d = __dbg, P = d.PLAYER, R = d.renderer, out = [];
  document.getElementById('menu').style.display = 'none'; d.AUDIO.init(); d.GAME.state = 'play'; d.GAME.lock = () => {};
  Object.assign(P, { x: -60, z: -230, y: d.heightAt(-60, -230) + .17 }); d.GAME.tod = 12;
  const raf = () => new Promise(r => requestAnimationFrame(r)), wait = (ms) => new Promise(r => setTimeout(r, ms));
  await wait(3000);
  window.__vistos = new Set(); for (const ro of R._objects._renderObjects) { const pp = R._pipelines.get(ro).pipeline; if (pp) window.__vistos.add(pp); }
  const pipes = () => R._pipelines.caches.size;
  const list = Object.keys(d.VMODELS).map(k => [k, null]).concat(['bus', 'police', 'sport', 'compact', 'taxi', 'van', 'truck'].map(t => [null, t]));
  for (const [id, type] of list) {
    const p0 = pipes(), h = d.CAM.yaw, x = P.x + Math.sin(h) * 7, z = P.z + Math.cos(h) * 7;
    let c, err = '';
    const t0 = performance.now();
    try { c = id ? new d.Car(null, 0x8a3b2f, x, z, h + 1.2, d.VMODELS[id]) : new d.Car(type, 0x8a3b2f, x, z, h + 1.2); } catch (e) { err = String(e).slice(0, 80); }
    const tNew = performance.now() - t0;
    await raf(); const t1 = performance.now(); await raf(); const f1 = performance.now() - t1;
    await raf(); await raf();
    const quien = [];
    if (pipes() > p0) { const old = window.__vistos; for (const ro of R._objects._renderObjects) { const pp = R._pipelines.get(ro).pipeline; if (pp && !old.has(pp)) { const m = ro.material, o = ro.object; quien.push([m.type, m.name, m.transparent ? 'transp' : '', m.map ? (m.map.image && m.map.image.width) + 'x' + (m.map.image && m.map.image.height) : '', m.side, o.name || (o.parent && o.parent.name) || o.type, ro.context && ro.context.depthTexture ? 'depth' : '', pp.cacheKey.slice(-60)].join(' ')); old.add(pp); } } }
    for (const ro of R._objects._renderObjects) { const pp = R._pipelines.get(ro).pipeline; if (pp) window.__vistos.add(pp); }
    out.push({ m: id || type, nuevos: pipes() - p0, quien, crearMs: Math.round(tNew), fotoMs: Math.round(f1), err });
    try { c && c.remove(); } catch (e) {}
    await raf();
  }
  return out;
}"""
async def main(url):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width':1920,'height':1080})
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        out = await pg.evaluate(RUN)
        await b.close()
    malos = [o for o in out if o['nuevos'] or o['err']]
    print('%d modelos; con pipelines nuevos o error: %d' % (len(out), len(malos)))
    for o in out:
        print('  %s %-22s nuevos %d  crear %d ms  foto %d ms %s' % ('!!' if (o['nuevos'] or o['err']) else '  ', o['m'], o['nuevos'], o['crearMs'], o['fotoMs'], o['err']))
        for q in o.get('quien', []): print('        ', q)
if __name__ == '__main__':
    extra = sys.argv[1] if len(sys.argv) > 1 else ''
    h = functools.partial(Quiet, directory=str(ROOT / 'dist' / 'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu' + extra))
        finally: srv.shutdown()
