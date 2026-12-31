# The "Early access" sticker, a torn strip of warning tape (the owner's pick, 31 December 2026): python3 tools/looks/tape.py
import os; import numpy as np
from PIL import Image,ImageDraw,ImageFont
from fontTools.ttLib import TTFont
from scipy.ndimage import gaussian_filter,map_coordinates,zoom
HERE=os.path.dirname(os.path.abspath(__file__))+'/../../'; t_=TTFont(HERE+'app/ui/fonts/barlow-condensed.woff2'); t_.flavor=None; t_.save('/tmp/bc.ttf')
W,H=860,640; F=lambda n: ImageFont.truetype('/tmp/bc.ttf',n)
def fit(t,w):
    n=40
    while F(n+4).getlength(t)<w: n+=4
    return F(n)
def finish(s,out,seed,cre,bub,fold):
    r=np.random.default_rng(seed); yy,xx=np.mgrid[:H,:W].astype(float); p=np.array(s).astype(float)
    nz=lambda c: zoom(r.normal(size=(H//c+4,W//c+4)),c,order=3)[c:c+H,c:c+W]; h=nz(150)*7+nz(60)*1.2
    for ax,ay,ang,ht,wd,ln in cre:
        u=(xx-ax)*np.cos(ang)+(yy-ay)*np.sin(ang); v=-(xx-ax)*np.sin(ang)+(yy-ay)*np.cos(ang)+8*np.sin(u/45); h+=ht*np.exp(-np.abs(v)/wd)*np.exp(-(u/ln)**4)
    for ax,ay,rr in bub: q=np.hypot(xx-ax,(yy-ay)*1.15)/rr; h+=8*np.sqrt(np.clip(1-q*q,0,1))
    h=gaussian_filter(h,1.6); gy,gx=np.gradient(h); n=np.stack([-gx,-gy,np.ones_like(h)*1.5],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); l=np.array([-.5,-.62,.6]); l/=np.linalg.norm(l); dif=(n*l).sum(-1)/l[2]; hv=np.array([-.27,-.34,.9]); hv/=np.linalg.norm(hv); sp=np.clip((n*hv).sum(-1),0,1)**60
    p[...,:3]=p[...,:3]*np.clip(.35+.65*dif,.45,1.25)[...,None]+((sp-.05).clip(0)*60)[...,None]; al=p[...,3]/255
    if fold:
        nx,ny,e=fold; k=xx*nx+yy*ny; f=k>e; mx=2*(e-k)*nx+xx; my=2*(e-k)*ny+yy; fl=map_coordinates(al,[my,mx],order=1)*(~f); d=e-k; al=np.where(f,0,al); sh=gaussian_filter(np.roll(fl,(-3,-5),(0,1)),9)*.55*(~f); p[...,:3]*=(1-sh*(1-fl))[...,None]; t=248-70*np.exp(-d/14)-22*np.clip(d/110,0,1)+16*np.exp(-((d-34)/16)**2); p[...,:3]=p[...,:3]*(1-fl[...,None])+np.stack([t,t*.985,t*.95],-1)*fl[...,None]; al=np.maximum(al,fl)
    sd=gaussian_filter(np.roll(al,(9,7),(0,1)),9)*.6; o=al+sd*(1-al); rgb=p[...,:3]*(al/np.maximum(o,1e-3))[...,None]
    Image.fromarray(np.dstack([rgb,o*255]).clip(0,255).astype(np.uint8)).resize((688,512),1).save(out,optimize=True)
new=lambda: (lambda s:(s,ImageDraw.Draw(s)))(Image.new('RGBA',(W*2,H*2)))
small=lambda s:s.resize((W,H),Image.LANCZOS)
# C: a torn strip of warning tape
s,d=new(); y0,y1=360,920; r=np.random.default_rng(2); side=lambda x,q:[(x+r.uniform(-26,26),y) for y in np.linspace(y0,y1,17)[::q]]
P=[(40,y0)]; L=side(60,-1); Q=side(W*2-60,1); poly=Q+L; m=Image.new('L',s.size); ImageDraw.Draw(m).polygon(poly,fill=255); b=Image.new('RGBA',s.size,(255,198,20,255)); g=ImageDraw.Draw(b)
for k in range(-3,24):
    for a,z in((y0,y0+92),(y1-92,y1)): x=k*96; g.polygon([(x+92,a),(x+140,a),(x+48,z),(x,z)],fill=(24,22,20,255))
f=fit('EARLY ACCESS',W*2-230); g.text((W,(y0+y1)//2),'EARLY ACCESS',font=f,fill=(24,22,20,255),anchor='mm'); s=Image.composite(b,Image.new('RGBA',s.size),m)
finish(small(s),HERE+'art/early-access-tape.png',9,[(250,300,1.45,13,7,150),(600,330,1.75,14,7,150),(430,240,.2,8,6,170)],[(330,410,16)],None)
