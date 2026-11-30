"""v1.4.60: los avisos de la consola con WebGPU, agrupados, con el origen de los de TSL (?trazastsl=1).
Uso: python tests/herramientas/sonda_consola_gpu.py [extra_url]"""
import asyncio, functools, http.server, sys, threading, collections, re
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main(url):
    msgs = []
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width':1280,'height':720})
        pg.on('console', lambda m: msgs.append((m.type, m.text)) if m.type in ('warning', 'error') else None)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        for x, z, drive in [(-60, -230, False), (494, 1156, True), (-1937, -232, True)]:
            await pg.evaluate("""([x,z,drive]) => { const d=__dbg,P=d.PLAYER; window.__manual=true; document.getElementById('menu').style.display='none';
              d.GAME.state='play'; d.GAME.tod=21; Object.assign(P,{x,z,y:d.heightAt(x,z)+.17}); if(drive){ const c=new d.Car(null,0x215e90,x,z,0,d.VMODELS.reventon); d.enterCar(c);} __step(20); window.__manual=false; }""", [x, z, drive])
            await pg.wait_for_timeout(3000)
        sin_uv = await pg.evaluate('''() => { const out = {}; __dbg.scene.traverse(o => { if (!o.isMesh || !o.geometry || o.geometry.attributes.uv) return;
          const ms = Array.isArray(o.material) ? o.material : [o.material];
          if (ms.some(m => m && (m.map || m.normalMap || m.roughnessMap || m.alphaMap || m.aoMap || m.isNodeMaterial && m.colorNode))) { let p = o, n = []; while (p && n.length < 3) { n.push(p.name || p.type); p = p.parent; } const m0 = ms.find(m => m && m.map); const k = n.join('<') + ' geo=' + o.geometry.type + ' v=' + o.geometry.attributes.position.count + ' mat=' + (m0 ? (m0.name || '') + ' map=' + (m0.map.name || m0.map.image && (m0.map.image.width + 'x' + m0.map.image.height)) + ' col=' + m0.color.getHexString() : '?') + ' ud=' + JSON.stringify(o.userData).slice(0,60); out[k] = (out[k] || 0) + 1; } });
          return out; }''')
        print('mallas con textura y sin uv:', sin_uv)
        await b.close()
    groups = collections.OrderedDict()
    for t, m in msgs:
        k = re.sub(r'\d+', '#', m.split('\n')[0])[:160]
        g = groups.setdefault(k, [0, m])
        g[0] += 1
    for k, (n, full) in groups.items():
        print('%5d  %s' % (n, k))
        if 'Return statement' in k or 'not found' in k:
            print('       ', '\n        '.join(full.split('\n')[1:12]))
if __name__ == '__main__':
    extra = sys.argv[1] if len(sys.argv) > 1 else ''
    h = functools.partial(Quiet, directory=str(ROOT/'dist'/'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu&trazastsl=1{extra}'))
        finally: srv.shutdown()
