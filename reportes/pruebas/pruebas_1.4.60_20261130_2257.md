# Pruebas 1.4.60 — 2026-11-30 22:57 — 0/1 OK

Listas: motoristas. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 127 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_motoristas.py` | **FALLA** (repetida aparte) | 62 s |

## Detalle

### 1. prueba_motoristas.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'dist': 244, 'piloto': True, 'visible': True, 'encima': 1623.31, 'despierto': True, 'mau': True, 'pos': [0, 0.4, 0.02], 'motoW': [-1196, -1098], 'motoMau': True, 'motoWau': False, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}, {'dist': 249, 'piloto': True, 'visible': True, 'encima': 1734.75, 'despierto': True, 'mau': True, 'pos': [0, 0.33, 0.07], 'motoW': [-92
--- repetida aparte:
shot ms 20.0
{"frame":1388,"calls":989,"triangles":11625664,"points":0,"lines":0} calls:989
{'dist': 180, 'piloto': True, 'visible': True, 'encima': 0.03, 'despierto': True, 'mau': True, 'pos': [0, 0.43, 0], 'motoW': [0, 0], 'motoMau': True, 'motoWau': True, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 130, 'piloto': True, 'visible': True, 'encima': 0.02, 'despierto': True, 'mau': True, 'pos': [0, 0.32, 0], 'motoW': [0, 0], 'motoMau': True, 'motoWau': True, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 160, 'piloto': True, 'visible': True, 'encima': 0.05, 'despierto': True, 'mau': True, 'pos': [0, 0.42, 0.01], 'motoW': [0, 0], 'motoMau': True, 'motoWau': True, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 107, 'piloto': True, 'visible': True, 'encima': 0.03, 'despierto': True, 'mau': True, 'pos': [0, 0.3, 0.04], 'motoW': [0, 0], 'motoMau': True, 'motoWau': True, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 178, 'piloto': True, 'visible': True, 'encima': 2368.07, 'despierto': True, 'mau': True, 'pos': [0, 0.37, 0.04], 'motoW': [-1421, -1894], 'motoMau': True, 'motoWau': False, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 284, 'piloto': True, 'visible': True, 'encima': 0.03, 'despierto': True, 'mau': True, 'pos': [0, 0.3, 0.01], 'motoW': [0, 0], 'motoMau': True, 'motoWau': True, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 155, 'piloto': True, 'visible': True, 'encima': 0, 'despierto': True, 'mau': True, 'pos': [0, 0.4, 0.02], 'motoW': [0, 0], 'motoMau': True, 'motoWau': True, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
{'dist': 220, 'piloto': True, 'visible': True, 'encima': 0.05, 'despierto': True, 'mau': True, 'pos': [0, 0.35, 0.06], 'motoW': [0, 0], 'motoMau': True, 'motoWau': True, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}
motos del tráfico 8 · a menos de 150 m 7 · sin piloto bien 1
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
AssertionError: [{'dist': 178, 'piloto': True, 'visible': True, 'encima': 2368.07, 'despierto': True, 'mau': True, 'pos': [0, 0.37, 0.04], 'motoW': [-1421, -1894], 'motoMau': True, 'motoWau': False, 'enEscena': True, 'padre': 'moto', 'otraMoto': 0, 'enPeds': False}]
```
