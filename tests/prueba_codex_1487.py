# v1.4.87: lo que entregó Codex (Blender, 2-dic): 1) el cuerpo de mujer con el pie para tacón (DATA.TACON) se usa en sus
# siete tallas en vez de subir los pies a mano; 2) las motos aparcadas tienen su modelo muy lejano (parkedFar), más ligero
# que el cercano, como «<id>L».
import json


async def run(pg) -> None:
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    r = json.loads(await pg.evaluate("""() => { const d = __dbg, out = {};
      out.tacon = ['superSlim', 'extraSlim', 'normal', 'athletic', 'fat', 'extraFat', 'superFat'].map((sz) => {
        try { const A = d.humanAtlas('f', sz); d.humanAtlasHeels(A); return [sz, A.atlas.heelsFrom || '']; } catch (e) { return [sz, 'error ' + e.message]; } });
      const tris = (o) => { let n = 0; for (const p of o) n += p; return n; };
      out.motos = {};
      for (const id of ['pci125', 'hplus125', 'fredom50', 'np750z', 'cbd1000', 'notenes700', 'zyp750']) {
        const M = d.VMODELS[id], L = d.VMODELS[id + 'L'];
        out.motos[id] = { lod: M && M.lod, lejos: !!(L && L.far) };
      }
      return JSON.stringify(out); }"""))
    print('codex', json.dumps(r, ensure_ascii=False))
    ok1 = all(q[1] == 'codex' for q in r['tacon'])
    ok2 = all(v['lod'] and v['lejos'] for v in r['motos'].values())
    print('PIE DE TACÓN', 'OK' if ok1 else 'FALLA', '· MOTOS LEJANAS', 'OK' if ok2 else 'FALLA', '· errores', errs[:3])
    if not (ok1 and ok2 and not errs):
        raise SystemExit('FALLA: lo de Codex 1.4.87')
