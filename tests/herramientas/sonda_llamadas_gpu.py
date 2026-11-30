"""v1.4.59: de qué son las llamadas de dibujo de un fotograma con WebGPU (pasada principal y sombra), por tipo de objeto.
Uso: python tests/herramientas/sonda_llamadas_gpu.py"""
import asyncio, functools, http.server, json, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
SITES = [('Casco a pie', -60, -230, -10, -150, False), ('Menceyes en coche', 494, 1156, 539, 1203, True)]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
PROBE = """() => { const d=__dbg, R=d.renderer, out={principal:{}, sombra:{}}; let nf=0;
  const kind=(o)=>{ let p=o, top=o; while(p && p.parent && p.parent!==d.scene){ p=p.parent; } top=p||o;
    const car=d.CARS.find(c=>c.mesh===top); if(car) return car.model&&car.model.moto?'moto':'coche';
    if (o.isSkinnedMesh) return 'persona(piel)'; if (top.userData&&top.userData.noMerge) return 'persona/actor';
    const n=(o.name||top.name||o.type||'').replace(/[0-9_,\.-]+$/,''); return (o.isInstancedMesh?'inst:':o.isBatchedMesh?'batch:':'')+(n.split(':').slice(0,2).join(':')||'?'); };
  const orig=R._renderObjectDirect; let pass=null;
  R._renderObjectDirect=function(object){ if(pass){ const k=kind(object); pass[k]=(pass[k]||0)+1; } return orig.apply(this,arguments); };
  const oldR=R.render; R.render=function(sc,cam){ const prev=pass; pass = cam===d.sun.shadow.camera? out.sombra : (sc===d.scene&&cam===d.camera? out.principal : null); if(pass===out.principal) nf++; const o=oldR.apply(this,arguments); pass=prev; return o; };
  return new Promise(res=>setTimeout(()=>{ R._renderObjectDirect=orig; R.render=oldR;
    const top=(m)=>Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([k,v])=>k+' '+Math.round(v/Math.max(1,nf)));
    res(JSON.stringify({principal:top(out.principal), sombra:top(out.sombra), total_p:Math.round(Object.values(out.principal).reduce((a,b)=>a+b,0)/Math.max(1,nf)), total_s:Math.round(Object.values(out.sombra).reduce((a,b)=>a+b,0)/Math.max(1,nf)), fotogramas:nf})); }, 500)); }"""
async def main(url):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU','--disable-gpu-vsync','--disable-frame-rate-limit'])
        pg = await b.new_page(viewport={'width':1920,'height':1080}, device_scale_factor=1)
        await pg.add_init_script("window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};")
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        for name, x, z, tx, tz, drive in SITES:
            await pg.evaluate("""([x,z,tx,tz,drive]) => { const d=__dbg,P=d.PLAYER; window.__manual=true; document.getElementById('menu').style.display='none';
              if(P.car){const p=P.car; d.exitCar(); p.remove();} d.GAME.lock=()=>{}; d.GAME.state='play'; d.GAME.tod=12;
              const h=Math.atan2(tx-x,tz-z); Object.assign(P,{x,z,y:d.heightAt(x,z)+.17,h,low:null,dead:false,interior:null}); d.CAM.yaw=h;
              if(drive){ const c=new d.Car(null,0x215e90,x,z,h,d.VMODELS.reventon); d.enterCar(c); } __step(10); window.__manual=false; }""", [x,z,tx,tz,drive])
            await pg.wait_for_timeout(5000)
            print('==', name, await pg.evaluate(PROBE), flush=True)
        await b.close()
if __name__ == '__main__':
    h = functools.partial(Quiet, directory=str(ROOT/'dist'/'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu'))
        finally: srv.shutdown()
