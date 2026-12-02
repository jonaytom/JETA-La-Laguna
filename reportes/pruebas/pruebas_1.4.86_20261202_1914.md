# Pruebas 1.4.86 — 2026-12-02 19:14 — 3/3 OK

Listas: c87. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 33 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `prueba_codex_1487.py` | **OK** | 0 s |
| 2 | `prueba_motos_aparcadas_gpu.py` | **OK** | 0 s |
| 3 | `prueba_vestuario.py` | **OK** | 2 s |

## Detalle

### 1. prueba_codex_1487.py — OK

```
codex {"tacon": [["superSlim", "codex"], ["extraSlim", "codex"], ["normal", "codex"], ["athletic", "codex"], ["fat", "codex"], ["extraFat", "codex"], ["superFat", "codex"]], "motos": {"pci125": {"lod": "pci125L", "lejos": true}, "hplus125": {"lod": "hplus125L", "lejos": true}, "fredom50": {"lod": "fredom50L", "lejos": true}, "np750z": {"lod": "np750zL", "lejos": true}, "cbd1000": {"lod": "cbd1000L", "lejos": true}, "notenes700": {"lod": "notenes700L", "lejos": true}, "zyp750": {"lod": "zyp750L", "lejos": true}}}
PIE DE TACÓN OK · MOTOS LEJANAS OK · errores []
```

### 2. prueba_motos_aparcadas_gpu.py — OK

```
Motos aparcadas: {'total': 6975, 'motorcycles': 1046, 'models': 9, 'activated': [True, True]}
```

### 3. prueba_vestuario.py — OK

```
{'valid': [True, True, True, True, True, True, True, True, True, True, True, True, True, True], 'bikes': [{'model': 'fredom50', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'pci125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'hplus125', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'np750z', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'notenes700', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'asiaBro', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'jtmP1200', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'zyp750', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}, {'model': 'cbd1000', 'deformed': True, 'running': True, 'restored': True, 'seatStable': True, 'hands': [[40, 40], [40, 40]], 'feet': [[22, 22], [22, 22]]}], 'crowd': {'extraFat': 438, 'fat': 1204, 'normal': 6226, 'superSlim': 212, 'extraSlim': 1152, 'athletic': 574, 'superFat': 194}, 'riderCrowd': {'normal': 6342, 'extraFat': 418, 'superSlim': 210, 'athletic': 656, 'extraSlim': 1131, 'fat': 1243}, 'player': {'height': 1.8299999999999998, 'jacket': None, 'top': 'Camisa', 'shirt': 2051371, 'sole': 14034984, 'shoes': 'Running', 'jeans': 'Vaqueros'}}
```
