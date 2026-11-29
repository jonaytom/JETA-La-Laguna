# v1.4.54: qué suelo ve un coche en un túnel o paso inferior: por puntos a lo largo de la calle ri (o de x z a x z), la
# altura del perfil de la calle (ROADY), el terreno, el asfalto dibujado por capas (carSurfAt a la altura del túnel),
# lowAt (suelo bajo tierra), si hay recorte del terreno y los tableros de túnel cerca.
# Uso: herramientas/sonda_tunel_en.py ri   (p. ej. 307, el del Camino Margallo)
import sys, json
async def run(pg):
    ri = int(sys.argv[2]) if len(sys.argv) > 2 else 307
    r = await pg.evaluate("""(ri) => { const D=__dbg, rd=D.DATA.R[ri]; if (!rd) return 'no hay calle '+ri; const c=rd[4], out=[];
      let s=0; const L=[]; for (let i=0;i+3<c.length;i+=2) L.push(Math.hypot(c[i+2]-c[i],c[i+3]-c[i+1]));
      const tot=L.reduce((a,b)=>a+b,0);
      for (let k=0;k<=10;k++){ let t=tot*k/10, i=0; while (i<L.length-1 && t>L[i]) { t-=L[i]; i++; } const f=L[i]?t/L[i]:0;
        const x=c[2*i]+(c[2*i+2]-c[2*i])*f, z=c[2*i+1]+(c[2*i+3]-c[2*i+1])*f, s=tot*k/10, y=D.ROADY[ri] ? D.ROADY[ri](s,x,z) : null;
        const lw=D.lowAt ? D.lowAt(x,z,y+0.3) : 'n/a';
        out.push({s:Math.round(s), x:Math.round(x), z:Math.round(z), via:y===null?null:+y.toFixed(2), terreno:+D.heightAt(x,z).toFixed(2), asfalto: D.carSurfAt(x,z,y+0.3), bajo: lw && lw.y!==undefined ? +lw.y.toFixed(2) : lw, corte: D.inCut(x,z,0)}); }
      return JSON.stringify({ri, flags:rd[3], ancho:rd[2], dep:D.DEP.has(ri), tableros: D.TUNNEL_DECKS ? D.TUNNEL_DECKS.filter(d=>d.ri===ri).length : 'n/a', puntos:out}); }""", ri)
    print('TUNEL', r)
