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

// عرض الفيلا من ملف ATWAR_architecture_drawings_A3_v79.pdf صفحة صفحة بلا لوحات الواجهات والموقع العام، والأدوار من الأرضي إلى السطح (img/deck/<رقم الصفحة>).
// صفحات الصور: الصورة، وفوقها t كتابة الصفحة، والغلاف كذلك (1 و1t). واللوحات طبقات شفافة مجموعها اللوحة الأصلية: a ثابتة (العنوان والجدول)، b الجدران، c الرسم
const DECK = [
  [2, 'الواجهة الأمامية'], [3, 'الواجهة من الشارع بدون السور'], [4, 'تفاصيل المدخل'], [5, 'الفناء المفتوح'], [6, 'منظور الزاوية'], [7, 'الشرائح الخشبية'], [8, 'الواجهة الخلفية'], [9, 'مدخل المواقف'],
  [12, 'مخطط الدور الأرضي'], [11, 'مخطط الدور الأول'], [10, 'مخطط السطح']];
// غرف المخططات على اللوحة (2400 × 1697): الاسم، المقاس، ثم نقاط الحدود. الترتيب نفسه في جدول اللوحة
const ROOMS = {
  10: [
    ['الدرج', '3.7 × 4.9', [[940, 633], [1069, 633], [1069, 802], [940, 802]]],
    ['المصعد', '1.8 × 1.8', [[940, 871], [1003, 871], [1003, 932], [940, 932]]],
    ['فناء مفتوح', '', [[858, 637], [930, 637], [930, 928], [858, 928]]],
    ['تراس السطح', '', [[929, 470], [1166, 470], [1166, 514], [1294, 514], [1294, 425], [1496, 425], [1496, 1150], [1298, 1150], [1298, 873], [1074, 873], [1074, 625], [929, 625]]],
    ['سطح منخفض', '', [[940, 941], [1065, 941], [1065, 1139], [940, 1139]]],
  ],
  11: [
    ['غرفة نوم 1', '4 × 4.5', [[1225, 514], [1362, 514], [1362, 668], [1225, 668]]],
    ['غرفة نوم 2', '4.2 × 4.2', [[1003, 470], [1148, 470], [1148, 613], [1003, 613]]],
    ['غرفة نوم 3', '5 × 4', [[1368, 987], [1542, 987], [1542, 1124], [1368, 1124]]],
    ['غرفة النوم الرئيسية', '5 × 5.5', [[1368, 426], [1542, 426], [1542, 618], [1368, 618]]],
    ['غرفة ملابس', '5 × 4.05', [[1368, 624], [1542, 624], [1542, 763], [1432, 763], [1432, 716], [1368, 716]]],
    ['غرفة ملابس', '1.8 × 3.55', [[1368, 857], [1432, 857], [1432, 978], [1368, 978]]],
    ['حمّام', '3 × 4', [[1439, 772], [1542, 772], [1542, 908], [1439, 908]]],
    ['حمّام', '3 × 1.8', [[1439, 917], [1542, 917], [1542, 978], [1439, 978]]],
    ['حمّام', '1.8 × 2.5', [[1157, 470], [1216, 470], [1216, 554], [1157, 554]]],
    ['صالة العائلة', '6.5 × 5', [[1137, 677], [1364, 677], [1364, 849], [1137, 849]]],
    ['غسيل', '1.8 × 3', [[1003, 926], [1065, 926], [1065, 1029], [1003, 1029]]],
    ['مستودع', '3.6 × 2.55', [[1003, 1038], [1126, 1038], [1126, 1124], [1003, 1124]]],
    ['الدرج', '3.7 × 4.9', [[1003, 620], [1131, 620], [1131, 791], [1003, 791]]],
    ['المصعد', '1.8 × 1.8', [[1003, 857], [1065, 857], [1065, 919], [1003, 919]]],
    ['فناء مفتوح', '', [[919, 624], [992, 624], [992, 915], [919, 915]]],
  ],
  12: [
    ['المدخل الأمامي', '', [[1265, 369], [1350, 369], [1350, 514], [1265, 514]]],
    ['بهو المدخل', '2.2 × 3.9', [[1275, 525], [1352, 525], [1352, 659], [1275, 659]]],
    ['المجلس', '5 × 7', [[1358, 435], [1532, 435], [1532, 679], [1358, 679]]],
    ['غرفة الطعام', '5.8 × 4.2', [[918, 479], [1119, 479], [1119, 624], [918, 624]]],
    ['دورة مياه', '1.9 × 1.6', [[1127, 624], [1191, 624], [1191, 679], [1127, 679]]],
    ['مغاسل', '2 × 1.6', [[1193, 624], [1268, 624], [1268, 679], [1193, 679]]],
    ['المعيشة والمطبخ المفتوح', '9.7 × 5', [[1127, 688], [1464, 688], [1464, 862], [1127, 862]]],
    ['الدرج', '3.7 × 4.9', [[991, 633], [1119, 633], [1119, 802], [991, 802]]],
    ['المصعد', '1.8 × 1.8', [[991, 868], [1053, 868], [1053, 928], [991, 928]]],
    ['فناء مفتوح', '', [[914, 635], [980, 635], [980, 928], [914, 928]]],
    ['مطبخ الخدمة', '6 × 5.75', [[905, 939], [1116, 939], [1116, 1137], [905, 1137]]],
    ['مستودع', '6.18 × 2', [[901, 1148], [1116, 1148], [1116, 1214], [901, 1214]]],
    ['غرفة معيشة', '5 × 4.2', [[1358, 970], [1532, 970], [1532, 1115], [1358, 1115]]],
    ['بهو جانبي', '3 × 2.7', [[1358, 871], [1464, 871], [1464, 961], [1358, 961]]],
    ['دورة مياه', '1.8 × 1.7', [[1472, 811], [1533, 811], [1533, 871], [1472, 871]]],
    ['مغاسل', '1.8 × 2.4', [[1472, 877], [1533, 877], [1533, 961], [1472, 961]]],
    ['المواقف', '6 × 6', [[1125, 1016], [1343, 1016], [1343, 1216], [1125, 1216]]],
  ],
};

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

  // عرض الفيلا
  let moving;
  // كل مرور على صورة يدخلها بانزلاق سريع لليمين، ويُعاد إذا خرجت من الشاشة ورجعت
  const pass = CINEMA && !calm && new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) e.target.classList.remove('pass');
    else if (e.intersectionRatio > .12) e.target.classList.add('pass');
  }), { threshold: [0, .13] });
  const slide = el => { if (pass) { el.classList.add('slide'); pass.observe(el); } };
  // الغلاف: كل سطر من معلوماته شريحة من الصورة نفسها (من أعلى ٪، إلى ٪) تظهر بعد التي قبلها
  const face = $('#face');
  // والرسمة أعمدة تنزلق عكس بعضها حتى تكتمل
  const COLS = 12;
  $('#face .art').innerHTML = Array.from({ length: COLS }, (_, i) =>
    `<img src="img/deck/1.webp" alt="${i ? '' : 'غلاف عرض فيلا الفناء'}" style="clip-path:inset(0 ${(100 - (i + 1) * 100 / COLS - (i < COLS - 1 ? .05 : 0)).toFixed(2)}% 0 ${(i * 100 / COLS).toFixed(2)}%);--y:${i % 2 ? 101 : -101}%;--d:${(.5 + i * .05).toFixed(2)}s">`).join('');
  $('#down').onclick = () => { trip++; glide(deck.firstElementChild); };
  face.insertAdjacentHTML('beforeend', `<span class="info">${[[0, 21], [21, 38], [38, 47.5], [47.5, 62], [62, 83], [83, 100]].map(([a, b], i) =>
    `<img src="img/deck/1t.webp" alt="" style="clip-path:inset(${a}% 0 ${100 - b}%);--d:${(1.05 + i * .13).toFixed(2)}s">`).join('')}</span>`);
  const deck = $('#deck'), zoom = $('#zoom');
  deck.insertAdjacentHTML('beforeend', DECK.map(([n, t]) => {
    const floor = ROOMS[n], img = (f, alt) => `<img${f.slice(-1) > '9' ? ` class="${f.slice(-1)}"` : ''} src="img/deck/${f}.webp" alt="${alt}" width="2400" height="1697" loading="lazy">`;
    const inside = !floor ? `<span class="ph">${img(n + '', t)}</span>${img(n + 't', '')}` :
      `<i class="lit"></i><i class="row"></i>${img(n + 'a', t)}${img(n + 'b', '')}${img(n + 'c', '')}<span class="say"><b></b><bdi></bdi></span>`;
    return `<button class="pg ${floor ? 'floor' : 'film'}"${floor ? ` data-p="${n}"` : ''}${n === 12 ? ' id="plans"' : ''}>${inside}</button>`;
  }).join(''));
  // ضغطة تكبّر اللوحة، وضغطة ترجعها
  deck.onclick = e => {
    const pg = e.target.closest('.pg');
    if (!pg) return;
    const r = pg.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, big = pg.cloneNode(true);
    big.removeAttribute('id');
    big.classList.remove('wait', 'drawn');
    big.querySelectorAll('img').forEach(m => m.removeAttribute('loading'));
    zoom.replaceChildren(big);
    zoom.showModal();
    zoom.scrollTo({ left: e.detail ? big.offsetWidth * fx - innerWidth / 2 : 0, top: e.detail ? big.offsetHeight * fy - innerHeight / 2 : 0, behavior: 'instant' });
  };
  zoom.onclick = () => zoom.close();
  // كل لوحة ترسم نفسها مرة واحدة عند الوصول إليها
  if (!calm) {
    const pen = new IntersectionObserver(list => list.forEach(async e => {
      if (!e.isIntersecting) return;
      pen.unobserve(e.target);
      await Promise.all([...e.target.querySelectorAll('img')].map(m => m.decode().catch(() => {})));
      e.target.classList.add('drawn');
    }), { threshold: .4 });
    // الكاميرا تتحرك في اللقطات الظاهرة فقط
    const cam = new IntersectionObserver(list => list.forEach(e => e.target.classList.toggle('live', e.isIntersecting)));
    deck.querySelectorAll('.film').forEach(p => { cam.observe(p); slide(p); });
    deck.querySelectorAll('.floor').forEach(p => { p.classList.add('wait'); pen.observe(p); });
  }

  // الأصفر يتنقل ببطء بين الفراغات عشوائيًا ويسمّيها. كل الأشكال 12 نقطة ليتحوّل بعضها إلى بعض
  const outline = pts => Array.from({ length: 12 }, (_, i) => pts[Math.floor(i * pts.length / 12)]).map(([x, y]) => `${(x / 24).toFixed(2)}% ${(y / 16.97).toFixed(2)}%`).join();
  const explain = pg => {
    const list = ROOMS[pg.dataset.p], say = pg.querySelector('.say');
    if (!pg.bag?.length) pg.bag = list.map((_, i) => i).filter(i => i !== pg.now).sort(() => Math.random() - .5);
    const i = pg.now = pg.bag.pop(), [name, size, pts] = list[i];
    pg.querySelector('.lit').style.clipPath = `polygon(${outline(pts)})`;
    pg.style.setProperty('--row', i);
    pg.classList.remove('told');
    setTimeout(() => { say.firstChild.textContent = name; say.lastChild.textContent = size && size + ' م'; pg.classList.add('lively', 'told'); }, calm || !pg.classList.contains('lively') ? 0 : 900);
  };
  const guide = () => {
    if ($('#villaView').hidden || document.hidden || moving) return;
    // مخطط واحد فقط يتحرك: الأقرب إلى وسط الشاشة
    const off = pg => { const r = pg.getBoundingClientRect(); return Math.abs(r.top + r.bottom - innerHeight) / 2; };
    const pg = [...document.querySelectorAll(zoom.open ? '#zoom [data-p]' : '#villa [data-p]')].sort((a, b) => off(a) - off(b))[0];
    if (!pg || !zoom.open && off(pg) > innerHeight * .6 || pg.classList.contains('wait') && !pg.classList.contains('drawn')) return;
    // أول فراغ بعد أن يكتمل الرسم، ثم واحد كل ست ثوان
    const t = performance.now();
    pg.next ??= t + (pg.classList.contains('wait') ? 3000 : 600);
    if (t < pg.next || calm && pg.now >= 0) return;
    pg.next = t + 6000;
    explain(pg);
  };
  setInterval(guide, 250);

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
  moving = false; // لا تتبدل الصور ولا يدور المجسم أثناء النزول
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
    if (zoom.open) zoom.close();
    // داخل الصفحة نفسها ننزل بنعومة، وعند تبدّل الصفحة ننتقل مباشرة
    if (id === 'villa' && !calm && (was !== $('#homeView').hidden || jump)) {
      face.classList.remove('play');
      face.offsetWidth;
      face.classList.add('play');
    }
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
    document.querySelectorAll('.card').forEach((el, i) => { el.style.setProperty('--d', i % 3 * .07 + 's'); slide(el); });
    const eye = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); eye.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('#types,#services h2,.servs,#contact h2,#contactLinks').forEach(el => {
      el.classList.add('rise');
      eye.observe(el);
    });
  }

  const sound = setupSound($('#snd'));
  // إلى أن يجهز الفيديو
  let soon;
  $('#tape').onclick = e => {
    const b = e.currentTarget;
    b.lastChild.textContent = 'قريبًا';
    b.classList.add('soon');
    clearTimeout(soon);
    soon = setTimeout(() => b.classList.remove('soon'), 2000);
  };

  // المجسم يبدأ بعد المقدمة، ويتوقف إذا خرج من الشاشة
  startModel($('#model'), () => !moving && !document.hidden && !$('#intro') && !$('#dlg').open && !$('#home').hidden && $('#home').getBoundingClientRect().bottom > 120, calm);

  // المقدمة: شاشة سوداء لا يظهر من الشعار فيها إلا خطه الأيسر، موارب كباب يوشك أن يُفتح، وتتبدل فيه اللقطات ببطء. الضغطة تبدأ صوت ورقة تنفتح، ومعه يُرسم الشعار منه إلى اليمين، ثم يسودّ وينكشف الموقع.
  const intro = $('#intro');
  if (location.hash && location.hash !== '#home') intro.remove();
  else {
    // في img/intro.jpg تسع لقطات، ولكل ظهور لون عشوائي
    const win = intro.firstElementChild, sheet = new Image();
    win.innerHTML = '<b></b>'.repeat(9);
    const cells = [...win.children];
    let cell, ink, top = 0, old;
    const show = () => {
      const next = any(cells.filter(c => c !== cell && c !== old)), was = cell;
      ink = any(INKS.filter(c => c !== ink));
      Object.assign(next.style, { backgroundColor: ink, backgroundPositionY: cells.indexOf(next) / 8 * 100 + '%', zIndex: ++top });
      next.className = 'in';
      old = was;
      cell = next;
      // السابقة تختفي بعد أن تغطيها الجديدة
      if (was) setTimeout(() => { if (was !== cell) was.className = ''; }, 800);
    };
    show();
    history.scrollRestoration = 'manual';
    scrollTo({ top: 0, behavior: 'instant' });
    if (CINEMA && !calm) document.documentElement.classList.add('curtain');
    let done = false, entered = false, timer;
    const end = () => {
      if (done) return;
      done = true;
      clearInterval(timer);
      removeEventListener('keydown', enter);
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
    const fit = () => {
      const r = $('.hero h1 svg').getBoundingClientRect();
      Object.assign(win.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    };
    // السكتش: سواد فوق الشعار تشقّه رسومات (مخطط، لاندسكيب، واجهة) تتكاثر حتى تمتلئ فتظهر اللقطات، وخطوط الحدود تُسحب معه وتتجاوز الزوايا
    const sketch = () => {
      // ما كان ظاهرًا من الشعار يبقى ظاهرًا
      const ajar = 1 - (parseFloat(getComputedStyle(win).clipPath.split(' ')[1]) || 100) / 100;
      intro.classList.add('draw');
      const r = win.getBoundingClientRect(), u = r.width / 1432, m = 26, w = r.width + m * 2, h = r.height + m * 2, dpr = Math.min(devicePixelRatio, 2);
      const layer = () => {
        const c = document.createElement('canvas'), g = c.getContext('2d');
        c.width = w * dpr; c.height = h * dpr;
        Object.assign(c.style, { left: r.left - m + 'px', top: r.top - m + 'px', width: w + 'px', height: h + 'px' });
        g.scale(dpr, dpr); g.lineCap = 'butt';
        intro.append(c);
        return g;
      };
      const dark = layer(), pen = layer(), line = (g, x0, y0, x1, y1, bend = 0) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + bend, (y0 + y1) / 2 + bend, x1, y1); g.stroke(); };
      dark.fillRect(0, 0, w, h);
      dark.clearRect(0, 0, m + r.width * ajar, h);
      dark.globalCompositeOperation = 'destination-out';
      // يتقاسم العرضَ 3 إلى 5 رسومات عشوائية، فيها الثلاثة دائمًا ولا يتجاور نوعان متشابهان. الأيسر يسبق، وs مرحلة الرسم من 0 إلى 1
      const W = r.width, H = r.height, cuts = [], int = (a, b) => Math.floor(rnd(a, b + 1));
      const when = (x, s) => x / W * .4 + s * .5;
      const ink = (s, pts, wide = .8, alpha = .65) => cuts.push({ at: when((pts[0][0] + pts.at(-1)[0]) / 2, s), pts: pts.map(([x, y]) => [m + x, m + y]), wide, alpha, v: 0 });
      const fill = (x, s, shape) => cuts.push({ at: when(x, s) + rnd(0, .06), shape });
      const arc = (x, y, rad, from = 0, to = Math.PI * 2, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = from + (to - from) * i / n; return [x + Math.cos(t) * rad, y + Math.sin(t) * rad]; });
      const KINDS = {
        // غرف تنقسم، بأبواب وأدراج وأعمدة وجدران مائلة
        plan(X, V) {
          const split = (x, y, w, h, d) => {
            const s = d * .085, tall = w > h * rnd(.6, 1.6), side = tall ? w : h, len = tall ? h : w;
            if (Math.max(w, h) < 6 || Math.min(w, h) < 2.5 || d > 10) return fill(x + w / 2, Math.min(.95, s), [x, y, w, h]);
            const on = (c, t) => tall ? [x + c, y + t] : [x + t, y + c];
            if (d > 1 && d < 5 && len > 9 && side > 14 && Math.random() < .16) for (let c = 2.5; c < side; c += 2.5) ink(s, [on(c, 0), on(c, len)], .6, .5);
            else if (d > 0 && d < 4 && side > 18 && Math.random() < .14) ink(s, [[x, y + h], [x + w, y]], .8, .6);
            else if (d > 0 && d < 4 && Math.min(w, h) > 16 && Math.random() < .14) ink(s, arc(x + w / 2, y + h / 2, Math.min(w, h) * .36), .8, .6);
            const c = side * rnd(.24, .76), door = len > 15 ? Math.min(9, len * .22) : 0, gap = rnd(.1, .75) * (len - door), wide = Math.max(.6, 1.8 - d * .2), alpha = d < 4 ? .9 : .65;
            ink(s, [on(c, 0), on(c, door ? gap : len)], wide, alpha);
            if (door) { ink(s + .04, [on(c, gap + door), on(c, len)], wide, alpha); ink(s + .06, arc(...on(c, gap), door, 0, Math.PI / 2, 6), .6, .5); }
            if (tall) { split(x, y, c, h, d + 1); split(x + c, y, w - c, h, d + 1); } else { split(x, y, w, c, d + 1); split(x, y + c, w, h - c, d + 1); }
          };
          split(X, 0, V, H, 0);
        },
        // خطوط كنتور تتضاعف، ممر متعرج، وأشجار من الأعلى
        land(X, V) {
          const f = rnd(.03, .06), q = rnd(0, 6), amp = H * rnd(.08, .16), lean = rnd(-.25, .25);
          const wave = (y, k = 1) => Array.from({ length: 19 }, (_, i) => { const x = V * i / 18; return [X + x, y + lean * (x - V / 2) + k * amp * (Math.sin(x * f + q + y * .02) + .4 * Math.sin(x * f * 2.3 + q))]; });
          for (let n = 3, k = 0; k < 4; k++, n *= 2) for (let i = 0; i < n; i++) ink(k * .17 + rnd(0, .05), wave(H * (i + .5) / n * 1.3 - H * .15), 1 - k * .1, .7 - k * .08);
          const path = H * rnd(.3, .7);
          ink(.02, wave(path, 1.6), 1.5, .9); ink(.05, wave(path + 6, 1.6), 1.5, .9);
          for (let i = Math.ceil(V * H / 700); i--;) {
            const rad = Math.min(rnd(3.5, H * .16), V / 2 - 1), x = X + rnd(rad, V - rad), y = rnd(rad, H - rad), s = rnd(.1, .45), rays = int(5, 8), turn = rnd(0, 3);
            ink(s, arc(x, y, rad), .9, .85);
            for (let t = 0; t < rays; t++) { const g = turn + t / rays * Math.PI * 2; ink(s + .07, [[x, y], [x + Math.cos(g) * rad, y + Math.sin(g) * rad]], .6, .6); }
          }
          for (let i = Math.ceil(V * H / 14); i--;) { const x = X + rnd(0, V); fill(x, rnd(.45, .95), { x, y: rnd(0, H), rad: rnd(2.5, 5) }); }
        },
        // كتل بارتفاعات مختلفة فوق خط الأرض: أدوار، نوافذ أو كواسر شمس، ونخل بينها
        face(X, V) {
          const ground = H * .93;
          ink(0, [[X, ground], [X + V, ground]], 1.6, .9);
          for (let x = X; x < X + V - 3;) {
            const w = Math.min(X + V - x, rnd(.35, 1) * H), top = H * rnd(.08, .5), floors = Math.max(1, Math.round((ground - top) / (H * rnd(.2, .32)))), fh = (ground - top) / floors;
            ink(.03, [[x, ground], [x, top], [x + w, top], [x + w, ground]], 1.5, .9);
            for (let k = 0; k < floors; k++) {
              const y = top + k * fh, type = int(0, 2), n = Math.max(1, Math.round(w / (type === 1 ? 3 : rnd(8, 15)))), b = w / n;
              if (k) ink(.14 + k * .03, [[x, y], [x + w, y]], 1, .8);
              for (let i = 0; i < n; i++) {
                const l = x + i * b, s = rnd(.25, .5);
                if (type === 1) ink(s, [[l, y + 1], [l, y + fh - 1]], .7, .65);
                else if (type === 0 || i % 2) {
                  const x0 = l + b * .2, x1 = l + b * .8, y0 = y + fh * .24, y1 = y + fh * (k === floors - 1 ? 1 : .8);
                  ink(s, [[x0, y1], [x0, y0], [x1, y0], [x1, y1], [x0, y1]], .8, .75);
                  ink(s + .1, [[(x0 + x1) / 2, y0], [(x0 + x1) / 2, y1]], .6, .6);
                }
              }
            }
            if (Math.random() < .6) {
              const px = x + rnd(.1, .9) * w, py = H * rnd(.25, .5);
              ink(.12, [[px, ground], [px + 1, py]], 1.1, .85);
              for (let t = 0; t < 7; t++) { const g = Math.PI * (1.08 + t * .14), L = H * .13; ink(.2, [[px + 1, py], [px + 1 + Math.cos(g) * L * .6, py + Math.sin(g) * L * .6], [px + 1 + Math.cos(g) * L, py + Math.sin(g) * L * .5 + 2]], .7, .8); }
            }
            x += w;
          }
          for (let x = 0; x < V; x += 3) for (let y = 0; y < H; y += H / 6) fill(X + x, rnd(.5, .95), [X + x, y, Math.min(3, V - x), H / 6]);
        },
      };
      const names = Object.keys(KINDS).sort(() => Math.random() - .5);
      for (let i = int(0, 2); i--;) names.push(any(Object.keys(KINDS).filter(k => k !== names.at(-1))));
      const share = names.map(() => rnd(.7, 1.3)), all = share.reduce((a, b) => a + b);
      names.reduce((x, k, i) => { const w = W * share[i] / all; KINDS[k](x, w); return x + w; }, 0);
      cuts.sort((a, b) => a.at - b.at);
      // يرسم من الخط ما بين v0 و v1 من طوله
      const trace = (e, v0, v1) => {
        const P = e.pts, L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), sum = L.reduce((a, b) => a + b), a = v0 * sum, b = v1 * sum;
        dark.globalAlpha = e.alpha; dark.lineWidth = e.wide; dark.beginPath();
        for (let i = 0, d = 0, pen = false; i < L.length; d += L[i++]) {
          const f = Math.max(0, (a - d) / L[i]), t = Math.min(1, (b - d) / L[i]), on = k => [P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k];
          if (!(t > f)) continue;
          if (!pen) { dark.moveTo(...on(f)); pen = true; }
          dark.lineTo(...on(t));
        }
        dark.stroke();
      };
      const flood = z => {
        dark.globalAlpha = rnd(.5, .95);
        if (Array.isArray(z)) return dark.fillRect(m + z[0], m + z[1], z[2], z[3]);
        dark.beginPath(); dark.arc(m + z.x, m + z.y, z.rad, 0, Math.PI * 2); dark.fill();
      };
      // الحدود: كل ضلع يبدأ حين يصل القلم إليه، ويُسحب مرتين
      const P = [[0, 0, 51, 0], [0, 342, 51, 342], [0, 342, 0, 0], [51, 0, 51, 342], [75, 8, 376, 8], [75, 324, 75, 8], [75, 324, 376, 8], [91, 342, 381, 28], [91, 342, 381, 342], [381, 28, 381, 342], [395, 22, 1400, 342], [395, 342, 395, 22], [395, 342, 1400, 342], [440, 8, 1432, 8], [440, 8, 1432, 332], [1432, 8, 1432, 332]];
      const edges = P.flatMap(([x0, y0, x1, y1]) => [0, 1].map(k => {
        const L = Math.hypot(x1 - x0, y1 - y0), a = (x1 - x0) / L, b = (y1 - y0) / L, over = rnd(2, 7), j = () => rnd(-.4, .4), at = Math.min(x0, x1) / 1432 * .62 + k * .05;
        return { at, for: .1 + L / 1432 * .28, k, p: [m + x0 * u - a * over + j(), m + y0 * u - b * over + j(), m + x1 * u + a * over + j(), m + y1 * u + b * over + j()] };
      }));
      let n = 0, t0, live = [];
      const step = t => {
        if (done || !dark.canvas.isConnected) return;
        const p = Math.min(1, (t - (t0 ??= t)) / 1800);
        for (; n < cuts.length && (cuts[n].at <= p || p === 1); n++) {
          const e = cuts[n];
          if (e.shape) flood(e.shape); else live.push(e);
        }
        live = live.filter(e => {
          const v = p === 1 ? 1 : Math.min(1, (p - e.at) / .09);
          if (v > e.v) trace(e, e.v, v);
          e.v = v;
          return v < 1;
        });
        pen.clearRect(0, 0, w, h);
        for (const e of edges) {
          const v = Math.min(1, Math.max(0, (p - e.at) / e.for)), [x0, y0, x1, y1] = e.p;
          if (!v) continue;
          pen.strokeStyle = `rgba(232,226,214,${e.k ? .1 : .24})`; pen.lineWidth = e.k ? .5 : .7;
          line(pen, x0, y0, x0 + (x1 - x0) * v, y0 + (y1 - y0) * v);
        }
        if (p < 1) return requestAnimationFrame(step);
        // يصفو الداخل وتبقى الخطوط خفيفة
        dark.canvas.classList.add('clear');
        pen.canvas.classList.add('soft');
        setTimeout(() => { if (!done) sound.black(); end(); }, 250);
      };
      requestAnimationFrame(step);
    };
    const start = () => {
      if (done) return;
      fit();
      addEventListener('resize', () => { if (done) return; if (intro.classList.contains('draw')) end(); else fit(); });
      win.offsetWidth;
      intro.classList.add('open');
      intro.focus({ preventScroll: true });
      // من يفضّل تقليل الحركة يرى لقطة واحدة ثابتة، ويدخل مباشرة
      if (!calm) timer = setInterval(show, 1100);
    };
    const enter = e => {
      if (entered || e.type === 'keydown' && (e.key === 'Tab' || e.ctrlKey || e.metaKey || e.altKey)) return;
      entered = true;
      intro.classList.add('enter');
      if (calm || !intro.classList.contains('open')) return end();
      if (!sound.on()) return sketch();
      // الرسم يبدأ مع صوت الورقة، وإن تأخر الصوت أكثر من ثانية لا ننتظره
      Promise.race([sound.start, new Promise(go => setTimeout(go, 1000))]).then(sketch);
    };
    sheet.src = 'img/intro.jpg';
    sheet.decode().then(start, end);
    setTimeout(() => { if (!intro.classList.contains('open')) end(); }, 4500);
    intro.addEventListener('click', enter);
    addEventListener('keydown', enter);
  }
}
