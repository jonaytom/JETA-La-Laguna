# Pruebas 1.4.60 — 2026-11-30 22:52 — 0/1 OK

Listas: motoristas. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 126 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_motoristas.py` | **FALLA** (repetida aparte) | 63 s |

## Detalle

### 1. prueba_motoristas.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'dist': 190, 'piloto': True, 'visible': True, 'encima': 1769.79, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}, {'dist': 127, 'piloto': True, 'visible': True, 'encima': 1888.25, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}])
--- repetida aparte:
shot ms 13.900000002235174
{"frame":1388,"calls":979,"triangles":11364800,"points":0,"lines":0} calls:979
{'dist': 240, 'piloto': True, 'visible': True, 'encima': 0, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 106, 'piloto': True, 'visible': True, 'encima': 0.02, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 126, 'piloto': True, 'visible': True, 'encima': 1762.1, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 223, 'piloto': True, 'visible': True, 'encima': 0.02, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 190, 'piloto': True, 'visible': True, 'encima': 2020.62, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 135, 'piloto': True, 'visible': True, 'encima': 0.08, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 237, 'piloto': True, 'visible': True, 'encima': 0.01, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 70, 'piloto': True, 'visible': True, 'encima': 0.03, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 171, 'piloto': True, 'visible': True, 'encima': 0.04, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 120, 'piloto': True, 'visible': True, 'encima': 0.07, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 235, 'piloto': True, 'visible': True, 'encima': 0.05, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 54, 'piloto': True, 'visible': True, 'encima': 0.02, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
motos del tráfico 12 · a menos de 150 m 12 · sin piloto bien 2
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
AssertionError: [{'dist': 126, 'piloto': True, 'visible': True, 'encima': 1762.1, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}, {'dist': 190, 'piloto': True, 'visible': True, 'encima': 2020.62, 'despierto': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}]
```
