const {chromium}=require('playwright'),fs=require('fs'),B=3;
const LOGO='M0 0h51v342H0zM75 8h301L75 324zM91 342 381 28v314zM395 342V22l1005 320zM440 8h992v324z';
const AF=fs.readFileSync(__dirname+'/../afterline/brand/logo.svg','utf8').match(/d="([^"]+)"/)[1],MK=fs.readFileSync(__dirname+'/../afterline/brand/mark.svg','utf8').match(/d="([^"]+)"/)[1];
// ألوان هوية أطوار: طيني، أصفر، أزرق، أخضر. لكل كرت لون، ونافذة بلون ثاني، وكتابة فاتحة على الغامق
const CARD=['#b4532f','#e5aa3a','#839fba','#225f36'],WIN=['#e5aa3a','#b4532f','#e5aa3a','#e5aa3a'],TXT=['#f1eee6','#1e1613','#1e1613','#f1eee6'];
// مثلثات الشعار الأربعة، لكل معماري واحد
const TRI=[['M75 8h301L75 324z',75,8,301,316],['M91 342 381 28v314z',91,28,290,314],['M440 8h992v324z',440,8,992,324],['M395 342V22l1005 320z',395,22,1005,320]];
const NZ=(w,h)=>`<svg x="${-B}" y="${-B}" width="${w+2*B}" height="${h+2*B}" viewBox="0 0 ${w+2*B} ${h+2*B}"><image href="data:image/png;base64,${fs.readFileSync(__dirname+'/noise.png','base64')}" width="96" height="96"/></svg>`;
const t=(x,y,s,c,v,o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" ${o}>${v}</text>`;
const R='direction="rtl" text-anchor="start"',L='direction="ltr" text-anchor="start"',LE='direction="ltr" text-anchor="end"';
const page=(w,h,bg,body)=>`<svg class="p" viewBox="${-B} ${-B} ${w+2*B} ${h+2*B}" style="width:${w+2*B}mm;height:${h+2*B}mm"><rect x="${-B}" y="${-B}" width="${w+2*B}" height="${h+2*B}" fill="${bg}"/>${body}</svg>`;
const T='#1e1613',K='#1d1613';
// أطوار 50×90: أربعة وجوه بأربعة ألوان وظهر واحد
const atFront=i=>{const c=TXT[i],[d,x,y,w,h]=TRI[i],k=i<2?23/h:36/w,q=' style="font-weight:400"';return page(50,90,CARD[i],`<path class="win" transform="translate(${43-w*k} ${60-h*k}) scale(${k}) translate(${-x} ${-y})" d="${d}" fill="${WIN[i]}"/>${NZ(50,90)}<path transform="translate(7 7) scale(${15/1432})" d="${LOGO}" fill="${c}"/>
${t(43,24,4.3,c,'الاسم الكامل',R)}${t(43,29.2,2.6,c,'المسمى الوظيفي',R+q)}
${t(43,73.6,2.5,c,'05X XXX XXXX',LE+q)}${t(43,78.3,2.5,c,'name@example.com',LE+q)}${t(43,83,2.5,c,'@instagram',LE+q)}`)};
// الظهر واحد لكل الكروت: رمادي، والشعار كامل وكل مثلث بلون من الهوية
const atBack=()=>page(50,90,'#b5b2aa',`<g transform="translate(25 45) rotate(-90) scale(${60/1432}) translate(-716 -171)"><path d="M0 0h51v342H0z" fill="${K}"/>${TRI.map((q,n)=>`<path d="${q[0]}" fill="${CARD[n]}"/>`).join('')}</g>${NZ(50,90)}`);
// ما بعد الخط 90×50: خط برتقالي يدخل من الحافة ويصير هو الشعار، والبيانات تحته
const s=36/701,mx=90-7-36,ly=19;
const afFront=page(90,50,'#dddcd7',`${NZ(90,50)}<rect x="${-B}" y="${ly}" width="${mx+B+.02}" height="${14*s}" fill="#ff4d12"/><path transform="translate(${mx-1040*s} ${ly-138*s}) scale(${s})" d="${MK}" fill="#151515"/>
${t(83,31,4.3,'#151515','الاسم الكامل',R)}${t(83,35.9,2.5,'#151515','المسمى الوظيفي',R)}
${t(7,34.5,2.35,'#151515','05X XXX XXXX',L)}${t(7,39,2.35,'#151515','name@example.com',L)}${t(7,43.5,2.35,'#151515','@instagram',L)}`);
const k=64/1740,bx=90-7-64,by=29;
const afBack=page(90,50,'#141414',`${NZ(90,50)}<rect x="${-B}" y="${by}" width="${bx+B+.02}" height="${14*k}" fill="#ff4d12"/><path transform="translate(${bx} ${by-138*k}) scale(${k})" d="${AF}" fill="#ffffff"/>${t(83,39,2.9,'#ffffff','ما بعد الخط',R)}`);
const html=(w,h,ps)=>`<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400&display=swap"><style>@page{size:${w+6}mm ${h+6}mm;margin:0}*{margin:0}svg{display:block;break-after:page}svg:last-child{break-after:auto}text{font-family:Alexandria;font-weight:300}</style>${ps.join('')}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:4});
for(const [n,w,h,ps] of [['atwar',50,90,[0,1,2,3].flatMap(i=>[atFront(i),atBack(i)])],['afterline',90,50,[afFront,afBack]]]){await p.setContent(html(w,h,ps),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);console.log(n,await p.evaluate(()=>document.fonts.check('300 20px Alexandria','ا')));await p.pdf({path:n+'-rgb.pdf',preferCSSPageSize:true,printBackground:true});
 await p.evaluate(()=>{document.body.insertAdjacentHTML('beforeend','<svg style="position:absolute;width:0;height:0"><filter id="in" x="-20%" y="-20%" width="140%" height="140%"><feOffset dx="0" dy=".35" in="SourceAlpha" result="o"/><feGaussianBlur in="o" stdDeviation=".3" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="s"/><feFlood flood-color="#000" flood-opacity=".6"/><feComposite in2="s" operator="in" result="f"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="f"/></feMerge></filter></svg>');document.querySelectorAll('.win').forEach(e=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');e.replaceWith(g);g.append(e);g.setAttribute('filter','url(#in)')})});
 const v=await p.$$('svg.p');for(let i=0;i<v.length;i++){const r=await v[i].boundingBox(),m=3*96/25.4;await p.screenshot({path:n+'-'+(i+1)+'.png',fullPage:true,clip:{x:r.x+m,y:r.y+m,width:r.width-2*m,height:r.height-2*m}})}}
await b.close()})();
