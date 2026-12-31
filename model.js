'use strict';
/* مجسم فيلا الفناء. المحرّك (villa) يرسم حالة واحدة، ويستعمله مكانان:
   startModel: المجسم الصغير تحت الشعار، يمر بأطوار المشروع وحده
   startServices: المجسم الكبير في الخدمات، يتحول حسب الخدمة المختارة */
// الكتل بالمتر: [x, y, z, عرض, عمق, ارتفاع, لون المادة في الإظهار]
const STONE = [1, .93, .82], WOOD = [.62, .36, .18], NIGHT = [.16, .24, .32], SAND = [.86, .78, .64], LEAF = [.36, .58, .28];
// [x, y, z, عرض, عمق, ارتفاع, لون المادة]
const SOLID = [
  [-2.6, -3.3, 0, 21.3, 26.3, .4, SAND],
  [0, 5.6, .4, 4.1, 14.8, 4.1, STONE], [4.1, 2.5, .4, 6.5, 10.1, 4.1, STONE], [10.6, 0, .4, 5.3, 20.4, 4.1, STONE],
  [0, 1.2, 4.5, 4.1, 19.2, 4.8, STONE], [4.1, 2.5, 4.5, 6.5, 10.1, 4.8, STONE], [10.6, 0, 4.5, 5.3, 20.4, 4.8, STONE], [0, 5.9, 9.3, 4.1, 9, 2.5, STONE],
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => [4.5 + i * .8, 20, 4.5, .3, .4, 4.8, WOOD]),
];
const GLASS = [
  [11.4, -.1, 5.4, 1.2, .12, 3], [13.9, -.1, 5.4, 1.2, .12, 3], [11.4, -.1, .9, 3.7, .12, 2.8], [1.2, 1.1, 5.4, 1.6, .12, 3], [5.8, 2.4, .4, 2.2, .12, 3.4, WOOD],
  [4.6, 12.58, .5, 5.5, .12, 3.4], [4.6, 12.58, 5.2, 5.5, .12, 3.2], [15.88, 7, .9, .12, 6, 2.8], [15.88, 14, 5.6, .12, 3.5, 2.4], [-.1, 9, 5.6, .12, 5, 2.4], [12, 20.38, 1, 2.6, .12, 2.8],
];
// هيكل إنشائي: أعمدة وجسور
const FRAME = (() => {
  const GX = [0, 3.9, 10.6, 15.3], GY = [1.2, 7, 12.4, 19.8], W = .6;
  return [...GX.flatMap(x => GY.map(y => [x, y, .4, W, W, 8.9])),
    ...[4, 8.8].flatMap(z => [...GY.map(y => [0, y, z, 15.9, W, W]), ...GX.map(x => [x, 1.2, z, W, 19.2, W])])];
})();
// جدران الدور الأرضي من اللوحات (DRAW.ground في plans.js) بارتفاع منخفض: [x, y, عرض, عمق]، الأكبر أولًا
const WALLS = [[-2.22,-3,0.25,25.69],[18.06,-3,0.22,25.69],[15.65,0.25,0.24,6.94],[-2.22,22.44,6.5,0.25],[-2.22,-2.97,10.13,0.16],[-2.22,1.19,6.38,0.22],[-0.06,5.91,0.25,4.84],[10.41,19.56,5.47,0.22],[-2.22,20.19,4.28,0.25],[10.5,7.19,5.41,0.19],[15.66,15.38,0.22,4.16],[3.88,7.19,4.41,0.19],[-2.22,5.63,4.88,0.16],[-2.22,14.31,4.41,0.16],[10.41,0.25,0.25,2.47],[3.88,7.38,0.19,3.22],[15.53,-3,2.75,0.22],[14.06,-2.97,3.7,0.16],[12.28,15.19,3.59,0.16],[3.88,5.41,2.84,0.19],[13.5,22.13,3.19,0.16],[13.97,0,1.91,0.25],[10.44,-2.97,2.97,0.16],[15.66,10.66,0.22,1.97],[-0.06,12.53,0.25,1.69],[3.78,12.63,0.25,1.66],[13.66,10.66,1.34,0.25],[2,12.53,0.19,1.78],[8.13,6.63,2.52,0.13],[15.65,13.81,0.23,1.38],[-2.22,5.78,2.41,0.13],[3.78,12.34,1.16,0.25],[9.5,12.34,1.75,0.16],[3.88,5.78,0.19,1.41],[3.78,14.5,0.25,0.97],[12.28,12.34,1.53,0.16],[3.09,20.19,0.94,0.25],[13.66,10.94,0.16,1.38],[8.03,2.72,0.25,0.81],[10.5,5.41,0.16,1.22],[3.78,19.41,0.25,0.75],[12.75,22.5,0.91,0.19],[10.5,2.72,0.16,1.09],[10.44,-2.81,0.16,1.09],[14.84,12.63,1.03,0.16],[7.72,3.53,0.56,0.28],[10.41,12.59,0.26,0.59],[7.77,-2.81,0.14,1.09],[10.41,14.63,0.27,0.56],[10.41,0,0.56,0.25],[3.78,21.84,0.25,0.56],[8.16,5.59,0.13,1.03],[10.25,22.41,0.47,0.28],[10.41,15.19,0.84,0.16],[3.19,14.31,0.84,0.16],[3.88,3.53,0.47,0.28],[13.64,14.5,0.19,0.69],[13.25,-2.56,0.97,0.13],[13.65,12.81,0.17,0.66],[10.41,15.34,0.27,0.41],[7.72,5.41,0.56,0.19],[10.5,6.81,0.28,0.38],[1.53,12.34,0.66,0.16],[3.78,20.44,0.25,0.41],[13.66,10.28,0.27,0.38],[8.03,2.44,0.34,0.28],[-0.06,12.34,0.56,0.16],[10.41,19.25,0.26,0.31],[8.13,6.75,0.18,0.44],[3.69,5.63,0.38,0.16]].map(([x, y, a, b]) => [x, y, .4, a, b, .7]);
// [x, y, نصف القطر، ارتفاع الجذع]
const TREES = [[-6.2, 1, 2.1, 2.6], [-5.4, 8.5, 1.6, 2], [-6.6, 16.5, 2.4, 3], [1.5, -6, 1.7, 2.2], [8, -5.4, 1.3, 1.8], [21.5, 3, 1.8, 2.4], [22.6, 11.5, 2.3, 3], [20.8, 19, 1.5, 2], [5, 26.4, 2, 2.6], [13, 26, 1.5, 2], [7.4, 16.4, 1.5, 3.4]];
const K = 1.6 / 26, TOP = .4 * K;
const box = ([x, y, z, a, b, h]) => [(x + a / 2 - 7.95) * K, (z + h / 2) * K, (y + b / 2 - 10.2) * K, a / 2 * K, h / 2 * K, b / 2 * K];
const HOUSE = SOLID.map(box);
const mix = (a, b, e) => a + (b - a) * e, clamp = u => Math.max(0, Math.min(1, u));
const squash = (b, m) => [b[0], TOP + (b[1] - TOP) * m, b[2], b[3], b[4] * m, b[5]]; // ضغط عمودي نحو القاعدة

/* inner: كتل سوداء تظهر حين تُقص الفيلا (هيكل أو جدران). يعيد دالة رسم، أو null بلا WebGL */
function villa(canvas, inner) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) { canvas.remove(); return null; }
  const glass = GLASS.map(box), core = inner.map(box), casters = Math.min(32, core.length); // الصغيرة بلا ظل، تخفيفًا
  const NB = HOUSE.length + casters, NT = TREES.length;

  const VS = `attribute vec3 p,n;uniform mat4 V;uniform vec3 c,h;varying vec3 P,M;void main(){P=c+p*h;M=n;gl_Position=V*vec4(P,1.);}`;
  const FS = `precision highp float;varying vec3 P,M;uniform vec3 C[${NB}],H[${NB}],L,k;uniform vec4 T[${NT}];uniform float mode;
    float sun(vec3 o){vec3 m=1./L;
      for(int i=0;i<${NB};i++){vec3 a=m*(o-C[i]),b=abs(m)*H[i],s=-a-b,e=-a+b;float f=min(min(e.x,e.y),e.z);if(max(max(s.x,s.y),s.z)<f&&f>0.)return 0.;}
      for(int i=0;i<${NT};i++){vec3 q=T[i].xyz-o;float t=dot(q,L);if(t>T[i].w*.3&&dot(q,q)-t*t<T[i].w*T[i].w)return 0.;}return 1.;}
    void main(){vec3 m=normalize(M);float s=sun(P+m*.006);
      if(mode>1.5){gl_FragColor=vec4(k,1.);return;}
      if(mode>.5){gl_FragColor=vec4(0.,0.,0.,(1.-s)*.38*smoothstep(1.95,1.1,length(P.xz)));return;}
      gl_FragColor=vec4(k*(.52+.1*m.y+max(dot(m,L),0.)*s*.5),1.);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const g = gl.createProgram();
  gl.attachShader(g, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(g, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(g); gl.useProgram(g);
  const data = [];
  for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
    const v = (u, t) => { const r = [0, 0, 0], m = [0, 0, 0]; r[a] = s; r[(a + 1) % 3] = u * s; r[(a + 2) % 3] = t; m[a] = s; data.push(...r, ...m); };
    v(-1, -1); v(1, -1); v(1, 1); v(-1, -1); v(1, 1); v(-1, 1);
  }
  const ball = (i, j) => { const a = i / 12 * Math.PI, b = j / 24 * 2 * Math.PI, r = [Math.sin(a) * Math.sin(b), Math.cos(a), Math.sin(a) * Math.cos(b)]; data.push(...r, ...r); };
  for (let i = 0; i < 12; i++) for (let j = 0; j < 24; j++) { ball(i, j); ball(i + 1, j); ball(i + 1, j + 1); ball(i, j); ball(i + 1, j + 1); ball(i, j + 1); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  ['p', 'n'].forEach((q, i) => { const l = gl.getAttribLocation(g, q); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, i * 12); });
  const U = Object.fromEntries(['V', 'c', 'h', 'C', 'H', 'T', 'L', 'k', 'mode'].map(u => [u, gl.getUniformLocation(g, u)]));
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);


  const C = new Float32Array(NB * 3), H = new Float32Array(NB * 3), T = new Float32Array(NT * 4);
  const WHITE = [1, 1, 1], INK = [.11, .1, .1];
  const shape = (b, k, { ball = false, flat = false } = {}) => {
    gl.uniform3f(U.c, b[0], b[1], b[2]); gl.uniform3f(U.h, b[3], b[4], b[5]); gl.uniform3f(U.k, ...k); gl.uniform1f(U.mode, flat ? 2 : 0);
    gl.drawArrays(gl.TRIANGLES, ball ? 36 : 0, ball ? data.length / 6 - 36 : 36);
  };
  const sky = a => { const v = [-Math.cos(a), Math.sin(a) * .88, Math.sin(a) * .3 + .22], n = Math.hypot(...v); return v.map(q => q / n); };
  canvas.addEventListener('webglcontextlost', () => { canvas.hidden = true; });

  /* solid: كتل الفيلا، cut: القص، open: النوافذ، tree(n): ظهور الشجرة، mat: المواد، sun: زاوية الشمس، day: ظهور مسارها،
     rot/up: الكاميرا، flat: تقليل المنظور، half: نصف الارتفاع الظاهر، ty: مركز النظر */
  return ({ solid, cut, open, tree, mat, sun, day = 0, rot, up, flat = 0, half, ty }) => {
    const dpr = Math.min(devicePixelRatio || 1, canvas.clientWidth > 250 ? 2 : 3), W = Math.round(canvas.clientWidth * dpr), Hh = Math.round(canvas.clientHeight * dpr);
    if (!W || !Hh) return;
    if (canvas.width !== W || canvas.height !== Hh) { canvas.width = W; canvas.height = Hh; }
    const tint = (a, b) => a.map((v, q) => mix(v, b[q], mat));
    const mass = solid.map((b, n) => n ? squash(b, 1 - cut) : b), dark = core.map(b => squash(b, cut));
    [...mass, ...dark.slice(0, casters)].forEach((b, n) => { C.set(b.slice(0, 3), n * 3); H.set(b.slice(3), n * 3); });
    const trees = TREES.map(([x, y, r, z], n) => {
      const s = tree(n), b = box([x, y, 0, 0, 0, 0]), q = [b[0], (z + r * .8) * K * s, b[2], r * K * s];
      T.set(s > .01 ? q : [0, -9, 0, 0], n * 4);
      return q;
    });
    const cr = Math.cos(rot), sr = Math.sin(rot), cu = Math.cos(up), su = Math.sin(up);
    const D = mix(4.8, 16, flat), f = D / half * Math.min(1, W / Hh / 1.25), near = D - 3, far = D + 3, A = (far + near) / (near - far), Z = 2 * far * near / (near - far);
    const X = [cr, 0, sr], Y = [sr * su, cu, -cr * su], Q = [-sr * cu, su, cr * cu], V = [];
    for (let q = 0; q < 3; q++) V.push(X[q] * f * Hh / W, Y[q] * f, Q[q] * A, -Q[q]);
    const zo = -su * ty - D;
    V.push(0, -cu * ty * f, zo * A + Z, -zo);
    // الشمس ثابتة أمام الناظر، والمجسم يدور تحتها
    const world = ([x, y, z]) => [cr * x - sr * z, y, sr * x + cr * z];

    gl.viewport(0, 0, W, Hh); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(U.V, false, V); gl.uniform3fv(U.C, C); gl.uniform3fv(U.H, H); gl.uniform4fv(U.T, T); gl.uniform3f(U.L, ...world(sky(sun)));
    gl.depthMask(false); gl.uniform3f(U.c, 0, -.004, 0); gl.uniform3f(U.h, 2, .001, 2); gl.uniform1f(U.mode, 1); gl.drawArrays(gl.TRIANGLES, 12, 6); gl.depthMask(true);
    mass.forEach((b, n) => { if (b[4] > .001 && (!n || cut < .99)) shape(b, tint(WHITE, SOLID[n][6])); });
    if (cut > .01) dark.forEach(b => shape(b, INK));
    if (open * (1 - cut) > .01) glass.forEach((b, n) => shape(squash(b, open * (1 - cut)), tint(INK, GLASS[n][6] || NIGHT)));
    trees.forEach(([x, y, z, r]) => {
      if (r < .002) return;
      shape([x, y / 2, z, .013, y / 2, .013], tint(INK, WOOD));
      shape([x, y, z, r, r, r], tint(WHITE, LEAF), { ball: true });
    });
    // مسار الشمس: نقاط وقرص
    if (day > .01) {
      const dot = (a, r, k) => shape([...world(sky(a)).map(q => q * 1.22), r, r, r], k, { ball: true, flat: true });
      for (let n = 0; n <= 20; n++) dot(.2 + n / 20 * 2.74, .013 * day, [.05, .05, .05]);
      dot(sun, .075 * day, WHITE);
    }
  };
}
const NOON = .93; // زاوية الشمس المعتادة

// حلقة الرسم: تتوقف حين لا يُرى المجسم
function animate(visible, step) {
  let last = 0;
  const tick = now => {
    if (visible()) step(Math.min(.05, (now - last) / 1000));
    last = now;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* خط ← مربع ← مكعب ← مبنى ← دراسة شمس ← هيكل ← شجر ← إظهار بالمواد ← ويعيد */
function startModel(canvas, visible, still) {
  const render = villa(canvas, FRAME);
  if (!render) return;
  const same = (w, h, d) => SOLID.map(() => [0, h / 2, 0, w / 2, h / 2, d / 2]);
  const LINE = same(1.5, .035, .035), FLAT = same(1.1, .035, 1.1), CUBE = same(.95, .95, .95);
  // [الشكل، مدة التحول، مدة الثبات] بالثواني، ثم مواعيد الدراسات أثناء ثبات المبنى
  const STEPS = [[LINE, 1.2, .7], [FLAT, 1.2, .5], [CUBE, 1.3, .6], [HOUSE, 1.5, 14.2], [FLAT, 1.3, .2]];
  const SUN = [.8, 4.8], BONES = [4.8, 7.4], GREEN = [7.4, 13.8], RENDER = [10, 13.8];
  const LOOP = STEPS.reduce((s, p) => s + p[1] + p[2], 0), TURN = 32;
  const ease = u => u * u * u * (u * (u * 6 - 15) + 10);
  const pop = (t, [a, b]) => ease(clamp((t - a) / .32)) * (1 - ease(clamp((t - b) / .32))); // دخول وخروج مفاجئ

  const draw = time => {
    let t = time % LOOP, i = 0;
    while (i < STEPS.length - 1 && t > STEPS[i][1] + STEPS[i][2]) { t -= STEPS[i][1] + STEPS[i][2]; i++; }
    const to = STEPS[i], from = STEPS[(i + STEPS.length - 1) % STEPS.length], e = ease(clamp(t / to[1]));
    const built = to[0] === HOUSE ? e : from[0] === HOUSE ? 1 - e : 0, now = to[0] === HOUSE ? t - to[1] : -1, day = pop(now, SUN);
    render({
      solid: SOLID.map((_, b) => from[0][b].map((v, q) => mix(v, to[0][b][q], e))),
      cut: pop(now, BONES), open: clamp(built * 4 - 3), mat: pop(now, RENDER), day,
      tree: n => pop(now - n * .05, [GREEN[0], GREEN[1] - n * .05]),
      sun: mix(NOON, .2 + clamp((now - SUN[0] - .3) / (SUN[1] - SUN[0] - .4)) * 2.74, day),
      rot: .6 + time / TURN * 2 * Math.PI, up: .47, half: 1.454, ty: .42,
    });
  };
  // من يفضّل تقليل الحركة يرى المبنى ثابتًا
  if (still) { const show = () => draw(7.4); show(); addEventListener('resize', show); return; }
  let clock = STEPS[0][1];
  animate(visible, dt => { clock += dt; draw(clock); });
}

/* يعيد دالة تختار الخدمة */
function startServices(canvas, visible, still) {
  const render = villa(canvas, WALLS);
  if (!render) return () => {};
  const REST = { cube: 0, cut: 0, trees: 0, mat: 0, flat: 0, half: 1.16, ty: .34 }, CUBE = [0, .5, 0, .5, .5, .5];
  // turn: زاوية يقف عندها المجسم، وبدونها يدور
  const POSES = {
    design: { up: .47 }, plans: { up: 1.5, cut: 1, turn: 0, flat: 1, half: 1, ty: 0 }, elev: { up: .03, turn: Math.PI, flat: 1, half: .9 },
    land: { up: .5, trees: 1 }, viz: { up: .36, trees: 1, mat: 1 },
  };
  let to = { ...REST, ...POSES.design }, now = { ...to }, rot = .6;
  const draw = () => render({
    solid: HOUSE.map(b => b.map((v, q) => mix(v, CUBE[q], now.cube))), cut: now.cut * (1 - now.cube), open: clamp(1 - now.cube * 8), mat: now.mat,
    tree: n => clamp(now.trees * 1.6 - n * .055), sun: NOON, rot, up: now.up, flat: now.flat, half: now.half, ty: now.ty,
  });
  if (still) addEventListener('resize', draw);
  else animate(visible, dt => {
    const e = 1 - Math.exp(-dt * 4.2);
    for (const q in REST) now[q] = mix(now[q], to[q], e);
    now.up = mix(now.up, to.up, e);
    if (to.turn === undefined) rot += dt * .22;
    else rot += (((to.turn - rot) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * e;
    draw();
  });
  return service => {
    to = { ...REST, ...POSES[service] };
    if (still) { now = { ...to }; rot = to.turn ?? .6; draw(); }
    else if (service === 'design') now.cube = 1; // المكعب يصير مبنى
  };
}
