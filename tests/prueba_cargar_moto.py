# v1.4.66 (Jonay, 1-dic: «cargué partida y lo había dejado en una moto; al cargar salió la moto sin el jugador»): sube a
# una moto, guarda la partida (SAVE.snapshot), se baja, la carga (SAVE.apply) y comprueba que el jugador va sentado en la
# moto y se ve; y lo mismo con un coche (dentro de un coche no se ve).
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""JSON.stringify((() => {
      const d = __dbg, P = d.PLAYER, out = {};
      for (const [name, model] of [['moto', d.VMODELS.np750z], ['coche', d.VMODELS.troceen]]) {
        const c = new d.Car(null, 0x215e90, P.x + 4, P.z, 0, model);
        d.enterCar(c);
        const snap = d.SAVE.snapshot('prueba');
        d.exitCar();
        c.remove();
        d.SAVE.apply(snap);
        const pc = P.car;
        out[name] = { enCoche: !!pc, tipo: pc && pc.type, visible: d.playerHuman.root.visible,
          sentado: !!pc && d.playerHuman.root.parent === pc.mesh };
        d.exitCar();
        pc && pc.remove();
      }
      return out; })())"""))
    print('resultado', r)
    m, c = r['moto'], r['coche']
    ok = m['enCoche'] and m['tipo'] == 'moto' and m['visible'] and m['sentado'] and c['enCoche'] and not c['visible']
    print('CARGAR EN MOTO: ' + ('OK' if ok else 'FALLA'))
    if not ok:
        raise SystemExit('FALLA: el jugador no sale bien al cargar partida en moto o en coche')
