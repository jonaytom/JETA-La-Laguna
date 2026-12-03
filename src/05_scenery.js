// ============ landmarks, vegetation, street furniture, sky ============
const stoneTex = (() => {
  const c = mkCanvas(256, 256),
    x = c.getContext('2d');
  x.fillStyle = '#6f6a62';
  x.fillRect(0, 0, 256, 256);
  const r = mulberry(55);
  for (let yy = 0; yy < 8; yy++) {
    let xx = -(yy % 2) * 20;
    while (xx < 256) {
      const w = 34 + r() * 26,
        g = 120 + r() * 50;
      x.fillStyle = `rgb(${g},${g - 6},${g - 16})`;
      x.fillRect(xx + 2, yy * 32 + 2, w - 3, 29);
      xx += w;
    }
  }
  speckle(x, 256, 256, 900, ['rgba(40,40,40,.25)', 'rgba(220,220,210,.2)'], 1, 3, 57);
  const t = canvasTex(c);
  t.repeat.set(2, 7);
  return t;
})();
const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.92 });
{
  const q = stoneTex.clone();
  q.repeat.set(1, 1);
  q.needsUpdate = true;
  MAT.stone.map = q;
  MAT.stone.color.set(0xffffff);
}
const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: 0.85 });
const darkMat = new THREE.MeshStandardMaterial({ color: 0x1c1b1a, roughness: 0.9 });
const tileMat = MAT.roofTile;
function findBuilding(sub) {
  return BUILD.find((b) => b.name && b.name.includes(sub));
}
function mainAxis(pts) {
  let best = 0,
    ang = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i],
      q = pts[(i + 1) % pts.length];
    const L = hyp(q[0] - p[0], q[1] - p[1]);
    if (L > best) {
      best = L;
      ang = Math.atan2(q[0] - p[0], q[1] - p[1]);
    }
  }
  return ang;
}
function tower(x, z, base, w, h, capStyle = 'pyramid') {
  const g = new THREE.Group();
  const y0 = heightAt(x, z) - 0.5;
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), stoneMat);
  shaft.position.y = h / 2;
  g.add(shaft);
  // belfry openings (dark arches) on each face
  for (let s = 0; s < 4; s++) {
    const a = (s * Math.PI) / 2;
    const op = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.38, h * 0.14), darkMat);
    op.position.set(Math.sin(a) * (w / 2 + 0.02), h * 0.86, Math.cos(a) * (w / 2 + 0.02));
    op.rotation.y = a;
    g.add(op);
    const clock = new THREE.Mesh(new THREE.CircleGeometry(w * 0.13, 20), whiteMat);
    clock.position.set(Math.sin(a) * (w / 2 + 0.03), h * 0.7, Math.cos(a) * (w / 2 + 0.03));
    clock.rotation.y = a;
    if (capStyle === 'pyramid') g.add(clock);
  }
  const corn = new THREE.Mesh(new THREE.BoxGeometry(w * 1.12, 0.6, w * 1.12), stoneMat);
  corn.position.y = h;
  g.add(corn);
  if (capStyle === 'pyramid') {
    const cap = new THREE.Mesh(new THREE.ConeGeometry(w * 0.72, w * 0.9, 4), tileMat);
    cap.position.y = h + 0.3 + w * 0.45;
    cap.rotation.y = Math.PI / 4;
    g.add(cap);
  } else {
    const d = new THREE.Mesh(new THREE.SphereGeometry(w * 0.45, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), stoneMat);
    d.position.y = h + 0.3;
    g.add(d);
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.4, 2.2, 8), stoneMat);
    c.position.y = h + 0.3 + w * 0.45 + 1;
    g.add(c);
  }
  g.position.set(x, y0, z);
  g.rotation.y = base;
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  scene.add(g);
  COL.addCirc(x, z, w * 0.62);
  return g;
}
function buildLandmarks() {
  buildChurches();
  try {
    buildLandmarkDeco();
  } catch (e) {
    console.error('landmarks', e);
  }
  try {
    buildCustomHouses();
  } catch (e) {
    console.error('casas', e);
  }
  try {
    buildInicioDetails();
  } catch (e) {
    console.error('inicio', e);
  }
  try {
    buildAirport();
  } catch (e) {
    console.error('aeropuerto', e);
  }
  try {
    buildPabellon();
  } catch (e) {
    console.error('pabellon', e);
  }
  try {
    buildPasarela();
  } catch (e) {
    console.error('pasarela', e);
  }
  if (INTER_B)
    try {
      buildIntercambiador(INTER_B);
    } catch (e) {
      console.error('inter', e);
    }
  // (the Plaza del Adelantado and the other squares and parks are built in 05n_plazas.js)
}
const PLAZA = { x: 132, z: -56 };
const DRIVABLE = (r) => r[0] <= 12 && !(((r[3] >> 3) & 3) === 2);
function overTunnel(x, z) {
  const g = heightAt(x, z);
  return !!(lowAt(x, z, g - 2.5) || lowAt(x, z, g - 5) || lowAt(x, z, g - 7.5));
}
function onCarriageway(x, z, margin = 0.4) {
  const rd = ROADSEG.nearest(x, z, DRIVABLE);
  return !!rd && rd.d < DATA.R[rd.ri][2] / 2 + margin;
}
function onAnyPaved(x, z, margin = 0.2) {
  const rd = ROADSEG.nearest(x, z, (r) => DRIVABLE(r) || RTN[r[0]] === 'pedestrian');
  return !!rd && rd.d < DATA.R[rd.ri][2] / 2 + margin;
}

// ---------- trees
const TREES = []; // x,z,type(0 laurel,1 palm,2 pine,3 generic),scale
function pip(x, z, c) {
  let ins = false;
  for (let i = 0, j = c.length - 2; i < c.length; j = i, i += 2) {
    const xi = c[i],
      zi = c[i + 1],
      xj = c[j],
      zj = c[j + 1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) ins = !ins;
  }
  return ins;
}
function scatterTrees() {
  scatterTreesPart1();
  // street trees along wider avenues
  DATA.R.forEach((rd) => {
    const t = RTN[rd[0]];
    if (!['primary', 'secondary', 'tertiary'].includes(t) || Math.random() < 0.4) return;
    const c = rd[4];
    const w = rd[2];
    for (let i = 0; i < c.length - 2; i += 2) {
      const x1 = c[i],
        z1 = c[i + 1],
        x2 = c[i + 2],
        z2 = c[i + 3],
        L = hyp(x2 - x1, z2 - z1);
      const nx = -(z2 - z1) / L,
        nz = (x2 - x1) / L;
      for (let s = 6; s < L - 6; s += 14)
        for (const side of [-1, 1]) {
          const off = w / 2 + 1.4;
          const x = x1 + ((x2 - x1) * s) / L + nx * off * side,
            z = z1 + ((z2 - z1) * s) / L + nz * off * side;
          if (COL.nearSeg(x, z, 1.6)) continue;
          if (Math.random() < 0.3) continue;
          TREES.push([x, z, Math.random() < 0.2 ? 1 : 3, rnd(0.6, 0.85), 1]);
        }
    }
  });
}
/** (v1.1.7, code quality) part of scatterTrees */
function scatterTreesPart1() {
  for (let i = 0; i < DATA.N.length; i += 2) {
    if (onCarriagewayEarly(DATA.N[i], DATA.N[i + 1], 0.6)) continue;
    /* v0.74: OSM trees standing in a street that is now driven (Calle Juan de Vera) */ TREES.push([
      DATA.N[i],
      DATA.N[i + 1],
      Math.random() < 0.15 ? 1 : 0,
      rnd(0.8, 1.2)
    ]);
  }
  const AT = DATA.AT;
  for (const a of DATA.A) {
    const k = AT[a[0]];
    const dens = {
      park: 1 / 180,
      garden: 1 / 260,
      forest: 1 / 70,
      scrub: 1 / 400,
      grass: 1 / 700,
      cemetery: 1 / 300,
      orchard: 1 / 90,
      square: 1 / 900
    }[k];
    if (!dens) continue;
    const c = a[2];
    let mnx = 1e9,
      mxx = -1e9,
      mnz = 1e9,
      mxz = -1e9;
    for (let i = 0; i < c.length; i += 2) {
      mnx = Math.min(mnx, c[i]);
      mxx = Math.max(mxx, c[i]);
      mnz = Math.min(mnz, c[i + 1]);
      mxz = Math.max(mxz, c[i + 1]);
    }
    const cnt = Math.min(400, Math.round((mxx - mnx) * (mxz - mnz) * dens * Q.trees));
    for (let i = 0; i < cnt; i++) {
      const x = rnd(mnx, mxx),
        z = rnd(mnz, mxz);
      if (!pip(x, z, c)) continue;
      if (COL.nearSeg(x, z, 2.5)) continue;
      const rd = ROADSEG.nearest(x, z);
      if (rd && rd.d < DATA.R[rd.ri][2] / 2 + 1) continue;
      const t =
        k === 'forest' || k === 'scrub' ? 2 : k === 'orchard' ? 3 : k === 'cemetery' ? 2 : Math.random() < 0.12 ? 1 : Math.random() < 0.5 ? 0 : 3;
      TREES.push([x, z, t, rnd(0.75, 1.3) * (k === 'orchard' ? 0.6 : 1)]);
    }
  }
}
const GREEN_AREAS = () =>
  DATA.A.filter((a) => ['park', 'garden', 'grass', 'forest', 'scrub', 'meadow', 'orchard', 'cemetery', 'pitch'].includes(DATA.AT[a[0]]));
let _greens = null;
function isGreen(x, z) {
  _greens = _greens || GREEN_AREAS();
  for (const a of _greens) {
    const c = a[2];
    let mnx = 1e9,
      mxx = -1e9;
    if (pip(x, z, c)) return true;
  }
  return false;
}
function jitterGeo(g, amt, seed) {
  const r = mulberry(seed);
  const p = g.attributes.position;
  const cache = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = p.getX(i).toFixed(3) + p.getY(i).toFixed(3) + p.getZ(i).toFixed(3);
    let d = cache.get(k);
    if (!d) {
      d = [(r() - 0.5) * amt, (r() - 0.5) * amt, (r() - 0.5) * amt];
      cache.set(k, d);
    }
    p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
  }
  g.computeVertexNormals();
  return g;
}
function mergeGeos(list) {
  // minimal merge of non-indexed geometries with position/normal
  let n = 0;
  const gs = list.map((g) => {
    g = g.index ? g.toNonIndexed() : g;
    n += g.attributes.position.count;
    return g;
  });
  const p = new Float32Array(n * 3),
    no = new Float32Array(n * 3);
  let o = 0;
  for (const g of gs) {
    p.set(g.attributes.position.array, o * 3);
    no.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
  }
  const r = new THREE.BufferGeometry();
  r.setAttribute('position', new THREE.BufferAttribute(p, 3));
  r.setAttribute('normal', new THREE.BufferAttribute(no, 3));
  return r;
}
// fuse the direct mesh children of a prop group into one mesh per material (fountains: ~10 draw calls -> 2-4).
// keep(m) -> true leaves that child alone (animated or transparent parts)
function fuseGroup(g, keep) {
  const by = new Map();
  g.updateMatrix();
  for (const m of [...g.children]) {
    if (!m.isMesh || (keep && keep(m))) continue;
    m.updateMatrix();
    const geo = m.geometry.clone().applyMatrix4(m.matrix);
    if (!geo.attributes.normal) geo.computeVertexNormals();
    let a = by.get(m.material);
    if (!a) by.set(m.material, (a = []));
    a.push(geo);
    m.geometry.dispose();
    g.remove(m);
  }
  for (const [mat, list] of by) {
    const geo = mergeGeos(list);
    for (const q of list) q.dispose();
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  }
  return g;
}
// is (x,z) within r metres of the tram track axis? (grid of 32 m cells built on first use)
let TRAMGRID = null;
function nearTram(x, z, r) {
  const T = DATA.T;
  if (T.length < 4) return false;
  const C = 32,
    key = (i, j) => i * 100003 + j;
  if (!TRAMGRID) {
    TRAMGRID = new Map();
    for (let i = 0; i < T.length - 2; i += 2) {
      const i0 = Math.floor((Math.min(T[i], T[i + 2]) - 12) / C),
        i1 = Math.floor((Math.max(T[i], T[i + 2]) + 12) / C),
        j0 = Math.floor((Math.min(T[i + 1], T[i + 3]) - 12) / C),
        j1 = Math.floor((Math.max(T[i + 1], T[i + 3]) + 12) / C);
      for (let a = i0; a <= i1; a++)
        for (let b = j0; b <= j1; b++) {
          const k = key(a, b);
          let l = TRAMGRID.get(k);
          if (!l) TRAMGRID.set(k, (l = []));
          l.push(i);
        }
    }
  }
  const l = TRAMGRID.get(key(Math.floor(x / C), Math.floor(z / C)));
  if (!l) return false;
  for (const i of l) {
    const ax = T[i],
      az = T[i + 1],
      dx = T[i + 2] - ax,
      dz = T[i + 3] - az,
      L2 = dx * dx + dz * dz || 1;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / L2, 0, 1);
    if (hyp(x - ax - dx * t, z - az - dz * t) < r) return true;
  }
  return false;
}
function buildTrees() {
  dropUnderDecks(TREES, (t) => 11 * (t[3] || 1), 'arboles');
  const { types, barkMat, leafMat, o, col } = buildTreesPart1();
  if (DATA.ARB) return buildTreesBlender(types, o, col); // v1.3.0: the trees made in Blender
  const defs = [
    {
      // laurel de Indias: big dense round crown
      trunk: (() => {
        const g = new THREE.CylinderGeometry(0.28, 0.45, 3.2, 7);
        g.translate(0, 1.6, 0);
        return g;
      })(),
      crown: (() => {
        const a = jitterGeo(new THREE.IcosahedronGeometry(3.6, 1), 0.9, 1);
        a.scale(1.15, 0.8, 1.15);
        a.translate(0, 5.4, 0);
        const b = jitterGeo(new THREE.IcosahedronGeometry(2.6, 1), 0.7, 2);
        b.translate(1.8, 4.6, 0.6);
        const c = jitterGeo(new THREE.IcosahedronGeometry(2.4, 1), 0.7, 3);
        c.translate(-1.6, 4.8, -0.8);
        return mergeGeos([a, b, c]);
      })(),
      lo: (() => {
        const g = new THREE.IcosahedronGeometry(3.9, 0);
        g.scale(1.35, 0.85, 1.25);
        g.translate(0, 5.2, 0);
        g.computeVertexNormals();
        return g;
      })(), // v0.77: 20 triangles instead of 240
      color: [0x2f5a26, 0x3b6a2c, 0x2a4f22]
    },
    {
      // canary palm
      trunk: (() => {
        const g = new THREE.CylinderGeometry(0.35, 0.5, 8, 8);
        g.translate(0, 4, 0);
        return g;
      })(),
      crown: (() => {
        const list = [];
        for (let i = 0; i < 14; i++) {
          const g = new THREE.PlaneGeometry(0.9, 4.2, 1, 3);
          g.translate(0, 2.1, 0);
          const pp = g.attributes.position;
          for (let k = 0; k < pp.count; k++) {
            const y = pp.getY(k);
            pp.setZ(k, -y * y * 0.07);
          }
          g.rotateX(-0.9 - Math.random() * 0.5);
          g.rotateY((i / 14) * Math.PI * 2);
          g.translate(0, 8, 0);
          g.computeVertexNormals();
          list.push(g);
        }
        return mergeGeos(list);
      })(),
      color: [0x5d7a2e, 0x6a8534]
    },
    {
      // canary pine
      trunk: (() => {
        const g = new THREE.CylinderGeometry(0.22, 0.4, 9, 6);
        g.translate(0, 4.5, 0);
        return g;
      })(),
      crown: (() => {
        const l = [];
        for (let i = 0; i < 4; i++) {
          const g = jitterGeo(new THREE.ConeGeometry(2.6 - i * 0.5, 3.2, 7, 1), 0.5, 10 + i);
          g.translate(0, 5.5 + i * 1.8, 0);
          l.push(g);
        }
        return mergeGeos(l);
      })(),
      color: [0x2d4a2a, 0x355534]
    },
    {
      // generic street tree
      trunk: (() => {
        const g = new THREE.CylinderGeometry(0.16, 0.24, 2.6, 6);
        g.translate(0, 1.3, 0);
        return g;
      })(),
      crown: (() => {
        const a = jitterGeo(new THREE.IcosahedronGeometry(2.2, 1), 0.6, 20);
        a.scale(1, 1.1, 1);
        a.translate(0, 4, 0);
        return a;
      })(),
      lo: (() => {
        const g = new THREE.IcosahedronGeometry(2.2, 0);
        g.scale(1, 1.1, 1);
        g.translate(0, 4, 0);
        g.computeVertexNormals();
        return g;
      })(),
      color: [0x4f7a32, 0x5d8a3a, 0x6f8f3a, 0x46702d]
    }
  ];
  buildTreesPart2(defs, types, barkMat, leafMat, o, col);
}
// v1.3.0 (Jonay: «tenemos Blender conectado… deberías ser capaz de hacer cosas mejor»): the trees are made in Blender
// (tools/blender/arboles_blender.py; the pine is Quaternius's «Pine», CC0) and come in DATA.ARB: per kind a trunk
// (smooth, shared vertices), a crown (loose triangles, shaded flat) and a far crown, all with their colours per vertex.
// Kinds: 0 laurel de Indias, 1 palmera canaria, 2 pino canario, 3 árbol de calle, 4–6 drago pequeño, mediano y grande.
const ARB_KINDS = ['laurel', 'palm', 'pine', 'gen', 'drago', 'dragom', 'dragol'];
function arbGeo(d) {
  const g = new THREE.BufferGeometry(),
    P = new Float32Array(d.p.length),
    C = new Float32Array(d.c.length);
  for (let i = 0; i < P.length; i++) P[i] = d.p[i] / 100;
  for (let i = 0; i < C.length; i++) C[i] = Math.pow(d.c[i] / 255, 2.2); // (the colours are picked as on screen, sRGB; the renderer wants them linear)
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  if (d.i) {
    const N = new Float32Array(d.n.length);
    for (let i = 0; i < N.length; i++) N[i] = d.n[i] / 100;
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    g.setIndex(d.i);
  } else g.computeVertexNormals(); // (loose triangles: one normal each)
  g.computeBoundingSphere();
  return g;
}
function buildTreesBlender(types, o, col) {
  // (for the tests: how many of each kind and where some dragos are)
  window.__arb = {
    n: types.map((l) => l.length),
    tris: {},
    dragos: []
      .concat(types[4], types[5], types[6])
      .slice(0, 12)
      .map((t) => [Math.round(t[0]), Math.round(t[1]), t[3]])
  };
  // v1.4.89: Codex's trees, three levels by distance (?arbolesviejos=1: the old ones, to compare)
  if (DATA.VEG && !/[?&]arbolesviejos=1/.test(location.search)) return buildTreesVeg(types, o, col);
  const bark = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }),
    leaf = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, flatShading: true, side: THREE.DoubleSide });
  ARB_KINDS.forEach((k, ti) => {
    const list = types[ti],
      A = DATA.ARB[k];
    if (!list || !list.length || !A) return;
    const trunk = arbGeo(A.trunk),
      crown = arbGeo(A.crown),
      lo = A.lo ? arbGeo(A.lo) : null;
    const tm = new THREE.InstancedMesh(trunk, bark, list.length),
      cm = new THREE.InstancedMesh(crown, leaf, list.length);
    const drago = ti >= 4;
    window.__arb.tris[k] = [A.trunk.tris, A.crown.tris, A.lo ? A.lo.tris : 0, list.length];
    list.forEach((t, i) => {
      o.position.set(t[0], heightAt(t[0], t[1]), t[1]);
      o.rotation.y = Math.random() * 6.28;
      o.scale.setScalar(t[3]);
      o.updateMatrix();
      tm.setMatrixAt(i, o.matrix);
      cm.setMatrixAt(i, o.matrix);
      col.setScalar(0.88 + Math.random() * 0.24); // (each tree a little lighter or darker; the colours come from Blender)
      cm.setColorAt(i, col);
      COL.addCirc(t[0], t[1], (ti === 3 ? 0.3 : drago ? [0.45, 0.65, 1.0][ti - 4] : ti === 1 ? 0.6 : 0.45) * t[3]);
    });
    [tm, cm].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      m.userData.tree = true;
      scene.add(m);
    });
    if (lo) cm.userData.lo = lo; // far crowns with few triangles (05w_optimiza.js)
    tm.userData.lo = arbTrunkLo(trunk); // and far trunks: a plain 5-sided post
  });
}
// v1.4.89 (Codex, «Vegetación aprobada y niveles de distancia»; Jonay: «hay versiones para usar según distancia para evitar
// caídas de fps, intenta que no afecte demasiado al rendimiento»): each kind in three levels, near, middle and far (three
// crossed cards of the far atlas; the street tree, a light 3D one), each level up to three pieces by material: vc (colour
// per vertex: trunks, branches, rosettes), leaf (the leaf atlas, alpha cut, both faces) and far (the far atlas). One
// InstancedMesh per kind and material, with its geometry for each level (userData.levels, null: nothing at that level) and
// the two distances where the level changes (userData.lod): batchTrees and treeLOD (05w_optimiza.js) pick it tree by tree.
// The heavy kinds (the pine, the palm and the big drago: 14 000–21 000 triangles near) change sooner
const VEG = { mats: null, geo: new Map() };
function vegGeo(d, mat) {
  const g = new THREE.BufferGeometry(),
    P = new Int16Array(HUM.bin(d.p)),
    pos = new Float32Array(P.length);
  for (let i = 0; i < P.length; i++) pos[i] = P[i] / 1000;
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  if (d.c) {
    const C = new Uint8Array(HUM.bin(d.c)),
      col = new Float32Array(C.length);
    for (let i = 0; i < C.length; i++) col[i] = Math.pow(C[i] / 255, 2.2); // (sRGB → linear)
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  if (d.uv)
    g.setAttribute(
      'uv',
      new THREE.BufferAttribute(
        Float32Array.from(new Uint16Array(HUM.bin(d.uv)), (v) => v / 65535),
        2
      )
    );
  const I = new Uint32Array(HUM.bin(d.i));
  g.setIndex(new THREE.BufferAttribute(P.length / 3 < 65536 ? Uint16Array.from(I) : I, 1));
  if (mat === 'far') {
    // (the cards carry their light in the atlas: lit from above, the same from every side)
    const n = new Float32Array(pos.length);
    for (let i = 1; i < n.length; i += 3) n[i] = 1;
    g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  } else g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}
function vegMats() {
  if (VEG.mats) return VEG.mats;
  const tex = (b64) => {
    const t = new THREE.TextureLoader().load('data:image/png;base64,' + b64);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  VEG.mats = {
    vc: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }),
    leaf: new THREE.MeshStandardMaterial({ map: tex(DATA.VEG.atlas.leaf), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 }),
    far: new THREE.MeshStandardMaterial({ map: tex(DATA.VEG.atlas.far), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 })
  };
  return VEG.mats;
}
/** v1.4.89: the pieces of a shrub of Codex's (boxwood, bougainvillea, yellow flowers) at its middle level, as
 *  [geometry, material] (its stems and leaves in colour per vertex, its leaf clusters on the leaf atlas); null without it */
function vegSeto(k) {
  const K = DATA.VEG && DATA.VEG.kinds[k];
  if (!K || !K.mid) return null;
  const M = vegMats();
  return Object.entries(K.mid).map(([m, d]) => [vegGeo(d, m), M[m]]);
}
function buildTreesVeg(types, o, col) {
  window.__arb = { n: types.map((l) => l.length), tris: {}, veg: true, dragos: [] };
  const M = vegMats();
  ARB_KINDS.forEach((k, ti) => {
    const list = types[ti],
      K = DATA.VEG.kinds[k];
    if (!list || !list.length || !K) return;
    // (v1.4.90, Jonay: «los árboles a media distancia ya tienen suficiente calidad, no usemos los de más calidad, así nos
    // ahorramos cargarlos cerca»: the middle level from the foot of the tree, the far cards beyond; the near ones are not
    // even in the data now)
    const lv = [K.mid || {}, K.mid || {}, K.far || {}],
      heavy = ((K.mid && K.mid.vc && K.mid.vc.tris) || 0) > 4000,
      lod = k === 'gen' ? [0, 90] : heavy ? [0, 55] : [0, 100];
    window.__arb.tris[k] = [lv.map((L) => Object.values(L).reduce((s, p) => s + p.tris, 0)), list.length, lod];
    // the placement of each tree, the same for all its pieces
    const mats = list.map((t) => {
      o.position.set(t[0], heightAt(t[0], t[1]), t[1]);
      o.rotation.y = Math.random() * 6.28;
      o.scale.setScalar(t[3]);
      o.updateMatrix();
      return o.matrix.clone();
    });
    const tint = list.map(() => 0.88 + Math.random() * 0.24);
    const drago = ti >= 4;
    list.forEach((t) => COL.addCirc(t[0], t[1], (ti === 3 ? 0.3 : drago ? [0.45, 0.65, 1.0][ti - 4] : ti === 1 ? 0.6 : 0.45) * t[3]));
    for (const m of ['vc', 'leaf', 'far']) {
      const made = new Map(),
        levels = lv.map((L) => (L[m] ? made.get(L[m]) || made.set(L[m], vegGeo(L[m], m)).get(L[m]) : null));
      const first = levels.find(Boolean);
      if (!first) continue;
      const im = new THREE.InstancedMesh(first, M[m], list.length);
      mats.forEach((mx, i) => {
        im.setMatrixAt(i, mx);
        if (m !== 'vc') im.setColorAt(i, col.setScalar(tint[i]));
      });
      im.castShadow = m !== 'far';
      im.receiveShadow = true;
      im.userData.tree = true;
      im.userData.levels = levels;
      im.userData.lod = lod;
      scene.add(im);
    }
  });
}
// a far trunk: a 5-sided post as tall as the trunk's first 3/4 and as thick as its foot
function arbTrunkLo(g) {
  const p = g.attributes.position.array;
  let h = 0,
    r = 0.15;
  for (let i = 0; i < p.length; i += 3) {
    h = Math.max(h, p[i + 1]);
    if (p[i + 1] < 0.4) r = Math.max(r, hyp(p[i], p[i + 2]));
  }
  const c = new THREE.CylinderGeometry(r * 0.6, r, h * 0.75, 5, 1, true);
  c.translate(0, h * 0.375, 0);
  const n = c.attributes.position.count,
    C = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i += 3) {
    C[i] = 0.07;
    C[i + 1] = 0.055;
    C[i + 2] = 0.04;
  }
  c.setAttribute('color', new THREE.BufferAttribute(C, 3));
  return c;
}
/** (v1.1.7, code quality) part of buildTrees */
function buildTreesPart2(defs, types, barkMat, leafMat, o, col) {
  defs.forEach((d, ti) => {
    const list = types[ti];
    if (!list.length) return;
    const tm = new THREE.InstancedMesh(d.trunk, barkMat, list.length),
      cm = new THREE.InstancedMesh(d.crown, leafMat, list.length);
    list.forEach((t, i) => {
      o.position.set(t[0], heightAt(t[0], t[1]), t[1]);
      o.rotation.y = Math.random() * 6.28;
      o.scale.setScalar(t[3]);
      o.updateMatrix();
      tm.setMatrixAt(i, o.matrix);
      cm.setMatrixAt(i, o.matrix);
      col.set(pick(d.color)).multiplyScalar(0.85 + Math.random() * 0.3);
      cm.setColorAt(i, col);
      COL.addCirc(t[0], t[1], (ti === 3 ? 0.25 : 0.45) * t[3]);
    });
    [tm, cm].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      m.userData.tree = true;
      scene.add(m);
    });
    if (d.lo) cm.userData.lo = d.lo; // v0.77: far crowns with few triangles (05w_optimiza.js)
  });
}
// ---------- v1.3.2: where a tree fits (Jonay: trees inside buildings, mid-pavement and in the middle of a road)
// buildings by 40 m cells, to ask «is this point inside one?» quickly
const TREEFIT = { grid: null, R: null, last: '' };
function treeInBuilding(x, z) {
  if (!TREEFIT.grid) {
    const m = new Map();
    DATA.B.forEach((b, bi) => {
      const c = b[6];
      let x0 = 1e9,
        x1 = -1e9,
        z0 = 1e9,
        z1 = -1e9;
      for (let i = 0; i < c.length; i += 2) {
        x0 = Math.min(x0, c[i]);
        x1 = Math.max(x1, c[i]);
        z0 = Math.min(z0, c[i + 1]);
        z1 = Math.max(z1, c[i + 1]);
      }
      b._bb = [x0, x1, z0, z1];
      for (let a = Math.floor(x0 / 40); a <= Math.floor(x1 / 40); a++)
        for (let q = Math.floor(z0 / 40); q <= Math.floor(z1 / 40); q++) {
          const k = a * 4096 + q;
          let l = m.get(k);
          if (!l) m.set(k, (l = []));
          l.push(b);
        }
    });
    TREEFIT.grid = m;
  }
  const l = TREEFIT.grid.get(Math.floor(x / 40) * 4096 + Math.floor(z / 40));
  if (!l) return false;
  for (const b of l) {
    const bb = b._bb;
    if (x < bb[0] || x > bb[1] || z < bb[2] || z > bb[3]) continue;
    if (pip(x, z, b[6])) return true;
  }
  return false;
}
// on any street at all (also bridges and tunnels), up to the 4 nearest
function treeOnRoad(x, z, m) {
  const seen = new Set();
  for (let k = 0; k < 4; k++) {
    const rd = ROADSEG.nearest(x, z, (r) => r[0] <= 12 && !seen.has(r));
    if (!rd || rd.d > 20) return false;
    if (rd.d < DATA.R[rd.ri][2] / 2 + m) return true;
    seen.add(DATA.R[rd.ri]);
  }
  return false;
}
// on a pavement (the 2.4 m beside a street): null = not on one; false = no room; else the spot of its tree pit, 0.8 m
// in from the kerb
function treeKerb(x, z) {
  const rd = ROADSEG.nearest(x, z, (r) => r[0] >= 3 && r[0] <= 11 && !(r[3] & 6)); // (the streets drawn with pavements)
  if (!rd) return null;
  const w = DATA.R[rd.ri][2] / 2;
  if (rd.d > w + 2.4) return null;
  if (DATA.R[rd.ri][0] >= 9 && w < 4) return false; // (narrow residential streets: no trees on the pavement)
  const ux = (x - rd.x) / (rd.d || 1),
    uz = (z - rd.z) / (rd.d || 1),
    px = rd.x + ux * (w + 0.8),
    pz = rd.z + uz * (w + 0.8);
  if (onCarriagewayEarly(px, pz, 0.5) || treeInBuilding(px, pz)) return false;
  return [px, pz];
}
// the crown radius of each kind (from the Blender models)
function treeCrownR(k) {
  if (!TREEFIT.R)
    TREEFIT.R = ARB_KINDS.map((n) => {
      const p = DATA.ARB[n] && DATA.ARB[n].crown.p;
      if (!p) return 4;
      let r = 0;
      for (let i = 0; i < p.length; i += 3) r = Math.max(r, hyp(p[i], p[i + 2]));
      return r / 100;
    });
  return TREEFIT.R[k];
}
// [kind, scale] that fits at x,z: the crown (95 % of its radius, all round) out of buildings and away from bridge decks;
// if not, smaller; then a street tree; else null (TREEFIT.last says why). 'keep' (the famous dragos): only smaller.
function treeFit(x, z, k, s, keep) {
  for (let n = 0; n < 10; n++) {
    const R = treeCrownR(k) * s;
    let bad = '';
    const br = ROADSEG.nearest(x, z, (r) => r[3] & 2);
    if (br && br.d < DATA.R[br.ri][2] / 2 + R + 1) bad = 'puente';
    for (let i = 0; i < 12 && !bad; i++) {
      const a = (i / 12) * 6.283,
        f = i % 2 ? 0.95 : 0.55;
      if (treeInBuilding(x + Math.cos(a) * R * f, z + Math.sin(a) * R * f)) bad = 'copa';
    }
    if (!bad) return [k, s];
    TREEFIT.last = bad;
    s *= 0.82;
    if (s < (keep ? 0.45 : 0.6)) {
      if (keep || k === 3) return null;
      k = 3;
      s = 0.9;
    }
  }
  return null;
}
/** (v1.1.7, code quality) part of buildTrees */
function buildTreesPart1() {
  const types = [[], [], [], [], [], [], []];
  // v1.3.0: the dragos people know (PENDIENTES, Street View): the one of the Instituto Cabrera Pinto (C. San Agustín)
  // and the one of Av. Lucas Vega 16; each at the nearest spot that is neither a building nor a street
  if (DATA.ARB)
    for (const [x0, z0, k, s] of [
      [-255, -345, 6, 1.0],
      [-468, -398, 5, 1.1]
    ]) {
      let spot = null;
      for (let r = 0; r <= 30 && !spot; r += 1.5)
        for (let a = 0; a < 6.28 && !spot; a += 0.4) {
          const x = x0 + Math.cos(a) * r,
            z = z0 + Math.sin(a) * r;
          if (!inAnyBuilding(x, z) && !onCarriagewayEarly(x, z, 2)) spot = [x, z];
        }
      if (spot) {
        const f = treeFit(spot[0], spot[1], k, s, true);
        if (f) types[f[0]].push([spot[0], spot[1], f[0], f[1], 1]);
      }
    }
  let offTram = 0;
  const why = { calzada: 0, edificio: 0, acera: 0, copa: 0, puente: 0 };
  for (const t0 of TREES) {
    let t = t0;
    if (!inPlayArea(t[0], t[1], -5)) continue;
    if (overTunnel(t[0], t[1]) || inCut(t[0], t[1], 2.2)) continue;
    // v1.3.2 (Jonay: «árboles dentro de edificios, en mitad de aceras… y en medio de una carretera»): the trunk never on
    // any street (bridges and tunnels too, which onCarriagewayEarly leaves out) nor inside a building
    if (onCarriagewayEarly(t[0], t[1], 0.9) || treeOnRoad(t[0], t[1], 0.9)) {
      why.calzada++;
      continue;
    }
    if (treeInBuilding(t[0], t[1])) {
      why.edificio++;
      continue;
    }
    if (inPitch(t[0], t[1], 1.5 + t[3])) continue;
    /* v0.65: never inside a court or pitch */ if (nearTram(t[0], t[1], 4.4 + (t[2] === 1 ? 0 : 0.8) * t[3])) {
      offTram++;
      continue;
    }
    /* no trunk or crown over the tram */ if (!t[4] && onAnyPaved(t[0], t[1], -0.3) && !isGreen(t[0], t[1])) continue;
    let k = t[2];
    // v1.3.2: on a pavement only in a tree pit by the kerb, and only a street tree (or a palm), never mid-pavement
    if (DATA.ARB && !isGreen(t[0], t[1])) {
      const kb = treeKerb(t[0], t[1]);
      if (kb === false) {
        why.acera++;
        continue;
      }
      if (kb) {
        t = [kb[0], kb[1], t[2], t[3], t[4]];
        if (k !== 1) k = 3;
        t[3] = Math.min(t[3], 0.8);
      }
    }
    // v1.3.0: some dragos among the trees of parks and green areas (small and medium; the big ones go where they are)
    if (DATA.ARB && (k === 0 || k === 3) && isGreen(t[0], t[1])) {
      const h = Math.abs(Math.sin(t[0] * 12.9898 + t[1] * 78.233) * 43758.5453) % 1;
      if (h < 0.05) k = h < 0.03 ? 4 : 5;
    }
    if (DATA.ARB) {
      // v1.3.2: the crown must not go into a building nor over a bridge: smaller tree, or a street tree, or none
      const f = treeFit(t[0], t[1], k, t[3], false);
      if (!f) {
        why[TREEFIT.last]++;
        continue;
      }
      if (f[0] !== k || f[1] !== t[3]) t = [t[0], t[1], f[0], f[1], t[4]];
      k = f[0];
    }
    types[k].push(t);
  }
  window.__arbWhy = why;
  console.log('trees kept off the tram track', offTram, 'and off streets, buildings, pavements, bridges', why);
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x5a4636, roughness: 1 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true });
  const o = new THREE.Object3D();
  const col = new THREE.Color();
  return { types, barkMat, leafMat, o, col };
}

// ---------- street lamps + light pools
const LAMPS = [];
let lampHeadMat, lampPoolMat;
/** v1.4.50 (Jonay, X 109, Y 1266: «no puede haber farolas que atraviesen puentes desde abajo»): what stands on the
 *  ground (lamps, trees) and would reach the deck of a bridge or raised road above it goes (signs already: 05j_signals).
 *  arr: [[x, z, …]], h(item): its height */
function dropUnderDecks(arr, h, label) {
  let n = 0;
  for (let i = arr.length - 1; i >= 0; i--) {
    const [x, z] = arr[i],
      g = heightAt(x, z);
    // (the walkable decks, and the asphalt as it is drawn: every bridge's deck is in it, not every one is a deck)
    let d = deckAt(x, z, g + h(arr[i]) + 1);
    for (const [ox, oz] of [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1]
    ]) {
      const y = csurfCell(Math.floor((x + ox) / 2), Math.floor((z + oz) / 2));
      if (y === y && y > d) d = y;
    }
    if (d > g + 0.6 && d < g + h(arr[i]) + 1) {
      arr.splice(i, 1);
      n++;
    }
  }
  (window.__bajoPuentes || (window.__bajoPuentes = {}))[label] = n; // (tests)
}
function buildLamps() {
  const { o, poleMat, histMat, modern, modernHead } = buildLampsPart1();
  dropUnderDecks(LAMPS, () => 9, 'farolas'); // (after Part1: it places the street lamps)
  const { c, x, g } = buildLampsPart2(modern, modernHead, poleMat, histMat, o);
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  lampPoolMat = new THREE.MeshBasicMaterial({
    map: canvasTex(c, { repeat: false }),
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -8,
    polygonOffsetUnits: -8
  });
  // v1.4.22 (Jonay, 3-nov: «la iluminación de las farolas por la noche debería cubrir un poco más»): 16 m pools (before 11)
  // v1.4.47 (Jonay: «la luz de farolas está rara, se ven los pies ahí iluminados y como si fuera niebla»): the pool was a flat
  // square 30 cm over the terrain (more on a slope), added on top of everything under it: feet, kerbs and the lower 30 cm
  // of whatever stood there glowed. Now a 3 × 3 grid on the ground, just over the drawn asphalt (carSurfAt) or the
  // pavement, so what stands on it is above it; one merged mesh per 250 m cell (the camera culls them)
  const N = 3, // (4 × 4 points: 6 × 6 cost ~600.000 vertices for ~12.000 lamps, +17 % of the geometry in memory)
    S = 16,
    cells = new Map();
  for (const l of LAMPS) {
    const fx = l[0] - Math.sin(l[2]) * (l[3] ? 0 : 1.5),
      fz = l[1] - Math.cos(l[2]) * (l[3] ? 0 : 1.5),
      k = Math.floor(fx / 250) + ',' + Math.floor(fz / 250);
    let C = cells.get(k);
    if (!C) cells.set(k, (C = { p: [], u: [], i: [] }));
    const b = C.p.length / 3;
    for (let a = 0; a <= N; a++)
      for (let c = 0; c <= N; c++) {
        const x = fx + (a / N - 0.5) * S,
          z = fz + (c / N - 0.5) * S,
          g = heightAt(x, z) + 0.13,
          sf = typeof carSurfAt === 'function' ? carSurfAt(x, z) : null;
        C.p.push(x, (sf !== null && sf > g - 0.6 && sf < g + 1.5 ? Math.max(sf, g) : g) + 0.015, z); // (just over the asphalt: the tyres stand on it — «la luz de farolas en el coche corta los neumáticos»)
        C.u.push(a / N, c / N);
      }
    for (let a = 0; a < N; a++)
      for (let c = 0; c < N; c++) {
        const q = b + a * (N + 1) + c;
        C.i.push(q, q + 1, q + N + 1, q + 1, q + N + 2, q + N + 1);
      }
  }
  for (const C of cells.values()) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(C.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(C.u, 2));
    g.setIndex(C.i);
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, lampPoolMat);
    m.renderOrder = 3;
    m.userData.noMerge = true;
    scene.add(m);
  }
}
/** (v1.1.7, code quality) part of buildLamps: light pools (night) */
function buildLampsPart2(modern, modernHead, poleMat, histMat, o) {
  const hist = mergeGeos([
    (() => {
      const g = new THREE.CylinderGeometry(0.06, 0.13, 3.6, 8);
      g.translate(0, 1.8, 0);
      return g;
    })(),
    (() => {
      const g = new THREE.ConeGeometry(0.32, 0.35, 6);
      g.translate(0, 4.45, 0);
      return g;
    })()
  ]);
  const histHead = (() => {
    const g = new THREE.CylinderGeometry(0.22, 0.14, 0.6, 6);
    g.translate(0, 3.95, 0);
    return g;
  })();
  for (let i = LAMPS.length - 1; i >= 0; i--)
    if (
      inPitch(LAMPS[i][0], LAMPS[i][1], 1.2) ||
      inCut(LAMPS[i][0], LAMPS[i][1], 1.0) ||
      pasajeNear(LAMPS[i][0], LAMPS[i][1]) ||
      nearTram(LAMPS[i][0], LAMPS[i][1], LAMPS[i][3] ? 4.0 : 5.2)
    )
      LAMPS.splice(i, 1);
  /* modern lamps reach 1.5 m out */ console.log('lamps after cuts and tram', LAMPS.length);
  const groups = [LAMPS.filter((l) => !l[3]), LAMPS.filter((l) => l[3])];
  [
    [modern, modernHead, poleMat],
    [hist, histHead, histMat]
  ].forEach(([pg, hg, pm], gi) => {
    const L = groups[gi];
    if (!L.length) return;
    const pm1 = new THREE.InstancedMesh(pg, pm, L.length),
      hm = new THREE.InstancedMesh(hg, lampHeadMat, L.length);
    L.forEach((l, i) => {
      o.position.set(l[0], heightAt(l[0], l[1]) + 0.1, l[1]);
      o.rotation.y = l[2];
      o.scale.setScalar(1);
      o.updateMatrix();
      pm1.setMatrixAt(i, o.matrix);
      hm.setMatrixAt(i, o.matrix);
      breakableAdd('farola', l[0], l[1], [COL.addCirc(l[0], l[1], 0.14)]); // v1.4.78: bent by a car going fast (03b_rompibles.js)
    });
    pm1.castShadow = true;
    hm.userData.big = true;
    /* v0.77: lit heads stay visible far away at night */ scene.add(pm1);
    scene.add(hm);
  });
  // light pools (night)
  const c = mkCanvas(64, 64),
    x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,236,210,1)');
  g.addColorStop(1, 'rgba(255,236,210,0)');
  return { c, x, g };
}
/** (v1.1.7, code quality) part of buildLamps */
function buildLampsPart1() {
  DATA.R.forEach((rd) => {
    const t = RTN[rd[0]];
    if (!['primary', 'secondary', 'tertiary', 'residential', 'pedestrian', 'unclassified', 'living_street'].includes(t)) return;
    const c = rd[4];
    const w = rd[2];
    let acc2 = Math.random() * 20;
    let side = 1;
    for (let i = 0; i < c.length - 2; i += 2) {
      const x1 = c[i],
        z1 = c[i + 1],
        x2 = c[i + 2],
        z2 = c[i + 3],
        L = hyp(x2 - x1, z2 - z1);
      if (L < 1) continue;
      const nx = -(z2 - z1) / L,
        nz = (x2 - x1) / L;
      while (acc2 < L) {
        const off = t === 'pedestrian' ? w / 2 - 0.6 : w / 2 + 0.5;
        const x = x1 + ((x2 - x1) * acc2) / L + nx * off * side,
          z = z1 + ((z2 - z1) * acc2) / L + nz * off * side;
        if (!COL.nearSeg(x, z, 0.5) && !onCarriagewayEarly(x, z, 0.35) && !overTunnel(x, z))
          LAMPS.push([x, z, Math.atan2(-nx * side, -nz * side), isHistoric(x, z)]);
        acc2 += 30;
        side = -side;
      }
      acc2 -= L;
    }
  });
  const o = new THREE.Object3D();
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x3a3c3e, roughness: 0.5, metalness: 0.6 });
  const histMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.5, metalness: 0.5 });
  lampHeadMat = new THREE.MeshStandardMaterial({ color: 0xfff6e8, emissive: 0xffe6c4, emissiveIntensity: 0 }); // (v1.4.54: warm white, less orange)
  const modern = mergeGeos([
    (() => {
      const g = new THREE.CylinderGeometry(0.07, 0.1, 7, 6);
      g.translate(0, 3.5, 0);
      return g;
    })(),
    (() => {
      const g = new THREE.BoxGeometry(0.08, 0.08, 1.6);
      g.translate(0, 7, 0.8);
      return g;
    })()
  ]);
  const modernHead = (() => {
    const g = new THREE.BoxGeometry(0.35, 0.12, 0.7);
    g.translate(0, 6.95, 1.5);
    return g;
  })();
  return { o, poleMat, histMat, modern, modernHead };
}
const HIST_CORE = [
  [-680, -420],
  [-420, -640],
  [-120, -700],
  [320, -720],
  [360, 120],
  [260, 320],
  [-160, 300],
  [-420, 120],
  [-700, -120]
].flat();
function isHistoric(x, z) {
  return pip(x, z, HIST_CORE);
}

// tram catenary poles
function buildTramPoles() {
  const T = DATA.T;
  if (T.length < 4) return;
  const o = new THREE.Object3D();
  const g = mergeGeos([
    (() => {
      const g = new THREE.CylinderGeometry(0.1, 0.12, 6.5, 6);
      g.translate(0, 3.25, 0);
      return g;
    })(),
    (() => {
      const g = new THREE.BoxGeometry(3.6, 0.08, 0.08);
      g.translate(0, 6, 0);
      return g;
    })()
  ]);
  const pos = [];
  let a = 0,
    s0 = 0;
  for (let i = 0; i < T.length - 2; i += 2) {
    const L = hyp(T[i + 2] - T[i], T[i + 3] - T[i + 1]);
    while (a < L) {
      pos.push([
        T[i] + ((T[i + 2] - T[i]) * a) / L,
        T[i + 1] + ((T[i + 3] - T[i + 1]) * a) / L,
        Math.atan2(T[i + 2] - T[i], T[i + 3] - T[i + 1]),
        tramDepth(s0 + a)
      ]);
      a += 35;
    }
    a -= L;
    s0 += L;
  }
  for (let i = pos.length - 1; i >= 0; i--) if (pos[i][3] > 2) pos.splice(i, 1); // v0.72: none down in the cutting (the wire hangs from its walls)
  // v1.4.54 (Jonay: «un poste del tranvía no puede estar en intersecciones con la carretera… nunca en un sitio que cruza
  // la vía»): a pole on (or within 1.5 m of) a carriageway that crosses the tracks moves along the line, up to 12 m either
  // way, to the nearest free spot; if there is none, it goes
  for (let i = pos.length - 1; i >= 0; i--) {
    const p = pos[i],
      ux = Math.sin(p[2]),
      uz = Math.cos(p[2]);
    let ok = null;
    for (const d of [0, 3, -3, 6, -6, 9, -9, 12, -12])
      if (!onCarriagewayEarly(p[0] + ux * d, p[1] + uz * d, 1.5)) {
        ok = d;
        break;
      }
    if (ok === null) pos.splice(i, 1);
    else if (ok) {
      p[0] += ux * ok;
      p[1] += uz * ok;
    }
  }
  const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0x55595c, metalness: 0.6, roughness: 0.5 }), pos.length);
  pos.forEach((p, i) => {
    o.position.set(p[0], heightAt(p[0], p[1]) - p[3], p[1]);
    o.rotation.y = p[2] + Math.PI / 2;
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
    if (p[3] < 1) COL.addCirc(p[0], p[1], 0.15);
  }); // v0.72: poles down in the cutting
  m.castShadow = true;
  scene.add(m);
}

// ---------- sky + distant landscape (background scene)
const SKY = {};
function buildSky() {
  const { nR, nA } = buildSkyPart1();
  const { rg } = buildSkyPart2(nR, nA);
  {
    // bake simple lighting (sun from the SW, sky from above) into the vertex colours
    const nrm = rg.attributes.normal.array,
      cc = rg.attributes.color.array;
    const L = new THREE.Vector3(-0.5, 0.75, 0.45).normalize();
    for (let i = 0; i < nrm.length; i += 3) {
      const d = Math.max(0, nrm[i] * L.x + nrm[i + 1] * L.y + nrm[i + 2] * L.z);
      const k = 0.45 + d * 0.75;
      cc[i] *= k;
      cc[i + 1] *= k;
      cc[i + 2] *= k;
    }
  }
  const ringMesh = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }));
  ringMesh.frustumCulled = false;
  bgScene.add(ringMesh);
  SKY.ring = ringMesh;
  // El Teide (real bearing & distance ~40 km WSW-SW)
  const tx = (-16.6424 + 16.315) * 97864,
    tz = -(28.2724 - 28.4875) * 110574;
  const teide = new THREE.Group();
  const cone = jitterGeo(new THREE.ConeGeometry(9000, 3200, 40, 6), 180, 5);
  cone.translate(0, 1600, 0);
  const cMat = new THREE.MeshStandardMaterial({ color: 0x7c6a5c, roughness: 1, flatShading: true });
  teide.add(new THREE.Mesh(cone, cMat));
  const base2 = jitterGeo(new THREE.CylinderGeometry(14000, 26000, 2400, 40, 3), 300, 6);
  base2.translate(0, 1200, 0);
  teide.add(new THREE.Mesh(base2, new THREE.MeshStandardMaterial({ color: 0x6d6552, roughness: 1, flatShading: true })));
  const snow = new THREE.Mesh(new THREE.ConeGeometry(2000, 700, 24), new THREE.MeshStandardMaterial({ color: 0xece8e0, roughness: 0.8 }));
  snow.position.y = 3250;
  teide.add(snow);
  cone.translate(0, 0, 0);
  teide.children[0].position.y = 400;
  teide.position.set(tx, -HM.base + 150, tz);
  teide.scale.set(1, 1, 1);
  bgScene.add(teide);
}
/** (v1.1.7, code quality) part of buildSky: directional profile */
function buildSkyPart2(nR, nA) {
  const pos = [],
    col = [],
    idx = [];
  const cA = new THREE.Color(),
    cLow = new THREE.Color(0x6f7a4a),
    cFor = new THREE.Color(0x2f4a2a),
    cRock = new THREE.Color(0x7a6a5a),
    cTown = new THREE.Color(0xb8b0a2);
  const nz2 = (a, b) => Math.sin(a * 3.1 + b * 0.0011) * 0.5 + Math.sin(a * 7.3 + b * 0.0023) * 0.25 + Math.sin(a * 17 + b * 0.005) * 0.12;
  // v1.4.22 («una franja verde de monte flotando en el cielo», Jonay, X 769, Y 1541): the ring began 1.8 km from the
  // centre, inside the map (which reaches ~4 km): where the near terrain was lower or not drawn, its inner edge showed as
  // a green strip in the air. It now begins just outside the terrain of the map
  const hx1 = HM.x0 + (HM.nx - 1) * HM.dx,
    hz1 = HM.z0 + (HM.nz - 1) * HM.dx;
  const R0 = Math.max(1800, hyp(Math.max(-HM.x0, hx1), Math.max(-HM.z0, hz1)) + 150);
  for (let i = 0; i < nR; i++) {
    const r = R0 * Math.pow(60000 / R0, i / (nR - 1));
    for (let j = 0; j < nA; j++) {
      const a = (j / nA) * Math.PI * 2;
      const x = Math.sin(a) * r,
        z = -Math.cos(a) * r; // a=0 north
      const deg = (a * 180) / Math.PI;
      let h;
      // directional profile
      const anaga = Math.exp(-Math.pow(angDiff(a, (55 * Math.PI) / 180) / 0.45, 2)); // NE ridge
      const dorsal = Math.exp(-Math.pow(angDiff(a, (235 * Math.PI) / 180) / 0.9, 2)); // SW rising to Las Cañadas
      const coastN = Math.exp(-Math.pow(angDiff(a, (340 * Math.PI) / 180) / 0.6, 2));
      const coastSE = Math.exp(-Math.pow(angDiff(a, (130 * Math.PI) / 180) / 0.5, 2));
      h = 30 + nz2(a, r) * 60;
      h += anaga * (smooth(2500, 6000, r) * 480 * (1 - smooth(9000, 15000, r)) + nz2(a * 3, r) * 120 * smooth(2500, 6000, r));
      h += dorsal * smooth(2000, 30000, r) * 1500;
      h -= coastN * smooth(7000, 12000, r) * 640;
      h -= coastSE * smooth(5500, 9000, r) * 640;
      h -= (1 - anaga) * (1 - dorsal) * smooth(11000, 22000, r) * 640;
      // blend with real heightmap at the inner edge
      const inner = heightAt(clamp(x, HM.x0, HM.x0 + (HM.nx - 1) * HM.dx), clamp(z, HM.z0, HM.z0 + (HM.nz - 1) * HM.dx));
      h = lerp(inner - 25, h, smooth(R0 + 700, R0 + 3400, r));
      h = Math.max(h, -HM.base - 30);
      pos.push(x, h, z);
      const hh = h + HM.base;
      if (hh < 20) cA.set(0xc9b99a);
      else if (hh > 1900) cA.copy(cRock);
      else if (anaga > 0.4 && r > 3000) cA.copy(cFor);
      else cA.copy(cLow).lerp(cTown, coastSE * smooth(3000, 6000, r) * 0.7);
      cA.multiplyScalar(0.9 + Math.sin(j * 1.7 + i * 2.3) * 0.08);
      col.push(cA.r, cA.g, cA.b);
    }
  }
  for (let i = 0; i < nR - 1; i++)
    for (let j = 0; j < nA; j++) {
      const a = i * nA + j,
        b = i * nA + ((j + 1) % nA),
        c = a + nA,
        d = b + nA;
      idx.push(a, b, c, b, d, c);
    }
  const rg = new THREE.BufferGeometry();
  rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  rg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  rg.setIndex(idx);
  rg.computeVertexNormals();
  return { rg };
}
/** v1.4.44 (medido el 23-nov: el cielo costaba ~4 ms por fotograma a 1080p con la RX 6600): the clouds' fbm (5 octaves of
 *  value noise, 10 evaluations per pixel of the whole screen) baked once into a tiling texture: 32 lattice units per
 *  tile, the same hash and octaves (×2 instead of ×2.03, so that it tiles). The sky samples it twice per pixel. */
function skyNoiseTex() {
  if (SKY.noise) return SKY.noise;
  const N = 512,
    P = 32,
    fr = (v) => v - Math.floor(v);
  const h = (x, y) => fr(Math.sin(x * 127.1 + y * 311.7) * 43758.5453);
  const noise = (x, y, per) => {
    const ix = Math.floor(x),
      iy = Math.floor(y);
    let fx = x - ix,
      fy = y - iy;
    fx = fx * fx * (3 - 2 * fx);
    fy = fy * fy * (3 - 2 * fy);
    const m = (v) => ((v % per) + per) % per,
      x0 = m(ix),
      x1 = m(ix + 1),
      y0 = m(iy),
      y1 = m(iy + 1);
    const a = h(x0, y0),
      b = h(x1, y0),
      c = h(x0, y1),
      d = h(x1, y1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  const data = new Uint8Array(N * N * 4);
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      let v = 0,
        a = 0.5,
        f = 1;
      for (let o = 0; o < 5; o++) {
        v += a * noise(((i + 0.5) / N) * P * f, ((j + 0.5) / N) * P * f, P * f);
        a *= 0.5;
        f *= 2;
      }
      const k = (j * N + i) * 4;
      data[k] = data[k + 1] = data[k + 2] = Math.round(v * 255);
      data[k + 3] = 255;
    }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.colorSpace = THREE.NoColorSpace;
  t.needsUpdate = true;
  return (SKY.noise = t);
}
/** v1.4.44: the same sky in TSL for WebGPU (the GLSL above does not run there). Same uniforms object, so updateSun()
 * keeps writing SKY.mat.uniforms.* */
function skyNodeMat(u) {
  const T = THREE.TSL;
  const { Fn, uniform, vec2, vec3, float, positionLocal, normalize, max, dot, pow, mix, smoothstep, step, fract, sin, floor } = T;
  const sunDir = uniform(u.sunDir.value),
    zen = uniform(u.zen.value),
    hor = uniform(u.hor.value),
    uNight = uniform(0).onRenderUpdate(() => u.uNight.value),
    uTime = uniform(0).onRenderUpdate(() => u.uTime.value),
    uCloud = uniform(0.55).onRenderUpdate(() => u.uCloud.value),
    uStars = uniform(0).onRenderUpdate(() => u.uStars.value);
  const h = (p) => fract(sin(dot(p, vec2(127.1, 311.7))).mul(43758.5453));
  const n = (p) => {
    const i = floor(p),
      f0 = fract(p),
      f = f0.mul(f0).mul(float(3).sub(f0.mul(2)));
    return mix(mix(h(i), h(i.add(vec2(1, 0))), f.x), mix(h(i.add(vec2(0, 1))), h(i.add(vec2(1, 1))), f.x), f.y);
  };
  const noiseT = skyNoiseTex(),
    fbm = (p) => T.texture(noiseT, p.div(32.0)).r; // v1.4.44: baked (skyNoiseTex)
  // (plain node expressions, no Fn: there is no control flow, and an inline Fn with return warns in three.js r187)
  const color = (() => {
    const d = normalize(positionLocal),
      y = max(d.y, 0),
      day = float(1).sub(uNight);
    let col = mix(hor, zen, pow(y, 0.55));
    const sd = max(dot(d, sunDir), 0);
    col = col.add(vec3(1.0, 0.75, 0.45).mul(pow(sd, 8.0)).mul(0.35).mul(day));
    col = col.add(
      vec3(1.0, 0.95, 0.85)
        .mul(smoothstep(0.9993, 0.9997, sd))
        .mul(6.0)
        .mul(day)
        .mul(step(-0.02, sunDir.y))
    );
    // stars
    // (a hash without sin for the stars: in WGSL sin() of the big numbers here loses precision and they come out as streaks)
    // v1.4.47: cells of the direction itself (3D), not of its projection on a plane: near the horizon that projection
    // stretched the cells into streaks that converged (Jonay saw them with WebGL too)
    const p3a = fract(floor(d.mul(600.0)).mul(0.1031)),
      p3 = p3a.add(dot(p3a, p3a.yzx.add(33.33))),
      hs = fract(p3.x.add(p3.y).mul(p3.z));
    // (v1.4.47, Jonay: «hay demasiadas estrellas… y se reflejan demasiado en el coche»: a quarter of them, each with its
    // own brightness. uStars: the faintest star drawn, 0 on screen and 0.9 while the reflection maps are made (13_main.js):
    // only the brightest shine on the car paint (Jonay: «que se refleje alguna no está mal, pero no todas»)
    const sb = fract(hs.mul(317.0)).mul(0.65).add(0.35);
    col = col.add(
      vec3(step(0.9993, hs).mul(sb).mul(step(uStars, sb)))
        .mul(uNight)
        .mul(0.9)
        .mul(y)
    );
    // cloud deck (y, not d.y, below: under the horizon the weight is 0 anyway and the division stays finite)
    const cp = d.xz
      .div(y.add(0.08))
      .mul(1.3)
      .add(vec2(uTime.mul(0.004), uTime.mul(0.002)));
    const c = smoothstep(float(1).sub(uCloud), float(1.35).sub(uCloud), fbm(cp));
    let cc = mix(vec3(0.95, 0.95, 0.97), vec3(0.55, 0.58, 0.62), fbm(cp.mul(2.0).add(3.0)).mul(0.8));
    cc = mix(cc, hor.mul(1.05), 0.25).mul(mix(1.0, 0.12, uNight));
    cc = cc.add(vec3(1.0, 0.6, 0.3).mul(pow(sd, 4.0)).mul(0.35).mul(day));
    col = mix(col, cc, c.mul(smoothstep(0.0, 0.18, d.y)));
    return mix(hor, col, smoothstep(-0.05, 0.08, d.y));
  })();
  const m = new THREE.GPU.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false });
  m.colorNode = color;
  m.uniforms = u;
  return m;
}
/** (v1.1.7, code quality) part of buildSky: stars */
function buildSkyPart1() {
  const g = new THREE.SphereGeometry(80000, 48, 24);
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      sunDir: { value: new THREE.Vector3(0, 1, 0) },
      uNight: U.uNight,
      uTime: U.uTime,
      uCloud: { value: 0.55 },
      zen: { value: new THREE.Color() },
      uNoise: { value: skyNoiseTex() }, // v1.4.44
      uStars: { value: 0 }, // v1.4.47: the faintest star drawn (0.9 while the reflection maps are made: only the brightest on the car paint)
      hor: { value: new THREE.Color() }
    },
    vertexShader:
      'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }',
    fragmentShader: `varying vec3 vD; uniform vec3 sunDir; uniform float uNight; uniform float uTime; uniform float uCloud; uniform vec3 zen; uniform vec3 hor; uniform float uStars;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      uniform sampler2D uNoise; float fbm(vec2 p){ return texture2D(uNoise, p / 32.0).r; } // v1.4.44: baked (skyNoiseTex)
      void main(){ vec3 d=normalize(vD); float y=max(d.y,0.0);
        vec3 col = mix(hor, zen, pow(y,0.55));
        float sd = max(dot(d,sunDir),0.0);
        col += vec3(1.0,0.75,0.45) * pow(sd, 8.0) * 0.35 * (1.0-uNight);
        col += vec3(1.0,0.95,0.85) * smoothstep(0.9993,0.9997,sd) * 6.0 * (1.0-uNight) * step(-0.02, sunDir.y);
        // stars
        // (v1.4.47: cells of the direction in 3D and a hash without sin, as skyNodeMat: the plane projection made streaks near the horizon)
        if(uNight>0.01){ vec3 p3 = fract(floor(d*600.0)*0.1031); p3 += dot(p3, p3.yzx+33.33); float hs = fract((p3.x+p3.y)*p3.z); float sb = 0.35 + 0.65*fract(hs*317.0); float s = step(0.9993, hs) * sb * step(uStars, sb); col += vec3(s)*uNight*0.9*y; }
        // cloud deck (mar de nubes / panza de burro)
        if(d.y>0.0){ vec2 cp = d.xz/(d.y+0.08)*1.3 + vec2(uTime*0.004, uTime*0.002);
          float c = smoothstep(1.0-uCloud, 1.0-uCloud+0.35, fbm(cp));
          vec3 cc = mix(vec3(0.95,0.95,0.97), vec3(0.55,0.58,0.62), fbm(cp*2.0+3.0)*0.8);
          cc = mix(cc, hor*1.05, 0.25) * mix(1.0, 0.12, uNight);
          cc += vec3(1.0,0.6,0.3)*pow(sd,4.0)*0.35*(1.0-uNight);
          col = mix(col, cc, c * smoothstep(0.0, 0.18, d.y)); }
        col = mix(hor, col, smoothstep(-0.05, 0.08, d.y));
        gl_FragColor = vec4(col,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  SKY.mat = USE_GPU ? skyNodeMat(m.uniforms) : m;
  const sky = new THREE.Mesh(g, SKY.mat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  bgScene.add(sky);
  // ocean
  const sea = new THREE.Mesh(
    new THREE.PlaneGeometry(200000, 200000),
    new THREE.MeshStandardMaterial({ color: 0x1d4a66, roughness: 0.25, metalness: 0.1 })
  );
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = -HM.base;
  bgScene.add(sea);
  // distant ring terrain (heights relative to La Laguna ~554m)
  const nR = 60,
    nA = 180;
  return { nR, nA };
}
