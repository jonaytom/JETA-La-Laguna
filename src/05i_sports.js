// ============ sports: football pitches, futsal & basketball courts, stadium stands, indoor halls ============
function courtCanvas(kind, len, wid) {
  const W = 512,
    H = Math.max(64, Math.round((512 * wid) / len));
  const { c, x, k, line, R, circ } = courtCanvasPart1(W, H, len);
  const m = 1.5; // margin
  const PL = len - 2 * m,
    PW = wid - 2 * m;
  if (kind === 'f11' || kind === 'f7') {
    for (let i = 0; i < 12; i++) {
      x.fillStyle = i % 2 ? '#3f8a3a' : '#4a9a42';
      x.fillRect((i * W) / 12, 0, W / 12 + 1, H);
    }
    noiseOverlay(x, W, H, 10);
    line('#f4f4ee', 0.12 * k);
    R(m, m, PL, PW);
    x.beginPath();
    x.moveTo((len / 2) * k, m * k);
    x.lineTo((len / 2) * k, (wid - m) * k);
    x.stroke();
    const cc = kind === 'f11' ? 9.15 : 6;
    circ(len / 2, wid / 2, cc);
    const pa = kind === 'f11' ? [16.5, 40.3] : [12, 26],
      ga = kind === 'f11' ? [5.5, 18.3] : [5, 12];
    for (const s of [0, 1]) {
      const u0 = s ? len - m - pa[0] : m;
      R(u0, wid / 2 - pa[1] / 2, pa[0], pa[1]);
      const g0 = s ? len - m - ga[0] : m;
      R(g0, wid / 2 - ga[1] / 2, ga[0], ga[1]);
      x.fillStyle = '#f4f4ee';
      x.fillRect((s ? len - m - (kind === 'f11' ? 11 : 9) : m + (kind === 'f11' ? 11 : 9)) * k - 2, (wid / 2) * k - 2, 4, 4);
    }
  } else if (kind === 'fs' || kind === 'multi') {
    x.fillStyle = '#2f6fa8';
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#3b8a55';
    x.fillRect(m * k, m * k, PL * k, PW * k);
    noiseOverlay(x, W, H, 8);
    line('#f4f4ee', 0.08 * k);
    R(m, m, PL, PW);
    x.beginPath();
    x.moveTo((len / 2) * k, m * k);
    x.lineTo((len / 2) * k, (wid - m) * k);
    x.stroke();
    circ(len / 2, wid / 2, 3);
    for (const s of [0, 1]) {
      const u = s ? len - m : m;
      x.beginPath();
      x.arc(u * k, (wid / 2 - 1.5) * k, 6 * k, s ? Math.PI : -Math.PI / 2, s ? Math.PI * 1.5 : 0);
      x.stroke();
      x.beginPath();
      x.arc(u * k, (wid / 2 + 1.5) * k, 6 * k, s ? Math.PI / 2 : 0, s ? Math.PI : Math.PI / 2);
      x.stroke();
      x.beginPath();
      x.moveTo((s ? u - 6 : u + 6) * k, (wid / 2 - 1.5) * k);
      x.lineTo((s ? u - 6 : u + 6) * k, (wid / 2 + 1.5) * k);
      x.stroke();
    }
    if (kind === 'multi') {
      line('#f5c518', 0.06 * k);
      for (const s of [0, 1]) {
        const u = s ? len - m : m;
        R(s ? u - 5.8 : u, wid / 2 - 2.45, 5.8, 4.9);
        circ(s ? u - 1.6 : u + 1.6, wid / 2, 6.75, s ? Math.PI / 2 : -Math.PI / 2, s ? Math.PI * 1.5 : Math.PI / 2);
      }
    }
  } else {
    // basketball
    x.fillStyle = '#b5552f';
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#2f5f9a';
    noiseOverlay(x, W, H, 8);
    line('#f4f4ee', 0.06 * k);
    R(m, m, PL, PW);
    x.beginPath();
    x.moveTo((len / 2) * k, m * k);
    x.lineTo((len / 2) * k, (wid - m) * k);
    x.stroke();
    circ(len / 2, wid / 2, 1.8);
    for (const s of [0, 1]) {
      const u = s ? len - m : m;
      x.fillStyle = '#2f5f9a';
      x.fillRect((s ? u - 5.8 : u) * k, (wid / 2 - 2.45) * k, 5.8 * k, 4.9 * k);
      R(s ? u - 5.8 : u, wid / 2 - 2.45, 5.8, 4.9);
      circ(s ? u - 1.6 : u + 1.6, wid / 2, Math.min(6.75, PW / 2 - 0.3), s ? Math.PI / 2 : -Math.PI / 2, s ? Math.PI * 1.5 : Math.PI / 2);
    }
  }
  return canvasTex(c, { repeat: false });
}
/** (v1.1.7, code quality) part of courtCanvas */
function courtCanvasPart1(W, H, len) {
  const c = mkCanvas(W, H),
    x = c.getContext('2d');
  const k = W / len; // px per metre
  const line = (col, w = 2) => {
    x.strokeStyle = col;
    x.lineWidth = Math.max(1.5, w);
  };
  const R = (u, v, w, h) => x.strokeRect(u * k, v * k, w * k, h * k);
  const circ = (u, v, r, a0 = 0, a1 = 7) => {
    x.beginPath();
    x.arc(u * k, v * k, r * k, a0, a1);
    x.stroke();
  };
  return { c, x, k, line, R, circ };
}
function noiseOverlay(x, W, H, a) {
  for (let i = 0; i < (W * H) / 60; i++) {
    x.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${a / 255})`;
    x.fillRect(Math.random() * W, Math.random() * H, 2, 2);
  }
}
let chainTex = null;
function chainLink() {
  if (chainTex) return chainTex;
  const c = mkCanvas(64, 64),
    x = c.getContext('2d');
  x.clearRect(0, 0, 64, 64);
  x.strokeStyle = 'rgba(190,200,205,0.9)';
  x.lineWidth = 1.4;
  for (let i = -64; i < 128; i += 12) {
    x.beginPath();
    x.moveTo(i, 0);
    x.lineTo(i + 64, 64);
    x.stroke();
    x.beginPath();
    x.moveTo(i, 64);
    x.lineTo(i + 64, 0);
    x.stroke();
  }
  chainTex = canvasTex(c);
  return chainTex;
}
const SPORTS = { pitches: [], halls: [] };
// v0.65: the pitches and courts as rectangles, worked out before trees, lamps and street furniture are placed, so none of
// them ends up in the middle of a game (Jonay). Also fixes the kind of each one (same court every game).
let PITCH_RECTS = null;
// v0.85.1 (Jonay's rule: courts never on top of each other or crossing, with room between them): do two courts' rectangles,
// each grown by m metres, touch? (separating axes: the two axes of each rectangle)
function rectCorners(P, m) {
  const F = P.F,
    C = [];
  for (const u of [F.u0 - m, F.u1 + m]) for (const v of [F.v0 - m, F.v1 + m]) C.push([P.cx + u * F.ux + v * F.vx, P.cz + u * F.uz + v * F.vz]);
  return C;
}
function rectsOverlap(A, B, m) {
  const ca = rectCorners(A, m),
    cb = rectCorners(B, m);
  for (const F of [A.F, B.F])
    for (const [ax, az] of [
      [F.ux, F.uz],
      [F.vx, F.vz]
    ]) {
      let a0 = 1e9,
        a1 = -1e9,
        b0 = 1e9,
        b1 = -1e9;
      for (const p of ca) {
        const d = p[0] * ax + p[1] * az;
        a0 = Math.min(a0, d);
        a1 = Math.max(a1, d);
      }
      for (const p of cb) {
        const d = p[0] * ax + p[1] * az;
        b0 = Math.min(b0, d);
        b1 = Math.max(b1, d);
      }
      if (a1 < b0 || b1 < a0) return false;
    }
  return true;
}
function pitchRects() {
  if (PITCH_RECTS) return PITCH_RECTS;
  PITCH_RECTS = [];
  for (const a of DATA.A) {
    if (DATA.AT[a[0]] !== 'pitch') continue;
    const c2 = a[2];
    const pts = [];
    for (let i = 0; i < c2.length; i += 2) pts.push([c2[i], c2[i + 1]]);
    if (pts.length < 3) continue;
    let cx = 0,
      cz = 0;
    for (const p of pts) {
      cx += p[0];
      cz += p[1];
    }
    cx /= pts.length;
    cz /= pts.length;
    const F = axisFrame(pts, cx, cz);
    const len = F.u1 - F.u0,
      wid = F.v1 - F.v0;
    if (len < 12 || wid < 8) continue;
    const area = len * wid;
    const h = Math.abs(Math.sin(cx * 12.9898 + cz * 78.233) * 43758.5453) % 1; // stable «random» per court
    const kind = area > 4800 ? 'f11' : area > 1600 ? 'f7' : area > 560 ? (h < 0.55 ? 'multi' : 'fs') : 'bb';
    let r = 0;
    for (const p of pts) r = Math.max(r, hyp(p[0] - cx, p[1] - cz));
    PITCH_RECTS.push({ cx, cz, F, kind, len, wid, r, pts, area });
  }
  // v0.66: two courts drawn on top of each other (OSM maps the court and the multi-sport area too, e.g. Colegio Máyex):
  // keep the bigger one only
  PITCH_RECTS.sort((a, b) => b.area - a.area);
  const keep = [];
  for (const P of PITCH_RECTS) {
    const inBig = keep.some((Q) => {
      const u = (P.cx - Q.cx) * Q.F.ux + (P.cz - Q.cz) * Q.F.uz,
        v = (P.cx - Q.cx) * Q.F.vx + (P.cz - Q.cz) * Q.F.vz;
      return u > Q.F.u0 && u < Q.F.u1 && v > Q.F.v0 && v < Q.F.v1;
    });
    if (!inBig && !keep.some((Q) => rectsOverlap(P, Q, 1.5))) keep.push(P);
  }
  PITCH_RECTS = keep;
  return PITCH_RECTS;
}
// v1.4.50 (Jonay, X 208, Y 1113: «aquí se sale el campo de fútbol… si no cabe, reduce sus proporciones»): a pitch or court
// whose rectangle (with its fence) runs onto a carriageway shrinks about its centre, keeping its proportions, until it
// does not (down to 60 %)
function fitPitches() {
  let shrunk = 0;
  for (const P of pitchRects()) {
    const F = P.F,
      cu = (F.u0 + F.u1) / 2,
      cv = (F.v0 + F.v1) / 2,
      e = P.area >= 1700 ? 2.4 : 1.2;
    const hits = (k) => {
      const u0 = cu - (cu - F.u0) * k - e,
        u1 = cu + (F.u1 - cu) * k + e,
        v0 = cv - (cv - F.v0) * k - e,
        v1 = cv + (F.v1 - cv) * k + e;
      const nu = Math.max(4, Math.ceil((u1 - u0) / 3)),
        nv = Math.max(4, Math.ceil((v1 - v0) / 3));
      for (let i = 0; i <= nu; i++)
        for (const v of [v0, v1]) {
          const [x, z] = F.W(u0 + ((u1 - u0) * i) / nu, v);
          if (onCarriagewayEarly(x, z, 0.2)) return true;
        }
      for (let i = 0; i <= nv; i++)
        for (const u of [u0, u1]) {
          const [x, z] = F.W(u, v0 + ((v1 - v0) * i) / nv);
          if (onCarriagewayEarly(x, z, 0.2)) return true;
        }
      return false;
    };
    let k = 1;
    try {
      while (k > 0.6 && hits(k)) k -= 0.05;
    } catch (err) {
      k = 1; // (the roads not ready yet)
    }
    if (k < 0.999) {
      P.F = Object.assign({}, F, {
        u0: cu - (cu - F.u0) * k,
        u1: cu + (F.u1 - cu) * k,
        v0: cv - (cv - F.v0) * k,
        v1: cv + (F.v1 - cv) * k
      });
      P.len *= k;
      P.wid *= k;
      P.area *= k * k;
      P.shrink = k;
      shrunk++;
    }
  }
  window.__camposEncogidos = shrunk; // (tests)
}
// v1.4.50/51 (Jonay, X 1969, Y 1281: «hiciste el campo de fútbol irregular, en bajada… eso no puede pasar en un campo de
// fútbol, ni en este ni en ninguno»; 1.4.51, C. Tacoronte y X 892, Y 2496: «subiste la carretera… en realidad lo que va es
// por debajo, el campo de fútbol tras un muro a unos metros por debajo de la carretera»; «los campos así, en una subida,
// deben excavar el terreno, no flotar sobre él… desde el punto más bajo hay que recortar la tierra para que no siga
// subiendo, de modo que quede un muro por la parte más alta con un desnivel para que se vea el campo debajo»): every pitch
// and court is flat at the height of the LOWEST point of its ground (with its fence strip). Where the ground is higher,
// it is dug out: the terrain is cut there (the same cuts as the trenches: the relief is not moved, its 16 m squares
// would drag the streets beside), heightAt gives the floor inside (SUNK), and a straight retaining wall goes up to the
// ground outside, with the fence on top. PITCH_Y: the floor of the pitch being built
let PITCH_Y = null;
const pitchGround = (x, z) => heightAt(x, z); // (the fence, gates and lights stand on the ground: outside, it is the higher one)
const pitchFloor = (x, z) => (PITCH_Y === null ? heightAt(x, z) : PITCH_Y);
let SUNK_GID = 7000;
function pitchTerrace(P) {
  const F = P.F,
    e = P.area >= 1700 ? 2.7 : 1.5,
    W = (u, v) => [P.cx + F.ux * u + F.vx * v, P.cz + F.uz * u + F.vz * v];
  let u0 = F.u0 - e,
    u1 = F.u1 + e,
    v0 = F.v0 - e,
    v1 = F.v1 + e;
  let h = 1e9,
    top = -1e9;
  for (let u = u0; u <= u1 + 0.01; u += 2)
    for (let v = v0; v <= v1 + 0.01; v += 2) {
      const [x, z] = W(Math.min(u, u1), Math.min(v, v1)),
        g = heightAt(x, z);
      h = Math.min(h, g);
      top = Math.max(top, g);
    }
  if (top - h < 0.2) return h; // (flat enough: nothing to dig)
  // v1.4.59 (Jonay: «con la rebaja del terreno en los campos y canchas algunas quedan inaccesibles, y si accedes saltando
  // luego no puedes salir… hay que tener forma de entrar y salir caminando»): at each gate of the fence (pitchGates) where
  // the street is above the floor, a flight of stairs against the retaining wall. The dig is 1.8 m wider on that side;
  // the stairs start beside the gate at the floor and go up along the wall (towards the end where the street is lower)
  // to a landing at the street's level, from which one steps out over the wall. heightAt follows them (SUNK.ramps)
  const ramps = [],
    big = P.area >= 1700,
    gateW = big ? 4 : 2.4,
    RW = 1.8;
  let level = 0,
    noRoom = 0;
  const stairsAt = (sd) => {
    const au = sd === 0 || sd === 2, // (sides 0 and 2 run along u; 1 and 3 along v)
      sign = sd === 0 || sd === 3 ? -1 : 1,
      cOld = sd === 0 ? v0 : sd === 1 ? u1 : sd === 2 ? v1 : u0,
      cNew = cOld + sign * RW,
      LW = (a, c) => (au ? W(a, c) : W(c, a)),
      aLo = au ? u0 : v0,
      aHi = au ? u1 : v1,
      amid = au ? (F.u0 + F.u1) / 2 : (F.v0 + F.v1) / 2,
      outside = (a) => {
        const [x, z] = LW(a, cNew + sign * 0.8);
        return SUNK_RAW(x, z) - h;
      };
    if (Math.max(outside(amid - gateW / 2), outside(amid + gateW / 2)) < 0.35) {
      return 'level'; // (the gate is at street level)
    }
    let best = null;
    for (const dir of [1, -1]) {
      const s0 = amid + dir * (gateW / 2 + 0.3),
        room = dir > 0 ? aHi - 0.6 - s0 : s0 - aLo - 0.6;
      if (room < 2) continue;
      // the shortest flight that is not steeper than 0.55 (a comfortable stair, ~29°), or the whole room if none
      let L = room;
      for (let l = 1.5; l <= room; l += 0.5)
        if (outside(s0 + dir * l) / l <= 0.55) {
          L = l;
          break;
        }
      // (the landing at the highest street level just past the top: the wall beside it is never above it, one steps out)
      // (one must be able to step out at the top: no building, wall or fence just outside the landing)
      const [ox, oz] = LW(s0 + dir * Math.min(room, L + 0.5), cNew + sign * 1.2);
      if ((typeof inAnyBuilding === 'function' && inAnyBuilding(ox, oz)) || COL.nearSeg(ox, oz, 0.4)) continue;
      // (and the way itself free: a tree, a lamp or a bench put there before the pitch was dug would close it)
      const cm = (cOld + cNew) / 2;
      let blocked = false;
      for (let a = amid; (a - (s0 + dir * Math.min(room, L + 0.5))) * dir < 0 && !blocked; a += dir * 0.5) {
        const [x, z] = LW(a, cm),
          q = COL.resolve(x, z, 0.35);
        if (hyp(q.x - x, q.z - z) > 0.05 || (typeof inAnyBuilding === 'function' && inAnyBuilding(x, z))) blocked = true;
      }
      if (blocked) continue;
      const rise = Math.max(0.2, outside(s0 + dir * L), outside(s0 + dir * Math.min(room, L + 1)), outside(s0 + dir * Math.min(room, L + 2)));
      if (!best || rise / L < best.rise / best.L) best = { dir, s0, L, rise };
    }
    if (!best) return 'none';
    ramps.push({
      au,
      g: amid,
      out: sign,
      c0: Math.min(cOld, cNew),
      c1: Math.max(cOld, cNew),
      s0: best.s0,
      dir: best.dir,
      L: best.L,
      y1: h + best.rise,
      LW,
      aEnd: best.dir > 0 ? aHi : aLo
    });
    if (sd === 0) v0 = cNew;
    else if (sd === 1) u1 = cNew;
    else if (sd === 2) v1 = cNew;
    else u0 = cNew;
    return 'ok';
  };
  const res = (P.gates || []).map(stairsAt);
  level = res.filter((r) => r === 'level').length;
  noRoom = res.filter((r) => r === 'none').length;
  // no gate at street level and no stairs fit at any: another side gets the stairs, and the fence a gate there
  if (!level && !ramps.length)
    for (const sd of [0, 1, 2, 3])
      if (!P.gates.includes(sd) && stairsAt(sd) === 'ok') {
        P.gates.push(sd);
        noRoom = 0;
        break;
      }
  // the cut: capsules along the length and two across the ends (all in one group, consecutive)
  const r = Math.min(5, (v1 - v0) / 2, (u1 - u0) / 2),
    gid = SUNK_GID++,
    caps = [];
  for (let v = v0 + r; v <= v1 - r + 0.01; v += Math.min(1.8 * r, Math.max(0.01, v1 - v0 - 2 * r))) {
    const [ax, az] = W(u0 + r, Math.min(v, v1 - r)),
      [bx, bz] = W(u1 - r, Math.min(v, v1 - r));
    caps.push([ax, az, bx, bz, r, gid]);
    if (v1 - v0 - 2 * r < 0.02) break;
  }
  for (const u of [u0 + r * 0.95, u1 - r * 0.95]) {
    const [ax, az] = W(u, v0 + r),
      [bx, bz] = W(u, v1 - r);
    caps.push([ax, az, bx, bz, r, gid]);
  }
  if (TCUTS.length + caps.length > NCUT - 8) {
    console.warn('campo hundido sin sitio para el recorte', Math.round(P.cx), Math.round(P.cz));
    return h;
  }
  TCUTS.push(...caps);
  SUNK.push({
    cx: P.cx,
    cz: P.cz,
    ux: F.ux,
    uz: F.uz,
    vx: F.vx,
    vz: F.vz,
    u0,
    u1,
    v0,
    v1,
    y: h,
    r: hyp(u1 - u0, v1 - v0) / 2,
    level,
    noRoom,
    ramps: ramps.length ? ramps.map(({ au, g, out, c0, c1, s0, dir, L, y1 }) => ({ au, g, out, c0, c1, s0, dir, L, y1 })) : null
  });
  if (ramps.length) pitchStairs(ramps, h);
  // the retaining wall: up from the floor to the ground outside, where it is higher
  const wp = [],
    wi = [],
    sides = [
      [u0, v0, u1, v0, 0, -1],
      [u1, v0, u1, v1, 1, 0],
      [u1, v1, u0, v1, 0, 1],
      [u0, v1, u0, v0, -1, 0]
    ];
  for (const [ua, va, ub, vb, nu, nv] of sides) {
    const L = hyp(ub - ua, vb - va),
      n = Math.max(1, Math.ceil(L / 2));
    for (let i = 0; i < n; i++) {
      const [ax, az] = W(ua + ((ub - ua) * i) / n, va + ((vb - va) * i) / n),
        [bx, bz] = W(ua + ((ub - ua) * (i + 1)) / n, va + ((vb - va) * (i + 1)) / n),
        [ox, oz] = W(nu * 0.6, nv * 0.6),
        dx = ox - P.cx,
        dz = oz - P.cz;
      const ga = SUNK_RAW(ax + dx, az + dz),
        gb = SUNK_RAW(bx + dx, bz + dz);
      if (Math.max(ga, gb) - h < 0.2) continue;
      const b0 = wp.length / 3;
      wp.push(ax, h - 0.3, az, bx, h - 0.3, bz, bx, gb + 0.05, bz, ax, ga + 0.05, az);
      wi.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3);
      if (Math.min(ga, gb) - h > 0.6) COL.addSeg(ax, az, bx, bz, h - 0.5, Math.min(ga, gb) - 0.3, 'muro de campo');
    }
  }
  if (wi.length) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3));
    g.setIndex(wi);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xb9b4aa, roughness: 0.9, side: THREE.DoubleSide }));
    m.receiveShadow = m.castShadow = true;
    scene.add(m);
  }
  (window.__terrazas || (window.__terrazas = [])).push([
    Math.round(P.cx),
    Math.round(P.cz),
    +h.toFixed(1),
    +(top - h).toFixed(1),
    caps.length,
    wi.length / 6
  ]);
  return h;
}
/** v1.4.59: the stairs of a dug-out pitch (pitchTerrace): one step every ~17 cm and the landing, in one mesh */
let SUNK_STAIRS_MAT = null;
function pitchStairs(ramps, h) {
  const pos = [],
    idx = [];
  // a block between two «along» values and the lane's two «cross» values, from under the floor up to y
  const block = (R, a0, a1, y) => {
    const q = [R.LW(a0, R.c0), R.LW(a1, R.c0), R.LW(a1, R.c1), R.LW(a0, R.c1)],
      b = pos.length / 3,
      lo = h - 0.3;
    for (const [x, z] of q) pos.push(x, y, z);
    for (const [x, z] of q) pos.push(x, lo, z);
    // the top and the four sides (both windings are not needed: DoubleSide)
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      idx.push(b + i, b + 4 + i, b + 4 + j, b + i, b + 4 + j, b + j);
    }
  };
  for (const R of ramps) {
    const rise = R.y1 - h,
      n = Math.max(2, Math.ceil(rise / 0.17));
    for (let k = 0; k < n; k++) block(R, R.s0 + (R.dir * R.L * k) / n, R.s0 + (R.dir * R.L * (k + 1)) / n, h + (rise * (k + 1)) / n);
    block(R, R.s0 + R.dir * R.L, R.aEnd, R.y1); // the landing, at the street's level
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (!SUNK_STAIRS_MAT)
    SUNK_STAIRS_MAT = new THREE.MeshStandardMaterial({ color: 0xb9b4aa, roughness: 0.9, side: THREE.DoubleSide, flatShading: true });
  const m = new THREE.Mesh(g, SUNK_STAIRS_MAT);
  m.receiveShadow = m.castShadow = true;
  scene.add(m);
  window.__escalerasCampos = (window.__escalerasCampos || 0) + ramps.length; // (tests)
}
/** v1.4.59 (prueba_campos_accesos.py: the gates of 7 dug-out pitches were closed by the map's walls and fences, drawn
 *  round the sports grounds): no wall of the map (05y_muros.js, wallsOffReserved) within the pitch's own fence, its
 *  retaining wall, the stairs' lane and the step out at the top (the pitch brings its own fence and wall there) */
function nearPitchForWalls(x, z) {
  for (const P of pitchRects()) {
    const F = P.F,
      m = (P.area >= 1700 ? 2.7 : 1.5) + 3.3;
    if (Math.abs(x - P.cx) > P.r + m || Math.abs(z - P.cz) > P.r + m) continue;
    const u = (x - P.cx) * F.ux + (z - P.cz) * F.uz,
      v = (x - P.cx) * F.vx + (z - P.cz) * F.vz;
    if (u > F.u0 - m && u < F.u1 + m && v > F.v0 - m && v < F.v1 + m) return true;
  }
  return false;
}
// inside a pitch or court (plus margin m, metres)? Used to keep trees, lamps and benches off them
function inPitch(x, z, m = 1) {
  for (const P of pitchRects()) {
    if (Math.abs(x - P.cx) > P.r + m || Math.abs(z - P.cz) > P.r + m) continue;
    const F = P.F,
      u = (x - P.cx) * F.ux + (z - P.cz) * F.uz,
      v = (x - P.cx) * F.vx + (z - P.cz) * F.vz;
    if (u > F.u0 - m && u < F.u1 + m && v > F.v0 - m && v < F.v1 + m) return P;
  }
  return null;
}
function buildSports() {
  const { white, dark, orange, fenceMat, sportsAreas } = buildSportsPart1();
  fitPitches(); // v1.4.50
  for (const a of DATA.A) {
    buildSportsEach(a, sportsAreas, white, fenceMat, dark, orange);
  }
  try {
    buildPeraza();
  } catch (e) {
    console.error('peraza', e);
  } // v0.75
  try {
    buildRiosHall();
  } catch (e) {
    console.error('rios tejera', e);
  } // v0.76
  try {
    buildGores(); // v1.4.90: the strips between sunk roads side by side (04_world.js)
  } catch (e) {
    console.error('arcenes hundidos', e);
  }
  try {
    finalizeCuts(); // v1.4.51: the cuts of the dug-out pitches, to the terrain's shader
  } catch (e) {
    console.error('finalizeCuts campos', e);
  }
}
/** (v1.1.7, code quality) the body of a loop of buildSports, split out of it */
function buildSportsEach(a, sportsAreas, white, fenceMat, dark, orange) {
  if (DATA.AT[a[0]] !== 'pitch') return;
  const c2 = a[2];
  const pts = [];
  for (let i = 0; i < c2.length; i += 2) pts.push([c2[i], c2[i + 1]]);
  if (pts.length < 3) return;
  let cx = 0,
    cz = 0;
  for (const p of pts) {
    cx += p[0];
    cz += p[1];
  }
  cx /= pts.length;
  cz /= pts.length;
  if (cx < WORLD.x0 || cx > WORLD.x1 || cz < WORLD.z0 || cz > WORLD.z1) return;
  const F0 = axisFrame(pts, cx, cz);
  if (F0.u1 - F0.u0 < 12 || F0.v1 - F0.v0 < 8) return;
  const pr = pitchRects().find((q) => Math.abs(q.cx - cx) < 0.01 && Math.abs(q.cz - cz) < 0.01);
  if (!pr) return;
  const F = pr.F, // (v1.4.50: shrunk if it did not fit: pitchRects)
    len = F.u1 - F.u0,
    wid = F.v1 - F.v0,
    area = len * wid;
  PITCH_Y = null;
  try {
    // (a pitch with grandstands along its long sides: the gates at the ends, the stands would block the stairs' top)
    const stands =
      pr.kind === 'f11' &&
      sportsAreas.some((s2) => s2[1] >= 0 && /Estadio|Campo|Complejo/.test(STR[s2[1]]) && !/Francisco Peraza/.test(STR[s2[1]]) && pip(cx, cz, s2[2]));
    pr.gates = pitchGates(area, F, cx, cz, stands);
    PITCH_Y = pitchTerrace(pr); // v1.4.51: flat, at its lowest point, dug out
  } catch (e) {
    console.error('terraza del campo', e);
  }
  const { kind, at, add } = buildSportsEachPart1(pr, len, wid, F);
  buildSportsEachPart2(kind, F, add, white, fenceMat, at, dark, orange);
  buildSportsEachPart3(area, F, fenceMat, cx, cz, sportsAreas, pr.gates);
  // floodlights on football pitches
  if (kind === 'f11' || kind === 'f7') {
    for (const [u, v] of [
      [F.u0 - 3, F.v0 - 3],
      [F.u1 + 3, F.v0 - 3],
      [F.u1 + 3, F.v1 + 3],
      [F.u0 - 3, F.v1 + 3]
    ]) {
      const [px, pz] = F.W(u, v);
      if (onCarriageway(px, pz, 0.5) || COL.nearSeg(px, pz, 1)) continue;
      const h = kind === 'f11' ? 20 : 14;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, h, 8), M(0x6a6f73, 0.5, 0.6));
      p.position.set(px, pitchGround(px, pz) + h / 2, pz);
      p.castShadow = true;
      scene.add(p);
      const hd = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 0.4), lampHeadMat);
      hd.position.set(px, pitchGround(px, pz) + h, pz);
      hd.lookAt(cx, pitchGround(cx, cz), cz);
      scene.add(hd);
      COL.addCirc(px, pz, 0.3);
    }
  }
  // grandstands when the pitch sits in a named stadium / sports complex
  const inStadium = sportsAreas.find((s2) => s2[1] >= 0 && /Estadio|Campo|Complejo/.test(STR[s2[1]]) && pip(cx, cz, s2[2]));
  if (inStadium && kind === 'f11' && !/Francisco Peraza/.test(STR[inStadium[1]])) {
    // (the Francisco Peraza has its own stands: 05v_peraza.js)
    const standM = M(0xb8b4ac, 0.9),
      seatM = M(0x1f6fb5, 0.6);
    for (const side of [-1, 1]) {
      const v = side < 0 ? F.v0 - 4 : F.v1 + 4;
      for (let st = 0; st < 6; st++) {
        const s = add(
          new THREE.BoxGeometry(0.8 + (5 - st) * 0.8, 0.5 + st * 0.5, len * 0.8),
          st % 2 ? standM : seatM,
          (F.u0 + F.u1) / 2,
          v + side * st * 0.8,
          (0.5 + st * 0.5) / 2
        );
        s.rotation.y = F.ang + (Math.PI / 2) * 0;
        s.rotation.y = F.ang;
      }
      const [sx, sz] = F.W((F.u0 + F.u1) / 2, v + side * 2.4);
      for (let t = -0.4; t <= 0.4; t += 0.1) {
        const [px, pz] = F.W((F.u0 + F.u1) / 2 + t * len, v + side * 2.4);
        COL.addCirc(px, pz, 2.4);
      }
    }
    LABELS.push([STR[inStadium[1]], cx, cz, 1]);
  }
  SPORTS.pitches.push({ cx, cz, kind, F, len, wid, y: PITCH_Y });
  PITCH_Y = null;
}
/** (v1.1.7, code quality) part of buildSportsEach: the fence: a low wall with a high chain-link fence on it */
// v1.4.22 (Jonay, 19-oct: «deben tener muro y valla alta alrededor con uno o dos accesos. Ahora están abiertos»; 17-nov:
// «haz vallas de campos y accesos a canchas»): the football pitches too (before only the small courts had a fence),
// and the way in faces the street the pitch is reached from (before: always the same side, sometimes against a wall);
// the big pitches get a second gate on the opposite side when there is room outside it.
/** v1.4.59: the sides of a pitch with a gate (0: v = v0, 1: u = u1, 2: v = v1, 3: u = u0), chosen once: the fence opens
 *  them (buildSportsEachPart3) and, when the pitch is dug out, the stairs go up from them (pitchTerrace) */
function pitchGates(area, F, cx, cz, stands = false) {
  const big = area >= 1700,
    e = big ? 2.4 : 1.2;
  const cor = [
    [F.u0 - e, F.v0 - e],
    [F.u1 + e, F.v0 - e],
    [F.u1 + e, F.v1 + e],
    [F.u0 - e, F.v1 + e]
  ];
  // the sides by how well they face the street (local frame of the pitch: u along, v across)
  const o = F.W(0, 0),
    pu = F.W(1, 0),
    pv = F.W(0, 1);
  const toLocal = (x, z) => [(x - o[0]) * (pu[0] - o[0]) + (z - o[1]) * (pu[1] - o[1]), (x - o[0]) * (pv[0] - o[0]) + (z - o[1]) * (pv[1] - o[1])];
  const uc = (F.u0 + F.u1) / 2,
    vc = (F.v0 + F.v1) / 2;
  let du = 0,
    dv = -1;
  try {
    const rd = roadNear(cx, cz);
    if (rd) {
      const [ru, rv] = toLocal(rd.x, rd.z);
      du = (ru - uc) / ((F.u1 - F.u0) / 2);
      dv = (rv - vc) / ((F.v1 - F.v0) / 2);
    }
  } catch (err) {}
  const facing = [-dv, du, dv, -du]; // side 0: v = v0, 1: u = u1, 2: v = v1, 3: u = u0
  if (stands) facing[0] = facing[2] = -9;
  const order = [0, 1, 2, 3].sort((a, b) => facing[b] - facing[a]);
  // a gate needs open ground outside it (not a building, a wall or the carriageway)
  const outward = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0]
  ];
  const free = (i) => {
    const [ua, va] = cor[i],
      [ub, vb] = cor[(i + 1) % 4],
      [ou, ov] = outward[i];
    for (const d of [1.5, 3]) {
      const q = F.W((ua + ub) / 2 + ou * d, (va + vb) / 2 + ov * d);
      if ((typeof inAnyBuilding === 'function' && inAnyBuilding(q[0], q[1])) || COL.nearSeg(q[0], q[1], 0.5)) return false;
    }
    return true;
  };
  const gates = [];
  for (const i of order)
    if (free(i)) {
      gates.push(i);
      break;
    }
  if (!gates.length) gates.push(order[0]);
  if (big && free((gates[0] + 2) % 4)) gates.push((gates[0] + 2) % 4);
  return gates;
}
const SPORT_WALL_BOX = new THREE.BoxGeometry(1, 1, 1);
let SPORT_WALL_MAT = null;
function buildSportsEachPart3(area, F, fenceMat, cx, cz, sportsAreas, gatesIn) {
  if (sportsAreas.some((s2) => s2[1] >= 0 && /Francisco Peraza/.test(STR[s2[1]]) && pip(cx, cz, s2[2]))) return; // its own walls (05v_peraza.js)
  const big = area >= 1700;
  const e = big ? 2.4 : 1.2,
    wallH = big ? 0.8 : 0.5,
    topH = big ? 4.6 : 3.6,
    gateW = big ? 4 : 2.4;
  if (!SPORT_WALL_MAT) SPORT_WALL_MAT = M(0xc9c4b8, 0.9);
  const cor = [
    [F.u0 - e, F.v0 - e],
    [F.u1 + e, F.v0 - e],
    [F.u1 + e, F.v1 + e],
    [F.u0 - e, F.v1 + e]
  ];
  const gates = gatesIn || pitchGates(area, F, cx, cz);
  const positions = [],
    uvs = [],
    indices = [];
  for (let i = 0; i < 4; i++) {
    const [ua, va] = cor[i],
      [ub, vb] = cor[(i + 1) % 4];
    const Ls = hyp(ub - ua, vb - va) || 1;
    const g = Math.min(0.4, gateW / 2 / Ls);
    const segs0 = gates.includes(i)
      ? [
          [0, 0.5 - g],
          [0.5 + g, 1]
        ]
      : [[0, 1]];
    // no fence on a carriageway (agent: court fence across C. Castellón / Valencia): split the side into runs off the road
    const st = Math.min(0.5, 1 / Ls),
      segs = [];
    for (const [a0, a1] of segs0) {
      let r0 = null;
      // v1.4.22: stepped by count (stepping t by st could stop just short of a1, and then that run was never drawn)
      const ns = Math.max(1, Math.ceil((a1 - a0) / st));
      for (let k = 0; k <= ns; k++) {
        const tt = a0 + ((a1 - a0) * k) / ns,
          q = F.W(ua + (ub - ua) * tt, va + (vb - va) * tt),
          y = pitchGround(q[0], q[1]),
          ok = !roadAtBarrier(q[0], q[1], y - 0.9, y + 3, 0.35);
        if (ok && r0 === null) r0 = tt;
        if ((!ok || tt >= a1) && r0 !== null) {
          if (tt - r0 > 0) segs.push([r0, ok ? tt : Math.max(r0, tt - (a1 - a0) / ns)]);
          r0 = null;
        }
      }
    }
    for (const [t0, t1] of segs) {
      const pa = F.W(ua + (ub - ua) * t0, va + (vb - va) * t0),
        pb = F.W(ua + (ub - ua) * t1, va + (vb - va) * t1);
      const L = hyp(pb[0] - pa[0], pb[1] - pa[1]);
      if (L < 0.5) continue;
      const mx = (pa[0] + pb[0]) / 2,
        mz = (pa[1] + pb[1]) / 2,
        y0 = Math.min(pitchGround(pa[0], pa[1]), pitchGround(mx, mz), pitchGround(pb[0], pb[1])),
        ry = Math.atan2(pb[0] - pa[0], pb[1] - pa[1]) + Math.PI / 2;
      // the low wall (a little into the ground, so it never floats on a slope)
      const w = new THREE.Mesh(SPORT_WALL_BOX, SPORT_WALL_MAT);
      w.scale.set(L, wallH + 0.4, 0.22);
      w.position.set(mx, y0 + (wallH - 0.4) / 2, mz);
      w.rotation.y = ry;
      w.castShadow = true;
      w.receiveShadow = true;
      scene.add(w);
      // the chain-link fence on it
      const fh = topH - wallH;
      const base = positions.length / 3;
      const dx = (Math.cos(ry) * L) / 2,
        dz = (-Math.sin(ry) * L) / 2;
      for (const y of [y0 + topH, y0 + wallH]) {
        positions.push(mx - cx - dx, y, mz - cz - dz, mx - cx + dx, y, mz - cz + dz);
      }
      uvs.push(0, fh / 1.5, L / 1.5, fh / 1.5, 0, 0, L / 1.5, 0);
      indices.push(base, base + 2, base + 1, base + 2, base + 3, base + 1);
      COL.addSeg(pa[0], pa[1], pb[0], pb[1], y0 - 0.5, Math.max(pitchGround(pa[0], pa[1]), pitchGround(pb[0], pb[1])) + 4, 'valla de cancha');
    }
    // the gate posts
    if (gates.includes(i))
      for (const t of [0.5 - g, 0.5 + g]) {
        const q = F.W(ua + (ub - ua) * t, va + (vb - va) * t);
        if (onCarriageway(q[0], q[1], 0.3)) continue;
        const p = new THREE.Mesh(SPORT_WALL_BOX, SPORT_WALL_MAT);
        p.scale.set(0.3, topH + 0.3, 0.3);
        p.position.set(q[0], pitchGround(q[0], q[1]) + topH / 2 - 0.1, q[1]);
        scene.add(p);
        COL.addCirc(q[0], q[1], 0.2);
      }
  }
  if (indices.length) {
    const net = new THREE.BufferGeometry();
    net.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    net.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    net.setIndex(indices);
    net.computeVertexNormals();
    const mesh = new THREE.Mesh(net, fenceMat);
    mesh.position.set(cx, 0, cz);
    scene.add(mesh);
  }
}
/** (v1.1.7, code quality) part of buildSportsEach: goals */
function buildSportsEachPart2(kind, F, add, white, fenceMat, at, dark, orange) {
  // goals
  if (kind !== 'bb') {
    const gw = kind === 'f11' ? 7.32 : kind === 'f7' ? 6 : 3,
      gh = kind === 'f11' ? 2.44 : 2;
    for (const s of [0, 1]) {
      const u = s ? F.u1 - 1.5 : F.u0 + 1.5;
      const back = s ? 1 : -1;
      for (const dv of [-gw / 2, gw / 2]) {
        const pp = at(u, dv + (F.v0 + F.v1) / 2);
        if (onCarriageway(pp[0], pp[2], 0.4)) continue;
        add(new THREE.BoxGeometry(0.12, gh, 0.12), white, u, dv + (F.v0 + F.v1) / 2, gh / 2);
        COL.addCirc(pp[0], pp[2], 0.12);
      }
      add(new THREE.BoxGeometry(0.12, 0.12, gw + 0.12), white, u, (F.v0 + F.v1) / 2, gh, (Math.PI / 2) * 0).rotation.y = F.ang + Math.PI / 2;
      const net = add(new THREE.PlaneGeometry(gw, gh), fenceMat, u + back * 1.1, (F.v0 + F.v1) / 2, gh / 2);
      net.rotation.y = F.ang;
    }
  }
  // basketball hoops
  if (kind === 'bb' || kind === 'multi') {
    for (const s of [0, 1]) {
      const u = s ? F.u1 - 0.3 : F.u0 + 0.3;
      const back = s ? 1 : -1;
      const vm = (F.v0 + F.v1) / 2;
      const pp = at(u + back * 0.6, vm);
      if (onCarriageway(pp[0], pp[2], 0.4)) continue; /* v0.68: a court drawn over a road: no pole in the carriageway (auditor) */
      add(new THREE.CylinderGeometry(0.09, 0.09, 3.6, 8), dark, u + back * 0.6, vm, 1.8);
      COL.addCirc(pp[0], pp[2], 0.12);
      const bd = add(new THREE.BoxGeometry(1.8, 1.05, 0.05), white, u, vm, 3.4);
      const ring = add(new THREE.TorusGeometry(0.23, 0.02, 6, 16), orange, u - back * 0.35, vm, 3.05);
      ring.rotation.set(Math.PI / 2, 0, 0);
    }
  }
}
/** (v1.1.7, code quality) part of buildSportsEach: raster the rectangle so it follows the ground */
function buildSportsEachPart1(pr, len, wid, F) {
  /* a duplicate on top of a bigger one */ const kind = pr.kind;
  const tex = courtCanvas(kind, len, wid);
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: kind.startsWith('f') && kind !== 'fs' ? 0.95 : 0.6,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -6
  });
  // raster the rectangle so it follows the ground
  const N = Math.max(2, Math.ceil(len / 6)),
    Mv = Math.max(2, Math.ceil(wid / 6));
  const pos = [],
    uv = [];
  const V = (i, j) => {
    const u = F.u0 + (len * i) / N,
      v = F.v0 + (wid * j) / Mv;
    const [px, pz] = F.W(u, v);
    return [px, pitchFloor(px, pz) + 0.16, pz];
  };
  for (let i = 0; i < N; i++)
    for (let j = 0; j < Mv; j++) {
      const a0 = V(i, j),
        a1 = V(i + 1, j),
        a2 = V(i + 1, j + 1),
        a3 = V(i, j + 1);
      pos.push(...a0, ...a2, ...a1, ...a0, ...a3, ...a2);
      const U = (ii, jj) => [ii / N, 1 - jj / Mv];
      uv.push(...U(i, j), ...U(i + 1, j + 1), ...U(i + 1, j), ...U(i, j), ...U(i, j + 1), ...U(i + 1, j + 1));
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, mat);
  mesh.receiveShadow = true;
  mesh.renderOrder = 1;
  scene.add(mesh);
  const at = (u, v, y = 0) => {
    const [px, pz] = F.W(u, v);
    return [px, pitchFloor(px, pz) + 0.16 + y, pz];
  };
  const add = (geo, m, u, v, y, rot = 0) => {
    const o = new THREE.Mesh(geo, m);
    const p = at(u, v, y);
    o.position.set(p[0], p[1], p[2]);
    o.rotation.y = F.ang + rot;
    o.castShadow = true;
    scene.add(o);
    return o;
  };
  return { kind, at, add };
}
/** (v1.1.7, code quality) part of buildSports */
function buildSportsPart1() {
  const white = M(0xf4f4f2, 0.4, 0.2),
    dark = M(0x2a2d30, 0.5, 0.6),
    orange = M(0xe8641c, 0.4, 0.6);
  const fenceMat = new THREE.MeshStandardMaterial({
    map: chainLink(),
    transparent: true,
    alphaTest: 0.3,
    side: THREE.DoubleSide,
    roughness: 0.6,
    metalness: 0.5
  });
  const sportsAreas = DATA.A.filter((a) => DATA.AT[a[0]] === 'sports');
  return { white, dark, orange, fenceMat, sportsAreas };
}
// indoor halls: buildings named Pabellón / Polideportivo or sitting inside a sports complex
function buildSportsHalls() {
  const sportsAreas = DATA.A.filter((a) => DATA.AT[a[0]] === 'sports');
  const cands = BUILD.filter((b) => {
    const A = Math.abs(polyArea(b.pts));
    if (A < 700) return false;
    if (b.name && /Piscina/i.test(b.name)) return false;
    if (b.name && /Pabell|Polideport|Gimnasio|Cancha/i.test(b.name)) return true;
    return sportsAreas.some((s) => s[1] >= 0 && /Pabell|Polideport|Deportiv/i.test(STR[s[1]]) && pip(b.cx, b.cz, s[2]));
  });
  const seen = [];
  let n = 0;
  for (const b of cands) {
    if (n >= 5 || seen.some((s) => hyp(s[0] - b.cx, s[1] - b.cz) < 60)) continue;
    seen.push([b.cx, b.cz]);
    const nm =
      b.name ||
      (sportsAreas.find((s) => s[1] >= 0 && pip(b.cx, b.cz, s[2]))
        ? STR[sportsAreas.find((s) => s[1] >= 0 && pip(b.cx, b.cz, s[2]))[1]]
        : 'Pabellón');
    // doors on the two best street-facing walls
    const ptsB = b.pts,
      m = ptsB.length;
    const cs = [];
    for (let i = 0; i < m; i++) {
      const p = ptsB[i],
        q = ptsB[(i + 1) % m];
      const L = hyp(q[0] - p[0], q[1] - p[1]);
      if (L < 6) continue;
      const nx = (q[1] - p[1]) / L,
        nz = -(q[0] - p[0]) / L;
      const mx = (p[0] + q[0]) / 2,
        mz = (p[1] + q[1]) / 2;
      if (COL.nearSeg(mx + nx * 2.5, mz + nz * 2.5, 1.2)) continue;
      const rd = ROADSEG.nearest(mx + nx * 5, mz + nz * 5);
      cs.push({ x: mx + nx * 0.4, z: mz + nz * 0.4, nx, nz, sc: L - (rd ? rd.d : 50) });
    }
    cs.sort((a, c) => c.sc - a.sc);
    const doors = [];
    for (const c of cs) {
      if (doors.length >= 2) break;
      if (doors.some((d) => hyp(d.x - c.x, d.z - c.z) < 12)) continue;
      doors.push(c);
    }
    if (!doors.length) continue;
    buildHallInterior(doors, nm, b);
    n++;
  }
  return n;
}
function buildHallInterior(doors, name, b) {
  const fr = interiorFrame(b.pts, b.cx, b.cz, b.top - b.bmax + 0.4, 16);
  const L = fr.L,
    W = fr.W,
    Hh = Math.max(7, fr.H);
  const r = roomShell(L, W, Hh, null, 0xdfe3e6);
  const { g, md, cl, cw, bleach, cz } = buildHallInteriorPart1(r, fr, doors, L, W);
  if (bleach) {
    const seat = M(0x1f6fb5, 0.6),
      step = M(0x9aa0a4, 0.8);
    const z0b = cz + cw / 2 + 1.2;
    const nSt = Math.max(2, Math.min(6, Math.floor((W / 2 - z0b) / 0.9)));
    for (let st = 0; st < nSt; st++) {
      const bk = new THREE.Mesh(new THREE.BoxGeometry(cl - 2, 0.45, 0.9), st % 2 ? step : seat);
      bk.position.set(0, 0.35 + st * 0.45, z0b + st * 0.9);
      g.add(bk);
    }
    COL.addSeg(r.x0 - cl / 2 + 1, r.z0 + z0b - 0.5, r.x0 + cl / 2 - 1, r.z0 + z0b - 0.5);
    for (let i = 0; i < 10; i++) npcAt(r, rnd(-cl / 2 + 2, cl / 2 - 2), z0b - 0.1, Math.PI);
  }
  for (let i = 0; i < Math.floor(L / 8); i++) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.15, W - 4), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    l.position.set(-L / 2 + 4 + i * 8, Hh - 0.3, 0);
    g.add(l);
  }
  const sb = textPlane('LOCAL 3 - 2 VISITANTE', 6, 1.2, '#111', '#ffcc00', 'bold 30px monospace');
  sb.position.set(0, Math.min(7.5, Hh - 2.5), -W / 2 + 0.1);
  g.add(sb);
  const nm = textPlane(name.toUpperCase(), 10, 1.2, '#1f6fb5', '#ffffff', 'bold 36px Oswald, Arial');
  nm.position.set(0, Math.min(9, Hh - 1), -W / 2 + 0.1);
  g.add(nm);
  for (let i = 0; i < 8; i++)
    npcAt(r, rnd(-cl / 2 + 3, cl / 2 - 3), cz + rnd(-cw / 2 + 2, cw / 2 - 2), Math.random() * 6, {
      shirt: i % 2 ? 0xd62828 : 0xf2f2f2,
      pants: 0x111111,
      longPants: false
    });
  const ex = exitDoor(r, md.x, md.z, md.rot);
  addInterior({
    id: 'hall' + INTERIORS.length,
    name,
    door: doors,
    spawn: { x: r.x0 + md.ix, z: r.z0 + md.iz, h: md.h },
    exit: ex,
    ceil: r.y0 + Hh - 0.4,
    floor: r.y0 + 0.13
  });
}
/** (v1.1.7, code quality) part of buildHallInterior */
function buildHallInteriorPart1(r, fr, doors, L, W) {
  const g = r.g;
  const md = mapDoor(fr, doors[0]);
  const cl = Math.min(40, L - 6),
    cw = Math.min(22, W - 8);
  const bleach = W - cw > 9;
  const court = courtCanvas('multi', cl, cw);
  const cm = new THREE.MeshStandardMaterial({ map: court, roughness: 0.35, emissive: 0xffffff, emissiveMap: court, emissiveIntensity: 0.12 });
  const cz = bleach ? -2 : 0;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(cl, cw), cm);
  fl.rotation.x = -Math.PI / 2;
  fl.position.set(0, 0.15, cz);
  g.add(fl);
  const wood = new THREE.Mesh(
    new THREE.PlaneGeometry(L, W),
    new THREE.MeshStandardMaterial({ color: 0xc89a5e, roughness: 0.4, emissive: 0xc89a5e, emissiveIntensity: 0.1 })
  );
  wood.rotation.x = -Math.PI / 2;
  wood.position.y = 0.14;
  g.add(wood);
  const white = M(0xf4f4f2, 0.4, 0.2),
    orange = M(0xe8641c, 0.4, 0.6),
    dark = M(0x2a2d30, 0.5, 0.6);
  for (const sd of [-1, 1]) {
    const ex = sd * (cl / 2 - 0.8);
    const bd = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.05, 1.8), white);
    bd.position.set(ex, 3.4, cz);
    g.add(bd);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.02, 6, 16), orange);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(ex - sd * 0.35, 3.05, cz);
    g.add(ring);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.12), dark);
    arm.position.set(ex + sd * 0.6, 3.8, cz);
    g.add(arm);
    for (const dv of [-1.5, 1.5]) {
      const pp = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2, 0.1), white);
      pp.position.set(ex + sd * 0.2, 1.1, cz + dv);
      g.add(pp);
    }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 3.1), white);
    bar.position.set(ex + sd * 0.2, 2.1, cz);
    g.add(bar);
  }
  return { g, md, cl, cw, bleach, cz };
}
