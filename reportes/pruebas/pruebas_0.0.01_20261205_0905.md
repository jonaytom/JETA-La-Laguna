# Pruebas 0.0.01 — 2026-12-05 09:05 — 3/4 OK

Listas: beta001. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 536 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_beta_vestuario.py` | **OK** | 395 s |
| 2 | `prueba_motor_grabado.py` | **OK** | 3 s |
| 3 | `prueba_prologo_1427.py` | **OK** | 3 s |
| 4 | `prueba_misiones.py` | **FALLA** | 108 s |

## Detalle

### 1. prueba_beta_vestuario.py — OK

```
BETA VESTUARIO Y PELEA {"sizes": [true, true, true, true, true, true, true, true, true, true, true, true, true, true], "shops": [true, true], "npc": {"Camisa": 151, "Vaqueros": 161, "Tirantes": 25, "TopPalabraHonor": 13, "MinipantalonVaquero": 13, "Bikini": 5, "Leggings": 13, "Falda": 20, "Cadenas": 2, "Baloncesto": 28, "Kilt": 5, "CamisaMangaLarga": 16, "Corto": 16, "PantalonPescador": 12}, "hair": ["luchadora", "luchadora-monos", "luchadora-rapada"], "tartan": true, "creator": true}
```

### 2. prueba_motor_grabado.py — OK

```
motor {'familias': {'gasolina': [[28.3, 1.41], [76.7, 1.41], [173.3, 1.41]], 'v8': [[60, 1.47], [166.7, 1.39], [373.3, 1.39]], 'diesel': [[26, 1.38], [63.3, 1.39], [130, 1.38]], 'camion': [[30, 1.4], [65, 1.38], [115, 1.41]], 'scooter': [[28.3, 1.41], [75, 1.4], [133.3, 1.4]], 'moto_v2': [[16.7, 1.44], [48.3, 1.41], [96.7, 1.41]], 'tres_cil': [[20, 1.35], [60, 1.4], [140, 1.39]], 'gti': [[30, 1.47], [93.3, 1.41], [216.7, 1.4]], 'l6': [[37.5, 1.44], [130, 1.38], [340, 1.39]], 'v6': [[37.5, 1.44], [120, 1.4], [310, 1.39]], 'v8plano': [[66.7, 1.44], [233.3, 1.41], [566.7, 1.4]], 'v12': [[100, 1.44], [350, 1.41], [850, 1.4]], 'moto_4c': [[43.3, 1.38], [173.3, 1.41], [366.7, 1.4]]}, 'motos': {'fredom50': 'scooter', 'pci125': 'scooter', 'hplus125': 'scooter', 'np750z': 'moto_v2', 'notenes700': 'moto_v2', 'zyp750': 'moto_4c', 'cbd1000': 'moto_4c'}, 'estado': 2, 'voces': '1', 'oye': 'moto_4c', 'oyeCoche': 'diesel', 'rmsCoche': 0.03308729557443233, 'picoCoche': 0.07492479681968689}
BUCLES OK · FAMILIAS OK · CARGADOS EN EL JUEGO OK
NIVEL MOTOR COCHE OK
```

### 3. prueba_prologo_1427.py — OK

```
{'steps': [799, 624, 386, 60], 'triggered': True, 'start': 18, 'finish': 56, 'length': 1134, 'checkpoints': 4, 'sign': 9, 'cafe': 16, 'legalGrid': True, 'grid': {'same': True, 'oneway': True, 'ahead': 12, 'fwd': True, 'dot': 1, 'se': 2984, 'pe': 2984}, 'bothFaceRace': True} {'reward': 2500, 'side': 1}
PRÓLOGO Y CARRERA OK
```

### 4. prueba_misiones.py — FALLA

```
[6] Atraco en la farmacia: PASA · dinero +1500 · pasos talk>goto>talk>fight>talk>goto>follow>shot>talk>grab>talk>idle
[7] Defensores de La Laguna: PASA · dinero +1000 · pasos dlg>idle
[8] Los bancos del Adelantado: PASA · dinero +900 · pasos talk>goto>talk>fight>shot>talk>idle
[9] El gofio robado: PASA · dinero +1100 · pasos talk>goto>talk>goto>talk>goto>talk>fight>enter>goto>talk>idle
[10] El carterista del Cristo: PASA · dinero +600 · pasos talk>goto>chase>talk>fight>idle
[11] Carrera solidaria del casco: PASA · dinero +700 · pasos talk>goto>idle
[12] El rally de La Esperanza: PASA · dinero +1200 · pasos talk>car>goto>countdown>goto>idle
[13] Baches en la Vía de Ronda: PASA · dinero +900 · pasos talk>enter>goto>idle
[14] Escolta a la guagua del Romero: PASA · dinero +1000 · pasos talk>car>escort>talk>idle
[15] La guagua de la broma: PASA · dinero +900 · pasos talk>car>escort>talk>idle
[16] Grafiteros en el tranvía: PASA · dinero +800 · pasos talk>goto>shot>talk>idle
[17] Noche en el aeropuerto: PASA · dinero +2000 · pasos talk>goto>damage>shot>talk>idle
[18] El rifle de agua: TIEMPO · dinero +-2500 · pasos talk>goto>shop>dlg>goto>talk>douse>goto>douse>goto>douse>talk>goto
     objetivo: Llena el rifle en la fuente (E) · ¡Todos los fuegos apagados! | EL RIFLE DE AGUA
MISIONES FALLA
```
