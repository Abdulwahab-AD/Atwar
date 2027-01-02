'use strict';
/* ========== محتوى الموقع: عدّل من هنا ========== */
// اكتب بيانات التواصل لتعمل الأيقونات. whatsapp برمز الدولة بلا أصفار أو علامة +، مثل 9665XXXXXXXX
const CONTACT = { instagram: '', whatsapp: '', phone: '', email: '' };
// مرحلة العظم (رقمها في STAGES)، اسمها، وأيقونتها (32×32)
const STEPS = [
  [1, 'القواعد', 'M2 12H30M13 4V19M19 4V19M6 27V23L13 19H19L26 23V27z'],
  [2, 'الأعمدة', 'M3 28H29M7 28V5H11V28M21 28V5H25V28'],
  [3, 'الأسقف', 'M2 6H30V11H2zM2 20H30V25H2zM8 11V20M24 11V20M8 25V30M24 25V30'],
  [4, 'البلوك', 'M3 6H29V26H3zM3 12.700H29M3 19.300H29M12 6V12.700M21 6V12.700M8 12.700V19.300M17 12.700V19.300M25 12.700V19.300M12 19.300V26M21 19.300V26'],
];
// المشاريع: [ملف الصورة في img/work، الاسم، النوع]. الملف name.webp للتنفيذ وname-design.webp للتصميم بنفس الزاوية
const WORKS = [['muhaidib', 'فلل المهيدب', 'سكني'], ['ohouse', '<bdi>THE O HOUSE</bdi>', 'سكني'], ['rawas-building', 'مبنى رواس', 'تجاري']];
const WORD = 'M1.9 100 46.1 -0.1H73.6L117.8 100H92.3L84.3 81H34.1L26.1 100ZM41.7 62.7H76.7L66.8 38.9Q66.2 37.3 65.2 34.8Q64.1 32.2 63.1 29.3Q62.1 26.4 61.2 23.8Q60.2 21.1 59.8 19.8H58.7Q57.7 22.7 56.3 26.4Q55 30 53.6 33.5Q52.3 36.9 51.5 38.9ZM147.9 100V-0.1H233.2V18.8H171.4V42.4H226.8V61.2H171.4V100ZM296.4 100V19.7H258.4V-0.1H358.1V19.7H320V100ZM390.1 100V-0.1H481.4V18.8H413.6V39.7H473.5V58.3H413.6V81H482.4V100ZM519 100V-0.1H586.9Q597.8 -0.1 605 4Q612.1 8.2 615.6 15.3Q619.1 22.4 619.1 31.3Q619.1 40.8 614.7 48.5Q610.2 56.1 601.3 60.3L622 100H595.9L578.1 64.4H542.4V100ZM542.4 45.9H581.6Q588.1 45.9 591.6 42.1Q595.2 38.2 595.2 31.8Q595.2 27.7 593.6 24.7Q592 21.7 589 20.2Q586 18.7 581.6 18.7H542.4ZM658.9 100V0H668.6V91.4H724.5V100ZM759.4 100V0H769.2V100ZM816.1 100V0H826.1L887.7 72.6Q888.8 73.8 890.4 75.7Q892 77.7 893.6 79.6Q895.1 81.5 896.3 82.9H897Q897 80.5 897 77.3Q897 74.2 897 71.3V0H906.8V100H898.2L835.6 26.1Q833.6 23.9 831 20.6Q828.3 17.3 826.6 15.3H825.7Q825.8 18.1 825.8 21.6Q825.8 25.1 825.8 28.1V100ZM953.7 100V0H1039.8V8.6H963.4V44.3H1032.7V52.9H963.4V91.4H1040.8V100Z';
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

  // المبنى في الواجهة يقوم وحده ويعيد. اسم المرحلة تحته
  const hero = site($('#model')), cap = $('#cap');
  let T = calm ? 20 : 0, rot = -.62, name = '';
  const say = t => { const n = STAGES.find(s => t < s[1] + .2)?.[0] ?? STAGES.at(-1)[0]; if (n === name) return; name = n; cap.classList.add('off'); setTimeout(() => { cap.textContent = name; cap.classList.remove('off'); }, cap.textContent ? 350 : 0); };
  let back = false;
  if (hero) loop($('#model'), dt => {
    if ($('#intro')) return;
    if (!calm) { rot += dt * .07; if (back) { T -= dt * 16; if (T <= 0) { T = 0; back = false; } } else if ((T += dt) > LAST) back = true; }
    if (!back) say(T);
    hero({ T, rot });
  }); else cap.textContent = 'العظم';

  // العظم: النزول يبنيه مرحلة مرحلة ويعلّمها بالبرتقالي، والنظر ينزل من المخطط إلى المبنى
  const part = site($('#part')), yard = $('#structure'), n = STEPS.length;
  $('#steps').innerHTML = STEPS.map(([, name, d]) => `<button aria-pressed="false"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg><span>${name}</span></button>`).join('');
  const picks = [...$('#steps').children];
  picks.forEach((b, i) => { b.onclick = () => scrollTo({ top: yard.offsetTop - 47 + (i + .82) / n * (yard.offsetHeight - innerHeight + 47) }); });
  let P = 0, at = -1;
  loop(yard, dt => {
    P = chase(P, way(yard), dt);
    const i = Math.min(n - 1, Math.floor(P * n)), u = P * n - i, k = STEPS[i][0], tilt = clamp(P * n / .9), e = tilt * tilt * (3 - 2 * tilt);
    if (i !== at) { at = i; picks.forEach((q, j) => q.setAttribute('aria-pressed', i === j)); }
    part?.({ T: mix(STAGES[k - 1][1], STAGES[k][1], clamp(u / .8)), up: mix(1.5, .4, e), rot: mix(0, -.62, e) - P * .5, half: mix(.98, 1.03, e), ty: .3 * e,
      lit: k, glow: .8 * clamp(u * 9) * (i < n - 1 ? clamp((1 - u) * 9) : 1) });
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
  const drawn = (svg, id, from) => {
    svg.innerHTML = `<clipPath id="${id}"><rect y="-90" height="330"/></clipPath><path clip-path="url(#${id})" d="${WORD}"/>` + '<path class="l"/>'.repeat(2);
    const wipe = svg.querySelector('rect'), bits = [...svg.querySelectorAll('.l')];
    const put = (drawn, built) => { wipe.setAttribute('width', Math.max(0, drawn * LINE_END - 160)); lineAt(drawn, built).forEach((d, i) => bits[i].setAttribute('d', d)); };
    put(from, 0);
    return () => {
      const t0 = performance.now(), play = t => { const s = (t - t0) / 1000; put(from + (1 - from) * soft(s / 1.5), soft((s - 1.1) / .8)); if (s < 2) requestAnimationFrame(play); };
      if (calm) put(1, 1); else requestAnimationFrame(play);
    };
  };
  const close = drawn($('#last'), 'w2', 0);
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { close(); o.disconnect(); } }, { threshold: .6 }).observe($('#last'));

  setupSound($('#snd'));
  // المقدمة: بداية خط على السواد، والضغطة ترسمه تحت الاسم ثم يصير سقف مبنى ثم ينفتح الموقع
  const intro = $('#intro'), root = document.documentElement.classList;
  if (location.hash && location.hash !== '#home') intro.remove();
  else {
    history.scrollRestoration = 'manual'; scrollTo({ top: 0, behavior: 'instant' });
    intro.classList.add('open'); root.add('shut');
    const pic = intro.firstElementChild, fit = () => { const r = $('#lockup').getBoundingClientRect(); Object.assign(pic.style, { left: r.left + 'px', top: innerHeight / 2 - r.height / 2 + 'px', width: r.width + 'px' }); };
    fit(); addEventListener('resize', fit);
    const play = drawn(pic, 'w1', .09); // ما يظهر من الخط قبل الضغط
    let on = false;
    const enter = e => {
      if (on || (e.type === 'keydown' && !['Enter', ' '].includes(e.key))) return;
      on = true; e.preventDefault?.(); removeEventListener('keydown', enter);
      intro.classList.add('draw');
      play();
      setTimeout(() => {
        removeEventListener('resize', fit);
        pic.style.transition = 'transform .7s cubic-bezier(.5,0,.15,1),fill .5s,top .9s cubic-bezier(.5,0,.15,1)';
        pic.style.top = $('#lockup').getBoundingClientRect().top + 'px';
        intro.classList.add('end'); root.add('part'); root.remove('shut');
        setTimeout(() => { intro.remove(); }, calm ? 0 : 950); setTimeout(() => root.remove('part'), 1800);
      }, calm ? 50 : 2300);
    };
    intro.addEventListener('click', enter); addEventListener('keydown', enter);
  }
}
