# Pruebas 1.4.73 — 2026-12-02 01:42 — 3/3 OK

Listas: traf74. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 471 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_trafico_1474.py` | **OK** | 1 s |
| 2 | `prueba_persecuciones.py` | **OK** | 428 s |
| 3 | `prueba_0851.py` | **OK** | 7 s |

## Detalle

### 1. prueba_trafico_1474.py — OK

```
tráfico {'estrecha': {'ancho': 3.2, 'carril': 0.4}, 'ancha': {'ancho': 11.7, 'carril': 1.6}, 'giro': {'muestras': 7787, 'peor_frente_al_limite': 1}}
CARRIL OK · GIRO EN ARCO OK
```

### 2. prueba_persecuciones.py — OK

```
[6] Atraco en la farmacia: a pie: a 5 m, recorre 0 m en 3 s, salto máx 0.34 m OK
[8] Los bancos del Adelantado: a pie: a 3 m, recorre 5 m en 3 s, salto máx 0.18 m OK
[10] El carterista del Cristo: a pie: a 7 m, recorre 12 m en 3 s, salto máx 0.20 m OK
[12] El rally de La Esperanza: coche: a 10 m, recorre 0 m en 3 s, salto máx 0.00 m OK
[14] Escolta a la guagua del Romero: coche: a 4 m, recorre 0 m en 3 s, salto máx 0.00 m OK
[15] La guagua de la broma: coche: a 1420 m, recorre 7 m en 3 s, salto máx 0.15 m OK
[16] Grafiteros en el tranvía: a pie: a 6 m, recorre 11 m en 3 s, salto máx 0.15 m OK | a pie: a 10 m, recorre 8 m en 3 s, salto máx 0.15 m OK
[17] Noche en el aeropuerto: coche: a 21 m, recorre 24 m en 3 s, salto máx 0.50 m OK
PERSECUCIONES OK
```

### 3. prueba_0851.py — OK

```
esc {'antes': 'none', 'enJuego': 'attract', 'tras1': {'mode': 'menu', 'running': True}, 'fuera': True, 'estado': 'play', 'pausa': 'none'}
ESC OK
basket {'pasa': 'pass', 'humano': ['COCO'], 'antes': 'EL CHOPA'}
RECIBIR OK
persecución {'normal': 154.2781446117834, 'huye': 191.0860238371533}
PERSECUCION OK
canchas {'n': 139, 'choques': [], 'junto': [['fs', -163, -458]]}
CANCHAS OK
ayuda A GOLPE: f_punch  B SALTO/VARA: f_kick  ↓ AGACHARSE / PICADO PIEDRA/MONEDA: b_pass  exit SALIR
PICADO OK
foto v0851_marcos_0
foto v0851_marcos_1
foto v0851_marcos_2
foto v0851_marcos_3
foto v0851_marcos_4
vias_elevadas []
arriba [{"at": [-60, -230], "nombre": "Head", "c": [-60, -230], "y": [70.5, 70.7], "t": [0.2, 0.2, 0.2], "mat": "1a1410"}, {"at": [-60, -230], "nombre": "lowerarm_l", "c": [-60, -230], "y": [69.8, 69.9], "t": [0.1, 0.1, 0.1], "mat": "222222"}, {"at": [-60, -230], "nombre": "lowerarm_l", "c": [-60, -230], "y": [69.8, 69.9], "t": [0, 0, 0], "mat": "c9c9c9"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [70.5, 70.5], "t": [0.1, 0, 0], "mat": "1a1410"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [70.5, 70.5], "t": [0.1, 0, 0], "mat": "ffffff"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [68.9, 70.7], "t": [0.7, 1.8, 0.7], "mat": "d9a47c"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [69.4, 69.4], "t": [0.6, 0, 0.6], "mat": "f5b72e"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [69.4, 69.4], "t": [0.3, 0, 0.3], "mat": "f5b72e"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [69.4, 69.4], "t": [0.3, 0, 0.3], "mat": "b388ff"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [69.4, 69.4], "t": [0.3, 0, 0.3], "mat": "00e5ff"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [69.6, 69.8], "t": [0.1, 0.2, 0.2], "mat": "1e1f22"}, {"at": [-60, -230], "nombre": "", "c": [-60, -230], "y": [69.7, 69.8], "t": [0.1, 0.1, 0.1], "mat": "3a2a20"}]
errores []
PRUEBA 0851 OK
```

Fotos/archivos nuevos en `tests/shots/`: v0851_marcos_0.jpg, v0851_marcos_1.jpg, v0851_marcos_2.jpg, v0851_marcos_3.jpg, v0851_marcos_4.jpg
