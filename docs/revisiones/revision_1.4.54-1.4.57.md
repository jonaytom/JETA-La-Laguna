# Revisión de las versiones 1.4.54 a 1.4.57 (Claude, 29-nov-2026)

Hechas con Codex mientras Claude estaba sin cuota: coches revisados (1.4.54–55), motos de Blender (1.4.56), complexiones
y ropa de Blender (1.4.57). Aquí lo que está bien, lo que conviene cambiar y por qué.

## 1. GitHub: no es el login, es el tamaño

- El remoto está en la **1.4.52**. Hay 3 commits sin subir (1.4.53, 1.4.54, 1.4.56) y la 1.4.57 ni siquiera tiene commit.
- Leer del remoto funciona (`git ls-remote`), así que la autenticación vale. Lo que falla es la subida: **HTTP 408**
  (GitHub corta por tiempo).
- Causa: cada versión sube el juego compilado (`dist/`): `JETA La Laguna.html` de 23–35 MB, `mapa.js` de 17 MB,
  `motos.js`/`motos.json`/`coches.json` de 9 MB cada uno. Lo pendiente pasa de 150 MB.
- Propuesta: dejar de versionar `dist/` (es lo que sale del build; se rehace con `python build.py`) y los `.log`; los
  `data/*.json` grandes, con Git LFS o fuera del repo. Los 3 commits sin subir se rehacen sin `dist/` (son solo locales,
  no se pierde nada). **Necesita el visto bueno de Jonay** antes de tocar el historial.

## 2. Auditorías y pruebas que se saltaron

- **1.4.54 y 1.4.57: sin auditoría.**
- 1.4.55 y 1.4.56 se auditaron, pero con **solo 7 pruebas** (lo normal eran 20–30).
- La 1.4.56 dio APTO CON AVISOS con avisos serios que no se apuntaron: pintar un fotograma 11,9 → 16,3 ms (+37 %),
  p95 15,7 ms, **21 avisos nuevos de memoria creada en cada fotograma** en `06a_humans.js`, y el juego 8 MB más pesado.
- La 1.4.57 añade `src/06aa_ropa.js`, `data/vestuario.json` (2,4 MB) y `tests/prueba_vestuario.py` sin commit ni auditoría.

## 3. Código: lo que un programador cambiaría

### Lo importante (rendimiento)

1. **La pose de los motoristas se recalcula casi en cada fotograma, para todas las motos y a cualquier distancia**
   (`animHuman` → `rideMoto`, `06a_humans.js`). Se recalcula si el manillar gira más de 0,002 rad, y en el tráfico gira
   siempre. `rideMoto` hace IK de brazos y piernas, un bucle de inclinación del torso y unas **60 `new THREE.Vector3/
   Quaternion`** por llamada (`aimMotoBone`, `bendMotoLimb`, `orient`, `setMotoBoneWorldRotation`…). Es el +37 % de
   pintado y los avisos del auditor.
   - Arreglo: solo a menos de ~40 m de la cámara (más lejos, la pose fija ya calculada); como mucho a 20–30 veces por
     segundo; umbral de manillar mayor (0,02 rad); y vectores y cuaterniones de trabajo reutilizados (un objeto `TMP` del
     módulo en vez de `new` en cada llamada).
2. **`rideMoto` recorre el esqueleto con `getWorldPosition`/`updateWorldMatrix(true, true)` varias veces por llamada**:
   cada una recalcula matrices de toda la cadena. Con los vectores reutilizados y una sola actualización al principio
   (y otra tras mover la pelvis) basta.

### Reutilización y orden

3. **Materiales de casco y de moto nuevos por cada moto** (`putOnMotoHelmet`, `makeMotoMesh`: `carPaintMat({ color })`
   cada vez). Los coches ya tienen una reserva de pintura que reutiliza materiales por color; las motos y cascos deberían
   usar la misma (`carPaintMat` con caché por color) en vez de crear y destruir.
4. **`motoParts`: si una pieza pintada (`paint`) fuera también luz de freno (`light === 2`), `material.clone()` falla**
   (material es `null`). Hoy no pasa con los modelos actuales, pero es una trampa para el próximo modelo de Codex: comprobar
   `material` antes de clonar.
5. **`humanClothing` (06aa_ropa.js) mezcla tres cosas**: descomprimir el vestuario la primera vez, preparar las tallas
   del cuerpo y montar la ropa de una persona. Mejor separar «cargar vestuario» (una vez, al arrancar, como los coches)
   de «vestir a esta persona», y no descomprimir 2,4 MB en mitad de la partida la primera vez que sale un peatón.
6. **`M(color, …, { side: DoubleSide })` en cada prenda**: la clave de la caché hace `JSON.stringify(extra)` en cada
   llamada (al vestir a cada persona). Pasar una constante `DOUBLE = { side: THREE.DoubleSide }` y una clave fija.
7. **La ropa se dibuja con `frustumCulled = false`** (como el cuerpo): las prendas de la gente que queda detrás de la
   cámara también se mandan a dibujar. Con 3–4 prendas por persona y cada una con 3–4 materiales, son muchas llamadas de
   dibujo. Conviene una esfera de recorte propia por persona (como hace el cuerpo en `actorCull`) o juntar las prendas en
   la malla del cuerpo en los niveles de detalle lejanos.
8. **`fitMotoSkirt` (130 líneas) recalcula la falda con piel sobre los muslos cada vez que cambia la inclinación**, con
   arrays nuevos (`new Float32Array(...)`) en cada recálculo. Vale como está (se limita a cambios de 0,16), pero los
   arrays de trabajo deberían guardarse en `H.moto`.

### Datos y build

9. **`build.py` mete las motos en `datos/motos.js` aparte (bien), pero `D['ROPA']` (2,4 MB) va dentro del mapa** y el
   HTML de un solo archivo lleva todo junto (35 MB). La ropa, como las motos: archivo aparte.
10. Archivos que no deberían estar en git: `debug.log`, `tests/debug.log`, `tests/_lista_actual.txt`.

## 4. Lo que está bien

- Los modelos de Blender se cargan comprimidos (enteros de 16 bits + deflate) y con geometría compartida (`userData.shared`).
- Las motos y su ropa usan la reserva de personas (`takeHuman`) en vez de crear personajes nuevos.
- Los identificadores viejos de motos siguen cargando en las partidas guardadas (alias en `VMODELS`).
- Las matrículas se colocan en los soportes que trae el modelo.

## 5. Reparto propuesto con Codex

- **Codex**: modelos y animaciones en Blender, exportados con sus herramientas (`tools/blender/exportar_*.py`) y
  documentados en `docs/10_assets.md` (qué es, tamaño, anclajes, cómo se exporta). No toca `src/` salvo lo mínimo para
  probar un modelo.
- **Claude**: integración en el juego, rendimiento, pruebas, auditoría y publicación (y la rutina de siempre: pruebas
  de los archivos tocados, auditoría antes de publicar, PENDIENTES y CHANGELOG al día).
