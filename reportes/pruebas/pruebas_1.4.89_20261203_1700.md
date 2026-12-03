# Pruebas 1.4.89 — 2026-12-03 17:00 — 6/6 OK

Listas: c89x. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 523 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_gorra.py` | **OK** | 425 s |
| 2 | `herramientas/foto_ropa_verano.py` | **OK** | 8 s |
| 3 | `herramientas/foto_pelea_blender.py` | **OK** | 21 s |
| 4 | `herramientas/foto_arboles_codex.py` | **OK** | 10 s |
| 5 | `prueba_pelea_especiales.py` | **OK** | 17 s |
| 6 | `prueba_pelea_atras.py` | **OK** | 12 s |

## Detalle

### 1. herramientas/foto_gorra.py — OK

```
FOTOS GORRA OK
```

### 2. herramientas/foto_ropa_verano.py — OK

```
FOTOS VERANO OK
```

### 3. herramientas/foto_pelea_blender.py — OK

```
PELEA hombre ok true {"a":"luchadora","b":"rival","fase":"fight"}
PELEA mujer ok true {"a":"luchadora","b":"luchadora","fase":"fight"}
FOTOS PELEA OK
```

### 4. herramientas/foto_arboles_codex.py — OK

```
ARBOLES {"n": [908, 931, 1201, 2344, 33, 22, 1], "tris": {"laurel": [[2564, 1093, 6], 908, [35, 100]], "palm": [[13884, 5114, 6], 931, [18, 55]], "pine": [[20663, 4367, 6], 1201, [18, 55]], "gen": [[1560, 520, 272], 2344, [30, 90]], "drago": [[1304, 608, 6], 33, [35, 100]], "dragom": [[2912, 1352, 6], 22, [35, 100]], "dragol": [[21360, 7100, 6], 1, [18, 55]]}, "veg": true, "dragos": []}
   laurel [-4154, 93] triangulos 604919
   laurel_lejos [-4154, 93] triangulos 607920
   palm [1086, 1549] triangulos 1180510
   palm_lejos [1086, 1549] triangulos 1178219
   pine [437, 40] triangulos 1457369
   pine_lejos [437, 40] triangulos 1488095
   gen [-1446, 1182] triangulos 926316
   gen_lejos [-1446, 1182] triangulos 1069656
  sin drago
  sin dragom
  sin dragol
FOTOS ARBOLES OK
```

### 5. prueba_pelea_especiales.py — OK

```
true
{"ph":"fight","ev":{"walk":0},"ay":166}
gofio OK {"walk":11.999999999999998,"gofio":true}
teide OK {"walk":22.7,"gofio":true,"blocked":true,"teide":true}
gancho OK {"walk":22.7,"gofio":true,"blocked":true,"teide":true,"combo":true,"gancho":true}
pastor OK {"walk":22.7,"gofio":true,"blocked":true,"teide":true,"combo":true,"gancho":true,"pastor":true}
ESPECIALES OK
```

### 6. prueba_pelea_atras.py — OK

```
{"sep":108,"fase":"fight"}
sin ataque, atrás 1 s: se mueve 79.3 px
{"bloqueado":true,"vida":95}
snap pelea_tamano
```

Fotos/archivos nuevos en `tests/shots/`: arbol_gen.jpg, arbol_gen_lejos.jpg, arbol_laurel.jpg, arbol_laurel_lejos.jpg, arbol_palm.jpg, arbol_palm_lejos.jpg, arbol_pine.jpg, arbol_pine_lejos.jpg, gorra_el_frontal_frente.jpg, gorra_el_frontal_perfil.jpg, gorra_el_lado_frente.jpg, gorra_el_lado_perfil.jpg, gorra_el_reves_frente.jpg, gorra_el_reves_perfil.jpg, gorra_ella_largo_frontal_frente.jpg, gorra_ella_largo_frontal_perfil.jpg, gorra_ella_largo_lado_frente.jpg, gorra_ella_largo_lado_perfil.jpg, gorra_ella_largo_reves_frente.jpg, gorra_ella_largo_reves_perfil.jpg, gorra_ella_monos_frontal_frente.jpg, gorra_ella_monos_frontal_perfil.jpg, gorra_ella_monos_lado_frente.jpg, gorra_ella_monos_lado_perfil.jpg, gorra_ella_monos_reves_frente.jpg, gorra_ella_monos_reves_perfil.jpg, pelea_hombre_agachado.png, pelea_hombre_especiales.png, pelea_hombre_gofio.png, pelea_hombre_guardia.png, pelea_hombre_patada.png, pelea_hombre_punetazo.png, pelea_hombre_reaccion.png, pelea_mujer_agachado.png, pelea_mujer_especiales.png, pelea_mujer_gofio.png, pelea_mujer_guardia.png, pelea_mujer_patada.png, pelea_mujer_punetazo.png, pelea_mujer_reaccion.png, pelea_tamano.jpg, verano_el_espalda.jpg, verano_el_frente.jpg, verano_ella_espalda.jpg, verano_ella_frente.jpg, verano_falda_espalda.jpg, verano_falda_frente.jpg
