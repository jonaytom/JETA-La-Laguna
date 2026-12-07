const KEEP_POS = typeof location !== 'undefined' && /[?&]revisor=1\b/.test(location.search);
// ============ world building ============
try {
  carveTac67();
} catch (e) {
  console.error('tacoronte 67', e);
} // v1.4.41: the hole in the OSM block for the house with the garage (05p_casas.js)
const CHUNK = 250;
let OBST_RI = -1;
const OBST = [];
let DRESS_RI = -1;
class Acc {
  constructor() {
    this.p = [];
    this.n = [];
    this.uv = [];
    this.c = [];
    this.e = [];
  }
  tri(a, b, c, ua, ub, uc, col, ex, want) {
    // a,b,c = [x,y,z]; want = desired normal direction (optional) -> fix winding
    let ux = b[0] - a[0],
      uy = b[1] - a[1],
      uz = b[2] - a[2],
      vx = c[0] - a[0],
      vy = c[1] - a[1],
      vz = c[2] - a[2];
    let nx = uy * vz - uz * vy,
      ny = uz * vx - ux * vz,
      nz = ux * vy - uy * vx;
    if (want && nx * want[0] + ny * want[1] + nz * want[2] < 0) {
      [b, c] = [c, b];
      [ub, uc] = [uc, ub];
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    const L = Math.hypot(nx, ny, nz) || 1;
    nx /= L;
    ny /= L;
    nz /= L;
    this.p.push(...a, ...b, ...c);
    this.n.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    this.uv.push(...ua, ...ub, ...uc);
    if (col) this.c.push(...col, ...col, ...col);
    if (ex !== undefined) this.e.push(...ex, ...ex, ...ex);
  }
  quad(a, b, c, d, ua, ub, uc, ud, col, ex, want) {
    if (OBST_RI >= 0)
      OBST.push([
        OBST_RI,
        (a[0] + b[0] + c[0] + d[0]) / 4,
        (a[2] + b[2] + c[2] + d[2]) / 4,
        Math.min(a[1], b[1], c[1], d[1]),
        Math.max(a[1], b[1], c[1], d[1]),
        a[0],
        a[2],
        c[0],
        c[2]
      ]);
    this.tri(a, b, c, ua, ub, uc, col, ex, want);
    this.tri(a, c, d, ua, uc, ud, col, ex, want);
  }
  geo(exSize = 0, mat = null) {
    // memory (audit P0.1 / P1.7): normals as int8, colours as uint8 (only the attribute the material reads), and the CPU
    // copy of every attribute is dropped once it is on the GPU. The positions are kept only for the review agent
    // (URL ?revisor=1), which reads the city's triangles; nothing in the game does (~250 MB less)
    const g = new THREE.BufferGeometry();
    const free = function () {
      this.array = null;
    };
    g.setAttribute('position', KEEP_POS ? new THREE.Float32BufferAttribute(this.p, 3) : new THREE.Float32BufferAttribute(this.p, 3).onUpload(free));
    const N = new Int8Array(this.n.length);
    for (let i = 0; i < N.length; i++) N[i] = Math.round(this.n[i] * 127);
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3, true).onUpload(free));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2).onUpload(free));
    if (this.c.length) {
      let mx = 0;
      for (let i = 0; i < this.c.length; i++) if (this.c[i] > mx) mx = this.c[i];
      const col = () => {
        if (mx <= 1.001) {
          const C = new Uint8Array(this.c.length);
          for (let i = 0; i < C.length; i++) C[i] = Math.round(Math.max(0, this.c[i]) * 255);
          return new THREE.BufferAttribute(C, 3, true);
        }
        return new THREE.Float32BufferAttribute(this.c, 3);
      };
      const wantA = !mat || mat.userData.aCol,
        wantC = !mat || mat.vertexColors;
      if (wantA) g.setAttribute('aCol', col().onUpload(free));
      if (wantC) g.setAttribute('color', col().onUpload(free));
    }
    if (exSize) g.setAttribute('aEx', new THREE.Float32BufferAttribute(this.e, exSize).onUpload(free));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}
const CHUNKS = new Map(); // key -> {matKey: Acc}
function acc(x, z, mk) {
  const k = Math.floor(x / CHUNK) + ',' + Math.floor(z / CHUNK);
  let c = CHUNKS.get(k);
  if (!c) {
    c = {};
    CHUNKS.set(k, c);
  }
  return c[mk] || (c[mk] = new Acc());
}

// ---------- materials
const MAT = {};
(function makeMaterials() {
  // facade material with atlas logic
  const fm = new THREE.MeshStandardMaterial({
    map: TEX.facade,
    roughness: 0.88,
    metalness: 0.0
  });
  fm.userData.aCol = true;
  fm.onBeforeCompile = (sh) => {
    sh.uniforms.maskMap = { value: TEX.facadeMask };
    sh.uniforms.uNight = U.uNight;
    sh.uniforms.uWinLit = U.uWinLit;
    sh.uniforms.plOn = PLASTER.on;
    sh.uniforms.plDet = { value: PLASTER.det };
    sh.uniforms.plN1 = { value: PLASTER.n1 };
    sh.uniforms.plN2 = { value: PLASTER.n2 };
    sh.uniforms.uSty = {
      value: FSTY.map((d) => new THREE.Vector2(d[0], d[1]))
    };
    sh.vertexShader = sh.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec3 aCol; attribute vec2 aEx; varying vec3 vCol; varying vec2 vEx; varying vec2 vF;'
      )
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvCol = aCol; vEx = aEx; vF = uv;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform sampler2D maskMap; uniform float uNight; uniform float uWinLit; uniform float plOn; uniform sampler2D plDet, plN1, plN2; uniform vec2 uSty[16]; varying vec3 vCol; varying vec2 vEx; varying vec2 vF;\nfloat hsh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}'
      )
      .replace(
        '#include <map_fragment>',
        `
        float fl = floor(vF.y); vec2 cl = fract(vF);
        float row = fl < 0.5 ? 0.0 : 1.0;
        float aid = vEx.x; float acol = aid < 7.5 ? aid : aid - 8.0; float aband = aid < 7.5 ? 2.0 : 0.0;
        vec2 auv = vec2((acol + cl.x) / 8.0, (aband + row + cl.y) * 0.25);
        vec2 gx = dFdx(vF) * vec2(1.0/8.0, 0.25), gy = dFdy(vF) * vec2(1.0/8.0, 0.25);
        vec4 tc = textureGrad(map, auv, gx, gy);
        vec4 mk = textureGrad(maskMap, auv, gx, gy);
        diffuseColor.rgb *= mix(tc.rgb, tc.rgb * vCol, mk.r);
        // plaster: tiled in metres (bay/floor size of the style), one of 3 kinds per building
        vec2 puv = vF * uSty[int(clamp(aid, 0.0, 15.0))] / 3.2 + vec2(vEx.y * 0.37, vEx.y * 0.61);
        float pk = hsh(vec2(vEx.y * 7.3, 2.1)); vec3 pw = pk < 0.45 ? vec3(1.0, 0.0, 0.0) : (pk < 0.86 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
        float pd = dot(texture(plDet, puv).rgb, pw);
        float pa = mk.r * plOn; diffuseColor.rgb *= mix(1.0, 1.0 + (pd - 0.5) * 1.3, pa);
        float lit = step(1.0 - uWinLit, hsh(floor(vF) + vec2(vEx.y * 13.1, vEx.y)));`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        if (pa > 0.01) {
          vec4 pn1 = texture(plN1, puv), pn2 = texture(plN2, puv);
          vec2 nxy = vec2(dot(pw, vec3(pn1.r, pn1.b, pn2.g)), dot(pw, vec3(pn1.g, pn2.r, pn2.b))) * 2.0 - 1.0; nxy *= 0.9 * pa;
          vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 st0 = dFdx(puv), st1 = dFdy(puv);
          vec3 q1p = cross(q1, normal), q0p = cross(normal, q0);
          vec3 Tn = q1p * st0.x + q0p * st1.x, Bn = q1p * st0.y + q0p * st1.y; float dt = max(dot(Tn, Tn), dot(Bn, Bn));
          if (dt > 0.0) { float sc = inversesqrt(dt); normal = normalize(Tn * (nxy.x * sc) + Bn * (nxy.y * sc) + normal * sqrt(max(0.0, 1.0 - dot(nxy, nxy)))); }
        }`
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.12, mk.g);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, 0.6, mk.g * 0.6);')
      .replace(
        '#include <emissivemap_fragment>',
        // v1.4.47 (Jonay: las ventanas encendidas de noche eran rectángulos blancos planos): each window its own warm tone
        // (and now and then the blue of a television), brighter at the top (the ceiling lamp), some with a curtain half
        // drawn, and less strong (×2.1 burnt them white); gpuFacade does the same in TSL
        '#include <emissivemap_fragment>\nvec2 wf = fract(vF); float wh = hsh(floor(vF) + vec2(3.7, vEx.y));\n' +
          'vec3 wc = mix(vec3(1.0, 0.62, 0.3), vec3(1.0, 0.82, 0.55), wh); if (wh > 0.93) wc = vec3(0.55, 0.7, 1.0);\n' +
          'float wi = (0.55 + 0.45 * wh) * mix(0.6, 1.0, wf.y) * ((wh < 0.3 && wf.x > 0.55) ? 0.35 : 1.0);\n' +
          'totalEmissiveRadiance += mk.g * lit * uNight * wc * 1.35 * wi;'
      );
  };
  if (USE_GPU) gpuLazy(fm, gpuFacade); // v1.4.44: the same in TSL (02b_gpu_nodos.js)
  MAT.facade = fm;
  MAT.roofTile = new THREE.MeshStandardMaterial({
    map: TEX.roofTile,
    roughness: 0.8
  });
  MAT.roofFlat = new THREE.MeshStandardMaterial({
    map: TEX.roofFlat,
    roughness: 0.95,
    vertexColors: true
  });
  MAT.trim = new THREE.MeshStandardMaterial({
    roughness: 0.8,
    vertexColors: true
  });
  stoneWorld(MAT.trim, true); // v1.4.0: the dark (basalt) walls of cuttings and banks with the grain of stone (02_textures.js)
  MAT.stone = new THREE.MeshStandardMaterial({
    map: null,
    roughness: 0.9,
    color: 0x9a948a
  });
  MAT.balcony = new THREE.MeshStandardMaterial({
    map: TEX.balcony,
    roughness: 0.8
  });
  MAT.wood = new THREE.MeshStandardMaterial({ map: TEX.wood, roughness: 0.85 });
  MAT.grass = new THREE.MeshStandardMaterial({
    map: TEX.grass, // v1.3.7: 02_textures.js (a photo of Poly Haven when it has loaded)
    roughness: 0.95
  });
  MAT.tunnel = new THREE.MeshStandardMaterial({
    color: 0xb9b4a8,
    roughness: 0.9,
    side: THREE.DoubleSide,
    emissive: 0x2a2620,
    emissiveIntensity: 0.6
  });
  MAT.tunnelLight = new THREE.MeshBasicMaterial({
    color: 0xffe2a8,
    side: THREE.DoubleSide
  });
  MAT.glassHouse = new THREE.MeshStandardMaterial({
    color: 0xf1f4f1,
    roughness: 0.6,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide
  }); // milky plastic: reads as a greenhouse, not as an invisible building
  const road = (map, off, extra = {}) =>
    new THREE.MeshStandardMaterial({
      map,
      roughness: 0.92,
      polygonOffset: true,
      polygonOffsetFactor: -off,
      polygonOffsetUnits: -off * 2,
      ...extra
    });
  MAT.asphalt = road(TEX.asphalt, 3);
  MAT.asphaltLines = road(TEX.asphaltLines, 4);
  MAT.paving = road(TEX.paving, 3);
  MAT.sidewalk = road(TEX.sidewalk, 1);
  MAT.footway = road(TEX.sidewalk, 2);
  MAT.dirt = road(TEX.dirt, 1);
  MAT.tram = road(TEX.tram, 5);
  MAT.asphaltTop = road(TEX.asphalt, 4); // v1.4.0: plain asphalt over the lane lines, under zebra crossings and hatched areas (04f_cebreados.js, markClear)
  MAT.disc = road(TEX.asphalt, 3.5); // v0.99.5: under the lines (the discs at the joints of a lined road cut its lines in circles)
  MAT.discPave = road(TEX.paving, 3.5);
})();

// ---------- terrain with splat map
const SPLAT = {
  x0: HM.x0,
  z0: HM.z0,
  w: (HM.nx - 1) * HM.dx,
  h: (HM.nz - 1) * HM.dx,
  W: 2048,
  H: Math.round(2048 * ((HM.nz - 1) / (HM.nx - 1)))
};
function buildSplat() {
  const { c, x, sx, P, poly, AT } = buildSplatPart1();
  const { areaCol, order } = buildSplatPart2();
  const { m, y } = buildSplatPart3(order, AT, x, poly, areaCol, sx, P);
  y.fillStyle = '#000';
  y.fillRect(0, 0, SPLAT.W, SPLAT.H);
  const mpoly = (coords, fill) => {
    y.beginPath();
    for (let i = 0; i < coords.length; i += 2) {
      const p = P(coords[i], coords[i + 1]);
      i ? y.lineTo(p[0], p[1]) : y.moveTo(p[0], p[1]);
    }
    y.closePath();
    y.fillStyle = fill;
    y.fill();
  };
  y.lineJoin = 'round';
  for (const b of DATA.B) {
    y.lineWidth = 12 * sx;
    y.strokeStyle = '#999';
    mpoly(b[6], '#999');
    y.stroke();
  }
  for (const a of DATA.A) if (['residential', 'industrial'].includes(AT[a[0]])) mpoly(a[2], '#777');
  mpoly(HIST_CORE, '#fff');
  for (const a of DATA.A) if (['square', 'parking', 'playground'].includes(AT[a[0]])) mpoly(a[2], '#fff');
  for (const a of DATA.A)
    if (['park', 'garden', 'grass', 'pitch', 'forest', 'water', 'farmland', 'meadow', 'scrub', 'cemetery', 'orchard'].includes(AT[a[0]]))
      mpoly(a[2], '#000');
  SPLAT.mask = m;
  return c;
}
/** (v1.1.7, code quality) part of buildSplat: furrows */
function buildSplatPart3(order, AT, x, poly, areaCol, sx, P) {
  for (const k of order)
    for (const a of DATA.A)
      if (AT[a[0]] === k) {
        x.lineWidth = 1;
        poly(a[2], areaCol[k]);
        if (k === 'farmland') {
          // furrows
          x.save();
          poly(a[2]);
          x.clip();
          x.strokeStyle = 'rgba(90,70,45,.35)';
          x.lineWidth = 1.2;
          for (let i = -SPLAT.H; i < SPLAT.W; i += 5) {
            x.beginPath();
            x.moveTo(i, 0);
            x.lineTo(i + SPLAT.H * 0.6, SPLAT.H);
            x.stroke();
          }
          x.restore();
        }
        if (k === 'pitch') {
          x.lineWidth = 1;
          poly(a[2], null, 'rgba(255,255,255,.7)');
        }
      }
  // roads (for distance look)
  const RT = DATA.RT;
  for (const rd of DATA.R) {
    const t = RT[rd[0]];
    const c2 = rd[4];
    const w = rd[2];
    x.strokeStyle =
      t === 'pedestrian' || ((rd[3] >> 3) & 3) === 1
        ? '#8f8a80'
        : t === 'track' || t === 'path'
          ? '#9a8566'
          : t === 'footway' || t === 'steps'
            ? '#a8a298'
            : '#4a4a4c';
    x.lineWidth = Math.max(1, w * sx * (t === 'footway' ? 1 : 1.35));
    x.lineCap = 'round';
    x.beginPath();
    for (let i = 0; i < c2.length; i += 2) {
      const p = P(c2[i], c2[i + 1]);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.stroke();
  }
  for (const b of DATA.B) {
    x.lineWidth = 1;
    poly(b[6], '#6d6960');
  }
  // paving mask (R channel): historic core, squares, urban halos
  const m = mkCanvas(SPLAT.W, SPLAT.H),
    y = m.getContext('2d');
  return { m, y };
}
/** (v1.1.7, code quality) part of buildSplat */
function buildSplatPart2() {
  const areaCol = {
    park: '#5f8a3e',
    garden: '#6c9146',
    grass: '#6f9a45',
    farmland: '#8b8a4e',
    meadow: '#7f9650',
    pitch: '#4f8a3a',
    forest: '#3f6230',
    scrub: '#6f7a45',
    water: '#4a7fa0',
    cemetery: '#86866a',
    playground: '#b49a74',
    parking: '#6b6b6b',
    residential: '#a09a8c',
    industrial: '#8f8c86',
    square: '#b8b2a6',
    sports: '#9c7b5b',
    orchard: '#6c8844'
  };
  const order = [
    'residential',
    'industrial',
    'farmland',
    'meadow',
    'orchard',
    'scrub',
    'forest',
    'grass',
    'park',
    'garden',
    'cemetery',
    'sports',
    'pitch',
    'playground',
    'parking',
    'square',
    'water'
  ];
  return { areaCol, order };
}
/** (v1.1.7, code quality) part of buildSplat: base: rural terrain with noise (greens/ochres of La Laguna) */
function buildSplatPart1() {
  const c = mkCanvas(SPLAT.W, SPLAT.H),
    x = c.getContext('2d');
  const sx = SPLAT.W / SPLAT.w,
    sz = SPLAT.H / SPLAT.h;
  const P = (px, pz) => [(px - SPLAT.x0) * sx, (pz - SPLAT.z0) * sz];
  // base: rural terrain with noise (greens/ochres of La Laguna)
  x.fillStyle = '#7c8452';
  x.fillRect(0, 0, SPLAT.W, SPLAT.H);
  const r = mulberry(99);
  for (let i = 0; i < 2600; i++) {
    x.fillStyle = pick(['rgba(110,120,70,.35)', 'rgba(150,130,85,.3)', 'rgba(95,110,60,.35)', 'rgba(160,145,100,.25)']);
    const R = 6 + r() * 40;
    x.beginPath();
    x.arc(r() * SPLAT.W, r() * SPLAT.H, R, 0, 7);
    x.fill();
  }
  const poly = (coords, fill, stroke) => {
    x.beginPath();
    for (let i = 0; i < coords.length; i += 2) {
      const p = P(coords[i], coords[i + 1]);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.closePath();
    if (fill) {
      x.fillStyle = fill;
      x.fill();
    }
    if (stroke) {
      x.strokeStyle = stroke;
      x.stroke();
    }
  };
  // urban halo around buildings
  x.lineJoin = 'round';
  for (const b of DATA.B) {
    x.lineWidth = 16 * sx;
    poly(b[6], '#9d978a', '#9d978a');
  }
  const AT = DATA.AT;
  return { c, x, sx, P, poly, AT };
}
let SPLATCANVAS;
// tunnel cuttings: kept in a small float texture (mobile GPUs have few fragment uniforms)
// rows: 0 = segment (x1,z1,x2,z2), 1 = (width,0,0,0), 2 = group bbox, 3 = group range (start,end)
const NCUT = 2048, // (v1.4.51: the dug-out pitches)
  NGRP = 256; // v1.2.0: room for the tramos (the TF-5 at San Lázaro)
const TCUT_DATA = new Float32Array(NCUT * 4 * 4);
const TCUT_TEX = new THREE.DataTexture(TCUT_DATA, NCUT, 4, THREE.RGBAFormat, THREE.FloatType);
TCUT_TEX.magFilter = TCUT_TEX.minFilter = THREE.NearestFilter;
TCUT_TEX.needsUpdate = true;
const TCUT_U = { tex: { value: TCUT_TEX }, n: { value: 0 } };
// coarse 32 m occupancy grid so almost every terrain pixel skips the cut loop with a single fetch
const CG = { s: 32, x0: WORLD.x0 - 64, z0: WORLD.z0 - 64 };
CG.nx = Math.ceil((WORLD.x1 - WORLD.x0 + 128) / CG.s);
CG.nz = Math.ceil((WORLD.z1 - WORLD.z0 + 128) / CG.s);
const CG_DATA = new Uint8Array(CG.nx * CG.nz);
const CG_TEX = new THREE.DataTexture(CG_DATA, CG.nx, CG.nz, THREE.RedFormat, THREE.UnsignedByteType);
CG_TEX.magFilter = CG_TEX.minFilter = THREE.NearestFilter;
CG_TEX.needsUpdate = true;
function finalizeCuts() {
  try {
    fitTerrainToRoads(); // v1.4.50
  } catch (e) {
    console.error('fitTerrainToRoads', e);
  }
  TCUTS_READY = true;
  const n = Math.min(NCUT, TCUTS.length);
  let g = -1,
    last = null;
  const D = TCUT_DATA,
    R = (row, i) => (row * NCUT + i) * 4;
  for (let i = 0; i < n; i++) {
    const c = TCUTS[i];
    D.set([c[0], c[1], c[2], c[3]], R(0, i));
    D[R(1, i)] = c[4];
    D[R(1, i) + 1] = c[6] ?? 1e9;
    D[R(1, i) + 2] = c[7] ?? 1e9;
    D[R(1, i) + 3] = c[8] ?? -1e9; // (no floor: only the terrain is cut)
    if (c[5] !== last) {
      if (g + 1 >= NGRP) break;
      g++;
      last = c[5];
      D.set([1e9, 1e9, -1e9, -1e9], R(2, g));
      D.set([i, i, 0, 0], R(3, g));
    }
    const b = R(2, g),
      e = c[4] + 1;
    D[b] = Math.min(D[b], c[0] - e, c[2] - e);
    D[b + 1] = Math.min(D[b + 1], c[1] - e, c[3] - e);
    D[b + 2] = Math.max(D[b + 2], c[0] + e, c[2] + e);
    D[b + 3] = Math.max(D[b + 3], c[1] + e, c[3] + e);
    D[R(3, g) + 1] = i + 1;
  }
  TCUT_U.n.value = g + 1;
  TCUT_TEX.needsUpdate = true;
  for (let i = 0; i < n; i++) {
    const c = TCUTS[i],
      e = c[4] + 1;
    const i0 = Math.max(0, Math.floor((Math.min(c[0], c[2]) - e - CG.x0) / CG.s)),
      i1 = Math.min(CG.nx - 1, Math.floor((Math.max(c[0], c[2]) + e - CG.x0) / CG.s));
    const j0 = Math.max(0, Math.floor((Math.min(c[1], c[3]) - e - CG.z0) / CG.s)),
      j1 = Math.min(CG.nz - 1, Math.floor((Math.max(c[1], c[3]) + e - CG.z0) / CG.s));
    for (let j = j0; j <= j1; j++) for (let k = i0; k <= i1; k++) CG_DATA[j * CG.nx + k] = 255;
  }
  CG_TEX.needsUpdate = true;
}
// v1.0.8 (Jonay: «la entrada al parking tiene una carretera encima… esto no puede pasar nunca»): the streets, pavements,
// plazas and lines drawn at ground level over an open ramp or cutting are cut too, like the terrain; only what lies above
// its floor (+0.8 m) and under the ground on top (+1.2 m): the ramp's own floor and the bridges over it stay
function cutAware(mat) {
  if (!mat || mat.userData.cutAware) return;
  mat.userData.cutAware = true;
  const prev = mat.onBeforeCompile,
    prevKey = mat.customProgramCacheKey ? mat.customProgramCacheKey.bind(mat) : null;
  mat.onBeforeCompile = (sh, r) => {
    if (prev) prev.call(mat, sh, r);
    sh.uniforms.uCutTex = TCUT_U.tex;
    sh.uniforms.uGrpN = TCUT_U.n;
    sh.uniforms.uCG = { value: CG_TEX };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCW;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvCW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCW; uniform highp sampler2D uCutTex; uniform int uGrpN; uniform sampler2D uCG;')
      .replace(
        'void main() {',
        `void main() {
        { ivec2 cgc = ivec2(floor((vCW.xz - vec2(${CG.x0.toFixed(1)}, ${CG.z0.toFixed(1)})) / ${CG.s.toFixed(1)}));
          if (cgc.x >= 0 && cgc.y >= 0 && cgc.x < ${CG.nx} && cgc.y < ${CG.nz} && texelFetch(uCG, cgc, 0).r > 0.5) for (int g = 0; g < ${NGRP}; g++) { if (g >= uGrpN) break; vec4 B = texelFetch(uCutTex, ivec2(g, 2), 0); if (vCW.x < B.x || vCW.z < B.y || vCW.x > B.z || vCW.z > B.w) continue;
            vec4 rg = texelFetch(uCutTex, ivec2(g, 3), 0);
            for (int i = int(rg.x); i < int(rg.y); i++) { vec4 c = texelFetch(uCutTex, ivec2(i, 0), 0); vec4 cw = texelFetch(uCutTex, ivec2(i, 1), 0); if (cw.w < -1e8) continue; vec2 ab = c.zw - c.xy; float t = clamp(dot(vCW.xz - c.xy, ab) / max(dot(ab, ab), 1e-3), 0.0, 1.0); vec2 q = c.xy + ab * t - vCW.xz;
              if (dot(q, q) < (cw.x - 0.1) * (cw.x - 0.1) && vCW.y > mix(cw.y, cw.z, t) + 0.8 && vCW.y < cw.w) discard; } } }`
      );
  };
  mat.customProgramCacheKey = () => (prevKey ? prevKey() : '') + '|cut';
  mat.needsUpdate = true;
  if (USE_GPU) gpuLazy(mat, gpuCutAware); // v1.4.44
}
function buildTerrain() {
  const { g, m, mtex } = buildTerrainPart1();
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCutTex = TCUT_U.tex;
    sh.uniforms.uGrpN = TCUT_U.n;
    sh.uniforms.uCG = { value: CG_TEX };
    sh.uniforms.uDetail = { value: TEX.detail };
    sh.uniforms.uMask = { value: mtex };
    sh.uniforms.uPave = { value: TEX.paving };
    sh.uniforms.uGrassT = { value: TEX.grass }; // v1.3.9: photo detail on the terrain (Poly Haven)
    sh.uniforms.uDirtT = { value: TEX.dirt };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vW;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvW = position.xz;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform sampler2D uDetail; uniform sampler2D uMask; uniform sampler2D uPave; uniform sampler2D uGrassT; uniform sampler2D uDirtT; varying vec2 vW;'
      )
      .replace(
        'void main() {',
        `uniform highp sampler2D uCutTex; uniform int uGrpN; uniform sampler2D uCG;
      void main() {
        ivec2 cgc = ivec2(floor((vW - vec2(${CG.x0.toFixed(1)}, ${CG.z0.toFixed(1)})) / ${CG.s.toFixed(1)}));
        bool cgIn = cgc.x >= 0 && cgc.y >= 0 && cgc.x < ${CG.nx} && cgc.y < ${CG.nz};
        if (cgIn && texelFetch(uCG, cgc, 0).r > 0.5) for (int g = 0; g < ${NGRP}; g++) { if (g >= uGrpN) break; vec4 B = texelFetch(uCutTex, ivec2(g, 2), 0); if (vW.x < B.x || vW.y < B.y || vW.x > B.z || vW.y > B.w) continue;
          vec4 rg = texelFetch(uCutTex, ivec2(g, 3), 0);
          for (int i = int(rg.x); i < int(rg.y); i++) { vec4 c = texelFetch(uCutTex, ivec2(i, 0), 0); float cw = texelFetch(uCutTex, ivec2(i, 1), 0).x; vec2 ab = c.zw - c.xy; float t = clamp(dot(vW - c.xy, ab) / max(dot(ab, ab), 1e-3), 0.0, 1.0); vec2 q = c.xy + ab * t - vW; if (dot(q, q) < cw * cw) discard; } }`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\nif (!gl_FrontFacing) diffuseColor.rgb = vec3(0.16, 0.12, 0.09);'
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        // v1.3.9 (Jonay: «sigue con las texturas»): the colour of the map (splat) keeps its hue, and the photo of grass (where it
        // is green) or of dry earth (elsewhere) gives it its grain, divided by its own mean (suelo_polyhaven.py) so the
        // brightness stays; the old painted noise only for the big patches now
        {
          vec3 bc = diffuseColor.rgb;
          float gr = clamp((bc.g - max(bc.r, bc.b)) * 9.0, 0.0, 1.0);
          vec3 tg = texture2D(uGrassT, vW / 4.0).rgb / vec3(0.0966, 0.1814, 0.0409);
          vec3 td = texture2D(uDirtT, vW / 4.0).rgb / vec3(0.2304, 0.1488, 0.0828);
          vec3 ph = mix(td, tg, gr);
          ph = mix(vec3(dot(ph, vec3(0.3333))), ph, 0.35); // (mostly the grain, a little of the photo's tint)
          diffuseColor.rgb *= mix(vec3(1.0), clamp(ph, 0.0, 2.5), 0.85);
        }
        diffuseColor.rgb *= (texture2D(uDetail, vW / 7.0).r * 0.15 + texture2D(uDetail, vW / 53.0).g * 0.55 + 0.62) * 0.95;
        float pm = texture2D(uMask, vMapUv).r;
        vec3 pv = texture2D(uPave, vW / 4.0).rgb * vec3(1.0, 0.98, 0.95);
        diffuseColor.rgb = mix(diffuseColor.rgb, pv * mix(0.8, 1.0, pm), smoothstep(0.3, 0.8, pm));`
      );
  };
  if (USE_GPU) gpuLazy(m, (mm) => gpuTerrain(mm, mtex)); // v1.4.44
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  scene.add(mesh);
  TERRAIN_MESH = mesh; // (v1.4.50: fitTerrainToRoads)
  return mesh;
}
let TERRAIN_MESH = null;
/** v1.4.50 (Jonay, Autopista del Norte en Cercado Mesa, X −24, Y 1083: «vuelve a aparecer textura rara que se superpone a la
 *  pista; lo raro es que encoge si me alejo y ocupa más al acercarse»): it was the ground (16 m squares following the
 *  relief) a few cm over the asphalt where a road runs across a slope or two carriageways part (the road is drawn flat
 *  across its width); the depth offset of the roads hid it from far, not from near. Nothing lowered the ground under the
 *  roads: now, after the roads are built, every corner of the ground's squares under a piece of asphalt (CSURF, 2 m
 *  cells) that stands above that asphalt goes 15 cm under it (not under a building, not in a cutting or tunnel, never
 *  more than 3 m); heightAt follows (HM) */
function fitTerrainToRoads() {
  if (!TERRAIN_MESH) return;
  const pos = TERRAIN_MESH.geometry.attributes.position,
    nx = HM.nx,
    nz = HM.nz,
    changed = new Map();
  for (const [tk, T] of CSURF) {
    const ti = Math.round(tk / 100003),
      tj = tk - ti * 100003;
    for (let a = 0; a < 20; a++)
      for (let b = 0; b < 20; b++) {
        const v = T.a[a * 20 + b];
        if (v === -32768) continue;
        const y = T.b + v / 100,
          x = (ti * 20 + a + 0.5) * 2,
          z = (tj * 20 + b + 0.5) * 2;
        if (heightAt(x, z) <= y - 0.08) continue;
        if (inCut(x, z, 0.5)) continue;
        // (not by a tunnel or a bridge: their mouths and abutments have their own ground; a tunnel's floor is under it)
        const rn = ROADSEG.nearest(x, z, (r) => r[0] <= 12 && (r[3] & 6) !== 0);
        if (rn && rn.d < DATA.R[rn.ri][2] / 2 + 4) continue;
        const gx = Math.floor((x - HM.x0) / HM.dx),
          gz = Math.floor((z - HM.z0) / HM.dx);
        if (gx < 0 || gz < 0 || gx >= nx - 1 || gz >= nz - 1) continue;
        const want = Math.round((y - 0.15) * 10);
        for (const [di, dj] of [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1]
        ]) {
          const k = (gz + dj) * nx + gx + di,
            cur = changed.has(k) ? changed.get(k) : HM.a[k];
          if (want >= cur || HM.a[k] - want > 30) continue;
          if (inAnyBuilding(HM.x0 + (gx + di) * HM.dx, HM.z0 + (gz + dj) * HM.dx)) continue;
          changed.set(k, want);
        }
      }
  }
  for (const [k, v] of changed) {
    HM.a[k] = v;
    pos.setY(k, v / 10);
  }
  if (changed.size) {
    pos.needsUpdate = true;
    TERRAIN_MESH.geometry.computeVertexNormals();
  }
  window.__terrFit = changed.size; // (tests)
}
/** (v1.1.7, code quality) part of buildTerrain */
function buildTerrainPart1() {
  SPLATCANVAS = buildSplat();
  const tex = canvasTex(SPLATCANVAS, { repeat: false });
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const nx = HM.nx,
    nz = HM.nz;
  const pos = new Float32Array(nx * nz * 3),
    uv = new Float32Array(nx * nz * 2);
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const k = j * nx + i,
        x = HM.x0 + i * HM.dx,
        z = HM.z0 + j * HM.dx;
      pos[k * 3] = x;
      pos[k * 3 + 1] = HM.a[k] / 10;
      pos[k * 3 + 2] = z;
      uv[k * 2] = i / (nx - 1);
      uv[k * 2 + 1] = 1 - j / (nz - 1);
    }
  const idx = [];
  for (let j = 0; j < nz - 1; j++)
    for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i,
        b = a + 1,
        c = a + nx,
        d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.97,
    side: THREE.DoubleSide
  }); // seen from below (from inside a cutting) it reads as earth, not as a hole
  const mtex = canvasTex(SPLAT.mask, { repeat: false, srgb: false });
  mtex.wrapS = mtex.wrapT = THREE.ClampToEdgeWrapping;
  SPLAT.mtex = mtex; // (v1.2.0: corrBuildTramos clears the paving over its cuttings and tubes)
  return { g, m, mtex };
}

// ---------- roads
const RTN = DATA.RT;
const ROADCLASS = (rd) => {
  const t = RTN[rd[0]],
    paved = (rd[3] >> 3) & 3;
  if (paved === 2 || t === 'track' || t === 'path') return 'dirt';
  if (t === 'footway' || t === 'steps' || t === 'cycleway') return 'footway';
  if (t === 'pedestrian' || paved === 1) return 'paving';
  // v0.99.5: every lined road with its own lanes (laneMk); a one-way slip road with its edge lines only. v1.4.82 (Jonay, 2-dic:
  // «la Trinidad quedó muy estrecha, no sé por qué no tiene marcas viales»): each carriageway of the Trinidad is 6 m (two
  // lanes of 3 m, measured by Jonay) and only 6,5 m or more had lines: a one-way street with room for two lanes of 2,8 m
  // has its lines too
  if (rd[0] <= 8 && (rd[2] >= 6.5 || (rd[3] & 1 && rd[2] >= 5.6))) return 'asphaltLines';
  return 'asphalt';
};
const YOFF = {
  sidewalk: 0.09,
  dirt: 0.08,
  footway: 0.1,
  asphalt: 0.13,
  paving: 0.13,
  asphaltLines: 0.15,
  disc: 0.14,
  discPave: 0.135,
  tram: 0.17,
  asphaltTop: 0.165
}; // v0.99.5: the junction discs under the lines
// v0.99.5 (Jonay: «las marcas viales deben ser coherentes»): each lined road with the marks of its lanes, made to its
// width: a one-way carriageway (motorway, slip road, the Vía de Ronda's directions) has its solid edge lines with the
// wider hard shoulder on the right and dashed lines between its lanes; a two-way road has a centre line (double and
// solid with 4 lanes) and its lanes. One texture per kind and width, made when first needed; u = 0 is the right side.
const isLines = (mk) => mk === 'asphaltLines' || mk.startsWith('aL_');
// v1.1.1 (Jonay: «hay muchas zonas de 2 carriles que lo que tienen en realidad es 2 carriles y una fila de aparcamientos
// a los lados»): which sides of a street have a parking lane. From the OSM tags when the street has them (DATA.LN,
// tools/carriles.py: [lanes, left, right], -1 = no data), else by its width (the rule buildParked used). +1 = the side
// at u = 0 of the ribbon (left of the way's direction), -1 = the other one.
const PARKSIDE = new Map();
let RD_INDEX = null;
function parkSides(rd) {
  let ps = PARKSIDE.get(rd);
  if (ps) return ps;
  if (!RD_INDEX) {
    RD_INDEX = new Map();
    DATA.R.forEach((r, i) => RD_INDEX.set(r, i));
  }
  const t = RTN[rd[0]],
    w = rd[2],
    ow = !!(rd[3] & 1),
    c = rd[4],
    ln = DATA.LN ? DATA.LN[RD_INDEX.get(rd)] : null;
  ps = { sides: [], lanes: ln && ln[0] > 0 ? ln[0] : -1, osm: false };
  const fast = rd[0] <= 4 || /V[ií]a de Ronda|Autopista|Autov[ií]a/i.test(rd[1] >= 0 ? STR[rd[1]] || '' : '');
  // v1.2.0 (Jonay, boca sur de San Honorato: las rayas de la bajada no casaban con las del túnel): no parking lane in a
  // tunnel, on a bridge or down a cutting (its band line looked like a third lane)
  let sunk = !!(rd[3] & 6) || !!(rd[3] & 32); // (v1.4.51: no parking round a roundabout's ring either: Jonay, «¿pusiste aparcamiento alrededor de la rotonda? Eso está mal»)
  try {
    sunk = sunk || DEP.has(RD_INDEX.get(rd));
  } catch (e) {
    /* (called before DEP exists) */
  }
  if (
    !fast &&
    !sunk &&
    ROADCLASS(rd) !== 'paving' &&
    ['secondary', 'secondary_link', 'tertiary', 'tertiary_link', 'unclassified', 'residential', 'living_street'].includes(t)
  ) {
    const strip = stripSides(rd);
    if (ln && (ln[1] >= 0 || ln[2] >= 0)) {
      ps.osm = true;
      ps.src = 'osm';
      if (ln[1] > 0) ps.sides.push(1);
      if (ln[2] > 0) ps.sides.push(-1);
    } // OSM: left of the way = u 0
    else if (strip.length) {
      ps.sides = strip;
      ps.src = 'tira';
    } // v1.1.2: a street-side car park of the OSM along it
    else {
      ps.src = 'ancho';
      const lanesW = (ps.lanes > 0 ? ps.lanes : ow ? (TWINS.has(RD_INDEX.get(rd)) ? 2 : 1) : 2) * 3.1, // (v1.4.50: half of a dual avenue: two lanes first)
        free = w - lanesW - 0.6; // what is left beside the lanes
      if (ps.lanes > 0) {
        if (free >= 4.3) ps.sides = [1, -1];
        else if (free >= 2.1) ps.sides = [((c[0] * 13 + c[1] * 7) | 0) % 2 ? 1 : -1];
      } else if (ow) {
        // (v1.4.50, Jonay: «en los Menceyes, por ejemplo, hay dos carriles y aparcamientos al lado derecho en zonas donde
        // caben los coches»): a one-way street parks on its right (side 1); half of a dual avenue only beyond its two lanes
        const lanes = TWINS.has(RD_INDEX.get(rd)) ? 5.6 : 2.8;
        if (w - 4.4 >= lanes + 1.8) ps.sides = [1, -1];
        else if (w - 2.2 >= lanes + 0.6) ps.sides = [1];
      } else {
        const lane = clamp(w / 4, 1.3, w >= 13 ? 2.4 : 1.7),
          gap = w / 2 - 1.9 - (lane + 1.0);
        if (gap >= 0.35) ps.sides = w >= 12 ? [1, -1] : [((c[0] * 13 + c[1] * 7) | 0) % 2 ? 1 : -1];
      }
    }
  }
  // v1.4.50 (Jonay, La Trinidad y Av. Leonardo Torriani: «solo hay un carril»): half of a dual avenue keeps two lanes; a
  // parking lane that leaves no room for them (2 × 2.8 m) goes
  if (ow && ps.sides.length && ps.lanes <= 0 && TWINS.has(RD_INDEX.get(rd)))
    while (ps.sides.length && w - ps.sides.length * 2.2 < 5.6) ps.sides.pop();
  PARKSIDE.set(rd, ps);
  return ps;
}
// v1.1.2 (Jonay: «lo de la zona de aparcamientos aplica a muchos más sitios»): the OSM's street-side car parks (thin
// «parking» areas drawn along a street) tell which side of it has a parking lane: two of three points along the street,
// just beside its kerb, inside one of them
let PARK_STRIPS = null;
function stripSides(rd) {
  stripSidesPart1(); // (mean width under ~9 m: a strip, not a car park)
  if (!PARK_STRIPS.length) return [];
  const c = rd[4],
    w = rd[2],
    out = [];
  let L = 0;
  for (let i = 0; i + 3 < c.length; i += 2) L += hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
  if (L < 12) return out;
  for (const side of [1, -1]) {
    let hits = 0;
    for (const f of [0.2, 0.5, 0.8]) {
      let d = f * L,
        k = 0;
      while (k + 3 < c.length) {
        const sl = hyp(c[k + 2] - c[k], c[k + 3] - c[k + 1]);
        if (d <= sl) break;
        d -= sl;
        k += 2;
      }
      if (k + 3 >= c.length) continue;
      const sl = hyp(c[k + 2] - c[k], c[k + 3] - c[k + 1]) || 1,
        ux = (c[k + 2] - c[k]) / sl,
        uz = (c[k + 3] - c[k + 1]) / sl,
        x0 = c[k] + ux * d,
        z0 = c[k + 1] + uz * d;
      for (const off of [w / 2 + 1.0, w / 2 - 1.1]) {
        const x = x0 - uz * off * side,
          z = z0 + ux * off * side;
        if (PARK_STRIPS.some((p) => x >= p.bb[0] && x <= p.bb[1] && z >= p.bb[2] && z <= p.bb[3] && pip(x, z, p.c))) {
          hits++;
          break;
        }
      }
    }
    if (hits >= 2) out.push(side);
  }
  return out;
}
/** (v1.1.7, code quality) part of stripSides */
function stripSidesPart1() {
  if (!PARK_STRIPS) {
    PARK_STRIPS = [];
    for (const a of DATA.A) {
      if (DATA.AT[a[0]] !== 'parking' || !a[2]) continue;
      const c = a[2],
        n = c.length / 2;
      let A = 0,
        P = 0,
        x0 = 1e9,
        x1 = -1e9,
        z0 = 1e9,
        z1 = -1e9;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        A += c[2 * i] * c[2 * j + 1] - c[2 * j] * c[2 * i + 1];
        P += hyp(c[2 * j] - c[2 * i], c[2 * j + 1] - c[2 * i + 1]);
        x0 = Math.min(x0, c[2 * i]);
        x1 = Math.max(x1, c[2 * i]);
        z0 = Math.min(z0, c[2 * i + 1]);
        z1 = Math.max(z1, c[2 * i + 1]);
      }
      A = Math.abs(A / 2);
      if (P > 0 && (2 * A) / P < 4.5) PARK_STRIPS.push({ c, bb: [x0, x1, z0, z1] });
    }
  }
}
function parkStats() {
  const st = {};
  for (const ps of PARKSIDE.values()) {
    const k = (ps.src || 'nada') + ':' + ps.sides.length;
    st[k] = (st[k] || 0) + 1;
  }
  return st;
} // (sonda_aparcamiento.py)
function laneMk(rd, plain = false, hide = null) {
  const { w, ow, mot, p0, p1, n } = laneMkPart1(rd);
  const key =
    'aL_' +
    (plain ? 'r' : ow ? 'o' : 't') +
    n +
    '_' +
    Math.round(w * 10) +
    (mot ? 'm' : '') +
    (p0 ? 'p' : '') +
    (p1 ? 'q' : '') +
    (hide && hide.includes(1) ? 'H' : '') +
    (hide && hide.includes(-1) ? 'J' : '') +
    (hide && hide.includes('in') ? 'I' : '') +
    (hide && hide.includes('solid') ? 'S' : '');
  if (MAT[key]) return key;
  const { c } = laneMkPart2(w, p0, hide, p1, plain, ow, mot, n);
  MAT[key] = MAT.asphaltLines.clone();
  MAT[key].map = canvasTex(c);
  YOFF[key] = YOFF.asphaltLines;
  SURF_MK.add(key);
  return key;
}
/** (v1.1.7, code quality) part of laneMk */
function laneMkPart2(w, p0, hide, p1, plain, ow, mot, n) {
  const c = mkCanvas(256, 512),
    y = c.getContext('2d');
  y.drawImage(TEX.asphaltC, 0, 0, 256, 256);
  y.drawImage(TEX.asphaltC, 0, 256, 256, 256);
  const px = 256 / w,
    line = (m, wd, dash) => {
      const x = Math.round(m * px - (wd * px) / 2),
        ww = Math.max(3, Math.round(wd * px));
      y.fillStyle = '#ece9e0';
      if (!dash) y.fillRect(x, 0, ww, 512);
      else for (let v = 0; v < 512; v += 512 / dash[1]) y.fillRect(x, v + 8, ww, (512 / dash[1]) * dash[0]);
    };
  const bays = (from, to) => {
    y.fillStyle = '#ece9e0';
    const x0 = Math.round(Math.min(from, to) * px),
      x1 = Math.round(Math.max(from, to) * px);
    for (let v = 0; v < 512; v += 512 / 1.6) y.fillRect(x0, v, x1 - x0, 3);
  }; // a bay every ~5 m (the texture is 8 m long)
  /* v1.1.4 (Jonay, foto de C. Narciso de Vera: «las plazas aquí se suelen poner con línea discontinua y sin dividir el largo de los coches»): the parking band is only a short-dashed line, no bays */
  if (p0 && !(hide && hide.includes(1))) line(p0, 0.12, [0.4, 6]);
  if (p1 && !(hide && hide.includes(-1))) line(w - p1, 0.12, [0.4, 6]);
  if (plain) {
    /* no lane lines */
  } else if (ow) {
    const so = mot ? 1.6 : 0.6,
      si = mot ? 0.6 : 0.35,
      a = p0 + (p0 ? 0.3 : so),
      b = w - p1 - (p1 ? 0.3 : si),
      lw = (b - a) / n; // right shoulder (u = 0) wider than the left one
    if (!p0) line(so, 0.18);
    if (!p1 && !(hide && hide.includes('in'))) line(w - si, 0.18); // (v1.2.0: not on the inner side of a half of a dual road with no median: its centre line goes between both)
    for (let k = 1; k < n; k++) line(a + lw * k, 0.14, mot ? [0.38, 1] : [0.5, 2]);
  } else {
    const e = 0.35,
      a = p0 || e,
      b = w - (p1 || e),
      mid = (a + b) / 2,
      half = (b - a) / 2;
    if (!p0) line(e, 0.15);
    if (!p1) line(w - e, 0.15);
    if (n >= 4) {
      line(mid - 0.12, 0.1);
      line(mid + 0.12, 0.1);
      for (const sd of [-1, 1]) line(mid + (sd * half) / 2, 0.12, [0.4, 2]);
    } else line(mid, 0.14, hide && hide.includes('solid') ? null : [0.5, 4]); // (v1.2.0: solid where overtaking is forbidden, e.g. the underpass of San Honorato)
  }
  return { c };
}
/** (v1.1.7, code quality) part of laneMk: plain: a street without lane lines (residential…): only its parking lanes; hide: sides whose band line is left out here (a no-parking sign, Mapillary) */
function laneMkPart1(rd) {
  // plain: a street without lane lines (residential…): only its parking lanes; hide: sides whose band line is left out here (a no-parking sign, Mapillary)
  const w = rd[2],
    ow = !!(rd[3] & 1),
    mot = rd[0] <= 1,
    ps = parkSides(rd),
    PB = 2.2;
  const p0 = ps.sides.includes(1) ? PB : 0,
    p1 = ps.sides.includes(-1) ? PB : 0,
    wl = w - p0 - p1; // the carriageway between the parking bands
  // (v1.4.50, Jonay: «ahora solo hay un carril»: a one-way street counted its lanes as a motorway's, 3.5 m and 1.2 m of
  // shoulders: a 6 m carriageway (La Trinidad, measured: two lanes of 3 m) gave one. In town, lanes of 2.8 m or more)
  const n = ow
    ? clamp(
        mot
          ? ps.lanes >= 2
            ? ps.lanes // (v1.4.51, Jonay: «la conexión Norte-Sur solo tiene 2 carriles»: the map's lanes; filling the width only where it says none or one)
            : Math.round((wl - 2.2) / 3.5) // (v1.4.50, Jonay: «se perdieron las marcas de carriles en la pista»: a 13.4 m motorway the map gives as one lane drew no lines; its lanes fill its width)
          : ps.lanes > 0
            ? ps.lanes
            : Math.min(2, Math.floor((wl - 0.4) / 2.8)), // (at most two in town unless the map says more: Jonay, 3-nov, «hay muchas zonas de 2 carriles que lo que tienen en realidad es 2 carriles y una fila de aparcamientos»)
        1,
        5
      )
    : ps.lanes >= 4 || (ps.lanes < 0 && wl >= 12.5)
      ? 4
      : 2;
  return { w, ow, mot, p0, p1, n };
}
// v0.73 (agente revisor: «se hunde 0,3–1,1 m bajo la superficie visible» on paths and pavements): where a ribbon
// drawn as a straight chord across its width stands clearly above the terrain (a hollow under a path), remember its
// height in 3 m cells so people walk on what you see (08_player.js, surfAt)
const SURF = new Map(),
  SURF_MK = new Set(['footway', 'paving', 'sidewalk', 'asphalt', 'asphaltLines', 'dirt']); // (+ the lane textures, laneMk)
function surfMark(x, z, y) {
  const k = Math.floor(x / 3) * 100003 + Math.floor(z / 3),
    o = SURF.get(k);
  if (o === undefined || y > o) SURF.set(k, y);
}
// v1.4.47 (Jonay: «parece que el coche vuele… sigue flotando, hay que ver la altura del coche porque no se ajusta»; otras
// veces se hunde, o se mete dentro de un terraplén): cars sat on «terrain + 17 cm», but a road with its own profile is
// drawn flat across its width at the height of its centre line (and the raised ones above the terrain), so on a cross
// slope a car floated on one side and sank on the other. Here the height of the asphalt as it is drawn, at the centre of
// 2 m cells (tiles of 40 m, only where there is road), made while the roads are built; carSurfAt reads it (bilinear)
const CSURF = new Map(),
  CSURF_MK = new Set(['asphalt', 'asphaltLines', 'paving', 'auxLane']);
window.__csurf = CSURF; // (tests: sonda_ruedas_suelo.py)
function csurfTri(a, b, c) {
  const x0 = Math.min(a[0], b[0], c[0]),
    x1 = Math.max(a[0], b[0], c[0]),
    z0 = Math.min(a[2], b[2], c[2]),
    z1 = Math.max(a[2], b[2], c[2]);
  const ex = b[0] - a[0],
    ez = b[2] - a[2],
    fx = c[0] - a[0],
    fz = c[2] - a[2],
    den = ex * fz - ez * fx;
  if (Math.abs(den) < 1e-9) return;
  for (let i = Math.ceil(x0 / 2 - 0.5); (i + 0.5) * 2 <= x1; i++)
    for (let j = Math.ceil(z0 / 2 - 0.5); (j + 0.5) * 2 <= z1; j++) {
      const px = (i + 0.5) * 2 - a[0],
        pz = (j + 0.5) * 2 - a[2],
        u = (px * fz - pz * fx) / den,
        v = (ex * pz - ez * px) / den;
      if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue;
      const y = a[1] + u * (b[1] - a[1]) + v * (c[1] - a[1]),
        tk = Math.floor(i / 20) * 100003 + Math.floor(j / 20);
      let T = CSURF.get(tk);
      if (!T) CSURF.set(tk, (T = { b: y, a: new Int16Array(400).fill(-32768), l: new Int16Array(400).fill(-32768) })); // (cm over the tile's base: half the memory of floats)
      const k = (i - Math.floor(i / 20) * 20) * 20 + (j - Math.floor(j / 20) * 20),
        cm = Math.max(-32767, Math.min(32767, Math.round((y - T.b) * 100)));
      // v1.4.50 (Jonay: «mirar las capas de carreteras apiladas unas encima de otras… de manera que nunca te caigas estando
      // sobre una carretera al subsuelo»): two layers per cell: the top one (a) and, more than 1.5 m under it, the one
      // below (l: a street over the mouth of a tunnel, a bridge over a road); the car stands on the one under its wheels
      const top = T.a[k];
      if (top === -32768) T.a[k] = cm;
      else if (cm > top + 150) {
        T.l[k] = top;
        T.a[k] = cm;
      } else if (cm < top - 150) {
        if (T.l[k] === -32768 || cm > T.l[k]) T.l[k] = cm;
      } else if (cm > top) T.a[k] = cm;
    }
}
function csurfCell(i, j, py) {
  const T = CSURF.get(Math.floor(i / 20) * 100003 + Math.floor(j / 20));
  if (!T) return NaN;
  const k = (i - Math.floor(i / 20) * 20) * 20 + (j - Math.floor(j / 20) * 20),
    v = T.a[k];
  if (v === -32768) return NaN;
  const y = T.b + v / 100;
  if (py === undefined || y < py + 0.75) return y;
  // (v1.4.50: the top layer is over the wheels: the one below, if there is one)
  const l = T.l[k];
  return l === -32768 ? NaN : T.b + l / 100;
}
/** the drawn asphalt's height at (x, z), or null where there is no road (bilinear over the cells that have it); py: the
 *  height of whoever stands there (v1.4.50: the layer under it, where streets are stacked) */
function carSurfAt(x, z, py) {
  const fx = x / 2 - 0.5,
    fz = z / 2 - 0.5,
    i = Math.floor(fx),
    j = Math.floor(fz),
    tx = fx - i,
    tz = fz - j;
  // (v1.4.64, sonda_basura_bench.py: it made 5 arrays on every call, several cars a frame; now none)
  let s = 0,
    w = 0;
  for (let k = 0; k < 4; k++) {
    const di = k & 1,
      dj = k >> 1,
      ww = (di ? tx : 1 - tx) * (dj ? tz : 1 - tz);
    const y = csurfCell(i + di, j + dj, py);
    if (y === y && ww > 1e-4) {
      s += y * ww;
      w += ww;
    }
  }
  return w > 0.25 ? s / w : null;
}
function surfAt(x, z) {
  const v = SURF.get(Math.floor(x / 3) * 100003 + Math.floor(z / 3));
  return v === undefined ? -1e9 : v;
}
// v1.4.75 (Jonay, 25-nov, X −210, Y 39: «gente andando en el aire contra la pared», en un pasaje cubierto): the player
// stands on the floor under its feet (the low floor of a passage, a tunnel, a ramp: lowAt; a path drawn over a hollow:
// surfAt), but the people and the mission characters were put at the terrain's height (heightAt), which in those places
// is the street above or the hollow below. Everyone who walks uses this rule (py: where they stood, to tell the levels
// apart); the people keep the tunnel part a few frames (pedGroundY, 09_peds.js)
// Keep only the positions of the drawn floor chunks. A beacon narrows that list to the triangles it straddles.
const MARKER_SURFACES = [],
  MARKER_SURFACE_KINDS = new Set([
    'asphalt',
    'asphaltTop',
    'asphaltLines',
    'auxLane',
    'paving',
    'sidewalk',
    'footway',
    'dirt',
    'tram',
    'disc',
    'discPave',
    'grass'
  ]);
function markerFloorSampler(x, z, radius) {
  const x0 = x - radius,
    x1 = x + radius,
    z0 = z - radius,
    z1 = z + radius,
    triangles = [];
  for (const { bounds, positions: p } of MARKER_SURFACES) {
    if (bounds.max.x < x0 || bounds.min.x > x1 || bounds.max.z < z0 || bounds.min.z > z1) continue;
    for (let k = 0; k < p.length; k += 9) {
      const ax = p[k],
        az = p[k + 2],
        bx = p[k + 3],
        bz = p[k + 5],
        cx = p[k + 6],
        cz = p[k + 8];
      if (Math.max(ax, bx, cx) < x0 || Math.min(ax, bx, cx) > x1 || Math.max(az, bz, cz) < z0 || Math.min(az, bz, cz) > z1) continue;
      const ex = bx - ax,
        ez = bz - az,
        fx = cx - ax,
        fz = cz - az,
        det = ex * fz - ez * fx;
      if (Math.abs(det) < 1e-8) continue;
      const ay = p[k + 1];
      triangles.push([ax, ay, az, fz / det, -fx / det, -ez / det, ex / det, p[k + 4] - ay, p[k + 7] - ay]);
    }
  }
  return (px, pz) => {
    const ground = heightAt(px, pz);
    let y = ground;
    for (const t of triangles) {
      const dx = px - t[0],
        dz = pz - t[2],
        u = t[3] * dx + t[4] * dz,
        v = t[5] * dx + t[6] * dz;
      if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue;
      const h = t[1] + t[7] * u + t[8] * v;
      if (h <= ground + 0.6) y = Math.max(y, h);
    }
    return y;
  };
}
function walkGroundY(x, z, py) {
  const h = heightAt(x, z),
    lw = lowAt(x, z, py === undefined ? h + 0.17 : py);
  if (lw) return lw.y;
  const g = paintedGround(x, z, h, py) + 0.17;
  const sf = surfAt(x, z);
  return sf - h < 1.6 && sf + 0.07 > g ? sf + 0.07 : g;
}
// v1.4.81 (Jonay, 2-dic: «se ha perdido el hud de dirección a las misiones… tampoco veo círculo de misión»): on the paved
// streets and squares the paving is drawn ~10 cm above the terrain (carSurfAt), and the player, the people, the compass
// ring at their feet (player + 4 cm) and the mission circles stood at the terrain: under the paving, unseen. The ground
// is the drawn surface where it is a little above the terrain (up to 0,6 m: higher is a bridge or a deck, deckAt)
function paintedGround(x, z, h, py) {
  const c = carSurfAt(x, z, py);
  return c !== null && c > h && c < h + 0.6 ? c : h;
}
function ribbon(pts, w, mk, yoff, tileLen, uSpan = 1, hf = null, blend = false, shoulder = 0) {
  /* blend: a sunk road near grade follows the ground across its width (flat on a cross slope it floated ~1 m over the road beside it) */
  // pts: flat [x,z,...]; subdivide to max 5m
  const P = [];
  for (let i = 0; i < pts.length - 2; i += 2) {
    const x1 = pts[i],
      z1 = pts[i + 1],
      x2 = pts[i + 2],
      z2 = pts[i + 3];
    const L = hyp(x2 - x1, z2 - z1),
      n = Math.max(1, Math.ceil(L / 5));
    for (let k = 0; k < n; k++) P.push([x1 + ((x2 - x1) * k) / n, z1 + ((z2 - z1) * k) / n]);
  }
  P.push([pts[pts.length - 2], pts[pts.length - 1]]);
  if (P.length < 2) return;
  let dist = 0;
  const hw = w / 2;
  const L = [],
    R = [],
    V = [];
  for (let i = 0; i < P.length; i++) {
    const p = P[i],
      a = P[Math.max(0, i - 1)],
      b = P[Math.min(P.length - 1, i + 1)];
    let d1x = p[0] - a[0],
      d1z = p[1] - a[1],
      d2x = b[0] - p[0],
      d2z = b[1] - p[1];
    const l1 = hyp(d1x, d1z) || 1,
      l2 = hyp(d2x, d2z) || 1;
    d1x /= l1;
    d1z /= l1;
    d2x /= l2;
    d2z /= l2;
    if (i === 0) {
      d1x = d2x;
      d1z = d2z;
    }
    if (i === P.length - 1) {
      d2x = d1x;
      d2z = d1z;
    }
    let tx = d1x + d2x,
      tz = d1z + d2z;
    const tl = hyp(tx, tz) || 1;
    tx /= tl;
    tz /= tl;
    const nx = -tz,
      nz = tx;
    const miter = 1 / Math.max(0.5, nx * -d2z + nz * d2x);
    if (i > 0) dist += hyp(p[0] - P[i - 1][0], p[1] - P[i - 1][1]);
    const lx = p[0] + nx * hw * miter,
      lz = p[1] + nz * hw * miter,
      rx = p[0] - nx * hw * miter,
      rz = p[1] - nz * hw * miter;
    if (hf) {
      const hy = hf(dist, p[0], p[1]) + yoff;
      let kl = 0,
        kr = 0;
      if (blend) {
        const g = heightAt(p[0], p[1]),
          k = smooth(0, 1, 1 - (g - hy + yoff) / 1.2);
        kl = k * Math.min(0, heightAt(lx, lz) - g);
        kr = k * Math.min(0, heightAt(rx, rz) - g);
      }
      L.push([lx, hy + kl, lz]);
      R.push([rx, hy + kr, rz]);
    } else {
      const hl = heightAt(lx, lz),
        hr = heightAt(rx, rz);
      let lift = 0; /* the ribbon is a straight chord across the width: lift it where the 16 m terrain bulges inside (grass poking through the asphalt) */
      if (w > 3) for (const f of [0.25, 0.5, 0.75]) lift = Math.max(lift, heightAt(lx + (rx - lx) * f, lz + (rz - lz) * f) - (hl + (hr - hl) * f));
      if ((mk === 'asphalt' || isLines(mk)) && lift > 0.4) lift = 0.4; // v0.73 (agente revisor: a road lifted 0.8 m floated over the one it meets at a junction)
      L.push([lx, hl + yoff + lift, lz]);
      R.push([rx, hr + yoff + lift, rz]);
      if (SURF_MK.has(mk))
        for (const f of [0.15, 0.5, 0.85]) {
          const x = lx + (rx - lx) * f,
            z = lz + (rz - lz) * f,
            y = hl + (hr - hl) * f + yoff + lift;
          if (y - heightAt(x, z) > 0.25) surfMark(x, z, y);
        }
    }
    V.push(dist / tileLen);
  }
  const A = acc(P[0][0], P[0][1], mk);
  const cs = CSURF_MK.has(mk) || isLines(mk);
  const edge = shoulder > 0 ? acc(P[0][0], P[0][1], 'asphalt') : null;
  const outer = (a, b) => [a[0] + ((a[0] - b[0]) * shoulder) / w, a[1], a[2] + ((a[2] - b[2]) * shoulder) / w];
  for (let i = 0; i < P.length - 1; i++) {
    A.quad(L[i], R[i], R[i + 1], L[i + 1], [0, V[i]], [uSpan, V[i]], [uSpan, V[i + 1]], [0, V[i + 1]], null, undefined, [0, 1, 0]);
    if (edge) {
      const j = i + 1;
      edge.quad(outer(L[i], R[i]), L[i], L[j], outer(L[j], R[j]), [0, V[i]], [1, V[i]], [1, V[j]], [0, V[j]], null, undefined, [0, 1, 0]);
      edge.quad(R[i], outer(R[i], L[i]), outer(R[j], L[j]), R[j], [0, V[i]], [1, V[i]], [1, V[j]], [0, V[j]], null, undefined, [0, 1, 0]);
    }
    if (cs) {
      csurfTri(L[i], R[i], R[i + 1]);
      csurfTri(L[i], R[i + 1], L[i + 1]);
    }
  }
}
// strip between two lateral offsets of a centre line, each edge on the terrain
function ribbonBand(pts, o0, o1, mk, yoff, tileLen, own = -1) {
  /* own >= 0: skip the pieces that fall inside another carriageway (junction mouths, slip roads) */
  const P = [];
  for (let i = 0; i < pts.length - 2; i += 2) {
    const x1 = pts[i],
      z1 = pts[i + 1],
      x2 = pts[i + 2],
      z2 = pts[i + 3];
    const L = hyp(x2 - x1, z2 - z1),
      n = Math.max(1, Math.ceil(L / 5));
    for (let k = 0; k < n; k++) P.push([x1 + ((x2 - x1) * k) / n, z1 + ((z2 - z1) * k) / n]);
  }
  P.push([pts[pts.length - 2], pts[pts.length - 1]]);
  if (P.length < 2) return;
  const { A, E, u } = ribbonBandPart1(P, mk, o1, o0, tileLen, yoff);
  for (let i = 0; i < E.length - 1; i++) {
    const a = E[i],
      b = E[i + 1];
    if (mk === 'sidewalk' && typeof triRampZone === 'function') {
      const mx = (a[0][0] + a[1][0] + b[0][0] + b[1][0]) / 4,
        mz = (a[0][2] + a[1][2] + b[0][2] + b[1][2]) / 4;
      if (triRampZone(mx, mz, 5.0)) continue;
    } /* v1.1.4: no pavement over the walls of the La Trinidad car park ramp */
    if (own >= 0) {
      const mx = (a[0][0] + a[1][0] + b[0][0] + b[1][0]) / 4,
        mz = (a[0][2] + a[1][2] + b[0][2] + b[1][2]) / 4,
        my = (a[0][1] + b[0][1]) / 2;
      if (
        inOtherRoad(mx, mz, my - 1.5, my + 1.5, own, 0.3, true) ||
        inOtherRoad(a[0][0], a[0][2], my - 1.5, my + 1.5, own, 0.2, true) ||
        inOtherRoad(b[0][0], b[0][2], my - 1.5, my + 1.5, own, 0.2, true)
      )
        continue;
    }
    if (o1 > o0) A.quad(a[1], a[0], b[0], b[1], [u, a[2]], [0, a[2]], [0, b[2]], [u, b[2]], null, undefined, [0, 1, 0]);
    else A.quad(a[0], a[1], b[1], b[0], [0, a[2]], [u, a[2]], [u, b[2]], [0, b[2]], null, undefined, [0, 1, 0]);
  }
}
/** (v1.1.7, code quality) part of ribbonBand */
function ribbonBandPart1(P, mk, o1, o0, tileLen, yoff) {
  const A = acc(P[0][0], P[0][1], mk);
  let dist = 0;
  const E = [];
  for (let i = 0; i < P.length; i++) {
    const p = P[i],
      a = P[Math.max(0, i - 1)],
      b = P[Math.min(P.length - 1, i + 1)];
    let tx = b[0] - a[0],
      tz = b[1] - a[1];
    const tl = hyp(tx, tz) || 1;
    tx /= tl;
    tz /= tl;
    const nx = -tz,
      nz = tx;
    if (i > 0) dist += hyp(p[0] - P[i - 1][0], p[1] - P[i - 1][1]);
    const q0 = [p[0] + nx * o0, p[1] + nz * o0],
      q1 = [p[0] + nx * o1, p[1] + nz * o1];
    E.push([[q0[0], heightAt(q0[0], q0[1]) + yoff, q0[1]], [q1[0], heightAt(q1[0], q1[1]) + yoff, q1[1]], dist / tileLen]);
  }
  const u = Math.abs(o1 - o0) / tileLen;
  return { A, E, u };
}
function disc(x, z, r, mk, yoff) {
  const A = acc(x, z, mk);
  const n = 12;
  const c = [x, heightAt(x, z) + yoff, z];
  for (let i = 0; i < n; i++) {
    const a1 = (i / n) * Math.PI * 2,
      a2 = ((i + 1) / n) * Math.PI * 2;
    const p1x = x + Math.cos(a1) * r,
      p1z = z + Math.sin(a1) * r,
      p2x = x + Math.cos(a2) * r,
      p2z = z + Math.sin(a2) * r;
    A.tri(
      c,
      [p1x, heightAt(p1x, p1z) + yoff, p1z],
      [p2x, heightAt(p2x, p2z) + yoff, p2z],
      [x / 6, z / 6],
      [p1x / 6, p1z / 6],
      [p2x / 6, p2z / 6],
      null,
      undefined,
      [0, 1, 0]
    );
  }
}
const ROADSEG = (() => {
  // grid for nearest road queries (names, sidewalks)
  const CS = 30,
    m = new Map();
  return {
    add(ri, i, x1, z1, x2, z2) {
      const k0 = Math.floor(Math.min(x1, x2) / CS),
        k1 = Math.floor(Math.max(x1, x2) / CS),
        j0 = Math.floor(Math.min(z1, z2) / CS),
        j1 = Math.floor(Math.max(z1, z2) / CS);
      for (let a = k0; a <= k1; a++)
        for (let b = j0; b <= j1; b++) {
          const k = a * 1000 + b;
          let l = m.get(k);
          if (!l) m.set(k, (l = []));
          l.push(ri, i);
        }
    },
    // (v1.4.64, sonda_basura_bench.py: it made a new object each time it found a nearer piece; now only the winner's)
    nearest(x, z, filter) {
      let bd = 1e9,
        bri = -1,
        bi = 0,
        bt = 0,
        bx1 = 0,
        bz1 = 0,
        bdx = 0,
        bdz = 0;
      const a0 = Math.floor(x / CS),
        b0 = Math.floor(z / CS);
      for (let a = a0 - 1; a <= a0 + 1; a++)
        for (let b = b0 - 1; b <= b0 + 1; b++) {
          const l = m.get(a * 1000 + b);
          if (!l) continue;
          for (let q = 0; q < l.length; q += 2) {
            const ri = l[q],
              i = l[q + 1],
              rd = DATA.R[ri];
            if (filter && !filter(rd)) continue;
            const c = rd[4];
            const x1 = c[i],
              z1 = c[i + 1],
              x2 = c[i + 2],
              z2 = c[i + 3],
              dx = x2 - x1,
              dz = z2 - z1;
            let t = ((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz || 1);
            t = clamp(t, 0, 1);
            const d = hyp(x - x1 - dx * t, z - z1 - dz * t);
            if (d < bd) {
              bd = d;
              bri = ri;
              bi = i;
              bt = t;
              bx1 = x1;
              bz1 = z1;
              bdx = dx;
              bdz = dz;
            }
          }
        }
      return bri < 0 ? null : { ri: bri, i: bi, t: bt, d: bd, x: bx1 + bdx * bt, z: bz1 + bdz * bt, dx: bdx, dz: bdz };
    }
  };
})();
let ROADS_INDEXED = false;
const nodeCount = new Map();
const K = (x, z) => x + ',' + z;
function indexRoads() {
  if (ROADS_INDEXED) return;
  ROADS_INDEXED = true;
  DATA.R.forEach((rd, ri) => {
    const c = rd[4];
    for (let i = 0; i < c.length; i += 2) {
      const k = K(c[i], c[i + 1]);
      nodeCount.set(k, (nodeCount.get(k) || 0) + 1);
    }
    for (let i = 0; i < c.length - 2; i += 2) ROADSEG.add(ri, i, c[i], c[i + 1], c[i + 2], c[i + 3]);
  });
}
const ROADY = []; // per road: height function (s, x, z) -> y of its surface as built (for audits and AI)
function buildRoads() {
  buildRoadsPart1();
  for (let ri = 0; ri < DATA.R.length; ri++) {
    buildRoadsEach(ri);
  }
  OBST_RI = -1; // (v1.4.50: if the last street was sunk or raised —since 1.4.49 a piece of Geneto— the audit charged it with the corridors' cuttings)
  corrBuildTramos(); // v1.2.0: the cuttings of the corridor zones as one piece (04c_corredores.js)
  buildRoadsPart2();
}
/** (v1.1.7, code quality) the body of a loop of buildRoads, split out of it */
function buildRoadsEach(ri) {
  const { rd, t, cls0, cls, w, c } = buildRoadsEachPart1(ri); /* v1.1.2: residential streets with their parking lanes painted too */ // v0.99.5: the lane texture of this road
  const tile = isLines(cls) ? 12 : cls === 'paving' ? 5 : cls === 'footway' ? 2.4 : 8;
  const yo =
    cls === 'paving'
      ? YOFF.paving - (ri % 4) * 0.008
      : YOFF[
          cls
        ]; /* v1.1.4 (Jonay, Plaza de La Concepción: «suelos que parpadean al correr»): two paved ways that overlap were at the very same height and fought over which one shows; now each sits a few mm apart */
  if (DEP.has(ri)) {
    TUN_RI = ri;
    tunnelRoad(
      c,
      Math.max(w, 2.6),
      cls,
      tile,
      depressedHF(ri),
      PED_TUN.has(ri)
        ? { H: 2.9, cover: 3.1 }
        : TF13.ring.includes(ri) || TF13.tubes.includes(ri) || TF13.app.includes(ri)
          ? { wc: [0.47, 0.41, 0.35] }
          : DATA.VERD && DATA.VERD.cut === ri
            ? { coveredAt: () => false, wc: [0.47, 0.41, 0.35] } // v1.3.2: an open cutting with basalt walls, under the bridge too
            : corrTramoSet().has(ri)
              ? corrTunnelOpt(ri)
              : TF5T.openRoads.has(ri)
                ? { openAt: (p) => isCoromotoCut(p[0], p[1]) }
                : {} // v1.2.0: in the corridor zones its open cutting is part of one piece (corrBuildTramos)
    );
    TUN_RI = -1;
    return;
  } // v0.78: the TF-13 cutting has brown basalt walls (photos) // tunnels, underpasses and their cuttings
  if (RAISE.has(ri) && !(rd[3] & 2)) {
    // approach embankment of a bridge that had to be lifted for clearance
    const sp = RAISE_SPAN.get(ri),
      Lr = polyLen(c),
      parts = [];
    const raised = subPoly(c, sp[0], sp[1]);
    const hf = (s, x, z) => heightAt(x, z) + raiseOf(ri, s + sp[0]);
    linedRibbon(ri, raised, w, cls, tile, hf, sp[0]);
    bridgeDressing(raised, w, hf, rd[0] <= 12, true); // v0.99.6: its lines cut where it meets another road, like at grade
    if (sp[0] > 0.5) parts.push(subPoly(c, 0, sp[0]));
    if (sp[1] < Lr - 0.5) parts.push(subPoly(c, sp[1], Lr));
    for (const pc of parts) ribbon(pc, w, cls, YOFF[cls], tile, isLines(cls) ? 1 : w / 8);
    return;
  }
  if (rd[3] & 2 && !AT_GRADE.has(ri)) {
    // bridges / overpasses: raised deck with parapets and piers
    if (rd[0] >= 13 && polyMinDist(c, -347.5, 745.4) < 75) return; // the Padre Anchieta ring and its ramps are modelled separately (OSM footbridge pieces of the ramp blocked it)
    const hf = roadYFn(ri);
    if (isLines(cls)) linedRibbon(ri, c, w, cls, tile, hf, 0);
    else ribbon(c, w, cls, YOFF[cls], tile, w / (cls === 'paving' ? 5 : cls === 'footway' ? 2.4 : 8), hf); // v0.99.6: on bridges too
    bridgeDressing(c, w, hf, rd[0] <= 12);
    if (corrState().bridges && corrState().bridges.has(rd)) corrBridgeSidewalks(c, w, hf, rd); // v1.2.0: the bridge of Cam. San Lázaro has a pavement on each side
    return;
  }
  buildRoadsEachPart2(cls, rd, ri, c, cls0, w, tile, yo);
  buildRoadsEachPart3(t, cls, c, w, ri);
  if (corrState().bridges && corrState().bridges.has(rd)) corrBridgeSidewalks(c, w, (s, x, z) => heightAt(x, z), rd); // v1.2.0: a bridge left at grade (the ground carries it over the trench)
}
/** (v1.1.7, code quality) part of buildRoadsEach: junction discs */
function buildRoadsEachPart3(t, cls, c, w, ri) {
  if (
    ['primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'primary_link', 'secondary_link', 'tertiary_link', 'living_street'].includes(
      t
    ) &&
    cls !== 'paving'
  )
    for (const sd of [1, -1]) ribbonBand(c, sd * (w / 2 - 0.3), sd * (w / 2 + SIDEWALK_W), 'sidewalk', YOFF.sidewalk, 2.4, ri); // (v1.4.48: 1 m, as the real ones; it was 2.1) // two kerb-side strips (a full-width slab under the road poked through it on curved slopes)
  // junction discs
  if (cls === 'asphalt' || isLines(cls) || cls === 'paving')
    for (let i = 0; i < c.length; i += 2) {
      const n = nodeCount.get(K(c[i], c[i + 1]));
      const end = i === 0 || i === c.length - 2;
      if (n >= 2 || end)
        disc(c[i], c[i + 1], (w / 2) * (n >= 3 ? 1.05 : 1.0), cls === 'paving' ? 'discPave' : 'disc', cls === 'paving' ? YOFF.discPave : YOFF.disc);
    }
}
/** (v1.1.7, code quality) part of buildRoadsEach */
function buildRoadsEachPart2(cls, rd, ri, c, cls0, w, tile, yo) {
  if (isLines(cls)) {
    const pl = cls0 !== 'asphaltLines',
      bandRuns = { 1: [], [-1]: [] };
    for (const [s0, s1, ln] of lineRuns(ri, c))
      for (const [m0, m1, mf] of mergeRuns(ri, c, s0, s1))
        for (const [n0, n1, hd] of noParkRuns(ri, c, m0, m1)) {
          const pc = subPoly(c, n0, n1),
            k = ln ? (hd ? laneMk(rd, pl, hd) : cls) : 'asphalt';
          if (pc.length >= 4)
            ribbon(pc, w, k, ln ? YOFF[cls] : YOFF.asphalt, ln ? tile : 8, ln ? 1 : w / 8, mf ? (q, x, z) => mf(q + n0 - m0, x, z) : null);
          if (ln) for (const sd of [1, -1]) if (!(hd && hd.includes(sd))) bandRuns[sd].push([n0, n1]);
        }
    bandEnds(ri, rd, c, bandRuns);
  } else if (rd[0] >= 13) {
    for (const pc0 of offTramCut(c))
      for (const pc of pasajeRibbonParts(rd, pc0)) ribbon(pc, w, cls, yo, tile, w / (cls === 'paving' ? 5 : cls === 'footway' ? 2.4 : 8));
  } // v0.76: no path floating over the tram cutting
  else
    for (const [m0, m1, mf] of mergeRuns(ri, c, 0, polyLen(c))) {
      const pc = subPoly(c, m0, m1);
      if (pc.length >= 4) ribbon(pc, w, cls, yo, tile, isLines(cls) ? 1 : w / (cls === 'paving' ? 5 : cls === 'footway' ? 2.4 : 8), mf);
    }
  if (MERGED.has(ri)) mergeDecks(ri, c);
}
/** (v1.1.7, code quality) part of buildRoadsEach */
function buildRoadsEachPart1(ri) {
  const rd = DATA.R[ri];
  DRESS_RI = ri;
  OBST_RI = (DEP.has(ri) || rd[3] & 2 || RAISE.has(ri)) && window.__AUDIT ? ri : -1;
  const t = RTN[rd[0]],
    cls0 = ROADCLASS(rd),
    cls = corrPlainRing(rd) // v1.2.0: a roundabout of the corridor zones: plain, its lines are painted apart (corrRoundaboutMarks)
      ? 'asphalt'
      : corrState().paraLinks && corrState().paraLinks.has(rd) // v1.2.0: a slip lane alongside the TF-5: no edge line on the motorway side (a dashed line is painted there)
        ? laneMk(rd, false, ['in'])
        : corrIsTwin(rd) // v1.2.0: the halves of a dual road in the corridor zones: the outer edge line only (the centre line goes between both: corrBuildTramos)
          ? laneMk(rd, false, ['in'])
          : cls0 === 'asphaltLines'
            ? laneMk(rd, false, corrTramoSet().has(ri) && !(rd[3] & 1) ? ['solid'] : null) // v1.2.0: a solid centre line down the underpass (Street View)
            : cls0 === 'asphalt' && rd[0] <= 12 && rd[2] >= 5.5 && parkSides(rd).sides.length
              ? laneMk(rd, true)
              : cls0,
    w = rd[2],
    c = rd[4];
  return { rd, t, cls0, cls, w, c };
}
/** (v1.1.7, code quality) part of buildRoads: tram track */
function buildRoadsPart2() {
  OBST_RI = -1;
  DRESS_RI = -1;
  try {
    buildAuxLanes();
  } catch (e) {
    console.error('aux lanes', e);
  }
  trenchSlabs();
  try {
    tf13Portals();
  } catch (e) {
    console.error('tf13 portals', e);
  }
  for (const r of DATA.RB || []) rbOval(r) ? roundaboutIslandLoop(r) : roundaboutIsland(r[0], r[1], r[2], ringWidth(r)); // v1.3.6: an oval ring (Padre Anchieta) gets its island along the loop // v1.3.5: the ring's own width (04f_cebreados.js)
  // tram track
  if (DATA.T.length > 3) {
    const L = polyLen(DATA.T),
      a = TRAM_TRENCH.s0 - 2,
      b = TRAM_TRENCH.s3 + 2; // v0.72: under ground between Pedro Zerolo and Padre Anchieta
    if (L > b + 5) {
      ribbon(subPoly(DATA.T, 0, a), 7.2, 'tram', YOFF.tram, 6, 1);
      ribbon(subPoly(DATA.T, b, L), 7.2, 'tram', YOFF.tram, 6, 1);
      const sub = subPoly(DATA.T, a, b);
      TUN_RI = -1;
      tunnelRoad(sub, 7.2, 'tram', 6, (s, x, z) => heightAt(x, z) - tramDepth(a + s), {
        H: 5.0,
        cover: 4.2,
        wc: [0.55, 0.53, 0.5],
        coveredAt: (p) => tramDepth(a + p[5]) > 4.4 && tramUnderRoad(p[0], p[1], p[3], p[4])
      });
    } else ribbon(DATA.T, 7.2, 'tram', YOFF.tram, 6, 1);
  }
}
/** (v1.1.7, code quality) part of buildRoads */
function buildRoadsPart1() {
  indexRoads();
  computeDepressions();
  computeRaises();
  // v1.4.48 (Jonay: «ten mucho cuidado al cambiar el ancho en túneles y puentes»; prueba 1439: walls back in the lanes by
  // the underpass of the Vía de Ronda): the sunk and raised roads (trenches, underpasses, embankments) keep their width of
  // before too, as tunnels and bridges (01_core.js): their walls, cuts and slopes are made from it. (v1.4.50: without it
  // there are no new walls in lanes, but a step where a bridge —still wide— meets its narrower approach: PENDIENTES)
  for (const ri of [...DEP.keys(), ...RAISE.keys()]) {
    const r = DATA.R[ri];
    if (r && r.wMax && r[2] < r.wMax && r.swMin === undefined) r[2] = r.wMax; // (not a street Jonay measured: ROAD_REAL, 01_core.js)
  }
  for (let ri = 0; ri < DATA.R.length; ri++) ROADY[ri] = roadYFn(ri);
  for (let ri = 0; ri < DATA.R.length; ri++) {
    const m = mergeY(ri);
    if (m) {
      ROADY[ri] = m;
      MERGED.set(ri, m);
    }
  }
  console.log('slip roads lifted onto a raised road beside them', MERGED.size);
}

// v0.99.6 (Jonay: «la salida y la incorporación se cortan; debería haber un carril bastante largo que permita
// incorporarse y abandonar», with a photo of the TF-5): where a slip road leaves or joins a motorway or a trunk road, an
// extra lane alongside it (on the slip road's side): 140 m after the merge (acceleration lane) or before the split
// (deceleration lane), the last / first 45 m tapering, with the thick dashed line between it and the main lanes (it
// covers the main road's solid edge line there) and its own solid outer edge. AUX keeps them for the guardrails.
const AUX = []; // entries with ri, s0, s1, sd (the side, as the guardrails' sd), w, entry
function auxTex() {
  if (MAT.auxLane) return;
  const c = mkCanvas(128, 512),
    y = c.getContext('2d');
  y.drawImage(TEX.asphaltC, 0, 0, 128, 256);
  y.drawImage(TEX.asphaltC, 0, 256, 128, 256);
  y.fillStyle = '#ece9e0';
  for (let v = 0; v < 512; v += 256) y.fillRect(16, v + 10, 14, 128);
  y.fillRect(116, 0, 6, 512); // thick dashes (inner side), solid outer edge
  MAT.auxLane = MAT.asphaltLines.clone();
  MAT.auxLane.map = canvasTex(c);
  MAT.auxLane.polygonOffsetFactor = -5;
  MAT.auxLane.polygonOffsetUnits = -10;
  YOFF.auxLane = 0.16;
  SURF_MK.add('auxLane');
}
function buildAuxLanes() {
  const { R, MW, LA, TP, AW } = buildAuxLanesPart1();
  R.forEach((rd, li) => {
    if (!(rd[0] === 1 || rd[0] === 3) || !(rd[3] & 1) || rd[3] & 4) return;
    const c = rd[4],
      n = c.length;
    for (const entry of [true, false]) {
      const k = entry ? K(c[n - 2], c[n - 1]) : K(c[0], c[1]);
      const ms = MW.get(k);
      if (!ms) continue;
      // the main road the lane goes along: the one that carries on from the node (after it for an entry, before it for an exit)
      let pick = null;
      for (const [ri, i] of ms) {
        const L = polyLen(R[ri][4]),
          sN = sOnRoad(ri, i, 0);
        if (entry ? L - sN > 60 : sN > 60) {
          pick = [ri, sN, L];
          break;
        }
      }
      if (!pick) continue;
      const [ri, sN, L] = pick,
        mc = R[ri][4],
        mw = R[ri][2];
      // the side: where the slip road comes from (a point 25 m along it from the node)
      const q = polyAt(c, entry ? Math.max(0, polyLen(c) - 25) : Math.min(polyLen(c), 25)),
        p0 = polyAt(mc, sN),
        p1 = polyAt(mc, Math.min(L, sN + 2));
      const tx = p1[0] - p0[0],
        tz = p1[1] - p0[1];
      const sd = Math.sign(-tz * (q[0] - p0[0]) + tx * (q[1] - p0[1])) || 1; // +1: on the side of (-tz, tx) (the guardrails' sd = 1)
      const s0 = entry ? sN : Math.max(0, sN - LA),
        s1 = entry ? Math.min(L, sN + LA) : sN;
      if (s1 - s0 < 30) continue;
      AUX.push({ ri, s0, s1, sd, w: AW, entry, mw });
      const yf = ROADY[ri];
      let A = acc(p0[0], p0[1], 'auxLane'),
        prev = null;
      for (let s = s0; s <= s1 + 0.01; s += 4) {
        const ss = Math.min(s, s1),
          p = polyAt(mc, ss),
          pn = polyAt(mc, Math.min(L, ss + 1)),
          pb = polyAt(mc, Math.max(0, ss - 1));
        let dx = pn[0] - pb[0],
          dz = pn[1] - pb[1];
        const dl = hyp(dx, dz) || 1;
        dx /= dl;
        dz /= dl;
        const kx = entry ? smooth(0, 1, (s1 - ss) / TP) : smooth(0, 1, (ss - s0) / TP),
          oi = mw / 2 - 0.5,
          oo = mw / 2 + AW * kx,
          nx = -dz * sd,
          nz = dx * sd;
        const y = (yf ? yf(ss, p[0], p[1]) : heightAt(p[0], p[1])) + YOFF.auxLane;
        const cur = [
          [p[0] + nx * oi, Math.max(y, heightAt(p[0] + nx * oi, p[1] + nz * oi) + 0.1), p[1] + nz * oi],
          [p[0] + nx * oo, Math.max(y, heightAt(p[0] + nx * oo, p[1] + nz * oo) + 0.1), p[1] + nz * oo],
          ss / 12
        ];
        if (prev && kx + prev[3] > 0.02) {
          const [a0, a1] = sd > 0 ? [prev[0], prev[1]] : [prev[1], prev[0]],
            [b0, b1] = sd > 0 ? [cur[0], cur[1]] : [cur[1], cur[0]],
            u0 = sd > 0 ? 0 : 1,
            u1 = 1 - u0;
          A.quad(a1, a0, b0, b1, [u1, prev[2]], [u0, prev[2]], [u0, cur[2]], [u1, cur[2]], null, undefined, [0, 1, 0]);
        }
        prev = [cur[0], cur[1], cur[2], kx];
        if (ss >= s1) break;
      }
    }
  });
  console.log('aux lanes', AUX.length);
}
/** (v1.1.7, code quality) part of buildAuxLanes */
function buildAuxLanesPart1() {
  const R = DATA.R,
    MW = new Map(); // node → [main road index, point index]
  R.forEach((rd, ri) => {
    if (!(rd[0] === 0 || rd[0] === 2) || !(rd[3] & 1) || rd[3] & 4) return;
    const c = rd[4];
    for (let i = 0; i < c.length; i += 2) {
      const k = K(c[i], c[i + 1]);
      let l = MW.get(k);
      if (!l) MW.set(k, (l = []));
      l.push([ri, i]);
    }
  });
  auxTex();
  const LA = 140,
    TP = 45,
    AW = 3.6;
  return { R, MW, LA, TP, AW };
}
const auxAt = (ri, s, sd) => {
  let w = 0;
  for (const a of AUX)
    if (a.ri === ri && a.sd === sd && s >= a.s0 - 2 && s <= a.s1 + 2) {
      const k = a.entry ? smooth(0, 1, (a.s1 - s) / 45) : smooth(0, 1, (s - a.s0) / 45);
      w = Math.max(w, a.w * k);
    }
  return w;
};
// v0.70 (Jonay: lane lines crossing each other at junctions, slip roads and roundabouts): the stretches of a lined
// road that lie inside another road's carriageway (a junction mouth, a slip road running alongside before it merges, a
// roundabout) are drawn as plain asphalt; the lines go on where the road is on its own again. Returns [s0, s1, lines].
function polyAt(c, s) {
  for (let i = 0; i < c.length - 2; i += 2) {
    const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
    if (s <= L || i === c.length - 4) {
      const t = L ? clamp(s / L, 0, 1) : 0;
      return [c[i] + (c[i + 2] - c[i]) * t, c[i + 1] + (c[i + 3] - c[i + 1]) * t];
    }
    s -= L;
  }
  return [c[0], c[1]];
}
let RIDX = null; // road → its index (lineRuns)
/** v0.99.6: a lined road on a deck (bridge, raised approach) in the pieces of lineRuns: plain asphalt where it meets
 *  another road at its level (hf: its height profile from s0 on the whole road) */
function linedRibbon(ri, pc0, w, cls, tile, hf, s0) {
  for (const [a, b, ln] of lineRuns(ri, pc0, s0)) {
    const pc = subPoly(pc0, a, b);
    if (pc.length >= 4)
      ribbon(pc, w, ln ? cls : 'asphalt', ln ? YOFF[cls] : YOFF.asphalt, ln ? tile : 8, ln ? 1 : w / 8, (q, x, z) => hf(q + a, x, z));
  }
}
const RCUM = new Map(); // road → cumulative lengths of its points (the s of a point found by ROADSEG)
function sOnRoad(ri, i, t) {
  let cu = RCUM.get(ri);
  if (!cu) {
    const c = DATA.R[ri][4];
    cu = [0];
    for (let k = 2; k < c.length; k += 2) cu.push(cu[cu.length - 1] + hyp(c[k] - c[k - 2], c[k + 1] - c[k - 1]));
    RCUM.set(ri, cu);
  }
  const k = i / 2;
  return cu[k] + (cu[k + 1] - cu[k]) * t;
}
function lineRuns(ri, c, s00 = 0) {
  const L = polyLen(c),
    out = [];
  if (L < 1) return [[0, L, true]];
  const me = DATA.R[ri],
    other = (r) => r !== me && r[0] <= 12 && !(r[3] & 4); // (v0.99.6: decks too, at the same level)
  // v0.99.5 (Jonay: «muchas líneas que se cruzan»): a road gives way to a bigger one (lower class, or as big and wider):
  // its lines stop as soon as its ribbon touches the bigger road's carriageway (a slip road running alongside before it
  // merges, a junction mouth), not only when its centre is inside it; the bigger road keeps its lines
  if (!RIDX) {
    RIDX = new Map();
    DATA.R.forEach((r, i) => RIDX.set(r, i));
  }
  const cls = (r) => (r[1] >= 0 && /^Vía de Ronda/.test(DATA.S[r[1]] || '') ? Math.min(r[0], 2) : r[0]); // v0.99.6 (agent: «texturas cruzadas» on the Vía de Ronda): the Vía de Ronda keeps its lines over the avenues that meet it
  const bigger = (r) => cls(r) < cls(me) || (cls(r) === cls(me) && (r[2] > me[2] || (r[2] === me[2] && RIDX.get(r) < ri))); // (two alike: the first one keeps its lines)
  const deckMe = !!(me[3] & 2) || RAISE.has(ri) || DEP.has(ri); /* v1.1.4: a sunk road too (its lines go on under a street that crosses over it) */
  const level = (rn, s) => {
    const rj = rn.ri,
      r2 = DATA.R[rj],
      deck2 = !!(r2[3] & 2) || RAISE.has(rj) || DEP.has(rj);
    if (!deckMe && !deck2) return true;
    if (!ROADY[ri] || !ROADY[rj]) return !deckMe && !deck2;
    const y1 = ROADY[ri](s, rn.x, rn.z),
      y2 = ROADY[rj](sOnRoad(rj, rn.i, rn.t), rn.x, rn.z);
    return Number.isFinite(y1) && Number.isFinite(y2) && Math.abs(y1 - y2) < 1.2;
  };
  const inOther = (x, z, s) => {
    const rd = ROADSEG.nearest(x, z, (r) => other(r) && bigger(r));
    if (rd && rd.d < DATA.R[rd.ri][2] / 2 + me[2] / 2 - 0.2 && level(rd, s)) return true;
    const r2 = ROADSEG.nearest(x, z, other);
    return !!r2 && r2.d < DATA.R[r2.ri][2] / 2 + 0.4 && level(r2, s);
  };
  const N = Math.max(2, Math.ceil(L / 2));
  let cur = null,
    s0 = 0;
  for (let k = 0; k <= N; k++) {
    const s = (L * k) / N,
      p = polyAt(c, s),
      ln = !inOther(p[0], p[1], s + s00);
    if (cur === null) cur = ln;
    else if (ln !== cur) {
      const m = s - L / N / 2;
      out.push([s0, m, cur]);
      s0 = m;
      cur = ln;
    }
  }
  out.push([s0, L, cur]);
  // plain bits shorter than 3 m inside a long lined stretch are noise (a footpath touching the kerb): keep the lines there
  return out
    .filter((r) => r[1] - r[0] > 0.05)
    .map((r) => (!r[2] && r[1] - r[0] < 3 ? [r[0], r[1], true] : r))
    .reduce((a, r) => {
      const q = a[a.length - 1];
      if (q && q[2] === r[2]) q[1] = r[1];
      else a.push(r.slice());
      return a;
    }, []);
}
function bridgeProfile(c) {
  const cum = [0];
  for (let i = 2; i < c.length; i += 2) cum.push(cum[cum.length - 1] + hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]));
  const L = cum[cum.length - 1] || 1;
  const g0 = heightAt(c[0], c[1]),
    g1 = heightAt(c[c.length - 2], c[c.length - 1]);
  const cl = 1.0,
    ramp = Math.max(4, Math.min(35, L / 2)); // small camber only: clearance over roads comes from computeRaises (same for twin decks)
  return (s, x, z) => {
    const t = clamp(s / L, 0, 1);
    const e = Math.min(s, L - s) / ramp;
    const b = cl * smooth(0, 1, e);
    return Math.max(lerp(g0, g1, t) + b, heightAt(x, z) + 0.15 * smooth(0, 1, e));
  }; /* v1.1.4 (Jonay: «grietas en las uniones de los puentes»): at both ends the deck meets the road at its exact height (it started 15 cm above it, and the step showed as a crack) */
}
function bridgeDressing(c, w, hf, road, bank = false) {
  const { T, col, pts, hw } = bridgeDressingPart1(c, w, hf);
  for (let i = 0; i < pts.length - 1; i++) {
    bridgeDressingEach(pts, i, hw, T, bank, col, w);
  }
  BRIDGE_DECKS.push({
    ri: DRESS_RI,
    type: 'path',
    pts: pts.map((p) => [p[0], p[1], p[2] + 0.12]),
    w: w + 0.4,
    road,
    bridge: true
  });
}
/** (v1.1.7, code quality) the body of a loop of bridgeDressing, split out of it */
function bridgeDressingEach(pts, i, hw, T, bank, col, w) {
  const a = pts[i],
    b = pts[i + 1];
  for (const sg of [1, -1]) {
    bridgeDressingEachEach(a, hw, sg, b, bank, T, col);
  }
  bridgeDressingEachPart1(a, hw, b, T, i, w);
}
/** v1.1.8 (Jonay, Camino San Francisco X −720, Y 301: «un salto brusco junto a la calzada; en la realidad la bajada es mucho
 *  más suave»): in front of the retaining wall of a raised approach, an earth bank down to the ground (about 1 : 1.6), where
 *  there is room (no street, pavement or building in the way; otherwise the wall stays bare) */
function bankSlope(ax, az, bx, bz, a, b, sg, T) {
  const nx = -a[4] * sg,
    nz = a[3] * sg,
    ta = a[2] - 0.6,
    tb = b[2] - 0.6;
  const wa = clamp(1.6 * (ta - heightAt(ax, az)), 2, 9),
    wb = clamp(1.6 * (tb - heightAt(bx, bz)), 2, 9);
  // v1.4.47 (Jonay: «hay algo que invade la calzada encima de ese árbol», a grass bank across the Carretera General del
  // Norte by a footbridge, X −3719, Y −290): the roads joined to this one count too (strict: that road meets the ramp),
  // and the bank is checked on a finer grid (it went diagonally over the carriageway between the old 9 points)
  for (const t of [0, 0.2, 0.4, 0.6, 0.8, 1])
    for (const k of [0.2, 0.4, 0.6, 0.8, 1]) {
      const w = (wa + (wb - wa) * t) * k,
        x = ax + (bx - ax) * t + nx * w,
        z = az + (bz - az) * t + nz * w,
        g = heightAt(x, z);
      if (inOtherRoad(x, z, g - 3, Math.max(ta, tb) + 1, DRESS_RI, -2.5, true) || inAnyBuilding(x, z)) return;
    }
  const pa = [ax + nx * wa, 0, az + nz * wa],
    pb = [bx + nx * wb, 0, bz + nz * wb];
  pa[1] = heightAt(pa[0], pa[2]) - 0.15;
  pb[1] = heightAt(pb[0], pb[2]) - 0.15;
  if (pa[1] > ta - 0.5 || pb[1] > tb - 0.5) return; // the ground is already as high there (a hillside)
  // grass and earth, like the ground around (vertex colours are linear: this is the olive green of the terrain)
  acc(ax, az, 'trim').quad(pa, pb, [bx, tb, bz], [ax, ta, az], [0, 0], [0, 0], [0, 0], [0, 0], [0.16, 0.21, 0.07], undefined, [
    nx * 0.55,
    0.84,
    nz * 0.55
  ]);
}
/** (v1.1.7, code quality) the body of a loop of bridgeDressingEach, split out of it */
function bridgeDressingEachEach(a, hw, sg, b, bank, T, col) {
  const ax = a[0] - a[4] * hw * sg,
    az = a[1] + a[3] * hw * sg,
    bx = b[0] - b[4] * hw * sg,
    bz = b[1] + b[3] * hw * sg;
  // A junction may cut the middle of a parapet even when its ends sit outside the road.
  if (roadIntersectsBarrier(ax, az, a[2], bx, bz, b[2], -0.22)) return;
  if (
    DRESS_RI >= 0 &&
    (inOtherRoad((ax + bx) / 2, (az + bz) / 2, Math.min(a[2], b[2]) - 4.2, Math.max(a[2], b[2]) + 1.0, DRESS_RI, 0.15, true) ||
      inOtherRoad(ax, az, a[2] - 4.2, a[2] + 1.0, DRESS_RI, 0.15, true) ||
      inOtherRoad(bx, bz, b[2] - 4.2, b[2] + 1.0, DRESS_RI, 0.15, true))
  )
    return;
  // v0.99.6 (Jonay: «carretera que vuela encima»): a raised approach / embankment is solid: a retaining wall down to
  // the ground on each side (not over a road that passes underneath it: there the deck's underside shows)
  if (bank) {
    const ga = heightAt(ax, az) - 0.4,
      gb = heightAt(bx, bz) - 0.4;
    if (
      (a[2] - 0.6 > ga + 0.5 || b[2] - 0.6 > gb + 0.5) &&
      !(DRESS_RI >= 0 && inOtherRoad((ax + bx) / 2, (az + bz) / 2, Math.min(a[2], b[2]) - 12, Math.min(a[2], b[2]) - 2.2, DRESS_RI, -1.2, true))
    )
      T.quad(
        [ax, Math.min(ga, a[2] - 0.6), az],
        [bx, Math.min(gb, b[2] - 0.6), bz],
        [bx, b[2] - 0.6, bz],
        [ax, a[2] - 0.6, az],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        [0.6, 0.58, 0.54],
        undefined,
        [-a[4] * sg, 0, a[3] * sg]
      );
    if (a[2] - 0.6 > ga + 1.9 || b[2] - 0.6 > gb + 1.9) bankSlope(ax, az, bx, bz, a, b, sg, T);
  }
  // concrete kerb-parapet...
  T.quad([ax, a[2] - 0.6, az], [bx, b[2] - 0.6, bz], [bx, b[2] + 0.5, bz], [ax, a[2] + 0.5, az], [0, 0], [0, 0], [0, 0], [0, 0], col, undefined, [
    -a[4] * sg,
    0,
    a[3] * sg
  ]);
  T.quad([bx, b[2] - 0.6, bz], [ax, a[2] - 0.6, az], [ax, a[2] + 0.5, az], [bx, b[2] + 0.5, bz], [0, 0], [0, 0], [0, 0], [0, 0], col, undefined, [
    a[4] * sg,
    0,
    -a[3] * sg
  ]);
  {
    const ix = ax + a[4] * 0.3 * sg,
      iz = az - a[3] * 0.3 * sg,
      jx = bx + b[4] * 0.3 * sg,
      jz = bz - b[3] * 0.3 * sg;
    T.quad(
      [ax, a[2] + 0.5, az],
      [bx, b[2] + 0.5, bz],
      [jx, b[2] + 0.5, jz],
      [ix, a[2] + 0.5, iz],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      col,
      undefined,
      [0, 1, 0]
    );
  }
  // ...topped with a galvanised steel railing (posts + two rails)
  const rc = [0.52, 0.55, 0.58],
    ox = a[4] * 0.15 * sg,
    oz = -a[3] * 0.15 * sg; // rail line sits on the middle of the kerb
  for (const [h0, h1] of [
    [1.08, 1.16],
    [0.78, 0.83]
  ]) {
    const p1 = [ax + ox, a[2] + h0, az + oz],
      p2 = [bx + ox, b[2] + h0, bz + oz],
      p3 = [bx + ox, b[2] + h1, bz + oz],
      p4 = [ax + ox, a[2] + h1, az + oz];
    T.quad(p1, p2, p3, p4, [0, 0], [0, 0], [0, 0], [0, 0], rc, undefined, [-a[4] * sg, 0, a[3] * sg]);
    T.quad(p2, p1, p4, p3, [0, 0], [0, 0], [0, 0], [0, 0], rc, undefined, [a[4] * sg, 0, -a[3] * sg]);
    T.quad(
      p4,
      p3,
      [bx + ox + b[4] * 0.06 * sg, b[2] + h1, bz + oz - b[3] * 0.06 * sg],
      [ax + ox + a[4] * 0.06 * sg, a[2] + h1, az + oz - a[3] * 0.06 * sg],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      rc,
      undefined,
      [0, 1, 0]
    );
  }
  {
    const segL = hyp(b[0] - a[0], b[1] - a[1]);
    const np = Math.max(1, Math.round(segL / 2.2));
    for (let k = 0; k < np; k++) {
      const t = k / np,
        px = ax + (bx - ax) * t + ox,
        pz = az + (bz - az) * t + oz,
        py = a[2] + (b[2] - a[2]) * t;
      const ux = a[3] * 0.035,
        uz = a[4] * 0.035,
        vx = a[4] * 0.035,
        vz = -a[3] * 0.035;
      T.quad(
        [px - ux - vx, py + 0.5, pz - uz - vz],
        [px + ux - vx, py + 0.5, pz + uz - vz],
        [px + ux - vx, py + 1.16, pz + uz - vz],
        [px - ux - vx, py + 1.16, pz - uz - vz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        rc,
        undefined,
        [-a[4], 0, a[3]]
      );
      T.quad(
        [px + ux + vx, py + 0.5, pz + uz + vz],
        [px - ux + vx, py + 0.5, pz - uz + vz],
        [px - ux + vx, py + 1.16, pz - uz + vz],
        [px + ux + vx, py + 1.16, pz + uz + vz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        rc,
        undefined,
        [a[4], 0, -a[3]]
      );
      T.quad(
        [px - ux + vx, py + 0.5, pz - uz + vz],
        [px - ux - vx, py + 0.5, pz - uz - vz],
        [px - ux - vx, py + 1.16, pz - uz - vz],
        [px - ux + vx, py + 1.16, pz - uz + vz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        rc,
        undefined,
        [-a[3], 0, -a[4]]
      );
      T.quad(
        [px + ux - vx, py + 0.5, pz + uz - vz],
        [px + ux + vx, py + 0.5, pz + uz + vz],
        [px + ux + vx, py + 1.16, pz + uz + vz],
        [px + ux - vx, py + 1.16, pz + uz - vz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        rc,
        undefined,
        [a[3], 0, a[4]]
      );
    }
  }
}
/** (v1.1.7, code quality) part of bridgeDressingEach: underside */
function bridgeDressingEachPart1(a, hw, b, T, i, w) {
  // underside
  const l1 = [a[0] - a[4] * hw, a[2] - 0.6, a[1] + a[3] * hw],
    r1 = [a[0] + a[4] * hw, a[2] - 0.6, a[1] - a[3] * hw],
    l2 = [b[0] - b[4] * hw, b[2] - 0.6, b[1] + b[3] * hw],
    r2 = [b[0] + b[4] * hw, b[2] - 0.6, b[1] - b[3] * hw];
  T.quad(l1, r1, r2, l2, [0, 0], [0, 0], [0, 0], [0, 0], [0.55, 0.54, 0.52], undefined, [0, -1, 0]);
  // piers where the deck is high
  if (i % 4 === 2) {
    const g = heightAt(a[0], a[1]);
    if (a[2] - g > 3 && !onCarriagewayEarly(a[0], a[1])) {
      const pw = Math.min(1.2, w * 0.2);
      const px = a[0],
        pz = a[1];
      const y0 = g - 0.5,
        y1 = a[2] - 0.6;
      for (const [dx, dz] of [
        [1, 1],
        [1, -1],
        [-1, -1],
        [-1, 1]
      ]) {
      }
      const q = [
        [px - pw, pz - pw],
        [px + pw, pz - pw],
        [px + pw, pz + pw],
        [px - pw, pz + pw]
      ];
      for (let k = 0; k < 4; k++) {
        const p = q[k],
          r = q[(k + 1) % 4];
        T.quad([p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], [0, 0], [0, 0], [0, 0], [0, 0], [0.7, 0.69, 0.66], undefined, [
          r[1] - p[1],
          0,
          -(r[0] - p[0])
        ]);
      }
      COL.addCirc(px, pz, pw * 1.2, y0, y1);
    }
  }
}
/** (v1.1.7, code quality) part of bridgeDressing */
function bridgeDressingPart1(c, w, hf) {
  const T = acc(c[0], c[1], 'trim');
  const col = corrState().bridges && DRESS_RI >= 0 && corrState().bridges.has(DATA.R[DRESS_RI]) ? [0.48, 0.44, 0.38] : [0.72, 0.71, 0.68]; // v1.2.0: the old stone parapet of the bridge of Cam. San Lázaro (Street View)
  const pts = [];
  let dist = 0;
  const hw = w / 2 + 0.1;
  for (let i = 0; i < c.length - 2; i += 2) {
    const x1 = c[i],
      z1 = c[i + 1],
      x2 = c[i + 2],
      z2 = c[i + 3],
      L = hyp(x2 - x1, z2 - z1);
    if (L < 1e-3) continue;
    /* v0.91.1: a 0 m piece gave NaN (the audit: bridge at X 675 Z 3544) */ const n = Math.max(1, Math.ceil(L / 5));
    for (let k = 0; k < n; k++) {
      const x = x1 + ((x2 - x1) * k) / n,
        z = z1 + ((z2 - z1) * k) / n;
      pts.push([x, z, hf(dist + (L * k) / n, x, z), (x2 - x1) / L, (z2 - z1) / L]);
    }
    dist += L;
  }
  pts.push([
    c[c.length - 2],
    c[c.length - 1],
    hf(dist, c[c.length - 2], c[c.length - 1]),
    pts.length ? pts[pts.length - 1][3] : 1,
    pts.length ? pts[pts.length - 1][4] : 0
  ]);
  return { T, col, pts, hw };
}
const BRIDGE_DECKS = [];
function roundaboutIsland(cx, cz, R, w) {
  let Ri = R - w / 2 - 0.4; // shrink it until no other carriageway (a slip road passing tangent) runs over its edge
  const hit = (r) => {
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      if (onCarriagewayEarly(cx + Math.cos(a) * r, cz + Math.sin(a) * r, -0.6)) return true;
    }
    return false;
  };
  while (Ri >= 1.5 && hit(Ri)) Ri -= 0.5;
  if (Ri < 1.5) return;
  const G = acc(cx, cz, 'grass'),
    T = acc(cx, cz, 'trim');
  const N = 28,
    y0 = heightAt(cx, cz) + 0.2; // (v1.4.53: kerbs of 20 cm, as the real ones)
  const kc = [0.85, 0.84, 0.8];
  for (let i = 0; i < N; i++) {
    const a0 = (i / N) * Math.PI * 2,
      a1 = ((i + 1) / N) * Math.PI * 2;
    const p0 = [cx + Math.cos(a0) * Ri, cz + Math.sin(a0) * Ri],
      p1 = [cx + Math.cos(a1) * Ri, cz + Math.sin(a1) * Ri];
    // the island follows the ground (it used to be a flat disc at the centre's height: on a slope it stood 1-1.5 m over
    // the carriageway on the low side — agent: "grass floating over the road")
    const RG = Math.max(1, Math.ceil(Ri / 6)),
      P = (a, r) => {
        const x = cx + Math.cos(a) * r,
          z = cz + Math.sin(a) * r;
        return [x, heightAt(x, z) + 0.2, z];
      };
    for (let k = 0; k < RG; k++) {
      const r0 = (Ri * k) / RG,
        r1 = (Ri * (k + 1)) / RG;
      const A = P(a0, r0),
        B = P(a0, r1),
        C = P(a1, r1),
        D2 = P(a1, r0);
      if (k === 0)
        G.tri([cx, heightAt(cx, cz) + 0.35, cz], B, C, [cx / 4, cz / 4], [B[0] / 4, B[2] / 4], [C[0] / 4, C[2] / 4], null, undefined, [0, 1, 0]);
      else G.quad(A, B, C, D2, [A[0] / 4, A[2] / 4], [B[0] / 4, B[2] / 4], [C[0] / 4, C[2] / 4], [D2[0] / 4, D2[2] / 4], null, undefined, [0, 1, 0]);
    }
    const g0 = heightAt(p0[0], p0[1]) + 0.05,
      g1 = heightAt(p1[0], p1[1]) + 0.05;
    T.quad(
      [p0[0], g0, p0[1]],
      [p1[0], g1, p1[1]],
      [p1[0], g1 + 0.3, p1[1]],
      [p0[0], g0 + 0.3, p0[1]],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      kc,
      undefined,
      [Math.cos(a0), 0, Math.sin(a0)]
    );
  }
  COL.addCirc(cx, cz, Math.max(0.8, Ri - 0.2));
  if (Ri > 6) TREES.push([cx, cz, 1, 1.1, 1]);
  if (Ri > 14) {
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.4;
      TREES.push([cx + Math.cos(a) * Ri * 0.55, cz + Math.sin(a) * Ri * 0.55, 1, 0.9, 1]);
    }
  }
}
const TUNNEL_DECKS = [],
  TCUTS = [];
// ---- underpasses / tunnels: depressed profiles that continue into the neighbouring ways (approach cuttings)
const DEP = new Map();
const SHORT_UP = []; /* v0.99.6: short underpasses whose over-road is lifted (see computeDepressions) */
const polyLen = (c) => {
  let L = 0;
  for (let i = 2; i < c.length; i += 2) L += hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]);
  return L;
};
const PED_TUN = new Set();
function computeDepressions() {
  const { twinSplit, pedEnds, ends, push } = computeDepressionsPart1();
  DATA.R.forEach((rd, ri) => {
    if (!(rd[3] & 4)) return;
    const c = rd[4];
    const L = polyLen(c);
    const ped = rd[0] > 12;
    if (L < (ped ? 6 : 12)) return;
    if (ped && !crossingsOf(ri).some((X) => DATA.R[X.rj][0] <= 12 && !(DATA.R[X.rj][3] & 4))) return; // arcades / passages through buildings stay at street level
    if (ped) {
      const D = 3.6,
        rIn = clamp(L * 0.3, 4, 12),
        rOut = 22,
        R = rIn + rOut;
      push(ri, (s) => D * smooth(0, 1, (Math.min(s, L - s) + rOut) / R));
      PED_TUN.add(ri);
      for (const atStart of [true, false]) {
        const n = c.length;
        const px = atStart ? c[0] : c[n - 2],
          pz = atStart ? c[1] : c[n - 1];
        let ox = atStart ? c[0] - c[2] : c[n - 2] - c[n - 4],
          oz = atStart ? c[1] - c[3] : c[n - 1] - c[n - 3];
        const ol = hyp(ox, oz) || 1;
        ox /= ol;
        oz /= ol;
        let best = -1,
          bd = Math.cos(0.9),
          bStart = true;
        for (const cj of pedEnds.get(K(px, pz)) || []) {
          if (cj === ri) continue;
          const r2 = DATA.R[cj];
          if (r2[3] & 6 || r2[0] <= 12) continue;
          const c2 = r2[4],
            m = c2.length;
          const st = c2[0] === px && c2[1] === pz;
          let dx = st ? c2[2] - c2[0] : c2[m - 4] - c2[m - 2],
            dz = st ? c2[3] - c2[1] : c2[m - 3] - c2[m - 1];
          const dl = hyp(dx, dz) || 1;
          const dot = (dx * ox + dz * oz) / dl;
          if (dot > bd) {
            bd = dot;
            best = cj;
            bStart = st;
          }
        }
        if (best >= 0) {
          const Lc = polyLen(DATA.R[best][4]);
          push(best, bStart ? (s) => D * smooth(0, 1, (rOut - s) / R) : (s) => D * smooth(0, 1, (rOut - (Lc - s)) / R));
          PED_TUN.add(best);
        }
      }
      return;
    }
    let D = rd[0] <= 2 ? 7.8 : 7.2;
    const rIn = clamp(L * 0.3, 8, 40),
      rOut0 = rd[0] <= 2 ? 75 : 55;
    // walk the continuation chain at each end; the ramp must be back at grade before the first junction on it (a side
    // street joining the ramp used to stay at grade against the trench wall — agent: "atasco / hundido" in trenches)
    const chains = [];
    for (const atStart of [true, false]) {
      let n = c.length;
      let px = atStart ? c[0] : c[n - 2],
        pz = atStart ? c[1] : c[n - 1];
      let ox = atStart ? c[0] - c[2] : c[n - 2] - c[n - 4],
        oz = atStart ? c[1] - c[3] : c[n - 1] - c[n - 3];
      let ol = hyp(ox, oz) || 1;
      ox /= ol;
      oz /= ol;
      let uOff = 0,
        prev = ri;
      const hops = [];
      let jd = Infinity;
      for (let hop = 0; hop < 4 && uOff < rOut0; hop++) {
        let best = -1,
          bd = Math.cos(0.75),
          bStart = true,
          alt = -1,
          ad = Math.cos(0.75),
          aStart = true;
        for (const cj of ends.get(K(px, pz)) || []) {
          if (cj === prev || cj === ri) continue;
          const r2 = DATA.R[cj];
          if (r2[3] & 6) continue;
          const c2 = r2[4],
            m = c2.length;
          const st = c2[0] === px && c2[1] === pz;
          let dx = st ? c2[2] - c2[0] : c2[m - 4] - c2[m - 2],
            dz = st ? c2[3] - c2[1] : c2[m - 3] - c2[m - 1];
          const dl = hyp(dx, dz) || 1;
          const dot = (dx * ox + dz * oz) / dl;
          if (dot > bd) {
            if (best >= 0) {
              alt = best;
              ad = bd;
              aStart = bStart;
            }
            bd = dot;
            best = cj;
            bStart = st;
          } else if (dot > ad) {
            alt = cj;
            ad = dot;
            aStart = st;
          }
        }
        if (best < 0) break;
        const c2 = DATA.R[best][4],
          m = c2.length,
          Lc = polyLen(c2);
        // v0.92 (Jonay, Camino el Vallado): a Y where the road splits into its two one-way carriageways is not a junction:
        // the ramp goes down both of them alike (only one sank, the other stayed up: a cliff with walls and slabs at the split)
        const twin =
          alt >= 0 && DATA.R[best][3] & 1 && DATA.R[alt][3] & 1 && !(DATA.R[alt][3] & 6)
            ? { ri: alt, bStart: aStart, Lc: polyLen(DATA.R[alt][4]) }
            : null;
        if (jd === Infinity) {
          let u = 0;
          for (let q = 1; q < m / 2; q++) {
            const i0 = bStart ? (q - 1) * 2 : m - q * 2,
              i1 = bStart ? q * 2 : m - (q + 1) * 2;
            u += hyp(c2[i1] - c2[i0], c2[i1 + 1] - c2[i0 + 1]);
            const nk = K(c2[i1], c2[i1 + 1]);
            if ((nodeCount.get(nk) || 0) >= 3 && !twinSplit(nk, best, c2[i1] - c2[i0], c2[i1 + 1] - c2[i0 + 1])) {
              jd = uOff + u;
              break;
            }
          }
        }
        hops.push({ ri: best, bStart, u0: uOff, Lc, twin });
        uOff += Lc;
        prev = best;
        px = bStart ? c2[m - 2] : c2[0];
        pz = bStart ? c2[m - 1] : c2[1];
        ox = bStart ? c2[m - 2] - c2[m - 4] : c2[0] - c2[2];
        oz = bStart ? c2[m - 1] - c2[m - 3] : c2[1] - c2[3];
        ol = hyp(ox, oz) || 1;
        ox /= ol;
        oz /= ol;
      }
      chains.push({ hops, lim: clamp(jd - 4, 20, rOut0) });
    }
    const limS = chains[0].lim,
      limE = chains[1].lim;
    // v0.99.6 (Jonay, Ofra X 1534 Z 2739 and the TF-5 portals X 1775 Z 3165: «muros en medio de la carretera y salida de
    // túnel con carretera que vuela encima»): a short underpass between two close junctions can't sink 7 m (ramps of
    // 20 %+, walls across the side streets). It sinks only what a ~15 % ramp allows and the road over it is lifted
    // on an embankment for the rest of the headroom (liftOverShort, in computeRaisesOnce), as on the real ones
    if (L < 80 && !crossingsOf(ri).some((X) => DATA.R[X.rj][0] <= 12 && !(DATA.R[X.rj][3] & 6) && (X.s < 8 || X.s > L - 8))) {
      /* (v0.99.6, agent at X -1252 Z -2: a road crossing right at the mouth can't go over an embankment there: that underpass keeps the old deep cutting) */ const Dm =
        0.085 * (rIn + Math.min(limS, limE));
      if (Dm < D) {
        D = Math.max(2.0, Dm);
        SHORT_UP.push({ ri, D });
      }
    }
    push(ri, (s) => D * Math.min(smooth(0, 1, (s + limS) / (rIn + limS)), smooth(0, 1, (L - s + limE) / (rIn + limE))));
    for (const ch of chains) {
      const lim = ch.lim,
        R = rIn + lim;
      for (const { ri: best, bStart, u0, Lc, twin } of ch.hops) {
        if (u0 > lim) break;
        push(best, bStart ? (s) => D * smooth(0, 1, (lim - (u0 + s)) / R) : (s) => D * smooth(0, 1, (lim - (u0 + Lc - s)) / R));
        if (twin) {
          const T2 = twin;
          push(T2.ri, T2.bStart ? (s) => D * smooth(0, 1, (lim - (u0 + s)) / R) : (s) => D * smooth(0, 1, (lim - (u0 + T2.Lc - s)) / R));
        }
      }
    }
  });
  const { depRows, par, OV, joined } = computeDepressionsPart2(); // only streets that merge into the trench (its mouth), not ones that just run beside it
  const { KEEPS } = computeDepressionsPart3(joined, par, depRows, OV);
  let { ncap, sink } = computeDepressionsPart4(OV, par, KEEPS);
  computeDepressionsPart5(ncap, sink, push);
}
/** (v1.1.7, code quality) part of computeDepressions */
function computeDepressionsPart5(ncap, sink, push) {
  for (const [rj, a0] of sink) {
    const a = a0.filter((q) => q[1] <= 4.0);
    if (a.length < 4 || a.length < a0.length / 2) {
      sink.delete(rj);
      continue;
    }
    /* only a clear merge into a moderately deep trench; deeper ones keep the street at grade (the cap above) */ const Lj = polyLen(DATA.R[rj][4]);
    push(rj, (q) => {
      let m = 0;
      for (const [s0, d] of a) {
        const R = Math.max(8, d / 0.12);
        const t = Math.abs(q - s0);
        if (t < R) m = Math.max(m, d * smooth(0, 1, (R - t) / R));
      }
      return m;
    });
  }
  console.log(
    'trench mouths kept at grade under overlapping streets',
    ncap,
    'streets sinking with a trench',
    JSON.stringify([...sink].map(([k, a]) => [k, a.length, Math.max(...a.map((q) => q[1])).toFixed(1)]))
  );
  try {
    tf13Bowl();
  } catch (e) {
    console.error('tf13', e);
  }
  try {
    verdelladaCut(); // v1.3.2: the TF-13 down a cutting under the roundabout of La Verdellada (04d_verdellada.js)
  } catch (e) {
    console.error('verdellada', e);
  }
  try {
    tf5Trench();
  } catch (e) {
    TF5T.err = String(e && e.stack ? e.stack : e).slice(0, 400);
    console.error('tf5', e);
  }
  shallowCrossCaps();
  for (const ri of DEP.keys()) PARKSIDE.delete(DATA.R[ri]); // v1.2.0: asked before the cuttings were known: ask again (no parking lane down a cutting)
  corrShareDepth(); // v1.2.0
  corrCutFootways(); // v1.2.0: no footway over the cuttings of the corridor zones: both halves of a dual road at one height (04c_corredores.js)
  depthJoinCaps(); // v1.4.89
}
// v1.4.89 (Jonay, 1-dic, Autopista del Norte X −749, Y 248 y X −795, Y 208: «un muro en mitad de la autopista que se puede
// atravesar… un hueco redondo hundido con muro de piedra»; 3-dic: «arregla también lo del bloque que aparece en medio de la
// autopista por la confluencia de vías»): a sunk road reached the node where it joins another one still deep (the slip
// road of the TF-5 by El Coromoto, 2,9 m at the motorway it merges into, which is shallower there), and its cut, round at
// its end, dug a pit with walls in the middle of the other carriageway. The rule: at each end of a sunk road, no deeper
// than the shallowest road that joins it there, plus a ~12 % ramp from 3 m before the node
function depthJoinCaps() {
  const raw = (d) => (d <= 0 ? 0 : d / 1.12 + 0.5);
  const byNode = new Map();
  DATA.R.forEach((r, rj) => {
    if (r[3] & 6) return;
    const c = r[4];
    let s = 0;
    for (let i = 0; i < c.length; i += 2) {
      if (i) s += hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]);
      const k = Math.round(c[i] * 2) + ',' + Math.round(c[i + 1] * 2);
      let l = byNode.get(k);
      if (!l) byNode.set(k, (l = []));
      l.push([rj, s]);
    }
  });
  let n = 0;
  const caps = [];
  for (const ri of DEP.keys()) {
    const rd = DATA.R[ri];
    if (rd[0] > 12 || rd[3] & 6) continue;
    const c = rd[4],
      L = polyLen(c);
    for (const [x, z, sEnd] of [
      [c[0], c[1], 0],
      [c[c.length - 2], c[c.length - 1], L]
    ]) {
      const own = depthOf(ri, sEnd);
      if (own < 0.6) continue;
      let lo = Infinity;
      for (const [rj, s2] of byNode.get(Math.round(x * 2) + ',' + Math.round(z * 2)) || []) {
        if (rj === ri || DATA.R[rj][0] > 12) continue;
        lo = Math.min(lo, depthOf(rj, s2));
      }
      if (lo === Infinity || own - lo < 0.4) continue;
      caps.push([ri, sEnd, lo]);
    }
  }
  for (const [ri, sEnd, lo] of caps) {
    const f0 = DEP.get(ri).slice();
    DEP.set(ri, [
      (q) => {
        let d = 0;
        for (const f of f0) d = Math.max(d, f(q));
        return Math.min(d, raw(lo + Math.max(0, Math.abs(q - sEnd) - 3) * 0.12));
      }
    ]);
    n++;
  }
  window.__depthCaps = caps.map(([ri, s, lo]) => [ri, Math.round(s), +lo.toFixed(1)]); // (tests)
  console.log('sunk road ends brought to the depth of the road they join', n);
}
// v1.1.9 (rampa del HUC, X 2210, Y 3312: «la boca de la rampa empieza 2 m honda justo donde la cruza la calle de servicio,
// y el coche cae dentro»): where a street at grade crosses an open sunk road that is still too shallow to pass under it
// (0.3–3 m), the sunk road stays at grade under that street and only starts going down past it (at most ~22 %)
function shallowCrossCaps() {
  const skip = new Set([...TF13.ring, ...TF13.tubes, ...TF13.app, ...TF5T.mw, ...TF5T.links]);
  const raw = (d) => (d <= 0 ? 0 : d / 1.12 + 0.5);
  let n = 0;
  for (const [ri, fs] of [...DEP.entries()]) {
    const rd = DATA.R[ri];
    if (skip.has(ri) || rd[0] > 12 || rd[3] & 4) continue; // tunnels: covered, the street passes over
    const caps = [];
    for (const X of crossingsOf(ri)) {
      const r2 = DATA.R[X.rj];
      if (r2[0] > 12 || r2[3] & 6 || DEP.has(X.rj)) continue;
      const d = depthOf(ri, X.s);
      if (d < 0.3 || d > 3) continue;
      caps.push([X.s, r2[2] / 2 + 0.8]);
    }
    // a street that only touches it (its end, or a junction node on it) and runs across: found by sampling every 2 m
    const c = rd[4],
      depRows = new Set([...DEP.keys()].map((i) => DATA.R[i]));
    let s0 = 0;
    for (let i = 0; i + 3 < c.length; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      if (L < 0.01) continue;
      const tx = (c[i + 2] - c[i]) / L,
        tz = (c[i + 3] - c[i + 1]) / L;
      for (let u = 0; u <= L; u += 2) {
        const q = s0 + u,
          d = depthOf(ri, q);
        if (d < 0.3 || d > 3) continue;
        const rn = ROADSEG.nearest(c[i] + tx * u, c[i + 1] + tz * u, (r) => r !== rd && r[0] <= 12 && !(r[3] & 6) && !depRows.has(r));
        if (!rn || rn.d > DATA.R[rn.ri][2] / 2 - 0.3) continue;
        const Ln = hyp(rn.dx, rn.dz) || 1;
        if (Math.abs((rn.dx * tx + rn.dz * tz) / Ln) > 0.8) continue; // running along it (the street it starts from): not a crossing
        caps.push([q, 1.5]);
      }
      s0 += L;
    }
    if (!caps.length) continue;
    n += caps.length;
    const f0 = fs.slice();
    DEP.set(ri, [
      (q) => {
        let d = 0;
        for (const f of f0) d = Math.max(d, f(q));
        for (const [sx, hw] of caps) d = Math.min(d, raw(Math.max(0, Math.abs(q - sx) - hw) * 0.22));
        return d;
      }
    ]);
  }
  console.log('sunk roads kept at grade under a street that crosses them', n);
}
// v1.1.9 (Jonay: «la TF-5 pasa en trinchera bajo la Rotonda Sempiterno y bajo el puente de Cam. San Lázaro»; fotos
// `grandes_aeropuerto_*`): by Los Rodeos the motorway runs in a cutting and the roundabout and Cam. San Lázaro cross it at
// ground level on their bridges (here it ran at grade and the bridges climbed over it on embankments). Set by position:
// both carriageways sink up to D m between x0 and x1 (ramps of «ramp» m at each end), and the slip roads that join them
// there ramp back to grade within LINK m of the junction (or before their far end, if it comes sooner).
// v1.1.9 (Jonay, X −3292, Y −161: «me he caído por aquí con el coche… me dejó bloqueado»): by the airport exit the bridge from
// the roundabout had to climb 5 m over the motorway in 15 m and the car fell into the step; there the motorway sinks too
// Puente del Coromoto: the avenue follows the local grade and the TF-5 passes through an open cutting.
// v1.4.90 (Jonay, 1-dic y 3-dic, X −749, Y 248 y X −795, Y 208: «dos calzadas superpuestas, un muro en medio… un hueco
// redondo hundido con muro de piedra»; sonda_nudo_fondos.py): here the motorway runs diagonally, and its depth went by x
// alone, so its two carriageways, side by side, were at different depths (3,3 and 2,4 m at the same point), each in its
// own cutting with walls: a pit with a round wall between them. Now by the distance along the motorway (axis: from its
// node at X −793, Y 209 towards X −579, Y 447), the same for both carriageways and the slip roads; the same slopes as before
const COROMOTO_CUT = {
  x0: -846,
  x1: -553,
  z0: 200,
  z1: 510,
  ramp: 105,
  D: 6.5,
  axis: { ox: -793, oz: 209, ux: 0.669, uz: 0.744, s0: -79, s1: 359, ramp: 157 }
};
const isCoromotoCut = (x, z) => x > COROMOTO_CUT.x0 && x < COROMOTO_CUT.x1 && z > COROMOTO_CUT.z0 && z < COROMOTO_CUT.z1;
const isCoromotoBridge = (rd) => rd[3] & 2 && STR[rd[1]] === 'Avenida República de Venezuela' && polyMinDist(rd[4], -703, 323) < 38;

const TF5T = {
  zones: [
    { x0: -2470, x1: -1620, z0: -330, z1: -90, ramp: 140, D: 6.5 },
    { x0: -3440, x1: -3150, z0: -260, z1: -120, ramp: 110, D: 6.0 },
    COROMOTO_CUT
  ],
  LINK: 130,
  openRoads: new Set(),
  mw: [],
  links: []
};
function tf5Trench() {
  const R = DATA.R,
    raw = (d) => (d <= 0 ? 0 : d / 1.12 + 0.5),
    depthX = (x, z) => {
      let d = 0;
      for (const Z of TF5T.zones)
        if (z > Z.z0 - 40 && z < Z.z1 + 40) {
          const A = Z.axis;
          if (A) {
            const t = (x - A.ox) * A.ux + (z - A.oz) * A.uz;
            d = Math.max(d, Z.D * smooth(0, 1, (t - A.s0) / A.ramp) * smooth(0, 1, (A.s1 - t) / A.ramp));
          } else d = Math.max(d, Z.D * smooth(0, 1, (x - Z.x0) / Z.ramp) * smooth(0, 1, (Z.x1 - x) / Z.ramp));
        }
      return d;
    };
  const inZone = (c, zones = TF5T.zones) => {
    // every 10 m along it, not only its points (a long motorway piece can cross a zone with no point inside)
    for (let i = 0; i + 3 < c.length; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      for (let u = 0; u <= L; u += 10) {
        const x = c[i] + ((c[i + 2] - c[i]) * u) / (L || 1),
          z = c[i + 1] + ((c[i + 3] - c[i + 1]) * u) / (L || 1);
        for (const Z of zones) if (x > Z.x0 && x < Z.x1 && z > Z.z0 && z < Z.z1) return true;
      }
    }
    return false;
  };
  // a depth table every 2 m along a road (depthOf is called every frame)
  const table = (ri, f) => {
    const c = R[ri][4],
      tab = [];
    let s = 0;
    for (let i = 0; i + 3 < c.length; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      for (let u = (2 - (s % 2)) % 2; u < L; u += 2)
        tab[Math.round((s + u) / 2)] = raw(f(c[i] + ((c[i + 2] - c[i]) * u) / (L || 1), s + u, c[i + 1] + ((c[i + 3] - c[i + 1]) * u) / (L || 1)));
      s += L;
    }
    tab[Math.round(s / 2)] = raw(f(c[c.length - 2], s, c[c.length - 1]));
    for (let i = 0; i < tab.length; i++) if (tab[i] === undefined) tab[i] = tab[i - 1] || 0;
    return (q) => {
      const g = clamp(q, 0, s) / 2,
        i = Math.floor(g);
      return lerp(tab[i], tab[Math.min(i + 1, tab.length - 1)], g - i);
    };
  };
  const push = (ri, f) => {
    let a = DEP.get(ri);
    if (!a) DEP.set(ri, (a = []));
    a.push(f);
  };
  R.forEach((r, ri) => {
    if (r[0] !== 0 || r[3] & 6 || !inZone(r[4])) return;
    TF5T.mw.push(ri);
    if (inZone(r[4], [COROMOTO_CUT])) TF5T.openRoads.add(ri);
    push(
      ri,
      table(ri, (x, q, z) => depthX(x, z))
    );
  });
  if (!TF5T.mw.length) return;
  // the slip roads (motorway links) near the sunk carriageways: by distance to them (two OSM pieces that overlap get the
  // same depth whatever their nodes), and never deeper than a ~12 % ramp from an end that meets a street at grade
  const mwPts = [];
  for (const ri of TF5T.mw) {
    const c = R[ri][4];
    for (let i = 0; i + 3 < c.length; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      for (let u = 0; u <= L; u += 4) {
        const x = c[i] + ((c[i + 2] - c[i]) * u) / (L || 1),
          z = c[i + 1] + ((c[i + 3] - c[i + 1]) * u) / (L || 1),
          d = depthX(x, z);
        if (d > 0.6) mwPts.push([x, z, d]);
      }
    }
  }
  if (!mwPts.length) return;
  const depthP = (x, z) => {
    let d = 0;
    for (const p of mwPts) {
      const dd = Math.abs(p[0] - x) + Math.abs(p[1] - z);
      if (dd > 70) continue;
      d = Math.max(d, p[2] * smooth(0, 1, 1 - Math.max(0, hyp(p[0] - x, p[1] - z) - 7) / 40));
    }
    return d;
  };
  const mwSet = new Set(TF5T.mw);
  const cand = [];
  R.forEach((r, ri) => {
    if (r[0] !== 1 || r[3] & 6 || mwSet.has(ri)) return;
    const c = r[4];
    for (let i = 0; i < c.length; i += 2) if (depthP(c[i], c[i + 1]) > 0.6) return cand.push(ri);
  });
  const candSet = new Set(cand);
  // does this end meet a street that stays at grade (not a sunk carriageway, not another sunk slip road)?
  const atGradeEnd = (x, z, own) =>
    R.some((r, rj) => {
      if (rj === own || r[0] > 12 || mwSet.has(rj) || candSet.has(rj)) return false;
      const c = r[4];
      for (let i = 0; i < c.length; i += 2) if (Math.abs(c[i] - x) < 2 && Math.abs(c[i + 1] - z) < 2) return true;
      return false;
    });
  for (const ri of cand) {
    const c = R[ri][4],
      L = polyLen(c),
      capA = atGradeEnd(c[0], c[1], ri),
      capB = atGradeEnd(c[c.length - 2], c[c.length - 1], ri);
    TF5T.links.push(ri);
    if (inZone(c, [COROMOTO_CUT])) TF5T.openRoads.add(ri);
    push(
      ri,
      table(ri, (x, q, z) => {
        let d = depthP(x, z);
        if (capA) d = Math.min(d, Math.max(0, q - 3) * 0.12);
        if (capB) d = Math.min(d, Math.max(0, L - q - 3) * 0.12);
        return d;
      })
    );
  }
  console.log('tf5: trinchera', TF5T.mw.length, 'tramos y', TF5T.links.length, 'ramales');
}
/** (v1.1.7, code quality) part of computeDepressions: where the trench still has to be deep there (it passes under something just after the mouth), the street that */
function computeDepressionsPart4(OV, par, KEEPS) {
  let ncap = 0;
  for (const [ri, fs0] of [...DEP.entries()]) {
    const rd = DATA.R[ri];
    if (PED_TUN.has(ri)) continue;
    const pts = OV.get(par(ri));
    if (!pts || pts.length < 4) continue;
    ncap++; /* a real merge overlaps for a while (>= 8 m); a corner just touching the mouth does not count */
    const c = rd[4],
      cum = [0];
    for (let i = 2; i < c.length; i += 2) cum.push(cum[cum.length - 1] + hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]));
    const at = (q) => {
      let j = 1;
      while (j < cum.length - 1 && cum[j] < q) j++;
      const t = clamp((q - cum[j - 1]) / (cum[j] - cum[j - 1] || 1), 0, 1);
      return [lerp(c[(j - 1) * 2], c[j * 2], t), lerp(c[(j - 1) * 2 + 1], c[j * 2 + 1], t)];
    };
    const fs = fs0.slice();
    const KEEP = KEEPS.get(par(ri)) || [];
    DEP.set(ri, [
      (q) => {
        let d = 0;
        for (const f of fs) d = Math.max(d, f(q));
        if (d <= 0.5) return d;
        const [x, z] = at(q);
        let cap = Infinity;
        for (const p of pts) cap = Math.min(cap, 0.5 + hyp(x - p[0], z - p[1]) * 0.15);
        for (const k of KEEP) cap = Math.max(cap, k[2] - hyp(x - k[0], z - k[1]) * 0.15);
        return Math.min(d, cap);
      }
    ]);
  } // ...but never shallower where it passes under a bridge or another road
  // where the trench still has to be deep there (it passes under something just after the mouth), the street that
  // merges into it goes down with it instead (a slip road into the underpass)
  const sink = new Map();
  for (const pts of OV.values()) {
    if (pts.length < 4) continue;
    for (const [x, z, rj, sj, ri, ss] of pts) {
      const dT = depthOf(ri, ss) / 1.12 + 0.5;
      if (dT < 1.1) continue;
      let a = sink.get(rj);
      if (!a) sink.set(rj, (a = []));
      a.push([sj, dT]);
    }
  }
  return { ncap, sink };
}
/** (v1.1.7, code quality) part of computeDepressions */
function computeDepressionsPart3(joined, par, depRows, OV) {
  const { KEEPS } = computeDepressionsPart3Part1(joined, par, depRows, OV); // component -> [[x, z, depth], ...] where something passes over the sunk road
  for (const [ri, fs0] of DEP.entries()) {
    if (!OV.has(par(ri))) continue;
    for (const X of crossingsOf(ri)) {
      let d = 0;
      for (const f of fs0) d = Math.max(d, f(X.s));
      const k = par(ri);
      let a = KEEPS.get(k);
      if (!a) KEEPS.set(k, (a = []));
      a.push([X.x, X.z, d]);
    }
  }
  return { KEEPS };
}
/** (v1.1.7, code quality) part of computeDepressionsPart3 */
function computeDepressionsPart3Part1(joined, par, depRows, OV) {
  for (const [ri, fs0] of DEP.entries()) {
    const rd = DATA.R[ri];
    if (rd[0] > 12 || PED_TUN.has(ri)) continue;
    const c = rd[4];
    let s = 0;
    for (let i = 0; i + 3 < c.length; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      if (L < 0.01) continue;
      const tx = (c[i + 2] - c[i]) / L,
        tz = (c[i + 3] - c[i + 1]) / L;
      for (let u = 0; u <= L; u += 2) {
        const ss = s + u;
        let d0 = 0;
        for (const f of fs0) d0 = Math.max(d0, f(ss));
        if (d0 < 0.6 || d0 > 5.5) continue;
        const x = c[i] + tx * u,
          z = c[i + 1] + tz * u;
        const rn = ROADSEG.nearest(x, z, (r) => r !== rd && r[0] <= 12 && !(r[3] & 6) && !depRows.has(r));
        if (!rn) continue;
        const w2 = DATA.R[rn.ri][2];
        const Ln = hyp(rn.dx, rn.dz) || 1;
        if (rn.d < w2 / 2 + 0.5 && Math.abs((rn.dx * tx + rn.dz * tz) / Ln) > 0.5 && joined(rn.ri, par(ri))) {
          const k = par(ri);
          let a = OV.get(k);
          if (!a) OV.set(k, (a = []));
          const c2 = DATA.R[rn.ri][4];
          let sj = 0;
          for (let j = 0; j < rn.i; j += 2) sj += hyp(c2[j + 2] - c2[j], c2[j + 3] - c2[j + 1]);
          sj += hyp(c2[rn.i + 2] - c2[rn.i], c2[rn.i + 3] - c2[rn.i + 1]) * rn.t;
          a.push([x, z, rn.ri, sj, ri, ss]);
        }
      }
      s += L;
    }
  }
  const KEEPS = new Map();
  return { KEEPS };
}
/** (v1.1.7, code quality) part of computeDepressions: trench mouths where another street at grade overlaps the carriageway (merges, side streets that run into the ramp, */
function computeDepressionsPart2() {
  // trench mouths where another street at grade overlaps the carriageway (merges, side streets that run into the ramp,
  // a twin carriageway that stays up): the trench only starts sinking once it is clear of them (Vía de Ronda X 388
  // Z 1499: cars at the merge fell 1.7 m into the cutting). Ramps at ~15 % from the last overlapping point.
  // caps are by position and shared by every road of the same sunk chain (main road + approach hops), so the
  // depth stays continuous where they meet
  const depRows = new Set([...DEP.keys()].map((i) => DATA.R[i]));
  const comp = new Map();
  const par = (i) => {
    while (comp.get(i) !== i) {
      comp.set(i, comp.get(comp.get(i)));
      i = comp.get(i);
    }
    return i;
  };
  const nodeOf = new Map();
  for (const ri of DEP.keys()) {
    comp.set(ri, ri);
    const c = DATA.R[ri][4];
    for (let i = 0; i < c.length; i += 2) {
      const k = K(c[i], c[i + 1]);
      const o = nodeOf.get(k);
      if (o !== undefined) comp.set(par(ri), par(o));
      else nodeOf.set(k, ri);
    }
  }
  const OV = new Map(); // component -> [[x, z], ...]
  const joined = (rj, k) => {
    const c = DATA.R[rj][4];
    for (let i = 0; i < c.length; i += 2) {
      const o = nodeOf.get(K(c[i], c[i + 1]));
      if (o !== undefined && par(o) === k) return true;
    }
    return false;
  };
  return { depRows, par, OV, joined };
}
/** (v1.1.7, code quality) part of computeDepressions: v0.92: the node where a road splits into its two one-way carriageways (both going on ahead) is not a side junction */
function computeDepressionsPart1() {
  // v0.92: the node where a road splits into its two one-way carriageways (both going on ahead) is not a side junction
  const twinSplit = (k, from, dx, dz) => {
    const dl = hyp(dx, dz) || 1;
    const on = [];
    for (const cj of ends.get(k) || []) {
      if (cj === from) continue;
      const r2 = DATA.R[cj],
        c2 = r2[4],
        m = c2.length;
      if (!(r2[3] & 1) || r2[0] > 12) return false;
      const st = K(c2[0], c2[1]) === k;
      const ex = st ? c2[2] - c2[0] : c2[m - 4] - c2[m - 2],
        ez = st ? c2[3] - c2[1] : c2[m - 3] - c2[m - 1];
      if ((ex * dx + ez * dz) / ((hyp(ex, ez) || 1) * dl) < Math.cos(0.75)) return false;
      on.push(cj);
    }
    return on.length === 2;
  };
  const pedEnds = new Map();
  DATA.R.forEach((rd, ri) => {
    if (rd[0] <= 12) return;
    const c = rd[4];
    for (const k of [K(c[0], c[1]), K(c[c.length - 2], c[c.length - 1])]) {
      let a = pedEnds.get(k);
      if (!a) pedEnds.set(k, (a = []));
      a.push(ri);
    }
  });
  const ends = new Map();
  const addE = (k, ri) => {
    let a = ends.get(k);
    if (!a) ends.set(k, (a = []));
    a.push(ri);
  };
  DATA.R.forEach((rd, ri) => {
    if (rd[0] > 12) return;
    const c = rd[4];
    addE(K(c[0], c[1]), ri);
    addE(K(c[c.length - 2], c[c.length - 1]), ri);
  });
  const push = (ri, f) => {
    let a = DEP.get(ri);
    if (!a) DEP.set(ri, (a = []));
    a.push(f);
  };
  return { twinSplit, pedEnds, ends, push };
}
// v0.72 (Jonay, docs/referencias/tf13_geneto/): the split roundabout of the TF-13 under the TF-5. Real: the TF-5 stays
// up and the two halves of the roundabout lie in a cutting with stone walls, joined by two vaulted tunnels under the
// motorway; the TF-13 (to Cam. La Hornera), the slip roads and the street to Geneto come down to it. The generic
// trench rules could not sink it (junctions every 20 m), so it is set here by position: the halves 6 m down, the
// tunnels 7.4 m (covered), and every street that meets it ramps back to grade within 75 m of the ring.
const TF13 = { ring: [], tubes: [], app: [], D: 6.0, DT: 7.4, R: 75 };
function tf13Bowl() {
  const { R, C, near } = tf13BowlPart1();
  if (TF13.tubes.length !== 2) return;
  const { raw, ringPts, along } = tf13BowlPart2(R, C, near);
  for (const ri of TF13.app) {
    const at = along(ri),
      L = polyLen(R[ri][4]),
      tab = []; // depth every 2 m along the street (depthOf is called every frame)
    for (let q = 0; q <= L + 2; q += 2) {
      const [x, z] = at(Math.min(q, L));
      let dr = 1e9;
      for (const p of ringPts) dr = Math.min(dr, hyp(p[0] - x, p[1] - z));
      tab.push(raw(TF13.D * smooth(0, 1, 1 - dr / TF13.R)));
    }
    if (Math.max(...tab) < raw(0.4)) continue;
    /* never reaches down: left as it was */ DEP.set(ri, [
      (q) => {
        const f = clamp(q, 0, L) / 2,
          i = Math.floor(f);
        return lerp(tab[i], tab[Math.min(i + 1, tab.length - 1)], f - i);
      }
    ]);
  }
  TF13.ok = true;
}
/** (v1.1.7, code quality) part of tf13Bowl */
function tf13BowlPart2(R, C, near) {
  R.forEach((r, ri) => {
    if (r[0] > 12 || !(r[3] & 32) || TF13.tubes.includes(ri)) return;
    const c = r[4];
    for (let i = 0; i < c.length; i += 2) if (hyp(c[i] - C[0], c[i + 1] - C[1]) > 80) return;
    TF13.ring.push(ri);
  });
  const nodes = new Set();
  const addN = (ri) => {
    const c = R[ri][4];
    nodes.add(K(c[0], c[1]));
    nodes.add(K(c[c.length - 2], c[c.length - 1]));
  };
  TF13.ring.concat(TF13.tubes).forEach(addN);
  const inSet = new Set(TF13.ring.concat(TF13.tubes));
  for (let pass = 0; pass < 3; pass++)
    R.forEach((r, ri) => {
      if (inSet.has(ri) || r[0] > 12 || r[0] === 0 || r[3] & 6) return;
      const c = r[4];
      if (!nodes.has(K(c[0], c[1])) && !nodes.has(K(c[c.length - 2], c[c.length - 1]))) return;
      if (!near(c, C[0], C[1], 170)) return;
      inSet.add(ri);
      TF13.app.push(ri);
      addN(ri);
    });
  const raw = (d) => (d <= 0 ? 0 : d / 1.12 + 0.5); // depthOf() flattens the first 0.5 m and scales by 1.12
  const ringPts = [];
  for (const ri of TF13.ring.concat(TF13.tubes)) {
    const c = R[ri][4];
    for (let i = 0; i < c.length - 2; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      for (let u = 0; u <= L; u += 3) ringPts.push([c[i] + ((c[i + 2] - c[i]) * u) / L, c[i + 1] + ((c[i + 3] - c[i + 1]) * u) / L]);
    }
  }
  const along = (ri) => {
    const c = R[ri][4],
      cum = [0];
    for (let i = 2; i < c.length; i += 2) cum.push(cum[cum.length - 1] + hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]));
    return (q) => {
      let j = 1;
      while (j < cum.length - 1 && cum[j] < q) j++;
      const t = clamp((q - cum[j - 1]) / (cum[j] - cum[j - 1] || 1), 0, 1);
      return [lerp(c[(j - 1) * 2], c[j * 2], t), lerp(c[(j - 1) * 2 + 1], c[j * 2 + 1], t)];
    };
  };
  for (const ri of TF13.ring) DEP.set(ri, [() => raw(TF13.D)]);
  for (const ri of TF13.tubes) {
    const L = polyLen(R[ri][4]);
    DEP.set(ri, [(q) => raw(TF13.D + (TF13.DT - TF13.D) * smooth(0, 1, Math.min(q, L - q) / Math.min(10, L / 2)))]);
  }
  return { raw, ringPts, along };
}
/** (v1.1.7, code quality) part of tf13Bowl: found by geometry (DATA.R is trimmed to the play area at load, so OSM indices move): the two tunnel pieces of the */
function tf13BowlPart1() {
  // found by geometry (DATA.R is trimmed to the play area at load, so OSM indices move): the two tunnel pieces of the
  // roundabout under the TF-5, the rest of the roundabout around them, and the streets that join it (chained)
  const R = DATA.R,
    C = [352, 1500],
    near = (c, x, z, d) => {
      for (let i = 0; i < c.length; i += 2) if (hyp(c[i] - x, c[i + 1] - z) < d) return true;
      return false;
    };
  R.forEach((r, ri) => {
    if (r[0] > 12 || !(r[3] & 4)) return;
    const c = r[4];
    if (near(c, 347, 1470, 4) && near(c, 320, 1492, 4)) TF13.tubes.push(ri);
    else if (near(c, 353, 1528, 4) && near(c, 382, 1508, 4)) TF13.tubes.push(ri);
  });
  return { R, C, near };
}
// stone vaults at the four mouths of the two tunnels (the tube itself is the generic tunnelRoad box)
function tf13Portals() {
  if (!TF13.ok) return;
  const st = new THREE.MeshStandardMaterial({
    color: 0x6e6a63,
    map: typeof aytoStoneTex === 'function' ? aytoStoneTex() : null,
    roughness: 0.95
  });
  if (st.map) st.map.repeat.set(0.25, 0.25);
  for (const ri of TF13.tubes) {
    const c = DATA.R[ri][4],
      L = polyLen(c),
      hf = depressedHF(ri);
    for (const q of [3.3, L - 3.3]) {
      const a = polyAt(c, Math.max(0, q - 0.5)),
        b = polyAt(c, Math.min(L, q + 0.5)),
        m = polyAt(c, q);
      const ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
      const y = hf(q, m[0], m[1]);
      const w = 9.4,
        h = 6.6,
        top = Math.max(h + 1.2, heightAt(m[0], m[1]) - y + 0.8);
      const sh = new THREE.Shape();
      sh.moveTo(-w / 2 - 3, 0);
      sh.lineTo(w / 2 + 3, 0);
      sh.lineTo(w / 2 + 3, top);
      sh.lineTo(-w / 2 - 3, top);
      sh.closePath();
      sh.holes.push(archPath(w, h));
      const g = new THREE.ExtrudeGeometry(sh, {
        depth: 0.9,
        bevelEnabled: false,
        curveSegments: 14
      });
      g.translate(0, 0, -0.45);
      const mesh = new THREE.Mesh(g, st);
      mesh.position.set(m[0], y - 0.1, m[1]);
      mesh.rotation.y = ang;
      mesh.castShadow = mesh.receiveShadow = true;
      scene.add(mesh);
      const ring = new THREE.Mesh(archFrame(w, h, 0.55, 1.1), st);
      ring.position.set(m[0], y - 0.1, m[1]);
      ring.rotation.y = ang;
      ring.translateZ(-0.55);
      scene.add(ring);
    }
  }
}
// segment-intersection crossings of road ri with any other road (no shared node near the crossing = different levels)
let XSEG = null;
/* v1.1.6 (Jonay, foto de C. Narciso de Vera: la banda de aparcamiento empieza y acaba con una raya continua corta,
   junto al paso de cebra): a short solid line across the parking band at each end of each stretch of band (where the
   street meets a junction, or a no-parking gap). runs: {1: [[s0, s1]…], -1: […]} pieces of the road with its band. */
function bandEnds(ri, rd, c, runs) {
  const sides = parkSides(rd).sides;
  if (!sides.length) return;
  const w = rd[2],
    L = polyLen(c),
    T = acc(c[0], c[1], 'trim'),
    wc = [0.93, 0.92, 0.88];
  for (const sd of sides) {
    const rs = (runs[sd] || []).slice().sort((a, b) => a[0] - b[0]),
      m = [];
    for (const r of rs) {
      const q = m[m.length - 1];
      if (q && r[0] <= q[1] + 0.05) q[1] = Math.max(q[1], r[1]);
      else m.push(r.slice());
    }
    for (const [a, b] of m) {
      if (b - a < 6) continue;
      for (const s0 of [a + 0.6, b - 0.6]) {
        const p = polyAt(c, s0),
          q = polyAt(c, Math.min(L, s0 + 0.5)),
          o = polyAt(c, Math.max(0, s0 - 0.5));
        let ux = q[0] - o[0],
          uz = q[1] - o[1];
        const ul = hyp(ux, uz) || 1;
        ux /= ul;
        uz /= ul;
        const nx = -uz * sd,
          nz = ux * sd,
          y = (ROADY[ri] ? ROADY[ri](s0, p[0], p[1]) : heightAt(p[0], p[1])) + YOFF.asphaltLines + 0.03,
          v0 = w / 2 - 2.2,
          v1 = w / 2 - 0.15,
          t = 0.08;
        T.quad(
          [p[0] + nx * v0 - ux * t, y, p[1] + nz * v0 - uz * t],
          [p[0] + nx * v0 + ux * t, y, p[1] + nz * v0 + uz * t],
          [p[0] + nx * v1 + ux * t, y, p[1] + nz * v1 + uz * t],
          [p[0] + nx * v1 - ux * t, y, p[1] + nz * v1 - uz * t],
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          wc,
          undefined,
          [0, 1, 0]
        );
      }
    }
  }
}
/* v1.1.6 (sonda_rampas, v1.0.8: «~60 sitios donde una calle de verdad cruza por encima del tramo abierto de una trinchera»):
   where a street at ground level crosses the OPEN part of a cutting (not the covered tunnel), it gets a bridge slab under
   it: the underside, its edges and a parapet with its collision, as long as the cutting is wide; the street itself stays
   as it is drawn. Only where the cutting is deeper than 3.2 m (shallower ones are the mouths, where the road meets it). */
function trenchSlabs() {
  let made = 0;
  for (const ri of DEP.keys ? DEP.keys() : []) {
    const rd = DATA.R[ri];
    if (PED_TUN.has(ri)) continue;
    const hf = depressedHF(ri),
      w = Math.max(rd[2], 2.6),
      hwT = w / 2 + 1.0 + corrCutExtra(ri) + corrSide(ri);
    for (const X of crossingsOf(ri)) {
      const r2 = DATA.R[X.rj];
      if (r2[3] & 6 || DEP.has(X.rj) || RAISE.has(X.rj) || r2[0] > 14) continue; // v1.2.0: footways too (people walked in the air over the cutting)
      const g = heightAt(X.x, X.z),
        fl = hf(X.s, X.x, X.z),
        dep = g - fl;
      if (!(dep > (r2[0] > 12 ? 1.5 : 3.2)) || dep > 6.6)
        continue; /* covered (a tube with its roof) from ~6.6 m: no slab; a footway already from 1.5 m */
      const c2 = r2[4];
      let best = null;
      for (let i = 0; i + 3 < c2.length; i += 2) {
        const dx = c2[i + 2] - c2[i],
          dz = c2[i + 3] - c2[i + 1],
          L = hyp(dx, dz) || 1,
          t = clamp(((X.x - c2[i]) * dx + (X.z - c2[i + 1]) * dz) / (L * L), 0, 1),
          d = hyp(X.x - c2[i] - dx * t, X.z - c2[i + 1] - dz * t);
        if (!best || d < best.d) best = { d, ux: dx / L, uz: dz / L };
      }
      if (!best) continue;
      const ux = best.ux,
        uz = best.uz,
        nx = -uz,
        nz = ux,
        half = hwT / Math.max(0.35, X.cr || 1) + 1.2,
        hw2 = r2[2] / 2 + 0.3;
      const T = acc(X.x, X.z, 'trim'),
        col = [0.64, 0.63, 0.6],
        und = [0.5, 0.49, 0.47];
      const P = (u, v, dy) => {
        const x = X.x + ux * u + nx * v,
          z = X.z + uz * u + nz * v;
        return [x, heightAt(x, z) + dy, z];
      };
      const n = Math.max(2, Math.ceil((2 * half) / 3));
      for (let k = 0; k < n; k++) {
        const u0 = -half + (2 * half * k) / n,
          u1 = -half + (2 * half * (k + 1)) / n;
        T.quad(
          P(u0, hw2, -0.75),
          P(u0, -hw2, -0.75),
          P(u1, -hw2, -0.75),
          P(u1, hw2, -0.75),
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          und,
          undefined,
          [0, -1, 0]
        );
        for (const sd of [1, -1]) {
          const v = hw2 * sd,
            o = [nx * sd, 0, nz * sd],
            a = P(u0, v - 0.12 * sd, 0),
            b = P(u1, v - 0.12 * sd, 0),
            // (v1.4.48: also when its middle is well inside another carriageway: the height check missed the Vía de Ronda
            // under the Menceyes, X 691–700, Y 1321–1329, once the Menceyes went to its real width)
            blocked =
              roadBarrierHit(a[0], a[2], b[0], b[2], Math.min(a[1], b[1]) - 0.65, Math.max(a[1], b[1]) + 0.9, -0.12) ||
              onCarriagewayEarly((a[0] + b[0]) / 2, (a[2] + b[2]) / 2, -0.6),
            top = blocked ? -0.06 : 0.95;
          T.quad(P(u0, v, -0.75), P(u1, v, -0.75), P(u1, v, top), P(u0, v, top), [0, 0], [0, 0], [0, 0], [0, 0], col, undefined, o);
          if (blocked) continue;
          T.quad(
            P(u1, v - 0.25 * sd, -0.05),
            P(u0, v - 0.25 * sd, -0.05),
            P(u0, v - 0.25 * sd, 0.95),
            P(u1, v - 0.25 * sd, 0.95),
            [0, 0],
            [0, 0],
            [0, 0],
            [0, 0],
            col,
            undefined,
            [-o[0], 0, -o[2]]
          );
          T.quad(
            P(u0, v, 0.95),
            P(u1, v, 0.95),
            P(u1, v - 0.25 * sd, 0.95),
            P(u0, v - 0.25 * sd, 0.95),
            [0, 0],
            [0, 0],
            [0, 0],
            [0, 0],
            col,
            undefined,
            [0, 1, 0]
          );
          COL.addSeg(a[0], a[2], b[0], b[2], Math.min(a[1], b[1]) - 0.3, Math.max(a[1], b[1]) + 1.1, 'pretil de trinchera');
        }
      }
      made++;
    }
  }
  console.log('trench slabs (streets over open cuttings)', made);
}
function crossingsOf(ri) {
  const { R, CS, out, c } = crossingsOfPart1(ri);
  let s = 0;
  const done = new Set();
  for (let i = 0; i < c.length - 2; i += 2) {
    const ax = c[i],
      az = c[i + 1],
      bx = c[i + 2],
      bz = c[i + 3],
      L = hyp(bx - ax, bz - az);
    const d1x = bx - ax,
      d1z = bz - az;
    const x0 = Math.floor(Math.min(ax, bx) / CS),
      x1 = Math.floor(Math.max(ax, bx) / CS),
      z0 = Math.floor(Math.min(az, bz) / CS),
      z1 = Math.floor(Math.max(az, bz) / CS);
    for (let a = x0; a <= x1; a++)
      for (let b = z0; b <= z1; b++)
        for (const k of XSEG.G.get(a * 10000 + b) || []) {
          const B = XSEG.segs[k];
          if (B[0] === ri) continue;
          const key = i + ':' + k;
          if (done.has(key)) continue;
          done.add(key);
          const d2x = B[3] - B[1],
            d2z = B[4] - B[2];
          const den = d1x * d2z - d1z * d2x;
          if (Math.abs(den) < 1e-6) continue;
          const t = ((B[1] - ax) * d2z - (B[2] - az) * d2x) / den,
            u = ((B[1] - ax) * d1z - (B[2] - az) * d1x) / den;
          if (t <= 0.001 || t >= 0.999 || u <= 0.001 || u >= 0.999) continue;
          const x = ax + d1x * t,
            z = az + d1z * t;
          const cb = R[B[0]][4];
          let j = false;
          for (let p = 0; p < c.length && !j; p += 2)
            if (hyp(c[p] - x, c[p + 1] - z) < 6)
              for (let q = 0; q < cb.length; q += 2)
                if (c[p] === cb[q] && c[p + 1] === cb[q + 1]) {
                  j = true;
                  break;
                }
          if (j) continue;
          const cr = Math.abs(d1x * d2z - d1z * d2x) / ((L || 1) * (B[6] || 1));
          out.push({ rj: B[0], x, z, s: s + L * t, so: B[5] + B[6] * u, cr });
        }
    s += L;
  }
  return out;
}
/** (v1.1.7, code quality) part of crossingsOf */
function crossingsOfPart1(ri) {
  const R = DATA.R;
  const CS = 40;
  if (!XSEG) {
    XSEG = { segs: [], G: new Map() };
    R.forEach((rd, rj) => {
      const c = rd[4];
      let s = 0;
      for (let i = 0; i < c.length - 2; i += 2) {
        const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
        const k = XSEG.segs.length;
        XSEG.segs.push([rj, c[i], c[i + 1], c[i + 2], c[i + 3], s, L]);
        s += L;
        const x0 = Math.floor(Math.min(c[i], c[i + 2]) / CS),
          x1 = Math.floor(Math.max(c[i], c[i + 2]) / CS),
          z0 = Math.floor(Math.min(c[i + 1], c[i + 3]) / CS),
          z1 = Math.floor(Math.max(c[i + 1], c[i + 3]) / CS);
        for (let a = x0; a <= x1; a++)
          for (let b = z0; b <= z1; b++) {
            const key = a * 10000 + b;
            let l = XSEG.G.get(key);
            if (!l) XSEG.G.set(key, (l = []));
            l.push(k);
          }
      }
    });
  }
  const out = [];
  const c = R[ri][4];
  return { R, CS, out, c };
}
function xsegGrid() {
  if (!XSEG) crossingsOf(0);
  return XSEG;
}
// is (x,z) inside the carriageway of another drivable road whose surface lies within [ylo, yhi]? (walls/parapets/slabs must not go there)
const RNODES = new Map();
const rnodes = (ri) => {
  let st = RNODES.get(ri);
  if (!st) {
    st = new Set();
    const c = DATA.R[ri][4];
    for (let i = 0; i < c.length; i += 2) st.add(K(c[i], c[i + 1]));
    RNODES.set(ri, st);
  }
  return st;
};
const joined = (a, b) => {
  const A = rnodes(a);
  for (const k of rnodes(b)) if (A.has(k)) return true;
  return false;
};
function inOtherRoad(x, z, ylo, yhi, own, margin = 0.15, strict = false) {
  /* strict: also roads joined to own (slip roads at the merge) */
  const X = xsegGrid();
  const l = X.G.get(Math.floor(x / 40) * 10000 + Math.floor(z / 40));
  if (!l) return false;
  for (const k of l) {
    const g = X.segs[k];
    const rj = g[0];
    if (rj === own) continue;
    const rd = DATA.R[rj];
    if (rd[0] > 12) continue;
    if (own >= 0 && ((!strict && joined(own, rj)) || (DEP.has(own) && DEP.has(rj)))) continue; // its own continuation / twin tube (handled apart)
    const dx = g[3] - g[1],
      dz = g[4] - g[2],
      L2 = dx * dx + dz * dz || 1;
    const t = clamp(((x - g[1]) * dx + (z - g[2]) * dz) / L2, 0, 1);
    const d = hyp(x - g[1] - dx * t, z - g[2] - dz * t);
    if (d > rd[2] / 2 - margin) continue;
    const ys = ROADY[rj] ? ROADY[rj](g[5] + g[6] * t, x, z) : heightAt(x, z);
    if (ys >= ylo && ys <= yhi) return true;
  }
  return false;
}
// ---- overpasses that would leave less than ~5 m over the road below: lift the deck and build approach ramps on the neighbouring ways
// Obstacles use a grid of full carriageways, including auxiliary lanes and their actual height.
let barrierRoadGrid;
function roadAtBarrier(x, z, ylo, yhi, margin = 0, filter = null) {
  const X = xsegGrid();
  if (!barrierRoadGrid) {
    barrierRoadGrid = new Map();
    X.segs.forEach((seg, i) => {
      const r = DATA.R[seg[0]];
      if (r[0] > 12) return;
      const pad = r[2] / 2 + 5;
      const x0 = Math.floor((Math.min(seg[1], seg[3]) - pad) / 40),
        x1 = Math.floor((Math.max(seg[1], seg[3]) + pad) / 40),
        z0 = Math.floor((Math.min(seg[2], seg[4]) - pad) / 40),
        z1 = Math.floor((Math.max(seg[2], seg[4]) + pad) / 40);
      for (let a = x0; a <= x1; a++)
        for (let b = z0; b <= z1; b++) {
          const k = a * 10000 + b;
          if (!barrierRoadGrid.has(k)) barrierRoadGrid.set(k, []);
          barrierRoadGrid.get(k).push(i);
        }
    });
  }
  // (v1.4.64, sonda_basura_bench.py: the walls' collisions call this every frame: no empty array, no destructuring)
  const list = barrierRoadGrid.get(Math.floor(x / 40) * 10000 + Math.floor(z / 40));
  if (!list) return false;
  for (let q = 0; q < list.length; q++) {
    const sg = X.segs[list[q]];
    const ri = sg[0],
      ax = sg[1],
      az = sg[2],
      bx = sg[3],
      bz = sg[4],
      s0 = sg[5],
      length = sg[6];
    if (length < 0.05) continue;
    const dx = (bx - ax) / length,
      dz = (bz - az) / length,
      along = (x - ax) * dx + (z - az) * dz,
      t = clamp(along, 0, length),
      lateral = (z - az) * dx - (x - ax) * dz;
    const road = DATA.R[ri];
    if ((filter && !filter(road)) || Math.abs(lateral) > road[2] / 2 + 5) continue;
    const extra = along === t ? auxAt(ri, s0 + t, Math.sign(lateral)) : 0;
    if (hyp(lateral, along - t) >= road[2] / 2 + extra + margin) continue;
    const y = ROADY[ri] ? ROADY[ri](s0 + t, x, z) : heightAt(x, z);
    if (y >= ylo && y <= yhi) return true;
  }
  return false;
}
function roadIntersectsBarrier(ax, az, ay, bx, bz, by, margin = 0) {
  const steps = Math.max(1, Math.ceil(hyp(bx - ax, bz - az) / 0.5));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      y = lerp(ay, by, t);
    if (roadAtBarrier(lerp(ax, bx, t), lerp(az, bz, t), y - 0.85, y + 0.85, margin)) return true;
  }
  return false;
}
const RAISE = new Map(),
  RAISE_SPAN = new Map(),
  AT_GRADE = new Set();
let DEPSET = new Set();
function subPoly(c, s0, s1) {
  const out = [];
  let s = 0;
  for (let i = 0; i < c.length - 2; i += 2) {
    const x1 = c[i],
      z1 = c[i + 1],
      x2 = c[i + 2],
      z2 = c[i + 3],
      L = hyp(x2 - x1, z2 - z1);
    const a = s,
      b = s + L;
    if (b >= s0 && a <= s1) {
      const t0 = L ? clamp((s0 - a) / L, 0, 1) : 0,
        t1 = L ? clamp((s1 - a) / L, 0, 1) : 1;
      if (!out.length) out.push(x1 + (x2 - x1) * t0, z1 + (z2 - z1) * t0);
      out.push(x1 + (x2 - x1) * t1, z1 + (z2 - z1) * t1);
    }
    s = b;
  }
  return out.length >= 4 ? out : c.slice(0, 4);
}
const RAISE_TAPER = new Map();
// v0.78 («finales de tablero»): a raised road whose end doesn't continue on another raised road or bridge comes down to
// the street over its last 10 m (Av. Ghandi ended 0.7-0.9 m over the Travesía it meets: cars stopped against the step)
function raiseTaper(ri) {
  let t = RAISE_TAPER.get(ri);
  if (t) return t;
  const c = DATA.R[ri][4],
    L = polyLen(c);
  // another raised road or bridge with a point within 12 m of this end carries on (OSM pieces don't always share the node: motorway link by the HUC)
  const up = (x, z) =>
    DATA.R.some((rd, rj) => {
      if (rj === ri || !(RAISE.has(rj) || (rd[3] & 2 && !AT_GRADE.has(rj)))) return false;
      const q = rd[4];
      for (let i = 0; i < q.length; i += 2) if (Math.abs(q[i] - x) < 12 && Math.abs(q[i + 1] - z) < 12) return true;
      return false;
    });
  t = { L, f0: !up(c[0], c[1]), f1: !up(c[c.length - 2], c[c.length - 1]) };
  RAISE_TAPER.set(ri, t);
  return t;
}
const raiseOf = (ri, s) => {
  const a = RAISE.get(ri);
  if (!a) return 0;
  let d = 0;
  for (const f of a) d = Math.max(d, f(s));
  if (d <= 0) return 0;
  const T = raiseTaper(ri);
  let k = Math.min(T.f0 ? s / 10 : 9, T.f1 ? (T.L - s) / 10 : 9);
  const sp = RAISE_SPAN.get(ri);
  if (sp && !(DATA.R[ri][3] & 2)) {
    if (sp[0] > 0.5) k = Math.min(k, (s - sp[0]) / 16);
    if (sp[1] < T.L - 0.5) k = Math.min(k, (sp[1] - s) / 16);
  } // and where the raised stretch starts/ends inside the road (Travesía Andenes, Vía de Ronda: a 0.5-0.9 m step)
  return d * smooth(0, 1, k);
};
const EXTRA_NEED = new Map(),
  BRIDGE_H = new Map();
/** (v1.1.6, split out of computeRaisesOnce for the code-quality audit) the road that best continues straight on from the
 *  node (px, pz) heading (ox, oz): [its index or -1, whether it starts at that node]. minDot: how straight it must be;
 *  sameName: a road of that name gets a small bonus (null: no bonus) */
function straightestNext(ends, px, pz, prev, ri, ped, ox, oz, minDot, sameName) {
  let best = -1,
    bd = minDot,
    bStart = true;
  for (const cj of ends.get(K(px, pz)) || []) {
    if (cj === prev || cj === ri) continue;
    const r2 = DATA.R[cj];
    if (r2[3] & 6 || DEP.has(cj) || (!ped && r2[0] > 12) || (ped && r2[0] <= 12)) continue;
    const c2 = r2[4],
      m = c2.length;
    const st = c2[0] === px && c2[1] === pz;
    const dx = st ? c2[2] - c2[0] : c2[m - 4] - c2[m - 2],
      dz = st ? c2[3] - c2[1] : c2[m - 3] - c2[m - 1];
    const dl = hyp(dx, dz) || 1;
    const dot = (dx * ox + dz * oz) / dl + (sameName !== null && r2[1] === sameName ? 0.15 : 0);
    if (dot > bd) {
      bd = dot;
      best = cj;
      bStart = st;
    }
  }
  return [best, bStart];
}
/** height of a raised road o ({ri, c, w, isBr, sp, pf}) at distance ss along it */
function raisedYOf(o, ss, x, z) {
  return o.isBr ? o.pf(ss, x, z) + raiseOf(o.ri, ss) : heightAt(x, z) + (ss >= o.sp[0] - 0.5 && ss <= o.sp[1] + 0.5 ? raiseOf(o.ri, ss) : 0);
}
/** the top of the raised road o where the point (x, z) of a road heading (tx, tz) overlaps it, or -1e9 (followOverlaps) */
/** ow: the width of the road asking (v1.1.9, Vía de Ronda X 309: a slip road 10 m from the axis of a 13 m road overlaps
 *  its carriageway with its own half-width, and stayed down while the road rose beside it) */
function overlapTopY(o, x, z, tx, tz, ow = 0) {
  if (x < o.b[0] - o.w || x > o.b[1] + o.w || z < o.b[2] - o.w || z > o.b[3] + o.w) return -1e9;
  const c2 = o.c;
  let acc = 0,
    best = -1e9;
  for (let j = 0; j + 3 < c2.length; j += 2) {
    const dx = c2[j + 2] - c2[j],
      dz = c2[j + 3] - c2[j + 1],
      L2 = hyp(dx, dz) || 1;
    const tr = ((x - c2[j]) * dx + (z - c2[j + 1]) * dz) / (L2 * L2);
    const d = hyp(x - c2[j] - dx * tr, z - c2[j + 1] - dz * tr),
      along = Math.abs((dx * tx + dz * tz) / L2) > 0.6;
    if (tr >= 0 && tr <= 1 && d < o.w / 2 + Math.max(1.2, along ? ow / 2 - 0.3 : 0) && (d < o.w / 2 - 0.5 || along)) {
      const px = c2[j] + dx * tr,
        pz = c2[j + 1] + dz * tr,
        yT = raisedYOf(o, acc + L2 * tr, px, pz);
      if (yT - heightAt(px, pz) < 3.2 || (!o.isBr && d < o.w / 2 - 0.5 && along))
        best = Math.max(best, yT); /* any embankment (not a deck) running along it: follow it too */
    }
    acc += L2;
  }
  return best;
}
function computeRaisesOnce() {
  const { ends, push } = computeRaisesOncePart1();
  let nb = 0;
  const NEEDS = [],
    TWIN_NEED = new Map();
  liftOverShort(push);
  for (const pass of [1, 2]) {
    if (pass === 2) {
      // twin decks (one per carriageway) get the same lift
      for (const a of NEEDS)
        for (const b of NEEDS) {
          if (a === b || hyp(a.x - b.x, a.z - b.z) > 30) continue;
          const la = hyp(a.dx, a.dz) || 1,
            lb = hyp(b.dx, b.dz) || 1;
          if (Math.abs((a.dx * b.dx + a.dz * b.dz) / (la * lb)) < 0.85) continue;
          TWIN_NEED.set(a.ri, Math.max(TWIN_NEED.get(a.ri) || 0, b.need));
        }
    }
    DATA.R.forEach((rd, ri) => {
      if (!(rd[3] & 2) || DEP.has(ri) || isCoromotoBridge(rd)) return;
      const c = rd[4];
      const L = polyLen(c);
      if (L < 8) return;
      if (polyMinDist(c, -347.5, 745.4) < 75 && rd[0] >= 13) return;
      const pf = bridgeProfile(c);
      let need = 0,
        overDep = false,
        overRoad = false;
      const ped = rd[0] > 12;
      for (const X of crossingsOf(ri)) {
        const r2 = DATA.R[X.rj];
        if (X.s < 1 || X.s > L - 1) continue;
        if (r2[3] & 2 && !DEP.has(X.rj)) continue; // another bridge: handled by its own lift
        if (r2[0] > 12 && !ped) continue; // footpaths under a road bridge pass at their own level
        const dpt = DEP.has(X.rj) ? depthOf(X.rj, X.so) : 0;
        if (DEP.has(X.rj)) overDep = true;
        const clr = r2[0] > 12 ? 3.2 : 5.4; // headroom: people 3.2 m, traffic 5.4 m
        if (DEP.has(X.rj) && dpt >= clr - 0.6) continue; // well sunk below: nothing to do
        overRoad = true;
        need = Math.max(need, clr - (pf(X.s, X.x, X.z) - (heightAt(X.x, X.z) - dpt)));
      }
      // a "bridge" whose only job is to span an underpass (e.g. a roundabout over a sunk avenue) is just a road at street level
      if (overDep && !overRoad) {
        AT_GRADE.add(ri);
        return;
      }
      if (pass === 1) {
        const m = Math.floor(c.length / 4) * 2;
        NEEDS.push({
          ri,
          need,
          x: c[m],
          z: c[m + 1],
          dx: c[c.length - 2] - c[0],
          dz: c[c.length - 1] - c[1]
        });
        return;
      }
      need = Math.max(need, TWIN_NEED.get(ri) || 0, EXTRA_NEED.get(ri) || 0);
      // walk the continuation chains first, so ramps also clear any road the approach passes over
      const chains = [];
      for (const atStart of [true, false]) {
        const n = c.length;
        let px = atStart ? c[0] : c[n - 2],
          pz = atStart ? c[1] : c[n - 1];
        let ox = atStart ? c[0] - c[2] : c[n - 2] - c[n - 4],
          oz = atStart ? c[1] - c[3] : c[n - 1] - c[n - 3];
        let ol = hyp(ox, oz) || 1;
        ox /= ol;
        oz /= ol;
        let uOff = 0,
          prev = ri;
        const hops = [];
        let lastX = -1;
        for (let hop = 0; hop < 6 && uOff < 170; hop++) {
          let [best, bStart] = straightestNext(ends, px, pz, prev, ri, ped, ox, oz, Math.cos(0.6), rd[1]);
          // no straight continuation yet but the ramp is still high: follow the straightest road (even round a corner)
          if (best < 0 && uOff < 60) [best, bStart] = straightestNext(ends, px, pz, prev, ri, ped, ox, oz, 0.15, null);
          if (best < 0) break;
          const c2 = DATA.R[best][4],
            m = c2.length,
            Lc = polyLen(c2);
          hops.push({ ri: best, bStart, u0: uOff, Lc });
          // crossings below this hop (ignore the junction mouths at its ends)
          const hk = new Set();
          for (let i = 0; i < m; i += 2) hk.add(K(c2[i], c2[i + 1]));
          const joins = (rj) => {
            const cc = DATA.R[rj][4];
            for (let i = 0; i < cc.length; i += 2) if (hk.has(K(cc[i], cc[i + 1]))) return true;
            return false;
          };
          for (const X of crossingsOf(best)) {
            const r3 = DATA.R[X.rj];
            if (r3[0] > 12 || r3[3] & 2 || X.s < 8 || X.s > Lc - 8 || joins(X.rj)) continue;
            if (DEP.has(X.rj) && depthOf(X.rj, X.so) > 4.6) continue;
            if (X.cr < 0.35) continue;
            lastX = Math.max(lastX, uOff + (bStart ? X.s : Lc - X.s));
          }
          uOff += Lc;
          prev = best;
          px = bStart ? c2[m - 2] : c2[0];
          pz = bStart ? c2[m - 1] : c2[1];
          ox = bStart ? c2[m - 2] - c2[m - 4] : c2[0] - c2[2];
          oz = bStart ? c2[m - 1] - c2[m - 3] : c2[1] - c2[3];
          ol = hyp(ox, oz) || 1;
          ox /= ol;
          oz /= ol;
          if (lastX < 0 && uOff > 90) break;
        }
        chains.push({
          hops,
          plateau: lastX >= 0 ? Math.min(lastX + 7, 120) : 0
        });
      }
      let H = need;
      if (chains.some((ch) => ch.plateau > 0)) H = Math.max(H, 5.4);
      if (H < 0.25) return;
      nb++;
      BRIDGE_H.set(ri, H);
      push(ri, () => H);
      for (const ch of chains) {
        const avail = ch.hops.reduce((a, h) => a + h.Lc, 0); // approach length really available (the chain may stop at a junction)
        const P = Math.min(ch.plateau, Math.max(0, avail - 12)),
          Rr = Math.max(8, Math.min(ped ? clamp(H * 7, 10, 30) : clamp(H * 18, 30, 80), avail - P)),
          f = (u) => H * smooth(0, 1, (Rr + P - u) / Rr);
        for (const hp of ch.hops) {
          if (hp.u0 > P + Rr) break;
          const { u0, Lc, bStart } = hp;
          push(hp.ri, bStart ? (q) => f(u0 + q) : (q) => f(u0 + Lc - q));
          const span = Math.min(Lc, P + Rr - u0);
          let a = RAISE_SPAN.get(hp.ri) || [Lc, 0];
          a = bStart ? [Math.min(a[0], 0), Math.max(a[1], span)] : [Math.min(a[0], Lc - span), Math.max(a[1], Lc)];
          RAISE_SPAN.set(hp.ri, a);
        }
      }
    });
  }
  // roads running alongside a raised approach / low deck end and overlapping its carriageway (merges, diverges, slip
  // roads that share the embankment) follow it up where they overlap: the low embankment is solid, so the car used to
  // jump onto it and "fly" over its own road (agent: "vuela" / "salto" on links)
  const followOverlaps = (passes) => {
    for (let pass = 0; pass < passes; pass++) {
      const RB = [];
      for (const ri of RAISE.keys()) {
        const rd = DATA.R[ri];
        if (rd[0] > 12 || DEP.has(ri)) continue;
        const c = rd[4];
        const isBr = rd[3] & 2 && !AT_GRADE.has(ri);
        const sp = RAISE_SPAN.get(ri);
        if (!isBr && !sp) continue;
        let b = [1e9, -1e9, 1e9, -1e9];
        for (let i = 0; i < c.length; i += 2) b = [Math.min(b[0], c[i]), Math.max(b[1], c[i]), Math.min(b[2], c[i + 1]), Math.max(b[3], c[i + 1])];
        RB.push({
          ri,
          c,
          w: rd[2],
          isBr,
          sp,
          pf: isBr ? bridgeProfile(c) : null,
          b
        });
      }
      const ovl = new Map();
      DATA.R.forEach((rd, rj) => {
        if (rd[0] > 12 || DEP.has(rj)) return;
        const c = rd[4];
        const spj = RAISE_SPAN.get(rj);
        const brJ = rd[3] & 2 && !AT_GRADE.has(rj);
        const pfJ = brJ ? bridgeProfile(c) : null;
        let s = 0;
        for (let i = 0; i + 3 < c.length; i += 2) {
          const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
          if (L < 0.01) continue;
          const tx = (c[i + 2] - c[i]) / L,
            tz = (c[i + 3] - c[i + 1]) / L;
          for (let u = 0; u <= L; u += 2) {
            const x = c[i] + tx * u,
              z = c[i + 1] + tz * u,
              sj = s + u;
            let best = -1e9;
            for (const o of RB) if (o.ri !== rj) best = Math.max(best, overlapTopY(o, x, z, tx, tz, rd[2]));
            if (best < -1e8) continue;
            const have = brJ ? raiseOf(rj, sj) : RAISE.has(rj) && spj && sj >= spj[0] - 0.5 && sj <= spj[1] + 0.5 ? raiseOf(rj, sj) : 0;
            const yJ = brJ ? pfJ(sj, x, z) + have : heightAt(x, z) + have;
            const need = best - yJ;
            if (need < 0.3 || (brJ && need > 2.5)) continue;
            let a = ovl.get(rj);
            if (!a) ovl.set(rj, (a = []));
            a.push([sj, have + need]);
          }
          s += L;
        }
      });
      for (const [rj, a] of ovl) {
        const Lj = polyLen(DATA.R[rj][4]);
        let lo = Lj,
          hi = 0;
        const k = a.map(([s0, h]) => {
          const Rr = clamp(h * 14, 6, 60);
          lo = Math.min(lo, s0 - Rr);
          hi = Math.max(hi, s0 + Rr);
          return [s0, h, Rr];
        });
        push(rj, (q) => {
          let m = 0;
          for (const [s0, h, Rr] of k) {
            const d = Math.abs(q - s0);
            if (d < Rr) m = Math.max(m, h * smooth(0, 1, (Rr - d) / Rr));
          }
          return m;
        });
        let sp = RAISE_SPAN.get(rj) || [Lj, 0];
        sp = [Math.min(sp[0], Math.max(0, lo)), Math.max(sp[1], Math.min(Lj, hi))];
        RAISE_SPAN.set(rj, sp);
      }
      if (ovl.size) console.log('roads following an overlapping embankment', pass, ovl.size);
      if (!ovl.size) break;
    }
  };
  computeRaisesOncePart2(followOverlaps, push);
  return nb;
}
/** (v1.1.7, code quality) part of computeRaisesOnce: side roads that meet a raised approach / deck at one of its nodes (slip roads, junctions on the ramp) climb to meet it */
function computeRaisesOncePart2(followOverlaps, push) {
  const { extra } = computeRaisesOncePart2Part1(followOverlaps);
  for (const [rj, s0, h] of extra) {
    const Lj = polyLen(DATA.R[rj][4]);
    const avail = s0 < 1 || s0 > Lj - 1 ? Lj : Math.min(s0, Lj - s0);
    const Rr = clamp(Math.min(h * 18, 80), 6, Math.max(6, avail - 3));
    push(rj, (q) => h * smooth(0, 1, (Rr - Math.abs(q - s0)) / Rr));
    let a = RAISE_SPAN.get(rj) || [Lj, 0];
    a = [Math.min(a[0], Math.max(0, s0 - Rr)), Math.max(a[1], Math.min(Lj, s0 + Rr))];
    RAISE_SPAN.set(rj, a);
  }
  if (extra.length) followOverlaps(1);
}
/** (v1.1.7, code quality) part of computeRaisesOncePart2: side roads that meet a raised approach / deck at one of its nodes (slip roads, junctions on the ramp) climb to meet it */
function computeRaisesOncePart2Part1(followOverlaps) {
  followOverlaps(2);
  // side roads that meet a raised approach / deck at one of its nodes (slip roads, junctions on the ramp) climb to meet it
  // instead of staying at grade under it (agent: "deck floating over the road", "parapet in the carriageway")
  const raisedNow = [...RAISE.keys()];
  const node2 = new Map();
  DATA.R.forEach((rd, rj) => {
    if (rd[0] > 12) return;
    const c = rd[4];
    let s = 0;
    for (let i = 0; i < c.length; i += 2) {
      if (i) s += hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]);
      const k = K(c[i], c[i + 1]);
      let a = node2.get(k);
      if (!a) node2.set(k, (a = []));
      a.push([rj, s]);
    }
  });
  const extra = [];
  for (const ri of raisedNow) {
    const rd = DATA.R[ri];
    if (rd[0] > 12) continue;
    const c = rd[4];
    const isBr = rd[3] & 2 && !AT_GRADE.has(ri);
    const sp = RAISE_SPAN.get(ri);
    const pf = isBr ? bridgeProfile(c) : null;
    let s = 0;
    for (let i = 0; i < c.length; i += 2) {
      if (i) s += hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1]);
      const x = c[i],
        z = c[i + 1];
      const h = isBr ? pf(s, x, z) + raiseOf(ri, s) - heightAt(x, z) : sp && s >= sp[0] - 0.5 && s <= sp[1] + 0.5 ? raiseOf(ri, s) : 0;
      if (h < 0.3) continue;
      for (const [rj, s0] of node2.get(K(x, z)) || []) {
        if (rj === ri || DEP.has(rj) || (DATA.R[rj][3] & 2 && !AT_GRADE.has(rj))) continue;
        const have = RAISE.has(rj) ? raiseOf(rj, s0) : 0;
        if (have >= h - 0.2) continue;
        extra.push([rj, s0, h]);
      }
    }
  }
  return { extra };
}
/** (v1.1.7, code quality) part of computeRaisesOnce */
function computeRaisesOncePart1() {
  DEPSET = new Set([...DEP.keys()].map((ri) => DATA.R[ri]));
  const ends = new Map();
  const addE = (k, ri) => {
    let a = ends.get(k);
    if (!a) ends.set(k, (a = []));
    a.push(ri);
  };
  DATA.R.forEach((rd, ri) => {
    const c = rd[4];
    addE(K(c[0], c[1]), ri);
    addE(K(c[c.length - 2], c[c.length - 1]), ri);
  });
  const push = (ri, f) => {
    let a = RAISE.get(ri);
    if (!a) RAISE.set(ri, (a = []));
    a.push(f);
  };
  return { ends, push };
}
// height of a road's surface as it will be built (same rules as buildRoads)
function polyMinDist(c, x, z) {
  let m = 1e9;
  for (let i = 0; i < c.length; i += 2) m = Math.min(m, hyp(c[i] - x, c[i + 1] - z));
  return m;
}
/* v1.1.4 (Jonay, Vía de Ronda X 309, Y −40: «otra superposición fatal de calles»): a slip road at grade that runs
   alongside a raised road (embankment, bridge) and overlaps its carriageway, rises with it where they overlap (it stayed
   on the ground: a 1–1.5 m step and the lines crossing). Only roughly parallel roads and only up to ~3 m (a street that
   crosses under a bridge stays where it is). Returns null when nothing raised runs beside the road. */
const MERGED = new Map();
function mergeY(ri) {
  const rd = DATA.R[ri],
    c = rd[4];
  if (rd[0] > 12 || rd[3] & 6 || DEP.has(ri) || RAISE.has(ri)) return null;
  if (!RIDX) {
    RIDX = new Map();
    DATA.R.forEach((r, i) => RIDX.set(r, i));
  }
  const raised = (r) => r !== rd && r[0] <= 12 && (r[3] & 2 || RAISE.has(RIDX.get(r))) && !DEP.has(RIDX.get(r)) && !AT_GRADE.has(RIDX.get(r));
  const cand = new Set();
  const L = polyLen(c),
    mw = rd[2];
  for (let s = 0; s <= L; s += 3) {
    const p = polyAt(c, s),
      q = polyAt(c, Math.min(L, s + 1)),
      b = polyAt(c, Math.max(0, s - 1));
    const tx = q[0] - b[0],
      tz = q[1] - b[1],
      tl = hyp(tx, tz) || 1;
    const rn = ROADSEG.nearest(p[0], p[1], raised);
    if (!rn) continue;
    const w2 = DATA.R[rn.ri][2];
    if (rn.d > w2 / 2 + mw / 2) continue;
    const dl = hyp(rn.dx, rn.dz) || 1;
    if (Math.abs((tx * rn.dx + tz * rn.dz) / (tl * dl)) < 0.85) continue;
    const yr = ROADY[rn.ri] ? ROADY[rn.ri](sOnRoad(rn.ri, rn.i, rn.t), rn.x, rn.z) : NaN,
      dy = yr - heightAt(p[0], p[1]);
    if (dy > 0.1 && dy < 3) cand.add(rn.ri);
  }
  if (!cand.size) return null;
  const list = [...cand].map((rj) => [rj, DATA.R[rj]]);
  return (s, x, z) => {
    const g = heightAt(x, z);
    let y = g;
    for (const [rj, r2] of list) {
      const rn = ROADSEG.nearest(x, z, (r) => r === r2);
      if (!rn) continue;
      const w2 = r2[2],
        k = 1 - smooth(w2 / 2 - 0.5, w2 / 2 + mw / 2 + 2.5, rn.d);
      if (k <= 0) continue;
      const yr = ROADY[rj](sOnRoad(rj, rn.i, rn.t), rn.x, rn.z),
        dy = yr - g;
      if (!(dy > 0)) continue;
      y = Math.max(y, g + dy * k * (1 - smooth(2.2, 3.2, dy)));
    }
    return y;
  };
}
/* v1.1.4 (Jonay chose it: «hueco en la banda»): Mapillary's no-parking / no-stopping signs (DATA.MP, tools/mapillary.py)
   leave out the parking band's line ~6 m on each side of the sign, on its side of the street (driveways, corners), and
   no car is parked there. Returns the pieces [s0, s1, hide] of the road between a and b (hide: the sides, or null). */
const NOPARK = new Map();
function noParkSigns(ri) {
  let v = NOPARK.get(ri);
  if (v) return v;
  v = [];
  const L = DATA.MP && DATA.MP[ri];
  if (L) {
    const c = DATA.R[ri][4];
    for (const [x, z, sd] of L) {
      let best = null,
        acc0 = 0;
      for (let i = 0; i + 3 < c.length; i += 2) {
        const dx = c[i + 2] - c[i],
          dz = c[i + 3] - c[i + 1],
          l = hyp(dx, dz) || 1,
          t = clamp(((x - c[i]) * dx + (z - c[i + 1]) * dz) / (l * l), 0, 1),
          d = hyp(x - c[i] - dx * t, z - c[i + 1] - dz * t);
        if (!best || d < best.d) best = { d, s: acc0 + t * l };
        acc0 += l;
      }
      if (best) v.push([best.s, sd]);
    }
  }
  NOPARK.set(ri, v);
  return v;
}
function noParkAt(ri, s, side, r = 6) {
  for (const [s0, sd] of noParkSigns(ri)) if (sd === side && Math.abs(s - s0) < r) return true;
  return false;
}
function noParkRuns(ri, c, a, b) {
  const sg = noParkSigns(ri);
  if (!sg.length) return [[a, b, null]];
  const cuts = new Set([a, b]);
  for (const [s0] of sg) for (const e of [s0 - 6, s0 + 6]) if (e > a && e < b) cuts.add(e);
  const xs = [...cuts].sort((p, q) => p - q),
    out = [];
  for (let i = 0; i + 1 < xs.length; i++) {
    const m = (xs[i] + xs[i + 1]) / 2,
      hd = [1, -1].filter((sd) => noParkAt(ri, m, sd));
    const h = hd.length ? hd : null;
    const q = out[out.length - 1];
    if (q && String(q[2]) === String(h)) q[1] = xs[i + 1];
    else out.push([xs[i], xs[i + 1], h]);
  }
  return out;
}
/** the pieces [s0, s1, hf] of a road between a and b: hf = its lifted height where it rises beside a raised road, null elsewhere */
function mergeRuns(ri, c, a, b) {
  const m = MERGED.get(ri);
  if (!m) return [[a, b, null]];
  const out = [];
  const N = Math.max(2, Math.ceil((b - a) / 2));
  let cur = null,
    s0 = a;
  for (let k = 0; k <= N; k++) {
    const s = a + ((b - a) * k) / N,
      p = polyAt(c, s),
      up = m(s, p[0], p[1]) - heightAt(p[0], p[1]) > 0.03;
    if (cur === null) cur = up;
    else if (up !== cur) {
      const mid = s - (b - a) / N / 2;
      out.push([s0, mid, cur]);
      s0 = mid;
      cur = up;
    }
  }
  out.push([s0, b, cur]);
  return out.filter((r) => r[1] - r[0] > 0.05).map(([x0, x1, up]) => [x0, x1, up ? (q, x, z) => m(q + x0, x, z) : null]);
}
/** the lifted stretches of a merging slip road as road decks too (the cars drive on what is drawn) */
function mergeDecks(ri, c) {
  const m = MERGED.get(ri),
    L = polyLen(c);
  for (const [a, b, hf] of mergeRuns(ri, c, 0, L)) {
    if (!hf) continue;
    const pts = [];
    const a0 = Math.max(0, a - 2),
      b0 = Math.min(L, b + 2),
      n = Math.max(1, Math.ceil((b0 - a0) / 3));
    for (let k = 0; k <= n; k++) {
      const s = a0 + ((b0 - a0) * k) / n,
        p = polyAt(c, s);
      pts.push([p[0], p[1], m(s, p[0], p[1]) + 0.12]);
    }
    BRIDGE_DECKS.push({
      ri,
      type: 'path',
      pts,
      w: DATA.R[ri][2],
      road: true,
      bridge: true
    });
  }
}
function roadYFn(ri) {
  const rd = DATA.R[ri],
    c0 = rd[4];
  if (isCoromotoBridge(rd)) return (s, x, z) => heightAt(x, z);
  if (DEP.has(ri)) return depressedHF(ri);
  if (RAISE.has(ri) && !(rd[3] & 2)) {
    const sp = RAISE_SPAN.get(ri);
    return (s, x, z) => heightAt(x, z) + (s >= sp[0] && s <= sp[1] ? raiseOf(ri, s) : 0);
  }
  if (rd[3] & 2 && !AT_GRADE.has(ri) && !(rd[0] >= 13 && polyMinDist(c0, -347.5, 745.4) < 75)) {
    const hf0 = bridgeProfile(c0);
    return RAISE.has(ri) ? (s, x, z) => hf0(s, x, z) + raiseOf(ri, s) : hf0;
  }
  return (s, x, z) => heightAt(x, z);
}
// v0.99.6: the road over a short underpass (SHORT_UP) climbs on an embankment to leave 5.4 m of headroom: a plateau
// as wide as the underpass and ramps of ~3-5 % (it follows on into the next pieces of the same road: OSM cuts the
// motorway into pieces right by the junctions)
let SU_ENDS = null;
function liftOverShort(push) {
  if (!SHORT_UP.length) return;
  const { span } = liftOverShortPart1();
  // along road ri from s0 (distance d0 already covered): f(dist) up to reach; then into the straightest continuation
  const walk = (ri, s0, d0, dir, f, reach, from, hop) => {
    const c = DATA.R[ri][4],
      Lr = polyLen(c);
    const lo = dir < 0 ? Math.max(0, s0 - (reach - d0)) : s0,
      hi = dir > 0 ? Math.min(Lr, s0 + (reach - d0)) : s0;
    push(ri, (q) => (q < lo - 0.01 || q > hi + 0.01 ? 0 : f(d0 + Math.abs(q - s0))));
    span(ri, lo, hi);
    const left = reach - d0 - (dir < 0 ? s0 : Lr - s0);
    if (left <= 1 || hop >= 3) return;
    const n = c.length,
      atEnd = dir > 0,
      px = atEnd ? c[n - 2] : c[0],
      pz = atEnd ? c[n - 1] : c[1];
    let ox = atEnd ? c[n - 2] - c[n - 4] : c[0] - c[2],
      oz = atEnd ? c[n - 1] - c[n - 3] : c[1] - c[3];
    const ol = hyp(ox, oz) || 1;
    ox /= ol;
    oz /= ol;
    let best = -1,
      bd = Math.cos(0.5),
      bStart = true;
    for (const cj of SU_ENDS.get(K(px, pz)) || []) {
      if (cj === ri || cj === from) continue;
      const r2 = DATA.R[cj];
      if (r2[3] & 6 || DEP.has(cj) || r2[0] !== DATA.R[ri][0]) continue;
      const c2 = r2[4],
        m = c2.length;
      const st = c2[0] === px && c2[1] === pz;
      const dx = st ? c2[2] - c2[0] : c2[m - 4] - c2[m - 2],
        dz = st ? c2[3] - c2[1] : c2[m - 3] - c2[m - 1];
      const dot = (dx * ox + dz * oz) / (hyp(dx, dz) || 1);
      if (dot > bd) {
        bd = dot;
        best = cj;
        bStart = st;
      }
    }
    if (best < 0) return;
    const Lb = polyLen(DATA.R[best][4]);
    walk(best, bStart ? 0 : Lb, reach - left, bStart ? 1 : -1, f, reach, ri, hop + 1);
  };
  for (const u of SHORT_UP) {
    const w = DATA.R[u.ri][2];
    for (const X of crossingsOf(u.ri)) {
      const r2 = DATA.R[X.rj];
      if (r2[0] > 12 || r2[3] & 6 || DEP.has(X.rj) || X.cr < 0.3) continue;
      const lift = 6.4 - depthOf(u.ri, X.s);
      if (lift < 0.3) continue;
      const P = w / 2 / X.cr + 3,
        Rr = clamp(lift * 30, 40, 110),
        f = (dd) => lift * smooth(0, 1, (P + Rr - dd) / Rr);
      walk(X.rj, X.so, 0, 1, f, P + Rr, -1, 0);
      walk(X.rj, X.so, 0, -1, f, P + Rr, -1, 0);
    }
  }
}
/** (v1.1.7, code quality) part of liftOverShort */
function liftOverShortPart1() {
  if (!SU_ENDS) {
    SU_ENDS = new Map();
    DATA.R.forEach((rd, ri) => {
      if (rd[0] > 12) return;
      const c = rd[4];
      for (const k of [K(c[0], c[1]), K(c[c.length - 2], c[c.length - 1])]) {
        let a = SU_ENDS.get(k);
        if (!a) SU_ENDS.set(k, (a = []));
        a.push(ri);
      }
    });
  }
  const span = (ri, lo, hi) => {
    const Lr = polyLen(DATA.R[ri][4]);
    let a = RAISE_SPAN.get(ri) || [Lr, 0];
    RAISE_SPAN.set(ri, [Math.min(a[0], Math.max(0, lo)), Math.max(a[1], Math.min(Lr, hi))]);
  };
  return { span };
}
// iterate: a bridge whose road below got lifted (it is the approach ramp of another bridge) must go higher still
function computeRaises() {
  let nb = 0;
  for (let it = 0; it < 5; it++) {
    RAISE.clear();
    RAISE_SPAN.clear();
    AT_GRADE.clear();
    BRIDGE_H.clear();
    RAISE_TAPER.clear();
    nb = computeRaisesOnce();
    let changed = 0;
    DATA.R.forEach((rd, ri) => {
      if (!(rd[3] & 2) || DEP.has(ri) || AT_GRADE.has(ri) || isCoromotoBridge(rd)) return;
      const yB = roadYFn(ri);
      for (const X of crossingsOf(ri)) {
        const r2 = DATA.R[X.rj];
        if (r2[3] & 2 || DEP.has(X.rj)) continue;
        if (!RAISE.has(X.rj)) continue;
        if (r2[0] > 12 && rd[0] <= 12) continue;
        const clr = r2[0] > 12 ? 3.2 : 5.4;
        const gap = yB(X.s, X.x, X.z) - roadYFn(X.rj)(X.so, X.x, X.z);
        if (gap < clr - 0.2) {
          const want = (BRIDGE_H.get(ri) || 0) + (clr - gap) + 0.2;
          if (want > (EXTRA_NEED.get(ri) || 0) + 0.1) {
            EXTRA_NEED.set(ri, Math.min(14, want));
            changed++;
          }
        }
      }
    });
    if (!changed) break;
    console.log('raise pass', it, 'bumped', changed);
  }
  console.log('raised overpasses', nb);
}
const depthOf = (ri, s) => {
  const a = DEP.get(ri);
  if (!a) return 0;
  let d = 0;
  for (const f of a) d = Math.max(d, f(s));
  return Math.max(0, d - 0.5) * 1.12;
}; // the first 0.5 m of every ramp is flattened: shallow ends stay exactly at grade (no sinking under junctions)
function depressedHF(ri) {
  const rd = DATA.R[ri],
    c = rd[4],
    L = polyLen(c),
    tun = !!(rd[3] & 4);
  const g0 = heightAt(c[0], c[1]),
    g1 = heightAt(c[c.length - 2], c[c.length - 1]);
  return (s, x, z) => (tun ? Math.min(lerp(g0, g1, clamp(s / L, 0, 1)), heightAt(x, z)) : heightAt(x, z)) - depthOf(ri, s);
}
// twin tubes: when the other carriageway of a dual road runs right beside this one, don't build the wall between them
let TUN_RI = -1,
  DEP_SEGS = null,
  DEP_YF = null;
// v1.4.90 (Jonay, Autopista del Norte junto al Coromoto, X −795, Y 208: «un hueco redondo hundido con muro de piedra… un
// muro en mitad de la autopista»; foto_camara.py): where two sunk roads run side by side at about the same level a few
// metres apart (a slip road leaving the motorway, the gore between them), each one had its own cutting with walls, and
// the strip between them stayed at ground level: an island with a stone wall round it in the middle of the motorway,
// and seen from above a pit. Now that strip, up to 10 m wide, goes down with them: a floor at their level, the ground
// cut away over it and no walls between them (twinWall)
const GORE = { strips: null, grid: new Map(), n: 0, on: false }; // (on: not yet, until it is checked in the game)
function goreStrips() {
  if (GORE.strips) return GORE.strips;
  GORE.strips = [];
  const segs = [],
    yf = new Map(),
    Y = (ri, s, x, z) => {
      let f = yf.get(ri);
      if (!f) yf.set(ri, (f = roadYFn(ri)));
      return f(s, x, z);
    };
  for (const ri of DEP.keys()) {
    const rd = DATA.R[ri];
    if (rd[3] & 4 || rd[0] > 12) continue; // (open cuttings of roads; tunnels are covered)
    const c = rd[4];
    let s0 = 0;
    for (let i = 0; i + 3 < c.length; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      if (L > 0.05) segs.push({ ax: c[i], az: c[i + 1], ux: (c[i + 2] - c[i]) / L, uz: (c[i + 3] - c[i + 1]) / L, L, hw: rd[2] / 2, ri, s0 });
      s0 += L;
    }
  }
  const CS = 40,
    G = new Map();
  segs.forEach((g, k) => {
    for (let a = Math.floor((Math.min(g.ax, g.ax + g.ux * g.L) - 20) / CS); a <= Math.floor((Math.max(g.ax, g.ax + g.ux * g.L) + 20) / CS); a++)
      for (let b = Math.floor((Math.min(g.az, g.az + g.uz * g.L) - 20) / CS); b <= Math.floor((Math.max(g.az, g.az + g.uz * g.L) + 20) / CS); b++) {
        const kk = a * 100003 + b;
        let l = G.get(kk);
        if (!l) G.set(kk, (l = []));
        l.push(k);
      }
  });
  for (const A of segs) {
    let strip = null;
    for (let t = 0; t <= A.L; t += 2) {
      const x = A.ax + A.ux * t,
        z = A.az + A.uz * t,
        yA = Y(A.ri, A.s0 + t, x, z);
      let best = null;
      for (const k of G.get(Math.floor(x / CS) * 100003 + Math.floor(z / CS)) || []) {
        const B = segs[k];
        if (B.ri <= A.ri || Math.abs(A.ux * B.ux + A.uz * B.uz) < 0.77) continue; // (each pair once, nearly parallel)
        const u = clamp((x - B.ax) * B.ux + (z - B.az) * B.uz, 0, B.L),
          bx = B.ax + B.ux * u,
          bz = B.az + B.uz * u,
          d = hyp(x - bx, z - bz),
          gap = d - A.hw - B.hw;
        if (gap < 0.4 || gap > 10 || (best && d >= best.d)) continue;
        const yB = Y(B.ri, B.s0 + u, bx, bz);
        if (Math.abs(yA - yB) > 0.8 || yA > heightAt(x, z) - 1) continue; // (at about the same level, and really sunk)
        best = { d, bx, bz, hwB: B.hw, yB };
      }
      if (!best) {
        if (strip && strip.length >= 3) GORE.strips.push(strip);
        strip = null;
        continue;
      }
      const nx = (best.bx - x) / best.d,
        nz = (best.bz - z) / best.d;
      (strip = strip || []).push([x + nx * A.hw, z + nz * A.hw, yA, best.bx - nx * best.hwB, best.bz - nz * best.hwB, best.yB]);
    }
    if (strip && strip.length >= 3) GORE.strips.push(strip);
  }
  // the edges, for twinWall (a 4 m grid of the points along both edges)
  for (const st of GORE.strips)
    for (const q of st)
      for (const [x, z] of [
        [q[0], q[1]],
        [q[3], q[4]]
      ]) {
        const k = Math.floor(x / 4) * 100003 + Math.floor(z / 4);
        let l = GORE.grid.get(k);
        if (!l) GORE.grid.set(k, (l = []));
        l.push(x, z);
      }
  GORE.n = GORE.strips.length;
  return GORE.strips;
}
/** whether (x, z) is on the edge of a road along a gore strip (its wall is not built) */
function onGoreEdge(x, z) {
  if (!GORE.on) return false;
  goreStrips();
  for (let a = -1; a <= 1; a++)
    for (let b = -1; b <= 1; b++) {
      const l = GORE.grid.get((Math.floor(x / 4) + a) * 100003 + Math.floor(z / 4) + b);
      if (l) for (let i = 0; i < l.length; i += 2) if (hyp(l[i] - x, l[i + 1] - z) < 1.6) return true;
    }
  return false;
}
/** the gore strips: a floor at the roads' level and the ground cut away over them (called once the cuttings are built) */
function buildGores() {
  if (!GORE.on) return;
  const strips = goreStrips();
  if (!strips.length) return;
  const P = [],
    UV = [];
  const v = (x, y, z) => {
    P.push(x, y - 0.03, z);
    UV.push(x / 6, z / 6);
  };
  let gid = 9800;
  for (const st of strips) {
    for (let i = 0; i + 1 < st.length; i++) {
      const a = st[i],
        b = st[i + 1];
      v(a[0], a[2], a[1]);
      v(a[3], a[5], a[4]);
      v(b[3], b[5], b[4]);
      v(a[0], a[2], a[1]);
      v(b[3], b[5], b[4]);
      v(b[0], b[2], b[1]);
      const mx0 = (a[0] + a[3]) / 2,
        mz0 = (a[1] + a[4]) / 2,
        mx1 = (b[0] + b[3]) / 2,
        mz1 = (b[1] + b[4]) / 2,
        r = hyp(a[3] - a[0], a[4] - a[1]) / 2 + 0.5;
      TCUTS.push([mx0, mz0, mx1, mz1, r, gid]);
    }
    gid++;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: MAT.asphalt.map, roughness: 0.92, side: THREE.DoubleSide }));
  m.receiveShadow = true;
  m.name = 'arcenes';
  scene.add(m);
  window.__gores = { tiras: strips.length, puntos: strips.reduce((s, q) => s + q.length, 0) }; // (tests)
}
function twinWall(x, z, y0, y1) {
  if (TUN_RI < 0) return false;
  if (onGoreEdge(x, z)) return true; // (v1.4.90: the inner side of a gore strip)
  if (!DEP_SEGS) {
    DEP_SEGS = [];
    DEP_YF = new Map();
    for (const ri of DEP.keys()) {
      const c = DATA.R[ri][4],
        w = DATA.R[ri][2];
      let s0 = 0;
      for (let i = 0; i < c.length - 2; i += 2) {
        const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
        DEP_SEGS.push([c[i], c[i + 1], c[i + 2], c[i + 3], w / 2, ri, s0]);
        s0 += L;
      }
    }
  }
  // only between twin tubes/cuttings at about the same level: a sunk road beside at another depth (or still at grade)
  // needs the wall, otherwise you saw out through the side of the tunnel (Camino el Vallado)
  const yAt = (g, t, L) => {
    let f = DEP_YF.get(g[5]);
    if (!f) DEP_YF.set(g[5], (f = roadYFn(g[5])));
    return f(g[6] + t * L, x, z);
  };
  let own = null,
    od = 1e9;
  for (const g of DEP_SEGS) {
    if (g[5] !== TUN_RI) continue;
    const dx = g[2] - g[0],
      dz = g[3] - g[1],
      L2 = dx * dx + dz * dz || 1;
    const t = clamp(((x - g[0]) * dx + (z - g[1]) * dz) / L2, 0, 1);
    const dd = hyp(x - g[0] - dx * t, z - g[1] - dz * t);
    if (dd < od) {
      od = dd;
      own = [g, t, Math.sqrt(L2)];
    }
  }
  const yOwn = own ? yAt(own[0], own[1], own[2]) : y0;
  for (const g of DEP_SEGS) {
    if (g[5] === TUN_RI) continue;
    if (Math.abs(x - g[0]) > 60 && Math.abs(x - g[2]) > 60) continue;
    const dx = g[2] - g[0],
      dz = g[3] - g[1],
      L2 = dx * dx + dz * dz || 1;
    const t = clamp(((x - g[0]) * dx + (z - g[1]) * dz) / L2, 0, 1);
    if (hyp(x - g[0] - dx * t, z - g[1] - dz * t) < g[4] + (corrTwins(TUN_RI, g[5]) ? 1.6 + corrCutExtra(g[5]) * 2 : 0.6)) {
      if (Math.abs(yAt(g, t, Math.sqrt(L2)) - yOwn) < 1.6) return true;
    }
  }
  return false;
}
// v0.72 (Jonay, Av. Trinidad): the tram goes down into a cutting after Calle Pedro Zerolo, under the Padre Anchieta
// junction and comes up again before the Padre Anchieta stop (s = metres along DATA.T). Open cutting with railings;
// a covered box only where a street crosses over it. Grades ≤ 8 %.
const TRAM_TRENCH = { s0: 455, s1: 540, s2: 670, s3: 752, D: 6.4 };
let TRAM_TP = null; // points of the cutting (every 3 m) for tramTrenchAt
// v0.76 (Jonay, Campus Central): the pieces of a footpath that are not over the tram cutting (OSM crossings over the
// tracks were drawn at street level, floating over the cutting like a slab of pavement)
let TRAM_BB = null;
function offTramCut(c) {
  if (!TRAM_BB) {
    tramTrenchAt(0, 0, 0);
    TRAM_BB = [1e9, 1e9, -1e9, -1e9];
    for (let i = 0; i < TRAM_TP.length; i += 2) {
      TRAM_BB[0] = Math.min(TRAM_BB[0], TRAM_TP[i] - 6);
      TRAM_BB[1] = Math.min(TRAM_BB[1], TRAM_TP[i + 1] - 6);
      TRAM_BB[2] = Math.max(TRAM_BB[2], TRAM_TP[i] + 6);
      TRAM_BB[3] = Math.max(TRAM_BB[3], TRAM_TP[i + 1] + 6);
    }
  }
  let hit = false;
  for (let i = 0; i < c.length && !hit; i += 2) hit = c[i] > TRAM_BB[0] && c[i] < TRAM_BB[2] && c[i + 1] > TRAM_BB[1] && c[i + 1] < TRAM_BB[3];
  if (!hit) return [c];
  const L = polyLen(c);
  if (L < 0.5) return [c];
  const out = [];
  let a = null;
  for (let s = 0; s <= L + 0.01; s += 1) {
    const q = Math.min(s, L),
      p = subPoly(c, q, q + 0.01),
      x = p[0],
      z = p[1];
    const bad = TRAM_TRENCH.D > 0 && tramTrenchAt(x, z, 4.4) && tramDepthAt(x, z) > 0.5;
    if (!bad && a === null) a = q;
    if ((bad || q >= L) && a !== null) {
      const b = bad ? Math.max(a, q - 1) : L;
      if (b - a > 0.5) out.push(subPoly(c, a, b));
      a = null;
    }
  }
  return out.length === 1 && out[0].length === c.length ? [c] : out;
}
function tramDepthAt(x, z) {
  const c = DATA.T;
  let best = 1e9,
    bs = 0,
    acc = 0;
  for (let i = 0; i + 3 < c.length; i += 2) {
    const ax = c[i],
      az = c[i + 1],
      dx = c[i + 2] - ax,
      dz = c[i + 3] - az,
      L2 = dx * dx + dz * dz || 1,
      L = Math.sqrt(L2);
    const t = clamp(((x - ax) * dx + (z - az) * dz) / L2, 0, 1);
    const d = hyp(x - ax - dx * t, z - az - dz * t);
    if (d < best) {
      best = d;
      bs = acc + t * L;
    }
    acc += L;
  }
  return tramDepth(bs);
}
function tramTrenchAt(x, z, r) {
  if (!TRAM_TP) {
    TRAM_TP = [];
    const c = DATA.T;
    if (c.length > 3) {
      const sub = subPoly(c, TRAM_TRENCH.s0, TRAM_TRENCH.s3);
      for (let i = 0; i + 3 < sub.length; i += 2) {
        const L = hyp(sub[i + 2] - sub[i], sub[i + 3] - sub[i + 1]);
        for (let u = 0; u < L; u += 3) TRAM_TP.push(sub[i] + ((sub[i + 2] - sub[i]) * u) / L, sub[i + 1] + ((sub[i + 3] - sub[i + 1]) * u) / L);
      }
    }
  }
  for (let i = 0; i < TRAM_TP.length; i += 2)
    if (Math.abs(TRAM_TP[i] - x) < r && Math.abs(TRAM_TP[i + 1] - z) < r && hyp(TRAM_TP[i] - x, TRAM_TP[i + 1] - z) < r) return true;
  return false;
}
function tramDepth(s) {
  const T = TRAM_TRENCH;
  if (s <= T.s0 || s >= T.s3) return 0;
  const k = s < T.s1 ? (s - T.s0) / (T.s1 - T.s0) : s > T.s2 ? (T.s3 - s) / (T.s3 - T.s2) : 1;
  return T.D * k * k * (3 - 2 * k);
}
// a street crossing over the cutting here (one running alongside it, like the Avenida itself, does not count)
function tramUnderRoad(x, z, ux, uz) {
  const rd = ROADSEG.nearest(x, z, (r) => r[0] <= 12 && !(r[3] & 6));
  if (!rd || rd.d > DATA.R[rd.ri][2] / 2 + 3.5) return false;
  const L = hyp(rd.dx, rd.dz) || 1;
  return Math.abs((rd.dx * ux + rd.dz * uz) / L) < 0.75;
}
function tunnelRoad(c, w, cls, tile, hf, opt = {}) {
  /* v1.1.4 (Jonay, San Honorato X −988, Y 114: «se siguen metiendo carreteras unas debajo de otras… las líneas en zigzag»):
     the lines of a sunk road also stop where it runs inside another carriageway at its own level (the mouths of the cutting) */
  const { T, L2, W, hw, H, pts } = tunnelRoadPart1(cls, c, w, tile, hf, opt);
  const dep = (p) => heightAt(p[0], p[1]) - p[2];
  const covered = opt.coveredAt || ((p) => !opt.openAt?.(p) && dep(p) > Math.max(opt.cover || 3.4, H + 0.35));
  /* the roof must stay under the ground (it used to stick out as a white slab across the road) */ const wc = opt.wc || [0.66, 0.64, 0.6];
  const Pt = (p, sg, y, e = hw) => [p[0] - p[4] * e * sg, p[2] + y, p[1] + p[3] * e * sg];
  // v1.2.0 (tramos, corrBuildTramos): in the corridor zones the tube starts where both ends are covered, and its portal
  // stands right there, where the open cutting of the tramo stops (the cutting used to end up to 4 m short of the
  // portal, and the strip of ground left over the road showed dark from below: «se ve azul»)
  const tubeSeg = (i) => (opt.tramo ? covered(pts[i]) && covered(pts[i + 1]) : covered(pts[i]) || covered(pts[i + 1]));
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i],
      b = pts[i + 1];
    if (tubeSeg(i)) {
      for (const sg of [1, -1])
        if (
          !twinWall((Pt(a, sg, 0)[0] + Pt(b, sg, 0)[0]) / 2, (Pt(a, sg, 0)[2] + Pt(b, sg, 0)[2]) / 2, Math.min(a[2], b[2]), Math.max(a[2], b[2]) + H)
        )
          T.quad(Pt(a, sg, 0), Pt(b, sg, 0), Pt(b, sg, H), Pt(a, sg, H), [0, 0], [1, 0], [1, 1], [0, 1], null, undefined, [a[4] * sg, 0, -a[3] * sg]);
      const roofOk =
        !inOtherRoad((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 + H - 4.4, (a[2] + b[2]) / 2 + H + 0.3, TUN_RI, -hw + 0.2) || !TUN_RI;
      if (roofOk) T.quad(Pt(a, 1, H), Pt(b, 1, H), Pt(b, -1, H), Pt(a, -1, H), [0, 0], [1, 0], [1, 1], [0, 1], null, undefined, [0, -1, 0]);
      // v1.2.0 (Jonay, boca sur de San Honorato: «se ve azul»): the hole of the cutting reaches a little over the tube at
      // the mouth, and the roof only faced down: from above you saw through it to the sea; now it has a top too
      if (roofOk && opt.tramo)
        W.quad(
          Pt(a, 1, H + 0.05),
          Pt(b, 1, H + 0.05),
          Pt(b, -1, H + 0.05),
          Pt(a, -1, H + 0.05),
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          wc,
          undefined,
          [0, 1, 0]
        );
      // lid slab so the tube reads from outside where the ground dips
      for (const sg of [1, -1])
        if (
          !twinWall(
            (Pt(a, sg, 0)[0] + Pt(b, sg, 0)[0]) / 2,
            (Pt(a, sg, 0)[2] + Pt(b, sg, 0)[2]) / 2,
            Math.min(a[2], b[2]) + H,
            Math.max(a[2], b[2]) + H + 1.2
          ) &&
          !inOtherRoad(
            (Pt(a, sg, 0, hw + 0.4)[0] + Pt(b, sg, 0, hw + 0.4)[0]) / 2,
            (Pt(a, sg, 0, hw + 0.4)[2] + Pt(b, sg, 0, hw + 0.4)[2]) / 2,
            Math.min(a[2], b[2]) + H - 1.5,
            Math.max(a[2], b[2]) + H + 2.0,
            TUN_RI,
            0.2,
            true
          )
        )
          W.quad(
            Pt(a, sg, H),
            Pt(b, sg, H),
            Pt(b, sg, H + 1.2, hw + 0.8),
            Pt(a, sg, H + 1.2, hw + 0.8),
            [0, 0],
            [0, 0],
            [0, 0],
            [0, 0],
            wc,
            undefined,
            [-a[4] * sg, 0.3, a[3] * sg]
          );
      if (i % 3 === 0)
        L2.quad(
          Pt(a, 1, H - 0.05, 0.4),
          Pt(a, -1, H - 0.05, 0.4),
          Pt(b, -1, H - 0.05, 0.4),
          Pt(b, 1, H - 0.05, 0.4),
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          null,
          undefined,
          [0, -1, 0]
        );
      const hp = opt.tramo
        ? i === 0 || !tubeSeg(i - 1)
          ? a
          : i + 2 >= pts.length || !tubeSeg(i + 1)
            ? b
            : null
        : covered(b) !== covered(a)
          ? covered(a)
            ? a
            : b
          : null;
      if (hp) {
        const p = hp;
        const P = acc(p[0], p[1], 'trim');
        const col = [0.58, 0.56, 0.53];
        const top = Math.max(H + 1.6, dep(p) + 0.6);
        const fr = (s0, s1, y0, y1) => {
          for (const d of [-0.25, 0.25])
            P.quad(
              [p[0] - p[4] * hw * s0 + p[3] * d, p[2] + y0, p[1] + p[3] * hw * s0 + p[4] * d],
              [p[0] - p[4] * hw * s1 + p[3] * d, p[2] + y0, p[1] + p[3] * hw * s1 + p[4] * d],
              [p[0] - p[4] * hw * s1 + p[3] * d, p[2] + y1, p[1] + p[3] * hw * s1 + p[4] * d],
              [p[0] - p[4] * hw * s0 + p[3] * d, p[2] + y1, p[1] + p[3] * hw * s0 + p[4] * d],
              [0, 0],
              [0, 0],
              [0, 0],
              [0, 0],
              col,
              undefined,
              [p[3] * Math.sign(d), 0, p[4] * Math.sign(d)]
            );
        };
        // portal: header and side piers only as wide as the tube itself (+0.7 m); skipped where a twin carriageway runs alongside
        const ex = (hw + 0.7) / hw;
        const side = (sg) =>
          !twinWall(p[0] - p[4] * hw * ex * sg, p[1] + p[3] * hw * ex * sg, p[2], p[2] + top) &&
          !twinWall(p[0] - p[4] * (hw + 0.3) * sg, p[1] + p[3] * (hw + 0.3) * sg, p[2], p[2] + top);
        const sL = side(1),
          sR = side(-1);
        const htop = Math.min(top, dep(p) - 0.12);
        if (htop > H + 0.15) fr(sL ? ex : 1.0, sR ? -ex : -1.0, H, htop);
        /* never sticks out of the ground (roads may run over the portal) */ const pt = Math.min(H, dep(p) - 0.12);
        if (sL && pt > 0.5) fr(ex, 1.0, -0.3, pt);
        if (sR && pt > 0.5) fr(-1.0, -ex, -0.3, pt);
      }
    } else if (!opt.tramo && (dep(a) > 0.3 || dep(b) > 0.3)) {
      // open cutting: retaining walls up to the ground, with a small parapet, and a hole in the terrain above
      for (const sg of [1, -1]) {
        if (
          twinWall(
            (Pt(a, sg, 0)[0] + Pt(b, sg, 0)[0]) / 2,
            (Pt(a, sg, 0)[2] + Pt(b, sg, 0)[2]) / 2,
            Math.min(a[2], b[2]) - 0.3,
            Math.max(heightAt(Pt(a, sg, 0)[0], Pt(a, sg, 0)[2]), heightAt(Pt(b, sg, 0)[0], Pt(b, sg, 0)[2])) + 0.9
          )
        )
          continue;
        const pa = Pt(a, sg, 0),
          pb = Pt(b, sg, 0),
          mx = (pa[0] + pb[0]) / 2,
          mz = (pa[2] + pb[2]) / 2,
          gm = heightAt(mx, mz);
        /* a street at ground level runs along the edge of the cutting: the wall stops just under the ground (no parapet standing in its carriageway) */
        const flush =
          inOtherRoad(mx, mz, gm - 0.8, gm + 0.8, TUN_RI, 0.2, true) ||
          inOtherRoad(pa[0], pa[2], gm - 0.8, gm + 0.8, TUN_RI, 0.2, true) ||
          inOtherRoad(pb[0], pb[2], gm - 0.8, gm + 0.8, TUN_RI, 0.2, true);
        const cap = flush ? -0.05 : 0.9;
        const ga = heightAt(pa[0], pa[2]) - a[2] + cap,
          gb = heightAt(pb[0], pb[2]) - b[2] + cap;
        W.quad(
          Pt(a, sg, -0.3),
          Pt(b, sg, -0.3),
          Pt(b, sg, Math.max(flush ? 0.3 : 0.9, gb)),
          Pt(a, sg, Math.max(flush ? 0.3 : 0.9, ga)),
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          wc,
          undefined,
          [a[4] * sg, 0, -a[3] * sg]
        );
        W.quad(
          Pt(b, sg, -0.3, hw + 0.3),
          Pt(a, sg, -0.3, hw + 0.3),
          Pt(a, sg, Math.max(flush ? 0.3 : 0.9, ga), hw + 0.3),
          Pt(b, sg, Math.max(flush ? 0.3 : 0.9, gb), hw + 0.3),
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          wc,
          undefined,
          [-a[4] * sg, 0, a[3] * sg]
        );
        W.quad(
          Pt(a, sg, Math.max(flush ? 0.3 : 0.9, ga)),
          Pt(b, sg, Math.max(flush ? 0.3 : 0.9, gb)),
          Pt(b, sg, Math.max(flush ? 0.3 : 0.9, gb), hw + 0.3),
          Pt(a, sg, Math.max(flush ? 0.3 : 0.9, ga), hw + 0.3),
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          wc,
          undefined,
          [0, 1, 0]
        );
      }
      const lc = TCUTS[TCUTS.length - 1];
      const gid = TUNNEL_DECKS.length;
      const gt = Math.max(heightAt(a[0], a[1]), heightAt(b[0], b[1])) + 1.2; // v1.0.8: floor at both ends and the ground on top, for the streets drawn over the cutting (cutAware)
      if (
        lc &&
        lc[5] === gid &&
        lc[2] === a[0] &&
        lc[3] === a[1] &&
        Math.abs((lc[2] - lc[0]) * a[4] - (lc[3] - lc[1]) * a[3]) < 0.02 * hyp(lc[2] - lc[0], lc[3] - lc[1]) + 1e-6 &&
        (lc[6] === undefined) === !opt.cutStreets &&
        (lc[7] === undefined || Math.abs(lc[7] - a[2]) < 0.4)
      ) {
        lc[2] = b[0];
        lc[3] = b[1];
        if (lc[7] !== undefined) {
          lc[7] = b[2];
          lc[8] = Math.max(lc[8], gt);
        }
      } else TCUTS.push(opt.cutStreets ? [a[0], a[1], b[0], b[1], hw + 0.15, gid, a[2], b[2], gt] : [a[0], a[1], b[0], b[1], hw + 0.15, gid]); // (cutStreets: the car-park ramps; the other cuttings that a road crosses need a deck instead: sonda_rampas)
    }
  }
  TUNNEL_DECKS.push({
    ri: TUN_RI,
    type: 'path',
    pts: pts.map((p) => [p[0], p[1], p[2] + 0.12]),
    w: w + 1.0,
    road: true,
    tunnel: true,
    hw: w / 2 + 0.3,
    tram: cls === 'tram',
    ceil: opt.H ? opt.H - 0.3 : undefined
  });
}
/** (v1.1.7, code quality) part of tunnelRoad: covered stretch -> tube with walls, ceiling and lights; open stretch -> cutting with retaining walls */
function tunnelRoadPart1(cls, c, w, tile, hf, opt) {
  const shoulder = opt.openAt ? 1.2 + corrCutExtra(TUN_RI) : 0;
  if (isLines(cls) && TUN_RI >= 0) {
    for (const [a, b, ln] of lineRuns(TUN_RI, c)) {
      const pc = subPoly(c, a, b);
      if (pc.length >= 4)
        ribbon(
          pc,
          w,
          ln ? cls : 'asphalt',
          ln ? YOFF[cls] : YOFF.asphalt,
          ln ? tile : 8,
          ln ? 1 : w / 8,
          (q, x, z) => hf(q + a, x, z),
          true,
          shoulder
        );
    }
  } else ribbon(c, w, cls, YOFF[cls], tile, isLines(cls) ? 1 : w / 8, hf, true, shoulder);
  // v1.2.0 (Jonay, San Honorato: «¿eso azul a los lados qué es?»): the strip between the carriageway and the walls had no
  // floor, and through the hole in the terrain the sea far below showed: a plain asphalt floor all across the cutting
  // An open motorway cutting already has shoulders welded to its road edges.
  if (!opt.tramo && !shoulder) {
    const fw = w + 2 * ((opt.H ? 0.6 : 1.0) + (TUN_RI >= 0 && !opt.H ? corrCutExtra(TUN_RI) : 0)) + 0.4;
    ribbon(c, fw, 'asphalt', YOFF.asphalt - 0.03, 8, fw / 8, hf, true);
  }
  // covered stretch -> tube with walls, ceiling and lights; open stretch -> cutting with retaining walls
  const T = acc(c[0], c[1], 'tunnel');
  const L2 = acc(c[0], c[1], 'tunnelLight');
  const W = acc(c[0], c[1], 'trim');
  const hw = w / 2 + (opt.H ? 0.6 : 1.0) + (TUN_RI >= 0 && !opt.H ? corrCutExtra(TUN_RI) : 0) + (opt.tramo ? corrSide(TUN_RI) : 0),
    H = opt.H || 6.0; // roomier tubes and mouths (v1.2.0: the two halves of a dual road share one cutting, 04c_corredores.js)
  const pts = [];
  let dist = 0;
  for (let i = 0; i < c.length - 2; i += 2) {
    const x1 = c[i],
      z1 = c[i + 1],
      x2 = c[i + 2],
      z2 = c[i + 3],
      Ls = hyp(x2 - x1, z2 - z1) || 1;
    const n = Math.max(1, Math.ceil(Ls / 4));
    for (let k = 0; k < n; k++) {
      const x = x1 + ((x2 - x1) * k) / n,
        z = z1 + ((z2 - z1) * k) / n;
      pts.push([x, z, hf(dist + (Ls * k) / n, x, z), (x2 - x1) / Ls, (z2 - z1) / Ls, dist + (Ls * k) / n]);
    }
    dist += Ls;
  }
  pts.push([c[c.length - 2], c[c.length - 1], hf(dist, c[c.length - 2], c[c.length - 1]), pts[pts.length - 1][3], pts[pts.length - 1][4], dist]);
  return { T, L2, W, hw, H, pts };
}
const underground = (x, z, y) => y < heightAt(x, z) - 1.6; // deep in a tunnel/cutting: surface obstacles don't apply
// open cutting edge for things on the surface: returns push-out vector or null
function trenchPush(x, z, rad, y = null) {
  if (y !== null && y > heightAt(x, z) + 1.2) return null; // v0.99.6 (agent: «atascos» on the TF-5 over the short underpasses): on an embankment or deck above the cutting
  if (ROADS_INDEXED && onSurfaceRoad(x, z)) return null; // on a street at grade (twin roads: one at grade beside the other's cutting): the street covers the ground, nothing to fall into
  for (const c of TCUTS) {
    const dx = c[2] - c[0],
      dz = c[3] - c[1],
      L2 = dx * dx + dz * dz || 1;
    const tr = ((x - c[0]) * dx + (z - c[1]) * dz) / L2;
    if (tr < -0.02 || tr > 1.02) continue;
    const t = clamp(tr, 0, 1);
    /* only sideways: end-on is the way in along the road (the car used to bounce off the mouth of its own trench) */ const px = c[0] + dx * t,
      pz = c[1] + dz * t;
    const d = hyp(x - px, z - pz);
    const lim = c[4] + rad;
    if (d < lim && d > 0.05) {
      const g = heightAt(px, pz),
        l = lowAt(px, pz, g - 1.5);
      if (!l || g - l.y < 0.8) continue;
      const k = (lim - d) / d;
      return [(x - px) * k, (z - pz) * k, (x - px) / d, (z - pz) / d];
    }
  }
  return null;
}
const sameLevel = (y1, y2) => Math.abs(y1 - y2) < 2.6;
// ground below the terrain surface (tunnels/cuttings) for something currently at height py
let TCUTS_READY = false;
let DEP_ROWS = null;
function onSurfaceRoad(x, z, from = -1) {
  if (!DEP_ROWS) DEP_ROWS = new Set([...DEP.keys()].map((i) => DATA.R[i]));
  const rd = ROADSEG.nearest(x, z, (r) => !DEP_ROWS.has(r) && r[0] <= 12 && (!(r[3] & 6) || isCoromotoBridge(r)));
  if (!rd || RAISE.has(rd.ri) || rd.d >= DATA.R[rd.ri][2] / 2 + 0.3) return false;
  return !(from >= 0 && roadsMeet(from, rd.ri));
} // v0.78: the street the ramp starts from doesn't count (the car stayed on it and then dropped 1-2 m into the ramp)
function roadsMeet(a, b) {
  const ca = DATA.R[a][4],
    cb = DATA.R[b][4];
  const ends = (c) => [K(c[0], c[1]), K(c[c.length - 2], c[c.length - 1])];
  const va = new Set();
  for (let i = 0; i < ca.length; i += 2) va.add(K(ca[i], ca[i + 1]));
  const vb = new Set();
  for (let i = 0; i < cb.length; i += 2) vb.add(K(cb[i], cb[i + 1]));
  return ends(cb).some((k) => va.has(k)) || ends(ca).some((k) => vb.has(k));
}
function lowAt(x, z, py, acceptsRoad = null) {
  let best = null;
  for (const d of TUNNEL_DECKS) {
    if (acceptsRoad && !acceptsRoad(d.ri)) continue;
    if (!d.bb) {
      let a = 1e9,
        b = -1e9,
        c2 = 1e9,
        e = -1e9;
      for (const p of d.pts) {
        a = Math.min(a, p[0]);
        b = Math.max(b, p[0]);
        c2 = Math.min(c2, p[1]);
        e = Math.max(e, p[1]);
      }
      d.bb = [a - d.w, b + d.w, c2 - d.w, e + d.w];
    }
    if (x < d.bb[0] || x > d.bb[1] || z < d.bb[2] || z > d.bb[3]) continue;
    const p = d.pts;
    let i0 = 0,
      i1 = p.length - 1;
    if (d.tunnel) {
      let nd = 1e9;
      for (let i = 0; i < p.length - 1; i++) {
        const a = p[i],
          b = p[i + 1];
        const dx = b[0] - a[0],
          dz = b[1] - a[1],
          L2 = dx * dx + dz * dz || 1;
        const t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / L2, 0, 1);
        const dd = hyp(x - a[0] - dx * t, z - a[1] - dz * t);
        if (dd < nd - 0.01) {
          nd = dd;
          i0 = i;
        }
      }
      i1 = i0 + 1;
    } // road trenches: only the nearest segment (on curved steep ramps the ends of other segments gave other heights: car jumping)
    for (let i = i0; i < i1; i++) {
      const a = p[i],
        b = p[i + 1];
      const dx = b[0] - a[0],
        dz = b[1] - a[1],
        L2 = dx * dx + dz * dz || 1;
      let t = ((x - a[0]) * dx + (z - a[1]) * dz) / L2;
      if (!d.capped && ((t < -0.05 && i === 0) || (t > 1.05 && i === p.length - 2))) continue;
      t = clamp(t, 0, 1); // interior joints: round, so the outside of bends is covered
      const px = a[0] + dx * t,
        pz = a[1] + dz * t,
        dd = hyp(x - px, z - pz);
      if (dd > d.w / 2) continue;
      const y = lerp(a[2], b[2], t);
      const g = heightAt(x, z);
      if (y > g - 0.2 || py > y + 2.9 || py < y - 2.5) continue;
      if (g - y < 1.6 && !d.ceil && TCUTS_READY && !inCut(x, z, 0.3)) continue;
      // v0.78: from the street you only drop into a tunnel where its hole is (a service road over a tube near the HUC dropped
      // cars 2 m into it). v1.4.84 (Jonay, 2-dic, X −97, Y 74, junto a la rampa del aparcamiento de la Trinidad: «aquí el coche
      // se hunde»): from 0,25 m down, not 1 m: beside the mouth of a ramp, where it is still shallow, a car on the street took
      // the ramp's height and sank into the road
      if (!d.hall && TCUTS_READY && py > g - 0.4 && g - y > 0.25 && !inCut(x, z, 0.3)) continue;
      if (d.ceil && !d.hall && g - y > 0.25 && dd > d.hw - 0.1) continue; // v0.76 (Jonay): beside a car park ramp, under the pavement (the deck is wider than the hole): you sank to the waist and an invisible wall stopped you
      if (g - y < 1.0 && !d.ceil && ROADS_INDEXED && onSurfaceRoad(x, z, d.ri === undefined ? -1 : d.ri)) continue; // a street at ground level covers the shallow trench here: stand on it // shallow end with no hole in the terrain: walk/drive on the ground (no sinking)
      const k = Math.abs(py - y),
        kb = best ? Math.abs(py - best.y) : 1e9;
      if (!best || k < kb - 0.3 || (k < kb + 0.3 && dd < best.d))
        best = {
          y,
          px,
          pz,
          d: dd,
          hw: d.hw,
          covered: g - y > 6.3 || !!d.ceil,
          ceil: d.ceil,
          cap:
            d.capped && d.hall
              ? {
                  s: t * Math.sqrt(L2),
                  len: Math.sqrt(L2),
                  ux: dx / Math.sqrt(L2),
                  uz: dz / Math.sqrt(L2),
                  open0: i > 0,
                  open1: i < p.length - 2 /* v0.76: a chain of halls: only its two ends are walls */
                }
              : null
        };
    }
  }
  return best;
}
function onCarriagewayEarly(x, z, m = 1) {
  // v0.74: not only the nearest street (beside a narrow one, a wide motorway could still be under the point)
  const seen = new Set();
  for (let k = 0; k < 3; k++) {
    const rd = ROADSEG.nearest(x, z, (r) => r[0] <= 12 && !(r[3] & 2) && !seen.has(r));
    if (!rd || rd.d > 12) return false;
    if (rd.d < DATA.R[rd.ri][2] / 2 + m) return true;
    seen.add(DATA.R[rd.ri]);
  }
  return false;
}
// ---------- buildings
const PAL = {
  0: ['#e0b04e', '#a8513a', '#f3eee2', '#9fc4d6', '#a7c092', '#e7a47c', '#ecd276', '#d88d63', '#f1e7c8', '#b8cbd8', '#c56b4b', '#efe5d2'],
  1: ['#f2eee6', '#ece0c8', '#e6d8bd', '#dcdad2', '#f1e3c4', '#efd8c8', '#e4e8e6', '#f5f1e1', '#d9c8a8'],
  2: ['#e7dcc6', '#d8cdb8', '#c9b79c', '#e8e3d9', '#bfb2a0', '#d6b89a', '#ebe7de', '#b7a58f'],
  3: ['#c9cccd', '#e1e2de', '#b9c4cc', '#d3cfc6'],
  4: ['#f7f4ec', '#f1ede2'],
  6: ['#e8e6e0', '#d8d8d4', '#efe6d6', '#cfd6db']
};
// extra palettes per facade variant: historic core ~60% white/pale, 40% earthy (no neon)
PAL[0] = [
  '#f3efe6',
  '#f4f1e8',
  '#efe9dc',
  '#f6f2ea',
  '#ece4d2',
  '#e9dfc6',
  '#e2b25a',
  '#c9774e',
  '#d9a07a',
  '#b8c9a4',
  '#a9c3cf',
  '#e7c98a',
  '#f0e6d0',
  '#c96f4f',
  '#f2ede2'
];
PAL[1] = [
  '#f2eee6',
  '#ece0c8',
  '#e6d8bd',
  '#f1e3c4',
  '#efd8c8',
  '#f5f1e1',
  '#e2b25a',
  '#e8a283',
  '#c9774e',
  '#b9cfa5',
  '#a9c3cf',
  '#ecd276',
  '#c7b6cf',
  '#9fc6b5',
  '#f0c9a0',
  '#d98c6a'
];
PAL[2] = ['#e9dcc3', '#e8c9a8', '#d9b38c', '#f0e2c6', '#cfd6db', '#e7d08f', '#d79a7c', '#bfcfb2', '#f1ebe0'];
PAL[10] = ['#9b9a96', '#a8a49c', '#e9e2d3', '#d7c9ad', '#b0aca4']; // self-built: bare block or half painted
PAL[11] = ['#eee6d2', '#e7d8b8', '#f1e7c9', '#e9cdb1', '#e8b48f', '#e2c27a', '#d9c39d', '#efd9b9', '#c8d4c0', '#d6a58c']; // 70s blocks: cream, beige, salmon
PAL[12] = ['#e8e3d8', '#ece7dc'];
PAL[13] = ['#f1f1ee', '#d9d9d6', '#c9c6c0', '#e9e4da', '#b9a48a', '#c47e5c']; // 2000s: white, grey, terracotta
PAL[14] = ['#3f6fa3', '#8d9399', '#d7d9db', '#2f5d8a', '#b8bcc0', '#e9e9e6']; // cladding colours
PAL[15] = ['#e9e6de'];
PAL[7] = ['#efe3c4', '#f1e6cb', '#ead9b6']; // regionalist cream
PAL[8] = PAL[0];
PAL[9] = ['#f4f1e8', '#f3efe6', '#efe9dc', '#e9dfc6'];
const PALV = {
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  11: 11,
  12: 12,
  13: 13,
  14: 14,
  15: 15
};
// which facade variant a building gets (style + neighbourhood + randomness)
function chooseAtlas(style, r, name, cx, cz, lv, area) {
  const x = r();
  if (style === 0) return x < 0.42 ? 0 : x < 0.8 ? 8 : 9; // historic core houses
  if (style === 1) {
    const self = cz > 300 || cx < -700;
    return self ? (x < 0.4 ? 10 : x < 0.85 ? 1 : 8) : x < 0.25 ? 10 : x < 0.8 ? 1 : 8;
  } // houses (self-built on the outskirts)
  if (style === 2) {
    const newer = cz > 1700 || (cx > 900 && cz > 1000);
    if (newer) return x < 0.55 ? 13 : x < 0.8 ? 2 : 11;
    return x < 0.3 ? 2 : x < 0.68 ? 11 : x < 0.88 ? 12 : 13;
  } // apartment blocks
  if (style === 3) return x < 0.55 ? 3 : 14;
  if (style === 6) {
    if (name && /Colegio Mayor|Rector|Vicerrector|Vicerectorado|Teatro|Mercado/.test(name)) return 7;
    return x < 0.45 ? 4 : 15;
  }
  return ATLAS[style] ?? 1;
}
const hex3 = (h) => {
  const c = new THREE.Color(h);
  return [c.r, c.g, c.b];
};
const ATLAS = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 6, 6: 4 };
const CHURCHES = [];
let INTER_B = null;
// La Concepción tower: the OSM outline has the tower as a square block jutting out of the north flank. It is cut out
// of the church outline here (the tower is modelled apart). CONC_TOWER_HINT = approximate centre given by Jonay.
const CONC_TOWER_HINT = [-530, -342];
let CONC_TOWER_FIX = null; // FIX: [x, z] forces the centre if OSM is off
const CONC_CARVE = { ok: false };
function carveConcTower(pts) {
  const n = pts.length;
  let best = null,
    bd = 1e9;
  for (let i = 0; i < n; i++) {
    const a = pts[i],
      b = pts[(i + 1) % n],
      c = pts[(i + 2) % n];
    const l1 = hyp(b[0] - a[0], b[1] - a[1]),
      l2 = hyp(c[0] - b[0], c[1] - b[1]);
    if (l1 < 5 || l1 > 10 || l2 < 5 || l2 > 10) continue;
    if (Math.abs(((b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])) / (l1 * l2)) > 0.3) continue;
    const mx = (a[0] + c[0]) / 2,
      mz = (a[1] + c[1]) / 2,
      d = hyp(mx - CONC_TOWER_HINT[0], mz - CONC_TOWER_HINT[1]);
    if (d < 9 && d < bd) {
      bd = d;
      best = { i, a, b, c, mx, mz, l1, l2 };
    }
  }
  if (!best) {
    console.warn('Concepción: tower block not found in OSM outline');
    return pts;
  }
  const { i, a, b, c } = best;
  const e = [a[0] + c[0] - b[0], a[1] + c[1] - b[1]];
  const out = [];
  for (let k = 0; k < n; k++) {
    if (k === (i + 1) % n) {
      out.push(e);
      continue;
    }
    if (k === (i + 2) % n) continue;
    out.push(pts[k]);
  }
  const fx = CONC_TOWER_FIX ? CONC_TOWER_FIX[0] : best.mx,
    fz = CONC_TOWER_FIX ? CONC_TOWER_FIX[1] : best.mz;
  Object.assign(CONC_CARVE, {
    ok: true,
    x: fx,
    z: fz,
    ang: Math.atan2(b[0] - a[0], b[1] - a[1]),
    w: 7.3,
    corners: [a, b, c, e],
    pts: out
  });
  return out;
}
const BIGSTORES = [];
const STORECOL = {
  Alcampo: '#e8eef2',
  Makro: '#f3e9c8',
  'Leroy Merlin': '#dfe9d8',
  Decathlon: '#dde8f3',
  IKEA: '#2a5aa8',
  'Toys R Us': '#f0e6f2',
  Lidl: '#f2f0e6',
  Mercadona: '#eef2ea',
  "McDonald's": '#e9dccb'
};
const BUILD = []; // metadata for landmarks and minimap
function polyArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i],
      q = pts[(i + 1) % pts.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}
function hull(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [],
    up = [];
  for (const q of p) {
    while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  for (let i = p.length - 1; i >= 0; i--) {
    const q = p[i];
    while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
    up.push(q);
  }
  up.pop();
  lo.pop();
  return lo.concat(up);
}
// v0.99.6: one wall of a building: windows only from the first floor line above the ground under it (column by column
// on a slope, a smooth plinth below), whole floors up to the top
function facadeWall(A, T, p, q, nb, fh, y0, bot, top, col, tl, out) {
  const fl = (g) => y0 + Math.ceil((g - y0) / fh - 0.08) * fh,
    gAt = (t) => heightAt(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t);
  let gmn = 1e9,
    gmx = -1e9;
  for (let k = 0; k <= 4; k++) {
    const g = gAt(k / 4);
    gmn = Math.min(gmn, g);
    gmx = Math.max(gmx, g);
  }
  const n = gmx - gmn < 0.3 || nb < 1.5 ? 1 : Math.max(1, Math.round(nb)),
    pc = col.map((v) => v * 0.82);
  const bases = [];
  for (let j = 0; j < n; j++) {
    const t0 = j / n,
      t1 = (j + 1) / n;
    let g = -1e9;
    for (const t of [t0, (t0 + t1) / 2, t1]) g = Math.max(g, gAt(t));
    bases.push([t0, t1, Math.min(Math.max(fl(g), y0), top), g]);
  }
  const runs = [];
  for (const c of bases) {
    const l = runs[runs.length - 1];
    if (l && Math.abs(l[2] - c[2]) < 0.01) {
      l[1] = c[1];
      l[3] = Math.min(l[3], c[3]);
    } else runs.push(c.slice());
  } // (columns on the same floor line: one quad)
  for (const [t0, t1, base, g] of runs) {
    const a = [p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0],
      b = [p[0] + (q[0] - p[0]) * t1, p[1] + (q[1] - p[1]) * t1],
      u0 = nb * t0,
      u1 = nb * t1;
    if (base > bot + 0.01 && base > g - 0.05)
      T.quad([a[0], bot, a[1]], [b[0], bot, b[1]], [b[0], base, b[1]], [a[0], base, a[1]], [0, 0], [0, 0], [0, 0], [0, 0], pc, undefined, out); // (the plinth)
    if (top > base + 0.05) {
      const v0 = (base - y0) / fh,
        v1 = (top - y0) / fh;
      A.quad([a[0], base, a[1]], [b[0], base, b[1]], [b[0], top, b[1]], [a[0], top, a[1]], [u0, v0], [u1, v0], [u1, v1], [u0, v1], col, tl, out);
    }
  }
}
function buildBuildings() {
  indexRoads();
  buildBuildingsPart1(); // v1.0.4: the buildings of the Catastro that the OSM lacks (05y_muros.js)
  for (let bi = 1; bi <= DATA.B.length; bi++) {
    buildBuildingsEach(bi);
  }
}
/** (v1.1.7, code quality) the body of a loop of buildBuildings, split out of it */
function buildBuildingsEach(bi) {
  const b = DATA.B[bi - 1];
  const [h10, style, lv, roofT, nameIdx, seed, c] = b;
  let pts = [];
  for (let i = 0; i < c.length; i += 2) pts.push([c[i], c[i + 1]]);
  let n = pts.length;
  if (n < 3) return;
  if (isTramStopBuilding(nameIdx, pts)) return; // drawn as proper tram stops
  {
    let qx = 0,
      qz = 0;
    for (const p of pts) {
      qx += p[0];
      qz += p[1];
    }
    if (perazaStand(style, insetPoly(pts, 0.4), qx / n, qz / n) || riosHall(insetPoly(pts, 0.6), qx / n, qz / n)) return;
  } // v0.75: the stands of the Estadio Francisco Peraza (05v_peraza.js)
  pts = insetParty(pts, style === 4 ? 0.3 : 0.75, bi - 1); // v1.4.48: the party walls stay put (insetParty)
  if (style !== 4) {
    const t = streetsRule(rbClip(roadClip(streetTrim(pts)))); // v1.4.47: and off the roundabouts (rbClip); v1.4.48: the streets rule (streetsRule, 04b_recorte.js)
    if (!t || (style === 3 && lv === 1 && smallBuildingOnMainRoad(t))) {
      // (v1.4.48, tests: which buildings go and why: sonda_quitados.py)
      if (window.__JETA_TEST) {
        let qx = 0,
          qz = 0;
        for (const p of pts) ((qx += p[0] / pts.length), (qz += p[1] / pts.length));
        (window.__quitados = window.__quitados || []).push([
          Math.round(qx),
          Math.round(qz),
          Math.round(Math.abs(polyArea(pts))),
          !t ? 'recorte' : 'pequeño en vía principal'
        ]);
      }
      b[6] = [];
      return;
    }
    /* v1.0.0: only a strip would be left on the pavement: no building (and none for inAnyBuilding either) */ if (t !== pts) {
      pts = t;
      n = pts.length;
      const o = [];
      for (let i = 0; i < c.length; i += 2) o.push([c[i], c[i + 1]]);
      const t2 = streetsRule(rbClip(roadClip(streetTrim(o))));
      if (t2 && t2 !== o) b[6] = t2.flat();
    }
  } // v0.68–0.69: off the carriageways (04b_recorte.js; the Av. de La Trinidad with its pavement); DATA.B too, for inAnyBuilding
  if (style === 4 && nameIdx >= 0 && /Concepción/.test(STR[nameIdx])) {
    pts = carveConcTower(pts);
    n = pts.length;
  }
  let bmin = 1e9,
    bmax = -1e9,
    cx = 0,
    cz = 0;
  for (const p of pts) {
    const h = heightAt(p[0], p[1]);
    bmin = Math.min(bmin, h);
    bmax = Math.max(bmax, h);
    cx += p[0];
    cz += p[1];
  }
  cx /= n;
  cz /= n;
  const name = nameIdx >= 0 ? STR[nameIdx] : (style === 2 || style === 3) && typeof brandInside === 'function' ? brandInside(pts) : null;
  const LM = (name ? landmarkFor(name) : null) || landmarkAt(cx, cz);
  const H = LM && LM.H ? LM.H : h10 / 10;
  let top = bmax + H;
  const bot = bmin - 0.6;
  if (name && /Intercambiador/.test(name) && Math.abs(polyArea(pts)) > 5000) {
    INTER_B = { pts, cx, cz, bmax, top, name };
    for (let i = 0; i < n; i++) {}
    return;
  }
  const r = mulberry(seed * 7 + 3);
  const PS = style !== 4 && style !== 5 ? pasajesOf(pts, H) : null; // v0.78: walkways under the building (05x_pasajes.js)
  BUILD.push({ pts, cx, cz, top, bmax, style, name, H, pasaje: !!PS });
  const ARC = style !== 4 && style !== 5 && !LM && !PS ? trinidadArcadeEdges(pts, cx, cz) : null; // v1.1.9: the arcades of the Av. de La Trinidad (05u_trinidad.js)
  // collisions
  for (let i = 0; i < n; i++) {
    const p = pts[i],
      q = pts[(i + 1) % n];
    const cu = PS ? pasajeCuts(p, q, PS) : null;
    if (cu) pasajeCol(p, q, cu);
    else if (ARC && ARC.has(i)) trinidadArcadeCol(p, q, ARC.D);
    else if (ARC && arcadeSide(pts, i, ARC, 0, 3, 99)) {
      // (v1.4.48: no collision on the stretch under the arcade)
      const sd = arcadeSide(pts, i, ARC, 0, 3, 99),
        len = hyp(q[0] - p[0], q[1] - p[1]);
      if (sd.open[1] - sd.open[0] < len - 0.05) {
        const [a0, a1] = sd.open[0] > 0.01 ? [0, sd.open[0]] : [sd.open[1], len];
        COL.addSeg(
          p[0] + ((q[0] - p[0]) * a0) / len,
          p[1] + ((q[1] - p[1]) * a0) / len,
          p[0] + ((q[0] - p[0]) * a1) / len,
          p[1] + ((q[1] - p[1]) * a1) / len
        );
      }
    } else COL.addSeg(p[0], p[1], q[0], q[1]);
  }
  if (CONC_CARVE.pts === pts) {
    CHURCHES.push({
      pts,
      cx,
      cz,
      top,
      bmin,
      bmax,
      H,
      name,
      area: Math.abs(polyArea(pts)),
      custom: true
    });
    return;
  } // La Concepción: modelled in 05o_concepcion.js
  if (style === 5) {
    buildGreenhouse(pts, n, cx, cz, H);
    return;
  }
  const store = name && DATA.BRAND[name] ? DATA.BRAND[name] : null;
  let atlas = chooseAtlas(style, r, name, cx, cz, lv, Math.abs(polyArea(pts)));
  if (store) atlas = r() < 0.5 ? 3 : 14;
  if (LM && LM.atlas !== undefined) atlas = LM.atlas;
  const [bay, fh] = FSTY[atlas];
  BUILD[BUILD.length - 1].atlas = atlas;
  // v0.99.6 (Jonay: «las ventanas están bajo tierra o cortadas… no se puede cortar una ventana ni empezar pegada al
  // suelo»): the floors are counted from the highest ground of the building (on a slope the low side has whole floors
  // more), and the building is as tall as a whole number of floors (no half windows under the roof)
  const y0 = bmax - Math.ceil((bmax - bmin) / fh - 0.08) * fh;
  if (!LM && style !== 4) {
    top = y0 + Math.max(1, Math.round((top - y0) / fh)) * fh;
    while (top < bmax + Math.min(H, fh) - 0.01) top += fh;
    BUILD[BUILD.length - 1].top = top;
  }
  const palK = atlas === 8 && style !== 0 ? 1 : PALV[atlas] || style;
  let colHex = (PAL[palK] || PAL[1])[Math.floor(r() * (PAL[palK] || PAL[1]).length)];
  if (LM && LM.col) colHex = LM.col;
  if (store) colHex = STORECOL[name] || '#e9e7e0';
  const col = hex3(colHex);
  const shade = 0.92 + r() * 0.12;
  col[0] *= shade;
  col[1] *= shade;
  col[2] *= shade;
  const A = acc(cx, cz, 'facade'),
    T0 = acc(cx, cz, 'trim');
  const area = polyArea(pts);
  if (store)
    BIGSTORES.push({
      pts,
      cx,
      cz,
      top,
      bmax,
      name,
      parody: store,
      area: Math.abs(area)
    });
  // decide roof
  const hl = hull(pts);
  const hullA = Math.abs(polyArea(hl));
  let hip = (roofT === 1 || (LM && LM.hip)) && Math.abs(area) / hullA > 0.55 && n <= (LM && LM.hip ? 60 : 40);
  const parapet = !hip && style !== 3 && H > 3;
  // recessed top floor (ático) on taller apartment blocks
  let atico = null;
  if (style === 2 && lv >= 5 && n <= 14 && Math.abs(area) > 150 && !hip && r() < 0.5) {
    const ip = insetPoly(pts, 1.8);
    if (ip && ip.length === n && Math.abs(polyArea(ip)) > Math.abs(area) * 0.35) atico = ip;
  }
  const wallTop = atico ? top - fh : top;
  buildBuildingWalls({
    n,
    pts,
    bay,
    bot,
    bmin,
    fh,
    wallTop,
    ARC,
    PS,
    LM,
    store,
    style,
    seed,
    atlas,
    A,
    T0,
    y0,
    col,
    bi,
    cx,
    cz,
    bmax
  });
  if (PS) pasajeInterior(PS, pts, cx, cz, col);
  if (LM) LMQ.push({ L: LM, pts, top, bmin, bmax, cx, cz, name });
  if (LM && LM.quoin) addQuoins(pts, bot, wallTop, 0.75, LM.quoin);
  if (LM && LM.noRoof) return;
  const quoin = !(LM && LM.quoin) && (style === 4 || (style === 0 && (name || r() < 0.45) && H > 4) || (style === 6 && name && isHistoric(cx, cz)));
  if (quoin) addQuoins(pts, bot, wallTop, style === 4 ? 0.7 : 0.5);
  if (style === 0 && lv >= 2 && r() < 0.42) addBalcony(pts, bmin, fh, r);
  if (style === 4) {
    CHURCHES.push({
      pts,
      cx,
      cz,
      top,
      bmin,
      bmax,
      H,
      name,
      area: Math.abs(area)
    });
    return;
  }
  // roofs
  if (atico) {
    // terrace over the main block (railing), then the recessed floor whose roof continues below
    const T0 = THREE.ShapeUtils.triangulateShape(
      pts.map((p) => new THREE.Vector2(p[0], p[1])),
      []
    );
    const R0 = acc(cx, cz, 'roofFlat');
    const tc = [0.78, 0.74, 0.68];
    for (const t of T0) {
      const a = pts[t[0]],
        b2 = pts[t[1]],
        c2 = pts[t[2]];
      R0.tri(
        [a[0], wallTop, a[1]],
        [b2[0], wallTop, b2[1]],
        [c2[0], wallTop, c2[1]],
        [a[0] / 4, a[1] / 4],
        [b2[0] / 4, b2[1] / 4],
        [c2[0] / 4, c2[1] / 4],
        tc,
        undefined,
        [0, 1, 0]
      );
    }
    const Tr = acc(cx, cz, 'trim');
    const rcol = [0.25, 0.26, 0.27];
    for (let i = 0; i < n; i++) {
      const p = pts[i],
        q = pts[(i + 1) % n];
      const len = hyp(q[0] - p[0], q[1] - p[1]);
      if (len < 0.05) continue;
      const out = [(q[1] - p[1]) / len, 0, -(q[0] - p[0]) / len];
      Tr.quad(
        [p[0], wallTop, p[1]],
        [q[0], wallTop, q[1]],
        [q[0], wallTop + 1.0, q[1]],
        [p[0], wallTop + 1.0, p[1]],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        rcol,
        undefined,
        out
      );
      Tr.quad(
        [q[0], wallTop, q[1]],
        [p[0], wallTop, p[1]],
        [p[0], wallTop + 1.0, p[1]],
        [q[0], wallTop + 1.0, q[1]],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        rcol,
        undefined,
        [-out[0], 0, -out[2]]
      );
    }
    for (let i = 0; i < n; i++) {
      const p = atico[i],
        q = atico[(i + 1) % n];
      const len = hyp(q[0] - p[0], q[1] - p[1]);
      if (len < 0.05) continue;
      const nb = len > 1.6 ? Math.max(1, Math.round(len / bay)) : 0.1;
      const out = [(q[1] - p[1]) / len, 0, -(q[0] - p[0]) / len];
      const v0 = (wallTop - bmin) / fh,
        v1 = (top - bmin) / fh;
      A.quad(
        [p[0], wallTop, p[1]],
        [q[0], wallTop, q[1]],
        [q[0], top, q[1]],
        [p[0], top, p[1]],
        [0, v0],
        [nb, v0],
        [nb, v1],
        [0, v1],
        col,
        [atlas, bi % 97],
        out
      );
    }
    pts = atico;
  }
  const AH = !hip ? atrioHole(pts) : null; // v0.78: a patio open to the sky through the block (Cine Aguere, 05x_pasajes.js)
  const tris = THREE.ShapeUtils.triangulateShape(
    pts.map((p) => new THREE.Vector2(p[0], p[1])),
    AH ? [AH.hole.map((p) => new THREE.Vector2(p[0], p[1]))] : []
  );
  const TP = AH ? pts.concat(AH.hole) : pts;
  if (AH) buildAtrio(AH.a, top, cx, cz);
  if (hip && hipRoof(pts, cx, cz, top, area, tris)) {
    // (a hip roof; false: it doesn't fit, flat instead)
  } else
    buildFlatRoof({
      cx,
      cz,
      parapet,
      top,
      r,
      tris,
      TP,
      col,
      style,
      area,
      n,
      pts
    });
}
/** (v1.2.4, code quality) part of buildBuildingsEach: a greenhouse (style 5) */
function buildGreenhouse(pts, n, cx, cz, H) {
  // greenhouse
  const A = acc(cx, cz, 'glassHouse');
  // greenhouses follow the slope (a flat top over a 13 m slope made a huge glass box)
  const gy = pts.map((p) => heightAt(p[0], p[1])),
    Hh = H,
    ty = gy.map((g) => g + Hh);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n,
      p = pts[i],
      q = pts[j];
    A.quad([p[0], gy[i] - 0.6, p[1]], [q[0], gy[j] - 0.6, q[1]], [q[0], ty[j], q[1]], [p[0], ty[i], p[1]], [0, 0], [1, 0], [1, 1], [0, 1]);
  }
  const tris = THREE.ShapeUtils.triangulateShape(
    pts.map((p) => new THREE.Vector2(p[0], p[1])),
    []
  );
  for (const t of tris)
    A.tri(
      [pts[t[0]][0], ty[t[0]], pts[t[0]][1]],
      [pts[t[1]][0], ty[t[1]], pts[t[1]][1]],
      [pts[t[2]][0], ty[t[2]], pts[t[2]][1]],
      [0, 0],
      [0, 0],
      [0, 0],
      null,
      undefined,
      [0, 1, 0]
    );
  // white steel frame: posts every ~4 m and a ridge band along the top edge
  const F = acc(cx, cz, 'trim');
  const fc = [0.93, 0.94, 0.93];
  for (let i = 0; i < n; i++) {
    const p = pts[i],
      q = pts[(i + 1) % n];
    const L = hyp(q[0] - p[0], q[1] - p[1]);
    const ux = (q[0] - p[0]) / (L || 1),
      uz = (q[1] - p[1]) / (L || 1),
      nx = -uz * 0.06,
      nz = ux * 0.06;
    for (let k = 0; k <= Math.floor(L / 4); k++) {
      const x = p[0] + ux * Math.min(L, k * 4),
        z = p[1] + uz * Math.min(L, k * 4);
      const g = heightAt(x, z) - 0.1,
        tp = g + 0.1 + Hh;
      F.quad(
        [x - ux * 0.07 + nx, g, z - uz * 0.07 + nz],
        [x + ux * 0.07 + nx, g, z + uz * 0.07 + nz],
        [x + ux * 0.07 + nx, tp, z + uz * 0.07 + nz],
        [x - ux * 0.07 + nx, tp, z - uz * 0.07 + nz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        fc,
        undefined,
        [nx * 16, 0, nz * 16]
      );
    }
    F.quad(
      [p[0] + nx, ty[i] - 0.18, p[1] + nz],
      [q[0] + nx, ty[(i + 1) % n] - 0.18, q[1] + nz],
      [q[0] + nx, ty[(i + 1) % n] + 0.02, q[1] + nz],
      [p[0] + nx, ty[i] + 0.02, p[1] + nz],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      fc,
      undefined,
      [nx * 16, 0, nz * 16]
    );
  }
}
/** (v1.2.4, code quality) part of buildBuildingsEach: the walls, floor by floor, with their windows */
/** v1.4.48: edge i of a footprint that touches an arcade edge (the one before or after it): the stretch of it under the
 *  arcade, as distances along the edge [from, to], and the arcade's ceiling height (null if it touches none) */
function arcadeSide(pts, i, ARC, y0, fh, wallTop) {
  const n = pts.length,
    p = pts[i],
    q = pts[(i + 1) % n],
    len = hyp(q[0] - p[0], q[1] - p[1]);
  if (len < 0.05) return null;
  const D = ARC.D || TRI_ARC.D; // (v1.4.82: the depth of this building's arcade)
  const nx = (i + 1) % n,
    pv = (i - 1 + n) % n;
  if (ARC.has(nx)) {
    // this edge ends where the arcade edge starts: its last D metres
    const k = nx;
    return { open: [Math.max(0, len - D), len], top: Math.min(trinidadArcadeTop(pts[k], pts[(k + 1) % n], y0, fh), wallTop - 0.5) };
  }
  if (ARC.has(pv)) {
    const k = pv;
    return { open: [0, Math.min(len, D)], top: Math.min(trinidadArcadeTop(pts[k], pts[(k + 1) % n], y0, fh), wallTop - 0.5) };
  }
  return null;
}
function buildBuildingWalls({ n, pts, bay, bot, bmin, fh, wallTop, ARC, PS, LM, store, style, seed, atlas, A, T0, y0, col, bi, cx, cz, bmax }) {
  for (let i = 0; i < n; i++) {
    const p = pts[i],
      q = pts[(i + 1) % n];
    const len = hyp(q[0] - p[0], q[1] - p[1]);
    if (len < 0.05) continue;
    const nb = len > 1.6 ? Math.max(1, Math.round(len / bay)) : 0.1;
    const out = [(q[1] - p[1]) / len, 0, -(q[0] - p[0]) / len];
    const v0 = (bot - bmin) / fh,
      v1 = (wallTop - bmin) / fh;
    if (ARC && ARC.has(i)) {
      trinidadArcadeEdge(A, T0, p, q, nb, fh, y0, bot, wallTop, col, [atlas, bi % 97], out, cx, cz, ARC.D);
      continue;
    }
    // v1.4.48: a side wall next to an arcade edge: the stretch under the arcade starts at its ceiling (arcadeSide)
    const sd = ARC ? arcadeSide(pts, i, ARC, y0, fh, wallTop) : null;
    if (sd) {
      if (sd.open[1] - sd.open[0] < len - 0.05) {
        const [a0, a1] = sd.open[0] > 0.01 ? [0, sd.open[0]] : [sd.open[1], len];
        const pa = [p[0] + ((q[0] - p[0]) * a0) / len, p[1] + ((q[1] - p[1]) * a0) / len],
          pb = [p[0] + ((q[0] - p[0]) * a1) / len, p[1] + ((q[1] - p[1]) * a1) / len];
        facadeWall(A, T0, pa, pb, Math.max(1, Math.round((a1 - a0) / bay)), fh, y0, bot, wallTop, col, [atlas, bi % 97], out);
      }
      const pa = [p[0] + ((q[0] - p[0]) * sd.open[0]) / len, p[1] + ((q[1] - p[1]) * sd.open[0]) / len],
        pb = [p[0] + ((q[0] - p[0]) * sd.open[1]) / len, p[1] + ((q[1] - p[1]) * sd.open[1]) / len];
      facadeWall(A, T0, pa, pb, Math.max(1, Math.round((sd.open[1] - sd.open[0]) / bay)), fh, y0, sd.top, wallTop, col, [atlas, bi % 97], out);
      continue;
    }
    // long street fronts of terraced houses / blocks: split into parcels with their own colour (and facade for houses)
    const cuts = PS ? pasajeCuts(p, q, PS) : null;
    if (cuts) {
      pasajeWall(A, p, q, cuts, bot, wallTop, bmin, fh, nb, col, [atlas, bi % 97], out);
      continue;
    }
    const parcel = !LM && !store && (style === 0 || style === 1 || style === 2) && len > (style === 2 ? 24 : 12);
    if (!parcel) {
      facadeWall(A, T0, p, q, nb, fh, y0, bot, wallTop, col, [atlas, bi % 97], out);
      continue;
    }
    const pr = mulberry(seed * 13 + i * 7 + 1);
    const segL = style === 2 ? 14 + pr() * 10 : 6 + pr() * 6;
    const k = Math.max(2, Math.round(len / segL));
    const grp = style === 0 ? [0, 8, 9, 0, 8] : style === 1 ? [1, 10, 1, 8, 1] : [atlas, atlas, 11, 2, atlas];
    for (let j = 0; j < k; j++) {
      const t0 = j / k,
        t1 = (j + 1) / k;
      const a = [p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0],
        b = [p[0] + (q[0] - p[0]) * t1, p[1] + (q[1] - p[1]) * t1];
      const at = j === 0 ? atlas : grp[Math.floor(pr() * grp.length)];
      const [bay2, fh2] = FSTY[at];
      const sl = len / k;
      const nb2 = Math.max(1, Math.round(sl / bay2));
      const pk = at === 8 && style !== 0 ? 1 : PALV[at] || style;
      const pl = PAL[pk] || PAL[1];
      const c2 = j === 0 ? col : hex3(pl[Math.floor(pr() * pl.length)]).map((v) => v * (0.93 + pr() * 0.1));
      const w0 = (bot - bmin) / fh2,
        w1 = (wallTop - bmin) / fh2;
      facadeWall(A, T0, a, b, nb2, fh2, bmax - Math.ceil((bmax - bmin) / fh2 - 0.08) * fh2, bot, wallTop, c2, [at, (bi + j * 31) % 97], out);
      void w0;
      void w1;
    }
  }
}
/** (v1.2.4, code quality) part of buildBuildingsEach: the flat roof, its parapet and what stands on it */
function buildFlatRoof({ cx, cz, parapet, top, r, tris, TP, col, style, area, n, pts }) {
  const R = acc(cx, cz, 'roofFlat');
  const ry = parapet ? top - 0.85 : top;
  const g = 0.7 + r() * 0.2;
  const rc = [g, g * 0.98, g * 0.95];
  for (const t of tris) {
    const a = TP[t[0]],
      b2 = TP[t[1]],
      c2 = TP[t[2]];
    R.tri(
      [a[0], ry, a[1]],
      [b2[0], ry, b2[1]],
      [c2[0], ry, c2[1]],
      [a[0] / 4, a[1] / 4],
      [b2[0] / 4, b2[1] / 4],
      [c2[0] / 4, c2[1] / 4],
      rc,
      undefined,
      [0, 1, 0]
    );
  }
  if (parapet) {
    const T = acc(cx, cz, 'trim');
    const pc = [col[0] * 0.95, col[1] * 0.95, col[2] * 0.95];
    const tc = style === 0 ? [0.45, 0.44, 0.42] : [0.93, 0.92, 0.9];
    for (let i = 0; i < n; i++) {
      const p = pts[i],
        q = pts[(i + 1) % n];
      const len = hyp(q[0] - p[0], q[1] - p[1]);
      if (len < 0.05) continue;
      const ix = (-(q[1] - p[1]) / len) * 0.22,
        iz = ((q[0] - p[0]) / len) * 0.22;
      T.quad(
        [p[0] + ix, ry, p[1] + iz],
        [q[0] + ix, ry, q[1] + iz],
        [q[0] + ix, top, q[1] + iz],
        [p[0] + ix, top, p[1] + iz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        pc,
        undefined,
        [ix, 0, iz]
      );
      T.quad(
        [p[0], top, p[1]],
        [q[0], top, q[1]],
        [q[0] + ix, top, q[1] + iz],
        [p[0] + ix, top, p[1] + iz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        tc,
        undefined,
        [0, 1, 0]
      );
      // cornice band
      const ox = -ix * 1.1,
        oz = -iz * 1.1;
      T.quad(
        [p[0] + ox, top - 0.35, p[1] + oz],
        [q[0] + ox, top - 0.35, q[1] + oz],
        [q[0] + ox, top + 0.05, q[1] + oz],
        [p[0] + ox, top + 0.05, p[1] + oz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        tc,
        undefined,
        [ox, 0, oz]
      );
      T.quad(
        [p[0], top + 0.05, p[1]],
        [q[0], top + 0.05, q[1]],
        [q[0] + ox, top + 0.05, q[1] + oz],
        [p[0] + ox, top + 0.05, p[1] + oz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        tc,
        undefined,
        [0, 1, 0]
      );
      T.quad(
        [p[0], top - 0.35, p[1]],
        [q[0], top - 0.35, q[1]],
        [q[0] + ox, top - 0.35, q[1] + oz],
        [p[0] + ox, top - 0.35, p[1] + oz],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        tc,
        undefined,
        [0, -1, 0]
      );
    }
    // rooftop clutter: water tanks & antennas (Canarian azoteas)
    if ((style === 1 || style === 2) && Math.abs(area) > 50 && r() < 0.7) ROOFPROPS.push([cx + (r() - 0.5) * 3, ry, cz + (r() - 0.5) * 3, r()]);
  }
}
/** (v1.1.7, code quality) part of buildBuildings */
function buildBuildingsPart1() {
  try {
    splitCoarseBlocks();
  } catch (e) {
    console.error('inicio split', e);
  }
  try {
    trinidadFill();
  } catch (e) {
    console.error('trinidad fill', e);
  }
  try {
    addCatastro();
  } catch (e) {
    console.error('catastro', e);
  }
  try {
    reservedPlotsClear(); // v1.4.50: the hand-made houses keep their plot (05p_casas.js)
  } catch (e) {
    console.error('casas propias', e);
  }
}
// v1.4.47 (Jonay: «¿y ese tejado qué fue?», a roof flap over the Calle Juan de Vera, X −101, Y −433): the inner ring of
// a hip roof moves each corner inwards up to 8.5 m; on a narrow (or clipped) footprint some went past the opposite wall,
// and the roof's triangles hung outside the building, over the street. The ring must stay inside the footprint and not
// fold: if not, a lower roof (half the depth, twice), and if it still doesn't fit, false (the caller makes it flat)
const HIPSTAT = { ok: 0, bajos: 0, planos: 0 }; // (tests: window.__hip)
window.__hip = HIPSTAT;
function hipInnerOk(pts, din) {
  const n = pts.length,
    Q = [];
  for (let i = 0; i < n; i++) {
    const p = pts[i],
      a = pts[(i - 1 + n) % n],
      b = pts[(i + 1) % n];
    let e1x = p[0] - a[0],
      e1z = p[1] - a[1],
      e2x = b[0] - p[0],
      e2z = b[1] - p[1];
    const l1 = hyp(e1x, e1z) || 1,
      l2 = hyp(e2x, e2z) || 1;
    ((e1x /= l1), (e1z /= l1), (e2x /= l2), (e2z /= l2));
    let bx = e1z + e2z,
      bz = -e1x - e2x;
    const bl = hyp(bx, bz) || 1;
    ((bx /= bl), (bz /= bl));
    const m = Math.min(2.5, 1 / Math.max(0.4, bx * e1z - bz * e1x));
    Q.push([p[0] - bx * din * m, p[1] - bz * din * m]);
  }
  const inP = (x, z) => {
    let o = false;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const a = pts[i],
        b = pts[j];
      if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) o = !o;
    }
    return o;
  };
  // (outside by more than half a metre: a corner a bit out, or the ring crossed inside the building, don't show)
  const out = (x, z) => {
    let m = 1e9;
    for (let i = 0; i < n; i++) {
      const a = pts[i],
        b = pts[(i + 1) % n],
        ex = b[0] - a[0],
        ez = b[1] - a[1],
        L2 = ex * ex + ez * ez || 1,
        t = Math.max(0, Math.min(1, ((x - a[0]) * ex + (z - a[1]) * ez) / L2));
      m = Math.min(m, hyp(x - a[0] - ex * t, z - a[1] - ez * t));
    }
    return m;
  };
  for (const q of Q) if (!inP(q[0], q[1]) && out(q[0], q[1]) > 0.5) return false;
  return true;
}
function hipRoof(pts, cx, cz, top, area, tris, maxDin = 3.4) {
  let md = maxDin,
    ok = false;
  for (let k = 0; k < 3 && !ok; k++) {
    const rin = (Math.abs(area) * 2) / pts.reduce((s, p, i) => s + hyp(pts[(i + 1) % pts.length][0] - p[0], pts[(i + 1) % pts.length][1] - p[1]), 0);
    const d = clamp(rin * 0.85, 0.8, md);
    ok = hipInnerOk(pts, d); // (the same inner ring as hipRoofPart2)
    if (!ok) md = d * 0.5;
  }
  HIPSTAT[ok ? (md < maxDin ? 'bajos' : 'ok') : 'planos']++;
  if (!ok) return false;
  const { n, R, outer, din } = hipRoofPart1(pts, cx, cz, area, md, top);
  hipRoofPart2(pts, n, din, top, outer, R, tris);
  // eave underside (so it isn't see-through from below)
  const T = acc(cx, cz, 'trim');
  const ec = [0.55, 0.45, 0.38];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    T.quad(
      [pts[i][0], top - 0.12, pts[i][1]],
      [pts[j][0], top - 0.12, pts[j][1]],
      outer[j],
      outer[i],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      ec,
      undefined,
      [0, -1, 0]
    );
  }
  return true;
}
/** (v1.1.7, code quality) part of hipRoof */
function hipRoofPart2(pts, n, din, top, outer, R, tris) {
  const inner = pts.map((p, i) => {
    const a = pts[(i - 1 + n) % n],
      b2 = pts[(i + 1) % n];
    let e1x = p[0] - a[0],
      e1z = p[1] - a[1],
      e2x = b2[0] - p[0],
      e2z = b2[1] - p[1];
    const l1 = hyp(e1x, e1z) || 1,
      l2 = hyp(e2x, e2z) || 1;
    e1x /= l1;
    e1z /= l1;
    e2x /= l2;
    e2z /= l2;
    const n1x = e1z,
      n1z = -e1x,
      n2x = e2z,
      n2z = -e2x;
    let bx = n1x + n2x,
      bz = n1z + n2z;
    const bl = hyp(bx, bz) || 1;
    bx /= bl;
    bz /= bl;
    const m = Math.min(2.5, 1 / Math.max(0.4, bx * n1x + bz * n1z));
    return [p[0] - bx * din * m, top + din * 0.6, p[1] - bz * din * m];
  });
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const o1 = outer[i],
      o2 = outer[j],
      i1 = inner[i],
      i2 = inner[j];
    const ex = o2[0] - o1[0],
      ez = o2[2] - o1[2],
      el = hyp(ex, ez) || 1;
    const ux = ex / el,
      uz = ez / el;
    const U = (P) => [
      ((P[0] - o1[0]) * ux + (P[2] - o1[2]) * uz) / 2.5, // v1.3.9: 2,5 m, the size of the photo of the tiles (it was 1,6)
      (Math.abs((P[0] - o1[0]) * uz - (P[2] - o1[2]) * ux) + (P[1] - o1[1])) / 2.5
    ];
    const want = [uz, 1, -ux];
    R.quad(o1, o2, i2, i1, U(o1), U(o2), U(i2), U(i1), null, undefined, want);
  }
  for (const t of tris) R.tri(inner[t[0]], inner[t[1]], inner[t[2]], [0, 0], [0.3, 0], [0, 0.3], null, undefined, [0, 1, 0]);
}
/** (v1.1.7, code quality) part of hipRoof: outer ring expanded along bisectors */
function hipRoofPart1(pts, cx, cz, area, maxDin, top) {
  const n = pts.length;
  const R = acc(cx, cz, 'roofTile');
  const rin = (Math.abs(area) * 2) / pts.reduce((s, p, i) => s + hyp(pts[(i + 1) % n][0] - p[0], pts[(i + 1) % n][1] - p[1]), 0);
  const ov = 0.45;
  // outer ring expanded along bisectors
  const outer = pts.map((p, i) => {
    const a = pts[(i - 1 + n) % n],
      b2 = pts[(i + 1) % n];
    let e1x = p[0] - a[0],
      e1z = p[1] - a[1],
      e2x = b2[0] - p[0],
      e2z = b2[1] - p[1];
    const l1 = hyp(e1x, e1z) || 1,
      l2 = hyp(e2x, e2z) || 1;
    e1x /= l1;
    e1z /= l1;
    e2x /= l2;
    e2z /= l2;
    const n1x = e1z,
      n1z = -e1x,
      n2x = e2z,
      n2z = -e2x;
    let bx = n1x + n2x,
      bz = n1z + n2z;
    const bl = hyp(bx, bz) || 1;
    bx /= bl;
    bz /= bl;
    const m = 1 / Math.max(0.5, bx * n1x + bz * n1z);
    return [p[0] + bx * ov * m, top - 0.12, p[1] + bz * ov * m];
  });
  const din = clamp(rin * 0.85, 0.8, maxDin);
  return { n, R, outer, din };
}
function insetPoly(pts, d0) {
  const n = pts.length;
  const A = Math.abs(polyArea(pts));
  let per = 0;
  for (let i = 0; i < n; i++) per += hyp(pts[(i + 1) % n][0] - pts[i][0], pts[(i + 1) % n][1] - pts[i][1]);
  const d = Math.min(d0, ((2 * A) / per) * 0.3);
  if (d < 0.1) return pts;
  const out = pts.map((p, i) => {
    const a = pts[(i - 1 + n) % n],
      b = pts[(i + 1) % n];
    let e1x = p[0] - a[0],
      e1z = p[1] - a[1],
      e2x = b[0] - p[0],
      e2z = b[1] - p[1];
    const l1 = hyp(e1x, e1z) || 1,
      l2 = hyp(e2x, e2z) || 1;
    e1x /= l1;
    e1z /= l1;
    e2x /= l2;
    e2z /= l2;
    const n1x = e1z,
      n1z = -e1x,
      n2x = e2z,
      n2z = -e2x;
    let bx = n1x + n2x,
      bz = n1z + n2z;
    const bl = hyp(bx, bz) || 1;
    bx /= bl;
    bz /= bl;
    const m = Math.min(2, 1 / Math.max(0.5, bx * n1x + bz * n1z));
    return [p[0] - bx * d * m, p[1] - bz * d * m];
  });
  return polyArea(out) > 0 ? out : pts;
}
// v1.4.48 («las calles mandan», Jonay: «hay huecos entre edificios entre los que te puedes colar… los edificios van pegados
// unos a otros salvo donde haya un hueco claro en el mapa»): every footprint was shrunk 0.75 m on all sides (insetPoly),
// so two houses that touch in the map ended up 1.5 m apart (3,800 such gaps, sonda_calles_mandan.py). Now only the walls
// that face the outside move in; a party wall (another footprint touching it, nearly parallel, within 1.2 m) stays put
let PARTYG = null;
function partyGrid() {
  if (PARTYG) return PARTYG;
  PARTYG = new Map();
  DATA.B.forEach((b, bi) => {
    const c = b[6];
    if (!c || c.length < 6) return;
    const n = c.length / 2;
    for (let i = 0; i < n; i++) {
      const ax = c[2 * i],
        az = c[2 * i + 1],
        bx = c[(2 * i + 2) % c.length],
        bz = c[(2 * i + 3) % c.length];
      for (let a = Math.floor(Math.min(ax, bx) / 20); a <= Math.floor(Math.max(ax, bx) / 20); a++)
        for (let k = Math.floor(Math.min(az, bz) / 20); k <= Math.floor(Math.max(az, bz) / 20); k++) {
          const key = a * 100003 + k;
          let l = PARTYG.get(key);
          if (!l) PARTYG.set(key, (l = []));
          l.push([bi, ax, az, bx, bz]);
        }
    }
  });
  return PARTYG;
}
function isPartyEdge(ax, az, bx, bz, own) {
  const G = partyGrid(),
    L = hyp(bx - ax, bz - az);
  if (L < 0.5) return false;
  const ux = (bx - ax) / L,
    uz = (bz - az) / L;
  let hits = 0;
  for (const t of [0.2, 0.5, 0.8]) {
    const x = ax + (bx - ax) * t,
      z = az + (bz - az) * t,
      l = G.get(Math.floor(x / 20) * 100003 + Math.floor(z / 20));
    if (!l) continue;
    for (const e of l) {
      if (e[0] === own) continue;
      const ex = e[3] - e[1],
        ez = e[4] - e[2],
        el = hyp(ex, ez) || 1;
      if (Math.abs(ux * (ez / el) - uz * (ex / el)) > 0.26) continue; // (not parallel: more than 15°)
      const s = Math.max(0, Math.min(1, ((x - e[1]) * ex + (z - e[2]) * ez) / (el * el)));
      if (hyp(x - e[1] - ex * s, z - e[2] - ez * s) < 1.2) {
        hits++;
        break;
      }
    }
  }
  return hits >= 2;
}
/** insetPoly with the party walls left where they are: each edge moves in by its own distance (0 for a party wall) */
function insetParty(pts, d0, own) {
  const n = pts.length;
  if (n < 3) return pts;
  const A = Math.abs(polyArea(pts));
  let per = 0;
  for (let i = 0; i < n; i++) per += hyp(pts[(i + 1) % n][0] - pts[i][0], pts[(i + 1) % n][1] - pts[i][1]);
  const d = Math.min(d0, ((2 * A) / per) * 0.3);
  if (d < 0.1) return pts;
  const de = [];
  let party = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i],
      b = pts[(i + 1) % n],
      pw = isPartyEdge(a[0], a[1], b[0], b[1], own);
    if (pw) party++;
    de.push(pw ? 0.02 : d);
  }
  if (!party) return insetPoly(pts, d0);
  PARTYSTAT.walls += party;
  PARTYSTAT.buildings++;
  // each vertex: where the two neighbouring edges, each moved in by its own distance, meet
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = pts[(i - 1 + n) % n],
      p = pts[i],
      b = pts[(i + 1) % n];
    const e1x = p[0] - a[0],
      e1z = p[1] - a[1],
      e2x = b[0] - p[0],
      e2z = b[1] - p[1],
      l1 = hyp(e1x, e1z) || 1,
      l2 = hyp(e2x, e2z) || 1;
    // inward normals (as insetPoly: subtracting (ez, −ex))
    const n1x = -e1z / l1,
      n1z = e1x / l1,
      n2x = -e2z / l2,
      n2z = e2x / l2,
      d1 = de[(i - 1 + n) % n],
      d2 = de[i];
    // point on line 1: p + n1·d1, direction e1; on line 2: p + n2·d2, direction e2
    const p1x = p[0] + n1x * d1,
      p1z = p[1] + n1z * d1,
      p2x = p[0] + n2x * d2,
      p2z = p[1] + n2z * d2,
      den = (e1x / l1) * (e2z / l2) - (e1z / l1) * (e2x / l2);
    if (Math.abs(den) < 0.05) {
      out.push([(p1x + p2x) / 2, (p1z + p2z) / 2]); // (nearly straight: halfway)
      continue;
    }
    const t = ((p2x - p1x) * (e2z / l2) - (p2z - p1z) * (e2x / l2)) / den,
      q = [p1x + (e1x / l1) * t, p1z + (e1z / l1) * t];
    // never further than 2·d from the corner (a sharp corner would shoot it far)
    const dd = hyp(q[0] - p[0], q[1] - p[1]);
    out.push(dd > 2 * d + 0.05 ? [p[0] + ((q[0] - p[0]) / dd) * 2 * d, p[1] + ((q[1] - p[1]) / dd) * 2 * d] : q);
  }
  return polyArea(out) > 0 && !selfCross(out) ? out : insetPoly(pts, d0);
}
const PARTYSTAT = { walls: 0, buildings: 0 };
window.__party = PARTYSTAT;
const ROOFPROPS = [];
function addQuoins(pts, bot, top, w, col = null) {
  const n = pts.length;
  const A = acc(pts[0][0], pts[0][1], col ? 'trim' : 'stone');
  for (let i = 0; i < n; i++) {
    const p = pts[i],
      a = pts[(i - 1 + n) % n],
      b = pts[(i + 1) % n];
    for (const [q, sgn] of [
      [a, -1],
      [b, 1]
    ]) {
      const L = hyp(q[0] - p[0], q[1] - p[1]);
      if (L < w * 2.5) continue;
      const ux = (q[0] - p[0]) / L,
        uz = (q[1] - p[1]) / L;
      const ox = sgn > 0 ? uz : -uz,
        oz = sgn > 0 ? -ux : ux; // outward normal of that edge
      const x1 = p[0] + ox * 0.04,
        z1 = p[1] + oz * 0.04,
        x2 = x1 + ux * w,
        z2 = z1 + uz * w;
      A.quad(
        [x1, bot, z1],
        [x2, bot, z2],
        [x2, top, z2],
        [x1, top, z1],
        [0, 0],
        [w / 2, 0],
        [w / 2, (top - bot) / 2],
        [0, (top - bot) / 2],
        col,
        undefined,
        [ox, 0, oz]
      );
    }
  }
}
function addBalcony(pts, bmin, fh, r) {
  let { n, best, bl } = addBalconyPart1(pts);
  if (best < 0) return;
  const p = pts[best],
    q = pts[(best + 1) % n];
  const L = bl;
  const ux = (q[0] - p[0]) / L,
    uz = (q[1] - p[1]) / L,
    ox = uz,
    oz = -ux;
  const w = Math.min(L - 2, 3 + r() * 3.5),
    s0 = (L - w) / 2 + (r() - 0.5) * (L - w - 1) * 0.6;
  const y0 = bmin + fh + 0.05,
    dep = 0.85,
    hr = 1.05,
    roofY = y0 + 2.6;
  const P = (s, o, y) => [p[0] + ux * s + ox * o, y, p[1] + uz * s + oz * o];
  const A = acc(p[0], p[1], 'balcony'),
    W = acc(p[0], p[1], 'wood'),
    T = acc(p[0], p[1], 'roofTile');
  const a = s0,
    b = s0 + w;
  A.quad(P(a, dep, y0), P(b, dep, y0), P(b, dep, y0 + hr), P(a, dep, y0 + hr), [0, 0], [w / 1.2, 0], [w / 1.2, 1], [0, 1], null, undefined, [
    ox,
    0,
    oz
  ]);
  A.quad(P(a, 0, y0), P(a, dep, y0), P(a, dep, y0 + hr), P(a, 0, y0 + hr), [0, 0], [0.7, 0], [0.7, 1], [0, 1], null, undefined, [-ux, 0, -uz]);
  A.quad(P(b, dep, y0), P(b, 0, y0), P(b, 0, y0 + hr), P(b, dep, y0 + hr), [0, 0], [0.7, 0], [0.7, 1], [0, 1], null, undefined, [ux, 0, uz]);
  addBalconyPart2(W, P, a, y0, b, dep, w);
  W.quad(
    P(a - 0.1, dep + 0.1, y0 - 0.18),
    P(b + 0.1, dep + 0.1, y0 - 0.18),
    P(b + 0.1, dep + 0.1, y0),
    P(a - 0.1, dep + 0.1, y0),
    [0, 0],
    [w, 0],
    [w, 0.2],
    [0, 0.2],
    null,
    undefined,
    [ox, 0, oz]
  );
  // posts & small tiled roof
  for (const s of [a, b]) {
    W.quad(
      P(s - 0.06, dep, y0 + hr),
      P(s + 0.06, dep, y0 + hr),
      P(s + 0.06, dep, roofY),
      P(s - 0.06, dep, roofY),
      [0, 0],
      [0.1, 0],
      [0.1, 1],
      [0, 1],
      null,
      undefined,
      [ox, 0, oz]
    );
  }
  addBalconyPart3(T, P, a, roofY, b, dep, w);
}
/** (v1.1.7, code quality) part of addBalcony */
function addBalconyPart3(T, P, a, roofY, b, dep, w) {
  T.quad(
    P(a - 0.25, 0, roofY + 0.35),
    P(b + 0.25, 0, roofY + 0.35),
    P(b + 0.25, dep + 0.35, roofY),
    P(a - 0.25, dep + 0.35, roofY),
    [0, 0],
    [w / 1.6, 0],
    [w / 1.6, 0.7],
    [0, 0.7],
    null,
    undefined,
    [0, 1, 0]
  );
  T.quad(
    P(a - 0.25, 0, roofY + 0.34),
    P(b + 0.25, 0, roofY + 0.34),
    P(b + 0.25, dep + 0.35, roofY - 0.01),
    P(a - 0.25, dep + 0.35, roofY - 0.01),
    [0, 0],
    [w / 1.6, 0],
    [w / 1.6, 0.7],
    [0, 0.7],
    null,
    undefined,
    [0, -1, 0]
  );
}
/** (v1.1.7, code quality) part of addBalcony */
function addBalconyPart2(W, P, a, y0, b, dep, w) {
  W.quad(
    P(a - 0.1, 0, y0),
    P(b + 0.1, 0, y0),
    P(b + 0.1, dep + 0.1, y0),
    P(a - 0.1, dep + 0.1, y0),
    [0, 0],
    [w, 0],
    [w, 1],
    [0, 1],
    null,
    undefined,
    [0, -1, 0]
  );
  W.quad(
    P(a - 0.1, 0, y0 + 0.001),
    P(b + 0.1, 0, y0 + 0.001),
    P(b + 0.1, dep + 0.1, y0 + 0.001),
    P(a - 0.1, dep + 0.1, y0 + 0.001),
    [0, 0],
    [w, 0],
    [w, 1],
    [0, 1],
    null,
    undefined,
    [0, 1, 0]
  );
}
/** (v1.1.7, code quality) part of addBalcony: longest edge that faces a road */
function addBalconyPart1(pts) {
  // longest edge that faces a road
  const n = pts.length;
  let best = -1,
    bl = 0;
  for (let i = 0; i < n; i++) {
    const p = pts[i],
      q = pts[(i + 1) % n];
    const L = hyp(q[0] - p[0], q[1] - p[1]);
    if (L < 5) continue;
    const mx = (p[0] + q[0]) / 2 + ((q[1] - p[1]) / L) * 3,
      mz = (p[1] + q[1]) / 2 - ((q[0] - p[0]) / L) * 3;
    const rd = ROADSEG.nearest(mx, mz);
    if (!rd || rd.d > DATA.R[rd.ri][2] / 2 + 3) continue;
    if (L > bl) {
      bl = L;
      best = i;
    }
  }
  return { n, best, bl };
}
function buildRoofProps() {
  if (!ROOFPROPS.length) return;
  const g = new THREE.CylinderGeometry(0.6, 0.6, 1.3, 10);
  g.translate(0, 0.65, 0);
  const m = new THREE.MeshStandardMaterial({ color: 0x2b2d30, roughness: 0.6 });
  const im = new THREE.InstancedMesh(g, m, ROOFPROPS.length);
  const o = new THREE.Object3D();
  ROOFPROPS.forEach((p, i) => {
    o.position.set(p[0], p[1], p[2]);
    o.scale.setScalar(0.8 + p[3] * 0.6);
    o.updateMatrix();
    im.setMatrixAt(i, o.matrix);
    im.setColorAt(i, new THREE.Color(p[3] < 0.5 ? 0x2b2d30 : 0xe8e4da));
  });
  im.castShadow = true;
  scene.add(im);
}

function finalizeChunks() {
  let meshes = 0;
  for (const [k, c] of CHUNKS)
    for (const mk in c) {
      const a = c[mk];
      if (!a.p.length) continue;
      const g = a.geo(mk === 'facade' ? 2 : 0, MAT[mk]);
      if (MARKER_SURFACE_KINDS.has(mk)) MARKER_SURFACES.push({ bounds: g.boundingBox, positions: g.attributes.position.array });
      a.p = a.n = a.uv = a.c = a.e = null;
      const m = new THREE.Mesh(g, MAT[mk]);
      const isRoad =
        isLines(mk) ||
        mk === 'auxLane' ||
        ['asphalt', 'asphaltTop', 'paving', 'sidewalk', 'footway', 'dirt', 'tram', 'disc', 'discPave', 'tunnelLight', 'grass'].includes(mk);
      m.receiveShadow = true;
      m.castShadow = !isRoad && mk !== 'glassHouse';
      if (isRoad) {
        m.renderOrder = 1;
        if (mk !== 'tunnelLight') cutAware(MAT[mk]);
      } // v1.0.8: not over an open ramp
      m.matrixAutoUpdate = false;
      m.name = 'chunk:' + mk;
      m.userData.chunk = k;
      scene.add(m);
      meshes++;
      lodAdd(m, mk === 'trim' || mk === 'balcony' || mk === 'wood' || mk.startsWith('sign')); // v0.77: far city without the small details
    }
  CHUNKS.clear();
  return meshes;
}

// audit: roads that cross without a junction (different OSM layers) must be ≥ ~4.5 m apart vertically
function auditCrossings(minClear = 4.4) {
  const { R, out, segs, G, seen } = auditCrossingsPart1();
  for (const l of G.values())
    for (let i = 0; i < l.length; i++)
      for (let j = i + 1; j < l.length; j++) {
        const A = segs[l[i]],
          B = segs[l[j]];
        if (A[0] === B[0]) continue;
        const pk = Math.min(l[i], l[j]) + ',' + Math.max(l[i], l[j]);
        if (seen.has(pk)) continue;
        seen.add(pk);
        const d1x = A[3] - A[1],
          d1z = A[4] - A[2],
          d2x = B[3] - B[1],
          d2z = B[4] - B[2];
        const den = d1x * d2z - d1z * d2x;
        if (Math.abs(den) < 1e-6) continue;
        const t = ((B[1] - A[1]) * d2z - (B[2] - A[2]) * d2x) / den,
          u = ((B[1] - A[1]) * d1z - (B[2] - A[2]) * d1x) / den;
        if (t <= 0.001 || t >= 0.999 || u <= 0.001 || u >= 0.999) continue;
        const x = A[1] + d1x * t,
          z = A[2] + d1z * t;
        // shared node nearby → it's a real junction
        const ca = R[A[0]][4],
          cb = R[B[0]][4];
        let junction = false;
        for (let p = 0; p < ca.length && !junction; p += 2)
          if (hyp(ca[p] - x, ca[p + 1] - z) < 6)
            for (let q = 0; q < cb.length; q += 2)
              if (ca[p] === cb[q] && ca[p + 1] === cb[q + 1]) {
                junction = true;
                break;
              }
        if (junction) continue;
        if (hyp(x + 347.5, z - 745.4) < 90) continue; // Padre Anchieta ring: modelled apart
        if (R[A[0]][3] & 4 && R[B[0]][3] & 4) continue;
        const ya = ROADY[A[0]] ? ROADY[A[0]](A[5] + A[6] * t, x, z) : heightAt(x, z),
          yb = ROADY[B[0]] ? ROADY[B[0]](B[5] + B[6] * u, x, z) : heightAt(x, z);
        const dy = Math.abs(ya - yb);
        const lowPed = (ya < yb ? R[A[0]][0] : R[B[0]][0]) > 12;
        if (dy < (lowPed ? 2.7 : minClear))
          out.push({
            x: Math.round(x),
            z: Math.round(z),
            dy: +dy.toFixed(2),
            a: A[0],
            b: B[0],
            ta: RTN[R[A[0]][0]],
            tb: RTN[R[B[0]][0]],
            fa: R[A[0]][3],
            fb: R[B[0]][3],
            na: R[A[0]][1] >= 0 ? STR[R[A[0]][1]] : '',
            nb: R[B[0]][1] >= 0 ? STR[R[B[0]][1]] : ''
          });
      }
  return out;
}
/** (v1.1.7, code quality) part of auditCrossings */
function auditCrossingsPart1() {
  const R = DATA.R,
    out = [];
  const segs = [];
  R.forEach((rd, ri) => {
    if (rd[0] > 12 && !(rd[3] & 6)) return;
    const c = rd[4];
    let s = 0;
    for (let i = 0; i < c.length - 2; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      segs.push([ri, c[i], c[i + 1], c[i + 2], c[i + 3], s, L]);
      s += L;
    }
  });
  const G = new Map(),
    CS = 40;
  segs.forEach((g, k) => {
    const x0 = Math.floor(Math.min(g[1], g[3]) / CS),
      x1 = Math.floor(Math.max(g[1], g[3]) / CS),
      z0 = Math.floor(Math.min(g[2], g[4]) / CS),
      z1 = Math.floor(Math.max(g[2], g[4]) / CS);
    for (let a = x0; a <= x1; a++)
      for (let b = z0; b <= z1; b++) {
        const key = a * 10000 + b;
        let l = G.get(key);
        if (!l) G.set(key, (l = []));
        l.push(k);
      }
  });
  const seen = new Set();
  return { R, out, segs, G, seen };
}

// audit 2: structure (walls, parapets, portals, slabs, piers) inside another road's carriageway at driving height
function roadBarrierHit(ax, az, bx, bz, bottom, top, margin) {
  const steps = Math.max(1, Math.ceil(hyp(bx - ax, bz - az) / 0.5));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      x = lerp(ax, bx, t),
      z = lerp(az, bz, t);
    if (roadAtBarrier(x, z, bottom, top, margin)) return [x, z];
  }
  return null;
}
function auditRoadBarriers() {
  const hits = [];
  const { segs, segY, segKind } = COL;
  for (const [id, type] of segKind) {
    const i = id * 4;
    const point = roadBarrierHit(segs[i], segs[i + 1], segs[i + 2], segs[i + 3], segY[id * 2] - 0.35, segY[id * 2 + 1] - 0.2, -0.5);
    if (point) hits.push({ type, x: Math.round(point[0]), z: Math.round(point[1]) });
  }
  return hits;
}
function auditObstacles() {
  const { R, out, shares, seen } = auditObstaclesPart1();
  for (const o of OBST) {
    const [own, cx, cz, y0, y1, ax, az, bx, bz] = o;
    for (const [px, pz] of [
      [cx, cz],
      [ax * 0.8 + bx * 0.2, az * 0.8 + bz * 0.2],
      [bx * 0.8 + ax * 0.2, bz * 0.8 + az * 0.2]
    ]) {
      const rn = ROADSEG.nearest(px, pz, (r) => r !== R[own] && r[0] <= 12);
      if (!rn) continue;
      const rd = R[rn.ri];
      if (rn.d > rd[2] / 2 - 0.4) continue;
      if (shares(own, rn.ri)) continue;
      const c = rd[4];
      let s2 = 0;
      for (let k = 0; k < rn.i && k + 3 < c.length; k += 2) s2 += hyp(c[k + 2] - c[k], c[k + 3] - c[k + 1]);
      s2 += hyp(rn.x - c[rn.i], rn.z - c[rn.i + 1]);
      const ys = ROADY[rn.ri] ? ROADY[rn.ri](s2, px, pz) : heightAt(px, pz);
      if (y1 - y0 < 0.35 && Math.abs(y0 - ys) < 0.45) continue; // coplanar road surfaces (merges, twin carriageways)
      if (y1 > ys + 0.25 && y0 < ys + 4.1) {
        const key = own + ':' + rn.ri + ':' + Math.round(px / 8) + ':' + Math.round(pz / 8);
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
          x: Math.round(px),
          z: Math.round(pz),
          own,
          road: rn.ri,
          to: RTN[R[own][0]],
          tr: RTN[rd[0]],
          fo: R[own][3],
          fr: rd[3],
          no: R[own][1] >= 0 ? STR[R[own][1]] : '',
          nr: rd[1] >= 0 ? STR[rd[1]] : '',
          y0: +(y0 - ys).toFixed(1),
          y1: +(y1 - ys).toFixed(1)
        });
      }
    }
  }
  return out;
}
/** (v1.1.7, code quality) part of auditObstacles */
function auditObstaclesPart1() {
  const R = DATA.R;
  const out = [];
  const near = new Map();
  const nodesOf = (ri) => {
    let st = near.get(ri);
    if (!st) {
      st = new Set();
      const c = R[ri][4];
      for (let i = 0; i < c.length; i += 2) st.add(K(c[i], c[i + 1]));
      near.set(ri, st);
    }
    return st;
  };
  const shares = (a, b) => {
    const A = nodesOf(a);
    for (const k of nodesOf(b)) if (A.has(k)) return true;
    return false;
  };
  const seen = new Set();
  return { R, out, shares, seen };
}
// ---- medians: a concrete barrier between the two directions of an autovía (and between an autovía and a road running beside it);
// a raised kerb island between the carriageways of urban dual roads. Openings are left at junctions.
const MEDIANS = []; // v0.91: [kind (2 New Jersey, 3 guardrail, 1 island), x0, z0, x1, z1, samples] (tests)
function buildMedians() {
  const R = DATA.R;
  const X = xsegGrid();
  let nB = 0,
    nK = 0,
    nG = 0;
  const { big, nearJ, runs, crossAtLevel } = buildMediansPart1(R);
  R.forEach((rd, ri) => {
    if (rd[0] > 10 || rd[3] & 6 || (RAISE.has(ri) && !big(rd[0]))) return;
    const c = rd[4];
    let s0 = 0; // v0.91: a motorway that rises towards a bridge also gets its median
    for (let i = 0; i < c.length - 2; i += 2) {
      const ax = c[i],
        az = c[i + 1],
        bx = c[i + 2],
        bz = c[i + 3],
        L = hyp(bx - ax, bz - az);
      if (L < 0.5) {
        continue;
      }
      const ux = (bx - ax) / L,
        uz = (bz - az) / L;
      for (let t = 1.5; t < L; t += 3) {
        const x = ax + ux * t,
          z = az + uz * t;
        const l = new Set();
        {
          const ca = Math.floor(x / 40),
            cb = Math.floor(z / 40);
          for (let a2 = ca - 1; a2 <= ca + 1; a2++)
            for (let b2 = cb - 1; b2 <= cb + 1; b2++) for (const k of X.G.get(a2 * 10000 + b2) || []) l.add(k);
        }
        if (!l.size) continue; // v0.91: the neighbour cells too (the TF-5 runs along a cell edge)
        // v0.91: every road running alongside (not only the nearest: beside the TF-5 the Calle Espinero hid the median)
        const cands = new Map();
        for (const k of l) {
          const g = X.segs[k];
          const rj = g[0];
          if (rj <= ri) continue;
          const r2 = R[rj];
          if (r2[0] > 10 || r2[3] & 6 || (RAISE.has(rj) && !big(r2[0]))) continue;
          const ex = g[3] - g[1],
            ez = g[4] - g[2],
            L2 = ex * ex + ez * ez || 1,
            Lg = Math.sqrt(L2);
          const tt = ((x - g[1]) * ex + (z - g[2]) * ez) / L2;
          if (tt < 0 || tt > 1) continue;
          const dot = (ux * ex + uz * ez) / Lg;
          if (Math.abs(dot) < 0.94) continue;
          const px = g[1] + ex * tt,
            pz = g[2] + ez * tt,
            d = hyp(x - px, z - pz);
          const gap = d - (rd[2] + r2[2]) / 2;
          if (gap < -0.4 || gap > 6) continue;
          const o = cands.get(rj);
          if (!o || d < o.d) cands.set(rj, { rj, d, gap, px, pz, s2: g[5] + g[6] * tt, dot });
        }
        for (const best of cands.values()) {
          if (nearJ(x, z, 16) || nearJ(best.px, best.pz, 16)) continue;
          // v1.2.0 (Jonay, Los Rodeos: «carriles de aceleración… a los que has puesto valla, y son líneas discontinuas
          // solo»): a slip lane running beside its motorway the same way is one more lane, no barrier between them
          if (best.dot > 0 && rd[3] & 1 && R[best.rj][3] & 1 && Math.min(rd[0], R[best.rj][0]) === 0 && Math.max(rd[0], R[best.rj][0]) === 1)
            continue;
          const kind = big(rd[0]) && big(R[best.rj][0]) ? 2 : big(rd[0]) || big(R[best.rj][0]) ? 3 : 1;
          // (v1.4.50: no urban island beside a sunk way, a tunnel or a bridge: painted at street level over the mouth of
          // the tunnel of San Benito, X −1228, Y −12, cars driving down into it stayed up on it)
          if (kind === 1 && (DEP.has(ri) || DEP.has(best.rj) || (R[best.rj][3] & 6) !== 0)) continue;
          const ya = ROADY[ri](s0 + t, x, z),
            yb = ROADY[best.rj](best.s2, best.px, best.pz);
          if (!Number.isFinite(ya) || !Number.isFinite(yb) || Math.abs(ya - yb) > (kind === 1 ? 0.6 : 2.5)) continue; // (v0.91.1: a height that comes out NaN must not slip through: the audit saw NaN positions) // v0.91: a barrier or a guardrail also on a slope (the two carriageways at different heights)
          const nx = (best.px - x) / best.d,
            nz = (best.pz - z) / best.d;
          const off = rd[2] / 2 + Math.max(0, best.gap) / 2;
          const mx = x + nx * off,
            mz = z + nz * off;
          // a side road crossing the median here = opening
          const cross = ROADSEG.nearest(mx, mz, (r) => r !== rd && r !== R[best.rj] && r[0] <= 12 && !(r[3] & 6));
          if (cross && cross.d < R[cross.ri][2] / 2 + 0.5 && crossAtLevel(cross, (ya + yb) / 2)) continue;
          if (triRampZone(mx, mz)) continue; // v0.68: the car park ramp in the middle of the Av. de La Trinidad
          {
            const fw = ROADSEG.nearest(mx, mz, (r) => r[0] > 12 && !(r[3] & 6));
            if (fw && fw.d < R[fw.ri][2] / 2 + 0.8 && crossAtLevel(fw, (ya + yb) / 2)) continue;
          } // v0.99.6 (agent: walkers stuck at the medians): a footpath or crossing through the median = opening
          if (tramTrenchAt(mx, mz, 7)) continue; // v0.72: no island over the tram cutting
          // v0.91: the kind: New Jersey between two big roads (the two directions of the TF-5), a steel guardrail between a
          // big road and a smaller one beside it (the TF-5 and the road that runs along it), a kerb island between small ones
          const painted = kind === 1; // (v1.4.50, Jonay: the urban kerb islands are painted everywhere: people walked through them or tripped on them)
          const key = ri + ':' + best.rj;
          let run = runs.get(key);
          if (!run) runs.set(key, (run = []));
          run.push([mx, mz, kind === 1 ? (ya + yb) / 2 : Math.max(ya, yb), Math.max(0, best.gap), painted ? 0 : kind, s0 + t, Math.min(ya, yb)]);
        }
      }
      s0 += L;
    }
  });
  for (const run of runs.values()) {
    // split into continuous pieces (samples ≤ 4.5 m apart)
    let piece = [];
    const flush = () => {
      if (piece.length >= 3) {
        const k = piece[0][4];
        MEDIANS.push([
          k,
          Math.round(piece[0][0]),
          Math.round(piece[0][1]),
          Math.round(piece[piece.length - 1][0]),
          Math.round(piece[piece.length - 1][1]),
          piece.length
        ]);
        if (k === 2) {
          medianBarrier(piece);
          nB++;
        } else if (k === 3) {
          medianGuardrail(piece);
          nG++;
        } else if (k === 1) {
          medianIsland(piece);
          nK++;
        } else {
          for (let i = 0; i + 1 < piece.length; i++) {
            const a = piece[i],
              b = piece[i + 1],
              dx = b[0] - a[0],
              dz = b[1] - a[1],
              len = hyp(dx, dz);
            if (len < 0.1) continue;
            CORR_MARKS.push([3, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, dx / len, dz / len, len, 0.16]);
          }
        }
      }
      piece = [];
    };
    for (const p of run) {
      if (piece.length && hyp(p[0] - piece[piece.length - 1][0], p[1] - piece[piece.length - 1][1]) > 4.5) flush();
      piece.push(p);
    }
    flush();
  }
  // v0.99.5 (Jonay: «delimitar bien los arcenes… para no poder pasar de la autopista a la carretera paralela sin usar las
  // salidas»): a steel guardrail along both edges of the motorways and their slip roads, outside the hard shoulder, left
  // open where another road joins or touches it (the slip roads' gores, the junctions), on bridges and in tunnels (they have
  // their own walls) and where a median already stands
  const MG = new Set();
  for (const run of runs.values()) for (const p of run) MG.add(Math.round(p[0] / 2) * 100000 + Math.round(p[1] / 2));
  const nearMedian = (x, z) => {
    const a = Math.round(x / 2),
      b = Math.round(z / 2);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (MG.has((a + i) * 100000 + b + j)) return true;
    return false;
  };
  let nE = 0;
  R.forEach((rd, ri) => {
    if (rd[0] > 1 || rd[3] & 6 || DEP.has(ri) || RAISE.has(ri)) return;
    const c = rd[4],
      w = rd[2];
    const jn = [];
    for (let i = 0; i < c.length; i += 2) if ((nodeCount.get(K(c[i], c[i + 1])) || 0) >= 3) jn.push(c[i], c[i + 1]); // (a junction; two ways of the same road meeting is not one)
    const nearNode = (x, z) => {
      for (let i = 0; i < jn.length; i += 2) if (hyp(jn[i] - x, jn[i + 1] - z) < Math.max(22, w * 1.6)) return true;
      return false;
    };
    for (const sd of [1, -1]) {
      let piece = [],
        s0 = 0;
      const flush = () => {
        if (piece.length >= 4) {
          medianGuardrail(piece);
          nE++;
          MEDIANS.push([
            4,
            Math.round(piece[0][0]),
            Math.round(piece[0][1]),
            Math.round(piece[piece.length - 1][0]),
            Math.round(piece[piece.length - 1][1]),
            piece.length
          ]);
        }
        piece = [];
      };
      for (let i = 0; i < c.length - 2; i += 2) {
        const ax = c[i],
          az = c[i + 1],
          bx = c[i + 2],
          bz = c[i + 3],
          L = hyp(bx - ax, bz - az);
        if (L < 0.5) continue;
        const ux = (bx - ax) / L,
          uz = (bz - az) / L,
          nx = -uz * sd,
          nz = ux * sd;
        for (let t = 0; t < L; t += 3) {
          const cx = ax + ux * t,
            cz = az + uz * t,
            ow = w / 2 + 0.45 + auxAt(ri, s0 + t, sd),
            x = cx + nx * ow,
            z = cz + nz * ow; // (v0.99.6: outside the acceleration / deceleration lane)
          const other = ROADSEG.nearest(x, z, (r) => r !== rd && r[0] <= 12 && !(r[3] & 6));
          const y = ROADY[ri] ? ROADY[ri](s0 + t, cx, cz) : heightAt(cx, cz);
          const open =
            !Number.isFinite(y) ||
            roadAtBarrier(x, z, y - 0.85, y + 0.85, -0.18) ||
            nearNode(cx, cz) ||
            (other && other.d < DATA.R[other.ri][2] / 2 + 1.2) ||
            nearMedian(x, z) ||
            triRampZone(x, z) ||
            tramTrenchAt(x, z, 4);
          if (open) {
            flush();
            continue;
          }
          piece.push([x, z, y, 0, 3, s0 + t, y]);
        }
        s0 += L;
      }
      flush();
    }
  });
  console.log('medians: barriers', nB, 'guardrails', nG, 'islands', nK, 'edge guardrails', nE);
}
/** (v1.1.7, code quality) part of buildMedians: nodes with 3+ ways (junctions) on a grid */
function buildMediansPart1(R) {
  const big = (t) => t <= 2;
  // nodes with 3+ ways (junctions) on a grid
  const JG = new Map();
  for (const [k, n] of nodeCount) {
    if (n < 3) continue;
    const [x, z] = k.split(',').map(Number);
    const g = Math.floor(x / 30) * 100000 + Math.floor(z / 30);
    let l = JG.get(g);
    if (!l) JG.set(g, (l = []));
    l.push(x, z);
  }
  const nearJ = (x, z, r) => {
    const a0 = Math.floor(x / 30),
      b0 = Math.floor(z / 30);
    for (let a = a0 - 1; a <= a0 + 1; a++)
      for (let b = b0 - 1; b <= b0 + 1; b++) {
        const l = JG.get(a * 100000 + b);
        if (!l) continue;
        for (let i = 0; i < l.length; i += 2) if (hyp(l[i] - x, l[i + 1] - z) < r) return true;
      }
    return false;
  };
  const runs = new Map();
  // v0.91: a road over the median only opens it if it is at the same level (a slip road rising to the San Lázaro bridge
  // passes over the median without being a bridge in the map, and it used to leave the TF-5 without a barrier there)
  const crossAtLevel = (cr, y) => {
    const c = R[cr.ri][4];
    let s = 0;
    for (let i = 0; i < cr.i; i += 2) s += hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
    s += hyp(c[cr.i + 2] - c[cr.i], c[cr.i + 3] - c[cr.i + 1]) * cr.t;
    const yc = ROADY[cr.ri] ? ROADY[cr.ri](s, cr.x, cr.z) : y;
    return Math.abs(yc - y) < 1.6;
  };
  return { big, nearJ, runs, crossAtLevel };
}
// v1.1.7 (code quality): the pieces buildMedians draws, moved out of it
function drawMedianBarrier(P) {
  /* New Jersey profile */
  const { T, col } = medianBarrierPart1(P);
  // v0.91: on a slope the barrier stands on the higher carriageway; a concrete face goes down to the lower one
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i],
      b = P[i + 1];
    if (a[2] - a[6] < 0.12 && b[2] - b[6] < 0.12) continue;
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      L = hyp(dx, dz) || 1,
      px = -dz / L,
      pz = dx / L;
    for (const sg of [1, -1])
      T.quad(
        [a[0] + px * 0.32 * sg, a[6] - 0.1, a[1] + pz * 0.32 * sg],
        [b[0] + px * 0.32 * sg, b[6] - 0.1, b[1] + pz * 0.32 * sg],
        [b[0] + px * 0.32 * sg, b[2], b[1] + pz * 0.32 * sg],
        [a[0] + px * 0.32 * sg, a[2], a[1] + pz * 0.32 * sg],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        col,
        undefined,
        [px * sg, 0, pz * sg]
      );
  }
  // v0.91 (the Street View of the TF-5): blue reflective posts on top of the barrier, every ~4 m
  medianDelineators(T, P, 0.82);
  // end caps sloping to the ground (no blunt ends in front of traffic)
}
/** (v1.1.7, code quality) part of medianBarrier */
function medianBarrierPart1(P) {
  const T = acc(P[0][0], P[0][1], 'trim');
  const col = [0.6, 0.59, 0.56]; // v0.91: darker (it vanished against the asphalt)
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i],
      b = P[i + 1];
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      L = hyp(dx, dz) || 1,
      px = -dz / L,
      pz = dx / L;
    const prof = [
      [0.32, 0],
      [0.24, 0.08],
      [0.1, 0.33],
      [0.08, 0.82]
    ];
    for (const sg of [1, -1])
      for (let k = 0; k < prof.length - 1; k++) {
        const [w0, h0] = prof[k],
          [w1, h1] = prof[k + 1];
        T.quad(
          [a[0] + px * w0 * sg, a[2] + h0, a[1] + pz * w0 * sg],
          [b[0] + px * w0 * sg, b[2] + h0, b[1] + pz * w0 * sg],
          [b[0] + px * w1 * sg, b[2] + h1, b[1] + pz * w1 * sg],
          [a[0] + px * w1 * sg, a[2] + h1, a[1] + pz * w1 * sg],
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          col,
          undefined,
          [px * sg, 0.35, pz * sg]
        );
      }
    T.quad(
      [a[0] + px * 0.08, a[2] + 0.82, a[1] + pz * 0.08],
      [b[0] + px * 0.08, b[2] + 0.82, b[1] + pz * 0.08],
      [b[0] - px * 0.08, b[2] + 0.82, b[1] - pz * 0.08],
      [a[0] - px * 0.08, a[2] + 0.82, a[1] - pz * 0.08],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      col,
      undefined,
      [0, 1, 0]
    );
    COL.addSeg(a[0], a[1], b[0], b[1], Math.min(a[2], b[2]) - 0.2, Math.max(a[2], b[2]) + 0.9, 'barrera de mediana');
  }
  return { T, col };
}
// a small blue post with a white reflector, every ~4 m along P, standing on «base» metres above the road
function medianDelineators(T, P, base) {
  const blue = [0.12, 0.33, 0.78];
  let acc0 = 0; // (v0.91.1: two crossed faces per post, the audit counted the vertices)
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i],
      b = P[i + 1],
      L = hyp(b[0] - a[0], b[1] - a[1]) || 1,
      ux = (b[0] - a[0]) / L,
      uz = (b[1] - a[1]) / L;
    for (let t = (4 - acc0) % 4; t < L; t += 4) {
      const x = a[0] + ux * t,
        z = a[1] + uz * t,
        y = a[2] + (b[2] - a[2]) * (t / L) + base,
        w = 0.06;
      for (const [dx, dz] of [
        [ux * w, uz * w],
        [-uz * w, ux * w]
      ])
        T.quad(
          [x - dx, y, z - dz],
          [x + dx, y, z + dz],
          [x + dx, y + 0.45, z + dz],
          [x - dx, y + 0.45, z - dz],
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          blue,
          undefined,
          [-dz, 0, dx]
        );
    }
    acc0 = (acc0 + L) % 4;
  }
}
// v0.91: steel guardrail (W-beam on posts) between the motorway and a smaller road beside it, with the blue posts
function medianBarrier(points) {
  drawBarrierRuns(points, drawMedianBarrier, 0.13);
}
function medianGuardrail(points) {
  drawBarrierRuns(points, drawMedianGuardrail, -0.18);
}
function drawBarrierRuns(P, draw, margin) {
  let start = 0;
  for (let i = 0; i + 1 < P.length; i++) {
    const a = P[i],
      b = P[i + 1];
    if (!roadIntersectsBarrier(a[0], a[1], a[2], b[0], b[1], b[2], margin)) continue;
    if (i > start) draw(P.slice(start, i + 1));
    start = i + 1;
  }
  if (P.length - start >= 2) draw(P.slice(start));
}
function drawMedianGuardrail(P) {
  const T = acc(P[0][0], P[0][1], 'trim');
  const steel = [0.66, 0.68, 0.7],
    dark = [0.36, 0.37, 0.38];
  let acc0 = 0;
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i],
      b = P[i + 1];
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      L = hyp(dx, dz) || 1,
      px = -dz / L,
      pz = dx / L,
      ux = dx / L,
      uz = dz / L;
    // the beam: a strip 0.32 m tall, both faces, with a darker fold in the middle
    for (const sg of [1, -1])
      for (const [h0, h1, c] of [
        [0.45, 0.58, steel],
        [0.58, 0.63, dark],
        [0.63, 0.77, steel]
      ])
        T.quad(
          [a[0] + px * 0.06 * sg, a[2] + h0, a[1] + pz * 0.06 * sg],
          [b[0] + px * 0.06 * sg, b[2] + h0, b[1] + pz * 0.06 * sg],
          [b[0] + px * 0.06 * sg, b[2] + h1, b[1] + pz * 0.06 * sg],
          [a[0] + px * 0.06 * sg, a[2] + h1, a[1] + pz * 0.06 * sg],
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          c,
          undefined,
          [px * sg, 0, pz * sg]
        );
    // the posts, every 4 m
    for (let t = (4 - acc0) % 4; t < L; t += 4) {
      const x = a[0] + ux * t,
        z = a[1] + uz * t,
        y = a[2] + (b[2] - a[2]) * (t / L),
        w = 0.06,
        qx = px * w,
        qz = pz * w,
        fx = ux * w,
        fz = uz * w;
      for (const [sx, sz, fx2, fz2] of [
        [qx, qz, fx, fz],
        [fx, fz, -qx, -qz]
      ])
        T.quad(
          [x + sx - fx2, y, z + sz - fz2],
          [x + sx + fx2, y, z + sz + fz2],
          [x + sx + fx2, y + 0.75, z + sz + fz2],
          [x + sx - fx2, y + 0.75, z + sz - fz2],
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
          dark,
          undefined,
          [sx, 0, sz]
        );
    }
    acc0 = (acc0 + L) % 4;
    COL.addSeg(a[0], a[1], b[0], b[1], Math.min(a[2], b[2]) - 0.2, Math.max(a[2], b[2]) + 0.8, 'quitamiedos');
  }
  medianDelineators(T, P, 0.77);
}
function medianIsland(P) {
  // raised kerb + paving/grass, as wide as the gap (min 0.8 m)
  const T = acc(P[0][0], P[0][1], 'trim');
  const kc = [0.8, 0.79, 0.75],
    top = [0.42, 0.52, 0.36];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i],
      b = P[i + 1];
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      L = hyp(dx, dz) || 1,
      px = -dz / L,
      pz = dx / L;
    const wa = Math.max(0.4, a[3] / 2 - 0.05),
      wb = Math.max(0.4, b[3] / 2 - 0.05),
      h = 0.16;
    T.quad(
      [a[0] + px * wa, a[2] + h, a[1] + pz * wa],
      [b[0] + px * wb, b[2] + h, b[1] + pz * wb],
      [b[0] - px * wb, b[2] + h, b[1] - pz * wb],
      [a[0] - px * wa, a[2] + h, a[1] - pz * wa],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      a[3] > 1.8 ? top : kc,
      undefined,
      [0, 1, 0]
    );
    for (const sg of [1, -1])
      T.quad(
        [a[0] + px * wa * sg, a[2] - 0.05, a[1] + pz * wa * sg],
        [b[0] + px * wb * sg, b[2] - 0.05, b[1] + pz * wb * sg],
        [b[0] + px * wb * sg, b[2] + h, b[1] + pz * wb * sg],
        [a[0] + px * wa * sg, a[2] + h, a[1] + pz * wa * sg],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 0],
        kc,
        undefined,
        [px * sg, 0, pz * sg]
      );
    if (a[3] > 1.8 && i % 4 === 0 && Math.random() < 0.6) TREES.push([a[0], a[1], 1, 0.75, 1]);
    COL.addSeg(a[0], a[1], b[0], b[1], Math.min(a[2], b[2]) - 0.2, Math.max(a[2], b[2]) + 0.2);
  } /* v1.1.4: top 0.2 m over the road (was 0.5): cars still stop at the kerb, someone on foot steps over it (Jonay, X −193, Y 337: «choque invisible junto a las vías del tranvía») */
}
