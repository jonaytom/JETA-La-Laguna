# Pruebas 1.4.59 — 2026-11-30 19:30 — 0/1 OK

Listas: bk1460. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 69 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_bk_salto.py` | **FALLA** | 3 s |

## Detalle

### 1. herramientas/foto_bk_salto.py — FALLA

```
Traceback (prueba): Error('Page.evaluate: ReferenceError: BKSHEET is not defined\n    at eval (eval at evaluate (:311:30), <anonymous>:1:9)\n    at UtilityScript.evaluate (<anonymous>:318:18)\n    at UtilityScript.<anonymous> (<anonymous>:1:44)')
```

Fotos/archivos nuevos en `tests/shots/`: conduccion.json
