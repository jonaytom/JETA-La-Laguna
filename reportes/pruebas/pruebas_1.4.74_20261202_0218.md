# Pruebas 1.4.74 — 2026-12-02 02:18 — 0/2 OK

Listas: r75. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 128 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_rompibles_1475.py` | **FALLA** (repetida aparte) | 63 s |
| 2 | `herramientas/sonda_punto_choque.py 129 -110` | **FALLA** | 0 s |

## Detalle

### 1. prueba_rompibles_1475.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PUNTAS OK · ROMPER FALLA · VUELVE OK · SEÑAL Y PAPELERA OK · errores []
FALLA: rompibles 1.4.75
--- repetida aparte:
shot ms 57.400000002235174
{"frame":1392,"calls":984,"triangles":11638722,"points":0,"lines":0} calls:984
rompibles {'tipos': {'banco': 3981, 'terraza': 179, 'papelera': 4, 'senal': 1438}, 'bancos_puntas': [200, 200], 'lento': {'choca': True, 'v': 3, 'roto': False}, 'rapido': {'choca': True, 'v': 10, 'roto': False, 'danio': 0}, 'piezas_escondidas': 0, 'piezas_a_cero': 0, 'sin_choque': False, 'trozos_volando': 0, 'vuelve': True, 'senal': {'choque': True, 'roto': True, 'piezas': 3}, 'papelera': {'choque': True, 'roto': True, 'piezas': 1}}
PUNTAS OK · ROMPER FALLA · VUELVE OK · SEÑAL Y PAPELERA OK · errores []
FALLA: rompibles 1.4.75
```

### 2. herramientas/sonda_punto_choque.py 129 -110 — FALLA

```
no llegó a ejecutarse en la carga compartida
=== INICIO prueba_rompibles_1475.py
rompibles {'tipos': {'banco': 4001, 'terraza': 189, 'papelera': 4, 'senal': 1412}, 'bancos_puntas': [200, 200], 'lento': {'choca': True, 'v': 3.5, 'roto': False}, 'rapido': {'choca': True, 'v': 11.6, 'roto': False, 'danio': 3.1}, 'piezas_escondidas': 0, 'piezas_a_cero': 0, 'sin_choque': False, 'trozos_volando': 0, 'vuelve': True, 'senal': {'choque': True, 'roto': True, 'piezas': 3}, 'papelera': {'choque': True, 'roto': True, 'piezas': 1}}
PUNTAS OK · ROMPER FALLA · VUELVE OK · SEÑAL Y PAPELERA OK · errores []
FALLA: rompibles 1.4.75
```
