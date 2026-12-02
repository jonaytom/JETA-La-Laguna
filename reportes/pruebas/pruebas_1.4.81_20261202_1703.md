# Pruebas 1.4.81 — 2026-12-02 17:03 — 2/2 OK

Listas: f82. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 62 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_muros_calle.py -632 -243` | **OK** | 0 s |
| 2 | `herramientas/sonda_muros_calle.py -746 -363` | **OK** | 0 s |

## Detalle

### 1. herramientas/sonda_muros_calle.py -632 -243 — OK

```
MUROS CALLE -632.0 -243.0 {"solares": 2462, "muros_cerca": 5, "ej": [["wall", -633, -202, -652, -213], ["wall", -652, -213, -653, -213], ["tapia", -630, -239, -633, -241], ["tapia", -633, -241, -652, -215], ["tapia", -632, -201, -652, -212]], "calle": "Calle San Antonio", "ri": 1178, "tipo": 10, "ancho": 4.2, "flags": 1}
  izq [-596, -298] → [-661, -214]: NCCCN|BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB|BBBBBBBBNC|
  der [-592, -293] → [-655, -210]: .....|...................................BBBBBB................|......NNCC|
```

### 2. herramientas/sonda_muros_calle.py -746 -363 — OK

```
MUROS CALLE -746.0 -363.0 {"solares": 2462, "muros_cerca": 15, "ej": [["tapia", -782, -345, -769, -342], ["tapia", -769, -342, -773, -330], ["tapia", -769, -313, -767, -319], ["tapia", -743, -320, -747, -309], ["tapia", -747, -309, -744, -308], ["tapia", -744, -308, -745, -302]], "calle": "Calle Adelantado", "ri": 2425, "tipo": 10, "ancho": 4.7, "flags": 1}
  izq [-762, -355] → [-678, -385]: CN.BB|B......BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBCC|
  der [-765, -362] → [-681, -392]: CCNNB|BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB|
```
