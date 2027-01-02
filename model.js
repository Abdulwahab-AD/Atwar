'use strict';
/* مجسم فيلا الفناء. المحرّك (villa) يرسم حالة واحدة، وتستعمله ثلاثة أماكن:
   startModel: المجسم الصغير تحت الشعار، يمر بأطوار المشروع وحده
   startServices: المجسم الكبير في الخدمات، يتحول حسب الخدمة المختارة
   startFollow: مجسم الجوال في أطوار المشروع */
// الكتل بالمتر: [x, y, z, عرض, عمق, ارتفاع, لون المادة في الإظهار]
const STONE = [.93, .905, .855], WOOD = [.50, .38, .29], NIGHT = [.25, .28, .30], SAND = [.80, .785, .745], LEAF = [.50, .55, .43];
// [x, y, z, عرض, عمق, ارتفاع, لون المادة]
// السور: [x, y, z, عرض, عمق, ارتفاع]
const FENCE = [[-2.25, -3.05, 7.95 + 2.25, .3], [10.35, -3.05, 8, .3], [-2.25, -3.05, .3, 25.8], [18.03, -3.05, .3, 25.8], [12.65, 22.05, 5.6, .7],
  [7.7, -3.05, .25, 1.4], [10.4, -3.05, .25, 1.4], [13.2, -3.05, 1.1, .7], [10.2, 22.35, .55, .4]].map(([x, y, a, b]) => [x, y, .4, a, b, 1.1, STONE]);
const SOLID = [
  [-2.6, -3.3, 0, 21.3, 26.3, .4, SAND],
  // الدور الأرضي على حدود جدران المخطط (WALLS): يمين، بهو، معيشة، طعام، درج، خدمة
  [10.35, -.05, .4, 5.6, 19.95, 4.1, STONE], [7.95, 2.35, .4, 2.5, 3.1, 4.1, STONE], [3.75, 5.35, .4, 6.7, 7.28, 4.1, STONE],
  [-2.25, 1.15, .4, 6.4, 4.8, 4.1, STONE], [-.25, 5.6, .4, 4.35, 8.8, 4.1, STONE], [-2.25, 14.25, .4, 6.45, 8.5, 4.1, STONE],
  [3.85, 3.45, .4, .55, .4, 4.1, STONE], [7.68, 3.45, .4, .65, .4, 4.1, STONE], // عمودا المدخل
  // الدور الأول، ثم السطح
  [0, 1.25, 4.5, 4.1, 19.15, 4.8, STONE], [4.1, 1.25, 4.5, 2.55, 11.35, 4.8, STONE], [6.65, 2.5, 4.5, 3.6, 10.1, 4.8, STONE], [10.25, -.05, 4.5, 5.7, 20.45, 4.8, STONE],
  [0, 5.9, 9.3, 4.1, 9, 2.5, STONE],
  // السور
  ...FENCE,
  // شرائح الفناء
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => [4.4 + i * .78, 20, 4.5, .3, .4, 4.8, WOOD]),
], SLATS = SOLID.length - 8;
// ألوان الزوننق، مكتومة، بترتيب SOLID: طيني ضيوف، أصفر معيشة، برتقالي مدخل، أزرق خدمة، أخضر نوم، رمادي حركة. الباقي أبيض
const ZONES = (() => {
  const guest = [.74, .46, .40], live = [.87, .75, .53], entry = [.80, .63, .48], serve = [.53, .63, .70], sleep = [.60, .67, .56], move = [.80, .79, .75];
  return [, guest, entry, live, guest, move, serve, entry, entry, sleep, sleep, live, sleep, move];
})();
const GLASS = [
  [11.4, -.12, 5.4, 1.2, .12, 3], [13.9, -.12, 5.4, 1.2, .12, 3], [11.4, -.12, .9, 3.7, .12, 2.8], [2.6, 1.18, 5.4, 1.6, .12, 3], [8.5, 2.28, .4, 1.5, .12, 3.2, WOOD], [-1, 1.08, .9, 3.6, .12, 2.6],
  [4.6, 12.6, .5, 5.2, .12, 3.4], [4.6, 12.58, 5.2, 5.2, .12, 3.2], [15.92, 7, .9, .12, 6, 2.8], [15.92, 14, 5.6, .12, 3.5, 2.4], [-.08, 9, 5.6, .12, 5, 2.4], [12, 19.87, 1, 2.6, .12, 2.8],
];
// هيكل إنشائي: أعمدة وجسور
const GX = [.2, 4.1, 10.4, 15.6], GY = [1.4, 7, 12.4, 19.7];
const FRAME = (() => {
  const W = .32, c = W / 2;
  return [...GX.flatMap(x => GY.map(y => [x - c, y - c, .4, W, W, 8.9])),
    ...[4.1, 8.9].flatMap(z => [...GY.map(y => [GX[0], y - c, z, GX[3] - GX[0], W, .4]), ...GX.map(x => [x - c, GY[0], z, W, GY[3] - GY[0], .4])])];
})();
// جدران الدور الأرضي من اللوحات (DRAW.ground في plans.js) بارتفاع منخفض: [x, y, عرض, عمق]، الأكبر أولًا
const WALLS = [[-2.22,-3,0.25,25.69],[18.06,-3,0.22,25.69],[15.65,0.25,0.24,6.94],[-2.22,22.44,6.5,0.25],[-2.22,-2.97,10.13,0.16],[-2.22,1.19,6.38,0.22],[-0.06,5.91,0.25,4.84],[10.41,19.56,5.47,0.22],[-2.22,20.19,4.28,0.25],[10.5,7.19,5.41,0.19],[15.66,15.38,0.22,4.16],[3.88,7.19,4.41,0.19],[-2.22,5.63,4.88,0.16],[-2.22,14.31,4.41,0.16],[10.41,0.25,0.25,2.47],[3.88,7.38,0.19,3.22],[15.53,-3,2.75,0.22],[14.06,-2.97,3.7,0.16],[12.28,15.19,3.59,0.16],[3.88,5.41,2.84,0.19],[13.5,22.13,3.19,0.16],[13.97,0,1.91,0.25],[10.44,-2.97,2.97,0.16],[15.66,10.66,0.22,1.97],[-0.06,12.53,0.25,1.69],[3.78,12.63,0.25,1.66],[13.66,10.66,1.34,0.25],[2,12.53,0.19,1.78],[8.13,6.63,2.52,0.13],[15.65,13.81,0.23,1.38],[-2.22,5.78,2.41,0.13],[3.78,12.34,1.16,0.25],[9.5,12.34,1.75,0.16],[3.88,5.78,0.19,1.41],[3.78,14.5,0.25,0.97],[12.28,12.34,1.53,0.16],[3.09,20.19,0.94,0.25],[13.66,10.94,0.16,1.38],[8.03,2.72,0.25,0.81],[10.5,5.41,0.16,1.22],[3.78,19.41,0.25,0.75],[12.75,22.5,0.91,0.19],[10.5,2.72,0.16,1.09],[10.44,-2.81,0.16,1.09],[14.84,12.63,1.03,0.16],[7.72,3.53,0.56,0.28],[10.41,12.59,0.26,0.59],[7.77,-2.81,0.14,1.09],[10.41,14.63,0.27,0.56],[10.41,0,0.56,0.25],[3.78,21.84,0.25,0.56],[8.16,5.59,0.13,1.03],[10.25,22.41,0.47,0.28],[10.41,15.19,0.84,0.16],[3.19,14.31,0.84,0.16],[3.88,3.53,0.47,0.28],[13.64,14.5,0.19,0.69],[13.25,-2.56,0.97,0.13],[13.65,12.81,0.17,0.66],[10.41,15.34,0.27,0.41],[7.72,5.41,0.56,0.19],[10.5,6.81,0.28,0.38],[1.53,12.34,0.66,0.16],[3.78,20.44,0.25,0.41],[13.66,10.28,0.27,0.38],[8.03,2.44,0.34,0.28],[-0.06,12.34,0.56,0.16],[10.41,19.25,0.26,0.31],[8.13,6.75,0.18,0.44],[3.69,5.63,0.38,0.16]].map(([x, y, a, b]) => [x, y, .4, a, b, .7]);
// [x, y, نصف القطر، ارتفاع الجذع]
const TREES = [[-6.2, 1, 2.1, 2.6], [-5.4, 8.5, 1.6, 2], [-6.6, 16.5, 2.4, 3], [1.5, -6, 1.7, 2.2], [8, -5.4, 1.3, 1.8], [21.5, 3, 1.8, 2.4], [22.6, 11.5, 2.3, 3], [20.8, 19, 1.5, 2], [5, 26.4, 2, 2.6], [13, 26, 1.5, 2], [7.4, 16.4, 1.5, 3.4]];
const K = 1.6 / 26, TOP = .4 * K;
const box = ([x, y, z, a, b, h]) => [(x + a / 2 - 7.95) * K, (z + h / 2) * K, (y + b / 2 - 10.2) * K, a / 2 * K, h / 2 * K, b / 2 * K];
const HOUSE = SOLID.map(box);
const mix = (a, b, e) => a + (b - a) * e, clamp = u => Math.max(0, Math.min(1, u));
const squash = (b, m, base = TOP) => [b[0], base + (b[1] - base) * m, b[2], b[3], b[4] * m, b[5]]; // ضغط عمودي نحو base

/* inner: مجموعات كتل سوداء (هيكل، جدران)، تظهر واحدة منها في كل مرة. يعيد دالة رسم، أو null بلا WebGL */
function villa(canvas, inner) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) { canvas.remove(); return null; }
  const glass = GLASS.map(box), cores = inner.map(s => s.map(box)), casters = 32; // الصغيرة بلا ظل، تخفيفًا
  const NB = HOUSE.length + casters, NT = TREES.length;

  const VS = `attribute vec3 p,n;uniform mat4 V;uniform vec3 c,h;varying vec3 P,M;void main(){P=c+p*h;M=n;gl_Position=V*vec4(P,1.);}`;
  const FS = `precision highp float;varying vec3 P,M;uniform vec3 C[${NB}],H[${NB}],L,k;uniform vec4 T[${NT}];uniform float mode,px,fade;
    float sun(vec3 o){vec3 m=1./L;
      for(int i=0;i<${NB};i++){vec3 a=m*(o-C[i]),b=abs(m)*H[i],s=-a-b,e=-a+b;float f=min(min(e.x,e.y),e.z);if(max(max(s.x,s.y),s.z)<f&&f>0.)return 0.;}
      for(int i=0;i<${NT};i++){vec3 q=T[i].xyz-o;float t=dot(q,L);if(t>T[i].w*.3&&dot(q,q)-t*t<T[i].w*T[i].w)return 0.;}return 1.;}
    void main(){vec3 m=normalize(M);float s=sun(P+m*.006);
      if(mode>1.5){gl_FragColor=vec4(k,1.);return;}
      float d=(1.-s)*step(.0,dot(m,L)),t=abs(fract((gl_FragCoord.x+gl_FragCoord.y)/(px*3.6))-.5)*2.,hatch=d*smoothstep(.45,.75,t);
      if(mode>.5){gl_FragColor=vec4(vec3(0.),(d*.10+hatch*.30)*smoothstep(1.95,1.2,length(P.xz)));return;}
      gl_FragColor=vec4(k*(.68+.07*m.y+max(dot(m,L),0.)*s*.34)*(1.-hatch*.16),1.)*fade;}`;
  // قلم: خط رفيع مهتز يتجاوز الزاوية قليلًا، بعرض ثابت على الشاشة
  const PEN_VS = `attribute vec3 a,b,q;uniform mat4 V;uniform vec3 c,h;uniform vec2 R;uniform float s,px,over,ring;varying float t;
    float r(float n){return fract(sin(n*12.9898+s*78.233)*43758.5453)*2.-1.;}
    void main(){vec4 A=V*vec4(c+a*h,1.),B=V*vec4(c+b*h,1.);vec2 p=A.xy/A.w*R,e=B.xy/B.w*R,d=e-p,o;float z=q.x,w=px*.3,l=length(d);t=q.x;
      if(ring>0.){float g=z*6.7+q.z;o=vec2(cos(g),sin(g));p+=o*(ring*R.y*(1.+.012*sin(g*2.+r(q.z)))/A.w+q.y*w);gl_Position=vec4(p/R,A.z/A.w-.002,1.);return;}
      d=l>.01?d/l:vec2(1.,0.);float k=min(1.,l/(px*16.));o=vec2(-d.y,d.x);
      p=mix(p-d*over*px*k*(.75+.25*r(q.z)),e+d*over*px*k*(.75+.25*r(q.z+3.)),z);
      p+=o*(q.y*w*step(px,l)+px*k*(mix(r(q.z+5.),r(q.z+6.),z)*.28));
      gl_Position=vec4(p/R,mix(A.z/A.w,B.z/B.w,z)-.003,1.);}`;
  const PEN_FS = `precision highp float;varying float t;uniform float ink;
    void main(){float g=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453),f=ink*(.8+.2*g);gl_FragColor=vec4(vec3(.13,.115,.11)*f,f);}`;
  // اللمسة الأخيرة: إزاحة بسيطة بين الأحمر والأزرق، ونويز ملون
  const POST_VS = `attribute vec2 v;varying vec2 u;void main(){u=v*.5+.5;gl_Position=vec4(v,0.,1.);}`;
  const POST_FS = `precision highp float;varying vec2 u;uniform sampler2D S;uniform vec2 R;uniform float px,shift;
    vec3 n(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
    void main(){vec2 d=vec2(shift*px,shift*px*.35)/R;vec4 r=texture2D(S,u-d),g=texture2D(S,u),b=texture2D(S,u+d);float a=(r.a+g.a+b.a)/3.;
      vec3 k=n(floor(gl_FragCoord.xy/(px*.75)))-.5;gl_FragColor=vec4(clamp(vec3(r.r,g.g,b.b)+k*.13*a,0.,1.),a);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const program = (vs, fs, names, at) => {
    const o = gl.createProgram();
    gl.attachShader(o, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(o, sh(gl.FRAGMENT_SHADER, fs));
    at.forEach((q, i) => q && gl.bindAttribLocation(o, i, q));
    gl.linkProgram(o);
    return { o, ok: gl.getProgramParameter(o, gl.LINK_STATUS), u: Object.fromEntries(names.map(u => [u, gl.getUniformLocation(o, u)])) };
  };
  const main = program(VS, FS, ['V', 'c', 'h', 'C', 'H', 'T', 'L', 'k', 'mode', 'px', 'fade'], ['p', 'n']);
  const pen = program(PEN_VS, PEN_FS, ['V', 'c', 'h', 'R', 's', 'px', 'over', 'ring', 'ink'], [, , 'a', 'b', 'q']);
  const post = program(POST_VS, POST_FS, ['S', 'R', 'px', 'shift'], [, , , , , 'v']);
  if (!main.ok || !pen.ok || !post.ok) { canvas.remove(); return null; }
  const data = [];
  for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
    const v = (u, t) => { const r = [0, 0, 0], m = [0, 0, 0]; r[a] = s; r[(a + 1) % 3] = u * s; r[(a + 2) % 3] = t; m[a] = s; data.push(...r, ...m); };
    v(-1, -1); v(1, -1); v(1, 1); v(-1, -1); v(1, 1); v(-1, 1);
  }
  const ball = (i, j) => { const a = i / 12 * Math.PI, b = j / 24 * 2 * Math.PI, r = [Math.sin(a) * Math.sin(b), Math.cos(a), Math.sin(a) * Math.cos(b)]; data.push(...r, ...r); };
  for (let i = 0; i < 12; i++) for (let j = 0; j < 24; j++) { ball(i, j); ball(i + 1, j); ball(i + 1, j + 1); ball(i, j); ball(i + 1, j + 1); ball(i, j + 1); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  const attr = (l, size, stride, at) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride * 4, at * 4); };
  attr(0, 3, 6, 0); attr(1, 3, 6, 3);
  // خطوط القلم: 12 حافة للكتلة، كل حافة ضربتان، ثم دائرة للشجرة. كل رأس: طرفا الحافة، موضعه عليها، جانبه، وبذرته
  const pens = [], stroke = (a, b, seed, segs) => {
    for (let i = 0; i < segs; i++) for (const [d, s] of [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]]) pens.push(...a, ...b, (i + d) / segs, s, seed);
  };
  for (let x = 0; x < 3; x++) for (const u of [-1, 1]) for (const w of [-1, 1]) for (let k = 0; k < 2; k++) {
    const a = [0, 0, 0]; a[x] = -1; a[(x + 1) % 3] = u; a[(x + 2) % 3] = w;
    const b = [...a]; b[x] = 1;
    stroke(a, b, x * 7 + u * 2 + w + k * 31 + 4, 5);
  }
  const EDGES = pens.length / 9;
  stroke([0, 0, 0], [0, 0, 0], 3, 36); stroke([0, 0, 0], [0, 0, 0], 11, 36);
  const RING = pens.length / 9 - EDGES;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pens), gl.STATIC_DRAW);
  attr(2, 3, 9, 0); attr(3, 3, 9, 3); attr(4, 3, 9, 6);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  attr(5, 2, 2, 0);
  const U = main.u;
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]);
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);


  const C = new Float32Array(NB * 3), H = new Float32Array(NB * 3), T = new Float32Array(NT * 4);
  const WHITE = [1, 1, 1], INK = [.11, .1, .1];
  const shape = (b, k, { ball = false, flat = false } = {}) => {
    gl.uniform3f(U.c, b[0], b[1], b[2]); gl.uniform3f(U.h, b[3], b[4], b[5]); gl.uniform3f(U.k, ...k); gl.uniform1f(U.mode, flat ? 2 : 0);
    gl.drawArrays(gl.TRIANGLES, ball ? 36 : 0, ball ? data.length / 6 - 36 : 36);
  };
  const sketch = (b, seed, ink = .8, ring = 0) => {
    const u = pen.u;
    gl.uniform3f(u.c, b[0], b[1], b[2]); gl.uniform3f(u.h, b[3], b[4], b[5]); gl.uniform1f(u.s, seed); gl.uniform1f(u.ink, ink); gl.uniform1f(u.ring, ring);
    gl.drawArrays(gl.TRIANGLES, ring ? EDGES : 0, ring ? RING : EDGES);
  };
  const sky = a => { const v = [-Math.cos(a), Math.sin(a) * .88, Math.sin(a) * .3 + .22], n = Math.hypot(...v); return v.map(q => q / n); };
  canvas.addEventListener('webglcontextlost', () => { canvas.hidden = true; });

  /* solid: كتل الفيلا، cut: القص، core: رقم المجموعة السوداء، rise: ارتفاعها (رقم، أو دالة لكل كتلة)، open: النوافذ، tree(n): ظهور الشجرة، mat: المواد، zone: ألوان الزوننق، sun: زاوية الشمس، day: ظهور مسارها،
     split: انفصال الكتل، rot/up: الكاميرا، flat: تقليل المنظور، half: نصف الارتفاع الظاهر، ty: مركز النظر */
  return ({ solid, cut, core = 0, rise = cut, open, tree, mat, zone = 0, sun, day = 0, split = 1, rot, up, flat = 0, half, ty }) => {
    const dpr = Math.min(devicePixelRatio || 1, canvas.clientWidth > 250 ? 2 : 3), W = Math.round(canvas.clientWidth * dpr), Hh = Math.round(canvas.clientHeight * dpr);
    if (!W || !Hh) return;
    if (canvas.width !== W || canvas.height !== Hh) { canvas.width = W; canvas.height = Hh; }
    const tint = (a, b) => a.map((v, q) => mix(v, b[q], mat));
    const mass = solid.map((b, n) => n ? squash(b, 1 - cut) : b), dark = cores[core].map((b, n) => squash(b, rise.call ? rise(n) : rise));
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
    gl.useProgram(main.o); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
    gl.uniformMatrix4fv(U.V, false, V); gl.uniform3fv(U.C, C); gl.uniform3fv(U.H, H); gl.uniform4fv(U.T, T); gl.uniform3f(U.L, ...world(sky(sun))); gl.uniform1f(U.px, dpr); gl.uniform1f(U.fade, 1);
    gl.depthMask(false); gl.uniform3f(U.c, 0, -.004, 0); gl.uniform3f(U.h, 2, .001, 2); gl.uniform1f(U.mode, 1); gl.drawArrays(gl.TRIANGLES, 12, 6); gl.depthMask(true);
    mass.forEach((b, n) => { if (b[4] > .001 && (!n || cut < .99)) shape(b, tint(ZONES[n] ? WHITE.map((v, q) => mix(v, ZONES[n][q], zone)) : WHITE, SOLID[n][6])); });
    dark.forEach(b => { if (b[4] > .0004) shape(b, INK); });
    if (open * (1 - cut) > .01) glass.forEach((b, n) => shape(squash(b, open * (1 - cut)), tint(INK, GLASS[n][6] || NIGHT)));
    trees.forEach(([x, y, z, r]) => {
      if (r < .002) return;
      shape([x, y / 2, z, .007, y / 2, .007], tint(INK, WOOD));
      gl.uniform1f(U.fade, .5); shape([x, y, z, r, r, r], tint(WHITE, LEAF), { ball: true }); gl.uniform1f(U.fade, 1);
    });
    // مسار الشمس: نقاط وقرص
    if (day > .01) {
      const dot = (a, r, k) => shape([...world(sky(a)).map(q => q * 1.22), r, r, r], k, { ball: true, flat: true });
      for (let n = 0; n <= 20; n++) dot(.2 + n / 20 * 2.74, .008 * day, [.1, .1, .1]);
      dot(sun, .05 * day, WHITE);
    }
    // خطوط السكتش
    const small = canvas.clientWidth <= 250 && canvas.clientHeight <= 150;
    gl.useProgram(pen.o); gl.depthMask(false); gl.disable(gl.CULL_FACE);
    gl.uniformMatrix4fv(pen.u.V, false, V); gl.uniform2f(pen.u.R, W / 2, Hh / 2); gl.uniform1f(pen.u.px, dpr * (small ? .75 : 1)); gl.uniform1f(pen.u.over, small ? 3 : 5.5);
    mass.forEach((b, n) => { const k = n ? split * (1 - cut) : 1; if (n === SLATS - FENCE.length) gl.uniform1f(pen.u.over, 1); if (k > .02 && b[4] > .001) sketch(b, n * .71, (n >= SLATS ? .28 : n >= SLATS - FENCE.length ? .32 : .85) * k); }); // السور والشرائح أخف
    // تفاصيل دقيقة: حافة السطح وإطارات النوافذ
    gl.uniform1f(pen.u.over, 0);
    const fine = split * (1 - cut);
    if (fine > .02) mass.forEach((b, n) => { if (n && n < SLATS - FENCE.length && b[3] > .06 && b[5] > .06 && b[4] > .01) sketch([b[0], b[1] + b[4], b[2], b[3] - .025, 0, b[5] - .025], n, .2 * fine); });
    const pane = open * (1 - cut);
    if (pane > .5) glass.forEach((b, n) => { const g = squash(b, pane), wide = b[3] > b[5]; sketch(g, n, .5); sketch([g[0], g[1], g[2], wide ? g[3] / 3 : g[3], g[4], wide ? g[5] : g[5] / 3], n + 40, .3); });
    gl.uniform1f(pen.u.over, small ? 2 : 3);
    dark.forEach((b, n) => { if (b[4] > .0004) sketch(b, n * .37, .35); });
    // محاور الأعمدة: خطوط تمتد خارج المبنى وتنتهي بدوائر
    if (core === 0 && cores.length > 1 && cut > .02) {
      const axis = (x0, y0, x1, y1, n) => {
        const a = box([x0, y0, .4, 0, 0, 0]), b = box([x1, y1, .4, 0, 0, 0]);
        sketch([(a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2, (b[0] - a[0]) / 2, 0, (b[2] - a[2]) / 2], n, .12 * cut);
        sketch([a[0], a[1], a[2], 0, 0, 0], n, .7 * cut, .05 * f);
      };
      GX.forEach((x, n) => axis(x, -6.4, x, 21.5, n)); GY.forEach((y, n) => axis(-5.8, y, 17.5, y, n + 9));
    }
    trees.forEach(([x, y, z, r], n) => { if (r > .01) sketch([x, y, z, 0, 0, 0], n * .53, .6, r * f); });
    gl.depthMask(true); gl.enable(gl.CULL_FACE);
    // الإزاحة والنويز فوق الصورة كاملة
    gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 0, 0, W, Hh, 0);
    gl.useProgram(post.o); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    gl.uniform2f(post.u.R, W, Hh); gl.uniform1f(post.u.px, dpr); gl.uniform1f(post.u.shift, small ? .3 : .45);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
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

// أشكال التحول المشتركة بين مجسم الواجهة وجوال المتابعة
const GROW = (() => {
  const same = (w, h, d) => SOLID.map(() => [0, h / 2, 0, w / 2, h / 2, d / 2]);
  const LINE = same(1.5, .035, .035), FLAT = same(1.1, .035, 1.1);
  const PLAN = HOUSE.map((b, n) => n ? squash(b, 0) : b); // الأرض وحدها، والكتل مطوية في أماكنها ثم ترتفع منها
  const ease = u => u * u * u * (u * (u * 6 - 15) + 10);
  // المخطط يُرفع: الأرضي وجدرانه معًا، ثم الأول فوقه
  const FLOOR = 4.5 * K, raise = (b, e) => b[1] - b[4] > FLOOR - .01 ? squash(b, clamp(e * 2 - 1), FLOOR) : squash(b, clamp(e * 2));
  const CAP = WALLS.map(([x, y, , a, b]) => SOLID.slice(1, SLATS - FENCE.length).some(s => s[2] < 1 && x + a / 2 > s[0] && x + a / 2 < s[0] + s[3] && y + b / 2 > s[1] && y + b / 2 < s[1] + s[4]) ? 4.1 : 1.1);
  const lift = e => n => e < .5 ? Math.max(1, (CAP[n] * e * 2 + .12) / .7) : 0;
  return { LINE, FLAT, PLAN, ease, raise, lift };
})();

/* خط ← مربع ← مخطط ← كتل زوننق ← مبنى ← دراسة شمس ← هيكل ← شجر ← إظهار بالمواد ← ويعيد */
function startModel(canvas, visible, still) {
  const render = villa(canvas, [FRAME, WALLS]);
  if (!render) return;
  const { LINE, FLAT, PLAN, ease, raise, lift } = GROW;
  // [الشكل، مدة التحول، مدة الثبات] بالثواني، ثم مواعيد الدراسات أثناء ثبات المبنى
  const STEPS = [[LINE, 1.2, .7], [FLAT, 1.2, .5], [PLAN, 1.3, 1.9], [HOUSE, 2.4, 16.2], [FLAT, 1.3, .2]];
  const ZONED = 2, SUN = [2.8, 6.8], BONES = [6.8, 9.4], GREEN = [9.4, 15.8], RENDER = [12, 15.8]; // الزوننق أولًا بلا نوافذ
  const LOOP = STEPS.reduce((s, p) => s + p[1] + p[2], 0), TURN = 32;
  const pop = (t, [a, b]) => ease(clamp((t - a) / .32)) * (1 - ease(clamp((t - b) / .32))); // دخول وخروج مفاجئ

  const draw = time => {
    let t = time % LOOP, i = 0;
    while (i < STEPS.length - 1 && t > STEPS[i][1] + STEPS[i][2]) { t -= STEPS[i][1] + STEPS[i][2]; i++; }
    const to = STEPS[i], from = STEPS[(i + STEPS.length - 1) % STEPS.length], e = ease(clamp(t / to[1]));
    const built = to[0] === HOUSE ? e : from[0] === HOUSE ? 1 - e : 0, now = to[0] === HOUSE ? t - to[1] : -1, day = pop(now, SUN);
    const plan = to[0] === PLAN ? e : from[0] === PLAN ? 1 - e : 0;
    const zone = to[0] === HOUSE ? 1 - ease(clamp((t - to[1] - ZONED) / .32)) : 0, up = to[0] === HOUSE && from[0] === PLAN;
    render({
      solid: up ? HOUSE.map((b, n) => n ? raise(b, e) : b) : SOLID.map((_, b) => from[0][b].map((v, q) => mix(v, to[0][b][q], e))),
      cut: pop(now, BONES), ...(plan && { core: 1, rise: up ? lift(e) : clamp(plan * 3 - 2) }), split: built, zone, open: to[0] === HOUSE ? 1 - zone : clamp(built * 4 - 3), mat: pop(now, RENDER), day,
      tree: n => pop(now - n * .05, [GREEN[0], GREEN[1] - n * .05]),
      sun: mix(NOON, .2 + clamp((now - SUN[0] - .3) / (SUN[1] - SUN[0] - .4)) * 2.74, day),
      rot: .6 + time / TURN * 2 * Math.PI, flat: .85, up: mix(.56, 1, plan), half: 1.454, ty: mix(.42, .2, plan), // في المخطط ننظر من أعلى
    });
  };
  // من يفضّل تقليل الحركة يرى المبنى ثابتًا
  if (still) { const show = () => draw(11.6); show(); addEventListener('resize', show); return; }
  let clock = STEPS[0][1];
  animate(visible, dt => { clock += dt; draw(clock); });
}

/* يعيد دالة تختار الخدمة */
function startServices(canvas, visible, still) {
  const render = villa(canvas, [WALLS]);
  if (!render) return () => {};
  const REST = { cube: 0, cut: 0, trees: 0, mat: 0, flat: .85, half: 1.2, ty: .34 }, CUBE = [0, .5, 0, .5, .5, .5];
  // turn: زاوية يقف عندها المجسم، وبدونها يدور
  const POSES = {
    design: { up: .56 }, plans: { up: 1.5, cut: 1, turn: 0, flat: 1, half: 1, ty: 0 }, elev: { up: .03, turn: Math.PI, flat: 1, half: .9 },
    land: { up: .56, trees: 1 }, viz: { up: .5, trees: 1, mat: 1 },
  };
  let to = { ...REST, ...POSES.design }, now = { ...to }, rot = .6;
  const draw = () => render({
    solid: HOUSE.map(b => b.map((v, q) => mix(v, CUBE[q], now.cube))), cut: now.cut * (1 - now.cube), rise: clamp(now.cut * 25) * (1 - now.cube), split: 1 - now.cube, open: clamp(1 - now.cube * 8), mat: now.mat,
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

/* مجسم جوال المتابعة. يعيد دالة ترسم الطور i (من 0 إلى 3) عند نسبة u منه: الفكرة، المخططات، الكتل، الإظهار */
function startFollow(canvas) {
  const render = villa(canvas, [WALLS]);
  if (!render) return () => {};
  const { LINE, FLAT, PLAN, ease, raise, lift } = GROW;
  // الكاميرا عند بداية الطور الأول ثم نهاية كل طور: [up, rot, half, ty]
  const VIEW = [[1.5, 0, 1.1, 0], [1.5, 0, 1.1, 0], [1.5, 0, 1, 0], [.5, 2.5, 1.1, .33], [.46, 3.9, 1.16, .36]];
  return (i, u, turn = 0) => {
    const e = ease(clamp(u)), grow = ease(clamp(u / .62)), on = k => i > k ? 1 : i === k ? e : 0, cam = VIEW[i].map((v, q) => mix(v, VIEW[i + 1][q], e));
    const draw = clamp(u / .4), square = ease(clamp((u - .4) / .6));
    const solid = i === 0 ? LINE.map((b, n) => b.map((v, q) => mix(q === 3 ? v * draw : q === 0 ? v - LINE[n][3] * (1 - draw) : v, FLAT[n][q], square)))
      : i === 1 ? FLAT.map((b, n) => b.map((v, q) => mix(v, PLAN[n][q], e))) : i === 2 ? HOUSE.map((b, n) => n ? raise(b, grow) : b) : HOUSE;
    const done = i > 2 ? 1 : i === 2 ? clamp((u - .66) / .34) : 0; // الزوننق أولًا، ثم النوافذ
    render({ solid, cut: 0, rise: i === 1 ? clamp(e * 3 - 2) : i === 2 ? lift(grow) : 0, split: i < 2 ? 0 : i === 2 ? grow : 1, zone: i < 2 ? 0 : 1 - clamp(done * 3), open: clamp(done * 3 - 1.5),
      mat: on(3), tree: n => clamp(on(3) * 1.6 - n * .055), sun: NOON, flat: .85, up: cam[0], rot: cam[1] + turn, half: cam[2], ty: cam[3] });
  };
}
