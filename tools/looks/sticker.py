# A slapped-on sticker with two words, like "Coming soon": python3 tools/looks/sticker.py EARLY ACCESS early-access-sticker.png
import os,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from fontTools.ttLib import TTFont
from scipy.ndimage import gaussian_filter,map_coordinates,zoom
L=os.path.dirname(os.path.abspath(__file__))+'/../../'
f=TTFont(L+'app/ui/fonts/barlow-condensed.woff2'); f.flavor=None; f.save('/tmp/bc.ttf')
W,H=860,640; r=np.random.default_rng(4); yy,xx=np.mgrid[:H,:W].astype(float); s=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(s); B=[60,70,W-60,H-70]; d.rounded_rectangle(B,46,fill=(250,248,240,255)); d.rounded_rectangle([B[0]+20,B[1]+20,B[2]-20,B[3]-20],32,fill=(232,24,38,255))
def fit(t,w):
    n=50
    while ImageFont.truetype('/tmp/bc.ttf',n+4).getlength(t)<w: n+=4
    return ImageFont.truetype('/tmp/bc.ttf',n)
top,bottom,out_=sys.argv[1:4]; a,z=fit(top,W-300),fit(bottom,W-385); d.text((W/2,H/2-88),top,font=a,fill=(255,255,255,255),anchor='mm'); d.text((W/2-68,H/2+112),bottom,font=z,fill=(255,255,255,255),anchor='mm')
p=np.array(s).astype(float)
nz=lambda cell: zoom(r.normal(size=(H//cell+4,W//cell+4)),cell,order=3)[cell:cell+H,cell:cell+W]
h=nz(150)*7+nz(60)*1.2
for ax,ay,ang,ht,wd,ln in((300,150,1.15,15,7,190),(690,400,1.95,17,7,230),(470,120,.35,10,6,150),(170,450,-.5,12,6,130)):  # creases from being stuck on in a hurry
    u=(xx-ax)*np.cos(ang)+(yy-ay)*np.sin(ang); v=-(xx-ax)*np.sin(ang)+(yy-ay)*np.cos(ang); v=v+8*np.sin(u/45); h+=ht*np.exp(-np.abs(v)/wd)*np.exp(-(u/ln)**4)
for ax,ay,rr in((700,150,30),(330,520,24),(745,205,15),(150,330,18)): q=np.hypot(xx-ax,(yy-ay)*1.15)/rr; h+=8*np.sqrt(np.clip(1-q*q,0,1))
h=gaussian_filter(h,1.6); gy,gx=np.gradient(h); n=np.stack([-gx,-gy,np.ones_like(h)*1.5],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); l=np.array([-.5,-.62,.6]); l/=np.linalg.norm(l); dif=(n*l).sum(-1)/l[2]; hv=np.array([-.27,-.34,.9]); hv/=np.linalg.norm(hv); sp=np.clip((n*hv).sum(-1),0,1)**60
p[...,:3]=p[...,:3]*np.clip(.35+.65*dif,.45,1.25)[...,None]+((sp-.05).clip(0)*70)[...,None]
# the corner that did not stick: folded back, showing the white underside
nx,ny=.80,.60; k=(xx*nx+yy*ny); e=(B[2]*nx+B[3]*ny)-112; al=p[...,3]/255; fold=k>e; mx=2*(e-k)*nx+xx; my=2*(e-k)*ny+yy; flap=map_coordinates(al,[my,mx],order=1)*(~fold); dist=(e-k)
al=np.where(fold,0,al); sh=gaussian_filter(np.roll(flap,(-3,-5),(0,1)),9)*.55*(~fold); p[...,:3]*=(1-sh*(1-flap))[...,None]; tone=(248-70*np.exp(-dist/14)-22*np.clip(dist/110,0,1)+16*np.exp(-((dist-34)/16)**2)); p[...,:3]=p[...,:3]*(1-flap[...,None])+np.stack([tone,tone*.985,tone*.95],-1)*flap[...,None]; al=np.maximum(al,flap)
sd=gaussian_filter(np.roll(al,(9,7),(0,1)),9)*.6; out=al+sd*(1-al); rgb=p[...,:3]*(al/np.maximum(out,1e-3))[...,None]
Image.fromarray(np.dstack([rgb,out*255]).clip(0,255).astype(np.uint8)).resize((688,512),1).save(L+'art/'+out_,optimize=True)
