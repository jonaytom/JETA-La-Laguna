"""v1.4.81 (Jonay, 2-dic: «no veo el círculo de misión» en la Calle Núñez de la Peña X −260, Y −238, ni la brújula en
X −488, Y −327): en cada punto, la altura del terreno (heightAt), la del suelo que se pisa (walkGroundY: pavimento pintado,
pasajes, túneles), la del jugador puesto ahí y a qué altura quedarían el círculo de misión (BEACON, terreno + 0,1, su
aro + 0,25) y la brújula. Si el suelo pintado queda por encima, el aro queda tapado. Uso: herramientas/sonda_suelo_aros.py
[X Y …]"""
import json
import sys


async def run(pg) -> None:
    pts = [float(a) for a in sys.argv[2:]] or [-260, -238, -488, -327, -115, 117]
    await pg.evaluate("(()=>{window.__manual=true; document.getElementById('menu').style.display='none'; __dbg.GAME.state='play'; __step(2);})()")
    r = json.loads(await pg.evaluate("""(pts) => { const d = __dbg, P = d.PLAYER, out = [];
      for (let i = 0; i + 1 < pts.length; i += 2) { const x = pts[i], z = pts[i + 1];
        P.x = x; P.z = z; P.y = d.heightAt(x, z) + 3; P.vy = 0; __step(20, 1 / 30);
        const b = d.BEACON.make(x + 0.01, z, 1, 3); const by = b.position.y; d.BEACON.free(b);
        out.push({ x, z, terreno: +d.heightAt(x, z).toFixed(2), suelo: +(d.walkGroundY(x, z) - 0.17).toFixed(2), jugador_pies: +(P.y - 0.17).toFixed(2),
          aro_baliza: +(by + 0.25).toFixed(2), csurf: d.carSurfAt ? d.carSurfAt(x, z) : null }); }
      return JSON.stringify(out); }""", pts))
    print('SUELO Y AROS')
    for q in r:
        print('  ', json.dumps(q))
