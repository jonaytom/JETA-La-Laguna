# Pruebas 1.4.58 — 2026-11-30 01:50 — 0/1 OK

Listas: campos1459. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 122 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_campos_accesos.py` | **FALLA** (repetida aparte) | 60 s |

## Detalle

### 1. prueba_campos_accesos.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError([{'campo': [3431, 2110], 'subida': 1.6, 'largo': 3, 'dentro': True, 'arriba': 16.51, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [-82, 13.2], 'salto': 0, 'xz': [3354, 2075]}])
--- repetida aparte:
shot ms 61.5
{"frame":1386,"calls":982,"triangles":11311971,"points":0,"lines":0} calls:982
{'campo': [3431, 2110], 'subida': 1.6, 'largo': 3, 'dentro': True, 'arriba': 16.51, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [-82, 13.2], 'salto': 0, 'xz': [3354, 2075]}
sin acceso: [] escaleras 136 hundidos 138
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
AssertionError: [{'campo': [3431, 2110], 'subida': 1.6, 'largo': 3, 'dentro': True, 'arriba': 16.51, 'fuera': True, 'sobre_suelo': 0.17, 'pin': [0, 6.1], 'pst': [-82, 13.2], 'salto': 0, 'xz': [3354, 2075]}]
```
