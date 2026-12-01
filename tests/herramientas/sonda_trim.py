import json
JS = r"""() => { const d=__dbg, out={attrs:{}, n:0, idx:0, noidx:0, verts:0, tris:0, mats:{}}; const seen=new Set();
  d.scene.traverse(o => { if (!o.geometry || !/trim/.test(o.name||'') ) return; const g=o.geometry; if (seen.has(g)) return; seen.add(g); out.n++;
    for (const [k,a] of Object.entries(g.attributes)) { if (!a.array) { out.sinArray=(out.sinArray||0)+1; continue; } const e=out.attrs[k]||(out.attrs[k]={MB:0,type:a.array.constructor.name,size:a.itemSize,norm:a.normalized}); e.MB+=a.array.byteLength/1048576; }
    if (g.index && g.index.array) { out.idx++; out.tris+=g.index.count/3; out.attrs.__index=(out.attrs.__index||0)+g.index.array.byteLength/1048576; } else { out.noidx++; out.tris+=g.attributes.position.count/3; }
    out.verts+=g.attributes.position.count; const m=o.material; const mk=(m&&(m.name||m.type))+(m&&m.map?':map':''); out.mats[mk]=(out.mats[mk]||0)+1; });
  for (const k in out.attrs) if (out.attrs[k].MB) out.attrs[k].MB=+out.attrs[k].MB.toFixed(1); out.attrs.__index=+(out.attrs.__index||0).toFixed(1);
  return JSON.stringify(out); }"""
async def run(pg):
    await pg.evaluate("(()=>{document.getElementById('menu').style.display='none'; window.__manual=true; __dbg.GAME.state='play'; __step(10);})()")
    print(await pg.evaluate(JS))
