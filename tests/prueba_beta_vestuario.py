import json


async def run(pg):
    result = await pg.evaluate(r"""async () => {
      const d = __dbg, sizes = ['superSlim','extraSlim','normal','athletic','fat','extraFat','superFat'];
      const expected = [
        [true, 'TopPalabraHonor', 'MinipantalonVaquero', 'Top palabra de honor', 'Minipantalón vaquero'],
        [false, 'CamisaMangaLarga', 'PantalonPescador', 'Camisa de manga larga', 'Pantalón pescador']
      ];
      const result = { sizes: [], shops: [], npc: {}, hair: [] };
      d.GAME.lock = () => {};
      const P = d.PLAYER, CREATOR = document.getElementById('creator');
      const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
      const button = (text) => [...CREATOR.querySelectorAll('button')].find(b => b.textContent.trim() === text);
      const shop = d.ASPECTO.shops.find(s => s.cat === 'V');
      if (!shop) throw Error('Tienda de ropa ausente');
      const openShop = () => {
        Object.assign(P, { x: shop.x, z: shop.z, money: 1000, interior: null });
        d.GAME.state = 'play';
        return d.ASPECTO.use() && !!CREATOR.querySelector('#chPay');
      };
      for (const [female, top, bottom, topLabel, bottomLabel] of expected) {
        for (const size of sizes) {
          const H = d.makeHuman({ female, build: { size }, topName: top, bottomName: bottom, shoeStyle: 'Running',
                                  shirt: 0x3278a1, pants: 0x67452b });
          for (const [speed, state] of [[0,'ground'], [1.2,'ground'], [4,'ground'], [7,'ground'], [0,'air']])
            d.animHuman(H, 0.13, speed, state);
          const A = H.fit.asset, G = H.bodyMesh.geometry, mat = H.bodyMesh.material;
          result.sizes.push(H.fit.names[0] === top && H.fit.names[1] === bottom &&
                            !!A.masks[top] && !!A.masks[bottom] && G.index.count > 0 &&
                            mat.userData.gar[0].getHex() === 0x3278a1 && mat.userData.gar[6].getHex() === 0x67452b);
          mat.dispose();
        }
        d.rebuildPlayer({ ...d.CHAR_DEFAULT, female });
        if (!openShop() || !button(topLabel) || !button(bottomLabel)) throw Error('La tienda no muestra las prendas');
        button(topLabel).click(); button(bottomLabel).click();
        await wait(300);
        CREATOR.querySelector('#chPay').click();
        const snap = d.SAVE.snapshot('prueba prendas beta');
        result.shops.push(snap.char.top === top && snap.char.bottom === bottom && P.money === 960);
        for (let i=0; i<200; i++) {
          for (const slot of ['top', 'bottom']) {
            const name = d.randomCharGarment(slot, female);
            result.npc[name] = (result.npc[name] || 0) + 1;
          }
        }
      }
      const kilt = d.makeHuman({ female: false, bottomName: 'Kilt' });
      result.tartan = kilt.bodyMesh.material.userData.tartan && !!kilt.bodyMesh.geometry.attributes.uv;
      kilt.bodyMesh.material.dispose();
      d.rebuildPlayer({ ...d.CHAR_DEFAULT });
      document.getElementById('bPlay').click();
      await wait(80);
      button('Mujer').click();
      result.creator = !!button('Top palabra de honor') && !!button('Minipantalón vaquero');
      button('Hombre').click();
      result.creator &&= !!button('Camisa de manga larga') && !!button('Pantalón pescador');
      document.getElementById('creator').style.display = 'none';
      document.getElementById('menu').style.display = 'none';
      d.GAME.state = 'play';
      const opts = (style) => ({ name: style, look: { female: true, hairStyle: style, hair: 0x2a1a10 } });
      for (const hair of ['Hair_Long', 'Hair_Buns', 'Hair_BuzzedFemale']) {
        d.FIGHT2D.start({ a: opts(hair), b: opts('Hair_Long'), ax: P.x, az: P.z, bx: P.x+2, bz: P.z });
        const f = d.FIGHT2D._st().a;
        for (let j=0; j<32 && !f.b2d; j++) await wait(100);
        result.hair.push(f.b2d?.body || null);
        d.FIGHT2D._abort();
      }
      return result;
    }""")
    print("BETA VESTUARIO Y PELEA", json.dumps(result, ensure_ascii=False))
    assert len(result["sizes"]) == 14 and all(result["sizes"]), result
    assert all(result["shops"]) and result["creator"] and result["tartan"], result
    assert all(result["npc"].get(n) for n in ("TopPalabraHonor", "MinipantalonVaquero", "CamisaMangaLarga", "PantalonPescador")), result
    assert result["hair"] == ["luchadora", "luchadora-monos", "luchadora-rapada"], result
