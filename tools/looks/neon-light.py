# The owner's real logo as neon, lit like real light: every layer is a glass shape that is white in its middle and deep in color at its edge, and all of it blooms. Run from the repository's folder. Writes j, k, l
import re,subprocess,numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt,gaussian_filter,maximum_filter,minimum_filter,label
from skimage.morphology import skeletonize
s=open('app/ui/logo.svg').read(); d=re.search(r'id="w" d="([^"]+)"',s)[1]; x,y,w,h=map(float,re.search(r'viewBox="([^"]+)"',s)[1].split()); K=.5; P=500; X,Y,W,H=x-P,y-P,w+2*P,h+2*P
def raster(*u):
    b=''.join(f'<use xlink:href="#w" transform="translate({-dx} {dy})" fill="{c}" stroke="{c}" stroke-width="{sw}" stroke-linejoin="round"/>' for dx,dy,sw,c in u); open('/tmp/r.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{int(W*K)}" height="{int(H*K)}" viewBox="{X} {Y} {W} {H}"><defs><path id="w" d="{d}"/></defs><rect x="{X}" y="{Y}" width="{W}" height="{H}" fill="#fff"/>{b}</svg>'); subprocess.run(['rsvg-convert','/tmp/r.svg','-o','/tmp/r.png'],check=True); return 1-np.array(Image.open('/tmp/r.png').convert('L'))/255.
B,O='#000','#fff'; all5=lambda sw,c: [(42*i,40*i,sw,c) for i in range(5)]
front=raster((0,0,0,B)); mid=raster((84,80,0,B),(0,0,34,O)); back=raster((168,160,0,B),(84,80,34,O),(0,0,34,O)); ring=raster(*all5(134,B),*all5(66,O)); body=raster(*all5(134,B))
def depth(a,slope):  # 0 at the edge of a shape, 1 in its middle, however thick it is there
    m=a>.5; D=distance_transform_edt(m); sk=skeletonize(gaussian_filter(a,3)>.5)&(D>2); r=8; hi=maximum_filter(np.where(sk,D,-1e9),2*r+1); lo=minimum_filter(np.where(sk,D,1e9),2*r+1); k=sk&((hi-lo)/(2*r)<slope); L=label(k,np.ones((3,3)))[0]; n=np.bincount(L.ravel()); k&=n[L]>=10
    i=distance_transform_edt(~k,return_distances=False,return_indices=True); R=gaussian_filter(D[i[0],i[1]],7); return gaussian_filter(np.clip(D/np.maximum(R,1),0,1),2.2)*a
F=[(ring,depth(ring,.4)),(back,depth(back,.35)),(mid,depth(mid,.35)),(front,depth(front,.3))]
hx=lambda c: (np.array([int(c[i:i+2],16) for i in(1,3,5)])/255)**2.2
sm=lambda a,b,v: (lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
#        edge       color      near white
C=[('#d87a00','#ffc414','#fff0a0'),('#1a08b8','#3f22ff','#b9b0ff'),('#4c08b4','#8f28ff','#dcb8ff'),('#a8009c','#ff1fe0','#ffb4f8')]
def make(name,tint,white,deep,power,near,halo):
    # tint, white: from what depth each layer gets lighter, and turns white (ring, blue, purple, pink); over 1 = never. deep: how far the dark edge reaches in
    base=np.zeros((*body.shape,3)); base[:]=hx('#0b0120'); lit=np.zeros_like(base); own=np.zeros_like(base)
    for (a,f),(e,c,n),t,wh,dp,pw in zip(F,C,tint,white,deep,power):
        e,c,n=hx(e),hx(c),hx(n); v=e+(c-e)*sm(0,dp,f)[...,None]; v=v+(n-v)*(sm(t,wh,f)*.85)[...,None]; v=v+(1.0-v)*sm(wh-.09,wh+.10,f)[...,None]; base=base*(1-a[...,None])+v*a[...,None]; lit+=c*a[...,None]*pw   # only the pure color shines out, so the glow never turns pale
    G=lambda g: np.stack([gaussian_filter(lit[...,k],g) for k in range(3)],-1)
    glow=sum(G(g)*q for g,q in near); out=glow+G(130)*halo; a=body[...,None]; inside=base+(1-base)*np.clip(glow*.13,0,.5)
    m=out.max(-1,keepdims=True); al=1-np.exp(-1.5*m); outc=out/np.maximum(m,1e-4); al=al**.75
    alpha=np.maximum(a,al*(1-a)); rgb=inside*a+outc*(1-a); im=np.dstack([np.clip(rgb,0,1)**(1/2.2),alpha]); yy,xx=np.mgrid[:im.shape[0],:im.shape[1]]; e=np.minimum(np.minimum(xx,xx[:,::-1]),np.minimum(yy,yy[::-1])); im[...,3]*=sm(0,120,e)
    Image.fromarray((im*255+.5).astype(np.uint8)).resize((1314,782),1).save(f'app/ui/try/neon-{name}.webp',quality=90,alpha_quality=88)
near=[(8,.55),(24,.42),(60,.36)]
make('j',(.6,1.3,1.3,.52),(1.5,1.6,1.6,.88),(.4,.4,.4,.42),(1.5,.6,.7,.75),near,.6)      # pink letters with a thin white middle, the rest pure color
make('k',(.5,.55,.55,.55),(.90,.93,.93,.90),(.4,.4,.4,.42),(1.5,.7,.8,.75),near,.6)        # a thin white middle in every light
make('l',(.55,.6,.6,.62),(.92,.97,.97,.93),(.62,.7,.7,.78),(1.5,1.1,1.1,1.3),[(8,.6),(26,.55),(70,.6)],1.2)   # darker glass at the edges, and much more glow on the wall
