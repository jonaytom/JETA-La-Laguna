# Pruebas 1.4.66 — 2026-12-01 21:46 — 3/3 OK

Listas: cuna. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 576 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_calles_en.py -788 -461 6` | **OK** | 0 s |
| 2 | `herramientas/sonda_edificios_en.py -788 -461 30` | **OK** | 0 s |
| 3 | `herramientas/foto_vista.py teobaldo_arriba2 -788 -440 70 -788 -462` | **OK** | 545 s |

## Detalle

### 1. herramientas/sonda_calles_en.py -788 -461 6 — OK

```
CALLE {'ri': 480, 'tipo': 10, 'nombre': 'Calle Teobaldo Power', 'ancho': 3.2, 'wMax': 7.9, 'wMin': 3.2, 'flags': 1, 'dist': 2.2, 'desde': [-763, -358], 'puntos': 4}
```

### 2. herramientas/sonda_edificios_en.py -788 -461 30 — OK

```
EDIFICIO {'bi': 1281, 'area': 2550, 'h10': 73, 'estilo': 3, 'plantas': 2, 'nombre': '', 'cerca': 4.5, 'invasion': 0.39, 'donde': [-788, -448], 'calle': {'ri': 480, 'tipo': 10, 'nombre': 'Calle Teobaldo Power', 'ancho': 3.2}, 'extra': []}
EDIFICIO {'bi': 1260, 'area': 703, 'h10': 99, 'estilo': 1, 'plantas': 3, 'nombre': '', 'cerca': 4.5, 'invasion': -0.63, 'donde': [-795, -471], 'calle': {'ri': 480, 'tipo': 10, 'nombre': 'Calle Teobaldo Power', 'ancho': 3.2}, 'extra': []}
EDIFICIO {'bi': 1262, 'area': 4122, 'h10': 130, 'estilo': 2, 'plantas': 4, 'nombre': '', 'cerca': 20.1, 'invasion': -3.64, 'donde': [-755, -496], 'calle': {'ri': 1182, 'tipo': 10, 'nombre': 'Avenida Lucas Vega', 'ancho': 8}, 'extra': []}
```

### 3. herramientas/foto_vista.py teobaldo_arriba2 -788 -440 70 -788 -462 — OK

```
FOTO VISTA OK teobaldo_arriba2
```

Fotos/archivos nuevos en `tests/shots/`: vista_teobaldo_arriba2.jpg
