// ============ BENCH (v1.4.61, Jonay: «deberías diseñar un recorrido de unos segundos que sea siempre el mismo, un
// recorrido a pie y otro en coche… como si fuera un benchmark… las condiciones deben ser iguales»): two fixed routes,
// the same in every run. With ?bench=… in the address:
//   · the same world: Math.random has a fixed seed from the first line of the game (01_core.js), so the traffic, the
//     people and their colours come out the same;
//   · the same simulation: during the route the game's logic advances in fixed steps of 1/60 s, so what happens does not
//     depend on how fast the computer draws; only the time each frame takes to be drawn changes;
//   · the same path: the player (on foot) or his car goes along a real street at a constant speed, the camera behind.
// It measures what the FPS meter shows (Opciones → Contador de FPS): the time between frames and the CPU of each frame.
// ?bench=pie, ?bench=coche or ?bench=ambos; tests/herramientas/benchmark.py runs it three times and keeps the results.
const BENCH = {
  on: false,
  ROUTES: {
    pie: { street: 'Calle Obispo Rey Redondo', speed: 5.5, secs: 20, car: false },
    coche: { street: 'Avenida de los Menceyes', speed: 14, secs: 20, car: true }
  },
  res: {},
  /** the longest piece of the street, as [[x, z], …] */
  path(name) {
    const si = STR.indexOf(name);
    let best = null,
      bl = 0;
    for (const r of DATA.R) {
      if (r[1] !== si) continue;
      const p = r[4];
      let L = 0;
      for (let i = 0; i + 3 < p.length; i += 2) L += hyp(p[i + 2] - p[i], p[i + 3] - p[i + 1]);
      if (L > bl) {
        bl = L;
        best = p;
      }
    }
    if (!best) return null;
    const out = [];
    for (let i = 0; i + 1 < best.length; i += 2) out.push([best[i], best[i + 1]]);
    return out;
  },
  /** the point s metres along the path, and its heading */
  at(P, s) {
    for (let i = 0; i + 1 < P.length; i++) {
      const [ax, az] = P[i],
        [bx, bz] = P[i + 1],
        L = hyp(bx - ax, bz - az);
      if (s <= L || i === P.length - 2) {
        const t = Math.min(1, s / (L || 1));
        return [ax + (bx - ax) * t, az + (bz - az) * t, Math.atan2(bx - ax, bz - az)];
      }
      s -= L;
    }
    return [P[0][0], P[0][1], 0];
  },
  start(name, done) {
    const R = this.ROUTES[name];
    const P = R && this.path(R.street);
    if (!P) return console.warn('benchmark: no route', name);
    document.getElementById('menu').style.display = 'none';
    GAME.state = 'play';
    GAME.tod = 12;
    GAME.lock = () => {};
    if (PLAYER.car) {
      const c = PLAYER.car;
      exitCar();
      c.remove();
    }
    const [x, z, h] = this.at(P, 0);
    Object.assign(PLAYER, { x, z, y: heightAt(x, z) + 0.17, h, low: null, dead: false, interior: null });
    CAM.yaw = h;
    if (R.car) enterCar(new Car(null, 0x215e90, x, z, h, VMODELS.reventon));
    this.cur = { name, R, P, s: 0, frame: -120, prev: 0, ft: [], cpu: [], parts: {}, sum: {}, slow: [], done };
    this.on = true;
  },
  /** before the logic of each frame: where the route is now (the first 2 s, still, so everything loads) */
  step(dt) {
    const C = this.cur;
    if (!C) return;
    if (C.frame >= 0) C.s += C.R.speed * dt;
    const [x, z, h] = this.at(C.P, C.s);
    GAME.tod = 12;
    CAM.yaw = h;
    if (C.R.car && PLAYER.car) {
      const c = PLAYER.car;
      Object.assign(c, { x, z, h, vx: Math.sin(h) * C.R.speed, vz: Math.cos(h) * C.R.speed, fwdV: C.R.speed, yawRate: 0 });
    } else {
      Object.assign(PLAYER, { x, z, h });
      PLAYER.y = heightAt(x, z) + 0.17;
    }
  },
  /** after each frame: its time (from the previous one) and its CPU */
  /** v1.4.64: the time of one part of the frame (13_main.js, pm) */
  part(k, ms) {
    const C = this.cur;
    C.parts[k] = (C.parts[k] || 0) + ms;
  },
  frame(now, work) {
    const C = this.cur;
    if (!C) return;
    if (C.frame >= 0 && C.prev) {
      const ft = now - C.prev;
      C.ft.push(ft);
      C.cpu.push(work);
      for (const k in C.parts) C.sum[k] = (C.sum[k] || 0) + C.parts[k];
      // v1.4.64 (tirones sueltos, p99 ~31 ms): each slow frame with its CPU and what each part of it took. A slow frame with
      // little CPU of its own is time outside the frame (the graphics card, the browser, collecting garbage)
      const heap = performance.memory ? performance.memory.usedJSHeapSize / 1048576 : 0,
        dHeap = heap - (C.heap || heap);
      C.heap = heap;
      // (dHeap, MB since the frame before: a big drop is the garbage collector, between the two frames)
      if (ft > 25)
        C.slow.push({
          i: C.frame,
          ms: +ft.toFixed(1),
          cpu: +work.toFixed(1),
          dHeap: +dHeap.toFixed(1),
          ...Object.fromEntries(Object.entries(C.parts).map(([k, v]) => [k, +v.toFixed(1)]))
        });
    }
    C.parts = {};
    C.prev = now;
    if (++C.frame >= C.R.secs * 60) this.finish();
  },
  finish() {
    if (typeof window.gc === 'function') window.gc(); // (the benchmark's browser has --expose-gc: the memory without garbage)
    const C = this.cur;
    this.cur = null;
    this.on = false;
    const s = C.ft.slice().sort((a, b) => a - b),
      q = (p) => s[Math.min(s.length - 1, Math.floor(s.length * p))],
      sum = s.reduce((a, b) => a + b, 0);
    const r = {
      ruta: C.name,
      calle: C.R.street,
      fotogramas: s.length,
      fps: +((s.length * 1000) / sum).toFixed(1),
      ms_media: +(sum / s.length).toFixed(2),
      ms_mediana: +q(0.5).toFixed(2),
      ms_p95: +q(0.95).toFixed(2),
      ms_p99: +q(0.99).toFixed(2),
      ms_peor: +s[s.length - 1].toFixed(1),
      lentos_pct: +((100 * s.filter((v) => v > 1000 / 60 + 0.5).length) / s.length).toFixed(1),
      cpu_ms: +(C.cpu.reduce((a, b) => a + b, 0) / C.cpu.length).toFixed(2),
      gpu: USE_GPU ? 'WebGPU' : 'WebGL',
      memoria_mb: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, // (Chrome)
      px: [renderer.domElement.width, renderer.domElement.height],
      partes_ms: Object.fromEntries(Object.entries(C.sum).map(([k, v]) => [k, +(v / C.ft.length).toFixed(2)])),
      lentos: C.slow
    };
    this.res[C.name] = r;
    console.log('BENCH', JSON.stringify(r));
    if (C.done) C.done(r);
  }
};
// ?bench=pie|coche|ambos: the routes start on their own once the game is ready (window.__BENCH_DONE at the end)
if (/[?&]bench=/.test(location.search)) {
  const which = (location.search.match(/[?&]bench=(\w+)/) || [])[1];
  const list = which === 'ambos' ? ['pie', 'coche'] : [which];
  const go = () => {
    if (!window.__GAME_READY) return setTimeout(go, 500);
    const next = () => {
      const n = list.shift();
      if (!n) return (window.__BENCH_DONE = BENCH.res);
      BENCH.start(n, next);
    };
    next();
  };
  setTimeout(go, 500);
}
