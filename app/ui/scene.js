var Shelf=(()=>{var Sc=Object.defineProperty;var sp=Object.getOwnPropertyDescriptor;var rp=Object.getOwnPropertyNames;var ap=Object.prototype.hasOwnProperty;var op=(i,t)=>{for(var e in t)Sc(i,e,{get:t[e],enumerable:!0})},lp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of rp(t))!ap.call(i,s)&&s!==e&&Sc(i,s,{get:()=>t[s],enumerable:!(n=sp(t,s))||n.enumerable});return i};var cp=i=>lp(Sc({},"__esModule",{value:!0}),i);var dv={};op(dv,{code:()=>nv,start:()=>uv});var Yu=0,oh=1,Zu=2;var Vs=1,Ju=2,Ar=3,vs=0,An=1,En=2,rs=0,Rr=1,Cr=2,lh=3,ch=4,cl=5;var as=100,$u=101,Ku=102,Qu=103,ju=104,td=200,Ta=201,ed=202,nd=203,hh=204,uh=205,id=206,sd=207,rd=208,ad=209,od=210,ld=211,cd=212,hd=213,ud=214,Po=0,Io=1,Lo=2,pr=3,Do=4,No=5,Uo=6,Fo=7,hl=0,dd=1,fd=2,Gi=0,dh=1,fh=2,ph=3,Aa=4,mh=5,gh=6,xh=7;var _h=300,os=301,ys=302,Ra=303,Ca=304,Ni=1e3,Di=1001,Oo=1002,an=1003,ul=1004;var vh=1005;var Ln=1006,pd=1007;var Ws=1008;var si=1009,yh=1010,Mh=1011,Pr=1012,dl=1013,pi=1014,mi=1015,gi=1016,fl=1017,pl=1018,Xs=1020,Sh=35902,bh=35899,Eh=1021,wh=1022,Ci=1023,Ui=1026,Vi=1027,ml=1028,gl=1029,Ms=1030,xl=1031;var _l=1033,Pa=33776,Ia=33777,La=33778,Da=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,El=37492,wl=37496,Tl=37488,Al=37489,Na=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Hl=37820,Gl=37821,Vl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ua=36285,Zl=36286;var Qr=2300,Bo=2301,Ao=2302,Zc=2303,Jc=2400,$c=2401,Kc=2402;var md=3200;var Fa=0,gd=1,Yn="",Sn="srgb",jr="srgb-linear",ta="linear",Ye="srgb";var Ro=7680;var xd=519,_d=512,vd=513,yd=514,Th=515,Md=516,Sd=517,Ah=518,Rh=519,bd=35044,Ch=35048;var Ph="300 es",_i=2e3,mr=2001;function hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(up.Float16Array=Float16Array);function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=gr("canvas");return i.style.display="block",i}var cu={},xr=null;function Ih(...i){let t="THREE."+i.shift();xr?xr("log",t,...i):console.log(t,...i)}function wd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=wd(i);let t="THREE."+i.shift();if(xr)xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=wd(i);let t="THREE."+i.shift();if(xr)xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in cu||(cu[t]=!0,pe(...i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ad={[Po]:Po,[Lo]:Uo,[Do]:Do,[pr]:No,[Io]:Io,[Uo]:Lo,[Fo]:Fo,[No]:pr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,Zr=Math.PI/180,_r=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Lh(i,t){return(i%t+t)%t}function fp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pp(i,t,e){return i!==t?(e-i)/(t-i):0}function Jr(i,t,e){return(1-e)*i+e*t}function mp(i,t,e,n){return Jr(i,t,1-Math.exp(-e*n))}function gp(i,t=1){return t-Math.abs(Lh(i,t*2)-t)}function xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yp(i,t){return i+Math.random()*(t-i)}function Mp(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(hu=i);let t=hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bp(i){return i*Zr}function Ep(i){return i*_r}function wp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Oa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ap(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*f,o*h,o*c);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Cd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Nh={DEG2RAD:Zr,RAD2DEG:_r,generateUUID:qs,clamp:Re,euclideanModulo:Lh,mapLinear:fp,inverseLerp:pp,lerp:Jr,damp:mp,pingpong:gp,smoothstep:xp,smootherstep:_p,randInt:vp,randFloat:yp,randFloatSpread:Mp,seededRandom:Sp,degToRad:bp,radToDeg:Ep,isPowerOfTwo:wp,ceilPowerOfTwo:Tp,floorPowerOfTwo:Oa,setQuaternionFromProperEuler:Ap,normalize:Cd,denormalize:Rd},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==x){let g=l*u+c*f+h*x+d*v;g<0&&(u=-u,f=-f,x=-x,v=-v,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),R=Math.sin(b);m=Math.sin(m*b)/R,o=Math.sin(o*b)/R,l=l*m+u*o,c=c*m+f*o,h=h*m+x*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+x*o,d=d*m+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-o*f,t[e+2]=c*x+h*f+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new V,uu=new Dn,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],v=s[0],g=s[3],m=s[6],b=s[1],R=s[4],T=s[7],C=s[2],E=s[5],p=s[8];return r[0]=a*v+o*b+l*C,r[3]=a*g+o*R+l*E,r[6]=a*m+o*T+l*p,r[1]=c*v+h*b+d*C,r[4]=c*g+h*R+d*E,r[7]=c*m+h*T+d*p,r[2]=u*v+f*b+x*C,r[5]=u*g+f*R+x*E,r[8]=u*m+f*T+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,x=e*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new _e,du=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var Fe=Rp();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=gr("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cp=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wc(s[a].image)):r.push(wc(s[a]))}else r=wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var Pp=0,Tc=new V,Nn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=Ln,a=Ws,o=Ci,l=si,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=qs(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=_h;Nn.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,T=(f+1)/2,C=(m+1)/2,E=(h+u)/4,p=(d+v)/4,_=(x+g)/4;return R>T&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=p/n):T>C?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=E/s,r=_/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=p/r,s=_/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-x)*(g-x)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ve=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,x,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,x,v,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,x,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,x=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,x=c*h,v=c*d;e[0]=u+v*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,x=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,x=o*h,v=o*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=x*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ip,t,Lp)}lookAt(t,e,n){let s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),hs.crossVectors(n,ci),hs.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),hs.crossVectors(n,ci)),hs.normalize(),Qa.crossVectors(ci,hs),s[0]=hs.x,s[4]=Qa.x,s[8]=ci.x,s[1]=hs.y,s[5]=Qa.y,s[9]=ci.y,s[2]=hs.z,s[6]=Qa.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],v=n[6],g=n[10],m=n[14],b=n[3],R=n[7],T=n[11],C=n[15],E=s[0],p=s[4],_=s[8],w=s[12],S=s[1],A=s[5],D=s[9],I=s[13],z=s[2],W=s[6],Y=s[10],B=s[14],Z=s[3],X=s[7],H=s[11],J=s[15];return r[0]=a*E+o*S+l*z+c*Z,r[4]=a*p+o*A+l*W+c*X,r[8]=a*_+o*D+l*Y+c*H,r[12]=a*w+o*I+l*B+c*J,r[1]=h*E+d*S+u*z+f*Z,r[5]=h*p+d*A+u*W+f*X,r[9]=h*_+d*D+u*Y+f*H,r[13]=h*w+d*I+u*B+f*J,r[2]=x*E+v*S+g*z+m*Z,r[6]=x*p+v*A+g*W+m*X,r[10]=x*_+v*D+g*Y+m*H,r[14]=x*w+v*I+g*B+m*J,r[3]=b*E+R*S+T*z+C*Z,r[7]=b*p+R*A+T*W+C*X,r[11]=b*_+R*D+T*Y+C*H,r[15]=b*w+R*I+T*B+C*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],v=t[7],g=t[11],m=t[15],b=l*f-c*u,R=o*f-c*d,T=o*u-l*d,C=a*f-c*h,E=a*u-l*h,p=a*d-o*h;return e*(v*b-g*R+m*T)-n*(x*b-g*C+m*E)+s*(x*R-v*C+m*p)-r*(x*T-v*E+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],v=t[13],g=t[14],m=t[15],b=e*o-n*a,R=e*l-s*a,T=e*c-r*a,C=n*l-s*o,E=n*c-r*o,p=s*c-r*l,_=h*v-d*x,w=h*g-u*x,S=h*m-f*x,A=d*g-u*v,D=d*m-f*v,I=u*m-f*g,z=b*I-R*D+T*A+C*S-E*w+p*_;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(o*I-l*D+c*A)*W,t[1]=(s*D-n*I-r*A)*W,t[2]=(v*p-g*E+m*C)*W,t[3]=(u*E-d*p-f*C)*W,t[4]=(l*S-a*I-c*w)*W,t[5]=(e*I-s*S+r*w)*W,t[6]=(g*T-x*p-m*R)*W,t[7]=(h*p-u*T+f*R)*W,t[8]=(a*D-o*S+c*_)*W,t[9]=(n*S-e*D-r*_)*W,t[10]=(x*E-v*T+m*b)*W,t[11]=(d*T-h*E-f*b)*W,t[12]=(o*w-a*A-l*_)*W,t[13]=(e*A-n*w+s*_)*W,t[14]=(v*R-x*C-g*b)*W,t[15]=(h*C-d*R+u*b)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,x=r*d,v=a*h,g=a*d,m=o*d,b=l*c,R=l*h,T=l*d,C=n.x,E=n.y,p=n.z;return s[0]=(1-(v+m))*C,s[1]=(f+T)*C,s[2]=(x-R)*C,s[3]=0,s[4]=(f-T)*E,s[5]=(1-(u+m))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(x+R)*p,s[9]=(g-b)*p,s[10]=(1-(u+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,d=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=_i,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===_i)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===mr)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_i,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===_i)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===mr)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new V,bi=new Ve,Ip=new V(0,0,0),Lp=new V(1,1,1),hs=new V,Qa=new V,ci=new V,pu=new Ve,mu=new Dn,ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dp=0,gu=new V,tr=new Dn,Ji=new Ve,ja=new V,Hr=new V,Np=new V,Up=new Dn,xu=new V(1,0,0),_u=new V(0,1,0),vu=new V(0,0,1),yu={type:"added"},Fp={type:"removed"},er={type:"childadded",child:null},Ac={type:"childremoved",child:null},Rc=!0,Cc=!0,bn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ui,n=new Dn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new _e}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Hr,ja,this.up):Ji.lookAt(ja,Hr,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ji),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),er.child=t,this.dispatchEvent(er),er.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fp),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=t}};bn.DEFAULT_UP=new V(0,1,0);var tn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Lh(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pc(a,r,t+1/3),this.g=Pc(a,r,t),this.b=Pc(a,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Fe.workingToColorSpace(Vn.copy(this),t),Math.round(Re(Vn.r*255,0,255))*65536+Math.round(Re(Vn.g*255,0,255))*256+Math.round(Re(Vn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Sn){Fe.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,s=Vn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Ls),Ei.s===0&&(Ei.h=Ls.h),Ls.s===0&&(Ls.h=Ei.h);let n=Jr(Ei.h,Ls.h,e),s=Jr(Ei.s,Ls.s,e),r=Jr(Ei.l,Ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new ie;ie.NAMES=Pd;var Oi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new V,$i=new V,Ic=new V,Ki=new V,nr=new V,ir=new V,Mu=new V,Lc=new V,Dc=new V,Nc=new V,Uc=new We,Fc=new We,Oc=new We,na=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),$i.subVectors(n,e),Ic.subVectors(t,e);let a=wi.dot(wi),o=wi.dot($i),l=wi.dot(Ic),c=$i.dot($i),h=$i.dot(Ic),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),$i.subVectors(t,e),wi.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),wi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,n),ir.subVectors(r,n),Lc.subVectors(t,n);let l=nr.dot(Lc),c=ir.dot(Lc);if(l<=0&&c<=0)return e.copy(n);Dc.subVectors(t,s);let h=nr.dot(Dc),d=ir.dot(Dc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(nr,a);Nc.subVectors(t,r);let f=nr.dot(Nc),x=ir.dot(Nc);if(x>=0&&f<=x)return e.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ir,o);let g=h*x-f*d;if(g<=0&&d-h>=0&&f-x>=0)return Mu.subVectors(r,s),o=(d-h)/(d-h+(f-x)),e.copy(s).addScaledVector(Mu,o);let m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),eo.subVectors(this.max,Gr),sr.subVectors(t.a,Gr),rr.subVectors(t.b,Gr),ar.subVectors(t.c,Gr),!Bc(Bp,sr,rr,ar,eo)))return!1;us.subVectors(rr,sr),ds.subVectors(ar,rr),Ds.subVectors(sr,ar);let e=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Ds.z,Ds.y,us.z,0,-us.x,ds.z,0,-ds.x,Ds.z,0,-Ds.x,-us.y,us.x,0,-ds.y,ds.x,0,-Ds.y,Ds.x,0];return Bc(e,sr,rr,ar,eo)?(no.crossVectors(us,ds),e=[no.x,no.y,no.z],Bc(e,sr,rr,ar,eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new V,new V,new V,new V,new V,new V,new V,new V],Ti=new V,to=new Bi,sr=new V,rr=new V,ar=new V,us=new V,ds=new V,Ds=new V,Gr=new V,eo=new V,no=new V,Ns=new V,Bp=[1,0,0,0,1,0,0,0,1];function Bc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mn=new V,io=new wt,zp=0,Xn=class extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bd,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cd(t,this.array)}};var ia=class extends Xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends Xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends Xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},kp=new Bi,Vr=new V,zc=new V,zi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(zc)),this.expandByPoint(Vr.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hp=0,xi=new Ve,kc=new bn,or=new V,hi=new Bi,Wr=new Bi,Ii=new V,so=new V,ro=new V,dn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hp(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,hi.min),ro.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(hi.min,Wr.min),ro.addVectors(hi.max,Wr.max),hi.expandByPoint(so),hi.expandByPoint(ro)):(hi.expandByPoint(Wr.min),hi.expandByPoint(Wr.max))}hi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ii.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(t,c),Ii.add(or)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new V,l[w]=new V;let h=new V,d=new V,u=new V,f=new wt,x=new wt,v=new wt,g=new V,m=new V;function b(w,S,A){c[w]=c[S]=c[A]=1,h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,A),f.fromBufferAttribute(r,w),x.fromBufferAttribute(r,S),v.fromBufferAttribute(r,A),d.sub(h),u.sub(h),x.sub(f),v.sub(f);let D=1/(x.x*v.y-v.x*x.y);isFinite(D)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(D),m.copy(u).multiplyScalar(x.x).addScaledVector(d,-v.x).multiplyScalar(D),o[w].add(g),o[S].add(g),o[A].add(g),l[w].add(m),l[S].add(m),l[A].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let w=0,S=R.length;w<S;++w){let A=R[w],D=A.start,I=A.count;for(let z=D,W=Math.min(t.count,D+I);z<W;z+=3)b(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let T=new V,C=new V,E=new V,p=new V;function _(w){E.fromBufferAttribute(s,w),p.copy(E);let S=o[w];T.copy(S),T.sub(E.multiplyScalar(E.dot(S))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),C.crossVectors(p,S);let D=C.dot(l[w])<0?-1:1;a.setXYZW(w,T.x,T.y,T.z,D)}for(let w=0,S=n.count;w<S;++w)c[w]&&_(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[x++]=c[f++]}return new Xn(u,h,d)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new V,Gp=new V,Vp=new _e,Ai=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hc.subVectors(n,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vp.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wp=0,es=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Rr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ji=new V,Gc=new V,ao=new V,oo=new V,ra=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gc.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),oo.copy(this.origin).sub(Gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Gc).addScaledVector(ao,u),f}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,x=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,b=n.y-a.y,R=n.z-a.z,T=Math.abs(l),C=Math.abs(c),E=Math.abs(h),p,_,w,S,A,D,I,z,W,Y,B,Z;if(T>=C&&T>=E?(w=l,D=d,W=x,Z=m,l>=0?(p=c,_=h,S=u,A=f,I=v,z=g,Y=b,B=R):(p=h,_=c,S=f,A=u,I=g,z=v,Y=R,B=b)):C>=E?(w=c,D=u,W=v,Z=b,c>=0?(p=h,_=l,S=f,A=d,I=g,z=x,Y=R,B=m):(p=l,_=h,S=d,A=f,I=x,z=g,Y=m,B=R)):(w=h,D=f,W=g,Z=R,h>=0?(p=l,_=c,S=d,A=u,I=x,z=v,Y=m,B=b):(p=c,_=l,S=u,A=d,I=v,z=x,Y=b,B=m)),w===0)return null;let X=p/w,H=_/w,J=1/w,nt=S-X*D,gt=A-H*D,j=I-X*W,ft=z-H*W,Et=Y-X*Z,Nt=B-H*Z,dt=Et*ft-Nt*j,At=nt*Nt-gt*Et,ae=j*gt-ft*nt;if(s){if(dt<0||At<0||ae<0)return null}else if((dt<0||At<0||ae<0)&&(dt>0||At>0||ae>0))return null;let Xt=dt+At+ae;if(Xt===0)return null;let te=J*(dt*D+At*W+ae*Z);return(Xt>0?te<0:te>0)?null:this.at(te/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new Ve,Us=new ra,lo=new zi,bu=new V,co=new V,ho=new V,uo=new V,Eu=new V,wu=new V,Tu=new V,fo=new wt,po=new wt,mo=new wt,Vc=new We,go=new We,Au=new V,xo=new V,Ot=class extends bn{constructor(t=new dn,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Vc.fromBufferAttribute(a[c],e),o?go.addScaledVector(Vc,d):go.addScaledVector(Vc.sub(n),d))}n.add(go)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(lo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(lo,bu)===null||Us.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let g=u[x],m=a[g.materialIndex],b=Math.max(g.start,f.start),R=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let T=b,C=R;T<C;T+=3){let E=o.getX(T),p=o.getX(T+1),_=o.getX(T+2);s=_o(this,m,t,n,c,h,d,E,p,_),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=x,m=v;g<m;g+=3){let b=o.getX(g),R=o.getX(g+1),T=o.getX(g+2);s=_o(this,a,t,n,c,h,d,b,R,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let g=u[x],m=a[g.materialIndex],b=Math.max(g.start,f.start),R=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let T=b,C=R;T<C;T+=3){let E=T,p=T+1,_=T+2;s=_o(this,m,t,n,c,h,d,E,p,_),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=x,m=v;g<m;g+=3){let b=g,R=g+1,T=g+2;s=_o(this,a,t,n,c,h,d,b,R,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Xp(i,t,e,n,s,r,a,o){let l;if(t.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vs,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xo);return c<e.near||c>e.far?null:{distance:c,point:xo.clone(),object:i}}function _o(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,co),i.getVertexAttribute("position",l,ho),i.getVertexAttribute("position",c,uo);let h=Xp(i,t,e,n,co,ho,uo,Au);if(h){let d=new V;na.getBarycoord(Au,co,ho,uo,d),s&&(i.getVertexAttribute("uv",o,fo),i.getVertexAttribute("uv",l,po),i.getVertexAttribute("uv",c,mo),h.uv=new wt().addScaledVector(fo,d.x).addScaledVector(po,d.y).addScaledVector(mo,d.z)),r&&(i.getVertexAttribute("uv1",o,fo),i.getVertexAttribute("uv1",l,po),i.getVertexAttribute("uv1",c,mo),h.uv1=new wt().addScaledVector(fo,d.x).addScaledVector(po,d.y).addScaledVector(mo,d.z)),a&&(i.getVertexAttribute("normal",o,Eu),i.getVertexAttribute("normal",l,wu),i.getVertexAttribute("normal",c,Tu),h.normal=new V().addScaledVector(Eu,d.x).addScaledVector(wu,d.y).addScaledVector(Tu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};na.getNormal(co,ho,uo,u.normal),h.face=u,h.barycoord=d}return h}var ki=class extends Nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=an,h=an,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var aa=class extends Xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new Ve,Ru=new Ve,vo=[],Cu=new Bi,qp=new Ve,Xr=new Ot,qr=new zi,oa=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Cu.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),qr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Ru.multiplyMatrices(n,lr),Xr.matrixWorld=Ru,Xr.raycast(t,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,e.push(l)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,ml,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new zi,Yp=new wt(.5,.5),yo=new V,ps=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],v=r[9],g=r[10],m=r[11],b=r[12],R=r[13],T=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,m-x,C-b).normalize(),s[1].setComponents(c+a,f+h,m+x,C+b).normalize(),s[2].setComponents(c+o,f+d,m+v,C+R).normalize(),s[3].setComponents(c-o,f-d,m-v,C-R).normalize(),n)s[4].setComponents(l,u,g,T).normalize(),s[5].setComponents(c-l,f-u,m-g,C-T).normalize();else if(s[4].setComponents(c-l,f-u,m-g,C-T).normalize(),e===_i)s[5].setComponents(c+l,f+u,m+g,C+T).normalize();else if(e===mr)s[5].setComponents(l,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=Yp.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new Ve,Go=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var la=class extends Nn{constructor(t=[],e=os,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ns=class extends Nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends Nn{constructor(t,e,n=pi,s,r,a,o=an,l=an,c,h=Ui,d=1){if(h!==Ui&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Ri{constructor(t,e=pi,n=os,s,r,a=an,o=an,l,c=Ui){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2));function x(v,g,m,b,R,T,C,E,p,_,w){let S=T/p,A=C/_,D=T/2,I=C/2,z=E/2,W=p+1,Y=_+1,B=0,Z=0,X=new V;for(let H=0;H<Y;H++){let J=H*A-I;for(let nt=0;nt<W;nt++){let gt=nt*S-D;X[v]=gt*b,X[g]=J*R,X[m]=z,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[m]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(nt/p),d.push(1-H/_),B+=1}}for(let H=0;H<_;H++)for(let J=0;J<p;J++){let nt=u+J+W*H,gt=u+J+W*(H+1),j=u+(J+1)+W*(H+1),ft=u+(J+1)+W*H;l.push(nt,gt,ft),l.push(gt,j,ft),Z+=6}o.addGroup(f,Z,w),f+=Z,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bs=class i extends dn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yi=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],x=0,v=[],g=n/2,m=0;b(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(f,2));function b(){let T=new V,C=new V,E=0,p=(e-t)/n;for(let _=0;_<=r;_++){let w=[],S=_/r,A=S*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,z=I*l+o,W=Math.sin(z),Y=Math.cos(z);C.x=A*W,C.y=-S*n+g,C.z=A*Y,d.push(C.x,C.y,C.z),T.set(W,p,Y).normalize(),u.push(T.x,T.y,T.z),f.push(I,1-S),w.push(x++)}v.push(w)}for(let _=0;_<s;_++)for(let w=0;w<r;w++){let S=v[w][_],A=v[w+1][_],D=v[w+1][_+1],I=v[w][_+1];(t>0||w!==0)&&(h.push(S,A,I),E+=3),(e>0||w!==r-1)&&(h.push(A,D,I),E+=3)}c.addGroup(m,E,0),m+=E}function R(T){let C=x,E=new wt,p=new V,_=0,w=T===!0?t:e,S=T===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),x++;let A=x;for(let D=0;D<=s;D++){let z=D/s*l+o,W=Math.cos(z),Y=Math.sin(z);p.x=w*Y,p.y=g*S,p.z=w*W,d.push(p.x,p.y,p.z),u.push(0,S,0),E.x=W*.5+.5,E.y=Y*.5*S+.5,f.push(E.x,E.y),x++}for(let D=0;D<s;D++){let I=C+D,z=A+D;T===!0?h.push(z,z+1,I):h.push(z+1,z,I),_+=3}c.addGroup(m,_,T===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new wt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new Ve;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends di{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vo=class extends Sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Iu=new V,Lu=new V,Wc=new Uh,Xc=new Uh,qc=new Uh,Wo=class extends di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Wc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,v,g),Xc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,v,g),qc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,v,g)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Xc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),qc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Du(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Zp(i,t){let e=1-i;return e*e*t}function Jp(i,t){return 2*(1-i)*i*t}function $p(i,t){return i*i*t}function $r(i,t,e,n){return Zp(i,t)+Jp(i,e)+$p(i,n)}function Kp(i,t){let e=1-i;return e*e*e*t}function Qp(i,t){let e=1-i;return 3*e*e*i*t}function jp(i,t){return 3*(1-i)*i*i*t}function tm(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return Kp(i,t)+Qp(i,e)+jp(i,n)+tm(i,s)}var ua=class extends di{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends di{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y),Kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends di{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends di{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends di{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends di{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Du(o,l.x,c.x,h.x,d.x),Du(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:Wo,CubicBezierCurve:ua,CubicBezierCurve3:Xo,EllipseCurve:Sr,LineCurve:da,LineCurve3:qo,QuadraticBezierCurve:fa,QuadraticBezierCurve3:Yo,SplineCurve:pa}),Zo=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ms=class extends Zo{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ua(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Sr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hi=class extends ms{constructor(t){super(t),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ms().fromJSON(s))}return this}};function em(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Id(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=am(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],x=i[u+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>d&&(d=x)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ma(r,a,e,o,l,c,0),a}function Id(i,t,e,n,s){let r;if(s===xm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Nu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Nu(a/n|0,i[a],i[a+1],r);return r&&br(r,r.next)&&(xa(r),r=r.next),r}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||un(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(i,t,e,n,s,r,a){if(!i)return;!a&&r&&um(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?im(i,n,s,r):nm(i)){t.push(l.i,i.i,c.i),xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sm(zs(i),t),ma(i,t,e,n,s,r,2)):a===2&&rm(i,t,e,n,s,r):ma(zs(i),t,e,n,s,r,1);break}}}function nm(i){let t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&Yr(s,o,r,l,a,c,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function im(i,t,e,n){let s=i.prev,r=i,a=i.next;if(un(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),x=Math.min(h,d,u),v=Math.max(o,l,c),g=Math.max(h,d,u),m=jc(f,x,t,e,n),b=jc(v,g,t,e,n),R=i.prevZ,T=i.nextZ;for(;R&&R.z>=m&&T&&T.z<=b;){if(R.x>=f&&R.x<=v&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&Yr(o,h,l,d,c,u,R.x,R.y)&&un(R.prev,R,R.next)>=0||(R=R.prevZ,T.x>=f&&T.x<=v&&T.y>=x&&T.y<=g&&T!==s&&T!==a&&Yr(o,h,l,d,c,u,T.x,T.y)&&un(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;R&&R.z>=m;){if(R.x>=f&&R.x<=v&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&Yr(o,h,l,d,c,u,R.x,R.y)&&un(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;T&&T.z<=b;){if(T.x>=f&&T.x<=v&&T.y>=x&&T.y<=g&&T!==s&&T!==a&&Yr(o,h,l,d,c,u,T.x,T.y)&&un(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function sm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!br(n,s)&&Dd(n,e,e.next,s)&&ga(n,s)&&ga(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return zs(e)}function rm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pm(a,o)){let l=Nd(a,o);a=zs(a,a.next),l=zs(l,l.next),ma(a,t,e,n,s,r,0),ma(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function am(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Id(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fm(c))}s.sort(om);for(let r=0;r<s.length;r++)e=lm(s[r],e);return e}function om(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lm(i,t){let e=cm(i,t);if(!e)return t;let n=Nd(e,i);return zs(n,n.next),zs(e,e.next)}function cm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ld(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ga(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&hm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function hm(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function um(i,t,e,n){let s=i;do s.z===0&&(s.z=jc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dm(s)}function dm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function jc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ld(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Yr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ld(i,t,e,n,s,r,a,o)}function pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mm(i,t)&&(ga(i,t)&&ga(t,i)&&gm(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||br(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function Dd(i,t,e,n){let s=So(un(i,t,e)),r=So(un(i,t,n)),a=So(un(e,n,i)),o=So(un(e,n,t));return!!(s!==r&&a!==o||s===0&&Mo(i,e,t)||r===0&&Mo(i,n,t)||a===0&&Mo(e,i,n)||o===0&&Mo(e,t,n))}function Mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function So(i){return i>0?1:i<0?-1:0}function mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Dd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ga(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function gm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nd(i,t){let e=th(i.i,i.x,i.y),n=th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nu(i,t,e,n){let s=th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function th(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var eh=class{static triangulate(t,e,n=2){return em(t,e,n)}},Os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uu(t),Fu(n,t);let a=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Fu(n,e[l]);let o=eh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var is=class i extends dn{constructor(t=new Hi([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:_m,R,T=!1,C,E,p,_;if(m){R=m.getSpacedPoints(h),T=!0,u=!1;let it=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,it),E=new V,p=new V,_=new V}u||(g=0,f=0,x=0,v=0);let w=o.extractPoints(c),S=w.shape,A=w.holes;!Os.isClockWise(S)&&(S=S.reverse());for(let it=0,Tt=A.length;it<Tt;it++){let ut=A[it];Os.isClockWise(ut)&&(A[it]=ut.reverse())}function I(it){let ut=10000000000000001e-36,yt=it[0];for(let St=1;St<=it.length;St++){let oe=St%it.length,vt=it[oe],Rt=vt.x-yt.x,Ht=vt.y-yt.y,de=Rt*Rt+Ht*Ht,k=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(yt.x),Math.abs(yt.y)),ze=ut*k*k;if(de<=ze){it.splice(oe,1),St--;continue}yt=vt}}I(S),A.forEach(I);let z=A.length,W=S;for(let it=0;it<z;it++){let Tt=A[it];S=S.concat(Tt)}function Y(it,Tt,ut){return Tt||ue("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Tt,ut)}let B=S.length;function Z(it,Tt,ut){let yt,St,oe,vt=it.x-Tt.x,Rt=it.y-Tt.y,Ht=ut.x-it.x,de=ut.y-it.y,k=vt*vt+Rt*Rt,ze=vt*de-Rt*Ht;if(Math.abs(ze)>Number.EPSILON){let se=Math.sqrt(k),ge=Math.sqrt(Ht*Ht+de*de),bt=Tt.x-Rt/se,Le=Tt.y+vt/se,Kt=ut.x-de/ge,le=ut.y+Ht/ge,P=((Kt-bt)*de-(le-Le)*Ht)/(vt*de-Rt*Ht);yt=bt+vt*P-it.x,St=Le+Rt*P-it.y;let y=yt*yt+St*St;if(y<=2)return new wt(yt,St);oe=Math.sqrt(y/2)}else{let se=!1;vt>Number.EPSILON?Ht>Number.EPSILON&&(se=!0):vt<-Number.EPSILON?Ht<-Number.EPSILON&&(se=!0):Math.sign(Rt)===Math.sign(de)&&(se=!0),se?(yt=-Rt,St=vt,oe=Math.sqrt(k)):(yt=vt,St=Rt,oe=Math.sqrt(k/2))}return new wt(yt/oe,St/oe)}let X=[];for(let it=0,Tt=W.length,ut=Tt-1,yt=it+1;it<Tt;it++,ut++,yt++)ut===Tt&&(ut=0),yt===Tt&&(yt=0),X[it]=Z(W[it],W[ut],W[yt]);let H=[],J,nt=X.concat();for(let it=0,Tt=z;it<Tt;it++){let ut=A[it];J=[];for(let yt=0,St=ut.length,oe=St-1,vt=yt+1;yt<St;yt++,oe++,vt++)oe===St&&(oe=0),vt===St&&(vt=0),J[yt]=Z(ut[yt],ut[oe],ut[vt]);H.push(J),nt=nt.concat(J)}let gt;if(g===0)gt=Os.triangulateShape(W,A);else{let it=[],Tt=[];for(let ut=0;ut<g;ut++){let yt=ut/g,St=f*Math.cos(yt*Math.PI/2),oe=x*Math.sin(yt*Math.PI/2)+v;for(let vt=0,Rt=W.length;vt<Rt;vt++){let Ht=Y(W[vt],X[vt],oe);At(Ht.x,Ht.y,-St),yt===0&&it.push(Ht)}for(let vt=0,Rt=z;vt<Rt;vt++){let Ht=A[vt];J=H[vt];let de=[];for(let k=0,ze=Ht.length;k<ze;k++){let se=Y(Ht[k],J[k],oe);At(se.x,se.y,-St),yt===0&&de.push(se)}yt===0&&Tt.push(de)}}gt=Os.triangulateShape(it,Tt)}let j=gt.length,ft=x+v;for(let it=0;it<B;it++){let Tt=u?Y(S[it],nt[it],ft):S[it];T?(p.copy(C.normals[0]).multiplyScalar(Tt.x),E.copy(C.binormals[0]).multiplyScalar(Tt.y),_.copy(R[0]).add(p).add(E),At(_.x,_.y,_.z)):At(Tt.x,Tt.y,0)}for(let it=1;it<=h;it++)for(let Tt=0;Tt<B;Tt++){let ut=u?Y(S[Tt],nt[Tt],ft):S[Tt];T?(p.copy(C.normals[it]).multiplyScalar(ut.x),E.copy(C.binormals[it]).multiplyScalar(ut.y),_.copy(R[it]).add(p).add(E),At(_.x,_.y,_.z)):At(ut.x,ut.y,d/h*it)}for(let it=g-1;it>=0;it--){let Tt=it/g,ut=f*Math.cos(Tt*Math.PI/2),yt=x*Math.sin(Tt*Math.PI/2)+v;for(let St=0,oe=W.length;St<oe;St++){let vt=Y(W[St],X[St],yt);At(vt.x,vt.y,d+ut)}for(let St=0,oe=A.length;St<oe;St++){let vt=A[St];J=H[St];for(let Rt=0,Ht=vt.length;Rt<Ht;Rt++){let de=Y(vt[Rt],J[Rt],yt);T?At(de.x,de.y+R[h-1].y,R[h-1].x+ut):At(de.x,de.y,d+ut)}}}Et(),Nt();function Et(){let it=s.length/3;if(u){let Tt=0,ut=B*Tt;for(let yt=0;yt<j;yt++){let St=gt[yt];ae(St[2]+ut,St[1]+ut,St[0]+ut)}Tt=h+g*2,ut=B*Tt;for(let yt=0;yt<j;yt++){let St=gt[yt];ae(St[0]+ut,St[1]+ut,St[2]+ut)}}else{for(let Tt=0;Tt<j;Tt++){let ut=gt[Tt];ae(ut[2],ut[1],ut[0])}for(let Tt=0;Tt<j;Tt++){let ut=gt[Tt];ae(ut[0]+B*h,ut[1]+B*h,ut[2]+B*h)}}n.addGroup(it,s.length/3-it,0)}function Nt(){let it=s.length/3,Tt=0;dt(W,Tt),Tt+=W.length;for(let ut=0,yt=A.length;ut<yt;ut++){let St=A[ut];dt(St,Tt),Tt+=St.length}n.addGroup(it,s.length/3-it,1)}function dt(it,Tt){let ut=it.length;for(;--ut>=0;){let yt=ut,St=ut-1;St<0&&(St=it.length-1);for(let oe=0,vt=h+g*2;oe<vt;oe++){let Rt=B*oe,Ht=B*(oe+1),de=Tt+yt+Rt,k=Tt+St+Rt,ze=Tt+St+Ht,se=Tt+yt+Ht;Xt(de,k,ze,se)}}}function At(it,Tt,ut){l.push(it),l.push(Tt),l.push(ut)}function ae(it,Tt,ut){te(it),te(Tt),te(ut);let yt=s.length/3,St=b.generateTopUV(n,s,yt-3,yt-2,yt-1);he(St[0]),he(St[1]),he(St[2])}function Xt(it,Tt,ut,yt){te(it),te(Tt),te(yt),te(Tt),te(ut),te(yt);let St=s.length/3,oe=b.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);he(oe[0]),he(oe[1]),he(oe[3]),he(oe[1]),he(oe[2]),he(oe[3])}function te(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function he(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qc[s.type]().fromJSON(s)),new i(n,t.options)}},_m={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new wt(r,a),new wt(o,l),new wt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new wt(a,1-l),new wt(c,1-d),new wt(u,1-x),new wt(v,1-m)]:[new wt(o,1-l),new wt(h,1-d),new wt(f,1-x),new wt(g,1-m)]}};function vm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var on=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],x=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*u-a;for(let R=0;R<c;R++){let T=R*d-r;x.push(T,-b,0),v.push(0,0,1),g.push(R/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let R=b+c*m,T=b+c*(m+1),C=b+1+c*(m+1),E=b+1+c*m;f.push(R,T,E),f.push(T,C,E)}this.setIndex(f),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ks=class i extends dn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new V,x=new wt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}d+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,R=b,T=b+n+1,C=b+n+2,E=b+1;o.push(R,T,E),o.push(T,C,E)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ss=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new V,u=new V,f=[],x=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],R=m/n,T=a+R*o,C=t*Math.cos(T),E=Math.sqrt(t*t-C*C),p=0;m===0&&a===0?p=.5/e:m===n&&l===Math.PI&&(p=-.5/e);for(let _=0;_<=e;_++){let w=_/e,S=s+w*r;d.x=-E*Math.cos(S),d.y=C,d.z=E*Math.sin(S),x.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(w+p,1-R),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let R=h[m][b+1],T=h[m][b],C=h[m+1][b],E=h[m+1][b+1];(m!==0||a>0)&&f.push(R,T,E),(m!==n-1||l<Math.PI)&&f.push(T,C,E)}this.setIndex(f),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hs=class i extends dn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new V,f=new V,x=new V;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let b=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(b),f.y=(t+e*Math.cos(g))*Math.sin(b),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),x.subVectors(f,u).normalize(),h.push(x.x,x.y,x.z),d.push(m/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,b=(s+1)*(v-1)+g-1,R=(s+1)*(v-1)+g,T=(s+1)*v+g;l.push(m,b,T),l.push(b,R,T)}this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ou(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Zn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Ud={clone:Ys,merge:Zn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jo=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},en=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ii=class extends en{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var _a=class extends es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$o=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-n;break;case Kc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,l=2*n-e;break;case Kc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),v=x*x,g=v*x,m=-u*g+2*u*v-u*x,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*x+1,R=(-1-f)*g+(1.5+f)*v+.5*x,T=f*g-f*v;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+b*a[c+C]+R*a[l+C]+T*a[d+C];return r}},jo=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},tl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(s-e),v=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*x;return r}let u=o*2,f=t-1;for(let x=0;x!==o;++x){let v=a[c+x],g=a[l+x],m=f*u+x*2,b=d[m],R=d[m+1],T=t*u+x*2,C=h[T],E=h[T+1],p=Em(n,e,b,C,s);r[x]=Fd(p,v,R,E,g)}return r}};function Fd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Em(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Fd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bo(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bo(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bo(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ue("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let v=e[d+x];if(v!==e[u+x]||v!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Bo;var xs=class extends fi{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Qr;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},va=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends fi{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Qr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ku(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ku(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var al=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new al,Er=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=new WeakMap,ol=class extends Er{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=hr.get(a);d===void 0&&(d=[],hr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=gr("img");function l(){h(),e&&e(this);let d=hr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}hr.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Co.remove(`image:${t}`);let u=hr.get(this)||[];for(let f=0;f<u.length;f++){let x=u[f];x.onError&&x.onError(d)}hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Co.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ya=class extends Er{constructor(t){super(t)}load(t,e,n,s){let r=new Nn,a=new ol(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ma=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Yc=new Ve,Hu=new V,Gu=new V,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new V,wo=new Dn,Li=new V,Gs=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,wo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Eo,wo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new V,Vu=new wt,Wu=new wt,Wn=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Wu),e.subVectors(Wu,Vu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nh=class extends Sa{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},ba=class extends Ma{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ea=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends Sa{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ur=-90,dr=1,Tr=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new Wn(ur,dr,t,e);r.layers=this.layers,this.add(r);let a=new Wn(ur,dr,t,e);a.layers=this.layers,this.add(a);let o=new Wn(ur,dr,t,e);o.layers=this.layers,this.add(o);let l=new Wn(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new Wn(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ll=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",wm=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Tm="[^"+Oh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Im=new RegExp("^"+Am+Rm+Cm+Pm+"$"),Lm=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],sh=class{constructor(t,e,n){let s=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(e.objectIndex)||To.includes(s)||To.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=sh;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var Xu=new Ve,wa=class{constructor(t,e,n=0,s=1/0){this.ray=new ra(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(t,e=!0,n=[]){return rh(t,this,n,e),n.sort(qu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,n,e);return n.sort(qu),n}};function qu(i,t){return i.distance-t.distance}function rh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rh(r[a],t,e,!0)}}var ah=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function zh(i,t,e,n){let s=Dm(n);switch(e){case Eh:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case wh:return i*t*3/s.components*s.byteLength;case Ci:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case El:case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Na:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case si:case yh:return{byteLength:1,components:1};case Pr:case Mh:case gi:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case pi:case dl:case mi:return{byteLength:4,components:1};case Sh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function af(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Um(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let v=u[f],g=u[x];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let x=0,v=u.length;x<v;x++){let g=u[x];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$m=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,a0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,D0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,N0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,X0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Gg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,t1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,n1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,i1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,a1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,h1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,u1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ee={alphahash_fragment:Fm,alphahash_pars_fragment:Om,alphamap_fragment:Bm,alphamap_pars_fragment:zm,alphatest_fragment:km,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:Zm,iridescence_fragment:Jm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:d0,envmap_fragment:f0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:x0,fog_vertex:_0,fog_pars_vertex:v0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:b0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:w0,lights_pars_begin:T0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:P0,lights_phong_pars_fragment:I0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:F0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:H0,map_fragment:G0,map_pars_fragment:V0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:j0,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:dg,dithering_fragment:fg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:_g,shadowmap_vertex:vg,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:Sg,skinning_vertex:bg,skinnormal_vertex:Eg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Rg,transmission_fragment:Cg,transmission_pars_fragment:Pg,uv_pars_fragment:Ig,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ng,background_vert:Ug,background_frag:Fg,backgroundCube_vert:Og,backgroundCube_frag:Bg,cube_vert:zg,cube_frag:kg,depth_vert:Hg,depth_frag:Gg,distance_vert:Vg,distance_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:Zg,meshbasic_vert:Jg,meshbasic_frag:$g,meshlambert_vert:Kg,meshlambert_frag:Qg,meshmatcap_vert:jg,meshmatcap_frag:t1,meshnormal_vert:e1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:a1,meshtoon_vert:o1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:u1,shadow_frag:d1,sprite_vert:f1,sprite_frag:p1},ka=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qn(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:rs});r.uniforms.tEquirect.value=e;let a=new Ot(s,r),o=e.minFilter;return e.minFilter===Ws&&(e.minFilter=Ln),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Ot(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===os||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,t,e){return new ka(i,{minFilter:Ws,generateMipmaps:t,type:gi,colorSpace:jr,depthBuffer:e})}function Dr(i,t,e){return new On({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:An,blending:rs,depthTest:!1,depthWrite:!1})}function Bd(i){return Dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zd(i){return Dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m1=256,kd=256,g1=512,Gh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oa(6/r),16),m1),o=Math.min(2*a,kd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ql(a,!1,!1),n.texture.minFilter=Ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=x1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===os||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oa(s),kd),g1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function x1(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Wt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Xi={basic:{uniforms:Zn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Zn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Zn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Zn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Zn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Zn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Zn([Wt.points,Wt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Zn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Zn([Wt.common,Wt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Zn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Zn([Wt.sprite,Wt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Zn([Wt.common,Wt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Zn([Wt.lights,Wt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Xi.physical={uniforms:Zn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Jl={r:0,b:0,g:0},_1=new Ve,of=new _e;of.set(-1,0,0,0,1,0,0,0,1);function v1(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function v(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let p=E.mapping;(p===os||p===ys||p===Ra||p===Ca)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(C):E=t.get(E)}return E}function g(C){let E=C.background,p=f.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(C,p));let _=C.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==_){let w=E.image;if(!(w&&(E.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;x===null&&(x=new Gh(i)),p.renderTarget=x.fromTexture(E,_,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function m(C){let E=!1,p=v(C);p===null?R(a,o):p&&p.isColor&&(R(p,1),E=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(C,E){let p=v(E);p&&p.isCubeTexture?(c===void 0&&(c=new Ot(new qn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Ys(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=Fe.getTransfer(p.colorSpace)!==Ye,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ot(new on(2,2),new On({name:"BackgroundMaterial",uniforms:Ys(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(p.colorSpace)!==Ye,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,E){C.getRGB(Jl,Fh(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,E,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),o=E,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,R(a,o)},render:m,addToRenderList:b,dispose:T}}function y1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,D,I,z,W){let Y=!1,B=d(A,z,I,D);r!==B&&(r=B,c(r.object)),Y=f(A,z,I,W),Y&&x(A,z,I,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,T(A,D,I,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,D,I,z){let W=z.wireframe===!0,Y=n[D.id];Y===void 0&&(Y={},n[D.id]=Y);let B=A.isInstancedMesh===!0?A.id:0,Z=Y[B];Z===void 0&&(Z={},Y[B]=Z);let X=Z[I.id];X===void 0&&(X={},Z[I.id]=X);let H=X[W];return H===void 0&&(H=u(l()),X[W]=H),H}function u(A){let D=[],I=[],z=[];for(let W=0;W<e;W++)D[W]=0,I[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:z,object:A,attributes:{},index:null}}function f(A,D,I,z){let W=r.attributes,Y=D.attributes,B=0,Z=I.getAttributes();for(let X in Z)if(Z[X].location>=0){let J=W[X],nt=Y[X];if(nt===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(nt=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(nt=A.instanceColor)),J===void 0||J.attribute!==nt||nt&&J.data!==nt.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function x(A,D,I,z){let W={},Y=D.attributes,B=0,Z=I.getAttributes();for(let X in Z)if(Z[X].location>=0){let J=Y[X];J===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(J=A.instanceColor));let nt={};nt.attribute=J,J&&J.data&&(nt.data=J.data),W[X]=nt,B++}r.attributes=W,r.attributesNum=B,r.index=z}function v(){let A=r.newAttributes;for(let D=0,I=A.length;D<I;D++)A[D]=0}function g(A){m(A,0)}function m(A,D){let I=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;I[A]=1,z[A]===0&&(i.enableVertexAttribArray(A),z[A]=1),W[A]!==D&&(i.vertexAttribDivisor(A,D),W[A]=D)}function b(){let A=r.newAttributes,D=r.enabledAttributes;for(let I=0,z=D.length;I<z;I++)D[I]!==A[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function R(A,D,I,z,W,Y,B){B===!0?i.vertexAttribIPointer(A,D,I,W,Y):i.vertexAttribPointer(A,D,I,z,W,Y)}function T(A,D,I,z){v();let W=z.attributes,Y=I.getAttributes(),B=D.defaultAttributeValues;for(let Z in Y){let X=Y[Z];if(X.location>=0){let H=W[Z];if(H===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(H=A.instanceColor)),H!==void 0){let J=H.normalized,nt=H.itemSize,gt=t.get(H);if(gt===void 0)continue;let j=gt.buffer,ft=gt.type,Et=gt.bytesPerElement,Nt=ft===i.INT||ft===i.UNSIGNED_INT||H.gpuType===dl;if(H.isInterleavedBufferAttribute){let dt=H.data,At=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,ae=H.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Xt=0;Xt<X.locationSize;Xt++)m(X.location+Xt,dt.meshPerAttribute);A.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Xt=0;Xt<X.locationSize;Xt++)g(X.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Xt=0;Xt<X.locationSize;Xt++)R(X.location+Xt,nt/X.locationSize,ft,J,At*Et,(ae+nt/X.locationSize*Xt)*Et,Nt)}else{if(H.isInstancedBufferAttribute){for(let dt=0;dt<X.locationSize;dt++)m(X.location+dt,H.meshPerAttribute);A.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let dt=0;dt<X.locationSize;dt++)g(X.location+dt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let dt=0;dt<X.locationSize;dt++)R(X.location+dt,nt/X.locationSize,ft,J,nt*Et,nt/X.locationSize*dt*Et,Nt)}}else if(B!==void 0){let J=B[Z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(X.location,J);break;case 3:i.vertexAttrib3fv(X.location,J);break;case 4:i.vertexAttrib4fv(X.location,J);break;default:i.vertexAttrib1fv(X.location,J)}}}}b()}function C(){w();for(let A in n){let D=n[A];for(let I in D){let z=D[I];for(let W in z){let Y=z[W];for(let B in Y)h(Y[B].object),delete Y[B];delete z[W]}}delete n[A]}}function E(A){if(n[A.id]===void 0)return;let D=n[A.id];for(let I in D){let z=D[I];for(let W in z){let Y=z[W];for(let B in Y)h(Y[B].object),delete Y[B];delete z[W]}}delete n[A.id]}function p(A){for(let D in n){let I=n[D];for(let z in I){let W=I[z];if(W[A.id]===void 0)continue;let Y=W[A.id];for(let B in Y)h(Y[B].object),delete Y[B];delete W[A.id]}}}function _(A){for(let D in n){let I=n[D],z=A.isInstancedMesh===!0?A.id:0,W=I[z];if(W!==void 0){for(let Y in W){let B=W[Y];for(let Z in B)h(B[Z].object),delete B[Z];delete W[Y]}delete I[z],Object.keys(I).length===0&&delete n[D]}}}function w(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function M1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Ci&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let _=p===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==si&&p!==mi&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:T,maxSamples:C,samples:E}}function b1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ai,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,R=b*4,T=m.clippingState||null;l.value=T,T=h(x,u,R,f);for(let C=0;C!==R;++C)T[C]=e[C];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,x){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=f+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,T=f;R!==v;++R,T+=4)a.copy(d[R]).applyMatrix4(b,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Hd=256,E1=3,w1=20,lf=256,cf=16,T1=3,A1=new V,R1=new ie,Lr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=A1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(R1));let g=new Tr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hd,Oa(t))}_fromTexture(t,e){t.mapping===os||t.mapping===ys?this._setSize(t.image.length===0?Hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),n=Math.log2(t)-E1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C1(),this._integrationMaterial=P1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-T1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function C1(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function P1(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I1(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function L1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ra||f===Ca)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new ka(x.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Ra||f===Ca,v=f===os||f===ys;if(x||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Lr(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return x&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new Lr(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Ra?u.mapping=os:f===Ca&&(u.mapping=ys),u}function l(u){let f=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function D1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function N1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(x){let v=x.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function d(x){let v=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let b=v!==null?v.count:g.count-1,R=g.count>=65535?sa:ia,T=new R(Math.ceil(b/3)*6,1),C=T.array;if(v!==null){let p=v.array;m=v.version;for(let _=0,w=0;_<b;_+=3){let S=p[_+0],A=p[_+1],D=p[_+2];C[w++]=S,C[w++]=A,C[w++]=A,C[w++]=D,C[w++]=D,C[w++]=S}}else{m=g.version;for(let p=0,_=0;p<b;p+=3){let w=p+0,S=p+1,A=p+2;C[_++]=w,C[_++]=S,C[_++]=S,C[_++]=A,C[_++]=A,C[_++]=w}}T.version=m;let E=r.get(x);E&&t.remove(E),r.set(x,T)}function u(x){let v=r.get(x);if(v){let g=x.index;g!==null&&v.version<g.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function U1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O1(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],R=0;f===!0&&(R=1),x===!0&&(R=2),v===!0&&(R=3);let T=o.attributes.position.count*R,C=1;T>t.maxTextureSize&&(C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let E=new Float32Array(T*C*4*d),p=new ea(E,T,C,d);p.type=mi,p.needsUpdate=!0;let _=R*4;for(let S=0;S<d;S++){let A=g[S],D=m[S],I=b[S],z=T*C*4*S;for(let W=0;W<A.count;W++){let Y=W*_;f===!0&&(s.fromBufferAttribute(A,W),E[z+Y+0]=s.x,E[z+Y+1]=s.y,E[z+Y+2]=s.z,E[z+Y+3]=0),x===!0&&(s.fromBufferAttribute(D,W),E[z+Y+4]=s.x,E[z+Y+5]=s.y,E[z+Y+6]=s.z,E[z+Y+7]=0),v===!0&&(s.fromBufferAttribute(I,W),E[z+Y+8]=s.x,E[z+Y+9]=s.y,E[z+Y+10]=s.z,E[z+Y+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new wt(T,C)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function B1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var z1={[dh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[Aa]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[xh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function k1(i,t,e,n,s,r){let a=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dn;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let d=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(h,d),f=new Ea(-1,1,1,-1,0,1),x=null,v=null,g=!1,m,b=null,R=[],T=!1,C=performance.now();this.setSize=function(E,p){a.setSize(E,p),o!==null&&o.setSize(E,p),l!==null&&l.setSize(E,p);for(let _=0;_<R.length;_++){let w=R[_];w.setSize&&w.setSize(E,p)}},this.setEffects=function(E){R=E,T=R.length>0&&R[0].isRenderPass===!0;let p=a.width,_=a.height;R.length>0&&o===null&&(o=new Tn(p,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(p,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&R.some(S=>S.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ri(p,_),r===!0&&(c.format=Vi,c.type=Xs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let S=0;S<R.length;S++){let A=R[S];A.setSize&&A.setSize(p,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,p){if(g||E.toneMapping===Gi&&R.length===0)return!1;if(b=p,p!==null){let _=p.width,w=p.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return T===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Gi,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=m,g=!0;let p=performance.now(),_=(p-C)/1e3;C=p;let w=a,S=o;for(let A=0;A<R.length;A++){let D=R[A];D.enabled!==!1&&(D.render(E,S,w,_),D.needsSwap!==!1&&(w=S,S=S===o?l:o))}if(x!==E.outputColorSpace||v!==E.toneMapping){x=E.outputColorSpace,v=E.toneMapping,d.defines={},Fe.getTransfer(x)===Ye&&(d.defines.SRGB_TRANSFER="");let A=z1[v];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=w.texture,E.setRenderTarget(b),E.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var hf=new Nn,uf=new Ri(1,1),df=new ca(1),ff=new ea,pf=new Ho,mf=new la,Gd=[],Vd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=Vd[t];e===void 0&&(e=new Int32Array(t),Vd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),Cn(e,n)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Xd.set(n),i.uniformMatrix3fv(this.addr,!1,Xd),Cn(e,n)}}function Y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Wd.set(n),i.uniformMatrix4fv(this.addr,!1,Wd),Cn(e,n)}}function Z1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function Q1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=Rh,i.needsUpdate=!0),i}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(uf):r=hf,e.setTexture2D(t||r,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pf,s)}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(df):r=mf,e.setTextureCube(t||r,s)}function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ff,s)}function ax(i){switch(i){case 5126:return H1;case 35664:return G1;case 35665:return V1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return J1;case 35668:case 35672:return $1;case 35669:case 35673:return K1;case 5125:return Q1;case 36294:return j1;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(i,t){i.uniform1fv(this.addr,t)}function lx(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function cx(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function hx(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function ux(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dx(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fx(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function px(i,t){i.uniform1iv(this.addr,t)}function mx(i,t){i.uniform2iv(this.addr,t)}function gx(i,t){i.uniform3iv(this.addr,t)}function xx(i,t){i.uniform4iv(this.addr,t)}function _x(i,t){i.uniform1uiv(this.addr,t)}function vx(i,t){i.uniform2uiv(this.addr,t)}function yx(i,t){i.uniform3uiv(this.addr,t)}function Mx(i,t){i.uniform4uiv(this.addr,t)}function Sx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(uf):a=hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pf,r[a])}function Ex(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(df):a=mf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function wx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ff,r[a])}function Tx(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return vx;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return wx}}var Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ax(e.type)}},Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function Yd(i,t){i.seq.push(t),i.map[t.id]=t}function Ax(i,t,e){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yd(e,c===void 0?new Vh(o,i,t):new Wh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Xh(o),Yd(e,d)),e=d}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ax(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rx=37297,Cx=0;function Px(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jd=new _e;function Ix(i){Fe._getMatrix(Jd,Fe.workingColorSpace,i);let t=`mat3( ${Jd.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $d(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Px(i.getShaderSource(t),o)}else return r}function Lx(i,t){let e=Ix(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dx={[dh]:"Linear",[fh]:"Reinhard",[ph]:"Cineon",[Aa]:"ACESFilmic",[gh]:"AgX",[xh]:"Neutral",[mh]:"Custom"};function Nx(i,t){let e=Dx[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new V;function Ux(){Fe.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function Ox(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function za(i){return i!==""}function Kd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(zx,kx)}function kx(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qh(e)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(Hx,Gx)}function Gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vx={[Vs]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function Wx(i){return Vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xx={[ys]:"ENVMAP_MODE_REFRACTION"};function qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yx={[hl]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function Zx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yx[i.combine]||"ENVMAP_BLENDING_NONE"}function Jx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qx(e),d=Zx(e),u=Fx(e),f=Ox(r),x=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(za).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(za).join(`
`),g.length>0&&(g+=`
`)):(v=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),g=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Gi?Nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Lx("linearToOutputTexel",e.outputColorSpace),Ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(za).join(`
`)),a=qh(a),a=Kd(a,e),a=Qd(a,e),o=qh(o),o=Kd(o,e),o=Qd(o,e),a=jd(a),o=jd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+v+a,R=m+g+o,T=Zd(s,s.VERTEX_SHADER,b),C=Zd(s,s.FRAGMENT_SHADER,R);s.attachShader(x,T),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(S){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(C)||"",z=A.trim(),W=D.trim(),Y=I.trim(),B=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,C);else{let X=$d(s,T,"vertex"),H=$d(s,C,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+z+`
`+X+`
`+H)}else z!==""?pe("WebGLProgram: Program Info Log:",z):(W===""||Y==="")&&(Z=!1);Z&&(S.diagnostics={runnable:B,programLog:z,vertexShader:{log:W,prefix:v},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(T),s.deleteShader(C),p=new Ir(s,x),_=Bx(s,x)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Rx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=C,this}var $x=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zh(t),e.set(t,n)),n}},Zh=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function Kx(i){return i===Ms||i===Na||i===Ua}function Qx(i,t,e,n,s,r){let a=new yr,o=new Yh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,_,w,S,A,D){let I=S.fog,z=A.geometry,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=t.get(p.envMap||W,Y),Z=u[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&pe("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let H=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,J=H!==void 0?H.length:0,nt=0;z.morphAttributes.position!==void 0&&(nt=1),z.morphAttributes.normal!==void 0&&(nt=2),z.morphAttributes.color!==void 0&&(nt=3);let gt,j,ft,Et;if(Z){let zt=Xi[Z];gt=zt.vertexShader,j=zt.fragmentShader}else{gt=p.vertexShader,j=p.fragmentShader;let zt=o.getVertexShaderStage(p),ve=o.getFragmentShaderStage(p);o.update(p,zt,ve),ft=zt.id,Et=ve.id}let Nt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),At=A.isInstancedMesh===!0,ae=A.isBatchedMesh===!0,Xt=!!p.map,te=!!p.matcap,he=!!B,it=he&&B.isPMREMTexture===!0,Tt=!!p.aoMap,ut=!!p.lightMap,yt=!!p.bumpMap&&p.wireframe===!1,St=!!p.normalMap,oe=!!p.displacementMap,vt=!!p.emissiveMap,Rt=!!p.metalnessMap,Ht=!!p.roughnessMap,de=p.anisotropy>0,k=p.clearcoat>0,ze=p.diffuseRoughness>0,se=p.dispersion>0,ge=p.retroreflectivity>0,bt=p.iridescence>0,Le=p.sheen>0,Kt=p.transmission>0,le=de&&!!p.anisotropyMap,P=k&&!!p.clearcoatMap,y=k&&!!p.clearcoatNormalMap,$=k&&!!p.clearcoatRoughnessMap,xt=ze&&!!p.diffuseRoughnessMap,lt=bt&&!!p.iridescenceMap,Lt=bt&&!!p.iridescenceThicknessMap,Dt=Le&&!!p.sheenColorMap,rt=Le&&!!p.sheenRoughnessMap,et=!!p.specularMap,Ct=!!p.specularColorMap,Bt=!!p.specularIntensityMap,F=Kt&&!!p.transmissionMap,st=Kt&&!!p.thicknessMap,Mt=!!p.gradientMap,_t=!!p.alphaMap,Ut=p.alphaTest>0,Pt=!!p.alphaHash,re=!!p.extensions,at=Gi;p.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(at=i.toneMapping);let xe=it?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Qt={shaderID:Z,shaderType:p.type,shaderName:p.name,vertexShader:gt,fragmentShader:j,defines:p.defines,customVertexShaderID:ft,customFragmentShaderID:Et,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:ae,batchingColor:ae&&A._colorsTexture!==null,instancing:At,instancingColor:At&&A.instanceColor!==null,instancingMorph:At&&A.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Xt,matcap:te,envMap:he,envMapMode:he&&B.mapping,envMapPMREM:it,envMapMaxLod:it?xe.length-1:null,envMapSize:it?xe[0].width:null,aoMap:Tt,lightMap:ut,bumpMap:yt,normalMap:St,displacementMap:oe,emissiveMap:vt,normalMapObjectSpace:St&&p.normalMapType===gd,normalMapTangentSpace:St&&p.normalMapType===Fa,packedNormalMap:St&&p.normalMapType===Fa&&Kx(p.normalMap.format),metalnessMap:Rt,roughnessMap:Ht,anisotropy:de,anisotropyMap:le,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:$,diffuseRoughness:ze,diffuseRoughnessMap:xt,dispersion:se,retroreflection:ge,iridescence:bt,iridescenceMap:lt,iridescenceThicknessMap:Lt,sheen:Le,sheenColorMap:Dt,sheenRoughnessMap:rt,specularMap:et,specularColorMap:Ct,specularIntensityMap:Bt,transmission:Kt,transmissionMap:F,thicknessMap:st,gradientMap:Mt,opaque:p.transparent===!1&&p.blending===Rr&&p.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ut,alphaHash:Pt,combine:p.combine,mapUv:Xt&&f(p.map.channel),aoMapUv:Tt&&f(p.aoMap.channel),lightMapUv:ut&&f(p.lightMap.channel),bumpMapUv:yt&&f(p.bumpMap.channel),normalMapUv:St&&f(p.normalMap.channel),displacementMapUv:oe&&f(p.displacementMap.channel),emissiveMapUv:vt&&f(p.emissiveMap.channel),metalnessMapUv:Rt&&f(p.metalnessMap.channel),roughnessMapUv:Ht&&f(p.roughnessMap.channel),anisotropyMapUv:le&&f(p.anisotropyMap.channel),clearcoatMapUv:P&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(p.sheenRoughnessMap.channel),specularMapUv:et&&f(p.specularMap.channel),specularColorMapUv:Ct&&f(p.specularColorMap.channel),specularIntensityMapUv:Bt&&f(p.specularIntensityMap.channel),transmissionMapUv:F&&f(p.transmissionMap.channel),thicknessMapUv:st&&f(p.thicknessMap.channel),alphaMapUv:_t&&f(p.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(St||de),vertexNormals:!!z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!z.attributes.uv&&(Xt||_t),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||z.attributes.normal===void 0&&St===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:nt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Xt&&p.map.isVideoTexture===!0&&Fe.getTransfer(p.map.colorSpace)===Ye,decodeVideoTextureEmissive:vt&&p.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(p.emissiveMap.colorSpace)===Ye,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===En,flipSided:p.side===An,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:re&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&p.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let w in p.defines)_.push(w),_.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(g(_,p),m(_,p)),_.push(p.customProgramCacheKey),_.join()}function g(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function m(p,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let _=u[p.type],w;if(_){let S=Xi[_];w=Ud.clone(S.uniforms)}else w=p.uniforms;return w}function R(p,_){let w=h.get(_);return w!==void 0?++w.usedTimes:(w=new Jx(i,_,p,s),c.push(w),h.set(_,w)),w}function T(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function C(p){o.remove(p)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:b,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:E}}function jx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,v,g,m){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=x,b.materialVariant=a(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=g,b.group=m),t++,b}function l(u,f,x,v,g,m,b){b.reversedDepth===!0&&(g=-g);let R=o(u,f,x,v,g,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function c(u,f,x,v,g,m){let b=o(u,f,x,v,g,m);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||t_),n.length>1&&n.sort(f||ef),s.length>1&&s.sort(f||ef)}function d(){for(let u=t,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function e_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nf,i.set(n,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new ie};break;case"SpotLight":e={position:new V,direction:new V,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function i_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s_=0;function r_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function a_(i){let t=new n_,e=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ve,a=new Ve;function o(c){let h=0,d=0,u=0,f=0,x=0,v=0,g=0,m=0,b=0,R=0,T=0,C=0,E=0,p=0,_=0,w=0;c.sort(r_);for(let A=0,D=c.length;A<D;A++){let I=c[A],z=I.color,W=I.intensity,Y=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ms?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*W,d+=z.g*W,u+=z.b*W;else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,H=e.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=H,n.sunShadowMap[x]=B;let J=X.getViewportCount();for(let nt=0;nt<J;nt++)n.sunShadowMatrix[v+nt]=X.getMatrix(nt),n.sunShadowCascade[v+nt]=X._cascadeData[nt];v+=J,x++}n.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,H=e.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=I.shadow.matrix,C++}n.directional[g]=Z,g++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(z).multiplyScalar(W),Z.distance=Y,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[b]=Z;let X=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,X.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[b]=X.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=B,p++}b++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(z).multiplyScalar(W),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=Z,R++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let X=I.shadow,H=e.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,E++}n.point[m]=Z,m++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(W),Z.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[T]=Z,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==f||S.directionalLength!==g||S.pointLength!==m||S.spotLength!==b||S.rectAreaLength!==R||S.hemiLength!==T||S.numSunShadows!==x||S.numDirectionalShadows!==C||S.numPointShadows!==E||S.numSpotShadows!==p||S.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=R,n.point.length=m,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,S.sunLength=f,S.directionalLength=g,S.pointLength=m,S.spotLength=b,S.rectAreaLength=R,S.hemiLength=T,S.numSunShadows=x,S.numDirectionalShadows=C,S.numPointShadows=E,S.numSpotShadows=p,S.numSpotMaps=_,n.version=s_++)}function l(c,h){let d=0,u=0,f=0,x=0,v=0,g=0,m=h.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let T=c[b];if(T.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(m),d++}else if(T.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(T.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(T.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function sf(i){let t=new a_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sf(i),t.set(s,[o])):r>=a.length?(o=new sf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],u_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],rf=new Ve,Ba=new V,Hh=new V;function d_(i,t,e){let n=new ps,s=new wt,r=new wt,a=new We,o=new $o,l=new Ko,c={},h=e.maxTextureSize,d={[vs]:An,[An]:vs,[En]:En},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new dn;x.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ot(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let m=this.type;this.render=function(E,p,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ju&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let w=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(rs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=m!==this.type;I&&p.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=E.length;z<W;z++){let Y=E[z],B=Y.shadow;if(B===void 0){pe("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Z=B.getFrameExtents();s.multiply(Z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ar){if(Y.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Tn(s.x,s.y,{format:Ms,type:gi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new Ri(s.x,s.y,mi),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Ui,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an}else Y.isPointLight?(B.map=new ka(s.x),B.map.depthTexture=new ca(s.x,pi)):(B.map=new Tn(s.x,s.y),B.map.depthTexture=new Ri(s.x,s.y,pi)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Ui,this.type===Vs?(B.map.depthTexture.compareFunction=X?Ah:Th,B.map.depthTexture.minFilter=Ln,B.map.depthTexture.magFilter=Ln):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let H=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,_);let J=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:_.layers;for(let nt=0;nt<H;nt++){let gt=B.getCamera(nt);if(Y.isPointLight){let j=B.camera,ft=B.matrix,Et=Y.distance||j.far;Et!==j.far&&(j.far=Et,j.updateProjectionMatrix()),Ba.setFromMatrixPosition(Y.matrixWorld),j.position.copy(Ba),Hh.copy(j.position),Hh.add(h_[nt]),j.up.copy(u_[nt]),j.lookAt(Hh),j.updateMatrixWorld(),ft.makeTranslation(-Ba.x,-Ba.y,-Ba.z),rf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(rf,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(B.map),i.clear());let j=B.getViewport(nt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),D.viewport(a)}n=B.getFrustum(nt),T(p,_,gt,Y,J,this.type)}B.isPointLightShadow!==!0&&this.type===Ar&&b(B,_),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,A)};function b(E,p){let _=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Tn(s.x,s.y,{format:Ms,type:gi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(p,null,_,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(p,null,_,f,v,null)}function R(E,p,_,w){let S=null,A=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)S=A;else if(S=_.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=S.uuid,I=p.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let W=z[I];W===void 0&&(W=S.clone(),z[I]=W,p.addEventListener("dispose",C)),S=W}if(S.visible=p.visible,S.wireframe=p.wireframe,w===Ar?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:d[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=_}return S}function T(E,p,_,w,S,A){if(E.visible===!1)return;if(E.layers.test(S)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Ar)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let z=t.update(E),W=E.material;if(Array.isArray(W)){let Y=z.groups;for(let B=0,Z=Y.length;B<Z;B++){let X=Y[B],H=W[X.materialIndex];if(H&&H.visible){let J=R(E,H,w,A);E.onBeforeShadow(i,E,p,_,z,J,X),i.renderBufferDirect(_,null,z,J,E,X),E.onAfterShadow(i,E,p,_,z,J,X)}}}else if(W.visible){let Y=R(E,W,w,A);E.onBeforeShadow(i,E,p,_,z,Y,null),i.renderBufferDirect(_,null,z,Y,E,null),E.onAfterShadow(i,E,p,_,z,Y,null)}}let I=E.children;for(let z=0,W=I.length;z<W;z++)T(I[z],p,_,w,S,A)}function C(E){E.target.removeEventListener("dispose",C);for(let _ in c){let w=c[_],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}function f_(i,t){function e(){let F=!1,st=new We,Mt=null,_t=new We(0,0,0,0);return{setMask:function(Ut){Mt!==Ut&&!F&&(i.colorMask(Ut,Ut,Ut,Ut),Mt=Ut)},setLocked:function(Ut){F=Ut},setClear:function(Ut,Pt,re,at,xe){xe===!0&&(Ut*=at,Pt*=at,re*=at),st.set(Ut,Pt,re,at),_t.equals(st)===!1&&(i.clearColor(Ut,Pt,re,at),_t.copy(st))},reset:function(){F=!1,Mt=null,_t.set(-1,0,0,0)}}}function n(){let F=!1,st=!1,Mt=null,_t=null,Ut=null;return{setReversed:function(Pt){if(st!==Pt){let re=t.get("EXT_clip_control");Pt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),st=Pt;let at=Ut;Ut=null,this.setClear(at)}},getReversed:function(){return st},setTest:function(Pt){Pt?dt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Pt){Mt!==Pt&&!F&&(i.depthMask(Pt),Mt=Pt)},setFunc:function(Pt){if(st&&(Pt=Ad[Pt]),_t!==Pt){switch(Pt){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){Ut!==Pt&&(Ut=Pt,st&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){F=!1,Mt=null,_t=null,Ut=null,st=!1}}}function s(){let F=!1,st=null,Mt=null,_t=null,Ut=null,Pt=null,re=null,at=null,xe=null;return{setTest:function(Qt){F||(Qt?dt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Qt){st!==Qt&&!F&&(i.stencilMask(Qt),st=Qt)},setFunc:function(Qt,zt,ve){(Mt!==Qt||_t!==zt||Ut!==ve)&&(i.stencilFunc(Qt,zt,ve),Mt=Qt,_t=zt,Ut=ve)},setOp:function(Qt,zt,ve){(Pt!==Qt||re!==zt||at!==ve)&&(i.stencilOp(Qt,zt,ve),Pt=Qt,re=zt,at=ve)},setLocked:function(Qt){F=Qt},setClear:function(Qt){xe!==Qt&&(i.clearStencil(Qt),xe=Qt)},reset:function(){F=!1,st=null,Mt=null,_t=null,Ut=null,Pt=null,re=null,at=null,xe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],v=null,g=!1,m=null,b=null,R=null,T=null,C=null,E=null,p=null,_=new ie(0,0,0),w=0,S=!1,A=null,D=null,I=null,z=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Z>=2);let H=null,J={},nt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),j=new We().fromArray(nt),ft=new We().fromArray(gt);function Et(F,st,Mt,_t){let Ut=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(F,Pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<Mt;re++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(st+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Pt}let Nt={};Nt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(pr),St(!1),oe(oh),dt(i.CULL_FACE),ut(rs);function dt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ae(F,st){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===st&&u[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),u[i.DRAW_FRAMEBUFFER]=st,u[i.READ_FRAMEBUFFER]=st,!0):u[F]===st?!1:(i.bindFramebuffer(F,st),u[F]=st,!0)}function Xt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function te(F,st){let Mt=x,_t=!1;if(F){Mt=f.get(st),Mt===void 0&&(Mt=[],f.set(st,Mt));let Ut=F.textures;if(Mt.length!==Ut.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,re=Ut.length;Pt<re;Pt++)Mt[Pt]=i.COLOR_ATTACHMENT0+Pt;Mt.length=Ut.length,_t=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(Mt)}function he(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let it={[as]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};it[Qu]=i.MIN,it[ju]=i.MAX;let Tt={[td]:i.ZERO,[Ta]:i.ONE,[ed]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[uh]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(F,st,Mt,_t,Ut,Pt,re,at,xe,Qt){if(F===rs){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),F!==cl){if(F!==m||Qt!==S){if((b!==as||C!==as)&&(i.blendEquation(i.FUNC_ADD),b=as,C=as),Qt)switch(F){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",F);break}else switch(F){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",F);break}R=null,T=null,E=null,p=null,_.set(0,0,0),w=0,m=F,S=Qt}return}Ut=Ut||st,Pt=Pt||Mt,re=re||_t,(st!==b||Ut!==C)&&(i.blendEquationSeparate(it[st],it[Ut]),b=st,C=Ut),(Mt!==R||_t!==T||Pt!==E||re!==p)&&(i.blendFuncSeparate(Tt[Mt],Tt[_t],Tt[Pt],Tt[re]),R=Mt,T=_t,E=Pt,p=re),(at.equals(_)===!1||xe!==w)&&(i.blendColor(at.r,at.g,at.b,xe),_.copy(at),w=xe),m=F,S=!1}function yt(F,st){F.side===En?At(i.CULL_FACE):dt(i.CULL_FACE);let Mt=F.side===An;st&&(Mt=!Mt),St(Mt),F.blending===Rr&&F.transparent===!1?ut(rs):ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let _t=F.stencilWrite;o.setTest(_t),_t&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(F){A!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),A=F)}function oe(F){F!==Yu?(dt(i.CULL_FACE),F!==D&&(F===oh?i.cullFace(i.BACK):F===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),D=F}function vt(F){F!==I&&(B&&i.lineWidth(F),I=F)}function Rt(F,st,Mt){F?(dt(i.POLYGON_OFFSET_FILL),(z!==st||W!==Mt)&&(z=st,W=Mt,a.getReversed()&&(st=-st,Mt=-Mt),i.polygonOffset(st,Mt))):At(i.POLYGON_OFFSET_FILL)}function Ht(F){F?dt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function de(F){F===void 0&&(F=i.TEXTURE0+Y-1),H!==F&&(i.activeTexture(F),H=F)}function k(F,st,Mt){Mt===void 0&&(H===null?Mt=i.TEXTURE0+Y-1:Mt=H);let _t=J[Mt];_t===void 0&&(_t={type:void 0,texture:void 0},J[Mt]=_t),(_t.type!==F||_t.texture!==st)&&(H!==Mt&&(i.activeTexture(Mt),H=Mt),i.bindTexture(F,st||Nt[F]),_t.type=F,_t.texture=st)}function ze(){let F=J[H];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function bt(){try{i.texSubImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function Le(){try{i.texSubImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function y(){try{i.texStorage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function $(){try{i.texImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function xt(){try{i.texImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function lt(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function Lt(F,st){d[F]!==st&&(i.pixelStorei(F,st),d[F]=st)}function Dt(F){j.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function rt(F){ft.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ft.copy(F))}function et(F,st){let Mt=c.get(st);Mt===void 0&&(Mt=new WeakMap,c.set(st,Mt));let _t=Mt.get(F);_t===void 0&&(_t=i.getUniformBlockIndex(st,F.name),i.uniformBlockBinding(st,_t,_t),Mt.set(F,_t))}function Ct(F,st,Mt){let Ut=c.get(st).get(F);l[Ut]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,Mt),l[Ut]=Mt)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,J={},u={},l={},f=new WeakMap,x=[],v=null,g=!1,m=null,b=null,R=null,T=null,C=null,E=null,p=null,_=new ie(0,0,0),w=0,S=!1,A=null,D=null,I=null,z=null,W=null,j.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:At,bindFramebuffer:ae,getBoundFramebuffer:Xt,drawBuffers:te,useProgram:he,setBlending:ut,setMaterial:yt,setFlipSided:St,setCullFace:oe,setLineWidth:vt,setPolygonOffset:Rt,setScissorTest:Ht,activeTexture:de,bindTexture:k,unbindTexture:ze,compressedTexImage2D:se,compressedTexImage3D:ge,texImage2D:$,texImage3D:xt,pixelStorei:Lt,getParameter:lt,updateUBOMapping:et,uniformBlockBinding:Ct,texStorage2D:P,texStorage3D:y,texSubImage2D:bt,texSubImage3D:Le,compressedTexSubImage2D:Kt,compressedTexSubImage3D:le,scissor:Dt,viewport:rt,reset:Bt}}function p_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,v=new FinalizationRegistry(P=>x.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,y){return g?new OffscreenCanvas(P,y):gr("canvas")}function b(P,y,$){let xt=1,lt=le(P);if((lt.width>$||lt.height>$)&&(xt=$/Math.max(lt.width,lt.height)),xt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Lt=Math.floor(xt*lt.width),Dt=Math.floor(xt*lt.height);u===void 0&&(u=m(Lt,Dt));let rt=y?m(Lt,Dt):u;return rt.width=Lt,rt.height=Dt,rt.getContext("2d").drawImage(P,0,0,Lt,Dt),pe("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Lt+"x"+Dt+")."),rt}else return"data"in P&&pe("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function R(P){return P.type===mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function T(P){i.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,y,$,xt,lt,Lt=!1){if(P!==null){if(i[P]!==void 0)return i[P];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Dt;xt&&(Dt=t.get("EXT_texture_norm16"),Dt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=y;if(y===i.RED&&($===i.FLOAT&&(rt=i.R32F),$===i.HALF_FLOAT&&(rt=i.R16F),$===i.UNSIGNED_BYTE&&(rt=i.R8),$===i.UNSIGNED_SHORT&&Dt&&(rt=Dt.R16_EXT),$===i.SHORT&&Dt&&(rt=Dt.R16_SNORM_EXT)),y===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.R8UI),$===i.UNSIGNED_SHORT&&(rt=i.R16UI),$===i.UNSIGNED_INT&&(rt=i.R32UI),$===i.BYTE&&(rt=i.R8I),$===i.SHORT&&(rt=i.R16I),$===i.INT&&(rt=i.R32I)),y===i.RG&&($===i.FLOAT&&(rt=i.RG32F),$===i.HALF_FLOAT&&(rt=i.RG16F),$===i.UNSIGNED_BYTE&&(rt=i.RG8),$===i.UNSIGNED_SHORT&&Dt&&(rt=Dt.RG16_EXT),$===i.SHORT&&Dt&&(rt=Dt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RG8UI),$===i.UNSIGNED_SHORT&&(rt=i.RG16UI),$===i.UNSIGNED_INT&&(rt=i.RG32UI),$===i.BYTE&&(rt=i.RG8I),$===i.SHORT&&(rt=i.RG16I),$===i.INT&&(rt=i.RG32I)),y===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),$===i.UNSIGNED_INT&&(rt=i.RGB32UI),$===i.BYTE&&(rt=i.RGB8I),$===i.SHORT&&(rt=i.RGB16I),$===i.INT&&(rt=i.RGB32I)),y===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),$===i.UNSIGNED_INT&&(rt=i.RGBA32UI),$===i.BYTE&&(rt=i.RGBA8I),$===i.SHORT&&(rt=i.RGBA16I),$===i.INT&&(rt=i.RGBA32I)),y===i.RGB&&($===i.UNSIGNED_SHORT&&Dt&&(rt=Dt.RGB16_EXT),$===i.SHORT&&Dt&&(rt=Dt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),y===i.RGBA){let et=Lt?ta:Fe.getTransfer(lt);$===i.FLOAT&&(rt=i.RGBA32F),$===i.HALF_FLOAT&&(rt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(rt=et===Ye?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Dt&&(rt=Dt.RGBA16_EXT),$===i.SHORT&&Dt&&(rt=Dt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(P,y){let $;return P?y===null||y===pi||y===Xs?$=i.DEPTH24_STENCIL8:y===mi?$=i.DEPTH32F_STENCIL8:y===Pr&&($=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===pi||y===Xs?$=i.DEPTH_COMPONENT24:y===mi?$=i.DEPTH_COMPONENT32F:y===Pr&&($=i.DEPTH_COMPONENT16),$}function _(P,y){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==Ln?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function w(P){let y=new WeakRef(P);n.get(P).__ref=y,x.add(y),v.register(P,y,y)}function S(P){let y=n.get(P).__ref;y!==void 0&&(x.delete(y),v.unregister(y))}function A(P){I(P.target)}function D(P){z(P.target)}function I(P){P.removeEventListener("dispose",A),S(P),Y(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function z(P){P.removeEventListener("dispose",D),S(P),Z(P)}function W(){for(let P of x){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):I(y))}x.clear(),d.clear()}function Y(P){let y=n.get(P);if(y.__webglInit===void 0)return;let $=P.source,xt=f.get($);if(xt){let lt=xt[y.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&B(P),Object.keys(xt).length===0&&f.delete($)}n.remove(P)}function B(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let $=P.source,xt=f.get($);delete xt[y.__cacheKey],a.memory.textures--}function Z(P){let y=n.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&I($),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(y.__webglFramebuffer[lt]))for(let Lt=0;Lt<y.__webglFramebuffer[lt].length;Lt++)i.deleteFramebuffer(y.__webglFramebuffer[lt][Lt]);else i.deleteFramebuffer(y.__webglFramebuffer[lt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[lt])}else{if(Array.isArray(y.__webglFramebuffer))for(let lt=0;lt<y.__webglFramebuffer.length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[lt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let lt=0;lt<y.__webglColorRenderbuffer.length;lt++)y.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[lt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let xt=P.textures;for(let lt=0,Lt=xt.length;lt<Lt;lt++){let Dt=n.get(xt[lt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(xt[lt])}n.remove(P)}let X=0;function H(){X=0}function J(){return X}function nt(P){X=P}function gt(){let P=X;return P>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function j(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function ft(P,y){let $=n.get(P);if(P.isVideoTexture&&Le(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let xt=P.image;if(xt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ut($,P,y);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+y)}function Et(P,y){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){ut($,P,y);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+y)}function Nt(P,y){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){ut($,P,y);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+y)}function dt(P,y){let $=n.get(P);if(P.version>0&&$.__version!==P.version){yt($,P,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+y)}let At={[Ni]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},ae={[an]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[vh]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[pd]:i.LINEAR_MIPMAP_NEAREST,[Ws]:i.LINEAR_MIPMAP_LINEAR},Xt={[_d]:i.NEVER,[Rh]:i.ALWAYS,[vd]:i.LESS,[Th]:i.LEQUAL,[yd]:i.EQUAL,[Ah]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function te(P,y){let $=y.magFilter,xt=y.minFilter;if(y.type===mi&&y.format!==Ui&&y.format!==Vi&&t.has("OES_texture_float_linear")===!1&&(($!==an||xt!==an&&xt!==ul)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=an,xt=xt!==an&&xt!==Ln&&y.mipmaps.length>0?ul:an),i.texParameteri(P,i.TEXTURE_WRAP_S,At[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,At[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,At[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ae[$]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ae[xt]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===an||y.minFilter!==vh&&y.minFilter!==Ws||y.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function he(P,y){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",A),w(y));let xt=y.source,lt=f.get(xt);lt===void 0&&(lt={},f.set(xt,lt));let Lt=j(y);if(Lt!==P.__cacheKey){lt[Lt]===void 0&&(lt[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),lt[Lt].usedTimes++;let Dt=lt[P.__cacheKey];Dt!==void 0&&(lt[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&B(y)),P.__cacheKey=Lt,P.__webglTexture=lt[Lt].texture}return $}function it(P,y,$){return Math.floor(Math.floor(P/$)/y)}function Tt(P,y,$,xt){let Lt=P.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,$,xt,y.data);else{Lt.sort((Bt,F)=>Bt.start-F.start);let Dt=0;for(let Bt=1;Bt<Lt.length;Bt++){let F=Lt[Dt],st=Lt[Bt],Mt=F.start+F.count,_t=it(st.start,y.width,4),Ut=it(F.start,y.width,4);st.start<=Mt+1&&_t===Ut&&it(st.start+st.count-1,y.width,4)===_t?F.count=Math.max(F.count,st.start+st.count-F.start):(++Dt,Lt[Dt]=st)}Lt.length=Dt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Bt=0,F=Lt.length;Bt<F;Bt++){let st=Lt[Bt],Mt=Math.floor(st.start/4),_t=Math.ceil(st.count/4),Ut=Mt%y.width,Pt=Math.floor(Mt/y.width),re=_t,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Pt,re,at,$,xt,y.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function ut(P,y,$){let xt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(xt=i.TEXTURE_3D);let lt=he(P,y),Lt=y.source;e.bindTexture(xt,P.__webglTexture,i.TEXTURE0+$);let Dt=n.get(Lt);if(Lt.version!==Dt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let at=Fe.getPrimaries(Fe.workingColorSpace),xe=y.colorSpace===Yn?null:Fe.getPrimaries(y.colorSpace),Qt=y.colorSpace===Yn||at===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let et=b(y.image,!1,s.maxTextureSize);et=Kt(y,et);let Ct=r.convert(y.format,y.colorSpace),Bt=r.convert(y.type),F=E(y.internalFormat,Ct,Bt,y.normalized,y.colorSpace,y.isVideoTexture);te(xt,y);let st,Mt=y.mipmaps,_t=y.isVideoTexture!==!0,Ut=Dt.__version===void 0||lt===!0,Pt=Lt.dataReady,re=_(y,et);if(y.isDepthTexture)F=p(y.format===Vi,y.type),Ut&&(_t?e.texStorage2D(i.TEXTURE_2D,1,F,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,Ct,Bt,null));else if(y.isDataTexture)if(Mt.length>0){_t&&Ut&&e.texStorage2D(i.TEXTURE_2D,re,F,Mt[0].width,Mt[0].height);for(let at=0,xe=Mt.length;at<xe;at++)st=Mt[at],_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,st.width,st.height,Ct,Bt,st.data):e.texImage2D(i.TEXTURE_2D,at,F,st.width,st.height,0,Ct,Bt,st.data);y.generateMipmaps=!1}else _t?(Ut&&e.texStorage2D(i.TEXTURE_2D,re,F,et.width,et.height),Pt&&Tt(y,et,Ct,Bt)):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,Ct,Bt,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){_t&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,F,Mt[0].width,Mt[0].height,et.depth);for(let at=0,xe=Mt.length;at<xe;at++)if(st=Mt[at],y.format!==Ci)if(Ct!==null)if(_t){if(Pt)if(y.layerUpdates.size>0){let Qt=zh(st.width,st.height,y.format,y.type);for(let zt of y.layerUpdates){let ve=st.data.subarray(zt*Qt/st.data.BYTES_PER_ELEMENT,(zt+1)*Qt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,zt,st.width,st.height,1,Ct,ve)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,st.width,st.height,et.depth,Ct,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,F,st.width,st.height,et.depth,0,st.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,st.width,st.height,et.depth,Ct,Bt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,F,st.width,st.height,et.depth,0,Ct,Bt,st.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{_t&&Ut&&e.texStorage2D(i.TEXTURE_2D,re,F,Mt[0].width,Mt[0].height);for(let at=0,xe=Mt.length;at<xe;at++)st=Mt[at],y.format!==Ci?Ct!==null?_t?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,st.width,st.height,Ct,st.data):e.compressedTexImage2D(i.TEXTURE_2D,at,F,st.width,st.height,0,st.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,st.width,st.height,Ct,Bt,st.data):e.texImage2D(i.TEXTURE_2D,at,F,st.width,st.height,0,Ct,Bt,st.data)}else if(y.isDataArrayTexture)if(_t){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,F,et.width,et.height,et.depth),Pt)if(y.layerUpdates.size>0){let at=zh(et.width,et.height,y.format,y.type);for(let xe of y.layerUpdates){let Qt=et.data.subarray(xe*at/et.data.BYTES_PER_ELEMENT,(xe+1)*at/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,et.width,et.height,1,Ct,Bt,Qt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Ct,Bt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,et.width,et.height,et.depth,0,Ct,Bt,et.data);else if(y.isData3DTexture)_t?(Ut&&e.texStorage3D(i.TEXTURE_3D,re,F,et.width,et.height,et.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Ct,Bt,et.data)):e.texImage3D(i.TEXTURE_3D,0,F,et.width,et.height,et.depth,0,Ct,Bt,et.data);else if(y.isFramebufferTexture){if(Ut)if(_t)e.texStorage2D(i.TEXTURE_2D,re,F,et.width,et.height);else{let at=et.width,xe=et.height;for(let Qt=0;Qt<re;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,F,at,xe,0,Ct,Bt,null),at>>=1,xe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==at){at.appendChild(et),d.add(y),at.onpaint=ve=>{let ke=ve.changedElements;for(let Bn of d)ke.includes(Bn.image)&&(Bn.needsUpdate=!0)},at.requestPaint();return}let xe;try{xe=at.getElementImageDefaultSize(et)}catch(ve){if(ve.name!=="InvalidStateError")throw ve;at.requestPaint();return}let Qt=Math.ceil(xe.width),zt=Math.ceil(xe.height);if(Qt===0||zt===0)return;(Ut||P.__width!==Qt||P.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Qt,P.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Qt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(_t&&Ut){let at=le(Mt[0]);e.texStorage2D(i.TEXTURE_2D,re,F,at.width,at.height)}for(let at=0,xe=Mt.length;at<xe;at++)st=Mt[at],_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Ct,Bt,st):e.texImage2D(i.TEXTURE_2D,at,F,Ct,Bt,st);y.generateMipmaps=!1}else if(_t){if(Ut){let at=le(et);e.texStorage2D(i.TEXTURE_2D,re,F,at.width,at.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Bt,et)}else e.texImage2D(i.TEXTURE_2D,0,F,Ct,Bt,et);R(y)&&y.mipmapsAutoUpdate===!0&&T(xt),Dt.__version=Lt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function yt(P,y,$){if(y.image.length!==6)return;let xt=he(P,y),lt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let Lt=n.get(lt);if(lt.version!==Lt.__version||xt===!0){e.activeTexture(i.TEXTURE0+$);let Dt=Fe.getPrimaries(Fe.workingColorSpace),rt=y.colorSpace===Yn?null:Fe.getPrimaries(y.colorSpace),et=y.colorSpace===Yn||Dt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Ct=y.isCompressedTexture||y.image[0].isCompressedTexture,Bt=y.image[0]&&y.image[0].isDataTexture,F=[];for(let zt=0;zt<6;zt++)!Ct&&!Bt?F[zt]=b(y.image[zt],!0,s.maxCubemapSize):F[zt]=Bt?y.image[zt].image:y.image[zt],F[zt]=Kt(y,F[zt]);let st=F[0],Mt=r.convert(y.format,y.colorSpace),_t=r.convert(y.type),Ut=E(y.internalFormat,Mt,_t,y.normalized,y.colorSpace),Pt=y.isVideoTexture!==!0,re=Lt.__version===void 0||xt===!0,at=lt.dataReady,xe=_(y,st);te(i.TEXTURE_CUBE_MAP,y);let Qt;if(y.isDepthTexture){if(Ut=p(y.format===Vi,y.type),re)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,st.width,st.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,st.width,st.height,0,Mt,_t,null)}else if(Ct){Pt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ut,st.width,st.height);for(let zt=0;zt<6;zt++){Qt=F[zt].mipmaps;for(let ve=0;ve<Qt.length;ve++){let ke=Qt[ve];y.format!==Ci?Mt!==null?Pt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ve,0,0,ke.width,ke.height,Mt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ve,Ut,ke.width,ke.height,0,ke.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ve,0,0,ke.width,ke.height,Mt,_t,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ve,Ut,ke.width,ke.height,0,Mt,_t,ke.data)}}}else{if(Qt=y.mipmaps,Pt&&re){Qt.length>0&&xe++;let zt=le(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ut,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Bt){Pt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,F[zt].width,F[zt].height,Mt,_t,F[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,F[zt].width,F[zt].height,0,Mt,_t,F[zt].data);for(let ve=0;ve<Qt.length;ve++){let Bn=Qt[ve].image[zt].image;Pt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ve+1,0,0,Bn.width,Bn.height,Mt,_t,Bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ve+1,Ut,Bn.width,Bn.height,0,Mt,_t,Bn.data)}}else{Pt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Mt,_t,F[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,Mt,_t,F[zt]);for(let ve=0;ve<Qt.length;ve++){let ke=Qt[ve];Pt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ve+1,0,0,Mt,_t,ke.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ve+1,Ut,Mt,_t,ke.image[zt])}}}R(y)&&y.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Lt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function St(P,y,$,xt,lt,Lt){let Dt=r.convert($.format,$.colorSpace),rt=r.convert($.type),et=E($.internalFormat,Dt,rt,$.normalized,$.colorSpace),Ct=n.get(y),Bt=n.get($);if(Bt.__renderTarget=y,!Ct.__hasExternalTextures){let F=Math.max(1,y.width>>Lt),st=Math.max(1,y.height>>Lt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Lt,et,F,st,y.depth,0,Dt,rt,null):e.texImage2D(lt,Lt,et,F,st,0,Dt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,lt,Bt.__webglTexture,0,ge(y)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,lt,Bt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(P,y,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let xt=y.depthTexture,lt=xt&&xt.isDepthTexture?xt.type:null,Lt=p(y.stencilBuffer,lt),Dt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(y),Lt,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(y),Lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,P)}else{let xt=y.textures;for(let lt=0;lt<xt.length;lt++){let Lt=xt[lt],Dt=r.convert(Lt.format,Lt.colorSpace),rt=r.convert(Lt.type),et=E(Lt.internalFormat,Dt,rt,Lt.normalized,Lt.colorSpace);bt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(y),et,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(y),et,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,et,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(P,y,$){let xt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(y.depthTexture);lt.__renderTarget=y;let Lt=xt?y.depthTexture.image[0]:y.depthTexture.image;(!lt.__webglTexture||Lt.width!==y.width||Lt.height!==y.height)&&(Lt.width=y.width,Lt.height=y.height,y.depthTexture.needsUpdate=!0),xt?dt(y.depthTexture,0):ft(y.depthTexture,0);let Dt=lt.__webglTexture,rt=ge(y),et=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Ct=y.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ui)bt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,et,Dt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,et,Dt,0);else if(y.depthTexture.format===Vi)bt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,et,Dt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,et,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(P){let y=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let xt=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),xt){let lt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,xt.removeEventListener("dispose",lt)};xt.addEventListener("dispose",lt),y.__depthDisposeCallback=lt}y.__boundDepthTexture=xt}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if($)for(let xt=0;xt<6;xt++)vt(y.__webglFramebuffer[xt],P,xt);else P.texture.mipmaps.length>0?vt(y.__webglFramebuffer[0],P,0):vt(y.__webglFramebuffer,P,0);else if($){y.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[xt]),y.__webglDepthbuffer[xt]===void 0)y.__webglDepthbuffer[xt]=i.createRenderbuffer(),oe(y.__webglDepthbuffer[xt],P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=y.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Lt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),oe(y.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(P,y,$){let xt=n.get(P);y!==void 0&&St(xt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Rt(P)}function de(P){let y=P.texture,$=n.get(P),xt=n.get(y);P.addEventListener("dispose",D),w(P);let lt=P.textures,Lt=P.isWebGLCubeRenderTarget===!0,Dt=lt.length>1;if(Dt||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=y.version,a.memory.textures++),Lt){$.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(y.mipmaps.length>0){$.__webglFramebuffer[rt]=[];for(let et=0;et<y.mipmaps.length;et++)$.__webglFramebuffer[rt][et]=i.createFramebuffer()}else $.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){$.__webglFramebuffer=[];for(let rt=0;rt<y.mipmaps.length;rt++)$.__webglFramebuffer[rt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let rt=0,et=lt.length;rt<et;rt++){let Ct=n.get(lt[rt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&bt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let rt=0;rt<lt.length;rt++){let et=lt[rt];$.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[rt]);let Ct=r.convert(et.format,et.colorSpace),Bt=r.convert(et.type),F=E(et.internalFormat,Ct,Bt,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),st=ge(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,$.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),oe($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),te(i.TEXTURE_CUBE_MAP,y);for(let rt=0;rt<6;rt++)if(y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)St($.__webglFramebuffer[rt][et],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et);else St($.__webglFramebuffer[rt],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);R(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let rt=0,et=lt.length;rt<et;rt++){let Ct=lt[rt],Bt=n.get(Ct),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Bt.__webglTexture),te(F,Ct),St($.__webglFramebuffer,P,Ct,i.COLOR_ATTACHMENT0+rt,F,0),R(Ct)&&T(F)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,xt.__webglTexture),te(rt,y),y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)St($.__webglFramebuffer[et],P,y,i.COLOR_ATTACHMENT0,rt,et);else St($.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,rt,0);R(y)?T(rt):y.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Rt(P)}function k(P){let y=P.textures;for(let $=0,xt=y.length;$<xt;$++){let lt=y[$];if(R(lt)&&lt.mipmapsAutoUpdate===!0){let Lt=C(P),Dt=n.get(lt).__webglTexture;e.bindTexture(Lt,Dt),T(Lt),e.unbindTexture()}}}let ze=[];function se(P){if(P.samples>0){if(bt(P)===!1){let y=P.textures,$=P.width,xt=P.height,lt=i.COLOR_BUFFER_BIT,Lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(P),rt=y.length>1;if(rt)for(let Ct=0;Ct<y.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<y.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);let Bt=n.get(y[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,$,xt,0,0,$,xt,lt,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ze.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Ct=0;Ct<y.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);let Bt=n.get(y[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ge(P){return Math.min(s.maxSamples,P.samples)}function bt(P){let y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(P){let y=a.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function Kt(P,y){let $=P.colorSpace,xt=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==jr&&$!==Yn&&(Fe.getTransfer($)===Ye?(xt!==Ci||lt!==si)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",$)),y}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=H,this.getTextureUnits=J,this.setTextureUnits=nt,this.setTexture2D=ft,this.setTexture2DArray=Et,this.setTexture3D=Nt,this.setTextureCube=dt,this.rebindTextures=Ht,this.setupRenderTarget=de,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=bt,this.dispose=W}function m_(i,t){function e(n,s=Yn){let r,a=Fe.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===wh)return i.RGB;if(n===Ci)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Da)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===El||n===wl||n===Tl||n===Al||n===Na||n===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===El)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Ua||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,v=typeof XRWebGLBinding<"u",g=new Jh,m={},b=e.getContextAttributes(),R=null,T=null,C=[],E=[],p=new wt,_=null,w=null,S=new Wn;S.viewport=new We;let A=new Wn;A.viewport=new We;let D=[S,A],I=new ll,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ft=C[j];return ft===void 0&&(ft=new Mr,C[j]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(j){let ft=C[j];return ft===void 0&&(ft=new Mr,C[j]=ft),ft.getGripSpace()},this.getHand=function(j){let ft=C[j];return ft===void 0&&(ft=new Mr,C[j]=ft),ft.getHandSpace()};function Y(j){let ft=E.indexOf(j.inputSource);if(ft===-1)return;let Et=C[ft];Et!==void 0&&(Et.update(j.inputSource,j.frame,c||a),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<C.length;j++){let ft=E[j];ft!==null&&(E[j]=null,C[j].disconnect(ft))}z=null,W=null,g.reset();for(let j in m)delete m[j];if(t.setRenderTarget(R),f=null,u=null,d=null,s=null,T=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(p.width,p.height,!1),w!==null){let j=w.camera;j.fov=w.fov,j.zoom=w.zoom,j.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Nt=null,dt=null;b.depth&&(dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?Vi:Ui,Nt=b.stencil?Xs:pi);let At={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(At),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Tn(u.textureWidth,u.textureHeight,{format:Ci,type:si,depthTexture:new Ri(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:si,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(j){for(let ft=0;ft<j.removed.length;ft++){let Et=j.removed[ft],Nt=E.indexOf(Et);Nt>=0&&(E[Nt]=null,C[Nt].disconnect(Et))}for(let ft=0;ft<j.added.length;ft++){let Et=j.added[ft],Nt=E.indexOf(Et);if(Nt===-1){for(let At=0;At<C.length;At++)if(At>=E.length){E.push(Et),Nt=At;break}else if(E[At]===null){E[At]=Et,Nt=At;break}if(Nt===-1)break}let dt=C[Nt];dt&&dt.connect(Et)}}function X(j,ft){ft===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ft.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ft=j.near,Et=j.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),I.near=A.near=S.near=ft,I.far=A.far=S.far=Et,(z!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,W=I.far),I.layers.mask=j.layers.mask|6,S.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let Nt=j.parent,dt=I.cameras;X(I,Nt);for(let At=0;At<dt.length;At++)X(dt[At],Nt);I.projectionMatrix.copy(S.projectionMatrix),I.projectionMatrixInverse.copy(S.projectionMatrixInverse),w===null&&j.isPerspectiveCamera&&(w={camera:j,fov:j.fov,zoom:j.zoom}),H(j,I,Nt)};function H(j,ft,Et){Et===null?j.matrix.copy(ft.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(ft.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ft.projectionMatrix),j.projectionMatrixInverse.copy(ft.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_r*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(j){return m[j]};let J=null;function nt(j,ft){if(h=ft.getViewerPose(c||a),x=ft,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let Nt=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,Nt=!0);for(let Xt=0;Xt<Et.length;Xt++){let te=Et[Xt],he=null;if(f!==null)he=f.getViewport(te);else{let Tt=d.getViewSubImage(u,te);he=Tt.viewport,Xt===0&&(t.setRenderTargetTextures(T,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(T))}let it=D[Xt];it===void 0&&(it=new Wn,it.layers.enable(Xt),it.viewport=new We,D[Xt]=it),it.matrix.fromArray(te.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(te.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(he.x,he.y,he.width,he.height),Xt===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Nt===!0&&I.cameras.push(it)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Xt=d.getDepthInformation(Et[0]);Xt&&Xt.isValid&&Xt.texture&&g.init(Xt,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Xt=0;Xt<Et.length;Xt++){let te=Et[Xt].camera;if(te){let he=m[te];he||(he=new ha,m[te]=he);let it=d.getCameraImage(te);he.sourceTexture=it}}}}for(let Et=0;Et<C.length;Et++){let Nt=E[Et],dt=C[Et];Nt!==null&&dt!==void 0&&dt.update(Nt,ft,c||a)}J&&J(j,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),x=null}let gt=new af;gt.setAnimationLoop(nt),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}},__=new Ve,gf=new _e;gf.set(-1,0,0,0,1,0,0,0,1);function v_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Fh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,R,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),R=b.envMap,T=b.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=R*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,t,e,n){let s={},r={};function a(b,R){let T=R.program;n.uniformBlockBinding(b,T,s[b.id])}function o(b,R){let T=s[b.id];T===void 0&&(x(b),T=l(b),s[b.id]=T,b.addEventListener("dispose",g));let C=R.program;n.updateUBOMapping(b,C);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let R=i.createBuffer(),T=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(b){let R=s[b.id],T=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,p=T.length;E<p;E++){let _=T[E];if(Array.isArray(_))for(let w=0,S=_.length;w<S;w++)h(_[w],E,w,C);else h(_,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,R,T,C){if(u(b,R,T,C)===!0){let E=b.__offset,p=b.value;if(Array.isArray(p)){let _=0;for(let w=0;w<p.length;w++){let S=p[w],A=v(S,!0);d(S,b.__data,_),_+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function d(b,R,T){typeof b=="number"||typeof b=="boolean"?R[T]=b:b.isMatrix3?(R[T]=b.elements[0],R[T+1]=b.elements[1],R[T+2]=b.elements[2],R[T+3]=0,R[T+4]=b.elements[3],R[T+5]=b.elements[4],R[T+6]=b.elements[5],R[T+7]=0,R[T+8]=b.elements[6],R[T+9]=b.elements[7],R[T+10]=b.elements[8],R[T+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-T),T):b.toArray(R,T)}function u(b,R,T,C){let E=b.value,p=R+"_"+T;if(Array.isArray(E)){C[p]===void 0&&(C[p]=[]);let _=C[p],w=!1;for(let S=0;S<E.length;S++)f(E[S],_,S)===!0&&(w=!0);return w}return f(E,C,p)}function f(b,R,T){if(R[T]===void 0)return typeof b=="number"||typeof b=="boolean"?R[T]=b:ArrayBuffer.isView(b)?R[T]=b.slice():R[T]=b.clone(),!0;{let C=R[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function x(b){let R=b.uniforms,T=0,C=16;for(let p=0,_=R.length;p<_;p++){let w=Array.isArray(R[p])?R[p]:[R[p]];for(let S=0,A=w.length;S<A;S++){let D=w[S],I=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(R[p])||Array.isArray(D.value),W=T;for(let B=0,Z=I.length;B<Z;B++){let X=I[B],H=v(X,z),J=T%C,nt=J%H.boundary,gt=J+nt;T+=nt,gt!==0&&C-gt<H.storage&&(T+=C-gt),B===0&&(W=T),T+=H.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((T-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let E=T%C;return E>0&&(T+=C-E),b.__size=T,b.__cache={},this}function v(b,R){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(b){let R=b.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function S_(){return Wi===null&&(Wi=new ki(M_,16,16,Ms,gi),Wi.name="DFG_LUT",Wi.minFilter=Ln,Wi.magFilter=Ln,Wi.wrapS=Di,Wi.wrapT=Di,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var jl=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=si}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=f,g=new Set([_l,xl,gl]),m=new Set([si,pi,Pr,Xs,fl,pl]),b=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,p=[],_=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,D=null,I=null,z=null,W=null;this._outputColorSpace=Sn;let Y=0,B=0,Z=null,X=-1,H=null,J=new We,nt=new We,gt=null,j=new ie(0),ft=0,Et=e.width,Nt=e.height,dt=1,At=null,ae=null,Xt=new We(0,0,Et,Nt),te=new We(0,0,Et,Nt),he=!1,it=new ps,Tt=new Go,ut=!1,yt=!1,St=new Ve,oe=new V,vt=new We,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function de(){return Z===null?dt:1}let k=n;function ze(M,G){return e.getContext(M,G)}let se,ge,bt,Le,Kt,le,P,y,$,xt,lt,Lt,Dt,rt,et,Ct,Bt,F,st,Mt,_t,Ut,Pt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),k===null){let G="webgl2";if(k=ze(G,M),k===null)throw ze(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(M){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),ue("WebGLRenderer: "+M.message),M}function re(){se=new D1(k),se.init(),_t=new m_(k,se),ge=new S1(k,se,t,_t),bt=new f_(k,se),ge.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),I=k.createFramebuffer(),z=k.createFramebuffer(),W=k.createFramebuffer(),Le=new F1(k),Kt=new jx,le=new p_(k,se,bt,Kt,ge,_t,Le),P=new L1(S),y=new Um(k),Ut=new y1(k,y),$=new N1(k,y,Le,Ut),xt=new B1(k,$,y,Ut,Le),F=new O1(k,ge,le),et=new b1(Kt),lt=new Qx(S,P,se,ge,Ut,et),Lt=new v_(S,Kt),Dt=new e_,rt=new o_(se),Bt=new v1(S,P,bt,xt,x,l),Ct=new d_(S,xt,ge),Pt=new y_(k,Le,ge,bt),st=new M1(k,se,Le),Mt=new U1(k,se,Le),Le.programs=lt.programs,S.capabilities=ge,S.extensions=se,S.properties=Kt,S.renderLists=Dt,S.shadowMap=Ct,S.state=bt,S.info=Le}v!==si&&(w=new k1(v,e.width,e.height,o,s,r));let at=new $h(S,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=se.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=se.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(M){M===void 0||M===dt||(dt=M,this.setSize(Et,Nt,!1))},this.getSize=function(M){return M.set(Et,Nt)},this.setSize=function(M,G,tt=!0){if(at.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=M,Nt=G,e.width=Math.floor(M*dt),e.height=Math.floor(G*dt),tt===!0&&(e.style.width=M+"px",e.style.height=G+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,M,G)},this.getDrawingBufferSize=function(M){return M.set(Et*dt,Nt*dt).floor()},this.setDrawingBufferSize=function(M,G,tt){Et=M,Nt=G,dt=tt,e.width=Math.floor(M*tt),e.height=Math.floor(G*tt),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,M,G)},this.setEffects=function(M){if(v===si){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let G=0;G<M.length;G++)if(M[G].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(J)},this.getViewport=function(M){return M.copy(Xt)},this.setViewport=function(M,G,tt,U){M.isVector4?Xt.set(M.x,M.y,M.z,M.w):Xt.set(M,G,tt,U),bt.viewport(J.copy(Xt).multiplyScalar(de()).round())},this.getScissor=function(M){return M.copy(te)},this.setScissor=function(M,G,tt,U){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,G,tt,U),bt.scissor(nt.copy(te).multiplyScalar(de()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(M){bt.setScissorTest(he=M)},this.setOpaqueSort=function(M){At=M},this.setTransparentSort=function(M){ae=M},this.getClearColor=function(M){return M.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(M=!0,G=!0,tt=!0){let U=0;if(M){let Q=!1;if(Z!==null){let It=Z.texture.format;Q=g.has(It)}if(Q){let It=Z.texture.type,Gt=m.has(It),pt=Bt.getClearColor(),kt=Bt.getClearAlpha(),Yt=pt.r,ee=pt.g,jt=pt.b;Gt?(b[0]=Yt,b[1]=ee,b[2]=jt,b[3]=kt,k.clearBufferuiv(k.COLOR,0,b)):(R[0]=Yt,R[1]=ee,R[2]=jt,R[3]=kt,k.clearBufferiv(k.COLOR,0,R))}else U|=k.COLOR_BUFFER_BIT}G&&(U|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(U|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&k.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),w!==null&&w.dispose(),Bt.dispose(),Dt.dispose(),rt.dispose(),le.dispose(),Kt.dispose(),P.dispose(),xt.dispose(),$.dispose(),Ut.dispose(),Pt.dispose(),lt.dispose(),at.dispose(),at.removeEventListener("sessionstart",qi),at.removeEventListener("sessionend",As),Oe.stop()};function xe(M){M.preventDefault(),Ih("WebGLRenderer: Context Lost."),A=!0}function Qt(){Ih("WebGLRenderer: Context Restored."),A=!1;let M=Le.autoReset,G=Ct.enabled,tt=Ct.autoUpdate,U=Ct.needsUpdate,Q=Ct.type;re(),Le.autoReset=M,Ct.enabled=G,Ct.autoUpdate=tt,Ct.needsUpdate=U,Ct.type=Q}function zt(M){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ve(M){let G=M.target;G.removeEventListener("dispose",ve),ke(G)}function ke(M){Bn(M),Kt.remove(M)}function Bn(M){let G=Kt.get(M).programs;G!==void 0&&(G.forEach(function(tt){lt.releaseProgram(tt)}),(M.isShaderMaterial||M.isNodeMaterial)&&lt.releaseShaderCache(M))}this.renderBufferDirect=function(M,G,tt,U,Q,It){G===null&&(G=Rt);let Gt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,pt=Cs(M,G,tt,U,Q);bt.setMaterial(U,Gt);let kt=tt.index,Yt=1;if(U.wireframe===!0){if(kt=$.getWireframeAttribute(tt),kt===void 0)return;Yt=2}let ee=tt.drawRange,jt=tt.attributes.position,Ft=ee.start*Yt,be=(ee.start+ee.count)*Yt;It!==null&&(Ft=Math.max(Ft,It.start*Yt),be=Math.min(be,(It.start+It.count)*Yt)),kt!==null?(Ft=Math.max(Ft,0),be=Math.min(be,kt.count)):jt!=null&&(Ft=Math.max(Ft,0),be=Math.min(be,jt.count));let sn=be-Ft;if(sn<0||sn===1/0)return;Ut.setup(Q,U,pt,tt,kt);let Je,Ce=st;if(kt!==null&&(Je=y.get(kt),Ce=Mt,Ce.setIndex(Je)),Q.isMesh)U.wireframe===!0?(bt.setLineWidth(U.wireframeLinewidth*de()),Ce.setMode(k.LINES)):Ce.setMode(k.TRIANGLES);else if(Q.isLine){let ln=U.linewidth;ln===void 0&&(ln=1),bt.setLineWidth(ln*de()),Q.isLineSegments?Ce.setMode(k.LINES):Q.isLineLoop?Ce.setMode(k.LINE_LOOP):Ce.setMode(k.LINE_STRIP)}else Q.isPoints?Ce.setMode(k.POINTS):Q.isSprite&&Ce.setMode(k.TRIANGLES);if(Q.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ln=Q._multiDrawStarts,Jt=Q._multiDrawCounts,fn=Q._multiDrawCount,fe=kt?y.get(kt).bytesPerElement:1,Si=Kt.get(U).currentProgram.getUniforms();for(let vn=0;vn<fn;vn++)Si.setValue(k,"_gl_DrawID",vn),Ce.render(ln[vn]/fe,Jt[vn])}else if(Q.isInstancedMesh)Ce.renderInstances(Ft,sn,Q.count);else if(tt.isInstancedBufferGeometry){let ln=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Jt=Math.min(tt.instanceCount,ln);Ce.renderInstances(Ft,sn,Jt)}else Ce.render(Ft,sn)};function Za(M,G,tt,U){D!==null&&M.isNodeMaterial&&D.setObject(U,M),ut===!0&&et.setState(M,tt,!1),M.transparent===!0&&M.side===En&&M.forceSinglePass===!1?(M.side=An,M.needsUpdate=!0,$n(M,G,U),M.side=vs,M.needsUpdate=!0,$n(M,G,U),M.side=En):$n(M,G,U)}this.compile=function(M,G,tt=null){tt===null&&(tt=M),D!==null&&D.renderStart(M,G,tt),E=rt.get(tt),E.init(G),_.push(E),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),M!==tt&&M.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),yt=this.localClippingEnabled,ut=et.init(this.clippingPlanes,yt),ut===!0&&et.setGlobalState(this.clippingPlanes,G),D!==null&&Ct.render(E.state.shadowsArray,tt,G);let U=new Set;return M.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let It=Q.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){let pt=It[Gt];Za(pt,tt,G,Q),U.add(pt)}else Za(It,tt,G,Q),U.add(It)}),E=_.pop(),D!==null&&D.renderEnd(),U},this.compileAsync=function(M,G,tt=null){let U=this.compile(M,G,tt);return new Promise(Q=>{function It(){if(U.forEach(function(Gt){let kt=Kt.get(Gt).currentProgram;(kt===void 0||kt.isReady())&&U.delete(Gt)}),U.size===0){Q(M);return}setTimeout(It,10)}se.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ls=null;function $s(M){ls&&ls(M)}function qi(){Oe.stop()}function As(){Oe.start()}let Oe=new af;Oe.setAnimationLoop($s),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(M){ls=M,at.setAnimationLoop(M),M===null?Oe.stop():Oe.start()},at.addEventListener("sessionstart",qi),at.addEventListener("sessionend",As),this.render=function(M,G){if(G!==void 0&&G.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(M,G);let tt=at.enabled===!0&&at.isPresenting===!0,U=w!==null&&(Z===null||tt)&&w.begin(S,Z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(G),G=at.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,G,Z),E=rt.get(M,_.length),E.init(G),E.state.textureUnits=le.getTextureUnits(),_.push(E),St.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Tt.setFromArrayCamera(G):it.setFromProjectionMatrix(St,_i,G.reversedDepth),yt=this.localClippingEnabled,ut=et.init(this.clippingPlanes,yt),C=Dt.get(M,p.length),C.init(),p.push(C),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Gt=S.xr.getDepthSensingMesh();Gt!==null&&ye(Gt,G,-1/0,S.sortObjects)}ye(M,G,0,S.sortObjects),C.finish(),D!==null&&D.updateLights(E.state.lightsArray),S.sortObjects===!0&&C.sort(At,ae),Ht=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ht&&Bt.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),ut===!0&&et.beginShadows();let Q=E.state.shadowsArray;if(Ct.render(Q,M,G),ut===!0&&et.endShadows(),(U&&w.hasRenderPass())===!1){let Gt=C.opaque,pt=C.transmissive;if(E.setupLights(),G.isArrayCamera){let kt=G.cameras;if(pt.length>0)for(let Yt=0,ee=kt.length;Yt<ee;Yt++){let jt=kt[Yt];wn(Gt,pt,M,jt)}Ht&&Bt.render(M);for(let Yt=0,ee=kt.length;Yt<ee;Yt++){let jt=kt[Yt];Un(C,M,jt,jt.viewport)}}else pt.length>0&&wn(Gt,pt,M,G),Ht&&Bt.render(M),Un(C,M,G)}Z!==null&&B===0&&(le.updateMultisampleRenderTarget(Z),le.updateRenderTargetMipmap(Z)),U&&w.end(S),M.isScene===!0&&M.onAfterRender(S,M,G),Ut.resetDefaultState(),X=-1,H=null,_.pop(),_.length>0?(E=_[_.length-1],le.setTextureUnits(E.state.textureUnits),ut===!0&&et.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,D!==null&&D.renderEnd()};function ye(M,G,tt,U){if(M.visible===!1)return;if(M.layers.test(G.layers)){if(M.isGroup)tt=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(G);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Gt=G.isArrayCamera?Tt:it;if(!M.frustumCulled||M.intersectsFrustum(Gt)){U&&vt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(St);let pt=xt.update(M),kt=M.material;kt.visible&&C.push(M,pt,kt,tt,vt.z,null,G)}}else if(M.isMesh||M.isLine||M.isPoints){let Gt=G.isArrayCamera?Tt:it;if(!M.frustumCulled||M.intersectsFrustum(Gt)){let pt=xt.update(M),kt=M.material;if(U&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),vt.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),vt.copy(pt.boundingSphere.center)),vt.applyMatrix4(M.matrixWorld).applyMatrix4(St)),Array.isArray(kt)){let Yt=pt.groups;for(let ee=0,jt=Yt.length;ee<jt;ee++){let Ft=Yt[ee],be=kt[Ft.materialIndex];be&&be.visible&&C.push(M,pt,be,tt,vt.z,Ft,G)}}else kt.visible&&C.push(M,pt,kt,tt,vt.z,null,G)}}}let It=M.children;for(let Gt=0,pt=It.length;Gt<pt;Gt++)ye(It[Gt],G,tt,U)}function Un(M,G,tt,U){let{opaque:Q,transmissive:It,transparent:Gt}=M;E.setupLightsView(tt),ut===!0&&et.setGlobalState(S.clippingPlanes,tt),U&&bt.viewport(J.copy(U)),Q.length>0&&Se(Q,G,tt),It.length>0&&Se(It,G,tt),Gt.length>0&&Se(Gt,G,tt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function wn(M,G,tt,U){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[U.id]===void 0){let Ft=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[U.id]=new Tn(1,1,{generateMipmaps:!0,type:Ft?gi:si,minFilter:Ws,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let It=E.state.transmissionRenderTarget[U.id],Gt=U.viewport||J;It.setSize(Gt.z*S.transmissionResolutionScale,Gt.w*S.transmissionResolutionScale);let pt=S.getRenderTarget(),kt=S.getActiveCubeFace(),Yt=S.getActiveMipmapLevel();S.setRenderTarget(It),S.getClearColor(j),ft=S.getClearAlpha(),ft<1&&S.setClearColor(16777215,.5),S.clear(),Ht&&Bt.render(tt);let ee=S.toneMapping;S.toneMapping=Gi;let jt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),E.setupLightsView(U),ut===!0&&et.setGlobalState(S.clippingPlanes,U),Se(M,tt,U),le.updateMultisampleRenderTarget(It),le.updateRenderTargetMipmap(It),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let be=0,sn=G.length;be<sn;be++){let Je=G[be],{object:Ce,geometry:ln,material:Jt,group:fn}=Je;if(Jt.side===En&&Ce.layers.test(U.layers)){let fe=Jt.side;Jt.side=An,Jt.needsUpdate=!0,Pi(Ce,tt,U,ln,Jt,fn),Jt.side=fe,Jt.needsUpdate=!0,Ft=!0}}Ft===!0&&(le.updateMultisampleRenderTarget(It),le.updateRenderTargetMipmap(It))}S.setRenderTarget(pt,kt,Yt),S.setClearColor(j,ft),jt!==void 0&&(U.viewport=jt),S.toneMapping=ee}function Se(M,G,tt){let U=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,It=M.length;Q<It;Q++){let Gt=M[Q],{object:pt,geometry:kt,group:Yt}=Gt,ee=Gt.material;ee.allowOverride===!0&&U!==null&&(ee=U),pt.layers.test(tt.layers)&&Pi(pt,G,tt,kt,ee,Yt)}}function Pi(M,G,tt,U,Q,It){D!==null&&Q.isNodeMaterial&&D.setObject(M,Q),M.onBeforeRender(S,G,tt,U,Q,It),M.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Q.onBeforeRender(S,G,tt,U,M,It),Q.transparent===!0&&Q.side===En&&Q.forceSinglePass===!1?(Q.side=An,Q.needsUpdate=!0,S.renderBufferDirect(tt,G,U,Q,M,It),Q.side=vs,Q.needsUpdate=!0,S.renderBufferDirect(tt,G,U,Q,M,It),Q.side=En):S.renderBufferDirect(tt,G,U,Q,M,It),M.onAfterRender(S,G,tt,U,Q,It)}function _c(M){let G=0;for(let tt of M)tt.texture!==null&&G++;return G}function $n(M,G,tt){G.isScene!==!0&&(G=Rt);let U=Kt.get(M),Q=E.state.lights,It=E.state.shadowsArray,Gt=Q.state.version,pt=lt.getParameters(M,Q.state,It,G,tt,E.state.lightProbeGridArray),kt=lt.getProgramCacheKey(pt),Yt=U.programs;U.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?G.environment:null,U.fog=G.fog;let ee=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;U.envMap=P.get(M.envMap||U.environment,ee),U.envMapRotation=U.environment!==null&&M.envMap===null?G.environmentRotation:M.envMapRotation,Yt===void 0&&(M.addEventListener("dispose",ve),Yt=new Map,U.programs=Yt,U.programVariants=new Map);let jt=Yt.get(kt);if(jt!==void 0){if(U.currentProgram===jt&&U.lightsStateVersion===Gt)return Rs(M,pt),jt}else pt.uniforms=lt.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,tt,pt),M.onBeforeCompile(pt,S),jt=lt.acquireProgram(pt,kt),Yt.set(kt,jt),U.uniforms=pt.uniforms;let Ft=U.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ft.clippingPlanes=et.uniform),Rs(M,pt),U.needsLights=Qn(M),U.lightsStateVersion=Gt,U.needsLights&&(Ft.ambientLightColor.value=Q.state.ambient,Ft.sunLights.value=Q.state.sun,Ft.sunLightShadows.value=Q.state.sunShadow,Ft.directionalLights.value=Q.state.directional,Ft.directionalLightShadows.value=Q.state.directionalShadow,Ft.spotLights.value=Q.state.spot,Ft.spotLightShadows.value=Q.state.spotShadow,Ft.rectAreaLights.value=Q.state.rectArea,Ft.ltc_1.value=Q.state.rectAreaLTC1,Ft.ltc_2.value=Q.state.rectAreaLTC2,Ft.pointLights.value=Q.state.point,Ft.pointLightShadows.value=Q.state.pointShadow,Ft.hemisphereLights.value=Q.state.hemi,Ft.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ft.sunShadowCascade.value=Q.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Q.state.spotLightMatrix,Ft.spotLightMap.value=Q.state.spotLightMap,Ft.pointShadowMatrix.value=Q.state.pointShadowMatrix),U.numLightProbeGrids=_c(E.state.lightProbeGridArray),U.currentProgram=jt,U.uniformsList=null,jt}function Yi(M,G,tt,U,Q){let It=Kt.get(M),Gt=It.currentProgram.id+","+U+","+Q,pt=It.programVariants.get(Gt);return pt===void 0?(pt=$n(M,G,tt),It.programVariants.set(Gt,pt)):(It.currentProgram=pt,It.uniformsList=null,It.outputColorSpace=U,It.toneMapping=Q),pt}function nn(M){if(M.uniformsList===null){let G=M.currentProgram.getUniforms();M.uniformsList=Ir.seqWithValue(G.seq,M.uniforms)}return M.uniformsList}function Rs(M,G){let tt=Kt.get(M);tt.outputColorSpace=G.outputColorSpace,tt.batching=G.batching,tt.batchingColor=G.batchingColor,tt.instancing=G.instancing,tt.instancingColor=G.instancingColor,tt.instancingMorph=G.instancingMorph,tt.skinning=G.skinning,tt.morphTargets=G.morphTargets,tt.morphNormals=G.morphNormals,tt.morphColors=G.morphColors,tt.morphTargetsCount=G.morphTargetsCount,tt.numClippingPlanes=G.numClippingPlanes,tt.numIntersection=G.numClipIntersection,tt.vertexAlphas=G.vertexAlphas,tt.vertexTangents=G.vertexTangents,tt.toneMapping=G.toneMapping}function Cs(M,G,tt,U,Q){G.isScene!==!0&&(G=Rt),le.resetTextureUnits();let It=G.fog,Gt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?G.environment:null,pt=Z===null?S.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fe.workingColorSpace,kt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Yt=P.get(U.envMap||Gt,kt),ee=U.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,jt=!!tt.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Ft=!!tt.morphAttributes.position,be=!!tt.morphAttributes.normal,sn=!!tt.morphAttributes.color,Je=Gi;U.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Je=S.toneMapping);let Ce=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ln=Ce!==void 0?Ce.length:0,Jt=Kt.get(U),fn=E.state.lights;if(ut===!0&&(yt===!0||M!==H)){let He=M===H&&U.id===X;et.setState(U,M,He)}let fe=!1,Si=!1;U.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==fn.state.version||Q.isBatchedMesh&&Jt.batching===!1||!Q.isBatchedMesh&&Jt.batching===!0||Q.isBatchedMesh&&Jt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Jt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Jt.instancing===!1||!Q.isInstancedMesh&&Jt.instancing===!0||Q.isSkinnedMesh&&Jt.skinning===!1||!Q.isSkinnedMesh&&Jt.skinning===!0||Q.isInstancedMesh&&Jt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Jt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Jt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Jt.instancingMorph===!1&&Q.morphTexture!==null||Jt.envMap!==Yt||U.fog===!0&&Jt.fog!==It||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==et.numPlanes||Jt.numIntersection!==et.numIntersection)||Jt.vertexAlphas!==ee||Jt.vertexTangents!==jt||Jt.morphTargets!==Ft||Jt.morphNormals!==be||Jt.morphColors!==sn||Jt.morphTargetsCount!==ln||Jt.numLightProbeGrids!==_c(E.state.lightProbeGridArray)?fe=!0:(Jt.outputColorSpace!==pt||Jt.toneMapping!==Je)&&(Si=!0):(fe=!0,Jt.__version=U.version);let vn=Jt.currentProgram;(fe===!0||Si===!0)&&(vn=Si===!0?Yi(U,G,Q,pt,Je):$n(U,G,Q),D&&U.isNodeMaterial&&D.onUpdateProgram(U,vn,Jt));let cs=!1,yn=!1,Zi=!1,De=vn.getUniforms(),pn=Jt.uniforms;if(bt.useProgram(vn.program)&&(cs=!0,yn=!0,Zi=!0),U.id!==X&&(X=U.id,yn=!0),cs||H!==M){bt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),De.setValue(k,"projectionMatrix",M.projectionMatrix),De.setValue(k,"viewMatrix",M.matrixWorldInverse);let cn=De.map.cameraPosition;cn!==void 0&&cn.setValue(k,oe.setFromMatrixPosition(M.matrixWorld)),ge.logarithmicDepthBuffer&&De.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&De.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),H!==M&&(H=M,yn=!0,Zi=!0)}if(Jt.needsLights&&(fn.state.sunShadowMap.length>0&&De.setValue(k,"sunShadowMap",fn.state.sunShadowMap,le),fn.state.directionalShadowMap.length>0&&De.setValue(k,"directionalShadowMap",fn.state.directionalShadowMap,le),fn.state.spotShadowMap.length>0&&De.setValue(k,"spotShadowMap",fn.state.spotShadowMap,le),fn.state.pointShadowMap.length>0&&De.setValue(k,"pointShadowMap",fn.state.pointShadowMap,le)),Q.isSkinnedMesh){De.setOptional(k,Q,"bindMatrix"),De.setOptional(k,Q,"bindMatrixInverse");let He=Q.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),De.setValue(k,"boneTexture",He.boneTexture,le))}Q.isBatchedMesh&&(De.setOptional(k,Q,"batchingTexture"),De.setValue(k,"batchingTexture",Q._matricesTexture,le),De.setOptional(k,Q,"batchingIdTexture"),De.setValue(k,"batchingIdTexture",Q._indirectTexture,le),De.setOptional(k,Q,"batchingColorTexture"),Q._colorsTexture!==null&&De.setValue(k,"batchingColorTexture",Q._colorsTexture,le));let ri=tt.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&F.update(Q,tt,vn),(yn||Jt.receiveShadow!==Q.receiveShadow)&&(Jt.receiveShadow=Q.receiveShadow,De.setValue(k,"receiveShadow",Q.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&G.environment!==null&&(pn.envMapIntensity.value=G.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=S_()),yn){if(De.setValue(k,"toneMappingExposure",S.toneMappingExposure),Jt.needsLights&&Kn(pn,Zi),It&&U.fog===!0&&Lt.refreshFogUniforms(pn,It),Lt.refreshMaterialUniforms(pn,U,dt,Nt,E.state.transmissionRenderTarget[M.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let He=T,cn=0;for(let ai of E.state.lightProbeGridArray)ai.texture!==null&&(He.textures[cn]=ai.texture,He.min[cn]=ai.boundingBox.min,He.max[cn]=ai.boundingBox.max,He.resolution[cn]=ai.resolution,He.intensity[cn]=ai.intensity,cn++);for(let ai in He)He[ai].length=cn;pn.probesSH.value=He.textures,pn.probesMin.value=He.min,pn.probesMax.value=He.max,pn.probesResolution.value=He.resolution,pn.probesIntensity.value=He.intensity}Ir.upload(k,nn(Jt),pn,le)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Ir.upload(k,nn(Jt),pn,le),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&De.setValue(k,"center",Q.center),De.setValue(k,"modelViewMatrix",Q.modelViewMatrix),De.setValue(k,"normalMatrix",Q.normalMatrix),De.setValue(k,"modelMatrix",Q.matrixWorld),U.uniformsGroups!==void 0){let He=U.uniformsGroups;for(let cn=0,ai=He.length;cn<ai;cn++){let Ja=He[cn];Pt.update(Ja,vn),Pt.bind(Ja,vn)}}return vn}function Kn(M,G){M.ambientLightColor.needsUpdate=G,M.sunLights.needsUpdate=G,M.sunLightShadows.needsUpdate=G,M.directionalLights.needsUpdate=G,M.directionalLightShadows.needsUpdate=G,M.pointLights.needsUpdate=G,M.pointLightShadows.needsUpdate=G,M.spotLights.needsUpdate=G,M.spotLightShadows.needsUpdate=G,M.rectAreaLights.needsUpdate=G,M.hemisphereLights.needsUpdate=G}function Qn(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(M,G,tt){let U=Kt.get(M);U.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Kt.get(M.texture).__webglTexture=G,Kt.get(M.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:tt,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,G){let tt=Kt.get(M);tt.__webglFramebuffer=G,tt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(M,G=0,tt=0){Z=M,Y=G,B=tt;let U=null,Q=!1,It=!1;if(M){let pt=Kt.get(M);if(pt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(k.FRAMEBUFFER,pt.__webglFramebuffer),J.copy(M.viewport),nt.copy(M.scissor),gt=M.scissorTest,bt.viewport(J),bt.scissor(nt),bt.setScissorTest(gt),X=-1;return}else if(pt.__webglFramebuffer===void 0)le.setupRenderTarget(M);else if(pt.__hasExternalTextures)le.rebindTextures(M,Kt.get(M.texture).__webglTexture,Kt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ee=M.depthTexture;if(pt.__boundDepthTexture!==ee){if(ee!==null&&Kt.has(ee)&&(M.width!==ee.image.width||M.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(M)}}let kt=M.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);let Yt=Kt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Yt[G])?U=Yt[G][tt]:U=Yt[G],Q=!0):M.samples>0&&le.useMultisampledRTT(M)===!1?U=Kt.get(M).__webglMultisampledFramebuffer:Array.isArray(Yt)?U=Yt[tt]:U=Yt,J.copy(M.viewport),nt.copy(M.scissor),gt=M.scissorTest}else J.copy(Xt).multiplyScalar(dt).round(),nt.copy(te).multiplyScalar(dt).round(),gt=he;if(tt!==0&&(U=I),bt.bindFramebuffer(k.FRAMEBUFFER,U)&&bt.drawBuffers(M,U),bt.viewport(J),bt.scissor(nt),bt.setScissorTest(gt),Q){let pt=Kt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,pt.__webglTexture,tt)}else if(It){let pt=G;for(let kt=0;kt<M.textures.length;kt++){let Yt=Kt.get(M.textures[kt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+kt,Yt.__webglTexture,tt,pt)}}else if(M!==null&&tt!==0){let pt=Kt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,tt)}X=-1};function ni(M){let G=Kt.get(M);return(G.__readFormat!==M.format||G.__readType!==M.type)&&(G.__readFormat=M.format,G.__readType=M.type,G.__formatReadable=ge.textureFormatReadable(M.format),G.__typeReadable=ge.textureTypeReadable(M.type)),G}this.readRenderTargetPixels=function(M,G,tt,U,Q,It,Gt,pt=0){if(!(M&&M.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Gt!==void 0&&(kt=kt[Gt]),Array.isArray(kt)&&(kt=kt[0]),kt){let Yt=bt.getBoundFramebuffer(k.READ_FRAMEBUFFER);bt.bindFramebuffer(k.READ_FRAMEBUFFER,kt);try{let ee=M.textures[pt],jt=ee.format,Ft=ee.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt);let be=ni(ee);if(be.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=M.width-U&&tt>=0&&tt<=M.height-Q&&k.readPixels(G,tt,U,Q,_t.convert(jt),_t.convert(Ft),It)}finally{bt.bindFramebuffer(k.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(M,G,tt,U,Q,It,Gt,pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Gt!==void 0&&(kt=kt[Gt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(G>=0&&G<=M.width-U&&tt>=0&&tt<=M.height-Q){let Yt=bt.getBoundFramebuffer(k.READ_FRAMEBUFFER);bt.bindFramebuffer(k.READ_FRAMEBUFFER,kt);let ee=M.textures[pt],jt=ee.format,Ft=ee.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt);let be=ni(ee);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,sn),k.bufferData(k.PIXEL_PACK_BUFFER,It.byteLength,k.STREAM_READ),k.readPixels(G,tt,U,Q,_t.convert(jt),_t.convert(Ft),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(k.READ_FRAMEBUFFER,Yt);let Je=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Td(k,Je,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,sn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,It),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(sn),k.deleteSync(Je),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,G=null,tt=0){let U=Math.pow(2,-tt),Q=Math.floor(M.image.width*U),It=Math.floor(M.image.height*U),Gt=G!==null?G.x:0,pt=G!==null?G.y:0;le.setTexture2D(M,0),bt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,tt,0,0,Gt,pt,Q,It),bt.unbindTexture()},this.copyTextureToTexture=function(M,G,tt=null,U=null,Q=0,It=0){let Gt,pt,kt,Yt,ee,jt,Ft,be,sn,Je=M.isCompressedTexture?M.mipmaps[It]:M.image;if(tt!==null)Gt=tt.max.x-tt.min.x,pt=tt.max.y-tt.min.y,kt=tt.isBox3?tt.max.z-tt.min.z:1,Yt=tt.min.x,ee=tt.min.y,jt=tt.isBox3?tt.min.z:0;else{let De=Math.pow(2,-Q);Gt=Math.floor(M.width*De),pt=Math.floor(M.height*De),M.isDataArrayTexture?kt=Je.depth:M.isData3DTexture?kt=Math.floor(Je.depth*De):kt=1,Yt=0,ee=0,jt=0}U!==null?(Ft=U.x,be=U.y,sn=U.z):(Ft=0,be=0,sn=0);let Ce=_t.convert(G.format),ln=_t.convert(G.type),Jt;G.isData3DTexture?(le.setTexture3D(G,0),Jt=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(le.setTexture2DArray(G,0),Jt=k.TEXTURE_2D_ARRAY):(le.setTexture2D(G,0),Jt=k.TEXTURE_2D),bt.activeTexture(k.TEXTURE0),bt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),bt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),bt.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let fn=bt.getParameter(k.UNPACK_ROW_LENGTH),fe=bt.getParameter(k.UNPACK_IMAGE_HEIGHT),Si=bt.getParameter(k.UNPACK_SKIP_PIXELS),vn=bt.getParameter(k.UNPACK_SKIP_ROWS),cs=bt.getParameter(k.UNPACK_SKIP_IMAGES);bt.pixelStorei(k.UNPACK_ROW_LENGTH,Je.width),bt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Je.height),bt.pixelStorei(k.UNPACK_SKIP_PIXELS,Yt),bt.pixelStorei(k.UNPACK_SKIP_ROWS,ee),bt.pixelStorei(k.UNPACK_SKIP_IMAGES,jt);let yn=M.isDataArrayTexture||M.isData3DTexture,Zi=G.isDataArrayTexture||G.isData3DTexture;if(M.isDepthTexture){let De=Kt.get(M),pn=Kt.get(G),ri=Kt.get(De.__renderTarget),He=Kt.get(pn.__renderTarget);bt.bindFramebuffer(k.READ_FRAMEBUFFER,ri.__webglFramebuffer),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let cn=0;cn<kt;cn++)yn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.get(M).__webglTexture,Q,jt+cn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.get(G).__webglTexture,It,sn+cn)),k.blitFramebuffer(Yt,ee,Yt+Gt,ee+pt,Ft,be,Ft+Gt,be+pt,k.DEPTH_BUFFER_BIT,k.NEAREST);bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Q!==0||M.isRenderTargetTexture||Kt.has(M)){let De=Kt.get(M),pn=Kt.get(G);bt.bindFramebuffer(k.READ_FRAMEBUFFER,z),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let ri=0;ri<kt;ri++)yn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.__webglTexture,Q,jt+ri):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,De.__webglTexture,Q),Zi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pn.__webglTexture,It,sn+ri):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pn.__webglTexture,It),Q!==0?k.blitFramebuffer(Yt,ee,Yt+Gt,ee+pt,Ft,be,Ft+Gt,be+pt,k.COLOR_BUFFER_BIT,k.NEAREST):Zi?k.copyTexSubImage3D(Jt,It,Ft,be,sn+ri,Yt,ee,Gt,pt):k.copyTexSubImage2D(Jt,It,Ft,be,Yt,ee,Gt,pt);bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Zi?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Jt,It,Ft,be,sn,Gt,pt,kt,Ce,ln,Je.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(Jt,It,Ft,be,sn,Je.width,Je.height,kt,Ce,Je.data):k.texSubImage3D(Jt,It,Ft,be,sn,Gt,pt,kt,Ce,ln,Je):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,It,Ft,be,Gt,pt,Ce,ln,Je.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,It,Ft,be,Je.width,Je.height,Ce,Je.data):k.texSubImage2D(k.TEXTURE_2D,It,Ft,be,Gt,pt,Ce,ln,Je);bt.pixelStorei(k.UNPACK_ROW_LENGTH,fn),bt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fe),bt.pixelStorei(k.UNPACK_SKIP_PIXELS,Si),bt.pixelStorei(k.UNPACK_SKIP_ROWS,vn),bt.pixelStorei(k.UNPACK_SKIP_IMAGES,cs),It===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(Jt),bt.unbindTexture()},this.initRenderTarget=function(M){Kt.get(M).__webglFramebuffer===void 0&&le.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?le.setTextureCube(M,0):M.isData3DTexture?le.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?le.setTexture2DArray(M,0):le.setTexture2D(M,0),bt.unbindTexture()},this.resetState=function(){Y=0,B=0,Z=null,bt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var b_=new ie,ti=new Int32Array(12),E_=Math.sqrt(3),nc=1/3;function Ga(i,t){let e=new Xn(i,t);return e.setUsage(Ch),e}function Va(i,t){i.clearUpdateRanges(),i.addUpdateRange(0,t),i.needsUpdate=!0}function w_(i,t,e,n,s){if(n!=null){if(n.isColor===!0)return n;if(Array.isArray(n))return s.setRGB(Math.min(Math.abs(n[0]),1),Math.min(Math.abs(n[1]),1),Math.min(Math.abs(n[2]),1));try{return s.set(n)}catch{}}return s.setRGB(i,t,e)}function xf(i,t,e,n,s,r,a,o){let l=s*3;if(a[s]!==o){a[s]=o;let c=i[t-1]-i[t+1],h=i[t-e]-i[t+e],d=i[t-n]-i[t+n],u=c*c+h*h+d*d;if(u>0){let f=1/Math.sqrt(u);c*=f,h*=f,d*=f}r[l]=c,r[l+1]=h,r[l+2]=d}return l}function T_(i,t,e){return i[t]<e|(i[t+1]<e)<<1|(i[t+2]<e)<<2|(i[t+3]<e)<<3|(i[t+4]<e)<<4|(i[t+5]<e)<<5|(i[t+6]<e)<<6|(i[t+7]<e)<<7|(i[t+8]<e)<<8|(i[t+9]<e)<<9|(i[t+10]<e)<<10|(i[t+11]<e)<<11|(i[t+12]<e)<<12|(i[t+13]<e)<<13|(i[t+14]<e)<<14|(i[t+15]<e)<<15|(i[t+16]<e)<<16|(i[t+17]<e)<<17|(i[t+18]<e)<<18|(i[t+19]<e)<<19|(i[t+20]<e)<<20|(i[t+21]<e)<<21|(i[t+22]<e)<<22|(i[t+23]<e)<<23|(i[t+24]<e)<<24|(i[t+25]<e)<<25|(i[t+26]<e)<<26|(i[t+27]<e)<<27|(i[t+28]<e)<<28|(i[t+29]<e)<<29|(i[t+30]<e)<<30|(i[t+31]<e)<<31}var sc=class extends Ot{constructor(t,e,n=!1,s=!1,r=1e4){let a=new dn;a.boundingSphere=new zi(new V,E_),a.setDrawRange(0,0),super(a,e),this.isMarchingCubes=!0,this.isolation=80,this.resolution=0,this.size=0,this.size2=0,this.size3=0,this.halfsize=0,this.delta=0,this.yd=0,this.zd=0,this.field=new Float32Array(0),this.palette=null;let o=r*3,l=r*3,c=l>=65535?Uint32Array:Uint16Array;this.indexArray=new c(o),this.positionArray=new Float32Array(l*3),this.normalArray=new Float32Array(l*3),this.uvArray=null,this.colorArray=null,a.setIndex(Ga(this.indexArray,1)),a.setAttribute("position",Ga(this.positionArray,3)),a.setAttribute("normal",Ga(this.normalArray,3)),this._enableUvs=!1,this._enableColors=!1,this._maxIndexCount=o,this._maxVertexCount=l,this._vertexCount=0,this._indexCount=0,this._overflow=!1,this._paletteWeight=null,this._paletteDirty=!1,this._planeValues=new Float32Array(0),this._wordsPerRow=0,this._bits0=new Uint32Array(0),this._bits1=new Uint32Array(0),this._packedSliceOr=0,this._packedSliceAnd=-1,this._edgeX0=new Int32Array(0),this._edgeX1=new Int32Array(0),this._edgeY0=new Int32Array(0),this._edgeY1=new Int32Array(0),this._edgeZ0=new Int32Array(0),this._normalSlice0=new Float32Array(0),this._normalSlice1=new Float32Array(0),this._normalStamp0=new Int32Array(0),this._normalStamp1=new Int32Array(0),this._stamp=0,this._stamp0=0,this._stamp1=0,this._blurBuffer=null,this._blurRow0=null,this._blurRow1=null,this.init(t),this.enableUvs=n,this.enableColors=s}get enableUvs(){return this._enableUvs}set enableUvs(t){this._enableUvs=!!t,this._enableUvs&&this.uvArray===null&&(this.uvArray=new Float32Array(this._maxVertexCount*2),this.geometry.setAttribute("uv",Ga(this.uvArray,2)))}get enableColors(){return this._enableColors}set enableColors(t){this._enableColors=!!t,this._enableColors&&(this.colorArray===null&&(this.colorArray=new Float32Array(this._maxVertexCount*3),this.geometry.setAttribute("color",Ga(this.colorArray,3))),this.palette===null&&this.size3>0&&(this.palette=new Float32Array(this.size3*3),this._paletteWeight=new Float32Array(this.size3)))}init(t){if(t===this.resolution&&this.size3>0){this.reset(),this.geometry.setDrawRange(0,0);return}let e=t,n=e*e,s=n*e;this.resolution=e,this.size=e,this.size2=n,this.size3=s,this.halfsize=e*.5,this.delta=e>0?2/e:0,this.yd=e,this.zd=n,this.field=new Float32Array(s),this._planeValues=new Float32Array(e),this._enableColors&&s>0?(this.palette=new Float32Array(s*3),this._paletteWeight=new Float32Array(s)):(this.palette=null,this._paletteWeight=null),this._paletteDirty=!1;let r=Math.max(0,e-2),a=r+31>>>5,o=r*(a+1);this._wordsPerRow=a,this._bits0=new Uint32Array(o),this._bits1=new Uint32Array(o),this._edgeX0=new Int32Array(n),this._edgeX1=new Int32Array(n),this._edgeY0=new Int32Array(n),this._edgeY1=new Int32Array(n),this._edgeZ0=new Int32Array(n),this._normalSlice0=new Float32Array(n*3),this._normalSlice1=new Float32Array(n*3),this._normalStamp0=new Int32Array(n),this._normalStamp1=new Int32Array(n),this._stamp=0,this._blurBuffer=null,this._blurRow0=null,this._blurRow1=null,this._vertexCount=0,this._indexCount=0,this.geometry.setDrawRange(0,0)}addBall(t,e,n,s,r,a){if(s===0||r<=0)return;let o=Math.sign(s),l=Math.abs(s),c=l/r,h=c-1e-6;if(h<=0)return;let d=this.size,u=this.size2,f=1/d,x=Math.sqrt(c),v=d*x,g=t*d,m=e*d,b=n*d,R=Math.max(1,Math.floor(g-v)),T=Math.min(d-1,Math.ceil(g+v)),C=Math.max(1,Math.floor(m-v)),E=Math.min(d-1,Math.ceil(m+v)),p=Math.max(1,Math.floor(b-v)),_=Math.min(d-1,Math.ceil(b+v));if(R>=T||C>=E||p>=_)return;let w=this.field,S=this._enableColors&&o>0,A=r*o,D=0,I=0,z=0,W=0,Y=null,B=null;if(S){let Z=w_(t,e,n,a,b_);D=Z.r,I=Z.g,z=Z.b,W=1/x,Y=this.palette,B=this._paletteWeight,this._paletteDirty=!0}for(let Z=p;Z<_;Z++){let X=Z*f-n,H=X*X,J=h-H;if(J<=0)continue;let nt=Z*u;for(let gt=C;gt<E;gt++){let j=gt*f-e,ft=j*j,Et=J-ft;if(Et<=0)continue;let Nt=Math.sqrt(Et),dt=Math.max(R,Math.floor((t-Nt)*d)),At=Math.min(T,Math.ceil((t+Nt)*d)),ae=nt+gt*d,Xt=ft+H;if(S)for(let te=dt;te<At;te++){let he=te*f-t,it=he*he+Xt;if(it<h){let Tt=ae+te;w[Tt]+=l/(1e-6+it)-r;let ut=Math.sqrt(it)*W,yt=1-ut*ut*ut*(ut*(ut*6-15)+10),St=Tt*3;Y[St]+=D*yt,Y[St+1]+=I*yt,Y[St+2]+=z*yt,B[Tt]+=yt}}else for(let te=dt;te<At;te++){let he=te*f-t,it=he*he+Xt;it<h&&(w[ae+te]+=s/(1e-6+it)-A)}}}}addPlaneX(t,e){let n=this._computePlaneValues(t,e);if(n===0)return;let s=this.size,r=this.size2,a=this.field,o=this._planeValues;for(let l=0;l<s;l++){let c=l*r;for(let h=0;h<s;h++){let d=c+h*s;for(let u=0;u<n;u++)a[d+u]+=o[u]}}}addPlaneY(t,e){let n=this._computePlaneValues(t,e);if(n===0)return;let s=this.size,r=this.size2,a=this.field,o=this._planeValues;for(let l=0;l<s;l++){let c=l*r;for(let h=0;h<n;h++){let d=o[h],u=c+h*s;for(let f=0;f<s;f++)a[u+f]+=d}}}addPlaneZ(t,e){let n=this._computePlaneValues(t,e);if(n===0)return;let s=this.size2,r=this.field,a=this._planeValues;for(let o=0;o<n;o++){let l=a[o],c=o*s,h=c+s;for(let d=c;d<h;d++)r[d]+=l}}setCell(t,e,n,s){this.field[this.size2*n+this.size*e+t]=s}getCell(t,e,n){return this.field[this.size2*n+this.size*e+t]}blur(t=1){let e=this.size;if(e<=1||t===0)return;let n=this.size2,s=e-1,r=this.field;this._blurBuffer===null&&(this._blurBuffer=new Float32Array(this.size3),this._blurRow0=new Float32Array(e),this._blurRow1=new Float32Array(e));let a=this._blurBuffer,o=this._blurRow0,l=this._blurRow1;for(let c=0;c<e;c++){let h=c*n;for(let d=0;d<e;d++){let u=h+d*e;a[u]=(r[u]+r[u+1])*.5;for(let f=1;f<s;f++){let x=u+f;a[x]=(r[x-1]+r[x]+r[x+1])*nc}a[u+s]=(r[u+s-1]+r[u+s])*.5}}for(let c=0;c<e;c++){let h=c*n;for(let u=0;u<e;u++){let f=a[h+u];o[u]=f,a[h+u]=(f+a[h+e+u])*.5}for(let u=1;u<s;u++){let f=h+u*e,x=f+e;for(let g=0;g<e;g++){let m=a[f+g];l[g]=m,a[f+g]=(o[g]+m+a[x+g])*nc}let v=o;o=l,l=v}let d=h+s*e;for(let u=0;u<e;u++)a[d+u]=(o[u]+a[d+u])*.5}for(let c=0;c<e;c++){let h=c*n;if(c>0&&c<s){let d=h-n,u=h+n;if(t===1)for(let f=0;f<n;f++)r[h+f]=(a[d+f]+a[h+f]+a[u+f])*nc;else for(let f=0;f<n;f++)r[h+f]+=t*((a[d+f]+a[h+f]+a[u+f])*nc-r[h+f])}else{let d=h+(c===0?n:-n);if(t===1)for(let u=0;u<n;u++)r[h+u]=(a[h+u]+a[d+u])*.5;else for(let u=0;u<n;u++)r[h+u]+=t*((a[h+u]+a[d+u])*.5-r[h+u])}}}reset(){this.field.fill(0),this.palette!==null&&(this._enableColors||this._paletteDirty)&&(this.palette.fill(0),this._paletteWeight.fill(0),this._paletteDirty=!1)}update(){let t=this.size,e=this.geometry;if(t<4){e.setDrawRange(0,0);return}this._stamp>1073741823-t&&(this._normalStamp0.fill(0),this._normalStamp1.fill(0),this._stamp=0),this._vertexCount=0,this._indexCount=0,this._overflow=!1;let n=this.size2,s=t-2,r=t-3,a=r+31>>>5,o=r&31,l=o===0?-1:4294967295>>>32-o|0,c=this._wordsPerRow+1,h=this.delta,d=this._bits0,u=this._bits1;this._packSlice(1,d);let f=this._packedSliceOr,x=this._packedSliceAnd;this._stamp0=++this._stamp;t:for(let m=1;m<s;m++){this._packSlice(m+1,u);let b=this._packedSliceOr,R=this._packedSliceAnd;if(this._stamp1=++this._stamp,(f|b)!==0&&(x&R)!==-1){let C=m*n,E=m*h-1;for(let p=1;p<s;p++){let _=(p-1)*c,w=_+c,S=p*t,A=C+S,D=p*h-1;for(let I=0;I<a;I++){let z=d[_+I],W=d[w+I],Y=u[_+I],B=u[w+I],Z=z>>>1|d[_+I+1]<<31,X=W>>>1|d[w+I+1]<<31,H=Y>>>1|u[_+I+1]<<31,J=B>>>1|u[w+I+1]<<31,nt=z|W|Y|B|Z|X|H|J,gt=z&W&Y&B&Z&X&H&J,j=I===a-1?l:-1,ft=nt&~gt&j;if(ft===0)continue;let Et=(I<<5)+1;for(;ft!==0;){let Nt=ft&-ft,dt=31-Math.clz32(Nt);ft^=Nt;let At=z>>>dt&1|(Z>>>dt&1)<<1|(X>>>dt&1)<<2|(W>>>dt&1)<<3|(Y>>>dt&1)<<4|(H>>>dt&1)<<5|(J>>>dt&1)<<6|(B>>>dt&1)<<7,ae=Et+dt;if(!this._polygonizeCell(ae,p,m,ae*h-1,D,E,A+ae,S+ae,At))break t}}}}let T=d;d=u,u=T,f=b,x=R,this._swapSlices()}this._bits0=d,this._bits1=u;let v=this._indexCount,g=this._vertexCount;e.setDrawRange(0,v),v>0&&(Va(e.index,v),Va(e.getAttribute("position"),g*3),Va(e.getAttribute("normal"),g*3),this._enableUvs&&Va(e.getAttribute("uv"),g*2),this._enableColors&&Va(e.getAttribute("color"),g*3)),this._overflow&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")}_swapSlices(){let t=this._edgeX0;this._edgeX0=this._edgeX1,this._edgeX1=t;let e=this._edgeY0;this._edgeY0=this._edgeY1,this._edgeY1=e;let n=this._normalSlice0;this._normalSlice0=this._normalSlice1,this._normalSlice1=n;let s=this._normalStamp0;this._normalStamp0=this._normalStamp1,this._normalStamp1=s,this._stamp0=this._stamp1}_computePlaneValues(t,e){if(t<=0||e<=0)return 0;let n=this.size,s=1/n,r=this._planeValues,a=Math.min(Math.ceil(n*Math.sqrt(t/e)),n),o=0;for(let l=0;l<a;l++){let c=l*s,h=t/(1e-4+c*c)-e;if(h<=0)break;r[o++]=h}return o}_packSlice(t,e){let n=this.field,s=this.size,r=s-2,a=this._wordsPerRow+1,o=r>>>5,l=r&31,c=l===0?0:~(4294967295>>>32-l|0),h=this.isolation,d=t*this.size2,u=0,f=-1;for(let x=1;x<=r;x++){let v=d+x*s+1,g=(x-1)*a;for(let m=0;m<o;m++){let b=T_(n,v+(m<<5),h);e[g+m]=b,u|=b,f&=b}if(l>0){let m=v+(o<<5),b=0;for(let R=0;R<l;R++)n[m+R]<h&&(b|=1<<R);e[g+o]=b,u|=b,f&=b|c}}this._packedSliceOr=u,this._packedSliceAnd=f}_polygonizeCell(t,e,n,s,r,a,o,l,c){let h=A_[c],d=this.yd,u=this.zd,f=this.delta,x=s+f,v=r+f,g=a+f,m=o+1,b=o+d,R=m+d,T=o+u,C=m+u,E=b+u,p=l+1,_=l+d,w=p+d,S=t>1,A=e>1,D=n>1,I=this._edgeX0,z=this._edgeX1,W=this._edgeY0,Y=this._edgeY1,B=this._edgeZ0;if(h&1&&(ti[0]=A||D?I[l]:I[l]=this._emitEdge(o,l,s,r,a,0,!1)),h&2&&(ti[1]=D?W[p]:W[p]=this._emitEdge(m,p,x,r,a,1,!1)),h&4&&(ti[2]=D?I[_]:I[_]=this._emitEdge(b,_,s,v,a,0,!1)),h&8&&(ti[3]=S||D?W[l]:W[l]=this._emitEdge(o,l,s,r,a,1,!1)),h&16&&(ti[4]=A?z[l]:z[l]=this._emitEdge(T,l,s,r,g,0,!0)),h&32&&(ti[5]=Y[p]=this._emitEdge(C,p,x,r,g,1,!0)),h&64&&(ti[6]=z[_]=this._emitEdge(E,_,s,v,g,0,!0)),h&128&&(ti[7]=S?Y[l]:Y[l]=this._emitEdge(T,l,s,r,g,1,!0)),h&256&&(ti[8]=S||A?B[l]:B[l]=this._emitEdge(o,l,s,r,a,2,!1)),h&512&&(ti[9]=A?B[p]:B[p]=this._emitEdge(m,p,x,r,a,2,!1)),h&1024&&(ti[10]=B[w]=this._emitEdge(R,w,x,v,a,2,!1)),h&2048&&(ti[11]=S?B[_]:B[_]=this._emitEdge(b,_,s,v,a,2,!1)),this._overflow)return!1;let Z=this.indexArray,X=this._maxIndexCount,H=c<<4,J=this._indexCount;for(let nt=0;ic[H+nt]!==-1;nt+=3){if(J+3>X)return this._indexCount=J,this._overflow=!0,!1;Z[J]=ti[ic[H+nt]],Z[J+1]=ti[ic[H+nt+1]],Z[J+2]=ti[ic[H+nt+2]],J+=3}return this._indexCount=J,!0}_emitEdge(t,e,n,s,r,a,o){let l=this._vertexCount;if(l>=this._maxVertexCount)return this._overflow=!0,-1;this._vertexCount=l+1;let c=this.yd,h=this.zd,d=this.delta,u=this.field,f=a===2,x=a===0?1:c,v=t+(f?h:x),g=f?e:e+x,m=u[t],b=(this.isolation-m)/(u[v]-m),R=a===0?n+b*d:n,T=a===1?s+b*d:s,C=f?r+b*d:r,E=l*3,p=this.positionArray;p[E]=R,p[E+1]=T,p[E+2]=C;let _=!f&&o,w=f||o,S=_?this._normalSlice1:this._normalSlice0,A=w?this._normalSlice1:this._normalSlice0,D=xf(u,t,c,h,e,S,_?this._normalStamp1:this._normalStamp0,_?this._stamp1:this._stamp0),I=xf(u,v,c,h,g,A,w?this._normalStamp1:this._normalStamp0,w?this._stamp1:this._stamp0),z=S[D]+(A[I]-S[D])*b,W=S[D+1]+(A[I+1]-S[D+1])*b,Y=S[D+2]+(A[I+2]-S[D+2])*b,B=z*z+W*W+Y*Y;if(B>0){let X=1/Math.sqrt(B);z*=X,W*=X,Y*=X}let Z=this.normalArray;if(Z[E]=z,Z[E+1]=W,Z[E+2]=Y,this._enableUvs){let X=l*2;this.uvArray[X]=R,this.uvArray[X+1]=C}if(this._enableColors){let X=this.palette,H=this._paletteWeight,J=H[t],nt=H[v],gt=J>1?1/J:1,j=nt>1?1/nt:1,ft=t*3,Et=v*3,Nt=X[ft]*gt,dt=X[ft+1]*gt,At=X[ft+2]*gt,ae=this.colorArray;ae[E]=Nt+(X[Et]*j-Nt)*b,ae[E+1]=dt+(X[Et+1]*j-dt)*b,ae[E+2]=At+(X[Et+2]*j-At)*b}return l}},A_=new Uint16Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),ic=new Int8Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var Ur=function(i,t){let s=i,r=Wa[t],a=null,o=0,l=null,c=[],h={},d=function(p,_){o=s*4+17,a=(function(w){let S=new Array(w);for(let A=0;A<w;A+=1){S[A]=new Array(w);for(let D=0;D<w;D+=1)S[A][D]=null}return S})(o),u(0,0),u(o-7,0),u(0,o-7),v(),x(),m(p,_),s>=7&&g(p),l==null&&(l=T(s,r,c)),b(l,_)},u=function(p,_){for(let w=-1;w<=7;w+=1)if(!(p+w<=-1||o<=p+w))for(let S=-1;S<=7;S+=1)_+S<=-1||o<=_+S||(0<=w&&w<=6&&(S==0||S==6)||0<=S&&S<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=S&&S<=4?a[p+w][_+S]=!0:a[p+w][_+S]=!1)},f=function(){let p=0,_=0;for(let w=0;w<8;w+=1){d(!0,w);let S=bs.getLostPoint(h);(w==0||p>S)&&(p=S,_=w)}return _},x=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},v=function(){let p=bs.getPatternPosition(s);for(let _=0;_<p.length;_+=1)for(let w=0;w<p.length;w+=1){let S=p[_],A=p[w];if(a[S][A]==null)for(let D=-2;D<=2;D+=1)for(let I=-2;I<=2;I+=1)D==-2||D==2||I==-2||I==2||D==0&&I==0?a[S+D][A+I]=!0:a[S+D][A+I]=!1}},g=function(p){let _=bs.getBCHTypeNumber(s);for(let w=0;w<18;w+=1){let S=!p&&(_>>w&1)==1;a[Math.floor(w/3)][w%3+o-8-3]=S}for(let w=0;w<18;w+=1){let S=!p&&(_>>w&1)==1;a[w%3+o-8-3][Math.floor(w/3)]=S}},m=function(p,_){let w=r<<3|_,S=bs.getBCHTypeInfo(w);for(let A=0;A<15;A+=1){let D=!p&&(S>>A&1)==1;A<6?a[A][8]=D:A<8?a[A+1][8]=D:a[o-15+A][8]=D}for(let A=0;A<15;A+=1){let D=!p&&(S>>A&1)==1;A<8?a[8][o-A-1]=D:A<9?a[8][15-A-1+1]=D:a[8][15-A-1]=D}a[o-8][8]=!p},b=function(p,_){let w=-1,S=o-1,A=7,D=0,I=bs.getMaskFunction(_);for(let z=o-1;z>0;z-=2)for(z==6&&(z-=1);;){for(let W=0;W<2;W+=1)if(a[S][z-W]==null){let Y=!1;D<p.length&&(Y=(p[D]>>>A&1)==1),I(S,z-W)&&(Y=!Y),a[S][z-W]=Y,A-=1,A==-1&&(D+=1,A=7)}if(S+=w,S<0||o<=S){S-=w,w=-w;break}}},R=function(p,_){let w=0,S=0,A=0,D=new Array(_.length),I=new Array(_.length);for(let B=0;B<_.length;B+=1){let Z=_[B].dataCount,X=_[B].totalCount-Z;S=Math.max(S,Z),A=Math.max(A,X),D[B]=new Array(Z);for(let gt=0;gt<D[B].length;gt+=1)D[B][gt]=255&p.getBuffer()[gt+w];w+=Z;let H=bs.getErrorCorrectPolynomial(X),nt=Xa(D[B],H.getLength()-1).mod(H);I[B]=new Array(H.getLength()-1);for(let gt=0;gt<I[B].length;gt+=1){let j=gt+nt.getLength()-I[B].length;I[B][gt]=j>=0?nt.getAt(j):0}}let z=0;for(let B=0;B<_.length;B+=1)z+=_[B].totalCount;let W=new Array(z),Y=0;for(let B=0;B<S;B+=1)for(let Z=0;Z<_.length;Z+=1)B<D[Z].length&&(W[Y]=D[Z][B],Y+=1);for(let B=0;B<A;B+=1)for(let Z=0;Z<_.length;Z+=1)B<I[Z].length&&(W[Y]=I[Z][B],Y+=1);return W},T=function(p,_,w){let S=_f.getRSBlocks(p,_),A=vf();for(let I=0;I<w.length;I+=1){let z=w[I];A.put(z.getMode(),4),A.put(z.getLength(),bs.getLengthInBits(z.getMode(),p)),z.write(A)}let D=0;for(let I=0;I<S.length;I+=1)D+=S[I].dataCount;if(A.getLengthInBits()>D*8)throw"code length overflow. ("+A.getLengthInBits()+">"+D*8+")";for(A.getLengthInBits()+4<=D*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=D*8||(A.put(236,8),A.getLengthInBits()>=D*8));)A.put(17,8);return R(A,S)};h.addData=function(p,_){_=_||"Byte";let w=null;switch(_){case"Numeric":w=R_(p);break;case"Alphanumeric":w=C_(p);break;case"Byte":w=P_(p);break;case"Kanji":w=I_(p);break;default:throw"mode:"+_}c.push(w),l=null},h.isDark=function(p,_){if(p<0||o<=p||_<0||o<=_)throw p+","+_;return a[p][_]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let _=_f.getRSBlocks(p,r),w=vf();for(let A=0;A<c.length;A++){let D=c[A];w.put(D.getMode(),4),w.put(D.getLength(),bs.getLengthInBits(D.getMode(),p)),D.write(w)}let S=0;for(let A=0;A<_.length;A++)S+=_[A].dataCount;if(w.getLengthInBits()<=S*8)break}s=p}d(!1,f())},h.createTableTag=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+_+"px;",w+='">',w+="<tbody>";for(let S=0;S<h.getModuleCount();S+=1){w+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+p+"px;",w+=" height: "+p+"px;",w+=" background-color: ",w+=h.isDark(S,A)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},h.createSvgTag=function(p,_,w,S){let A={};typeof arguments[0]=="object"&&(A=arguments[0],p=A.cellSize,_=A.margin,w=A.alt,S=A.title),p=p||2,_=typeof _>"u"?p*4:_,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let D=h.getModuleCount()*p+_*2,I,z,W,Y,B="",Z;for(Z="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",B+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',B+=A.scalable?"":' width="'+D+'px" height="'+D+'px"',B+=' viewBox="0 0 '+D+" "+D+'" ',B+=' preserveAspectRatio="xMinYMin meet"',B+=S.text||w.text?' role="img" aria-labelledby="'+C([S.id,w.id].join(" ").trim())+'"':"",B+=">",B+=S.text?'<title id="'+C(S.id)+'">'+C(S.text)+"</title>":"",B+=w.text?'<description id="'+C(w.id)+'">'+C(w.text)+"</description>":"",B+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',B+='<path d="',W=0;W<h.getModuleCount();W+=1)for(Y=W*p+_,I=0;I<h.getModuleCount();I+=1)h.isDark(W,I)&&(z=I*p+_,B+="M"+z+","+Y+Z);return B+='" stroke="transparent" fill="black"/>',B+="</svg>",B},h.createDataURL=function(p,_){p=p||2,_=typeof _>"u"?p*4:_;let w=h.getModuleCount()*p+_*2,S=_,A=w-_;return U_(w,w,function(D,I){if(S<=D&&D<A&&S<=I&&I<A){let z=Math.floor((D-S)/p),W=Math.floor((I-S)/p);return h.isDark(W,z)?0:1}else return 1})},h.createImgTag=function(p,_,w){p=p||2,_=typeof _>"u"?p*4:_;let S=h.getModuleCount()*p+_*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(p,_),A+='"',A+=' width="',A+=S,A+='"',A+=' height="',A+=S,A+='"',w&&(A+=' alt="',A+=C(w),A+='"'),A+="/>",A};let C=function(p){let _="";for(let w=0;w<p.length;w+=1){let S=p.charAt(w);switch(S){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=S;break}}return _},E=function(p){p=typeof p>"u"?2:p;let w=h.getModuleCount()*1+p*2,S=p,A=w-p,D,I,z,W,Y,B={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},X="";for(D=0;D<w;D+=2){for(z=Math.floor((D-S)/1),W=Math.floor((D+1-S)/1),I=0;I<w;I+=1)Y="\u2588",S<=I&&I<A&&S<=D&&D<A&&h.isDark(z,Math.floor((I-S)/1))&&(Y=" "),S<=I&&I<A&&S<=D+1&&D+1<A&&h.isDark(W,Math.floor((I-S)/1))?Y+=" ":Y+="\u2588",X+=p<1&&D+1>=A?Z[Y]:B[Y];X+=`
`}return w%2&&p>0?X.substring(0,X.length-w-1)+Array(w+1).join("\u2580"):X.substring(0,X.length-1)};return h.createASCII=function(p,_){if(p=p||1,p<2)return E(_);p-=1,_=typeof _>"u"?p*2:_;let w=h.getModuleCount()*p+_*2,S=_,A=w-_,D,I,z,W,Y=Array(p+1).join("\u2588\u2588"),B=Array(p+1).join("  "),Z="",X="";for(D=0;D<w;D+=1){for(z=Math.floor((D-S)/p),X="",I=0;I<w;I+=1)W=1,S<=I&&I<A&&S<=D&&D<A&&h.isDark(z,Math.floor((I-S)/p))&&(W=0),X+=W?Y:B;for(z=0;z<p;z+=1)Z+=X+`
`}return Z.substring(0,Z.length-1)},h.renderTo2dContext=function(p,_){_=_||2;let w=h.getModuleCount();for(let S=0;S<w;S++)for(let A=0;A<w;A++)p.fillStyle=h.isDark(S,A)?"black":"white",p.fillRect(A*_,S*_,_,_)},h};Ur.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Ur.createStringToBytes=function(i,t){let e=(function(){let s=D_(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),d=r(),u=String.fromCharCode(l<<8|c),f=h<<8|d;o[u]=f,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Jn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Wa={L:1,M:0,Q:3,H:2},Ss={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},bs=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Ss.PATTERN000:return function(o,l){return(o+l)%2==0};case Ss.PATTERN001:return function(o,l){return o%2==0};case Ss.PATTERN010:return function(o,l){return l%3==0};case Ss.PATTERN011:return function(o,l){return(o+l)%3==0};case Ss.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ss.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ss.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ss.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Xa([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Xa([1,Es.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Jn.MODE_NUMBER:return 10;case Jn.MODE_ALPHA_NUM:return 9;case Jn.MODE_8BIT_BYTE:return 8;case Jn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Jn.MODE_NUMBER:return 12;case Jn.MODE_ALPHA_NUM:return 11;case Jn.MODE_8BIT_BYTE:return 16;case Jn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Jn.MODE_NUMBER:return 14;case Jn.MODE_ALPHA_NUM:return 13;case Jn.MODE_8BIT_BYTE:return 16;case Jn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1){let f=0,x=a.isDark(d,u);for(let v=-1;v<=1;v+=1)if(!(d+v<0||o<=d+v))for(let g=-1;g<=1;g+=1)u+g<0||o<=u+g||v==0&&g==0||x==a.isDark(d+v,u+g)&&(f+=1);f>5&&(l+=3+f-5)}for(let d=0;d<o-1;d+=1)for(let u=0;u<o-1;u+=1){let f=0;a.isDark(d,u)&&(f+=1),a.isDark(d+1,u)&&(f+=1),a.isDark(d,u+1)&&(f+=1),a.isDark(d+1,u+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)a.isDark(d,u)&&!a.isDark(d,u+1)&&a.isDark(d,u+2)&&a.isDark(d,u+3)&&a.isDark(d,u+4)&&!a.isDark(d,u+5)&&a.isDark(d,u+6)&&(l+=40);for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,d)&&!a.isDark(u+1,d)&&a.isDark(u+2,d)&&a.isDark(u+3,d)&&a.isDark(u+4,d)&&!a.isDark(u+5,d)&&a.isDark(u+6,d)&&(l+=40);let c=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1)a.isDark(u,d)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),Es=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Xa=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Es.gexp(Es.glog(n.getAt(a))+Es.glog(s.getAt(o)));return Xa(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Es.glog(n.getAt(0))-Es.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Es.gexp(Es.glog(s.getAt(o))+r);return Xa(a,0).mod(s)},n},_f=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case Wa.L:return i[(s-1)*4+0];case Wa.M:return i[(s-1)*4+1];case Wa.Q:return i[(s-1)*4+2];case Wa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],d=a[c*3+1],u=a[c*3+2];for(let f=0;f<h;f+=1)l.push(t(d,u))}return l},e})(),vf=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},R_=function(i){let t=Jn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},C_=function(i){let t=Jn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},P_=function(i){let t=Jn.MODE_8BIT_BYTE,e=i,n=Ur.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},I_=function(i){let t=Jn.MODE_KANJI,e=i,n=Ur.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},yf=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},L_=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},D_=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},N_=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,d){s[h*e+c]=d},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,d=o(h);c.writeByte(h);let u=0;for(;d.length-u>255;)c.writeByte(255),c.writeBytes(d,u,255),u+=255;c.writeByte(d.length-u),c.writeBytes(d,u,d.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,d=0,u=0,f={};return f.write=function(x,v){if(x>>>v)throw"length over";for(;d+v>=8;)h.writeByte(255&(x<<d|u)),v-=8-d,x>>>=8-d,u=0,d=0;u=x<<d|u,d=d+v},f.flush=function(){d>0&&h.writeByte(u)},f},o=function(c){let h=1<<c,d=(1<<c)+1,u=c+1,f=l();for(let b=0;b<h;b+=1)f.add(String.fromCharCode(b));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(d));let x=yf(),v=a(x);v.write(h,u);let g=0,m=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let b=String.fromCharCode(s[g]);g+=1,f.contains(m+b)?m=m+b:(v.write(f.indexOf(m),u),f.size()<4095&&(f.size()==1<<u&&(u+=1),f.add(m+b)),m=b)}return v.write(f.indexOf(m),u),v.write(d,u),v.flush(),x.toByteArray()},l=function(){let c={},h=0,d={};return d.add=function(u){if(d.contains(u))throw"dup key:"+u;c[u]=h,h+=1},d.size=function(){return h},d.indexOf=function(u){return c[u]},d.contains=function(u){return typeof c[u]<"u"},d};return r},U_=function(i,t,e){let n=N_(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=yf();n.write(s);let r=L_(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Mf=Ur,bS=Ur.stringToBytes;var qa=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t),n},ws=(i,t=1,e=t)=>{let n=new ns(i);return n.wrapS=n.wrapT=Ni,n.repeat.set(t,e),n.colorSpace=Yn,n.anisotropy=8,n},Fr=i=>()=>(i=i*16807%2147483647)/2147483647,Kh=(i,t,e)=>{let n=Fr(e),s=new Float32Array(i*i);for(let[r,a,o]of t){let l=Float32Array.from({length:r*a},n);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let d=h/i*r,u=c/i*a,f=d|0,x=u|0,v=R=>R*R*(3-2*R),g=v(d-f),m=v(u-x),b=(R,T)=>l[T%a*r+R%r];s[c*i+h]+=o*((b(f,x)*(1-g)+b(f+1,x)*g)*(1-m)+(b(f,x+1)*(1-g)+b(f+1,x+1)*g)*m)}}return s},ac=(i,t,e,n)=>qa(t,e,s=>{let r=s.createImageData(t,e),a=r.data;for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=(i[o*t+(l+t-1)%t]-i[o*t+(l+1)%t])*n,h=(i[(o+1)%e*t+l]-i[(o+e-1)%e*t+l])*n,d=127.5/Math.hypot(c,h,1),u=(o*t+l)*4;a[u]=127.5+c*d,a[u+1]=127.5+h*d,a[u+2]=127.5+d,a[u+3]=255}s.putImageData(r,0,0)}),Qh=(i,t,e,n,s)=>{let r=1e9,a=-1e9;for(let o of i)r=Math.min(r,o),a=Math.max(a,o);return qa(t,e,o=>{let l=o.createImageData(t,e);for(let c=0;c<i.length;c++)l.data[c*4]=l.data[c*4+1]=l.data[c*4+2]=255*(n+(s-n)*(i[c]-r)/(a-r)),l.data[c*4+3]=255;o.putImageData(l,0,0)})},jh=(i,t,e,n,s={},r)=>{i.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 sfW;`).replace("#include <project_vertex>",`#include <project_vertex>
sfW = (modelMatrix * vec4(transformed, 1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 sfW;
`+e);for(let[o,l]of n)a.fragmentShader=a.fragmentShader.replace(o,o+`
`+l)},i.customProgramCacheKey=()=>r,i.needsUpdate=!0},bf="float sfH(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float sfN(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(sfH(i), sfH(i + vec2(1., 0.)), f.x), mix(sfH(i + vec2(0., 1.)), sfH(i + 1.), f.x), f.y); }";function Ef(i,...t){let s=qa(1024,512,c=>c.drawImage(i,0,0,1024,512)).getContext("2d").getImageData(0,0,1024,512).data,r=new Float32Array(1024*512),a=new Float32Array(1024*512);for(let c=0;c<r.length;c++)r[c]=(s[c*4]*.3+s[c*4+1]*.59+s[c*4+2]*.11)/255;for(let c=0;c<1024;c++){let h=0;for(let d=-12;d<12;d++)h+=r[(d+512)%512*1024+c];for(let d=0;d<512;d++)h+=r[(d+12)%512*1024+c]-r[(d-12+512)%512*1024+c],a[d*1024+c]=r[d*1024+c]-h/24}let o=ws(ac(a,1024,512,9)),l=ws(Qh(a,1024,512,.78,.5));for(let c of t)c.normalMap=o,c.normalScale.set(.55,.55),c.roughnessMap=l,c.roughness=.82,jh(c,"",bf,[["#include <map_fragment>","float sfP = sfN(sfW.xz * vec2(.55, 1.7) + sfW.y) * .65 + sfN(sfW.xz * vec2(1.9, 6.3) + 7.) * .35; diffuseColor.rgb *= .84 + .32 * sfP; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, .98, .86), sfP);"]],{},"counter")}function oc(i,t){jh(i,"",bf,[["#include <color_fragment>",`vec2 sfU = ${t?"vec2(sfW.y, sfW.x + sfW.z * .7)":"vec2(sfW.x, sfW.y + sfW.z)"}; float sfG = sfN(sfU * vec2(2.4, 46.)) * .5 + sfN(sfU * vec2(6., 130.) + 3.) * .3 + sfN(sfU * vec2(.8, 5.) + 9.) * .2; diffuseColor.rgb *= .82 + .36 * sfG;`],["#include <roughnessmap_fragment>","roughnessFactor = clamp(roughnessFactor + (.5 - sfG) * .35, .3, 1.);"]],{},t?"boards up":"boards")}function lc(i,t,e){return jh(i,"","uniform vec3 sfC; uniform float sfK;",[["#include <emissivemap_fragment>","float sfE = pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 2.); float sfB = max(0., dot(normalize(vViewPosition), normalize((viewMatrix * vec4(.45, .5, -.75, 0.)).xyz)) * -.5 + .5); totalEmissiveRadiance += diffuseColor.rgb * sfC * sfK * (.35 + sfE * .9) * sfB;"]],{sfC:{value:new ie(t)},sfK:{value:e}},"through"),i}var F_,wf=()=>F_??=(()=>{let i=Kh(256,[[3,4,1],[7,9,.35],[2,13,.25]],11),t=Kh(256,[[128,128,1],[64,64,.6],[9,7,.5]],5),e=Kh(256,[[4,128,1],[9,256,.8],[2,32,.5]],23);return{wrap:ws(ac(i,256,256,5),1,1.4),fine:ws(ac(t,256,256,.9),9,4),fineR:ws(Qh(t,256,256,.78,1),9,4),brush:ws(ac(e,256,256,.7),3,1),brushR:ws(Qh(e,256,256,.62,1),3,1)}})(),O_=i=>{let t=Fr(77);return ws(qa(512,512,e=>{e.fillStyle="#383838",e.fillRect(0,0,512,512);for(let n=0;n<11;n++){let s=t()*512,r=t()*512,a=t()*3;e.save(),e.translate(s,r),e.rotate(a),e.scale(1,1.35),e.globalAlpha=.5+t()*.4;let o=e.createRadialGradient(0,0,2,0,0,26);o.addColorStop(0,"#999"),o.addColorStop(1,"#9990"),e.fillStyle=o,e.fillRect(-28,-28,56,56),e.strokeStyle="#ddd",e.lineWidth=1;for(let l=3;l<24;l+=2.6)e.beginPath(),e.ellipse(0,6,l,l*.9,0,Math.PI*.9+t()*.3,Math.PI*2.1-t()*.3),e.stroke();e.restore()}e.globalAlpha=.35,e.strokeStyle="#bbb";for(let n=0;n<9;n++){let s=t()*512,r=t()*512;e.lineWidth=5+t()*12,e.beginPath(),e.moveTo(s,r),e.quadraticCurveTo(s+60*t(),r+30,s+120*t(),r+20*t()),e.stroke()}}))},Sf,cc=new Set,Tf=i=>(i.clearcoatNormalMap=wf().wrap,i.clearcoatNormalScale=new wt(.16,.16),i.clearcoatRoughness=.1,cc.add(i),i);function Af({lid:i,side:t,face:e,black:n,trim:s}){let r=wf();for(let a of[i,t,n])a.normalMap=r.fine,a.normalScale.set(.35,.35),a.roughnessMap=r.fineR;i.roughness=t.roughness=.58,e.normalMap=r.brush,e.normalScale.set(.3,.3),e.roughnessMap=r.brushR,e.roughness=.52,s.roughnessMap=r.brushR,s.roughness=.4}function rc(i,t,e,[n,s,r],a,o,l={}){let c=Math.round(260),h=new ns(qa(Math.round(t*c),Math.round(e*c),u=>{u.scale(c,c),o(u,t,e)}));h.colorSpace=Sn,h.anisotropy=8;let d=new Ot(new on(t,e),new en({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.6,...l}));return d.rotation.set(-Math.PI/2,0,a),d.position.set(n,s,r),d.receiveShadow=!0,d.raycast=()=>{},d.visible=!1,i.add(d),d}function Rf({sc:i,pl:t,LEDGE:e,FLOOR:n,TOP:s,DEEP:r}){let a=(u,f,x,v,g,m,b,R,T,C)=>{u.lineCap="round";for(let E=0;E<x;E++){let p=g+f()*b,_=m+f()*R,w=(f()-.5)*1.5,S=T*(.3+f());u.strokeStyle=v,u.globalAlpha=.08+f()**2*.42,u.lineWidth=C*(.5+f()),u.beginPath(),u.moveTo(p,_),u.quadraticCurveTo(p+Math.cos(w)*S*.5+(f()-.5)*.03,_+Math.sin(w)*S*.5+(f()-.5)*.03,p+Math.cos(w)*S,_+Math.sin(w)*S),u.stroke()}u.globalAlpha=1},o=(u,f,x)=>rc(t,2.66,r-.04,[0,s+.005,-r/2],0,(v,g,m)=>{let b=Fr(x);for(let R=0;R<f;R++){let T=b()**2.2,C=b(),E=C<.4?T*g*.5:C<.8?g-T*g*.5:b()*g,p=b()*m;v.fillStyle=`rgba(205,198,190,${.04+b()*.13})`,v.beginPath(),v.arc(E,p,.002+b()*.003,0,7),v.fill()}a(v,b,u,"#b9b5c4",.06,m*.62,g-.2,m*.32,.22,.003),a(v,b,u>>1,"#1b1a20",.06,m*.7,g-.2,m*.25,.16,.004)},{roughness:.45,metalness:.2}),l=(u,f)=>rc(i,6.4,1.6,[0,e+.002,1.36],0,(x,v,g)=>{let m=Fr(f);a(x,m,u,"#4a2a12",.2,.1,v-.6,g-.2,.34,.006),a(x,m,u,"#c9925e",.2,.1,v-.6,g-.2,.22,.004)},{opacity:.8}),c=(u,f)=>rc(i,6.4,1.1,[0,n+.002,-.2],0,(x,v,g)=>{let m=Fr(f);a(x,m,u,"#4a2a12",.2,.1,v-.6,g-.2,.3,.006),a(x,m,u,"#c9925e",.2,.1,v-.6,g-.2,.2,.004)},{opacity:.75}),h=(u,f,x,v,g)=>rc(i,.62*x,.62*x,[u,e+.003,f],v,(m,b)=>{let R=Fr(v*997|1),T=b/2;for(let C=0;C<260;C++){let E=C/260*Math.PI*2,p=.5+.5*Math.sin(E*2+v)*Math.cos(E+v*3);m.strokeStyle=`rgba(58,26,8,${(.12+p*.5)*g})`,m.lineWidth=.008+p*.016+R()*.004,m.beginPath(),m.arc(T,T,b*.39+(R()-.5)*.004,E,E+.06),m.stroke()}m.strokeStyle=`rgba(58,26,8,${.12*g})`,m.lineWidth=.05,m.beginPath(),m.arc(T,T,b*.37,.5,3.6),m.stroke();for(let C=0;C<6;C++)m.fillStyle=`rgba(58,26,8,${.35*g})`,m.beginPath(),m.arc(T+(R()-.5)*b*.9,T+(R()-.5)*b*.9,.006+R()*.011,0,7),m.fill()},{roughness:.35}),d=[[],[o(7,900,31),l(9,41),c(6,43)],[o(24,3600,51),l(30,61),c(20,63),h(-1.95,1.72,1,1,1),h(-1.7,1.86,1,4,.55)]];return u=>{d.forEach((f,x)=>f.forEach(v=>{v.visible=x===u})),u&&(Sf??=O_());for(let f of cc){let x=u?Sf:null,v=!f.clearcoatRoughnessMap!=!x;f.clearcoatRoughnessMap=x,f.clearcoatRoughness=u?[0,.45,.75][u]:.1,v&&(f.needsUpdate=!0)}}}var z_={c:[[.4767,0],[.477,.0208],[.4749,.0415],[.4652,.0612],[.4702,.0829],[.4694,.1041],[.458,.1227],[.4498,.1418],[.4511,.1642],[.4589,.1901],[.4547,.212],[.4479,.2332],[.441,.2546],[.4414,.2812],[.4355,.305],[.4251,.3262],[.4117,.3455],[.3975,.3643],[.3854,.3854],[.3693,.403],[.3514,.4188],[.3394,.4423],[.3188,.4553],[.3018,.4737],[.2821,.4886],[.2609,.5012],[.2398,.5143],[.2226,.5374],[.2009,.5521],[.1804,.5722],[.1574,.5876],[.1344,.6061],[.1075,.6098],[.0819,.6221],[.0547,.6251],[.0275,.6302],[0,.63],[-.0277,.6336],[-.0556,.6359],[-.0829,.6296],[-.1111,.6303],[-.136,.6134],[-.1609,.6005],[-.1862,.5905],[-.2101,.5771],[-.2318,.5597],[-.2472,.5302],[-.2659,.5108],[-.285,.4936],[-.3049,.4786],[-.3183,.4546],[-.3313,.4317],[-.346,.4124],[-.3581,.3908],[-.3659,.3659],[-.376,.3446],[-.3862,.3241],[-.3967,.3044],[-.4041,.283],[-.4083,.2601],[-.4164,.2404],[-.425,.2213],[-.4305,.2007],[-.4335,.1795],[-.4354,.1585],[-.4331,.1366],[-.4355,.1167],[-.4377,.097],[-.4391,.0774],[-.447,.0588],[-.4475,.0391],[-.4562,.0199],[-.4625,0]]},Cf={c:["#1a1022","#54446a"]},Pf=(i,t,e)=>{let n=(d,u,f)=>{let x=Math.sin(d*127.1+u*311.7+f*74.7)*43758.5453;return x-Math.floor(x)},s=Math.floor(i),r=Math.floor(t),a=Math.floor(e),o=i-s,l=t-r,c=e-a,h=(d,u,f)=>d+(u-d)*f*f*(3-2*f);return h(h(h(n(s,r,a),n(s+1,r,a),o),h(n(s,r+1,a),n(s+1,r+1,a),o),l),h(h(n(s,r,a+1),n(s+1,r,a+1),o),h(n(s,r+1,a+1),n(s+1,r+1,a+1),o),l),c)},hc=1.2,k_=.42,H_={},If=(i,t)=>H_[i]??=(()=>{let e=new ya().load("geode/"+i,()=>uc.f());return t&&(e.colorSpace=Sn),e.anisotropy=8,e})(),uc={f(){}};function tu(i,t="c"){let e=new tn,n=z_[t].slice(i>0?0:36,i>0?37:73).map(([R,T])=>[R*hc,T*hc]);i>0?n[36][0]=0:n[0][0]=0;let s=[0,0,0],r=[.5,30/900],a=[];for(let[R,T]of n)s.push(R,T,0),r.push(.5+R/hc,(30+1200*T/hc)/900);for(let R=1;R<n.length;R++)a.push(0,R,R+1);let o=new dn;o.setAttribute("position",new Ie(s,3)),o.setAttribute("uv",new Ie(r,2)),o.setIndex(a),o.computeVertexNormals();let l=new ii({color:"#969696",envMapIntensity:.7,map:If(`geode-${t}.webp`,1),bumpMap:If(`geode-${t}-map.webp`),bumpScale:3,roughness:.3,clearcoat:.55,clearcoatRoughness:.08});lc(l,"#ffb0e0",.55),e.add(new Ot(o,l));let c=9,h=[],d=[],u=[],f=new ie(Cf[t][0]),x=new ie(Cf[t][1]),v=new ie;for(let R=0;R<=c;R++){let T=R/c*Math.PI/2,C=Math.cos(T)**.75,E=-k_*Math.sin(T);n.forEach(([p,_])=>{let w=Pf(p*11+40,_*11,E*11+20),S=Pf(p*34+9,_*34,E*34),A=R?C*(1+(w-.45)*.17+(S-.5)*.07):1;h.push(p*A,_*A,E+(R?(S-.5)*.03:0)),v.copy(f).lerp(x,Math.min(1,w*.55+S*.6)),d.push(v.r,v.g,v.b)})}let g=n.length;for(let R=0;R<c;R++)for(let T=0;T<g-1;T++){let C=R*g+T,E=C+g;u.push(C,E,C+1,C+1,E,E+1)}{let R=i>0?g-1:0,T=h.length/3;h.push(0,0,0),v.copy(f).lerp(x,.3),d.push(v.r,v.g,v.b);for(let C=0;C<c;C++)u.push(T,C*g+R,(C+1)*g+R)}let m=new dn;m.setAttribute("position",new Ie(h,3)),m.setAttribute("color",new Ie(d,3)),m.setIndex(u);let b=m.toNonIndexed();return b.computeVertexNormals(),e.add(new Ot(b,new en({vertexColors:!0,roughness:.92,flatShading:!0,side:En}))),e}var dc=class extends Oi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new qn;t.deleteAttribute("uv");let e=new en({side:An}),n=new en,s=new ba(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ot(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new oa(t,n,6),o=new bn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ot(t,Or(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ot(t,Or(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ot(t,Or(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ot(t,Or(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Ot(t,Or(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Ot(t,Or(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Or(i){return new _a({color:0,emissive:16777215,emissiveIntensity:i})}function Lf(i,t,e=21){let n=[],s=0,r=20,a=null,o=!1,l=c=>(i=c,n=[],s=0,r=8,c);return{get at(){return i},get done(){return o},feed(c){if(o||!(c>0))return null;if(r>0&&c<400)return r--,null;if(c>4e3||(n.push(c),s+=c,n.length<45&&!(s>2600&&n.length>=6)))return null;let h=n.sort((d,u)=>d-u)[n.length>>1];return n=[],s=0,h<=e?(a=null,null):(a??={at:i,m:h},i<t-1?l(i+1):(o=!0,h>a.m*.87&&a.at!==i?l(a.at):null))}}}function Df({touch:i,cores:t=4,memory:e=4,renderer:n=""}){return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(n)?4:i?t>=8&&e>=6||/apple/i.test(n)?1:2:/mali-[t4]|adreno \(tm\) [345]|hd graphics [2345]\d{2,3}\b/i.test(n)||t<=2?2:0}var Ya=9.6,fc=Ee,Nf=Nh.lerp;fc.shadowmap_pars_fragment=fc.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap[\s\S]*?\) \* 0\.2;/,"int taps = shadowMapSize.x > 4000. ? 18 : shadowMapSize.x > 2000. ? 11 : 6; shadow = 0.; for (int i = 0; i < taps; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, taps, phi) * radius, shadowCoord.z)); shadow /= float(taps);");fc.shadowmap_pars_fragment.includes("int taps")||console.warn("Shadows: the 3D library changed, using its own softness");var eu={Room:{key:["#fff4e6",5.2],rim:["#ff7ac0",1.2],at:[-3.4,4.4,4.3],env:.68},Sunset:{key:["#ffe0bd",6.2],rim:["#ff5fa8",1.8],at:[-4.4,3.5,4.1],env:.72,sky:["#54463f","#cdb09c","#7466a8"],panels:[[-7,3,5,3,3,"#ffcf94",20],[6,2,-5,5,2,"#ff8fbe",5],[0,9,2,7,3,"#d9ccff",5],[5,4,7,3.5,4,"#ffeedd",7]]},Studio:{key:["#ffffff",5.4],rim:["#cfe0ff",1.6],at:[-2.8,5,4.2],env:.66,sky:["#3a3a40","#75777f","#50535c"],panels:[[-6,4,5,2.4,6,"#ffffff",13],[6.5,3,5,2.4,6,"#eef3ff",11],[0,9,1,8,3,"#ffffff",8],[0,2,-8,9,.5,"#ffffff",6]]},Neon:{key:["#dcd2ff",4.8],rim:["#ff2fa0",2.8],at:[-3.4,4.4,4.2],env:.8,sky:["#1c1238","#4a3a86","#33307a"],panels:[[-7,2.5,4,1,7,"#ff5fb4",18],[7,2.5,4,1,7,"#3fe8d6",18],[0,8,2,8,1.2,"#b79aff",16],[0,1,-8,9,.6,"#ffae60",8],[0,3,9,6,2,"#ffffff",5]]}},G_={key:["#ffffff",1.7],rim:["#ff7ac0",1.1],at:[-2,3,5],env:1},Uf=["ACES","AgX","Neutral","None"],Ts=[{ratio:2,map:4096,looks:20,bloom:!0,mirror:26,blur:26,air:!0,smooth:4},{ratio:1.5,map:2048,looks:12,bloom:!0,mirror:16,blur:14,air:!0,smooth:4},{ratio:1.25,map:2048,looks:0,bloom:!0,smooth:4},{ratio:1,map:1024,looks:0,bloom:!1,smooth:2},{ratio:1,plain:!0}],Ff={on:!0,level:matchMedia("(pointer: coarse)").matches?"Medium":"High",mood:"Room",env:1,key:1,rim:1,shadow:!0,shadowDark:.85,shadowSoft:.07,ao:!0,aoPower:1,aoSize:.22,bloom:!0,bloomPower:.55,bloomSize:.6,tone:"ACES",exposure:1.08,grade:!0,contrast:1.06,color:1.08,warm:0,tint:0,vignette:.28,mirror:1,blur:1,air:1},V_="varying vec2 u; void main() { u = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",W_=`uniform float fxOn, fxExp; vec3 unfilm(vec3 c) { const mat3 A = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777), B = mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602); vec3 y = clamp(inverse(B) * min(c, vec3(.95)), 0., .97), a = 1. - .983729 * y, b = .0245786 - .432951 * y, k = 9.0537e-5 + .238081 * y; return max(inverse(A) * ((-b + sqrt(b * b + 4. * a * k)) / (2. * a)), 0.) * .6 / fxExp; }
`;function Of(i,t,e,n,s){let r={...Ff},a=()=>!r.on||Ts[r.level].plain,o={fxOn:{value:1},fxExp:{value:1}},l=new ie("#ff9a4a"),c=new wt,h=[],d=[],u=null,f=null,x=[],v=!0,g=1,m=new Lr(i),b={},R=vt=>b[vt]??=(()=>{let Rt=eu[vt];if(!Rt.sky)return m.fromScene(new dc,.03).texture;let Ht=new Oi,[de,k,ze]=Rt.sky.map(ge=>new ie(ge));Ht.add(new Ot(new ss(20,32,24),new On({side:An,uniforms:{a:{value:de},b:{value:k},c:{value:ze}},vertexShader:"varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 a, b, c; varying vec3 p; void main() { float y = normalize(p).y; gl_FragColor = vec4(y < 0. ? mix(b * .6, a, smoothstep(0., .35, -y)) : mix(b, c, smoothstep(0., .7, y)), 1.); }"})));for(let[ge,bt,Le,Kt,le,P,y]of Rt.panels){let $=new Ot(new on(Kt,le),new hn({color:new ie(P).multiplyScalar(y),side:En}));$.position.set(ge,bt,Le),$.lookAt(0,0,0),Ht.add($)}let se=m.fromScene(Ht,.02).texture;return Ht.traverse(ge=>{ge.geometry?.dispose(),ge.material?.dispose()}),se})(),T={env:null},C={key:new ie("#fff"),rim:new ie("#ff7ac0"),k:1.7,r:1.1,at:new V(-2,3,5)},E=new ie,p=new V;n.shadow.camera.left=-Ya/2,n.shadow.camera.right=Ya/2,n.shadow.camera.top=Ya/2,n.shadow.camera.bottom=-Ya/2,n.shadow.camera.near=.5,n.shadow.camera.far=14,n.shadow.bias=-4e-4,n.shadow.normalBias=.014,i.shadowMap.type=Vs,t.add(n.target),n.target.position.set(0,-.35,-.6);let _=new Ot(new dn().setAttribute("position",new Ie([-1,-1,0,3,-1,0,-1,3,0],3))),w=new Oi,S=new Gs;_.frustumCulled=!1,w.add(_);let A=(vt,Rt,Ht)=>new On({vertexShader:V_,fragmentShader:vt,uniforms:Rt,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:rs,...Ht}),D=(vt,Rt)=>{_.material=vt,i.setRenderTarget(Rt),i.render(w,S)},I=vt=>Object.fromEntries(Object.entries(vt).map(([Rt,Ht])=>[Rt,{value:Ht}])),z="uniform sampler2D dep; uniform vec4 lens; float deep(vec2 p) { float d = textureLod(dep, p, 0.).r; return lens.x * lens.y / (lens.y - d * (lens.y - lens.x)); } vec3 at(vec2 p) { float z = deep(p); return vec3((p * 2. - 1.) * z / lens.zw, z); }",W=A(`varying vec2 u; uniform vec2 px; uniform float size, looks; ${z}
    void main() { vec3 p = at(u); if (p.z > lens.y * .9) { gl_FragColor = vec4(1.); return; } vec3 l = p - at(u - vec2(px.x, 0.)), r = at(u + vec2(px.x, 0.)) - p, d = p - at(u - vec2(0., px.y)), t = at(u + vec2(0., px.y)) - p, n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(d.z) < abs(t.z) ? d : t)); if (n.z > 0.) n = -n;
      float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831853, sum = 0.; vec2 reach = min(size / p.z * lens.zw * .5, vec2(.25));
      for (float i = 0.; i < looks; i++) { float k = (i + .5) / looks, w = a + i * 2.3999632; vec3 q = at(u + vec2(cos(w), sin(w)) * reach * k) - p; float dd = dot(q, q), f = max(0., 1. - dd / (size * size)); sum += f * f * max(0., dot(q, n) / sqrt(dd + 1e-6) - .12); }
      gl_FragColor = vec4(clamp(1. - 4.6 * sum / looks, 0., 1.), 0., 0., 1.); }`,I({dep:null,lens:new We,px:new wt,size:.2,looks:12})),Y=A(`varying vec2 u; uniform sampler2D tex; uniform vec2 way; ${z} void main() { float z = deep(u), s = 0., n = 0.; for (float i = -3.; i <= 3.; i++) { vec2 p = u + way * i; float w = exp(-i * i / 7.) * max(.001, 1. - abs(deep(p) - z) * 14.); s += textureLod(tex, p, 0.).r * w; n += w; } gl_FragColor = vec4(s / n, 0., 0., 1.); }`,I({tex:null,dep:null,lens:new We,way:new wt})),B=A(`varying vec2 u; uniform sampler2D pic; uniform vec3 up, tops, out3; uniform vec2 rim; uniform float looks; ${z}
    void main() { gl_FragColor = vec4(0.); vec3 p = at(u); if (p.z > lens.y * .5) return; float y = tops.x + dot(p, up); if (min(abs(y - tops.y), abs(y - tops.z)) > .004 + p.z * .0008) return; if (abs(y - tops.z) < abs(y - tops.y) && rim.x + dot(p, out3) > rim.y) return; /* in front of the counter's edge nothing is wood at that height: it's the player's tray, and that is plastic */
      vec3 d = normalize(p), r = reflect(d, up); float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), t = .012, last = 0.; vec3 q; vec2 s; bool hit = false;
      for (float i = 0.; i < looks; i++) { last = t; t = .012 + 1.9 * pow((i + .3 + n * .7) / looks, 1.7); q = p + up * .006 + r * t; s = q.xy * lens.zw / q.z * .5 + .5; if (s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1.) return; float g = q.z - deep(s); if (g > .002 && g < .06 + (t - last) * 1.4) { hit = true; break; } }
      if (!hit) return; float a = last, b = t; for (int i = 0; i < 5; i++) { float m = (a + b) * .5; q = p + up * .006 + r * m; s = q.xy * lens.zw / q.z * .5 + .5; if (q.z - deep(s) > .002) b = m; else a = m; } if (abs(tops.x + dot(at(s), up) - y) < .012) return;
      vec4 c = textureLod(pic, s, 0.); float bare = 1. - max(0., dot(-d, up)), f = (.10 + .9 * pow(bare, 3.)) * exp(-b * 1.5) * smoothstep(0., .06, s.x) * smoothstep(1., .94, s.x) * smoothstep(1., .9, s.y); gl_FragColor = vec4(min(c.rgb / max(c.a, .01), vec3(6.)) * f, f); }`,I({pic:null,dep:null,lens:new We,up:new V,tops:new V,out3:new V,rim:new wt,looks:20})),Z=A("varying vec2 u; uniform sampler2D tex; uniform vec2 way; void main() { vec4 s = vec4(0.); float n = 0.; for (float i = -4.; i <= 4.; i++) { float w = exp(-i * i / 9.); s += textureLod(tex, u + way * i, 0.) * w; n += w; } gl_FragColor = s / n; }",I({tex:null,way:new wt})),X=A("varying vec2 u; uniform sampler2D tex, own, dep; uniform vec2 lens, px; float far(float d) { return lens.x * lens.y / (lens.y - d * (lens.y - lens.x)); } void main() { vec4 c = textureLod(tex, u, 0.); /* what is behind something else, even by a hair (the inside of the player behind its front), must not glow: measured as a real distance, however far away the camera is */ float d = 0.; for (int i = 0; i < 4; i++) d = max(d, textureLod(dep, u + px * vec2(i % 2 * 2 - 1, i / 2 * 2 - 1), 0.).r); float hid = step(far(d) + .004, far(textureLod(own, u, 0.).r)); gl_FragColor = vec4(min(c.rgb, vec3(40.)) * (1. - hid), 1.); }",I({tex:null,own:null,dep:null,lens:new wt,px:new wt})),H=A("varying vec2 u; uniform sampler2D tex; uniform vec2 px; void main() { vec3 c = textureLod(tex, u, 0.).rgb * 4.; for (int i = 0; i < 4; i++) c += textureLod(tex, u + px * vec2(i % 2 * 2 - 1, i / 2 * 2 - 1), 0.).rgb; gl_FragColor = vec4(c / 8., 1.); }",I({tex:null,px:new wt})),J=A("varying vec2 u; uniform sampler2D tex; uniform vec2 px; uniform float f; void main() { vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += textureLod(tex, u + px * vec2(x, y), 0.).rgb * float((2 - abs(x)) * (2 - abs(y))); gl_FragColor = vec4(c / 16. * f, 1.); }",I({tex:null,px:new wt,f:1}),{blending:cl,blendSrc:Ta,blendDst:Ta,blendEquation:as}),nt=A(`varying vec2 u; uniform sampler2D pic, shade, glow, shine; uniform float shineF, focus, sharp, spread, dots; ${z} uniform float aoF, glowF, contrast, color, vig, wide; uniform vec3 gain; uniform int tone; uniform float exposure;
    ${fc.tonemapping_pars_fragment.replace("uniform float toneMappingExposure;","#define toneMappingExposure exposure")}
    vec3 film(vec3 c) { c = tone == 0 ? ACESFilmicToneMapping(c) : tone == 1 ? AgXToneMapping(c) : tone == 2 ? NeutralToneMapping(c) : clamp(c * exposure, 0., 1.); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c *= gain; c = (c - .5) * contrast + .5; return clamp(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, color), 0., 1.); }
    float off(vec2 q) { return smoothstep(sharp + .35, sharp + 2.2, deep(q)) * focus; }
    void main() { vec4 p = textureLod(pic, u, 0.); if (focus > .01) { float o = off(u); if (o > .02) { vec4 s = p * o; float n = o, r0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.28; for (float i = 0.; i < dots; i++) { float k = sqrt((i + .5) / dots), w = r0 + i * 2.3999632; vec2 q = u + vec2(cos(w) / wide, sin(w)) * k * spread * o; float e = off(q); s += textureLod(pic, q, 0.) * e; n += e; } p = mix(p, s / n, min(1., o * 3.)); } }
      float a = clamp(p.a, 0., 1.); vec3 c = a > .001 ? max(p.rgb, 0.) / a : vec3(0.), m = textureLod(shine, u, 0.).rgb * shineF; c += m;
      vec3 g = textureLod(glow, u, 0.).rgb * glowF; c *= mix(1., textureLod(shade, u, 0.).r, aoF); vec3 black = film(vec3(0.)), o = film(c + g) * a, h = max(film(g) - black, 0.) * (1. - a); o += h; a = max(a, min(1., a + max(h.r, max(h.g, h.b)))); vec2 d = (u - .5) * vec2(min(wide, 1.6), 1.) * 1.05; float k = 1. - vig * smoothstep(.32, 1.15, length(d) * 1.25); o *= k; a = 1. - (1. - a) * k;
      o += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255. * a; gl_FragColor = vec4(clamp(o, 0., 1.), a); }`,I({pic:null,shade:null,glow:null,shine:null,shineF:0,focus:0,sharp:6,spread:.008,dots:16,dep:null,lens:new We,aoF:0,glowF:0,contrast:1,color:1,vig:0,wide:1,gain:new V(1,1,1),tone:0,exposure:1})),gt={type:gi,minFilter:Ln,magFilter:Ln,depthBuffer:!1},j=new ki(new Uint8Array([0,0,0,255]),1,1),ft=new ki(new Uint8Array([255,255,255,255]),1,1);j.needsUpdate=ft.needsUpdate=!0;let Et,Nt,dt,At,ae,Xt=[new V,new V,new V],te=()=>{for(let vt of[u,dt,Et,Nt,At,ae,...x])vt?.depthTexture?.dispose(),vt?.dispose();u=dt=Et=Nt=At=ae=null,x=[]};function he(){te(),i.getDrawingBufferSize(c);let vt=Math.max(2,c.x),Rt=Math.max(2,c.y),Ht=Ts[r.level],de=Math.max(1,vt>>1),k=Math.max(1,Rt>>1),ze=()=>{let bt=new Ri(1,1,pi);return bt.minFilter=bt.magFilter=an,bt};u=new Tn(vt,Rt,{...gt,depthBuffer:!0,samples:Ht.smooth,depthTexture:ze()}),dt=new Tn(de,k,{...gt,depthBuffer:!0,depthTexture:ze()}),Et=new Tn(de,k,{depthBuffer:!1}),Nt=Et.clone(),Ht.mirror&&(At=new Tn(de,k,gt),ae=At.clone());let se=de,ge=k;for(let bt=0;bt<6&&Math.min(se,ge)>6;bt++)x.push(new Tn(se,ge,gt)),se=Math.max(1,se>>1),ge=Math.max(1,ge>>1);n.shadow.mapSize.x!==Ht.map&&(n.shadow.map?.dispose(),n.shadow.map=null,n.shadow.mapSize.set(Ht.map,Ht.map)),v=!1}let it={v:r,MOODS:eu,TONES:Uf,LEVELS:Ts,START:Ff,tops:[0,0],focus:0,sharp:6,alive:()=>r.on&&r.air>0&&!!Ts[r.level].air,ratio:()=>r.on?Ts[r.level].ratio:2,time(vt){if(!r.on)return;let Rt=oe.feed(vt);if(Rt!==null){it.set({level:Rt});try{localStorage.setItem("fine",JSON.stringify([Rt,Date.now()]))}catch{}}},resized(){v=!0},change:()=>{},set(vt){let Rt=r.level,Ht=r.on;Object.assign(r,vt),r.level!==Rt||r.on!==Ht?(v=!0,a()&&te(),it.change(!0)):it.change(!1)},glows(...vt){for(let Rt of vt)Rt.layers.enable(1),h.push(Rt)},exact(...vt){for(let Rt of vt)Rt.onBeforeCompile=Ht=>{Object.assign(Ht.uniforms,o),Ht.fragmentShader=W_+Ht.fragmentShader.replace("#include <tonemapping_fragment>",`if (fxOn > .5) gl_FragColor.rgb = unfilm(gl_FragColor.rgb);
#include <tonemapping_fragment>`)},Rt.customProgramCacheKey=()=>"exact",Rt.needsUpdate=!0},fake(vt,Rt=.4){d.push([vt,vt.opacity,Rt])},unfake(vt){for(let Rt=d.length;Rt--;)vt.includes(d[Rt][0])&&d.splice(Rt,1)},solid(vt){vt.traverse(Rt=>{if(!Rt.isMesh)return;let Ht=[Rt.material].flat();Rt.castShadow=Ht.some(de=>de.visible&&!de.transparent),Rt.receiveShadow=Ht.some(de=>de.isMeshStandardMaterial)})},compile(vt){!a()&&u&&i.setRenderTarget(u),i.compile(vt,e),i.setRenderTarget(null)},draw(vt,Rt){let Ht=r.on?eu[r.mood]:G_,de=(1.18-.87*vt)*(r.on?r.exposure:1),k=1-Math.exp(-5*Rt),ze=!1;T.env!==Ht&&(T.env=Ht,t.environment=R(r.on?r.mood:"Room")),E.set(Ht.key[0]),C.key.lerp(E,k),E.set(Ht.rim[0]),C.rim.lerp(E,k),C.k=Nf(C.k,Ht.key[1],k),C.r=Nf(C.r,Ht.rim[1],k),C.at.lerp(p.set(...Ht.at),k),Math.abs(C.k-Ht.key[1])+Math.abs(C.r-Ht.rim[1])+C.at.distanceTo(p)>.004&&(ze=!0),i.toneMappingExposure=de,t.environmentIntensity=(.62-.16*vt)*Ht.env*(r.on?r.env:1),n.color.copy(C.key).lerp(l,vt*.3),s.color.copy(C.rim).lerp(l,vt*.3),n.intensity=C.k*(r.on?r.key:1),s.intensity=C.r*(r.on?r.rim:1),n.position.copy(C.at);let se=a(),ge=!se&&r.shadow;document.documentElement.classList.toggle("lit",r.on&&r.grade),i.shadowMap.enabled!==ge&&(i.shadowMap.enabled=n.castShadow=ge),n.shadow.intensity=r.shadowDark;for(let et of d)et[0].opacity=et[1]*(ge?1-(1-et[2])*r.shadowDark:1);if(o.fxOn.value=se?0:1,o.fxExp.value=de,se)return i.setRenderTarget(null),i.render(t,e),ze;(v||!u)&&he(),n.shadow.radius=r.shadowSoft*n.shadow.mapSize.x/Ya;let bt=Ts[r.level],Le=u.width,Kt=u.height,le=e.projectionMatrix.elements,P=[e.near,e.far,le[0],le[5]],y=nt.uniforms;i.setRenderTarget(u),i.setClearColor(0,0),i.clear(),i.render(t,e);let $=i.autoClear;i.autoClear=!1;let xt=r.ao&&bt.looks&&r.aoPower>0;if(xt){let et=W.uniforms,Ct=Y.uniforms;et.dep.value=Ct.dep.value=u.depthTexture,et.lens.value.set(...P),Ct.lens.value.set(...P),et.px.value.set(2/Le,2/Kt),et.size.value=r.aoSize,et.looks.value=bt.looks,D(W,Et),Ct.tex.value=Et.texture,Ct.way.value.set(2/Le,0),D(Y,Nt),Ct.tex.value=Nt.texture,Ct.way.value.set(0,2/Kt),D(Y,Et)}let lt=r.bloom&&bt.bloom&&r.bloomPower>0;if(lt){let et=t.environmentIntensity;t.environmentIntensity=0;let Ct=i.shadowMap.enabled;i.shadowMap.autoUpdate=!1,e.layers.set(1),i.setRenderTarget(dt),i.clear(),i.render(t,e),e.layers.set(0),i.shadowMap.autoUpdate=!0,t.environmentIntensity=et,X.uniforms.tex.value=dt.texture,X.uniforms.own.value=dt.depthTexture,X.uniforms.dep.value=u.depthTexture,X.uniforms.lens.value.set(e.near,e.far),X.uniforms.px.value.set(.5/Le,.5/Kt),D(X,x[0]);for(let Bt=1;Bt<x.length;Bt++)H.uniforms.tex.value=x[Bt-1].texture,H.uniforms.px.value.set(1/x[Bt-1].width,1/x[Bt-1].height),D(H,x[Bt]);for(let Bt=x.length-1;Bt>0;Bt--)J.uniforms.tex.value=x[Bt].texture,J.uniforms.px.value.set(1/x[Bt].width,1/x[Bt].height),J.uniforms.f.value=.35+r.bloomSize*.75,D(J,x[Bt-1])}let Lt=r.mirror>0&&bt.mirror;if(Lt){let et=B.uniforms;e.matrixWorld.extractBasis(...Xt),et.pic.value=u.texture,et.dep.value=u.depthTexture,et.lens.value.set(...P),et.up.value.set(Xt[0].y,Xt[1].y,-Xt[2].y),et.tops.value.set(e.position.y,it.tops[0],it.tops[1]),et.out3.value.set(Xt[0].z,Xt[1].z,-Xt[2].z),et.rim.value.set(e.position.z,it.tops[2]??99),et.looks.value=bt.mirror,D(B,At),Z.uniforms.tex.value=At.texture,Z.uniforms.way.value.set(1.6/Le,0),D(Z,ae),Z.uniforms.tex.value=ae.texture,Z.uniforms.way.value.set(0,3.2/Kt),D(Z,At)}y.shine.value=Lt?At.texture:j,y.shineF.value=Lt?r.mirror:0,y.focus.value=bt.blur?r.blur*it.focus:0,y.dots.value=bt.blur||1,y.sharp.value=it.sharp,y.dep.value=u.depthTexture,y.lens.value.set(...P);let Dt=r.grade;y.pic.value=u.texture,y.shade.value=xt?Et.texture:ft,y.aoF.value=xt?r.aoPower:0,y.glow.value=lt?x[0].texture:j,y.glowF.value=lt?r.bloomPower*.3:0,y.contrast.value=Dt?r.contrast:1,y.color.value=Dt?r.color:1,y.vig.value=Dt?r.vignette:0,y.wide.value=Le/Kt;let rt=it.gain();return y.gain.value.set(...rt),y.tone.value=Uf.indexOf(r.tone),y.exposure.value=de,D(nt,null),i.autoClear=$,ze},gain(){return r.on&&r.grade?[1+r.warm*.16+r.tint*.05,1+r.warm*.02-r.tint*.1,1-r.warm*.2+r.tint*.05]:[1,1,1]}},Tt=i.getContext(),ut=Tt.getExtension("WEBGL_debug_renderer_info"),yt=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),St=yt?Df({touch:matchMedia("(pointer: coarse)").matches,cores:navigator.hardwareConcurrency,memory:navigator.deviceMemory,renderer:String(Tt.getParameter(ut?ut.UNMASKED_RENDERER_WEBGL:Tt.RENDERER))}):4;if(yt)try{let[vt,Rt]=JSON.parse(localStorage.getItem("fine"));Ts[vt]&&(St=Date.now()-Rt<6048e5?vt:Math.max(0,vt-1))}catch{}r.level=St;let oe=Lf(St,Ts.length);return it}function Bf(i){let t={value:0},e={value:0},n={value:0},s=new tn;s.visible=!1,i.add(s);let r="varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",a=`varying vec2 u; uniform float time, power, dim, seed; float h(float x) { return fract(sin(x * 91.7) * 4375.85); } float n(float x) { float i = floor(x), f = fract(x); f *= f * (3. - 2. * f); return mix(h(i), h(i + 1.), f); }
    void main() { float x = (u.x - .5) * 2. / mix(.55, 1., 1. - u.y), side = smoothstep(1., .25, abs(x)), rays = .55 + .45 * n(x * 5. + seed + time * .05) + .25 * n(x * 13. - time * .03 + seed); float a = side * rays * smoothstep(0., .45, u.y) * smoothstep(1.02, .6, u.y) * .17 * power; gl_FragColor = vec4(mix(vec3(1.5, 1.22, .86), vec3(1.2, .72, .36), dim), a * mix(1., .55, dim)); }`;for(let[o,l,c,h,d,u,f]of[[-1.55,.75,-1.35,1.9,4.4,-.62,1]]){let x=new Ot(new on(h,d),new On({vertexShader:r,fragmentShader:a,transparent:!0,depthWrite:!1,uniforms:{time:t,power:e,dim:n,seed:{value:f}}}));x.position.set(o,l,c),x.rotation.z=-u,x.raycast=()=>{},s.add(x)}return{set(o,l){s.visible=o>0,s.visible&&(e.value=o,n.value=l)}}}var zf=(i=420,t=17)=>({x:0,v:0,hit(e){this.v+=e},step(e,n=0){for(let s=Math.min(.05,e);s>0;s-=.008333333333333333){let r=Math.min(s,.008333333333333333);this.v+=(-i*(this.x-n)-t*this.v)*r,this.x+=this.v*r}return Math.abs(this.x-n)<2e-4&&Math.abs(this.v)<.004?(this.x=n,this.v=0,!1):!0}});var qe=1.3,xn=1.83,Xe=.16,_n=.585,Mi=-xn/2,ei=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Ze=(i,t,e)=>Math.max(t,Math.min(e,i)),gn=(i,t,e)=>ei(Ze((i-t)/(e-t),0,1)),pc={condensed:"700 {}px Condensed",stencil:"800 {}px Stencil","":"400 {}px Pixel"},kf=4.4,Js=(i,t)=>new Promise(e=>{if(!i)return e(null);let n=new Image;t===!0&&(n.fetchPriority="high"),n.onload=()=>e(n),n.onerror=()=>e(null),n.src="art/"+i}),Pn=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ns(n);return s.colorSpace=Sn,s.anisotropy=8,s};function Br(i,t,e,n,s,r,a=.3){if(!t)return;let o=Math.max(s/t.width,r/t.height),l=s/o,c=r/o;i.drawImage(t,(t.width-l)/2,(t.height-c)*a,l,c,e,n,s,r)}function mc(i,t,e,n,s,r,a="#fff",o="left"){if(e){let h=r*e.height/e.width;return i.save(),i.shadowColor="#000a",i.shadowBlur=r*.03,i.drawImage(e,o==="center"?n-r/2:n,s-h,r,h),i.restore(),h}let l=t.type==="stencil"?t.name.toUpperCase():t.name;i.font=pc[t.type].replace("{}",100);let c=100*r/i.measureText(l).width;return i.font=pc[t.type].replace("{}",c),i.textAlign=o,i.textBaseline="alphabetic",i.fillStyle="#000",i.fillText(l,n+c*.035,s+c*.035),i.fillStyle=a,i.fillText(l,n,s),c*.75}function nu(i,t,e,n,s,r){let a="";for(let o of t.split(" "))a&&i.measureText(a+" "+o).width>s?(i.fillText(a,e,n),n+=r,a=o):a=a?a+" "+o:o;return i.fillText(a,e,n),n+r}var X_=i=>i.kind==="tool"?"Tool":"Game",gc=(i,t,e,n,s,r="left")=>{if(!t)return;let a=s*t.width/t.height;i.save(),i.shadowColor="#0008",i.shadowBlur=s*.12,i.drawImage(t,r==="center"?e-a/2:e,n-s/2,a,s),i.restore()};var Xf=(i,t,e)=>{let n=i.createLinearGradient(0,t,0,e);for(let[s,r]of[[0,"#06b87a"],[.16,"#ffb300"],[.32,"#f4511e"],[.5,"#d6068e"],[.72,"#5b06e0"],[1,"#3202f5"]])n.addColorStop(s,r);return n},q_=(i,t)=>{let e=i.createLinearGradient(0,0,t,0);for(let[n,s]of[[0,"#06b87a"],[.2,"#ffb300"],[.42,"#f4511e"],[.68,"#d6068e"],[1,"#5b06e0"]])e.addColorStop(n,s);return e},qf=(i,t,e,n,s,r=26)=>{i.fillStyle=s;let a=Math.abs(n-e)/(r/2),o=Math.sign(n-e);for(let l=0;l<=a;l++)for(let c=l%2?r/2:0;c<=t+r;c+=r){let h=r*.72*(1-l/a)**.8;h>.6&&(i.beginPath(),i.arc(c,e+o*l*r/2,h,0,7),i.fill())}},Yf=(i,t,e,n,s)=>{i.save(),i.translate(t,e),i.rotate(.16),i.shadowColor="#0009",i.shadowBlur=18,i.shadowOffsetY=6,i.fillStyle="#ffc21f",i.beginPath();for(let r=0;r<48;r++){let a=r/48*Math.PI*2,o=r%2?n:n*.9;i.lineTo(Math.cos(a)*o,Math.sin(a)*o)}i.closePath(),i.fill(),i.shadowColor="#0000",i.strokeStyle="#5b06e0",i.lineWidth=5,i.beginPath(),i.arc(0,0,n*.78,0,7),i.stroke(),i.fillStyle="#3b0a9a",i.font=`400 ${n*.56}px Pixel`,i.textAlign="center",i.textBaseline="middle",i.fillText(X_(s),0,4),i.restore()},su=null,Y_=(i,t,e,n)=>Pn(1024,1441,(s,r,a)=>{Br(s,t,0,112,r,a-112,.1);{let l=s.createLinearGradient(0,a*.62,0,a);l.addColorStop(0,"#0000"),l.addColorStop(1,"#000c"),s.fillStyle=l,s.fillRect(0,a*.6,r,a*.4)}let o=Xf(s,0,330);s.fillStyle=o,s.fillRect(0,0,r,176),qf(s,r,176,318,o,22),su&&(s.save(),s.globalAlpha=.16,s.scale(.6,.6),s.fillStyle=s.createPattern(su,"repeat"),s.fillRect(0,0,r/.6,176/.6),s.restore()),n&&gc(s,n,r/2-70,92,Math.min(150,770*n.height/n.width),"center"),Yf(s,r-104,122,84,i),mc(s,i,e,60,a-74,r-120)}),Z_=new Path2D("M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"),J_=(i,t,e,n,s,r,a,o,l=66)=>{let c=t.back||{title:"",text:t.about,points:[]},h=s-n;i.textAlign="left",i.textBaseline="alphabetic",i.fillStyle="#fff";let d=l;do i.font=`700 ${d}px Condensed`;while(i.measureText(c.title).width>h&&--d>46);c.title&&(r=nu(i,c.title,n,r,h,d+4)-8),i.font="500 40px Condensed",r=nu(i,c.text,n,r,h,47);let u=(h-24)/2,f=u*.54;return e[1]&&(a(e[1],n,r-14,u,f,0),e[2]&&a(e[2],n+u+24,r-14,u,f,1),r+=f+36,t.early&&(i.font="500 30px Condensed",i.fillStyle="#fffc",i.fillText(t.early,n,r-14),i.fillStyle="#fff",i.font="500 40px Condensed",r+=34)),i.font="500 40px Condensed",c.points.forEach((x,v)=>{i.fillStyle=o(v),i.fillRect(n,r-24,16,16),i.fillStyle="#fff",r=nu(i,x,n+36,r,h-60,47)}),r},$_=(i,t,e,n,s,r,a,o)=>{let l=t-o-(r-20),c=a?a.height/a.width:.24;mc(i,e,a,n,t-o,Math.min(400,l/c)),i.fillStyle="#fff",i.textAlign="right",e.github&&(i.font="700 38px Condensed",i.fillText("On GitHub",s,t-250),i.save(),i.translate(s-i.measureText("On GitHub").width-50,t-283),i.scale(1.6,1.6),i.fill(Z_),i.restore()),e.made&&(i.font="700 38px Condensed",i.fillText("First made",s,t-178),i.font="500 38px Condensed",i.fillText(e.made,s,t-134))},Zf=(i,t,e,n,s,r,a)=>{t&&gc(i,t,e,n,Math.min(s,r*t.height/t.width),a)},Jf=["#06b87a","#ffb300","#f4511e","#d6068e","#5b06e0"],K_=(i,t,e,n,s,r)=>{let a=document.createElement("canvas");a.width=t,a.height=r;let o=a.getContext("2d");Br(o,n,0,s,t,r-s,.35),o.globalCompositeOperation="destination-out";let l=o.createLinearGradient(0,s+(r-s)*.42,0,r);l.addColorStop(0,"#0000"),l.addColorStop(.55,"#000c"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,t,r),i.drawImage(a,0,0)},Q_=(i,t,e,n)=>{let s=Xf(i,0,236);i.fillStyle=s,i.fillRect(0,0,t,134),qf(i,t,134,226,s,19),Zf(i,e,50,74,116,620),Yf(i,t-98,104,74,n)},j_=i=>(t,e,n,s,r,a)=>{Br(i,t,e,n,s,r,.5),i.strokeStyle=a?"#d6068e":"#7a1cff",i.lineWidth=7,i.strokeRect(e,n,s,r)},tv=(i,t,e,n)=>Pn(1024,1441,(s,r,a)=>{s.fillStyle=i.color,s.fillRect(0,0,r,a),s.fillStyle="#000b",s.fillRect(0,0,r,a),K_(s,r,i,t[0],100,640),Q_(s,r,n,i);let o=J_(s,i,t,56,r-56,530,j_(s),l=>Jf[l%4],74);$_(s,a,i,56,r-56,o,e,62),Zf(s,n,r-56-330,a-74,80,330),s.fillStyle=q_(s,r),s.fillRect(0,a-28,r,28)}),ev=(i,t,e)=>Pn(1441,126,(n,s,r)=>{n.fillStyle=i.color,n.fillRect(0,0,s,r),n.fillStyle="#0002",n.fillRect(0,0,s,r);let a=s-48-236;if(t){let o=Math.min(108,a*t.height/t.width);n.save(),n.shadowColor="#000a",n.shadowBlur=7,n.shadowOffsetX=n.shadowOffsetY=2,n.drawImage(t,48,(r-o)/2,o*t.width/t.height,o),n.restore()}else{let o=i.type==="stencil"?i.name.toUpperCase():i.name,l=1.3;n.textAlign="left",n.textBaseline="alphabetic",n.font=pc[i.type].replace("{}",100);let c=n.measureText("T").actualBoundingBoxAscent,h=Math.min(9e3/c,100*a/l/n.measureText(o).width);n.font=pc[i.type].replace("{}",h),n.translate(48,r/2+c*h/200),n.scale(l,1),n.fillStyle="#fff",n.fillText(o,0,0),n.setTransform(1,0,0,1,0,0)}if(n.fillStyle="#0b0614",n.fillRect(s-176,0,176,r),Jf.forEach((o,l)=>{n.fillStyle=o,n.fillRect(s-206+l*6,0,6.5,r)}),e){n.save(),n.translate(s-86,r/2),n.rotate(-Math.PI/2);let o=Math.min(92,112*e.height/e.width);gc(n,e,0,3,o,"center"),n.restore()}}),iu=(i,t,e,n)=>Pn(1024,1024,(s,r)=>{let a=r/2;s.beginPath(),s.arc(a,a,a,0,7),s.clip(),s.fillStyle=i.color,s.fillRect(0,0,r,r),Br(s,t,0,0,r,r,.3);let o=s.createLinearGradient(0,r*.55,0,r);o.addColorStop(0,"#0000"),o.addColorStop(1,"#000d"),s.fillStyle=o,s.fillRect(0,0,r,r);{let l=e?e.height/e.width:.2;mc(s,i,e,a,r*.87,Math.min(r*.56,r*.15/l),"#fff","center")}if(gc(s,n,a,r*.925,52,"center"),i.sub){s.save(),s.shadowColor="#000",s.shadowBlur=22,s.fillStyle="#fff",s.font="700 88px Condensed",s.textAlign="center";for(let l=0;l<3;l++)s.fillText(i.sub,a,r*.155);s.restore()}for(let[l,c]of[[.205,"#fff3"],[.19,"#d9dbe2"],[.135,"#b9bcc6"],[.125,"#e6e8ee"]])s.beginPath(),s.arc(a,a,r*l,0,7),s.fillStyle=c,s.fill();s.strokeStyle="#ffffffb0",s.lineWidth=8,s.beginPath(),s.arc(a,a,a-5,0,7),s.stroke()}),nv=i=>{let t=Mf(0,"L");t.addData("https://github.com/"+i),t.make();let e=t.getModuleCount(),n=10,s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=(e+6)*n,r.fillStyle="#fff",r.fillRect(0,0,s.width,s.width),r.fillStyle="#111";for(let a=0;a<e;a++)for(let o=0;o<e;o++)t.isDark(a,o)&&r.fillRect((o+3)*n,(a+3)*n,n,n);return s.toDataURL()},Hf=(i,t,e)=>Pn(740,1040,(n,s,r)=>{Br(n,t,0,0,s,r,.3),n.globalCompositeOperation="saturation",n.fillStyle="#888",n.fillRect(0,0,s,r),n.globalCompositeOperation="multiply",n.fillStyle=i.color,n.fillRect(0,0,s,r),n.globalCompositeOperation="screen",n.globalAlpha=.55,n.fillRect(0,0,s,r),n.globalAlpha=1,n.globalCompositeOperation="source-over",mc(n,i,e,60,r*.5,s-120),n.fillStyle="#fff",n.font="700 56px Condensed",n.textAlign="center",n.fillText("Manual",s/2,r-66),i.sub&&(n.font="700 84px Condensed",n.fillText(i.sub,s/2,r*.5+120))}),$f=i=>{let t=new ki(new Uint8Array([i,i,i,255]),1,1);return t.needsUpdate=!0,t},Kf=$f(0),Gf=$f(255),iv=i=>new On({uniforms:{art:{value:null},has:{value:0},wiped:{value:Kf},dye:{value:new ie(i).lerp(new ie("#2a1c6e"),.62)}},vertexShader:"varying vec3 vL, vW, vN, vT; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * vec3(0., 0., 1.)); vT = normalize(mat3(modelMatrix) * vec3(position.xy / max(length(position.xy), .001), 0.)); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D art, wiped; uniform float has; uniform vec3 dye; varying vec3 vL, vW, vN, vT;
    vec3 bow(float x) { return clamp(1. - pow(abs(4. * (x - vec3(.76, .5, .25))), vec3(2.)), 0., 1.); }
    void main() {
      float r = length(vL.xy) / ${_n}; vec3 V = normalize(cameraPosition - vW), N = normalize(vN), D = normalize(vT), T = cross(N, D); if (dot(N, V) < 0.) N = -N; float sky = pow(1. - max(dot(N, V), 0.), 3.);
      float etch = 0., seen = 0.; if (has > .5) { seen = texture2D(wiped, vL.xy / ${2*_n} + .5).r; etch = texture2D(art, vL.xy / ${2*_n} + .5).r * seen; } float data = smoothstep(.404, .41, r) * (1. - smoothstep(.978, .984, r));
      // light in the room: where the tracks throw it back, and which color each angle gets
      vec3 L[4]; L[0] = normalize(vec3(-.45, .75, .55)); L[1] = normalize(vec3(.8, .35, .5)); L[2] = normalize(vec3(.15, -.7, .6)); L[3] = normalize(vec3(-.75, -.2, .45)); vec3 sum = vec3(0.);
      for (int i = 0; i < 4; i++) { vec3 H = L[i] + V; float along = dot(H, T), across = abs(dot(H, D)), w = exp(-along * along * 46.) * (i < 2 ? 1. : .55), wide = exp(-along * along * 5.) * .2; for (float n = 1.; n < 4.; n++) sum += bow((across * 2.1 / n - .38) / .36) * (w * 1.5 + wide) / n; sum += vec3(1.) * pow(max(dot(N, normalize(H)), 0.), 420.) * 5.; }
      vec3 room = mix(vec3(.05, .06, .11), vec3(.42, .3, .52), smoothstep(-.5, .9, reflect(-V, N).y)); vec3 base = mix(dye * .5 + room * .22, dye * 1.1 + vec3(.32, .2, .2), etch * .85);
      vec3 c = base * (.75 + .5 * data) + sum * mix(.34, .95, mix(.7, .3 + etch * .7, seen)) + sky * .25; float fine = .97 + .03 * sin(r * 900.); c *= fine;
      vec3 metal = vec3(.62, .64, .7) * (.55 + .6 * pow(abs(sin(atan(vL.y, vL.x) * 2. + V.x * 3.)), 3.)) + sum * .25; float ring = smoothstep(.325, .33, r) * (1. - smoothstep(.37, .376, r)); vec3 clear = vec3(.5, .52, .58) * (.75 + .25 * smoothstep(.2, .24, abs(r - .25) * 3.)) + sum * .12;
      vec3 band = dye * .28 + sum * .3; c = mix(band, c, data); c = mix(c, metal, ring); c = mix(clear, c, smoothstep(.322, .328, r)); c = mix(c, vec3(.75, .8, .9), smoothstep(.984, .99, r) * .6);
      gl_FragColor = vec4(c, 1.); #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`.replace("gl_FragColor = vec4(c, 1.); #include",`gl_FragColor = vec4(c, 1.);
#include`)}),Vf=(()=>{let i;return()=>{if(i)return i;let t=.035,e=-qe/2,n=-xn/2,s=new Hi;return s.moveTo(e,n),s.lineTo(e+qe-t,n),s.quadraticCurveTo(e+qe,n,e+qe,n+t),s.lineTo(e+qe,n+xn-t),s.quadraticCurveTo(e+qe,n+xn,e+qe-t,n+xn),s.lineTo(e,n+xn),s.closePath(),i=new is(s,{depth:.014,bevelEnabled:!0,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:6})}})(),Ke=(i,t,e,n,s,r,a)=>{let o=new Ot(new qn(i,t,e),n);return o.position.set(s,r,a),o},Zs,sv=()=>(Zs||(Zs=Pn(256,256,(i,t)=>{let e=i.createImageData(t,t);for(let n=0;n<e.data.length;n+=4)e.data[n]=e.data[n+1]=e.data[n+2]=110+Math.random()*90,e.data[n+3]=255;i.putImageData(e,0,0),i.globalAlpha=.5,i.filter="blur(1px)",i.drawImage(i.canvas,0,0)}),Zs.wrapS=Zs.wrapT=Ni,Zs.repeat.set(3,3),Zs.colorSpace=Yn),new ii({color:"#0d0c10",roughness:.58,envMapIntensity:.45,bumpMap:Zs,bumpScale:.35,clearcoat:.12,clearcoatRoughness:.5,side:En})),xc=i=>{let t;return()=>t||=i()},Qf=(i,t,e)=>{let n=[],s=[];for(let l=0;l<=i;l++)for(let c=0;c<=t;c++)n.push(...e(l/i,c/t));for(let l=0;l<i;l++)for(let c=0;c<t;c++){let h=l*(t+1)+c,d=h+t+1;s.push(h,d,h+1,d,d+1,h+1)}let r=new dn,a=n.length/3,o=new Float32Array(a*2);for(let l=0;l<a;l++)o[l*2]=n[l*3],o[l*2+1]=n[l*3+1];return r.setAttribute("position",new Ie(n,3)),r.setAttribute("uv",new Xn(o,2)),r.setIndex(s),r.computeVertexNormals(),r},rv=xc(()=>{let i=new Hi,t=qe/2-.02,e=xn/2-.02;i.moveTo(-t,-e),i.lineTo(t,-e),i.lineTo(t,e),i.lineTo(-t,e),i.closePath();let n=new ms;return n.absarc(.01,0,_n+.022,0,Math.PI*2,!0),i.holes.push(n),new is(i,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:64})}),av=xc(()=>Qf(28,12,(i,t)=>{let e=Math.sin(Math.PI*i)**.55,n=_n+.012+t*(.03+.1*e),s=(i-.5)*.8;return[Math.cos(s)*n,Math.sin(s)*n,.018+.052*e*Math.sin(Math.PI*Math.min(1,t*1.02))**.75]})),Wf=xc(()=>Qf(20,10,(i,t)=>{let e=.062*(i>.72?Math.sqrt(Math.max(0,1-((i-.72)/.28)**2)):1),n=t*2-1;return[-i*.235,n*e,-.012-.058*Math.sin(Math.PI*Math.min(1,i*1.25))**.6*(i<.8,1)-(i>.4?.024:.024*i/.4)-.006*(1-n*n)]})),ov=.36,lv=.042,cv=xc(()=>{let i=new Hi,t=qe/2,e=xn/2,n=.013,s=.026,r=(a,o)=>{let l=ov-a,c=t-a,h=o?1:-1,d=lv;return[["m",c,-h*e],["l",c,-h*(l+s)],["q",c,-h*l,c-s*.8,-h*l],["q",c-d,-h*l,c-d,-h*(l-s)],["l",c-d,h*(l-s)],["q",c-d,h*l,c-s*.8,h*l],["q",c,h*l,c,h*(l+s)],["l",c,h*e]]};for(let[a,o]of[r(0,!0),r(n,!1)].entries())for(let[l,...c]of o)l==="q"?i.quadraticCurveTo(...c):a===0&&l==="m"?i.moveTo(...c):i.lineTo(...c);return i.closePath(),new is(i,{depth:Xe/2,bevelEnabled:!1,curveSegments:8})});function hv(i,t){let e=sv(),n=H=>Tf(new ii({map:H,roughness:.5,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:.75})),s=new tn,r=new tn,a=new tn,o=new tn,l=(H,J)=>(H.userData={act:J,i:t},H),c=new tn,h=new tn,d=(H,J)=>H.add(Ke(qe,.02,Xe/2,e,0,xn/2-.01,J),Ke(qe,.02,Xe/2,e,0,-xn/2+.01,J),(()=>{let nt=new Ot(cv(),e);return nt.position.z=J-Xe/4,nt})()),u=new Ot(Vf(),e);u.position.z=-Xe/2,r.add(u),d(r,-Xe/4+.002);let f=-Xe/2+.03;c.add(Ke(qe-.04,xn-.04,.012,e,0,0,f-.006));let x=new Ot(rv(),e);x.position.z=f,c.add(x);for(let H of[.36,-.36])c.add(Ke(.022,.2,.03,e,qe/2-.03,H,-.006),Ke(.03,.1,.022,e,qe/2-.034,H*1.9,-.012));for(let H of[.8,2.34,3.94,5.48]){let J=new Ot(av(),e);J.rotation.z=H,J.position.set(.01,0,f),c.add(J)}for(let[H,J]of[[_n+.026,.012],[.19,.004],[.115,.006]]){let nt=new Ot(new Hs(H,J,8,80),e);nt.position.set(.01,0,f+(H>.5?.02:.001)),c.add(nt)}let v=new tn,g=new Ot(new yi(.05,.062,.034,28),e);g.rotation.x=Math.PI/2,g.position.z=.017,v.add(g);for(let H=0;H<9;H++){let J=H/9*Math.PI*2,nt=Ke(.026,.021,.03,e,Math.cos(J)*.05,Math.sin(J)*.05,.045);nt.rotation.z=J,v.add(nt)}let m=new Ot(new ss(.022,16,10),e);m.position.z=.034,v.add(m),v.position.set(.01,0,f),c.add(v),r.add(c);let b=l(new Ot(new on(qe-.02,xn-.03),n(null)),"back");b.rotation.y=Math.PI,b.position.z=-Xe/2-.006,r.add(b);let R=new bn;R.position.set(.01,0,-Xe/2+.062),r.add(R),a.position.set(-qe/2,0,-Xe/2);let T=Ke(.018,xn,Xe,e,.009,0,Xe/2),C=l(new Ot(new on(xn-.03,Xe-.012),n(null)),"front");C.rotation.set(0,-Math.PI/2,0),C.rotateZ(-Math.PI/2),C.position.set(-.002,0,Xe/2),a.add(T,C);for(let H of[.24,.5,.76])a.add(Ke(.01,xn-.06,.012,e,.022,0,Xe*H));for(let H of[.62,-.62])a.add(Ke(.018,.11,Xe*.7,e,.024,H,Xe/2));a.add(Ke(.014,.3,.02,e,.028,0,Xe*.5)),o.position.set(0,0,Xe);let E=new tn;E.position.set(qe/2,0,0),o.add(E);let p=new Ot(Vf(),e);p.position.z=-.014,E.add(p),d(E,-Xe/4);let _=l(new Ot(new on(qe-.02,xn-.03),n(null)),"front");_.position.z=.005,E.add(_);let w=l(new Ot(new qn(1.1,1.56,.016),[0,1,2,3].map(()=>new en({color:"#f2efe6"})).concat(new en({color:"#f2efe6"}),new ii({roughness:.45,clearcoat:.4}))),"manual"),S=new bn;S.position.set(.02,0,-.03),E.add(S);for(let H of[.62,-.62]){let J=new Ot(Wf(),e);J.position.set(qe/2-.02,H,0),h.add(J)}h.add(Ke(.03,.1,.06,e,qe/2-.035,0,-.03),Ke(.08,.05,.012,e,qe/2-.06,0,-.055),Ke(.02,xn-.5,.03,e,qe/2-.028,0,-.02)),E.add(h),a.add(o),s.add(r,a);let A=null;if(i.second){c.clear(),c.add(Ke(qe-.04,xn-.04,.012,e,0,0,f-.006));let H=new tn,J=_n+.035,nt=.62,gt=new Hi;gt.moveTo(0,-.78),gt.lineTo(.07,-.78),gt.bezierCurveTo(.2,-.78,.22,-.6,nt-.2,-Math.sqrt(J*J-.04)),gt.absarc(nt,0,J,Math.atan2(-Math.sqrt(J*J-.04),-.2)+Math.PI*2,Math.PI*2+Math.atan2(Math.sqrt(J*J-.04),-.2),!1),gt.bezierCurveTo(.22,.6,.2,.78,.07,.78),gt.lineTo(0,.78),gt.closePath();let j=l(new Ot(new is(gt,{depth:.016,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:48}),e),"disc");j.position.z=-.008;let ft=new ks(.075,_n,96,1),Et=l(new Ot(ft,new ii({roughness:.55,clearcoat:.35,clearcoatRoughness:.12,envMapIntensity:.55})),"disc"),Nt=new Ot(new Hs(_n+.012,.009,8,90),e),dt=new Ot(new yi(.055,.066,.034,28),e),At=l(new Ot(ft,Et.material.clone()),"disc"),ae=()=>{let ut=new tn,yt=Nt.clone(),St=dt.clone();yt.position.set(nt,0,.018),St.rotation.x=Math.PI/2,St.position.set(nt,0,.03),ut.add(yt,St);for(let[oe,vt]of[[.19,.004],[.115,.006]]){let Rt=new Ot(new Hs(oe,vt,8,60),e);Rt.position.set(nt,0,.014),ut.add(Rt)}for(let oe=0;oe<9;oe++){let vt=oe/9*Math.PI*2,Rt=Ke(.022,.018,.022,e,nt+Math.cos(vt)*.044,Math.sin(vt)*.044,.05);Rt.rotation.z=vt,ut.add(Rt)}return ut};Et.position.set(nt,0,.026),At.rotation.y=Math.PI,At.position.set(nt,0,-.026),At.userData.side=1;let Xt=[0,1].map(ut=>{let yt=l(new Ot(new Bs(.23,24),new hn({visible:!1})),"hub"),St=new bn;return yt.userData.side=ut,yt.rotation.y=St.rotation.y=ut*Math.PI,yt.position.set(nt,0,ut?-.034:.034),St.position.set(nt,0,ut?-.021:.021),H.add(yt,St),{h:yt,q:St}}),te=ae();te.rotation.y=Math.PI,te.position.x=nt*2,H.add(ae(),te);for(let ut of[.6,-.6]){let yt=new Ot(new yi(.02,.02,.2,14),e);yt.position.set(0,ut,0),H.add(yt)}let he=l(new Ot(new qn(1.1,1.56,.016),[0,1,2,3,4].map(()=>new en({color:"#f2efe6"})).concat(new ii({roughness:.45,clearcoat:.4}))),"manual"),it=new bn;it.position.set(-.02,0,-Xe/2+.042),it.rotation.y=Math.PI,he.position.copy(it.position),he.rotation.copy(it.rotation);let Tt=new tn;for(let ut of[.62,-.62]){let yt=new Ot(Wf(),e);yt.rotation.y=Math.PI,yt.scale.x=-1,yt.position.set(qe/2-.02,ut,-Xe/2+.03),Tt.add(yt)}c.add(he,it,Tt),H.add(j,Et,At),a.add(H);for(let ut of[j,Et,At,...Xt.map(yt=>yt.h)])ut.userData={...ut.userData,leaf:!0};A={g:H,plate:j,faces:[Et,At],hubs:Xt.map(ut=>ut.h),seats:Xt.map(ut=>ut.q),face:Et,face2:At,book:he,bs:it,f:0,hand:null,tex:[]}}let D=new ks(.075,_n,96,1),I=H=>{let J=new tn,nt=l(new Ot(D,A?A.faces[H].material:new ii({roughness:.55,clearcoat:.35,clearcoatRoughness:.12,envMapIntensity:.55})),"disc"),gt=l(new Ot(D,iv(H&&i.second.color||i.color)),"disc");nt.position.z=.005,gt.position.z=-.005,gt.rotation.y=Math.PI;let j=new Ot(new yi(_n,_n,.01,96,1,!0),new en({color:"#e8eaf2",metalness:.4,roughness:.2}));j.rotation.x=Math.PI/2,J.add(nt,gt,j);let ft=l(new Ot(new Bs(.23,24),new hn({visible:!1,side:En})),"hub"),Et=ft.clone();Et.userData={...ft.userData},ft.position.z=.009,Et.position.z=-.009,J.add(ft,Et);let Nt=[nt,gt,ft,Et];for(let dt of Nt)dt.userData.side=H;return{n:H,key:i.id+(H?":2":""),disc:J,df:nt,db:gt,at:A?A.seats[H]:R,empty:!1,hold:0,peek:0,spin:0,in:0,grab:0,near:0,go:null,toss:null,clean:!1,ink:gt.material.uniforms.wiped,hx:new V,hr:new Dn,dh:Nt}},z=I(0),W=i.second?I(1):null,Y=z.df,B=z.db,Z={leaf:A,side:0,game:i,root:s,tray:r,sp:a,lid:o,man:w,ma:S,inside:[c,h],read:0,lift:0,mx:0,ix:t,away:0,job:!1,open:0,turn:0,hits:[_,b,C,w,...z.dh,...W?.dh||[],...A?[A.plate,A.face,A.face2,...A.hubs,A.book]:[]],...z};Z.discs=[Z],W&&Z.discs.push(Object.assign(Object.create(Z),W));for(let H of[_,b,C])H.material.color.set(i.color);let X=(H,J)=>{H.map?.dispose?.(),H.map=J,H.color?.set("#fff"),H.needsUpdate=!0,uc.f?.()};return Z.show=async()=>{let H=i,[J,nt,gt,j,ft,Et,Nt]=await Promise.all([H.art,H.logo,"../damask.png","../logo-wide.svg",H.sticker,H.line,"../logo-mark.svg"].map(At=>Js(At,!0)));su??=gt;let dt=Y_(H,J,nt,j);if(ft){let At=dt.image.getContext("2d"),ae=400,Xt=ae*ft.height/ft.width;At.save();let te=H.stuck==="left";At.translate(te?232:742,396),At.rotate(te?-.17:.17),At.drawImage(ft,-ae/2,-Xt/2,ae,Xt),At.restore()}X(_.material,dt),X(C.material,ev(H,Et,Nt))},Z.paint=async()=>{let H=i,[J,nt,gt,j,ft,...Et]=await Promise.all([H.art,H.logo,"../logo-wide.svg",H.disc||H.art,H.tattoo,...H.back?.pics||[H.art]].map(Nt=>Js(Nt)));if(X(b.material,tv(H,Et,nt,gt)),A){let Nt={...H,sub:H.second.name,color:H.second.color||H.color};X(A.face.material,iu(H,j,nt,gt)),X(A.face2.material,iu(Nt,await Js(H.second.disc),nt,gt)),X(A.book.material[5],Hf(Nt,await Js(H.second.art)||J,nt))}else X(Y.material,iu(H,j,nt,gt));for(let[Nt,dt]of[[z,ft],[W,W&&await Js(H.second.tattoo)]])if(dt){let At=Nt.db.material.uniforms;At.art.value=Pn(1024,1024,ae=>Br(ae,dt,0,0,1024,1024,.5)),At.art.value.colorSpace=Yn,At.has.value=1}X(w.material[5],Hf(H.booklet?.color?{...H,color:H.booklet.color}:H,H.booklet?.art&&await Js(H.booklet.art)||J,nt)),A&&(A.tex=[w.material[5].map,A.book.material[5].map])},Z}function uv(i,t){let e=new jl({canvas:i,alpha:!0,antialias:!0});e.toneMapping=Aa,e.toneMappingExposure=1.18;let n=new Oi,s=new Wn(28,1,.05,40),r=new wr("#fff",1.7);r.position.set(-2,3,5);let a=new wr("#ff7ac0",1.1);a.position.set(4,1,-2),n.add(r,a);let o=Of(e,n,s,r,a),l=new en({color:"#e08c04",roughness:.8}),c=Ke(40,6,3.62,l,0,Mi-3,-1.39),h=Mi-.3,d=Ke(40,6,1.83,new en({color:"#cf7d02",roughness:.8}),0,h-3,1.335),u=[Ke(40,.02,.02,new hn({color:"#ffe9b0"}),0,h-.005,2.25),Ke(40,.02,.02,new hn({color:"#fff"}),0,Mi-.005,.42)];n.add(c,d,...u);for(let L of[c,d]){let O=L.geometry.attributes.position,K=L.geometry.attributes.uv;for(let q=0;q<O.count;q++)K.setXY(q,(O.getX(q)+20.4)/kf,(O.getY(q)+L.position.y-O.getZ(q)-L.position.z)/(kf/2))}Js("../wood.webp").then(L=>{if(!L)return;let O=new Nn(L);O.wrapS=O.wrapT=Ni,O.anisotropy=8,O.colorSpace=Sn,O.needsUpdate=!0;for(let K of[c.material,d.material])K.map=O,K.roughness=.7,K.needsUpdate=!0;c.material.color.set("#fff"),d.material.color.set("#e6e6e6"),u[0].material.color.set("#b98254"),u[1].material.color.set("#c89465"),Ef(L,c.material,d.material),pt()});let f=Pn(128,128,L=>{let O=L.createRadialGradient(64,64,4,64,64,62);O.addColorStop(0,"#000b"),O.addColorStop(1,"#0000"),L.fillStyle=O,L.fillRect(0,0,128,128)}),x=-2.62,v=-.2,g=.68,m=(Xe+.013)*g,b=new tn,R=new en({color:"#b86a05",roughness:.72}),T=new en({color:"#8f5003",roughness:.8}),C=Ke(1,.075,.7,R,0,v-.0375,x),E=Ke(1,.014,.014,new hn({color:"#ffe9b0"}),0,v-.006,x+.35),p=R.clone(),_=[0,1,2].map(()=>Ke(.1,4,.7,p,0,Mi+2,x)),w=Ke(1,.16,.04,T,0,Mi+.08,x+.3),S=Ke(1,.1,.03,T,0,v-.125,x+.3);oc(R),oc(T),oc(p,!0);let A=Pn(8,128,(L,O,K)=>{let q=L.createLinearGradient(0,0,0,K);q.addColorStop(0,"#0009"),q.addColorStop(1,"#0000"),L.fillStyle=q,L.fillRect(0,0,O,K)}),D=new Ot(new on(1,.62),new hn({map:A,transparent:!0,depthWrite:!1}));D.position.set(0,v-.385,x-.34);let I=new Ot(new on(1,3),new hn({color:"#1b0638",transparent:!0,opacity:.3,depthWrite:!1}));I.position.set(0,Mi+1.5,x-.35),b.add(I,D,C,E,S,w,..._),n.add(b);let z=["game","tool"].map(L=>{let O=tu(-1),K=tu(1);return n.add(O,K),{kind:L,l:O,q:K,gap:0}});uc.f=()=>pt();let W=L=>(L==="tool"?1:-1)*1.72*Math.min(1,$n/1.75),Y=L=>gn(L.away,.6,.93),B=new V,Z=L=>{let O=Oe.filter(mt=>mt.game.kind===L.game.kind),K=O.filter(mt=>X(mt)<X(L)).length,q=K-(O.length-1)/2;return B.at=K/Math.max(1,O.length-1),B.set(W(L.game.kind)+q*m,v+xn*g/2,x+.31-qe*g/2+.02)},X=L=>L.rank??=Oe.indexOf(L);function H(){let L=Math.min(3.5,(It.z-x)*Math.tan(14*Math.PI/180)*$n*.93);for(let O of[C,E,S,w,D,I])O.scale.x=L*2;_.forEach((O,K)=>{O.position.x=(K-1)*L});for(let O of z){let K=Oe.filter(ot=>ot.game.kind===O.kind).length,q=W(O.kind),mt=.012+ei(O.gap)*(K*m/2+.01);O.l.position.set(q-mt,v,x+.24),O.q.position.set(q+mt,v,x+.24)}}let J=new tn,nt=1.27,gt=.34,j=.078,ft=-.66,Et=1.3,Nt=new en({color:"#141318",roughness:.42,metalness:.35}),dt=new en({color:"#b9bcc8",roughness:.28,metalness:.9}),At=new en({roughness:.5,metalness:.25}),ae=new en({roughness:.5,metalness:.4,map:Pn(1080,380,(L,O,K)=>{L.fillStyle="#4a4753",L.fillRect(0,0,O,K),L.fillStyle="#ffffff10",L.fillRect(0,0,O,10),L.fillStyle="#8b8896";for(let[q,mt]of[[36,40],[O-36,40],[36,K-44],[O-36,K-44]])L.beginPath(),L.arc(q,mt,9,0,7),L.fill()})}),Xt=new en({roughness:.5,metalness:.4,map:Pn(380,136,(L,O,K)=>{L.fillStyle="#35323d",L.fillRect(0,0,O,K)})}),te=new hn({visible:!1}),he=new Ot(new qn(2.7,gt,nt),[te,te,te,Nt,At,Nt]);he.position.z=-nt/2,he.userData={act:"body"},J.add(he,Ke(2.72,.012,.02,dt,0,gt/2,0),Ke(2.72,.012,.02,dt,0,-gt/2,0));for(let L of[-1.15,1.15])for(let O of[-.12,-nt+.12]){let K=new Ot(new yi(.06,.05,.035,20),Nt);K.position.set(L,-gt/2-.017,O),J.add(K)}{let O=(mt,ot,ct,qt)=>{let Vt=new Hi;Vt.moveTo(0,0),Vt.lineTo(mt,0),Vt.lineTo(mt,ot),Vt.lineTo(0,ot),Vt.closePath();for(let[Pe,Ae,ce,we]of ct){let me=new ms,N=ce/2;me.moveTo(Pe,Ae+N),me.lineTo(Pe,Ae+we-N),me.absarc(Pe+N,Ae+we-N,N,Math.PI,0,!0),me.lineTo(Pe+ce,Ae+N),me.absarc(Pe+N,Ae+N,N,0,-Math.PI,!0),Vt.holes.push(me)}let Me=new is(Vt,{depth:.022,bevelEnabled:!1,curveSegments:6}),Ge=Me.attributes.position,Ne=Me.attributes.uv;for(let Pe=0;Pe<Ge.count;Pe++)Ne.setXY(Pe,Ge.getX(Pe)/mt,Ge.getY(Pe)/ot);return new Ot(Me,[qt,Nt])},K=nt/380,q=O(2.7,nt,[150,690].flatMap(mt=>Array.from({length:12},(ot,ct)=>[(mt+ct*20)/400,nt-200*K,10/400,130*K])),ae);q.rotation.x=-Math.PI/2,q.scale.x=2.707/2.7,q.position.set(-1.3535,gt/2-.022+.003,-.004),J.add(q);for(let mt of[-1,1]){let ot=O(nt,gt,Array.from({length:9},(ct,qt)=>[(mt>0?90+qt*24:280-qt*24)*K,40*K,11*K,56*K]),Xt);ot.rotation.y=mt*Math.PI/2,ot.position.set(mt*(1.35-.022),-gt/2,(mt>0?0:-nt)-.004),J.add(ot)}}let it=new hn({vertexColors:!0,color:"#000",toneMapped:!1}),Tt=new hn({color:"#000",toneMapped:!1});{let L=new V(-.97,-.02,-.66),O=new V,K=new V,q=(Vt,Me,Ge)=>{let Ne=Math.hypot(Vt-L.x,Me-L.y,Ge-L.z);return Math.exp(-Ne*Ne/.1)+.2*Math.exp(-Ne/1.6)},mt=(Vt,Me,Ge,Ne,Pe,Ae)=>{let ce=Vt.toNonIndexed();ce.translate(Ge,Ne,Pe),ce.computeVertexNormals();let we=ce.attributes.position,me=ce.attributes.normal,N=new Float32Array(we.count*3),$t=new ie(Me);for(let Te=0;Te<we.count;Te++){K.fromBufferAttribute(we,Te),O.fromBufferAttribute(me,Te).multiplyScalar(Ae?-1:1);let Qe=q(K.x,K.y,K.z)*(.35+.9*Math.max(0,O.dot(K.clone().sub(L).negate().normalize())));N.set([$t.r*Qe,$t.g*Qe,$t.b*Qe],Te*3)}ce.setAttribute("color",new Xn(N,3)),J.add(new Ot(ce,it))};it.side=En;let ot=-gt/2+.025;mt(new qn(2.64,gt-.04,nt-.03,44,4,22),"#3f9a55",0,0,-nt/2,!0),mt(new qn(1.36,.13,nt-.06,24,3,20),"#5a8f68",0,j-.002,-nt/2-.005);let ct=[[-1.18,-.35,.1,.05,.1],[-1.02,-.45,.16,.03,.16],[-.83,-.4,.06,.1,.06,1],[-.75,-.4,.06,.1,.06,1],[-1.2,-.62,.05,.08,.05,1],[-1.2,-.72,.05,.08,.05,1],[-.95,-.8,.22,.035,.12],[-.76,-.68,.08,.06,.2],[-1.12,-.95,.12,.07,.12],[-.9,-1.02,.3,.05,.06],[-1.24,-1.1,.07,.11,.07,1],[-.74,-1.1,.07,.11,.07,1],[.85,-.5,.2,.04,.2],[1.08,-.45,.07,.1,.07,1],[1.18,-.7,.1,.08,.3],[.9,-.9,.16,.05,.1],[.76,-.72,.05,.09,.05,1]];for(let[Vt,Me,Ge,Ne,Pe,Ae]of ct)mt(Ae?new yi(Ge/2,Ge/2,Ne,14,3):new qn(Ge,Ne,Pe,3,2,3),Ae?"#a9c9b0":"#4c6b55",Vt,ot+Ne/2,Me);Tt.map=Pn(1080,508,(Vt,Me,Ge)=>{Vt.fillStyle="#1d6b35",Vt.fillRect(0,0,Me,Ge);let Ne=7,Pe=()=>(Ne=Ne*16807%2147483647)/2147483647;Vt.lineWidth=3;for(let we=0;we<150;we++){let me=Pe()*Me,N=Pe()*Ge;Vt.strokeStyle=Pe()<.5?"#3fae5c":"#124a24",Vt.beginPath(),Vt.moveTo(me,N);for(let $t=0;$t<3;$t++){let Te=(Pe()*8|0)*Math.PI/4,Qe=20+Pe()*80;Vt.lineTo(me+=Math.cos(Te)*Qe,N+=Math.sin(Te)*Qe)}Vt.stroke(),Vt.fillStyle="#c9e6b0",Vt.beginPath(),Vt.arc(me,N,4,0,7),Vt.fill()}let Ae=Vt.getImageData(0,0,Me,Ge),ce=Ae.data;for(let we=0;we<Ge;we++)for(let me=0;me<Me;me++){let N=Math.min(1,1.25*q(me/400-1.35,ot,-nt+we/400)),$t=(we*Me+me)*4;ce[$t]*=N,ce[$t+1]*=N,ce[$t+2]*=N}Vt.putImageData(Ae,0,0)});let qt=new Ot(new on(2.7,nt),Tt);qt.rotation.x=-Math.PI/2,qt.position.set(0,ot,-nt/2),J.add(qt)}let ut=new hn({map:Pn(256,256,(L,O)=>{let K=L.createRadialGradient(128,128,0,128,128,128);K.addColorStop(0,"#2c8a44"),K.addColorStop(.45,"#0c3517"),K.addColorStop(1,"#000"),L.fillStyle=K,L.fillRect(0,0,O,O)}),color:"#000",transparent:!0,blending:Cr,depthWrite:!1,toneMapped:!1,side:En});{let L=new Ot(new on(.95,.8),ut);L.rotation.x=-Math.PI/2,L.position.set(-.76,gt/2+.007,-nt+170/380*nt),J.add(L)}let yt=0,St=new Ot(new on(3.3,1.95),new hn({map:f,transparent:!0,depthWrite:!1}));St.rotation.x=-Math.PI/2,n.add(St);let oe=()=>{At.map?.dispose(),At.map=Pn(2160,272,(L,O,K)=>{let q=O/2.7,mt=qt=>(qt+1.35)*q,ot=qt=>(gt/2-qt)*q,ct=L.createLinearGradient(0,0,0,K);ct.addColorStop(0,"#34323c"),ct.addColorStop(.5,"#1d1b22"),ct.addColorStop(1,"#121116"),L.fillStyle=ct,L.fillRect(0,0,O,K),L.fillStyle="#ffffff08";for(let qt=0;qt<K;qt+=3)L.fillRect(0,qt,O,1);L.fillStyle="#000",L.fillRect(mt(-.655),ot(j+.036),1.31*q,.072*q),L.fillStyle="#d6d4de",L.font="400 38px Pixel",L.textAlign="center",L.textBaseline="middle";for(let[qt,Vt]of[["Power",-.98],["Open",.85],["Play",1.14]])L.fillText(qt,mt(Vt),ot(-.132))}),At.needsUpdate=!0},vt=L=>Pn(128,128,O=>{O.fillStyle="#cfd1da",O.fillRect(0,0,128,128),O.fillStyle=O.strokeStyle="#17161b",O.lineWidth=12,L(O)}),Rt={},Ht=[he],de=L=>Pn(128,128,O=>{O.fillStyle="#000",O.fillRect(0,0,128,128),O.fillStyle=O.strokeStyle="#f4f1ea",O.lineWidth=12,L(O)}),k=(L,O,K,q,mt)=>{let ot=new en({map:vt(mt),roughness:.35,metalness:.4,emissive:"#fff",emissiveMap:de(mt),emissiveIntensity:0}),ct=new Ot(new yi(K,K,.05,40),[dt,ot,dt]);ct.rotation.set(Math.PI/2,Math.PI/2,0),ct.position.set(O,.032,.012);let qt=new Ot(new on(q,gt),new hn({visible:!1}));qt.position.set(O,0,.045),qt.userData={act:L},J.add(ct,qt),Ht.push(qt),ot.sign=ot.emissiveMap,Rt[L]={k:ct,lamp:ot,p:0}};k("power",-.98,.085,.46,L=>{L.beginPath(),L.arc(64,68,30,-Math.PI*.32,Math.PI*1.32),L.stroke(),L.fillRect(58,26,12,40)}),k("eject",.85,.09,.3,L=>{L.beginPath(),L.moveTo(64,32),L.lineTo(98,74),L.lineTo(30,74),L.fill(),L.fillRect(30,84,68,13)}),k("start",1.14,.115,.34,L=>{L.beginPath(),L.moveTo(46,30),L.lineTo(100,64),L.lineTo(46,98),L.fill()});let ze=new Ot(new Bs(.014,20),new hn({color:"#5a1212"}));ze.position.set(-.8,.032,.003),J.add(ze);let se=new Ot(new on(1.24,.13),new hn({toneMapped:!1}));se.position.set(0,-.083,.003),J.add(se);let ge=null,bt=L=>{L!==ge&&(ge=L,se.material.map?.dispose(),se.material.map=Pn(992,104,(O,K,q)=>{if(O.fillStyle="#050807",O.fillRect(0,0,K,q),O.strokeStyle="#3a3942",O.lineWidth=6,O.strokeRect(3,3,K-6,q-6),!L)return;let mt=66;do O.font=`400 ${mt}px Pixel`;while(O.measureText(L).width>K-60&&(mt-=4)>30);O.textAlign="center",O.textBaseline="middle",O.shadowColor="#4dffc3",O.shadowBlur=18,O.fillStyle="#8dffdc",O.fillText(L,K/2,q/2+4)}),se.material.needsUpdate=!0)},Le=new tn,Kt=L=>new en({color:L,roughness:.95,metalness:0,envMapIntensity:.25}),le=Kt("#26242b"),P=new Ot(new ks(.07,.61,64),Kt("#121016")),y=new Ot(new yi(.066,.07,.014,32),Kt("#9a9ca6"));P.rotation.x=-Math.PI/2,P.position.set(0,.0095,ft),y.position.set(0,.014,ft);let $=Ke(1.3,.062,.022,Kt("#18171c"),0,.002,.006);$.userData={act:"eject"},Ht.push($),Le.add(Ke(1.262,.018,1.3,le,0,0,ft),P,y,$,Ke(1.3,.007,.024,Kt("#3a3840"),0,-.026,.007)),Le.position.y=j,J.add(Le),n.add(J),Af({lid:ae,side:Xt,face:At,black:Nt,trim:dt});let xt=Rf({sc:n,pl:J,LEDGE:h,FLOOR:Mi,TOP:gt/2,DEEP:nt}),lt=1,Lt=Bf(n);o.tops=[h,Mi,.43];let Dt=!1,rt=!1,et=.55,Ct={pos:0},Bt=zf(150,25),F=L=>.5-.5*Math.cos(Math.PI*Ze(L,0,1));o.exact(it,Tt,ut,se.material),o.glows(se,ze,...Object.values(Rt).map(L=>L.k)),J.traverse(L=>{[it,Tt,ut].includes(L.material)&&o.glows(L)}),o.fake(St.material,.45),o.fake(D.material,.55),o.solid(n);for(let L of u)L.castShadow=!1;o.change=L=>{L&&kt(),pt()};let st=0,Mt=0,_t={on:!1,open:!1,disc:"",text:""},Ut=0,Pt=1,re=0,at=null,xe=0,Qt=0,zt=0,ve=0,ke=new V,Bn=new Dn,Za=new Dn().setFromEuler(new ui(-Math.PI/2,0,0)),ls=new V,$s=new V,qi=new V,As=new Dn,Oe=[],ye=[],Un=0,wn=0,Se="shelf",Pi=!1,_c=1,$n=1,Yi=null,nn=null,Rs=!1,Cs=0,Kn=0,Qn=0,ni=0,M=0,G=0,tt=0,U=null,Q=!1,It={x:0,y:.16,z:6},Gt=0;addEventListener("focus",()=>pt()),document.addEventListener("visibilitychange",()=>{document.hidden||pt()});let pt=()=>{Rs||(Rs=!0,Cs=performance.now(),requestAnimationFrame(Je))},kt=()=>{let L=i.clientWidth,O=i.clientHeight;!L||!O||(e.setPixelRatio(Math.min(devicePixelRatio,o.ratio())),e.setSize(L,O,!1),o.resized(),$n=L/O,s.aspect=$n,s.updateProjectionMatrix(),pt())};new ResizeObserver(kt).observe(i);let Yt=new Dn,ee=new Dn,jt=new V,Ft=new V,be=new ui,sn=new V;function Je(L){if(document.documentElement.classList.contains("away")){Rs=!1;return}!nn&&!document.hidden&&Oe.length&&rt&&L-Cs>3&&o.time(L-Cs);let O=Math.min(.05,Math.max(0,L-Cs)/1e3);Cs=L;let K=!1,q=(N,$t,Te=9)=>{let Qe=N+($t-N)*(1-Math.exp(-Te*O));return Math.abs($t-Qe)>6e-4?(K=!0,Qe):$t},mt=(N,$t,Te)=>{let Qe=N<$t?Math.min($t,N+Te):Math.max($t,N-Te);return(Qe!==$t||Qe!==N)&&(K=!0),Qe};Dt=Oe.some(N=>!ye.includes(N)&&N.away<.54);let ot=Math.max(0,...Oe.map(N=>N.lift||0));U?.kind==="move"?(K=!0,np(O)):U?.kind==="shelf"?K=!0:Dt||(wn=q(wn,Un,8));{let N=Math.round(Ze(wn,0,ye.length-1));N!==cs&&(cs>=0&&Se==="shelf"&&t("pass"),cs=N)}let ct=nn?(L-nn.t0)/1e3:0;nn&&(K=!0),fe&&(K=!0,ri(O,L)),yn=q(yn,Math.max(0,vn),7);{let N=O?(wn-Ct.pos)/O:0;Ct.pos=wn,Bt.step(O,Ze(-N*.022,-.11,.11)*et)&&(K=!0)}let qt=(It.z-1.5)*Math.tan(14*Math.PI/180)*$n,Vt=U?.kind==="slide";Pt=Math.min(1,qt*1.94/2.7),Qt=q(Qt,xe*.17,10),zt=q(zt,Vt?U.tip:0,8),ve=q(ve,Vt?1:0,10),J.scale.setScalar(Pt),J.rotation.set(zt*.3,Qt,0,"YXZ"),ee.setFromEuler(J.rotation),Ft.set(0,0,nt/2*Pt).applyQuaternion(ee),J.position.set(q(J.userData.x??=0,xe*(Math.max(0,qt-1.4*Pt)+.06),10),h+(.035+gt/2)*Pt+ve*.05+zt*.1,.47+nt/2*Pt+Math.abs(Math.sin(Qt))*1.35*Pt),J.userData.x=J.position.x,St.position.set(J.position.x,h+.004,J.position.z),St.rotation.z=Qt,St.scale.setScalar(Pt*(1-ve*.06)),J.position.add(Ft),Ut=mt(Ut,_t.open?1:0,O/(_t.open?.9:1.1)),Le.position.z=Et*ei(Ut),J.updateMatrixWorld(),ke.set(0,j+.02,Le.position.z+ft),J.localToWorld(ke),Bn.copy(J.quaternion).multiply(Za);for(let N of z)N.gap=mt(N.gap,Oe.some($t=>$t.game.kind===N.kind&&(!ye.includes($t)||Y($t)>0))?1:0,O/.34);H();for(let N in Rt){let $t=Rt[N];$t.p=q($t.p,0,10),$t.k.position.z=.012-.026*$t.p,$t.lamp.emissiveIntensity=yn*1.15*Ze((yt-{power:.1,eject:.45,start:.65}[N])*5,0,1),$t.lamp.color.setScalar(1-.72*yn)}{let N=Rt.start.lamp,$t=st&&!nn&&(L-st)%1e3>450;N.emissive.set($t?"#0dff3c":"#fff"),N.emissiveMap=$t?N.map:N.sign,$t&&(N.emissiveIntensity=1.05-.25*yn,N.color.setScalar(.16))}yt=_t.on?mt(yt,1,O/2.4):q(yt,0,12);{let N=_t.on&&yt<.5&&(yt*22|0)%3===1?.3*yt:yt;it.color.setScalar(N*(1.5-.35*yn)),Tt.color.setScalar(N*(1.7-.4*yn)),ut.color.setScalar(N*(.05+.12*yn))}if(ze.material.color.set(!_t.on||yt<.12?"#0b0a0d":nn&&(ct*9|0)%2?"#0d3a16":"#5dff72"),bt(_t.on&&yt>.55?_t.text:""),Oe.forEach(N=>{let $t=ye.indexOf(N),Te=$t>=0,Qe=Oe.some(ht=>ht.game.kind!==N.game.kind&&ht.away<.84&&(ht.away>0||!ye.includes(ht)));Te&&N.away>=.84&&Qe?(K=!0,N.away=mt(N.away,1,O/1.15)):!Te&&N.away===0&&(Oe.some(ht=>ye.includes(ht)&&ht.away>0&&ht.away<.84)||N.open>.02||N.turn>.04)?K=!0:N.away=mt(N.away,Te?0:1,O/1.15),Te&&!Dt&&(N.ix=q(N.ix,$t,10));let oi=N.ox=Te?N.ix-wn:N.ox??0,li=Math.min(1,Math.abs(oi)),Ue=Math.sign(oi),Zt=Te&&$t===Un,$e=Zt&&(Se==="open"||Se==="disc");N.open=q(N.open,$e||N.read>0?1:0,6.5),N.turn=q(N.turn,Zt&&Pi?1:0,7);for(let ht of N.discs)ht.hold=q(ht.hold,Zt&&Se==="disc"&&ht.n===(N.leaf?N.side:0)?1:0,6.5),ht.peek=q(ht.peek,!ht.n&&N.job&&Se==="shelf"?1:0,7);{let ht=U?.kind==="move"&&U.c===N;if(ht)N.drop=!0;else if(N.drop){let je=Te?N.ix-wn:0,ne=Math.sign(je)*(Math.min(1,Math.abs(je))*1.42+Math.max(0,Math.abs(je)-1)*.62);N.mx=q(N.mx,ne,12),(!Te||Math.abs(N.mx-ne)<.05&&Math.abs(wn-Un)<.03&&ye.every((Hn,jn)=>Math.abs(Hn.ix-jn)<.03))&&(N.drop=!1)}N.lift=q(N.lift,ht||N.drop?1:0,11)}N.read=mt(N.read,Zt&&Yi?1:0,O/.85);let Be=ei(N.open),zn=Zt&&Se!=="shelf"?1:0;N.lift>.5?N.up=!0:N.up&&N.lift<.06&&(N.up=!1,t("thump",.4)),N.root.position.set(Ue*(li*1.42+Math.max(0,Math.abs(oi)-1)*.62)+Be*(qe+Xe)/2,0,-li*.75+Be*.1),N.root.rotation.y=li*.82+(1-li)*.3*(1-Be)+(N.turn*(Math.PI-.55)+(Zt?Gt+tt:0))*(1-Be),N.root.rotation.x=Zt?G*(1-Be)*(1-ei(N.away)):0;{let ht=N.root.rotation.y,je=Math.abs(Math.sin(ht))*qe/2+Math.abs(Math.cos(ht))*Xe/2;Be<.5&&(N.root.position.z-=Math.max(0,je-.36)*(1-Be*2)*(1-ei(N.away)))}if(N.sp.rotation.y=-Math.PI/2*Be,N.lid.rotation.y=-Math.PI/2*Be,ot>N.lift&&(N.root.position.z-=.36*(ot-N.lift)),N.lift>0){let ht=N.lift;N.root.position.x+=(N.mx-N.root.position.x)*ht,N.root.position.y=.1*ht,N.root.position.z+=(.18-N.root.position.z)*ht,N.root.rotation.y*=1-.55*ht}N.root.rotation.z=N.lift*Math.sin(L/95)*.012+Bt.x*(1-li)*(1-Be)*(1-ei(N.away))+N.lift*et*Ze(-(N.mx-(N.mx0??N.mx))*2.2,-.16,.16),N.mx0=N.lift>0?(N.mx0??N.mx)+(N.mx-(N.mx0??N.mx))*(1-Math.exp(-9*O)):void 0;let kn=gn(N.away,0,.62),Ks=1;if(N.away>0){let ht=N.away,je=N.root.position,ne=Z(N),Hn=gn(ht,0,.22),jn=gn(ht,.03,.54),In=gn(ht,.44,.82),Ps=gn(ht,.74+.07*ne.at,.93+.07*ne.at);je.z+=(-.92-je.z)*Hn-1*jn,je.x+=1.02*jn,je.x+=(ne.x-je.x)*In,je.y+=(ne.y-je.y)*In,je.z+=(-1.87-je.z)*In,je.z+=(ne.z-je.z)*Ps,Ks=1-.4*jn+(g-.6)*Ps;let Is=N.root.rotation.y;Is+=(.82-Is)*Hn,N.root.rotation.y=Is+(Math.PI/2-Is)*In}if(N.root.scale.setScalar(Ks),Be<.5){vc.makeRotationFromEuler(N.root.rotation);let ht=vc.elements,je=(Math.abs(ht[1])*qe/2+Math.abs(ht[5])*xn/2+Math.abs(ht[9])*Xe/2)*N.root.scale.y;N.root.position.y=Math.max(N.root.position.y,Mi+je)}N.shade.visible=kn<.5,N.root.visible=Math.abs(oi)<30||kn>0,N.shade.position.set(N.root.position.x-Be*(qe+Xe)/2,Mi+.003,N.root.position.z+.02),N.shade.scale.set(1.6+Be*1.6,.62,1),N.shade.rotation.z=-N.root.rotation.y*(1-Be);for(let ht of N.inside)ht.visible=N.open>.004;if(N.man.visible=N.open>.004,N.leaf){let ht=N.leaf;ht.hand===null&&(ht.f=mt(ht.f,Zt&&$e&&N.side?1:N.open<.005||Zt&&$e?0:ht.f,O/.8));let je=ht.hand===null?ei(ht.f):ht.hand,ne=je>.5;ht.g.visible=N.open>.004,ht.g.position.set(.03+.12*Be,0,Xe/2),ht.g.rotation.y=Math.PI/2*Be*(1-2*je),ht.book.visible=!(ne&&N.read>0),ht.tex.length&&(N.man.material[5].map=ht.tex[ne&&N.read>0?1:0])}N.root.updateMatrixWorld();for(let ht of N.discs){if(ht.at.matrixWorld.decompose(jt,Yt,sn),ht.peek>0&&(ht.spin+=O*5*ht.peek,Ft.set(.52*ei(ht.peek),0,Xe*.42).applyQuaternion(Yt),jt.add(Ft),Yt.multiply(ee.setFromAxisAngle(Ft.set(0,0,1),-ht.spin))),ht.hold>0){let ne=ei(ht.hold);Ft.set(0,.12+re*.22+(fe?.close||0)*.1,1.5+(fe?.close||0)*1.25),ee.setFromEuler(be.set(Kn,Qn,0,"XYZ")),jt.lerp(Ft,ne),jt.z+=Math.sin(ne*Math.PI)*.5-(fe?.push||0)*ne,Yt.slerp(ee,ne)}{let ne=_t.disc===ht.key;ne?!ht.go&&ht.in<.01&&(ht.go={p:ht.disc.position.clone(),q:ht.disc.quaternion.clone(),s:ht.disc.scale.x}):ht.go=null,ht.in=ne?mt(ht.in,1,O/.95):q(ht.in,0,7)}if(ht.go){let ne=ht.in,Hn=F(ne/.8),jn=F((ne-.22)/.78),In=ht.go;at?.c!==ht&&(ht.grab=0),jt.set(In.p.x+(ke.x-In.p.x)*Hn,In.p.y+(ke.y-In.p.y)*jn+Math.sin(Math.PI*Hn)*.05,In.p.z+(ke.z-In.p.z)*Hn),Yt.copy(In.q).slerp(Bn,Hn)}else if(ht.in>0){let ne=ei(ht.in);jt.lerp(ke,ne),Yt.slerp(Bn,ne)}if(at?.c===ht?(tp(O),ht.grab=1,ht.hx.copy(qi),ht.hr.copy(As),K=!0):ht.grab=q(ht.grab,0,8),ht.grab>0&&(jt.lerp(ht.hx,ht.grab),Yt.slerp(ht.hr,ht.grab)),ht.toss){let ne=ht.toss,Hn=1+(Pt-1)*1;if(ne.t+=O,K=!0,ne.v.y-=7.5*O,ne.p.addScaledVector(ne.v,O),ne.down){let lu=mn.set(0,0,1).applyQuaternion(ne.q);ee.setFromUnitVectors(lu,Ft.set(0,lu.y<0?-1:1,0)),ne.q.premultiply(ru.identity().slerp(ee,1-Math.exp(-9*O))),ne.q.premultiply(ee.setFromAxisAngle(Ft.set(0,1,0),ne.w*.55*O))}else ne.q.premultiply(ee.setFromAxisAngle(ne.a,ne.w*O));jf(ne.p,ne.q,Hn),mn.set(0,0,1).applyQuaternion(ne.q);let jn=_n*Hn,In=jn*Math.sqrt(Math.max(0,1-mn.y*mn.y))+.012,Ps=jn*Math.sqrt(Math.max(0,1-mn.z*mn.z)),Is=ne.p.z-Ps<.42&&ne.p.z<.42+Ps?Math.max(Mi,h):ne.p.z<.42?Mi:h;ne.p.y-In<Is&&(ne.p.y=Is+In,ne.v.y<0&&(ne.v.y*=ne.v.y<-.7?-.32:0),ne.down=!0),jt.copy(ne.p),Yt.copy(ne.q),(ne.t>1.2&&Math.abs(ne.p.x)>(It.z-ne.p.z)*Math.tan(14*Math.PI/180)*$n+jn*1.3||ne.t>9)&&(ht.toss=null)}ht.disc.position.copy(jt),ht.disc.quaternion.copy(Yt),ht.disc.scale.setScalar(ht.go&&!ht.toss&&at?.c!==ht?ht.go.s+(Pt-ht.go.s)*F(ht.in):1+(Pt-1)*Math.max(ht.toss?1:0,ht.in,ht.grab*(ht.near||0)));let je=ht.peek>.01||ht.hold>.01||ht.in>.01||ht.grab>.01;ht.disc.visible=!!ht.toss||!ht.empty&&N.root.visible&&(ht.in>.9&&ht.grab<.05?Ut>.015:je||!N.leaf&&N.open>.01),N.leaf&&(N.leaf.faces[ht.n].visible=N.leaf.hubs[ht.n].visible=!ht.empty&&!je)}if((N.leaf&&N.leaf.f>.5&&N.read>0?N.leaf.bs:N.ma).matrixWorld.decompose(jt,Yt,sn),N.read>0){let ht=gn(N.read,0,.42),je=gn(N.read,.34,1),ne=Yi||N.last,Hn=2*Math.tan(14*Math.PI/180)/i.clientHeight;if(ne){N.last=ne;let jn=1.56/(ne.h*Hn),In=N.leaf&&N.leaf.f>.5,Ps=gn(N.read,.2,.46);Ft.set((In?.2:-.34)*ht,0,-.1*Ps).applyQuaternion(Yt),jt.add(Ft),Yt.multiply(ee.setFromAxisAngle(Ft.set(0,0,1),(In?.03:-.09)*Math.sin(ht*Math.PI))),Ft.set(ne.x*Hn*jn,-ne.y*Hn*jn,-jn).applyQuaternion(s.quaternion).add(s.position),jt.lerp(Ft,je),ee.setFromEuler(be.set(0,Math.PI,0)).premultiply(s.quaternion),Yt.slerp(ee,je)}}N.man.position.copy(jt),N.man.quaternion.copy(Yt),N.man.visible&&=N.root.visible&&!(Yi&&N.read>.999)}),!fe){if(Q&&Se==="disc")Qn=q(Qn,-.3,2.6);else if(Se==="disc"&&!U){Qn+=M*O,Kn+=ni*O;let N=Math.exp(-1.6*O);ni*=N,M=M*N,Kn=q(Kn,Ze(Kn,-1.2,1.2),5),Math.abs(ni)+Math.abs(M)>.02&&(K=!0)}}{let N=Math.cos(Kn)*Math.cos(Qn),$t=Se==="disc"&&!at&&(Si?N<-.15:N<-.35);if($t!==Si&&(Si=$t,t("face",$t)),$t&&!fe){jt.set(0,.12+re*.22-_n-.05,1.5).project(s);let Te=i.parentElement.style;Te.setProperty("--dx",(jt.x+1)*50+"%"),Te.setProperty("--dy",i.offsetTop+(1-jt.y)/2*i.clientHeight+"px")}}if(Se==="shelf"&&ye.some(N=>N.job)&&(K=!0),G||tt){let N=Se==="disc"?0:Math.exp(-O/2.6);G*=N,tt*=N,Math.abs(G)+Math.abs(tt)<.003?G=tt=0:K=!0}Gt&&U?.kind!=="flip"&&(Gt=q(Gt,0,7),Math.abs(Gt)<.002&&(Gt=0));let Me=Math.max(3.08,(Se==="open"?3.15:Se==="shelf"?2.1:2)/$n),Ge=Me/2/Math.tan(14*Math.PI/180);It.z=q(It.z,Ge,6),re=q(re,_t.open||at?1:0,4.5);let Ne=(N,$t,Te)=>N+($t-N)*Te,Pe=Ne(.6,1.6,re),Ae=It.z*Ne(1,1.16,re),ce=Ne(h-.09,h+.06,re),we=Ne(.47+nt*Pt,.47+(nt+1.28)*Pt,re),me=(Math.atan((Pe-ce)/(Ae-we))+Math.atan((Pe-.95)/Ae))/2;{let N=nn?.05:.8;s.near!==N&&(s.near=N,s.updateProjectionMatrix())}if(s.position.set(0,Pe,Ae),ls.set(0,Pe-Math.tan(me)*Ae,0),ln=q(ln,Ce,9),ln>.001&&!nn){fn.x=q(fn.x,Jt.x,8),fn.y=q(fn.y,Jt.y,8);let N=Se==="disc",$t=N?_n*1.04:xn/2*1.02,Te=N?_n*1.04:Se==="open"?qe+Xe/2:qe/2*1.06,Qe=0,oi=N?.12+re*.22:0,li=N?1.5:Xe/2,Ue=Math.tan(14*Math.PI/180),Zt=Math.max($t/Ue,Te/(Ue*$n))*1.07,$e=ln<.5?Zt:Zt*.4**((ln-.5)*2),Be=ei(Math.min(1,ln*2)),zn=fn.x*Math.max(0,Te-$e*Ue*$n*.92),kn=fn.y*Math.max(0,$t-$e*Ue*.92);jt.set(Qe+zn,oi+kn,li+$e),Ft.set(Qe+zn,oi+kn,li),s.position.lerp(jt,Be),ls.lerp(Ft,Be)}if(nn){let N=Ze((ct-.45)/1.75,0,1),$t=N*N*(3-2*N),Te=.235*Pt;se.getWorldPosition($s),Ft.copy(s.position).sub($s);let Qe=Ft.length();Ft.normalize(),jt.set(0,0,1).applyQuaternion(J.quaternion),Ft.lerp(jt,$t).normalize().multiplyScalar(Qe*(Te/Qe)**$t),s.position.copy($s).add(Ft),ls.lerp($s,Math.min(1,ei(Ze(N*2.2,0,1))))}if(s.lookAt(ls),s.updateMatrixWorld(),!nn||ct<2.6){let N=Se==="shelf"||nn||Yi?0:1;o.focus=q(o.focus,N,5),o.sharp=s.position.z-(Se==="disc"?.2:-.2),document.documentElement.classList.toggle("soft",!!N&&o.v.blur>0&&!!o.LEVELS[o.v.level].blur),Lt.set(o.alive()?o.v.air:0,yn),o.draw(yn,O)&&(K=!0)}if(nn&&ct>.4){let N=i.getBoundingClientRect(),$t=.62,Te=.065;t("port",ct>2.2?null:[[-$t,Te],[$t,Te],[$t,-Te],[-$t,-Te]].map(([Qe,oi])=>(jt.set(Qe,oi,0),se.localToWorld(jt),jt.project(s),[N.left+(jt.x+1)/2*N.width,N.top+(1-jt.y)/2*N.height])))}if(nn?.marks)for(let N of nn.marks)!N.done&&ct>=N.at&&(N.done=!0,N.f());{let N=_t.on&&_t.disc&&!_t.open&&!_t.busy&&Ut<=.001&&yt>=1&&!nn;st=N?st||L:0,clearTimeout(Mt),N&&(Mt=setTimeout(pt,455-(L-st)%1e3>0?455-(L-st)%1e3:1005-(L-st)%1e3))}rt=K,K?requestAnimationFrame(Je):Rs=!1}let Ce=0,ln=0,Jt=new wt,fn=new wt,fe=null,Si=!1,vn=-1,cs=-1,yn=0,Zi=()=>{let L=new ii({color:"#0b120c",roughness:.05,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:1,envMapIntensity:1.1,specularIntensity:1,depthWrite:!1});L.onBeforeCompile=ce=>{ce.fragmentShader=ce.fragmentShader.replace("#include <opaque_fragment>",`float edge = 1. - abs(dot(normalize(normal), normalize(vViewPosition))); float shine = smoothstep(.16, .95, dot(outgoingLight, vec3(.33))); vec3 body = mix(vec3(.95, 1., .92), vec3(.1, .13, .15), smoothstep(.25, .8, edge)); diffuseColor.a = clamp(.33 + .55 * smoothstep(.1, .7, edge) + shine * .8, 0., .97); outgoingLight = mix(body * .7, vec3(1.25), shine);
#include <opaque_fragment>`)};let O=new tn,K=new sc(64,L,!1,!1,6e4);O.rotation.y=Math.PI,O.position.z=-.007;let q=.2,mt=.2;K.isolation=80,K.scale.set(.6,.6,.13),O.add(K);let ot=Array.from({length:26},(ce,we)=>{let me=new Ot(new ss(1,10,8),L),N=we*2.4,$t=.018*Math.sqrt(we)*1.15;return me.userData={x:q+Math.cos(N)*$t,y:mt+.13+Math.sin(N)*$t,s:.007+we*7%5*.0036,life:1},O.add(me),me}),ct=Pn(128,128,ce=>{ce.fillStyle="#888",ce.fillRect(0,0,128,128);for(let we=0;we<128;we+=8)for(let me=0;me<128;me+=8)ce.fillStyle=(me+we)/8%2?"#c8c8c8":"#4a4a4a",ce.fillRect(me+1,we+1,6,6)});ct.wrapS=ct.wrapT=Ni,ct.repeat.set(9,9),ct.colorSpace=Yn;let qt=new Ot(new on(.66,.66,40,40),new ii({color:"#f0b429",roughness:.95,sheen:.5,sheenColor:new ie("#fff0c0"),sheenRoughness:.5,bumpMap:ct,bumpScale:1.2,side:En}));lc(qt.material,"#ffd27a",.5),qt.visible=!1,O.add(qt),qt.userData.p=qt.geometry.attributes.position.array.slice();let Vt=new Ot(new ss(.05,24,16),L);Vt.visible=!1,n.add(Vt);let Me=new Ot(new on(.7,.7),new hn({transparent:!0,depthWrite:!1,blending:Cr,map:Pn(256,256,ce=>{ce.translate(128,128);for(let[we,me]of[[0,124],[Math.PI/2,124],[Math.PI/4,56],[-Math.PI/4,56]]){ce.save(),ce.rotate(we);let N=ce.createLinearGradient(-me,0,me,0);N.addColorStop(0,"#fff0"),N.addColorStop(.5,"#fff"),N.addColorStop(1,"#fff0"),ce.fillStyle=N,ce.beginPath(),ce.moveTo(-me,0),ce.quadraticCurveTo(0,-5,me,0),ce.quadraticCurveTo(0,5,-me,0),ce.fill(),ce.restore()}})}));Me.visible=!1,Me.position.set(-.27,.3,.03),O.add(Me),o.glows(Me);let Ge=7,Ne=()=>(Ge=Ge*16807%2147483647)/2147483647,Pe=[[.03,.13,.1],[-.05,.1,.07],[.1,.17,.062],[.02,.04,.062],[.09,.07,.05],[-.02,.19,.05]].map(([ce,we,me])=>({x:ce-.03+q,y:we+mt,r:me*1.12,run:0}));for(let ce=0;ce<9;ce++){let we=Ne()*6.3,me=.14+Ne()*.05;Pe.push({x:q+Math.cos(we)*me,y:mt+.12+Math.sin(we)*me*.9,r:.024+Ne()*.018,run:0})}for(let ce=0;ce<13;ce++){let we=Ne()*6.3,me=.24+Ne()*.2,N=q+Math.cos(we)*me,$t=mt+.12+Math.sin(we)*me;Math.hypot(N,$t)<.54&&Math.hypot(N,$t)>.12&&Pe.push({x:N,y:$t,r:.021+Ne()*.012,run:0,late:me*.12})}let Ae=[{x:q+.03,y:mt+.06,len:.52,r:.034,d:.15},{x:q+.115,y:mt+.06,len:.34,r:.025,d:.5},{x:q-.06,y:mt+.06,len:.17,r:.022,d:.8}];return{wet:O,mc:K,foam:ot,cloth:qt,glob:Vt,star:Me,blobs:Pe,runs:Ae}},De=()=>{let L=ye[Un];return L.discs[L.leaf?L.side:0]},pn=L=>{for(let O of Oe)for(let K of O.discs)if(K.key===L)return K};function ri(L,O){let K=De(),q=fe,mt=(O-q.t0)/1e3,ot=2.12,ct=2.5,qt=4.2;q.wet.parent!==K.disc&&K.disc.add(q.wet);let Vt=mt-ct,Me=gn(mt,0,.95),Ge=q.hand?0:gn(mt,6.5,7.35),Ne=Math.PI-.18;q.close=gn(mt,.1,1.1)-gn(mt,6.45,7.3),Qn=q.y0+(Ne-q.y0)*Me-Ge*(Math.PI+.12),Kn=q.x0+(-.08-q.x0)*Me+Ge*.2+(Vt>0?Math.sin(Vt*26)*Math.exp(-Vt*5)*.22:0),q.push=Vt>0?Math.sin(Math.min(1,Vt*9)*Math.PI/2)*Math.exp(-Vt*4.5)*.3:0;let Pe=(mt-ot)/(ct-ot);q.glob.visible=Pe>0&&Pe<1,q.glob.visible&&(K.disc.updateMatrixWorld(),Ft.set(.2,.33,0).applyMatrix4(q.wet.matrixWorld),q.glob.position.set(.16,-.3,-.75).applyMatrix4(s.matrixWorld).lerp(Ft,Pe),q.glob.position.y+=Math.sin(Pe*Math.PI)*.32,q.glob.scale.set(1.1+Math.sin(O/21)*.15,1.05-Math.sin(O/21)*.15,2.2),q.glob.lookAt(Ft));let Ae=mt-qt,ce=-Ae*9.2+.6,we=gn(Ae,-.35,.12),me=gn(Ae,1.75,2.2),N=.2+.06*Math.sin(Ae*3),$t=(1.5*(1-we)+(Math.cos(ce)*N+.13)*we)*(1-me)-1.7*me,Te=(.3*(1-we)+(Math.sin(ce)*N+.2-gn(Ae,.7,1.6)*.32)*we)*(1-me)-.5*me;if(q.cloth.visible=Ae>-.4&&Ae<2.25,q.cloth.visible){q.cloth.position.set($t,Te,.05+.28*(1-we)+.3*me),q.cloth.rotation.z=Math.sin(ce)*.35+.3;let Ue=q.cloth.geometry.attributes.position,Zt=q.cloth.userData.p;for(let $e=0;$e<Ue.count;$e++){let Be=Zt[$e*3],zn=Zt[$e*3+1],kn=Math.hypot(Be,zn);Ue.array[$e*3]=Be*(1-.07*Math.sin(zn*9+1)**2),Ue.array[$e*3+1]=zn*(1-.07*Math.sin(Be*8)**2),Ue.array[$e*3+2]=Math.max(-.02,.035*Math.sin(Be*17+zn*7+ce)+.026*Math.sin(zn*21-Be*9-ce*1.4)+kn*kn*.34+.02*Math.exp(-kn*kn*60))}Ue.needsUpdate=!0,q.cloth.geometry.computeVertexNormals()}let Qe=(Ue,Zt)=>Ae>.02&&Ae<2&&Math.hypot(Ue-$t,Zt-Te)<.27,oi=Vt>0?1-Math.exp(-Vt*15)*Math.cos(Vt*24):0;if(q.mc.reset(),q.mc.visible=Vt>0&&Ae<1.9,q.mc.visible){let Ue=(Zt,$e,Be,zn=.5)=>{if(Be>.004){let kn=Be/1.2;q.mc.addBall(.5+Zt/1.2,.5+$e/1.2,zn,kn*kn*92,12)}};for(let Zt of q.blobs){(Qe(Zt.x,Zt.y-(Zt.sag||0))||Ae>1.6)&&(Zt.run=Math.min(1,Zt.run+L*5.5)),Zt.sag=Math.max(0,Vt-.2)*.014*(Zt.r/.1);let $e=Zt.late?Ze((Vt-Zt.late)*9,0,1):oi;Ue(.2+(Zt.x-.2)*(Zt.late?Math.min(1,.3+Vt*6):.55+.45*Math.min(1,oi)),.33+(Zt.y-.33)*(Zt.late?Math.min(1,.3+Vt*6):.55+.45*Math.min(1,oi))-Zt.sag,Zt.r*$e*(1-Zt.run))}for(let Zt of q.runs){let $e=Ze((Vt-Zt.d)/1.7,0,1),Be=1-(1-$e)**1.7,zn=Zt.y-Zt.len*Be;if((Qe(Zt.x,zn)||Qe(Zt.x,(Zt.y+zn)/2)||Ae>1.6)&&(Zt.gone=Math.min(1,(Zt.gone||0)+L*4.5)),$e>0){Ue(Zt.x+Math.sin(zn*14)*.008,zn,Zt.r*(1-(Zt.gone||0)));let kn=Math.ceil(Zt.len*Be/.024);for(let Ks=1;Ks<kn;Ks++){let ht=Zt.y-Zt.len*Be*Ks/kn;Ue(Zt.x+Math.sin(ht*14)*.008,ht,Zt.r*.52*(1-(Zt.gone||0)))}}}q.mc.update()}if(!K.clean&&!q.mask){let Ue=document.createElement("canvas");Ue.width=Ue.height=256,q.pen=Ue.getContext("2d"),q.pen.fillRect(0,0,256,256),q.mask=new ns(Ue),q.mask.colorSpace=Yn}if(q.mask&&(K.ink.value=q.mask,Ae>0&&Ae<2.3)){let Ue=($t/_n/2+.5)*256,Zt=(.5-Te/_n/2)*256,$e=q.pen.createRadialGradient(Ue,Zt,20,Ue,Zt,78),Be=gn(Ae,1.45,2.1);$e.addColorStop(0,"#ffff"),$e.addColorStop(1,"#fff0"),q.pen.fillStyle=$e,q.pen.fillRect(0,0,256,256),Be>0&&(q.pen.globalAlpha=Be*.5,q.pen.fillStyle="#fff",q.pen.fillRect(0,0,256,256),q.pen.globalAlpha=1),q.mask.needsUpdate=!0}for(let Ue of q.foam){let Zt=Ue.userData;Qe(Zt.x,Zt.y)&&(Zt.life=Math.max(0,Zt.life-L*6));let $e=Ze((Vt-.06)*6,0,1)*Zt.life;Ue.visible=$e>0&&Ae<1.9,Ue.scale.setScalar(Zt.s*$e+1e-4),Ue.position.set(Zt.x,Zt.y-Math.max(0,Vt-.2)*.014,.05-3*((Zt.x-.2)**2+(Zt.y-.33)**2))}let li=Ze((mt-6.4)/.55,0,1);q.star.visible=li>0&&li<1,q.star.scale.setScalar(Math.sin(li*Math.PI)*1.05+.001),q.star.rotation.z=li*.9;for(let Ue of q.marks)!Ue.done&&mt>=Ue.at&&(Ue.done=!0,Ue.f());mt>7.55&&(K.clean=!0,K.ink.value=Gf,q.mask?.dispose(),fe.wet.removeFromParent(),fe.glob.removeFromParent(),fe=null)}let He=new wa,cn=L=>{let O=i.getBoundingClientRect();He.setFromCamera(new wt((L.clientX-O.left)/O.width*2-1,1-(L.clientY-O.top)/O.height*2),s);let K=Ht.concat(ye.flatMap(ot=>ot.root.visible?ot.hits.filter(ct=>ct.userData.leaf?ot.open>.5&&ct.visible:ot.leaf&&(ct===ot.leaf.book||ct===ot.man)?ot.open>.5&&ot.leaf.f>.5==(ct===ot.leaf.book):ct.userData.act==="disc"||ct.userData.act==="hub"?ot.discs[ct.userData.side||0].disc.visible&&!ot.discs[ct.userData.side||0].toss:ct===ot.man?ot.open>.5:!0):[])),q=He.intersectObjects(K,!1)[0],mt=q?.object.userData.leaf?{act:q.object.userData.act,i:q.object.userData.i,side:q.object.userData.side||0,leaf:!0}:q?.object.userData;if(!q){let ot=Oe.find(ct=>!ye.includes(ct)&&ct.away>.9&&He.intersectObjects(ct.hits.slice(0,3),!1).length);if(ot)return{act:"shelved",id:ot.game.id}}return mt?.act==="back"&&ye[mt.i].game.github&&q.uv.x>.64&&q.uv.x<.95&&q.uv.y>.165&&q.uv.y<.222?{act:"github",i:mt.i}:mt},ai=()=>ye.forEach((L,O)=>L.hits.forEach(K=>{K.userData.i=O})),Ja=L=>{let O=i.getBoundingClientRect();return new wt((L.x-O.left)/O.width*2-1,1-(L.y-O.top)/O.height*2)},$a=(L,O)=>{let K=He.ray.origin,q=He.ray.direction,mt=L==="z"?(O-K.z)/q.z:(O-K.y)/q.y;return mt>0&&mt<40?new V().copy(q).multiplyScalar(mt).add(K):null},Fn=new V,mn=new V,ru=new Dn;function jf(L,O,K){Fn.copy(L),J.worldToLocal(Fn);let q=_n*K/Pt+.015;if(Math.abs(Fn.x)>1.36+q)return;mn.set(0,0,1).applyQuaternion(O).applyQuaternion(ru.copy(J.quaternion).invert()),mn.y+mn.z<0&&mn.negate(),mn.x=0,mn.y=Math.max(0,mn.y),mn.z=Math.max(0,mn.z),mn.normalize();let mt=gt/2+.02,ot=.03,ct=q*mn.z,qt=q*mn.y,Vt=!1;if(Fn.y-ct<mt&&Fn.z-qt<ot){let Ge=(Fn.y-mt)*mn.y+(Fn.z-ot)*mn.z,Ne=mt-(Fn.y-ct),Pe=ot-(Fn.z-qt),Ae=.02;if(Ge<Ae){let ce=Ae-Ge;Ne<=ce&&Ne<=Pe?Fn.y+=Ne:Pe<=ce?Fn.z+=Pe:Fn.addScaledVector(mn,ce),Vt=!0}}let Me=j+.02;Fn.z+qt>ot&&Fn.z-qt<ot+Et&&Fn.y-ct<Me&&(Fn.y=Me+ct,Vt=!0),Vt&&L.copy(J.localToWorld(Fn))}let vc=new Ve;function tp(L){He.setFromCamera(Ja(U||at),s);let O=$a("z",1.25)||qi,K=-O.y,q=gn(K,-.3,.3),mt=gn(K,.06,.74),ot=gn(K,.08,.64),ct=$a("z",1.25+(ke.z-1.25)*q)||O;{let Me=mt>0&&$a("y",ke.y+.13);Me&&(ct.y+=(ke.y+.13-ct.y)*mt,ct.x+=(Me.x-ct.x)*mt,ct.z+=Ze(Me.z-ke.z,0,.5)*mt)}at.c.near=mt,at.near=mt,at.x=U?.x??at.x,at.y=U?.y??at.y;{let Me=at.c,Ge=jt.setFromMatrixPosition(Me.at.matrixWorld),Ne=mt>.3||Me.open<.6||Me.empty?null:$a("z",Ge.z);at.snug=Ne?1-gn(Math.hypot(Ne.x-Ge.x,Ne.y-Ge.y),_n*.1,_n*1.5):0}let qt=ee.setFromEuler(be.set(-Math.PI/2*ot+.1*(1-ot),-.25*(1-ot),0)),Vt=1-Math.exp(-17*L);if(at.snug>0){let Me=jt.setFromMatrixPosition(at.c.at.matrixWorld);Me.z+=.16,ct.lerp(Me,at.snug),qt.slerp(Yt.setFromRotationMatrix(vc.extractRotation(at.c.at.matrixWorld)),at.snug)}qi.lerp(ct,Vt),As.slerp(qt,Vt)}function au(L,O,K,q){L.in=L.grab=L.hold=0,L.go=null,Math.abs(q.x)<3.4&&(q.x=3.4*(Math.sign(q.x)||1)),L.toss={t:0,down:!1,p:O,q:K,v:q,a:new V(.35,.25,1).normalize(),w:-Math.sign(q.x)*(6+Math.abs(q.x)*1.4)},pt()}let ep=()=>at&&at.near>.35&&Math.abs(qi.x-ke.x)<.62*Pt+.14;function np(L){let O=U.c,K=i.getBoundingClientRect(),q=U.x-K.left-K.width/2,mt=2*It.z*Math.tan(14*Math.PI/180)/K.height,ot=Math.abs(q)*mt,ct=Math.abs(q)/K.width>.4?Math.sign(q):0;ct&&(wn=Ze(wn+ct*L*2.4,0,ye.length-1)),O.mx=q*mt*(It.z-.18)/It.z;let qt=Ze(Math.round(wn+Math.sign(q)*(ot<1.42?ot/1.42:1+(ot-1.42)/.62)),0,ye.length-1),Vt=ye.indexOf(O);if(qt===Vt)return;let Me=ye[Un];ye.splice(Vt,1),ye.splice(qt,0,O),Un=ye.indexOf(Me),ai(),t("swap")}let yc=L=>{cn(L);let O=ye[Un];return!!O&&Math.abs(wn-Un)<.3&&He.intersectObjects(O.hits.filter(K=>!["disc","hub"].includes(K.userData.act)),!1).length>0};i.addEventListener("pointerdown",L=>{if(nn||fe||L.button)return;let O=cn(L),K=O&&ye[O.i]?.discs[O.side||0],q=K&&(O.act==="hub"&&(Se==="open"||Se==="disc")&&O.i===Un||/^(hub|disc)$/.test(O.act)&&!O.leaf&&_t.disc===K.key&&Ut>.5);if(U={grab:q?K:null,kind:O?.leaf&&!q&&Se==="open"&&O.i===Un?"leaf":O?.act==="body"?"slide":q||O&&!("i"in O)?"press":Se==="disc"?"disc":Se==="shelf"&&(L.pointerType!=="touch"||Pi)&&yc(L)?"flip":Se,x:L.clientX,y:L.clientY,x0:L.clientX,y0:L.clientY,p:wn,t:L.timeStamp,far:0,at:xe,tip:0},U.kind==="leaf"){let ct=U.leaf=ye[O.i],qt=i.getBoundingClientRect(),Vt=jt.setFromMatrixPosition(ct.leaf.g.matrixWorld).project(s).x;U.hinge=qt.left+(Vt+1)/2*qt.width,U.a0=ei(ct.leaf.f),U.reach=Math.max(40,Math.abs(L.clientX-U.hinge))*(U.a0>.5==L.clientX<U.hinge?1:1.02)}i.setPointerCapture(L.pointerId),pt();let mt=U,ot=Se==="shelf"&&ye.length>1&&mt.kind!=="press"&&mt.kind!=="slide"&&O&&"i"in O?O:null;clearTimeout(zr),ot&&(zr=setTimeout(()=>{U!==mt||mt.far>6||nn||Se!=="shelf"||(mt.kind="move",Ka(),mt.c=ye[ot.i],Gt=0,i.style.cursor="grabbing",navigator.vibrate?.(18),t("lift"),pt())},420))});let ip=L=>yc({clientX:L.x0,clientY:L.y0}),zr=0;i.addEventListener("contextmenu",L=>L.preventDefault()),i.addEventListener("pointermove",L=>{if(!U){let ot=nn?null:cn(L);i.style.cursor=ot?.act==="github"?"pointer":ot?.act==="body"||ot?.leaf&&Se==="open"&&ot.act==="disc"?"grab":ot&&!("i"in ot)?"pointer":ot&&(ot.act==="hub"&&Se!=="shelf"||/^(hub|disc)$/.test(ot.act)&&_t.disc===ye[ot.i]?.discs[ot.side||0]?.key)?"grab":ot&&(Se==="disc"?ot.act==="disc"&&ot.i===Un:Se!=="open"||ot.act!=="front")?Se==="disc"?"ew-resize":Se==="shelf"&&yc(L)?"grab":"pointer":"default";return}let O=L.clientX-U.x,K=L.clientY-U.y,q=Math.max(.008,(L.timeStamp-U.t)/1e3),mt=Math.min(1,q/.045);if(U.sx=(U.sx||0)+(O/q-(U.sx||0))*mt,U.sy=(U.sy||0)+(K/q-(U.sy||0))*mt,U.x=L.clientX,U.y=L.clientY,U.t=L.timeStamp,U.far=Math.max(U.far,Math.hypot(L.clientX-U.x0,L.clientY-U.y0)),U.kind==="press"&&U.grab&&U.far>5){U.kind="pull";let ot=U.grab;qi.copy(ot.disc.position),As.copy(ot.disc.quaternion),at={c:ot,near:0,x:U.x,y:U.y},ot.in=0,i.style.cursor="grabbing",t("pull",ot.key),Ka()}if(U.kind==="leaf"){if(U.far<5)return;let ot=(U.a0>.5?-1:1)*U.reach+L.clientX-U.x0;return U.leaf.leaf.hand=Math.acos(Ze(ot/U.reach,-1,1))/Math.PI,i.style.cursor="grabbing",pt()}if(U.kind==="slide")return xe=Ze(U.at+(L.clientX-U.x0)/(i.clientWidth*.3),-1,1),U.tip=Ze((U.y0-L.clientY)/120,-.25,1),i.style.cursor="grabbing",pt();if(U.kind==="move"||U.kind==="press"||U.kind==="pull")return pt();if(U.kind==="disc"&&(Q=!1,Qn+=O*.011,Kn+=K*.011,M=O*.011/q*.6,ni=K*.011/q*.6,i.style.cursor="ew-resize"),(U.kind==="shelf"||U.kind==="flip")&&L.pointerType==="touch"&&!U.over&&U.far>14){let ot=Math.abs(L.clientY-U.y0)>Math.abs(L.clientX-U.x0)*1.4;if(U.over=!0,ot&&ip(U))return U.kind="over",Gt=0,clearTimeout(zr),Pi=!Pi,t("turn",Pi),pt()}U.kind==="flip"&&U.far>6&&(Gt+=O*.0105,i.style.cursor="grabbing"),U.kind==="shelf"&&(wn=Ze(U.p-(L.clientX-U.x0)/(i.clientHeight*.5),-.35,ye.length-.65)),pt()});let ou=L=>{if(!U)return;let O=U;if(U=null,clearTimeout(zr),O.leaf?.leaf.hand!=null){let K=O.leaf.leaf,q=K.hand,mt=L.timeStamp-O.t>110?0:O.sx||0,ot=0,ct=1;for(let qt=0;qt<24;qt++){let Vt=(ot+ct)/2;ei(Vt)<q?ot=Vt:ct=Vt}return K.f=ot,K.hand=null,i.style.cursor="default",t("leaf",mt<-350?1:mt>350?0:q>.5?1:0),pt()}if(O.kind==="pull"){let K=at.c,q=ep()&&L.type==="pointerup",mt=!q&&at.snug>.4,ot=2*Math.tan(14*Math.PI/180)*(s.position.z-1.25)/i.clientHeight,ct=L.type!=="pointerup"||L.timeStamp-O.t>110,qt=ct?0:Ze((O.sx||0)*ot,-8,8),Vt=ct?0:Ze(-(O.sy||0)*ot,-3,5),Me=!q&&!mt&&Math.abs(qt)>2.4;q&&(K.in=1),at=null,i.style.cursor="default",Me&&au(K,qi.clone(),As.clone(),new V(qt,Vt*.7+.9,.3)),t("drop",{id:K.key,home:q,back:mt,thrown:Me})}else if(O.kind==="move")i.style.cursor="default",t("order",{ids:ye.map(K=>K.game.id),id:O.c.game.id});else if(O.kind==="flip"&&O.far>6){let K=ye[Un],q=Math.PI-.55,mt=.3+K.turn*q+Gt,ot=Math.cos(mt)<0,ct=mt-.3-(ot?q:0);Gt=Math.atan2(Math.sin(ct),Math.cos(ct)),K.turn=ot?1:0,Pi=ot,t("turn",ot)}else if(O.kind==="shelf"&&O.far>6)t("select",Ze(Math.round(wn+Math.sign(wn-O.p)*.25),0,ye.length-1));else if(O.far<=6&&L.type==="pointerup"){let K=cn(L);Rt[K?.act]&&(Rt[K.act].p=1),t("pick",K?{...K,hub:K.act==="hub",act:K.act==="hub"?"disc":K.act}:null)}L.timeStamp-O.t>90&&(ni=M=0),pt()};i.addEventListener("pointerup",ou),i.addEventListener("pointercancel",ou);let Mc=(L,O,K)=>{if(nn||fe||Yi||at)return;let q=i.getBoundingClientRect();Jt.set(Ze((O-q.left)/q.width*2-1,-1,1),Ze(1-(K-q.top)/q.height*2,-1,1));let mt=Ce;Ce=Ze(Ce+L,0,1),Ce<.02&&(Ce=0),!mt!=!Ce&&t("near",Ce>0),pt()},Ka=()=>{Ce&&(Ce=0,t("near",!1),pt())};i.addEventListener("wheel",L=>{L.preventDefault(),Mc(-Ze(L.deltaY*(L.deltaMode?30:1),-140,140)/900,L.clientX,L.clientY)},{passive:!1}),i.addEventListener("pointermove",L=>{Ce&&!U&&Mc(0,L.clientX,L.clientY)});let kr=0;return i.addEventListener("touchstart",L=>{L.touches.length===2&&(U=null,clearTimeout(zr),kr=Math.hypot(L.touches[0].clientX-L.touches[1].clientX,L.touches[0].clientY-L.touches[1].clientY))},{passive:!0}),i.addEventListener("touchmove",L=>{if(L.touches.length!==2||!kr)return;let[O,K]=L.touches,q=Math.hypot(O.clientX-K.clientX,O.clientY-K.clientY);Mc((q-kr)/320,(O.clientX+K.clientX)/2,(O.clientY+K.clientY)/2),kr=q},{passive:!0}),i.addEventListener("touchend",()=>{kr=0}),{async games(L,O,K){cc.clear(),o.unfake(Oe.map(ct=>ct.shade.material));for(let ct of Oe)n.remove(ct.root,...ct.discs.map(qt=>qt.disc),ct.shade,ct.man);Oe=L.map(hv),ye=[];for(let ct of Oe){ct.shade=new Ot(new on(1,1),new hn({map:f,transparent:!0,depthWrite:!1})),ct.shade.rotation.x=-Math.PI/2,o.fake(ct.shade.material,.35),n.add(ct.root,...ct.discs.map(qt=>qt.disc),ct.shade,ct.man);for(let qt of[ct.root,...ct.discs.map(Vt=>Vt.disc),ct.man])o.solid(qt)}xt(lt),this.order(O),await Promise.all(["700 20px Condensed","500 20px Condensed","800 20px Stencil","700 20px Pixel","500 20px Pixel"].map(ct=>document.fonts.load(ct))),oe(),ge=null;let q=Oe,mt=Math.max(0,Oe.findIndex(ct=>ct.game.id===K)),ot=Oe.map((ct,qt)=>[Math.abs(qt-mt),ct]).sort((ct,qt)=>ct[0]-qt[0]).map(ct=>ct[1]);await ot[0]?.show(),await Promise.all(ot.slice(1).map(ct=>ct.show())),Oe===q&&(await ot[0]?.paint(),await Promise.all(ot.slice(1).map(ct=>ct.paint())),pt())},cover(L,O){let K=Oe.find(mt=>mt.game.id===L),q=O&&K?.leaf?K.leaf.tex[1]:K?.leaf?K.leaf.tex[0]:K?.man.material[5].map;try{return q?.image.toDataURL("image/jpeg",.92)||""}catch{return""}},set(L){("mode"in L&&L.mode!==Se||"sel"in L&&L.sel!==Un||L.reading)&&Ka(),"side"in L&&Oe.forEach((O,K)=>{O.side=O.game.id===L.side.id?L.side.at:0}),"sel"in L&&(Un=L.sel),"mode"in L&&L.mode!==Se&&(Se=L.mode,Se==="disc"&&at?(Kn=.05,Qn=-.25,ni=M=0,Q=!1):Se==="disc"&&(Kn=.12,Qn=-Math.PI*2-.3,ni=M=0,Q=!0)),"turned"in L&&(Pi=L.turned),"night"in L&&(vn<0&&(yn=L.night?1:0),vn=L.night?1:0),L.deck&&(_t=L.deck),"reading"in L&&(Yi=L.reading),L.is&&Oe.forEach(O=>O.discs.forEach(K=>{Object.assign(K,L.is[K.key]),fe||(K.ink.value=K.clean?Gf:Kf)})),pt()},order(L){if(U?.kind==="move"||L.length===ye.length&&L.every((ot,ct)=>ye[ct]?.game.id===ot))return;let O=ye;ye=L.map(ot=>Oe.find(ct=>ct.game.id===ot)).filter(Boolean);let K=!O.length,q=()=>{for(let ot of z)ot.gap=Oe.some(ct=>ct.game.kind===ot.kind&&!ye.includes(ct))?1:0},mt=Math.max(-1,...Oe.filter(ot=>!ye.includes(ot)&&ot.away<.54).map(ot=>ot.ix));Oe.forEach(ot=>{let ct=ye.indexOf(ot),qt=ct>=0;K&&(ot.away=qt?0:1,ot.ix=ct),qt&&!O.includes(ot)&&ot.away>=.54&&(ot.ix=mt<0?ct:mt+1+ct)});{let ot=ye.map(X).sort((ct,qt)=>ct-qt);ye.forEach((ct,qt)=>{ct.rank=ot[qt]})}K&&q(),ai(),pt()},flip(L){Se!=="disc"||fe||(Q=!1,ni=0,M=L*Math.PI*1.6,pt())},tilt(L,O){if(!(nn||fe||U||at||Yi||!ye.length)){if(Se==="disc"){if(Q&&Math.abs(Qn+.3)>.06)return;Q=!1,ni=M=0,Kn=Ze(Kn+L,-1.2,1.2),Qn+=O}else if(Se==="shelf")G=Ze(G+L,-.3,.3),tt=Ze(tt+O,-.75,.75);else return;pt()}},spit(L,O){let K=Math.PI-.18;fe={...Zi(),t0:performance.now(),marks:L,hand:O,x0:O?Kn:.12,y0:O?K+Math.atan2(Math.sin(Qn-K),Math.cos(Qn-K)):-.3},Q=!1,ni=M=0,De().disc.add(fe.wet),o.compile(n),fe.t0=performance.now(),pt()},enter(L){Ka(),ln=0,ni=M=0,nn={t0:performance.now(),marks:L},pt()},reset(){nn=null,pt()},laid:()=>(pn(_t.disc)?.in??1)>=.999,shut:()=>Ut<=.001,toss(L){let O=pn(L);O&&au(O,ke.clone(),Bn.clone(),new V(-2.5*Math.max(.75,Pt),2.1,.55))},press(L){Rt[L]&&(Rt[L].p=1),pt()},fx:o,wake:pt,wear(L){xt(lt=L),pt()}}}return cp(dv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
