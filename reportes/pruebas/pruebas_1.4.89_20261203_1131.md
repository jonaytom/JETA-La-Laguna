# Pruebas 1.4.89 — 2026-12-03 11:31 — 4/4 OK

Listas: c89t. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 451 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_trinidad.py` | **OK** | 415 s |
| 2 | `prueba_recorte.py` | **OK** | 1 s |
| 3 | `herramientas/sonda_calles_mandan.py` | **OK** | 0 s |
| 4 | `herramientas/foto_sitios.py -598 -181 20` | **OK** | 1 s |

## Detalle

### 1. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36391']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36391']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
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

### 3. herramientas/sonda_calles_mandan.py — OK

```
TOTAL {"invasiones": 44, "sinRecortar": 0, "quitados": 2, "estrechadas": 1113, "rendijas": 3150, "arrugas": 3913}
MEDIANERAS {"walls":35796,"buildings":12094}
CALLES MANDAN {"recortados":1627,"adelantados":12679,"sin_cambiar":6,"ejemplos":[[348,2088,2711,372],[-3538,-191,89,31],[-484,1797,37,12],[-518,1798,38,7],[-518,1798,73,24],[2160,4005,717,126]]}
ENDEREZADOS 3349 · SOPORTALES {"D":5.1,"edges":32}
ZONA Afueras                            {"invasiones": 18, "estrechadas": 290, "rendijas": 568, "arrugas": 989}
ZONA San Miguel de Chimisay             {"quitados": 2, "estrechadas": 58, "rendijas": 463, "arrugas": 110}
ZONA Casco Histórico                    {"estrechadas": 46, "rendijas": 267, "arrugas": 141}
ZONA Obispado                           {"invasiones": 1, "estrechadas": 20, "rendijas": 296, "arrugas": 102}
ZONA Finca España                       {"estrechadas": 35, "rendijas": 247, "arrugas": 87}
ZONA El Coromoto                        {"invasiones": 5, "estrechadas": 58, "rendijas": 155, "arrugas": 123}
ZONA Bocatuerta                         {"invasiones": 1, "estrechadas": 74, "rendijas": 56, "arrugas": 186}
ZONA San Benito                         {"invasiones": 1, "estrechadas": 25, "rendijas": 182, "arrugas": 107}
ZONA El Pilar                           {"invasiones": 1, "estrechadas": 51, "rendijas": 36, "arrugas": 223}
ZONA San Honorato                       {"invasiones": 3, "estrechadas": 22, "rendijas": 86, "arrugas": 183}
ZONA Barrio Nuevo                       {"invasiones": 1, "estrechadas": 22, "rendijas": 179, "arrugas": 81}
ZONA Cercado Mesa                       {"invasiones": 3, "estrechadas": 24, "rendijas": 18, "arrugas": 191}
ZONA Las Torres                         {"invasiones": 1, "estrechadas": 40, "rendijas": 110, "arrugas": 81}
ZONA La Verdellada                      {"estrechadas": 31, "rendijas": 57, "arrugas": 105}
ZONA Las Chumberas                      {"invasiones": 1, "estrechadas": 30, "rendijas": 14, "arrugas": 147}
ZONA San Roque                          {"estrechadas": 16, "rendijas": 27, "arrugas": 131}
ZONA Gracia                             {"estrechadas": 22, "rendijas": 65, "arrugas": 83}
ZONA Barrio Nuevo de Ofra               {"invasiones": 1, "estrechadas": 14, "rendijas": 24, "arrugas": 130}
ZONA Las Gavias                         {"invasiones": 1, "estrechadas": 31, "rendijas": 76, "arrugas": 61}
ZONA Los Majuelos                       {"estrechadas": 43, "rendijas": 34, "arrugas": 89}
ZONA La Hornera                         {"estrechadas": 17, "rendijas": 12, "arrugas": 127}
ZONA Guajara                            {"invasiones": 2, "estrechadas": 28, "rendijas": 12, "arrugas": 94}
ZONA Las Mantecas                       {"invasiones": 1, "estrechadas": 28, "rendijas": 31, "arrugas": 61}
ZONA Villa Hilaria                      {"invasiones": 1, "estrechadas": 10, "rendijas": 56, "arrugas": 52}
ZONA MacKay                             {"estrechadas": 24, "rendijas": 14, "arrugas": 81}
ZONA San Bartolomé de Geneto            {"invasiones": 1, "estrechadas": 28, "rendijas": 15, "arrugas": 72}
ZONA La Manzanilla                      {"estrechadas": 22, "rendijas": 25, "arrugas": 45}
ZONA La Higuerita                       {"invasiones": 1, "estrechadas": 4, "rendijas": 25, "arrugas": 31}
SONDA CALLES MANDAN OK
```

### 4. herramientas/foto_sitios.py -598 -181 20 — OK

```
FOTOS SITIOS OK 1088
```

Fotos/archivos nuevos en `tests/shots/`: recorte_barcelona.jpg, recorte_herradores.jpg, recorte_menceyes.jpg, recorte_nava_grimon.jpg, recorte_valle_tabares.jpg, sitio_-598_-181_20.jpg, sonda_calles_mandan.json, sonda_calles_mandan.txt, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg
