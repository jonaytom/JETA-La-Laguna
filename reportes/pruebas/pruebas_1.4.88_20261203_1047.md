# Pruebas 1.4.88 — 2026-12-03 10:47 — 3/3 OK

Listas: s89w2. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 455 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_sitios.py -613 -274 90 -564 -239 0 -564 -239 90` | **OK** | 422 s |
| 2 | `herramientas/sonda_fachada_acera.py -598 -181 30` | **OK** | 0 s |
| 3 | `herramientas/sonda_muros_calle.py -564 -239` | **OK** | 0 s |

## Detalle

### 1. herramientas/foto_sitios.py -613 -274 90 -564 -239 0 -564 -239 90 — OK

```
FOTOS SITIOS OK 1070
```

### 2. herramientas/sonda_fachada_acera.py -598 -181 30 — OK

```
FACHADA ACERA 0 edificios por delante de la línea de fachadas (> 0,3 m)
```

### 3. herramientas/sonda_muros_calle.py -564 -239 — OK

```
MUROS CALLE -564.0 -239.0 {"solares": 1070, "muros_cerca": 2, "ej": [["fence", -562, -298, -561, -300], ["tapia", -564, -244, -568, -237]], "calle": "Calle las Candilas", "ri": 2548, "tipo": 10, "ancho": 3.2, "flags": 1}
  izq [-558, -250] → [-603, -183]: RRB|BBBBB..BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB|BBBB|
  der [-553, -246] → [-599, -179]: CCB|BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB|BBCC|
```

Fotos/archivos nuevos en `tests/shots/`: sitio_-564_-239.jpg, sitio_-613_-274.jpg, sonda_fachada_acera.json
