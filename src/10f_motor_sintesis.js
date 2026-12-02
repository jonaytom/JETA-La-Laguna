// ============ Motores sintetizados por familia (v1.4.83) ============
// Jonay (2-dic: «los ruidos de coche son una birria… haz los sonidos tú mismo para coches y motos, tú eres capaz… haz varios
// según modelos para que se acerquen a la realidad»): the loops that the engine of 10e_motor.js plays and crossfades by the
// revs (two voices, the same machinery as the recordings of 1.4.68–1.4.71) are now made here, one engine at a time, from
// how a real one sounds:
//  · every cylinder fires once per engine cycle (two turns of the crank; once per turn in a two-stroke), each firing a short
//    pressure pulse; the cylinders are not all alike (a little more or less strength and a tiny delay each, always the
//    same for that cylinder): that is the burble of an engine at idle, strong in a V8 or a V-twin;
//  · the firing intervals as in the real engine: even in a 4 in line, uneven in a cross-plane V8 (its two banks alternate
//    unevenly: the American rumble) and in a 45° V-twin (315° and 405°: the «potato potato»);
//  · the pulses go through the exhaust: two resonances (the pipe and the silencer), a low body and a little rasp of noise;
//    the diesels add the knock of their injection, sharp and high;
//  · a soft saturation and the level evened out.
// Each family has 3 loops at idle, mid and high revs (its timbre changes with the revs, as a real one), seamless (a whole
// number of engine cycles, the filters run round twice). Made once, the first time an engine is heard (a few ms). (The
// recordings of Freesound of 1.4.68–1.4.71 are gone.)
const MOTOR_SYN = {
  // cyl: cylinders · stroke: 4 or 2 · fire: firing angles in the cycle (0–1; even if absent) · rpm: the 3 loops ·
  // res: exhaust resonances [Hz, Q, gain] · body: low-pass of the thump · rasp: noise · knock: diesel knock ·
  // irreg: how unalike the cylinders are · bank: alternate the strength of the two banks of a V · pulse: pulse length (ms)
  gasolina: {
    cyl: 4,
    rpm: [850, 2300, 5200],
    res: [
      [115, 2.2, 1],
      [430, 3, 0.45]
    ],
    body: 260,
    rasp: 0.12,
    knock: 0,
    irreg: 0.07,
    pulse: 2.6
  },
  v8: {
    cyl: 8,
    fire: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875],
    bankOrder: [0, 1, 0, 0, 1, 0, 1, 1], // (cross-plane: L R L L R L R R)
    bank: 0.32,
    rpm: [900, 2500, 5600],
    res: [
      [78, 1.8, 1],
      [240, 2.5, 0.6]
    ],
    body: 200,
    rasp: 0.08,
    knock: 0,
    irreg: 0.12,
    pulse: 3.2
  },
  diesel: {
    cyl: 4,
    rpm: [780, 1900, 3900],
    res: [
      [95, 2, 1],
      [310, 2.6, 0.5]
    ],
    body: 220,
    rasp: 0.1,
    knock: 0.55,
    irreg: 0.1,
    pulse: 1.6
  },
  camion: {
    cyl: 6,
    rpm: [600, 1300, 2300],
    res: [
      [58, 1.6, 1],
      [170, 2.2, 0.6]
    ],
    body: 150,
    rasp: 0.12,
    knock: 0.45,
    irreg: 0.1,
    pulse: 2.2
  },
  scooter: {
    cyl: 1,
    stroke: 2,
    rpm: [1700, 4500, 8000],
    res: [
      [330, 3, 1],
      [1150, 4, 0.55]
    ],
    body: 700,
    rasp: 0.45,
    knock: 0,
    irreg: 0.18,
    pulse: 1.2
  },
  moto_v2: {
    cyl: 2,
    fire: [0, 0.5625],
    rpm: [1000, 2900, 5800],
    res: [
      [92, 2, 1],
      [330, 2.8, 0.5]
    ],
    body: 240,
    rasp: 0.14,
    knock: 0,
    irreg: 0.2,
    pulse: 3.0
  },
  // v1.4.83 (Jonay: «haz más versiones para que cubran más variantes de coches, porque hay muchos… ¿y algún deportivo?»):
  // a 3-cylinder (the small cars: its odd thrum), a hot hatch 4 with turbo, a smooth straight 6, a V6, a flat-plane V8
  // (the high wail of an Italian one, its banks even) and a V12
  tres_cil: {
    cyl: 3,
    rpm: [800, 2400, 5600],
    res: [
      [105, 2, 1],
      [380, 2.6, 0.5]
    ],
    body: 240,
    rasp: 0.14,
    knock: 0,
    irreg: 0.1,
    pulse: 2.6
  },
  gti: {
    cyl: 4,
    rpm: [900, 2800, 6500],
    res: [
      [130, 2.4, 1],
      [520, 3.2, 0.6]
    ],
    body: 300,
    rasp: 0.2,
    knock: 0,
    irreg: 0.06,
    pulse: 2.0
  },
  l6: {
    cyl: 6,
    rpm: [750, 2600, 6800],
    res: [
      [110, 2.6, 1],
      [360, 3, 0.55]
    ],
    body: 260,
    rasp: 0.1,
    knock: 0,
    irreg: 0.04,
    pulse: 2.2
  },
  v6: {
    cyl: 6,
    bankOrder: [0, 1, 0, 1, 0, 1],
    bank: 0.12,
    rpm: [750, 2400, 6200],
    res: [
      [100, 2.2, 1],
      [320, 2.8, 0.5]
    ],
    body: 240,
    rasp: 0.1,
    knock: 0,
    irreg: 0.08,
    pulse: 2.4
  },
  v8plano: {
    cyl: 8,
    bankOrder: [0, 1, 0, 1, 0, 1, 0, 1],
    bank: 0.08,
    rpm: [1000, 3500, 8500],
    res: [
      [150, 2.6, 1],
      [600, 3.4, 0.6]
    ],
    body: 380,
    rasp: 0.22,
    knock: 0,
    irreg: 0.05,
    pulse: 1.6
  },
  v12: {
    cyl: 12,
    bankOrder: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    bank: 0.05,
    rpm: [1000, 3500, 8500],
    res: [
      [160, 2.8, 1],
      [700, 3.5, 0.6]
    ],
    body: 420,
    rasp: 0.18,
    knock: 0,
    irreg: 0.03,
    pulse: 1.4
  },
  moto_4c: {
    cyl: 4,
    rpm: [1300, 5200, 11000],
    res: [
      [190, 2.6, 1],
      [720, 3.5, 0.5]
    ],
    body: 520,
    rasp: 0.22,
    knock: 0,
    irreg: 0.06,
    pulse: 1.4
  }
};
/** a seeded random (each engine always the same) */
function synRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** a biquad band-pass / low-pass run over x (twice round, so the loop has no seam); returns a new array */
function synBiquad(x, type, f, q, sr) {
  const w = (2 * Math.PI * f) / sr,
    al = Math.sin(w) / (2 * q),
    cw = Math.cos(w);
  let b0, b1, b2;
  if (type === 'bp') {
    b0 = al;
    b1 = 0;
    b2 = -al;
  } else {
    b0 = (1 - cw) / 2;
    b1 = 1 - cw;
    b2 = (1 - cw) / 2;
  }
  const a0 = 1 + al,
    a1 = -2 * cw,
    a2 = 1 - al;
  const y = new Float32Array(x.length);
  let x1 = 0,
    x2 = 0,
    y1 = 0,
    y2 = 0;
  for (let pass = 0; pass < 2; pass++)
    for (let i = 0; i < x.length; i++) {
      const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
      x2 = x1;
      x1 = x[i];
      y2 = y1;
      y1 = v;
      y[i] = v;
    }
  return y;
}
/** one loop of the engine e at rpm: { data: Float32Array, hz: its firing frequency } */
function synLoop(e, rpm, sr, seed) {
  const R = synRand(seed);
  const turns = e.stroke === 2 ? 1 : 2, // turns of the crank per cycle
    cyc = (60 / rpm) * turns, // seconds per engine cycle
    nCyc = Math.max(2, Math.round(1.4 / cyc)),
    len = Math.round(nCyc * cyc * sr),
    fire = e.fire || Array.from({ length: e.cyl }, (_, k) => k / e.cyl);
  // each cylinder: its strength, a tiny delay and how much its pulse varies from cycle to cycle (fixed, seeded)
  const cyl = fire.map((_, k) => ({
    a: 1 + (R() - 0.5) * 2 * e.irreg + (e.bankOrder ? (e.bankOrder[k] ? -1 : 1) * e.bank * 0.5 : 0),
    dt: (R() - 0.5) * 0.04 * (cyc / fire.length),
    v: R()
  }));
  const ex = new Float32Array(len),
    kn = new Float32Array(len),
    pw = Math.max(2, Math.round((e.pulse / 1000) * sr * Math.sqrt(1200 / Math.min(rpm, 6000))));
  for (let c = 0; c < nCyc; c++)
    for (let k = 0; k < fire.length; k++) {
      const C = cyl[k],
        t0 = (c + fire[k]) * cyc + C.dt,
        i0 = Math.round(t0 * sr),
        a = C.a * (1 + (R() - 0.5) * 0.06); // (a little difference cycle to cycle too)
      // the pressure pulse: a fast rise and an exponential fall, wrapped round the loop
      for (let j = 0; j < pw * 4; j++) {
        const u = j / pw,
          v = a * (u < 0.25 ? u * 4 : Math.exp(-(u - 0.25) * 1.6));
        ex[(((i0 + j) % len) + len) % len] += v;
      }
      if (e.knock) for (let j = 0; j < 90; j++) kn[(((i0 + j) % len) + len) % len] += (R() * 2 - 1) * Math.exp(-j / 18) * a;
    }
  // the exhaust: two resonances, the low body, rasp of noise shaped by the pulses
  let out = new Float32Array(len);
  for (const [f, q, g] of e.res) {
    const b = synBiquad(ex, 'bp', f * Math.pow(rpm / e.rpm[0], 0.12), q, sr);
    for (let i = 0; i < len; i++) out[i] += b[i] * g * 2.2;
  }
  const body = synBiquad(ex, 'lp', e.body, 0.7, sr);
  for (let i = 0; i < len; i++) out[i] += body[i] * 0.6;
  if (e.rasp) {
    const nz = new Float32Array(len);
    for (let i = 0; i < len; i++) nz[i] = (R() * 2 - 1) * Math.min(1, ex[i] * 0.8 + 0.05);
    const r = synBiquad(nz, 'bp', 1800 + (rpm / e.rpm[2]) * 1800, 0.8, sr);
    for (let i = 0; i < len; i++) out[i] += r[i] * e.rasp * 3;
  }
  if (e.knock) {
    const k2 = synBiquad(kn, 'bp', 2600, 1.4, sr);
    for (let i = 0; i < len; i++) out[i] += k2[i] * e.knock * 1.5;
  }
  // soft saturation and the level evened out (rms 0.22)
  let m = 0;
  for (let i = 0; i < len; i++) m = Math.max(m, Math.abs(out[i]));
  let rms = 0;
  for (let i = 0; i < len; i++) {
    out[i] = Math.tanh((out[i] / (m || 1)) * 2.2);
    rms += out[i] * out[i];
  }
  rms = Math.sqrt(rms / len) || 1;
  for (let i = 0; i < len; i++) out[i] *= 0.22 / rms;
  const hz = (rpm / 60) * (fire.length / turns);
  return { data: out, hz };
}
/** every family's three loops as AudioBuffers, in the shape of MOTOR_REC.sets ({ buf, hz } by rising hz) */
function motorSynthSets(ctx) {
  const sr = ctx.sampleRate,
    sets = {};
  let seed = 7;
  for (const [fam, e] of Object.entries(MOTOR_SYN)) {
    const set = [];
    for (const rpm of e.rpm) {
      const L = synLoop(e, rpm, sr, seed++ * 7919);
      const buf = ctx.createBuffer(1, L.data.length, sr);
      buf.copyToChannel(L.data, 0);
      set.push({ buf, hz: L.hz });
    }
    sets[fam] = set;
  }
  return sets;
}
