"""v1.4.58: qué cuesta cada parte del fotograma (CPU por partes, llamadas, triángulos) con distinto tráfico, en la GPU
local y calidad alta. Uso: python tests/herramientas/sonda_fps_trafico_gpu.py [coches1 coches2 ...]  (por defecto 24 36 48)"""
import asyncio, functools, http.server, json, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[2]
SITES = [('Casco a pie', -60, -230, -10, -150, False), ('Menceyes en coche', 494, 1156, 539, 1203, True)]

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

MEASURE = """([x,z]) => new Promise(resolve => {
  // (a frame = the main scene with the main camera: WebGPU also calls scene.onAfterRender for the shadow passes)
  const d=__dbg, R=d.renderer, old=R.render, frames=[], calls=[], tris=[], sh=[];
  R.render=function(sc,cam){ const t0=performance.now(), c0=R.info.render.drawCalls; const o=old.apply(this,arguments);
    if(cam===d.sun.shadow.camera) sh.push([performance.now()-t0, R.info.render.drawCalls-c0]);
    if(sc===d.scene && cam===d.camera){ frames.push(performance.now());
    const r=R.info.render; calls.push(r.drawCalls ?? r.calls); tris.push(r.triangles);} return o; };
  setTimeout(()=>{ R.render=old;
    const g=frames.slice(1).map((t,i)=>t-frames[i]).sort((a,b)=>a-b), q=p=>g[Math.max(0,Math.ceil(g.length*p)-1)];
    const avg=a=>a.reduce((s,v)=>s+v,0)/Math.max(1,a.length);
    const P={}; for (const k in window.__prof) P[k]=+window.__prof[k].toFixed(2);
    const traffic=d.CARS.filter(c=>c.mode==='traffic'), motos=traffic.filter(c=>c.model&&c.model.moto);
    resolve({fps:+((frames.length-1)*1000/(frames.at(-1)-frames[0])).toFixed(1), ms_med:+q(.5).toFixed(1), p95:+q(.95).toFixed(1),
      llamadas:Math.round(avg(calls)), triangulos:Math.round(avg(tris)), cpu:P, trafico:traffic.length, motos:motos.length,
      cache_sombra:(d.SHADOW_CACHE||{}).n && [...d.SHADOW_CACHE.n], cache_on:(d.SHADOW_CACHE||{}).on, sombra_ms:+avg(sh.map(x=>x[0])).toFixed(2), sombra_llamadas:Math.round(avg(sh.map(x=>x[1]))), sombras_por_fotograma:+(sh.length/Math.max(1,frames.length)).toFixed(2), coches_cerca:traffic.filter(c=>Math.hypot(c.x-d.PLAYER.x,c.z-d.PLAYER.z)<150).length, peatones:d.PEDS.length});
  },6000); })"""

async def measure(url, counts):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU','--disable-gpu-vsync','--disable-frame-rate-limit'])  # (Chrome del PC: el Chromium de Playwright no tiene WebGPU; sin vsync para ver el margen)
        pg = await b.new_page(viewport={'width':1920,'height':1080}, device_scale_factor=1)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url)
        await pg.wait_for_function('window.__GAME_READY', timeout=240000)
        print('gpu:', await pg.evaluate('__dbg.USE_GPU'), flush=True)
        for n in counts:
            for name, x, z, tx, tz, drive in SITES:
                await pg.evaluate("""([x,z,tx,tz,drive,n]) => { const d=__dbg,P=d.PLAYER; window.__manual=true;
                  document.getElementById('menu').style.display='none';
                  if(P.car){const p=P.car; d.exitCar(); p.remove();}
                  d.GAME.lock=()=>{}; d.GAME.state='play'; d.GAME.tod=12; d.Q.traffic=n;
                  for (const c of d.CARS.slice()) if (c.mode==='traffic') c.remove();
                  const h=Math.atan2(tx-x,tz-z); Object.assign(P,{x,z,y:d.heightAt(x,z)+.17,h,low:null,dead:false,interior:null}); d.CAM.yaw=h;
                  if(drive){ const c=new d.Car(null,0x215e90,x,z,h,d.VMODELS.reventon); d.enterCar(c); }
                  __step(10); window.__manual=false; }""", [x,z,tx,tz,drive,n])
                await pg.wait_for_timeout(9000)  # (the traffic fills in: 2 cars per pass of manageTraffic)
                if drive: await pg.keyboard.down('KeyW')
                await pg.wait_for_timeout(1500)
                st = await pg.evaluate(MEASURE, [x,z])
                if drive: await pg.keyboard.up('KeyW')
                print('trafico=%d' % n, name, json.dumps(st, ensure_ascii=False), flush=True)
        await b.close()

if __name__ == '__main__':
    counts = [int(a) for a in sys.argv[1:]] or [24, 36, 48]
    h = functools.partial(Quiet, directory=str(ROOT/'dist'/'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(measure(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu' + __import__('os').environ.get('EXTRA', ''), counts))
        finally: srv.shutdown()
