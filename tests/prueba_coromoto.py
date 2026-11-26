async def run(pg):
    result = await pg.evaluate("""() => {
      const d = __dbg;
      const bridge = d.ROADSEG.nearest(-703, 323, r => (r[3] & 2) && /de Venezuela/.test(d.STR[r[1]]));
      if (!bridge || bridge.d > 8) return {error: 'Puente del Coromoto sin localizar'};
      const deck = d.DATA.R[bridge.ri][4], crossings = [];
      d.DATA.R.forEach((road, ri) => {
        if (road[0] !== 0 || !d.DEP.has(ri)) return;
        const c = road[4];
        let dist = 0;
        for (let i = 0; i + 3 < c.length; i += 2) {
          const x = c[i], z = c[i+1], dx = c[i+2]-x, dz = c[i+3]-z, length = Math.hypot(dx,dz);
          if (length < 0.01) continue;
          let span = 0;
          for (let j = 0; j + 3 < deck.length; j += 2) {
            const ux = deck[j+2]-deck[j], uz = deck[j+3]-deck[j+1];
            const qx = deck[j]-x, qz = deck[j+1]-z, k = dx*uz-dz*ux;
            if (Math.abs(k) < .001) { span += Math.hypot(ux,uz); continue; }
            const t = (qx*uz-qz*ux)/k, u = (qx*dz-qz*dx)/k;
            if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
              const px = x+t*dx, pz = z+t*dz;
              const top = d.ROADY[bridge.ri](span+u*Math.hypot(ux,uz),px,pz);
              const bottom = d.ROADY[ri](dist+t*length,px,pz);
              crossings.push({
                top, bottom, gap: top-bottom,
                upperSurface:d.carSurfAt(px,pz,top), lowerSurface:d.carSurfAt(px,pz,bottom),
                lowerDeck:d.lowAt(px,pz,bottom)?.y, upperSeesTunnel:!!d.lowAt(px,pz,top)
              });
            }
            span += Math.hypot(ux,uz);
          }
          dist += length;
        }
      });
      return {bridge: bridge.ri, crossings};
    }""")
    print(result)
    crossings = result.get('crossings', [])
    assert len(crossings) == 2, result
    for x in crossings:
        assert x['gap'] >= 5.4 and not x['upperSeesTunnel'], x
        assert x['upperSurface'] is not None and abs(x['upperSurface'] - x['top']) < .65, x
        assert x['lowerSurface'] is not None and abs(x['lowerSurface'] - x['bottom']) < .65, x
        assert x.get('lowerDeck') is not None and abs(x['lowerDeck'] - x['bottom']) < .65, x