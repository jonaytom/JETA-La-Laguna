"""v1.4.81 (Jonay, 2-dic: tras el creador de personaje no salen la brújula ni el círculo de misión): hace el camino de una
partida nueva de verdad (NUEVA PARTIDA → creador → elegir mujer → EMPEZAR), pasa el diálogo y mira si la brújula y el
círculo de la misión están visibles, dónde y con qué capa, más una foto (shots/guia_creador.jpg). Con la tarjeta (WebGPU)."""
import base64
import json
import os


async def run(pg) -> None:
    os.makedirs('shots', exist_ok=True)
    await pg.evaluate("HTMLCanvasElement.prototype.requestPointerLock = function(){}")
    await pg.evaluate("(()=>{ document.getElementById('bPlay').click(); })()")
    await pg.wait_for_timeout(500)
    await pg.evaluate("""(()=>{ const b=[...document.querySelectorAll('#creator .seg button')].find((x)=>x.textContent==='Mujer'); if (b) b.click(); })()""")
    await pg.wait_for_timeout(500)
    await pg.evaluate("(()=>{ document.getElementById('chGo').click(); })()")
    await pg.wait_for_timeout(2500)
    await pg.evaluate("(()=>{ const d=__dbg; try { d.DLG.hide(); } catch (e) {} __step(30); })()")
    await pg.wait_for_timeout(1500)
    r = json.loads(await pg.evaluate("""(()=>{ const d=__dbg, P=d.PLAYER, out={ estado: d.GAME.state, blips: d.MISSIONS.blips().length };
      const g=d.scene.children.find(o=>o.isGroup&&o.children.length>=2&&o.children[0].renderOrder>=2&&o.children[0].geometry&&o.children[0].geometry.type==='RingGeometry');
      out.guia = g ? { vis: g.visible, y: +g.position.y.toFixed(2), py: +P.y.toFixed(2), capas: g.layers.mask, hijos: g.children.filter((c)=>c.visible).length, padre: g.parent && g.parent.type, autoM: g.matrixAutoUpdate, autoW: g.matrixWorldAutoUpdate, mundo: [+g.matrixWorld.elements[12].toFixed(1), +g.matrixWorld.elements[13].toFixed(1), +g.matrixWorld.elements[14].toFixed(1)] } : null;
      out.jugador = [+P.x.toFixed(1), +P.y.toFixed(1), +P.z.toFixed(1)];
      const bc = d.BEACON && d.BEACON._list ? d.BEACON._list() : null; out.balizas = bc;
      return JSON.stringify(out); })()"""))
    print('GUIA CREADOR', json.dumps(r, ensure_ascii=False))
    open('shots/guia_creador.jpg', 'wb').write(base64.b64decode((await pg.evaluate("window.__snap()")).split(',')[1]))
