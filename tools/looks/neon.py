import re,subprocess,numpy as np,io
from PIL import Image
from scipy.ndimage import convolve,gaussian_filter1d,distance_transform_edt
svg=open('app/ui/logo.svg').read(); d=re.search(r'id="w" d="([^"]+)"',svg)[1]; VB='-229 -804 4253 2127'; K=.4; X0,Y0=-229,-804; w,h=int(4253*K),int(2127*K)

G={'b':(118,"M0 -8C45 -30 74 -120 74 -185C74 -230 38 -230 36 -180L34 -38C34 -8 50 0 66 0C96 0 104 -34 100 -62C97 -86 84 -98 72 -90C82 -70 104 -52 118 -50"),
'e':(100,"M0 -42C30 -46 64 -58 64 -82C64 -106 20 -106 20 -50C20 -12 38 0 56 0C76 0 90 -20 100 -42"),
'f':(95,"M0 -42C38 -72 76 -130 78 -182C79 -228 44 -232 40 -180L30 0M10 -98C34 -104 62 -106 90 -102"),
'y':(118,"M0 -62C6 -92 26 -106 28 -76C30 -46 22 0 54 0C80 0 90 -44 92 -98L88 52C85 112 38 116 38 82C38 46 92 22 118 -30"),
'o':(112,"M0 -30C14 -70 36 -99 58 -99C18 -99 12 0 56 0C100 0 98 -99 58 -99C70 -78 94 -78 112 -84"),
'g':(108,"M0 -84C6 -88 10 -90 18 -88M74 -86C34 -114 10 -66 14 -36C18 12 66 6 76 -44M78 -100L74 52C71 112 24 116 24 82C24 46 82 22 108 -30"),
'u':(124,"M0 -30C12 -56 22 -80 26 -100C22 -44 18 0 48 0C78 0 86 -50 90 -100C84 -34 84 0 102 0C112 0 118 -14 124 -34"),
'r':(106,"M0 -34C14 -58 26 -88 32 -112C36 -92 52 -88 68 -92C60 -60 54 0 78 0C92 0 100 -18 106 -34"),
't':(100,"M0 -34C20 -70 40 -130 46 -182L34 -40C32 -8 44 0 58 0C74 0 88 -14 100 -34M10 -116C34 -122 58 -124 86 -120")}
def word(t,x,y,k):
    out=''
    for ch in t:
        w0,p=G[ch]
        def f(m):
            c=m[1]; v=[float(q) for q in re.findall(r'-?[\d.]+',m[2])]; return c+' '.join('%.0f %.0f'%(x+(v[j]-v[j+1]*.16)*k,y+v[j+1]*k) for j in range(0,len(v),2))
        out+=re.sub(r'([MCL])([^MCL]+)',f,p); x+=w0*k
    return out
beef,yog=word('beef',60,300,4.7),word('yogurt',560,1010,4.7)
R='width="2627" height="1564" viewBox="-729 -1304 5253 3127" stroke-linejoin="round" stroke-linecap="round"'
blur=lambda id,s:f'<filter id="{id}" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="{s}"/></filter>'
def tube(i,c,core): return f'<g stroke="{c}"><use href="#{i}" stroke-width="150" opacity=".34" filter="url(#g3)"/><use href="#{i}" stroke-width="80" opacity=".75" filter="url(#g2)"/><use href="#{i}" stroke-width="40"/></g><use href="#{i}" stroke="{core}" stroke-width="17"/>'
A=f'<svg xmlns="http://www.w3.org/2000/svg" {R} fill="none"><defs><path id="a" d="{beef}"/><path id="b" d="{yog}"/>{blur("g1",9)}{blur("g2",26)}{blur("g3",80)}</defs><g transform="translate(-46 62)" stroke="#000" opacity=".5" stroke-width="44" filter="url(#g1)"><use href="#a"/><use href="#b"/></g>{tube("a","#ff2bb8","#fff0fa")}{tube("b","#16d9ff","#effdff")}</svg>'
Bv=f'<svg xmlns="http://www.w3.org/2000/svg" {R} fill="none"><defs><path id="w" d="{d}"/><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8df2"/><stop offset=".5" stop-color="#f02be0"/><stop offset="1" stop-color="#b311e6"/></linearGradient>{blur("g1",22)}{blur("g2",60)}<clipPath id="c"><use href="#w"/></clipPath></defs><g transform="translate(-168 160)"><use href="#w" fill="#1b0a86" stroke="#1b0a86" stroke-width="40"/></g><g transform="translate(-84 80)"><use href="#w" fill="#3c12b8" stroke="#3c12b8" stroke-width="40"/></g><use href="#w" stroke="#ffb21f" stroke-width="150" opacity=".55" filter="url(#g2)"/><use href="#w" stroke="#ffb51f" stroke-width="92" opacity=".9" filter="url(#g1)"/><use href="#w" stroke="#ffc83a" stroke-width="70"/><use href="#w" stroke="#fff6d2" stroke-width="34"/><use href="#w" fill="#5a0a78"/><use href="#w" fill="url(#f)"/><g clip-path="url(#c)"><use href="#w" stroke="#6d0aa8" stroke-width="46" opacity=".55" filter="url(#g1)"/></g></svg>'
Cv=f'<svg xmlns="http://www.w3.org/2000/svg" {R} fill="none"><defs><path id="w" d="{d}"/><linearGradient id="s" gradientUnits="userSpaceOnUse" x1="-100" y1="-700" x2="600" y2="1250"><stop offset="0" stop-color="#05fe95"/><stop offset=".3" stop-color="#ffe14a"/><stop offset=".5" stop-color="#ff6a2b"/><stop offset=".72" stop-color="#ff27c4"/><stop offset="1" stop-color="#8b2bff"/></linearGradient>{blur("g1",20)}{blur("g2",52)}{blur("g3",120)}</defs><g stroke="url(#s)" fill="url(#s)"><use href="#w" stroke-width="330" opacity=".6" filter="url(#g3)"/><use href="#w" stroke-width="150" filter="url(#g2)"/><use href="#w" stroke-width="74" filter="url(#g1)"/></g><use href="#w" stroke="#fff" stroke-width="44" opacity=".75" filter="url(#g1)"/><use href="#w" fill="#12041f" stroke="#12041f" stroke-width="10"/><use href="#w" fill="none" stroke="#6a4a8a" stroke-width="5" opacity=".7"/></svg>'
for n,s in zip('abc',(A,Bv,Cv)): open(f'neon-{n}.svg','w').write(s)
