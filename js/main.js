(() => {
  const C = window.INVITE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const tramo = (t, a, b) => lim((t - a) / (b - a));
  const suave = t => t * t * (3 - 2 * t);
  const DPR = Math.min(2.5, window.devicePixelRatio || 1);
  const IMG = 'assets/img/';
  const cargar = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  /* ───── Textos ───── */
  document.title = `${C.a} & ${C.b} · Invitación de boda`;
  const mono = `${esc(C.a[0])} <em>&amp;</em> ${esc(C.b[0])}`;
  $('#portadaTexto').innerHTML = `<p>Estás invitado</p><b>${mono}</b><small>Toca para abrir</small>`;
  const linea = (l, i) => l.replace('>', ` style="--i:${i}">`);
  $('#nombres').innerHTML = ['<p>Junto a sus familias</p>', `<h1>${esc(C.a)}</h1>`, '<p class="y">y</p>', `<h1>${esc(C.b)}</h1>`, '<p>los invitan a celebrar su boda</p>',
    `<p class="fecha">${esc(C.dateLong)}<br>${esc(C.venue.place)}</p>`].map(l => l.includes('class="') ? l.replace(' class', ' style="--i:5" class') : l).map((l, i) => l.includes('--i') ? l.replace(/--i:\d/, '--i:' + i) : linea(l, i)).join('');
  $('#coronaTexto').innerHTML = `<b>${esc(C.dateLabel)}</b>${C.countdownLine.map(l => `<span>${esc(l)}</span>`).join('')}`;
  $('#medallas').innerHTML = ['Días', 'Horas', 'Minutos', 'Segundos'].map((l, i) => `<div class="medalla" style="--i:${i}"><b>00</b><small>${l}</small></div>`).join('');
  $('#programa').innerHTML = C.schedule.map(s => `<li data-ver="tinta"><time>${esc(s.time)}</time><b>${esc(s.title)}</b><span>${esc(s.note)}</span></li>`).join('');
  $('#lugarNombre').innerHTML = [`<small>Ceremonia y celebración</small>`, `<b>${esc(C.venue.name)}</b>`, `<span>${esc(C.venue.time)}</span>`, `<span>${esc(C.venue.place)}</span>`].map(linea).join('');
  $('#acuarela').setAttribute('aria-label', C.venue.name);
  $('#lugarTexto').textContent = C.venue.text;
  $('#mapa').href = C.venue.map;
  $('#llegarIntro').textContent = C.travelIntro;
  $('#letreros').innerHTML = C.travel.map((t, i) => `<a class="letrero ${i % 2 ? 'd' : 'i'}" href="#ruta${i}" style="--n:${i};top:${19 + i * 17}cqw"><span>${[].concat(t.sign).map(esc).join('<br>')}</span></a>`).join('');
  $('#llegarLista').innerHTML = C.travel.map((t, i) => `<div id="ruta${i}" data-ver="tinta"><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join('');
  $('#torreTexto').innerHTML = C.stayIntro.map(l => `<span>${esc(l)}</span>`).join('');
  $('#hospedajeLista').innerHTML = C.stay.map(t => `<div data-ver="tinta"><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p></div>`).join('');
  $('#confirmarTexto').textContent = C.rsvp.text;
  $('#confirmarLink').href = C.rsvp.url;
  $('#firma').innerHTML = `${mono}<small>${esc(C.dateLabel)}</small>`;
  // los enlaces de los letreros se desplazan sin tocar la dirección de la página
  $$('.letrero').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $(a.getAttribute('href')).scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'center' }); }));

  /* ───── Portada: las puertas se componen en canvas (papel + troquel + marco + rosal) ───── */
  const portada = $('#portada'), puertas = $('#puertas'), [izq, der] = $$('.puerta');
  const escena = $('#escena'), pareja = $('#pareja'), penumbra = $('#penumbra'), rayo = $('#rayo');
  // óvalo del marco, en centésimas del ancho
  const OV = { cx: 50, cy: 71, rx: 37.6, ry: 27.9, marcoX: 3.5, marcoY: 25, marcoW: 93 };
  let piezas = null, abierta = false, anchoHecho = 0, altoHecho = 0;

  function componer() {
    const w = portada.clientWidth, h = portada.clientHeight; if (!piezas || abierta || !w) return;
    if (w === anchoHecho && Math.abs(h - altoHecho) < 2) return;
    anchoHecho = w; altoHecho = h;
    const u = w / 100, sube = lim((216 * u - h) * .42, 0, 17 * u);
    portada.style.setProperty('--sube', sube + 'px');
    const cy = OV.cy * u - sube;
    portada.style.setProperty('--o1', (cy - (OV.ry + 1) * u) + 'px'); portada.style.setProperty('--o2', (cy + (OV.ry + 1) * u) + 'px');
    const c = document.createElement('canvas'); c.width = Math.round(w * DPR / 2) * 2; c.height = Math.round(h * DPR);
    const x = c.getContext('2d'); x.scale(c.width / w, c.height / h);
    const [papel, marco, rosal] = piezas;
    // papel
    const pt = x.createPattern(papel, 'repeat'); pt.setTransform && pt.setTransform(new DOMMatrix().scale(.5)); x.fillStyle = '#f4e6de'; x.fillRect(0, 0, w, h); x.fillStyle = pt; x.fillRect(0, 0, w, h);
    let g = x.createRadialGradient(w * .4, h * .3, w * .2, w * .5, h * .5, h * .75); g.addColorStop(0, 'rgba(255,250,246,.35)'); g.addColorStop(1, 'rgba(150,112,96,.10)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    // filetes hundidos en el papel alrededor del óvalo y en el borde
    const filete = (fn, a = .5) => { x.lineWidth = .8; x.strokeStyle = 'rgba(255,255,255,.95)'; x.save(); x.translate(.7, .9); fn(); x.stroke(); x.restore(); x.strokeStyle = `rgba(126,100,90,${a})`; fn(); x.stroke(); };
    [48.6, 50.2, 53].forEach((r, i) => filete(() => { x.beginPath(); x.ellipse(w / 2, cy, r * u, (r - 9.6) * u, 0, 0, 7); }, .5 - i * .12));
    filete(() => { x.beginPath(); x.moveTo(0, 7 * u); x.lineTo(w, 7 * u); }, .35);
    // rosal troquelado con ceja blanca
    const rh = w * rosal.height / rosal.width, ry = h - rh + 9 * u;
    x.save(); x.shadowColor = 'rgba(255,253,250,1)'; x.shadowBlur = 5 * DPR; x.drawImage(rosal, 0, ry, w, rh); x.drawImage(rosal, 0, ry, w, rh);
    x.shadowColor = 'rgba(88,62,46,.45)'; x.shadowBlur = 5 * DPR; x.shadowOffsetX = 1.5 * DPR; x.shadowOffsetY = 2.5 * DPR; x.drawImage(rosal, 0, ry, w, rh); x.restore();
    // ventana
    x.save(); x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.beginPath(); x.ellipse(w / 2, cy, (OV.rx + 1.6) * u, (OV.ry + 1.6) * u, 0, 0, 7); x.fill(); x.restore();
    // marco con sombra que cae sobre la acuarela
    x.save(); x.shadowColor = 'rgba(62,42,26,.62)'; x.shadowBlur = 11 * DPR; x.shadowOffsetX = 3 * DPR; x.shadowOffsetY = 7 * DPR;
    const mw = OV.marcoW * u, mh = mw * marco.height / marco.width, my = OV.marcoY * u - sube;
    x.drawImage(marco, OV.marcoX * u, my, mw, mh); x.shadowBlur = 2 * DPR; x.shadowOffsetX = DPR; x.shadowOffsetY = 1.6 * DPR; x.drawImage(marco, OV.marcoX * u, my, mw, mh); x.restore();
    // partir en dos hojas
    [izq, der].forEach((p, k) => {
      const [a, b] = p.querySelectorAll('canvas'), m = c.width / 2;
      [a, b].forEach(q => { q.width = m; q.height = c.height; });
      const ax = a.getContext('2d'); ax.drawImage(c, k * m, 0, m, c.height, 0, 0, m, c.height);
      // corte central: luz de un lado y sombra del otro
      ax.globalCompositeOperation = 'source-atop'; const s = ax.createLinearGradient(k ? 0 : m, 0, k ? 7 * DPR : m - 7 * DPR, 0);
      s.addColorStop(0, k ? 'rgba(255,255,255,.95)' : 'rgba(84,58,46,.7)'); s.addColorStop(k ? .25 : .16, k ? 'rgba(255,255,255,.35)' : 'rgba(84,58,46,.18)'); s.addColorStop(1, 'rgba(255,255,255,0)'); ax.fillStyle = s; ax.fillRect(0, 0, m, c.height);
      // capa de tono: la hoja derecha queda a la sombra, la izquierda se ilumina
      const bx = b.getContext('2d'); bx.drawImage(a, 0, 0); bx.globalCompositeOperation = 'source-in';
      const t = bx.createLinearGradient(0, 0, m, 0);
      if (k) { t.addColorStop(0, 'rgba(150,116,112,.62)'); t.addColorStop(1, 'rgba(112,82,78,.72)'); } else { t.addColorStop(0, 'rgba(120,90,74,.5)'); t.addColorStop(.7, 'rgba(255,250,244,.42)'); t.addColorStop(1, 'rgba(255,252,248,.7)'); }
      bx.fillStyle = t; bx.fillRect(0, 0, m, c.height);
    });
  }

  // p: 0 cerrada, 1 abierta
  function posar(p, t) {
    const a = p * 97, corre = p * p * 7;
    izq.style.transform = `translateX(${-corre}%) rotateY(${a}deg)`; der.style.transform = `translateX(${corre}%) rotateY(${-a}deg)`;
    $$('.tono').forEach(e => { e.style.opacity = lim(p * 2.6); });
    $$('.canto').forEach(e => { e.style.opacity = lim(p * 14); });
    penumbra.style.opacity = .34 + .5 * lim(p * 6) * (1 - suave(tramo(p, .12, .95))) - .34 * tramo(p, .2, .95);
    rayo.style.opacity = tramo(p, .03, .2) * (1 - tramo(t, 3.4, 5.6)); rayo.style.transform = `translateX(${24 - 62 * suave(tramo(t, .5, 5.4))}%)`;
    escena.style.transform = `scale(${1 + .035 * suave(tramo(t, .3, 4.6))})`;
    const k = 1 - Math.pow(1 - tramo(t, .4, 6.4), 1.7);
    pareja.style.transform = `translateY(${(1 - k) * 13}cqw) scale(${1.34 - .34 * k})`;
  }
  posar(0, 0);

  const audio = C.music ? Object.assign(new Audio(C.music), { loop: true, volume: .5 }) : null, bm = $('#musica');
  const sonar = on => { if (!audio) return; bm.setAttribute('aria-pressed', on); on ? audio.play().catch(() => bm.setAttribute('aria-pressed', false)) : audio.pause(); };
  if (audio) { bm.hidden = false; bm.onclick = () => sonar(audio.paused); }

  function abrir() {
    if (abierta || !piezas) return; abierta = true; sonar(true);
    $('#portadaTexto').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' });
    pareja.classList.add('camina'); puertas.style.pointerEvents = 'none';
    const fin = () => { puertas.style.display = 'none'; document.body.classList.remove('cerrada'); };
    if (quieto) { posar(1, 9); pareja.classList.remove('camina'); $('#nombres').classList.add('ver'); return fin(); }
    let t0 = 0, libre = false, nombres = false;
    const paso = now => {
      t0 = t0 || now; const t = (now - t0) / 1000, q = tramo(t, .35, 3.5);
      // una leve apertura inicial, como papel que se despega, y luego el giro
      const p = .035 * suave(tramo(t, .3, .75)) + .965 * (q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2);
      posar(lim(p), t);
      if (!nombres && t > 2.9) { nombres = true; $('#nombres').classList.add('ver'); }
      if (!libre && t > 3.55) { libre = true; fin(); }
      if (t < 6.5) requestAnimationFrame(paso); else pareja.classList.remove('camina');
    };
    requestAnimationFrame(paso);
  }
  puertas.addEventListener('click', abrir);
  puertas.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });

  /* ───── Cuenta regresiva ───── */
  const cifras = $$('.medalla b'), meta = new Date(C.date).getTime();
  const tic = () => {
    let s = Math.max(0, Math.floor((meta - Date.now()) / 1000));
    [86400, 3600, 60, 1].forEach((d, i) => {
      const v = String(Math.floor(s / d)).padStart(2, '0'); s %= d; const e = cifras[i];
      if (e.textContent !== v) { e.textContent = v; e.classList.remove('cambia'); void e.offsetWidth; e.classList.add('cambia'); }
    });
  };
  tic(); setInterval(tic, 1000);

  /* ───── Ventana para raspar ───── */
  const lam = $('#lamina'), lx = lam.getContext('2d', { willReadFrequently: true }), vir = $('#virutas'), vx = vir.getContext('2d');
  $('#foto').src = C.photo; $('#arcoTexto').textContent = C.scratchHint; $('#rasparPie').textContent = C.photoCaption;
  let tocada = false, ultimo = null, mirado = 0, trozos = [], volando = false;
  function pintarLamina() {
    const w = lam.clientWidth, h = lam.clientHeight; if (!w || tocada) return;
    lam.width = w * DPR; lam.height = h * DPR; const W = lam.width, H = lam.height;
    const g = lx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#a5a88b'); g.addColorStop(.45, '#b6b99c'); g.addColorStop(.6, '#a9ac8f'); g.addColorStop(1, '#989b7f'); lx.fillStyle = g; lx.fillRect(0, 0, W, H);
    for (let i = 0; i < W * H / 40; i++) { lx.fillStyle = Math.random() > .5 ? 'rgba(255,255,240,.09)' : 'rgba(60,60,35,.08)'; lx.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 3 * DPR, 1); }
    vir.width = vir.clientWidth * DPR; vir.height = vir.clientHeight * DPR;
  }
  const punto = e => { const r = lam.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * lam.width, (e.clientY - r.top) / r.height * lam.height]; };
  function raspar(e) {
    if (!lam.width || !lam.height) return;
    const p = punto(e), de = ultimo || p, d = Math.hypot(p[0] - de[0], p[1] - de[1]), R = lam.width * .105, n = Math.max(1, Math.ceil(d / (R * .22)));
    tocada = true; lx.globalCompositeOperation = 'destination-out'; lx.fillStyle = '#000';
    for (let i = 1; i <= n; i++) {
      const cx = de[0] + (p[0] - de[0]) * i / n, cy = de[1] + (p[1] - de[1]) * i / n;
      lx.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, r = R * (.84 + Math.random() * .3); lx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } lx.fill();
    }
    const s = lam.offsetParent, ox = s.offsetLeft * DPR, oy = s.offsetTop * DPR;
    if (d > 2 && !quieto) for (let i = 0; i < Math.min(5, 1 + d / 14); i++) trozos.push({ x: ox + p[0] + (Math.random() - .5) * R * 2, y: oy + p[1] + R * .6, vx: (Math.random() - .5) * 2.4 * DPR, vy: -Math.random() * 1.6 * DPR, a: Math.random() * 6, va: (Math.random() - .5) * .4, l: (1.4 + Math.random() * 3.4) * DPR, v: 1, c: ['#a5a88b', '#b9bca0', '#8f9277'][i % 3] });
    if (!volando) { volando = true; requestAnimationFrame(caer); }
    ultimo = p; if (performance.now() - mirado > 180) { mirado = performance.now(); revisar(); }
  }
  function caer() {
    vx.clearRect(0, 0, vir.width, vir.height); trozos = trozos.slice(-160).filter(t => t.v > 0 && t.y < vir.height);
    trozos.forEach(t => { t.vy += .16 * DPR; t.x += t.vx; t.y += t.vy; t.a += t.va; t.v -= .012; vx.save(); vx.translate(t.x, t.y); vx.rotate(t.a); vx.globalAlpha = lim(t.v * 2); vx.fillStyle = 'rgba(70,50,35,.25)'; vx.fillRect(-t.l + DPR, -t.l * .3 + DPR, t.l * 2, t.l * .6); vx.fillStyle = t.c; vx.beginPath(); vx.ellipse(0, 0, t.l, t.l * .42 * Math.abs(Math.cos(t.a * 1.7)) + .4, 0, 0, 7); vx.fill(); vx.restore(); });
    volando = trozos.length > 0; if (volando) requestAnimationFrame(caer);
  }
  function revisar() {
    const d = lx.getImageData(0, 0, lam.width, lam.height).data; let v = 0, n = 0; for (let i = 3; i < d.length; i += 4 * 61) { n++; if (d[i] < 50) v++; }
    if (v / n > .5 && !lam.classList.contains('fin')) {
      lam.classList.add('fin'); const t = $('#arcoTexto'); t.style.opacity = 0; setTimeout(() => { t.textContent = C.scratchDone; t.style.opacity = 1; $('#rasparPie').classList.add('ver'); }, 520);
    }
  }
  lam.addEventListener('pointerdown', e => { lam.setPointerCapture(e.pointerId); ultimo = null; raspar(e); });
  lam.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') raspar(e); });
  ['pointerup', 'pointercancel'].forEach(k => lam.addEventListener(k, () => { ultimo = null; if (tocada) revisar(); }));

  /* ───── Historia: años grabados en los escalones ───── */
  const FILAS = [[63.9, 4.3], [74.3, 5], [86.8, 5.9]];   // % de altura y tamaño del texto
  $('#escalones').innerHTML = C.story.slice(0, 3).map((s, i) => `<button type="button" class="escalon" style="--i:${i};--t:${FILAS[i][1]}cqw;top:${FILAS[i][0]}%">${esc(s.year)}</button>`).join('');
  const esc3 = $$('.escalon'), tarj = $('#tarjeta'); let actual = -1, reloj = 0;
  function contar(i) {
    if (i === actual) return; const antes = actual; actual = i; esc3.forEach((b, k) => b.classList.toggle('on', k === i));
    const pon = () => { tarj.firstElementChild.innerHTML = `<b>${esc(C.story[i].year)}</b><span>${esc(C.story[i].text)}</span>`; tarj.classList.remove('cambia'); };
    antes < 0 ? pon() : (tarj.classList.add('cambia'), setTimeout(pon, 340));
  }
  contar(0);
  esc3.forEach((b, i) => b.addEventListener('click', () => { clearInterval(reloj); reloj = -1; contar(i); }));

  /* ───── El lugar: la acuarela se tiñe sobre el papel ───── */
  let acuarelaHecha = false;
  async function acuarela() {
    if (acuarelaHecha) return; acuarelaHecha = true;
    const c = $('#acuarela'), im = $('.escena-img'); await im.decode().catch(() => {});
    const W = c.width = Math.min(640, Math.round(c.clientWidth * DPR)), H = c.height = Math.round(W * 60 / 79.2), x = c.getContext('2d', { willReadFrequently: true });
    const f = im.naturalWidth / 100, ow = 79.2 * f; x.drawImage(im, 10.4 * f, (71 - 30.4) * f, ow, 60 * f, 0, 0, W, H);
    const src = x.getImageData(0, 0, W, H), out = x.createImageData(W, H), S = src.data, D = out.data, N = W * H;
    // mapa de avance: baja desde el tejado con bordes de agua irregulares
    const q = document.createElement('canvas'), nx = q.getContext('2d'); const ruido = new Float32Array(N);
    [[7, .5], [17, .3], [46, .2]].forEach(([n, peso]) => {
      const m = Math.round(n * H / W) + 1; q.width = n; q.height = m; const r = nx.createImageData(n, m); for (let i = 0; i < n * m; i++) { r.data[i * 4] = Math.random() * 255; r.data[i * 4 + 3] = 255; } nx.putImageData(r, 0, 0);
      const z = document.createElement('canvas'); z.width = W; z.height = H; const zx = z.getContext('2d', { willReadFrequently: true }); zx.imageSmoothingQuality = 'high'; zx.drawImage(q, 0, 0, W, H); const d = zx.getImageData(0, 0, W, H).data; for (let i = 0; i < N; i++) ruido[i] += d[i * 4] / 255 * peso;
    });
    const orden = new Float32Array(N), gris = new Float32Array(N), oval = new Float32Array(N);
    for (let y = 0, i = 0; y < H; y++) for (let k = 0; k < W; k++, i++) {
      const u = k / W * 2 - 1, v = y / H * 2 - 1; orden[i] = .52 * lim(.12 + y / H * .95) + .13 * Math.abs(u) + .42 * ruido[i];
      gris[i] = S[i * 4] * .3 + S[i * 4 + 1] * .59 + S[i * 4 + 2] * .11; oval[i] = lim((1 - Math.hypot(u, v)) * 60);
    }
    const pinta = (a, b) => {   // a: trazo a lápiz, b: color
      for (let i = 0; i < N; i++) {
        const j = i * 4, ka = lim((a - orden[i]) * 7), kb = suave(lim((b - orden[i]) * 5)), borde = kb * (1 - kb) * 4, g = 120 + gris[i] * .53;
        D[j] = g + (S[j] - g) * kb - borde * 9; D[j + 1] = g + (S[j + 1] - g) * kb - borde * 10; D[j + 2] = g + (S[j + 2] - g) * kb - borde * 14;
        const linea = lim((222 - gris[i]) / 70); D[j + 3] = 255 * oval[i] * Math.max(kb, ka * linea * .75);
      } x.putImageData(out, 0, 0);
    };
    if (quieto) { pinta(2, 2); $('#rosal').style.setProperty('--c', 130); return $('#lugarNombre').classList.add('ver'); }
    let t0 = 0; const paso = now => {
      t0 = t0 || now; const t = (now - t0) / 1000; if (t < 4.1) pinta(tramo(t, 0, 2.6) * 1.25, tramo(t, .8, 4) * 1.32 - .05);
      $('#rosal').style.setProperty('--c', (-15 + 135 * suave(tramo(t, .7, 4.6))).toFixed(2));
      if (t > 2.4) $('#lugarNombre').classList.add('ver');
      if (t < 4.7) requestAnimationFrame(paso); else { pinta(2, 2); const r = $('#rosal').style; r.webkitMask = r.mask = 'none'; }
    }; requestAnimationFrame(paso);
  }

  /* ───── Sobre ───── */
  $('#solapa').addEventListener('click', () => { $('#sobre').classList.add('abierto'); const a = $('#confirmarLink'); a.removeAttribute('tabindex'); });

  /* ───── Apariciones y luz rasante ───── */
  const ver = (els, op, fn) => { const o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); fn(e.target); } }), op); els.forEach(e => o.observe(e)); };
  ver($$('[data-ver]'), { threshold: .22, rootMargin: '0px 0px -5% 0px' }, e => e.classList.add('ver'));
  ver([$('#cuadro')], { threshold: .2 }, acuarela);
  ver([$('#historia .pop')], { threshold: .5 }, () => { if (!quieto) setTimeout(() => { if (!reloj) reloj = setInterval(() => contar((actual + 1) % esc3.length), 4800); }, 1500); });
  const luces = [...$$('.cinta'), $('#arco')]; let pend = false;
  const luz = () => { pend = false; const H = innerHeight; luces.forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom > -50 && r.top < H + 50) e.style.setProperty('--luz', lim((r.top + r.height / 2) / H, -.2, 1.2).toFixed(3)); }); };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(luz); } }, { passive: true });

  addEventListener('resize', () => { componer(); pintarLamina(); luz(); });
  pintarLamina(); luz();
  new ResizeObserver(pintarLamina).observe(lam);
  Promise.all(['papel-blush', 'marco', 'rosal'].map(n => cargar(`${IMG}${n}.webp`))).then(p => { if (p.every(Boolean)) { piezas = p; componer(); portada.classList.add('montada'); } else { puertas.style.display = 'none'; document.body.classList.remove('cerrada'); $('#nombres').classList.add('ver'); } });
})();
