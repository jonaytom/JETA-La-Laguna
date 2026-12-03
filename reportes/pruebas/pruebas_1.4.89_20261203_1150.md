# Pruebas 1.4.89 — 2026-12-03 11:50 — 3/4 OK

Listas: c89z. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 557 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_tacon.py` | **OK** | 453 s |
| 2 | `herramientas/foto_ropa_verano.py` | **OK** | 8 s |
| 3 | `prueba_vestuario.py` | **FALLA** (repetida aparte) | 62 s |
| 4 | `prueba_creador.py` | **OK** | 0 s |

## Detalle

### 1. herramientas/foto_tacon.py — OK

```
FOTOS TACON OK
```

### 2. herramientas/foto_ropa_verano.py — OK

```
FOTOS VERANO OK
```

### 3. prueba_vestuario.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): AssertionError({'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]]
--- repetida aparte:
shot ms 42.099999997764826
{"frame":1388,"calls":914,"triangles":11306266,"points":0,"lines":0} calls:914
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'normal': 6286, 'athletic': 614, 'extraSlim': 1056, 'fat': 1231, 'superSlim': 204, 'extraFat': 403, 'superFat': 206}, 'riderCrowd': {'fat': 1269, 'normal': 6354, 'extraSlim': 1138, 'superSlim': 213, 'extraFat': 419, 'athletic': 607}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 2304044, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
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
  File "<string>", line 78, in run
AssertionError: {'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'normal': 6286, 'athletic': 614, 'extraSlim': 1056, 'fat': 1231, 'superSlim': 204, 'extraFat': 403, 'superFat': 206}, 'riderCrowd': {'fat': 1269, 'normal': 6354, 'extraSlim': 1138, 'superSlim': 213, 'extraFat': 419, 'athletic': 607}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 2304044, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```

### 4. prueba_creador.py — OK

```
creador {'abre': True, 'cuerpo': {'female': True, 'hairStyle': None, 'alto': 0}, 'empieza': True, 'char': {'nombre': 'Yaiza', 'apodo': 'La Rubia', 'female': True, 'size': 'extraFat', 'skin': 14263420, 'hair': 1709072, 'hairStyle': None, 'beard': False, 'height': 1.62, 'shirt': 14162784, 'pants': 1713022, 'shoes': 15921906, 'top': 'Tirantes', 'bottom': 'Falda', 'feet': 'Running', 'capStyle': None, 'cap': 1710618}, 'texto': ['Habla con La Rubia', 'LA RUBIA', 'Yaiza «La Rubia»', 'la Rubia vuelve'], 'guarda': True, 'carga': True, 'vieja': True}
CREADOR OK
```

Fotos/archivos nuevos en `tests/shots/`: tacon_frente.jpg, tacon_lado.jpg, verano_el_espalda.jpg, verano_el_frente.jpg, verano_ella_espalda.jpg, verano_ella_frente.jpg, verano_falda_espalda.jpg, verano_falda_frente.jpg
