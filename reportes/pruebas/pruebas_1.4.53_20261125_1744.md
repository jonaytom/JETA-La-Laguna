# Pruebas 1.4.53 — 2026-11-25 17:44 — 2/2 OK

Listas: tmp_m. En el PC de Jonay (`scripts\PRUEBAS*.bat`), 333 s en total.

| # | Prueba | Resultado | Tiempo |
|---|---|---|---|
| 1 | `herramientas/sonda_medianas.py` | **OK** | 0 s |
| 2 | `herramientas/foto_camara.py milagrosa,60,280,12,98,331 milagrosa2,98,331,2,140,420` | **OK** | 301 s |

## Detalle

### 1. herramientas/sonda_medianas.py — OK

```
MILAGROSA {"top":-8.12,"gmin":-16.17,"gmax":-8.8,"L":146.74302828858833,"hall":82.74302828858833,"yF":-21.57}
MEDIANA [-1199, -17] [[3,10,92,null],[2,5,603,null]]
MEDIANA [-1413, -77] [[3,3,385,null],[2,11,603,null]]
MEDIANA [-867, 151] [[2,8,87,null],[4,24,129,null],[4,10,115,null]]
```

### 2. herramientas/foto_camara.py milagrosa,60,280,12,98,331 milagrosa2,98,331,2,140,420 — OK

```
foto milagrosa
foto milagrosa2
```

Fotos/archivos nuevos en `tests/shots/`: cam_milagrosa.jpg, cam_milagrosa2.jpg
