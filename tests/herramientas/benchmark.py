"""v1.4.61: el benchmark del juego (src/12z_bench.js): un recorrido fijo a pie (Calle Obispo Rey Redondo) y otro en
coche (Avenida de los Menceyes), con la misma semilla, la lógica a pasos fijos y la misma calidad, en el Chrome del PC
(con WebGPU, sin límite de FPS). Cada pasada es una carga nueva del juego; se repite N veces y se da la mediana y la
dispersión. Los resultados se guardan en reportes/benchmark/<versión>_<motor>[_<etiqueta>].json y se comparan con el
último guardado de otra versión.
Uso: python tests/herramientas/benchmark.py [--n 3] [--webgl] [--q alta] [--extra "&sinsombracache=1"] [--etiqueta x] [--web carpeta]
(v1.4.64: --web pasa el benchmark sobre otra carpeta web, p. ej. una copia de la versión anterior, para alternarlas)
"""
import argparse, asyncio, functools, http.server, json, statistics, threading, time
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'reportes' / 'benchmark'

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

async def one(pw, url):
    b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio',
                                                       '--enable-unsafe-webgpu', '--enable-features=WebGPU',
                                                       '--disable-gpu-vsync', '--disable-frame-rate-limit', '--enable-precise-memory-info', '--js-flags=--expose-gc'])
    try:
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}, device_scale_factor=1)
        pg.on('console', lambda m: print('   consola:', m.text[:300]) if m.type in ('error', 'warning') or 'BENCH' in m.text or 'benchmark' in m.text else None)
        pg.on('pageerror', lambda e: print('   ERROR:', str(e)[:300]))
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url)
        await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        print('   juego listo', flush=True)
        await pg.wait_for_function('window.__BENCH_DONE', timeout=300000, polling=1000)
        return await pg.evaluate('window.__BENCH_DONE')
    finally:
        await b.close()

async def main(a):
    ver = (ROOT / 'VERSION').read_text().strip()
    url_q = f'?q={a.q}&bench=ambos' + ('&gpu=webgl' if a.webgl else '&gpu=webgpu') + a.extra
    h = functools.partial(Quiet, directory=a.web or str(ROOT / 'dist' / 'web'))
    runs = []
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        async with async_playwright() as pw:
            for i in range(a.n):
                r = await one(pw, f'http://127.0.0.1:{srv.server_port}/{url_q}')
                runs.append(r)
                print('pasada', i + 1, ' | '.join('%s %.1f FPS (p95 %.1f ms, CPU %.1f ms)' % (k, v['fps'], v['ms_p95'], v['cpu_ms']) for k, v in r.items()), flush=True)
        srv.shutdown()
    res = {'version': ver, 'motor': runs[0]['pie']['gpu'], 'calidad': a.q, 'extra': a.extra, 'fecha': time.strftime('%Y-%m-%d %H:%M'), 'rutas': {}}
    for k in runs[0]:
        vals = {m: [r[k][m] for r in runs] for m in ('fps', 'ms_mediana', 'ms_p95', 'ms_p99', 'lentos_pct', 'cpu_ms', 'memoria_mb') if runs[0][k].get(m) is not None}
        res['rutas'][k] = {m: {'mediana': round(statistics.median(v), 2), 'min': round(min(v), 2), 'max': round(max(v), 2)} for m, v in vals.items()}
        res['rutas'][k]['calle'] = runs[0][k]['calle']
    OUT.mkdir(parents=True, exist_ok=True)
    name = '%s_%s%s.json' % (ver, 'webgl' if a.webgl else 'webgpu', ('_' + a.etiqueta) if a.etiqueta else '')
    prev = sorted([p for p in OUT.glob('*_%s*.json' % ('webgl' if a.webgl else 'webgpu')) if p.name != name], key=lambda p: p.stat().st_mtime)
    (OUT / name).write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding='utf-8')
    print('\nBENCHMARK %s · %s · %s %s (%d pasadas) -> %s' % (ver, res['motor'], a.q, a.extra, a.n, name))
    old = json.loads(prev[-1].read_text(encoding='utf-8')) if prev else None
    for k, v in res['rutas'].items():
        line = '  %-6s %5.1f FPS (%.1f–%.1f) · mediana %.1f ms · p95 %.1f · p99 %.1f · lentos %.1f %% · CPU %.1f ms' % (
            k, v['fps']['mediana'], v['fps']['min'], v['fps']['max'], v['ms_mediana']['mediana'], v['ms_p95']['mediana'],
            v['ms_p99']['mediana'], v['lentos_pct']['mediana'], v['cpu_ms']['mediana']) + (' · memoria %d MB' % v['memoria_mb']['mediana'] if 'memoria_mb' in v else '')
        if old and k in old['rutas']:
            o = old['rutas'][k]
            line += '   (antes %s: %.1f FPS, CPU %.1f ms)' % (prev[-1].stem, o['fps']['mediana'], o['cpu_ms']['mediana'])
        print(line)

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--n', type=int, default=3)
    ap.add_argument('--webgl', action='store_true')
    ap.add_argument('--q', default='alta')
    ap.add_argument('--extra', default='')
    ap.add_argument('--etiqueta', default='')
    ap.add_argument('--web', default='')
    asyncio.run(main(ap.parse_args()))
