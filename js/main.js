(function () {
  const C = window.INVITE, ART = window.ART;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.title = `${C.a} & ${C.b} · Invitación de boda`;
  $('#defs').innerHTML = ART.defs();

  /* ── Portada ── */
  const stage = $('#stage'), doors = $('#doors');
  let builtH = 0;
  function buildStage() {
    const w = stage.clientWidth, h = stage.clientHeight;
    const H = Math.round(Math.max(600, Math.min(900, 400 * h / w)));
    if (H === builtH) return;
    builtH = H;
    $('#scene').innerHTML = ART.scene(H);
    if (!stage.classList.contains('is-done')) {
      const cover = `<span class="sheet-paper"></span>${ART.cover(H, C)}`;
      stage.style.setProperty('--hole', ART.hole(H));
      doors.querySelectorAll('.sheet').forEach(s => { s.innerHTML = cover; });
    }
  }
  buildStage();
  addEventListener('resize', buildStage);

  $('#heroText').innerHTML = `<p>Junto a sus familias</p><h1>${esc(C.a)}<em>y</em>${esc(C.b)}</h1><p>los invitan a celebrar su boda</p><p class="hero-date">${esc(C.dateLabel)} — ${esc(C.venue.place)}</p>`;

  function open() {
    if (stage.classList.contains('is-open')) return;
    stage.classList.add('is-open');
    setTimeout(() => {
      stage.classList.add('is-done');
      document.body.classList.remove('is-locked');
    }, reduce ? 50 : 3000);
  }
  doors.addEventListener('click', open);
  doors.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });

  /* ── Ilustraciones de cada sección ── */
  document.querySelectorAll('[data-art]').forEach((el, i) => {
    const k = el.dataset.art;
    el.innerHTML = k === 'hedge' ? ART.hedge(3 + i) : ART[k](C);
  });

  /* ── Cuenta regresiva ── */
  const target = new Date(C.date).getTime();
  const cd = { D: $('#cdD'), H: $('#cdH'), M: $('#cdM'), S: $('#cdS') };
  const pad = v => String(v).padStart(2, '0');
  function tick() {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    cd.D.textContent = d; cd.H.textContent = pad(h); cd.M.textContent = pad(m); cd.S.textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);

  /* ── Ventana para raspar ── */
  const canvas = $('#scratchCanvas'), caption = $('#scratchCaption');
  $('#photo').src = C.photo;
  caption.textContent = C.scratchHint;
  const ctx = canvas.getContext('2d');
  let scratched = false;
  function paintFoil() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    if (!r.width || scratched) return;
    canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
    const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    g.addColorStop(0, '#b9b48e'); g.addColorStop(.5, '#a9a47d'); g.addColorStop(1, '#b3ad86');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < canvas.width * canvas.height / 55; i++) {
      ctx.fillStyle = Math.random() > .5 ? 'rgba(255,255,240,.10)' : 'rgba(70,60,30,.08)';
      ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, dpr * 1.5, dpr * 1.5);
    }
  }
  paintFoil();
  addEventListener('resize', paintFoil);
  let last = null, checkT = 0;
  const pos = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height]; };
  function scratch(e) {
    const p = pos(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = canvas.width * .17;
    ctx.beginPath(); ctx.moveTo(...(last || p)); ctx.lineTo(p[0] + .01, p[1]); ctx.stroke();
    last = p; scratched = true;
    if (Date.now() - checkT > 160) { checkT = Date.now(); checkCleared(); }
  }
  function checkCleared() {
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0, n = 0;
    for (let i = 3; i < d.length; i += 4 * 37) { n++; if (d[i] < 40) clear++; }
    if (clear / n > .5) revealPhoto();
  }
  function revealPhoto() {
    if (canvas.classList.contains('is-done')) return;
    canvas.classList.add('is-done');
    caption.classList.add('is-swapping');
    setTimeout(() => { caption.textContent = C.scratchDone; caption.classList.remove('is-swapping'); }, 500);
  }
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); last = null; scratch(e); });
  canvas.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') scratch(e); });
  canvas.addEventListener('pointerup', () => { last = null; checkCleared(); });

  /* ── Historia ── */
  const card = $('#storyCard'), steps = document.querySelectorAll('.step');
  card.innerHTML = '<div class="inner"></div>';
  let current = -1;
  function showStory(i, instant) {
    if (i === current) return;
    current = i;
    steps.forEach(s => s.classList.toggle('is-on', +s.dataset.i === i));
    const fill = () => { card.firstChild.innerHTML = `<b>${esc(C.story[i].year)}</b><span>${esc(C.story[i].text)}</span>`; card.classList.remove('is-swapping'); };
    if (instant) return fill();
    card.classList.add('is-swapping'); setTimeout(fill, 320);
  }
  steps.forEach(s => {
    s.addEventListener('click', () => showStory(+s.dataset.i));
    s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showStory(+s.dataset.i); } });
  });
  showStory(0, true);

  /* ── Textos ── */
  $('#scheduleList').innerHTML = C.schedule.map(s => `<li data-reveal><time>${esc(s.time)}</time><b>${esc(s.title)}</b><span>${esc(s.note)}</span></li>`).join('');
  $('#venueText').textContent = C.venue.text;
  $('#mapLink').href = C.venue.map;
  $('#travelIntro').textContent = C.travelIntro;
  $('#travelList').innerHTML = C.travel.map(t => `<div class="item" data-reveal><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join('');
  $('#stayList').innerHTML = C.stay.map(t => `<div class="item" data-reveal><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p></div>`).join('');
  $('#rsvpText').textContent = C.rsvp.text;
  $('#rsvpLink').href = C.rsvp.url;

  /* ── Aparición al hacer scroll ── */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
})();
