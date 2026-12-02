// ============ v1.0.4: buildings of the Catastro that the OSM lacks, and walls, garden walls and fences ============
// Jonay, 3-nov: «hay muchos huecos que no existen en la realidad» (Callejón Montaraz: «puede que haya huecos dentro pero
// eso no se ve, hay un muro») and «además de los edificios hay que repasar muros y vallas/cercas que rodean jardines y
// zonas como la universidad». DATA.CB and DATA.BW come from tools/catastro_add.py (build.py puts them in the data).

// the parts of buildings of the Catastro that no building of the map covers: into DATA.B like any other building
// v1.4.50 (Jonay: «eso de casas hechas a mano sustituidas por Catastro, malo… que no pase más, que hay muchas más hechas a
// mano»): the places made by hand keep theirs. They find «their» building of the map by its position or kind (LANDMARK_AT
// and the old-town houses of 05q_inicio, the stands of the Francisco Peraza and the Juan Ríos Tejera hall, 05v_peraza)
// or carve their plot in it (C. Tacoronte 67, the hand-placed houses: reservedPlots, 05p_casas): the Catastro's
// buildings must not come in there, nor take away the map's block they dress
function handMade() {
  const pip = (x, z, c) => {
    let o = false;
    for (let i = 0, j = c.length - 2; i < c.length; j = i, i += 2)
      if (c[i + 1] > z !== c[j + 1] > z && x < ((c[j] - c[i]) * (z - c[i + 1])) / (c[j + 1] - c[i + 1]) + c[i]) o = !o;
    return o;
  };
  const circles = LANDMARK_AT.map((L) => [L.x, L.z, L.r + 2]),
    polys = [];
  for (const P of INICIO.blocks || []) polys.push(P.flat ? P.flat() : P);
  for (const a of DATA.A) if (a[1] >= 0 && /Estadio Municipal Francisco Peraza|Juan R[ií]os Tejera/.test(STR[a[1]])) polys.push(a[2]);
  const plots = typeof reservedPlots === 'function' ? reservedPlots() : [];
  return {
    pip,
    // (x, z) the centre of a building, c its outline
    hit(x, z, c) {
      if (circles.some(([px, pz, r]) => hyp(px - x, pz - z) < r)) return true;
      if (polys.some((P) => pip(x, z, P))) return true;
      return plots.some(([px, pz, inP]) => hyp(px - x, pz - z) < 60 && (inP(x, z) || (c && pip(px, pz, c))));
    },
    dressed(x, z) {
      return circles.some(([px, pz, r]) => hyp(px - x, pz - z) < r);
    }
  };
}
function addCatastro() {
  const CB = DATA.CB || [];
  const HM0 = handMade(),
    kept = [];
  let n = 0,
    skip = 0;
  // v1.4.48 (Jonay, with a real view of the Calle Barcelona: a whole block of separate buildings): the OSM footprints that
  // cover a whole block where the Catastro has each building (tools/osm_gruesos.py, DATA.OG: their centres) go; the
  // Catastro's buildings come in their place (in DATA.CB)
  if (DATA.OG && DATA.OG.length) {
    const og = DATA.OG;
    let q = 0;
    for (let i = DATA.B.length - 1; i >= 0; i--) {
      const c = DATA.B[i][6];
      if (!c || c.length < 6) continue;
      let cx = 0,
        cz = 0;
      for (let k = 0; k < c.length; k += 2) ((cx += c[k]), (cz += c[k + 1]));
      cx /= c.length / 2;
      cz /= c.length / 2;
      if (og.some(([x, z]) => Math.abs(x - cx) < 1.5 && Math.abs(z - cz) < 1.5)) {
        if (HM0.dressed(cx, cz)) {
          kept.push(c); // (v1.4.50: dressed by hand: it stays, and no Catastro building inside it)
          continue;
        }
        DATA.B.splice(i, 1);
        q++;
      }
    }
    console.log('catastro: bloques gruesos del OSM cambiados', q);
  }
  // v1.4.67 (Jonay, Calle El Pozo X −660, Y −422: «se ve de una textura y al girar un pelín la cámara se ve verde… hace
  // flick»; sonda_solapes.py: 544 pairs of buildings in the same place): catastro_add2 and catastro_add3 (two passes of the
  // v1.4.48, each against the map without the other) share 357 identical buildings, and others land on an OSM one; two
  // footprints in the same place draw their facades in the same plane and flicker. Rule, as catastro_add.py meant it: a
  // Catastro building is not added where more than 80 % of its footprint is already one of the Catastro's added just
  // before: a copy. (20 % left out 79 that only touch another one and have parts of their own: holes)
  // (only against the Catastro's own buildings added here: an OSM footprint there now may still go later —a coarse block
  // swapped or split by the old town's rules— and testing against it took away real houses: Calle El Pozo)
  const taken = footprintIndex([]),
    ocupado = [0, 0, 0, 0, 0];
  let dup = 0;
  for (const [fl, c] of CB) {
    let cx = 0,
      cz = 0;
    const k = c.length / 2;
    for (let i = 0; i < c.length; i += 2) {
      cx += c[i];
      cz += c[i + 1];
    }
    cx /= k;
    cz /= k;
    if (HM0.hit(cx, cz, c) || kept.some((P) => HM0.pip(cx, cz, P))) {
      skip++;
      continue;
    }
    const share = taken.coveredShare(c);
    if (share > 0.8) {
      dup++;
      ocupado[Math.min(4, Math.floor(share * 5))]++; // (tests: how covered the ones left out were, by fifths)
      continue;
    }
    taken.add(c);
    const R = mulberry((Math.round(cx * 7.3) * 92821 + Math.round(cz * 13.1)) | 0),
      r = R();
    const lv = Math.max(1, Math.min(14, fl)),
      hist = isHistoric(cx, cz);
    const style = lv >= 4 ? 2 : hist ? 0 : 1,
      roofT = style === 0 ? (r < 0.7 ? 1 : 0) : style === 1 && r < 0.25 ? 1 : 0;
    DATA.B.push([Math.round((lv * (style === 0 ? 3.6 : 3.1) + 0.6) * 10), style, lv, roofT, -1, Math.floor(R() * 1e6), c]);
    n++;
  }
  console.log('catastro: edificios añadidos', n, 'no añadidos por estar en un sitio hecho a mano', skip, 'por estar ya ocupado', dup);
  window.__catHecho = skip; // (tests)
  window.__catOcupado = { n: dup, quintos: ocupado }; // (tests)
  return n;
}
/** v1.4.67: the footprints of the buildings by 25 m cells, to say how much of a new footprint is already a building
 *  (sampled every metre over its box). Used once, while loading */
function footprintIndex(list) {
  const CS = 25,
    grid = new Map();
  const box = (c) => {
    let x0 = Infinity,
      z0 = Infinity,
      x1 = -Infinity,
      z1 = -Infinity;
    for (let i = 0; i < c.length; i += 2) {
      x0 = Math.min(x0, c[i]);
      x1 = Math.max(x1, c[i]);
      z0 = Math.min(z0, c[i + 1]);
      z1 = Math.max(z1, c[i + 1]);
    }
    return [x0, z0, x1, z1];
  };
  const add = (c) => {
    if (!c || c.length < 6) return;
    const [x0, z0, x1, z1] = box(c),
      item = { c, x0, z0, x1, z1 };
    for (let gx = Math.floor(x0 / CS); gx <= Math.floor(x1 / CS); gx++)
      for (let gz = Math.floor(z0 / CS); gz <= Math.floor(z1 / CS); gz++) {
        const k = gx + ',' + gz;
        const L = grid.get(k);
        if (L) L.push(item);
        else grid.set(k, [item]);
      }
  };
  for (const b of list) add(b[6]);
  /** the share (0–1) of the footprint c whose sample points fall inside some building already in the index */
  const coveredShare = (c) => {
    const [x0, z0, x1, z1] = box(c),
      near = new Set();
    for (let gx = Math.floor(x0 / CS); gx <= Math.floor(x1 / CS); gx++)
      for (let gz = Math.floor(z0 / CS); gz <= Math.floor(z1 / CS); gz++)
        for (const it of grid.get(gx + ',' + gz) ?? []) if (it.x1 > x0 && it.x0 < x1 && it.z1 > z0 && it.z0 < z1) near.add(it);
    if (!near.size) return 0;
    let inC = 0,
      hit = 0;
    for (let x = x0 + 0.5; x < x1; x += 1)
      for (let z = z0 + 0.5; z < z1; z += 1) {
        if (!pip(x, z, c)) continue;
        inC++;
        for (const it of near)
          if (x > it.x0 && x < it.x1 && z > it.z0 && z < it.z1 && pip(x, z, it.c)) {
            hit++;
            break;
          }
      }
    return inC ? hit / inC : 0;
  };
  return { add, coveredShare };
}

// garden walls along the street side of the blocks that the game fills with houses along the edge (05q_inicio.js): where
// there is no house, a whitewashed wall closes the courtyards, as in the street (Callejón Montaraz)
function inicioTapias() {
  const out = [];
  if (!INICIO.blocks) return out;
  const cand = (x, z) => {
    const l = [];
    for (const pc of INICIO.parcels) if (Math.abs(pc.cx - x) < 30 && Math.abs(pc.cz - z) < 30) l.push(pc.poly);
    return l;
  };
  for (const P0 of INICIO.blocks) {
    const P = insetPoly(P0, 0.5),
      m = P.length;
    let run = [];
    const flush = () => {
      if (run.length >= 3) {
        let L = 0;
        for (let i = 1; i < run.length; i++) L += hyp(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]);
        if (L >= 2) out.push(['tapia', 0, '', run.flat()]);
      }
      run = [];
    };
    for (let i = 0; i < m; i++) {
      const a = P[i],
        b = P[(i + 1) % m],
        L = hyp(b[0] - a[0], b[1] - a[1]),
        n = Math.max(1, Math.round(L));
      for (let t = 0; t < n; t++) {
        const x = a[0] + ((b[0] - a[0]) * t) / n,
          z = a[1] + ((b[1] - a[1]) * t) / n;
        const inB = cand(x, z).some((p) => pip(x, z, p.flat ? p.flat() : p)) || wallBuildingAt(x, z);
        if (inB) flush();
        else run.push([x, z]);
      }
    }
    flush();
  }
  return out;
}

// v1.4.50 (Jonay, con una vista de la C. San Antonio y otra de la C. Hermanos Marrero: «son terrenos que tienen muros…
// en las manzanas que queden con trozos así se completan con muros, salvo si hay un pasaje, muros de unos 2,50 de alto…
// eso para las zonas del casco; para zonas de afueras de campo no»): in the old town, a stretch of a street's front with
// no building, between buildings of the same block (a plot), is closed with a 2.5 m wall along the facade line; not where
// another street or a path goes in (a passage), not on a square, park, car park or garden, not over 60 m
// (v1.4.51: «the old town» is not only the rough polygon of isHistoric —the C. San Antonio of Jonay's example was outside
// it—: any dense part of the town, 14 or more buildings within 60 m; the open country stays without walls)
let DENSE = null;
function denseTown(x, z) {
  if (!DENSE) {
    DENSE = new Map();
    for (const b of DATA.B) {
      const c = b[6];
      if (!c || c.length < 6) continue;
      const k = Math.floor(c[0] / 30) * 100003 + Math.floor(c[1] / 30);
      DENSE.set(k, (DENSE.get(k) || 0) + 1);
    }
  }
  const a = Math.floor(x / 30),
    b = Math.floor(z / 30);
  let n = 0;
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) n += DENSE.get((a + i) * 100003 + b + j) || 0;
  return n >= 14 || isHistoric(x, z);
}
// v1.4.52 (Jonay: «el Ríos Tejera tiene muros salvo en su entrada; por debajo hay institutos, que es lo mismo: tiene su
// entrada pero el resto rodeado por muros»): the sports grounds of the map (areas «sports»: pavilions, complexes, sports
// cities) are closed by a 2.2 m wall along their edge, open where a path or a street goes in (the entrance) and where a
// building stands on the edge; if nothing goes in, a 5 m gate at the point of the edge nearest a street. (The schools
// are not areas in the map's data yet: PENDIENTES)
function recintosMuros() {
  const out = [];
  for (const a of DATA.A) {
    if (DATA.AT[a[0]] !== 'sports' || a[2].length < 8) continue;
    if (a[1] >= 0 && /Francisco Peraza/.test(STR[a[1]])) continue; // (its own walls: 05v_peraza.js)
    const c = a[2],
      n = c.length / 2;
    let per = 0;
    for (let i = 0; i < n; i++) per += hyp(c[(2 * i + 2) % c.length] - c[2 * i], c[(2 * i + 3) % c.length] - c[2 * i + 1]);
    if (per < 40 || per > 1600) continue;
    // the points of the edge every metre, inset 0.6 m (the wall stands inside the ground, off the pavement)
    let cx = 0,
      cz = 0;
    for (let i = 0; i < c.length; i += 2) ((cx += c[i] / n), (cz += c[i + 1] / n));
    const P = [];
    for (let i = 0; i < n; i++) {
      const ax = c[2 * i],
        az = c[2 * i + 1],
        bx = c[(2 * i + 2) % c.length],
        bz = c[(2 * i + 3) % c.length],
        L = hyp(bx - ax, bz - az),
        m = Math.max(1, Math.round(L));
      for (let k = 0; k < m; k++) {
        let x = ax + ((bx - ax) * k) / m,
          z = az + ((bz - az) * k) / m;
        const d = hyp(cx - x, cz - z) || 1;
        x += ((cx - x) / d) * 0.6;
        z += ((cz - z) / d) * 0.6;
        P.push([x, z]);
      }
    }
    // open: where a path or a street crosses the edge (within 2.5 m of its line), on a carriageway, inside a building
    const open = P.map(([x, z]) => {
      const rn = ROADSEG.nearest(x, z, (r) => r[0] <= 14);
      return (rn && rn.d < DATA.R[rn.ri][2] / 2 + 1.2) || onCarriagewayEarly(x, z, 0.3) || inAnyBuilding(x, z);
    });
    if (!open.some((o) => o)) {
      // no way in: a 5 m gate at the point nearest a street
      let best = -1,
        bd = 1e9;
      P.forEach(([x, z], i) => {
        const rn = ROADSEG.nearest(x, z, (r) => r[0] <= 12);
        if (rn && rn.d < bd) ((bd = rn.d), (best = i));
      });
      if (best >= 0) for (let k = -2; k <= 2; k++) open[(best + k + P.length) % P.length] = true;
    }
    // the runs of closed points (round the end of the list back to its start)
    const start = open.indexOf(true);
    if (start < 0) continue;
    let run = [];
    for (let k = 1; k <= P.length; k++) {
      const i = (start + k) % P.length;
      if (open[i]) {
        if (run.length >= 3) out.push(['wall', 2.2, '', run.flat()]);
        run = [];
      } else run.push(P[i]);
    }
    if (run.length >= 3) out.push(['wall', 2.2, '', run.flat()]);
  }
  window.__recintos = out.length; // (tests)
  return out;
}
let SOLAR_CTX = null;
function solarCtx() {
  if (SOLAR_CTX) return SOLAR_CTX;
  const open = new Set(['park', 'garden', 'grass', 'pitch', 'playground', 'parking', 'square', 'sports', 'cemetery']),
    opens = DATA.A.filter((a) => open.has(DATA.AT[a[0]]) && a[2].length >= 6);
  const inOpen = (x, z) => opens.some((a) => pip(x, z, a[2]));
  const nearOther = (x, z, ri0) => {
    for (const r of [0.8, 2.5])
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2,
          rn = ROADSEG.nearest(x + Math.cos(a) * r, z + Math.sin(a) * r, (q) => q[0] <= 15 && q !== DATA.R[ri0]);
        if (rn && rn.d < DATA.R[rn.ri][2] / 2 + 0.3) return true;
      }
    return false;
  };
  return (SOLAR_CTX = { inOpen, nearOther });
}
/** v1.4.76 (sonda_muros_calle.py): why a point of a street's front (x, z, on the side n of the way ri) gets no wall:
 *  D not in town, B a building, C the carriageway, P paving behind, O a square, park… behind, N another way; '' a wall */
// v1.4.82 (Jonay, 2-dic, Calle Adelantado X −746, Y −363: «¿y aquí por qué hay muro? Ahí hay casas detrás; los muros eran
// para tapar huecos»; Calle San Antonio X −632, Y −243: «los muros deberían ir a ras con la casa, no dejar eso entre la casa
// y el muro»): a house up to 4 m behind the wall's line is a house set back, not a plot; SOLAR_BK says how far behind it
// stands, so the wall that ends beside it goes on back to its facade (no gap to walk through)
let SOLAR_BK = 0;
function solarWhy(x, z, nx, nz, ri) {
  const S = solarCtx();
  if (!denseTown(x, z)) return 'D';
  for (const k of [0, 1.2, 2.4, 3.2, 4]) {
    if (inAnyBuilding(x + nx * k, z + nz * k)) {
      SOLAR_BK = k;
      return 'B';
    }
  }
  if (onCarriagewayEarly(x, z, 0.2)) return 'C';
  if (onAnyPaved(x + nx * 1.5, z + nz * 1.5, 0.3)) return 'P';
  if (S.inOpen(x + nx * 2, z + nz * 2)) return 'O';
  if (S.nearOther(x + nx * 1.5, z + nz * 1.5, ri)) return 'N';
  return '';
}
/** (tests) the codes of solarWhy along both sides of the way ri, every 1.5 m, and the points */
function solaresWhy(ri) {
  const rd = DATA.R[ri],
    c = rd[4],
    d = rd[2] / 2 + SIDEWALK_W + 0.35,
    out = {};
  for (const sd of [1, -1]) {
    let s = '';
    const pts = [];
    for (let i = 0; i + 3 < c.length; i += 2) {
      const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
      if (L < 0.5) continue;
      const ux = (c[i + 2] - c[i]) / L,
        uz = (c[i + 3] - c[i + 1]) / L;
      for (let t = 0; t < L; t += 1.5) {
        const x = c[i] + ux * t - uz * sd * d,
          z = c[i + 1] + uz * t + ux * sd * d;
        s += solarWhy(x, z, -uz * sd, ux * sd, ri) || '.';
        pts.push([Math.round(x), Math.round(z)]);
      }
      s += '|';
    }
    out[sd > 0 ? 'izq' : 'der'] = { s, desde: pts[0], hasta: pts[pts.length - 1] };
  }
  return out;
}
function cascoSolares() {
  const out = [];
  // (v1.4.51, Jonay: «el muro en X −326 sobra, y el de X −391 lo mismo… esa tiene edificios que ya la cierran»; «la foto de
  // la Trinidad no debería tener muros»): only along streets with cars and their ordinary pavement (not pedestrian
  // streets or squares, wider than their line in the map: the wall stood in the middle of them; not the Av. de La
  // Trinidad, whose ground floors are arcades: under them it looked like an empty plot), and never on a paved area
  DATA.R.forEach((rd, ri) => {
    if (rd[0] < 3 || rd[0] > 12 || rd[3] & 6 || (typeof hasSidewalk === 'function' && !hasSidewalk(ri))) return;
    const c = rd[4];
    if (!c.some((_, i) => i % 2 === 0 && denseTown(c[i], c[i + 1]))) return;
    const d = rd[2] / 2 + SIDEWALK_W + 0.35;
    // v1.4.76 (Jonay, 1-dic, Calle San Antonio X −613, Y −274: «hay un muro de piedra largo con grafitis… y no sale»;
    // sonda_muros_calle.py): a plot on a corner, from the last house to the side street (or to where the street meets
    // another one), had no wall: the rule wanted a building at both ends. Now the corner closes it too, as long as a
    // building is at the other end
    const startsAtJunction = (nodeCount.get(c[0] + ',' + c[1]) || 0) >= 2,
      endsAtJunction = (nodeCount.get(c[c.length - 2] + ',' + c[c.length - 1]) || 0) >= 2;
    for (const sd of [1, -1]) {
      let run = [],
        corner = startsAtJunction;
      const flush = () => {
        if (run.length >= 3) {
          let L = 0;
          for (let i = 1; i < run.length; i++) L += hyp(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]);
          // (between buildings: the run touches a building at both ends; v1.4.76: or a building at one end and a street
          // corner at the other)
          const a = run[0],
            b = run[run.length - 1];
          // (a corner one, 15 to 80 m: a long plot like the one of San Antonio; the short ones were the gap between a house
          // drawn a little short and the corner, and 34 km of them came out: they wait for Jonay, foto_muros_esquina.py)
          const cn = a.corner || b.corner;
          if (L >= (cn ? 15 : 3) && L <= (cn ? 80 : 120) && (a.b || a.corner) && (b.b || b.corner) && (a.b || b.b)) {
            // (v1.4.82: an end beside a house set back goes on to its facade, 0,5 m into it)
            const pts = run.flatMap((p) => [p[0], p[1]]);
            if (a.b && a.bk > 0.5) pts.unshift(a[0] + a.nx * (a.bk + 0.5), a[1] + a.nz * (a.bk + 0.5));
            if (b.b && b.bk > 0.5) pts.push(b[0] + b.nx * (b.bk + 0.5), b[1] + b.nz * (b.bk + 0.5));
            out.push(['tapia', 2.5, '', pts]);
            if (window.__JETA_TEST && (a.corner || b.corner))
              (window.__solaresEsquina = window.__solaresEsquina || []).push([ri, a[0], a[1], b[0], b[1], L]);
          }
        }
        run = [];
      };
      for (let i = 0; i + 3 < c.length; i += 2) {
        const L = hyp(c[i + 2] - c[i], c[i + 3] - c[i + 1]);
        if (L < 0.5) continue;
        const ux = (c[i + 2] - c[i]) / L,
          uz = (c[i + 3] - c[i + 1]) / L,
          nx = -uz * sd,
          nz = ux * sd;
        for (let t = 0; t < L; t += 1.5) {
          const x = c[i] + ux * t + nx * d,
            z = c[i + 1] + uz * t + nz * d;
          const why = solarWhy(x, z, nx, nz, ri);
          if (why === 'D') {
            flush();
            corner = false;
            continue;
          }
          if (why === 'B') {
            if (run.length) {
              const q = [x, z];
              Object.assign(q, { b: true, bk: SOLAR_BK, nx, nz });
              run.push(q);
              flush();
            }
            const p = [x, z];
            Object.assign(p, { b: true, bk: SOLAR_BK, nx, nz });
            run = [p];
            corner = false;
            continue;
          }
          if (why) {
            // a side street or the carriageway of a junction: a corner (the run from a house ends here); paving or an
            // open area behind: no wall
            const isCorner = why === 'N' || why === 'C';
            if (isCorner && run.length >= 3 && run[0].b) {
              run[run.length - 1].corner = true;
              flush();
            }
            run = [];
            corner = isCorner;
            continue;
          }
          if (run.length && (run[0].b || run[0].corner)) run.push([x, z]);
          else if (!run.length && corner) {
            const p = [x, z];
            p.corner = true;
            run = [p];
          }
        }
        // (a run goes on round to the next piece of the way only through its shared point)
      }
      if (endsAtJunction && run.length >= 3 && run[0].b) {
        run[run.length - 1].corner = true;
        flush();
      }
      run = [];
    }
  });
  window.__solares = out.length; // (tests)
  return out;
}

// v1.0.5 (Jonay: «los muros no deberían dejar pasar entre muro y edificio»): a wall that stops next to a building (it was cut
// there, or the garden wall runs up to a house) goes on into it, past the 0.75 m the facade is drawn inside its plan
// iron railing: a bar on the left of each tile, a rail at the top and one near the bottom (alphaTest cuts the rest)
function railTex() {
  const cv = document.createElement('canvas');
  cv.width = 16;
  cv.height = 64;
  const x = cv.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, 3, 64);
  x.fillRect(0, 0, 16, 4);
  x.fillRect(0, 55, 16, 3);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 4;
  return t;
}
let WALL_BI = null;
function wallBuildingAt(x, z) {
  // DATA.B in 25 m cells (built once): inAnyBuilding goes through every building
  if (!WALL_BI) {
    WALL_BI = new Map();
    for (const b of DATA.B) {
      const c = b[6];
      if (!c || c.length < 6) continue;
      let x0 = 1e9,
        z0 = 1e9,
        x1 = -1e9,
        z1 = -1e9;
      for (let i = 0; i < c.length; i += 2) {
        x0 = Math.min(x0, c[i]);
        x1 = Math.max(x1, c[i]);
        z0 = Math.min(z0, c[i + 1]);
        z1 = Math.max(z1, c[i + 1]);
      }
      for (let i = Math.floor(x0 / 25); i <= Math.floor(x1 / 25); i++)
        for (let j = Math.floor(z0 / 25); j <= Math.floor(z1 / 25); j++) {
          const k = i * 100000 + j;
          let l = WALL_BI.get(k);
          if (!l) WALL_BI.set(k, (l = []));
          l.push(c);
        }
    }
  }
  const l = WALL_BI.get(Math.floor(x / 25) * 100000 + Math.floor(z / 25));
  if (!l) return false;
  for (const c of l) if (pip(x, z, c)) return true;
  return false;
}
function wallIntoBuildings(c) {
  const o = c.slice(),
    n = o.length;
  const grow = (ix, jx) => {
    // end point ix, the point before it jx
    const x = o[ix],
      z = o[ix + 1],
      dx = x - o[jx],
      dz = z - o[jx + 1],
      L = hyp(dx, dz);
    if (L < 0.05) return;
    for (let t = 0.25; t <= 2.5; t += 0.25)
      if (wallBuildingAt(x + (dx / L) * t, z + (dz / L) * t)) {
        o[ix] = x + (dx / L) * (t + 1);
        o[ix + 1] = z + (dz / L) * (t + 1);
        return;
      }
  };
  grow(0, 2);
  grow(n - 2, n - 4);
  return o;
}
const WALLS = { n: 0, km: 0, meshes: [] };
function buildWalls() {
  let { list, nt, KIND, MAT, COLS, CELLS } = buildWallsPart1();
  const { bucket, quad } = buildWallsPart2(CELLS);
  let km = 0,
    n = 0;
  list = wallsOffReserved(list); // v1.4.57: never on a hand-made house or before its door (05p_casas.js)
  const { pieces } = buildWallsPart3(list);
  for (const [kind, h, mat0, c0] of pieces) {
    const K = KIND[kind];
    if (!K || c0.length < 4) continue;
    const c = c0.slice();
    const H = h > 0.4 && h < 6 ? h : K[0],
      T = K[1],
      mat = K[2];
    const R = mulberry((Math.round(c[0] * 3) * 7919 + Math.round(c[1] * 3)) | 0);
    const pal = COLS[mat],
      col = pal ? pal[Math.floor(R() * pal.length)] : [1, 1, 1];
    const shade = (k) => col.map((v) => v * k);
    let run = 0;
    // v1.0.6 (Jonay: «tampoco debería haber huecos entre muros, deberían ser continuos»): mitred corners (each vertex offset
    // along the bisector, so the faces of two pieces meet) and the two ends pushed out half a thickness (where two walls of
    // the map meet they overlap instead of leaving a wedge)
    const nv = c.length / 2,
      off = [];
    for (let v = 0; v < nv; v++) {
      const nrm = (a, b) => {
        const dx = c[2 * b] - c[2 * a],
          dz = c[2 * b + 1] - c[2 * a + 1],
          L = hyp(dx, dz) || 1;
        return [-dz / L, dx / L];
      };
      const n1 = v > 0 ? nrm(v - 1, v) : null,
        n2 = v < nv - 1 ? nrm(v, v + 1) : null;
      if (!n1 || !n2) {
        const q = n1 || n2;
        off.push([(q[0] * T) / 2, (q[1] * T) / 2]);
        continue;
      }
      let mx = n1[0] + n2[0],
        mz = n1[1] + n2[1];
      const ml = hyp(mx, mz);
      if (ml < 0.2) {
        off.push([(n1[0] * T) / 2, (n1[1] * T) / 2]);
        continue;
      } // almost turning back: plain
      mx /= ml;
      mz /= ml;
      const cs = Math.max(0.35, mx * n1[0] + mz * n1[1]);
      off.push([(mx * T) / 2 / cs, (mz * T) / 2 / cs]);
    }
    if (T > 0.06 && nv >= 2)
      for (const [e, f] of [
        [0, 1],
        [nv - 1, nv - 2]
      ]) {
        const dx = c[2 * e] - c[2 * f],
          dz = c[2 * e + 1] - c[2 * f + 1],
          L = hyp(dx, dz) || 1;
        c[2 * e] += ((dx / L) * T) / 2;
        c[2 * e + 1] += ((dz / L) * T) / 2;
      }
    for (let i = 0; i + 3 < c.length; i += 2) {
      const ax = c[i],
        az = c[i + 1],
        bx = c[i + 2],
        bz = c[i + 3],
        L = hyp(bx - ax, bz - az);
      if (L < 0.05) continue;
      const oa = off[i / 2],
        ob = off[i / 2 + 1],
        k = Math.max(1, Math.ceil(L / 5));
      km += L; // pieces of up to 5 m following the ground
      const ground = Array.from({ length: k + 1 }, (_, j) => heightAt(lerp(ax, bx, j / k), lerp(az, bz, j / k)));
      const gmin = Math.min(...ground),
        gmax = Math.max(...ground);
      if (roadBarrierHit(ax, az, bx, bz, gmin - 0.85, gmax + H - 0.2, -0.5)) continue;
      const b = bucket(mat, ax, az);
      for (let j = 0; j < k; j++) {
        const t0_ = j / k,
          t1_ = (j + 1) / k;
        const x0 = ax + (bx - ax) * t0_,
          z0 = az + (bz - az) * t0_,
          x1 = ax + (bx - ax) * t1_,
          z1 = az + (bz - az) * t1_;
        const ox0 = oa[0] + (ob[0] - oa[0]) * t0_,
          oz0 = oa[1] + (ob[1] - oa[1]) * t0_,
          ox1 = oa[0] + (ob[0] - oa[0]) * t1_,
          oz1 = oa[1] + (ob[1] - oa[1]) * t1_;
        const g0 = ground[j],
          g1 = ground[j + 1];
        const y0 = g0 - 0.4,
          y1 = g1 - 0.4,
          t0 = g0 + H,
          t1 = g1 + H;
        if (mat === 'valla') {
          quad(b, [x0, g0 - 0.03, z0], [x1, g1 - 0.03, z1], [x1, t1, z1], [x0, t0, z0], col, [
            (run + (L * j) / k) / 0.13,
            (run + (L * (j + 1)) / k) / 0.13
          ]);
          continue;
        } // bars every 13 cm
        quad(b, [x0 + ox0, y0, z0 + oz0], [x1 + ox1, y1, z1 + oz1], [x1 + ox1, t1, z1 + oz1], [x0 + ox0, t0, z0 + oz0], shade(0.94)); // one side
        if (T > 0.06) {
          quad(b, [x1 - ox1, y1, z1 - oz1], [x0 - ox0, y0, z0 - oz0], [x0 - ox0, t0, z0 - oz0], [x1 - ox1, t1, z1 - oz1], shade(0.9)); // the other side
          quad(
            b,
            [x0 + ox0, t0, z0 + oz0],
            [x1 + ox1, t1, z1 + oz1],
            [x1 - ox1, t1, z1 - oz1],
            [x0 - ox0, t0, z0 - oz0],
            shade(mat === 'cal' ? 0.8 : 1)
          ); // the top
        }
      }
      if (T > 0.06)
        for (const [ex, ez, s, o, end] of [
          [ax, az, -1, oa, i === 0],
          [bx, bz, 1, ob, i + 4 >= c.length]
        ]) {
          if (!end) continue;
          const g = heightAt(ex, ez); // only the two ends of the wall get a face
          quad(
            b,
            [ex - o[0] * s, g - 0.4, ez - o[1] * s],
            [ex + o[0] * s, g - 0.4, ez + o[1] * s],
            [ex + o[0] * s, g + H, ez + o[1] * s],
            [ex - o[0] * s, g + H, ez - o[1] * s],
            shade(0.86)
          );
        }
      COL.addSeg(ax, az, bx, bz, gmin - 0.5, gmax + H, kind);
      run += L;
    }
    n++;
  }
  buildWallsPart4(CELLS, MAT);
  WALLS.n = n;
  WALLS.km = Math.round(km / 100) / 10;
  console.log('muros y vallas', n, 'tapias del inicio', nt, WALLS.km, 'km', CELLS.size, 'mallas');
  return n;
}
/** (v1.1.7, code quality) part of buildWalls */
function buildWallsPart4(CELLS, MAT) {
  for (const b of CELLS.values()) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, MAT[b.mat]);
    m.castShadow = b.mat !== 'valla';
    m.receiveShadow = true;
    m.userData.muros = true;
    scene.add(m);
    WALLS.meshes.push(m);
  }
}
/** (v1.1.7, code quality) part of buildWalls: v1.0.8 (Jonay: «aquí se choca el coche», Vía de Ronda X 378, Y −270): a wall of the map under a carriageway as the game */
function buildWallsPart3(list) {
  // v1.0.8 (Jonay: «aquí se choca el coche», Vía de Ronda X 378, Y −270): a wall of the map under a carriageway as the game
  // draws it (wider than in the OSM, or raised over the ground) is cut there; it collided unseen under the road
  const pieces = [];
  const simp = (r) => {
    const o = [r[0], r[1]];
    for (let k = 2; k + 3 < r.length + 2 && k < r.length - 2; k += 2) {
      const ax = o[o.length - 2],
        az = o[o.length - 1],
        bx = r[k],
        bz = r[k + 1],
        ex = r[k + 2],
        ez = r[k + 3];
      const L = hyp(ex - ax, ez - az) || 1;
      if (Math.abs((bx - ax) * (ez - az) - (bz - az) * (ex - ax)) / L > 0.12) o.push(bx, bz);
    }
    o.push(r[r.length - 2], r[r.length - 1]);
    return o;
  }; // back to the corners
  for (const w of list) {
    const [kind, h, mat0, raw] = w;
    if (raw.length < 4) continue;
    const c0 = wallIntoBuildings(raw);
    let run = [];
    const flush = () => {
      if (run.length >= 4) pieces.push([kind, h, mat0, simp(run)]);
      run = [];
    };
    for (let i = 0; i + 3 < c0.length; i += 2) {
      const ax = c0[i],
        az = c0[i + 1],
        bx = c0[i + 2],
        bz = c0[i + 3],
        L = hyp(bx - ax, bz - az),
        n = Math.max(1, Math.ceil(L / 0.4));
      for (let t = i ? 1 : 0; t <= n; t++) {
        const x = ax + ((bx - ax) * t) / n,
          z = az + ((bz - az) * t) / n;
        const ground = heightAt(x, z);
        const clearance = kind === 'hedge' ? 0.65 : 0.4;
        if (roadAtBarrier(x, z, ground - 1, ground + (h > 0.4 && h < 6 ? h : 2.6), clearance)) flush();
        else run.push(x, z);
      }
    }
    flush();
  }
  return { pieces };
}
/** (v1.1.7, code quality) part of buildWalls */
function buildWallsPart2(CELLS) {
  const CS = 300;
  const bucket = (mat, x, z) => {
    const k = mat + ':' + Math.floor(x / CS) + ',' + Math.floor(z / CS);
    let b = CELLS.get(k);
    if (!b) {
      b = { mat, p: [], c: [], uv: [] };
      CELLS.set(k, b);
    }
    return b;
  };
  const quad = (b, a1, a2, b2, b1, col, uv) => {
    b.p.push(...a1, ...a2, ...b2, ...a1, ...b2, ...b1);
    for (let i = 0; i < 6; i++) b.c.push(...col);
    const [u0, u1] = uv || [0, 0];
    b.uv.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1);
  };
  return { bucket, quad };
}
/** (v1.1.7, code quality) part of buildWalls: height (m above the ground), thickness, material */
function buildWallsPart1() {
  const list = (DATA.BW || []).slice();
  let nt = 0;
  try {
    const t = inicioTapias();
    nt = t.length;
    for (const w of t) list.push(w);
  } catch (e) {
    console.error('tapias', e);
  }
  try {
    for (const w of cascoSolares()) list.push(w); // v1.4.50
  } catch (e) {
    console.error('solares', e);
  }
  try {
    for (const w of recintosMuros()) list.push(w); // v1.4.52
  } catch (e) {
    console.error('recintos', e);
  }
  // height (m above the ground), thickness, material
  const KIND = {
    wall: [2.2, 0.3, 'cal'],
    tapia: [2.6, 0.3, 'cal'],
    city_wall: [3.2, 0.6, 'piedra'],
    retaining_wall: [1.1, 0.45, 'piedra'],
    fence: [1.8, 0.05, 'valla'],
    wire_fence: [1.6, 0.04, 'valla'],
    wood_fence: [1.3, 0.07, 'madera'],
    hedge: [1.4, 0.9, 'seto']
  };
  const MAT = {
    cal: plasterWorld(new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.95 }), 1, 0.95, 'cal', 2.4), // v1.4.1: whitewash (Poly Haven plaster)
    piedra: (() => {
      const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 1 });
      stoneWorld(m, false); // v1.4.0: stone walls with the photo of basalt (02_textures.js)
      return m;
    })(),
    valla: new THREE.MeshStandardMaterial({
      color: 0x343a36,
      roughness: 0.55,
      metalness: 0.5,
      map: railTex(),
      alphaTest: 0.5,
      side: THREE.DoubleSide
    }), // v1.0.6: iron bars and rails, not a see-through grey panel (Jonay: «¿esto qué es?»)
    madera: new THREE.MeshStandardMaterial({ color: 0x86663f, roughness: 0.9 }),
    seto: new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 1 })
  };
  const COLS = {
    cal: [
      [0.93, 0.91, 0.86],
      [0.95, 0.94, 0.9],
      [0.89, 0.85, 0.77],
      [0.92, 0.88, 0.8]
    ],
    piedra: [
      [0.42, 0.4, 0.38],
      [0.5, 0.47, 0.43],
      [0.36, 0.35, 0.34]
    ],
    seto: [
      [0.22, 0.38, 0.18],
      [0.26, 0.42, 0.2]
    ]
  };
  const CELLS = new Map();
  return { list, nt, KIND, MAT, COLS, CELLS };
}
