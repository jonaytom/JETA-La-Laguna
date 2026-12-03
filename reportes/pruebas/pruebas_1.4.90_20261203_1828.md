# Pruebas 1.4.90 — 2026-12-03 18:28 — 1/2 OK

Listas: c90c2. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 60 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_canarion.py` | **OK** | 0 s |
| 2 | `prueba_prologo_1427.py` | **FALLA** | 4 s |

## Detalle

### 1. herramientas/sonda_canarion.py — OK

```
CANARION {"en":[-109,86],"coche":[-107,92],"rumbo":1.26}
```

### 2. prueba_prologo_1427.py — FALLA

```
{'steps': [794, 609, 355, 61], 'triggered': True, 'start': 7, 'finish': 56, 'length': 2277, 'checkpoints': 8, 'sign': 9, 'cafe': 16, 'legalGrid': False, 'grid': {'same': False, 'oneway': True, 'ahead': -7, 'fwd': True, 'dot': -0.02, 'se': 2984, 'pe': 2986}, 'bothFaceRace': True} {'reward': 2500, 'side': 1}
PRÓLOGO Y CARRERA FALLA
```
