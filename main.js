/* Skolahin — investor page (English / 中文)
   Semua angka yang tampil di grafik diambil dari objek DATA di bawah.
   Ganti angka di sini bila owner mengirim data terbaru.
   Teks Mandarin untuk konten statis ada di i18n.js; teks dinamis ada di objek T di bawah. */

const DATA = {
  // Dapodik Kemendikdasmen per 30 Oktober 2026 (dari proposal v2.1)
  schools: { all: 555684, swasta: 377292, jabo: 35818, islam: 18665, target: 1500 },

  // Peserta didik. Sumber sementara: Kemendikdasmen via GoodStats.
  // SMA hanya total (belum dipisah negeri/swasta): isi `negeri` dan `swasta` bila data owner tersedia.
  students: {
    total: 44612216,
    rows: [
      { level: { en: 'Elementary', zh: '小学' },      short: 'SD',  negeri: 20050679, swasta: 3933386 },
      { level: { en: 'Junior high', zh: '初中' },     short: 'SMP', negeri: 7399231,  swasta: 2762329 },
      { level: { en: 'Senior high', zh: '普通高中' }, short: 'SMA', total: 5400167 },
      { level: { en: 'Vocational', zh: '职业高中' },  short: 'SMK', negeri: 2433182,  swasta: 2633242 }
    ]
  },

  // Alokasi dana pre-seed Rp 4 miliar
  allocation: [
    { pct: 34.0, idr: 1360000000, c: '#121614',
      en: ['Core team, founders, field', 'Founder salaries, operations team, field team of 2–4.'],
      zh: ['核心团队、创始人、地推', '创始人薪资、运营团队、2–4 人地推团队。'] },
    { pct: 22.0, idr: 880000000, c: '#ffffff',
      en: ['Web and AI engineering', 'Six engineers under the CTO.'],
      zh: ['Web 与 AI 研发', 'CTO 带领的六名工程师。'] },
    { pct: 9.5, idr: 380000000, c: '#f0d9a8',
      en: ['Acquisition and marketing', 'Education communities, local SEO, school pilots.'],
      zh: ['获客与营销', '教育社群、本地 SEO、学校试点。'] },
    { pct: 12.5, idr: 500000000, c: '#3e6655',
      en: ['Cloud, AI, legal', 'Hosting, AI APIs, office, PSE and data-protection compliance.'],
      zh: ['云服务、AI、法务', '主机托管、AI 接口、办公室，以及 PSE 登记与数据保护合规。'] },
    { pct: 22.0, idr: 880000000, c: '#d3e3da',
      en: ['Operating reserve', 'Operational risk, statutory benefits, equipment.'],
      zh: ['运营储备金', '运营风险、法定福利、办公设备。'] }
  ],

  // Sekolah contoh untuk peragaan pencarian (bukan data sebenarnya). Biaya dalam juta rupiah.
  demoSchools: [
    { name: 'SD Islam Nurul Ilmi', level: 'SD', city: 'depok', area: 'Sawangan', tags: ['islamic', 'tahfiz'], fee: 12.5, tuition: 0.85, acc: 'A', status: 'w1', open: true, km: 2.1 },
    { name: 'SDIT Al-Furqan', level: 'SD', city: 'depok', area: 'Cimanggis', tags: ['islamic', 'tahfiz'], fee: 9.0, tuition: 0.65, acc: 'A', status: 'w1', open: true, km: 3.4 },
    { name: 'SD Islam Baitul Hikmah', level: 'SD', city: 'depok', area: 'Beji', tags: ['islamic', 'bilingual'], fee: 15.0, tuition: 1.25, acc: 'A', status: 'jan', open: false, km: 4.0 },
    { name: 'SD Islam Tunas Harapan', level: 'SD', city: 'depok', area: 'Beji', tags: ['islamic'], fee: 6.5, tuition: 0.5, acc: 'B', status: 'w2', open: true, km: 5.2 },
    { name: 'SMPIT Nurul Huda', level: 'SMP', city: 'bekasi', area: 'Jatiasih', tags: ['islamic', 'tahfiz', 'boarding'], fee: 18.0, tuition: 1.6, acc: 'A', status: 'w1', open: true, km: 3.0 },
    { name: 'SMP Islam Cahaya Ilmu', level: 'SMP', city: 'bekasi', area: 'Bekasi Selatan', tags: ['islamic', 'tahfiz'], fee: 22.0, tuition: 2.1, acc: 'A', status: 'test14', open: true, km: 6.1 },
    { name: 'SMP Tahfiz Ar-Rahmah', level: 'SMP', city: 'bekasi', area: 'Mustika Jaya', tags: ['islamic', 'tahfiz', 'boarding'], fee: 14.0, tuition: 1.9, acc: 'B', status: 'jan', open: false, km: 8.3 },
    { name: 'TK Islam Kuntum Mekar', level: 'TK', city: 'jaksel', area: 'Cilandak', tags: ['islamic'], fee: 8.0, tuition: 0.95, acc: 'A', status: 'w1', open: true, km: 1.4 },
    { name: 'TK Bintang Kecil', level: 'TK', city: 'jaksel', area: 'Pasar Minggu', tags: ['bilingual'], fee: 11.0, tuition: 1.4, acc: 'A', status: 'w2', open: true, km: 2.8 },
    { name: 'TK Al-Ikhlas Jagakarsa', level: 'TK', city: 'jaksel', area: 'Jagakarsa', tags: ['islamic'], fee: 5.5, tuition: 0.6, acc: 'B', status: 'jan', open: false, km: 4.7 },
    { name: 'SMA Boarding Bina Mandiri', level: 'SMA', city: 'bogor', area: 'Ciomas', tags: ['islamic', 'boarding'], fee: 35.0, tuition: 3.5, acc: 'A', status: 'test7', open: true, km: 5.5 },
    { name: 'SMAIT Mutiara Hati', level: 'SMA', city: 'bogor', area: 'Dramaga', tags: ['islamic', 'boarding', 'tahfiz'], fee: 28.0, tuition: 3.0, acc: 'A', status: 'w1', open: true, km: 7.9 },
    { name: 'SMA Pesantren Darul Falah', level: 'SMA', city: 'bogor', area: 'Ciampea', tags: ['islamic', 'boarding'], fee: 16.0, tuition: 2.2, acc: 'B', status: 'jan', open: false, km: 11.2 }
  ]
};

/* ---------- Teks dinamis per bahasa ---------- */
const T = {
  en: {
    city: { depok: 'Depok', bekasi: 'Bekasi', bogor: 'Bogor', jaksel: 'South Jakarta' },
    status: { w1: 'Wave 1 open', w2: 'Wave 2 open', jan: 'Opens in January', test14: 'Entry test 14 Dec', test7: 'Entry test 7 Dec' },
    tag: { tahfiz: 'Tahfiz', boarding: 'Boarding', bilingual: 'Bilingual' },
    regular: 'Regular', acc: 'Accreditation', fee: 'Enrollment fee', tuition: 'Tuition/month', program: 'Program',
    empty: 'No sample school matches yet. Try a level (kindergarten, elementary, junior high, senior high) and a city: Depok, Bekasi, Bogor or South Jakarta.',
    query: 'Islamic elementary in Depok, tuition under 1 million',
    examples: ['Tahfiz junior high in Bekasi', 'Kindergarten in South Jakarta', 'Boarding senior high in Bogor'],
    studentsTotal: n => `${fmtDec(n / 1e6)} million`,
    mil: n => `${fmtDec(n / 1e6)}M`,
    barTotal: v => `${v} total`,
    noteTotal: v => `${v} students, not yet split`,
    noteSplit: (pub, pri, pct) => `Public ${pub} · Private ${pri} (${pct}%)`
  },
  zh: {
    city: { depok: '德波', bekasi: '勿加泗', bogor: '茂物', jaksel: '南雅加达' },
    status: { w1: '第一批招生中', w2: '第二批招生中', jan: '1月开放报名', test14: '12月14日入学考试', test7: '12月7日入学考试' },
    tag: { tahfiz: '古兰经背诵', boarding: '寄宿', bilingual: '双语' },
    regular: '常规', acc: '认证', fee: '入学费', tuition: '月学费', program: '特色项目',
    empty: '暂无匹配的示例学校。请试试学段（幼儿园、小学、初中、高中）加城市：德波、勿加泗、茂物或南雅加达。',
    query: '德波的伊斯兰小学，月学费低于100万',
    examples: ['勿加泗的古兰经背诵初中', '南雅加达的幼儿园', '茂物的寄宿高中'],
    studentsTotal: n => `${zhNum(n / 1e4, 0)}万`,
    mil: n => `${zhNum(n / 1e4, 0)}万`,
    barTotal: v => `共 ${v}`,
    noteTotal: v => `${v} 名学生，尚未区分公私立`,
    noteSplit: (pub, pri, pct) => `公立 ${pub} · 私立 ${pri}（${pct}%）`
  }
};

const fmtInt = n => n.toLocaleString('en-US');
const fmtDec = (n, d = 1) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const trim = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: d });
const zhNum = (n, d) => n.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: d });
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Bahasa aktif: ?lang=zh di URL, atau pilihan terakhir pengunjung ---------- */
let LANG = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'zh' || q === 'en') return q;
  try { return localStorage.getItem('skolahin-lang') === 'zh' ? 'zh' : 'en'; } catch { return 'en'; }
})();
const t = () => T[LANG];

/* ---------- Rupiah: English million/billion, 中文 万/亿 ---------- */
function rupiah(v, short) {
  if (LANG === 'zh') {
    if (v === 0) return 'Rp 0';
    if (v >= 1e12) return `Rp ${trim(v / 1e12, 2)}万亿`;
    if (v >= 1e8) return `Rp ${trim(v / 1e8, 2)}亿`;
    if (v >= 1e4) return `Rp ${zhNum(v / 1e4, 0)}万`;
    return `Rp ${fmtInt(v)}`;
  }
  if (v >= 1e12) return `Rp ${trim(v / 1e12, 2)} trillion`;
  if (v >= 1e9) return short ? `Rp ${trim(v / 1e9, 2)}B` : `Rp ${trim(v / 1e9, 2)} billion`;
  if (v >= 1e6) return short ? `Rp ${trim(v / 1e6, 1)}M` : `Rp ${trim(v / 1e6, 1)} million`;
  if (v >= 1e3) return `Rp ${trim(v / 1e3, 0)}K`;
  return `Rp ${fmtInt(v)}`;
}
function rupiahRange(spec) {
  const [a, b] = spec.split('-').map(Number);
  if (!b) return rupiah(a, true);
  if (LANG === 'zh') return `Rp ${zhNum(a / 1e4, 0)}–${zhNum(b / 1e4, 0)}万`;
  return `Rp ${trim(a / 1e6, 1)}–${trim(b / 1e6, 1)}M`;
}
function applyMoney() {
  document.querySelectorAll('[data-idr]').forEach(el => {
    const spec = el.dataset.idr;
    el.textContent = spec.includes('-') ? rupiahRange(spec) : rupiah(+spec, el.hasAttribute('data-short'));
  });
}

/* ---------- Market funnel: lebar batang skala log ---------- */
(function funnel() {
  const rows = [...document.querySelectorAll('.frow[data-n]')];
  if (!rows.length) return;
  const vals = rows.map(r => +r.dataset.n);
  const lo = Math.log10(Math.min(...vals)), hi = Math.log10(Math.max(...vals)), minW = 22;
  rows.forEach((li, i) => {
    const w = minW + (Math.log10(vals[i]) - lo) / (hi - lo) * (100 - minW);
    li.style.setProperty('--w', `${w.toFixed(1)}%`);
    li.querySelector('.frow__bar').style.transitionDelay = `${i * 110}ms`;
  });
})();

/* ---------- Student bars ---------- */
function renderStudents() {
  const wrap = document.getElementById('student-bars');
  const rows = DATA.students.rows;
  const max = Math.max(...rows.map(r => r.total ?? (r.negeri + r.swasta)));
  const total = document.querySelector('[data-students-total]');
  if (total) total.textContent = t().studentsTotal(DATA.students.total);
  const mil = t().mil;
  const shown = wrap.closest('.is-in') || wrap.closest('.bars')?.classList.contains('is-in');
  wrap.innerHTML = '';
  rows.forEach((r, i) => {
    const sum = r.total ?? (r.negeri + r.swasta);
    const pct = r.total != null ? 0 : Math.round(r.swasta / sum * 100);
    const row = document.createElement('div');
    row.className = 'bar-row';
    const segs = r.total != null
      ? `<div class="bar-seg bar-seg--total" style="width:${sum / max * 100}%">${t().barTotal(mil(sum))}</div>`
      : `<div class="bar-seg bar-seg--negeri" style="width:${r.negeri / max * 100}%">${mil(r.negeri)}</div>` +
        `<div class="bar-seg bar-seg--swasta" style="width:${r.swasta / max * 100}%">${mil(r.swasta)} · ${pct}%</div>`;
    const note = r.total != null ? t().noteTotal(mil(sum)) : t().noteSplit(mil(r.negeri), mil(r.swasta), pct);
    const level = r.level[LANG];
    row.innerHTML = `<span class="bar-row__label">${level} <small>${r.short}</small></span><div class="bar-row__track" role="img" aria-label="${level}: ${note}">${segs}</div><span class="bar-row__note" aria-hidden="true">${note}</span>`;
    if (!shown) row.querySelectorAll('.bar-seg').forEach((seg, j) => seg.style.transitionDelay = `${i * 110 + j * 260}ms`);
    wrap.appendChild(row);
  });
}

/* ---------- Market calculator ---------- */
const calc = (() => {
  const pen = document.getElementById('pen');
  const arpu = document.getElementById('arpu');
  const fig = document.getElementById('arr-figure');
  const unit = document.getElementById('arr-unit');
  const tam = DATA.schools.swasta;
  function update() {
    const p = +pen.value, a = +arpu.value;
    const n = Math.round(tam * p / 100);
    const arr = n * a * 1e6;
    if (LANG === 'zh') {
      if (arr >= 1e12) { fig.textContent = trim(arr / 1e12, 2); unit.textContent = '万亿'; }
      else { fig.textContent = trim(arr / 1e8, 1); unit.textContent = '亿'; }
    } else if (arr >= 1e12) { fig.textContent = fmtDec(arr / 1e12, 2); unit.textContent = 'trillion'; }
    else { fig.textContent = fmtDec(arr / 1e9, 1); unit.textContent = 'billion'; }
    document.getElementById('pen-out').textContent = `${p}%`;
    document.getElementById('arpu-out').textContent = rupiah(a * 1e6);
    document.getElementById('calc-schools').textContent = fmtInt(n);
    document.getElementById('calc-arpu').textContent = rupiah(a * 1e6);
    document.getElementById('calc-tam').textContent = rupiah(tam * a * 1e6);
    fit();
  }
  // Angka besar mengecil sendiri sampai muat di kotaknya, supaya tidak terpotong di layar sempit
  const box = fig.parentElement;
  function fit() {
    box.style.fontSize = '';
    const avail = box.clientWidth, need = box.scrollWidth;
    if (need > avail && avail > 0) {
      const base = parseFloat(getComputedStyle(box).fontSize);
      box.style.fontSize = `${Math.floor(base * avail / need * 0.98)}px`;
    }
  }
  pen.addEventListener('input', update);
  arpu.addEventListener('input', update);
  addEventListener('resize', fit);
  if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
  return { update };
})();

/* ---------- Search demo: mengerti kata kunci Inggris, Indonesia, dan Mandarin ---------- */
const search = (() => {
  const q = document.getElementById('q');
  const out = document.getElementById('results');
  const examples = document.querySelector('.search__examples');
  const levelWords = [
    ['TK', /\b(tk|kindergarten|preschool)\b|幼儿园|学前/],
    ['SD', /\b(sd|sdit|elementary|primary)\b|小学/],
    ['SMP', /\b(smp|smpit|junior high|middle school)\b|初中/],
    ['SMA', /\b(sma|smait|senior high|high school)\b|高中/]
  ];
  const cities = [['depok', /depok|德波/], ['bekasi', /bekasi|勿加泗/], ['bogor', /bogor|茂物/], ['jaksel', /jakarta|雅加达/]];
  const tagWords = [['tahfiz', /tahfiz|quran|古兰经|背诵/], ['boarding', /boarding|pesantren|寄宿/], ['bilingual', /bilingual|双语/], ['islamic', /islam|伊斯兰/]];

  function parse(text) {
    const s = text.toLowerCase();
    const level = (levelWords.find(([, re]) => re.test(s)) || [])[0];
    const city = (cities.find(([, re]) => re.test(s)) || [])[0];
    const tags = tagWords.filter(([, re]) => re.test(s)).map(([k]) => k);
    let maxTuition = null;
    const zh = s.match(/(?:低于|不超过|以下|少于)\s*(?:rp\s*)?([\d.,]+)\s*万|([\d.,]+)\s*万\s*(?:以下|以内)/);
    if (zh) maxTuition = parseFloat((zh[1] || zh[2]).replace(/,/g, '')) / 100; // 万 → juta
    else {
      const m = s.match(/(?:under|below|less than|max(?:imum)?|<)\s*(?:rp\s*)?([\d.,]+)\s*(million|mil|m|k|thousand)?/);
      if (m) { const v = parseFloat(m[1].replace(/,/g, '')); maxTuition = /k|thousand/.test(m[2] || '') ? v / 1000 : v >= 1000 ? v / 1e6 : v; }
    }
    return { level, city, tags, maxTuition };
  }

  function render() {
    const f = parse(q.value), L = t();
    const list = DATA.demoSchools.filter(s =>
      (!f.level || s.level === f.level) &&
      (!f.city || s.city === f.city) &&
      f.tags.every(tag => s.tags.includes(tag)) &&
      (f.maxTuition == null || s.tuition <= f.maxTuition)
    ).sort((a, b) => a.km - b.km).slice(0, 3);
    if (!list.length) { out.innerHTML = `<div class="result result--empty">${L.empty}</div>`; return; }
    out.innerHTML = list.map(s => `
      <div class="result">
        <div class="result__main"><span class="result__name">${s.name}</span><span class="result__meta">${s.area}, ${L.city[s.city]} · ${fmtDec(s.km)} km · ${L.acc} ${s.acc}</span></div>
        <div><span class="result__k">${L.fee}</span><span class="result__v">${rupiah(s.fee * 1e6, true)}</span></div>
        <div><span class="result__k">${L.tuition}</span><span class="result__v">${rupiah(s.tuition * 1e6, true)}</span></div>
        <div><span class="result__k">${L.program}</span><span class="result__v">${s.tags.filter(tag => L.tag[tag]).map(tag => L.tag[tag]).join(LANG === 'zh' ? '、' : ', ') || L.regular}</span></div>
        <span class="result__ppdb${s.open ? ' is-open' : ''}">${L.status[s.status]}</span>
      </div>`).join('');
  }

  function setLanguage() {
    q.value = t().query;
    examples.innerHTML = t().examples.map(e => `<button type="button" data-q="${e}">${e}</button>`).join('');
    render();
  }

  q.addEventListener('input', render);
  examples.addEventListener('click', e => {
    const b = e.target.closest('button[data-q]');
    if (b) { q.value = b.dataset.q; render(); q.focus(); }
  });
  return { setLanguage };
})();

/* ---------- Use of funds ---------- */
function renderAlloc() {
  const bar = document.getElementById('alloc-bar');
  const list = document.getElementById('alloc-list');
  if (!bar.children.length) {
    DATA.allocation.forEach((a, i) => {
      const seg = document.createElement('div');
      seg.className = 'alloc__seg';
      seg.style.setProperty('--p', a.pct);
      seg.style.setProperty('--c', a.c);
      seg.style.transitionDelay = `${i * 120}ms`;
      seg.setAttribute('aria-hidden', 'true');
      bar.appendChild(seg);
    });
  }
  list.innerHTML = '';
  DATA.allocation.forEach((a, i) => {
    const [name, desc] = a[LANG];
    const li = document.createElement('li');
    li.style.setProperty('--c', a.c);
    li.innerHTML = `<span class="alloc__pct">${fmtDec(a.pct)}%</span><span class="alloc__name">${name} · <span data-idr="${a.idr}" data-short></span></span><span class="alloc__desc">${desc}</span>`;
    const seg = bar.children[i];
    li.addEventListener('mouseenter', () => seg.classList.add('is-on'));
    li.addEventListener('mouseleave', () => seg.classList.remove('is-on'));
    list.appendChild(li);
  });
}

/* ---------- Ganti bahasa ---------- */
let zhFontLoaded = false;
function setLanguage(lang) {
  LANG = lang;
  try { localStorage.setItem('skolahin-lang', lang); } catch {}
  if (lang === 'zh' && !zhFontLoaded) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600&display=swap';
    document.head.appendChild(link);
    zhFontLoaded = true;
  }
  if (typeof applyI18n === 'function') applyI18n(lang);
  renderStudents();
  renderAlloc();
  search.setLanguage();
  applyMoney();
  calc.update();
  // elemen yang dibuat ulang oleh terjemahan langsung tampil, tanpa menunggu animasi masuk
  document.querySelectorAll('main > section.is-in [data-rise]').forEach(el => el.classList.add('is-in'));
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang)));
setLanguage(LANG);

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
