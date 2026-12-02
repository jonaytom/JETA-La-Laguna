# Pruebas 1.4.80 — 2026-12-02 16:20 — 3/4 OK

Listas: g81. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 566 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_suelo_genero_1481.py` | **OK** | 0 s |
| 2 | `prueba_creador.py` | **OK** | 0 s |
| 3 | `prueba_aspecto_1478.py` | **FALLA** (repetida aparte) | 66 s |
| 4 | `prueba_peds_suelo_1475.py` | **OK** | 462 s |

## Detalle

### 1. prueba_suelo_genero_1481.py — OK

```
suelo y género {"suelo": {"pintado": 2.84, "pies": 2.84, "baliza": 2.95}, "ella": ["¡Mi niña! ¿Tú eres la Chopa, la de la banda nueva? Tú eres la jefa, Chopa.", "NAYRA «LA CHOPA»", "Venga, jefa. El jefe se ha escapado."], "ropa": {"skin": 14263420, "shirt": 2051371, "pants": 2832981, "hair": 1709072, "shoes": 15921906, "sole": 14034984, "height": 1.83, "female": true, "shoeStyle": "Tacón", "beard": false, "sleeve": false, "longPants": false, "hairStyle": "Hair_SimpleParted", "hd": true, "watch": 13224393, "build": {"size": "normal"}}, "el": "¡Mi niño! Tú eres el jefe, Chopa."}
SUELO PINTADO OK · FEMENINO OK · PRENDAS OK · errores []
```

### 2. prueba_creador.py — OK

```
creador {'abre': True, 'cuerpo': {'female': True, 'hairStyle': None, 'alto': 0}, 'empieza': True, 'char': {'nombre': 'Yaiza', 'apodo': 'La Rubia', 'female': True, 'size': 'normal', 'skin': 14263420, 'hair': 1709072, 'hairStyle': None, 'beard': False, 'height': 1.62, 'shirt': 2051371, 'pants': 2832981, 'shoes': 15921906, 'top': 'Camisa', 'bottom': 'Vaqueros', 'feet': 'Running'}, 'texto': ['Habla con La Rubia', 'LA RUBIA', 'Yaiza «La Rubia»', 'la Rubia vuelve'], 'guarda': True, 'carga': True, 'vieja': True}
CREADOR OK
```

### 3. prueba_aspecto_1478.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
Traceback (prueba): Error("Page.evaluate: TypeError: Cannot read properties of undefined (reading 'querySelectorAll')\n    at eval (eval at evaluate (:311:30), <anonymous>:17:16)\n    at UtilityScript.evaluate (<anonymous>:318:18)\n    at UtilityScript.<anonymous> (<anonymous>:1:44)")
--- repetida aparte:
shot ms 25.0
{"frame":1388,"calls":995,"triangles":12760881,"points":0,"lines":0} calls:995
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
  File "<string>", line 11, in run
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\async_api\_generated.py", line 9421, in evaluate
    await self._impl_obj.evaluate(
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\_impl\_page.py", line 474, in evaluate
    return await self._main_frame.evaluate(expression, arg)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\_impl\_frame.py", line 346, in evaluate
    await self._channel.send(
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\_impl\_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\Jonay\AppData\Roaming\Python\Python312\site-packages\playwright\_impl\_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.evaluate: TypeError: Cannot read properties of undefined (reading 'querySelectorAll')
    at eval (eval at evaluate (:311:30), <anonymous>:17:16)
    at UtilityScript.evaluate (<anonymous>:318:18)
    at UtilityScript.<anonymous> (<anonymous>:1:44)
```

### 4. prueba_peds_suelo_1475.py — OK

```
suelo de la gente [{'x': -206, 'z': 31, 'gente': -3.67, 'jugador': -3.67, 'terreno': -2.39}, {'x': -208, 'z': 35, 'gente': -3.67, 'jugador': -3.67, 'terreno': -2.63}, {'x': 1448, 'z': 1758, 'gente': -153.14, 'jugador': -153.14, 'terreno': -154.32}]
GENTE EN EL SUELO OK
```
