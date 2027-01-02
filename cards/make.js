const {chromium}=require('playwright'),fs=require('fs'),B=3;
const LOGO='M0 0h51v342H0zM75 8h301L75 324zM91 342 381 28v314zM395 342V22l1005 320zM440 8h992v324z';
const AF=fs.readFileSync(__dirname+'/../afterline/brand/logo.svg','utf8').match(/d="([^"]+)"/)[1],MK=fs.readFileSync(__dirname+'/../afterline/brand/mark.svg','utf8').match(/d="([^"]+)"/)[1];
const TINT=['#e8362b','#ffb000','#1e82e6','#1fa845'];
const t=(x,y,s,c,v,o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" ${o}>${v}</text>`;
const R='direction="rtl" text-anchor="start"',L='direction="ltr" text-anchor="start"',LE='direction="ltr" text-anchor="end"';
const page=(w,h,bg,body)=>`<svg class="p" viewBox="${-B} ${-B} ${w+2*B} ${h+2*B}" style="width:${w+2*B}mm;height:${h+2*B}mm"><rect x="${-B}" y="${-B}" width="${w+2*B}" height="${h+2*B}" fill="${bg}"/>${body}</svg>`;
const T='#1e1613',K='#1d1613';
// أطوار 50×90: كل كرت ربع الشعار، والأربعة جنب بعض يكملونه
const atFront=i=>page(50,90,TINT[i],`<rect x="${-B}" y="${-B}" width="${B+3}" height="96" fill="#b5b2aa"/>
<path transform="translate(23 8) scale(${20/1432})" d="${LOGO}" fill="${T}"/>
${t(43,46,4.3,T,'الاسم الكامل',R)}${t(43,51,2.5,T,'المسمى الوظيفي',R+' opacity="1"'+' style="font-weight:400"')}
<rect x="23" y="56.4" width="20" height=".15" fill="${T}"/>
${t(43,72.6,2.35,T,'05X XXX XXXX',LE+' style="font-weight:400"')}${t(43,77.1,2.35,T,'name@example.com',LE+' style="font-weight:400"')}${t(43,81.6,2.35,T,'@instagram',LE+' style="font-weight:400"')}`);
const atBack=i=>page(50,90,TINT[i],`<clipPath id="c${i}"><rect x="${-B}" y="${-B}" width="56" height="96"/></clipPath><g clip-path="url(#c${i})"><path transform="translate(${8-50*i} 23) scale(${184/1432})" d="${LOGO}" fill="${K}"/></g>`);
// ما بعد الخط 90×50: خط برتقالي يدخل من الحافة ويصير هو الشعار، والبيانات تحته
const s=36/701,mx=90-7-36,ly=19;
const afFront=page(90,50,'#dddcd7',`<rect x="${-B}" y="${ly}" width="${mx+B+.02}" height="${14*s}" fill="#ff4d12"/><path transform="translate(${mx-1040*s} ${ly-138*s}) scale(${s})" d="${MK}" fill="#151515"/>
${t(83,31,4.3,'#151515','الاسم الكامل',R)}${t(83,35.9,2.5,'#151515','المسمى الوظيفي',R)}
${t(7,34.5,2.35,'#151515','05X XXX XXXX',L)}${t(7,39,2.35,'#151515','name@example.com',L)}${t(7,43.5,2.35,'#151515','@instagram',L)}`);
const k=64/1740,bx=90-7-64,by=29;
const afBack=page(90,50,'#141414',`<rect x="${-B}" y="${by}" width="${bx+B+.02}" height="${14*k}" fill="#ff4d12"/><path transform="translate(${bx} ${by-138*k}) scale(${k})" d="${AF}" fill="#ffffff"/>${t(83,39,2.9,'#ffffff','ما بعد الخط',R)}`);
const html=(w,h,ps)=>`<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400&display=swap"><style>@page{size:${w+6}mm ${h+6}mm;margin:0}*{margin:0}svg{display:block;break-after:page}svg:last-child{break-after:auto}text{font-family:Alexandria;font-weight:300}</style>${ps.join('')}`;
(async()=>{const b=await chromium.launch(),p=await b.newPage();
for(const [n,w,h,ps] of [['atwar',50,90,[0,1,2,3].flatMap(i=>[atFront(i),atBack(i)])],['afterline',90,50,[afFront,afBack]]]){await p.setContent(html(w,h,ps),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);console.log(n,await p.evaluate(()=>document.fonts.check('300 20px Alexandria','ا')));await p.pdf({path:n+'-rgb.pdf',preferCSSPageSize:true,printBackground:true})}
await b.close()})();
