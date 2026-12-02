# Pruebas 1.4.75 — 2026-12-02 03:50 — 3/3 OK

Listas: m76. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 64 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/huella_mundo.py comparar` | **OK** | 0 s |
| 2 | `herramientas/sonda_muros_calle.py -613 -274` | **OK** | 0 s |
| 3 | `herramientas/sonda_muros_calle.py -590 -285` | **OK** | 0 s |

## Detalle

### 1. herramientas/huella_mundo.py comparar — OK

```
vértices 21859353 · choques 153193 + 36602 · tableros 276 · edificios 17731
distinto de la base: 0 {}
HUELLA MUNDO OK
```

### 2. herramientas/sonda_muros_calle.py -613 -274 — OK

```
MUROS CALLE -613.0 -274.0 {"calle": "Calle San Antonio", "ri": 1178, "tipo": 10, "ancho": 4.2, "flags": 1}
  izq [-596, -298] → [-661, -214]: NCCCN|BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB|BBBBBBBNNC|
  der [-592, -293] → [-655, -210]: .....|...................................BBBBBB................|......NNCC|
```

### 3. herramientas/sonda_muros_calle.py -590 -285 — OK

```
MUROS CALLE -590.0 -285.0 {"calle": "Calle San Antonio", "ri": 1178, "tipo": 10, "ancho": 4.2, "flags": 1}
  izq [-596, -298] → [-661, -214]: NCCCN|BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB|BBBBBBBNNC|
  der [-592, -293] → [-655, -210]: .....|...................................BBBBBB................|......NNCC|
```
