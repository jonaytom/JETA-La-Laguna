"""v1.4.62 (coste de tener toda la ciudad preparada): mide el pintado de la escena (ms de render(scene), llamadas y
triángulos) a pie en la Calle Obispo Rey Redondo, recién cargado y después de recorrer toda la ciudad con la cámara
(una parada cada 250 m, 4 direcciones). Compara variantes de la dirección alternándolas, porque de una carga a otra
la misma variante varía ±0,3 ms. Dice también los buffers de geometría y de uniformes de three.js y la memoria JS.
Uso: python tests/herramientas/sonda_ciudad_vista.py ["&extra1" "&extra2" …] (sin nada: normal frente a
"&sintodo=1&sinsubida=1"); RONDAS=n repite."""
import os
import asyncio, functools, http.server, threading, sys
from playwright.async_api import async_playwright
from pathlib import Path
WEB=str(Path(__file__).resolve().parents[2]/'dist'/'web')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
async def one(pw,url):
    b=await pw.chromium.launch(channel='chrome',args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU','--disable-gpu-vsync','--disable-frame-rate-limit'])
    pg=await b.new_page(viewport={'width':1920,'height':1080},device_scale_factor=1)
    await pg.add_init_script("window.__JETA_TEST=true; if(window.speechSynthesis) window.speechSynthesis.speak=()=>{};")
    await pg.goto(url); await pg.wait_for_function('window.__GAME_READY',timeout=300000)
    r=await pg.evaluate("""async()=>{const d=__dbg,P=d.PLAYER,R=d.renderer; document.getElementById('menu').style.display='none'; d.GAME.lock=()=>{}; d.GAME.state='play'; d.GAME.tod=12;
      const x=-60,z=-230,tx=-10,tz=-150,h=Math.atan2(tx-x,tz-z); Object.assign(P,{x,z,y:d.heightAt(x,z)+.17,h}); d.CAM.yaw=h;
      await new Promise(r=>setTimeout(r,4000));
      const out={}; let vis=0,cull=0,tot=0; d.scene.traverse(o=>{ if(o.isMesh){tot++; if(!o.frustumCulled) cull++; let v=true; for(let p=o;p;p=p.parent) if(!p.visible){v=false;break;} if(v) vis++;}});
      out.mallas=tot; out.visibles=vis; out.sinRecorte=cull;
      const meas=async()=>{ const orr=R.render.bind(R); let ms=0,n=0,calls=0,tri=0; R.render=function(sc,c){const t=performance.now(); const q=orr(sc,c); if(sc===d.scene){ms+=performance.now()-t;n++; calls+=R.info.render.drawCalls||R.info.render.calls; tri+=R.info.render.triangles;} return q;};
      await new Promise(r=>setTimeout(r,4000)); R.render=orr; return [+(ms/n).toFixed(2),Math.round(calls/n),Math.round(tri/n)]; };
      out.antes=await meas();
      const raf=()=>new Promise(r=>requestAnimationFrame(r)); let mx=1e9,Mx=-1e9,mz=1e9,Mz=-1e9; for(const it of d.LOD.items){ mx=Math.min(mx,it.x);Mx=Math.max(Mx,it.x);mz=Math.min(mz,it.z);Mz=Math.max(Mz,it.z);} const bb={min:{x:mx,z:mz},max:{x:Mx,z:Mz}}; let k=0;
      const x0=Math.max(bb.min.x,-2500),x1=Math.min(bb.max.x,2500),z0=Math.max(bb.min.z,-2500),z1=Math.min(bb.max.z,2500);
      for(let gx=x0;gx<=x1;gx+=250) for(let gz=z0;gz<=z1;gz+=250){ Object.assign(P,{x:gx,z:gz,y:d.heightAt(gx,gz)+.17}); for(let yw=0;yw<4;yw++){ d.CAM.yaw=yw*Math.PI/2; await raf(); await raf(); k++; } }
      Object.assign(P,{x,z,y:d.heightAt(x,z)+.17,h}); d.CAM.yaw=h; await new Promise(r=>setTimeout(r,3000)); out.paradas=k; out.caja=[x0,x1,z0,z1].map(Math.round);
      out.despues=await meas(); out.info2=R.info.memory.attributes+' attr '+R.info.memory.uniformBuffers+' ubo'; out.heap=Math.round(performance.memory.usedJSHeapSize/1048576);
      return out;}""")
    await b.close(); return r
async def main(port):
    async with async_playwright() as pw:
        vs = sys.argv[1:] or ['', '&sintodo=1&sinsubida=1']
        for i in range(int(os.environ.get('RONDAS', '2'))):
            for ex in vs:
                print(ex or '(normal)', await one(pw,f'http://127.0.0.1:{port}/?q=alta&gpu=webgpu'+ex), flush=True)
h=functools.partial(Q,directory=WEB)
with http.server.ThreadingHTTPServer(('127.0.0.1',0),h) as s:
    threading.Thread(target=s.serve_forever,daemon=True).start(); asyncio.run(main(s.server_port))
