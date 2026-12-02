# v1.4.68 (Jonay, 1-dic: «me gustaría incorporar sonido a coches y motos original de motos reales»): el motor grabado de las
# motos (10e_motor.js, bucles de assets/motor/). 1) bucles.json y los bucles cargan y se decodifican; 2) cada moto del
# juego cae en su familia (Ciclomotor/Scooter → scooter, Deportiva → 4 cilindros, el resto → bicilíndrica); 3) montado en
# una moto con el motor en marcha, suenan las grabaciones (dos voces) y los osciladores se callan.
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""async () => { const d = __dbg, out = {};
      const idx = await (await fetch('motor/bucles.json')).json();
      const ctx = new OfflineAudioContext(1, 32000, 32000);
      out.familias = {};
      for (const [fam, list] of Object.entries(idx)) {
        out.familias[fam] = [];
        for (const e of list) { const b = await ctx.decodeAudioData(await (await fetch('motor/' + e.archivo)).arrayBuffer()); out.familias[fam].push([e.hz, +b.duration.toFixed(2)]); }
      }
      out.motos = {};
      for (const id of ['fredom50', 'pci125', 'hplus125', 'np750z', 'notenes700', 'zyp750', 'cbd1000'])
        if (d.VMODELS[id]) out.motos[id] = d.motoFamily({ model: d.VMODELS[id] });
      // the engine on a motorbike, with an audio context of its own (the tests start without sound)
      d.AUDIO.init();
      const P = d.PLAYER, c = new d.Car(null, 0x215e90, P.x + 3, P.z, 0, d.VMODELS.zyp750);
      d.enterCar(c); c.ctl.thr = 1;
      for (let i = 0; i < 40; i++) { d.ENGINE.update(1 / 30, c, d.AUDIO.ctx ? d.AUDIO.ctx.currentTime : 0); await new Promise((r) => setTimeout(r, 20)); }
      out.estado = d.MOTOR_REC.state;
      out.voces = d.ENGINE.state ? d.ENGINE.state.label : null;
      out.oye = d.ENGINE.state.rec;
      d.exitCar(); c.remove();
      // v1.4.71: a car too, with its own family
      const c2 = new d.Car(null, 0x215e90, P.x + 3, P.z, 0, d.VMODELS.troceen);
      d.enterCar(c2); c2.ctl.thr = 1;
      for (let i = 0; i < 20; i++) { d.ENGINE.update(1 / 30, c2, d.AUDIO.ctx ? d.AUDIO.ctx.currentTime : 0); await new Promise((r) => setTimeout(r, 20)); }
      out.oyeCoche = d.ENGINE.state.rec;
      d.exitCar(); c2.remove();
      return JSON.stringify(out); }"""))
    print('motor', r)
    fam = r['familias']
    ok1 = all(len(v) >= 2 and all(h > 0 and dur > 1 for h, dur in v) for v in fam.values()) and {'scooter', 'moto_v2', 'moto_4c'} <= set(fam)
    m = r['motos']
    ok2 = m.get('fredom50') == 'scooter' and m.get('pci125') == 'scooter' and m.get('zyp750') == 'moto_4c' and m.get('np750z') == 'moto_v2'
    # (the family really heard: in v1.4.68 the oscillators were turned up again over the recording)
    ok3 = r['estado'] == 2 and r['oye'] == 'moto_4c' and r['oyeCoche'] in fam
    print('BUCLES', 'OK' if ok1 else 'FALLA', '· FAMILIAS', 'OK' if ok2 else 'FALLA', '· CARGADOS EN EL JUEGO', 'OK' if ok3 else 'FALLA')
    if not (ok1 and ok2 and ok3):
        raise SystemExit('FALLA: motor grabado de las motos')
