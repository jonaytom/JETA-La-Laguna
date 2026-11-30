# v1.4.57: qué es el muro blanco a la derecha de la C. Tacoronte 67 (raycast desde la cámara de foto_1457 «gente»)
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=11; __step(2);})()")
    r = await pg.evaluate("""() => { const d = __dbg, T = d.tac67(), [x, z] = T.toW(0, 6);
      d.PLAYER.x = x; d.PLAYER.z = z; __step(8);
      const g = d.heightAt(...T.toW(2.55, 0.5));
      const [cx, cz] = T.toW(-0.9, 13.5), [lx, lz] = T.toW(-0.9, 9);
      d.camera.position.set(cx, g + 1.5, cz); d.camera.lookAt(lx, g + 0.9, lz); d.camera.updateMatrixWorld(); __step(0);
      const ray = new d.THREE.Raycaster(); const out = [];
      for (const [sx, sy] of [[330, 100], [300, 110], [360, 95], [280, 100]]) {
        ray.setFromCamera(new d.THREE.Vector2(sx / 240 - 1, 1 - sy / 135), d.camera);
        const h = ray.intersectObjects(d.scene.children, true).filter(i => i.object.visible)[0];
        if (!h) { out.push(null); continue; }
        const o = h.object; const chain = []; let p = o; while (p && chain.length < 5) { chain.push((p.name || p.type) + (p.userData && Object.keys(p.userData).length ? JSON.stringify(Object.keys(p.userData)) : '')); p = p.parent; }
        const [lx2, lz2] = T.toL(h.point.x, h.point.z);
        out.push({ chain, pt: [h.point.x.toFixed(1), h.point.y.toFixed(1), h.point.z.toFixed(1)], local: [lx2.toFixed(2), lz2.toFixed(2)], dist: h.distance.toFixed(1), mat: o.material && (o.material.name || o.material.color && o.material.color.getHexString()) });
      }
      return JSON.stringify({ out, murosCasas: window.__murosCasas, hw: T.hw, back: T.back });
    }""")
    print(r)
