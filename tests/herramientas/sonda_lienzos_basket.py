# v1.4.60: quién crea lienzos y lee píxeles en los primeros 3 s del baloncesto (abierto como el auditor)
JS = r"""() => { const d=__dbg, look={...(d.playerHuman.look||{})}, eq=(n,p)=>Array.from({length:n},(_,i)=>({name:p+i,look}));
  const ready0 = d.BKSHEET.ready(); const log = {}; const ce = document.createElement.bind(document), gi = CanvasRenderingContext2D.prototype.getImageData;
  let on = false;
  const where = () => new Error().stack.split('\n').slice(2, 5).map(s => s.trim().replace(/^at /, '').replace(/\(.*\/([^/]+)\)/, '($1)')).join(' < ');
  document.createElement = function (t) { if (on && String(t).toLowerCase() === 'canvas') { const k = 'canvas ' + where(); log[k] = (log[k] || 0) + 1; } return ce(t); };
  CanvasRenderingContext2D.prototype.getImageData = function () { if (on) { const k = 'read ' + where(); log[k] = (log[k] || 0) + 1; } return gi.apply(this, arguments); };
  d.GAME.state = 'play'; d.BASKET2D.start({ team: eq(3, 'A'), rival: eq(3, 'B'), time: 600, lv: 0.5, auto: true });
  on = true; for (let i = 0; i < 180; i++) __step(1, 1 / 60); on = false;
  document.createElement = ce; CanvasRenderingContext2D.prototype.getImageData = gi; d.BASKET2D._abort();
  return JSON.stringify({ ready0, log }); }"""
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __step(3);})()")
    await pg.wait_for_timeout(2000)
    print(await pg.evaluate(JS))
