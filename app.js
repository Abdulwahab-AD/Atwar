'use strict';
/* ========== محتوى الموقع: عدّل من هنا ========== */

// اكتب بيانات التواصل لتظهر في أسفل الموقع. الفارغ لا يظهر.
const CONTACT = { email: '', phone: '', instagram: '' };

const AREAS = [['الدور الأرضي', 290.14], ['الدور الأول', 267.47], ['دور السطح', 39.56]];

const GALLERY = [
  ['v3', 'تفصيل المدخل'], ['v4', 'الفناء المفتوح'], ['v5', 'منظور الزاوية'],
  ['v6', 'الحاجز الخشبي'], ['v7', 'الواجهة الخلفية'], ['v8', 'مدخل المواقف'],
];

// كل غرفة: الاسم، المقاس، ثم موضعها فوق الرسم (بكسل من لوحة 816×936)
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
    ['فناء مفتوح', '', 48, 334, 114, 598], ['تراس السطح', '', 248, 236, 616, 538],
    ['سطح منخفض', '', 123, 610, 236, 790]] },
  { id: 'site', name: 'الموقع العام', rooms: [
    ['المدخل الأمامي', ''], ['السطح الرئيسي', ''], ['سطح الدرج', ''],
    ['فناء مفتوح', ''], ['المواقف', '6 × 6'], ['المدخل الخلفي', '']] },
];

// كتل المشاريع بالمتر: [x, y, z, عرض, عمق, ارتفاع, نوع]
// الأنواع: t خشب، w ماء. الأيزومتري والمسقط والواجهة كلها تُرسم من هذه الأرقام.
const VILLA = [
  [-2.5, -2.8, 0, 20, .3, 3.5], [-2.5, -2.5, 0, .3, 26, 3.5],
  [-2, 1.2, 0, 6.1, 4.4, 4.5], [0, 5.6, 0, 4.1, 9, 4.5], [4.1, 2.5, 0, 6.5, 10.1, 4.5],
  [10.6, 0, 0, 5.3, 20.4, 4.5], [-2.2, 14.6, 0, 6.3, 8.2, 3.5],
  [0, 1.2, 4.5, 4.1, 19.2, 4.8], [4.1, 2.5, 4.5, 6.5, 10.1, 4.8], [10.6, 0, 4.5, 5.3, 20.4, 4.8],
  [4.1, 20, 4.5, 6.5, .4, 4.8, 't'], [0, 5.9, 9.3, 4.1, 9, 2.5],
  [-2.5, 23.5, 0, 6.6, .3, 3.5], [10.6, 23.5, 0, 6.9, .3, 3.5], [17.2, -2.5, 0, .3, 26, 3.5]];

const PROJECTS = [
  { id: 'mosque', name: 'مسجد الظل', place: 'مسجد حي، الرياض',
    text: 'الجدار الأمامي سميك بما يكفي ليصير رواقًا. يترك المصلّي الشمس عند العتبة، ويعبر ظلًا عميقًا خلفه حاجز خشبي بعرض المدخل كله. فوق قاعة الصلاة تتدرّج الكتلة مرتين لتُدخل الضوء من الأعلى.',
    use: 'قاعة صلاة، رواق، مئذنة، ميضأة',
    boxes: [[4, 0, 0, 22, 20, 8], [7, 2, 8, 16, 12, 2.5], [10, 4, 10.5, 9, 7, 2], [0, 20, 0, 9, 5, 8],
      [9, 20, 0, 12, 2, 6, 't'], [9, 20, 6, 12, 5, 2], [21, 20, 0, 3, 5, 8], [24, 20, 0, 4, 4, 22], [28, 14, 0, 8, 9, 6.5]] },
  { id: 'retreat', name: 'استراحة الجبل', place: 'بيت ضيافة، العلا',
    text: 'دور واحد لا يزاحم الجبل. جدار طويل يقود من الطريق إلى سقف رفيع يطفو فوق المجلس، وحوض ماء ضحل يعكس الشمس على بطن السقف آخر النهار.',
    use: 'مجلس، جناحا ضيافة، مطبخ، حوض ماء',
    boxes: [[4, 0, 0, 14, 6, 3.5], [0, 6, 0, 16, 6, 4], [16, 6, 0, 10, 6, 4, 't'], [26, 6, 0, 7, 7, 3.6],
      [11, 5, 4, 18, 10, .8], [5, 16, 0, 20, 8, .1, 'w']] },
  { id: 'office', name: 'مكاتب الطبقات', place: 'مبنى مكتبي، الرياض',
    text: 'صناديق فوق بعضها، لكل طابق جلده. الطوابق المشمسة ملفوفة بشرائح خشب عمودية، والعلوي جص مصمت بنوافذ ضيقة وعميقة. الأرضي زجاج متراجع يترك للمارّة ظلًا يمشون تحته.',
    use: 'ردهة عامة، أربعة طوابق مكاتب، تراس',
    boxes: [[2, 2, 0, 16, 16, 4.5, 't'], [0, 0, 4.5, 20, 20, .8], [.6, .6, 5.3, 18.8, 18.8, 3.3, 't'], [0, 0, 8.6, 20, 20, .8],
      [.6, .6, 9.4, 18.8, 18.8, 3.3, 't'], [0, 0, 12.7, 20, 20, .8], [3, 0, 13.5, 17, 17, 7]] },
  { id: 'houses', name: 'بيوت الروشن', place: 'ثلاثة بيوت متلاصقة، جدة',
    text: 'الروشن الجداوي بلغة الشرائح: صندوق خشبي يبرز فوق كل باب، يرى الشارع ولا يُرى من داخله أحد. كل بيت يتراجع عن جاره أربعة أمتار فيكسب واجهة جانبية وظلًا على مدخله.',
    use: 'ثلاث وحدات، حديقة أمامية وتراس سطح لكل بيت',
    boxes: [0, 1, 2].flatMap(i => { const x = i * 9, y = 8 - i * 4; return [
      [x, y, 0, 9, 16, 7.5], [x + 1, y + 1, 7.5, 6, 9, 3], [x + 2, y + 16, 3.5, 5, 2.2, 3.6, 't'], [x, y + 20, 0, 5, .6, 1.4]]; }) },
  { id: 'library', name: 'مكتبة الغافة', place: 'جناح ثقافي، الأحساء',
    text: 'أربعة أجنحة حول شجرة واحدة. الرفوف على المحيط والقراءة على الفناء، ورواق من زعانف خشبية يقطّع الضوء خطوطًا على الأرض. هو فناء الفيلا نفسه حين يصير للمدينة.',
    use: 'قاعة قراءة، رفوف مفتوحة، ورش، فناء عام',
    tree: [21, 17], boxes: [[0, 0, 0, 34, 9, 5.5], [0, 9, 0, 7, 19, 5.5], [7, 9, 0, 1.2, 19, 3.6, 't'], [8.2, 9, 0, 17.6, 1.2, 3.6, 't'],
      [25.8, 9, 0, 1.2, 19, 3.6, 't'], [27, 9, 0, 7, 19, 5.5], [10, 19, 0, 8, 6, .1, 'w'], [0, 28, 0, 11, 6, 4.5], [23, 28, 0, 11, 6, 4.5]] },
];

// الصورة، التكبير، نقطة التركيز
const WORDS = [
  ['الفناء', 'السماء غرفة في البيت، تفتح عليها المعيشة وتتنفس منها الأدوار.', 'v4', '165%', '70% 100%'],
  ['الشريحة', 'خشب عمودي يصفّي الشمس والنظر معًا، ويسمح للهواء بالمرور.', 'v6', '230%', '78% 32%'],
  ['الفاصل', 'خط غائر رفيع يقسّم الجص ويعطي الكتلة مقياسها.', 'v5', '300%', '62% 45%'],
  ['العتبة', 'درجات وزرع وباب داكن. الدخول انتقال، لا فتحة في جدار.', 'v3', '190%', '88% 88%'],
];

/* ========== الأدوات ========== */
const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const n = v => +v.toFixed(2);

/* ========== الرسم الأيزومتري ========== */
const C = Math.cos(Math.PI / 6), S = .5;
const iso = (x, y, z) => [n((x - y) * C), n((x + y) * S - z)];
const pts = a => a.map(p => iso(...p).join()).join(' ');

// ترتيب الرسم من الخلف إلى الأمام: الكتلة تُرسم قبل ما يمكن أن يحجبها فقط
function order(boxes) {
  const e = 1e-6;
  const before = (a, b) => a[0] + a[3] <= b[0] + e || a[1] + a[4] <= b[1] + e || a[2] + a[5] <= b[2] + e;
  const out = [], seen = new Set();
  const visit = b => {
    if (seen.has(b)) return;
    seen.add(b);
    for (const a of boxes) if (a !== b && before(a, b) && !before(b, a)) visit(a);
    out.push(b);
  };
  boxes.forEach(visit);
  return out;
}
function bounds(boxes) {
  const lo = i => Math.min(...boxes.map(b => b[i])), hi = i => Math.max(...boxes.map(b => b[i] + b[i + 3]));
  return { x1: lo(0), y1: lo(1), x2: hi(0), y2: hi(1), z2: hi(2) };
}
// k من 0 (خط مرسوم على الأرض) إلى 1 (كتلة كاملة)
function axo(model, k, pre = 'h', pad = 3) {
  const B = model.bb ||= bounds(model.boxes), list = model.sorted ||= order(model.boxes);
  const x0 = iso(B.x1, B.y2, 0)[0], x1 = iso(B.x2, B.y1, 0)[0], y0 = iso(B.x1, B.y1, B.z2)[1], y1 = iso(B.x2, B.y2, 0)[1];
  let s = '';
  const flat = k < .02, dash = pre === 'h' ? 'stroke-width=".12" stroke-dasharray=".5 .4"' : 'stroke-width=".045" stroke-dasharray=".2 .16"';
  for (const [x, y, z0, w, d, h0, t] of list) {
    const z = z0 * k, h = h0 * k, X = x + w, Y = y + d, Z = z + h;
    const top = pts([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]);
    if (flat) { s += `<polygon points="${top}" fill="none" stroke="#e5a10d" stroke-width=".16"/>`; continue; }
    const L = pts([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]), R = pts([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]]);
    const wood = t === 't';
    for (const [p, f] of [[L, wood ? 'W' : 'L'], [R, wood ? 'W' : 'R'], [top, 'T']])
      s += `<polygon points="${p}" fill="${f === 'W' ? '#d0731a' : '#b8481b'}"/><polygon points="${p}" fill="${t === 'w' ? '#210d0e' : `url(#${pre + f})`}"/>`;
    if (!wood && t !== 'w') for (let j = 2.4; j < h - .8; j += 2.4) {
      const q = Z - j;
      s += `<polyline points="${pts([[x, Y, q], [X, Y, q], [X, y, q]])}" fill="none" stroke="#b8481b" stroke-width=".16"/>`;
    }
    s += `<polyline points="${pts([[x, Y, Z], [X, Y, Z], [X, y, Z]])}" fill="none" stroke="#b8481b" stroke-width=".2"/>`;
  }
  if (model.tree) {
    const [a, b] = iso(...model.tree, 0), up = 6.5 * k, r = 3.4;
    s += `<path d="M${a} ${b}V${n(b - up)}" stroke="#210d0e" stroke-width=".4"/><circle cx="${a}" cy="${n(b - up)}" r="${r}" fill="#210d0e" fill-opacity="${flat ? 0 : .92}" stroke="#e5a10d" stroke-width=".16"/>`;
  }
  const H = B.z2 * k, D = [[B.x1, B.y2, H], [B.x1, B.y1, H], [B.x2, B.y1, H]];
  s = `<g fill="none" stroke="#210d0e" ${dash}><polyline points="${pts([D[0], D[1], D[2]])}"/></g>` + s +
    `<g fill="none" stroke="#210d0e" ${dash}><polyline points="${pts([D[0], [B.x2, B.y2, H], D[2]])}"/><path d="${[[B.x1, B.y2], [B.x2, B.y2], [B.x2, B.y1]].map(([x, y]) => 'M' + iso(x, y, H) + 'L' + iso(x, y, 0)).join('')}"/></g>`;
  return `<svg viewBox="${n(x0 - pad)} ${n(y0 - pad)} ${n(x1 - x0 + 2 * pad)} ${n(y1 - y0 + 2 * pad)}" aria-hidden="true">${s}</svg>`;
}

/* المسقط والواجهة من الكتل نفسها */
const rect = (x, y, w, h, a) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" ${a}/>`;
function planSvg(m) {
  const B = m.bb ||= bounds(m.boxes), low = m.boxes.filter(b => b[2] === 0), up = m.boxes.filter(b => b[2] > 0);
  let s = '';
  for (const [x, y, , w, d, , t] of low) {
    if (t === 'w') s += rect(x, y, w, d, 'fill="#e5a10d55" stroke="#210d0e" stroke-width=".1"');
    else if (Math.min(w, d) < 2.5 && t !== 't') s += rect(x, y, w, d, 'fill="#210d0e"');
    else if (t === 't') {
      s += rect(x, y, w, d, 'fill="#fff" stroke="#210d0e" stroke-width=".1"');
      if (w >= d) for (let i = .3; i < w; i += .8) s += rect(x + i, y + d - .6, .2, .6, 'fill="#b8481b"');
      if (d > w || d > 5) for (let i = .3; i < d; i += .8) s += rect(x + w - .6, y + i, .6, .2, 'fill="#b8481b"');
    } else s += rect(x + .25, y + .25, w - .5, d - .5, 'fill="#fff" stroke="#210d0e" stroke-width=".5"');
  }
  for (const [x, y, , w, d] of up) s += rect(x, y, w, d, 'fill="none" stroke="#210d0e" stroke-width=".09" stroke-dasharray=".5 .4"');
  if (m.tree) s += `<circle cx="${m.tree[0]}" cy="${m.tree[1]}" r="3.4" fill="#e5a10d55" stroke="#210d0e" stroke-width=".1"/><circle cx="${m.tree[0]}" cy="${m.tree[1]}" r=".35"/>`;
  return `<svg viewBox="${B.x1 - 2} ${B.y1 - 2} ${B.x2 - B.x1 + 4} ${B.y2 - B.y1 + 4}" role="img" aria-label="مسقط ${m.name}">${s}</svg>`;
}
function elevSvg(m) {
  const B = m.bb ||= bounds(m.boxes);
  let s = '';
  for (const [x, , z, w, , h, t] of [...m.boxes].filter(b => b[6] !== 'w').sort((a, b) => a[1] + a[4] - b[1] - b[4])) {
    s += rect(x, -z - h, w, h, 'fill="#fff" stroke="#210d0e" stroke-width=".14"');
    if (t === 't') for (let i = .3; i < w - .1; i += .7) s += rect(x + i, -z - h, .22, h, 'fill="#b8481b"');
    else for (let j = 2.4; j < h - .8; j += 2.4) s += `<path d="M${x} ${n(-z - h + j)}h${w}" stroke="#210d0e" stroke-width=".06"/>`;
  }
  s += `<path d="M${B.x1 - 3} 0H${B.x2 + 3}" stroke="#210d0e" stroke-width=".3"/><path d="M${B.x1 - 3} ${-B.z2}H${B.x2 + 3}" stroke="#210d0e" stroke-width=".07" stroke-dasharray="1.6 .5 .3 .5"/>`;
  return `<svg viewBox="${B.x1 - 3} ${-B.z2 - 1.5} ${B.x2 - B.x1 + 6} ${B.z2 + 2.5}" role="img" aria-label="الواجهة الأمامية، ${m.name}">${s}</svg>`;
}

/* ========== الطور ========== */
function setStage(el, m, p) {
  const k = clamp(p, 0, 1), r = clamp(p - 1, 0, 1);
  if (el._k !== k) { el._k = k; el.querySelector('.ax').innerHTML = axo(m, k); }
  el.style.setProperty('--r', r);
  el.classList.toggle('solid', r > .995);
  el.querySelector('img').style.visibility = r < .01 ? 'hidden' : '';
}
const stageHtml = m => `<div class="stage"><div class="ax"></div><img src="img/${m.img || m.id}.jpg" alt="${m.name}، تصوّر خارجي" width="1650" height="1240"></div>`;
function bindPhase(root, apply) {
  const input = root.querySelector('input'), btns = [...root.querySelectorAll('button')];
  let raf = 0;
  const set = v => {
    input.value = v; apply(+v);
    btns.forEach(b => b.setAttribute('aria-pressed', Math.round(v) === +b.dataset.p));
  };
  const go = (to, ms = 1100) => {
    cancelAnimationFrame(raf);
    if (calm) return set(to);
    const from = +input.value, t0 = performance.now();
    const step = t => {
      const u = clamp((t - t0) / ms, 0, 1);
      set(from + (to - from) * (u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)));
      if (u < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  input.addEventListener('input', () => { cancelAnimationFrame(raf); set(+input.value); });
  btns.forEach(b => b.onclick = () => go(+b.dataset.p));
  return { set, go };
}

/* ========== بناء الصفحة ========== */
{
  // الواجهة الرئيسية
  const villa = { boxes: VILLA }, hero = $('#heroAxo');
  if (calm) hero.innerHTML = axo(villa, 1, 'f');
  else {
    const t0 = performance.now(), rise = t => {
      const u = clamp((t - t0) / 1600, 0, 1);
      hero.innerHTML = axo(villa, 1 - Math.pow(1 - u, 3), 'f');
      if (u < 1) requestAnimationFrame(rise);
    };
    hero.innerHTML = axo(villa, .3, 'f');
    requestAnimationFrame(rise);
  }

  // السور
  $('#fence').addEventListener('input', e => $('#cmp').style.setProperty('--c', e.target.value));

  // المساحات
  const total = AREAS.reduce((s, a) => s + a[1], 0);
  $('#areas').innerHTML = AREAS.map(([k, v]) => `<div><dt>${k}</dt><dd><bdi>${v.toFixed(2)}</bdi> م²</dd><i style="width:${v / AREAS[0][1] * 100}%"></i></div>`).join('') +
    `<div class="sum"><dt>إجمالي المساحة</dt><dd><bdi>${total.toFixed(2)}</bdi> م²</dd></div>`;

  // المعرض
  const gal = $('#gal');
  gal.innerHTML = GALLERY.map(([f, t]) => `<figure><img src="img/${f}.jpg" alt="${t}" width="1382" height="1536" loading="lazy"><figcaption>${t}</figcaption></figure>`).join('');
  const move = d => gal.scrollBy({ left: -d * (gal.firstChild.offsetWidth + 14), behavior: calm ? 'auto' : 'smooth' });
  $('#gNext').onclick = () => move(1); $('#gPrev').onclick = () => move(-1);
  gal.addEventListener('keydown', e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { e.preventDefault(); move(d); } });

  // المخططات
  const sheet = $('#sheet'), rooms = $('#rooms');
  const pick = i => document.querySelectorAll('#sheet button,#rooms button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
  const showPlan = p => {
    const live = p.rooms[0].length > 2, H = p.id === 'site' ? [840, 936] : [816, 936];
    document.querySelectorAll('#planTabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === p.id));
    sheet.innerHTML = `<img src="img/${p.id}.png" alt="مخطط ${p.name}" width="${H[0]}" height="${H[1]}">` + (live ? p.rooms.map(([t, , x, y, X, Y], i) =>
      `<button tabindex="-1" data-i="${i}" aria-label="${t}" style="left:${x / 8.16}%;top:${y / 9.36}%;width:${(X - x) / 8.16}%;height:${(Y - y) / 9.36}%"></button>`).join('') : '');
    rooms.innerHTML = p.rooms.map(([t, s], i) => `<li><button data-i="${i}"><b>${i + 1}</b><span>${t}</span><span>${s}</span></button></li>`).join('');
    $('#planHint').hidden = !live;
    if (live) pick({ ground: 6, first: 9, roof: 3 }[p.id]);
  };
  for (const box of [sheet, rooms]) for (const ev of ['pointerover', 'click', 'focusin'])
    box.addEventListener(ev, e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
  $('#planTabs').innerHTML = PLANS.map(p => `<button data-id="${p.id}">${p.name}</button>`).join('');
  $('#planTabs').onclick = e => { const p = PLANS.find(p => p.id === e.target.dataset.id); if (p) showPlan(p); };
  showPlan(PLANS[0]);

  // الواجهات
  const showEl = i => {
    $('#elImg').src = `img/e0${i}.png`; $('#elImg').alt = `رسم الواجهة E0${i}`;
    document.querySelectorAll('#elTabs button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
  };
  $('#elTabs').innerHTML = [1, 2, 3, 4, 5, 6].map(i => `<button data-i="${i}">E0${i}</button>`).join('');
  $('#elTabs').onclick = e => { if (e.target.dataset.i) showEl(+e.target.dataset.i); };
  showEl(1);
  $('#elImg').addEventListener('load', () => { const s = $('.elev'); s.scrollLeft = -(s.scrollWidth - s.clientWidth) / 2; });

  // التصوّرات
  $('#grid').innerHTML = PROJECTS.map(m => `<a class="card" href="#${m.id}">${stageHtml(m)}<h3>${m.name}</h3><p>${m.place}</p></a>`).join('');
  const stages = [...document.querySelectorAll('#grid .stage')];
  const main = bindPhase($('#phaseBar'), v => stages.forEach((el, i) => setStage(el, PROJECTS[i], v)));
  main.set(2);
  // أول وصول إلى القسم: عرض واحد للأطوار الثلاثة
  if (!calm) {
    const seen = new IntersectionObserver(en => {
      if (!en[0].isIntersecting) return;
      seen.disconnect(); main.set(.25); main.go(2, 3000);
    }, { threshold: .35 });
    seen.observe(stages[0]);
  }

  // المفردات
  $('#wordsGrid').innerHTML = WORDS.map(([t, p, f, z, at]) => `<article><div role="img" aria-label="${t}" style="background-image:url(img/${f}.jpg);background-size:${z};background-position:${at}"></div><h3>${t}</h3><p>${p}</p></article>`).join('');

  // التواصل
  const { email, phone, instagram } = CONTACT;
  $('#contact').innerHTML = [email && `<a href="mailto:${email}">${email}</a>`, phone && `<a href="tel:${phone}"><bdi>${phone}</bdi></a>`,
    instagram && `<a href="https://instagram.com/${instagram}"><bdi>@${instagram}</bdi></a>`].filter(Boolean).join('');

  // صفحة المشروع
  const dlg = $('#dlg');
  const open = i => {
    const m = PROJECTS[i], B = m.bb ||= bounds(m.boxes), N = PROJECTS.length;
    dlg.innerHTML = `<div class="bar"><h2 id="dTitle">${m.name}</h2><button data-go="${(i + N - 1) % N}">السابق</button><button data-go="${(i + 1) % N}">التالي</button><button data-x>إغلاق</button></div>
      ${stageHtml(m)}
      <div class="phase dark"><input type="range" min="0" max="2" step=".01" value="2" aria-label="طور المشروع"><div><button data-p="0">خط</button><button data-p="1">كتلة</button><button data-p="2">مادة</button></div></div>
      <div class="info"><div><p>${m.text}</p><p class="small">${m.use}</p></div><dl><div><dt>الموقع</dt><dd>${m.place}</dd></div><div><dt>العرض × العمق</dt><dd><bdi>${n(B.x2 - B.x1)} × ${n(B.y2 - B.y1)}</bdi> م</dd></div><div><dt>أعلى نقطة</dt><dd><bdi>${n(B.z2)}</bdi> م</dd></div></dl></div>
      <div class="draw"><figure>${planSvg(m)}<figcaption>المسقط</figcaption></figure><figure>${elevSvg(m)}<figcaption>الواجهة الأمامية</figcaption></figure></div>`;
    const st = dlg.querySelector('.stage');
    bindPhase(dlg.querySelector('.phase'), v => setStage(st, m, v)).set(2);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  };
  dlg.addEventListener('click', e => {
    const go = e.target.dataset.go;
    if (go) location.hash = PROJECTS[go].id;
    else if (e.target === dlg || 'x' in e.target.dataset) dlg.close();
  });
  dlg.addEventListener('close', () => { if (PROJECTS.some(p => '#' + p.id === location.hash)) history.replaceState(null, '', '#concepts'); });
  const route = () => {
    const i = PROJECTS.findIndex(p => '#' + p.id === location.hash);
    if (i >= 0) open(i); else if (dlg.open) dlg.close();
  };
  addEventListener('hashchange', route);
  route();
}
