# Pruebas 1.4.89 — 2026-12-03 17:38 — 4/4 OK

Listas: c90n. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 457 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_nudo_fondos.py -793 209 14` | **OK** | 0 s |
| 2 | `herramientas/foto_sitios.py -795 208 45 -793 209 220 -749 248 30` | **OK** | 327 s |
| 3 | `prueba_coromoto.py` | **OK** | 0 s |
| 4 | `prueba_conduccion_tuneles_puentes.py` | **OK** | 102 s |

## Detalle

### 1. herramientas/sonda_nudo_fondos.py -793 209 14 — OK

```
NUDO -793.0 209.0
   {"ri": 1247, "nombre": "", "tipo": "motorway_link", "ancho": 7.8, "flags": 1, "dep": true, "d": 3.26, "d0": 3.26, "d1": 0, "largo": 184, "en": [-793, 209], "a": [-793, 209], "b": [-915, 73], "suelo": 6.319675116526586, "terreno": 9.45}
   {"ri": 2244, "nombre": "Autopista del Norte", "tipo": "motorway", "ancho": 13.4, "flags": 1, "dep": true, "d": 3.26, "d0": 3.26, "d1": 5.31, "largo": 1030, "en": [-793, 209], "a": [-793, 209], "b": [-1722, -193], "suelo": 6.319675116526586, "terreno": 9.45}
   {"ri": 2245, "nombre": "Autopista del Norte", "tipo": "motorway", "ancho": 13.4, "flags": 1, "dep": true, "d": 3.28, "d0": 0, "d1": 3.26, "largo": 320, "en": [-793, 209], "a": [-579, 447], "b": [-793, 209], "suelo": 6.30306727229874, "terreno": 9.46}
   {"ri": 2252, "nombre": "Autopista del Norte", "tipo": "motorway", "ancho": 13.4, "flags": 1, "dep": true, "d": 3.27, "d0": 0, "d1": 1.81, "largo": 342, "en": [-803, 218], "a": [-828, 190], "b": [-600, 445], "suelo": 6.8558160338096, "terreno": 9.98}
   {"ri": 3486, "nombre": "", "tipo": "motorway_link", "ancho": 7.8, "flags": 1, "dep": true, "d": 3.34, "d0": 6.5, "d1": 0, "largo": 194, "en": [-782, 201], "a": [-715, 296], "b": [-827, 139], "suelo": 5.678321221527453, "terreno": 8.87}
```

### 2. herramientas/foto_sitios.py -795 208 45 -793 209 220 -749 248 30 — OK

```
FOTOS SITIOS OK {"muros":4055,"interiores":1919,"teselas":8880,"ms":802}
```

### 3. prueba_coromoto.py — OK

```
{'bridge': 91, 'crossings': [{'top': 8.364674440510408, 'bottom': 1.8646744405104076, 'gap': 6.5, 'upperSurface': 8.517099607755956, 'lowerSurface': 2.0169504367669884, 'lowerDeck': 1.9846744405103907, 'upperSeesTunnel': False}, {'top': 8.954006905798895, 'bottom': 2.454006905798895, 'gap': 6.5, 'upperSurface': 9.106396611681241, 'lowerSurface': 2.6069887510541014, 'lowerDeck': 2.574006905798882, 'upperSeesTunnel': False}]}
```

### 4. prueba_conduccion_tuneles_puentes.py — OK

```
roads 140
failed 0 of 140 · conocidos 0
CONDUCCION OK
```

Fotos/archivos nuevos en `tests/shots/`: conduccion.json, sitio_-749_248_30.jpg, sitio_-793_209_220.jpg, sitio_-795_208_45.jpg
