// ============ Logros coleccionables (v1.4.76) ============
// Jonay (20-oct): «las misiones y lo que vas haciendo desbloquean logros, cada uno con su icono molón… son secretos: no se
// ve qué hay que hacer; cuando lo cumples, el juego te lo dice (aviso grande con el icono)… se ven en una sección especial
// que se abre con una tecla: la vitrina de chapas, con las conseguidas en color y las que faltan como «?»… por niveles
// (bronce, plata, oro)». The list is the one proposed in PENDIENTES («Logros», to be reviewed with Jonay). Each badge is
// drawn here in pixel art (a round medal of its tier with a symbol). What you have done is counted (LOGROS.count) and kept
// in the saved game (12e_save.js), and also in the browser, so a badge is never lost by loading an older game
const LOGROS = (() => {
  // [id, name, how (shown once you have it), counter, how many, tier 1–3, symbol, colour of the symbol]
  const LIST = [
    ['cinturon', 'Cinturón de Gofio', 'Tu primera pelea ganada.', 'peleas', 1, 1, 'fist', '#f4d28a'],
    ['puno', 'Puño de Millo', '10 peleas ganadas.', 'peleas', 10, 2, 'fist', '#f4d28a'],
    ['pelon', 'El Pelón de Aguere', '50 peleas ganadas.', 'peleas', 50, 3, 'fist', '#f4d28a'],
    ['rasguno', 'Ni un rasguño', 'Ganar una pelea sin que te den.', 'limpias', 1, 2, 'star', '#ffffff'],
    ['placa', 'Placa de Juguete', 'El primer maleante entregado.', 'maleantes', 1, 1, 'badge', '#9fd7ff'],
    ['cazarre', 'Cazarrecompensas', '10 maleantes entregados.', 'maleantes', 10, 2, 'badge', '#9fd7ff'],
    ['terror', 'Terror del Cristo', 'Entregar un maleante de nivel 3.', 'maleante3', 1, 3, 'skull', '#ffffff'],
    ['chapa', 'Chapa y Pintura', 'Hacer saltar por los aires un coche.', 'reventados', 1, 1, 'fire', '#ff8a3d'],
    ['manguera', 'Manguera Loca', 'Apagar un fuego con el rifle de agua.', 'fuegos', 1, 1, 'drop', '#6ec6ff'],
    ['teide', 'Más buscado que el Teide', 'Llegar a 5 estrellas.', 'estrellas5', 1, 3, 'star', '#ffcf40'],
    ['escapista', 'Escapista', 'Perder a la policía con 3 estrellas o más.', 'escapes', 1, 2, 'run', '#ffffff'],
    ['palomitero', 'Palomitero', '5 palomitas del portero en el fútbol.', 'palomitas', 5, 2, 'ball', '#ffffff'],
    ['mate', 'Mate de Gofio', 'Tu primer mate en combo.', 'mates', 1, 1, 'hoop', '#ff9f43'],
    ['mobiliario', 'Concejal de Obras', 'Romper 20 bancos, papeleras o señales con el coche.', 'rotos', 20, 1, 'bench', '#c8a26a'],
    // v1.4.78: the rest of the proposed list
    ['carne', 'Carné de Chófer', 'Tu primera carrera ganada al Canarión.', 'carreras', 1, 1, 'car', '#ffffff'],
    ['guagua', 'Guagüero Mayor', '5 carreras ganadas al Canarión.', 'carreras', 5, 2, 'car', '#ffffff'],
    ['bolita', 'Bolita de Oro', '50 latas tiradas con la pistola de bolas.', 'latas', 50, 2, 'can', '#e8e8e8'],
    ['triplista', 'Triplista', '10 triples en el baloncesto.', 'triples', 10, 2, 'hoop', '#7fe08a'],
    ['lagunero', 'Campeón Lagunero', 'Ganar el Torneo Lagunero de baloncesto.', 'torneo', 1, 3, 'cup', '#ff9f43'],
    ['copa', 'Copa Laguna', 'Ganar la Copa Laguna de fútbol.', 'copa', 1, 3, 'cup', '#26d07c']
  ];
  const TIER = [null, ['#b0703a', '#e3a46b', '#6b3f1c'], ['#9ea4ad', '#e6ebf0', '#5d636b'], ['#c9a227', '#ffe27a', '#7a5d0c']];
  const S = { n: {}, got: {} };
  const KEY = 'jeta_logros';
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || '{}');
    Object.assign(S.n, o.n || {});
    Object.assign(S.got, o.got || {});
  } catch (e) {}
  const keep = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  };
  window.addEventListener('pagehide', keep); // (v1.4.78: what was counted since the last copy, when the game is closed)
  // ---- the badge, pixel art on a 32×32 canvas (scaled up without smoothing)
  const SYM = {
    fist: ['..XXXX..', '.XXXXXX.', 'XXXXXXXX', 'XXXXXXXX', '.XXXXXX.', '.XXXXX..', '..XXXX..', '..XXXX..'],
    star: ['...XX...', '...XX...', 'XXXXXXXX', '.XXXXXX.', '..XXXX..', '.XXXXXX.', '.XX..XX.', 'X......X'],
    badge: ['XXXXXXXX', 'X.XXXX.X', 'XXXXXXXX', 'XXX..XXX', 'XXX..XXX', '.XXXXXX.', '..XXXX..', '...XX...'],
    skull: ['.XXXXXX.', 'XXXXXXXX', 'X..XX..X', 'X..XX..X', 'XXXXXXXX', '.XXXXXX.', '.X.XX.X.', '.XXXXXX.'],
    fire: ['...X....', '..XX..X.', '..XXX.X.', '.XXXXXX.', 'XXXX.XXX', 'XXX..XXX', 'XXX..XXX', '.XXXXXX.'],
    drop: ['...XX...', '...XX...', '..XXXX..', '.XXXXXX.', 'XXXXXXXX', 'XXXXX.XX', '.XXXX.X.', '..XXXX..'],
    run: ['....XX..', '....XX..', '..XXXX..', '.X.XX.X.', '...XXX..', '..XX.X..', '.XX...X.', 'X.....X.'],
    ball: ['..XXXX..', '.X.XX.X.', 'XXX..XXX', 'X.X..X.X', 'X.XXXX.X', 'XX.XX.XX', '.X....X.', '..XXXX..'],
    hoop: ['XXXXXXXX', 'X......X', 'X.XXXX.X', '.X.XX.X.', '.XX..XX.', '..X..X..', '..XXXX..', '...XX...'],
    bench: ['........', 'XXXXXXXX', 'XXXXXXXX', '........', 'XXXXXXXX', 'X.X..X.X', 'X.X..X.X', 'X.X..X.X'],
    car: ['........', '..XXXX..', '.X....X.', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', '.XX..XX.', '........'],
    can: ['..XXXX..', '.XXXXXX.', '.X....X.', '.XXXXXX.', '.XXXXXX.', '.X....X.', '.XXXXXX.', '..XXXX..'],
    cup: ['XXXXXXXX', 'XXXXXXXX', '.XXXXXX.', '.XXXXXX.', '..XXXX..', '...XX...', '..XXXX..', '.XXXXXX.'],
    q: ['..XXXX..', '.XX..XX.', '.....XX.', '....XX..', '...XX...', '...XX...', '........', '...XX...']
  };
  function badge(L, got, px = 4) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 32 * px;
    const g = cv.getContext('2d');
    const T = got ? TIER[L[5]] : ['#3a3f47', '#4d535c', '#22262b'];
    const dot = (x, y, c) => {
      g.fillStyle = c;
      g.fillRect(x * px, y * px, px, px);
    };
    // the ribbon, then the round medal with a rim
    if (got) for (let y = 0; y < 7; y++) for (let x = 11; x < 21; x++) dot(x, y, x < 16 ? '#c0392b' : '#2471a3');
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        const d = Math.hypot(x - 15.5, y - 18.5);
        if (d < 12.5) dot(x, y, d > 11 ? T[2] : d > 9.5 ? T[1] : T[0]);
      }
    // the symbol, 8×8 drawn at 2×2 in the middle of the medal
    // (first a dark shadow one pixel down and right, so it reads on any metal)
    const sym = SYM[got ? L[6] : 'q'];
    for (const [o, col] of [
      [1, got ? '#1a1208' : '#22262b'],
      [0, got ? L[7] : '#8a9099']
    ])
      for (let y = 0; y < 8; y++)
        for (let x = 0; x < 8; x++)
          if (sym[y][x] === 'X') {
            g.fillStyle = col;
            g.fillRect((8 + 2 * x + o) * px, (11 + 2 * y + o) * px, 2 * px, 2 * px);
          }
    return cv;
  }
  // ---- the big notice when you earn one
  let toastEl = null,
    toastT = 0;
  function notice(L) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'logroAviso';
      toastEl.style.cssText =
        'position:fixed;left:50%;top:14%;transform:translateX(-50%);z-index:45;display:none;align-items:center;gap:14px;' +
        'background:rgba(10,12,16,.88);border:2px solid #f5b72e;border-radius:10px;padding:10px 18px;color:#fff;' +
        'font-family:inherit;pointer-events:none;box-shadow:0 6px 24px rgba(0,0,0,.5)';
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = '';
    const cv = badge(L, true, 2);
    cv.style.imageRendering = 'pixelated';
    cv.style.width = cv.style.height = '72px';
    const tx = document.createElement('div');
    tx.innerHTML = `<div style="font-size:13px;color:#f5b72e;letter-spacing:2px">¡LOGRO CONSEGUIDO!</div><div style="font-size:24px;font-weight:bold">${L[1]}</div><div style="font-size:14px;opacity:.85">${L[2]}</div>`;
    toastEl.append(cv, tx);
    toastEl.style.display = 'flex';
    toastT = 5;
    // (v1.4.83: its own little fanfare, MUSIC.logro; the coin sound only if the music could not play it)
    if (!(typeof MUSIC !== 'undefined' && MUSIC.logro && MUSIC.logro()) && typeof AUDIO !== 'undefined' && AUDIO.cash) AUDIO.cash();
  }
  const queue = [];
  function check(counter) {
    for (const L of LIST)
      if (L[3] === counter && !S.got[L[0]] && (S.n[counter] || 0) >= L[4]) {
        S.got[L[0]] = Date.now();
        queue.push(L);
      }
  }
  /** something you did: counter + n (peleas, maleantes, rotos…); the badges it reaches are given. (v1.4.78, auditoría
   *  1.4.76: the browser copy is written when a badge is earned and, for the counters alone, at most every 30 s) */
  let dirty = false,
    keepT = 0;
  function count(counter, n = 1) {
    S.n[counter] = (S.n[counter] || 0) + n;
    const before = queue.length;
    check(counter);
    if (queue.length > before) keep();
    else dirty = true;
  }
  /** each frame: one notice after the other */
  function tick(dt) {
    keepT += dt;
    if (dirty && keepT > 30) {
      keepT = 0;
      dirty = false;
      keep();
    }
    if (toastT > 0) {
      toastT -= dt;
      if (toastT <= 0 && toastEl) toastEl.style.display = 'none';
      return;
    }
    if (queue.length && GAME.state === 'play') notice(queue.shift());
  }
  // ---- the showcase (L)
  let ui = null;
  function open() {
    if (GAME.state !== 'play') return;
    if (!ui) {
      ui = document.createElement('div');
      ui.className = 'screen';
      ui.id = 'logros';
      ui.style.zIndex = 41;
      document.body.appendChild(ui);
    }
    const got = LIST.filter((L) => S.got[L[0]]).length;
    ui.innerHTML = `<div class="panel" style="width:min(900px,calc(100vw - 24px));padding:18px 20px">
      <div class="logo" style="font-size:34px;text-align:center;margin-bottom:4px"><span class="g">LOGROS</span></div>
      <div style="text-align:center;opacity:.8;margin-bottom:10px">${got} de ${LIST.length} chapas</div>
      <div id="logList" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;max-height:60vh;overflow:auto"></div>
      <div style="text-align:center;margin-top:10px"><button class="btn sec" id="logClose">CERRAR (${CONTROLS.hintName('logros')})</button></div></div>`;
    const box = ui.querySelector('#logList');
    for (const L of LIST) {
      const has = !!S.got[L[0]],
        d = document.createElement('div');
      d.style.cssText = 'display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px';
      const cv = badge(L, has, 2);
      cv.style.imageRendering = 'pixelated';
      cv.style.width = cv.style.height = '72px';
      const t = document.createElement('div');
      t.innerHTML = has ? `<b>${L[1]}</b><div style="font-size:12px;opacity:.8">${L[2]}</div>` : '<b>?</b>';
      d.append(cv, t);
      box.appendChild(d);
    }
    ui.querySelector('#logClose').onclick = close;
    GAME.state = 'logros';
    document.exitPointerLock?.();
    ui.style.display = 'flex';
  }
  function close() {
    if (!ui || ui.style.display === 'none') return;
    ui.style.display = 'none';
    GAME.state = 'play';
    GAME.lock();
  }
  window.addEventListener(
    'keydown',
    (e) => {
      const isOpen = ui && ui.style.display !== 'none';
      if (isOpen && (CONTROLS.codes('logros').includes(e.code) || e.code === 'Escape')) {
        e.preventDefault();
        e.stopPropagation();
        close();
        return;
      }
      if (!isOpen && CONTROLS.codes('logros').includes(e.code) && GAME.state === 'play' && !(typeof DLG !== 'undefined' && DLG.open)) {
        e.preventDefault();
        open();
      }
    },
    true
  );
  return {
    LIST,
    count,
    tick,
    open,
    close,
    badge,
    /** (12e_save.js) what goes in a saved game, and loading it: the badges add up, never lost */
    state: () => ({ n: { ...S.n }, got: { ...S.got } }),
    load(o) {
      if (!o) return;
      for (const k in o.n || {}) S.n[k] = Math.max(S.n[k] || 0, o.n[k]);
      Object.assign(S.got, o.got || {});
      keep();
    },
    _S: S
  };
})();
