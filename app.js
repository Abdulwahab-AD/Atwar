'use strict';
/* ========== محتوى الموقع: عدّل من هنا ========== */

// اكتب بيانات التواصل لتظهر في أسفل الموقع. الفارغ لا يظهر.
// whatsapp برمز الدولة بلا أصفار أو علامة +، مثل 9665XXXXXXXX
const CONTACT = { whatsapp: '', phone: '', email: '', instagram: '' };

// وضع المجسم في model.js، اسم الخدمة، ورسم أيقونتها (32×32)
const SERVICES = [
  ['design', 'تصميم معماري', 'M16 3v3M13.5 8.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M15 10.8 7 28M17 10.8 25 28M9.6 21.5Q16 25.5 22.4 21.5'],
  ['plans', 'مخططات', 'M12 28H4V4H28V28H20M4 15H11M16 15H19V4M19 15H28M12 28V20A8 8 0 0 1 20 28'],
  ['elev', 'واجهات', 'M2 28H30M5 28V11H17V28M17 28V4H27V28M9 15.5H13V20H9zM20.5 9V23M23.5 9V23'],
  ['land', 'لاندسكيب', 'M2 28H30M12 28V13M12 21 16 17.5M12 4a7 7 0 0 0-3 13.3M12 4a7 7 0 0 1 4.6 12.2M8.9 17.3Q12 18.4 15 17.3M24 28V22M24 14a4 4 0 1 0 0 8a4 4 0 1 0 0-8'],
  ['viz', 'إظهار معماري', 'M3 5H29V27H3zM3 22 11 13.5 18 21M15.5 18.3 20 14 29 22.5M21 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
];
// تصنيفات المشاريع كما تظهر فوق الصور
const TYPES = ['سكني', 'تجاري', 'مساجد', 'لاندسكيب'];

const AREAS = [['الدور الأرضي', 290.14], ['الدور الأول', 267.47], ['دور السطح', 39.56]];

const GALLERY = [
  ['v3', 'المدخل'], ['v4', 'الفناء'], ['v5', 'الزاوية'],
  ['v6', 'الحاجز الخشبي'], ['v7', 'الواجهة الخلفية'], ['v8', 'المواقف'],
];

// كل غرفة: الاسم، المقاس، ثم موضعها فوق الرسم (بنفس إحداثيات DRAW في plans.js)
const PLANS = [
  { id: 'ground', name: 'الأرضي', rooms: [
    ['المدخل الأمامي', '', 419, 90, 496, 222], ['بهو المدخل', '2.2 × 3.9', 428, 232, 498, 354],
    ['المجلس', '5 × 7', 504, 150, 662, 372], ['غرفة الطعام', '5.8 × 4.2', 104, 190, 286, 322],
    ['دورة مياه', '1.9 × 1.6', 294, 322, 352, 372], ['مغاسل', '2 × 1.6', 354, 322, 422, 372],
    ['المعيشة والمطبخ المفتوح', '9.7 × 5', 294, 380, 600, 538], ['الدرج', '3.7 × 4.9', 170, 330, 286, 484],
    ['المصعد', '1.8 × 1.8', 170, 544, 226, 598], ['فناء مفتوح', '', 100, 332, 160, 598],
    ['مطبخ الخدمة', '6 × 5.75', 92, 608, 284, 788], ['مستودع', '6.18 × 2', 88, 798, 284, 858],
    ['غرفة معيشة', '5 × 4.2', 504, 636, 662, 768], ['بهو جانبي', '3 × 2.7', 504, 546, 600, 628],
    ['دورة مياه', '1.8 × 1.7', 607, 492, 663, 546], ['مغاسل', '1.8 × 2.4', 607, 552, 663, 628],
    ['المواقف', '6 × 6', 292, 678, 490, 860]] },
  { id: 'first', name: 'الأول', rooms: [
    ['غرفة نوم 1', '4 × 4.5', 382, 222, 506, 362], ['غرفة نوم 2', '4.2 × 4.2', 180, 182, 312, 312],
    ['غرفة نوم 3', '5 × 4', 512, 652, 670, 776], ['غرفة النوم الرئيسية', '5 × 5.5', 512, 142, 670, 316],
    ['غرفة ملابس', '5 × 4.05', 512, 322, 670, 448], ['غرفة ملابس', '1.8 × 3.55', 512, 534, 570, 644],
    ['حمّام', '3 × 4', 576, 456, 670, 580], ['حمّام', '3 × 1.8', 576, 588, 670, 644],
    ['حمّام', '1.8 × 2.5', 320, 182, 374, 258], ['صالة العائلة', '6.5 × 5', 302, 370, 508, 526],
    ['غسيل', '1.8 × 3', 180, 596, 236, 690], ['مستودع', '3.6 × 2.55', 180, 698, 292, 776],
    ['الدرج', '3.7 × 4.9', 180, 318, 296, 474], ['المصعد', '1.8 × 1.8', 180, 534, 236, 590],
    ['فناء مفتوح', '', 104, 322, 170, 586]] },
  { id: 'roof', name: 'السطح', rooms: [
    ['الدرج', '3.7 × 4.9', 123, 330, 240, 484], ['المصعد', '1.8 × 1.8', 123, 546, 180, 602],
    ['فناء مفتوح', '', 48, 334, 114, 598], ['تراس السطح', '', 113, 141, 628, 800, [[113, 182], [328, 182], [328, 222], [445, 222], [445, 141], [628, 141], [628, 800], [448, 800], [448, 548], [245, 548], [245, 323], [113, 323]]],
    ['سطح منخفض', '', 123, 610, 236, 790]] },
  { id: 'site', name: 'الموقع العام', rooms: [
    ['المدخل الأمامي', '', 416, 100, 492, 186], ['السطح الرئيسي', '', 160, 147, 675, 804, [[160, 188], [375, 188], [375, 227], [492, 227], [492, 147], [675, 147], [675, 804], [494, 804], [494, 553], [295, 553], [295, 327], [160, 327]]], ['سطح الدرج', '', 160, 327, 295, 615],
    ['فناء مفتوح', '', 90, 338, 160, 604], ['المواقف', '6 × 6', 292, 640, 494, 802], ['المدخل الخلفي', '', 496, 806, 660, 866]] },
];

// كتل المشاريع بالمتر: [x, y, z, عرض, عمق, ارتفاع, نوع]
// الأنواع: t خشب، w ماء. المسقط والواجهة في صفحة المشروع يُرسمان من هذه الأرقام.
const PROJECTS = [
  { id: 'mosque', color: 'terra', name: 'مسجد الحي', type: 'مساجد', place: 'الرياض',
    boxes: [[4, 0, 0, 22, 20, 8], [7, 2, 8, 16, 12, 2.5], [10, 4, 10.5, 9, 7, 2], [0, 20, 0, 9, 5, 8],
      [9, 20, 0, 12, 2, 6, 't'], [9, 20, 6, 12, 5, 2], [21, 20, 0, 3, 5, 8], [24, 20, 0, 4, 4, 22], [28, 14, 0, 8, 9, 6.5]] },
  { id: 'retreat', color: 'blue', name: 'استراحة العلا', type: 'سكني', place: 'العلا',
    boxes: [[4, 0, 0, 14, 6, 3.5], [0, 6, 0, 16, 6, 4], [16, 6, 0, 10, 6, 4, 't'], [26, 6, 0, 7, 7, 3.6],
      [11, 5, 4, 18, 10, .8], [5, 16, 0, 20, 8, .1, 'w']] },
  { id: 'office', color: 'yellow', name: 'مبنى مكاتب', type: 'تجاري', place: 'الرياض',
    boxes: [[2, 2, 0, 16, 16, 4.5, 't'], [0, 0, 4.5, 20, 20, .8], [.6, .6, 5.3, 18.8, 18.8, 3.3, 't'], [0, 0, 8.6, 20, 20, .8],
      [.6, .6, 9.4, 18.8, 18.8, 3.3, 't'], [0, 0, 12.7, 20, 20, .8], [3, 0, 13.5, 17, 17, 7]] },
  { id: 'houses', color: 'terra', name: 'تاون هاوس', type: 'سكني', place: 'جدة',
    boxes: [0, 1, 2].flatMap(i => { const x = i * 9, y = 8 - i * 4; return [
      [x, y, 0, 9, 16, 7.5], [x + 1, y + 1, 7.5, 6, 9, 3], [x + 2, y + 16, 3.5, 5, 2.2, 3.6, 't'], [x, y + 20, 0, 5, .6, 1.4]]; }) },
  { id: 'library', color: 'green', name: 'حديقة عامة', type: 'لاندسكيب', place: 'الأحساء',
    tree: [21, 17], boxes: [[0, 0, 0, 34, 9, 5.5], [0, 9, 0, 7, 19, 5.5], [7, 9, 0, 1.2, 19, 3.6, 't'], [8.2, 9, 0, 17.6, 1.2, 3.6, 't'],
      [25.8, 9, 0, 1.2, 19, 3.6, 't'], [27, 9, 0, 7, 19, 5.5], [10, 19, 0, 8, 6, .1, 'w'], [0, 28, 0, 11, 6, 4.5], [23, 28, 0, 11, 6, 4.5]] },
];

/* ========== الأدوات ========== */
const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const n = v => +v.toFixed(2);

function bounds(boxes) {
  const lo = i => Math.min(...boxes.map(b => b[i])), hi = i => Math.max(...boxes.map(b => b[i] + b[i + 3]));
  return { x1: lo(0), y1: lo(1), x2: hi(0), y2: hi(1), z2: hi(2) };
}
/* المسقط والواجهة من الكتل نفسها */
const rect = (x, y, w, h, a) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" ${a}/>`;
function planSvg(m) {
  const B = m.bb ||= bounds(m.boxes), low = m.boxes.filter(b => b[2] === 0), up = m.boxes.filter(b => b[2] > 0);
  let s = '';
  for (const [x, y, , w, d, , t] of low) {
    if (t === 'w') s += rect(x, y, w, d, 'fill="var(--tm)" stroke="currentColor" stroke-width=".1"');
    else if (Math.min(w, d) < 2.5 && t !== 't') s += rect(x, y, w, d, 'fill="currentColor"');
    else if (t === 't') {
      s += rect(x, y, w, d, 'fill="var(--pc)" stroke="currentColor" stroke-width=".1"');
      if (w >= d) for (let i = .3; i < w; i += .8) s += rect(x + i, y + d - .6, .2, .6, 'fill="var(--tm)"');
      if (d > w || d > 5) for (let i = .3; i < d; i += .8) s += rect(x + w - .6, y + i, .6, .2, 'fill="var(--tm)"');
    } else s += rect(x + .25, y + .25, w - .5, d - .5, 'fill="var(--pc)" stroke="currentColor" stroke-width=".5"');
  }
  for (const [x, y, , w, d] of up) s += rect(x, y, w, d, 'fill="none" stroke="currentColor" stroke-width=".09" stroke-dasharray=".5 .4"');
  if (m.tree) s += `<circle cx="${m.tree[0]}" cy="${m.tree[1]}" r="3.4" fill="var(--tm)" stroke="currentColor" stroke-width=".1"/><circle cx="${m.tree[0]}" cy="${m.tree[1]}" r=".35" fill="currentColor"/>`;
  return `<svg viewBox="${B.x1 - 2} ${B.y1 - 2} ${B.x2 - B.x1 + 4} ${B.y2 - B.y1 + 4}" role="img" aria-label="مسقط ${m.name}">${s}</svg>`;
}
function elevSvg(m) {
  const B = m.bb ||= bounds(m.boxes);
  let s = '';
  for (const [x, , z, w, , h, t] of [...m.boxes].filter(b => b[6] !== 'w').sort((a, b) => a[1] + a[4] - b[1] - b[4])) {
    s += rect(x, -z - h, w, h, 'fill="var(--pc)" stroke="currentColor" stroke-width=".14"');
    if (t === 't') for (let i = .3; i < w - .1; i += .7) s += rect(x + i, -z - h, .22, h, 'fill="var(--tm)"');
    else for (let j = 2.4; j < h - .8; j += 2.4) s += `<path d="M${x} ${n(-z - h + j)}h${w}" stroke="currentColor" stroke-width=".06"/>`;
  }
  s += `<path d="M${B.x1 - 3} 0H${B.x2 + 3}" stroke="currentColor" stroke-width=".3"/><path d="M${B.x1 - 3} ${-B.z2}H${B.x2 + 3}" stroke="currentColor" stroke-width=".07" stroke-dasharray="1.6 .5 .3 .5"/>`;
  return `<svg viewBox="${B.x1 - 3} ${-B.z2 - 1.5} ${B.x2 - B.x1 + 6} ${B.z2 + 2.5}" role="img" aria-label="الواجهة الأمامية، ${m.name}">${s}</svg>`;
}

const stageHtml = m => `<div class="stage"><img src="img/${m.img || m.id}.jpg" alt="${m.name}، تصوّر خارجي" width="1650" height="1240"></div>`;

const CINEMA = true; // الطابع السينمائي، وشكله في cinema.css

/* ========== بناء الصفحة ========== */
{
  // الشريط: يظهر الشعار الصغير فيه بعد أن يثبت، ويعلّم القسم الحالي
  const bar = $('#top'), marks = [...bar.querySelectorAll('a:not(.mark)')];
  const track = () => {
    const home = !$('#homeView').hidden;
    bar.classList.toggle('on', !home || $('#home').getBoundingClientRect().bottom < 1);
    if (CINEMA && home) $('#home').style.setProperty('--s', Math.min(1, scrollY / innerHeight).toFixed(3));
    let now = '';
    for (const a of marks) {
      const el = document.getElementById(a.hash.slice(1));
      if (el.offsetParent !== null && el.getBoundingClientRect().top < innerHeight * .4) now = a.hash;
    }
    if (innerHeight + scrollY > document.documentElement.scrollHeight - 4) now = home && location.hash === '#services' ? '#services' : '#contact';
    if (!home && now !== '#contact') now = '#work';
    marks.forEach(a => a.hash === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', track, { passive: true });
  addEventListener('resize', track);

  // السور
  $('#fence').addEventListener('input', e => $('#cmp').style.setProperty('--c', e.target.value));

  // المساحات
  const total = AREAS.reduce((s, a) => s + a[1], 0);
  $('#areas').innerHTML = AREAS.map(([k, v]) => `<div><dt>${k}</dt><dd><bdi>${v.toFixed(2)}</bdi> م²</dd><i style="width:${v / AREAS[0][1] * 100}%"></i></div>`).join('') +
    `<div class="sum"><dt>الإجمالي</dt><dd><bdi>${total.toFixed(2)}</bdi> م²</dd></div>`;

  // المعرض
  const gal = $('#gal');
  gal.innerHTML = GALLERY.map(([f, t]) => `<figure><div class="grain"><img src="img/${f}.jpg" alt="${t}" width="1382" height="1536" loading="lazy"></div><figcaption>${t}</figcaption></figure>`).join('');
  const move = d => gal.scrollBy({ left: -d * (gal.firstChild.offsetWidth + 14), behavior: calm ? 'auto' : 'smooth' });
  $('#gNext').onclick = () => move(1); $('#gPrev').onclick = () => move(-1);
  gal.addEventListener('keydown', e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { e.preventDefault(); move(d); } });

  // المخططات
  const sheet = $('#sheet'), rooms = $('#rooms');
  const pick = i => document.querySelectorAll('#sheet button,#rooms button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
  const showPlan = p => {
    const d = DRAW[p.id];
    document.querySelectorAll('#planTabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === p.id));
    sheet.style.aspectRatio = `${d.w}/936`;
    sheet.innerHTML = p.rooms.map(([t, , x, y, X, Y, shape], i) =>
      `<button tabindex="-1" data-i="${i}" aria-label="${t}" style="left:${x / d.w * 100}%;top:${y / 9.36}%;width:${(X - x) / d.w * 100}%;height:${(Y - y) / 9.36}%${shape ? `;clip-path:polygon(${shape.map(([a, b]) => `${(a - x) / (X - x) * 100}% ${(b - y) / (Y - y) * 100}%`)})` : ''}">${i + 1}</button>`).join('') +
      `<svg viewBox="0 0 ${d.w} 936" role="img" aria-label="مخطط ${p.name}"><path class="thin" d="${d.thin}"/>${d.line ? `<path class="line" d="${d.line}"/>` : ''}<path class="wall" fill-rule="evenodd" d="${d.wall}"/></svg>`;
    rooms.innerHTML = p.rooms.map(([t, s], i) => `<li><button data-i="${i}"><b>${i + 1}</b><span>${t}</span><span>${s}</span></button></li>`).join('');
    pick({ ground: 6, first: 9, roof: 3, site: 1 }[p.id]);
  };
  for (const box of [sheet, rooms]) for (const ev of ['pointerover', 'click', 'focusin'])
    box.addEventListener(ev, e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
  $('#planTabs').innerHTML = PLANS.map(p => `<button data-id="${p.id}">${p.name}</button>`).join('');
  $('#planTabs').onclick = e => { const p = PLANS.find(p => p.id === e.target.dataset.id); if (p) showPlan(p); };
  showPlan(PLANS[0]);

  // الأعمال وتصنيفها
  $('#grid').innerHTML = [{ id: 'villa', name: 'فيلا الفناء', type: 'سكني' }, ...PROJECTS].map(m =>
    `<a class="card" href="#${m.id}" data-type="${m.type}"><div class="stage shot" data-id="${m.id}"></div><h3>${m.name}</h3><p>${m.type}</p></a>`).join('');
  $('#types').innerHTML = ['الكل', ...TYPES].map((t, i) => `<button aria-pressed="${!i}">${t}${i ? '' : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 2.5h13L9.7 8.3v5.2l-3.4-1.8V8.3z"/></svg>'}</button>`).join('');
  $('#types').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    document.querySelectorAll('#types button').forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('.card').forEach(c => { c.hidden = b !== b.parentNode.firstChild && c.dataset.type !== b.textContent; });
  };

  // لقطات الرئيسية: حبر أسود على لون من ألوان الطابع، تتبدل اللقطة ولونها عشوائيًا. الغلاف من كل الأعمال، والفيلا من صورها،
  // والمشروع المتخيّل له صورة واحدة فتتبدل زاوية قصّها. صفحات المشاريع تبقى ملوّنة وثابتة.
  const INKS = ['#c9473f', '#5b95c0', '#4f9140', '#dfa23f', '#8d9583', '#c9964a'];
  const VSHOTS = [1, 2, 3, 4, 5, 6, 7, 8].map(i => 'v' + i);
  const rnd = (a, b) => a + Math.random() * (b - a), any = a => a[Math.floor(Math.random() * a.length)];
  const shots = [...document.querySelectorAll('.shot')].map(el => ({ el, now: '', busy: false,
    pool: el.id === 'cover' ? [...VSHOTS, ...PROJECTS.map(p => p.id)] : el.dataset.id === 'villa' ? VSHOTS : [el.dataset.id] }));
  const onScreen = f => { const r = f.el.getBoundingClientRect(); return r.bottom > 60 && r.top < innerHeight; };
  const swap = async f => {
    if (f.busy) return;
    f.busy = true;
    const one = f.pool.length === 1, src = one ? f.pool[0] : any(f.pool.filter(x => x !== f.now)), img = new Image(), lay = document.createElement('div');
    const used = (f.now ? shots.filter(x => x === f || onScreen(x)) : shots).map(x => x.ink), free = INKS.filter(c => !used.includes(c));
    f.ink = any(free.length ? free : INKS.filter(c => c !== f.ink));
    lay.style.background = f.ink; lay.append(img);
    img.alt = ''; img.src = `img/${src}.jpg`;
    if (one && f.now) { img.style.transformOrigin = `${rnd(10, 90)}% ${rnd(35, 85)}%`; img.style.transform = `scale(${rnd(1, 2)})`; }
    try { await img.decode(); } catch { f.busy = false; return; }
    const old = [...f.el.children];
    f.el.append(lay);
    lay.offsetWidth; // يثبّت البداية قبل التلاشي
    lay.classList.add('in');
    f.now = src;
    setTimeout(() => { old.forEach(o => o.remove()); f.busy = false; }, calm ? 0 : CINEMA ? 1650 : 900);
  };
  shots.forEach(swap);
  let moving = false; // لا تتبدل الصور ولا يدور المجسم أثناء النزول
  const tick = () => {
    if (!moving && !document.hidden && !$('#homeView').hidden && !$('#dlg').open) {
      const seen = shots.filter(onScreen);
      if (seen.length) swap(any(seen));
    }
    setTimeout(tick, CINEMA ? onScreen(shots[0]) ? rnd(5000, 6500) : rnd(2400, 3800) : rnd(1800, 3600));
  };
  setTimeout(tick, 2500);

  // الخدمات: المجسم يتحول حسب الخدمة، ويتنقل وحده إلى أن يختار الزائر
  $('#servList').innerHTML = SERVICES.map(([, t, d], i) => `<button data-serv="${i}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg><span>${t}</span></button>`).join('');
  const inView = el => { const r = el.getBoundingClientRect(); return !document.hidden && !$('#dlg').open && r.height > 0 && r.bottom > 48 && r.top < innerHeight; };
  const servSeen = () => inView($('#servList')) || inView($('#services h2')), pose = startServices($('#servModel'), () => !moving && servSeen(), calm);
  let serv = 0;
  const showServ = i => {
    serv = i;
    pose(SERVICES[i][0]);
    [...$('#servList').children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  };
  showServ(0);
  const servAuto = calm ? 0 : setInterval(() => { if (servSeen()) showServ((serv + 1) % SERVICES.length); }, 4500);
  $('#servList').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { clearInterval(servAuto); showServ(+b.dataset.serv); }
  });

  // التواصل
  // الأيقونة تصير رابطًا حين يُكتب حسابها في CONTACT أعلى الملف
  const { whatsapp, email, phone, instagram } = CONTACT;
  $('#contactLinks').innerHTML = [
    ['انستقرام', instagram && `https://instagram.com/${instagram}`, 'M10 4H22A6 6 0 0 1 28 10V22A6 6 0 0 1 22 28H10A6 6 0 0 1 4 22V10A6 6 0 0 1 10 4M10.5 16a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0M22.6 9.4h.01'],
    ['واتساب', whatsapp && `https://wa.me/${whatsapp}`, 'M4 28 5.7 21.9A12 12 0 1 1 10.1 26.3zM11.6 10.2C10.4 11 10.3 12.7 11.2 14.6A12 12 0 0 0 17.4 20.8C19.3 21.7 21 21.6 21.8 20.4L22 18.9 18.9 17.3 17.5 18.8A9 9 0 0 1 13.2 14.5L14.7 13.1 13.1 10z'],
    ['إيميل', email && `mailto:${email}`, 'M3 7H29V25H3zM3 7.5 16 18 29 7.5'],
    phone && ['اتصال', `tel:${phone}`, 'M9 4 13 11 10.5 13.5A16 16 0 0 0 18.5 21.5L21 19 28 23V26A2 2 0 0 1 26 28A22 22 0 0 1 4 6A2 2 0 0 1 6 4z'],
  ].filter(Boolean).map(([t, href, d]) => {
    const tag = href ? 'a' : 'span';
    return `<${tag}${href ? ` href="${href}" target="_blank" rel="noopener"` : ''}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg>${t}</${tag}>`;
  }).join('');

  // صفحة المشروع
  const dlg = $('#dlg');
  const open = i => {
    const m = PROJECTS[i], N = PROJECTS.length;
    dlg.className = m.color;
    dlg.innerHTML = `<div class="bar"><h2 id="dTitle">${m.name}</h2><button data-go="${(i + N - 1) % N}">السابق</button><button data-go="${(i + 1) % N}">التالي</button><button data-x>إغلاق</button></div>
      ${stageHtml(m)}
      <p class="kind">${m.type}، ${m.place}</p>
      <div class="draw"><figure>${planSvg(m)}<figcaption>المخطط</figcaption></figure><figure>${elevSvg(m)}<figcaption>الواجهة</figcaption></figure></div>`;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  };
  dlg.addEventListener('click', e => {
    const go = e.target.dataset.go;
    if (go) location.hash = PROJECTS[go].id;
    else if (e.target === dlg || 'x' in e.target.dataset) dlg.close();
  });
  dlg.addEventListener('close', () => { if (PROJECTS.some(p => '#' + p.id === location.hash)) history.replaceState(null, '', '#work'); });
  // الصفحات: الرئيسية، والفيلا (#villa و #plans)، وصفحات التصوّرات
  let trip = 0, first = true; // كل انتقال جديد يلغي الذي قبله
  const route = () => {
    trip++;
    moving = false;
    const jump = first, was = $('#homeView').hidden;
    first = false;
    const id = location.hash.slice(1), i = PROJECTS.findIndex(p => p.id === id), onVilla = id === 'villa' || id === 'plans';
    // قسم التواصل مشترك، فيبقى الزائر في صفحته
    if (id !== 'contact') { $('#villaView').hidden = !onVilla; $('#homeView').hidden = $('#home').hidden = onVilla; }
    if (CINEMA && !jump && was !== $('#homeView').hidden) {
      $('#cut')?.remove();
      const cut = document.createElement('div');
      cut.id = 'cut';
      cut.onanimationend = () => cut.remove();
      document.body.append(cut);
    }
    track();
    if (i >= 0) return open(i);
    if (dlg.open) dlg.close();
    // داخل الصفحة نفسها ننزل بنعومة، وعند تبدّل الصفحة ننتقل مباشرة
    if (id) glide(id === 'villa' || id === 'home' ? null : document.getElementById(id), jump || was !== $('#homeView').hidden);
  };
  // نزول ناعم إلى القسم (أو أعلى الصفحة). لمسة الزائر توقفه
  const glide = (el, instant) => {
    const mine = trip, from = scrollY, t0 = performance.now();
    const goal = () => el ? clampY(scrollY + el.getBoundingClientRect().top - 47) : 0;
    const clampY = y => Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight));
    const put = y => scrollTo({ top: y, behavior: 'instant' });
    if (instant || calm) return put(goal());
    const ms = Math.min(1500, 700 + Math.abs(goal() - from) * .35);
    moving = true;
    const step = t => {
      if (mine !== trip) return;
      const u = Math.min(1, Math.max(0, (t - t0) / ms)), e = u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2;
      put(from + (goal() - from) * e);
      if (u < 1) requestAnimationFrame(step); else moving = false;
    };
    requestAnimationFrame(step);
  };
  for (const ev of ['touchstart', 'wheel', 'keydown']) addEventListener(ev, () => { trip++; moving = false; }, { passive: true });
  // الروابط الداخلية: السكربت وحده ينقل، فلا يتزاحم مع تمرير المتصفح
  addEventListener('click', e => {
    const a = e.target.closest?.('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (a.hash !== location.hash) {
      try { history.pushState(null, '', a.hash); } catch { location.hash = a.hash; return; }
    }
    route();
  });
  addEventListener('hashchange', route);
  route();

  // ظهور الأقسام عند الوصول إليها
  if (CINEMA && !calm) {
    const eye = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); eye.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.card,#types,#services h2,.servs,#contact h2,#contactLinks,.villa>*,.gal-h,.gal,#plans .head,.plan').forEach(el => {
      el.classList.add('rise');
      if (el.matches('.card')) el.style.setProperty('--d', [...el.parentNode.children].indexOf(el) % 3 * .14 + 's');
      eye.observe(el);
    });
  }

  // المجسم يبدأ بعد المقدمة، ويتوقف إذا خرج من الشاشة
  startModel($('#model'), () => !moving && !document.hidden && !$('#intro') && !$('#dlg').open && !$('#home').hidden && $('#home').getBoundingClientRect().bottom > 120, calm);

  // المقدمة: نص ثانية تنفتح فتحة الشعار، ثانية لقطات تذوب في بعضها، ثم يسودّ الشعار وينكشف الموقع. لمسة تتخطاها.
  const intro = $('#intro');
  if (location.hash && location.hash !== '#home') intro.remove();
  else {
    // رقم اللقطة في img/intro.jpg ولونها
    const FRAMES = [[0, '#dfa23f'], [1, '#5b95c0'], [3, '#8d9583'], [5, '#c9964a'], [7, '#5b95c0'], [8, '#4f9140']], win = intro.firstChild, sheet = new Image();
    win.innerHTML = FRAMES.map(([f, c]) => `<b style="background-color:${c};background-position-y:${f / 8 * 100}%"></b>`).join('');
    win.firstChild.style.transition = 'none';
    win.firstChild.className = 'in';
    history.scrollRestoration = 'manual';
    scrollTo({ top: 0, behavior: 'instant' });
    if (CINEMA && !calm) document.documentElement.classList.add('curtain');
    let done = false, timer;
    const end = () => {
      if (done) return;
      done = true;
      clearInterval(timer);
      intro.classList.add('open', 'end');
      // الستارة تنفتح من خلف الشعار
      const root = document.documentElement.classList;
      if (root.contains('curtain')) {
        root.add('opening');
        setTimeout(() => root.remove('curtain'), 150);
        setTimeout(() => root.remove('opening'), 1950);
      }
      setTimeout(() => intro.remove(), 500);
    };
    const start = () => {
      if (done || intro.classList.contains('open')) return;
      const r = $('.hero h1 svg').getBoundingClientRect();
      Object.assign(win.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      win.offsetWidth;
      intro.classList.add('open');
      let k = 0;
      // من يفضّل تقليل الحركة يرى لقطة واحدة ثابتة
      if (!calm) setTimeout(() => { timer = setInterval(() => { if (++k < FRAMES.length) win.children[k].className = 'in'; }, 200); }, 260);
      setTimeout(end, 1550);
    };
    sheet.src = 'img/intro.jpg';
    sheet.decode().then(start, end);
    setTimeout(() => { if (!intro.classList.contains('open')) end(); }, 2500);
    intro.addEventListener('pointerdown', end);
  }
}
