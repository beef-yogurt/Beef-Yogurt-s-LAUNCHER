# The two disc pictures of Two Tap, out of the game's own pictures. Battle Royale: the man on the left, parachutes on the right. Survive: the man on the right, zombies on the left.
# Run from the repository's folder, needs opencv: writes art/tt-disc-royale.jpg and art/tt-disc-survive.jpg
import cv2,numpy as np
S=1024; rd=lambda n: cv2.imread(f'art/{n}.jpg')
def cut(im,box,sure,no):  # the man alone: box around him, and lines that surely lie on him
    m=np.full(im.shape[:2],cv2.GC_BGD,np.uint8); x,y,X,Y=box; m[y:Y,x:X]=cv2.GC_PR_BGD
    for a,b,w in sure: cv2.line(m,a,b,cv2.GC_PR_FGD,w*2); 
    for a,b,w in sure: cv2.line(m,a,b,cv2.GC_FGD,w)
    for q in no: cv2.fillPoly(m,[np.array(q)],cv2.GC_BGD)
    cv2.grabCut(im,m,None,np.zeros((1,65)),np.zeros((1,65)),8,cv2.GC_INIT_WITH_MASK); k=((m==1)|(m==3)).astype(np.uint8)
    n,l,st,_=cv2.connectedComponentsWithStats(k); k=(l==1+st[1:,4].argmax()).astype(np.uint8)*255; k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)); return cv2.GaussianBlur(cv2.erode(k,np.ones((2,2),np.uint8)),(0,0),.9)/255.
def paste(bg,im,a,s,tx,ty):  # his picture scaled by s, with its own 0,0 at tx,ty
    M=np.float32([[s,0,tx],[0,s,ty]]); f=lambda q: cv2.warpAffine(q,M,(S,S),flags=cv2.INTER_CUBIC); k=np.clip(f(a.astype(np.float32)),0,1)[...,None]; return np.clip(bg*(1-k)+f(im.astype(np.float32))*k,0,255)
crop=lambda im,x,w: cv2.resize(im[:,int(x):int(x+w)],(S,S),interpolation=cv2.INTER_CUBIC).astype(np.float32)
u=1280/900
P=lambda *q: tuple(int(v*u) for v in q)
br,ch,su=rd('tt3-battle-royale'),rd('tt3-chute'),rd('tt3-survive')
man=[(P(603,105),P(603,150),40),(P(600,170),P(600,290),75),(P(590,310),P(572,485),30),(P(622,310),P(637,485),30),(P(540,240),P(690,292),7),(P(548,195),P(560,262),16),(P(648,200),P(645,275),16)]
a=cut(br,(*P(515,88),*P(715,506)),man,[[P(505,281),P(560,281),P(560,325),P(505,325)],[P(609,335),P(592,510),P(626,510)],[P(652,304),P(720,304),P(720,340),P(656,340)]]); bg=crop(ch,53*u,720); s=1.38; cv2.imwrite('/tmp/ca.png',(a*255).astype(np.uint8))
cv2.imwrite('art/tt-disc-royale.jpg',paste(bg,br,a,s,.205*S-600*u*s,.2*S-95*u*s),[1,88])
sm=[((x0,y0),(x1,y1),w) for (x0,y0),(x1,y1),w in [(P(603,112),P(603,150),36),(P(595,195),P(595,290),70),(P(590,320),P(568,490),28),(P(620,320),P(637,490),28),(P(540,240),P(700,296),6),(P(545,200),P(550,250),16),(P(645,200),P(645,270),14)]]
a=cut(su,(*P(515,92),*P(712,506)),sm,[[P(608,345),P(590,510),P(624,510)],[P(657,310),P(712,310),P(712,506),P(664,506)]]); cv2.imwrite('/tmp/cb.png',(a*255).astype(np.uint8))
b=su.astype(np.float32); l,r=int(512*u),int(664*u); L=b[:,l-24:l].mean(1); Q=cv2.GaussianBlur(b[:,l-190:l],(0,0),1)  # what was behind him: the fog and the road beside him, blended across
t=np.linspace(0,1,r-l)[None,:,None]; W=b[:,l-(r-l):l][:,::-1]; k=np.clip((r-l-np.arange(r-l))/40,0,1)[None,:,None]; hold=b[:,l:r].copy(); near=np.repeat(b[:,r:r+3].mean(1,keepdims=True),r-l,1); near=cv2.GaussianBlur(near,(1,9),0); fill=W*k+near*(1-k); bb=b.copy(); bb[:,l:r]=fill
flip=bb[:,::-1]; bg=crop(flip,(130-108)*u,720); fa,fi=a[:,::-1],su[:,::-1]; s=1.38
cv2.imwrite('art/tt-disc-survive.jpg',paste(bg,fi,fa,s,.8*S-(900-597)*u*s,.2*S-95*u*s),[1,88])
