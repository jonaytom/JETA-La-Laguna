# Pruebas 1.4.88 — 2026-12-03 09:49 — 0/1 OK

Listas: s89. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 64 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_aro_pies.py -541 -366 -530 -360 -550 -375` | **FALLA** | 1 s |

## Detalle

### 1. herramientas/sonda_aro_pies.py -541 -366 -530 -360 -550 -375 — FALLA

```
Traceback (prueba): Error("Page.evaluate: TypeError: Cannot read properties of null (reading '0')\n    at Be.getX (http://localhost:8765/three.module.min.js:3:95124)\n    at w.fromBufferAttribute (http://localhost:8765/three.module.min.js:3:23342)\n    at $t.getVertexPosition (http://localhost:8765/three.module.min.js:3:149171)\n    at Sx (http://localhost:8765/three.module.min.js:3:151467)\n    at $t._computeInterse
```
