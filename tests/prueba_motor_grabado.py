# (v1.4.83: los bucles ya no son grabaciones, se sintetizan: 10f_motor_sintesis.js; v1.4.83 añade familias de coche.)
# v1.4.68 (Jonay, 1-dic: «me gustaría incorporar sonido a coches y motos original de motos reales»): el motor grabado de las
# motos (10e_motor.js, bucles de assets/motor/). 1) bucles.json y los bucles cargan y se decodifican; 2) cada moto del
# juego cae en su familia (Ciclomotor/Scooter → scooter, Deportiva → 4 cilindros, el resto → bicilíndrica); 3) montado en
# una moto con el motor en marcha, suenan las grabaciones (dos voces) y los osciladores se callan.
import json


async def run(pg) -> None:
    await pg.mouse.click(4, 4)
    r = json.loads(await pg.evaluate("""async () => { const d = __dbg, out = {};
      // (v1.4.83: the loops are synthesized, 10f_motor_sintesis.js; the recordings are gone)
      const ctx = new OfflineAudioContext(1, 32000, 32000), sets = d.motorSynthSets(ctx);
      out.familias = {};
      for (const [fam, list] of Object.entries(sets)) out.familias[fam] = list.map((e) => [+e.hz.toFixed(1), +e.buf.duration.toFixed(2)]);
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
      const audio = d.AUDIO.ctx;
      await Promise.race([audio.resume(), new Promise((_, reject) => setTimeout(() => reject(new Error('Audio suspendido')), 2500))]);
      d.enterCar(c2); c2.ctl.thr = 0.83; c2.fwdV = 19;
      d.ENGINE.update(1 / 30, c2, audio.currentTime);
      const bus = d.ENGINE.output, meter = audio.createAnalyser();
      bus.connect(meter);
      const samples = new Float32Array(meter.fftSize);
      let energy = 0, count = 0, peak = 0;
      try {
        for (let i = 0; i < 40; i++) {
          d.ENGINE.update(1 / 30, c2, audio.currentTime);
          await new Promise((resolve) => setTimeout(resolve, 45));
          if (i < 25) continue;
          meter.getFloatTimeDomainData(samples);
          for (const sample of samples) {
            energy += sample * sample;
            peak = Math.max(peak, Math.abs(sample));
            count++;
          }
        }
        out.oyeCoche = d.ENGINE.state.rec;
        out.rmsCoche = Math.sqrt(energy / count);
        out.picoCoche = peak;
      } finally {
        bus.disconnect(meter);
        d.exitCar(); c2.remove();
      }
      return JSON.stringify(out); }"""))
    print('motor', r)
    fam = r['familias']
    ok1 = all(len(v) >= 2 and all(h > 0 and dur > 0.8 for h, dur in v) for v in fam.values()) and {'scooter', 'moto_v2', 'moto_4c'} <= set(fam)
    m = r['motos']
    ok2 = m.get('fredom50') == 'scooter' and m.get('pci125') == 'scooter' and m.get('zyp750') == 'moto_4c' and m.get('np750z') == 'moto_v2'
    # (the family really heard: in v1.4.68 the oscillators were turned up again over the recording)
    ok3 = r['estado'] == 2 and r['oye'] == 'moto_4c' and r['oyeCoche'] in fam
    print('BUCLES', 'OK' if ok1 else 'FALLA', '· FAMILIAS', 'OK' if ok2 else 'FALLA', '· CARGADOS EN EL JUEGO', 'OK' if ok3 else 'FALLA')
    ok4 = r['rmsCoche'] >= 0.018 and r['picoCoche'] < 0.35
    print('NIVEL MOTOR COCHE', 'OK' if ok4 else 'FALLA')
    if not (ok1 and ok2 and ok3 and ok4):
        raise SystemExit('FALLA: bucles, familias o nivel del motor')
