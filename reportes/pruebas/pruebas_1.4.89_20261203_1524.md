# Pruebas 1.4.89 — 2026-12-03 15:24 — 2/2 OK

Listas: c89k. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 921 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_arboles_coste.py` | **OK** | 444 s |
| 2 | `herramientas/sonda_arboles_coste.py viejos` | **OK** | 447 s |

## Detalle

### 1. herramientas/sonda_arboles_coste.py — OK

```
  VISTA (-569, -333, 0) [1247040, 1319]
  VISTA (-560, -350, 20) [1264142, 1421]
  VISTA (-552, 240, 90) [1231587, 1144]
  VISTA (-507, 374, 180) [1200394, 710]
  VISTA (134, -633, 0) [1287587, 1485]
  VISTA (92, 294, 270) [1127970, 882]
  VISTA (-300, 100, 45) [1167139, 1333]
ARBOLES COSTE nuevos {"triangulos": 8525859, "llamadas": 8294}
```

### 2. herramientas/sonda_arboles_coste.py viejos — OK

```
  VISTA (-569, -333, 0) [1184289, 1325]
  VISTA (-560, -350, 20) [1234552, 1434]
  VISTA (-552, 240, 90) [1067804, 1117]
  VISTA (-507, 374, 180) [1126681, 711]
  VISTA (134, -633, 0) [1286158, 1488]
  VISTA (92, 294, 270) [1152599, 900]
  VISTA (-300, 100, 45) [1167693, 1340]
ARBOLES COSTE viejos {"triangulos": 8219776, "llamadas": 8315}
```
