# v1.4.78 (Jonay, 3-nov: «barberías donde cortarte el pelo… gimnasios donde podrás cambiar tu cuerpo»): en la puerta de una
# peluquería o barbería, E abre el creador solo con el pelo y la barba y su precio; al pagar el cambio se queda y se cobra;
# en una tienda de ropa, salir sin pagar deja la ropa como estaba y no cobra.
import json


async def run(pg) -> None:
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.evaluate("HTMLCanvasElement.prototype.requestPointerLock = function(){}")
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, A = d.ASPECTO, out = {};
      document.getElementById('menu').style.display = 'none'; d.GAME.state = 'play'; window.__manual = true;
      const n = {}; for (const s of A.shops) n[s.cat] = (n[s.cat] || 0) + 1; out.tiendas = n;
      const go = (cat) => { const s = A.shops.find((q) => q.cat === cat); d.PLAYER.x = s.x; d.PLAYER.z = s.z; d.GAME.state = 'play'; __step(1); return s; };
      const vis = () => [...document.querySelectorAll('#creator .chRows > .opt')].filter((r) => r.style.display !== 'none').map((r) => r.querySelector('label').textContent);
      // 1) the barber: pay
      d.PLAYER.money = 1000; go('E'); out.aviso = A.prompt().replace(/<[^>]+>/g, '');
      const h0 = d.PLAYER_CHAR.hairStyle; A.use();
      out.abre = document.getElementById('creator').style.display === 'flex' && d.GAME.state === 'creator'; out.filas = vis();
      const hb = [...document.querySelectorAll('#creator .chRows > .opt')].find((r) => r.querySelector('label').textContent === 'Pelo');
      const other = [...hb.querySelectorAll('button')].find((b) => !b.classList.contains('on')); other.click();
      document.getElementById('chPay').click();
      out.pagado = { dinero: d.PLAYER.money, pelo_cambia: d.PLAYER_CHAR.hairStyle !== h0, estado: d.GAME.state };
      // 2) the clothes shop: leave without paying
      if (A.shops.some((q) => q.cat === 'V')) { go('V'); const s0 = d.PLAYER_CHAR.shirt, m0 = d.PLAYER.money; A.use(); out.filas_ropa = vis();
        const sb = [...document.querySelectorAll('#creator .chRows > .opt')].find((r) => r.querySelector('label').textContent === 'Color de arriba');
        [...sb.querySelectorAll('button')].find((b) => !b.classList.contains('on')).click();
        document.getElementById('chNo').click();
        out.sin_pagar = { igual: d.PLAYER_CHAR.shirt === s0, dinero_igual: d.PLAYER.money === m0, estado: d.GAME.state }; }
      return JSON.stringify(out); }"""))
    print('aspecto', json.dumps(r, ensure_ascii=False))
    ok1 = r['tiendas'].get('E', 0) >= 1 and 'Cortarte el pelo' in r['aviso'] and r['abre'] and set(r['filas']) <= {'Pelo', 'Color de pelo', 'Barba'}
    ok2 = r['pagado']['dinero'] == 975 and r['pagado']['pelo_cambia'] and r['pagado']['estado'] == 'play'
    ok3 = 'sin_pagar' not in r or (set(r['filas_ropa']) <= {'Arriba', 'Color de arriba', 'Abajo', 'Color de abajo', 'Calzado', 'Color del calzado', 'Gorra', 'Color de la gorra'} and r['sin_pagar']['igual'] and r['sin_pagar']['dinero_igual'] and r['sin_pagar']['estado'] == 'play')
    print('BARBERÍA', 'OK' if ok1 and ok2 else 'FALLA', '· ROPA SIN PAGAR', 'OK' if ok3 else 'FALLA', '· errores', errs[:3])
    if not (ok1 and ok2 and ok3 and not errs):
        raise SystemExit('FALLA: aspecto 1.4.78')
