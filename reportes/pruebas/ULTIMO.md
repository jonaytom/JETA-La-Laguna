# Pruebas 1.4.93 — 2026-12-04 20:27 — 4/4 OK

Listas: version. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 532 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_arranque.py` | **OK** | 3 s |
| 2 | `prueba_motor_grabado.py` | **OK** | 5 s |
| 3 | `prueba_ambiente.py` | **OK** | 486 s |
| 4 | `prueba_danos_coche.py` | **OK** | 0 s |

## Detalle

### 1. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 81, 'peor': 529, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 2. prueba_motor_grabado.py — OK

```
motor {'familias': {'gasolina': [[28.3, 1.41], [76.7, 1.41], [173.3, 1.41]], 'v8': [[60, 1.47], [166.7, 1.39], [373.3, 1.39]], 'diesel': [[26, 1.38], [63.3, 1.39], [130, 1.38]], 'camion': [[30, 1.4], [65, 1.38], [115, 1.41]], 'scooter': [[28.3, 1.41], [75, 1.4], [133.3, 1.4]], 'moto_v2': [[16.7, 1.44], [48.3, 1.41], [96.7, 1.41]], 'tres_cil': [[20, 1.35], [60, 1.4], [140, 1.39]], 'gti': [[30, 1.47], [93.3, 1.41], [216.7, 1.4]], 'l6': [[37.5, 1.44], [130, 1.38], [340, 1.39]], 'v6': [[37.5, 1.44], [120, 1.4], [310, 1.39]], 'v8plano': [[66.7, 1.44], [233.3, 1.41], [566.7, 1.4]], 'v12': [[100, 1.44], [350, 1.41], [850, 1.4]], 'moto_4c': [[43.3, 1.38], [173.3, 1.41], [366.7, 1.4]]}, 'motos': {'fredom50': 'scooter', 'pci125': 'scooter', 'hplus125': 'scooter', 'np750z': 'moto_v2', 'notenes700': 'moto_v2', 'zyp750': 'moto_4c', 'cbd1000': 'moto_4c'}, 'estado': 2, 'voces': '1', 'oye': 'moto_4c', 'oyeCoche': 'diesel', 'rmsCoche': 0.021466758337567497, 'picoCoche': 0.03492036461830139}
BUCLES OK · FAMILIAS OK · CARGADOS EN EL JUEGO OK
NIVEL MOTOR COCHE OK
```

### 3. prueba_ambiente.py — OK

```
{"estado":"running","errores":0,"hora":"10.05"}
```

### 4. prueba_danos_coche.py — OK

```
daños {'sano': 1, 'tocado': 0.8, 'casi': 0.1, 'humo': 10, 'fuego': 10, 'aviso': '¡El motor está ardiendo! Sal del coche', 'explota': True, 'dano': 42}
DAÑOS OK
```
