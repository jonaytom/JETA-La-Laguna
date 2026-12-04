# 4. Personajes, vehículos, tráfico y colisiones

> Nota: texturas, modelos y materiales descritos aquí son **provisionales** (ver `10_assets.md`); lo que es
> definitivo es la lógica de construcción (geometría a partir del mapa, colocación, colisiones).

Los garajes subterráneos usan el mismo catálogo y acceso que los aparcamientos de superficie, con comprobación de altura. La malla intermedia de los coches aparcados combina la carrocería lejana con sus llantas detalladas. Los peatones evitan las vías rápidas y prefieren los pasos pintados cuando conectan las aceras.

## Humanos (`06a_humans.js`)

- Modelos: **Quaternius Universal Base Characters** (cuerpo masculino y femenino con esqueleto tipo Unreal:
  `root, pelvis, spine_01..03, neck_01, Head, clavicle/upperarm/lowerarm/hand_l|r`, dedos…) y animaciones del
  **Universal Animation Library** (andar, correr, saltar, sentado, puñetazo, golpeado, muerte…). Se convierten
  con `tools/chars2json.py` a `data/chars.json` (geometría cuantizada + clips).
- `makeHuman(opciones)` crea un personaje con `SkinnedMesh` y un `AnimationMixer`. Opciones habituales:
  `female, skin, shirt, pants, shoes, sole, hair, hairStyle ('Hair_SimpleParted', 'Hair_Buzzed', 'Hair_Long',
  'Hair_Buns', 'Hair_BuzzedFemale', null), beard, cap, beanie, glasses ('sun' | 'round'), jacket, chain, watch,
  bag, cane, belt, sleeve, longPants, fat, thin, scale, hd`.
- **Complexión**. Siete tallas por sexo, preparadas en Blender: XS (`superSlim`, 2 %), delgada (`extraSlim`, 11 %),
  estándar (`normal`, 63 %), atlética (`athletic`, 6 %), voluminosa (`fat`, 12 %), XL (`extraFat`, 4 %) y
  XXL (`superFat`, 2 %). `random: true` hace el sorteo. Los personajes de historia, de banda y de misión
  pasan por el mismo constructor y mantienen las opciones que especifica su papel. `build.size` fija la talla.
  Las opciones antiguas `build`, `fat` y `thin` se traducen a una de las tallas.
- La malla tiene la silueta definitiva antes de animarse. Cada personaje usa el mismo esqueleto y sus
  animaciones originales con una escala uniforme para la estatura. El Chopa mide 1,83 m y mantiene su pelo,
  tono de piel asignado, chaqueta verde, camiseta clara y accesorios. Lleva vaqueros y deportivas con suela negra.
  La chaqueta especial se sigue dibujando por regiones de la malla.
- **Piel**. Seis tonos con pesos 8, 34, 26, 14, 11 y 7 % de más claro a más oscuro. Los dos tonos cálidos
  de mayor peso suman el 60 %. `skin` fija el tono de los personajes con apariencia definida.
- **Vestuario**. El creador y las tiendas comparten el catálogo por cuerpo de `08c_creador.js`. Incluye
  camisetas, camisas sin mangas, bikini, cadenas, vaqueros, pantalón corto, falda, leggings, kilt y calzado.
  La prenda y el color se eligen por separado. Las deportivas son comunes, el zapato de diario es masculino
  y el tacón femenino. Los peatones eligen prendas mediante el constructor de `06a_humans.js`.
  Las prendas tienen pesos de hueso y máscaras que ocultan las caras cubiertas del cuerpo.
- `H.look` guarda la apariencia resuelta: el motor de pelea 2D la usa para dibujar el sprite pixel-art del mismo
  personaje.
- `animHuman(H, dt, velocidad, estado)` elige el clip (parado / andar / correr / aire / caído / sentado).

## Jugador (`08_player.js`)

- Entrada unificada: teclado (`KEYS`, `PRESSED`), ratón (bloqueo de puntero), mando (`INPUT.gp`) y táctil
  (`INPUT.touch`, joystick y botones del HUD).
- **Móvil** (`body.touchmode`, v0.54): tamaños en función del alto de pantalla (`--b`, `--mm`). Minimapa arriba a la
  izquierda (tocarlo abre el mapa) con MAPA debajo y el joystick abajo; reloj, dinero y estrellas arriba a la derecha y
  los botones al alcance del pulgar abajo a la derecha. Los botones cambian según se va a pie o en coche
  (ENTRAR/SALIR, SALTO/FRENO MANO, CORRER/CLAXON).
- Andar 2,4 m/s aprox., correr con `Shift`, salto con velocidad inicial 5,3 m/s y gravedad 16 m/s².
- Suelo: interior (planta del interior), bajo tierra (`lowAt`), tablero de puente (`deckAt`) o terreno.
  Bajo tierra no se puede atravesar la pared hacia la superficie y se respetan los obstáculos de parking.
- **Pasos**: suenan en el apoyo real de cada pie de la animación (`footContacts`), con el sonido del suelo que pisa
  (asfalto, adoquín del casco, baldosa, césped/tierra) y eco en túneles e interiores. Ver `06_audio.md`.
- `E` usa puertas y tiendas (prefiere la comida si está más cerca que la salida), `F` entra/sale de coches,
  `H` claxon, `R` endereza el coche.

## Vehículos (`06b_vmodels.js`, `07_vehicles.js`)

- **Postura en moto**. Cada moto lleva un conductor. Los NPC XXL quedan fuera del sorteo de conductores.
  `seatHuman` pone el casco y la pose de conducción. `rideMoto` rota las articulaciones para ajustar el cuerpo
  al asiento, poner las manos en el manillar y apoyar los pies. Al superar 100 km/h adelanta el tronco,
  recoge la cabeza y retrasa la cadera. La falda se acomoda sobre los muslos en la pose sentada.
  Los tacones se cambian por deportivas al subir y se recuperan al bajar.

- Catálogo de modelos **parodia** (nombre, categoría, base Kenney, dimensiones reales) construido sobre el
  **Kenney Car Kit** (`tools/kenney2json.py` → `data/kenney_cars.json`). La geometría se escala a las medidas
  reales y se separa en carrocería pintable, cristal, resto y ruedas.
- Luces traseras, matrícula, franjas y rótulos (Policía Local, taxi, empresas) se colocan **sobre la carrocería**
  muestreando la geometría (`halfW`), no sobre un rectángulo teórico.
- `Car`: agarre, derrape, aceleración limitada por potencia y resistencia. Punta nominal y aceleración de salida
  se toman del modelo, la categoría o el tipo de chasis, en ese orden. El Linguini Reventon tiene 270 km/h nominales,
  el MP YOU 187, el Seta 128 132 y el Antonias Basurón 82. La pendiente y la resistencia afectan a la velocidad real.
- Pasos fijos de 1/90 s. El giro máximo es de `0,56 / (1 + v/13)` rad y se alcanza con un suavizado de `dt·5,5`.
- Los 21 tonos civiles se aplican a la carrocería en ambas mallas, en movimiento y aparcados. El blanco pesa un 4,5 % y
  los vehículos de servicio usan su librea fija. El MP YOU usa la malla aprobada de 13.887 triángulos y una de 1.721 de lejos.
  El Clever OneTwo conserva su célula plateada y 14.845 triángulos de cerca, con 2.222 en la malla lejana.
- **Inclinación**: altura del suelo en 4 puntos (delante, detrás, izquierda, derecha) → cabeceo y alabeo; así las 4
  ruedas apoyan en calles con mucha pendiente lateral (`tests/prueba_peralte.py`).
- **Freno de mano** (v0.54, Espacio / botón FRENO MANO): bloquea las ruedas traseras: frena (~0,5 g, y sujeta el coche
  parado), el eje trasero pierde agarre lateral, el coche gira más cerrado y conserva parte de la inercia en la dirección
  anterior, así que derrapa; al soltar recupera el agarre poco a poco. Las ruedas traseras dejan de girar.
  Prueba: `tests/prueba_freno_mano.py` (a 60 km/h: un toque de 0,5 s da ~28° de derrape y se recupera).
- Altura: terreno, tablero de puente (con contención lateral), o suelo bajo tierra (`lowAt`) sin atravesar techos.
  Escalón máximo al subir a un tablero: ~0,35 m más lo que sube el propio tablero en el trozo que mira el coche
  (`deckAt(..., slack)`); así no se sube a una rampa vecina más alta que solo se solapa por el borde (v0.50).
- Coches aparcados: instanciados a baja resolución y convertidos en `Car` real al interactuar.
- **Modelos revisados (v1.4.38)**. Doce carrocerías y sus llantas usan mallas de Blender para cerca y lejos. El techo negro del C33 es un acabado fijo y la chapa conserva el color que le asigna el juego.
- **Memoria (v0.52, auditoría P0.a)**: las piezas de los vehículos se crean una vez y se comparten (`shGeo`, `shBox`,
  `shMat`, `sharedText`, geometría por modelo en `VGEO`; marcadas con `userData.shared`). Un coche que deja la escena
  vuelve a `CARPOOL` (hasta 6 por modelo); si está destrozado o el grupo está lleno, `disposeCarMesh` libera su pintura
  y lo no compartido, y su motorista vuelve a `HPOOL.ped`. `__dbg.POOLS` expone los grupos para el auditor.

## Tráfico

- `GRAPH` (desde `DATA.G`): nodos y aristas con velocidad por tipo de vía; `route(a, b)` es un A* (las autovías
  cuentan como más cortas).
- Los coches IA siguen aristas con un desplazamiento de carril (`laneOff`), frenan en curvas, en STOP / ceda el
  paso y detrás de otros coches.
- Los modelos activos conservan su orden de frecuencia con un margen más estrecho. Los pesos cero siguen reservados
  para las mallas lejanas y las apariciones especiales. Los camiones y furgones pesados salen más en vías principales.
- Tranvía: recorre `DATA.T` con paradas (`05l_tramstops.js`).

## Peatones (`09_peds.js`)

- Red peatonal `PEDWAYS` (calles + aceras + caminos). Cada peatón sigue una vía con desplazamiento lateral (acera)
  y en los cruces elige otra.
- **Anti-atasco**: si avanza mucho menos de lo que intenta durante 0,45 s, se acerca al centro de la vía, luego da
  la vuelta, y tras varios intentos desaparece (si no lo estás mirando).
- Reaccionan: huyen de coches rápidos y de la policía, se quejan si los empujas, algunos se defienden.

## Policía (`09_peds.js` `WANTED`, `07_vehicles.js`, `09e_cops.js`)

- `WANTED.level` de 0 a 5 estrellas. Patrullas que te persiguen (más y más rápidas con disparos/«armado»).
  Te pierden si no te ven durante un tiempo que crece con las estrellas.
- **A pie**: si el coche patrulla está parado cerca o no puede llegar, bajan 1–2 agentes que corren hacia ti
  (siguen el grafo peatonal `WALKG` si no te ven, esquivan paredes), te dan porrazos y te detienen.
- Con **4+ estrellas disparan**: cada 2,2–3,4 s, probabilidad de acierto según distancia y si corres;
  38–48 puntos por impacto (2–3 tiros te matan).

## Colisiones (`03_collide.js`)

- `COL.addSeg(x1, z1, x2, z2, y0, y1)` y `COL.addCirc(x, z, r, y0, y1)` en una rejilla de 16 m.
- **Rango de altura**: antes de consultar se fija `COL.qy` (altura de quien choca). Un coche en un puente no choca
  con árboles, farolas, pilas ni medianas que hay debajo. Los círculos sin rango usan por defecto
  [suelo − 1, suelo + 3,4] (troncos, postes).
- `COL.resolve(x, z, r)` empuja un círculo fuera de los obstáculos; `COL.raycast` para líneas de visión.

Los faros delanteros de los coches propios se encienden al oscurecer cuando el vehículo está ocupado. El material de
la carrocería ilumina las caras de las ópticas originales. El haz del vehículo del jugador ilumina la calzada por separado.
