// ============ Cambiar de aspecto en la ciudad (v1.4.78) ============
// Jonay (3-nov: «usando esto tendremos barberías donde cortarte el pelo a nuevo look… y gimnasios donde podrás cambiar tu
// cuerpo; la altura solo se elige al principio, el resto es modificable»): at the door of a hairdresser or a barber
// (pelo y barba), a clothes shop (camiseta, pantalón y zapatillas) or a gym (complexión), E opens the same editor as the
// character at the start, only with what that place changes, and its price; paying keeps the change, leaving without
// paying puts you back as you were. The shops are the ones with a sign on their facade (SIGN.quads: their parody name).
// (The clinics of PENDIENTES —body, retouches— wait to be talked over with Jonay.)
const ASPECTO = (() => {
  const KINDS = {
    E: { what: 'Cortarte el pelo', fields: ['hairStyle', 'hair', 'beard'], price: 25, done: 'Pelado nuevo: ¡estás hecho un pincel!' },
    V: {
      what: 'Cambiarte de ropa',
      fields: ['top', 'shirt', 'bottom', 'pants', 'feet', 'shoes', 'capStyle', 'cap'],
      price: 40,
      done: 'Ropa nueva: ¡vas de estreno!'
    }, // (v1.4.81: the garments too)
    Y: { what: 'Ponerte en forma', fields: ['size'], price: 120, done: 'Unas semanas de gimnasio después… ¡otro cuerpo!' }
  };
  let shops = null;
  function init() {
    shops = [];
    for (const q of (typeof SIGN !== 'undefined' && SIGN.quads) || []) {
      if (!KINDS[q.cat]) continue;
      const x = q.P[0] + q.N[0] * 1.6,
        z = q.P[1] + q.N[1] * 1.6;
      if (shops.some((s) => hyp(s.x - x, s.z - z) < 6)) continue;
      shops.push({ x, z, cat: q.cat, name: q.name || 'La tienda' });
    }
  }
  function near() {
    if (PLAYER.car || PLAYER.interior || GAME.state !== 'play') return null;
    if (!shops) init();
    for (const s of shops) if (hyp(PLAYER.x - s.x, PLAYER.z - s.z) < 2.6) return s;
    return null;
  }
  function prompt() {
    const s = near();
    if (!s) return '';
    const K = KINDS[s.cat];
    return `${CONTROLS.kbd('use')} ${K.what} en ${s.name} · ${eur(K.price)}`;
  }
  function use() {
    const s = near();
    if (!s) return false;
    const K = KINDS[s.cat];
    if (PLAYER.money < K.price) {
      AUDIO.fail();
      HUD.toast(`En ${s.name} cuesta ${eur(K.price)} y no te llega`, '#ff6b6b', 4);
      return true;
    }
    CREATOR.shop({
      title: s.name.toUpperCase(),
      fields: K.fields,
      price: K.price,
      done(paid) {
        if (!paid) return HUD.toast('Te vas como viniste', '#9fd7ff', 3);
        PLAYER.money -= K.price;
        AUDIO.cash();
        HUD.toast(`${K.done}  −${eur(K.price)}`, '#7fe08a', 4);
      }
    });
    return true;
  }
  return {
    near,
    prompt,
    use,
    KINDS,
    get shops() {
      if (!shops) init();
      return shops;
    }
  };
})();
