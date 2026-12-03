# Pruebas 1.4.92 — 2026-12-03 21:20 — 2/2 OK

Listas: c92. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 383 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_creador_baliza.py` | **OK** | 357 s |
| 2 | `prueba_creador.py` | **OK** | 0 s |

## Detalle

### 1. herramientas/foto_creador_baliza.py — OK

```
PANEL {"ancho":800,"pantalla":1600,"izq":800,"alto":900,"scroll":true,"prendas":["Camiseta","De tirantes","Pantalón largo","Falda","Zapatillas","Tacones"],"char":{"top":"Tirantes"}}
foto shots/creador_1481.jpg
foto shots/baliza_1481.jpg
```

### 2. prueba_creador.py — OK

```
creador {'abre': True, 'cuerpo': {'female': True, 'hairStyle': None, 'alto': 0}, 'empieza': True, 'char': {'nombre': 'Yaiza', 'apodo': 'La Rubia', 'female': True, 'size': 'normal', 'skin': 14263420, 'hair': 1709072, 'hairStyle': None, 'beard': False, 'height': 1.62, 'shirt': 2051371, 'pants': 2832981, 'shoes': 15921906, 'top': 'Tirantes', 'bottom': 'Falda', 'feet': 'Tacón', 'capStyle': None, 'cap': 1710618}, 'texto': ['Habla con La Rubia', 'LA RUBIA', 'Yaiza «La Rubia»', 'la Rubia vuelve'], 'guarda': True, 'carga': True, 'vieja': True}
CREADOR OK
```

Fotos/archivos nuevos en `tests/shots/`: baliza_1481.jpg, creador_1481.jpg
