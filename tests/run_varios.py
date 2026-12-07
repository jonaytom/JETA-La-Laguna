# Varias pruebas con UNA sola carga del juego (v0.66.1): ahorra ~1 min de carga por prueba.
# Uso: python run_varios.py lista.txt   (una prueba por línea: script y argumentos, como PRUEBAS_LISTA.txt)
# Entre prueba y prueba deja el juego limpio (sin misión, minijuegos, diálogos ni coche). Cada prueba sale entre
# «=== INICIO <línea>» y «=== FIN <línea> <segundos>»; tools/pruebas_locales.py lo reparte y repite aparte la que falle.
import asyncio, sys, io, os, time, contextlib
from playwright.async_api import async_playwright
MUDO = """(()=>{ window.__JETA_TEST = true; try { if (window.speechSynthesis) { window.speechSynthesis.speak = () => {}; } } catch (e) {}
  try { const P = window.BaseAudioContext && BaseAudioContext.prototype, d = P && Object.getOwnPropertyDescriptor(P, 'destination');
    if (d) Object.defineProperty(P, 'destination', { get() { if (!this.__mudo) { const g = this.createGain(); g.gain.value = 0; g.connect(d.get.call(this)); this.__mudo = g; } return this.__mudo; } }); } catch (e) {} })()"""  # v0.77: tests in silence (--mute-audio doesn't stop the system voice)
SEMILLA = """(() => { let s = 20261006 >>> 0; Math.random = function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })()"""  # v1.1.7: as RevisordeCodigo/herramientas/revisor/js/semilla.js
RESET = """(()=>{ const d=__dbg; try { if (d.DIARIO && d.DIARIO.open_) d.DIARIO.close(); } catch (e) {} try { if (d.BASKET2D.running) d.BASKET2D._abort(); } catch (e) {}
  try { if (d.FIGHT2D.running) d.FIGHT2D._abort(); } catch (e) {} try { if (d.FUTBOL2D && d.FUTBOL2D.running) d.FUTBOL2D._abort(); } catch (e) {} try { if (d.DLG.open) d.DLG.hide(); } catch (e) {} try { if (window.__TALK) window.__TALK.cur = null; } catch (e) {}
  try { if (d.MISSIONS.active) d.MISSIONS.fail('fin de prueba', true); } catch (e) {} try { if (d.PLAYER.car) d.exitCar(); } catch (e) {}
  try { d.WANTED.level = 0; } catch (e) {} document.body.classList.remove('fighting'); try { if (d.GAME.state === 'pause') d.GAME.pause(false); document.getElementById('pause').style.display = 'none'; } catch (e) {} window.__manual = true; d.GAME.state = 'play'; d.GAME.tod = 12; })()"""
async def main():
    lines = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip() and not l.strip().startswith('#')]
    async with async_playwright() as p:
        # v1.0.0: a list with a «_gpu» tool (herramientas/sonda_pintado_gpu.py) runs on the real graphics card, at «alta» quality (Jonay, 3-nov: the goal is 1080p at 60 fps with everything at maximum)
        gpu = any(l.split()[0].endswith('_gpu.py') for l in lines)
        b = await p.chromium.launch(args=(['--enable-gpu', '--use-angle=d3d11' if os.name == 'nt' else '--use-angle=default'] if gpu else ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']) + ['--ignore-gpu-blocklist', '--mute-audio'])
        pg = await b.new_page(viewport={'width': 640, 'height': 360})
        await pg.add_init_script(MUDO)
        if any(l.split()[0] == 'audit_obstaculos.py' for l in lines): await pg.add_init_script('window.__AUDIT = true')
        # v1.1.7: a list with a «huella_» tool (fingerprints of what is built) gets the same fixed-seed Math.random as the auditor, so two loads build the same city
        if any('huella_' in l.split()[0] for l in lines): await pg.add_init_script(SEMILLA)
        # v1.1.8: «sonda_origen» (what code draws a piece): every piece remembers the functions that added it to the scene
        if any(('sonda_origen' in l.split()[0] or 'sonda_rayos' in l.split()[0]) for l in lines): await pg.add_init_script('window.__ORIGEN = true')
        logs = []; pg.on('console', lambda m: logs.append(m.type + ': ' + m.text)); pg.on('pageerror', lambda e: logs.append('PAGEERROR: ' + str(e)))
        await pg.goto(os.environ.get('JETA_TEST_URL', 'http://localhost:8765') + '/test.html?q=' + ('alta' if gpu else 'baja') + ('&noprecarga=1' if any('--noprecarga' in l.split() for l in lines) else '') + ('&revisor=1' if any(('sonda_origen' in l.split()[0] or 'sonda_rayos' in l.split()[0]) for l in lines) else ''))  # v1.1.8: sonda_origen also reads the fused city (its positions are kept)
        try: await pg.wait_for_function('window.__GAME_READY', timeout=180000)
        except Exception as e:  # v0.69: the game didn't load: every test would wait for nothing
            print('not ready', e); print('NO CARGA: ' + ' | '.join(l for l in logs if 'PAGEERROR' in l or l.startswith('error'))[:800]); await b.close(); return
        await pg.wait_for_timeout(1500)
        for line in lines:
            parts = line.split(); t0 = time.time(); logs.clear()
            print('=== INICIO ' + line, flush=True)
            try:
                await pg.evaluate(RESET); await pg.evaluate("__step(5)")
                sys.argv = ['run_test.py', parts[0]] + parts[1:]; g = {'__name__': '__prueba__', '__file__': os.path.abspath(parts[0])}  # many tests find _helpers.py from __file__
                exec(compile(open(parts[0], encoding='utf-8').read(), parts[0], 'exec'), g)
                await asyncio.wait_for(g['run'](pg), timeout=600)
            except asyncio.TimeoutError: print('TIEMPO')
            except Exception as e: print('Traceback (prueba):', repr(e)[:400])
            print('\n'.join(l for l in logs[-40:] if 'PAGEERROR' in l or 'error' in l.lower()[:6]))
            print(f'=== FIN {line} {int(time.time() - t0)}', flush=True)
        await b.close()
asyncio.run(main())
