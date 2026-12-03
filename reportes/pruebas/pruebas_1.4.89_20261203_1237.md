# Pruebas 1.4.89 — 2026-12-03 12:37 — 3/3 OK

Listas: s89c2. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 471 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_sitios.py -595 -290 360 -564 -239 360 -598 -181 360 -605 -282 330 -569 -333 0` | **OK** | 429 s |
| 2 | `prueba_trinidad.py` | **OK** | 10 s |
| 3 | `prueba_recorte.py` | **OK** | 1 s |

## Detalle

### 1. herramientas/foto_sitios.py -595 -290 360 -564 -239 360 -598 -181 360 -605 -282 330 -569 -333 0 — OK

```
FOTOS SITIOS OK {"muros":2143,"interiores":1306,"teselas":8881,"ms":2042}
```

### 2. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36652']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36652']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
```

### 3. prueba_recorte.py — OK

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

Fotos/archivos nuevos en `tests/shots/`: recorte_barcelona.jpg, recorte_herradores.jpg, recorte_menceyes.jpg, recorte_nava_grimon.jpg, recorte_valle_tabares.jpg, sitio_-564_-239_360.jpg, sitio_-569_-333_0.jpg, sitio_-595_-290_360.jpg, sitio_-598_-181_360.jpg, sitio_-605_-282_330.jpg, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg
