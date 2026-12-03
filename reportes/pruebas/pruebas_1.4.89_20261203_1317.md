# Pruebas 1.4.89 — 2026-12-03 13:17 — 10/10 OK

Listas: c89s. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 457 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_aspecto_1478.py` | **OK** | 0 s |
| 2 | `prueba_creador.py` | **OK** | 0 s |
| 3 | `prueba_pendientes_faciles.py` | **OK** | 413 s |
| 4 | `prueba_recorte.py` | **OK** | 1 s |
| 5 | `prueba_suelo_genero_1481.py` | **OK** | 0 s |
| 6 | `prueba_vestuario.py` | **OK** | 0 s |
| 7 | `audit_obstaculos.py` | **OK** | 0 s |
| 8 | `prueba_trinidad.py` | **OK** | 10 s |
| 9 | `prueba_codex_1487.py` | **OK** | 0 s |
| 10 | `prueba_diario.py` | **OK** | 0 s |

## Detalle

### 1. prueba_aspecto_1478.py — OK

```
aspecto {"tiendas": {"E": 19, "V": 69, "Y": 6}, "aviso": "E Cortarte el pelo en Peluquería Diego o Nada · 25 €", "abre": true, "filas": ["Pelo", "Color de pelo", "Barba"], "pagado": {"dinero": 975, "pelo_cambia": true, "estado": "play"}, "filas_ropa": ["Arriba", "Color de arriba", "Abajo", "Color de abajo", "Calzado", "Color del calzado", "Gorra", "Color de la gorra"], "sin_pagar": {"igual": true, "dinero_igual": true, "estado": "play"}}
BARBERÍA OK · ROPA SIN PAGAR OK · errores []
```

### 2. prueba_creador.py — OK

```
creador {'abre': True, 'cuerpo': {'female': True, 'hairStyle': None, 'alto': 0}, 'empieza': True, 'char': {'nombre': 'Yaiza', 'apodo': 'La Rubia', 'female': True, 'size': 'normal', 'skin': 14263420, 'hair': 1709072, 'hairStyle': None, 'beard': False, 'height': 1.62, 'shirt': 2051371, 'pants': 2832981, 'shoes': 15921906, 'top': 'Camisa', 'bottom': 'Vaqueros', 'feet': 'Running', 'capStyle': None, 'cap': 1710618}, 'texto': ['Habla con La Rubia', 'LA RUBIA', 'Yaiza «La Rubia»', 'la Rubia vuelve'], 'guarda': True, 'carga': True, 'vieja': True}
CREADOR OK
```

### 3. prueba_pendientes_faciles.py — OK

```
lineas {'vias': 696, 'con_lineas': 67128, 'lisas': 17000, 'pct_lisas': 20.2}
aviones 17
aviones_en_via []
telepisa_gran_tienda False
telepisa [-213, 440]
telepisa_edificio {'alto': 21, 'cx': -209, 'cz': 450}
edificios [[73, 234, 0], [-909, -408, 0]]
recortados 6423
foto faciles_cruce_brasil
foto faciles_rotonda_alto
foto faciles_telepisa
foto faciles_plaza_sancristobal
foto faciles_aviones
errores JS []
FACILES OK
```

### 4. prueba_recorte.py — OK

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

### 5. prueba_suelo_genero_1481.py — OK

```
suelo y género {"suelo": {"pintado": 2.84, "pies": 2.84, "baliza": 2.95}, "ella": ["¡Mi niña! ¿Tú eres la Chopa, la de la banda nueva? Tú eres la jefa, Chopa.", "NAYRA «LA CHOPA»", "Venga, jefa. El jefe se ha escapado."], "ropa": {"skin": 14263420, "shirt": 2051371, "pants": 2832981, "hair": 1709072, "shoes": 15921906, "height": 1.83, "female": true, "shoeStyle": "Tacón", "beard": false, "sleeve": false, "longPants": false, "topName": "Tirantes", "bottomName": "Falda", "hairStyle": "Hair_SimpleParted", "hd": true, "watch": 13224393, "build": {"size": "normal"}}, "tacon": [["superSlim", "codex"], ["extraSlim", "codex"], ["normal", "codex"], ["athletic", "codex"], ["fat", "codex"], ["extraFat", "codex"], ["superFat", "codex"]], "el": "¡Mi niño! Tú eres el jefe, Chopa."}
SUELO PINTADO OK · FEMENINO OK · PRENDAS OK · PIE DE TACÓN DE CODEX OK · errores []
```

### 6. prueba_vestuario.py — OK

```
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'fat': 1203, 'normal': 6331, 'extraSlim': 1088, 'extraFat': 353, 'athletic': 620, 'superSlim': 202, 'superFat': 203}, 'riderCrowd': {'normal': 6434, 'fat': 1236, 'extraSlim': 1129, 'athletic': 570, 'superSlim': 220, 'extraFat': 411}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 2304044, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 7. audit_obstaculos.py — OK

```
obstacles 180
[(('motorway', 'motorway'), 28), (('secondary', 'secondary_link'), 20), (('footway', 'unclassified'), 16), (('secondary', 'secondary'), 10), (('tertiary', 'tertiary'), 10), (('footway', 'service'), 9), (('footway', 'motorway'), 9), (('unclassified', 'motorway'), 7), (('motorway', 'motorway_link'), 7), (('primary', 'motorway_link'), 7), (('motorway_link', 'tertiary'), 5), (('service', 'service'), 5), (('motorway_link', 'motorway'), 5), (('tertiary', 'motorway'), 4), (('path', 'tertiary'), 4), (('motorway_link', 'motorway_link'), 3), (('tertiary', 'motorway_link'), 3), (('motorway', 'secondary_link'), 3), (('footway', 'tertiary'), 3), (('unclassified', 'unclassified'), 2)]
barreras en calzada 77 Counter({'muro de campo': 77})
```

### 8. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36672']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36672']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
```

### 9. prueba_codex_1487.py — OK

```
codex {"tacon": [["superSlim", "codex"], ["extraSlim", "codex"], ["normal", "codex"], ["athletic", "codex"], ["fat", "codex"], ["extraFat", "codex"], ["superFat", "codex"]], "motos": {"pci125": {"lod": "pci125L", "lejos": true}, "hplus125": {"lod": "hplus125L", "lejos": true}, "fredom50": {"lod": "fredom50L", "lejos": true}, "np750z": {"lod": "np750zL", "lejos": true}, "cbd1000": {"lod": "cbd1000L", "lejos": true}, "notenes700": {"lod": "notenes700L", "lejos": true}, "zyp750": {"lod": "zyp750L", "lejos": true}}}
PIE DE TACÓN OK · MOTOS LEJANAS OK · errores []
```

### 10. prueba_diario.py — OK

```
activa Una botella para Coco
abierto True misiones 3
detalle Una botella para Coco | Historia · Te la da Coco · En curso | ➜ Busca a Coco junto a el Café Brasilito | De lo más reciente a lo primero |  | Coco: Mira, yo no hablo con la garganta seca. Tráeme una botella de Ron Arrecostao de Café Brasilito, la que tiene la puerta abierta. Y de las grandes. |  | C
lineas guardadas 3
historia tras reiniciar 0
cerrado True estado play
errores JS []
DIARIO OK
```

Fotos/archivos nuevos en `tests/shots/`: audit_barreras.json, audit_obstaculos.json, faciles_aviones.jpg, faciles_cruce_brasil.jpg, faciles_plaza_sancristobal.jpg, faciles_rotonda_alto.jpg, faciles_telepisa.jpg, recorte_barcelona.jpg, recorte_herradores.jpg, recorte_menceyes.jpg, recorte_nava_grimon.jpg, recorte_valle_tabares.jpg, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg
