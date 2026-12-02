// ============ procedural audio ============
const AUDIO = (() => {
  let ctx = null,
    master,
    eng,
    engG,
    engF,
    eng2,
    skidG,
    sirenG,
    sirenOsc,
    sirenF,
    ambG,
    noiseBuf;
  const A = { vol: 0.8 };
  function init() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return;
    }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return;
    }
    const { lfo } = initPart1();
    lfo.type = 'square';
    const lg = ctx.createGain();
    lg.gain.value = 120; // v1.4.19: two tones closer together (≈ 530 / 770 Hz, before 520 / 880)
    lfo.connect(lg);
    lg.connect(sirenOsc.frequency);
    const sf = ctx.createBiquadFilter();
    sf.type = 'lowpass';
    sf.frequency.value = 1400;
    sirenF = sf; // v1.4.19: duller the further away it is
    sirenG = ctx.createGain();
    sirenG.gain.value = 0;
    sirenOsc.connect(sf);
    sf.connect(sirenG);
    sirenG.connect(master);
    sirenOsc.start();
    lfo.start();
    // city ambience
    const am = ctx.createBufferSource();
    am.buffer = noiseBuf;
    am.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 350;
    ambG = ctx.createGain();
    ambG.gain.value = 0.05;
    am.connect(lp);
    lp.connect(ambG);
    ambG.connect(master);
    am.start();
  }
  /** (v1.1.7, code quality) part of init: engine */
  function initPart1() {
    master = ctx.createGain();
    master.gain.value = A.vol;
    master.connect(ctx.destination);
    setTimeout(() => {
      try {
        STEPS.initSteps(ctx, master);
      } catch (e) {
        console.warn('steps', e);
      }
    }, 0);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    let b = 0;
    for (let i = 0; i < d.length; i++) {
      d[i] = Math.random() * 2 - 1;
    }
    // engine
    engF = ctx.createBiquadFilter();
    engF.type = 'lowpass';
    engF.frequency.value = 600;
    engG = ctx.createGain();
    engG.gain.value = 0;
    eng = ctx.createOscillator();
    eng.type = 'sawtooth';
    eng2 = ctx.createOscillator();
    eng2.type = 'square';
    const g2 = ctx.createGain();
    g2.gain.value = 0.35;
    eng.connect(engF);
    eng2.connect(g2);
    g2.connect(engF);
    engF.connect(engG);
    engG.connect(master);
    eng.start();
    eng2.start();
    // skid
    const sk = ctx.createBufferSource();
    sk.buffer = noiseBuf;
    sk.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1500;
    bp.Q.value = 2;
    skidG = ctx.createGain();
    skidG.gain.value = 0;
    sk.connect(bp);
    bp.connect(skidG);
    skidG.connect(master);
    sk.start();
    // siren
    sirenOsc = ctx.createOscillator();
    sirenOsc.type = 'triangle'; // v1.4.19 (Jonay: «el sonido de los policías es demasiado molesto»): softer than a square wave
    sirenOsc.frequency.value = 650;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.9;
    return { lfo };
  }
  function burst(dur, freq, vol, type = 'lowpass') {
    if (!ctx) return;
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f);
    f.connect(g);
    g.connect(master);
    s.start(t, Math.random());
    s.stop(t + dur + 0.05);
  }
  function tone(freq, dur, vol, type = 'sine', when = 0) {
    if (!ctx) return;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = ctx.createGain();
    const t = ctx.currentTime + when;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
  // ---- horns (v0.63): one per kind of vehicle instead of the same harsh square beep. Saw waves through a soft clipper and a
  // resonant low-pass (the horn's metal bell), a short attack/release and a little vibrato; every car keeps its own slight
  // pitch offset. Hz = the notes of each horn, d = length, f = filter, beeps = short repeated toots (small cars, motos).
  const HORNS = {
    compact: { hz: [523, 659], d: 0.16, f: 2400, beeps: 2, v: 0.06 },
    sedan: { hz: [392, 494], d: 0.38, f: 1900, v: 0.065 },
    taxi: { hz: [415, 523], d: 0.3, f: 2000, beeps: 2, v: 0.065 },
    suv: { hz: [349, 440], d: 0.42, f: 1700, v: 0.07 },
    sport: { hz: [466, 587], d: 0.28, f: 2800, v: 0.065 },
    van: { hz: [311, 392], d: 0.45, f: 1500, v: 0.07 },
    police: { hz: [262, 330], d: 0.5, f: 1400, v: 0.08 },
    bus: { hz: [220, 277], d: 0.6, f: 1200, v: 0.08 },
    truck: { hz: [147, 185, 220], d: 0.85, f: 1000, a: 0.06, v: 0.085 }, // air horn chord
    moto: { hz: [622], d: 0.12, f: 3000, beeps: 2, v: 0.05 }
  };
  let hornShaper = null,
    hornBusy = 0;
  function hornNote(hz, t0, d, cfg, k) {
    const out = ctx.createGain();
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = cfg.f;
    flt.Q.value = 3.5;
    if (!hornShaper) {
      hornShaper = ctx.createWaveShaper();
      const c = new Float32Array(256);
      for (let i = 0; i < 256; i++) {
        const x = i / 127.5 - 1;
        c[i] = Math.tanh(2.2 * x);
      }
      hornShaper.curve = c;
      hornShaper.connect(master);
    }
    const vib = ctx.createOscillator();
    vib.frequency.value = 6;
    const vg = ctx.createGain();
    vg.gain.value = hz * 0.004;
    vib.connect(vg);
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = hz * k;
    vg.connect(o.frequency);
    const a = cfg.a || 0.012,
      g = out.gain;
    g.setValueAtTime(0.0001, t0);
    g.exponentialRampToValueAtTime((cfg.v / cfg.hz.length) * 2, t0 + a);
    g.setValueAtTime((cfg.v / cfg.hz.length) * 2, t0 + d);
    g.exponentialRampToValueAtTime(0.0001, t0 + d + 0.07);
    o.connect(flt);
    flt.connect(out);
    out.connect(hornShaper);
    o.start(t0);
    vib.start(t0);
    o.stop(t0 + d + 0.1);
    vib.stop(t0 + d + 0.1);
  }
  function hornPlay(car) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (t < hornBusy) return;
    if (car && !car.hornK) car.hornK = 0.95 + Math.random() * 0.1;
    const k = car ? car.hornK : 1;
    if (car && car.model && car.model.id === 'guancheGT') {
      // the Canarión's car plays a little tune (folk tune, parody)
      const N = [392, 392, 392, 523, 659, 392, 392, 392, 523, 659];
      const D = [0.11, 0.11, 0.11, 0.22, 0.3, 0.11, 0.11, 0.11, 0.22, 0.3];
      let w = 0;
      N.forEach((hz, i) => {
        hornNote(hz, t + w, D[i] * 0.85, { f: 2600, v: 0.06, hz: [1] }, k);
        w += D[i];
      });
      hornBusy = t + w;
      return;
    }
    const cfg = HORNS[car && car.type] || HORNS.sedan;
    const n = cfg.beeps || 1;
    for (let b = 0; b < n; b++) for (const hz of cfg.hz) hornNote(hz, t + b * (cfg.d + 0.09), cfg.d, cfg, k);
    hornBusy = t + n * (cfg.d + 0.09) - 0.05;
  }
  let birdT = 0;
  // footsteps: pre-rendered samples per surface (see 10c_steps.js); kept the old signature for NPC callers
  function footstep(run, soft, surface, vol = 1) {
    if (!ctx) return;
    STEPS.play(surface || (soft ? 'soft' : 'hard'), run ? 'run' : 'walk', vol * 0.5);
  }
  function jumpSfx() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.5;
    f.frequency.setValueAtTime(500, t);
    f.frequency.exponentialRampToValueAtTime(2200, t + 0.18);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    s.connect(f);
    f.connect(g);
    g.connect(master);
    s.start(t, Math.random());
    s.stop(t + 0.25);
    // little effort grunt
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(115, t + 0.13);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 650;
    bp.Q.value = 4;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    o.connect(bp);
    bp.connect(g2);
    g2.connect(master);
    o.start(t);
    o.stop(t + 0.17);
  }
  function landSfx(v) {
    if (!ctx) return;
    const k = clamp(v / 8, 0.3, 1.2);
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(110, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18 * k, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + 0.18);
    const sf = (typeof PLAYER !== 'undefined' && PLAYER.surface) || 'hard';
    STEPS.play(sf, 'run', 0.9 * k, -0.15);
    setTimeout(() => STEPS.play(sf, 'walk', 0.6 * k, 0.15), 35);
  }
  // v1.4.51 (Jonay: «cuando te llamen al móvil me gustaría que sonara una melodía de las clásicas de tonos, como la de Nokia…
  // algo que no tenga copy pero reconocible»): an original tune in the style of the old monophonic phones (square wave,
  // fast, two bars), played twice; ringtone() starts it, the returned stop() cuts it (when you answer)
  const RING = [
    [76, 1],
    [74, 1],
    [71, 1],
    [74, 1],
    [76, 2],
    [79, 2],
    [78, 1],
    [76, 1],
    [74, 1],
    [71, 1],
    [69, 2],
    [71, 2],
    [74, 1],
    [76, 1],
    [78, 1],
    [76, 1],
    [74, 2],
    [71, 2],
    [69, 1],
    [71, 1],
    [74, 1],
    [69, 1],
    [71, 4]
  ]; // (MIDI note, length in sixteenths)
  // v1.4.83 (Jonay, 2-dic: «el ruido del móvil no me gusta, sugiéreme varios y elegimos»): four tones, chosen in Opciones
  // (SETTINGS.tono): 0 the classic one above; 1 marimba (wooden strikes, an original pentatonic phrase); 2 timple (plucked
  // strings, a folk phrase in the Canarian way); 3 vibration (the buzz of a phone on a table)
  const MARIMBA = [
      [72, 1],
      [76, 1],
      [79, 1],
      [84, 2],
      [81, 1],
      [79, 1],
      [76, 2],
      [79, 1],
      [72, 3]
    ],
    TIMPLE = [
      [67, 1],
      [71, 1],
      [74, 1],
      [79, 2],
      [78, 1],
      [76, 1],
      [74, 2],
      [71, 1],
      [72, 1],
      [74, 3]
    ];
  function toneWith(times, notes, st, voice, pause) {
    const g = ctx.createGain();
    g.gain.value = 0.16;
    g.connect(master);
    const nodes = [];
    let t = ctx.currentTime + 0.05;
    for (let r = 0; r < times; r++) {
      for (const [n, len] of notes) {
        voice(g, t, 440 * Math.pow(2, (n - 69) / 12), len * st, nodes);
        t += len * st;
      }
      t += pause;
    }
    let done = false;
    return () => {
      if (done) return;
      done = true;
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
      for (const o of nodes)
        try {
          o.stop(ctx.currentTime + 0.1);
        } catch (e) {}
    };
  }
  // a wooden bar: a sine and its 4th partial, fast fall
  function marimbaVoice(g, t, f, d, nodes) {
    for (const [k, a] of [
      [1, 1],
      [3.98, 0.25]
    ]) {
      const o = ctx.createOscillator(),
        e = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f * k;
      e.gain.setValueAtTime(0, t);
      e.gain.linearRampToValueAtTime(a, t + 0.004);
      e.gain.exponentialRampToValueAtTime(0.001, t + Math.min(0.6, d * 3) / k);
      o.connect(e);
      e.connect(g);
      o.start(t);
      o.stop(t + 0.7);
      nodes.push(o);
    }
  }
  // a plucked string (two detuned triangles and a bright short attack), as a timple strummed
  function timpleVoice(g, t, f, d, nodes) {
    for (const det of [-3, 3]) {
      const o = ctx.createOscillator(),
        e = ctx.createGain(),
        lp = ctx.createBiquadFilter();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = det;
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(4000, t);
      lp.frequency.exponentialRampToValueAtTime(700, t + 0.25);
      e.gain.setValueAtTime(0, t);
      e.gain.linearRampToValueAtTime(0.5, t + 0.003);
      e.gain.exponentialRampToValueAtTime(0.001, t + Math.max(0.35, d * 2.2));
      o.connect(lp);
      lp.connect(e);
      e.connect(g);
      o.start(t);
      o.stop(t + Math.max(0.4, d * 2.4));
      nodes.push(o);
    }
  }
  function ringtone(times = 2) {
    if (!ctx) return () => {};
    const tono = (typeof SETTINGS !== 'undefined' && SETTINGS.tono) | 0;
    if (tono === 1) return toneWith(times, MARIMBA, 0.13, marimbaVoice, 0.7);
    if (tono === 2) return toneWith(times, TIMPLE, 0.11, timpleVoice, 0.6);
    if (tono === 3)
      return toneWith(
        times * 2,
        [
          [0, 4],
          [0, 4]
        ],
        0.11,
        (g, t, f, d, nodes) => {
          // the buzz: a low square shaken by a slow one, on for 0,4 s
          const o = ctx.createOscillator(),
            e = ctx.createGain(),
            lp = ctx.createBiquadFilter();
          o.type = 'square';
          o.frequency.value = 160 + Math.random() * 10;
          lp.type = 'lowpass';
          lp.frequency.value = 500;
          e.gain.setValueAtTime(0, t);
          e.gain.linearRampToValueAtTime(0.9, t + 0.02);
          e.gain.setValueAtTime(0.9, t + d * 0.9);
          e.gain.linearRampToValueAtTime(0, t + d);
          o.connect(lp);
          lp.connect(e);
          e.connect(g);
          o.start(t);
          o.stop(t + d);
          nodes.push(o);
        },
        0.5
      );
    const g = ctx.createGain(),
      f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 3200; // (the little speaker)
    g.gain.value = 0.11;
    g.connect(f);
    f.connect(master);
    const st = 0.085,
      oscs = [];
    let t = ctx.currentTime + 0.05;
    for (let r = 0; r < times; r++) {
      for (const [n, len] of RING) {
        const o = ctx.createOscillator(),
          e = ctx.createGain(),
          d = len * st;
        o.type = 'square';
        o.frequency.value = 440 * Math.pow(2, (n - 69) / 12);
        e.gain.setValueAtTime(0, t);
        e.gain.linearRampToValueAtTime(1, t + 0.006);
        e.gain.setValueAtTime(1, t + d * 0.82);
        e.gain.linearRampToValueAtTime(0, t + d * 0.92);
        o.connect(e);
        e.connect(g);
        o.start(t);
        o.stop(t + d);
        oscs.push(o);
        t += d;
      }
      t += 0.6; // (a pause between the two rings)
    }
    let done = false;
    return () => {
      if (done) return;
      done = true;
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
      for (const o of oscs)
        try {
          o.stop(ctx.currentTime + 0.1);
        } catch (e) {}
    };
  }
  return {
    init,
    A,
    ringtone,
    footstep,
    jump: jumpSfx,
    land: landSfx,
    get ctx() {
      return ctx;
    },
    get master() {
      return master;
    },
    get noise() {
      return noiseBuf;
    },
    setVol(v) {
      A.vol = v;
      if (master) master.gain.value = v;
    },
    update(dt) {
      if (!ctx) {
        ENGINE.update(dt, PLAYER.car, 0); // v1.4.45: the gearbox (speedometer) also before the sound starts
        return;
      }
      const t = ctx.currentTime;
      const car = PLAYER.car;
      if (car) {
        const v = Math.abs(car.fwdV);
        const gear = Math.min(5, Math.floor(v / 11));
        const rpm = (v - gear * 11) / 11 + (car.ctl.thr > 0 ? 0.25 : 0);
        const base =
          car.type === 'bus' || car.type === 'van' || car.type === 'truck' ? 35 : car.type === 'sport' ? 70 : car.type === 'moto' ? 85 : 50;
        const f = base + rpm * base * 1.4 + gear * 6;
        eng.frequency.setTargetAtTime(f, t, 0.05);
        eng2.frequency.setTargetAtTime(f * 0.5, t, 0.05);
        engF.frequency.setTargetAtTime(400 + car.ctl.thr * 900 + v * 10, t, 0.1);
        engG.gain.setTargetAtTime(0, t, 0.1); // v1.4.45: the engine is now ENGINE (10e_motor.js); this old one stays silent
        ENGINE.update(dt, car, t);
        NEAR_ENGINES.update(dt, t);
        skidG.gain.setTargetAtTime(clamp((car.slip - 4) / 10, 0, 0.25) * (car.speed > 5 ? 1 : 0), t, 0.05);
      } else {
        engG.gain.setTargetAtTime(0, t, 0.1);
        ENGINE.update(dt, null, t);
        NEAR_ENGINES.update(dt, t); // v1.4.45: the cars around also on foot
        skidG.gain.setTargetAtTime(0, t, 0.05);
      }
      let sd = 1e9;
      for (const c of CARS) if (c.siren) sd = Math.min(sd, hyp(c.x - PLAYER.x, c.z - PLAYER.z));
      // v1.4.19 (Jonay: «debería ser más suave y sonar más bajo cuanto más lejos esté la policía»): quieter (0.035 at
      // most, before 0.09) and fading with distance like a real sound (half at 25 m, a tenth at ~90 m, silent past 450 m),
      // and muffled when far
      const sv = sd < 450 ? (0.035 / (1 + Math.pow(sd / 25, 1.5))) * clamp((450 - sd) / 80, 0, 1) : 0;
      sirenG.gain.setTargetAtTime(sv, t, 0.25);
      if (sirenF) sirenF.frequency.setTargetAtTime(sd < 450 ? 500 + 900 / (1 + sd / 60) : 500, t, 0.3);
      ambG.gain.setTargetAtTime(0.035 + CARS.length * 0.0006, t, 0.5);
      // birds, traffic, voices, bells: see 10d_ambience.js
    },
    crash(v) {
      burst(0.35, 900, clamp(v / 20, 0.1, 0.7));
      burst(0.8, 200, clamp(v / 25, 0.1, 0.6));
    },
    thud(d) {
      burst(0.2, 300, clamp(0.4 - d / 100, 0.02, 0.4));
    },
    horn(car) {
      hornPlay(car);
    },
    door() {
      burst(0.12, 250, 0.35);
    },
    step(k) {
      burst(0.05, 700 + Math.random() * 400, 0.04 * clamp(k, 0.3, 1.2), 'bandpass');
    },
    wanted() {
      [660, 880, 660].forEach((f, i) => tone(f, 0.18, 0.06, 'triangle', i * 0.12));
    },
    bell(d) {
      if (d > 250) return;
      const v = 0.12 * (1 - d / 250);
      tone(1400, 0.6, v);
      tone(1400, 0.6, v, 'sine', 0.35);
    },
    pickup() {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, 0.07, 'triangle', i * 0.08));
    },
    fail() {
      [392, 330, 262].forEach((f, i) => tone(f, 0.35, 0.07, 'triangle', i * 0.18));
    },
    mumble(dur = 1.8) {
      if (!ctx) return;
      const t0 = ctx.currentTime;
      let t = 0;
      while (t < dur) {
        const len = 0.12 + Math.random() * 0.3;
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        const f0 = 95 + Math.random() * 45;
        o.frequency.setValueAtTime(f0, t0 + t);
        o.frequency.linearRampToValueAtTime(f0 * (0.8 + Math.random() * 0.4), t0 + t + len);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 350 + Math.random() * 500;
        bp.Q.value = 3;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0 + t);
        g.gain.exponentialRampToValueAtTime(0.12, t0 + t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + len);
        o.connect(bp);
        bp.connect(g);
        g.connect(master);
        o.start(t0 + t);
        o.stop(t0 + t + len + 0.05);
        t += len + Math.random() * 0.15;
      }
    },
    shot() {
      burst(0.16, 3200, 0.55);
      burst(0.45, 160, 0.5);
    },
    clink() {
      tone(2600, 0.18, 0.07, 'triangle');
      tone(3400, 0.12, 0.05, 'triangle', 0.04);
    },
    spray() {
      burst(0.09, 2600, 0.035, 'bandpass');
    }, // v0.76: water rifle
    sizzle() {
      burst(0.6, 4200, 0.09, 'bandpass');
      burst(0.3, 900, 0.05, 'bandpass');
    }, // a fire put out
    splash() {
      burst(0.15, 1400, 0.05, 'bandpass');
    },
    empty() {
      tone(900, 0.04, 0.05, 'square');
    },
    swing() {
      burst(0.12, 1800, 0.05, 'bandpass');
    },
    cash() {
      tone(1318, 0.12, 0.06, 'square');
      tone(1760, 0.3, 0.05, 'square', 0.1);
    }
  };
})();
