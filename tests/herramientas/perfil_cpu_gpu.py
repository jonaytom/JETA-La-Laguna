"""v1.4.58: perfil de CPU (muestreo de Chrome) del juego jugando con WebGPU: qué funciones gastan el tiempo del fotograma.
Uso: python tests/herramientas/perfil_cpu_gpu.py <carpeta web> (p. ej. una copia de dist/web con three sin minificar)
v1.4.63: EXTRA="&sintodo=1" añade eso a la dirección; SOLO=pie (o coche) perfila solo ese sitio; SALIDA=x cambia el nombre
de los .cpuprofile (perfil_<sitio>_<x>.cpuprofile), para comparar dos variantes"""
import asyncio, os, functools, http.server, json, sys, threading, collections
from playwright.async_api import async_playwright
SITES = [('Casco a pie', -60, -230, -10, -150, False), ('Menceyes en coche', 494, 1156, 539, 1203, True)]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def summarize(prof, top=45):
    nodes = {n['id']: n for n in prof['nodes']}
    dt = collections.Counter()
    times = prof['timeDeltas']; samples = prof['samples']
    for s, d in zip(samples, times): dt[s] += d
    self_t = collections.Counter(); by_file = collections.Counter()
    parent = {}
    for n in prof['nodes']:
        for c in n.get('children', []): parent[c] = n['id']
    total_t = collections.Counter()
    for nid, t in dt.items():
        n = nodes[nid]; cf = n['callFrame']
        key = '%s (%s:%d)' % (cf['functionName'] or '(anónima)', cf['url'].split('/')[-1], cf['lineNumber'])
        self_t[key] += t; by_file[cf['url'].split('/')[-1] or cf['functionName']] += t
        seen = set(); p = nid
        while p is not None:
            cf2 = nodes[p]['callFrame']; k2 = '%s (%s:%d)' % (cf2['functionName'] or '(anónima)', cf2['url'].split('/')[-1], cf2['lineNumber'])
            if k2 not in seen: total_t[k2] += t; seen.add(k2)
            p = parent.get(p)
    T = sum(dt.values()) or 1
    print('  tiempo por archivo:', ', '.join('%s %.1f%%' % (k, 100 * v / T) for k, v in by_file.most_common(8)))
    print('  propio (self):')
    for k, v in self_t.most_common(top): print('    %5.1f%%  %s' % (100 * v / T, k))
    print('  inclusivo (total):')
    for k, v in total_t.most_common(top): print('    %5.1f%%  %s' % (100 * v / T, k))
async def run(url):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU','--disable-gpu-vsync','--disable-frame-rate-limit'])
        pg = await b.new_page(viewport={'width':1920,'height':1080}, device_scale_factor=1)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        print('gpu', await pg.evaluate('__dbg.USE_GPU'))
        cdp = await pg.context.new_cdp_session(pg)
        await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', {'interval': 200})
        for name, x, z, tx, tz, drive in SITES:
            if os.environ.get('SOLO') and (os.environ['SOLO'] == 'coche') != drive: continue
            await pg.evaluate("""([x,z,tx,tz,drive]) => { const d=__dbg,P=d.PLAYER; window.__manual=true; document.getElementById('menu').style.display='none';
              if(P.car){const p=P.car; d.exitCar(); p.remove();} d.GAME.lock=()=>{}; d.GAME.state='play'; d.GAME.tod=12;
              const h=Math.atan2(tx-x,tz-z); Object.assign(P,{x,z,y:d.heightAt(x,z)+.17,h,low:null,dead:false,interior:null}); d.CAM.yaw=h;
              if(drive){ const c=new d.Car(null,0x215e90,x,z,h,d.VMODELS.reventon); d.enterCar(c); } __step(10); window.__manual=false; }""", [x,z,tx,tz,drive])
            if drive: await pg.keyboard.down('KeyW')
            await pg.wait_for_timeout(4000)
            await cdp.send('Profiler.start'); await pg.wait_for_timeout(5000); r = await cdp.send('Profiler.stop')
            if drive: await pg.keyboard.up('KeyW')
            print('==', name); summarize(r['profile'])
            json.dump(r['profile'], open('perfil_%s%s.cpuprofile' % (name.split()[0].lower(), ('_' + os.environ['SALIDA']) if os.environ.get('SALIDA') else ''), 'w'))
        await b.close()
if __name__ == '__main__':
    root = sys.argv[1]
    h = functools.partial(Quiet, directory=root)
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(run(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu' + os.environ.get('EXTRA', '')))
        finally: srv.shutdown()
