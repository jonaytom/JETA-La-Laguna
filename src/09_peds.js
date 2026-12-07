// ============ pedestrians & wanted level ============
const PEDWAYS = [];
const PEDKEY = new Map();
const RI2PW = new Map();
const pedestrianFastRoad = (rd) => rd[0] <= 2 || /V[ií]a de Ronda|Autopista|Autov[ií]a/i.test(DATA.S[rd[1]] || '');
function pedOnRoad(x, z, filter) {
  const y = heightAt(x, z);
  return roadAtBarrier(x, z, y - 1.15, y + 1.15, -0.1, filter);
}
function pedLeg(x, z, tx, tz) {
  const length = hyp(tx - x, tz - z),
    steps = Math.max(1, Math.ceil(length / 1.25)),
    step = length / steps;
  let stretch = 0,
    longest = 0,
    crossing = false;
  for (let i = 0; i <= steps; i++) {
    const a = lerp(x, tx, i / steps),
      b = lerp(z, tz, i / steps);
    if (pedOnRoad(a, b, pedestrianFastRoad)) return -1;
    // An open motorway cutting is a hole at terrain level unless a street or deck spans it.
    const y = heightAt(a, b);
    if (roadAtBarrier(a, b, y - 12, y - 1.15, 0.5, pedestrianFastRoad) && inCut(a, b, 0) && !onSurfaceRoad(a, b) && deckAt(a, b, y + 1.25) < y - 0.4)
      return -1;
    if (pedOnRoad(a, b)) {
      stretch += step;
      longest = Math.max(longest, stretch);
      crossing = true;
      if (i === steps || longest > 17) return -1;
    } else stretch = 0;
  }
  return crossing ? 1 : 0;
}
// Follow a marked crossing when both of its entrances connect to the existing pavements.
function pedCrossingRoute(x, z, tx, tz) {
  const direct = hyp(tx - x, tz - z);
  let best = null,
    limit = direct + 15;
  for (const [cx, cz, dx, dz, width] of PED_CROSSINGS) {
    if (hyp(cx - x, cz - z) + hyp(cx - tx, cz - tz) >= limit) continue;
    const side = Math.sign((z - cz) * dx - (x - cx) * dz) || 1;
    if (side * ((tz - cz) * dx - (tx - cx) * dz) >= 0) continue;
    const off = side * (width / 2 + 1.2);
    const a = [cx - dz * off, cz + dx * off],
      b = [cx + dz * off, cz - dx * off];
    const length = hyp(x - a[0], z - a[1]) + Math.abs(off * 2) + hyp(tx - b[0], tz - b[1]);
    if (length >= limit || pedLeg(x, z, ...a) !== 0 || pedLeg(...a, ...b) !== 1 || pedLeg(...b, tx, tz) !== 0) continue;
    best = [
      [...a, 0],
      [...b, 1],
      [tx, tz, 0]
    ];
    limit = length;
  }
  return best;
}
(function buildPedNet() {
  const ok = ['pedestrian', 'footway', 'residential', 'living_street', 'tertiary', 'secondary', 'primary', 'unclassified', 'steps', 'tertiary_link'];
  DATA.R.forEach((rd, ri) => {
    const t = RTN[rd[0]];
    if (!ok.includes(t) || rd[3] & 4) return;
    // v1.4.41 (Jonay, 22-nov: «la gente camina por el aire en muchos puentes… no deberían ni intentar caminar por ahí»):
    // no walking along bridges, raised roads or sunk ones (people were put at the height of the ground under them)
    if (rd[3] & 2) return; // (the raised and sunk ones are known later: pedPruneDecks)
    if (pedestrianFastRoad(rd) || (t === 'primary' && rd[3] & 1)) return; // v1.1.0 (Jonay: «no debería haber NPC caminando por las autopistas»): no fast roads, nor one carriageway of a dual one (its side is the other carriageway)
    const road = !['pedestrian', 'footway', 'steps'].includes(t);
    const id = PEDWAYS.length;
    RI2PW.set(ri, id);
    PEDWAYS.push({ c: rd[4], road, w: rd[2], hist: isHistoric(rd[4][0], rd[4][1]), t });
    const c = rd[4];
    for (let i = 0; i < c.length; i += 2) {
      const k = c[i] + ',' + c[i + 1];
      let l = PEDKEY.get(k);
      if (!l) PEDKEY.set(k, (l = []));
      l.push([id, i / 2]);
    }
  });
  // v1.4.67 (Jonay, Plaza del Doctor Olivera X −537, Y −304: «los peatones se meten todos en este cuadro y no salen… van
  // adelante y atrás como locos… como si fuera el único trozo de acera cuando toda esa zona es peatonal»): a footway of
  // the OSM 2 points long, loose in the middle of the square (it touches no other way), was the nearest way for everyone
  // spawned there, and its two ends turned them back. People do not walk, nor are put, on a group of connected ways that
  // adds up to less than 40 m
  const parent = PEDWAYS.map((_, i) => i);
  const root = (i) => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  for (const list of PEDKEY.values()) for (let k = 1; k < list.length; k++) parent[root(list[k][0])] = root(list[0][0]);
  const total = new Map();
  PEDWAYS.forEach((W, i) => {
    let len = 0;
    for (let k = 0; k + 3 < W.c.length; k += 2) len += hyp(W.c[k + 2] - W.c[k], W.c[k + 3] - W.c[k + 1]);
    const r = root(i);
    total.set(r, (total.get(r) || 0) + len);
  });
  let n = 0;
  PEDWAYS.forEach((W, i) => {
    if (total.get(root(i)) < 40) {
      W.dead = true;
      n++;
    }
  });
  window.__pedIslas = n; // (tests)
})();
const PEDS = [];
/** v1.4.75: the height a person stands at, by the same rule as the player (walkGroundY, 04_world.js). The tunnels and low
 *  floors (lowAt, a walk over a list) are looked up every 6 frames while the person is out of them, every frame inside */
function pedGroundY(p) {
  const h = heightAt(p.x, p.z),
    g = paintedGround(p.x, p.z, h, p._gy) + 0.17; // (v1.4.81: the drawn paving, 04_world.js)
  if (!(p._lwT > 0) || p._lwy === p._lwy) {
    p._lwT = 6;
    const lw = lowAt(p.x, p.z, p._gy === undefined ? g : p._gy);
    p._lwy = lw ? lw.y : NaN;
  }
  p._lwT--;
  let y = g;
  if (p._lwy === p._lwy) y = p._lwy;
  else {
    const sf = surfAt(p.x, p.z);
    if (sf - h < 1.6 && sf + 0.07 > g) y = sf + 0.07;
  }
  p._gy = y;
  return y;
}
function newPedHuman(can, long = Math.random() < 0.45) {
  return can
    ? makeHuman({ random: true, shirt: 0xffd400, pants: 0x1f4ea8, female: false, sleeve: false, cap: Math.random() < 0.5 ? 0xffd400 : undefined })
    : makeHuman({
        random: true,
        variedClothes: true,
        female: long,
        shirt: long && Math.random() < 0.5 ? pick([0xc2185b, 0x7b1fa2, 0xf06292, 0xffffff, 0x80cbc4]) : undefined
      });
}

const PEDLINES = [
  '¡Guas, mira por dónde vas, chacho!',
  '¡Guas, mi niño!',
  '¡Mira por dónde vas, chacho!',
  '¡Ay mi madre!',
  '¿Qué pasó, mi niño?',
  '¡Fuerte empujón, eh!',
  'Muchacho, ten cuidado…',
  '¡Chacho, qué fuerte!',
  '¡Estás tolete o qué!'
];
let pedDecksPruned = false;
function pedPruneDecks() {
  // v1.4.41: the raised and sunk roads are only known once the world is built: their pavements are not walked either
  pedDecksPruned = true;
  for (const [ri, id] of RI2PW)
    if ((typeof RAISE !== 'undefined' && RAISE.has(ri)) || (typeof DEP !== 'undefined' && DEP.has(ri))) PEDWAYS[id].dead = true;
}
function spawnPed(x, z, near = false) {
  if (PEDS.length > Q.peds + 8) return null;
  if (!pedDecksPruned) pedPruneDecks();
  if (!near && !livePedRoads.size) for (const [ri, way] of RI2PW) if (!PEDWAYS[way].dead) livePedRoads.add(DATA.R[ri]);
  const long = Math.random() < 0.45;
  const can = Math.random() < 0.08;
  const H = can ? takeHuman('can', () => newPedHuman(true)) : takeHuman('ped', () => newPedHuman(false, long));
  scene.add(H.root);
  const p = {
    canarion: can,
    H,
    x,
    z,
    h: Math.random() * 6.28,
    speed: rnd(1.1, 1.6),
    way: -1,
    seg: 0,
    dir: 1,
    off: 0,
    flee: 0,
    down: 0,
    fleeFrom: null,
    talk: 0,
    // v1.4.64 (sonda_basura_bench.py): the fields a person gets later, here and in the same order (Car, 07_vehicles.js):
    // with 5 hidden «shapes» every read of their numbers in the loops over people left a new number in memory
    crossing: false,
    crossRoute: null,
    leg: null,
    stuck: 0,
    lastBlockedDir: null,
    strikes: 0
  };
  if (!near) {
    const rd = ROADSEG.nearest(x, z, isLivePedWay);
    if (!rd) {
      releaseHuman(can ? 'can' : 'ped', H);
      return null;
    }
    const way = RI2PW.has(rd.ri) ? RI2PW.get(rd.ri) : -1;
    if (way < 0) {
      releaseHuman(can ? 'can' : 'ped', H);
      return null;
    }
    const W = PEDWAYS[way];
    if (W.dead) {
      releaseHuman(can ? 'can' : 'ped', H);
      return null;
    } // v1.2.0: a way with no pavement at ground level (corrCutFootways)
    p.way = way;
    p.seg = rd.i / 2;
    p.dir = Math.random() < 0.5 ? 1 : -1;
    if (p.dir < 0) p.seg += 1;
    p.off = W.road ? (W.w / 2 + 1.1) * (Math.random() < 0.5 ? 1 : -1) : rnd(-W.w / 3, W.w / 3);
    const L = hyp(rd.dx, rd.dz) || 1;
    p.x = rd.x - (rd.dz / L) * p.off;
    p.z = rd.z + (rd.dx / L) * p.off;
    const safePoint = () => {
      const r = COL.resolve(p.x, p.z, 0.3);
      p.x = r.x;
      p.z = r.z;
      return !pedOnRoad(p.x, p.z) && !wallBuildingAt(p.x, p.z);
    };
    if (!safePoint()) {
      p.off = -p.off;
      p.x = rd.x - (rd.dz / L) * p.off;
      p.z = rd.z + (rd.dx / L) * p.off;
      if (!safePoint()) {
        releaseHuman(can ? 'can' : 'ped', H);
        return null;
      }
    }
  }
  PEDS.push(p);
  return p;
}
const livePedRoads = new Set();
function isLivePedWay(road) {
  return livePedRoads.has(road);
}
function pedTarget(p) {
  const W = PEDWAYS[p.way];
  const c = W.c;
  const n = c.length / 2;
  const i = p.seg,
    j = p.seg + p.dir;
  if (j < 0 || j >= n) return null;
  const x1 = c[i * 2],
    z1 = c[i * 2 + 1],
    x2 = c[j * 2],
    z2 = c[j * 2 + 1];
  const L = hyp(x2 - x1, z2 - z1) || 1;
  const dx = (x2 - x1) / L,
    dz = (z2 - z1) / L;
  const off = p.off * p.dir; // keep same physical side
  return [x2 - dz * off, z2 + dx * off];
}
function advancePed(p) {
  const W = PEDWAYS[p.way];
  const n = W.c.length / 2;
  p.leg = null;
  p.crossRoute = null;
  p.seg = clamp(p.seg + p.dir, 0, n - 1);
  if (p.seg <= 0 || p.seg >= n - 1 || Math.random() < 0.12) {
    const k = W.c[p.seg * 2] + ',' + W.c[p.seg * 2 + 1];
    const opts = (PEDKEY.get(k) || []).filter((o) => (o[0] !== p.way || Math.random() < 0.1) && !PEDWAYS[o[0]].dead);
    if (opts.length) {
      const o = pick(opts);
      const NW = PEDWAYS[o[0]];
      const nn = NW.c.length / 2;
      p.way = o[0];
      p.seg = o[1];
      p.dir = o[1] >= nn - 1 ? -1 : o[1] <= 0 ? 1 : Math.random() < 0.5 ? 1 : -1;
      const s = Math.sign(p.off) || 1;
      p.off = NW.road ? (NW.w / 2 + 1.1) * s : rnd(-NW.w / 3, NW.w / 3);
    } else if (p.seg <= 0 || p.seg >= n - 1) {
      p.dir = -p.dir;
    }
  }
}
function updatePeds(dt) {
  if (PLAYER.interior) {
    for (const h of INT_NPCS) animHuman(h, dt, 0);
    return;
  }
  updatePedsPart1();
  for (const p of PEDS) {
    updatePedsEach(p, dt);
  }
}
/** (v1.1.7, code quality) the body of a loop of updatePeds, split out of it */
function updatePedsEach(p, dt) {
  const dp = hyp(p.x - PLAYER.x, p.z - PLAYER.z);
  if (p.down > 0) {
    p.down -= dt;
    p.x += (p.vx || 0) * dt;
    p.z += (p.vz || 0) * dt;
    p.vx *= 0.9;
    p.vz *= 0.9;
    const r = COL.resolve(p.x, p.z, 0.3);
    p.x = r.x;
    p.z = r.z;
    animHuman(p.H, dt, 0, 'down');
    if (p.down <= 0) {
      p.flee = 10;
      p.fleeFrom = [PLAYER.x, PLAYER.z];
    }
    p.H.root.position.set(p.x, pedGroundY(p), p.z);
    return;
  }
  updatePedsEachPart1(p, dp);
  if (p.down > 0) return;
  if (combatPed(p, dt)) return;
  if (p.wetChase > 0 && typeof wetChasePed === 'function' && wetChasePed(p, dt)) return; // v0.76: soaked with the water rifle, he comes for you
  // danger → flee
  if (PLAYER.car && PLAYER.car.speed > 9 && dp < 12) {
    p.flee = 5;
    p.fleeFrom = [PLAYER.x, PLAYER.z];
  }
  if (WANTED.level > 0 && dp < 25 && Math.random() < 0.01) {
    p.flee = 6;
    p.fleeFrom = [PLAYER.x, PLAYER.z];
  }
  let tx, tz, sp;
  p.crossing = false;
  if (p.flee > 0) {
    p.flee -= dt;
    p.leg = null;
    p.crossRoute = null;
    const fx = p.x - p.fleeFrom[0],
      fz = p.z - p.fleeFrom[1],
      fl = hyp(fx, fz) || 1;
    tx = p.x + (fx / fl) * 5;
    tz = p.z + (fz / fl) * 5;
    sp = 5.2;
  } else if (p.way >= 0) {
    const t = pedTarget(p);
    if (!t) {
      advancePed(p);
      return;
    }
    if (!p.leg) {
      const crossing = pedLeg(p.x, p.z, ...t);
      p.crossRoute = crossing > 0 ? pedCrossingRoute(p.x, p.z, ...t) : null;
      p.leg = p.crossRoute ? p.crossRoute.shift() : [...t, crossing];
    }
    [tx, tz] = p.leg;
    const length = hyp(tx - p.x, tz - p.z);
    if (length < 0.45 && p.crossRoute?.length) {
      p.leg = p.crossRoute.shift();
      return;
    }
    if (p.leg[2] < 0 || length < 0.45) {
      if (p.leg[2] < 0 && length > 3 && p.dir === p.lastBlockedDir) p.way = -1;
      if (p.way >= 0) {
        if (p.leg[2] < 0) p.lastBlockedDir = p.dir;
        else p.lastBlockedDir = null;
        advancePed(p);
      }
      return;
    }
    const onAsphalt = p.leg[2] > 0 && pedOnRoad(p.x, p.z);
    p.crossing = onAsphalt;
    sp = onAsphalt ? 3.5 : p.speed;
  } else {
    sp = 0;
    tx = p.x;
    tz = p.z;
    if (p.flee <= 0) p.way = -1;
  }
  updatePedsEachPart2(p);
  // idle chatting
  let dx = tx - p.x,
    dz = tz - p.z;
  const L = hyp(dx, dz);
  if (p.crossing || p.flee > 0) p.talk = 0;
  else if (p.talk > 0) {
    p.talk -= dt;
    sp = 0;
  } else if (Math.random() < 0.0007) p.talk = rnd(2, 6);
  let mv = 0;
  const ox = p.x,
    oz = p.z;
  if (L > 0.05 && sp > 0) {
    dx /= L;
    dz /= L;
    mv = sp;
    p.h += angDiff(p.h, Math.atan2(dx, dz)) * clamp(dt * 6, 0, 1);
    p.x += dx * sp * dt;
    p.z += dz * sp * dt;
  }
  updatePedsEachPart3(dp, p);
  if (
    (p.flee > 0 || p.crossing || hyp(p.x - ox, p.z - oz) > mv * dt + 0.05) &&
    pedOnRoad(p.x, p.z, pedestrianFastRoad) &&
    !pedOnRoad(ox, oz, pedestrianFastRoad)
  ) {
    p.x = ox;
    p.z = oz;
    p.leg = null;
  }
  // v1.4.82: nor into a hole of the ground (a ramp's mouth, a stairwell: pedInHole, 05m_parking.js)
  if (pedInHole(p.x, p.z) && !pedInHole(ox, oz)) {
    p.x = ox;
    p.z = oz;
    p.leg = null;
  }
  // walking into a wall? (moving much less than intended) → step towards the middle of the way, then turn round, then give up
  if (mv > 0 && dt > 0) {
    const real = hyp(p.x - ox, p.z - oz);
    if (real < mv * dt * 0.35) p.stuck = (p.stuck || 0) + dt;
    else p.stuck = Math.max(0, (p.stuck || 0) - dt * 2);
  }
  if (p.stuck > 0.45) {
    p.stuck = 0;
    p.strikes = (p.strikes || 0) + 1;
    if (p.flee > 0) {
      const a = Math.atan2(p.x - p.fleeFrom[0], p.z - p.fleeFrom[1]) + (Math.random() < 0.5 ? 1.3 : -1.3);
      p.fleeFrom = [p.x - Math.sin(a) * 5, p.z - Math.cos(a) * 5];
    } else if (p.way >= 0) {
      const W = PEDWAYS[p.way];
      if (W.road && p.strikes < 3) p.off += Math.sign(p.off) * 0.35;
      else p.dir = -p.dir;
      p.leg = null;
      p.crossRoute = null;
    }
    if (p.strikes >= 5) {
      if (dp > 35) {
        p.gone = true;
      } else {
        p.way = -1;
        p.strikes = 0;
      }
    }
  } else if (mv > 0 && (p.stuck || 0) === 0 && p.strikes) p.strikes = Math.max(0, p.strikes - dt * 0.2);
  animHuman(p.H, dt, mv);
  p.H.root.position.set(p.x, pedGroundY(p), p.z);
  p.H.root.rotation.y = p.h;
  p.H.root.visible = dp < 110;
}
/** (v1.1.7, code quality) part of updatePedsEach: separation from player */
function updatePedsEachPart3(dp, p) {
  // separation from player
  if (!PLAYER.car && dp < 0.75) {
    const k = (0.75 - dp) / (dp || 1);
    p.x += (p.x - PLAYER.x) * k;
    p.z += (p.z - PLAYER.z) * k;
    if (PLAYER.speed > 3 && Math.random() < 0.05) {
      SUB.show(p.canarion ? '<b>Canarión:</b> ' + pick(LINES.canBrav) : pick(PEDLINES), 2.5);
      p.flee = 2;
      p.fleeFrom = [PLAYER.x, PLAYER.z];
    }
  }
  const r = COL.resolve(p.x, p.z, 0.3);
  p.x = r.x;
  p.z = r.z;
}
/** (v1.1.7, code quality) part of updatePedsEach */
function updatePedsEachPart2(p) {
  if (p.way < 0 && p.flee <= 0) {
    const rd = ROADSEG.nearest(p.x, p.z, isLivePedWay);
    if (rd && rd.d < 12) {
      const w = RI2PW.has(rd.ri) ? RI2PW.get(rd.ri) : -1;
      if (w >= 0) {
        p.way = w;
        p.seg = rd.i / 2;
        p.dir = 1;
        const sign = Math.sign((p.z - rd.z) * rd.dx - (p.x - rd.x) * rd.dz) || 1;
        p.off = PEDWAYS[w].road ? sign * (PEDWAYS[w].w / 2 + 1.1) : 0;
        p.leg = null;
      }
    }
  }
}
/** (v1.1.7, code quality) part of updatePedsEach: hit by cars */
function updatePedsEachPart1(p, dp) {
  // hit by cars
  // (v1.4.64, sonda_basura_bench.py: c.speed first, for every person and every car, ~4.000 calls a frame, each leaving a
  // number in memory: the cheap distance test first, and the speed squared without calling anything)
  for (let k = 0; k < CARS.length; k++) {
    const c = CARS[k];
    if (Math.abs(c.x - p.x) > 7 || Math.abs(c.z - p.z) > 7 || c.vx * c.vx + c.vz * c.vz < 16 || underground(c.x, c.z, c.y)) continue;
    for (const [cx, cz, cr] of c.circles()) {
      if (hyp(p.x - cx, p.z - cz) < cr + 0.3) {
        p.down = 4;
        p.vx = c.vx * 0.8 + rnd(-2, 2);
        p.vz = c.vz * 0.8 + rnd(-2, 2);
        AUDIO.thud(dp);
        if (c.driver === 'player') {
          WANTED.crime(1, 'Atropello');
          MISSIONS.onEvent('hitped');
        }
        break;
      }
    }
    if (p.down > 0) break;
  }
}
const _pedDir = new THREE.Vector3();
/** (v1.1.7, code quality) part of updatePeds: spawn/despawn */
function updatePedsPart1() {
  // spawn/despawn
  for (let i = PEDS.length - 1; i >= 0; i--) {
    const p = PEDS[i];
    if (p.gone || hyp(p.x - PLAYER.x, p.z - PLAYER.z) > 170) {
      releaseHuman(p.canarion ? 'can' : 'ped', p.H);
      PEDS.splice(i, 1);
    }
  }
  // v1.4.47 (Jonay: «en calles largas así, con visibilidad, los NPC van apareciendo de golpe haciendo POP»): somebody new
  // never appears in front of the camera closer than 110 m: up to 6 tries, behind or to the sides, or far; else next frame
  if (PEDS.length < Q.peds) {
    const fx = -Math.sin(CAM.yaw || 0),
      fz = -Math.cos(CAM.yaw || 0);
    let fwd = [fx, fz];
    if (typeof camera !== 'undefined') {
      const v = camera.getWorldDirection(_pedDir);
      const l = hyp(v.x, v.z) || 1;
      fwd = [v.x / l, v.z / l];
    }
    for (let k = 0; k < 6; k++) {
      const a = Math.random() * 6.28,
        d = rnd(35, 140),
        sx = Math.sin(a),
        sz = Math.cos(a);
      if (d < 110 && sx * fwd[0] + sz * fwd[1] > 0.45) continue; // (in view: about ±63°)
      spawnPed(PLAYER.x + sx * d, PLAYER.z + sz * d);
      break;
    }
  }
}

// ---------- wanted
const WANTED = {
  level: 0,
  unseen: 0,
  flash: 0,
  bustT: 0,
  crime(n, reason) {
    if (!n || GAME.state !== 'play') return;
    const now = performance.now();
    if (reason && reason === this.lastR && now - this.lastT < 5000) return;
    this.lastR = reason;
    this.lastT = now;
    const before = Math.ceil(this.level);
    this.level = clamp(this.level + n, 0, 5);
    this.unseen = 0;
    if (Math.ceil(this.level) > before) {
      HUD.toast(reason ? reason + '  ★' : '★ Nivel de búsqueda', '#ffcf40');
      AUDIO.wanted();
      if (this.level > 4) LOGROS.count('estrellas5'); // v1.4.76 (12n_logros.js)
    }
  },
  update(dt) {
    const police = CARS.filter((c) => c.type === 'police' && c.driver === 'police');
    const stars = Math.ceil(this.level);
    if (stars > 0) {
      const want = Math.min(7, stars + (stars >= 3 ? 1 : 0) + (this.armed ? 2 : 0));
      if (police.length < want && Math.random() < dt * 0.8) {
        const sp = trafficSpawnPoint(90, 190, true);
        if (sp) {
          const c = new Car('police', 0xf5f7fa, 0, 0, 0);
          spawnTraffic(c, sp[0], sp[1], sp[2]);
          c.mode = 'physics';
          c.driver = 'police';
          c.siren = true;
          if (this.armed) {
            c.T.maxV *= 1.18;
            c.T.acc *= 1.4;
            c.T.grip *= 1.15;
          }
        }
      }
      // seen?
      let seen = false;
      for (const c of police) {
        const d = hyp(c.x - PLAYER.x, c.z - PLAYER.z);
        if (d < 75 && COL.raycast(c.x, c.z, PLAYER.x, PLAYER.z) >= 1) {
          seen = true;
          break;
        }
      }
      if (!seen && copsSee()) seen = true;
      if (seen) this.unseen = 0;
      else this.unseen += dt;
      this.flash = seen ? 0 : this.unseen;
      if (this.unseen > (9 + stars * 3) * (this.armed ? 1.8 : 1)) {
        if (stars >= 3) LOGROS.count('escapes'); // v1.4.76 (12n_logros.js)
        this.level = 0;
        this.unseen = 0;
        this.armed = false;
        this.fine = 0;
        HUD.toast('Has despistado a la policía', '#9be38a');
        MISSIONS.onEvent('lost');
      }
      // busted
      let near = false;
      for (const c of police) {
        const d = hyp(c.x - PLAYER.x, c.z - PLAYER.z);
        if (d < (PLAYER.car ? 6 : 7) && c.speed < 4 && !c.bailed) near = true;
      }
      const nearFoot = !PLAYER.car && copsNear();
      if (nearFoot) near = true;
      const slow = PLAYER.car ? PLAYER.car.speed < 1.5 : PLAYER.speed < 2.5 || PLAYER.down > 0;
      // batons: on foot and within reach of a stopped patrol car, the officers lay into you
      if (near && !PLAYER.car && !nearFoot) {
        this.batonT = (this.batonT || 0) - dt;
        if (this.batonT <= 0) {
          this.batonT = rnd(0.9, 1.5);
          const dmg = rnd(5, 9) * (0.8 + stars * 0.15);
          PLAYER.health -= dmg;
          CAM.shake = 0.35;
          AUDIO.crash(4);
          HUD.toast('¡Porrazo de la Policía Local! -' + Math.round(dmg) + ' salud', '#ffb3b3', 1.5);
          if (PLAYER.health <= 0) {
            GAME.wasted();
            return;
          }
        }
      }
      if (near && slow) {
        this.bustT += dt;
        if (this.bustT > (PLAYER.car ? 2.5 : 1.3)) GAME.busted();
      } else this.bustT = Math.max(0, this.bustT - dt);
    } else {
      for (const c of police) {
        c.siren = false;
        if (hyp(c.x - PLAYER.x, c.z - PLAYER.z) > 60) c.remove();
        else {
          c.ctl = { thr: 0, brk: 1, steer: 0, hb: 0 };
        }
      }
    }
    for (const c of police) if (stars > 0) updatePoliceAI(c, dt);
  },
  reset() {
    this.level = 0;
    this.unseen = 0;
    this.bustT = 0;
    this.armed = false;
    this.fine = 0;
    for (const c of CARS.slice()) if (c.driver === 'police') c.remove();
    for (const c of COPS.slice()) removeCop(c);
  }
};
