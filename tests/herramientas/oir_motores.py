"""v1.4.83: los bucles de motor sintetizados (10f_motor_sintesis.js) en WAV para escucharlos: por familia, el ralentí, medio y
alto, cada uno repetido hasta ~3 s, y una subida de vueltas de ralentí a alto (cambiando de bucle y de velocidad como en el
juego). En tests/shots/motores/<familia>_<n>.wav y <familia>_subida.wav, y cuánto tarda en hacerlos."""
import base64
import json
import os


async def run(pg) -> None:
    os.makedirs('shots/motores', exist_ok=True)
    r = json.loads(await pg.evaluate("""() => { const sr = 44100, ctx = new OfflineAudioContext(1, 1, sr), t0 = performance.now();
      const sets = __dbg.motorSynthSets(ctx), ms = Math.round(performance.now() - t0), out = { ms, files: {} };
      const wav = (f32) => { const n = f32.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
        w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
        for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, f32[i] * 1.6)) * 32767, true);
        let s = ''; const u = new Uint8Array(b); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
      for (const [fam, set] of Object.entries(sets)) {
        set.forEach((q, k) => { const d = q.buf.getChannelData(0), n = Math.ceil(3 * sr / d.length) * d.length, o = new Float32Array(n);
          for (let i = 0; i < n; i++) o[i] = d[i % d.length]; out.files[fam + '_' + k] = wav(o); });
        // a rise of the revs over 4 s: from the idle loop's hz to 2,2× the high one's, two voices crossfaded by hz (as 10e_motor)
        const n = 4 * sr, o = new Float32Array(n), pos = set.map(() => 0);
        for (let i = 0; i < n; i++) { const u = i / n, hz = set[0].hz * Math.pow((set[2].hz * 1.6) / set[0].hz, u);
          let a = 0; while (a < set.length - 2 && hz > set[a + 1].hz) a++; const b2 = Math.min(set.length - 1, a + 1), w = Math.min(1, Math.max(0, (hz - set[a].hz) / (set[b2].hz - set[a].hz)));
          for (const [k, g] of [[a, 1 - w], [b2, w]]) { const d = set[k].buf.getChannelData(0); pos[k] = (pos[k] + hz / set[k].hz) % d.length; o[i] += d[Math.floor(pos[k])] * g; } }
        out.files[fam + '_subida'] = wav(o); }
      return JSON.stringify(out); }"""))
    for name, b64 in r['files'].items():
        open(f'shots/motores/{name}.wav', 'wb').write(base64.b64decode(b64))
    print('MOTORES', r['ms'], 'ms;', len(r['files']), 'wav en tests/shots/motores/')
