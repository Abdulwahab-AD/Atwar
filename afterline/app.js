'use strict';
/* ========== محتوى الموقع: عدّل من هنا ========== */
// اكتب بيانات التواصل لتعمل الأيقونات. whatsapp برمز الدولة بلا أصفار أو علامة +، مثل 9665XXXXXXXX
const CONTACT = { instagram: '', whatsapp: '', phone: '', email: '' };
const STEPS = [[1, 'القواعد'], [2, 'الأعمدة'], [3, 'الأسقف'], [4, 'البلوك']]; // مرحلة العظم: رقمها في STAGES، واسمها
// جوال العميل، أمثلة توضيحية: [من أي نسبة من العظم، عملان تمّا، وما يلي بكرة]
const DAYS = 120, REPORTS = [
  [0, 'حدّدنا محاور المبنى', 'بدأ حفر القواعد', 'حديد القواعد'],
  [.13, 'صبّينا القواعد', 'ربطناها بالميدات', 'حديد الأعمدة'],
  [.27, 'ركّبنا حديد الأعمدة', 'جهّزنا الخشب', 'صبّ الأعمدة'],
  [.4, 'صبّينا الأعمدة', 'فكّينا الخشب', 'شدّة السقف'],
  [.52, 'جهّزنا شدّة السقف', 'مدّينا الحديد', 'صبّ السقف'],
  [.66, 'صبّينا السقف', 'بدأ رشّ الماء', 'وصول البلوك'],
  [.77, 'وصل البلوك', 'بدأ بناء الجدران', 'تكملة الجدران'],
  [.93, 'خلصت الجدران', 'نظّفنا الموقع', 'تسليم العظم'],
];
// فيلم الجوال: [الثانية، ما يظهر، الكلام تحته، نسبة البناء عند بدايته]
const FILM = [
  [0, 'lock', 'كل يوم يوصلك تقرير', 0],
  [4, 'model', 'تشوف مشروعك وين وصل', 0],
  [11, 'report', 'وش صار اليوم، ووش بكرة', .47],
  [15.5, 'photos', 'صور من الموقع', .53],
  [20.5, 'log', 'كل التقارير محفوظة', .68],
  [24.5, 'all', 'من أول خط، لين يكتمل', .7],
  [30, 'all', 'شوفه مرة ثانية', 1],
];
// لمسات الإصبع: [الثانية، أين]
const TAPS = [[3.6, '.note'], [15.3, '#shots i'], [20.3, '#all'], [24.3, '#back']];
// المشاريع: [ملف الصورة في img/work، الاسم، النوع]. الملف name.webp للتنفيذ وname-design.webp للتصميم بنفس الزاوية
const WORKS = [['muhaidib', 'فلل المهيدب', 'سكني'], ['ohouse', '<bdi>THE O HOUSE</bdi>', 'سكني'], ['rawas-building', 'مبنى رواس', 'تجاري']];
const WORD = 'M1.9 100 34.2 26.9L54.2 26.9L86.5 100L67.9 100L62.1 86.1L25.4 86.1L19.6 100ZM31 72.8L56.5 72.8L49.3 55.4Q48.8 54.2 48.1 52.4Q47.3 50.5 46.6 48.4Q45.8 46.3 45.2 44.4Q44.5 42.4 44.2 41.5L43.4 41.5Q42.6 43.6 41.6 46.3Q40.7 48.9 39.6 51.5Q38.7 53.9 38.1 55.4ZM143.5 100L143.5 26.9L205.8 26.9L205.8 40.7L160.7 40.7L160.7 58L201.1 58L201.1 71.7L160.7 71.7L160.7 100ZM287 100L287 41.4L259.3 41.4L259.3 26.9L332.1 26.9L332.1 41.4L304.2 41.4L304.2 100ZM390.5 100L390.5 26.9L457.1 26.9L457.1 40.7L407.6 40.7L407.6 56L451.4 56L451.4 69.6L407.6 69.6L407.6 86.1L457.9 86.1L457.9 100ZM519.6 100L519.6 26.9L569.2 26.9Q577.2 26.9 582.4 29.9Q587.6 33 590.2 38.2Q592.7 43.4 592.7 49.8Q592.7 56.8 589.5 62.4Q586.2 68 579.7 71L594.8 100L575.8 100L562.8 74L536.7 74L536.7 100ZM536.7 60.5L565.3 60.5Q570.1 60.5 572.6 57.7Q575.3 54.9 575.3 50.2Q575.3 47.2 574.1 45Q572.9 42.8 570.7 41.7Q568.5 40.7 565.3 40.7L536.7 40.7ZM656.8 100L656.8 27L663.9 27L663.9 93.7L704.7 93.7L704.7 100ZM765.3 100L765.3 27L772.4 27L772.4 100ZM841.7 100L841.7 27L849 27L894 80Q894.8 80.9 895.9 82.3Q897.1 83.7 898.3 85.1Q899.4 86.5 900.3 87.5L900.8 87.5Q900.8 85.8 900.8 83.4Q900.8 81.2 900.8 79L900.8 27L907.9 27L907.9 100L901.6 100L855.9 46.1Q854.5 44.4 852.6 42Q850.6 39.6 849.4 38.2L848.7 38.2Q848.8 40.2 848.8 42.8Q848.8 45.3 848.8 47.5L848.8 100ZM977.2 100L977.2 27L1040.1 27L1040.1 33.3L984.3 33.3L984.3 59.3L1034.9 59.3L1034.9 65.6L984.3 65.6L984.3 93.7L1040.8 93.7L1040.8 100Z';
// الشعار: خط واحد يبدأ تحت الاسم، يصعد ثم ينزل سقفًا بنفس نسبة خطي أطوار (290×314 ثم 1005×320)، وتحته كتلة المبنى.
// drawn: كم رُسم من الخط، built: ارتفاع الكتلة. كلاهما من 0 إلى 1، وfrom بداية الخط
const LINE_END = 1740, lineAt = (drawn, built, from = 0) => {
  const UP = 314 / 290, DN = 320 / 1005, X = 1090, H = 160, Y = 145, TH = 14, GAP = 12, C = X + H / UP;
  const hu = TH / 2 * Math.hypot(1, UP), hd = TH / 2 * Math.hypot(1, DN);
  const edge = s => x => Math.min(Y + s * TH / 2, Math.max(Y - (x - X) * UP + s * hu, Y - H + (x - C) * DN + s * hd));
  const end = from + (LINE_END - from) * drawn, bend = (hu - TH / 2) / UP, peak = (hu - hd) / (UP + DN);
  const side = (s, xs) => [from, ...xs.filter(x => x < end), end].map(x => [x, edge(s)(x)]);
  const path = p => 'M' + p.map(([x, y]) => +x.toFixed(1) + ',' + +y.toFixed(1)).join(' ') + 'z';
  const R = C + 1, tall = (Y + TH / 2 - (Y - H + hd + GAP + DN)) * built;
  return [path([...side(-1, [X - bend, C - peak]), ...side(1, [X + bend, C + peak]).reverse()]),
    built > .001 ? path([[R, Y + TH / 2 - tall], [R + tall / built / DN, Y + TH / 2], [R, Y + TH / 2]]) : ''];
};
const MARK = lineAt(1, 1, 1040).join('');
// قطع شعار أطوار بمقاس يطابق فيه خطه خط AFTERLINE
const ATWAR = ['M0 0h51v342H0z', 'M75 8h301L75 324z', 'M91 342 381 28v314z', 'M440 8h992v324z', 'M395 342V22l1005 320z'];

const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
{
  document.querySelectorAll('.logo').forEach(s => { s.innerHTML = `<path d="${MARK}"/>`; });
  $('#lockup').innerHTML = `<path d="${WORD + lineAt(1, 1).join('')}"/>`;

  // التواصل: الفارغ يبقى أيقونة بلا رابط
  const ICONS = { instagram: ['انستقرام', 'M10 4H22A6 6 0 0 1 28 10V22A6 6 0 0 1 22 28H10A6 6 0 0 1 4 22V10A6 6 0 0 1 10 4zM10.500 16a5.500 5.500 0 1 0 11 0a5.500 5.500 0 1 0-11 0M23 8.900v.2'],
    whatsapp: ['واتساب', 'M4 28l1.900-5.600A12 12 0 1 1 10.200 26.500zM11.500 10.500c-1 1-.9 3 .9 5.600 2.300 3.200 5.300 4.800 7.200 4.300 1.400-.4 2-1.500 1.900-2.600l-3-1.500-1.300 1.500c-1.600-.6-3-2-3.700-3.600l1.300-1.400-1.200-2.800c-.8-.1-1.500 0-2.100.5'],
    phone: ['اتصال', 'M8 4h5l2.500 6.500-3.200 2.300a15 15 0 0 0 7 7l2.300-3.200L28 19v5a4 4 0 0 1-4.300 4A21 21 0 0 1 4 8.300 4 4 0 0 1 8 4z'], email: ['إيميل', 'M3 7H29V25H3zM3 8l13 10L29 8'] };
  const HREF = { instagram: v => 'https://instagram.com/' + encodeURIComponent(v), whatsapp: v => 'https://wa.me/' + encodeURIComponent(v), phone: v => 'tel:' + v, email: v => 'mailto:' + v };
  for (const [k, [name, d]] of Object.entries(ICONS)) {
    if (k === 'phone' && !CONTACT.phone) continue;
    const el = document.createElement(CONTACT[k] ? 'a' : 'span');
    if (CONTACT[k]) { el.href = HREF[k](CONTACT[k]); if (k === 'instagram' || k === 'whatsapp') { el.target = '_blank'; el.rel = 'noopener'; } }
    el.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg>${name}`;
    $('#links').append(el);
  }

  // غرفة التشطيب: جدران، بلاط، باب، نافذة، إضاءة
  const R = ['M380 110H820V370H380z', 'M380 110 0-62', 'M820 110 1200-62', 'M380 370 0 588', 'M820 370 1200 588', 'M600 0V52M570 78Q570 52 600 52T630 78z', 'M380 358H820', 'M90 560V300L250 235V442', 'M232 352V366', 'M950 185 1130 110V340L950 285z', 'M1040 148V312',
    ...[...Array(9)].map((_, i) => `M${380 + i * 55} 370 ${i * 220 - 280} 620`), ...[390, 418, 458, 514].map(y => `M${380 - (y - 370) * 1.743} ${y}H${820 + (y - 370) * 1.743}`)];
  $('#room').innerHTML = R.map((d, i) => `<path pathLength="1" d="${d}" style="--d:${(i * .07).toFixed(2)}s"/>`).join('')
    + '<radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="600" cy="78" r="420"><stop stop-color="#ffe2c4" stop-opacity=".75"/><stop offset=".5" stop-color="#ffb27d" stop-opacity=".22"/><stop offset="1" stop-color="#ff8a4d" stop-opacity="0"/></radialGradient><path class="lit" d="M570 78H630L900 560H300z"/>';
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add('seen'); o.disconnect(); } }, { threshold: .3 }).observe($('#finishing'));

  // الشريط
  const marks = [...document.querySelectorAll('#top a:not(.mark)')];
  const track = () => {
    $('#top').classList.toggle('on', $('#home').getBoundingClientRect().bottom < 1);
    $('#top').style.setProperty('--way', clamp(scrollY / (document.documentElement.scrollHeight - innerHeight)).toFixed(4));
    let now = '';
    for (const a of marks) { const r = $(a.hash).getBoundingClientRect(); if (r.top < innerHeight * .4 && r.bottom > innerHeight * .4) now = a.hash; }
    if (scrollY && innerHeight + scrollY > document.documentElement.scrollHeight - 4) now = '#contact';
    marks.forEach(a => a.hash === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', track, { passive: true }); addEventListener('resize', track); track();

  const seen = el => { const r = el.getBoundingClientRect(); return !document.hidden && r.bottom > 0 && r.top < innerHeight; };
  const loop = (el, step) => { let last = 0; const tick = t => { const dt = Math.min(.05, (t - last) / 1000); last = t; if (seen(el)) step(dt); requestAnimationFrame(tick); }; requestAnimationFrame(tick); };

  // كم قُطع من قسم ثابت، من 0 إلى 1، ويلحق النزول بنعومة
  const way = el => { const r = el.getBoundingClientRect(); return clamp((47 - r.top) / (r.height - innerHeight + 47)); };
  const chase = (v, to, dt) => calm ? to : v + (to - v) * (1 - Math.exp(-dt * 7));

  // العظم: فيلم داخل جوال العميل. كل ما يظهر محسوب من ثانية واحدة t، والضغط يشغّل ويوقف
  const part = site($('#part')), phone = $('#phone'), today = $('#today'), big = $('#big'), log = $('#log ol'), finger = $('#finger'), tellBox = $('#tell');
  const n = STEPS.length, END = FILM.at(-1)[0], photo = i => `<img src="img/day/${i + 1}.webp" alt="">`, dayOf = p => Math.max(1, Math.round(p * DAYS));
  $('#shots').innerHTML = STEPS.map((_, i) => `<i>${photo(i)}</i>`).join(''); big.innerHTML = STEPS.slice(0, 3).map((_, i) => photo(i)).join('');
  const shots = [...$('#shots').children], views = [...big.children], calls = TAPS.map(([, q]) => phone.querySelector(q));
  const once = fn => { let was; return v => { if (v !== was) { was = v; fn(v); } }; };
  const see = once(v => { phone.dataset.see = v; });
  const tell = once(v => { tellBox.classList.add('off'); setTimeout(() => { tellBox.textContent = v; tellBox.classList.remove('off'); }, 250); });
  const setDay = once(d => { $('#day').textContent = 'اليوم ' + d; }), setPct = once(v => { $('#pct').textContent = v + '%'; }), setStage = once(i => { $('#stage').textContent = STEPS[i][1]; });
  const got = once(k => shots.forEach((b, i) => b.classList.toggle('in', i < k)));
  const view = once(i => { views.forEach((v, j) => v.classList.toggle('on', i === j)); if (i >= 0) big.dataset.name = `${STEPS[i][1]} · اليوم ${dayOf((i + .6) / n)}`; });
  const report = once(r => {
    today.innerHTML = `<li>${REPORTS[r][1]}</li><li>${REPORTS[r][2]}</li><li class="next">بكرة: ${REPORTS[r][3]}</li>`;
    log.innerHTML = REPORTS.slice(0, r + 1).reverse().map((q, i) => `<li style="--i:${i}"><b>اليوم ${dayOf(q[0])}</b><span>${q[1]}<br>${q[2]}</span></li>`).join('');
  });
  const point = once(i => {
    if (i < 0) { finger.classList.remove('in'); return; }
    const s = finger.offsetParent.getBoundingClientRect(), r = calls[i].getBoundingClientRect(), x = r.left - s.left + r.width / 2, y = r.top - s.top + r.height / 2;
    finger.style.transition = 'none'; finger.style.translate = `calc(${x}px - 3em) calc(${y}px + 6em)`; finger.offsetWidth; finger.style.transition = ''; finger.style.translate = `${x}px ${y}px`; finger.classList.add('in');
  });
  const hit = once(v => finger.classList.toggle('hit', v));
  let t = END, turn = 0, going = false;
  const film = (t, dt) => {
    const k = Math.max(0, FILM.findLastIndex(f => t >= f[0])), a = FILM[k], b = FILM[k + 1] ?? a, run = t < END;
    const w = clamp((t - a[0]) / ((b[0] - a[0]) * .9 || 1)), p = mix(a[3], b[3], k === 1 ? w * w * (3 - 2 * w) : w), r = REPORTS.findLastIndex(q => p >= q[0]);
    see(a[1]); phone.style.setProperty('--pct', p.toFixed(4)); setDay(dayOf(p)); setPct(Math.round(p * 100)); report(r);
    got([1, 2, 3, 4].filter(i => p * n > i - .45).length); view(a[1] === 'photos' ? Math.min(2, Math.floor((t - a[0]) / 1.65)) : -1);
    phone.querySelector('.note').classList.toggle('in', run && t > 1.1);
    point(run ? TAPS.findIndex(([s]) => t > s - 1 && t < s + .3) : -1); hit(run && TAPS.some(([s]) => t > s - .05 && t < s + .25));
    phone.parentNode.style.setProperty('--film', (t / END).toFixed(4));
    const i = Math.min(n - 1, Math.floor(p * n)), u = p * n - i, m = STEPS[i][0], tilt = clamp(p * n / .9), e = tilt * tilt * (3 - 2 * tilt);
    setStage(i); if (!run && !calm) turn += dt * .07; else if (t < 4) turn = 0;
    part?.({ T: mix(STAGES[m - 1][1], STAGES[m][1], clamp(u / .8)), up: mix(1.5, .4, e), rot: mix(0, -.62, e) - p * .5 + turn, half: mix(.98, 1.03, e), ty: .3 * e,
      lit: m, glow: run ? .8 * clamp(u * 9) * (i < n - 1 ? clamp((1 - u) * 9) : clamp((1 - u) * 4)) : 0 });
  };
  const press = () => {
    going = !going;
    if (going && t >= END) t = 0;
    phone.classList.toggle('go', going); phone.setAttribute('aria-label', going ? 'أوقف الشرح' : 'شغّل الشرح');
    phone.parentNode.classList.add('seenfilm');
    if (going) { const r = phone.getBoundingClientRect(); if (r.top < 50 || r.bottom > innerHeight - 60) phone.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' }); }
  };
  phone.onclick = press; phone.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); } };
  loop(phone, dt => {
    if (going) { t += dt; tell(FILM.findLast(f => t >= f[0])[2]); if (t >= END) { t = END; press(); } }
    film(t, dt);
  });

  // المشاريع: خط مايل بميل الشعار يمسح التصميم ويترك التنفيذ وراءه. الضغط يعيد التصميم أو يعيد الخط
  $('#sites').innerHTML = WORKS.map(([f, name, kind]) => `<button class="site"><div><img src="img/work/${f}-design.webp" alt="" loading="lazy"><img class="built" src="img/work/${f}.webp" alt="" loading="lazy"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path/></svg></div><p><b>${name}</b> <span>${kind}</span></p></button>`).join('');
  const ease2 = u => u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2;
  [...$('#sites').children].forEach((card, i) => {
    const shot = card.querySelector('.built'), bar = card.querySelector('path'), SLANT = 26, W = 1.3;
    let v = 0, run = 0;
    const draw = () => { const x = v * (100 + SLANT + W) - W, edge = `${x}% 0%, ${x - SLANT}% 100%`; shot.style.clipPath = `polygon(-40% 0%, ${edge}, -40% 100%)`; bar.setAttribute('d', v > 0 && v < 1 ? `M${x} 0h${W}L${x + W - SLANT} 100h${-W}z` : ''); };
    const go = to => {
      const id = ++run, from = v; let t0;
      const step = t => { if (id !== run) return; t0 ??= t; const u = calm ? 1 : Math.min(1, (t - t0) / 1900); v = from + (to - from) * ease2(u); draw(); if (u < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); card.dataset.built = to;
    };
    draw(); card.onclick = () => go(card.dataset.built === '1' ? 0 : 1);
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => { if (!run) go(1); }, 700 + i * (innerWidth > 600 ? 350 : 0)); } }, { threshold: .6 }).observe(card);
  });

  // قبل الخط وبعده: قطع أطوار تتفرق، يبقى الخط، ثم ترتفع كتلة AFTERLINE تحته
  const line = $('#line'), deck = line.firstElementChild, words = [...line.querySelectorAll('p>*')], soft = u => { u = clamp(u); return u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2; };
  $('#turn').innerHTML = `<g transform="translate(1042.6 -27.1) scale(.5031)">${ATWAR.map(d => `<path d="${d}"/>`).join('')}</g><path/><path/>`;
  const bits = [...$('#turn').querySelectorAll('path')], AWAY = [[-90, 0], [-40, -60], [0, 70], [60, -60], [0, 90]];
  let M = 0;
  loop(line, dt => {
    M = chase(M, way(line), dt);
    AWAY.forEach(([x, y], i) => { const u = soft((M - .1 - i * .02) / .24); bits[i].setAttribute('transform', `translate(${x * u} ${y * u})`); bits[i].style.opacity = 1 - u; });
    const [roof, body] = lineAt(soft((M - .12) / .3), soft((M - .62) / .22), 1040), done = clamp((M - .8) / .1);
    bits[5].setAttribute('d', M > .12 ? roof : ''); bits[6].setAttribute('d', body);
    bits[5].style.fill = `rgb(${[[255, 221], [77, 220], [18, 215]].map(([a, b]) => Math.round(mix(a, b, done)))})`; bits[6].style.fill = 'var(--st)';
    deck.style.setProperty('--dark', soft((M - .44) / .2).toFixed(4));
    const w = M < .2 ? 0 : M < .68 ? 1 : 2; words.forEach((q, i) => q.classList.toggle('now', i === w));
  });

  // الشعار يرسم نفسه: يمشي الخط تحت الاسم، ثم يصعد وينزل سقفًا، ثم ترتفع الكتلة تحته
  const PACE = 1.35; // بطء رسم الشعار، ومعه HIT في sound.js
  // رسم الشعار: رأس الخط برتقالي، والحروف تقوم من ورائه حين يمر بها، والمبنى ينبني مدماكًا فوق مدماك. watch تتابع رأس الخط
  const drawn = (svg, id, from, watch) => {
    const letters = WORD.match(/M[^M]+/g).reduce((all, d, i) => { if (i === 1 || i === 6) all[all.length - 1] += d; else all.push(d); return all; }, []), ROWS = 5, TOP = 4, FOOT = 152;
    svg.innerHTML = `<clipPath id="${id}"><path d="M-9 -60H1100V138H-9z"/></clipPath><linearGradient id="${id}g" gradientUnits="userSpaceOnUse"><stop stop-color="currentColor"/><stop offset="1" stop-color="#ff4d12"/></linearGradient>
      <g clip-path="url(#${id})">${letters.map(d => `<path d="${d}"/>`).join('')}</g><path class="l" fill="url(#${id}g)"/><path class="m"/>`;
    const glyphs = [...svg.querySelectorAll('g path')], line = svg.querySelector('.l'), mass = svg.querySelector('.m'), head = svg.querySelector('linearGradient'), x0 = letters.map(d => parseFloat(d.slice(1)));
    const out = u => 1 - (1 - clamp(u)) ** 3, born = x0.map(() => null);
    const put = s => {
      const u = from + (1 - from) * soft(s / 1.5), tip = u * LINE_END, hot = s <= 0 ? 0 : 1 - clamp((s - 1.2) / .4);
      line.setAttribute('d', lineAt(u, 0)[0]);
      head.setAttribute('x2', tip + 1 + (1 - hot) * 420); head.setAttribute('x1', tip - 420 * hot + (1 - hot) * 420);
      glyphs.forEach((g, i) => { if (born[i] === null && s > 0 && tip > x0[i] + 30) born[i] = s; g.setAttribute('transform', `translate(0 ${(150 * (1 - (born[i] === null ? 0 : out((s - born[i]) / .55)))).toFixed(1)})`); });
      // كل مدماك يمتد من الجدار تحت السقف، والفواصل بينها تلتحم في الآخر
      const gap = 5 * (1 - soft((s - 1.35) / .3)), wall = 1238.8, run = y => 1238.8 + (y - 4.7) * 1005 / 320;
      let d = '';
      for (let i = 0; i < ROWS; i++) {
        const k = out((s - .95 - i * .06) / .36); if (k <= 0) continue;
        const h = (FOOT - TOP) / ROWS, lo = FOOT - i * h, hi = Math.max(4.7, lo - h + (i < ROWS - 1 ? gap : 0)), end = y => wall + Math.min(run(y) - wall, k * (run(lo) - wall));
        d += `M${wall} ${hi.toFixed(1)}H${end(hi).toFixed(1)}L${end(lo).toFixed(1)} ${lo.toFixed(1)}H${wall}z`;
      }
      mass.setAttribute('d', d); watch?.(tip, s);
    };
    put(0);
    return () => { if (calm) return put(9); const t0 = performance.now(), play = t => { const s = Math.max(.001, (t - t0) / 1000 / PACE); put(s); if (s < 2) requestAnimationFrame(play); }; requestAnimationFrame(play); };
  };
  const close = drawn($('#last'), 'w2', 0);
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { close(); o.disconnect(); } }, { threshold: .6 }).observe($('#last'));

  setupSound($('#snd'));
  // المقدمة: بداية خط على السواد، والضغطة ترسمه تحت الاسم ثم يصير سقف مبنى ثم ينفتح الموقع
  const intro = $('#intro');
  if (location.hash && location.hash !== '#home') intro.remove();
  else {
    history.scrollRestoration = 'manual'; scrollTo({ top: 0, behavior: 'instant' });
    intro.classList.add('open'); intro.addEventListener('wheel', e => e.preventDefault(), { passive: false });
    // شعار المقدمة فوق شعار الواجهة بالضبط، فإذا انشق السواد ظهر الثاني مكانه
    const pic = intro.firstElementChild, fit = () => { const r = $('#lockup').getBoundingClientRect(); Object.assign(pic.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px' }); };
    fit(); addEventListener('resize', fit); document.fonts?.ready.then(fit);
    // الكاميرا قريبة من أول الخط، وترجع كلما تقدّم رأسه
    const play = drawn(pic, 'w1', .09, tip => { pic.style.transform = calm ? '' : `scale(${Math.max(1, Math.min(2.1, 1560 / tip)).toFixed(4)})`; });
    // السواد ينشق من الخط نفسه إلى فوق وتحت، ويبقى منه شريطا الواجهة
    const split = () => {
      const H = innerHeight, r = pic.getBoundingClientRect(), seam = r.top + r.height * 171 / 180, hero = $('#home').getBoundingClientRect(), bar = parseFloat(getComputedStyle($('#home')).paddingTop), t0 = performance.now();
      const step = t => {
        const u = clamp((t - t0) / 1350), e = u < .5 ? 8 * u ** 4 : 1 - (2 - 2 * u) ** 4 / 2, top = mix(seam, bar, e), low = mix(seam, hero.bottom - bar, e), end = mix(H, hero.bottom, e);
        intro.style.clipPath = `polygon(evenodd,0 0,100% 0,100% ${end}px,0 ${end}px,0 0,0 ${top}px,100% ${top}px,100% ${low}px,0 ${low}px,0 ${top}px)`;
        if (u < 1) requestAnimationFrame(step); else intro.remove();
      };
      removeEventListener('resize', fit); requestAnimationFrame(step);
    };
    let on = false;
    const enter = e => {
      if (on || (e.type === 'keydown' && !['Enter', ' '].includes(e.key))) return;
      on = true; e.preventDefault?.(); removeEventListener('keydown', enter);
      fit(); intro.classList.add('draw'); play();
      setTimeout(calm ? () => intro.remove() : split, calm ? 50 : 1950 * PACE);
    };
    intro.addEventListener('click', enter); addEventListener('keydown', enter);
  }
}
