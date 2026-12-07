// Approved Blender sizes. Preserve the old 2% tails and put most of the population in the middle.
const HUMAN_BUILD_WEIGHTS = [
  ['superSlim', 2],
  ['extraSlim', 11],
  ['normal', 63],
  ['athletic', 6],
  ['fat', 12],
  ['extraFat', 4],
  ['superFat', 2]
];
const HUMAN_SKIN_WEIGHTS = [
  [0xecd0bb, 8],
  [0xc99976, 34],
  [0xbc8a68, 26],
  [0xa66c4e, 14],
  [0x86563f, 11],
  [0x5b382c, 7]
];
const HUMAN_RIDER_WEIGHTS = HUMAN_BUILD_WEIGHTS.filter(([size]) => size !== 'superFat');

function humanBuild(o) {
  const old = o.build || {};
  let size = old.size;
  if (!Object.hasOwn(BODY_SIZES, size)) {
    if (old.sfat) size = 'superFat';
    else if (old.xfat) size = 'extraFat';
    else if (old.fat >= 0.5 || o.fat) size = 'fat';
    else if (old.sslim) size = 'superSlim';
    else if (old.slim || o.thin || old.teen) size = 'extraSlim';
    else if (o.build || !o.random) size = 'normal';
    else size = pickW(o.excludeXXL ? HUMAN_RIDER_WEIGHTS : HUMAN_BUILD_WEIGHTS);
  }
  if (o.excludeXXL && size === 'superFat') size = 'extraFat';
  // The silhouette descriptors are still consumed by the 2D games and the motorcycle seat solver.
  return { ...BODY_SIZES[size], size };
}

let humanWardrobe;
function humanWardrobeData() {
  if (!humanWardrobe) {
    const packed = DATA.ROPA;
    const raw = inflateRaw(new Uint8Array(HUM.bin(packed.z)), packed.n);
    humanWardrobe = JSON.parse(new TextDecoder().decode(raw));
    // v1.4.88 (Codex, Blender: «Ropa de verano»): the bikini top and the leggings for her, the kilt and the gold chains for
    // him, by size (DATA.ROPA2, tools/blender/exportar_prendas_codex.py): their parts join the wardrobe and each size gets
    // them among its clothes; what they hide of the body is worked out when the size is first made (humanAtlas)
    const R2 = DATA.ROPA2;
    if (R2) {
      Object.assign(humanWardrobe.parts, R2.parts);
      for (const sx in R2.bodies)
        for (const size in R2.bodies[sx]) {
          const b = humanWardrobe.bodies[sx] && humanWardrobe.bodies[sx][size];
          if (!b) continue;
          Object.assign(b.clothes, R2.bodies[sx][size]);
          const exportedMasks = R2.masks?.[sx]?.[size];
          if (exportedMasks) Object.assign((b.masks ||= {}), exportedMasks);
          // (the ones that hide nothing get an empty mask; the leggings' and the kilt's are made in humanAtlas)
          // (v1.4.89: a garment that replaces one of the wardrobe, the skirt refitted by Codex, keeps its mask)
          for (const nm in R2.bodies[sx][size]) if (!GARMENT_HIDE[nm] && !(b.masks && b.masks[nm])) (b.masks = b.masks || {})[nm] = '';
        }
    }
  }
  return humanWardrobe;
}
const HUMAN_SHOES = ['Running', 'Diario', 'Tacón'];
const HUMAN_BOTTOMS = ['Vaqueros', 'Corto', 'Falda', 'Leggings', 'Kilt', 'MinipantalonVaquero', 'PantalonPescador']; // (v1.4.88: + Codex's)
// v1.4.88: what each new garment hides of the body (as the masks of the wardrobe's own: the body's triangles inside), in
// the body's frame (y up, x across); the bikini and the chains hide nothing
const GARMENT_HIDE = {
  Leggings: (x, y) => y > 0.16 && y < 1.0 && Math.abs(x) < 0.27,
  Kilt: (x, y) => y > 0.62 && y < 1.06 && Math.abs(x) < 0.2 // (v1.4.89: Codex raised its waist 4–5 cm, to 1,10 m)
};
// the slot of a garment: 0 top, 1 bottom, 2 footwear (its colours: 6 entries per slot in the person's palette)
const garmentSlot = (name) => (HUMAN_SHOES.includes(name) ? 2 : HUMAN_BOTTOMS.includes(name) ? 1 : 0);

/** the garment as Blender exported it (shared by everybody who wears it) */
function garmentGeometry(part) {
  if (!part.geometry) {
    const geo = new THREE.BufferGeometry();
    const pos = Float32Array.from(new Int16Array(HUM.bin(part.p)), (v) => v / 4000);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Uint8Array(HUM.bin(part.j)), 4));
    geo.setAttribute(
      'skinWeight',
      new THREE.Float32BufferAttribute(
        Float32Array.from(new Uint8Array(HUM.bin(part.w)), (v) => v / 255),
        4
      )
    );
    if (part.uv_f32) geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(HUM.bin(part.uv_f32)), 2));
    geo.setIndex(new THREE.Uint16BufferAttribute(new Uint16Array(HUM.bin(part.i)), 1));
    for (const group of part.g) geo.addGroup(...group);
    geo.computeVertexNormals();
    part.geometry = geo;
  }
  return part.geometry;
}
/** the colours of a garment's pieces for one person (its tint and sole), as hex values */
function garmentColors(part, name, color, sole) {
  const tint = new THREE.Color(color);
  const shoe = HUMAN_SHOES.includes(name);
  return part.c.map((rgb, index) => {
    const c = new THREE.Color(...rgb);
    if (name === 'Cadenas') return c.getHex(); // (v1.4.88: the gold chains keep their gold)
    if (name === 'CamisaMangaLarga' && index !== 0) return c.getHex();
    if (name === 'MinipantalonVaquero' || name === 'PantalonPescador') {
      if (index === 0 || index === 1 || index >= 4) c.copy(tint).multiplyScalar([1, 0.72, 1, 1, 0.82, 0.67][index]);
      return c.getHex();
    }
    if (shoe && index === 3 && sole !== undefined) c.set(sole);
    else if (index === 0) c.copy(tint);
    else if ((name === 'Running' || name === 'Diario') && index < 2) c.copy(tint).multiplyScalar(0.69);
    else if (!shoe && index === 1) c.copy(tint).multiplyScalar(0.72);
    else if (!shoe && name !== 'Vaqueros' && index === 2) c.copy(tint).lerp(new THREE.Color(0xffffff), 0.21);
    return c.getHex();
  });
}

/** v1.4.57 (auditoría 1.4.57 NO APTO: +43 % draw calls, +17 % geometry; Jonay: «une en una malla»): body and clothes of a
 *  body size in ONE set of vertex attributes (the atlas, made once per sex and size): the body first, with its vertex
 *  numbers unchanged, then every garment of that size. aGar marks each garment vertex with its colour in the person's
 *  palette (1 + slot·6 + piece; 0 = the body). Each outfit is then only an index over it (humanOutfit): one mesh, one
 *  material and one draw call per person, instead of a body plus three garments of up to six materials each. */
function humanAtlas(sex, size) {
  const W = humanWardrobeData();
  const asset = W.bodies[sex][size];
  if (asset.atlas) return asset;
  asset._sex = sex; // (v1.4.87: for the heels' body, humanAtlasHeels)
  asset._size = size;
  const base = HUM.bodies[sex].parts.find((p) => p.k === 'body').geo;
  const body = base.clone();
  const p = body.attributes.position.array;
  const delta = new Int16Array(HUM.bin(asset.body));
  for (let i = 0; i < p.length; i++) p[i] += delta[i] / 4000;
  body.computeVertexNormals();
  // (v1.4.88: the masks of the new garments, from the body of this size)
  for (const nm in GARMENT_HIDE) {
    if (!asset.clothes[nm] || (asset.masks && asset.masks[nm])) continue;
    const I = body.index.array,
      f = GARMENT_HIDE[nm],
      hid = [];
    for (let t = 0; t < I.length / 3; t++) {
      let all = true;
      for (let k = 0; k < 3; k++) {
        const v = I[t * 3 + k];
        if (!f(p[v * 3], p[v * 3 + 1])) {
          all = false;
          break;
        }
      }
      if (all) hid.push(t);
    }
    // (as base64 of Uint16, like the wardrobe's own masks: humanOutfit decodes them)
    const b = new Uint8Array(new Uint16Array(hid).buffer);
    let str = '';
    for (let i = 0; i < b.length; i += 8192) str += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
    (asset.masks = asset.masks || {})[nm] = btoa(str);
  }
  const names = Object.keys(asset.clothes);
  const parts = names.map((name) => garmentGeometry(W.parts[asset.clothes[name]]));
  const nb = body.attributes.position.count;
  let n = nb;
  const starts = parts.map((g) => {
    const s = n;
    n += g.attributes.position.count;
    return s;
  });
  const attrs = {};
  for (const [name, a] of Object.entries(body.attributes)) {
    const k = a.itemSize,
      out = new THREE.BufferAttribute(new a.array.constructor(n * k), k, a.normalized);
    for (let i = 0; i < nb; i++) for (let j = 0; j < k; j++) out.setComponent(i, j, a.getComponent(i, j));
    parts.forEach((g, q) => {
      const src = g.attributes[name];
      if (src) for (let i = 0; i < src.count; i++) for (let j = 0; j < k; j++) out.setComponent(starts[q] + i, j, src.getComponent(i, j));
    });
    attrs[name] = out;
  }
  const gar = new Float32Array(n);
  const Index = n < 65536 ? Uint16Array : Uint32Array;
  const pieces = {};
  parts.forEach((g, q) => {
    const slot = garmentSlot(names[q]),
      I = g.index.array;
    for (const { start, count, materialIndex } of g.groups)
      for (let t = start; t < start + count; t++) gar[starts[q] + I[t]] = 1 + slot * 6 + materialIndex;
    pieces[names[q]] = Index.from(I, (v) => v + starts[q]);
  });
  attrs.aGar = new THREE.BufferAttribute(gar, 1);
  // the bare body over the atlas (same vertex numbers): the source of the outfits and of the skirt fit on a motorbike
  const geometry = new THREE.BufferGeometry();
  for (const [name, a] of Object.entries(attrs)) geometry.setAttribute(name, a);
  geometry.setIndex(new THREE.BufferAttribute(Index.from(body.index.array), 1));
  geometry.boundingSphere = (body.boundingSphere || (body.computeBoundingSphere(), body.boundingSphere)).clone();
  body.dispose();
  asset.geometry = geometry;
  asset.atlas = { attrs, nb, n, pieces, Index };
  asset.outfits = new Map();
  asset.hidden = {};
  return asset;
}
/** the atlas with the feet raised for the heels (positions and normals of the body; the rest shared). v1.4.87: the body
 *  with the foot for heels made by Codex in Blender (DATA.TACON: every vertex of the body of each woman's size, int16 at
 *  1/4000 m, same order); it is used if it matches this body (same count, and the same shape above the ankles, 1 cm),
 *  else the feet are raised by hand as before */
function humanAtlasHeels(asset) {
  const A = asset.atlas;
  if (A.heels) return A.heels;
  const feet = A.attrs.position.clone();
  const T = DATA.TACON && asset._sex === 'f' && DATA.TACON.bodies && DATA.TACON.bodies[asset._size];
  if (T && T.vertices === A.nb) {
    const v = new Int16Array(HUM.bin(T.p)),
      k = 1 / (DATA.TACON.positionScale || 4000);
    let off = 0,
      n = 0;
    for (let i = 0; i < A.nb; i++)
      if (feet.getY(i) > 0.3) {
        off += Math.abs(v[i * 3] * k - feet.getX(i)) + Math.abs(v[i * 3 + 1] * k - feet.getY(i)) + Math.abs(v[i * 3 + 2] * k - feet.getZ(i));
        n++;
      }
    if (n && off / n < 0.01) {
      for (let i = 0; i < A.nb; i++) feet.setXYZ(i, v[i * 3] * k, v[i * 3 + 1] * k, v[i * 3 + 2] * k);
      A.heelsFrom = 'codex';
    } else {
      A.heelsFrom = 'mano (' + (n ? (off / n).toFixed(3) : '-') + ')';
    }
  }
  if (A.heelsFrom !== 'codex')
    for (let i = 0; i < A.nb; i++) {
      const y = feet.getY(i);
      if (y < 0.155) {
        const lift = (0.011 + 0.42 * Math.max(0, 0.079 - feet.getZ(i))) * (1 - THREE.MathUtils.smoothstep(y, 0.06, 0.155));
        feet.setY(i, y + lift);
      }
    }
  const tmp = new THREE.BufferGeometry();
  tmp.setAttribute('position', feet);
  tmp.setIndex(asset.geometry.index);
  tmp.computeVertexNormals();
  const normal = tmp.attributes.normal;
  normal.array.set(A.attrs.normal.array.subarray(A.nb * 3), A.nb * 3); // (the garments keep their own normals)
  A.heels = { position: feet, normal };
  return A.heels;
}
/** one outfit: the body without the faces under the worn garments (masks) plus the drawn garments, as an index over the
 *  atlas. Made once per size and outfit and shared by everybody who wears it. worn: the garments whose faces hide the
 *  body; drawn: the ones in this mesh (on a motorbike the skirt is its own mesh, to fit it to the seat) */
function humanOutfit(asset, worn, drawn) {
  const key = worn.join('|') + '>' + drawn.join('|');
  if (asset.outfits.has(key)) return asset.outfits.get(key);
  const A = asset.atlas,
    source = asset.geometry;
  const hidden = new Uint8Array(source.index.count / 3);
  for (const piece of worn) {
    asset.hidden[piece] ??= new Uint16Array(HUM.bin(asset.masks[piece]));
    for (const triangle of asset.hidden[piece]) hidden[triangle] = 1;
  }
  const original = source.index.array;
  let size = drawn.reduce((s, name) => s + A.pieces[name].length, 0);
  for (let t = 0; t < hidden.length; t++) if (!hidden[t]) size += 3;
  const indices = new A.Index(size);
  let k = 0;
  for (let i = 0; i < original.length; i += 3)
    if (!hidden[i / 3]) {
      indices[k++] = original[i];
      indices[k++] = original[i + 1];
      indices[k++] = original[i + 2];
    }
  for (const name of drawn) {
    indices.set(A.pieces[name], k);
    k += A.pieces[name].length;
  }
  const result = new THREE.BufferGeometry();
  for (const [name, a] of Object.entries(A.attrs)) result.setAttribute(name, a);
  if (worn.includes('Tacón')) {
    const heels = humanAtlasHeels(asset);
    result.setAttribute('position', heels.position);
    result.setAttribute('normal', heels.normal);
  }
  result.setIndex(new THREE.BufferAttribute(indices, 1));
  result.boundingSphere = source.boundingSphere.clone();
  asset.outfits.set(key, result);
  return result;
}
/** the person's palette on the body material: the colours of each worn garment (aGar picks them) */
let tartanTexture;
function garmentPalette(m, hasKilt) {
  if (m.userData.gar) return m.userData.gar;
  if (hasKilt && DATA.ROPA2?.tartan) {
    if (!tartanTexture) {
      tartanTexture = new THREE.TextureLoader().load('data:image/png;base64,' + DATA.ROPA2.tartan);
      tartanTexture.wrapS = tartanTexture.wrapT = THREE.RepeatWrapping;
    }
    m.userData.tartan = true;
  }
  const gar = (m.userData.gar = Array.from({ length: 18 }, () => new THREE.Color(1, 1, 1)));
  m.side = THREE.DoubleSide; // (the garments are open: sleeves, skirts, collars)
  const prev = m.onBeforeCompile;
  const skin = !!m.userData.u; // (skinMaterial: the jacket people)
  m.onBeforeCompile = (sh, r) => {
    if (skin) prev.call(m, sh, r);
    sh.uniforms.uGar = { value: gar };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGar; varying float vGar;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGar = aGar;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uGar[18]; varying float vGar;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nif (vGar > 0.5) diffuseColor.rgb = uGar[int(vGar + 0.5) - 1];');
    if (m.userData.tartan) {
      sh.uniforms.uTartan = { value: tartanTexture };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vTartan;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTartan = uv;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D uTartan; varying vec2 vTartan;')
        .replace(
          '#include <alphamap_fragment>',
          'if (vGar > 6.5 && vGar < 8.5) diffuseColor.rgb *= texture2D(uTartan, vTartan).r;\n#include <alphamap_fragment>'
        );
    }
  };
  m.customProgramCacheKey = () => (skin ? 'jetaSkinGar' : 'jetaGar') + (m.userData.tartan ? 'Tartan' : '');
  if (USE_GPU) {
    gpuGarmentProps(m);
    gpuLazy(m, gpuGarment);
  }
  return gar;
}

function humanClothing(female, size, outfit, colors, sole, mat) {
  const asset = humanAtlas(female ? 'f' : 'm', size);
  const W = humanWardrobe;
  const names = [outfit.top, outfit.bottom, outfit.footwear].map((name, i) =>
    !name ? null : asset.clothes[name] ? name : i === 2 ? 'Running' : null
  );
  const gar = garmentPalette(mat, names[1] === 'Kilt');
  const paint = (slot, name) => {
    const cols = garmentColors(W.parts[asset.clothes[name]], name, colors[slot], sole);
    for (let k = 0; k < 6; k++) gar[slot * 6 + k].set(cols[k] ?? 0xffffff);
  };
  names.forEach((name, slot) => name && paint(slot, name));
  // footwear: the one drawn (Running on a motorbike instead of heels); noBottom: the skirt drawn apart (motorbike)
  const bodyFor = (footwear, noBottom = false) => {
    const worn = [names[0], names[1], footwear].filter(Boolean);
    return humanOutfit(asset, worn, noBottom ? worn.filter((x) => x !== names[1]) : worn);
  };
  return { height: asset.height, geometry: bodyFor(names[2]), names, colors, bodyFor, paint, asset, shoeColor: colors[2], sole };
}

/** a garment as its own skinned mesh (only the skirt of a woman riding a motorbike, fitted to the seat: fitMotoSkirt) */
function addHumanClothing(part, name, color, sole, skeleton, body) {
  const geometry = garmentGeometry(part);
  const materials = garmentColors(part, name, color, sole).map((c) => M(c, HUMAN_SHOES.includes(name) ? 0.79 : 0.91, 0, { side: THREE.DoubleSide }));
  const clothing = new THREE.SkinnedMesh(geometry, materials);
  clothing.name = name;
  clothing.userData.garment = geometry;
  clothing.bind(skeleton, new THREE.Matrix4());
  clothing.frustumCulled = false;
  clothing.castShadow = true;
  body.add(clothing);
  return clothing;
}

/** on and off a motorbike: heels → trainers (the palette of the shoes and the outfit), and the skirt as its own mesh */
function humanMotoFootwear(H, riding) {
  const fit = H.fit;
  const heels = fit.names[2] === 'Tacón',
    skirt = fit.names[1] === 'Falda';
  if (!heels && !skirt) return;
  if (heels) fit.paint(2, riding ? 'Running' : 'Tacón');
  if (skirt && riding && !fit.skirt) {
    fit.skirt = addHumanClothing(humanWardrobe.parts[fit.asset.clothes.Falda], 'Falda', fit.colors[1], fit.sole, H.skeleton, H.body);
    const draw = ACTORS.get(H.root);
    draw.clothes.push(fit.skirt);
    if (draw.sh) draw.sh.push(fit.skirt);
  }
  if (fit.skirt) fit.skirt.visible = riding;
  const geometry = fit.bodyFor(riding && heels ? 'Running' : fit.names[2], riding && skirt);
  H.bodyMesh.geometry = geometry;
  ACTORS.get(H.root).bodyHi = geometry;
}

/** v1.4.88 (Codex, Blender: «Falda sentada en moto»): the skirt seated on this motorbike, for this size and posture (normal,
 *  or tucked on the sports ones), from DATA.FALDA: its vertices in the bind pose (1/4000 m), skinned as the street skirt.
 *  Only where Codex's check found no crossing (62 of 90); else null and the fit by hand (fitMotoSkirt) */
function skirtSeated(H, posture) {
  const F = DATA.FALDA,
    size = H.fit && H.fit.asset && H.fit.asset._size,
    m = F && H.moto && F.models[H.moto.id];
  return (m && size && m[posture + ':' + size]) || null;
}
function fitMotoSkirt(H) {
  const skirt = H.fit.skirt;
  if (!skirt) return;
  const tuck = H.moto.tuck || 0;
  {
    const posture = tuck > 0.5 ? 'recogida' : 'normal',
      V = skirtSeated(H, posture) || (posture === 'recogida' ? skirtSeated(H, 'normal') : null);
    if (V) {
      const key = H.moto.id + ':' + posture;
      if (H.moto.skirtKey === key) return;
      if (!H.moto.skirtBase) {
        H.moto.skirtBase = skirt.userData.garment;
        skirt.geometry = H.moto.skirtBase.clone();
        skirt.userData.seated = true;
      }
      const out = skirt.geometry.attributes.position;
      if (V.vertices === out.count) {
        const v = new Int16Array(HUM.bin(V.p)),
          k = 1 / (DATA.FALDA.positionScale || 4000);
        for (let i = 0; i < out.count; i++) out.setXYZ(i, v[i * 3] * k, v[i * 3 + 1] * k, v[i * 3 + 2] * k);
        out.needsUpdate = true;
        skirt.geometry.computeVertexNormals();
        skirt.geometry.computeBoundingSphere();
        H.moto.skirtKey = key;
        H.moto.skirtFrom = 'codex';
        return;
      }
    }
  }
  H.moto.skirtFrom = 'mano';
  if (H.moto.skirtTuck != null && Math.abs(tuck - H.moto.skirtTuck) < 0.16) return;
  H.moto.skirtTuck = tuck;
  if (!H.moto.skirtBase) {
    H.moto.skirtBase = skirt.userData.garment;
    skirt.geometry = H.moto.skirtBase.clone();
    skirt.userData.seated = true;
  }
  const base = H.moto.skirtBase;
  const bind = base.attributes.position;
  const output = skirt.geometry.attributes.position;
  output.copy(bind);
  H.root.updateMatrixWorld(true);

  // Skin the original thighs into character space, including the faces hidden on the rendered body.
  const skin = H.fit.asset.geometry;
  let contactIndices = H.fit.asset.thighs;
  if (!contactIndices) {
    const limb = HUM.d.skel.map((bone) => /^(pelvis|spine_01|thigh_[lr]|calf_[lr])$/.test(bone.n));
    const { position, skinIndex, skinWeight } = skin.attributes;
    const eligible = Array.from({ length: position.count }, (_, i) => {
      const y = position.getY(i);
      if (y < 0.48 || y > 1.079) return false;
      let sum = 0;
      for (let j = 0; j < 4; j++) {
        const k = i * 4 + j;
        if (limb[skinIndex.array[k]]) sum += skinWeight.array[k];
      }
      return sum > 0.63;
    });
    contactIndices = [];
    const original = skin.index.array;
    for (let i = 0; i < original.length; i += 3) {
      if (eligible[original[i]] && eligible[original[i + 1]] && eligible[original[i + 2]])
        contactIndices.push(original[i], original[i + 1], original[i + 2]);
    }
    H.fit.asset.thighs = contactIndices;
  }
  const point = new THREE.Vector3();
  const contact = new Float32Array(skin.attributes.position.count * 3);
  // applyBoneTransform uses the mesh's current index and weight attributes. Contact uses
  // the original vertex indices even when the renderer has selected a simplified body.
  const displayGeometry = H.bodyMesh.geometry;
  H.bodyMesh.geometry = skin;
  try {
    for (const i of new Set(contactIndices)) {
      point.fromBufferAttribute(skin.attributes.position, i);
      H.bodyMesh.applyBoneTransform(i, point).toArray(contact, i * 3);
    }
  } finally {
    H.bodyMesh.geometry = displayGeometry;
  }

  // Project each panel away from the thighs using the mesh ring directions from the Blender fit.
  const triangles = new THREE.BufferGeometry();
  triangles.setAttribute('position', new THREE.BufferAttribute(contact, 3));
  triangles.setIndex(contactIndices);
  const target = new THREE.Mesh(triangles, M(0xffffff, 1, 0, { side: THREE.DoubleSide }));
  const rays = new THREE.Raycaster(undefined, undefined, 0, 0.4);
  const origin = new THREE.Vector3();
  const inward = new THREE.Vector3();
  const down = new THREE.Vector3(0, -1, 0);
  const points = [];
  const directions = [];
  let offsets = [];
  for (let i = 0; i < bind.count; i++) {
    const p = skirt.getVertexPosition(i, new THREE.Vector3());
    const angle = (2 * Math.PI * (i % 64)) / 64;
    const c = Math.cos(angle);
    const direction = new THREE.Vector3(Math.sin(angle) * 0.94, Math.max(0, c + 0.16) * 0.9, c * 0.62).normalize();
    rays.set(origin.copy(p).addScaledVector(direction, 0.27), inward.copy(direction).negate());
    const hit = rays.intersectObject(target, false)[0];
    const hem = THREE.MathUtils.smoothstep(1.061 - bind.getY(i), 0, 0.105);
    offsets.push(hit ? Math.min(0.17, Math.max(0, 0.285 - hit.distance)) * hem : 0);
    points.push(p);
    directions.push(direction);
  }
  const spread = (values, amount) =>
    values.map((value, i) => {
      const column = i % 64;
      const ring = i - column;
      const neighbors = [ring + ((column + 1) % 64), ring + ((column + 63) % 64)];
      if (i >= 64) neighbors.push(i - 64);
      if (i + 64 < values.length) neighbors.push(i + 64);
      return Math.max(value, (amount * neighbors.reduce((sum, j) => sum + values[j], 0)) / neighbors.length);
    });
  for (let i = 0; i < 5; i++) offsets = spread(offsets, 0.94);
  const corrected = points.map((p, i) => p.clone().addScaledVector(directions[i], offsets[i]));
  let lifts = corrected.map((p, i) => {
    const front = THREE.MathUtils.smoothstep(Math.cos((2 * Math.PI * (i % 64)) / 64), -0.04, 0.64);
    const y = bind.getY(i);
    const drape = THREE.MathUtils.smoothstep(1.035 - y, 0, 0.32);
    p.z += 0.048 * front * drape;
    p.y -= 0.035 * front * drape;
    if (front < 0.02 || y > 1.025) return 0;
    rays.set(origin.copy(p).addScaledVector(down, -0.29), down);
    const hit = rays.intersectObject(target, false)[0];
    const lift = hit ? hit.point.y - p.y + 0.01 : 0;
    return lift < 0.21 ? Math.max(0, lift) * THREE.MathUtils.smoothstep(1.032 - y, 0, 0.061) : 0;
  });
  for (let i = 0; i < 5; i++) lifts = spread(lifts, 0.84);
  triangles.dispose();

  // Invert the skinning basis for each corrected vertex so the skirt still follows the bones.
  const unit = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];
  const basis = new THREE.Matrix4();
  const linear = new THREE.Matrix3();
  const columns = unit.map(() => new THREE.Vector3());
  const basePoint = new THREE.Vector3();
  for (let i = 0; i < corrected.length; i++) {
    basePoint.fromBufferAttribute(bind, i);
    for (let j = 0; j < 3; j++) columns[j].copy(skirt.applyBoneTransform(i, columns[j].copy(basePoint).add(unit[j]))).sub(points[i]);
    linear.setFromMatrix4(basis.makeBasis(...columns)).invert();
    corrected[i].y += lifts[i];
    corrected[i]
      .sub(points[i])
      .applyMatrix3(linear)
      .add(basePoint)
      .toArray(output.array, i * 3);
  }
  output.needsUpdate = true;
  skirt.geometry.computeVertexNormals();
}

function restoreMotoSkirt(H) {
  if (!H.moto?.skirtBase) return;
  const skirt = H.fit.skirt;
  skirt.geometry.dispose();
  skirt.geometry = H.moto.skirtBase;
  skirt.userData.seated = false;
}
