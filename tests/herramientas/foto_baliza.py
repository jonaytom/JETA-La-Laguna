"""v1.4.67 (Jonay, 1-dic, Boca Papa en la torre de La Concepción: «el círculo de misión se ve raro y Boca Papa también
queda amarillo… creo que pasa en más misiones, se corta el círculo»): pone una baliza de misión como la de BEACON
(12_missions.js) donde esté el personaje (NPC.<nombre>) o en x y, y la fotografía desde cuatro lados a 6 m y 4 m de alto.
Fotos: shots/baliza_<nombre>_<lado>.jpg. Uso: herramientas/foto_baliza.py <npc | x y>"""
import base64
import sys


async def run(pg) -> None:
    args = sys.argv[2:]
    if len(args) >= 2:
        name, pos = 'xy', [float(args[0]), float(args[1])]
    else:
        name = args[0] if args else 'boca'
        pos = await pg.evaluate("(n) => { const p = __dbg.NPC[n]; return p ? [p.x, p.z] : null; }", name)
    if not pos:
        raise SystemExit('no encuentro el personaje ' + name)
    await pg.evaluate("""([x, z]) => { const d = __dbg, T = d.THREE; document.getElementById('menu').style.display = 'none';
      window.__manual = true; d.GAME.state = 'play'; d.GAME.tod = 12; d.GAME.lock = () => {};
      Object.assign(d.PLAYER, { x: x - 3, z: z - 3, y: d.heightAt(x - 3, z - 3) + .17 }); __step(5);
      // the same marker as BEACON.make (12_missions.js) with its live material, if the game has one
      const [bx, bz] = d.ringClear ? d.ringClear(x, z, 2.5) : [x, z];
      const b = d.BEACON ? d.BEACON.make(bx, bz, 2.5, 7) : null;
      window.__baliza = b; __step(2); }""", pos)
    for k, (dx, dz) in enumerate([(-6, 0), (6, 0), (0, -6), (0, 6)]):
        url = await pg.evaluate("""([x, z, dx, dz]) => { const d = __dbg, g = d.heightAt(x, z);
          d.camera.position.set(x + dx, g + 4, z + dz); d.camera.lookAt(x, g + 1.5, z); d.camera.updateMatrixWorld(); return window.__snap(); }""",
                                [pos[0], pos[1], dx, dz])
        open('shots/baliza_%s_%d.jpg' % (name, k), 'wb').write(base64.b64decode(url.split(',')[1]))
    print('BALIZA', name, [round(v) for v in pos], 'fotos shots/baliza_%s_0..3.jpg' % name)
