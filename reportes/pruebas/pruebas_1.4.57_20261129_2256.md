# Pruebas 1.4.57 — 2026-11-29 22:56 — 4/6 OK

Listas: v1457. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 155 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_vestuario.py` | **FALLA** (repetida aparte) | 59 s |
| 2 | `prueba_motos_aparcadas_gpu.py` | **OK** | 0 s |
| 3 | `prueba_1441.py` | **OK** | 1 s |
| 4 | `prueba_arranque.py` | **OK** | 2 s |
| 5 | `prueba_modelos_1438_gpu.py` | **OK** | 0 s |
| 6 | `prueba_mapa_reventon_1439_gpu.py` | **FALLA** (repetida aparte) | 59 s |

## Detalle

### 1. prueba_vestuario.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError({'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [], 'crowd': {'normal': 6283, 'athletic': 580, 'fat': 1194, 'extraSlim': 1158, 'superSlim': 201, 'extraFat': 375, 'superFat': 209}, 'riderCrowd': {'extraSlim': 1084, 'normal': 6496, 'superSlim': 195, 'extraFat': 378, 'athletic': 611, 'fat': 1236}, 'player': {'height': 1.829999999
--- repetida aparte:
shot ms 60.399999998509884
{"frame":1384,"calls":966,"triangles":11717137,"points":0,"lines":0} calls:966
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [], 'crowd': {'fat': 1246, 'normal': 6347, 'extraSlim': 1039, 'superFat': 176, 'athletic': 627, 'superSlim': 183, 'extraFat': 382}, 'riderCrowd': {'normal': 6422, 'fat': 1232, 'extraSlim': 1115, 'athletic': 618, 'extraFat': 377, 'superSlim': 236}, 'player': {'height': 1.8299999999999998, 'jacket': 2051371, 'sole': 14034984, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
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
  File "<string>", line 81, in run
AssertionError: {'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [], 'crowd': {'fat': 1246, 'normal': 6347, 'extraSlim': 1039, 'superFat': 176, 'athletic': 627, 'superSlim': 183, 'extraFat': 382}, 'riderCrowd': {'normal': 6422, 'fat': 1232, 'extraSlim': 1115, 'athletic': 618, 'extraFat': 377, 'superSlim': 236}, 'player': {'height': 1.8299999999999998, 'jacket': 2051371, 'sole': 14034984, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 2. prueba_motos_aparcadas_gpu.py — OK

```
Motos aparcadas: {'total': 6831, 'motorcycles': 1025, 'models': 9, 'activated': [True, True]}
```

### 3. prueba_1441.py — OK

```
{"hits": [], "worst": 0, "steer": [[12, 0.28501500285332015], [28, 0.1738953486874735], [55, 0.03939428224342793], [80, 0.012488058439040942]], "wb": 2.7246, "peds": {"alive": 3611, "bad": 0}, "gold": {"name": "Linguini Gold Edition", "w": 0, "liv": true, "color": 14263584, "maxKmh": 324, "ratio": 1.2}, "garage": {"ok": true, "carved": true, "antes": {"car": false, "interior": null, "dead": false, "st": "play"}, "despues": {"car": false, "interior": null, "dead": false, "d": 0.04000000000000047}, "car": {"id": "reventonGold", "d": 0.9500000000000202}, "prompt": "<kbd>E</kbd> Pulsar el bot\u00f3n del garaje", "closedSeg": true, "used": true, "angle": 1.5707963267948966, "openSeg": false, "out": 16.860490530260925}}
AUTOPISTA_SIN_GOLPES OK
GIRO_CIUDAD_IGUAL OK
GIRO_MENOR_A_300 OK
PEATONES_FUERA_DE_PUENTES OK
GOLD_EXISTE OK
GOLD_DORADO OK
GOLD_20_POR_CIENTO OK
GARAJE_HECHO OK
GARAJE_COCHE_DENTRO OK
GARAJE_BOTON OK
GARAJE_PUERTA OK
GARAJE_SALIDA OK
errores []
PRUEBA 1441 OK
```

### 4. prueba_arranque.py — OK

```
30 pasos (ms): {'mediana': 65, 'peor': 141, 'estado': 'play'}
errores JS []
ARRANQUE OK
```

### 5. prueba_modelos_1438_gpu.py — OK

```
Modelos revisados cargados: 12
Fallos: []
PRUEBA MODELOS 1.4.38 OK
```

### 6. prueba_mapa_reventon_1439_gpu.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
PRUEBA MAPA Y REVENTON 1.4.39 FALLA
Traceback (prueba): AssertionError({'barrierScan': True, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True})
--- repetida aparte:
shot ms 40.5
{"frame":1382,"calls":975,"triangles":11305890,"points":0,"lines":0} calls:975
{'barrierScan': True, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True}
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
  File "<string>", line 85, in run
AssertionError: {'barrierScan': True, 'platforms': True, 'tramPaint': True, 'parkedTracks': True, 'bins': True, 'clearedRoad': [True, True, True, True, True, True, True, True, True], 'sanAntonioPaint': True, 'shedRemoved': True, 'zone': [True, True, True], 'garage': True, 'floor': True, 'drivable': True, 'rimLod': True, 'reventon': False, 'brakes': True, 'pedsMotorway': True}
```
