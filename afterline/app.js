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
// الشعار: أوراق رسومات فوق بعض، بسمك واحد، وعلى العليا شعار أطوار مبسّطًا. من الأسفل إلى الأعلى
const SHEETS = [
  'M0,143.5 86.6,193.5 173.2,143.5 173.2,150 86.6,200 0,150z',
  'M0,131 86.6,181 173.2,131 173.2,137.5 86.6,187.5 0,137.5z',
  'M0,118.5 86.6,168.5 173.2,118.5 173.2,125 86.6,175 0,125z',
  'M0,106 86.6,156 173.2,106 173.2,112.5 86.6,162.5 0,112.5z',
  'M0,93.5 86.6,143.5 173.2,93.5 173.2,100 86.6,150 0,100z',
  'M0,81 86.6,131 173.2,81 173.2,87.5 86.6,137.5 0,87.5z',
  'M0,68.5 86.6,118.5 173.2,68.5 173.2,75 86.6,125 0,75z',
  'M0,56 86.6,106 173.2,56 173.2,62.5 86.6,112.5 0,62.5zM0,50 9.5,44.5 96.1,94.5 86.6,100zM17.3,40 80.5,3.5 96.1,85.5zM92.7,3.5 173.2,50 108.7,87.2z',
];
const SMALL = 'M0,139 86.6,189 173.2,139 173.2,150 86.6,200 0,150zM0,119 86.6,169 173.2,119 173.2,130 86.6,180 0,130zM0,99 86.6,149 173.2,99 173.2,110 86.6,160 0,110zM0,79 86.6,129 173.2,79 173.2,90 86.6,140 0,90zM0,59 86.6,109 173.2,59 173.2,70 86.6,120 0,70zM0,50 9.5,44.5 96.1,94.5 86.6,100zM17.3,40 80.5,3.5 96.1,85.5zM92.7,3.5 173.2,50 108.7,87.2z'; // للمقاسات الصغيرة: أوراق أقل

const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
{
  document.querySelectorAll('.logo').forEach(s => { s.innerHTML = `<path d="${s.classList.contains('mini') ? SMALL : SHEETS.join('')}"/>`; });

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
  // المقدمة: خط وحده، والضغطة تنزّل فوقه الأوراق حتى تصير مكعبًا ثم ينفتح الموقع
  const intro = $('#intro'), root = document.documentElement.classList;
  if (location.hash && location.hash !== '#home') intro.remove();
  else {
    history.scrollRestoration = 'manual'; scrollTo({ top: 0, behavior: 'instant' });
    intro.classList.add('open'); root.add('shut');
    const pic = intro.firstElementChild, fit = () => { const r = $('.hero h1 .logo').getBoundingClientRect(); Object.assign(pic.style, { left: r.left + 'px', top: innerHeight / 2 - r.height / 2 + 'px', width: r.width + 'px' }); };
    fit(); addEventListener('resize', fit);
    pic.innerHTML = SHEETS.map((d, i) => `<path d="${d}" style="--d:${(i - 1) * .145}s"/>`).join('');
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
      }, calm ? 50 : 1850);
    };
    intro.addEventListener('click', enter); addEventListener('keydown', enter);
  }
}
