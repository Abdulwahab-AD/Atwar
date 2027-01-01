'use strict';
/* صوت الموقع، مولّد كله هنا بلا ملفات: خط رصاص واحد بطيء مع فتح الموقع، وخدشة رصاص قصيرة مع كل ضغطة.
   setupSound(button) يربطه بالصفحة. */
const LINE = 2; // طول خط المقدمة بالثواني
const LEVEL = { line: .1, tap: .085 }; // مستويات الأصوات
// خدشة رصاص على ورق: ضجيج محبّب، نبرته تتبع سرعة اليد
const paper = ctx => {
  if (!ctx.paper) {
    const n = ctx.sampleRate, d = (ctx.paper = ctx.createBuffer(1, n, n)).getChannelData(0);
    for (let i = 0, g = 1, next = 0; i < n; i++) { if (i >= next) { g = .25 + .75 * Math.random() ** 2; next = i + n * (.0015 + Math.random() * .004); } d[i] = (Math.random() * 2 - 1) * g; }
  }
  return ctx.paper;
};
const scratch = (ctx, to, t, dur, vol, pitch, pan = 0) => {
  const src = ctx.createBufferSource(), tone = ctx.createBiquadFilter(), body = ctx.createBiquadFilter(), env = ctx.createGain(), side = ctx.createStereoPanner();
  src.buffer = paper(ctx); src.loop = true;
  tone.type = 'bandpass'; tone.Q.value = .9; body.type = 'highpass'; body.frequency.value = 900; side.pan.value = pan;
  tone.frequency.setValueAtTime(pitch * .7, t); tone.frequency.linearRampToValueAtTime(pitch, t + dur * .45); tone.frequency.linearRampToValueAtTime(pitch * .6, t + dur);
  env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(vol, t + Math.min(.008, dur / 4)); env.gain.linearRampToValueAtTime(vol * .7, t + dur * .6); env.gain.linearRampToValueAtTime(0, t + dur);
  src.connect(tone); tone.connect(body); body.connect(env); env.connect(side); side.connect(to);
  src.start(t, Math.random() * .9); src.stop(t + dur + .02);
};
// خط واحد بطيء من اليسار لليمين: يلامس القلم الورق، يمشي بضغط يتموج قليلًا، ثم يرتفع
const drawLine = (ctx, to, t) => {
  const src = ctx.createBufferSource(), body = ctx.createBiquadFilter(), tone = ctx.createBiquadFilter(), env = ctx.createGain(), side = ctx.createStereoPanner(), steps = 16;
  src.buffer = paper(ctx); src.loop = true; src.playbackRate.value = .8;
  body.type = 'highpass'; body.frequency.value = 700; tone.type = 'bandpass'; tone.Q.value = .8;
  tone.frequency.setValueAtTime(1500, t); env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(LEVEL.line * .8, t + .06);
  for (let i = 1; i < steps; i++) {
    const at = t + LINE * i / steps, u = i / steps;
    tone.frequency.linearRampToValueAtTime(1900 + 500 * Math.sin(u * Math.PI) + Math.random() * 300, at);
    env.gain.linearRampToValueAtTime(LEVEL.line * (.75 + Math.random() * .25) * Math.min(1, (1 - u) * 4), at);
  }
  env.gain.linearRampToValueAtTime(0, t + LINE);
  side.pan.setValueAtTime(-.35, t); side.pan.linearRampToValueAtTime(.35, t + LINE);
  src.connect(body); body.connect(tone); tone.connect(env); env.connect(side); side.connect(to);
  src.start(t); src.stop(t + LINE + .02);
};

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
      const t = ctx.currentTime + .005, dur = .06 + Math.random() * .045;
      scratch(ctx, ctx.destination, t, dur, LEVEL.tap * (.8 + Math.random() * .4), 2600 + Math.random() * 1400, Math.random() * .4 - .2);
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
