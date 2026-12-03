# Pruebas 1.4.89 — 2026-12-03 16:25 — 2/3 OK

Listas: c90v. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 428 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_setos.py` | **OK** | 381 s |
| 2 | `herramientas/sonda_hierba.py` | **FALLA** | 0 s |
| 3 | `herramientas/foto_pelea_blender.py` | **OK** | 20 s |

## Detalle

### 1. herramientas/foto_setos.py — OK

```
SETOS [['seto_boj', -605.4129028320312, -421.9056396484375, 163.20504074703646], ['seto_bug', -583.096435546875, -294.0227355957031, 188.38278687798768], ['seto_flor', -832.5316162109375, -534.0189208984375, 185.63780670564827]]
FOTO SETOS OK 3
```

### 2. herramientas/sonda_hierba.py — FALLA

```
Traceback (prueba): IndexError('list index out of range')
```

### 3. herramientas/foto_pelea_blender.py — OK

```
PELEA hombre ok true {"a":"chopa","b":"rival","fase":"fight"}
PELEA mujer ok true {"a":"chopa","b":"luchadora","fase":"fight"}
FOTOS PELEA OK
```

Fotos/archivos nuevos en `tests/shots/`: pelea_hombre_agachado.png, pelea_hombre_especiales.png, pelea_hombre_gofio.png, pelea_hombre_guardia.png, pelea_hombre_patada.png, pelea_hombre_punetazo.png, pelea_hombre_reaccion.png, pelea_mujer_agachado.png, pelea_mujer_especiales.png, pelea_mujer_gofio.png, pelea_mujer_guardia.png, pelea_mujer_patada.png, pelea_mujer_punetazo.png, pelea_mujer_reaccion.png, setos_seto_boj.jpg, setos_seto_boj_calle.jpg, setos_seto_bug.jpg, setos_seto_bug_calle.jpg, setos_seto_flor.jpg, setos_seto_flor_calle.jpg
