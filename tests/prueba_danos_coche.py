# v1.4.71 (Jonay, 23-nov: los coches se van rompiendo): 1) el factor de potencia y velocidad punta (carDamageK, el que usa
# Car.physics): 1 sano, 0,8 con el 40 %, 0,1 con el 5 %; 2) por debajo del 50 % suelta humo; 3) al 5 % arde y avisa; 4) a 0 y
# ardiendo más de 7 s explota y te hace daño si sigues dentro.
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, P = d.PLAYER, out = {};
      document.getElementById('menu').style.display = 'none'; d.GAME.state = 'play'; window.__manual = true;
      // the factor of power and top speed Car.physics uses
      const K = (hp) => +d.carDamageK({ health: hp }).toFixed(2);
      out.sano = K(100); out.tocado = K(40); out.casi = K(5);
      const c = new d.Car(null, 0x215e90, P.x + 3, P.z, 0, d.VMODELS.troceen);
      d.CARS.includes(c) || d.CARS.push(c);
      d.enterCar(c); c.health = 30;
      d.camera.position.set(c.x, c.y + 3, c.z - 6); // (smoke and fire only near the camera)
      for (let i = 0; i < 30; i++) d.carDamageTick(1 / 30);
      out.humo = d.DMG.pool ? d.DMG.pool.filter((s) => s.visible).length : 0;
      c.health = 5;
      for (let i = 0; i < 30; i++) d.carDamageTick(1 / 30);
      out.fuego = (d.DMG.fire || []).filter((s) => s.visible).length;
      out.aviso = document.getElementById('toast').textContent;
      const vida0 = P.health;
      c.health = 0;
      for (let i = 0; i < 260; i++) d.carDamageTick(1 / 30);
      out.explota = c.blown; out.dano = +(vida0 - P.health).toFixed(0);
      d.exitCar(); c.remove();
      return JSON.stringify(out); }"""))
    print('daños', r)
    ok = r['sano'] == 1 and r['tocado'] == 0.8 and r['casi'] == 0.1 and r['humo'] > 0 and r['fuego'] > 0 and 'ardiendo' in r['aviso'] and r['explota'] and r['dano'] > 0
    print('DAÑOS', 'OK' if ok else 'FALLA')
    if not ok:
        raise SystemExit('FALLA: coches que se rompen')
