# v1.4.76: 1) logros (Jonay, 20-oct): ganar una pelea da «Cinturón de Gofio» con su aviso grande; la vitrina (L) muestra
# las chapas, conseguidas en color y las demás como «?»; la partida guardada lleva los logros y al cargar no se pierden.
# 2) muros (Jonay, 1-dic, Calle San Antonio X −613, Y −274: «hay un muro de piedra largo… y no sale»): el solar de
# esquina del primer tramo se cierra con una tapia.
import json


async def run(pg) -> None:
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, L = d.LOGROS, out = {};
      document.getElementById('menu').style.display = 'none'; d.GAME.state = 'play'; window.__manual = true;
      out.total = L.LIST.length;
      L._S.n = {}; L._S.got = {};
      L.count('peleas'); __step(2, 1 / 30);
      const av = document.getElementById('logroAviso');
      out.aviso = !!av && av.style.display === 'flex' && /Cinturón de Gofio/.test(av.innerText);
      out.cinturon = !!L._S.got.cinturon; out.puno = !!L._S.got.puno;
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyL' }));
      const ui = document.getElementById('logros');
      out.vitrina = !!ui && ui.style.display === 'flex' && /1 de /.test(ui.innerText) && (ui.innerText.match(/\?/g) || []).length >= out.total - 1;
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyL' }));
      out.cerrada = ui.style.display === 'none' && d.GAME.state === 'play';
      const snap = d.SAVE.snapshot ? d.SAVE.snapshot('x') : null;
      out.guardado = !!(snap && snap.logros && snap.logros.got.cinturon);
      L._S.got = {}; L._S.n = {}; L.load(snap && snap.logros);
      out.cargado = !!L._S.got.cinturon && L._S.n.peleas === 1;
      // 2) the wall of the corner plot in the Calle San Antonio
      let muro = 0; for (let i = 0; i < d.COL.segs.length; i += 4) { if (d.COL.segKind.get(i / 4) !== 'tapia') continue;
        const x = (d.COL.segs[i] + d.COL.segs[i + 2]) / 2, z = (d.COL.segs[i + 1] + d.COL.segs[i + 3]) / 2;
        if (Math.hypot(x + 610, z + 270) < 30) muro += Math.hypot(d.COL.segs[i + 2] - d.COL.segs[i], d.COL.segs[i + 3] - d.COL.segs[i + 1]); }
      out.muro_san_antonio = Math.round(muro);
      return JSON.stringify(out); }"""))
    print('logros y muros', r)
    ok1 = r['aviso'] and r['cinturon'] and not r['puno'] and r['vitrina'] and r['cerrada'] and r['guardado'] and r['cargado']
    ok2 = r['muro_san_antonio'] >= 40  # (metres of wall)
    print('LOGROS', 'OK' if ok1 else 'FALLA', '· MURO SAN ANTONIO', 'OK' if ok2 else 'FALLA', '· errores', errs[:3])
    if not (ok1 and ok2 and not errs):
        raise SystemExit('FALLA: logros y muros 1.4.76')
