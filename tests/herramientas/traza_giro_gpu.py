"""v1.4.62 (tirón del primer coche / primera vez que se mira a un sitio): traza de Chrome (Tracing) mientras la cámara
gira 180° (MODO=coche: montarse en un coche) con WebGPU. Dice los fotogramas y las tareas más largas de cada hilo
(principal de la página, GPU) en ese rato, para ver qué es el tiempo «nativo» que el perfil de JS no explica.
Uso: python tests/herramientas/traza_giro_gpu.py [fotogramas=4]"""
import asyncio, collections, functools, http.server, json, os, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
CATS = 'toplevel,blink,v8,v8.execute,disabled-by-default-v8.compile,disabled-by-default-v8.gc,gpu,gpu.dawn,webgpu,disabled-by-default-webgpu,disabled-by-default-gpu.dawn,viz,cc,disabled-by-default-devtools.timeline'
async def main(url, nf):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width':1920,'height':1080})
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        await pg.evaluate("""() => { const d=__dbg,P=d.PLAYER; document.getElementById('menu').style.display='none'; d.AUDIO.init(); d.GAME.state='play'; d.GAME.lock=()=>{};
          Object.assign(P,{x:-60,z:-230,y:d.heightAt(-60,-230)+.17}); d.GAME.tod=12; }""")
        await pg.wait_for_timeout(4000)
        await b.start_tracing(page=pg, categories=CATS.split(','))
        ms = await pg.evaluate("""([nf, coche, nada]) => new Promise(res => { const d=__dbg,P=d.PLAYER; performance.mark('GIRO');
          if (coche) { const c=new d.Car(null,0x215e90,P.x+3,P.z,0,d.VMODELS.reventon); d.enterCar(c); } else if (!nada) d.CAM.yaw += Math.PI;
          const log=[]; let prev=performance.now(), i=0; const t=()=>{ const now=performance.now(); log.push(Math.round(now-prev)); prev=now; if(++i>=nf) return res(log); requestAnimationFrame(t); }; requestAnimationFrame(t); })""", [nf, os.environ.get('MODO') == 'coche', os.environ.get('MODO') == 'nada'])
        raw = await b.stop_tracing()
        await b.close()
    print('fotogramas (ms):', ms)
    ev = json.loads(raw)['traceEvents'] if raw.strip().startswith(b'{') else json.loads(raw)
    names = {}
    pn = {}
    for e in ev:
        if e.get('ph') == 'M' and e.get('name') == 'process_name': pn[e['pid']] = e['args']['name']
    for e in ev:
        if e.get('ph') == 'M' and e.get('name') == 'thread_name': names[(e['pid'], e['tid'])] = e['args']['name'] + ('' if 'Cr' in e['args']['name'] else ' [' + pn.get(e['pid'], '?') + ']')
    print('eventos', len(ev), 'hilos', len(names))
    mark = [e['ts'] for e in ev if e.get('name') == 'GIRO']
    print('marca', bool(mark))
    t0 = mark[0] if mark else min(e['ts'] for e in ev if 'ts' in e)
    span = sum(ms) * 1000 + 20000
    by = collections.defaultdict(list)
    for e in ev:
        if e.get('ph') != 'X' or 'dur' not in e or (mark and not (t0 - 5000 <= e['ts'] <= t0 + span)): continue
        by[names.get((e['pid'], e['tid']), str(e['tid']))].append(e)
    for th, L in sorted(by.items(), key=lambda kv: -sum(x['dur'] for x in kv[1] if x['dur'] > 0)):
        tot = collections.Counter(); cnt = collections.Counter()
        for x in L: tot[x['name']] += x['dur']; cnt[x['name']] += 1
        print('\n==', th, '(%d eventos)' % len(L))
        for k, v in tot.most_common(40 if th in ('CrRendererMain', 'ThreadPoolForegroundWorker', 'CrGpuMain') else 12): print('   %7.1f ms  x%-5d %s' % (v / 1000, cnt[k], k))
if __name__ == '__main__':
    nf = int(sys.argv[1]) if len(sys.argv) > 1 else 4
    h = functools.partial(Quiet, directory=str(ROOT / 'dist' / 'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu', nf))
        finally: srv.shutdown()
