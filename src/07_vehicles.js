// ============ road graph, vehicles, traffic, police, tram ============
const GRAPH = (() => {
  const n = DATA.G.n;
  const nodes = [];
  for (let i = 0; i < n.length; i += 2) nodes.push({ x: n[i], z: n[i + 1], out: [] });
  const edges = DATA.G.e.map((e, i) => {
    const pts = [nodes[e[0]].x, nodes[e[0]].z, ...e[6], nodes[e[1]].x, nodes[e[1]].z];
    const cum = [0];
    for (let k = 2; k < pts.length; k += 2) cum.push(cum[cum.length - 1] + hyp(pts[k] - pts[k - 2], pts[k + 1] - pts[k - 1]));
    const type = RTN[e[2]];
    const w = e[4];
    const speed =
      {
        motorway: 25,
        motorway_link: 16,
        trunk: 20,
        primary: 14,
        primary_link: 11,
        secondary: 13,
        secondary_link: 10,
        tertiary: 11.5,
        tertiary_link: 9,
        unclassified: 9,
        residential: 8.5
      }[type] || 8;
    return { i, a: e[0], b: e[1], type, oneway: !!e[3], w, name: e[5], pts, cum, len: cum[cum.length - 1], speed };
  });
  edges.forEach((e) => {
    if (e.len < 0.5) return;
    nodes[e.a].out.push({ e: e.i, dir: 1 });
    if (!e.oneway) nodes[e.b].out.push({ e: e.i, dir: -1 });
  });
  // v1.0.9 (Jonay: «para la ruta en coche evitemos tener en cuenta el sentido de la calle salvo en autopistas, Vía de Ronda
  // y vías rápidas»): the GPS may go the wrong way along a one-way street; the traffic keeps to the real senses
  const fastRoad = (E) =>
    /^(motorway|trunk)/.test(E.type) ||
    /V[ií]a de Ronda|Autopista|Autov[ií]a|Carretera General del Norte/i.test(
      typeof E.name === 'number' ? (E.name >= 0 ? DATA.S[E.name] || '' : '') : E.name || ''
    ); // (the name is an index into DATA.S)
  edges.forEach((e) => {
    if (e.len >= 0.5) e.fast = fastRoad(e);
  });
  nodes.forEach((nd) => {
    nd.gout = nd.out.slice();
  });
  edges.forEach((e) => {
    if (e.len >= 0.5 && e.oneway && !e.fast) nodes[e.b].gout.push({ e: e.i, dir: -1 });
  });
  // node spatial grid
  const NG = new Map(),
    CS = 60;
  nodes.forEach((nd, i) => {
    const k = Math.floor(nd.x / CS) * 1000 + Math.floor(nd.z / CS);
    let l = NG.get(k);
    if (!l) NG.set(k, (l = []));
    l.push(i);
  });
  function nearestNode(x, z, needOut = true) {
    let best = -1,
      bd = 1e12;
    for (let r = 1; r <= 4 && best < 0; r++) {
      const a0 = Math.floor(x / CS),
        b0 = Math.floor(z / CS);
      for (let a = a0 - r; a <= a0 + r; a++)
        for (let b = b0 - r; b <= b0 + r; b++) {
          const l = NG.get(a * 1000 + b);
          if (!l) continue;
          for (const i of l) {
            if (needOut && !nodes[i].out.length) continue;
            const d = (nodes[i].x - x) ** 2 + (nodes[i].z - z) ** 2;
            if (d < bd) {
              bd = d;
              best = i;
            }
          }
        }
    }
    return best;
  }
  function sample(e, dir, s, off, out) {
    // position at distance s along edge in travel dir with lateral offset (right side)
    const E = edges[e];
    let d = dir > 0 ? s : E.len - s;
    d = clamp(d, 0, E.len);
    const c = E.cum;
    let k = 1;
    while (k < c.length - 1 && c[k] < d) k++;
    const t = (d - c[k - 1]) / (c[k] - c[k - 1] || 1);
    const p = E.pts;
    const x1 = p[(k - 1) * 2],
      z1 = p[(k - 1) * 2 + 1],
      x2 = p[k * 2],
      z2 = p[k * 2 + 1];
    let dx = (x2 - x1) * dir,
      dz = (z2 - z1) * dir;
    const L = hyp(dx, dz) || 1;
    dx /= L;
    dz /= L;
    out.x = x1 + (x2 - x1) * t - dz * off;
    out.z = z1 + (z2 - z1) * t + dx * off;
    out.dx = dx;
    out.dz = dz;
    return out;
  }
  // A* over nodes (edge-aware), returns list of points [x,z,...]
  function route(from, to, gps = false) {
    if (from < 0 || to < 0) return null;
    const g = new Map([[from, 0]]),
      came = new Map();
    const open = [[0, from]];
    const H = (i) => hyp(nodes[i].x - nodes[to].x, nodes[i].z - nodes[to].z);
    let it = 0;
    while (open.length && it++ < 6000) {
      let bi = 0;
      for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i;
      const [, cur] = open.splice(bi, 1)[0];
      if (cur === to) break;
      for (const o of gps ? nodes[cur].gout : nodes[cur].out) {
        const E = edges[o.e];
        const nx = o.dir > 0 ? E.b : E.a;
        const ng = g.get(cur) + E.len * (E.type.startsWith('motorway') ? 0.7 : 1);
        if (ng < (g.has(nx) ? g.get(nx) : 1e12)) {
          g.set(nx, ng);
          came.set(nx, [cur, o]);
          open.push([ng + H(nx), nx]);
        }
      }
    }
    if (!came.has(to) && from !== to) return null;
    const segs = [];
    let c = to;
    while (c !== from) {
      const [p, o] = came.get(c);
      segs.push(o);
      c = p;
    }
    segs.reverse();
    const pts = [nodes[from].x, nodes[from].z];
    for (const o of segs) {
      const E = edges[o.e];
      const p = E.pts;
      const n2 = p.length / 2;
      for (let k = 1; k < n2; k++) {
        const idx = o.dir > 0 ? k : n2 - 1 - k;
        pts.push(p[idx * 2], p[idx * 2 + 1]);
      }
    }
    return pts;
  }
  // edge grid (every edge in the cells its points touch) and the edge nearest to a point, with the projection on it
  const EG = new Map();
  edges.forEach((E) => {
    if (E.len < 0.5) return;
    const seen = new Set();
    for (let k = 0; k < E.pts.length; k += 2) {
      const key = Math.floor(E.pts[k] / CS) * 1000 + Math.floor(E.pts[k + 1] / CS);
      if (seen.has(key)) continue;
      seen.add(key);
      let l = EG.get(key);
      if (!l) EG.set(key, (l = []));
      l.push(E.i);
    }
  });
  function nearestEdge(x, z, maxD = 30) {
    let best = null,
      bd = maxD;
    const a0 = Math.floor(x / CS),
      b0 = Math.floor(z / CS);
    for (let a = a0 - 1; a <= a0 + 1; a++)
      for (let b = b0 - 1; b <= b0 + 1; b++) {
        const l = EG.get(a * 1000 + b);
        if (!l) continue;
        for (const ei of l) {
          const E = edges[ei],
            p = E.pts;
          for (let k = 2; k < p.length; k += 2) {
            const ax = p[k - 2],
              az = p[k - 1],
              dx = p[k] - ax,
              dz = p[k + 1] - az,
              L2 = dx * dx + dz * dz || 1;
            const t = clamp(((x - ax) * dx + (z - az) * dz) / L2, 0, 1);
            const qx = ax + dx * t,
              qz = az + dz * t,
              d = hyp(x - qx, z - qz);
            if (d < bd) {
              bd = d;
              best = { e: ei, k: k / 2, x: qx, z: qz, d, s: E.cum[k / 2 - 1] + (E.cum[k / 2] - E.cum[k / 2 - 1]) * t, dx, dz };
            }
          }
        }
      }
    return best;
  }
  function edgePoints(projection, dir, outward) {
    const p = edges[projection.e].pts;
    const points = [projection.x, projection.z];
    if (dir > 0) for (let i = projection.k * 2; i < p.length; i += 2) points.push(p[i], p[i + 1]);
    else for (let i = (projection.k - 1) * 2; i >= 0; i -= 2) points.push(p[i], p[i + 1]);
    if (outward) return points;
    const reversed = [];
    for (let i = points.length - 2; i >= 0; i -= 2) reversed.push(points[i], points[i + 1]);
    return reversed;
  }
  function gpsWeight(edge) {
    return edge.type === 'motorway' ? 0.97 : 1;
  }
  function turnCost(dx, dz, nx, nz) {
    const magnitude = hyp(dx, dz) * hyp(nx, nz);
    return magnitude ? 6 * (1 - clamp((dx * nx + dz * nz) / magnitude, -1, 1)) : 0;
  }
  // Multi-source A*: test both directions from the car and both approaches to the destination.
  function routeFrom(x, z, h, tx, tz) {
    const ne = nearestEdge(x, z, 25),
      te = nearestEdge(tx, tz, 40);
    const legal = (edge, dir) => dir > 0 || !edge.oneway || !edge.fast;
    const ahead = ne && Math.sin(h) * ne.dx + Math.cos(h) * ne.dz < 0 ? -1 : 1;
    const lead = ne && edges[ne.e],
      tail = te && edges[te.e];
    const turnAround = (dir) => (dir === ahead ? 0 : 38);
    const segment = (edge, dir, entering) => {
      const p = edge.pts;
      const i = dir > 0 === entering ? p.length - 4 : 0;
      return [(p[i + 2] - p[i]) * dir, (p[i + 3] - p[i + 1]) * dir];
    };
    const entries = lead
      ? [1, -1]
          .filter((dir) => legal(lead, dir))
          .map((dir) => ({
            at: dir > 0 ? lead.b : lead.a,
            cost: (dir > 0 ? lead.len - ne.s : ne.s) * gpsWeight(lead) + turnAround(dir),
            dir,
            edge: lead,
            points: edgePoints(ne, dir, true)
          }))
      : [{ at: nearestNode(x, z), cost: 0, points: [] }];
    const exits = tail
      ? [1, -1]
          .filter((dir) => legal(tail, dir))
          .map((dir) => ({
            at: dir > 0 ? tail.a : tail.b,
            cost: (dir > 0 ? te.s : tail.len - te.s) * gpsWeight(tail),
            vector: segment(tail, dir, false),
            points: edgePoints(te, -dir, false)
          }))
      : [{ at: nearestNode(tx, tz), cost: 0, vector: [0, 0], points: [] }];
    let best = null;
    if (ne && te && ne.e === te.e) {
      const dir = te.s >= ne.s ? 1 : -1;
      if (legal(lead, dir)) {
        const points = [ne.x, ne.z];
        if (dir > 0) for (let k = ne.k; k < te.k; k++) points.push(lead.pts[2 * k], lead.pts[2 * k + 1]);
        else for (let k = ne.k - 1; k >= te.k; k--) points.push(lead.pts[2 * k], lead.pts[2 * k + 1]);
        points.push(te.x, te.z);
        best = { cost: Math.abs(te.s - ne.s) * gpsWeight(lead) + turnAround(dir), direct: points };
      }
    }
    const queue = [],
      scores = new Map();
    const estimate = (node) => 0.97 * hyp(nodes[node].x - (te?.x ?? tx), nodes[node].z - (te?.z ?? tz));
    const push = (state) => {
      if (state.at < 0) return;
      const key = state.edge ? 2 * state.edge.i + (state.dir > 0 ? 1 : 0) : -1;
      if (state.cost >= (scores.get(key)?.cost ?? Infinity)) return;
      state.key = key;
      state.priority = state.cost + estimate(state.at);
      scores.set(key, state);
      let i = queue.length;
      queue.push(state);
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (queue[parent].priority <= state.priority) break;
        queue[i] = queue[parent];
        i = parent;
      }
      queue[i] = state;
    };
    function pop() {
      const first = queue[0],
        last = queue.pop();
      if (!queue.length) return first;
      let i = 0;
      while (2 * i + 1 < queue.length) {
        let child = 2 * i + 1;
        if (child + 1 < queue.length && queue[child + 1].priority < queue[child].priority) child++;
        if (queue[child].priority >= last.priority) break;
        queue[i] = queue[child];
        i = child;
      }
      queue[i] = last;
      return first;
    }
    entries.forEach(push);
    for (let i = 0; queue.length && i < 12000; i++) {
      const state = pop();
      if (state.priority >= (best?.cost ?? Infinity)) break;
      if (scores.get(state.key) !== state) continue;
      const [dx, dz] = state.edge ? segment(state.edge, state.dir, true) : [0, 0];
      for (const end of exits) {
        if (end.at !== state.at) continue;
        const cost = state.cost + end.cost + turnCost(dx, dz, ...end.vector);
        if (cost < (best?.cost ?? Infinity)) best = { cost, state, end };
      }
      for (const o of nodes[state.at].gout) {
        const e = edges[o.e];
        if (state.edge === e) continue;
        const cost = state.cost + e.len * gpsWeight(e) + turnCost(dx, dz, ...segment(e, o.dir, false));
        push({ at: o.dir > 0 ? e.b : e.a, edge: e, dir: o.dir, prior: state, cost });
      }
    }
    if (!best) return null;
    let points = best.direct;
    if (!points) {
      const legs = [];
      let start = best.state;
      while (start.prior) {
        legs.push(start);
        start = start.prior;
      }
      points = [...start.points];
      for (const leg of legs.reverse()) {
        const p = leg.edge.pts;
        if (leg.dir > 0) points.push(...p);
        else for (let k = p.length - 2; k >= 0; k -= 2) points.push(p[k], p[k + 1]);
      }
      points.push(...best.end.points);
    }
    const result = [x, z];
    points.push(tx, tz);
    for (let k = 0; k < points.length; k += 2) {
      const l = result.length;
      if (hyp(points[k] - result[l - 2], points[k + 1] - result[l - 1]) > 0.02) result.push(points[k], points[k + 1]);
    }
    return result;
  }
  return { nodes, edges, nearestNode, nearestEdge, sample, route, routeFrom };
})();

// ---------- Car
// Each profile sets top speed (km/h) and launch acceleration (m/s²).
// Steering, mass and grip still come from the vehicle's existing chassis type.
const PERFORMANCE_BY_TYPE = {
  compact: [165, 7.3],
  sedan: [192, 8.5],
  suv: [177, 7.7],
  van: [151, 5.8],
  taxi: [182, 7.7],
  police: [204, 10.2],
  sport: [235, 12.4],
  bus: [95, 3.4],
  truck: [112, 4.2],
  moto: [150, 9]
};
const PERFORMANCE_BY_CATEGORY = {
  Urbano: [147, 6.6],
  Utilitario: [160, 7.2],
  Compacto: [179, 8.0],
  'Compacto deportivo': [215, 10.7],
  'Compacto eléctrico': [187, 9.6],
  Microcoche: [140, 6.5],
  Familiar: [185, 7.9],
  'Berlina eléctrica': [212, 11.0],
  'SUV coupé': [201, 9.5],
  'SUV coupé eléctrico': [181, 9.1],
  Todoterreno: [156, 6.5],
  'Pick-up': [157, 6.3],
  Monovolumen: [150, 5.9],
  'Furgón': [130, 4.9],
  'Grúa': [105, 4.0],
  Emergencias: [157, 6.7],
  Scooter: [105, 6.9],
  Maxiscooter: [146, 8.2],
  Naked: [204, 12.3],
  Ciclomotor: [60, 4.0]
};
const PERFORMANCE_BY_MODEL = {
  reventon: [270, 14.4],
  reventonGold: [324, 17.3], // v1.4.46 (Jonay: «métele aún más potencia y punta… un 25 % es demasiado, otro 10 % más»): 20 % more than the Reventón (v1.4.41: 10 %, [297, 15.8])
  fierilla: [252, 13.4],
  guancheGT: [232, 11.8],
  teypan: [224, 12.0],
  newton3: [204, 10.6],
  hubli: [211, 9.7],
  ltg: [214, 10.2],
  chayan: [207, 9.8],
  seta128: [132, 5.6],
  basura: [82, 2.9],
  bomberos: [103, 3.9],
  canter: [108, 4.0],
  daily2: [125, 4.9],
  sprinter: [136, 5.3]
};
function vehiclePerformance(model, type) {
  if (model?.moto) return [model.moto.top, model.moto.acc];
  return PERFORMANCE_BY_MODEL[model?.id] || PERFORMANCE_BY_CATEGORY[model?.cat] || PERFORMANCE_BY_TYPE[type];
}
const CARS = [];
const CARPOOL = {};
// audit P0.a: a car that does not go back to the pool (wrecked, or the pool for its model is full) frees what is its own:
// the paint material and any geometry not marked userData.shared; the moto rider goes back to the people pool.
function disposeCarMesh(m, rider) {
  if (rider) {
    unseatHuman(rider);
    releaseHuman('ped', rider);
  }
  if (!m) return;
  m.g.traverse((o) => {
    if (o.isMesh && o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
  });
  if (m.paint && !m.paint.userData.shared) m.paint.dispose();
  if (m.g.parent) m.g.parent.remove(m.g);
}
const tmpS = { x: 0, z: 0, dx: 0, dz: 0 };
class Car {
  static seq = 0;
  constructor(type, color, x, z, h, model) {
    if (model === undefined && CAR_GEO) model = modelForType(type);
    if (model) {
      type = model.phys;
    }
    this.type = type;
    this.model = model || null;
    this.color = isLivery(model) ? liveryColor(model) : (color ?? pickColor(model));
    this.T = model ? { ...VTYPES[model.phys], L: model.L, W: model.W, H: model.H, name: model.name } : { ...VTYPES[type] };
    const [topSpeed, acceleration] = vehiclePerformance(model, type);
    this.T.maxV = topSpeed / 3.6;
    this.T.acc = acceleration;
    if (model?.moto) this.T.grip = 10;
    // v1.4.47 (Jonay: «el Gold Edition, además de correr un 20 % más, también debe frenar un 20 % más, o no hay quien lo frene»)
    this.T.brkK = model && (model.id === 'reventonGold' || model.gold) ? 1.2 : 1; // (v1.4.57: and the Wasakaka Gold)
    // pool (audit P0.2): traffic cars that leave are kept and reused instead of building a new model every time
    const pk = model ? model.id + (model.phys === 'moto' ? ':m' : '') : null;
    const pooled = pk && CARPOOL[pk] && CARPOOL[pk].length ? CARPOOL[pk].pop() : null;
    this.poolKey = pk;
    this.rider = null; // (v1.4.64: every car has it, in the same place: see the end of the constructor)
    const m = pooled
      ? pooled.m
      : !model
        ? makeCarMesh(type, this.color)
        : model.phys === 'moto'
          ? makeMotoMesh(model, this.color)
          : makeOwnCarMesh(model, this.color);
    m.g.userData.noMerge = true;
    ACTORS.set(m.g, actorInfo(360, 70, 0.3, 0, null, null)); // v0.77: a car you can drive is never fused (05w_optimiza.js); v1.0.0: not drawn past 360 m
    if (pooled) {
      if (m.paint && !isLivery(model)) m.paint.color.set(this.color); // v1.4.19: police (3 models), ambulance, taxis, fire engine and tow truck keep their livery
      m.g.visible = true;
      // (v1.4.64: only a rider still seated on this motorbike; any other one is not this mesh's any more)
      this.rider = pooled.rider && pooled.rider.root.parent === m.g ? pooled.rider : null;
      if (this.rider) this.rider.root.visible = false;
    }
    if (m.moto && !this.rider) {
      this.rider = createMotoRider(m, model);
    }
    Object.assign(this, { mesh: m.g, body: m.body, wheels: m.wheels, hl: m.hl, tl: m.tl, bar: m.bar, paint: m.paint });
    this.lightBody = m.lightBody ?? null;
    if (this.lightBody) this.lightBody.material = restMat;
    this._m = m;
    scene.add(this.mesh);
    this.x = x;
    this.z = z;
    this.y = heightAt(x, z);
    this.h = h;
    this.vx = 0;
    this.vz = 0;
    this.yawRate = 0;
    this.steer = 0;
    this.ctl = { thr: 0, brk: 0, steer: 0, hb: 0 };
    this.mode = 'physics';
    this.driver = null;
    this.health = 100;
    this.wheelRot = 0;
    this.pitch = 0;
    this.roll = 0;
    this.fwdV = 0;
    this.dead = false;
    this.stuck = 0;
    this.siren = false;
    this.smokeT = 0;
    // v1.4.64 (sonda_basura_bench.py; tirones sueltos): every field a car gets later (physics, traffic, sync, missions) is
    // created here, always in the same order. Added later in a different order, the cars had 9 hidden «shapes» in V8 (and
    // the people 5): past 4, every read of a number like car.x goes the slow generic way and leaves a new number in
    // memory, thousands a frame in the loops over pairs of cars. Rule: a new field of Car goes here too
    this.removed = false;
    this.persist = false;
    this.mission = null;
    this.bailed = false;
    this.crashed = false;
    this.fromParked = false;
    this.personality = 0;
    this.tr = null;
    this.uid = 0;
    this.honk = 0;
    this.honkT = 0;
    this._fx = 0;
    this._fz = 0;
    this._circ = null;
    this.brkT = 0;
    this.locked = false;
    this.hbA = 0;
    this.slip = 0;
    this.wasDeck = 0;
    this.lean = 0;
    this._gk = 0;
    this.low = null;
    this.Gf = null;
    this._gc = null;
    this._gcOk = false;
    this.onDeck = false;
    this.prevV = null;
    this.rearRot = null;
    this.burnT = 0; // v1.4.71: how long its engine has been on fire, and whether it blew up (07c_danos.js)
    this.blown = false;
    this._lnT = 0; // v1.4.74: the lane offset of a mission car and when it is looked up again (missionLaneOff, 12f_story2.js)
    this._lnOff = -1;
    CARS.push(this);
    this.sync();
  }
  get speed() {
    return hyp(this.vx, this.vz);
  }
  circles() {
    const fx = Math.sin(this.h),
      fz = Math.cos(this.h);
    const r = this.T.W / 2;
    const o = this.T.L / 2 - r;
    const n = this.type === 'bus' ? 4 : 3;
    const res = this._circ || (this._circ = Array.from({ length: n }, () => [0, 0, 0]));
    /* reused buffer (audit P1.3) */ for (let i = 0; i < n; i++) {
      const k = -o + (2 * o * i) / (n - 1);
      const q = res[i];
      q[0] = this.x + fx * k;
      q[1] = this.z + fz * k;
      q[2] = r;
    }
    return res;
  }
  physics(dt) {
    const T = this.T,
      c = this.ctl;
    const fx = Math.sin(this.h),
      fz = Math.cos(this.h),
      rx = -fz,
      rz = fx;
    let vf = this.vx * fx + this.vz * fz,
      vr = this.vx * rx + this.vz * rz;
    const broken = this.health <= 0;
    // v1.4.71 (Jonay: «correr menos cada vez según el % que les falte por debajo del 50 %, hasta pararse»): below half of its
    // health the car pulls less and tops out lower (07c_danos.js)
    const dk = carDamageK(this);
    const thr = broken ? 0 : c.thr * (0.3 + 0.7 * dk),
      brk = c.brk;
    const bike = this.model?.moto;
    const vk = T.maxV * 0.22; // grip-limited launch, then power-limited (a ~ P / v)
    if (thr > 0) {
      if (vf < -0.5) vf += 18 * thr * dt;
      else vf += Math.min(T.acc, (T.acc * vk) / Math.max(vf, 0.1)) * thr * (1 - clamp(vf / (T.maxV * (0.35 + 0.65 * dk)), 0, 1) ** 2) * dt;
    }
    // v1.4.51 (Jonay: «el coche al frenar, si dejas apretado el freno, debería clavar como hace un coche, y si vas muy rápido
    // incluso patinar, y si al patinar suelta humillo ya sería brutal»): held down, the brake bites harder (up to +70 % in
    // 0.6 s); over ~70 km/h a full stop locks the wheels: the tyres squeal and smoke (brakeSmoke)
    this.brkT = brk > 0.5 && vf > 0.5 ? (this.brkT || 0) + dt : 0;
    this.locked = !bike && this.brkT > 0.6 && vf > 19; // (v1.4.54, Jonay: «ahora clava demasiado… el clavado un poco más tarde»)
    if (brk > 0) {
      if (vf > 0.5) {
        // (v1.4.57, Jonay: «revisa la frenada de las motos, creo que frenan poco en comparación con los coches»: 9.2 fixed →
        // as the cars, a little softer, and biting harder when held)
        const force = (bike ? 17 : 20) * T.brkK * (1 + 0.5 * Math.min(1, this.brkT / 1.2));
        vf -= bike ? Math.min(vf, force * brk * dt) : force * brk * dt;
      } else if (!broken && this.driver) {
        const limit = bike ? -1.8 : -9;
        vf -= T.acc * (bike ? 0.24 : 0.6) * brk * dt * (vf > limit ? 1 : 0);
      }
    } /* braking at a standstill means reverse, but only with someone at the wheel */
    if (thr === 0 && brk === 0) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 2.2 * dt);
    // aerodynamic drag tuned so the flat-road terminal speed is ~97% of the model's top speed; downhill can go a bit over
    vf -= vf * Math.abs(vf) * ((0.05 * T.acc * 0.22) / (T.maxV * T.maxV)) * dt;
    if (!bike && vf > T.maxV * 1.22) vf = T.maxV * 1.22;
    // slope
    const HG = this.Gf || heightAt;
    const hf = HG(this.x + fx * 1.5, this.z + fz * 1.5),
      hb = HG(this.x - fx * 1.5, this.z - fz * 1.5);
    vf -= 9.8 * ((hf - hb) / 3) * dt * 0.8;
    if (bike) vf = clamp(vf, -1.8, T.maxV);
    if (!this.driver && brk > 0 && Math.abs(vf) < 1) {
      vf = 0;
      vr *= 0.5;
    } // a parked car with the brake on stays put, even on a slope
    // handbrake: the rear wheels lock. They brake (rear only, ~0.5 g), lose their side grip (the tail slides out) and the
    // car turns tighter; the car keeps part of its momentum in the old direction (drift). Grip comes back gradually.
    const hbT = c.hb && !bike ? 1 : 0;
    this.hbA = (this.hbA || 0) + (hbT - (this.hbA || 0)) * clamp(dt * (hbT ? 12 : 2.5), 0, 1);
    const hbA = this.hbA;
    if (c.hb) {
      if (Math.abs(vf) < 1.5) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 9 * dt);
      else vf -= Math.sign(vf) * Math.min(Math.abs(vf), 5 * dt);
    }
    const grip = lerp(T.grip * (broken ? 0.6 : 1), 1.5, hbA);
    vr *= Math.exp(-grip * dt);
    const wb = bike ? bike.anchors.EJE_DELANTERO[2] - bike.anchors.EJE_TRASERO[2] : T.L * 0.6;
    // v1.4.41 (Jonay, 22-nov: «a grandes velocidades se vuelve incontrolable, debería tener un ángulo de giro menor a mayor
    // velocidad»): besides the usual reduction, the wheel never turns more than the tyres can hold: a turn of at most
    // ~15 m/s² sideways (at 300 km/h a bend of ~460 m, at 100 km/h of ~50 m; at 50 km/h barely noticed). The handbrake
    // still lets the tail slide out
    const v2 = vf * vf;
    // v1.4.43 (Jonay, 23-nov: «más que girar menos debería girar más lento… las curvas son intratables a tanta velocidad»):
    // the wheel now allows ~30 m/s² sideways (at 300 km/h a bend of ~230 m, the motorway's) and, the faster you go, the
    // slower it turns (at 300 km/h it takes ~0.8 s to reach full lock; in town, as before)
    // v1.4.46 (Jonay: «el coche gira demasiado poco desde que hicimos lo de que reaccionara menos a alta velocidad… eso
    // debería empezar a actuar si vas a más de 200 solo, y aun así que gire un poco más que ahora… o hazlo a partir de
    // 150»): under 150 km/h (41.7 m/s) the wheel is as it was before v1.4.41 (no grip cap, no slow-down); from 150 km/h
    // both come in gradually (fully at ~205 km/h), and the cap allows ~38 m/s² sideways (before, 30)
    const av = Math.abs(vf),
      hiK = clamp((av - 41.7) / 15, 0, 1),
      baseSteer = 0.56 / (1 + av / 13),
      gripSteer = v2 > 1 ? Math.atan((wb * 38) / v2) : 1;
    if (bike) {
      const maxSteer = motoSteerAngle(bike.steer, wb, av);
      const response = lerp(10, 2.7, clamp((av - 5) / 32, 0, 1));
      this.steer = clamp(lerp(this.steer, c.steer * maxSteer, 1 - Math.exp(-response * dt)), -maxSteer, maxSteer);
    } else {
      const maxSteer = lerp(baseSteer, Math.min(baseSteer, gripSteer), hiK);
      this.steer = lerp(this.steer, c.steer * maxSteer, clamp((dt * 5.5) / (1 + (hiK * Math.max(0, av - 41.7)) / 25), 0, 1));
    }
    this.yawRate = ((vf * Math.tan(this.steer)) / wb) * (1 + 0.7 * hbA);
    if (hbA > 0.05 && Math.abs(vf) > 3) this.yawRate += Math.sign(vf) * c.steer * hbA * Math.min(0.75, Math.abs(vf) / 16); // the unloaded tail swings out
    this.h += this.yawRate * dt;
    const nfx = Math.sin(this.h),
      nfz = Math.cos(this.h),
      nrx = -nfz,
      nrz = nfx;
    const ovx = this.vx,
      ovz = this.vz;
    this.vx = nfx * vf + nrx * vr;
    this.vz = nfz * vf + nrz * vr;
    if (hbA > 0.01) {
      const k = 0.45 * hbA;
      this.vx = lerp(this.vx, ovx, k);
      this.vz = lerp(this.vz, ovz, k);
      vf = this.vx * nfx + this.vz * nfz;
      vr = this.vx * nrx + this.vz * nrz;
    }
    /* momentum keeps the old direction: sideways slip */ this.fwdV = vf;
    this.slip = Math.abs(vr) + (this.locked ? 8 : 0); // (v1.4.51: locked wheels squeal: the skid sound, 10_audio.js)
    if (this.locked && this === PLAYER.car && typeof brakeSmoke === 'function') brakeSmoke(this, dt);
    this.x += this.vx * dt;
    this.z += this.vz * dt;
    this.collideStatic(dt);
    // tunnels / cuttings: the walls keep you in the tube
    // v1.4.41 (Jonay, 22-nov: a 300 km/h por la Autopista del Norte, X 1898, Y 3225, «decía estás muerto… ¿hay algo
    // invisible ahí?»): where a slip road's deck meets the motorway (half a metre above it) the car counted as being on that
    // deck and its railing, which is off to one side, stopped it dead (a 75 m/s blow). The railing only holds a car whose
    // centre is on that deck, and only that deck's railing
    const sdc = (this.onDeck || this.wasDeck > 0) && !this.low ? deckSide(this.x, this.z, this.y - 0.17) : null;
    if (sdc && sdc.d <= sdc.hw + 0.3 && !this.low) {
      // bridges: the railing keeps every corner of the car on the deck
      const fx2 = Math.sin(this.h),
        fz2 = Math.cos(this.h),
        o = this.T.L / 2 - 0.4,
        r = this.T.W / 2;
      for (const k of [o, -o]) {
        const cx = this.x + fx2 * k,
          cz = this.z + fz2 * k;
        const sd = deckSide(cx, cz, this.y - 0.17);
        // v1.4.41: only the railing of the deck the car is on
        if (!sd || sd.deck !== sdc.deck || sd.y - heightAt(cx, cz) < 1.0) continue;
        const lim = Math.max(0.3, sd.hw - r);
        // the railing runs along the deck: the push is across the deck's line, never along it (past a joint where the deck
        // turns away the nearest point was its corner, straight ahead of a fast car)
        if (sd.ld > lim) {
          const nx = sd.lnx,
            nz = sd.lnz,
            pen = sd.ld - lim;
          this.x -= nx * pen;
          this.z -= nz * pen;
          const vn = this.vx * nx + this.vz * nz;
          if (vn > 0) {
            this.vx -= vn * nx * 1.3;
            this.vz -= vn * nz * 1.3;
            if (vn > 4) this.onImpact(vn);
          }
        }
      }
    }
    this.wasDeck = this.onDeck ? 0.3 : (this.wasDeck || 0) - dt;
    if (this.low) {
      // underground: never pop up through the ceiling, and bump into columns / parked cars of car parks
      if (!lowAt(this.x, this.z, this.y) && heightAt(this.x, this.z) - this.y > 1.0) {
        this.x -= this.vx * dt * 1.2;
        this.z -= this.vz * dt * 1.2;
        this.vx *= -0.3;
        this.vz *= -0.3;
      }
      if (typeof ugcPush === 'function') {
        const fx3 = Math.sin(this.h),
          fz3 = Math.cos(this.h),
          o3 = this.T.L / 2 - this.T.W / 2;
        for (const k of [o3, 0, -o3]) {
          const cx = this.x + fx3 * k,
            cz = this.z + fz3 * k;
          const q = ugcPush(cx, cz, this.T.W / 2, this.y);
          if (q[0] !== cx || q[1] !== cz) {
            const nx = q[0] - cx,
              nz = q[1] - cz,
              nl = hyp(nx, nz) || 1;
            this.x += nx;
            this.z += nz;
            const vn = (this.vx * nx + this.vz * nz) / nl;
            if (vn < 0) {
              this.vx -= ((vn * nx) / nl) * 1.4;
              this.vz -= ((vn * nz) / nl) * 1.4;
              if (-vn > 4) this.onImpact(-vn);
            }
          }
        }
      }
    }
    if (this.low) {
      const lw = lowAt(this.x, this.z, this.y);
      if (lw && lw.cap) {
        // car park hall: end walls (the car's half length stays inside)
        const half = Math.abs(Math.sin(this.h) * lw.cap.ux + Math.cos(this.h) * lw.cap.uz) * (this.T.L / 2 - this.T.W / 2) + this.T.W / 2,
          s0 = half - 0.35,
          s1 = lw.cap.len - half + 0.35;
        let pen = 0;
        if (lw.cap.s < s0 && !lw.cap.open0) pen = lw.cap.s - s0;
        else if (lw.cap.s > s1 && !lw.cap.open1) pen = lw.cap.s - s1;
        if (pen) {
          this.x -= lw.cap.ux * pen;
          this.z -= lw.cap.uz * pen;
          const vn = (this.vx * lw.cap.ux + this.vz * lw.cap.uz) * Math.sign(pen);
          if (vn > 0) {
            this.vx -= lw.cap.ux * Math.sign(pen) * vn * 1.3;
            this.vz -= lw.cap.uz * Math.sign(pen) * vn * 1.3;
            if (vn > 4) this.onImpact(vn);
          }
        }
      }
      if (lw && heightAt(this.x, this.z) - lw.y > 1.3) {
        const lim = Math.max(0.3, lw.hw - this.T.W / 2);
        if (lw.d > lim && lw.d > 0.01) {
          const nx = (this.x - lw.px) / lw.d,
            nz = (this.z - lw.pz) / lw.d,
            pen = lw.d - lim;
          this.x -= nx * pen;
          this.z -= nz * pen;
          const vn = this.vx * nx + this.vz * nz;
          if (vn > 0) {
            this.vx -= vn * nx * 1.3;
            this.vz -= vn * nz * 1.3;
            if (vn > 4) this.onImpact(vn);
          }
        }
      }
    }
  }
  collideStatic(dt) {
    // A car placed under a road must know its level before resolving any surface collisions.
    if (!this.low && this.y < heightAt(this.x, this.z) - 1.0) this.low = lowAt(this.x, this.z, this.y);
    const cs = this.circles();
    let hit = false,
      impact = 0;
    const under = this.low && underground(this.x, this.z, this.y);
    COL.qy = this.y;
    const v0x = this.vx,
      v0z = this.vz;
    if (!under)
      for (let iter = 0; iter < 2; iter++)
        for (const [cx, cz, r] of cs) {
          const res = COL.resolve(cx, cz, r * 0.95);
          // v1.4.75: a bench, bin, terrace table or sign hit fast breaks and the car goes on (03b_rompibles.js)
          if (res.hit && res.cid >= 0 && breakTry(res.cid, this, v0x, v0z)) continue;
          if (res.hit) {
            const px = res.x - cx,
              pz = res.z - cz;
            this.x += px;
            this.z += pz;
            for (const c2 of cs) {
              c2[0] += px;
              c2[1] += pz;
            }
            const vn = this.vx * res.nx + this.vz * res.nz;
            if (vn < 0) {
              this.vx -= 1.35 * vn * res.nx;
              this.vz -= 1.35 * vn * res.nz;
              impact = Math.max(impact, -vn);
              this.vx *= 0.85;
              this.vz *= 0.85;
            }
            hit = true;
          }
        }
    if (!this.low && TCUTS.length) {
      const r = Math.max(this.T.W, this.T.L * 0.5) / 2;
      const tp = trenchPush(this.x, this.z, r, this.y);
      if (tp) {
        this.x += tp[0];
        this.z += tp[1];
        const vn = this.vx * tp[2] + this.vz * tp[3];
        if (vn < 0) {
          this.vx -= 1.3 * vn * tp[2];
          this.vz -= 1.3 * vn * tp[3];
          impact = Math.max(impact, -vn);
        }
        hit = true;
      }
    }
    // world bounds
    if (this.x < WORLD.x0) {
      this.x = WORLD.x0;
      this.vx = Math.abs(this.vx) * 0.3;
    }
    if (this.x > WORLD.x1) {
      this.x = WORLD.x1;
      this.vx = -Math.abs(this.vx) * 0.3;
    }
    if (this.z < WORLD.z0) {
      this.z = WORLD.z0;
      this.vz = Math.abs(this.vz) * 0.3;
    }
    if (this.z > WORLD.z1) {
      this.z = WORLD.z1;
      this.vz = -Math.abs(this.vz) * 0.3;
    }
    if (impact > 3) this.onImpact(impact);
    COL.qy = null;
    return hit;
  }
  onImpact(v) {
    this.lastImpact = v;
    this.lastImpactT = performance.now();
    this.health -= v * 0.9 * (this.type === 'police' ? 0.4 : 1);
    if (this.driver === 'player') {
      AUDIO.crash(v);
      CAM.shake = Math.min(1, v / 15);
      playerCrashDamage(v);
    }
  }
  sync(dt = 0.016) {
    const py = this.y;
    // v1.4.58 (perfil de CPU: the ground under the four wheels, deckAt and lowAt, 5 % of the frame with 36 cars): a car that
    // nobody drives and is more than 70 m from the camera asks for its ground one frame in three (it moves under a metre in
    // between: a few cm of height at that distance) and reuses the four heights in the others
    const far = this.driver !== 'player' && this.mode !== 'physics' && this.mesh.position.distanceToSquared(camera.position) > 70 * 70;
    const reuse = far && this._gcOk && (this._gk = (this._gk + 1) % 3) !== 0;
    if (!reuse) this._gk = 0;
    let low = reuse ? this.low : lowAt(this.x, this.z, py);
    if (low && !reuse) {
      const dk = deckAt(this.x, this.z, py - 1.3, true, 2.2);
      if (dk > low.y + 1.5 && Math.abs(py - dk) < Math.abs(py - low.y)) low = null;
    } // v1.1.0 (Jonay: «me he caído por aquí con el coche… me dejó bloqueado», enlace de la Autopista del Norte X −3292, Y −161): on a deck over a low cutting the car stays on the deck
    this.low = low;
    if (this.driver === 'player') unstuck(this, dt);
    const G = low
      ? (x, z) => {
          const l = lowAt(x, z, py);
          return l ? l.y - 0.12 : low.y - 0.12;
        }
      : (x, z) => {
          const g = heightAt(x, z),
            d = deckAt(x, z, py - 1.3, true, 2.2) - 0.12;
          if (d > g) {
            onDk = true;
            return d;
          }
          // v1.4.47: on the asphalt as it is drawn (carSurfAt, 04_world.js), not on «terrain + 17 cm»: the car's y is this
          // + 0.17 and the asphalt of an ordinary street is terrain + 0.15. Only within a step of where the car is (a
          // road on a bridge above, or in a cutting below, is not this one)
          const s = carSurfAt(x, z, py);
          if (s !== null && s - 0.15 < py + 0.6 && (s - 0.15 > g - 2.5 || inCut(x, z, 0))) return s - 0.15; // (v1.4.50: in a cutting the asphalt is well under the ground: that one)
          return g;
        };
    this.Gf = G;
    let onDk = false;
    const fx = Math.sin(this.h),
      fz = Math.cos(this.h),
      L = this.T.L * 0.4,
      W = this.T.W * 0.45;
    // (v1.4.64, sonda_basura_bench.py: a new array of 4 heights per car and frame; now the car keeps one)
    const gc = this._gc || (this._gc = [0, 0, 0, 0]);
    if (!reuse) {
      gc[0] = G(this.x + fx * L, this.z + fz * L);
      gc[1] = G(this.x - fx * L, this.z - fz * L);
      gc[2] = G(this.x - fz * W, this.z + fx * W);
      gc[3] = G(this.x + fz * W, this.z - fx * W);
      this._gcOk = true;
    }
    const hf = gc[0],
      hb = gc[1],
      hr = gc[2],
      hl = gc[3];
    this.y = (hf + hb) / 2 + 0.17;
    if (!reuse) this.onDeck = onDk;
    const tp = -Math.atan2(hf - hb, 2 * L),
      tr = Math.atan2(hl - hr, 2 * W); // rotateZ(+) lowers the right side (-X local)
    this.pitch = lerp(this.pitch, tp, 0.2);
    this.roll = lerp(this.roll, tr, 0.2);
    this.mesh.position.set(this.x, this.y, this.z);
    if (this.model?.moto) {
      this.lean = lerp(this.lean || 0, clamp(-this.yawRate * Math.max(0, this.fwdV) * 0.06, -0.6, 0.6), 1 - Math.exp(-10 * dt));
      this.roll = this.lean;
    }
    this.mesh.rotation.set(0, 0, 0);
    this.mesh.rotateY(this.h);
    this.mesh.rotateX(this.pitch);
    this.mesh.rotateZ(this.roll);
    if (this.model?.moto) {
      const steering = this._m.steering;
      steering.quaternion.setFromAxisAngle(steering.userData.axis, this.steer);
      const carryingAI = this.driver === 'ai' || this.driver === 'police';
      if (this.rider) {
        this.rider.root.visible = carryingAI;
        if (carryingAI) animateMotoRider(this.rider, this.fwdV, dt);
      }
      if (this.driver === 'player' && playerHuman.root.parent === this.mesh) animateMotoRider(playerHuman, this.fwdV, dt);
    }
    // body lean
    const lat = clamp(-this.yawRate * this.fwdV * 0.012, -0.08, 0.08);
    if (!this.model?.moto) this.body.rotation.z = lerp(this.body.rotation.z, lat, 0.15);
    const acc = (this.fwdV - (this.prevV ?? this.fwdV)) / Math.max(dt, 1e-3);
    this.prevV = this.fwdV;
    if (!this.model?.moto) this.body.rotation.x = lerp(this.body.rotation.x, clamp(-acc * 0.004, -0.05, 0.05), 0.1);
    this.wheelRot += (this.fwdV * dt) / 0.33;
    if (!(this.ctl && this.ctl.hb)) this.rearRot = this.wheelRot; // locked rear wheels stop turning
    for (const w of this.wheels) {
      if (w.radius) w.w.rotation.x += (this.fwdV * dt) / w.radius;
      else {
        w.w.rotation.x = w.front ? this.wheelRot : (this.rearRot ?? this.wheelRot);
        if (w.front) w.piv.rotation.y = this.steer;
      }
    }
    if (this.lightBody) {
      const material = this.driver ? litCarBodyMat : restMat;
      if (this.lightBody.material !== material) this.lightBody.material = material;
    }
    const braking = this.ctl.brk > 0 && this.fwdV > 0.5;
    for (const t of this.tl) t.material = braking ? tailBrakeMat : tailMat;
    for (const t of this._m.brakeLights || []) t.mesh.material = braking ? t.brake : t.idle;
    if (this.bar) {
      const on = this.siren && Math.floor(performance.now() / 180) % 2;
      this.bar.children[0].material.emissiveIntensity = on ? 4 : 0;
      this.bar.children[1].material.emissiveIntensity = this.siren && !on ? 4 : 0;
    }
  }
  remove() {
    // v1.4.64 (prueba_persecuciones.py: «Cannot set properties of null» in rideMoto, a rider not on his motorbike): a car
    // removed twice put the same mesh twice in the pool, or unseated and gave back the rider the pool still kept. Rule:
    // removing a car happens once
    if (this.removed) return;
    this.removed = true;
    scene.remove(this.mesh);
    const i = CARS.indexOf(this);
    if (i >= 0) CARS.splice(i, 1);
    this.dead = true;
    if (this.poolKey && this._m && this.health > 0) {
      const l = CARPOOL[this.poolKey] || (CARPOOL[this.poolKey] = []);
      if (l.length < 6) {
        l.push({ m: this._m, rider: this.rider });
        return;
      }
    }
    disposeCarMesh(this._m, this.rider);
    this._m = null;
    this.rider = null;
  }
}

// ---------- traffic (kinematic along graph)
// v1.3.5 (Jonay: «las separaciones de carriles, las flechas de sentido y demás marcas viales salen mal centradas desde que
// añadimos aparcamientos»): a street with a parking band on one side (parkSides, 04_world.js) has its lanes between the
// bands, not centred on its axis: the lane of the traffic and the arrows, stop lines and «ceda» teeth move with them.
// edgePark(E): {sh, we}: the shift of the middle of the carriageway to the right of the edge's own direction, and its width
function edgePark(E) {
  if (E.park) return E.park;
  E.park = { sh: 0, we: E.w };
  if (typeof ROADSEG === 'undefined' || !E.pts || E.pts.length < 4) return E.park;
  const P = E.pts,
    h = (P.length >> 2) << 1,
    x = (P[Math.max(0, h - 2)] + P[h]) / 2,
    z = (P[Math.max(1, h - 1)] + P[h + 1]) / 2,
    ex = P[h] - P[Math.max(0, h - 2)],
    ez = P[h + 1] - P[Math.max(1, h - 1)];
  const rn = ROADSEG.nearest(x, z, (r) => r[0] <= 12);
  if (!rn) return E.park;
  const rd = DATA.R[rn.ri];
  if (rn.d > rd[2] / 2) return E.park;
  const sides = parkSides(rd).sides;
  if (!sides.length) return E.park;
  const same = rn.dx * ex + rn.dz * ez >= 0,
    right = sides.includes(same ? 1 : -1) ? 2.2 : 0, // (side +1 = u 0 of the ribbon = the right of the way's own direction, as the parked cars)
    left = sides.includes(same ? -1 : 1) ? 2.2 : 0;
  E.park = { sh: (left - right) / 2, we: Math.max(3, E.w - left - right) };
  return E.park;
}
/** v1.3.7 (Jonay: «la flecha de dirección superpuesta a la línea discontinua separadora de carriles… las flechas van
 *  centradas en los carriles, no en medio de toda la vía»): the lanes of an edge for the way dir goes, as offsets of
 *  their middles to the right of that way (the same count laneMk paints: 04_world.js) */
function laneCentres(E, dir = 1) {
  const { sh, we } = edgePark(E);
  if (E.nl === undefined) {
    E.nl = E.oneway ? Math.max(1, Math.min(2, Math.floor((we - 0.4) / 2.8))) : we >= 12.5 ? 4 : 2; // (v1.4.50: as laneMkPart1)
    try {
      const P = E.pts,
        h = (P.length >> 2) << 1,
        rn = ROADSEG.nearest((P[Math.max(0, h - 2)] + P[h]) / 2, (P[Math.max(1, h - 1)] + P[h + 1]) / 2, (r) => r[0] <= 12);
      if (rn && rn.d < DATA.R[rn.ri][2] / 2) E.nl = laneMkPart1(DATA.R[rn.ri]).n;
    } catch (e) {
      /* (before the roads are indexed) */
    }
  }
  const out = [];
  if (E.oneway) for (let k = 0; k < E.nl; k++) out.push(sh * dir + (k + 0.5) * (we / E.nl) - we / 2);
  else {
    const n = Math.max(1, E.nl >> 1); // (lanes each way, on the right half)
    for (let k = 0; k < n; k++) out.push(sh * dir + (k + 0.5) * (we / 2 / n));
  }
  return out;
}
/** the lateral offset (to the right of the way the car goes, dir) of the middle of its lane */
function laneOff(E, dir = 1) {
  // v1.3.7: the right-hand lane of the way (it was the middle of a one-way street, on the line between two lanes)
  const L = laneCentres(E, dir);
  return L[L.length - 1];
}
/** the middle of the half of the carriageway for dir (two-way) or of the whole one (one-way), and its width: for the
 *  lines painted across it (stop, «ceda») */
function laneHalf(E, dir = 1) {
  const { sh, we } = edgePark(E);
  return { off: sh * dir + (E.oneway ? 0 : we / 4), wid: E.oneway ? we : we / 2 };
}
// v1.1.0: safety net (Jonay: «esto es súper bug porque impide hacer la misión»): a car that has fallen well below the road
// it was on, or that cannot move for a while with the throttle down, goes back to the nearest street, in its sense
const UNSTUCK_S = { x: 0, z: 0, h: 0 };
function unstuck(car, dt) {
  const st = car.uns || (car.uns = { t: 0, lx: car.x, lz: car.z, cool: 0 });
  st.cool -= dt;
  const v = hyp(car.vx || 0, car.vz || 0),
    pushing = Math.abs(car.ctl.thr) > 0.3 || car.mode === 'race';
  const under = !car.low && !PLAYER.interior && heightAt(car.x, car.z) - car.y > 2.2; // under the terrain and not in a tunnel or car park (not a deck: under a bridge is fine)
  st.t = (pushing && v < 0.8) || under ? st.t + dt : Math.max(0, st.t - dt * 2);
  if (st.t < (under ? 1.5 : 6) || st.cool > 0) return;
  const ne = GRAPH.nearestEdge(car.x, car.z, 60);
  if (!ne) return;
  const E = GRAPH.edges[ne.e],
    fwd = Math.sin(car.h) * ne.dx + Math.cos(car.h) * ne.dz >= 0,
    dir = fwd || E.oneway ? 1 : -1;
  GRAPH.sample(ne.e, dir, clamp((dir > 0 ? ne.s : E.len - ne.s) + 4, 1, Math.max(1, E.len - 1)), laneOff(E, dir), UNSTUCK_S); // (s counts along the way the car goes)
  car.x = UNSTUCK_S.x;
  car.z = UNSTUCK_S.z;
  car.h = Math.atan2(UNSTUCK_S.dx, UNSTUCK_S.dz);
  car.vx = car.vz = 0;
  if ('vy' in car) car.vy = 0;
  car.y = heightAt(car.x, car.z) + 0.3;
  st.t = 0;
  st.cool = 8;
  if (car.driver === 'player' && typeof HUD !== 'undefined') HUD.toast('Coche recolocado en la calle', '#f5b72e');
}
function spawnTraffic(car, e, dir, s) {
  car._gcOk = false; // (v1.4.58: the ground heights kept by sync belong to where it was before)
  car.mode = 'traffic';
  car.driver = 'ai';
  car.tr = { e, dir, s, v: Math.min(car.type === 'moto' ? car.T.maxV : Infinity, GRAPH.edges[e].speed * 0.8), off: laneOff(GRAPH.edges[e], dir) };
  GRAPH.sample(e, dir, s, car.tr.off, tmpS);
  car.x = tmpS.x;
  car.z = tmpS.z;
  car.h = Math.atan2(tmpS.dx, tmpS.dz);
  const g = heightAt(car.x, car.z);
  car.y = g;
  car.low = null;
  // A crossing can share X/Z with a different road. Spawn on the road matching this edge's class and name.
  const E = GRAPH.edges[e];
  const acceptsRoad = (ri) => {
    const rd = DATA.R[ri];
    return rd && RTN[rd[0]] === E.type && rd[1] === E.name;
  };
  for (const dd of [7, 5, 3, 1.5]) {
    const l = lowAt(car.x, car.z, g - dd, acceptsRoad);
    if (l) {
      car.y = l.y + 0.05;
      car.low = l;
      break;
    }
  }
  // spawned on a bridge? put it on the deck, not on the ground underneath
  const dk = deckAt(car.x, car.z, g + 60, true);
  if (dk > g + 0.6) {
    const rn = ROADSEG.nearest(car.x, car.z, (r) => r[3] & 2 && r[1] === E.name);
    if (rn && rn.d < DATA.R[rn.ri][2] / 2 + 1.5) {
      const L = hyp(rn.dx, rn.dz) || 1;
      if (Math.abs((rn.dx * tmpS.dx + rn.dz * tmpS.dz) / L) > 0.85) {
        car.y = dk + 0.05;
        car.low = null;
      }
    }
  }
}
function nextEdge(car) {
  const tr = car.tr,
    E = GRAPH.edges[tr.e];
  const node = tr.dir > 0 ? E.b : E.a;
  const nd = GRAPH.nodes[node];
  let opts = nd.out.filter(
    (o) =>
      (!(o.e === tr.e && o.dir === -tr.dir) && !GRAPH.edges[o.e].type.startsWith('motorway') === !E.type.startsWith('motorway')) ||
      GRAPH.edges[o.e].type.includes('link')
  );
  opts = opts.filter((o) => !(o.e === tr.e && o.dir === -tr.dir));
  if (!opts.length) opts = nd.out;
  if (!opts.length) return false;
  // prefer straight
  const ch = car.h;
  let best = null,
    bw = -1;
  for (const o of opts) {
    GRAPH.sample(o.e, o.dir, 2, 0, tmpS);
    const a = Math.abs(angDiff(ch, Math.atan2(tmpS.dx, tmpS.dz)));
    const w = Math.random() * (a < 0.5 ? 2.2 : a < 1.9 ? 1 : 0.15);
    if (w > bw) {
      bw = w;
      best = o;
    }
  }
  tr.s -= E.len;
  tr.e = best.e;
  tr.dir = best.dir;
  tr.off = laneOff(GRAPH.edges[best.e], best.dir);
  return true;
}
function updateTraffic(car, dt) {
  const tr = car.tr;
  let E = GRAPH.edges[tr.e];
  const ahead = updateTrafficPart1(car, tr);
  let target = E.speed * (car.type === 'bus' ? 0.75 : 1) * (car.personality || 1);
  const bike = car.model?.moto;
  if (bike) target = Math.min(target, car.T.maxV);
  if (ahead < 12) target = Math.min(target, Math.max(0, ahead) * 0.8);
  // slow in curves: look at heading change ahead
  GRAPH.sample(tr.e, tr.dir, Math.min(tr.s + 12, E.len), 0, tmpS);
  const turn = Math.abs(angDiff(car.h, Math.atan2(tmpS.dx, tmpS.dz)));
  if (turn > 0.5) target = Math.min(target, 6);
  // STOP / ceda el paso: brake to the line, wait a moment (stop) or just slow down (ceda)
  const sg = TSIGN.stops.get(tr.e + ':' + tr.dir);
  if (sg && tr.stopE !== tr.e) {
    const rem = sg.s - tr.s;
    if (rem > -1 && rem < 25) {
      const vmax = sg.kind === 'stop' ? Math.max(0, rem - 0.5) * 0.7 : Math.max(3.5, rem * 0.6);
      target = Math.min(target, vmax);
      if (rem < 1.2 && tr.v < 0.6) {
        tr.wait = (tr.wait || 0) + dt;
        if (tr.wait > (sg.kind === 'stop' ? 1.3 : 0.2)) {
          tr.stopE = tr.e;
          tr.wait = 0;
        }
      } else if (sg.kind === 'ceda' && rem < 1.2) tr.stopE = tr.e;
    }
  }
  const nextV = lerp(tr.v, target, clamp(dt * (target < tr.v ? 5 : 0.8), 0, 1));
  tr.v = bike ? Math.min(nextV, tr.v + bike.acc * dt) : nextV; // (v1.4.52, Jonay: «los coches deben frenar más»: 3 → 5)
  if (ahead < 1) tr.v = 0;
  tr.stuck = tr.v < 0.4 && ahead < 4 ? (tr.stuck || 0) + dt : 0;
  car.honk = ahead < 3 && !PLAYER.car ? 0 : car.honk;
  tr.s += tr.v * dt;
  let guard = 0;
  while (tr.s > E.len && guard++ < 5) {
    if (!nextEdge(car)) {
      tr.s = E.len;
      break;
    }
    E = GRAPH.edges[tr.e];
  }
  GRAPH.sample(tr.e, tr.dir, tr.s, tr.off, tmpS);
  const th = Math.atan2(tmpS.dx, tmpS.dz);
  car.x = lerp(car.x, tmpS.x, clamp(dt * 6, 0, 1));
  car.z = lerp(car.z, tmpS.z, clamp(dt * 6, 0, 1));
  const dh = angDiff(car.h, th);
  // v1.4.74 (Jonay: «los coches que circulan deberían girar como hacen ya los coches perseguidos, no en giros de 90 grados
  // sobre sí mismos»): the heading turns at most as fast as a car can at that speed (a turning radius that grows with the
  // speed), so a corner is an arc and not a pivot on the spot
  const maxTurn = (0.45 + 0.3 * Math.min(tr.v, 12)) * dt;
  car.h += clamp(dh * clamp(dt * 5, 0, 1), -maxTurn, maxTurn);
  car.yawRate = dh * 3;
  car.fwdV = tr.v;
  car.vx = Math.sin(car.h) * tr.v;
  car.vz = Math.cos(car.h) * tr.v;
  car.steer = clamp(dh * 2, -0.5, 0.5);
  car.ctl.brk = target < tr.v - 0.5 ? 1 : 0;
}
/** (v1.1.7, code quality) part of updateTraffic: look ahead for obstacles */
// (v1.4.64, sonda_basura_bench.py: ~11 % of the memory reserved each frame: every car made a function and an object
// every frame, and for every other car it passed computed numbers to small functions (sameLevel, angDiff, the test):
// when V8 does not put them inline each one is a number left in memory, ~1.600 pairs a frame. Now the test takes the
// objects (not numbers), the direction is kept in the car, and the rest is done in place)
let TB_block = 99;
function trafficBlockTest(car, o, rad) {
  const dx = o.x - car.x,
    dz = o.z - car.z;
  const along = dx * car._fx + dz * car._fz;
  if (along < 0 || along > 22) return false;
  const lat = Math.abs(dx * car._fz - dz * car._fx);
  if (lat < (rad < 0 ? o.T.W / 2 : rad) + 1.1) {
    if (along < TB_block) TB_block = along;
    return true;
  }
  return false;
}
/** the free distance ahead of a traffic car (other cars, the player, people) */
function updateTrafficPart1(car, tr) {
  // look ahead for obstacles
  const fx = Math.sin(car.h),
    fz = Math.cos(car.h);
  car._fx = fx;
  car._fz = fz;
  TB_block = 99;
  if (!car.uid) car.uid = ++Car.seq;
  for (let k = 0; k < CARS.length; k++) {
    const o = CARS[k];
    if (o === car || o.dead) continue;
    const dx = o.x - car.x,
      dz = o.z - car.z;
    if (dx * dx + dz * dz >= 600 || Math.abs(o.y - car.y) >= 2.6) continue; // (sameLevel)
    // crossing traffic: the car with priority (older one, or one stuck for long) goes first so two cars never wait for each other forever
    if (o.mode === 'traffic' && o.tr) {
      let ad = o.h - car.h; // (angDiff)
      ad -= Math.round(ad / (2 * Math.PI)) * 2 * Math.PI;
      ad = Math.abs(ad);
      const cross = ad > 0.6;
      if (cross && ((car.uid < (o.uid || 1e9) && (o.tr.v < 1 || tr.stuck > 2)) || tr.stuck > 6)) continue;
      if (ad > 2.6 && Math.abs(dx * fz - dz * fx) > 1.2) continue;
    } // oncoming in its own lane
    trafficBlockTest(car, o, -1);
  }
  if (!PLAYER.car && Math.abs(PLAYER.y - car.y) < 2.6) trafficBlockTest(car, PLAYER, 0.4);
  if (!underground(car.x, car.z, car.y))
    for (let k = 0; k < PEDS.length; k++) {
      const p = PEDS[k];
      if (p.down) continue;
      const dx = p.x - car.x,
        dz = p.z - car.z;
      if (dx * dx + dz * dz < 500) trafficBlockTest(car, p, 0.3);
    }
  return TB_block - car.T.L / 2 - 2.5;
}
function trafficSpawnPoint(minD, maxD, avoidView = true) {
  for (let t = 0; t < 30; t++) {
    const a = Math.random() * Math.PI * 2,
      d = rnd(minD, maxD);
    const x = PLAYER.x + Math.sin(a) * d,
      z = PLAYER.z + Math.cos(a) * d;
    const ni = GRAPH.nearestNode(x, z);
    if (ni < 0) continue;
    const nd = GRAPH.nodes[ni];
    if (!nd.out.length) continue;
    const dd = hyp(nd.x - PLAYER.x, nd.z - PLAYER.z);
    if (dd < minD * 0.8) continue;
    if (avoidView) {
      const vx = nd.x - camera.position.x,
        vz = nd.z - camera.position.z;
      const cd = new THREE.Vector3();
      camera.getWorldDirection(cd);
      if ((vx * cd.x + vz * cd.z) / (hyp(vx, vz) || 1) > 0.5 && dd < 160) continue;
    }
    const o = pick(nd.out);
    const E = GRAPH.edges[o.e];
    if (E.len < 6) continue;
    const s = E.len > 30 ? E.len * rnd(0.3, 0.6) : Math.min(E.len * 0.5, 4);
    // don't spawn on top of other cars, nor where traffic is already dense
    GRAPH.sample(o.e, o.dir, s, laneOff(E, o.dir), tmpS);
    let near = 0,
      clash = false;
    for (const c of CARS) {
      const d = hyp(c.x - tmpS.x, c.z - tmpS.z);
      if (d < 14) clash = true;
      if (d < 45) near++;
    }
    if (clash || near >= 3) continue;
    return [o.e, o.dir, s];
  }
  return null;
}
function trafficType() {
  const r = Math.random();
  return r < 0.3 ? 'compact' : r < 0.58 ? 'sedan' : r < 0.72 ? 'suv' : r < 0.82 ? 'van' : r < 0.9 ? 'taxi' : r < 0.95 ? 'bus' : 'sport';
}
function manageTraffic() {
  if (PLAYER.interior) return;
  const live = CARS.filter((c) => c.mode === 'traffic');
  for (const c of CARS.slice()) {
    const d = hyp(c.x - PLAYER.x, c.z - PLAYER.z);
    const stuck = c.mode === 'traffic' && c.tr && c.tr.stuck > 12 && d > 45;
    if (c.driver !== 'player' && c !== PLAYER.lastCar && c.driver !== 'police' && (d > Q.far * 0.36 + 120 || stuck) && !c.mission && !c.persist)
      c.remove();
  }
  if (live.length < Q.traffic)
    for (let k = 0; k < 2; k++) {
      const sp = trafficSpawnPoint(70, Q.far * 0.33 + 60);
      if (!sp) break;
      const E = GRAPH.edges[sp[0]];
      const busOK = ['primary', 'secondary', 'tertiary'].includes(E.type) && Math.random() < 0.05;
      const car = busOK ? new Car('bus', null, 0, 0, 0) : new Car(null, null, 0, 0, 0, trafficModel(E.type));
      car.personality = rnd(0.85, 1.15);
      spawnTraffic(car, sp[0], sp[1], sp[2]);
    }
}

// ---------- parked cars (instanced low-detail, converted to real cars on interaction)
const PARKED = { slots: [], grid: new Map(), meshes: {} };
// v0.99.5 (Jonay: «no puede haber coches aparcados en medio de la autopista ni de la Vía de Ronda»): a point on the
// carriageway (or its edge) of a motorway, a slip road, a trunk or primary road or the Vía de Ronda, at ground level
// (a bridge or a tunnel of those over or under the street doesn't count)
const BIGNAMES = new Set(['Vía de Ronda de La Laguna']);
function onFootpath(x, z) {
  const rd = ROADSEG.nearest(x, z, (r) => r[0] > 12 && !(r[3] & 6));
  return !!rd && rd.d < DATA.R[rd.ri][2] / 2 + 1.0;
} // v0.99.6 (agent: walkers stuck between parked cars): no car parked across a footpath
const BIGRX = /V[ií]a de Ronda|Autopista|Autov[ií]a|Carretera General del Norte/i; // v1.1.0 (Jonay: «tampoco puede haber coches aparcados en la autopista»): every fast road by its name too (some are «secondary» in the OSM)
function onBigRoad(x, z) {
  const rd = ROADSEG.nearest(x, z, (r) => (r[0] <= 4 || BIGNAMES.has(DATA.S[r[1]]) || (r[1] >= 0 && BIGRX.test(DATA.S[r[1]] || ''))) && !(r[3] & 6));
  return !!rd && rd.d < DATA.R[rd.ri][2] / 2 + 1.2;
}
function parkedOverTracks(slot) {
  if (slot.floor !== undefined) return false;
  const near = tramNearest(slot.x, slot.z);
  const model = VMODELS[slot.type],
    halfL = (model?.L ?? 4.6) / 2,
    halfW = (model?.W ?? 2) / 2;
  if (!near || near.d >= 3.75 + hyp(halfL, halfW)) return false;
  const dx = Math.sin(slot.h),
    dz = Math.cos(slot.h);
  for (const u of [-halfL, 0, halfL])
    for (const v of [-halfW, 0, halfW]) {
      const hit = tramNearest(slot.x + u * dx + v * dz, slot.z + u * dz - v * dx);
      if (hit && hit.d < 3.75 && tramDepth(hit.s) < 1.25) return true;
    }
  return false;
}
function buildParked() {
  const { lt } = buildParkedPart1();
  const { cc, TPL, template } = buildParkedPart2();
  buildParkedPart3(template, cc);
  lt('mallas ' + Object.keys(TPL).length + ' modelos, ' + PARKED.chunks.length + ' grupos');
}
/** (v1.1.7, code quality) part of buildParked: v0.77 (auditorías: «coches aparcados instanciados»): one geometry per model, used by every parked car of that model in */
function buildParkedPart3(template, cc) {
  // v0.77 (auditorías: «coches aparcados instanciados»): one geometry per model, used by every parked car of that model in
  // an 800 m cell (InstancedMesh). Before, every car's triangles were copied into big merged meshes: ~2 s of the load and
  // hundreds of MB of vertices. The paint is the instance colour, applied only to the vertices flagged as paint (aPaint).
  // v1.4.46: with the clear coat of the paint (carPaintMat, 06_actors.js) only on the painted vertices (aPaint)
  const mat = SIN_BARNIZ
    ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.35 })
    : addCarPaint(
        new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.08 }),
        'aPaint'
      );
  mat.onBeforeCompile = (sh) => {
    sh.fragmentShader =
      'varying float vPaintCC;\n' +
      sh.fragmentShader.replace(
        '#include <lights_physical_fragment>',
        '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= vPaintCC;\n#endif'
      );
    sh.vertexShader =
      'attribute float aPaint;\nvarying float vPaintCC;\n' +
      sh.vertexShader.replace(
        '#include <color_vertex>',
        'vPaintCC = aPaint;\n' +
          // (three.js r160 wrote «.xyz», the r187 «.rgb»: v1.4.43)
          THREE.ShaderChunk.color_vertex
            .replace('vColor.xyz *= instanceColor.xyz;', 'vColor.xyz *= mix(vec3(1.0), instanceColor.xyz, aPaint);')
            .replace('vColor.rgb *= instanceColor.rgb;', 'vColor.rgb *= mix(vec3(1.0), instanceColor.rgb, aPaint);')
            // v1.4.44: the same with BatchedMesh (its colour per car)
            .replace(
              'vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );',
              'vColor *= mix(vec4(1.0), getBatchingColor( getIndirectIndex( gl_DrawID ) ), aPaint);'
            )
      );
    if (!SIN_BARNIZ) carFlakeGLSL(sh, 'vPaintCC'); // v1.4.46: the metallic flakes, only on the paint
  };
  mat.customProgramCacheKey = () => 'parkedPaint';
  if (USE_GPU) gpuLazy(mat, gpuParkedPaint); // v1.4.44
  const GEO = {};
  const geoOfModel = (id, wheels) => {
    const key = id + (wheels ? ':' + wheels.id : '');
    if (GEO[key]) return GEO[key];
    const T = template(VMODELS[id], wheels, key);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(T.P, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(T.N, 3));
    g.setAttribute('color', new THREE.BufferAttribute(T.C, 3));
    g.setAttribute('aPaint', new THREE.BufferAttribute(new Float32Array(T.F), 1));
    g.computeBoundingSphere();
    return (GEO[key] = g);
  };
  const cells = new Map();
  for (const s of PARKED.slots) {
    const cs = VMODELS[s.type]?.lod ? 80 : 400; // Smaller groups avoid changing a whole row at once.
    const key = Math.floor(s.x / cs) + ',' + Math.floor(s.z / cs) + ',' + s.type + ',' + (s.floor !== undefined);
    /* v1.0.0: 400 m cells (800 m ones were drawn whole for one car in sight: 110–140 draw calls a frame) */ let c = cells.get(key);
    if (!c) cells.set(key, (c = []));
    c.push(s);
  }
  PARKED.chunks = [];
  const o = new THREE.Object3D();
  if (!/[?&]sinbatch=1/.test(location.search)) return batchParked(cells, mat, geoOfModel, cc); // v1.4.44
  for (const list of cells.values()) {
    const m = new THREE.InstancedMesh(geoOfModel(list[0].type), mat, list.length);
    let cx = 0,
      cz = 0;
    list.forEach((s, i) => {
      o.position.set(s.x, s.y, s.z);
      o.rotation.set(0, s.h, 0);
      o.updateMatrix();
      m.setMatrixAt(i, s.alive === false ? HIDE : o.matrix);
      m.setColorAt(i, cc.set(s.color));
      s.inst = m;
      s.idx = i;
      cx += s.x;
      cz += s.z;
    });
    m.computeBoundingSphere();
    m.name = 'parked';
    m.castShadow = list[0].floor === undefined;
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    m.userData.noMerge = true;
    scene.add(m);
    const lod = VMODELS[list[0].type] && VMODELS[list[0].type].lod; // v1.4.3: light version far away (Troceen C33: 11.900 → 1.200 triangles)
    // v1.4.44 (sombras más baratas): the shadow of the parked cars is cast by their light version (~1.150 triangles
    // instead of ~12.000), in a copy only the shadow camera sees; it shares the instances (a car taken away hides in both)
    if (m.castShadow && lod) {
      const sh = new THREE.InstancedMesh(geoOfModel(lod), mat, list.length);
      sh.instanceMatrix = m.instanceMatrix;
      sh.count = m.count;
      sh.castShadow = true;
      sh.receiveShadow = false;
      sh.layers.set(SHADOW_LAYER);
      sh.computeBoundingSphere();
      sh.name = 'parkedSombra';
      sh.matrixAutoUpdate = false;
      m.add(sh);
      m.castShadow = false;
    }
    PARKED.chunks.push({
      mesh: m,
      x: cx / list.length,
      z: cz / list.length,
      r: m.boundingSphere.radius,
      hi: lod ? m.geometry : null,
      mid: lod ? geoOfModel(lod, VMODELS[list[0].type]) : null,
      lo: lod ? geoOfModel(lod) : null
    });
  }
}
/** (v1.1.7, code quality) part of buildParked: simplified per-model template: body (paint flagged) + 4 low-poly wheels */
function buildParkedPart2() {
  {
    const keep = PARKED.slots.filter(
      (s) => s.alive && !tac67Blocks(s.x, s.z) && (s.floor !== undefined || (!onFootpath(s.x, s.z) && !parkedOverTracks(s)))
    );
    PARKED.slots.length = 0;
    PARKED.slots.push(...keep);
    if (STREET_MOTOS.length) {
      // Sample the final occupied spaces without replacement. The on-street and garage totals stay the same.
      const candidates = keep.slice();
      const count = Math.round(candidates.length * 0.15);
      for (let i = 0; i < count; i++) {
        const j = Math.floor(Math.random() * candidates.length);
        const slot = candidates[j];
        candidates[j] = candidates[candidates.length - 1];
        candidates.pop();
        slot.type = pickW(STREET_MOTOS).id;
      }
    }
  } // v0.99.6: also the car parks' rows (a footpath crosses them)
  PARKED.slots.forEach((s, i) => {
    // v1.4.47 (Jonay: «otro enterrado»): on the asphalt as it is drawn (carSurfAt, 04_world.js), as the cars that move
    let g = heightAt(s.x, s.z);
    if (s.floor === undefined && typeof carSurfAt === 'function') {
      const sf = carSurfAt(s.x, s.z);
      if (sf !== null && sf - 0.15 > g - 2.5 && sf - 0.15 < g + 2) g = sf - 0.15;
    }
    s.y = (s.floor ?? g) + 0.17;
    const k = Math.floor(s.x / 30) * 1000 + Math.floor(s.z / 30);
    let l = PARKED.grid.get(k);
    if (!l) PARKED.grid.set(k, (l = []));
    l.push(i);
  });
  const glassC = new THREE.Color(0x26313a);
  const cc = new THREE.Color();
  // simplified per-model template: body (paint flagged) + 4 wheels (each model's own)
  const TPL = {};
  const lowWheel = (() => {
    const g = new THREE.CylinderGeometry(1, 1, 1, 10);
    g.rotateZ(Math.PI / 2);
    return g.toNonIndexed();
  })();
  const template = (model, wheelModel, key) => {
    if (TPL[key]) return TPL[key];
    const P = [],
      N = [],
      C = [],
      F = [];
    const push = (g, flag, col) => {
      const p = g.attributes.position.array,
        n = g.attributes.normal.array,
        c = g.attributes.color ? g.attributes.color.array : null;
      for (let i = 0; i < p.length / 3; i++) {
        P.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
        N.push(n[i * 3], n[i * 3 + 1], n[i * 3 + 2]);
        if (col) C.push(col.r, col.g, col.b);
        else C.push(c[i * 3], c[i * 3 + 1], c[i * 3 + 2]);
        F.push(flag);
      }
    };
    if (model.moto) {
      const asset = MOTO_DATA.bikes[model.base || model.id];
      for (const part of motoParts(model.far && asset.parkedFar ? asset.parkedFar : asset.parked)) {
        const g = part.geometry.toNonIndexed();
        g.scale(CAR_SCALE, CAR_SCALE, CAR_SCALE);
        const color = part.paint ? cc.setRGB(1, 1, 1) : part.material.transparent ? glassC : part.material.color;
        push(g, part.paint ? 1 : 0, color);
        g.dispose();
      }
      return (TPL[key] = { P: new Float32Array(P), N: new Float32Array(N), C: new Float32Array(C), F: new Uint8Array(F) });
    }
    const G = modelGeometry(model);
    if (G.paint) push(G.paint, 1);
    if (G.rest) push(G.rest, 0);
    if (G.glass) push(G.glass, 0, glassC);
    // Keep the mounted plates visible in the car-park batch without an extra draw per car.
    for (const mount of G.plates || []) {
      const plane = new THREE.PlaneGeometry(0.52, 0.12);
      const g = plane.toNonIndexed();
      g.applyMatrix4(carPlateMatrix(mount));
      push(g, 0, new THREE.Color(0xe8e8e5));
      g.dispose();
      plane.dispose();
    }
    if (G.tail) push(G.tail, 0); // v1.4.16: our own models' tail lights (their own red faces)
    if (G.beaconL) push(G.beaconL, 0); // v1.4.19: the roof lights of our police cars and ambulance
    if (G.beaconR) push(G.beaconR, 0);
    const wr = (G.wheels[0] && G.wheels[0].y) || 0.33;
    const tire = new THREE.Color(0x1a1a1a);
    for (const w of wheelModel ? modelGeometry(wheelModel).wheels : G.wheels) {
      if (model.tail) {
        // v1.4.15 (Jonay, 16-nov: «los coches aparcados siempre llevan cilindros en lugar de las ruedas del modelo»): our own
        // models (Blender) bring their own wheels (~580 triangles near, ~44 in the far version): use them as they are
        const g = w.geo.toNonIndexed();
        g.translate(w.x, w.y, w.z);
        push(g, 0);
        g.dispose();
        continue;
      }
      const g = lowWheel.clone();
      g.scale(0.2, wr, wr);
      g.translate(w.x + (w.left ? 0.12 : -0.12), w.y, w.z);
      push(g, 0, tire);
    }
    return (TPL[key] = { P: new Float32Array(P), N: new Float32Array(N), C: new Float32Array(C), F: new Uint8Array(F) });
  };
  return { cc, TPL, template };
}
/** (v1.1.7, code quality) part of buildParked: leave a real gap for traffic: lane edge vs. parked-car inner edge (car ~1.9 m wide, 0.95 m from the kerb line) */
function buildParkedPart1() {
  const types = ['compact', 'sedan', 'suv', 'van'];
  const T0 = performance.now(),
    lt = (n) => {
      if (window.__LOADT) window.__LOADT.push(['   buildParked · ' + n, Math.round(performance.now() - T0)]);
    }; // v0.77: where the 2 s go
  DATA.R.forEach((rd, ri) => {
    const t = RTN[rd[0]];
    if (
      !['residential', 'tertiary', 'tertiary_link', 'secondary', 'secondary_link', 'unclassified', 'living_street'].includes(t) ||
      ROADCLASS(rd) === 'paving'
    )
      return; // v1.1.1: secondary streets too, where they have a parking lane
    const c = rd[4],
      w = rd[2],
      ow = !!(rd[3] & 1);
    // leave a real gap for traffic: lane edge vs. parked-car inner edge (car ~1.9 m wide, 0.95 m from the kerb line)
    const lane = ow ? (w >= 10 ? 1.8 : 0) : clamp(w / 4, 1.3, w >= 13 ? 2.4 : 1.7),
      inner = w / 2 - 1.9,
      gap = inner - (lane + 1.0);
    const sides = parkSides(rd).sides; // v1.1.1: the same sides as the painted parking lanes (04_world.js, from the OSM when it says)
    if (!sides.length) return;
    let s0 = 0;
    for (let i = 0; i < c.length - 2; i += 2, s0 += hyp(c[i] - c[i - 2], c[i + 1] - c[i - 1])) {
      const x1 = c[i],
        z1 = c[i + 1],
        x2 = c[i + 2],
        z2 = c[i + 3],
        L = hyp(x2 - x1, z2 - z1);
      if (L < 16) continue;
      const dx = (x2 - x1) / L,
        dz = (z2 - z1) / L;
      for (let s = 9; s < L - 9; s += 6.2)
        for (const side of sides) {
          if (Math.random() > (isHistoric(x1, z1) ? 0.18 : 0.33)) continue;
          if (noParkAt(ri, s0 + s, side, 7)) continue; /* v1.1.4: not in front of a no-parking sign (Mapillary) */
          const off = w / 2 - 1.1;
          /* (the middle of the 2.2 m parking lane) */ const x = x1 + dx * s - dz * off * side,
            z = z1 + dz * s + dx * off * side;
          if (COL.nearSeg(x, z, 1.3) || onBigRoad(x, z) || onFootpath(x, z)) continue; // v0.99.5 (Jonay): never on the motorway, its slip roads or the Vía de Ronda
          // v1.4.67 (Jonay: «pasa en muchos sitios que los coches están aparcados al revés del sentido de marcha real de la
          // calle»): the left side faces the other way only on a two-way street; on a one-way street both sides face where
          // the street goes
          const h = Math.atan2(dx, dz) + (side < 0 && !ow ? Math.PI : 0);
          const mdl = CAR_GEO ? parkedModel() : null;
          PARKED.slots.push({ x, z, h, type: mdl ? mdl.id : pick(types), color: pickColor(mdl), alive: true });
        }
    }
  });
  lt('huecos ' + PARKED.slots.length);
  // parked cars: one InstancedMesh per model and 800 m cell (v0.77), culled by distance; paint colour per instance
  if (CAR_GEO)
    for (const s of PARKED.slots)
      if (!VMODELS[s.type]) {
        const m = modelForType(s.type);
        s.type = m ? m.id : 'helado';
      }
  return { lt };
}
function updateParkedLOD() {
  if (PARKED.batch) return parkedBatchLOD();
  if (!PARKED.chunks) return;
  const far = viewFar() * 0.45 + 60; // v1.4.44: the view distance
  const { x, z } = camera.position;
  for (const c of PARKED.chunks) {
    const dx = c.x - x,
      dz = c.z - z;
    const d2 = dx * dx + dz * dz;
    const r = c.r || 0;
    const reach = far + r;
    c.mesh.visible = d2 < reach * reach;
    if (c.lo) {
      const close = 55 * distK() + r;
      // Keep the same rims while the body switches to the light mesh.
      const wheelReach = 110 * distK() + r;
      const geometry = d2 < close * close ? c.hi : d2 < wheelReach * wheelReach ? c.mid : c.lo;
      if (c.mesh.geometry !== geometry) c.mesh.geometry = geometry;
    }
  }
}
function parkedNear(x, z, r, y = heightAt(x, z)) {
  const res = [];
  const a0 = Math.floor((x - r) / 30),
    a1 = Math.floor((x + r) / 30),
    b0 = Math.floor((z - r) / 30),
    b1 = Math.floor((z + r) / 30);
  for (let a = a0; a <= a1; a++)
    for (let b = b0; b <= b1; b++) {
      const l = PARKED.grid.get(a * 1000 + b);
      if (l)
        for (const i of l) {
          const s = PARKED.slots[i];
          if (s.alive && hyp(s.x - x, s.z - z) < r && sameLevel(y, s.y)) res.push(s);
        }
    }
  return res;
}
const HIDE = new THREE.Matrix4().makeScale(0, 0, 0);
function activateParked(s) {
  s.alive = false;
  if (s.inst) {
    s.inst.setMatrixAt(s.idx, HIDE);
    s.inst.instanceMatrix.needsUpdate = true;
  }
  if (s.bm) {
    // v1.4.44: batched (batchParked)
    s.bm.setVisibleAt(s.bid, false);
    if (s.sbm) s.sbm.setVisibleAt(s.sbid, false);
  }
  /* v0.77: instanced */ const c = new Car(null, s.color, s.x, s.z, s.h, VMODELS[s.type]);
  if (s.floor !== undefined) {
    c.y = s.y;
    c.low = lowAt(s.x, s.z, c.y);
    c.sync();
  }
  c.mode = 'physics';
  c.driver = null;
  c.fromParked = true;
  return c;
}

// ---------- dynamic collisions between cars (and parked cars)
const CC_ACT = { f: -1, l: [] };
/** a traffic car hit hard stops dead and honks (carCollisions) */
function crashStop(C) {
  C.mode = 'physics';
  C.ctl = { thr: 0, brk: 1, steer: 0, hb: 0 };
  C.crashed = true;
  C.honkT = 2;
}
function carCollisions() {
  if (CC_ACT.f !== frame) {
    CC_ACT.f = frame;
    CC_ACT.l.length = 0;
    for (const c of CARS) {
      const dx = c.x - PLAYER.x,
        dz = c.z - PLAYER.z;
      if (!c.dead && dx * dx + dz * dz < 40000) CC_ACT.l.push(c);
    }
  } /* once per frame, not per substep (audit P1.3) */
  const active = CC_ACT.l;
  for (let i = 0; i < active.length; i++) {
    carCollisionsEach(active, i);
  }
}
/** (v1.1.7, code quality) the body of a loop of carCollisions, split out of it */
function carCollisionsEach(active, i) {
  const A = active[i];
  if (A.dead) return;
  const { ca } = carCollisionsEachPart1(A);
  for (let j = i + 1; j < active.length; j++) {
    const B = active[j];
    if (Math.abs(A.x - B.x) > 14 || Math.abs(A.z - B.z) > 14) continue;
    if (A.mode === 'traffic' && B.mode === 'traffic') continue;
    if (!sameLevel(A.y, B.y)) continue;
    if (B.dead) continue;
    const cb = B.circles();
    let done = false;
    for (const [ax, az, ar] of ca) {
      if (done) break;
      for (const [bx, bz, br] of cb) {
        const dx = bx - ax,
          dz = bz - az,
          d = hyp(dx, dz);
        if (d >= ar + br || d < 1e-4) continue;
        const nx = dx / d,
          nz = dz / d,
          pen = ar + br - d;
        const rv = (B.vx - A.vx) * nx + (B.vz - A.vz) * nz;
        const ma = A.mode === 'traffic' ? 3 : A.T.mass,
          mb = B.mode === 'traffic' ? 3 : B.T.mass;
        const wa = mb / (ma + mb),
          wb = ma / (ma + mb);
        A.x -= nx * pen * wa;
        A.z -= nz * pen * wa;
        B.x += nx * pen * wb;
        B.z += nz * pen * wb;
        if (rv < 0) {
          const j2 = -1.3 * rv;
          A.vx -= nx * j2 * wa;
          A.vz -= nz * j2 * wa;
          B.vx += nx * j2 * wb;
          B.vz += nz * j2 * wb;
          const imp = -rv;
          for (const C of [A, B]) if (C.mode === 'traffic' && imp > 2.5) crashStop(C);
          if (imp > 3) {
            A.onImpact(imp * 0.6);
            B.onImpact(imp * 0.6);
          }
          if ((A.driver === 'player' && B.type === 'police') || (B.driver === 'player' && A.type === 'police')) {
            if (imp > 4) WANTED.crime(1, 'Embestir a la policía');
          } else if ((A.driver === 'player' || B.driver === 'player') && imp > 6 && Math.random() < 0.3) WANTED.crime(0.5);
        }
        done = true;
        break;
      }
    }
  }
}
/** (v1.1.7, code quality) part of carCollisionsEach: parked */
function carCollisionsEachPart1(A) {
  const ca = A.circles();
  // parked
  if (A.mode === 'physics')
    for (const s of parkedNear(A.x, A.z, 8, A.y)) {
      for (const [x, z, r] of ca) {
        const d = hyp(s.x - x, s.z - z);
        if (d < r + 1.2) {
          if (A.speed > 4) {
            const c = activateParked(s);
            c.vx = A.vx * 0.6;
            c.vz = A.vz * 0.6;
            A.vx *= 0.55;
            A.vz *= 0.55;
            if (A.driver === 'player') {
              AUDIO.crash(A.speed);
              CAM.shake = 0.4;
            }
          } else {
            const nx = (x - s.x) / (d || 1),
              nz = (z - s.z) / (d || 1);
            const pen = r + 1.2 - d;
            A.x += nx * pen;
            A.z += nz * pen;
            const vn = A.vx * nx + A.vz * nz;
            if (vn < 0) {
              A.vx -= vn * nx * 1.3;
              A.vz -= vn * nz * 1.3;
            }
          }
          break;
        }
      }
    }
  return { ca };
}

// ---------- police AI
function updatePoliceAI(car, dt) {
  if (car.bailed) {
    car.siren = true;
    car.ctl = { thr: 0, brk: 1, steer: 0, hb: 0 };
    return;
  }
  const tx = PLAYER.car ? PLAYER.car.x : PLAYER.x,
    tz = PLAYER.car ? PLAYER.car.z : PLAYER.z;
  const dist = hyp(tx - car.x, tz - car.z);
  car.siren = true;
  car.ai = car.ai || { t: 0, path: null, wp: 0, rev: 0 };
  const ai = car.ai;
  ai.t -= dt;
  if (ai.t <= 0) {
    ai.t = 1.5 + Math.random();
    if (dist > 35) {
      const p = GRAPH.route(GRAPH.nearestNode(car.x, car.z), GRAPH.nearestNode(tx, tz));
      ai.path = p;
      ai.wp = 0;
    } else ai.path = null;
  }
  let gx = tx,
    gz = tz;
  if (ai.path && dist > 35) {
    const p = ai.path;
    while (ai.wp < p.length / 2 - 1 && hyp(p[ai.wp * 2] - car.x, p[ai.wp * 2 + 1] - car.z) < 9) ai.wp++;
    gx = p[ai.wp * 2];
    gz = p[ai.wp * 2 + 1];
  } else if (PLAYER.car) {
    gx += PLAYER.car.vx * 0.6;
    gz += PLAYER.car.vz * 0.6;
  }
  const want = Math.atan2(gx - car.x, gz - car.z);
  const d = angDiff(car.h, want);
  const c = car.ctl;
  if (ai.rev > 0) {
    ai.rev -= dt;
    c.thr = 0;
    c.brk = 1;
    c.steer = -Math.sign(d);
    c.hb = 0;
    return;
  }
  c.steer = clamp(d * 2.2, -1, 1);
  c.hb = Math.abs(d) > 1.3 && car.fwdV > 12 ? 1 : 0;
  const slow = !PLAYER.car && dist < 9;
  c.thr = slow ? 0 : Math.abs(d) > 1.6 ? 0.45 : 1;
  c.brk = slow ? 1 : 0;
  if (!PLAYER.car && dist < 30) c.thr = Math.min(c.thr, 0.55);
  if (c.thr > 0 && car.speed < 1.2) {
    ai.stuck = (ai.stuck || 0) + dt;
    if (ai.stuck > 1.4) {
      ai.rev = 1.3;
      ai.stuck = 0;
    }
  } else ai.stuck = 0;
}

// ---------- tram
const TRAM = { parts: null, s: 0, dir: 1, wait: 0, cum: [], stops: [] };
function buildTram() {
  const T = DATA.T;
  if (T.length < 6) return;
  TRAM.parts = makeTram();
  TRAM.cum = [0];
  for (let i = 2; i < T.length; i += 2) TRAM.cum.push(TRAM.cum[TRAM.cum.length - 1] + hyp(T[i] - T[i - 2], T[i + 1] - T[i - 1]));
  TRAM.len = TRAM.cum[TRAM.cum.length - 1];
  // stops: tram_stop POIs projected
  for (const p of DATA.P)
    if (p[1] === 'tram_stop') {
      let best = 0,
        bd = 1e9;
      for (let i = 0; i < T.length; i += 2) {
        const d = hyp(T[i] - p[2], T[i + 1] - p[3]);
        if (d < bd) {
          bd = d;
          best = TRAM.cum[i / 2];
        }
      }
      if (bd < 30 && !TRAM.stops.some((s) => Math.abs(s - best) < 40)) TRAM.stops.push(best);
    }
  TRAM.stops.push(25);
  TRAM.s = 400;
  TRAM.circ = [];
}
function tramAt(s, out) {
  const T = DATA.T,
    c = TRAM.cum;
  s = clamp(s, 0, TRAM.len);
  let k = 1;
  while (k < c.length - 1 && c[k] < s) k++;
  const t = (s - c[k - 1]) / (c[k] - c[k - 1] || 1);
  out.x = lerp(T[(k - 1) * 2], T[k * 2], t);
  out.z = lerp(T[(k - 1) * 2 + 1], T[k * 2 + 1], t);
  return out;
}
function updateTram(dt) {
  if (!TRAM.parts) return;
  if (TRAM.wait > 0) TRAM.wait -= dt;
  else {
    const prev = TRAM.s;
    TRAM.s += TRAM.dir * 10 * dt;
    for (const st of TRAM.stops)
      if ((prev - st) * (TRAM.s - st) <= 0) {
        TRAM.wait = 12;
        AUDIO.bell && AUDIO.bell(hyp(TRAM.parts[0].position.x - PLAYER.x, TRAM.parts[0].position.z - PLAYER.z));
      }
    if (TRAM.s > TRAM.len - 20) {
      TRAM.s = TRAM.len - 20;
      TRAM.dir = -1;
      TRAM.wait = 20;
    }
    if (TRAM.s < 18) {
      TRAM.s = 18;
      TRAM.dir = 1;
      TRAM.wait = 20;
    }
  }
  let s = TRAM.s;
  TRAM.circ.length = 0;
  const a = {},
    b = {};
  for (let i = 0; i < 3; i++) {
    const p = TRAM.parts[i];
    const L = p.userData.len;
    tramAt(s + (L / 2) * TRAM.dir, a);
    tramAt(s - (L / 2) * TRAM.dir, b);
    const cx = (a.x + b.x) / 2,
      cz = (a.z + b.z) / 2;
    p.position.set(cx, heightAt(cx, cz) + 0.15 - tramDepth(s), cz);
    /* v0.72: the cutting at Padre Anchieta */ p.rotation.y = Math.atan2(a.x - b.x, a.z - b.z);
    for (let k = -1; k <= 1; k++) TRAM.circ.push([cx + ((a.x - b.x) / L) * k * L * 0.33, cz + ((a.z - b.z) / L) * k * L * 0.33, 1.35]);
    s -= (L + 0.6) * TRAM.dir;
  }
}

// v1.4.44 (punto 2, BatchedMesh): the parked cars were one InstancedMesh per model and 80 m cell (~96 draw calls in view).
// Now all of them are ONE BatchedMesh (the street and the underground car parks): three.js culls car by
// car and draws them with one multi-draw call. Each car picks its geometry like before (full, light body with the detailed
// rims past 55 m, light past 110 m) and hides past the same distance; recomputed when the camera moves 8 m. The shadow is
// cast by a BatchedMesh of the light versions that only the shadow camera sees. The paint (aPaint) mixes the colour per car
// (getBatchingColor; WebGPU: batchColor in gpuParkedPaint). ?sinbatch=1 for the old instanced cells.
function batchParked(cells, mat, geoOfModel, cc) {
  // one BatchedMesh for all (street and underground car parks: the shadow copies only for the street ones), with each
  // model's geometry indexed (dedupIndex: the templates repeat every vertex per triangle) and copied once
  const slots = [];
  for (const list of cells.values()) for (const s of list) slots.push(s);
  if (!slots.length) return;
  const o = new THREE.Object3D();
  PARKED.batch = [];
  const geos = new Map();
  const want = (k, mk) => {
    if (!geos.has(k)) geos.set(k, dedupIndex(mk()));
    return k;
  };
  const plan = slots.map((s) => {
    const M = VMODELS[s.type],
      lod = M && M.lod;
    return {
      hi: want(s.type, () => geoOfModel(s.type)),
      mid: lod ? want(lod + '|' + s.type, () => geoOfModel(lod, M)) : null,
      lo: lod ? want(lod, () => geoOfModel(lod)) : null
    };
  });
  const make = (keys, n) => {
    let v = 0,
      ix = 0;
    for (const k of keys) {
      v += geos.get(k).attributes.position.count;
      ix += geos.get(k).index.count;
    }
    const bm = new THREE.BatchedMesh(n, v, ix, mat),
      ids = new Map();
    for (const k of keys) ids.set(k, bm.addGeometry(geos.get(k)));
    bm.frustumCulled = false;
    bm.sortObjects = false;
    bm.userData.noMerge = true;
    bm.matrixAutoUpdate = false;
    // v1.4.61 (sonda_memoria_geo.py: 55 MB of geometry kept in memory): the models are copied in once here and never
    // change (each car only picks one of them): once on the graphics card, the CPU copy goes, as the city's. Nothing casts
    // rays at the parked cars
    // (an empty array of the same type, not null: BatchedMesh and WebGPU read the array's type when drawing)
    const free = function () {
      this.array = new this.array.constructor(0);
    };
    for (const k in bm.geometry.attributes) bm.geometry.attributes[k].onUpload(free);
    if (bm.geometry.index) bm.geometry.index.onUpload(free);
    bm.raycast = () => {};
    scene.add(bm);
    return { bm, ids };
  };
  const A = make([...geos.keys()], slots.length);
  A.bm.castShadow = false;
  A.bm.receiveShadow = true;
  A.bm.name = 'aparcados';
  const street = slots.filter((s) => s.floor === undefined);
  const shadowKeys = [...new Set(slots.map((s, i) => (s.floor === undefined ? plan[i].lo || plan[i].hi : null)).filter(Boolean))];
  const S = shadowKeys.length ? make(shadowKeys, street.length) : null;
  if (S) {
    S.bm.castShadow = true;
    S.bm.receiveShadow = false;
    S.bm.layers.set(SHADOW_LAYER);
    S.bm.name = 'aparcadosSombra';
  }
  const B = { A, S, slots, plan, lv: new Int8Array(slots.length).fill(-1), vis: new Uint8Array(slots.length).fill(1), r: [] };
  slots.forEach((s, i) => {
    o.position.set(s.x, s.y, s.z);
    o.rotation.set(0, s.h, 0);
    o.updateMatrix();
    const p = plan[i];
    s.bm = A.bm;
    s.bid = A.bm.addInstance(A.ids.get(p.hi));
    A.bm.setMatrixAt(s.bid, o.matrix);
    A.bm.setColorAt(s.bid, cc.set(s.color));
    if (S && s.floor === undefined) {
      s.sbm = S.bm;
      s.sbid = S.bm.addInstance(S.ids.get(p.lo || p.hi));
      S.bm.setMatrixAt(s.sbid, o.matrix);
      S.bm.setColorAt(s.sbid, cc);
    }
    if (s.alive === false) {
      A.bm.setVisibleAt(s.bid, false);
      if (s.sbm) s.sbm.setVisibleAt(s.sbid, false);
    }
    const g = geos.get(p.hi);
    if (!g.boundingSphere) g.computeBoundingSphere();
    B.r.push(g.boundingSphere.radius);
  });
  PARKED.batch.push(B);
  PARKED.bcx = 1e9;
}
function parkedBatchLOD() {
  const { x, z } = camera.position;
  if (Math.abs(x - PARKED.bcx) < 8 && Math.abs(z - PARKED.bcz) < 8) return;
  PARKED.bcx = x;
  PARKED.bcz = z;
  const far = viewFar() * 0.45 + 60; // v1.4.44: the view distance
  for (const B of PARKED.batch) {
    const { A, S, slots, plan } = B;
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      if (s.alive === false) continue;
      const dx = s.x - x,
        dz = s.z - z,
        d2 = dx * dx + dz * dz,
        r = B.r[i],
        reach = far + r,
        vis = d2 < reach * reach ? 1 : 0;
      if (vis !== B.vis[i]) {
        B.vis[i] = vis;
        A.bm.setVisibleAt(s.bid, !!vis);
        if (s.sbm) s.sbm.setVisibleAt(s.sbid, !!vis);
      }
      if (!vis) continue;
      const p = plan[i];
      if (!p.lo) continue;
      const close = 55 * distK() + r,
        wheel = 110 * distK() + r,
        lv = d2 < close * close ? 0 : d2 < wheel * wheel ? 1 : 2;
      if (lv !== B.lv[i]) {
        B.lv[i] = lv;
        A.bm.setGeometryIdAt(s.bid, A.ids.get(lv === 0 ? p.hi : lv === 1 ? p.mid : p.lo));
      }
    }
  }
}

// v1.4.51: tyre smoke when the wheels lock under braking (Jonay: «si al patinar suelta humillo ya sería brutal»): a pool
// of 40 soft grey puffs, two per rear wheel every ~50 ms, that rise, grow and fade in 1.2 s
const SMOKE = { pool: null, i: 0, t: 0 };
function brakeSmoke(car, dt) {
  if (!SMOKE.pool) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext('2d'),
      gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(235,235,235,0.9)');
    gr.addColorStop(1, 'rgba(235,235,235,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(cv);
    SMOKE.pool = [];
    for (let k = 0; k < 40; k++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
      sp.visible = false;
      sp.userData.t = 9;
      scene.add(sp);
      SMOKE.pool.push(sp);
    }
  }
  SMOKE.t += dt;
  if (SMOKE.t < 0.05) return;
  SMOKE.t = 0;
  const fx = Math.sin(car.h),
    fz = Math.cos(car.h),
    L = car.T.L * 0.32,
    W = car.T.W * 0.4;
  for (const sd of [-1, 1]) {
    const sp = SMOKE.pool[SMOKE.i++ % SMOKE.pool.length];
    sp.position.set(car.x - fx * L + fz * W * sd, car.y + 0.25, car.z - fz * L - fx * W * sd);
    sp.userData.t = 0;
    sp.visible = true;
  }
}
function brakeSmokeTick(dt) {
  if (!SMOKE.pool) return;
  for (const sp of SMOKE.pool) {
    if (sp.userData.t > 1.2) {
      sp.visible = false;
      continue;
    }
    sp.userData.t += dt;
    const k = sp.userData.t / 1.2;
    sp.position.y += dt * 0.6;
    sp.scale.setScalar(0.8 + k * 2.6);
    sp.material.opacity = 0.55 * (1 - k);
  }
}
