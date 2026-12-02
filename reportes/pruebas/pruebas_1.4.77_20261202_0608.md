# Pruebas 1.4.77 — 2026-12-02 06:08 — 1/3 OK

Listas: r78. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 189 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_rompibles_1475.py` | **FALLA** (repetida aparte) | 62 s |
| 2 | `prueba_logros_1476.py` | **OK** (repetida aparte) | 62 s |
| 3 | `herramientas/foto_logros.py` | **FALLA** | 0 s |

## Detalle

### 1. prueba_rompibles_1475.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PUNTAS OK · ROMPER OK · VUELVE OK · SEÑAL Y PAPELERA OK · FAROLA DOBLADA FALLA · errores []
FALLA: rompibles 1.4.75
--- repetida aparte:
shot ms 39.19999999552965
{"frame":1388,"calls":982,"triangles":11504373,"points":0,"lines":0} calls:982
rompibles {'tipos': {'banco': 3992, 'terraza': 174, 'papelera': 4, 'farola': 10411, 'senal': 1402}, 'bancos_puntas': [200, 200], 'lento': {'choca': True, 'v': 2.3, 'roto': False}, 'rapido': {'choca': False, 'v': 11.5, 'roto': True, 'danio': 1.5}, 'piezas_escondidas': 2, 'piezas_a_cero': 2, 'sin_choque': True, 'trozos_volando': 6, 'vuelve': True, 'senal': {'choque': True, 'roto': True, 'piezas': 3}, 'papelera': {'choque': True, 'roto': True, 'piezas': 1}, 'farola': {'doblada': True, 'piezas': 1, 'tumbadas': 1, 'ceros': 0}}
PUNTAS OK · ROMPER OK · VUELVE OK · SEÑAL Y PAPELERA OK · FAROLA DOBLADA FALLA · errores []
FALLA: rompibles 1.4.75
```

### 2. prueba_logros_1476.py — OK (repetida aparte)

```
En la carga compartida falló por:
PUNTAS OK · ROMPER OK · VUELVE OK · SEÑAL Y PAPELERA OK · FAROLA DOBLADA FALLA · errores []
FALLA: rompibles 1.4.75
--- repetida aparte:
shot ms 2.5
{"frame":1386,"calls":982,"triangles":11376429,"points":0,"lines":0} calls:982
logros y muros {'total': 20, 'aviso': True, 'cinturon': True, 'puno': False, 'vitrina': True, 'cerrada': True, 'guardado': True, 'cargado': True, 'muro_san_antonio': 60}
LOGROS OK · MURO SAN ANTONIO OK · errores []
<string>:21: SyntaxWarning: invalid escape sequence '\?'
```

### 3. herramientas/foto_logros.py — FALLA

```
no llegó a ejecutarse en la carga compartida
=== INICIO prueba_rompibles_1475.py
rompibles {'tipos': {'banco': 3976, 'terraza': 175, 'papelera': 4, 'farola': 10422, 'senal': 1429}, 'bancos_puntas': [200, 200], 'lento': {'choca': True, 'v': 1.8, 'roto': False}, 'rapido': {'choca': False, 'v': 11.5, 'roto': True, 'danio': 1.5}, 'piezas_escondidas': 2, 'piezas_a_cero': 2, 'sin_choque': True, 'trozos_volando': 6, 'vuelve': True, 'senal': {'choque': True, 'roto': True, 'piezas': 3}, 'papelera': {'choque': True, 'roto': True, 'piezas': 1}, 'farola': {'doblada': True, 'piezas': 1, 'tumbadas': 1, 'ceros': 0}}
PUNTAS OK · ROMPER OK · VUELVE OK · SEÑAL Y PAPELERA OK · FAROLA DOBLADA FALLA · errores []
FALLA: rompibles 1.4.75
```
