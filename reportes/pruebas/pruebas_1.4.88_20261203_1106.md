# Pruebas 1.4.88 — 2026-12-03 11:06 — 2/2 OK

Listas: s89e4. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 431 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/foto_sitios.py -598 -181 20 -598 -181 200` | **OK** | 397 s |
| 2 | `herramientas/sonda_calles_mandan.py` | **OK** | 0 s |

## Detalle

### 1. herramientas/foto_sitios.py -598 -181 20 -598 -181 200 — OK

```
FOTOS SITIOS OK 1092
```

### 2. herramientas/sonda_calles_mandan.py — OK

```
TOTAL {"invasiones": 44, "sinRecortar": 0, "quitados": 2, "estrechadas": 1113, "rendijas": 3157, "arrugas": 3913}
MEDIANERAS {"walls":35796,"buildings":12094}
CALLES MANDAN {"recortados":1656,"adelantados":13290,"sin_cambiar":6,"ejemplos":[[348,2088,2711,372],[-3538,-191,89,31],[-484,1797,37,12],[-518,1798,38,7],[-518,1798,73,24],[2160,4005,717,126]]}
ENDEREZADOS 3349 · SOPORTALES {"D":5.1,"edges":32}
ZONA Afueras                            {"invasiones": 18, "estrechadas": 290, "rendijas": 568, "arrugas": 989}
ZONA San Miguel de Chimisay             {"quitados": 2, "estrechadas": 58, "rendijas": 463, "arrugas": 110}
ZONA Casco Histórico                    {"estrechadas": 46, "rendijas": 268, "arrugas": 141}
ZONA Obispado                           {"invasiones": 1, "estrechadas": 20, "rendijas": 297, "arrugas": 102}
ZONA Finca España                       {"estrechadas": 35, "rendijas": 246, "arrugas": 87}
ZONA El Coromoto                        {"invasiones": 5, "estrechadas": 58, "rendijas": 155, "arrugas": 123}
ZONA Bocatuerta                         {"invasiones": 1, "estrechadas": 74, "rendijas": 57, "arrugas": 186}
ZONA San Benito                         {"invasiones": 1, "estrechadas": 25, "rendijas": 181, "arrugas": 107}
ZONA El Pilar                           {"invasiones": 1, "estrechadas": 51, "rendijas": 38, "arrugas": 223}
ZONA San Honorato                       {"invasiones": 3, "estrechadas": 22, "rendijas": 87, "arrugas": 183}
ZONA Barrio Nuevo                       {"invasiones": 1, "estrechadas": 22, "rendijas": 181, "arrugas": 81}
ZONA Cercado Mesa                       {"invasiones": 3, "estrechadas": 24, "rendijas": 18, "arrugas": 191}
ZONA Las Torres                         {"invasiones": 1, "estrechadas": 40, "rendijas": 110, "arrugas": 81}
ZONA Las Chumberas                      {"invasiones": 1, "estrechadas": 30, "rendijas": 14, "arrugas": 147}
ZONA La Verdellada                      {"estrechadas": 31, "rendijas": 56, "arrugas": 105}
ZONA San Roque                          {"estrechadas": 16, "rendijas": 27, "arrugas": 131}
ZONA Gracia                             {"estrechadas": 22, "rendijas": 66, "arrugas": 83}
ZONA Barrio Nuevo de Ofra               {"invasiones": 1, "estrechadas": 14, "rendijas": 24, "arrugas": 130}
ZONA Las Gavias                         {"invasiones": 1, "estrechadas": 31, "rendijas": 76, "arrugas": 61}
ZONA Los Majuelos                       {"estrechadas": 43, "rendijas": 34, "arrugas": 89}
ZONA La Hornera                         {"estrechadas": 17, "rendijas": 12, "arrugas": 127}
ZONA Guajara                            {"invasiones": 2, "estrechadas": 28, "rendijas": 12, "arrugas": 94}
ZONA Las Mantecas                       {"invasiones": 1, "estrechadas": 28, "rendijas": 31, "arrugas": 61}
ZONA Villa Hilaria                      {"invasiones": 1, "estrechadas": 10, "rendijas": 56, "arrugas": 52}
ZONA MacKay                             {"estrechadas": 24, "rendijas": 14, "arrugas": 81}
ZONA San Bartolomé de Geneto            {"invasiones": 1, "estrechadas": 28, "rendijas": 15, "arrugas": 72}
ZONA La Manzanilla                      {"estrechadas": 22, "rendijas": 25, "arrugas": 45}
ZONA La Higuerita                       {"invasiones": 1, "estrechadas": 4, "rendijas": 26, "arrugas": 31}
SONDA CALLES MANDAN OK
```

Fotos/archivos nuevos en `tests/shots/`: sitio_-598_-181.jpg, sonda_calles_mandan.json, sonda_calles_mandan.txt
