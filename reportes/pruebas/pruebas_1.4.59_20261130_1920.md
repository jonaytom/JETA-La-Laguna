# Pruebas 1.4.59 — 2026-11-30 19:20 — 12/13 OK

Listas: congelar1445. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 1183 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_guardar_cargar.py` | **OK** | 3 s |
| 2 | `prueba_coche_y_boca.py` | **OK** | 2 s |
| 3 | `prueba_bordes.py` | **OK** | 370 s |
| 4 | `prueba_persecuciones.py` | **OK** | 27 s |
| 5 | `prueba_conduccion_tuneles_puentes.py` | **FALLA** (repetida aparte) | 542 s |
| 6 | `prueba_arranque.py` | **OK** | 1 s |
| 7 | `prueba_1441.py` | **OK** | 1 s |
| 8 | `prueba_muerte_coche.py` | **OK** | 7 s |
| 9 | `prueba_misiones.py` | **OK** | 74 s |
| 10 | `herramientas/foto_1441.py` | **OK** | 11 s |
| 11 | `prueba_prologo_1427.py` | **OK** | 3 s |
| 12 | `prueba_congelados.py` | **OK** | 0 s |
| 13 | `herramientas/sonda_descongelados.py` | **OK** | 0 s |

## Detalle

### 1. prueba_guardar_cargar.py — OK

```
saved {"v":1,"t":1796065269548,"label":"test","player":{"x":-182.6539486351378,"z":784.2968348261053,"h":1.5707963267948966,"health":77,"money":1234},"car":{"type":"bus","model":"guagua","color":2067020,"h":3.0123732081837398,"x":-184.6539486351378,"z":784.2968348261053},"weapon":{"has":true,"ammo":4,"out
after {"st":"play","m":{"v":4,"story":3,"skip":[],"storyDone":false,"side":0,"sideOpen":false,"obispo":0,"torneo":0,"copa":0,"secreta":0,"carreras":0,"log":{},"gang":{"formed":false,"name":"","members":[],"casa":{"intro":false,"owned":[],"rent":null,"day":0,"lastTod":12.00111111111111},"arcade":{"scores":{},"bought":[],"console":false,"invited":false},"sastronTut":false,"defenders":false,"patrol":false,"basketTut":false,"futbolTut":false,"jugueterias":false,"maleIntro":false,"rifleTut":false},"active":null},"money":1234,"hp":77,"tod":15.5,"car":true,"w":true,"ammo":4,"title":"La firma de la banda"}
latest 2
ERR []
```

### 2. prueba_coche_y_boca.py — OK

```
{"modelo":"JTM H4","t0a100":"3.0","punta":"225","maxV":"232","boca":["-531.4","-351.8"],"inicio":["-532.7","-353.4"],"coords":"X -187 · Y 0 · 555 m"}
```

### 3. prueba_bordes.py — OK

```
{"inicio":[-1850,-300],"borde0":158.1,"ahora":[0,6],"borde":813,"calle":3.6,"coche":true,"aviso":"¡Ay! Te has dado un buen golpe (-16 salud)"}
{"inicio":[500,3950],"borde0":30,"ahora":[0,6],"borde":813,"calle":3.6,"coche":true,"aviso":"¡Ay! Te has dado un buen golpe (-16 salud)"}
{"inicio":[1500,700],"borde0":305,"ahora":[0,6],"borde":813,"calle":3.6,"coche":true,"aviso":"¡Ay! Te has dado un buen golpe (-16 salud)"}
{"inicio":[-300,1600],"borde0":900,"ahora":[-300,1600],"borde":900,"calle":64.2,"coche":true,"aviso":"¡Ay! Te has dado un buen golpe (-16 salud)"}
{"inicio":[2350,1500],"borde0":50,"ahora":[2351,1500],"borde":49,"calle":27.4,"coche":true,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"edificios_en_zonas_quitadas":3365}
```

### 4. prueba_persecuciones.py — OK

```
[6] Atraco en la farmacia: a pie: a 5 m, recorre 0 m en 3 s, salto máx 0.29 m OK
[8] Los bancos del Adelantado: a pie: a 3 m, recorre 4 m en 3 s, salto máx 0.13 m OK
[10] El carterista del Cristo: a pie: a 7 m, recorre 8 m en 3 s, salto máx 0.15 m OK
[12] El rally de La Esperanza: coche: a 10 m, recorre 0 m en 3 s, salto máx 0.00 m OK
[14] Escolta a la guagua del Romero: coche: a 4 m, recorre 0 m en 3 s, salto máx 0.00 m OK
[15] La guagua de la broma: coche: a 1420 m, recorre 7 m en 3 s, salto máx 0.15 m OK
[16] Grafiteros en el tranvía: a pie: a 6 m, recorre 15 m en 3 s, salto máx 0.17 m OK | a pie: a 10 m, recorre 11 m en 3 s, salto máx 0.17 m OK
[17] Noche en el aeropuerto: coche: a 23 m, recorre 24 m en 3 s, salto máx 0.50 m OK
PERSECUCIONES OK
```

### 5. prueba_conduccion_tuneles_puentes.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
CONDUCCION FALLA
--- repetida aparte:
shot ms 14.099999999627471
{"frame":1384,"calls":977,"triangles":11933057,"points":0,"lines":0} calls:977
roads 141
FAIL {'off': 0, 'dy': 1, 'col': False, 'low': False, 'ri': 1265, 't': 0, 'name': 'Autopista del Norte', 'L': 811, 'done': False, 'left': 157, 'time': 116.4, 'x': -181, 'z': 895, 'y': -16.8}
snap df_1265
FAIL {'off': 0, 'dy': 0.2, 'col': False, 'low': False, 'ri': 4757, 't': 0, 'name': 'Autopista del Norte', 'L': 1499, 'done': False, 'left': 346, 'time': 202.4, 'x': -4397, 'z': -395, 'y': 67.3}
snap df_4757
failed 2 of 141 · conocidos 0
CONDUCCION FALLA
```

### 6. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 52, 'peor': 73, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 7. prueba_1441.py — OK

```
{"hits": [], "worst": 0, "steer": [[12, 0.28501500285332015], [28, 0.1738953486874735], [55, 0.03939428224342793], [80, 0.012488058439040942]], "wb": 2.7246, "peds": {"alive": 3611, "bad": 0}, "gold": {"name": "Linguini Gold Edition", "w": 0, "liv": true, "color": 14263584, "maxKmh": 324, "ratio": 1.2}, "garage": {"ok": true, "carved": true, "antes": {"car": false, "interior": null, "dead": true, "st": "cutscene"}, "despues": {"car": false, "interior": null, "dead": false, "d": 0}, "car": {"id": "reventonGold", "d": 0.9500000000000202}, "prompt": "<kbd>E</kbd> Pulsar el bot\u00f3n del garaje", "closedSeg": true, "used": true, "angle": 1.5707963267948966, "openSeg": false, "out": 15.461875488093211}}
AUTOPISTA_SIN_GOLPES OK
GIRO_CIUDAD_IGUAL OK
GIRO_MENOR_A_300 OK
PEATONES_FUERA_DE_PUENTES OK
GOLD_EXISTE OK
GOLD_DORADO OK
GOLD_20_POR_CIENTO OK
GARAJE_HECHO OK
GARAJE_COCHE_DENTRO OK
GARAJE_BOTON OK
GARAJE_PUERTA OK
GARAJE_SALIDA OK
errores []
PRUEBA 1441 OK
```

### 8. prueba_muerte_coche.py — OK

```
t 0 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 1 {"st":"play","dead":false,"car":false,"hp":100}
t 2 {"st":"play","dead":false,"car":false,"hp":100}
t 3 {"st":"play","dead":false,"car":false,"hp":100}
t 4 {"st":"play","dead":false,"car":false,"hp":100}
t 5 {"st":"play","dead":false,"car":false,"hp":100}
ERR []
```

### 9. prueba_misiones.py — OK

```
[6] Atraco en la farmacia: PASA · dinero +1500 · pasos talk>goto>talk>fight>talk>goto>follow>shot>talk>grab>talk>idle
[7] Defensores de La Laguna: PASA · dinero +1000 · pasos dlg>idle
[8] Los bancos del Adelantado: PASA · dinero +900 · pasos talk>goto>talk>fight>shot>talk>idle
[9] El gofio robado: PASA · dinero +1100 · pasos talk>goto>talk>goto>talk>goto>talk>fight>enter>goto>talk>idle
[10] El carterista del Cristo: PASA · dinero +600 · pasos talk>goto>chase>talk>fight>idle
[11] Carrera solidaria del casco: PASA · dinero +700 · pasos talk>goto>idle
[12] El rally de La Esperanza: PASA · dinero +1200 · pasos talk>car>goto>countdown>goto>idle
[13] Baches en la Vía de Ronda: PASA · dinero +900 · pasos talk>enter>goto>idle
[14] Escolta a la guagua del Romero: PASA · dinero +1000 · pasos talk>car>escort>talk>idle
[15] La guagua de la broma: PASA · dinero +900 · pasos talk>car>escort>talk>idle
[16] Grafiteros en el tranvía: PASA · dinero +800 · pasos talk>goto>shot>talk>idle
[17] Noche en el aeropuerto: PASA · dinero +2000 · pasos talk>goto>damage>shot>talk>idle
[18] El rifle de agua: PASA · dinero +-2200 · pasos talk>goto>shop>dlg>goto>talk>douse>goto>douse>goto>douse>talk>goto>shop>talk>soak>talk>idle
MISIONES OK
```

### 10. herramientas/foto_1441.py — OK

```
{"p":"<kbd>E</kbd> Pulsar el botón del garaje","a":1.5707963267948966}
FOTO 1441 OK
```

### 11. prueba_prologo_1427.py — OK

```
{'steps': [867, 717, 509, 184], 'triggered': True, 'start': 18, 'finish': 56, 'length': 1162, 'checkpoints': 4, 'sign': 9, 'cafe': 16, 'legalGrid': True, 'grid': {'same': True, 'oneway': True, 'ahead': 12, 'fwd': True, 'dot': 1, 'se': 2291, 'pe': 2291}, 'bothFaceRace': True} {'reward': 2500, 'side': 1}
PRÓLOGO Y CARRERA OK
```

### 12. prueba_congelados.py — OK

```
congelados 13633 · descongelados 1
   Object3D X -187, Y 20 (se mueve)
PRUEBA CONGELADOS OK
```

### 13. herramientas/sonda_descongelados.py — OK

```
PIEZA {'at': [143, 5], 'type': 'Group', 'name': '', 'ud': [], 'y': 0.43, 'kids': 5, 'chain': [], 'frozen': True}
PIEZA {'at': [143, 5], 'type': 'Mesh', 'name': '', 'geo': 'CircleGeometry', 'params': {'radius': 4.7, 'segments': 8, 'thetaStart': 0, 'thetaLength': 6.283185307179586}, 'mat': 'MeshStandardMaterial', 'col': '4d8ea3', 'ud': [], 'y': 1.15, 'kids': 0, 'chain': ['Group'], 'frozen': True}
PIEZA {'at': [143, 5], 'type': 'Mesh', 'name': '', 'geo': 'CylinderGeometry', 'params': {'radiusTop': 2, 'radiusBottom': 2.24, 'height': 3.05, 'radialSegments': 24, 'heightSegments': 1, 'openEnded': True, 'thetaStart': 0, 'thetaLength': 6.283185307179586}, 'mat': 'MeshStandardMaterial', 'col': 'cfe8f0', 'ud': ['noMerge'], 'y': 2.68, 'kids': 0, 'chain': ['Group'], 'frozen': False}
PIEZA {'at': [143, 5], 'type': 'Mesh', 'name': '', 'geo': 'CylinderGeometry', 'params': {'radiusTop': 1, 'radiusBottom': 1.12, 'height': 4.4, 'radialSegments': 24, 'heightSegments': 1, 'openEnded': True, 'thetaStart': 0, 'thetaLength': 6.283185307179586}, 'mat': 'MeshStandardMaterial', 'col': 'cfe8f0', 'ud': ['noMerge'], 'y': 3.35, 'kids': 0, 'chain': ['Group'], 'frozen': False}
PIEZA {'at': [143, 5], 'type': 'Mesh', 'name': '', 'geo': 'BufferGeometry', 'mat': 'MeshStandardMaterial', 'col': 'd9d4ca', 'ud': [], 'y': 0.43, 'kids': 0, 'chain': ['Group'], 'frozen': True}
PIEZA {'at': [143, 5], 'type': 'Mesh', 'name': '', 'geo': 'BufferGeometry', 'mat': 'MeshStandardMaterial', 'col': 'eeebe4', 'ud': [], 'y': 0.43, 'kids': 0, 'chain': ['Group'], 'frozen': True}
SONDA DESCONGELADOS OK 6
```

Fotos/archivos nuevos en `tests/shots/`: conduccion.json, df_1265.jpg, df_2244.jpg, df_4757.jpg, f1441_bajando.jpg, f1441_dentro.jpg, f1441_frente.jpg, f1441_nano_frente.jpg, f1441_nano_lado.jpg, f1441_noche.jpg, f1441_porton_abierto.jpg, f1441_porton_abriendo.jpg, f1441_porton_cerrado.jpg, f1441_subiendo.jpg
