# Pruebas 1.4.74 — 2026-12-02 02:15 — 1/2 OK

Listas: r75. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 129 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_choque_mobiliario.py` | **OK** | 0 s |
| 2 | `prueba_rompibles_1475.py` | **FALLA** (repetida aparte) | 63 s |

## Detalle

### 1. herramientas/sonda_choque_mobiliario.py — OK

```
MOBILIARIO SIN CHOQUE (pieza: total, sin choque, a medias, ejemplos X Y)
  0.3x0.3 h0.3 #ffffff: 45792, 45784, 8, [[9294, -63], [9295, -63], [9294, -62]], sin: [[9294, -63, -17.7], [9295, -63, -17.7], [9294, -62, -17.6], [9295, -62, -17.6]]
  1.1x1.1 h0.6 #cfc8bb: 318, 0, 313, [[-89, 248], [-8, 11], [-9, 27]], sin: []
  0.7x0.7 h0.6 #ffffff: 305, 300, 5, [[129, -110], [130, -110], [132, -116]], sin: [[129, -110, 0], [130, -110, 0], [132, -116, 0], [130, -108, 0]]
  1.0x1.0 h0.3 #cfc8bb: 199, 0, 198, [[149, 8], [145, 11], [140, 11]], sin: []
  1.3x1.3 h1.1 #ffffff: 320, 110, 71, [[87, 14], [155, 93], [98, 172]], sin: [[87, 14, 0.1], [155, 93, 0.1], [98, 172, 0.1], [-86, -75, 0.1]]
  1.3x1.2 h1.1 #ffffff: 307, 106, 69, [[-125, 332], [-140, 387], [-153, 421]], sin: [[-125, 332, 0.1], [-140, 387, 0.1], [-153, 421, 0.1], [-164, 453, 0.1]]
  1.8x1.6 h0.5 #2b2b2b: 172, 0, 172, [[56, -182], [55, -180], [49, -194]], sin: []
  0.7x0.8 h0.8 #f0efe9: 172, 0, 169, [[56, -182], [55, -180], [49, -194]], sin: []
  1.1x1.2 h1.1 #ffffff: 288, 0, 158, [[-89, 248], [-100, 262], [-176, 486]], sin: []
  0.7x0.7 h0.4 #ffffff: 70, 70, 0, [[127, -117], [132, -118], [130, -119]], sin: [[127, -117, 0], [132, -118, 0], [130, -119, 0], [132, -117, 0]]
  1.2x1.3 h0.6 #ffffff: 15, 15, 0, [[237, -193], [350, -46], [342, 26]], sin: [[237, -193, 0], [350, -46, 0], [342, 26, 0], [349, 40, 0]]
  0.5x0.5 h0.8 #2f5d3a: 4, 0, 4, [[153, 12], [132, 10], [133, -2]], sin: []
  1.1x1.2 h1.3 #2b2d30: 1, 1, 0, [[3448, 1626]], sin: [[3448, 1626, 1.6]]
```

### 2. prueba_rompibles_1475.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PUNTAS OK · ROMPER FALLA · VUELVE OK · SEÑAL Y PAPELERA OK · errores []
FALLA: rompibles 1.4.75
--- repetida aparte:
shot ms 19.800000000745058
{"frame":1388,"calls":978,"triangles":11668197,"points":0,"lines":0} calls:978
rompibles {'tipos': {'banco': 3994, 'terraza': 184, 'papelera': 4, 'senal': 1427}, 'bancos_puntas': [200, 200], 'lento': {'choca': True, 'v': 3.5, 'roto': False}, 'rapido': {'choca': True, 'v': 11.6, 'roto': False, 'danio': 3.1}, 'piezas_escondidas': 0, 'piezas_a_cero': 0, 'sin_choque': False, 'trozos_volando': 0, 'vuelve': True, 'senal': {'choque': True, 'roto': True, 'piezas': 3}, 'papelera': {'choque': True, 'roto': True, 'piezas': 1}}
PUNTAS OK · ROMPER FALLA · VUELVE OK · SEÑAL Y PAPELERA OK · errores []
FALLA: rompibles 1.4.75
```
