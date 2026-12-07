# Pendientes (notas de feedback)

Lista de comentarios de prueba. **No se hacen al momento**: se anotan aquí y se revisan juntos para agruparlos
y no tocar lo mismo dos veces. Al hacer uno, se tacha y se apunta la versión.

**Clasificada (Jonay, 20-oct)**: cada apunte nuevo entra ya en su categoría (cosas parecidas o del mismo módulo) y con
su velocidad; si no encaja en ninguna, se crea una categoría nueva. Dentro de cada categoría, de lo más rápido a lo más
largo: ⚡ rápido (una tanda corta) · ◐ medio (una versión) · ● largo (varias versiones o por decidir). Lo hecho pasa a
«Hecho» con la versión. Las normas completas para apuntar están en `CLAUDE.md`, en «Cómo se apuntan los pendientes».

## Para Codex (encargos de Blender, para leer el 1-dic)

Reparto (CLAUDE.md): Codex hace en Blender los modelos y animaciones y los documenta; Claude los integra, prueba,
audita y publica. Al terminar cada encargo, dejar dicho qué archivos cambian y cómo se exportan, para integrarlo.

1. ✅ (v1.4.86, integrado: `coches faros - modelos.json`, 44 modelos; `prueba_luces_pasos_1437_gpu.py` pasa) **Faros de 22 coches** (urgente; hace fallar 2 pruebas desde la 1.4.55). Los coches reexportados en la 1.4.55–1.4.56
   no traen marcadas las caras de los cristales de los faros, así que de noche no se encienden. Hay que reexportarlos
   con la marca: lista `lamps` por pieza en `data/coches.json`, o el color 61341 en el cristal. Coches: Troceen C44,
   Totuya Yaiza, Beluga, Raul Cactus, DYC Tonina, Linguini Reventón, Cassi, Seta 128, Chayan, Mocco, Vivita, Clip,
   Torson, Queguay, Ficus, Mepierdo, Padel GTI, Pantera, Compi, Triplon, Olé Corsa y LTG. Comprobación:
   `prueba_luces_pasos_1437_gpu.py` y `prueba_mapa_reventon_1439_gpu.py` deben pasar.
2. **Collar del Chopa** (Jonay, 30-nov: «quita el collar… eso se hará con Blender»). El collar pintado en código ya no
   está. Hacer uno en Blender, pesado al cuello del esqueleto, como una prenda más.
3. ✅ (v1.4.87: `data/pie_tacon.json`, las 7 tallas; el código a mano queda solo si no encaja) **Pie para tacón**. Hoy el código sube a mano los vértices de los pies del cuerpo cuando la persona lleva tacones
   (`humanAtlasHeels`, `06aa_ropa.js`). Que venga de Blender una variante del pie para tacón, o el zapato con el pie
   dentro. Cuando esté, se quita ese código.
4. ✅ (v1.4.88: `data/falda_sentada.json`, las 62 variantes buenas de 90; en las otras sigue `fitMotoSkirt`) **Falda sentada en moto**. Hoy `fitMotoSkirt` (`06aa_ropa.js`, unas 130 líneas) recalcula la falda sobre los
   muslos al montar. Que venga de Blender una falda sentada, que se cambia al montar igual que los tacones por
   deportivas. Cuando esté, se quita ese código.
5. ✅ (v1.4.87: `parkedFar` en `data/motos.json`, las 9 motos, a partir de ~55 m) *(Si da tiempo)* **Modelo lejano de las motos aparcadas**: hoy se pintan enteras a cualquier distancia.
6. ✅ (v1.4.88: `data/gorra_codex.json`, frontal, de lado y del revés; Boca Papa, el Canarión, el creador y la tienda de ropa. Falta el pelo que asoma bajo la gorra: hoy la gorra quita el pelo) **Gorra como prenda** (Jonay, 1-dic: «Boca Papa conserva la gorra cuando no hay gorras aún en el juego como prenda»):
   la gorra de Boca Papa y del Canarión es una pieza vieja hecha en código (media esfera y visera, `makeHuman`,
   `06a_humans.js`). Hacer en Blender una gorra (y si se puede, dos o tres: visera, de lado, del revés) pesada a la
   cabeza como una prenda más del vestuario, con su color por persona. Cuando esté, se quita la del código.
7. **Barba y pelo cano para Boca Papa en los minijuegos 2D** (Jonay: «en el juego 2D debe tener barba, juraría que existe
   el asset, y con pelo cano»): mirar primero si ya existe la barba en los sprites; si no, hacerla.
8. **Cuerpo de niño** (Jonay, 3-nov: «niños por la calle»; plan 1.4.75): el cuerpo base es de adulto y encogerlo no
   queda bien (cabeza grande, piernas cortas). Hacer en Blender un cuerpo de niño (5–9 años, ~1,15–1,40 m) con el mismo
   esqueleto y nombres de huesos que el de adulto, para que valgan las animaciones de andar, y que lo vista el mismo
   vestuario (o una talla de niño). Cuando esté, Claude los pone por la calle de la mano de un adulto (no cruzan solos,
   no se les puede atropellar ni pegar).
9. **Animación de saltar una valla** (Jonay, 3-nov: «¿no tenemos alguna animación que haga pasar por encima de algo?»):
   un salto apoyando la mano («vault», de 0,6 a 1,3 m), con el esqueleto de siempre, para correr contra una valla, un
   pretil o un banco y pasarlo por encima. Con ella, Claude hace la parte del juego (ver la altura de lo que hay delante
   y pasar al otro lado). Puede salir de Mixamo («Jump Over», «Vault») o hacerse a mano.

10. ✅ (v1.4.89, «Falda de calle ajustada»; al correr aún hay cruces, según Codex) **La falda atraviesa los muslos** (Jonay, 3-dic, capturas del creador: mujer delgada y muy gruesa, de pie): la `Falda`
   del vestuario de siempre (`data/vestuario.json`, no la sentada) deja asomar el muslo por delante y por los lados, más
   en las tallas gruesas. Reajustarla por talla (las siete) para que no la cruce el muslo de pie, al andar y al correr,
   y comprobarlo con la animación de andar. Exportar con `tools/blender/exportar_prendas_codex.py` como las de verano.
11. ◐ (Codex ya lo entregó, con UV y `Tartan monocromo.png`; falta llevar las UV y la textura al sombreador de la ropa, en WebGL y en WebGPU, y probarlo con la tarjeta) **Cuadro escocés del kilt horneado** (de la entrega de verano): en el juego el kilt sale de un color. Hornear el
   tartán a una textura monocroma (el tinte la colorea) y exportar el kilt con sus UV, en las siete tallas.
12. **Comprobar en movimiento la ropa de verano** (lo pide la propia entrega): la mano cruza el kilt en reposo en
   algunas tallas; kilt y leggings al andar largo, correr, agacharse y sentado en moto (para darlos a motoristas,
   hace falta su variante sentada, como la de la falda).

<!-- ENTREGA_CODEX_BLENDER -->
### Entrega de Codex · 2-dic

- **[Índice para el programador](../Blender/Encargos%20para%20programador/LEEME.md)** en la carpeta local Blender/Encargos para programador. Ahí están las rutas, notas de exportación, los .blend y los datos de faros, collar, tacones, falda sentada, motos lejanas, gorras, cuerpo infantil y salto de valla.
- El índice identifica los assets 2D existentes de Boca Papa y el resultado del muestreo de falda. En 28 de las 90 poses aún quedan cruces puntuales. Los estados de integración y publicación los actualiza el programador.
- **[Top y camisa](../Blender/ropa/Top%20palabra%20de%20honor%20y%20camisa/LEEME.md)** con las siete tallas, láminas y notas para su revisión.

- **[Ropa de verano y ajuste de gorras](../Blender/Encargos%20para%20programador/Ropa%20de%20verano/LEEME.md)** con el bikini en dos piezas, el kilt, las cadenas y las variantes de pelo para la gorra.

- ✅ (v1.4.88) Integrados el bikini, los leggings, el kilt y las cadenas de oro (creador y tienda de ropa). Pendiente de integrar: el cuadro escocés del kilt (hoy de un color), las variantes de pelo para la gorra, el top palabra de honor y la camisa (a revisar con Jonay), el collar, el cuerpo infantil y el salto de valla.

- **[Pelea callejera 2D](../Blender/Encargos%20para%20programador/Pelea%20callejera%202D/LEEME.md)** (entrega de diseño, 3-dic). Ahí están las rutas y notas de integración, el atlas de especiales a 640 × 360 nativos, el efecto de gofio, los .blend y las animaciones de revisión.

- **[Ampliación de pelea 2D](../Blender/Encargos%20para%20programador/Pelea%20callejera%202D/Combate%202D%20-%20mapa%20de%20sprites.json)**. Incluye los golpes normales de El Chopa, el repertorio del rival y la luchadora, y las máscaras independientes de piel, pelo, ropa y calzado para los atlas normales y especiales.

- **[Revisión de pelea 2D](../Blender/Encargos%20para%20programador/Pelea%20callejera%202D/LEEME.md#revisión-de-patada-lateral-pelo-y-bola-de-gofio)**. Sprites revisados y notas para la velocidad de patada, la selección de pelo y el origen de la Bola de gofio.

- **[Patada frontal de los personajes 3D](../Blender/Encargos%20para%20programador/Patada%203D/LEEME.md)**. Se entrega Kick_Front para el esqueleto adulto, con comprobación en las 14 complexiones y notas para sincronizar la ventana de impacto.
- **[Revisión de patada y vestuario](../Blender/Encargos%20para%20programador/Patada%203D/LEEME.md#ajustes-de-falda-kilt-y-tacones)**. Pierna más alta y extendida, falda y kilt ajustados por talla y prueba del apoyo con tacones.

- **[Falda ceñida en marcha y patada](../Blender/Encargos%20para%20programador/Patada%203D/LEEME.md#falda-ceñida-al-caminar)**. Se mantiene la abertura lateral y el corte ajustado de la falda. El kilt conserva su amplitud.

- **[Falda lisa de calle · propuesta de malla base](../Blender/Encargos%20para%20programador/Patada%203D/LEEME.md#comparativa-de-la-falda-y-nueva-malla-base)**. Comparación con el original y la moto, prueba de pesos en siete animaciones y cruces residuales por revisar antes de sustituir la instalada.

- **Estado de integración revisado el 4-dic.** La 1.4.89 ya lleva los atlas base de pelea 2D y sus máscaras de color. La selección femenina sigue usando un atlas único. La copia de trabajo contiene las variantes de moños y rapado, junto con otros sprites revisados. Falta conectar la selección por peinado, comprobar la caché de tintes y validar el combate antes de publicar esos cambios.

- **[Minipantalón vaquero y pantalón pescador](../Blender/Encargos%20para%20programador/Patada%203D/LEEME.md)**. Diseños aprobados y exportados en siete tallas. En el vaquero queda contacto interior en XXL y contacto de pelvis al caminar en talla estándar. Para ambos, aplicar las máscaras exportadas, registrar prenda y tinte en creador, tiendas y peatones, y comprobar en juego las posturas y las partidas guardadas. Se conserva la falda lisa de calle. La propuesta de minifalda se descartó.

### Inventario de la ropa de Codex (7-dic, Jonay: «asegúrate de que todo lo de Codex de ropas nuevas y ajustes al caminar está contemplado»)

- **Dentro del juego**: bikini, leggings, kilt y cadenas de oro (1.4.88; reexportados en reposo y con la cintura del kilt y el cordón del top corregidos en la 1.4.89); la falda de calle reajustada (1.4.89); 13 prendas reajustadas por talla del «Barrido de posturas» (los 19 «ajustes contrastados», menos los tacones por talla); deportivas con puntera continua, tacones con puntera fina y la suela negra (1.4.89); la gorra en tres formas, con el pelo aplastado debajo (1.4.88–1.4.89); la falda sentada en moto, 62 variantes (1.4.88); el pie para tacón (1.4.87). En la 1.4.95: el **minipantalón vaquero** y el **pantalón pescador o pirata** (aprobados el 4-dic), en el creador, en las tiendas y en la gente de la calle, junto con las prendas de verano.
- **Pendiente de programar (están listos)**: el cuadro escocés del kilt (UV y textura en el sombreador de la ropa, WebGL y WebGPU); las 12 variantes de pelo de la gorra para todos los peinados ya están, faltan las tallas que Codex no cubrió (se usa la más parecida).
- **Necesitan un sistema nuevo en el juego**: los «correctivos de ropa» por fotograma (desplazamientos de vértices horneados según la animación: «Marcha 3D - falda», «Kilt - reposo», «Kilt - patada validada»). Hay que aplicar a la prenda, antes del esqueleto, el desplazamiento del fotograma de la animación que suena. Y la **patada 3D** (`Kick_Front`, «Patada 3D - clip.json»), que el juego aún no tiene como acción.
- **Todavía en propuesta o sin aprobar** (no se integran hasta que Jonay los apruebe): la falda lisa nueva y su máscara de «bajo abierto»; el kilt con la subida de cintura fija y el drapeado final de la patada; el kilt y los leggings sentados en moto (quedan cruces); el top palabra de honor y la camisa de manga larga (a la espera de la revisión de Jonay); las 87 propuestas completas del barrido de posturas.
- **Otros encargos sin integrar**: el collar del Chopa, el cuerpo infantil y el salto de valla.

<!-- /ENTREGA_CODEX_BLENDER -->

## Plan de trabajo autónomo (Jonay, 2-dic: «un plan que tenga todo lo pendiente… lo que requiera mi ayuda lo dejas para mi vuelta»)

Versión a versión, en este orden. Cada una con su rutina (pruebas, auditoría, publicar). Si algo da dudas, se salta y se apunta.

1. **1.4.67**: edificios duplicados, Calle San Antonio por tramos, aparcados al revés, círculo de misión, peatones encerrados, límite de FPS con los Hz, equipos de los minijuegos como la banda, diario (J), menú del navegador.
2. **1.4.68** (hecha: aceras en bundles, motor grabado de las motos). Pasan a la 1.4.69: tirones al empezar el baloncesto; fuga trazada de la gente.
3. **1.4.69**: creador de personajes, fase 1: cuerpo, complexión, pelo, barba, piel, altura, ropa y nombre; guardado en la partida; los diálogos con el nombre y el género (textos a plantillas).
4. **1.4.70**: creador, fase 2: jugadora de baloncesto (base de Guanche Warriors) y de fútbol 2D, futbolistas distintos entre sí, tonos de piel por selección en la consola; banda en femenino con los nombres ya decididos (La Papita, Ana la Rana).
5. **1.4.71**: motor grabado de los coches (utilitario, diésel, V8, camión, guagua) y de los coches de alrededor.
6. **1.4.72**: fútbol 2D: defensas con turbo y entradas, árbitros, rival que regatea, efecto del tiro, carrera con piernas y brazos; estadísticas y jugador del partido.
7. **1.4.73**: recreativas: Guanche Guarriors (golpe en el aire, aura de fuego del lobo), Bencomo (listón de pértiga), Guerra de Naves (pulir), torneo de la GOFIO-8.
8. **1.4.74**: coches que se van rompiendo (humo, menos potencia, fuego); persecuciones (el perseguido por el centro, el tráfico gira suave); trazada de los rivales.
9. **1.4.75** (hecha: mobiliario con choque y que se rompe, gente en el suelo de los pasajes; los niños esperan el cuerpo de Codex). Los muros pasan a la 1.4.76.
10. **1.4.76** (hecha: muros de los solares de esquina, con fotos para Jonay; logros, primera tanda). La vida en casa y el pisito más grande pasan a la 1.4.77.
10b. **1.4.77** (hecha: pisito con habitaciones y usar las cosas de casa).
11. **1.4.78** (hecha: logros que faltaban, farolas que se doblan, guardar logros sin escribir en cada cuenta). Las sombras en cascada siguen el orden acordado: después de los BatchedMesh y de terminar WebGPU (pasos 1 y 2, con medidas en la tarjeta: con Jonay).
12. **1.4.79** (hecha: cambiar de aspecto en peluquerías, tiendas de ropa y gimnasios). **1.4.80** (hecha: patio en Viana, piscina y jacuzzi en el ático). Después: hacer amigos y pareja; física de baches y vuelcos; saltar vallas.

**Procesos del PC** (Jonay, 2-dic: «si ves algo raro de procesos que esté ralentizando la máquina, anótalo»): lo pesado eran las pruebas (`chrome-headless-shell`, ~70 % de CPU y 4,5 GB al dibujar por software, SwiftShader). Hay dos copias del conector de Blender (`blender-mcp.exe` con sus Python, desde las 19:53, sin consumo: una por sesión de Claude); se pueden cerrar si no se usa Blender. Microsoft Defender analiza lo que se genera (el juego compilado, los perfiles de Chrome de las pruebas): si se quiere, Jonay puede excluir `E:\Claude\GTA La Laguna\repo\dist` (es un ajuste de seguridad: lo decide él).

**Para la vuelta de Jonay** (necesitan sus capturas, su visto bueno o decidir algo): puentes, túneles, trincheras y la autopista (todo «Calles, túneles, puentes…» que sea de eso); la nave de Teobaldo Power y el muro de la Calle San Antonio (confirmar en el sitio); repasar los jefes de Guanche Guarriors y si es de día o de noche; la recreativa de acción; los capítulos de la historia tras el prólogo; ampliar el mapa (norte y sur); rehacer «las calles mandan»; las partes del Catastro por zonas; el nombre femenino del Blanco; escuchar las grabaciones del motor; lo de Codex (arriba).

## Pendientes por categoría


### Avisos de auditoría v1.4.93 (APTO CON AVISOS)

- GPU RX 6600. Cuatro pruebas aprobadas. Pintado a 720p 13,3 → 12,3 ms. Sin nuevos avisos críticos o altos en el código por fotograma.
- El auditor midió 0,1 ms más en pelea (0,1 → 0,2), fútbol y naves (0,2 → 0,3) y Guanche (0,3 → 0,4). Sigue el aviso anterior de preparación de lienzos al arrancar el baloncesto.

### Avisos de auditoría v1.4.74–1.4.75 (APTO CON AVISOS)

- 1.4.80: «`12l_casa.js` homeExtra() alloc-geo» (8): las piezas del patio y la piscina; se hacen al cargar (`CASA.build`), no al jugar. ⚡ Si molesta, juntar las cajas de cada casa en una sola geometría. Baloncesto 0,2 → 0,3 ms (la décima).
- 1.4.79: Guanche 0,3 → 0,4 ms (la décima que va y viene); pintar 12,5 → 14,1 ms sin cambios en lo que se pinta (la 1.4.79 solo añade la tienda de aspecto, que no dibuja nada: variación de la medida).
- 1.4.77: «`12l_casa.js` buildHome() alloc-geo»: las piezas nuevas de las casas (alfombra del dormitorio, azulejos); se hacen al cargar (`CASA.build`), no al jugar. Baloncesto y fútbol 0,2 → 0,3 ms (la décima de siempre); pintar 14,6 → 12,7 ms, lógica 1,7 → 1,95 ms.
- 1.4.76: «`12n_logros.js` keep() json/storage»: guarda los logros en el navegador en cada cuenta (peleas, cosas rotas…; pasa pocas veces, nunca en cada fotograma). ⚡ Si molesta, guardar solo al conseguir una chapa y al guardar la partida. Pintar 13,6 → 14,6 ms (los muros nuevos de esquina: +100.000 vértices).
- 1.4.74: Bencomo 0,3 → 0,4 ms (el de siempre). 1.4.75: baloncesto y fútbol 0,2 → 0,3 ms (la décima que va y viene); pintar 14,5 → 13,6 ms, lógica 1,88 → 1,7 ms.

### Avisos de auditoría v1.4.70–1.4.71 (APTO CON AVISOS)

- 1.4.70: Bencomo 0,3 → 0,4 ms (el aviso que va y viene desde la 1.4.29).
- 1.4.71: «`07c_danos.js` make()/tex() alloc-geo»: el humo y el fuego se creaban con el primer coche dañado; ya se crean al cargar. Lógica 1,95 → 2,27 ms (con el PC frenándose por carga; mirar si se repite).

### Avisos de auditoría v1.4.69 (APTO CON AVISOS)

- Baloncesto 0,2 → 0,3 ms (en la 1.4.68 fue el fútbol, igual): una décima que va y viene entre versiones; va con el ⚡ de preparar los sprites de los minijuegos al abrirlos. Lo demás igual (pintar 15,8 → 14,9 ms, arranque 38,8 → 34 s, con el PC frenándose por temperatura). Pruebas 38/40 (las 2 de siempre).

### Avisos de auditoría v1.4.68 (APTO CON AVISOS)

- [ ] ⚡ Fútbol 2D 0,2 → 0,3 ms: probablemente los sprites nuevos (calvos y barba de la 1.4.67) hechos la primera vez en el partido: prepararlos al abrirlo, como los del baloncesto.
- [ ] ⚡ `05w_optimiza.js` baja de nota A → B (crece con los bundles de detalle y de suelo): partir `buildDetailBundles` y lo nuevo en funciones más cortas.
- Lógica 1,94 → 2,29 ms y arranque 36,5 → 38,8 s con el PC frenándose por carga (ver 1.4.67). Pruebas: `prueba_creador.py` es de la 1.4.69 (aún sin el creador); las 2 de siempre.

### Avisos de auditoría v1.4.67 (APTO)

- (2-dic, benchmark del suelo en bundles) **El PC se frena a los pocos minutos de carga**: la misma versión dio 83 FPS en la primera pasada y 68 en las siguientes. Suena a temperatura (la CPU o la tarjeta bajando de frecuencia): mirar con Jonay las temperaturas (Adrenalin) y la ventilación.
- APTO, pero comparada con una tanda suya contaminada (pruebas a la vez). Frente a la 1.4.66 sale más lenta (pintar 9,1 → 15,6 ms, lógica 1,55 → 1,94 ms, arranque 29,9 → 36,5 s), y el benchmark alterno con la 1.4.66 dice que no es el juego: las dos igual a pie (72,5 y 70,6 FPS) y la 1.4.67 mejor en coche (63,7 → 68 FPS, lentos 12,4 → 3,3 %). **Es el PC**: la 1.4.66 daba 88 FPS a pie por la mañana y ahora 73. Coincide con el reinicio tras el fallo del controlador de AMD (19:03): mirar con Jonay los ajustes de Adrenalin y el plan de energía de Windows.

### Avisos de auditoría v1.4.66 (APTO CON AVISOS)

- Pintar 10,9 → 9,1 ms (−17 %): los bundles de detalle. Fuga trazada 24 → 25 (la misma, `spawnPed`), baloncesto lo de siempre. Pruebas 18/20 (las 2 de siempre); huellas del mundo y de los sprites idénticas.
- Arranque 28,9 → 29,9 s: montar los 1.277 bundles de detalle (`buildDetailBundles`). Si molesta, mirar si se pueden montar a la vez que los demás o en trozos.

### Avisos de auditoría v1.4.65 (APTO CON AVISOS)

- Fuga trazada 15 → 24 geometrías, todas de `spawnPed` (gente nueva): va con el ⚡ de la fuga trazada (v1.4.62). Con el three.js parcheado el mundo con semilla de la auditoría es otro (los uuid ya no gastan el azar), así que la gente que sale en el paseo cambia.
- Bencomo 0,3 → 0,4 ms: el mismo aviso que va y viene desde la 1.4.29 (ya apuntado en «Confirmar los tiempos de Bencomo»). Baloncesto, lo de siempre.
- Sin cambios en lo demás: pintar 10,9 ms, lógica 1,52 ms, geometría en RAM 101,4 → 100,2 MB. Pruebas 24/26 (las 2 de siempre). Huellas del mundo y de los sprites idénticas a la base nueva.

### Avisos de auditoría v1.4.64 (APTO CON AVISOS)

- Sin avisos nuevos: solo baloncesto (lienzos los primeros 3 s, ya apuntado) y las 2 pruebas de siempre (`luces_pasos`, que espera a Codex, y `mapa_reventon`).
- Geometría en RAM 118 → 101,4 MB: es el auditor, que ya cuenta cada array una vez (la ropa compartida de la gente); el juego no cambia. Lógica 1,64 → 1,53 ms. Pintar 10 → 10,9 ms sin aviso (ruido; el benchmark alterno da 0,5 ms menos de CPU).
- Huellas del mundo y de los sprites idénticas a la 1.4.63 tras cambiar `Math.hypot` por `hyp`.

### Avisos de auditoría v1.4.63 (APTO CON AVISOS)

- Memoria JS 653 → 709 MB (+9 %): es la geometría de todos los modelos de vehículos, montados ahora al cargar (`warmAllModels`); la misma que el juego guarda en cuanto sale cada modelo. Esperado.
- `13_main.js` bajó de B a C por un punto: `warmAllModels` se movió a `05w_optimiza.js` antes de publicar.
- Naves 0,1 → 0,2 ms y baloncesto preparando lienzos los primeros 3 s: no se tocaron (ruido y aviso ya apuntado).
- Mejora: fuga trazada 21 → 15 geometrías. Pruebas: fallan las 2 de siempre (`luces_pasos`: faros de 22 coches, espera a Codex; `mapa_reventon`: `barrierScan` y `reventon`, este último ya fallaba en la 1.4.61 y la 1.4.62).

### Avisos de auditoría v1.4.62 (APTO CON AVISOS)

- Ya no sale «se preparan 2 shaders por el camino»: era la precompilación de la ciudad cortada a la mitad.
- [ ] ⚡ **Fuga trazada 16 → 21 geometrías** tras pasear (`spawnPed` ×19, `Car` de `manageTraffic` ×2): revisar que la gente y los coches que vuelven a la reserva no se queden con geometría nueva.
- Baloncesto sigue preparando lienzos los primeros 3 s (ya apuntado). Pintar 9,8 → 10,2 ms y arranque +0,4 s: dentro del ruido.
- Pruebas que siguen fallando como desde la 1.4.57: `prueba_luces_pasos_1437_gpu.py` (faros de 22 coches, espera el paquete de Codex) y `prueba_mapa_reventon_1439_gpu.py` (`barrierScan`; se verá en el repaso de túneles y puentes).

### Avisos de auditoría v1.4.61 (APTO CON AVISOS)

- «Recorrido: se preparan 2 shaders por el camino (depth, physical)»: era la precompilación de la ciudad cortada a la mitad (v1.4.62, dos `compileAsync` a la vez); comprobar en la auditoría de la 1.4.62.
- Baloncesto: el auditor cuenta la preparación que se hace al abrir el partido (ya apuntado en la 1.4.60).
- Análisis estático: `12z_bench.js` arma el JSON del resultado una vez al final de la ruta; `updateEnvironmentLive` crea el suelo del reflejo una sola vez. No es por fotograma.
- Mejoras: geometría en RAM 179,6 → 117,4 MB (−35 %), pintar 11,7 → 9,8 ms. Benchmark WebGPU (`reportes/benchmark/1.4.61_webgpu.json`): 68 FPS a pie y en coche, memoria ~1,0 GB a pie y 0,9 GB en coche (antes ~2,3–2,5 GB).

### Avisos de auditoría v1.4.60 (APTO CON AVISOS)

- Pintar a 720p 9,7 → 14,1–14,5 ms: es ruido de medición. La 1.4.59 y la 1.4.60, medidas alternándolas en WebGL (`sonda_webgpu.py --solo webgl --q media`), van igual (58–66 y 60–65 FPS). Repetir la auditoría con el PC libre.
- «Baloncesto prepara dibujos en los primeros 3 s»: ahora se preparan en `start()` (`sonda_lienzos_basket.py`: 0 lienzos en los 180 primeros fotogramas), pero el auditor mide desde la llamada que abre el partido y lo cuenta. Para quitarlo del todo habría que preparar las hojas antes de abrir (por ejemplo, las del equipo del jugador al cargar).
- Bencomo 0,3 → 0,4 ms y naves 0,2 → 0,3 ms: dentro del ruido de siempre (±0,1 ms).

### Avisos de auditoría v1.4.58 (APTO CON AVISOS)

- Geometría en RAM 156,8 → 175,3 MB (+12 %), por el 50 % más de tráfico (más modelos de coche y moto cargados a la vez). Va con el punto de los pesos de piel en 8 bits.
- El baloncesto sigue preparando dibujos al empezar (ya apuntado).

### Avisos de auditoría v1.4.57 (APTO CON AVISOS, tras unir cuerpo y ropa)

- Geometría en RAM 149,3 → 156,8 MB (+5 %), por el atlas de cuerpo y ropa de cada talla. Se podría bajar guardando los pesos de piel en 8 bits (unorm8) en vez de float.
- Baloncesto prepara dibujos los 3 primeros segundos de juego (tirones al empezar): prepararlos al abrir el minijuego.
- Análisis estático: crea objetos al vestir a una persona (`garmentColors`, `garmentGeometry`, `makeHumanSkinnedPart2`). Ocurre solo al crear a la persona, que luego va al pool; se puede cachear igualmente.

### Avisos de auditoría v1.4.55

- [ ] ◐ **Memoria del juego**. Comparada con la v1.4.53, la auditoría mide 558,8 → 598,6 MB de memoria JS y 111 → 126,2 MB de geometría en RAM.
- [ ] ◐ **Tirones al empezar el baloncesto**. Preparar los dibujos del minijuego al abrirlo para evitar crear lienzos y leer píxeles durante los primeros tres segundos de juego.


Revisado con el historial de cambios y las pruebas hasta la v1.4.44 (23-nov: añadidos a «Hecho» la v1.4.39 y la v1.4.40, que se hicieron fuera de Claude, y la v1.4.41). Los avisos de mapa con un punto concreto siguen abiertos si necesitan comprobarse en partida.

### Avisos nuevos de Jonay (11-nov, sin clasificar del todo)

- [ ] ◐ **Pasarela del tranvía en la Av. de La Trinidad** (Jonay, 11-nov, 4 capturas, X −299, Y 653 a X −312, Y 697): la trinchera del tranvía debería estar vallada (así es peligrosa); la farola atraviesa la pasarela (X −298, Y 633); al final de la subida hay un muro que se puede atravesar: ahí debe haber una entrada libre (X −312, Y 697); el pilar del puente debería estar más a la derecha, fuera de la carretera (X −680, Y 324).
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») Es lo mismo que el aviso del 25-nov de la Trinidad (el coche cayó a la trinchera en X −301, Y 668): vallar la trinchera del tranvía en toda su longitud. La farola que atraviesa la pasarela (X −298, Y 633) puede quedar resuelta por la regla nueva de la 1.4.50 (nada alto bajo un tablero): comprobarlo.
- [ ] ◐ **Choque con algo invisible en el paso inferior de San Honorato** (Jonay, 11-nov, captura en X −928, Y 59): yendo en coche por la bajada al túnel, el coche se para contra algo que no se ve.
- [ ] ◐ **Barras en el suelo que cortan la calle en la glorieta de la Vía de Ronda** (Jonay, 11-nov, captura en X 688, Y 1309, Av. de los Menceyes): los muros y pretiles de la boca de la trinchera asoman sobre la calzada y el coche choca con ellos (ver «Tramos abiertos de trinchera con una calle por encima» y la entrada de la Verdellada).
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») Ver «Paso inferior de la Vía de Ronda bajo la glorieta de los Menceyes»: misma regla que los muros de trinchera de la autopista del 25-nov.
- [ ] ◐ **Barandillas y paradas del tranvía que aparecen al acercarse** (Jonay, 11-nov, captura en C. Pedro Zerolo, X 7, Y 631: «van dibujándose según vas avanzando y se ven cortadas; queda un efecto raro»): la distancia a la que se dibujan es corta; que se vean enteras desde más lejos o que aparezcan sin cortes.

- [ ] ◐ **Pasarela del tranvía: la subida va por el otro lado** (Jonay, 11-nov, captura en X −259, Y 547: «la subida a la pasarela es por el lado contrario… pasa justo encima de lo que ahora es una acera»): la rampa de subida a la pasarela está del lado equivocado; en la realidad sube por donde hoy hay una acera.
- [ ] ◐ **Trinchera del tranvía en la Glorieta del Brasil: el jugador camina por encima** (Jonay, 11-nov, captura en X −281, Y 719, Campus Central ULL: «por aquí te deberías de caer»): el tranvía va en una trinchera con muros, pero el jugador anda a la altura de la calle sobre ella, como si hubiera suelo invisible. Debería caer a la trinchera (o no poder entrar).
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») Misma trinchera que el aviso del 25-nov (el coche se cae en X −301, Y 668): a pie hay suelo invisible y en coche se cae. La regla: la trinchera vallada en sus bordes y sin suelo invisible encima.

### Coches propios (Blender)

Los coches nuevos se modelan con la biblioteca de Blender y se prueban con Jonay antes de integrar los paquetes de `Blender/coche/para_programador/`.

- [ ] ◐ **Huecos por los que se ve a través de otros coches** (v1.4.47, `tests/herramientas/sonda_huecos_coches.py`, que encontró el del Linguini): con rayos desde atrás y desde delante salen huecos en raul-cactus (27 puntos por detrás, 8 por delante), oalgo (20 por delante), mphs (19 por detrás), mpyou (18 por delante), clever (12 por delante), pantera y polpantera (11/10), h4 (11 por detrás, a 0,25 m: bajos), bombero (42 en una raya a 1,01 m), clip (6), los letreros de los taxis (5–9) y yaizacross (6, techo). Los de 1 punto suelen ser bordes. Mirarlos en Blender o con fotos de cerca y tapar los que se vean (cara del revés o sin cara detrás).
- [x] ● v1.4.55 **Revisar el resto del catálogo civil en tandas de tres** (Jonay, 21-nov). De los 50 modelos civiles del recuento original, 12 se integraron en v1.4.38 y el Linguini Reventón híbrido aprobado en v1.4.39. MP YOU y Clever OneTwo ya estaban aprobados e integrados. Totuya O Algo conserva su carrocería actual. El Niza Nano rehecho entró en la v1.4.41. Revisión cerrada con 51 de 51 entradas aprobadas, incluida la edición Gold. Se integró también el DYC Tonina como modelo nuevo. Los vehículos de servicio y las motos se cuentan aparte.
  - Tanda 6 integrada en 1.4.54: JTM H4, Guanchazen D.I 55 y Antonias Tipo E.
  - Tanda 7 integrada en 1.4.54: Yoos Reniego, Damian Sendero y Guanchazen T-Rex. Los seis modelos de ambas tandas incluyen soportes delantero y trasero de matrícula en las mallas cercana y lejana.
  - Tanda 8: Ole Corsario, Ole Mocco y Guanchazen Padel GTI integrados en la 1.4.55. En el Mocco, la última revisión recupera un voladizo delantero corto al adelantar el eje delantero y suaviza la caída del capó.
  - Tanda 9: Junway Torson, Niza Queguay y Pancho Chayan bitono integrados en la 1.4.55.
  - Tanda 10: Raul Clip, Seta Pantera y Troceen C44 integrados en la 1.4.55. Los paquetes incluyen ambos soportes de matrícula y conservan las dimensiones nominales de neumático en las mallas cercana y lejana.
  - Tanda 11: Guanchazen Cassi, Troceen Beluga y Antonias LTG Scupe integrados en la 1.4.55. Las dos mallas conservan las cotas de las ruedas y los dos soportes de matrícula.
  - Tanda 12: Antonias Vivita, Raul Pimbo y Totuya Yaiza integrados en la 1.4.55. Los modelos cercanos y lejanos incluyen ambos soportes de matrícula y conservan las cotas de las ruedas.
    - El Yaiza queda aprobado con la propuesta de 3,870 m y ruedas 215/45 R17. El Pimbo se integró a los 3,714 m de la propuesta aprobada para conservar su morro corto.
  - Tanda 13: Raul Koala con barras de techo, Piyo Compi y Yoos Vengator bitono integrados en la 1.4.55. Los modelos incluyen ambos soportes de matrícula, dos niveles de detalle y las cotas de referencia en sus fichas.
  - DYC Tonina integrado en la 1.4.55 como nuevo compacto eléctrico, con sus dos mallas y soportes de matrícula.
  - Linguini Reventón actualizado en 1.4.54. Gold Edition aprobado. Jonay dio el visto bueno al ajuste de ambos Linguini. Los dos paquetes integrados en la 1.4.55 llevan neumáticos de 245 mm delante y 335 mm detrás, en ambas mallas, y retrovisores con carcasa pintada, pie oscuro y cristal.
  - Tanda 14 integrada en la 1.4.55: Seta 128, Farm Traficc, Fita Triplon y Niza Navarra. Se estrecharon las cabinas de las furgonetas, se rehízo la luneta del Triplon y se ajustaron las ópticas, las aletas y los neumáticos (255/55 R19) de la Navarra. La Navarra lleva caja abierta con fondo y cuatro paredes conservados en ambas mallas.
  - Tanda 15: Raul Cactus, MP HS y Raul Mepierdo aprobados. Farm Ficus y Totuya Hilos aprobados con los pasos de rueda menos salientes y una transición más suave hacia las aletas. La vía aumentó 40 mm en el Ficus y 48 mm en el Hilos. Los cinco llevan retrovisores con cristal y llantas una pulgada mayores, con el mismo diámetro exterior de rueda en ambas mallas. El Hilos conserva la cubierta acristalada de la caja.
  - Repaso de retrovisores de las fuentes de Blender. Los modelos revisados tienen ambos retrovisores; varios los traen como parte de la malla de carrocería. Las correcciones de acabado y cristal quedan exportadas en las carpetas de las tandas 6, 7, 10, 12 y 14.
- [ ] ◐ **Revisar el contacto de las ruedas con el suelo al integrar los coches.** La prueba del Helado, el Carlota y el Style3 confirma que los dos ejes quedan a la misma altura en las mallas cercanas y lejanas. El juego eleva el vehículo 17 cm respecto al terreno base. En asfalto plano, la calzada se dibuja 13–15 cm por encima del terreno y quedan unos 2–4 cm de separación. Revisar por superficie y con el coche aparcado y en marcha.
  - Jonay (23-nov, v1.4.45, «parece que el coche vuele… no se pegan las ruedas al suelo»), capturas `docs/referencias/jonay_1445/coche_flota_X1441_Y2731.webp` (240 km/h, Autopista del Norte) y `coche_flota_parado_X1545_Y2833.webp` (parado, 0 km/h): el Linguini Gold Edition queda separado del asfalto, también parado. Medir en ese punto la altura de la calzada dibujada (tablero de la autopista, `DECKS`) frente a la que usa el coche (`heightAt` + 0,17) y el radio de la rueda del modelo.
  - Jonay (23-nov, jugando la 1.4.46, X 2262, Y 3616, Autopista del Norte junto a un enlace: «además antes flotaba, ahora se hunde un poquito»): parado, las ruedas del Gold quedan algo metidas en el asfalto. Unas veces flota y otras se hunde según la vía: la diferencia es la altura de la calzada dibujada respecto al terreno (tablero, enlaces, ensanches) frente a la altura a la que se apoya el coche. Medir en los dos sitios y apoyar el coche en la calzada dibujada, no en el terreno + 17 cm.

### Recreativas, consola GOFIO-8 y torneo






- [ ] ◐ **Guanche Guarriors: el aura de fuego del lobo como poder del jefe lobo** (Jonay, 27-oct): en el GIF original,
  al aullar sale en el suelo una franja de llamitas rojas que quité al recortarlo (`tools/sprites_ext/wolf2.py`, «red
  bars»). Idea de Jonay: que sea el poder del jefe lobo (BT, fase de Los Gigantes), p. ej. aúlla y quema alrededor.
- [ ] ◐ **Guanche Guarriors: ¿de día o de noche?** (27-oct): los fondos nuevos son de día; el campamento sigue oscureciendo. Preguntado dos veces, sin respuesta; si Jonay quiere noche, se añade un tinte por fase.
- [ ] ● **Guanche Guarriors: repasar los jefes con Jonay antes de seguir** (Jonay, 27-oct): lista de jefes por fase para
  revisarlos uno a uno (aspecto, poderes, ayudantes) antes de meter los fondos nuevos y lo demás.
- [~] ● v0.98.0 (las dos fases nuevas, Gollux, gorgonas, ratas, lobo y Guayota = Demon Overlord, en el juego; licencias: todos gratuitos de itch.io, Jonay 27-oct; falta usar los Mythic Monsters) **Guanche Guarriors: más fases, enemigos y jefes con los packs nuevos** (Jonay, 27-oct; página «Guanche
  Guarriors: personajes nuevos»): carpetas nuevas en `assets_externos`.
  - Guayota, jefe final, basado en **Demon Overlord 2D Pixel Art** (el del hacha pasa a jefe intermedio).
  - Una fase con las **gorgonas** (craftpix), sin la parte de arriba como La Mirladora (hecho en la propuesta).
  - Otra fase con **Gollux** de jefe. La **rata** para cuevas. **Free Mythic Monsters**: retratos quietos de frente,
    solo valen como jefes que flotan/aparecen.
  - **Perros → el lobo del GIF** que pasó Jonay (sacado fotograma a fotograma: parado, correr, morder, morir, aullar;
    `tools/sprites_ext/wolf.py`). Falta confirmar de qué pack es y su licencia, y pulir el fondo entre las patas.
  - Licencias por mirar: Gollux, RAt, Free Mythic Monsters.
- [~] ◐ v1.4.24 **Guerra de Naves, para pulir**: créditos separados de BEAM y módulo. Quedan una cuarta fase, jefes más grandes, más enemigos y sprites más trabajados.
- [ ] ● **Completar el torneo de la GOFIO-8**. Comprobar los récords de puntuación, las victorias en Pachanga 3×3 y Play Furbito, el registro de iniciales desde consola y deportes, y decidir el premio.
- [ ] ● **Recreativa de acción con disparos**. Decidir si se retoma la propuesta de un juego de acción lateral para las jugueterías.

### Fútbol y baloncesto 2D

- [x] v1.4.60 **Piernas desplazadas al saltar en el baloncesto** (Jonay, 30-nov, capturas en pausa del tapón): la fila de saltos del pack traía la parte de abajo 3 px a la izquierda; corregido al montar la hoja y las animaciones.

- [~] ◐ v1.4.72 (fútbol: tiros, robos, pases de gol y jugador del partido; falta el baloncesto) **Estadísticas al acabar el partido y jugador del partido** (Jonay, 3-nov): basket: tiros intentados y anotados,
  triples, robos, tapones, rebotes y el MVP; fútbol: robos, tiros, goles, pases de gol (el último pase de un compañero 2–3 s
  antes del gol) y el mejor jugador. Pantalla al final, por equipos y por jugador, con los nombres y dorsales de arriba.

- [ ] ● **Baloncesto con el kit de personajes de GandalfHardcore** (Jonay, 27-oct, pregunta): diseñar camisetas de
  tirantes por capas y hacer nosotros los combos de mates con las mismas piezas.

### Gráficos de los minijuegos

- [ ] ◐ **Fútbol: la carrera apenas mueve piernas y brazos, sobre todo de lado** (Jonay, 3-nov: «los futbolistas,
  especialmente de lado, parece que apenas muevan los pies y los brazos»): ampliar el balanceo de piernas y brazos en la
  carrera de perfil (zancada más larga, rodilla que sube, brazos que van y vienen), más fotogramas o más amplitud, y que se
  note más al ir con turbo. Mirar también la carrera de frente y de espaldas. `09g_futbol2d.js` (dibujo F2).


- [~] ● v0.90.0 (basket: el A++ semicabezón 120 en el juego; fútbol F2 en v0.88) **Repasar el pixel art de los jugadores de todos los minijuegos** (Jonay, 26-oct): no le gustan los personajes
  de ninguno. Se empieza por el basket.
  - Ejemplos que le gustan: póster «Pixel Slam Dunk»; un mate de los Suns; uno de los Raptors; uno de los Lakers
    botando; el «airwalk» de Utah; la cancha callejera estilo anime.
  - Hay 4 propuestas para elegir en `docs/propuestas/sprites_basket.html` (Artifact «Jugadores de basket: 4 estilos»):
    A clásico 16 bits, B pixel moderno, C anime callejero, D póster 8 bits.
  - 26-oct: elige el **A**, pero con más definición («los que te pasé se ven mejores»). Hechas en la misma página:
    A+ (64 px con detalle), A++ (100 px), A+++ (128 px) y **cabezón tipo Day of the Tentacle** (96 y 128 px,
    cara píxel a píxel: ojos, cejas, nariz, sonrisa, colorete, barba). Referencia del cabezón: el de los Celtics con
    barba. Jonay: «las caras deberían ser más nítidas».
  - Arreglado en la propuesta: al correr, el brazo pasaba por debajo del número (ahora el número solo se pinta
    donde se ve la camiseta).
  - 26-oct: elige el **A++** (100 px), pero con las caras más definidas, y si hace falta «un poco más cabezones, no
    tanto como Maniac Mansion». Hechas en la propuesta: «A++ cara» (cabeza 0,076, cara píxel a píxel: perfil con
    nariz, ojo con párpado y pupila, ceja, pómulo, labios, oreja, patillas, barba) y «A++ semicabezón» (cabeza 0,10,
    cuerpo al 85 %), a 100 y a 120 px.
  - 26-oct: **elegido el «A++ semicabezón 120»** («el mejor que has hecho»; el del 23 se ve bien). Arreglado en la
    propuesta: hombros (los brazos cuelgan del hombro ancho de la V, con el deltoides encima), el pelo del afro ya no
    parece un casco ni tapa los ojos (nacimiento del pelo por encima de las cejas, que baja por detrás de la oreja),
    el rubio con pelo corto en vez de pinchos, las patillas solo en los que llevan barba.
  - Hecho en v0.90: pasado al basket (Pachanga y canchas). Falta, con la misma técnica, fútbol, pelea y máquinas. Después, con la misma técnica (esqueleto + piezas +
    sombreado por píxel), el fútbol, la pelea 2D y las máquinas.

### Logros

  - Jonay (3-nov, Pachanga 3×3, captura España–EE. UU.: «son todos iguales… solo cambia el color de pelo»): todos los
    jugadores salen con el mismo cuerpo y la misma cara; que cada uno sea distinto: altura y complexión (base, alero,
    pívot), color de piel, cara, peinado (rapado, trenzas, moño, afro…), barba, cinta o muñequeras, y número en la
    camiseta.
  - Decidido (Jonay, 3-nov): que salgan todos los peinados que hay (al menos un jugador con cada uno), y luego variar el
    color del pelo y algo el tamaño (altura y complexión); barba en uno o dos jugadores; mantener los colores de piel como
    hasta ahora. Cinta y muñequeras: sacar antes una hoja para verlas. Lo que no quiere: que sean clones.
- [~] ● v1.4.76 (14 chapas en pixel art, secretas, con aviso grande y vitrina con L, guardadas en la partida y en el navegador: peleas 1/10/50, sin un rasguño, maleantes 1/10 y de nivel 3, coche reventado, fuego apagado, 5 estrellas, escapar con 3, 5 palomitas, primer mate en combo y romper 20 cosas con el coche; `12n_logros.js`. v1.4.78: y los de carreras (1 y 5), 50 latas, 10 triples, Torneo Lagunero y Copa Laguna: 20 en total. Falta revisar la lista y los dibujos con Jonay, y el «Rey de la Vía de Ronda» cuando haya más carreras) **LOGROS COLECCIONABLES** (Jonay, 20-oct). Las misiones y lo que vas haciendo desbloquean logros, cada uno con su
  **icono molón** (diseñarlos: pixel art de chapa / medalla, uno por logro).
  - **Son secretos**: no se ve qué hay que hacer; cuando lo cumples, el juego te lo dice (aviso grande con el icono).
  - Se ven en una **sección especial que se abre con una tecla**: la vitrina de chapas, con las conseguidas en color
    y las que faltan como «?».
  - Por niveles según vas llegando más lejos (bronce / plata / oro del mismo logro).
  - **Propuesta de lista** (para revisarla juntos):
    - **Peleas**:
      - «Cinturón de Gofio»: la primera pelea ganada (el primero que sale, como dice Jonay).
      - «Puño de Millo»: 10 peleas ganadas.
      - «El Pelón de Aguere»: 50 peleas ganadas.
      - «Ni un rasguño»: ganar una pelea sin que te den.
    - **Maleantes**:
      - «Placa de Juguete»: el primer maleante entregado.
      - «Cazarrecompensas»: 10 maleantes entregados.
      - «Terror del Cristo»: un maleante de nivel 3.
    - **Conducción**:
      - «Carné de Chófer»: la primera carrera del Canarión ganada.
      - «Guagüero Mayor»: 5 carreras ganadas.
      - «Rey de la Vía de Ronda»: todas las carreras ganadas.
      - «Chapa y Pintura»: siniestro total de un coche.
    - **Armas**:
      - «Bolita de Oro»: 50 latas en el campo de tiro de El Blanco.
      - «Manguera Loca»: apagar un fuego con el rifle de agua.
    - **Policía**:
      - «Más buscado que el Teide»: 5 estrellas.
      - «Escapista»: perder a la policía con 3 estrellas o más.
    - **Deportes**:
      - «Mate de Gofio»: el primer mate de combo.
      - «Triplista»: 10 triples.
      - «Campeón Lagunero»: el Torneo Lagunero.
      - «Copa Laguna»: la copa de fútbol.
      - «Palomitero»: 5 palomitas del portero.
    - **Recreativas**: una chapa por juego con su título.
      - «Venganza de Acentejo»: pasarse Bencomo.
      - «As de Aguere»: pasarse Guerra de Naves.
      - «Magec Libre»: pasarse Guanche Guarriors.
      - «Superfriki Jugón»: todos los cartuchos.
      - «Campeón del Torneo»: el torneo de videojuegos.
    - **Historia**:
      - «Defensor de La Laguna».
      - «Firma de la Banda».
      - «Coche Patrulla».
      - Una por cada final de hilo: El Obispo, El Secreta, el Canarión…
    - **Ciudad**:
      - «Propietario»: tu primera casa.
      - «Rico de Aguere»: el ático del Adelantado.
      - «Barraquito Adicto»: 20 barraquitos.
      - «Turista»: visitar la Catedral, la Concepción y el Aeropuerto.
      - «Noctámbulo»: estar en la calle a las 4 de la mañana.
      - «Gofio en vena»: comer 30 veces.

### Controles, menús y movimiento del jugador
- [x] v1.4.90 **Creador de personaje: el personaje en medio de la calle, más lejos y andando** (Jonay, 3-dic: «al iniciar pon al personaje más en medio de la calle y con algo de zoom out para la creación… y si camina y se mueve, mejor, para verlo mientras eliges»).
- [x] v1.4.90 (era WebGPU: el suelo en bundles, pintados después de lo transparente) **La brújula de los pies no se ve en el adoquín de la Plaza de la Concepción** (Jonay, 3-dic, X −541, Y −366: «el hud de los pies vuelve a fallar en esta textura, en carretera va bien… revísalo en todo el mapa»): con la prueba por software (`sonda_aro_pies.py`, `foto_aro_pies.py`) el aro sí sale ahí, 21 cm por encima del adoquín dibujado. Falta verlo con la tarjeta (cuando Jonay no juegue) y saber si en su partida había un objetivo a más de 6 m (con «Súbete a un coche» puede no haberlo).

- [ ] ⚡ **Círculos de misión más pequeños** (Jonay, 2-dic: «creo que son muy grandes en general, ¿no? Una vez garanticemos que se vean, los reducimos de radio»): el radio dibujado es también el de llegada (de 2,2 a 10 m); dibujar uno más pequeño a pie (≈1,5 m) y dejar el de llegada como está, cuando Jonay confirme que ya se ven (1.4.81).
- [~] ◐ v1.4.85 (el círculo dibujado no pasa de las paredes de alrededor, mín. 1,2 m; la llegada sigue con su radio; falta verlo) **Zona roja de una misión que se ve rara** (Jonay, 2-dic, X −780, Y −272, «Ve a la nave del polígono donde esconden los bancos», captura de noche): una franja roja translúcida a lo largo de la calle, cortada. Mirar qué la pinta (zona de la misión o de la persecución, `12f_story2.js`) y que vaya sobre el suelo pintado, como los círculos.
- [x] v1.4.81 (el suelo que se pisa es el adoquín pintado, `paintedGround`; el círculo, a la altura más alta del suelo bajo su borde; falta que Jonay lo confirme) **La brújula y el círculo de misión no se ven** (Jonay, 2-dic, 1.4.80, X −488, Y −327 y Calle Núñez de la Peña X −260, Y −238: «se ha perdido el hud de dirección a las misiones… tampoco veo círculo de misión»): en las calles adoquinadas el suelo está pintado ~10 cm por encima del terreno (`carSurfAt`) y el jugador y la brújula se ponen a la altura del terreno: el aro (jugador + 4 cm) queda bajo el adoquín. En la Trinidad, sin adoquín pintado, sí se ve (`sonda_suelo_aros.py`). Regla: el suelo que se pisa es el pintado (jugador, gente, círculos).
- [x] v1.4.47 (la vuelta automática a WebGL dura solo la sesión del navegador; un fallo de validación de WebGPU también la activa) **Motor gráfico: la vuelta automática a WebGL se queda para siempre** (Jonay, 23-nov: «¿por defecto está WebGPU? me salió WebGL, ¿debe ser por una partida guardada?»): no es la partida: el motor se guarda aparte (`localStorage` 'jeta_motor') cuando lo eliges en Opciones o cuando la tarjeta gráfica se pierde dos veces en la misma sesión (`13_main.js:1336`, vuelve a WebGL). Esa vuelta automática debería guardarse distinta de la elección a mano (p. ej. 'webgl_auto') y volver a probar WebGPU en la versión siguiente, y avisar en pantalla de por qué va con WebGL.
- [ ] ● **Saltar vallas y obstáculos de media altura** (Jonay, 3-nov: «¿no tenemos alguna animación que haga pasar por
  encima de algo? que valga para saltar una valla»): al correr contra algo de ~0,6–1,3 m (vallas, pretiles, bancos), pasar
  por encima con una animación de salto apoyando la mano. No hay ninguna en el esqueleto actual: sacarla de Mixamo
  («Jump Over», «Vault»; ver «Recursos externos») o hacerla a mano, y detectar la altura del obstáculo delante.

### Misiones, historia y economía
- [ ] ◐ **La columna de luz de los círculos de misión, cortada por los edificios con WebGPU** (3-dic, `foto_aro_webgpu.py`): los edificios van en bundles, que se pintan después de lo transparente, y tapan la parte de la columna que queda delante de ellos. No vale hacer que escriba profundidad (dejaría un hueco negro detrás). Buscar cómo pintar lo transparente después de los bundles.
- [x] v1.4.90 **La misión del Canarión pregunta en bucle** (Jonay, 3-dic: «cuando te dan la misión del Canarión y la aceptas diciendo que vas a pagar, usando su misión te vuelve a preguntar… entra en bucle hasta que contestas alejado… entiendo, es porque sigue activa hasta que pagues, pero es raro el comportamiento»): tras aceptar, no volver a preguntar mientras la deuda siga pendiente (un aviso corto como mucho).
- [x] v1.4.90 **La carrera del Canarión, desde el principio de la avenida** (Jonay, 3-dic: «la misión del Canarión, pon al personaje más al principio, para disfrutar la carrera por la avenida, que si no sale enseguida de ella»): mover la salida hacia el comienzo de la avenida.
- [x] v1.4.90 **Los círculos de misión no pueden meterse dentro de los edificios** (Jonay, 3-dic): regla general: el círculo (y su radio dibujado) siempre en suelo libre, fuera de las plantas de los edificios; sonda por todas las misiones.



- [~] ◐ v0.76.0 (rifle de agua, bolitas en las jugueterías, Tab entre puños/pistola/rifle; hechos los euros y los precios del rifle y las bolitas en la v1.4.22; falta la patada en 3D y repasar con una tabla las recompensas) **Economía y armas** (Jonay, 12-oct), junto con las jugueterías:
      - El dinero va en **euros, no dólares** (HUD «$00000350» → euros; textos «+$1500», multas, precios, docs).
      - **Bolitas baratas**; la **escopeta de agua cara**: hacen falta varias misiones para poder comprarla.
      - **Recompensas proporcionadas** (misiones, peleas, baloncesto, fútbol): que no haya munición infinita tras unas
        pocas misiones ni la escopeta de agua al empezar. Repasar todas las cantidades con una tabla de economía.
      - **Escopeta de agua**: diseñarla bien (modelo y postura al apuntar); se cambia con **Tab** como pistola y puños.
      - **Patada en 3D con el botón derecho** cuando no llevas arma; dar una patada a alguien también lleva a la pelea 2D.
      - **Escopeta / metralleta de agua** (Jonay, 13-oct; no hacer aún, va con las jugueterías y las bolitas): sirve para
        otras misiones, entre ellas apagar fuegos en una iglesia del Obispo. Dispara un **chorro en parábola** que avanza
        unos **10 m** en línea recta y cae; donde cae deja un **charquito unos segundos**: ahí apaga si hay fuego o golpea
        si hay una persona. Si el chorro choca con algo (o alguien) en la trayectoria antes de caer, golpea/apaga ahí.
- [ ] ◐ **Probar las misiones del alcalde en partida**. La tanda se programó en v0.56.0. Queda recoger los fallos de las misiones que se juegan tras la ceremonia, con nombre y punto del recorrido.

- [~] ● v0.72.0 (Casa Salazar entera por fuera; el patio solo se ve desde la puerta, no se entra) **El Obispo y el Obispado** (Jonay, 12-oct; v0.65.0: obispo y portada del Obispado hechos; falta recrear la casa entera y el resto del pack): nuevo personaje, el obispo de Tenerife, con **nombre parodia
      inventado** y aspecto propio. Su sede es la **Casa Salazar** (C. San Agustín; fotos en
      `docs/referencias/casa_salazar/`: fachada de cantería gris oscura, portada con columnas pareadas y frontón con
      escudo, balcones de forja, rejas con crestería, remates con pináculos, patio interior con galería): recrearla bien.
      Pack de **misiones secundarias** que se desbloquea a la vez que las del alcalde; no hacen falta para acabar el juego
      («solo si eres religioso»), pero dan dinero: mejoras en las iglesias que ya hay (Catedral, La Concepción, Santo
      Domingo, El Cristo…), p. ej. apagar un incendio con la escopeta de agua.
- [ ] ◐ **Recorrido de capítulos posteriores al prólogo**. El prólogo ya avanza hacia La Trinidad (v1.4.27). Decidir si las siguientes líneas deben salir del casco y mantener la progresión de una misión a la siguiente.

### Tiendas y edificios del casco
- [ ] ● (v1.4.90: QUITADA, Jonay: «está todo lleno de muros… olvida la maldita regla de los muros… habrá que pensarla de otra manera»; captura C. Adelantado X −763, Y −358, muros a los dos lados de la entrada de una calle; antes, v1.4.89: regla «manzanas cerradas», `manzanasCerradas` en `05y_muros.js`, sondas `sonda_manzana.py` y `foto_sitios.py`; falta que Jonay la recorra; queda un trozo de muro de plaza junto a la esquina de La Concepción; X −583, Y −303 queda abierta porque el mapa marca ahí una plaza; tarda 0,9 s en la carga) **Redefinir la regla de los muros de solar** (Jonay, 3-dic: «no entiendo qué regla hace que aparezca un muro aquí… los muros eran para cerrar espacios entre edificios y trozos de manzana que no tienen edificio sino muros reales… no para ponerlos delante de la iglesia y otros edificios… y la manzana que debía estar cerrada está abierta… explícamela y la redefinimos»; capturas en la C. Hermanos Marrero X −569, Y −333 y X −564, Y −344, delante de la Concepción; manzana abierta en X −583, Y −303; en X −564, Y −239, un callejón: «el muro debería ir a haz de las casas, no por delante, en los casos que es correcto como este»).
  - Cómo funciona hoy (`cascoSolares`, `solarWhy`, `05y_muros.js`): por cada calle con coches y acera del casco o de la ciudad densa, una línea a distancia fija del eje (media calzada + acera + 0,35 m), y cada 1,5 m se pregunta qué hay justo detrás: edificio (hasta 4 m detrás), calzada, pavimento, plaza/parque, otra calle; si no hay nada, es «solar». Un tramo de solar de 3 a 120 m con edificio en los dos extremos (o edificio y esquina, 15–80 m) se cierra con una tapia de 2,5 m sobre esa línea.
  - Fallos: (1) la línea es la del borde de la acera, no la de las fachadas: donde las casas están retranqueadas (la iglesia, el callejón) el muro queda por delante; (2) delante de la iglesia hay un atrio o plaza que el mapa no marca como plaza: lo toma por solar; (3) la manzana abierta: sin edificio en un extremo o con algo «pavimentado» detrás, no se cierra.
  - Propuesta para hablar con Jonay: trabajar por manzanas (el polígono que encierran las calles); el muro va por la línea de las fachadas de las casas vecinas (de esquina a esquina de fachada), solo en los trozos del perímetro sin edificio; nunca delante de un edificio (si hay uno detrás, se para) ni delante de iglesias, plazas o atrios; los callejones entre casas, cerrados a haz de las fachadas.
- [ ] ⚡ **Cuadro de losas suelto en la plaza** (Jonay, 3-dic, X −539, Y −305, captura: «aquí arreglamos que la gente no se bloqueara dentro… ¿qué pinta ese cuadro suelto ahí? ¿Por qué es diferente que el resto?»): un cuadro de ~2×2 m de losa clara en medio del adoquín. Buscar qué lo pinta (¿lo que quedó de un objeto quitado, un hueco de árbol, un trozo de acera?) y con una sonda los demás iguales.


- [ ] ● **Las calles mandan: rehacer cómo se ajustan los edificios a las calles** (Jonay, 23-nov, para la próxima revisión: «está claro que hay reglas mal a la hora de pintar los edificios, por eso se cruzan. A partir de ahora las calles mandan, los edificios se ajustan a las calles y no al revés; creo que todo viene por una idea inicial de ensanchar calles que no resultó… la técnica es que el edificio vaya en paralelo a la acera si hay acera… los trazados de la carretera en sitios como La Trinidad, que son muy rectos, no deberían tener esas arrugas. Además hay huecos entre edificios por los que te puedes colar… los edificios van pegados unos a otros salvo donde haya un hueco claro en el mapa, y si se separan por algo que lo obligue, muy poco, por donde no quepa el personaje»).
  - (Jonay, 3-dic, C. Maya X −598, Y −181, captura: «los edificios deberían seguir el perímetro de la manzana, no tener unos que sobresalgan de golpe e irrumpan en la acera»): un edificio que se mete en la acera de golpe.
  - Origen: las calles del juego son más anchas que las del OSM (`WIDEN`, `01_core.js`) y luego los edificios se recortan con muchas reglas que a veces no cortan (`04b_recorte.js`: «perdería demasiado», «quedaría muy poco», «el corte pasaría del final de la calle»…) y a veces estrechan la calle (`narrowToGap`). Resultado: 58 sitios con muro en el carril (auditoría 1.4.47), calles que se arrugan y rendijas entre casas.
  - Regla nueva: (1) primero la calle, con su ancho y su acera, y trazado limpio (los tramos casi rectos, rectos: sin las eses de la Av. de La Trinidad); (2) cada fachada que da a una calle se pone en paralelo al borde de su acera (o de la calzada si no hay acera), a la distancia justa, aunque eso mueva o recorte el edificio; (3) solo se quita un edificio si queda una caseta; (4) los edificios vecinos se tocan: los huecos que no están en el mapa se cierran, y donde haya que separarlos, menos de lo que cabe el personaje (unos 0,4 m), salvo los pasos y callejones que sí existen.
  - Hacerlo con sondas de todo el mapa antes y después (`sonda_recorte_motivos.py`, la auditoría de mapa, una nueva de rendijas entre edificios) y fotos de los sitios de las capturas (`foto_glitch_mapa.py`). Relacionados: «Avenida de La Trinidad con curvas feas», «Pasillos estrechos entre casas que no existen», «Huecos que no existen: Callejón Montaraz», «Edificio que se mete en la calzada del Camino del Cañaveral».
  - v1.4.48 (24-nov), hecho: sin el ensanche de calles (las normas de Jonay: urbanas de doble sentido 5,8 m y de sentido único 3,2 m; carreteras 7 m, carriles de 3,5 m; ramales y vías de servicio 4 m; los anchos del mapa eran solo los de su tipo), aceras de 1 m (a la mitad solo donde la calzada ya está en su mínimo y no cabe), la calle se ensancha hasta las fachadas si sobra sitio (hasta su ancho de antes), túneles y puentes con su ancho de antes, medianeras pegadas (rendijas de 3.797 a ~1.130), línea de fachada por lado de calle (recortes y adelantos, sin escalones), enderezado de los tramos rectos (Douglas-Peucker 0,5 m), soportales de la Trinidad continuos y de 5,6 m, Trinidad a 6 m por sentido (Jonay: carriles de 3 m; tranvía 6,5 m; 18,5 m sin aceras).
  - Falta: el bloque de la Calle Barcelona (X 7, Y 170, manzana de 7.805 m² con un entrante en X 13–25, Y 176–196) donde antes se veían fachadas azules en un patio: averiguar qué pieza era y por qué ya no sale; la ese de la Trinidad vista desde arriba (no es el zigzag de los puntos: un desplazamiento lateral de ~2 m en algún cruce); la mediana del tranvía a 6,5 m exactos (mover las dos calzadas); las farolas en aceras de 1 m (pegadas a la fachada o al bordillo); revisión con el Catastro de los edificios que faltan; Jonay mide el ancho real de las calles que sigan invadiendo edificios («me pides su ancho real y te lo mido exacto»).
- [x] v1.4.47 (tejado a cuatro aguas que no cabe: más bajo o plano, `hipInnerOk`) **Tejado volando sobre la Calle Juan de Vera** (Jonay, 23-nov, X −101, Y −433, captura `docs/referencias/jonay_1446/tejado_calle_X-101_Y-433.webp`: «¿y ese tejado qué fue?»): un faldón de tejado rojo, plano y triangular, cruza la calle por encima de la cabeza, apoyado en la esquina de un edificio de la derecha. Parece el tejado de un edificio cuya planta se recortó para dejar sitio a la calle (`04b_recorte.js`) sin rehacer el tejado, o una planta del OSM que cruza la calle (pasadizo). Mirar ese edificio y que el tejado siga a la planta recortada.
- [ ] ◐ **Aparcamiento privado de un edificio que sale como plaza abierta** (Jonay, 3-nov, X −118, Y 311, junto a la Av.
  de La Trinidad, captura: «este hueco también está fatal; creo que es un parking privado de un edificio y tiene un muro
  y una entrada para aparcar coches, pero así se ve raro»): una explanada empedrada entre edificios con una maceta en
  medio. Cerrarlo con su muro y una puerta de garaje (o una rampa de entrada), con asfalto o plazas pintadas dentro; mirar
  en el OSM si es `amenity=parking` + `access=private` y hacer lo mismo en todos los parkings privados.

- [ ] ◐ **Pasillos estrechos entre casas que no existen** (Jonay, 3-nov, X 38, Y −1, junto al Ayuntamiento, captura:
  «este hueco está raro… por ahí no te deberías poder colar al otro lado; veo muchos huecos de este estilo entre casas que
  no existen en la realidad»): entre dos edificios pegados queda una rendija de 1–2 m por la que se ve y se pasa a la
  manzana de atrás. Sale de que cada edificio se dibuja 0,75 m metido hacia dentro de su planta (`insetPoly` en
  `buildBuildings`) y de plantas del OSM que no llegan a tocarse. Regla: donde dos edificios vecinos dejan entre ellos un
  hueco de menos de ~3 m que no es una calle ni un camino del mapa, cerrarlo (estirar las fachadas hasta juntarse o poner
  un muro a la altura de la planta baja, con choque). Contarlos con una sonda en todo el mapa y fotos.
- [ ] ◐ **Edificio que se mete en la calzada del Camino del Cañaveral** (Jonay, 3-nov, X 234, Y −773, captura: «este
  edificio sí que invade raro… ¿no está detectado?»): una casa baja blanca con la esquina en zigzag ocupa media calzada. No
  es de los del Catastro nuevos (es del OSM). Mirar si sale en las invasiones de la auditoría (`mapa.md`) y por qué el
  recorte no la quita (la calle puede estar desplazada en el OSM o la casa entrar justo en el límite del recorte).
- [~] ◐ v1.0.4 (tapias encaladas donde no hay casa; el Catastro no tiene edificios dentro: son patios) **Huecos que no existen: Callejón Montaraz** (Jonay, 3-nov, X −896, Y −348 y X −923, Y −322, capturas del juego,
  Street View «2 C. Montaraz» y vista de satélite): en el juego hay una explanada empedrada enorme y se ve la calle de un
  lado a otro; en la realidad la manzana entre Av. de Lucas Vega, C. Montaraz, C. Marqués de Celada y C. Teobaldo Power
  está llena (casas, el Mercadona, Edif. La Carreta) y a la calle da una **tapia alta** continua. Puede haber patios
  dentro, pero desde la calle no se ven. Es justo donde va la primera misión de las bolas (los ladrones de Guacimara).
  Mirar con `sonda_hueco.py` si es el OSM o el recorte, y rellenar con casas y la tapia.
- [~] ● v1.0.4 (~11.900 partes del Catastro añadidas donde el OSM no tenía nada; falta mirarlo con Jonay por zonas y unir las partes de una misma casa) **Repasar los edificios del mapa con mejores fuentes** (Jonay, 3-nov: «hay muchos huecos que no existen en la
  realidad… estoy seguro de que hay imágenes por satélite de todo en GRAFCAN»): el OSM tiene manzanas sin edificios
  dibujados. Fuentes a mirar: el **Catastro** (planta de cada edificio, datos abiertos INSPIRE, con nº de plantas), la
  cartografía y ortofoto de **GRAFCAN / IDECanarias**. Plan: bajar las plantas del Catastro de la zona del mapa, comparar
  con el OSM manzana a manzana y añadir las que faltan (con la altura de sus plantas); fotos de comprobación desde la
  calle. Va antes que las misiones por zonas.
  - v1.0.4 (en marcha): `tools/catastro.py` (orden «catastro» del trabajador) baja los edificios INSPIRE del Catastro de
    La Laguna (planta y plantas de cada parte) a `data/catastro_bu.json`, en coordenadas del juego, para compararlos.
- [~] ● v1.0.4 (los del OSM, ~83 km, con choque; tapias en las manzanas del inicio; faltan los recintos que el OSM no tiene) **Muros, tapias y vallas que rodean jardines, solares y recintos como la Universidad** (Jonay, 3-nov: «además de
  los edificios hay que repasar muros y vallas/cercas que rodean jardines y zonas como la universidad»): el mapa no trae
  ninguno (la descarga del OSM no pedía «barrier»), por eso se ven explanadas abiertas donde hay tapias (Callejón
  Montaraz). Bajar los muros, vallas y setos del OSM (`tools/barreras.py`, orden «barreras» → `data/barreras.json`) y
  pintarlos con su altura y material (tapia encalada, muro de piedra, valla metálica, seto) y con colisión; donde el OSM no
  tenga, cerrar los recintos (Universidad, colegios, jardines) con la valla que se vea en las fotos.
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») En la 1.4.50, los solares del casco se cierran con un muro de 2,5 m por la línea de fachada (`cascoSolares`, `05y_muros.js`), salvo donde entra un pasaje; en las afueras, no.
- [ ] ◐ **Plaza de la Concepción / C. Obispo Rey Redondo (entre La Concepción y el Teatro Leal)** (Jonay, 3-nov, X −404,
  Y −290, captura del juego y 4 de Street View): en la realidad hay **jardineras de piedra** bajas con árboles grandes
  (araucarias, pinos, dragos), flores, **bancos** de madera a su alrededor y la fuente en otro sitio; en el juego hay
  manchas verdes de «hierba rara» en el empedrado y dos árboles redondos. Quitar las manchas, poner las jardineras, bancos
  y árboles como en las fotos y mover la fuente. Guardar las capturas en `docs/referencias/plaza_concepcion_rey_redondo/`.
- [ ] ◐ **El «edificio amarillo» de esa plaza es una caseta modernista** (Jonay, 3-nov, 3 fotos): no es una casa, es una
  caseta blanca de unos 4–5 m (parece un antiguo transformador eléctrico) con arcos, molduras, pináculos labrados en las
  esquinas y una **torre de celosía metálica** encima; detrás, un **drago** grande. Hacerla así y quitar la torre amarilla
  con ventanas.


- [~] ◐ v0.76.0 (4 jugueterías con icono y compra con E: rifle y bolitas; falta recrear su fachada/escaparate o interior) **Jugueterías** (Jonay, 12-oct): recrear varias (mejor las que ya hay en el mapa); allí se compran **bolitas** para
      la pistola y otras armas: **escopeta de agua** (chorros de agua; se recarga en **fuentes** repartidas por la ciudad;
      necesaria en misiones como el incendio del Obispado). Por ahora no hay más armas.

- [ ] ◐ **Manzana vacía junto al Teatro Leal** (Jonay, 3-nov, X −301, Y −262, con captura: «aquí falta ciudad, es una calle
  estrecha, no hay ese espacio»): no la ha quitado el recorte (`sonda_hueco.py -301 -262 70`: ningún edificio quitado ahí);
  en el OpenStreetMap esa manzana entre C. Núñez de la Peña, C. Obispo Rey Redondo y C. Alcalde Alonso Suárez Melián no
  tiene edificios dibujados, y el juego la pinta como una plaza empedrada. Rellenarla con casas del casco (como
  `trinidadFill` en la Av. de La Trinidad), con referencias de Street View si Jonay las pasa.
- [ ] ◐ **La plaza elevada junto a La Concepción** (3-nov: el OSM tiene ahí la valla de su barandilla, que en la 1.0.6 ya se pinta de barrotes, pero a ras de suelo) (Jonay, 2-nov; 8 capturas en `docs/referencias/concepcion_plaza/`: Plaza del Dr. Olivera n.º 6–10 y C. Hermanos Marrero 8–16): falta el jardín que rodea la iglesia por ese lado, alzado ~1 m sobre la calle.
  - Muro de contención ocre/naranja con remate de piedra, barandilla de hierro encima, pilares de piedra con jarrones en las esquinas y junto a la puerta, escalinata de piedra hasta la puerta lateral, césped con flores, palmeras altas, bancos y un pequeño parque infantil (balancín azul, valla de madera). `src/05o_concepcion.js`.
- [~] ◐ v1.4.53 (plaza, parking, escaleras, barandilla, árboles, bancos, farolas, parterre y una Virgen provisional; falta la Virgen en Blender y que Jonay la recorra) **Plaza de la Milagrosa con su parking subterráneo** (Jonay, 24-nov, cinco capturas de Google Earth y Street View: «justo ahí está la plaza de la Milagrosa, que ahora no está representada, y debajo tiene un parking»): al final de la Calle Barcelona, junto a la rotonda La Laguna Patrimonio Mundial (Av. Leonardo Torriani / Pl. San Cristóbal / C. Santo Domingo), una plaza alargada elevada en medio de la avenida, con jardineras y árboles en fila, barandilla de forja sobre un muro beige y farolas de tres brazos; el parking «La Milagrosa» debajo, con la entrada (rampa que baja entre muros beige con barandilla, junto al cartel azul «P La Milagrosa») en el extremo de la Pl. San Cristóbal y la salida en el otro extremo (Placita Mini San Cristóbal). Hacerla con el sistema de rampas de parking (`buildRamp`, `05m_parking.js`) y la plaza elevada como las de la Trinidad. Referencia: `docs/referencias/milagrosa/` (falta guardar las capturas de la plaza: Jonay las mandó en el chat del 24-nov).
  - Jonay (25-nov): «también quiero hacer la Plaza de la Milagrosa, ya que estás haciendo cosas en los Menceyes con los carriles». Va con el repaso del paso inferior de la Vía de Ronda en la glorieta de los Menceyes.
  - Medidas de Jonay (25-nov): «tiene unos 18 m de ancho y redondea sus finales; esto incluye sus aceras y entradas y salidas del parking. La plaza en sí mide 12 m de ancho y está elevada unos 4 o 5 escalones, dependiendo de la zona (está en una zona con un poco de bajada), de manera que la plaza en sí está plana sobre el terreno, con su parking debajo; la entrada y salida del parking tiene 3,10 de ancho. La plaza mide 150 m de largo… en medio tiene a la Virgen, y también tiene bancos y arbolitos». Fotos en `docs/referencias/milagrosa/` (aérea, Virgen, escaleras, farolas).
  - En el mapa: el área «Plaza de San Cristóbal» (centro X 98, Y 331) entre las dos calzadas de un sentido; la Virgen, punto del OSM en X 92, Y 312; el parking, punto en X 104, Y 354. Borrador del código: `05mm_milagrosa.js` (plataforma con extremos redondeados, muro ocre, barandilla de forja con pilares y remates, escaleras, árboles en jardinera, bancos, farolas de tres brazos, la Virgen y el parking con rampas de 3,1 m).
  - La Virgen en Blender (Jonay, 25-nov: «quizá lo interesante sea hacerlo en Blender, esos detalles»; fotos `virgen_detalle.png` y `virgen_columna.png`): figura blanca con corona y los brazos abiertos hacia abajo, manto largo, sobre una columna de piedra oscura que se estrecha hacia arriba con una placa, basa escalonada y un macizo redondo de seto con bordillo alrededor.
  - Foto a lo largo del eje (`plaza_eje.webp`): suelo de losas grises; delante de la Virgen, un parterre de flores ovalado con bordillo de piedra; la Virgen en un macizo redondo de seto; bancos de madera y hierro pegados al muro, mirando al centro; farolas de forja de tres brazos con farolillos y remate en punta, en los bordes y a pares; pilares de piedra con remate redondo blanco; muro ocre con barandilla oscura; al fondo, un sauce.
- [~] ◐ v1.4.50 (no son edificios perdidos: ni el OSM ni el Catastro tienen nada; son solares con muro (vista de Jonay): en el casco se cierran con muro de 2,5 m; falta verlo en X 4, Y −145 y la C. San Antonio) **Manzanas vacías: faltan edificios (Calle San Antonio y más)** (Jonay, 25-nov, X −610, Y −276, junto a la plaza con la iglesia: «faltan edificios, ¿no? No hay ese trozo sin nada como se ve a la derecha del coche»): un trozo empedrado sin nada. Mirar el Catastro y el OSM ahí.
  - (Jonay, 25-nov, X 4, Y −145, casco: «¿y este hueco?»): otra manzana entera vacía, solo adoquín, rodeada de fachadas.
  - Regla general a buscar: en la 1.4.48 se quitaron 401 manzanas «gruesas» del OSM para cambiarlas por los edificios del Catastro (`tools/osm_gruesos.py`, `addCatastro` en `05y_muros.js`). Si alguna se quitó pero sus edificios del Catastro no entraron (o los quitó después el recorte o el filtro de los que quedan dentro de la manzana), queda el hueco. Comprobarlo con `tools/catastro_vs_juego.py` sobre las plantas finales (cuidado: reescribe `data/catastro_add2.json`, hacer copia antes) y mirar si estos huecos coinciden con manzanas de `data/osm_gruesos.json`.
  - Pista (25-nov): los dos huecos tienen cerca el centro de una manzana gruesa quitada: X 4, Y −145 → manzanas con centro en X −14, Y −117 (a 33 m) y X 23, Y −175 (35 m); X −610, Y −276 → X −570, Y −271 (40 m). Esas manzanas miden 1.500 m² o más, así que muy probablemente los huecos son ellas.
  - (Jonay, 25-nov, X 67, Y −635, con vista aérea y Street View en `docs/referencias/manzana_peras/`: «eso no es la plaza del Cristo, es por detrás, esta zona»): la manzana entre la Av. República Argentina, el Camino de las Peras y la Calle Quintín Benito. Los edificios de alrededor están en el OSM y el Catastro; el hueco es el interior: un aparcamiento privado («aparcamientos propietarios mercado») con árboles, cerrado por un muro viejo de piedra con su entrada en el Camino de las Peras y por un muro blanco con verja en la Av. República Argentina. En la 1.4.50 no se cerró: la regla de los solares solo cerraba tramos de hasta 60 m, y la C. San Antonio quedaba fuera del polígono del casco. En la 1.4.51: zonas de ciudad densa (14 o más edificios en 60 m) además del casco, y tramos de hasta 120 m. Falta: el suelo del interior como aparcamiento con coches y árboles, y una entrada en el muro.
- [ ] ◐ **Rendijas entre edificios del casco** (Jonay, 25-nov, X −405, Y −267 y X −411, Y −269, Plaza de la Concepción: «detrás del muro hay un hueco entre edificios; dijimos que eso no debía pasar»): huecos de un paso entre dos edificios del Catastro; ver «Las calles mandan» (rendijas, ~6.900). En X −594, Y −288: «al final no cerraste con el muro»: el solar del casco sin cerrar (1.4.51: la regla de los solares se amplía a toda la ciudad densa y tramos de 120 m; comprobar).
- [~] ◐ (25-nov: son invernaderos del OSM —estilo 5, `buildGreenhouse`—: preguntar a Jonay si allí hay invernaderos de verdad) **Bloques blancos sin textura junto al pabellón Juan Ríos Tejera** (Jonay, 25-nov, X −1550, Y −612, C. Leopoldo de la Rosa Olivera, Las Gavias: «¿esos bloques blancos qué son?»): bloques bajos blancos lisos. Mirar qué son (¿edificios del Catastro de 1 planta sin fachada, gradas, naves?) y darles su aspecto.
- [~] ◐ v1.4.52 (los recintos deportivos del mapa; faltan los institutos y colegios: no están como áreas en los datos, habría que bajarlos del OSM con `amenity=school`) **Recintos cerrados con muro salvo su entrada** (Jonay, 25-nov: «el Ríos Tejera tiene muros salvo en su entrada; por debajo hay institutos, que es lo mismo: tiene su entrada pero el resto rodeado por muros»): pabellones, institutos, colegios y recintos (áreas del OSM de escuela, deportes…): muro por todo el borde con una entrada donde llega la calle o el camino.
- [~] ● v0.78.0 (9 edificios más de la ficha con fachada y nombre: Alhóndiga, Riquel, Mustelier, Ossuna, Rodríguez de Azero, Cruz Verde, Plateros, Sabandeños, Cristino de Vera; sin situar: Dominicas, Oque Botino, Jesuitas, Casa Linares, Van Den Heede; lista en `docs/referencias/callejero/edificios.md`) v0.72.0 (PDF en `docs/referencias/callejero/`; Bencomo, Juan de Vera, Rodríguez Moure y Ascanio y Nieves pasan a calles con coches; la hoja 2 trae la ficha de 36 edificios para misiones) **Callejero oficial en PDF** (Jonay, 12-oct): https://turismo.aytolalaguna.es/wp-content/uploads/2019/11/Callejero-La-Laguna-c.pdf
      Sirve para definir bien las **zonas peatonales** (las del empedrado; ahora hay calles donde se pasa en coche y el
      juego dice que son peatonales), tiene **información de edificios** para misiones y un dibujo en 3D bastante fiel de
      los edificios del casco. Bajarlo a `docs/referencias/` y usarlo en una tanda de mapa.

### Canchas y campos

- **Hecho en la 1.4.59**: escaleras en las puertas de los campos y canchas rebajados (Jonay: «algunas quedan inaccesibles… hay que tener forma de entrar y salir caminando»). Son 136 escaleras en 138 campos hundidos, y los muros y vallas del mapa se abren alrededor de los campos. La prueba `prueba_campos_accesos.py` entra, sale y sube andando por cada una. Pendiente: en la cancha de X 3431, Y 2110 (costa), el juego reubica al jugador en mitad de la escalera (¿suelo bajo el nivel del mar tomado como agua?).

- [ ] ◐ **Canchas: recrear por fuera el Pabellón Juan Ríos Tejera y el Colegio Máyex** (resto de «repasar accesos y diseño de todas»; los accesos de todas se rehicieron en la v1.4.22): nave blanca, cubierta gris, valla morada (fotos en `docs/referencias/rios_tejera/` y `docs/referencias/colegio_mayex/`).

### Calles, túneles, puentes, enlaces y aeropuerto
- [ ] ◐ **Dos capas de adoquín: unas en diagonal y otras rectas** (Jonay, 3-dic, casco, X −480, Y −318: «¿no habrá varias capas de adoquín? Unas se ven diagonales, otras rectas»): probablemente el terreno pintado de adoquín (textura según el mundo) y los pavimentos de las calles peatonales (textura a lo largo de la calle) se solapan o se alternan. Elegir una sola regla para el adoquín del casco y que no haya dos suelos uno encima de otro.

- [x] v1.4.84 (`tramCentre`: centrado entre las dos calzadas de un sentido que lo flanquean, en todo el recorrido, con el paso suavizado) **El tranvía va descentrado en la Trinidad** (Jonay, 2-dic, foto de la Av. de La Trinidad: «no debería ir por el medio, quedando espacios a sus lados correctos… está desplazado a un lado»).

- [~] ◐ v1.4.85 (junto a la boca de una rampa solo se baja a su altura dentro del hueco desde 0,25 m de profundidad, antes 1 m; falta que Jonay lo pruebe en X −97, Y 74) **El coche se hunde sobre el aparcamiento de la Trinidad** (Jonay, 2-dic, X −97, Y 74, captura: «aquí el coche se hunde, seguramente por algo del parking de debajo»): el coche baja de nivel (`lowAt` / `carSurfAt` de capas) sobre el techo del aparcamiento subterráneo. Reproducido por Jonay también en X −93, Y 61 y X −97, Y 45 con el Raul Cactus, en los dos sentidos. Jonay confirma que al cruzar el mismo punto a pie no se hunde. Revisar la selección del nivel en los apoyos del coche junto a la rampa y sobre el aparcamiento. Repetir en calles sobre túneles y plantas subterráneas. Una prueba aislada de `Car.sync` confirmó que puede aceptar una cota de rampa en un eje y la de la calle en el otro aunque el centro siga en superficie. Con 1,50 m de diferencia, la carrocería bajó 0,75 m en ambos sentidos. Falta capturar las cotas reales de esos dos carriles para confirmar qué selector da el valor inferior.
- [x] v1.4.82 (barandilla a los dos lados de la zanja de cada rampa, además de la del fondo) **Barandilla en las bajadas de los aparcamientos** (Jonay, 2-dic, X −86, Y 48, captura: «pon barandilla o algo para evitar que te tires a las bajadas de los parking»): la boca de la rampa no tiene pretil por los lados ni por detrás: te caes con el coche o andando. `05m_parking.js`.
- [~] ◐ v1.4.83 (la galería baja, tan ancha como el pasaje: 7,6 m; falta el hueco entre la escalera y el suelo de la entrada: en la foto de `foto_vista.py` desde X −176, Y −44 no se distingue; pedir a Jonay el punto exacto) **Pasaje Aguere: hueco entre la escalera y el suelo, y te cuelas por las paredes al final** (Jonay, 2-dic, X −178, Y −38 y X −213, Y 57, capturas): justo al entrar se ve un hueco entre la escalera y el suelo por el que se ve el fondo; y la parte final del túnel es más estrecha que el recorte del edificio: le falta ancho y te puedes meter detrás del edificio por las paredes (`05x_pasajes.js`).
- [~] ◐ v1.4.82 (caseta cerrada: paredes, fondo y techo sobre todo el hueco; el hueco abierto hasta 0,5 m del pie de la escalera, antes 2,2 m: la losa quedaba a menos de 2 m de los escalones; falta que Jonay baje por ellas) **Entradas de los aparcamientos: casetas cerradas con su escalera** (Jonay, 2-dic, X −121, Y 91, X −124, Y 99 y X −158, Y 194, capturas: «cuando bajas te tocas la cabeza con la pared aunque pasa, y se ve el subsuelo desde arriba… las casetas de parking ciérralas, que parece que te puedes colar por detrás… haz una caseta con una entrada y su escalera, y cuidado mientras bajas con el techo y la entrada al garaje»): `05m_parking.js`.
- [ ] ◐ **Entradas peatonales de aparcamientos: sobra el recorte semicircular del suelo** (Jonay, 4-dic, capturas X −236, Y 432 y X −230, Y 475 en Avenida de La Trinidad, Campus Central). Junto a la caseta queda un hueco semicircular por el que se ve el subsuelo. Ajustar el recorte a la abertura real de la escalera y conservar junto a la caseta la superficie que corresponda a cada sitio. En el primer punto debe continuar el césped. En el segundo, conservar el acabado que rodea la caseta y el borde de la acera. En otras entradas puede ser adoquín u otro pavimento. Revisar también las casetas de La Trinidad y comprobar desde arriba y al bajar que se mantiene libre el acceso (`05m_parking.js`). Revisar también el acople de la escalera con el terreno y el lado opuesto de la caseta. En el Mercado el hueco aparece por el lado contrario. En la captura de la Trinidad, X −119, Y 92, el semicírculo se ve por detrás de la caseta, sobre adoquines. La escalera registra un recorte de 1,35 m alrededor de un segmento en `TCUTS`. El cálculo gráfico redondea los extremos de ese segmento. Comprobar un recorte que siga la abertura de la escalera y la unión de los laterales con el pavimento.
- [ ] ◐ **Te cuelas dentro de una manzana por un hueco de la planta baja, y dentro no hay paredes** (2-dic, investigado: en X −147, Y 242 no hay edificio ni en el Catastro: es un patio de manzana de verdad, con entrada; lo que falla es que las paredes que dan al patio no se ven; mirar si se toman por medianeras, `insetParty`, y no se dibujan) (Jonay, 2-dic, Calle Barcelona X −147, Y 242 y dentro X −136, Y 248 / X −132, Y 248, capturas: «por aquí te cuelas dentro del edificio… y dentro ya no se ven las paredes, parece que hubiera dos edificios»): en la esquina con la Trinidad hay un hueco en la fachada (junto al soportal) por el que se entra a un patio interior adoquinado; desde dentro las fachadas no se ven (solo tienen cara hacia fuera). Regla: un hueco de planta baja que no sea un pasaje del mapa se cierra; y los patios de manzana, o cerrados o con sus paredes por dentro. Mirar el soportal de la Trinidad que corta esa fachada (`05u_trinidad.js`) y `sonda_cortes_en.py`.
- [ ] ◐ **Falta un edificio junto a la Av. de La Trinidad** (2-dic, investigado: el OSM de `data/data.json` tiene uno de 4 plantas y 19 puntos en X −155, Y 170 y el Catastro unas oficinas de 2012 en el mismo sitio; en el juego no está ni lo quita el recorte, `sonda_quitados.py`, ni es un bloque grueso, `osm_gruesos.json`, ni está en lo añadido del Catastro, `sonda_catastro_en.py`: se pierde al preparar los datos; seguirlo en la cadena de `tools/` que hace DATA.B) (Jonay, 2-dic, X −163, Y 176, capturas desde X −153, Y 188: «aquí estoy seguro de que hay un edificio en la realidad»): una explanada adoquinada grande entre la Trinidad y el parque, junto a la entrada del aparcamiento. Mirar si el edificio está en el OSM o el Catastro y qué regla lo quita (`sonda_edificios_en.py`).
- [~] ◐ v1.4.83 (toda casa de la fila con soportal, con la profundidad que le quepa; marcas viales en las calles de un sentido de 5,6 m o más; falta verlo jugando) **Av. de La Trinidad: sigue habiendo muros que dividen los soportales; estrecha y sin marcas viales** (Jonay, 2-dic, X −102, Y 116 y X −115, Y 117, capturas: «sigue teniendo muros en los voladizos que lo dividen… la zona que es como un túnel bajo las casas… además quedó muy estrecha, no sé por qué no tiene marcas viales, si se trabajó en ella específicamente y tienes mil fotos y medidas»). Va con el apunte de los soportales de la Trinidad (`trinidadArcadeEdges`, `05u_trinidad.js`).
- [ ] ● **Capas de carretera apiladas: nunca caer al subsuelo estando sobre una calle** (Jonay, 25-nov: «algo importante es mirar las capas de carreteras apiladas unas encima de otras con los cambios, de manera que nunca te caigas estando sobre una carretera al subsuelo»): regla general para todo el mapa, a pie y en coche: donde hay calles a distintas alturas (puentes, pasos inferiores, trincheras, terraplenes), quien está sobre una calle se queda sobre ella. Sonda: recorrer cada calle a pie y en coche y medir la altura del suelo que pisa frente a la del asfalto dibujado (`CSURF`, `deckAt`, `carSurfAt`), y listar los sitios donde se cae. Relacionado: la caída a la trinchera de la Trinidad (X −301, Y 668), «El coche se cae dentro de la Autopista del Norte», «Dos capas de calzada en la Autopista del Norte», «Trinchera del tranvía en la Glorieta del Brasil».
- [ ] ◐ **Glorietas con la isleta demasiado grande y las calles cortadas** (Jonay, 25-nov, X 1624, Y 2962, glorieta de la C. Fernando Díaz Cutillas con la C. Las Macetas, junto a la TF-5; «rotonda mala, te paso la real», fotos en `docs/referencias/rotonda_macetas/`): en la realidad, una isleta pequeña (~4–5 m, un macizo de flores con bordillo) y un anillo ancho de asfalto al que llegan las calles con sus pasos de cebra y sus isletas pintadas; en el juego, una isleta de césped enorme que se come el anillo y corta las calles que llegan. Regla general: la isleta = radio de la glorieta menos el ancho del anillo (y nunca más allá del borde interior del anillo); las calles llegan hasta el anillo. Sonda: todas las glorietas con su radio, el ancho del anillo y el de la isleta; ver también la de X 974, Y 2483 (aviso del 25-nov: «la rotonda es demasiado grande y las carreteras que llegan se cortan»).
- [ ] ● **Puentes, túneles y cruces elevados de una pieza, uno a uno** (Jonay, 25-nov: «los puentes y túneles deberían ser de una pieza, sin remiendos de trozos pegados… quedan con picos y cosas raras que salen del asfalto y con huecos entre trozos de asfalto; las rampas deberían ser graduales… en algunos casos está logrado, pero en otros son una simple rampa acabada en pico… iremos recorriéndolos uno a uno y con cada mejora publicaremos revisión; me dirás un túnel, puente, cruce elevado o vías que se cruzan y los iré revisando dándote apuntes que quizá puedas aplicar luego a los siguientes»):
  - Forma de trabajar: Claude propone uno (con su nombre y X, Y); Jonay lo recorre a pie, andando por encima y en coche, y da apuntes; se arregla ese, se aplica lo aprendido como regla a los siguientes y se publica una versión por cada uno.
  - Qué se mira en cada uno: unión con las calles que llegan (sin escalón ni hueco), una sola pieza de asfalto, rampas graduales (sin pico al final), muros y pretiles fuera de las calzadas, nada que asome del asfalto, el ancho igual al de la calle (ver «Calles hundidas o elevadas con el ancho viejo entero»), farolas y árboles fuera del tablero, la mediana, y que no se caiga nadie (ver «Capas de carretera apiladas»).
  - Propuesta de orden (25-nov): 1) paso inferior de la Vía de Ronda bajo la glorieta de los Menceyes (X 720, Y 1335; ya tiene apuntes del 10 y 11-nov) junto a la Plaza de la Milagrosa; 2) paso de la Calle Higueras Don Felipe bajo la Autopista del Norte (X −1171, Y −34); 3) trinchera de la Autopista del Norte en San Benito (X −2236 a X −1199); 4) puente de Cercado Mesa (X 109, Y 1266); 5) pasarela y trinchera del tranvía de la Trinidad (X −299, Y 653).

  - Publicado con 2 fallos conocidos en `prueba_conduccion_tuneles_puentes.py` (1.4.50, 25-nov; en la 1.4.49 pasaba): el túnel de San Benito junto a la Calle Espinero (calle 307 del juego, X −1232, Y −10 a X −1188, Y −34): el coche no baja, sigue a la altura de la calle y choca con la boca; la Calle Espinero cruza por encima de la boca y en el último tramo de la bajada el suelo del túnel no está en la rejilla del asfalto (`CSURF`, ni en la capa de abajo, nueva en la 1.4.50). Y la Autopista del Norte en X −1590, Y −151 (calle 2244, 1 km): el coche no llega al final a tiempo (le faltan 138 m), sin caerse. Mirar los dos al empezar este repaso (es el punto 2 de la lista).
  - **Primero: el túnel del Camino Margallo bajo la Autopista del Norte (San Benito)** (Jonay, 25-nov, 7 fotos en `docs/referencias/tunel_margallo/`: vista aérea, las dos bocas, dentro y los cruces; «es un túnel bastante bajo de altura; ten en cuenta que el Camino Margallo es bastante pendiente, por lo que el terreno debe bajar bastante antes de llegar a la autopista»). En el juego, la calle 307 (sin nombre), de X −1232, Y −10 a X −1188, Y −34; el que falla en `prueba_conduccion_tuneles_puentes.py` (el coche no baja y choca con la boca).
    - Cómo es: un solo carril (~3,5 m) con una acera estrecha y una barandilla blanca y roja de tubo a un lado; bóveda de cañón de hormigón, muy baja (señal de **2 m** de altura máxima en las dos bocas), bocas con arco y fachada de piedra basáltica sobre un dintel de hormigón con pretil; muros de basalto en las rampas de acceso. Pasa bajo la Calle Espinero, la Autopista del Norte (sus dos calzadas) y la Calle Higueras de Don Felipe.
    - Boca oeste: junto al cruce de la C. Timanfaya con la C. Espinero, con ceda el paso y paso de cebra; se baja hacia ella. Boca este: sale a la C. Higueras de Don Felipe con paso de cebra y raya amarilla, y el Camino Margallo sigue subiendo, muy empinado, hacia el norte.
    - Regla a sacar para los demás: un paso inferior bajo una calle a nivel y una autopista es una sola pieza de túnel (no trozos), con su altura real; el terreno de acceso baja antes de la boca (rampa gradual, no en pico); las calles de encima no tapan la boca; la rejilla del asfalto, con la capa de abajo dentro.
    - Jonay (25-nov): «hay que revisar luego las uniones, que queden invisibles y muy bien ajustadas con el resto de la autopista si lo haces de una pieza»: el tablero sobre el túnel, a la misma altura y ancho que la autopista y las calles de encima, sin escalón, hueco ni cambio de textura en las juntas, con la autopista y con todas las calles de alrededor (C. Espinero, C. Timanfaya, C. Higueras de Don Felipe y el propio Camino Margallo a la entrada y a la salida); comprobarlo con fotos desde la autopista, desde la Calle Espinero y desde la boca, y con `audit_obstaculos.py` y la prueba de conducción.
  - **Segundo: el puente del Camino San Francisco sobre la Autopista del Norte (San Honorato)** (Jonay, 25-nov, X −680, Y 330 y X −742, Y 349: «me han aparecido coches cruzando de izquierda a derecha la calzada de la autopista, como si se hubieran caído del puente que va por arriba… es un puente a rehacer, especialmente la zona de la segunda captura, que está súper mal ajustada y hay cosas amontonadas… me preocupa la excesiva rampa que tiene de golpe: debe ser más gradual siempre, no puede subir a 35 grados de desnivel o más»): tráfico que baja del tablero a la autopista (el grafo del tráfico de esa calle sin la altura del puente), la rampa de acceso en pico, barandillas y taludes amontonados en el estribo.
    - En la candidata 1.4.54, acceso a ras de avenida y TF-5 en trinchera abierta, con los arcenes unidos a la calzada. La sonda del perfil de datos da hasta 5 % en el acceso, 6,1 % en la TF-5 y 6,5 m entre rasantes en los dos cruces. Probado en coche por arriba y en los dos sentidos de la TF-5 por debajo. Falta revisar visualmente barandillas y estribos.
    - **Regla general de pendiente**: ninguna calle, rampa de puente, paso inferior o aparcamiento con más de un 10–12 % de pendiente (los perfiles de `bridgeProfile`, `depressedHF`, `raiseOf` y las rampas de parking): si el desnivel no cabe, la rampa se alarga por las calles que llegan. Sonda: todas las calles del mapa con su pendiente máxima.
- [x] v1.4.47 **Barandilla en la boca de las rampas de los parkings** (Jonay, 23-nov, X 236, Y −565, parking del Cristo, dos capturas: «a la entrada de los parking ponle una valla o algo, porque si corro por el medio como para tirarme me teleporta atrás a una esquina»): desde la losa redonda que cubre el final de la rampa se puede saltar al hueco, y el juego te devuelve a una esquina. Poner una barandilla en el borde de la losa sobre la boca del túnel (donde empieza la cubierta: `tunnelRoad`, `coveredAt` / `cover` 4,3 m, `buildRamp` en `05m_parking.js`), en todas las rampas de parking.
- [x] v1.4.47 (recorte contra el círculo de cada glorieta, `rbClip`; la caseta de la isleta, fuera) **Edificio dentro de una rotonda** (Jonay, 23-nov, X 1594, Y 3457, Avenida La Libertad, San Miguel de Chimisay, captura: «aquí un edificio invade la rotonda, eso no puede pasar… ¿cómo es que siguen invadiendo la calzada los edificios?»): un bloque de pisos se levanta encima de la isleta y de parte del anillo de la rotonda. El recorte de edificios (`04b_recorte.js`) y la auditoría («ningún edificio nuevo invadiendo la calzada») solo miran los edificios nuevos o las calles normales: revisar que también recorten contra el anillo y la isleta de las glorietas, y repasar todas las rotondas del mapa con una sonda.
- [~] ◐ v1.4.47 (el coche se apoya en el asfalto dibujado, también en los terraplenes; falta comprobarlo en ese punto jugando) **El coche se cae dentro de la Autopista del Norte** (Jonay, 23-nov, jugando la 1.4.46, X 1856, Y 3158, Barrio Nuevo de Ofra, de noche: «error grave, se cayó aquí para abajo, se quedó a mitad»): el Linguini Gold se hundió atravesando la calzada y quedó volcado y medio metido en el asfalto, en mitad de la autopista. Mirar la altura de la calzada (tablero o enlace) frente al terreno en ese punto y por qué el coche no se apoya en ella; relacionado con «Dos capas de calzada» (X −4034, Y −345) y con el coche que flota o se hunde (Coches propios).
- [ ] ◐ **Rampa del aparcamiento de La Trinidad: la tapa sin empedrado y gente andando sobre el hueco** (Jonay, 23-nov, v1.4.45, capturas `docs/referencias/jonay_1445/rampa_trinidad_tapa_X-97_Y49.webp` y `rampa_trinidad_gente_X-93_Y52.webp`, X −97, Y 49 y X −93, Y 52): «este techo se ve raro, debería seguir el empedrado encima, ¿no? Y la gente sigue caminando en la nada».
  - La losa que tapa el arranque de la rampa sale lisa (gris y azul, sin textura); debería llevar el mismo empedrado/acera que la plaza de alrededor.
  - Los peatones cruzan por encima del hueco abierto de la rampa como si hubiera suelo: quitar de sus caminos (`PEDWAYS`) los tramos que pasan sobre rampas y trincheras abiertas (como en la Glorieta del Brasil). Ver también «Ninguna calle puede pasar por encima de una rampa» (v1.1.9) más abajo.
- [ ] ◐ **Hueco azul entre la acera y un pasaje** (Jonay, 23-nov, v1.4.45 con WebGPU, X −213, Y 51: «eso azul bajo la acera, ¿qué es?»): entre el borde de la acera y el suelo rosa de un pasaje se ve el mar (el azul del fondo): falta suelo. Sale igual con WebGL y con WebGPU (`tests/shots/hueco_comparar.jpg`): es del mapa (falta suelo entre la acera y el pasaje).
- [ ] ◐ **Falta un edificio** (Jonay, 23-nov, X −667, Y −397, junto a la Calle Adelantado: «aquí en la realidad hay un edificio»): sale una plaza vacía con hierba suelta donde hay un edificio. Mirar el OSM y el Catastro de ese punto.
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») El OSM sí tiene un edificio de 3 plantas ahí (índice 1467 de `data/data.json`) y el Catastro no; no es una de las manzanas gruesas cambiadas. Lo quita algo del juego (seguramente el recorte: `sonda_quitados.py`). Distinto de los solares con muro.
- [ ] ◐ **Avenida de La Trinidad con curvas feas** (Jonay, 23-nov, captura `docs/referencias/jonay_1445/trinidad_curvas_X-117_Y149.webp`, X −117, Y 149: «tiene como curvas feas, es una avenida prácticamente recta… ¿por qué está así?»): el bordillo, la acera y las rayas hacen eses en un tramo que en la realidad es recto (junto a los soportales, frente al tranvía). Mirar si es el trazado del OSM (puntos de más) o el ensanche de la acera (`trinidadArcades`, `05u_trinidad.js`) y enderezarlo.

- [~] ◐ v1.1.1 (valla metálica al final de las calles sin salida a menos de 18 m de una vía rápida) **Calle que acaba en la Vía de Ronda sin valla** (Jonay, 3-nov, X 498, Y −493, captura: «por aquí no se debería
  poder acceder a la Vía de Ronda, debería haber vallado»): una calle sin salida termina en el talud junto a la Vía de
  Ronda y se baja con el coche. Poner valla o bionda al final de las calles sin salida que dan a una vía rápida (autopista,
  autovía, Vía de Ronda) cuando no hay enlace, y con choque.
- [~] ◐ v1.1.6 (losa de puente con pretil bajo la calle donde cruza el tramo abierto de una trinchera de más de 3,2 m; falta mirarlo con fotos sitio a sitio) **Tramos abiertos de trinchera con una calle por encima** (v1.0.8, `sonda_rampas.py`): además de las rampas de los
  aparcamientos (arregladas en la 1.0.8), la sonda encuentra ~60 sitios donde una calle de verdad cruza por encima del
  tramo abierto de una trinchera o un paso inferior (Autopista del Norte X −1193, Y −28; Vía de Ronda X 537, Y 1371 y
  X 713, Y 1315; Av. de los Menceyes X 694, Y 1326; Camino La Rúa X 630, Y −1146; enlaces de la autopista X 1221, Y 2360…).
  Ahí la calle de arriba necesita una losa de puente (y la trinchera, cubrirse bajo ella), no un corte.
- [~] ◐ v1.1.9 (las calles que cruzan una trinchera poco honda la dejan a nivel; la rampa del parking de La Trinidad es de doble sentido y se puede salir por ella en coche —dentro del aparcamiento no hay tráfico—; quedan 5 sitios, en el Cristo y en X 140, Y −628, donde la calle de servicio del OSM entra en la rampa de un aparcamiento: ahí no se pinta la calle) **Ninguna calle puede pasar por encima de una rampa o un túnel que baja (en todo el mapa)** (Jonay, 3-nov, Plaza
  del Cristo X 256, Y −552, captura: «la entrada al parking tiene una carretera encima; hay que revisar dónde se crucen
  carreteras a distinto nivel en todo el mapa, esto no puede pasar nunca»): la calzada de la plaza se pinta a ras de
  suelo por encima de la rampa del aparcamiento subterráneo, que se ve partida por debajo. Hacer una sonda para todo el
  mapa que busque cada rampa, boca de túnel o paso inferior y las calzadas, aceras y plazas que la pisan a otra altura
  (hay `auditCrossings` en `__dbg`), con foto de cada sitio; y al construir, cortar la calzada de arriba donde abre la
  rampa (como `finalizeCuts` / `TCUTS`) o convertirla en un paso elevado con su losa si de verdad pasa por encima.
  - v1.0.8: recortadas las calles, aceras y plazas sobre el tramo abierto de las rampas de los aparcamientos.
  - Jonay (3-nov, aparcamiento de La Trinidad, X −78, Y 27, captura: «la entrada al parking de La Trinidad es muy estrecha
    porque una acera pasa por encima a los lados; eso toca hacerlo bien: en realidad la bajada también es salida, caben
    sobrados dos coches»): la rampa se hizo de un sentido y estrecha, y las aceras de los lados se montan sobre sus muros
    (las baldosas por encima del borde azul). Hacerla de doble sentido (dos carriles, ~7 m más los muros), con las aceras
    cortadas donde abre, y que los coches puedan salir por ella. `05m_parking.js` (`buildRamp`, opción `w`).
  - v1.1.4: la rampa «Trinidad Casco Histórico» pasa a 6,4 m (dos carriles) y las aceras de la avenida no se montan sobre sus muros; falta que los coches salgan por ella.
- [~] ◐ v1.1.1 (bandas de aparcamiento y plazas fuera de la calzada; falta que Jonay lo mire) **Marcas viales de más: líneas pegadas a las de separación y calles con 3 carriles que no los tienen** (Jonay, 3-nov,
  Calle Juana La Blanca X −932, Y −249, captura: «hay marcas viales al lado de las separaciones de carriles, y no me suena
  que esas calles tengan 3 carriles»): junto a cada línea discontinua sale otra línea más corta al lado, y la calle se pinta
  con tres carriles. Mirar cuántos carriles trae el OSM (`lanes`) y si el ensanche de la 1.0.0 (`WIDEN` / `narrowToGap`) ha
  añadido un carril o pinta el de aparcamiento como carril; las líneas dobles pueden ser las del carril de aparcamiento
  encima de las de separación.
  - Jonay (3-nov: «hay muchas zonas de 2 carriles que lo que tienen en realidad es 2 carriles y una fila de aparcamientos a
    los lados; eso está mal indicado, pasa en muchísimas calles; no sé si podemos sacar los aparcamientos de algún sitio»):
    el OSM tiene etiquetas de aparcamiento en la calzada (`parking:both`, `parking:left` / `parking:right` = `lane`, con
    `…:orientation` = `parallel` / `diagonal` / `perpendicular`) y el número de carriles (`lanes`). Plan: bajarlas con una
    orden del trabajador (como `barreras`) para ver cuántas calles de La Laguna las tienen; donde estén, pintar carriles +
    banda de aparcamiento con coches aparcados; donde no, una regla por tipo y ancho de calle (residencial ancha = un carril
    por sentido + aparcamiento a los lados) en vez de pintar tres o cuatro carriles. Otra fuente posible: los datos
    abiertos del Ayuntamiento (zonas de aparcamiento regulado).
  - Jonay (9-nov, 2 capturas en vuelo libre, X −268 Y 535 y C. Doctor Zamenhoff X −84 Y 401): «con los aparcamientos y el cambio de ancho de las calles las marcas viales están mal en muchos casos, pegadas a los aparcamientos en lugar de en el medio». En las dos capturas son calles de un sentido: la discontinua junto a los coches es la raya de la banda de aparcamiento (2,2 m desde el bordillo, `laneMkPart2`), no la línea central, y se confunde con ella; y los coches aparcados la pisan (van a 1,1 m del borde de la calzada, `buildParked`, pero el bordillo que se ve está más adentro). Por mirar: que la raya de la banda se distinga de la central (más corta, más fina o continua), que el coche quede dentro de la banda y, en calles de doble sentido con aparcamiento, que la central quede en el medio de lo que queda entre bandas.
  - Jonay (9-nov, otra captura, X 122, Y 374, junto a la Plaza de San Cristóbal, `docs/referencias/calles_119/dos_carriles_un_sentido_X122_Y374.png`): ahí, con aparcamiento a los dos lados, las marcas están bien, «pero en otras no está centrado»; y **en una calle de dos carriles del mismo sentido tiene que haber flecha en los dos carriles** (hoy solo sale en uno). Buscar con una sonda las calles con aparcamiento cuya línea central (o de carriles) no queda en el medio de lo que queda entre bandas.
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») Contradecía la regla nueva de carriles (2,8 m por carril daba 3 carriles en calles anchas de un sentido): en la 1.4.50, en ciudad como mucho 2 carriles por sentido salvo que el mapa diga más; el resto, aparcamiento.
- [~] ◐ v1.1.8 (talud de tierra de ~1:1,6 delante del muro de los terraplenes, donde hay sitio; falta que Jonay lo mire y, si no basta, subir el terreno de verdad) **Escalón de terreno en Camino San Francisco / San Honorato** (Jonay, 3-nov, X −720, Y 301 y X −730, Y 335,
  capturas): un salto brusco del terreno junto a la calzada y la glorieta; en la realidad la bajada es mucho más suave.
  Suavizar el terreno y la rasante ahí (y buscar otros saltos parecidos con el revisor).
  - v1.1.5 (sonda_calzadas): es el terraplén de subida al puente de la Av. República de Venezuela sobre la Autopista del Norte: la calzada va 4–5 m por encima del terreno y el muro cae de golpe. Hay que subir el terreno de alrededor en rampa suave (no solo el muro).
- [~] ◐ v1.3.2 (TF-13 en trinchera de 6,5 m con muros de basalto bajo el puente, sin subir la glorieta ni sus calles; TF-13 a 2 + 2 carriles —14,4 m, antes 17,2—, vías de servicio a un carril —5,2 m, antes 9,1 con raya— y anillo de la glorieta a 8,5 m; falta comprobarlo con fotos y en coche) **Glorieta de La Verdellada y carriles de la Vía de Ronda** (Jonay, 10-nov, X 775, Y 826 y X 738, Y 778, capturas del juego y de Google Maps: «la rotonda de la Verdellada hay que mejorarla, así como los carriles de vía de ronda»).
  - Real: la TF-13 pasa en trinchera bajo el puente que une la glorieta con C. Arturo Vergara / C. Emilio Gutiérrez Salazar; la glorieta, pequeña y con un árbol grande en medio, y las dos vías de servicio (un carril, mediana con palmeras) van a nivel de calle.
  - En el juego: la TF-13 a ras de suelo, y el puente, la glorieta y sus calles subidos 4–5 m sobre taludes verdes; isla con pretiles; vías de servicio de dos carriles.
  - Falta: el árbol de la isla y las palmeras de las medianas; que la trinchera siga hacia el norte como la real (muros largos); revisar si hay más tramos de la Vía de Ronda con los mismos anchos de más. Código: `src/04d_verdellada.js`.

- [ ] ◐ **Paso inferior de la Vía de Ronda bajo la glorieta de los Menceyes: muros que salen en medio de la vía del tranvía** (Jonay, 10-nov, X 720, Y 1335, captura: «este puente/túnel toca revisarlo, salen cosas en medio de la vía del tren, creo que son muros del túnel de debajo»).
  - La Vía de Ronda (vías 444 en túnel y 1022 que baja) pasa por debajo de la glorieta (anillo 2317/2318/2319/435, a nivel) y del tranvía; la boca abierta de la trinchera empieza en X 720, Y 1309 a 2,5 m y llega a 4,4 m en X 708, Y 1319, justo bajo el anillo y la vía: sus muros y pretiles asoman por encima.
  - Qué hacer: cubrir la trinchera (losa / túnel) en todo lo que pasa por debajo de la glorieta y del tranvía, y que los muros y pretiles de la boca no se dibujen dentro de una calzada o de la vía a nivel. Mirar también la entrada del otro lado (X 537, Y 1371, ya apuntada en «Tramos abiertos de trinchera con una calle por encima»).
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») Misma familia que la boca de túnel que sobresale en la autopista (X −1171, Y −34), el choque invisible (X −2066, Y −224) y las barras de la glorieta de la Vía de Ronda (X 688, Y 1309): muros y pretiles de calles hundidas que quedan dentro de otra calzada o por encima del terreno. Arreglarlos juntos con una sola regla.

- [~] ◐ v1.3.4 (las tres calzadas una al lado de otra: central de doble sentido a 1 + 1 carriles en trinchera bajo la glorieta, laterales de dos carriles a 8,9 m de su eje, ramales de un carril en los extremos; relieve del MDT del IGN en toda la zona, calles incluidas; `src/04e_fincaespana.js`) **Av. de los Menceyes entre Finca España y Villa Hilaria: carriles cruzados** (Jonay, 11-nov, X 1287–1732, Y 1591–1880, capturas del juego y de Google Maps: «se cruzan carriles, es un jaleo; cuando reconstruyas una zona aprovecha para ser más fiel a la malla de relieve»).
  - Falta: las medianas con palmeras (ahora son 1,5 m de asfalto entre calzadas) y las rayas de cebra / isletas de los extremos; la glorieta de Villa Hilaria (X 1874, Y 1937) no se ha tocado.

- [~] ● v1.3.3 (relieve del MDT de 5 m del IGN en las zonas con más diferencia: ladera noreste de San Roque a La Cuesta, barranco junto a la Carretera General del Norte y la montaña junto al aeropuerto, 25 000 celdas de la malla de 16 m; sin tocar el suelo a menos de 20 m de calles, tranvía y edificios; herramienta `tests/herramientas/mdt_zonas.py`, mapa de zonas en `docs/referencias/barrancos_zonas.png`) **Barrancos con el relieve real** (Jonay, 10-nov: «habrá zonas que no hay ni que tocar; vamos a centrarnos en las zonas donde hay más desnivel respecto a lo que tenemos»).
  - Falta: los barrancos estrechos dentro de la ciudad (Gracia junto al IES Domingo Pérez Minik, el de detrás de la Vía de Ronda) no caben en la malla de 16 m: harían falta trozos de malla más fina o bajar calles; y el sur (zonas 2, 3, 15: Taco y La Cuesta), con muchas calles dentro.

- [ ] ● **IES Domingo Pérez Minik y su entorno (Gracia): muros, calle sin salida bajo el puente, barranco y desnivel** (Jonay, 10-nov, X 774, Y 1365 y X 769, Y 1541, capturas del juego, de Google Maps y de Street View de C. Galaxia 12, C. Saturno 30, C. Neptuno 2, Av. de los Menceyes 108 y C. Prof. José Luis Moreno Becerra): «esto es un instituto y tiene muros alrededor; además por detrás del instituto hay una calle sin salida y pasa por encima la carretera, no como está; después de la calle sin salida hay un barranco; donde dice Brum Brum MotorSport es terreno que está por debajo».
  - Real: todo el recinto del instituto (edificio en forma de peine, canchas y aparcamiento) va cerrado con muros altos (de piedra basáltica o bloque, pintados por arriba de rojo, azul o con murales) y valla metálica encima; dos canchas grises de hormigón dentro del muro, no verdes ni naranjas. Entradas por la Av. de los Menceyes (puerta junto a la glorieta) y por C. Saturno.
  - Detrás (C. Clemencia Hardisson / C. Neptuno) la calle sin salida baja y pasa **por debajo** de la C. Prof. José Luis Moreno Becerra (puente), y después hay un barranco con muros y vegetación; la zona de Brum Brum MotorSport está más baja que la calle.
  - Juntar con el paso inferior de la Vía de Ronda bajo la glorieta (apunte de arriba, X 720, Y 1335), que está al lado: es la misma zona. Con el MDT de 5 m del IGN (ya bajado a `data/mdt/`) se puede sacar el barranco y el desnivel de verdad.
- [ ] ● **Ampliar el mapa por el norte** (Jonay, 3-nov): que entren **Mesa Mota** y la parte que une con la **Vía de
  Ronda**, y que el mapa acabe en la carretera que va a **Las Mercedes, Las Canteras y Tegueste** (esa es la última). Bajar
  la zona con `descargar_zona.ps1` + `merge_zona.py`, terreno incluido, y mover el borde (`08b_border.js`).

- [ ] ◐ **Aparcamiento subterráneo de La Trinidad: se ve todo blanco y al reanudar o cargar se sale «en la nada»** (Jonay, 3-nov; con la 1.0.3 no le ha vuelto a pasar lo de «la nada»; queda la cámara,
  X −166, Y 322, capturas): bajando la escalera del parking (con un coche encima) la cámara se mete en las paredes; al
  reanudar le mandó a otro sitio y, desde ahí, con el teletransporte y al cargar partida, solo se ve el cielo y el mar (la
  ciudad no se pinta; el minimapa en negro). Falta la consola (F12 / Ctrl+Mayús+J) con los errores en rojo para saber
  qué se rompe. La 1.0.3 protege el pintado para que un fallo de lo nuevo (`actorCull`) no deje la ciudad sin pintar.
- [~] ◐ v1.1.5 (bajo techo la cámara se acerca y se queda por debajo; falta que Jonay lo mire) **Cámara bajo tierra y en sitios cubiertos** (Jonay, 3-nov, Av. de La Trinidad X −199, Y 318, captura: «al entrar en el
  subsuelo de La Trinidad la cámara se pone medio loca; hace falta pulir eso en todas las zonas de subsuelo o debajo de
  otras, para que la cámara permita ver, y tenerlo en cuenta para dejar espacio»): la cámara se mete en el techo o en los
  muros y se ve el fondo marrón y piezas sueltas. Acercar la cámara y bajarla en túneles, pasos inferiores y bajo puentes
  (que no atraviese el techo), en todas esas zonas, y dejar altura libre suficiente al construirlas.
- [ ] ● **Túneles, puentes y trincheras: rehacerlos con continuidad** (Jonay, 9-nov, 3 capturas en `docs/referencias/calles_119/`: «hay que buscar una forma para que los túneles y puentes en general tengan mejor continuidad sin huecos; si es necesario los diseñamos de 0, porque se han ido amontonando cosas y no das con la solución»):
  - Salida a la autopista en San Honorato (X −998, Y 121, C. Eduardo Westerdahl): la calzada que baja a la trinchera y sus líneas pierden la continuidad y se amontonan (líneas que se cortan, trozos de calzada encima de otros, el muro con huecos).
  - Entrada al túnel (X −909, Y 45): carriles que no casan con la boca, la línea de borde que entra en curva, el techo del túnel como una losa suelta y paredes que no llegan.
  - Túnel de C. Timanfaya (X −1250, Y 9): aceras raras que se cruzan con la boca y el pretil, y dentro del túnel se ve todo muy raro.
  - Jonay (9-nov, X 146, Y 1259, `autopista_laterales_X146_Y1259.png`): la autopista se mezcla con los laterales («¿está más ancha de la cuenta?»). En los datos: los dos sentidos de la TF-5 tienen los ejes a 14 m y cada calzada mide 13,4 m en el juego (12 del OSM × 1,12), así que se tocan sin mediana; el ramal de al lado (eje a 7 m) y la vía de servicio (eje a 11 m, 9 → 11,7 m) se montan 3–4 m encima. Los anchos del juego no caben en el espacio que deja el OSM entre vías paralelas: hay que repartir el ancho del corredor (carriles × 3,5 m + arcenes, sin pasar del hueco que hay).
  - Jonay (9-nov): «los cruces, rotondas, puentes, túneles, en general hay que revisarlos para que tengan continuidad». Entra todo en el rediseño: cruces y glorietas como piezas propias a una sola altura, con las líneas parándose en su borde.
  - Jonay (9-nov, Av. Lora Tamayo X 207, Y 1091, `sentidos_cruzados_X207_Y1091.png`): «aquí se cruzan los dos sentidos»: las líneas de un sentido se meten en el otro, sin separación clara. Y **la autopista tiene que estar muy bien delimitada**: mediana y bionda continuas, sin que ninguna calle ni lateral se le meta encima, y que solo se entre y se salga por sus accesos y salidas (los ramales). Entra en los corredores: los dos sentidos de una vía desdoblada con su mediana o línea continua entre ellos, y la autopista cerrada salvo en sus ramales.
  - v1.2.0 en prueba (San Honorato): los dos sentidos de la bajada al ancho de su carril, a la misma altura y en una sola trinchera; suelo en toda la trinchera (se veía el mar por el hueco); losas con pretil para las aceras que cruzan una trinchera. Jonay (9-nov, 4 capturas `honorato_v2_*`): «mejor, pero sigue habiendo gente caminando por una acera rara, muro en medio de la carretera y cosas blancas en medio de la calzada; por el otro lado no une bien: la línea continua está a un lado y en el túnel en el otro, como espejado, y se ve azul un hueco… hay que buscar una técnica mejor para las uniones». Causa: cada trozo del OSM sigue haciendo sus muros, sus líneas (con el lado de la raya según hacia dónde va el trozo) y su agujero en el terreno; donde se juntan varios trozos quedan muros dentro de la calzada, rayas de la calle de arriba sobre la trinchera y huecos. Siguiente paso: la técnica de «tramos» (un solo objeto por grupo de trozos unidos: eje único, ancho que cambia de forma continua en las bifurcaciones, muros solo en el borde exterior de la unión, rayas según los carriles y no según el sentido del trozo, y un solo agujero en el terreno).
  - v1.2.0, «tramos» hecho en San Honorato (`corrBuildTramos`, `04c_corredores.js`): todas las vías hundidas de la zona son una sola pieza. Suelo, muros y agujero salen de la unión de sus huellas: rejilla de 1 m, distancia al eje menos el medio ancho, y el borde por *marching squares*. Así:
    - ya no quedan muros dentro de la calzada donde se juntan los trozos;
    - el agujero coincide con el suelo (las manchas azules eran trozos de suelo cortados por el agujero de otro trozo más hondo);
    - las rayas de la glorieta sobre la trinchera se cortan donde no hay losa;
    - el corte se para antes del techo del túnel;
    - las mitades de la vía desdoblada llevan sus líneas de borde (antes no tenían ninguna);
    - los trozos que siguen a una mitad estrechada toman su ancho.
  - **Método por zonas (Jonay, 9-nov):** antes de empezar cada zona nueva, pedirle a Jonay capturas en 3D de Google Maps de la zona («cuando vayas a acometer una zona me pides fotos»), para recrearla de una pieza tal como es. Las de San Honorato están en `docs/referencias/calles_119/honorato_google_3d*.png`.
  - Jonay (9-nov), sobre esas capturas: «trata de poner las marcas viales bien aprovechando la foto y la unión con las calles alrededor»; y «todas estas fotos deberían ser referencia para guía de los colores de los edificios y formas» (usarlas también al revisar fachadas y volúmenes de la zona).
  - Con las fotos 3D de Jonay (`honorato_google_3d_*.png`, 9-nov): el paso inferior es **una sola calle de doble sentido con dos carriles**. Sale del lazo este de la doble glorieta (C. Espinero / Cam. el Vallado), pasa bajo la TF-5 y llega a la glorieta de C. San Antonio, junto a la estación. El OSM la parte en dos mitades de un sentido en la bajada norte. Siguiente paso: dibujarla de una pieza como en la foto, con un solo eje de doble sentido (línea central y bordes) que enlace con las dos glorietas y sus pasos de cebra; quitar el pavimento del suelo sobre la trinchera (hecho v1.2.0: «ahí sobra esa acera»).
  - v1.2.0 (9-nov, tarde), hecho en San Honorato:
    - la bajada norte es una sola calle de doble sentido con raya central continua (`corrMergeHalves`);
    - muros de basalto con barandilla y acera a la derecha bajando, también dentro del túnel;
    - alturas del suelo suavizadas;
    - sin peatones por encima de la trinchera;
    - flecha y «X» en el carril de bajada;
    - glorietas de la zona (`corrRoundaboutMarks`): línea junto a la isleta, borde exterior abierto en cada calle, línea discontinua entre carriles y pasos de cebra en cada calle que llega a la glorieta.
    - Falta: que los peatones bajen por la acera de la trinchera (hoy caminan a la altura del terreno), y los pasos de cebra en el resto del mapa.
  - **Zona siguiente: Los Rodeos / TF-5 junto al aeropuerto** (Jonay, 9-nov; X −3138, Y −191 y X −3340, Y −316; capturas y Google 3D en `docs/referencias/losrodeos/`): «un poco mejor, pero hay muchas cosas mal, especialmente la separación de los carriles».
    - Cómo es en realidad: la TF-5 pasa en trinchera bajo un puente. Junto a ella hay un lazo de enlace con isleta de tierra y árboles, y al otro lado la Carr. Gral. del Norte (TF-152), separada por una mediana. La Rotonda Los Rodeos está al norte, y abajo la Carr. Campo de Golf (TF-235) con una minirrotonda junto a las oficinas de Aena.
    - En el juego: los sentidos y los ramales se mezclan; la isleta del lazo es un parque con muro; la minirrotonda tiene aceras rotas y es un mar de asfalto.
    - Siguiente zona de «tramos», después de San Lázaro.
  - **Zona: Rotonda del Padre Anchieta / Glorieta del Brasil y la pasarela** (Jonay, 9-nov; X −390, Y 646; capturas, Google 3D, GRAFCAN y Street View en `docs/referencias/anchieta/`): «las líneas de la carretera y la autopista hacen curvas raras; hay que ajustarla para que cuadre todo mejor».
    - Fijarse en las marcas viales de la foto de GRAFCAN. Falta el «pico», una gran explanada peatonal en la parte superior derecha de esa foto, de la que baja una rampa a la Av. Trinidad.
    - En el OSM el anillo son 12 trozos `primary` de 13 m, con el centro en X −338, Y 730 y radio 46 m. Lo cruzan la TF-5 en trinchera (1265/1279/2293 y 1275/1276/1285), los ramales 347, 2200, 2289, 2333, 2821 y 2822, y la Av. Trinidad (371, 2376, 2847).
    - Siguiente zona de «tramos», junto con el puente de San Lázaro (barandilla de piedra) y Los Rodeos.
  - **Cuestas de golpe en el Camino del Púlpito** (Jonay, 9-nov; X −3192, Y −341; captura `docs/referencias/sanlazaro/pulpito_cuesta.png`): «de golpe hiciste súper carreteras empinadas… debe ser todo más gradual desde mucho más atrás».
    - No es de los tramos: el relieve del juego no ha cambiado (el mismo mapa de alturas de siempre).
    - Ese mapa es de 16 m y tiene escalones: valores repetidos en 3–4 celdas seguidas, y luego saltos de 15–20 m en 20 m (de Y −340 a Y −380 sube unos 34 m).
    - Arreglo: el MDT de 5 m del IGN (ya apuntado en «Barrancos y arbolado con la cartografía real»). Mientras tanto, se pueden suavizar las calles con una pendiente máxima: rebajar o levantar el terreno bajo ellas.
  - **Zona: Av. Lora Tamayo y el Puente Cruz de Piedra sobre la TF-5** (Jonay, 9-nov; X 159, Y 1312 · X 200, Y 1207 · X 91, Y 1328; capturas y Google 3D en `docs/referencias/loratamayo/`): «el puente de Cruz de Piedra no está mal, pero luego la avenida es una locura; las marcas viales están fatal, y las separaciones de carriles; las rotondas también están raras».
    - Cómo es en realidad:
      - el enlace de la TF-5 tiene dos lazos con isletas de tierra y árboles, el puente Cruz de Piedra y una glorieta a cada lado del puente;
      - la glorieta sur, junto al edificio redondo de Oceanocan, tiene la isleta con piedras y pasos de cebra en cada entrada;
      - la Av. Lora Tamayo es una avenida de dos sentidos con mediana estrecha: dos carriles por sentido, con flechas, pasos de cebra y aparcamiento en batería en el lado este;
      - el ramal de bajada pasa junto al colegio con un muro azul.
    - En el juego:
      - las glorietas tienen isleta con muro y barandilla;
      - la avenida tiene rayas que se cruzan y carriles mezclados;
      - salen vallas sueltas sobre la calzada.
  - **TF-5 entre Lora Tamayo y Geneto** (Jonay, 9-nov; X 138, Y 1257 · X 200, Y 1341; capturas y Google 3D en `docs/referencias/loratamayo/tf5_geneto_*`): «esta parte de la autopista está fatal, es mucho más recta; los túneles de más adelante están bastante bien, pero no sus accesos y salidas, y mucho menos las marcas viales y las separaciones».
    - Cómo es en realidad: la autopista va recta, con mediana de New Jersey. Los carriles de deceleración y aceleración salen en paralelo con cebreado en V y una raya discontinua. Hay glorietas a cada lado sobre el talud y los ramales van entre muros de roca.
    - En el juego: los ejes ondulan (los empuja `separateCarriageways`), las rayas se cruzan, hay vallas entre los ramales y la autopista, y los ramales se pisan con las calles paralelas.
  - **Pabellón Santiago Martín (CB Canarias) y la salida de la TF-5 antes del HUC** (Jonay, 9-nov; X 1771, Y 3085; Google 3D y Street View en `docs/referencias/santiagomartin/`): «falta hacer el pabellón del CB Canarias, Santiago Martín, y esa salida de la autopista antes del hospital cuidarla más».
    - El pabellón: un cilindro con cúpula blanca baja y fachada de lamas grises, sobre un zócalo de bloque con el rótulo «Pabellón de Deportes de Tenerife Santiago Martín» y un cuerpo azul con ventanas. Por fuera lleva una estructura de pórtico metálico y escaleras, y a un lado una gran lona publicitaria (parodia). Calles alrededor: C. Las Mercedes, C. Garafía y C. Las Macetas.
    - La salida: un carril de deceleración paralelo, con cebreado, que baja a una glorieta pequeña (la «rotonda de la Hamburguesa», junto a Jardín Osorio). La mediana de la TF-5 es de New Jersey con plantas.
  - v1.2.0 (10-nov), tramo 1 de la TF-5 hecho, de Lora Tamayo al HUC (`corrMotorwayStraighten`, `prueba_121`):
    - un solo eje suave, cada sentido a su lado a 7,9 m y con un solo ancho (13,4 m); entre ejes, 14,8–15,8 m;
    - los carriles de aceleración y deceleración van paralelos y pegados, con raya discontinua en el lado de la autopista;
    - 22/22 pruebas OK, conducción incluida.
    - v1.2.3–1.2.4: puente de Guajara de una pieza (doble sentido, aceras, pretil); la TF-5 recta bajo el puente: la Autovía de Interconexión (TF-2) entraba en el eje y lo torcía 9 m justo ahí, que es lo que hacía que los ramales y las calzadas se cruzaran.
    - v1.2.9: el tramo recto sigue pasado el HUC hasta el borde del mapa (Santa Cruz); la bajada del pico de Anchieta va al lado de las vías que no pisa la calzada (`PASARELA.pico.lado`).
    - Falta: la salida antes del HUC con su glorieta (en el juego ya baja un ramal a la glorieta pequeña, con cebreado; falta que Jonay diga qué ve mal) y ampliar el tramo hacia San Honorato y hacia Santa Cruz.
  - Queda por ver con Jonay: la boca sur (X −908, Y 47) une una vía de un sentido de 3 carriles (13,4 m) con un túnel de doble sentido (10,4 m) según el OSM, así que las rayas siguen sin casar del todo. Pendiente también: aceras que cruzan donde la trinchera es poco honda (sin losa).
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») Relacionado con «Calles hundidas o elevadas con el ancho viejo entero»: los puentes con su ancho viejo dejan un escalón con la calle que llega.

  - Decidido (Jonay, 9-nov): rehacer por zonas, empezando por San Honorato (X −998 Y 121), la boca de X −909 Y 45, C. Timanfaya (X −1250 Y 9) y la autopista con laterales (X 146 Y 1259); cuando le guste, al resto del mapa. Base nueva: (1) juntar los trozos del OSM en recorridos continuos; (2) un perfil de alturas por recorrido en vez de los parches (hundir, levantar, seguir, topes); (3) una sección que se transforma de forma continua (calzada, líneas, aceras, muros, pretil, techo); (4) cruces y glorietas como piezas a una altura; (5) corredores de vías paralelas con el ancho repartido; (6) una prueba que mida escalones, solapes, huecos y líneas cruzadas con foto de cada sitio (`sonda_solapes.py`, `sonda_alturas.py`, `sonda_calzadas.py`).
- [~] ◐ v1.1.9 (Vía de Ronda X 309: el ramal de subida sigue a la vía donde sus calzadas se pisan; calles repetidas del OSM —dos copias de la misma vía— quitadas al cargar; los quiebros de la Av. de La Trinidad no se ven ya en las fotos: falta que Jonay lo mire) v1.1.4 (San Honorato: líneas de la trinchera cortadas donde se junta con la glorieta; Vía de Ronda X 309: el ramal de bajada sube con la vía elevada; queda el ramal de subida, que está más alto que la vía y habría que bajar el terreno, y los quiebros de la Av. de La Trinidad) **Calles en zigzag y marcas que se quiebran** (Jonay, 3-nov, Av. de La Trinidad X −147, Y 220, captura: «las
  carreteras no pueden ser tan angulosas, y menos las marcas viales»): el carril de la avenida y su acera hacen quiebros
  bruscos (puntos del OSM movidos al separar sentidos o al ensanchar). Suavizar el trazado (curvas con radio mínimo, puntos
  intermedios) antes de dibujar calzada, aceras y líneas.
  - Jonay (3-nov, otra captura, Calle Eduardo Westerdahl X −988, Y 114, bajando hacia la glorieta de San Honorato: «esto
    está rarísimo, se siguen metiendo carreteras unas debajo de otras, no son un continuo»): varias vías del OSM que llegan
    a la vez a la glorieta se pintan cada una con su calzada y sus líneas, unas encima de otras, y las líneas salen partidas
    en zigzag. Hace falta juntar en una sola calzada las vías que se solapan (calzada única con sus carriles) antes de pintar
    líneas, y no pintar las líneas de una vía por dentro de otra.
  - Jonay (3-nov, Vía de Ronda X 309, Y −40, captura: «otra superposición fatal de calles»): en el enlace la calzada de
    un ramal se monta sobre la principal con un escalón y las líneas se cruzan.
- [~] ● v0.99.6 (pasos inferiores cortos con la carretera de encima en terraplén, STOP solo en la incorporación, carriles de aceleración y deceleración, líneas en puentes, techo del intercambiador recortado) v0.99.5 (líneas por carriles, bionda en los bordes, sin aparcados en la autopista) **Marcas viales, arcenes y medianas de la autopista, la Vía de Ronda y sus enlaces** (Jonay, 27-oct: «las carreteras con cruces son un lío»; 15 capturas: X 386 Z −276, X 1534 Z 2739, X 1775 Z 3165, X −546 Z 470…):
  - Falta: mirar con Jonay las fotos nuevas de los 15 sitios (`tests/shots/v2_*.jpg`) y los cebreados pintados en las narices de las salidas.
- [~] ◐ v0.78.0 (repasado con fotos de glorietas, enlaces y la Autopista del Norte: las rayas en las entradas de las glorietas son las de ceda el paso, están bien; no se ve nada cruzado) v0.73.0 (ramales de un sentido sin línea central) v0.70.0 (sin líneas donde una calle está dentro de otra: cruces, incorporaciones, glorietas; mirar las fotos `faciles_*`) **Marcas viales** (apunte de Jonay): con los puentes y cruces hay líneas que se cruzan por todas partes; también
      en salidas e incorporaciones (autopista, Vía de Ronda) y en las glorietas.
- [~] ◐ v0.78.0 (marquesina grande de la terminal sobre el carril de dejar pasajeros) v0.72.0 (rotonda-cúpula, depósitos, naves con carteles, P, valla y aviones despegando/aterrizando hechos; mirar fotos `grandes_aeropuerto_*`) Aeropuerto: afinar con las fotos (rotonda-cúpula, depósitos de combustible, naves SEUR/ITV/Binter, P de
      parking con rótulos, valla perimetral) y aviones despegando/aterrizando de vez en cuando.
- [~] ◐ v1.1.9 (soportales en toda la acera de los impares: planta baja 2,8 m hacia dentro con las tiendas al fondo, pilares a la línea de la acera, techo y colisiones; falta que Jonay lo mire y lo de las rampas Indigo) **Av. de La Trinidad: soportales a lo largo de todo un lado** (Jonay, 2-nov; 20 capturas de Street View en `docs/referencias/av_trinidad/soportales_*.png`: impares n.º 1 a 61, pares 6 a 58 y, con soportales también, los pares 68 y 76; el 59 y el 74 son el cruce de Pedro Zerolo): «en La Trinidad es todo por un lado como una especie de paso bajo los edificios para los peatones que no está representado… además esto deja más espacio para las entradas del parking».
  - Hoy solo hay soportales en el bloque del Dialprix y en el n.º 76 (`src/05u_trinidad.js`, «soportales»). Hacerlos en toda la acera de los impares (pilares a la línea de la acera, la planta baja metida 2–3 m con las tiendas al fondo), y aprovechar ese hueco para que las rampas Indigo (n.º 3 y 59) tengan sitio.
  - Jonay (24-nov, con «las calles mandan»): «la Trinidad tiene voladizos que hacen que junto a la acera haya más espacio para circular, pero los voladizos son el doble de profundos: eso te va a permitir reducir la acera y dejar espacio para la calle y el tranvía bien hecho; además los voladizos están separados por cada casa en el juego, haciendo cubículos separados, y no es así: la avenida se puede recorrer de punta a punta bajo los voladizos». Soportales (`trinidadArcadeEdges`, `05u_trinidad.js`) con el doble de fondo, continuos a lo largo de toda la fila (sin tabiques entre casas), la acera más estrecha y la calzada y el tranvía con su ancho real.
- [~] ◐ v1.4.47 (el talud verde ya no se pone sobre la calzada; falta que la rampa de la pasarela tenga choque para los coches) **Pasarela de la Carretera General del Norte: el coche la atraviesa y una rampa verde invade la calzada** (Jonay, 23-nov, X −3719, Y −290, captura `docs/referencias/jonay_1446/pasarela_X-3719_Y-290.webp`: «esto se atraviesa… y hay algo que invade la calzada encima de ese árbol»): el Gold se mete dentro de la rampa de la pasarela peatonal (sin choque para los coches), y sobre el árbol de la izquierda hay un plano inclinado de hierba (como un talud o la rampa de la pasarela con textura de césped) que cuelga sobre la calzada. Mirar la pasarela y sus rampas (`04f_cebreados.js` / pasarelas) y el terreno de ese punto; que la rampa tenga choque y que el plano verde no salga sobre la carretera.
  - Jonay (23-nov, segunda captura desde X −3743, Y −293, `docs/referencias/jonay_1446/pasarela_rampa_X-3743_Y-293.webp`): visto de lado se ve claro: es una **rampa de césped** que baja desde el estribo de la pasarela (junto a su pilar) cruzando en diagonal el carril de la derecha hasta el asfalto, por encima del árbol y de los coches. Parece el talud del estribo (o la rampa de acceso) orientado al revés o hacia la calzada en vez de hacia la acera; los coches la atraviesan.
- [ ] ◐ **Dos capas de calzada en la Autopista del Norte** (Jonay, 23-nov, X −4034, Y −345, captura `docs/referencias/jonay_1446/doble_calzada_X-4034_Y-345.webp`: «aquí doble capa de carretera, raro raro»): el coche está sobre un asfalto que queda por encima de la autopista (con sus rayas), como dos calzadas superpuestas a distinta altura; el Gold queda medio hundido en la de abajo. Puede ser una vía de servicio o un ramal del enlace pegado a la autopista con otra altura (OSM), o el terreno que sube por encima del asfalto. Mirar qué vías hay en ese punto (`sonda_solapes.py`) y si el terreno tapa la calzada.
- [~] ◐ v1.4.50 (carriles urbanos de 2,8 m, avenidas dobles con dos carriles por sentido, continuidad entre tramos, tráfico y flechas con los carriles pintados, autopista con los carriles que llenan su ancho; falta mirar con Jonay la C. San Antonio de X −731, Y −140 (en el mapa, un sentido y 3,2 m) y volver a bajar los carriles del OSM por si hay más) **Regresión 1.4.48: calles de dos carriles que se han quedado con uno** (Jonay, 25-nov, v1.4.49: «creo que ahora has eliminado zonas donde hay doble carril»; captura en X −731, Y −140: «esta calle tiene dos carriles», sale de un sentido y un carril): la norma nueva (`WIDEN`, `01_core.js`) da 3,2 m a las de un sentido y 5,8 m a las de doble sentido salvo que el mapa diga cuántos carriles tienen (`DATA.LN`); muchas calles de dos carriles por sentido no lo dicen. Buscar cuáles (por el ancho que traía el mapa, por fotos) y darles sus carriles.
  - (Jonay, 25-nov, X 176, Y 655, Av. de los Menceyes: «se pasa de 2 a un carril y luego a 2 otra vez… eso está mal».) Regla general: una misma calle es una sucesión de tramos del mapa, y cada tramo saca su ancho por separado (norma, `DATA.LN` si el tramo lo trae, `narrowToGap` según los edificios de ese tramo). Los carriles tienen que seguir iguales de un tramo al siguiente de la misma calle salvo donde el mapa diga de verdad que cambian: dar a cada tramo los carriles de sus vecinos de la misma calle y sentido si no trae los suyos, y que `narrowToGap` no quite un carril a un tramo suelto. Sonda: en todo el mapa, tramos con menos carriles que los dos de al lado de la misma calle.
  - (Jonay, 25-nov, X 160, Y 588, Av. Leonardo Torriani: «teniendo tanto espacio como dejas, un carril solo…».) Avenida de dos calzadas (cada sentido es un tramo de un sentido en el mapa) con un carril de 3,2 m por sentido y aceras enormes. Dos reglas que fallan: (1) cada calzada de una avenida doble se trata como «calle de un sentido» (3,2 m, un carril) cuando es la mitad de una avenida: si el tramo de un sentido tiene un gemelo paralelo del otro sentido (misma calle o mediana entre ambos), lleva dos carriles salvo que el mapa diga uno; (2) con sitio de sobra hasta las fachadas, la calle no crece (`narrowToGap` no pasa de `wMax` y mide el hueco contra la otra calzada o el bulevar). Sonda: avenidas dobles con un carril por sentido y metros libres entre la calzada y las fachadas.
  - (Jonay, 25-nov, X −782, Y −436, de noche: «luego en zonas con un solo carril pones dos flechas como si fuera doble carril».) Calle de un sentido con un carril y aparcamiento a un lado (raya discontinua entre ambos), y dos flechas pintadas, una en el carril y otra en el aparcamiento. Regla: las flechas, las rayas y los carriles del tráfico tienen que salir de un único número de carriles por tramo (el mismo que usan las rayas, sin contar la franja de aparcamiento); ahora las flechas parecen contar por el ancho. Sonda: tramos donde el número de flechas no coincide con el de carriles pintados.
- [ ] ◐ **Av. de La Trinidad: solo un carril, coches hundidos y caída a la trinchera** (Jonay, 25-nov, v1.4.49, con fotos aéreas de toda la avenida: «no sé qué hiciste en La Trinidad pero ahora solo hay un carril o qué»):
  - Un carril donde hay dos por sentido (X −282, Y 619; X −107, Y 78). Las fotos aéreas: dos carriles por sentido, aparcamiento en batería o en línea en parte, el tranvía en medio (césped) y carriles de giro en los cruces.
  - El coche se hunde en la calzada en los dos extremos (X −282, Y 619).
  - En X −301, Y 668 el coche atravesó el suelo y cayó a la trinchera del tranvía: hace falta un límite (una valla) para no caer.
  - «La rampa que accede a la pasarela va en el otro sentido.»
- [~] ◐ v1.4.50 (el terreno se rebaja bajo todo el asfalto; falta que Jonay lo vea en Cercado Mesa y San Benito) **La autopista cambia de textura** (Jonay, 25-nov, X −3472, Y −194, Autopista del Norte: «¿por qué cambia la textura de la autopista aquí?»): un trozo ancho de asfalto más claro y granulado, sin líneas, entre la autopista y su ramal, donde se separan. Seguramente es el relleno entre dos calzadas que se abren (disco de cruce o «paving») o un ramal con otra clase de firme. Darle el mismo asfalto que la autopista y pintarle el cebreado de la separación.
  - (Jonay, 25-nov, X −24, Y 1083 y X −41, Y 1068, Autopista del Norte en Cercado Mesa, donde se separan los dos sentidos: «vuelve a aparecer textura rara que se superpone a la pista; lo raro es que encoge si me alejo y ocupa más al acercarse».) Esa pista dice qué es: no es otro asfalto sino **el terreno** (la grava) que asoma por encima de la calzada. Cerca se dibuja el terreno de más detalle, que sigue el relieve real y sube por encima del asfalto; lejos, el de menos detalle, que queda por debajo. Pasa en la cuña entre las dos calzadas cuando se separan, donde el terreno no se rebaja.
  - Regla general: el terreno se tiene que rebajar bajo toda la superficie de la calzada, también entre calzadas que se separan (y en el ancho real de cada tramo), en todos los niveles de detalle. Sonda: en todo el mapa, puntos dentro de una calzada donde el terreno de más detalle queda por encima del asfalto.
- [ ] ◐ **Un puente se mete en el carril de bajada de la autopista** (Jonay, 25-nov, X −2236, Y −211, Autopista del Norte: «aquí el puente se mete en el carril de bajada»): el tablero del puente, con su acera y su barandilla, invade el ramal de salida. `audit_obstaculos.py` ya lo marca: calle 4745 (primary, el puente) sobre un `motorway_link` en X −2236, Y −213, de 1,2 a 1,3 m de alto. Recortar o estrechar el puente donde pasa sobre el ramal, o subirlo para que el ramal pase por debajo.
- [ ] ◐ **Choque contra algo invisible en la autopista** (Jonay, 25-nov, X −2066, Y −224, Autopista del Norte, en el trozo ancho sin líneas junto al muro de la trinchera: «aquí choco contra algo»): una colisión sin nada dibujado. Puede ser un muro o pretil de otra calle (como el puente de X −2236), un segmento de choque de un ramal o el borde de la trinchera calculado con otro ancho. Buscar la regla: `sonda_choques_en.py` en ese punto y, para todo el mapa, choques dentro de una calzada sin malla que los dibuje.
- [~] ◐ v1.4.50 (los carriles llenan el ancho; falta verlo en el juego) **Se pierden las marcas de los carriles en la autopista** (Jonay, 25-nov, X −1413, Y −77, Autopista del Norte, San Benito: «se perdieron las marcas de carriles en la pista aquí»): una calzada entera sin líneas de carril, solo con la de borde.
  - **Posible regla común** con la textura que cambia (X −3472, Y −194) y el choque invisible (X −2066, Y −224): los tres están en tramos de la Autopista del Norte que van en trinchera (DEP: los tramos que empiezan en X −3266, X −2600, X −1823…). En trinchera la calle se dibuja con `tunnelRoad` (`04_world.js`, `buildRoadsEach`), no con `linedRibbon`, y puede que no pinte los carriles ni use el asfalto de la autopista; el muro puede quedar calculado con otro ancho. Comprobarlo con una sonda en todos los tramos DEP: líneas pintadas, clase de firme y muros dentro de la calzada.
- [ ] ◐ **Boca de túnel mal hecha que sobresale en la autopista** (Jonay, 25-nov, X −1171, Y −34, Calle Higueras Don Felipe, San Benito: «aquí hay un túnel mal hecho que sobresale en la autopista»): los muros de la boca de un paso inferior asoman por encima del terreno y entran en la calzada de la autopista y en el arcén. Misma familia que los avisos de las trincheras de la Autopista del Norte (marcas perdidas, choque invisible, textura): muros de calles hundidas que quedan calculados con otro ancho u otra altura del terreno. La sonda de los tramos DEP debe medir también los muros que sobresalen del terreno y los que caen dentro de otra calzada (`audit_obstaculos.py` los cuenta: mirar la lista entera en `tests/shots/audit_obstaculos.json`).
- [ ] ◐ **Autopista sin mediana en muchas zonas** (Jonay, 25-nov: «muchas zonas no tienen mediana entre los dos sentidos de la autopista, eso no puede pasar… debe haber una mediana con un separador de hormigón como ya hay en algunas zonas»; captura en X −1199, Y −17, Autopista del Norte, San Benito: los dos sentidos separados solo por la doble raya, y la calzada de la derecha sin líneas de carril): toda la autopista (y las autovías) con mediana y New Jersey de punta a punta, abierta solo donde de verdad hay paso.
  - Así debe quedar (Jonay, 25-nov, «¿ves? aquí sí hay mediana»): X −867, Y 151, Autopista del Norte en San Honorato: New Jersey de hormigón entre los dos sentidos, cada calzada con sus carriles y sus líneas de borde. Es la referencia para el resto.
  - Regla general: `buildMedians` (`04_world.js`) pone el New Jersey solo donde encuentra las dos calzadas a la distancia que espera (`runs`); donde los sentidos van pegados o con otro ancho (tramos en trinchera, tramos con el ancho viejo, cambios de ancho) no lo pone. Hacer una sonda que recorra cada tramo de autopista y autovía y diga qué metros tienen mediana (`MEDIANS`) y cuáles no, con el motivo; luego, la regla: si el otro sentido va pegado, separar las calzadas lo que mida la mediana real y poner el New Jersey en medio.
  - Regla (Jonay, 25-nov): «la mediana es para la autopista; en carriles internos de dos sentidos no hay mediana más que líneas… a no ser que haya una plaza, jardinera, el tranvía y cosas así». En la 1.4.50 las isletas urbanas (las medianas de tipo 1 de `buildMedians`) ya son solo pintura, y no se pintan junto a una calle hundida, un túnel o un puente.
  - (25-nov, sonda `sonda_medianas.py` y foto en X −1215, Y −40) En San Benito sí hay New Jersey en la lista (`MEDIANS`, a 5 m), pero en la foto no se ve: las dos calzadas van pegadas (las dos líneas de borde juntas). Mirar si se dibuja enterrado (trinchera DEP) o a otra altura.
- [ ] ◐ **Avisos de Jonay jugando la 1.4.50** (25-nov, capturas en `docs/referencias/jonay_1450/`): lo que no entró en la 1.4.51:
  - Lora Tamayo (X 192, Y 834): «es de dos carriles, no de uno, por eso te sobra tanto espacio a la derecha». En la 1.4.51 los carriles del OSM vuelven a leerse bien (llevaban desde la 1.1.1 descolocados) y salen 2: comprobar en el juego.
  - Camino San Bartolomé de Geneto (X 336, Y 2126): «toda la vía es de doble sentido, no tiene delimitados los sentidos»: en el juego sale de un sentido con flecha. Mirar el sentido de esos tramos en el OSM (puede que estén mal) y, si es así, una lista de calles de doble sentido medidas por Jonay como `ROAD_REAL`.
  - Pasos y puentes mal unidos (X 80, Y 1309, Camino San Bartolomé de Geneto en Cercado Mesa: «no está ni unido el puente, ahí hay que rehacerlo»): va al repaso de puentes y túneles uno a uno.
  - Calles más estrechas de lo necesario (C. Arzobispo Elías Yanes, X −1457, Y −334: «si sobra espacio puedes darle un poco más, siempre dentro de las normas… y además tiene aparcamientos a la derecha»): `narrowToGap` toma el 10 % más estrecho del hueco entre fachadas y no pasa del ancho viejo; con aceras de 1 m sobra sitio. Regla: si sobra, la calle crece hasta la norma con aparcamiento (5,8 + 2,2 m de un lado; 3,2 + 2,2 de un sentido) antes que ensanchar aceras. (v1.4.52: hecho en `narrowToGap`; falta verlo en el juego.)
  - La calle delante del pabellón Juan Ríos Tejera tiene aparcamiento a la izquierda (Jonay); no sale.
  - [x] v1.4.52 Que los coches frenen más (el tráfico frena con 5 en vez de 3).
- [ ] ◐ **Calle Teobaldo Power (X −788, Y −461): una nave gris se mete cada vez más en la calzada** (Jonay, 1-dic, v1.4.66, captura en la conversación: «empieza a mitad del edificio frente al del Blanco y avanza hasta el final de Teobaldo Power metiéndose cada vez más… diría que es el Mercadona o un muro; ahí realmente hay un solar detrás de un muro y luego algunas casas»). Es el edificio #1281 (2.550 m², 2 plantas, estilo nave), con un lado en diagonal a la calle. Investigado el 1-dic: la calle mide 3,2 m (norma de un solo sentido, `WIDEN2`), no la estrecha `narrowToGap` (probado: solo contar fachadas paralelas no cambia nada aquí; deshecho), y con 3,2 m no lleva aparcamientos; el asfalto ancho de la captura es otra cosa (¿el aparcamiento del supermercado de OSM, o la calle pintada más ancha que su `r[2]`?). Falta: foto desde arriba con la tarjeta y ver qué pinta ese asfalto; y que la nave (o el muro del solar) quede donde la realidad.
- [ ] ◐ **Autopista del Norte en X −749, Y 248: dos calzadas superpuestas, un muro en medio y un «foso» redondo al lado** (Jonay, 1-dic, v1.4.65; capturas `docs/referencias/jonay_1465/autopista_cruce_X-749_Y248.webp` y `foso_redondo_X-795_Y208.webp`): en el cruce hay dos carreteras una encima de otra y el coche se descuelga (media rueda hundida); más adelante sale un muro en mitad de la autopista que se puede atravesar, y al otro lado (X −795, Y 208) se ve un hueco redondo hundido con muro de piedra alrededor, en una zona que no tiene nada especial. Jonay: «averigua qué ha pasado para evitarlo en el futuro». Para el repaso de túneles y puentes; buscar la regla que lo produce y pasar una sonda por todo el mapa.
  - Causa (1-dic, `sonda_cortes_en.py -790 211`, `sonda_calles_en.py`, `sonda_perfil.py`): el ramal de enlace sin nombre (calle 3486, de X −715, Y 296 a X −793, Y 209) es entero una trinchera (TCUTS grupo 80, radio 7,9 m), y el tramo de autopista de al lado también (grupo 82). (1) Los cortes acaban en redondo y este acaba con toda su profundidad en el nudo donde el ramal se une a la autopista: un círculo de ~8 m excavado 2,9 m en mitad de la autopista, con su muro (el «foso» y el muro que se atraviesa). (2) En X −749, Y 248 los ejes del ramal y de la autopista están a 7,2 m, menos que la mitad de sus anchos (10,6 m): el corte del ramal se come el borde de la autopista y la rueda cae dentro.
  - Regla a arreglar: un corte tiene que perder la profundidad hasta 0 antes del nudo donde su calle se une a otra que no va en corte, y no puede excavar dentro de otra calzada. Sonda para todo el mapa: cortes que acaban a fondo en un nudo compartido o que pisan otra calzada.
  - v1.4.89 (Jonay, 3-dic: «arregla también lo del bloque que aparece en medio de la autopista»): `depthJoinCaps` (`04_world.js`): un extremo de calle hundida no llega a un cruce más hondo que la calle más alta que se une allí (rampa del 12 %): 7 extremos corregidos en el mapa (`sonda_fondos_cruce.py`). **Este sitio no queda arreglado**: el ramal y la autopista son cortes de los corredores (grupos 80 y 8143, `04c_corredores.js`, con su propio fondo): en el nudo (X −793, Y 209) el fondo del ramal está a 6,1–6,4 m y el de la autopista a 7,0 m, y el final redondo del corte del ramal (radio 7,9 m) sobresale de la calzada (foto `sitio_-795_208_360.jpg`, el semicírculo). Falta: que los cortes de los corredores que se unen en un nudo compartan el fondo ahí y que el final de un corte no salga de las calzadas. Para el repaso de túneles y puentes.
- [~] ● v0.78.0 (muros de la trinchera de basalto oscuro) v0.72.0 (rotonda partida en trinchera con dos túneles de bóveda bajo la TF-5, accesos en rampa, chalets de Guajara; mirar las fotos `grandes_tf13_*`) **TF-13 / Cam. San Bartolomé de Geneto / Urbanización Guajara** (junto a la TF-5, Museo de la Ciencia y el
      Cosmos): la zona está «fatal». Real: la TF-13 baja en trinchera con muros de piedra y pasa bajo la TF-5 por dos
      túneles de bóveda que salen a una rotonda partida; vía de servicio «C. dos Autopista Parl.», Cam. San Bartolomé
      de Geneto en curva, Urb. Guajara (chalets de tejado rojo), Plaza Drago de Antares, C. Lira / Hércules / Habaneras,
      Cam. La Hornera con el Museo de la Ciencia y el IAC. Fotos en `docs/referencias/tf13_geneto/`.
- [ ] ● **Ampliar el mapa por el sur, por la Carretera General de La Cuesta, con su tranvía** (Jonay, 27-oct; 10 capturas
  de Street View en `docs/referencias/la_cuesta_tranvia/`): al menos 300 m más al sur, paralelo a la Carretera General
  La Cuesta, con el tranvía por el centro (vía sobre césped, postes de catenaria, parada «La Cuesta» con marquesina).
  Viene saliendo de un túnel (bajo el puente de la autopista, junto al Hospital Universitario) y termina en La Cuesta.
  - En las fotos: calzada de un carril por sentido a cada lado de la plataforma del tranvía, cruces con «prioridad
    tranvía», gasolinera DISO (nº 108), naves y el Lidl hacia el final.

### Coches y tráfico

- **Revisión de todo lo que pesa en los FPS con técnicas probadas** (Jonay, 29-nov: «revisando técnicas disponibles que hayan por ahí creadas… reusar lo que existe y sabemos que funciona… estando en vanguardia»). Medir primero dónde se va el tiempo (CPU: animación de esqueletos, física, tráfico; GPU: draw calls, sombras, triángulos). Luego contrastarlo con la documentación de three.js/WebGPU y lo que usan otros juegos de mundo abierto: BatchedMesh e instancing por zonas, LOD e impostores, oclusión, animación de multitudes horneada en texturas (VAT) en vez de esqueletos por persona, y sombras en cascada. Va junto a lo de más tráfico: Jonay acepta bajar la distancia de dibujo y agrupar mejor las zonas para compensar.
  - **Hecho en la 1.4.58**: perfil de CPU con WebGPU (`tests/herramientas/perfil_cpu_gpu.py`, con three sin minificar). Recalcular matrices dejaba de saltarse lo congelado desde three r187 y la escena se recomponía entera: de 23.425 a 1.824 objetos por fotograma. Los coches lejanos miran el suelo 1 de cada 3 fotogramas. En la RX 6600 a 1080p en alta, de 52–55 a 62–66 FPS con 36 coches.
  - **Siguiente, por peso en el perfil**: (1) enviar cada objeto dibujado, ~33 % de la CPU: menos objetos con BatchedMesh e instancing para coches y piezas sueltas, y más ciudad en BundleGroup. (2) La sombra del sol, ~15 %: se redibuja entera cada fotograma; cachear lo estático (`sun.shadow.autoUpdate = false` y `needsUpdate` cuando se mueve el sol, que va a saltos de 2 m) y dibujar cada fotograma solo coches y gente. (3) Decidir qué se ve, ~12 %: 12.400 hijos directos de la escena; agruparlos por trozo de ciudad para descartar trozos enteros. (4) BatchedMesh `perObjectFrustumCulled`, ~4 %.
  - *Aparcado (Jonay, 30-nov: «lo de agrupar parece que no hace falta ya»)*: con 64–70 FPS no hace falta por ahora reducir más las llamadas de dibujo. Queda el desglose por si se retoma.
  - **1.4.59**: la sombra solo repite las celdas grabadas de su zona (de 3,6 a 2,5 ms). Desglose de llamadas de dibujo (`tests/herramientas/sonda_llamadas_gpu.py`, casco a pie, ~1.300 en la pasada principal fuera de los bundles): ~260 InstancedMesh de detalle (mobiliario por trozo: agruparlos por tipo en celdas de 250 m o meterlos en bundles por nivel de LOD), ~350 trozos de ciudad que el LOD enciende y apaga fuera de los bundles, ~190 mallas sueltas, ~145 piezas de gente (pelo, ojos), ~55 sprites (instanciarlos) y ~6 por moto (unir sus piezas por material).

- [ ] ◐ **Las motos necesitan más dirección a baja velocidad.** Aumentar el giro al maniobrar despacio y comprobar el radio de giro en scooters, motos de calle y deportivas. Mantener el giro suavizado a alta velocidad.
- **Poco tráfico y casi ninguna moto** (Jonay, 29-nov: «me da la sensación que hay pocos coches circulando… me costó mucho encontrar una moto»). Hoy circulan 24 vehículos en alta (17 media, 11 móvil, 10 baja; `Q.traffic`, 01_core.js) en un radio de ~400 m, y las motos son el 15 % (`trafficModel`): 3–4 motos. Propuesta: tras unir cuerpo y ropa en una malla (menos draw calls), subir el tráfico (p. ej. 36 en alta) y las motos al ~25 %, midiendo FPS antes y después.

- [x] v1.4.47 (apoyados en el asfalto dibujado, `carSurfAt`) **Coches aparcados enterrados** (Jonay, 23-nov, X 1859, Y 3117, junto a la Autopista del Norte en Ofra, captura «otro enterrado»): un coche aparcado en el borde de la calzada queda con las ruedas y parte de la carrocería metidas en el asfalto. Mirar la altura a la que se ponen los aparcados (`buildParked`, `07_vehicles.js`) frente a la calzada dibujada en las vías con tablero o ensanche (la misma causa que el coche que se hunde o flota).
- [x] v1.4.47 (motos quitadas del tráfico hasta hacerlas en Blender) **Moto sin conductor en la calzada** (Jonay, 23-nov, X 1649, Y 1271, Calle Las Nieves, captura: una vespa amarilla parada en mitad del carril, de pie, sin nadie): mirar si es una moto del tráfico cuyo piloto se cayó o bajó (choque, atropello) y se quedó ahí, o una aparcada mal puesta; que el piloto vuelva a subirse o que la moto quede tumbada/apartada y desaparezca al rato.
- [ ] ● **Física: baches, saltos y vuelcos** (Jonay, 23-nov: «también hay que ver las físicas: si coges un bache, que pueda incluso volcar»): hoy el coche sigue el suelo sin cabeceo ni balanceo de verdad. Suspensión simple por rueda (cada rueda mide su altura y empuja), cabeceo y balanceo, saltos en cambios de rasante y vuelco si se pasa de cierto ángulo (con «R» para enderezar, que ya existe). Es un cambio grande de `Car.physics`: probar con las pruebas de conducción (túneles, puentes, persecuciones).

- [~] ◐ **Trazada y obstáculos de rivales** (Jonay, 18-nov): abrirse antes del vértice y esquivar aparcados y contenedores. El giro progresivo queda resuelto en 1.4.24. La prueba de evasión aún falla con un contenedor y bloquea una ruta real en X 32, Y 248.
  - Jonay, 19-nov, «Atraco en la farmacia»: el fugitivo sigue lento, entra en curvas con giros que parecen de 90° y atraviesa aparcados. Reproducir el tramo en coche de esta misión: revisar la reducción de velocidad por distancia al jugador, la entrada a los cruces y el paso junto a aparcados.


### Sonido de los vehículos

- [~] ◐ v1.4.84 (fanfarria propia de logro; tonos de móvil a elegir en Opciones: clásico, marimba, timple y vibración; falta que Jonay elija) **Sonido de los logros y del móvil** (Jonay, 2-dic: «el sonido de los logros es parecido al del móvil, un pitido; me gustaría más una musiquita estilo la de misión completada pero distinta; y el ruido del móvil no me gusta: sugiéreme varios y elegimos»): una fanfarria corta propia para el logro, y 3–4 tonos de móvil para elegir.
- [~] ● v1.4.83 (14 motores sintetizados en bucles —gasolina 4, 3 cil., GTI turbo, 6 en línea, V6, V8, V8 plano, V12, diésel, camión, scooter 2T, bicilíndrica en V, moto de 4— y eléctrico propio; cada modelo el suyo por categoría; Freesound fuera; falta que Jonay los oiga jugando y retocar) **Sonido de motor hecho por Claude, por modelo** (Jonay, 2-dic, 1.4.80: «los ruidos de coche son una birria… tanto trabajo para nada… haz los sonidos tú mismo para coches y motos, tú eres capaz, no es un sonido tan difícil; haz varios según modelos para que se acerquen a la realidad»): dejar las grabaciones de Freesound (`assets/motor/`, `MOTOR_REC`) y sintetizar cada motor (explosiones por cilindro según el régimen, número de cilindros y su orden, escape, admisión y carga; ralentí irregular; cambio de marcha): utilitario de 3–4 cilindros, diésel, deportivo de 4 en línea, V8, guagua y camión diésel, scooter de 2 tiempos, moto de 2 cilindros y de 4. Hacerlos como bucles generados al cargar (o en tiempo real con Web Audio) y probarlos con Jonay uno a uno. `10e_motor.js`.

- [~] ● v1.4.68–1.4.70 (motos y coches con grabaciones; falta que Jonay lo escuche y diga, y los coches de alrededor —NEAR_ENGINES— siguen sintetizados) **Motor con grabaciones reales (bucles por régimen de giro)** (Jonay, 1-dic: «me gustaría incorporar sonido a coches y motos, original de motos reales… o al menos que se acerque; el actual no me gusta mucho»): hoy el motor es sintético (`10e_motor.js`: osciladores a la frecuencia de encendido y ruido filtrado). Plan: por cada tipo de motor, bucles cortos grabados a revoluciones fijas (ralentí, ~2.000, ~4.000, ~6.000, corte), con gas y sin gas; el juego mezcla los dos más cercanos a las rpm de la caja de cambios que ya hay y ajusta el tono. Se quedan del sintetizador el turbo, los petardeos y las ruedas.
  - Grabaciones de Freesound con licencia CC0 (o CC-BY, citando al autor en los créditos), recortadas en bucle y en `.ogg`: ~2–3 MB en total. Los nombres siguen siendo parodias; el sonido no lleva marca. Jonay elige por el oído entre candidatas antes de meterlas.
  - (1-dic) Candidatas bajadas y analizadas con `tools/sonido/analizar_motores.py` (frecuencia de encendido, tramos estables, saturación y ruido): 11 elegidas en `E:\Claude\GTA La Laguna\Sonidos\freesound\` (Harley Sportster, Honda CB400, Kawasaki ZX6R, Vespa PX 200, Renault 19, Mustang 1985, superdeportivo, 4x4 diésel, camión y guagua) con autor, enlace y licencia en `fuentes.tsv`; 11 descartadas y borradas. Son las muestras de alta calidad de Freesound (el navegador integrado no deja descargar los originales). Si se usan, van en los créditos (Jonay).
  - Orden: primero las motos (scooter 125, bicilíndrica en V, tetracilíndrica deportiva), con el interruptor `?motorsintetico=1` para comparar; luego los coches (utilitario, diésel, V8, camión).


### Casas, personaje y vida social

- [~] ◐ v1.4.81 (prendas por modelo —camiseta, tirantes o sin mangas; pantalón largo, falda o corto; zapatillas, tacones o zapatos— según chica o chico, también en las tiendas de ropa; panel en la mitad derecha que crece con la pantalla y el personaje en el centro de la izquierda; faltan los modelos nuevos de Codex) **Creador: ropa por modelos, a media pantalla** (Jonay, 2-dic: «queda todo muy apelotonado; pon que se pueda cambiar también la ropa entre camisetas y faldas según si es chica o chico, y los zapatos o tacones; usa más espacio, la mitad de la pantalla, y a la izquierda se vea el PJ… y en las tiendas lo mismo: se podrá elegir modelos de ropa que iremos creando, no solo colores»): elegir prenda (modelo) además del color: arriba, abajo (pantalón, falda) y calzado (zapatillas, tacones), con las del vestuario que ya hay y las que vengan de Codex; el panel ocupa la mitad derecha (crece con la resolución) y el personaje se ve a la izquierda.
- [x] v1.4.81 (y el femenino en los textos: `CHAR_FEM`, lista cerrada revisada texto a texto) **El texto de inicio dice «AYOZE «EL CHOPA»» aunque elijas otro personaje** (`startNewGame`, 13_main.js): usar el nombre elegido. Y «junto a el Café» → «junto al Café» (los textos de «Siguiente:»).
- [x] v1.4.47 **Ventanas que parpadean en la casa del Linguini** (Jonay, 23-nov, X 1991, Y 1265, C. Tacoronte 67, tres capturas: «hace cosas raras, las ventanas según el ángulo en que lo mires producen flicks»): en los cristales de las ventanas de la fachada (y en la reja de ventilación del garaje y la de la ventana baja) sale un rayado/moteado que cambia con el ángulo: parece un cristal y la pared en el mismo plano (z-fighting) o el reflejo de la pintura con granito. Mirar `05p_casas.js` (casa del garaje) y separar el cristal de la pared o quitar lo que se pinta encima.
- [~] ◐ v1.4.53 (soportal en toda fachada de 2,5 m o más; sin muros de solares; falta que Jonay lo recorra y mirar la altura en X −109) **Av. de La Trinidad: el corredor bajo los edificios, sin muros ni divisiones** (Jonay, 25-nov, X −125, Y 168 y X −109, Y 140: «la Trinidad no debería tener muros, y el hueco bajo los edificios no tiene muros dividiéndolo; es como un túnel continuo… X −109 tiene poca altura… encima el muro se atraviesa»): los soportales de la acera de los impares como un solo corredor continuo, con la altura real, sin tabiques entre edificios. En la 1.4.51 los muros de solares ya no se ponen en la Trinidad.
  - (Jonay, 25-nov, foto de la 1.4.53 desde X −100, Y 100 mirando a X −109, Y 140: «yo sigo viendo una división ahí»): un edificio de la fila sigue sin soportal y su fachada con escaparate corta el corredor. En `trinidadArcadeEdges` (`05u_trinidad.js`) se descarta una fachada si no es casi paralela a la avenida (`par < 0.9`) o si el edificio no tiene fondo (`deep < D + 0.8`; contador `TRI_ARC.shallow`). Regla a hacer: en la acera de los impares, todo edificio de la fila lleva soportal; si no tiene fondo, el soportal con el fondo que tenga (o la planta baja entera abierta); y la fachada algo girada, también.
- [x] v1.4.52 (7,6 m y recortados donde entran en el edificio; falta verlo jugando) **Pasajes Teide y Aguere: el doble de anchos y portales a ras de fachada** (Jonay, 25-nov, X −199, Y 17: «los portales de entrada del pasaje Teide y Aguere, y si hay más, los demás, deben ir a ras con las otras fachadas; no sé por qué sobresalen e invaden la calzada; el Pasaje Aguere es el doble de ancho, y el Pasaje Teide también»): `05x_pasajes.js`.
- [ ] ◐ **Muro junto a Sastrón (o Coco) en X −166, Y 76** (Jonay, 25-nov: «aquí deberían ir muros, pero cuidado de dejar por detrás a Sastrón y que sea inalcanzable»): cerrar con muro dejando el sitio del personaje por fuera del muro.
- [~] ● v1.4.77 (con E: sofá, nevera, cocinar, ducha, retrete y lavabo, con fundido y texto, salud y tiempo; la compra para la nevera en los súper, 3 comidas por 15 €; falta sentarse de verdad con animación, y el armario para cambiarse de ropa) **Vida en casa: usar las cosas** (Jonay, 3-nov: «que permita sentarte, dormir, usar el baño, lavarte, ducharte, hacer
  caca/pipí, cocinar, comprar cosas en supermercados para meter en la nevera que luego comer para recuperar salud y esas
  cosas, no solo jugar a la consola»): con E junto a cada mueble: sentarse (sofá, sillas), dormir (pasa el tiempo hasta la
  mañana y guarda partida), retrete, lavabo, ducha, cocinar. Compra en los supermercados (parodias que ya hay): los
  productos van a la nevera de tu casa; cocinar o comer de la nevera recupera salud (más que la comida de la calle y más
  barato). Cada acción con una animación sencilla o un fundido a negro con texto gracioso.
- [~] ● v1.4.80 (la casa de Viana con patio —limonero, macetas, banco y cielo— y el ático del Adelantado con terraza, piscina, jacuzzi y tumbonas, cada uno con su E; San Agustín un poco más grande con estantería. Falta: más habitaciones en las caras, y llevar allí a los ligues cuando haya amigos y pareja) **Recrear todas las casas según su precio** (Jonay, 3-nov: «las otras casas tienen más habitaciones, patio, etc.
  según su calidad; hay que recrearlas todas; la más cara debe tener una piscinita con jacuzzi donde invitar a tus ligues»):
  cada casa de la inmobiliaria con su plano (más habitaciones, patio, terraza…), y la más cara con piscina pequeña y
  jacuzzi.
- [ ] ● **Hacer amigos y pareja** (Jonay, 3-nov: «habrá que hacer una forma en el juego para que puedas hablar con NPC
  chicas o, si el jugador lo prefiere, chicos, para ir haciendo amigos que pueden llegar a ser novios si les complaces en
  minimisiones»): conversación con algunos NPC con nombre, elegir en opciones si te interesan chicas, chicos o ambos,
  medidor de amistad que sube con minimisiones (llevarle algo, acompañarle, una cita en un bar, una carrera…), y al
  final pareja; se le puede invitar a casa (el jacuzzi). Sin contenido sexual explícito (fundido a negro, como los GTA).
  - Pubs y bares de copas para conocer gente (Jonay, 3-nov: «habrá que hacer pubs donde te puedes relacionar»): unos
    cuantos locales de noche con interior (barra, mesas, pista, música de la radio), abiertos de noche, con gente con la que
    hablar; ahí empiezan la mayoría de las amistades y las citas.
  - Niveles de la relación (Jonay, 3-nov: «un sistema de amistad con estos ligues que te permita acabar siendo novios e
    invitarlos de party a tu jacuzzi o casa cuando tengas»): conocido → amigo → cita → pareja, con su medidor (sube con las
    minimisiones y las citas, baja si les fallas). Desde amigo se les puede invitar a casa; con casa propia, organizar una
    fiesta (varios amigos, música, el jacuzzi en la casa cara). Se ven en el diario con su nivel.
- [~] ● v1.4.69 (fase 1: creador con cuerpo, complexión, piel, pelo, barba, altura, ropa por colores, nombre y apodo; guardado en la partida; los textos con el nombre. Falta: la concordancia de género en los textos, prendas además de colores, la banda en femenino, los minijuegos 2D con jugadora; nombre femenino por defecto «Nayra», provisional hasta que Jonay elija) **Crear tu personaje al empezar** (Jonay, 3-nov: «un generador de personaje inicial que permita sexo masculino y
  femenino y elegir entre los distintos cuerpos que ya tenemos para los NPC, así como poner barba, tipos de pelo, etc.»):
  pantalla al empezar partida con cuerpo de hombre o de mujer, complexión (las que ya tienen los NPC), cara, pelo, barba,
  color de piel y ropa, y la altura (solo se elige aquí).
  - Nombre (Jonay, 3-nov: «el nombre es el que elijas, pero se propone El Chopa o La Chopa; esto lo podrás cambiar»): campo
    de nombre que viene relleno con «El Chopa» o «La Chopa» según el cuerpo elegido, y se puede cambiar (también después,
    en opciones). Todos los diálogos, la pelea 2D («EL CHOPA») y los textos usan el nombre elegido y el género (él/ella,
    -o/-a), así que hay que pasar los textos de las misiones a plantillas.
  - Banda en femenino (Jonay, 3-nov: «si es personaje femenino, los amigos de la banda son chicas, con nombres parecidos a
    los actuales pero femeninos, sin que queden raros; por ejemplo Coco no me gusta que sea Coca porque parece la droga,
    pero se puede poner otro fruto y cosas así»): cuerpos de mujer para Boca Papa, Rayco «El Blanco», Coco y los demás de
    la banda, y nombres propios. Elegido por Jonay (3-nov): Boca Papa → **La Papita**; Coco → **Ana la Rana**.
    Propuesta pendiente de confirmar: Rayco «El Blanco» → Yaiza «La Blanca». Hacer la lista completa de personajes de la
    banda con su versión femenina antes de tocar textos.
  - (Jonay, 1-dic: «con los cuerpos que tenemos, más los pelos, barba, femenino o masculino… se puede avanzar relativamente
    rápido»): el creador usa lo que ya hay (complexiones de Blender por talla, pelos, barbas, tonos de piel y de pelo, ropa
    del vestuario) con todas sus combinaciones, la altura entre los límites y el nombre. El Chopa es lo de por defecto si no
    se cambia nada. Todo queda guardado en la partida: al cargar sale ese personaje, no el Chopa, y los diálogos que lo
    nombran usan su nombre y su género.
  - Minijuegos 2D: el Chopa es jugador de baloncesto y de fútbol; si es mujer, una jugadora de baloncesto basada en la de
    Guanche Warriors (la misma base del baloncesto) y una jugadora de fútbol 2D nueva. Los jugadores de fútbol 2D también
    distintos entre sí (calvo, rubio, moreno…). En el juego de selecciones de la consola, tonos de piel variados en cada
    selección según su plantilla real (Jonay: «Francia, por ejemplo»), cambiando los tonos de los sprites que ya hay.
- [~] ● v1.4.79 (peluquerías y barberías: pelo y barba, 25 €; tiendas de ropa: camiseta, pantalón y zapatillas, 40 €; gimnasios: complexión, 120 €; con el creador del principio, solo con lo de cada local, pagar o salir sin cambiar; `12o_aspecto.js`. Falta: las clínicas —cuerpo y retoques—, por hablar con Jonay, y que el gimnasio cueste tiempo) **Cambiar de aspecto en la ciudad** (Jonay, 3-nov: «usando esto tendremos barberías donde cortarte el pelo a nuevo
  look, clínicas de cambio de sexo, operaciones estéticas, liposucciones y gimnasios donde podrás cambiar tu cuerpo; la
  altura solo se elige al principio, el resto es modificable»): barberías/peluquerías (pelo y barba), clínica (cambiar el
  cuerpo de hombre a mujer o al revés, y retoques estéticos), clínica de liposucción y gimnasios (más fuerte o más
  delgado, con el tiempo y con dinero). Todo con el mismo editor del personaje inicial, con precio y parodia en el nombre
  del local; tratarlo con respeto (sin chistes a costa de nadie).

### Mobiliario urbano y objetos rompibles

- [~] ◐ v1.4.82 (casa hasta 4 m detrás = casa retranqueada, no solar: sin muro en la Calle Adelantado; el muro que acaba junto a una casa retranqueada sigue hasta su fachada; falta el trozo de la esquina con la calle de al lado y verlo jugando) **Muros: el trozo que une la esquina con la casa, y a ras de la casa** (Jonay, 2-dic, de noche, Calle San Antonio X −587, Y −294 y X −632, Y −243, capturas: «aquí te sigue faltando el trozo de muro que une la esquina y la casa, que impide pasar… y los muros deberían ir a ras con la casa para completar huecos, no dejar eso entre la casa y el muro»): la tapia de los solares va por la línea de 1,5 m dentro de la acera (`cascoSolares`, 05y_muros.js) y no por la línea de las fachadas: entre la casa y el muro queda un escalón y un hueco por el que pasar. Regla: el muro de un solar sigue la línea de fachada de las casas vecinas y empalma con ellas.
  - (Jonay, 2-dic, de noche, Calle Adelantado X −746, Y −363, captura: «¿y aquí por qué hay muro? Hay que revisar la regla: ahí hay casas detrás; los muros eran para tapar huecos»): la regla mira si hay edificio solo a 1,2 m por detrás de la línea del muro (`solarWhy`); unas casas retranqueadas un par de metros cuentan como solar y se tapian por delante. Regla: si hay casa hasta ~4 m detrás, no es un solar.
- [~] ◐ v1.4.76 (regla nueva: el solar de esquina, de la última casa a la calle de al lado, de 15 a 80 m, también lleva tapia: sale el muro de San Antonio y 745 más, 24 km, solo en lo denso; **que Jonay vea las fotos** `tests/shots/muro_esquina_*.jpg` (`foto_muros_esquina.py`) y diga si sobran; falta el muro de piedra con grafitis en vez de cal y buscar los que sobran: `sonda_muros_calle.py X Y` dice por qué pone o no muro en cada punto de una calle) **Los muros salen donde no van y faltan donde sí hay** (Jonay, 1-dic, v1.4.66: «la regla de tapar zonas con muros está haciendo cosas raras en algunos sitios, poniendo muros donde no debe y no poniendo donde sí hay, como la calle San Antonio»): en el primer tramo de la Calle San Antonio (X −613, Y −274) hay un muro de piedra largo con grafitis a la izquierda y no sale. Revisar las reglas que ponen muros (`inicioTapias` de las manzanas troceadas en `05y_muros.js`, los muros y vallas de OSM cortados en las calles, `catastro_add.py`), con una sonda de muros por todo el mapa y fotos de los sitios dudosos.

- [x] v1.4.47 (mancha pegada al asfalto; ventanas con tono y variación) **Luz de las farolas rara: los pies iluminados y como niebla** (Jonay, 23-nov, de noche en la Calle Maya, X −757, Y −263 y X −754, Y −261, dos capturas: «la luz de farolas está rara, se ven los pies ahí iluminados y como si fuera niebla»): bajo cada farola hay una mancha de luz en el suelo que se ve como una niebla blanca plana, que corta a la gente por los pies (los pies quedan iluminados y el resto del cuerpo a oscuras) y no ilumina las fachadas ni los coches. Mirar cómo se hace esa luz (mancha pintada en el suelo, aditiva, frente a luces de verdad) y que ilumine también lo que está de pie cerca, o suavizar la mancha. En las mismas capturas, las **ventanas encendidas de noche** son rectángulos blancos planos, sin nada dentro ni color cálido: darles un tono amarillento y algo de interior (cortina, degradado).
- [~] ◐ v1.4.54 (luces reales en las 8 farolas más cercanas, blanco cálido, fundidas al cambiar; falta que Jonay lo vea de noche) **La luz de las farolas sigue cortando el coche y es muy amarilla** (Jonay, 25-nov, de noche, X −212, Y −384, junto a la iglesia: «la luz de la farola sigue cortando el coche, no tanto pero sigue… ¿por qué no es más como la de los faros? Menos amarilla»): la mancha de luz del suelo (la de la 1.4.47, pegada al asfalto) ilumina el suelo y la parte baja del coche, y el resto del coche queda negro: se ve el corte. Y el color es naranja fuerte.
  - Regla: que la luz de las farolas sea como la de los faros (luz de verdad que ilumina lo que tiene delante, también de pie: coches, gente, fachadas), con un blanco cálido suave en vez de naranja; si no se puede una luz real por farola (son cientos), una luz de verdad solo para las farolas cercanas a la cámara (las 4–8 más próximas) y la mancha del suelo, más tenue, para las demás. Ver también «Reflejo de las farolas en la chapa».

### Gente de la calle

- [x] v1.4.82 (`pedInHole`: nadie entra en un hueco del suelo salvo los de los pasajes) **Gente andando sobre la bajada del aparcamiento** (Jonay, 2-dic, X −98, Y 49, captura: «otro caminante sobre la nada»): un peatón cruza por encima de la rampa del aparcamiento de la Trinidad, a la altura de la calle, sobre el hueco. Regla: los caminos de la gente no pasan por la boca de una rampa ni por un hueco (`pedLeg`, `09_peds.js`; `inCut` de las rampas, `05m_parking.js`).


- [~] ◐ v1.1.1 (fuera de las vías rápidas y de la otra calzada; falta cruzar solo por los pasos) **La gente no debe andar por la calzada ni por las autopistas** (Jonay, 3-nov, Autopista del Norte X −2517,
  Y −230, captura de noche con gente andando entre los carriles: «no debería haber NPC caminando por las autopistas ni por
  las calles en general; deberían buscar las aceras de los laterales para sus rutas»): los peatones van por el centro de
  la vía del OSM. Que caminen por la acera de un lado o del otro (desplazados medio ancho de calzada + ~1,5 m), que
  crucen solo en los pasos de peatones o en los cruces, y que no se generen ni anden por autopistas, autovías, enlaces
  ni la Vía de Ronda (sin acera). `09_peds.js` (rutas) y `WALKG` (`11_hud.js`, quitar de ahí las vías rápidas también
  para la gente).
- [x] v1.4.47 (aparecen fuera de la vista o a más de 110 m) **La gente aparece de golpe en calles largas** (Jonay, 23-nov, captura en la Calle Obispo Rey Redondo, X −351, Y −244: «en calles largas así, con visibilidad, los NPC van apareciendo de golpe haciendo POP… no creo que cueste tanto dibujarlos un poco más lejos»): los peatones salen y se esconden a pocos metros en calles rectas y largas. Mirar el radio en que se crean y se dibujan (`actorCull`, `05w_optimiza.js`: `A.dr * distK`, y la versión ligera `humanLoGeo` a 35/70 m) y el reparto de peatones alrededor del jugador; dibujarlos más lejos (la versión ligera cuesta poco) o hacer que aparezcan fuera de la vista, y medir los FPS.
- [ ] ● **Niños por la calle** (Jonay, 3-nov, con una tabla de población: menores de 10 años 8,5 %, mujeres de 10 o más
  46,7 %, hombres 44,8 %; alturas por franjas de 8 cm): las alturas de hombres y mujeres ya salen de su tabla (v1.0.0,
  `realHeight()` en `06a_humans.js`). Lo que falta son niños: el cuerpo base es de adulto y encogerlo no queda bien
  (cabeza y proporciones). Hace falta un cuerpo de niño, propio o de un pack con licencia libre, y decidir qué hacen:
  ir de la mano de un adulto, no cruzar solos, que no se les pueda atropellar ni pegar (como en los GTA).
  - Alturas por edad (tabla de Jonay, 3-nov, % del total): 0–4 años: <120 cm 4,0, 120–127 0,2 · 5–9: 120–127 0,8,
    128–135 1,5, 136–143 1,5, 144–151 0,5 · 10–14: 128–135 0,3, 136–143 0,8, 144–151 1,2, 152–159 1,0, 160–167 0,7,
    168–175 0,2 · 15 o más: 144–151 2,0, 152–159 10,2, 160–167 20,6, 168–175 25,3, 176–183 23,9, 184–191 7,1, ≥192 1,1.
    Imagen en `docs/referencias/poblacion/alturas_por_edad.png`.
  - De 10 a 14 años: el morph «teen» que ya tenemos podría servir, con estas alturas.

### Árboles y vegetación

- [~] ◐ v1.4.46 (árbol de calle rehecho en Blender con ramas y copa de paraguas, y setos nuevos en las jardineras: `tools/blender/arboles_calle_v2.py`; falta repartir los tipos por zonas) **Árboles con copas de bolas simples** (Jonay, 23-nov, viendo las fotos de `tests/shots/sombra_*.jpg` y `gpu_*.jpg`: «juraría que hicimos árboles decentes… ¿de dónde salen esos árboles con copas de círculos tan simples?»): en la Av. de los Menceyes (X 520, Y 1190), en el campo de X −1750, Y −250 y en el cruce de X −259, Y 560 salen árboles de copa redonda de pocos polígonos, no los de Blender de la v1.3.0 (laurel de Indias, palmera, pino, árbol de calle: `DATA.ARB`). Ya salían antes de los cambios de la v1.4.44. Mirar si los planta `scatterTrees()` (`05_scenery.js:165`) con las copas viejas, o si `updateCityLOD` pone la copa lejana (`lo`) demasiado cerca.
  - Jonay (23-nov, otra vez): «hicimos dragos y más tipos de árboles, ahora vuelvo a ver siempre los de copa verde que son un par de círculos… ¿no había más variedad?». Recuento en el juego (v1.4.46, `window.__arb`): laurel 1.384, palmera 1.099, pino 2.194, **árbol de calle 2.974** (copa de 400 triángulos), drago 77 + 54 + 1. La variedad está, pero el árbol de calle es el más numeroso y es el que se ve en todas las aceras del casco; BatchedMesh no cambia los modelos (comprobado con y sin él).
  - Propuesta: rehacer en Blender el árbol de calle (y quizá el laurel) con copa menos «de bolas», y repartir por zonas: más laureles y dragos en plazas y parques del casco, palmeras en avenidas y glorietas, pinos en el monte; el árbol de calle solo en alcorques de aceras estrechas.
  - Origen (23-nov, Jonay: «el árbol de calle es el más feo, no sé de dónde salió ese modelo»): es el `gen` de `tools/blender/arboles_blender.py` (v1.3.0, 10-nov): un tronco y una bola de copa con cuatro bolas pequeñas (`blob`), hecho deprisa a diferencia del laurel, la palmera o los dragos. Opciones: rehacerlo como árbol de calle de verdad (ramas que se abren, varias masas de follaje, 2-3 variantes) o, mientras tanto, poner laureles de Indias en las aceras donde quepan.
- [ ] ● **Barrancos y arbolado con la cartografía real (GRAFCAN / IGN)** (Jonay, 9-nov: «hay muchas zonas que son barranco y están planas… ¿no tienes la cartografía real? ¿y vistas por satélite tipo GRAFCAN para ver zonas con árboles?»): el terreno del juego es una malla de **16 m** (`DATA.H`: 522 × 388 puntos), así que un barranco de 20–40 m de ancho se queda en una hondonada suave o plano.
  - Terreno: bajar el MDT de 2–5 m (LiDAR del PNOA, IGN / GRAFCAN) con una orden nueva del trabajador y rehacer la malla a 4–8 m (o más fina solo en barrancos y bordes de calle, para no hacer el juego mucho más pesado); comprobar después calles, trincheras y edificios, que se apoyan en la altura.
  - Fuentes (9-nov): el visor de IDECanarias es una página que pinta servicios públicos WMS de GRAFCAN: Ortofoto `https://idecan1.grafcan.es/ServicioWMS/Ortofoto?` (10 cm, Tenerife 2025), infrarroja `…/OrtofotoCIR?` (la vegetación sale roja: sirve para encontrar árboles), Modelo de Terreno LIDAR `…/MTL?` (2,5 m, en realidad de superficie, 2011–12) y sombras `…/MDSombras?`. Como WMS dan imágenes, no alturas: para el terreno, mejor el MDT de 5 m del IGN (centro de descargas del CNIG o su WCS INSPIRE). Mirar las condiciones de uso (aviso legal de GRAFCAN, licencia del IGN) antes de usarlo. Herramienta: una orden nueva del trabajador que baje por trozos la zona del mapa.
  - Árboles: con la ortofoto de GRAFCAN (WMS) y la diferencia entre el modelo de superficies y el del terreno (altura de la copa) sacar dónde hay arbolado de verdad y plantarlo (pinar, laurisilva, palmeras en barrancos), en vez de repartirlo a ojo.


- [~] ● v1.3.0 (laurel, palmera canaria, pino, árbol de calle y dragos en tres tamaños, hechos en Blender; faltan los de Lucas Vega tipo acacia/jacaranda, los arbolitos jóvenes de alcorque y colocar los dragos donde están de verdad) **Árboles con más detalle y varios modelos** (Jonay, 19-oct, «no para ya»). Muchas copas son un círculo feo. Fotos
      de Street View de lo que hay en La Laguna:
      - En la Av. de Lucas Vega:
        - árboles grandes de hoja compuesta y fina (tipo acacia o jacaranda), con varios troncos que se abren en «V» y
          una copa irregular hecha de masas sueltas;
        - árboles de alineación más jóvenes, con un tronco recto y la copa alta, ovalada e irregular.
      - **Dragos**: el de Lucas Vega 16 y el de la C. San Agustín 3. Tronco grueso que se ramifica en muchos brazos
        gruesos y la copa en sombrilla de penachos de hojas en punta.
      - Arbolitos jóvenes en alcorque, de tronco fino (San Agustín 3), con hojas otoñales rojizas.
      - **Araucarias** altas, en pisos (Obispo Rey Redondo, la plaza junto al Teatro Leal).
      - Palmeras canarias.
      - Árboles de plaza de copa ancha y redondeada, pero hecha de grupos y no de un círculo (laureles de Indias).
      Hay que hacer varios modelos con troncos ramificados y copas de varios grupos de hojas, y usar el de cada sitio.

### Agente revisor (avisos de mapa)

- [ ] ● **Contrastar avisos de estructuras sobre otras vías** (auditoría de mapa, v1.4.39). El barrido de vallas, muros de parcela, quitamiedos y pretiles de trinchera queda sin cruces detectados. El análisis de caras de puentes y túneles todavía marca 173 solapes candidatos. Revisar su altura y colisión real antes de modificar los tableros. Listado en `tests/shots/audit_obstaculos.json`.
- [ ] ● **Encajar los andenes de La Trinidad y El Cardonal** (v1.4.39). La comprobación evita construir una plataforma sobre la calzada. La Trinidad y El Cardonal quedan con un solo andén hasta revisar la geometría de la mediana y el espacio disponible del otro lado.
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») Relacionado con la Trinidad del 25-nov: Jonay midió 6 m por calzada (dos carriles de 3 m) y 6,5 m de mediana del tranvía; con esas medidas, ver si cabe el segundo andén.

- [ ] ● **Edificios: recortar solo lo que pisa la calzada, sin romperlos** (v1.0.0–1.0.2, deshecho en la 1.0.3; Jonay, 3-nov: «te
  - v1.2.7: las calles ya se estrechan hasta las fachadas en todo el mapa (94 → 58 choques). Quedan 2 críticos y la punta de cinco calles de servicio que entran 2–4 m en el edificio #77 (X −640, Y 955; aparecieron al estrecharlas).
  has cargado demasiados edificios», «los recortes fueron mal, empeoraron mucho», manzanas del casco convertidas en plazas
  en C. el Juego X −259, Y 47 y C. San Juan X −276, Y 102, y un edificio sin paredes en X −191, Y 366). Lo que falló: quitar la
  regla de no perder más de la mitad (con el corte recto, más ancho que la calle donde esta tuerce) y la muesca / el
  recorte por el bordillo (`subtractConvex`, `kerbClip`), que dejan contornos con paredes que faltan. La 1.0.3 vuelve a las
  reglas de la 0.99.8 y deja solo las calles estrechadas al hueco (`narrowToGap`). La idea de Jonay sigue en pie (fachada
  paralela al bordillo, esquinas en bisel, recuperar los quitados), pero con un recorte de polígonos fiable (una librería de
  recorte probada, p. ej. el algoritmo de Martínez o Clipper portado) y una prueba con fotos de las manzanas del casco.

- [ ] ◐ **Revisar invasiones antiguas en el Intercambiador y las calles Orión y Plutón**. Confirmar si siguen los edificios en X −182, Y 793 · X −171, Y 788 · X 616, Y 1510 y X 668, Y 1535.

- [ ] ◐ **Dos edificios de la auditoría 0.69 vuelven a invadir la calzada** (v1.0.0, `prueba_pendientes_faciles.py`; en la
  0.95 estaban a 0 m): X 73, Y 234 (edificio #865, junto a una secundaria del casco, 1,55 m) y X −909, Y −408 (#1357,
  Av. Lucas Vega / Callejón Montaraz, 1,41 m). Volvieron entre la 0.95 y la 0.99.8. La prueba los vigila con un margen
  de 2 m hasta mirarlos.
- [ ] ◐ **Edificios de 50 m² o más que una calle cruza** (v1.0.0; Jonay: «no me gustaría que se fuera nada de más de 50 m²;
  esos casos mirémoslos uno a uno»): 272 que el recorte habría quitado (casi todos porque una calle de servicio o
  residencial del OSM los cruza por el medio y quedaría una tira). Se quedan como estaban. Lista y fotos desde arriba de
  los 60 mayores: `tests/herramientas/sonda_edificios_dudosos.py` → `tests/shots/sonda_edificios_dudosos.txt` y
  `dudoso_NN.jpg`. Para cada uno: pasadizo, quitar la calle (si es un aparcamiento o un patio), recortar o dejarlo.
- [~] ◐ v0.74.0 (rotonda del aeropuerto, árbol de Juan de Vera, poste junto a la TF-13, Heraclio Sánchez) **Auditoría y agente revisor v0.73.0** (13-oct; APTO CON AVISOS; pruebas 9/9 con los 3 tramos de conducción como «conocidos»):
      auditoría: 18 edificios «nuevos» en calzada (varios ya salían antes: X −855 Z 56/70/86 3,4 m, X 1615 Z 3466, X 70 Z 220);
      2 obstáculos nuevos: árbol o farola en **Calle Juan de Vera** (X −149 Z −235: la calle pasó de peatonal a calle con
      coches y el árbol se quedó dentro) y poste en la Autopista del Norte junto a la TF-13 (X 372 Z 1522).
      Revisor (412 s, 68 avisos, 51 nuevos, casi todos en las zonas nuevas): **aeropuerto** — la rotonda acristalada de la
      terminal cae encima de las vías de servicio del lado aire (X −3080 Z 30–50: coches atascados, «flota 1–3 m») y los
      caminos alrededor de la terminal atascan a pie; enlaces junto a Cam. San Lázaro (X −3270 Z −270) siguen flotando
      0,8–1,3 m; Calle Heraclio Sánchez (X −86 Z 232) y un camino junto al tranvía (X −279 Z 583) atascan a pie; quedan
      hundimientos en caminos de la periferia (X 962 Z 2710, 618 −777, 2248 3253). Detalle en `reportes/ULTIMO.md`.
- [~] ◐ v0.73.0 (hundimientos en caminos/aceras, calle que flotaba; quedan texturas «trim» sobre enlaces, atascos, salidas de calzada, edificios sobre caminos y saltos: ver el revisor 0.73) **Agente revisor v0.69.0** (Jonay lo pidió, 13-oct; 6 min en su PC; `reportes/ULTIMO.md` con capturas en `reportes/img/`):
      47 avisos (en la v0.48 eran 130; 39 de aquellos ya no salen). Se hunde a pie 9 (aceras/caminos 0,3–1,1 m bajo el suelo:
      X 151 Z 159, 728 930, 168 717, 225 999…) y en coche 1 (rampa de servicio X 2210 Z 3312, ya apuntada); edificios sobre
      caminos 10 (Pasaje Teide X −176 Z −66, Pasaje Aguere X −212 Z 54, Edificio Beneharo, Camino La Rúa 308…); atascos 8;
      se sale de la calzada 6; objetos flotando 3; texturas cruzadas 3; saltos de altura 3; vuela 3; 1 recorrido sin terminar.
      No tocar hasta que Jonay lo diga.
- [~] ◐ v1.4.49 (Geneto: Jonay la midió, 6,5 m —10 m de la rotonda del Padre Anchieta a la Calle Las Mejoranas— y sin acera donde no cabe; la auditoría 1.4.49 ya no ve ninguna invasión en Geneto. Queda 1 nueva: Camino la Feria, X −244, Y 1738, 2 m, edificio #417) **Auditoría 1.4.48: 12 edificios nuevos invadiendo la calzada** (25-nov, APTO CON AVISOS): casi todos en la Carretera de San Miguel de Geneto (X −320, Y 1179, 1,6 m; X −126, Y 2536; X −155, Y 2314; X −158, Y 2301): carretera de 7 m con edificios del Catastro pegados al borde. Mirar si el ancho real es menor (pedírselo a Jonay) o si el recorte no los alcanza. Lista en `resultados_pc/2026-11-25_1.4.48_local/mapa.md`.
- [ ] ◐ **Calles hundidas o elevadas con el ancho viejo entero** (25-nov, al mirar la Carretera de San Miguel de Geneto; `tests/herramientas/sonda_dep_raise.py`): desde la 1.4.48, `buildRoadsPart1` (`04_world.js`) devuelve el ancho de antes (`wMax`, el ensanchado) a toda calle con un tramo en trinchera, paso inferior o terraplén (DEP/RAISE), para que sus muros no caigan en los carriles. Pero se aplica a la calle ENTERA: 244 tramos, ~32 km (Vía de Ronda a 13 m con doble sentido, Carretera de La Esperanza a 13 m, Av. César Manrique a 10,4 m de un sentido, caminos a 8 m…). Habría que dejar el ancho viejo solo en el trozo hundido o elevado (o hacer los muros con el ancho nuevo) y que el resto siga las normas de «Las calles mandan». Con cuidado (Jonay: «ten mucho cuidado al cambiar el ancho en túneles y puentes»): pruebas `prueba_mapa_reventon_1439_gpu.py` y `sonda_barreras.py`.
  - (25-nov, prueba en la 1.4.50) Quitando esa regla: 0 barreras en la calzada, la `prueba_mapa_reventon_1439_gpu.py` OK y los mismos obstáculos (80) en `audit_obstaculos.py`: los muros se hacen con el ancho de la calle y no se meten en los carriles. Pero los **puentes y túneles** siguen con su ancho viejo y la calle que llega queda más estrecha: escalón en cada extremo del puente (foto de la Carretera de La Esperanza, X −838, Y 1352: puente de 13 m, acceso de 7 m) y en la Vía de Ronda (X 579, Y −754; X 666, Y −1266). Falta decidir con Jonay: estrechar también puentes y túneles a la norma (con sus muros y pretiles), o una transición de 20–30 m del ancho del puente al de la calle. Fotos: `tests/herramientas/dep_pts.json` con `foto_puntos.py`.
- [ ] ◐ **Auditoría 1.4.50: 9 edificios nuevos invadiendo la calzada** (25-nov): Calle Barcelona (X 12, Y 212, 2,9 m), Calle Osa Menor (X 1095, Y 1582, 3,9 m), Calle Osa Mayor (X 1010, Y 1623, 3,6 m), Calle las Américas (X 738, Y 1184, 3,6 m)… Seguramente calles ensanchadas por las reglas nuevas (avenidas dobles a dos carriles por sentido, continuidad entre tramos) sin que el recorte de los edificios las siga en esos sitios. Lista en `resultados_pc/2026-11-25_1.4.50_local/mapa.md`.
- [ ] ● **Agente revisor v0.78.0** (19-oct 16:02, `reportes/revision_v0.78.0_2026-10-19_1602.md`, con capturas): **38 avisos
      (eran 68): 36 arreglados, 14 nuevos, 24 siguen.** Confirma arreglados: Vía de Ronda X 377 Z −268, Travesía
      Andenes X 820 Z 3494, rampa X −495 Z 683, Pasaje Teide, y casi todo lo de San Lázaro / aeropuerto oeste.
      Nuevos para mirar: enlace de autopista X 2210 Z 3588 (atasco y salto de 1,4 m, el coche 1,6 m por encima),
      enlace X 720 Z 3389 (coche 1,9 m por debajo, salto −1,8 m), servicio X 946 Z 2849 (2,5 m por encima), Camino Las
      Estaciones X 516 Z −332 (asfalto flotando 1 m), Camino Madre del Agua X 363 Z −1250 (se sale), Plaza de los
      Remedios X −174 Z −137 (se hunde 0,46 m en algo de madera), Camino La Rúa X 543 Z −909 y servicio X −853 Z 58
      (edificio en la calle), caminos a pie atascados X 674 Z 3460, X −759 Z 512, X −3052 Z 39. Siguen: zona oeste del
      aeropuerto (Carretera General del Norte X −3254 Z −271, enlaces, caminos X −3040…−3162), Heraclio Sánchez X −86
      Z 232, Pista Militar San Roque X 481 Z −307.
- [ ] ● **Agente revisor — tandas pendientes** (`reportes/ULTIMO.md`, con capturas). Hechas: 1.ª tanda (aceras,
      terreno bajo el asfalto, pretiles, calles que suben a las rampas, edificios sobre calles) y en v0.50 enlaces de
      autopista y trincheras (conducción: de 94 a 25 avisos). Quedan:
      - **Aeropuerto** (X −3270, Z −260 y X −2330, Z −240): enlaces que se cruzan a distinta altura; el coche aún va
        ~1,4 m por encima en 3 enlaces, y la auditoría de obstáculos sube de 169 a 200 por pretiles en esa zona.
      - [x] v0.53.0 Andenes del tranvía sobre la calzada: la calle se aparta junto a la parada y los andenes son un
        20 % más pequeños (agente: 0 avisos en las 18 calles de las paradas). Quedan 3 andenes que aún tocan la
        calzada por un extremo (X −147 Z 183, X 281 Z 884, X 2081 Z 3965).
      - Rampa de parking de servicio (X −495, Z 683): empieza 1,1 m hundida sin hueco en el terreno (salto).
      - **Medianas tipo New Jersey** que cruzan carriles en glorietas y enlaces (X 1823 Z 3077, X 5 Z 2330).
      - Calle La Papa (X −948, Z 1484) pegada a una fachada; Calle Timanfaya (X −1251, Z −3) bajo un tablero estrecho.
      - Aeropuerto: 3 edificios aún sobre vías de servicio y caminos peatonales que se atascan (X −3150, Z 0…100).
      - **Informe del agente v0.51** (`reportes/revision_v0.51.0_2026-10-07_0547.md`): 58 avisos en 1.005 vías (21
        arreglados; los 39 «nuevos» son de calles revisadas por primera vez, se comprobó que ya estaban en v0.50).
        Nuevos a mirar: aceras y caminos de Trinidad / Vía de Ronda que se hunden ~1 m (X −174 Z 741, X 381 Z 1076,
        X 465 Z 1160) y 5 aceras que cruzan edificios (X 326–408, Z 823–1060); trinchera de Vía de Ronda (#723,
        X 391 Z 1504, el coche cae 1,7 m); rampa de servicio junto a la TF-5 (#3090, X 2209 Z 3315).
      - **Informe del agente v0.50** (`reportes/revision_v0.50.0_2026-10-07_0145.md`): 75 avisos en 853 vías (82
        arreglados respecto a v0.48). En coche 29 (antes 94); en v0.51 la recomprobación da 14 en coche y 14 de
        superficies (de 30). Quedan además: rampa de servicio hundida sin hueco en el terreno (X −495 Z 683),
        final de tablero bajo donde el coche se para (Vía de Ronda X 377 Z −268, Travesía Sobradillo X 820 Z 3494),
        pasajes peatonales bajo edificios (Pasaje Teide / Aguere:
        el edificio no tiene hueco), aceras y carril bici que se hunden ~0,5–1 m junto a rampas (X 755 Z 1264,
        X 243 Z −352, X −291 Z 2699), un servicio del aeropuerto en una ladera de pendiente imposible (X −3247 Z −359).

### Rendimiento, auditorías y código
- [ ] ⚡ **Auditoría 1.4.90 con Blender abierto: repetir la medida** (3-dic, publicada sin esperar por decisión de Jonay): pintar 10,2 → 15,1 ms y la lógica 1,56 → 2,36 ms, con Blender trabajando a la vez (Jonay: «puede bajar rendimiento porque está usándose Blender»). Bajan los triángulos (1,24 → 1,13 M), la geometría en RAM (113 → 98 MB) y las llamadas (410 → 403). Volver a auditar con el PC libre; si sigue alto, mirar el suelo fuera de los bundles (~1 ms de procesador esperado) y probar `?suelobundle=1`.
- [~] ◐ **Separar datos y minijuegos, y comprimir la radio.** Desde la 1.4.89, las versiones por carpetas reparten los datos entre `mapa.js`, `coches.js`, `motos.js`, `vegetacion.js`, `personajes.js` y `pelea.js`. Los datos se cargan al abrir el juego. Queda estudiar los PNG separados, la carga de cada minijuego al acercarse y la compresión de la radio.
- [ ] ⚡ **Auditoría 1.4.89 (APTO CON AVISOS)** (3-dic): falsos avisos alloc-geo de `vegGeo`, `vegMats`, `codexCapHair` (se hacen una vez y se guardan); 3 «obstáculos en la calzada» en la Plaza del Adelantado (X 104–105, Y 26–33: árboles, mirar si son los troncos nuevos de Codex, más anchos); el juego pasa de 38,5 a 47,8 MB (árboles, pelea, gorras: el reparto de datos de arriba lo arregla en parte); pintar 10,1 → 10,6 ms, carga 27 → 23 s. Segunda pasada (tras no dejar fachadas sobre la calzada): 18 invasiones menos; queda 1 en la Av. de los Menceyes (X 563, Y 1210, 2,76 m; ya salía en `sonda_fachada_acera.py`); la fuga de siempre (spawnPed).
- [ ] ⚡ **Auditoría 1.4.88: `codexCap` alloc-geo** (2-dic): el análisis estático marca la geometría de la gorra (`06a_humans.js`), pero se hace una vez por estilo y se guarda (`CODEX_CAP`): falso aviso; enseñarle al auditor la caché o pasarla a la carga.

- [ ] ⚡ **`prueba_mapa_reventon_1439_gpu.py` sigue fallando, ya no por el Reventón** (2-dic, v1.4.86, con los faros de Codex: el Reventón pasa): fallan `barrierScan` (un muro de campo cruza una calle con coches en X 2390, Y 1390 —14 trozos— y en X 449, Y 741: `sonda_barreras_calle.py`) y `sanAntonioPaint` (espera dos carriles al final de la Calle San Antonio, X −839, Y −41; desde la 1.4.67 los carriles a mano van por tramos y ese no tiene entrada: depende de lo que diga Jonay del tramo tras la Calle Maya).

- [ ] ◐ **Pruebas viejas que fallan con `pruebas todas`** (2-dic, v1.4.75; comprobado que fallan igual en la 1.4.73, así que no son de esta versión): `prueba_misiones.py` («El rifle de agua» se queda esperando a llenar el rifle en la fuente), `prueba_campos_accesos.py` (un campo reubicado en X 3431, Y 2110), `prueba_120.py` (SAN_HONORATO), `prueba_121.py` (TF5_RECTA), `prueba_1426_gpu.py`, `prueba_horizonte_1428_gpu.py`, `prueba_pinos_1430_gpu.py` (color de la copa o la corteza). No entran en la tanda de cada versión; mirar una a una si es la prueba o el juego. `prueba_controles_1435_gpu.py` falló en la carga compartida y pasa aparte.

**Orden acordado para lo grande de rendimiento** (Jonay, 1-dic: «vamos por lo duro… hay cosas que pueden afectar a otras, busca un orden óptimo»):
0. Medir qué se pinta suelto y por qué (`sonda_fuera_bundles.py`, por pasada de cámara y sombra) en los sitios de la ruta del benchmark.
1. (v1.4.66: el detalle de la calle en bundles por celda, +18 FPS a pie; quedan sueltos por fotograma ~130 trozos de calzada y acera con orden de pintado, ~120 transparentes y lo que se mueve) **`BatchedMesh` para las piezas de la ciudad**: menos objetos sueltos (menos JS por objeto y menos basura) y menos buffers en la GPU (lo que quedaba por probar de la ciudad «vista»). Vale para WebGPU y WebGL. Antes, prueba limpia con interruptor y benchmark alterno.
2. **Terminar WebGPU**: meter en bundles lo que queda fuera (calzadas con sus marcas viales, árboles), sobre la ciudad ya juntada del paso 1. WebGL se queda de alternativa.
3. **Sombras en cascada** con la de lejos redibujada poco: cada cascada vuelve a pintar la escena, así que va cuando 1 y 2 la hayan abaratado.
4. Arranque precalculado: después del repaso de puentes y túneles y de 1–3 (el formato depende de cómo quede la geometría).
En cada paso: interruptor para medirlo, benchmark alterno, prueba con `?gpu=webgl`, huellas iguales y fotos de comparación si cambia cómo se pinta.
- [~] ◐ v1.4.64–1.4.65 (basura por fotograma −44 % y luego 29,5 → 23,2 MB/s; la hierba sin picos; en coche 65,7 → 69 FPS y lentos 7,3 → 3,6 %) **Tirones sueltos: fotogramas lentos en el benchmark** (30-nov, v1.4.61; `sonda_lentos_bench.py`, `sonda_basura_bench.py`, `traza_bench.py`). El fotograma de ~50 ms de la ruta en coche ya no sale. Queda:
  - Los lentos que quedan caen siempre en los mismos puntos de la ruta: el fotograma anterior sube `r.scene` de ~11,5 a 15–16 ms cuando entran en vista cosas que three.js pinta por primera vez. Va con «Coste de tener toda la ciudad preparada» (abajo).
  - La basura de three.js por dentro (`needsRenderUpdate`, `project`, `getCacheKey`, `evaluate`): por objeto pintado; baja con menos objetos sueltos.
  - Lo que queda en `actorCull` y `humanLoGeo` es de la gente nueva que aparece (una vez por persona), no por fotograma.
- [ ] ⚡ **Prueba de conducción por túneles y puentes: 2 tramos de la Autopista del Norte** (30-nov, v1.4.60: X −181, Y 895 con un escalón de 1 m, y X −4397, Y −395; en la 1.4.59 pasaba aparte). Jonay: se deja pendiente hasta el repaso de túneles y puentes, que va justo después de rendimiento y código.
- [~] ● **Coste de tener toda la ciudad preparada** (Jonay, 1-dic: lo siguiente, junto con terminar WebGPU —WebGL se queda de alternativa— y los BatchedMesh: «vamos por lo duro»; el arranque precalculado espera a que estén corregidos puentes y túneles) (1-dic, v1.4.62; investigado el 1-dic): el coste es real recién cargado (benchmark alterno 5+5: 62,5 frente a 66,2 FPS a pie de mediana) pero **no es de la preparación, sino de tener la ciudad «vista»**: tras recorrer toda la ciudad con la cámara (`sonda_ciudad_vista.py`), las dos variantes pintan igual (7,3 frente a 7,5 ms de `render(scene)`) y acaban con los mismos ~29.000–33.000 buffers de geometría y ~21.000 de uniformes. La preparación solo adelanta a la carga lo que el juego hace igual al pasear (sin ella, el benchmark parecía mejor porque mide una ciudad sin estrenar). Se deja como está.
  - Descartado: no es el LOD (0 piezas con la geometría equivocada), ni el número de «render objects» de three.js (soltar los 5.300 de más allá de la vista no cambia nada), ni piezas sin recortar. Con la preparación se pintan las mismas llamadas; cada una cuesta algo más y el tiempo va a «(program)» (trabajo nativo del navegador).
  - Lo que queda por probar, si se quiere bajar el coste de régimen: que haya menos buffers en la GPU (juntar la geometría de cada celda en buffers compartidos), comprobando antes con una prueba limpia que el número de buffers es la causa (la de 19.000 buffers de relleno salió con demasiado ruido: ±0,3 ms entre cargas).
  - Con WebGL la geometría sigue subiéndose al dibujarla por primera vez.

- [x] v1.4.60 (TSL sin `return` en los `If`, UV a cero en lo instanciado; `sonda_consola_gpu.py`: 0 avisos) **Avisos de WebGPU en la consola** (Jonay, 23-nov, captura de la consola con WebGPU): cientos de «THREE.TSL: Return statement used in an inline Fn()» (algún nodo TSL hecho con `Fn` y `return`: pasarlo a expresiones o darle layout), «THREE.AttributeNode: Vertex attribute uv not found on geometry» (materiales con textura en mallas sin coordenadas UV: buscar cuáles) y «code is unreachable» del compilador WGSL (bucles con `Break`/`continue`). No rompen nada, pero llenan la consola y tapan los errores de verdad.
- [x] v1.4.47 (revisados: carga o coches nuevos al aparecer, la reserva reutiliza la pintura; nada por fotograma) **Auditoría 1.4.46: avisos del análisis estático** (23-nov, APTO CON AVISOS; el PC tenía la GPU ocupada con otro juego): «alloc-geo» en `arbGeo()` (`05_scenery.js`), `buildStreetPropsPart3()` (`05e_street.js`, las jardineras nuevas) y `carPaintMat()` (`06_actors.js`): son de la carga o de coches que vuelven a la reserva, revisar si alguno se repite en juego; `07_vehicles.js` baja de nota B→C; minijuegos «naves» y «guanche» algo más lentos (0,1–0,2 ms, probablemente por la GPU ocupada).
- [ ] ⚡ **Confirmar los avisos de minijuegos de la v1.4.35**. El auditor midió +0,1 ms en baloncesto, fútbol y Bencomo. También marcó el lienzo del marco de la recreativa, que se reutiliza mientras sigan la misma máquina y el mismo tipo de control. En v1.4.36 los avisos variaron entre minijuegos en incrementos de 0,1 ms. v1.4.45: los seis minijuegos a la vez, +0,1 ms cada uno (pelea 0,1 → 0,2; Bencomo 0,3 → 0,5): al subir todos juntos parece el PC más ocupado al medir, no un cambio suyo (la 1.4.45 no los toca).

- [ ] ⚡ **Confirmar los tiempos de Bencomo y Guanche Guarriors** (auditoría v1.4.29). En ambos el auditor midió 0,3 → 0,4 ms por fotograma. En v1.4.30 el aviso no se repitió en esos dos juegos y el fútbol dio 0,2 → 0,3 ms. En v1.4.31 el aviso cambió a baloncesto (0,2 → 0,3 ms). En v1.4.33 el aviso pasó a GUFO (naves, 0,2 → 0,3 ms). Repetir la medición de minijuegos.
- [ ] ◐ **Medir el coste actual de las vallas deportivas**. Se agruparon en v1.4.24. Comparar las celdas y las llamadas de dibujo en recintos representativos si vuelven a destacar en el perfil.

- [ ] ◐ **Revisar el coste de las geometrías del banco de Boca Papa**. Verificar `k3Bench`. El aviso de estilo de `drivePlan` queda en el historial.


- [ ] ◐ **Revisar funciones largas al tocar sus módulos**. Los avisos antiguos de líneas densas y formato quedan en el historial. La auditoría de v1.4.28 mantiene la nota A.

- [x] v1.4.59 (64–70 FPS con WebGPU a 1080p en alta y 36 coches, sin tope de FPS: `sonda_fps_trafico_gpu.py`) **Mantener 60 FPS a 1080p en alta con la RX 6600**.
  - Medir tiempos de fotograma completos en el casco, La Trinidad y una persecución, con navegador y pantalla a 60 Hz. Registrar la media, los percentiles 95 y 99 y el porcentaje de fotogramas que supera 16,67 ms. Repetir con las mismas rutas y ajustes.
  - Medir por separado el coste de redibujar sombras y el de los coches en movimiento. Según el resultado, probar la reutilización de sombras estáticas o el dibujo agrupado del tráfico. Medir las texturas de enlucido y piedra solo si el perfil señala sus materiales.
  - El auditor dio 14,7 ms de pintado a 720p en media en v1.4.28, frente a 17,8 ms en v1.4.27. Sigue pendiente validar 1080p en alta.

- [x] v1.4.60 (el objetivo de los faros del jugador; regla: ningún objetivo de luz se congela. La fuente de X 143, Y 5 ya no se descongela) **Lo que el vigilante tiene que soltar** (v1.4.44, `prueba_congelados.py`): marcar con `userData.noMerge` donde se crean un cilindro en un grupo en X 143, Y 5 y un Object3D en X −188, Y 20, que se mueven después de construir la ciudad.
- [x] v1.4.60 (Jonay, 30-nov: «dejarlo así»; causa y opciones abajo por si se retoma) **Franja verde inclinada sobre el horizonte** (23-nov, vista alta desde X −300, Y −600 hacia el noreste, `tests/shots/lejos_comparar.jpg`): una banda de terreno verde, plana e inclinada, asoma por encima de la ciudad a la derecha, como un trozo del paisaje del fondo (`bgScene`) mal colocado. Ya salía antes de la v1.4.44.
  - Causa (30-nov, v1.4.60): la ciudad se funde del todo con la niebla a 1,4 km (donde se deja de dibujar), y el paisaje lejano (`bgScene`, anillo de `buildSkyPart2`, Anaga, la dorsal, el Teide) se dibuja con mucha menos niebla para que se vea. La tierra que asoma justo detrás del borde de la ciudad sale más nítida que la propia ciudad: una franja flotando. Probé a empezar el anillo cerca, con el relieve real, y salió peor (más trozos verdes): deshecho.
  - Opciones: (a) misma niebla para la ciudad y el fondo, con la ciudad algo menos fundida en su borde y el relieve real detrás (el paisaje lejano se pierde casi todo); (b) niebla por altura en el anillo: lo bajo, fundido como la ciudad, y las cumbres (Anaga, Teide) visibles; (c) dejarlo.
- [x] v1.4.47 (celdas 3D y azar sin seno en los dos motores; si vuelven a verse, reabrir) **Estrellas en rayas** (23-nov, también con WebGL): cerca del horizonte las estrellas salen como rayas que convergen. Usar el «azar» sin seno que ya lleva la versión WebGPU (`skyNodeMat`).
- [~] ◐ v1.4.44 (los árboles proyectan la sombra con su versión simplificada, en una copia que solo ve la cámara de las sombras; la gente y los coches no proyectan sombra a más de 40 y 70 m; `tests/herramientas/foto_sombras.py` compara antes y ahora con el mismo mundo) **Sombras más baratas** (medido el 23-nov, `sonda_webgpu.py --variantes`): era lo que más costaba con los dos motores (apagarlas subía de ~50 a ~59 FPS a 1080p en alta). Falta: redibujar la sombra de lo estático solo cuando el sol se mueve o el jugador cambia de zona.
- [x] v1.4.46–1.4.47 (`PCFShadowMap` y `sun.shadow.radius = 2`) **Sombras suaves como en la r160** (notas de three.js, 23-nov): desde la r186 ya no existe `PCFSoftShadowMap` (el juego lo pedía y three.js pasa a `PCFShadowMap`, avisándolo en la consola). El PCF nuevo hace 5 muestras en disco y su suavidad la da `sun.shadow.radius` (por defecto 1). Probar 2-3 con `foto_sombras.py` contra una foto de la v1.4.42 (r160) y quitar el `PCFSoftShadowMap` de `01_core.js`. Mismo coste.
- [x] v1.4.47 (128 px) y v1.4.61 (con WebGPU, un solo mapa que se redibuja en su sitio; medido: los 32 mapas costaban 0,1–0,3 s de 27 s de carga) **Mapas de reflejos más pequeños al cargar** (notas de three.js r174): `PMREMGenerator.fromScene()` admite tamaño; `precomputeEnv()` hace 16 al arrancar. Medir el arranque con uno menor y comparar el brillo de coches y cristales.
- [x] v1.4.61 (probado con el benchmark: no gana nada, 69,5 frente a 69,4 FPS; quitado) **Sombra de lo quieto solo cuando cambia** (notas de three.js r168: `shadow.needsUpdate` manual también en WebGPU; en WebGL `renderer.shadowMap.autoUpdate`): redibujar el mapa de sombras de la ciudad solo cuando el sol se mueve o la zona de sombras salta, y lo que se mueve (gente, coches) en un segundo mapa pequeño cada fotograma.
- [ ] ⚡ **Avisos de la auditoría con BatchedMesh** (v1.4.44, comparado con la versión sin él): geometría en memoria 65,7 → 97,5 MB (las copias de los modelos dentro de los BatchedMesh; ya indexadas con `dedupIndex`, antes eran 252 MB) y pintado a 720p media 12,9 → 15,2 ms (la tarjeta lee la posición de cada coche y árbol de una textura). A cambio, en WebGL 1080p alta: 54-63 FPS con BatchedMesh contra 46-51 sin él (`sonda_webgpu.py --extra "&sinbatch=1"`). Ver si las geometrías originales de los aparcados (`GEO`, `TPL` en `buildParkedPart2/3`) se pueden soltar del todo.
- [ ] ⚡ **`prueba_persecuciones.py` falla en la carga compartida y pasa aparte** (25-nov, v1.4.48): alguna prueba anterior de la tanda deja una misión o un diálogo a medias; mirar cuál y limpiarlo al empezar la prueba. (1-dic, v1.4.64: en la 1.4.64 llegó a fallar también aparte; era un coche que se quitaba dos veces, ya arreglado. Mirar si en la carga compartida sigue fallando.)
- [~] ● v1.4.44 (árboles y coches aparcados en `BatchedMesh`: `batchTrees` en `05w_optimiza.js`, `batchParked` en `07_vehicles.js`; `?sinbatch=1` para comparar) **`BatchedMesh` para lo estático** (notas de three.js r161-r187). Falta: las piezas sueltas de la ciudad (`chunk:*` y lo juntado por `mergeStatics`, unas 200 llamadas) y medir si compensa.
- [ ] ● **Profundidad invertida** (notas de three.js r169-r183: `reversedDepthBuffer` en WebGL 2 con `EXT_clip_control`): mucha más precisión de profundidad a distancia. Quitaría parpadeos de suelos y permitiría más distancia de dibujado, quizá sin la escena aparte del fondo (`bgScene`). Probar con fotos de los sitios que parpadeaban.
- [ ] ● **`SunLight` con sombras en cascada** (three.js r186, WebGL y WebGPU): sombras nítidas cerca y sombras más lejos con 2 cascadas, en vez de una sola zona de ±95 m. Para cuando se suba la distancia de dibujado. (Jonay, 1-dic: «estaría bien intentarlo». Se junta con lo que falta de «Sombras más baratas»: la cascada de lejos redibujada solo cada pocos fotogramas o cuando el jugador se mueve bastante, que con un solo mapa no ganaba nada en la 1.4.61. Después de la ciudad «vista» y los BatchedMesh: con menos objetos sueltos cada pasada de sombra cuesta menos.)
- [ ] ◐ *Aparcado (Jonay, 30-nov: no hace falta ya; desglose medido en el punto de los FPS de «Coches y tráfico»)* **Menos objetos sueltos en la escena** (23-nov): ~19.300 hijos directos y ~31.600 objetos (16.100 visibles), 1.136 llamadas de dibujo. Ahora el freno a 1080p es la tarjeta (a 960×540 va a 60 FPS), así que esto pasa a segundo plano. Juntar lo estático por celdas o en `BatchedMesh`.
- [x] v1.4.58–1.4.59 (pintar a 720p: 9,7 ms en la auditoría 1.4.59; el procesador ya no llena el fotograma: matrices congeladas otra vez y sombra con solo sus celdas) **Auditoría 1.4.50: pintar un fotograma 6,6 → 14,4 ms (+118 %)** (25-nov, APTO CON AVISOS): mirar qué lo sube (candidatos de la 1.4.50: los muros de contención de los campos, una malla por campo; los muros de los solares del casco; la rejilla del asfalto con dos capas no cuenta al pintar). También: 2 avisos nuevos del análisis estático (`pitchTerrace` crea geometrías: es de la carga, una vez), `04b_recorte.js` baja de A a B, arranque 21,8 → 26,8 s.
  - Jonay (25-nov, 1.4.50 con el contador de FPS, a pie en X 67, Y −635, explanada del Cristo): «60 FPS · 16,7 ms (máx 16,8) · CPU 15,1 ms»: el fotograma lo llena el procesador (lógica y envío del dibujo), no la tarjeta. Medir con `window.__prof` qué parte sube (render, tráfico, gente…) frente a la 1.4.49.
  - Auditoría 1.4.51 (APTO CON AVISOS): pintar 14,4 → 11,9 ms; geometría en RAM 104,6 → 110,7 MB (+6 %, los muros de los campos hundidos); 6 edificios nuevos invadiendo la calzada en X −633…−650, Y 938…968; `brakeSmoke` crea geometrías (es la primera vez que frenas fuerte, una sola vez: el aviso es del análisis estático); el baloncesto prepara lienzos los primeros 3 s.
- [~] ◐ v1.4.57 (pose de motoristas solo cerca y sin objetos nuevos; cuerpo y ropa en una malla; auditorías pasadas. Los encargos de Blender, arriba en «Para Codex») **Revisión de las versiones 1.4.54–1.4.57 (hechas con Codex)** (29-nov): informe en `docs/revisiones/revision_1.4.54-1.4.57.md`. Falta: materiales de casco y moto nuevos por vehículo, y preparar al cargar el atlas de cuerpo y ropa de cada talla (hoy se hace la primera vez que sale alguien de esa talla). Lo urgente era: la pose de los motoristas se recalcula casi cada fotograma para todas las motos (`rideMoto`, ~60 objetos nuevos por llamada: el +37 % de pintado de la auditoría 1.4.56); materiales de casco y moto nuevos por vehículo; el vestuario se descomprime en mitad de la partida; ropa sin recorte de vista. Auditorías de 1.4.54 y 1.4.57 sin pasar.
  - **Faros apagados en 22 coches** (para Codex, 29-nov): `prueba_luces_pasos_1437_gpu.py` falla desde la 1.4.55: los modelos reexportados (Troceen C44, Totuya Yaiza, Beluga, Raul Cactus, DYC Tonina, Linguini Reventón, Cassi, Seta 128, Chayan, Mocco, Vivita, Clip, Torson, Queguay, Ficus, Mepierdo, Padel GTI, Pantera, Compi, Triplon, Olé Corsa, LTG) no traen marcadas las caras de los cristales de los faros (`lamps` en `data/coches.json`, o el color 61341), así que de noche no se encienden. Hay que reexportarlos con esa marca (`tools/blender/` del exportador de coches). También hace fallar `prueba_mapa_reventon_1439_gpu.py` (el Reventón).
  - Las motos aparcadas (desde la 1.4.56) no tienen modelo lejano: se pintan enteras a cualquier distancia. Si se notan en el rendimiento, pedir a Codex versiones lejanas.
  - Deformaciones que aún hace el código (Jonay, 29-nov: «revisa que el juego ya no haga deformaciones internas»): las complexiones (mallas de Blender por talla), la altura (escala uniforme) y la pose en moto (solo giros, sin cambiar las longitudes de los huesos) están bien. Quedan dos, para Codex en Blender: (1) **tacones**: `humanClothing` (`06aa_ropa.js`) sube a mano los vértices de los pies del cuerpo; que venga de Blender una variante del pie para tacón (o el zapato con el pie dentro); (2) **falda en moto**: `fitMotoSkirt` (130 líneas) recalcula la falda sobre los muslos al sentarse; que venga una falda sentada de Blender, cambiada al montar como los tacones por deportivas. Cuando estén, quitar ese código.
- [~] ● v1.4.44 (interruptor `?gpu=webgpu`, three.js con WebGPU y TSL en un solo módulo con `tools/juntar_three_gpu.py`, el cielo y los 7 sombreadores pasados a TSL en `src/02b_gpu_nodos.js`; se ve igual: `tests/herramientas/foto_webgpu.py`) **Pasar el juego a WebGPU** (Jonay, 23-nov, en `CLAUDE.md`: «WebGPU es el objetivo al que queremos llegar»).
  - Medición del 23-nov con la v1.4.44, sin tope de FPS (`tests/herramientas/sonda_webgpu.py --variantes`, Chrome del PC: el Chromium de las pruebas no trae `dxil.dll` y cae a WebGL2): casco y Menceyes, WebGL 49-51 y WebGPU 50-55; sin sombras, los dos ~59. Ya empatan. En WebGPU, media resolución apenas mejora: su freno es el procesador (lo que three.js gasta por llamada de dibujo), sobre todo en la pasada de sombras.
  - v1.4.44: `BundleGroup` montado (`buildBundles`/`bundleStep` en `05w_optimiza.js`, solo con WebGPU; `?sinbundle=1` para medir sin él) y `static` en lo congelado. Fuera de los bundles: árboles, transparentes, skinned y lo que depende del orden de dibujo (`renderOrder`, `polygonOffset`, sin escribir profundidad: las marcas viales desaparecían). Los valores que cambian al jugar (noche, enlucido, faros, trincheras) van en uniformes compartidos del `renderGroup` (`gpuShared`), porque lo grabado no refresca los suyos (las ventanas no se encendían). Medido: WebGPU 55-60 FPS contra WebGL 56-60, con ±4 FPS de ruido entre pasadas; con el PC cargado WebGPU aguanta 3-5 FPS más.
  - Falta: meter en bundles también las 2.500 piezas que hoy quedan fuera por `renderOrder`/`polygonOffset` (calzadas y aceras: ver qué marca vial depende del orden y juntar cada marca con su calzada en el mismo bundle) y los árboles (bundle por celda con la copa cerca y otro con la de lejos). Medir con varias pasadas y el PC libre.
  - v1.4.46: WebGPU por defecto, WebGL de respaldo (si el navegador no lo arranca de verdad) y a elección en Opciones.

- [ ] ● **Acelerar el arranque precalculando la ciudad y el mapa**. Medir primero qué tarda ahora entre calles, aceras, edificios, árboles y preparación de sombreadores. Evaluar si conviene precalcular geometría en `build.py` o cargarla en binario.


### Móvil

- [ ] ◐ **Móvil: lo que queda del repaso de controles** (v1.4.22 hecho: pausa, diario, golpe/radio, enderezar y mando de los minijuegos): imagen en 16:9 con los botones en las franjas de los lados en móviles alargados (Jonay, 3-nov); tamaño y opacidad de los botones ajustables.

### Recursos externos (animaciones, modelos)

- [~] ◐ v0.93.0 (Bencomo y Guanche Guarriors hechos) **Sprites de itch.io como base para Bencomo, Guanche Guarriors y el
  basket** (Jonay, 27-oct): falta el basket. Los dibujos se generan con `tools/sprites_ext/` a partir de
  `E:\Claude\GTA La Laguna\assets_externos\` (fuera de git) y van a `src/09jy_sprx_data.js`.
  - Licencias: GandalfHardcore (usar en juegos y modificar; no redistribuir los PNG), Evil Wizard 3 (CC0); falta mirar
    las de PixelHorse y el caballero de 18studio en sus páginas de itch.io.
  - Por ver en el juego: el tamaño de Bencomo (1 píxel del dibujo = 1 de la pantalla, algo más pequeño que el de
    antes) y el de los héroes de Guanche (×2).

- [ ] ● **Mixamo** como fuente de animaciones extra (gratis para juegos; no subir los FBX originales al repo; hay que
      retargetear a nuestro esqueleto; la descarga la hace Jonay con su cuenta de Adobe).

- [ ] ◐ **Revisar el acabado de las fachadas del casco**. Comparar pavimentos, pintura y piedra en fotos de los mismos sitios y medir el coste de los materiales si se cambia alguno.

### Extras para el final

- [ ] ● **DLC Santa Cruz** (Jonay, 12-oct): se une por el sur a partir del final del mapa actual; carga aparte, con aviso,
      para no hacer una sola carga enorme (`descargar_zona.ps1` + `merge_zona.py` ya sirven para bajar la zona).
- [ ] ● **DLC norte** (Jonay, 12-oct): la bajada por Tegueste hasta Tejina, Bajamar y Punta del Hidalgo; también carga
      aparte.
- [ ] ◐ **Ampliar las listas de la radio**. Añadir los temas que Jonay vaya dejando en `Musica Original/R&B` (Gofio FM), `Reggaeton` (Radio Aguere) y `Trap` (Mojo Picón).
- [ ] ● **Emisora de reggae**. Decidir más adelante si se incorpora.
- [ ] ● **Multijugador con un amigo (P2P) y chat** (Jonay, 2-nov: «¿hay alguna forma de hacer esto multijugador usando p2p para que un amigo pueda recorrer la calle y hacer misiones y que nos veamos? y si tuviese un chat, increíble»).
  - Fase 1: verse andando y conduciendo + chat de texto. WebRTC (canal de datos) con PeerJS o similar: uno crea sala con código, el otro entra; se envían posición, giro, animación y coche ~15 veces por segundo, con suavizado. El mundo es el mismo en los dos (sale de los mismos datos); el tráfico y la gente, cada uno los suyos.
  - Fase 2: misiones en cooperativo (el anfitrión manda el estado de la misión).
  - **Cómo lo quiere Jonay** (3-nov):
    - Hasta **4 jugadores** por sala.
    - Las misiones de la historia son **solo del anfitrión**: en cooperativo no se hacen misiones personales de los
      invitados, pero los invitados **ven cómo las resuelve el anfitrión**. Para eso hay que sincronizar solo los pocos
      personajes y coches que salen en la misión; el resto del tráfico y la gente sigue siendo de cada uno.
    - **Misiones cooperativas aparte**, diseñadas desde cero para varios jugadores y sin ninguna relación con los hilos
      de la historia que ya hay.
  - **Minijuegos a 2 jugadores** (Jonay, 3-nov):
    - **Guanche Guarriors** (`09m_guanche.js`): salen los dos a la vez, en cooperativo.
    - **Gufo** (`09l_naves.js`): una segunda nave, de otro color.
    - **Fútbol y baloncesto** (`09g_futbol2d.js`, `09f_basket2d.js`): un jugador contra el otro.
    - **Bencomo** (`09k_bencomo.js`): sale también una **pastora**, que se juega exactamente igual pero con cuerpo de
      mujer. Jonay cree que ya tenemos uno para Guanche Guarriors; mirar las hojas de las chicas de la v0.99.3.
    - **En red, cada jugador en su PC o su móvil** (Jonay, 3-nov). No en el mismo PC. Hay que compensar el retardo en
      fútbol, baloncesto y Gufo, y depende de los controles de móvil (apunte en «Móvil»).
  - Por comprobar: si la versión web de Cloudflare puede abrir conexiones WebRTC y acceder al servidor de emparejamiento; servidor TURN para las redes que no conectan directo.

- [ ] ● **Voces para los diálogos, con emoción** (Jonay, 25-nov: «estaría bien para el futuro poner voces, pero me gustaría voces decentes, no un lector de texto que quede súper artificial… ¿no hay nada que genere voces gratis con expresiones, en plan hablar normal, gritando, sorpresa, rabia, burla, risas, pena?»):
  - Idea: generarlas antes, en el PC de Jonay, con un modelo de voz libre que se ejecute en local, y meterlas en el juego como archivos de audio (las frases del juego son fijas). Una voz por personaje (clonada de una muestra corta) y la emoción de cada frase.
  - Candidatos que conozco (a junio de 2026; comprobar licencia, calidad en español y si va con la tarjeta AMD RX 6600 antes de decidir): Chatterbox Multilingual (Resemble AI, licencia MIT, español, clona una voz con unos segundos de muestra y tiene un control de «exageración» de la emoción); Kokoro (Apache 2.0, muy ligero, voces en español, pero poca emoción); XTTS-v2 de Coqui y F5-TTS (buena calidad y emoción copiando la de la muestra, pero sus modelos son de uso no comercial). Las risas, gritos y llantos salen mejor dando como muestra una grabación con esa emoción.
  - Pasos: probar 2 o 3 frases de El Blanco con cada modelo (normal, gritando, riendo) y que Jonay elija; luego una herramienta que lea los diálogos de `12_*.js`, genere los audios por personaje y emoción y los deje junto a la radio; el juego los reproduce con el subtítulo.
### Seguimiento del HUD en adoquines

- [ ] **La flecha de misión del coche se corta según el suelo.** Avenida de La Trinidad, Raul Cactus, X −105, Y 54 y X −107, Y 60. Comparar asfalto, acera y adoquines en WebGPU, manteniendo su altura sobre el coche.

- [x] v1.4.94 (una pasada propia para las marcas, después de los bundles; altura y profundidad de antes) **Brújula de los pies y aros de misión.** Jonay observa que ahora parecen flotar. La 1.4.91 desactivó la prueba de profundidad de la brújula y la del aro a menos de 30 m. La prueba `c91` tomó fotos de la brújula en X −530, Y −357 y X −541, Y −366. Reproducido en X −760, Y −363 y junto a Boca Papa con WebGPU. Three.js ejecuta los bundles opacos al final de la pasada y el terreno base tapaba los marcadores. Candidato local con solo el terreno fuera del bundle y la oclusión y altura anteriores. Probadas brújulas, aros azules y morados, primer control y meta de la carrera del Canarión. En una vista fija la espera total de render pasó de 13,9 a 14,65 ms. Quedan verificar la flecha del coche, medir en movimiento y auditar la BETA completa.

## Hecho

- [x] **1.4.93 — Volumen del coche que conduces.** Calibrados los bucles sintetizados de combustión. El motor del tráfico sigue su propia ruta (`NEAR_ENGINES` en `10e_motor.js`); en las versiones comparadas el salto de volumen se produjo en el vehículo conducido.

- [x] v1.4.77 (11 × 9 m: salón con cocina, dormitorio y baño, tabique con dos puertas de 1 m, todo con choque; las cuatro casas con el mismo plano a su tamaño; `sonda_casa_mapa.py`) **El pisito alquilado, más grande y con habitaciones** (Jonay, 3-nov: «la casa alquilada debería ser un poquito más
  grande por dentro y tener zonas separadas: la habitación, la zona de estar con la tele, un baño y una cocina, que si
  quieres la hacemos junto a la zona de estar, con las cosas necesarias»): dormitorio (cama, mesillas, armario, lámpara),
  salón-cocina (sillones, tele con la GOFIO-8, mesa, estantes y armarios de cocina, nevera, fregadero), baño (retrete,
  lavabo, ducha) y en general cuadros, alfombras, lámparas, plantas. Puertas entre zonas. `12l_casa.js`.
  - Jonay (3-nov): «el personaje no puede meterse dentro de los muebles; deja huecos suficientes para moverse por la casa».
    Todos los muebles con choque y pasillos de al menos ~1 m entre ellos.
- [x] v1.4.75 (la gente y los personajes de misión pisan el suelo con la regla del jugador, `walkGroundY`: pasajes bajos, rampas, túneles y caminos sobre huecos) **Gente andando en el aire contra la pared** (Jonay, 25-nov, X −210, Y 39, en un pasaje cubierto): los peatones caminan pegados a la pared, por encima del suelo. Mirar el camino de peatones de ese pasaje.
- [x] v1.4.75 (bancos con choque en toda su longitud; `COL.resolve` miraba los círculos solo en las celdas con algún muro: en plazas y parques no chocaba nada; papeleras y señales con choque; bancos, papeleras, mesas de terraza y señales se rompen a más de 30 km/h y vuelven a los 90 s; v1.4.78: las farolas se doblan hacia donde iba el coche; falta: los semáforos, y que la luz de la farola doblada se apague) **Bancos, señales, farolas y papeleras con choque, y que se rompan si vas rápido** (Jonay, 3-nov, X −765, Y −536,
  captura con el coche atravesando un banco: «los bancos no se deberían poder atravesar, quizá sí destrozarse si vas rápido
  y si no, como poco, chocar… habrá que hacer algunos elementos rompibles, cosas no muy grandes como bancos, señales de
  tráfico y cosas así»).
  - Primero: inventario de lo que se coloca por la calle (bancos de plazas y parques, señales de tráfico, farolas,
    papeleras, contenedores, bolardos, macetas, mesas de terraza) y cuáles tienen ya choque (`COL.addCirc` / `addSeg`).
  - Todos con choque; los pequeños, rompibles: a poca velocidad el coche choca; por encima de ~30 km/h el objeto sale
    despedido o se rompe en trozos (física sencilla, unos segundos), el coche pierde algo de velocidad y queda roto en el
    sitio un rato (luego se repone). Las farolas y los semáforos, doblados en vez de rotos.
  - Que no estropee el rendimiento: los objetos siguen juntados en pocas mallas; solo el que se rompe se separa.
- [x] v1.4.74 (el que huye por el eje; los demás coches de misión, como mucho a media calzada menos 1,2 m del eje; el tráfico gira con un límite según su velocidad; `prueba_trafico_1474.py`) **Persecuciones: el perseguido por el centro de la calzada; el tráfico gira suave** (Jonay, 23-nov: «en las persecuciones el coche perseguido debe tratar de ir por el centro de la carretera; estuve persiguiendo uno que iba casi todo el rato por la acera pegado a las farolas atropellando a la gente… y los coches que circulan deberían girar como hacen ya los coches perseguidos, no en giros de 90 grados sobre sí mismos»): el que huye va pegado al borde (su ruta va por el eje del carril del lado de la acera, o el empuje lateral lo saca); que su objetivo sea el centro de la calzada y que no suba a la acera salvo para esquivar. El tráfico normal gira en las esquinas pivotando sobre sí mismo: darle la misma dirección con radio de giro y velocidad que ya usan los perseguidos (`07_vehicles.js`).
- [x] v1.4.73 **Bencomo: listón de salto con pértiga antes de cada tagoror** (Jonay, 3-nov: «antes de llegar a cada tagoror
  debería tener un listón de salto cada vez más alto, por el que te dan puntos extra si lo saltas en lugar de pasarlo por
  debajo, parecido a la bandera de Mario, pero en este caso son saltos de altura de pértiga como las olimpiadas; siempre
  será posible rebasarlo, pero depende desde dónde saltes»): al final de cada fase, antes del tagoror, dos postes con un
  listón; se puede pasar por debajo sin más, o saltarlo con la vara (salto del pastor). Puntos extra según la altura del
  listón que superas; el listón sube fase a fase. La altura que alcanzas depende de la carrerilla y del punto desde el que
  clavas la vara (demasiado cerca o demasiado lejos salta menos), así que siempre se puede, pero hay que afinar. Si tocas el
  listón, se cae y no hay puntos.
- [x] v1.4.73 **Guanche Guarriors: golpe en el aire, con patada y con el arma** (Jonay, 3-nov: «debería hacer un golpe en salto
  tanto con la patada como con el mazo o arma que tenga; la patada puede ser parecida a la patada en carrera que ya
  tenemos, pero no derriba, solo golpea; y lo mismo con el arma; lo único, la patada pega algo más lejos por delante y el
  arma pega un poco por delante y por debajo mientras cae»): en el aire, A = golpe con el arma (alcance hacia delante y
  hacia abajo, útil al caer sobre el enemigo) y patada (fotogramas de la patada en carrera; alcance más largo hacia
  delante). Ninguno de los dos derriba, solo quitan vida. Los tres héroes. `09m_guanche.js`.
- [x] v1.4.72 (regates del rival; efecto con más margen tras chutar; falta la línea que enseñe la curva) **Fútbol: el rival regatea más y el efecto del tiro es difícil** (Jonay, 3-nov: «el efecto al chutar es difícil; los
  enemigos también deben hacer regates más a menudo, que evitan las entradas»): los rivales con balón amagan y regatean
  (quiebro o caño) cuando les entras, más en los niveles altos; y repasar cómo se da efecto al tiro para que sea más fácil
  (más margen al girar mientras cargas, o con una tecla), con una línea que enseñe la curva.
- [x] v1.4.72 **Fútbol: árbitros con su manera de pitar** (Jonay, 3-nov: «al principio del partido te dirá quién es el árbitro y su
  nivel de rigurosidad; el más riguroso pita el 90 % de las entradas por detrás como falta y saca más tarjetas»): cada
  partido sale un árbitro inventado (nombre parodia) con su rigurosidad (de «deja jugar» a «muy estricto»), que se anuncia
  al empezar. Según ella: probabilidad de pitar una entrada por detrás (hasta el 90 %), de sacar tarjeta y de expulsar con
  la segunda. Vale para ti y para el rival.
- [x] v1.4.72 **Fútbol: los defensas usan el turbo y hacen entradas por detrás** (Jonay, 3-nov: «los defensores deberían usar
  más el turbo, especialmente si los rebasas y corren por detrás… y más en niveles más altos; si es necesario, gastarlo
  para tratar de evitar el gol; y también entradas por detrás, que pueden pitar como falta»): cuando el delantero les
  supera y van detrás, turbo hasta alcanzarle (más ganas en los niveles altos y si va solo hacia la portería); entrada por
  detrás: si llega, puede quitar el balón o hacer falta (tiro libre, tarjeta si es muy clara).
  - Jonay (3-nov): las entradas por delante nunca son falta. Dos faltas con tarjeta pueden acabar en expulsión según el
    árbitro.
- [x] v1.4.71 **Coches que se van rompiendo: humo, menos potencia y fuego** (Jonay, 23-nov: «los coches también tienen durabilidad, ¿no? Cuando estén a punto de romperse deberían soltar humo y correr menos cada vez según el % que les falte por debajo del 50 %, hasta pararse… cuanto más cerca del 0, más humo y más oscuro, hasta llegar a pegarse fuego»). Hoy (`07_vehicles.js`): `car.health` baja con los golpes y a 0 el motor deja de tirar; `smokeT` existe pero no se usa.
  - Por debajo del 50 %: potencia y velocidad punta bajando con lo que falte (al 0 %, parado); humo del capó con partículas que van de gris claro a negro y salen más cuanto menos vida; cerca del 0, fuego en el motor (y quizá explosión a los pocos segundos, con aviso para salir).
  - Que se vea la vida del coche en el velocímetro (una barrita) y que suene el motor cada vez más «tocado» (10e_motor.js).
- [x] v1.4.67 (falta la jugadora y los cambios por el creador de personajes) **Los jugadores de tu equipo tienen que ser la banda, y como dicen las misiones** (Jonay, 1-dic, v1.4.66): en el baloncesto 3×3 son el Chopa (pelo negro, tez normal), Boca Papa (con barba —«juraría que existe el asset»— y pelo cano) y Coco (calvo y más moreno). En el fútbol: el Blanco, Coco, Sastrón, Boca Papa, el Chopa y el Canarión; el portero, con su nombre si lo tiene o «Portero». Hay un jugador 6 «que no me gusta nada». Jonay: «revisa que coincida con lo que dicen las misiones» (los diálogos y `GANG.members` de `12_missions.js`).
- [x] v1.4.67 (`diaryHint`) **Recordar el diario (J) al dar cada misión** (Jonay, 23-nov: «cuando te dice lo de las misiones, aparte de decirte lo del punto en el mapa, que te recuerde que tienes un diario con la J para todo el seguimiento… que lo diga con cada personaje, y si te llaman para juegos como el Bencomo y cosas así»): al aceptar o recibir una misión (historia, Obispo, torneos, carreras, secretas) y en las llamadas para jugar en la recreativa (Bencomo, GUFO, Guanche…), además del aviso del punto en el mapa, una línea tipo «Tienes todo en el diario: pulsa J». Con la tecla que toque según el control (`CONTROLS.kbd`); en móvil, el botón del diario.
- [x] v1.4.47 (ya estaba: `[M_OBISPO_1, M_OBISPO_3, M_OBISPO_2, M_OBISPO_4]`) **Obispo: alternar basket y fútbol** (Jonay, 23-nov: «me gustaría que la segunda misión del Obispo fuera el fútbol, no otra de basket… cambiar el orden para que sea basket y fútbol, no dos seguidas de basket»): ahora van basket, basket, fútbol, fútbol (`MISSIONS.addObispo([M_OBISPO_1, M_OBISPO_2, M_OBISPO_3, M_OBISPO_4])`, `12g_obispo.js:705`). Pasar a `[M_OBISPO_1, M_OBISPO_3, M_OBISPO_2, M_OBISPO_4]`: basket (Catedral), fútbol con el tutorial (Seminario), basket (Cristo), fútbol (cofradías). La frase de la 1.ª («La próxima vez, fútbol») encaja mejor así. Repasar las pistas «tiene otro partido» y la prueba de misiones, y qué le pasa a una partida guardada a medias (el progreso va por posición en la lista).
- [x] v1.4.47 y v1.4.67 (el equipo de cada deporte en todos los objetivos) **Misiones de partido: nombrar a todo el equipo** (Jonay, 23-nov: «hay misiones en las que sale el basket como si fuera 2x2, dice que vas con Coco o El Blanco… ahora es 3x3, así que debe nombrar a los 3; en el fútbol, como no hay integrantes suficientes de la banda, añade al Canarión… no sé si necesitamos alguno más»): en las misiones del Obispo (`12g_obispo.js:490` y `:494`) el objetivo dice «Ve a … con Coco para el partido» y «Ve con Coco al …»: en basket (3 contra 3) tiene que decir que vas con Coco y El Blanco (tú + los dos). En fútbol (5 contra 5, «Ve con la banda…») nombrar a los cuatro compañeros: Coco, El Blanco, el Canarión y uno más (mirar quién de la historia encaja, o un quinto nuevo), y que sean esos los que salen en el partido 2D. Revisar también otros textos de partidos (`12i_canchas.js:407` ya nombra a Coco y El Blanco) y quién juega a tu lado en `09f_basket2d.js` / `09g_futbol2d.js`.
- [x] v1.4.67 **Sale el menú contextual del navegador al apuntar** (Jonay, 23-nov: «al apuntar a veces me salta el menú contextual de web… me pasó en las latas del Blanco»): el clic derecho solo se bloquea si el ratón está capturado (`09c_weapons.js:18`, `document.pointerLockElement`); en las latas de El Blanco (o cuando se pierde la captura) sale el menú del navegador. Bloquearlo siempre que se esté jugando (`GAME.state === 'play'`), menos en campos de texto.
- [x] v1.4.67 (dos copias del mismo edificio del Catastro con texturas distintas; regla en `addCatastro`) **Calle El Pozo (X −660, Y −422): una fachada parpadea entre ladrillo y verde con balcones al girar la cámara** (Jonay, 1-dic, v1.4.66, dos capturas en la conversación): dos superficies en el mismo plano. No son dos edificios en los datos (`sonda_solapes.py 1 -655 -420 40`: solo roces de 1–2 m², con y sin la regla nueva): mirar con fotos si es una fachada vestida del inicio (`05q_inicio.js`: manzanas troceadas y fachadas pintadas) encima de la normal, o una pieza fusionada repetida.
- [x] v1.4.67 (349 copias del Catastro fuera; quedan 194 solapes parciales de OSM con el Catastro, para otro día) **Edificios duplicados** (`sonda_solapes.py`, 1-dic): 544 parejas de edificios solapados más del 20 %; 468 eran copias exactas del Catastro (`catastro_add2.json` y `catastro_add3.json` comparten 357 idénticos: dos pasadas de la v1.4.48, cada una sin la otra). Quedan 139 parejas: solapes parciales del Catastro con OSM (entre 20 y 80 %: quitarlos dejaría huecos) y de OSM con OSM (partes de un mismo edificio). Falta: base nueva de la huella del mundo, fotos de comprobación y decidir qué hacer con los parciales (recortar uno contra el otro).
- [x] v1.4.67 (`handPick`: datos a mano por tramo; falta el muro de la izquierda, en el apunte de muros) **Calle San Antonio: el primer tramo (Catedral → Calle Maya) sale con dos carriles y aparcamientos y sin muros** (Jonay, 1-dic, v1.4.66, X −613, Y −274 y X −667, Y −205; Street View de C. San Antonio 1 y 14, de C. Maya 11 y de C. San Antonio 21, y vista aérea, en la conversación): en la realidad el primer tramo es un solo carril algo ancho, sin aparcamientos, con aceras a los dos lados y un muro de piedra con grafitis a la izquierda; tras el cruce con la Calle Maya sí ensancha a dos carriles con aparcamientos a los dos lados y llega a Juana Blanca con un STOP.
  - Causa: `ROAD_LANES` (`01_core.js`, v1.4.54) da `[2, 2, 1]` a todos los tramos llamados «Calle San Antonio», y las fotos de entonces eran del segundo tramo (tipo 7 en OSM; el primero, calles 1283 y 2489, es residencial, tipo 10).
  - Regla a arreglar: los datos a mano por calle (`ROAD_LANES`, `ROAD_TWOWAY`, `ROAD_REAL`) dicen a qué tramo se aplican (tipo de vía o zona), no solo el nombre; revisar todas sus entradas. Y poner el muro de la izquierda del primer tramo.
- [x] v1.4.67 **Coches aparcados al revés del sentido de la calle** (Jonay, 1-dic, v1.4.66: «pasa en muchos sitios que los coches están aparcados al revés del sentido de marcha real de la calle»): la orientación de los aparcados tiene que seguir el sentido de circulación del carril de al lado (en las de un solo sentido, todos hacia donde va la calle). Sonda en todo el mapa: aparcados cuyo frente apunta contra el sentido de su calle.
- [x] v1.4.67 (`ringClear` y `BackSide`) **El círculo de misión se corta y tiñe de amarillo lo que hay dentro** (Jonay, 1-dic, v1.4.66, Boca Papa en la torre de La Concepción, X −532, Y −356: «el círculo de misión se ve raro y Boca Papa también queda amarillo… creo que pasa en más misiones»): el cilindro de luz transparente se pinta por delante de quien está dentro, demasiado opaco, y le falta un trozo cortado en vertical (algo lo tapa: la base de la torre o una pieza invisible que escribe profundidad). Buscar la regla en el marcador de todas las misiones: que no tape a quien está dentro (opacidad, orden de pintado o sin escribir profundidad) y qué lo corta.
- [x] v1.4.67 (grupos de caminos de menos de 40 m fuera) **La gente se encierra en un cuadrado de acera en mitad de una zona peatonal** (Jonay, 1-dic, v1.4.66, X −537, Y −304, plaza junto a La Concepción, captura en la conversación): todos los peatones acaban en un trozo cuadrado de acera y no salen; si los empujas vuelven a él y van «adelante y atrás como locos», «como si fuera el único trozo de acera cuando toda esa zona es peatonal». Sospecha: la gente anda por una red de aceras y ese trozo suelto es una isla sin salida (o la plaza peatonal no cuenta como suelo para andar). Regla: las zonas peatonales y plazas cuentan para andar y no quedan islas de acera sueltas; sonda de islas en todo el mapa.
- [x] v1.4.67 **El límite de FPS dice el techo de la pantalla** (Jonay, 1-dic, v1.4.66: «aunque he puesto el limitador a 90 se queda clavado a 60»): el navegador no pinta más rápido que el monitor (su pantalla va a 60 Hz), así que el límite es solo un tope. Medir la frecuencia de la pantalla con `requestAnimationFrame` y mostrarla en la opción: «Límite de FPS: 90 (tu pantalla: 60 Hz)».
- [x] v1.4.66 **Medidor de FPS con % de CPU y de GPU** (Jonay, 1-dic): el navegador no da el uso del sistema; se muestra la CPU del juego como % del tiempo del fotograma (16,7 ms a 60 FPS) y, con WebGPU, el tiempo de la tarjeta por fotograma (`timestamp-query`) en ms y %. Con WebGL sin esa consulta, «GPU —». Hacer justo después del benchmark del paso 1. Hecho: el ámbar marca el que pasa del 85 %. Con el PC libre (1.4.66, 60 FPS con vsync): CPU 10 ms (60 %), GPU 6,3 ms (37 %): ninguno al límite; la CPU es la que más se acerca.
- [x] v1.4.65 (tras publicarla: `ruff.toml` y la orden `build` del trabajador; una orden que no existe deja su informe FALLA) **Comprobar las herramientas antes de ejecutarlas** (Jonay, 1-dic, tras la 1.4.65: «¿por qué no usas un Pester para evitar estas cosas en los scripts?»): `ruff check` (solo errores de verdad: nombres sin definir, imports que faltan, sintaxis) sobre `tools/` y `tests/` dentro de la orden `build`; y que `trabajador.hacer` pare con un error claro si el archivo de la orden no existe (en la 1.4.65 una orden repetida ya consumida no hizo nada y se leyó el informe anterior como si fuese nuevo). Hacer justo después de publicar la 1.4.65.
- [x] v1.4.65 **`huella_mundo_cmp` no es del todo fija** (v1.2.4): salió distinta una vez (161 vértices) y bien las dos siguientes con el mismo código; algo de la carga (gente o coches) entra en la cuenta. (1-dic, v1.4.65: salió distinta 3 veces seguidas, igual las tres: +290.000 vértices —hierba, coches— y −40 círculos de choque; y luego bien, sin cambiar nada. Con el mismo arranque, un volcado por objeto de la versión con y sin el cambio salió idéntico. Regla a aplicar: que la huella cuente solo lo construido —fuera los actores de `ACTORS`, la hierba y los choques de lo que se mueve— o que se tome en un instante fijo de la lógica, no tras 1,5 s reales.) Causa encontrada (1-dic): three.js hace los identificadores (uuid) con `Math.random`, el mismo azar con semilla del mundo: crear un objeto de three.js de más o de menos cambiaba lo construido después. Los uuid salen ahora de un generador propio (`parchear_uuid`, `tools/juntar_three_gpu.py`).
- [x] v1.4.64 **La geometría que cuenta el auditor duplica la de la gente** (30-nov): los conjuntos de ropa comparten el atlas de su talla y el auditor (`memoria_geometria.js`) suma los atributos de cada geometría, aunque sean los mismos arrays: ~21 MB de más. Contar cada array una sola vez (como `tests/herramientas/sonda_memoria_geo.py`). Hecho en `RevisordeCodigo/herramientas/revisor/js/memoria_geometria.js`: cada array se cuenta una vez (también los atributos entrelazados). La próxima auditoría marcará ~21 MB menos sin que cambie el juego.
- [x] v1.4.46–1.4.61 (si se pierde la tarjeta: guarda, avisa y recarga; a la segunda con WebGPU, WebGL) **Pantalla negra de golpe en la Av. de La Trinidad** (Jonay, 23-nov, v1.4.45 con WebGPU, captura `docs/referencias/jonay_1445/negro_X-103_Y93.png`, X −103, Y 93): la imagen se queda negra y el HUD sigue; teletransportarse no lo arregla (se perdió el dispositivo WebGPU). Falta la causa: `sonda_webgpu_larga.py` y la consola de Jonay («lost» / «Device»). Cerrado (Jonay, 1-dic: «ya se corrigió, fue por el cambio de día a noche, ese ya estaba revisado»): era el cambio de mapa de reflejos al anochecer, arreglado en la 1.4.61.
- [x] v1.4.63 **Algún pipeline suelto de coches del tráfico que aparecen después de cargar** (1-dic, v1.4.62): un modelo de coche que no estaba en la escena al cargar sale con su pipeline más tarde (~40 ms, de vez en cuando, `sonda_claves_gpu.py`). Precompilar un coche de cada modelo de `VMODELS` al cargar. Hecho: un vehículo de cada modelo se monta al cargar y entra en la precompilación de sombras y de la ciudad (`warmAllModels`, 13_main.js). También quita los 40–94 ms de montar por primera vez algunas motos y camiones (`sonda_pipelines_modelos.py`).
- [x] v1.4.62 (de ~240 + 440 ms a un fotograma de ~50 ms; girar la cámara por primera vez de ~100 a ~45 ms) **Tirón al subir al primer coche** (Jonay, 30-nov): la precompilación de la ciudad se cortaba (dos `compileAsync` a la vez: ahora en fila), coches, gente y materiales que se cambian al jugar (`matAlt`) se precompilan, y toda la ciudad prepara sus objetos de dibujo y sube su geometría en la carga.
- [x] v1.4.57 (`dist/` y los logs fuera de git; los 3 commits locales rehechos sin ellos y subidos: GitHub ya tiene hasta la 1.4.56; copia de seguridad en la rama local `copia-antes-limpieza-1457`; Git LFS no hizo falta) **GitHub no sube: no es el login, es el tamaño** (29-nov): el remoto sigue en la 1.4.52; cada versión sube `dist/` (HTML de 23–35 MB, mapa de 17 MB, motos y coches de 9 MB) y GitHub corta por tiempo (HTTP 408). Propuesta: sacar `dist/` y los `.log` de git, los JSON grandes con Git LFS, y rehacer los 3 commits locales sin `dist/`. Falta el visto bueno de Jonay.
- [x] v1.4.56 **Motos de Blender en el juego** (Jonay, 27-nov). Nueve modelos aprobados, cascos por tipo de moto, colores aleatorios, un solo conductor por moto y conducción por modelo.


- [x] v1.4.47 (al 75 %, 3,75 m; se quedó abierto por error, visto al repasar el 25-nov) **Flechas de dirección más pequeñas** (Jonay, 23-nov: «las marcas viales aún no son definitivas, hay muchos sitios que están mal… las flechas de dirección de la calzada, por ejemplo, son demasiado grandes, las haría un poco más pequeñas, desentonan un poco»): reducir el tamaño de las flechas pintadas en la calzada (`laneCentres`, `07_vehicles.js`; las marcas en `04f_cebreados.js`) y comparar con fotos reales. Las marcas viales en general quedan pendientes de un repaso (ver los apuntes de abajo).
- [x] v1.4.50 (se cortaba al recortar por el borde de la zona de juego: ahora se corta en el borde) **Calles que desaparecen: se ven como descampado** (Jonay, 25-nov, de noche, X −524, Y −1198: «esto es una carretera… ¿por qué es un descampado?»): es la **Calle Joaquín Turina** (residencial, un sentido, 5,5 m en el mapa; en `data/data.json` está), pero en el juego no hay ninguna calle en ese punto (`sonda_calles_en.py −524 −1198`: nada a 10 m): se pierde al cargar. No está en las zonas que se dejan fuera del mapa (`01_core.js`). Sospechosos: el filtro de «la misma calle dos veces» (`01_core.js`, quita una calle si el 80 % va a menos de 1,2 m de otra igual) u otro paso que quita calles. Regla y sonda para todo el mapa: comparar las calles de `data/data.json` con las que quedan en el juego (`DATA.R`) y listar las que faltan, con el paso que las quitó.
- [x] v1.4.50 (todos en terraza plana con muro de contención) **Los campos de fútbol tienen que ser planos** (Jonay, 25-nov, X 1969, Y 1281: «hiciste el campo de fútbol irregular, en bajada… en realidad hay una caída de terreno recta bastantes metros y luego se hace una terraza donde está el campo… eso no puede pasar en un campo de fútbol, ni en este ni en ninguno»): todos los campos en una terraza plana, con un talud o muro recto donde el terreno baja.
- [x] v1.4.50 (se encogen con sus proporciones hasta no pisar calzada) **Campos de fútbol que se salen a la calle** (Jonay, 25-nov, X 208, Y 1113: el césped y las líneas del campo, y su muro, invaden la calzada: «aquí se sale el campo de fútbol… si no cabe, reduce sus proporciones»): regla general para todos los campos y canchas: el terreno de juego se encoge (manteniendo las proporciones) hasta caber en su recinto sin pisar calzadas, aceras ni edificios. Sonda: todos los campos y canchas, cuánto pisan de calzada y cuánto habría que reducirlos. Ir junto con «campos planos» (los dos se hacen en el mismo sitio).
- [x] v1.4.50 (pintadas en todo el juego: las de los ramales de las glorietas y las medianas urbanas; las islas centrales de las glorietas siguen) **Isletas de tráfico que se atraviesan o te hacen tropezar** (Jonay, 25-nov, X −768, Y −353, Calle Marqués de Celada: «esto se atraviesa… para evitar estos problemas deberíamos hacer esto como islas de marcas viales en todo el juego… en otros el personaje se tropieza y hay que saltar aun siendo muy bajitos, debería poder subirse»): pasar las isletas a marcas pintadas en el suelo en todo el mapa, y que los bordillos bajos se suban andando sin saltar.
  - (repaso del 25-nov, a petición de Jonay: «revisa si en los pendientes antiguos hay cosas que contradicen… y si hay cosas que estén implicadas en estos fallos») **Contradice la v1.3.6** (Jonay: «toca las glorietas para que tengan bordillo»): entonces se levantaron con bordillo las isletas de los ramales de las glorietas. En la 1.4.50 esas isletas pasan a pintadas, como pidió Jonay el 25-nov, y las islas centrales de las glorietas siguen con bordillo y césped. Jonay (25-nov): «lo de los bordillos aplica a glorietas, no a islas dibujadas en el asfalto, que no son más que indicadores: eso no lleva bordillo». Hecho así.
- [x] v1.4.50 (farolas y árboles con un tablero encima a menos de su altura no se ponen; los puentes, por la altura del asfalto dibujado) **Farolas que atraviesan los puentes desde abajo** (Jonay, 25-nov, X 109, Y 1266, puente sobre la Autopista del Norte en Cercado Mesa: «no puede haber farolas que atraviesen puentes desde abajo»): una farola de la calle de abajo asoma por el tablero del puente. Regla general: ninguna farola (ni árbol, señal o poste) cuya altura llegue a un puente o paso elevado que tenga encima; al colocarlas, comprobar si hay un tablero por encima (calles con puente, `RAISE`, `bridgeProfile`) y moverlas o quitarlas. Sonda: todos los objetos altos del mapa con un tablero encima a menos de su altura.
- [x] v1.4.50 (nunca en la calzada: acera de enfrente o terreno de detrás) **Contenedores de la Calle Teobaldo Power en mitad de la calzada** (Jonay, 25-nov, X −769, Y −384: «estoy harto de verlos en medio de la carretera… pégalos a la izquierda en la acera o incluso en el trozo que queda más allá de la acera, que no hay nada»): en la 1.4.48 se pasaron a la franja de aparcamiento (`05q_inicio.js`, distancias `[0.78, 1.05, 1.32, −1.1]`) y quedan en el carril. Llevarlos a la acera de la izquierda o al terreno vacío detrás de ella.
- [x] v1.4.50 (un edificio del Catastro la tapaba; regla general: el Catastro no entra en nada hecho a mano) **Regresión: la casa de la Calle Tacoronte ya no tiene garaje ni botón** (Jonay, 25-nov, v1.4.49, X 1994, Y 1272: «ya no hay garaje en la casa de calle Tacoronte ni botón ni nada»): la fachada sale sin la puerta del garaje. Seguramente el recorte de «las calles mandan» o el cambio por los edificios del Catastro le quitó la casa propia (`05p_casas.js`, `buildTac67`).
- [x] v1.4.48 (al día con los coches aparcados en BatchedMesh, el fútbol del Obispo y el rifle; la 077 encontró que `inAnyBuilding` recorría los ~18.000 edificios en cada llamada: ahora con rejilla, la carga baja de 31 a 18 s) **Pruebas antiguas que fallan desde la 1.4.42** (24-nov, al pasar las pruebas de lo tocado en la 1.4.48; pasaban en la 1.4.42, la última vez que se pasaron): `prueba_076.py` (rifle de agua: el fuego no se apaga; parkings), `prueba_077.py` (juntado de mallas: error «inst» en la carga compartida), `prueba_079.py` (rifle de agua: en la foto el personaje sale con los puños, sin el rifle; `angulo_antebrazo` 21 < 25), `prueba_mapa_reventon_1439_gpu.py` (`barrierScan`, `garage` —busca `s.inst` en los aparcados, que desde la 1.4.44 van en BatchedMesh— y `rimLod`). Ver cuáles son fallos del juego y cuáles pruebas desfasadas. `prueba_futbol.py` y `prueba_trinidad.py` ya están al día (orden del Obispo, Trinidad a 6 m).
- [x] v1.4.47 (la matrícula va en el hueco que el modelo tiene para ella, `PLATE_Y`; el Gold lleva una matrícula negra con «GOLD» en dorado) **Se ve a través del Linguini por detrás** (Jonay, 23-nov: «se ve a través del coche… ¿dónde estaba la matrícula?»; «la matrícula del Linguini es más espectacular, debe poner GOLD»): el hueco de la matrícula del modelo (0,54–0,60 m) no tenía nada detrás.
- [ ] ◐ **Reflejo de las farolas en la chapa al pasar por debajo** (Jonay, 23-nov: «¿y se reflejará en la chapa la farola al pasar debajo?»): la pintura refleja solo el cielo (`setCarEnv`). Propuesta: de noche, una única luz puntual cálida que se coloca en la cabeza de la farola más cercana al coche del jugador (o a la cámara) y salta de una a otra; con el barniz deja un brillo que recorre la chapa, y de paso ilumina a la gente y los coches cercanos. Medir el coste (una luz más en todos los materiales) con `sonda_webgpu.py`.
  - Jonay (23-nov): «me gustaría esos reflejos también cuando tengamos carteles luminosos y cosas así»: que la misma idea valga para los rótulos luminosos de las tiendas (`SIGN.mats`) y otras luces de la calle: la luz que se mueve toma el color de la fuente luminosa más cercana (farola, cartel, semáforo), o un pequeño mapa de reflejos de la calle hecho de vez en cuando alrededor del coche (más caro: medirlo).
- [x] v1.4.46 (barniz en todos los coches con reflejo propio y granito metalizado) **Pintura metalizada con brillo** (Jonay, 23-nov: «¿habría forma de que el color de los coches tenga una textura más metálica brillante? Ahora es demasiado liso el color, sin brillos como una carrocería real»): la pintura es un `MeshStandardMaterial` (`06b_vmodels.js:820`, rugosidad 0,3, metal 0,5; el Gold 0,18/0,95) y los aparcados van en un BatchedMesh con su propio material (`gpuParkedPaint`).
  - Propuesta: `MeshPhysicalMaterial` con **barniz** (`clearcoat` 1, `clearcoatRoughness` ~0,05): capa de brillo nítido que refleja el cielo y el sol encima del color, como una carrocería de verdad; debajo, metal ~0,6 y rugosidad ~0,35 para el metalizado. Opcional: un «granito» de metalizado (ruido fino en la rugosidad/normal, en TSL para WebGPU). Ajustar el reflejo del entorno (`scene.environment`, `13_main.js:146`) para que se note de día y de noche con las farolas.
  - Coste: el material físico es algo más caro; probarlo primero en el coche del jugador y los cercanos (los lejanos y aparcados, con el de ahora) y medir FPS con `sonda_webgpu.py`.
- [x] v1.4.45 **Un sonido de motor para cada tipo de vehículo** (motor sintetizado por tipo, caja automática en el velocímetro, coches de alrededor con Doppler; el claxon ya era por tipo: `HORNS`)
- [x] v1.4.44-45 **Más distancia de dibujado** (detalle ×2, visión 1.500 m, gente 255 m, coches 540 m)
- [x] v1.4.44 **Gente más ligera de lejos** (cuerpo simplificado a más de 35 y 70 m, `humanLoGeo`; ojos y cejas fuera a más de 40 m) y **sombras ligeras de aparcados** (versión lejana) y **de gente** (hasta 25 m). Llamadas de dibujo de ~1.060 a ~735 por fotograma; WebGPU 62-69 FPS, WebGL 52-63.
- [x] v1.4.44 **Sombreadores de sombra preparados al cargar** (`precompileShadows`, `05w_optimiza.js`): un dibujo con la zona de sombras abarcando todo el mapa y todo visible; la auditoría ya no ve sombreadores `depth` preparados por el camino (antes 2 tirones).
- [x] v1.4.44 **60 FPS en alta a 1080p**: nubes del cielo precalculadas en una textura (~4 ms menos), posiciones de la ciudad quieta fijadas y huesos de la gente lejana sin recalcular; **WebGPU en pruebas** con `?gpu=webgpu` (cielo y 7 materiales en TSL).
- [x] v1.4.43 **Curvas a gran velocidad** (gira más pero más despacio), **golpes más justos** (sin daño por debajo de ~36 km/h; un roce cuenta como un golpe), **barra de salud con el %** (roja y parpadeando al 15 %), **carreras de controles sin volver por la misma calle**, **C. Tacoronte 67 en espejo y sin número**, **three.js r187** y `build.py` sin el borrado del archivo de coches viejo.
- [x] v1.4.40 **Límite de 60 FPS** en el mundo 3D y en los minijuegos, también en monitores de alta frecuencia; las simulaciones conservan sus pasos de tiempo.
- [x] v1.4.41 **Golpe invisible en la Autopista del Norte** (X 1898, Y 3225: la baranda del tablero empujaba hacia su esquina, de frente), **menos giro a gran velocidad**, **peatones fuera de puentes y calles elevadas o hundidas**, **C. Tacoronte 67 con su garaje y el Linguini Gold Edition** (botón que abre el portón), **Niza Nano rehecho** y **créditos al día** (sin Kenney).
- [x] v1.4.42 **Fuera el nombre de Kenney** (`data/coches.json`, código y herramientas), **mano izquierda en el rifle al apuntar** y **las 13 pruebas viejas que fallaban, al día** (la batería completa vuelve a pasar).

- [x] v1.4.39 **Linguini Reventón híbrido** con el capó corregido, las ópticas a ras y las llantas aprobadas.

- [x] v1.4.39 **Vallas, quitamiedos y pretiles respetan la calzada** a su altura; despejado el cruce de la avenida de los Menceyes; la auditoría busca barreras lineales también tras construir el mapa.

- [x] v1.4.39 **Garajes subterráneos con coches del catálogo que se pueden conducir**; los aparcados conservan las llantas detalladas a media distancia.

- [x] v1.4.39 **Peatones por arcenes y aceras**, cruzando deprisa y sin meterse en autopistas ni enlaces; avisos de zona peatonal solo en calles peatonales del casco, plazas y canchas.

- [x] v1.4.39 **Diario: seguir una misión en curso o la siguiente de una línea**, con su ruta en su color en el mapa y el minimapa; reiniciar en las misiones completadas.

- [x] v1.4.39 **Reacciones al chorro de agua**: frases distintas; la mitad de los peatones huye y la otra persigue al jugador y puede empezar la pelea 2D.

- [x] v1.4.39 **Luces de freno más intensas** conservando el rojo de la óptica.

- [x] v1.4.39 **Paradas del tranvía que siguen la curva y el desnivel**, rampas apoyadas en el suelo, cebreado de Pedro Zerolo por encima de la plataforma y plazas que invadirían las vías descartadas.

- [x] v1.4.38 **Integrar las doce revisiones aprobadas** (Jonay, 21-nov). Troceen C33, JTM Capítulo 3, Yoos Cartabón, Pancho Teypan, Piki Crocante, Totuya Yaiza Cross, Guanchazen Helado, Totuya Carlota, Newton Style 3, Martini Hubli, Fierilla 440 y Seta Gomera. Cerca y lejos activos; paquetes y referencias de llantas en `Blender/coche/revision-llantas-aprobadas/` y `Blender/coche/revision-tanda-05/c33/`. La librería ofrece diez diseños de llanta con centros lisos.

- [x] v1.4.37 **Faros delanteros visibles de noche y pasos más suaves** (Jonay, 20-nov). Faro emitido por su propia óptica y pisadas de muestra A con ganancia a la mitad.

- [x] v1.4.36 **Ocultar el indicador de arma mientras conduces**. Se restaura al salir del vehículo en PC y móvil.

- [x] v1.4.36 **Completar la leyenda del mapa**. Jugueterías e iconos de lugares y rutas identificados en todo momento. Los marcadores del mapa conservan sus condiciones de aparición.

- [x] v1.4.35 **Salida de la carrera del Canarión en el sentido de La Trinidad**. El círculo queda por delante del coche prestado y ambos coches se orientan hacia el primer tramo.

- [x] v1.4.35 **Revisión de controles de Xbox, móvil y minijuegos**. Radio con leyenda contextual, navegación con mando y ayuda según dispositivo.

- [x] v1.4.31 **Canciones originales en las tres emisoras y rótulo de la radio**. La radio reproduce diez MP3 y el HUD muestra el nombre de la emisora, el tema y el atajo para cambiar.

- [x] v1.4.30 **Pinos blancos en Camino Tornero** (Jonay, X −1338, Y −720). Corregidos los colores de corteza y copa en los datos del juego y en el exportador de Blender.

- [x] v1.4.29 **Agrupación de piezas estáticas de los monumentos**. Se combinan piezas opacas compatibles dentro de los grupos marcados, con su orden de dibujo y sombras. Sigue pendiente medir el objetivo de 60 FPS en recorridos completos.

- [x] v0.79.0–v0.85.0 **Máquinas recreativas, GOFIO-8, cartuchos y apertura del torneo**. El plan original está en el archivo de esta revisión.

- [x] v0.56.0 **Programadas las 12 misiones de la tanda de historia**. El plan original queda archivado.

- [x] v1.1.8 **Paredes exteriores del solar en La Trinidad, X −191, Y 366**. Se corrigió la orientación de los solares de ese lado. Revisar ese punto si reaparece el fallo.

- [x] v1.1.4 **Empedrados superpuestos en la Plaza de La Concepción**. Se separaron sus alturas en el punto reportado (X −517, Y −289).

- [x] v1.1.1 **Plazas de aparcamiento fuera de los carriles**. El generador excluye las plazas de los recintos cuando pisan la calzada. La v1.4.27 aplica la exclusión también al poblar aparcamientos; las marcas dudosas de calles concretas conservan su apunte.

- [x] v1.1.0 **Excluir aparcados de la autopista**. La exclusión reconoce también vías rápidas por su nombre. El aviso antiguo carecía de un punto concreto para volver a comprobar.

- [x] v0.99.7 **Supuesto poste de Juan de Vera de la auditoría**. Era el alcalde de la misión.

- [x] v1.4.9 **Comprimir los modelos propios**. Las mejoras del dibujo de tráfico quedan en el objetivo de 60 FPS.

- [x] v1.1.6–v1.1.7 **Formato de los módulos y extracción de piezas comunes del pixel art**.

- [x] v1.1.8–v1.2.4 **Evitar dibujar el 3D detrás de los minijuegos a pantalla completa y precargar imágenes y dibujos 2D**.

- [x] v1.3.7–v1.4.1 **Texturas de Poly Haven en suelos, tejados, terreno, muros, iglesias y cantería**.

- [x] v1.2.4 **Avisos duplicados tras reformatear el código**. La auditoría volvió a reconocerlos tras el cambio en los números de línea.

- [x] v1.4.28 **Recorte suave del horizonte y visibilidad por celdas** (Jonay, 19-nov). Menos comprobaciones de malla por malla y alcance de la ciudad 75 m menor en alta y 45 m menor en media con cielo despejado. Las vistas de prueba retienen el paisaje de fondo y el detalle cercano.

- [x] v1.4.27 **Preparar los dibujos de la pelea al abrir**. La auditoría final ya no detecta trabajo extra al abrir ni al cerrar.

- [x] v1.4.27 **Prólogo hacia La Trinidad y meta del Canarión cerca de Sastrón** (Jonay, 19-nov). Coco junto al café, Sastrón y la reunión junto a La Trinidad. La primera victoria cubre el pago al sastre.

- [x] v1.4.27 **Clever OneTwo**. En tráfico y aparcado, célula plateada y paneles teñibles, guardabarros aprobados.
- [x] v1.4.27 **Variedad de color en circulación y aparcado**. La misma paleta de 21 pinturas para calles y aparcamientos, con libreas fijas.
- [x] v1.4.27 **Atraco en la farmacia cerca del Ayuntamiento**. Termina en Las Quinteras, con huida a pie por sus pasillos de servicio.
- [x] v1.4.27 **Rodeos del GPS**. Salida en ambos sentidos cuando es posible, ruta directa en la misma calle, menos incentivo para ir por autopista y penalización leve por giro.
- [x] v1.4.27 **Récords con iniciales antes de CONTINUE**. Récord guardado antes de continuar en GUFO, Bencomo y Guanche Guarriors.
- [x] v1.4.27 **Pistola: apuntar antes de disparar**. En ratón y botones táctiles.

- [x] v1.4.26 **Variedad de colores en el tráfico** (Jonay, 18-nov). 17 colores civiles, blanco al 9 % y libreas fijas.

- [x] v1.4.25 **Seis estilos de velocímetro** (Jonay, 19-nov): básico, trabajo, urbano, todoterreno, lujo y deportivo.

- [x] v1.4.24 **Aviso de 3 FPS descartado** (Jonay, 19-nov): al volver a la misma versión en Cloudflare funcionó bien.

- [x] v1.4.24 Redondeo de curvas y giro progresivo de los coches de misión y competidores.

- [x] v1.4.24 Velocímetro separado del arma y corrección de la pausa al entrar en los minijuegos 2D.

- [x] v1.4.23 **Revisión de por dónde llevan las misiones; el Torneo y la Copa van hacia su final con saltos cortos** (Jonay, 17-nov).
- [x] v1.4.22 **Obispo presentado al firmar la banda; rifle de agua (postura, chorro continuo hacia la mira, banco de Boca Papa, aviso de acierto); euros y precios del rifle y las bolitas; misiones de camino a la siguiente; noche más clara; sin franja de monte flotando; hierba solo en el campo y nunca flotando; peleas sin parón al empezar** (Jonay, 17-nov).
- [x] v1.4.22 **Rivales que conducen como coches (curvas con radio, frenada real, derrapes); campos y canchas vallados con accesos hacia la calle; controles de móvil (pausa, diario, golpe/radio, enderezar, mando de minijuegos)** (Jonay, 17-nov).
- [x] v1.4.22 **El coche de los malos traza fatal las curvas** (Jonay, 3-nov): resuelto con la conducción nueva.
- [x] v1.4.21 **Camión de la basura y guagua propios: ya no queda nada de Kenney** (Jonay, 17-nov).
- [x] v1.4.20 auditoría APTO CON AVISOS: +5 % de geometría en RAM (59,8 → 62,8 MB) por los camiones, bomberos y taxis propios, más detallados que los de Kenney. Aceptado.

- [x] v1.4.20 **Fuera Kenney (salvo la basura): camiones, furgones, grúa, bomberos y 3 taxis propios; pesos para ver todos los modelos** (Jonay, 17-nov).

- [x] v1.4.19 **Sirena más suave y que baja con la distancia; policía (3 modelos) y ambulancia propias sin teñir; Fita Triplon, Totuya Hilos y Niza Navarra** (Jonay, 17-nov).

- [x] v1.4.18 **La huida de la farmacia va hacia el Ayuntamiento** (Jonay, 17-nov): coche hacia la siguiente misión y huida a pie por la calle; el camino del Camino Tornero solo de reserva.

- [x] v1.4.17 **Las misiones te llevan hacia la siguiente** (Jonay, 17-nov: «el comienzo y final de la misión en una zona fijada, pero que vaya en un sentido que nos acerque a la siguiente... ir recorriendo la ciudad»): los recorridos de las misiones acaban en la siguiente de la misma línea, o lo más cerca posible (`routeToward`); se quitan los encuentros en la acera de la 1.4.16. Torneo y Copa con canchas en cadena (`chainCourts`).

- [x] v1.4.17 **5 coches propios más** (Raul Koala, Piyo Compi, Guanchazen Cassi, Farm Traficc, Seta 128): 4 sustituyen furgonetas de Kenney.

- [x] v1.4.16 **El Blanco accesible al empezar** (Jonay, 16-nov; captura `docs/referencias/capturas/2026-11-16_inicio_circulo_blanco.png`): `reachNear` lo pone donde se llega andando en línea recta, con su círculo.

- [x] v1.4.16 **Ruta a los siguientes controles más visible** (Jonay, 16-nov: «el siguiente se ve de un amarillo muy tenue»): amarillo fuerte con borde oscuro.

- [x] v1.4.16 **Pilotos traseros sin rectángulo en los coches propios** (Jonay, 16-nov): se encienden sus propias caras rojas (`G.tail`); Kenney sigue con las cajas.

- [x] v1.4.15 **Coches propios aparcados con sus propias ruedas** (Jonay, 16-nov: «los coches aparcados siempre llevan cilindros en lugar de las ruedas del modelo»): `template()` usa las ruedas del modelo en los coches propios y deja el cilindro para los de Kenney.

- [x] v1.4.14 **40 coches propios con la librería nueva y 13 de Kenney menos** (Jonay, 16-nov): los 27 ya integrados con su versión nueva y 13 nuevos que sustituyen a 12 de Kenney (+ el Reventon). Para quitar del todo Kenney faltan furgonetas, pick-ups, camiones y servicios (ver la entrada de PENDIENTES).

- [x] v1.4.14 **Versión web para Cloudflare Pages** (Jonay, 16-nov): `build.py` hace `dist/web/`; `zip_testers` la deja en `E:\Claude\GTA La Laguna\Cloudflare\` y en zip (`tools/web_testers.py`). Ya no se hace el zip con `Jugar.bat`.

- [x] v1.4.13 **Raul Cactus, el modelo de Fable, en el juego** (Jonay, 12-nov): 13.508 triángulos de cerca y 1.170 de lejos (`Blender\coche\cactus_modelo2.json`, comprimido en `kenney_cars.json`); sustituye al Guagüen Te-Roque (peso 8 → 0) y sale igual que él.

- [x] v1.4.3 **Troceen C33, primer coche propio hecho en Blender** (Jonay, 11-nov): versión del juego de 11.900 triángulos y lejana de 1.200; sustituye al Limonero Ce-Tres.

- [x] v1.4.2 **Auditoría 1.4.1 (en la 1.4.2 bajan a 73): programas de shader 67 → 75** (APTO CON AVISOS; también pintar_ms 15,3 → 17,5): `stoneWorld`/`plasterWorld` compilaban un programa por cada fuerza y tamaño; ahora son uniforms (02_textures.js).

- [x] v1.4.0 **Nada debajo de los pasos de cebra y cebreados** (Jonay, 11-nov): asfalto liso encima de las rayas de los carriles y sin flechas/STOP/ceda dentro (`markClear`, 04f_cebreados.js; sonda `sonda_pasos_cebra.py`).

- [x] v1.3.8 **Flechas sobre la raya entre carriles** (Jonay, 11-nov, Av. de los Menceyes X 1600, Y 1820): una flecha en medio de cada carril (`laneCentres`, 07_vehicles.js).

- [x] v1.3.7 **Pintado 20–21 ms en las auditorías 1.3.5 y 1.3.6**: era ruido; en la 1.3.7 vuelve a 16,8 ms (APTO, sin avisos).

- [x] v1.3.6 **Glorietas: isletas con bordillo, flechas de carril y la del Padre Anchieta** (Jonay, 11-nov): isletas de las calles elevadas con bordillo, flechas recto+derecha / recto+izquierda en las entradas de dos carriles, y los anillos ovalados (Padre Anchieta, La Candelaria, Gracia…) con isleta y líneas a lo largo del anillo real (`src/04f_cebreados.js`).

- [x] v1.3.5 **Glorietas y zonas cebradas de todo el mapa** (Jonay, 11-nov): marcas de glorieta en las 52, isletas cebreadas en las entradas/salidas y cuñas donde una calzada se abre o se junta (`src/04f_cebreados.js`, sonda `sonda_cebreados.py`).
- [x] v1.3.5 **Flechas, líneas de STOP/ceda y carril de los coches centrados entre las bandas de aparcamiento** (Jonay, 11-nov): `edgePark`/`laneOff`/`laneHalf` en `07_vehicles.js`; sonda `sonda_marcas_aparca.py`.

- [x] v1.3.4 **Pintado 16,8 → 20,1 ms en la auditoría 1.3.3**: era ruido de medida; en la 1.3.4 vuelve a 16,9 ms.

- [x] v1.3.2 **Pintado más lento con la hierba** (auditoría 1.3.1: 17,8 → 21,6 ms): en la 1.3.2, con la hierba fuera de aceras y calles, 16,8 ms y 18 000 triángulos menos.

- [x] v1.3.2 **Avenida de los Menceyes: dos carriles por sentido y sin aparcamiento junto a la mediana** (Jonay, 10-nov, X 578, Y 1244: «es dos carriles en cada sentido; en el sentido de bajada no hay aparcamiento ni en el de subida por la zona central; solo hay aparcamiento en algunas zonas a la derecha del sentido de marcha»): cada calzada a 2 carriles (7,4 m, antes 11,7 con aparcamiento a los dos lados); aparcamiento solo a la derecha donde el OSM lo marca. Con la calzada más estrecha el Edificio El Valle (X 569, Y 1214) ya casi no la pisa.
- [x] v1.3.2 **Hierba en aceras, calles, adoquines, vías del tranvía y junto a edificios** (Jonay, 10-nov, Av. Leonardo Torriani X 113, Y 432 y Av. de los Menceyes X 251, Y 854): cada mata se comprueba contra calzadas y aceras, el tranvía y sus paradas y los edificios; en los descampados, ninguna a menos de 12 m de una calle ni de 8 m de un edificio (en ciudad eso es acera ancha o explanada).
- [x] v1.3.2 **Espadaña de Santo Domingo flotando** (Jonay, 10-nov, C. Santo Domingo X 102, Y 232): se pone sobre la pared más cercana de la planta del convento, a lo largo de ella (antes caía en una esquina vacía del rectángulo).

- [x] v1.3.2 **Árboles dentro de edificios, en mitad de aceras y en la carretera** (Jonay, 10-nov, X 144, Y 80 y X 284, Y 155, capturas: «eso no puede pasar, y mucho menos en medio de una carretera»): el tronco nunca en una calle (también puentes y túneles) ni dentro de un edificio; la copa no entra en edificios ni en tableros de puente (si no cabe, árbol más pequeño o de calle, o ninguno); en las aceras, solo árbol de calle o palmera en alcorque junto al bordillo, y ninguno en aceras de calles estrechas. Quitados o cambiados: 367 en calzada, 95 en edificios, 74 en aceras, 33 por copa y 17 junto a puentes.

- [x] v1.2.8 **Personajes un 5 % más pequeños** (Jonay, 10-nov, tras los coches): `HUMAN_SCALE` en `06_actors.js` (vale para el modelo con huesos y el antiguo).
- [x] v1.2.7 **Coches más pequeños** (Jonay, 9-nov: un 10 %; 10-nov: «por ahora un 5 %… en todas sus dimensiones»): todos los modelos, guaguas y motos un 5 % menos de largo, ancho y alto (`CAR_SCALE` en `06b_vmodels.js`), también su física y su choque. Si hace falta, el otro 5 % es cambiar ese número.
- [x] v1.2.7 **Calles al ancho entre fachadas** (Jonay, 10-nov: «las calles que corten como la de C. Barcelona haz más estrecha la calle, ha sido un fallo ampliarlas de inicio»): `narrowToGap` (04b_recorte.js) vale ya para toda calle de principal hacia abajo, también en el casco (salvo autopistas, enlaces, vías rápidas, glorietas, puentes y túneles y la Av. de La Trinidad, que tiene lo suyo), y estrecha hasta el hueco real (el 10 % más estrecho de lo medido; si el eje cae dentro de un edificio, al mínimo de sus carriles). C. Barcelona: de 10,4 a 4 m. Auditoría: choques con edificios 94 → 58 (críticos 3 → 2).
- [x] v1.2.6 **Auditorías 1.2.0–1.2.5 limpias** (Jonay, 10-nov: «termina todo lo de las auditorías»): la de la 1.2.6 sale **APTO** sin avisos. Hecho: fútbol sin dibujos al jugar (1.2.4), tirón del maleante (1.2.5), alcalde y El Blanco fuera de la calzada (`safeSpot` busca primero sitio fuera de ella), latas del tiro, vector de la pelea y figuras «calentadas» (sin avisos nuevos del análisis), `prueba_076` más robusta (el chorro probaba con 4 peatones; ahora 8). Lo que queda en los informes no son avisos nuevos:
  - Mapa: 94 edificios que invaden la calzada (3 críticos: C. Barcelona X −15, Y 217, donde la calle de un sentido mide 10,4 m; y un servicio en X −858, Y 70) → es el apunte ● «Edificios: recortar solo lo que pisa la calzada». Obstáculos: quedan 7 «bajos» (contenedores de Teobaldo Power pegados al bordillo, a propósito; señales de la isleta de Marqués de Celada; dos postes de un servicio en X −3018, Y −49).
  - Análisis de código: ~40 avisos altos conocidos en funciones que el analizador cree de cada fotograma por el nombre (`get`/`set` del guardado, sprites con caché de los minijuegos, `geo()` de la ciudad, `cBox`…); se hacen una vez. Cambiarles el nombre los haría «nuevos» una vez.
  - Las métricas de los minijuegos (0,3 ↔ 0,4 ms) bailan de una medición a otra: ruido.
  - Los vértices pasan de 7,94 M a 7,98 M en la 1.2.6 sin cambios en la ciudad (huella igual): probablemente gente o coches a la vista al medir.
- [x] v1.2.5 **Tirón al escaparse el maleante** (Jonay, 3-nov): era el comienzo de la pelea 2D (0,9 s: figuras dibujadas de golpe y la ciudad lejana del fondo subida a la GPU). Figuras dibujadas antes en ratos libres y fondo solo con lo cercano: 0,06 s. Sonda `tests/herramientas/sonda_maleante_gpu.py`.
- [x] v1.1.9 v1.1.0 (red de seguridad que te devuelve a la calle; la sonda `sonda_caidas.py` no encuentra ahí un tablero sobre un tramo bajo, así que la causa sigue sin saberse: falta reproducirlo conduciendo por ese enlace) **¡Bloquea la misión! El coche se cae a través de la calzada en el enlace de la Autopista del Norte** (Jonay,
  3-nov, X −3292, Y −161, captura de noche, misión del queso del aeropuerto: «me he caído por aquí con el coche mientras
  seguía a la furgoneta del queso; él también se cayó pero pudo seguir; esto es súper bug porque impide hacer la misión,
  me dejó bloqueado»): en la unión del puente con la calzada el suelo deja pasar el coche y queda atrapado debajo del
  tablero. Dos arreglos:
  - el sitio: mirar la altura del suelo en ese tramo (`ROADY`, tableros `DECKS`) y cerrar el hueco entre el puente y la
    calzada; buscar con una sonda otras uniones donde el suelo de conducir dé un salto hacia abajo de más de 1 m;
  - una red de seguridad general: si el coche (o el jugador) queda más de ~2 m por debajo de la calzada o atrapado sin poder
    salir unos segundos, devolverlo a la calzada más cercana en su sentido (como hacen los GTA). Que valga también para los
    coches de las misiones.
  - v1.1.9: la causa era el puente de la glorieta sobre la autopista: tenía que subir 5 m en 15 m y dejaba un escalón de 1,6 m donde se juntaba con la glorieta. Ahora la autopista va en trinchera ahí (6 m), como junto a Los Rodeos, y el puente queda a nivel (`TF5T`, `prueba_119.py`).
- [x] v1.1.9 v0.78.0 (tramos elevados que bajan a la calle donde acaban: Travesía Andenes/Av. Ghandi X 820 Z 3494 y Vía de Ronda X 377 Z −268; rampa X −495 Z 683 de 1,2 m a 0,4 m; queda la **rampa del HUC X 2210 Z 3312**: la boca de la rampa empieza 2 m honda justo donde la cruza la calle de servicio, y el coche cae dentro: hay que acortar la rampa o mover el cruce) v0.55.0 **Uniones de túneles y puentes con la vía normal** (hecho: Vallado y boca de la Vía de Ronda) (Jonay, 7-oct): salida del túnel de Camino el Vallado
      (X −942 Z 86 / X −928 Z 64): la losa de arriba se superpone a la salida y no deja salir, y por las paredes
      laterales se ve a través (no debería verse el exterior a través de las paredes del túnel). Vía de Ronda
      (X 388 Z 1499): en la boca confluyen calles y los coches se hunden/chocan. Revisar todas las uniones.
  - v1.1.9: una calle a nivel que cruza o toca una trinchera de 0,3–3 m la deja a nivel debajo de ella y la trinchera empieza a bajar después (≤22 %) (`shallowCrossCaps`): la rampa del HUC ya no está hundida en el cruce.
- [x] v1.1.9 v0.78.0 (comparado: la TF-5 pasa **a nivel** bajo el puente de Cam. San Lázaro; en la realidad va en trinchera: hundirla es un cambio grande, por decidir) Repasar con las fotos del aeropuerto la zona ya hecha alrededor (San Benito, El Coromoto, autopista TF-5). v0.72.0: visto en las fotos que la TF-5 pasa en trinchera bajo la Rotonda Sempiterno y bajo el puente de Cam. San Lázaro; queda por comparar en el juego.
  - v1.1.9: la TF-5 va en trinchera de 6,5 m entre X −2470 y X −1620 (Rotonda Sempiterno y puente de Cam. San Lázaro, que quedan a nivel del suelo) con sus ramales bajando y subiendo; y otra de 6 m junto a la salida del aeropuerto (X −3290). Fotos `calzadas_-1815_-212_*`, `calzadas_-2270_-228_*`.
- [x] v1.1.8 **Para mirar** (visto en las fotos de la 0.77, ya estaba antes): en la Plaza del Adelantado y en el casco hay **marcos
      grises flotando** sobre las fachadas (vigas horizontales a la altura del tejado y algún poste suelto), en
      X 105 Z −45 mirando a la plaza y en X −60 Z −230 mirando a X −10 Z −150. ¿Soportales/pérgolas mal colocados?
  - v0.85.1: fotografiados (`tests/shots/v0851_marcos_*.jpg`, `prueba_0851.py`). Se ven vigas grises largas a unos
    8–12 m, en polilínea sobre las plazas, y en una foto dos postes con un frontón. No son calles elevadas (ninguna vía
    sube más de 2 m allí) ni objetos sueltos: están dentro de las piezas juntadas de la ciudad. Siguiente paso: sacar
    las fotos sin juntar (`?revisor=1`) ocultando cada material, para saber qué código las dibuja.
  - v1.1.8 (`sonda_origen.py`, `sonda_rayos.py`): **no es un fallo del juego**: las dos fotos se sacaban con la cámara *dentro* de un edificio (X 105, Y −45 está dentro del Palacio Nava; X −60, Y −230 dentro de otro del casco). Desde dentro no se ven las paredes (solo se pintan por fuera) y sí la cornisa, la portada y la banda del tejado: eso eran los «marcos».
- [x] v1.1.6 **Nombres de coches demasiado parecidos a las marcas reales** (Jonay, 3-nov: «algunos nombres de los coches se
  identifican demasiado… y en una misión sale un SEAT; eso está mal, no puede haber marcas reales»): en la 1.1.3 el «Seat
  gris» de la misión de la Secreta pasa a «coche gris». Falta repasar la lista de `06b_vmodels.js` (Volksgofio, Tollota,
  Jiundái, Quia, Renol, Pijó, Opal, Citrón, Fiá, Nisanto, Susuki, Fordo, Merceditas, Mitsubichi, Asiento…): proponer a
  Jonay nombres que solo recuerden de lejos (p. ej. por el país o un chiste canario) y buscar marcas reales en todos los
  textos (misiones, rótulos, radio).
- [x] v1.1.6 **Banda de aparcamiento: raya continua corta al principio y al final** (Jonay, 3-nov, foto de C. Narciso de Vera): junto al paso de cebra la banda empieza con una raya continua transversal. La 1.1.4 ya la pinta discontinua y sin dividir plazas; falta esa raya en los extremos (`laneMk` / `ribbon`, `04_world.js`).
- [x] v1.1.4 **Puentes: grietas en las uniones y sin marcas viales** (Jonay, 3-nov, Vía de Ronda X 631, Y 600, captura: «en
  muchos puentes se ven como grietas en las uniones y pierden las marcas viales»): en la junta entre la calzada y el
  tablero del puente queda una raja fina (se ve el fondo) y las líneas del carril se cortan en todo el tablero. Cerrar la
  junta (que el tablero empiece donde acaba la calzada, solapando un poco) y pintar las líneas también sobre los puentes
  (la 0.99.6 ya lo hizo en parte: mirar por qué aquí no).
- [x] v1.1.4 **Choque invisible corriendo junto a las vías del tranvía** (Jonay, 3-nov, X −193, Y 337, captura): a pie se choca
  con algo que no se ve en la acera junto a la Av. de La Trinidad. Buscar el colisionador suelto (sonda en ese punto).
- [x] v1.1.3 **Esc no pausa ni saca del fútbol** (Jonay, 3-nov: «al darle a Esc no me saca del furbito, ni pausa ni nada»): en
  pantalla completa el navegador se queda la tecla Esc (sale de la pantalla completa o suelta el ratón) y no llega al
  juego. Abrir la pausa del minijuego también cuando se sale de la pantalla completa o se suelta el ratón
  (`fullscreenchange` / `pointerlockchange`), con «Seguir» y «Salir del minijuego»; y que P pause en todos los minijuegos.
  Repasarlo en fútbol, basket, pelea, recreativas y Achamán.
- [x] v1.1.3 **La Mirladora: pezón oscuro y falda corta de cuero oscuro** (Jonay, 3-nov, eligió en la hoja de variantes
  `tests/shots/mirla_variantes.png`, hecha con `tools/sprites_ext/mirla_variantes.py`): pezón «Oscuro» (100, 58, 48) y la
  falda «Corta de cuero oscuro» (la corta teñida como el taparrabos, `TAPA`, que se levanta al caer). Mejillas y pelo, como
  están. Rehacer su hoja (`mirla_nat.py`) y la de montada en el lagarto (`riders.py`, `lz_mirla`) y cambiar solo esas dos en
  `src/09jy_sprx_data.js` (no hay en el PC las salidas de las demás para volver a juntarlo todo con `pack.py`).
- [x] v1.1.3 **Guanche Guarriors, campamento: más tiempo para recoger y más fácil pegar a los ladrones** (Jonay, 3-nov: «en el
  campamento hay que dejar más tiempo para recoger lo que soltaron los ladrones cuando terminan de salir, al menos 3–4
  segundos extra; además es muy difícil golpearlos, debes coincidir demasiado en altura, hay que ampliar el margen»): al
  irse el último duende, la fase sigue 3–4 s más para recoger lo que cayó; y el margen de profundidad (eje Y del suelo) para
  acertarles, más ancho (p. ej. el doble). `09m_guanche.js` (fase `camp`, `campT`).
- [x] v1.1.3 **GUFO: la barra de mejoras se entiende mal** (Jonay, 3-nov: «no entiendo qué aporta velocidad… y doble se puede
  elegir cuando ya tienes láser, ¿tiene eso sentido?»; decidido: «pon un indicador de velocidad; si tengo doble sí puedo
  pasar a láser, que es mejor, pero empeorar no tiene sentido; hay que poner indicador de los niveles de lo que vas
  comprando»). `09l_naves.js`:
  - DOBLE no se puede coger si ya tienes LÁSER (sale en gris); de DOBLE sí se puede pasar a LÁSER.
  - Indicador de niveles en la barra: VELOC con sus 4 rayitas (o «VELOC 2/4»), OPCIÓN 0/2, y un tic en MISIL, DOBLE/LÁSER
    y ESCUDO cuando ya los tienes.
  - Al marcar cada casilla, una línea corta de lo que hace: VELOC «la nave va más rápida», MISIL «misil que cae hacia
    abajo y sigue el suelo», DOBLE «tiro extra en diagonal hacia arriba», LÁSER «rayo que atraviesa», OPCIÓN «nave
    fantasma que copia tus disparos», ESCUDO «aguanta 6 golpes».
  - MISIL con dos niveles (Jonay, 3-nov: «misil debería tener un segundo nivel que sale como el actual pero hacia arriba, y
    si hay techo corre por el techo; si no, al llegar al cielo se marcha fuera»): nivel 1 = el de ahora (cae en diagonal y
    sigue el suelo); nivel 2 = además otro hacia arriba que, en las fases con cueva (techo, `terrain().c`), corre pegado al
    techo y, sin techo, sale por arriba de la pantalla. MISIL pasa a «1/2» en la barra.
- [x] v1.1.3 **Bencomo: el guanche agarra la vara más por la punta al clavarla** (Jonay, 3-nov: «el clavado del guanche Bencomo
  debería dejar el palo agarrado más por la punta, de modo que quede más palo por debajo»): en el dibujo del salto con la
  vara (salto del pastor), mover las manos hacia el extremo de arriba para que asome más vara por debajo.
  `tools/sprites_ext/` → `09jy_sprx_data.js` / `09k_bencomo.js`.
- [x] v1.1.3 **Bencomo: los perros corren demasiado** (Jonay, 3-nov: «los perros de Bencomo son demasiado rápidos, redúceles un
  poco la velocidad de carrera; saltar saltan igual; lógicamente con las vueltas irá aumentando como ya hacía el juego»):
  bajar la velocidad base de carrera de los perros, sin tocar el salto ni la subida de dificultad por vuelta.
  `09k_bencomo.js`.
  - Jonay (3-nov, 3 capturas seguidas: «se mueven tan rápido que parece que tengan dos cabezas; cuando están debajo de ti
    cambian de dirección súper rápido… hay que reducirles definitivamente su velocidad general al menos un 25 %; se vuelve
    loco»): velocidad general −25 % como mínimo, y que no puedan girarse más de una vez cada ~0,5 s (cuando el jugador
    está justo encima, que sigan de largo un poco antes de dar la vuelta, en vez de temblar de lado a lado).
- [x] v1.1.3 **Bencomo: el golpe llega muy corto** (Jonay, 3-nov: «Bencomo pega de muy cerca, solo debería extender un poco más el
  golpe y el efecto del ataque verse un poco más lejos»): alargar el alcance del golpe (la caja que hace daño) y dibujar el
  destello del impacto más adelante, a la distancia nueva. `09k_bencomo.js`.
- [x] v1.1.3 **Fútbol: nombre y dorsal del rival que lleva el balón** (Jonay, 3-nov: «en el furbito debería decir en algún sitio,
  cuando la lleva el enemigo, qué nombre tiene el jugador, siempre inventados, y su número, por ejemplo en la parte inferior
  derecha»): abajo a la derecha, «7 · PEPE TOLETE» del que tiene el balón (también los tuyos). Nombres inventados por
  selección (parodia, nunca reales). Lo mismo en el basket. `09g_futbol2d.js`, `09f_basket2d.js`.
- [x] v1.1.3 **Pelea callejera: textos y barras demasiado grandes** (Jonay, 3-nov, captura a 1920×1080): las barras de vida,
  el «KO», los nombres («EL CHOPA», «SASTRÓN») y el rótulo de los golpes ocupan demasiado; más pequeños, sobre todo los
  nombres. `09d_fight2d.js` (el HUD se dibuja a la escala de la pantalla: mirar con qué tamaño sale a 1080p).
  - Jonay insiste (3-nov, otra captura: «enorme la verdad lo de las peleas»): también el recuadro de CONTROLES del
    principio ocupa casi toda la pantalla. Todo a la mitad o menos.
- [x] v1.1.3 **Pelea 2D: no pintar detrás a la gente de la calle que pelea** (Jonay, 3-nov: «en las peleas 2D no se deberían
  renderizar las personas de fondo, porque se veía el que estaba peleando conmigo a la vez que peleaba con él»): el fondo
  3D de la pelea saca al rival (y al Chopa) de pie en la calle, a la vez que sus dibujos de la pelea. Esconder al rival y
  al jugador del mundo 3D mientras dura la pelea (o toda la gente cercana) y volver a mostrarlos al acabar. `09d_fight2d.js`.
- [x] v1.1.3 **«Salir» en el menú de pausa** (Jonay, 3-nov: «al estar a pantalla completa no se puede salir… el menú de pausa no
  tiene un salir»): botón «Salir del juego» (guarda si hace falta, sale de la pantalla completa y cierra la ventana del
  lanzador; en el navegador normal, vuelve al menú de inicio). `13_main.js`, `index.html`.
- [x] v1.1.3 **Cambiar de arma con los botones laterales del ratón, no con la rueda** (Jonay, 3-nov: «lo de la rueda fue mala
  idea… al cambiar zoom cambio arma; para eso están los botones adelante y atrás»): quitar el cambio con la rueda
  (`09c_weapons.js`, ~línea 144) y usar los botones 3/4 del ratón (atrás = arma anterior, adelante = siguiente), evitando
  que el navegador vaya «atrás». Actualizar el texto «TAB / 1: puños» y Opciones › Controles.
- [x] v1.1.3 **Anochece de golpe** (Jonay, 3-nov: «oscurece muy de golpe, debería ser más gradual; de un segundo a otro te
  oscurece muchísimo»): al pasar de día a noche la luz cae casi de una vez. Hacer el atardecer y el amanecer graduales
  (sol, luz ambiente, niebla y cielo con una curva suave de ~1 hora de juego) y mirar si hay un salto al cambiar la
  velocidad del reloj de día a noche (`dayRate` en `13_main.js`: 150 s por hora de día y 40 s de noche desde las 20:24).
- [x] v1.1.3 **La leyenda del mapa no dice de quién es cada punto de misión** (Jonay, 3-nov: «las misiones secundarias no
  salen en la leyenda del minimapa, como las del Obispo; las de la zona entre Curva de Gracia y Finca España tampoco: se
  ve un punto naranja pero no hay leyenda… ¿esto es la cadena principal o qué es?»): la leyenda (`11_hud.js`, `legend()`)
  solo trae «Misión» en amarillo, y cada cadena tiene su color (`12_missions.js`, `TRACKS`): Historia amarillo, El Canarión
  azul claro, El Obispo morado, Torneo Lagunero naranja, Copa Laguna verde, El Secreta salmón, Carreras del Canarión cian.
  Añadir a la leyenda una línea por cadena ya abierta, con su nombre y su color; y que los naranjas del Torneo y el
  salmón de El Secreta se distingan mejor entre sí y del amarillo.
- [x] v1.1.3 **Carreras: el tramo siguiente en el minimapa, en amarillo suave en vez de azul** (Jonay, 3-nov, carrera
  «Gánale al pijo», captura: «el siguiente punto de ruta del minimapa me gustaría que se viera como el amarillo actual
  pero más suave en lugar de azul»): el trazo discontinuo del tramo siguiente se pinta en `#46c3ff` (`11_hud.js`,
  `MISSIONS.aheadPath()`, ~línea 125). Pasarlo al amarillo de la ruta (`#f5b72e`) más claro y transparente (p. ej.
  `#f5d98a` al 55 %), y lo mismo en el mapa grande si lo pinta.
- [x] v1.1.3 **Pasaje Aguere: mesas y sombrillas flotando** (Jonay, 3-nov, X −213, Y 49, captura): las mesas de la terraza del
  pasaje no tocan el suelo. Ponerlas a la altura del suelo del pasaje (`05x_pasajes.js`).
- [x] v1.1.3 **Pasaje Aguere: el mismo cartel en cada local** (Jonay, 3-nov, X −213, Y 46, captura): «Tasca El Soportal» y
  «Móviles Guanchófono» se repiten en todos los huecos del pasaje, uno tras otro. Pocos negocios con cartel (3–5, distintos
  y parodias) y el resto de locales cerrados o sin rótulo. Los carteles del pasaje salen de `05x_pasajes.js`.
- [x] v1.1.3 **Contenedores de basura en medio de la calzada** (Jonay, 3-nov, C. Adelantado X −757, Y −359): van pegados a un
  lado (junto al bordillo o en su hueco de aparcamiento), nunca en mitad de la calle. Revisar dónde se colocan en todas.
- [x] v1.0.2 **La gente de los interiores no se mete en los muebles** (Jonay, 3-nov, Café Brasilito: «la gente atraviesa el
  mostrador; eso no puede pasar ni aquí ni en ningún sitio»): al amueblar cada sala, quien quede dentro de una barra, mesa,
  estantería o banco se saca por el lado más corto (`clearInteriorNpcs`, 05g_interiors.js).
- [x] v1.0.2 **El Chopa mide 1,83 m y los delgados no son tan extremos** (Jonay, 3-nov).
- [x] v1.0.2 **Recorte por el bordillo, también en curva, y recuperar edificios quitados** (Jonay, 3-nov): `kerbClip`
  (04b_recorte.js); los quitados bajan de ~440 a 251, todos de menos de 50 m².
- [x] v1.0.1 **Versión en carpeta para los testers, con lanzador, icono y pantalla completa** (Jonay, 3-nov): `dist/JETA La
  Laguna/` (Jugar.bat, LEEME.txt, juego/) y la orden `zip_testers`; ver CHANGELOG 1.0.1. Los datos grandes que van dentro
  del código (sprites en base64) siguen en `js/juego.js`: sacarlos a `datos/` pide cambiar cómo los lee cada módulo.
- [x] v1.0.1 **Pantalla completa al empezar en el navegador** (Jonay, 3-nov): al darle a «Jugar» y a «Continuar».
- [x] v1.0.1 **Esquinas de los edificios en los cruces, recortadas en paralelo a la calle** (Jonay, 3-nov, tras las fotos de
  los 7 puntos del casco): muesca en ángulo recto (`subtractConvex`, 04b_recorte.js). Quedan la Capilla de la Cruz Verde
  (que la calle la rodee) y la calle de servicio que cruza la plaza del Mercado (quitarla): por confirmar con Jonay.
- [x] v1.0.0 **Auditorías viejas cerradas** (0.46, 0.49, 0.55, 0.58.2, 0.59, 0.75, 0.76): lo que quedaba de ellas está ahora en
  tres apuntes de «Rendimiento, auditorías y código» (pintado a 60 fps, arranque P2.1/P2.2 y funciones largas).
- [x] v1.0.0 **Edificios que invaden la calzada** (auditorías 0.58.2 y 0.59; 0.99.8: 4 críticos y 77 altos; Jonay, 3-nov:
  «¿es posible que se deba al aumento del ancho de las calles?» y «un término medio de cada cosa»): las residenciales, de
  servicio y sin clasificar fuera del casco y lejos de puentes y túneles se estrechan a medio camino del hueco entre
  fachadas (`narrowToGap`, 04b_recorte.js; nunca menos de 5,5 m las de doble sentido); los edificios se recortan aunque
  pierdan más de la mitad, y si solo queda una tira se quitan, pero nunca uno de 50 m² o más. `prueba_recorte`: de 121 a
  14 metidos más de 1 m. Los de 50 m² o más que se habrían quitado están apuntados en «Agente revisor».
- [x] v1.0.0 **Alturas de la gente según la realidad** (Jonay, 3-nov, con una tabla por sexo): cada persona saca su altura
  de la tabla; antes todos medían 1,50–1,70 m porque al estrecharles los hombros se acortaban.

- [x] v0.99.8 **Empedrado de las calles peatonales del casco más oscuro** (Jonay, 2-nov; 3 capturas en `docs/referencias/empedrado/`: Pl. de los Remedios / C. Bencomo y C. Obispo Rey Redondo n.º 31 y 35): el real es gris oscuro basáltico, adoquín rectangular en el centro y losas grandes a los lados; el del juego es más claro. Textura `paving` en `src/02_textures.js`.
- [x] v0.99.8 **La rueda del ratón cambia de arma** (Jonay, 2-nov): hoy solo con 1 (manos) y 2 (arma) en `src/09c_weapons.js` (`setWeaponOut`); con la rueda, pasar a la siguiente o anterior de las que se tienen (puños, pistola, rifle de agua…). Que no choque con el zoom de la cámara si lo hay.
- [x] v0.99.8 **Coordenadas X, Y y altura en el minimapa** (Jonay, 2-nov: «tenemos latitud y longitud pero no la altura»; elegido «X, Y y altura aparte»): en pantalla «X 386 · Y −276 · altura 35 m» (Y = lo que ahora se llama Z). Cambiar también el nombre en los informes del agente revisor, la auditoría (`mapa.md`), las sondas y en PENDIENTES / CLAUDE.md para que todo coincida (las capturas viejas dicen Z).
- [x] v0.99.7 **Pasada del agente revisor y la auditoría con reglas comunes** (Jonay, 2-nov): edificios atravesados por una calle recortados, pasadizos para los caminos a pie que cruzan edificios, medianas abiertas en los pasos de peatones, sin coches aparcados sobre caminos, la trinchera ya no empuja a los coches de arriba, la Vía de Ronda conserva sus líneas. Quedan «se sale de la calzada» (piloto del agente al final de calles sin salida) y edificios de OSM que siguen metidos.
- [x] v0.99.7 **Ventanas de las fachadas cortadas por el suelo o por el tejado** (Jonay, 2-nov): plantas enteras desde el suelo más alto, zócalo liso debajo en cuesta, altura en plantas enteras.
- [x] v0.99.6 **Baloncesto: tiro, robo, rebote, tapón y los cuatro mates de los combos con el pack; aspectos distintos** (Jonay, 27-oct a 2-nov): los mates acaban con las manos en el aro (se inclina), la red se mueve, balón algo mayor que la cabeza, jugadores un 6 % más pequeños y cada uno con su pelo y su talla.
- [x] v0.99.6 **Guanche Guarriors a 640×448, los personajes al 75 %; la secuaz roja y la vikinga sin casco; el pie de los jinetes enemigos por delante del lagarto** (Jonay, 27-oct).
- [x] v0.99.6 **Pasos inferiores cortos (Ofra, bocas de la TF-5): se hunden menos y la carretera de encima sube en terraplén con muros** (Jonay, 27-oct: «muros en medio de la carretera y salida de túnel con carretera que vuela encima»).

- [x] v0.99.4 **Baloncesto: jugadores con la camiseta de asillas del pack, hechos a partir del aspecto de cada uno** (Jonay, 27-oct).
- [x] v0.99.3 **Guanche Guarriors: chicas sobre la base nueva (La Mirladora, la bruja) y cinco secuaces hembra en las oleadas** (Jonay, 27-oct).
- [x] v0.99.2 **Guanche Guarriors: patada en carrera = la caída original, solo girada (al dibujarla)** (Jonay, 27-oct).
- [x] v0.99.1 **Guanche Guarriors: patada en carrera sin perder calidad, piernas del color del tronco, sin el escudo tapando la cabeza** (Jonay, 27-oct).
- [x] v0.99.0 **Fondos de Guanche Guarriors y de Bencomo a partir de fotos reales** (Jonay, 27-oct): dibujados a partir de lo que muestran sus fotos (`docs/referencias/fondos_guanche/`, `fondos_bencomo/`), en capas de paralaje; `tools/fondos/`.
- [x] v0.99.0 **Guanche Guarriors: la mordida del lobo salía en el aire** (Jonay, 27-oct): sigue al hocico fotograma a fotograma.
- [x] v0.99.0 **Guanche Guarriors: Tenique, la Reina Harimaguada y las Harimaguadas; Guayota más pequeño, con todos sus fotogramas y píxel a píxel; patada en carrera sin perder calidad** (Jonay, 27-oct).
- [x] v0.98.2 **Guanche Guarriors: patada en carrera girada al revés** (Jonay, 27-oct): ahora la pierna estirada va delante y abajo y la cabeza arriba.
- [x] v0.97.2 **Guanche Guarriors: patada en carrera 15° menos tumbada** (Jonay, 27-oct).
- [x] v0.97.0 **Guanche Guarriors: La Mirladora sin bikini y más rubia** (Jonay, 27-oct): pezón rosado; también montada en el lagarto (`tools/sprites_ext/mirla_nat.py`).
- [x] v0.96 **Propuesta de baloncesto: camisetas de asillas sin pecho al aire, pantalón por la cintura, sin balón dibujado** (Jonay, 27-oct; en la página de propuestas, aún no en el juego).
- [x] v0.96.3 **Guanche Guarriors: patada en carrera con las piernas de La Mirladora en todos y quieta** (Jonay, 27-oct).
- [x] v0.96.2 **Fútbol: el portero sacaba recto contra el rival que acababa de chutar** (Jonay, 27-oct): ahora pasa al compañero más cercano, raso o bombeado si hay un rival en la línea.
- [x] v0.96.0 **Guanche Guarriors: el mordisco de los perros se salía del perro y era muy grande** (Jonay, 27-oct): más pequeño, en el hocico.
- [x] v0.96.0 **Guanche Guarriors: la patada enseñaba 3 piernas** (Jonay, 27-oct): ahora una de apoyo y la que sube.
- [x] v0.96.0 **Guanche Guarriors: patada en carrera con la postura de caída girada** (Jonay, 27-oct; captura de La
  Mirladora cayendo): brazos arriba y la pierna estirada por delante.
- [x] v0.96.1 **Guanche Guarriors: los golpes salen al soltar** (Jonay, 27-oct): corto = normal, medio segundo mantenido = fuerte (la 0.96.0 hacía salir la patada fuerte sola; Jonay: «el ataque se suelta al soltar el botón»).
- [x] v0.96.0 **Guanche Guarriors: «escudo» blanco fijo sobre La Mirladora** (Jonay, 27-oct; captura con el Gigantón de
  Tigaiga): era el destello de un golpe, que en el héroe no se apagaba nunca.
- [x] v0.95.3 **Bencomo: el caballero a tamaño normal** (Jonay, 27-oct): «el único grande es Lugo».
- [x] v0.95.2 **Guanche Guarriors: montado en el lagarto, en el campamento no se veía el personaje** (Jonay, 27-oct):
  al entrar en el campamento se borraban los lagartos pero el héroe seguía «montado»; ahora se baja.
- [x] v0.95.2 **Auditoría v0.90.0, aviso alto de `09ma_pixguanche.js` (getImageData)**: desde la 0.93 ese dibujo solo se
  usa mientras cargan las hojas nuevas; ahora todas empiezan a cargar al abrir la máquina (también en Bencomo).
- [x] v0.95.2 **Auditorías v0.90/v0.92: repetir la medición de pintar**: repetida en cada auditoría desde la 0.93, se
  queda en ~30 ms (sigue abierto «buscar qué lo subió»).
- [x] v0.95.2 **prueba_076 a veces fallaba en «mojado»**: el peatón se queda quieto mientras se le moja (se salía del
  chorro) y te pones a 2,5 m para la pelea.
- [x] v0.95.0 **Fútbol: campo un 30 % más grande y un jugador de campo más** (Jonay, 27-oct): 5 + portero.
- [x] v0.95.0 **Fútbol: cambio de jugador en defensa** (Jonay, 27-oct): con el botón derecho, si el más cercano al balón va
  corriendo por detrás y hay otro defensor por delante del balón a distancia parecida (hasta 1 m más lejos, con
  jugadores de ~1,75 m), elegir al de delante: priorizar al defensor hacia el que avanza el balón frente al que se aleja.
- [x] v0.94.0 **Controles y golpes nuevos** (Jonay, 27-oct):
  - Botón izquierdo mantenido: **golpe fuerte** (animación algo más lenta, pega más, destello en el golpe).
  - Botón derecho: **patada a la entrepierna**, que aturde (para luego rematar con golpe en salto). Los enemigos
    grandes necesitan una **parada fuerte** (botón derecho mantenido) para aturdirlos. Las hechiceras y demás
    personajes femeninos no se aturden con la patada: solo reciben daño.
  - **Magia**: botón izquierdo + derecho mantenidos.
  - **Ataque en carrera** = parada con el botón derecho: el personaje casi en horizontal (girado 80°) con la pierna
    extendida por arriba, como la caída actual de La Mirladora (captura de Jonay), espejado según vaya a izquierda o
    derecha. Los otros dos tienen las piernas distintas en la caída: hay que ajustarlos para que lleven la pierna
    estirada.
  - **Los enemigos también hacen todos estos ataques**, más cuanto más nivel tengan (no siempre el golpe simple).
- [x] v0.94.0 **Retrato del enemigo al que pegas** (Jonay, 27-oct): arriba, con su nivel y su vida; cambia al pegar a otro.
  Si un golpe da a varios, se queda el más fuerte (si son iguales, uno al azar de los golpeados).
- [x] v0.94.0 **Perros más grandes** (Jonay, 27-oct): ahora no dan miedo; el jefe (el tibicena mayor) aún más grande. Que
  muerdan con un efecto parecido al del lagarto, y los jefes perro usan mucho el ataque en carrera.
- [x] v0.94.0 **El duende ladrón** (Jonay, 27-oct): quitarle la barriga que se le puso; acortarle el tronco 2 píxeles y las
  piernas otros 2. Un gorro de Papá Noel **azul** para los que llevan pociones azules; los rojos (los que dan comida)
  siguen con el rojo.
- [x] v0.94.0 **Más margen vertical para acertar los golpes** (Jonay, 27-oct): ahora parece que estás delante del enemigo
  pero no le das hasta ponerte casi a su misma altura (profundidad `z`).
- [x] v0.94.0 **Los caballeros castellanos no pegan en estilo** (Jonay, 27-oct): hacerlos como Lugo a caballo (PixelHorse ×2
  con trazo), pero sin lanza, con espada normal, el caballo con menos armadura y montado por un capitán.
- [x] v0.94.0 **El picado con la vara** (Jonay, 27-oct): usar la pose de agachado, con la vara bien dibujada (como la que
  lleva) apuntando hacia abajo.
- [x] v0.94.0 **La vara en los saltos largos** (Jonay, 27-oct, tras la v0.93): ahora es una línea; debe parecerse a la vara
  que lleva (con su grosor, color y trazo). Es la vara larga, pero cogida por el medio: sobresale por detrás tanto como
  por delante (así no gana distancia de ataque).
- [x] v0.92.0 **Camino el Vallado / San Honorato, boca del túnel** (Jonay, 19-oct): la rampa baja por los dos ramales de la Y; una sola trinchera que entra en el túnel.
- [x] v0.91.0 **TF-5: los dos sentidos separados** (Jonay, 26-oct, con Street View junto a San Benito): calzadas apartadas al cargar, New Jersey con postes azules entre los sentidos y bionda con la calle de al lado (Espinero, Carretera General).
- [x] v0.90.0 **Borrada la copia sobrante `src/09f_basket2d-1.js`** (Jonay, 26-oct).
- [x] v0.90.0 **Basket: el saque de fondo tras canasta** (Jonay, 26-oct: «no puede aparecer en medio, debe haber continuidad»).
- [x] v0.90.0 **Bencomo: barrigota y brazos que parecían orejas** (Jonay, 26-oct): pecho en V y brazos en alto enteros.
- [x] v0.90.0 **Basket y fútbol: el público** (Jonay, 20-oct): organillo, «¡de-fen-sa!», «¡uuuh!», ovaciones, el bombo y el rugido de la grada.
- [x] v0.90.0 **Más efectos en basket, fútbol y pelea** (Jonay, 20-oct): el público de cada uno, zapatillas, red, corro de mirones en la pelea.
- [x] v0.90.0 **Personajes nuevos de Bencomo, Guanche Guarriors y el fútbol** (Jonay, 26-oct): Bencomo «versión juego» (v0.89), fútbol F2 (v0.88), Guanche Guarriors G1 (v0.90; renombrados: El Magote, El Mencey, La Mirladora).
- [x] v0.90.0 **Auditoría v0.89.0**: la defensa del basket (clic derecho y ayudas) en funciones propias.
- [x] v0.90.0 **Auditoría v0.88.1**: los 137 avisos eran del comparador; en las de la 0.89 ya no salen.
- [x] v0.90.0 **Auditoría v0.87.1**: repetida en la 0.89.0/0.89.1: pintar 31,3–32,3 ms y arranque 8,6–9,4 s (era ruido).
- [x] v0.90.0 **Auditoría v0.86.0**: el mundialito, una función por pantalla (lo que hace con los botones y cómo se dibuja).
- [x] v0.90.0 **Auditoría v0.85.1**: los avisos de `doorKit()`/`cFrame()` eran falsos (cambio de nombre) y ya no salen.
- [x] v0.90.0 **Auditoría v0.85.0**: la subida de pintar era ruido (ahora 31–32 ms).
- [x] v0.90.0 **Auditorías v0.82.1 y v0.82.2**: pintar ha vuelto a 31–32 ms; el diario, partida la línea de 800 caracteres y los textos largos (quedan líneas de HTML de ~250).
- [x] v0.89.0 **Basket: combos** (Jonay, 26-oct): 25 % menos de tiempo (2,7 s) y, si se falla, vuela igual y el mate da en el hierro.
- [x] v0.89.0 **Vueltas: más difíciles y más puntos** (Jonay, 26-oct): Bencomo, GUFO y Guanche Guarriors puntúan ×(1 + 0,5·vuelta); GUFO un 5 % más rápido.
- [x] v0.89.0 **Bencomo: el picado sobre el jinete te golpeaba a ti** (Jonay, 26-oct): ahora vale caer en la mitad de arriba del enemigo.
- [x] v0.89.0 **Basket y fútbol: control y defensa** (Jonay, 26-oct): el que tiene el balón siempre es el tuyo; clic
  derecho defendiendo = el más cercano al balón (o robo/entrada si ya lo eres); ayudas en defensa hacia el aro/portería.
- [x] v0.89.0 **Bencomo: el muñeco nuevo** (Jonay, 26-oct: «me gusta, usa ese»): como el de antes, con el detalle del B3.
- [x] v0.89.0 **Pausa con la P en TODOS los minijuegos** (Jonay, 20-oct): la P pausa (cartel «PAUSA», música y reloj
  parados) y otra pulsación reanuda. Basket, fútbol, pelea 2D, Bencomo, GUFO, Guanche Guarriors y los que vengan.
- [x] v0.87.0 **Pachanga 3x3: EE. UU., Serbia y Lituania** (Jonay, 26-oct) en vez de Brasil, Portugal y Uruguay (que siguen en Play Furbito).
- [x] v0.87.0 **Pachanga 3x3: las equipaciones de la pantalla de elegir país parecen de fútbol** (Jonay, 26-oct). En
  Play Furbito están bien; en el basket tienen que ser de basket: camiseta de tirantes, pantalón largo, calcetín
  corto y zapatillas (`kitMan()` en `12m_mundialito.js`: una figura por deporte).
- [x] v0.87.0 **El mundialito: España no puede ser de las flojas** (Jonay, 26-oct): es campeona del mundo de fútbol y en
  basket ha ganado Europeos y Mundiales. Ahora cada selección tiene un solo nivel para los dos juegos (España 0,60,
  de las más bajas). Propuesta: un nivel por deporte (`lv` → `lvB` / `lvF` en `12m_mundialito.js`; también cambian
  las barritas de nivel de la pantalla de elegir país):
  - Basket: España 0,72 · Francia 0,68 · Argentina 0,66 · Alemania 0,66 · Italia 0,60 · Brasil 0,56 · Portugal 0,50 ·
    Uruguay 0,50.
  - Fútbol: España 0,72 · Argentina 0,71 · Francia 0,70 · Brasil 0,70 · Alemania 0,66 · Portugal 0,66 · Italia 0,62 ·
    Uruguay 0,60.
- [x] v0.86.0 **Pachanga 3x3 y Play Furbito: todo dentro del minijuego** (Jonay, 20-oct). La elección de selección y las
  pantallas del mundialito no pueden salir al mundo 3D (ahora son ventanas de diálogo del juego principal).
  - Elegir país en la propia pantalla de la GOFIO-8: banderas y equipaciones de las 8 selecciones, flechas y A para
    elegir.
  - Dentro de la consola también:
    - el cuadro de cruces (cuartos, semifinal, final), «¡Eliminados!» y «¡Campeones!»;
    - las iniciales en la tabla de campeones, como en las máquinas.
  - Al acabar cada partido se vuelve a la pantalla de la consola, no al salón. Solo se sale con Esc (dos veces) o al
    terminar el mundialito.
  - Toca `12m_mundialito.js` (pantallas propias como juego de `09j_arcade.js`) y el arranque y el final de
    `BASKET2D` y `FUTBOL2D`.
- [x] v0.85.1 **Bencomo: «PICADO» en vez de «POGO»** (Jonay, 20-oct): en la ayuda, bajar con la vara en el aire se llama «Picado».
- [x] v0.85.1 (primera Esc: menú de cartuchos; segunda: al mundo 3D sin pausa) **Esc en la consola** (Jonay, 20-oct): ahora Esc sale del juego y además abre el menú de opciones del juego
  principal. Debe ser: la primera pulsación vuelve al menú de cartuchos de la GOFIO-8, la segunda sale al mundo 3D, y
  nunca se abre el menú de opciones.
- [x] v0.85.1 (el que recibe tu pase pasa a ser el tuyo) **Baloncesto 2D: control al recibir** (el 3 contra 3 ya está, v0.84.0; comprobar si sigue pasando) (Jonay, 19-oct, apunte): que sea **3x3** (ahora 2x2). Al pasar,
      **el que recibe el balón pasa a ser el tuyo** automáticamente; ahora hay que volver a pulsar pasar en medio del pase
      para quedarte con el control del receptor.
- [x] v0.85.1 (el que huye frena menos en curvas y corre un 10 % más) **Persecuciones en coche demasiado fáciles** (Jonay, 19-oct, apunte): los coches enemigos de las misiones frenan
      demasiado en las curvas y no corren lo que deberían; que sea un poco más difícil (menos frenada en curva, más
      velocidad punta). (El cambio de la 0.78 en las curvas fue solo del conductor de la prueba, no del juego.)
- [x] v0.85.1 (si dos se tocan con 1,5 m de pasillo, se queda la grande) **REGLA (Jonay, 19-oct): las canchas nunca pueden quedar una sobre otra ni cruzarse**, cada una con su espacio entre
      ellas. Captura en X −171 Z −462: dos campos y una cancha de baloncesto pisándose (porterías y canastas dentro del
      otro campo). Revisar `pitchRects` y el dibujo en `SPORTS.pitches`: si se solapan, recolocar, encoger o quitar
      una, dejando un pasillo entre ellas.
- [x] v0.85.1 (puertas de los interiores con geometrías y materiales compartidos) **Auditoría v0.83.0** (20-oct 18:35, APTO CON AVISOS):
  - 11 avisos nuevos del análisis estático en `addInterior()` de `05g_interiors.js`, que crea geometría. Solo pasa al
    construir la ciudad (las casas), no en cada fotograma; aun así se podrían compartir las geometrías de las puertas.
  - Pintar un fotograma baja a 34 ms.
- [x] v0.85.1 (nueva regla en tools/comentarios_que_comen.py: «//» a media línea que acaba en «;» o «}» con código) **Lint**: dos veces hoy (v0.82.0 y v0.82.2) un comentario `//` puesto a media línea se comió el código que iba
  detrás, y `lint_js.py` no lo vio. Mejorar la regla: avisar de cualquier `//` seguido de `;` y de más código en la
  misma línea.
- [x] v0.85.1 (cFrame reutiliza sus objetos de ayuda) **Auditoría v0.81.0** (20-oct 16:19, APTO CON AVISOS):
  - 2 avisos nuevos del análisis estático: `05o_concepcion.js:72-73`, `cFrame()` crea objetos de three.js.
  - El agente revisor de jugabilidad (v0.78.0) tiene 14 avisos nuevos.
  - Pintar un fotograma: 29 → 30,9 ms. El arranque: 8,7 → 9,1 s.
- [x] v0.85.1 (comprobado: el obstáculo de Juan de Vera ya no sale en la auditoría 0.85) **Auditoría v0.78.1** (19-oct 19:17, APTO CON AVISOS):
  - Un obstáculo nuevo en la calzada: árbol, farola o poste en Calle Juan de Vera (X −149, Z −235).
  - Pintar un fotograma: 21,2 → 31,8 ms. Era ruido: en la 0.79.0 salió 23,4.
  - El arranque sube de 8,2 a 9,4 s.
- [x] v0.85.1 (auditoría 0.85: ningún árbol dentro de la calzada; los 8 avisos que quedan son los contenedores, el portal y la isleta de la escena de inicio, puestos a propósito como en Street View) **Auditoría v0.74.0** (APTO CON AVISOS; pruebas 14/14; ningún edificio ni obstáculo nuevo en calzada, 1 menos):
      pintar un fotograma 43,8 → 49,9 ms y arranque 12,3 → 14,1 s (puede ser ruido; si se repite, mirar la comprobación
      de calzada, que ahora mira 3 calles en vez de 1 al colocar el mobiliario). La prueba 0.74 cuenta 468 árboles a menos
      de 0,2 m del borde de una calzada (isletas y medianas, casi todos): revisar si alguno está de verdad dentro.
- [x] v0.85.1 (gateIcon ya comparte material; riosTejeraInit se ejecuta una sola vez: falsos avisos) **Auditoría v0.66.0** (APTO CON AVISOS, comparada con la 0.65.1; sin fugas ni obstáculos nuevos; pruebas 18/18):
      5 avisos nuevos de geometría creada en `12i_canchas.js` (`gateIcon()` l. 33 y `riosTejeraInit()` l. 72–77): se
      crean una vez al cargar (puertas de canchas, pabellón), no al jugar; valorar compartir geometrías si Jonay quiere.
      Obstáculos en calzada (40; 5 «alta», capturas en `resultados_pc\2026-10-12_0.66.0_local\capturas_mapa`): Av. de La
      Trinidad (-146 178) y (-149 188) — ya apuntada la avenida —, Glorieta del Brasil (-301 723, junto a la rampa del
      puente), Camino de las Peras (118 -636) y Av. Lora Tamayo (193 1091, bolardo junto al campo de fútbol). Las 22
      «media» son casi todas de vías de servicio (5,2 m) cerca de -3300 100 y -200 800: revisar si son reales.
      Pintar un fotograma 31 → 42 ms en la 2.ª pasada del mismo día con el mismo mapa: probablemente ruido (solo cambió el baloncesto).
      Agente revisor de jugabilidad: 130 avisos, 32 nuevos (ver `reportes/ULTIMO.md` del auditor). No tocar hasta que Jonay lo diga.

- [x] (v0.83.2) **Guanche Guarriors, golpes nuevos** (Jonay, 20-oct):
  - **Atacar corriendo**: un salto hacia delante con una patada, en vez de la embestida.
  - **Los lagartos tienen que atacar**:
    - Mordiscos, alargando el cuello.
    - En carrera, un salto con coletazo.
    - Vale para los que montan los enemigos y para el tuyo.
  - **Botín**: de vez en cuando, con poca probabilidad, los enemigos sueltan pócimas de magia (para recargar a mitad de
    fase, no solo con los duendes), y algunos sueltan comida.
  - **El remate por detrás**: tras 2 o 3 golpes el enemigo se queda un momento aturdido, antes del remate. Si ahí
    pulsas saltar, el guerrero hace una pirueta por encima, le golpea por la espalda y lo tumba.
- [x] (v0.82.2) **¿Dónde hay una juguetería?** (Jonay, 20-oct). Ahora mismo solo se ve el icono de la gota azul flotando sobre la
  tienda cuando estás a menos de unos 400 m; no salen en el minimapa ni en el mapa grande (M). Propuesta:
  - Ponerlas en el minimapa y en el mapa grande con la gota azul, una vez abiertas.
  - Lo mismo para los bares y cafeterías de la máquina de Guerra de Naves.
  - En el diario, «la más cercana» con el botón de ruta del GPS.
- [x] (v0.82.1) **Diario (J): todo lo que te cuentan por el móvil también sale en el diario** (Jonay, 20-oct):
  - Por ejemplo, lo de los maleantes y lo de las recreativas que explica El Blanco: Bencomo en su casa, Guerra de
    Naves en los bares y Guanche Guarriors en las jugueterías. También todas las cosas de ese tipo.
  - **Lo que todavía no es accesible no se ve.** Nada de «aún no» ni de entradas pendientes con nombre: el diario se
    va descubriendo según puedes acceder a las cosas.
  - Cada cosa del móvil, con su entrada: quién te lo dijo, qué es y dónde está.
- [x] (segunda pasada de Jonay, 19-oct 15:59: pintar 21,2 ms, arranque 8,2 s, todo lo demás igual: era ruido de la medida) **Auditoría 0.78.0** (APTO CON AVISOS, vs la última medida de la 0.77): pintar 21,5 → 31 ms (+44 %), arranque
      7,8 → 9,1 s; llamadas 811 → 803, triángulos y memoria casi iguales (+0,7 MB de geometría por los pasajes). Las
      cuatro pasadas de la 0.77 dieron 28,7 / 31,2 / 30 / 29,8 ms, así que el 21,5 parece la medida rara: volver a medir.
      Sin fugas. Pruebas 39/39.
- [x] v0.76.0 **Maleantes: que quede claro cuándo empiezan** (Jonay, 13-oct, apunte): no se entiende de dónde salen. Que se
      presenten al **terminar el tutorial de pelea (Sastrón)**: alguien te lo explica (qué son, recompensa, cómo se ven) y
      en el minimapa salen como **puntos rojos** (ahora son verde lima `#c6ff00`; ojo, el rojo es también el de los
      perseguidos en misión: distinguirlos, p. ej. con otra forma).
- [x] v0.76.0 **Más misiones del Canarión, de carreras de coches** (Jonay, 13-oct, apunte): p. ej. una carrera **de noche en la
      pista del aeropuerto de Los Rodeos** (mucho espacio; llegar con los coches hasta allí «será una locura»: pensar el
      acceso, o que empiece fuera y la carrera entre por la valla/el acceso de servicio).
- [x] v0.76.0 **Pabellón Juan Ríos Tejera: sale un bloque de pisos de ladrillo** (Jonay, 13-oct, con foto en X −1497 Z −598, Calle
      Leopoldo de la Rosa Olivera; **0.76**): el juego coge como pabellón el edificio grande equivocado (o el genérico de
      viviendas). El de verdad (Street View, n.º 7–8): nave baja y alargada, **paredes blancas con franjas verticales
      moradas**, cubierta gris de chapa, muro bajo blanco a la calle con la **verja morada** de entrada y palmeras.
- [x] v0.76.0 **Tranvía en trinchera junto al Campus Central (Av. Ángel Guimerá Jorge, X −197 Z 732): una «acera» cruza por
      encima de la vía** (Jonay, 13-oct, con foto; **0.76**): un paso peatonal de OSM se dibuja plano a la altura de la calle,
      flotando sobre la trinchera. O se quita, o se hace pasarela de verdad (barandillas, canto), o va al nivel de la vía.
- [x] v0.76.0 **Parking subterráneo de La Trinidad: mucho más grande y más hondo** (Jonay, 13-oct; **0.76**): en la realidad une
      los dos lados y **recorre toda la Avenida de La Trinidad por debajo**. Hacerlo un poco **más profundo**: ahora el
      techo se atraviesa y se ve a través de él.
- [x] v0.76.0 **Parking subterráneo del Camino de las Peras (X 205 Z −577, casco): no deja andar por el carril central**
      (Jonay, 13-oct, con foto; **0.76**): solo se puede pasar por un lado; parece una colisión invisible (columna, muro
      o borde de rampa) en medio del pasillo. Buscarla con `COL` y quitarla o moverla a donde están las columnas.
      **Pasa también en el de La Trinidad** (Jonay): seguramente es el mismo código de los parkings (`05m_parking.js`).
- [x] v0.76.0 **Escaleras peatonales de salida de los parkings: el techo del parking corta la escalera** (Jonay, 13-oct, 3 fotos
      en el **parking de la Plaza del Cristo**, X 167–170 Z −591; **0.76**): desde abajo la escalera sube y se mete en el
      techo; desde arriba (caseta con la «P» en la plaza) se ve una pared a media escalera, y al pie el personaje sale
      hundido hasta el pecho. Es la losa del techo de la sala (`buildHall`) que no deja hueco sobre la caja de la escalera
      (`buildStairwell`, `05m_parking.js`). Abrir el techo encima de cada escalera (como los huecos `gaps` de las rampas) y
      revisar la altura del suelo al pie. **Lo mismo en los dos de La Trinidad** (usan el mismo código).
- [x] v0.76.0 **v0.76: rifle de agua, jugueterías y 10 misiones nuevas** (Jonay, 13-oct; **se hace en la 0.76**, justo después de
      la 0.75). Se llama siempre **«rifle de agua»** (aunque Jonay diga pistola o escopeta).
      - **Siguiente misión del hilo principal**: El Blanco te dice que ya puedes comprar el rifle de agua y se **abren las
        jugueterías**. Una vez comprado, se prueba como el tutorial de las latas: El Blanco **prende fuego a unos papeles**
        y los apagas; luego **recargas en una fuente** que hay allí mismo y, por último, **le mojas la cabeza a Boca Papa**,
        que duerme al lado, **desde 10 m**.
      - Diseño del rifle: estilo «pistola de agua eléctrica tipo rifle» (referencia: SK8 Waterleopard, de airsoftyecla.es):
        chorro parabólico de unos 10 m en recto; donde cae deja un charquito unos segundos; apaga fuegos y empapa a la gente.
      - **Personaje nuevo: el policía secreta**, estilo Torrente (gordito, bigote, muy chapado a la antigua; inventarle
        nombre). Su primera misión se recoge en la **Avenida de los Menceyes**.
      - **Al menos 10 misiones nuevas** entre el Obispo (p. ej. apagar el fuego de una iglesia) y el policía secreta,
        combinando pistola, rifle de agua, peleas, baloncesto, fútbol, coches y carreras a pie, cada vez más complejas.
- [x] v0.75.0 **Copa Laguna (fútbol)** (Jonay, 13-oct): torneo de fútbol con la misma dinámica que el Torneo Lagunero de
      baloncesto (partidos en campos repartidos, rivales cada vez más fuertes, se abre tras el tutorial de fútbol), pero la
      **final se juega en el Estadio Municipal Francisco Peraza** (en el mapa: área deportiva en X −431 Z −1007, campo en
      X −436 Z −1002, anexo en X −573 Z −1043). Recrear el estadio para la final (gradas, entrada).
- [x] v0.75.0 **Al acabar un partido (fútbol y baloncesto) el personaje sigue corriendo solo hacia delante** en el mundo 3D
      (Jonay, 13-oct, apunte): probablemente una tecla que quedó «pulsada» al cerrar el minijuego; soltar todas al volver.
- [x] v0.75.0 **Fútbol: portero y saques** (Jonay, 13-oct, apunte):
      - El **portero puede coger la pelota con la mano**. Cuando para, puede **rebotar o atajarla**. Si la ataja, nadie se
        la puede quitar (si lo intentas, siempre es falta y vuelve a sacar el portero).
      - **Saque del portero** (tras atajarla, saque de puerta o falta): desde el punto de saque, **pasando directamente**
        (no puede correr con el balón). Mientras saca, el juego **no deja acercarse del todo**: ni entrada ni quitarle la
        pelota hasta que saque.
      - **Saques de banda con la mano**: funcionan igual que el de puerta, pero los saca un jugador de campo; mismo radio
        en el que no te puedes acercar, sin entradas ni robos hasta que saque.
- [x] v0.75.0 **Diario (J): las misiones completadas salen sin diálogo** (Jonay, 13-oct, apunte): deberían salir sus
      conversaciones, de la más reciente a la primera, y con quién dijo cada cosa. Mirar: `logLine` solo apunta mientras
      la misión está activa (las charlas de antes de aceptarla y las de las misiones ya hechas en partidas de antes de la
      v0.66 no quedan) y si el registro (`LOG`) se guarda y se carga bien con la partida.
- [x] v0.70.0 (las franquicias de bajo ya no hacen gran superficie) **Av. de La Trinidad: el edificio de «Telepisa»** (Jonay, 13-oct): junto a la rampa del n.º 59 sale un edificio
      enorme, bajo y plano con el cartel de Telepisa en el tejado. En la realidad la pizzería es solo el bajo: tiene que
      ser un bloque de viviendas con la tienda en la planta baja (cartel en la fachada, no arriba).
- [x] v0.67.0 **Fútbol tipo Sensible Soccer** para las misiones del Obispo (segunda pasada).
- [x] v0.78.0 (eran de la prueba: el coche a más de 300 m del jugador dejaba de moverse y tomaba las curvas cerradas a 80 km/h; 112/112) **Prueba de conducción: tramos que fallan** (v0.65.0, pruebas en el PC de Jonay): Camino La Rúa (308, choca en una
      curva X 543 Z −909), Autopista del Norte (1287 X 43 Z 1155 y 2295 X −386 Z 678, se para) y, nuevo, **Camino La
      Hornera** (1667, X 1220 Z 2533: el coche cae, y −123). Fotos `tests/shots/df_*.jpg`.
- [x] v0.66.0 **Diario de misiones con la tecla J** (Jonay, 12-oct): un diario sobreimpreso en pantalla (como en muchos juegos de
      misiones) con las misiones hechas y las conversaciones agrupadas por misión, su estado (terminada o no) y cuál
      sigue. Al elegir una misión se ven sus detalles (diálogos) y hay un botón **Reiniciar** que reinicia esa misión y
      todo lo que va detrás (útil ahora para las pruebas). En la primera misión, cuando El Blanco te la asigne, te dice
      que con la J puedes ver las misiones. (Ojo: la J ya es puñetazo en la pelea 2D, pero solo dentro de la pelea.)
- [x] v0.70.0 (curva redondeada y frenada antes; también el Canarión) **Giros de los coches perseguidos demasiado cerrados** (Jonay, 12-oct): en las persecuciones de misión los coches
      que huyen giran en seco; deberían girar de forma más gradual (curva más abierta, frenar antes de la esquina).
- [x] v0.67.0 **Primeras misiones del Obispo: partidos para la obra de la iglesia** (v0.65.0: las 2 de baloncesto; v0.67.0: las 2 de fútbol) (Jonay, 12-oct; va con «El Obispo y el
      Obispado» y los minijuegos de baloncesto tipo NBA Jam y fútbol tipo Sensible Soccer): jugar partidos de baloncesto
      y de fútbol para recaudar fondos para la obra de la iglesia; ahí aprendes a jugar los dos minijuegos 2D. Buscar
      la **cancha de baloncesto y el campo de fútbol más cercanos al Obispado** para esos partidos.
- [x] v0.65.0 **Farolas y árboles en medio de canchas y campos** (Jonay, 12-oct, bug): no puede haber farolas ni árboles dentro
      de las canchas de baloncesto ni de los campos de fútbol; quitarlos al colocarlos.
- [x] v0.72.0 (tranvía bajo tierra entre Pedro Zerolo y Padre Anchieta) v0.68.0 (calzadas de 6,6 m, edificios a la línea de la acera, casas en los solares, las dos rampas Indigo, Pedro Zerolo y soportales) **Avenida de La Trinidad: entradas al aparcamiento subterráneo** (Jonay, 12-oct, 8 capturas en
      `docs/referencias/av_trinidad/`): ahora es un desastre. Adecuar las rampas de entrada y salida a las reales: la
      del principio (Av. Trinidad 3, Parking Indigo «Trinidad Casco Histórico», rampa azul en medio de la calzada
      partida) y la de abajo (Av. Trinidad 59, junto al Dialprix, rampa azul pegada a la acera con cuadrícula amarilla).
      Las calles del juego son más anchas, así que los **edificios tienen que ser más estrechos** para que todo quepa
      donde está; además hay **zonas que tienen casas y ahora están despejadas**. En esa zona el **tranvía va bajo
      tierra** y está la **unión con la pasarela del Padre Anchieta**. Incluye el cruce con la C. Pedro Zerolo
      (cuadrícula amarilla, pasos de peatones) y el lateral con soportales del n.º 76.
- [x] v0.62.0 **Disco flotante junto al personaje** (Jonay, 12-oct, con capturas): al apuntar se ve algo pequeño y oscuro, como
      una moneda, flotando a la altura del pecho al lado del jugador; sale con la pistola y también con los puños.
- [x] v0.62.0 **Carteles y señales se leen al revés por detrás** (Jonay, 12-oct, captura en Vía de Ronda X 778 Z −351): el
      cartel verde de calles muestra el texto en espejo desde la parte de atrás; la cara trasera debería ser lisa o
      llevar el texto al derecho.
- [x] v0.73.0 (edificios que empeoraban, columnas del Intercambiador; el bolardo en Autopista del Norte X −1216 Z −14 y Cam. San Francisco de Paula X −1139 Z 2155 de la auditoría 0.72 sin localizar: mirar si vuelven) **Auditoría v0.70.0** (APTO CON AVISOS, comparada con la 0.69; repaso 3/3 y tanda 16/18: falla la conducción en los
      tramos de siempre —Camino La Rúa 308, Autopista del Norte 1287, Camino La Hornera 1667— y faltaban los aviones, ya
      arreglados): edificios en calzada 172 → 96 (116 ya no salen, 43 «nuevos» por los empujes de esquinas: Calle Las Eras
      X −439 Z −786 4,6 m, Calle Tabajoste X −1070 Z 1763 4,6 m, Camino La Cañada X −4677 Z −52…; ver `mapa.md`);
      obstáculos 29 → 18, 2 nuevos (árbol o farola en vía de servicio X −183 Z 760 y X −199 Z 758). Métricas casi
      iguales (llamadas 674 → 668, pintar 44,3 ms). Calidad B (72).
      **Misiones por zonas, datos de `sonda_zonas.py`**: El Blanco (inicio) X −753 Z −361; Coco y Sastrón a 470–540 m
      (X −217 Z −305 / X −298 Z −259); Concepción (Boca Papa) a 220 m; Ayuntamiento (alcalde) a 950 m. El orden salta:
      Defensores (Ayto.) → Cristo (Coco) → Vía de Ronda (Ayto., hasta 1,5 km) → rally (Trinidad) → Ayto. → Grafiteros
      (Coco/Sastrón → Mantecas, 3,5 km) → guagua (Concepción) → Ayto. → … → aeropuerto (3 km). Proponer tandas por zona.
- [x] v0.78.0 (galería entera con tiendas y bares, bloque encima donde OSM la dejaba al aire, patio del Cine Aguere con cristalera, mural y escalera; **falta poder bajar** a la galería de abajo) **Pasaje Teide y Pasaje Aguere** (Jonay, 13-oct, a raíz del agente revisor): son túneles peatonales que atraviesan
      edificios por debajo, con alguna tienda y bares dentro. El revisor los da como «edificio que tapa el camino»
      (X −176 Z −66 y X −212 Z 54): no hay que quitar el edificio, sino hacer el paso por debajo (hueco en la planta baja,
      techo, luz) con tiendas y bares parodia a los lados.
- [x] v0.70.0 (recorte en esquinas y empuje: 374 → 189 invasiones; aviones apartados; gunGeos se crea una vez) **Auditoría v0.69.0** (APTO CON AVISOS, comparada con la 0.68; pruebas 22/23, falla solo la conducción en los tramos de siempre: Camino La Rúa 308 y Autopista del Norte 1287 y 2295; Camino La Hornera ya pasa): 326 invasiones de calzada menos, sin obstáculos nuevos, sin fugas, calidad del código **B** (72). Avisos nuevos:
      3 edificios nuevos en calzada que salen del recorte: Plaza de San Cristóbal (X 73, Z 234, 1,9 m), Av. Lucas Vega (X -909, Z -408, 2,3 m) y uno sin nombre (X 1692, Z 4082, 1,9 m);
      `09c_weapons.js:20` `gunGeos()` alloc-geo (geometría compartida que se crea una sola vez: probable falso aviso, revisar).
      Métricas: llamadas 667 → 674, vértices +3 %, pintar 44,2 → 44,7 ms, arranque 11,9 → 12,2 s.
- [x] v0.69.0 (salas: los avisos venían de un `make` con el mismo nombre que otro de la brújula; ya no salen) **Auditoría v0.68.0** (APTO CON AVISOS; pruebas 4/4; 12 invasiones de calzada y 6 obstáculos menos, llamadas
      688 → 667, triángulos −2 %): 52 avisos «nuevos» de geometría creada en `buildHall()` (`05m_parking.js`): son las salas
      de los aparcamientos, que ahora se crean desde `05u_trinidad.js` (se hacen una vez al cargar). Pintar 41 → 44 ms
      (vigilar). La prueba de conducción sigue fallando solo en los tramos ya apuntados (Camino La Rúa, Autopista del
      Norte 1287, Camino La Hornera). No tocar hasta que Jonay lo diga.
- [x] v0.69.0 (baloncesto y fútbol comparten `09ea_minijuegos.js`: D → B/C; `footIcon` ya no sale) **Auditoría v0.67.0** (APTO CON AVISOS; pruebas 10/10, sin fugas ni obstáculos nuevos): 1 aviso nuevo
      `12j_campos.js:12` `footIcon()` (geometría que se crea una vez al cargar, como las de las canchas); calidad del código:
      `09f_basket2d.js` baja de B a D y `09g_futbol2d.js` entra con D (líneas muy largas y funciones grandes: partirlas si
      Jonay quiere). Pintar 32 → 41 ms otra vez en la 2.ª pasada del día (vigilar). No tocar hasta que Jonay lo diga.
- [x] v0.60.0 **Parón al empezar la primera pelea 2D** (Jonay, 12-oct): se queda congelada ~1 s en la transición del mundo 3D al 2D
      (probablemente la primera captura del fondo / compilar el lienzo 2D: precalentarlo al cargar).
- [x] v0.60.0 **Noche demasiado oscura** (Jonay, 12-oct): al anochecer baja tanto la luz que agobia; subir la luz mínima de la noche.
- [x] v0.60.0 **Flecha hacia el objetivo** (Jonay, 12-oct): con un punto de misión o un destino marcado en el mapa, una flecha
      superpuesta bajo el personaje que apunte hacia él, para no tener que mirar el mapa.
- [x] v0.60.0 **Carrera solidaria del casco imposible** (Jonay, 12-oct): ~6 min corriendo y no llega a los dos últimos controles
      (tuvo que teletransportarse). Reducir bastante las distancias (y/o el tiempo por control).
- [x] v0.71.0 (barrio → casco/Ayuntamiento → Trinidad/Vía de Ronda/norte → aeropuerto; grafiteros en Padre Anchieta) **Misiones por zonas** (Jonay, 12-oct; v0.62.0: Coco y Sastrón ya salen cerca del inicio, falta lo de las zonas): al principio Coco y Sastrón aparecen demasiado lejos; que las primeras
      misiones salgan cerca del inicio. Las siguientes pueden estar algo más lejos, pero cada tanda debería ir por zonas:
      estando en una zona, lo que se hace queda relativamente cerca de ese punto.
- [x] v0.60.0 **Rutas de carreras y huidas lejos del borde del mapa** (Jonay, 12-oct): si un enemigo o una carrera lleva cerca
      del borde, el aviso del borde te teletransporta hacia atrás. Elegir rutas con margen (`worldEdgeDist`).
- [x] v0.65.0 **Minijuego de baloncesto 2D tipo NBA Jam** (falta: retos libres en cualquier cancha y controles en el móvil) (Jonay, 12-oct): en las canchas; retar a partidos con tus amigos de la
      banda contra la gente que está allí, para ganar dinero.
- [x] v0.67.0 **Minijuego de fútbol 2D tipo Sensible Soccer** (Jonay, 12-oct): en los campos de fútbol.
- [x] v0.70.0 (`09h_maleantes.js`; Jonay lo prueba) **Maleantes en busca y captura** (Jonay, 12-oct): cuando ya sabes pelear (tras las misiones), a veces salen en el
      minimapa NPC marcados con los que puedes pelear como con cualquiera, pero dan más dinero y son más difíciles: más
      combos y se cubren más. Tres niveles internos de dificultad, siempre por encima de la gente normal.
- [x] v0.62.0 **Nombre de la banda** (Jonay, 12-oct): en «La firma de la banda», la opción «Los Chachos de Aguere» pasa a ser
      **teclear tu propio nombre**; «Los Magos de La Laguna» pasa a **«Los Magos de Aguere»**; «La Banda del Barraquito»
      se queda. Quedan 3 nombres propuestos más el tuyo.
- [x] v0.61.0 **Cambio de nombres** (Jonay, 12-oct; para no identificarlos con personas reales): **Ruymán «El Blanco» → Rayco
      «El Blanco»** y **Santi «El Chopa» → Ayoze «El Chopa»** (los apodos no cambian). Buscar en diálogos, misiones,
      títulos, docs y partidas guardadas.
- [x] v0.61.0 **Intro: el texto de que El Chopa sale de prisión dura muy poco** (Jonay, 12-oct): dejarlo más tiempo en pantalla
      (o que avance al pulsar).
- [x] v0.74.0 (cae con la animación, golpe y quejidos) **Animación al abatir a un enemigo de misión** (Jonay, 12-oct): con el tiro que lo detiene (uno, dos o los que
      haga falta) la figura se queda congelada. Que caiga al suelo y se queje (animación de caída/dolor, quejidos).
- [x] v0.59.0 **Centro de Salud de Taco** (Jonay, capturas: C. Dona 22 / C. San Jerónimo, junto a la Plaza La Rana Gustavo y
      la Av. Taco TF-28): bloque verde claro de 2 plantas con contraventanas blancas, verja y rampa. Código CPX2+FM → X 1633
      Z 4292, ~310 m al sur del borde del mapa: va en la misma descarga que La Cuesta (`scripts/descargar_zonas.bat`).
- [x] v0.61.0 **Radio: más canciones y voces** (Jonay; precisión 12-oct: **una voz distinta en cada canción**, de los
      generadores de voz, y las 20 canciones repartidas entre las emisoras que ya hay). **Próxima tanda** junto con las
      uniones de túneles que quedan y los 3 tramos que no termina la prueba de conducción. Original: cada emisora con una voz distinta (no siempre la misma), letras más
      largas y menos repetitivas, canciones de 1:30–2 min y luego otra; al menos 20 canciones en total combinando voces,
      estilo rap / hip hop de los 90, funk y R&B, con la misma técnica de ahora (síntesis en el navegador + voz).
- [x] v0.56.0 **Ayuntamiento bien hecho** (hecho: fachada de cantería con 5 arcos, balcones, frontón con escudo, rótulo y
      5 banderas en el borde este de la Casa del Corregidor; falta ver la esquina y la Alhóndiga con más fotos) (Jonay, fotos en `docs/referencias/ayuntamiento/`): recrear el edificio para la
      ceremonia. Fachada de cantería gris oscura (piedra volcánica) a la Plaza del Adelantado / C. Consistorio: planta
      baja con 5 arcos de medio punto y escalones, planta alta con 5 ventanales de cuarterones y balcón de madera,
      pilastras, cornisa con pináculos (bolas), frontón curvo central con escudo y rótulo «AYUNTAMIENTO», 5 banderas
      (morada, Canarias, España, Tenerife/La Laguna, UE). Esquina con C. Obispo Rey Redondo; al lado la Casa del
      Corregidor (fachada amarilla) y detrás la Casa de la Alhóndiga; enfrente Iglesia de Las Catalinas.
- [x] v0.56.0 **Morph «gordo»: labios y boca demasiado gruesos** (Jonay): la deformación de los cuerpos gordos (tallas
      gordo / extra / súper) hincha también la boca. Limitar el morph en la cara (cabeza: solo papada y mejillas).
- [x] v0.78.0 (La Cuesta y Taco ya estaban desde la v0.59; añadida la clínica privada junto a la TF-5, «Quirófano Salud») v0.58.0 **Centros de salud y hospital** (hecho: HUC con torre y helipuerto, EAA verde, Urgencias; centros de salud
      La Laguna y San Benito; reaparecer en el más cercano). v0.58.1: Laguna-Universidad, San Benito (recolocado) y Finca España con las capturas de Jonay. **La Cuesta**
      (C. Rector José Escobedo 6, X 3223 Z 1956) queda fuera del mapa: Jonay pide ampliar el mapa con ≥100 m alrededor
      (12-oct). Script `scripts/descargar_zonas.bat` (La Cuesta y Taco) (lo lanza Jonay: OSM + relieve) → integrar con `tools/merge_zona.py`. Original (Jonay): recrearlos; al morir apareces en el centro de salud más cercano. Buscar
      su situación (OSM `amenity=clinic/hospital`, `healthcare=*`: HUC, Hospiten, centros de salud de La Laguna-
      Mercedes, Finca España, San Benito, La Cuesta, Taco, Tejina…) y fotos.
      **HUC** (fotos de Jonay en `docs/referencias/hospital_huc/`): bloque largo de ~12 plantas con bandas horizontales,
      torre cilíndrica blanca con helipuerto en voladizo (platillo) en un extremo, edificio de cristal verde (Actividades
      Ambulatorias / Hospital de Ofra) al otro, jardín con palmeras y escultura de acero, junto a la TF-5 y la Ctra.
      Gral. La Cuesta, parking HUC y la Montaña de Taco detrás.
- [x] v0.57.0 **Canarión: el círculo azul no arrancaba a la primera** (Jonay): el círculo amarillo de «El rally de La
      Esperanza» estaba en el mismo punto; ahora va al otro lado del Canarión y empieza el círculo más cercano.
- [x] v0.57.0 **Farmacia: la persecución no se veía** (Jonay, coordenadas): el ladrón corre y roba un coche negro
      aparcado junto a un Corola; círculo amarillo y ruta al coche; va a X −1548 Z −693, se baja y huye por el camino
      (X −1571 Z −764) hasta X −1696 Z −883 (si llega, se escapa); dos tiros de bolas y llora; lo agarras.
- [x] v0.57.0 **Pepe no se ve** (Jonay, «Los bancos del Adelantado») y revisión de todas las huidas a pie y en coche:
      salían desde un cruce lejano; ahora desde donde están, alejándose y por la red peatonal (`prueba_persecuciones.py`).
- [x] v0.57.0 **Destacar a quién perseguir** (Jonay): flecha roja 6–12 s y punto rojo en los mapas.
- [x] v0.57.0 **Rutas del minimapa raras** (Jonay): salen de tu calle y sentido, y no se recalculan mientras las sigues.
- [x] v0.57.0 **Camión de los baches marcha atrás solo** (Jonay): el freno de un coche parado sin conductor era marcha atrás.
- [x] v0.57.0 **Mapa grande: menos textos y más legibles** (Jonay, 7-oct): de lejos solo lo importante y más rótulos según
      te acercas (niveles de zoom); repasar colores del texto para que se lea bien y no se confunda con las rutas de
      misiones (amarillo de la historia, azul de las secundarias, rojo de objetivos).
- [x] v0.57.0 **Mapa grande: zoom inicial** (Jonay, 7-oct): al abrirlo, más cerca y centrado en el jugador (ahora se ve casi
      todo el mapa).
- [x] v0.56.0 **Postura en la moto** (Jonay, captura en scooter): el personaje va «tieso como un palo», de pie entre el
      asiento y el manillar; necesita una postura sentada que encaje (piernas al reposapiés, brazos al manillar).
- [x] v0.55.0 **Aviso de la radio** (Jonay): al entrar en un coche, mostrar «cambia de emisora con Q» las primeras veces;
      cuando haya cambiado de emisora dos veces, guardarlo en la partida y no volver a mostrarlo (v0.55).
- [x] v0.54.0 **Modo móvil** (Jonay, captura): el minimapa se mezcla con las estrellas y tapa los botones ENTRAR / CORRER y
      las coordenadas. Reubicar y dimensionar HUD, minimapa, textos y botones para que sea jugable en el móvil.
- [x] v0.53.0 Escalera SE de la pasarela de La Trinidad: ahora baja en X −272 Z 709.
- [x] v0.55.0 **Pasarela de La Trinidad intransitable en algunas zonas** (Jonay, captura en X −313 Z 820, rampa hacia
      Carretera de San Miguel de Geneto): revisar dónde se queda parado el personaje.
- [x] v0.54.0 **Freno de mano** (Jonay): al accionarlo debe bloquear las ruedas traseras: frena, derrapa un poco y gira más
      cerrado, como en la realidad. Revisar cómo hacerlo y proponerlo.
- [x] v0.57.0 **Árboles y farolas sobre la vía del tranvía** (115 árboles y las farolas a menos de 4–5 m del eje) (Jonay, captura en una glorieta junto al tranvía).
- [x] v0.78.0 Prueba de conducción de túneles/puentes (v0.61): el enlace X −386 Z 678 ya pasa; la Autopista del Norte
      (X 44 Z 1156) se para por tráfico en la prueba (en línea recta pasa a 18 m/s); el Camino La Rúa (X 543 Z −909) choca
      en una esquina: sin investigar. Quedan también las uniones: rampas X −495 Z 683 y X 2210 Z 3312, finales de tablero
      X 377 Z −268 y X 820 Z 3494.
- [x] v0.69.0 (falso aviso: material creado una vez) **Auditoría v0.58.0** (APTO CON AVISOS; métricas iguales que la 0.57): 1 aviso nuevo `05t_hospital.js:44` `mk()`:
      material del HUC creado al construir la ciudad, una sola vez (falso aviso).
- [x] v0.69.0 (falso aviso: la flecha se crea una vez) **Auditoría v0.57.0** (APTO CON AVISOS; memoria JS 544 → 503 MB, geometría 382 → 342 MB, llamadas 696 → 680,
      sin fugas): 3 avisos nuevos en `s2Mark()` (`12f_story2.js:54-56`): es la flecha de persecución; su geometría se
      crea una sola vez y se reutiliza (falso aviso, se puede marcar como «bajo demanda»).
- [x] v0.57.0 (bancos liberados al limpiar la misión) **Auditoría v0.56.0** (APTO CON AVISOS; memoria y fugas igual que la 0.55, llamadas 658 → 696, triángulos
      5,50 → 5,62 M por el Ayuntamiento; no tocar hasta que Jonay lo diga): 3 avisos nuevos de geometría creada en
      `12f_story2.js`: el bigote del alcalde (l. 68-69, se crea una vez al arrancar: sin importancia) y los **bancos
      robados** de «Los bancos del Adelantado» (l. 187): se crean geometrías nuevas cada vez que se juega la misión y
      `s2Clear` las quita de la escena sin `dispose()` → compartir una geometría o liberarla al limpiar.
- [x] v0.53.0 Auditor: **APTO** (comparado con la 0.51 re-medida). Fuga 477 → 0; memoria y geometría ya no suben
      (546 → 547 MB y 387 → 386 MB): los avisos de la 0.52 eran de la forma de medir.
- [x] v0.52.0 **Auditor nuevo (v0.51, APTO CON AVISOS, comparado con v0.49)**: fuga trazada de 477 geometrías tras pasear (GPU +20
      geometrías y +5 texturas en 2 vueltas). Origen: `Car ← manageTraffic` (×304), `makeKenneyMesh ← Car` (×91),
      `pod ← makeMotoMesh ← Car` (×23): confirma la P0.a/P0.4 de los coches del tráfico. Por decidir con Jonay.
- [x] v0.47.0 (1.ª versión) **Cuerpos variados (nuestra versión)** — afinar con Jonay: morphs por código sobre el cuerpo Superhero:
      normal (menos músculo), relleno/barrigón (grados), adolescente, mayor; mezclables y con las mismas animaciones.
- [x] v0.48.0 **Lucha 2D: más resolución en el pixel art** (lo pide Jonay): sprites de los luchadores y fondo con el doble de
      píxeles (más detalle de cara, ropa y pelo; fondo con menos pixelado), manteniendo el estilo 90s.
- [x] v0.50.0 Túneles raros por dentro (fondo de tierra bajo el suelo) y atasco junto al túnel gemelo (X 1800, Z 3160).
- [x] v0.78.0 (0 obstáculos, 0 hundidos; conducción 112/112) Auditoría de obstáculos: 200 avisos (sube en el aeropuerto, ver arriba); conducción túneles/puentes: 3 de 97.
- [x] v0.50.0 Fusionar geometría de fuentes.
- [x] **(v0.78.1) Pasaje Aguere: dos niveles y escaleras curvas** (Jonay, 19-oct, con captura en X −178 Z −33): desde Herradores se
      llega al patio a nivel de calle; en el patio hay **dos escaleras que bajan rodeando el círculo, una por la izquierda
      y otra por la derecha**, hasta la galería de abajo, y desde ahí es **llano hasta la salida de la calle El Juego**
      (unos 4 m más baja). Ahora el pasaje baja poco a poco por la pendiente y la escalera es un hueco recto con
      barandilla que no se baja. Además **se transparenta algo en el túnel**: todo el pasaje va bajo edificio y solo el
      patio de la escalera redonda tiene cielo. Captura de Jonay en X −188 Z −14 (el hueco entre los dos trozos de OSM
      del Pasaje Aguere, hacia El Juego): la galería se ve **por arriba, sin edificio encima** (paredes con los rótulos y
      suelo al aire), con un remiendo de suelo claro alrededor; ahí falta el bloque encima (o el edificio grande de OSM
      que la contiene no se está dibujando: mirar el n.º 5227 de `data.json`, 18,6 m, de El Juego a Herradores).
      **Entrada/salida de la calle El Juego** (captura de Jonay en X −211 Z 58): el hueco de la fachada es más ancho que
      la galería y a un lado se ve «transparente»: las paredes de dentro del pasaje son de una sola cara (miran hacia
      dentro) y desde fuera, de lado, no se ven; hacer el hueco del ancho de la galería, con jambas, y las paredes de
      dos caras (o con grosor). Revisar las otras bocas (Herradores, Obispo Rey Redondo). En la captura también se ve
      un paño oscuro inclinado en el borde del patio (pared del aro que no casa con el bloque).
      → Hecho en v0.78.1: rellano, dos escaleras curvas, suelo del patio y galería baja llana hasta El Juego; cámara bajo
      el techo del pasaje, paredes de dos caras, sin la cinta de OSM en el patio, galería sin asomar a la calle.
- [x] v0.52.0 — Sin fuga de los coches del tráfico (P0.a): piezas compartidas, se libera lo propio al descartar, motoristas del grupo de peatones.
- [x] v0.51.0 — Calles superpuestas a distinta altura, isletas de rotonda en cuesta, inicio de trincheras, rampas de garaje.
- [x] v0.50.0 — Enlaces de autopista sin «volar», trincheras y túneles, fuentes fusionadas, vallas de canchas.
- [x] v0.49.0 — Menú principal nuevo con versión; memoria a la mitad, pools sin fugas, HUD/minimapa más ligeros, juego offline.
- [x] v0.48.0 — Pelea 2D al doble de resolución con más detalle; siete tallas de cuerpo (súper/extra delgado … extra/súper gordo).
- [x] v0.47.0 — Agente revisor de jugabilidad, puente del aeropuerto bajado a nivel, aceras sin losa bajo la calzada.
- [x] v0.45.0 — Pabellón de Finca España y colores de C. Tacoronte, barrio de Chimisay relleno, La Pirámide.
- [x] v0.44.0 — Aeropuerto de Los Rodeos y corredor oeste con sus calles y relieve.
- [x] v0.43.0 — Sastrón primero / Canarión opcional, túneles más hondos y anchos sin losas, sin hundirse en
      rampas, parking del Cristo, estación de guaguas, pistola (mano y primer disparo).
- [x] v0.42.0 — Pelea tipo Street Fighter (atrás anda, cubre solo ante ataque), luchadores 20 % menores y más
      separados, tutorial corto, pantalla de controles, menú al 75 %, terreno hundido arreglado en 42 zonas.
- [x] v0.41.0 — Límites del mundo y zonas quitadas, ambiente sonoro, pasos suaves, pistola en el puño, entrada
      del Mercadona por Marqués de Celada, casas en Lucas Vega / Montaraz.
- [x] v0.40.0 — Esquina de inicio (El Blanco) y C. Marqués de Celada: manzanas partidas en casas, edificio amarillo,
      isleta con señales, locales en la subida y Mercadona (Merca Mona) en Teobaldo Power.
- [x] v0.39.0 — Casa del hermano (Google 28.452009, −16.298734 → juego X 1591, Z 3924): casa blanca de 2 plantas
      con torreta, puerta gris, ventanas de marco negro y muro blanco (`05p_casas.js`).
- [x] v0.39.0 — La Concepción rehecha (torre en su sitio real del plano OSM, ~(-529, -346)). Fotos en
      `docs/referencias/concepcion/`.
- [x] v0.38.0 — Coche en zonas con peralte, aceleración −15 % y dirección más suave, peleas 2D más fáciles,
      círculo de Boca Papa, coordenadas en el minimapa.
- [x] v0.37.0 — Pasos sincronizados con la animación y sonido nuevo.

## Archivo de planes y auditorías anteriores

Apuntes originales conservados al revisar la lista para la v1.4.28. Los trabajos vigentes de estos planes figuran arriba en su categoría. Las métricas corresponden a las versiones indicadas.

- ● **PAQUETE «RECREATIVAS Y MINIJUEGOS» (Jonay, 19-oct: «para acometer YA», plan v0.79 → v0.84)**:
  Hecho en v0.80.0: el motor de recreativas y BENCOMO en casa de El Blanco (llamada tras «Defensores»).
  Hecho en v0.81.0: **GUERRA DE NAVES** en cafeterías y tascas (primera versión, para pulir).
  Hecho en v0.82.0: **GUANCHE GUARRIORS** en las jugueterías (primera versión, para pulir).
  Hecho en v0.83.0: la inmobiliaria, los pisos y la consola GOFIO-8 con su menú de cartuchos.
  Hecho en v0.84.0: el basket a 3 contra 3.
  Hecho en v0.85.0: Pachanga 3x3 y Play Furbito (el mundialito de 8 selecciones), el «superfriki jugón» y la
  apertura del torneo.
  Falta: el tipo Metal Slug, y la lógica del torneo (comprobar los récords batidos) con su premio.
  - Jonay, 20-oct: Pachanga 3x3 y Play Furbito también se compran en la juguetería como cartuchos. Están basados en lo
    que ya tenemos: al empezar eliges país entre **8 selecciones** y se juega por eliminatorias hasta la final.
  - **El torneo de videojuegos** (Jonay, 20-oct): se desbloquea cuando te has comprado **todos** los cartuchos, también
    Pachanga 3x3 y Play Furbito.
    - Consiste en superar los récords de todos los juegos.
    - En Pachanga 3x3 y Play Furbito: ganar las eliminatorias del mundialito, es decir, ganar el juego. Esos tienen fin;
      los demás van por puntos.
    - Al batir un récord, el juego te deja poner tus iniciales. Las máquinas ya lo hacen; falta en los dos de deportes
      y en la consola.
    - Jonay: cuando lo compras todo, en la juguetería te dicen que eres un «superfriki jugón» y que puedes participar
      en el torneo. Pendiente: el premio.
  Jonay probará todas las máquinas y dirá impresiones.
  - Jonay, 20-oct: los nombres son «Guerra de Naves» (el tipo R-Type) y «Guanche Guarriors» (el tipo Golden Axe:
    beat'em up, no plataformas, con varias fases). En Guanche Guarriors se elige personaje al empezar:
    - El Mencey: el bárbaro, con garrote canario.
    - El Pastor: más ágil y menos fuerte.
    - La Mirladora: una chica que hace magia; menos física, pero ágil.
    Propuesta completa en `docs/11_recreativas.md`.
  - Jonay, 20-oct: controles de siempre (Espacio, clic izquierdo y derecho). Guanche Guarriors: personajes al tamaño
    del Bencomo grande descartado. Naves: pequeño, con mucha visión.
  - Jonay, 20-oct:
    - **Guanche Guarriors se juega en las jugueterías** (de pago).
    - En la juguetería se pueden comprar **todos los juegos** y la **consola**, para jugarlos en casa.
    - **Pisos**: el pisito de alquiler y, mejor aún, **varios pisos en venta**. Eliges el que te permita tu dinero, y
      los pisos son caros.
    - En la consola se juega a todos los minijuegos, también a los de las canchas:
      - **«Pachanga 3x3»**: el basket, que hay que **pasar a 3 contra 3**.
      - **«Play Furbito»**: el fútbol.
      - Los dos son por fases: eliges un país al principio, te sale su equipo y hay eliminatorias hasta la final.
      - Las equipaciones de los dos equipos no pueden coincidir en colores.
  Hecho en v0.79.0: armas (rifle a dos manos), minimapa (puntos encima), fútbol (palomitas, saque de centro, fuerza
  del tiro, regate) y basket (combos de la CPU, 4 mates animados, pases en arco). Falta lo de recreativas en adelante
  (plan en `docs/11_recreativas.md`).
  - **Armas**: el rifle de agua atraviesa el brazo, y al apuntar también se ve mal. La pistola está bien: orientar el
    rifle igual y ponerlo bien en la mano (capturas en X 189 Z 7).
  - **Minimapa**: los puntos de misión no pueden quedar bajo las letras (el punto azul tapado por los nombres de calles
    y sitios). Pintarlos encima.
  - **Fútbol**:
    - El portero hace palomitas para parar algunos tiros.
    - Tras un gol saca de centro con el pie el que lo recibió. El rival no puede quitarle la pelota hasta que la toca,
      y debe guardar distancia hasta que la pasa o corre con ella (como en el saque de banda).
    - Tiro: cerca de la portería, si mantienes mucho el botón, el balón se va por encima. Hay que buscar la fuerza
      buena para cada distancia. Desde muy lejos (bastante fuera del área, casi en el medio campo) sí se puede tirar
      a tope.
    - Doble pulsación de Espacio = regate.
  - **Basket**:
    - El rival hace combos de mates, más cuanto mejor es. No se le ve el combo y también puede fallarlo.
    - Cada mate de combo tiene su animación espectacular. Con puños: el **360** y el **windmill/tomahawk**. Con
      patada: el **de espaldas abriendo las piernas y bajando el balón primero**, y el **entre las piernas de frente**
      (pasa el balón entre las piernas en el salto).
    - Los pases largos van en parábola (ahora van rectísimos).
  - **Recreativas 2D estilo años 80**:
    - Puntos mientras juegas, récord en la máquina con 3 iniciales y niveles cada vez más difíciles.
    - **Se desbloquean cuando se desbloquea el alcalde**: te llama el Blanco y te explica todo.
    - **Casa del Blanco**: **Bencomo, Acentejo's Revenge** (el del guanche), gratis. Cambio de orden de Jonay: el tipo
      Metal Slug pasa a ser de pago. La primera vez te invita a su casa. Luego vas
      cuando quieras (no es misión ni obligatorio) y le pides jugar. Él te cuenta lo de los bares y las jugueterías.
    - **Bares y cafeterías** (donde se compra comida ahora; se podrá entrar): máquinas de pago con el de naves tipo
      R-Type/Nemesis.
    - **Jugueterías**: de pago, el shooter tipo Metal Slug.
    - **El juego del guanche** (casa de El Blanco): plataformas tipo Mario/Sonic/Prehistorik.
      - Título: **«Bencomo, Acentejo's Revenge»**. Bencomo es el mencey de Taoro, líder de la resistencia. Acentejo es
        la Matanza de Acentejo (mayo de 1494), la emboscada guanche a las tropas de Alonso Fernández de Lugo en el
        barranco. Es la «venganza» de los videojuegos clásicos.
      - El guanche salta con la **vara del salto del pastor** y también golpea con ella.
      - Ambientado en la conquista de Tenerife: la **Matanza de Acentejo**.
      - Enemigos: conquistadores de varios tipos que van saliendo, y perros y cosas así de la época.
      - Tono satírico y caricaturesco, con elementos reales de la cultura guanche:
        - **Salto del pastor**: la vara (asta) que usaban para cruzar barrancos y riscos.
        - Varazos con el **banot**: lanza de madera con la punta endurecida al fuego.
        - Comida: el plátano llegó después, así que quizá **gofio en vez de plátanos** (también comían cabra y
          cebada).
    - Otro beat'em up tipo Golden Axe: **Guanche Guarriors**.
  - **Inmobiliaria y pisito**:
    - En la inmobiliaria se alquila tu pisito: una casita chula cerca del Pasaje Teide.
    - En el piso, una consola comprada en la juguetería (vale una pasta). Los juegos se compran también en la
      juguetería y en casa se juegan gratis. Al encenderla sale un menú con los juegos que tengas.

- ◐ v0.56.0 **Historia: nueva tanda de misiones** (programadas las 12; **Jonay las prueba**: anotar aquí lo que no
      guste). Alcalde: «Don Yovoy Gofiérrez», bigote y traje negro. Se pueden reintentar al fallar y, si se guarda a
      mitad, al cargar empiezan de nuevo en su círculo (pruebas `prueba_misiones.py` y `prueba_misiones_guardado.py`).
      Apuntes originales (7-oct):
      - Aclarar en la historia que la **pistola es de bolas de plástico de aire comprimido** (sirve en la misión siguiente).
      - **Atraco a una farmacia** (parodia): el primer ladrón se pelea contigo en la pelea 2D; el segundo huye y se sube a
        un coche: persecución hasta donde vaya y al final darle con la pistola de bolas para detenerlo. No es delito:
        recompensa y el alcalde nombra a la banda **defensora de la ciudad**.
      - **Ceremonia en el Ayuntamiento**: toda la banda y el alcalde; os nombra grupo especial de la Policía Local que
        se encarga de los problemas de la ciudad (a partir de aquí detener malhechores es legal).
      - Después, varias misiones con los miembros de la banda (detener malhechores, peleas, carreras, persecuciones)
        con las mecánicas que ya hay. Propuestas de Claude (para comentar):
        1. **«El carterista del Cristo»** (fiestas del Cristo, Plaza del Cristo): un carterista entre la gente; seguirlo
           a pie sin perderlo de vista y pelea 2D al acorralarlo. Con el miembro más rápido de la banda.
        2. **«Rally de La Esperanza»**: unos pijos hacen carreras ilegales por la Vía de Ronda; ganarles en una carrera
           por puntos de control y que se rindan. Al volante el «piloto» de la banda.
        3. **«Las ruedas del tranvía»**: unos gamberros pintan el tranvía en Las Mantecas; llegar antes de que se
           escapen (contrarreloj en coche) y atrapar a dos (persecución a pie + pistola de bolas).
        4. **«Guagua secuestrada»** (broma): un bromista se lleva una guagua vacía por la autopista; seguirla, ponerse
           delante y frenarla (con el freno de mano nuevo) sin destrozarla.
        5. **«El gofio robado»**: desaparece la reserva del molino (parodia); buscar pistas por el casco (diálogos con
           vecinos), pelea en un almacén del polígono y vuelta con la carga en furgoneta sin volcarla.
        - **Alcalde** (Jonay): personaje propio del juego, no una caricatura de una persona real (Claude no hace
          parodias reconocibles de personas reales). Propuesta: **Don Yerai Gofiérrez**, alcalde ficticio de traje
          oscuro, barba recortada, banda y bastón de mando; encarga misiones para «mejorar la ciudad»:
          a) baches de la Vía de Ronda: llevar al equipo de asfaltado contrarreloj; b) recuperar los bancos robados
          de la Plaza del Adelantado; c) escoltar en coche la guagua del Romero; d) carrera solidaria por el casco.
        6. **«Noche en el aeropuerto»**: contrabandistas de queso en Los Rodeos; colarse por la valla, perseguir una
           furgoneta por las vías de servicio y detenerla. Cierre de la tanda: el alcalde os da el coche patrulla de la
           banda (rotulado con el nombre que elegisteis).

- ◐ **Misiones por zonas: decidir con Jonay si la historia sale del casco** (revisión de la v1.4.23, mapa en `shots/misiones_mapa.json`): hoy todas las misiones de la historia empiezan en el casco (casa de El Blanco, Ayuntamiento, La Concepción, Juan de Vera) y es en sus huidas y persecuciones donde se recorre la ciudad (desde la v1.4.17 acaban hacia la siguiente). Si se quiere que la historia avance de barrio en barrio, habría que mover a quien da cada misión (el alcalde, la banda) a otros sitios a partir de cierto punto. La Secreta sale siempre de Tostón, en la Av. de los Menceyes, a ~2 km del casco.

- ◐ v1.1.8 (los solares que rellena `trinidadFill` en un lado de la avenida salían girados al revés y se pintaban del revés: paredes hacia dentro; falta que Jonay lo mire) **Edificio con patio sin paredes por fuera junto a la Av. de La Trinidad** (Jonay, 3-nov, X −191, Y 366): se ven solo las
  fachadas de dentro y se choca con lo que no se ve. Sigue en la 1.0.3 con el recorte de la 0.99.8: viene de cómo se
  rellenan los solares de la avenida (`trinidadFill`, 05u_trinidad.js) o del OSM. Mirar con `sonda_hueco.py -191 366 50`.

- ◐ v1.1.4 (los empedrados que se solapan, cada uno a unos mm; falta que Jonay lo mire) **Suelos que parpadean al correr (dos empedrados en el mismo sitio)** (Jonay, 3-nov, Plaza de La Concepción X −517,
  Y −289, 4 capturas: «hay suelos que dependiendo del fotograma hacen cambios y eso produce flicks cuando corres»): dos capas
  de suelo a la misma altura (la plaza, la calle peatonal y el bordillo de la acera que se solapan) se pelean por pintarse
  (z-fighting) y cambia cuál se ve según el fotograma. Buscar dónde se pisan las áreas peatonales con calles y aceras y dejar
  una sola, o separarlas unos centímetros con prioridad fija (`polygonOffset`).

- ◐ v1.1.1 (sin plazas de los aparcamientos del OSM sobre la calzada) **Plazas de aparcamiento pintadas sobre los carriles** (Jonay, 3-nov, Calle el Juego X −259, Y 47, captura:
  «confundes carriles con espacios de aparcamiento»): rayas transversales de aparcamiento dentro de la calzada por donde
  circulan los coches. Que las plazas solo vayan en el carril de aparcamiento (junto al bordillo), nunca en los de paso.

- ⚡ v1.1.0 (también las vías rápidas por su nombre; falta comprobar dónde los vio Jonay) **Ni coches aparcados en la autopista** (Jonay, 3-nov, justo después de la captura de la Autopista del Norte en
  X −2517, Y −230: «tampoco puede haber coches aparcados en la autopista»): la 0.99.5 los quitó de la autopista, pero
  siguen saliendo (en esa zona, o en vías que no se llaman «motorway» en el OSM: `trunk`, enlaces, Carretera General del
  Norte, Vía de Ronda). Quitar las plazas de aparcamiento de todas las vías rápidas (`07_vehicles.js`, `PARKED`) con la
  misma lista que usa el GPS (`fastRoad`), y comprobarlo con una sonda que cuente aparcados por tipo de vía.

- ◐ **Auditoría 1.0.1 (APTO CON AVISOS)**: con la muesca paralela a la calle se van 9 invasiones y salen 6 nuevas: junto al
  Intercambiador (X −182, Y 793 y X −171, Y 788; 2,1–2,6 m), C. Orión (X 616, Y 1510; 1,7 m) y C. Plutón (X 668, Y 1535;
  1,3 m). Y vuelve el «poste» de C. Juan de Vera (X −149, Y −235), que es el alcalde de la misión. Mirar con fotos
  (`tests/herramientas/foto_invasiones.py`, con estos puntos).

- ◐ **Auditoría 1.4.24 (APTO CON AVISOS)**: la geometría en RAM sube de 62,7 a 66,2 MB y el pintado de 16,6 a 17,5 ms. Las llamadas bajan de 333 a 330 y los triángulos de 1,07 a 1,03 millones. Comprobar el reparto por celdas de la malla de vallas y la asignación al construir los recintos. Pelea y Guanche suben 0,1 ms cada uno en esta medición.

- ◐ **Repetir la medición de pintado de la 1.4.27** (auditoría local 19-nov). En la 1.4.26 dio 14,3 ms a 720p. En la primera pasada de 1.4.27 dio 19,4 ms y en la final 17,8 ms. Contrastar con varias pasadas antes de atribuirlo a un cambio.

- ⚡ v1.4.24 **Auditoría 1.4.22 (APTO CON AVISOS)**: vallas deportivas optimizadas. Quedan las geometrías del banco de Boca Papa (`k3Bench`); `12f_story2.js` baja de A a B (la conducción nueva: partir `drivePlan`). Métricas sin cambios (pintar 17 ms, 333 llamadas).

- ◐ **Coches propios y rendimiento** (11-nov; auditoría 1.4.4: APTO CON AVISOS, pintado 18,5 ms (el 22,6 de la 1.4.3 era ruido), memoria JS 285,7 → 309,1 MB (+8 %), el juego pesa 13,5 → 15,4 MB por los modelos en `data/kenney_cars.json`): cada modelo propio son ~11.000–12.800 triángulos (los de Kenney, ~1.000–2.000). Si sigue subiendo: versión lejana también para el tráfico, y guardar los modelos más comprimidos (los vértices van sin compartir entre caras de distinto material). Ojo: al poner a 0 los sedanes de Kenney, Carlota, Capítulo 3 y Tipo E salen ~400 aparcados cada uno (`modelForType('sedan')`).

- ◐ **Pintado 15,3 → 18,1 ms entre la 1.4.0 y la 1.4.2** (auditorías 11-nov; programas 67 → 73): mirar si es el grano de enlucido/piedra (`plasterWorld`/`stoneWorld`, 02_textures.js) o ruido de la medida (en la 1.3.5–1.3.7 subió y volvió a bajar solo). Aviso menor: «futbol» 0,2 → 0,3 ms.

- ◐ v1.1.3 (de nuevo ~11–12 s y 15–17 ms a 720p; la nota del código bajó de B a C: líneas largas) **Arranque y pintado más lentos desde la 1.0.4** (auditoría 1.0.8): arranque 11 → 14 s y pintar a 720p
  13,6 → 24 ms (en la auditoría; la sonda con la tarjeta daba 14–18 ms en la 1.0.4). Medir qué pesa: los muros (cortes por
  calzada, 0,75 m cada muestra), las tapias, los edificios del Catastro y el recorte de calles sobre rampas (`cutAware`).

- ⚡ **Arranque 2 s más lento en la 1.3.2** (auditoría 1.3.2, APTO): 18,9 → 20,9 s. Sospechosos: la comprobación de sitio de cada árbol (`treeFit`, `treeKerb`, 05_scenery.js) y el mapa de hierba con las franjas junto a calles y edificios (05z_hierba.js). Medir y, si es eso, usar una rejilla para las calles.

- ◐ **Auditoría 1.4.14 (APTO CON AVISOS): pintar un fotograma 14,2 → 19,1 ms y memoria JS 359 → 377 MB** (16-nov): tras pasar a 40 coches propios (unos 11.000-13.500 triángulos cada uno). Siguiente paso previsto: usar la versión lejana también en el tráfico, no solo en los aparcados.

- ● v1.0.0 **Pintar a 1080p y 60 fps en «alta» con la RX 6600** (Jonay, 3-nov: «el objetivo es jugar a 1080 a 60 fps
  en mi gráfica con los gráficos al máximo»; antes: «pintar ~30 ms desde la 0.89»). Sonda con la tarjeta de verdad:
  `tests/herramientas/sonda_pintado_gpu.py`, en 5 sitios. La tarjeta va sobrada: a 480×270 tarda lo mismo que a 1080p ×1,5;
  lo que pesa es mandar las llamadas de dibujo. v1.0.0: de 23–34 ms (2.200–3.100 llamadas, 6 M de triángulos) a ~16–18 ms
  (1.500–1.700 llamadas, 1,5–2 M de triángulos):
  - piezas con hijas (las ruedas con su llanta) y piezas transparentes también se juntan (`mergeStatics`);
  - la gente no se pinta a más de 170 m, ni los coches a más de 360 m, ni los interiores desde lejos; sus piezas pequeñas
    (ojos, cejas, reloj; luces y matrícula) solo hasta 40 y 70 m (`actorCull`, en cada pintado de la escena);
  - aparcados en celdas de 400 m y hasta ~580 m; los detalles de la ciudad (menos de 2,5 m) hasta ~330 m.
  - **Queda**, de lo que más a lo que menos ahorra según la sonda:
    - lo lejano (500–1.150 m): 3–9 ms. Una versión simple de los trozos lejanos de la ciudad (un bloque por manzana) o
      celdas más grandes lejos.
    - unas 400–650 llamadas de piezas sueltas: ~3.600 piezas de los **grupos con nombre** (iglesias, aeropuerto,
      estadio, «inicio»), que se podrían juntar dentro de su grupo; ~140 piezas que se crean después de juntar (misiones);
      103 con `userData`.
    - sombras: 1,5–2,5 ms (~160–230 llamadas en la pasada de sombras).
    - el **terreno**: una sola malla de ~400.000 triángulos; partirla por trozos con menos detalle lejos.

- ● **Arranque más rápido: precalcular la ciudad al compilar (P2.1) y el mapa en binario (P2.2)** (auditorías 0.46,
  0.49, 0.55 y punto 17; Jonay eligió hacerlo, 3-nov). Arranque en el PC: ~10 s; lo que más tarda: calles y aceras
  (2,7 s), sombreadores (2,5 s, ya en asíncrono), casas del casco (1,4 s), árboles (0,6 s). Portar la generación a
  `build.py` o guardar la geometría ya hecha en binario: varias versiones. `data.json` (~3 MB) se podría cuantizar.
  Los módulos ES (P2.5) no aportan nada al jugador; se deja salvo que Jonay quiera.

- ◐ v0.99.7 (el «poste» de Juan de Vera era el alcalde) **Auditoría v0.99.6 y v0.99.8 (APTO CON AVISOS)**: `09jz_sprx.js`
  bajó de A a B y `11_hud.js` de B a C; `prueba_076.py` falla en la carga compartida y pasa sola.

- ◐ v1.1.7 (nota A: 88 en local, 86 en la auditoría, que ahora cuenta sentencias y deja fuera los datos; piezas comunes del píxel en 09e_pixkit, funciones largas de 251 a 147; quedan los «módulos» enteros —MISSIONS, BASKET2D, create() de los juegos de la recreativa— y los cuerpos de bucle muy largos como el de cada edificio en buildBuildings) v1.1.6 (todo `src/` con Prettier: nota de C 69 a B 84, sin líneas largas ni densas; quedan las funciones-módulo muy largas y el código repetido de 09ma/09eb/06b) v1.0.0 (`12m_mundialito.js`: la tabla de selecciones, una fila por equipo) **Partir funciones largas y ordenar
  los archivos con nota D o C** (auditorías 0.75, 0.76, 0.90 y 0.99.8): quedan `09eb_pixbasket.js` y `09ma_pixguanche.js`
  (el dibujante de la propuesta en una función de ~155 líneas), `12k_agua.js` (líneas muy largas y densas), `12j_campos.js`
  (la Copa Laguna), `09ea_minijuegos.js` (el público) y `11_hud.js` (bajó de B a C por las líneas largas). Las «funciones de
  más de 400 líneas» de la tabla (`BASKET2D()`, `MISSIONS()`…) son los módulos enteros, no funciones de verdad. Lo más
  cómodo sería pasar un formateador (Prettier) a esos archivos; en la nube no se puede instalar, en el PC habría que
  añadirlo al trabajador.

- ◐ v1.1.8 (hechos los cuatro de minijuegos y el aviso al guardar; los «lienzos nuevos» y «JSON por fotograma» del análisis de código en la pelea, el baloncesto, las recreativas y sus fondos son de dibujos que se hacen una vez y se guardan, no de cada fotograma; queda el sombreador por el camino) **Auditoría 1.1.7 (APTO CON AVISOS, calidad A 86)**: avisos de minijuegos que salen con el auditor nuevo:
  - el mundo 3D se sigue pintando detrás de bencomo, naves y guanche (la pantalla del minijuego lo tapa entero): no pintar la escena mientras haya un minijuego a pantalla completa (`13_main.js`, `loop()`).
  - baloncesto (9 imágenes, 0,11 MB), bencomo (19, 0,33 MB) y guanche (46, 1,53 MB) empiezan a cargar sus imágenes al abrirse: precargarlas (`img.decode()`) durante la carga o al acercarse a la máquina.
  - el fútbol crea lienzos y lee píxeles en cada fotograma (0,21 por fotograma): crearlos una vez y reutilizarlos.
  - 1 sombreador de sombras (depth) se prepara por el camino: precompilarlo al arrancar.
  - métricas iguales a la 1.1.6 (pintar 16,1 ms, lógica 0,96 ms); el arranque sube de 12,1 a 13,2 s (comprobar en la próxima si se repite).

  - Auditoría 1.1.8 (APTO CON AVISOS, A 86): todo sale ~20 % más lento a la vez —pintar 16,1 → 19,8 ms, lógica 0,96 → 1,14 ms y hasta los minijuegos 2D—, con las mismas llamadas, triángulos y memoria: parece el PC más cargado durante la medición, no el código. Comprobar en la próxima auditoría.
  - Auditoría 1.1.9 (APTO CON AVISOS, A 86): de nuevo todo más lento a la vez (pintar 20 → 23,2 ms, lógica 0,98 → 1,55 ms, arranque 15,2 → 17,2 s, cada paso de la carga un 20–60 % más y el fútbol 2D 0,5 → 1,6 ms) con las mismas llamadas y triángulos. Repetir la auditoría con el PC descansado para saber cuánto es del código (la 1.1.9 añade al arrancar la búsqueda de calles repetidas y la trinchera de la TF-5).
  - El fútbol aún prepara sus jugadores en los primeros 3 s del partido (1 lienzo por fotograma, luego para): dibujarlos al abrir el juego.

- ◐ **Assets de coches y motos** (consulta hecha, falta decidir): opciones CC0/CC-BY en
      `docs/referencias/assets_vehiculos.md`.

- ● v1.3.7 (v1.3.7 suelo: asfalto, acera, adoquín y césped; v1.3.9 terreno, caminos de tierra, tejados de teja y azoteas; v1.4.0 muros de basalto; v1.4.1 tapias encaladas, iglesias y cantería; todo con `tests/herramientas/suelo_polyhaven.py`; faltan la piedra de iglesias y casas canarias (cantería) y las fachadas —ya llevan detalle de enfoscado de Poly Haven desde antes—) **Texturas de Poly Haven (CC0) para todo el juego** (Jonay, 11-nov: «ahora que tenemos Blender con Poly, ¿no podrás usar esas texturas y mejorar todo en general?»): hoy casi todas las texturas se pintan a mano en el código (asfalto, aceras, adoquín, fachadas de colores, tejados, césped, piedra). Con el add-on de Blender se pueden bajar texturas CC0 de Poly Haven (asfalto, baldosa de acera, adoquín, enfoscado, teja, piedra basáltica, césped, tierra) y meterlas en el HTML a 512 px (≈1 MB más en total). Hacerlo por tandas: suelo (asfalto, acera, adoquín, césped) → fachadas y tejados → muros y piedra, con fotos antes/después y midiendo el pintado; créditos en `CREDITOS.md`.

- v1.2.4 (la auditoría 1.2.4 ya no da avisos nuevos críticos o altos: cuentan como conocidos) **Auditoría 1.1.6: «180 avisos nuevos» del análisis estático** (crear geometría en `buildRoofProps`, `buildTerrain`, `buildLamps`…): no son nuevos, son los de siempre con otro número de línea tras pasar el formateador. Comprobar en la próxima auditoría que vuelven a contar como conocidos; `03_collide.js` bajó de A a B (más líneas por función).
