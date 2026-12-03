# Pruebas 1.4.90 — 2026-12-03 18:13 — 6/6 OK

Listas: c90q. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 587 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_sitios.py -763 -358 0` | **OK** | 421 s |
| 2 | `prueba_recorte.py` | **OK** | 2 s |
| 3 | `audit_obstaculos.py` | **OK** | 0 s |
| 4 | `prueba_coromoto.py` | **OK** | 0 s |
| 5 | `prueba_conduccion_tuneles_puentes.py` | **OK** | 120 s |
| 6 | `prueba_trinidad.py` | **OK** | 12 s |

## Detalle

### 1. herramientas/foto_sitios.py -763 -358 0 — OK

```
FOTOS SITIOS OK None
```

### 2. prueba_recorte.py — OK

```
recortados 6060 de 17707 · siguen metidos ≥ 1 m: 30
   [734, 1183, 4.3, '']
   [-3538, -191, 3.4, '']
   [-1897, 1371, 2.9, '']
   [545, 1179, 2.6, 'Edificio Beneharo']
   [-274, 1168, 2.6, '']
   [-107, 2791, 2.6, '']
   [2320, 3175, 2.4, '']
   [-2476, 37, 2.4, '']
   [1727, 3786, 2.3, 'Mercadona']
   [-642, 952, 2.3, '']
   [-187, 709, 2.3, '']
   [1424, 3934, 2.2, '']
   [-1799, -757, 2.1, '']
   [-237, 1739, 2, '']
   [-3062, 14, 1.9, '']
   [-247, 1166, 1.8, '']
   [1202, 2581, 1.7, '']
   [-215, 2003, 1.6, '']
   [894, 2805, 1.6, '']
   [-845, 73, 1.4, '']
   [3218, 2274, 1.4, '']
   [3230, 2270, 1.4, '']
   [3190, 2057, 1.3, '']
   [348, 2088, 1.2, '']
   [-3411, -427, 1.2, '']
foto recorte_barcelona
foto recorte_menceyes
foto recorte_herradores
foto recorte_nava_grimon
foto recorte_valle_tabares
errores JS []
RECORTE OK
```

### 3. audit_obstaculos.py — OK

```
obstacles 168
[(('secondary', 'secondary_link'), 20), (('motorway', 'motorway'), 19), (('footway', 'unclassified'), 16), (('secondary', 'secondary'), 10), (('tertiary', 'tertiary'), 10), (('footway', 'service'), 9), (('footway', 'motorway'), 9), (('unclassified', 'motorway'), 7), (('primary', 'motorway_link'), 7), (('motorway_link', 'tertiary'), 5), (('service', 'service'), 5), (('motorway_link', 'motorway'), 5), (('tertiary', 'motorway'), 4), (('motorway', 'motorway_link'), 4), (('path', 'tertiary'), 4), (('motorway_link', 'motorway_link'), 3), (('tertiary', 'motorway_link'), 3), (('motorway', 'secondary_link'), 3), (('footway', 'tertiary'), 3), (('unclassified', 'unclassified'), 2)]
barreras en calzada 76 Counter({'muro de campo': 76})
```

### 4. prueba_coromoto.py — OK

```
{'bridge': 91, 'crossings': [{'top': 8.364674440510408, 'bottom': 1.8646744405104076, 'gap': 6.5, 'upperSurface': 8.517099607755956, 'lowerSurface': 2.0169504367669884, 'lowerDeck': 1.9846744405103907, 'upperSeesTunnel': False}, {'top': 8.954006905798895, 'bottom': 2.454006905798895, 'gap': 6.5, 'upperSurface': 9.106396611681241, 'lowerSurface': 2.6069887510541014, 'lowerDeck': 2.574006905798882, 'upperSeesTunnel': False}]}
```

### 5. prueba_conduccion_tuneles_puentes.py — OK

```
roads 140
failed 0 of 140 · conocidos 0
CONDUCCION OK
```

### 6. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:37068']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:37068']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
```

Fotos/archivos nuevos en `tests/shots/`: audit_barreras.json, audit_obstaculos.json, conduccion.json, recorte_barcelona.jpg, recorte_herradores.jpg, recorte_menceyes.jpg, recorte_nava_grimon.jpg, recorte_valle_tabares.jpg, sitio_-763_-358_0.jpg, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg
