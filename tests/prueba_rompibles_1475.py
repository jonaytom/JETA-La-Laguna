# v1.4.75 (Jonay, 3-nov, X −765, Y −536: el coche atravesaba un banco; «elementos rompibles… bancos, señales de tráfico»):
# 1) los bancos chocan en toda su longitud (las puntas también); 2) un coche que da a un banco a 50 km/h lo rompe: sus
# piezas se esconden, su choque se quita, salen trozos y el coche sigue algo más lento; a 15 km/h choca y no se rompe;
# 3) pasado el rato y lejos, el banco vuelve; 4) las señales y las papeleras tienen choque y se rompen.
import json


async def run(pg) -> None:
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, B = d.BRK, COL = d.COL, out = {};
      document.getElementById('menu').style.display = 'none'; d.GAME.state = 'play'; window.__manual = true;
      const kinds = {}; for (const e of B.list) kinds[e.kind] = (kinds[e.kind] || 0) + 1; out.tipos = kinds;
      // 1) the ends of the benches
      let puntas = 0, n = 0;
      for (const e of B.list) {
        if (e.kind !== 'banco' || e.cids.length < 2 || n >= 200) continue; n++;
        const a = e.cids[0] * 3, b = e.cids[e.cids.length - 1] * 3, ux = COL.circs[b] - COL.circs[a], uz = COL.circs[b + 1] - COL.circs[a + 1], L = Math.hypot(ux, uz) || 1;
        let ok = true;
        for (const s of [-0.8, 0.8]) if (!COL.resolve(e.x + ux / L * s, e.z + uz / L * s, 0.02).hit) ok = false;
        if (ok) puntas++;
      }
      out.bancos_puntas = [puntas, n];
      // 2) a car into a bench: slow, then fast
      const car = d.CARS.find((c) => c.type !== 'moto' && c.type !== 'bus' && c.T.L < 5.2 && !c.driver);
      const hit = (e, v) => { car.h = 0; car.x = e.x; car.z = e.z - (car.T.L / 2 - car.T.W / 2) - 0.3; car.y = d.heightAt(car.x, car.z); car.low = null;
        car.vx = 0; car.vz = v; const r = car.collideStatic(1 / 60); return { choca: r, v: +Math.hypot(car.vx, car.vz).toFixed(1) }; };
      // (a bench with room around: only the car's front circle touches anything)
      const clear = (e) => { car.h = 0; car.x = e.x; car.z = e.z - (car.T.L / 2 - car.T.W / 2) - 0.3; COL.qy = null; const cs = car.circles();
        for (let i = 0; i < cs.length - 1; i++) if (COL.resolve(cs[i][0], cs[i][1], cs[i][2]).hit) return false; return true; };
      const e1 = B.list.find((e) => e.kind === 'banco' && clear(e));
      out.lento = hit(e1, 4.2); out.lento.roto = e1.down;
      const hp = car.health;
      out.rapido = hit(e1, 14); out.rapido.roto = e1.down; out.rapido.danio = +(hp - car.health).toFixed(1);
      out.piezas_escondidas = e1.inst ? e1.inst.length / 2 : 0;
      let ceros = 0; for (let k = 0; k < (e1.inst || []).length; k += 2) { const a = e1.inst[k].instanceMatrix.array, i = e1.inst[k + 1] * 16; if (a[i] === 0 && a[i + 5] === 0 && a[i + 10] === 0) ceros++; }
      out.piezas_a_cero = ceros;
      out.sin_choque = !COL.resolve(e1.x + 0.05, e1.z, 0.02).hit;
      __step(20, 1 / 60); out.trozos_volando = B.bits.filter((m) => m.visible).length;
      // 3) back after 90 s, with the player far away
      const px = d.PLAYER.x, pz = d.PLAYER.z; d.PLAYER.x = e1.x + 300; d.PLAYER.z = e1.z;
      e1.t = 95; __step(2, 1 / 60); out.vuelve = !e1.down && COL.resolve(e1.x + 0.05, e1.z, 0.02).hit;
      d.PLAYER.x = px; d.PLAYER.z = pz;
      // 4) a sign and a bin
      for (const k of ['senal', 'papelera']) { const e = B.list.find((q) => q.kind === k && clear(q)) || B.list.find((q) => q.kind === k); if (!e) { out[k] = null; continue; }
        out[k] = { choque: COL.resolve(e.x + 0.05, e.z, 0.02).hit }; const v = hit(e, 14); out[k].roto = e.down; out[k].piezas = e.inst.length / 2; }
      // 5) (v1.4.78) a lamp bends instead of disappearing: its pieces still there, leaning
      { const e = B.list.find((q) => q.kind === 'farola' && clear(q)) || B.list.find((q) => q.kind === 'farola');
        if (!e) out.farola = null; else { hit(e, 14); let tumbada = 0, ceros = 0;
          for (let k = 0; k < (e.inst || []).length; k += 2) { const a = e.inst[k].instanceMatrix.array, i = e.inst[k + 1] * 16;
            if (a[i] === 0 && a[i + 5] === 0) ceros++; else if (a[i + 5] < 0.9) tumbada++; }
          out.farola = { doblada: e.down, piezas: (e.inst || []).length / 2, tumbadas: tumbada, ceros }; } }
      return JSON.stringify(out); }"""))
    print('rompibles', r)
    ok1 = r['bancos_puntas'][1] > 20 and r['bancos_puntas'][0] == r['bancos_puntas'][1]
    ok2 = (not r['lento']['roto'] and r['lento']['choca'] and r['rapido']['roto'] and 9 < r['rapido']['v'] < 14
           and r['piezas_escondidas'] >= 2 and r['piezas_a_cero'] == r['piezas_escondidas'] and r['sin_choque'] and r['trozos_volando'] >= 4)
    ok3 = r['vuelve']
    ok5 = r['farola'] and r['farola']['doblada'] and r['farola']['piezas'] >= 2 and r['farola']['tumbadas'] == r['farola']['piezas'] and not r['farola']['ceros']
    ok4 = all(r[k] and r[k]['choque'] and r[k]['roto'] and r[k]['piezas'] >= 1 for k in ('senal', 'papelera'))
    print('PUNTAS', 'OK' if ok1 else 'FALLA', '· ROMPER', 'OK' if ok2 else 'FALLA', '· VUELVE', 'OK' if ok3 else 'FALLA',
          '· SEÑAL Y PAPELERA', 'OK' if ok4 else 'FALLA', '· FAROLA DOBLADA', 'OK' if ok5 else 'FALLA', '· errores', errs[:3])
    if not (ok1 and ok2 and ok3 and ok4 and ok5 and not errs):
        raise SystemExit('FALLA: rompibles 1.4.75')
