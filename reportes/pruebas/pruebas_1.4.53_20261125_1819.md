# Pruebas 1.4.53 — 2026-11-25 18:19 — 4/4 OK

Listas: tmp_b. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 33 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_barreras.py` | **OK** | 0 s |
| 2 | `herramientas/sonda_medianas.py 0 0` | **OK** | 0 s |
| 3 | `prueba_mapa_reventon_1439_gpu.py` | **OK** | 0 s |
| 4 | `herramientas/foto_camara.py milagrosa,55,250,14,98,331` | **OK** | 0 s |

## Detalle

### 1. herramientas/sonda_barreras.py — OK

```
BARRERAS {"barreras":[],"n":0,"cerca":[[691.6,1328.7,null],[695,1321.1,null],[699.9,1323.6,null]],"contenedores":[[-772.2,-382.3,false],[-772.7,-384.5,false],[-773.3,-386.6,false]]}
```

### 2. herramientas/sonda_medianas.py 0 0 — OK

```
MILAGROSA {"top":-11.83,"pendiente":-4.3,"gmin":-15.56,"gmax":-10.2,"L":109.24302828858833,"hall":45.243028288588334,"yF":-20.96}
MEDIANA [0.0, 0.0] []
```

### 3. prueba_mapa_reventon_1439_gpu.py — OK

```
{'barrierScan': True, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': True, 'brakes': True, 'pedsMotorway': True}
PRUEBA MAPA Y REVENTON 1.4.39 OK
```

### 4. herramientas/foto_camara.py milagrosa,55,250,14,98,331 — OK

```
foto milagrosa
```

Fotos/archivos nuevos en `tests/shots/`: cam_milagrosa.jpg
