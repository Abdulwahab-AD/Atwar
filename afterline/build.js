'use strict';
/* مبنى يقوم من خط. كل قطعة: [x, y, z, عرض, عمق, ارتفاع] بالمتر، ولها وقت تبدأ فيه واتجاه تنمو فيه.
   site(canvas) يعيد دالة رسم تأخذ الوقت T، فأي لحظة من البناء رقم واحد (STAGES). */
const STAGES = [['الخط', 3], ['القواعد', 6.4], ['الأعمدة', 9], ['الأسقف', 15.4], ['البلوك', 20], ['التشطيب، قريبًا', 24]]; // الاسم، ووقت اكتماله
const LAST = 27; // نهاية الدورة
const GX = [0, 4.6, 9.2, 13.8], GY = [0, 4.8, 9.6], W = .42;
const CEMENT = [.83, .83, .81], BLOCK = [.62, .62, .60], EARTH = [.76, .755, .73];
const PARTS = [], GHOST = [], LINES = [];
const put = (stage, t, dur, axis, color, ...b) => PARTS.push({ stage, t, dur, axis, color, b });
{
  // الخط: محاور المخطط وحدوده
  [[0, 0, 13.8, 0], [13.8, 0, 0, 9.6], [0, 9.6, 13.8, 0], [0, 0, 0, 9.6], [0, 4.8, 13.8, 0], [4.6, 0, 0, 9.6], [9.2, 0, 0, 9.6]].forEach(([x, y, a, b], i) => LINES.push({ t: .2 + i * .33, b: [x, y, .02, a, b, 0] }));
  const at = fn => GX.forEach((x, i) => GY.forEach((y, j) => fn(x, y, i, j)));
  put(0, -9, 1, 2, EARTH, -2.4, -2.4, -.3, 18.6, 14.4, .3);
  at((x, y, i, j) => put(1, 3 + (i + j) * .2, .7, 2, CEMENT, x - .85, y - .85, 0, 1.7, 1.7, .5));
  GY.forEach((y, j) => put(1, 4.5 + j * .15, .9, 0, CEMENT, 0, y - .17, .12, 13.8, .34, .5));
  GX.forEach((x, i) => put(1, 4.7 + i * .15, .9, 1, CEMENT, x - .17, 0, .12, .34, 9.6, .5));
  // عمودان محذوفان من الدور الأول عند المدخل: بروز
  at((x, y, i, j) => put(2, 6.4 + (i + j) * .28, 1.1, 2, CEMENT, x - W / 2, y - W / 2, .5, W, W, 3.5));
  put(3, 9, 1.6, 0, CEMENT, -.5, -1.5, 4, 14.8, 11.6, .36);
  at((x, y, i, j) => i && put(3, 10.5 + (i + j) * .22, 1, 2, CEMENT, x - W / 2, y - W / 2, 4.36, W, W, 3.3));
  put(3, 12.4, 1.5, 0, CEMENT, 4.1, -.9, 7.66, 10.7, 11, .36);
  [[9.2, 4.8], [13.8, 4.8], [9.2, 9.6], [13.8, 9.6]].forEach(([x, y], i) => put(3, 13.6 + i * .1, .7, 2, CEMENT, x - W / 2, y - W / 2, 8.02, W, W, 2.3));
  put(3, 14.4, .9, 0, CEMENT, 8.8, 4.4, 10.3, 5.4, 5.6, .28);
  // الدرج
  for (let i = 0; i < 7; i++) put(3, 9.9 + i * .07, .4, 2, CEMENT, 5 + i * .5, 7.1, .5, .5, 1.5, .5 * (i + 1));
  // البلوك بين الأعمدة، والفتحات فارغة
  const wallX = (x0, x1, y, z, h, t) => put(4, t, 1, 2, BLOCK, x0 + W / 2, y - .1, z, x1 - x0 - W, .2, h);
  const wallY = (x, y0, y1, z, h, t) => put(4, t, 1, 2, BLOCK, x - .1, y0 + W / 2, z, .2, y1 - y0 - W, h);
  wallX(0, 4.6, 0, .5, 1.1, 15.6); wallX(9.2, 13.8, 0, .5, 3.5, 15.9); wallX(0, 4.6, 9.6, .5, 3.5, 16.2); wallX(4.6, 9.2, 9.6, .5, 3.5, 16.4); wallX(9.2, 13.8, 9.6, .5, 1.1, 16.6);
  wallY(0, 0, 4.8, .5, 3.5, 15.7); wallY(0, 4.8, 9.6, .5, 1.1, 16); wallY(13.8, 0, 4.8, .5, 1.1, 16.3); wallY(13.8, 4.8, 9.6, .5, 3.5, 16.5); wallY(9.2, 0, 4.8, .5, 3.5, 16.1);
  wallX(4.6, 9.2, 0, 4.36, 1, 17.4); wallX(9.2, 13.8, 0, 4.36, 3.3, 17.6); wallY(4.6, 0, 4.8, 4.36, 3.3, 17.5); wallY(4.6, 4.8, 9.6, 4.36, 1, 17.9);
  wallY(13.8, 0, 4.8, 4.36, 3.3, 17.8); wallY(13.8, 4.8, 9.6, 4.36, 1, 18); wallX(4.6, 9.2, 9.6, 4.36, 3.3, 18.1); wallX(9.2, 13.8, 9.6, 4.36, 1, 18.3);
  // التشطيب: خطوط فقط، بلا كتل
  [[4.95, -.05, .5, 3.9, .1, 3.5], [6.2, -.1, .5, 1.3, .1, 2.8], [.3, -.05, 1.6, 4, .1, 2.4], [4.9, -.05, 5.36, 4, .1, 2.3], [-.05, 5.1, 1.6, .1, 4.2, 2.4], [13.75, .3, 1.600, .1, 4.200, 2.400], [13.75, 5.1, 5.36, .1, 4.2, 2.3],
    [-.5, -1.5, 4.36, 4.6, .05, 1], [-.5, -1.5, 4.36, .05, 11.6, 1], [4.1, -.9, 8.02, 10.7, .05, .7], [14.75, -.9, 8.02, .05, 11, .7], [3.9, -2.35, .02, 5.9, 2, .16], [-2.2, -2.2, 0, .05, 14, 1.3], [10.4, -2.3, 0, 5.6, .05, 1.3]]
    .forEach((b, i) => GHOST.push({ t: 20.1 + i * .18, b }));
}
const K = .1, clamp = u => Math.max(0, Math.min(1, u)), ease = u => 1 - (1 - clamp(u)) ** 3, mix = (a, b, e) => a + (b - a) * e;
// صندوق بمراكزه وأنصاف أبعاده، بعد نموه g في اتجاهه
const grown = ({ b, axis = 2 }, g) => { const q = [...b]; q[3 + axis] *= g; const [x, y, z, a, d, h] = q; return [(x + a / 2 - 6.9) * K, (z + h / 2) * K, (y + d / 2 - 4.8) * K, a / 2 * K, h / 2 * K, d / 2 * K]; };

function site(canvas) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) { canvas.hidden = true; return null; }
  const N = PARTS.length;
  const VS = `attribute vec3 p,n;uniform mat4 V;uniform vec3 c,h;varying vec3 P,M;void main(){P=c+p*h;M=n;gl_Position=V*vec4(P,1.);}`;
  const FS = `precision highp float;varying vec3 P,M;uniform vec3 C[${N}],H[${N}],L,k;uniform float mode,px;
    float sun(vec3 o){vec3 m=1./L;for(int i=0;i<${N};i++){vec3 a=m*(o-C[i]),b=abs(m)*H[i],s=-a-b,e=-a+b;float f=min(min(e.x,e.y),e.z);if(H[i].y>.0005&&max(max(s.x,s.y),s.z)<f&&f>0.)return 0.;}return 1.;}
    void main(){vec3 m=normalize(M);float s=sun(P+m*.004),d=(1.-s)*step(0.,dot(m,L)),t=abs(fract((gl_FragCoord.x+gl_FragCoord.y)/(px*3.6))-.5)*2.,hatch=d*smoothstep(.45,.75,t);
      if(mode>.5){gl_FragColor=vec4(vec3(0.),(d*.10+hatch*.26)*smoothstep(1.5,.9,length(P.xz)));return;}
      gl_FragColor=vec4(k*(.70+.10*m.y+max(dot(m,L),0.)*s*.42)*(1.-hatch*.18),1.);}`;
  // قلم: خط رفيع مهتز يتجاوز الزاوية قليلًا
  const PV = `attribute vec3 a,b,q;uniform mat4 V;uniform vec3 c,h;uniform vec2 R;uniform float s,px,over,wide;
    float r(float n){return fract(sin(n*12.9898+s*78.233)*43758.5453)*2.-1.;}
    void main(){vec4 A=V*vec4(c+a*h,1.),B=V*vec4(c+b*h,1.);vec2 p=A.xy/A.w*R,e=B.xy/B.w*R,d=e-p;float z=q.x,l=length(d);d=l>.01?d/l:vec2(1.,0.);float k=min(1.,l/(px*16.));vec2 o=vec2(-d.y,d.x);
      p=mix(p-d*over*px*k*(.75+.25*r(q.z)),e+d*over*px*k*(.75+.25*r(q.z+3.)),z);p+=o*(q.y*px*wide*step(px,l)+px*k*mix(r(q.z+5.),r(q.z+6.),z)*.28);
      gl_Position=vec4(p/R,mix(A.z/A.w,B.z/B.w,z)-.002,1.);}`;
  const PF = `precision highp float;uniform float ink;uniform vec3 k;void main(){float g=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453),f=ink*(.8+.2*g);gl_FragColor=vec4(k*f,f);}`;
  const prog = (vs, fs, at) => {
    const o = gl.createProgram(), u = {};
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); gl.attachShader(o, q); }
    at.forEach(([i, n]) => gl.bindAttribLocation(o, i, n)); gl.linkProgram(o);
    if (!gl.getProgramParameter(o, gl.LINK_STATUS)) return null;
    for (let i = gl.getProgramParameter(o, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(o, i).name.replace('[0]', ''); u[n] = gl.getUniformLocation(o, n); }
    return { o, u };
  };
  const main = prog(VS, FS, [[0, 'p'], [1, 'n']]), pen = prog(PV, PF, [[2, 'a'], [3, 'b'], [4, 'q']]);
  if (!main || !pen) { canvas.hidden = true; return null; }
  const cube = [], pens = [];
  for (let a = 0; a < 3; a++) for (const s of [1, -1]) for (const [u, t] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { const r = [0, 0, 0], m = [0, 0, 0]; r[a] = s; r[(a + 1) % 3] = u * s; r[(a + 2) % 3] = t; m[a] = s; cube.push(...r, ...m); }
  for (let x = 0; x < 3; x++) for (const u of [-1, 1]) for (const w of [-1, 1]) for (let k = 0; k < 2; k++) {
    const a = [0, 0, 0]; a[x] = -1; a[(x + 1) % 3] = u; a[(x + 2) % 3] = w; const b = [...a]; b[x] = 1;
    for (const [d, s] of [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]]) pens.push(...a, ...b, d, s, x * 7 + u * 2 + w + k * 31 + 4);
  }
  const load = (data, size, list) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); list.forEach(([l, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, size * 4, o * 4); }); };
  load(cube, 6, [[0, 0], [1, 3]]); load(pens, 9, [[2, 0], [3, 3], [4, 6]]);
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  canvas.addEventListener('webglcontextlost', () => { canvas.hidden = true; });
  const C = new Float32Array(N * 3), H = new Float32Array(N * 3);

  // T: لحظة البناء، rot: الدوران، lit: رقم المرحلة المعلّمة بالبرتقالي وقوتها، half: نصف الارتفاع الظاهر
  return ({ T, rot, up = .42, lit = -1, glow = 0, half = .92, ty = .36 }) => {
    const cw = canvas.clientWidth, ch = canvas.clientHeight; if (!cw || !ch) return;
    const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.1e6 / (cw * ch))), w = Math.round(cw * dpr), h = Math.round(ch * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const now = PARTS.map(p => { const g = ease((T - p.t) / p.dur); return g > .002 ? grown(p, g) : null; });
    now.forEach((b, i) => { C.set(b ? b.slice(0, 3) : [0, -9, 0], i * 3); H.set(b ? b.slice(3) : [0, 0, 0], i * 3); });
    const cr = Math.cos(rot), sr = Math.sin(rot), cu = Math.cos(up), su = Math.sin(up), D = 6.5, f = D / half * Math.min(1, w / h / 1.45), A = (2 * D) / -6, Z = 2 * (D + 3) * (D - 3) / -6;
    const X = [cr, 0, sr], Y = [sr * su, cu, -cr * su], Q = [-sr * cu, su, cr * cu], V = [], zo = -su * ty - D;
    for (let q = 0; q < 3; q++) V.push(X[q] * f * h / w, Y[q] * f, Q[q] * A, -Q[q]);
    V.push(0, -cu * ty * f, zo * A + Z, -zo);
    const s = [-.62, .66, .42], n = Math.hypot(...s), L = [(cr * s[0] - sr * s[2]) / n, s[1] / n, (sr * s[0] + cr * s[2]) / n];
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const U = main.u, E = pen.u;
    gl.useProgram(main.o); gl.enable(gl.CULL_FACE); gl.depthMask(true);
    gl.uniformMatrix4fv(U.V, false, V); gl.uniform3fv(U.C, C); gl.uniform3fv(U.H, H); gl.uniform3fv(U.L, L); gl.uniform1f(U.px, dpr);
    gl.uniform1f(U.mode, 1); gl.depthMask(false); gl.uniform3f(U.c, 0, -.032, 0); gl.uniform3f(U.h, 2, .001, 2); gl.drawArrays(gl.TRIANGLES, 12, 6); gl.depthMask(true); gl.uniform1f(U.mode, 0);
    const MARK = [1, .36, .12];
    now.forEach((b, i) => { if (!b) return; const p = PARTS[i], e = p.stage === lit ? glow : 0; gl.uniform3f(U.c, b[0], b[1], b[2]); gl.uniform3f(U.h, b[3], b[4], b[5]); gl.uniform3fv(U.k, p.color.map((v, q) => mix(v, MARK[q], e))); gl.drawArrays(gl.TRIANGLES, 0, 36); });
    gl.useProgram(pen.o); gl.disable(gl.CULL_FACE); gl.depthMask(false);
    gl.uniformMatrix4fv(E.V, false, V); gl.uniform2f(E.R, w / 2, h / 2); gl.uniform1f(E.px, dpr);
    const draw = (b, seed, ink, over, wide, k) => { gl.uniform3f(E.c, b[0], b[1], b[2]); gl.uniform3f(E.h, b[3], b[4], b[5]); gl.uniform1f(E.s, seed); gl.uniform1f(E.ink, ink); gl.uniform1f(E.over, over); gl.uniform1f(E.wide, wide); gl.uniform3fv(E.k, k); gl.drawArrays(gl.TRIANGLES, 0, pens.length / 9); };
    const INK = [.09, .09, .09], RED = [1, .30, .07];
    now.forEach((b, i) => b && draw(b, i * .71, i ? .62 : .3, i ? 3 : 0, .32, INK));
    LINES.forEach(({ t, b }, i) => { const g = ease((T - t) / .9); if (g > .01) draw(grown({ b: [b[0], b[1], b[2], b[3] * g, b[4] * g, 0] }, 1), i, .9, 7, .7, RED); });
    GHOST.forEach(({ t, b }, i) => { const g = ease((T - t) / 1); if (g > .01) draw(grown({ b: [b[0], b[1], b[2], b[3] * (b[3] > b[4] ? g : 1), b[4] * (b[4] >= b[3] ? g : 1), b[5]] }, 1), i * 1.3, .8, 5, .5, RED); });
    gl.depthMask(true);
  };
}
