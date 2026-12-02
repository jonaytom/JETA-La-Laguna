# Pruebas 1.4.88 — 2026-12-02 22:01 — 27/29 OK

Listas: cambios, version. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 3184 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_arranque.py` | **OK** | 2 s |
| 2 | `prueba_guardar_cargar.py` | **OK** | 3 s |
| 3 | `prueba_bordes.py` | **OK** | 0 s |
| 4 | `prueba_conduccion_tuneles_puentes.py` | **OK** (repetida aparte) | 537 s |
| 5 | `prueba_parking_cristo.py` | **OK** (repetida aparte) | 64 s |
| 6 | `prueba_pasos.py` | **OK** | 2 s |
| 7 | `herramientas/foto_jugador.py` | **OK** | 0 s |
| 8 | `prueba_077.py` | **OK** | 1 s |
| 9 | `prueba_misiones_guardado.py` | **OK** | 17 s |
| 10 | `prueba_codex_1487.py` | **OK** | 0 s |
| 11 | `prueba_coche_y_boca.py` | **OK** | 1 s |
| 12 | `prueba_freno_mano.py` | **OK** | 0 s |
| 13 | `prueba_peralte.py` | **OK** | 0 s |
| 14 | `prueba_muerte_coche.py` | **OK** | 7 s |
| 15 | `prueba_creador.py` | **OK** | 0 s |
| 16 | `prueba_aspecto_1478.py` | **FALLA** (repetida aparte) | 61 s |
| 17 | `prueba_suelo_genero_1481.py` | **OK** (repetida aparte) | 61 s |
| 18 | `prueba_persecuciones.py` | **OK** (repetida aparte) | 444 s |
| 19 | `prueba_diario.py` | **OK** (repetida aparte) | 62 s |
| 20 | `prueba_mapa_reventon_1439_gpu.py` | **FALLA** (repetida aparte) | 61 s |
| 21 | `prueba_vestuario.py` | **OK** (repetida aparte) | 62 s |
| 22 | `prueba_motos_aparcadas_gpu.py` | **OK** (repetida aparte) | 61 s |
| 23 | `prueba_modelos_1438_gpu.py` | **OK** (repetida aparte) | 61 s |
| 24 | `prueba_luces_pasos_1437_gpu.py` | **OK** (repetida aparte) | 433 s |
| 25 | `prueba_trinidad.py` | **OK** (repetida aparte) | 441 s |
| 26 | `audit_obstaculos.py` | **OK** (repetida aparte) | 62 s |
| 27 | `prueba_reacciones_agua_gpu.py` | **OK** (repetida aparte) | 460 s |
| 28 | `prueba_diario_gps_gpu.py` | **OK** (repetida aparte) | 62 s |
| 29 | `prueba_coromoto.py` | **OK** (repetida aparte) | 63 s |

## Detalle

**Archivos cambiados desde la última tanda de pruebas** (eligen las pruebas): `build.py`, `data/falda_sentada.json`, `data/gorra_codex.json`, `data/vestuario_codex.json`, `scripts/pruebas/c88.txt`, `scripts/pruebas/c88g.txt`, `scripts/publicar.log`, `src/06a_humans.js`, `src/06aa_ropa.js`, `src/06b_vmodels.js`, `src/08c_creador.js`, `src/12_missions.js`, `src/12o_aspecto.js`, `tests/herramientas/foto_falda_moto.py`, `tests/herramientas/foto_gorra.py`, `tests/herramientas/foto_ropa_verano.py`, `tests/prueba_mapa_reventon_1439_gpu.py`, `tools/blender/cajas_blend.py`, `tools/blender/exportar_gorra_codex.py`, `tools/blender/exportar_prendas_codex.py`, `tools/blender/listar_blend.py`

### 1. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 51, 'peor': 473, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 2. prueba_guardar_cargar.py — OK

```
saved {"v":1,"t":1796245769529,"label":"test","player":{"x":-182.65839693129425,"z":784.3360607103941,"h":0,"health":77,"money":1234},"car":{"type":"bus","model":"guagua","color":2067020,"h":3.0123732081837398,"x":-184.65839693129425,"z":784.3360607103941},"char":{"nombre":"Ayoze","apodo":"El Chopa","fema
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
{"edificios_en_zonas_quitadas":3250}
```

### 4. prueba_conduccion_tuneles_puentes.py — OK (repetida aparte)

```
En la carga compartida falló por:
CONDUCCION FALLA
--- repetida aparte:
shot ms 15.5
{"frame":1390,"calls":926,"triangles":11181068,"points":0,"lines":0} calls:926
roads 141
failed 0 of 141 · conocidos 0
CONDUCCION OK
```

### 5. prueba_parking_cristo.py — OK (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'escalera': [161, -595], 'fin': [170, -590.6], 'sobre_suelo': -5.32, 'salio': False, 'stuck': {'at': [170.01, -590.57, -5.32], 'dbg': []}}, {'escalera': [219, -597], 'fin': [210, -601.2], 'sobre_suelo': -5.01, 'salio': False, 'stuck': {'at': [209.98, -601.17, -5.01], 'dbg': []}}])
--- repetida aparte:
shot ms 25.299999997019768
{"frame":1390,"calls":906,"triangles":11249075,"points":0,"lines":0} calls:906
{'escalera': [161, -595], 'fin': [144.8, -603.4], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
{'escalera': [219, -597], 'fin': [235.2, -588.3], 'sobre_suelo': 0.17, 'salio': True, 'stuck': None}
coche {'rampa': [260, -552], 'hueco_min_techo': 2.08, 'profundidad': 5.4, 'en_sala': True, 'fin': [208, -578]}
coche {'rampa': [120, -640], 'hueco_min_techo': 2.08, 'profundidad': 5.6, 'en_sala': True, 'fin': [178, -610]}
```

### 6. prueba_pasos.py — OK

```
trote clip Jog_Fwd_Loop vel 4.3 pasos 11 en 4.32 s -> 2.55 pasos/s lados [-1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1] intervalos (ms) [383, 400, 383, 400, 383, 400, 383, 400, 383, 383] desfase hasta el apoyo (ms) [-17, 0, -17, -17, -17, -17, -17, -17, -17, -17, -17]
sprint clip Sprint_Loop vel 7.4 pasos 13 en 4.32 s -> 3.01 pasos/s lados [-1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1] intervalos (ms) [417, 367, 317, 250, 417, 367, 317, 250, 433, 350, 317, 250] desfase hasta el apoyo (ms) [83, 67, -33, 67, 83, 67, -33, 67, 83, 50, -17, 67, 83]
andar clip Walk_Loop vel 1.6 pasos 7 en 4.32 s -> 1.62 pasos/s lados [-1, 1, -1, 1, -1, 1, -1] intervalos (ms) [550, 567, 567, 567, 550, 567] desfase hasta el apoyo (ms) [-33, -33, -33, -33, -33, -33, -33]
muestras listas: True
reproducción sin errores
```

### 7. herramientas/foto_jugador.py — OK

```
de pie [["CylinderGeometry",-0.25,1.02,-0.29,"lowerarm_l"],["CylinderGeometry",-0.28,1.03,-0.3,"lowerarm_l"]]
puños apuntando [["CylinderGeometry",-0.29,0.93,-0.14,"lowerarm_l"],["CylinderGeometry",-0.31,0.93,-0.16,"lowerarm_l"]]
pistola apuntando [["CylinderGeometry",-0.31,0.95,-0.12,"lowerarm_l"],["CylinderGeometry",-0.33,0.96,-0.14,"lowerarm_l"]]
```

### 8. prueba_077.py — OK

```
juntado {'stats': {'sueltas': 7309, 'juntadas': 6263, 'mallas': 1846, 'ms': 132, 'no': {'grupo con nombre': 4803, 'pieza singular': 14, 'varios materiales': 20, 'userData': 538, 'onBeforeRender': 1}, 'ejemplos': {'pieza singular': [[0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry']], 'varios materiales': [[2269, 3389, 'BoxGeometry'], [2238, 3460, 'CylinderGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry'], [0, 0, 'BufferGeometry']], 'userData': [[-399, 749, 'BoxGeometry'], [-399, 749, 'BoxGeometry'], [-399, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry'], [-400, 749, 'BoxGeometry']], 'onBeforeRender': [[-147, -618, 'ShapeGeometry']]}, 'ultimoId': 26926}, 'fusion': 1846, 'celdas': 3946, 'lod': 10455, 'peatones_enteros': 30}
distancia {'cerca': [82, 82], 'lejos': [0, 7268], 'niebla': 1275}
aparcados {'grupos': 0, 'coches': 6830, 'instanciados': True, 'escala_antes': 1, 'escala_despues': 0, 'color': True, 'shaders_rotos': 0}
carga total 27802 ms; plazas [129] aparcados [1361]
junta piezas 6254
foto v077_adelantado_junta
foto v077_adelantado_suelo_junta
foto v077_casco_junta
foto v077_alto_junta
foto v077_constitucion_junta
suelta piezas 6254
foto v077_adelantado_suelta
foto v077_adelantado_suelo_suelta
foto v077_casco_suelta
foto v077_alto_suelta
foto v077_constitucion_suelta
errores [] shader []
PRUEBA 077 OK
```

### 9. prueba_misiones_guardado.py — OK

```
a mitad: {"act":"Atraco en la farmacia","m":{"v":4,"story":6,"skip":[],"storyDone":false,"side":0,"sideOpen":false,"obispo":0,"torneo":0,"copa":0,"secreta":0,"carreras":0,"log":{"Atraco en la farmacia":[["Rayco «El Blanco»","«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»",1796245886909],["El Chopa","Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.",1796245886940],["Rayco «El Blanco»","«Mmm... radio... ¡brrr!... farmacia... atraco... ¡ahora!»",1796245886962],["Radio de la Local (en el escáner de El Blanco)","Atraco en curso en Guacimara C. Hernandez. Dos individuos. Todas las patrullas ocupadas en las fiestas.",1796245886983],["El Chopa","Nadie va a ir... Vamos nosotros. Una banda que defiende su barrio. ¡Al lío!",1796245887006],["Ladrón con pasamontañas","¿Y tú quién eres, el de la nariz? ¡Esto no va contigo, pibe!",1796245887061],["El Chopa","Suelta la caja de las tiritas y ven p'acá.",1796245887093],["Ladrón (en el suelo)","¡Ay, ay! ¡Vale, vale, me rindo! Pero mi colega ya se va con la caja...",1796245894779]]},"gang":{"formed":false,"name":"","members":[],"casa":{"intro":false,"owned":[],"rent":null,"day":1,"food":0,"lastTod":12.035999999999948},"arcade":{"scores":{},"bought":[],"console":false,"invited":false},"sastronTut":false,"defenders":false,"patrol":false,"basketTut":false,"futbolTut":false,"jugueterias":false,"maleIntro":false,"rifleTut":false,"obispoIntro":false},"active":"Atraco en la farmacia"},"blips":2,"lawful":true,"tg":0,"dlg":false,"toast":"Lo tienes todo en el diario: J"}
cargada: {'act': None, 'm': {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 0, 'sideOpen': False, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {'Atraco en la farmacia': [['Rayco «El Blanco»', '«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»', 1796245886909], ['El Chopa', 'Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.', 1796245886940], ['Rayco «El Blanco»', '«Mmm... radio... ¡brrr!... farmacia... atraco... ¡ahora!»', 1796245886962], ['Radio de la Local (en el escáner de El Blanco)', 'Atraco en curso en Guacimara C. Hernandez. Dos individuos. Todas las patrullas ocupadas en las fiestas.', 1796245886983], ['El Chopa', 'Nadie va a ir... Vamos nosotros. Una banda que defiende su barrio. ¡Al lío!', 1796245887006], ['Ladrón con pasamontañas', '¿Y tú quién eres, el de la nariz? ¡Esto no va contigo, pibe!', 1796245887061], ['El Chopa', "Suelta la caja de las tiritas y ven p'acá.", 1796245887093], ['Ladrón (en el suelo)', '¡Ay, ay! ¡Vale, vale, me rindo! Pero mi colega ya se va con la caja...', 1796245894779]]}, 'gang': {'formed': False, 'name': '', 'members': [], 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 1, 'food': 0, 'lastTod': 12.037111111111058}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': False}, 'active': None}, 'blips': 2, 'lawful': False, 'tg': 0, 'dlg': False, 'toast': 'La misión «Atraco en la farmacia» se guardó a medias: empieza de nuevo en su círculo'}
1 guardar a mitad: OK (coches de misión sueltos: 0)
tras fallar: {'act': None, 'm': {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 0, 'sideOpen': False, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {'Atraco en la farmacia': [['Rayco «El Blanco»', '«Brrr... Chopa... mmm... la pistola... psss... bolas... de plástico.»', 1796245900245], ['El Chopa', 'Ya, Blanco, ya me lo dijiste: aire comprimido, bolas de plástico. Pupa sí, pero no mata.', 1796245900259]]}, 'gang': {'formed': False, 'name': '', 'members': [], 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 1, 'food': 0, 'lastTod': 12.041555555555496}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}, 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': True}, 'active': None}, 'blips': 2, 'lawful': False, 'tg': 0, 'dlg': True, 'toast': 'prueba de reintento'}
2 reintentar: OK Atraco en la farmacia
3 partida antigua: OK {'v': 4, 'story': 6, 'skip': [], 'storyDone': False, 'side': 1, 'sideOpen': True, 'obispo': 0, 'torneo': 0, 'copa': 0, 'secreta': 0, 'carreras': 0, 'log': {}, 'gang': {'formed': True, 'name': 'Los Chopas', 'members': ['boca'], 'sastronTut': False, 'defenders': False, 'patrol': False, 'basketTut': False, 'futbolTut': False, 'jugueterias': False, 'maleIntro': False, 'rifleTut': False, 'obispoIntro': True, 'casa': {'intro': False, 'owned': [], 'rent': None, 'day': 0, 'food': 0, 'lastTod': 12.043999999999937}, 'arcade': {'scores': {}, 'bought': [], 'console': False, 'invited': False}}, 'active': None}
4 orden por zonas (partida de antes): OK {'sig': 'Los bancos del Adelantado', 'skip': ['El carterista del Cristo', 'Baches en la Vía de Ronda'], 'sig2': 'Los bancos del Adelantado', 'skip2': ['El carterista del Cristo', 'Baches en la Vía de Ronda']}
ERRORES JS: []
CONTINUIDAD OK
```

### 10. prueba_codex_1487.py — OK

```
codex {"tacon": [["superSlim", "codex"], ["extraSlim", "codex"], ["normal", "codex"], ["athletic", "codex"], ["fat", "codex"], ["extraFat", "codex"], ["superFat", "codex"]], "motos": {"pci125": {"lod": "pci125L", "lejos": true}, "hplus125": {"lod": "hplus125L", "lejos": true}, "fredom50": {"lod": "fredom50L", "lejos": true}, "np750z": {"lod": "np750zL", "lejos": true}, "cbd1000": {"lod": "cbd1000L", "lejos": true}, "notenes700": {"lod": "notenes700L", "lejos": true}, "zyp750": {"lod": "zyp750L", "lejos": true}}}
PIE DE TACÓN OK · MOTOS LEJANAS OK · errores []
```

### 11. prueba_coche_y_boca.py — OK

```
{"modelo":"Farm Traficc","t0a100":"11.2","punta":"126","maxV":"151","boca":["-531.4","-351.8"],"inicio":["-532.0","-353.7"],"coords":"X -730 · Y 0 · 558 m"}
```

### 12. prueba_freno_mano.py — OK

```
sin freno de mano {'derrape_1s': 0, 'kmh_1s': 52, 'giro_1s_grados': 82, 'derrape_final': 0, 'kmh_3s': 36, 'giro_3s_grados': 256, 'derrape_max_grados': 0}
con freno de mano {'derrape_1s': 60, 'kmh_1s': 36, 'giro_1s_grados': 155, 'derrape_final': 90, 'kmh_3s': 7, 'giro_3s_grados': 187, 'derrape_max_grados': 90}
toque de 0,5 s y suelta {'derrape_1s': 32, 'kmh_1s': 42, 'giro_1s_grados': 118, 'derrape_final': 0, 'kmh_3s': 55, 'giro_3s_grados': 185, 'derrape_max_grados': 32}
OK
```

### 13. prueba_peralte.py — OK

```
{'pendLat': '71%', 'ruedas_altura_eje_sobre_suelo': [-0.21, -0.14, -0.2, -0.13], 'dif': 0.08}
{'pendLat': '67%', 'ruedas_altura_eje_sobre_suelo': [0.45, 0.55, 0.47, 0.58], 'dif': 0.13}
{'pendLat': '67%', 'ruedas_altura_eje_sobre_suelo': [0.21, -0.73, 0.88, -0.07], 'dif': 1.61}
{'pendLat': '64%', 'ruedas_altura_eje_sobre_suelo': [0.6, 0.7, 0.58, 0.64], 'dif': 0.12}
{'pendLat': '54%', 'ruedas_altura_eje_sobre_suelo': [0.78, 0.04, 0.32, -0.42], 'dif': 1.2}
{'pendLat': '51%', 'ruedas_altura_eje_sobre_suelo': [0.93, 0.75, 0.93, 0.81], 'dif': 0.18}
```

### 14. prueba_muerte_coche.py — OK

```
t 0 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 1 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 2 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 3 {"st":"play","dead":false,"car":false,"hp":100}
t 4 {"st":"play","dead":false,"car":false,"hp":100}
t 5 {"st":"play","dead":false,"car":false,"hp":100}
ERR []
```

### 15. prueba_creador.py — OK

```
creador {'abre': True, 'cuerpo': {'female': True, 'hairStyle': None, 'alto': 0}, 'empieza': True, 'char': {'nombre': 'Yaiza', 'apodo': 'La Rubia', 'female': True, 'size': 'normal', 'skin': 14263420, 'hair': 1709072, 'hairStyle': None, 'beard': False, 'height': 1.62, 'shirt': 2051371, 'pants': 2832981, 'shoes': 15921906, 'top': 'Camisa', 'bottom': 'Vaqueros', 'feet': 'Running', 'capStyle': None, 'cap': 1710618}, 'texto': ['Habla con La Rubia', 'LA RUBIA', 'Yaiza «La Rubia»', 'la Rubia vuelve'], 'guarda': True, 'carga': True, 'vieja': True}
CREADOR OK
```

### 16. prueba_aspecto_1478.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 60.29999999701977
{"frame":1390,"calls":923,"triangles":11349079,"points":0,"lines":0} calls:923
aspecto {"tiendas": {"E": 19, "V": 69, "Y": 6}, "aviso": "E Cortarte el pelo en Peluquería Diego o Nada · 25 €", "abre": true, "filas": ["Pelo", "Color de pelo", "Barba"], "pagado": {"dinero": 975, "pelo_cambia": true, "estado": "play"}, "filas_ropa": ["Arriba", "Color de arriba", "Abajo", "Color de abajo", "Calzado", "Color del calzado", "Gorra", "Color de la gorra"], "sin_pagar": {"igual": true, "dinero_igual": true, "estado": "play"}}
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
```

### 17. prueba_suelo_genero_1481.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 60.29999999701977
{"frame":1390,"calls":927,"triangles":11154851,"points":0,"lines":0} calls:927
suelo y género {"suelo": {"pintado": 2.84, "pies": 2.84, "baliza": 2.95}, "ella": ["¡Mi niña! ¿Tú eres la Chopa, la de la banda nueva? Tú eres la jefa, Chopa.", "NAYRA «LA CHOPA»", "Venga, jefa. El jefe se ha escapado."], "ropa": {"skin": 14263420, "shirt": 2051371, "pants": 2832981, "hair": 1709072, "shoes": 15921906, "sole": 14034984, "height": 1.83, "female": true, "shoeStyle": "Tacón", "beard": false, "sleeve": false, "longPants": false, "topName": "Tirantes", "bottomName": "Falda", "hairStyle": "Hair_SimpleParted", "hd": true, "watch": 13224393, "build": {"size": "normal"}}, "tacon": [["superSlim", "codex"], ["extraSlim", "codex"], ["normal", "codex"], ["athletic", "codex"], ["fat", "codex"], ["extraFat", "codex"], ["superFat", "codex"]], "el": "¡Mi niño! Tú eres el jefe, Chopa."}
SUELO PINTADO OK · FEMENINO OK · PRENDAS OK · PIE DE TACÓN DE CODEX OK · errores []
```

### 18. prueba_persecuciones.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 23.5
{"frame":1386,"calls":915,"triangles":11304749,"points":0,"lines":0} calls:915
[6] Atraco en la farmacia: a pie: a 5 m, recorre 0 m en 3 s, salto máx 0.30 m OK
[8] Los bancos del Adelantado: a pie: a 6 m, recorre 12 m en 3 s, salto máx 0.14 m OK
[10] El carterista del Cristo: a pie: a 7 m, recorre 8 m en 3 s, salto máx 0.14 m OK
[12] El rally de La Esperanza: coche: a 6 m, recorre 0 m en 3 s, salto máx 0.00 m OK
[14] Escolta a la guagua del Romero: coche: a 4 m, recorre 0 m en 3 s, salto máx 0.00 m OK
[15] La guagua de la broma: coche: a 1420 m, recorre 7 m en 3 s, salto máx 0.15 m OK
[16] Grafiteros en el tranvía: a pie: a 6 m, recorre 15 m en 3 s, salto máx 0.17 m OK | a pie: a 10 m, recorre 11 m en 3 s, salto máx 0.17 m OK
[17] Noche en el aeropuerto: coche: a 21 m, recorre 24 m en 3 s, salto máx 0.50 m OK
PERSECUCIONES OK
```

### 19. prueba_diario.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 26.5
{"frame":1388,"calls":917,"triangles":10818636,"points":0,"lines":0} calls:917
activa Una botella para Coco
abierto True misiones 3
detalle Una botella para Coco | Historia · Te la da Coco · En curso | ➜ Busca a Coco junto a el Café Brasilito | De lo más reciente a lo primero |  | Coco: Mira, yo no hablo con la garganta seca. Tráeme una botella de Ron Arrecostao de Café Brasilito, la que tiene la puerta abierta. Y de las grandes. |  | C
lineas guardadas 3
historia tras reiniciar 0
cerrado True estado play
errores JS []
DIARIO OK
```

### 20. prueba_mapa_reventon_1439_gpu.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 60.900000005960464
{"frame":1388,"calls":919,"triangles":11647258,"points":0,"lines":0} calls:919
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

### 21. prueba_vestuario.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 13.0
{"frame":1388,"calls":926,"triangles":11360752,"points":0,"lines":0} calls:926
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'normal': 6332, 'fat': 1202, 'extraSlim': 1139, 'superSlim': 203, 'extraFat': 403, 'athletic': 533, 'superFat': 188}, 'riderCrowd': {'normal': 6499, 'athletic': 585, 'fat': 1211, 'extraSlim': 1097, 'extraFat': 401, 'superSlim': 207}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 14034984, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 22. prueba_motos_aparcadas_gpu.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 3.7000000029802322
{"frame":1390,"calls":917,"triangles":11253502,"points":0,"lines":0} calls:917
Motos aparcadas: {'total': 6965, 'motorcycles': 1045, 'models': 9, 'activated': [True, True]}
```

### 23. prueba_modelos_1438_gpu.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 16.900000005960464
{"frame":1390,"calls":922,"triangles":11510853,"points":0,"lines":0} calls:922
Modelos revisados cargados: 12
Fallos: []
PRUEBA MODELOS 1.4.38 OK
```

### 24. prueba_luces_pasos_1437_gpu.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 2.5
{"frame":1388,"calls":917,"triangles":11322790,"points":0,"lines":0} calls:917
{'incoming': [['hard', 'walk', 0.5], ['stone', 'run', 0.6]], 'modelCount': 67, 'missing': [], 'custom': True, 'lensOnly': True, 'noon': 0, 'night': 3.6, 'idle': True, 'sameGeometry': True}
FAROS Y PASOS OK
```

### 25. prueba_trinidad.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 22.0
{"frame":1386,"calls":918,"triangles":11575358,"points":0,"lines":0} calls:918
widths [6]
invaden []
aparcamientos [{'name': 'Parking Trinidad', 'x': -113, 'z': 106, 'yF': -13.5}, {'name': 'Parking Trinidad', 'x': -133, 'z': 163, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -153, 'z': 221, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -173, 'z': 278, 'yF': -14.2}, {'name': 'Parking Trinidad', 'x': -193, 'z': 336, 'yF': -13.9}, {'name': 'Parking Trinidad', 'x': -213, 'z': 394, 'yF': -13.7}, {'name': 'Parking Trinidad', 'x': -233, 'z': 451, 'yF': -13.2}]
nuevas 9
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-85, 28], 'profundidad': 8.2, 'en_sala': True, 'fin': [-105, 82], 'golpes': [[-105, 82, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36306']]}
coche {'aparcamiento': 'Parking Trinidad', 'rampa': [-244, 524], 'profundidad': 7.3, 'en_sala': True, 'fin': [-229, 476], 'golpes': [[-230, 478, 6, 'at Car.physics (http://localhost:8765/test.html?q=baja:36306']]}
foto trinidad_rampa_1
foto trinidad_rampa_1_alto
foto trinidad_rampa_7
foto trinidad_rampa_7_alto
foto trinidad_pedrozerolo
foto trinidad_pedrozerolo_calle
errores JS []
TRINIDAD OK
```

### 26. audit_obstaculos.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 57.599999994039536
{"frame":1390,"calls":924,"triangles":11566854,"points":0,"lines":0} calls:924
obstacles 0
[]
barreras en calzada 77 Counter({'muro de campo': 77})
```

### 27. prueba_reacciones_agua_gpu.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 26.900000005960464
{"frame":1388,"calls":932,"triangles":11574949,"points":0,"lines":0} calls:932
{'flee': 10, 'pursue': 10, 'lines': 5, 'fleeLines': 5, 'fight': True}
REACCIONES AL AGUA OK
```

### 28. prueba_diario_gps_gpu.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 34.80000001192093
{"frame":1390,"calls":923,"triangles":11257609,"points":0,"lines":0} calls:923
{'available': True, 'tracks': True, 'reopened': True, 'cleared': True, 'completed': True}
SEGUIMIENTO DEL DIARIO OK
```

### 29. prueba_coromoto.py — OK (repetida aparte)

```
En la carga compartida falló por:
BARBERÍA OK · ROPA SIN PAGAR FALLA · errores []
FALLA: aspecto 1.4.78
--- repetida aparte:
shot ms 23.399999991059303
{"frame":1388,"calls":937,"triangles":12321331,"points":0,"lines":0} calls:937
{'bridge': 91, 'crossings': [{'top': 8.364674440510408, 'bottom': 1.8646744405104076, 'gap': 6.5, 'upperSurface': 8.517099607755956, 'lowerSurface': 2.0169504367669884, 'lowerDeck': 1.9846744405103907, 'upperSeesTunnel': False}, {'top': 8.954006905798895, 'bottom': 2.454006905798895, 'gap': 6.5, 'upperSurface': 9.106396611681241, 'lowerSurface': 2.6069887510541014, 'lowerDeck': 2.574006905798882, 'upperSeesTunnel': False}]}
```

Fotos/archivos nuevos en `tests/shots/`: audit_barreras.json, audit_obstaculos.json, conduccion.json, df_4599.jpg, faros1437_apagados.jpg, faros1437_encendidos.jpg, jugador_pie.jpg, jugador_pistola.jpg, jugador_punos.jpg, trinidad_pedrozerolo.jpg, trinidad_pedrozerolo_calle.jpg, trinidad_rampa_1.jpg, trinidad_rampa_1_alto.jpg, trinidad_rampa_7.jpg, trinidad_rampa_7_alto.jpg, v077_adelantado_junta.jpg, v077_adelantado_suelo_junta.jpg, v077_adelantado_suelo_suelta.jpg, v077_adelantado_suelta.jpg, v077_alto_junta.jpg, v077_alto_suelta.jpg, v077_casco_junta.jpg, v077_casco_suelta.jpg, v077_constitucion_junta.jpg, v077_constitucion_suelta.jpg
