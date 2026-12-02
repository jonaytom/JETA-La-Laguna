# Pruebas 1.4.71 — 2026-12-02 01:16 — 1/2 OK

Listas: futarb. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 1384 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_futbol_arbitro.py` | **FALLA** (repetida aparte) | 424 s |
| 2 | `prueba_futbol.py` | **OK** (repetida aparte) | 487 s |

## Detalle

### 1. prueba_futbol_arbitro.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
ARBITRO Y ESTADISTICAS FALLA
FALLA: árbitro, faltas o estadísticas del fútbol
--- repetida aparte:
shot ms 46.899999998509884
{"frame":1388,"calls":992,"triangles":11605081,"points":0,"lines":0} calls:992
partido {'fase': 'end', 'marcador': [3, 4], 'ref': 'Prueba', 'faltas': 0, 'regates': 7, 'tarjetas': 3, 'jugadores': 12, 'goles': 7, 'tiros': 17, 'robos': 0}
ARBITRO Y ESTADISTICAS FALLA
FALLA: árbitro, faltas o estadísticas del fútbol
```

### 2. prueba_futbol.py — OK (repetida aparte)

```
En la carga compartida falló por:
ARBITRO Y ESTADISTICAS FALLA
FALLA: árbitro, faltas o estadísticas del fútbol
--- repetida aparte:
shot ms 16.699999999254942
{"frame":1392,"calls":988,"triangles":12034217,"points":0,"lines":0} calls:988
foto futbol_partido
cpu {'ph': 'end', 'sc': [0, 1], 'golden': False}
resultado {"won":false,"score":[0,1]}
PARTIDO CPU OK
partido fácil 1 [6, 0]
partido fácil 2 [5, 0]
partido fácil 3 [7, 0]
equilibrio primer partido [18, 0] OK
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

Fotos/archivos nuevos en `tests/shots/`: futbol_partido.jpg, futbol_tutorial.jpg
