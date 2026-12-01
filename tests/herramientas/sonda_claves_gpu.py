"""v1.4.62 (tirón del primer coche): apunta cada pipeline WebGPU que se crea (durante la carga y al montarse en el primer
coche) con su clave (programa de vértices, de fragmentos y estado del backend), el material, la geometría y la cámara.
Para cada pipeline nuevo del coche busca los de la carga con el mismo material y dice qué cambia: el código del
sombreador (con las líneas distintas) o solo el estado (la parte del backend de la clave).
Uso: python tests/herramientas/sonda_claves_gpu.py [extra_url]"""
import asyncio, difflib, functools, http.server, json, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parents[2]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
HOOK = r"""
window.__JETA_TEST = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {};
window.__fase = 'carga'; window.__pipes = []; window.__progs = {};
window.__onRenderer = (R) => {
  const PL = R._pipelines, og = PL._getRenderPipeline.bind(PL), oc = R.compileAsync.bind(R);
  window.__vistos = {}; const ogf = PL.getForRender.bind(PL); // object id -> 'v,f' of its pipelines before the car
  PL.getForRender = function (ro) { const r = ogf.apply(this, arguments); if (__fase !== 'coche' && ro.pipeline) { const k = ro.pipeline.vertexProgram.id + ',' + ro.pipeline.fragmentProgram.id; if (!__progs[ro.pipeline.vertexProgram.id]) __progs[ro.pipeline.vertexProgram.id] = ro.pipeline.vertexProgram.code; if (!__progs[ro.pipeline.fragmentProgram.id]) __progs[ro.pipeline.fragmentProgram.id] = ro.pipeline.fragmentProgram.code; const o = ro.object, mk = ro.material.uuid, a = (__vistos[mk] = __vistos[mk] || []), e = k + ' oid ' + o.id + ' rs ' + o.receiveShadow + ' cs ' + o.castShadow + ' cam ' + (ro.camera.isOrthographicCamera ? 'orto' : 'persp') + ' ' + (o.isMesh && o.parent ? o.parent.type + ':' + (o.parent.name || '') : ''); if (!a.some((x) => x.startsWith(k + ' '))) a.push(e); } return r; };
  window.__enComp = {}; // object id -> material uuids it had when compileAsync ran
  R.compileAsync = function (sc) { sc.traverse((o) => { if (o.material) __enComp[o.id] = [].concat(o.material).map((m) => m.uuid).join('+') + (o.visible ? '' : ' (oculto)'); }); const f0 = __fase; __fase = 'precomp'; __nComp = (window.__nComp || 0) + 1; return oc.apply(this, arguments).finally(() => { __fase = f0; }); };
  PL._getRenderPipeline = function (ro, v, f, key) {
    const o = ro.object, m = ro.material, g = ro.geometry;
    let p = o, ch = []; while (p && ch.length < 4) { ch.push(p.name || p.type); p = p.parent; }
    if (!(v.id in __progs)) __progs[v.id] = v.code; if (!(f.id in __progs)) __progs[f.id] = f.code;
    const rt = R.getRenderTarget();
    let jug = false; const pc = window.__dbg && __dbg.PLAYER.car; for (let q = o; q; q = q.parent) if (pc && q === pc.mesh) jug = true;
    const desc = 'col ' + (m.color ? m.color.getHexString() : '') + ' op ' + m.opacity + ' map ' + (m.map ? (m.map.name || (m.map.image && m.map.image.width + 'x' + m.map.image.height)) : '-') + ' vert ' + (g.attributes.position ? g.attributes.position.count : 0) + ' dw ' + m.depthWrite + ' dt ' + m.depthTest + ' ud ' + JSON.stringify(Object.keys(o.userData)) + ' gnom ' + (g.name || '') + ' pos ' + o.position.toArray().map((x) => x.toFixed(1));
    __pipes.push({ desc, jug, vis: o.visible, rs: o.receiveShadow, cs: o.castShadow, fase: __fase, key, oid: o.id, enComp: __enComp[o.id] === undefined ? 'no estaba' : __enComp[o.id] === m.uuid ? 'igual' : 'otro material ' + __enComp[o.id], nace: o.userData.__nace || '', v: v.id, f: f.id, est: key.split(',').slice(2).join(','), mat: m.uuid, mnom: m.name || m.type,
      obj: ch.join('<'), attrs: Object.keys(g.attributes).join(','), idx: !!g.index,
      tipo: (o.isInstancedMesh ? 'I' : '') + (o.isBatchedMesh ? 'B' : '') + (o.isSkinnedMesh ? 'S' : '') + (o.isLine ? 'L' : '') + (o.isPoints ? 'P' : ''),
      cam: ro.camera && ro.camera.isOrthographicCamera ? 'orto' : 'persp', rt: rt ? (rt.texture && rt.texture.name) || 'rt' + rt.width + 'x' + rt.height : 'pantalla',
      clip: ro.clippingContext ? ro.clippingContext.cacheKey : '', luces: ro.lightsNode ? ro.lightsNode.getCacheKey ? ro.lightsNode.getCacheKey() : '' : '' });
    return og.apply(this, arguments);
  };
};
"""
vistos = {}
async def main(url):
    global vistos
    async with async_playwright() as pw:
        b = await pw.chromium.launch(channel='chrome', args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--mute-audio','--enable-unsafe-webgpu','--enable-features=WebGPU'])
        pg = await b.new_page(viewport={'width':1920,'height':1080})
        pg.on('console', lambda m: print('   consola:', m.text[:300]) if m.type in ('error', 'warning') or 'precompil' in m.text else None)
        await pg.add_init_script(HOOK)
        await pg.goto(url); await pg.wait_for_function('window.__GAME_READY', timeout=300000)
        await pg.evaluate("""() => { const d=__dbg,P=d.PLAYER; document.getElementById('menu').style.display='none'; d.GAME.state='play'; d.GAME.lock=()=>{};
          Object.assign(P,{x:-60,z:-230,y:d.heightAt(-60,-230)+.17}); d.GAME.tod=12; window.__fase='juego'; }""")
        await pg.wait_for_timeout(4000)
        await pg.evaluate("""() => new Promise(res => { const d=__dbg,P=d.PLAYER; window.__fase='coche';
          const c=new d.Car(null,0x215e90,P.x+3,P.z,0,d.VMODELS.reventon); d.enterCar(c); let i=0; const t=()=>{ if(++i>=200) return res(); requestAnimationFrame(t); }; requestAnimationFrame(t); })""")
        pipes = await pg.evaluate('window.__pipes')
        progs = await pg.evaluate('window.__progs')
        vistos = await pg.evaluate('window.__vistos')
        print('precompCity', await pg.evaluate('[window.__precompCity, window.__nComp]'))
        await b.close()
    from collections import Counter
    print('pipelines por fase:', dict(Counter(p['fase'] for p in pipes)))
    old = [p for p in pipes if p['fase'] != 'coche']
    last = max([i for i, p in enumerate(pipes) if p['fase'] == 'precomp'] or [0])
    print('tras precompilar (calentar coche y juego):')
    for p in pipes[last + 1:]:
        if p['fase'] != 'coche': print('   ', p['fase'], p['obj'], '|', p['mnom'], '|', p['attrs'], '|', p['cam'], p['rt'])
    for p in [p for p in pipes if p['fase'] == 'coche']:
        print('\n== NUEVO', 'al precompilar:', p['enComp'], '| id', p['oid'], 'coche jugador' if p['jug'] else 'otro', '|', p['obj'], '|', p['mnom'], '|', p['tipo'] or '-', '|', p['cam'], p['rt'], '| attrs', p['attrs'], '| v', p['v'], 'f', p['f'], '| est', p['est'])
        print('   ', p['desc'])
        vis = vistos.get(p['mat'], [])
        print('   antes este material usó:', vis[:4], '| ahora rs/cs', p.get('rs'), p.get('cs'))
        for k in vis[:2]:
            vq, fq = k.split(' ')[0].split(',')
            for st, a, bb in (('v', vq, p['v']), ('f', fq, p['f'])):
                if str(a) != str(bb) and a in progs and str(bb) in progs:
                    d = [l for l in difflib.unified_diff(progs[a].splitlines(), progs[str(bb)].splitlines(), lineterm='', n=0) if l[:1] in '+-' and l[:3] not in ('+++', '---')]
                    print('     %s %d líneas distintas:' % (st, len(d)), *d[:14], sep='\n       ')
        same = [q for q in old if q['mat'] == p['mat']]
        if not same:
            print('   ningún pipeline de la carga con este material; de su clase:', len([q for q in old if q['mnom'] == p['mnom']]), 'mismos attrs:', len([q for q in old if q['attrs'] == p['attrs']]))
            sim = [q for q in old if q['attrs'] == p['attrs'] and q['mnom'] == p['mnom'] and q['tipo'] == p['tipo']]
            best = None
            for q in sim:
                n = 0; difs = {}
                for st in ('v', 'f'):
                    if str(q[st]) in progs and str(p[st]) in progs:
                        d = [l for l in difflib.unified_diff(progs[str(q[st])].splitlines(), progs[str(p[st])].splitlines(), lineterm='', n=0) if l[:1] in '+-' and l[:3] not in ('+++', '---')]
                        n += len(d); difs[st] = d
                if best is None or n < best[0]: best = (n, q, difs)
            if best:
                n, q, difs = best
                print('   el más parecido de la carga: %s (%s) | est igual: %s | %d líneas distintas' % (q['obj'], q['fase'], q['est'] == p['est'], n))
                if q['est'] != p['est']:
                    a, bb = q['est'].split(','), p['est'].split(',')
                    print('     est distinto en', [(i, a[i] if i < len(a) else None, bb[i] if i < len(bb) else None) for i in range(max(len(a), len(bb))) if (a[i] if i < len(a) else None) != (bb[i] if i < len(bb) else None)])
                for st, d in difs.items():
                    if d: print('     ' + st + ':', *d[:16], sep=chr(10) + '       ')
            continue
        for q in same[:3]:
            dif = [k for k in ('v', 'f', 'est', 'attrs', 'tipo', 'cam', 'rt', 'clip', 'luces', 'idx') if q[k] != p[k]]
            print('   carga (%s): %s | %s | %s | distinto: %s' % (q['fase'], q['obj'], q['cam'], q['rt'], dif))
            if 'est' in dif: print('     est carga', q['est'], '\n     est coche', p['est'])
            for st in ('v', 'f'):
                if q[st] != p[st] and str(q[st]) in progs and str(p[st]) in progs:
                    d = [l for l in difflib.unified_diff(progs[str(q[st])].splitlines(), progs[str(p[st])].splitlines(), lineterm='', n=0) if l[:1] in '+-' and l[:3] not in ('+++', '---')]
                    print('     %s %d líneas distintas:' % (st, len(d)), *d[:12], sep='\n       ')
if __name__ == '__main__':
    extra = sys.argv[1] if len(sys.argv) > 1 else ''
    h = functools.partial(Quiet, directory=str(ROOT/'dist'/'web'))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0), h) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try: asyncio.run(main(f'http://127.0.0.1:{srv.server_port}/?q=alta&gpu=webgpu{extra}'))
        finally: srv.shutdown()
