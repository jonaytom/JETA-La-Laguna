"""v1.4.68 (Jonay, 1-dic: sonido de motor con grabaciones reales): saca de las grabaciones elegidas (Sonidos/freesound, ver
fuentes.tsv) los bucles de motor que usa el juego (src/10e_motor.js) y los deja en assets/motor/ con su índice:
  · cada bucle es un tramo estable de la grabación (tono y volumen casi fijos, como los encuentra analizar_motores.py),
    recortado a un número entero de ciclos de encendido y con la cola fundida con el principio, para que suene sin corte;
  · assets/motor/bucles.json: {perfil: [{archivo, hz, rms}, …]} con la frecuencia de encendido medida de cada bucle (el
    juego elige los dos más cercanos a la de su motor y ajusta la velocidad de reproducción).
La lista de qué tramo de qué grabación va a cada perfil está abajo (BUCLES).
Uso: python tools/sonido/hacer_bucles.py [carpeta de grabaciones]"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).parent))
from analizar_motores import firing_hz, lowpass  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'assets' / 'motor'
SR = 32000  # enough for an engine, smaller files
SEG = 1.6  # seconds of each loop
FADE = 0.25  # seconds blended between the tail and the head

# perfil → [(grabación, segundo donde empieza el tramo estable)]: tramos de analizar_motores.py (1-dic), de ralentí a alto
BUCLES: dict[str, list[tuple[str, float]]] = {
    'scooter': [('scooter_vespa_px200_druki_158891', 82.25), ('scooter_vespa_px200_druki_158891', 217.75),
                ('scooter_vespa_px200_druki_158891', 34.75)],
    'moto_v2': [('moto_vtwin_harley_sportster_demodave_502690', 19.25), ('moto_vtwin_harley_sportster_demodave_502690', 121.25)],
    'moto_4c': [('moto_4cil_zx6r_sclolex_211668', 7.75), ('moto_4cil_cb400_alexanderche_362940', 48.5),
                ('moto_4cil_cb400_alexanderche_362940', 29.0)],
    # v1.4.71: the cars (ENG_PROFILES kinds: gas → gasolina, v8, diesel, bigdiesel → camion)
    'gasolina': [('coche_gasolina_renault19_capo_lovretta_141240', 0.5), ('coche_arranque_ralenti_revs_nhumphrey_200973', 4.5),
                 ('coche_gasolina_renault19_capo_lovretta_141240', 60.25)],
    'v8': [('v8_mustang85_lmbubec_119449', 5.5), ('superdeportivo_rev_richwise_478756', 3.25)],
    'diesel': [('diesel_4x4_alex_hears_things_379914', 29.5), ('diesel_4x4_alex_hears_things_379914', 48.5)],
    'camion': [('guagua_bucle_qubodup_54909', 0.5), ('camion_ralenti_bucles_qubodup_187564', 11.25)],
}


def resample(x: np.ndarray, sr: int, to: int) -> np.ndarray:
    """linear resampling (enough for engine sound going down to 32 kHz)"""
    if sr == to:
        return x
    n = int(len(x) * to / sr)
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)


def make_loop(x: np.ndarray, sr: int, t0: float) -> tuple[np.ndarray, float, float]:
    a = int(t0 * sr)
    seg = x[a:a + int((SEG + FADE) * sr)]
    step = max(1, sr // 4000)
    hz = firing_hz(lowpass(seg, sr, 600)[::step], sr // step) or 0.0
    body = int(SEG * sr)
    if hz:  # a whole number of firing cycles: the loop's pitch does not jump at the seam
        per = sr / hz
        body = int(round(round(body / per) * per))
    f = int(FADE * sr)
    loop = seg[:body].copy()
    tail = seg[body:body + f]
    w = np.linspace(0, 1, len(tail))
    loop[:len(tail)] = loop[:len(tail)] * w + tail * (1 - w)  # the head blends in from where the tail would go on
    peak = float(np.max(np.abs(loop))) or 1.0
    loop = loop / peak * 0.9
    rms = float(np.sqrt(np.mean(loop ** 2)))
    return loop.astype(np.float32), hz, rms


def main() -> None:
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / 'Sonidos' / 'freesound'
    OUT.mkdir(parents=True, exist_ok=True)
    index: dict[str, list[dict[str, object]]] = {}
    for perfil, tramos in BUCLES.items():
        index[perfil] = []
        for k, (name, t0) in enumerate(tramos):
            data, sr = sf.read(str(src / (name + '.ogg')), always_2d=True)
            x = resample(data.mean(axis=1), sr, SR)
            loop, hz, rms = make_loop(x, SR, t0)
            fn = f'{perfil}_{k}.ogg'
            sf.write(str(OUT / fn), loop, SR, format='OGG', subtype='VORBIS')
            index[perfil].append({'archivo': fn, 'hz': round(hz, 1), 'rms': round(rms, 3), 'fuente': name})
            print(f'{fn}: {hz:.1f} Hz, {len(loop) / SR:.2f} s, de {name} a los {t0} s')
        index[perfil].sort(key=lambda e: float(e['hz']))
    (OUT / 'bucles.json').write_text(json.dumps(index, ensure_ascii=False, indent=1), encoding='utf-8')
    total = sum(f.stat().st_size for f in OUT.glob('*.ogg'))
    print(f'bucles en {OUT}: {total / 1024:.0f} KB')


if __name__ == '__main__':
    main()
