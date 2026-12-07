// ============ «JETA FIGHTER»: 2D pixel-art street fight, 90s style. Starts when you punch someone ============
// The 3D view of the place where you are is captured, pixelated and posterized as the stage background; both fighters are
// pixel-art sprites generated from their real clothes. Best of 3 rounds, punches, kicks, block, jump, crouch, chains & specials.
const FIGHT_FW = new THREE.Vector3(); // v1.2.5: the game camera's direction when a fight starts (captureStage), reused
const FIGHT2D = (() => {
  const W = 320,
    H = 180,
    GROUND = 166,
    FPS = 60;
  const SZ = 0.8; // fighters drawn (and hit boxes) at 80%
  let cv,
    cx,
    bg = null,
    running = false,
    st = null,
    raf = 0,
    last = 0,
    acc = 0,
    onEnd = null;
  const keys = new Set(),
    pressedK = new Set();
  let FIGHTS_DONE = 0;
  // ---------------- pixel sprites ----------------
  const SPR = new Map();
  // v1.4.22: the figures of passers-by are now drawn ahead of time (09b_combat.js): keep at most 24 rivals' sets, the
  // oldest go (the player's own, «…true», stay)
  const sprKeep = () => {
    if (SPR.size <= 26) return;
    for (const k of SPR.keys())
      if (!k.endsWith('true')) {
        SPR.delete(k);
        if (SPR.size <= 26) break;
      }
  };
  const PREWARM = new Map(); // v1.2.4: keys being drawn ahead (prewarm)
  const shade = (hex, k) => {
    const c = new THREE.Color(hex);
    c.multiplyScalar(k);
    return '#' + c.getHexString();
  };
  const hexs = (h) => '#' + new THREE.Color(h).getHexString();
  // pose: angles in degrees (0 = hanging down, positive = towards the facing side), torso lean, hip offset
  const POSES = {
    idle0: { tl: 6, sF: 55, eF: -105, sB: 35, eB: -115, hF: 18, kF: -18, hB: -14, kB: -14, dy: 0 },
    idle1: { tl: 7, sF: 52, eF: -100, sB: 32, eB: -110, hF: 18, kF: -22, hB: -14, kB: -18, dy: 1 },
    walk0: { tl: 8, sF: 55, eF: -105, sB: 35, eB: -115, hF: 28, kF: -10, hB: -22, kB: -20, dy: 0 },
    walk1: { tl: 8, sF: 55, eF: -105, sB: 35, eB: -115, hF: 8, kF: -30, hB: -6, kB: -6, dy: -1 },
    walk2: { tl: 8, sF: 55, eF: -105, sB: 35, eB: -115, hF: -18, kF: -20, hB: 26, kB: -10, dy: 0 },
    walk3: { tl: 8, sF: 55, eF: -105, sB: 35, eB: -115, hF: -6, kF: -6, hB: 10, kB: -32, dy: -1 },
    crouch: { tl: 18, sF: 60, eF: -110, sB: 40, eB: -120, hF: 85, kF: -125, hB: 40, kB: -120, dy: 17 },
    jump: { tl: 4, sF: 70, eF: -90, sB: 50, eB: -100, hF: 80, kF: -120, hB: 55, kB: -110, dy: -6 },
    jab0: { tl: 10, sF: 70, eF: -60, sB: 35, eB: -115, hF: 20, kF: -18, hB: -16, kB: -14, dy: 0 },
    jab1: { tl: 14, sF: 92, eF: -2, sB: 30, eB: -115, hF: 22, kF: -18, hB: -18, kB: -14, dy: 0 },
    cross0: { tl: 2, sF: 40, eF: -110, sB: 60, eB: -80, hF: 18, kF: -18, hB: -16, kB: -14, dy: 0 },
    cross1: { tl: 20, sF: 40, eF: -100, sB: 95, eB: 0, hF: 24, kF: -18, hB: -24, kB: -8, dy: 0, twist: 1 },
    kick0: { tl: -2, sF: 50, eF: -100, sB: 30, eB: -110, hF: 70, kF: -95, hB: -6, kB: -6, dy: 0 },
    kick1: { tl: -8, sF: 40, eF: -100, sB: 25, eB: -110, hF: 90, kF: -4, hB: -8, kB: -4, dy: 0 },
    round0: { tl: -12, sF: 50, eF: -90, sB: 20, eB: -110, hF: 100, kF: -100, hB: -10, kB: -6, dy: 0 },
    round1: { tl: -22, sF: 40, eF: -80, sB: 10, eB: -100, hF: 122, kF: -6, hB: -12, kB: -4, dy: 0 },
    cpunch: { tl: 22, sF: 92, eF: -2, sB: 40, eB: -120, hF: 85, kF: -125, hB: 40, kB: -120, dy: 17 },
    sweep: { tl: 30, sF: 30, eF: -60, sB: 70, eB: -40, hF: 88, kF: 0, hB: 45, kB: -130, dy: 26 },
    jkick: { tl: -5, sF: 70, eF: -60, sB: 40, eB: -80, hF: 62, kF: -6, hB: 60, kB: -120, dy: -6 },
    block: { tl: -4, sF: 75, eF: -140, sB: 65, eB: -145, hF: 14, kF: -16, hB: -16, kB: -14, dy: 1 },
    cblock: { tl: 12, sF: 80, eF: -140, sB: 70, eB: -145, hF: 85, kF: -125, hB: 40, kB: -120, dy: 17 },
    hit: { tl: -22, sF: 20, eF: -40, sB: 10, eB: -40, hF: 8, kF: -10, hB: -26, kB: -10, dy: 1, head: -15 },
    gofio0: { tl: 0, sF: 40, eF: -120, sB: 30, eB: -130, hF: 22, kF: -22, hB: -20, kB: -14, dy: 2 },
    gofio1: { tl: 14, sF: 90, eF: 0, sB: 86, eB: 0, hF: 30, kF: -14, hB: -26, kB: -6, dy: 1 },
    teide: { tl: -25, sF: 140, eF: -10, sB: 30, eB: -80, hF: 155, kF: -10, hB: -10, kB: -30, dy: -8 },
    gancho0: { tl: 16, sF: 40, eF: -120, sB: 40, eB: -110, hF: 40, kF: -60, hB: 30, kB: -60, dy: 10 },
    gancho1: { tl: -10, sF: 172, eF: -20, sB: 30, eB: -100, hF: 30, kF: -40, hB: -10, kB: -60, dy: -4 },
    spinA: { tl: -6, sF: 120, eF: -20, sB: 110, eB: -20, hF: 95, kF: -4, hB: 10, kB: -40, dy: -6 },
    spinB: { tl: 6, sF: 100, eF: -30, sB: 120, eB: -30, hF: 20, kF: -60, hB: 95, kB: -4, dy: -6 },
    win: { tl: 0, sF: 172, eF: -10, sB: 20, eB: -30, hF: 10, kF: -6, hB: -12, kB: -6, dy: 0 },
    ko: { tl: -10, sF: 120, eF: 0, sB: 100, eB: -20, hF: 20, kF: -10, hB: -10, kB: -20, dy: 0, lying: true }
  };
  // sprites are drawn at R× the stage resolution (logical units stay the same: 72×88 per sprite, 320×180 stage)
  const R = 2;
  function bodyK(look) {
    /* body width factor from the body type (morph sizes) */
    const b = look.build || {};
    let k =
      1 + 0.32 * (b.fat || 0) + 0.55 * (b.xfat || 0) + 0.85 * (b.sfat || 0) - 0.14 * (b.slim || 0) - 0.24 * (b.sslim || 0) - 0.08 * (b.teen || 0);
    if (look.fat) k = Math.max(k, 1.25);
    if (look.strong) k = Math.max(k, 1.18);
    if (look.thin) k = Math.min(k, 0.8);
    return clamp(k, 0.7, 1.9);
  }
  function drawFigure(look, P, nose) {
    const c = mkCanvas(72 * R, 88 * R),
      x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    x.scale(R, R);
    const sk = hexs(look.skin ?? 0xd9a47c),
      skD = shade(look.skin ?? 0xd9a47c, 0.72),
      skL = shade(look.skin ?? 0xd9a47c, 1.12),
      skDD = shade(look.skin ?? 0xd9a47c, 0.55);
    const topC = look.jacket ?? look.shirt ?? 0x777777;
    const top = hexs(topC),
      topD = shade(topC, 0.7),
      topL = shade(topC, 1.15),
      inner = hexs(look.shirt ?? 0xeeeeee);
    const pa = hexs(look.pants ?? 0x333344),
      paD = shade(look.pants ?? 0x333344, 0.7),
      paL = shade(look.pants ?? 0x333344, 1.2),
      sh = hexs(look.shoes ?? 0x222222),
      shD = shade(look.shoes ?? 0x222222, 0.7);
    const hairC = look.hair ?? 0x222222,
      hair = hexs(hairC),
      hairL = shade(hairC, 1.45),
      hairD = shade(hairC, 0.65),
      sole = hexs(look.sole ?? 0xdddddd);
    const sleeve = look.sleeve || look.jacket !== undefined,
      longP = look.longP !== false;
    const fat = bodyK(look);
    const { belly, hx, hy, neck, seg, line } = drawFigurePart1(fat, P, x);
    const dot = (p, r, col) => {
      x.fillStyle = col;
      x.beginPath();
      x.arc(p[0], p[1], r, 0, 7);
      x.fill();
    };
    const shF = [neck[0] + 2, neck[1] + 3],
      shB = [neck[0] - 2, neck[1] + 3];
    const limbArm = (s, aS, aE, back) => {
      const e = seg(s, aS, 11),
        h = seg(e, aS + aE, 10);
      const aw = 6 * Math.min(fat, 1.3);
      const up = back ? (sleeve ? topD : skD) : sleeve ? top : sk;
      line(s, e, aw, up);
      if (!back) line([s[0] + 0.8, s[1]], [e[0] + 0.8, e[1]], aw * 0.3, sleeve ? topL : skL); /* light on the upper arm */
      if (!sleeve) {
        const m = [(s[0] + e[0]) / 2, (s[1] + e[1]) / 2];
        line(s, m, aw + 0.4, back ? topD : top);
      } /* short sleeve */
      line(e, h, 5 * Math.min(fat, 1.2), back ? skD : sk);
      if (sleeve && !back) dot(e, 0.1, top);
      dot(h, 3.2, back ? skD : sk);
      x.fillStyle = back ? skDD : skD;
      x.fillRect(h[0] - 1.5, h[1] - 0.3, 3, 0.6);
      /* knuckles */ return h;
    };
    const limbLeg = (o, aH, aK, back) => {
      const k = seg(o, aH, 15),
        f = seg(k, aH + aK, 15);
      const lw = 8 * Math.min(fat, 1.35);
      line(o, k, lw, back ? paD : pa);
      line(k, f, 7 * Math.min(fat, 1.2), longP ? (back ? paD : pa) : back ? skD : sk);
      if (!back) {
        line([o[0] + 1.5, o[1]], [k[0] + 1.5, k[1]], 0.6, paL);
        if (longP) line([k[0] + 1.2, k[1]], [f[0] + 1.2, f[1] - 1], 0.6, paL);
      }
      if (!longP) line(o, [(o[0] + k[0]) / 2 + (k[0] - o[0]) * 0.3, (o[1] + k[1]) / 2 + (k[1] - o[1]) * 0.3], lw + 0.3, back ? paD : pa);
      x.fillStyle = back ? shD : sh;
      x.fillRect(f[0] - 3, f[1] - 2.5, 9, 4);
      x.fillStyle = back ? shade(look.sole ?? 0xdddddd, 0.7) : sole;
      x.fillRect(f[0] - 3, f[1] + 1, 9, 1); /* sole */
      if (!back) {
        x.fillStyle = shade(look.shoes ?? 0x222222, 1.4);
        x.fillRect(f[0] + 2, f[1] - 2, 3, 0.6);
      }
      return f;
    };
    // back limbs first
    limbLeg([hx - 2, hy], P.hB, P.kB, true);
    limbArm(shB, P.sB, P.eB, true);
    const { tw } = drawFigurePart2(fat, x, top, neck, hx, hy, belly, topL);
    if (look.jacket !== undefined) {
      x.fillStyle = inner;
      x.beginPath();
      x.moveTo(neck[0] - 1, neck[1] + 2);
      x.lineTo(neck[0] + 3, neck[1] + 2);
      x.lineTo(hx + 2, hy);
      x.lineTo(hx, hy);
      x.closePath();
      x.fill();
      line([neck[0] + 3, neck[1] + 2], [hx + 3, hy], 0.6, topD);
      line([neck[0] - 1, neck[1] + 2], [hx - 0.5, hy - 6], 0.6, topD);
    } /* lapels */ else {
      x.fillStyle = sk;
      x.beginPath();
      x.arc(neck[0] + 1, neck[1] + 2, 2.4, 0, Math.PI);
      x.fill();
    } /* collar */
    x.fillStyle = topD;
    x.beginPath();
    x.moveTo(neck[0] - tw + 1, neck[1] + 2);
    x.lineTo(neck[0] - tw + 4, neck[1] + 2);
    x.lineTo(hx - 4 * fat, hy + 2);
    x.lineTo(hx - 7 * fat, hy + 2);
    x.closePath();
    x.fill();
    line([neck[0] + tw - 2, neck[1] + 4], [hx + 5 * fat, hy - 2], 0.7, topL); /* lit edge */
    line([neck[0] + 1, neck[1] + 9], [hx + 2, hy - 4], 0.5, topD);
    line([neck[0] - 2, neck[1] + 12], [hx - 1, hy - 2], 0.5, topD); /* folds */
    x.fillStyle = pa;
    x.fillRect(hx - 7 * fat, hy - 1, 14 * fat, 5);
    x.fillStyle = '#2a1d14';
    x.fillRect(hx - 7 * fat, hy - 1, 14 * fat, 1.2);
    x.fillStyle = '#d9b44a';
    x.fillRect(hx + 1, hy - 1.2, 1.6, 1.6); /* belt + buckle */
    limbLeg([hx + 2, hy], P.hF, P.kF, false);
    // head
    const hd = seg(neck, 180 + (P.tl || 0) + (P.head || 0), 7);
    const { hc } = drawFigurePart3(hd, x, sk, neck, fat, dot, skD, skL);
    const { capCol } = drawFigurePart4(dot, hc, skDD, x, sk, nose, look, skD);
    if (capCol !== undefined && capCol !== null) {
      x.fillStyle = hexs(capCol);
      x.beginPath();
      x.arc(hc[0], hc[1] - 1, 7, Math.PI, 0);
      x.fill();
      x.fillStyle = shade(capCol, 1.3);
      x.fillRect(hc[0] - 3, hc[1] - 6.5, 4, 0.8);
      if (look.cap) {
        x.fillStyle = shade(capCol, 0.75);
        x.fillRect(hc[0], hc[1] - 3, 10, 2);
      }
    } else if (look.hairStyle) {
      x.fillStyle = hair;
      x.beginPath();
      x.arc(hc[0] - 1, hc[1] - 2.6, 7, Math.PI * 0.95, Math.PI * 2.0);
      x.fill();
      if (/Buzz/.test(look.hairStyle)) {
        x.fillStyle = shade(hairC, 0.9);
        x.beginPath();
        x.arc(hc[0] - 1, hc[1] - 2, 7, Math.PI * 1.1, Math.PI * 1.9);
        x.fill();
      }
      if (/Long|Buns/.test(look.hairStyle)) {
        x.fillStyle = hair;
        x.fillRect(hc[0] - 8, hc[1] - 3, 5, look.female ? 14 : 10);
        x.fillStyle = hairD;
        x.fillRect(hc[0] - 7, hc[1] + 1, 1, look.female ? 9 : 5);
      }
      if (/Buns/.test(look.hairStyle)) dot([hc[0] - 6, hc[1] - 7], 3, hair);
      line([hc[0] - 4, hc[1] - 6], [hc[0] + 2, hc[1] - 8], 0.6, hairL);
      line([hc[0] - 6, hc[1] - 3], [hc[0] - 3, hc[1] - 7], 0.5, hairD); /* strands */
    }
    drawFigurePart5(x, hc, hairD, skDD, look, hair, hairL);
    drawFigurePart6(limbArm, shF, P, x);
    if (P.lying) {
      const r = mkCanvas(88 * R, 88 * R),
        rx = r.getContext('2d');
      rx.imageSmoothingEnabled = false;
      rx.translate(44 * R, 84 * R);
      rx.rotate(-Math.PI / 2);
      rx.drawImage(c, -36 * R, -86 * R);
      return r;
    }
    return c;
  }
  /** (v1.1.7, code quality) part of drawFigure: front arm last (guard in front of the body) */
  function drawFigurePart6(limbArm, shF, P, x) {
    // front arm last (guard in front of the body)
    limbArm(shF, P.sF, P.eF, false);
    // --- pixelate: hard alpha + 1px dark outline (at the higher resolution)
    const CW = 72 * R,
      CH = 88 * R;
    x.setTransform(1, 0, 0, 1, 0, 0);
    const id = x.getImageData(0, 0, CW, CH),
      d = id.data;
    const opa = new Uint8Array(CW * CH);
    for (let i = 0; i < CW * CH; i++) {
      if (d[i * 4 + 3] > 110) {
        d[i * 4 + 3] = 255;
        opa[i] = 1;
      } else d[i * 4 + 3] = 0;
    }
    for (let yy = 0; yy < CH; yy++)
      for (let xx = 0; xx < CW; xx++) {
        const i = yy * CW + xx;
        if (opa[i]) continue;
        if ((xx > 0 && opa[i - 1]) || (xx < CW - 1 && opa[i + 1]) || (yy > 0 && opa[i - CW]) || (yy < CH - 1 && opa[i + CW])) {
          d[i * 4] = 20;
          d[i * 4 + 1] = 14;
          d[i * 4 + 2] = 24;
          d[i * 4 + 3] = 255;
        }
      }
    x.putImageData(id, 0, 0);
  }
  /** (v1.1.7, code quality) part of drawFigure: face details over the hair line */
  function drawFigurePart5(x, hc, hairD, skDD, look, hair, hairL) {
    // face details over the hair line
    x.fillStyle = '#f4f1ea';
    x.fillRect(hc[0] + 2, hc[1] - 2.6, 2.6, 1.6);
    x.fillStyle = '#1a120c';
    x.fillRect(hc[0] + 3.4, hc[1] - 2.6, 1.1, 1.6); /* eye */
    x.fillStyle = hairD;
    x.fillRect(hc[0] + 1.8, hc[1] - 3.6, 3.2, 0.7); /* eyebrow */
    x.fillStyle = skDD;
    x.fillRect(hc[0] + 3, hc[1] + 3.1, 2.4, 0.6); /* mouth */
    if (look.beard) {
      x.fillStyle = hair;
      x.beginPath();
      x.arc(hc[0] + 1, hc[1] + 3, 5, 0, Math.PI);
      x.fill();
      x.fillStyle = skDD;
      x.fillRect(hc[0] + 3, hc[1] + 3.1, 2.4, 0.6);
      x.fillStyle = hairL;
      x.fillRect(hc[0] + 2, hc[1] + 5, 2, 0.6);
    }
    if (look.glasses) {
      x.fillStyle = look.glasses === 'sun' ? '#111' : 'rgba(200,220,230,0.9)';
      x.fillRect(hc[0] + 1.5, hc[1] - 3.2, 5, 2.2);
      x.fillStyle = '#222';
      x.fillRect(hc[0] - 1, hc[1] - 2.6, 3, 0.5);
      if (look.glasses !== 'sun') {
        x.fillStyle = '#1a120c';
        x.fillRect(hc[0] + 3.4, hc[1] - 2.6, 1.1, 1.6);
      }
    }
  }
  /** (v1.1.7, code quality) part of drawFigure: nose (El Chopa's is legendary) */
  function drawFigurePart4(dot, hc, skDD, x, sk, nose, look, skD) {
    dot([hc[0] - 1.2, hc[1] + 0.6], 0.6, skDD); /* ear */
    // nose (El Chopa's is legendary)
    x.fillStyle = sk;
    if (nose) {
      x.beginPath();
      x.moveTo(hc[0] + 5, hc[1] - 2);
      x.lineTo(hc[0] + 11, hc[1] + 3);
      x.lineTo(hc[0] + 5, hc[1] + 3);
      x.fill();
      x.fillStyle = skD;
      x.fillRect(hc[0] + 6, hc[1] + 2.4, 4, 0.6);
    } else {
      x.beginPath();
      x.moveTo(hc[0] + 5.5, hc[1] - 1.5);
      x.lineTo(hc[0] + 7.6, hc[1] + 1.4);
      x.lineTo(hc[0] + 5.5, hc[1] + 1.6);
      x.fill();
      x.fillStyle = skD;
      x.fillRect(hc[0] + 5.5, hc[1] + 1.2, 1.6, 0.5);
    }
    // hair / cap / beanie
    const capCol = look.cap ?? look.beanie;
    return { capCol };
  }
  /** (v1.1.7, code quality) part of drawFigure */
  function drawFigurePart3(hd, x, sk, neck, fat, dot, skD, skL) {
    const hc = [hd[0], hd[1] - 1];
    x.fillStyle = sk;
    x.fillRect(neck[0] - 2 * Math.min(fat, 1.3), neck[1] - 3, 4 * Math.min(fat, 1.3), 5);
    dot(hc, 6.5, sk);
    if (fat > 1.3) dot([hc[0] + 1, hc[1] + 4], 4, sk); /* double chin */
    x.fillStyle = skD;
    x.beginPath();
    x.arc(hc[0], hc[1], 6.5, Math.PI * 0.55, Math.PI * 1.15);
    x.lineTo(hc[0] - 2, hc[1] + 2);
    x.fill(); /* shadow on the back of the head */
    dot([hc[0] + 2.5, hc[1] - 3.5], 1.6, skL); /* forehead light */
    dot([hc[0] - 1.2, hc[1] + 0.6], 1.5, skD);
    return { hc };
  }
  /** (v1.1.7, code quality) part of drawFigure: torso (+ belly for big bodies) */
  function drawFigurePart2(fat, x, top, neck, hx, hy, belly, topL) {
    // torso (+ belly for big bodies)
    const tw = 9 * fat;
    x.fillStyle = top;
    x.beginPath();
    x.moveTo(neck[0] - tw + 1, neck[1] + 2);
    x.lineTo(neck[0] + tw, neck[1] + 2);
    x.lineTo(hx + 7 * fat, hy + 2);
    x.lineTo(hx - 7 * fat, hy + 2);
    x.closePath();
    x.fill();
    if (belly > 0) {
      x.fillStyle = top;
      x.beginPath();
      x.ellipse(hx + 3 + 4 * belly, hy - 7, 6 + 4 * belly, 7 + 2 * belly, 0, 0, 7);
      x.fill();
      x.fillStyle = topL;
      x.beginPath();
      x.ellipse(hx + 5 + 5 * belly, hy - 9, 2 + belly, 3, 0, 0, 7);
      x.fill();
    }
    return { tw };
  }
  /** (v1.1.7, code quality) part of drawFigure */
  function drawFigurePart1(fat, P, x) {
    const belly = Math.max(0, fat - 1.05);
    const hx = 36,
      hy = 50 + (P.dy || 0);
    const rad = (a) => (a * Math.PI) / 180;
    const lean = rad(P.tl || 0);
    const neck = [hx + Math.sin(lean) * 22, hy - Math.cos(lean) * 22];
    const seg = (o, a, L) => [o[0] + Math.sin(rad(a)) * L, o[1] + Math.cos(rad(a)) * L];
    const line = (a, b, w, col) => {
      x.strokeStyle = col;
      x.lineWidth = w;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(a[0], a[1]);
      x.lineTo(b[0], b[1]);
      x.stroke();
    };
    return { belly, hx, hy, neck, seg, line };
  }
  /** v1.2.4 (Jonay: «se quedó congelado un momento» al pillar a un maleante; la sonda: 70 lienzos y 140 ms leyendo píxeles
   * en la primera pelea): the figures of a fighter drawn ahead of time, one pose per quiet moment, so the fight finds
   * them ready. Same key as spritesFor. */
  let warming = false;
  const poseKeys = Object.keys(POSES);
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 40));
  function scheduleWarm() {
    if (warming || running || !PREWARM.size) return;
    warming = true;
    idle(() => {
      warming = false;
      if (running || !PREWARM.size) return;
      const [key, job] = PREWARM.entries().next().value;
      const pose = poseKeys[job.next++];
      job.sprites[pose] = drawFigure(job.look, POSES[pose], job.nose);
      if (job.next === poseKeys.length) {
        SPR.set(key, job.sprites);
        PREWARM.delete(key);
        sprKeep();
      }
      scheduleWarm();
    });
  }
  function warmFigures(look, nose) {
    // (v1.4.90: the tinted Blender sprites, ahead too; their images may still be decoding: tried again a few times)
    if (B2D) {
      const tryTint = (n) => idle(() => !b2dFor(look, nose) && n > 0 && setTimeout(() => tryTint(n - 1), 400));
      tryTint(15);
    }
    const key = JSON.stringify(look) + nose;
    if (SPR.has(key) || PREWARM.has(key)) return;
    if (PREWARM.size >= 8) PREWARM.delete(PREWARM.keys().next().value);
    PREWARM.set(key, { look, nose, sprites: {}, next: 0 });
    scheduleWarm();
  }
  function spritesFor(look, nose) {
    const key = JSON.stringify(look) + nose;
    if (SPR.has(key)) return SPR.get(key);
    const job = PREWARM.get(key);
    const sprites = job?.sprites || {};
    PREWARM.delete(key);
    for (let i = job?.next || 0; i < poseKeys.length; i++) {
      const pose = poseKeys[i];
      sprites[pose] = drawFigure(look, POSES[pose], nose);
    }
    SPR.set(key, sprites);
    sprKeep();
    return sprites;
  }
  // CPU rivals: hit 25% softer and wind up their attacks 1.6x slower (time to see it coming and block)
  const AI_DEAL = 0.75,
    AI_WINDUP = 1.6;
  // ---------------- moves: [startup, active, recovery, dmg, hitstun, level, hitbox [x0,y0,x1,y1] from feet, pose frames]
  const MOVES = {
    jab: { su: 3, ac: 3, re: 7, dmg: 10, hs: 14, lv: 'high', box: [10, -62, 34, -50], p: ['jab0', 'jab1'] },
    cross: { su: 6, ac: 3, re: 12, dmg: 10, hs: 18, lv: 'high', box: [10, -62, 37, -50], p: ['cross0', 'cross1'] },
    kick: { su: 6, ac: 4, re: 13, dmg: 20, hs: 18, lv: 'mid', box: [12, -46, 40, -34], p: ['kick0', 'kick1'] },
    round: { su: 9, ac: 4, re: 16, dmg: 20, hs: 22, lv: 'high', box: [12, -74, 44, -58], p: ['round0', 'round1'] },
    cpunch: { su: 4, ac: 3, re: 8, dmg: 10, hs: 14, lv: 'low', box: [10, -40, 34, -28], p: ['crouch', 'cpunch'], crouch: true },
    sweep: { su: 8, ac: 4, re: 18, dmg: 20, hs: 30, lv: 'low', box: [8, -14, 44, 0], p: ['crouch', 'sweep'], crouch: true, kd: true },
    jkick: { su: 4, ac: 10, re: 2, dmg: 20, hs: 20, lv: 'over', box: [8, -40, 36, -20], p: ['jump', 'jkick'], air: true },
    gofio: { su: 12, ac: 1, re: 24, dmg: 0, hs: 0, lv: 'mid', box: null, p: ['gofio0', 'gofio1'], proj: true },
    // specials (v0.56): 4 6 + P Bola de gofio · 4 6 + K Patada del Teide (spinning, moves forward, 3 kicks)
    // 2 8 + P Gancho del Roque (rising uppercut) · 2 8 + K Salto del Pastor (the old flying kick)
    teide: {
      su: 5,
      ac: 30,
      re: 14,
      dmg: 8,
      hs: 16,
      lv: 'high',
      box: [-8, -74, 38, -50],
      p: ['round0', 'spinA'],
      spin: ['spinA', 'spinB'],
      hits: 3,
      glide: 2.1
    },
    gancho: {
      su: 2,
      ac: 10,
      re: 20,
      dmg: 18,
      hs: 26,
      lv: 'high',
      box: [2, -104, 26, -50],
      p: ['gancho0', 'gancho1'],
      kd: true,
      rise: true,
      vy0: -7.4,
      inv: 8
    },
    pastor: {
      su: 3,
      ac: 12,
      re: 22,
      dmg: 20,
      hs: 26,
      lv: 'high',
      box: [4, -96, 32, -40],
      p: ['kick0', 'teide'],
      kd: true,
      rise: true,
      vy0: -6.4,
      inv: 6
    }
  };
  const SPECIALS = ['gofio', 'teide', 'gancho', 'pastor'];
  const CHAIN = {
    jab: ['jab', 'cross', 'kick', ...SPECIALS],
    cross: ['kick', 'round', ...SPECIALS],
    kick: ['round', ...SPECIALS],
    cpunch: ['cpunch', 'sweep', 'gofio', 'gancho']
  };
  // ---------------- v1.4.90 (Codex, Blender: «Pelea callejera 2D»; Jonay: «ahora sí tenemos mejora… hemos cambiado el
  // concepto»): the fighters are the bodies of the 3D game rendered in Blender: El Chopa (the player), an athletic rival
  // (the other men) and a woman fighter (the women), 54 poses each and the four specials, in atlases of 192×192 cells with
  // the feet at (96, 180), drawn 1:1 on the 640×360 canvas (half a unit of the 320×180 stage per pixel). Each person's
  // colours go on with the mask (red skin, green hair, blue top, yellow bottom, magenta shoes) and the light (160 neutral):
  // RGB = tint · light / 160, once per person before the fight (a few tinted sets kept). Without the data, the drawn ones
  const B2D = DATA.PELEA2D;
  const B2D_IMG = new Map(); // file → decoded Image
  const B2D_TINT = new Map(); // body + colours → { main, sp } tinted canvases
  function b2dImg(f) {
    let im = B2D_IMG.get(f);
    if (!im) {
      im = new Image();
      im.src = 'data:image/png;base64,' + B2D.img[f];
      B2D_IMG.set(f, im);
    }
    return im;
  }
  // (v1.4.89, auditoría: «la pelea empieza a cargar 3 imágenes al abrirse»: all of them, in the background, while it loads)
  if (B2D) for (const f in B2D.img) b2dImg(f);
  const b2dReady = (f) => {
    const im = b2dImg(f);
    return im.complete && im.naturalWidth > 0;
  };
  /** the atlas of this body with these colours (canvas), or null if its images are not decoded yet */
  function b2dTinted(A, cols) {
    // (every one asked for, so they start decoding)
    if (![A.color, A.mascara, A.luz].map(b2dReady).every(Boolean)) return null;
    const ci = b2dImg(A.color),
      w = ci.naturalWidth,
      h = ci.naturalHeight;
    const read = (f) => {
      const c = mkCanvas(w, h),
        x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(b2dImg(f), 0, 0);
      return x.getImageData(0, 0, w, h);
    };
    const out = read(A.color),
      mk = read(A.mascara).data,
      lu = read(A.luz).data,
      px = out.data;
    // the five regions by the mask's colour: r g b → index in cols
    for (let i = 0; i < px.length; i += 4) {
      if (!mk[i + 3]) continue;
      const r = mk[i] > 127,
        g = mk[i + 1] > 127,
        b = mk[i + 2] > 127;
      const k = r && g ? 3 : r && b ? 4 : r ? 0 : g ? 1 : b ? 2 : -1;
      if (k < 0) continue;
      const t = cols[k],
        l = lu[i] / 160;
      px[i] = Math.min(255, ((t >> 16) & 255) * l);
      px[i + 1] = Math.min(255, ((t >> 8) & 255) * l);
      px[i + 2] = Math.min(255, (t & 255) * l);
    }
    const c = mkCanvas(w, h);
    c.getContext('2d').putImageData(out, 0, 0);
    return c;
  }
  /** the Blender sprites of a fighter (its body and its colours), or null (then the drawn ones) */
  function b2dFor(look, nose) {
    if (!B2D) return null;
    const M = B2D.mapa.atlas,
      // (v1.4.94, Codex: a woman fighter's atlas by her hairstyle: long hair, buns or buzzed; atlasFemeninoPorPelo)
      body = look.female ? (B2D.mapa.atlasFemeninoPorPelo || {})[look.hairStyle] || 'luchadora' : nose ? 'chopa' : 'rival';
    const cols = [
      look.skin ?? 0xd9a47c,
      look.hair ?? 0x2a1a10,
      look.jacket ?? look.shirt ?? 0x777777,
      look.pants ?? 0x2b3a55,
      look.shoes ?? 0xe8e8e8
    ].map((c) => new THREE.Color(c).getHex());
    const key = body + cols.join(',');
    let T = B2D_TINT.get(key);
    if (!T) {
      const main = b2dTinted(M[body], cols),
        sp = body === 'chopa' ? b2dTinted(M.especiales, cols) : main;
      if (!main || !sp) return null;
      T = {
        body,
        main,
        sp,
        seq: M[body].secuencias,
        spSeq: body === 'chopa' ? M.especiales.secuencias : M[body].secuencias || M.luchadora.secuencias
      };
      B2D_TINT.set(key, T);
      // (a set is 12 MB of canvas: keep the last four)
      while (B2D_TINT.size > 4) B2D_TINT.delete(B2D_TINT.keys().next().value);
    }
    return T;
  }
  /** the cell (canvas, index) of a fighter's current pose in the Blender sprites */
  function b2dFrame(f, T) {
    const S = T.seq,
      at = (seq, k) => seq[Math.max(0, Math.min(seq.length - 1, k))],
      prog = (t, n) => Math.min(n - 1, Math.floor(t * n));
    if (f.ko) {
      f.koAt ??= f.t;
      return [T.main, at(S.ko, Math.floor((f.t - f.koAt) / 8))];
    }
    f.koAt = null;
    if (st.phase === 'end' && st.winner === f) {
      f.winAt ??= f.t;
      return [T.main, at(S.win, Math.floor((f.t - f.winAt) / 10))];
    }
    f.winAt = null;
    if (f.stun > 0) {
      if (f.block) return [T.main, f.crouch ? at(S.cblock, 1) : at(S.block, 2)];
      const seq = f.hitLv === 'high' ? S.hitHead : S.hitBody;
      return [T.main, at(seq, f.stun > (f.stun0 || 18) / 2 ? 0 : 1)];
    }
    if (f.mv) {
      const M = MOVES[f.mv],
        tot = M.su + M.ac + M.re;
      if (SPECIALS.includes(f.mv)) {
        const sq = T.spSeq[f.mv];
        if (M.spin) {
          // (the Teide kick: the take-off, the five turning views over and over, the landing)
          if (f.mt <= M.su) return [T.sp, sq[0]];
          if (f.mt <= M.su + M.ac) return [T.sp, sq[1 + (Math.floor((f.mt - M.su) / 3) % 5)]];
          return [T.sp, sq[6]];
        }
        return [T.sp, sq[prog(f.mt / tot, sq.length)]];
      }
      const sq = S[f.mv];
      if (!sq) return null;
      // (the frame of the contact, the second, while the hit is active; the run-up before, the recovery after)
      if (f.mt <= M.su) return [T.main, sq[0]];
      if (f.mt <= M.su + M.ac) return [T.main, sq[1]];
      return [T.main, at(sq, 2 + prog((f.mt - M.su - M.ac) / Math.max(1, M.re), sq.length - 2))];
    }
    if (f.y < GROUND) return [T.main, f.vy < 0 ? S.jump[0] : S.jump[1]];
    if (f.crouch) return [T.main, f.block ? at(S.cblock, 1) : at(S.crouch, 2)];
    if (f.block) return [T.main, at(S.block, 2)];
    if (Math.abs(f.vx) > 0.1) {
      // (the walking cycle follows the distance walked, so the foot on the ground stays put; backwards, the other way)
      const k = Math.floor((f.walkD || 0) / 4);
      return [T.main, S.walk[((k % 6) + 6) % 6]];
    }
    return [T.main, S.idle[Math.floor(f.t / 20) % S.idle.length]];
  }
  function mkFighter(o, x, dir) {
    return {
      name: o.name,
      spr: spritesFor(o.look, !!o.nose),
      b2d: b2dFor(o.look, !!o.nose), // (v1.4.90: the Blender sprites)
      look: o.look,
      nose: !!o.nose,
      walkD: 0,
      x,
      y: GROUND,
      vx: 0,
      vy: 0,
      dir,
      hp: 100,
      shown: 100,
      st: 'idle',
      t: 0,
      mv: null,
      mt: 0,
      hitDone: false,
      stun: 0,
      crouch: false,
      block: false,
      wins: 0,
      ai: o.ai,
      buf: [],
      combo: 0,
      ko: false,
      inv: 0,
      chainOk: false,
      deal: (o.deal ?? 1) * (o.ai ? AI_DEAL : 1),
      recv: o.recv ?? 1
    };
  }
  // ---------------- input
  // v0.64: the keys come from Opciones › Controles (Pelea: puñetazo E, patada Espacio, salto ↑/W by default; moving uses the
  // same keys as walking). They are turned into virtual buttons: vL vR vD (directions), vU (jump), vP, vK, vB (block, pad only)
  function vcode(k) {
    const has = (id) => CONTROLS.codes(id).includes(k);
    return has('f_punch')
      ? 'vP'
      : has('f_kick')
        ? 'vK'
        : has('f_jump')
          ? 'vU'
          : has('left')
            ? 'vL'
            : has('right')
              ? 'vR'
              : has('back')
                ? 'vD'
                : k === 'Enter'
                  ? 'vS'
                  : null;
  }
  function onKey(e, down) {
    if (!running) return;
    const v = vcode(e.code);
    if (!v) return;
    e.preventDefault();
    e.stopPropagation();
    if (down) {
      if (!keys.has(v)) pressedK.add(v);
      keys.add(v);
    } else keys.delete(v);
  }
  window.addEventListener('keydown', (e) => onKey(e, true), true);
  window.addEventListener('keyup', (e) => onKey(e, false), true);
  // mouse: left = punch, right = kick (and no context menu while fighting)
  const vk = (k, down) => {
    if (down) {
      if (!keys.has(k)) pressedK.add(k);
      keys.add(k);
    } else keys.delete(k);
  };
  window.addEventListener(
    'mousedown',
    (e) => {
      if (!running) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.button === 0) vk('vP', true);
      if (e.button === 2) vk('vK', true);
    },
    true
  );
  window.addEventListener(
    'mouseup',
    (e) => {
      if (!running) return;
      if (e.button === 0) vk('vP', false);
      if (e.button === 2) vk('vK', false);
    },
    true
  );
  window.addEventListener(
    'contextmenu',
    (e) => {
      if (running) e.preventDefault();
    },
    true
  );
  // gamepad: A kick, X punch, Y jump, stick / d-pad to move
  const GPK = {};
  function pollPad() {
    const gp = connectedPad();
    const b = (i) => !!gp?.buttons[i]?.pressed;
    const ax = gp?.axes[PAD_STICK.LEFT_X] ?? 0,
      ay = gp?.axes[PAD_STICK.LEFT_Y] ?? 0;
    const { A, X, Y, UP, LEFT, RIGHT, DOWN, LB, LT, MENU } = PAD_BUTTON;
    const want = {
      vK: b(A),
      vP: b(X),
      vU: b(Y) || b(UP),
      vL: b(LEFT) || ax < -0.5,
      vR: b(RIGHT) || ax > 0.5,
      vD: b(DOWN) || ay > 0.5,
      vB: b(LB) || b(LT),
      vS: b(MENU)
    };
    for (const k in want) {
      if (want[k] && !GPK[k]) vk(k, true);
      if (!want[k] && GPK[k]) vk(k, false);
      GPK[k] = want[k];
    }
  }
  const held = (...k) => k.some((q) => keys.has(q));
  const hit = (...k) => k.some((q) => pressedK.has(q));
  function playerInput(f, o) {
    // up (↑ / W) jumps after 2 frames (10 just after «down»), so «down, up + punch / kick» still makes the specials
    const l = held('vL'),
      r = held('vR'),
      upDir = held('vU'),
      d = held('vD');
    f.upT = upDir ? (f.upT || 0) + 1 : 0;
    const dn = f.buf.some((q) => q[0] <= 3 && st.frame - q[1] < 14);
    const u = f.upT >= (dn ? 10 : 2) && !hit('vP', 'vK'); // just after «down» it waits a little longer for the special
    const fwd = f.dir > 0 ? r : l,
      back = f.dir > 0 ? l : r;
    // numpad notation relative to facing, for specials: 2 down, 3 down-forward, 6 forward, 4 back
    const n = d ? (fwd ? 3 : back ? 1 : 2) : upDir ? (fwd ? 9 : back ? 7 : 8) : fwd ? 6 : back ? 4 : 5;
    if (!f.buf.length || f.buf[f.buf.length - 1][0] !== n) f.buf.push([n, st.frame]);
    while (f.buf.length && st.frame - f.buf[0][1] > 30) f.buf.shift();
    return { fwd, back, guard: back, up: u, down: d, P: hit('vP'), K: hit('vK'), B: held('vB'), seq: f.buf.map((q) => q[0]).join('') };
  }
  // ---------------- AI
  function aiInput(f, o) {
    const { a, dist, inp } = aiInputPart1(f, o);
    if (a.blockT > 0) {
      a.blockT--;
      inp.back = true;
      inp.down = !!(o.crouch || (o.mv && MOVES[o.mv].lv === 'low'));
      return inp;
    }
    if (a.passive) {
      if (dist > 90) inp.fwd = Math.random() < 0.5;
      return inp;
    }
    if (a.tutAttack) {
      a.tt = (a.tt || 0) + 1;
      if (dist > 46) inp.fwd = true;
      else if (!f.mv && a.tt % 45 === 0) inp.P = true;
      return inp;
    } // tutorial: walks up and throws slow jabs to practise blocking
    if (a.t > 0) {
      Object.assign(inp, a.hold);
      return inp;
    }
    a.t = 11 + Math.random() * (30 - a.lv * 16);
    a.hold = {};
    const r = Math.random();
    if (dist > 120) {
      if (r < 0.65) a.hold.fwd = true;
      else if (r < 0.75 && a.lv > 0.4) {
        inp.seq = '456';
        inp.P = true;
      } else if (r < 0.85) a.hold = { fwd: true, up: true };
    } else if (dist > 46) {
      if (r < 0.5) a.hold.fwd = true;
      else if (r < 0.7) inp.K = true;
      else if (r < 0.8) {
        inp.down = true;
        inp.K = true;
      } else if (r < 0.88) a.hold = { fwd: true, up: true };
      else a.hold.back = true;
    } else {
      if (r < 0.35) inp.P = true;
      else if (r < 0.55) inp.K = true;
      else if (r < 0.65) {
        inp.down = true;
        inp.P = true;
      } else if (r < 0.72 && a.lv > 0.5) {
        const q = Math.random();
        inp.seq = q < 0.4 ? '258' : '456';
        if (q < 0.2) inp.P = true;
        else inp.K = true;
      } else if (r < 0.85) a.hold.back = true;
      else a.blockT = 20;
    }
    Object.assign(inp, a.hold);
    return inp;
  }
  /** (v1.1.7, code quality) part of aiInput */
  function aiInputPart1(f, o) {
    const a = f.ai;
    const dist = Math.abs(o.x - f.x) / SZ;
    /* AI thinks in unscaled sprite distances */ const inp = {
      fwd: false,
      back: false,
      up: false,
      down: false,
      P: false,
      K: false,
      B: false,
      seq: ''
    };
    a.t -= 1;
    const threat = o.mv && o.mt < MOVES[o.mv].su + MOVES[o.mv].ac + 2 && dist < 70;
    if (threat && Math.random() < a.lv * 0.12 + 0.02) a.blockT = 18 + Math.random() * 12;
    if (st.proj.some((p) => p.owner !== f && Math.abs(p.x - f.x) < 90) && Math.random() < a.lv * 0.1) {
      if (Math.random() < 0.5) a.blockT = 25;
      else inp.up = true;
    }
    return { a, dist, inp };
  }
  // ---------------- core
  function startMove(f, m) {
    if (st.ev && f === st.a) st.ev[m] = true;
    f.mv = m;
    f.mt = 0;
    f.wu = 0;
    f.hitDone = false;
    AUDIO.swing && AUDIO.swing();
    const S0 = MOVES[m];
    if (S0.vy0) {
      f.vy = S0.vy0;
      f.y -= 1;
      f.inv = S0.inv || 0;
    }
    if (S0.hits) f.hitsLeft = S0.hits;
    if (m !== 'gofio' && SPECIALS.includes(m)) voice({ teide: '¡Patada del Teide!', gancho: '¡Gancho!', pastor: '¡Salto del pastor!' }[m]);
    if (m === 'jkick' && f.y >= GROUND) f.mv = 'kick';
  }
  function stepFighter(f, o, inp) {
    f.t++;
    f.walkD += f.vx * f.dir; // (v1.4.90: for the walking cycle of the Blender sprites)
    if (f.inv > 0) f.inv--;
    if (f.ko) {
      f.vy += 0.35;
      f.y = Math.min(GROUND, f.y + f.vy);
      f.x += f.vx;
      f.vx *= 0.92;
      return;
    }
    const air = f.y < GROUND;
    if (f.stun > 0) {
      f.stun--;
      f.x += f.vx;
      f.vx *= 0.85;
      if (air) {
        f.vy += 0.32;
        f.y = Math.min(GROUND, f.y + f.vy);
      }
      if (f.stun <= 0) {
        f.st = 'idle';
        f.bstun = false;
      }
      return;
    }
    stepFighterPart1(air, f, o, inp);
    if (f.mv) {
      const M = MOVES[f.mv];
      if (f.ai && f.mt < M.su) {
        f.wu = (f.wu || 0) + 1 / AI_WINDUP;
        if (f.wu >= 1) {
          f.wu -= 1;
          f.mt++;
        }
      } else f.mt++;
      if (M.proj && f.mt === M.su) {
        st.proj.push({ x: f.x + f.dir * 26 * SZ, y: GROUND - 52 * SZ, vx: f.dir * 3.6, owner: f, t: 0 });
        voice('¡Gofio!');
      }
      if (M.hits && f.hitDone && f.hitsLeft > 0 && (f.mt - M.su) % Math.round(M.ac / M.hits) === 0) f.hitDone = false; // spinning kick: a new hit every third of the spin
      if (M.box && !f.hitDone && f.mt > M.su && f.mt <= M.su + M.ac) {
        const bx0 = f.x + f.dir * M.box[0] * SZ,
          bx1 = f.x + f.dir * M.box[2] * SZ;
        const by0 = f.y + M.box[1] * SZ,
          by1 = f.y + M.box[3] * SZ;
        const hx0 = o.x - 11 * SZ,
          hx1 = o.x + 11 * SZ,
          hy0 = o.y - (o.crouch ? 50 : o.ko ? 20 : 74) * SZ,
          hy1 = o.y;
        if (Math.max(bx0, bx1) > hx0 && Math.min(bx0, bx1) < hx1 && by1 > hy0 && by0 < hy1 && !o.ko && o.inv <= 0) {
          f.hitDone = true;
          if (f.hitsLeft) f.hitsLeft--;
          land(f, o, M);
        }
      }
      if (M.rise) {
        f.vy += 0.3;
        f.y += f.vy;
        f.x += f.dir * 0.8;
        if (f.y >= GROUND) {
          f.y = GROUND;
          f.vy = 0;
        }
      }
      if (M.glide && f.mt > M.su && f.mt <= M.su + M.ac) {
        f.x += f.dir * M.glide;
        f.y = GROUND - 6 * SZ * Math.sin((Math.PI * (f.mt - M.su)) / M.ac);
      } else if (M.glide && f.y < GROUND) f.y = Math.min(GROUND, f.y + 2);
      if (f.mt >= M.su + M.ac + M.re || (M.air && !air && f.mt > 3)) {
        f.mv = null;
        f.chainOk = false;
      }
      if (air && !M.rise) {
        f.vy += 0.3;
        f.y = Math.min(GROUND, f.y + f.vy);
        f.x += f.vx;
      }
      return;
    }
    if (air) {
      f.vy += 0.3;
      f.y = Math.min(GROUND, f.y + f.vy);
      f.x += f.vx;
      if (f.y >= GROUND) {
        f.vy = 0;
        f.vx = 0;
      }
      return;
    }
    if (inp.up && !f.crouch) {
      if (st.ev && f === st.a) st.ev.jump = true;
      f.vy = -6.3;
      f.vx = inp.fwd ? f.dir * 2.1 : inp.back ? -f.dir * 2.1 : 0;
      f.y -= 1;
      return;
    }
    if (f.crouch || f.block) {
      f.vx = 0;
      return;
    }
    f.vx = inp.fwd ? f.dir * 1.7 : inp.back ? -f.dir * 1.3 : 0;
    f.x += f.vx;
    if (st.ev && f === st.a) st.ev.walk = (st.ev.walk || 0) + Math.abs(f.vx);
  }
  /** (v1.1.7, code quality) part of stepFighter: facing */
  function stepFighterPart1(air, f, o, inp) {
    // facing
    if (!air && !f.mv) f.dir = o.x > f.x ? 1 : -1;
    f.crouch = !air && inp.down && !(f.mv && !MOVES[f.mv].crouch);
    // Street Fighter style: holding back walks back, and only turns into a guard while the rival is actually attacking
    // (a move in its startup/active frames, or a ball of gofio flying towards you). The block button always guards.
    const threat =
      (o.mv && MOVES[o.mv].box && o.mt <= MOVES[o.mv].su * (o.ai ? AI_WINDUP : 1) + MOVES[o.mv].ac + 3 && Math.abs(o.x - f.x) < 120) ||
      st.proj.some((p) => p.owner === o && Math.sign(f.x - p.x) === Math.sign(p.vx) && Math.abs(p.x - f.x) < 110);
    f.block = !air && !f.mv && (inp.B || ((inp.guard !== undefined ? inp.guard : inp.back) && threat));
    // attacks (with chain cancels on hit)
    const want = inp.P ? 'P' : inp.K ? 'K' : null;
    if (want) {
      let m = null;
      const seq = inp.seq;
      // specials: back, forward (+P gofio / +K Teide); down, up (+P gancho / +K pastor). The buffer keeps ~0.5 s.
      const bf = /[147][5]{0,3}[369]$/.test(seq) || /[147][5]{0,3}[369][5]{0,2}$/.test(seq),
        du = /[123][5]{0,3}[789]$/.test(seq) || /[123][5]{0,3}[789][5]{0,2}$/.test(seq);
      if (bf) m = want === 'P' ? 'gofio' : 'teide';
      else if (du) m = want === 'P' ? 'gancho' : 'pastor';
      else if (air) m = 'jkick';
      else if (f.crouch) m = want === 'P' ? 'cpunch' : 'sweep';
      else if (want === 'P') m = f.mv === 'jab' ? 'cross' : 'jab';
      else m = f.mv === 'kick' || f.mv === 'cross' ? 'round' : 'kick';
      if (m === 'gofio' && st.proj.some((p) => p.owner === f)) m = 'jab';
      if (!f.mv) startMove(f, m);
      else if (f.chainOk && CHAIN[f.mv] && CHAIN[f.mv].includes(m)) {
        f.chainOk = false;
        startMove(f, m);
      }
    }
  }
  function land(f, o, M, proj) {
    const dir = proj ? Math.sign(proj.vx) : f.dir;
    const blocked = o.block && !o.mv && (o.stun <= 0 || o.bstun) && (M.lv === 'low' ? o.crouch : M.lv === 'over' ? !o.crouch : true);
    if (blocked && st.ev && o === st.a) st.ev.blocked = true;
    if (blocked) {
      o.bstun = true;
      o.hp -= proj ? 1 : MOVES.jab === M || MOVES.cross === M || MOVES.cpunch === M ? 1 : 2;
      o.stun = Math.round((M.hs || 16) * 0.5);
      o.vx = dir * 2.2;
      spark(o.x - dir * 8, o.y - 50, '#9fd7ff');
      AUDIO.thud && AUDIO.thud(30);
      f.combo = 0;
      return;
    }
    o.bstun = false;
    o.block = false;
    o.hp -= Math.round((M.dmg || 10) * f.deal * o.recv);
    o.stun = M.hs || 18;
    o.stun0 = o.stun; // (v1.4.90: the reaction of the Blender sprites: to the head or to the body)
    o.hitLv = M.lv;
    o.mv = null;
    o.vx = dir * (M.kd ? 3.2 : 2.0);
    if (M.kd) {
      o.vy = -3.5;
      o.y -= 1;
    }
    f.combo = (o.stunPrev > 0 ? f.combo : 0) + 1;
    if (st.ev && f === st.a && f.combo >= 3) st.ev.combo = true;
    o.stunPrev = o.stun;
    f.chainOk = true;
    st.comboT = 60;
    st.comboBy = f;
    spark(o.x - dir * 6, o.y - (M.lv === 'low' ? 12 : M.lv === 'mid' ? 40 : 58), '#ffe35a');
    AUDIO.thud && AUDIO.thud(4);
    st.shake = 6;
    if (M.kd || f.combo >= 3) cr('ooh', M.kd ? 1 : 0.7);
    if (CR) CR.tick(0.3, 0.6);
    if (f.combo >= 3 && f.combo % 1 === 0) voice(f.combo >= 5 ? 'Combo brutal' : 'Combo');
    if (o.hp <= 0) {
      o.hp = 0;
      o.ko = true;
      o.vy = -4;
      o.vx = dir * 2.5;
      o.y -= 1;
      st.koT = 1;
      st.slow = 50;
      voice('K. O.');
      cr('roar', 0.8);
    }
  }
  function spark(x, y, col) {
    st.fx.push({ x, y, t: 0, col });
  }
  // ---------------- voice (Web Speech, English announcer like the arcades)
  function voice(t) {
    try {
      if (!window.speechSynthesis) return;
      const u = new SpeechSynthesisUtterance(t);
      u.lang = /[¡ñá]/i.test(t) ? 'es-ES' : 'en-US';
      u.rate = 0.85;
      u.pitch = 0.55;
      u.volume = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  // ---------------- rendering
  function txt(s, x, y, size, col, align = 'center', stroke = true) {
    cx.font = `${size}px "Press Start 2P", monospace`;
    cx.textAlign = align;
    cx.textBaseline = 'top';
    if (stroke) {
      cx.fillStyle = '#000';
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1]
      ])
        cx.fillText(s, x + dx, y + dy);
    }
    cx.fillStyle = col;
    cx.fillText(s, x, y);
  }
  function poseOf(f) {
    if (f.ko) return f.y < GROUND - 2 ? 'hit' : 'ko';
    if (st.phase === 'end' && st.winner === f) return 'win';
    if (f.stun > 0) return f.block ? (f.crouch ? 'cblock' : 'block') : 'hit';
    if (f.mv) {
      const M = MOVES[f.mv];
      if (M.spin && f.mt > M.su && f.mt <= M.su + M.ac) return M.spin[Math.floor((f.mt - M.su) / 4) % M.spin.length];
      return M.p[f.mt <= M.su ? 0 : 1];
    }
    if (f.y < GROUND) return 'jump';
    if (f.crouch) return f.block ? 'cblock' : 'crouch';
    if (f.block) return 'block';
    if (Math.abs(f.vx) > 0.1) return 'walk' + (Math.floor(f.t / 7) % 4);
    return 'idle' + (Math.floor(f.t / 28) % 2);
  }
  function draw() {
    drawPart1();
    cx.restore();
    // HUD: life bars, names, round wins
    const bar = (f, x0, right) => {
      const w = 84;
      /* v1.1.3 (Jonay: «enorme la verdad lo de las peleas»): bars, names and KO about a third smaller */ cx.fillStyle = '#000';
      cx.fillRect(x0 - 1, 9, w + 2, 7);
      cx.fillStyle = '#b3261e';
      const sw = (w * f.shown) / 100;
      cx.fillRect(right ? x0 + w - sw : x0, 10, sw, 5);
      cx.fillStyle = '#ffd400';
      const hw = (w * f.hp) / 100;
      cx.fillRect(right ? x0 + w - hw : x0, 10, hw, 5);
      txt(f.name, right ? x0 + w : x0, 19, 6, '#fff', right ? 'right' : 'left');
      for (let i = 0; i < f.wins; i++) {
        cx.fillStyle = '#ffd400';
        cx.fillRect(right ? x0 + w - 6 - i * 8 : x0 + i * 8, 28, 5, 5);
      }
    };
    bar(st.a, 10, false);
    bar(st.b, W - 94, true);
    txt('KO', W / 2, 9, 7, '#ffd400');
    if (st.stake) txt(st.stake + ' EUR', W / 2, 28, 8, '#7fe08a');
    if (st.comboT > 0 && st.comboBy && st.comboBy.combo >= 2) txt(st.comboBy.combo + ' HITS', st.comboBy === st.a ? 60 : W - 60, 52, 10, '#ff8a3d');
    if (st.banner) txt(st.banner, W / 2, 68, st.bannerSize || 16, st.bannerCol || '#fff');
    if (st.phase === 'ready') {
      drawControls();
      return;
    }
    if (st.tip) {
      cx.font = '6px "Press Start 2P", monospace';
      const words = st.tip.split(' ');
      const lines = [''];
      for (const w of words) {
        const t = (lines[lines.length - 1] + ' ' + w).trim();
        if (cx.measureText(t).width > W - 36 && lines[lines.length - 1]) lines.push(w);
        else lines[lines.length - 1] = t;
      }
      const lh = 9,
        bh = lines.length * lh + 8;
      cx.fillStyle = 'rgba(0,0,0,0.65)';
      cx.fillRect(10, H - 10 - bh, W - 20, bh);
      lines.forEach((l, i) => txt(l, W / 2, H - 6 - bh + i * lh, 6, '#fff', 'center', false));
    }
  }
  /** (v1.1.7, code quality) part of draw: fighters */
  function drawPart1() {
    cx.setTransform(R, 0, 0, R, 0, 0);
    cx.imageSmoothingEnabled = false;
    const sx = st.shake > 0 ? (Math.random() - 0.5) * st.shake : 0;
    st.shake = Math.max(0, st.shake - 0.8);
    cx.save();
    cx.translate(Math.round(sx), 0);
    if (bg) cx.drawImage(bg, 0, 0, W, H);
    else {
      cx.fillStyle = '#334';
      cx.fillRect(0, 0, W, H);
    }
    // fighters
    for (const f of [st.a, st.b]) {
      // (if its images were still decoding when the fight began, the Blender sprites come in as soon as they are ready)
      if (!f.b2d && B2D && st.frame % 20 === 0) f.b2d = b2dFor(f.look, f.nose);
      const fr = f.b2d && b2dFrame(f, f.b2d);
      cx.fillStyle = 'rgba(0,0,0,0.35)';
      cx.fillRect(Math.round(f.x - 11), GROUND - 2, 22, 4);
      if (fr) {
        // (v1.4.90: the Blender sprite 1:1 on the 640×360 canvas: a 192 px cell is 96 units, its feet at (96, 180))
        const [img, i] = fr;
        cx.save();
        cx.translate(Math.round(f.x * R) / R, Math.round(f.y * R) / R);
        cx.scale(f.dir < 0 ? -1 : 1, 1);
        if (f.stun > 0 && !f.block && st.frame % 4 < 2) cx.globalAlpha = 0.85;
        cx.drawImage(img, (i % 6) * 192, Math.floor(i / 6) * 192, 192, 192, -48, -90, 96, 96);
        cx.restore();
        continue;
      }
      const s = f.spr[poseOf(f)];
      const w = s.width,
        h = s.height;
      cx.save();
      cx.translate(Math.round(f.x), Math.round(f.y));
      const Mv = f.mv && MOVES[f.mv];
      const sd = Mv && Mv.spin && f.mt > Mv.su && f.mt <= Mv.su + Mv.ac && Math.floor((f.mt - Mv.su) / 4) % 2 ? -f.dir : f.dir;
      /* the spinning kick turns round */ cx.scale((sd < 0 ? -SZ : SZ) / R, SZ / R);
      if (f.stun > 0 && !f.block && st.frame % 4 < 2) cx.globalAlpha = 0.85;
      cx.drawImage(s, -Math.round(w / 2), -h + 2 * R);
      cx.restore();
    }
    // projectiles: balls of gofio (v1.4.90: Codex's effect, 96×48 cells with the pivot at (70, 24): three charges, the ball
    // in flight and the burst)
    const fxImg = B2D && b2dReady('Bola de gofio - efecto.png') ? b2dImg('Bola de gofio - efecto.png') : null;
    if (fxImg) {
      const cell = (k, x, y, d) => {
        cx.save();
        cx.translate(Math.round(x * R) / R, Math.round(y * R) / R);
        cx.scale(d < 0 ? -1 : 1, 1);
        cx.drawImage(fxImg, k * 96, 0, 96, 48, -35, -12, 48, 24);
        cx.restore();
      };
      for (const f of [st.a, st.b])
        // (v1.4.94, Codex: the charge in the hands at the very height and place where the ball then sets off: one ball, a straight line)
        if (f.mv === 'gofio' && f.mt < MOVES.gofio.su)
          cell(Math.min(2, Math.floor((f.mt / MOVES.gofio.su) * 3)), f.x + f.dir * 26 * SZ, f.y - 52 * SZ, f.dir);
      for (const p of st.proj) cell(p.dead ? 4 : 3, p.x, p.y, Math.sign(p.vx) || 1);
    }
    for (const p of fxImg ? [] : st.proj) {
      const r = 6 + Math.sin(p.t * 0.6);
      cx.fillStyle = '#e8d8a8';
      cx.beginPath();
      cx.arc(Math.round(p.x), Math.round(p.y), r, 0, 7);
      cx.fill();
      cx.fillStyle = '#c9b27a';
      cx.fillRect(Math.round(p.x - 3), Math.round(p.y - 1), 3, 3);
      for (let i = 0; i < 4; i++) {
        cx.fillStyle = 'rgba(240,230,200,0.7)';
        cx.fillRect(Math.round(p.x - Math.sign(p.vx) * (8 + i * 5)), Math.round(p.y + Math.sin(p.t + i) * 3), 2, 2);
      }
    }
    // hit sparks
    for (const e of st.fx) {
      const k = e.t;
      cx.fillStyle = e.col;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const r = 3 + k * 1.5;
        cx.fillRect(Math.round(e.x + Math.cos(a) * r), Math.round(e.y + Math.sin(a) * r), 2, 2);
      }
      if (k < 4) {
        cx.fillStyle = '#fff';
        cx.fillRect(Math.round(e.x - 2), Math.round(e.y - 2), 4, 4);
      }
    }
  }
  // first fights: a plain controls card, waits until you press Space (or tap) to start
  function drawControls() {
    const touch = document.body.classList.contains('touchmode');
    const bw = 170,
      bh = 78,
      bx = (W - bw) / 2,
      by = 56; /* v1.1.3: a smaller card (it covered the whole screen) */
    cx.fillStyle = 'rgba(0,0,0,0.78)';
    cx.fillRect(bx, by, bw, bh);
    cx.fillStyle = '#ffd400';
    cx.fillRect(bx, by, bw, 2);
    cx.fillRect(bx, by + bh - 2, bw, 2);
    txt('CONTROLES', W / 2, by + 6, 7, '#ffd400');
    const pad = controlMedium() === 'pad';
    const rows = pad
      ? [
          ['PUÑO', 'X', '#ffd400'],
          ['PATADA', 'A', '#ff5252'],
          ['SALTO', 'Y / ↑', '#5ec8ff'],
          ['CUBRIRSE', 'LB / LT / atrás', '#9fd7ff']
        ]
      : touch
        ? [
            ['PUÑO', 'P', '#ffd400'],
            ['PATADA', 'K', '#ff5252'],
            ['SALTO', '▲', '#5ec8ff'],
            ['CUBRIRSE', 'atrás', '#9fd7ff']
          ]
        : [
            ['PUÑO', CONTROLS.keyName('f_punch') + ' · clic izq.', '#ffd400'],
            ['PATADA', CONTROLS.keyName('f_kick') + ' · clic dcho.', '#ff5252'],
            ['SALTO', CONTROLS.keyName('f_jump'), '#5ec8ff'],
            ['CUBRIRSE', 'atrás', '#9fd7ff']
          ];
    rows.forEach(([a, b, c], i) => {
      const y = by + 19 + i * 10;
      txt(a, bx + 10, y, 5, c, 'left');
      txt(b, bx + bw - 10, y, 5, '#fff', 'right');
    });
    txt(touch ? 'Más en Opciones' : 'Más en Opciones › Controles', W / 2, by + 59, 4, '#bbb');
    if (st.frame % 50 < 34)
      txt(
        pad
          ? 'PULSA X PARA EMPEZAR'
          : touch
            ? 'TOCA LA PANTALLA PARA EMPEZAR'
            : 'PULSA ' + CONTROLS.keyName('f_punch').toUpperCase() + ' PARA EMPEZAR',
        W / 2,
        by + 67,
        5,
        '#7fe08a'
      );
  }
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (running && st && st.phase === 'ready' && e.pointerType === 'touch') {
        st.readyTap = true;
        e.preventDefault();
      }
    },
    true
  );
  // ---------------- loop
  function tick() {
    const { live, ia, ib } = tickPart1();
    if (st.slow > 0) {
      st.slow--;
      if (st.slow % 3) {
        pressedK.clear();
        return;
      }
    }
    tickPart2(live, ia, ib);
    if (st.phase === 'end') {
      st.pt++;
      if (st.pt === 1) {
        st.banner = st.winner === st.a ? '¡VICTORIA!' : 'DERROTA';
        st.bannerCol = st.winner === st.a ? '#7fe08a' : '#ff5252';
        st.bannerSize = 20;
      }
      if (st.pt === 120) finishFight();
    }
    pressedK.clear();
  }
  /** (v1.1.7, code quality) part of tick: push apart, stage bounds */
  function tickPart2(live, ia, ib) {
    if (live || st.phase === 'ko') {
      stepFighter(st.a, st.b, ia);
      stepFighter(st.b, st.a, ib);
    }
    if (CR) CR.tick(1 / 60, st.phase === 'ko' ? 0.8 : 0.12); // the onlookers calm down between blows
    if (st.tut && st.phase !== 'ready') st.tut.check(st);
    // push apart, stage bounds
    const dx = st.b.x - st.a.x;
    if (Math.abs(dx) < 24 * SZ && Math.abs(st.a.y - st.b.y) < 40) {
      const p = ((24 * SZ - Math.abs(dx)) / 2) * Math.sign(dx || 1);
      st.a.x -= p;
      st.b.x += p;
    }
    for (const f of [st.a, st.b]) f.x = clamp(f.x, 18, W - 18);
    // projectiles
    for (const p of st.proj) {
      p.x += p.vx;
      p.t++;
      const o = p.owner === st.a ? st.b : st.a;
      if (!o.ko && Math.abs(p.x - o.x) < 13 * SZ && p.y > o.y - (o.crouch ? 44 : 74) * SZ && o.inv <= 0) {
        p.dead = true;
        land(p.owner, o, { dmg: 15, hs: 22, lv: 'mid' }, p);
      }
      if (p.x < -10 || p.x > W + 10) p.dead = true;
    }
    st.proj = st.proj.filter((p) => !p.dead);
    // round end
    if (st.phase === 'fight' && (st.a.ko || st.b.ko)) {
      st.phase = 'ko';
      st.pt = 0;
      const w = st.a.ko ? st.b : st.a;
      w.wins++;
      st.winner = w;
      st.banner = 'K.O.';
      st.bannerCol = '#ff5252';
      st.bannerSize = 24;
    }
    if (st.phase === 'ko') {
      st.pt++;
      if (st.pt === 70) {
        st.banner = (st.winner === st.a ? st.a.name : st.b.name) + ' GANA';
        st.bannerSize = 14;
        st.bannerCol = '#ffd400';
        voice(st.winner === st.a ? (st.a.hp >= 100 ? 'Perfect!' : 'You win') : 'You lose');
      }
      if (st.pt === 170) {
        if (st.a.wins >= 2 || st.b.wins >= 2 || st.single) {
          st.phase = 'end';
          st.pt = 0;
        } else {
          st.round++;
          resetRound();
        }
      }
    }
  }
  /** (v1.1.7, code quality) part of tick */
  function tickPart1() {
    st.frame++;
    pollPad();
    if (st.fx.length) {
      for (const e of st.fx) e.t++;
      st.fx = st.fx.filter((e) => e.t < 10);
    }
    if (st.comboT > 0) st.comboT--;
    for (const f of [st.a, st.b]) f.shown += (f.hp - f.shown) * (f.shown > f.hp ? 0.06 : 1);
    if (st.phase === 'ready') {
      st.pt++;
      if (st.pt === 1) {
        st.banner = '';
        voice('Round one');
      }
      if (st.pt > 20 && (hit('vP', 'vK', 'vU', 'vS') || st.readyTap)) {
        st.readyTap = false;
        st.phase = 'intro';
        st.pt = 79;
      }
    }
    if (st.phase === 'intro') {
      st.pt++;
      if (st.pt === 1) {
        st.banner = 'ROUND ' + st.round;
        st.bannerCol = '#fff';
        voice('Round ' + ['one', 'two', 'three'][st.round - 1]);
      }
      if (st.pt === 80) {
        st.banner = 'FIGHT!';
        st.bannerCol = '#ff5252';
        voice('Fight!');
      }
      if (st.pt === 120) {
        st.banner = '';
        st.phase = 'fight';
      }
    }
    const live = st.phase === 'fight';
    const ia = live ? playerInput(st.a, st.b) : {};
    const ib = live ? aiInput(st.b, st.a) : {};
    return { live, ia, ib };
  }
  function pressedFrame() {}
  function resetRound() {
    for (const [f, x, d] of [
      [st.a, 62, 1],
      [st.b, W - 62, -1]
    ])
      Object.assign(f, { x, y: GROUND, vx: 0, vy: 0, dir: d, hp: 100, shown: 100, mv: null, stun: 0, ko: false, combo: 0, buf: [] });
    st.proj = [];
    st.phase = 'intro';
    st.pt = 0;
    st.bannerSize = 16;
  }
  let PZ = { on: false, off() {} }; // v0.89: P = pause (made in start(): MINI is defined after this file)
  const frameDue = makeFrameGate();
  function loop(now) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    if (!frameDue(now)) return;
    if (PZ.on && st && !st.trans) {
      last = now;
      draw();
      cx.setTransform(R, 0, 0, R, 0, 0);
      MINI.pauseOverlay(cx, W, H, false);
      return;
    }
    const dt = clamp((now - last) / 1000, 0, 0.1);
    last = now;
    if (st.trans) {
      st.trans.t += dt;
      drawTransition();
      return;
    }
    acc += dt;
    let n = 0;
    while (acc >= 1 / FPS && n < 4) {
      tick();
      acc -= 1 / FPS;
      n++;
    }
    draw();
  }
  // ---------------- transitions (mosaic in/out)
  function drawTransition() {
    const T = st.trans;
    const k = clamp(T.t / T.dur, 0, 1);
    cx.setTransform(R, 0, 0, R, 0, 0);
    if (T.kind === 'in') {
      // 3D frame → mosaic → stage
      const tmp = T.tmp;
      const blocks = Math.max(2, Math.round(lerp(1, 48, Math.min(1, k * 1.4))));
      const sw = Math.max(8, Math.round((W / blocks) * 2)),
        sh = Math.max(5, Math.round((sw * H) / W));
      tmp.width = sw;
      tmp.height = sh;
      const tx = tmp.getContext('2d');
      tx.imageSmoothingEnabled = true;
      tx.drawImage(T.from, 0, 0, sw, sh);
      cx.imageSmoothingEnabled = false;
      cx.globalAlpha = 1;
      cx.drawImage(tmp, 0, 0, W, H);
      if (k > 0.55) {
        cx.globalAlpha = (k - 0.55) / 0.45;
        draw();
        cx.globalAlpha = 1;
      }
      cv.style.opacity = Math.min(1, k * 3);
    } else {
      cv.style.opacity = 1 - k; // fade the pixel scene out over the 3D world
    }
    if (k >= 1) {
      const done = T.done;
      st.trans = null;
      if (done) done();
    }
  }
  // capture the place where the fight happens, from the side, and turn it into a posterized pixel backdrop
  function captureStage(ax, az, bx, bz, hide) {
    const mx = (ax + bx) / 2,
      mz = (az + bz) / 2;
    const dx = bx - ax,
      dz = bz - az,
      L = hyp(dx, dz) || 1;
    const nx = -dz / L,
      nz = dx / L;
    let best = null;
    // v1.2.4 (the probe: 690 ms and 860 geometries uploaded in the first fight): of the two sides, the one whose view
    // looks the way the game camera looks (what it sees is already on the GPU), unless it has a wall much closer
    const fw = FIGHT_FW;
    camera.getWorldDirection(fw);
    const fl = hyp(fw.x, fw.z) || 1;
    for (const s of [1, -1]) {
      const px = mx + nx * s * 10,
        pz = mz + nz * s * 10;
      const look = (-nx * s * fw.x - nz * s * fw.z) / fl; // capture direction (towards the middle) · camera forward
      const free = COL.raycast(mx, mz, px, pz),
        score = free + 0.25 * look;
      if (!best || score > best.sc)
        best = {
          sc: score,
          f: free,
          px: mx + nx * s * 10 * Math.max(0.35, Math.min(1, free) - 0.05),
          pz: mz + nz * s * 10 * Math.max(0.35, Math.min(1, free) - 0.05)
        };
    }
    const gy = heightAt(mx, mz);
    const cam = camera.clone();
    cam.fov = 62;
    cam.aspect = W / H;
    cam.position.set(best.px, gy + 1.7, best.pz);
    cam.lookAt(mx, gy + 1.5, mz);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    hide = hide.slice();
    if (typeof ACTORS !== 'undefined')
      for (const [o, A] of ACTORS) {
        if (A.r !== 170 || !o.visible) continue;
        const e = o.matrixWorld.elements;
        if (hyp(e[12] - mx, e[14] - mz) < 30) hide.push(o);
      } // v1.1.3 (Jonay: «se veía el que estaba peleando conmigo a la vez que peleaba con él»): every person near the fight out of the backdrop
    const vis = hide.map((o) => o && o.visible);
    hide.forEach((o) => {
      if (o) o.visible = false;
    });
    // drawn on the main canvas with the game camera and the same shaders as normal play (a render target needed its own
    // shader variants: ~1 s freeze on the first fight and +34 programs), then the middle 16:9 strip is copied
    const prev = {
      p: camera.position.clone(),
      q: camera.quaternion.clone(),
      fov: camera.fov,
      far: camera.far,
      bp: bgCamera.position.clone(),
      bq: bgCamera.quaternion.clone()
    };
    camera.position.copy(cam.position);
    camera.quaternion.copy(cam.quaternion);
    camera.fov = 62;
    camera.far = Math.min(prev.far, 160); // v1.2.4: only the near city in the backdrop (what lies beyond was sent to the GPU all at once: a freeze)
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    bgCamera.position.copy(cam.position);
    bgCamera.quaternion.copy(cam.quaternion);
    render();
    const src = renderer.domElement,
      sw = src.width,
      sh = src.height,
      ch = Math.min(sh, (sw * H) / W),
      cw = (ch * W) / H;
    const c0 = mkCanvas(W * 2, H * 2),
      x0 = c0.getContext('2d');
    x0.drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, W * 2, H * 2);
    camera.position.copy(prev.p);
    camera.quaternion.copy(prev.q);
    camera.fov = prev.fov;
    camera.far = prev.far;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    bgCamera.position.copy(prev.bp);
    bgCamera.quaternion.copy(prev.bq);
    hide.forEach((o, i) => {
      if (o) o.visible = vis[i];
    });
    const px = x0.getImageData(0, 0, W * 2, H * 2).data;
    // flip and posterize with ordered dithering at the full 2× resolution → finer pixel art
    const BW = W * 2,
      BH = H * 2;
    const c = mkCanvas(BW, BH),
      x = c.getContext('2d');
    const id = x.createImageData(BW, BH);
    const D = id.data;
    const bay = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = 0; y < BH; y++)
      for (let xx = 0; xx < BW; xx++) {
        const i = (y * BW + xx) * 4; /* canvas rows are top-down (the render target was bottom-up) */
        const th = (bay[(y & 3) * 4 + (xx & 3)] / 16 - 0.5) * 26;
        const q = (v) => clamp(Math.round((v + th) / 32) * 32, 0, 255);
        const o = (y * BW + xx) * 4;
        D[o] = q(px[i]);
        D[o + 1] = q(px[i + 1]);
        D[o + 2] = q(px[i + 2]);
        D[o + 3] = 255;
      }
    x.putImageData(id, 0, 0);
    x.scale(2, 2);
    // darken a little so the fighters pop, and draw the floor line
    x.fillStyle = 'rgba(10,10,30,0.18)';
    x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(0,0,0,0.25)';
    x.fillRect(0, GROUND + 2, W, H - GROUND - 2);
    return c;
  }
  function grab3D() {
    render();
    const c = mkCanvas(W, H);
    c.getContext('2d').drawImage(renderer.domElement, 0, 0, W, H);
    return c;
  }
  // ---------------- public
  let CR = null; // v0.90: the ring of onlookers (MINI.crowd, made in start: MINI comes later in the bundle)
  const cr = (n, k) => {
    if (CR) CR.ev(n, k);
  };
  function start(opt) {
    if (!PZ.made) {
      PZ = MINI.pauser(() => running);
      PZ.made = true;
    }
    PZ.off();
    if (running) return;
    running = true;
    onEnd = opt.onEnd || null;
    if (!cv) {
      cv = $('fight2d');
      cv.width = W * R;
      cv.height = H * R;
      cx = cv.getContext('2d');
      cx.imageSmoothingEnabled = false;
    }
    const from = grab3D();
    bg = captureStage(opt.ax, opt.az, opt.bx, opt.bz, opt.hide || []);
    let nf = 0;
    try {
      nf = +localStorage.getItem('gtall_fights') || 0;
      localStorage.setItem('gtall_fights', nf + 1);
    } catch (e) {
      nf = FIGHTS_DONE;
    }
    FIGHTS_DONE++;
    st = {
      a: mkFighter(opt.a, 62, 1),
      b: mkFighter(opt.b, W - 62, -1),
      round: 1,
      phase: nf < 3 || opt.showControls ? 'ready' : 'intro',
      pt: 0,
      frame: 0,
      proj: [],
      fx: [],
      stake: opt.stake || 0,
      tut: opt.tutorial || null,
      single: opt.single !== false,
      ev: {},
      comboT: 0,
      shake: 0,
      slow: 0,
      banner: ''
    };
    st.trans = { kind: 'in', t: 0, dur: 0.9, from, tmp: mkCanvas(8, 8), done: null };
    keys.clear();
    pressedK.clear();
    document.exitPointerLock?.();
    GAME.state = 'fight2d';
    document.body.classList.add('fighting');
    cv.style.display = 'block';
    cv.style.opacity = 0;
    $('fightPad').style.display = document.body.classList.contains('touchmode') ? 'block' : 'none';
    AUDIO.thud && AUDIO.thud(1);
    if (CR) CR.stop();
    CR = MINI.crowd('calle');
    last = performance.now();
    acc = 0;
    raf = requestAnimationFrame(loop);
  }
  function finishFight() {
    if (CR) {
      CR.stop();
      CR = null;
    }
    const won = st.winner === st.a;
    const res = { won, hpA: st.a.hp, hpB: st.b.hp, rounds: [st.a.wins, st.b.wins] };
    st.trans = {
      kind: 'out',
      t: 0,
      dur: 0.7,
      done: () => {
        running = false;
        cancelAnimationFrame(raf);
        cv.style.display = 'none';
        $('fightPad').style.display = 'none';
        document.body.classList.remove('fighting');
        MINI.clearWorldInput();
        GAME.state = 'play';
        scheduleWarm();
        GAME.lock();
        // v1.4.76: badges (12n_logros.js)
        if (res.won) {
          LOGROS.count('peleas');
          if (res.hpA >= 100) LOGROS.count('limpias');
        }
        if (onEnd) onEnd(res);
      }
    };
  }
  // touch pad for phones
  function setupPad() {
    const pad = $('fightPad');
    if (!pad) return;
    const map = { fpL: 'vL', fpR: 'vR', fpU: 'vU', fpD: 'vD', fpP: 'vP', fpK: 'vK', fpB: 'vB' };
    for (const id in map) {
      const b = $(id);
      if (!b) continue;
      const k = map[id];
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!keys.has(k)) pressedK.add(k);
        keys.add(k);
        b.classList.add('on');
      });
      const up = (e) => {
        keys.delete(k);
        b.classList.remove('on');
      };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('pointerleave', up);
    }
  }
  function abort() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    if (CR) {
      CR.stop();
      CR = null;
    }
    if (cv) cv.style.display = 'none';
    const fp = $('fightPad');
    if (fp) fp.style.display = 'none';
    document.body.classList.remove('fighting');
    if (GAME.state === 'fight2d') GAME.state = 'play';
    scheduleWarm();
  } // tests only
  return {
    start,
    setupPad,
    _abort: abort,
    get running() {
      return running;
    },
    _st: () => st,
    POSES,
    spritesFor,
    warmFigures,
    figure: drawFigure,
    bodyK
  }; // figure/bodyK: also used by the basketball game (09f)
})();
// ---- hooking it to the 3D world: punching a pedestrian starts a (short, one round) fight
// women (unless big) take double damage and hit half as hard — and hitting them is always a crime;
// big women hit 10% harder and take half damage; strong men take 10% less and hit twice as hard
function startStreetFight(p) {
  if (FIGHT2D.running || PLAYER.car) return false;
  const lk = { ...(p.H.look || {}) };
  const fem = !!lk.female;
  const big = lk.fat || (lk.build && ((lk.build.fat || 0) > 0.7 || lk.build.xfat || lk.build.sfat));
  if (p.kind === undefined)
    p.kind = fem ? (big || Math.random() < 0.22 ? 'gorda' : 'mujer') : p.canarion ? 'canarion' : big || Math.random() < 0.2 ? 'fuerte' : 'hombre';
  const K = {
    mujer: { deal: 0.5, recv: 2, name: 'VECINA' },
    gorda: { deal: 1.1, recv: 0.5, name: 'DOÑA' },
    fuerte: { deal: 2, recv: 0.9, name: 'CACHAS' },
    hombre: { deal: 1, recv: 1, name: 'VECINO' },
    canarion: { deal: 1, recv: 1, name: 'CANARIÓN' }
  }[p.kind];
  if (p.kind === 'gorda') lk.fat = true;
  if (p.kind === 'fuerte') lk.strong = true;
  const mal = p.maleante ? MALEANTES.fightFor(p) : null;
  if (mal) lk.strong = true; // v0.70: a wanted thug (09h_maleantes.js)
  const crowd = PEDS.filter((q) => q !== p && q.down <= 0 && hyp(q.x - PLAYER.x, q.z - PLAYER.z) < 25).length;
  const pl = playerHuman.look || {};
  FIGHT2D.start({
    a: { name: charText('EL CHOPA'), look: { ...pl }, nose: true },
    b: mal
      ? { name: mal.name, look: lk, deal: mal.deal, recv: mal.recv, ai: { lv: mal.lv, t: 0, blockT: 0 } }
      : { name: K.name, look: lk, deal: K.deal, recv: K.recv, ai: { lv: rnd(0.25, 0.55), t: 0, blockT: 0 } },
    ax: PLAYER.x,
    az: PLAYER.z,
    bx: p.x,
    bz: p.z,
    hide: [playerHuman.root, p.H.root, WEAPON.mesh],
    onEnd: (r) => {
      if (mal) {
        MALEANTES.result(p, r.won);
        if (r.won) {
          p.down = 8;
          p.fight = 0;
          p.fought = true;
        } else {
          PLAYER.health = Math.max(1, PLAYER.health - 15);
          PLAYER.down = 2;
        }
        FIGHT.cd = 1.5;
        return;
      } // no crime: he is wanted
      if (r.won) {
        const cash = Math.random() < 0.05 ? 100 : Math.round(rnd(5, 25));
        PLAYER.money += cash;
        AUDIO.cash();
        HUD.toast(`¡Pelea ganada! +${eur(cash)}`, cash >= 100 ? '#ffd400' : '#7fe08a', 3);
        p.down = 6;
        p.fight = 0;
        p.paid = true;
        SUB.show('<b>' + (p.canarion ? 'Canarión' : fem ? 'Vecina' : 'Vecino') + ':</b> ' + pick(p.canarion ? LINES.canCry : LINES.pay), 3);
      } else {
        PLAYER.health = Math.max(1, PLAYER.health - 10);
        HUD.toast('Te han dado una paliza… -10 de salud', '#ffb3b3', 3);
        p.flee = 6;
        p.fleeFrom = [PLAYER.x, PLAYER.z];
        PLAYER.down = 2;
        SUB.show('<b>' + (fem ? 'Vecina' : 'Peatón') + ':</b> ' + pick(LINES.win), 3);
      }
      p.fought = true;
      FIGHT.cd = 1.5;
      if (fem) {
        WANTED.fine = 100;
        WANTED.crime(2, 'Agresión a una mujer');
      } else if (crowd >= 5 && Math.random() < 0.6) {
        WANTED.fine = WANTED.fine || 100;
        WANTED.crime(1, 'Pelea callejera (te han visto)');
      }
    }
  });
  return true;
}
