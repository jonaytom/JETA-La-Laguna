# Pruebas 1.4.89 — 2026-12-03 16:51 — 36/37 OK

Listas: cambios, version. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 337 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_arranque.py` | **OK** | 2 s |
| 2 | `prueba_guardar_cargar.py` | **OK** | 3 s |
| 3 | `prueba_bordes.py` | **OK** | 0 s |
| 4 | `prueba_conduccion_tuneles_puentes.py` | **OK** | 103 s |
| 5 | `prueba_parking_cristo.py` | **OK** (repetida aparte) | 58 s |
| 6 | `prueba_pendientes_faciles.py` | **OK** | 1 s |
| 7 | `prueba_grandes.py` | **OK** | 3 s |
| 8 | `prueba_078.py` | **OK** | 3 s |
| 9 | `prueba_trinidad.py` | **OK** | 1 s |
| 10 | `prueba_peds_suelo_1475.py` | **OK** | 0 s |
| 11 | `prueba_suelo_genero_1481.py` | **OK** | 0 s |
| 12 | `prueba_recorte.py` | **OK** | 0 s |
| 13 | `prueba_rompibles_1475.py` | **OK** | 0 s |
| 14 | `prueba_logros_1476.py` | **OK** | 0 s |
| 15 | `prueba_077.py` | **OK** | 1 s |
| 16 | `prueba_misiones_guardado.py` | **OK** | 17 s |
| 17 | `prueba_pasos.py` | **OK** | 2 s |
| 18 | `herramientas/foto_jugador.py` | **OK** | 0 s |
| 19 | `prueba_codex_1487.py` | **OK** | 0 s |
| 20 | `prueba_cargar_moto.py` | **OK** | 0 s |
| 21 | `prueba_creador.py` | **OK** | 0 s |
| 22 | `prueba_aspecto_1478.py` | **OK** | 0 s |
| 23 | `prueba_panel_controles.py` | **OK** | 11 s |
| 24 | `prueba_pelea_especiales.py` | **OK** | 12 s |
| 25 | `prueba_pelea_atras.py` | **OK** | 9 s |
| 26 | `prueba_bloqueo.py` | **OK** | 9 s |
| 27 | `prueba_maleantes.py` | **OK** | 0 s |
| 28 | `prueba_089.py` | **OK** | 1 s |
| 29 | `prueba_mapa_reventon_1439_gpu.py` | **FALLA** (repetida aparte) | 58 s |
| 30 | `prueba_vestuario.py` | **OK** | 0 s |
| 31 | `prueba_motos_aparcadas_gpu.py` | **OK** | 0 s |
| 32 | `prueba_modelos_1438_gpu.py` | **OK** | 0 s |
| 33 | `prueba_luces_pasos_1437_gpu.py` | **OK** | 0 s |
| 34 | `audit_obstaculos.py` | **OK** | 0 s |
| 35 | `prueba_reacciones_agua_gpu.py` | **OK** | 0 s |
| 36 | `prueba_diario_gps_gpu.py` | **OK** | 0 s |
| 37 | `prueba_coromoto.py` | **OK** | 0 s |

## Detalle

**Archivos cambiados desde la última tanda de pruebas** (eligen las pruebas): `build.py`, `data/gorra_pelo_codex.json`, `data/pelea2d/Bola de gofio - efecto.png`, `data/pelea2d/Combate - chopa - luz.png`, `data/pelea2d/Combate - chopa - mascara.png`, `data/pelea2d/Combate - chopa.png`, `data/pelea2d/Combate - luchadora - luz.png`, `data/pelea2d/Combate - luchadora - mascara.png`, `data/pelea2d/Combate - luchadora.png`, `data/pelea2d/Combate - rival - luz.png`, `data/pelea2d/Combate - rival - mascara.png`, `data/pelea2d/Combate - rival.png`, `data/pelea2d/Combate 2D - mapa de sprites.json`, `data/pelea2d/Especiales - atlas 640.png`, `data/pelea2d/Especiales - luz.png`, `data/pelea2d/Especiales - mascara.png`, `data/vegetacion.json`, `data/vestuario_codex.json`, `scripts/pruebas/c88a.txt`, `scripts/pruebas/c89.txt`, `scripts/pruebas/c89a.txt`, `scripts/pruebas/c89f.txt`, `scripts/pruebas/c89k.txt`, `scripts/pruebas/c89s.txt`, `scripts/pruebas/c89sa.txt`, `scripts/pruebas/c89t.txt`, `scripts/pruebas/c89v.txt`, `scripts/pruebas/c89v2.txt`, `scripts/pruebas/c89x.txt`, `scripts/pruebas/c89z.txt`, `scripts/pruebas/c90h.txt`, `scripts/pruebas/c90p.txt`, `scripts/pruebas/c90t.txt`, `scripts/pruebas/c90v.txt`, `scripts/pruebas/s89.txt`, `scripts/pruebas/s89c.txt`, `scripts/pruebas/s89c2.txt`, `scripts/pruebas/s89c3.txt`, `scripts/pruebas/s89c4.txt`, `scripts/pruebas/s89c5.txt`, `scripts/pruebas/s89c6.txt`, `scripts/pruebas/s89e.txt`, `scripts/pruebas/s89e2.txt`, `scripts/pruebas/s89e3.txt`, `scripts/pruebas/s89e4.txt`, `scripts/pruebas/s89e5.txt`, `scripts/pruebas/s89f.txt`, `scripts/pruebas/s89m.txt`, `scripts/pruebas/s89mq.txt`, `scripts/pruebas/s89mz.txt`, `scripts/pruebas/s89p.txt`, `scripts/pruebas/s89sa.txt`, `scripts/pruebas/s89t.txt`, `scripts/pruebas/s89w.txt`, `scripts/pruebas/s89w2.txt`, `scripts/publicar.log`, `src/04_world.js`, `src/04b_recorte.js`, `src/05_scenery.js`, `src/05e_street.js`

### 1. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 49, 'peor': 451, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 2. prueba_guardar_cargar.py — OK

```
saved {"v":1,"t":1796316393340,"label":"test","player":{"x":-185.24700608923945,"z":807.1628869213654,"h":0,"health":77,"money":1234},"car":{"type":"bus","model":"guagua","color":2067020,"h":3.0123732081837398,"x":-187.24700608923945,"z":807.1628869213654},"char":{"nombre":"Ayoze","apodo":"El Chopa","fema
after {"st":"play","m":{"v":4,"story":3,"skip":[],"storyDone":false,"side":0,"sideOpen":false,"obispo":0,"torneo":0,"copa":0,"secreta":0,"carreras":0,"log":{},"gang":{"formed":false,"name":"","members":[],"casa":{"intro":false,"owned":[],"rent":null,"day":0,"food":0,"lastTod":12.00111111111111},"arcade":{"scores":{},"bought":[],"console":false,"invited":false},"sastronTut":false,"defenders":false,"patrol":false,"basketTut":false,"futbolTut":false,"jugueterias":false,"maleIntro":false,"rifleTut":false},"active":null},"money":1234,"hp":77,"tod":15.5,"car":true,"w":true,"ammo":4,"title":"La firma de la banda"}
latest 2
ERR []
```

### 3. prueba_bordes.py — OK

```
{"inicio":[-1850,-300],"borde0":158.1,"ahora":[-1850,-300],"borde":158,"calle":25.9,"coche":false,"aviso":"Misión: La firma de la banda"}
{"inicio":[500,3950],"borde0":30,"ahora":[500,3950],"borde":30,"calle":7.3,"coche":false,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[1500,700],"borde0":305,"ahora":[1500,700],"borde":305,"calle":10,"coche":false,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[-300,1600],"borde0":900,"ahora":[-300,1600],"borde":900,"calle":64.2,"coche":true,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[2350,1500],"borde0":50,"ahora":[2351,1500],"borde":49,"calle":27.4,"coche":true,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"edificios_en_zonas_quitadas":3249}
```

### 4. prueba_conduccion_tuneles_puentes.py — OK

```
roads 141
failed 0 of 141 · conocidos 0
CONDUCCION OK
```

### 5. prueba_parking_cristo.py — OK (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'escalera': [161, -595], 'fin': [170, -590.6], 'sobre_suelo': -5.32, 'salio': False, 'stuck': {'at': [170.01, -590.57, -5.32], 'dbg': []}}, {'escalera': [219, -597], 'fin': [210, -601.2], 'sobre_suelo': -5.01, 'salio': False, 'stuck': {'at': [209.98, -601.17, -5.01], 'dbg': []}}])
--- repetida aparte:
shot ms 16.900000005960464
{"frame":1390,"calls":941,"triangles":10921544,"points":0,"lines":0} calls:941
{'escalera': [161, -595], 'fin': [144.8, -603.4], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
{'escalera': [219, -597], 'fin': [235.2, -588.3], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
coche {'rampa': [260, -552], 'hueco_min_techo': 2.08, 'profundidad': 5.4, 'en_sala': True, 'fin': [201, -582]}
coche {'rampa': [120, -640], 'hueco_min_techo': 2.08, 'profundidad': 5.6, 'en_sala': True, 'fin': [178, -610]}
```

### 6. prueba_pendientes_faciles.py — OK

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

### 7. prueba_grandes.py — OK

```
obispado {'vanos': 2, 'largo': 18, 'puerta': [-41, -237]}
tranvia {'prof_600': 6.4, 'prof_400': 0, 'cubierta': 1, 'cortes': 1202, 'p520': [-283, 605], 'punto': [-308, 681], 'bajo_suelo': 6.3}
tf13 {'anillo': 8, 'tuneles': 2, 'accesos': 17, 'anillo_prof': 6, 'tunel_prof': 7.4}
aeropuerto {'rotonda': True, 'depositos': [-2340, 20], 'naves': ['SEURRO PAQUETERÍA', 'GUANCHAVÍA · HANGAR', 'ITV LOS RODEOS'], 'carteles_p': 1, 'valla_tramos': 651}
callejero [['Calle Bencomo', True], ['Calle Juan de Vera', True], ['Calle Rodriguez Moure', True], ['Calle Ascanio y Nieves', True]]
avion {'despega': True, 'pasos': [[-1118, 0, True], [-1149, 0, True], [-1228, 0, True], [-1355, 0, True], [-1529, 0, True], [-1752, 0, True], [-2023, 26, True], [-2315, 70, True], [-2607, 114, True], [-2899, 157, True]]}
foto grandes_obispado
foto grandes_tranvia_trinchera
foto grandes_tranvia_cenital
foto grandes_tranvia_dentro
foto grandes_tranvia_alto
foto grandes_tf13_suelo
foto grandes_tf13_alto
foto grandes_guajara
foto grandes_aeropuerto_terminal
foto grandes_aeropuerto_naves
foto grandes_aeropuerto_depositos
foto grandes_callejero_bencomo
errores JS []
GRANDES OK
```

### 8. prueba_078.py — OK

```
pasajes {"hechos": [{"name": "", "x": 456.1740007076505, "z": 428.92684097599704, "len": 22.3, "ancho": 2.6, "y": -35}, {"name": "", "x": 257.14375416438077, "z": 1082.2225494592053, "len": 11.2, "ancho": 2.6, "y": -40.3}, {"name": "", "x": 251.25, "z": 1088.75, "len": 6.4, "ancho": 2.6, "y": -40.2}, {"name": "", "x": 245.98841062975754, "z": 1093.5813623173508, "len": 7.9, "ancho": 2.6, "y": -40}, {"name": "", "x": 276.6701233150776, "z": 1056.9134720601267, "len": 24.2, "ancho": 2.6, "y": -41.2}, {"name": "", "x": 267.5, "z": 1070, "len": 7.8, "ancho": 2.6, "y": -40.7}, {"name": "", "x": 237.9345819323408, "z": 1052.098127101489, "len": 18.3, "ancho": 2.6, "y": -40.9}, {"name": "", "x": 245, "z": 1041.25, "len": 7.6, "ancho": 2.6, "y": -41.1}, {"name": "", "x": 250.75, "z": 1032.5, "len": 13.3, "ancho": 2.6, "y": -41.4}, {"name": "", "x": 257.75, "z": 1021.75, "len": 12.3, "ancho": 2.6, "y": -41.8}, {"name": "", "x": 268.5, "z": 1005, "len": 27.5, "ancho": 2.6, "y": -42.3}, {"name": "", "x": 322.75, "z": 997.75, "len": 4.3, "ancho": 2.6, "y": -44.4}, {"name": "", "x": 319, "z": 1000.75, "len": 5.3, "ancho": 2.6, "y": -44.2}, {"name": "", "x": 312, "z": 1006.75, "len": 13.1, "ancho": 2.6, "y": -43.7}, {"name": "", "x": 306, "z": 1012.25, "len": 3.2, "ancho": 2.6, "y": -43.3}, {"name": "", "x": 303.25, "z": 1016, "len": 6.1, "ancho": 2.6, "y": -43.1}, {"name": "", "x": 299.75, "z": 1021, "len": 6.1, "ancho": 2.6, "y": -42.8}, {"name": "", "x": 294.65815127337174, "z": 1029.0697478777
andando arriba [{'a': [-177, -60], 'llega': True, 'cerca': None, 'falta': 0.9, 'y': 2.66, 'bajo': False, 'camY': 5.03, 'techo': None, 'donde': [-176.5, -60.8], 'delante': None}, {'a': [-168, -54], 'llega': True, 'cerca': None, 'falta': 0.9, 'y': 2.61, 'bajo': False, 'camY': 4.98, 'techo': None, 'donde': [-168.7, -54.5], 'delante': None}]
camara bajo techo [(4.95, 5.247242772196479)]
bajando [([-174.9, -38.9], True, 1.91, False, 4.81), ([-176.9, -34.6], True, 1.56, False, 7.12), ([-173.6, -31.4], True, 1.47, False, 9.76), ([-173.5, -30.1], True, 1.43, False, 9.71), ([-173.6, -29.5], True, 1.41, False, 9.69), ([-173.7, -28.9], True, 1.14, True, 9.42), ([-173.9, -28.3], True, 0.61, True, 8.89), ([-174.2, -27.7], True, -0.09, True, 7.81), ([-174.6, -27.2], True, -0.27, True, 7.59), ([-175, -26.7], True, -0.87, True, 7.07), ([-175.5, -26.3], True, -1.05, True, 6.89), ([-176, -25.9], True, -1.51, True, 6.26), ([-176.6, -25.6], True, -1.84, True, 6.16), ([-177.1, -25.4], True, -2.3, True, 5.54), ([-177.8, -25.2], True, -2.55, True, 5.24), ([-178.4, -25.1], True, -3.09, True, 4.89), ([-178.7, -25.1], True, -3.24, True, 4.64), ([-180.9, -25.8], True, -3.67, True, -0.82), ([-184, -19], True, -3.67, True, -0.82), ([-188, -9], True, -3.67, True, -0.82), ([-215.2, 53.3], True, -3.55, False, -0.57)]
patio {'x': -179, 'z': -30, 'r': 6.3, 'yU': 1.33, 'yL': -3.77, 'escaleras': 2, 'peldanos': 28, 'galeria_baja': 86.2, 'salida': [-215, 53]} bajada maxima entre puntos 0.7 llega abajo True
foto v078_teide_entrada
foto v078_teide_dentro
foto v078_herradores
foto v078_patio_suelo
foto v078_patio_mural
foto v078_patio_escalera
foto v078_patio_alto
foto v078_juego
foto v0781_juego_cerca
foto v0781_patio_desde_rellano
foto v0781_patio_desde_abajo
foto v0781_escalera_abajo
foto v0781_galeria_baja
foto v0781_galeria_hacia_juego
errores []
PRUEBA 078 OK
```

### 9. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=alta:36901']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=alta:36901']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
```

### 10. prueba_peds_suelo_1475.py — OK

```
suelo de la gente [{'x': -206, 'z': 31, 'gente': -3.67, 'jugador': -3.67, 'terreno': -2.39}, {'x': -208, 'z': 35, 'gente': -3.67, 'jugador': -3.67, 'terreno': -2.63}, {'x': 1448, 'z': 1758, 'gente': -153.14, 'jugador': -153.14, 'terreno': -154.32}]
GENTE EN EL SUELO OK
```

### 11. prueba_suelo_genero_1481.py — OK

```
suelo y género {"suelo": {"pintado": 2.84, "pies": 2.84, "baliza": 2.95}, "ella": ["¡Mi niña! ¿Tú eres la Chopa, la de la banda nueva? Tú eres la jefa, Chopa.", "NAYRA «LA CHOPA»", "Venga, jefa. El jefe se ha escapado."], "ropa": {"skin": 14263420, "shirt": 2051371, "pants": 2832981, "hair": 1709072, "shoes": 15921906, "height": 1.83, "female": true, "shoeStyle": "Tacón", "beard": false, "sleeve": false, "longPants": false, "topName": "Tirantes", "bottomName": "Falda", "hairStyle": "Hair_SimpleParted", "hd": true, "watch": 13224393, "build": {"size": "normal"}}, "tacon": [["superSlim", "codex"], ["extraSlim", "codex"], ["normal", "codex"], ["athletic", "codex"], ["fat", "codex"], ["extraFat", "codex"], ["superFat", "codex"]], "el": "¡Mi niño! Tú eres el jefe, Chopa."}
SUELO PINTADO OK · FEMENINO OK · PRENDAS OK · PIE DE TACÓN DE CODEX OK · errores []
```

### 12. prueba_recorte.py — OK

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

### 13. prueba_rompibles_1475.py — OK

```
rompibles {'tipos': {'banco': 4009, 'terraza': 185, 'papelera': 4, 'farola': 9934, 'senal': 1398}, 'bancos_puntas': [200, 200], 'lento': {'choca': True, 'v': 1.7, 'roto': False}, 'rapido': {'choca': False, 'v': 11.5, 'roto': True, 'danio': 1.5}, 'piezas_escondidas': 2, 'piezas_a_cero': 2, 'sin_choque': True, 'trozos_volando': 6, 'vuelve': True, 'senal': {'choque': True, 'roto': True, 'piezas': 3}, 'papelera': {'choque': True, 'roto': True, 'piezas': 1}, 'farola': {'doblada': True, 'piezas': 2, 'tumbadas': 2, 'ceros': 0}}
PUNTAS OK · ROMPER OK · VUELVE OK · SEÑAL Y PAPELERA OK · FAROLA DOBLADA OK · errores []
```

### 14. prueba_logros_1476.py — OK

```
prueba_logros_1476.py:21: SyntaxWarning: invalid escape sequence '\?'
  out.vitrina = !!ui && ui.style.display === 'flex' && /1 de /.test(ui.innerText) && (ui.innerText.match(/\?/g) || []).length >= out.total - 1;
logros y muros {'total': 20, 'aviso': True, 'cinturon': True, 'puno': False, 'vitrina': True, 'cerrada': True, 'guardado': True, 'cargado': True, 'muro_san_antonio': 61}
LOGROS OK · MURO SAN ANTONIO OK · errores []
```

### 15. prueba_077.py — OK

```
juntado {'stats': {'sueltas': 7258, 'juntadas': 6211, 'mallas': 1834, 'ms': 133, 'no': {'grupo con nombre': 4803, 'pieza singular': 14, 'varios materiales': 20, 'userData': 515, 'onBeforeRender': 1}, 'ejemplos': {'pieza singular': [[0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry']], 'varios materiales': [[2269, 3389, 'BoxGeometry'], [2238, 3460, 'CylinderGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry']], 'userData': [[-399, 749, 'BoxGeometry'], [-399, 749, 'BoxGeometry'], [-399, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry']], 'onBeforeRender': [[-147, -618, 'ShapeGeometry']]}, 'ultimoId': 27633}, 'fusion': 1834, 'celdas': 4204, 'lod': 10701, 'peatones_enteros': 11}
distancia {'cerca': [34, 34], 'lejos': [0, 8900], 'niebla': 1275}
aparcados {'grupos': 0, 'coches': 6856, 'instanciados': True, 'escala_antes': 1, 'escala_despues': 0, 'color': True, 'shaders_rotos': 0}
carga total 25005 ms; plazas [129] aparcados [1479]
junta piezas 6202
foto v077_adelantado_junta
foto v077_adelantado_suelo_junta
foto v077_casco_junta
foto v077_alto_junta
foto v077_constitucion_junta
suelta piezas 6202
foto v077_adelantado_suelta
foto v077_adelantado_suelo_suelta
foto v077_casco_suelta
foto v077_alto_suelta
foto v077_constitucion_suelta
errores [] shader []
PRUEBA 077 OK
```

### 16. prueba_misiones_guardado.py — OK

```
a mitad: {"act":"Atraco en la farmacia","m":{"v":4,"story":6,"skip":[],"storyDone":false,"side":0,"sideOpen":false,"obispo":0,"torneo":0,"copa":0,"secreta":0,"carreras":0,"log":{"Atraco en la farmacia":[["Rayco «El Blanco»","«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»",1796316513030],["El Chopa","Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.",1796316513066],["Rayco «El Blanco»","«Mmm... radio... ¡brrr!... farmacia... atraco... ¡ahora!»",1796316513099],["Radio de la Local (en el escáner de El Blanco)","Atraco en curso en Guacimara C. Hernandez. Dos individuos. Todas las patrullas ocupadas en las fiestas.",1796316513130],["El Chopa","Nadie va a ir... Vamos nosotros. Una banda que defiende su barrio. ¡Al lío!",1796316513162],["Ladrón con pasamontañas","¿Y tú quién eres, el de la nariz? ¡Esto no va contigo, pibe!",1796316513254],["El Chopa","Suelta la caja de las tiritas y ven p'acá.",1796316513298],["Ladrón (en el suelo)","¡Ay, ay! ¡Vale, vale, me rindo! Pero mi colega ya se va con la caja...",1796316521093]]},"gang":{"formed":false,"name":"","members":[],"casa":{"intro":false,"owned":[],"rent":null,"day":1,"food":0,"lastTod":12.03266666666662},"arcade":{"scores":{},"bought":[],"console":false,"invited":false},"sastronTut":false,"defenders":false,"patrol":false,"basketTut":false,"futbolTut":false,"jugueterias":false,"maleIntro":false,"rifleTut":false,"obispoIntro":false},"active":"Atraco en la farmacia"},"blips":2,"lawful":true,"tg":0,"dlg":false,"toast":"Lo tienes todo en el diario: J"}
cargada: {'act': None, 'm': {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 0, 'sideOpen': False, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {'Atraco en la farmacia': [['Rayco «El Blanco»', '«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»', 1796316513030], ['El Chopa', 'Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.', 1796316513066], ['Rayco «El Blanco»', '«Mmm... radio... ¡brrr!... farmacia... atraco... ¡ahora!»', 1796316513099], ['Radio de la Local (en el escáner de El Blanco)', 'Atraco en curso en Guacimara C. Hernandez. Dos individuos. Todas las patrullas ocupadas en las fiestas.', 1796316513130], ['El Chopa', 'Nadie va a ir... Vamos nosotros. Una banda que defiende su barrio. ¡Al lío!', 1796316513162], ['Ladrón con pasamontañas', '¿Y tú quién eres, el de la nariz? ¡Esto no va contigo, pibe!', 1796316513254], ['El Chopa', "Suelta la caja de las tiritas y ven p'acá.", 1796316513298], ['Ladrón (en el suelo)', '¡Ay, ay! ¡Vale, vale, me rindo! Pero mi colega ya se va con la caja...', 1796316521093]]}, 'gang': {'formed': False, 'name': '', 'members': [], 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 1, 'food': 0, 'lastTod': 12.033777777777729}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': False}, 'active': None}, 'blips': 2, 'lawful': False, 'tg': 0, 'dlg': False, 'toast': 'La misión «Atraco en la farmacia» se guardó a medias: empieza de nuevo en su círculo'}
1 guardar a mitad: OK (coches de misión sueltos: 0)
tras fallar: {'act': None, 'm': {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 0, 'sideOpen': False, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {'Atraco en la farmacia': [['Rayco «El Blanco»', '«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»', 1796316526456], ['El Chopa', 'Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.', 1796316526494]]}, 'gang': {'formed': False, 'name': '', 'members': [], 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 1, 'food': 0, 'lastTod': 12.038222222222167}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': True}, 'active': None}, 'blips': 2, 'lawful': False, 'tg': 0, 'dlg': True, 'toast': 'prueba de reintento'}
2 reintentar: OK Atraco en la farmacia
3 partida antigua: OK {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 1, 'sideOpen': True, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {}, 'gang': {'formed': True, 'name': 'Los Chopas', 'members': ['boca'], 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': True, 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 0, 'food': 0, 'lastTod': 12.040666666666608}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}}, 'active': None}
4 orden por zonas (partida de antes): OK {'sig': 'Los bancos del Adelantado', 'skip': ['El carterista del Cristo', 'Baches en la Vía de Ronda'], 'sig2': 'Los bancos del Adelantado', 'skip2': ['El carterista del Cristo', 'Baches en la Vía de Ronda']}
ERRORES JS: []
CONTINUIDAD OK
```

### 17. prueba_pasos.py — OK

```
trote clip Jog_Fwd_Loop vel 4.3 pasos 11 en 4.32 s -> 2.55 pasos/s lados [-1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1] intervalos (ms) [383, 400, 383, 400, 383, 400, 383, 400, 383, 383] desfase hasta el apoyo (ms) [-17, 0, -17, -17, -17, -17, -17, -17, -17, -17, -17]
sprint clip Sprint_Loop vel 7.4 pasos 13 en 4.32 s -> 3.01 pasos/s lados [-1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1] intervalos (ms) [417, 367, 317, 250, 417, 367, 317, 250, 433, 350, 317, 250] desfase hasta el apoyo (ms) [83, 67, -33, 67, 83, 67, -33, 67, 83, 50, -17, 67, 83]
andar clip Walk_Loop vel 1.6 pasos 7 en 4.32 s -> 1.62 pasos/s lados [-1, 1, -1, 1, -1, 1, -1] intervalos (ms) [550, 567, 567, 567, 550, 567] desfase hasta el apoyo (ms) [-33, -33, -33, -33, -33, -33, -33]
muestras listas: True
reproducción sin errores
```

### 18. herramientas/foto_jugador.py — OK

```
de pie [["CylinderGeometry",0.09,1.02,-0.37,"lowerarm_l"],["CylinderGeometry",0.09,1.03,-0.4,"lowerarm_l"]]
puños apuntando [["CylinderGeometry",-0.05,0.93,-0.32,"lowerarm_l"],["CylinderGeometry",-0.05,0.93,-0.34,"lowerarm_l"]]
pistola apuntando [["CylinderGeometry",-0.08,0.95,-0.32,"lowerarm_l"],["CylinderGeometry",-0.07,0.96,-0.35,"lowerarm_l"]]
```

### 19. prueba_codex_1487.py — OK

```
codex {"tacon": [["superSlim", "codex"], ["extraSlim", "codex"], ["normal", "codex"], ["athletic", "codex"], ["fat", "codex"], ["extraFat", "codex"], ["superFat", "codex"]], "motos": {"pci125": {"lod": "pci125L", "lejos": true}, "hplus125": {"lod": "hplus125L", "lejos": true}, "fredom50": {"lod": "fredom50L", "lejos": true}, "np750z": {"lod": "np750zL", "lejos": true}, "cbd1000": {"lod": "cbd1000L", "lejos": true}, "notenes700": {"lod": "notenes700L", "lejos": true}, "zyp750": {"lod": "zyp750L", "lejos": true}}}
PIE DE TACÓN OK · MOTOS LEJANAS OK · errores []
```

### 20. prueba_cargar_moto.py — OK

```
resultado {'moto': {'enCoche': True, 'tipo': 'moto', 'visible': True, 'sentado': True}, 'coche': {'enCoche': True, 'tipo': 'suv', 'visible': False, 'sentado': False}}
CARGAR EN MOTO: OK
```

### 21. prueba_creador.py — OK

```
creador {'abre': True, 'cuerpo': {'female': True, 'hairStyle': None, 'alto': 0}, 'empieza': True, 'char': {'nombre': 'Yaiza', 'apodo': 'La Rubia', 'female': True, 'size': 'normal', 'skin': 14263420, 'hair': 1709072, 'hairStyle': None, 'beard': False, 'height': 1.62, 'shirt': 2051371, 'pants': 2832981, 'shoes': 15921906, 'top': 'Camisa', 'bottom': 'Vaqueros', 'feet': 'Running', 'capStyle': None, 'cap': 1710618}, 'texto': ['Habla con La Rubia', 'LA RUBIA', 'Yaiza «La Rubia»', 'la Rubia vuelve'], 'guarda': True, 'carga': True, 'vieja': True}
CREADOR OK
```

### 22. prueba_aspecto_1478.py — OK

```
aspecto {"tiendas": {"E": 19, "V": 69, "Y": 6}, "aviso": "E Cortarte el pelo en Peluquería Diego o Nada · 25 €", "abre": true, "filas": ["Pelo", "Color de pelo", "Barba"], "pagado": {"dinero": 975, "pelo_cambia": true, "estado": "play"}, "filas_ropa": ["Arriba", "Color de arriba", "Abajo", "Color de abajo", "Calzado", "Color del calzado", "Gorra", "Color de la gorra"], "sin_pagar": {"igual": true, "dinero_igual": true, "estado": "play"}}
BARBERÍA OK · ROPA SIN PAGAR OK · errores []
```

### 23. prueba_panel_controles.py — OK

```
true
{"ph":"ready","b":"","pt":131}
{"ph":"intro","b":"FIGHT!","pt":104}
{"ph":"fight","b":"","pt":120}
teclas {"walk":0,"jump":true,"jab":true,"kick":true}
TECLAS OK
```

### 24. prueba_pelea_especiales.py — OK

```
true
{"ph":"fight","ev":{"walk":0},"ay":166}
gofio OK {"walk":11.599999999999998,"gofio":true}
teide OK {"walk":23.2,"gofio":true,"teide":true}
gancho OK {"walk":23.2,"gofio":true,"teide":true,"gancho":true}
pastor OK {"walk":23.2,"gofio":true,"teide":true,"gancho":true,"pastor":true}
ESPECIALES OK
```

### 25. prueba_pelea_atras.py — OK

```
{"sep":133,"fase":"fight"}
sin ataque, atrás 1 s: se mueve 79.3 px
{"bloqueado":true,"vida":95}
snap pelea_tamano
```

### 26. prueba_bloqueo.py — OK

```
true
{"ph":"fight","ev":{"walk":390.0000000000021},"hp":100,"dir":1}
```

### 27. prueba_maleantes.py — OK

```
sin_saber False
sale True
maleante {'lv': 1, 'name': 'Paco Jeitazo', 't': 239.70000000000002, 'd': 89}
en_minimapa True
pelea True
rival {'name': 'PACO JEITAZO', 'lv': 0.66, 'deal': 0.9375, 'recv': 0.9}
cobra 150
delito False
queda False
errores JS []
MALEANTES OK
```

### 28. prueba_089.py — OK

```
pausa basket True False
basket {'conBalon': True, 'ahora': ['EL CHOPA']}
ayuda {'moved': [3.9, 3.9, 4.1]}
combo sin acertar {'t': 2.7, 'vuela': True, 'miss': True, 'sc': 0, 'fase': 'play', 'n': 77, 'suelto': 'held', 'mate': 'hierro'}
futbol {'ctl': True, 'kickCD': 0.5833333333333333, 'cd0': 0, 'mio': False, 'suelto': False}
pausa máquina True False
foto v089_bencomo play
PAUSA OK
CONTROL BASKET OK
ENTRADA FUTBOL OK
BENCOMO OK
COMBO SIN ACERTAR OK
errores []
PRUEBA 089 OK
```

### 29. prueba_mapa_reventon_1439_gpu.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PRUEBA MAPA Y REVENTON 1.4.39 FALLA
Traceback (prueba): AssertionError({'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': False, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': True, 'brakes': True, 'pedsMotorway': True})
--- repetida aparte:
shot ms 58.70000000298023
{"frame":1388,"calls":952,"triangles":11167566,"points":0,"lines":0} calls:952
{'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': False, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': True, 'brakes': True, 'pedsMotorway': True}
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
AssertionError: {'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': False, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': True, 'brakes': True, 'pedsMotorway': True}
```

### 30. prueba_vestuario.py — OK

```
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'normal': 6205, 'fat': 1206, 'extraSlim': 1141, 'extraFat': 401, 'superSlim': 211, 'athletic': 617, 'superFat': 219}, 'riderCrowd': {'fat': 1198, 'normal': 6471, 'superSlim': 225, 'extraSlim': 1139, 'extraFat': 404, 'athletic': 563}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 2304044, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 31. prueba_motos_aparcadas_gpu.py — OK

```
Motos aparcadas: {'total': 6854, 'motorcycles': 1028, 'models': 9, 'activated': [True, True]}
```

### 32. prueba_modelos_1438_gpu.py — OK

```
Modelos revisados cargados: 12
Fallos: []
PRUEBA MODELOS 1.4.38 OK
```

### 33. prueba_luces_pasos_1437_gpu.py — OK

```
{'incoming': [['hard', 'walk', 0.5], ['stone', 'run', 0.6]], 'modelCount': 67, 'missing': [], 'custom': True, 'lensOnly': True, 'noon': 0, 'night': 3.6, 'idle': True, 'sameGeometry': True}
FAROS Y PASOS OK
```

### 34. audit_obstaculos.py — OK

```
obstacles 185
[(('motorway', 'motorway'), 33), (('secondary', 'secondary_link'), 20), (('footway', 'unclassified'), 16), (('secondary', 'secondary'), 10), (('tertiary', 'tertiary'), 10), (('footway', 'service'), 9), (('footway', 'motorway'), 9), (('unclassified', 'motorway'), 7), (('motorway', 'motorway_link'), 7), (('primary', 'motorway_link'), 7), (('motorway_link', 'tertiary'), 5), (('service', 'service'), 5), (('motorway_link', 'motorway'), 5), (('tertiary', 'motorway'), 4), (('path', 'tertiary'), 4), (('motorway_link', 'motorway_link'), 3), (('tertiary', 'motorway_link'), 3), (('motorway', 'secondary_link'), 3), (('footway', 'tertiary'), 3), (('unclassified', 'unclassified'), 2)]
barreras en calzada 76 Counter({'muro de campo': 76})
```

### 35. prueba_reacciones_agua_gpu.py — OK

```
{'flee': 10, 'pursue': 10, 'lines': 5, 'fleeLines': 5, 'fight': True}
REACCIONES AL AGUA OK
```

### 36. prueba_diario_gps_gpu.py — OK

```
{'available': True, 'tracks': True, 'reopened': True, 'cleared': True, 'completed': True}
SEGUIMIENTO DEL DIARIO OK
```

### 37. prueba_coromoto.py — OK

```
{'bridge': 91, 'crossings': [{'top': 8.364674440510408, 'bottom': 1.8646744405104076, 'gap': 6.5, 'upperSurface': 8.517099607755956, 'lowerSurface': 2.0169504367669884, 'lowerDeck': 1.9846744405103907, 'upperSeesTunnel': False}, {'top': 8.954006905798895, 'bottom': 2.454006905798895, 'gap': 6.5, 'upperSurface': 9.106396611681241, 'lowerSurface': 2.6069887510541014, 'lowerDeck': 2.574006905798882, 'upperSeesTunnel': False}]}
```

Fotos/archivos nuevos en `tests/shots/`: audit_barreras.json, audit_obstaculos.json, conduccion.json, faciles_aviones.jpg, faciles_cruce_brasil.jpg, faciles_plaza_sancristobal.jpg, faciles_rotonda_alto.jpg, faciles_telepisa.jpg, faros1437_apagados.jpg, faros1437_encendidos.jpg, fightgo.png, grandes_aeropuerto_depositos.jpg, grandes_aeropuerto_naves.jpg, grandes_aeropuerto_terminal.jpg, grandes_callejero_bencomo.jpg, grandes_guajara.jpg, grandes_obispado.jpg, grandes_tf13_alto.jpg, grandes_tf13_suelo.jpg, grandes_tranvia_alto.jpg, grandes_tranvia_cenital.jpg, grandes_tranvia_dentro.jpg, grandes_tranvia_trinchera.jpg, jugador_pie.jpg, jugador_pistola.jpg, jugador_punos.jpg, pelea_tamano.jpg, ready.png, recorte_barcelona.jpg, recorte_herradores.jpg, recorte_menceyes.jpg, recorte_nava_grimon.jpg, recorte_valle_tabares.jpg, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg, v077_adelantado_junta.jpg, v077_adelantado_suelo_junta.jpg, v077_adelantado_suelo_suelta.jpg, v077_adelantado_suelta.jpg, v077_alto_junta.jpg, v077_alto_suelta.jpg, v077_casco_junta.jpg, v077_casco_suelta.jpg, v077_constitucion_junta.jpg, v077_constitucion_suelta.jpg, v0781_escalera_abajo.jpg, v0781_galeria_baja.jpg, v0781_galeria_hacia_juego.jpg, v0781_juego_cerca.jpg, v0781_patio_desde_abajo.jpg, v0781_patio_desde_rellano.jpg, v078_herradores.jpg, v078_juego.jpg, v078_patio_alto.jpg, v078_patio_escalera.jpg, v078_patio_mural.jpg, v078_patio_suelo.jpg, v078_teide_dentro.jpg, v078_teide_entrada.jpg, v089_bencomo.jpg
