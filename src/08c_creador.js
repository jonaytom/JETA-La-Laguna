// ============ Creador de personaje (v1.4.69) ============
// Jonay (3-nov y 1-dic: «con los cuerpos que tenemos, más los pelos, barba, femenino o masculino… al empezar una partida
// nueva un selector para elegir… incluso poner nombre… el Chopa es por defecto si no cambias nada… y al cargar partida
// sea ese personaje»): NUEVA PARTIDA opens this screen. What can be chosen is what the game already has: the body of a man
// or a woman, the seven Blender sizes, the six skin tones of the people, the hairstyles, the beard, the hair colours, the
// height (between the real limits of the people, 1,46–1,98 m) and the colours of the T-shirt, the jeans and the trainers;
// and the name and nickname. The character is kept in the saved game (12e_save.js) and every text that names him goes
// through charText (the dialogues, the subtitles, the objectives, the notices and the 2D games).
const CHAR_DEFAULT = {
  nombre: 'Ayoze',
  apodo: 'El Chopa',
  female: false,
  size: 'normal',
  skin: 0xd9a47c,
  hair: 0x1a1410,
  hairStyle: 'Hair_SimpleParted',
  beard: false,
  height: 1.83,
  shirt: 0x1f4d2b,
  pants: 0x2b3a55,
  shoes: 0xf2f2f2,
  top: 'Camisa', // v1.4.81: the garments (models of the wardrobe, 06aa_ropa.js), not only their colours
  bottom: 'Vaqueros',
  feet: 'Running',
  capStyle: null, // v1.4.88: Codex's cap (null: none; frontal, lado, reves) and its colour
  cap: 0x1a1a1a
};
// v1.4.81 (Jonay, 2-dic: «que se pueda cambiar también la ropa entre camisetas y faldas según si es chica o chico, y los
// zapatos o tacones… en las tiendas lo mismo: se podrá elegir modelos de ropa que iremos creando, no solo colores»): the
// garments of the wardrobe, each with who wears it (f: only her, m: only him, '': both) and the one that takes its place
// when the body changes. New garments made by Codex go in this list
const CHAR_GARMENTS = {
  top: [
    ['Camisa', 'Camiseta', '', null, 64],
    ['Tirantes', 'De tirantes', 'f', 'Baloncesto', 23],
    ['Baloncesto', 'Sin mangas', 'm', 'Tirantes', 22],
    ['Bikini', 'Bikini', 'f', 'Cadenas', 4],
    ['Cadenas', 'Cadenas de oro', 'm', 'Bikini', 4],
    ['TopPalabraHonor', 'Top palabra de honor', 'f', 'CamisaMangaLarga', 9],
    ['CamisaMangaLarga', 'Camisa de manga larga', 'm', 'TopPalabraHonor', 10]
  ],
  bottom: [
    ['Vaqueros', 'Pantalón largo', '', null, 62],
    ['Falda', 'Falda', 'f', 'Corto', 16],
    ['Corto', 'Pantalón corto', 'm', 'Falda', 24],
    ['Leggings', 'Leggings', 'f', 'Kilt', 13],
    ['Kilt', 'Kilt escocés', 'm', 'Leggings', 3],
    ['MinipantalonVaquero', 'Minipantalón vaquero', 'f', 'Corto', 9],
    ['PantalonPescador', 'Pantalón pescador', 'm', 'Vaqueros', 11]
  ],
  feet: [
    ['Running', 'Zapatillas', ''],
    ['Tacón', 'Tacones', 'f', 'Diario'],
    ['Diario', 'Zapatos', 'm', 'Tacón']
  ]
};
/** the garment of slot k that this body can wear (the other body's one, swapped for its equivalent) */
function charGarment(c, k) {
  const v = c[k] || CHAR_DEFAULT[k],
    g = CHAR_GARMENTS[k].find((q) => q[0] === v);
  if (!g || !g[2] || g[2] === (c.female ? 'f' : 'm')) return v;
  return g[3] || CHAR_DEFAULT[k];
}
const CHAR_GARMENT_WEIGHTS = Object.fromEntries(
  ['top', 'bottom'].map((slot) => [
    slot,
    Object.fromEntries(['f', 'm'].map((sex) => [sex, CHAR_GARMENTS[slot].filter((g) => !g[2] || g[2] === sex).map((g) => [g[0], g[4]])]))
  ])
);
function randomCharGarment(slot, female) {
  return pickW(CHAR_GARMENT_WEIGHTS[slot][female ? 'f' : 'm']);
}
let PLAYER_CHAR = { ...CHAR_DEFAULT };
const CHAR_FEMALE_NAME = 'Nayra'; // (provisional: Jonay chooses)
const CHAR_SIZES = [
  ['superSlim', 'Muy delgado'],
  ['extraSlim', 'Delgado'],
  ['normal', 'Normal'],
  ['athletic', 'Atlético'],
  ['fat', 'Grueso'],
  ['extraFat', 'Muy grueso'],
  ['superFat', 'Enorme']
];
// v1.4.88 (Jonay, 2-dic: «estará disponible también en el diseñador de personaje y tiendas»): Codex's cap and how it is worn
const CHAR_CAPS = [
  [null, 'Sin gorra'],
  ['frontal', 'De frente'],
  ['lado', 'De lado'],
  ['reves', 'Del revés']
];
const CHAR_HAIRS = [
  ['Hair_SimpleParted', 'Corto'],
  ['Hair_Buzzed', 'Rapado'],
  ['Hair_Long', 'Largo'],
  ['Hair_Buns', 'Moño'],
  ['Hair_BuzzedFemale', 'Corto de chica'],
  [null, 'Calvo']
];
/** the options of makeHuman for a character */
function charHumanOpts(c) {
  return {
    skin: c.skin,
    shirt: c.shirt,
    pants: c.pants,
    hair: c.hair,
    shoes: c.shoes,
    // (v1.4.89, Codex: «dejar el fondo negro… reservar el tinte para el empeine»: no red sole)
    height: c.height,
    female: c.female,
    shoeStyle: charGarment(c, 'feet'),
    beard: !c.female && c.beard,
    sleeve: charGarment(c, 'top') === 'Camisa',
    longPants: charGarment(c, 'bottom') === 'Vaqueros',
    topName: charGarment(c, 'top'), // (v1.4.88: by name, for Codex's new ones)
    bottomName: charGarment(c, 'bottom'),
    hairStyle: c.hairStyle,
    cap: c.capStyle ? (c.cap ?? 0x1a1a1a) : undefined, // (v1.4.88)
    capStyle: c.capStyle || undefined,
    hd: true,
    watch: 0xc9c9c9,
    build: { size: c.size }
  };
}
/** the nickname split in its article and the rest: «El Chopa» → ['El', 'Chopa'] */
function charNick(c = PLAYER_CHAR) {
  const m = /^(El|La|Los|Las)\s+(.+)$/i.exec((c.apodo || '').trim());
  return m ? [m[1], m[2]] : ['', (c.apodo || '').trim() || 'Chopa'];
}
// v1.4.81 (Jonay, 2-dic: «hay que ver el género en los diálogos si elegiste mujer»): what is said TO the player (or by the
// player about themself) in the masculine, and its feminine. A closed list, looked through text by text: «el jefe» of the
// gofio gang, «el hermano Tomás» or what the player says to someone else stay as they are
const CHAR_FEM = [
  [/\bmi niño\b/g, 'mi niña'],
  [/\bMi niño\b/g, 'Mi niña'],
  [/\bchacho\b/g, 'chacha'],
  [/\bchaval\b/g, 'chavala'],
  [/\bpibe\b/g, 'piba'],
  [/\bchicharrero\b/g, 'chicharrera'],
  [/Tú eres el jefe/g, 'Tú eres la jefa'],
  [/cabeza de jefe/g, 'cabeza de jefa'],
  [/y el jefe: /g, 'y la jefa: '],
  [/jefe\.\.\. psss\.\.\. ¡jefe!/g, 'jefa... psss... ¡jefa!'],
  [/Venga, jefe\b/g, 'Venga, jefa'],
  [/A ver, jefe\b/g, 'A ver, jefa'],
  [/jefe contento/g, 'jefa contenta'],
  [/un jefe tiene que comer/g, 'una jefa tiene que comer'],
  [/el jefe de los Defensores/g, 'la jefa de los Defensores'],
  [/te veo flojo/g, 'te veo floja'],
  [/eres listo/g, 'eres lista'],
  [/por listo\b/g, 'por lista'],
  [/de listo\b/g, 'de lista'],
  [/como nuevo\b/g, 'como nueva'],
  [/el más guapo de/g, 'la más guapa de'],
  [/\bel de la nariz\b/g, 'la de la nariz'],
  [/\bel de la banda\b/g, 'la de la banda'],
  [/¿El amigo de El Blanco\?/g, '¿La amiga de El Blanco?'],
  [/tú solo contra/g, 'tú sola contra'],
  [/recién salido/g, 'recién salida'],
  [/qué valiente el chicharrero este/g, 'qué valiente la chicharrera esta'],
  [/Has dormido como un mencey/g, 'Has dormido como una princesa guanche']
];
/** a text written for the Chopa, said for the character chosen (the name, the nickname with and without its article; and in
 *  the feminine for her, CHAR_FEM) */
function charText(s) {
  if (typeof s !== 'string' || !s) return s;
  const c = PLAYER_CHAR;
  if (c.female) for (const [re, to] of CHAR_FEM) s = s.replace(re, to);
  if (c.nombre === CHAR_DEFAULT.nombre && c.apodo === CHAR_DEFAULT.apodo) return s;
  const [art, bare] = charNick(c),
    full = (art ? art + ' ' : '') + bare;
  return s
    .replace(/\bEL CHOPA\b/g, full.toUpperCase())
    .replace(/\bEl Chopa\b/g, full)
    .replace(/\bel Chopa\b/g, (art ? art.toLowerCase() + ' ' : '') + bare)
    .replace(/\bCHOPA\b/g, bare.toUpperCase())
    .replace(/\bChopa\b/g, bare)
    .replace(/\bAYOZE\b/g, (c.nombre || 'Ayoze').toUpperCase())
    .replace(/\bAyoze\b/g, c.nombre || 'Ayoze');
}
/** the player's body made again for the character c, in the same place, pose and vehicle */
function rebuildPlayer(c) {
  PLAYER_CHAR = { ...CHAR_DEFAULT, ...(c || {}) };
  if (!playerHuman) return;
  const old = playerHuman,
    parent = old.root.parent || scene,
    vis = old.root.visible,
    pos = old.root.position.clone(),
    rot = old.root.rotation.y;
  parent.remove(old.root);
  ACTORS.delete(old.root);
  playerHuman = makeHuman(charHumanOpts(PLAYER_CHAR));
  parent.add(playerHuman.root);
  playerHuman.root.position.copy(pos);
  playerHuman.root.rotation.y = rot;
  playerHuman.root.visible = vis;
  if (PLAYER.car && PLAYER.car.type === 'moto') seatHuman(playerHuman, PLAYER.car.model, PLAYER.car._m.steering);
}
const CREATOR = (() => {
  // (v1.4.78: shopMode, a barber, a clothes shop or a gym, 12o_aspecto.js: {title, fields, price, done}; before, the
  // character as it came in)
  let el = null,
    draft = null,
    tm = 0,
    onDone = null,
    shopMode = null,
    before = null;
  // (the field each row changes, row._f: in a shop only its rows are shown)
  const tagged = (row, f) => Object.assign(row, { _f: f });
  const hex = (n) => '#' + (n >>> 0).toString(16).padStart(6, '0');
  const refresh = () => {
    clearTimeout(tm);
    tm = setTimeout(() => rebuildPlayer(draft), 120);
  };
  function seg(label, opts, get, set) {
    const row = document.createElement('div');
    row.className = 'opt';
    const l = document.createElement('label');
    l.textContent = label;
    const box = document.createElement('div');
    box.className = 'seg';
    for (const [v, txt] of opts) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = txt;
      b.addEventListener('click', () => {
        set(v);
        paint();
        refresh();
      });
      b._v = v;
      box.appendChild(b);
    }
    row.append(l, box);
    row._paint = () => box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b._v === get()));
    return row;
  }
  function swatches(label, cols, key) {
    return seg(
      label,
      cols.map((c) => [c, '']),
      () => draft[key],
      (v) => (draft[key] = v)
    );
  }
  let rows = [];
  /** v1.4.81: a row to choose the garment of slot k (its buttons for the other body hidden in paint) */
  function garment(label, k) {
    const r = seg(
      label,
      CHAR_GARMENTS[k].map((q) => [q[0], q[1]]),
      () => charGarment(draft, k),
      (v) => (draft[k] = v)
    );
    r._g = k;
    return r;
  }
  function paint() {
    for (const r of rows) r._paint && r._paint();
    el.querySelectorAll('.seg button').forEach((b) => {
      if (typeof b._v === 'number' && b.textContent === '') b.style.background = hex(b._v);
    });
    const beard = rows.find((r) => r._beard);
    if (beard) beard.style.display = draft.female || (shopMode && !shopMode.fields.includes('beard')) ? 'none' : '';
    // v1.4.81: the garments of the other body are hidden (and the one worn swapped, charGarment)
    for (const r of rows)
      if (r._g)
        r.querySelectorAll('button').forEach((b) => {
          const g = CHAR_GARMENTS[r._g].find((q) => q[0] === b._v);
          b.style.display = g && g[2] && g[2] !== (draft.female ? 'f' : 'm') ? 'none' : '';
        });
    el.querySelector('#chH').value = Math.round(draft.height * 100);
    el.querySelector('#chHv').textContent = (draft.height * 100).toFixed(0) + ' cm';
    el.querySelector('#chNombre').value = draft.nombre;
    el.querySelector('#chApodo').value = draft.apodo;
  }
  function build() {
    el = $('creator');
    el.innerHTML = '<h2>TU PERSONAJE</h2><div class="chRows"></div>';
    const box = el.querySelector('.chRows');
    rows = [
      seg(
        'Cuerpo',
        [
          [false, 'Hombre'],
          [true, 'Mujer']
        ],
        () => draft.female,
        (v) => {
          // the default name and hair follow the body, unless they were changed
          if (draft.apodo === (draft.female ? 'La Chopa' : 'El Chopa')) draft.apodo = v ? 'La Chopa' : 'El Chopa';
          // (the default first name too: Nayra for her, provisional until Jonay chooses)
          if (draft.nombre === (draft.female ? CHAR_FEMALE_NAME : CHAR_DEFAULT.nombre)) draft.nombre = v ? CHAR_FEMALE_NAME : CHAR_DEFAULT.nombre;
          if (v && draft.hairStyle === 'Hair_SimpleParted') draft.hairStyle = 'Hair_Long';
          if (!v && draft.hairStyle === 'Hair_Long' && draft.height < 1.7) draft.hairStyle = 'Hair_SimpleParted';
          if (v && draft.height > 1.75) draft.height = 1.66;
          if (!v && draft.height < 1.7) draft.height = 1.8;
          draft.female = v;
          for (const k of ['top', 'bottom', 'feet']) draft[k] = charGarment(draft, k);
        }
      ),
      seg(
        'Complexión',
        CHAR_SIZES,
        () => draft.size,
        (v) => (draft.size = v)
      ),
      swatches('Piel', HUMAN_SKIN_WEIGHTS.map(([c]) => c).concat([0xd9a47c]), 'skin'),
      seg(
        'Pelo',
        CHAR_HAIRS,
        () => draft.hairStyle,
        (v) => (draft.hairStyle = v)
      ),
      swatches('Color de pelo', HCOL.hair, 'hair'),
      Object.assign(
        seg(
          'Barba',
          [
            [false, 'No'],
            [true, 'Sí']
          ],
          () => draft.beard,
          (v) => (draft.beard = v)
        ),
        { _beard: true }
      ),
      garment('Arriba', 'top'),
      swatches('Color de arriba', HCOL.shirt, 'shirt'),
      garment('Abajo', 'bottom'),
      swatches('Color de abajo', HCOL.pants, 'pants'),
      garment('Calzado', 'feet'),
      swatches('Color del calzado', HCOL.shoes, 'shoes'),
      seg(
        'Gorra',
        CHAR_CAPS,
        () => draft.capStyle || null,
        (v) => (draft.capStyle = v)
      ),
      swatches('Color de la gorra', HCOL.shirt, 'cap')
    ];
    const FIELDS = ['female', 'size', 'skin', 'hairStyle', 'hair', 'beard', 'top', 'shirt', 'bottom', 'pants', 'feet', 'shoes', 'capStyle', 'cap'];
    rows.forEach((r, i) => {
      tagged(r, FIELDS[i]);
      box.appendChild(r);
    });
    const h = document.createElement('div');
    h.id = 'chHrow';
    h.className = 'opt';
    h.innerHTML = '<label>Altura: <span id="chHv"></span></label><input type="range" id="chH" min="146" max="198" step="1">';
    box.appendChild(h);
    h.querySelector('#chH').addEventListener('input', (e) => {
      draft.height = +e.target.value / 100;
      el.querySelector('#chHv').textContent = e.target.value + ' cm';
      refresh();
    });
    const n = document.createElement('div');
    n.className = 'opt chNames';
    n.id = 'chNrow';
    n.innerHTML =
      '<label>Nombre</label><input id="chNombre" maxlength="16" autocomplete="off"><label>Apodo</label><input id="chApodo" maxlength="20" autocomplete="off">';
    box.appendChild(n);
    n.querySelector('#chNombre').addEventListener('input', (e) => (draft.nombre = e.target.value.trim() || CHAR_DEFAULT.nombre));
    n.querySelector('#chApodo').addEventListener('input', (e) => (draft.apodo = e.target.value.trim() || (draft.female ? 'La Chopa' : 'El Chopa')));
    // (typing a name must not move the player or open the map)
    n.addEventListener('keydown', (e) => e.stopPropagation());
    const bt = document.createElement('div');
    bt.className = 'chBtns';
    bt.innerHTML =
      '<button class="btn sec" type="button" id="chRnd">ALEATORIO</button><button class="btn sec" type="button" id="chDef">EL CHOPA</button><button class="btn" type="button" id="chGo">EMPEZAR</button>' +
      '<button class="btn sec" type="button" id="chNo">SALIR SIN CAMBIAR</button><button class="btn" type="button" id="chPay">PAGAR</button>';
    el.appendChild(bt);
    const endShop = (paid) => {
      clearTimeout(tm);
      if (paid) rebuildPlayer(draft);
      else if (JSON.stringify(draft) !== JSON.stringify(before)) rebuildPlayer(before);
      el.style.display = 'none';
      GAME.state = 'play';
      GAME.lock?.();
      const S = shopMode;
      shopMode = null;
      S && S.done && S.done(paid);
    };
    bt.querySelector('#chPay').addEventListener('click', () => endShop(true));
    bt.querySelector('#chNo').addEventListener('click', () => endShop(false));
    bt.querySelector('#chRnd').addEventListener('click', () => {
      const female = Math.random() < 0.5;
      draft = {
        ...draft,
        female,
        apodo: female ? 'La Chopa' : 'El Chopa',
        nombre: female ? CHAR_FEMALE_NAME : CHAR_DEFAULT.nombre,
        size: pickW(HUMAN_BUILD_WEIGHTS),
        skin: pickW(HUMAN_SKIN_WEIGHTS),
        hair: pick(HCOL.hair),
        hairStyle: female ? pick(['Hair_Long', 'Hair_Buns', 'Hair_BuzzedFemale']) : pick(['Hair_SimpleParted', 'Hair_Buzzed', 'Hair_Long', null]),
        beard: !female && Math.random() < 0.4,
        height: Math.round(realHeight(female) * 100) / 100,
        shirt: pick(HCOL.shirt),
        pants: pick(HCOL.pants),
        shoes: pick(HCOL.shoes),
        top: randomCharGarment('top', female),
        bottom: randomCharGarment('bottom', female),
        feet: pick(['Running', 'Running', female ? 'Tacón' : 'Diario']),
        capStyle: Math.random() < 0.25 ? pick(['frontal', 'lado', 'reves']) : null,
        cap: pick(HCOL.shirt)
      };
      paint();
      refresh();
    });
    bt.querySelector('#chDef').addEventListener('click', () => {
      draft = { ...CHAR_DEFAULT };
      paint();
      refresh();
    });
    bt.querySelector('#chGo').addEventListener('click', () => {
      clearTimeout(tm);
      rebuildPlayer(draft);
      el.style.display = 'none';
      GAME.state = 'menu';
      const cb = onDone;
      onDone = null;
      cb && cb();
    });
  }
  return {
    /** opens the creator; done() starts the game once the character is chosen */
    open(done) {
      if (!el) build();
      layout(null);
      draft = { ...PLAYER_CHAR };
      onDone = done;
      creatorView.h = null; // (the most open side, looked for again)
      creatorView.shop = false;
      paint();
      el.style.display = 'flex';
      GAME.state = 'creator';
    },
    /** v1.4.78: in a shop (12o_aspecto.js): only the rows of what it changes, «Pagar» or «Salir sin cambiar» */
    shop(o) {
      if (!el) build();
      shopMode = o;
      layout(o);
      draft = { ...PLAYER_CHAR };
      before = { ...PLAYER_CHAR };
      creatorView.h = null;
      creatorView.shop = true; // (in a shop: where he is, and a shorter walk)
      paint();
      el.style.display = 'flex';
      document.exitPointerLock?.();
      GAME.state = 'creator';
    },
    get open_() {
      return !!el && el.style.display !== 'none';
    }
  };
  /** the rows and buttons of the creator (o null) or of a shop */
  function layout(o) {
    el.querySelector('h2').textContent = o ? o.title : 'TU PERSONAJE';
    for (const r of rows) r.style.display = !o || o.fields.includes(r._f) ? '' : 'none';
    for (const id of ['chHrow', 'chNrow']) el.querySelector('#' + id).style.display = o ? 'none' : '';
    for (const id of ['chRnd', 'chDef', 'chGo']) el.querySelector('#' + id).style.display = o ? 'none' : '';
    for (const id of ['chNo', 'chPay']) el.querySelector('#' + id).style.display = o ? '' : 'none';
    if (o) el.querySelector('#chPay').textContent = 'PAGAR ' + eur(o.price);
  }
})();
/** while choosing: the player turned to the most open side (the camera needs room in front of him: at the start a facade
 *  stood a metre away), the camera in front a little to his right so he stands left of the panel */
// v1.4.90 (Jonay, 3-dic: «al iniciar pon al personaje más en medio de la calle y con algo de zoom out para la creación… y si
// camina y se mueve, mejor, para verlo mientras eliges»): he stands in the middle of the nearest street, the camera further
// back, and he walks to and fro towards the camera and away from it (two or three steps)
const creatorView = { h: null, x: 0, z: 0, t: 0, shop: false };
function creatorCamera(dt) {
  if (creatorView.h === null) {
    let x = PLAYER.x,
      z = PLAYER.z;
    const rd = ROADSEG.nearest(x, z, (r) => r[0] <= 13 && !(r[3] & 6));
    if (rd && rd.d < 14 && !creatorView.shop) ((x = rd.x), (z = rd.z));
    let best = PLAYER.h,
      bd = -1;
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2,
        d = COL.raycast(x, z, x + Math.sin(a) * 10, z + Math.cos(a) * 10);
      if (d > bd + 0.01) ((bd = d), (best = a));
    }
    creatorView.h = best;
    creatorView.x = x;
    creatorView.z = z;
    creatorView.t = 0;
  }
  const h = creatorView.h,
    rx = Math.cos(h),
    rz = -Math.sin(h); // (to the right of the view)
  creatorView.t += dt;
  // (v1.4.92, Jonay: «mejor si se acerca y aleja, de espaldas, en vez de izquierda-derecha, y basta con dos o tres pasos»)
  const A = creatorView.shop ? 0.6 : 0.9,
    fx = Math.sin(h),
    fz = Math.cos(h), // (towards the camera)
    ph = creatorView.t * 0.45,
    off = Math.sin(ph) * A,
    vel = Math.cos(ph) * A * 0.45, // (m/s along the line)
    x = creatorView.x + fx * off,
    z = creatorView.z + fz * off,
    y = walkGroundY(x, z) - 0.17;
  PLAYER.x = x;
  PLAYER.z = z;
  // (facing the way he walks; standing still a moment at each end, facing the camera)
  const still = Math.abs(vel) < 0.35,
    face = still || vel > 0 ? h : h + Math.PI; // (coming: facing the camera; going: his back to it)
  PLAYER.h = face;
  playerHuman.root.position.set(x, y + 0.17, z);
  playerHuman.root.rotation.y = face;
  animHuman(playerHuman, dt, still ? 0 : Math.abs(vel));
  // v1.4.81 (Jonay: «usa más espacio, la mitad de la pantalla, y a la izquierda se vea el PJ»): the panel takes the right
  // half of the screen, so the camera looks a quarter of the screen to his right; it stays on the middle of his walk
  const D = 5.6,
    side = D * Math.tan(((camera.fov / 2) * Math.PI) / 180) * camera.aspect * 0.5,
    cx = creatorView.x,
    cz = creatorView.z,
    cy = walkGroundY(cx, cz) - 0.17;
  camera.position.set(cx + Math.sin(h) * D + rx * side, cy + 1.7, cz + Math.cos(h) * D + rz * side);
  camera.lookAt(cx + rx * side, cy + 0.95, cz + rz * side);
  bgCamera.position.copy(camera.position);
  bgCamera.quaternion.copy(camera.quaternion);
}
