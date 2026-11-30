# Pruebas 1.4.58 — 2026-11-30 00:54 — 0/1 OK

Listas: campos1459. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 127 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_campos_accesos.py` | **FALLA** (repetida aparte) | 62 s |

## Detalle

### 1. prueba_campos_accesos.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'campo': [1969, 1337], 'subida': 10.1, 'largo': 18.5, 'dentro': True, 'arriba': 0, 'fuera': False, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [18.6, -0.1], 'salto': 0, 'xz': [2016, 1353]}, {'campo': [2420, 3883], 'subida': 2.8, 'largo': 5.5, 'dentro': True, 'arriba': 3.16, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-84.9, 39.5], 'pst': [-78.5, 30.9], 'salto': 91.3, 'xz': [2346,
--- repetida aparte:
shot ms 40.19999999552965
{"frame":1384,"calls":980,"triangles":11903785,"points":0,"lines":0} calls:980
{'campo': [1969, 1337], 'subida': 1.2, 'largo': 2.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.4, 0.1], 'salto': 0, 'xz': [1943, 1346]}
{'campo': [1969, 1337], 'subida': 10.1, 'largo': 18.5, 'dentro': True, 'arriba': 0, 'fuera': False, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [18.6, -0.1], 'salto': 0, 'xz': [2016, 1353]}
{'campo': [2420, 3883], 'subida': 2.8, 'largo': 5.5, 'dentro': True, 'arriba': 3.16, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-84.9, 39.5], 'pst': [-78.5, 30.9], 'salto': 91.3, 'xz': [2346, 3864]}
{'campo': [2411, 3985], 'subida': 0.3, 'largo': 1.5, 'dentro': True, 'arriba': 8.03, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-92.8, 57], 'pst': [-90.1, -48.4], 'salto': 105.8, 'xz': [2335, 3929]}
sin acceso: [] escaleras 133 hundidos 138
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
  File "<string>", line 37, in run
AssertionError: [{'campo': [1969, 1337], 'subida': 10.1, 'largo': 18.5, 'dentro': True, 'arriba': 0, 'fuera': False, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [18.6, -0.1], 'salto': 0, 'xz': [2016, 1353]}, {'campo': [2420, 3883], 'subida': 2.8, 'largo': 5.5, 'dentro': True, 'arriba': 3.16, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-84.9, 39.5], 'pst': [-78.5, 30.9], 'salto': 91.3, 'xz': [2346, 3864]}, {'campo': [2411, 3985], 'subida': 0.3, 'largo': 1.5, 'dentro': True, 'arriba': 8.03, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-92.8, 57], 'pst': [-90.1, -48.4], 'salto': 105.8, 'xz': [2335, 3929]}]
```
