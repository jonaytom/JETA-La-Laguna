"""v1.4.90: dónde espera el Canarión (y su coche) en la Avenida de La Trinidad, y si el coche se hunde: su altura tras unos
segundos frente al suelo dibujado bajo él. Uso: herramientas/sonda_canarion.py"""


async def run(pg) -> None:
    await pg.evaluate("(()=>{ document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __step(2); })()")
    r = await pg.evaluate("""() => { const d = __dbg, n = d.NPC && d.NPC.canarion; if (!n) return 'sin canarion';
      const c = d.NPC.canarionCar, P = d.PLAYER; P.x = n.x + 3; P.z = n.z; P.y = d.heightAt(P.x, P.z) + 2; __step(150, 1 / 30);
      return JSON.stringify({ en: [Math.round(n.x), Math.round(n.z)], coche: [+c.x.toFixed(1), +c.z.toFixed(1)], coche_y: +c.y.toFixed(2),
        suelo: d.carSurfAt(c.x, c.z), terreno: +d.heightAt(c.x, c.z).toFixed(2), bajo: !!(d.lowAt && d.lowAt(c.x, c.z, c.y)) }); }""")
    print('CANARION', r)
