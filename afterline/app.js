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
// الشعار: خط يبدأ تحت الاسم ويمشي إلى آخره، ثم يصير أول ورقة في مكعب من أوراق متساوية.
// drawn: كم رُسم من الخط (0 إلى 1)، up(i): نزول الورقة i إلى مكانها (0 إلى 1)، iso: من مسطّح 0 إلى آيزومتري 1، from: بداية الخط
const WORD = 'M1.9 100 46.1 -0.1H73.6L117.8 100H92.3L84.3 81H34.1L26.1 100ZM41.7 62.7H76.7L66.8 38.9Q66.2 37.3 65.2 34.8Q64.1 32.2 63.1 29.3Q62.1 26.4 61.2 23.8Q60.2 21.1 59.8 19.8H58.7Q57.7 22.7 56.3 26.4Q55 30 53.6 33.5Q52.3 36.9 51.5 38.9ZM147.9 100V-0.1H233.2V18.8H171.4V42.4H226.8V61.2H171.4V100ZM296.4 100V19.7H258.4V-0.1H358.1V19.7H320V100ZM390.1 100V-0.1H481.4V18.8H413.6V39.7H473.5V58.3H413.6V81H482.4V100ZM519 100V-0.1H586.9Q597.8 -0.1 605 4Q612.1 8.2 615.6 15.3Q619.1 22.4 619.1 31.3Q619.1 40.8 614.7 48.5Q610.2 56.1 601.3 60.3L622 100H595.9L578.1 64.4H542.4V100ZM542.4 45.9H581.6Q588.1 45.9 591.6 42.1Q595.2 38.2 595.2 31.8Q595.2 27.7 593.6 24.7Q592 21.7 589 20.2Q586 18.7 581.6 18.7H542.4ZM658.9 100V0H668.6V91.4H724.5V100ZM759.4 100V0H769.2V100ZM816.1 100V0H826.1L887.7 72.6Q888.8 73.8 890.4 75.7Q892 77.7 893.6 79.6Q895.1 81.5 896.3 82.9H897Q897 80.5 897 77.3Q897 74.2 897 71.3V0H906.8V100H898.2L835.6 26.1Q833.6 23.9 831 20.6Q828.3 17.3 826.6 15.3H825.7Q825.8 18.1 825.8 21.6Q825.8 25.1 825.8 28.1V100ZM953.7 100V0H1039.8V8.6H963.4V44.3H1032.7V52.9H963.4V91.4H1040.8V100Z';
const lineAt = (drawn, up, iso, from = 0) => {
  const X = 1113, A = 138.6, B = 80 * iso, N = 6, S = 26.7, TH = 14, Y = 152;
  const path = p => 'M' + p.map(([x, y]) => +x.toFixed(1) + ',' + +y.toFixed(1)).join(' ') + 'z';
  const end = from + (X + 2 * A - from) * drawn, out = [];
  out.push(end < X + 2 * A - .01 ? path([[from, Y - TH], [end, Y - TH], [end, Y], [from, Y]])
    : path([[from, Y - TH], [X, Y - TH], [X + A, Y + B - TH], [X + 2 * A, Y - TH], [X + 2 * A, Y], [X + A, Y + B], [X, Y], [from, Y]]));
  for (let i = 1; i < N; i++) {
    const u = up(i), y = Y - i * S - (1 - u) * 110;
    out.push(u > 0 ? path([[X, y - TH], [X + A, y + B - TH], [X + 2 * A, y - TH], [X + 2 * A, y], [X + A, y + B], [X, y]]) : '');
  }
  const y = Y - N * S;
  out.push(iso > 0 ? path([[X, y], [X + A, y - B], [X + 2 * A, y], [X + A, y + B]]) : '');
  return out;
};
const MARK = lineAt(1, () => 1, 1, 985).join('');


const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
{
  document.querySelectorAll('.logo').forEach(s => { s.innerHTML = `<path d="${MARK}"/>`; });
  $('#lockup').innerHTML = `<path d="${WORD + lineAt(1, () => 1, 1).join('')}"/>`;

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
  $('#room').innerHTML = R.map((d, i) => `<path pathLength="1" d="${d}" style="--d:${(i * .07).toFixed(2)}s"/>`).join('');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add('seen'); o.disconnect(); } }, { threshold: .3 }).observe($('#finishing'));

  // الشريط
  const marks = [...document.querySelectorAll('#top a:not(.mark)')];
  const track = () => {
    $('#top').classList.toggle('on', $('#home').getBoundingClientRect().bottom < 1);
    let now = '';
    for (const a of marks) if ($(a.hash).getBoundingClientRect().top < innerHeight * .4) now = a.hash;
    if (scrollY && innerHeight + scrollY > document.documentElement.scrollHeight - 4) now = '#contact';
    marks.forEach(a => a.hash === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', track, { passive: true }); addEventListener('resize', track); track();

  const seen = el => { const r = el.getBoundingClientRect(); return !document.hidden && r.bottom > 0 && r.top < innerHeight; };
  const loop = (el, step) => { let last = 0; const tick = t => { const dt = Math.min(.05, (t - last) / 1000); last = t; if (seen(el)) step(dt); requestAnimationFrame(tick); }; requestAnimationFrame(tick); };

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

  // العظم: كل مرحلة تُبنى عند اختيارها وتُعلَّم بالبرتقالي
  const part = site($('#part'));
  let step = 0, P = 0, glow = 0, turn = -.5;
  $('#steps').innerHTML = STEPS.map(([, n, d], i) => `<button aria-pressed="${!i}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg><span>${n}</span></button>`).join('');
  const picks = [...$('#steps').children];
  picks.forEach((b, i) => { b.onclick = () => { step = i; glow = 0; picks.forEach((q, j) => q.setAttribute('aria-pressed', i === j)); }; });
  if (part) loop($('#part'), dt => {
    const to = STAGES[STEPS[step][0]][1], gap = to - P;
    P = calm ? to : P + Math.sign(gap) * Math.min(Math.abs(gap), dt * (gap < 0 ? 14 : gap > 7 ? 9 : 3.2));
    glow = Math.min(.75, glow + dt * .8); if (!calm) turn += dt * .06;
    part({ T: P, rot: turn, lit: STEPS[step][0], glow });
  });

  const sound = setupSound($('#snd'));
  // المقدمة: بداية خط على السواد، والضغطة ترسمه تحت الاسم وتبني منه المكعب ثم ينفتح الموقع
  const intro = $('#intro'), root = document.documentElement.classList;
  if (location.hash && location.hash !== '#home') intro.remove();
  else {
    history.scrollRestoration = 'manual'; scrollTo({ top: 0, behavior: 'instant' });
    intro.classList.add('open'); root.add('shut');
    const pic = intro.firstElementChild, fit = () => { const r = $('#lockup').getBoundingClientRect(); Object.assign(pic.style, { left: r.left + 'px', top: innerHeight / 2 - r.height / 2 + 'px', width: r.width + 'px' }); };
    fit(); addEventListener('resize', fit);
    pic.innerHTML = `<clipPath id="wipe"><rect y="-90" height="330"/></clipPath><path clip-path="url(#wipe)" d="${WORD}"/>` + '<path class="l"/>'.repeat(7);
    const wipe = pic.querySelector('rect'), bits = [...pic.querySelectorAll('.l')];
    const put = (drawn, up, iso) => { wipe.setAttribute('width', Math.max(0, drawn * 1390 - 190)); lineAt(drawn, up, iso).forEach((d, i) => bits[i].setAttribute('d', d)); bits.forEach((b, i) => { b.style.opacity = i && i < 6 ? up(i) : 1; }); };
    const START = .11; // ما يظهر من الخط قبل الضغط
    put(START, () => 0, 0);
    let on = false;
    const enter = e => {
      if (on || (e.type === 'keydown' && !['Enter', ' '].includes(e.key))) return;
      on = true; e.preventDefault?.(); removeEventListener('keydown', enter);
      intro.classList.add('draw');
      // الخط يكمل تحت الاسم، ثم تنزل الأوراق مسطّحة، ثم يلتفّ كله إلى مكعب
      const soft = u => { u = Math.max(0, Math.min(1, u)); return u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2; }, t0 = performance.now();
      const play = t => { const s = (t - t0) / 1000; put(START + (1 - START) * soft(s / .9), i => soft((s - .75 - i * .09) / .45), soft((s - 1.65) / .75)); if (s < 2.45) requestAnimationFrame(play); };
      if (calm) put(1, () => 1, 1); else requestAnimationFrame(play);
      setTimeout(() => {
        sound.black(); removeEventListener('resize', fit);
        pic.style.transition = 'transform .7s cubic-bezier(.5,0,.15,1),fill .5s,top .9s cubic-bezier(.5,0,.15,1)';
        pic.style.top = $('#lockup').getBoundingClientRect().top + 'px';
        intro.classList.add('end'); root.add('part'); root.remove('shut');
        setTimeout(() => { intro.remove(); }, calm ? 0 : 950); setTimeout(() => root.remove('part'), 1800);
      }, calm ? 50 : 2550);
    };
    intro.addEventListener('click', enter); addEventListener('keydown', enter);
  }
}
