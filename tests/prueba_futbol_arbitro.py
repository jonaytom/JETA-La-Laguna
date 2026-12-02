# v1.4.72 (Jonay, 3-nov: árbitros con su manera de pitar, entradas por detrás, defensas con turbo, rival que regatea,
# estadísticas): un partido que juega solo la máquina, con un árbitro «muy estricto» (rigor 1): 1) hay árbitro con nombre;
# 2) pita entradas por detrás (faltas) y saca tarjetas; 3) los goles de las estadísticas no pasan del marcador y hay
# tiros contados; 4) el rival regatea alguna vez.
import json


async def run(pg) -> None:
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __step(2);})()")
    F = '__dbg.FUTBOL2D'
    LOOK = "{skin:0xd9a47c, shirt:0xf5f5f5, pants:0x2b3a55, hair:0x1a1410, longPants:true, hd:true}"
    await pg.evaluate("""() => { const F = %s, mk = (n) => [0, 1, 2, 3, 4, 5].map((i) => ({ name: n + i, look: %s }));
      window.__fres = null;
      F.start({ team: mk('A'), rival: mk('B'), time: 120, lv: 0.9, mateLv: 0.9, auto: true, onEnd: (r) => { window.__fres = r; } });
      const s = F._st(); s.ref = { name: 'Prueba', rigor: 1, kind: 'muy estricto' };
      window.__ev = { faltas: 0, regates: 0 };
      const ban = s.banner; }""" % (F, LOOK))
    # count fouls and dribbles from the banners shown while it plays
    r = None
    for _ in range(40):
        r = json.loads(await pg.evaluate("""() => { const F = %s, s = F._st();
          for (let i = 0; i < 300; i++) { F._step(1); const b = s.banner && s.banner.t !== undefined ? s.banner.t : s.banner;
            const t = typeof b === 'string' ? b : (b && b.text) || '';
            if (t !== window.__lastB) { window.__lastB = t; if (/FALTA/.test(t)) __ev.faltas++; if (/REGATE/.test(t)) __ev.regates++; } }
          const all = s.p.concat(s.out || []), st = (k) => s.p.reduce((a, q) => a + q.stats[k], 0);
          return JSON.stringify({ fase: s.phase, marcador: s.score, ref: s.ref && s.ref.name, faltas: __ev.faltas, regates: __ev.regates,
            tarjetas: s.p.reduce((a, q) => a + q.cards, 0), jugadores: s.p.length, goles: st('goles'), tiros: st('tiros'), robos: st('robos') }); }""" % F))
        if r['fase'] == 'end':
            break
    await pg.evaluate("(()=>{ if (%s.running) %s._abort(); })()" % (F, F))
    print('partido', r)
    # (with the strictest referee almost every tackle of the CPU comes from behind and is whistled: the cards say it, the
    # banner of the card covers the one of the foul; clean steals may be none)
    ok = (r['ref'] and r['faltas'] + r['tarjetas'] + (12 - r['jugadores']) > 0 and r['goles'] <= sum(r['marcador']) and r['tiros'] > 0
          and r['regates'] > 0)
    print('ARBITRO Y ESTADISTICAS', 'OK' if ok else 'FALLA')
    if not ok:
        raise SystemExit('FALLA: árbitro, faltas o estadísticas del fútbol')
