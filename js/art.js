/* Ilustraciones de papel generadas en SVG. Todo se dibuja por código para
   que el sitio no dependa de imágenes externas. */
(function () {
  const n = v => +v.toFixed(1);
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* ── símbolos y filtros compartidos ── */
  function defs() {
    let rose = '';
    for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; rose += `<circle cx="${n(10 * Math.cos(a))}" cy="${n(10 * Math.sin(a))}" r="9.6"/>`; }
    for (let i = 0; i < 5; i++) { const a = (i * 72 - 54) * Math.PI / 180; rose += `<circle cx="${n(5.2 * Math.cos(a))}" cy="${n(5.2 * Math.sin(a))}" r="7"/>`; }
    rose += '<circle r="5.6"/><path d="M-3 .5a3 3 0 1 1 3.2 2.8a4.6 4.6 0 0 1-5.2-5" fill="none"/>';
    let bloom = '';
    for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; bloom += `<circle cx="${n(2 * Math.cos(a))}" cy="${n(2 * Math.sin(a))}" r="1.9"/>`; }
    return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="wc" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="7" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="3.4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="ds" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.7" flood-color="#4a3826" flood-opacity=".4"/></filter>
<filter id="blur5" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
<linearGradient id="gSky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="320"><stop offset="0" stop-color="#f0e0d5"/><stop offset="1" stop-color="#f8eee1"/></linearGradient>
<linearGradient id="gSand" gradientUnits="userSpaceOnUse" x1="0" y1="318" x2="0" y2="900"><stop offset="0" stop-color="#e9d8bd"/><stop offset="1" stop-color="#f4e9d7"/></linearGradient>
<g id="rose" fill="var(--rf,#fbf7f0)" stroke="var(--rs,#a5a192)" stroke-width=".7">${rose}</g>
<g id="leaf"><path d="M0 0C4-5.6 11-6 16 0C11 6 4 5.6 0 0Z" fill="var(--lf,#9ca88f)" stroke="var(--ls,#75826c)" stroke-width=".6"/><path d="M1.5 0H13.5" fill="none" stroke="var(--ls,#75826c)" stroke-width=".4"/></g>
<g id="bloom" fill="#fdfaf4" stroke="#b9b6a4" stroke-width=".3">${bloom}<circle r="1" fill="#e6dcb8" stroke="none"/></g>
</defs></svg>`;
  }

  /* ── enredadera sobre una curva de Bézier ── */
  function cub(p, t) {
    const u = 1 - t, f = i => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i];
    const d = i => 3 * u * u * (p[1][i] - p[0][i]) + 6 * u * t * (p[2][i] - p[1][i]) + 3 * t * t * (p[3][i] - p[2][i]);
    return [f(0), f(1), Math.atan2(d(1), d(0)) * 180 / Math.PI];
  }
  const mirror = p => p.map(([x, y]) => [400 - x, y]);
  function vine(p, o = {}) {
    const { leaves = 8, s = 1, from = .08, to = .97, roses = [], w = 1.3 } = o;
    let out = `<path class="stem" pathLength="1" fill="none" stroke="var(--st,#75826c)" stroke-width="${w}" stroke-linecap="round" d="M${p[0]}C${p[1]} ${p[2]} ${p[3]}"/>`;
    for (let i = 0; i < leaves; i++) {
      const t = from + (to - from) * i / Math.max(1, leaves - 1), [x, y, a] = cub(p, t), side = i % 2 ? 1 : -1;
      out += `<use href="#leaf" class="lf" style="--i:${i}" transform="translate(${n(x)} ${n(y)}) rotate(${n(a + side * 50)}) scale(${n(s * (1.05 + .22 * ((i * 7) % 3)))})"/>`;
    }
    roses.forEach(([t, sc, rot = 0]) => {
      const [x, y] = cub(p, t);
      out += `<use href="#rose" class="rs" style="--i:${Math.round(t * leaves)}" transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${sc})"/>`;
    });
    return out;
  }
  /* ramillete: rosas con hojas alrededor */
  function posy(x, y, sc, r, i = 0) {
    let o = '';
    for (let k = 0; k < 4; k++) o += `<use href="#leaf" class="lf" style="--i:${i}" transform="translate(${n(x)} ${n(y)}) rotate(${n(k * 90 + r() * 70)}) scale(${n(sc * 1.25)})"/>`;
    return o + `<use href="#rose" class="rs" style="--i:${i}" transform="translate(${n(x)} ${n(y)}) rotate(${n(r() * 72)}) scale(${sc})"/>`;
  }

  /* ── marco ovalado con volutas ── */
  function frame(cx, cy, rx, ry) {
    const e = (w, c, d = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx + d}" ry="${ry + d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
    const vol = 'M-5-1C-15-17-41-15-43-1C-44 9-33 13-28 7C-25 3-29-2-33 1';
    const curl = `<g fill="none" stroke-linecap="round"><path d="${vol}" stroke="#c9c1b5" stroke-width="7.5"/><path d="${vol}" stroke="#f7f3ed" stroke-width="4.6"/>
<g transform="scale(-1 1)"><path d="${vol}" stroke="#c9c1b5" stroke-width="7.5"/><path d="${vol}" stroke="#f7f3ed" stroke-width="4.6"/></g></g>
<ellipse cy="-4" rx="7" ry="10" fill="#f6f2eb" stroke="#b8b0a3" stroke-width="1"/><ellipse cy="-4" rx="3.2" ry="5.6" fill="#ddd6cb"/>`;
    return `<g filter="url(#ds)">${e(29, '#cbc3b7')}${e(24.5, '#f5f1ea')}${e(14, '#d6cfc3')}${e(9, '#fcfaf6')}${e(1.2, '#d9d2c7')}
<g transform="translate(${cx} ${cy - ry - 3}) scale(1.35)">${curl}</g><g transform="translate(${cx} ${cy + ry + 3}) scale(1.35 -1.35)">${curl}</g></g>
${e(.6, '#a79f91', 14.5)}${e(.6, '#a79f91', -14.5)}`;
  }

  /* ── la casona y su jardín (lienzo de 400 × 900) ── */
  function sceneInner() {
    const r = rng(11);
    let o = '<rect x="-10" y="-10" width="420" height="340" fill="url(#gSky)"/><rect x="-10" y="318" width="420" height="620" fill="url(#gSand)"/>';
    // arboleda del fondo
    [[30, 285, 46, 40, '#b6c2a2'], [76, 292, 30, 30, '#a3b18f'], [6, 272, 28, 48, '#95a784'], [370, 285, 46, 40, '#b6c2a2'], [324, 292, 30, 30, '#a3b18f'], [394, 272, 28, 48, '#95a784'],
      [52, 264, 7, 42, '#7e9173'], [348, 264, 7, 42, '#7e9173'], [22, 276, 6, 34, '#889a7b'], [378, 276, 6, 34, '#889a7b']]
      .forEach(([x, y, rx, ry, c]) => { o += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`; });
    // fachada
    let b = '<path d="M78 207L88 187H312L322 207Z" fill="#a9aea8"/><rect x="110" y="176" width="8" height="13" fill="#dccfba"/><rect x="282" y="176" width="8" height="13" fill="#dccfba"/>';
    b += '<rect x="78" y="207" width="244" height="108" fill="#eadfcd"/><rect x="78" y="207" width="40" height="108" fill="#f0e7d7"/><rect x="282" y="207" width="40" height="108" fill="#f0e7d7"/>';
    b += '<path d="M158 197L166 171H234L242 197Z" fill="#9ea49e"/><rect x="162" y="196" width="76" height="119" fill="#f1e8d9"/><path d="M157 197L200 176L243 197Z" fill="#ece2d1"/><circle cx="200" cy="189" r="3.6" fill="#8f9d9e"/>';
    const cols = [90, 106, 130, 148, 174, 187, 213, 226, 252, 270, 294, 310];
    [[214, 20], [250, 20], [286, 22]].forEach(([y, h], f) => {
      (f < 2 ? cols.concat(200) : cols).forEach(x => {
        b += `<rect x="${x - 7.2}" y="${y}" width="3" height="${h}" fill="#a9bab6"/><rect x="${x + 4.2}" y="${y}" width="3" height="${h}" fill="#a9bab6"/><rect x="${x - 3.6}" y="${y}" width="7.2" height="${h}" fill="#87979a"/><path d="M${x} ${y}v${h}M${x - 3.6} ${y + h / 2}h7.2" stroke="#f3eee4" stroke-width=".5" stroke-opacity="1"/>`;
      });
    });
    b += '<path d="M78 207H322M78 243H322M78 279H322" stroke="#c4b59d" stroke-width="1.3" stroke-opacity="1" fill="none"/>';
    b += '<path d="M192.5 315V297A7.5 7.5 0 0 1 207.5 297V315Z" fill="#7d8b8a"/>';
    b += '<rect x="58" y="314" width="284" height="9" fill="#e3d6c1"/><path d="M60 310H184M216 310H340" stroke="#f6efe2" stroke-width="6" stroke-dasharray="1.6 2.4" stroke-opacity="1"/><path d="M58 306.5H185M215 306.5H342" stroke="#d6c8b2" stroke-width="1.4" stroke-opacity="1"/>';
    b += '<path d="M186 323L181 334H219L214 323Z" fill="#eadec9"/>';
    o += `<g stroke="#85755f" stroke-width=".5" stroke-opacity=".6">${b}</g>`;
    // arco de flores al fondo del sendero
    o += '<path d="M190 342V328A10 10 0 0 1 210 328V342" fill="none" stroke="#8fa873" stroke-width="3.4"/>';
    for (let i = 0; i < 12; i++) { const a = Math.PI * (1 + i / 11); o += `<circle cx="${n(200 + 10 * Math.cos(a))}" cy="${n(328 + 10 * Math.sin(a))}" r="1.3" fill="#fdfaf4"/>`; }
    // parterres en perspectiva (punto de fuga 200,300)
    const side = sg => {
      const X = (m, y) => n(200 - sg * m * (y - 300));
      let s = '';
      [[345, 470, 5, 7], [500, 660, 8, 12]].forEach(([y0, y1, w, face], k) => {
        const mi = .26 + k * .01, mo = 1.15;
        const q = `${X(mi, y0)} ${y0} ${X(mo, y0)} ${y0} ${X(mo, y1)} ${y1} ${X(mi, y1)} ${y1}`;
        if (face) s += `<polygon points="${X(mo, y1)} ${y1} ${X(mi, y1)} ${y1} ${X(mi, y1)} ${y1 + face} ${X(mo, y1)} ${y1 + face}" fill="#7d946c"/>`;
        s += `<polygon points="${q}" fill="#ccd6ae" stroke="#94aa7e" stroke-width="${w}" stroke-linejoin="round"/>`;
        const cx = (X(mi, (y0 + y1) / 2) + X(mo, (y0 + y1) / 2)) / 2, cy = (y0 + y1) / 2, sc = 1 + k * .9;
        if (Math.abs(cx - 200) < 230) s += `<ellipse cx="${n(cx)}" cy="${cy}" rx="${24 * sc}" ry="${8 * sc}" fill="#b3c294" stroke="#94aa7e" stroke-width="${1.5 * sc}"/><ellipse cx="${n(cx)}" cy="${n(cy - 5 * sc)}" rx="${8 * sc}" ry="${9 * sc}" fill="#88a074"/>`;
      });
      // rosales que bordean el sendero
      [352, 372, 398, 432, 520, 576, 640].forEach(y => {
        const sc = (y - 300) / 150 + .35, x = 200 - sg * (.19 * (y - 300) + 5 * sc);
        s += `<ellipse cx="${n(x)}" cy="${y}" rx="${n(6.5 * sc)}" ry="${n(5 * sc)}" fill="#93a97c"/>`;
        for (let i = 0; i < 6; i++) s += `<circle cx="${n(x + (r() - .5) * 10 * sc)}" cy="${n(y + (r() - .6) * 7 * sc)}" r="${n(1.25 * sc)}" fill="#fdfaf4"/>`;
      });
      return s;
    };
    return o + side(1) + side(-1);
  }
  const couple = `<g transform="translate(203 486) scale(1.2)">
<ellipse cx="-5" cy="1.5" rx="24" ry="3" fill="#a8946f" opacity=".35"/>
<path d="M-8-42C-14-37-16-23-18-8C-13-18-9-29-5-40Z" fill="#fff" opacity=".75"/>
<path d="M-10.5-34L-5.5-34L-6-26C-3-16-1-6 0 0L-19 0C-24 1-29 3-34 3C-27 0-22-3-19-8C-15-15-11-22-10-26Z" fill="#fcf9f4" stroke="#b5ad9e" stroke-width=".5"/>
<circle cx="-8" cy="-39.5" r="3.3" fill="#6b5443"/>
<path d="M2-36H12L13-17H1Z" fill="#59625a"/><path d="M2-17H12.6L11.6 0H8L7.2-13L6.2 0H2.8Z" fill="#4b534c"/>
<circle cx="7" cy="-40.8" r="3.3" fill="#4f4338"/>
<path d="M-5.5-33L-2.5-22L2-33" fill="none" stroke="#59625a" stroke-width="1.6" stroke-linecap="round"/></g>`;

  const svg = (vb, body, attr = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${attr}>${body}</svg>`;

  const ART = {
    defs,
    scene: H => svg(`0 0 400 ${H}`, `<g filter="url(#wc)">${sceneInner()}</g>`, 'preserveAspectRatio="xMidYMid slice" aria-hidden="true"') +
      svg(`0 0 400 ${H}`, couple, 'class="couple-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true"'),

    WIN: { cy: 262, rx: 136, ry: 104 },
    hole(H) {
      const { cy, rx, ry } = ART.WIN;
      return 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 ${H}' preserveAspectRatio='xMidYMid slice'><path fill-rule='evenodd' d='M-60-60H460V${H + 60}H-60ZM${200 - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z'/></svg>`) + '")';
    },
    cover(H, c) {
      const { cy, rx, ry } = ART.WIN, r = rng(5), b = H;
      let o = `<rect x="15" y="15" width="370" height="${H - 30}" fill="none" stroke="#fff" stroke-opacity=".85"/><rect x="14.2" y="14.2" width="370" height="${H - 30}" fill="none" stroke="#a88f78" stroke-opacity=".45" stroke-width=".6"/>`;
      o += `<clipPath id="cvHole"><ellipse cx="200" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#cvHole)"><ellipse cx="200" cy="${cy + 4}" rx="${rx}" ry="${ry}" fill="none" stroke="#2e2113" stroke-opacity=".55" stroke-width="16" filter="url(#blur5)"/></g>`;
      o += frame(200, cy, rx, ry);
      o += vine([[394, b - 40], [356, b - 150], [392, b - 260], [350, b - 372]], { leaves: 12, roses: [[.42, .62, 20], [.8, .5]] });
      o += vine([[372, b - 196], [350, b - 220], [336, b - 252], [342, b - 290]], { leaves: 5, s: .85, roses: [[1, .4]] });
      o += vine([[6, b - 30], [46, b - 180], [-8, b - 300], [28, b - 430]], { leaves: 13, roses: [[.55, .52, 40], [.97, .36]] });
      o += vine([[22, b - 150], [48, b - 176], [60, b - 214], [50, b - 250]], { leaves: 5, s: .85, roses: [[1, .42]] });
      o += vine([[366, b - 96], [336, b - 110], [320, b - 136], [326, b - 168]], { leaves: 5, s: .85, roses: [[1, .46, 20]] });
      [[18, 26, 1.15], [56, 18, .9], [98, 24, 1.05], [142, 16, .78], [258, 16, .78], [300, 24, 1.05], [344, 18, .95], [384, 28, 1.2]]
        .forEach(([x, dy, sc]) => { o += posy(x, b - dy, sc, r); });
      o += `<g class="cover-text"><text class="t-it" x="200" y="${cy + 190}" font-size="18">Estás invitado</text>
<text x="200" y="${cy + 240}" font-size="46" letter-spacing="2">${esc(c.a[0])} <tspan class="t-it" font-size="34">&amp;</tspan> ${esc(c.b[0])}</text>
<text class="t-caps cover-tap" x="200" y="${cy + 286}" font-size="9.5">Toca para abrir</text></g>`;
      return svg(`0 0 400 ${H}`, o, 'preserveAspectRatio="xMidYMid slice" aria-hidden="true"');
    },

    hedge(seed = 3) {
      const r = rng(seed);
      const layer = (y0, y1, amp, fill) => {
        let d = `M-8 ${y0}`, x = -8, ws = [];
        while (x < 408) { const w = 9 + r() * 10; d += `q${n(w / 2)} ${n(-amp * (.5 + r()))} ${n(w)} 0`; x += w; }
        d += `V${y1}`;
        while (x > -8) { const w = 9 + r() * 10; d += `q${n(-w / 2)} ${n(amp * (.5 + r()))} ${n(-w)} 0`; x -= w; }
        return `<path d="${d}Z" fill="${fill}"/>`;
      };
      let o = layer(12, 50, 7, '#8b997d') + layer(19, 45, 6, '#a4b094');
      for (let i = 0; i < 20; i++) o += `<use href="#bloom" transform="translate(${n(8 + i * 20 + r() * 10)} ${n(18 + r() * 28)}) scale(${n(.8 + r() * .5)})"/>`;
      return svg('0 0 400 62', o, 'aria-hidden="true"');
    },

    lace() {
      let o = '';
      for (let i = 0; i < 5; i++) {
        o += `<g transform="translate(${i * 80} 0)">${vine([[40, 22], [52, 6], [66, 10], [78, 22]], { leaves: 4, s: .6, w: 1.4 })}${vine([[40, 22], [28, 38], [14, 34], [2, 22]], { leaves: 4, s: .6, w: 1.4 })}<use href="#rose" transform="translate(40 22) scale(.5)"/></g>`;
      }
      return svg('0 0 400 44', `<g class="emboss paper-tone" style="--tone:#fbf3ea">${o}</g>`, 'aria-hidden="true"');
    },

    countdown(c) {
      const r = rng(9), cx = 200, cy = 190;
      let leaves = '', roses = '';
      for (let i = 0; i < 26; i++) {
        const a = i / 26 * Math.PI * 2, x = cx + 90 * Math.cos(a), y = cy + 90 * Math.sin(a), deg = a * 180 / Math.PI;
        leaves += `<use href="#leaf" transform="translate(${n(x)} ${n(y)}) rotate(${n(deg + 60 + r() * 30)}) scale(1.1)"/><use href="#leaf" transform="translate(${n(x)} ${n(y)}) rotate(${n(deg - 120 - r() * 30)}) scale(.95)"/>`;
      }
      for (let i = 0; i < 13; i++) {
        const a = (i / 13 + .02) * Math.PI * 2, R = 86 + (i % 2) * 5;
        roses += `<use href="#rose" transform="translate(${n(cx + R * Math.cos(a))} ${n(cy + R * Math.sin(a))}) rotate(${n(r() * 72)}) scale(${i % 2 ? .62 : .9})"/>`;
      }
      const medal = (x, y, id, lab, i) => `<g class="medal" style="--i:${i}"><g filter="url(#ds)"><circle cx="${x}" cy="${y}" r="31" fill="#f6efe2"/></g><circle cx="${x}" cy="${y}" r="31" fill="none" stroke="#b8b29f" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="27.5" fill="none" stroke="#c9c3b1" stroke-width=".5"/>
<text id="${id}" class="cd-num" x="${x}" y="${y + 5}">00</text><text class="cd-lab t-soft" x="${x}" y="${y + 16}">${lab}</text></g>`;
      const o = `<g filter="url(#ds)">${leaves}</g><g filter="url(#ds)"><circle cx="${cx}" cy="${cy}" r="76" fill="#f6efe2"/></g>
<circle cx="${cx}" cy="${cy}" r="70" fill="none" stroke="#c9c3b1" stroke-width=".6"/><g filter="url(#ds)">${roses}</g>
<text class="t-caps" x="${cx}" y="${cy - 18}" font-size="10.5">${esc(c.dateLabel)}</text>
<text class="t-it" x="${cx}" y="${cy + 6}" font-size="16">${esc(c.countdownLine[0])}</text><text class="t-it" x="${cx}" y="${cy + 25}" font-size="16">${esc(c.countdownLine[1])}</text>
${medal(72, 78, 'cdD', 'días', 0)}${medal(328, 78, 'cdH', 'horas', 1)}${medal(72, 302, 'cdM', 'minutos', 2)}${medal(328, 302, 'cdS', 'segundos', 3)}`;
      return svg('0 0 400 380', o, 'role="img" aria-label="Cuenta regresiva"');
    },

    garland() {
      const r = rng(21);
      let o = vine([[100, 40], [70, 34], [40, 44], [14, 62]], { leaves: 7, s: .9 }) + vine([[100, 40], [130, 34], [160, 44], [186, 62]], { leaves: 7, s: .9 });
      o += posy(66, 40, .7, r) + posy(134, 40, .7, r) + posy(100, 34, 1.05, r);
      return svg('0 0 200 70', o, 'aria-hidden="true"');
    },

    stairs(c) {
      let o = '<clipPath id="stClip"><path d="M46 440V210A154 154 0 0 1 354 210V440Z"/></clipPath>';
      o += '<path d="M46 440V210A154 154 0 0 1 354 210V440Z" fill="#f8eee6"/>';
      let inside = '';
      // guirnalda con moño
      inside += `<g filter="url(#ds)">${vine([[112, 132], [150, 172], [250, 172], [288, 132]], { leaves: 14, s: .7 })}${vine([[112, 132], [96, 150], [84, 176], [80, 204]], { leaves: 5, s: .6 })}${vine([[288, 132], [304, 150], [316, 176], [320, 204]], { leaves: 5, s: .6 })}
<g fill="#fbf6ef" stroke="#c4b6a6" stroke-width=".6"><path d="M200 160C188 148 176 152 178 161C180 170 192 168 200 160Z"/><path d="M200 160C212 148 224 152 222 161C220 170 208 168 200 160Z"/><path d="M198 161L190 182L196 178L199 164ZM202 161L210 182L204 178L201 164Z"/><circle cx="200" cy="160" r="2.6"/></g></g>`;
      // escalones
      const hw = i => 56 + i * 15, Y = i => 250 + i * 27;
      let steps = '';
      for (let i = 0; i < 7; i++) {
        const y = Y(i), w = hw(i), s = c.story[(i - 1) / 2];
        steps += `<polygon points="${200 - w + 9} ${y - 8} ${200 + w - 9} ${y - 8} ${200 + w} ${y} ${200 - w} ${y}" fill="#fdf8f2"/>`;
        const riser = `<rect x="${200 - w}" y="${y}" width="${2 * w}" height="19" fill="#f1e3d8"/><path d="M${200 - w} ${y}H${200 + w}" stroke="#c8b6a5" stroke-width=".8"/>`;
        steps += (i % 2 && s) ? `<g class="step" data-i="${(i - 1) / 2}" role="button" tabindex="0" aria-label="${esc(s.year)}">${riser}<text x="200" y="${y + 14.5}">${esc(s.year)}</text></g>` : riser;
      }
      inside += steps;
      // barandas
      const rail = sg => {
        const X = v => 200 + sg * v;
        let s = '';
        for (let i = 0; i < 7; i++) s += `<path d="M${X(hw(i) - 3)} ${Y(i) + 2}V${Y(i) - 30}" stroke="#fbf6ef" stroke-width="2.2"/>`;
        s += `<path d="M${X(hw(0) - 3)} ${Y(0) - 32}L${X(hw(6) + 6)} ${Y(6) - 24}" stroke="#fbf6ef" stroke-width="4.5" stroke-linecap="round" fill="none"/>`;
        s += `<rect x="${X(hw(0) - 3) - 5}" y="${Y(0) - 46}" width="10" height="50" rx="1.5" fill="#fbf6ef"/>`;
        return s;
      };
      inside += `<g class="emboss">${rail(1)}${rail(-1)}</g>`;
      const r = rng(4);
      inside += `<g filter="url(#ds)">${posy(200 - hw(0) + 3, Y(0) - 52, .62, r)}${posy(200 + hw(0) - 3, Y(0) - 52, .62, r)}</g>`;
      o += `<g clip-path="url(#stClip)">${inside}</g>`;
      o += '<g class="emboss" fill="none"><path d="M40 440V210A160 160 0 0 1 360 210V440" stroke="#fbf4ec" stroke-width="10"/><path d="M34 440V210A166 166 0 0 1 366 210V440M46 440V210A154 154 0 0 1 354 210V440" stroke="#cdbdae" stroke-width=".7" style="filter:none"/></g>';
      return svg('0 0 400 440', o, 'role="group" aria-label="Nuestra historia"');
    },

    venue(c) {
      const cx = 200, cy = 132, { rx, ry } = ART.WIN, r = rng(31);
      const sceneSvg = svg('0 0 400 500', `<clipPath id="vnClip"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#vnClip)"><rect x="40" y="10" width="320" height="250" fill="#f6ecdf"/><g filter="url(#wc)" transform="translate(0 ${cy - ART.WIN.cy})">${sceneInner()}</g></g>`, 'class="venue-scene" aria-hidden="true"');
      let o = `<g clip-path="url(#vnClip)"><ellipse cx="${cx}" cy="${cy + 4}" rx="${rx}" ry="${ry}" fill="none" stroke="#2e2113" stroke-opacity=".5" stroke-width="16" filter="url(#blur5)"/></g>` + frame(cx, cy, rx, ry);
      const L = [[62, 214], [14, 280], [58, 370], [48, 446]];
      let g = vine(L, { leaves: 12, roses: [[.3, .5, 10], [.68, .42]] }) + vine(mirror(L), { leaves: 12, roses: [[.3, .5, 30], [.68, .42]] });
      [58, 92, 128, 164, 200, 236, 272, 308, 342].forEach((x, i) => { g += posy(x, 446 + 22 * Math.sin(Math.PI * (x - 58) / 284), i % 2 ? .72 : 1, r, 12 + i); });
      o += `<g class="grow">${g}</g>`;
      o += `<g class="venue-words"><text class="t-caps t-soft" x="200" y="296" font-size="7.5">Ceremonia y celebración</text>
<text class="venue-name" x="200" y="332">${esc(c.venue.name)}</text><text class="t-it t-soft" x="200" y="356" font-size="15">${esc(c.venue.time)}</text><text class="t-it" x="200" y="378" font-size="15">${esc(c.venue.place)}</text></g>`;
      return sceneSvg + svg('0 0 400 500', o, `role="img" aria-label="${esc(c.venue.name)}"`);
    },

    signpost(c) {
      const lines = (t, x, y) => Array.isArray(t)
        ? t.map((l, i) => `<text class="t-caps" x="${x}" y="${y - 5.5 + i * 12}">${esc(l)}</text>`).join('')
        : `<text class="t-caps" x="${x}" y="${y}">${esc(t)}</text>`;
      const signL = (y, t, i) => `<g class="sign sign--l" style="--i:${i}"><g filter="url(#ds)"><path d="M76 ${y}H190V${y + 42}H76L56 ${y + 21}Z" fill="#9dab8f"/></g><path d="M79 ${y + 4}H186V${y + 38}H79L62.5 ${y + 21}Z" fill="none" stroke="#e1e7d4" stroke-width=".7"/>${lines(t, 128, y + 24.5)}</g>`;
      const signR = (y, t, i) => `<g class="sign sign--r" style="--i:${i}"><g filter="url(#ds)"><path d="M210 ${y}H324L344 ${y + 21}L324 ${y + 42}H210Z" fill="#9dab8f"/></g><path d="M214 ${y + 4}H321L337.5 ${y + 21}L321 ${y + 38}H214Z" fill="none" stroke="#e1e7d4" stroke-width=".7"/>${lines(t, 271, y + 24.5)}</g>`;
      const sc = 'M192 112C176 112 164 104 160 95C157 88 164 84 168 88C171 91 168 95 165 94';
      let o = `<g class="emboss" fill="#f8f0e5"><rect x="192" y="68" width="16" height="306" rx="2"/><rect x="186" y="64" width="28" height="7" rx="2"/><circle cx="200" cy="54" r="7.5"/><path d="M200 34L203 48H197Z"/>
<rect x="146" y="89" width="108" height="5" rx="2.5"/><g fill="none" stroke="#f8f0e5" stroke-width="3.4" stroke-linecap="round"><path d="${sc}"/><path d="${sc}" transform="translate(400 0) scale(-1 1)"/></g>
<path d="M186 372H214L223 402H177Z"/><rect x="168" y="401" width="64" height="9" rx="2"/></g>`;
      o += signL(122, c.travel[0].sign, 0) + signR(172, c.travel[2].sign, 1) + signL(226, c.travel[1].sign, 2);
      o += `<g filter="url(#ds)">${vine([[196, 398], [232, 340], [170, 296], [204, 276]], { leaves: 10, roses: [[.2, .62], [.5, .8, 30], [.78, .55]] })}
<g fill="#fbf6ef" stroke="#c9bba9" stroke-width=".6"><path d="M200 356C186 342 172 348 175 358C178 368 192 364 200 356Z"/><path d="M200 356C214 342 228 348 225 358C222 368 208 364 200 356Z"/><path d="M198 357L188 384L196 378L199 361ZM202 357L212 384L204 378L201 361Z"/><circle cx="200" cy="356" r="3"/></g></g>`;
      return svg('0 0 400 420', o, 'role="img" aria-label="Cartel de caminos"');
    },

    tower(c) {
      const r = rng(13);
      let roof = '<path d="M200 30C214 62 250 108 290 140H110C150 108 186 62 200 30Z" fill="#a3af94" stroke="#87957b" stroke-width=".8"/>';
      [58, 80, 102, 124].forEach(y => {
        const hw = (y - 30) * .78, k = Math.round(hw / 7), w = 2 * hw / k;
        let d = `M${n(200 - hw)} ${y}`; for (let i = 0; i < k; i++) d += `q${n(w / 2)} 6 ${n(w)} 0`;
        roof += `<path d="${d}" fill="none" stroke="#87957b" stroke-width=".7"/>`;
      });
      const dove = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-8 0C-6-6 3-7 6-2L10-5L8 1C6 5-4 5-8 0Z"/><circle cx="6.5" cy="-4.5" r="2.6"/></g>`;
      let o = `<g filter="url(#ds)">${roof}</g><g class="emboss" fill="#fbf4ea"><circle cx="200" cy="25" r="4.5"/>${dove(152, 131, 1)}${dove(250, 131, -1)}</g>`;
      o += '<g class="emboss"><rect x="128" y="146" width="144" height="268" fill="#f8ecdf"/><rect x="104" y="138" width="192" height="9" rx="3" fill="#fbf4ea"/><rect x="116" y="412" width="168" height="10" rx="2" fill="#fbf4ea"/></g>';
      o += '<path d="M134 152V408M266 152V408" stroke="#d9c4ae" stroke-width=".7"/>';
      o += '<g filter="url(#ds)"><rect x="144" y="172" width="112" height="150" rx="12" fill="#fcf6ee"/></g><rect x="148.5" y="176.5" width="103" height="141" rx="9" fill="none" stroke="#cdbba8" stroke-width=".7"/>';
      o += '<g class="emboss" fill="none" stroke="#fbf4ea" stroke-width="2.6" stroke-linecap="round"><path d="M200 170C192 160 180 162 181 169C182 174 188 174 189 170"/><path d="M200 170C208 160 220 162 219 169C218 174 212 174 211 170"/></g>';
      c.stayIntro.forEach((l, i) => { o += `<text class="t-it" x="200" y="${216 + i * 21}" font-size="14.5">${esc(l)}</text>`; });
      o += '<path d="M185 412V366A15 15 0 0 1 215 366V412Z" fill="#dcc2a4" stroke="#b79b7d" stroke-width=".8"/><path d="M188 412V367A12 12 0 0 1 212 367" fill="none" stroke="#8a6c4e" stroke-opacity=".45" stroke-width="3"/><path d="M181 412V366A19 19 0 0 1 219 366V412" fill="none" stroke="#fbf4ea" stroke-width="3.4" class="emboss"/>';
      o += `<g filter="url(#ds)">${vine([[126, 414], [112, 370], [134, 330], [122, 286]], { leaves: 8, s: .8 })}${vine([[274, 414], [288, 370], [266, 330], [278, 286]], { leaves: 8, s: .8 })}
${posy(120, 408, .95, r)}${posy(146, 414, .7, r)}${posy(280, 408, .95, r)}${posy(254, 414, .7, r)}${posy(166, 418, .5, r)}${posy(234, 418, .5, r)}</g>`;
      return svg('84 12 232 420', o, 'role="img" aria-label="Dónde hospedarse"');
    },

    monogram(c) {
      const r = rng(17);
      let o = vine([[200, 118], [150, 132], [100, 122], [62, 96]], { leaves: 9, s: .8 }) + vine([[200, 118], [250, 132], [300, 122], [338, 96]], { leaves: 9, s: .8 });
      o += posy(200, 118, .9, r) + posy(150, 126, .6, r) + posy(250, 126, .6, r);
      o += `<text x="200" y="70" font-size="40" letter-spacing="2">${esc(c.a[0])} <tspan class="t-it" font-size="30">&amp;</tspan> ${esc(c.b[0])}</text><text class="t-caps" x="200" y="168" font-size="10">${esc(c.dateLabel)}</text>`;
      return svg('0 0 400 184', o, 'aria-hidden="true"');
    }
  };
  window.ART = ART;
})();
