# ألوان الطباعة: كل لون في الملف يقابله خليط CMYK ثابت؛ النصوص أسود K فقط عشان تطلع حادّة
import pikepdf,re
M={'b5b2aa':(.0,.02,.07,.32),'1d1613':(.4,.45,.45,1),'1e1613':(0,0,0,1),'c9473f':(.12,.86,.80,.03),'dfa23f':(.08,.38,.88,.02),'5b95c0':(.66,.30,.08,.02),'4f9140':(.72,.20,.95,.08),'dddcd7':(0,0,.03,.14),'141414':(.5,.4,.4,1),'151515':(0,0,0,1),'ff4d12':(0,.82,1,0),'ffffff':(0,0,0,0)}
mm=72/25.4
for n in('atwar','afterline'):
    d=pikepdf.open(n+'-rgb.pdf');seen=set()
    def conv(o):
        out=[]
        for ops,op in pikepdf.parse_content_stream(o):
            if str(op) in('rg','RG'):
                h=''.join('%02x'%round(float(v)*255) for v in ops)
                if h in M:seen.add(h);out.append((list(map(lambda v:pikepdf.Object.parse(str(v).encode()),M[h])),pikepdf.Operator('k' if str(op)=='rg' else 'K')));continue
                if h!='000000':print('unmapped',n,h)
            out.append((ops,op))
        return pikepdf.unparse_content_stream(out)
    for p in d.pages:
        p.Contents=d.make_stream(conv(p))
        for x in (p.Resources.get('/XObject') or {}).values():
            if x.get('/Subtype')=='/Form':x.write(conv(x))
        H=float(p.MediaBox[3]);w,h=(56*mm,96*mm) if n=='atwar' else (96*mm,56*mm);b=3*mm;y=H-h;p.MediaBox=p.CropBox=p.BleedBox=[0,y,w,H];p.TrimBox=[b,y+b,w-b,H-b]
    d.save(n+'-business-cards.pdf');print(n,len(d.pages),'%.1f×%.1f mm'%(w/mm,h/mm),len(seen),'colours')
