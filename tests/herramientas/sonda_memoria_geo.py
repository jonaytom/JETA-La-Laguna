# v1.4.61: la geometría en RAM como la cuenta el auditor (cada geometría única, sus atributos) y la real (cada array una
# vez), por tipo de objeto. Para saber qué baja de verdad la memoria y qué es solo la forma de contar
import json
JS = r"""() => { const d=__dbg, seenG=new Set(), seenA=new Set(); let cuenta=0, real=0; const por={};
  const kind=(o)=>{ let p=o; while(p.parent && p.parent!==d.scene) p=p.parent; if (o.isSkinnedMesh) return 'persona'; if (o.isBatchedMesh) return 'batched:'+(o.name||''); if (o.isInstancedMesh) return 'inst:'+(o.name||p.name||''); return (p.name||p.type||'').replace(/[0-9_,.-]+$/,'').slice(0,24); };
  d.scene.traverse(o => { if (!o.geometry) return; const g=o.geometry; if (seenG.has(g)) return; seenG.add(g); const k=kind(o); const e=por[k]||(por[k]={cuenta:0,real:0,n:0}); e.n++;
    const arrs=[...Object.values(g.attributes).map(a=>a.array), g.index&&g.index.array].filter(Boolean);
    for (const a of arrs) { cuenta+=a.byteLength; e.cuenta+=a.byteLength; if (!seenA.has(a.buffer)) { seenA.add(a.buffer); real+=a.buffer.byteLength; e.real+=a.buffer.byteLength; } } });
  const MB=v=>+(v/1048576).toFixed(1);
  return JSON.stringify({ cuenta_auditor:MB(cuenta), real:MB(real), por:Object.entries(por).sort((a,b)=>b[1].cuenta-a[1].cuenta).slice(0,18).map(([k,v])=>[k,MB(v.cuenta),MB(v.real),v.n]) }); }"""
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; const P=__dbg.PLAYER; P.x=-60; P.z=-230; __step(60);})()")
    r = json.loads(await pg.evaluate(JS))
    print('auditor', r['cuenta_auditor'], 'MB · real', r['real'], 'MB')
    for k, c, rl, n in r['por']: print('  %-28s cuenta %6.1f  real %6.1f  (%d geometrías)' % (k, c, rl, n))
