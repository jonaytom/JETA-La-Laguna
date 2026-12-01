# Pruebas 1.4.60 — 2026-11-30 22:46 — 0/1 OK

Listas: motoristas. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 127 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_motoristas.py` | **FALLA** (repetida aparte) | 63 s |

## Detalle

### 1. prueba_motoristas.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'dist': 98, 'piloto': True, 'visible': True, 'encima': 1873}, {'dist': 98, 'piloto': True, 'visible': True, 'encima': 2129.17}])
--- repetida aparte:
shot ms 41.69999999925494
{"frame":1390,"calls":982,"triangles":11411815,"points":0,"lines":0} calls:982
{'dist': 115, 'piloto': True, 'visible': True, 'encima': 1859.81}
{'dist': 212, 'piloto': True, 'visible': True, 'encima': 0.06}
{'dist': 193, 'piloto': True, 'visible': True, 'encima': 0.05}
{'dist': 287, 'piloto': True, 'visible': True, 'encima': 0.02}
{'dist': 232, 'piloto': True, 'visible': True, 'encima': 0.07}
{'dist': 77, 'piloto': True, 'visible': True, 'encima': 2036.3}
{'dist': 130, 'piloto': True, 'visible': True, 'encima': 2071.75}
motos del tráfico 7 · a menos de 150 m 3 · sin piloto bien 3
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
  File "<string>", line 17, in run
AssertionError: [{'dist': 115, 'piloto': True, 'visible': True, 'encima': 1859.81}, {'dist': 77, 'piloto': True, 'visible': True, 'encima': 2036.3}, {'dist': 130, 'piloto': True, 'visible': True, 'encima': 2071.75}]
```
