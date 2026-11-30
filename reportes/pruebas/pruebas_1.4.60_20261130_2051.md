# Pruebas 1.4.60 — 2026-11-30 20:51 — 0/1 OK

Listas: lienzos1460. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 64 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_lienzos_basket.py` | **FALLA** | 2 s |

## Detalle

### 1. herramientas/sonda_lienzos_basket.py — FALLA

```
herramientas/sonda_lienzos_basket.py:8: SyntaxWarning: invalid escape sequence '\('
  let on = false; const where = () => (new Error().stack.split('\n').slice(2, 5).map(s => s.trim().replace(/^at /, '').replace(/\(.*\/([^/]+)\)/, '($1)')).join(' < '));
Traceback (prueba): Error('Page.evaluate: SyntaxError: Invalid or unexpected token\n    at eval (<anonymous>)\n    at UtilityScript.evaluate (<anonymous>:311:30)\n    at UtilityScript.<anonymous> (<anonymous>:1:44)')
```
