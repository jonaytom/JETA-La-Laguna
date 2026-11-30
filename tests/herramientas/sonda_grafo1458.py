# v1.4.58: el grafo de la escena que recorre three.js en cada fotograma (updateMatrixWorld y project): cuántos objetos,
# cuántos con la matriz automática, cuántos visibles, y de qué ramas de la escena
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; const P=__dbg.PLAYER; P.x=-60; P.z=-230; __step(30);})()")
    r = await pg.evaluate("""() => { const d = __dbg, out = {}; let tot = 0, auto = 0, autoW = 0, vis = 0, meshes = 0;
      const walk = (o, top, hidden) => { tot++; const b = out[top] || (out[top] = { n: 0, autoM: 0, autoW: 0, vis: 0, mesh: 0 }); b.n++;
        if (o.matrixAutoUpdate) { auto++; b.autoM++; } if (o.matrixWorldAutoUpdate !== false) { autoW++; b.autoW++; }
        const v = !hidden && o.visible; if (v) { vis++; b.vis++; } if (o.isMesh || o.isLine || o.isPoints || o.isSprite) { meshes++; b.mesh++; }
        for (const c of o.children) walk(c, top, !v); };
      for (const c of d.scene.children) walk(c, (c.name || c.type).slice(0, 30), false);
      const kinds = {}; const P = d.PLAYER;
      for (const c of d.scene.children) { if (c.name || c.type !== 'Group') continue; let n = 0, a = 0, sk = 0, hum = 0;
        c.traverse(o => { n++; if (o.matrixWorldAutoUpdate !== false && o.matrixAutoUpdate) a++; if (o.isSkinnedMesh) sk++; if (o.isBone) hum++; });
        const car = d.CARS.find(k => k.mesh === c), dist = Math.hypot(c.position.x - P.x, c.position.z - P.z);
        const k = (car ? 'coche' + (car.model && car.model.moto ? '_moto' : '') : sk ? 'persona' : 'otro') + (c.visible ? '' : '_oculto') + (dist < 100 ? '_cerca' : '_lejos');
        const b = kinds[k] || (kinds[k] = { grupos: 0, objetos: 0, auto: 0, huesos: 0 }); b.grupos++; b.objetos += n; b.auto += c.matrixWorldAutoUpdate === false ? 0 : a; b.huesos += hum; }
      const list = Object.entries(out).sort((a, b) => b[1].n - a[1].n).slice(0, 26);
      return JSON.stringify({ kinds, tot, auto, autoW, vis, meshes, top: d.scene.children.length, list }); }""")
    import json; d = json.loads(r)
    print({k: v for k, v in d.items() if k not in ('list', 'kinds')})
    for k, v in d['list']: print('  ', k, v)
    for a, b in d['kinds'].items(): print('   tipo', a, b)
