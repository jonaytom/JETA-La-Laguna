"""v1.4.65 (tirones sueltos: en la ruta en coche del benchmark hay un fotograma de ~50 ms con la CPU normal que se repite
en el mismo sitio, el fotograma 196): traza de Chrome (Tracing) de un trozo de la ruta del benchmark (src/12z_bench.js).
Dice cada fotograma del trozo y, para los más lentos, las tareas de cada hilo (página, GPU, trabajadores) que caen en él.
Uso: python tests/herramientas/traza_bench.py [pie|coche] [desde=170] [hasta=225] [extra_url]"""
import asyncio, collections, functools, http.server, json, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
CATS = 'blink.user_timing,toplevel,blink,v8,v8.execute,disabled-by-default-v8.gc,gpu,gpu.dawn,webgpu,disabled-by-default-webgpu,disabled-by-default-gpu.dawn,viz,cc,disabled-by-default-devtools.timeline'
async def main(url, a, z):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio',
                                                           '--enable-unsafe-webgpu', '--enable-features=WebGPU', '--disable-gpu-vsync',
                                                           '--disable-frame-rate-limit', '--enable-precise-memory-info', '--js-flags=--expose-gc'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}, device_scale_factor=1)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url)
        await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        await pg.wait_for_function(f'__dbg.BENCH.cur && __dbg.BENCH.cur.frame >= {a - 15}', timeout=300000, polling='raf')
        await b.start_tracing(page=pg, categories=CATS.split(','))
        # each frame of the route, with the route's own frame number, marked in the trace
        await pg.evaluate("""() => { const B = __dbg.BENCH, f0 = B.frame.bind(B); B.frame = (now, work) => { const C = B.cur;
          if (C) performance.mark('F' + C.frame); f0(now, work); }; }""")
        await pg.wait_for_function(f'!__dbg.BENCH.cur || __dbg.BENCH.cur.frame >= {z}', timeout=300000, polling='raf')
        raw = await b.stop_tracing()
        await b.close()
    ev = json.loads(raw)['traceEvents'] if raw.strip().startswith(b'{') else json.loads(raw)
    pn, names = {}, {}
    for e in ev:
        if e.get('ph') == 'M' and e.get('name') == 'process_name': pn[e['pid']] = e['args']['name']
    for e in ev:
        if e.get('ph') == 'M' and e.get('name') == 'thread_name':
            names[(e['pid'], e['tid'])] = e['args']['name'] + ' [' + pn.get(e['pid'], '?') + ']'
    marks = sorted((e['ts'], int(e['name'][1:])) for e in ev if e.get('name', '').startswith('F') and e['name'][1:].lstrip('-').isdigit() and e.get('ph') in ('R', 'I', 'n', 'b', 'i'))
    fr = [(marks[k][1], marks[k - 1][0], marks[k][0]) for k in range(1, len(marks)) if a <= marks[k][1] <= z]
    print('fotogramas %d-%d (ms):' % (a, z), ' '.join('%d:%.0f' % (i, (t1 - t0) / 1000) for i, t0, t1 in fr))
    slow = sorted(fr, key=lambda f: f[1] - f[2])[:6]
    X = [e for e in ev if e.get('ph') == 'X' and 'dur' in e]
    for i, t0, t1 in slow:
        print('\n== fotograma %d: %.1f ms' % (i, (t1 - t0) / 1000))
        by = collections.defaultdict(collections.Counter)
        for e in X:
            s, d = e['ts'], e['dur']
            ov = min(s + d, t1) - max(s, t0)
            if ov > 500: by[names.get((e['pid'], e['tid']), str(e['tid']))][e['name']] += ov
        for th, C in sorted(by.items(), key=lambda kv: -max(kv[1].values())):
            top = C.most_common(8)
            if top[0][1] < 2000: continue
            print('  ', th + ':', ', '.join('%s %.1f' % (k, v / 1000) for k, v in top))
if __name__ == '__main__':
    ruta = sys.argv[1] if len(sys.argv) > 1 else 'coche'
    a = int(sys.argv[2]) if len(sys.argv) > 2 else 170
    z = int(sys.argv[3]) if len(sys.argv) > 3 else 225
    extra = sys.argv[4] if len(sys.argv) > 4 else ''
    h = functools.partial(Quiet, directory=str(ROOT / 'dist' / 'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu&bench={ruta}{extra}', a, z))
        finally: srv.shutdown()
