"""v1.4.66 (Jonay, 1-dic: sonido de motor con grabaciones reales; «analiza que no descargues más de lo que necesitamos»):
analiza grabaciones de motor para elegir cuáles sirven para bucles por régimen de giro. De cada archivo dice:
  · duración, pico y saturación (% de muestras a tope);
  · la frecuencia de encendido en cada trozo de 0,25 s (autocorrelación de la señal filtrada por debajo de 600 Hz) y su
    margen (la más baja y la más alta: si hay acelerones);
  · los tramos estables de 1 s o más (tono y volumen casi fijos): lo que vale para un bucle, con su frecuencia;
  · cuánto ruido tiene (planitud del espectro entre 1 y 6 kHz: cerca de 1 es ruido —viento, tráfico—, cerca de 0 es tono).
Uso: python tools/sonido/analizar_motores.py <carpeta o archivos> [--json salida.json]"""
from __future__ import annotations

import argparse
import json
import sys
from dataclasses import asdict, dataclass, field
from pathlib import Path

import numpy as np
import soundfile as sf

WIN = 0.25  # s, window for the firing frequency
LAG_MIN, LAG_MAX = 1 / 400, 1 / 20  # firing frequency searched between 20 and 400 Hz


@dataclass
class Tramo:
    desde: float
    hasta: float
    hz: float


@dataclass
class Analisis:
    archivo: str
    segundos: float
    pico: float
    saturado_pct: float
    ruido: float
    hz_min: float
    hz_max: float
    tramos: list[Tramo] = field(default_factory=list)


def lowpass(x: np.ndarray, sr: int, fc: float) -> np.ndarray:
    """crude FFT low-pass (enough to find the firing pulses)"""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / sr)
    X[f > fc] = 0
    return np.fft.irfft(X, len(x))


def firing_hz(seg: np.ndarray, sr: int) -> float | None:
    """the firing frequency of a short piece by autocorrelation; None if there is no clear period"""
    seg = seg - seg.mean()
    if not np.any(seg):
        return None
    n = len(seg)
    F = np.fft.rfft(seg, 2 * n)
    ac = np.fft.irfft(F * np.conj(F))[:n]
    ac /= ac[0]
    lo, hi = int(LAG_MIN * sr), min(int(LAG_MAX * sr), n - 1)
    if hi <= lo:
        return None
    k = lo + int(np.argmax(ac[lo:hi]))
    return sr / k if ac[k] > 0.3 else None


def noisiness(x: np.ndarray, sr: int) -> float:
    """spectral flatness between 1 and 6 kHz (0 = tonal, 1 = noise)"""
    X = np.abs(np.fft.rfft(x[: sr * 10] * np.hanning(min(len(x), sr * 10)))) + 1e-12
    f = np.fft.rfftfreq(min(len(x), sr * 10), 1 / sr)
    band = X[(f > 1000) & (f < 6000)]
    return float(np.exp(np.mean(np.log(band))) / np.mean(band)) if len(band) else 0.0


def analizar(path: Path) -> Analisis:
    data, sr = sf.read(str(path), always_2d=True)
    x = data.mean(axis=1)
    peak = float(np.max(np.abs(x)))
    clip = float(np.mean(np.abs(x) > 0.99) * 100)
    # 4 kHz is plenty for 20–400 Hz: decimate after the low-pass
    step = max(1, sr // 4000)
    y = lowpass(x, sr, 600)[::step]
    sry = sr // step
    w = int(WIN * sry)
    hz: list[float | None] = []
    rms: list[float] = []
    for i in range(0, len(y) - w, w):
        seg = y[i : i + w]
        rms.append(float(20 * np.log10(np.sqrt(np.mean(seg**2)) + 1e-9)))
        hz.append(firing_hz(seg, sry))
    # steady runs: pitch within ±5 % and loudness within ±3 dB of the run's start, at least 1 s
    tramos: list[Tramo] = []
    i = 0
    while i < len(hz):
        h0 = hz[i]
        if h0 is None:
            i += 1
            continue
        j = i
        while j + 1 < len(hz) and hz[j + 1] is not None and abs(hz[j + 1] - h0) / h0 < 0.05 and abs(rms[j + 1] - rms[i]) < 3:
            j += 1
        if (j - i + 1) * WIN >= 1.0:
            vals = [v for v in hz[i : j + 1] if v is not None]
            tramos.append(Tramo(round(i * WIN, 2), round((j + 1) * WIN, 2), round(float(np.median(vals)), 1)))
        i = j + 1
    ok = [v for v in hz if v is not None]
    return Analisis(path.name, round(len(x) / sr, 1), round(peak, 2), round(clip, 2), round(noisiness(x, sr), 2),
                    round(min(ok), 1) if ok else 0.0, round(max(ok), 1) if ok else 0.0, tramos)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('rutas', nargs='+')
    ap.add_argument('--json', default='')
    a = ap.parse_args()
    files: list[Path] = []
    for r in a.rutas:
        p = Path(r)
        files += sorted(q for q in p.iterdir() if q.suffix.lower() in ('.ogg', '.wav', '.flac')) if p.is_dir() else [p]
    res = []
    for f in files:
        try:
            r = analizar(f)
        except (RuntimeError, ValueError) as e:
            print(f'{f.name}: no se puede leer ({e})', file=sys.stderr)
            continue
        res.append(r)
        largos = sorted(r.tramos, key=lambda t: t.hasta - t.desde, reverse=True)[:4]
        print(f'{r.archivo}\n   {r.segundos} s · pico {r.pico} · saturado {r.saturado_pct} % · ruido {r.ruido} · '
              f'encendido {r.hz_min}–{r.hz_max} Hz · tramos estables: ' +
              (', '.join(f'{t.desde}–{t.hasta} s a {t.hz} Hz' for t in largos) or 'ninguno'))
    if a.json:
        Path(a.json).write_text(json.dumps([asdict(r) for r in res], ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    main()
