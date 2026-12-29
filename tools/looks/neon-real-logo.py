# The owner's own logo as neon: the yellow edge and each of its three purples is a light of its own. Writes d, e, f (stacked) and wide (for the covers)
import re
A='app/ui/'; O=A+'try/'
def blur(i,s): return f'<filter id="{i}" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="{s}"/></filter>'
def make(src,kind,k,dx,dy,pad=500):
    s=open(A+src).read(); d=re.search(r'id="w" d="([^"]+)"',s)[1]; x,y,w,h=map(float,re.search(r'viewBox="([^"]+)"',s)[1].split()); W,H=w+2*pad,h+2*pad
    U=lambda sw,c='': ''.join(f'<use href="#w" transform="translate({-dx*i/4} {dy*i/4})" stroke-width="{sw}" {c}/>' for i in range(5))
    big=f'x="{x-pad}" y="{y-pad}" width="{W}" height="{H}"'
    ring=lambda i,a,b: f'<mask id="{i}" maskUnits="userSpaceOnUse" {big}><g fill="#fff" stroke="#fff">{U(a)}</g><g fill="#000" stroke="#000">{U(b)}</g></mask>'
    defs=f'<defs><path id="w" d="{d}"/>{ring("r1",134,70)}{ring("r2",112,88)}{blur("g1",10*k)}{blur("g2",26*k)}{blur("g3",80*k)}</defs>'
    rect=lambda c,m: f'<rect {big} fill="{c}" mask="url(#{m})"/>'
    gold=lambda o=1: f'<g filter="url(#g3)" opacity=".95">{rect("#ff9a00","r1")}</g><g filter="url(#g2)">{rect("#ffb700","r1")}</g>{rect("#ffd21a","r1")}{rect("#fff3a6","r2")}'
    lay=[(dx,dy,'#3a1cff','#cfcaff','#3202f5','#0a0438'),(dx/2,dy/2,'#8a22ff','#ecd9ff','#700bf2','#180440'),(0,0,'#ff1fe4','#ffe3fb','#c004bd','#2a0432')]; out=''
    if kind=='d':     # only the tubes: dark letters, one tube along every edge
        out+=f'<g fill="#0c0318" stroke="#0c0318">{U(100)}</g>'+gold()
        for a,b,c,core,_,dk in lay: out+=f'<g transform="translate({-a} {b})"><use href="#w" fill="{dk}" stroke="{dk}" stroke-width="20"/><use href="#w" stroke="{c}" stroke-width="80" opacity=".85" filter="url(#g2)"/><use href="#w" stroke="{c}" stroke-width="{38*k}"/><use href="#w" stroke="{core}" stroke-width="{13*k}"/></g>'
    if kind=='e':     # an old painted sign: the logo in its own paint, with the tubes mounted on it
        out+=f'<g fill="#7a5208" stroke="#7a5208">{U(124)}</g>'+gold()
        for a,b,c,core,p,dk in lay: out+=f'<g transform="translate({-a} {b})"><use href="#w" fill="#1c0440" stroke="#1c0440" stroke-width="32"/><use href="#w" fill="{p}" opacity=".62"/><use href="#w" stroke="{c}" stroke-width="80" opacity=".75" filter="url(#g2)"/><use href="#w" stroke="{c}" stroke-width="{30*k}"/><use href="#w" stroke="{core}" stroke-width="{12*k}"/></g>'
    if kind=='f':     # everything lit: every layer is glowing glass in its own color
        out+=gold()+f'<g fill="#1a0440" stroke="#1a0440">{U(66)}</g>'
        for (a,b,c,core,p,dk),lit in zip(lay,('#4a2bff','#9a35ff','#ff3df0')): out+=f'<g transform="translate({-a} {b})"><use href="#w" fill="{c}" stroke="{c}" stroke-width="60" opacity=".55" filter="url(#g2)"/><use href="#w" fill="#2a0560" stroke="#2a0560" stroke-width="30"/><use href="#w" fill="{lit}"/>'+(f'<g mask="url(#in)"><use href="#w" stroke="#8a00b0" stroke-width="70" opacity=".55" filter="url(#g1)"/></g>' if a==0 else '')+'</g>'
        defs=defs.replace('</defs>',f'<mask id="in" maskUnits="userSpaceOnUse" {big}><use href="#w" fill="#fff"/></mask></defs>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W/2:.0f}" height="{H/2:.0f}" viewBox="{x-pad} {y-pad} {W} {H}" stroke-linejoin="round" stroke-linecap="round" fill="none" color-interpolation-filters="sRGB">{defs}<g filter="url(#g3)" opacity=".55"><use href="#w" transform="translate({-dx/2} {dy/2})" fill="#ff9500" stroke="#ff9500" stroke-width="260"/></g>{out}</svg>'
for q in 'def': open(O+f'neon-{q}.svg','w').write(make('logo.svg',q,1,168,160))
open(O+'wide-neon.svg','w').write(make('logo-wide.svg','d',1.1,128,120,300))
