# Pruebas 1.4.89 — 2026-12-03 16:32 — 2/2 OK

Listas: c90h. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 401 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_hierba.py -552 240` | **OK** | 0 s |
| 2 | `herramientas/foto_sitios.py -552 240 90 -540 250 200` | **OK** | 374 s |

## Detalle

### 1. herramientas/sonda_hierba.py -552 240 — OK

```
HIERBA {"on":true,"counts":[150,75,15,826,344,76],"cls":[0,128,140,1413],"total":[1604476,130640,178015,1201877],"cell":19,"arb":true}
```

### 2. herramientas/foto_sitios.py -552 240 90 -540 250 200 — OK

```
FOTOS SITIOS OK {"muros":3752,"interiores":1982,"teselas":8881,"ms":808}
```

Fotos/archivos nuevos en `tests/shots/`: sitio_-540_250_200.jpg, sitio_-552_240_90.jpg
