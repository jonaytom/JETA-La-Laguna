// ============ personajes con esqueleto (Quaternius Universal Base Characters + Universal Animation Library, CC0) ============
// Random clothes (painted on body regions), skin tone, hairstyle, hair colour, beard, height and build per person.
// named sizes for makeHuman({ build: { size: 'superFat' } })
const BODY_SIZES = {
  superSlim: { slim: 1, sslim: 1 },
  extraSlim: { slim: 1 },
  normal: { normal: 1 },
  athletic: {},
  fat: { normal: 0.6, fat: 1 },
  extraFat: { normal: 0.6, fat: 1, xfat: 1 },
  superFat: { normal: 0.6, fat: 1, xfat: 1, sfat: 1 }
};
const MORPHS = ['normal', 'fat', 'teen', 'old', 'xfat', 'sfat', 'slim', 'sslim']; // body shapes made by tools/morphs.py (our versions of the other body types)
const HUM = (() => {
  const d = DATA.HUM;
  if (!d) return null;
  const bin = (s) => {
    const b = atob(s);
    const u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return u.buffer;
  };
  const tex = {};
  const loader = new THREE.TextureLoader();
  for (const k in d.tex) {
    const isPng = k[0] === 'h';
    const t = loader.load(`data:image/${isPng ? 'png' : 'jpeg'};base64,` + d.tex[k]);
    t.flipY = false;
    t.colorSpace = THREE.SRGBColorSpace;
    tex[k] = t;
  }
  const geoOf = (p, skinned) => {
    const g = new THREE.BufferGeometry();
    const P = new Int16Array(bin(p.p)),
      N = new Int8Array(bin(p.n)),
      UV = new Uint16Array(bin(p.uv));
    const pos = new Float32Array(P.length),
      nor = new Float32Array(N.length),
      uv = new Float32Array(UV.length);
    for (let i = 0; i < P.length; i++) {
      pos[i] = P[i] / 4000;
      nor[i] = N[i] / 127;
    }
    for (let i = 0; i < UV.length; i++) uv[i] = UV[i] / 65535;
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (skinned) {
      g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Uint16Array(new Uint8Array(bin(p.ji))), 4));
      const W = new Uint8Array(bin(p.jw));
      const w = new Float32Array(W.length);
      for (let i = 0; i < W.length; i += 4) {
        const total = W[i] + W[i + 1] + W[i + 2] + W[i + 3] || 1;
        for (let j = 0; j < 4; j++) w[i + j] = W[i + j] / total;
      }
      g.setAttribute('skinWeight', new THREE.BufferAttribute(w, 4));
      const R = new Uint8Array(bin(p.rg));
      const r = new Float32Array(R.length);
      for (let i = 0; i < R.length; i++) r[i] = R[i];
      g.setAttribute('aReg', new THREE.BufferAttribute(r, 1));
    }
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(bin(p.i)), 1));
    g.computeBoundingSphere();
    g.boundingSphere.radius = 1.4;
    return g;
  };
  const bodies = {};
  for (const k in d.bodies) {
    const B = d.bodies[k];
    const ibm = new Float32Array(bin(B.ibm));
    bodies[k] = {
      parts: B.parts.map((p) => {
        const geo = geoOf(p, true);
        if (p.k === 'body' && B.morph) {
          geo.morphAttributes.position = MORPHS.filter((n) => B.morph[n]).map((n) => {
            const q = new Int8Array(bin(B.morph[n]));
            const v = new Float32Array(q.length);
            for (let i = 0; i < q.length; i++) v[i] = q[i] / 800;
            return new THREE.BufferAttribute(v, 3);
          });
          geo.morphTargetsRelative = true;
        }
        return { k: p.k, geo };
      }),
      inv: d.skel.map((_, i) => new THREE.Matrix4().fromArray(ibm, i * 16)),
      tex: B.tex
    };
  }
  const hairs = {};
  for (const k in d.hairs) hairs[k] = { geo: geoOf(d.hairs[k], false), t: d.hairs[k].t };
  // animation clips (bone names = skeleton names)
  const clips = {};
  for (const name in d.anims) {
    const A = d.anims[name];
    const tracks = [];
    const times = Float32Array.from({ length: A.n }, (_, i) => (i * A.d) / Math.max(1, A.n - 1));
    for (const j in A.tr) {
      const T = A.tr[j];
      if (T.r) {
        const q = new Int16Array(bin(T.r));
        const v = new Float32Array(q.length);
        for (let i = 0; i < q.length; i++) v[i] = q[i] / 32767;
        const n = v.length / 4;
        tracks.push(new THREE.QuaternionKeyframeTrack(j + '.quaternion', n === 1 ? [0] : times, v));
      }
      if (T.t) {
        const q = new Int16Array(bin(T.t));
        const v = new Float32Array(q.length);
        for (let i = 0; i < q.length; i++) v[i] = q[i] / 4000;
        tracks.push(new THREE.VectorKeyframeTrack(j + '.position', times, v));
      }
    }
    clips[name] = new THREE.AnimationClip(name, A.d, tracks);
  }
  return { d, tex, bodies, hairs, clips };
})();
const HCOL = {
  shirt: [0xf2f2f2, 0x1b1b1b, 0x2b4c7e, 0xb3261e, 0x3c7a4a, 0xe8c547, 0x7b5aa6, 0xd77a2d, 0x8a8f96, 0x2f9c95, 0xf0a3b5, 0x5b3a29, 0x13294b, 0xc9b38f],
  pants: [0x2b3a55, 0x1d1d1f, 0x3a4d6b, 0x6b5a42, 0x8b8f94, 0x2d3b2a, 0xc9b38f, 0x4a4a4a, 0x7b2d2d],
  shoes: [0xeeeeee, 0x111111, 0x5a3b22, 0x2b3a55, 0xb3261e, 0x8a8f96],
  hair: [0x1a1410, 0x2e1f14, 0x4a3020, 0x6b4a2b, 0x9c7a4a, 0xc9a86a, 0x8c8c8c, 0xd9d4cc, 0x101010, 0x7a2e18]
};
const humanMats = {};
// v1.4.44 (FPS: each body is ~12.600 triangles, drawn whole up to 170 m): a light version of each body geometry, made once
// by joining the vertices closer than 3 cm (by clothing region: aReg, so the colours of the clothes keep their edges),
// keeping the skeleton weights, the UVs and the body-type morphs. actorCull (05w_optimiza.js) uses it past 35 m, where
// 3 cm are well under a pixel at 1080p, and a lighter one (6 cm) past 70 m.
const HUM_LO = [new WeakMap(), new WeakMap()];
function humanLoGeo(g, far = false) {
  const cache = HUM_LO[far ? 1 : 0],
    cell = far ? 0.06 : 0.03; // past 70 m, 6 cm (still under a pixel there)
  let lo = cache.get(g);
  if (lo) return lo;
  const P = g.attributes.position,
    R = g.attributes.aReg,
    n = P.count,
    map = new Int32Array(n),
    reps = [],
    keys = new Map();
  for (let i = 0; i < n; i++) {
    const k = Math.floor(P.getX(i) / cell) + ',' + Math.floor(P.getY(i) / cell) + ',' + Math.floor(P.getZ(i) / cell) + ',' + (R ? R.getX(i) : 0);
    let r = keys.get(k);
    if (r === undefined) {
      r = reps.length;
      reps.push(i);
      keys.set(k, r);
    }
    map[i] = r;
  }
  const I = g.index ? g.index.array : null,
    tri = [];
  const nIdx = I ? I.length : n;
  for (let t = 0; t + 2 < nIdx; t += 3) {
    const a = map[I ? I[t] : t],
      b = map[I ? I[t + 1] : t + 1],
      c = map[I ? I[t + 2] : t + 2];
    if (a !== b && b !== c && a !== c) tri.push(a, b, c);
  }
  const pick = (attr) => {
    const sz = attr.itemSize,
      src = attr.array,
      dst = new src.constructor(reps.length * sz);
    for (let j = 0; j < reps.length; j++) for (let q = 0; q < sz; q++) dst[j * sz + q] = src[reps[j] * sz + q];
    return new THREE.BufferAttribute(dst, sz, attr.normalized);
  };
  lo = new THREE.BufferGeometry();
  for (const k in g.attributes) lo.setAttribute(k, pick(g.attributes[k]));
  for (const k in g.morphAttributes) lo.morphAttributes[k] = g.morphAttributes[k].map(pick);
  lo.morphTargetsRelative = g.morphTargetsRelative;
  lo.setIndex(reps.length < 65536 ? new THREE.Uint16BufferAttribute(tri, 1) : new THREE.Uint32BufferAttribute(tri, 1));
  lo.boundingSphere = g.boundingSphere ? g.boundingSphere.clone() : null;
  lo.userData.tris = tri.length / 3;
  cache.set(g, lo);
  return lo;
}
function skinMaterial(texKey, cloth, sleeve, longPants) {
  const m = new THREE.MeshStandardMaterial({ map: HUM.tex[texKey], roughness: 0.75, metalness: 0 });
  m.userData.u = {
    uCloth: { value: cloth.map((c) => new THREE.Color(c)) },
    uSleeve: { value: sleeve ? 1 : 0 },
    uLong: { value: longPants ? 1 : 0 },
    uJacket: { value: new THREE.Vector4(0, 0, 0, 0) },
    uBelt: { value: new THREE.Vector4(0.25, 0.16, 0.1, 0) },
    uSole: { value: new THREE.Color(0xf2f2f2) }
  };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, m.userData.u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aReg; varying float vReg; varying vec3 vBind;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvReg = aReg; vBind = position;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform vec3 uCloth[6]; uniform float uSleeve; uniform float uLong; uniform vec4 uJacket; uniform vec4 uBelt; uniform vec3 uSole; varying float vReg; varying vec3 vBind;'
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        int rg = int(vReg + 0.5);
        bool cloth = rg > 0 && !(rg == 2 && uSleeve < 0.5) && !(rg == 4 && uLong < 0.5);
        if (uJacket.a > 0.5 && (rg == 1 || rg == 2)) cloth = true;
        if (cloth) { vec3 cc = rg == 1 ? uCloth[1] : rg == 2 ? uCloth[2] : rg == 3 ? uCloth[3] : rg == 4 ? uCloth[4] : uCloth[5];
          float grain = 0.9 + 0.1 * fract(sin(dot(floor(vMapUv * 256.0), vec2(12.99, 78.23))) * 43758.5);
          if (uJacket.a > 0.5 && (rg == 2 || (rg == 1 && !(abs(vBind.x) < 0.075 && vBind.z > 0.0)))) { cc = uJacket.rgb; if (rg == 1 && abs(abs(vBind.x) - 0.08) < 0.008 && vBind.z > 0.0) cc *= 0.6; }
          if ((rg == 3) && uBelt.a > 0.0 && abs(vBind.y - uBelt.a) < 0.028) { cc = uBelt.rgb; grain = 1.0; }
          if (rg == 3 || rg == 4) grain *= 0.94 + 0.06 * sin(vBind.x * 900.0 + vBind.y * 40.0);
          if (rg == 5 && vBind.y < 0.035) cc = uSole;
          diffuseColor.rgb = cc * grain; }`
      );
  };
  m.customProgramCacheKey = () => 'jetaSkin';
  if (USE_GPU) {
    gpuSkinProps(m); // v1.4.46: the per-person values, read when drawn
    gpuLazy(m, gpuSkin); // v1.4.44
  }
  return m;
}
// v1.0.0: a height in metres drawn from the real spread (Jonay's table, % per 8 cm band from under 152 cm to 192 cm and up)
const HEIGHTS = { m: [0, 0.8, 8, 30, 45, 14, 2.2], f: [5, 21, 38, 26, 8, 1.7, 0.3] };
function realHeight(fem) {
  const t = HEIGHTS[fem ? 'f' : 'm'],
    tot = t.reduce((a, b) => a + b, 0);
  let r = Math.random() * tot,
    i = 0;
  while (i < t.length - 1 && r >= t[i]) {
    r -= t[i];
    i++;
  }
  const lo = i === 0 ? 146 : 144 + 8 * i,
    hi = i === t.length - 1 ? 198 : lo + 8;
  return (lo + Math.random() * (hi - lo)) / 100;
}
function makeHumanSkinned(o = {}) {
  const { fem, B, root, body, bones, skeleton } = makeHumanSkinnedPart1(o);
  // appearance
  const skinCol = o.skin ?? pick(SKIN);
  const { shirt, pants, shoes, sleeve, longP, mat } = makeHumanSkinnedPart2(skinCol, o, B, fem);
  let { hairCol, bodyMesh, head, spine, hs, bone } = makeHumanSkinnedPart3(o, bones, fem, body, B, mat, skeleton);
  const { attachTo, eyeY } = makeHumanSkinnedPart4(fem, o, body, bone);
  makeHumanSkinnedPart5(o, eyeY, attachTo, bone, body);
  let { bt, teen, oldK, slimK } = makeHumanSkinnedPart6(o, bodyMesh, bones, fem, body);
  const { mixer, act, dummy } = makeHumanSkinnedPart7(slimK, teen, head, oldK, o, body, bones, root);
  const look = {
    female: fem,
    skin: skinCol,
    shirt,
    pants,
    shoes,
    sleeve,
    longP,
    hair: hairCol,
    hairStyle: hs,
    cap: o.cap,
    jacket: o.jacket,
    beard: !!o.beard,
    glasses: o.glasses,
    beanie: o.beanie,
    sole: o.sole,
    fat: o.fat,
    thin: o.thin,
    build: bt
  };
  ACTORS.set(root, { r: 170, dr: 40, thr: 0.07, sd: 25, body: bodyMesh, bodyHi: bodyMesh && bodyMesh.geometry }); // v1.0.0: not drawn past 170 m (about 10 pixels tall at 1080p), small parts not past 40 m; v1.4.44: no shadow past 25 m (sd)
  const H = {
    look,
    root,
    body,
    skinned: true,
    skeleton,
    mixer,
    act,
    cur: null,
    head,
    torso: spine,
    hips: new THREE.Object3D(),
    armL: dummy(),
    armR: dummy(),
    legL: dummy(),
    legR: dummy(),
    phase: Math.random() * 6,
    pose: 'walk',
    female: fem,
    oneShot: 0
  };
  play(H, 'Idle_Loop', 0);
  mixer.update(Math.random() * 2);
  return H;
}
/** (v1.1.7, code quality) part of makeHumanSkinned */
function makeHumanSkinnedPart7(slimK, teen, head, oldK, o, body, bones, root) {
  if (slimK > 0)
    for (const n of ['spine_01', 'spine_02', 'pelvis']) {
      const b = bones.find((x) => x.name === n);
      b.scale.set(1 - 0.06 * slimK, 1, 1 - 0.07 * slimK);
    }
  if (teen) head.scale.setScalar(1 + 0.06 * teen);
  if (oldK > 0.5 && o.hair === undefined)
    for (const c of root.children)
      c.traverse((m) => {
        if (m.isMesh && m.material && m.material.alphaTest > 0) m.material.color.set(pick([0x8c8c8c, 0xd9d4cc, 0xb0aca5]));
      });
  const mixer = new THREE.AnimationMixer(body);
  const actions = {};
  const act = (n) => {
    if (!actions[n]) {
      const a = mixer.clipAction(HUM.clips[n]);
      if (/Death|Punch|Hit|Jump_Start|Jump_Land|Interact/.test(n)) {
        a.setLoop(THREE.LoopOnce);
        a.clampWhenFinished = true;
      }
      actions[n] = a;
    }
    return actions[n];
  };
  const dummy = () => ({ p: new THREE.Object3D(), j: new THREE.Object3D() });
  return { mixer, act, dummy };
}
/** (v1.1.7, code quality) part of makeHumanSkinned: build: the base bodies are superheroes, so narrow them and vary height */
function makeHumanSkinnedPart6(o, bodyMesh, bones, fem, body) {
  // build: the base bodies are superheroes, so narrow them and vary height
  // body type: mix of our morphs (normal / fat / teen / old) on the "superhero" base; old call sites pass fat / thin
  let bt = o.build;
  // only street people get a random body (o.random); the player, mission and story characters are medium build
  if (!bt) {
    if (o.fat) bt = { fat: rnd(0.6, 1), normal: 0.6 };
    else if (o.thin) bt = { normal: 1, teen: 0.5 };
    else if (!o.random) bt = { normal: 0.7 };
    else {
      const roll = Math.random();
      // Skip the XXL interval for riders, keeping the relative weights of the remaining body shapes.
      let r = roll;
      if (o.excludeXXL) {
        r *= 0.98;
        if (r >= 0.86) r += 0.02;
      }
      bt =
        r < 0.02
          ? { slim: rnd(0.5, 0.7) }
          : r < 0.08
            ? { slim: rnd(0.2, 0.5) }
            : /* v1.0.2 (Jonay: «los delgados son demasiado delgados y deformados; las cabezas no se adelgazan tanto»): milder slim, no super-slim */ r <
                0.64
              ? { normal: rnd(0.5, 1), fat: rnd(0, 0.35) }
              : r < 0.7
                ? { normal: rnd(0, 0.3) }
                : r < 0.82
                  ? { normal: 0.6, fat: rnd(0.5, 1) }
                  : r < 0.86
                    ? { normal: 0.6, fat: 1, xfat: rnd(0.4, 1) }
                    : r < 0.88
                      ? { normal: 0.6, fat: 1, xfat: 1, sfat: rnd(0.5, 1) }
                      : r < 0.95
                        ? { old: rnd(0.6, 1), normal: 0.6, fat: rnd(0, 0.4) }
                        : { teen: 1, normal: 0.4 };
    }
  }
  if (bt.size && BODY_SIZES[bt.size]) bt = { ...BODY_SIZES[bt.size], ...bt };
  if (bodyMesh && bodyMesh.morphTargetInfluences)
    MORPHS.filter((n) => HUM.d.bodies[fem ? 'f' : 'm'].morph?.[n]).forEach((n, i) => {
      bodyMesh.morphTargetInfluences[i] = bt[n] || 0;
    });
  const teen = bt.teen || 0,
    fatK = (bt.fat || 0) + 0.6 * (bt.xfat || 0) + 0.7 * (bt.sfat || 0),
    oldK = bt.old || 0,
    slimK = (bt.slim || 0) + (bt.sslim || 0);
  const w = o.thin ? 0.8 : rnd(0.86, 0.92) + 0.08 * Math.min(fatK, 1) + 0.05 * Math.max(0, fatK - 1);
  bones[0].scale.set(
    w,
    o.thin ? 0.9 : 1,
    1
  ); /* v1.0.2: only narrower, no longer shorter too (the height comes from realHeight) */ /* narrower shoulders than the superhero */
  // v1.0.0 (Jonay, 3-nov, with a table of heights: «ahora son más gordos o flacos, pero no más altos o bajos»): the height
  // comes from the real spread for men and women (realHeight); the root bone's narrowing (w) also shortened them, so
  // the scale makes up for it. Teens are 10 % shorter, old people 2 %. A given o.scale (mission people) stays as it was.
  const s =
    o.scale ?? (realHeight(fem) * (1 - 0.1 * teen) * (1 - 0.02 * oldK)) / (((fem ? 1.656 : 1.699) + 0.11) * (o.thin ? 0.9 : 1) * (fem ? 0.97 : 1));
  body.scale.setScalar(s * (fem ? 0.97 : 1) * HUMAN_SCALE); // v1.2.8: every person 5 % smaller (HUMAN_SCALE, 06_actors.js)
  if (fatK > 0.5)
    for (const n of ['spine_01', 'spine_02', 'pelvis']) {
      const b = bones.find((x) => x.name === n);
      b.scale.set(1 + 0.08 * fatK, 1, 1 + 0.1 * fatK);
    }
  return { bt, teen, oldK, slimK };
}
/** (v1.1.7, code quality) part of makeHumanSkinned */
function makeHumanSkinnedPart5(o, eyeY, attachTo, bone, body) {
  if (o.beanie) {
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), M(o.beanie, 0.95));
    b2.position.set(0, eyeY + 0.035, 0.0);
    b2.scale.set(1, 1.05, 1.08);
    attachTo('Head', b2);
  }
  if (o.cane) {
    const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.9, 6), M(0x4a2c17, 0.7));
    const hp = new THREE.Vector3();
    bone('hand_r').getWorldPosition(hp);
    body.worldToLocal(hp);
    c2.position.set(hp.x - 0.05, hp.y - 0.45, hp.z + 0.02);
    attachTo('hand_r', c2);
  }
  if (o.bag) {
    const bg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.14), M(o.bag, 0.85));
    bg.position.set(0, 1.32, -0.22);
    attachTo('spine_03', bg);
  }
  if (o.chain) {
    const ch = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.006, 6, 20), M(0xd9b44a, 0.25, 0.95));
    ch.rotation.x = Math.PI / 2 - 0.35;
    ch.position.set(0, 1.47, 0.045);
    attachTo('spine_03', ch);
  }
}
/** (v1.1.7, code quality) part of makeHumanSkinned */
function makeHumanSkinnedPart4(fem, o, body, bone) {
  const attachTo = (bn, obj) => {
    body.add(obj);
    obj.updateMatrixWorld(true);
    bone(bn).attach(obj);
    obj.traverse((m) => {
      if (m.isMesh) m.castShadow = true;
    });
    return obj;
  };
  const eyeY = fem ? 1.656 : 1.699,
    eyeZ = fem ? 0.075 : 0.083;
  if (o.glasses) {
    const g2 = new THREE.Group();
    const fm = M(o.glasses === 'sun' ? 0x111111 : 0x3a2a1a, 0.4, 0.5);
    const lens = new THREE.MeshStandardMaterial({
      color: o.glasses === 'sun' ? 0x0d1418 : 0xbfd6e0,
      roughness: 0.05,
      metalness: 0.6,
      transparent: o.glasses !== 'sun',
      opacity: 0.45
    });
    for (const sx of [-1, 1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0035, 6, 16), fm);
      ring.position.set(sx * 0.031, 0, 0);
      g2.add(ring);
      const l = new THREE.Mesh(new THREE.CircleGeometry(0.021, 16), lens);
      l.position.set(sx * 0.031, 0, 0.001);
      g2.add(l);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.004, 0.1), fm);
      arm.position.set(sx * 0.056, 0.004, -0.05);
      g2.add(arm);
    }
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.004, 0.004), fm);
    g2.add(br);
    g2.position.set(0, eyeY, eyeZ + 0.022);
    attachTo('Head', g2);
  }
  if (o.watch) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.03, 12), M(0x222222, 0.3, 0.6));
    const hp = new THREE.Vector3();
    bone('hand_l').getWorldPosition(hp);
    const lp = new THREE.Vector3();
    bone('lowerarm_l').getWorldPosition(lp);
    w.position.copy(hp).lerp(lp, 0.12);
    w.rotation.z = Math.PI / 2;
    body.worldToLocal(w.position);
    w.scale.set(1.1, 1, 1);
    const wp = w.position.clone();
    attachTo('lowerarm_l', w);
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 12), M(o.watch, 0.2, 0.9));
    face.position.copy(wp);
    /* v0.62: was copied after attach (bone-local), so the dial floated ~1 m from the arm */ face.position.y += 0.03;
    attachTo('lowerarm_l', face);
  }
  return { attachTo, eyeY };
}
/** (v1.1.7, code quality) part of makeHumanSkinned: hairstyle(s) rigidly on the head bone */
function makeHumanSkinnedPart3(o, bones, fem, body, B, mat, skeleton) {
  const hairCol = o.hair ?? pick(HCOL.hair);
  let bodyMesh = null;
  for (const p of B.parts) {
    let m;
    if (p.k === 'body') m = mat;
    else if (p.k === 'eyes') m = new THREE.MeshStandardMaterial({ map: HUM.tex.eye, roughness: 0.3 });
    else
      m = new THREE.MeshStandardMaterial({ map: HUM.tex[fem ? 'h2' : 'h1'], color: hairCol, alphaTest: 0.4, roughness: 0.9, side: THREE.DoubleSide });
    const sm = new THREE.SkinnedMesh(p.geo, m);
    if (p.k === 'body') bodyMesh = sm;
    sm.bind(skeleton, new THREE.Matrix4());
    sm.castShadow = p.k === 'body';
    sm.frustumCulled = false;
    body.add(sm);
  }
  const head = bones.find((b) => b.name === 'Head');
  const spine = bones.find((b) => b.name === 'spine_02');
  // hairstyle(s) rigidly on the head bone
  const styles = fem ? ['Hair_Long', 'Hair_Buns', 'Hair_BuzzedFemale', 'Hair_Long'] : ['Hair_SimpleParted', 'Hair_Buzzed', 'Hair_SimpleParted', null];
  const hs = o.hairStyle !== undefined ? o.hairStyle : pick(styles);
  const hairMat = (k) =>
    new THREE.MeshStandardMaterial({ map: HUM.tex[HUM.hairs[k].t], color: hairCol, alphaTest: 0.4, roughness: 0.85, side: THREE.DoubleSide });
  if (hs && HUM.hairs[hs] && !o.cap) {
    const h = new THREE.Mesh(HUM.hairs[hs].geo, hairMat(hs));
    h.castShadow = true;
    head.add(h);
  }
  if (!fem && (o.beard ?? Math.random() < 0.3)) {
    const h = new THREE.Mesh(HUM.hairs.Hair_Beard.geo, hairMat('Hair_Beard'));
    head.add(h);
  }
  if (o.cap) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(o.cap, 0.8));
    cap.position.set(0, 0.11, 0.01);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.1), M(o.cap, 0.8));
    visor.position.set(0, 0.11, 0.1);
    head.add(cap, visor);
    if (hs === 'Hair_Long' && HUM.hairs[hs]) {
      const h = new THREE.Mesh(HUM.hairs[hs].geo, hairMat(hs));
      head.add(h);
    }
  }
  // accessories, modelled in the rest pose (model space: +z = front, y up) and attached to the right bone
  body.updateMatrixWorld(true);
  const bone = (n) => bones.find((x) => x.name === n);
  return { hairCol, bodyMesh, head, spine, hs, bone };
}
/** (v1.1.7, code quality) part of makeHumanSkinned */
function makeHumanSkinnedPart2(skinCol, o, B, fem) {
  const sc = new THREE.Color(skinCol);
  const darkSkin = sc.r + sc.g + sc.b < 1.65;
  const shirt = o.shirt ?? pick(HCOL.shirt),
    pants = o.pants ?? pick(HCOL.pants),
    shoes = o.shoes ?? pick(HCOL.shoes);
  const sleeve = o.sleeve ?? Math.random() < 0.4,
    longP = o.longPants ?? Math.random() < 0.72;
  const texKey = B.tex[darkSkin ? 0 : 1] + (o.hd && !fem ? 'h' : '');
  const mat = skinMaterial(HUM.tex[texKey] ? texKey : B.tex[darkSkin ? 0 : 1], [0, shirt, shirt, pants, pants, shoes], sleeve, longP);
  if (o.jacket !== undefined) {
    const jc = new THREE.Color(o.jacket);
    mat.userData.u.uJacket.value.set(jc.r, jc.g, jc.b, 1);
  }
  if (longP && (o.belt ?? !fem)) mat.userData.u.uBelt.value.w = fem ? 1.045 : 1.062;
  if (o.sole !== undefined) mat.userData.u.uSole.value.set(o.sole);
  return { shirt, pants, shoes, sleeve, longP, mat };
}
/** (v1.1.7, code quality) part of makeHumanSkinned: skeleton (own bones per person) */
function makeHumanSkinnedPart1(o) {
  const fem = o.female ?? (o.longHair ? true : Math.random() < 0.5);
  const B = HUM.bodies[fem ? 'f' : 'm'];
  const root = new THREE.Group();
  root.userData.noMerge = true;
  /* v0.77: never fused (05w_optimiza.js) */ const body = new THREE.Group();
  root.add(body);
  // skeleton (own bones per person)
  const bones = HUM.d.skel.map((s) => {
    const b = new THREE.Bone();
    b.name = s.n;
    b.position.fromArray(s.t);
    b.quaternion.fromArray(s.r);
    return b;
  });
  HUM.d.skel.forEach((s, i) => {
    if (s.p >= 0) bones[s.p].add(bones[i]);
    else body.add(bones[i]);
  });
  const skeleton = new THREE.Skeleton(bones, B.inv);
  return { fem, B, root, body, bones, skeleton };
}
function play(H, name, fade = 0.25, ts = 1) {
  const a = H.act(name);
  a.timeScale = ts;
  if (H.cur === name) return a;
  const prev = H.cur ? H.act(H.cur) : null;
  a.reset();
  a.setEffectiveWeight(1);
  a.play();
  if (prev && fade > 0) prev.crossFadeTo(a, fade, false);
  else if (prev) prev.stop();
  H.cur = name;
  return a;
}
function animHumanSkinned(H, dt, speed, state) {
  if (H.oneShot > 0) {
    H.oneShot -= dt;
    H.mixer.update(dt);
    return;
  }
  let want,
    ts = 1;
  if (state === 'down') want = 'Death01';
  else if (state === 'air') want = 'Jump_Loop';
  else if (H.pose === 'sit') want = 'Sitting_Idle_Loop';
  else if (H.pose === 'ride') want = 'Driving_Loop';
  else if (H.pose === 'talk') want = 'Idle_Talking_Loop';
  else if (H.pose === 'dance') want = 'Dance_Loop';
  else if (speed > 6) {
    want = 'Sprint_Loop';
    ts = clamp(speed / 7.5, 0.7, 1.4);
  } else if (speed > 2.6) {
    want = 'Jog_Fwd_Loop';
    ts = clamp(speed / 3.6, 0.7, 1.4);
  } else if (speed > 0.15) {
    want = 'Walk_Loop';
    ts = clamp(speed / 1.35, 0.5, 1.6);
  } else want = 'Idle_Loop';
  H.phase += dt * (speed > 0.15 ? 2.2 + speed * 1.25 : 0);
  play(H, want, want === 'Death01' ? 0.15 : 0.25).timeScale = ts;
  if (H.pose === 'ride' && H.moto) {
    const steer = H.moto.steering.quaternion.y;
    const tuck = H.moto.tuck || 0;
    if (H.moto.lastSteer === undefined || Math.abs(steer - H.moto.lastSteer) > 0.002 || Math.abs(tuck - (H.moto.lastTuck || 0)) > 0.008) {
      H.moto.lastSteer = steer;
      H.moto.lastTuck = tuck;
      if (!H.moto.basePose) {
        const driving = H.act(want);
        driving.time = 0;
        H.mixer.update(0);
        H.moto.basePose = H.skeleton.bones.map((bone) => [bone, bone.position.clone(), bone.quaternion.clone()]);
      }
      restoreMotoPose(H);
      rideMoto(H);
    }
  } else H.mixer.update(dt);
}
// Fit the existing seated animation to the Blender seat, grips and footrests.
function aimMotoBone(bone, child, target) {
  const parent = bone.parent;
  const from = parent.worldToLocal(child.getWorldPosition(new THREE.Vector3())).sub(bone.position).normalize();
  const to = parent.worldToLocal(target.clone()).sub(bone.position).normalize();
  const turn = new THREE.Quaternion().setFromUnitVectors(from, to);
  bone.quaternion.premultiply(turn);
  bone.updateWorldMatrix(false, true);
}

function bendMotoLimb([upper, lower, end], target, pole) {
  const start = upper.getWorldPosition(new THREE.Vector3());
  const middle = lower.getWorldPosition(new THREE.Vector3());
  const finish = end.getWorldPosition(new THREE.Vector3());
  const a = start.distanceTo(middle),
    b = middle.distanceTo(finish);
  const dir = target.clone().sub(start);
  const distance = clamp(dir.length(), Math.abs(a - b) + 0.001, a + b - 0.001);
  dir.normalize();
  const projected = (a * a - b * b + distance * distance) / (2 * distance);
  pole.addScaledVector(dir, -pole.dot(dir)).normalize();
  middle
    .copy(start)
    .addScaledVector(dir, projected)
    .addScaledVector(pole, Math.sqrt(Math.max(0, a * a - projected * projected)));
  aimMotoBone(upper, lower, middle);
  aimMotoBone(lower, end, target);
}

function setMotoBoneWorldRotation(bone, rotation) {
  bone.quaternion.copy(bone.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(rotation));
  bone.updateWorldMatrix(false, true);
}

function gripMotoHandle(grip, hand, direction, bikeRotation) {
  const desired = bikeRotation.clone().multiply(direction).multiply(grip.rest);
  setMotoBoneWorldRotation(hand, desired);
  for (const [index, finger] of grip.fingers.entries()) {
    const bend = grip.flex[index];
    finger.quaternion.copy(grip.restDigits[index]).multiply(bend);
  }
}

function rideMoto(H) {
  if (!H.rb) {
    const by = (name) => H.skeleton.bones.find((bone) => bone.name === name);
    const chain = (names, side) => names.map((name) => by(name + '_' + side));
    const bind = (bone) => H.skeleton.boneInverses[H.skeleton.bones.indexOf(bone)].clone().invert();
    const grips = ['l', 'r'].map((side, i) => {
      const hand = by('hand_' + side);
      const rest = new THREE.Quaternion().setFromRotationMatrix(bind(hand));
      const chirality = i === 0 ? 1 : -1;
      // In the T-pose the fingers point sideways and the palm faces down.
      const turn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (-chirality * Math.PI) / 2);
      rest.premultiply(turn);
      const fingers = ['index', 'middle', 'ring', 'pinky'].flatMap((finger) => ['01', '02', '03'].map((n) => by(finger + '_' + n + '_' + side)));
      const restDigits = fingers.map((bone) => new THREE.Quaternion().setFromRotationMatrix(bind(bone.parent).invert().multiply(bind(bone))));
      // Each finger has a different bone frame. Store its bend in that frame below.
      const flex = fingers.map((bone, index) => {
        const world = new THREE.Quaternion().setFromRotationMatrix(bind(bone));
        const local = new THREE.Vector3(0, 0, -chirality).applyQuaternion(world.invert());
        return new THREE.Quaternion().setFromAxisAngle(local, [0.86, 1.13, 0.76][index % 3]);
      });
      const palm = new THREE.Vector3()
        .setFromMatrixPosition(bind(by('middle_01_' + side)))
        .sub(new THREE.Vector3().setFromMatrixPosition(bind(hand)));
      const ankle = by('foot_' + side);
      const toe = by('ball_' + side);
      const ankleBind = bind(ankle);
      const footRest = new THREE.Quaternion().setFromRotationMatrix(ankleBind);
      const anklePoint = new THREE.Vector3().setFromMatrixPosition(ankleBind);
      const sole = new THREE.Vector3().setFromMatrixPosition(bind(toe));
      sole.y = -0.006;
      const arm = chain(['upperarm', 'lowerarm', 'hand'], side);
      return {
        rest,
        fingers,
        restDigits,
        flex,
        palm: palm.applyQuaternion(turn),
        arm,
        lengths: arm.map((b) => b.position.clone()),
        footRest,
        soleToAnkle: anklePoint.sub(sole)
      };
    });
    H.rb = {
      grips,
      pelvis: by('pelvis'),
      spine: by('spine_01'),
      chest: by('spine_02'),
      neck: by('neck_01'),
      arms: grips.map((grip) => grip.arm),
      legs: ['l', 'r'].map((s) => chain(['thigh', 'calf', 'foot'], s))
    };
  }
  const { anchors, steering, posture, tuck = 0 } = H.moto;
  const { pelvis, spine, chest, neck, arms, legs, grips } = H.rb;
  const bike = H.root.parent;
  // The renderer may suspend transforms for culled traffic; pose fitting needs their current world matrices.
  bike.matrixWorldAutoUpdate = true;
  H.root.matrixWorldAutoUpdate = true;
  H.root.updateWorldMatrix(true, true);
  const seat = new THREE.Vector3(...anchors.ASIENTO_PILOTO);
  const scale = H.body.scale.y;
  const sport = posture >= 0.39;
  if (sport) seat.z += 0.05;
  seat.z -= (sport ? 0.105 : 0.065) * tuck;
  const barTurn = steering.quaternion.y;
  seat.z += 0.12 * Math.abs(barTurn);
  const hipClearance = (H.female ? 0.071 : 0.064) + 0.016 * Math.min(1, H.look.build?.fat || 0);
  seat.y += hipClearance * scale - 0.018 * tuck;
  H.root.position.add(seat.clone().sub(bike.worldToLocal(pelvis.getWorldPosition(new THREE.Vector3()))));
  H.root.updateWorldMatrix(false, true);
  const leanLimit = sport ? 0.94 + 0.33 * tuck : 0.81 + 0.13 * tuck;
  const lean = Math.min(leanLimit, posture + Math.max(0, 0.99 - scale) * 0.7 + (sport ? 0.19 : 0) + (sport ? 0.49 : 0.33) * tuck);
  const orient = (bone, next, direction) =>
    aimMotoBone(bone, next, bone.getWorldPosition(new THREE.Vector3()).add(direction.transformDirection(bike.matrixWorld)));
  const pivot = new THREE.Vector3(...anchors.PIVOTE_DIRECCION);
  const bikeRotation = bike.getWorldQuaternion(new THREE.Quaternion());
  const wrists = arms.map((_, i) => {
    const grip = grips[i];
    const hand = new THREE.Vector3(...anchors[i === 0 ? 'MANO_D' : 'MANO_I']);
    hand.sub(grip.palm.clone().multiplyScalar(scale));
    hand.z += 0.009;
    hand.y += 0.02;
    return bike.localToWorld(hand.sub(pivot).applyQuaternion(steering.quaternion).add(pivot));
  });
  // Shorter riders incline their torso only as far as needed to reach the rotating bars.
  const armReach = arms.map(([shoulder, elbow, wrist]) => {
    const joint = elbow.getWorldPosition(new THREE.Vector3());
    return joint.distanceTo(shoulder.getWorldPosition(new THREE.Vector3())) + joint.distanceTo(wrist.getWorldPosition(new THREE.Vector3()));
  });
  const baseChest = chest.quaternion.clone();
  for (let angle = lean; ; angle += 0.08) {
    chest.quaternion.copy(baseChest);
    if (posture >= 0.39) orient(pelvis, spine, new THREE.Vector3(0, Math.cos(angle * 0.42), Math.sin(angle * 0.42)));
    orient(spine, chest, new THREE.Vector3(0, Math.cos(angle), Math.sin(angle)));
    const chestLean = angle * 0.8 + (sport ? 0.36 : 0.18) * tuck;
    orient(chest, neck, new THREE.Vector3(0, Math.cos(chestLean), Math.sin(chestLean)));
    if (Math.abs(barTurn) > 0.0001) {
      // Twist around the spine rather than leaving the outside shoulder behind the bar.
      const rotation = chest.getWorldQuaternion(new THREE.Quaternion());
      const up = neck.getWorldPosition(new THREE.Vector3()).sub(chest.getWorldPosition(new THREE.Vector3())).normalize();
      setMotoBoneWorldRotation(chest, new THREE.Quaternion().setFromAxisAngle(up, 1.8 * barTurn).multiply(rotation));
    }
    if (
      angle >= leanLimit ||
      arms.every(([shoulder], i) => shoulder.getWorldPosition(new THREE.Vector3()).distanceTo(wrists[i]) < armReach[i] - 0.014)
    )
      break;
  }
  // Use the seated clip's forward gaze as the reference, then extend the neck along the upper spine.
  orient(neck, H.head, new THREE.Vector3(0, 1, 0.04));
  const forwardHead = H.head.getWorldQuaternion(new THREE.Quaternion());
  // Both links contribute to the visible neck. The base of the neck starts high above the clavicles.
  // Lower it within the upper torso and bring the head closer, without moving or scaling the shoulders.
  neck.position.multiplyScalar(0.84);
  neck.updateWorldMatrix(false, true);
  const neckBase = neck.getWorldPosition(new THREE.Vector3());
  const spineDirection = neckBase.clone().sub(chest.getWorldPosition(new THREE.Vector3()));
  aimMotoBone(neck, H.head, neckBase.clone().add(spineDirection));
  H.head.position.multiplyScalar(0.55);
  const axis = new THREE.Vector3(1, 0, 0).applyQuaternion(bikeRotation);
  const pitch = new THREE.Quaternion().setFromAxisAngle(axis, 0.19 + 0.34 * tuck);
  setMotoBoneWorldRotation(H.head, pitch.multiply(forwardHead));
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? 1 : -1;
    const suffix = side > 0 ? '_D' : '_I';
    const grip = grips[i];
    const ankle = legs[i][2];
    const support = new THREE.Vector3(...anchors['PIE' + suffix]);
    const footAngle = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), side * 0.1);
    const foot = support.clone().add(grip.soleToAnkle.clone().multiplyScalar(scale).applyQuaternion(footAngle));
    foot.y += 0.004;
    bendMotoLimb(legs[i], bike.localToWorld(foot), new THREE.Vector3(side * 0.65, 0, 1).transformDirection(bike.matrixWorld));
    setMotoBoneWorldRotation(ankle, bikeRotation.clone().multiply(footAngle).multiply(grip.footRest));

    const target = wrists[i];
    const direction = new THREE.Vector3(side * 0.48, -1, -0.5).transformDirection(bike.matrixWorld);
    const turn = steering.quaternion;
    // Reach via the shoulder first. Only stretch the upper arm and forearm for the small remainder.
    const [shoulder, elbow, wrist] = grip.arm;
    const origin = shoulder.getWorldPosition(new THREE.Vector3());
    const delta = target.clone().sub(origin);
    const distance = delta.length();
    const shortfall = Math.max(0, distance - armReach[i] + 0.021);
    if (shortfall > 0) {
      const shift = Math.min(0.095, shortfall * 0.8);
      shoulder.position.copy(shoulder.parent.worldToLocal(origin.addScaledVector(delta.normalize(), shift)));
      shoulder.updateWorldMatrix(false, true);
      const scale = 1 + (shortfall - shift) / armReach[i];
      elbow.position.copy(grip.lengths[1]).multiplyScalar(scale);
      wrist.position.copy(grip.lengths[2]).multiplyScalar(scale);
    }
    bendMotoLimb(arms[i], target, direction);
    gripMotoHandle(grip, arms[i][2], turn, bikeRotation);
  }
}
function punchSkinned(H) {
  const n = H.lastPunch === 'Punch_Jab' ? 'Punch_Cross' : 'Punch_Jab';
  H.lastPunch = n;
  const a = play(H, n, 0.08, 1.5);
  a.reset();
  a.play();
  H.oneShot = (HUM.clips[n].duration / 1.5) * 0.8;
}
function restoreMotoPose(human) {
  if (!human.moto?.basePose) return;
  for (const [bone, position, rotation] of human.moto.basePose) {
    bone.position.copy(position);
    bone.quaternion.copy(rotation);
  }
}

function animateMotoRider(human, speed, dt) {
  if (human.moto) {
    const progress = clamp((speed * 3.6 - 100) / 78, 0, 1);
    const target = progress * progress * (3 - 2 * progress);
    human.moto.tuck = lerp(human.moto.tuck || 0, target, 1 - Math.exp(-5 * dt));
  }
  animHuman(human, dt, 0);
}

function hitSkinned(H) {
  const n = Math.random() < 0.5 ? 'Hit_Chest' : 'Hit_Head';
  const a = play(H, n, 0.05, 1.2);
  a.reset();
  a.play();
  H.oneShot = HUM.clips[n].duration / 1.2;
}
// ---- pools (audit P0.2): street people are built while the game loads and reused, never created or thrown away
// during play (no stutter when they appear, no memory growing while you walk around)
const HPOOL = { ped: [], can: [], cop: [] };
function takeHuman(kind, make, fits) {
  const pool = HPOOL[kind];
  const available = fits && pool ? pool.filter(fits) : pool;
  const human = available?.length ? available[Math.floor(Math.random() * available.length)] : make();
  if (available?.length) pool.splice(pool.indexOf(human), 1);
  human.root.visible = true;
  return human;
}
function releaseHuman(kind, H) {
  if (H.root.parent) H.root.parent.remove(H.root);
  const l = HPOOL[kind];
  if (!l || l.length > 60) return;
  H.oneShot = 0;
  H.pose = 'walk';
  H.root.rotation.set(0, 0, 0);
  if (H.skinned) {
    H.mixer.stopAllAction();
    H.cur = null;
    play(H, 'Idle_Loop', 0);
    H.mixer.update(0.01);
  }
  l.push(H);
}
function preloadHumans(nPed, nCan, nCop, makers) {
  if (HUM) for (const k in HUM.tex) renderer.initTexture(HUM.tex[k]);
  for (let i = 0; i < nPed; i++) HPOOL.ped.push(makers.ped());
  for (let i = 0; i < nCan; i++) HPOOL.can.push(makers.can());
  for (let i = 0; i < nCop; i++) HPOOL.cop.push(makers.cop());
  // a few of them in the scene (out of sight, under the map) for the shader-compile step, with every clip bound once
  const warm = [HPOOL.ped[0], HPOOL.ped[1], HPOOL.can[0], HPOOL.cop[0]].filter(Boolean);
  for (const H of warm) {
    if (H.skinned) {
      for (const n in HUM.clips) {
        const a = H.act(n);
        a.play();
        a.setEffectiveWeight(0);
      }
      H.mixer.update(0.016);
      H.mixer.stopAllAction();
      H.cur = null;
      play(H, 'Idle_Loop', 0);
    }
    H.root.position.set(0, -800, 0);
    scene.add(H.root);
  }
  HPOOL._warm = warm;
}
function preloadDone() {
  for (const H of HPOOL._warm || []) if (H.root.parent) H.root.parent.remove(H.root);
  HPOOL._warm = null;
}
function makeHuman(o = {}) {
  return HUM && !o.legacy ? makeHumanSkinned(o) : makeHumanLegacy(o);
}
function animHuman(H, dt, speed, state = 'ground') {
  if (H.skinned) animHumanSkinned(H, dt, speed, state);
  else animHumanLegacy(H, dt, speed, state);
}
