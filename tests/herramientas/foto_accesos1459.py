# v1.4.59: fotos desde arriba de la puerta y la escalera de los campos rebajados que fallan (SOLO=[[x,z],...])
import base64, os, json
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; __step(3);})()")
    solo = json.loads(os.environ.get('SOLO', '[]'))
    for cx, cz in solo:
        info = await pg.evaluate("""([cx,cz]) => { const d=__dbg, S=d.SUNK.find(s=>Math.abs(s.cx-cx)<2&&Math.abs(s.cz-cz)<2); if(!S||!S.ramps) return null; const R=S.ramps[0];
          const W=(u,v)=>[S.cx+S.ux*u+S.vx*v, S.cz+S.uz*u+S.vz*v], LW=(a,c)=>R.au?W(a,c):W(c,a), cm=(R.c0+R.c1)/2;
          const [gx,gz]=LW(R.g,cm), [ix,iz]=LW(R.g,cm-R.out*3); const y=d.heightAt(gx,gz);
          d.PLAYER.x=gx+30; d.PLAYER.z=gz+30; __step(4);
          d.camera.position.set(gx+R.out*0, y+9, gz); d.camera.position.x += (gx-ix)*1.5; d.camera.position.z += (gz-iz)*1.5; d.camera.lookAt(ix, y, iz); d.camera.updateMatrixWorld(); __step(0);
          return [gx,gz,y]; }""", [cx, cz])
        if not info: continue
        open('shots/acc_%d_%d.jpg' % (cx, cz), 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
        print(cx, cz, info)
