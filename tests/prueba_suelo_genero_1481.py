# v1.4.81 (Jonay, 2-dic): 1) en las calles adoquinadas el jugador, la brújula y el círculo de misión están sobre el adoquín
# pintado (antes, 10 cm por debajo: no se veían), en la Calle Núñez de la Peña X −260, Y −238; 2) con el personaje mujer
# los textos dicen «mi niña», «la jefa», «la de la nariz»… y el nombre elegido; con el Chopa, igual que siempre;
# 3) el creador viste lo elegido: tirantes, falda y tacones para ella.
import json


async def run(pg) -> None:
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, P = d.PLAYER, out = {};
      document.getElementById('menu').style.display = 'none'; d.GAME.state = 'play'; window.__manual = true;
      const x = -260, z = -238, cs = d.carSurfAt(x, z);
      P.x = x; P.z = z; P.y = d.heightAt(x, z) + 2; P.vy = 0; __step(30, 1 / 30);
      const b = d.BEACON.make(x + 0.01, z, 1.6, 3); out.suelo = { pintado: +cs.toFixed(2), pies: +(P.y - 0.17).toFixed(2), baliza: +b.position.y.toFixed(2) }; d.BEACON.free(b);
      const keep = { ...d.PLAYER_CHAR };
      d.rebuildPlayer({ ...keep, female: true, nombre: 'Nayra', apodo: 'La Chopa', top: 'Tirantes', bottom: 'Falda', feet: 'Tacón' });
      out.ella = [d.charText('¡Mi niño! ¿Tú eres el Chopa, el de la banda nueva? Tú eres el jefe, Chopa.'), d.charText('AYOZE «EL CHOPA»'), d.charText('Venga, jefe. El jefe se ha escapado.')];
      out.ropa = d.charHumanOpts ? d.charHumanOpts(d.PLAYER_CHAR) : null;
      // (v1.4.87: the heels' body is the one made by Codex, DATA.TACON, for every woman's size)
      out.tacon = ['superSlim', 'extraSlim', 'normal', 'athletic', 'fat', 'extraFat', 'superFat'].map((sz) => { try { const A = d.humanAtlas('f', sz); d.humanAtlasHeels(A); return [sz, A.atlas.heelsFrom || '']; } catch (e) { return [sz, 'error ' + e.message]; } });
      d.rebuildPlayer(keep);
      out.el = d.charText('¡Mi niño! Tú eres el jefe, Chopa.');
      return JSON.stringify(out); }"""))
    print('suelo y género', json.dumps(r, ensure_ascii=False))
    s = r['suelo']
    ok1 = s['pies'] >= s['pintado'] - 0.02 and s['baliza'] >= s['pintado']
    e = r['ella']
    ok2 = ('¡Mi niña!' in e[0] and 'la Chopa' in e[0] and 'la de la banda' in e[0] and 'Tú eres la jefa' in e[0] and e[1] == 'NAYRA «LA CHOPA»'
           and 'Venga, jefa' in e[2] and 'El jefe se ha escapado' in e[2] and r['el'] == '¡Mi niño! Tú eres el jefe, Chopa.')
    o = r['ropa'] or {}
    ok4 = all(q[1] == 'codex' for q in r.get('tacon', []))
    ok3 = o.get('sleeve') is False and o.get('longPants') is False and o.get('shoeStyle') == 'Tacón'
    print('SUELO PINTADO', 'OK' if ok1 else 'FALLA', '· FEMENINO', 'OK' if ok2 else 'FALLA', '· PRENDAS', 'OK' if ok3 else 'FALLA', '· PIE DE TACÓN DE CODEX', 'OK' if ok4 else 'FALLA', '· errores', errs[:3])
    if not (ok1 and ok2 and ok3 and ok4 and not errs):
        raise SystemExit('FALLA: suelo y género 1.4.81')
