# ألوان الطباعة: كل لون في الملف يقابله خليط CMYK ثابت؛ النصوص أسود K فقط عشان تطلع حادّة
import pikepdf,re
M={'b5b2aa':(.0,.02,.07,.32),'1d1613':(.4,.45,.45,1),'1e1613':(0,0,0,1),'c4623b':(.05,.66,.82,.12),'e5aa3a':(0,.30,.86,.05),'839fba':(.50,.24,.10,.08),'3a8553':(.74,.16,.80,.20),'f1eee6':(0,0,0,0),'dddcd7':(0,0,.03,.14),'141414':(.5,.4,.4,1),'151515':(0,0,0,1),'ff4d12':(0,.82,1,0),'ffffff':(0,0,0,0)}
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
    import numpy as np
    for o in d.objects:
        if isinstance(o,pikepdf.Stream) and o.get('/Subtype')=='/Image' and o.get('/ColorSpace')=='/DeviceRGB':
            a=np.frombuffer(o.read_bytes(),np.uint8).reshape(-1,3).astype(int);k=a.max(1);m=255-a-(255-k)[:,None]
            o.write(np.column_stack([m*255//np.maximum(k,1)[:,None],255-k]).astype(np.uint8).tobytes());o.ColorSpace=pikepdf.Name('/DeviceCMYK')
            for x in('/DecodeParms',):
                if x in o:del o[x]
    d.save(n+'-business-cards.pdf');print(n,len(d.pages),'%.1f×%.1f mm'%(w/mm,h/mm),len(seen),'colours')
