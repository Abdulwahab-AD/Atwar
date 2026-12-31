'use strict';
/* مجسم صغير أبيض وأسود تحت الشعار، يدور ببطء:
   خط ← مربع مسطح ← مكعب ← مبنى ← دراسة شمس ← هيكل إنشائي ← شجر ← ويعيد. */
function startModel(canvas, visible, still) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) { canvas.remove(); return; }

  // فيلا الفناء مبسّطة بالمتر: [x, y, z, عرض, عمق, ارتفاع]
  const PLATE = [-2.5, -2.5, 0, 20.9, 25.4, .4];
  const MASS = [
    [0, 5.6, .4, 4.1, 14.8, 4.1], [4.1, 2.5, .4, 6.5, 10.1, 4.1], [10.6, 0, .4, 5.3, 20.4, 4.1],
    [0, 1.2, 4.5, 4.1, 19.2, 4.8], [4.1, 2.5, 4.5, 6.5, 10.1, 4.8], [10.6, 0, 4.5, 5.3, 20.4, 4.8], [0, 5.9, 9.3, 4.1, 9, 2.5],
    ...[0, 1, 2, 3, 4].map(i => [4.6 + i * 1.3, 20, 4.5, .4, .4, 4.8]),
  ];
  const GLASS = [
    [11.4, -.1, 5.4, 1.2, .12, 3], [13.9, -.1, 5.4, 1.2, .12, 3], [11.4, -.1, .9, 3.7, .12, 2.8], [1.2, 1.1, 5.4, 1.6, .12, 3], [5.8, 2.4, .4, 2.2, .12, 3.4],
    [4.6, 12.58, .5, 5.5, .12, 3.4], [4.6, 12.58, 5.2, 5.5, .12, 3.2], [15.88, 7, .9, .12, 6, 2.8], [15.88, 14, 5.6, .12, 3.5, 2.4], [-.1, 9, 5.6, .12, 5, 2.4], [12, 20.38, 1, 2.6, .12, 2.8],
  ];
  const GX = [0, 3.9, 10.6, 15.3], GY = [1.2, 7, 12.4, 19.8], W = .6; // محاور الأعمدة والجسور
  const FRAME = [
    ...GX.flatMap(x => GY.map(y => [x, y, .4, W, W, 8.9])),
    ...[4, 8.8].flatMap(z => [...GY.map(y => [0, y, z, 15.9, W, W]), ...GX.map(x => [x, 1.2, z, W, 19.2, W])]),
  ];
  // [x, y, نصف القطر، ارتفاع الجذع]
  const TREES = [[-6, 1, 2.1, 2.6], [-5.4, 8.5, 1.6, 2], [-6.6, 16.5, 2.4, 3], [1.5, -6, 1.7, 2.2], [8, -5.4, 1.3, 1.8], [21.5, 3, 1.8, 2.4], [22.6, 11.5, 2.3, 3], [20.8, 19, 1.5, 2], [5, 26.4, 2, 2.6], [13, 26, 1.5, 2], [7.4, 16.4, 1.5, 3.4]];
  const K = 1.6 / 26, X0 = 7.95, Y0 = 10.2;
  const box = ([x, y, z, w, d, h]) => [(x + w / 2 - X0) * K, (z + h / 2) * K, (y + d / 2 - Y0) * K, w / 2 * K, h / 2 * K, d / 2 * K];
  const SOLID = [PLATE, ...MASS], HOUSE = SOLID.map(box), glass = GLASS.map(box), frame = FRAME.map(box), top0 = .4 * K;
  const NB = SOLID.length + frame.length, NT = TREES.length;

  const same = (w, h, d) => SOLID.map(() => [0, h / 2, 0, w / 2, h / 2, d / 2]);
  const LINE = same(1.5, .035, .035), FLAT = same(1.1, .035, 1.1), CUBE = same(.95, .95, .95);
  // [الشكل، مدة التحول، مدة الثبات] بالثواني. ثبات المبنى يحوي الدراسات الثلاث
  const SUN = [.8, 4.8], BONES = [4.8, 7.4], GREEN = [7.4, 10.6];
  const STEPS = [[LINE, 1.2, .7], [FLAT, 1.2, .5], [CUBE, 1.3, .6], [HOUSE, 1.5, 10.8], [FLAT, 1.3, .2]];
  const LOOP = STEPS.reduce((s, p) => s + p[1] + p[2], 0), TURN = 32;

  const VS = `attribute vec3 p,n;uniform mat4 V;uniform vec3 c,h;varying vec3 P,M;
    void main(){P=c+p*h;M=n;gl_Position=V*vec4(P,1.);}`;
  // mode: 0 مجسم، 1 ظل على الأرض، 2 لون صافٍ
  const FS = `precision highp float;varying vec3 P,M;uniform vec3 C[${NB}],H[${NB}],L;uniform vec4 T[${NT}];uniform float k,mode;
    float sun(vec3 o){vec3 m=1./L;
      for(int i=0;i<${NB};i++){vec3 a=m*(o-C[i]),b=abs(m)*H[i],s=-a-b,e=-a+b;float f=min(min(e.x,e.y),e.z);
        if(max(max(s.x,s.y),s.z)<f&&f>0.)return 0.;}
      for(int i=0;i<${NT};i++){vec3 q=T[i].xyz-o;float t=dot(q,L);if(t>T[i].w*.3&&dot(q,q)-t*t<T[i].w*T[i].w)return 0.;}
      return 1.;}
    void main(){
      if(mode>1.5){gl_FragColor=vec4(vec3(k),1.);return;}
      vec3 m=normalize(M);float s=sun(P+m*.006);
      if(mode>.5){float f=(1.-s)*.5*smoothstep(1.9,1.,length(P.xz));gl_FragColor=vec4(0.,0.,0.,f);return;}
      gl_FragColor=vec4(vec3(k*(.5+.1*m.y+max(dot(m,L),0.)*s*.52)),1.);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const g = gl.createProgram();
  gl.attachShader(g, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(g, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(g);
  if (!gl.getProgramParameter(g, gl.LINK_STATUS)) { canvas.remove(); return; }
  gl.useProgram(g);

  // مكعب ثم كرة في مخزن واحد
  const data = [];
  for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
    const v = (u, w) => { const r = [0, 0, 0], m = [0, 0, 0]; r[a] = s; r[(a + 1) % 3] = u * s; r[(a + 2) % 3] = w; m[a] = s; data.push(...r, ...m); };
    v(-1, -1); v(1, -1); v(1, 1); v(-1, -1); v(1, 1); v(-1, 1);
  }
  const ball = (i, j) => { const a = i / 10 * Math.PI, b = j / 18 * 2 * Math.PI, r = [Math.sin(a) * Math.sin(b), Math.cos(a), Math.sin(a) * Math.cos(b)]; data.push(...r, ...r); };
  for (let i = 0; i < 10; i++) for (let j = 0; j < 18; j++) { ball(i, j); ball(i + 1, j); ball(i + 1, j + 1); ball(i, j); ball(i + 1, j + 1); ball(i, j + 1); }
  const BALL = data.length / 6 - 36;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  ['p', 'n'].forEach((q, i) => { const l = gl.getAttribLocation(g, q); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, i * 12); });
  const U = Object.fromEntries(['V', 'c', 'h', 'C', 'H', 'T', 'L', 'k', 'mode'].map(u => [u, gl.getUniformLocation(g, u)]));
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const C = new Float32Array(NB * 3), H = new Float32Array(NB * 3), T = new Float32Array(NT * 4);
  const clamp = u => Math.max(0, Math.min(1, u));
  const ease = u => u * u * u * (u * (u * 6 - 15) + 10);
  // دخول وخروج مفاجئ: ثلث ثانية
  const pop = (t, [a, b]) => ease(clamp((t - a) / .32)) * (1 - ease(clamp((t - b) / .32)));
  const shape = (c, h, k, mode, sphere) => {
    gl.uniform3f(U.c, ...c); gl.uniform3f(U.h, ...h); gl.uniform1f(U.k, k); gl.uniform1f(U.mode, mode);
    gl.drawArrays(gl.TRIANGLES, sphere ? 36 : 0, sphere ? BALL : 36);
  };
  // يضغط الكتلة عموديًا نحو القاعدة
  const squash = (b, m) => [b[0], top0 + (b[1] - top0) * m, b[2], b[3], b[4] * m, b[5]];

  function draw(time) {
    const dpr = Math.min(devicePixelRatio || 1, 3), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }

    let t = time % LOOP, i = 0;
    while (i < STEPS.length - 1 && t > STEPS[i][1] + STEPS[i][2]) { t -= STEPS[i][1] + STEPS[i][2]; i++; }
    const to = STEPS[i], from = STEPS[(i + STEPS.length - 1) % STEPS.length], e = ease(clamp(t / to[1]));
    const built = to[0] === HOUSE ? e : from[0] === HOUSE ? 1 - e : 0;
    const now = to[0] === HOUSE ? t - to[1] : -1, day = pop(now, SUN), bones = pop(now, BONES);

    const solid = SOLID.map((_, b) => {
      const s = from[0][b].map((v, q) => v + (to[0][b][q] - v) * e);
      return b ? squash(s, 1 - bones) : s;
    });
    const steel = frame.map(b => squash(b, bones));
    [...solid, ...steel].forEach((b, n) => { C.set(b.slice(0, 3), n * 3); H.set(b.slice(3), n * 3); });
    const trees = TREES.map(([x, y, r, z], n) => {
      const s = pop(now - n * .05, [GREEN[0], GREEN[1] - n * .05]), q = [(x - X0) * K, (z + r * .8) * K * s, (y - Y0) * K, r * K * s];
      T.set(s > .01 ? q : [0, -9, 0, 0], n * 4);
      return q;
    });

    // الدوران، وكاميرا منظور من فوق قليلًا
    const r = .6 + time / TURN * 2 * Math.PI, cr = Math.cos(r), sr = Math.sin(r), up = .47, cu = Math.cos(up), su = Math.sin(up);
    const f = 1 / Math.tan(.3), D = 4.7, ty = .42, near = 1, far = 12, A = (far + near) / (near - far), Z = 2 * far * near / (near - far);
    const X = [cr, 0, sr], Y = [sr * su, cu, -cr * su], Q = [-sr * cu, su, cr * cu], V = [];
    for (let q = 0; q < 3; q++) V.push(X[q] * f * h / w, Y[q] * f, Q[q] * A, -Q[q]);
    const zo = -su * ty - D;
    V.push(0, -cu * ty * f, zo * A + Z, -zo);
    // اتجاه ثابت أمام الناظر، بغض النظر عن دوران المجسم
    const world = ([x, y, z]) => [cr * x - sr * z, y, sr * x + cr * z];
    const sky = a => { const v = [-Math.cos(a), Math.sin(a) * .88, Math.sin(a) * .3 + .22], n = Math.hypot(...v); return v.map(q => q / n); };
    const REST = .93, a = REST + (.2 + clamp((now - SUN[0] - .3) / (SUN[1] - SUN[0] - .4)) * 2.74 - REST) * day, light = sky(a);

    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(U.V, false, V); gl.uniform3fv(U.C, C); gl.uniform3fv(U.H, H); gl.uniform4fv(U.T, T); gl.uniform3f(U.L, ...world(light));

    gl.depthMask(false); gl.uniform3f(U.c, 0, -.004, 0); gl.uniform3f(U.h, 2, .001, 2); gl.uniform1f(U.mode, 1); gl.drawArrays(gl.TRIANGLES, 12, 6);
    gl.depthMask(true);
    solid.forEach((b, n) => { if (b[4] > .001 && (!n || bones < .99)) shape(b.slice(0, 3), b.slice(3), 1, 0); });
    if (bones > .01) steel.forEach(b => shape(b.slice(0, 3), b.slice(3), .1, 0));
    const open = clamp(built * 4 - 3) * (1 - bones);
    if (open > .01) glass.forEach(b => { const s = squash(b, open); shape(s.slice(0, 3), s.slice(3), .12, 0); });
    trees.forEach(([x, y, z, s]) => {
      if (s < .002) return;
      shape([x, y / 2, z], [.012, y / 2, .012], .1, 0);
      shape([x, y, z], [s, s, s], 1, 0, true);
    });
    // مسار الشمس: نقاط سوداء وقرص أبيض
    if (day > .01) {
      const R = 1.22, at = v => world(v).map(q => q * R);
      for (let n = 0; n <= 20; n++) shape(at(sky(.2 + n / 20 * 2.74)), Array(3).fill(.013 * day), .05, 2, true);
      shape(at(light), Array(3).fill(.075 * day), 1, 2, true);
    }
  }
  canvas.addEventListener('webglcontextlost', () => { canvas.hidden = true; });

  // من يفضّل تقليل الحركة يرى المبنى ثابتًا
  if (still) { const show = () => draw(7.4); show(); addEventListener('resize', show); return; }
  let clock = STEPS[0][1], last = 0;
  const tick = now => {
    if (visible()) { clock += Math.min(.05, (now - last) / 1000); draw(clock); }
    last = now;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
