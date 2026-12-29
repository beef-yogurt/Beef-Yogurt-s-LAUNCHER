# Tops for the counter the player and the cases stand on. 2048 x 1024, repeat without a seam, cover 6 x 3 of the scene's units. Run from the repository's folder: writes app/ui/try/top-1..3.webp and the relief of 1
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import map_coordinates,gaussian_filter
W,H=2048,1024; r=np.random.default_rng(7); O='app/ui/try/'
hx=lambda c: np.array([int(c[i:i+2],16)/255 for i in(1,3,5)])**2.2
sm=lambda a,b,x: (lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
fy,fx=np.meshgrid(np.fft.fftfreq(H)*H,np.fft.fftfreq(W)*W/2,indexing='ij')
def noise(p,sx=1,sy=1,lo=0):  # made from waves that all fit the picture, so it repeats
    f=np.hypot(fx*sx,fy*sy); f[0,0]=1; a=1/f**p; a[f<lo]=0; a[0,0]=0; n=np.fft.ifft2(np.fft.fft2(r.normal(size=(H,W)))*a).real; return n/n.std()
at=lambda a,y,x: map_coordinates(a,[y%H,x%W],order=1,mode='wrap')
def ramp(v,*st): xs=[s[0] for s in st]; cs=np.array([hx(s[1]) for s in st]); return np.stack([np.interp(v,xs,cs[:,k]) for k in range(3)],-1)
save=lambda c,n: Image.fromarray((np.clip(c,0,1)**(1/2.2)*255+.5).astype(np.uint8)).save(O+n,quality=86)
yy,xx=np.mgrid[:H,:W].astype(float)
# 1: walnut boards, oiled
fine,mid,big=noise(1.0,9,.6,12),noise(1.5,7,1),noise(2.2,5,1.2); pore=noise(.4,30,.8,60); col=np.zeros((H,W,3)); rel=np.zeros((H,W)); n=7
edges=[round(H*i/n) for i in range(n+1)]
for i in range(n):
    s=slice(edges[i],edges[i+1]); h=edges[i+1]-edges[i]; cuts=sorted((r.uniform(.0,.35)*W+k*W/2)%W for k in range(2)); seg=((xx[s]-cuts[0])%W<(cuts[1]-cuts[0])%W).astype(int)
    for b in(0,1):
        oy,ox,t=r.uniform(0,H),r.uniform(0,W),r.normal()*.12; y,x=yy[s]*1.0+oy,xx[s]+ox; B,M,F,Q=(at(q,y,x) for q in(big,mid,fine,pore)); ring=.5+.5*np.sin((yy[s]-edges[i])/h*r.uniform(5,11)+B*3.2+M*.55); v=np.clip(.44+t+.30*(ring-.5)+.10*M+.07*F,0,1); c=ramp(v,(0,'#24120a'),(.35,'#4a2814'),(.62,'#6f4124'),(1,'#a06a3c')); c=c*(1-.28*sm(1.1,2.4,Q))[...,None]; m=seg==b; col[s][m]=c[m]; rel[s][m]=(-.25*sm(1.1,2.4,Q)+.05*F)[m]
    e=np.minimum(yy[s]-edges[i],edges[i+1]-1-yy[s]); j=np.minimum.reduce([np.minimum((xx[s]-q)%W,(q-xx[s])%W) for q in cuts]); g=1-sm(.5,2.6,np.minimum(e,j)); col[s]*=(1-.8*g)[...,None]; rel[s]-=g*2.2
save(col,'top-1.webp'); R=gaussian_filter(rel,.7,mode='wrap'); R=(R-R.min())/(R.max()-R.min()); Image.fromarray((R*255).astype(np.uint8)).resize((1024,512),1).save(O+'top-1-bump.webp',quality=84)
# 2: black marble with violet clouds and gold veins
c1,c2,w1,w2,v1,v2,v3=noise(2.1),noise(1.7),noise(2.3),noise(2.3),noise(2.9,1,1,2),noise(2.8,1,1,3),noise(2.7,1,1,4); w=lambda a,k: at(a,yy+w1*k,xx+w2*k); cl=w(c1,50)+.35*c2
m=ramp(.5+cl*.17,(0,'#07050b'),(.4,'#120b1c'),(.65,'#23143a'),(.85,'#3b2360'),(1,'#5a3a8a')); a=np.abs(w(v1,70)); b=np.abs(w(v2,45)+.15); d=np.abs(w(v3,30)-.4); mask=sm(-.2,1.1,w(c2,40))
haze=np.exp(-(a/.20)**2)*mask*.10; m=m+(hx('#b9a4e8')-m)*haze[...,None]; k=(1-sm(.006,.022+.03*mask,a))*sm(-.5,.7,cl+.5); m=m+(ramp(.5+.3*v3,(0,'#8a5a14'),(.5,'#e0a93c'),(1,'#ffe39a'))-m)*k[...,None]; k=(1-sm(.003,.018,b))*sm(.1,1.2,-cl+.5)*.7; m=m+(hx('#d9ccff')-m)*k[...,None]; k=(1-sm(.002,.014,d))*mask*.6; m=m+(hx('#f2c65a')-m)*k[...,None]; save(m,'top-2.webp')
# 3: terrazzo with chips in the colors of the owner's banner
S=2; im=Image.new('RGB',(W*S,H*S),'#efe5d3'); dr=ImageDraw.Draw(im); C=['#06b87a','#ffb300','#f4511e','#d6068e','#5b06e0','#3202f5','#ffffff','#2a1c3a','#c9b79a']; P=[.13,.13,.11,.14,.15,.06,.12,.07,.09]; grid={}
def free(x,y,q):
    for gx in range(-3,4):
        for gy in range(-3,4):
            for X,Y,Q in grid.get((int(x//60+gx)%round(W/60+.49),int(y//60+gy)%round(H/60+.49)),()):
                dx=abs(x-X); dy=abs(y-Y); dx=min(dx,W-dx); dy=min(dy,H-dy)
                if dx*dx+dy*dy<(q+Q+3)**2: return False
    return True
for size,count in ((34,150),(22,700),(12,2600),(6,7000),(3,9000)):
    for _ in range(count):
        q=size*r.uniform(.65,1.2); x,y=r.uniform(0,W),r.uniform(0,H)
        if size>3 and not free(x,y,q): continue
        if size>3: grid.setdefault((int(x//60)%round(W/60+.49),int(y//60)%round(H/60+.49)),[]).append((x,y,q))
        k=r.integers(5,9); an=np.sort(r.uniform(0,2*np.pi,k)); rr=q*r.uniform(.72,1.08,k); st=r.uniform(.65,1); th=r.uniform(0,np.pi); px,py=np.cos(an)*rr,np.sin(an)*rr*st; px,py=px*np.cos(th)-py*np.sin(th),px*np.sin(th)+py*np.cos(th); c=C[r.choice(len(C),p=P)]; f=r.uniform(.86,1.08); c=tuple(int(min(255,int(c[i:i+2],16)*f)) for i in(1,3,5))
        for ox in(-W,0,W):
            for oy in(-H,0,H):
                if -80<x+ox<W+80 and -80<y+oy<H+80: dr.polygon([((x+ox+a)*S,(y+oy+b)*S) for a,b in zip(px,py)],fill=c)
t=np.array(im.resize((W,H),1)).astype(float)/255; t=t**2.2*(1+.035*noise(1.2)+.02*noise(.3))[...,None]; save(t,'top-3.webp')
