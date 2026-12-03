# Pruebas 1.4.88 — 2026-12-03 10:48 — 2/2 OK

Listas: s89e. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 62 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_edificios_cerca.py -598 -181 18` | **OK** | 0 s |
| 2 | `herramientas/sonda_muros_calle.py -613 -274` | **OK** | 0 s |

## Detalle

### 1. herramientas/sonda_edificios_cerca.py -598 -181 18 — OK

```
EDIFICIOS CERCA -598.0 -181.0
  CALLE 225 Calle La Higuera [{"a": [-601.5, -180.5], "L": 5.1, "tipo": 10, "ancho": 3.9, "acera": true, "fachada_izq": 2.47, "fachada_der": 2.45, "u": [0.86, 0.52]}, {"a": [-597.1, -177.8], "L": 62.6, "tipo": 10, "ancho": 3.9, "acera": true, "fachada_izq": 2.47, "fachada_der": 2.45, "u": [0.86, 0.51]}]
  CALLE 1485 Maya [{"a": [-601.5, -180.5], "L": 5.4, "tipo": 10, "ancho": 3.2, "acera": true, "fachada_izq": 2.6, "fachada_der": 2.6, "u": [-0.88, -0.48]}]
  CALLE 2547 Calle las Candilas [{"a": [-606.2, -176.8], "L": 6, "tipo": 10, "ancho": 3.2, "acera": true, "fachada_izq": 2.6, "fachada_der": 2.6, "u": [0.78, -0.62]}]
  CALLE 2548 Calle las Candilas [{"a": [-557.5, -245], "L": 72.5, "tipo": 10, "ancho": 3.2, "acera": true, "fachada_izq": 2.6, "fachada_der": 2.6, "u": [-0.55, 0.83]}, {"a": [-597.5, -184.5], "L": 5.7, "tipo": 10, "ancho": 3.2, "acera": true, "fachada_izq": 2.6, "fachada_der": 2.6, "u": [-0.71, 0.71]}]
```

### 2. herramientas/sonda_muros_calle.py -613 -274 — OK

```
MUROS CALLE -613.0 -274.0 {"solares": 1070, "muros_cerca": 5, "ej": [["fence", -566, -302, -567, -300], ["fence", -567, -300, -562, -298], ["fence", -562, -298, -561, -300], ["tapia", -632, -242, -652, -215], ["tapia", -564, -244, -568, -237]], "calle": "Calle San Antonio", "ri": 1178, "tipo": 10, "ancho": 4.2, "flags": 1}
  izq [-596, -298] → [-661, -214]: RRCCN|BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB|BBBBBBBBRC|
  der [-592, -293] → [-655, -210]: RR...|...................................BBBBBB................|......NNCC|
```
