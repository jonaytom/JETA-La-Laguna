# 5. Jugabilidad

## Misiones (`12_missions.js`)

### Estructura

- `TRACKS.story` (historia, amarillo) y `TRACKS.side` (secundarias, azul). Cada pista tiene `list` (misiones),
  `idx` (siguiente misión) y una **baliza** (cilindro de luz) en `startPos()` de la siguiente misión.
- Cada misión es un objeto:

```js
{ title: 'Sastrón', who: 'Sastrón',
  startPos() { return [x, z]; },        // dónde se activa
  hint() { return 'Busca a Sastrón en …'; },  // texto «Siguiente:» + ruta GPS amarilla
  start() { … },                         // diálogos iniciales, objetivos
  update(dt) { … },                      // lógica mientras está activa
  onEvent(tipo, dato) { … },             // 'enter' (coche), 'bought', 'ate', 'hit'…
}
```

- `pass(título, dinero)` cierra la misión, suma dinero, suena el estribillo y **guarda automáticamente**.
  Dos círculos de inicio nunca coinciden; si hay dos a menos de 2 m, empieza el más cercano.
  `fail(motivo)` la cancela y, cuando vuelves a estar jugando (tras reaparecer, una pelea…), pregunta
  **«¿Reintentar?»**: te lleva al inicio de la misión y la empieza otra vez (`fail(motivo, true)` no lo pregunta).
- **Guardar a mitad**: la partida guarda qué misión estaba en curso, pero al cargar empieza de nuevo en su círculo
  (aviso en pantalla) y no queda nada suyo suelto (coches, ladrones, blancos, permiso de la pistola de bolas).
  Las partidas antiguas que ya habían terminado la historia corta siguen con las misiones nuevas.
- Diálogos: `talk([[quién, texto], …], alTerminar)` muestra subtítulos que **solo avanzan con clic / toque /
  Espacio / Enter**; `DLG.show(quién, título, texto, pregunta, opciones, cb)` abre un cuadro con opciones
  (teclas 1–9).
- Prólogo: El Blanco → Boca Papa en La Concepción → Coco junto al Café Brasilito → Sastrón en la calle el Juego →
  firma de la banda y tutorial de comida junto a La Trinidad. La carrera opcional del Canarión sale de la avenida,
  termina cerca de Sastrón y paga 2.500 €. Después vienen el campo de tiro, el atraco y el resto de la historia.
- En cada cadena, situar los encuentros en orden geográfico cuando lo permita la historia. Elegir la meta de
  carreras y huidas pensando en el inicio de la siguiente misión o en el lugar al que toca entregar algo. Probar
  las rutas de reserva con el mismo criterio.
- **Defensores de La Laguna** (`12f_story2.js`, se añaden con `MISSIONS.addStory()` usando las herramientas de
  `MISSIONS.kit`): la pistola es de **bolas de plástico de aire comprimido** (`WEAPON.lawful`: disparar no es delito
  durante estas misiones). Atraco en la farmacia (pelea 2D; el segundo ladrón roba un coche negro aparcado junto a un Tollota Corola que coges tú; persecución en coche hasta el aparcamiento abierto de Las Quinteras y huida a pie por los pasillos próximos al Ayuntamiento. Hace falta apuntar antes de disparar. Dos tiros de bolas y se rinde) →
  Defensores de La Laguna (ceremonia en el Ayuntamiento: el alcalde **Don Yovoy Gofiérrez**, bigote y traje negro,
  nombra a la banda grupo especial de la Policía Local; `GANG.defenders`) → El carterista del Cristo (Coco) →
  Baches en la Vía de Ronda (alcalde; camión, 5 puntos, 4 min) → El rally de La Esperanza (Canarión; carrera contra
  un pijo) → Los bancos del Adelantado (alcalde; pelea y bolas) → Grafiteros en el tranvía (Sastrón; contrarreloj y
  dos blancos) → La guagua de la broma (Boca Papa; 10 s pegado a la guagua) → Escolta a la guagua del Romero
  (alcalde; no alejarse más de 70 m) → El gofio robado (Boca Papa; pistas, pelea y furgoneta) → Carrera solidaria del
  casco (alcalde; a pie) → Noche en el aeropuerto (El Blanco; de noche, persecución de la furgoneta del queso; el
  alcalde os da **coche patrulla**, `GANG.patrol`). Los coches que huyen y las guaguas siguen una ruta del grafo
  (`s2Path`/`s2DriveCar`, cinemáticos como el del Canarión); los que huyen a pie, `s2Runner` con `s2RunPath` (sale de
  donde está, lejos del jugador, por `WALKG`; nunca se mueve más de 1,8 × su velocidad por paso). `s2Mark(o, s)`: flecha
  roja sobre el perseguido unos segundos y punto rojo en los mapas (`s2Blips`) mientras dura la persecución.
- NPCs de la banda (`NPC.blanco`, `boca`, `coco`, `sastron`, `canarion`): los puntos del prólogo son fijos y
  se ajustan a lugares accesibles junto a los objetivos.

## GPS y mapa (`11_hud.js`)

- `setWaypoint(x, z, historia)`: rosa = destino puesto por el jugador; amarillo = misión o siguiente paso.
- **A pie** se calcula la ruta con `WALKG`, un grafo con todas las calles, plazas, caminos y escaleras (A* con
  montículo binario, los caminos peatonales cuestan menos). **En coche**, con `GRAPH.routeFrom` (respeta sentidos):
  empieza en la calle por la que vas (`nearestEdge`) y en tu sentido de marcha, y acaba en la calle del destino. La ruta
  se mantiene y solo se recorta mientras la sigues (a menos de 14 m) y el destino no se mueve más de 12 m.
- Minimapa y mapa grande (`M`, zoom con rueda/pellizco, `T` teletransporte en modo Achamán). Las carreteras van en
  azules para no confundirse con el amarillo/rosa de las rutas.
- **Coordenadas**: encima del minimapa se ven X y Z del jugador (metros del mapa); en el mapa grande, las del cursor
  y las del destino marcado (abajo a la izquierda). Sirven para indicar posiciones exactas al corregir el mapa.
- **Mapa grande** (v0.57): se abre centrado en el jugador con zoom 1,2 (~1 km de ancho). Los rótulos se dibujan en
  pantalla por prioridad y sin pisarse (`drawLabels`): de lejos barrios y lugares importantes; desde zoom 0,9 las
  grandes superficies (tipo 5), desde 1,2 las entradas visitables y desde 2,2 las tiendas. Colores de texto (blanco,
  crema, gris, verde de las entradas) distintos de los de rutas y marcas (amarillo, azul, rosa, rojo).
- **Brújula a los pies** (`11c_guide.js`, v0.61, rehecha en v0.62): aro pequeño alrededor del personaje con
  una punta por destino activo (`MISSIONS.blips()` y `GPS.target`) saliendo del borde, en línea recta: amarilla, azul,
  roja o rosa. El aro toma el color del destino que manda (rosa tu marca, si no amarillo). Se inclina con la superficie
  (`heightAt`/`deckAt`). Altura desde los pies (`PLAYER.y` + 0,04; las calles y plazas se dibujan por encima de `heightAt`), inclinación y altura suavizadas. Aro de 0,28 m (v0.63). **En vehículo no hay aro**: una flecha maciza flota sobre el techo hacia el destino que manda, girada hacia la cámara y dibujada por encima de todo (como en Crazy Taxi). `G` la oculta.
- **Círculos de misión** (`ringClear(x, z, r)` en `12_missions.js`): `goto` y los puntos de inicio se apartan hasta 6 m
  para que el aro entero quede fuera de los edificios.
- `MISSIONS.kit.track(x, z)`: objetivo que se mueve (un coche que perseguir): círculo amarillo y ruta GPS sin columna
  de luz; se actualiza cada 0,8 s.

## Peleas 2D (`09d_fight2d.js`)

- Al pegar a un peatón empieza una pelea pixel-art (escenario lógico de 320×180, dibujado al doble, 640×360: sprites
  con cara —ojo, ceja, boca, oreja—, pelo con mechones, pliegues, cinturón, suela; fondo con el doble de píxeles): el fondo es una captura lateral de la
  escena 3D real posterizada con *dithering*. El combate usa los atlas de El Chopa, rival y luchadora.
  Las máscaras aplican los colores del personaje. La selección de atlas usa el cuerpo y el tipo de luchador.
- Controles (v0.64, configurables en Opciones › Controles, grupo Pelea): puñetazo = `E` / clic izq. (mando X); patada =
  `Espacio` / clic dcho. (mando A); saltar = `↑` / `W` (mando Y); moverse y agacharse con las teclas de andar (A/D, S).
  El salto espera 2 fotogramas (10 justo después de «abajo») para que «abajo, arriba + golpe» haga el especial.
  **Atrás = andar hacia atrás, y se cubre solo mientras el rival ataca** (como Street Fighter); cubrirse siempre solo con
  mando (LB). FIGHT2D convierte las teclas en botones virtuales (`vL vR vD vU vP vK`) con `CONTROLS.codes(id)`. Los
  textos de misión y de la pelea usan `CONTROLS.keyName(id)` / `CONTROLS.kbd(id)`: salen las teclas que tenga el jugador. Luchadores a escala 0,8 (`SZ`), salen a
  62 px de cada borde.
- Golpes: puñetazo 10 %, patada 20 %; bloqueados 1 % / 2 %. Combos encadenando golpes que conectan.
- Especiales (v0.56): **atrás, adelante + puñetazo** = Bola de gofio (proyectil); **atrás, adelante + patada** =
  Patada del Teide (avanza girando y da 3 patadas, estilo «tatsumaki»); **abajo, arriba + puñetazo** = Gancho del Roque
  (gancho saltando hacia arriba, derriba); **abajo, arriba + patada** = Salto del Pastor (la patada voladora de antes).
  Se reconocen con el búfer de direcciones de ~0,5 s; «arriba» es W/↑ (o ▲ en el móvil), que no salta.
- Las 3 primeras peleas muestran un cartel de controles y esperan a pulsar Espacio; luego «FIGHT!».
- Rivales: vecina (recibe ×2, pega ×0,5), doña (pega ×1,1, recibe ×0,5), cachas (pega ×2, recibe ×0,9), vecino,
  Canarión. **La CPU pega un 25 % menos** (`AI_DEAL`) y **prepara sus golpes 1,6 veces más despacio** (`AI_WINDUP`)
  para que dé tiempo a verlos venir y cubrirse; también ataca algo menos a menudo. Ganar: 5–25 $ (5 % de las veces 100 $). Perder: −10 de salud.
- Pegar a una mujer siempre trae a la policía (multa 100 $); a un hombre, si hay 5+ testigos (60 %).
- Tutorial de Sastrón (`fightTutorial`): 9 pasos (andar, puñetazo, patada, salto, barrido, cubrirse, combo y los
  dos especiales); en el paso de cubrirse Sastrón ataca despacio y el paso se da por bueno a los 25 s.

## Armas (`09c_weapons.js`)

- Pistola de El Blanco (6 balas). Botón dcho. apunta (el brazo se orienta con IK hacia la cámara), izquierdo
  dispara. `Tab` / 1 / 2 / cruceta del mando / tocar el letrero del arma: cambia entre puños y pistola.
- La pistola se coloca en la palma con el cañón en la dirección de los nudillos y los dedos se cierran sobre la
  empuñadura (`gripGun`).
- Disparar donde alguien te ve es delito grave (más policía y más rápida, cuesta más perderla).

## Salud, comida y muerte

- Al morir reapareces en el centro de salud o las urgencias más cercanas (`nearestHealth`, lista `HEALTH`).

- La salud baja con golpes, porrazos, disparos y choques fuertes. Se recupera comiendo en tiendas
  (`12b_food.js`, icono rojo) o en la barra de la cafetería.
- **Muerte**: fundido, «HAS MUERTO», reapareces junto a la calle de El Blanco con 100 $ menos (si los tienes);
  las misiones completadas se conservan. Cada paso de la reaparición está protegido y hay un vigilante que te
  revive a los 6 s pase lo que pase.
- **Detenido**: reapareces en la Policía Local pagando la multa.

## Día y noche (`13_main.js`)

- Empieza a las 10:00. Día (7:36–20:24): 1 hora de juego = 150 s (≈ 30 min). Noche: 1 hora = 40 s (≈ 8 min).
- El sol, la luz ambiente, las ventanas encendidas, las farolas y los faros siguen la hora. Tiempo: despejado,
  panza de burro, bruma.

## Guardar y cargar (`12e_save.js`)

- Guarda en `localStorage` (`jeta_save_auto`, `jeta_save_1..3`): posición y orientación (en la puerta si estabas
  dentro de un edificio), salud, dinero, pistola y balas, coche en el que ibas (tipo, modelo, color), hora,
  número de peleas, estado de la historia y de la banda (`MISSIONS.getState()`). La misión en curso se reinicia.
- Automático al superar misión, cada 3 min y al cerrar la página. Menú de pausa → «Guardar / Cargar»; menú de
  inicio → «Continuar partida» / «Cargar». Exportar/importar como archivo `.json`.
- Para añadir un dato nuevo a la partida: incluirlo en `snapshot()` y restaurarlo en `apply()` (y si es de
  misiones, en `getState()` / `setState()`); subir `VER` si cambia el formato.

## Modo Achamán (`12c_achaman.js`)

Desde el menú de inicio: vuelo libre (WASD, E/Q subir/bajar, Shift rápido), dron en órbita y vista cenital
(`V` cambia), `M` mapa con teletransporte, `G` muestra u oculta la brújula. `Esc` vuelve al menú.

## Zona de juego y límites (`01_core.js`, `08b_border.js`)

- `WORLD` (caja) menos `WORLD_EXCL` (rectángulos: el monte del NE en escalera, Los Baldíos/La Vega al SO y, al oeste
  de X −1900, todo salvo el corredor del aeropuerto). `worldEdgeDist(x, z)` da la
  distancia al borde (negativa fuera) e `inPlayArea(x, z, margen)` si un punto está dentro.
- Al cargar, `pruneWorld()` elimina edificios, áreas, árboles, POI, tiendas, tramos de calle y aristas de tráfico
  fuera de la zona de juego (no se dibujan ni generan tráfico).
- `updateBorder()`: a menos de 50 m del borde aviso «Saliendo del mundo»; a menos de 12 m, teletransporte unos 100 m
  hacia dentro siguiendo el gradiente de `worldEdgeDist` y después a la calle a nivel más cercana que no esté en un
  edificio ni bajo tierra; en coche, orientado hacia dentro. Prueba: `tests/prueba_bordes.py`.

## Controles configurables (`01b_controls.js`, `CONTROLS`)

Lista de acciones con sus teclas de siempre y una tecla extra opcional (`localStorage` `jeta_controls`). Los
manejadores de teclado (juego y pelea) traducen la tecla extra a la tecla original con `CONTROLS.alias()`, así el
resto del código no cambia. Pantalla en menú principal y pausa (botón CONTROLES).

## Orden de la historia (v0.43)

Vuelta al barrio → Una botella para Coco → **Sastrón** (pelea de prueba con tutorial; si ganas pide $2500) →
La firma de la banda → … La **carrera con el Canarión** es una misión secundaria (círculo azul) que se abre al hablar
del dinero con Sastrón; después quedan las revanchas. También se puede reunir el dinero peleando por la calle.
Las partidas v1 (con el Canarión dentro de la historia) se convierten al cargar (`getState().v = 2`).

## El Obispo y el baloncesto 2D (v0.65)

- **Obispado** (`12g_obispo.js`, `buildObispado`): en la fachada de la Casa Salazar que da a la C. San Agustín, portada
  (columnas pareadas, entablamento, frontón con escudo), chapado de cantería oscura (`aytoStoneTex`), balcones de forja y
  pináculos. `OBISPADO.front` = sitio del obispo y del círculo. **Monseñor Fermín Truchas** (`NPC.obispo`).
- **Pista de misiones `obispo`** (`TRACKS.obispo`, color `#b388ff`): se abre cuando la historia llega a las misiones
  del alcalde (`obispoOpen`). Se guarda en `getState().obispo`. Misiones en `MISSIONS.addObispo`.
- **Cancha**: `obispoCourt()` = la de baloncesto (`bb` o `multi`) más cercana al Obispado. `pitchRects()` calcula todas
  las canchas y campos antes de plantar árboles, farolas y mobiliario; `inPitch(x, z, margen)` los deja fuera.
- **JETA JAM** (`09f_basket2d.js`, `BASKET2D.start({ team, rival, teamName, rivalName, time, lv, mateLv, tutorial,
  onEnd })`): lienzo 480×270, cancha de 28×15 m vista de lado. Teclas = las de la pelea (`f_punch` A: tirar / tapón,
  `f_kick` B: correr, `b_pass` + clic dcho.: pasar / robar / cambiar de defensor; moverse con las de andar).
  **Tiro**: mientras se mantiene, barra junto al jugador; ventana verde `GREEN` = 0,42–0,60 s (lo alto del salto): en
  verde ≈ 70–95 % según distancia y defensa, «casi» 70 % de lo normal, fuera 10 %. Triple a más de 6,75 m.
  **Entrada en combo** (`startCombo`): corriendo y tirando a 2,4–7,8 m, fase `combo` (todo parado), 3 s para la
  secuencia del especial (`COMBOS`: ◀▶/▼▲ relativas a la canasta + puño A o patada B/clic dcho.); bien = mate que no
  se puede taponar; mal = balón suelto. Robo 42 % (CPU según su nivel); corriendo, empujón. Tapón si un defensor en el
  aire toca el balón al salir. IA: el que lleva el balón entra hacia la canasta y tira según su distancia preferida y si
  está libre (la CPU también machaca); los demás se abren a la banda o defienden entre su hombre y la canasta. En el
  tutorial los rivales no se mueven y tu compañero te espera con el balón.
- **Mates de combo (v0.79)**: cada combo es un mate con su propia animación, `DK`.
  - Los 4 mates:
    - `m360`: Mate 360 del Gofio, ◀▶ + puño. El cuerpo gira con `scale(cos)`.
    - `molino`: Molino del Teide, ▼▲ + puño. El brazo hace el molino entero.
    - `espaldas`: Espaldas del Roque, ◀▶ + patada. Va de espaldas a la canasta, con las piernas abiertas y el balón
      abajo primero.
    - `piernas`: Entrepiernas del Pastor, ▼▲ + patada. El balón pasa bajo los muslos.
  - Cada mate tiene 5–6 poses clave a lo largo del vuelo (0,85 s), suavizadas, y 16 cuadros que hace `FIGHT2D.figure` y
    se guardan. El balón va en la mano: `handAt` repite los huesos del dibujo de la pelea.
  - La CPU hace combos (`cpuCombo`): una vez por posesión, al entrar a 2,6–7,4 m, con una probabilidad de
    8 % + 55 %·nivel², sin panel ni pausa. Acierta un 30 % + 60 %·nivel, un 15 % menos si la defienden.
  - Un mate de combo en el aire no se puede robar.
  - Pases: van en arco, con una duración de 0,18 + 0,055·distancia s y una altura de 0,2 + 0,16·distancia m.

## Diario, canchas y Torneo Lagunero (v0.66)

- **Diario** (`12h_diario.js`, tecla `diary` = J): `MISSIONS.diary()` da cada línea (`story`, `side`, `obispo`, `torneo`) con
  sus misiones y estado (`hecha`, `activa`, `siguiente`, `pendiente`); `MISSIONS.log(título)` las frases dichas en esa
  misión (se apuntan en `talk` y `chat`, hasta 80 por misión, y se guardan en `getState().log`);
  `MISSIONS.resetFrom(línea, i)` vuelve a la misión i de esa línea (borra el registro de las siguientes).
- **Canchas** (`12i_canchas.js`, `COURTS`): una por cada cancha con canastas (`SPORTS.pitches` `bb`/`multi`, sin las
  repetidas: `pitchRects` deja la mayor cuando dos se solapan). Si hay un edificio entre la cancha y la calle más
  cercana, o un colegio a menos de 70 m, `gate: 'door'` = puerta en la acera (`streetDoor`) con E; si no, `gate:
  'court'` = se pulsa E dentro de la cancha. Nivel 1–5 fijo por cancha. `courtGateNear()` / `useCourtGate(c)`:
  misión que espera esa puerta (`m.gate`, `m.onGate`), o partido libre tras el tutorial (`GANG.basketTut`).
  Colegio Máyex = `id: 'mayex'`; Pabellón Juan Ríos Tejera = `id: 'riostejera'`, `final: true`, fondo `pabellon`.
- **Torneo Lagunero** (`TRACKS.torneo`, naranja `#ff9f43`, se abre con `GANG.basketTut`): 4 canchas públicas
  repartidas (separadas ≥ 350 m si se puede) con niveles 0,4–0,7 y la final (0,85, 180 s) en el Ríos Tejera.
- **Baloncesto**: lienzo a R = 4, `PXM` 30 px/m (la cancha mide 840 px y se ven ~16 m), cámara `camX` que sigue al
  balón; fondos `calle`, `colegio`, `pabellon` (`drawBg(style)`). Ventana verde = 0,51 s ± (0,13 − 0,011·distancia),
  entre ±0,04 y ±0,12. La CPU no tira a más de 9,5 m; su acierto se multiplica por 0,45 + 0,6·nivel.

## Fútbol 2D y campos (v0.67)

- **JETA SOCCER** (`09g_futbol2d.js`, `FUTBOL2D.start({ team, rival, kit, rivalKit, teamName, rivalName, time, lv, mateLv,
  tutorial, auto, onEnd })`): 5 contra 5 (portero, 2 defensas, medio y delantero; `FORM`), campo vertical de 34×54 m con
  porterías de 6×2,1 m, visto desde arriba como el Sensible Soccer: lienzo 480×270 a R = 3, 8 px/m, la cámara sube y baja
  con el balón; radar abajo a la derecha. Tu equipo ataca hacia arriba.
- **v0.79**:
  - **Palomitas**: con un tiro que cruza a más de 1 m del portero y le llega en menos de 0,75 s, el portero se tira
    (`diveStep`), con un 55 % + 40 %·nivel de probabilidad. Llega a 1,45 + 0,45·nivel m en el aire. Bloca o despeja y
    luego queda un momento en el suelo.
  - **Saque de centro** (`st.sp.kind = 'centro'`, radio 6 m): lo hace el equipo que encajó. El rival se queda fuera del
    círculo hasta que el balón se pasa o el que saca se aleja 1,6 m con él. La CPU espera 0,8 s.
  - **Tiro**: la velocidad es 11 + 9·fuerza y la subida 0,6 + 7,2·(fuerza − 0,35)/0,65. A tope se va por encima desde
    8 m y entra desde unos 22–27 m.
  - **Portero (v0.80)**: con un rival con balón dentro del área (11 m), sale a 8,6 + 1,6·nivel m/s y, a 1,5 m, se tira a
    sus pies y se queda el balón siempre.
  - **Regate**: doble Espacio en 0,3 s con el balón (`dribble`). Es un quiebro de 0,45 s hacia el lado contrario al
    rival más cercano, sin entradas ni robos.
- **Controles** (los de todos los minijuegos): moverse como al andar; A = `E` / clic izq.: con balón, mantener para
  cargar el chut (0,8 s máx.; más fuerte y, pasada la mitad, más alto) y soltar; tras chutar, izquierda / derecha dan
  efecto 0,6 s; cerca de la portería ayuda a apuntar al lado que señalas (no al portero). Sin balón, entrada en plancha.
  Clic dcho. / `Q`: con balón, pase al compañero al que miras (`bestPass`); mantenido, más fuerte y bombeado; sin balón,
  cambiar al jugador más cercano al balón. `Espacio`: correr (turbo). Controlas siempre al que lleva el balón o al más
  cercano (cambio automático cada 0,25 s si otro está 2 m más cerca). Chocar con el rival que lleva el balón te lo da a
  veces; la CPU solo roba con entradas (según su nivel).
- **Reglas sencillas**: banda (saca el otro equipo desde la línea), córner y saque de puerta; palos; gol de oro si hay
  empate al final. El reloj marca 0–90' en `time` segundos reales.
- **IA**: el del balón conduce hacia la portería, pasa si le aprietan y chuta a menos de 15 + 6·nivel m (error de
  puntería (1 − nivel)·3,2 m); el resto sigue su sitio de la formación desplazado con el balón; los 1–2 más cercanos van
  a por él. Porteros: se colocan entre balón y portería, se lanzan a donde cruza el chut y paran con 0,42 + 0,5·nivel −
  0,03·(velocidad − 14) de probabilidad; si atrapan, la sacan al compañero más libre.
- **Campos** (`12j_campos.js`): cada campo de fútbol 11, 7 o sala (`SPORTS.pitches` `f11`/`f7`/`fs`) entra en `COURTS`
  con `sport: 'fut'` y balón blanco flotando: abiertos = E en el campo; encerrados o de colegio = puerta en la calle.
  Tras el tutorial (`GANG.futbolTut`) se puede retar a cualquiera (nivel 1–5, $50·nivel). La banda: El Blanco de
  portero, Boca Papa y Sastrón detrás, Coco en el medio y tú arriba (`gangTeam`).
- **Saques (v0.75)**: el portero coge el balón con la mano dentro de su área (`inOwnBox`; fuera, como uno de campo). Una
  parada se ataja (55 %) o se despeja. Mientras el portero lo tiene en las manos y en cada banda, córner y saque de puerta
  hay un **saque** (`st.sp = {p, kind: 'gk'|'banda'|'corner', t}`): los rivales no pasan del círculo de `SP_R` = 3,5 m
  (`keepAway`, se dibuja a rayas), no hay entradas ni robos y el que saca no anda (apunta). La banda se saca con la mano
  (`kick` la convierte en un pase bombeado de 13 m/s como mucho). Una plancha contra el que saca es **falta**
  (`foul`): al portero, saque de puerta otra vez. La CPU saca a los 0,9 s; si eres tú y no sacas en 8 s, sale solo
  (`takeRestart`).
- **Teclas al salir** (v0.75): `MINI.show` / `MINI.hide` y el final de la pelea 2D vacían `KEYS`, `PRESSED` y el táctil
  (`MINI.clearWorldInput`): una tecla pulsada al empezar el partido no se quedaba «suelta» y el personaje seguía corriendo.
- **Copa Laguna** (v0.75, `TRACKS.copa`, verde `#26d07c`, se abre con `GANG.futbolTut`; `copaInit` en `12j_campos.js`):
  4 campos (no el del Obispo ni los de sala) repartidos por la ciudad, rivales de nivel 0,3 → 0,62 y la **final en el
  Estadio Francisco Peraza** (`COURTS` id `peraza`, puerta en la calle; fuera de la final no abre), nivel 0,76, $2000.
- **Misiones del Obispo** 3 y 4 (`O_FUT_SEMI`, nivel 0,06, tutorial; `O_FUT_COFRADES`, 0,28) en `obispoCampo()` = el
  campo de 11 o 7 abierto más cercano al Obispado.

## Maleantes en busca y captura (v0.70)

- `09h_maleantes.js` (`MALEANTES`): se abre con `GANG.sastronTut` (ya sabes pelear). Cada 1,5–3,5 min, fuera de las
  misiones, un peatón (hombre) a 45–120 m pasa a ser maleante con mote: punto verde lima `#c6ff00` en el minimapa
  (`MISSIONS.blips()`), 4 min para encontrarlo; si el peatón desaparece (lejos), se escapa.
- Pegarle abre la pelea 2D (`startStreetFight`) con la IA más alta que la gente normal (0,25–0,55): nivel 1 = 0,66,
  2 = 0,78, 3 = 0,9 (se cubre y encadena más), golpe ×1,25/1,5/1,8 y aguante ×0,9/0,8/0,7. Los niveles suben con los
  capturados. Recompensa 150/300/600 $, sin delito; si pierdes, −15 de salud y sigue marcado.
- Coches perseguidos (`s2DriveCar`) y el Canarión: `roundedAt()` redondea las esquinas de la ruta (punto medio entre
  R m antes y R m después, R = 3–7 m según la velocidad) y frenan por la curva más cerrada de los próximos 12–35 m.

## Orden de la historia por zonas (v0.71)

- `MISSIONS.addStory` (12f_story2.js) en este orden, tras las 7 del barrio del inicio: casco y Ayuntamiento (Defensores,
  Bancos, Gofio robado, Carterista, Carrera solidaria) → Trinidad / Vía de Ronda / norte (Rally, Baches, Romero, Guagua
  de la broma, Grafiteros en Padre Anchieta) → Noche en el aeropuerto.
- Guardado v3: `skip` = misiones ya hechas fuera de orden. Las partidas v ≤ 2 se convierten con `STORY_V2` (el orden
  antiguo): se sigue por la primera no hecha y las hechas se saltan (`placeStarts`); el diario las marca como hechas.

## Flechas y rutas de misión (v0.75)

- **Flecha sobre el coche** (`11c_guide.js`): apunta a tu marca (rosa); si no, en una persecución al **perseguido** (rojo
  `#ff3b30`, el más cercano: `s2Blips`), y si no al objetivo amarillo. En las carreras (`MISSIONS.isRace()`) no se
  persigue al rival: apunta al siguiente control.
- **Ruta adelantada en las carreras** (`MISSIONS.kit.ahead(cps, i, pts)`): al ir hacia un control ya se ve en el minimapa y
  en el mapa grande (azul a rayas) el recorrido de los **dos siguientes**, sacado del recorrido de la propia carrera
  (`pts`) o, si no lo hay, de la red de calles (coche) o a pie. Lo usan la carrera del Canarión, el rally, los baches y la
  carrera solidaria.
- **Diario** (v0.75): cada frase se guarda con su hora; lo dicho justo al acabar una misión (30 s) va a esa misión y lo
  de fuera de misión a «Charlas sueltas». En cada misión salen de la más reciente a la primera, y arriba de la lista está
  «Todas las conversaciones». Volver a jugar una misión deja solo su última partida.

## Rifle de agua y misiones de la 0.76

- `09i_agua.js`: `RIFLE` (`has`, `out`, `water` 0–100, `targets`), `FIRES` y `makeFire(x, z, size, onOut)` (montón de
  papeles con tres llamas; `hp` 1 → 0 con el agua), `AGUA` (gotas en un `InstancedMesh` de 110, 25/s a ~12 m/s con 10°
  hacia arriba: ~10 m en recto; 14 charcos que duran 4,5 s y también apagan; gasta 7,5 de agua por segundo). Apunta con
  clic derecho como la pistola y dispara con el izquierdo mantenido; Tab = `AGUA.cycle()` (puños → pistola → rifle), 1 / 2
  / 3. Se llena con E en cualquier fuente (`PK2.fountains`, también las del casco). Jugueterías: los comercios de
  `DATA.SH` con «Juguet» (gota azul; abren con `GANG.jugueterias`): rifle $350, bolitas $20.
- Mojar a un peatón (fuera de misión): `p.wetChase` 14 s → `wetChasePed` lo hace correr hacia ti (4,9 m/s) y al
  pillarte empieza la pelea 2D (`startStreetFight`). En misión solo se aparta.
- Maleantes: `GANG.maleIntro` (Sastrón llama al tener `sastronTut`); en los mapas son triángulos rojos (`#ff1744`,
  forma `tri` del cuarto valor de `MISSIONS.blips()`).
- `12k_agua.js`: «El rifle de agua» (historia, tras el aeropuerto; da `GANG.rifleTut`), pista `secreta` (salmón
  `#ff8a65`, abre con `rifleTut`; NPC `NPC.secreta` en la Avenida de los Menceyes, `secretaInit`), cuatro del Obispo
  (la 5 pide el rifle: campo `requires()` de una misión) y pista `carreras` (cian `#00e5ff`, abre tras el rally).
  Ayudas: `k3Fires` (fuegos marcados en rojo en el mapa), `k3SoakTarget` (mojar a alguien N veces), `k3RaceStart` /
  `k3RaceUpdate` (carrera con rivales en `s2DriveCar`, controles y ruta adelantada).

## Xbox y móvil

Con mando Xbox, el stick izquierdo mueve o gira y el derecho mira. A salta o aplica el freno de mano, X interactúa,
Y entra o sale del coche y el botón Menú abre la pausa. A pie, LT apunta, RT dispara con el arma apuntada y RB golpea.
Al volante, RT acelera, LT frena o da marcha atrás, LB toca el claxon, RB cambia de emisora y la cruceta izquierda y
derecha seleccionan canciones. La cruceta abajo endereza el coche, y arriba abre el diario. Vista abre el GPS.
El menú Controles enumera las asignaciones y la ayuda de cada minijuego se adapta al dispositivo conectado.

En móvil, Usar abre puertas, tiendas y recreativas. Entrar y Salir quedan para el vehículo. Los botones de la radio
cambian de emisora o canción. Tocar el indicador de arma cambia la que está equipada. Dentro del vehículo el indicador se oculta y se muestra la radio. El mando de minijuegos muestra
acciones A, B y C, pausa y, donde está disponible, Atrás.

## Leyenda del mapa

El mapa general agrupa la leyenda en rutas y avisos, lugares y líneas de misión abiertas. La clave de lugares
incluye el oso de las jugueterías, las entradas que se ven al hacer zoom, la comida, Bencomo, los bares con GUFO,
la inmobiliaria y las viviendas. Los iconos desbloqueables solo se dibujan en el mapa cuando están disponibles.
En móvil, toca Leyenda para desplegarla.
