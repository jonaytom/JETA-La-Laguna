# Herramientas de prueba (se guardan aquí para no rehacerlas en cada versión)

Se lanzan con el arnés de `tests/run_test.py` (servidor en `localhost:8765` sirviendo `dist/test.html`):
`cd tests && python run_test.py herramientas/<script>.py [argumento]`. Las fotos van a `tests/shots/`.

| Script | Para qué |
|---|---|
| `foto_npc.py <nombre>` | Cara y cuerpo de un NPC de misión (`alcalde`, `blanco`, `boca`, `coco`, `sastron`, `canarion`). |
| `foto_mapa.py [x z]` | Mapa grande a varios zooms (rótulos, colores). |
| `foto_marca.py <índice>` | Juega una misión hasta la flecha roja de persecución y la fotografía. |
| `foto_farmacia.py` | Persecución de la farmacia: robo del coche negro junto al Corola y el mapa con la ruta. |
| `foto_jugador.py` | Jugador de pie, apuntando con puños y con pistola; lista los accesorios pequeños y dónde quedan. |
| `sonda_guia.py x z` | Pone al jugador en x z con un destino marcado: dice si se ve la brújula y su altura; foto. |
| `prueba_claxon.py` | Toca el claxon de cada tipo de vehículo y lo graba en `shots/claxon.webm`. |
| `foto_guia.py` | Flecha guía a pie y en coche con un destino marcado. |
| `foto_hospital.py` | Tres vistas del HUC y la puerta de cada centro de salud. |
| `foto_ayuntamiento.py` | Tres vistas de la fachada del Ayuntamiento. |
| `foto_motos.py` | Motos con piloto (postura). |
| `foto_caras.py` | Caras de las tallas de cuerpo (morphs). |
| `foto_movil.py` | HUD en móvil apaisado (se lanza solo, sin `run_test.py`). |
| `sonda_baloncesto.py [lv] [s]` | Partido automático de baloncesto segundo a segundo: balón, jugadores, marcador; tiros y canastas por equipo. |
| `sonda_conduccion.py [ri …] [p:x,z …]` | Recorre en coche las calles indicadas (índice o las que pasan por un punto) y da la traza, el mayor salto de altura y dónde se para. |
| `sonda_perfil.py x0 z0 x1 z1` | Perfil de la calzada entre dos puntos cada 0,5 m (suelo, tablero, túnel) y los escalones de más de 0,3 m. |
| `sonda_rendimiento.py` | Llamadas de dibujo y triángulos en dos sitios ocultando cada grupo (trozos de ciudad, piezas juntadas, instanciadas, aparcados, sueltas, sombras, gente, coches; «sinLOD» = sin recorte por distancia), censo de mallas y tiempo de cada paso de la carga. Todo en `shots/sonda_rendimiento.txt`. Los ms no valen (sin tarjeta gráfica). |
| `sonda_pintado_gpu.py [--trozos]` | v1.0.0: **con la tarjeta gráfica** (su nombre acaba en `_gpu`: `run_varios.py` abre el navegador con la GPU y calidad «alta»). Tiempo de pintar a 1080p ×1,5 en 5 sitios (mediana de 40 fotogramas), a 480×270, y sin cada grupo (sueltas, ciudad, gente, coches, sombras, lejos…). Va en una lista de pruebas, sola. |
| `sonda_dibujadas.py` | v1.0.0: qué mallas se pintan de verdad en un fotograma (trozos, juntadas, instanciadas, aparcados y sueltas por tipo, transparencia, huesos y distancia). |
| `sonda_sueltas.py` · `sonda_grupos.py` · `sonda_grupos2.py` | v1.0.0: censo de las piezas sin juntar, por qué no se juntaron (`LOD.stats.no`) y huella de los grupos que más llamadas cuestan. |
| `sonda_recorte_motivos.py [n]` | v1.0.0: lee el `mapa.json` de la última auditoría y dice qué regla de `roadClip()` dejó cada edificio en la calzada. |
| `sonda_edificios_dudosos.py [n]` | v1.0.0: edificios de 50 m² o más que el recorte habría quitado: lista y fotos desde arriba (`dudoso_NN.jpg`). |
| `sonda_tamanos.py` | v1.0.0: altura de la gente, medidas de los coches, anchos de calle por tipo, calles estrechadas y edificios quitados. |
| `foto_calles_estrechadas.py [n]` | v1.0.0: fotos de los cruces de las calles más estrechadas al hueco entre edificios (`estrechada_NN.jpg`). |
| `sonda_trinidad.py` | Av. de La Trinidad: fotos desde arriba y a la altura de los ojos (sitios de las capturas de Jonay), aparcamientos y edificios que pisan la avenida. |
| `foto_desde_arriba.py vistas.json` | Fotos desde arriba: `[[tx,tz,cx,cz,h],…]`. |
| `foto_puntos.py puntos.json` | Fotos a la altura de los ojos: `[[x,z,yaw,ri],…]`. |
| `sonda_alturas.py puntos.json` | Alturas de suelo y tableros: `[[x,z],…]`. |
| `conduce_calles.py calles.json` | Conduce por calles y traza la altura del coche. |

Pruebas completas (en `tests/`): `prueba_misiones.py [desde] [hasta]` juega solas las misiones de la historia;
`prueba_persecuciones.py` comprueba que los perseguidos se ven y no dan saltos; `prueba_misiones_guardado.py` guarda a mitad, reintenta tras fallar y carga partidas antiguas.
`tools/publicar_preparar.py VERSION archivos…` prepara la copia a `E:\` (sesión en la nube).
- `sonda_zonas.py [desde] [hasta]`: dónde se recoge cada misión de la historia, por dónde pasa y a cuántos metros queda del inicio y de la anterior (v0.70, «misiones por zonas»).
- `comparar_catastro.py` (v1.0.4): edificios del Catastro que el mapa no tiene, zonas con más huecos y foto del casco con huecos en rojo y muros/vallas en azul → `reportes/catastro/` (lista `scripts/pruebas/catastro.txt`; antes, órdenes `catastro` y `barreras` del trabajador).
| `sonda_origen.py x y [radio] [altura]` | v1.1.8: **qué código dibuja algo**: en una lista suya (`run_varios.py` carga con `window.__ORIGEN`), lista las piezas a menos de «radio» m que empiezan a más de «altura» m sobre el suelo, con la función que las añadió, su color y su geometría (`shots/origen_x_y.txt`). |
| `sonda_rayos.py x y rumbo [altura]` | v1.1.8: **qué es lo que se ve** desde x y mirando a «rumbo» (0 = +Y, 90 = +X): rayos por la pantalla; de lo que tocan por encima de «altura» m y fuera de los edificios dice material, función que lo añadió, punto y distancia (`shots/rayos_x_y_rumbo.txt` y `.jpg`). En la lista `origen` (carga con `?revisor=1`). |
| `sonda_alturas.py x y [radio]` | v1.1.9: de cada vía de coches cerca: puente, elevada (y su tramo), hundida o a nivel, y su perfil cada 4 m (altura de calzada, terreno, lo que sube). Para enlaces donde una calzada queda por debajo de la que se le junta. |
| `sonda_solapes.py [n]` | v1.1.9: calzadas casi paralelas que se pisan sin ser un cruce (con los anchos del juego): por sitios de 60 m, cuánto se pisan y entre qué tipos de vía (`shots/sonda_solapes.txt`). |
| `foto_vista.py nombre x y alto mx my` | v1.2.0: foto desde x y a «alto» m sobre el suelo mirando al punto mx my (`shots/vista_<nombre>.jpg`), para comparar antes y después. |
| `foto_texturas.py [n] [marcas]` | v1.4.1: antes y después del grano de Poly Haven puesto por posición (`plasterWorld`/`stoneWorld`): n paredes de cada marca (cal, enlucido, iglesia, canteria, piedra), con `__dbg.TEXW` a 0 y a 1 (`shots/tex_<marca>_<n>_antes.jpg` / `_despues.jpg`). |
| `foto_troceen.py` | v1.4.3: el Troceen C33 (modelo propio de Blender) en el juego: cuántos aparcados, fotos de uno aparcado de cerca, por detrás y de lejos (dice si se ve la versión completa o la ligera) y de cuatro coches nuevos en colores (`shots/troceen_<n>.jpg`). |
| `foto_propios.py` | v1.4.4: los coches propios de Blender en el juego: cada modelo en cuatro colores en la plataforma del aeropuerto (`shots/propios_conjunto.jpg`, `_lado.jpg`) y de cerca (`shots/propios_<modelo>.jpg`); triángulos de cada uno y cuántos hay aparcados. |
| `sonda_maleante_gpu.py` | v1.2.4: **tirones con los maleantes**, con la tarjeta gráfica: ms por fotograma (lógica + pintado) al aparecer, huir y escaparse, y lo que cuesta empezar la pelea 2D (pintados 3D, lectura de píxeles, lienzos y geometrías subidas a la GPU) (`shots/sonda_maleante.txt`). |

## v1.4.44: rendimiento y WebGPU (con el Chrome del PC y su GPU; se lanzan con `python tests/herramientas/<nombre>.py`)

- `sonda_webgpu.py` — FPS de WebGL y WebGPU en casco, Menceyes y TF-5, sin vsync ni tope. `--solo webgl|webgpu`, `--pr 0.5` (resolución fija), `--js "código"` (apagar algo tras cargar), `--variantes` (lo que cuesta cada cosa: sombras, fachadas, terreno…), `--extra "&sinbatch=1"` (opciones en la dirección).
- `foto_webgpu.py` — las mismas vistas con los dos motores, en parejas (`shots/gpu_<vista>.jpg`).
- `foto_sombras.py` — sombras de antes y de ahora en la misma carga y con semilla fija; con `"&sinbatch=1"` como argumento, sin BatchedMesh (`shots/sombra_<vista>.jpg`).
- `foto_gente_lejos.py` — una persona con el cuerpo completo, ligero y muy ligero (`shots/gente_lejos.jpg`).
- `sonda_aparcados.py` — prueba ~400 coches aparcados: se ofrecen, se sube y acelera (lista `aparcados`).
- `sonda_inicio_mision.py [título o número]` (v1.4.48): pide una misión de la historia con `_setIdx` y dice qué misión queda activa, sus marcas, si hay un diálogo abierto (y su texto) y si `inAnyBuilding` coincide con recorrer todos los edificios.
- `sonda_calles_en.py x z [radio]` (v1.4.49): las calles que pasan cerca de un punto, con su ancho de ahora, `wMax`, `wMin`, `swMin` y su distancia.
- `sonda_dep_raise.py` (v1.4.49): las calles hundidas o elevadas (DEP/RAISE) y cuántas conservan el ancho viejo.
- `sonda_contador_fps.py` (v1.4.50): activa el contador de FPS de las opciones, deja correr el juego y dice qué pone y dónde (`shots/contador_fps.jpg`).
- **`benchmark.py [--n 3] [--webgl] [--q alta] [--extra "&…"] [--etiqueta x]`** (v1.4.61): EL benchmark del juego (`src/12z_bench.js`): recorrido fijo a pie (Calle Obispo Rey Redondo) y en coche (Avenida de los Menceyes), misma semilla, lógica a pasos fijos, Chrome del PC con WebGPU y sin límite de FPS. Da FPS, mediana/p95/p99 del fotograma, % de lentos, CPU y memoria (tras recoger la basura), y lo guarda en `reportes/benchmark/`. Para comparar dos variantes, alternarlas pasada a pasada (`--n 1` varias veces) con el PC libre.
- `sonda_tirones_gpu.py` (v1.4.61): la hora avanza deprisa (17→21:30 y 4→8:30) y luego se sube a un coche; apunta los fotogramas de más de 40 ms y qué cambió (mapa de reflejos, luna, pipelines nuevos y de qué objeto).
- `perfil_cpu_gpu.py <carpeta web>` (v1.4.58): perfil de CPU de Chrome jugando con WebGPU (mejor con three sin minificar). Desde la 1.4.62: `EXTRA="&…"`, `SOLO=pie|coche` y `SALIDA=x` para comparar dos variantes.
- `sonda_ciudad_vista.py ["&extra" …]` (v1.4.62): ms de `render(scene)`, llamadas y triángulos a pie, recién cargado y tras recorrer toda la ciudad con la cámara, alternando variantes (`RONDAS=n`). Sirve para ver el coste «de régimen» (ciudad ya vista) y no solo el de recién cargado.
- `sonda_fps_trafico_gpu.py [coches…]` (v1.4.58): FPS y coste por partes con distinto tráfico (no fija la semilla: para comparar, `benchmark.py`).
- `sonda_llamadas_gpu.py` (v1.4.59): de qué son las llamadas de dibujo de un fotograma (pasada principal y sombra).
- `sonda_consola_gpu.py` (v1.4.60): los avisos de la consola con WebGPU, agrupados, y las mallas con textura sin UV.
- `sonda_memoria_geo.py` (v1.4.61): la geometría en RAM como la cuenta el auditor y la real (cada array una vez), por tipo de objeto.
- `sonda_claves_gpu.py` (v1.4.62): apunta cada pipeline WebGPU que se crea (al cargar, al precompilar y al subir al primer coche) con su clave, material, geometría y cámara; de los del coche dice si su objeto estaba al precompilar y qué cambia (código del sombreador o estado).
- `perfil_primer_coche.py [carpeta web] [fotogramas]` (v1.4.62): perfil de CPU y tiempos de los primeros fotogramas tras subir al primer coche (`MODO=giro`: girar la cámara 180°), con lo que se sube a la tarjeta (buffers, texturas), el tiempo de `render` y los objetos de dibujo nuevos de cada fotograma.
- `traza_giro_gpu.py [fotogramas]` (v1.4.62): traza de Chrome (Tracing) de esos fotogramas (`MODO=coche`, `MODO=nada` de referencia): tareas más largas de cada hilo (página, GPU, trabajadores).
- `sonda_pipelines_modelos.py [extra_url]` (v1.4.63): con WebGPU saca delante del jugador un vehículo de cada modelo de `VMODELS` y dice los pipelines nuevos que estrena cada uno (y de qué material), lo que tarda en montarse y su primer fotograma.
- `sonda_lentos_bench.py [pie|coche|ambos] [n] [extra]` (v1.4.64): pasa el benchmark y lista cada fotograma de más de 25 ms con su CPU, lo que tardó cada parte (`pm` de `13_main.js`: render, r.scene, peds, traffic…) y el cambio de memoria JS (si baja mucho, fue la recogida de basura).
- `sonda_basura_bench.py [pie|coche] [extra]` (v1.4.64): muestreo de reservas de memoria de Chrome durante la ruta del benchmark: qué funciones dejan basura, en MB/s.
- `benchmark.py --web <carpeta>` (v1.4.64): el benchmark sobre otra carpeta web (p. ej. una copia de la versión anterior) para alternar versiones.
- `traza_bench.py [pie|coche] [desde] [hasta] [extra]` (v1.4.65): traza de Chrome de un trozo de la ruta del benchmark: el tiempo de cada fotograma (con su número de la ruta) y, en los más lentos, las tareas de cada hilo (página, GPU) que caen en ellos.
- `sonda_choque_mobiliario.py` (v1.4.75): de todo lo pequeño de la calle (InstancedMesh de menos de 4 m), cuántas piezas tienen la planta fuera de todo choque (`COL`), por pieza (tamaño y color), con ejemplos X Y.
- `sonda_peds_suelo.py [X Y]` (v1.4.75): por todos los caminos de la gente, dónde la altura del terreno y la del suelo que pisa el jugador (`walkGroundY`) difieren más de 0,4 m; con X Y, la rejilla de alrededor.
- `sonda_punto_choque.py X Y` (v1.4.75): círculos de choque, cosas rompibles y piezas pequeñas a menos de 3 m de un punto.
- `sonda_muros_calle.py X Y` (v1.4.76): por qué la regla de los solares (`cascoSolares`, `05y_muros.js`) pone o no muro en cada punto (cada 1,5 m) de los dos lados de la calle más cercana, y los muros que hay cerca.
- `foto_muros_esquina.py [N]` (v1.4.76): fotos de los muros de esquina (la Calle San Antonio y N al azar) en `shots/muro_esquina_<i>.jpg`.
- `foto_logros.py` (v1.4.76): la hoja de chapas de los logros en `shots/logros_chapas.png`.
- `sonda_casa_mapa.py [casa]` (v1.4.77): mapa en texto de una casa cada 0,25 m: dónde se puede estar, adónde se llega andando desde la entrada y los sitios de uso.
