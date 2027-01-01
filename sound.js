'use strict';
/* صوت الموقع، مولّد كله هنا بلا ملفات: خط رصاص واحد بطيء مع فتح الموقع، وخدشة رصاص قصيرة مع كل ضغطة.
   setupSound(button) يربطه بالصفحة. */
const LINE = 2; // طول خط المقدمة بالثواني
const LEVEL = { line: .04, tap: .045 }; // أعلى ذروة لكل صوت
// رصاص على ورق: ليس ضجيجًا متصلًا، بل حبيبات صغيرة متفرقة، كل منها سنّ القلم يرتطم بنسيج الورق فيرنّ لحظة ويخمد.
// grains عددها في الثانية عند أقصى سرعة لليد، وtouch قوة لمسة القلم الأولى
const pencil = (ctx, dur, grains, touch) => {
  const rate = ctx.sampleRate, n = Math.ceil(rate * (dur + .05)), buffer = ctx.createBuffer(1, n, rate), d = buffer.getChannelData(0), TAU = Math.PI * 2;
  const ring = (at, f, decay, amp) => { const from = Math.floor(at * rate), len = Math.min(n - from, Math.ceil(decay * 6 * rate)), ph = Math.random() * TAU; for (let k = 0; k < len; k++) { const t = k / rate; d[from + k] += amp * Math.min(1, k / 6) * Math.exp(-t / decay) * Math.sin(ph + TAU * f * t); } };
  // الورقة والطاولة تحتها تعطي اللمسة جسمًا خافتًا
  if (touch) { ring(.004, 320, .009, touch); ring(.004, 1400, .002, touch * .7); }
  let press = 1;
  for (let t = .012; t < dur;) {
    const u = t / dur, hand = Math.min(1, u * 7, (1 - u) * 3.5);
    press += (.75 + Math.random() * .5 - press) * .04;
    const hit = Math.random() ** 2.6 * press * hand;
    ring(t, 1300 + Math.random() * 2600, .0005 + Math.random() * .0011, hit);
    if (Math.random() < .12) ring(t, 420 + Math.random() * 380, .004, hit * .5);
    t += -Math.log(1 - Math.random()) / (grains * (.45 + .55 * hand));
  }
  let top = 0;
  for (const v of d) top = Math.max(top, Math.abs(v));
  for (let k = 0; k < n; k++) d[k] /= top || 1;
  return buffer;
};
const scratch = (ctx, to, t, buffer, vol, from, till) => {
  const src = ctx.createBufferSource(), soft = ctx.createBiquadFilter(), env = ctx.createGain(), side = ctx.createStereoPanner();
  src.buffer = buffer; soft.type = 'lowpass'; soft.frequency.value = 4200; soft.Q.value = .5; env.gain.value = vol;
  side.pan.setValueAtTime(from, t); side.pan.linearRampToValueAtTime(till, t + buffer.duration);
  src.connect(soft); soft.connect(env); env.connect(side); side.connect(to);
  src.start(t);
};
// خط واحد بطيء مع رسم الشعار من اليسار لليمين، وخدشة قصيرة للضغطات
const drawLine = (ctx, to, t) => scratch(ctx, to, t, pencil(ctx, LINE, 260, .5), LEVEL.line, -.35, .35);
const tick = (ctx, to, t) => { const pan = Math.random() * .4 - .2; scratch(ctx, to, t, pencil(ctx, .06 + Math.random() * .045, 700, .35), LEVEL.tap * (.8 + Math.random() * .4), pan, pan); };

const setupSound = button => {
  const AC = window.AudioContext || window.webkitAudioContext, KEY = 'atwar-sound';
  if (!AC) { button.remove(); return { on: () => false }; }
  let ctx, timer, busy = 0, off = false, heard = false;
  try { off = localStorage.getItem(KEY) === 'off'; } catch {}
  const show = () => { button.classList.toggle('on', !off); button.setAttribute('aria-pressed', !off); };
  const EVENTS = ['pointerup', 'touchend', 'click', 'keydown'];
  const stop = () => { clearTimeout(timer); busy = 0; ctx?.close().catch(() => {}); ctx = null; };
  // ينام الصوت إذا لم يبق شيء يُسمع
  const rest = ms => { busy = Math.max(busy, performance.now() + ms); clearTimeout(timer); timer = setTimeout(() => ctx?.suspend().catch(() => {}), busy - performance.now()); };
  let started;
  const start = new Promise(done => { started = done; });
  const begin = () => {
    if (heard || off || ctx?.state !== 'running') return;
    heard = true;
    EVENTS.forEach(e => removeEventListener(e, first, true));
    drawLine(ctx, ctx.destination, ctx.currentTime + .03);
    rest(LINE * 1000 + 300);
    started();
  };
  const play = () => {
    if (!ctx) { ctx = new AC(); ctx.onstatechange = begin; }
    ctx.resume().catch(() => {});
    begin();
  };
  const tap = () => {
    if (off || !heard) return;
    ctx ??= new AC();
    ctx.resume().then(() => {
      if (!ctx) return;
      tick(ctx, ctx.destination, ctx.currentTime + .005);
      rest(1500);
    }, () => {});
  };
  // المتصفح يمنع الصوت قبل أول لمسة، فيبدأ الخط معها. وللمقدمة: on() هل سيُسمع صوت، وstart وعد يتحقق لحظة بدايته
  function first(e) { if (!off && !e.target.closest?.('#snd')) play(); }
  EVENTS.forEach(e => addEventListener(e, first, true));
  // كل ضغطة على رابط أو زر
  addEventListener('click', e => { if (e.isTrusted && !e.target.closest?.('#snd,#intro') && e.target.closest?.('a,button,dialog')) tap(); }, true);
  button.onclick = () => {
    off = !off;
    try { localStorage.setItem(KEY, off ? 'off' : 'on'); } catch {}
    if (off) stop(); else if (heard) tap(); else play();
    show();
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  show();
  return { on: () => !off, start };
};
