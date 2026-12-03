# Pruebas 1.4.88 — 2026-12-03 10:39 — 3/3 OK

Listas: s89w. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 453 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_sitios.py -569 -333 0 -564 -344 300 -583 -303 180 -564 -239 180 -598 -181 0` | **OK** | 420 s |
| 2 | `herramientas/sonda_muros_calle.py -569 -333` | **OK** | 0 s |
| 3 | `herramientas/sonda_fachada_acera.py` | **OK** | 0 s |

## Detalle

### 1. herramientas/foto_sitios.py -569 -333 0 -564 -344 300 -583 -303 180 -564 -239 180 -598 -181 0 — OK

```
FOTOS SITIOS OK 1070
```

### 2. herramientas/sonda_muros_calle.py -569 -333 — OK

```
MUROS CALLE -569.0 -333.0 {"solares": 1070, "muros_cerca": 8, "ej": [["wall", -587, -382, -581, -402], ["wall", -581, -379, -571, -391], ["wall", -575, -378, -596, -386], ["fence", -566, -302, -567, -300], ["fence", -567, -300, -562, -298], ["fence", -562, -298, -561, -300]], "calle": "Calle Hermanos Marrero", "ri": 216, "tipo": 10, "ancho": 3.2, "flags": 1}
  izq [-546, -371] → [-591, -299]: CCO|OONCC|NNBBBBBBBBBBBBBBBBBRBBRRRRR|RRRRRRRRRRRRRRRRRRRRRRRR|
  der [-543, -366] → [-586, -296]: PPP|RRRRR|NRRRRRRRRRRRRRRBBBBBBBBBBBB|OOOOOOOOOOOOOOOOOOOOPPPP|
```

### 3. herramientas/sonda_fachada_acera.py — OK

```
FACHADA ACERA 554 edificios por delante de la línea de fachadas (> 0,3 m)
   [739, 1183, 5.22, "Calle las Américas", "", 1]
   [-3539, -196, 3.92, "Carretera del Campo de Golf", "sin recortar (<40 %)", 1]
   [-1904, 1372, 3.74, "Carretera de La Esperanza", "", 1]
   [567, 1211, 3.65, "Avenida de los Menceyes", "", 1]
   [-108, 2799, 3.62, "Camino Mirabal", "", 1]
   [-1768, -726, 3.11, "Calle Nava Toscana", "", 1]
   [1418, 3959, 2.7, "Pasaje Familia Linares", "", 2]
   [3216, 2269, 2.41, "Calle Buitrago", "", 2]
   [331, 2067, 2.23, "Calle Verodes", "sin recortar (<40 %)", 2]
   [227, 3342, 2.16, "Calle Argón", "", 1]
   [1443, 3726, 2, "Avenida San Miguel de Chimisay", "", 2]
   [1895, 1324, 1.89, "Calle Tinguaro", "", 2]
   [3188, 2051, 1.85, "Calle El Muelle", "", 1]
   [2042, 1549, 1.72, "Camino La Piterita", "", 2]
   [1263, 3143, 1.72, "Calle Volcán Elena", "", 1]
   [1469, 3640, 1.72, "Calle San Honorio", "", 1]
   [2139, 1720, 1.71, "Calle Siempreviva", "", 1]
   [630, 2894, 1.62, "", "", 2]
   [752, 3946, 1.62, "Calle Ponce de León", "", 2]
   [-529, 1798, 1.6, "Camino la Feria", "sin recortar (<40 %)", 1]
   [1472, 3657, 1.59, "Calle San Honorio", "", 1]
   [-1897, -307, 1.58, "Calle el Peralillo", "", 1]
   [1715, 3748, 1.56, "Avenida Los Majuelos", "", 2]
   [1287, 3800, 1.46, "Calle San Benito", "", 1]
   [952, 882, 1.44, "", "", 2]
```

Fotos/archivos nuevos en `tests/shots/`: sitio_-564_-239.jpg, sitio_-564_-344.jpg, sitio_-569_-333.jpg, sitio_-583_-303.jpg, sitio_-598_-181.jpg, sonda_fachada_acera.json
