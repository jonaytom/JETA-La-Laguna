# Pruebas 1.4.74 — 2026-12-02 02:08 — 2/3 OK

Listas: r75. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 504 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_rompibles_1475.py` | **FALLA** (repetida aparte) | 63 s |
| 2 | `herramientas/sonda_peds_suelo.py` | **OK** | 0 s |
| 3 | `herramientas/sonda_choque_mobiliario.py` | **OK** | 404 s |

## Detalle

### 1. prueba_rompibles_1475.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): Error("Page.evaluate: TypeError: Cannot read properties of null (reading 'length')\n    at eval (eval at evaluate (:311:30), <anonymous>:33:130)\n    at UtilityScript.evaluate (<anonymous>:318:18)\n    at UtilityScript.<anonymous> (<anonymous>:1:44)")
--- repetida aparte:
shot ms 31.900000002235174
{"frame":1390,"calls":987,"triangles":11566361,"points":0,"lines":0} calls:987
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
  File "<string>", line 11, in run
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\async_api\_generated.py", line 9421, in evaluate
    await self._impl_obj.evaluate(
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\_impl\_page.py", line 474, in evaluate
    return await self._main_frame.evaluate(expression, arg)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\_impl\_frame.py", line 346, in evaluate
    await self._channel.send(
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\_impl\_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\_impl\_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.evaluate: TypeError: Cannot read properties of null (reading 'length')
    at eval (eval at evaluate (:311:30), <anonymous>:33:130)
    at UtilityScript.evaluate (<anonymous>:318:18)
    at UtilityScript.<anonymous> (<anonymous>:1:44)
```

### 2. herramientas/sonda_peds_suelo.py — OK

```
PEDS SUELO {'tramos': 6415, 'puntos': 42052, 'aire': 17, 'hundido': 10, 'ej_aire': [[1849, 3113, 0.4], [1848, 3112, 0.6], [1891, 3126, 1.9], [82, 297, 0.7], [82, 298, 1.3], [83, 300, 2], [83, 300, 2], [116, 373, 2.8]], 'ej_hundido': [[1447, 1760, 0.8], [1448, 1758, 1.1], [1448, 1758, 1.1], [1463, 1740, 0.5], [1463, 1740, 0.5], [1459, 1704, 0.7], [1459, 1704, 0.7], [1458, 1703, 0.8]]}
```

### 3. herramientas/sonda_choque_mobiliario.py — OK

```
MOBILIARIO SIN CHOQUE (pieza: total, sin choque, a medias, ejemplos X Y)
  0.3x0.3 h0.3 #ffffff: 91584, 91556, 28, [[9294, -63], [9295, -63], [9294, -62]]
  1.1x1.2 h1.3 #2b2d30: 7759, 7625, 134, [[-874, 61], [-955, 178], [-944, 132]]
  0.9x0.0 h0.9 #ffffff: 1928, 670, 1256, [[109, -579], [132, -686], [166, 696]]
  1.9x0.5 h0.5 #8a5a32: 3672, 1391, 124, [[154, 9], [150, 15], [143, 17]]
  1.8x0.5 h0.9 #22262a: 3688, 1392, 118, [[154, 9], [150, 15], [143, 17]]
  1.0x0.0 h1.0 #ffffff: 866, 200, 666, [[-72, 541], [-19, 392], [-21, 399]]
  0.7x0.7 h0.6 #ffffff: 420, 420, 0, [[-857, -408], [-858, -408], [-875, -417]]
  1.1x1.1 h0.6 #cfc8bb: 332, 41, 288, [[-100, 264], [-102, 283], [-113, 301]]
  1.3x1.2 h1.1 #ffffff: 362, 227, 52, [[-102, 283], [-153, 422], [-163, 435]]
  1.3x1.3 h1.1 #ffffff: 317, 215, 37, [[-100, 264], [-186, 500], [-497, -265]]
  0.7x0.7 h0.4 #ffffff: 199, 198, 1, [[-879, -413], [-853, -416], [-857, -407]]
  1.0x1.0 h0.3 #cfc8bb: 199, 93, 106, [[149, 8], [145, 11], [140, 11]]
  1.1x1.2 h1.1 #ffffff: 249, 87, 107, [[-113, 301], [-514, -236], [49, 4]]
  1.8x1.6 h0.5 #2b2b2b: 177, 0, 177, [[56, -184], [56, -182], [55, -180]]
  0.7x0.8 h0.8 #f0efe9: 177, 0, 171, [[56, -184], [56, -182], [55, -180]]
  1.2x1.3 h0.6 #ffffff: 38, 38, 0, [[-868, -418], [-878, -413], [-866, -417]]
  1.8x0.5 h0.5 #ffffff: 276, 32, 3, [[-429, -120], [-1343, -530], [-1439, -538]]
  1.7x0.4 h0.4 #1d1f21: 276, 33, 2, [[-429, -120], [-1343, -530], [-1439, -538]]
  0.5x0.5 h0.8 #2f5d3a: 4, 4, 0, [[153, 12], [132, 10], [133, -2]]
```
