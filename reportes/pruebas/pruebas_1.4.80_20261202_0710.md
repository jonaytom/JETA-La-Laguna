# Pruebas 1.4.80 — 2026-12-02 07:10 — 13/15 OK

Listas: cambios, version. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 111 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_arranque.py` | **OK** | 1 s |
| 2 | `prueba_083.py` | **OK** | 2 s |
| 3 | `prueba_casa_1477.py` | **OK** | 1 s |
| 4 | `prueba_casas_precio_1480.py` | **OK** | 0 s |
| 5 | `prueba_mapa_reventon_1439_gpu.py` | **FALLA** (repetida aparte) | 62 s |
| 6 | `prueba_vestuario.py` | **OK** | 3 s |
| 7 | `prueba_motos_aparcadas_gpu.py` | **OK** | 0 s |
| 8 | `prueba_modelos_1438_gpu.py` | **OK** | 0 s |
| 9 | `prueba_luces_pasos_1437_gpu.py` | **FALLA** | 0 s |
| 10 | `prueba_trinidad.py` | **OK** | 2 s |
| 11 | `prueba_parking_cristo.py` | **OK** | 2 s |
| 12 | `audit_obstaculos.py` | **OK** | 0 s |
| 13 | `prueba_reacciones_agua_gpu.py` | **OK** | 0 s |
| 14 | `prueba_diario_gps_gpu.py` | **OK** | 0 s |
| 15 | `prueba_coromoto.py` | **OK** | 0 s |

## Detalle

**Archivos cambiados desde la última tanda de pruebas** (eligen las pruebas): `scripts/pruebas/c80.txt`, `scripts/pruebas/categorias.json`, `scripts/publicar.log`, `src/12l_casa.js`, `tests/prueba_casas_precio_1480.py`, `tests/prueba_mapa_reventon_1439_gpu.py`

### 1. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 49, 'peor': 125, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 2. prueba_083.py — OK

```
casas {'casas': ['herradores', 'sanagustin', 'viana', 'adelantado'], 'inmo': True, 'cerrada': True, 'puertas': [['herradores', -1, 87], ['sanagustin', -4, -226], ['viana', 89, -246], ['adelantado', 193, 19]]}
CASAS OK
inmobiliaria {'aviso': '<kbd>E</kbd> Entrar: Inmobiliaria Pisos Chachi (pisos en alquiler y en venta)', 'alquilado': True, 'dinero': 4750, 'hasta': 7, 'dia': 0}
ALQUILER OK
casa por dentro {'dentro': 'herradores', 'sin': '<kbd>E</kbd> La tele · sin consola (la GOFIO-8 se vende en las jugueterías)', 'con': '<kbd>E</kbd> Encender la consola GOFIO-8'}
foto v083_casa
foto v083_consola_menu
consola {'abre': True, 'm0': 'menu'} {'sel': 1, 'm1': 'attract', 'm2': 'menu'}
CONSOLA OK
cama {'aviso': '<kbd>E</kbd> Dormir hasta mañana y guardar la partida', 'hora': 8, 'salud': 100, 'dia': 1}
CAMA OK
tienda, guardar y leyenda {'fuera': True, 'consola_en_tienda': True, 'kept': {'casa': True, 'consola': True, 'invitado': True, 'cartuchos': 2}, 'ley': 'Rutas y avisosTúDestino GPSRuta GPSRuta de misiónObjetivo activoTrazado de misiónControles de misiónFugitivoPolicíaMaleanteLugaresComidaEntradaJugueteríaCasa de El Blanco · BencomoBar con GUFOInmobiliaria Pisos ChachiTu viviendaLíneas de misión abiertasHistoria'}
TIENDA/GUARDAR/LEYENDA OK
errores []
PRUEBA 083 OK
```

### 3. prueba_casa_1477.py — OK

```
casa {"dentro": true, "sitios": {"tv": {"aviso": "E La tele · sin consola (la GOFIO-8 se vende en las jugueter", "cual": "tv", "libre": true, "llega": true}, "bed": {"aviso": "E Dormir hasta mañana y guardar la partida", "cual": "bed", "libre": true, "llega": true}, "sofa": {"aviso": "E Tirarte un rato en el sofá", "cual": "sofa", "libre": true, "llega": true}, "fridge": {"aviso": "E La nevera (vacía: compra en el súper)", "cual": "fridge", "libre": true, "llega": true}, "cook": {"aviso": "E Cocinar (la nevera está vacía)", "cual": "cook", "libre": true, "llega": true}, "shower": {"aviso": "E Darte una ducha", "cual": "shower", "libre": true, "llega": true}, "toilet": {"aviso": "E Ir al baño", "cual": "toilet", "libre": true, "llega": true}, "wash": {"aviso": "E Lavarte la cara", "cual": "wash", "libre": true, "llega": true}}}
nevera {'vacia': '<kbd>E</kbd> La nevera (vacía: compra en el súper)', 'comida': 2, 'salud': 75}
CASA OK · NEVERA OK · errores []
```

### 4. prueba_casas_precio_1480.py — OK

```
viana {"hay": true, "sitios": {"tv": {"aviso": "E La tele · sin consola (la GOFIO-8 se vende en la", "cual": "tv", "libre": true, "llega": true}, "bed": {"aviso": "E Dormir hasta mañana y guardar la partida", "cual": "bed", "libre": true, "llega": true}, "sofa": {"aviso": "E Tirarte un rato en el sofá", "cual": "sofa", "libre": true, "llega": true}, "fridge": {"aviso": "E La nevera (vacía: compra en el súper)", "cual": "fridge", "libre": true, "llega": true}, "cook": {"aviso": "E Cocinar (la nevera está vacía)", "cual": "cook", "libre": true, "llega": true}, "shower": {"aviso": "E Darte una ducha", "cual": "shower", "libre": true, "llega": true}, "toilet": {"aviso": "E Ir al baño", "cual": "toilet", "libre": true, "llega": true}, "wash": {"aviso": "E Lavarte la cara", "cual": "wash", "libre": true, "llega": true}, "patio": {"aviso": "E Tomar el fresco en el patio", "cual": "patio", "libre": true, "llega": true}}}
adelantado {"hay": true, "sitios": {"tv": {"aviso": "E La tele · sin consola (la GOFIO-8 se vende en la", "cual": "tv", "libre": true, "llega": true}, "bed": {"aviso": "E Dormir hasta mañana y guardar la partida", "cual": "bed", "libre": true, "llega": true}, "sofa": {"aviso": "E Tirarte un rato en el sofá", "cual": "sofa", "libre": true, "llega": true}, "fridge": {"aviso": "E La nevera (vacía: compra en el súper)", "cual": "fridge", "libre": true, "llega": true}, "cook": {"aviso": "E Cocinar (la nevera está vacía)", "cual": "cook", "libre": true, "llega": true}, "shower": {"aviso": "E Darte una ducha", "cual": "shower", "libre": true, "llega": true}, "toilet": {"aviso": "E Ir al baño", "cual": "toilet", "libre": true, "llega": true}, "wash": {"aviso": "E Lavarte la cara", "cual": "wash", "libre": true, "llega": true}, "pool": {"aviso": "E Darte un chapuzón en la piscina", "cual": "pool", "libre": true, "llega": true}, "jacuzzi": {"aviso": "E Meterte en el jacuzzi", "cual": "jacuzzi", "libre": true, "llega": true}}}
CASAS SEGÚN SU PRECIO OK · errores []
```

### 5. prueba_mapa_reventon_1439_gpu.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PRUEBA MAPA Y REVENTON 1.4.39 FALLA
Traceback (prueba): AssertionError({'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': False, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True})
--- repetida aparte:
shot ms 21.30000000447035
{"frame":1388,"calls":976,"triangles":11779870,"points":0,"lines":0} calls:976
{'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': False, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True}
PRUEBA MAPA Y REVENTON 1.4.39 FALLA
Traceback (most recent call last):
  File "E:\Claude\GTA La Laguna\repo\tests\run_test.py", line 27, in <module>
    asyncio.run(main())
  File "C:\Users\Jonay\AppData\Local\Programs\Python\Python312\Lib\asyncio\runners.py", line 195, in run
    return runner.run(main)
           ^^^^^^^^^^^^^^^^
  File "C:\Users\Jonay\AppData\Local\Programs\Python\Python312\Lib\asyncio\runners.py", line 118, in run
    return self._loop.run_until_complete(task)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\Jonay\AppData\Local\Programs\Python\Python312\Lib\asyncio\base_events.py", line 691, in run_until_complete
    return future.result()
           ^^^^^^^^^^^^^^^
  File "E:\Claude\GTA La Laguna\repo\tests\run_test.py", line 24, in main
    await globals()['run'](pg)
  File "<string>", line 85, in run
AssertionError: {'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': False, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True}
```

### 6. prueba_vestuario.py — OK

```
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'normal': 6260, 'extraSlim': 1091, 'athletic': 612, 'fat': 1207, 'superSlim': 189, 'extraFat': 424, 'superFat': 217}, 'riderCrowd': {'extraSlim': 1125, 'extraFat': 423, 'normal': 6412, 'athletic': 624, 'fat': 1202, 'superSlim': 214}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 14034984, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 7. prueba_motos_aparcadas_gpu.py — OK

```
Motos aparcadas: {'total': 6897, 'motorcycles': 1035, 'models': 9, 'activated': [True, True]}
```

### 8. prueba_modelos_1438_gpu.py — OK

```
Modelos revisados cargados: 12
Fallos: []
PRUEBA MODELOS 1.4.38 OK
```

### 9. prueba_luces_pasos_1437_gpu.py — FALLA

```
FALLA AssertionError({'incoming': [['hard', 'walk', 0.5], ['stone', 'run', 0.6]], 'modelCount': 67, 'missing': ['troceenC44', 'ltg', 'chayan', 'olecorsa', 'mocco', 'tyaiza', 'beluga', 'vivita', 'cactus', 'clip', 'torson', 'queguay', 'tonina', 'ficus', 'mepierdo', 'padelgti', 'pantera', 'reventon', 'compi', 'cassi', 'seta128', 'triplon'], 'custom': True, 'lensOnly': True, 'noon': 0, 'night': 3.6, 'idle': True, 'sameGeometry': True})
```

### 10. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=alta:35940']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=alta:35940']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
```

### 11. prueba_parking_cristo.py — OK

```
{'escalera': [161, -595], 'fin': [144.8, -603.4], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
{'escalera': [219, -597], 'fin': [235.2, -588.3], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
coche {'rampa': [260, -552], 'hueco_min_techo': 2.08, 'profundidad': 5.4, 'en_sala': True, 'fin': [201, -582]}
coche {'rampa': [120, -640], 'hueco_min_techo': 2.08, 'profundidad': 5.6, 'en_sala': True, 'fin': [178, -610]}
```

### 12. audit_obstaculos.py — OK

```
obstacles 180
[(('motorway', 'motorway'), 28), (('secondary', 'secondary_link'), 20), (('footway', 'unclassified'), 16), (('secondary', 'secondary'), 10), (('tertiary', 'tertiary'), 10), (('footway', 'service'), 9), (('footway', 'motorway'), 9), (('unclassified', 'motorway'), 7), (('motorway', 'motorway_link'), 7), (('primary', 'motorway_link'), 7), (('motorway_link', 'tertiary'), 5), (('service', 'service'), 5), (('motorway_link', 'motorway'), 5), (('tertiary', 'motorway'), 4), (('path', 'tertiary'), 4), (('motorway_link', 'motorway_link'), 3), (('tertiary', 'motorway_link'), 3), (('motorway', 'secondary_link'), 3), (('footway', 'tertiary'), 3), (('unclassified', 'unclassified'), 2)]
barreras en calzada 77 Counter({'muro de campo': 77})
```

### 13. prueba_reacciones_agua_gpu.py — OK

```
{'flee': 10, 'pursue': 10, 'lines': 5, 'fleeLines': 5, 'fight': True}
REACCIONES AL AGUA OK
```

### 14. prueba_diario_gps_gpu.py — OK

```
{'available': True, 'tracks': True, 'reopened': True, 'cleared': True, 'completed': True}
SEGUIMIENTO DEL DIARIO OK
```

### 15. prueba_coromoto.py — OK

```
{'bridge': 91, 'crossings': [{'top': 8.364674440510408, 'bottom': 1.8646744405104076, 'gap': 6.5, 'upperSurface': 8.517099607755956, 'lowerSurface': 2.0169504367669884, 'lowerDeck': 1.9846744405103907, 'upperSeesTunnel': False}, {'top': 8.954006905798895, 'bottom': 2.454006905798895, 'gap': 6.5, 'upperSurface': 9.106396611681241, 'lowerSurface': 2.6069887510541014, 'lowerDeck': 2.574006905798882, 'upperSeesTunnel': False}]}
```

Fotos/archivos nuevos en `tests/shots/`: audit_barreras.json, audit_obstaculos.json, casa_1477.jpg, casa_adelantado_1480.jpg, casa_viana_1480.jpg, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg, v083_casa.jpg, v083_consola_menu.jpg
