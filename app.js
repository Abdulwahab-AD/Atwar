'use strict';
/* ========== محتوى الموقع: عدّل من هنا ========== */

// اكتب بيانات التواصل لتظهر في أسفل الموقع. الفارغ لا يظهر.
// whatsapp برمز الدولة بلا أصفار أو علامة +، مثل 9665XXXXXXXX
const CONTACT = { whatsapp: '', phone: '', email: '', instagram: '' };

const SERVICES = [
  ['التصميم المعماري', 'فكرة البيت وتوزيعه: أين تجلس العائلة، وأين يُستقبل الضيف، وكيف يصل الضوء إلى كل غرفة.'],
  ['المخططات المعمارية', 'مساقط الأدوار والسطح والموقع العام، بجداول الفراغات ومقاساتها، على لوحات A3 مرقّمة.'],
  ['الواجهات والأسوار', 'واجهات بمناسيبها، وتفاصيل السور والبوابات والمداخل. أول ما يراه الشارع من بيتك.'],
  ['الأفنية والموقع', 'الفناء والمواقف والممرات والزرع، مرسومة مع البيت من البداية لا بعده.'],
  ['الإظهار المعماري', 'صور واقعية للمشروع من الشارع والفناء والتفاصيل، لتراه قبل أن يُبنى.'],
];
// لون كل خدمة وشكل فتحتها، بنفس ترتيب الخدمات
const WINDOWS = [
  ['terra', '<path d="M38 0H62V70H38z"/>'],
  ['yellow', '<path d="M15 4H60V30H85V66H44V48H15z"/><path class="k" d="M44 30V48M60 30H52M44 48H52"/>'],
  ['blue', '<path d="M8 0H16V70H8zM24 0H32V70H24zM40 0H48V70H40zM56 0H64V44H56zM72 0H92V70H72z"/>'],
  ['green', '<path fill-rule="evenodd" d="M12 2H88V68H12zM32 18V52H68V18z"/>'],
  ['yellow', '<path d="M5 8H95V62H5z"/><path class="s" d="M5 62 50 8H95V62z"/>'],
];
const STEPS = [
  ['نسمع ونزور', 'احتياج العائلة، والأرض واتجاهها وجيرانها.'],
  ['نوزّع', 'مخطط أولي لكل دور، نعدّله معك حتى يستقر.'],
  ['نشكّل', 'الكتلة والواجهات والمواد، بصور تراها قبل القرار.'],
  ['نرسم', 'لوحات معمارية كاملة ومرقّمة، جاهزة للتسليم.'],
];

const AREAS = [['الدور الأرضي', 290.14], ['الدور الأول', 267.47], ['دور السطح', 39.56]];

const GALLERY = [
  ['v3', 'تفصيل المدخل'], ['v4', 'الفناء المفتوح'], ['v5', 'منظور الزاوية'],
  ['v6', 'الحاجز الخشبي'], ['v7', 'الواجهة الخلفية'], ['v8', 'مدخل المواقف'],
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
const VILLA = [
  [-2.5, -2.8, 0, 20, .3, 3.5], [-2.5, -2.5, 0, .3, 26, 3.5],
  [-2, 1.2, 0, 6.1, 4.4, 4.5], [0, 5.6, 0, 4.1, 9, 4.5], [4.1, 2.5, 0, 6.5, 10.1, 4.5],
  [10.6, 0, 0, 5.3, 20.4, 4.5], [-2.2, 14.6, 0, 6.3, 8.2, 3.5],
  [0, 1.2, 4.5, 4.1, 19.2, 4.8], [4.1, 2.5, 4.5, 6.5, 10.1, 4.8], [10.6, 0, 4.5, 5.3, 20.4, 4.8],
  [4.1, 20, 4.5, 6.5, .4, 4.8, 't'], [0, 5.9, 9.3, 4.1, 9, 2.5],
  [-2.5, 23.5, 0, 6.6, .3, 3.5], [10.6, 23.5, 0, 6.9, .3, 3.5], [17.2, -2.5, 0, .3, 26, 3.5]];

const PROJECTS = [
  { id: 'mosque', color: 'terra', name: 'مسجد الظل', place: 'مسجد حي، الرياض',
    text: 'الجدار الأمامي سميك بما يكفي ليصير رواقًا. يترك المصلّي الشمس عند العتبة، ويعبر ظلًا عميقًا خلفه حاجز خشبي بعرض المدخل كله. فوق قاعة الصلاة تتدرّج الكتلة مرتين لتُدخل الضوء من الأعلى.',
    use: 'قاعة صلاة، رواق، مئذنة، ميضأة',
    boxes: [[4, 0, 0, 22, 20, 8], [7, 2, 8, 16, 12, 2.5], [10, 4, 10.5, 9, 7, 2], [0, 20, 0, 9, 5, 8],
      [9, 20, 0, 12, 2, 6, 't'], [9, 20, 6, 12, 5, 2], [21, 20, 0, 3, 5, 8], [24, 20, 0, 4, 4, 22], [28, 14, 0, 8, 9, 6.5]] },
  { id: 'retreat', color: 'blue', name: 'استراحة الجبل', place: 'بيت ضيافة، العلا',
    text: 'دور واحد لا يزاحم الجبل. جدار طويل يقود من الطريق إلى سقف رفيع يطفو فوق المجلس، وحوض ماء ضحل يعكس الشمس على بطن السقف آخر النهار.',
    use: 'مجلس، جناحا ضيافة، مطبخ، حوض ماء',
    boxes: [[4, 0, 0, 14, 6, 3.5], [0, 6, 0, 16, 6, 4], [16, 6, 0, 10, 6, 4, 't'], [26, 6, 0, 7, 7, 3.6],
      [11, 5, 4, 18, 10, .8], [5, 16, 0, 20, 8, .1, 'w']] },
  { id: 'office', color: 'yellow', name: 'مكاتب الطبقات', place: 'مبنى مكتبي، الرياض',
    text: 'صناديق فوق بعضها، لكل طابق جلده. الطوابق المشمسة ملفوفة بشرائح خشب عمودية، والعلوي جص مصمت بنوافذ ضيقة وعميقة. الأرضي زجاج متراجع يترك للمارّة ظلًا يمشون تحته.',
    use: 'ردهة عامة، أربعة طوابق مكاتب، تراس',
    boxes: [[2, 2, 0, 16, 16, 4.5, 't'], [0, 0, 4.5, 20, 20, .8], [.6, .6, 5.3, 18.8, 18.8, 3.3, 't'], [0, 0, 8.6, 20, 20, .8],
      [.6, .6, 9.4, 18.8, 18.8, 3.3, 't'], [0, 0, 12.7, 20, 20, .8], [3, 0, 13.5, 17, 17, 7]] },
  { id: 'houses', color: 'terra', name: 'بيوت الروشن', place: 'ثلاثة بيوت متلاصقة، جدة',
    text: 'الروشن الجداوي بلغة الشرائح: صندوق خشبي يبرز فوق كل باب، يرى الشارع ولا يُرى من داخله أحد. كل بيت يتراجع عن جاره أربعة أمتار فيكسب واجهة جانبية وظلًا على مدخله.',
    use: 'ثلاث وحدات، حديقة أمامية وتراس سطح لكل بيت',
    boxes: [0, 1, 2].flatMap(i => { const x = i * 9, y = 8 - i * 4; return [
      [x, y, 0, 9, 16, 7.5], [x + 1, y + 1, 7.5, 6, 9, 3], [x + 2, y + 16, 3.5, 5, 2.2, 3.6, 't'], [x, y + 20, 0, 5, .6, 1.4]]; }) },
  { id: 'library', color: 'green', name: 'مكتبة الغافة', place: 'جناح ثقافي، الأحساء',
    text: 'أربعة أجنحة حول شجرة واحدة. الرفوف على المحيط والقراءة على الفناء، ورواق من زعانف خشبية يقطّع الضوء خطوطًا على الأرض. هو فناء الفيلا نفسه حين يصير للمدينة.',
    use: 'قاعة قراءة، رفوف مفتوحة، ورش، فناء عام',
    tree: [21, 17], boxes: [[0, 0, 0, 34, 9, 5.5], [0, 9, 0, 7, 19, 5.5], [7, 9, 0, 1.2, 19, 3.6, 't'], [8.2, 9, 0, 17.6, 1.2, 3.6, 't'],
      [25.8, 9, 0, 1.2, 19, 3.6, 't'], [27, 9, 0, 7, 19, 5.5], [10, 19, 0, 8, 6, .1, 'w'], [0, 28, 0, 11, 6, 4.5], [23, 28, 0, 11, 6, 4.5]] },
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
function axo(model, k, pad = 3) {
  const B = model.bb ||= bounds(model.boxes), list = model.sorted ||= order(model.boxes);
  const x0 = iso(B.x1, B.y2, 0)[0], x1 = iso(B.x2, B.y1, 0)[0], y0 = iso(B.x1, B.y1, B.z2)[1], y1 = iso(B.x2, B.y2, 0)[1];
  let s = '';
  const flat = k < .02, dash = 'stroke-width=".045" stroke-dasharray=".2 .16"';
  for (const [x, y, z0, w, d, h0, t] of list) {
    const z = z0 * k, h = h0 * k, X = x + w, Y = y + d, Z = z + h;
    const top = pts([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]);
    if (flat) { s += `<polygon points="${top}" fill="none" stroke="#ba5330" stroke-width=".16"/>`; continue; }
    const L = pts([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]), R = pts([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]]);
    const wood = t === 't';
    for (const [p, f] of [[L, wood ? 'W' : 'L'], [R, wood ? 'W' : 'R'], [top, 'T']])
      s += `<polygon points="${p}" fill="${f === 'W' ? '#eeb041' : '#b5b2aa'}"/><polygon points="${p}" fill="${t === 'w' ? '#1d1613' : `url(#f${f})`}"/>`;
    if (!wood && t !== 'w') for (let j = 2.4; j < h - .8; j += 2.4) {
      const q = Z - j;
      s += `<polyline points="${pts([[x, Y, q], [X, Y, q], [X, y, q]])}" fill="none" stroke="#b5b2aa" stroke-width=".16"/>`;
    }
    s += `<polyline points="${pts([[x, Y, Z], [X, Y, Z], [X, y, Z]])}" fill="none" stroke="#b5b2aa" stroke-width=".2"/>`;
  }
  const H = B.z2 * k, D = [[B.x1, B.y2, H], [B.x1, B.y1, H], [B.x2, B.y1, H]];
  s = `<g fill="none" stroke="#1d1613" ${dash}><polyline points="${pts([D[0], D[1], D[2]])}"/></g>` + s +
    `<g fill="none" stroke="#1d1613" ${dash}><polyline points="${pts([D[0], [B.x2, B.y2, H], D[2]])}"/><path d="${[[B.x1, B.y2], [B.x2, B.y2], [B.x2, B.y1]].map(([x, y]) => 'M' + iso(x, y, H) + 'L' + iso(x, y, 0)).join('')}"/></g>`;
  return `<svg viewBox="${n(x0 - pad)} ${n(y0 - pad)} ${n(x1 - x0 + 2 * pad)} ${n(y1 - y0 + 2 * pad)}" aria-hidden="true">${s}</svg>`;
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

/* ========== بناء الصفحة ========== */
{
  // الواجهة الرئيسية
  const villa = { boxes: VILLA }, hero = $('#heroAxo');
  if (calm) hero.innerHTML = axo(villa, 1);
  else {
    const t0 = performance.now(), rise = t => {
      const u = clamp((t - t0) / 1600, 0, 1);
      hero.innerHTML = axo(villa, 1 - Math.pow(1 - u, 3));
      if (u < 1) requestAnimationFrame(rise);
    };
    hero.innerHTML = axo(villa, .3);
    requestAnimationFrame(rise);
  }

  // الشعار قائمة: كل قطعة باب إلى قسم، بنفس لون بابها
  const PIECES = [
    ['terra', 'M0 0h51v342H0zM75 8h301L75 324z', 'services', 'الخدمات', 'خمس خدمات معمارية'],
    ['blue', 'M440 8h992v324z', 'work', 'الأعمال', 'فيلا الفناء وخمسة تصوّرات'],
    ['green', 'M395 342V22l1005 320z', 'process', 'كيف نعمل', 'أربع خطوات واضحة'],
    ['yellow', 'M91 342 381 28v314z', 'contact', 'ابدأ مشروعك', 'أرسل لنا أرضك أو فكرتك'],
  ];
  const big = $('#bigLogo'), doors = $('#doors');
  big.innerHTML = PIECES.map(([c, d, id]) => `<a href="#${id}" tabindex="-1" data-to="${id}"><path class="${c}" d="${d}"/></a>`).join('');
  doors.innerHTML = PIECES.map(([c, , id, t, hint], i) => `<a class="${c}" href="#${id}" data-to="${id}"><b>${t}</b><span>${hint}</span><svg viewBox="0 0 1432 342" aria-hidden="true">${PIECES.map((p, k) => `<path${k === i ? ' class="me"' : ''} d="${p[1]}"/>`).join('')}</svg></a>`).join('');
  const light = id => {
    big.classList.toggle('dim', !!id);
    big.querySelectorAll('a').forEach(a => a.firstChild.classList.toggle('lit', a.dataset.to === id));
  };
  for (const el of [big, doors]) {
    for (const ev of ['pointerover', 'focusin']) el.addEventListener(ev, e => light(e.target.closest('[data-to]')?.dataset.to));
    for (const ev of ['pointerleave', 'focusout']) el.addEventListener(ev, () => light());
  }

  // الشريط الثابت: يظهر بعد الأبواب، ويعلّم القسم الحالي
  const bar = $('#top'), marks = [...bar.querySelectorAll('a:not(.mark)')];
  const track = () => {
    const home = !$('#homeView').hidden;
    bar.classList.toggle('on', !home || doors.getBoundingClientRect().bottom < 64);
    let now = '';
    for (const a of marks) {
      const el = document.getElementById(a.hash.slice(1));
      if (el.offsetParent !== null && el.getBoundingClientRect().top < innerHeight * .4) now = a.hash;
    }
    if (innerHeight + scrollY > document.documentElement.scrollHeight - 4) now = '#contact';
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

  // التصوّرات
  $('#grid').innerHTML = PROJECTS.map(m => `<a class="card ${m.color}" href="#${m.id}">${stageHtml(m)}<div><h3>${m.name}</h3><p>${m.place}</p></div></a>`).join('');

  // الخدمات وطريقة العمل
  $('#servList').innerHTML = SERVICES.map(([t, d], i) => `<article class="${WINDOWS[i][0]}"><svg viewBox="0 0 100 70" aria-hidden="true">${WINDOWS[i][1]}</svg><h3>${t}</h3><p>${d}</p></article>`).join('');
  $('#steps').innerHTML = STEPS.map(([t, d], i) => `<li class="${['terra', 'yellow', 'blue', 'green'][i % 4]}" style="--n:${i + 1}"><div><h3>${t}</h3><p>${d}</p></div></li>`).join('');

  // التواصل
  const { whatsapp, email, phone, instagram } = CONTACT;
  const link = (href, t) => `<a class="btn" href="${href}"><bdi>${t}</bdi></a>`;
  $('#contactLinks').innerHTML = [whatsapp && link(`https://wa.me/${whatsapp}`, 'واتساب'), phone && link(`tel:${phone}`, phone),
    email && link(`mailto:${email}`, email), instagram && link(`https://instagram.com/${instagram}`, '@' + instagram)].filter(Boolean).join('')
    || '<span class="todo">يُضاف هنا رقم الواتساب والإيميل</span>';

  // صفحة المشروع
  const dlg = $('#dlg');
  const open = i => {
    const m = PROJECTS[i], B = m.bb ||= bounds(m.boxes), N = PROJECTS.length;
    dlg.className = m.color;
    dlg.innerHTML = `<div class="bar"><h2 id="dTitle">${m.name}</h2><button data-go="${(i + N - 1) % N}">السابق</button><button data-go="${(i + 1) % N}">التالي</button><button data-x>إغلاق</button></div>
      ${stageHtml(m)}
      <div class="info"><div><p>${m.text}</p><p class="small">${m.use}</p></div><dl><div><dt>الموقع</dt><dd>${m.place}</dd></div><div><dt>العرض × العمق</dt><dd><bdi>${n(B.x2 - B.x1)} × ${n(B.y2 - B.y1)}</bdi> م</dd></div><div><dt>أعلى نقطة</dt><dd><bdi>${n(B.z2)}</bdi> م</dd></div></dl></div>
      <div class="draw"><figure>${planSvg(m)}<figcaption>المسقط</figcaption></figure><figure>${elevSvg(m)}<figcaption>الواجهة الأمامية</figcaption></figure></div>`;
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
  const route = () => {
    const id = location.hash.slice(1), i = PROJECTS.findIndex(p => p.id === id), onVilla = id === 'villa' || id === 'plans';
    // قسم التواصل مشترك، فيبقى الزائر في صفحته
    if (id !== 'contact') { $('#villaView').hidden = !onVilla; $('#homeView').hidden = onVilla; }
    track();
    if (i >= 0) return open(i);
    if (dlg.open) dlg.close();
    if (id === 'villa' || id === 'home') scrollTo({ top: 0, behavior: 'instant' });
    else if (id) document.getElementById(id)?.scrollIntoView();
  };
  addEventListener('hashchange', route);
  route();
}
