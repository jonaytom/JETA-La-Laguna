# Pruebas 1.4.66 — 2026-12-01 20:58 — 3/3 OK

Listas: catocup. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 70 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_catastro_ocupado.py` | **OK** | 0 s |
| 2 | `herramientas/sonda_edificios_en.py -664 -436 12` | **OK** | 0 s |
| 3 | `herramientas/sonda_solapes.py 20` | **OK** | 0 s |

## Detalle

### 1. herramientas/sonda_catastro_ocupado.py — OK

```
CATASTRO OCUPADO {'n': 468, 'quintos': [0, 0, 0, 0, 468]}
```

### 2. herramientas/sonda_edificios_en.py -664 -436 12 — OK

```
EDIFICIO {'bi': 16160, 'area': 162, 'h10': 130, 'estilo': 2, 'plantas': 4, 'nombre': '', 'cerca': 0, 'invasion': -2.84, 'donde': [-664, -436], 'calle': {'ri': 206, 'tipo': 10, 'nombre': 'Calle El Pozo', 'ancho': 3.2}, 'extra': []}
EDIFICIO {'bi': 16161, 'area': 174, 'h10': 99, 'estilo': 1, 'plantas': 3, 'nombre': '', 'cerca': 0, 'invasion': -2.84, 'donde': [-664, -436], 'calle': {'ri': 206, 'tipo': 10, 'nombre': 'Calle El Pozo', 'ancho': 3.2}, 'extra': []}
EDIFICIO {'bi': 16159, 'area': 92, 'h10': 78, 'estilo': 0, 'plantas': 2, 'nombre': '', 'cerca': 7.1, 'invasion': -2.95, 'donde': [-659, -430], 'calle': {'ri': 206, 'tipo': 10, 'nombre': 'Calle El Pozo', 'ancho': 3.2}, 'extra': []}
EDIFICIO {'bi': 16162, 'area': 490, 'h10': 161, 'estilo': 2, 'plantas': 5, 'nombre': '', 'cerca': 9.3, 'invasion': -3.04, 'donde': [-680, -456], 'calle': {'ri': 206, 'tipo': 10, 'nombre': 'Calle El Pozo', 'ancho': 3.2}, 'extra': []}
```

### 3. herramientas/sonda_solapes.py 20 — OK

```
edificios 17647 · parejas que se solapan más del 20 %: 139
  índice del segundo, por miles: {2000: 4, 3000: 9, 4000: 8, 5000: 15, 6000: 2, 8000: 42, 9000: 6, 10000: 18, 11000: 11, 12000: 2, 13000: 7, 14000: 4, 15000: 5, 16000: 4, 17000: 2}
SOLAPE {'a': 56, 'b': 2960, 'solape_m2': 5132, 'pct': 100, 'areas': [5138, 7519], 'plantas': [4, 3], 'estilos': [2, 6], 'x': 1762, 'y': 3219}
SOLAPE {'a': 2952, 'b': 5289, 'solape_m2': 1412, 'pct': 100, 'areas': [1407, 5831], 'plantas': [4, 2], 'estilos': [2, 6], 'x': -208, 'y': 796}
SOLAPE {'a': 3398, 'b': 16129, 'solape_m2': 1096, 'pct': 87, 'areas': [1255, 1408], 'plantas': [2, 4], 'estilos': [0, 2], 'x': 121, 'y': -131}
SOLAPE {'a': 1526, 'b': 4793, 'solape_m2': 1047, 'pct': 100, 'areas': [1052, 1074], 'plantas': [4, 3], 'estilos': [2, 2], 'x': -1875, 'y': -158}
SOLAPE {'a': 718, 'b': 2962, 'solape_m2': 708, 'pct': 101, 'areas': [3237, 701], 'plantas': [5, 1], 'estilos': [2, 1], 'x': 570, 'y': 1304}
SOLAPE {'a': 1135, 'b': 13078, 'solape_m2': 546, 'pct': 45, 'areas': [1207, 2128], 'plantas': [5, 5], 'estilos': [2, 2], 'x': -855, 'y': -235}
SOLAPE {'a': 10581, 'b': 17646, 'solape_m2': 386, 'pct': 32, 'areas': [1211, 1594], 'plantas': [4, 2], 'estilos': [2, 6], 'x': 1398, 'y': 1614}
SOLAPE {'a': 4058, 'b': 8247, 'solape_m2': 385, 'pct': 99, 'areas': [390, 3863], 'plantas': [1, 2], 'estilos': [1, 1], 'x': 1788, 'y': 3335}
SOLAPE {'a': 3410, 'b': 3444, 'solape_m2': 379, 'pct': 100, 'areas': [1763, 378], 'plantas': [3, 3], 'estilos': [2, 1], 'x': 1943, 'y': 1412}
SOLAPE {'a': 4973, 'b': 11571, 'solape_m2': 346, 'pct': 24, 'areas': [1417, 14912], 'plantas': [1, 3], 'estilos': [3, 1], 'x': -3015, 'y': -46}
SOLAPE {'a': 3410, 'b': 3445, 'solape_m2': 332, 'pct': 100, 'areas': [1763, 330], 'plantas': [3, 3], 'estilos': [2, 1], 'x': 1967, 'y': 1408}
SOLAPE {'a': 10580, 'b': 17646, 'solape_m2': 325, 'pct': 101, 'areas': [322, 1594], 'plantas': [1, 2], 'estilos': [1, 6], 'x': 1420, 'y': 1624}
SOLAPE {'a': 3410, 'b': 3446, 'solape_m2': 324, 'pct': 100, 'areas': [1763, 324], 'plantas': [3, 3], 'estilos': [2, 1], 'x': 1990, 'y': 1404}
SOLAPE {'a': 3400, 'b': 13199, 'solape_m2': 309, 'pct': 82, 'areas': [375, 680], 'plantas': [2, 2], 'estilos': [0, 0], 'x': -30, 'y': -216}
SOLAPE {'a': 4292, 'b': 5271, 'solape_m2': 293, 'pct': 99, 'areas': [295, 1497], 'plantas': [2, 2], 'estilos': [0, 0], 'x': -60, 'y': -292}
SOLAPE {'a': 3410, 'b': 3447, 'solape_m2': 272, 'pct': 100, 'areas': [1763, 271], 'plantas': [3, 3], 'estilos': [2, 1], 'x': 2010, 'y': 1401}
SOLAPE {'a': 3276, 'b': 15730, 'solape_m2': 242, 'pct': 100, 'areas': [241, 1106], 'plantas': [2, 3], 'estilos': [1, 1], 'x': -925, 'y': 425}
SOLAPE {'a': 643, 'b': 4568, 'solape_m2': 224, 'pct': 97, 'areas': [231, 238], 'plantas': [2, 2], 'estilos': [1, 1], 'x': -1960, 'y': 1371}
SOLAPE {'a': 5041, 'b': 11567, 'solape_m2': 222, 'pct': 100, 'areas': [222, 2084], 'plantas': [2, 1], 'estilos': [1, 1], 'x': -3297, 'y': -332}
SOLAPE {'a': 640, 'b': 4567, 'solape_m2': 210, 'pct': 100, 'areas': [214, 210], 'plantas': [2, 2], 'estilos': [1, 1], 'x': -1956, 'y': 1228}
SOLAPE {'a': 3410, 'b': 3443, 'solape_m2': 203, 'pct': 99, 'areas': [1763, 204], 'plantas': [3, 3], 'estilos': [2, 1], 'x': 1919, 'y': 1405}
SOLAPE {'a': 3104, 'b': 16147, 'solape_m2': 190, 'pct': 95, 'areas': [201, 814], 'plantas': [3, 2], 'estilos': [0, 0], 'x': -525, 'y': -368}
SOLAPE {'a': 1080, 'b': 4742, 'solape_m2': 187, 'pct': 98, 'areas': [191, 208], 'plantas': [1, 1], 'estilos': [1, 1], 'x': -1953, 'y': -43}
SOLAPE {'a': 1560, 'b': 9954, 'solape_m2': 178, 'pct': 62, 'areas': [547, 287], 'plantas': [1, 1], 'estilos': [1, 1], 'x': 340, 'y': 1917}
SOLAPE {'a': 1122, 'b': 8958, 'solape_m2': 170, 'pct': 89, 'areas': [190, 1161], 'plantas': [3, 2], 'estilos': [1, 1], 'x': -1653, 'y': 259}
SOLAPE {'a': 3410, 'b': 3442, 'solape_m2': 167, 'pct': 49, 'areas': [1763, 343], 'plantas': [3, 3], 'estilos': [2, 1], 'x': 1904, 'y': 1395}
SOLAPE {'a': 637, 'b': 4565, 'solape_m2': 165, 'pct': 98, 'areas': [169, 169], 'plantas': [2, 2], 'estilos': [1, 1], 'x': -1934, 'y': 1334}
SOLAPE {'a': 624, 'b': 4548, 'solape_m2': 165, 'pct': 99, 'areas': [176, 166], 'plantas': [2, 3], 'estilos': [1, 1], 'x': -1861, 'y': 1222}
SOLAPE {'a': 2155, 'b': 2185, 'solape_m2': 155, 'pct': 99, 'areas': [157, 733], 'plantas': [1, 2], 'estilos': [1, 1], 'x': 451, 'y': 2074}
SOLAPE {'a': 3003, 'b': 13341, 'solape_m2': 154, 'pct': 96, 'areas': [161, 3493], 'plantas': [3, 2], 'estilos': [3, 1], 'x': -831, 'y': -355}
SOLAPE {'a': 911, 'b': 11701, 'solape_m2': 152, 'pct': 67, 'areas': [722, 228], 'plantas': [3, 3], 'estilos': [1, 1], 'x': -1356, 'y': -236}
SOLAPE {'a': 5054, 'b': 11542, 'solape_m2': 146, 'pct': 73, 'areas': [200, 797], 'plantas': [2, 1], 'estilos': [1, 1], 'x': -3855, 'y': -370}
SOLAPE {'a': 2061, 'b': 4876, 'solape_m2': 144, 'pct': 98, 'areas': [151, 146], 'plantas': [1, 3], 'estilos': [1, 1], 'x': -1873, 'y': -869}
SOLAPE {'a': 3401, 'b': 13188, 'solape_m2': 144, 'pct': 74, 'areas': [194, 401], 'plantas': [1, 3], 'estilos': [0, 0], 'x': -140, 'y': -233}
SOLAPE {'a': 4949, 'b': 8911, 'solape_m2': 98, 'pct': 95, 'areas': [104, 917], 'plantas': [2, 1], 'estilos': [1, 1], 'x': -3423, 'y': -355}
SOLAPE {'a': 2773, 'b': 10880, 'solape_m2': 87, 'pct': 63, 'areas': [216, 137], 'plantas': [2, 1], 'estilos': [1, 1], 'x': 2055, 'y': 1689}
SOLAPE {'a': 670, 'b': 9477, 'solape_m2': 83, 'pct': 67, 'areas': [870, 125], 'plantas': [1, 2], 'estilos': [1, 1], 'x': -310, 'y': 1125}
SOLAPE {'a': 4476, 'b': 11527, 'solape_m2': 83, 'pct': 50, 'areas': [238, 165], 'plantas': [1, 1], 'estilos': [1, 1], 'x': -4194, 'y': -338}
SOLAPE {'a': 2572, 'b': 14803, 'solape_m2': 78, 'pct': 36, 'areas': [1038, 217], 'plantas': [4, 2], 'estilos': [2, 1], 'x': 1520, 'y': 1514}
SOLAPE {'a': 4583, 'b': 6431, 'solape_m2': 77, 'pct': 62, 'areas': [125, 399], 'plantas': [2, 1], 'estilos': [1, 1], 'x': -2738, 'y': 1243}
```
