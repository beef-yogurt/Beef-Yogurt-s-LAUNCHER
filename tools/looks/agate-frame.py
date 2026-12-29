# Cover frames cut from the same purple agate as the bookends: front, back and spine
import re,sys; src=open('/home/claude/geode/geode.py').read().split('def make(')[0]; exec(src)
def frame(name,w,h,sx,top,bot,seed,hole=True):
    r=np.random.default_rng(seed); sh=(h,w); y,x=np.mgrid[:h,:w].astype(float); wob=fbm(sh,170,r,4); w2=fbm(sh,50,r,3)
    if hole: e=np.stack([x/sx,(w-x)/sx,y/top,(h-y)/bot],-1); f=-np.log(np.exp(-e*5).sum(-1))/5
    else: f=np.minimum(y,h-y)/(h*.5)*.9
    f=f+wob*(.075 if hole else .13)+w2*.02; px=sx if hole else h*.5
    N,ed,tone,mid=crystals(sh,int(w*h/300) if hole else 900,r,np.ones(sh)*.17,.3,5); L=np.array([-.45,-.62,.64]); L/=np.linalg.norm(L); dif=np.clip((N*L).sum(-1),0,1); spec=np.clip((N*np.array([-.28,-.38,.88])).sum(-1),0,1)**38
    band=ramp([(-.2,'#3a332e'),(0,'#6e675c'),(.1,'#3a2a50'),(.2,'#16063c'),(.3,'#2c0f7b'),(.36,'#1c0650'),(.46,'#5a28d0'),(.52,'#b9a0ff'),(.56,'#6a35e0')],f)*(.86+.2*np.sin(f*70+wob*2))[...,None]
    cr=ramp([(.5,'#c9b2ff'),(.75,'#8a55f5'),(1,'#5a20d0')],f+.2*(tone-.5))*(.35+1.1*dif)[...,None]; cr=mix(cr,np.broadcast_to(hx('#2c0a90'),(*sh,3)),(1-sm(0,2.6,ed))*.75)+spec[...,None]*.7
    img=mix(band,cr,sm(.53,.57,f+w2*.015)); a=np.ones(sh)
    if hole:
        # crystals stick out into the picture, so the inner edge follows whole crystals
        P=f+ (tone-.5)*.3; ed_in=1-sm(.97,1.0,P); a=ed_in; sd=gaussian_filter(a,9); 
        out=np.dstack([np.clip(img,0,1)**(1/2.2)*255*a[...,None],np.maximum(a,sd*.75)*255]); out[...,:3]=np.where(a[...,None]>0,out[...,:3]/np.maximum(np.maximum(a,sd*.75),1e-3)[...,None],0)
    else: out=np.dstack([np.clip(img,0,1)**(1/2.2)*255,a*255])
    Image.fromarray(out.clip(0,255).astype(np.uint8)).save(f'/home/claude/launcher/app/ui/try/{name}.webp',quality=85)
frame('agate-front',1024,1441,92,215,92,5); frame('agate-back',1024,1441,62,62,62,8); frame('agate-spine',1441,126,0,0,0,9,False)
