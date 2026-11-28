/* Skolahin — investor page (English)
   Semua angka yang tampil di grafik diambil dari objek DATA di bawah.
   Ganti angka di sini bila owner mengirim data terbaru. */

const DATA = {
  // Dapodik Kemendikdasmen per 30 Oktober 2026 (dari proposal v2.1)
  schools: {
    all: 555684,      // seluruh satuan pendidikan PAUD–SMA/SMK
    swasta: 377292,   // swasta, TAM nasional
    jabo: 35818,      // swasta di Jabodetabek
    islam: 18665,     // swasta berbasis Islam di Jabodetabek
    target: 1500      // target terdaftar 12 bulan
  },

  // Peserta didik. Sumber sementara: Kemendikdasmen via GoodStats.
  // SMA hanya total (belum dipisah negeri/swasta): isi `negeri` dan `swasta` bila data owner tersedia.
  students: {
    total: 44612216,
    rows: [
      { level: 'Elementary',  short: 'SD',  negeri: 20050679, swasta: 3933386 },
      { level: 'Junior high', short: 'SMP', negeri: 7399231,  swasta: 2762329 },
      { level: 'Senior high', short: 'SMA', total: 5400167 },
      { level: 'Vocational',  short: 'SMK', negeri: 2433182,  swasta: 2633242 }
    ]
  },

  // Alokasi dana pre-seed Rp 4 miliar
  allocation: [
    { name: 'Core team, founders, field', pct: 34.0, idr: 1360000000, desc: 'Founder salaries, operations team, field team of 2–4.', c: '#121614' },
    { name: 'Web and AI engineering',     pct: 22.0, idr: 880000000,  desc: 'Six engineers under the CTO.', c: '#ffffff' },
    { name: 'Acquisition and marketing',  pct: 9.5,  idr: 380000000,  desc: 'Education communities, local SEO, school pilots.', c: '#f0d9a8' },
    { name: 'Cloud, AI, legal',           pct: 12.5, idr: 500000000,  desc: 'Hosting, AI APIs, office, PSE and data-protection compliance.', c: '#3e6655' },
    { name: 'Operating reserve',          pct: 22.0, idr: 880000000,  desc: 'Operational risk, statutory benefits, equipment.', c: '#d3e3da' }
  ],

  // Sekolah contoh untuk peragaan pencarian (bukan data sebenarnya). Biaya dalam juta rupiah.
  demoSchools: [
    { name: 'SD Islam Nurul Ilmi', level: 'SD', city: 'Depok', area: 'Sawangan', tags: ['islamic', 'tahfiz'], fee: 12.5, tuition: 0.85, acc: 'A', status: 'Wave 1 open', open: true, km: 2.1 },
    { name: 'SDIT Al-Furqan', level: 'SD', city: 'Depok', area: 'Cimanggis', tags: ['islamic', 'tahfiz'], fee: 9.0, tuition: 0.65, acc: 'A', status: 'Wave 1 open', open: true, km: 3.4 },
    { name: 'SD Islam Baitul Hikmah', level: 'SD', city: 'Depok', area: 'Beji', tags: ['islamic', 'bilingual'], fee: 15.0, tuition: 1.25, acc: 'A', status: 'Opens in January', open: false, km: 4.0 },
    { name: 'SD Islam Tunas Harapan', level: 'SD', city: 'Depok', area: 'Beji', tags: ['islamic'], fee: 6.5, tuition: 0.5, acc: 'B', status: 'Wave 2 open', open: true, km: 5.2 },
    { name: 'SMPIT Nurul Huda', level: 'SMP', city: 'Bekasi', area: 'Jatiasih', tags: ['islamic', 'tahfiz', 'boarding'], fee: 18.0, tuition: 1.6, acc: 'A', status: 'Wave 1 open', open: true, km: 3.0 },
    { name: 'SMP Islam Cahaya Ilmu', level: 'SMP', city: 'Bekasi', area: 'South Bekasi', tags: ['islamic', 'tahfiz'], fee: 22.0, tuition: 2.1, acc: 'A', status: 'Entry test 14 Dec', open: true, km: 6.1 },
    { name: 'SMP Tahfiz Ar-Rahmah', level: 'SMP', city: 'Bekasi', area: 'Mustika Jaya', tags: ['islamic', 'tahfiz', 'boarding'], fee: 14.0, tuition: 1.9, acc: 'B', status: 'Opens in January', open: false, km: 8.3 },
    { name: 'TK Islam Kuntum Mekar', level: 'TK', city: 'South Jakarta', area: 'Cilandak', tags: ['islamic'], fee: 8.0, tuition: 0.95, acc: 'A', status: 'Wave 1 open', open: true, km: 1.4 },
    { name: 'TK Bintang Kecil', level: 'TK', city: 'South Jakarta', area: 'Pasar Minggu', tags: ['bilingual'], fee: 11.0, tuition: 1.4, acc: 'A', status: 'Wave 2 open', open: true, km: 2.8 },
    { name: 'TK Al-Ikhlas Jagakarsa', level: 'TK', city: 'South Jakarta', area: 'Jagakarsa', tags: ['islamic'], fee: 5.5, tuition: 0.6, acc: 'B', status: 'Opens in January', open: false, km: 4.7 },
    { name: 'SMA Boarding Bina Mandiri', level: 'SMA', city: 'Bogor', area: 'Ciomas', tags: ['islamic', 'boarding'], fee: 35.0, tuition: 3.5, acc: 'A', status: 'Entry test 7 Dec', open: true, km: 5.5 },
    { name: 'SMAIT Mutiara Hati', level: 'SMA', city: 'Bogor', area: 'Dramaga', tags: ['islamic', 'boarding', 'tahfiz'], fee: 28.0, tuition: 3.0, acc: 'A', status: 'Wave 1 open', open: true, km: 7.9 },
    { name: 'SMA Pesantren Darul Falah', level: 'SMA', city: 'Bogor', area: 'Ciampea', tags: ['islamic', 'boarding'], fee: 16.0, tuition: 2.2, acc: 'B', status: 'Opens in January', open: false, km: 11.2 }
  ]
};

const LOCALE = 'en-US';
const fmtInt = n => n.toLocaleString(LOCALE);
const fmtDec = (n, d = 1) => n.toLocaleString(LOCALE, { minimumFractionDigits: d, maximumFractionDigits: d });
const trim = (n, d) => n.toLocaleString(LOCALE, { minimumFractionDigits: 0, maximumFractionDigits: d });
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Rupiah in English: million / billion / trillion. short: M and B ---------- */
function rupiah(v, short) {
  if (v >= 1e12) return `Rp ${trim(v / 1e12, 2)} trillion`;
  if (v >= 1e9) return short ? `Rp ${trim(v / 1e9, 2)}B` : `Rp ${trim(v / 1e9, 2)} billion`;
  if (v >= 1e6) return short ? `Rp ${trim(v / 1e6, 1)}M` : `Rp ${trim(v / 1e6, 1)} million`;
  if (v >= 1e3) return `Rp ${trim(v / 1e3, 0)}K`;
  return `Rp ${fmtInt(v)}`;
}
function rupiahRange(spec) {
  const [a, b] = spec.split('-').map(Number);
  if (!b) return rupiah(a, true);
  return `Rp ${trim(a / 1e6, 1)}–${trim(b / 1e6, 1)}M`;
}
function applyMoney() {
  document.querySelectorAll('[data-idr]').forEach(el => {
    const spec = el.dataset.idr;
    el.textContent = spec.includes('-') ? rupiahRange(spec) : rupiah(+spec, el.hasAttribute('data-short'));
  });
}

/* ---------- Market funnel: number of schools ----------
   Lebar batang memakai skala log (supaya 1.500 tetap terlihat di samping 555.684);
   persentase antar-tahap dihitung persis dari DATA. */
(function funnel() {
  const s = DATA.schools;
  const order = ['all', 'swasta', 'jabo', 'islam', 'target'];
  const of = { swasta: 'of all schools', jabo: 'of private schools', islam: 'of Greater Jakarta', target: 'of our first market' };
  const lo = Math.log10(s.target), hi = Math.log10(s.all), minW = 22;
  order.forEach((key, i) => {
    const li = document.querySelector(`.frow[data-key="${key}"]`);
    if (!li) return;
    const n = s[key];
    const w = minW + (Math.log10(n) - lo) / (hi - lo) * (100 - minW);
    li.style.setProperty('--w', `${w.toFixed(1)}%`);
    li.querySelector('.frow__n').textContent = fmtInt(n);
    li.querySelector('.frow__bar').style.transitionDelay = `${i * 110}ms`;
    if (i > 0) {
      const pct = n / s[order[i - 1]] * 100;
      const chip = document.createElement('span');
      chip.className = 'frow__pct';
      chip.textContent = `${trim(pct, 1)}% ${of[key]}`;
      li.querySelector('.frow__text').appendChild(chip);
    }
  });
})();

/* ---------- Student bars ---------- */
(function students() {
  const wrap = document.getElementById('student-bars');
  const rows = DATA.students.rows;
  const max = Math.max(...rows.map(r => r.total ?? (r.negeri + r.swasta)));
  document.querySelector('[data-students-total]').textContent = `${fmtDec(DATA.students.total / 1e6)} million`;
  const mil = n => `${fmtDec(n / 1e6)}M`;
  rows.forEach((r, i) => {
    const total = r.total ?? (r.negeri + r.swasta);
    const row = document.createElement('div');
    row.className = 'bar-row';
    const segs = r.total != null
      ? `<div class="bar-seg bar-seg--total" style="width:${total / max * 100}%">${mil(total)} total</div>`
      : `<div class="bar-seg bar-seg--negeri" style="width:${r.negeri / max * 100}%">${mil(r.negeri)}</div>` +
        `<div class="bar-seg bar-seg--swasta" style="width:${r.swasta / max * 100}%">${mil(r.swasta)} · ${Math.round(r.swasta / total * 100)}%</div>`;
    const note = r.total != null
      ? `${mil(total)} students, not yet split`
      : `Public ${mil(r.negeri)} · Private ${mil(r.swasta)} (${Math.round(r.swasta / total * 100)}%)`;
    row.innerHTML = `<span class="bar-row__label">${r.level} <small>${r.short}</small></span><div class="bar-row__track" role="img" aria-label="${r.level}: ${note}">${segs}</div><span class="bar-row__note" aria-hidden="true">${note}</span>`;
    row.querySelectorAll('.bar-seg').forEach((seg, j) => seg.style.transitionDelay = `${i * 110 + j * 260}ms`);
    wrap.appendChild(row);
  });
})();

/* ---------- Market calculator ---------- */
(function calc() {
  const pen = document.getElementById('pen');
  const arpu = document.getElementById('arpu');
  const fig = document.getElementById('arr-figure');
  const unit = document.getElementById('arr-unit');
  const tam = DATA.schools.swasta;
  function update() {
    const p = +pen.value, a = +arpu.value;
    const n = Math.round(tam * p / 100);
    const arr = n * a * 1e6;
    if (arr >= 1e12) { fig.textContent = fmtDec(arr / 1e12, 2); unit.textContent = 'trillion'; }
    else { fig.textContent = fmtDec(arr / 1e9, 1); unit.textContent = 'billion'; }
    document.getElementById('pen-out').textContent = `${p}%`;
    document.getElementById('arpu-out').textContent = rupiah(a * 1e6);
    document.getElementById('calc-schools').textContent = fmtInt(n);
    document.getElementById('calc-arpu').textContent = rupiah(a * 1e6);
    document.getElementById('calc-tam').textContent = rupiah(tam * a * 1e6);
  }
  pen.addEventListener('input', update);
  arpu.addEventListener('input', update);
  update();
})();

/* ---------- Search demo ---------- */
(function search() {
  const q = document.getElementById('q');
  const out = document.getElementById('results');
  const levelWords = [
    ['TK', /\b(tk|kindergarten|preschool)\b/],
    ['SD', /\b(sd|sdit|elementary|primary)\b/],
    ['SMP', /\b(smp|smpit|junior high|middle school)\b/],
    ['SMA', /\b(sma|smait|senior high|high school)\b/]
  ];
  const cities = [['Depok', /depok/], ['Bekasi', /bekasi/], ['Bogor', /bogor/], ['South Jakarta', /jakarta/]];
  const tagWords = [['tahfiz', /tahfiz|quran/], ['boarding', /boarding|pesantren/], ['bilingual', /bilingual/], ['islamic', /islam/]];
  const label = { tahfiz: 'Tahfiz', boarding: 'Boarding', bilingual: 'Bilingual' };

  function parse(text) {
    const t = text.toLowerCase();
    const level = (levelWords.find(([, re]) => re.test(t)) || [])[0];
    const city = (cities.find(([, re]) => re.test(t)) || [])[0];
    const tags = tagWords.filter(([, re]) => re.test(t)).map(([k]) => k);
    const m = t.match(/(?:under|below|less than|max(?:imum)?|<)\s*(?:rp\s*)?([\d.,]+)\s*(million|mil|m|k|thousand)?/);
    let maxTuition = null;
    if (m) { const v = parseFloat(m[1].replace(/,/g, '')); maxTuition = /k|thousand/.test(m[2] || '') ? v / 1000 : v >= 1000 ? v / 1e6 : v; }
    return { level, city, tags, maxTuition };
  }

  function render() {
    const f = parse(q.value);
    const list = DATA.demoSchools.filter(s =>
      (!f.level || s.level === f.level) &&
      (!f.city || s.city === f.city) &&
      f.tags.every(t => s.tags.includes(t)) &&
      (f.maxTuition == null || s.tuition <= f.maxTuition)
    ).sort((a, b) => a.km - b.km).slice(0, 3);
    if (!list.length) {
      out.innerHTML = `<div class="result result--empty">No sample school matches yet. Try a level (kindergarten, elementary, junior high, senior high) and a city: Depok, Bekasi, Bogor or South Jakarta.</div>`;
      return;
    }
    out.innerHTML = list.map(s => `
      <div class="result">
        <div class="result__main"><span class="result__name">${s.name}</span><span class="result__meta">${s.area}, ${s.city} · ${fmtDec(s.km)} km · Accreditation ${s.acc}</span></div>
        <div><span class="result__k">Enrollment fee</span><span class="result__v">${rupiah(s.fee * 1e6, true)}</span></div>
        <div><span class="result__k">Tuition/month</span><span class="result__v">${rupiah(s.tuition * 1e6, true)}</span></div>
        <div><span class="result__k">Program</span><span class="result__v">${s.tags.filter(t => label[t]).map(t => label[t]).join(', ') || 'Regular'}</span></div>
        <span class="result__ppdb${s.open ? ' is-open' : ''}">${s.status}</span>
      </div>`).join('');
  }

  q.addEventListener('input', render);
  document.querySelectorAll('.search__examples button').forEach(b =>
    b.addEventListener('click', () => { q.value = b.dataset.q; render(); q.focus(); }));
  render();
})();

/* ---------- Use of funds ---------- */
(function alloc() {
  const bar = document.getElementById('alloc-bar');
  const list = document.getElementById('alloc-list');
  DATA.allocation.forEach((a, i) => {
    const seg = document.createElement('div');
    seg.className = 'alloc__seg';
    seg.style.setProperty('--p', a.pct);
    seg.style.setProperty('--c', a.c);
    seg.style.transitionDelay = `${i * 120}ms`;
    seg.setAttribute('aria-hidden', 'true');
    bar.appendChild(seg);
    const li = document.createElement('li');
    li.style.setProperty('--c', a.c);
    li.innerHTML = `<span class="alloc__pct">${fmtDec(a.pct)}%</span><span class="alloc__name">${a.name} · <span data-idr="${a.idr}" data-short></span></span><span class="alloc__desc">${a.desc}</span>`;
    li.addEventListener('mouseenter', () => seg.classList.add('is-on'));
    li.addEventListener('mouseleave', () => seg.classList.remove('is-on'));
    list.appendChild(li);
  });
})();

applyMoney();

/* ---------- Section entrances ---------- */
(function entrances() {
  document.querySelectorAll('main > section:not(.hero)').forEach(sec => {
    sec.querySelectorAll(':scope > .h-sec, :scope > .sec-sub, .search, .calc__card, .ask__card, .cta__card, .stage p').forEach(el => el.setAttribute('data-rise', ''));
    sec.querySelectorAll('[data-rise]').forEach((el, i) => el.style.setProperty('--d', `${Math.min(i, 6) * 70}ms`));
  });

  function countUp(el) {
    const end = +el.dataset.count; if (reduced) return;
    const t0 = performance.now(), dur = 1200;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmtInt(Math.round(end * e));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('is-in');
      el.querySelectorAll('[data-rise]').forEach(x => x.classList.add('is-in'));
      el.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });

  document.querySelectorAll('main > section:not(.hero), .bars, .market__funnel, .stagebar, .arr-chart, .alloc').forEach(el => io.observe(el));
  document.querySelectorAll('.hero [data-rise]').forEach((el, i) => { el.style.setProperty('--d', `${200 + i * 110}ms`); requestAnimationFrame(() => el.classList.add('is-in')); });
})();
