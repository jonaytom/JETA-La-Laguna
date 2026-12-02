// ============ Mobiliario que se rompe (v1.4.75) ============
// Jonay (3-nov, X −765, Y −536, el coche atravesando un banco: «los bancos no se deberían poder atravesar, quizá sí
// destrozarse si vas rápido y si no, como poco, chocar… habrá que hacer algunos elementos rompibles, cosas no muy grandes
// como bancos, señales de tráfico y cosas así»): the small things of the street (benches, litter bins, terrace tables,
// traffic signs) have their collision circles registered here (breakableAdd, while the city is built). A car that hits
// one at more than 30 km/h breaks it: its pieces are hidden (every instance standing at that spot, found once, the first
// time something breaks), its circles are taken away, a few pieces fly off and lie on the ground for some seconds, and
// the car loses some speed. Slower, it is a solid obstacle as before. The broken thing comes back after 90 s, when you are
// more than 60 m away. Nothing is made while playing: the pieces are a pool made with the first one registered
const BRK = { byCid: new Map(), list: [], grid: null, broken: [], bits: null, bi: 0, n: 0 };
const BRK_M4 = new THREE.Matrix4(),
  BRK_R = new THREE.Matrix4(),
  BRK_T = new THREE.Matrix4(),
  BRK_AX = new THREE.Vector3();
const BRK_BEND = { farola: 0.6 }; // the kinds that bend (and how far, radians) instead of disappearing
const BRK_V = 8.3; // m/s (30 km/h)
// the pieces each kind breaks into: [length, height, width, colour]
const BRK_KINDS = {
  banco: [
    [0.95, 0.07, 0.14, 0x8a5a32],
    [0.95, 0.07, 0.14, 0x8a5a32],
    [0.9, 0.07, 0.14, 0x7a4a2a],
    [0.9, 0.07, 0.14, 0x7a4a2a],
    [0.08, 0.45, 0.4, 0x22262a],
    [0.08, 0.45, 0.4, 0x22262a]
  ],
  papelera: [
    [0.35, 0.5, 0.06, 0x2f5d3a],
    [0.35, 0.5, 0.06, 0x2f5d3a],
    [0.3, 0.05, 0.3, 0x22262a]
  ],
  terraza: [
    [0.7, 0.04, 0.7, 0xf0efe9],
    [0.07, 0.7, 0.07, 0x1d1f21],
    [0.42, 0.05, 0.42, 0x2b2b2b],
    [0.42, 0.45, 0.04, 0x2b2b2b],
    [0.42, 0.05, 0.42, 0x2b2b2b],
    [0.42, 0.45, 0.04, 0x2b2b2b]
  ],
  // v1.4.78 (PENDIENTES: «las farolas y los semáforos, doblados en vez de rotos»): the lamp bends away from the car; only
  // the glass of the lamp flies
  farola: [
    [0.18, 0.02, 0.14, 0xfff0c0],
    [0.12, 0.02, 0.16, 0xfff0c0],
    [0.1, 0.02, 0.1, 0xfff0c0]
  ],
  senal: [
    [0.07, 1.3, 0.07, 0x9aa0a4],
    [0.07, 1.3, 0.07, 0x9aa0a4],
    [0.6, 0.6, 0.03, 0xc62828]
  ]
};
/** a thing that breaks: its kind (BRK_KINDS), where it stands and the ids of its collision circles (COL.addCirc/addBar) */
function breakableAdd(kind, x, z, cids) {
  const e = { kind, x, z, cids, inst: null, saved: null, t: 0, down: false };
  BRK.list.push(e);
  for (const id of cids) {
    BRK.byCid.set(id, e);
    COL.markBreakable(id);
  }
  return e;
}
function brkPool() {
  BRK.bits = [];
  const g = new THREE.BoxGeometry(1, 1, 1);
  for (let k = 0; k < 24; k++) {
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.7 }));
    m.visible = false;
    m.castShadow = true;
    m.userData.noMerge = true; // (it moves: never frozen nor joined, 05w_optimiza.js)
    m.userData.t = 0;
    m.userData.v = new THREE.Vector3();
    m.userData.w = new THREE.Vector3();
    m.userData.half = 0;
    scene.add(m);
    BRK.bits.push(m);
  }
}
// once, the first time something breaks: which instances (of every small InstancedMesh in the scene) stand at the spot of
// each registered thing (seat, legs, chairs, sunshade, the sign's pole and plates…), within 15 cm
function brkIndex() {
  BRK.grid = new Map();
  const key = (x, z) => Math.round(x * 4) * 100003 + Math.round(z * 4);
  for (const e of BRK.list) {
    const k = key(e.x, e.z);
    let l = BRK.grid.get(k);
    if (!l) BRK.grid.set(k, (l = []));
    l.push(e);
    e.inst = [];
  }
  const m4 = BRK_M4;
  scene.traverse((o) => {
    if (!o.isInstancedMesh || o.name === 'instSombra') return;
    const g = o.geometry;
    if (!g.boundingBox) g.computeBoundingBox();
    const b = g.boundingBox;
    if (b.max.y - b.min.y > 9 || b.max.x - b.min.x > 4.5 || b.max.z - b.min.z > 4.5) return; // (v1.4.78: up to 9 m high, the lamp posts)
    o.updateWorldMatrix(true, false);
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m4);
      m4.premultiply(o.matrixWorld);
      const x = m4.elements[12],
        z = m4.elements[14],
        cx = Math.round(x * 4),
        cz = Math.round(z * 4);
      for (let a = -1; a <= 1; a++)
        for (let c = -1; c <= 1; c++) {
          const l = BRK.grid.get((cx + a) * 100003 + cz + c);
          if (!l) continue;
          for (const e of l) if (hyp(e.x - x, e.z - z) < 0.15) e.inst.push(o, i);
        }
    }
  });
}
/** on: put it back as it was; off: hide it, or bend it towards (dx, dz) if its kind bends (BRK_BEND) */
function brkShow(e, on, dx = 0, dz = 0) {
  const L = e.inst,
    bend = !on && BRK_BEND[e.kind];
  if (!on) e.saved = new Float32Array(L.length * 8);
  if (bend) {
    // (the top turns towards where the car was going: about the axis up × direction, at the foot of the pole)
    const l = Math.hypot(dx, dz) || 1;
    BRK_AX.set(dz / l, 0, -dx / l);
    BRK_R.makeRotationAxis(BRK_AX, bend);
  }
  for (let k = 0; k < L.length; k += 2) {
    const o = L[k],
      a = o.instanceMatrix.array,
      i = L[k + 1] * 16;
    if (on) a.set(e.saved.subarray(k * 8, k * 8 + 16), i);
    else {
      e.saved.set(a.subarray(i, i + 16), k * 8);
      if (bend) {
        BRK_M4.fromArray(a, i);
        const px = a[i + 12],
          py = a[i + 13],
          pz = a[i + 14];
        BRK_T.makeTranslation(-px, -py, -pz);
        BRK_M4.premultiply(BRK_T).premultiply(BRK_R);
        BRK_T.makeTranslation(px, py, pz);
        BRK_M4.premultiply(BRK_T);
        BRK_M4.toArray(a, i);
      } else a.fill(0, i, i + 16);
    }
    o.instanceMatrix.needsUpdate = true;
    for (let p = o.parent; p && p !== scene; p = p.parent) if (p.isBundleGroup) p.needsUpdate = true; // (WebGPU: its draws are recorded)
  }
  for (const id of e.cids) {
    const o = id * 3;
    if (on) COL.moveCirc(id, e._cx[id], e._cz[id]);
    else {
      e._cx = e._cx || {};
      e._cz = e._cz || {};
      e._cx[id] = COL.circs[o];
      e._cz[id] = COL.circs[o + 1];
      COL.moveCirc(id, 1e7, 1e7);
    }
  }
}
/** a car hit the circle cid going at (vx, vz) before the hit: true if it broke the thing (the car goes on, slower) */
function breakTry(cid, car, vx, vz) {
  const e = BRK.byCid.get(cid);
  if (!e || e.down) return false;
  const v = hyp(vx, vz);
  if (v < BRK_V) return false;
  if (!BRK.grid) brkIndex();
  e.down = true;
  e.t = 0;
  BRK.n++;
  brkShow(e, false, vx, vz);
  BRK.broken.push(e);
  const y = heightAt(e.x, e.z);
  for (const P of BRK_KINDS[e.kind] || BRK_KINDS.banco) {
    const m = BRK.bits[BRK.bi++ % BRK.bits.length],
      u = m.userData;
    m.scale.set(P[0], P[1], P[2]);
    m.material.color.setHex(P[3]);
    m.position.set(e.x + (Math.random() - 0.5) * 0.8, y + 0.4 + Math.random() * 0.5, e.z + (Math.random() - 0.5) * 0.8);
    m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    u.v.set(
      vx * (0.5 + Math.random() * 0.4) + (Math.random() - 0.5) * 3,
      2.5 + Math.random() * 3,
      vz * (0.5 + Math.random() * 0.4) + (Math.random() - 0.5) * 3
    );
    u.w.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
    u.half = Math.min(P[0], P[1], P[2]) / 2;
    u.t = 7;
    m.visible = true;
  }
  car.vx = vx * 0.82;
  car.vz = vz * 0.82;
  car.health -= 1.5;
  if (car.driver === 'player') LOGROS.count('rotos'); // v1.4.76 (12n_logros.js)
  if (car.driver === 'player' && typeof AUDIO !== 'undefined' && AUDIO.crash) AUDIO.crash(Math.min(v * 0.35, 6));
  return true;
}
/** each frame: the flying pieces, and the broken things that come back */
function breakTick(dt) {
  if (!BRK.bits) return;
  for (const m of BRK.bits) {
    const u = m.userData;
    if (u.t <= 0) continue;
    u.t -= dt;
    if (u.t <= 0) {
      m.visible = false;
      continue;
    }
    const g = heightAt(m.position.x, m.position.z) + u.half;
    if (m.position.y > g + 0.01 || u.v.y > 0) {
      u.v.y -= 9.8 * dt;
      m.position.x += u.v.x * dt;
      m.position.y += u.v.y * dt;
      m.position.z += u.v.z * dt;
      m.rotation.x += u.w.x * dt;
      m.rotation.y += u.w.y * dt;
      m.rotation.z += u.w.z * dt;
      if (m.position.y < g) {
        // (lands: a bounce, then it lies flat)
        m.position.y = g;
        u.v.y = Math.abs(u.v.y) > 2 ? -u.v.y * 0.3 : 0;
        u.v.x *= 0.5;
        u.v.z *= 0.5;
        u.w.multiplyScalar(0.4);
        if (u.v.y === 0) {
          m.rotation.x = Math.round(m.rotation.x / (Math.PI / 2)) * (Math.PI / 2);
          m.rotation.z = Math.round(m.rotation.z / (Math.PI / 2)) * (Math.PI / 2);
        }
      }
    }
  }
  for (let k = BRK.broken.length - 1; k >= 0; k--) {
    const e = BRK.broken[k];
    e.t += dt;
    if (e.t < 90 || hyp(PLAYER.x - e.x, PLAYER.z - e.z) < 60) continue;
    brkShow(e, true);
    e.down = false;
    BRK.broken[k] = BRK.broken[BRK.broken.length - 1];
    BRK.broken.pop();
  }
}
brkPool(); // (at load: nothing is made while playing)
