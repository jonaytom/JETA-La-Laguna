// ============ Coches que se van rompiendo (v1.4.71) ============
// Jonay (23-nov: «los coches también tienen durabilidad, ¿no? Cuando estén a punto de romperse deberían soltar humo y
// correr menos cada vez según el % que les falte por debajo del 50 %, hasta pararse… cuanto más cerca del 0, más humo y
// más oscuro, hasta llegar a pegarse fuego»): below half of its health (car.health, 0–100, lowered by the crashes) a car
// pulls less and tops out lower (carDamageK, used by Car.physics), and smoke comes out of its bonnet, more and darker the
// less health is left; under 10 % the engine catches fire, and a car burning with no health left blows up after a few
// seconds (it hurts you if you are still inside). Only the cars near the camera smoke or burn (60 m). The speedometer
// shows the car's health (11_hud.js) and the engine misfires when it is badly hurt (10e_motor.js)
const DMG = { pool: null, fire: null, i: 0, fi: 0, t: 0, ft: 0, warned: null };
/** 1 with half the health or more, then down to 0 at none: how much power and top speed the car keeps */
function carDamageK(car) {
  const h = car.health;
  return h >= 50 ? 1 : Math.max(0, h) / 50;
}
function dmgPool() {
  const tex = (stops) => {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext('2d'),
      gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    for (const [k, c] of stops) gr.addColorStop(k, c);
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(cv);
  };
  const smoke = tex([
      [0, 'rgba(255,255,255,0.95)'],
      [1, 'rgba(255,255,255,0)']
    ]),
    flame = tex([
      [0, 'rgba(255,240,170,1)'],
      [0.35, 'rgba(255,150,40,0.9)'],
      [1, 'rgba(200,40,0,0)']
    ]);
  const make = (n, map, blending) => {
    const L = [];
    for (let k = 0; k < n; k++) {
      // (one material each: every puff its own grey)
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0, blending }));
      sp.visible = false;
      sp.userData.t = 9;
      sp.userData.life = 1;
      sp.userData.rise = 1;
      scene.add(sp);
      L.push(sp);
    }
    return L;
  };
  DMG.pool = make(60, smoke, THREE.NormalBlending);
  DMG.fire = make(24, flame, THREE.AdditiveBlending);
}
/** a puff over the bonnet of the car: grey from light (half health) to black (none) */
function dmgPuff(car, k) {
  const sp = DMG.pool[DMG.i++ % DMG.pool.length],
    fx = Math.sin(car.h),
    fz = Math.cos(car.h),
    L = car.T.L * 0.3;
  sp.position.set(
    car.x + fx * L + (Math.random() - 0.5) * 0.4,
    (car.y || heightAt(car.x, car.z)) + car.T.H * 0.85,
    car.z + fz * L + (Math.random() - 0.5) * 0.4
  );
  const v = Math.round(200 - 175 * k); // (k: 0 at half health, 1 at none)
  sp.material.color.setRGB(v / 255, v / 255, v / 255);
  sp.userData.t = 0;
  sp.userData.life = 1.4 + k * 1.2;
  sp.userData.rise = 0.8 + k * 0.8;
  sp.userData.op = 0.35 + 0.45 * k;
  sp.visible = true;
}
function dmgFlame(car) {
  const sp = DMG.fire[DMG.fi++ % DMG.fire.length],
    fx = Math.sin(car.h),
    fz = Math.cos(car.h),
    L = car.T.L * 0.32;
  sp.position.set(
    car.x + fx * L + (Math.random() - 0.5) * 0.6,
    (car.y || heightAt(car.x, car.z)) + car.T.H * 0.7,
    car.z + fz * L + (Math.random() - 0.5) * 0.6
  );
  sp.userData.t = 0;
  sp.userData.life = 0.45 + Math.random() * 0.3;
  sp.userData.rise = 1.6;
  sp.userData.op = 0.9;
  sp.visible = true;
}
/** each frame (13_main.js): smoke and fire of the hurt cars near the camera, their particles, and the burning ones */
function carDamageTick(dt) {
  const cam = camera.position;
  let any = false;
  DMG.t += dt;
  DMG.ft += dt;
  const puff = DMG.t > 0.06,
    flame = DMG.ft > 0.04;
  if (puff) DMG.t = 0;
  if (flame) DMG.ft = 0;
  for (let i = 0; i < CARS.length; i++) {
    const c = CARS[i];
    if (c.removed || c.health >= 50 || !c.T) continue;
    const dx = c.x - cam.x,
      dz = c.z - cam.z;
    if (dx * dx + dz * dz > 3600) continue;
    any = true;
    const k = 1 - Math.max(0, c.health) / 50;
    if (puff && Math.random() < 0.25 + 0.75 * k) dmgPuff(c, k);
    if (c.health < 10) {
      if (flame) dmgFlame(c);
      c.burnT = (c.burnT || 0) + dt;
      if (c === PLAYER.car && DMG.warned !== c) {
        DMG.warned = c;
        HUD.toast('¡El motor está ardiendo! Sal del coche', '#ff7043', 4);
      }
      if (c.health <= 0 && c.burnT > 7 && !c.blown) carBlowUp(c);
    } else c.burnT = 0;
  }
  if (!DMG.pool || (!any && !DMG.live)) return;
  DMG.live = false;
  for (const L of [DMG.pool, DMG.fire])
    for (let i = 0; i < L.length; i++) {
      const sp = L[i],
        u = sp.userData;
      if (u.t > u.life) {
        sp.visible = false;
        continue;
      }
      DMG.live = true;
      u.t += dt;
      const k = u.t / u.life;
      sp.position.y += dt * u.rise;
      sp.scale.setScalar(L === DMG.fire ? 0.7 + k * 0.5 : 0.6 + k * 2.4);
      sp.material.opacity = u.op * (1 - k);
    }
}
/** a burnt-out car blows up: a burst of flame and black smoke, a bang, and it hurts whoever is inside or close */
function carBlowUp(c) {
  c.blown = true;
  if (c === PLAYER.car || hyp(PLAYER.x - c.x, PLAYER.z - c.z) < 40) LOGROS.count('reventados'); // v1.4.76 (12n_logros.js)
  for (let k = 0; k < 12; k++) dmgFlame(c);
  for (let k = 0; k < 14; k++) dmgPuff(c, 1);
  if (typeof AUDIO !== 'undefined' && AUDIO.crash) AUDIO.crash(30);
  const d = hyp(PLAYER.x - c.x, PLAYER.z - c.z);
  if (c === PLAYER.car || d < 5) {
    CAM.shake = 1;
    if (typeof playerCrashDamage === 'function') playerCrashDamage(c === PLAYER.car ? 40 : 25);
  }
}
// (v1.4.71, auditor: «make()/tex() alloc-geo»: the smoke and fire sprites, made once while loading instead of with the first
// hurt car, which gave a little hitch right then)
dmgPool();
