# Pruebas 1.4.59 — 2026-11-30 02:16 — 23/25 OK

Listas: cambios, version. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 808 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_arranque.py` | **OK** | 1 s |
| 2 | `prueba_guardar_cargar.py` | **OK** | 3 s |
| 3 | `prueba_grandes.py` | **OK** | 4 s |
| 4 | `prueba_canchas.py` | **OK** | 0 s |
| 5 | `prueba_baloncesto.py` | **OK** | 9 s |
| 6 | `prueba_futbol.py` | **OK** | 6 s |
| 7 | `prueba_0851.py` | **OK** | 0 s |
| 8 | `prueba_bordes.py` | **OK** | 0 s |
| 9 | `prueba_conduccion_tuneles_puentes.py` | **OK** (repetida aparte) | 435 s |
| 10 | `prueba_parking_cristo.py` | **OK** | 2 s |
| 11 | `prueba_077.py` | **OK** | 1 s |
| 12 | `prueba_misiones_guardado.py` | **OK** | 17 s |
| 13 | `prueba_pasos.py` | **OK** | 2 s |
| 14 | `herramientas/foto_jugador.py` | **OK** | 0 s |
| 15 | `prueba_campos_accesos.py` | **OK** | 40 s |
| 16 | `prueba_mapa_reventon_1439_gpu.py` | **FALLA** (repetida aparte) | 59 s |
| 17 | `prueba_vestuario.py` | **OK** | 2 s |
| 18 | `prueba_motos_aparcadas_gpu.py` | **OK** (repetida aparte) | 59 s |
| 19 | `prueba_modelos_1438_gpu.py` | **OK** | 0 s |
| 20 | `prueba_luces_pasos_1437_gpu.py` | **FALLA** | 0 s |
| 21 | `prueba_trinidad.py` | **OK** | 1 s |
| 22 | `audit_obstaculos.py` | **OK** | 0 s |
| 23 | `prueba_reacciones_agua_gpu.py` | **OK** | 0 s |
| 24 | `prueba_diario_gps_gpu.py` | **OK** | 0 s |
| 25 | `prueba_coromoto.py` | **OK** | 0 s |

## Detalle

**Archivos cambiados desde la última tanda de pruebas** (eligen las pruebas): `scripts/pruebas/campo1459b.txt`, `scripts/pruebas/campos1459.txt`, `scripts/pruebas/facc1459.txt`, `scripts/pruebas/fotos_campos1459.txt`, `scripts/pruebas/sombra1459.txt`, `scripts/pruebas/spuerta1459.txt`, `scripts/publicar.log`, `src/01_core.js`, `src/05i_sports.js`, `src/05p_casas.js`, `src/05w_optimiza.js`, `src/06a_humans.js`, `src/08_player.js`, `src/13_main.js`, `tests/herramientas/foto_accesos1459.py`, `tests/herramientas/foto_gpu.py`, `tests/herramientas/sonda_campo1459.py`, `tests/herramientas/sonda_fps_trafico_gpu.py`, `tests/herramientas/sonda_llamadas_gpu.py`, `tests/herramientas/sonda_puerta1459.py`, `tests/prueba_campos_accesos.py`, `tests/prueba_mapa_reventon_1439_gpu.py`, `tests/prueba_vestuario.py`

### 1. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 56, 'peor': 135, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 2. prueba_guardar_cargar.py — OK

```
saved {"v":1,"t":1796004244652,"label":"test","player":{"x":-182.65839693129425,"z":784.3360607103941,"h":0,"health":77,"money":1234},"car":{"type":"bus","model":"guagua","color":2067020,"h":3.0123732081837398,"x":-184.65839693129425,"z":784.3360607103941},"weapon":{"has":true,"ammo":4,"out":true},"rifle"
after {"st":"play","m":{"v":4,"story":3,"skip":[],"storyDone":false,"side":0,"sideOpen":false,"obispo":0,"torneo":0,"copa":0,"secreta":0,"carreras":0,"log":{},"gang":{"formed":false,"name":"","members":[],"casa":{"intro":false,"owned":[],"rent":null,"day":0,"lastTod":12.00111111111111},"arcade":{"scores":{},"bought":[],"console":false,"invited":false},"sastronTut":false,"defenders":false,"patrol":false,"basketTut":false,"futbolTut":false,"jugueterias":false,"maleIntro":false,"rifleTut":false},"active":null},"money":1234,"hp":77,"tod":15.5,"car":true,"w":true,"ammo":4,"title":"La firma de la banda"}
latest 2
ERR []
```

### 3. prueba_grandes.py — OK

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

### 4. prueba_canchas.py — OK

```
   ['c7', 'door', 'la cancha (entrada por Calle Llombet)', 3, -177, 1133]
   ['c8', 'court', 'la cancha de baloncesto', 1, 87, 854]
   ['c9', 'door', 'la cancha (entrada por la calle)', 3, 307, 598]
   ['c10', 'court', 'la cancha de baloncesto', 2, -1299, -190]
   ['c11', 'court', 'la cancha de Avenida Bartolomé Cairasco', 1, -1085, 610]
   ['c12', 'court', 'la cancha de baloncesto', 4, 789, 1437]
   ['c13', 'court', 'la cancha de Camino San Bartolomé de Geneto', 4, 164, 1794]
   ['c14', 'door', 'la cancha (entrada por la calle)', 1, -169, -1131]
   ['c15', 'court', 'la cancha de Camino Fuente Cañizares', 5, -1040, -741]
   ['c16', 'door', 'la cancha (entrada por Avenida San Diego)', 4, -846, -908]
   ['c17', 'court', 'la cancha de Camino San Francisco de Paula', 4, -1129, 2004]
   ['c18', 'door', 'la cancha (entrada por Calle Santa María Soledad Torres)', 1, 2178, 2314]
   ['c19', 'door', 'la cancha (entrada por Calle Santa María Soledad Torres)', 5, 2182, 2300]
   ['c20', 'court', 'la cancha de baloncesto', 3, -116, 784]
   ['c21', 'court', 'la cancha de Calle Domingo González Pérez', 3, -637, 1575]
   ['c22', 'court', 'la cancha de Calle Domingo González Pérez', 3, -611, 1575]
   ['c23', 'court', 'la cancha de Calle Aries', 2, 1164, 1527]
   ['c24', 'court', 'la cancha de Calle Domingo Hernández Rodríguez', 1, 1979, 3754]
   ['c25', 'court', 'la cancha de baloncesto', 3, -152, 876]
   ['c26', 'court', 'la cancha de baloncesto', 4, -121, 887]
   ['c27', 'court', 'la cancha de baloncesto', 1, -1383, -918]
   ['c28', 'court', 'la cancha de Camino Vereda Barbados', 5, -1198, -1020]
   ['c29', 'court', 'la cancha de baloncesto', 4, -1361, -930]
   ['c30', 'door', 'la cancha (entrada por la calle)', 4, -1266, -1045]
   ['c31', 'court', 'la cancha de "Avenida del Colesterol"', 2, 1691, 2095]
   ['c32', 'court', 'la cancha de Camino San Bartolomé de Geneto', 1, 236, 1782]
   ['c33', 'court', 'la cancha de baloncesto', 5, 1074, 2575]
   ['c34', 'court', 'la cancha de Calle Saturno', 3, 814, 1523]
   ['c35', 'court', 'la cancha de Calle Clemencia Hardisson', 4, 845, 1509]
   ['c36', 'court', 'la cancha de baloncesto', 1, 800, 1413]
   ['c37', 'court', 'la cancha de Calle Domingo Hernández Rodríguez', 1, 1966, 3829]
   ['c38', 'court', 'la cancha de Calle Domingo Hernández Rodríguez', 2, 1966, 3803]
   ['c39', 'court', 'la cancha de Calle Antonio Hernandez Arrón', 2, -1332, -626]
   ['c40', 'court', 'la cancha de Camino Tornero', 1, -1314, -650]
   ['c41', 'court', 'la cancha de baloncesto', 4, -1295, -467]
   ['c42', 'court', 'la cancha de baloncesto', 2, -1329, -474]
   ['c43', 'court', 'la cancha de Calle Leopoldo de la Rosa Olivera', 2, -1468, -512]
   ['c44', 'court', 'la cancha de Calle Leopoldo de la Rosa Olivera', 5, -1479, -526]
   ['c45', 'court', 'la cancha de Carretera General del Norte', 5, -1356, -318]
   ['c46', 'court', 'la cancha de "Avenida del Colesterol"', 3, 1828, 2050]
   ['mayex', 'door', 'Colegio Máyex', 1, -59, -425]
   ['c48', 'court', 'la cancha de "Avenida del Colesterol"', 2, 1787, 2292]
   ['c49', 'court', 'la cancha de baloncesto', 1, 139, -993]
   ['c50', 'court', 'la cancha de baloncesto', 5, -641, 336]
   ['c51', 'court', 'la cancha de Avenida El Paso', 5, 1271, 3281]
   ['c52', 'court', 'la cancha de Calle Juan Pedro García', 3, 1887, 1581]
   ['c53', 'court', 'la cancha de Calle Rosalía de Castro', 3, 2420, 3883]
   ['c54', 'court', 'la cancha de baloncesto', 3, 2411, 3985]
   ['c55', 'court', 'la cancha de Paseo Oramas', 1, -553, -770]
   ['c56', 'court', 'la cancha de Calle Manuel Santaella', 5, 1599, 1579]
   ['c57', 'court', 'la cancha de Calle Marosilla', 2, 2396, 1952]
   ['c58', 'court', 'la cancha de Calle la Jara', 4, -2055, -124]
   ['c59', 'court', 'la cancha de Carretera General del Norte', 1, -4705, -447]
torneo ['Torneo Lagunero 1/5', 'Torneo Lagunero 2/5', 'Torneo Lagunero 3/5', 'Torneo Lagunero 4/5', 'Torneo Lagunero: la final']
mayex puerta detectada: mayex
snap entrada_mayex
riostejera puerta detectada: riostejera
snap entrada_rios_tejera
errores JS []
CANCHAS OK
```

### 5. prueba_baloncesto.py — OK

```
foto basket_inicio
foto basket_partido
cpu {'ph': 'end', 'sc': [4, 7], 'clock': 0, 'golden': False}
resultado {"won":false,"score":[4,7]}
PARTIDO CPU OK
partido fácil 1 [16, 2]
partido fácil 2 [17, 3]
partido fácil 3 [14, 4]
equilibrio primer partido [47, 9] OK
jugadores dibujados 93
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
cambio de defensor -> EL BLANCO
fin {"won":true,"score":[9,2]} estado play
errores JS []
BALONCESTO OK
```

### 6. prueba_futbol.py — OK

```
foto futbol_partido
cpu {'ph': 'play', 'sc': [0, 2], 'golden': False}
resultado {"won":false,"score":[0,2]}
PARTIDO CPU OK
partido fácil 1 [9, 0]
partido fácil 2 [5, 0]
partido fácil 3 [6, 0]
equilibrio primer partido [20, 0] OK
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

### 7. prueba_0851.py — OK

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
arriba []
errores []
PRUEBA 0851 OK
```

### 8. prueba_bordes.py — OK

```
{"inicio":[-1850,-300],"borde0":158.1,"ahora":[-1850,-300],"borde":158,"calle":25.9,"coche":false,"aviso":"Un partido por La Concepción  +400 €"}
{"inicio":[500,3950],"borde0":30,"ahora":[500,3950],"borde":30,"calle":7.3,"coche":false,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[1500,700],"borde0":305,"ahora":[1500,700],"borde":305,"calle":10,"coche":false,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[-300,1600],"borde0":900,"ahora":[-300,1600],"borde":900,"calle":64.2,"coche":true,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"inicio":[2350,1500],"borde0":50,"ahora":[2351,1500],"borde":49,"calle":27.4,"coche":true,"aviso":"⚠ Saliendo del mundo — da la vuelta"}
{"edificios_en_zonas_quitadas":3365}
```

### 9. prueba_conduccion_tuneles_puentes.py — OK (repetida aparte)

```
En la carga compartida falló por:
CONDUCCION FALLA
--- repetida aparte:
shot ms 32.899999998509884
{"frame":1384,"calls":990,"triangles":11776846,"points":0,"lines":0} calls:990
roads 141
failed 0 of 141 · conocidos 0
CONDUCCION OK
```

### 10. prueba_parking_cristo.py — OK

```
{'escalera': [161, -595], 'fin': [144.8, -603.4], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
{'escalera': [219, -597], 'fin': [235.2, -588.3], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
coche {'rampa': [260, -552], 'hueco_min_techo': 2.08, 'profundidad': 5.4, 'en_sala': True, 'fin': [201, -582]}
coche {'rampa': [120, -640], 'hueco_min_techo': 2.08, 'profundidad': 5.6, 'en_sala': True, 'fin': [178, -610]}
```

### 11. prueba_077.py — OK

```
juntado {'stats': {'sueltas': 7181, 'juntadas': 6150, 'mallas': 1721, 'ms': 170, 'no': {'grupo con nombre': 4802, 'pieza singular': 14, 'varios materiales': 19, 'userData': 526, 'onBeforeRender': 1}, 'ejemplos': {'pieza singular': [[0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry']], 'varios materiales': [[2269, 3389, 'BoxGeometry'], [2238, 3460, 'CylinderGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry']], 'userData': [[-399, 749, 'BoxGeometry'], [-399, 749, 'BoxGeometry'], [-399, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry']], 'onBeforeRender': [[-147, -618, 'ShapeGeometry']]}, 'ultimoId': 26562}, 'fusion': 1721, 'celdas': 3946, 'lod': 10329, 'peatones_enteros': 30}
distancia {'cerca': [83, 83], 'lejos': [0, 7365], 'niebla': 1425}
aparcados {'grupos': 0, 'coches': 6812, 'instanciados': True, 'escala_antes': 1, 'escala_despues': 0, 'color': True, 'shaders_rotos': 0}
carga total 26865 ms; plazas [103] aparcados [1270]
junta piezas 6141
foto v077_adelantado_junta
foto v077_adelantado_suelo_junta
foto v077_casco_junta
foto v077_alto_junta
foto v077_constitucion_junta
suelta piezas 6141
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
a mitad: {"act":"Atraco en la farmacia","m":{"v":4,"story":6,"skip":[],"storyDone":false,"side":0,"sideOpen":false,"obispo":2,"torneo":0,"copa":0,"secreta":0,"carreras":0,"log":{"Un partido por La Concepción":[["Monseñor Fermín Truchas","Hijo mío, el campanario de La Concepción se inclina. No tanto como la torre de Pisa, pero los turistas ya preguntan.",1796004264391],["Monseñor Fermín Truchas","Esta vez fútbol. Cinco contra cinco en el campo de fútbol, contra mis seminaristas. Llévate a toda tu banda: El Blanco de portero, que en la mili paraba hasta las balas.",1796004264438],["El Chopa","¿Fútbol? Monseñor, yo de fútbol solo sé gritarle al árbitro.",1796004264447],["Monseñor Fermín Truchas","Pues hoy no hay árbitro: hay fe. Y yo desde la banda. Lo recaudado, para el campanario.",1796004264454],["Hermano Mateo","4 a 1. El Señor nos ha dado una lección de humildad. Y vuestro portero, otra de paciencia.",1796004266234]],"Atraco en la farmacia":[["Rayco «El Blanco»","«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»",1796004396781],["El Chopa","Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.",1796004396842],["Rayco «El Blanco»","«Mmm... radio... ¡brrr!... farmacia... atraco... ¡ahora!»",1796004396875],["Radio de la Local (en el escáner de El Blanco)","Atraco en curso en Guacimara C. Hernandez. Dos individuos. Todas las patrullas ocupadas en las fiestas.",1796004396907],["El Chopa","Nadie va a ir... Vamos nosotros. Una banda que defiende su barrio. ¡Al lío!",1796004396939],["Ladrón con pasamontañas","¿Y tú quién eres, el de la nariz? ¡Esto no va contigo, pibe!",1796004397014],["El Chopa","Suelta la caja de las tiritas y ven p'acá.",1796004397061],["Ladrón (en el suelo)","¡Ay, ay! ¡Vale, vale, me rindo! Pero mi colega ya se va con la caja...",1796004404779]]},"gang":{"formed":false,"name":"","members":[],"casa":{"intro":false,"owned":[],"rent":null,"day":1,"lastTod":12.035999999999948},"arcade":{"scores":{},"bought":[],"console":false,"invited":false},"sastronTut":false,"defenders":false,"patrol":false,"basketTut":false,"futbolTut":true,"jugueterias":false,"maleIntro":false,"rifleTut":false,"obispoIntro":false},"active":"Atraco en la farmacia"},"blips":2,"lawful":true,"tg":0,"dlg":false,"toast":"Te despiertas en Centro de salud San Benito"}
cargada: {'act': None, 'm': {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 0, 'sideOpen': False, 'obispo': 2, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {'Un partido por La Concepción': [['Monseñor Fermín Truchas', 'Hijo mío, el campanario de La Concepción se inclina. No tanto como la torre de Pisa, pero los turistas ya preguntan.', 1796004264391], ['Monseñor Fermín Truchas', 'Esta vez fútbol. Cinco contra cinco en el campo de fútbol, contra mis seminaristas. Llévate a toda tu banda: El Blanco de portero, que en la mili paraba hasta las balas.', 1796004264438], ['El Chopa', '¿Fútbol? Monseñor, yo de fútbol solo sé gritarle al árbitro.', 1796004264447], ['Monseñor Fermín Truchas', 'Pues hoy no hay árbitro: hay fe. Y yo desde la banda. Lo recaudado, para el campanario.', 1796004264454], ['Hermano Mateo', '4 a 1. El Señor nos ha dado una lección de humildad. Y vuestro portero, otra de paciencia.', 1796004266234]], 'Atraco en la farmacia': [['Rayco «El Blanco»', '«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»', 1796004396781], ['El Chopa', 'Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.', 1796004396842], ['Rayco «El Blanco»', '«Mmm... radio... ¡brrr!... farmacia... atraco... ¡ahora!»', 1796004396875], ['Radio de la Local (en el escáner de El Blanco)', 'Atraco en curso en Guacimara C. Hernandez. Dos individuos. Todas las patrullas ocupadas en las fiestas.', 1796004396907], ['El Chopa', 'Nadie va a ir... Vamos nosotros. Una banda que defiende su barrio. ¡Al lío!', 1796004396939], ['Ladrón con pasamontañas', '¿Y tú quién eres, el de la nariz? ¡Esto no va contigo, pibe!', 1796004397014], ['El Chopa', "Suelta la caja de las tiritas y ven p'acá.", 1796004397061], ['Ladrón (en el suelo)', '¡Ay, ay! ¡Vale, vale, me rindo! Pero mi colega ya se va con la caja...', 1796004404779]]}, 'gang': {'formed': False, 'name': '', 'members': [], 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 1, 'lastTod': 12.037111111111058}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': True, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': False}, 'active': None}, 'blips': 3, 'lawful': False, 'tg': 0, 'dlg': False, 'toast': 'La misión «Atraco en la farmacia» se guardó a medias: empieza de nuevo en su círculo'}
1 guardar a mitad: OK (coches de misión sueltos: 0)
tras fallar: {'act': None, 'm': {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 0, 'sideOpen': False, 'obispo': 2, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {'Un partido por La Concepción': [['Monseñor Fermín Truchas', 'Hijo mío, el campanario de La Concepción se inclina. No tanto como la torre de Pisa, pero los turistas ya preguntan.', 1796004264391], ['Monseñor Fermín Truchas', 'Esta vez fútbol. Cinco contra cinco en el campo de fútbol, contra mis seminaristas. Llévate a toda tu banda: El Blanco de portero, que en la mili paraba hasta las balas.', 1796004264438], ['El Chopa', '¿Fútbol? Monseñor, yo de fútbol solo sé gritarle al árbitro.', 1796004264447], ['Monseñor Fermín Truchas', 'Pues hoy no hay árbitro: hay fe. Y yo desde la banda. Lo recaudado, para el campanario.', 1796004264454], ['Hermano Mateo', '4 a 1. El Señor nos ha dado una lección de humildad. Y vuestro portero, otra de paciencia.', 1796004266234]], 'Atraco en la farmacia': [['Rayco «El Blanco»', '«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»', 1796004410211], ['El Chopa', 'Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.', 1796004410240]]}, 'gang': {'formed': False, 'name': '', 'members': [], 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 1, 'lastTod': 12.041555555555496}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': True, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': False}, 'active': None}, 'blips': 3, 'lawful': False, 'tg': 0, 'dlg': True, 'toast': 'prueba de reintento'}
2 reintentar: OK Atraco en la farmacia
3 partida antigua: OK {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 1, 'sideOpen': True, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {}, 'gang': {'formed': True, 'name': 'Los Chopas', 'members': ['boca'], 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': True, 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 0, 'lastTod': 12.043999999999937}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}}, 'active': None}
4 orden por zonas (partida de antes): OK {'sig': 'Los bancos del Adelantado', 'skip': ['El carterista del Cristo', 'Baches en la Vía de Ronda'], 'sig2': 'Los bancos del Adelantado', 'skip2': ['El carterista del Cristo', 'Baches en la Vía de Ronda']}
ERRORES JS: []
CONTINUIDAD OK
```

### 13. prueba_pasos.py — OK

```
trote clip Jog_Fwd_Loop vel 4.3 pasos 11 en 4.32 s -> 2.55 pasos/s lados [-1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1] intervalos (ms) [383, 400, 383, 400, 383, 400, 383, 400, 383, 383] desfase hasta el apoyo (ms) [-17, 0, -17, -17, -17, -17, -17, -17, -17, -17, -17]
sprint clip Sprint_Loop vel 7.4 pasos 13 en 4.32 s -> 3.01 pasos/s lados [-1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1] intervalos (ms) [417, 367, 317, 250, 417, 367, 317, 250, 433, 350, 317, 250] desfase hasta el apoyo (ms) [83, 67, -33, 67, 83, 67, -33, 67, 83, 50, -17, 67, 83]
andar clip Walk_Loop vel 1.6 pasos 7 en 4.32 s -> 1.62 pasos/s lados [-1, 1, -1, 1, -1, 1, -1] intervalos (ms) [550, 567, 567, 567, 550, 567] desfase hasta el apoyo (ms) [-33, -33, -33, -33, -33, -33, -33]
muestras listas: True
reproducción sin errores
```

### 14. herramientas/foto_jugador.py — OK

```
de pie [["CylinderGeometry",0.09,1.02,-0.37,"lowerarm_l"],["CylinderGeometry",0.09,1.03,-0.4,"lowerarm_l"]]
puños apuntando [["CylinderGeometry",-0.05,0.93,-0.32,"lowerarm_l"],["CylinderGeometry",-0.05,0.93,-0.34,"lowerarm_l"]]
pistola apuntando [["CylinderGeometry",-0.08,0.95,-0.32,"lowerarm_l"],["CylinderGeometry",-0.07,0.96,-0.35,"lowerarm_l"]]
```

### 15. prueba_campos_accesos.py — OK

```
{'campo': [-611, 1575], 'subida': 0.9, 'largo': 2, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [3.1, -0.6], 'salto': 0, 'reubicado': False, 'xz': [-617, 1547]}
{'campo': [1164, 1527], 'subida': 1.6, 'largo': 3, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.9, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1148, 1510]}
{'campo': [-436, -1002], 'subida': 0.9, 'largo': 2, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3, -0.6], 'salto': 0, 'reubicado': False, 'xz': [-394, -1012]}
{'campo': [-436, -1002], 'subida': 0.7, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.6, 0.6], 'salto': 0, 'reubicado': False, 'xz': [-473, -983]}
{'campo': [1941, 3787], 'subida': 2.1, 'largo': 4, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [5, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1923, 3811]}
{'campo': [-152, 876], 'subida': 0.2, 'largo': 1.5, 'dentro': True, 'arriba': -0.26, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [4, 5.3], 'salto': 0, 'reubicado': False, 'xz': [-148, 900]}
{'campo': [-121, 887], 'subida': 1.6, 'largo': 3, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.9, -0.6], 'salto': 0, 'reubicado': False, 'xz': [-137, 890]}
{'campo': [-45, 860], 'subida': 2.7, 'largo': 5.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [6.3, -0.6], 'salto': 0, 'reubicado': False, 'xz': [-29, 806]}
{'campo': [-45, 860], 'subida': 3.3, 'largo': 6, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [6.9, 0.6], 'salto': 0, 'reubicado': False, 'xz': [-43, 917]}
{'campo': [-1383, -918], 'subida': 0.3, 'largo': 1.5, 'dentro': True, 'arriba': -0.14, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [3.3, 2.8], 'salto': 0, 'reubicado': False, 'xz': [-1365, -897]}
{'campo': [-1198, -1020], 'subida': 1.1, 'largo': 2, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.1, 0.6], 'salto': 0, 'reubicado': False, 'xz': [-1187, -1035]}
{'campo': [-1361, -930], 'subida': 0.2, 'largo': 1.5, 'dentro': True, 'arriba': -0.24, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.6], 'pst': [2.7, -6.5], 'salto': 0, 'reubicado': False, 'xz': [-1342, -906]}
{'campo': [-1302, -991], 'subida': 0.4, 'largo': 1.5, 'dentro': True, 'arriba': -0.05, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, 2.5], 'salto': 0, 'reubicado': False, 'xz': [-1284, -998]}
{'campo': [1782, 3365], 'subida': 1.7, 'largo': 3.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 3.7], 'pst': [4.5, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1749, 3365]}
{'campo': [1691, 2095], 'subida': 0.7, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.6], 'pst': [2.7, -0.6], 'salto': 0, 'reubicado': False, 'xz': [1667, 2093]}
{'campo': [-1546, 683], 'subida': 0.5, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, 0.6], 'salto': 0, 'reubicado': False, 'xz': [-1525, 675]}
{'campo': [-1585, 643], 'subida': 0.8, 'largo': 2, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3, -0.6], 'salto': 0, 'reubicado': False, 'xz': [-1531, 626]}
{'campo': [-499, 866], 'subida': 0.8, 'largo': 2, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.1, -0.6], 'salto': 0, 'reubicado': False, 'xz': [-477, 869]}
{'campo': [151, 1848], 'subida': 0.4, 'largo': 1.5, 'dentro': True, 'arriba': -0.07, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, -2.5], 'salto': 0, 'reubicado': False, 'xz': [169, 1854]}
{'campo': [1280, 3502], 'subida': 5.8, 'largo': 11, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [11.6, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1251, 3506]}
{'campo': [1280, 3502], 'subida': 0.6, 'largo': 1.5, 'dentro': True, 'arriba': -0.08, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.6, -2.3], 'salto': 0, 'reubicado': False, 'xz': [1305, 3506]}
{'campo': [1450, 1164], 'subida': 0.6, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1440, 1168]}
{'campo': [1579, 1155], 'subida': 4.3, 'largo': 8, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [8.8, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1550, 1165]}
{'campo': [1969, 1337], 'subida': 13.3, 'largo': 24.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [24.5, -0.6], 'salto': 0, 'reubicado': False, 'xz': [1946, 1281]}
{'campo': [1969, 1337], 'subida': 7.1, 'largo': 13, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [13.5, 0.6], 'salto': 0, 'reubicado': False, 'xz': [2001, 1394]}
{'campo': [1074, 2575], 'subida': 1.2, 'largo': 2.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [3.5, -0.6], 'salto': 0, 'reubicado': False, 'xz': [1056, 2567]}
{'campo': [814, 1523], 'subida': 1.4, 'largo': 3, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.9, 0.6], 'salto': 0, 'reubicado': False, 'xz': [823, 1538]}
{'campo': [845, 1509], 'subida': 0.7, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, -0.6], 'salto': 0, 'reubicado': False, 'xz': [863, 1513]}
{'campo': [800, 1413], 'subida': 1.5, 'largo': 3, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.9, -0.6], 'salto': 0, 'reubicado': False, 'xz': [813, 1397]}
{'campo': [-1332, -626], 'subida': 0.4, 'largo': 1.5, 'dentro': True, 'arriba': -0.02, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, -2.5], 'salto': 0, 'reubicado': False, 'xz': [-1352, -631]}
{'campo': [-163, -458], 'subida': 0.5, 'largo': 1.5, 'dentro': True, 'arriba': -0.04, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-1.1, 5.5], 'pst': [3.3, -2.4], 'salto': 0.2, 'reubicado': False, 'xz': [-167, -476]}
{'campo': [-50, -461], 'subida': 0.4, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.6], 'pst': [2.7, 3.8], 'salto': 0, 'reubicado': False, 'xz': [-49, -438]}
{'campo': [1787, 2292], 'subida': 0.3, 'largo': 1.5, 'dentro': True, 'arriba': -0.1, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [2.7, 6.9], 'salto': 0, 'reubicado': False, 'xz': [1771, 2312]}
{'campo': [2091, 2847], 'subida': 0.6, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, -0.6], 'salto': 0, 'reubicado': False, 'xz': [2113, 2846]}
{'campo': [-373, 342], 'subida': 1.5, 'largo': 3, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [4, -0.6], 'salto': 0, 'reubicado': False, 'xz': [-357, 315]}
{'campo': [1271, 3281], 'subida': 0.2, 'largo': 1.5, 'dentro': True, 'arriba': -0.17, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, -2.5], 'salto': 0, 'reubicado': False, 'xz': [1289, 3285]}
{'campo': [2222, 2444], 'subida': 3.3, 'largo': 6.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [7.3, -0.6], 'salto': 0, 'reubicado': False, 'xz': [2175, 2444]}
{'campo': [1887, 1581], 'subida': 0.7, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [2.7, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1879, 1601]}
{'campo': [2420, 3883], 'fuera_del_mapa': True}
{'campo': [2411, 3985], 'fuera_del_mapa': True}
{'campo': [-513, -782], 'subida': 0.3, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, -2.5], 'salto': 0, 'reubicado': False, 'xz': [-539, -766]}
{'campo': [896, 3931], 'subida': 1.4, 'largo': 2.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.4, -0.6], 'salto': 0, 'reubicado': False, 'xz': [882, 3958]}
{'campo': [896, 3931], 'subida': 6.5, 'largo': 12, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [12.6, 0.6], 'salto': 0, 'reubicado': False, 'xz': [892, 3898]}
{'campo': [972, 3944], 'subida': 1.4, 'largo': 3, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [4, -0.6], 'salto': 0, 'reubicado': False, 'xz': [923, 3855]}
{'campo': [972, 3944], 'subida': 4.5, 'largo': 8.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [9.2, 0.6], 'salto': 0, 'reubicado': False, 'xz': [961, 3914]}
{'campo': [1048, 3933], 'subida': 3, 'largo': 6, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [6.9, -0.6], 'salto': 0, 'reubicado': False, 'xz': [1065, 3958]}
{'campo': [1048, 3933], 'subida': 5.3, 'largo': 10, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [10.6, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1051, 3900]}
{'campo': [1599, 1579], 'subida': 0.8, 'largo': 2, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.1, 0.6], 'salto': 0, 'reubicado': False, 'xz': [1608, 1564]}
{'campo': [2396, 1952], 'subida': 0.8, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, -0.6], 'salto': 0, 'reubicado': False, 'xz': [2380, 1955]}
{'campo': [-2055, -124], 'subida': 1.3, 'largo': 2.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.5, 0.6], 'salto': 0, 'reubicado': False, 'xz': [-2074, -125]}
{'campo': [-3697, 981], 'subida': 2, 'largo': 4, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [4.9, 0.6], 'salto': 0, 'reubicado': False, 'xz': [-3670, 961]}
{'campo': [3195, 1712], 'subida': 6.1, 'largo': 11.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [12, 0.6], 'salto': 0, 'reubicado': False, 'xz': [3183, 1771]}
{'campo': [3195, 1712], 'subida': 4.3, 'largo': 8.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [9.2, -0.6], 'salto': 0, 'reubicado': False, 'xz': [3214, 1651]}
{'campo': [3176, 1855], 'subida': 7.9, 'largo': 14.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [15, 0.6], 'salto': 0, 'reubicado': False, 'xz': [3139, 1863]}
{'campo': [3431, 2110], 'subida': 1.6, 'largo': 3, 'dentro': True, 'arriba': 16.51, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [-82, 13.2], 'salto': 0, 'reubicado': True, 'xz': [3354, 2075]}
{'campo': [3179, 1809], 'subida': 5.5, 'largo': 10.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [11.1, -0.6], 'salto': 0, 'reubicado': False, 'xz': [3169, 1794]}
{'campo': [3147, 1885], 'subida': 0.4, 'largo': 1.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [2.7, 2.5], 'salto': 0, 'reubicado': False, 'xz': [3145, 1906]}
{'campo': [1553, 4188], 'subida': 2.6, 'largo': 5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [6, -0.6], 'salto': 0, 'reubicado': False, 'xz': [1547, 4170]}
sin acceso: [] escaleras 136 hundidos 138
reubicados por el juego (pendiente): [[3431, 2110]]
```

### 16. prueba_mapa_reventon_1439_gpu.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PRUEBA MAPA Y REVENTON 1.4.39 FALLA
Traceback (prueba): AssertionError({'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': False, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True})
--- repetida aparte:
shot ms 26.600000001490116
{"frame":1384,"calls":989,"triangles":11688997,"points":0,"lines":0} calls:989
{'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': False, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True}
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
AssertionError: {'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': False, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True}
```

### 17. prueba_vestuario.py — OK

```
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'superFat': 208, 'normal': 6338, 'extraSlim': 1096, 'fat': 1175, 'extraFat': 399, 'superSlim': 200, 'athletic': 584}, 'riderCrowd': {'normal': 6375, 'fat': 1268, 'extraSlim': 1124, 'athletic': 604, 'extraFat': 442, 'superSlim': 187}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 14034984, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 18. prueba_motos_aparcadas_gpu.py — OK (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError({'total': 6810, 'motorcycles': 1021, 'models': 9, 'activated': [True, True]})
--- repetida aparte:
shot ms 43.20000000298023
{"frame":1382,"calls":973,"triangles":11486620,"points":0,"lines":0} calls:973
Motos aparcadas: {'total': 6854, 'motorcycles': 1028, 'models': 9, 'activated': [True, True]}
```

### 19. prueba_modelos_1438_gpu.py — OK

```
Modelos revisados cargados: 12
Fallos: []
PRUEBA MODELOS 1.4.38 OK
```

### 20. prueba_luces_pasos_1437_gpu.py — FALLA

```
FALLA AssertionError({'incoming': [['hard', 'walk', 0.5], ['stone', 'run', 0.6]], 'modelCount': 67, 'missing': ['troceenC44', 'ltg', 'chayan', 'olecorsa', 'mocco', 'tyaiza', 'beluga', 'vivita', 'cactus', 'clip', 'torson', 'queguay', 'tonina', 'ficus', 'mepierdo', 'padelgti', 'pantera', 'reventon', 'compi', 'cassi', 'seta128', 'triplon'], 'custom': True, 'lensOnly': True, 'noon': 0, 'night': 3.6, 'idle': True, 'sameGeometry': True})
```

### 21. prueba_trinidad.py — OK

```
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=alta:34867']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=alta:34867']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
```

### 22. audit_obstaculos.py — OK

```
obstacles 180
[(('motorway', 'motorway'), 28), (('secondary', 'secondary_link'), 20), (('footway', 'unclassified'), 16), (('secondary', 'secondary'), 10), (('tertiary', 'tertiary'), 10), (('footway', 'service'), 9), (('footway', 'motorway'), 9), (('unclassified', 'motorway'), 7), (('motorway', 'motorway_link'), 7), (('primary', 'motorway_link'), 7), (('motorway_link', 'tertiary'), 5), (('service', 'service'), 5), (('motorway_link', 'motorway'), 5), (('tertiary', 'motorway'), 4), (('path', 'tertiary'), 4), (('motorway_link', 'motorway_link'), 3), (('tertiary', 'motorway_link'), 3), (('motorway', 'secondary_link'), 3), (('footway', 'tertiary'), 3), (('unclassified', 'unclassified'), 2)]
barreras en calzada 76 Counter({'muro de campo': 76})
```

### 23. prueba_reacciones_agua_gpu.py — OK

```
{'flee': 10, 'pursue': 10, 'lines': 5, 'fleeLines': 5, 'fight': True}
REACCIONES AL AGUA OK
```

### 24. prueba_diario_gps_gpu.py — OK

```
{'available': True, 'tracks': True, 'reopened': True, 'cleared': True, 'completed': True}
SEGUIMIENTO DEL DIARIO OK
```

### 25. prueba_coromoto.py — OK

```
{'bridge': 91, 'crossings': [{'top': 8.364674440510408, 'bottom': 1.8646744405104076, 'gap': 6.5, 'upperSurface': 8.517099607755956, 'lowerSurface': 2.0169504367669884, 'lowerDeck': 1.9846744405103907, 'upperSeesTunnel': False}, {'top': 8.954006905798895, 'bottom': 2.454006905798895, 'gap': 6.5, 'upperSurface': 9.106396611681241, 'lowerSurface': 2.6069887510541014, 'lowerDeck': 2.574006905798882, 'upperSeesTunnel': False}]}
```

Fotos/archivos nuevos en `tests/shots/`: audit_barreras.json, audit_obstaculos.json, baloncesto_tamano.jpg, basket_inicio.jpg, basket_partido.jpg, basket_tutorial.jpg, basket_zoom.jpg, conduccion.json, df_2244.jpg, entrada_mayex.jpg, entrada_rios_tejera.jpg, futbol_partido.jpg, futbol_tutorial.jpg, grandes_aeropuerto_depositos.jpg, grandes_aeropuerto_naves.jpg, grandes_aeropuerto_terminal.jpg, grandes_callejero_bencomo.jpg, grandes_guajara.jpg, grandes_obispado.jpg, grandes_tf13_alto.jpg, grandes_tf13_suelo.jpg, grandes_tranvia_alto.jpg, grandes_tranvia_cenital.jpg, grandes_tranvia_dentro.jpg, grandes_tranvia_trinchera.jpg, jugador_pie.jpg, jugador_pistola.jpg, jugador_punos.jpg, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg, v077_adelantado_junta.jpg, v077_adelantado_suelo_junta.jpg, v077_adelantado_suelo_suelta.jpg, v077_adelantado_suelta.jpg, v077_alto_junta.jpg, v077_alto_suelta.jpg, v077_casco_junta.jpg, v077_casco_suelta.jpg, v077_constitucion_junta.jpg, v077_constitucion_suelta.jpg, v0851_marcos_0.jpg, v0851_marcos_1.jpg, v0851_marcos_2.jpg, v0851_marcos_3.jpg, v0851_marcos_4.jpg
