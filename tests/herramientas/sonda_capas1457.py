# v1.4.57: capas superpuestas delante de la C. Tacoronte 67 (rayos verticales: todo lo que hay en cada punto)
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=11; __step(2);})()")
    r = await pg.evaluate("""() => { const d = __dbg, T = d.tac67(), [x0, z0] = T.toW(0, 6);
      d.PLAYER.x = x0; d.PLAYER.z = z0; __step(8);
      const ray = new d.THREE.Raycaster(); ray.camera = d.camera; const out = {};
      for (const [lx, lz] of [[-8, 10], [-5, 12], [-14, 10], [-20, 10], [-30, 10]]) {
        const [x, z] = T.toW(lx, lz);
        ray.set(new d.THREE.Vector3(x, d.heightAt(x, z) + 20, z), new d.THREE.Vector3(0, -1, 0));
        const hits = ray.intersectObjects(d.scene.children, true).filter(i => i.object.visible && !i.object.isSkinnedMesh);
        out[lx + ',' + lz] = hits.slice(0, 4).map(h => { const o = h.object, c = []; let p = o; while (p && c.length < 4) { c.push(p.name || p.type); p = p.parent; }
          const m = Array.isArray(o.material) ? o.material[0] : o.material;
          return c.join('<') + '@' + (h.point.y - d.heightAt(x, z)).toFixed(2) + ' ud=' + JSON.stringify(o.userData).slice(0, 120) + ' col=' + (m && m.color && m.color.getHexString()) + ' map=' + !!(m && m.map) + ' v=' + o.geometry.attributes.position.count + ' tex=' + (m && m.map && m.map.name); });
      }
      return JSON.stringify(out);
    }""")
    import json
    for k, v in json.loads(r).items(): print(k, v)
