// ============ underground car parks: Plaza del Cristo (under the big plaza, next to the market) and Avenida de La Trinidad ============
// Each one: a hall (floor, ceiling, columns, bays, lights, parked cars) at about -4 m, vehicle ramps that you can drive
// down from the street (open cutting + short covered mouth), and pedestrian stairwells with glass pavilions on the surface.
const UGC = []; // Underground columns and other fixed obstacles [x, z, r, y].
function ugcPush(x, z, r, y) {
  for (const c of UGC) {
    if (y !== undefined && c[3] !== undefined && Math.abs(y - c[3]) > 0.6) continue;
    /* only at the hall floor (not on the stairs above) */ const dx = x - c[0],
      dz = z - c[1];
    if (Math.abs(dx) > 4 || Math.abs(dz) > 4) continue;
    const d = hyp(dx, dz),
      m = c[2] + r;
    if (d < m && d > 1e-4) {
      x = c[0] + (dx / d) * m;
      z = c[1] + (dz / d) * m;
    }
  }
  return [x, z];
}
function inCut(x, z, m = 1.5) {
  for (const c of TCUTS) {
    const dx = c[2] - c[0],
      dz = c[3] - c[1],
      L2 = dx * dx + dz * dz || 1;
    const t = clamp(((x - c[0]) * dx + (z - c[1]) * dz) / L2, -0.15, 1.15);
    if (hyp(x - c[0] - dx * t, z - c[1] - dz * t) < c[4] + m) return true;
  }
  return false;
}
// v1.4.82 (Jonay, 2-dic, X −98, Y 49: «otro caminante sobre la nada»): people walked over the mouth of a car park ramp, at
// street level, over the hole. A person never steps into a hole of the ground (the cuttings of TCUTS: ramps, stairwells,
// trenches), except the passages' own (Aguere, 9600–9699), which are walked down by their stairs. Looked up in 20 m cells
let PED_HOLES = null;
function pedInHole(x, z) {
  if (!PED_HOLES) {
    PED_HOLES = new Map();
    TCUTS.forEach((c, i) => {
      if (c[5] >= 9600 && c[5] < 9700) return;
      const r = c[4] + 0.3;
      for (let gx = Math.floor((Math.min(c[0], c[2]) - r) / 20); gx <= Math.floor((Math.max(c[0], c[2]) + r) / 20); gx++)
        for (let gz = Math.floor((Math.min(c[1], c[3]) - r) / 20); gz <= Math.floor((Math.max(c[1], c[3]) + r) / 20); gz++) {
          const k = gx * 100003 + gz;
          let l = PED_HOLES.get(k);
          if (!l) PED_HOLES.set(k, (l = []));
          l.push(i);
        }
    });
  }
  const l = PED_HOLES.get(Math.floor(x / 20) * 100003 + Math.floor(z / 20));
  if (!l) return false;
  for (const i of l) {
    const c = TCUTS[i],
      dx = c[2] - c[0],
      dz = c[3] - c[1],
      L2 = dx * dx + dz * dz || 1,
      t = clamp(((x - c[0]) * dx + (z - c[1]) * dz) / L2, 0, 1);
    if (hyp(x - c[0] - dx * t, z - c[1] - dz * t) < c[4] + 0.2) return true;
  }
  return false;
}
const CARPARK_SRC = {};
const CARPARKS = [];
// before the terrain splat is painted: the car park polygon of the Plaza del Cristo is really a big paved square on top
function prepUndergroundAreas() {
  try {
    milagrosaPrep(); // v1.4.53 (05mm_milagrosa.js)
  } catch (e) {
    console.error('milagrosa prep', e);
  }
  const sq = DATA.AT.indexOf('square');
  for (const a of DATA.A)
    if (a[1] >= 0 && /Parking del Cristo/.test(STR[a[1]])) {
      CARPARK_SRC.cristo = a[2].slice();
      if (sq >= 0) a[0] = sq;
    }
}
function pcaFrame(c) {
  let cx = 0,
    cz = 0;
  const n = c.length / 2;
  for (let i = 0; i < c.length; i += 2) {
    cx += c[i];
    cz += c[i + 1];
  }
  cx /= n;
  cz /= n;
  let a = 0,
    b = 0,
    d = 0;
  for (let i = 0; i < c.length; i += 2) {
    const x = c[i] - cx,
      z = c[i + 1] - cz;
    a += x * x;
    b += x * z;
    d += z * z;
  }
  const ang = 0.5 * Math.atan2(2 * b, a - d);
  const ux = Math.cos(ang),
    uz = Math.sin(ang);
  let u0 = 1e9,
    u1 = -1e9,
    v0 = 1e9,
    v1 = -1e9;
  for (let i = 0; i < c.length; i += 2) {
    const x = c[i] - cx,
      z = c[i + 1] - cz;
    const u = x * ux + z * uz,
      v = -x * uz + z * ux;
    u0 = Math.min(u0, u);
    u1 = Math.max(u1, u);
    v0 = Math.min(v0, v);
    v1 = Math.max(v1, v);
  }
  return { cx, cz, ux, uz, u0, u1, v0, v1, W: (u, v) => [cx + ux * u - uz * v, cz + uz * u + ux * v] };
}
const PK = {};
function pkMats() {
  if (PK.ok) return PK;
  PK.ok = true;
  const c = mkCanvas(256, 256),
    x = c.getContext('2d');
  x.fillStyle = '#5d6063';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    x.fillStyle = `rgba(${Math.random() < 0.5 ? 255 : 0},${Math.random() < 0.5 ? 255 : 0},255,0.04)`;
    x.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const t = canvasTex(c);
  t.repeat.set(1, 1);
  PK.floor = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, emissive: 0x2a2c2e, emissiveIntensity: 1 });
  PK.ceil = new THREE.MeshStandardMaterial({ color: 0xb9b7b0, roughness: 0.95, emissive: 0x3b3a37, side: THREE.DoubleSide });
  PK.wall = new THREE.MeshStandardMaterial({ color: 0xd8d5cc, roughness: 0.9, emissive: 0x3a3936, side: THREE.DoubleSide });
  PK.col = new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.8, emissive: 0x403f3b });
  PK.stripe = new THREE.MeshStandardMaterial({ color: 0xf2c12e, roughness: 0.6, emissive: 0x3a2e08 });
  PK.line = new THREE.MeshBasicMaterial({ color: 0xf2f2f2 });
  PK.light = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf4f8ff, emissiveIntensity: 1.6 });
  PK.green = new THREE.MeshStandardMaterial({ color: 0x1f8a3c, emissive: 0x1f8a3c, emissiveIntensity: 0.9 });
  PK.blue = new THREE.MeshStandardMaterial({ color: 0x1d4f9c, roughness: 0.5, emissive: 0x0d2550, emissiveIntensity: 0.5 });
  PK.glass = new THREE.MeshStandardMaterial({
    color: 0xbfdbe6,
    roughness: 0.05,
    metalness: 0.2,
    transparent: true,
    opacity: 0.35,
    depthWrite: false
  });
  PK.steel = new THREE.MeshStandardMaterial({ color: 0x4d5357, roughness: 0.4, metalness: 0.6 });
  return PK;
}
function pkSignTex(text, bg = '#1d4f9c', fg = '#fff', w = 512, h = 128) {
  const c = mkCanvas(w, h),
    x = c.getContext('2d');
  x.fillStyle = bg;
  x.fillRect(0, 0, w, h);
  x.fillStyle = fg;
  x.font = `700 ${Math.round(h * 0.55)}px Oswald, sans-serif`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(text, w / 2, h / 2 + 2);
  return canvasTex(c, { repeat: false });
}
// hall: centre, axis u (length L) and v (width W = 31: bays | lane | double bays | lane | bays), floor height yF at the
// u- end. o (v0.76): y1 = floor height at the u+ end (a sloping hall: the long one of La Trinidad follows the avenue),
// density = share of bays with a parked car, deck = false when the caller lays one deck along a chain of halls
function buildHall(F, uc, L, yF, name, gaps, holes = [], o = {}) {
  // holes: [u0, u1, v0, v1] (hall frame) left open in the ceiling over the stairwells (v0.76)
  const M_ = pkMats();
  const g = new THREE.Group();
  const W = 31,
    H = 3.4,
    hl = L / 2,
    hw = W / 2;
  const { yAt, tilt, dens, P, ang, place } = buildHallPart1(o, yF, L, F, hl, uc, g);
  const tilted = (mesh) => {
    if (tilt) mesh.rotation.set(-tilt, mesh.rotation.y, 0, 'YXZ');
    return mesh;
  }; // follows the slope along u
  // floor + ceiling
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, L / Math.cos(tilt)), M_.floor);
  fl.rotation.x = -Math.PI / 2;
  const fg = new THREE.Group();
  fg.add(fl);
  tilted(place(fg, 0, yAt(0) + 0.12, 0));
  // v0.76 (Jonay): the ceiling in tiles, leaving open the shafts of the stairs (the slab used to cut the stairs in two:
  // a wall half way down seen from the plaza, and seen from above, a «floor» that hid the player up to the chest)
  {
    const us = [-hl, hl],
      vs = [-hw, hw];
    for (const h of holes) {
      us.push(clamp(h[0], -hl, hl), clamp(h[1], -hl, hl));
      vs.push(clamp(h[2], -hw, hw), clamp(h[3], -hw, hw));
    }
    const su = [...new Set(us)].sort((a, b) => a - b),
      sv = [...new Set(vs)].sort((a, b) => a - b);
    for (let i = 0; i + 1 < su.length; i++)
      for (let j = 0; j + 1 < sv.length; j++) {
        const u0 = su[i],
          u1 = su[i + 1],
          v0 = sv[j],
          v1 = sv[j + 1];
        if (u1 - u0 < 0.01 || v1 - v0 < 0.01) continue;
        const um = (u0 + u1) / 2,
          vm = (v0 + v1) / 2;
        if (holes.some((h) => um > h[0] && um < h[1] && vm > h[2] && vm < h[3])) continue;
        const ce = new THREE.Mesh(new THREE.PlaneGeometry(v1 - v0, (u1 - u0) / Math.cos(tilt)), M_.ceil);
        ce.rotation.x = Math.PI / 2;
        const cg = new THREE.Group();
        cg.add(ce);
        tilted(place(cg, um, yAt(um) + 0.12 + H, vm));
      }
  }
  // walls with gaps [side ('u+','u-','v+','v-'), centre, width]
  const wallSeg = (side, a, b) => {
    if (b - a < 0.05) return;
    const len = b - a,
      mid = (a + b) / 2;
    const alongU = side[0] === 'v';
    const m = new THREE.Mesh(new THREE.BoxGeometry(side[0] === 'u' ? len : 0.3, H, side[0] === 'u' ? 0.3 : len / Math.cos(tilt)), M_.wall);
    const um = side === 'u+' ? hl : side === 'u-' ? -hl : mid;
    const yb = yAt(um) + 0.12;
    if (side === 'v+') place(m, mid, yb + H / 2, hw);
    else if (side === 'v-') place(m, mid, yb + H / 2, -hw);
    else if (side === 'u+') place(m, hl, yb + H / 2, mid);
    else place(m, -hl, yb + H / 2, mid);
    if (alongU) tilted(m);
    // yellow-black band at bumper height
    const st = new THREE.Mesh(new THREE.BoxGeometry(side[0] === 'u' ? len : 0.32, 0.3, side[0] === 'u' ? 0.32 : len / Math.cos(tilt)), M_.stripe);
    st.position.copy(m.position);
    st.position.y = yb + 0.55;
    st.rotation.copy(m.rotation);
    g.add(st);
  };
  const { bayW, rows, uStart, uEnd, lines } = buildHallPart2(hl, hw, gaps, wallSeg, W);
  let nCars = 0;
  for (const [vc, face] of rows)
    for (let u = uStart; u <= uEnd + 0.01; u += bayW) {
      lines.push([u, vc]);
      if (u + bayW > uEnd + 0.01) continue;
      if (holes.some((h) => u + bayW > h[0] - 2 && u < h[1] + 2 && vc + 2.6 > h[2] && vc - 2.6 < h[3])) continue; // nobody parks under a stairwell
      if (Math.random() < dens) {
        const model = parkedModel();
        const [x, z] = P(u + bayW / 2, vc);
        const floor = yAt(u + bayW / 2) + 0.12;
        PARKED.slots.push({
          x,
          z,
          floor,
          h: ang + (face > 0 ? Math.PI / 2 : -Math.PI / 2),
          type: model ? model.id : 'compact',
          color: pickColor(model),
          alive: true
        });
        nCars++;
      }
    }
  buildHallPart3(lines, M_, place, yAt, ang, hl, tilted);
  // columns (between back-to-back bays) and light strips over the lanes
  for (let u = uStart; u <= uEnd; u += bayW * 3) {
    const yb = yAt(u) + 0.12;
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.55, H, 0.55), M_.col);
    place(c, u, yb + H / 2, 0);
    const [x, z] = P(u, 0);
    UGC.push([x, z, 0.4, yAt(u)]);
    for (const vc of [-10.4, 10.4]) {
      if (holes.some((h) => u > h[0] - 0.5 && u < h[1] + 0.5 && vc > h[2] - 0.5 && vc < h[3] + 0.5)) continue;
      const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, H, 0.5), M_.col);
      place(c2, u, yb + H / 2, vc);
      const [x2, z2] = P(u, vc);
      UGC.push([x2, z2, 0.35, yAt(u)]);
    }
  }
  const { sx } = buildHallPart4(name, hl, M_, tilted, place, yAt, H, hw);
  for (const q of gaps) {
    if (q[2] >= W - 0.5) continue;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), sx);
    const u = q[0] === 'u+' ? hl - 4 : q[0] === 'u-' ? -hl + 4 : q[1];
    const v = q[0][0] === 'u' ? q[1] : q[0] === 'v+' ? hw - 3 : -hw + 3;
    place(m, u, yAt(u) + 0.12 + H - 0.35, v, q[0] === 'u+' ? 0 : q[0] === 'u-' ? Math.PI : Math.PI / 2);
  }
  buildHallPart5(g, o, P, hl, yAt, W, hw, H);
  return { nCars, yAt };
}
/** (v1.1.7, code quality) part of buildHall: v0.76: the long hall of La Trinidad is ~1200 small pieces: fuse those without a texture into one mesh per material */
function buildHallPart5(g, o, P, hl, yAt, W, hw, H) {
  // v0.76: the long hall of La Trinidad is ~1200 small pieces: fuse those without a texture into one mesh per material
  g.updateMatrixWorld(true);
  const byMat = new Map();
  g.traverse((m) => {
    if (!m.isMesh || m.material.map) return;
    if (!byMat.has(m.material)) byMat.set(m.material, []);
    byMat.get(m.material).push(m);
  });
  for (const [mat, list] of byMat) {
    if (list.length < 2) continue;
    const mg = mergeGeos(
      list.map((m) => {
        const q = m.geometry.clone();
        q.applyMatrix4(m.matrixWorld);
        return q;
      })
    );
    for (const m of list) {
      m.parent.remove(m);
      m.geometry.dispose();
    }
    g.add(new THREE.Mesh(mg, mat));
  }
  scene.add(g);
  // v0.76 (Jonay: «no me deja correr por el carril principal»): one deck as wide as the hall, capped at the end walls.
  // With five overlapping strips the one picked changed across the lane and its clamp pushed you back to the side
  if (o.deck !== false) {
    const a = P(-hl + 0.4, 0),
      b = P(hl - 0.4, 0);
    TUNNEL_DECKS.push({
      type: 'path',
      pts: [
        [a[0], a[1], yAt(-hl + 0.4) + 0.12],
        [b[0], b[1], yAt(hl - 0.4) + 0.12]
      ],
      w: W,
      hw: hw - 0.15,
      road: true,
      tunnel: true,
      capped: true,
      ceil: H - 0.2,
      hall: true
    });
  }
}
/** (v1.1.7, code quality) part of buildHall: signs */
function buildHallPart4(name, hl, M_, tilted, place, yAt, H, hw) {
  for (const vl of [-7.25, 7.25])
    for (let u = -hl + 3; u < hl - 3; u += 5) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.06, 1.6), M_.light);
      tilted(place(l, u, yAt(u) + 0.12 + H - 0.05, vl));
    }
  // signs
  const sP = new THREE.MeshBasicMaterial({ map: pkSignTex('P  -1   ' + name.toUpperCase(), '#1d4f9c', '#fff', 1024, 128) });
  for (const s of [-1, 1]) {
    const u = s * hl * 0.5;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.75), sP);
    place(m, u, yAt(u) + 0.12 + 2.1, -hw + 0.2, -Math.PI / 2);
    const m2 = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.75), sP);
    place(m2, u, yAt(u) + 0.12 + 2.1, hw - 0.2, Math.PI / 2);
  }
  const sx = new THREE.MeshBasicMaterial({ map: pkSignTex('SALIDA  ►', '#1f8a3c', '#fff') });
  return { sx };
}
/** (v1.1.7, code quality) part of buildHall: lane arrows and centre dashes */
function buildHallPart3(lines, M_, place, yAt, ang, hl, tilted) {
  for (const [u, vc] of lines) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 5), M_.line);
    m.rotation.x = -Math.PI / 2;
    const q = new THREE.Group();
    q.add(m);
    place(q, u, yAt(u) + 0.135, vc);
    q.rotation.y = ang + Math.PI / 2;
  }
  // lane arrows and centre dashes
  for (const vl of [-7.25, 7.25])
    for (let u = -hl + 4; u < hl - 4; u += 6) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 2.6), M_.line);
      m.rotation.x = -Math.PI / 2;
      const q = new THREE.Group();
      q.add(m);
      tilted(place(q, u, yAt(u) + 0.135, vl));
    }
}
/** (v1.1.7, code quality) part of buildHall: bays: rows at v in [-15.5,-10.5], [-4, 0], [0, 4], [10.5, 15.5]; lanes at v = ±7.25 and cross lanes at both ends (7 m) */
function buildHallPart2(hl, hw, gaps, wallSeg, W) {
  for (const side of ['v+', 'v-', 'u+', 'u-']) {
    const ext = side[0] === 'v' ? hl : hw;
    const gs = gaps
      .filter((q) => q[0] === side)
      .map((q) => [q[1] - q[2] / 2, q[1] + q[2] / 2])
      .sort((p, q) => p[0] - q[0]);
    let a = -ext;
    for (const [s, e] of gs) {
      wallSeg(side, a, s);
      a = e;
    }
    wallSeg(side, a, ext);
  }
  // bays: rows at v in [-15.5,-10.5], [-4, 0], [0, 4], [10.5, 15.5]; lanes at v = ±7.25 and cross lanes at both ends (7 m)
  const openU = (s) => gaps.some((q) => q[0] === s && q[2] >= W - 0.5); // an end opening onto the next hall of a chain: bays and columns run on
  const bayW = 2.5,
    rows = [
      [-13, 1],
      [-2, -1],
      [2, 1],
      [13, -1]
    ];
  const uStart = -hl + (openU('u-') ? 1.5 : 7.5),
    uEnd = hl - (openU('u+') ? 1.5 : 7.5);
  const lines = [];
  return { bayW, rows, uStart, uEnd, lines };
}
/** (v1.1.7, code quality) part of buildHall */
function buildHallPart1(o, yF, L, F, hl, uc, g) {
  const y1 = o.y1 ?? yF,
    yAt = (u) => yF + (y1 - yF) * clamp((u + hl) / L, 0, 1),
    tilt = Math.atan2(y1 - yF, L),
    dens = o.density ?? 0.45;
  const P = (u, v) => F.W(uc + u, v);
  const ang = Math.atan2(F.ux, F.uz); // rotation.y so that local z = u
  const place = (mesh, u, y, v, rotY = 0) => {
    const [x, z] = P(u, v);
    mesh.position.set(x, y, z);
    mesh.rotation.y = ang + rotY;
    g.add(mesh);
    return mesh;
  };
  return { yAt, tilt, dens, P, ang, place };
}
function rampProfile(Lr, yF) {
  return (s, x, z) => lerp(heightAt(x, z), yF, smooth(0, 1, (s - 2) / Math.max(4, Lr - 8)));
}
// ramp from (x0,z0) on the surface to (x1,z1) inside the hall, built with the tunnel/cutting machinery
function buildRamp(x0, z0, x1, z1, yF, label, o = {}) {
  // o: w (width), wc (wall colour: the Indigo ones are blue)
  const Lr = hyp(x1 - x0, z1 - z0);
  const c = [x0, z0, x1, z1];
  const prof = rampProfile(Lr, yF);
  tunnelRoad(c, o.w || 6.8, 'asphalt', 8, prof, { H: 3.9, cover: 4.3, wc: o.wc, cutStreets: true });
  // entrance sign on a post at the top
  const M_ = pkMats();
  const dx = (x1 - x0) / Lr,
    dz = (z1 - z0) / Lr;
  // v1.4.47 (Jonay: «a la entrada de los parking ponle una valla o algo, porque si corro por el medio como para tirarme
  // me teleporta atrás a una esquina»): a steel railing on the edge of the slab over the tunnel mouth, where the ramp is
  // 4.3 m under the ground (tunnelRoad's cover), from wall to wall, with its collision
  {
    let s0 = -1;
    for (let s = 0; s <= Lr; s += 0.25) {
      const px = x0 + dx * s,
        pz = z0 + dz * s;
      if (heightAt(px, pz) - prof(s, px, pz) > 4.3) {
        s0 = s + 0.2;
        break;
      }
    }
    // (never across a street at ground level: auditRoadBarriers, prueba 1439)
    if (s0 > 0 && typeof roadBarrierHit === 'function') {
      const hw0 = (o.w || 6.8) / 2,
        mx0 = x0 + dx * s0,
        mz0 = z0 + dz * s0,
        g0 = heightAt(mx0, mz0);
      if (roadBarrierHit(mx0 - dz * hw0, mz0 + dx * hw0, mx0 + dz * hw0, mz0 - dx * hw0, g0 - 0.65, g0 + 1.0, -0.5)) s0 = -1;
    }
    if (s0 > 0) {
      const hw = (o.w || 6.8) / 2,
        mx = x0 + dx * s0,
        mz = z0 + dz * s0,
        ax = mx - dz * hw,
        az = mz + dx * hw,
        bx = mx + dz * hw,
        bz = mz - dx * hw,
        g = heightAt(mx, mz),
        rail = new THREE.Group(),
        len = hw * 2;
      for (const y of [0.55, 1.05]) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.05), M_.steel);
        r.position.y = y;
        rail.add(r);
      }
      const np = Math.max(2, Math.round(len / 1.3) + 1);
      for (let k = 0; k < np; k++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 0.06), M_.steel);
        p.position.set(-hw + (len * k) / (np - 1), 0.55, 0);
        rail.add(p);
      }
      rail.position.set(mx, g, mz);
      rail.rotation.y = Math.atan2(-dx, -dz); // (its local x across the ramp: (−dz, dx))
      rail.traverse((m) => m.isMesh && (m.castShadow = true));
      scene.add(rail);
      COL.addSeg(ax, az, bx, bz, g - 0.3, g + 1.2, 'barandilla de rampa');
    }
  }
  // v1.4.82 (Jonay, 2-dic, X −86, Y 48: «pon barandilla o algo para evitar que te tires a las bajadas de los parking»): a
  // railing along each side of the open cutting, from where it is 0,6 m deep to where the covered mouth starts
  {
    const hw = (o.w || 6.8) / 2 + 0.2;
    let sA = -1,
      sB = -1;
    for (let s = 0; s <= Lr; s += 0.5) {
      const px = x0 + dx * s,
        pz = z0 + dz * s,
        dep = heightAt(px, pz) - prof(s, px, pz);
      if (sA < 0 && dep > 0.6) sA = s;
      if (dep > 4.3) {
        sB = s;
        break;
      }
    }
    if (sA >= 0 && sB > sA + 1)
      for (const sd of [-1, 1]) {
        const ax = x0 + dx * sA - dz * hw * sd,
          az = z0 + dz * sA + dx * hw * sd,
          bx = x0 + dx * sB - dz * hw * sd,
          bz = z0 + dz * sB + dx * hw * sd;
        if (typeof roadBarrierHit === 'function' && roadBarrierHit(ax, az, bx, bz, heightAt(ax, az) - 0.65, heightAt(ax, az) + 1.0, -0.5)) continue;
        const len = hyp(bx - ax, bz - az),
          rail = new THREE.Group();
        for (const y of [0.55, 1.05]) {
          const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.05), M_.steel);
          r.position.y = y;
          rail.add(r);
        }
        const np = Math.max(2, Math.round(len / 1.3) + 1);
        for (let k = 0; k < np; k++) {
          const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 0.06), M_.steel);
          p.position.set(-len / 2 + (len * k) / (np - 1), 0.55, 0);
          rail.add(p);
        }
        const mx = (ax + bx) / 2,
          mz = (az + bz) / 2;
        rail.position.set(mx, Math.min(heightAt(ax, az), heightAt(bx, bz)), mz);
        rail.rotation.y = Math.atan2(-dx, -dz) + Math.PI / 2;
        rail.traverse((m) => m.isMesh && (m.castShadow = true));
        scene.add(rail);
        COL.addSeg(ax, az, bx, bz, heightAt(mx, mz) - 0.3, heightAt(mx, mz) + 1.2, 'barandilla de rampa');
      }
  }
  const so = (o.w || 6.8) / 2 + 0.8;
  let px = x0 - dz * so,
    pz = z0 + dx * so;
  if (onCarriagewayEarly(px, pz, 0.4) || inAnyBuilding(px, pz)) {
    px = x0 + dz * so;
    pz = z0 - dx * so;
  }
  if (onCarriagewayEarly(px, pz, 0.4) || inAnyBuilding(px, pz)) return;
  /* v0.68: the post never on a carriageway (auditor) */ const y = heightAt(px, pz);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 8), M_.steel);
  post.position.set(px, y + 1.6, pz);
  scene.add(post);
  const sg = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 1.1, 0.08),
    new THREE.MeshStandardMaterial({ map: pkSignTex('P', '#1d4f9c', '#fff', 128, 128), roughness: 0.5 })
  );
  sg.position.set(px, y + 3.0, pz);
  sg.rotation.y = Math.atan2(-dx, -dz);
  scene.add(sg);
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.45), new THREE.MeshBasicMaterial({ map: pkSignTex(label, '#1d4f9c', '#fff', 512, 96) }));
  lb.position.set(px, y + 2.2, pz);
  lb.rotation.y = Math.atan2(-dx, -dz);
  scene.add(lb);
  {
    const lb2 = lb.clone();
    lb2.rotation.y += Math.PI;
    scene.add(lb2);
  } // v0.62: readable from both sides (DoubleSide showed it mirrored)
  COL.addCirc(px, pz, 0.12);
}
// v1.4.82 (Jonay, 2-dic, X −121, Y 91 y X −124, Y 99: «cuando bajas te tocas la cabeza con la pared aunque pasa»): the
// shaft stopped 2,2 m before the foot of the stairs, and there the slab was under 2 m over the steps. Now it is open to
// 0,5 m from the foot (the terrain hole too, TCUTS)
const STAIR_OPEN = 0.95; // fraction of the stair under the open shaft
// the ceiling hole of a stairwell, in a hall frame F (u along the hall, uc its centre): [u0, u1, v0, v1]
function stairHole(F, uc, x0, z0, ux, uz) {
  const L = 10,
    toU = (x, z) => (x - F.cx) * F.ux + (z - F.cz) * F.uz - uc,
    toV = (x, z) => -(x - F.cx) * F.uz + (z - F.cz) * F.ux;
  const a = [x0 - ux * 0.6, z0 - uz * 0.6],
    b = [x0 + ux * (L * STAIR_OPEN + 0.3), z0 + uz * (L * STAIR_OPEN + 0.3)],
    w = 1.35;
  const ua = [toU(...a), toU(...b)],
    va = [toV(...a), toV(...b)];
  return [
    Math.min(...ua) - (Math.abs(uz * F.ux - ux * F.uz) > 0.5 ? w : 0),
    Math.max(...ua) + (Math.abs(uz * F.ux - ux * F.uz) > 0.5 ? w : 0),
    Math.min(...va) - (Math.abs(ux * F.ux + uz * F.uz) > 0.5 ? w : 0),
    Math.max(...va) + (Math.abs(ux * F.ux + uz * F.uz) > 0.5 ? w : 0)
  ];
}
// pedestrian stairwell: a glass pavilion on the surface over a stair that goes down into the hall
function buildStairwell(x0, z0, ux, uz, yF, corr) {
  const { M_, L, g0, x1, z1, ang } = buildStairwellPart1(x0, z0, ux, uz, yF, corr);
  const { g } = buildStairwellPart2(x0, ux, z0, uz, x1, z1, ang, yF);
  const n = Math.ceil((g0 - yF) / 0.18);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const st = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, L / n + 0.03), M_.col);
    st.position.set(0, lerp(g0, yF + 0.12, t) - 0.09, -L / 2 + t * L);
    g.add(st);
  }
  for (const s of [-1, 1]) {
    const wl = new THREE.Mesh(new THREE.BoxGeometry(0.15, g0 - yF + 1, L), M_.wall);
    wl.position.set(s * 1.25, (g0 + yF) / 2, 0);
    g.add(wl);
  }
  // v0.76: the shaft is open up to STAIR_OPEN of its length (where the hole in the ground ends); a lintel closes the gap
  // between the car park's ceiling and the ground beyond it
  {
    const yc = yF + 0.12 + 3.4,
      hh = g0 - yc;
    if (hh > 0.2) {
      const ln = new THREE.Mesh(new THREE.BoxGeometry(2.5, hh, 0.3), M_.wall);
      ln.position.set(0, yc + hh / 2, -L / 2 + L * STAIR_OPEN + 0.15);
      g.add(ln);
    }
  }
  // v1.4.82 (Jonay: «las casetas de parking ciérralas, que parece que te puedes colar por detrás… y se ve el subsuelo desde
  // arriba; haz una caseta con una entrada y su escalera»): a closed hut over the whole shaft: walls on both sides and at
  // the back, a roof, the entrance at the top of the stairs with the «P» over it. (Before: a glass box over half of it)
  const gy = g0,
    z0L = -L / 2 - 0.3, // the front (entrance) and the back of the hut, local
    z1L = L / 2 - 0.2,
    hl = z1L - z0L,
    zc = (z0L + z1L) / 2,
    H = 2.6;
  for (const sd of [-1, 1]) {
    const wl = new THREE.Mesh(new THREE.BoxGeometry(0.15, H, hl), M_.wall);
    wl.position.set(sd * 1.42, gy + H / 2, zc);
    g.add(wl);
  }
  const back = new THREE.Mesh(new THREE.BoxGeometry(3.0, H, 0.15), M_.wall);
  back.position.set(0, gy + H / 2, z1L);
  g.add(back);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.15, hl + 0.4), M_.steel);
  roof.position.set(0, gy + H + 0.08, zc);
  g.add(roof);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: pkSignTex('P', '#1d4f9c', '#fff', 128, 128) }));
  sg.position.set(0, gy + H - 0.55, z0L - 0.01);
  sg.rotation.y = Math.PI;
  g.add(sg);
  scene.add(g);
  // the hut's walls: nobody walks into the hole from the sides or the back
  const wx = (lx, lz) => [(x0 + x1) / 2 + ux * lz + uz * lx, (z0 + z1) / 2 + uz * lz - ux * lx];
  for (const sd of [-1, 1]) COL.addSeg(...wx(sd * 1.42, z0L), ...wx(sd * 1.42, z1L));
  COL.addSeg(...wx(-1.42, z1L), ...wx(1.42, z1L));
}
/** (v1.1.7, code quality) part of buildStairwell: keep the foot of the stairs clear: no parked cars under / in front of the stairwell */
function buildStairwellPart2(x0, ux, z0, uz, x1, z1, ang, yF) {
  // keep the foot of the stairs clear: no parked cars under / in front of the stairwell
  {
    const sx = x0 - ux,
      sz = z0 - uz,
      ex = x1 + ux * 4,
      ez = z1 + uz * 4,
      L2 = (ex - sx) ** 2 + (ez - sz) ** 2;
    for (const slot of PARKED.slots) {
      if (slot.floor === undefined || Math.abs(slot.floor - yF) > 0.75) continue;
      const t = clamp(((slot.x - sx) * (ex - sx) + (slot.z - sz) * (ez - sz)) / L2, 0, 1);
      if (hyp(slot.x - sx - (ex - sx) * t, slot.z - sz - (ez - sz) * t) < 4) slot.alive = false;
    }
  }
  TCUTS.push([x0 - ux * 0.3, z0 - uz * 0.3, x1 - ux * 0.5, z1 - uz * 0.5, 1.35, 9000 + TCUTS.length]);
  const g = new THREE.Group();
  g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
  g.rotation.y = ang;
  return { g };
}
/** (v1.1.7, code quality) part of buildStairwell: underground corridor from the foot of the stairs to the hall */
function buildStairwellPart1(x0, z0, ux, uz, yF, corr) {
  const M_ = pkMats();
  const L = 10,
    g0 = heightAt(x0, z0);
  const x1 = x0 + ux * L,
    z1 = z0 + uz * L;
  const ang = Math.atan2(ux, uz);
  const dpts = [
    [x0 - ux * 0.5, z0 - uz * 0.5, g0 - 0.1],
    [x1, z1, yF + 0.12],
    [x1 + ux * 1.5, z1 + uz * 1.5, yF + 0.12]
  ];
  if (corr) {
    // underground corridor from the foot of the stairs to the hall
    const cx0 = x1 + ux * 1.5,
      cz0 = z1 + uz * 1.5,
      cx1 = corr[0],
      cz1 = corr[1];
    dpts.push([cx1, cz1, yF + 0.12]);
    const cl = hyp(cx1 - cx0, cz1 - cz0),
      ca = Math.atan2(cx1 - cx0, cz1 - cz0);
    const cg = new THREE.Group();
    cg.position.set((cx0 + cx1) / 2, 0, (cz0 + cz1) / 2);
    cg.rotation.y = ca;
    const fl = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, cl + 2.6), M_.col);
    fl.position.y = yF + 0.07;
    cg.add(fl);
    const ce = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, cl + 2.6), M_.ceil);
    ce.position.y = yF + 2.75;
    cg.add(ce);
    for (const sd of [-1, 1]) {
      const wl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.7, cl + 2.6), M_.wall);
      wl.position.set(sd * 1.32, yF + 1.45, 0);
      cg.add(wl);
    }
    const lt = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, cl * 0.8), M_.light);
    lt.position.y = yF + 2.68;
    cg.add(lt);
    scene.add(cg);
  }
  TUNNEL_DECKS.push({ type: 'path', pts: dpts, w: 2.4, hw: 1.0, tunnel: true, ceil: 2.6 });
  return { M_, L, g0, x1, z1, ang };
}
function buildCarParks() {
  // ---- Plaza del Cristo
  const c = CARPARK_SRC.cristo;
  if (c) {
    const F = pcaFrame(c);
    const uLen = F.u1 - F.u0;
    const uc = (F.u0 + F.u1) / 2 - 0;
    const vc = (F.v0 + F.v1) / 2;
    const F2 = { ...F, cx: F.W(0, vc)[0], cz: F.W(0, vc)[1] };
    F2.W = (u, v) => [F2.cx + F.ux * u - F.uz * v, F2.cz + F.uz * u + F.ux * v];
    const L = clamp(uLen - 2 * 34, 36, 80);
    let gmin = 1e9;
    for (let u = -L / 2; u <= L / 2; u += 6)
      for (let v = -15; v <= 15; v += 5) {
        const [x, z] = F2.W(uc + u, v);
        gmin = Math.min(gmin, heightAt(x, z));
      }
    const yF = gmin - 5.4; // deep enough for a tall ramp mouth (cars used to scrape the lintel)
    const gaps = [
      ['u+', 7.25, 8.6],
      ['u-', -7.25, 8.6],
      ['v+', -L / 4, 2.6],
      ['v-', L / 4, 2.6]
    ];
    const SW = [
      [-L / 4, 13.8, 1],
      [L / 4, -13.8, -1]
    ].map(([u, v, d]) => {
      const p = F2.W(uc + u - d * 5, v);
      return [p[0], p[1], F.ux * d, F.uz * d];
    });
    const r = buildHall(
      F2,
      uc,
      L,
      yF,
      'Plaza del Cristo',
      gaps,
      SW.map((q) => stairHole(F2, uc, ...q))
    );
    // vehicle ramps from both ends of the plaza (one each way, both usable)
    for (const [s, v] of [
      [1, 7.25],
      [-1, -7.25]
    ]) {
      const top = F2.W(uc + s * (L / 2 + 42), v),
        bot = F2.W(uc + s * (L / 2 - 3.5), v);
      buildRamp(top[0], top[1], bot[0], bot[1], yF, s > 0 ? 'ENTRADA · SALIDA' : 'PARKING DEL CRISTO');
    }
    // stairwells: pavilions over the plaza, stairs going down to the side aisles
    for (const q of SW) buildStairwell(q[0], q[1], q[2], q[3], yF);
    CARPARKS.push({ name: 'Parking del Cristo', x: F2.cx, z: F2.cz, F: F2, uc, L, yF });
    // the plaza on top: rows of Indian laurels, benches and lanterns around the edge, open centre for fairs
    const per = [];
    for (let i = 0; i < c.length; i += 2) per.push([c[i], c[i + 1]]);
    let acc0 = 0;
    for (let i = 0; i < per.length; i++) {
      const a = per[i],
        b = per[(i + 1) % per.length];
      const Ls = hyp(b[0] - a[0], b[1] - a[1]);
      if (Ls < 1) continue;
      const nx = -(b[1] - a[1]) / Ls,
        nz = (b[0] - a[0]) / Ls;
      for (let s = 9 - (acc0 % 9); s < Ls; s += 9) {
        let x = a[0] + ((b[0] - a[0]) * s) / Ls,
          z = a[1] + ((b[1] - a[1]) * s) / Ls;
        let px = x + nx * 5,
          pz = z + nz * 5;
        if (!pip(px, pz, c)) {
          px = x - nx * 5;
          pz = z - nz * 5;
        }
        if (!pip(px, pz, c) || onCarriagewayEarly(px, pz)) continue;
        if (Math.random() < 0.85) TREES.push([px, pz, 0, rnd(1.0, 1.25), 1]);
        const bx = px + ((b[0] - a[0]) / Ls) * 4.5,
          bz = pz + ((b[1] - a[1]) / Ls) * 4.5;
        if (Math.random() < 0.5) PLAZA_PROPS.push(['bench', bx, bz, Math.atan2(nx, nz)]);
        else LAMPS.push([bx, bz, Math.atan2(nx, nz), true]);
      }
      acc0 += Ls;
    }
    PLAZA_PROPS.push(['kiosk', ...F2.W(uc, 0)]);
  }
  // ---- v1.4.53: Plaza de la Milagrosa and its car park (05mm_milagrosa.js)
  try {
    buildMilagrosa();
  } catch (e) {
    console.error('milagrosa', e);
  }
  // ---- Avenida de La Trinidad: two Indigo car parks (v0.68, 05u_trinidad.js)
  try {
    trinidadParking();
  } catch (e) {
    console.error('trinidad parking', e);
  }
  console.log('car parks', CARPARKS.map((c) => c.name).join(', '), 'ugc', UGC.length);
}
// simple props for the plaza (benches and a kiosk), built after the scenery is ready
const PLAZA_PROPS = [];
function buildPlazaProps() {
  const wood = M(0x7a4a2a, 0.8),
    iron = M(0x2e3236, 0.5, 0.5),
    white = M(0xf2efe8, 0.8),
    green = M(0x2f6b3a, 0.6);
  for (const p of PLAZA_PROPS) {
    if (inCut(p[1], p[2], 1.2)) continue;
    const g = new THREE.Group();
    if (p[0] === 'bench') {
      const s = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.45), wood);
      s.position.y = 0.45;
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 0.06), wood);
      b.position.set(0, 0.7, -0.2);
      g.add(s, b);
      for (const k of [-0.8, 0.8]) {
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.45), iron);
        l.position.set(k, 0.22, 0);
        g.add(l);
      }
      g.rotation.y = p[3] || 0;
      COL.addCirc(p[1], p[2], 0.5);
    } else if (p[0] === 'kiosk') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 2.6, 8), white);
      base.position.y = 1.3;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.2, 8), green);
      roof.position.y = 3.2;
      g.add(base, roof);
      COL.addCirc(p[1], p[2], 1.9);
    }
    g.position.set(p[1], heightAt(p[1], p[2]), p[2]);
    g.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    scene.add(g);
  }
}
