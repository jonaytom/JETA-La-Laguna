# Pruebas 1.4.89 — 2026-12-03 16:43 — 5/5 OK

Listas: c90t. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 538 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_fondos_cruce.py` | **OK** | 0 s |
| 2 | `herramientas/sonda_cortes_en.py -795 208 20` | **OK** | 0 s |
| 3 | `herramientas/foto_sitios.py -795 208 360 -770 230 300` | **OK** | 408 s |
| 4 | `prueba_coromoto.py` | **OK** | 0 s |
| 5 | `prueba_conduccion_tuneles_puentes.py` | **OK** | 99 s |

## Detalle

### 1. herramientas/sonda_fondos_cruce.py — OK

```
FONDOS CRUCE {"capados": 7, "ej": [[3285, 0, 0], [3287, 17, 0], [4968, 0, 0], [2245, 0, 0], [2418, 47, 0], [1247, 0, 3.3], [4402, 0, 2.7]], "puntos": [[-795, 208, 9.46, 6.396648780433908], [-790, 211, 9.46, 6.126648780433907], [-749, 248, 9.39, 3.4845978814276837], [-780, 220, 9.55, 5.489148780433908]]}
```

### 2. herramientas/sonda_cortes_en.py -795 208 20 — OK

```
CORTE {'i': 309, 'grupo': 8143.001, 'a': [-793, 209], 'b': [-813, 186], 'radio': 7.9, 'largo': 30.2, 'dist': 0.8, 'resto': [6.98, 7.72, 10.65]}
CORTE {'i': 126, 'grupo': 57, 'a': [-793, 209], 'b': [-801, 198], 'radio': 5.1, 'largo': 13.1, 'dist': 1, 'resto': []}
CORTE {'i': 187, 'grupo': 80, 'a': [-715, 296], 'b': [-793, 209], 'radio': 7.9, 'largo': 117.6, 'dist': 1.9, 'resto': []}
CORTE {'i': 127, 'grupo': 57, 'a': [-801, 198], 'b': [-807, 186], 'radio': 5.1, 'largo': 13.4, 'dist': 11.5, 'resto': []}
CORTE {'i': 193, 'grupo': 82, 'a': [-828, 190], 'b': [-721, 310], 'radio': 7.9, 'largo': 160.8, 'dist': 12.8, 'resto': []}
CORTE {'i': 246, 'grupo': 108, 'a': [-764, 225], 'b': [-791, 188], 'radio': 5.1, 'largo': 45.8, 'dist': 15, 'resto': []}
CORTE {'i': 247, 'grupo': 108, 'a': [-791, 188], 'b': [-820, 150], 'radio': 5.1, 'largo': 47.8, 'dist': 20.4, 'resto': []}
CORTE {'i': 128, 'grupo': 57, 'a': [-807, 186], 'b': [-814, 175], 'radio': 5.1, 'largo': 13.1, 'dist': 24.9, 'resto': []}
```

### 3. herramientas/foto_sitios.py -795 208 360 -770 230 300 — OK

```
FOTOS SITIOS OK {"muros":3752,"interiores":1982,"teselas":8881,"ms":851}
```

### 4. prueba_coromoto.py — OK

```
{'bridge': 91, 'crossings': [{'top': 8.364674440510408, 'bottom': 1.8646744405104076, 'gap': 6.5, 'upperSurface': 8.517099607755956, 'lowerSurface': 2.0169504367669884, 'lowerDeck': 1.9846744405103907, 'upperSeesTunnel': False}, {'top': 8.954006905798895, 'bottom': 2.454006905798895, 'gap': 6.5, 'upperSurface': 9.106396611681241, 'lowerSurface': 2.6069887510541014, 'lowerDeck': 2.574006905798882, 'upperSeesTunnel': False}]}
```

### 5. prueba_conduccion_tuneles_puentes.py — OK

```
roads 141
failed 0 of 141 · conocidos 0
CONDUCCION OK
```

Fotos/archivos nuevos en `tests/shots/`: conduccion.json, sitio_-770_230_300.jpg, sitio_-795_208_360.jpg
