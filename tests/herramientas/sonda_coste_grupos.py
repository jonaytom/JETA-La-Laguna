"""v1.4.66 (paso 1 del orden de rendimiento: ¿compensa juntar las piezas sueltas en BatchedMesh?): en un sitio fijo y con
WebGPU, mide el tiempo de CPU de `renderer.render(scene, camera)` con todo y escondiendo cada grupo de objetos que
three.js pinta uno a uno (los de `sonda_fuera_bundles.py`), alternando varias veces. Lo que baja al esconder un grupo es
lo máximo que se puede ganar juntándolo.
Uso: python tests/herramientas/sonda_coste_grupos.py [x y] [vueltas=4]"""
import asyncio
import functools
import http.server
import statistics
import sys
import threading
from pathlib import Path

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[2]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a: object) -> None:
        pass


# each group: a JS test (o = the object, m = its material, t = its top ancestor under the scene) of what is hidden
GROUPS: dict[str, str] = {
    'instanciadas': "o.isInstancedMesh && t.name === 'inst'",
    'juntadas_fuera': "t.name === 'fusion' && !o.material.transparent",
    'calzada_orden': "/^chunk:(asphalt|sidewalk|disc|footway|paving|dirt|grass|aL_)/.test(t.name)",
    'transparentes': "!!o.material && !!o.material.transparent && !o.isSkinnedMesh",
}

SETUP = r"""async ([x, z, groups]) => {
  const d = __dbg, R = d.renderer, P = d.PLAYER;
  document.getElementById('menu').style.display = 'none'; d.GAME.state = 'play'; d.GAME.lock = () => {};
  if (x !== null) Object.assign(P, { x, z, y: d.heightAt(x, z) + .17 });
  d.GAME.tod = 12;
  const raf = () => new Promise((r) => requestAnimationFrame(r));
  for (let i = 0; i < 240; i++) await raf();
  const top = (o) => { let q = o; while (q.parent && q.parent !== d.scene && !q.parent.isBundleGroup) q = q.parent; return q; };
  window.__G = {};
  for (const [k, test] of Object.entries(groups)) {
    const f = new Function('o', 't', 'return ' + test), L = [];
    d.scene.traverse((o) => { if ((o.isMesh || o.isSprite) && o.material && !o.parent?.isBundleGroup && f(o, top(o))) L.push(o); });
    window.__G[k] = L;
  }
  const orig = R.render.bind(R);
  window.__T = [];
  R.render = (s, c) => { const t0 = performance.now(); const r = orig(s, c); if (s === d.scene) __T.push(performance.now() - t0); return r; };
  return Object.fromEntries(Object.entries(__G).map(([k, L]) => [k, L.length]));
}"""

MEASURE = r"""async ([k, n]) => {
  const raf = () => new Promise((r) => requestAnimationFrame(r));
  const L = k ? __G[k] : [], was = L.map((o) => o.visible);
  L.forEach((o) => { o.visible = false; });
  for (let i = 0; i < 20; i++) await raf();
  __T.length = 0;
  for (let i = 0; i < n; i++) await raf();
  L.forEach((o, i) => { o.visible = was[i]; });
  const s = __T.slice().sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}"""


async def main(url: str, xz: list[float | None], vueltas: int) -> None:
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio',
                                                           '--enable-unsafe-webgpu', '--enable-features=WebGPU',
                                                           '--disable-gpu-vsync', '--disable-frame-rate-limit'])
        try:
            pg = await b.new_page(viewport={'width': 1920, 'height': 1080}, device_scale_factor=1)
            await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
            await pg.goto(url)
            await pg.wait_for_function('window.__GAME_READY', timeout=300000)
            sizes = await pg.evaluate(SETUP, [xz[0], xz[1], GROUPS])
            print('objetos por grupo:', sizes)
            res: dict[str, list[float]] = {k: [] for k in ['todo', *GROUPS]}
            for _ in range(vueltas):
                for k in res:
                    res[k].append(await pg.evaluate(MEASURE, [None if k == 'todo' else k, 120]))
        finally:
            await b.close()
    base = statistics.median(res['todo'])
    print('render(scene) mediana con todo: %.2f ms' % base)
    for k, v in res.items():
        if k == 'todo':
            continue
        m = statistics.median(v)
        n = sizes.get(k, 0)
        print('  sin %-15s %.2f ms (%+.2f ms, %d objetos, %.1f µs por objeto)' % (k, m, m - base, n, 1000 * (base - m) / n if n else 0))


if __name__ == '__main__':
    args = [a for a in sys.argv[1:]]
    xz: list[float | None] = [float(args[0]), float(args[1])] if len(args) >= 2 else [None, None]
    vueltas = int(args[2]) if len(args) >= 3 else 4
    h = functools.partial(Quiet, directory=str(ROOT / 'dist' / 'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try:
            asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu', xz, vueltas))
        finally:
            srv.shutdown()
