// ============ Hierba y matojos (v1.3.1) ============
// Jonay (10-nov): «algo de hierba en los descampados». Matas de hierba verde en parques, jardines y zonas de hierba;
// hierba seca y matojos en los descampados (el terreno abierto que no es edificio, calle, plaza, campo ni huerta), y
// de todo un poco en prados y matorral. Los modelos son de Blender (tools/blender/hierba_blender.py, en DATA.ARB.hierba).
// Solo se plantan alrededor de la cámara (celdas de 20 m hasta ~65 m), con una semilla fija por celda: cada sitio
// tiene siempre las mismas matas, y nunca hay más de unas miles a la vez.
const HIERBA = {
  on: false,
  cell: 40,
  radius: 110,
  cx: null,
  cz: null,
  ahead: false,
  part: null,
  cnt: null,
  cache: new Map(),
  meshes: null,
  kinds: ['hierba_verde', 'hierba_seca', 'matojo']
};

// the class of the ground at every 4 m: 0 open land (descampado), 1 green (park, garden, grass), 2 meadow/scrub,
// 3 nothing (buildings, streets, paths, squares, pitches, water, fields, the paved old town)
function hierbaRaster() {
  const W = 2048,
    H = Math.round((W * SPLAT.h) / SPLAT.w),
    sx = W / SPLAT.w,
    c = mkCanvas(W, H),
    x = c.getContext('2d', { willReadFrequently: true }); // v1.4.46: read back twice (getImageData)
  const P = (px, pz) => [(px - SPLAT.x0) * sx, (pz - SPLAT.z0) * sx];
  const poly = (coords, fill, stroke = 0) => {
    x.beginPath();
    for (let i = 0; i < coords.length; i += 2) {
      const p = P(coords[i], coords[i + 1]);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.closePath();
    x.fillStyle = fill;
    x.fill();
    if (stroke) {
      x.lineWidth = stroke * sx;
      x.strokeStyle = fill;
      x.stroke();
    }
  };
  const C = ['rgb(0,0,0)', 'rgb(85,0,0)', 'rgb(170,0,0)', 'rgb(255,0,0)'],
    AT = DATA.AT;
  x.fillStyle = C[0];
  x.fillRect(0, 0, W, H);
  poly(HIST_CORE.flat(), C[3]); // (the paved old town; its parks and gardens go on top)
  for (const a of DATA.A) {
    const t = AT[a[0]];
    if (['park', 'garden', 'grass', 'playground'].includes(t)) poly(a[2], C[1]);
    else if (['meadow', 'scrub'].includes(t)) poly(a[2], C[2]);
    else if (['pitch', 'water', 'farmland', 'cemetery', 'square', 'parking', 'sports', 'forest', 'orchard'].includes(t)) poly(a[2], C[3]);
  }
  for (const b of DATA.B) poly(b[6], C[3], 6);
  x.lineCap = 'round';
  x.strokeStyle = C[3];
  for (const r of DATA.R) {
    const cc = r[4];
    if (cc.length < 4) continue;
    x.lineWidth = (r[0] <= 13 ? r[2] + 5 : Math.max(2.4, r[2]) + 1.5) * sx; // (v1.3.2: the pavements too, 2.1 m each side, and the whole path)
    x.beginPath();
    for (let i = 0; i < cc.length; i += 2) {
      const p = P(cc[i], cc[i + 1]);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.stroke();
  }
  // v1.3.2 (Jonay, Av. de los Menceyes X 251, Y 854: «más hierba en edificios, vías del tren»): none on the tram track
  // and its stops (the track, 7.2 m, and the platforms beside it)
  if (DATA.T && DATA.T.length > 3) {
    x.lineWidth = 16 * sx;
    x.beginPath();
    for (let i = 0; i < DATA.T.length; i += 2) {
      const p = P(DATA.T[i], DATA.T[i + 1]);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.stroke();
  }
  const d = x.getImageData(0, 0, W, H).data,
    R = new Uint8Array(W * H);
  for (let i = 0; i < R.length; i++) {
    const v = d[i * 4];
    R[i] = v < 40 ? 0 : v < 125 ? 1 : v < 210 ? 2 : 3;
  }
  // v1.3.2 (Jonay: «la hierba no puede crecer en las aceras ni en las carreteras ni adoquines», Av. Leonardo Torriani
  // X 113, Y 432): in town the open land between a street and the façades is paved (wide pavements, forecourts), not
  // a descampado: no open-land grass within 12 m of a street or 8 m of a building (parks and gardens keep theirs)
  x.fillStyle = '#000';
  x.fillRect(0, 0, W, H);
  x.strokeStyle = '#fff';
  // v1.4.22 (Jonay, 11-nov: «sigue habiendo hierba en aceras; solo puede haber hierba en zonas de campo»): open land
  // only counts as a descampado 30 m away from any building or street (before 8 and 12 m)
  for (const b of DATA.B) {
    const cc = b[6];
    x.lineWidth = 60 * sx;
    x.beginPath();
    for (let i = 0; i < cc.length; i += 2) {
      const p = P(cc[i], cc[i + 1]);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.closePath();
    x.stroke();
  }
  for (const r of DATA.R) {
    const cc = r[4];
    if (cc.length < 4 || r[0] > 13) continue;
    x.lineWidth = (r[2] + 60) * sx;
    x.beginPath();
    for (let i = 0; i < cc.length; i += 2) {
      const p = P(cc[i], cc[i + 1]);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.stroke();
  }
  const u = x.getImageData(0, 0, W, H).data;
  for (let i = 0; i < R.length; i++) if (R[i] === 0 && u[i * 4] > 127) R[i] = 3;
  return { W, H, sx, R };
}
function hierbaClass(x, z) {
  const M = HIERBA.raster,
    i = Math.floor((x - SPLAT.x0) * M.sx),
    j = Math.floor((z - SPLAT.z0) * M.sx);
  return i < 0 || j < 0 || i >= M.W || j >= M.H ? 3 : M.R[j * M.W + i];
}
// the tufts of one cell: [kind, x, y, z, turn, size] (fixed seed per cell)
// v1.4.65: a cell can be made in pieces (hierbaAhead, with a time budget): HIERBA.part keeps the one half made (its
// key, tufts, seed and next try); finishing it later gives the same tufts as making it at once
function hierbaCell(ci, cj, budgetEnd) {
  const key = ci + ',' + cj;
  let L = HIERBA.cache.get(key);
  if (L) return L;
  const P = HIERBA.part && HIERBA.part.key === key ? HIERBA.part : { key, L: [], rnd: mulberry((ci * 73856093) ^ (cj * 19349663)), k: 0 };
  HIERBA.part = null;
  L = P.L;
  const rnd = P.rnd,
    S = HIERBA.cell;
  // tries per cell (the class decides how many become tufts): green dense, open land in patches
  for (let k = P.k; k < 380; k++) {
    if (budgetEnd && (k & 15) === 0 && k > P.k && performance.now() > budgetEnd) {
      P.k = k;
      HIERBA.part = P;
      return null;
    }
    const x = ci * S + rnd() * S,
      z = cj * S + rnd() * S,
      cl = hierbaClass(x, z);
    if (cl === 3 || !inPlayArea(x, z, 2)) continue;
    const patch = 0.5 + 0.5 * Math.sin(x * 0.11 + Math.sin(z * 0.07) * 2.3) * Math.cos(z * 0.09 - x * 0.03);
    let kind = -1;
    const u = rnd();
    if (cl === 1) kind = u < 0.7 ? 0 : -1;
    else if (cl === 2) kind = u < 0.35 ? 1 : u < 0.55 ? 0 : u < 0.62 ? 2 : -1;
    else kind = patch < 0.4 ? -1 : u < 0.5 ? 1 : u < 0.56 ? 2 : -1;
    if (kind < 0) continue;
    // v1.3.2: the 4 m raster is coarse: each tuft checked for real off streets and pavements, the tram and buildings
    if (onAnyPaved(x, z, 2.6) || nearTram(x, z, 6) || treeInBuilding(x, z) || tac67Yard(x, z)) continue; // v1.4.41: not in the drive of C. Tacoronte 67
    // v1.4.22 (Jonay, 11-nov, rampa del aparcamiento Trinidad Centro: «no puede haber hierba en la carretera y menos
    // flotando»): none in a cutting, a sunken ramp or under/on a deck (the ground there is not the terrain)
    const gy = heightAt(x, z);
    if (
      (typeof inCut === 'function' && inCut(x, z)) ||
      (typeof lowAt === 'function' && lowAt(x, z, gy)) ||
      (typeof deckAt === 'function' && deckAt(x, z, gy + 6) > gy - 50)
    )
      continue;
    L.push([kind, x, heightAt(x, z), z, rnd() * 6.28, kind === 2 ? 0.8 + rnd() * 0.7 : 1.0 + rnd() * 0.8]);
  }
  HIERBA.cache.set(key, L);
  if (HIERBA.cache.size > 900) HIERBA.cache.delete(HIERBA.cache.keys().next().value);
  return L;
}
function buildHierba() {
  const H = DATA.ARB && DATA.ARB.hierba;
  if (!H) return;
  HIERBA.raster = hierbaRaster();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide });
  const CAP = [12000, 9000, 1500];
  // v1.4.89 (Codex, «Vegetación aprobada y niveles de distancia»; Jonay: «las jardineras y las hierbas nuevas mételas de
  // paso»): Codex's tufts, the middle level in the 3×3 cells round the camera and his far cards (6 triangles, the far atlas)
  // beyond: meshes 0–2 near, 3–5 far. Cheaper than before (every tuft was 3D up to 110 m)
  const V = DATA.VEG && DATA.VEG.kinds;
  HIERBA.veg = !!(V && HIERBA.kinds.every((k) => V[k] && V[k].mid && V[k].far));
  if (HIERBA.veg) {
    const VM = vegMats();
    const mk = (g, m, cap) => {
      const im = new THREE.InstancedMesh(g, m, cap);
      im.count = 0;
      im.castShadow = false;
      im.receiveShadow = true;
      im.frustumCulled = false;
      im.userData.noMerge = true;
      im.name = 'hierba';
      scene.add(im);
      return im;
    };
    HIERBA.meshes = [
      ...HIERBA.kinds.map((k, i) => mk(vegGeo(V[k].mid.vc, 'vc'), mat, CAP[i])),
      ...HIERBA.kinds.map((k, i) => mk(vegGeo(V[k].far.far, 'far'), VM.far, CAP[i]))
    ];
    HIERBA.on = true;
    updateHierba(true);
    return;
  }
  HIERBA.meshes = HIERBA.kinds.map((k, i) => {
    const g = arbGeo(H[k]),
      m = new THREE.InstancedMesh(g, mat, CAP[i]);
    m.count = 0;
    m.castShadow = false;
    m.receiveShadow = true;
    m.frustumCulled = false; // (the instances move around the camera; the bounding sphere would go stale)
    m.userData.noMerge = true; // (05w_optimiza.js must not split it into fixed cells)
    m.name = 'hierba';
    scene.add(m);
    return m;
  });
  HIERBA.on = true;
  updateHierba(true);
}
// v1.4.65 (tirones sueltos: in the car route of the benchmark one frame took 8 ms of grass, always in the same place): a
// new cell was made (380 tries with their street, tram and building checks) when the camera crossed into it, several at
// once. Now the cells one ring beyond the drawn radius are made beforehand, a few per frame with a time budget
// (hierbaAhead), so crossing only copies what is ready; each tuft's matrix is written straight into the instance array
// and only the used part of it is sent to the graphics card
function hierbaAhead(ci, cj, budget) {
  const S = HIERBA.cell,
    n = Math.ceil(HIERBA.radius / S) + 1,
    R = HIERBA.radius + 2 * S,
    t0 = performance.now();
  for (let a = -n; a <= n; a++)
    for (let b = -n; b <= n; b++) {
      if ((a * a + b * b) * S * S > R * R || HIERBA.cache.has(ci + a + ',' + (cj + b))) continue;
      if (!hierbaCell(ci + a, cj + b, t0 + budget)) return;
      if (performance.now() - t0 > budget) return;
    }
  HIERBA.ahead = true; // (all made: nothing to look at until the camera changes cell)
}
function updateHierba(force) {
  if (!HIERBA.on) return;
  const S = HIERBA.cell,
    p = camera.position,
    ci = Math.floor(p.x / S),
    cj = Math.floor(p.z / S);
  if (!force && ci === HIERBA.cx && cj === HIERBA.cz) {
    if (!HIERBA.ahead) hierbaAhead(ci, cj, 0.5);
    return;
  }
  HIERBA.ahead = false;
  HIERBA.cx = ci;
  HIERBA.cz = cj;
  const n = Math.ceil(HIERBA.radius / S),
    cnt = HIERBA.cnt || (HIERBA.cnt = [0, 0, 0, 0, 0, 0]),
    M = HIERBA.meshes;
  cnt.fill(0);
  for (let a = -n; a <= n; a++)
    for (let b = -n; b <= n; b++) {
      if ((a * a + b * b) * S * S > (HIERBA.radius + S) * (HIERBA.radius + S)) continue;
      const L = hierbaCell(ci + a, cj + b),
        far = HIERBA.veg && (a < -1 || a > 1 || b < -1 || b > 1) ? 3 : 0; // (v1.4.89: the far cards beyond the 3×3 cells)
      for (let k = 0; k < L.length; k++) {
        const t = L[k],
          kind = t[0] + far,
          m = M[kind];
        if (cnt[kind] >= m.instanceMatrix.count) continue;
        // (the same matrix as Object3D with rotation (0, turn, 0) and a uniform scale)
        const e = m.instanceMatrix.array,
          o = 16 * cnt[kind]++,
          sc = t[5],
          c = Math.cos(t[4]) * sc,
          sn = Math.sin(t[4]) * sc;
        e[o] = c;
        e[o + 1] = 0;
        e[o + 2] = -sn;
        e[o + 3] = 0;
        e[o + 4] = 0;
        e[o + 5] = sc;
        e[o + 6] = 0;
        e[o + 7] = 0;
        e[o + 8] = sn;
        e[o + 9] = 0;
        e[o + 10] = c;
        e[o + 11] = 0;
        e[o + 12] = t[1];
        e[o + 13] = t[2];
        e[o + 14] = t[3];
        e[o + 15] = 1;
      }
    }
  for (let i = 0; i < M.length; i++) {
    const m = M[i],
      A = m.instanceMatrix;
    m.count = cnt[i];
    A.clearUpdateRanges();
    if (cnt[i]) A.addUpdateRange(0, cnt[i] * 16);
    A.needsUpdate = true;
  }
}
