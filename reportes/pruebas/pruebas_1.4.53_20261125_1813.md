# Pruebas 1.4.53 — 2026-11-25 18:13 — 3/3 OK

Listas: tmp_b. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 37 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_barreras.py` | **OK** | 0 s |
| 2 | `herramientas/sonda_medianas.py 0 0` | **OK** | 0 s |
| 3 | `prueba_mapa_reventon_1439_gpu.py` | **OK** | 0 s |

## Detalle

### 1. herramientas/sonda_barreras.py — OK

```
BARRERAS {"barreras":[],"n":0,"cerca":[[691.6,1328.7,null],[695,1321.1,null],[699.9,1323.6,null]],"contenedores":[[-772.2,-382.3,false],[-772.7,-384.5,false],[-773.3,-386.6,false]]}
```

### 2. herramientas/sonda_medianas.py 0 0 — OK

```
MILAGROSA {"top":-11.84,"pendiente":-4.3,"gmin":-13.88,"gmax":-11.76,"L":38.743028288588334,"hall":40,"yF":-19.28}
MEDIANA [0.0, 0.0] []
```

### 3. prueba_mapa_reventon_1439_gpu.py — OK

```
{'barrierScan': True, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': True, 'brakes': True, 'pedsMotorway': True}
PRUEBA MAPA Y REVENTON 1.4.39 OK
```
