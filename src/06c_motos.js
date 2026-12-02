// Approved Blender models. Speed in km/h, launch acceleration in m/s², steering in radians.
const MOTO_SPECS = [
  ['fredom50', 'Piggioto Fredom 50', 'Ciclomotor', 45, 3.4, 0.58, 0.12, ['jet'], 4],
  ['pci125', 'Ronda PCI125', 'Scooter', 98, 5.5, 0.53, 0.16, ['jet', 'integral'], 8],
  ['hplus125', 'Yohama Hplus 125', 'Maxiscooter', 100, 5.7, 0.51, 0.17, ['jet', 'modular'], 7],
  ['np750z', 'Ronda NP750Z', 'Sport touring', 170, 9.0, 0.46, 0.24, ['modular', 'integral'], 5],
  ['notenes700', 'Yohama Notenes 700', 'Trail', 180, 9.7, 0.54, 0.22, ['trail', 'integral'], 4],
  ['asiaBro', 'Ronda Asia Bro', 'Trail turismo', 195, 10.8, 0.5, 0.2, ['trail', 'modular'], 4],
  ['jtmP1200', 'JTM P 1200', 'Trail turismo', 210, 11.6, 0.48, 0.2, ['modular', 'trail'], 4],
  ['zyp750', 'Wasakaka ZYP 750', 'Deportiva', 245, 13.0, 0.41, 0.4, ['integral'], 3],
  ['cbd1000', 'Ronda CBD 1000', 'Superdeportiva', 295, 15.5, 0.39, 0.46, ['integral'], 3]
];
const MOTO_DATA = DATA.MOTO;
const STREET_MOTOS = [];
for (const [id, name, cat, top, acc, steer, posture, helmets, weight] of MOTO_SPECS) {
  const data = MOTO_DATA?.bikes[id];
  if (!data) continue;
  const [W, H, L] = data.size.map((v) => v * CAR_SCALE);
  const anchors = Object.fromEntries(Object.entries(data.anchors).map(([key, pt]) => [key, pt.map((v) => v * CAR_SCALE)]));
  const model = { id, name, cat, base: id, phys: 'moto', L, W, H, w: weight, moto: { top, acc, steer, posture, helmets, anchors } };
  VMODELS[id] = model;
  STREET_MOTOS.push([model, weight]);
  // v1.4.87 (Codex, Blender: «Motos aparcadas muy lejanas»): the parked bike far away is a lighter model (1.634–3.741
  // triangles instead of 5.449–12.488), as the parked cars: its far version «<id>L» (not listed: no traffic picks it)
  if (data.parkedFar) {
    model.lod = id + 'L';
    Object.defineProperty(VMODELS, id + 'L', { value: Object.assign({}, model, { id: id + 'L', lod: null, far: true }), enumerable: false });
  }
}
const MOTORWAY_MOTOS = STREET_MOTOS.filter(([m]) => m.cat !== 'Ciclomotor');
// v1.4.57 (Jonay: «en el garaje del Gold pon también una Wasakaka Gold»): the ZYP 750 in polished gold, only in the garage
// of C. Tacoronte 67 (not in the traffic: weight 0); base: the bike whose model it uses
if (VMODELS.zyp750)
  VMODELS.zyp750Gold = Object.assign({}, VMODELS.zyp750, {
    id: 'zyp750Gold',
    base: 'zyp750',
    name: 'Wasakaka ZYP 750 Gold',
    w: 0,
    gold: true,
    moto: Object.assign({}, VMODELS.zyp750.moto, { top: 310, acc: 15.6 })
  }); // (Jonay: «es la que más corre, como el Linguini»: 310 km/h, above the CBD 1000's 295, and +20 % launch)
// Previously used identifiers still load the closest approved model in a saved game.
for (const [old, id] of Object.entries({
  pcx: 'pci125',
  forza: 'hplus125',
  nmax: 'hplus125',
  symphony: 'pci125',
  agility: 'fredom50',
  vespa: 'fredom50',
  xadv: 'np750z',
  z900: 'zyp750',
  mt07: 'notenes700'
})) {
  if (VMODELS[id]) Object.defineProperty(VMODELS, old, { value: VMODELS[id] });
}

const MOTO_PARTS = new WeakMap();
const MOTO_HEADLIGHTS = []; // (the front-light materials, shared by every bike of a model: updateSun lights them at night)
function motoParts(asset) {
  if (MOTO_PARTS.has(asset)) return MOTO_PARTS.get(asset);
  const bin = atob(asset.z);
  const raw = inflateRaw(
    Uint8Array.from(bin, (ch) => ch.charCodeAt(0)),
    asset.n
  );
  const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  let offset = 0;
  const parts = asset.parts.map(([group, style, count, cornerCount, wide]) => {
    const [paint, r, g, b, roughness, metalness, opacity, light] = style;
    const position = new Float32Array(count * 3);
    const normal = new Float32Array(count * 3);
    for (let vertex = 0; vertex < count; vertex++, offset += 9) {
      for (let axis = 0; axis < 3; axis++) {
        position[vertex * 3 + axis] = view.getInt16(offset + axis * 2, true) / 4000;
        normal[vertex * 3 + axis] = view.getInt8(offset + 6 + axis) / 127;
      }
    }
    const indices = wide ? new Uint32Array(cornerCount) : new Uint16Array(cornerCount);
    for (let i = 0; i < cornerCount; i++, offset += indices.BYTES_PER_ELEMENT)
      indices[i] = wide ? view.getUint32(offset, true) : view.getUint16(offset, true);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
    geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    geometry.userData.shared = true;
    const color = new THREE.Color(r, g, b);
    const material = paint
      ? null
      : new THREE.MeshStandardMaterial({
          color,
          roughness,
          metalness,
          opacity,
          transparent: opacity < 1,
          depthWrite: opacity === 1,
          emissive: light ? color : 0,
          emissiveIntensity: light === 1 ? 0.65 : 0.25
        });
    if (light === 1 && material) MOTO_HEADLIGHTS.push(material); // (v1.4.57: the front light goes on at night, as the cars')
    const brake = light === 2 && material ? material.clone() : null; // (a painted part can't be a brake light: no material of its own)
    if (brake) brake.emissiveIntensity = 2;
    return { group, paint, material, brake, geometry };
  });
  MOTO_PARTS.set(asset, parts);
  return parts;
}

function makeMotoMesh(model, color) {
  const asset = MOTO_DATA.bikes[model.base || model.id];
  const anchors = model.moto.anchors;
  const g = new THREE.Group();
  const body = new THREE.Group();
  body.scale.setScalar(CAR_SCALE);
  g.add(body);
  const steering = new THREE.Group();
  steering.position.fromArray(asset.anchors.PIVOTE_DIRECCION);
  steering.userData.axis = new THREE.Vector3(...asset.steerAxis).normalize();
  body.add(steering);
  const wheel = (key, front) => {
    const piv = new THREE.Group(),
      w = new THREE.Group();
    const pos = new THREE.Vector3(...asset.anchors[key]);
    if (front) pos.sub(steering.position);
    piv.position.copy(pos);
    piv.add(w);
    (front ? steering : body).add(piv);
    return { piv, w, front, radius: anchors[key][1] };
  };
  const wheels = [wheel('EJE_DELANTERO', true), wheel('EJE_TRASERO', false)];
  const groups = [body, steering, wheels[0].w, wheels[1].w];
  const paint = carPaintMat({ color: model.gold ? 0xd9a520 : color });
  if (model.gold) {
    paint.metalness = 0.95; // (polished gold, as the Linguini Gold Edition)
    paint.roughness = 0.18;
  }
  const brakeLights = [];
  for (const part of motoParts(asset)) {
    const mesh = new THREE.Mesh(part.geometry, part.paint ? paint : part.material);
    mesh.castShadow = !mesh.material.transparent;
    groups[part.group].add(mesh);
    if (part.brake) {
      brakeLights.push({ mesh, idle: part.material, brake: part.brake });
      matAlt(part.material, part.brake); // v1.4.62 (05w_optimiza.js, precompileCity)
    }
  }
  return { g, body, wheels, steering, brakeLights, hl: [], tl: [], bar: null, paint, moto: true };
}

const MOTO_HEAD_FIT = {};
function motoHeadFit(female) {
  const key = female ? 'f' : 'm';
  if (MOTO_HEAD_FIT[key]) return MOTO_HEAD_FIT[key];
  const body = HUM.bodies[key];
  const head = HUM.d.skel.findIndex((bone) => bone.n === 'Head');
  const { position, skinIndex, skinWeight } = body.parts.find((part) => part.k === 'body').geo.attributes;
  let minZ = Infinity,
    maxZ = -Infinity,
    maxY = -Infinity;
  for (let i = 0; i < position.count; i++) {
    if (skinIndex.getX(i) !== head || skinWeight.getX(i) < 0.7) continue;
    minZ = Math.min(minZ, position.getZ(i));
    maxZ = Math.max(maxZ, position.getZ(i));
    maxY = Math.max(maxY, position.getY(i));
  }
  return (MOTO_HEAD_FIT[key] = body.inv[head].clone().multiply(new THREE.Matrix4().makeTranslation(0, maxY - 0.248, (minZ + maxZ) / 2 - 0.005)));
}

function putOnMotoHelmet(H, model) {
  takeOffMotoHelmet(H);
  const type = pick(model.moto.helmets);
  const helm = new THREE.Group();
  // v1.4.61 (revisión 1.4.54–1.4.57: a new paint material for each helmet put on, thrown away when taken off; with WebGPU
  // each new material builds its nodes): one per colour of the palette, shared and kept
  const col = pickW(CARCOL_W);
  const paint = HELMET_PAINT.get(col) || HELMET_PAINT.set(col, carPaintMat({ color: col })).get(col);
  helm.userData.paint = paint;
  helm.userData.style = type;
  for (const part of motoParts(MOTO_DATA.helmets[type])) helm.add(new THREE.Mesh(part.geometry, part.paint ? paint : part.material));
  if (H.skinned) {
    helm.matrix.copy(motoHeadFit(H.female));
    helm.matrixAutoUpdate = false;
  } else helm.position.y = -0.105;
  // Hide rigid hair and accessories while the helmet covers this head; restore their prior visibility on exit.
  helm.userData.covered = H.head.children.filter((obj) => obj.isMesh && obj.visible && (H.skinned || obj.userData.hair));
  for (const obj of helm.userData.covered) obj.visible = false;
  H.head.add(helm);
  H.helm = helm;
}

const HELMET_PAINT = new Map();
function takeOffMotoHelmet(H) {
  const helm = H.helm;
  if (!helm) return;
  for (const obj of helm.userData.covered) obj.visible = true;
  helm.removeFromParent();
  H.helm = null; // (v1.4.61: its paint is shared: HELMET_PAINT)
}

function createMotoRider(mesh, model) {
  const rider = takeHuman(
    'ped',
    () => makeHuman({ cap: null, random: true, excludeXXL: true }),
    (human) => !human.look?.build?.sfat
  );
  mesh.g.add(rider.root);
  seatHuman(rider, model, mesh.steering);
  rider.root.visible = false;
  return rider;
}

function motoSteerAngle(lock, wheelbase, speed) {
  // Light at walking pace, with a lateral acceleration limit as the bend gets faster.
  const lateral = 12;
  return Math.min(lock / (1 + (speed / 9) ** 2), Math.atan2(wheelbase * lateral, speed * speed));
}
