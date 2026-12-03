// ============ input, player, camera ============
const KEYS = new Set();
const PRESSED = new Set();
const INPUT = { mdx: 0, mdy: 0, wheel: 0, touch: { x: 0, y: 0, active: false, look: [0, 0] }, gp: null, lastMouse: 0 };
window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  KEYS.add(e.code);
  PRESSED.add(e.code);
  for (const c of CONTROLS.alias(e.code)) {
    KEYS.add(c);
    PRESSED.add(c);
  }
  if (['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code)) e.preventDefault();
});
window.addEventListener('keyup', (e) => {
  KEYS.delete(e.code);
  for (const c of CONTROLS.alias(e.code)) KEYS.delete(c);
});
window.addEventListener('blur', () => KEYS.clear());
document.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement) {
    INPUT.mdx += e.movementX;
    INPUT.mdy += e.movementY;
    INPUT.lastMouse = performance.now();
  }
});
window.addEventListener(
  'wheel',
  (e) => {
    INPUT.wheel += Math.sign(e.deltaY);
  },
  { passive: true }
);
const key = (...c) => c.some((k) => KEYS.has(k));
const pressed = (...c) => {
  let r = false;
  for (const k of c) if (PRESSED.has(k)) r = true;
  return r;
};
function readGamepad() {
  const g = connectedPad();
  if (!g) {
    INPUT.gp = null;
    return;
  }
  const dz = (v) => (Math.abs(v) < 0.15 ? 0 : v);
  const previous = INPUT.gp?.index === g.index ? INPUT.gp : null;
  const prev = previous?.btn ?? [];
  const buttonValue = (button) => g.buttons[button]?.value ?? 0;
  const lt = buttonValue(PAD_BUTTON.LT),
    rt = buttonValue(PAD_BUTTON.RT);
  const btn = g.buttons.map((b) => b.pressed);
  INPUT.gp = {
    index: g.index,
    lx: dz(g.axes[PAD_STICK.LEFT_X] ?? 0),
    ly: dz(g.axes[PAD_STICK.LEFT_Y] ?? 0),
    rx: dz(g.axes[PAD_STICK.RIGHT_X] ?? 0),
    ry: dz(g.axes[PAD_STICK.RIGHT_Y] ?? 0),
    lt,
    rt,
    fireDown: rt >= 0.5 && (previous?.rt ?? 0) < 0.5,
    btn,
    down: (i) => btn[i] && !prev[i],
    hold: (i) => btn[i]
  };
}

const PLAYER = { x: 0, z: 0, y: 0, h: 0, vy: 0, onGround: true, car: null, lastCar: null, health: 100, money: 350, down: 0, speed: 0, dead: false };
let playerHuman;
function initPlayer() {
  // v1.4.69: from the character chosen (08c_creador.js; by default the Chopa, as below)
  playerHuman = makeHuman(
    typeof PLAYER_CHAR !== 'undefined'
      ? charHumanOpts(PLAYER_CHAR)
      : {
          skin: 0xd9a47c,
          // v1.4.59 (Jonay: «el Chopa sale sin la ropa nueva… ponle un vaquero y una camiseta verde que ya tenemos y quita el
          // collar»): the Blender T-shirt in his green and the jeans, instead of the old painted jacket; no chain (it will come
          // from Blender) and no painted belt (the jeans bring theirs)
          shirt: 0x1f4d2b,
          pants: 0x2b3a55,
          hair: 0x1a1410,
          shoes: 0xf2f2f2,
          // (v1.4.89, Codex: the sole as made in Blender, black, the tint only on the upper)
          height: 1.83,
          female: false,
          shoeStyle: 'Running',
          beard: false,
          sleeve: true,
          longPants: true,
          hairStyle: 'Hair_SimpleParted',
          hd: true,
          watch: 0xc9c9c9
        }
  );
  scene.add(playerHuman.root);
  // start: Calle Teobaldo Power at the junction with Calle Adelantado
  PLAYER.x = -758;
  PLAYER.z = -364;
  PLAYER.h = Math.PI / 2;
  CAM.yaw = Math.PI / 2;
  const r = COL.resolve(PLAYER.x, PLAYER.z, 0.4);
  PLAYER.x = r.x;
  PLAYER.z = r.z;
  PLAYER.y = heightAt(PLAYER.x, PLAYER.z) + 0.17;
}
const CAM = { yaw: Math.PI, pitch: 0.25, dist: 4.6, shake: 0, pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 62, mode: 0 };

const PEDESTRIAN_AREAS = DATA.A.filter((a) => ['square', 'pitch'].includes(DATA.AT[a[0]])).map((a) => a[2]);
PEDESTRIAN_AREAS.push(ADELANTADO_PLAZA);
function pedestrianDrivingZone(x, z, y) {
  if (heightAt(x, z) - y > 2.6 || roadAtBarrier(x, z, y - 1, y + 1, -0.15)) return false;
  if (PEDESTRIAN_AREAS.some((poly) => pip(x, z, poly))) return true;
  if (!inCore0(x, z)) return false;
  const rd = ROADSEG.nearest(x, z, (r) => RTN[r[0]] === 'pedestrian' && !(r[3] & 6));
  return !!rd && rd.d < DATA.R[rd.ri][2] / 2;
}
function nearestEnterable() {
  let best = null,
    bd = 4.2;
  for (const c of CARS) {
    if (c.dead || c.driver === 'player' || !sameLevel(c.y, PLAYER.y)) continue;
    const d = hyp(c.x - PLAYER.x, c.z - PLAYER.z) - c.T.W * 0.3;
    if (d < bd && (c.speed < 6 || c.mode === 'traffic')) {
      bd = d;
      best = c;
    }
  }
  for (const s of parkedNear(PLAYER.x, PLAYER.z, 4.5, PLAYER.y)) {
    const d = hyp(s.x - PLAYER.x, s.z - PLAYER.z) - 0.6;
    if (d < bd) {
      bd = d;
      best = s;
    }
  }
  return best;
}
// v1.4.66 (Jonay, 1-dic: «cargué partida, lo había dejado en una moto, salió la moto sin el jugador»): whether the player's
// body is seen, in one place: on foot and on a motorbike yes, inside a car no. Loading a game hid him with «!PLAYER.car»
// after enterCar had seated him on the motorbike
function playerBodyShown() {
  return !PLAYER.car || PLAYER.car.type === 'moto';
}
function enterCar(t) {
  let car = t;
  if (!(t instanceof Car)) {
    car = activateParked(t);
    WANTED.crime(Math.random() < 0.25 ? 1 : 0, 'Robo de vehículo');
  }
  if (car.driver === 'ai' || car.driver === 'police') {
    const fx = Math.sin(car.h),
      fz = Math.cos(car.h);
    const px = car.x + fz * 1.6,
      pz = car.z - fx * 1.6;
    const p = spawnPed(px, pz, true);
    if (p) {
      p.flee = 8;
      p.fleeFrom = [PLAYER.x, PLAYER.z];
    }
    WANTED.crime(car.type === 'police' ? 2 : 1, car.type === 'police' ? 'Robo de coche patrulla' : 'Robo de vehículo');
    SUB.show(pick(['¡Eh! ¡Mi coche, desgraciado!', '¡Chacho, qué haces! ¡Socorro!', '¡Me roban el coche, mi madre!', '¡Fuerte ladrón!']), 2.5);
  }
  if (car.mode === 'traffic') {
    car.mode = 'physics';
    car.vx = car.vz = 0;
  }
  car.mode = 'physics';
  car.driver = 'player';
  car.siren = false;
  car.ctl = { thr: 0, brk: 0, steer: 0, hb: 0 };
  PLAYER.car = car;
  PLAYER.lastCar = car;
  AUDIO.door();
  if (car.type === 'moto') {
    car.mesh.add(playerHuman.root);
    seatHuman(playerHuman, car.model, car._m.steering);
  }
  playerHuman.root.visible = playerBodyShown();
  HUD.vehicle(
    car,
    (car.model && car.model.cat) ||
      {
        compact: 'Utilitario',
        sedan: 'Berlina',
        suv: 'Todoterreno',
        van: 'Furgoneta',
        taxi: 'Taxi',
        police: 'Patrulla',
        sport: 'Deportivo',
        bus: 'Guagua'
      }[car.type] ||
      'Vehículo'
  );
  CAM.yaw = car.h;
  updateWeaponHUD();
  MISSIONS.onEvent('enter', car);
}
function exitCar() {
  const car = PLAYER.car;
  if (!car) return;
  if (car.speed > 8 && !PLAYER.dead) return;
  const fx = Math.sin(car.h),
    fz = Math.cos(car.h);
  if (car.low && underground(car.x, car.z, car.y)) {
    PLAYER.x = car.x + fz * (car.T.W / 2 + 0.6);
    PLAYER.z = car.z - fx * (car.T.W / 2 + 0.6);
    PLAYER.y = car.y;
  } else
    for (const side of [1, -1]) {
      const px = car.x + fz * side * (car.T.W / 2 + 0.7),
        pz = car.z - fx * side * (car.T.W / 2 + 0.7);
      const r = COL.resolve(px, pz, 0.35);
      if (hyp(r.x - px, r.z - pz) < 0.3 || side === -1) {
        PLAYER.x = r.x;
        PLAYER.z = r.z;
        break;
      }
    }
  if (car.type === 'moto') {
    scene.add(playerHuman.root);
    unseatHuman(playerHuman);
    playerHuman.root.rotation.set(0, 0, 0);
  }
  car.driver = null;
  car.ctl = { thr: 0, brk: 1, steer: 0, hb: 1 };
  PLAYER.car = null;
  playerHuman.root.visible = true;
  PLAYER.h = car.h;
  AUDIO.door();
  updateWeaponHUD();
  MISSIONS.onEvent('exit', car);
}

function updatePlayer(dt) {
  const gp = INPUT.gp;
  if (PLAYER.dead) return;
  if (pressed('KeyE') || (gp && gp.down(PAD_BUTTON.X))) {
    if (typeof AGUA !== 'undefined' && AGUA.use()) return;
    /* v0.76: toy shops, fountains */ if (typeof RECRE !== 'undefined' && RECRE.use()) return;
    /* v0.80: El Blanco's arcade */ if (typeof CASA !== 'undefined' && CASA.use()) return;
    if (typeof GARAJE !== 'undefined' && GARAJE.use()) return; // v1.4.41: the garage button at C. Tacoronte 67
    if (typeof ASPECTO !== 'undefined' && ASPECTO.use()) return; // v1.4.78: barbers, clothes shops and gyms (12o_aspecto.js)
    /* v0.83: the estate agency, the TV and the bed */ const cg = typeof courtGateNear === 'function' ? courtGateNear() : null;
    if (cg) {
      useCourtGate(cg);
      return;
    }
    /* v0.66: courts and school doors */ const t = nearestDoor(),
      f = FOOD.near();
    const preferFood =
      f && (!t || (f.counter && t.exit && hyp(PLAYER.x - f.x, PLAYER.z - f.z) < hyp(PLAYER.x - t.it.exit.x, PLAYER.z - t.it.exit.z)));
    if (preferFood) {
      FOOD.open(f);
      return;
    }
    if (t) {
      useDoor(t);
      return;
    }
  }
  if (pressed('KeyF', 'Enter') || (gp && gp.down(PAD_BUTTON.Y))) {
    if (PLAYER.car) exitCar();
    else {
      const t = nearestEnterable();
      if (t) enterCar(t);
    }
  }
  if (PLAYER.car) {
    const c = PLAYER.car.ctl;
    let thr = key('KeyW', 'ArrowUp') ? 1 : 0,
      brk = key('KeyS', 'ArrowDown') ? 1 : 0,
      st = (key('KeyA', 'ArrowLeft') ? 1 : 0) - (key('KeyD', 'ArrowRight') ? 1 : 0);
    if (gp) {
      thr = Math.max(thr, gp.rt);
      brk = Math.max(brk, gp.lt);
      if (gp.lx) st = -gp.lx;
    }
    if (INPUT.touch.active) {
      const ty = -INPUT.touch.y;
      thr = Math.max(thr, ty > 0.2 ? ty : 0);
      brk = Math.max(brk, ty < -0.2 ? -ty : 0);
      st = -INPUT.touch.x;
    }
    c.thr = thr;
    c.brk = brk;
    c.steer = st;
    c.hb = key('Space') || (gp && gp.hold(PAD_BUTTON.A)) || INPUT.touch.hb ? 1 : 0;
    if (pressed('KeyH') || (gp && gp.down(PAD_BUTTON.LB))) AUDIO.horn(PLAYER.car);
    if (pressed('KeyR') || gp?.down(PAD_BUTTON.DOWN)) {
      const car = PLAYER.car;
      if (car.speed < 3) {
        car.pitch = 0;
        car.roll = 0;
        car.vx = car.vz = 0;
        const r = COL.resolve(car.x, car.z, 2.5);
        car.x = r.x;
        car.z = r.z;
      }
    }
    PLAYER.x = PLAYER.car.x;
    PLAYER.z = PLAYER.car.z;
    PLAYER.y = PLAYER.car.y;
    PLAYER.speed = PLAYER.car.speed;
    // pedestrian zone: the Policía Local doesn't like cars on La Carrera
    PLAYER.pzT = (PLAYER.pzT || 0) - dt;
    if (PLAYER.pzT <= 0) {
      PLAYER.pzT = 0.25;
      const inPed = PLAYER.car.type !== 'police' && pedestrianDrivingZone(PLAYER.x, PLAYER.z, PLAYER.y);
      if (inPed) {
        if (!PLAYER.inPed) HUD.toast('¡ZONA PEATONAL! Sal o vendrá la policía', '#ffb03a', 2.5);
        PLAYER.inPed = true;
        PLAYER.pedTime = (PLAYER.pedTime || 0) + 0.25;
        if (PLAYER.pedTime > 2.5 && PLAYER.car.speed > 1) {
          WANTED.crime(1, 'Circular por zona peatonal');
          PLAYER.pedTime = -6;
        }
      } else {
        PLAYER.inPed = false;
        PLAYER.pedTime = 0;
      }
    }
    return;
  }
  // ---- on foot
  if (PLAYER.down > 0) {
    PLAYER.down -= dt;
    animHuman(playerHuman, dt, 0, 'down');
    playerHuman.root.position.set(PLAYER.x, PLAYER.y, PLAYER.z);
    return;
  }
  const { mx, mz, m, vdx, vdz } = updatePlayerPart1(gp, dt);
  let nx = PLAYER.x + (m > 0.1 ? (mx / m) * PLAYER.speed : vdx) * dt,
    nz = PLAYER.z + (m > 0.1 ? (mz / m) * PLAYER.speed : vdz) * dt;
  const _dbg = window.__PDBG ? (window.__PDBG = [['start', nx, nz]]) : null;
  const DB = (k) => {
    if (_dbg) _dbg.push([k, +nx.toFixed(3), +nz.toFixed(3)]);
  };
  // collisions: static
  const pUnder = PLAYER.low && underground(PLAYER.x, PLAYER.z, PLAYER.y);
  if (!pUnder) {
    COL.qy = PLAYER.y + 0.35; // (v1.4.53, Jonay: «los escalones como mucho son de 33 cm, y los de acera en torno a 25»: steps up to 35 cm; the kerbs, 18 cm + 10 cm of collision margin)
    /* v1.1.4: on foot you step over kerbs and low islands (their top is 0.2 m over the road) */ const r = COL.resolve(nx, nz, 0.33);
    COL.qy = null;
    nx = r.x;
    nz = r.z;
  }
  DB('col');
  // cars & parked
  for (const c of CARS) {
    if (Math.abs(c.x - nx) > 8 || Math.abs(c.z - nz) > 8 || !sameLevel(c.y, PLAYER.y)) continue;
    for (const [cx, cz, cr] of c.circles()) {
      const d = hyp(nx - cx, nz - cz);
      if (d < cr + 0.33) {
        if (c.speed > 5.5 && c.driver) {
          knockPlayer(c);
        }
        const k = (cr + 0.33 - d) / (d || 1);
        nx += (nx - cx) * k;
        nz += (nz - cz) * k;
      }
    }
  }
  {
    for (const s of parkedNear(nx, nz, 4, PLAYER.y)) {
      const fxx = Math.sin(s.h),
        fzz = Math.cos(s.h);
      for (const k of [-1.3, 0, 1.3]) {
        const cx = s.x + fxx * k,
          cz = s.z + fzz * k;
        const d = hyp(nx - cx, nz - cz);
        if (d < 1.2) {
          const q = (1.2 - d) / (d || 1);
          nx += (nx - cx) * q;
          nz += (nz - cz) * q;
        }
      }
    }
  }
  if (TRAM.circ && !pUnder)
    for (const [cx, cz, cr] of TRAM.circ) {
      const d = hyp(nx - cx, nz - cz);
      if (d < cr + 0.35) {
        if (TRAM.wait <= 0) knockPlayer({ vx: 0, vz: 0, speed: 10 });
        const q = (cr + 0.35 - d) / (d || 1);
        nx += (nx - cx) * q;
        nz += (nz - cz) * q;
      }
    }
  if (!PLAYER.interior) {
    nx = clamp(nx, WORLD.x0, WORLD.x1);
    nz = clamp(nz, WORLD.z0, WORLD.z1);
  }
  DB('cars');
  // elevated walkways (Pasarela de Padre Anchieta): stay on deck, handrails stop you falling
  const dNew = deckAt(nx, nz, PLAYER.y);
  const tNew = heightAt(nx, nz) + 0.17;
  if (PLAYER.onDeck && dNew < -1e8 && PLAYER.y > tNew + 1.5) {
    nx = PLAYER.x;
    nz = PLAYER.z;
  }
  DB('deck');
  let lw = PLAYER.interior ? null : lowAt(nx, nz, PLAYER.y);
  // underground (tunnels, car parks): you can't walk through the walls up to the surface
  if (!lw && PLAYER.low && !PLAYER.interior && heightAt(nx, nz) - PLAYER.y > 0.8) {
    nx = PLAYER.x;
    nz = PLAYER.z;
    lw = lowAt(nx, nz, PLAYER.y);
  }
  if (lw && !PLAYER.interior && typeof ugcPush === 'function') {
    const q = ugcPush(nx, nz, 0.35, lw.y);
    nx = q[0];
    nz = q[1];
  }
  if (!lw && !PLAYER.interior && TCUTS.length) {
    const tp = trenchPush(nx, nz, 0.35, PLAYER.y);
    if (tp) {
      nx += tp[0];
      nz += tp[1];
    }
  }
  PLAYER.low = lw;
  DB('low+trench');
  if (lw) {
    const lim = Math.max(0.3, lw.hw - 0.35);
    if (lw.d > lim && lw.d > 0.01) {
      const k = lim / lw.d;
      nx = lw.px + (nx - lw.px) * k;
      nz = lw.pz + (nz - lw.pz) * k;
    }
  }
  DB('clamp');
  PLAYER.x = nx;
  PLAYER.z = nz;
  const dk = deckAt(nx, nz, PLAYER.y);
  PLAYER.onDeck = dk > -1e8 && dk > heightAt(nx, nz) + 0.5;
  const sf = surfAt(nx, nz);
  const gy = PLAYER.interior
    ? PLAYER.interior.floor + 0.02
    : lw
      ? lw.y
      : Math.max(paintedGround(nx, nz, heightAt(nx, nz), PLAYER.y) + 0.17, dk, sf - heightAt(nx, nz) < 1.6 ? sf + 0.07 : -1e9); // v0.73: the visible path over a hollow; v1.4.81: the drawn paving (paintedGround, 04_world.js)
  updatePlayerPart2(gp, dt, gy);
}
/** (v1.1.7, code quality) part of updatePlayer: ground surface + acoustic space (used by footsteps and landing) */
function updatePlayerPart2(gp, dt, gy) {
  if ((pressed('Space') || (gp && gp.down(PAD_BUTTON.A)) || INPUT.touch.jump) && PLAYER.onGround) {
    PLAYER.vy = 5.8; // (v1.4.53, Jonay: «me gustaría que salte un 20 % más al menos»: 0.88 → 1.05 m)
    PLAYER.onGround = false;
    INPUT.touch.jump = false;
    AUDIO.jump();
  }
  PLAYER.vy -= 16 * dt;
  PLAYER.y += PLAYER.vy * dt;
  if (PLAYER.y <= gy) {
    PLAYER.y = gy;
    if (!PLAYER.onGround) {
      AUDIO.land(-PLAYER.vy);
      PLAYER.stepD = 0;
    }
    PLAYER.vy = 0;
    PLAYER.onGround = true;
  }
  const prevPhase = playerHuman.phase;
  animHuman(playerHuman, dt, PLAYER.speed, PLAYER.onGround ? 'ground' : 'air');
  // ground surface + acoustic space (used by footsteps and landing)
  PLAYER.surface = PLAYER.interior
    ? 'tile'
    : PLAYER.low
      ? 'hard'
      : !onAnyPaved(PLAYER.x, PLAYER.z, 2.5)
        ? 'soft'
        : isHistoric(PLAYER.x, PLAYER.z)
          ? 'stone'
          : 'hard';
  STEPS.setSpace(PLAYER.interior ? 'room' : PLAYER.low && heightAt(PLAYER.x, PLAYER.z) - PLAYER.y > 3 ? 'tunnel' : '');
  playerHuman.root.position.set(PLAYER.x, PLAYER.y, PLAYER.z);
  playerHuman.root.rotation.y = PLAYER.h;
  // footsteps synced to the real foot contacts of the animation (fallback: by distance walked)
  const moving = PLAYER.onGround && PLAYER.speed > 0.4 && !PLAYER.car;
  const gait = PLAYER.speed > 4.2 ? 'run' : 'walk';
  if (playerHuman.skinned) {
    footContacts(
      playerHuman,
      dt,
      (sd) => {
        AUDIO.footstep(gait === 'run', false, PLAYER.surface, PLAYER.speed > 6 ? 1.25 : PLAYER.speed < 2.5 ? 0.8 : 1);
        if (window.__STEPLOG) window.__STEPLOG.push([performance.now(), sd]);
      },
      moving && PLAYER.down <= 0
    );
  } else if (moving) {
    PLAYER.stepD = (PLAYER.stepD || 0) + PLAYER.speed * dt;
    const stride = gait === 'run' ? 1.15 : 0.75;
    if (PLAYER.stepD >= stride) {
      PLAYER.stepD -= stride;
      AUDIO.footstep(gait === 'run', false, PLAYER.surface);
    }
  }
}
/** (v1.1.7, code quality) part of updatePlayer */
function updatePlayerPart1(gp, dt) {
  let ix = (key('KeyD', 'ArrowRight') ? 1 : 0) - (key('KeyA', 'ArrowLeft') ? 1 : 0),
    iz = (key('KeyW', 'ArrowUp') ? 1 : 0) - (key('KeyS', 'ArrowDown') ? 1 : 0);
  if (gp && (gp.lx || gp.ly)) {
    ix = gp.lx;
    iz = -gp.ly;
  }
  if (INPUT.touch.active) {
    ix = INPUT.touch.x;
    iz = -INPUT.touch.y;
  }
  const il = hyp(ix, iz);
  if (il > 1) {
    ix /= il;
    iz /= il;
  }
  const fx = Math.sin(CAM.yaw),
    fz = Math.cos(CAM.yaw),
    rx = -fz,
    rz = fx;
  const sprint = key('ShiftLeft', 'ShiftRight') || (gp && gp.hold(PAD_BUTTON.LS)) || INPUT.touch.sprint;
  const walk = key('AltLeft', 'KeyC');
  const sp = walk ? 1.6 : sprint ? 7.4 : 4.3;
  const mx = (fx * iz + rx * ix) * sp,
    mz = (fz * iz + rz * ix) * sp;
  const m = hyp(mx, mz);
  PLAYER.speed = lerp(PLAYER.speed, m, clamp(dt * 8, 0, 1));
  if (m > 0.1) {
    const th = Math.atan2(mx, mz);
    PLAYER.h += angDiff(PLAYER.h, th) * clamp(dt * 10, 0, 1);
  }
  const vdx = Math.sin(PLAYER.h) * PLAYER.speed,
    vdz = Math.cos(PLAYER.h) * PLAYER.speed;
  return { mx, mz, m, vdx, vdz };
}
function knockPlayer(c) {
  if (PLAYER.down > 0) return;
  PLAYER.down = 2.2;
  PLAYER.health -= clamp(c.speed * 2.2, 8, 60);
  AUDIO.crash(8);
  CAM.shake = 0.6;
  if (PLAYER.health <= 0) GAME.wasted();
}

function updateCamera(dt) {
  let { tx, ty, tz, dist, cp, sp } = updateCameraPart1(dt);
  const { ox, oz } = updateCameraPart2(cp, tx, tz, dist, ty, sp, dt);
  camera.lookAt(ox, ty + (PLAYER.car ? 0.2 : 0), oz);
  if (Math.abs(camera.fov - CAM.fov) > 0.05) {
    camera.fov = CAM.fov;
    camera.updateProjectionMatrix();
    bgCamera.fov = CAM.fov;
    bgCamera.updateProjectionMatrix();
  }
  bgCamera.position.copy(camera.position);
  bgCamera.quaternion.copy(camera.quaternion);
}
/** (v1.1.7, code quality) part of updateCamera: collision with buildings */
function updateCameraPart2(cp, tx, tz, dist, ty, sp, dt) {
  let bx = -Math.sin(CAM.yaw) * cp,
    bz = -Math.cos(CAM.yaw) * cp;
  // (v1.4.81, Jonay: «al apuntar se desplaza demasiado la cámara y el personaje al lado izquierdo, lo quiero más centrado
  // pero que no tape la mira»: 0,75 m to the side at 1,9 m → 0,5 m at 2,3 m)
  const shoulder = PLAYER.car ? 0 : WEAPON.aiming ? 0.5 : 0.45;
  const rx = -Math.cos(CAM.yaw),
    rz = Math.sin(CAM.yaw);
  const ox = tx + rx * shoulder,
    oz = tz + rz * shoulder;
  let cx = ox + bx * dist,
    cy = ty + sp * dist,
    cz = oz + bz * dist;
  // collision with buildings
  const t = COL.raycast(tx, tz, cx, cz);
  if (t < 1) {
    const k = Math.max(1.4 / dist, t - 0.4 / dist);
    cx = tx + (cx - tx) * k;
    cz = tz + (cz - tz) * k;
    cy = ty + (cy - ty) * Math.max(k, 0.4) + (1 - k) * 1.6;
  }
  const low = PLAYER.car ? PLAYER.car.low : PLAYER.low;
  if (low && !PLAYER.interior) {
    // inside a tunnel / cutting: keep the camera within the tube
    const refY = PLAYER.car ? PLAYER.car.y : PLAYER.y;
    for (let k = 1; k > 0.1; k -= 0.12) {
      const qx = tx + (cx - tx) * k,
        qz = tz + (cz - tz) * k;
      const l2 = lowAt(qx, qz, refY);
      if (l2 && l2.d < l2.hw + 0.2) {
        cx = qx;
        cz = qz;
        break;
      }
      if (k - 0.12 <= 0.1) {
        cx = tx + (cx - tx) * 0.15;
        cz = tz + (cz - tz) * 0.15;
      }
    }
    cy = Math.max(cy, low.y + 0.8);
    if (low.covered)
      cy = Math.min(cy, low.y + (low.ceil || 4.6) - 0.35); /* v1.1.4: a little under the roof (it sat on it and showed what is above) */
  } else cy = Math.max(cy, PLAYER.interior ? PLAYER.interior.floor + 0.5 : heightAt(cx, cz) + 0.6);
  if (PLAYER.interior) {
    cy = Math.min(cy, PLAYER.interior.ceil - 0.3);
  } else if (!PLAYER.car) {
    const pc = pasajeCeilAt(tx, tz, PLAYER.y);
    if (pc !== null) cy = Math.min(cy, pc - 0.3);
  } // v0.78.1: under a passage (Teide, Aguere) the camera stays under its roof (it went up into the hollow building: it looked see-through)
  if (PLAYER.onDeck) cy = Math.max(cy, PLAYER.y + 1.2);
  if (PLAYER.car && PLAYER.car.onDeck) cy = Math.max(cy, PLAYER.car.y + 1.0);
  CAM.pos.set(cx, cy, cz);
  if (CAM.shake > 0) {
    CAM.pos.x += (Math.random() - 0.5) * CAM.shake * 0.4;
    CAM.pos.y += (Math.random() - 0.5) * CAM.shake * 0.4;
    CAM.shake = Math.max(0, CAM.shake - dt * 2);
  }
  camera.position.copy(CAM.pos);
  return { ox, oz };
}
/** (v1.1.7, code quality) part of updateCamera */
function updateCameraPart1(dt) {
  const gp = INPUT.gp;
  let mdx = INPUT.mdx,
    mdy = INPUT.mdy;
  INPUT.mdx = INPUT.mdy = 0;
  if (gp) {
    mdx += gp.rx * 900 * dt;
    mdy += gp.ry * 600 * dt;
    if (gp.rx || gp.ry) INPUT.lastMouse = performance.now();
  }
  if (INPUT.touch.look[0] || INPUT.touch.look[1]) {
    mdx += INPUT.touch.look[0];
    mdy += INPUT.touch.look[1];
    INPUT.touch.look = [0, 0];
    INPUT.lastMouse = performance.now();
  }
  const sens = SETTINGS.sens;
  CAM.yaw -= mdx * 0.0023 * sens;
  CAM.pitch = clamp(CAM.pitch + mdy * 0.0018 * sens * (SETTINGS.invertY ? -1 : 1), -0.5, 1.2);
  if (INPUT.wheel) {
    CAM.dist = clamp(CAM.dist + INPUT.wheel * 0.5, 2.2, 14);
    INPUT.wheel = 0;
  }
  let tx, ty, tz, dist;
  if (PLAYER.car) {
    const car = PLAYER.car;
    tx = car.x;
    ty = car.y + 1.25 + Math.max(0, car.T.H - 1.5) * 0.85;
    tz = car.z;
    dist =
      (car.type === 'bus' ? 12 : car.type === 'moto' ? 4.2 : 5.3 + Math.max(0, car.T.L - 4.6) * 0.9) +
      CAM.dist * 0.3 +
      clamp(car.speed * 0.035, 0, 1.6);
    if (performance.now() - INPUT.lastMouse > 1300 && car.speed > 2) {
      const moveYaw = car.fwdV >= -0.5 ? Math.atan2(car.vx, car.vz) : car.h;
      CAM.yaw += angDiff(CAM.yaw, car.speed > 3 ? moveYaw : car.h) * clamp(dt * 2.5, 0, 1);
      CAM.pitch = lerp(CAM.pitch, 0.18, dt * 1.5);
    }
    CAM.fov = lerp(CAM.fov, 62 + clamp(car.speed - 15, 0, 35) * 0.35, dt * 2);
  } else {
    tx = PLAYER.x;
    ty = PLAYER.y + 1.55;
    tz = PLAYER.z;
    dist = WEAPON.aiming ? 2.3 : CAM.dist;
    CAM.fov = lerp(CAM.fov, WEAPON.aiming ? 48 : 60, dt * 6);
  }
  {
    const lw = PLAYER.car ? PLAYER.car.low : PLAYER.low;
    if (lw && lw.covered && !PLAYER.interior) dist = Math.min(dist, lw.cap ? 6.5 : lw.hw < 2 ? 2.4 : 3.6);
  } /* v1.1.4 (Jonay, La Trinidad: «al entrar en el subsuelo la cámara se pone medio loca»): under a roof (tunnel, stairs, car park) the camera comes closer, so it does not go through the walls and the roof */
  const cp = Math.cos(CAM.pitch),
    sp = Math.sin(CAM.pitch);
  return { tx, ty, tz, dist, cp, sp };
}
