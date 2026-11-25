# v1.4.53: las medianas (MEDIANS: tipo 2 New Jersey, 3 bionda, 1 isleta, 0 pintada) cerca de unos puntos, con su altura
# frente al suelo y la calzada; y la Milagrosa (window.__milagrosa). Uso: herramientas/sonda_medianas.py x z [x z …]
import sys, json
async def run(pg):
    a = [float(v) for v in sys.argv[2:]] or [-1199, -17, -1413, -77, -867, 151]
    print('MILAGROSA', await pg.evaluate("JSON.stringify(window.__milagrosa||null)"))
    for i in range(0, len(a) - 1, 2):
        x, z = a[i], a[i + 1]
        r = await pg.evaluate("""([x,z]) => { const D=__dbg, out=[]; for (const m of D.MEDIANS) { const [k,x0,z0,x1,z1,s]=m; const ex=x1-x0, ez=z1-z0, L2=ex*ex+ez*ez||1, t=Math.max(0,Math.min(1,((x-x0)*ex+(z-z0)*ez)/L2)); const d=Math.hypot(x-x0-ex*t,z-z0-ez*t); if (d<40) out.push([k, Math.round(d), Math.round(Math.hypot(ex,ez)), s && s[0] ? s[0].map(v=>+(+v).toFixed(1)).slice(0,4) : null]); } return JSON.stringify(out.slice(0,8)); }""", [x, z])
        print('MEDIANA', [x, z], r)
