'use strict';
/* مجسم ثلاثي الأبعاد تحت الشعار: خط ← مربع مسطح ← مكعب ← مبنى ← ويعيد، وهو يدور ببطء.
   كل كتلة تمر بالأشكال كلها؛ في الخط والمربع والمكعب تتطابق الكتل، وفي المبنى تنفصل. */
function startModel(canvas, visible, still) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) { canvas.remove(); return; }

  // كتل فيلا الفناء بالمتر: [x, y, z, عرض, عمق, ارتفاع, مادة] والمادة: 0 جص، 1 خشب، 2 زجاج
  const B = [
    [-2.5, -2.5, 0, 20, 26, .4, 0],
    [0, 5.6, .4, 4.1, 17, 4.1, 0], [4.1, 2.5, .4, 6.5, 10.1, 4.1, 0], [10.6, 0, .4, 5.3, 20.4, 4.1, 0],
    [0, 1.2, 4.5, 4.1, 19.2, 4.8, 0], [4.1, 2.5, 4.5, 6.5, 10.1, 4.8, 0], [10.6, 0, 4.5, 5.3, 20.4, 4.8, 0],
    [0, 5.9, 9.3, 4.1, 9, 2.5, 0],
    [11.5, -.08, 5.4, 1, .1, 3, 2], [13.9, -.08, 5.4, 1, .1, 3, 2], [11.5, -.08, .9, 3.4, .1, 2.8, 2],
    [1.2, 1.12, 5.4, 1.4, .1, 3, 2], [5.6, 2.42, .4, 2.2, .1, 3.4, 1],
    [4.5, 12.58, .5, 5.7, .1, 3.4, 2], [4.5, 12.58, 5.2, 5.7, .1, 3.2, 2],
    [15.88, 8, .9, .1, 5, 2.8, 2], [15.88, 3, 5.6, .1, 1.4, 2.6, 2], [15.88, 14, 5.6, .1, 3, 2.2, 2],
    [12, 20.38, 1, 2.4, .1, 2.6, 2],
    ...Array.from({ length: 9 }, (_, i) => [4.3 + i * .74, 20, 4.5, .28, .4, 4.8, 1]),
  ], N = B.length, K = 1.6 / 26;
  // كل شكل: مركز ونصف أبعاد (س، الارتفاع، العمق)
  const T = .012, same = (w, h, d) => B.map(() => [0, h / 2, 0, w / 2, h / 2, d / 2]);
  const LINE = same(1.7, T * 2, T * 2), FLAT = same(1.15, T * 2, 1.15), CUBE = same(1.05, 1.05, 1.05);
  const HOUSE = B.map(([x, y, z, w, d, h]) => [(x + w / 2 - 7.5) * K, (z + h / 2) * K, (y + d / 2 - 10.5) * K, w / 2 * K, h / 2 * K, d / 2 * K]);
  // [الشكل، مدة التحول إليه، مدة الثبات، نسبة ظهور المواد] بالثواني
  const STEPS = [[LINE, 1.6, .7, 0], [FLAT, 1.6, .8, 0], [CUBE, 1.8, 1, 0], [HOUSE, 2.2, 4.5, 1], [FLAT, 1.8, .3, 0]];
  const LOOP = STEPS.reduce((s, p) => s + p[1] + p[2], 0), TURN = 32;

  const VS = `attribute vec3 p,n;uniform mat4 V;uniform vec3 c,h;varying vec3 P,M;
    void main(){P=c+p*h;M=n;gl_Position=V*vec4(P,1.);}`;
  const FS = `precision highp float;varying vec3 P,M;uniform vec3 C[${N}],H[${N}],L,k;uniform float floor_;
    float sun(vec3 o){for(int i=0;i<${N};i++){vec3 m=1./L,a=m*(o-C[i]),b=abs(m)*H[i],s=-a-b,e=-a+b;
      if(max(max(s.x,s.y),s.z)<min(min(e.x,e.y),e.z)&&min(min(e.x,e.y),e.z)>0.)return 0.;}return 1.;}
    void main(){float s=sun(P+M*.004);
      if(floor_>.5){float f=(1.-s)*.42*smoothstep(1.9,.9,length(P.xz));gl_FragColor=vec4(vec3(.05,.03,.02)*f,f);return;}
      float d=max(dot(M,L),0.)*s,sky=.5+.5*M.y;
      gl_FragColor=vec4(k*(vec3(.40,.41,.44)+sky*.17+d*vec3(.60,.56,.49)),1.);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const g = gl.createProgram();
  gl.attachShader(g, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(g, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(g);
  if (!gl.getProgramParameter(g, gl.LINK_STATUS)) { canvas.remove(); return; }
  gl.useProgram(g);

  const data = [];
  for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
    const v = (u, w) => { const r = [0, 0, 0], m = [0, 0, 0]; r[a] = s; r[(a + 1) % 3] = u * s; r[(a + 2) % 3] = w; m[a] = s; data.push(...r, ...m); };
    v(-1, -1); v(1, -1); v(1, 1); v(-1, -1); v(1, 1); v(-1, 1);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  ['p', 'n'].forEach((q, i) => { const l = gl.getAttribLocation(g, q); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, i * 12); });
  const U = Object.fromEntries(['V', 'c', 'h', 'C', 'H', 'L', 'k', 'floor_'].map(u => [u, gl.getUniformLocation(g, u)]));
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const INK = [[.93, .905, .86], [.50, .30, .16], [.13, .12, .13]];
  const C = new Float32Array(N * 3), H = new Float32Array(N * 3);
  const ease = u => u * u * u * (u * (u * 6 - 15) + 10);

  function draw(time) {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    // الشكل الحالي
    let t = time % LOOP, i = 0;
    while (t > STEPS[i][1] + STEPS[i][2]) { t -= STEPS[i][1] + STEPS[i][2]; i++; }
    const to = STEPS[i], from = STEPS[(i + STEPS.length - 1) % STEPS.length], e = ease(Math.min(1, t / to[1])), mat = from[3] + (to[3] - from[3]) * e;
    for (let b = 0; b < N; b++) for (let q = 0; q < 3; q++) {
      C[b * 3 + q] = from[0][b][q] + (to[0][b][q] - from[0][b][q]) * e;
      H[b * 3 + q] = from[0][b][q + 3] + (to[0][b][q + 3] - from[0][b][q + 3]) * e;
    }
    // الدوران ثم كاميرا منظور من فوق قليلًا
    const r = .6 + time / TURN * 2 * Math.PI, cr = Math.cos(r), sr = Math.sin(r), up = .47, cu = Math.cos(up), su = Math.sin(up);
    const f = 1 / Math.tan(.235), asp = w / h, D = 4.7, ty = .36, near = 1, far = 12, A = (far + near) / (near - far), Z = 2 * far * near / (near - far);
    // عرض = دوران حول الرأسي، ثم إمالة، ثم إبعاد
    const X = [cr, 0, sr], Y = [sr * su, cu, -cr * su], W = [-sr * cu, su, cr * cu], fx = f / asp;
    const yo = -cu * ty, zo = -su * ty - D, V = [];
    for (let q = 0; q < 3; q++) V.push(X[q] * fx, Y[q] * f, W[q] * A, -W[q]);
    V.push(0, yo * f, zo * A + Z, -zo);
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(U.V, false, V); gl.uniform3fv(U.C, C); gl.uniform3fv(U.H, H);
    // الشمس ثابتة والمجسم يدور تحتها
    const s = [-.52, .70, .49];
    gl.uniform3f(U.L, cr * s[0] - sr * s[2], s[1], sr * s[0] + cr * s[2]);
    // الظل على الأرض، ثم الكتل
    gl.depthMask(false); gl.uniform1f(U.floor_, 1); gl.uniform3f(U.c, 0, -.004, 0); gl.uniform3f(U.h, 2, .001, 2); gl.drawArrays(gl.TRIANGLES, 12, 6);
    gl.depthMask(true); gl.uniform1f(U.floor_, 0);
    for (let b = 0; b < N; b++) {
      const m = INK[B[b][6]];
      gl.uniform3f(U.k, ...m.map((v, q) => INK[0][q] + (v - INK[0][q]) * mat));
      gl.uniform3f(U.c, C[b * 3], C[b * 3 + 1], C[b * 3 + 2]); gl.uniform3f(U.h, H[b * 3], H[b * 3 + 1], H[b * 3 + 2]);
      gl.drawArrays(gl.TRIANGLES, 0, 36);
    }
  }
  canvas.addEventListener('webglcontextlost', () => { canvas.hidden = true; });

  // من يفضّل تقليل الحركة يرى المبنى ثابتًا
  if (still) { const show = () => draw(12); show(); addEventListener('resize', show); return; }
  let clock = STEPS[0][1], last = 0;
  const frame = now => {
    if (visible()) { clock += Math.min(.05, (now - last) / 1000); draw(clock); }
    last = now;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
