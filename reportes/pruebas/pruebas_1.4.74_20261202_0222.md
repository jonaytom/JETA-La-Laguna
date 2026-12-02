# Pruebas 1.4.74 — 2026-12-02 02:22 — 1/2 OK

Listas: r75. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 128 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_rompibles_1475.py` | **FALLA** (repetida aparte) | 63 s |
| 2 | `herramientas/sonda_punto_choque.py 129 -110` | **OK** | 0 s |

## Detalle

### 1. prueba_rompibles_1475.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): Error("Page.evaluate: TypeError: Cannot set properties of undefined (setting 'h')\n    at clear (eval at evaluate (:311:30), <anonymous>:19:36)\n    at eval (eval at evaluate (:311:30), <anonymous>:21:59)\n    at Array.find (<anonymous>)\n    at eval (eval at evaluate (:311:30), <anonymous>:21:25)\n    at UtilityScript.evaluate (<anonymous>:318:18)\n    at UtilityScript.<anonymous> (<anonymous>:1:
--- repetida aparte:
shot ms 17.300000000745058
{"frame":1390,"calls":987,"triangles":11600982,"points":0,"lines":0} calls:987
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
playwright._impl._errors.Error: Page.evaluate: TypeError: Cannot set properties of undefined (setting 'h')
    at clear (eval at evaluate (:311:30), <anonymous>:19:36)
    at eval (eval at evaluate (:311:30), <anonymous>:21:59)
    at Array.find (<anonymous>)
    at eval (eval at evaluate (:311:30), <anonymous>:21:25)
    at UtilityScript.evaluate (<anonymous>:318:18)
    at UtilityScript.<anonymous> (<anonymous>:1:44)
```

### 2. herramientas/sonda_punto_choque.py 129 -110 — OK

```
PUNTO 129.0 -110.0
  circulos []
  rompibles []
  piezas []
```
