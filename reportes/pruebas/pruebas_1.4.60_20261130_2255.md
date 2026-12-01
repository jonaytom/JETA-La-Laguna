# Pruebas 1.4.60 — 2026-11-30 22:55 — 0/1 OK

Listas: motoristas. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 126 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_motoristas.py` | **FALLA** (repetida aparte) | 63 s |

## Detalle

### 1. prueba_motoristas.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'dist': 202, 'piloto': True, 'visible': True, 'encima': 2103.02, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}, {'dist': 71, 'piloto': True, 'visible': True, 'encima': 1958.41, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}])
--- repetida aparte:
shot ms 44.69999999925494
{"frame":1390,"calls":979,"triangles":11606404,"points":0,"lines":0} calls:979
{'dist': 251, 'piloto': True, 'visible': True, 'encima': 1974.81, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 286, 'piloto': True, 'visible': True, 'encima': 0.04, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 149, 'piloto': True, 'visible': True, 'encima': 0.04, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 104, 'piloto': True, 'visible': True, 'encima': 2063.46, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 109, 'piloto': True, 'visible': True, 'encima': 1851.09, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 263, 'piloto': True, 'visible': True, 'encima': 0.04, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 190, 'piloto': True, 'visible': True, 'encima': 0.07, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
motos del tráfico 7 · a menos de 150 m 4 · sin piloto bien 2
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
AssertionError: [{'dist': 104, 'piloto': True, 'visible': True, 'encima': 2063.46, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}, {'dist': 109, 'piloto': True, 'visible': True, 'encima': 1851.09, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}]
```
