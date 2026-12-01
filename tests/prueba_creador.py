# v1.4.69 (Jonay, 3-nov y 1-dic: crear tu personaje al empezar): 1) NUEVA PARTIDA abre el creador y no empieza la partida;
# 2) elegir mujer, calva y 1,62 m rehace el cuerpo del jugador así; 3) un nombre y apodo nuevos salen en los textos
# (charText: «El Chopa» → el apodo, «Ayoze» → el nombre); 4) EMPEZAR cierra el creador y empieza la partida; 5) la
# partida guardada lleva el personaje y al cargarla sale ese; 6) una partida vieja sin personaje carga al Chopa.
import json


async def run(pg) -> None:
    r = json.loads(await pg.evaluate("""async () => { const d = __dbg, out = {}, wait = (ms) => new Promise((r) => setTimeout(r, ms));
      d.GAME.lock = () => {};
      document.getElementById('menu').style.display = 'flex'; d.GAME.state = 'menu';
      document.getElementById('bPlay').click();
      await wait(50);
      out.abre = getComputedStyle(document.getElementById('creator')).display !== 'none' && d.GAME.state === 'creator';
      const C = document.getElementById('creator'), btn = (label, txt) => [...C.querySelectorAll('.opt')].find((o) => o.querySelector('label').textContent.startsWith(label))
        .querySelectorAll('button').forEach((b) => { if (b.textContent === txt) b.click(); });
      btn('Cuerpo', 'Mujer'); btn('Pelo', 'Calvo');
      const h = C.querySelector('#chH'); h.value = 162; h.dispatchEvent(new Event('input'));
      const n = C.querySelector('#chNombre'), a = C.querySelector('#chApodo');
      n.value = 'Yaiza'; n.dispatchEvent(new Event('input')); a.value = 'La Rubia'; a.dispatchEvent(new Event('input'));
      await wait(400);
      const L = d.playerHuman.look;
      out.cuerpo = { female: L.female, hairStyle: L.hairStyle, alto: +(d.playerHuman.root.children[0] ? 0 : 0) };
      C.querySelector('#chGo').click();
      await wait(50);
      out.empieza = d.GAME.state === 'play' && getComputedStyle(C).display === 'none';
      out.char = { ...d.PLAYER_CHAR };
      out.texto = [d.charText('Habla con El Chopa'), d.charText('EL CHOPA'), d.charText('Ayoze «El Chopa»'), d.charText('el Chopa vuelve')];
      const snap = d.SAVE.snapshot('prueba');
      out.guarda = !!snap.char && snap.char.nombre === 'Yaiza';
      d.rebuildPlayer(d.CHAR_DEFAULT);
      d.SAVE.apply(snap);
      out.carga = d.PLAYER_CHAR.nombre === 'Yaiza' && d.playerHuman.look.female === true;
      const old = { ...snap }; delete old.char;
      d.SAVE.apply(old);
      out.vieja = d.PLAYER_CHAR.apodo === 'El Chopa' && d.playerHuman.look.female === false;
      return JSON.stringify(out); }"""))
    print('creador', r)
    t = r['texto']
    ok = (r['abre'] and r['cuerpo']['female'] is True and r['cuerpo']['hairStyle'] is None and r['empieza'] and r['char']['nombre'] == 'Yaiza'
          and abs(r['char']['height'] - 1.62) < 0.01 and t[0] == 'Habla con La Rubia' and t[1] == 'LA RUBIA' and t[2] == 'Yaiza «La Rubia»'
          and t[3] == 'la Rubia vuelve' and r['guarda'] and r['carga'] and r['vieja'])
    print('CREADOR', 'OK' if ok else 'FALLA')
    if not ok:
        raise SystemExit('FALLA: creador de personaje')
