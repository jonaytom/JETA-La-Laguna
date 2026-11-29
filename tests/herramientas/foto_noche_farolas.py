# v1.4.54: de noche (22 h), un coche aparcado junto a una farola y la cámara a la altura de los ojos: cómo ilumina la luz
# de las farolas (luces reales en las cercanas) y su reflejo en la chapa. Uso: herramientas/foto_noche_farolas.py x z
import sys, base64, json
async def run(pg):
    x, z = (float(sys.argv[2]), float(sys.argv[3])) if len(sys.argv) > 3 else (-212, -384)
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=22; __step(3);})()")
    r = await pg.evaluate("""([x,z]) => { const d=__dbg; let best=null, bd=1e9; for (const l of d.LAMPS) { const q=Math.hypot(l[0]-x,l[1]-z); if (q<bd) { bd=q; best=l; } }
      const lx=best[0], lz=best[1]; d.PLAYER.x=lx+4; d.PLAYER.z=lz+4; d.GAME.tod=22; __step(30);
      const car=new d.Car('sedan',0x2050c0,lx+1.5,lz+1,0.6); car.mode='physics'; car.driver=null; if(!d.CARS.includes(car)) d.CARS.push(car); __step(5);
      d.camera.position.set(lx+7, d.heightAt(lx,lz)+1.7, lz+6); d.camera.lookAt(lx+1, d.heightAt(lx,lz)+1, lz+1); d.camera.updateMatrixWorld(); __step(0);
      return JSON.stringify({farola:[Math.round(lx),Math.round(lz)], luces: d.scene.children.filter(o=>o.isPointLight && o.intensity>0).length}); }""", [x, z])
    print('NOCHE', r)
    img = await pg.evaluate("window.__snap()"); open('shots/noche_farolas.jpg', 'wb').write(base64.b64decode(img.split(',')[1]))
