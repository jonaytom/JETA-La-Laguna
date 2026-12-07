# Pruebas 1.4.94 — 2026-12-07 19:24 — 4/4 OK

Listas: c94. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 471 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_pelea_blender.py` | **OK** | 423 s |
| 2 | `prueba_pelea_especiales.py` | **OK** | 15 s |
| 3 | `prueba_prologo_1427.py` | **OK** | 3 s |
| 4 | `herramientas/foto_aro_pies.py -541 -366` | **OK** | 0 s |

## Detalle

### 1. herramientas/foto_pelea_blender.py — OK

```
PELEA hombre ok true {"a":"chopa","b":"rival","fase":"fight"}
PELEA mujer ok true {"a":"chopa","b":"luchadora-monos","fase":"fight"}
FOTOS PELEA OK
```

### 2. prueba_pelea_especiales.py — OK

```
true
{"ph":"fight","ev":{"walk":0},"ay":166}
gofio OK {"walk":12.399999999999999,"gofio":true}
teide OK {"walk":27.4,"gofio":true,"teide":true}
gancho OK {"walk":27.4,"gofio":true,"teide":true,"combo":true,"gancho":true}
pastor OK {"walk":27.4,"gofio":true,"teide":true,"combo":true,"gancho":true,"pastor":true}
ESPECIALES OK
```

### 3. prueba_prologo_1427.py — OK

```
{'steps': [799, 624, 386, 60], 'triggered': True, 'start': 18, 'finish': 56, 'length': 1134, 'checkpoints': 4, 'sign': 9, 'cafe': 16, 'legalGrid': True, 'grid': {'same': True, 'oneway': True, 'ahead': 12, 'fwd': True, 'dot': 1, 'se': 2984, 'pe': 2984}, 'bothFaceRace': True} {'reward': 2500, 'side': 1}
PRÓLOGO Y CARRERA OK
```

### 4. herramientas/foto_aro_pies.py -541 -366 — OK

```
FOTOS ARO OK
```

Fotos/archivos nuevos en `tests/shots/`: aro_pies_-541_-366.jpg, pelea_hombre_agachado.png, pelea_hombre_especiales.png, pelea_hombre_gofio.png, pelea_hombre_guardia.png, pelea_hombre_patada.png, pelea_hombre_punetazo.png, pelea_hombre_reaccion.png, pelea_mujer_agachado.png, pelea_mujer_especiales.png, pelea_mujer_gofio.png, pelea_mujer_guardia.png, pelea_mujer_patada.png, pelea_mujer_punetazo.png, pelea_mujer_reaccion.png
