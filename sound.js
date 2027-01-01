'use strict';
/* صوت الموقع، مولّد كله هنا بلا ملفات: افتتاحية سينمائية قصيرة، ثم جوقة هادئة بصدى واسع لا تتكرر.
   score(ctx, out) يبني المقطوعة ويرجع دالة تجدول مدة منها. setupSound(button) يربطها بالصفحة. */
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
    for (const [f, q, v] of [[380, 4, 1], [820, 6, .5], [2500, 8, .05]]) { const b = filter('bandpass', f, q, gain(v, mouth)); pan.connect(b); }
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
    sweep.frequency.setValueAtTime(120, t); sweep.frequency.exponentialRampToValueAtTime(1500, hit); sweep.frequency.exponentialRampToValueAtTime(90, hit + 1.6);
    air.gain.setValueAtTime(0, t); air.gain.linearRampToValueAtTime(.16, hit); air.gain.exponentialRampToValueAtTime(.0005, hit + 2);
    const boom = both(0), o = osc('sine', 92, hit, hit + 5, boom), h = osc('triangle', 184, hit, hit + 3, gain(.22, boom));
    for (const [x, f] of [[o, 92], [h, 184]]) { x.frequency.setValueAtTime(f, hit); x.frequency.exponentialRampToValueAtTime(f * .42, hit + .7); }
    boom.gain.setValueAtTime(0, hit); boom.gain.linearRampToValueAtTime(.75, hit + .015); boom.gain.exponentialRampToValueAtTime(.0005, hit + 4.5);
    [38, 50, 57].forEach(x => sing(x, hit - .2, 9, .2, 1.4));
  };

  // تآلفات بطيئة على مقام ري
  const CHORDS = [[50, 57, 62, 64], [46, 53, 62, 65], [48, 55, 62, 64], [43, 55, 58, 62], [50, 57, 60, 65]];
  let at = ctx.currentTime + .08, k = 0;
  return until => {
    if (!k) { open(at); at += 3.4; }
    // إذا تأخر المتصفح (صفحة مخفية مثلًا) نكمل من الآن
    at = Math.max(at, ctx.currentTime + .05);
    while (at < until) {
      const c = CHORDS[k % CHORDS.length];
      c.forEach((n, i) => sing(n, at + i * .35, 14, i ? .085 : .12));
      const low = both(0), e = at + 13;
      low.gain.setValueAtTime(0, at); low.gain.linearRampToValueAtTime(.1, at + 4); low.gain.setValueAtTime(.1, e - 4); low.gain.linearRampToValueAtTime(0, e);
      osc('sine', hz(c[0] - 12), at, e, low); osc('triangle', hz(c[0]), at, e, gain(.25, low));
      if (k) for (let i = 0; i < 2; i++) bell(c[1 + Math.floor(Math.random() * 3)] + 12, at + 2 + i * 4.5 + Math.random() * 2, .03);
      at += 10; k++;
    }
  };
};

const setupSound = button => {
  const AC = window.AudioContext || window.webkitAudioContext, KEY = 'atwar-sound';
  if (!AC) { button.remove(); return { on: () => false }; }
  let ctx, master, write, off = false;
  try { off = localStorage.getItem(KEY) === 'off'; } catch {}
  const show = () => { const on = !off && ctx?.state === 'running'; button.classList.toggle('on', on); button.setAttribute('aria-pressed', on); };
  const gone = () => ['pointerup', 'touchend', 'click', 'keydown'].forEach(e => removeEventListener(e, first, true));
  const play = () => {
    if (off) return;
    if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.gain.value = .55; master.connect(ctx.destination); ctx.onstatechange = () => { if (ctx.state === 'running') begin(); show(); }; }
    ctx.resume().catch(() => {});
    if (ctx.state === 'running') begin();
  };
  const begin = () => { gone(); if (!write) { write = score(ctx, master); write(ctx.currentTime + 12); setInterval(() => { if (ctx.state === 'running') write(ctx.currentTime + 12); }, 2000); } };
  // المتصفح يمنع الصوت قبل أول لمسة، فتبدأ الافتتاحية معها. on() للمقدمة: هل سيُسمع صوت؟
  function first(e) { if (!e.target.closest?.('#snd')) play(); }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(e => addEventListener(e, first, true));
  button.onclick = () => {
    off = button.classList.contains('on');
    try { localStorage.setItem(KEY, off ? 'off' : 'on'); } catch {}
    if (!off) { play(); master.gain.setTargetAtTime(.55, ctx.currentTime, .3); } else { master.gain.setTargetAtTime(0, ctx.currentTime, .15); setTimeout(() => { if (off) ctx.suspend(); }, 700); }
    show();
  };
  document.addEventListener('visibilitychange', () => { if (ctx && write && !off) document.hidden ? ctx.suspend() : ctx.resume().catch(() => {}); });
  show();
  return { on: () => !off };
};
