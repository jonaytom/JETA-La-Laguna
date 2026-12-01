"""v1.4.64 (tirones sueltos: un 2–3 % de fotogramas lentos en el benchmark): pasa el benchmark (src/12z_bench.js) y lista
cada fotograma de más de 25 ms con su CPU y lo que tardó cada parte (render, peds, traffic, js…), y la media de cada
parte en toda la ruta, para ver si los lentos son de una parte concreta o de fuera del fotograma (CPU baja).
Uso: python tests/herramientas/sonda_lentos_bench.py [pie|coche|ambos] [n=1] [extra_url]"""
import asyncio, collections, functools, http.server, sys, threading
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from benchmark import one, Quiet
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
async def main(port, ruta, n, extra):
    async with async_playwright() as pw:
        for k in range(n):
            r = await one(pw, f'http://127.0.0.1:{port}/?q=alta&gpu=webgpu&bench={ruta}{extra}')
            for name, v in r.items():
                L = v.get('lentos', [])
                print('\n== %s pasada %d: %.1f FPS, p99 %.1f ms, %d fotogramas >25 ms de %d' % (name, k + 1, v['fps'], v['ms_p99'], len(L), v['fotogramas']))
                print('   media por fotograma:', v.get('partes_ms'))
                bajos = [x for x in L if x['cpu'] < x['ms'] * 0.6]
                print('   con CPU baja (<60 %% del fotograma): %d · con CPU alta: %d' % (len(bajos), len(L) - len(bajos)))
                exceso = collections.Counter()
                for x in L:
                    for p, ms in x.items():
                        if p not in ('i', 'ms', 'cpu'): exceso[p] += ms - v['partes_ms'].get(p, 0)
                print('   exceso medio por parte en los lentos:', {p: round(e / max(1, len(L)), 1) for p, e in exceso.most_common(8)})
                for x in L[:40]: print('   ', x)
if __name__ == '__main__':
    ruta = sys.argv[1] if len(sys.argv) > 1 else 'pie'
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    extra = sys.argv[3] if len(sys.argv) > 3 else ''
    h = functools.partial(Quiet, directory=str(ROOT / 'dist' / 'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(srv.server_port, ruta, n, extra))
        finally: srv.shutdown()
