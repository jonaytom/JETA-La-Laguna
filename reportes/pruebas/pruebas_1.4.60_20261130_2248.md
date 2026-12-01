# Pruebas 1.4.60 — 2026-11-30 22:48 — 0/1 OK

Listas: motoristas. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 127 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_motoristas.py` | **FALLA** (repetida aparte) | 63 s |

## Detalle

### 1. prueba_motoristas.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'dist': 71, 'piloto': True, 'visible': True, 'encima': 1827.04, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}, {'dist': 124, 'piloto': True, 'visible': True, 'encima': 1822.61, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}, {'dist': 143, 'piloto': True, 'visible': True, 'encima': 2155.27, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}])
--- repetida aparte:
shot ms 62.600000001490116
{"frame":1388,"calls":977,"triangles":11674957,"points":0,"lines":0} calls:977
{'dist': 291, 'piloto': True, 'visible': True, 'encima': 1719.74, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 279, 'piloto': True, 'visible': True, 'encima': 0.05, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 291, 'piloto': True, 'visible': True, 'encima': 0.03, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 101, 'piloto': True, 'visible': True, 'encima': 0.08, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 222, 'piloto': True, 'visible': True, 'encima': 0.05, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 274, 'piloto': True, 'visible': True, 'encima': 0.06, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 255, 'piloto': True, 'visible': True, 'encima': 0.06, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 166, 'piloto': True, 'visible': True, 'encima': 0.05, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 136, 'piloto': True, 'visible': True, 'encima': 1971.35, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 91, 'piloto': True, 'visible': True, 'encima': 0.04, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 78, 'piloto': True, 'visible': True, 'encima': 0, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 159, 'piloto': True, 'visible': True, 'encima': 0.03, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 76, 'piloto': True, 'visible': True, 'encima': 0.08, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
motos del tráfico 13 · a menos de 150 m 5 · sin piloto bien 1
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
AssertionError: [{'dist': 136, 'piloto': True, 'visible': True, 'encima': 1971.35, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}]
```
