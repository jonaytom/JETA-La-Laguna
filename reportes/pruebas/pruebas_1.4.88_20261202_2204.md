# Pruebas 1.4.88 — 2026-12-02 22:04 — 0/1 OK

Listas: c88a. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 123 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_aspecto_1478.py` | **FALLA** (repetida aparte) | 59 s |

## Detalle

### 1. prueba_aspecto_1478.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): SyntaxError("'(' was never closed", ('prueba_aspecto_1478.py', 34, 35, "    ok3 = 'sin_pagar' not in r or (set(r['filas_ropa']) <= {'Arriba', 'Color de arriba', 'Abajo', 'Color de abajo', 'Calzado', 'Color del calzado', 'Gorra', 'Color de la gorra'}  # (v1.4.88: + la gorra) and r['sin_pagar']['igual'] and r['sin_pagar']['dinero_igual'] and r['sin_pagar']['estado'] == 'play')\n", 34, 0))
--- repetida aparte:
shot ms 2.9000000059604645
{"frame":1390,"calls":921,"triangles":10941672,"points":0,"lines":0} calls:921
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
  File "E:\Claude\GTA La Laguna\repo\tests\run_test.py", line 23, in main
    exec(open(script).read(), globals())
  File "<string>", line 34
    ok3 = 'sin_pagar' not in r or (set(r['filas_ropa']) <= {'Arriba', 'Color de arriba', 'Abajo', 'Color de abajo', 'Calzado', 'Color del calzado', 'Gorra', 'Color de la gorra'}  # (v1.4.88: + la gorra) and r['sin_pagar']['igual'] and r['sin_pagar']['dinero_igual'] and r['sin_pagar']['estado'] == 'play')
                                  ^
SyntaxError: '(' was never closed
```
