"""v1.4.62 (tirón del primer coche): perfil de CPU (muestreo de Chrome) de los primeros fotogramas tras montarse en el
primer coche con WebGPU, con el tiempo de cada fotograma. Misma escena que sonda_tirones_gpu.py (SOLO_COCHE).
Uso: python tests/herramientas/perfil_primer_coche.py [carpeta web] [fotogramas=6]"""
import asyncio, functools, http.server, json, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
sys.path.insert(0, str(Path(__file__).parent))
from perfil_cpu_gpu import summarize
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main(url, nf):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width':1920,'height':1080})
        await pg.add_init_script("window.__modo = '" + __import__('os').environ.get('MODO', '') + "'; window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        await pg.evaluate("""() => { const d=__dbg,P=d.PLAYER; document.getElementById('menu').style.display='none'; d.AUDIO.init(); d.GAME.state='play'; d.GAME.lock=()=>{};
          Object.assign(P,{x:-60,z:-230,y:d.heightAt(-60,-230)+.17}); d.GAME.tod=12; }""")
        await pg.wait_for_timeout(4000)
        await pg.evaluate("""() => { const B=__dbg.renderer.backend; window.__subidas=[]; const cur=()=>{ const L=__subidas; if(!L.length||L[L.length-1].cerrado) L.push({buf:0,kb:0,tex:0,texkb:0,cuales:{}}); return L[L.length-1]; };
          for (const fn of ['createAttribute','createIndexAttribute','createStorageAttribute']) { const o=B[fn]; if(!o) continue; B[fn]=function(at){ const c=cur(); c.buf++; const n=at&&at.array?at.array.byteLength:0; c.kb+=n/1024; const who=window.__dueno&&window.__dueno.get(at); const k=who||'?'; c.cuales[k]=(c.cuales[k]||0)+1; return o.apply(this,arguments); }; }
          for (const fn of ['createTexture','updateTexture','generateMipmaps']) { const o=B[fn]; if(!o) continue; B[fn]=function(t){ const c=cur(); c.tex++; const im=t&&t.image; const k=fn+':'+((t&&t.name)||(im&&im.width+'x'+im.height)||''); c.cuales[k]=(c.cuales[k]||0)+1; return o.apply(this,arguments); }; } }""")
        await pg.evaluate("""() => { const M=new Map(); __dbg.scene.traverse((o)=>{ if(!o.geometry) return; const ch=[]; for(let p=o;p&&p.parent;p=p.parent) ch.push((p.name||p.type).replace(/[0-9]+/g,'#')); const d=ch.slice(-2).reverse().join('>')+' '+(o.isInstancedMesh?'I':o.isBatchedMesh?'B':o.isSkinnedMesh?'S':''); const g=o.geometry; for(const a of Object.values(g.attributes)) M.set(a.isInterleavedBufferAttribute?a.data:a,d); if(g.index) M.set(g.index,d); }); window.__dueno=M; }""")
        await pg.evaluate("""() => { const R=__dbg.renderer, O=R._objects; window.__cuenta=[{ro:0,ms:0,shadowMs:0,n:0}]; const cur=()=>__cuenta[__cuenta.length-1];
          const oc=O.createRenderObject.bind(O); O.createRenderObject=function(){ cur().ro++; return oc.apply(this,arguments); };
          const orr=R.render.bind(R); R.render=function(sc){ const t=performance.now(); const r=orr.apply(this,arguments); if(sc===__dbg.scene){ cur().ms+=performance.now()-t; cur().n++; } return r; }; }""")
        cdp = await pg.context.new_cdp_session(pg)
        await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', {'interval': 100})
        await cdp.send('Profiler.start')
        ms = await pg.evaluate("""(nf) => new Promise(res => { const d=__dbg,P=d.PLAYER; if (window.__modo === 'giro') d.CAM.yaw += Math.PI; else if (window.__modo === 'dos') { const c0=new d.Car(null,0x215e90,P.x+3,P.z,0,d.VMODELS.reventon); d.enterCar(c0); } else { const c=new d.Car(null,0x215e90,P.x+3,P.z,0,d.VMODELS.reventon); d.enterCar(c); }
          const log=[]; let prev=performance.now(), i=0; const t=()=>{ __cuenta.push({ro:0,ms:0,n:0}); if (window.__subidas.length) window.__subidas[window.__subidas.length-1].cerrado=true; else window.__subidas.push({cerrado:true}); const now=performance.now(); log.push(Math.round(now-prev)); prev=now; if(++i>=nf) return res(log); requestAnimationFrame(t); }; requestAnimationFrame(t); })""", nf)
        r = await cdp.send('Profiler.stop')
        print('fotogramas (ms):', ms)
        print('   render(scene) ms y objetos de dibujo nuevos por fotograma:', [(round(c['ms']), c['ro']) for c in await pg.evaluate('window.__cuenta')])
        for i, x in enumerate(await pg.evaluate('window.__subidas')): print('   subidas', i, {k: (round(v) if isinstance(v, float) else (dict(sorted(v.items(), key=lambda kv: -kv[1])[:25]) if isinstance(v, dict) else v)) for k, v in x.items() if k != 'cerrado'})
        summarize(r['profile'], 40)
        json.dump(r['profile'], open(ROOT / 'reportes' / 'perfil_primer_coche.cpuprofile', 'w'))
        await b.close()
if __name__ == '__main__':
    web = sys.argv[1] if len(sys.argv) > 1 else str(ROOT / 'dist' / 'web')
    nf = int(sys.argv[2]) if len(sys.argv) > 2 else 6
    h = functools.partial(Quiet, directory=web)
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu', nf))
        finally: srv.shutdown()
