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
// الشعار: أوراق رسومات فوق بعض تشكّل مكعبًا، والورقة السفلى مسحوبة إلى اليسار وعليها بداية شعار أطوار
const PULL = 'M0,178.5 86.6,228.5 147.2,193.5 147.2,200 86.6,235 0,185zM86.6,222.5 97.9,216 11.3,166 0,172.5zM16.5,163 97.1,209.6 91.3,161.2 55.4,140.5zM109,209.6 142,190.5 104.2,168.6z'; // الجزء المسحوب
const BASE = 'M146.4,194 233.8,143.5 233.8,150 146.4,200.5z'; // باقي الورقة السفلى
const SHEETS = [ // ما فوقها، من الأسفل إلى الأعلى
  'M60.6,131 147.2,181 233.8,131 233.8,137.5 147.2,187.5 60.6,137.5z',
  'M60.6,118.5 147.2,168.5 233.8,118.5 233.8,125 147.2,175 60.6,125z',
  'M60.6,106 147.2,156 233.8,106 233.8,112.5 147.2,162.5 60.6,112.5z',
  'M60.6,93.5 147.2,143.5 233.8,93.5 233.8,100 147.2,150 60.6,100z',
  'M60.6,81 147.2,131 233.8,81 233.8,87.5 147.2,137.5 60.6,87.5z',
  'M60.6,68.5 147.2,118.5 233.8,68.5 233.8,75 147.2,125 60.6,75z',
  'M60.6,56 147.2,106 233.8,56 233.8,62.5 147.2,112.5 60.6,62.5zM60.6,50 147.2,0 233.8,50 147.2,100z',
];
const SMALL = 'M0,174 86.6,224 147.2,189 147.2,200 86.6,235 0,185zM86.6,215 100.5,207 13.9,157 0,165zM21.7,152.5 99.3,197.3 94.5,158.5 52.8,134.5zM117.2,197.3 139.4,184.5 113.8,169.7zM146.4,189.5 233.8,139 233.8,150 146.4,200.5zM60.6,119 147.2,169 233.8,119 233.8,130 147.2,180 60.6,130zM60.6,99 147.2,149 233.8,99 233.8,110 147.2,160 60.6,110zM60.6,79 147.2,129 233.8,79 233.8,90 147.2,140 60.6,90zM60.6,59 147.2,109 233.8,59 233.8,70 147.2,120 60.6,70zM60.6,50 147.2,0 233.8,50 147.2,100z'; // للمقاسات الصغيرة: أوراق أقل

const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
{
  document.querySelectorAll('.logo').forEach(s => { s.innerHTML = `<path d="${s.classList.contains('mini') ? SMALL : PULL + BASE + SHEETS.join('')}"/>`; });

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
  // المقدمة: خط وحده، والضغطة تنزّل فوقه الأوراق حتى تصير مكعبًا، ثم تنسحب السفلى وينفتح الموقع
  const intro = $('#intro'), root = document.documentElement.classList;
  if (location.hash && location.hash !== '#home') intro.remove();
  else {
    history.scrollRestoration = 'manual'; scrollTo({ top: 0, behavior: 'instant' });
    intro.classList.add('open'); root.add('shut');
    const pic = intro.firstElementChild, fit = () => { const r = $('.hero h1 .logo').getBoundingClientRect(); Object.assign(pic.style, { left: r.left + 'px', top: innerHeight / 2 - r.height / 2 + 'px', width: r.width + 'px' }); };
    fit(); addEventListener('resize', fit);
    // القصّ يُبقي الورقة المسحوبة مخفية تحت المكعب حتى تخرج
    pic.innerHTML = `<clipPath id="out"><path d="M60.6,141 147.2,191 147.2,300 -40,300 -40,79.4z"/></clipPath><g clip-path="url(#out)"><path class="pull" d="${PULL}"/></g><path class="base" d="${BASE}"/>` + SHEETS.map((d, i) => `<path class="sheet" d="${d}" style="--d:${i * .13}s"/>`).join('');
    let on = false;
    const enter = e => {
      if (on || (e.type === 'keydown' && !['Enter', ' '].includes(e.key))) return;
      on = true; e.preventDefault?.(); removeEventListener('keydown', enter);
      intro.classList.add('draw');
      setTimeout(() => {
        sound.black(); removeEventListener('resize', fit);
        pic.style.transition = 'transform .7s cubic-bezier(.5,0,.15,1),fill .5s,top .9s cubic-bezier(.5,0,.15,1)';
        pic.style.top = $('.hero h1 .logo').getBoundingClientRect().top + 'px';
        intro.classList.add('end'); root.add('part'); root.remove('shut');
        setTimeout(() => { intro.remove(); }, calm ? 0 : 950); setTimeout(() => root.remove('part'), 1800);
      }, calm ? 50 : 2050);
    };
    intro.addEventListener('click', enter); addEventListener('keydown', enter);
  }
}
