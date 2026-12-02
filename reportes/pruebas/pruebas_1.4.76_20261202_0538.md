# Pruebas 1.4.76 — 2026-12-02 05:38 — 0/1 OK

Listas: c77. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 883 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_casa_1477.py` | **FALLA** (repetida aparte) | 442 s |

## Detalle

### 1. prueba_casa_1477.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
CASA FALLA · NEVERA OK · errores []
FALLA: casa 1.4.77
--- repetida aparte:
shot ms 60.399999998509884
{"frame":1388,"calls":984,"triangles":11896396,"points":0,"lines":0} calls:984
casa {"dentro": true, "sitios": {"tv": {"aviso": "E La tele · sin consola (la GOFIO-8 se vende en las jugueter", "cual": "tv", "libre": true, "llega": true}, "bed": {"aviso": "E Dormir hasta mañana y guardar la partida", "cual": "bed", "libre": true, "llega": false}, "sofa": {"aviso": "E Tirarte un rato en el sofá", "cual": "sofa", "libre": true, "llega": true}, "fridge": {"aviso": "E La nevera (vacía: compra en el súper)", "cual": "fridge", "libre": true, "llega": true}, "cook": {"aviso": "E Cocinar (la nevera está vacía)", "cual": "cook", "libre": true, "llega": true}, "shower": {"aviso": "E Darte una ducha", "cual": "shower", "libre": true, "llega": true}, "toilet": {"aviso": "E Ir al baño", "cual": "toilet", "libre": true, "llega": true}, "wash": {"aviso": "E Lavarte la cara", "cual": "wash", "libre": true, "llega": true}}}
nevera {'vacia': '<kbd>E</kbd> La nevera (vacía: compra en el súper)', 'comida': 2, 'salud': 75}
CASA FALLA · NEVERA OK · errores []
FALLA: casa 1.4.77
```

Fotos/archivos nuevos en `tests/shots/`: casa_1477.jpg
