# Pruebas 1.4.88 — 2026-12-03 10:30 — 3/4 OK

Listas: s89m. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 680 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_muros_calle.py -569 -333` | **OK** | 0 s |
| 2 | `herramientas/sonda_muros_calle.py -583 -303` | **OK** | 0 s |
| 3 | `herramientas/sonda_muros_calle.py -564 -344` | **OK** | 0 s |
| 4 | `herramientas/sonda_muros_calle.py -564 -239` | **FALLA** | 600 s |

## Detalle

### 1. herramientas/sonda_muros_calle.py -569 -333 — OK

```
MUROS CALLE -569.0 -333.0 {"solares": 2462, "muros_cerca": 17, "ej": [["wall", -587, -382, -581, -402], ["wall", -581, -379, -571, -391], ["wall", -575, -378, -596, -386], ["fence", -566, -302, -567, -300], ["fence", -567, -300, -562, -298], ["fence", -562, -298, -561, -300]], "calle": "Calle Hermanos Marrero", "ri": 216, "tipo": 10, "ancho": 3.2, "flags": 1}
  izq [-546, -371] → [-591, -299]: CCO|OONCC|NNBBBBBBBBBBBBBBBBBBBBB....|.......................N|
  der [-543, -366] → [-586, -296]: PPP|PNN.N|NN.............BBBBBBBBBBBB|OOOOOOOOOOOOOOOOOOOOPPPP|
```

### 2. herramientas/sonda_muros_calle.py -583 -303 — OK

```
MUROS CALLE -583.0 -303.0 {"solares": 2462, "muros_cerca": 7, "ej": [["fence", -566, -302, -567, -300], ["fence", -567, -300, -562, -298], ["fence", -562, -298, -561, -300], ["tapia", -576, -337, -571, -334], ["tapia", -571, -334, -590, -300], ["tapia", -561, -341, -556, -338]], "calle": "Calle Hermanos Marrero", "ri": 216, "tipo": 10, "ancho": 3.2, "flags": 1}
  izq [-546, -371] → [-591, -299]: CCO|OONCC|NNBBBBBBBBBBBBBBBBBBBBB....|.......................N|
  der [-543, -366] → [-586, -296]: PPP|PNN.N|NN.............BBBBBBBBBBBB|OOOOOOOOOOOOOOOOOOOOPPPP|
```

### 3. herramientas/sonda_muros_calle.py -564 -344 — OK

```
MUROS CALLE -564.0 -344.0 {"solares": 2462, "muros_cerca": 19, "ej": [["wall", -587, -382, -581, -402], ["wall", -581, -379, -571, -391], ["wall", -575, -378, -596, -386], ["fence", -566, -302, -567, -300], ["fence", -567, -300, -562, -298], ["fence", -562, -298, -561, -300]], "calle": "Calle Hermanos Marrero", "ri": 216, "tipo": 10, "ancho": 3.2, "flags": 1}
  izq [-546, -371] → [-591, -299]: CCO|OONCC|NNBBBBBBBBBBBBBBBBBBBBB....|.......................N|
  der [-543, -366] → [-586, -296]: PPP|PNN.N|NN.............BBBBBBBBBBBB|OOOOOOOOOOOOOOOOOOOOPPPP|
```

### 4. herramientas/sonda_muros_calle.py -564 -239 — FALLA

```
TIEMPO
```

Fotos/archivos nuevos en `tests/shots/`: verano_el_espalda.jpg, verano_el_frente.jpg, verano_ella_espalda.jpg, verano_ella_frente.jpg, verano_falda_espalda.jpg, verano_falda_frente.jpg
