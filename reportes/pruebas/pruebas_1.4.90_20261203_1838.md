# Pruebas 1.4.90 — 2026-12-03 18:38 — 1/2 OK

Listas: c90c3. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 422 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_canarion.py` | **OK** | 0 s |
| 2 | `prueba_prologo_1427.py` | **FALLA** | 396 s |

## Detalle

### 1. herramientas/sonda_canarion.py — OK

```
CANARION {"en":[-153,218],"coche":[-158.1,221.8],"coche_y":-6.87,"suelo":-6.894286257626622,"terreno":-7.04,"bajo":false}
```

### 2. prueba_prologo_1427.py — FALLA

```
{'steps': [844, 684, 465, 137], 'triggered': True, 'start': 19, 'finish': 56, 'length': 1220, 'checkpoints': 5, 'sign': 9, 'cafe': 16, 'legalGrid': False, 'grid': {'same': False, 'oneway': True, 'ahead': -32, 'fwd': False, 'dot': 0.41, 'se': 2955, 'pe': 2985}, 'bothFaceRace': True} {'reward': 2500, 'side': 1}
PRÓLOGO Y CARRERA FALLA
```
