# Pruebas 1.4.66 — 2026-12-01 21:07 — 3/3 OK

Listas: sanant. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 62 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_calles_en.py -626 -254 3` | **OK** | 0 s |
| 2 | `herramientas/sonda_calles_en.py -698 -174 3` | **OK** | 0 s |
| 3 | `herramientas/sonda_calles_en.py -780 -100 3` | **OK** | 0 s |

## Detalle

### 1. herramientas/sonda_calles_en.py -626 -254 3 — OK

```
CALLE {'ri': 1178, 'tipo': 10, 'nombre': 'Calle San Antonio', 'ancho': 4.2, 'wMax': 7.5, 'wMin': 4.2, 'swMin': 0.5, 'flags': 1, 'dist': 1.1, 'desde': [-594, -295], 'puntos': 4}
```

### 2. herramientas/sonda_calles_en.py -698 -174 3 — OK

```
CALLE {'ri': 2254, 'tipo': 10, 'nombre': 'Calle San Antonio', 'ancho': 6.4, 'wMax': 7.9, 'wMin': 6, 'flags': 1, 'dist': 0.1, 'desde': [-658, -212], 'puntos': 4}
```

### 3. herramientas/sonda_calles_en.py -780 -100 3 — OK

```
CALLE {'ri': 1613, 'tipo': 7, 'nombre': 'Calle San Antonio', 'ancho': 7, 'wMax': 10.4, 'wMin': 7, 'flags': 0, 'dist': 2.2, 'desde': [-737, -135], 'puntos': 4}
```
