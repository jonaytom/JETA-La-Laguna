# Pruebas 1.4.76 — 2026-12-02 05:23 — 1/2 OK

Listas: c77. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 1321 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_casa_1477.py` | **FALLA** (repetida aparte) | 414 s |
| 2 | `prueba_083.py` | **OK** (repetida aparte) | 436 s |

## Detalle

### 1. prueba_casa_1477.py — FALLA (repetida aparte)

```
En la carga compartida falló por:
CASA FALLA · NEVERA OK · errores []
FALLA: casa 1.4.77
--- repetida aparte:
shot ms 35.399999998509884
{"frame":1384,"calls":976,"triangles":11834442,"points":0,"lines":0} calls:976
casa {"dentro": true, "sitios": {"tv": {"aviso": "E La tele · sin consola (la GOFIO-8 se vende en las jugueter", "cual": "tv", "libre": true, "llega": true}, "bed": {"aviso": "E Dormir hasta mañana y guardar la partida", "cual": "bed", "libre": true, "llega": false}, "sofa": {"aviso": "E Tirarte un rato en el sofá", "cual": "sofa", "libre": true, "llega": true}, "fridge": {"aviso": "E La nevera (vacía: compra en el súper)", "cual": "fridge", "libre": true, "llega": true}, "cook": {"aviso": "E Cocinar (la nevera está vacía)", "cual": "cook", "libre": true, "llega": true}, "shower": {"aviso": "E Darte una ducha", "cual": "shower", "libre": true, "llega": true}, "toilet": {"aviso": "E Ir al baño", "cual": "toilet", "libre": true, "llega": true}, "wash": {"aviso": "E Lavarte la cara", "cual": "wash", "libre": true, "llega": true}}}
nevera {'vacia': '<kbd>E</kbd> La nevera (vacía: compra en el súper)', 'comida': 2, 'salud': 75}
CASA FALLA · NEVERA OK · errores []
FALLA: casa 1.4.77
```

### 2. prueba_083.py — OK (repetida aparte)

```
En la carga compartida falló por:
CASA FALLA · NEVERA OK · errores []
FALLA: casa 1.4.77
--- repetida aparte:
shot ms 60.100000001490116
{"frame":1388,"calls":977,"triangles":11610997,"points":0,"lines":0} calls:977
casas {'casas': ['herradores', 'sanagustin', 'viana', 'adelantado'], 'inmo': True, 'cerrada': True, 'puertas': [['herradores', -1, 87], ['sanagustin', -4, -226], ['viana', 89, -246], ['adelantado', 193, 19]]}
CASAS OK
inmobiliaria {'aviso': '<kbd>E</kbd> Entrar: Inmobiliaria Pisos Chachi (pisos en alquiler y en venta)', 'alquilado': True, 'dinero': 4750, 'hasta': 7, 'dia': 0}
ALQUILER OK
casa por dentro {'dentro': 'herradores', 'sin': '<kbd>E</kbd> La tele · sin consola (la GOFIO-8 se vende en las jugueterías)', 'con': '<kbd>E</kbd> Encender la consola GOFIO-8'}
foto v083_casa
foto v083_consola_menu
consola {'abre': True, 'm0': 'menu'} {'sel': 1, 'm1': 'attract', 'm2': 'menu'}
CONSOLA OK
cama {'aviso': '<kbd>E</kbd> Dormir hasta mañana y guardar la partida', 'hora': 8, 'salud': 100, 'dia': 1}
CAMA OK
tienda, guardar y leyenda {'fuera': True, 'consola_en_tienda': True, 'kept': {'casa': True, 'consola': True, 'invitado': True, 'cartuchos': 2}, 'ley': 'Rutas y avisosTúDestino GPSRuta GPSRuta de misiónObjetivo activoTrazado de misiónControles de misiónFugitivoPolicíaMaleanteLugaresComidaEntradaJugueteríaCasa de El Blanco · BencomoBar con GUFOInmobiliaria Pisos ChachiTu viviendaLíneas de misión abiertasHistoria'}
TIENDA/GUARDAR/LEYENDA OK
errores []
PRUEBA 083 OK
```

Fotos/archivos nuevos en `tests/shots/`: casa_1477.jpg, v083_casa.jpg, v083_consola_menu.jpg
