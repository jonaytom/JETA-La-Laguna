# Pruebas 1.4.88 — 2026-12-03 09:48 — 0/1 OK

Listas: s89. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 67 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_aro_pies.py -541 -366 -530 -360 -550 -375` | **FALLA** | 0 s |

## Detalle

### 1. herramientas/sonda_aro_pies.py -541 -366 -530 -360 -550 -375 — FALLA

```
Traceback (prueba): Error("Page.evaluate: TypeError: Cannot read properties of null (reading 'matrixWorld')\n    at zd.raycast (http://localhost:8765/three.module.min.js:3:139896)\n    at q1 (http://localhost:8765/three.module.min.js:7:115022)\n    at u_.intersectObjects (http://localhost:8765/three.module.min.js:7:114876)\n    at eval (eval at evaluate (:311:30), <anonymous>:8:24)\n    at UtilityScript.evaluate (<an
error: THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.
```
