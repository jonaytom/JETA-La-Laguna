# Pruebas 1.4.56 — 2026-11-28 17:53 — 8/8 OK

Listas: motos1456. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 49 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_arranque.py` | **OK** | 2 s |
| 2 | `prueba_modelos_1438_gpu.py` | **OK** | 0 s |
| 3 | `prueba_catalogo_1455_gpu.py` | **OK** | 0 s |
| 4 | `prueba_coche_y_boca.py` | **OK** | 2 s |
| 5 | `prueba_freno_mano.py` | **OK** | 0 s |
| 6 | `prueba_peralte.py` | **OK** | 0 s |
| 7 | `prueba_muerte_coche.py` | **OK** | 7 s |
| 8 | `prueba_motos_aparcadas_gpu.py` | **OK** | 0 s |

## Detalle

### 1. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 58, 'peor': 199, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 2. prueba_modelos_1438_gpu.py — OK

```
Modelos revisados cargados: 12
Fallos: []
PRUEBA MODELOS 1.4.38 OK
```

### 3. prueba_catalogo_1455_gpu.py — OK

```
Catálogo v1.4.55: {'count': 36, 'issues': []}
```

### 4. prueba_coche_y_boca.py — OK

```
{"modelo":"JTM H4","t0a100":"3.2","punta":"180","maxV":"232","boca":["-531.4","-351.8"],"inicio":["-532.0","-353.7"],"coords":"X -754 · Y 0 · 558 m"}
```

### 5. prueba_freno_mano.py — OK

```
sin freno de mano {'derrape_1s': 0, 'kmh_1s': 52, 'giro_1s_grados': 87, 'derrape_final': 0, 'kmh_3s': 36, 'giro_3s_grados': 273, 'derrape_max_grados': 0}
con freno de mano {'derrape_1s': 56, 'kmh_1s': 37, 'giro_1s_grados': 146, 'derrape_final': 90, 'kmh_3s': 7, 'giro_3s_grados': 185, 'derrape_max_grados': 90}
toque de 0,5 s y suelta {'derrape_1s': 32, 'kmh_1s': 42, 'giro_1s_grados': 118, 'derrape_final': 0, 'kmh_3s': 55, 'giro_3s_grados': 185, 'derrape_max_grados': 32}
OK
```

### 6. prueba_peralte.py — OK

```
{'pendLat': '71%', 'ruedas_altura_eje_sobre_suelo': [0.43, 0.46, 0.44, 0.47], 'dif': 0.04}
{'pendLat': '67%', 'ruedas_altura_eje_sobre_suelo': [0.43, 0.46, 0.44, 0.47], 'dif': 0.04}
{'pendLat': '67%', 'ruedas_altura_eje_sobre_suelo': [0.43, 0.46, 0.44, 0.47], 'dif': 0.04}
{'pendLat': '64%', 'ruedas_altura_eje_sobre_suelo': [0.43, 0.46, 0.44, 0.47], 'dif': 0.04}
{'pendLat': '54%', 'ruedas_altura_eje_sobre_suelo': [0.43, 0.46, 0.44, 0.47], 'dif': 0.04}
{'pendLat': '51%', 'ruedas_altura_eje_sobre_suelo': [0.43, 0.46, 0.44, 0.47], 'dif': 0.04}
```

### 7. prueba_muerte_coche.py — OK

```
t 0 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 1 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 2 {"st":"cutscene","dead":true,"car":true,"hp":-37}
t 3 {"st":"play","dead":false,"car":false,"hp":100}
t 4 {"st":"play","dead":false,"car":false,"hp":100}
t 5 {"st":"play","dead":false,"car":false,"hp":100}
ERR []
```

### 8. prueba_motos_aparcadas_gpu.py — OK

```
Motos aparcadas: {'total': 6829, 'motorcycles': 1024, 'models': 9, 'activated': [True, True]}
```
