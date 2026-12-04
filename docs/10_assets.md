# 10. Assets provisionales y cómo sustituirlos

Todo el arte y el sonido actuales son **provisionales**. Sirven para tener el juego completo y jugable mientras
un **proyecto aparte de creación de assets** produce los definitivos (modelos, texturas, sonido, música, voces).
Este documento es el inventario de **qué se usa, dónde se carga y qué contrato debe cumplir** el reemplazo, para
que el cambio no obligue a tocar la lógica del juego.

## Principios para el proyecto de assets

- **La lógica no depende del arte.** Colisiones, alturas, rutas, misiones y física leen datos del mapa y medidas
  (ancho/largo de coches, altura de plantas…), no la malla. Un modelo nuevo debe respetar esas medidas.
- **Formatos de entrega.** El HTML local incrusta los datos del juego. Las versiones por carpetas agrupan
  los assets en los JS de `datos/` que genera `build.py`. La radio va en archivos MP3 junto a las salidas.
- **Mantener los nombres de los puntos de anclaje** (huesos del esqueleto, nombres de piezas de los coches) o
  adaptar el convertidor (`tools/`) para que la salida tenga el mismo formato.

## Inventario

| Asset | Estado actual | Dónde se carga | Contrato para sustituirlo |
|---|---|---|---|
| **Personajes** | Quaternius Universal Base Characters como base y 14 tallas de Blender en juego | `tools/chars2json.py` → `data/chars.json` → `DATA.HUM` → `06a_humans.js` (`makeHuman`) | Esqueleto con los mismos nombres de hueso (`root, pelvis, spine_01..03, neck_01, Head, clavicle_*, upperarm_*, lowerarm_*, hand_*, dedos *_01..03_*, thigh_*, calf_*, foot_*, ball_*`), ~1,8 m de alto, mirando a +Z. Pelo, barba y accesorios como piezas que se anclan a `Head`/`spine_03`. |
| **Animaciones** | Quaternius Universal Animation Library | `data/chars.json` (`anims`) → `HUM.clips` | Mismos nombres de clip o tabla de equivalencias en `animHumanSkinned` (andar, correr, saltar, en el aire, aterrizar, sentado, puñetazo, golpeado, muerte, interactuar). |
| **Coches** | Kenney Car Kit (estilo juguete) | `tools/kenney2json.py` → `data/kenney_cars.json` → `DATA.KV` → `06b_vmodels.js` | Por modelo: carrocería pintable separada del cristal y del resto, 4 ruedas como piezas propias (`wheel-*`) centradas en su eje, medidas reales (L, W, H del catálogo `VMODELS_RAW`). Luces, matrícula y rotulación se colocan solas sobre la carrocería. |
| **Fachadas** | Atlas procedural de 16 estilos en canvas | `02_textures.js` (`TEX.facade`, `TEX.facadeMask`, `FSTY`) | Atlas 8×2 celdas por estilo (planta baja y planta tipo) + máscara (R = parte teñible, G = cristal que se ilumina). Medidas de vano/planta en `FSTY`. |
| **Enlucido** | Poly Haven 1k (3 tipos) reducidos a 512 | `assets/textures/plaster_*.jpg` → `DATA.PLASTER` | `plaster_det.jpg`: 3 detalles en gris en R/G/B centrados en 0,5; `plaster_n1/n2.jpg`: normales empaquetadas (XY de cada tipo). |
| **Suelos** | Procedurales: asfalto, adoquín, aceras, tierra, tejados | `02_textures.js` | Texturas repetibles; la escala la fija `ribbon(..., tileLen)`. |
| **Terreno** | Mezcla procedural por usos del suelo | `04_world.js` (`buildTerrain`, máscara `SPLAT`) | Se puede sustituir por texturas por capa (césped, tierra, roca, pavimento) manteniendo la máscara. |
| **Edificios singulares** | Modelados en código (Catedral, La Concepción, Anchieta, Intercambiador…) | `05c_churches.js`, `05f_anchieta.js`, `05k_landmarks.js` | Modelo con la planta OSM como huella; mismas coordenadas. |
| **Mobiliario y plazas** | Geometría simple en código (bancos, farolas, fuentes, parques infantiles, patos) | `05e_street.js`, `05n_plazas.js`, `05_scenery.js` | Un modelo por tipo instanciable (`InstancedMesh`); la colocación ya está resuelta. |
| **Árboles** | Siete tipos de Blender con tres niveles de detalle | `data/vegetacion.json` → `DATA.VEG` → `05_scenery.js` | Mantener las dimensiones del tronco, los tres niveles y el atlas de follaje. `?arbolesviejos=1` selecciona los modelos anteriores para comparar. |
| **Pelea 2D** | Atlas de El Chopa, rival y luchadora, con máscaras de color | `data/pelea2d/` → `DATA.PELEA2D` → `09d_fight2d.js` | Mantener los índices de pose, los pivotes y la alineación de color, máscara y luz. |
| **Interfaz** | HTML/CSS, fuentes Google | `template.html` | Libre; los IDs de los elementos los usa el código. |
| **Logotipo / icono** | SVG provisional (atardecer, Teide y «J») | `assets/logo/`, incrustado en `template.html` | PNG 64 y 180 px. |
| **Efectos de sonido** | Sintetizados | `10_audio.js` | Sustituir el cuerpo de cada método (`footstep`, `shot`, `crash`…) por la reproducción de un `AudioBuffer`; los puntos de llamada no cambian. |
| **Pasos** | Muestras sintetizadas al iniciar (5 suelos × andar/correr × 6 variantes) | `10c_steps.js` (`bank`) | Sustituir el contenido de `bank[suelo][ritmo]` por grabaciones (varias por suelo, mono, ~0,25 s, el impacto al principio del archivo). La sincronía y la reverberación siguen igual. |
| **Radio y voces** | Canciones en MP3 y voz del sistema | `data/radio.json`, `assets/radio/`, `10b_music.js` | Conservar la lista de pistas por emisora y copiar los MP3 a `radio/` al compilar. |

## Exportar el vestuario de Blender

Los cuatro archivos de patrones `.blend` están en `Blender/ropa` de la carpeta del juego. Cada uno conserva las
piezas editables. El exportador reconstruye las complexiones aprobadas sobre la topología de `data/chars.json`,
ajusta las prendas por talla y conserva los índices y pesos de hueso. Ejecutar desde la raíz del repositorio.

```powershell
blender -b --factory-startup --python-exit-code 1 --python tools/blender/exportar_vestuario.py -- data data/chars.json "../Blender/ropa"
```

`data/vestuario.json` contiene 14 deltas fijos de cuerpo y 60 geometrías de ropa y calzado. Los deltas,
las posiciones y los índices se guardan cuantizados. La escala de posición es 1/4000 m. Los pesos se
guardan como cuatro influencias por vértice y suman 255. Las máscaras de triángulos dejan la piel
visible en aberturas y bajos. `build.py` empaqueta los datos bajo `DATA.ROPA`. El juego solo recibe las
siluetas ya exportadas. Los morphs históricos de `chars.json` quedan como entrada del exportador.
