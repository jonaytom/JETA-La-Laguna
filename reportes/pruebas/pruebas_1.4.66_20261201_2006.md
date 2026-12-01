# Pruebas 1.4.66 — 2026-12-01 20:06 — 4/4 OK

Listas: rayos1466. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 640 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_rayos.py -788 -461 0 1` | **OK** | 403 s |
| 2 | `herramientas/sonda_rayos.py -788 -461 90 1` | **OK** | 57 s |
| 3 | `herramientas/sonda_rayos.py -788 -461 180 1` | **OK** | 71 s |
| 4 | `herramientas/sonda_rayos.py -788 -461 270 1` | **OK** | 73 s |

## Detalle

### 1. herramientas/sonda_rayos.py -788 -461 0 1 — OK

```
rayos desde X -788, Y -461, rumbo 0° (cosas a más de 1 m sobre el suelo y fuera de edificios: material | función | nombre: n · [x, y, altura, distancia])
   480  (caja, sin posiciones) ?ffffff | make < batchParked < buildParkedPart3 < buildParked < boot | aparcados   [[None, None, None, None], [None, None, None, None], [None, None, None, None], [None, None, None, None], [None, None, None, None]]
    12  ?2d3236 | Object.finish < buildInicioDetails < buildLandmarks < boot |    [[-782, -448, 10.2, 17], [-782, -451, 7.5, 13], [-784, -456, 4.4, 7], [-782, -451, 6.7, 13], [-784, -456, 3.9, 7]]
     2  ?d9a223 | Object.finish < buildInicioDetails < buildLandmarks < boot |    [[-781, -447, 9.6, 17], [-783, -455, 3.3, 8]]
     2  ?ffffff | buildWallsPart4 < buildWalls < boot |    [[-776, -344, 1.6, 118], [-794, -284, 1.6, 177]]
     1  ?3a3c3e | splitInstanced < optimizeCity < boot | inst   [[-903, -327, 7.1, 177]]
SONDA RAYOS OK
```

### 2. herramientas/sonda_rayos.py -788 -461 90 1 — OK

```
rayos desde X -788, Y -461, rumbo 90° (cosas a más de 1 m sobre el suelo y fuera de edificios: material | función | nombre: n · [x, y, altura, distancia])
   480  (caja, sin posiciones) ?ffffff | make < batchParked < buildParkedPart3 < buildParked < boot | aparcados   [[None, None, None, None], [None, None, None, None], [None, None, None, None], [None, None, None, None], [None, None, None, None]]
    13  ?d9a223 | Object.finish < buildInicioDetails < buildLandmarks < boot |    [[-785, -463, 3.5, 4], [-785, -463, 3.4, 3], [-785, -462, 3.4, 3], [-785, -462, 3.5, 3], [-785, -462, 3.5, 3]]
    11  ?2d3236 | Object.finish < buildInicioDetails < buildLandmarks < boot |    [[-785, -462, 4.3, 4], [-785, -461, 4.5, 4], [-785, -461, 4.5, 4], [-785, -463, 3.8, 4], [-785, -463, 3.9, 4]]
SONDA RAYOS OK
```

### 3. herramientas/sonda_rayos.py -788 -461 180 1 — OK

```
rayos desde X -788, Y -461, rumbo 180° (cosas a más de 1 m sobre el suelo y fuera de edificios: material | función | nombre: n · [x, y, altura, distancia])
   480  (caja, sin posiciones) ?ffffff | make < batchParked < buildParkedPart3 < buildParked < boot | aparcados   [[None, None, None, None], [None, None, None, None], [None, None, None, None], [None, None, None, None], [None, None, None, None]]
   480  ?d9a47c | makeHumanSkinnedPart3 < makeHumanSkinned < makeHuman < initPlayer < boot |    [[-788, -461, 1.8, 0], [-788, -461, 1.8, 0], [-788, -461, 1.8, 0], [-788, -461, 1.8, 0], [-788, -461, 1.8, 0]]
SONDA RAYOS OK
```

### 4. herramientas/sonda_rayos.py -788 -461 270 1 — OK

```
rayos desde X -788, Y -461, rumbo 270° (cosas a más de 1 m sobre el suelo y fuera de edificios: material | función | nombre: n · [x, y, altura, distancia])
   480  (caja, sin posiciones) ?ffffff | make < batchParked < buildParkedPart3 < buildParked < boot | aparcados   [[None, None, None, None], [None, None, None, None], [None, None, None, None], [None, None, None, None], [None, None, None, None]]
   480  ?d9a47c | makeHumanSkinnedPart3 < makeHumanSkinned < makeHuman < initPlayer < boot |    [[-788, -461, 1.7, 0], [-788, -461, 1.7, 0], [-788, -461, 1.7, 0], [-788, -461, 1.7, 0], [-788, -461, 1.7, 0]]
SONDA RAYOS OK
```

Fotos/archivos nuevos en `tests/shots/`: rayos_-788_-461_0.jpg, rayos_-788_-461_0.txt, rayos_-788_-461_180.jpg, rayos_-788_-461_180.txt, rayos_-788_-461_270.jpg, rayos_-788_-461_270.txt, rayos_-788_-461_90.jpg, rayos_-788_-461_90.txt
