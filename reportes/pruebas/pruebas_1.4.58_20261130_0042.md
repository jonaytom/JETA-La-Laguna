# Pruebas 1.4.58 — 2026-11-30 00:42 — 0/1 OK

Listas: campos1459. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 135 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_campos_accesos.py` | **FALLA** (repetida aparte) | 67 s |

## Detalle

### 1. prueba_campos_accesos.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'campo': [1969, 1337], 'subida': 10, 'largo': 18.5, 'dentro': True, 'arriba': 0, 'fuera': False, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [18.6, -0.1], 'xz': [2016, 1353]}, {'campo': [1074, 2575], 'subida': 1.2, 'largo': 2.5, 'dentro': False, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [3.5, -0.6], 'xz': [1056, 2567]}, {'campo': [-50, -461], 'subid
--- repetida aparte:
shot ms 29.200000002980232
{"frame":1384,"calls":987,"triangles":11789866,"points":0,"lines":0} calls:987
{'campo': [1969, 1337], 'subida': 1.2, 'largo': 2.5, 'dentro': True, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [3.4, 0.1], 'xz': [1943, 1346]}
{'campo': [1969, 1337], 'subida': 10, 'largo': 18.5, 'dentro': True, 'arriba': 0, 'fuera': False, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [18.6, -0.1], 'xz': [2016, 1353]}
{'campo': [1074, 2575], 'subida': 1.2, 'largo': 2.5, 'dentro': False, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [3.5, -0.6], 'xz': [1056, 2567]}
{'campo': [-50, -461], 'subida': 0.4, 'largo': 1.5, 'dentro': False, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.6], 'pst': [2.7, 3.8], 'xz': [-49, -438]}
{'campo': [1787, 2292], 'subida': 0.3, 'largo': 1.5, 'dentro': False, 'arriba': -0.1, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [2.7, 6.9], 'xz': [1771, 2312]}
{'campo': [1271, 3281], 'subida': 0.2, 'largo': 1.5, 'dentro': False, 'arriba': -0.7, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0.5, 1.1], 'pst': [2.2, -7.5], 'xz': [1293, 3287]}
{'campo': [1887, 1581], 'subida': 0.7, 'largo': 1.5, 'dentro': False, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [2.7, 0.6], 'xz': [1879, 1601]}
{'campo': [2420, 3883], 'subida': 2.8, 'largo': 5.5, 'dentro': True, 'arriba': 3.16, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-84.9, 39.5], 'pst': [-78.5, 30.9], 'xz': [2346, 3864]}
{'campo': [2411, 3985], 'subida': 0.3, 'largo': 1.5, 'dentro': True, 'arriba': 8.03, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-92.8, 57], 'pst': [-90.1, -48.4], 'xz': [2335, 3929]}
sin acceso: [] escaleras 134 hundidos 138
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
AssertionError: [{'campo': [1969, 1337], 'subida': 10, 'largo': 18.5, 'dentro': True, 'arriba': 0, 'fuera': False, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [18.6, -0.1], 'xz': [2016, 1353]}, {'campo': [1074, 2575], 'subida': 1.2, 'largo': 2.5, 'dentro': False, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [3.5, -0.6], 'xz': [1056, 2567]}, {'campo': [-50, -461], 'subida': 0.4, 'largo': 1.5, 'dentro': False, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.6], 'pst': [2.7, 3.8], 'xz': [-49, -438]}, {'campo': [1787, 2292], 'subida': 0.3, 'largo': 1.5, 'dentro': False, 'arriba': -0.1, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [2.7, 6.9], 'xz': [1771, 2312]}, {'campo': [1271, 3281], 'subida': 0.2, 'largo': 1.5, 'dentro': False, 'arriba': -0.7, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0.5, 1.1], 'pst': [2.2, -7.5], 'xz': [1293, 3287]}, {'campo': [1887, 1581], 'subida': 0.7, 'largo': 1.5, 'dentro': False, 'arriba': 0, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 1.7], 'pst': [2.7, 0.6], 'xz': [1879, 1601]}, {'campo': [2420, 3883], 'subida': 2.8, 'largo': 5.5, 'dentro': True, 'arriba': 3.16, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-84.9, 39.5], 'pst': [-78.5, 30.9], 'xz': [2346, 3864]}, {'campo': [2411, 3985], 'subida': 0.3, 'largo': 1.5, 'dentro': True, 'arriba': 8.03, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [-92.8, 57], 'pst': [-90.1, -48.4], 'xz': [2335, 3929]}]
```
