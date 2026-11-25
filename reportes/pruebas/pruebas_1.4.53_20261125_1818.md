# Pruebas 1.4.53 — 2026-11-25 18:18 — 3/4 OK

Listas: tmp_b. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 101 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_barreras.py` | **OK** | 0 s |
| 2 | `herramientas/sonda_medianas.py 0 0` | **OK** | 0 s |
| 3 | `prueba_mapa_reventon_1439_gpu.py` | **FALLA** (repetida aparte) | 63 s |
| 4 | `herramientas/foto_camara.py milagrosa,55,250,14,98,331` | **OK** | 0 s |

## Detalle

### 1. herramientas/sonda_barreras.py — OK

```
BARRERAS {"barreras":[{"type":"plaza Milagrosa","x":99,"z":311},{"type":"plaza Milagrosa","x":99,"z":311},{"type":"plaza Milagrosa","x":99,"z":312},{"type":"plaza Milagrosa","x":100,"z":313},{"type":"plaza Milagrosa","x":100,"z":314}],"n":5,"cerca":[[691.6,1328.7,null],[695,1321.1,null],[699.9,1323.6,null]],"contenedores":[[-772.2,-382.3,false],[-772.7,-384.5,false],[-773.3,-386.6,false]]}
```

### 2. herramientas/sonda_medianas.py 0 0 — OK

```
MILAGROSA {"top":-11.66,"pendiente":-4.2,"gmin":-15.16,"gmax":-10.36,"L":94.24302828858833,"hall":40,"yF":-20.56}
MEDIANA [0.0, 0.0] []
```

### 3. prueba_mapa_reventon_1439_gpu.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PRUEBA MAPA Y REVENTON 1.4.39 FALLA
Traceback (prueba): AssertionError({'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': True, 'brakes': True, 'pedsMotorway': True})
--- repetida aparte:
shot ms 19.900000005960464
{"frame":1384,"calls":968,"triangles":10775435,"points":0,"lines":0} calls:968
{'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': True, 'brakes': True, 'pedsMotorway': True}
PRUEBA MAPA Y REVENTON 1.4.39 FALLA
Traceback (most recent call last):
  File "E:\Claude\GTA La Laguna\repo\tests\run_test.py", line 27, in <module>
    asyncio.run(main())
  File "C:\Users\Jonay\AppData\Local\Programs\Python\Python312\Lib\asyncio\runners.py", line 195, in run
    return runner.run(main)
           ^^^^^^^^^^^^^^^^
  File "C:\Users\Jonay\AppData\Local\Programs\Python\Python312\Lib\asyncio\runners.py", line 118, in run
    return self._loop.run_until_complete(task)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\Jonay\AppData\Local\Programs\Python\Python312\Lib\asyncio\base_events.py", line 691, in run_until_complete
    return future.result()
           ^^^^^^^^^^^^^^^
  File "E:\Claude\GTA La Laguna\repo\tests\run_test.py", line 24, in main
    await globals()['run'](pg)
  File "<string>", line 82, in run
AssertionError: {'barrierScan': False, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': True, 'brakes': True, 'pedsMotorway': True}
```

### 4. herramientas/foto_camara.py milagrosa,55,250,14,98,331 — OK

```
foto milagrosa
```

Fotos/archivos nuevos en `tests/shots/`: cam_milagrosa.jpg
