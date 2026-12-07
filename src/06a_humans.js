// ============ personajes con esqueleto (Quaternius Universal Base Characters + Universal Animation Library, CC0) ============
// Rig, animations, accessories and approved body and clothing meshes.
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
      parts: B.parts.map((p) => ({ k: p.k, geo: geoOf(p, true) })),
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
  return { d, tex, bodies, hairs, clips, bin };
})();
const HCOL = {
  shirt: [0xf2f2f2, 0x1b1b1b, 0x2b4c7e, 0xb3261e, 0x3c7a4a, 0xe8c547, 0x7b5aa6, 0xd77a2d, 0x8a8f96, 0x2f9c95, 0xf0a3b5, 0x5b3a29, 0x13294b, 0xc9b38f],
  pants: [0x2b3a55, 0x1d1d1f, 0x3a4d6b, 0x6b5a42, 0x8b8f94, 0x2d3b2a, 0xc9b38f, 0x4a4a4a, 0x7b2d2d],
  shoes: [0xeeeeee, 0x111111, 0x5a3b22, 0x2b3a55, 0xb3261e, 0x8a8f96],
  hair: [0x1a1410, 0x2e1f14, 0x4a3020, 0x6b4a2b, 0x9c7a4a, 0xc9a86a, 0x8c8c8c, 0xd9d4cc, 0x101010, 0x7a2e18]
};
// v1.4.44 (FPS: each body is ~12.600 triangles, drawn whole up to 170 m): a light version of each body geometry, made once
// by joining the vertices closer than 3 cm (by clothing region: aReg, so the colours of the clothes keep their edges),
// keeping the skeleton weights and UVs. actorCull (05w_optimiza.js) uses it past 35 m, where
// 3 cm are well under a pixel at 1080p, and a lighter one (6 cm) past 70 m.
// v1.4.57: the bodies are outfits over a shared atlas (06aa_ropa.js, humanAtlas): the welding of the vertices (map and light
// attributes) is made once per atlas (its position attribute) and each outfit only gets its index; aGar (the colour of
// each garment piece) is kept apart like aReg
const HUM_LO = [new WeakMap(), new WeakMap()];
const HUM_WELD = [new WeakMap(), new WeakMap()];
function humanLoGeo(g, far = false) {
  const cache = HUM_LO[far ? 1 : 0],
    cell = far ? 0.06 : 0.03; // past 70 m, 6 cm (still under a pixel there)
  let lo = cache.get(g);
  if (lo) return lo;
  const P = g.attributes.position;
  let W = HUM_WELD[far ? 1 : 0].get(P);
  if (!W) {
    const R = g.attributes.aReg,
      G = g.attributes.aGar,
      n = P.count,
      map = new Int32Array(n),
      reps = [],
      keys = new Map();
    for (let i = 0; i < n; i++) {
      const k =
        Math.floor(P.getX(i) / cell) +
        ',' +
        Math.floor(P.getY(i) / cell) +
        ',' +
        Math.floor(P.getZ(i) / cell) +
        ',' +
        (R ? R.getX(i) : 0) +
        ',' +
        (G ? G.getX(i) : 0);
      let r = keys.get(k);
      if (r === undefined) {
        r = reps.length;
        reps.push(i);
        keys.set(k, r);
      }
      map[i] = r;
    }
    const pick = (attr) => {
      const sz = attr.itemSize,
        src = attr.array,
        dst = new src.constructor(reps.length * sz);
      for (let j = 0; j < reps.length; j++) for (let q = 0; q < sz; q++) dst[j * sz + q] = src[reps[j] * sz + q];
      return new THREE.BufferAttribute(dst, sz, attr.normalized);
    };
    const attrs = {};
    for (const k in g.attributes) attrs[k] = pick(g.attributes[k]);
    W = { map, attrs, count: reps.length };
    HUM_WELD[far ? 1 : 0].set(P, W);
  }
  const { map } = W,
    n = P.count;
  const I = g.index ? g.index.array : null,
    tri = [];
  lo = new THREE.BufferGeometry();
  const grouped = g.groups.length > 0;
  const groups = grouped ? g.groups : [{ start: 0, count: I ? I.length : n }];
  for (const { start, count, materialIndex } of groups) {
    const begin = tri.length;
    for (let t = start; t + 2 < start + count; t += 3) {
      const a = map[I ? I[t] : t],
        b = map[I ? I[t + 1] : t + 1],
        c = map[I ? I[t + 2] : t + 2];
      if (a !== b && b !== c && a !== c) tri.push(a, b, c);
    }
    if (grouped && tri.length > begin) lo.addGroup(begin, tri.length - begin, materialIndex);
  }
  for (const k in W.attrs) lo.setAttribute(k, W.attrs[k]);
  lo.setIndex(W.count < 65536 ? new THREE.Uint16BufferAttribute(tri, 1) : new THREE.Uint32BufferAttribute(tri, 1));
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
        bool cloth = rg == 1 || (rg == 2 && uSleeve >= 0.5);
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
  const skinCol = o.skin ?? pickW(HUMAN_SKIN_WEIGHTS);
  const bt = humanBuild(o);
  const { shirt, pants, shoes, sleeve, longP, mat, outfit } = makeHumanSkinnedPart2(skinCol, o, B, fem);
  const fit = humanClothing(fem, bt.size, outfit, [shirt, pants, shoes], o.sole, mat);
  let { hairCol, bodyMesh, head, spine, hs, bone } = makeHumanSkinnedPart3(o, bones, fem, body, B, mat, skeleton, fit.geometry, bt.size);
  const { attachTo, eyeY } = makeHumanSkinnedPart4(fem, o, body, bone);
  makeHumanSkinnedPart5(o, eyeY, attachTo, bone, body);
  const legacyHeight = (fem ? 1.766 * 0.97 : 1.809) * o.scale;
  const height = o.height ?? (o.scale == null ? realHeight(fem) : legacyHeight) * HUMAN_SCALE;
  body.scale.setScalar(height / fit.height);
  const { mixer, act, dummy } = makeHumanMixer(body);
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
    capStyle: o.capStyle, // (v1.4.88)
    jacket: o.jacket,
    beard: body.beard,
    glasses: o.glasses,
    beanie: o.beanie,
    sole: o.sole,
    fat: o.fat,
    thin: o.thin,
    build: bt,
    outfit
  };
  // (dr: v1.4.59: 40 → 20 m, ×2 in «alta»: eyes, brows and watch are under a pixel past 40 m; the hair stays: it is not small.
  // clothes: v1.4.57: the clothes are in the body mesh; only a skirt on a motorbike goes apart, humanMotoFootwear)
  ACTORS.set(root, actorInfo(170, 20, 0.07, 25, bodyMesh, [])); // v1.0.0: not drawn past 170 m (about 10 pixels tall at 1080p), small parts not past 40 m; v1.4.44: no shadow past 25 m (sd)
  const H = {
    look,
    root,
    body,
    skinned: true,
    fit,
    bodyMesh,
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
function makeHumanMixer(body) {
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
function makeHumanSkinnedPart3(o, bones, fem, body, B, mat, skeleton, geometry, size) {
  const hairCol = o.hair ?? pick(HCOL.hair);
  let bodyMesh = null;
  for (const p of B.parts) {
    let m;
    if (p.k === 'body') m = mat;
    else if (p.k === 'eyes') m = new THREE.MeshStandardMaterial({ map: HUM.tex.eye, roughness: 0.3 });
    else
      m = new THREE.MeshStandardMaterial({ map: HUM.tex[fem ? 'h2' : 'h1'], color: hairCol, alphaTest: 0.4, roughness: 0.9, side: THREE.DoubleSide });
    const sm = new THREE.SkinnedMesh(p.k === 'body' ? geometry : p.geo, m);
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
  body.beard = !fem && (o.beard ?? Math.random() < 0.3);
  if (body.beard) {
    const h = new THREE.Mesh(HUM.hairs.Hair_Beard.geo, hairMat('Hair_Beard'));
    head.add(h);
  }
  if (o.cap) {
    // v1.4.88 (Codex, Blender: «Gorra de Boca Papa y el Canarión»): the cap made in Blender, with its visor to the front, to a
    // side or back to front (o.capStyle: frontal, lado, reves); its cloth in the person's colour, the seams darker and the
    // lines lighter. Without the data, the old one made of a half sphere and a box
    const style = o.capStyle || 'frontal',
      cm = codexCap(style, o.cap, fem ? 'f' : 'm', size);
    if (cm) head.add(cm);
    else {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(o.cap, 0.8));
      cap.position.set(0, 0.11, 0.01);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.1), M(o.cap, 0.8));
      visor.position.set(0, 0.11, 0.1);
      head.add(cap, visor);
    }
    // v1.4.89 (Codex, «Gorras y pelo comprimido»): the hair pressed under the cap, for the same hairstyle and way of wearing
    // it (long hair, parted, buzzed, buns), with the hair's own texture; without one, the long hair as it was
    const ph = hs && HUM.hairs[hs] && codexCapHair(fem ? 'f' : 'm', size, hs, style);
    if (ph) {
      const h = new THREE.Mesh(ph, hairMat(hs));
      h.castShadow = true;
      head.add(h);
    } else if (hs === 'Hair_Long' && HUM.hairs[hs]) {
      const h = new THREE.Mesh(HUM.hairs[hs].geo, hairMat(hs));
      head.add(h);
    }
  }
  // accessories, modelled in the rest pose (model space: +z = front, y up) and attached to the right bone
  body.updateMatrixWorld(true);
  const bone = (n) => bones.find((x) => x.name === n);
  return { hairCol, bodyMesh, head, spine, hs, bone };
}
/** v1.4.95: the top of a person dressed at random: a T-shirt mostly; else a vest, and once in a while the bikini top or
 *  the gold chains */
function randomTop(fem) {
  const r = Math.random();
  if (r < 0.64) return 'Camisa';
  if (r < 0.96) return fem ? 'Tirantes' : 'Baloncesto';
  return fem ? 'Bikini' : 'Cadenas';
}
/** v1.4.95: the bottom of a person dressed at random: jeans mostly; else a skirt, leggings or denim shorts for her, shorts,
 *  fisherman's trousers or (rarely) a kilt for him */
function randomBottom(fem) {
  const r = Math.random();
  if (r < 0.62) return 'Vaqueros';
  if (fem) return r < 0.76 ? 'Falda' : r < 0.88 ? 'Leggings' : 'MinipantalonVaquero';
  return r < 0.82 ? 'Corto' : r < 0.97 ? 'PantalonPescador' : 'Kilt';
}
// v1.4.88: Codex's cap: one geometry per style (made once), three materials per colour
const CODEX_CAP = { geo: {}, mats: {}, hair: {} };
/** v1.4.89: the entry of DATA.GORRA2[kind] for this body: its size, else its sex's (normal first), else any */
function codexCapPick(kind, sx, size, rest) {
  const T = DATA.GORRA2 && DATA.GORRA2[kind];
  if (!T) return null;
  const tail = '/' + rest;
  if (T[sx + '/' + size + tail]) return sx + '/' + size + tail;
  const keys = Object.keys(T).filter((k) => k.endsWith(tail));
  return keys.find((k) => k === sx + '/normal' + tail) || keys.find((k) => k.startsWith(sx + '/')) || keys[0] || null;
}
/** v1.4.89: the hair pressed under the cap (Codex), in the head bone's frame, with its UV; null if there is none */
function codexCapHair(sx, size, hs, style) {
  const key = codexCapPick('pelos', sx, size, hs + '/' + style);
  if (!key) return null;
  if (!CODEX_CAP.hair[key]) {
    const G = DATA.GORRA2.pelos[key],
      geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.BufferAttribute(
        Float32Array.from(new Int16Array(HUM.bin(G.p)), (v) => v / 4000),
        3
      )
    );
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(HUM.bin(G.uv_f32)), 2));
    geo.setIndex(new THREE.BufferAttribute(new Uint16Array(HUM.bin(G.i)), 1));
    geo.computeVertexNormals();
    CODEX_CAP.hair[key] = geo;
  }
  return CODEX_CAP.hair[key];
}
function codexCap(style, color, sx, size) {
  // (v1.4.89: the cap fitted to this body when Codex made one, else the first one)
  const key = codexCapPick('gorras', sx, size, style);
  const G = key ? DATA.GORRA2.gorras[key] : DATA.GORRA && (DATA.GORRA[style] || DATA.GORRA.frontal);
  if (!G) return null;
  style = key || style;
  let geo = CODEX_CAP.geo[style];
  if (!geo) {
    const p = Float32Array.from(new Int16Array(HUM.bin(G.p)), (v) => v / 4000);
    geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    geo.setIndex(new THREE.BufferAttribute(new Uint16Array(HUM.bin(G.i)), 1));
    for (const [start, count, m] of G.g) geo.addGroup(start, count, m);
    geo.computeVertexNormals();
    CODEX_CAP.geo[style] = geo;
  }
  let mats = CODEX_CAP.mats[color];
  if (!mats) {
    const c = new THREE.Color(color);
    mats = CODEX_CAP.mats[color] = [
      new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: c.clone().multiplyScalar(0.7), roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ color: c.clone().lerp(new THREE.Color(0xffffff), 0.35), roughness: 0.75 })
    ];
  }
  const m = new THREE.Mesh(geo, mats);
  m.castShadow = true;
  return m;
}
/** (v1.1.7, code quality) part of makeHumanSkinned */
function makeHumanSkinnedPart2(skinCol, o, B, fem) {
  const sc = new THREE.Color(skinCol);
  const darkSkin = sc.r + sc.g + sc.b < 1.65;
  const shirt = o.shirt ?? pick(HCOL.shirt),
    pants = o.pants ?? pick(HCOL.pants),
    shoes = o.shoes ?? pick(HCOL.shoes);
  const outfit = {
    // (v1.4.88: o.topName / o.bottomName: a garment by its name, the new ones of Codex too)
    // (v1.4.95, Jonay: «se tienen que haber añadido a los NPC»: people chosen at random wear Codex's garments too, now and then)
    top:
      o.jacket !== undefined
        ? null
        : o.topName || (o.sleeve !== undefined ? (o.sleeve ? 'Camisa' : fem ? 'Tirantes' : 'Baloncesto') : randomTop(fem)),
    bottom: o.bottomName || (o.longPants !== undefined ? (o.longPants ? 'Vaqueros' : fem ? 'Falda' : 'Corto') : randomBottom(fem)),
    footwear: o.shoeStyle ?? (Math.random() < 0.72 ? 'Running' : fem ? 'Tacón' : 'Diario')
  };
  const sleeve = outfit.top === 'Camisa' || o.jacket !== undefined;
  const longP = outfit.bottom === 'Vaqueros';
  // (v1.4.57: own material per person, not M(): it carries the colours of this person's clothes, garmentPalette)
  let mat = new THREE.MeshStandardMaterial({ color: skinCol, roughness: 0.75, metalness: 0 });
  if (o.jacket !== undefined) {
    const texKey = B.tex[darkSkin ? 0 : 1] + (o.hd && !fem ? 'h' : '');
    mat = skinMaterial(HUM.tex[texKey] ? texKey : B.tex[darkSkin ? 0 : 1], [0, shirt, shirt, pants, pants, shoes], sleeve, longP);
    mat.color.set(skinCol);
    const jc = new THREE.Color(o.jacket);
    mat.userData.u.uJacket.value.set(jc.r, jc.g, jc.b, 1);
  }
  return { shirt, pants, shoes, sleeve, longP, mat, outfit };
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
    // v1.4.57 (revisión: the rider's pose was fitted again almost every frame for every motorbike at any distance —
    // the traffic's bars never stop moving—: +37 % painting time in the 1.4.56 audit): only within 45 m of the camera,
    // at most 20 times a second, and for a real turn of the bars (0.01) or of the tuck; the first fit always
    H.moto.fitT = (H.moto.fitT || 0) + dt;
    const first = H.moto.lastSteer === undefined;
    const near = first || H.root.getWorldPosition(MOTO_TMP.v[0]).distanceToSquared(camera.position) < 45 * 45;
    if (first || (near && H.moto.fitT >= 0.05 && (Math.abs(steer - H.moto.lastSteer) > 0.01 || Math.abs(tuck - (H.moto.lastTuck || 0)) > 0.008))) {
      H.moto.fitT = 0;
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
// (v1.4.57: the helpers that run most reuse these work objects instead of allocating on every call)
const MOTO_TMP = {
  v: Array.from({ length: 8 }, () => new THREE.Vector3()),
  q: Array.from({ length: 3 }, () => new THREE.Quaternion())
};
function aimMotoBone(bone, child, target) {
  const parent = bone.parent;
  const [from, to] = [MOTO_TMP.v[1], MOTO_TMP.v[2]];
  parent.worldToLocal(child.getWorldPosition(from)).sub(bone.position).normalize();
  parent.worldToLocal(to.copy(target)).sub(bone.position).normalize();
  bone.quaternion.premultiply(MOTO_TMP.q[0].setFromUnitVectors(from, to));
  bone.updateWorldMatrix(false, true);
}

function bendMotoLimb([upper, lower, end], target, pole) {
  const start = upper.getWorldPosition(MOTO_TMP.v[3]);
  const middle = lower.getWorldPosition(MOTO_TMP.v[4]);
  const finish = end.getWorldPosition(MOTO_TMP.v[5]);
  const a = start.distanceTo(middle),
    b = middle.distanceTo(finish);
  const dir = MOTO_TMP.v[6].copy(target).sub(start);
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
  bone.quaternion.copy(bone.parent.getWorldQuaternion(MOTO_TMP.q[1]).invert().multiply(rotation));
  bone.updateWorldMatrix(false, true);
}

function gripMotoHandle(grip, hand, direction, bikeRotation) {
  const desired = MOTO_TMP.q[2].copy(bikeRotation).multiply(direction).multiply(grip.rest);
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
    aimMotoBone(bone, next, bone.getWorldPosition(MOTO_TMP.v[7]).add(direction.transformDirection(bike.matrixWorld)));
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
  const neckBase = neck.getWorldPosition(new THREE.Vector3());
  const spineDirection = neckBase.clone().sub(chest.getWorldPosition(new THREE.Vector3()));
  aimMotoBone(neck, H.head, neckBase.clone().add(spineDirection));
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
    bendMotoLimb(arms[i], target, direction);
    gripMotoHandle(grip, arms[i][2], turn, bikeRotation);
  }
  fitMotoSkirt(H);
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
