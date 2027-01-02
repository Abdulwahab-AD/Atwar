'use strict';
/* جوال العميل: يتتبّع أطوار التصميم، ويعتمد كل طور فيبدأ الذي بعده. المحتوى مثال توضيحي */
{
  const PHASES = ['الفكرة', 'المخططات', 'الكتل', 'الإظهار'];
  const SHOTS = ['img/deck/3.webp', 'img/deck/5.webp', 'img/deck/6.webp']; // صور طور الإظهار، لنفس فيلا المجسم
  const START = [3.6, 7, 10.4, 15.2, 19.2], MOVE = [2.5, 2.5, 3.9, 3]; // بداية كل طور بالثواني واعتماد الأخير، ومدة حركة كل طور. بعدها ينتظر الاعتماد
  // مثلثات الشعار الأربعة هي المراحل الأربع: كل اعتماد يكمل مثلثًا
  const TRI = ['M75 8h301L75 324z', 'M91 342 381 28v314z', 'M440 8h992v324z', 'M395 342V22l1005 320z'];
  // الفيلم: [الثانية، ما يظهر، الكلام تحته]
  const FILM = [[0, 'lock', 'كل طور يوصلك على جوالك'], [3.6, 'model', 'تشوف مشروعك وهو يتشكّل'], [6, 'model', 'تعتمد الطور بضغطة'], [8, 'model', 'ويبدأ الطور اللي بعده'],
    [15.2, 'model', 'لين يوصل الإظهار'], [19.6, 'photos', 'تشوفه قبل ما ينبني'], [25, 'all', 'هنا ينتهي خط التصميم'], [27.6, 'all', 'ويبدأ ما بعد الخط'], [30.6, 'all', 'شوفه مرة ثانية']];
  const TAPS = [[START[0] - .3, '.note'], ...START.slice(1).map(s => [s - .25, '#ok'])]; // لمسات الإصبع: [الثانية، أين]

  const phone = $('#phone'), steps = $('#steps'), ok = $('#ok'), big = $('#big'), finger = $('#finger'), tellBox = $('#tell'), END = FILM.at(-1)[0], n = PHASES.length;
  steps.innerHTML = PHASES.map(p => `<li><span>${p}</span><u></u><i></i></li>`).join('');
  big.innerHTML = SHOTS.map(s => `<img src="${s}" alt="" loading="lazy">`).join('');
  $('#tri').innerHTML = '<path d="M0 0h51v342H0z"/>' + TRI.map(d => `<path d="${d}"/>`).join('');
  const tris = [...$('#tri').children].slice(1);
  const rows = [...steps.children], views = [...big.children], calls = TAPS.map(([, q]) => phone.querySelector(q));
  const once = fn => { let was; return v => { if (v !== was) { was = v; fn(v); } }; };
  const see = once(v => { phone.dataset.see = v; });
  const tell = once(v => { tellBox.classList.add('off'); setTimeout(() => { tellBox.textContent = v; tellBox.classList.remove('off'); }, 250); });
  // الحالة رقم واحد: الطور×2، وزيادة واحد إذا كان ينتظر الاعتماد
  const state = once(v => {
    const at = v >> 1, wait = v & 1;
    rows.forEach((li, i) => { li.className = i < at ? 'done' : i === at ? wait ? 'now wait' : 'now' : ''; li.children[1].textContent = i < at ? 'معتمد' : i === at ? wait ? 'بانتظارك' : 'نشتغل عليه' : ''; });
    $('#count').textContent = `${Math.min(n, at + 1)} من ${n}`;
    ok.className = at >= n ? 'end' : wait ? 'wait' : ''; ok.textContent = at >= n ? 'جاهز للتنفيذ' : 'اعتمد الطور';
  });
  const view = once(i => views.forEach((v, j) => v.classList.toggle('on', i === j)));
  const point = once(i => {
    if (i < 0) { finger.classList.remove('in'); return; }
    const s = finger.offsetParent.getBoundingClientRect(), r = calls[i].getBoundingClientRect(), x = r.left - s.left + r.width / 2, y = r.top - s.top + r.height / 2;
    finger.style.transition = 'none'; finger.style.translate = `calc(${x}px - 3em) calc(${y}px + 5em)`; finger.offsetWidth; finger.style.transition = ''; finger.style.translate = `${x}px ${y}px`; finger.classList.add('in');
  });
  const hit = once(v => finger.classList.toggle('hit', v));

  let t = END, turn = 0, going = false, model;
  const film = dt => {
    const [from, what] = FILM.findLast(f => t >= f[0]), run = t < END, at = Math.max(0, START.findLastIndex(s => t >= s)), i = Math.min(n - 1, at), u = at >= n ? 1 : clamp((t - START[i]) / MOVE[i]);
    see(what); state(at * 2 + (at < n && u >= 1 ? 1 : 0)); view(what === 'photos' ? Math.min(2, Math.floor((t - from) / 1.8)) : -1);
    rows.forEach((li, j) => li.style.setProperty('--u', j < at ? 1 : j === at ? u.toFixed(3) : 0));
    tris.forEach((p, j) => { p.style.fillOpacity = j < at ? 1 : j === at ? .12 + .38 * u : .12; });
    phone.querySelector('.note').classList.toggle('in', run && t > 1);
    point(run ? TAPS.findIndex(([s]) => t > s - .7 && t < s + .3) : -1); hit(run && TAPS.some(([s]) => t > s - .05 && t < s + .25));
    phone.parentNode.style.setProperty('--film', (t / END).toFixed(4));
    if (t < START[n]) turn = 0; else if (!calm) turn += dt * .12;
    if (what === 'model' || what === 'all') model(i, u, turn);
  };
  const press = () => {
    going = !going;
    if (going && t >= END) t = 0;
    phone.classList.toggle('go', going); phone.setAttribute('aria-label', going ? 'أوقف الشرح' : 'شغّل الشرح');
    phone.parentNode.classList.add('seenfilm');
    if (going) { const r = phone.getBoundingClientRect(); if (r.top < 50 || r.bottom > innerHeight - 60) phone.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' }); }
  };
  phone.onclick = press; phone.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); } };
  // المجسم يُجهّز حين يقترب الزائر من الجوال، ولا يُرسم إلا وهو ظاهر
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect(); model = startFollow($('#part'));
    animate(() => { if (document.hidden || !phone.offsetParent) return false; const r = phone.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }, dt => {
      if (going) { t += dt; if (t >= END) { t = END; press(); } tell(FILM.findLast(f => t >= f[0])[2]); }
      film(dt);
    });
  }, { rootMargin: '300px' }).observe(phone);
}
