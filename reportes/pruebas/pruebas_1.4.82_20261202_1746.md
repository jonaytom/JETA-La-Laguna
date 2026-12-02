# Pruebas 1.4.82 — 2026-12-02 17:46 — 0/1 OK

Listas: m83. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 61 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/oir_motores.py` | **FALLA** | 0 s |

## Detalle

### 1. herramientas/oir_motores.py — FALLA

```
Traceback (prueba): Error('Page.evaluate: ReferenceError: motorSynthSets is not defined\n    at eval (eval at evaluate (:311:30), <anonymous>:2:20)\n    at UtilityScript.evaluate (<anonymous>:318:18)\n    at UtilityScript.<anonymous> (<anonymous>:1:44)')
```

Fotos/archivos nuevos en `tests/shots/`: motores
