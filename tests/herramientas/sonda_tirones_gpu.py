"""v1.4.61 (Jonay: «sigue dando un tirón el paso de noche a día y de día a noche… y tirones al montarme en un coche la
primera vez»): el juego en marcha con WebGPU; la hora avanza rápido (atardecer 17→21 h y amanecer 4→8 h) y luego el
jugador se monta en un coche por primera vez. Apunta cada fotograma de más de 40 ms con la hora y lo que cambió justo
antes (mapa de reflejos, sombra del sol, luna, farolas, coche).
Uso: python tests/herramientas/sonda_tirones_gpu.py [extra_url]"""
import asyncio, functools, http.server, json, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
WATCH = r"""([t0, t1, frames]) => new Promise(res => {
  const d = __dbg, log = [], st = { env: null, sh: null, moon: null, lamps: null };
  let prev = performance.now(), i = 0;
  const R = d.renderer;
  const state = () => ({ env: d.scene.environment && d.scene.environment.uuid, moon: d.sun.position.y < 0,
                         pipes: R._pipelines ? R._pipelines.caches.size : -1 });
  const tick = () => {
    const now = performance.now(), ft = now - prev; prev = now;
    const s = state(), ch = [];
    for (const k in s) if (st[k] !== null && st[k] !== s[k]) ch.push(k);
    Object.assign(st, s);
    if (ft > 40 || ch.length) log.push({ i, tod: +d.GAME.tod.toFixed(2), ms: +ft.toFixed(0), cambia: ch.join(',') });
    if (++i >= frames) return res(log);
    d.GAME.tod = t0 + (t1 - t0) * i / frames;
    requestAnimationFrame(tick);
  };
  d.GAME.tod = t0; requestAnimationFrame(tick);
})"""
async def main(url):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width':1920,'height':1080})
        pg.on('console', lambda m: print('  ', m.text[:3000]) if 'COCHE' in m.text else None)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        await pg.evaluate("""() => { const d=__dbg,P=d.PLAYER; document.getElementById('menu').style.display='none'; d.AUDIO.init(); d.GAME.state='play'; d.GAME.lock=()=>{};
          Object.assign(P,{x:-60,z:-230,y:d.heightAt(-60,-230)+.17}); d.GAME.tod=16; }""")
        await pg.wait_for_timeout(4000)
        for name, t0, t1 in ([('atardecer', 17, 21.5), ('amanecer', 4, 8.5)] if not __import__('os').environ.get('SOLO_COCHE') else []):
            log = await pg.evaluate(WATCH, [t0, t1, 600])
            print('==', name, json.dumps(log, ensure_ascii=False), flush=True)
        # the first car: enter one standing beside the player, measure the next frames
        r = await pg.evaluate("""() => new Promise(res => { const d=__dbg,P=d.PLAYER; d.GAME.tod=12; const t0=performance.now(); const c=new d.Car(null,0x215e90,P.x+3,P.z,0,d.VMODELS.reventon);
          const t1=performance.now(); const PL=d.renderer._pipelines, og=PL.getForRender.bind(PL), nuevos=[]; PL.getForRender=function(ro){ const n0=PL.caches.size; const r=og.apply(this,arguments); if (PL.caches.size>n0) { const o=ro.object, m=ro.material; let p=o, ch=[]; while(p&&ch.length<3){ ch.push(p.name||p.type); p=p.parent; } nuevos.push(ch.join('<')+' | '+(m.name||m.type)+(m.isNodeMaterial?'':'')+' | '+(ro.camera===d.camera?'cam':ro.camera&&ro.camera.isOrthographicCamera?'sombra':'otra')); } return r; }; setTimeout(()=>{ PL.getForRender=og; console.log('COCHE nuevos '+JSON.stringify(nuevos)); }, 3000); d.enterCar(c); const t2=performance.now(); console.log('COCHE crear', Math.round(t1-t0), 'montarse', Math.round(t2-t1));
          const log=[]; let prev=performance.now(), i=0;
          const R=d.renderer, pc=()=>R._pipelines?R._pipelines.caches.size:-1; let p0=pc(); const tick=()=>{ const now=performance.now(); const p=pc(); log.push(+(now-prev).toFixed(0)+(p!==p0?'('+(p-p0)+'p)':'')); p0=p; prev=now; if(++i>=200) return res(log); requestAnimationFrame(tick); }; requestAnimationFrame(tick); })""")
        print('precompCity', await pg.evaluate('window.__precompCity'))
        print('== primer coche (ms de los 90 fotogramas tras montarse):', r[:20], 'lentos', [(i, x) for i, x in enumerate(r) if int(str(x).split('(')[0]) > 40], 'peor', max(int(str(x).split('(')[0]) for x in r), flush=True)
        await b.close()
if __name__ == '__main__':
    extra = sys.argv[1] if len(sys.argv) > 1 else ''
    h = functools.partial(Quiet, directory=str(ROOT/'dist'/'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu{extra}'))
        finally: srv.shutdown()
