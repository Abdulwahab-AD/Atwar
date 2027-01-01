'use strict';
/* صوت الموقع، مولّد كله هنا بلا ملفات: افتتاحية سينمائية تنفتح بعدها جوقة، ثم يتلاشى كل شيء وينتهي.
   وفوقها توقيع بقلم رصاص يكاد لا يُسمع، وخدشة رصاص قصيرة مع كل ضغطة.
   score(ctx, out) يجدول المقطوعة كاملة. setupSound(button) يربطها بالصفحة. */
const HOLD = 5.5, LENGTH = 13; // متى يبدأ التلاشي، ومتى ينتهي الصوت (ثوانٍ من الضغطة)
const LEVEL = { film: .19, sign: .05, tap: .085 }; // مستويات الأصوات
// خدشة رصاص على ورق: ضجيج محبّب، نبرته تتبع سرعة اليد
const scratch = (ctx, to, t, dur, vol, pitch, pan = 0) => {
  if (!ctx.paper) {
    const n = ctx.sampleRate, d = (ctx.paper = ctx.createBuffer(1, n, n)).getChannelData(0);
    for (let i = 0, g = 1, next = 0; i < n; i++) { if (i >= next) { g = .25 + .75 * Math.random() ** 2; next = i + n * (.0015 + Math.random() * .004); } d[i] = (Math.random() * 2 - 1) * g; }
  }
  const src = ctx.createBufferSource(), tone = ctx.createBiquadFilter(), body = ctx.createBiquadFilter(), env = ctx.createGain(), side = ctx.createStereoPanner();
  src.buffer = ctx.paper; src.loop = true;
  tone.type = 'bandpass'; tone.Q.value = .9; body.type = 'highpass'; body.frequency.value = 900; side.pan.value = pan;
  tone.frequency.setValueAtTime(pitch * .7, t); tone.frequency.linearRampToValueAtTime(pitch, t + dur * .45); tone.frequency.linearRampToValueAtTime(pitch * .6, t + dur);
  env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(vol, t + Math.min(.008, dur / 4)); env.gain.linearRampToValueAtTime(vol * .7, t + dur * .6); env.gain.linearRampToValueAtTime(0, t + dur);
  src.connect(tone); tone.connect(body); body.connect(env); env.connect(side); side.connect(to);
  src.start(t, Math.random() * .9); src.stop(t + dur + .02);
};
// توقيع: حروف سريعة من اليمين لليسار، ثم سحبة تحتها ونقطة، وينتهي قبل الضربة
const sign = (ctx, to, t) => {
  [[0, .15, 2600], [.18, .09, 3600], [.3, .12, 3100], [.45, .07, 4000], [.55, .17, 2900], [.84, .46, 2300], [1.4, .035, 3400]]
    .forEach(([at, dur, pitch], i) => scratch(ctx, to, t + at, dur, LEVEL.sign * (i === 5 ? .8 : 1), pitch, .35 - .7 * Math.min(1, at / 1.1)));
};

const score = (ctx, out) => {
  const hz = n => 440 * 2 ** ((n - 69) / 12), rate = ctx.sampleRate;
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  const filter = (type, f, q, to) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  const osc = (type, f, t, end, to, cents = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = cents; o.connect(to); o.start(t); o.stop(end); return o; };

  // حدّ يمنع التشويش، وصدى مثل قاعة حجرية
  const limit = ctx.createDynamicsCompressor();
  Object.entries({ threshold: -16, knee: 12, ratio: 6, attack: .01, release: .4 }).forEach(([k, v]) => { limit[k].value = v; });
  limit.connect(out);
  const len = Math.floor(rate * 5), room = ctx.createBuffer(2, len, rate);
  for (const ch of [0, 1]) { const d = room.getChannelData(ch); let low = 0; for (let i = 0; i < len; i++) { const u = i / len; low += ((Math.random() * 2 - 1) - low) * (.55 - .45 * u); d[i] = low * (1 - u) ** 3.2 * Math.min(1, i / (rate * .02)); } }
  const hall = ctx.createConvolver();
  hall.buffer = room;
  hall.connect(gain(.9, limit));
  const dry = gain(.45, limit), wet = gain(.8, hall);
  const both = v => { const g = ctx.createGain(); g.gain.value = v; g.connect(dry); g.connect(wet); return g; };
  const noise = ctx.createBuffer(1, rate * 4, rate), nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  // نغمة جوقة: أصوات متقاربة تمر بترددات حرف «أو»
  const sing = (note, t, dur, vol, fade = 3.5) => {
    const end = t + dur, env = both(0), g = env.gain, mouth = gain(1, env), pan = ctx.createStereoPanner();
    g.setValueAtTime(0, t); g.linearRampToValueAtTime(vol, t + fade); g.setValueAtTime(vol, end - fade); g.linearRampToValueAtTime(0, end);
    pan.pan.value = Math.random() * 1.2 - .6;
    for (const [f, q, v] of [[380, 4, 1], [820, 6, .5], [2500, 8, .015]]) { const b = filter('bandpass', f, q, gain(v, mouth)); pan.connect(b); }
    pan.connect(filter('lowpass', hz(note) * 1.6, .5, gain(.5, mouth)));
    const vib = ctx.createOscillator(), depth = ctx.createGain();
    vib.frequency.value = 4.3 + Math.random() * .8; depth.gain.value = 5; vib.connect(depth); vib.start(t); vib.stop(end);
    for (const c of [-9, 2, 8]) depth.connect(osc('sawtooth', hz(note), t, end, pan, c).detune);
  };
  // نغمة زجاجية بعيدة ومتباعدة
  const bell = (note, t, vol) => {
    const env = ctx.createGain();
    env.connect(wet); env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(vol, t + .04); env.gain.exponentialRampToValueAtTime(.0001, t + 4);
    osc('sine', hz(note), t, t + 4, env); osc('sine', hz(note) * 2.003, t, t + 4, gain(.18, env));
  };
  // الافتتاحية: هواء يتصاعد، ثم ضربة عميقة تنفتح بعدها الجوقة
  const open = t => {
    const hit = t + 1.5, n = ctx.createBufferSource(), air = ctx.createGain(), sweep = filter('lowpass', 120, .8, air);
    n.buffer = noise; n.connect(sweep); air.connect(dry); air.connect(wet); n.start(t); n.stop(t + 4);
    sweep.frequency.setValueAtTime(120, t); sweep.frequency.exponentialRampToValueAtTime(700, hit); sweep.frequency.exponentialRampToValueAtTime(90, hit + 1.6);
    air.gain.setValueAtTime(0, t); air.gain.linearRampToValueAtTime(.09, hit); air.gain.exponentialRampToValueAtTime(.0005, hit + 2);
    const boom = both(0), o = osc('sine', 92, hit, hit + 5, boom), h = osc('triangle', 184, hit, hit + 3, gain(.12, boom));
    for (const [x, f] of [[o, 92], [h, 184]]) { x.frequency.setValueAtTime(f, hit); x.frequency.exponentialRampToValueAtTime(f * .42, hit + .7); }
    boom.gain.setValueAtTime(0, hit); boom.gain.linearRampToValueAtTime(.42, hit + .09); boom.gain.exponentialRampToValueAtTime(.0005, hit + 4.5);
    [38, 50, 57].forEach(x => sing(x, hit - .2, 9, .15, 2.2));
  };

  const t = ctx.currentTime + .08;
  open(t);
  sign(ctx, ctx.destination, t + .1);
  [50, 57, 62, 64].forEach((n, i) => sing(n, t + 3.2 + i * .35, 11, i ? .085 : .12, 2.5));
  bell(74, t + 5, .014);
  bell(69, t + 7.5, .012);
  out.gain.setValueAtTime(out.gain.value, t + HOLD);
  out.gain.setTargetAtTime(0, t + HOLD, 1.6);
};

const setupSound = button => {
  const AC = window.AudioContext || window.webkitAudioContext, KEY = 'atwar-sound';
  if (!AC) { button.remove(); return { on: () => false }; }
  let ctx, film, timer, off = false, heard = false;
  try { off = localStorage.getItem(KEY) === 'off'; } catch {}
  const show = () => { button.classList.toggle('on', !off); button.setAttribute('aria-pressed', !off); };
  const EVENTS = ['pointerup', 'touchend', 'click', 'keydown'];
  const stop = () => { clearTimeout(timer); film?.disconnect(); film = null; ctx?.suspend().catch(() => {}); };
  // ينام الصوت إذا لم يبق شيء يُسمع
  const rest = ms => { if (!film) { clearTimeout(timer); timer = setTimeout(stop, ms); } };
  // المقطوعة تُحسب مرة واحدة أثناء المقدمة، فلا تثقل الصفحة وهي تُسمع
  let cooked;
  const cook = () => cooked ??= (() => {
    const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext, o = new Off(2, 44100 * LENGTH, 44100), out = o.createGain();
    out.gain.value = LEVEL.film;
    out.connect(o.destination);
    score(o, out);
    return o.startRendering();
  })();
  let started;
  const start = new Promise(done => { started = done; });
  const begin = () => {
    if (heard || off || ctx.state !== 'running') return;
    heard = true;
    EVENTS.forEach(e => removeEventListener(e, first, true));
    film = ctx.createBufferSource();
    const mine = film;
    clearTimeout(timer);
    cook().then(buffer => {
      if (film !== mine) return;
      film.buffer = buffer;
      film.connect(ctx.destination);
      film.start();
      started();
      timer = setTimeout(stop, LENGTH * 1000);
    }, stop);
  };
  const play = () => {
    if (!ctx) { ctx = new AC(); ctx.onstatechange = begin; }
    ctx.resume().catch(() => {});
    begin();
  };
  const tap = () => {
    if (off || !heard) return;
    ctx.resume().then(() => {
      const t = ctx.currentTime + .005, dur = .06 + Math.random() * .045;
      scratch(ctx, ctx.destination, t, dur, LEVEL.tap * (.8 + Math.random() * .4), 2600 + Math.random() * 1400, Math.random() * .4 - .2);
      rest(1500);
    }, () => {});
  };
  // المتصفح يمنع الصوت قبل أول لمسة، فتبدأ الافتتاحية معها. وللمقدمة: on() هل سيُسمع صوت، وstart وعد يتحقق لحظة بدايته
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
  if (!off && document.getElementById('intro')) cook().catch(() => {});
  return { on: () => !off, start };
};
