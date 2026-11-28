async def run(pg):
    report = await pg.evaluate("""() => {
      const d = __dbg;
      const cars = ['di55','guancheGT','tipoe','reniego','dsendero','trex','olecorsa','mocco',
        'padelgti','chayan','queguay','torson','troceenC44','clip','pantera','beluga','cassi','ltg',
        'pimbo','vivita','tyaiza','compi','koala','vengator','navarra','seta128','traficc','triplon',
        'cactus','ficus','hilos','mepierdo','mphs','reventon','reventonGold','tonina'];
      const issues = [];
      for (const id of cars) {
        const model = d.VMODELS[id];
        const pair = [model, d.VMODELS[model?.lod]];
        for (const entry of pair) {
          const g = entry && d.modelGeometry(entry);
          if (!g?.paint || !g.glass || !g.rest || g.wheels.length !== 4 ||
              g.plates?.length !== (id.startsWith('reventon') ? 1 : 2)) issues.push([id, entry?.id, 'malla o soportes']);
          if (g?.wheels?.some(({geo,y}) => {
            const pos = geo.attributes.position;
            let bottom = Infinity;
            for (let i = 0; i < pos.count; i++) bottom = Math.min(bottom, pos.getY(i) + y);
            return !Number.isFinite(bottom) || Math.abs(bottom) > .023;
          })) issues.push([id, entry?.id, 'contacto de rueda']);
        }
      }
      for (const id of ['tonina', 'reventonGold']) {
        const model = d.VMODELS[id];
        const car = new d.Car(null, 0x1484c5, 0, 0, 0, model);
        try {
          if (car.model.id !== id || car.wheels.length !== 4) issues.push([id, 'construcción']);
        } finally { car.remove(); }
      }
      return {count: cars.length, issues};
    }""")
    print("Catálogo v1.4.55:", report)
    assert report["count"] == 36 and not report["issues"], report
