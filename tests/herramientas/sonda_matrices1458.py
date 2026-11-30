# v1.4.58: cuántos objetos recorre y recompone three.js por fotograma (updateMatrixWorld / updateMatrix), antes y después
# de no recorrer lo congelado (05w_optimiza.js)
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __dbg.GAME.tod=12; const P=__dbg.PLAYER; P.x=-60; P.z=-230; __step(30);})()")
    r = await pg.evaluate("""() => { const d = __dbg, O = d.THREE.Object3D.prototype, um = O.updateMatrix, uw = O.updateMatrixWorld; const out = {};
      const count = (k) => { let a = 0, b = 0; O.updateMatrix = function () { a++; return um.apply(this, arguments); };
        const cur = O.updateMatrixWorld; O.updateMatrixWorld = function () { b++; return cur.apply(this, arguments); };
        const t0 = performance.now(); for (let i = 0; i < 20; i++) d.scene.updateMatrixWorld(); const ms = (performance.now() - t0) / 20;
        O.updateMatrix = um; O.updateMatrixWorld = cur; out[k] = { recompuestos: a / 20, recorridos: b / 20, ms_aprox: +ms.toFixed(2) }; };
      count('ahora');
      out.escena_auto = d.scene.matrixAutoUpdate; out.patch = !!O.updateMatrixWorld.__jeta;
      return JSON.stringify(out); }""")
    print(r)
