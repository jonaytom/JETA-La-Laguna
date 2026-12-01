# v1.4.61 (Jonay, 1.4.60: «las motos van sin gente encima»): con el juego en marcha un rato, cada moto del tráfico lleva su
# piloto visible y encima de la moto (su posición en el mundo a menos de 2 m de la moto). Y se dibuja: actorCull no lo
# quita por creerlo lejos
import json
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; const P=__dbg.PLAYER; P.x=494; P.z=1156; __dbg.Q.traffic=36; const d=__dbg; for (let i=0;i<120;i++){ __step(5, 1/30); d.renderer.render(d.scene, d.camera); } /* (a frame drawn every 5 steps: actorCull runs in the render) */ })()")
    r = json.loads(await pg.evaluate("""() => { const d=__dbg, P=d.PLAYER, out=[]; const v=new d.THREE.Vector3();
      for (const c of d.CARS) { if (!(c.model && c.model.moto) || c.driver !== 'ai') continue; const R=c.rider; const dist=Math.hypot(c.x-P.x,c.z-P.z);
        if (!R) { out.push({dist:Math.round(dist), piloto:false}); continue; }
        const e=R.root.matrixWorld.elements; v.set(e[12],e[13],e[14]); /* (the matrix the render used: after a frame drawn) */
        out.push({dist:Math.round(dist), piloto:true, visible:R.root.visible, encima:+Math.hypot(v.x-c.x,v.z-c.z).toFixed(2), despierto: R.root.matrixWorldAutoUpdate, mau: R.root.matrixAutoUpdate, pos: [R.root.position.x,R.root.position.y,R.root.position.z].map(x=>+x.toFixed(2)), motoW: (()=>{const m=c.mesh.matrixWorld.elements; return [Math.round(m[12]-c.x),Math.round(m[14]-c.z)];})(), motoMau: c.mesh.matrixAutoUpdate, motoVis: c.mesh.visible, enActors: d.ACTORS ? d.ACTORS.has(c.mesh) : 'sin', esG: c._m && c._m.g === c.mesh, motoWau: c.mesh.matrixWorldAutoUpdate, enEscena: !!c.mesh.parent, padre: R.root.parent===c.mesh?'moto':R.root.parent===d.scene?'escena':R.root.parent?(R.root.parent.name||R.root.parent.type):'ninguno', otraMoto: d.CARS.filter(k=>k!==c && k.rider===R).length, enPeds: d.PEDS.some(p=>p.H===R)}); }
      return JSON.stringify(out); }"""))
    for o in r: print(o)
    cerca = [o for o in r if o['dist'] < 250]
    malos = [o for o in cerca if not (o.get('piloto') and o.get('visible') and o.get('encima', 9) < 2)]
    print('motos del tráfico', len(r), '· a menos de 150 m', len(cerca), '· sin piloto bien', len(malos))
    assert len(cerca) >= 1 and not malos, malos
