# Pruebas 1.4.88 — 2026-12-03 10:57 — 2/2 OK

Listas: s89e2. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 470 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_muros_calle.py -613 -274` | **OK** | 0 s |
| 2 | `herramientas/foto_sitios.py -600 -285 0 -569 -333 0` | **OK** | 437 s |

## Detalle

### 1. herramientas/sonda_muros_calle.py -613 -274 — OK

```
MUROS CALLE -613.0 -274.0 {"solares": 1085, "muros_cerca": 6, "ej": [["fence", -566, -302, -567, -300], ["fence", -567, -300, -562, -298], ["fence", -562, -298, -561, -300], ["tapia", -594, -291, -629, -246], ["tapia", -632, -242, -652, -215], ["tapia", -564, -244, -568, -237]], "calle": "Calle San Antonio", "ri": 1178, "tipo": 10, "ancho": 4.2, "flags": 1}
  izq [-596, -298] → [-661, -214]: RRCCN|BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB|BBBBBBBBRC|
  der [-592, -293] → [-655, -210]: RR...|...................................BBBBBB................|......NNCC|
```

### 2. herramientas/foto_sitios.py -600 -285 0 -569 -333 0 — OK

```
FOTOS SITIOS OK 1085
```

Fotos/archivos nuevos en `tests/shots/`: sitio_-569_-333.jpg, sitio_-600_-285.jpg
