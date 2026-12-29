# The owner's original logo made of real neon tubes: one yellow tube round the outside and one tube along the edge of each of its three purples. Run from the repository's folder. Writes p, q, r
import re,subprocess,numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt,gaussian_filter,label
s=open('app/ui/logo.svg').read(); d=re.search(r'id="w" d="([^"]+)"',s)[1]; x,y,w,h=map(float,re.search(r'viewBox="([^"]+)"',s)[1].split()); K=.5; P=500; X,Y,W,H=x-P,y-P,w+2*P,h+2*P
def raster(*u):
    b=''.join(f'<use xlink:href="#w" transform="translate({-dx} {dy})" fill="#000" stroke="#000" stroke-width="{sw}" stroke-linejoin="round"/>' for dx,dy,sw in u); open('/tmp/r.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{int(W*K)}" height="{int(H*K)}" viewBox="{X} {Y} {W} {H}"><defs><path id="w" d="{d}"/></defs><rect x="{X}" y="{Y}" width="{W}" height="{H}" fill="#fff"/>{b}</svg>'); subprocess.run(['rsvg-convert','/tmp/r.svg','-o','/tmp/r.png'],check=True); return np.array(Image.open('/tmp/r.png').convert('L'))<128
hx=lambda c: (np.array([int(c[i:i+2],16) for i in(1,3,5)])/255)**2.2
sm=lambda a,b,v: (lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
smooth=lambda m,g: gaussian_filter(m.astype(float),g)>.5     # glass bends in curves, not in corners
front,mid,back=raster((0,0,0)),raster((84,80,0)),raster((168,160,0)); outer=raster(*[(42*i,40*i,146) for i in range(5)])
out=lambda m: distance_transform_edt(~m)/K                    # how far outside a shape, in the logo's own units
def edge(m): return m & (distance_transform_edt(m)<1.5)
def line(m,keep=None,short=0):
    e=edge(m); e=e if keep is None else e&keep
    if short: L,n=label(e,np.ones((3,3))); c=np.bincount(L.ravel()); e&=c[L]*1/K>short
    return e
F,M,B=smooth(front,5),smooth(mid,5),smooth(back,5); GAP=50
tubes=[(line(smooth(outer,7)),'yellow'),(line(B,(out(F)>GAP)&(out(M)>GAP),260),'blue'),(line(M,out(F)>GAP,260),'violet'),(line(F),'pink')]
#            glass at its edge, the gas, light next to the white
COL={'yellow':('#b86400','#ffc200','#ffe978'),'blue':('#1206b0','#3a1fff','#5a45ff'),'violet':('#5a08b4','#a02bff','#b65cff'),'pink':('#a80078','#ff22b8','#ff7ddb')}
def make(name,r,white,board=None,haze=0,glow=((7,.62),(20,.34),(60,.13))):
    shape=(*F.shape,3); rgb=np.zeros(shape); a=np.zeros(F.shape); lit=np.zeros(shape)
    if board: # a dark board behind the tubes, cut to the shape of the logo
        a=sm(-3,1,gaussian_filter(outer.astype(float),1)*6-4)*board; rgb[:]=hx('#0d0320')
    if haze:
        for m,c in ((back,'blue'),(mid,'violet'),(front,'pink')): v=gaussian_filter(m.astype(float),1.2); rgb=rgb*(1-v[...,None])+hx(COL[c][1])*haze*v[...,None]+hx('#0d0320')*(1-haze)*.6*v[...,None]
    for e,c in tubes:
        q=distance_transform_edt(~e)/K; g,mn,lt=map(hx,COL[c]); t=q/r; wt=white*(.62 if c in('blue','violet') else 1); dark=(1-sm(1.0,1.7,t))*.55; rgb*=(1-dark*.6)[...,None]   # a thin shadow so tubes that pass close stay apart
        v=g+(mn-g)*(1-sm(.62,1,t))[...,None]; v=v+(lt-v)*(1-sm(wt,wt*2.3,t))[...,None]; v=v+(1-v)*(1-sm(wt*.75,wt*1.25,t))[...,None]; k=1-sm(.92,1.08,t); rgb=rgb*(1-k[...,None])+v*k[...,None]; a=np.maximum(a,k); lit+=mn*k[...,None]*(1.25 if c=='yellow' else 1.5 if c=='blue' else 1.2)
    G=lambda g: np.stack([gaussian_filter(lit[...,i],g) for i in range(3)],-1); o=sum(G(g)*q for g,q in glow); m=o.max(-1,keepdims=True); al=1-np.exp(-2.1*m); oc=o/np.maximum(m,1e-4); A=a[...,None]; al=np.clip(al,0,1)
    tube=np.clip(sum((1-sm(.92,1.08,distance_transform_edt(~e)/K/r)) for e,_ in tubes),0,1)[...,None]; lift=1-(1-rgb)*(1-np.clip(o*.55,0,.85)); rgb=np.where(tube>.5,rgb,lift)*1.0
    alpha=A+(1-A)*al; col=(rgb*A+oc*al*(1-A))/np.maximum(alpha,1e-4); im=np.dstack([np.clip(col,0,1)**(1/2.2),alpha]); yy,xx=np.mgrid[:im.shape[0],:im.shape[1]]; e=np.minimum(np.minimum(xx,xx[:,::-1]),np.minimum(yy,yy[::-1])); im[...,3]*=sm(0,120,e)
    Image.fromarray((np.clip(im,0,1)*255+.5).astype(np.uint8)).resize((1314,782),1).save(f'app/ui/try/neon-{name}.webp',quality=93,alpha_quality=92)
make('p',21,.24)                       # only the tubes, the wall shows through
make('q',27,.24,board=.94)             # thicker tubes on a dark board
make('r',21,.24,board=.94,haze=.34)    # and each layer softly lit in its own color
