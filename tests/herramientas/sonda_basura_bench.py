"""v1.4.64 (tirones sueltos: el juego reserva ~0,9 MB por fotograma, ~54 MB/s, y la recogida de basura empuja fotogramas
al siguiente intervalo): pasa la ruta del benchmark (src/12z_bench.js) con el muestreo de reservas de memoria de Chrome
(HeapProfiler.startSampling) y dice qué funciones reservan más (propio y con lo que llaman), en MB por segundo de ruta.
Uso: python tests/herramientas/sonda_basura_bench.py [pie|coche] [extra_url]"""
import asyncio, collections, functools, http.server, sys, threading, time
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def walk(n, stack, selfc, totc, chains):
    cf = n['callFrame']
    k = '%s (%s:%d)' % (cf['functionName'] or '(anónima)', cf['url'].split('/')[-1], cf['lineNumber'] + 1)
    st = stack + [k]
    s = n.get('selfSize', 0)
    selfc[k] += s
    if s:
        for f in set(st): totc[f] += s
        chains[' < '.join(reversed(st[-5:]))] += s
    for c in n.get('children', []): walk(c, st, selfc, totc, chains)
async def main(port, ruta, extra):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU','--disable-gpu-vsync','--disable-frame-rate-limit'])
        pg = await b.new_page(viewport={'width':1920,'height':1080}, device_scale_factor=1)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(f'http://127.0.0.1:{port}/?q=alta&gpu=webgpu{extra}'); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        cdp = await pg.context.new_cdp_session(pg)
        await cdp.send('HeapProfiler.enable')
        await pg.evaluate("(r) => { window.__BENCH_DONE = null; BENCH_GO(r); }".replace('BENCH_GO(r)', "__dbg.BENCH ? __dbg.BENCH.start(r, (x) => window.__BENCH_DONE = x) : null"), ruta)
        await pg.wait_for_timeout(2500)
        await cdp.send('HeapProfiler.startSampling', {'samplingInterval': 4096, 'includeObjectsCollectedByMajorGC': True, 'includeObjectsCollectedByMinorGC': True})
        t0 = time.time(); await pg.wait_for_timeout(10000); secs = time.time() - t0
        prof = (await cdp.send('HeapProfiler.stopSampling'))['profile']
        await b.close()
    selfc, totc, chains = collections.Counter(), collections.Counter(), collections.Counter()
    walk(prof['head'], [], selfc, totc, chains)
    T = sum(selfc.values())
    print('reservado en %.1f s: %.0f MB (%.1f MB/s, %.2f MB por fotograma a 60 FPS)' % (secs, T / 1048576, T / 1048576 / secs, T / 1048576 / secs / 60))
    print('\npropio:')
    for k, v in selfc.most_common(30): print('  %5.1f %%  %6.2f MB/s  %s' % (100 * v / T, v / 1048576 / secs, k))
    print('\ncon lo que llaman:')
    for k, v in totc.most_common(40): print('  %5.1f %%  %s' % (100 * v / T, k))
    print('\ncadenas (5 niveles):')
    for k, v in chains.most_common(25): print('  %5.1f %%  %s' % (100 * v / T, k))
if __name__ == '__main__':
    ruta = sys.argv[1] if len(sys.argv) > 1 else 'pie'
    extra = sys.argv[2] if len(sys.argv) > 2 else ''
    h = functools.partial(Quiet, directory=str(ROOT / 'dist' / 'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(srv.server_port, ruta, extra))
        finally: srv.shutdown()
