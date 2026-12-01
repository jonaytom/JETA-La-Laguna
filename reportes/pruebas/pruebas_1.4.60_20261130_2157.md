# Pruebas 1.4.60 — 2026-11-30 21:57 — 0/1 OK

Listas: trim. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 63 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_trim.py` | **FALLA** | 0 s |

## Detalle

### 1. herramientas/sonda_trim.py — FALLA

```
Traceback (prueba): Error("Page.evaluate: TypeError: Cannot read properties of null (reading 'byteLength')\n    at eval (eval at evaluate (:311:30), <anonymous>:3:180)\n    at $t.traverse (http://localhost:8765/three.module.min.js:2:63626)\n    at vo.traverse (http://localhost:8765/three.module.min.js:2:63690)\n    at eval (eval at evaluate (:311:30), <anonymous>:2:11)\n    at UtilityScript.evaluate (<anonymous>:318:
```
