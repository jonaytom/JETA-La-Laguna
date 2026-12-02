# Pruebas 1.4.75 — 2026-12-02 02:53 — 43/46 OK

Listas: cambios, version. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 1434 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_arranque.py` | **OK** | 1 s |
| 2 | `prueba_bordes.py` | **OK** | 0 s |
| 3 | `prueba_conduccion_tuneles_puentes.py` | **OK** | 91 s |
| 4 | `prueba_parking_cristo.py` | **OK** (repetida aparte) | 66 s |
| 5 | `prueba_rompibles_1475.py` | **OK** | 0 s |
| 6 | `prueba_pendientes_faciles.py` | **OK** | 1 s |
| 7 | `prueba_grandes.py` | **OK** | 2 s |
| 8 | `prueba_078.py` | **FALLA** | 5 s |
| 9 | `prueba_trinidad.py` | **OK** | 1 s |
| 10 | `prueba_peds_suelo_1475.py` | **OK** | 0 s |
| 11 | `prueba_077.py` | **OK** | 1 s |
| 12 | `prueba_misiones_guardado.py` | **OK** | 17 s |
| 13 | `prueba_coche_y_boca.py` | **OK** | 1 s |
| 14 | `prueba_freno_mano.py` | **OK** | 0 s |
| 15 | `prueba_peralte.py` | **OK** | 0 s |
| 16 | `prueba_muerte_coche.py` | **OK** | 7 s |
| 17 | `prueba_danos_coche.py` | **OK** | 0 s |
| 18 | `prueba_trafico_1474.py` | **OK** | 0 s |
| 19 | `prueba_pasos.py` | **OK** | 2 s |
| 20 | `herramientas/foto_jugador.py` | **OK** | 0 s |
| 21 | `prueba_panel_controles.py` | **OK** | 11 s |
| 22 | `prueba_pelea_especiales.py` | **OK** | 14 s |
| 23 | `prueba_pelea_atras.py` | **OK** | 9 s |
| 24 | `prueba_bloqueo.py` | **OK** | 9 s |
| 25 | `prueba_076.py` | **OK** (repetida aparte) | 479 s |
| 26 | `prueba_079.py` | **OK** | 1 s |
| 27 | `prueba_futbol.py` | **OK** | 6 s |
| 28 | `prueba_baloncesto.py` | **OK** | 9 s |
| 29 | `prueba_084.py` | **OK** | 0 s |
| 30 | `prueba_082.py` | **OK** | 0 s |
| 31 | `prueba_083.py` | **OK** | 1 s |
| 32 | `prueba_085.py` | **OK** | 1 s |
| 33 | `prueba_persecuciones.py` | **OK** (repetida aparte) | 461 s |
| 34 | `prueba_diario.py` | **OK** | 0 s |
| 35 | `prueba_0851.py` | **OK** | 1 s |
| 36 | `prueba_obispo.py` | **OK** | 4 s |
| 37 | `prueba_guardar_cargar.py` | **OK** | 3 s |
| 38 | `prueba_mapa_reventon_1439_gpu.py` | **FALLA** (repetida aparte) | 63 s |
| 39 | `prueba_vestuario.py` | **OK** | 7 s |
| 40 | `prueba_motos_aparcadas_gpu.py` | **OK** (repetida aparte) | 63 s |
| 41 | `prueba_modelos_1438_gpu.py` | **OK** | 0 s |
| 42 | `prueba_luces_pasos_1437_gpu.py` | **FALLA** | 0 s |
| 43 | `audit_obstaculos.py` | **OK** | 0 s |
| 44 | `prueba_reacciones_agua_gpu.py` | **OK** | 0 s |
| 45 | `prueba_diario_gps_gpu.py` | **OK** | 0 s |
| 46 | `prueba_coromoto.py` | **OK** | 0 s |

## Detalle

**Archivos cambiados desde la última tanda de pruebas** (eligen las pruebas): `scripts/pruebas/categorias.json`, `scripts/pruebas/p75.txt`, `scripts/pruebas/r75.txt`, `scripts/publicar.log`, `src/03_collide.js`, `src/03b_rompibles.js`, `src/04_world.js`, `src/05e_street.js`, `src/05j_signals.js`, `src/05mm_milagrosa.js`, `src/05n_plazas.js`, `src/07_vehicles.js`, `src/09_peds.js`, `src/09b_combat.js`, `src/09i_agua.js`, `src/12_missions.js`, `src/12f_story2.js`, `src/12g_obispo.js`, `src/12k_agua.js`, `src/13_main.js`, `tests/herramientas/LEEME.md`, `tests/herramientas/sonda_choque_mobiliario.py`, `tests/herramientas/sonda_peds_suelo.py`, `tests/herramientas/sonda_punto_choque.py`, `tests/prueba_mapa_reventon_1439_gpu.py`, `tests/prueba_peds_suelo_1475.py`, `tests/prueba_rompibles_1475.py`

### 1. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 49, 'peor': 150, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 2. prueba_bordes.py — OK

```
{"inicio":[-1850,-300],"borde0":158.1,"ahora":[-1850,-300],"borde":158,"calle":25.9,"coche":false,"aviso":""}
{"inicio":[500,3950],"borde0":30,"ahora":[500,3950],"borde":30,"calle":7.3,"coche":false,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[1500,700],"borde0":305,"ahora":[1500,700],"borde":305,"calle":10,"coche":false,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[-300,1600],"borde0":900,"ahora":[-300,1600],"borde":900,"calle":64.2,"coche":true,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[2350,1500],"borde0":50,"ahora":[2351,1500],"borde":49,"calle":27.4,"coche":true,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"edificios_en_zonas_quitadas":3250}
```

### 3. prueba_conduccion_tuneles_puentes.py — OK

```
roads 141
failed 0 of 141 · conocidos 0
CONDUCCION OK
```

### 4. prueba_parking_cristo.py — OK (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'escalera': [161, -595], 'fin': [170, -590.6], 'sobre_suelo': -5.32, 'salio': False, 'stuck': {'at': [170.01, -590.57, -5.32], 'dbg': []}}, {'escalera': [219, -597], 'fin': [210, -601.2], 'sobre_suelo': -5.01, 'salio': False, 'stuck': {'at': [209.98, -601.17, -5.01], 'dbg': []}}])
--- repetida aparte:
shot ms 33.69999999925494
{"frame":1390,"calls":986,"triangles":11690641,"points":0,"lines":0} calls:986
{'escalera': [161, -595], 'fin': [144.8, -603.4], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
{'escalera': [219, -597], 'fin': [235.2, -588.3], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
coche {'rampa': [260, -552], 'hueco_min_techo': 2.08, 'profundidad': 5.4, 'en_sala': True, 'fin': [201, -582]}
coche {'rampa': [120, -640], 'hueco_min_techo': 2.08, 'profundidad': 5.6, 'en_sala': True, 'fin': [178, -610]}
```

### 5. prueba_rompibles_1475.py — OK

```
rompibles {'tipos': {'banco': 3977, 'terraza': 177, 'papelera': 4, 'senal': 1429}, 'bancos_puntas': [200, 200], 'lento': {'choca': True, 'v': 1.8, 'roto': False}, 'rapido': {'choca': False, 'v': 11.5, 'roto': True, 'danio': 1.5}, 'piezas_escondidas': 2, 'piezas_a_cero': 2, 'sin_choque': True, 'trozos_volando': 6, 'vuelve': True, 'senal': {'choque': True, 'roto': True, 'piezas': 3}, 'papelera': {'choque': True, 'roto': True, 'piezas': 1}}
PUNTAS OK · ROMPER OK · VUELVE OK · SEÑAL Y PAPELERA OK · errores []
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
recortados 6218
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
tranvia {'prof_600': 6.4, 'prof_400': 0, 'cubierta': 1, 'cortes': 1204, 'p520': [-282, 606], 'punto': [-307, 682], 'bajo_suelo': 6.3}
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

### 8. prueba_078.py — FALLA

```
pasajes {"hechos": [{"name": "", "x": 456.1740007076505, "z": 428.92684097599704, "len": 22.3, "ancho": 2.6, "y": -35}, {"name": "", "x": 257.14375416438077, "z": 1082.2225494592053, "len": 11.2, "ancho": 2.6, "y": -40.3}, {"name": "", "x": 251.25, "z": 1088.75, "len": 6.4, "ancho": 2.6, "y": -40.2}, {"name": "", "x": 245.98841062975754, "z": 1093.5813623173508, "len": 7.9, "ancho": 2.6, "y": -40}, {"name": "", "x": 276.6701233150776, "z": 1056.9134720601267, "len": 24.2, "ancho": 2.6, "y": -41.2}, {"name": "", "x": 267.5, "z": 1070, "len": 7.8, "ancho": 2.6, "y": -40.7}, {"name": "", "x": 237.9345819323408, "z": 1052.098127101489, "len": 18.3, "ancho": 2.6, "y": -40.9}, {"name": "", "x": 245, "z": 1041.25, "len": 7.6, "ancho": 2.6, "y": -41.1}, {"name": "", "x": 250.75, "z": 1032.5, "len": 13.3, "ancho": 2.6, "y": -41.4}, {"name": "", "x": 257.75, "z": 1021.75, "len": 12.3, "ancho": 2.6, "y": -41.8}, {"name": "", "x": 268.5, "z": 1005, "len": 27.5, "ancho": 2.6, "y": -42.3}, {"name": "", "x": 322.75, "z": 997.75, "len": 4.3, "ancho": 2.6, "y": -44.4}, {"name": "", "x": 319, "z": 1000.75, "len": 5.3, "ancho": 2.6, "y": -44.2}, {"name": "", "x": 312, "z": 1006.75, "len": 13.1, "ancho": 2.6, "y": -43.7}, {"name": "", "x": 306, "z": 1012.25, "len": 3.2, "ancho": 2.6, "y": -43.3}, {"name": "", "x": 303.25, "z": 1016, "len": 6.1, "ancho": 2.6, "y": -43.1}, {"name": "", "x": 299.75, "z": 1021, "len": 6.1, "ancho": 2.6, "y": -42.8}, {"name": "", "x": 294.8380421967213, "z": 1028.76992967213
andando arriba [{'a': [-177, -60], 'llega': False, 'cerca': [['circ', -176, -62.7, 0.3], ['circ', -175.7, -62.4, 0.3], ['circ', -175.4, -62.2, 0.3], ['circ', -175.1, -61.9, 0.3], ['circ', -175, -63.9, 0.14], ['circ', -173.2, -62.9, 0.14]], 'falta': 3.3, 'y': 2.64, 'bajo': False, 'camY': 5.32, 'techo': None, 'donde': [-174.7, -62.4], 'delante': []}, {'a': [-168, -54], 'llega': True, 'cerca': None, 'falta': 0.9, 'y': 2.49, 'bajo': False, 'camY': 5.17, 'techo': None, 'donde': [-168.7, -54.5], 'delante': None}]
camara bajo techo [(4.95, 5.249002879262825)]
bajando [([-174.9, -38.9], True, 1.79, False, 4.8), ([-176.9, -34.6], True, 1.56, False, 7.12), ([-173.6, -31.4], True, 1.47, False, 9.75), ([-173.5, -30.1], True, 1.43, False, 9.71), ([-173.6, -29.5], True, 1.41, False, 9.69), ([-173.7, -28.9], True, 1.14, True, 9.42), ([-173.9, -28.3], True, 0.61, True, 8.61), ([-174.2, -27.7], True, -0.07, True, 7.82), ([-174.6, -27.2], True, -0.34, True, 7.66), ([-175, -26.7], True, -0.86, True, 7), ([-175.5, -26.3], True, -1.03, True, 6.78), ([-176, -25.9], True, -1.64, True, 6.3), ([-176.6, -25.6], True, -1.82, True, 6.01), ([-177.1, -25.4], True, -2.28, True, 5.49), ([-177.8, -25.2], True, -2.6, True, 5.35), ([-178.4, -25.1], True, -3.07, True, 4.78), ([-178.7, -25.1], True, -3.22, True, 4.57), ([-180.9, -25.8], True, -3.67, True, -0.82), ([-184, -19], True, -3.67, True, -0.82), ([-188, -9], True, -3.67, True, -0.82), ([-215.2, 53.3], True, -3.55, False, -0.57)]
patio {'x': -179, 'z': -30, 'r': 6.3, 'yU': 1.33, 'yL': -3.77, 'escaleras': 2, 'peldanos': 28, 'galeria_baja': 86.2, 'salida': [-215, 53]} bajada maxima entre puntos 0.68 llega abajo True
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
PRUEBA 078 FALLA
```

### 9. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=alta:35796']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=alta:35796']]}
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

### 11. prueba_077.py — OK

```
juntado {'stats': {'sueltas': 7164, 'juntadas': 6134, 'mallas': 1726, 'ms': 128, 'no': {'grupo con nombre': 4800, 'pieza singular': 14, 'varios materiales': 19, 'userData': 525, 'onBeforeRender': 1}, 'ejemplos': {'pieza singular': [[0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry']], 'varios materiales': [[2269, 3389, 'BoxGeometry'], [2238, 3460, 'CylinderGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry']], 'userData': [[-399, 749, 'BoxGeometry'], [-399, 749, 'BoxGeometry'], [-399, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry']], 'onBeforeRender': [[-147, -618, 'ShapeGeometry']]}, 'ultimoId': 26608}, 'fusion': 1726, 'celdas': 3993, 'lod': 10379, 'peatones_enteros': 20}
distancia {'cerca': [63, 63], 'lejos': [0, 6613], 'niebla': 1425}
aparcados {'grupos': 0, 'coches': 6890, 'instanciados': True, 'escala_antes': 1, 'escala_despues': 0, 'color': True, 'shaders_rotos': 0}
carga total 30031 ms; plazas [125] aparcados [1303]
junta piezas 6125
foto v077_adelantado_junta
foto v077_adelantado_suelo_junta
foto v077_casco_junta
foto v077_alto_junta
foto v077_constitucion_junta
suelta piezas 6125
foto v077_adelantado_suelta
foto v077_adelantado_suelo_suelta
foto v077_casco_suelta
foto v077_alto_suelta
foto v077_constitucion_suelta
errores [] shader []
PRUEBA 077 OK
```

### 12. prueba_misiones_guardado.py — OK

```
a mitad: {"act":"Atraco en la farmacia","m":{"v":4,"story":6,"skip":[],"storyDone":false,"side":0,"sideOpen":false,"obispo":0,"torneo":0,"copa":0,"secreta":0,"carreras":0,"log":{"Atraco en la farmacia":[["Rayco «El Blanco»","«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»",1796178730481],["El Chopa","Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.",1796178730515],["Rayco «El Blanco»","«Mmm... radio... ¡brrr!... farmacia... atraco... ¡ahora!»",1796178730547],["Radio de la Local (en el escáner de El Blanco)","Atraco en curso en Guacimara C. Hernandez. Dos individuos. Todas las patrullas ocupadas en las fiestas.",1796178730575],["El Chopa","Nadie va a ir... Vamos nosotros. Una banda que defiende su barrio. ¡Al lío!",1796178730603],["Ladrón con pasamontañas","¿Y tú quién eres, el de la nariz? ¡Esto no va contigo, pibe!",1796178730680],["El Chopa","Suelta la caja de las tiritas y ven p'acá.",1796178730722],["Ladrón (en el suelo)","¡Ay, ay! ¡Vale, vale, me rindo! Pero mi colega ya se va con la caja...",1796178738481]]},"gang":{"formed":false,"name":"","members":[],"casa":{"intro":false,"owned":[],"rent":null,"day":1,"lastTod":12.035999999999948},"arcade":{"scores":{},"bought":[],"console":false,"invited":false},"obispoIntro":false},"active":"Atraco en la farmacia"},"blips":2,"lawful":true,"tg":0,"dlg":false,"toast":"Lo tienes todo en el diario: J"}
cargada: {'act': None, 'm': {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 0, 'sideOpen': False, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {'Atraco en la farmacia': [['Rayco «El Blanco»', '«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»', 1796178730481], ['El Chopa', 'Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.', 1796178730515], ['Rayco «El Blanco»', '«Mmm... radio... ¡brrr!... farmacia... atraco... ¡ahora!»', 1796178730547], ['Radio de la Local (en el escáner de El Blanco)', 'Atraco en curso en Guacimara C. Hernandez. Dos individuos. Todas las patrullas ocupadas en las fiestas.', 1796178730575], ['El Chopa', 'Nadie va a ir... Vamos nosotros. Una banda que defiende su barrio. ¡Al lío!', 1796178730603], ['Ladrón con pasamontañas', '¿Y tú quién eres, el de la nariz? ¡Esto no va contigo, pibe!', 1796178730680], ['El Chopa', "Suelta la caja de las tiritas y ven p'acá.", 1796178730722], ['Ladrón (en el suelo)', '¡Ay, ay! ¡Vale, vale, me rindo! Pero mi colega ya se va con la caja...', 1796178738481]]}, 'gang': {'formed': False, 'name': '', 'members': [], 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 1, 'lastTod': 12.037111111111058}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}, 'obispoIntro': False, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False}, 'active': None}, 'blips': 2, 'lawful': False, 'tg': 0, 'dlg': False, 'toast': 'La misión «Atraco en la farmacia» se guardó a medias: empieza de nuevo en su círculo'}
1 guardar a mitad: OK (coches de misión sueltos: 0)
tras fallar: {'act': None, 'm': {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 0, 'sideOpen': False, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {'Atraco en la farmacia': [['Rayco «El Blanco»', '«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»', 1796178743902], ['El Chopa', 'Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.', 1796178743932]]}, 'gang': {'formed': False, 'name': '', 'members': [], 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 1, 'lastTod': 12.041555555555496}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}, 'obispoIntro': True, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False}, 'active': None}, 'blips': 2, 'lawful': False, 'tg': 0, 'dlg': True, 'toast': 'prueba de reintento'}
2 reintentar: OK Atraco en la farmacia
3 partida antigua: OK {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 1, 'sideOpen': True, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {}, 'gang': {'formed': True, 'name': 'Los Chopas', 'members': ['boca'], 'obispoIntro': True, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 0, 'lastTod': 12.043999999999937}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}}, 'active': None}
4 orden por zonas (partida de antes): OK {'sig': 'Los bancos del Adelantado', 'skip': ['El carterista del Cristo', 'Baches en la Vía de Ronda'], 'sig2': 'Los bancos del Adelantado', 'skip2': ['El carterista del Cristo', 'Baches en la Vía de Ronda']}
ERRORES JS: []
CONTINUIDAD OK
```

### 13. prueba_coche_y_boca.py — OK

```
{"modelo":"JTM H4","t0a100":"3.4","punta":"207","maxV":"232","boca":["-531.4","-351.8"],"inicio":["-532.0","-353.7"],"coords":"X -730 · Y 0 · 558 m"}
```

### 14. prueba_freno_mano.py — OK

```
sin freno de mano {'derrape_1s': 0, 'kmh_1s': 52, 'giro_1s_grados': 83, 'derrape_final': 0, 'kmh_3s': 36, 'giro_3s_grados': 261, 'derrape_max_grados': 0}
con freno de mano {'derrape_1s': 56, 'kmh_1s': 37, 'giro_1s_grados': 145, 'derrape_final': 90, 'kmh_3s': 7, 'giro_3s_grados': 184, 'derrape_max_grados': 90}
toque de 0,5 s y suelta {'derrape_1s': 39, 'kmh_1s': 37, 'giro_1s_grados': 144, 'derrape_final': 0, 'kmh_3s': 51, 'giro_3s_grados': 228, 'derrape_max_grados': 39}
OK
```

### 15. prueba_peralte.py — OK

```
{'pendLat': '71%', 'ruedas_altura_eje_sobre_suelo': [0.48, 0.48, 0.48, 0.48], 'dif': 0}
{'pendLat': '67%', 'ruedas_altura_eje_sobre_suelo': [0.48, 0.48, 0.48, 0.48], 'dif': 0}
{'pendLat': '67%', 'ruedas_altura_eje_sobre_suelo': [0.48, 0.48, 0.48, 0.48], 'dif': 0}
{'pendLat': '64%', 'ruedas_altura_eje_sobre_suelo': [0.48, 0.48, 0.48, 0.48], 'dif': 0}
{'pendLat': '54%', 'ruedas_altura_eje_sobre_suelo': [0.48, 0.48, 0.48, 0.48], 'dif': 0}
{'pendLat': '51%', 'ruedas_altura_eje_sobre_suelo': [0.48, 0.48, 0.48, 0.48], 'dif': 0}
```

### 16. prueba_muerte_coche.py — OK

```
t 0 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 1 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 2 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 3 {"st":"play","dead":false,"car":false,"hp":100}
t 4 {"st":"play","dead":false,"car":false,"hp":100}
t 5 {"st":"play","dead":false,"car":false,"hp":100}
ERR []
```

### 17. prueba_danos_coche.py — OK

```
daños {'sano': 1, 'tocado': 0.8, 'casi': 0.1, 'humo': 10, 'fuego': 9, 'aviso': '¡El motor está ardiendo! Sal del coche', 'explota': True, 'dano': 42}
DAÑOS OK
```

### 18. prueba_trafico_1474.py — OK

```
tráfico {'estrecha': {'ancho': 3.2, 'carril': 0.4}, 'ancha': {'ancho': 11.7, 'carril': 1.6}, 'giro': {'muestras': 17042, 'peor_frente_al_limite': 1}}
CARRIL OK · GIRO EN ARCO OK
```

### 19. prueba_pasos.py — OK

```
trote clip Jog_Fwd_Loop vel 4.3 pasos 11 en 4.32 s -> 2.55 pasos/s lados [-1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1] intervalos (ms) [383, 400, 383, 400, 383, 400, 383, 400, 383, 383] desfase hasta el apoyo (ms) [-17, 0, -17, -17, -17, -17, -17, -17, -17, -17, -17]
sprint clip Sprint_Loop vel 7.4 pasos 13 en 4.32 s -> 3.01 pasos/s lados [-1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1] intervalos (ms) [417, 367, 317, 250, 417, 367, 317, 250, 433, 350, 317, 250] desfase hasta el apoyo (ms) [83, 67, -33, 67, 83, 67, -33, 67, 83, 50, -17, 67, 83]
andar clip Walk_Loop vel 1.6 pasos 7 en 4.32 s -> 1.62 pasos/s lados [-1, 1, -1, 1, -1, 1, -1] intervalos (ms) [550, 567, 567, 567, 550, 567] desfase hasta el apoyo (ms) [-33, -33, -33, -33, -33, -33, -33]
muestras listas: True
reproducción sin errores
```

### 20. herramientas/foto_jugador.py — OK

```
de pie [["CylinderGeometry",0.33,1.02,0.19,"lowerarm_l"],["CylinderGeometry",0.36,1.03,0.19,"lowerarm_l"]]
puños apuntando [["CylinderGeometry",0.32,0.93,0.04,"lowerarm_l"],["CylinderGeometry",0.35,0.93,0.05,"lowerarm_l"]]
pistola apuntando [["CylinderGeometry",0.33,0.95,0.01,"lowerarm_l"],["CylinderGeometry",0.36,0.96,0.02,"lowerarm_l"]]
```

### 21. prueba_panel_controles.py — OK

```
true
{"ph":"ready","b":"","pt":130}
{"ph":"intro","b":"FIGHT!","pt":104}
{"ph":"fight","b":"","pt":120}
teclas {"walk":0,"jump":true,"jab":true,"kick":true}
TECLAS OK
```

### 22. prueba_pelea_especiales.py — OK

```
true
{"ph":"fight","ev":{"walk":0},"ay":166}
gofio OK {"walk":13.299999999999997,"gofio":true}
teide OK {"walk":26.999999999999996,"gofio":true,"teide":true}
gancho OK {"walk":26.999999999999996,"gofio":true,"teide":true,"gancho":true}
pastor OK {"walk":26.999999999999996,"gofio":true,"teide":true,"gancho":true,"pastor":true}
ESPECIALES OK
```

### 23. prueba_pelea_atras.py — OK

```
{"sep":130,"fase":"fight"}
sin ataque, atrás 1 s: se mueve 78.0 px
{"bloqueado":true,"vida":95}
snap pelea_tamano
```

### 24. prueba_bloqueo.py — OK

```
true
{"ph":"fight","ev":{"walk":374.40000000000197},"hp":100,"dir":1}
```

### 25. prueba_076.py — OK (repetida aparte)

```
En la carga compartida falló por:
V076 FALLA
--- repetida aparte:
shot ms 34.0
{"frame":1390,"calls":987,"triangles":12087754,"points":0,"lines":0} calls:987
rifle {'diag': {'h': 0, 'yaw': 0, 'jugador': [-758, -364], 'fuego': [-758, -356.5], 'gota_v': [-0.1, -2.3, 12.8], 'charcos': [[0.5, 7.1]], 'apuntando': False, 'mano': [-0.05, 8.14, 0.22]}, 'gotas': 43, 'charcos': 2, 'fuego_apagado': True, 'agua': [100, 92], 'hud': 'RIFLE DE AGUA 93%\nTAB / 1: puños'}
foto v076_rifle
armas {'ciclo': ['pistola', 'rifle', 'puños', 'pistola'], 'fuentes': 39, 'lleno': 100, 'jugueterias': ['Juguetes Sabelotodo', 'Juguetes Baobabito', 'Juguetería Lífer', 'Juguetes Somos'], 'cerrada': '', 'abierta': '<kbd>E</kbd> Entrar: Juguetes Sabelotodo (juguetería)'}
mojado {'persigue': True, 'pelea': True, 'mision': False}
maleantes {'habla': True, 'linea': 'Sastrón (por el móvil): Chopa, ahora que sabes repartir, te cuento un ', 'visto': True}
misión del rifle en la historia 18
blanco 1 {'act': 'El rifle de agua', 'jug': True, 'goal': [-616.5077575131545, -304.15476726278905, 2.2]}
blanco 2 {'paso': 6, 'diana': True}
foto v076_boca_papa
blanco fin {'act': None, 'rifleTut': True}
misiones {'secreta': ['Tostón, de la Secreta', 'Contenedores en llamas', 'El partido amañado', 'Triple en la cancha', 'Al pirómano, agua', 'Operación Gofio Blanco'], 'carreras': ['Duelo nocturno en Los Rodeos', 'Contrarreloj por el casco', 'Gran Premio de La Laguna'], 'obispo': ['Un partido por la Catedral', 'Un partido por La Concepción', 'El torneo de la parroquia', 'El clásico de las cofradías', 'Fuego en la ermita', 'La carrera de los sacristanes', 'Curas contra concejales', 'El ladrón del cepillo'], 'tostón': [1310, 1585]}
foto v076_secreta
  empieza ['secreta', 0, 'Tostón, de la Secreta', 'sin círculo', '{"activa":null,"estado":"siguiente,pendiente,pendiente,pendiente,pendiente,pendiente","bloqueada":false,"colores":["#b388ff","#ff5fa2","#00e5ff"],"estadoJuego":"play"}']
  empieza ['secreta', 1, 'Contenedores en llamas', 'sin círculo', '{"activa":null,"estado":"hecha,siguiente,pendiente,pendiente,pendiente,pendiente","bloqueada":false,"colores":["#b388ff","#ff5fa2","#00e5ff"],"estadoJuego":"play"}']
  empieza ['secreta', 2, 'El partido amañado', 'sin círculo', '{"activa":null,"estado":"hecha,hecha,siguiente,pendiente,pendiente,pendiente","bloqueada":false,"colores":["#b388ff","#ff5fa2","#00e5ff"],"estadoJuego":"play"}']
  empieza ['secreta', 3, 'Triple en la cancha', 'sin círculo', '{"activa":null,"estado":"hecha,hecha,hecha,siguiente,pendiente,pendiente","bloqueada":false,"colores":["#b388ff","#ff5fa2","#00e5ff"],"estadoJuego":"play"}']
  empieza ['secreta', 4, 'Al pirómano, agua', 'sin círculo', '{"activa":null,"estado":"hecha,hecha,hecha,hecha,siguiente,pendiente","bloqueada":false,"colores":["#b388ff","#ff5fa2","#00e5ff"],"estadoJuego":"play"}']
  empieza ['secreta', 5, 'Operación Gofio Blanco', 'sin círculo', '{"activa":null,"estado":"hecha,hecha,hecha,hecha,hecha,siguiente","bloqueada":false,"colores":["#b388ff","#ff5fa2","#00e5ff"],"estadoJuego":"play"}']
  empieza ['carreras', 0, 'Duelo nocturno en Los Rodeos', 'Duelo nocturno en Los Rodeos', True]
  empieza ['carreras', 1, 'Contrarreloj por el casco', 'Contrarreloj por el casco', True]
  empieza ['carreras', 2, 'Gran Premio de La Laguna', 'Gran Premio de La Laguna', True]
  empieza ['obispo', 4, 'Fuego en la ermita', 'Fuego en la ermita', True]
  empieza ['obispo', 5, 'La carrera de los sacristanes', 'La carrera de los sacristanes', True]
  empieza ['obispo', 6, 'Curas contra concejales', 'Curas contra concejales', True]
  empieza ['obispo', 7, 'El ladrón del cepillo', 'El ladrón del cepillo', True]
parkings [{'trinidad_tramos': 7, 'largo': 439, 'fondo': ['-14.2', '-13.2']}, {'sala': 'Parking del Cristo', 'frena': 1, 'de': 12}, {'sala': 'Parking Trinidad', 'frena': 1, 'de': 12}, {'sala': 'Parking Trinidad', 'frena': 1, 'de': 12}]
foto v076_cristo_escalera_abajo
foto v076_trinidad_parking
Ríos Tejera [-1513, -587]
foto v076_rios_tejera
foto v076_trinchera_campus
foto v076_rampa_cristo
errores JS []
V076 OK
```

### 26. prueba_079.py — OK

```
rifle sin apuntar {'mano_dcha': 0.121, 'mano_izq': 0.037, 'angulo_antebrazo': 24}
foto v079_rifle_llevar
rifle apuntando {'mano_dcha': 0.121, 'mano_izq': 0.036, 'angulo_antebrazo': 36}
foto v079_rifle_apuntar
foto v079_rifle_apuntar_lado
RIFLE OK
saque de centro {'saque': 'centro', 'dist_rival': 6}
palomitas {'frames_en_palomita': 72, 'paradas': 7, 'marcador': [1, 3]}
tiro a tope de cerca {'D': 8, 'z_en_la_linea': 2.28, 'gol': False} de lejos {'D': 27, 'z_en_la_linea': 1.18, 'gol': True}
regate {'regate': True, 'sigue_con_balon': True}
portero sale a por el balón {'portero_la_quita': True, 'frames': 63, 'gol': 0}
FUTBOL saque True palomitas True fuerza True regate True
foto v079_mate_m360_0
foto v079_mate_m360_1
foto v079_mate_m360_2
foto v079_mate_m360_3
foto v079_mate_molino_0
foto v079_mate_molino_1
foto v079_mate_molino_2
foto v079_mate_molino_3
foto v079_mate_espaldas_0
foto v079_mate_espaldas_1
foto v079_mate_espaldas_2
foto v079_mate_espaldas_3
foto v079_mate_piernas_0
foto v079_mate_piernas_1
foto v079_mate_piernas_2
foto v079_mate_piernas_3
mates {'m360': {'marcador': [2, 0]}, 'molino': {'marcador': [4, 0]}, 'espaldas': {'marcador': [6, 0]}, 'piernas': {'marcador': [8, 0]}}
pase largo {'altura_max': 3.42, 'recibe': True}
combos de la CPU buena {'combos_cpu': 10, 'marcador': [22, 37]}
BASKET OK
foto v079_mapa_grande
errores []
PRUEBA 079 OK
```

### 27. prueba_futbol.py — OK

```
foto futbol_partido
cpu {'ph': 'end', 'sc': [0, 1], 'golden': False}
resultado {"won":false,"score":[0,1]}
PARTIDO CPU OK
partido fácil 1 [4, 0]
partido fácil 2 [7, 1]
partido fácil 3 [8, 1]
equilibrio primer partido [19, 2] OK
tras moverse 1
tras correr 2
tras pasar 3
tras chutar 4
tras gol 5 marcador [1,0]
tutorial completo True
foto futbol_tutorial
clic izquierdo {'shot': True}
clic derecho {'pass': True}
RATÓN OK
campos {'campos': 73, 'puertas': 12, 'enEdificio': [], 'obispo': {'id': 'f62', 'label': 'el campo de fútbol', 'kind': 'f7', 'gate': 'court', 'dist': 666}}
entrada detectada f62
activa Un partido por La Concepción
partido en marcha True
estado obispo 2 futbolTut True
errores JS []
FUTBOL OK
```

### 28. prueba_baloncesto.py — OK

```
foto basket_inicio
foto basket_partido
cpu {'ph': 'play', 'sc': [7, 4], 'clock': 0.36666666666765635, 'golden': False}
resultado {"won":true,"score":[7,4]}
PARTIDO CPU OK
partido fácil 1 [17, 2]
partido fácil 2 [8, 0]
partido fácil 3 [15, 2]
equilibrio primer partido [40, 4] OK
jugadores dibujados 96
snap baloncesto_tamano
clic derecho {"ev":{"pass":true},"mode":"pass"}
clic izquierdo {"ev":{"green":true,"shot":true},"mode":"air"}
foto basket_zoom
RATÓN OK
tras moverse 1
tras correr 2
tras pasar 3
tras recibir 4
tras tirar 5
tras combo 6
foto basket_tutorial
tutorial 99
TUTORIAL OK
cambio de defensor -> BOCA PAPA
fin {"won":true,"score":[9,2]} estado play
errores JS []
BALONCESTO OK
```

### 29. prueba_084.py — OK

```
equipos {'abre': True, 'n': 6, 't0': ['EL CHOPA', 'COCO', 'BOCA PAPA'], 't1': ['EL MÁS ALTO', 'EL PIBE', 'EL LARGO']}
EQUIPOS OK
partido {'marcador': [9, 2], 'pases': 16, 'con_balon': ['EL CHOPA', 'EL PIBE', 'BOCA PAPA', 'EL MÁS ALTO', 'COCO', 'EL LARGO'], 'marcas_distintas': True, 'movidos': [20.6, 17.8, 18.6, 14.3, 19.2, 15.9]}
foto v084_basket3x3
PARTIDO OK
errores []
PRUEBA 084 OK
```

### 30. prueba_082.py — OK

```
juguetería {'hay': True, 'tienda': 'Juguetes Sabelotodo', 'opcion': 0, 'abre': True}
foto v082_titulo
vista a los 9 s demo
foto v082_demo
foto v082_records
moneda {'creditos': 1, 'modo': 'play', 'fase': 'select', 'elegido': 1}
foto v082_elegir
guerrero {'heroe': 'pastor', 'fase': 'intro'}
TIENDA OK
controles {'anda': 39, 'alto': 37, 'corre': 'run', 'pelea': True, 'combo': {'vida': 3, 'max': 8, 'estado': 'fall'}}
foto v082_pelea
magia {'estado': 'magic', 'zurrones': 0, 'tocados': 2, 'enemigos': 2}
foto v082_magia
lagarto {'monta': True, 'cola': 'bite', 'mordisco': True, 'salto': 'whip', 'avanza': 40}
golpes nuevos {'patada': 'dash', 'alto_patada': 16, 'flip': {'estado': 'flip', 'alto': 24, 'detras': True, 'tumbado': True, 'dano': 4}}
foto v082_lagarto
CONTROLES OK
foto v082_fase1
foto v082_fase2
foto v082_fase3
foto v082_fase4
foto v082_fase5
foto v082_fase6
foto v082_fase7
recorrido [{'estado': {'p': [259, 21, 'walk', 1, 0], 'lock': 0, 'E': [], 'teclas': ['vR']}, 'fase': 1, 'heroe': 'pastor', 'avance': 0.95, 'jefe': True, 'pasada': True, 'segundos': 97, 'puntos': 10660}, {'estado': {'p': [259, 19, 'walk', 1, 0], 'lock': 0, 'E': [], 'teclas': ['vR']}, 'fase': 2, 'heroe': 'pastor', 'avance': 0.96, 'jefe': True, 'pasada': True, 'segundos': 89, 'puntos': 11780}, {'estado': {'p': [259, 19, 'walk', 1, 0], 'lock': 0, 'E': [], 'teclas': ['vR']}, 'fase': 3, 'heroe': 'pastor', 'avance': 0.96, 'jefe': True, 'pasada': True, 'segundos': 112, 'puntos': 14310}, {'estado': {'p': [248, 18, 'walk', 1, 0], 'lock': 0, 'E': [], 'teclas': ['vR']}, 'fase': 4, 'heroe': 'mencey', 'avance': 0.96, 'jefe': True, 'pasada': True, 'segundos': 105, 'puntos': 13680}, {'estado': {'p': [259, 18, 'walk', 1, 0], 'lock': 0, 'E': [], 'teclas': ['vR']}, 'fase': 5, 'heroe': 'mencey', 'avance': 0.96, 'jefe': True, 'pasada': True, 'segundos': 87, 'puntos': 15470}, {'estado': {'p': [259, 20, 'walk', 1, 0], 'lock': 0, 'E': [], 'teclas': ['vR']}, 'fase': 6, 'heroe': 'mirla', 'avance': 0.96, 'jefe': True, 'pasada': True, 'segundos': 164, 'puntos': 16130}, {'estado': {'p': [259, 18, 'walk', 1, 0], 'lock': 0, 'E': [], 'teclas': ['vR']}, 'fase': 7, 'heroe': 'mencey', 'avance': 0.96, 'jefe': True, 'pasada': True, 'segundos': 134, 'puntos': 32870}]
FASES OK
fin de partida {'m1': 'name', 'm2': 'name'}
foto v082_records_nuevo
RECORDS OK
errores []
PRUEBA 082 OK
```

### 31. prueba_083.py — OK

```
casas {'casas': ['herradores', 'sanagustin', 'viana', 'adelantado'], 'inmo': True, 'cerrada': True, 'puertas': [['herradores', -1, 87], ['sanagustin', -4, -226], ['viana', 89, -246], ['adelantado', 193, 19]]}
CASAS OK
inmobiliaria {'aviso': '<kbd>E</kbd> Entrar: Inmobiliaria Pisos Chachi (pisos en alquiler y en venta)', 'alquilado': True, 'dinero': 4750, 'hasta': 8, 'dia': 1}
ALQUILER OK
casa por dentro {'dentro': 'herradores', 'sin': '<kbd>E</kbd> La tele · sin consola (la GOFIO-8 se vende en las jugueterías)', 'con': '<kbd>E</kbd> Encender la consola GOFIO-8'}
foto v083_casa
foto v083_consola_menu
consola {'abre': True, 'm0': 'menu'} {'sel': 1, 'm1': 'attract', 'm2': 'menu'}
CONSOLA OK
cama {'aviso': '<kbd>E</kbd> Dormir hasta mañana y guardar la partida', 'hora': 8, 'salud': 100, 'dia': 2}
CAMA OK
tienda, guardar y leyenda {'fuera': True, 'consola_en_tienda': True, 'kept': {'casa': True, 'consola': True, 'invitado': True, 'cartuchos': 2}, 'ley': 'Rutas y avisosTúDestino GPSRuta GPSRuta de misiónObjetivo activoTrazado de misiónControles de misiónFugitivoPolicíaMaleanteLugaresComidaEntradaJugueteríaCasa de El Blanco · BencomoBar con GUFOInmobiliaria Pisos ChachiTu viviendaLíneas de misión abiertasHistoriaEl CanariónEl ObispoCopa Laguna'}
TIENDA/GUARDAR/LEYENDA OK
errores []
PRUEBA 083 OK
```

### 32. prueba_085.py — OK

```
consola {'hay': True, 'modo': 'ext', 'abierta': True, 'vista': 'pick', 'estado': 'arcade'}
foto v086_elige
selecciones {'b': [['ESP', 0.72], ['USA', 0.78], ['SRB', 0.7], ['FRA', 0.68], ['LTU', 0.64], ['ARG', 0.64], ['ALE', 0.66], ['ITA', 0.6]], 'f': [['ESP', 0.72], ['BRA', 0.7], ['ARG', 0.71], ['ITA', 0.62], ['ALE', 0.66], ['FRA', 0.7], ['POR', 0.66], ['URU', 0.6]]}
ELIGE OK
foto v086_cuadro
cuadro {'sel': 0, 'vista': 'round', 'yo': 'ESPAÑA'} partido {'espera': True, 'abierta': True, 'juega': True, 'n': 6, 'mia': 'c8102e', 'rival': 'f2f2f2'} equipaciones {'uru': '#f2f2f2', 'choques': []}
PARTIDO OK
rondas [{'v': 'result', 'r': 0, 'espera': False, 'estado': 'arcade', 'pausa': 'none'}, {'v': 'round', 'r': 1}, {'v': 'result', 'r': 1, 'espera': False, 'estado': 'arcade', 'pausa': 'none'}, {'v': 'result', 'r': 2, 'espera': False, 'estado': 'arcade', 'pausa': 'none'}]
foto v086_resultado
foto v086_campeones
foto v086_tabla
campeón {'v1': 'champ'} {'v2': 'name', 'v3': 'table', 'tabla': ['JNY', 'ESPAÑA', 1], 'ganados': 1}
CAMPEON OK
furbito {'m1': 'menu', 'juega': True, 'n': 12, 'nombres': ['BRASIL', 'URUGUAY'], 'espera': True}
foto v086_furbito
eliminados {'v': 'result', 'gano': False, 'luego': 'pick', 'estado': 'arcade'}
FURBITO OK
juguetería {'vende': True} {'torneo': True, 'todos': 5} ¡SUPERFRIKI JUGÓN!
SUPERFRIKI OK
errores []
PRUEBA 085 OK
```

### 33. prueba_persecuciones.py — OK (repetida aparte)

```
En la carga compartida falló por:
PERSECUCIONES FALLA
--- repetida aparte:
shot ms 13.100000001490116
{"frame":1390,"calls":987,"triangles":11834045,"points":0,"lines":0} calls:987
[6] Atraco en la farmacia: a pie: a 5 m, recorre 0 m en 3 s, salto máx 0.29 m OK
[8] Los bancos del Adelantado: a pie: a 6 m, recorre 15 m en 3 s, salto máx 0.18 m OK
[10] El carterista del Cristo: a pie: a 7 m, recorre 10 m en 3 s, salto máx 0.17 m OK
[12] El rally de La Esperanza: coche: a 10 m, recorre 0 m en 3 s, salto máx 0.00 m OK
[14] Escolta a la guagua del Romero: coche: a 4 m, recorre 0 m en 3 s, salto máx 0.00 m OK
[15] La guagua de la broma: coche: a 1420 m, recorre 7 m en 3 s, salto máx 0.15 m OK
[16] Grafiteros en el tranvía: a pie: a 6 m, recorre 15 m en 3 s, salto máx 0.17 m OK | a pie: a 10 m, recorre 10 m en 3 s, salto máx 0.17 m OK
[17] Noche en el aeropuerto: coche: a 21 m, recorre 24 m en 3 s, salto máx 0.50 m OK
PERSECUCIONES OK
```

### 34. prueba_diario.py — OK

```
activa Una botella para Coco
abierto True misiones 17
detalle Una botella para Coco | Historia · Te la da Coco · En curso | ➜ Busca a Coco junto a el Café Brasilito | De lo más reciente a lo primero |  | Coco: Mira, yo no hablo con la garganta seca. Tráeme una botella de Ron Arrecostao de Café Brasilito, la que tiene la puerta abierta. Y de las grandes. |  | C
lineas guardadas 3
historia tras reiniciar 0
cerrado True estado play
errores JS []
DIARIO OK
```

### 35. prueba_0851.py — OK

```
esc {'antes': 'none', 'enJuego': 'attract', 'tras1': {'mode': 'menu', 'running': True}, 'fuera': True, 'estado': 'play', 'pausa': 'none'}
ESC OK
basket {'pasa': 'pass', 'humano': ['COCO'], 'antes': 'EL CHOPA'}
RECIBIR OK
persecución {'normal': 154.2781446117834, 'huye': 191.0860238371533}
PERSECUCION OK
canchas {'n': 139, 'choques': [], 'junto': [['fs', -163, -458]]}
CANCHAS OK
ayuda A GOLPE: f_punch  B SALTO/VARA: f_kick  ↓ AGACHARSE / PICADO PIEDRA/MONEDA: b_pass  exit SALIR
PICADO OK
foto v0851_marcos_0
foto v0851_marcos_1
foto v0851_marcos_2
foto v0851_marcos_3
foto v0851_marcos_4
vias_elevadas []
arriba [{"at": [-60, -230], "nombre": "Head", "c": [-60, -230], "y": [44.2, 44.5], "t": [0.2, 0.2, 0.2], "mat": "1a1410"}, {"at": [-60, -230], "nombre": "lowerarm_l", "c": [-60, -230], "y": [43.6, 43.6], "t": [0.1, 0.1, 0.1], "mat": "222222"}, {"at": [-60, -230], "nombre": "lowerarm_l", "c": [-60, -230], "y": [43.6, 43.6], "t": [0, 0, 0], "mat": "c9c9c9"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [44.3, 44.3], "t": [0.1, 0, 0], "mat": "1a1410"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [44.3, 44.3], "t": [0.1, 0, 0], "mat": "ffffff"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [42.6, 44.4], "t": [0.7, 1.8, 0.7], "mat": "d9a47c"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [43.4, 43.4], "t": [0.6, 0, 0.6], "mat": "f5b72e"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [43.4, 43.4], "t": [0.3, 0, 0.3], "mat": "f5b72e"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [43.3, 43.4], "t": [0.3, 0, 0.3], "mat": "b388ff"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [43.4, 43.4], "t": [0.3, 0, 0.3], "mat": "26d07c"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [43.4, 43.6], "t": [0.1, 0.2, 0.2], "mat": "1e1f22"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [43.4, 43.6], "t": [0.1, 0.1, 0.1], "mat": "3a2a20"}]
errores []
PRUEBA 0851 OK
```

### 36. prueba_obispo.py — OK

```
info {'ok': True, 'front': [-41.83308585205183, -235.69579041036377], 'obispo': True, 'court': {'kind': 'bb', 'dist': 226, 'x': -50, 'z': -461}, 'lampsInCourts': 0, 'treesInCourts': 44, 'pitches': 139}
alcanzable {'beacon': True, 'enCasa': False, 'choca': False, 'obispoEnCasa': False, 'dist': 1.400000000000001}
snap obispado
activa Un partido por la Catedral
meta (puerta del Máyex) [-59.20969858972607,-423.0955670712878,2.2]
partido en marcha True
estado 1 None
torneo abierto True círculo naranja True
errores JS []
OBISPO OK
```

### 37. prueba_guardar_cargar.py — OK

```
saved {"v":1,"t":1796178876977,"label":"test","player":{"x":470.92944763917984,"z":293.0796065419494,"h":2.8023128537947892,"health":77,"money":1234},"car":{"type":"sedan","model":"tipoe","color":13643824,"h":0,"x":468.92944763917984,"z":293.0796065419494},"char":{"nombre":"Ayoze","apodo":"El Chopa","fema
after {"st":"play","m":{"v":4,"story":3,"skip":[],"storyDone":false,"side":1,"sideOpen":true,"obispo":1,"torneo":0,"copa":0,"secreta":5,"carreras":2,"log":{"Maleantes en busca y captura":[["Sastrón (por el móvil)","Chopa, ahora que sabes repartir, te cuento un negocio. La Policía Local tiene una lista de maleantes en busca y captura y paga una recompensa a quien se los entregue.",1796178748248],["Sastrón (por el móvil)","Chopa, ahora que sabes repartir, te cuento un negocio. La Policía Local tiene una lista de maleantes en busca y captura y paga una recompensa a quien se los entregue.",1796178806605],["Sastrón (por el móvil)","Cuando haya uno cerca te saldrá en el minimapa como un triángulo rojo. Vas, le das una buena tunda (pelea, como siempre) y la recompensa es tuya. Sin delito: es un servicio público.",1796178806617],["El Chopa","¿Y si me gana él?",1796178806623],["Sastrón (por el móvil)","Sigue marcado un rato: vuelve a por él. Y ojo, que pegan más fuerte que la gente normal y cuanto más nivel, más pagan.",1796178806628]],"Las recreativas":[["Rayco «El Blanco» (por el móvil)","«Mmm... ¡brrr!...» Chopa. Ahora que somos Defensores... tengo una cosa en casa. Una máquina de las de antes, de cuando los recreativos. ¡<b>BENCOMO</b>! El mencey de Taoro repartiendo varazos a los castellanos en Acentejo.",1796178758956],["Rayco «El Blanco» (por el móvil)","«Mmm... ¡brrr!...» Chopa. Ahora que somos Defensores... tengo una cosa en casa. Una máquina de las de antes, de cuando los recreativos. ¡<b>BENCOMO</b>! El mencey de Taoro repartiendo varazos a los castellanos en Acentejo.",1796178818039]],"Duelo nocturno en Los Rodeos":[["El Canarión","¡Chicharrero! ¿Sabes dónde no hay curvas, ni guaguas, ni viejas cruzando? En la pista del aeropuerto. De noche. Tres kilómetros de recta.",1796178813215],["El Chopa","Eso no puede ser legal.",1796178813239],["El Canarión","Hoy no hay vuelos, mi niño. Y el de la torre es primo mío. Lleva un coche a la cabecera de la pista: ida hasta el final, vuelta alrededor del cono y a meta. Mil quinientos pavos.",1796178813244]],"Contrarreloj por el casco":[["El Canarión","En las rectas cualquiera corre. Lo difícil es el casco: calles estrechas, esquinas de piedra y adoquines. Contrarreloj: tú solo contra el crono.",1796178813294],["El Canarión","Si rozas mucho, el coche no llega. Mil pavos si lo haces en tiempo.",1796178813317]],"Gran Premio de La Laguna":[["El Canarión","Lo gordo: el Gran Premio de La Laguna. Tú, yo y el pijo de La Esperanza, que quiere la revancha. Dos kilómetros y medio por toda la ciudad.",1796178813375],["Pijo de La Esperanza","Mi padre me ha comprado otro deportivo. Más caro. Prepárate.",1796178813399],["El Canarión","Tres mil pavos al ganador. Y una foto conmigo, que eso no tiene precio.",1796178813404]],"La carrera de los sacristanes":[["Monseñor Fermín Truchas","Cada año los sacristanes de las parroquias corren por el casco, de iglesia en iglesia. Este año el hermano Tomás, del Seminario, dice que nadie le gana.",1796178813498],["Monseñor Fermín Truchas","Corre contra él. A pie, ¿eh? Que en coche ya sé que vas fino.",1796178813529],["Hermano Tomás","Que el Señor te dé piernas, porque las vas a necesitar.",1796178813534]],"Curas contra concejales":[["Monseñor Fermín Truchas","Le he propuesto al alcalde un partido benéfico: el equipo de la diócesis contra los concejales. Si ganamos, arreglan el tejado de la Catedral.",1796178817106],["Monseñor Fermín Truchas","Mis curas están mayores. Vosotros seréis la diócesis. El Blanco, de portero, con la sotana del padre Anselmo.",1796178817135],["El Chopa","Monseñor, ¿esto es legal?",1796178817141],["Monseñor Fermín Truchas","Hijo, es fútbol.",1796178817147]],"El ladrón del cepillo":[["Monseñor Fermín Truchas","¡Se han llevado el cepillo de las limosnas de Capilla Cruz de los Herreros! ¡Con lo de la misa de doce dentro!",1796178817198],["Monseñor Fermín Truchas","El sacristán dice que el ladrón tiene un coche aparcado al lado. Corre, hijo, que el Señor perdona pero yo no.",1796178817230]],"Un partido por La Concepción":[["Monseñor Fermín Truchas","Hijo mío, el campanario de La Concepción se inclina. No tanto como la torre de Pisa, pero los turistas ya preguntan.",1796178823542],["Monseñor Fermín Truchas","Esta vez fútbol. Cinco contra cinco en el campo de fútbol, contra mis seminaristas. Llévate a toda tu banda: El Blanco de portero, que en la mili paraba hasta las balas.",1796178823562],["El Chopa","¿Fútbol? Monseñor, yo de fútbol solo sé gritarle al árbitro.",1796178823568],["Monseñor Fermín Truchas","Pues hoy no hay árbitro: hay fe. Y yo desde la banda. Lo recaudado, para el campanario.",1796178823572],["Hermano Mateo","4 a 1. El Señor nos ha dado una lección de humildad. Y vuestro portero, otra de paciencia.",1796178825378]],"La inmobiliaria":[["Pisos Chachi (por el móvil)","¡Hola, hola! ¿Hablo con el famoso Chopa de los Defensores de La Laguna? Le llamo de <b>Inmobiliaria Pisos Chachi</b>. ¿Sigue durmiendo en el sofá de su madre?",1796178866378]],"Un partido por la Catedral":[["Monseñor Fermín Truchas","Pasa, hijo, pasa. Soy Fermín Truchas, obispo de Nivaria por la gracia de Dios y por un error administrativo del Vaticano.",1796178871658],["Monseñor Fermín Truchas","Me han dicho que tu banda ayuda al alcalde. Pues el Señor también tiene goteras: el tejado de la Catedral, el campanario de La Concepción, el órgano de Santo Domingo que suena como una guagua…",1796178871689],["El Chopa","¿Y qué quiere, Monseñor? ¿Que robe un banco? Que yo eso ya lo dejé.",1796178871696],["Monseñor Fermín Truchas","¡Válgame! No, no. Partidos benéficos. La gente paga por ver. Hoy jugáis en el patio del Colegio Máyex contra mis seminaristas, el hermano Tomás y el hermano Lucas. Las monjas os abren la puerta.",1796178871708],["Monseñor Fermín Truchas","Son buenos chicos, pero tiran a canasta como rezan: con los ojos cerrados. Llévate a Coco, que tiene brazos de boxeador. Lo recaudado, para la obra de la iglesia… y una parte para vosotros, que el obrero merece su salario. Lucas 10,7.",1796178871714],["Hermano Tomás","12 a 4... Que Dios os lo pague. Bueno, que os lo pague Monseñor, que tiene la llave del cepillo.",1796178873775]]},"gang":{"formed":true,"name":"Los Chopas","members":["boca"],"obispoIntro":false,"sastronTut":true,"defenders":true,"patrol":false,"basketTut":true,"futbolTut":true,"jugueterias":true,"maleIntro":true,"rifleTut":false,"arcade":{"scores":{"jug_Juguetes Sabelotodo":[["BLA",90000],["COC",81000],["SAS",72000],["BOC",63000],["CHO",54000],["AYO",45000],["GUA",36000],["TIN",27000],["YAI",18000],["MEN",9000]]},"bought":[],"console":false,"invited":true},"casa":{"intro":false,"owned":[],"rent":null,"day":1,"lastTod":12.00111111111111}},"active":null},"money":1234,"hp":77,"tod":15.5,"car":true,"w":true,"ammo":4,"title":"La firma de la banda"}
latest auto
ERR []
```

### 38. prueba_mapa_reventon_1439_gpu.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PRUEBA MAPA Y REVENTON 1.4.39 FALLA
Traceback (prueba): AssertionError({'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': False, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True})
--- repetida aparte:
shot ms 58.399999998509884
{"frame":1384,"calls":980,"triangles":11258135,"points":0,"lines":0} calls:980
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

### 39. prueba_vestuario.py — OK

```
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'fat': 1236, 'normal': 6239, 'superSlim': 190, 'extraSlim': 1169, 'extraFat': 387, 'athletic': 564, 'superFat': 215}, 'riderCrowd': {'normal': 6384, 'extraFat': 412, 'fat': 1249, 'athletic': 636, 'superSlim': 203, 'extraSlim': 1116}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 14034984, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 40. prueba_motos_aparcadas_gpu.py — OK (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError({'total': 6888, 'motorcycles': 1034, 'models': 9, 'activated': [True, True]})
--- repetida aparte:
shot ms 22.099999997764826
{"frame":1388,"calls":982,"triangles":11934214,"points":0,"lines":0} calls:982
Motos aparcadas: {'total': 6813, 'motorcycles': 1022, 'models': 9, 'activated': [True, True]}
```

### 41. prueba_modelos_1438_gpu.py — OK

```
Modelos revisados cargados: 12
Fallos: []
PRUEBA MODELOS 1.4.38 OK
```

### 42. prueba_luces_pasos_1437_gpu.py — FALLA

```
FALLA AssertionError({'incoming': [['hard', 'walk', 0.5], ['stone', 'run', 0.6]], 'modelCount': 67, 'missing': ['troceenC44', 'ltg', 'chayan', 'olecorsa', 'mocco', 'tyaiza', 'beluga', 'vivita', 'cactus', 'clip', 'torson', 'queguay', 'tonina', 'ficus', 'mepierdo', 'padelgti', 'pantera', 'reventon', 'compi', 'cassi', 'seta128', 'triplon'], 'custom': True, 'lensOnly': True, 'noon': 0, 'night': 3.6, 'idle': True, 'sameGeometry': True})
```

### 43. audit_obstaculos.py — OK

```
obstacles 180
[(('motorway', 'motorway'), 28), (('secondary', 'secondary_link'), 20), (('footway', 'unclassified'), 16), (('secondary', 'secondary'), 10), (('tertiary', 'tertiary'), 10), (('footway', 'service'), 9), (('footway', 'motorway'), 9), (('unclassified', 'motorway'), 7), (('motorway', 'motorway_link'), 7), (('primary', 'motorway_link'), 7), (('motorway_link', 'tertiary'), 5), (('service', 'service'), 5), (('motorway_link', 'motorway'), 5), (('tertiary', 'motorway'), 4), (('path', 'tertiary'), 4), (('motorway_link', 'motorway_link'), 3), (('tertiary', 'motorway_link'), 3), (('motorway', 'secondary_link'), 3), (('footway', 'tertiary'), 3), (('unclassified', 'unclassified'), 2)]
barreras en calzada 77 Counter({'muro de campo': 77})
```

### 44. prueba_reacciones_agua_gpu.py — OK

```
{'flee': 10, 'pursue': 10, 'lines': 5, 'fleeLines': 5, 'fight': True}
REACCIONES AL AGUA OK
```

### 45. prueba_diario_gps_gpu.py — OK

```
{'available': True, 'tracks': True, 'reopened': True, 'cleared': True, 'completed': True}
SEGUIMIENTO DEL DIARIO OK
```

### 46. prueba_coromoto.py — OK

```
{'bridge': 91, 'crossings': [{'top': 8.364674440510408, 'bottom': 1.8646744405104076, 'gap': 6.5, 'upperSurface': 8.517099607755956, 'lowerSurface': 2.0169504367669884, 'lowerDeck': 1.9846744405103907, 'upperSeesTunnel': False}, {'top': 8.954006905798895, 'bottom': 2.454006905798895, 'gap': 6.5, 'upperSurface': 9.106396611681241, 'lowerSurface': 2.6069887510541014, 'lowerDeck': 2.574006905798882, 'upperSeesTunnel': False}]}
```

Fotos/archivos nuevos en `tests/shots/`: audit_barreras.json, audit_obstaculos.json, baloncesto_tamano.jpg, basket_inicio.jpg, basket_partido.jpg, basket_tutorial.jpg, basket_zoom.jpg, conduccion.json, faciles_aviones.jpg, faciles_cruce_brasil.jpg, faciles_plaza_sancristobal.jpg, faciles_rotonda_alto.jpg, faciles_telepisa.jpg, fightgo.png, futbol_partido.jpg, futbol_tutorial.jpg, grandes_aeropuerto_depositos.jpg, grandes_aeropuerto_naves.jpg, grandes_aeropuerto_terminal.jpg, grandes_callejero_bencomo.jpg, grandes_guajara.jpg, grandes_obispado.jpg, grandes_tf13_alto.jpg, grandes_tf13_suelo.jpg, grandes_tranvia_alto.jpg, grandes_tranvia_cenital.jpg, grandes_tranvia_dentro.jpg, grandes_tranvia_trinchera.jpg, jugador_pie.jpg, jugador_pistola.jpg, jugador_punos.jpg, obispado.jpg, pelea_tamano.jpg, ready.png, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg, v076_boca_papa.jpg, v076_cristo_escalera_abajo.jpg, v076_rampa_cristo.jpg, v076_rifle.jpg, v076_rios_tejera.jpg, v076_secreta.jpg, v076_trinchera_campus.jpg, v076_trinidad_parking.jpg, v077_adelantado_junta.jpg, v077_adelantado_suelo_junta.jpg, v077_adelantado_suelo_suelta.jpg, v077_adelantado_suelta.jpg, v077_alto_junta.jpg, v077_alto_suelta.jpg, v077_casco_junta.jpg, v077_casco_suelta.jpg, v077_constitucion_junta.jpg, v077_constitucion_suelta.jpg, v0781_escalera_abajo.jpg, v0781_galeria_baja.jpg, v0781_galeria_hacia_juego.jpg, v0781_juego_cerca.jpg, v0781_patio_desde_abajo.jpg, v0781_patio_desde_rellano.jpg, v078_herradores.jpg, v078_juego.jpg, v078_patio_alto.jpg, v078_patio_escalera.jpg, v078_patio_mural.jpg, v078_patio_suelo.jpg, v078_teide_dentro.jpg, v078_teide_entrada.jpg, v079_mapa_grande.jpg, v079_mate_espaldas_0.jpg, v079_mate_espaldas_1.jpg, v079_mate_espaldas_2.jpg, v079_mate_espaldas_3.jpg, v079_mate_m360_0.jpg, v079_mate_m360_1.jpg, v079_mate_m360_2.jpg, v079_mate_m360_3.jpg, v079_mate_molino_0.jpg, v079_mate_molino_1.jpg, v079_mate_molino_2.jpg, v079_mate_molino_3.jpg, v079_mate_piernas_0.jpg, v079_mate_piernas_1.jpg, v079_mate_piernas_2.jpg, v079_mate_piernas_3.jpg, v079_rifle_apuntar.jpg, v079_rifle_apuntar_lado.jpg, v079_rifle_llevar.jpg, v082_demo.jpg, v082_elegir.jpg, v082_fase1.jpg, v082_fase2.jpg, v082_fase3.jpg, v082_fase4.jpg, v082_fase5.jpg, v082_fase6.jpg, v082_fase7.jpg, v082_lagarto.jpg, v082_magia.jpg, v082_pelea.jpg, v082_records.jpg, v082_records_nuevo.jpg, v082_titulo.jpg, v083_casa.jpg, v083_consola_menu.jpg, v084_basket3x3.jpg, v0851_marcos_0.jpg, v0851_marcos_1.jpg, v0851_marcos_2.jpg, v0851_marcos_3.jpg, v0851_marcos_4.jpg, v086_campeones.jpg, v086_cuadro.jpg, v086_elige.jpg, v086_furbito.jpg, v086_resultado.jpg, v086_tabla.jpg
