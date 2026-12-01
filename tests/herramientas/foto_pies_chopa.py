# v1.4.61 (Jonay: «el Chopa no tiene zapatos, debía tener deportivas, las mismas que usan los peatones»): sus pies de
# cerca, de pie, al lado de un peatón con deportivas, para comparar. Fotos en shots/pies_chopa*.jpg
import base64, json
async def snap(pg, n):
    open('shots/%s.jpg' % n, 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
async def run(pg):
    r = await pg.evaluate("""() => { const d=__dbg, P=d.PLAYER, H=d.playerHuman; document.getElementById('menu').style.display='none'; window.__manual=true; d.GAME.state='play'; d.GAME.tod=12;
      P.x=95; P.z=16; P.y=d.heightAt(95,16)+0.17; P.h=0; __step(5);
      const ped = d.makeHuman({ female:false, shoeStyle:'Running', shoes:0xeeeeee, longPants:true, height:1.8 }); ped.root.position.set(P.x+0.9, P.y, P.z); d.scene.add(ped.root); d.animHuman(ped, 0.1, 0, 'ground');
      __step(2); d.camera.position.set(P.x+0.45, P.y+0.45, P.z+1.6); d.camera.lookAt(P.x+0.45, P.y+0.05, P.z); d.camera.updateMatrixWorld();
      return JSON.stringify({ nombres: H.fit.names, zapato: H.look.shoes, colores: H.bodyMesh.material.userData.gar.slice(12,18).map(c=>c.getHexString()), visible: H.bodyMesh.visible, geo: H.bodyMesh.geometry.index.count, lo: !!H.bodyMesh.geometry.userData.tris }); }""")
    print(r)
    await pg.evaluate("() => { window.__noCam = true; }")
    await snap(pg, 'pies_chopa')
