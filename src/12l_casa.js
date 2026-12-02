// ============ LA CASA (v0.83, Jonay): la inmobiliaria, los pisos, la consola GOFIO-8 en la tele ============
// «En la inmobiliaria se alquila tu pisito, una casita chula cerca del Pasaje Teide… o mejor aún varios pisos que te
// puedes comprar, y eliges el que te llegue el dinero: los pisos son caros.» Dentro: la cama (duermes y se guarda la
// partida), el sofá y la tele; la consola se compra en la juguetería (cara) y los juegos también, uno a uno. Al
// encenderla sale un menú con los cartuchos que tienes. Todo es una parodia: la inmobiliaria se llama Pisos Chachi.
// The homes are real buildings of the map, found when the city is built (the longest stretch of the named street,
// the building on that side): the door goes on the facade facing the street. Locked until you own / rent them.
const CASA = (() => {
  const INMO = { name: 'Inmobiliaria Pisos Chachi', street: 'Calle Heraclio Sánchez', f: 0.3, side: 1 };
  const PISOS = [
    {
      id: 'herradores',
      name: 'El pisito de Herradores',
      street: 'Calle Herradores',
      f: 0.42,
      side: -1,
      rent: 250,
      w: 11,
      d: 9,
      sub: 'Al lado del Pasaje Teide. Pequeño pero chulo: salón con cocina, dormitorio y baño con ducha.'
    },
    {
      id: 'sanagustin',
      name: 'Piso en la Calle San Agustín',
      street: 'Calle San Agustín',
      f: 0.55,
      side: 1,
      price: 18000,
      w: 12,
      d: 9,
      sub: 'En pleno casco: techos altos, balcón de madera y vecinas que lo saben todo.'
    },
    {
      id: 'viana',
      name: 'Casa en la Calle Viana',
      street: 'Calle Viana',
      f: 0.5,
      side: -1,
      price: 32000,
      w: 16,
      d: 9,
      extra: 'patio', // v1.4.80: a patio of 5 m on the left (homeExtra)
      extraW: 5,
      sub: 'Casa terrera de las de antes, con patio. Para la banda entera.'
    },
    {
      id: 'adelantado',
      name: 'Ático en la Plaza del Adelantado',
      street: 'Plaza del Adelantado',
      f: 0.3,
      side: 1,
      price: 55000,
      w: 18,
      d: 10,
      extra: 'piscina', // v1.4.80: a terrace with a little pool and a jacuzzi
      extraW: 7,
      sub: 'Vistas al Ayuntamiento y a la plaza. Para los Defensores de La Laguna que han triunfado.'
    }
  ];
  const WEEK = 7; // the rent: game days
  const COL_INMO = '#ffb300',
    COL_HOME = '#7fe08a';
  const G = () => window.GANG || {};
  function data() {
    const g = G();
    if (!g.casa) g.casa = { intro: false, owned: [], rent: null, day: 0 };
    if (typeof g.casa.food !== 'number') g.casa.food = 0; // v1.4.77: meals in the fridge (bought at the supermarkets)
    return g.casa;
  }
  const ownsAny = () => {
    const c = data();
    return c.owned.length > 0 || rentOk();
  };
  const rentOk = () => {
    const c = data();
    return !!(c.rent && c.rent.until > c.day);
  };
  const has = (id) => {
    const c = data();
    return c.owned.includes(id) || (c.rent && c.rent.id === id && c.rent.until > c.day);
  };
  // ---------- where: a building facade on the named street
  function streetPoint(name, f) {
    let best = null,
      bl = 0;
    for (const r of DATA.R) {
      if (r[1] < 0 || DATA.S[r[1]] !== name) continue;
      const c = r[4];
      let L = 0;
      for (let i = 2; i < c.length; i += 2) L += hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]);
      if (L > bl) {
        bl = L;
        best = r;
      }
    }
    if (!best) return null;
    const c = best[4];
    let want = bl * f,
      acc = 0;
    for (let i = 2; i < c.length; i += 2) {
      const l = hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]);
      if (acc + l >= want) {
        const t = (want - acc) / l,
          x = c[i - 2] + (c[i] - c[i - 2]) * t,
          z = c[i - 1] + (c[i + 1] - c[i - 1]) * t;
        return { x, z, tx: (c[i] - c[i - 2]) / l, tz: (c[i + 1] - c[i - 1]) / l, w: best[2] || 6 };
      }
      acc += l;
    }
    return null;
  }
  function facadeDoor(name, f, side) {
    const sp = streetPoint(name, f);
    if (!sp) return null;
    for (const sd of [side, -side]) {
      const nx = -sp.tz * sd,
        nz = sp.tx * sd; // the side of the street
      let best = null,
        bd = 1e9;
      for (const b of BUILD) {
        if (b.pasaje || b.style === 4 || b.style === 5) continue;
        if (Math.abs(b.cx - sp.x) > 60 || Math.abs(b.cz - sp.z) > 60) continue;
        const P = b.pts,
          n = P.length;
        for (let i = 0; i < n; i++) {
          const a = P[i],
            c = P[(i + 1) % n],
            ex = c[0] - a[0],
            ez = c[1] - a[1],
            L = hyp(ex, ez);
          if (L < 3.5) continue;
          let t = ((sp.x - a[0]) * ex + (sp.z - a[1]) * ez) / (L * L);
          t = clamp(t, 1.4 / L, 1 - 1.4 / L);
          const qx = a[0] + ex * t,
            qz = a[1] + ez * t;
          if ((qx - sp.x) * nx + (qz - sp.z) * nz < 1) continue;
          const d = hyp(qx - sp.x, qz - sp.z);
          if (d > 24 || d >= bd) continue;
          let ox = -ez / L,
            oz = ex / L;
          if (pip(qx + ox * 0.6, qz + oz * 0.6, P.flat())) {
            ox = -ox;
            oz = -oz;
          } // outward normal
          if (ox * (sp.x - qx) + oz * (sp.z - qz) < 0) continue;
          bd = d;
          best = { x: qx + ox * 0.05, z: qz + oz * 0.05, nx: ox, nz: oz, b };
        }
      }
      if (best) return best;
    }
    return null;
  }
  // ---------- the home interiors (built with the other interiors, far from the map)
  let built = false,
    inmoDoor = null;
  const HOMES = {};
  function woodTex() {
    const c = mkCanvas(256, 256),
      x = c.getContext('2d');
    for (let i = 0; i < 8; i++) {
      x.fillStyle = i % 2 ? '#8a5a34' : '#9a6a40';
      x.fillRect(0, i * 32, 256, 32);
      x.fillStyle = 'rgba(0,0,0,0.15)';
      x.fillRect(0, i * 32 + 31, 256, 1);
      for (let k = 0; k < 3; k++) x.fillRect((i * 97 + k * 71) % 256, i * 32, 1, 32);
    }
    return canvasTex(c);
  }
  // v1.4.77 (Jonay, 3-nov: «la casa alquilada debería ser un poquito más grande por dentro y tener zonas separadas: la
  // habitación, la zona de estar con la tele, un baño y una cocina, que si quieres la hacemos junto a la zona de estar…
  // el personaje no puede meterse dentro de los muebles; deja huecos suficientes»): every home has the same plan, sized by
  // the flat: you come into the living room with the kitchen along the right wall; at the back, a partition with two
  // doorways, the bedroom (left) and the bathroom (right). Everything with collision and passages of a metre or more
  function buildHome(P, door) {
    // v1.4.80 (Jonay, 3-nov: «las otras casas tienen más habitaciones, patio, etc. según su calidad… la más cara debe tener
    // una piscinita con jacuzzi»): a home with an extra (P.extra) is wider; the usual plan goes on the right (its own
    // group, shifted) and the extra on the left, through a doorway (homeExtra)
    const E = P.extra ? P.extraW : 0,
      w = P.w - E,
      d = P.d;
    const R0 = roomShell(P.w, d, 3.2, woodTex(), 0xf0e2c8);
    const gb = new THREE.Group();
    gb.position.x = E / 2;
    R0.g.add(gb);
    const r = { ...R0, g: gb, x0: R0.x0 + E / 2 };
    const g = gb;
    const { M, box, hw, hd } = buildHomePart1(w, d, g);
    const L = homeLayout(hw, hd);
    const W = (x1, z1, x2, z2) => COL.addSeg(r.x0 + x1, r.z0 + z1, r.x0 + x2, r.z0 + z2);
    // the partition (z = zp) with the two doorways, and the wall between the bedroom and the bathroom (x = xs)
    const wallCol = 0xe9dcc2;
    for (const [a, b] of [
      [-hw, L.bd0],
      [L.bd1, L.bt0],
      [L.bt1, hw]
    ]) {
      box(b - a, 3.0, 0.12, wallCol, (a + b) / 2, 1.6, L.zp);
      W(a, L.zp, b, L.zp);
    }
    for (const [a, b] of [
      [L.bd0, L.bd1],
      [L.bt0, L.bt1]
    ])
      box(b - a, 0.9, 0.12, wallCol, (a + b) / 2, 2.65, L.zp); // (over the doorways)
    box(0.12, 3.0, hd - L.zp, wallCol, L.xs, 1.6, (L.zp + hd) / 2);
    W(L.xs, L.zp, L.xs, hd);
    // living room: the TV against the partition, the sofa and the armchair facing it, the rug, the dining table
    const { scr, con, led } = buildHomePart2(box, L.tvX, L.tvZ, g, r, M, hw, hd);
    // the kitchen along the right wall: worktop with the hob and the sink, the fridge at the end
    const kx = hw - 0.45,
      k0 = -hd + 1.0,
      k1 = L.zp - 1.05;
    box(0.8, 0.95, k1 - k0, 0xd8d2c6, kx, 0.55, (k0 + k1) / 2);
    box(0.82, 0.05, k1 - k0 + 0.02, 0x2a2a2a, kx, 1.05, (k0 + k1) / 2);
    box(0.5, 0.03, 0.5, 0x111111, kx, 1.09, L.cookZ); // the hob
    for (const dz of [-0.12, 0.12]) box(0.16, 0.02, 0.16, 0x7a1a10, kx, 1.11, L.cookZ + dz, { emissive: 0x3a0a05 });
    box(0.45, 0.05, 0.4, 0x9aa4ad, kx, 1.08, L.sinkZ, { metalness: 0.8, roughness: 0.3 }); // the sink
    box(0.05, 0.3, 0.05, 0xc0c0c0, kx + 0.3, 1.25, L.sinkZ, { metalness: 0.9, roughness: 0.2 });
    box(0.7, 1.85, 0.7, 0xeef1f3, kx - 0.05, 1.03, L.fridgeZ, { roughness: 0.4 }); // the fridge
    box(0.03, 0.5, 0.04, 0x8a9099, kx - 0.42, 1.35, L.fridgeZ + 0.22);
    W(kx - 0.45, -hd, kx - 0.45, L.zp - 0.1); // (from the front wall: you could get behind the worktop)
    // a standing lamp, a poster, a window on the front wall
    box(0.06, 1.6, 0.06, 0x2a2a2a, L.tvX - 1.9, 0.9, L.tvZ - 0.5);
    box(0.5, 0.35, 0.5, 0xfff0c0, L.tvX - 1.9, 1.8, L.tvZ - 0.5, { emissive: 0xffd28a, emissiveIntensity: 1.2 });
    COL.addCirc(r.x0 + L.tvX - 1.9, r.z0 + L.tvZ - 0.5, 0.3);
    const post = textPlane(P.id === 'herradores' ? '¡BENCOMO!' : 'GUANCHE GUARRIORS', 1.4, 0.5, '#6b2a10', '#f2c46a', 'bold 34px Arial');
    post.position.set(-hw + 0.05, 2.1, E ? -hd + 2.2 : -hd + 3.2);
    post.rotation.y = Math.PI / 2;
    g.add(post);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(2.4, w * 0.22), 1.3), new THREE.MeshBasicMaterial({ color: 0x8ab8e0 }));
    win.position.set(-hw * 0.5, 1.9, -hd + 0.04);
    g.add(win);
    if (w >= 12 && !E) {
      const bz = L.zp - 1.0;
      box(0.4, 1.9, 1.4, 0x5a3a22, -hw + 0.25, 0.95, bz);
      for (let i = 0; i < 3; i++) box(0.35, 0.04, 1.2, 0x3a2a1e, -hw + 0.25, 0.5 + i * 0.55, bz);
      W(-hw + 0.45, bz - 0.7, -hw + 0.45, bz + 0.7);
    } // a bookcase in the bigger homes
    // the bedroom: the bed against the back wall, two bedside tables, the wardrobe, a lamp and a rug
    const bx = L.bedX,
      bz = hd - 1.15;
    box(1.6, 0.45, 2.2, 0x5a3a22, bx, 0.33, bz);
    box(1.5, 0.15, 2.1, 0xf4efe6, bx, 0.62, bz);
    box(1.5, 0.18, 1.3, 0x3a6ab0, bx, 0.72, bz - 0.35);
    box(1.0, 0.15, 0.4, 0xffffff, bx, 0.75, bz + 0.8);
    box(1.6, 0.9, 0.1, 0x4a2c18, bx, 0.75, hd - 0.08); // the headboard
    for (const sx of [-1.15, 1.15]) {
      box(0.5, 0.5, 0.45, 0x6b4226, bx + sx, 0.38, hd - 0.3);
      box(0.22, 0.3, 0.22, 0xfff0c0, bx + sx, 0.78, hd - 0.3, { emissive: 0xffd28a, emissiveIntensity: 0.8 });
    }
    W(bx - 1.45, bz - 1.15, bx + 1.45, bz - 1.15);
    W(bx - 1.45, bz - 1.15, bx - 1.45, hd);
    W(bx + 1.45, bz - 1.15, bx + 1.45, hd);
    const wz = (L.zp + hd) / 2 + 0.2;
    box(0.6, 2.0, 1.5, 0x7a5232, -hw + 0.32, 1.1, wz); // the wardrobe
    box(0.02, 1.8, 0.02, 0x2a1a0e, -hw + 0.63, 1.1, wz);
    W(-hw + 0.65, wz - 0.75, -hw + 0.65, wz + 0.75);
    const rug2 = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.2), M(0x8a3a5a));
    rug2.rotation.x = -Math.PI / 2;
    rug2.position.set(bx, 0.15, bz - 1.7);
    g.add(rug2);
    // the bathroom: tiles, the shower, the toilet and the washbasin with its mirror
    const tiles = new THREE.Mesh(new THREE.PlaneGeometry(hw - L.xs - 0.06, hd - L.zp - 0.06), M(0xcfe3ea, { roughness: 0.3 }));
    tiles.rotation.x = -Math.PI / 2;
    tiles.position.set((L.xs + hw) / 2, 0.145, (L.zp + hd) / 2);
    g.add(tiles);
    const sh = L.shower;
    box(1.15, 0.1, 1.15, 0xffffff, sh.x, 0.18, sh.z);
    box(0.04, 2.1, 1.15, 0xbfe6f2, sh.x - 0.58, 1.2, sh.z, { transparent: true, opacity: 0.35, roughness: 0.1 });
    box(0.06, 0.06, 0.25, 0xc0c0c0, hw - 0.1, 2.15, sh.z, { metalness: 0.9, roughness: 0.2 });
    W(sh.x - 0.6, sh.z - 0.58, sh.x - 0.6, sh.z + 0.58);
    const tl = L.toilet;
    box(0.4, 0.42, 0.55, 0xffffff, tl.x, 0.34, tl.z);
    box(0.42, 0.5, 0.18, 0xffffff, tl.x, 0.62, tl.z + 0.32);
    COL.addCirc(r.x0 + tl.x, r.z0 + tl.z, 0.35);
    const sk = L.sink;
    box(0.55, 0.15, 0.4, 0xffffff, sk.x, 0.85, sk.z);
    box(0.12, 0.75, 0.12, 0xffffff, sk.x, 0.45, sk.z + 0.05);
    box(0.5, 0.6, 0.02, 0xbfd8e6, sk.x, 1.6, hd - 0.05, { metalness: 0.9, roughness: 0.05 }); // the mirror
    COL.addCirc(r.x0 + sk.x, r.z0 + sk.z, 0.3);
    const md = { x: 0, z: -hd + 0.05, rot: 0, h: 0, ix: 0.8, iz: -hd + 1.4 };
    const ex = exitDoor(r, md.x, md.z, md.rot);
    const def = {
      id: 'casa_' + P.id,
      name: P.name,
      door,
      spawn: { x: r.x0 + md.ix, z: r.z0 + md.iz, h: md.h },
      exit: ex,
      ceil: r.y0 + 3.0,
      floor: r.y0 + 0.13,
      home: P.id,
      noLabel: true,
      locked: () => !has(P.id)
    };
    addInterior(def);
    // the things you can use (E): where you stand to use them, and how near
    const at = (x, z) => ({ x: r.x0 + x, z: r.z0 + z });
    const spots = [
      ['tv', at(L.tvX, L.tvZ - 1.2), 1.3],
      ['bed', at(bx + 1.2, bz - 1.65), 1.2],
      ['sofa', at(L.tvX, L.sofaZ - 0.9), 1.0],
      ['fridge', at(kx - 0.9, L.fridgeZ), 0.9],
      ['cook', at(kx - 0.9, L.cookZ), 0.8],
      ['shower', at(sh.x - 1.0, sh.z), 0.8],
      ['toilet', at(tl.x - 0.8, tl.z), 0.8],
      ['wash', at(sk.x, sk.z - 0.75), 0.7]
    ];
    if (E) homeExtra(P, R0, r, hw, hd, L, M, spots);
    HOMES[P.id] = { def, P, door, spots, tv: spots[0][1], bed: spots[1][1], con, led, scr };
  }
  /** v1.4.80: the wall between the home and its extra, with a doorway in the living room, and what the extra has: a patio
   *  (terracotta floor, plants, a lemon tree, a bench, the sky through a skylight) or a terrace with a pool and a jacuzzi */
  function homeExtra(P, R0, r, hw, hd, L, M, spots) {
    const E = P.extraW,
      g = R0.g,
      xw = -P.w / 2 + E, // the dividing wall (in the room's own coords)
      cx = -P.w / 2 + E / 2;
    const box = (W, H, D, col, x, y, z, o) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), M(col, o));
      m.position.set(x, y, z);
      g.add(m);
      return m;
    };
    const Wc = (x1, z1, x2, z2) => COL.addSeg(R0.x0 + x1, R0.z0 + z1, R0.x0 + x2, R0.z0 + z2);
    const at = (x, z) => ({ x: R0.x0 + x, z: R0.z0 + z });
    const d0 = L.zp - 1.7,
      d1 = L.zp - 0.6; // the doorway (1,1 m), in the living room, clear of the dining table and the poster
    box(0.12, 3.0, d0 + hd, 0xe9dcc2, xw, 1.6, (-hd + d0) / 2);
    box(0.12, 3.0, hd - d1, 0xe9dcc2, xw, 1.6, (d1 + hd) / 2);
    box(0.12, 0.9, d1 - d0, 0xe9dcc2, xw, 2.65, (d0 + d1) / 2);
    Wc(xw, -hd, xw, d0);
    Wc(xw, d1, xw, hd);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(E - 0.1, P.d - 0.1), M(P.extra === 'patio' ? 0xb8643c : 0xe8e2d4, { roughness: 0.6 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 0.145, 0);
    g.add(floor);
    // the sky over it (the ceiling of the room is closed: a light opening painted on it)
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(E - 0.8, P.d - 1.2), new THREE.MeshBasicMaterial({ color: 0xa8d4f2 }));
    sky.rotation.x = Math.PI / 2;
    sky.position.set(cx, 3.28, 0);
    g.add(sky);
    if (P.extra === 'patio') {
      // a lemon tree in the middle, pots along the walls, a bench
      box(0.25, 2.0, 0.25, 0x6b4a2a, cx, 1.1, 0.5);
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.0, 1), M(0x3f7a2c, { flatShading: true }));
      crown.position.set(cx, 2.5, 0.5);
      g.add(crown);
      for (const [lx, lz] of [
        [0.2, 0.3],
        [-0.3, -0.2],
        [0.35, -0.35]
      ])
        box(0.12, 0.12, 0.12, 0xf2d43a, cx + lx, 2.3 + lz * 0.5, 0.5 + lz);
      COL.addCirc(R0.x0 + cx, R0.z0 + 0.5, 0.45);
      for (const z of [-hd + 0.6, -hd + 2.2, hd - 0.6, hd - 2.2]) {
        box(0.5, 0.45, 0.5, 0xa0522d, -P.w / 2 + 0.4, 0.37, z);
        const pl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 0), M(0x4f8a32, { flatShading: true }));
        pl.position.set(-P.w / 2 + 0.4, 0.85, z);
        g.add(pl);
        COL.addCirc(R0.x0 - P.w / 2 + 0.4, R0.z0 + z, 0.35);
      }
      box(1.6, 0.45, 0.5, 0x8a5a32, cx + 0.6, 0.38, hd - 0.4);
      box(1.6, 0.4, 0.08, 0x8a5a32, cx + 0.6, 0.75, hd - 0.12);
      Wc(cx - 0.25, hd - 0.7, cx + 1.45, hd - 0.7);
      spots.push(['patio', at(cx + 0.6, hd - 1.3), 0.9]);
    } else {
      // the pool: a raised basin with its water, and the round jacuzzi with bubbles
      const px = cx,
        pz = -hd + 2.6,
        pw = E - 1.6,
        pd = 3.6;
      box(pw + 0.3, 0.6, pd + 0.3, 0xf4f1ea, px, 0.43, pz);
      const water = new THREE.Mesh(
        new THREE.PlaneGeometry(pw, pd),
        new THREE.MeshStandardMaterial({ color: 0x2aa7d8, roughness: 0.05, metalness: 0.1, emissive: 0x0a3a55, emissiveIntensity: 0.4 })
      );
      water.rotation.x = -Math.PI / 2;
      water.position.set(px, 0.74, pz);
      g.add(water);
      Wc(px - pw / 2 - 0.15, pz - pd / 2 - 0.15, px + pw / 2 + 0.15, pz - pd / 2 - 0.15);
      Wc(px - pw / 2 - 0.15, pz + pd / 2 + 0.15, px + pw / 2 + 0.15, pz + pd / 2 + 0.15);
      Wc(px - pw / 2 - 0.15, pz - pd / 2 - 0.15, px - pw / 2 - 0.15, pz + pd / 2 + 0.15);
      Wc(px + pw / 2 + 0.15, pz - pd / 2 - 0.15, px + pw / 2 + 0.15, pz + pd / 2 + 0.15);
      const jx = cx - 0.8,
        jz = hd - 1.6;
      const tub = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.7, 20), M(0xf4f1ea));
      tub.position.set(jx, 0.48, jz);
      g.add(tub);
      const jw = new THREE.Mesh(
        new THREE.CircleGeometry(0.9, 20),
        new THREE.MeshStandardMaterial({ color: 0x6fd0ee, roughness: 0.1, emissive: 0x1a6a8a, emissiveIntensity: 0.5 })
      );
      jw.rotation.x = -Math.PI / 2;
      jw.position.set(jx, 0.84, jz);
      g.add(jw);
      for (let i = 0; i < 9; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 4), M(0xffffff, { roughness: 0.2 }));
        const a = i * 2.4;
        b.position.set(jx + Math.cos(a) * 0.55 * ((i % 3) / 3 + 0.3), 0.86, jz + Math.sin(a) * 0.55 * ((i % 3) / 3 + 0.3));
        g.add(b);
      }
      COL.addCirc(R0.x0 + jx, R0.z0 + jz, 1.1);
      // two sun loungers
      // (on the far side from the doorway)
      for (const lz of [0.75, 1.95]) {
        box(1.8, 0.3, 0.7, 0xf2f2f2, cx - 2.4, 0.3, lz);
        COL.addCirc(R0.x0 + cx - 2.4, R0.z0 + lz, 0.5);
      }
      spots.push(['pool', at(px, pz + pd / 2 + 0.85), 0.9], ['jacuzzi', at(jx + 1.75, jz), 0.8]);
    }
  }
  /** v1.4.77: where everything goes in a home of half-width hw and half-depth hd (local coords, the door at z = −hd) */
  function homeLayout(hw, hd) {
    const zp = hd - 3.6, // the partition: bedroom and bathroom behind it (3,6 m: a 1,3 m passage in front of the bed)
      xs = hw - 4.0, // the wall between them: a 4 m bathroom on the right
      tvX = -1.0,
      tvZ = zp - 0.45;
    return {
      zp,
      xs,
      tvX,
      tvZ,
      sofaZ: tvZ - 2.6,
      bd0: -hw + 0.9, // the bedroom doorway (1 m)
      bd1: -hw + 1.9,
      bt0: xs + 1.1, // the bathroom doorway
      bt1: xs + 2.1,
      bedX: (-hw + xs) / 2 + 0.4,
      fridgeZ: zp - 0.55,
      cookZ: -hd + 1.6,
      sinkZ: -hd + 2.6,
      shower: { x: hw - 0.62, z: zp + 0.72 },
      toilet: { x: hw - 0.4, z: hd - 0.55 },
      sink: { x: xs + 0.55, z: hd - 0.3 }
    };
  }
  /** (v1.1.7, code quality) part of buildHome: v0.83.2 (Jonay): you come into the living-dining room: the sofa and an armchair facing the TV, the dining table */
  function buildHomePart2(box, tvX, tvZ, g, r, M, hw, hd) {
    const tv = box(1.8, 1.05, 0.12, 0x111111, tvX, 1.25, tvZ + 0.05);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.9), new THREE.MeshBasicMaterial({ color: 0x1a2a3a }));
    scr.position.set(tvX, 1.25, tvZ - 0.02);
    scr.rotation.y = Math.PI;
    g.add(scr);
    void tv;
    const con = box(0.5, 0.1, 0.35, 0x2a2a30, tvX + 0.5, 0.66, tvZ - 0.05);
    const led = box(0.05, 0.03, 0.02, 0xff3a1a, tvX + 0.65, 0.68, tvZ - 0.23, { emissive: 0xff3a1a, emissiveIntensity: 1.5 });
    // v0.83.2 (Jonay): you come into the living-dining room: the sofa and an armchair facing the TV, the dining table
    const sofaZ = tvZ - 2.6;
    box(2.4, 0.45, 0.9, 0x8a2a2a, tvX, 0.35, sofaZ);
    box(2.4, 0.7, 0.25, 0x7a2222, tvX, 0.75, sofaZ - 0.4);
    for (const sx of [-1.25, 1.25]) box(0.25, 0.6, 0.9, 0x7a2222, tvX + sx, 0.5, sofaZ);
    {
      const ax = tvX + 2.1,
        az = sofaZ + 0.5;
      box(0.95, 0.45, 0.9, 0x2a5a8a, ax, 0.35, az);
      box(0.25, 0.75, 0.9, 0x234a72, ax + 0.4, 0.75, az);
      for (const sz of [-0.42, 0.42]) box(0.95, 0.55, 0.15, 0x234a72, ax, 0.5, az + sz);
      COL.addCirc(r.x0 + ax, r.z0 + az, 0.55);
    } // the armchair
    {
      const tx = -hw + 1.5,
        tz = -hd + 1.7;
      box(1.3, 0.06, 0.9, 0x6b4226, tx, 0.78, tz);
      for (const [lx, lz] of [
        [-0.55, -0.35],
        [0.55, -0.35],
        [-0.55, 0.35],
        [0.55, 0.35]
      ])
        box(0.06, 0.75, 0.06, 0x4a2c18, tx + lx, 0.4, tz + lz);
      for (const sz of [-0.75, 0.75]) {
        box(0.45, 0.06, 0.45, 0x8a5a34, tx, 0.48, tz + sz);
        box(0.45, 0.5, 0.06, 0x8a5a34, tx, 0.75, tz + sz * 1.25);
      }
      box(0.3, 0.12, 0.3, 0xe8e2d0, tx, 0.87, tz);
      COL.addCirc(r.x0 + tx, r.z0 + tz, 0.9);
    } // the dining table, two chairs, a fruit bowl
    COL.addSeg(r.x0 + tvX - 1.3, r.z0 + sofaZ - 0.5, r.x0 + tvX + 1.3, r.z0 + sofaZ - 0.5);
    COL.addSeg(r.x0 + tvX - 1.3, r.z0 + sofaZ + 0.4, r.x0 + tvX + 1.3, r.z0 + sofaZ + 0.4);
    COL.addSeg(r.x0 + tvX - 1.1, r.z0 + tvZ - 0.3, r.x0 + tvX + 1.1, r.z0 + tvZ - 0.3);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.6), M(0x2a6a8a));
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(tvX, 0.15, (tvZ + sofaZ) / 2);
    g.add(rug);
    return { scr, con, led };
  }
  /** (v1.1.7, code quality) part of buildHome: the TV on the far wall (+z), the console under it, the sofa facing it, the rug */
  function buildHomePart1(w, d, g) {
    const M = (col, o = {}) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.7, ...o });
    const box = (W, H, D, col, x, y, z, o) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), M(col, o));
      m.position.set(x, y, z);
      g.add(m);
      return m;
    };
    const hw = w / 2,
      hd = d / 2;
    // the TV stand against the partition (homeLayout), the console under the TV
    const { tvX, tvZ } = homeLayout(hw, hd);
    box(2.2, 0.5, 0.6, 0x3a2a1e, tvX, 0.35, tvZ);
    return { M, box, hw, hd };
  }
  function build() {
    if (built) return;
    built = true;
    try {
      inmoDoor = facadeDoor(INMO.street, INMO.f, INMO.side);
      if (inmoDoor) {
        const s = textPlane('PISOS CHACHI · INMOBILIARIA', 4.2, 0.6, '#ffb300', '#1a1a1a', 'bold 30px Arial');
        const y = heightAt(inmoDoor.x, inmoDoor.z);
        s.position.set(inmoDoor.x + inmoDoor.nx * 0.15, y + 3.4, inmoDoor.z + inmoDoor.nz * 0.15);
        s.rotation.y = Math.atan2(inmoDoor.nx, inmoDoor.nz);
        scene.add(s);
      }
    } catch (e) {
      console.error('inmo', e);
    }
    for (const P of PISOS) {
      try {
        const d = facadeDoor(P.street, P.f, P.side);
        if (d) buildHome(P, { x: d.x, z: d.z, nx: d.nx, nz: d.nz });
        else console.warn('casa: sin edificio para', P.name);
      } catch (e) {
        console.error('casa', P.id, e);
      }
    }
    console.log('casas', Object.keys(HOMES).length, 'inmobiliaria', !!inmoDoor);
  }
  // ---------- the estate agency's phone call (after the arcades: you have money and something to play)
  let callT = 0;
  let bcI = null;
  function beacons(dt) {
    const on = !!(inmoDoor && data().intro && !PLAYER.interior);
    if (on && !bcI) bcI = BEACON.make(inmoDoor.x + inmoDoor.nx * 1.6, inmoDoor.z + inmoDoor.nz * 1.6, 2.4, 7, 0xffb300);
    if (!on && bcI) {
      BEACON.free(bcI);
      bcI = null;
    }
    if (bcI) BEACON.anim(bcI, dt);
  } // v0.83.1: the agency's door, like El Blanco's
  function update(dt) {
    beacons(dt);
    const c = data(); // the days go by (the rent)
    if (typeof GAME.tod === 'number') {
      if (c.lastTod !== undefined && GAME.tod < c.lastTod - 12) {
        c.day++;
        if (c.rent && c.rent.until === c.day)
          HUD.toast('Se te ha acabado el alquiler de ' + nameOf(c.rent.id) + ': renuévalo en Pisos Chachi', COL_INMO, 6);
      }
      c.lastTod = GAME.tod;
    }
    for (const id in HOMES) {
      const H = HOMES[id];
      const on = !!ARCADE.data().console;
      H.con.visible = on;
      H.led.visible = on;
    }
    if (
      c.intro ||
      !G().defenders ||
      !ARCADE.data().invited ||
      GAME.state !== 'play' ||
      MISSIONS.active ||
      (DLG && DLG.open) ||
      (window.__TALK && window.__TALK.cur) ||
      !inmoDoor
    ) {
      callT = 0;
      return;
    }
    callT += dt;
    if (callT < 70) return;
    callT = -1e9;
    const PC = 'Pisos Chachi (por el móvil)';
    MISSIONS.kit.talk(
      [
        [
          PC,
          '¡Hola, hola! ¿Hablo con el famoso Chopa de los Defensores de La Laguna? Le llamo de <b>Inmobiliaria Pisos Chachi</b>. ¿Sigue durmiendo en el sofá de su madre?'
        ],
        [
          PC,
          'Tenemos el <b>pisito de Herradores</b>, al ladito del Pasaje Teide, en alquiler por semanas. Y para los que van sobrados: pisos en San Agustín, en Viana y un ático en el Adelantado. ¡Caros, pero chachis!'
        ],
        [MISSIONS.kit.CH, '¿Y tiene tele? Que me quiero comprar la consola de la juguetería.'],
        [PC, '¡Tele tienen todos! Pásese por la oficina, en la ' + INMO.street + '. Está en el mapa.']
      ],
      () => {
        c.intro = true;
        HUD.toast('Pisos Chachi: la inmobiliaria está en el mapa (la casita naranja) · lo tienes en el diario (J)', COL_INMO, 6);
      },
      'La inmobiliaria'
    );
  }
  const nameOf = (id) => (PISOS.find((p) => p.id === id) || {}).name || id;
  // ---------- E near the estate agency, inside your home (the TV, the bed)
  function nearInmo() {
    if (!inmoDoor || !data().intro || PLAYER.car || PLAYER.interior) return false;
    return hyp(PLAYER.x - inmoDoor.x, PLAYER.z - inmoDoor.z) < 3.4;
  }
  function homeHere() {
    const it = PLAYER.interior;
    return it && it.home ? HOMES[it.home] : null;
  }
  function prompt() {
    const K = CONTROLS.kbd('use');
    if (nearInmo()) return `${K} Entrar: ${INMO.name} (pisos en alquiler y en venta)`;
    const H = homeHere();
    if (!H) return '';
    const w = which(H);
    if (w === 'tv')
      return ARCADE.data().console ? `${K} Encender la consola GOFIO-8` : `${K} La tele · sin consola (la GOFIO-8 se vende en las jugueterías)`;
    if (w === 'bed') return `${K} Dormir hasta mañana y guardar la partida`;
    const f = data().food;
    if (w === 'fridge') return f > 0 ? `${K} Comer algo de la nevera (quedan ${f})` : `${K} La nevera (vacía: compra en el súper)`;
    if (w === 'cook') return f > 0 ? `${K} Cocinar algo rico (quedan ${f} en la nevera)` : `${K} Cocinar (la nevera está vacía)`;
    return ACTS[w] ? `${K} ${ACTS[w][0]}` : '';
  }
  // v1.4.77 (Jonay, 3-nov: «que permita sentarte, dormir, usar el baño, lavarte, ducharte, hacer caca/pipí, cocinar…»):
  // [prompt, what it says after the fade, health, game hours]
  const ACTS = {
    sofa: ['Tirarte un rato en el sofá', 'Te echas una siestita en el sofá con el telediario de fondo.', 15, 1],
    shower: ['Darte una ducha', 'Ducha de agua fría a lo bestia: ¡como nuevo, mi niño!', 10, 0.25],
    toilet: ['Ir al baño', 'Un rato en el trono leyendo el periódico de la semana pasada. Ahora sí.', 5, 0.25],
    wash: ['Lavarte la cara', 'Te lavas la cara y te miras al espejo: el más guapo de Aguere.', 2, 0.05],
    // v1.4.80: the patio and the terrace of the dearer homes
    patio: ['Tomar el fresco en el patio', 'Un ratito al fresco bajo el limonero, oyendo a los vecinos discutir.', 8, 0.5],
    pool: ['Darte un chapuzón en la piscina', '¡Al agua! Diez largos y una bomba que salpica hasta el Ayuntamiento.', 20, 0.5],
    jacuzzi: ['Meterte en el jacuzzi', 'Burbujas, vistas a la plaza y relax: ni el Mencey vivía así.', 30, 1]
  };
  // the nearest thing you can use, standing at its spot
  function which(H) {
    let best = null,
      bd = 1e9;
    for (const [k, p, rad] of H.spots) {
      const d = hyp(PLAYER.x - p.x, PLAYER.z - p.z);
      if (d < rad + 0.5 && d < bd) {
        bd = d;
        best = k;
      }
    }
    return best;
  }
  /** fade to black, the time goes by, a line; then the health it gives */
  function act(text, health, hours) {
    $('fade').style.opacity = 1;
    setTimeout(() => {
      if (hours) {
        GAME.tod = (GAME.tod + hours) % 24;
        try {
          updateSun();
          updateEnvironment(true);
        } catch (e) {}
      }
      const before = PLAYER.health;
      PLAYER.health = Math.min(100, PLAYER.health + health);
      $('fade').style.opacity = 0;
      const plus = Math.round(PLAYER.health - before);
      HUD.toast(text + (plus > 0 ? `  +${plus} salud` : ''), COL_HOME, 4);
    }, 600);
  }
  /** (12b_food.js) meals bought at a supermarket go to the fridge at home */
  function addFood(n) {
    data().food += n;
  }
  function use() {
    if (nearInmo()) {
      openInmo();
      return true;
    }
    const H = homeHere();
    if (!H) return false;
    const w = which(H);
    if (w === 'tv') {
      if (!ARCADE.data().console) {
        HUD.toast('La tele sin consola es muy aburrida: la GOFIO-8 se vende en las jugueterías', '#9fd7ff', 4);
        return true;
      }
      consola();
      return true;
    }
    if (w === 'bed') {
      sleep();
      return true;
    }
    const c = data();
    if (w === 'fridge' || w === 'cook') {
      if (c.food <= 0) {
        HUD.toast('La nevera está vacía: compra comida para casa en cualquier súper', '#9fd7ff', 4);
        return true;
      }
      c.food--;
      if (w === 'fridge') act('Te haces un bocata con lo que hay en la nevera.', 35, 0.25);
      else act('Te cocinas unas papas con huevo y mojo de los que quitan el sentío.', 60, 0.75);
      return true;
    }
    const A = ACTS[w];
    if (A) {
      act(A[1], A[2], A[3]);
      return true;
    }
    return false;
  }
  function sleep() {
    $('fade').style.opacity = 1;
    setTimeout(() => {
      const c = data();
      if (GAME.tod > 8) {
        c.day++;
      }
      GAME.tod = 8;
      c.lastTod = 8;
      try {
        updateSun();
        updateEnvironment(true);
      } catch (e) {}
      PLAYER.health = 100;
      try {
        SAVE.save('auto', 'En casa: ' + homeHere().P.name);
      } catch (e) {}
      $('fade').style.opacity = 0;
      HUD.toast('Has dormido como un mencey. Partida guardada.', COL_HOME, 4);
    }, 700);
  }
  function consola() {
    const a = ARCADE.data(),
      games = a.bought.filter((id) => ARCADE.GAMES[id]);
    if (!games.length) {
      HUD.toast('La GOFIO-8 sin cartuchos no hace nada: los juegos se venden en las jugueterías', '#9fd7ff', 4);
      return;
    }
    ARCADE.open({ console: games, where: 'TU CASA' }, () => HUD.toast('Apagas la GOFIO-8', '#9fd7ff', 2));
  }
  // ---------- the estate agency
  function openInmo() {
    const c = data();
    const list = PISOS.filter((P) => HOMES[P.id]);
    const lab = (P) => {
      if (c.owned.includes(P.id)) return `${P.name} · <b style="color:#7fe08a">es tuyo</b>`;
      if (P.rent)
        return `${P.name} · alquiler <b>${eur(P.rent)}</b> a la semana${c.rent && c.rent.id === P.id && c.rent.until > c.day ? ` · <span style="color:#7fe08a">alquilado ${c.rent.until - c.day} días más</span>` : ''}`;
      return `${P.name} · <b>${eur(P.price)}</b>`;
    };
    DLG.show(
      INMO.name,
      'Inmobiliaria',
      `«¡Pisos Chachi, los más chachis de Aguere!» Tienes <b>${eur(PLAYER.money)}</b>.`,
      '¿Qué piso le enseño?',
      [...list.map(lab), 'Nada, solo miraba'],
      (i) => {
        const P = list[i];
        if (!P) {
          DLG.hide();
          return;
        }
        if (c.owned.includes(P.id)) {
          DLG.hide();
          gps(P);
          return;
        }
        ficha(P);
      }
    );
  }
  function ficha(P) {
    const c = data(),
      cost = P.rent || P.price,
      rentMine = P.rent && c.rent && c.rent.id === P.id && c.rent.until > c.day;
    DLG.show(
      INMO.name,
      P.name,
      `${P.sub}<br><br>${P.rent ? `Alquiler: <b>${eur(P.rent)}</b> por ${WEEK} días del juego.` : `Precio: <b>${eur(P.price)}</b>. Es tuyo para siempre.`} Tienes <b>${eur(PLAYER.money)}</b>.`,
      '',
      [
        P.rent ? (rentMine ? `Pagar otra semana (${eur(P.rent)})` : `Alquilarlo (${eur(P.rent)} la semana)`) : `Comprarlo (${eur(P.price)})`,
        'Ver dónde está (GPS)',
        'Volver'
      ],
      (i) => {
        if (i === 2) {
          openInmo();
          return;
        }
        if (i === 1) {
          DLG.hide();
          gps(P);
          return;
        }
        if (PLAYER.money < cost) {
          AUDIO.fail();
          DLG.show(
            INMO.name,
            'No te llega',
            `Mi niño, esto cuesta <b>${eur(cost)}</b> y tienes <b>${eur(PLAYER.money)}</b>. ¡Vuelva cuando lo tenga, que aquí no se fía!`,
            '',
            ['Vale'],
            () => DLG.hide()
          );
          return;
        }
        PLAYER.money -= cost;
        AUDIO.cash && AUDIO.cash();
        if (P.rent) c.rent = { id: P.id, until: (rentMine ? c.rent.until : c.day) + WEEK };
        else c.owned.push(P.id);
        DLG.hide();
        HUD.big(P.rent ? '¡PISO ALQUILADO!' : '¡CASA NUEVA!', COL_HOME, 3.5);
        HUD.toast(`${P.name}: ya puedes entrar (en el mapa, con tu cara). Dentro: la cama y la tele.`, COL_HOME, 6);
        gps(P);
        SAVE && SAVE.auto && SAVE.auto('Casa nueva');
      }
    );
  }
  function gps(P) {
    const H = HOMES[P.id];
    if (!H) return;
    setWaypoint(H.door.x, H.door.z);
    HUD.toast('Ruta marcada: ' + P.name, '#e040fb', 3);
  }
  // ---------- map markers: the agency (once it has phoned you), your homes
  function blips() {
    const b = [];
    if (inmoDoor && data().intro) b.push([inmoDoor.x, inmoDoor.z, COL_INMO, 'house']);
    for (const id in HOMES) if (has(id)) b.push([HOMES[id].door.x, HOMES[id].door.z, COL_HOME, 'chopa']);
    return b;
  } // v0.83.2: icons (a little house; El Chopa's face)
  function homesOwned() {
    return PISOS.filter((P) => HOMES[P.id] && has(P.id)).map((P) => ({ name: P.name, x: HOMES[P.id].door.x, z: HOMES[P.id].door.z }));
  }
  return {
    build,
    update,
    prompt,
    use,
    blips,
    data,
    PISOS,
    HOMES,
    homesOwned,
    has,
    ownsAny,
    addFood,
    which: () => (homeHere() ? which(homeHere()) : null),
    nameOf,
    get inmo() {
      return inmoDoor;
    },
    INMO,
    WEEK,
    _open: openInmo
  };
})();
