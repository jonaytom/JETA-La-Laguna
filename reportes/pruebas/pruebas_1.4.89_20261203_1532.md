# Pruebas 1.4.89 — 2026-12-03 15:32 — 8/8 OK

Listas: c89f. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 469 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_arboles_codex.py` | **OK** | 425 s |
| 2 | `prueba_recorte.py` | **OK** | 1 s |
| 3 | `prueba_trinidad.py` | **OK** | 10 s |
| 4 | `audit_obstaculos.py` | **OK** | 0 s |
| 5 | `prueba_vestuario.py` | **OK** | 0 s |
| 6 | `prueba_creador.py` | **OK** | 0 s |
| 7 | `prueba_aspecto_1478.py` | **OK** | 0 s |
| 8 | `prueba_diario.py` | **OK** | 1 s |

## Detalle

### 1. herramientas/foto_arboles_codex.py — OK

```
ARBOLES {"n": [916, 932, 1155, 2392, 39, 22, 1], "tris": {"laurel": [[2564, 1093, 6], 916, [35, 100]], "palm": [[13884, 5114, 6], 932, [18, 55]], "pine": [[20663, 4367, 6], 1155, [18, 55]], "gen": [[1560, 520, 272], 2392, [30, 90]], "drago": [[1304, 608, 6], 39, [35, 100]], "dragom": [[2912, 1352, 6], 22, [35, 100]], "dragol": [[21360, 7100, 6], 1, [18, 55]]}, "veg": true, "dragos": []}
   laurel [2197, 3609] triangulos 1077785
   laurel_lejos [2197, 3609] triangulos 1165375
   palm [-785, 622] triangulos 1082940
   palm_lejos [-785, 622] triangulos 1077614
   pine [360, 15] triangulos 1434631
   pine_lejos [360, 15] triangulos 1591103
   gen [976, 3562] triangulos 930886
   gen_lejos [976, 3562] triangulos 956070
  sin drago
  sin dragom
  sin dragol
FOTOS ARBOLES OK
```

### 2. prueba_recorte.py — OK

```
recortados 6423 de 17706 · siguen metidos ≥ 1 m: 50
   [734, 1183, 4.3, '']
   [-3538, -191, 3.4, '']
   [460, 13, 3.3, '']
   [-1897, 1371, 2.9, '']
   [-274, 1168, 2.6, '']
   [-107, 2791, 2.6, '']
   [2320, 3175, 2.4, '']
   [-2476, 37, 2.4, '']
   [1727, 3786, 2.3, 'Mercadona']
   [-642, 952, 2.3, '']
   [-187, 709, 2.3, '']
   [545, 1179, 2.3, 'Edificio Beneharo']
   [1424, 3934, 2.2, '']
   [-1799, -757, 2.1, '']
   [-237, 1739, 2, '']
   [-3062, 14, 1.9, '']
   [-1089, -17, 1.8, '']
   [851, 702, 1.8, 'Edificio el Laurel']
   [-247, 1166, 1.8, '']
   [-1046, -12, 1.7, '']
   [-1099, -21, 1.7, '']
   [1202, 2581, 1.7, '']
   [-1013, 5, 1.6, '']
   [-1062, -15, 1.6, '']
   [-1126, -33, 1.6, '']
foto recorte_barcelona
foto recorte_menceyes
foto recorte_herradores
foto recorte_nava_grimon
foto recorte_valle_tabares
errores JS []
RECORTE OK
```

### 3. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36801']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36801']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
```

### 4. audit_obstaculos.py — OK

```
obstacles 180
[(('motorway', 'motorway'), 28), (('secondary', 'secondary_link'), 20), (('footway', 'unclassified'), 16), (('secondary', 'secondary'), 10), (('tertiary', 'tertiary'), 10), (('footway', 'service'), 9), (('footway', 'motorway'), 9), (('unclassified', 'motorway'), 7), (('motorway', 'motorway_link'), 7), (('primary', 'motorway_link'), 7), (('motorway_link', 'tertiary'), 5), (('service', 'service'), 5), (('motorway_link', 'motorway'), 5), (('tertiary', 'motorway'), 4), (('path', 'tertiary'), 4), (('motorway_link', 'motorway_link'), 3), (('tertiary', 'motorway_link'), 3), (('motorway', 'secondary_link'), 3), (('footway', 'tertiary'), 3), (('unclassified', 'unclassified'), 2)]
barreras en calzada 77 Counter({'muro de campo': 77})
```

### 5. prueba_vestuario.py — OK

```
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'superFat': 192, 'fat': 1230, 'normal': 6302, 'athletic': 630, 'superSlim': 188, 'extraSlim': 1078, 'extraFat': 380}, 'riderCrowd': {'fat': 1245, 'normal': 6370, 'extraSlim': 1176, 'athletic': 618, 'superSlim': 182, 'extraFat': 409}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 2304044, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 6. prueba_creador.py — OK

```
creador {'abre': True, 'cuerpo': {'female': True, 'hairStyle': None, 'alto': 0}, 'empieza': True, 'char': {'nombre': 'Yaiza', 'apodo': 'La Rubia', 'female': True, 'size': 'normal', 'skin': 14263420, 'hair': 1709072, 'hairStyle': None, 'beard': False, 'height': 1.62, 'shirt': 2051371, 'pants': 2832981, 'shoes': 15921906, 'top': 'Camisa', 'bottom': 'Vaqueros', 'feet': 'Running', 'capStyle': None, 'cap': 1710618}, 'texto': ['Habla con La Rubia', 'LA RUBIA', 'Yaiza «La Rubia»', 'la Rubia vuelve'], 'guarda': True, 'carga': True, 'vieja': True}
CREADOR OK
```

### 7. prueba_aspecto_1478.py — OK

```
aspecto {"tiendas": {"E": 19, "V": 69, "Y": 6}, "aviso": "E Cortarte el pelo en Peluquería Diego o Nada · 25 €", "abre": true, "filas": ["Pelo", "Color de pelo", "Barba"], "pagado": {"dinero": 975, "pelo_cambia": true, "estado": "play"}, "filas_ropa": ["Arriba", "Color de arriba", "Abajo", "Color de abajo", "Calzado", "Color del calzado", "Gorra", "Color de la gorra"], "sin_pagar": {"igual": true, "dinero_igual": true, "estado": "play"}}
BARBERÍA OK · ROPA SIN PAGAR OK · errores []
```

### 8. prueba_diario.py — OK

```
activa Una botella para Coco
abierto True misiones 3
detalle Una botella para Coco | Historia · Te la da Coco · En curso | ➜ Busca a Coco junto a el Café Brasilito | De lo más reciente a lo primero |  | Coco: Mira, yo no hablo con la garganta seca. Tráeme una botella de Ron Arrecostao de Café Brasilito, la que tiene la puerta abierta. Y de las grandes. |  | C
lineas guardadas 3
historia tras reiniciar 0
cerrado True estado dialog
errores JS []
DIARIO OK
```

Fotos/archivos nuevos en `tests/shots/`: arbol_gen.jpg, arbol_gen_lejos.jpg, arbol_laurel.jpg, arbol_laurel_lejos.jpg, arbol_palm.jpg, arbol_palm_lejos.jpg, arbol_pine.jpg, arbol_pine_lejos.jpg, audit_barreras.json, audit_obstaculos.json, recorte_barcelona.jpg, recorte_herradores.jpg, recorte_menceyes.jpg, recorte_nava_grimon.jpg, recorte_valle_tabares.jpg, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg
