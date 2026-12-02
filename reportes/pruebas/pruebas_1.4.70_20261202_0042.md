# Pruebas 1.4.70 — 2026-12-02 00:42 — 0/1 OK

Listas: danos. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 129 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_danos_coche.py` | **FALLA** (repetida aparte) | 63 s |

## Detalle

### 1. prueba_danos_coche.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
DAÑOS FALLA
FALLA: coches que se rompen
--- repetida aparte:
shot ms 24.5
{"frame":1388,"calls":986,"triangles":11539109,"points":0,"lines":0} calls:986
daños {'sano': 0, 'tocado': 0, 'casi': 0, 'humo': 8, 'fuego': 9, 'aviso': '¡El motor está ardiendo! Sal del coche', 'explota': True, 'dano': 42}
DAÑOS FALLA
FALLA: coches que se rompen
```
